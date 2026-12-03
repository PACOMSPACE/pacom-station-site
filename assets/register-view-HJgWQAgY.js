import{P as jl,j as Di,R as mo,n as jn,e as Yn,h as Mr,B as Qt,k as Fr,M as bo,z as _r,a as Zs,b as Dr,g as Tr}from"./contracts-BmByTsdO.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const l of s)if(l.type==="childList")for(const i of l.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&o(i)}).observe(document,{childList:!0,subtree:!0});function a(s){const l={};return s.integrity&&(l.integrity=s.integrity),s.referrerPolicy&&(l.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?l.credentials="include":s.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function o(s){if(s.ep)return;s.ep=!0;const l=a(s);fetch(s.href,l)}})();const is={"sms-login":"短信登录尚未接通，请使用密码登录。","password-reset":"找回密码尚未接通。","register-join":"申请加入机构尚未接通。","org-application":"申请开通机构尚未接通。",invitation:"邀请加入尚未接通。"},Rr="密码登录尚未接通。",zr=[["password-email","电子邮箱"],["password-phone","手机号码"],["password-username","用户名"]];function Pr(e){const t=zr.filter(([a])=>e.has(a)).map(([,a])=>a);return t.length<=1?t[0]:t.slice(0,-1).join("、")+"或"+t.at(-1)}const Br=new Set(jl.filter(e=>e!=="password-username"));function Gd(e){const t=e.get("X-PACOM-Auth-Capabilities");if(t===null)return e.get("X-PACOM-Auth-Profile")==="cloud-password"?new Set(["password-email","password-username"]):Br;const a=new Set(t.split(",").map(o=>o.trim()));return new Set(jl.filter(o=>a.has(o)))}let Gs;function Kd(e){Gs=e}const sa={get persistent(){return Gs?.persistent??globalThis.localStorage},get tab(){return Gs?.tab??globalThis.sessionStorage}};function Ja(e,t,a){const o=e.floors.find(l=>l.id===a),s=o&&e.buildings.find(l=>l.id===o.buildingId);return!!s&&!t.allowedZoneIds?.length&&t.allowedFloorIds.includes(a)&&t.allowedBuildingIds.includes(s.id)&&t.allowedProjectIds.includes(s.projectId)}function El(e){const t=e.filter(a=>a.hardwareBinding).length;return t?`仍有 ${e.length} 台登记设备，其中 ${t} 台已绑定。请先解绑，再移除登记设备。`:e.length?`仍有 ${e.length} 台登记设备，移除设备后可删除。`:""}function ha(e){const t=typeof e=="object"&&e!==null&&"status"in e?e.status:void 0,a=typeof e=="object"&&e!==null&&"code"in e?String(e.code??""):"",o=e instanceof Error?e.message:String(e),s=o.replace(/^\s*(?:400|401|403|404|409|500)\s+[A-Z_]+:\s*/i,"").trim()||o;return typeof t=="number"?{status:t===403?"forbidden":"error",detail:s}:{status:a.toUpperCase()==="FORBIDDEN"||/^403\b|\bFORBIDDEN\b|无权/i.test(o)?"forbidden":"error",detail:s}}function ja(e,t,a){const o=a.allowedZoneIds?.length?new Set(a.allowedZoneIds):null;return e.filter(s=>!(s.floorId!==t||o&&(!s.logicalZoneId||!o.has(s.logicalZoneId))))}function ii(e,t,a,o,s){if(!t.allowedFloorIds.includes(e))return{alarms:[],orders:[]};const l=!!t.allowedZoneIds?.length,i=new Set(ja(a,e,t).map(f=>f.id)),p=o.filter(f=>f.floorId===e&&(!l||i.has(f.deviceId))),g=new Set(p.map(f=>f.id));return{alarms:p,orders:s.filter(f=>f.floorId===e&&(!l||(f.deviceId?i.has(f.deviceId):!!(f.alarmId&&g.has(f.alarmId)))))}}function Ha(e,t){const a=e.projects.filter(f=>t.allowedProjectIds.includes(f.id)),o=new Set(a.map(f=>f.id)),s=e.buildings.filter(f=>o.has(f.projectId)&&t.allowedBuildingIds.includes(f.id)),l=new Set(s.map(f=>f.id)),i=e.floors.filter(f=>l.has(f.buildingId)&&t.allowedFloorIds.includes(f.id)),p=new Set(i.map(f=>f.id)),g=e.zones.filter(f=>p.has(f.floorId)&&(!t.allowedZoneIds?.length||t.allowedZoneIds.includes(f.id)));return{projects:a,buildings:s,floors:i,zones:g}}function n(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function _s(e){return e.kind==="roof"?"rf":String(e.kind==="below"?-Math.abs(e.level):e.level)}const ho=e=>e.normalize("NFKC").toLowerCase().replace(/[\s/|｜·]+/gu,"");function xo(e){if(/^(rf|roof|屋顶层?|屋面层?)$/u.test(e))return"rf";const t=e.match(/^(b|地下|负|-)?(\d+)(?:f|楼|层)?$/u);if(t)return String(Number(t[2])*(t[1]?-1:1))}function Ks(e,t){const a=ho(e.names.at(-1));if(a===t)return!0;const o=xo(t);return e.level==="floor"&&o!==void 0&&(o===e.floorNumber||o===xo(a))}function Or(e,t){const a=e.names.slice(0,-1).map(ho);function o(l){let i=t;for(const p of l){if(!i.startsWith(p))return!1;i=i.slice(p.length).replace(/^\//,"")}return Ks(e,i)}function s(l){let i=t;for(const p of[...l].reverse()){if(!i.endsWith(p))return!1;i=i.slice(0,-p.length).replace(/\/$/,"")}return Ks(e,i)}return a.some((l,i)=>{const p=a.slice(i);return o(p)||s(p)})}function Nr(e){return e.flatMap((t,a)=>{const o=t.match(/(rf|roof|屋顶层?|屋面层?|(?:地下|负|b|-)?\d+(?:f|楼|层)?)$/u);if(!o)return[];const s=t.slice(0,o.index);return[{number:xo(o[0]),parents:[...e.slice(0,a),s,...e.slice(a+1)].filter(Boolean)}]})}function Ur(e,t){const a=t.normalize("NFKC").toLowerCase().trim().split(/[\s/|｜·]+/u).filter(Boolean);if(!a.length)return[];const o=a.join("/"),s=e.filter(f=>Ks(f,o));if(s.length)return s;const l=e.filter(f=>Or(f,o));if(l.length)return l;const i=a.join(""),p=f=>ho(f.names.at(-1)),g=e.some(f=>f.level==="floor")?Nr(a):[];return e.filter(f=>{const c=p(f),v=f.names.slice(0,-1).map(ho),w=v.join("");function y(I){const m=I.indexOf(v[0]??""),d=v[1];return m>=0&&d?I.every((h,L)=>L===m||(/^\d+$/.test(h)?d===h:d.includes(h))):I.every(h=>/^\d+$/.test(h)?v.includes(h):w.includes(h))}if(a.includes(c)&&y(a.filter(I=>I!==c)))return!0;if(g.length){if(f.level==="floor")return g.some(I=>(f.floorNumber===I.number||xo(c)===I.number)&&y(I.parents));if(xo(i)!==void 0)return!1}const S=ho(f.place??"");return c.includes(i)||S&&S.includes(i)?!0:a.length>1&&a.some(I=>c.includes(I)||S.includes(I))&&a.every(I=>c.includes(I)||w.includes(I)||S.includes(I))})}const Vr={"building-2":'<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>',"chart-column":'<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',"triangle-alert":'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',sparkles:'<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/>',"settings-2":'<path d="M20 7h-9"/><path d="M14 17H5"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/>',network:'<rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',"chevrons-up-down":'<path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',"chevron-left":'<path d="m15 18-6-6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',plus:'<path d="M5 12h14"/><path d="M12 5v14"/>',minus:'<path d="M5 12h14"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',"refresh-cw":'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',"arrow-left":'<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',star:'<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',check:'<path d="M20 6 9 17l-5-5"/>',menu:'<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',settings:'<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',"log-out":'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>',"panel-left":'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/>',"layout-dashboard":'<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',layers:'<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',"map-pin":'<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',list:'<path d="M3 12h.01"/><path d="M3 18h.01"/><path d="M3 6h.01"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M8 6h13"/>',"folder-kanban":'<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/><path d="M8 10v4"/><path d="M12 10v2"/><path d="M16 10v6"/>',waypoints:'<circle cx="12" cy="4.5" r="2.5"/><path d="m10.2 6.3-3.9 3.9"/><circle cx="4.5" cy="12" r="2.5"/><path d="M7 12h10"/><circle cx="19.5" cy="12" r="2.5"/><path d="m13.8 17.7 3.9-3.9"/><circle cx="12" cy="19.5" r="2.5"/>',plug:'<path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/>',calendar:'<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',zap:'<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',"shield-check":'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',"key-round":'<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',"more-horizontal":'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',pencil:'<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',"trash-2":'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>',upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',"clipboard-check":'<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>'};function Hr(e){return e>=20?"1.5":e>=16?"1.75":e>=14?"2":"2.25"}function _e(e,t=16,a=""){const o=Hr(t);return`<svg${a?` class="${a}"`:""} width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${o}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;">${Vr[e]}</svg>`}const fs="pacom.web.spaceScope.v1";function Wr(){try{if(sa.tab){const e=sa.tab.getItem(fs);if(e){const t=JSON.parse(e);if(t&&typeof t=="object"&&"level"in t)return t}}}catch{}return{level:"all-projects"}}let ls;function Wa(){return ls??=Wr()}function sn(e){ls=e;try{sa.tab&&sa.tab.setItem(fs,JSON.stringify(e))}catch{}return ls}function Zr(){try{return!!sa.tab.getItem(fs)}catch{return!1}}function Ti(){ls={level:"all-projects"};try{sa.tab&&sa.tab.removeItem(fs)}catch{}}function li(e){if(e==="all")return{level:"all-projects"};const t=e.split(":");return t[0]==="project"&&t[1]?{level:"project",projectId:t[1]}:t[0]==="building"&&t[1]&&t[2]?{level:"building",projectId:t[1],buildingId:t[2]}:t[0]==="floor"&&t[1]&&t[2]&&t[3]?{level:"floor",projectId:t[1],buildingId:t[2],floorId:t[3]}:{level:"all-projects"}}function ra(e){switch(e.level){case"all-projects":return"all";case"project":return"project:"+e.projectId;case"building":return["building",e.projectId,e.buildingId].join(":");case"floor":return["floor",e.projectId,e.buildingId,e.floorId].join(":")}}function Gr(e){const t=Ha(e.tree,e.session.scope),a=e.maxGranularity??"floor",o=t.projects.map(S=>({key:"project:"+S.id,names:[S.name],level:"project",place:[S.province,S.city,S.address].filter(Boolean).join(" ")})),s=new Map(t.projects.map(S=>[S.id,S.name])),l=new Map(t.buildings.map(S=>[S.id,{key:["building",S.projectId,S.id].join(":"),names:[s.get(S.projectId),S.name],parent:"project:"+S.projectId,level:"building"}])),i=new Set(e.alarmFloorIds),p=a==="floor"?[...t.floors].sort((S,I)=>+(I.kind==="roof")-+(S.kind==="roof")||Number(_s(I))-Number(_s(S))).map(S=>{const I=l.get(S.buildingId);return{key:"floor:"+I.key.slice(9)+":"+S.id,names:[...I.names,S.name],parent:I.key,level:"floor",floorNumber:_s(S),alarm:i.has(S.id)}}):[],g={key:"all",level:"all",names:["全部项目"]},f=[g,...o,...a==="project"?[]:l.values(),...p],c=new Map(f.map(S=>[S.key,S])),v=new Map;for(const S of f){if(!S.parent)continue;const I=v.get(S.parent);I?I.push(S):v.set(S.parent,[S])}const w=e.scope??Wa();let y=ra(w);return a==="project"&&w.level!=="all-projects"&&(y="project:"+w.projectId),a==="building"&&w.level==="floor"&&(y=["building",w.projectId,w.buildingId].join(":")),{choices:f,byKey:c,children:v,roots:[g,...o],selected:c.get(y)??g,granularity:a,projectCount:o.length}}function Ds({selected:e,byKey:t,children:a}){const o=t.get(e.parent??""),s=e.level==="project"?e.key:e.level==="building"?o?.key:o?.parent,l=e.level==="building"?e.key:e.level==="floor"?o?.key:"";return{project:s&&a.has(s)?s:"",building:l&&a.has(l)?l:"",column:e.level==="all"?"project":e.level,query:""}}function Ll(e,t){const a=v=>v.names.at(-1);function o(v,w=""){const y=v.key===e.selected.key,S=e.children.has(v.key),I=v.alarm?'<i class="pacom-elev-dot" role="img" aria-label="有告警" title="有告警"></i>':"",m=S?`<span class="pacom-space-chevron" aria-hidden="true">${_e("chevron-right",16)}</span>`:"";return`<div class="pacom-space-choice${y?" is-active":""}"><button type="button" class="pacom-space-pop-item" data-global-space-pick="${n(v.key)}" aria-current="${y}" tabindex="-1"${S?' aria-expanded="false" aria-keyshortcuts="ArrowRight"':""}>
      <span class="pacom-space-choice-copy"><span>${n(a(v))}${I}</span>${w?"<small>"+n(w)+"</small>":""}</span>${m}
    </button></div>`}function s(v,w,y){const S=v==="floor",I=y?n(a(y))+(S?` ${_e("chevron-right",12)} 楼层`:""):"项目",m=S?`<button type="button" class="pacom-space-back" data-space-back="building" aria-label="返回楼宇列表">${_e("chevron-left",14)}</button>`:"";return`<div class="pacom-space-pop-col" data-space-column="${v}" data-pane-path="${n(y?.key??"root")}" ${t.column===v?"data-shown":""}>
      <div class="pacom-space-pop-label">${m}<span role="heading" aria-level="2">${I}</span></div>${w.map(d=>o(d)).join("")}</div>`}const l=e.byKey.get(t.project),i=e.byKey.get(t.building);let p,g=!0;if(t.query.trim()){const v=Ur(e.choices,t.query),w={all:"搜索结果",project:"项目",building:"楼宇",floor:"楼层"},y=v[0]?.level,S=y&&v.every(d=>d.level===y)?w[y]:"搜索结果",I=e.granularity==="project"?"未找到匹配项目":"未找到匹配空间";p=`<div class="pacom-space-pop-col" data-search-results data-pane-path="results" data-query="${n(t.query)}"><div class="pacom-space-pop-label" role="status">${v.length?S+" "+v.length:I}</div>
      ${v.map(d=>o(d,d.names.slice(0,-1).join(" / ")||(d.place&&!a(d).includes(t.query.trim())?d.place:""))).join("")}</div>`;const m=e.byKey.get(t.searchRoot??"");if(!m)return p;g=m.level==="project"}else p=s("project",e.roots);if(!l||!e.children.has(l.key))return p;const f=g?s("building",e.children.get(l.key),l):"",c=i?.parent===l.key&&e.children.has(i.key)?s("floor",e.children.get(i.key),i):"";return p+f+c}function Kr(e,t,a){if(!t.projectCount)return"";const o=t.selected.names,s=o.join(" / "),l=o.map((p,g)=>g<o.length-1?`<span class="pacom-path-muted">${n(p)}</span>`:n(p)).join(" ｜ "),i=t.granularity==="project"?"搜索项目":t.granularity==="building"?"搜索项目或楼宇":"搜索项目、楼宇或楼层";return`${e.placement==="content"?"":'<span class="pacom-title-slash" aria-hidden="true">/</span>'}
    <div class="pacom-path-wrap" data-role="global-space-wrap">
      <button type="button" class="pacom-path-trigger" data-global-space-toggle="1" aria-expanded="${e.isOpen}" aria-haspopup="dialog" aria-label="查看范围，${n(s)}" title="${n(s)}">
        <span>${l}</span>${_e("chevron-down",16)}</button>
      ${e.isOpen?`<div popover="manual" class="pacom-space-popover pacom-path-popover" role="dialog" aria-label="${t.granularity==="project"?"切换项目":"切换空间"}" data-role="global-space-pop">
        <div class="pacom-space-pop-head">${_e("search",16)}<input name="globalSpaceSearch" autocomplete="off" data-global-space-search aria-label="${i}" placeholder="${i}" value="${n(a.query)}">
          <button type="button" class="pacom-space-clear" data-clear-space-search aria-label="清除搜索"${a.query?"":" hidden"}>清除</button><button type="button" class="pacom-space-close" data-close-space aria-label="关闭">${_e("x",16)}</button></div>
        <div class="pacom-space-pop-cols">${Ll(t,a)}</div></div>`:""}
    </div>`}function Jn(){let e,t,a=!1,o=!1,s=!1,l=!1,i,p,g=null,f="",c;const v=new Map;let w,y=!1,S;function I(m){m?.querySelectorAll("[data-pane-path]").forEach(d=>{d.getClientRects().length&&v.set(d.dataset.panePath,d.scrollTop)})}return{deferWhileComposing(m){return!y||!p?.isConnected?!1:(S=m,!0)},render(m){w?.abort(),i=void 0,y=!1,S=void 0;const d=typeof document>"u"?null:document.activeElement,h=a&&m.isOpen?p:void 0;g&&d===g&&!m.isOpen&&(o=!0),h?I(h):v.clear();const L=h?.querySelector("[data-search-results]")?.scrollTop??0;if(v.set("results",L),f="",d&&h?.contains(d)){const D=["data-global-space-pick","data-space-back","data-close-space","data-clear-space-search","data-global-space-search"].find(K=>d.hasAttribute(K));f=D?"["+D+'="'+CSS.escape(d.getAttribute(D)??"")+'"]':"[data-global-space-search]"}return p=void 0,c=a&&m.isOpen&&typeof HTMLInputElement<"u"&&d instanceof HTMLInputElement&&d.hasAttribute("data-global-space-search")?[d.selectionStart??0,d.selectionEnd??0]:void 0,e=Gr(m),!a||!m.isOpen?t=Ds(e):(t.project&&!e.children.has(t.project)||t.building&&!e.children.has(t.building))&&(t={...Ds(e),query:t.query}),a=m.isOpen,Kr(m,e,t)},bind(m,d){const h=m.querySelector("button.pacom-path-trigger");g=h,o&&h&&(h.focus({preventScroll:!0}),o=!1),h?.addEventListener("pointerdown",F=>{l=F.pointerType==="mouse"}),h?.addEventListener("click",F=>{F.stopPropagation(),s=F.detail===0,d.onToggle()});function L(F){d.onPick(sn(li(F.key)))}const D=m.querySelector('[data-role="global-space-pop"]');if(m.querySelectorAll("[data-global-space-pick]").forEach(F=>{D?.contains(F)||F.addEventListener("click",q=>{q.stopPropagation();const Y=e.byKey.get(F.dataset.globalSpacePick);Y&&(i?.(!1),L(Y))})}),!a||!h)return;const K=D?.querySelector("[data-global-space-search]"),Z=D?.querySelector(".pacom-space-pop-cols");if(!D||!K||!Z)return;p=D,D.toggleAttribute("data-keyboard-focus",s),w=new AbortController;const{signal:ee}=w;function ae(){y=!1;const F=S;S=void 0,F&&queueMicrotask(()=>{m.isConnected&&F()})}function H(F=!1){ee.aborted||(w?.abort(),i=void 0,a=!1,p=void 0,d.onDismiss(),ae(),D.remove(),h.setAttribute("aria-expanded","false"),F&&h.focus({preventScroll:!0}))}i=H,D.addEventListener("pointerdown",()=>{s=!1,D.removeAttribute("data-keyboard-focus")});const oe=D.querySelector("[data-clear-space-search]"),fe=e.children.size?e.granularity==="floor"&&e.choices.some(F=>F.level==="floor")?3:2:1,Ce=window.matchMedia("(any-hover: hover)");function ve(){const F=h.getBoundingClientRect(),q=window.visualViewport,Y=q?.width??innerWidth,Se=q?.height??innerHeight,Q=q?.offsetLeft??0,ye=q?.offsetTop??0;if(F.bottom<=ye||F.top>=ye+Se||F.right<=Q||F.left>=Q+Y){H();return}const re=Math.max(0,Y-16),Ve=Z.children.length,Ae=re<520,Te=Math.min(re,!Ae&&fe>1?520:400),we=Math.max(Q+8,Math.min(F.left,Q+Y-8-Te)),Ne=Math.min(Q+Y-8-we,400+(fe-1)*240),B=fe>1?Math.min(240,Math.max(140,(Ne-400)/(fe-1))):0,j=Math.min(400,Ne-B*(fe-1)),pe=Ae?Te:j+B*(Ve-1),_=ye+Se-F.bottom-14,X=F.top-ye-14,Re=_<220&&X>_;D.toggleAttribute("data-narrow",Ae),D.toggleAttribute("data-stacked",Ae&&(Ce.matches||l)),D.toggleAttribute("data-up",Re),Z.dataset.columns=String(Ve),Z.style.setProperty("--pacom-picker-first",j+"px"),Z.style.setProperty("--pacom-picker-child",B+"px"),Z.style.setProperty("--pacom-picker-pane-max",Math.max(96,Math.floor(((Re?X:_)-K.parentElement.offsetHeight)/fe))+"px"),D.style.width=pe+"px",D.style.maxHeight=Math.max(0,Re?X:_)+"px";const rt=(!q||q.scale===1)&&CSS.supports("left","anchor(--pacom-space-trigger left)");D.style.left=rt?`clamp(8px, anchor(--pacom-space-trigger left), calc(100vw - ${Te+8}px))`:we+"px",D.style.top=(Re?F.top-6-D.offsetHeight:F.bottom+6)+"px";const Qe=new Set(Array.from(Z.children).filter(nt=>nt.getClientRects().length).map(nt=>nt.dataset.panePath));Z.querySelectorAll("[aria-expanded]").forEach(nt=>{nt.setAttribute("aria-expanded",String(Qe.has(nt.dataset.globalSpacePick)))})}function je(F=Z){return[...F.querySelectorAll(".pacom-space-pop-item")].filter(q=>q.getClientRects().length)}function Oe(F,q=!1,Y=!0){if(!F||(Z.querySelectorAll('.pacom-space-pop-item[tabindex="0"]').forEach(re=>{re.tabIndex=-1}),F.tabIndex=0,q&&F.focus({preventScroll:!0}),!Y))return;const Se=F.closest(".pacom-space-pop-col"),Q=F.getBoundingClientRect(),ye=Se.getBoundingClientRect();Q.top<ye.top?Se.scrollTop+=Q.top-ye.top:Q.bottom>ye.bottom&&(Se.scrollTop+=Q.bottom-ye.bottom)}function me(){for(const F of Z.querySelectorAll(".pacom-space-pop-col")){const q=v.get(F.dataset.panePath??"results");q!==void 0&&(F.scrollTop=q)}}function ke(F=!1,q){I(D);const Y=document.activeElement,Se=Y?.closest("[data-global-space-pick]"),Q=Z.contains(Y),ye=document.createElement("template");ye.innerHTML=Ll(e,t);const re=Array.from(ye.content.children);for(const[we,Ne]of re.entries()){const B=Z.children[we];B?B.dataset.panePath!==Ne.dataset.panePath||B.dataset.query!==Ne.dataset.query?B.replaceWith(Ne):B.toggleAttribute("data-shown",Ne.hasAttribute("data-shown")):Z.append(Ne)}for(;Z.children.length>re.length;)Z.lastElementChild.remove();for(const we of Z.querySelectorAll("[data-global-space-pick]")){const Ne=we.dataset.globalSpacePick===e.selected.key;we.setAttribute("aria-current",String(Ne)),we.closest(".pacom-space-choice").classList.toggle("is-active",Ne)}oe.hidden=!t.query,ve(),me();const Ve=je(),Ae=q&&Ve.find(we=>we.dataset.globalSpacePick===q)||F&&Ve.find(we=>we.closest("[data-shown]"))||Ve.find(we=>we===Se)||Ve.find(we=>we.getAttribute("aria-current")==="true")||Ve[0],Te=F||Q&&!Z.contains(document.activeElement);Oe(Ae,Te,Te)}function P(F,q,Y){const Se=e.children.has(F.key);if(!Se&&Y!=="hover")return;const Q=!!q.closest("[data-search-results]"),ye=Y==="confirm"?void 0:Q?Se?F.key:void 0:t.searchRoot;let re=t.project,Ve=t.building,Ae=t.column;if(F.level==="project"||F.level==="all")re=Se?F.key:"",(Y!=="hover"||re!==t.project||ye!==t.searchRoot)&&(Ve="",Ae=Se?"building":"project");else if(F.level==="building")re=F.parent,Ve=Se?F.key:"",Ae=Se?"floor":"building";else if(Q&&Y==="hover")re="",Ve="",Ae="project";else return;Y==="hover"&&re===t.project&&Ve===t.building&&Ae===t.column&&ye===t.searchRoot||(Y==="confirm"&&(K.value=t.query=""),Object.assign(t,{project:re,building:Ve,column:Ae,searchRoot:ye}),ke(Y!=="hover",Y==="confirm"?F.key:void 0))}function M(F){const q=e.byKey.get(F.dataset.globalSpacePick);if(q)if(e.children.has(q.key)){const Y=e.selected.key!==q.key||ra(Wa())!==q.key;e.selected=q,P(q,F,"confirm"),Y&&L(q)}else o=!0,H(!0),L(q)}function N(F){const q=F==="project"?t.project:t.building;q===t.searchRoot&&(t.searchRoot=void 0),t.column=F,t.building="",F==="project"&&(t.project=""),ke(!0,q)}let z,G;function $e(){clearTimeout(G),z=void 0}D.addEventListener("pointermove",F=>{if(F.pointerType!=="mouse"||F.buttons||y)return;l||(l=!0,!Ce.matches&&D.hasAttribute("data-narrow")&&ve());const q=F.target.closest("[data-global-space-pick]")??void 0;q!==z&&($e(),q&&(z=q,G=setTimeout(()=>{const Y=e.byKey.get(q.dataset.globalSpacePick);!ee.aborted&&q.isConnected&&q.matches(":hover")&&Y&&P(Y,q,"hover")},120)))}),D.addEventListener("pointerleave",$e),D.addEventListener("pointerdown",$e),ee.addEventListener("abort",$e,{once:!0}),D.showPopover?.(),ve();const Me=je();if(Oe(Me.find(F=>F.getAttribute("aria-current")==="true")??Me[0]),me(),f){const F=D.querySelector(f);F?.matches(".pacom-space-pop-item")&&F.getClientRects().length?Oe(F,!0):(F?.getClientRects().length?F:K).focus({preventScroll:!0})}c&&K.setSelectionRange(...c);function Xe(){!y&&t.query!==K.value&&($e(),t={...Ds(e),query:K.value},ke())}K.addEventListener("compositionstart",()=>{y=!0}),K.addEventListener("compositionend",()=>{ae(),Xe()}),K.addEventListener("input",Xe),D.addEventListener("click",F=>{F.stopPropagation();const q=F.target.closest("button");if(!q)return;if(q.hasAttribute("data-close-space"))return H(!0);if(q.hasAttribute("data-clear-space-search")){K.value="",Xe(),K.focus();return}const Y=q.dataset.spaceBack;if(Y==="project"||Y==="building")return N(Y);q.hasAttribute("data-global-space-pick")&&M(q)}),D.addEventListener("keydown",F=>{if($e(),F.isComposing||y||F.keyCode===229)return;if(["Tab","ArrowLeft","ArrowRight","ArrowDown","ArrowUp","Home","End"].includes(F.key)&&(s=!0,D.setAttribute("data-keyboard-focus","")),F.key==="Escape"||F.key==="Tab"&&F.shiftKey&&F.target===K){F.preventDefault(),F.stopPropagation(),H(!0);return}const q=F.target;if(q===K){if(F.key==="Enter"&&t.query.trim()){const Ae=je(Z.querySelector("[data-search-results]")??Z);Ae.length===1&&(F.preventDefault(),M(Ae[0]));return}if(F.key!=="ArrowDown"&&F.key!=="ArrowUp")return}const Y=q.closest(".pacom-space-choice")?.querySelector("[data-global-space-pick]"),Se=q.closest(".pacom-space-pop-col");if(F.key==="ArrowRight"&&Y){const Ae=e.byKey.get(Y.dataset.globalSpacePick);Ae&&e.children.has(Ae.key)&&(F.preventDefault(),P(Ae,Y,"right"));return}if(F.key==="ArrowLeft"&&Se&&!Se.hasAttribute("data-search-results")){const Ae=Se.dataset.spaceColumn==="floor"?"building":Se.dataset.spaceColumn==="building"?"project":void 0;Ae&&(F.preventDefault(),N(Ae));return}if(!["ArrowDown","ArrowUp","Home","End"].includes(F.key))return;const Q=je(Se??Z);if(!Q.length)return;F.preventDefault();const ye=Y?Q.indexOf(Y):-1,re=Q.length-1,Ve=F.key==="Home"?0:F.key==="End"?re:F.key==="ArrowDown"?Math.min(re,ye+1):ye<0?re:Math.max(0,ye-1);Oe(Q[Ve],!0)});const ne=F=>{F.target instanceof Node&&!D.contains(F.target)&&!h.contains(F.target)&&H()};document.addEventListener("focusin",ne,{signal:ee}),document.addEventListener("pointerdown",ne,{capture:!0,signal:ee});const ce=()=>{if(ve(),!ee.aborted&&!je().some(F=>F.tabIndex===0)){const F=je();Oe(F.find(q=>q.getAttribute("aria-current")==="true")??F[0],!!Z.contains(document.activeElement))}};window.addEventListener("resize",ce,{signal:ee}),document.addEventListener("transitionend",F=>{!D.contains(F.target)&&["width","padding","padding-left","margin-left","grid-template-columns","transform"].includes(F.propertyName)&&ce()},{capture:!0,signal:ee}),window.visualViewport?.addEventListener("resize",ce,{signal:ee}),window.visualViewport?.addEventListener("scroll",ve,{signal:ee}),document.addEventListener("scroll",F=>{D.contains(F.target)||ve()},{capture:!0,signal:ee});const Je=new IntersectionObserver(F=>{F.some(q=>!q.isIntersecting)&&H()});Je.observe(h);const qe=new MutationObserver(()=>{D.isConnected||w?.abort()});qe.observe(m.ownerDocument.body,{childList:!0,subtree:!0}),ee.addEventListener("abort",()=>{qe.disconnect(),Je.disconnect()},{once:!0})}}}function Yr(e){const t=new Map,a=2e3,o=()=>t.clear(),s=(i,p)=>{const g=t.get(i);if(g&&g.expiresAt>Date.now())return g.promise;const f={promise:p(),expiresAt:1/0};return t.set(i,f),f.promise.then(()=>{f.expiresAt=Date.now()+a},()=>{t.get(i)===f&&t.delete(i)}),f.promise};return{adapter:new Proxy(e,{get(i,p,g){if(p==="subscribeFloorEvents")return(c,v,w,y)=>i.subscribeFloorEvents(c,S=>((S.type==="telemetry.updated"||S.type==="device.connectivity")&&t.delete(`getFloorDevices:${c}`),S.type==="alarm.changed"&&(t.delete(`listAlarms:${c}`),t.delete(`listWorkOrders:${c}`)),v(S)),()=>{t.delete(`getFloorDevices:${c}`),t.delete(`listAlarms:${c}`),t.delete(`listWorkOrders:${c}`),w?.()},y);if(p==="getSpatialTree")return()=>s("getSpatialTree",()=>i.getSpatialTree());if(p==="getFloorDevices")return c=>s(`getFloorDevices:${c}`,()=>i.getFloorDevices(c));if(p==="listAlarms")return c=>s(`listAlarms:${c}`,()=>i.listAlarms(c));if(p==="listWorkOrders")return c=>s(`listWorkOrders:${c}`,()=>i.listWorkOrders(c));const f=Reflect.get(i,p,g);if(typeof f=="function"){const c=String(p),v=c.startsWith("get")||c.startsWith("list")||c.startsWith("subscribe")||c.startsWith("preview");return(...w)=>{v||o();const y=f.apply(i,w);return!v&&y instanceof Promise?y.finally(o):y}}return f}}),clear:o}}const ko=new WeakMap;function rs(e,t){const a=document.activeElement,o=a&&ko.get(a);return!o||!e.contains(a)?!1:(o.redraw=t,!0)}function Cl(e){const t=ko.get(e);ko.delete(e),t?.redraw&&queueMicrotask(()=>{e.isConnected&&t.redraw?.()})}function Xr(e){if(e){e.addEventListener("pointerdown",()=>{ko.set(e,{})});for(const t of["pointerup","pointercancel","lostpointercapture","blur"])e.addEventListener(t,()=>{setTimeout(()=>Cl(e),0)})}}function Ua(e,t){if(!e)return;let a=!1,o;const s=l=>{a||l.isComposing||o===e.value||(o=e.value,t(l))};e.addEventListener("compositionstart",()=>{a=!0,ko.set(e,{})}),e.addEventListener("compositionend",l=>{a=!1,Cl(e),s(l)}),e.addEventListener("input",s)}const ql=".pacom-tabs, .au-mode-seg, .dep-rail-list, .pacom-dock-modes",Jr=[[0,0],[40,.0859],[50,.1482],[60,.2198],[70,.3395],[80,.4408],[90,.5707],[100,.6652],[110,.7499],[120,.7996],[140,.872],[160,.9095],[180,.9364],[220,.9684],[280,.9916],[365,1]],Ri=365,Qr=':scope > button:is([aria-selected="true"],[aria-pressed="true"])';function Al(e,t){const a=e.getBoundingClientRect(),o=t.getBoundingClientRect();return{x:a.left-o.left+t.scrollLeft,y:a.top-o.top+t.scrollTop,width:a.width,height:a.height}}function cs(e){return e.id||JSON.stringify(e.dataset)}function Ml(e){const t=new Map;for(const a of e.querySelectorAll(ql)){const o=a.getAttribute("aria-label"),s=a.querySelector(":scope > button > .pacom-pill-surface");if(!o||!s)continue;const l=document.activeElement;t.set(o,{surface:s,button:cs(s.parentElement),bounds:Al(s,a),focused:l instanceof HTMLButtonElement&&l.parentElement===a?cs(l):void 0,scrollLeft:a.scrollLeft})}return t}function Xn(e,t=Ml(e)){for(const a of e.querySelectorAll(ql)){const o=a.querySelector(Qr);if(!o)continue;const s=t.get(a.getAttribute("aria-label")??""),l=s?.surface??document.createElement("span");if(l.className="pacom-pill-surface",l.setAttribute("aria-hidden","true"),l.parentElement!==o&&o.prepend(l),s&&a.getAttribute("role")==="group"&&(a.scrollLeft=s.scrollLeft,s.focused&&[...a.querySelectorAll(":scope > button")].find(y=>cs(y)===s.focused)?.focus({preventScroll:!0})),!s||s.button===cs(o))continue;l.getAnimations?.().forEach(w=>w.cancel());const i=s.bounds,p=Al(l,a);if(!i.width||!p.width||!l.animate||window.matchMedia("(prefers-reduced-motion: reduce)").matches)continue;const g=i.x-p.x,f=i.y-p.y,c=p.width-i.width-g,v=p.height-i.height-f;l.animate(Jr.map(([w,y])=>({offset:w/Ri,left:g*(1-y)+"px",right:c*(1-y)+"px",top:f*(1-y)+"px",bottom:v*(1-y)+"px"})),{duration:Ri,composite:"add"})}}typeof customElements<"u"&&!customElements.get("pacom-workspace-body")&&customElements.define("pacom-workspace-body",class extends HTMLElement{resize;frame=0;wide=[];main;connectedCallback(){const e=this.querySelector("main");if(!e||typeof ResizeObserver>"u")return;this.main=e;const t=[...e.querySelectorAll(".pacom-table-wrap > table.pacom-table")].filter(o=>o.tHead);if(!t.length)return;const a=()=>{this.wide=[];for(const o of t){const s=o.parentElement,l=o.getBoundingClientRect().width>s.clientWidth+.5;if(s.dataset.tableWidth=l?"wide":"fit",l){const i=o.closest(".pacom-subnav-main"),p=i&&getComputedStyle(i).overflowY==="auto"?i:e;this.wide.push({table:o,pane:p})}else o.tHead.style.removeProperty("--table-head-shift")}this.positionHeads()};this.resize=new ResizeObserver(a);for(const o of t)this.resize.observe(o),this.resize.observe(o.parentElement);this.resize.observe(e),a(),e.addEventListener("scroll",this.onScroll,{capture:!0,passive:!0})}positionHeads(){const e=this.main.getBoundingClientRect().top+this.main.clientTop;for(const{table:t,pane:a}of this.wide){const o=t.getBoundingClientRect(),s=t.tHead,l=Math.max(e,a.getBoundingClientRect().top+a.clientTop),i=Math.max(0,Math.min(l-o.top,o.height-s.offsetHeight));s.style.setProperty("--table-head-shift",i+"px")}}onScroll=e=>{this.frame||!this.wide.length||e.target!==this.main&&!this.wide.some(({pane:t})=>t===e.target)||(this.frame=requestAnimationFrame(()=>{this.frame=0,this.positionHeads()}))};disconnectedCallback(){this.resize?.disconnect(),this.main?.removeEventListener("scroll",this.onScroll,!0),cancelAnimationFrame(this.frame)}});const zi=".pacom-home-directory-body, .pacom-subnav-main, .pacom-subnav-layout .pacom-left-pane > .pacom-list, .pacom-table-wrap";function Pi(e){if(e.dataset.scrollPane)return e.dataset.scrollPane;const t=e.querySelector(":scope > table > thead");return t?"table:"+t.textContent?.trim():e.className}function ec(e,t){if(!e||e.dataset.scrollKey!==t)return;const a=e.scrollTop,o=new Map;for(const s of e.querySelectorAll(zi))(s.scrollLeft||s.scrollTop)&&o.set(Pi(s),{top:s.scrollTop,left:s.scrollLeft});return s=>{for(const l of s.querySelectorAll(zi)){const i=o.get(Pi(l));i&&l.scrollTo(i)}s.scrollTop=a}}const Ia={home:"首页",analysis:"数据分析",alarms:"告警工单",scenes:"场景",settings:"运行设置",deployment:"系统部署",account:"机构与账户"};function Aa(e,t,a){const o=Ia[t],s=JSON.stringify(a.scrollContext??[]),l=ec(e.querySelector(`#${t}-content`),s),i=e.querySelector(`#${t}-content`)?Ml(e):new Map,p=document.activeElement,g=p?.closest('[role="tablist"]'),f=g&&e.contains(g)?{label:g.getAttribute("aria-label"),index:[...g.querySelectorAll(Fl)].indexOf(p)}:void 0,c=p?.closest(".pacom-unified-rail button[aria-current]")&&e.contains(p),v=t==="deployment"?"部署正文":o+"正文";e.innerHTML=`
    <div class="pacom-shell pacom-workspace${t==="deployment"?" dep-workspace-shell":""}">
      <div class="pacom-unified-sheet ${a.menu?"pacom-sheet-with-menu":"pacom-sheet-page"}">
        <header class="pacom-header">
          <div class="pacom-header-top">
            <h1 class="pacom-title">${o}</h1>
            <div class="pacom-header-meta">${a.status??""}</div>
          </div>
        </header>
        ${a.menu?`<div class="pacom-workspace-menu-frame">${a.menu}</div>`:""}
        <pacom-workspace-body class="pacom-workspace-bounds">
          <main id="${t}-content" class="pacom-workspace-content" tabindex="-1" aria-label="${v}">
            ${a.menu?a.body:`<div class="pacom-page-layout">${a.body}</div>`}
          </main>
        </pacom-workspace-body>
        ${a.dock??""}
      </div>
    </div>
    ${a.dialogs??""}`;const w=e.querySelector(`#${t}-content`);w&&(w.dataset.scrollKey=s,l?.(w)),tc(e,f),Xn(e,i);const y=e.querySelector(".pacom-unified-rail"),S=y?.querySelector('[aria-current="true"]');y?.addEventListener("focusin",I=>{I.target instanceof HTMLElement&&ds(y,I.target,!0)}),y&&S&&(c&&S.focus({preventScroll:!0}),ds(y,S,!0)),e.querySelector(".pacom-header-meta")?.dispatchEvent(new Event("pacom-workspace-header",{bubbles:!0}))}function ds(e,t,a=!1){const o=e.scrollWidth>e.clientWidth,s=a&&e.scrollHeight>e.clientHeight;if(!o&&!s)return;const l=e.getBoundingClientRect(),i=t.getBoundingClientRect(),p=a?parseFloat(getComputedStyle(e).paddingLeft):0,g=(f,c,v,w)=>f<v?f-v:Math.max(0,c-w);if(o){const f=l.left+e.clientLeft;e.scrollLeft+=g(i.left,i.right,f+p,f+e.clientWidth-p)}if(s){const f=l.top+e.clientTop;e.scrollTop+=g(i.top,i.bottom,f+p,f+e.clientHeight-p)}}const Fl='button[role="tab"]:not(:disabled)';function tc(e,t){for(const a of e.querySelectorAll('[role="tablist"]')){const o=[...a.querySelectorAll(Fl)],s=g=>o.forEach(f=>{f.tabIndex=f===g?0:-1}),l=o.find(g=>g.getAttribute("aria-selected")==="true")??o[0],i=t&&t.index>=0&&t.label===a.getAttribute("aria-label"),p=i&&o[t.index]||l;s(p),p&&(i&&p.focus({preventScroll:!0}),ds(a,p)),a.addEventListener("focusout",g=>{(!(g.relatedTarget instanceof Node)||!a.contains(g.relatedTarget))&&s(o.find(f=>f.getAttribute("aria-selected")==="true")??l)}),a.addEventListener("keydown",g=>{const f=o.indexOf(g.target);if(f<0||g.altKey||g.ctrlKey||g.metaKey)return;let c;switch(g.key){case"ArrowLeft":c=(f+o.length-1)%o.length;break;case"ArrowRight":c=(f+1)%o.length;break;case"Home":c=0;break;case"End":c=o.length-1;break;default:return}g.preventDefault(),s(o[c]);const v=o[c];v&&(v.focus({preventScroll:!0}),ds(a,v))})}}const Ts=["org_admin","project_admin","operator","space_user"],ac=[{module:"首页与设备控制",org_admin:{text:"机构全范围读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"授权范围读写",tone:"online"},space_user:{text:"授权空间可控",tone:"online"}},{module:"数据分析与报表导出",org_admin:{text:"查看与导出",tone:"online"},project_admin:{text:"查看与导出",tone:"online"},operator:{text:"查看与导出",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"告警工单与运维工单",org_admin:{text:"处置与派单",tone:"online"},project_admin:{text:"处置与派单",tone:"online"},operator:{text:"处置与派单",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"场景与快捷场景",org_admin:{text:"编排与执行",tone:"online"},project_admin:{text:"编排与执行",tone:"online"},operator:{text:"执行与编排",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"运行设置（日历/能耗/保护）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"系统部署（项目/设备/拓扑）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"成员管理与限时提权审批",org_admin:{text:"机构级管理与审批",tone:"accent"},project_admin:{text:"项目内管理与审批",tone:"accent"},operator:{text:"仅查看本人提权",tone:"neutral"},space_user:{text:"不可见",tone:"neutral"}},{module:"安全与操作审计日志（SR 6.1）",org_admin:{text:"只读查阅（防篡改）",tone:"accent"},project_admin:{text:"只读查阅（防篡改）",tone:"accent"},operator:{text:"无权访问",tone:"neutral"},space_user:{text:"无权访问",tone:"neutral"}}];function ut(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function Rs(e){return e?e.slice(0,16).replace("T"," "):"—"}function Uo(e){return e==="deployment"?"系统部署":"运行设置"}async function nc(e,t,a,o,s){const l=a.scope.canManageMembers,i=a.scope.canGrantOverride,p=a.scope.canViewAuditLogs,g=i||a.role==="operator",f=a.scope.deploymentAccess==="project-directory",c=!f&&a.role!=="space_user";let v="profile";const w=t.mode==="live";let y=[],S=[],I=[],m={state:"loaded"},d={state:"loaded"},h={state:"loaded"};function L(qe,F){const{status:q,detail:Y}=ha(qe);return q==="forbidden"?{state:"forbidden",message:`无权查看${F}（403）`}:{state:"error",message:`${F}加载失败：${Y}`}}let D="",K="all",Z="all",ee="all",ae=!1,H=!1,oe="",fe=a.displayName,Ce=a.role==="org_admin"?"机构负责人":a.role==="project_admin"?"项目负责人":a.role==="operator"?"运行值守工程师":"园区空间用户",ve=w?"":"138-0013-8072",je="",Oe="";const me={profile:{label:"个人资料",icon:"user",subtitle:"管理个人联系信息、查看当前角色与空间授权范围，以及本人正在生效的临时提权。"},members:{label:"成员管理",icon:"users",subtitle:"严格落实唯一账号与独立认证（SR 1.1），按 4 级角色与空间范围维护机构成员。"},roles:{label:"角色权限",icon:"shield-check",subtitle:"遵循 IEC 62443-3-3 与等保 2.0 最小权限原则，写权限与读权限严格隔离。"},overrides:{label:"限时提权",icon:"key-round",subtitle:"按 IEC 62443-3-3 SR 2.1 RE 3 为运营人员授予限时修改权，必须记录审批人与事由，到期自动收回。"},audit:{label:"审计日志",icon:"file-text",subtitle:"按 SR 6.1 仅授权管理员只读访问，防篡改记录所有登录、控制、配置变更与越权拦截事件。"}};async function ke(qe){const[F,q,Y,Se]=await Promise.allSettled([qe?t.getSession():Promise.resolve(null),c?t.listOrgMembers():Promise.resolve([]),g?t.listOverrides():Promise.resolve([]),p?t.listAuditLogs():Promise.resolve([])]);q.status==="fulfilled"?(y=q.value,m={state:"loaded"}):(y=[],m=L(q.reason,"成员列表")),Y.status==="fulfilled"?(S=Y.value,d={state:"loaded"}):(S=[],d=L(Y.reason,"限时提权记录")),Se.status==="fulfilled"?(I=Se.value,h={state:"loaded"}):(I=[],h=L(Se.reason,"审计日志")),qe&&F.status==="fulfilled"&&F.value&&(a=F.value,o(F.value))}async function P(){await ke(!0),ce()}await ke(!1);function M(){const qe=["profile"];return c&&qe.push("members","roles"),g&&qe.push("overrides"),p&&qe.push("audit"),`
      <nav class="pacom-unified-rail" aria-label="机构与账户菜单">
          ${qe.map(F=>{const q=me[F],Y=F==="overrides"?S.filter(Se=>Se.status==="active").length:0;return`
                <button type="button" class="pacom-unified-item" aria-current="${v===F}" data-anav="${F}">
                  ${_e(q.icon,16)}
                  <span>${q.label}</span>
                  ${Y>0?`<span class="pacom-badge pacom-badge--accent" style="margin-left:auto;">${Y}</span>`:""}
                </button>`}).join("")}
      </nav>
    `}function N(){return v==="members"&&l?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-invite="1">+ 邀请成员</button>':v==="overrides"&&i?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-grant="1">+ 授予限时提权</button>':v==="audit"?'<span class="pacom-badge pacom-badge--neutral">只读防篡改 ｜ SR 6.1</span>':""}function z(){const qe=a.scope.activeOverrides.filter(q=>q.status==="active"),F=a.scope.allowedZoneIds?.length?`授权 ${a.scope.allowedFloorIds.length} 个楼层 ｜ ${a.scope.allowedZoneIds.length} 个指定功能区`:`授权 ${a.scope.allowedProjectIds.length} 个项目 ｜ ${a.scope.allowedBuildingIds.length} 栋楼宇 ｜ ${a.scope.allowedFloorIds.length} 个楼层`;return`
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">个人资料与联系方式</h2>
          <span class="pacom-badge pacom-badge--accent">${ut(a.roleLabel)}</span>
        </div>
        ${w?`<div class="pacom-settings-card" data-role="profile-readonly">
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">唯一身份与账号编号</span>
                    <span class="pacom-setting-desc">账号编号：${ut(a.userId)}（独立实名账号，禁止共用）</span>
                  </div>
                  <div class="pacom-setting-control">
                    <span style="font-weight:500;">${ut(a.displayName)}</span>
                  </div>
                </div>
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">所属机构与资料维护</span>
                    <span class="pacom-setting-desc">个人联系信息由所属机构账号中心统一维护，此处仅作只读核对。</span>
                  </div>
                  <span class="pacom-badge pacom-badge--neutral">${ut(a.orgName??"暂无机构信息")}</span>
                </div>
              </div>`:`<form class="pacom-settings-card" data-role="profile-form">
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">唯一身份与职务</span>
                    <span class="pacom-setting-desc">账号编号：${ut(a.userId)}（独立实名账号，禁止共用）</span>
                  </div>
                  <div class="pacom-setting-control" style="flex-wrap:wrap;">
                    <input class="pacom-input" style="width:140px;" name="displayName" value="${ut(fe)}" aria-label="显示姓名" required />
                    <input class="pacom-input" style="width:170px;" name="jobTitle" value="${ut(Ce)}" aria-label="岗位职务" />
                  </div>
                </div>
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">告警接收手机号</span>
                    <span class="pacom-setting-desc">用于接收重要告警短信与审批通知</span>
                  </div>
                  <div class="pacom-setting-control">
                    <input class="pacom-input" style="width:170px;" name="phone" value="${ut(ve)}" placeholder="138-xxxx-xxxx" aria-label="手机号" />
                    <button type="submit" class="pacom-btn pacom-btn--primary">保存资料</button>
                  </div>
                </div>
              </form>`}
      </section>

      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">当前权限与空间范围</h2>
          <span class="pacom-row-sub">${ut(F)}</span>
        </div>
        <div class="pacom-settings-card">
          <div class="pacom-setting-row">
            <div class="pacom-setting-meta">
              <span class="pacom-setting-title">角色职责</span>
              <span class="pacom-setting-desc">${ut(f?"按云平台授权查看项目和空间目录。":Di[a.role])}</span>
            </div>
            <span class="pacom-badge pacom-badge--online">${ut(a.roleLabel)}</span>
          </div>
          <div class="pacom-setting-row">
            <div class="pacom-setting-meta">
              <span class="pacom-setting-title">当前写权限状态</span>
              <span class="pacom-setting-desc">写权限独立授予，绝不隐含在只读访问中</span>
            </div>
            <div class="pacom-setting-control" style="flex-wrap:wrap;">
              <span class="pacom-badge ${a.scope.canControlDevices?"pacom-badge--online":"pacom-badge--neutral"}">设备控制：${a.scope.canControlDevices?"允许":"无"}</span>
              ${f?`<span class="pacom-badge pacom-badge--neutral">项目资料：${a.scope.projectProfileWriteIds?.length?"可编辑 "+a.scope.projectProfileWriteIds.length+" 个项目的名称与说明":"只读"}</span>`:a.role==="space_user"?'<span class="pacom-badge pacom-badge--neutral">配置与管理模块：不可见</span>':`<span class="pacom-badge ${a.scope.canEditSettings?"pacom-badge--online":"pacom-badge--warning"}">运行设置：${a.scope.canEditSettings?"可改":"只读"}</span>
                     <span class="pacom-badge ${a.scope.canEditDeployment?"pacom-badge--online":"pacom-badge--warning"}">系统部署：${a.scope.canEditDeployment?"可改":"只读"}</span>`}
            </div>
          </div>
          ${qe.length>0?qe.map(q=>`
                    <div class="pacom-setting-row">
                      <div class="pacom-setting-meta">
                        <span class="pacom-setting-title">生效中的限时提权：${ut(Uo(q.module))}（${q.durationHours}h）</span>
                        <span class="pacom-setting-desc">审批人：${ut(q.approvedBy)} ｜ 到期时间：${ut(Rs(q.expiresAt))} ｜ 事由：${ut(q.reason)}</span>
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
    `}function G(){if(m.state!=="loaded")return`<div class="pacom-alert-banner" role="alert" data-role="members-load-error">${ut(m.message??"成员列表加载失败")}</div>`;const qe=D.trim().toLowerCase(),F=y.filter(q=>K!=="all"&&q.role!==K?!1:qe?`${q.displayName} ${q.email} ${q.roleLabel} ${q.scopeSummary}`.toLowerCase().includes(qe):!0);return`
      <div class="pacom-log-toolbar">
        <div class="pacom-log-filters">
          <input class="pacom-input" name="memberSearch" style="width:240px;" data-member-search placeholder="搜索成员姓名或授权范围…" value="${ut(D)}" aria-label="搜索机构成员" />
          <select class="pacom-select" name="memberRoleFilter" data-role-filter aria-label="按角色筛选">
            <option value="all" ${K==="all"?"selected":""}>全部角色（${y.length}）</option>
            ${Ts.map(q=>`<option value="${q}" ${K===q?"selected":""}>${ut(mo[q])}</option>`).join("")}
          </select>
        </div>
        <span class="pacom-row-sub">显示 ${F.length} / ${y.length} 人</span>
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
              ${F.length===0?'<tr><td colspan="4"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>无匹配成员</strong><span>可调整搜索关键词或角色筛选。</span></div></td></tr>':F.map(q=>`
                        <tr>
                          <td>
                            <div style="display:flex; align-items:center; gap:10px;">
                              <span class="pacom-pop-avatar">${ut(q.displayName.slice(0,1))}</span>
                              <div>
                                <div style="font-weight:450;">${ut(q.displayName)}</div>
                                ${l?`<div class="pacom-row-sub">${ut(q.email)}</div>`:""}
                              </div>
                            </div>
                          </td>
                          <td><span class="pacom-badge ${q.role==="org_admin"||q.role==="project_admin"?"pacom-badge--accent":"pacom-badge--neutral"}">${ut(q.roleLabel)}</span></td>
                          <td><span class="pacom-row-sub">${ut(q.scopeSummary)}</span></td>
                          <td>
                            <span class="pacom-badge ${q.status==="active"?"pacom-badge--online":"pacom-badge--neutral"}">
                              ${q.status==="active"?"正常":q.status==="invited"?"邀请中":"已停用"}
                            </span>
                          </td>
                        </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `}function $e(){return`
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">四级标准角色说明</h2>
          <span class="pacom-row-sub">IEC 62443-3-3 SR 2.1 RE 2 ｜ 最小权限与职责分离</span>
        </div>
        <div class="pacom-settings-card">
          ${Ts.map(qe=>{const F=m.state==="loaded"?y.filter(q=>q.role===qe).length+" 人":m.state==="forbidden"?"无权查看人数":"人数读取失败";return`
              <div class="pacom-setting-row">
                <div class="pacom-setting-meta">
                  <span class="pacom-setting-title">${ut(mo[qe])}</span>
                  <span class="pacom-setting-desc">${ut(Di[qe])}</span>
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
                ${ac.map(qe=>`
                  <tr>
                    <td><strong style="font-weight:450;">${ut(qe.module)}</strong></td>
                    <td><span class="pacom-badge pacom-badge--${qe.org_admin.tone}">${ut(qe.org_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${qe.project_admin.tone}">${ut(qe.project_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${qe.operator.tone}">${ut(qe.operator.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${qe.space_user.tone}">${ut(qe.space_user.text)}</span></td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `}function Me(){return d.state!=="loaded"?`<div class="pacom-alert-banner" role="alert" data-role="overrides-load-error">${ut(d.message??"限时提权记录加载失败")}</div>`:`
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
                            <td><strong style="font-weight:450;">${ut(F.targetUserName)}</strong></td>
                            <td><span class="pacom-badge pacom-badge--accent">${ut(Uo(F.module))}</span></td>
                            <td>
                              <div>${F.durationHours} 小时</div>
                              <div class="pacom-row-sub">至 ${ut(Rs(F.expiresAt))}</div>
                            </td>
                            <td>
                              <div>${ut(F.approvedBy)}</div>
                              <div class="pacom-row-sub">${ut(F.reason)}</div>
                            </td>
                            <td>
                              <span class="pacom-badge ${F.status==="active"?"pacom-badge--online":F.status==="revoked"?"pacom-badge--warning":"pacom-badge--neutral"}">
                                ${F.status==="active"?"生效中":F.status==="revoked"?"已收回":"已到期"}
                              </span>
                            </td>
                            ${i?`<td style="text-align:right;">
                                    ${F.status==="active"?`<button type="button" class="pacom-btn pacom-btn--danger pacom-btn--sm" data-revoke-override="${ut(F.id)}">提前收回</button>`:`<span class="pacom-row-sub">${F.revokedBy?`${ut(F.revokedBy)} 收回`:"已结束"}</span>`}
                                  </td>`:""}
                          </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `}function Xe(){if(h.state!=="loaded")return`<div class="pacom-alert-banner" role="alert" data-role="audit-load-error">${ut(h.message??"审计日志加载失败")}</div>`;const qe=I.filter(F=>{if(Z==="success"&&F.result!=="success"||Z==="denied"&&F.result==="success")return!1;if(ee!=="all"){const q=`${F.action} ${F.target}`.toLowerCase();if(ee==="control"&&!q.includes("control")&&!q.includes("scene")||ee==="alarm"&&!q.includes("alarm")&&!q.includes("work")||ee==="deploy"&&!q.includes("deploy")&&!q.includes("plan")&&!q.includes("hardware")&&!q.includes("project")&&!q.includes("building")&&!q.includes("floor")&&!q.includes("zone")||ee==="settings"&&!q.includes("settings")||ee==="override"&&!q.includes("override"))return!1}return!0});return`
      <div class="pacom-log-toolbar">
        <div class="pacom-log-filters">
          <select class="pacom-select" name="auditActionCat" data-audit-cat aria-label="按行为类别筛选">
            <option value="all" ${ee==="all"?"selected":""}>全部操作类别</option>
            <option value="override" ${ee==="override"?"selected":""}>限时提权审批</option>
            <option value="control" ${ee==="control"?"selected":""}>设备控制与场景</option>
            <option value="alarm" ${ee==="alarm"?"selected":""}>告警与工单处置</option>
            <option value="deploy" ${ee==="deploy"?"selected":""}>系统部署与空间</option>
            <option value="settings" ${ee==="settings"?"selected":""}>运行设置变更</option>
          </select>
          <div class="pacom-tabs" role="tablist" aria-label="按执行结果筛选">
            <button type="button" class="pacom-tab" role="tab" aria-selected="${Z==="all"}" data-audit-filter="all">全部（${I.length}）</button>
            <button type="button" class="pacom-tab" role="tab" aria-selected="${Z==="success"}" data-audit-filter="success">成功</button>
            <button type="button" class="pacom-tab" role="tab" aria-selected="${Z==="denied"}" data-audit-filter="denied">已拦截</button>
          </div>
        </div>
        <span class="pacom-row-sub">共 ${qe.length} 条只读记录</span>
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
              ${qe.length===0?'<tr><td colspan="5"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>无匹配审计记录</strong><span>可放宽筛选条件查看全部日志。</span></div></td></tr>':qe.map(F=>`
                        <tr>
                          <td>
                            <div style="font-weight:450;">${ut(F.action)}</div>
                            ${F.detail?`<div class="pacom-row-sub">${ut(F.detail)}</div>`:""}
                          </td>
                          <td><code style="font-size:12px;">${ut(F.target)}</code></td>
                          <td>
                            <div>${ut(F.actor)}</div>
                            <div class="pacom-row-sub">${ut(mo[F.role]??F.role)}</div>
                          </td>
                          <td><span class="pacom-row-sub">${ut(Rs(F.at))}</span></td>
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
    `}function ne(){const qe=[];if(ae&&l){const F=a.role==="org_admin"?Ts:["project_admin","operator","space_user"];qe.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="邀请成员">
          <form class="dep-modal-card" data-role="invite-form" style="width:min(460px, 92vw);">
            <div class="dep-modal-head">
              <strong role="heading" aria-level="2" style="font-size:15px;">邀请新成员</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${_e("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${oe?`<div class="pacom-alert-banner" role="alert" data-role="account-modal-error">${ut(oe)}</div>`:""}
              <label class="dep-field">
                <span class="dep-field-label">成员电子邮箱（唯一登录账号）</span>
                <input class="pacom-input" name="email" type="email" placeholder="name@company.com" required />
              </label>
              <label class="dep-field">
                <span class="dep-field-label">分配角色</span>
                <select class="pacom-select" name="role">
                  ${F.map(q=>`<option value="${q}" ${q==="space_user"?"selected":""}>${ut(mo[q])}</option>`).join("")}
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
        </div>`)}if(H&&i){const F=y.filter(q=>q.role==="operator");qe.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="授予限时提权">
          <form class="dep-modal-card" data-role="grant-override-form" style="width:min(480px, 92vw);">
            <div class="dep-modal-head">
              <strong role="heading" aria-level="2" style="font-size:15px;">授予运营人员限时提权（SR 2.1 RE 3）</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${_e("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${oe?`<div class="pacom-alert-banner" role="alert" data-role="account-modal-error">${ut(oe)}</div>`:""}
              <label class="dep-field">
                <span class="dep-field-label">目标运营人员</span>
                <select class="pacom-select" name="targetUserId" required>
                  ${F.length===0?'<option value="">暂无运营人员</option>':F.map(q=>`<option value="${ut(q.userId)}">${ut(q.displayName)}（${ut(q.email)}）</option>`).join("")}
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
              <span class="pacom-row-sub">审批人：${ut(a.displayName)}</span>
              <div style="display:flex; gap:8px;">
                <button type="button" class="pacom-btn pacom-btn--sm" data-close-modals="1">取消</button>
                <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${F.length===0?"disabled":""}>确认授权</button>
              </div>
            </div>
          </form>
        </div>`)}return qe.join("")}function ce(){const qe=me[v],F=N();Aa(e,"account",{scrollContext:[v],menu:M(),status:`<span class="pacom-badge pacom-badge--neutral" data-desktop-role>${ut(a.roleLabel)}</span>`,dialogs:ne(),body:`
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head ${F?"pacom-unified-head--split":""}">
                <div class="pacom-unified-head-copy">
                  <h2 class="pacom-unified-title">${qe.label}</h2>
                  <p class="pacom-unified-subtitle">${qe.subtitle}</p>
                </div>
                ${F?`<div class="pacom-unified-head-actions">${F}</div>`:""}
              </div>
              ${je?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${ut(je)}</span></div>`:""}
              ${Oe?`<div class="pacom-alert-banner">${ut(Oe)}</div>`:""}
              ${v==="profile"?z():v==="members"?G():v==="roles"?$e():v==="overrides"?Me():Xe()}
            </div>
          </div>`}),Je()}function Je(){e.querySelectorAll("[data-anav]").forEach(F=>{F.addEventListener("click",()=>{v=F.dataset.anav??"profile",je="",Oe="",ce()})}),e.querySelector('[data-role="profile-form"]')?.addEventListener("submit",F=>{F.preventDefault();const q=new FormData(F.currentTarget);fe=String(q.get("displayName")??"").trim()||a.displayName,Ce=String(q.get("jobTitle")??"").trim()||Ce,ve=String(q.get("phone")??"").trim()||ve,je=`已保存个人资料：${fe}（${Ce}）｜ ${ve}`,ce()}),e.querySelector('[data-role="logout-btn"]')?.addEventListener("click",()=>{s()}),e.querySelector("[data-open-invite]")?.addEventListener("click",()=>{ae=!0,H=!1,oe="",ce()}),e.querySelector("[data-open-grant]")?.addEventListener("click",()=>{H=!0,ae=!1,oe="",ce()}),e.querySelectorAll("[data-close-modals]").forEach(F=>{F.addEventListener("click",()=>{ae=!1,H=!1,oe="",ce()})}),e.querySelectorAll("[data-modal-scrim]").forEach(F=>{F.addEventListener("click",q=>{q.target===F&&(ae=!1,H=!1,oe="",ce())})});const qe=e.querySelector("[data-member-search]");Ua(qe,F=>{const q=F.currentTarget,Y=q.selectionStart??q.value.length;D=q.value,ce();const Se=e.querySelector("[data-member-search]");Se&&(Se.focus(),Se.setSelectionRange(Y,Y))}),e.querySelector("[data-role-filter]")?.addEventListener("change",F=>{K=F.currentTarget.value,ce()}),e.querySelector('[data-role="invite-form"]')?.addEventListener("submit",async F=>{F.preventDefault(),oe="",Oe="";const q=F.currentTarget;if(q.inert)return;const Y=new FormData(q);q.inert=!0;try{const Se=await t.inviteOrgMember(String(Y.get("email")??""),String(Y.get("role")));ae=!1,oe="",je=`已向 ${Se.email} 发送「${Se.roleLabel}」邀请。`,await P()}catch(Se){if(oe=Se instanceof Error?Se.message:String(Se),q.isConnected){const Q=q.querySelector('[data-role="account-modal-error"]'),ye=Q??document.createElement("div");ye.className="pacom-alert-banner",ye.setAttribute("role","alert"),ye.setAttribute("data-role","account-modal-error"),ye.textContent=oe,Q||q.querySelector(".dep-modal-body")?.prepend(ye)}}finally{q.inert=!1,oe&&q.isConnected&&q.querySelector('[type="submit"]')?.focus()}}),e.querySelector('[data-role="grant-override-form"]')?.addEventListener("submit",async F=>{F.preventDefault(),oe="",Oe="";const q=F.currentTarget;if(q.inert)return;const Y=new FormData(q);q.inert=!0;try{const Se=await t.grantOverride({targetUserId:String(Y.get("targetUserId")??""),module:String(Y.get("module")??"deployment"),durationHours:Number(Y.get("durationHours")??8),reason:String(Y.get("reason")??"")});H=!1,oe="",je=`已为「${Se.targetUserName}」开启「${Uo(Se.module)}」${Se.durationHours} 小时限时修改权，到期自动收回。`,await P()}catch(Se){if(oe=Se instanceof Error?Se.message:String(Se),q.isConnected){const Q=q.querySelector('[data-role="account-modal-error"]'),ye=Q??document.createElement("div");ye.className="pacom-alert-banner",ye.setAttribute("role","alert"),ye.setAttribute("data-role","account-modal-error"),ye.textContent=oe,Q||q.querySelector(".dep-modal-body")?.prepend(ye)}}finally{q.inert=!1,oe&&q.isConnected&&q.querySelector('[type="submit"]')?.focus()}}),e.querySelectorAll("[data-revoke-override]").forEach(F=>{F.addEventListener("click",async()=>{const q=F.dataset.revokeOverride;if(q){Oe="";try{const Y=await t.revokeOverride(q);je=`已提前收回「${Y.targetUserName}」的「${Uo(Y.module)}」限时修改权。`,await P()}catch(Y){Oe=Y instanceof Error?Y.message:String(Y),ce()}}})}),e.querySelectorAll("[data-audit-filter]").forEach(F=>{F.addEventListener("click",()=>{Z=F.dataset.auditFilter??"all",ce()})}),e.querySelector("[data-audit-cat]")?.addEventListener("change",F=>{ee=F.currentTarget.value??"all",ce()})}ce()}function ri(e){return e.connectivity==="unknown"&&!e.hardwareBinding}function _l(e){const t=e.listSearch.trim().toLowerCase();return e.floorDevices.filter(a=>{const o=e.listStatusFilter;if((o==="online"||o==="offline")&&a.connectivity!==o||o==="waiting"&&!ri(a)||o==="unverified"&&a.physicalInstalled||e.listCategoryFilter!=="all"&&a.category!==e.listCategoryFilter)return!1;const s=a.hardwareBinding;return[a.name,e.getZoneLabel(a.logicalZoneId),s?.protocol,s?.networkAddress,s?.portOrChannel].some(l=>l?.toLowerCase().includes(t))})}function Dl(e,t,a){if(t.mode!==a||t.requestId!==e.requestId||t.kind!==e.kind||t.objectId!==e.objectId||!Array.isArray(t.results))throw new Error("回执与请求不匹配");const o=e.kind==="connection_probe"?[e.objectId]:e.deviceIds;if(new Map(t.results.map(p=>[p.targetId,p])).size!==t.results.length||t.results.some(p=>!o.includes(p.targetId)||!Number.isFinite(Date.parse(p.recordedAt))||!["queued","confirmed","failed"].includes(p.status)))throw new Error("回执目标或时间无效");const l=t.results.filter(p=>p.status==="confirmed").length,i=t.results.filter(p=>p.status==="failed").length;return{confirmed:l,failed:i,waiting:o.length-l-i,total:o.length}}function Tl(e,t){const a=new Set(t.map(i=>i.id)),o=new Map;let s=0;for(const{matchedFloorId:i}of e)!i||!a.has(i)?s++:o.set(i,(o.get(i)??0)+1);const l=new Set([...o].filter(([,i])=>i>1).map(([i])=>i));return{ready:e.length>0&&!s&&!l.size&&e.every(i=>!i.file.type||i.file.type.startsWith("image/")),counts:o,duplicates:l,missing:s}}function Un(e,t,a){return e.filter(o=>!a.allowedProjectIds.includes(o.projectId)||o.buildingId&&!a.allowedBuildingIds.includes(o.buildingId)||o.floorId&&!a.allowedFloorIds.includes(o.floorId)?!1:t.level==="all-projects"?!0:o.projectId!==t.projectId?!1:t.level==="project"?!0:o.buildingId===t.buildingId&&(t.level==="building"||o.floorId===t.floorId))}function ps(e){return e.status==="degraded"||e.status==="disconnected"}function oc(e,t){if(!t)return e.name;const a=e.name.split(/\s+/),o=t.toUpperCase();return a.length>1&&(a[0]?.toUpperCase()===o||a[0]?.toUpperCase().endsWith(o)&&/^[A-Z]\d+F$/i.test(a[0]))?a.slice(1).join(" "):e.name}function Ka(e,t,a=""){if(t?.level==="all-projects")return t;const o=t?.projectId??a,s=e.projects.find(l=>l.id===o)??e.projects.find(l=>l.id===a)??e.projects[0];if(!s)return{level:"all-projects"};if(t?.level==="building"||t?.level==="floor"){const l=e.buildings.find(i=>i.id===t.buildingId&&i.projectId===t.projectId&&i.projectId===s.id);if(l)return t.level==="floor"&&e.floors.some(i=>i.id===t.floorId&&i.buildingId===l.id)?t:{level:"building",projectId:s.id,buildingId:l.id}}return{level:"project",projectId:s.id}}function vs(e,t){return e.buildings.filter(a=>t.level==="all-projects"||a.projectId===t.projectId&&(t.level==="project"||a.id===t.buildingId))}function Va(e,t,a=!1){const o=e.floors.find(i=>i.id===t);if(!o)return"";const s=e.buildings.find(i=>i.id===o.buildingId),l=a&&e.projects.find(i=>i.id===s?.projectId);return[l&&l.name,s?.name,o.name].filter(Boolean).join(" / ")}const $n={open:"待分派",assigned:"已指派",in_progress:"处理中",resolved:"已解决",closed:"已关闭"},sc={critical:{label:"严重",cls:"pacom-badge--critical"},major:{label:"重要",cls:"pacom-badge--warning"},minor:{label:"一般",cls:"pacom-badge--accent"},info:{label:"提示",cls:"pacom-badge--neutral"}},ic={"zone-e7f-lab-east":"东侧实验区","zone-e7f-office-west":"西侧办公区","zone-e7f-meeting-702":"702 会议室","zone-e7f-corridor":"核心走廊与弱电井"};function lc(e){const t=`${e.title} ${e.message}`.toLowerCase();return t.includes("离线")||t.includes("modbus")||t.includes("心跳")?"建议先运行下方「单机自检（FTT）」或在「系统部署 → 网关与数据健康」核查 RS485/Modbus 链路状态，排除通信中断后再派单现场排查。":t.includes("co₂")||t.includes("co2")||t.includes("新风")?"建议在「首页」提高该区域新风/空调风速，或前往「场景」检查 CO₂ 联动阈值。":"建议先点击右侧「定位到首页」或「查看时序对比」核查实时工况，确认后可标记已处置或一键转工单。"}function rc(e){return e.severity==="critical"?{duration:"9.2h",trend:"↑ 24%",worsening:!0}:e.severity==="major"?{duration:"6.5h",trend:"↑ 18%",worsening:!0}:{duration:"2.1h",trend:"↓ 8%",worsening:!1}}function zs(e){const t=`${e.title} ${e.message}`.toLowerCase();return t.includes("离线")||t.includes("vav")||e.severity==="critical"?{costYuan:840,costLabel:"¥ 840/月",comfortLabel:"舒适度 -4%"}:t.includes("co₂")||t.includes("co2")||e.severity==="major"?{costYuan:580,costLabel:"¥ 580/月",comfortLabel:"空气质量关注"}:{costYuan:210,costLabel:"¥ 210/月",comfortLabel:"能效轻度偏离"}}async function cc(e,t,a){const o=new URLSearchParams(window.location.hash.split("?")[1]??""),s=o.get("alarm"),l=o.get("wo"),i=a.scope.canManageAlarms;let p=Ha(await t.getSpatialTree(),a.scope);function g(Y){return Y.level==="floor"?p.floors.some(Se=>Se.id===Y.floorId)?Y:{level:"all-projects"}:Y.level==="building"?p.buildings.some(Se=>Se.id===Y.buildingId)?Y:{level:"all-projects"}:Y.level==="project"?p.projects.some(Se=>Se.id===Y.projectId)?Y:{level:"all-projects"}:{level:"all-projects"}}let f=g(Wa());const c=p.floors.find(Y=>Y.id===o.get("floor")),v=p.buildings.find(Y=>Y.id===c?.buildingId);(s||l)&&c&&v&&(f={level:"floor",projectId:v.projectId,buildingId:v.id,floorId:c.id});const w=Jn();let y=!1,S=[],I=[],m=[],d=l?"workorders":"alarms",h="all",L="all",D="all",K=t.mode==="demo"?"impact":"time",Z=!1,ee="",ae=s,H=l,oe=null,fe=null,Ce="resolved";const ve=new Set,je=new Map,Oe=new Map,me=new Set,ke=new Map,P=new Map;let M=0,N=!1,z="loaded",G="loaded",$e=[],Me="",Xe="";function ne(Y){if(Y.level==="floor")return p.floors.some(Se=>Se.id===Y.floorId)?[Y.floorId]:[];if(Y.level==="building")return p.buildings.some(Se=>Se.id===Y.buildingId)?p.floors.filter(Se=>Se.buildingId===Y.buildingId).map(Se=>Se.id):[];if(Y.level==="project"){if(!p.projects.some(Q=>Q.id===Y.projectId))return[];const Se=new Set(p.buildings.filter(Q=>Q.projectId===Y.projectId).map(Q=>Q.id));return p.floors.filter(Q=>Se.has(Q.buildingId)).map(Q=>Q.id)}return p.floors.map(Se=>Se.id)}function ce(Y){const Se=P.get(Y.id);if(Se)return Se;if(t.mode!=="demo")return{estCost:"",actualCost:"",cmmsNo:"",assigneeGroup:Y.assigneeId??"",tasks:[],history:[]};const Q=Y.id.match(/(\d+)$/),ye=`WO-2026-${Q?Q[1]:Y.id.replace(/[^a-zA-Z0-9]/g,"").slice(-3).toUpperCase()}`,re={estCost:"¥ 450",actualCost:Y.status==="closed"?"¥ 380":"--",cmmsNo:ye,assigneeGroup:"暖通运维组",tasks:[{id:`${Y.id}-t1`,label:"核查设备供电与现场指示灯状态",done:Y.status!=="open"},{id:`${Y.id}-t2`,label:"实测送风/回风温度并确认执行器动作",done:Y.status==="resolved"||Y.status==="closed",reading:"23.6",unit:"°C"}],history:[{at:Y.createdAt?Y.createdAt.slice(5,16).replace("T"," "):"刚刚",text:`创建工单并同步至 CMMS（${ye}）`}]};return P.set(Y.id,re),re}async function Je(){const Y=++M,Se=ne(f);if(z="loaded",G="loaded",$e=[],Se.length===0){N=!1,S=[],I=[],m=[],ve.clear(),q();return}const Q=[],ye=[],re=[],Ve=[];let Ae=0,Te=0,we=0,Ne=0,B=0,j=0;for(let _=0;_<Se.length;_+=4){const X=await Promise.all(Se.slice(_,_+4).map(async Re=>{const[rt,Qe,nt]=await Promise.allSettled([t.listAlarms(Re),t.listWorkOrders(Re),t.getFloorDevices(Re)]);return{fid:Re,aRes:rt,wRes:Qe,dRes:nt}}));if(Y!==M)return;for(const{fid:Re,aRes:rt,wRes:Qe,dRes:nt}of X){const $=p.floors.find(le=>le.id===Re),R=[($?p.buildings.find(le=>le.id===$.buildingId):void 0)?.name,$?.name].filter(Boolean).join(" ")||Re,O=ii(Re,a.scope,nt.status==="fulfilled"?nt.value:[],rt.status==="fulfilled"?rt.value:[],Qe.status==="fulfilled"?Qe.value:[]);if(a.scope.allowedZoneIds?.length&&nt.status==="rejected"){const le=ha(nt.reason);le.status==="forbidden"?(Te++,B++):(we++,j++),Ve.push(`${R} 无法核实功能区的设备范围：${le.detail}`);continue}if(rt.status==="fulfilled")Ae+=1,Q.push(...O.alarms);else{const le=ha(rt.reason);le.status==="forbidden"?Te+=1:we+=1,Ve.push(`${R} 告警：${le.status==="forbidden"?"无权查看（403）":le.detail}`)}if(Qe.status==="fulfilled")Ne+=1,ye.push(...O.orders);else{const le=ha(Qe.reason);le.status==="forbidden"?B+=1:j+=1,Ve.push(`${R} 工单：${le.status==="forbidden"?"无权查看（403）":le.detail}`)}if(nt.status==="fulfilled")re.push(...ja(nt.value,Re,a.scope));else{const le=ha(nt.reason);Ve.push(`${R} 设备资料：${le.status==="forbidden"?"无权查看（403）":le.detail}`)}}}if(Y!==M)return;N=!1,S=Q,I=ye,m=re,$e=Ve,z=Te+we===0?"loaded":Ae>0?"partial":we===0?"forbidden":"error",G=B+j===0?"loaded":Ne>0?"partial":j===0?"forbidden":"error";const pe=new Set(S.filter(_=>_.status==="active"&&!je.has(_.id)).map(_=>_.id));for(const _ of Array.from(ve))pe.has(_)||ve.delete(_);I.forEach(_=>ce(_)),q()}function qe(Y){if(!Y)return{name:"楼层通用",zone:"当前范围",dev:null};const Se=m.find(re=>re.id===Y)??null;if(!Se)return{name:Y,zone:"当前范围",dev:null};const Q=Se.logicalZoneId?p.zones.find(re=>re.id===Se.logicalZoneId)?.name??ic[Se.logicalZoneId]:void 0,ye=p.floors.find(re=>re.id===Se.floorId)?.name??"当前楼层";return{name:Se.name,zone:Q??ye,dev:Se}}async function F(Y){const Se=qe(Y.deviceId).dev;if(!Se){ke.set(Y.id,{verdict:"fail",summary:`无法执行单机自检：未获取到设备（${Y.deviceId}）资料或资料加载失败，未向现场下发任何指令。`,steps:["1. 前置检查（Pre-check）：设备资料缺失，已中止诊断","2. 下发序列（Sequence）：未发起诊断请求"]}),ae=Y.id,q();return}if(Se.connectivity==="offline"){ke.set(Y.id,{verdict:"fail",summary:`前置检查未通过（FAIL）：「${Se.name}」当前通信离线，未向现场 BMS 下发任何覆盖指令。`,steps:["1. 前置检查（Pre-check）：设备离线，已安全中止","2. 下发序列（Sequence）：已跳过（保护现场工况）","3. 诊断建议：优先核查上游网关链路与现场供电状态"]}),ae=Y.id,q();return}if(!t.runDeploymentDiagnostic||!a.scope.canEditDeployment){ke.set(Y.id,{verdict:"warning",summary:"当前环境或账号权限未开放实时单机诊断接口，未下发试探指令。",steps:["1. 前置检查（Pre-check）：设备在线（资料已核对）","2. 下发序列（Sequence）：未调用真实诊断接口，不生成通过结论"]}),ae=Y.id,q();return}try{if(me.has(Y.id))return;me.add(Y.id);const Q=Oe.get(Y.id),ye=Q??{requestId:`ftt-alm-${Y.id}-${Date.now().toString(36)}`,kind:"device_test",projectId:Se.projectId,floorId:Se.floorId,objectId:Se.id,deviceIds:[Se.id]},re=Q&&t.getDeploymentDiagnostic?await t.getDeploymentDiagnostic(Q.requestId,Q):await t.runDeploymentDiagnostic(ye);if(Dl(ye,re,t.mode).waiting){Oe.set(Y.id,ye),ke.set(Y.id,{verdict:"warning",summary:"诊断已受理，等待设备回读。",steps:["请求编号："+ye.requestId]}),S.some(we=>we.id===Y.id)&&q();return}Oe.delete(Y.id);const Ae=re.results.find(we=>we.targetId===Se.id),Te=Ae?.status==="confirmed";ke.set(Y.id,{verdict:Te?"pass":"fail",summary:Te?`自检通过（PASS）：「${Se.name}」已收到网关诊断确认回执（${re.requestId}）。`:`自检未通过（FAIL）：「${Se.name}」诊断状态 ${Ae?.status??"failed"}（${Ae?.message??"未收到确认回执"}）。`,steps:[`1. 诊断请求编号：${re.requestId}（模式：${re.mode}）`,`2. 设备回执状态：${Ae?.status??"failed"}${Ae?.message?` ｜ ${Ae.message}`:""}`]})}catch(Q){ke.set(Y.id,{verdict:"fail",summary:`单机自检请求失败：${Q instanceof Error?Q.message:String(Q)}`,steps:["1. 诊断接口返回异常，未确认通过。"]})}finally{me.delete(Y.id)}S.some(Q=>Q.id===Y.id)&&(ae=Y.id,q())}function q(){if(y&&w.deferWhileComposing(q))return;const Y=S.filter(B=>B.status==="active"&&!je.has(B.id)),Se=I.filter(B=>!ce(B).cancelled&&(B.status==="open"||B.status==="assigned"||B.status==="in_progress")),Q=new Set(S.filter(B=>B.status==="acknowledged").map(B=>B.id)).size,ye=S.filter(B=>je.has(B.id)).length,re=ee.trim().toLowerCase(),Ve=S.filter(B=>{const j=je.has(B.id);if(h==="snoozed"){if(!j)return!1}else if(h==="active"){if(B.status!=="active"||j)return!1}else if(h==="acknowledged"){if(B.status!=="acknowledged")return!1}else if(j)return!1;if(D!=="all"&&B.severity!==D)return!1;if(!re)return!0;const pe=qe(B.deviceId);return`${B.title} ${B.message} ${pe.name} ${pe.zone} ${B.deviceId}`.toLowerCase().includes(re)}),Ae=new Map;for(const B of Ve){const j=qe(B.deviceId),pe=j.dev?.hardwareBinding?.gatewayId,_=pe?m.find(Qe=>Qe.id===pe&&Qe.floorId===B.floorId):void 0,X=Z?pe?`gw:${B.projectId}:${B.floorId}:${pe}`:`dev:${B.projectId}:${B.floorId}:${B.deviceId}`:B.id,Re=pe?`根因网关：${_?.name??pe}`:`根因设备：${j.name}`,rt=Ae.get(X)??{rootLabel:Re,items:[]};rt.items.push(B),Ae.set(X,rt)}const Te=Array.from(Ae.values());K==="impact"&&Te.sort((B,j)=>zs(j.items[0]).costYuan-zs(B.items[0]).costYuan);const we=I.filter(B=>{const j=ce(B);if(L==="cancelled"){if(!j.cancelled)return!1}else if(j.cancelled||L==="open"&&(B.status==="resolved"||B.status==="closed")||L==="resolved"&&B.status!=="resolved"||L==="closed"&&B.status!=="closed")return!1;if(!re)return!0;const pe=qe(B.deviceId);return`${B.title} ${B.description} ${B.id} ${j.cmmsNo} ${pe.name}`.toLowerCase().includes(re)});Aa(e,"alarms",{scrollContext:[d,f],body:`
          <div class="pacom-workspace-tools">
            ${w.render({placement:"content",tree:p,session:a,scope:f,alarmFloorIds:Y.map(B=>B.floorId),isOpen:y})}
            <div class="pacom-workspace-actions">
              ${d==="alarms"?`
                  <label style="display:inline-flex; align-items:center; gap:8px; font-size:13px; color:var(--pacom-text-body); cursor:pointer;">
                    <span>根因归并</span>
                    <button type="button" class="pacom-switch" role="switch" aria-checked="${Z}" data-toggle-group="1" aria-label="按拓扑根因归并">
                      <span class="pacom-switch-thumb"></span>
                    </button>
                  </label>`:""}
              <span class="pacom-badge ${a.scope.canManageAlarms?"pacom-badge--online":"pacom-badge--warning"}">
                ${a.scope.canManageAlarms?"可处置与转单":"只读权限"}
              </span>
              <button class="pacom-icon-btn" data-refresh-alarms="1" title="刷新告警与工单" aria-label="刷新告警与工单">${_e("refresh-cw",14)}</button>
            </div>
          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="告警工单视图">
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${d==="alarms"}" data-main-tab="alarms">实时告警${N?"":z==="loaded"?`（${S.length-ye}）`:z==="partial"?`（${S.length-ye}·不完整）`:"（读取异常）"}</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${d==="workorders"}" data-main-tab="workorders">运维工单${N?"":G==="loaded"?`（${I.length}）`:G==="partial"?`（${I.length}·不完整）`:"（读取异常）"}</button>
          </nav>

        <div class="pacom-content-page">
          ${N?'<p class="pacom-row-sub" role="status">正在读取所选范围…</p>':`<div class="pacom-kpi-strip" role="region" aria-label="告警闭环状态筛选">
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="active"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${d==="alarms"&&h==="active"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">待处理告警</span>
              <div class="pacom-kpi-value">${z==="forbidden"?"无权查看":z==="error"?"加载失败":`${Y.length}<span class="pacom-kpi-unit">条${z==="partial"?"（统计不完整）":""}</span>`}</div>
              <span class="pacom-kpi-delta">点击筛选待处理告警</span>
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="workorders"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${d==="workorders"&&L==="open"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">处理中工单</span>
              <div class="pacom-kpi-value">${G==="forbidden"?"无权查看":G==="error"?"加载失败":`${Se.length}<span class="pacom-kpi-unit">单${G==="partial"?"（统计不完整）":""}</span>`}</div>
              ${t.mode==="demo"?'<span class="pacom-kpi-delta">演示工单同步</span>':""}
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="acknowledged"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${d==="alarms"&&h==="acknowledged"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">已确认告警</span>
              <div class="pacom-kpi-value">${z==="loaded"||z==="partial"?`${Q}<span class="pacom-kpi-unit">项</span>`:"--"}</div>
            </button>
            <div class="pacom-kpi-cell">
              <span class="pacom-kpi-label">关单复发待查</span>
              <div class="pacom-kpi-value">—</div>
              <span class="pacom-kpi-delta">暂无复发记录数据</span>
            </div>
          </div>

          ${Me?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${n(Me)}</span></div>`:""}
          ${$e.length>0?`<div class="pacom-alert-banner" data-role="alarm-load-banner">${z==="partial"||G==="partial"?"部分楼层数据读取失败，统计不完整：":"数据读取受限或失败："}${n($e.slice(0,3).join("；"))}${$e.length>3?` 等 ${$e.length} 项`:""}</div>`:""}
          ${Xe?`<div class="pacom-alert-banner">${n(Xe)}</div>`:""}

          ${d==="alarms"?`
              <section class="pacom-table-card">
                <div class="pacom-table-toolbar">
                  <div class="pacom-table-toolbar-group" style="flex:1; min-width:min(240px,100%);">
                    <input class="pacom-input" name="alarmSearch" style="max-width:240px;" data-alarm-search placeholder="搜索告警、设备或功能区…" value="${n(ee)}" aria-label="搜索告警" />
                    <select class="pacom-select" name="severityFilter" data-severity-filter aria-label="按告警级别筛选">
                      <option value="all" ${D==="all"?"selected":""}>全部级别</option>
                      <option value="critical" ${D==="critical"?"selected":""}>严重</option>
                      <option value="major" ${D==="major"?"selected":""}>重要</option>
                      <option value="minor" ${D==="minor"?"selected":""}>一般</option>
                    </select>
                    <select class="pacom-select" name="alarmSort" data-alarm-sort aria-label="告警排序方式">
                      ${t.mode==="demo"?`<option value="impact" ${K==="impact"?"selected":""}>按影响优先</option>`:""}
                      <option value="time" ${K==="time"?"selected":""}>按触发时间</option>
                    </select>
                    <div class="pacom-tabs" role="group" aria-label="按状态筛选">
                      <button class="pacom-tab" aria-pressed="${h==="all"}" data-status-pill="all">全部</button>
                      <button class="pacom-tab" aria-pressed="${h==="active"}" data-status-pill="active">待处理</button>
                      <button class="pacom-tab" aria-pressed="${h==="acknowledged"}" data-status-pill="acknowledged">已确认</button>
                      ${t.mode==="demo"?`<button class="pacom-tab" aria-pressed="${h==="snoozed"}" data-status-pill="snoozed">已忽略（${ye}）</button>`:""}
                    </div>
                  </div>
                  <div class="pacom-table-toolbar-group">
                    ${ve.size>0&&a.scope.canManageAlarms?`<button type="button" class="pacom-btn pacom-btn--primary" data-batch-ack="1">批量确认（${ve.size}）</button>`:""}
                    <span class="pacom-row-sub">${z==="forbidden"?"无权查看":z==="error"?"加载失败":`共 ${Te.length} 项${z==="partial"?"（部分楼层缺失）":""}`}</span>
                  </div>
                </div>
                ${z==="forbidden"?'<div class="pacom-empty-state"><strong>无权查看告警列表（403）</strong><span>当前账号无权读取所选范围的告警记录，请联系管理员确认权限。</span></div>':z==="error"?'<div class="pacom-empty-state"><strong>告警列表加载失败</strong><span>接口返回异常，请稍后重试或检查网络与后端服务。</span></div>':ne(f).length===0?'<div class="pacom-empty-state"><strong>当前范围暂无楼层与告警数据</strong><span>该项目尚未建立楼宇或楼层，或暂未分配楼层权限。</span></div>':Te.length===0?'<div class="pacom-empty-state"><strong>当前条件下无告警</strong><span>楼层运行平稳，可切换筛选条件查看全部记录。</span></div>':`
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
                          ${Te.map(B=>{const j=B.items[0],pe=sc[j.severity]??{label:j.severity,cls:"pacom-badge--neutral"},_=qe(j.deviceId),X=t.mode==="demo"?rc(j):null,Re=(Date.now()-Date.parse(j.triggeredAt))/6e4,rt=zs(j),Qe=ae===j.id,nt=je.get(j.id),$=!!nt,A=ve.has(j.id),R=ke.get(j.id);return`
                                <tr>
                                  <td>
                                    <input type="checkbox" name="alarmCheck-${n(j.id)}" data-check-alarm="${n(j.id)}" ${A?"checked":""} ${!i||j.status!=="active"||$?"disabled":""} aria-label="选择 ${n(j.title)}" />
                                  </td>
                                  <td><span class="pacom-badge ${pe.cls}">${n(pe.label)}</span></td>
                                  <td>
                                    <div style="font-weight:500; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                      <span>${n(j.title)}</span>
                                      ${Z?`<span class="pacom-badge pacom-badge--accent">${n(B.rootLabel)}${B.items.length>1?` ｜ 影响 ${B.items.length} 项`:""}</span>`:""}
                                      ${R?`<span class="pacom-badge ${R.verdict==="pass"?"pacom-badge--online":"pacom-badge--critical"}">自检 ${n(R.verdict.toUpperCase())}</span>`:""}
                                    </div>
                                    <div class="pacom-row-sub">${n(j.message)}</div>
                                  </td>
                                  <td>
                                    <div style="font-weight:500;">${n(_.name)}</div>
                                    <div class="pacom-row-sub">${n(_.zone)}</div>
                                  </td>
                                  <td>
                                    ${t.mode==="demo"?`<div style="font-weight:500; color:var(--pacom-status-warning);">${n(rt.costLabel)}</div><div class="pacom-row-sub">${n(rt.comfortLabel)}</div>`:n(j.triggeredAt)}
                                  </td>
                                  <td>
                                    <div style="font-weight:500;">${X?n(X.duration):j.status!=="resolved"&&Number.isFinite(Re)&&Re>=0?`${Math.floor(Re)} 分钟`:"暂无数据"}</div>
                                    ${X?`<div class="pacom-row-sub" style="color:${X.worsening?"var(--pacom-status-warning)":"var(--pacom-status-online)"};">${n(X.trend)}</div>`:""}
                                  </td>
                                  <td>
                                    <span class="pacom-badge ${$?"pacom-badge--neutral":j.status==="active"?"pacom-badge--warning":"pacom-badge--online"}">
                                      ${$?`忽略 ${n(nt?.duration)}`:j.status==="active"?"待处理":j.status==="resolved"?"已恢复":"已确认"}
                                    </span>
                                  </td>
                                  <td>
                                    <div style="display:flex; justify-content:flex-end; gap:6px; align-items:center;">
                                      ${$?`<button class="pacom-btn" data-unsnooze="${n(j.id)}" ${i?"":"disabled"}>恢复监控</button>`:`
                                            ${j.status==="active"?`<button class="pacom-btn" data-mark-actioned="${n(j.id)}" ${i?"":"disabled"}>标记已处置</button>`:""}
                                            ${j.workOrderId?'<span class="pacom-badge pacom-badge--accent">已转单</span>':`<button class="pacom-btn pacom-btn--primary" data-to-wo="${n(j.id)}" ${i?"":"disabled"}>转工单</button>`}
                                          `}
                                      <button class="pacom-btn pacom-btn--ghost" data-expand-alarm="${n(j.id)}">${Qe?"收起":"诊断"}</button>
                                    </div>
                                  </td>
                                </tr>
                                ${Qe?`
                                    <tr class="pacom-table-detail-row">
                                      <td colspan="8">
                                        <div class="pacom-wo-workbench" style="gap:14px;">
                                          <div style="display:flex; flex-direction:column; gap:10px;">
                                            <div style="font-size:13px; color:var(--pacom-text-body);">
                                              <strong style="font-weight:500; color:var(--pacom-text-primary);">诊断建议：</strong>${n(lc(j))}
                                            </div>
                                            ${nt?`<div class="pacom-info-banner">忽略周期：${n(nt.duration)} ｜ 原因备注：${n(nt.reason)}</div>`:""}
                                            ${R?`
                                                <div class="pacom-banner ${R.verdict==="pass"?"pacom-banner--ok":R.verdict==="fail"?"pacom-banner--critical":""}" style="flex-direction:column; align-items:flex-start; gap:6px;">
                                                  <span class="pacom-banner-title">${n(R.summary)}</span>
                                                  <div style="display:flex; flex-direction:column; gap:2px; font-size:12px; color:var(--pacom-text-body);">
                                                    ${R.steps.map(O=>`<span>${n(O)}</span>`).join("")}
                                                  </div>
                                                </div>`:""}
                                            <div class="pacom-row-sub">告警编号 <code>${n(j.id)}</code> ｜ 设备编号 <code>${n(j.deviceId)}</code> ｜ 关联工单 ${n(j.workOrderId??"无")}</div>
                                          </div>
                                          <div style="display:flex; flex-direction:column; gap:8px; padding:12px 14px; border-radius:12px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-xs);">
                                            <strong role="heading" aria-level="3" style="font-size:12px; color:var(--pacom-text-secondary);">快速验真与处置</strong>
                                            <div style="display:flex; gap:6px; flex-wrap:wrap;">
                                              <button class="pacom-btn pacom-btn--primary" data-run-ftt="${n(j.id)}">${Oe.has(j.id)?"刷新诊断回执":"单机自检（FTT）"}</button>
                                              ${t.mode==="demo"&&!$&&j.status==="active"?`<button class="pacom-btn" data-open-snooze="${n(j.id)}" ${i?"":"disabled"}>限时忽略</button>`:""}
                                              <button class="pacom-btn" data-go-ts="${n(j.deviceId)}">时序对比 →</button>
                                              <button class="pacom-btn" data-locate-home="${n(j.deviceId)}" data-device-floor="${n(j.floorId)}">定位设备 →</button>
                                            </div>
                                            ${t.mode==="demo"&&oe===j.id?`
                                                <form data-snooze-form="${n(j.id)}" style="display:flex; flex-direction:column; gap:6px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle);">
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
              ${(()=>{const B=H?I.find(j=>j.id===H)??null:null;if(B){const j=qe(B.deviceId),pe=ce(B),_=!!(!i||pe.cancelled||B.status==="closed");return`
                  <section class="pacom-section" data-role="wo-workbench">
                    <div class="pacom-section-head">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <button type="button" class="pacom-btn" data-expand-wo="${n(B.id)}">← 返回运维工单列表</button>
                        <h2 class="pacom-section-title">${n(B.title)}</h2>
                        <span class="pacom-badge pacom-badge--accent">${n(t.mode==="demo"?pe.cmmsNo:B.id)}</span>
                        ${pe.cancelled?'<span class="pacom-badge pacom-badge--neutral">已取消</span>':""}
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <select class="pacom-select" name="woStatus-${n(B.id)}" data-wo-status="${n(B.id)}" aria-label="更新工单状态" ${_?"disabled":""}>
                          ${["open","assigned","in_progress","resolved","closed"].map(X=>`<option value="${X}" ${B.status===X?"selected":""}>${$n[X]}</option>`).join("")}
                          ${t.mode==="demo"?`<option value="cancelled" ${pe.cancelled?"selected":""}>已取消</option>`:""}
                        </select>
                      </div>
                    </div>
                    ${fe===B.id?`
                        <form data-close-wo-form="${n(B.id)}" class="pacom-card" style="gap:10px;">
                          <strong role="heading" aria-level="3" style="font-size:13px;">流转至「${$n[Ce]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
                          <div class="pacom-work-order-fields">
                            <input class="pacom-input" name="cause" placeholder="故障根因（如：Modbus 端子松动）" value="${n(pe.cause??"")}" required />
                            <input class="pacom-input" name="solution" placeholder="处置方案（如：紧固端子并重启采集确认回读）" value="${n(pe.solution??"")}" required />
                            <input class="pacom-input" name="actualCost" placeholder="实际费用（如 ¥380）" value="${n(pe.actualCost==="--"?"":pe.actualCost)}" />
                          </div>
                          <div style="display:flex; justify-content:flex-end; gap:8px;">
                            <button class="pacom-btn" type="button" data-cancel-close-wo="1">取消</button>
                            <button class="pacom-btn pacom-btn--primary" type="submit" ${i?"":"disabled"}>保存并更新状态</button>
                          </div>
                        </form>`:""}
                    ${t.mode==="live"?`<div class="pacom-card"><p>${n(B.description)}</p><div class="pacom-kv-grid">
                      <span>关联设备</span><span>${n(j.name)}</span><span>负责人</span><span>${n(B.assigneeId||"待分派")}</span>
                      <span>创建时间</span><span>${n(B.createdAt)}</span><span>更新时间</span><span>${n(B.updatedAt)}</span></div>
                      ${B.deviceId?`<button class="pacom-btn" data-locate-home="${n(B.deviceId)}" data-device-floor="${n(B.floorId)}">定位设备</button>`:""}</div>`:`<div class="pacom-wo-workbench">
                      <div style="display:flex; flex-direction:column; gap:14px;">
                        <div class="pacom-card" style="gap:10px;">
                          <strong role="heading" aria-level="3" style="font-size:14px;">工单描述与现场检查任务清单</strong>
                          <div class="pacom-row-sub">${n(B.description)}</div>
                          <div style="display:flex; flex-direction:column; gap:6px;">
                            ${pe.tasks.map(X=>`
                                <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; font-size:13px; padding:8px 12px; border-radius:10px; background:var(--pacom-surface-primary);">
                                  <span style="display:inline-flex; align-items:center; gap:8px;">
                                    <input type="checkbox" name="woTask-${n(X.id)}" data-wo-task="${n(B.id)}" data-task-id="${n(X.id)}" ${X.done?"checked":""} ${_?"disabled":""} />
                                    <span>${n(X.label)}</span>
                                  </span>
                                  ${X.unit?`<span class="pacom-row-sub">实测：${n(X.reading??"--")} ${n(X.unit)}</span>`:""}
                                </label>`).join("")}
                          </div>
                        </div>
                        <div class="pacom-card" style="gap:8px;">
                          <strong role="heading" aria-level="3" style="font-size:14px;">全生命周期操作历史</strong>
                          <div style="display:flex; flex-direction:column; gap:6px; font-size:13px; color:var(--pacom-text-body);">
                            ${pe.history.map(X=>`<span>• <span class="pacom-row-sub">${n(X.at)}</span> — ${n(X.text)}</span>`).join("")}
                          </div>
                        </div>
                      </div>
                      <div class="pacom-card" style="gap:10px;">
                        <strong role="heading" aria-level="3" style="font-size:14px;">工单摘要与费用核算</strong>
                        <div class="pacom-kv-grid">
                          <span class="pacom-kv-label">内部编号</span><span><code>${n(B.id)}</code></span>
                          <span class="pacom-kv-label">CMMS 同步</span><span><code>${n(pe.cmmsNo)}</code> ｜ 已同步</span>
                          <span class="pacom-kv-label">关联设备</span><span>${n(j.name)}（${n(j.zone)}）</span>
                          <span class="pacom-kv-label">处理工作组</span><span>${n(pe.assigneeGroup)}</span>
                          <span class="pacom-kv-label">费用核算</span><span>预估 ${n(pe.estCost)} / 实际 ${n(pe.actualCost)}</span>
                          <span class="pacom-kv-label">故障根因</span><span>${n(pe.cause??"待完单填写")}</span>
                          <span class="pacom-kv-label">处置方案</span><span>${n(pe.solution??"待完单填写")}</span>
                        </div>
                        <div style="display:flex; gap:8px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle);">
                          <button class="pacom-btn" data-go-ts="${n(B.deviceId??"")}">查看时序 →</button>
                          <button class="pacom-btn" data-locate-home="${n(B.deviceId??"")}" data-device-floor="${n(B.floorId)}">定位设备 →</button>
                        </div>
                      </div>
                    </div>`}
                  </section>`}return`
                <section class="pacom-table-card">
                  <div class="pacom-table-toolbar">
                    <div class="pacom-table-toolbar-group" style="flex:1; min-width:min(220px,100%);">
                      <input class="pacom-input" name="woSearch" style="max-width:240px;" data-alarm-search placeholder="搜索工单标题、编号或设备…" value="${n(ee)}" aria-label="搜索工单" />
                      <div class="pacom-tabs" role="group" aria-label="工单状态筛选">
                        <button class="pacom-tab" aria-pressed="${L==="all"}" data-wo-pill="all">全部</button>
                        <button class="pacom-tab" aria-pressed="${L==="open"}" data-wo-pill="open">进行中</button>
                        <button class="pacom-tab" aria-pressed="${L==="resolved"}" data-wo-pill="resolved">已解决</button>
                        <button class="pacom-tab" aria-pressed="${L==="closed"}" data-wo-pill="closed">已关闭</button>
                        ${t.mode==="demo"?`<button class="pacom-tab" aria-pressed="${L==="cancelled"}" data-wo-pill="cancelled">已取消</button>`:""}
                      </div>
                    </div>
                    <span class="pacom-row-sub">共 ${we.length} 条工单</span>
                  </div>
                  ${we.length===0?'<div class="pacom-empty-state"><strong>暂无符合条件的运维工单</strong><span>可在「实时告警」中一键将告警转为运维工单。</span></div>':`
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
                            ${we.map(j=>{const pe=qe(j.deviceId),_=ce(j),X=!!(!i||_.cancelled||j.status==="closed");return`
                                  <tr>
                                    <td>
                                      <div style="font-weight:500; display:flex; align-items:center; gap:6px;">
                                        <span>${n(j.title)}</span>
                                        ${_.cancelled?'<span class="pacom-badge pacom-badge--neutral">已取消</span>':""}
                                      </div>
                                      <div class="pacom-row-sub">${n(j.description)} ｜ <code>${n(j.id)}</code></div>
                                    </td>
                                    <td>
                                      <div style="font-weight:500;">${n(pe.name)}</div>
                                      <div class="pacom-row-sub">${n(pe.zone)}</div>
                                    </td>
                                    <td>
                                      ${t.mode==="live"?n(j.assigneeId||"待分派"):`<div style="font-weight:500;"><code>${n(_.cmmsNo)}</code> <span class="pacom-badge pacom-badge--online">已同步</span></div>
                                      <div class="pacom-row-sub">${n(_.assigneeGroup)} ｜ 预估 ${n(_.estCost)}</div>`}
                                    </td>
                                    <td>
                                      <div style="display:flex; justify-content:flex-end; gap:6px; align-items:center;">
                                        <select class="pacom-select" name="woStatusList-${n(j.id)}" data-wo-status="${n(j.id)}" aria-label="更新工单状态" ${X?"disabled":""}>
                                          ${["open","assigned","in_progress","resolved","closed"].map(Re=>`<option value="${Re}" ${j.status===Re?"selected":""}>${$n[Re]}</option>`).join("")}
                                          ${t.mode==="demo"?`<option value="cancelled" ${_.cancelled?"selected":""}>已取消</option>`:""}
                                        </select>
                                        <button class="pacom-btn" data-expand-wo="${n(j.id)}">进入详情 →</button>
                                      </div>
                                    </td>
                                  </tr>
                                  ${fe===j.id?`
                                      <tr class="pacom-table-detail-row">
                                        <td colspan="4">
                                          <form data-close-wo-form="${n(j.id)}" style="display:flex; flex-direction:column; gap:8px; padding:12px; border-radius:12px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-xs);">
                                            <strong role="heading" aria-level="3" style="font-size:13px;">流转至「${$n[Ce]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
                                            <div class="pacom-work-order-fields">
                                              <input class="pacom-input" name="cause" placeholder="故障根因（如：Modbus 端子松动）" value="${n(_.cause??"")}" required />
                                              <input class="pacom-input" name="solution" placeholder="处置方案（如：紧固端子并重启采集确认回读）" value="${n(_.solution??"")}" required />
                                              <input class="pacom-input" name="actualCost" placeholder="实际费用（如 ¥380）" value="${n(_.actualCost==="--"?"":_.actualCost)}" />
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
    `}),w.bind(e,{onToggle:()=>{y=!y,q(),y&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{y=!1},onPick:B=>{f=B,S=[],I=[],m=[],N=!0,ve.clear(),ae=null,H=null,oe=null,fe=null,Me="",Xe="",q(),Je()}}),e.querySelectorAll("[data-main-tab]").forEach(B=>{B.addEventListener("click",()=>{d=B.dataset.mainTab??"alarms",Me="",q()})}),e.querySelectorAll("[data-kpi-filter]").forEach(B=>{B.addEventListener("click",()=>{const j=B.dataset.kpiFilter;Me="",j==="workorders"?(d="workorders",L=L==="open"?"all":"open"):(j==="active"||j==="acknowledged")&&(d="alarms",h=h===j?"all":j),q()})}),e.querySelectorAll("[data-status-pill]").forEach(B=>{B.addEventListener("click",()=>{h=B.dataset.statusPill??"all",q()})}),e.querySelectorAll("[data-wo-pill]").forEach(B=>{B.addEventListener("click",()=>{L=B.dataset.woPill??"all",q()})}),e.querySelector("[data-refresh-alarms]")?.addEventListener("click",()=>{Me="",Je()}),e.querySelector("[data-toggle-group]")?.addEventListener("click",()=>{Z=!Z,q()}),e.querySelector("[data-severity-filter]")?.addEventListener("change",B=>{D=B.currentTarget.value,q()}),e.querySelector("[data-alarm-sort]")?.addEventListener("change",B=>{K=B.currentTarget.value??"impact",q()});const Ne=e.querySelector("[data-alarm-search]");Ua(Ne,B=>{const j=B.currentTarget,pe=j.selectionStart??j.value.length;ee=j.value,q();const _=e.querySelector("[data-alarm-search]");_&&(_.focus(),_.setSelectionRange(pe,pe))}),e.querySelectorAll("[data-check-alarm]").forEach(B=>{B.addEventListener("change",()=>{if(!i)return;const j=B.dataset.checkAlarm;j&&(B.checked?ve.add(j):ve.delete(j),q())})}),e.querySelector("[data-batch-ack]")?.addEventListener("click",async()=>{if(!i)return;Xe="";const B=new Set(S.filter(pe=>pe.status==="active"&&!je.has(pe.id)).map(pe=>pe.id)),j=Array.from(ve).filter(pe=>B.has(pe));if(j.length===0){ve.clear(),q();return}try{for(const pe of j)await t.acknowledgeAlarm(pe,"告警中心批量确认");ve.clear(),Me=`已批量确认 ${j.length} 条告警。`,await Je()}catch(pe){Xe=pe instanceof Error?pe.message:String(pe),q()}}),e.querySelectorAll("[data-expand-alarm]").forEach(B=>{B.addEventListener("click",()=>{const j=B.dataset.expandAlarm??null;ae=ae===j?null:j,oe=null,q(),j&&e.querySelector(`[data-expand-alarm="${CSS.escape(j)}"]`)?.focus({preventScroll:!0})})}),e.querySelectorAll("[data-expand-wo]").forEach(B=>{B.addEventListener("click",()=>{const j=B.dataset.expandWo??null;H=H===j?null:j,q(),j&&e.querySelector(`[data-expand-wo="${CSS.escape(j)}"]`)?.focus({preventScroll:!0})})}),e.querySelectorAll("[data-run-ftt]").forEach(B=>{B.addEventListener("click",()=>{const j=S.find(pe=>pe.id===B.dataset.runFtt);j&&F(j)})}),e.querySelectorAll("[data-open-snooze]").forEach(B=>{B.addEventListener("click",()=>{i&&(oe=B.dataset.openSnooze??null,q())})}),e.querySelector("[data-cancel-snooze]")?.addEventListener("click",()=>{oe=null,q()}),e.querySelectorAll("[data-snooze-form]").forEach(B=>{B.addEventListener("submit",j=>{if(j.preventDefault(),!i)return;const pe=B.dataset.snoozeForm;if(!pe)return;const _=new FormData(B),X=String(_.get("duration")??"24h"),Re=String(_.get("reason")??"").trim()||"现场核查中";je.set(pe,{duration:X,reason:Re}),ve.delete(pe),oe=null,Me=`已限时忽略该告警（${X} ｜ ${Re}），可在「已忽略」页签中随时恢复。`,q()})}),e.querySelectorAll("[data-unsnooze]").forEach(B=>{B.addEventListener("click",()=>{if(!i)return;const j=B.dataset.unsnooze;j&&(je.delete(j),Me="已恢复该告警的实时监控。",q())})}),e.querySelectorAll("[data-go-ts]").forEach(B=>{B.addEventListener("click",()=>{const j=B.dataset.goTs??"";window.location.hash=`#analysis?tab=timeseries&device=${encodeURIComponent(j)}`})}),e.querySelectorAll("[data-locate-home]").forEach(B=>{B.addEventListener("click",()=>{const j=B.dataset.locateHome??"",pe=B.dataset.deviceFloor;window.location.hash=j&&pe?`#home?${new URLSearchParams({floor:pe,device:j})}`:"#home"})}),e.querySelectorAll("[data-mark-actioned]").forEach(B=>{B.addEventListener("click",async()=>{if(!i)return;Xe="";const j=B.dataset.markActioned;try{await t.acknowledgeAlarm(j,"现场自处理完成（Mark Actioned）"),ve.delete(j),Me="已确认该告警并记录现场处理说明。",await Je()}catch(pe){Xe=pe instanceof Error?pe.message:String(pe),q()}})}),e.querySelectorAll("[data-to-wo]").forEach(B=>{B.addEventListener("click",async()=>{if(!i)return;Xe="";const j=S.find(pe=>pe.id===B.dataset.toWo);if(j)try{await t.createWorkOrder({floorId:j.floorId,deviceId:j.deviceId,alarmId:j.id,title:`处置告警：${j.title}`,description:j.message}),Me=`已将「${j.title}」转为运维工单。`,await Je()}catch(pe){Xe=pe instanceof Error?pe.message:String(pe),q()}})}),e.querySelectorAll("[data-wo-status]").forEach(B=>{B.addEventListener("change",async()=>{if(!i)return;const j=B.dataset.woStatus,pe=B.value;if(Xe="",pe==="cancelled"){if(t.mode!=="demo")return;const _=I.find(X=>X.id===j);if(_){const X=ce(_);X.cancelled=!0,X.history.unshift({at:"刚刚",text:"将工单标记为「已取消」（不计入已关闭闭环率）"}),Me="工单已移入「已取消」分类并锁定编辑。",q()}return}if(t.mode==="demo"&&(pe==="resolved"||pe==="closed")){fe=j,Ce=pe,q();return}try{B.disabled=!0;const _=await t.updateWorkOrderStatus(j,pe);if(_?.id!==j||_.status!==pe)throw new Error("尚未收到该工单的状态确认。");const X=I.find(Re=>Re.id===j);X&&ce(X).history.unshift({at:"刚刚",text:`状态变更为「${$n[pe]}」`}),Me="工单状态已更新。",await Je()}catch(_){Xe=_ instanceof Error?_.message:String(_),await Je()}})}),e.querySelector("[data-cancel-close-wo]")?.addEventListener("click",()=>{fe=null,q()}),e.querySelectorAll("[data-close-wo-form]").forEach(B=>{B.addEventListener("submit",async j=>{if(j.preventDefault(),!i||t.mode!=="demo")return;const pe=B.dataset.closeWoForm,_=new FormData(B),X=String(_.get("cause")??"").trim(),Re=String(_.get("solution")??"").trim(),rt=String(_.get("actualCost")??"").trim();try{await t.updateWorkOrderStatus(pe,Ce);const Qe=I.find(nt=>nt.id===pe);if(Qe){const nt=ce(Qe);nt.cause=X,nt.solution=Re,rt&&(nt.actualCost=rt),nt.history.unshift({at:"刚刚",text:`流转至「${$n[Ce]}」｜ 根因：${X}`})}fe=null,H=pe,Me=`工单已更新为「${$n[Ce]}」，根因与方案已沉淀归档。`,await Je()}catch(Qe){Xe=Qe instanceof Error?Qe.message:String(Qe),q()}})}),e.querySelectorAll("[data-wo-task]").forEach(B=>{B.addEventListener("change",()=>{if(!i)return;const j=I.find(X=>X.id===B.dataset.woTask);if(!j)return;const _=ce(j).tasks.find(X=>X.id===B.dataset.taskId);_&&(_.done=B.checked),q()})})}await Je()}function ba(e){if(typeof e=="number"&&Number.isFinite(e))return String(e);const t=String(e??"");return'"'+(/^\s*[=+@-]|^[\t\r\n]/.test(t)?"'"+t:t).replaceAll('"','""')+'"'}const dc=_e("chevron-down",12),Vo=[{id:"energy",label:"能源",desc:"分项能耗、峰谷负荷与节能基线对比"},{id:"environment",label:"环境",desc:"ASHRAE 舒适带、室内温湿度与 CO₂ 空气质量"},{id:"occupancy",label:"占用",desc:"工位与会议室空间利用率分析"},{id:"health",label:"设备健康",desc:"在线率、通信延迟与数采断流分布"},{id:"carbon",label:"碳排放",desc:"等效碳排强度与节能减碳基线"}],pc={energy:{title:"分项能耗构成与节能估算",summary:"已实现月度节省约 ¥ 1,420（潜在可再挖潜 ¥ 680），主要来自非占用时段暖通降载。",items:[{name:"暖通空调系统",pct:54.2,detail:"1,206 kWh",color:"var(--pacom-chart-series-1)"},{name:"智能照明回路",pct:28.6,detail:"637 kWh",color:"var(--pacom-chart-series-2)"},{name:"实验仪器与插座",pct:12.4,detail:"276 kWh",color:"var(--pacom-chart-series-3)"},{name:"网关与公共设施",pct:4.8,detail:"107 kWh",color:"var(--pacom-chart-series-4)"}]},environment:{title:"ASHRAE 舒适带与室内空气质量",summary:"全天温湿度综合达标率 96.2%，室内空间 CO₂ 全程低于 650 ppm。",items:[{name:"温度舒适区间（22–25°C）",pct:96.2,detail:"均温 23.4°C",color:"var(--pacom-chart-series-3)"},{name:"相对湿度达标（40–60%）",pct:94.5,detail:"均湿 51%",color:"var(--pacom-chart-series-1)"},{name:"室内 CO₂ 优良（<600 ppm）",pct:98.1,detail:"峰值 540 ppm",color:"var(--pacom-chart-series-2)"}]},occupancy:{title:"空间类型利用率分布",summary:"工作日 09:30–17:30 为使用高峰，午间与晚间具备进一步节能空间。",items:[{name:"东侧实验区",pct:74,detail:"高频使用",color:"var(--pacom-chart-series-1)"},{name:"702 会议室",pct:62,detail:"日均 4.8 小时",color:"var(--pacom-chart-series-2)"},{name:"西侧办公区",pct:52,detail:"弹性工位",color:"var(--pacom-chart-series-3)"}]},health:{title:"子系统在线与通信健康度",summary:"边缘网关与照明/传感链路运行稳定，1 台 VAV 离线待复核。",items:[{name:"照明与调光回路",pct:100,detail:"全部在线",color:"var(--pacom-status-online)"},{name:"环境传感网络",pct:100,detail:"延迟 18 ms",color:"var(--pacom-chart-series-1)"},{name:"暖通末端控制",pct:50,detail:"1 台离线",color:"var(--pacom-status-warning)"}]},carbon:{title:"碳排放来源拆解",summary:"按华南电网排放因子折算，本周期较基线减少碳排约 86 kgCO₂e。",items:[{name:"暖通制冷碳排",pct:54.2,detail:"634 kgCO₂e",color:"var(--pacom-chart-series-1)"},{name:"照明用电碳排",pct:28.6,detail:"335 kgCO₂e",color:"var(--pacom-chart-series-2)"},{name:"设备与基础负荷",pct:17.2,detail:"201 kgCO₂e",color:"var(--pacom-chart-series-4)"}]}},uc=[{name:"14:00–16:00 峰值时段（主空调主机 + FCU）",pct:88,detail:"峰值 42.6 kW",color:"var(--pacom-status-warning)"},{name:"10:00–12:00 上午高峰（实验区全负荷）",pct:76,detail:"36.8 kW",color:"var(--pacom-chart-series-1)"},{name:"19:00–21:00 晚间值守（基础照明与通风）",pct:29,detail:"14.2 kW",color:"var(--pacom-chart-series-3)"}],Ma=[1,3,4,2,5,6].map(e=>`var(--pacom-chart-series-${e})`);function Rl(e){return e<Ma.length?"none":`${4+Math.floor(e/Ma.length)*2} 3`}function Ys(e){return`<svg aria-hidden="true" width="20" height="8" viewBox="0 0 20 8" style="flex:none"><line x1="1" x2="19" y1="4" y2="4" stroke="${Ma[e%Ma.length]}" stroke-width="2" stroke-linecap="round" stroke-dasharray="${Rl(e)}"/></svg>`}function Xs(e){let t=0;for(const a of e)t=Math.imul(t,31)+a.charCodeAt(0)>>>0;return t%Ma.length}function mc(e,t){const a=new Set(e),o=new Map([...t].filter(([l])=>a.has(l))),s=new Set(o.values());for(const l of[...a].sort()){if(o.has(l))continue;const i=Xs(l);let p=0,g=i;for(;s.has(g);)p++,g=Math.floor(p/Ma.length)*Ma.length+(i+p)%Ma.length;o.set(l,g),s.add(g)}return o}function fc(e,t){const a=Number(String(e).replaceAll(",","")),o=t??"";return Number.isFinite(a)?o==="kWh"&&Math.abs(a)>=1e4?{value:(a/1e3).toFixed(1),unit:"MWh",title:`精确值：${a.toLocaleString("en-US")} kWh`}:{value:Number.isInteger(a)?a.toLocaleString("en-US"):a.toLocaleString("en-US",{maximumFractionDigits:1}),unit:o,title:`${a.toLocaleString("en-US")} ${o}`.trim()}:{value:e,unit:o,title:`${e} ${o}`.trim()}}function vc(e,t){const a=Math.max(...e.series.map(w=>Math.max(w.value,w.baseline??0)),1),o=46,s=34,l=36,i=Math.max(e.series.length*(o+s)+l*2,620),p=228,g=184,f=132,c=[0,.25,.5,.75,1].map(w=>{const y=Math.round(g-w*f);return`<line x1="${l-8}" y1="${y}" x2="${i-18}" y2="${y}" stroke="color-mix(in oklch, var(--pacom-stroke-light) 55%, transparent)" stroke-dasharray="${w===0?"0":"3 3"}" />`}).join(""),v=e.series.map((w,y)=>{const S=l+y*(o+s),I=Math.max(0,Math.round(w.value/a*f)),m=g-I,d=typeof w.baseline=="number"&&w.value>w.baseline*1.08,h=d?`<rect x="${S-8}" y="34" width="${o+16}" height="${g-34}" rx="8" fill="color-mix(in oklch, var(--pacom-status-critical) 9%, transparent)" />`:"",L=typeof w.baseline=="number"?`<line x1="${S-5}" y1="${Math.round(g-w.baseline/a*f)}" x2="${S+o+5}" y2="${Math.round(g-w.baseline/a*f)}" stroke="var(--pacom-chart-series-2)" stroke-width="1.5" stroke-dasharray="3 2" opacity="0.6" />`:"",D=t&&(d||y===1)?`<g><title>${d?"事件：告警触发 / 负荷超基线":"事件：执行节能排程下发"}</title><circle cx="${S+o/2}" cy="18" r="7" fill="${d?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"}" /><text x="${S+o/2}" y="21" text-anchor="middle" font-size="8.5" font-weight="500" fill="var(--pacom-surface-card)">${d?"!":"S"}</text></g>`:"",K=w.value>=1e4?`${(w.value/1e3).toFixed(1)}k`:w.value.toLocaleString("en-US");return`
        ${h}
        ${L}
        ${D}
        <g>
          <title>${n(w.label)}：实测 ${w.value.toLocaleString("en-US")} ${n(e.unit)}${w.baseline!==void 0?` / 基线 ${w.baseline.toLocaleString("en-US")} ${n(e.unit)}`:""}</title>
          <rect x="${S}" y="${m}" width="${o}" height="${I}" rx="7" fill="${d?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"}" opacity="0.88" />
        </g>
        <text x="${S+o/2}" y="${m-8}" text-anchor="middle" font-size="11" font-weight="500" fill="var(--pacom-text-primary)">${K}</text>
        <text x="${S+o/2}" y="${g+22}" text-anchor="middle" font-size="11" fill="var(--pacom-text-secondary)">${n(w.label)}</text>
      `}).join("");return`
    <svg viewBox="0 0 ${i} ${p}" style="width:100%; height:232px; display:block;" role="img" aria-label="${n(e.category)} 趋势图">
      ${c}
      ${v}
    </svg>
  `}function gc(e){const t=e.connectivity==="offline";if(e.category==="hvac"){const a=Number(e.telemetry.setpoint?.value??24);return[{id:`${e.id}:temp`,deviceId:e.id,deviceName:e.name,pointKey:"temp",label:"室内温度",unit:"°C",points:t?[23.8,24,24.1,null,null,null,null,null]:[a+.8,a+.6,a+.3,a,a-.2,a+.1,a+.2,a],offline:t},{id:`${e.id}:setpoint`,deviceId:e.id,deviceName:e.name,pointKey:"setpoint",label:"设定温度",unit:"°C",points:t?[24,24,24,null,null,null,null,null]:[a,a,a,a,a,a,a,a],offline:t},{id:`${e.id}:valve`,deviceId:e.id,deviceName:e.name,pointKey:"valve",label:"冷阀开度",unit:"%",points:t?[42,46,51,null,null,null,null,null]:[20,24,38,62,74,68,52,30],offline:t}]}if(e.category==="lighting"){const a=Number(e.telemetry.dimming?.value??60);return[{id:`${e.id}:dimming`,deviceId:e.id,deviceName:e.name,pointKey:"dimming",label:"回路亮度",unit:"%",points:[0,0,Math.round(a*.8),a,a,Math.round(a*.6),a,Math.round(a*.9)],offline:t},{id:`${e.id}:power`,deviceId:e.id,deviceName:e.name,pointKey:"power",label:"实时功率",unit:"W",points:[12,12,220,285,290,175,280,245],offline:t}]}if(e.category==="sensor"){const a=Number(e.telemetry.temp?.value??23.4);return[{id:`${e.id}:temp`,deviceId:e.id,deviceName:e.name,pointKey:"temp",label:"室内温度",unit:"°C",points:[a-.5,a-.3,a,a+.3,a+.5,a+.2,a+.1,a],offline:t},{id:`${e.id}:co2`,deviceId:e.id,deviceName:e.name,pointKey:"co2",label:"CO₂ 浓度",unit:"ppm",points:[410,415,440,520,580,540,495,430],offline:t},{id:`${e.id}:humidity`,deviceId:e.id,deviceName:e.name,pointKey:"humidity",label:"相对湿度",unit:"%RH",points:[49,50,51,52,53,51,50,49],offline:t}]}return[{id:`${e.id}:latency`,deviceId:e.id,deviceName:e.name,pointKey:"latency",label:"心跳延迟",unit:"ms",points:[16,18,17,19,18,17,18,18],offline:t}]}function bc(e){const t=e.points.filter(p=>typeof p=="number");if(!t.length)return{min:"-",avg:"-",max:"-",curr:"离线"};const a=Math.min(...t),o=Math.max(...t),s=t.reduce((p,g)=>p+g,0)/t.length,l=e.points[e.points.length-1],i=p=>Math.abs(p)<100&&!Number.isInteger(p)?p.toFixed(1):Math.round(p).toString();return{min:i(a),avg:s.toFixed(Math.abs(s)<100?1:0),max:i(o),curr:typeof l=="number"?i(l):"离线"}}function hc(e,t,a){const o=["00:00","03:00","06:00","09:00","12:00","15:00","18:00","21:00"];if(!e.length)return'<div class="pacom-empty-state"><strong>尚未勾选设备测点</strong><span>请在左侧展开设备并勾选 1 个或多个测点以开始多点时序对比。</span></div>';const s=(i,p)=>{const m=[];for(const H of i)for(const oe of H.points)typeof oe=="number"&&m.push(oe);const d=m.length?Math.min(...m)*.92:0,h=m.length?Math.max(...m)*1.08:100,L=Math.max(h-d,1),D=[0,.5,1].map(H=>{const oe=Math.round(26+106*(1-H)),fe=(d+L*H).toFixed(L<15?1:0);return`
          <line x1="44" y1="${oe}" x2="662" y2="${oe}" stroke="color-mix(in oklch, var(--pacom-stroke-light) 50%, transparent)" stroke-dasharray="${H===0?"0":"3 3"}" />
          <text x="38" y="${oe+3}" text-anchor="end" font-size="10" fill="var(--pacom-text-secondary)">${fe}</text>
        `}).join(""),K=o.map((H,oe)=>`<text x="${44+oe/(o.length-1)*618}" y="152" text-anchor="middle" font-size="10" fill="var(--pacom-text-secondary)">${H}</text>`).join(""),Z=i.map((H,oe)=>{const fe=Ma[H.colorIdx%Ma.length],Ce=H.points,ve=[];let je=44,Oe=26+106/2,me=!1;Ce.forEach((P,M)=>{const N=44+M/(Ce.length-1)*618;if(typeof P=="number"){const z=26+106*(1-(P-d)/L);ve.push(`${N.toFixed(1)},${z.toFixed(1)}`),je=N,Oe=z}else me=!0});const ke=a?Ce.map((P,M)=>{if(typeof P!="number")return null;const N=44+M/(Ce.length-1)*618,G=26+106*(1-(P*.96-d)/L);return`${N.toFixed(1)},${G.toFixed(1)}`}).filter(Boolean).join(" "):"";return`
          ${ke?`<polyline fill="none" stroke="${fe}" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.42" points="${ke}" />`:""}
          ${ve.length?`<polyline fill="none" stroke="${fe}" stroke-width="2" stroke-dasharray="${Rl(H.colorIdx)}" stroke-linecap="round" stroke-linejoin="round" points="${ve.join(" ")}" />`:""}
          ${me?`<line x1="${je.toFixed(1)}" y1="${Oe.toFixed(1)}" x2="662" y2="${Oe.toFixed(1)}" stroke="var(--pacom-status-offline)" stroke-width="1.6" stroke-dasharray="4 4" /><text x="658" y="${Oe-6}" text-anchor="end" font-size="10" fill="var(--pacom-status-warning)">No Data（断流离线）</text>`:""}
        `}).join(""),ee=`
      <g><title>09:00 自动执行早间预冷排程</title><circle cx="${44+3/7*618}" cy="12" r="6" fill="var(--pacom-chart-series-1)" /><text x="${44+3/7*618}" y="14.8" text-anchor="middle" font-size="7.5" font-weight="500" fill="var(--pacom-surface-card)">S</text></g>
      <g><title>15:00 VAV-02 通信离线告警</title><circle cx="${44+5/7*618}" cy="12" r="6" fill="var(--pacom-status-warning)" /><text x="${44+5/7*618}" y="15" text-anchor="middle" font-size="8" fill="var(--pacom-surface-card)">!</text></g>
    `,ae=i.map((H,oe)=>{const fe=bc(H);return`
          <tr>
            <td><span style="display:inline-flex; align-items:center; gap:6px;">${Ys(H.colorIdx)}${n(H.deviceName)} ｜ ${n(H.label)}</span></td>
            <td><strong>${n(fe.curr)}</strong> <span class="pacom-row-sub">${n(H.unit)}</span></td>
            <td>${n(fe.min)} <span class="pacom-row-sub">${n(H.unit)}</span></td>
            <td>${n(fe.avg)} <span class="pacom-row-sub">${n(H.unit)}</span></td>
            <td>${n(fe.max)} <span class="pacom-row-sub">${n(H.unit)}</span></td>
          </tr>`}).join("");return`
      <div class="pacom-card" style="padding:14px 16px; gap:10px;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
          <strong role="heading" aria-level="3" style="font-size:13px;">${n(p)}</strong>
          <div style="display:flex; gap:10px; flex-wrap:wrap; font-size:12px;">
            ${i.map((H,oe)=>`<span style="display:inline-flex; align-items:center; gap:5px;">${Ys(H.colorIdx)}${n(H.deviceName)}｜${n(H.label)}</span>`).join("")}
          </div>
        </div>
        <svg viewBox="0 0 680 158" style="width:100%; height:158px; display:block;">
          ${D}
          ${K}
          ${ee}
          ${Z}
        </svg>
        <div class="pacom-table-wrap" data-scroll-pane="${n(p)}" style="border-top:var(--hw) solid var(--pacom-border-subtle); padding-top:6px;">
          <table class="pacom-table" style="font-size:12px;">
            <thead><tr><th>测点</th><th>当前值</th><th>最小值 (Min)</th><th>平均值 (Avg)</th><th>最大值 (Max)</th></tr></thead>
            <tbody>${ae}</tbody>
          </table>
        </div>
      </div>
    `};if(t==="shared")return s(e,"单图叠合对比（Shared）");const l=new Map;for(const i of e){const p=l.get(i.unit)??[];p.push(i),l.set(i.unit,p)}return Array.from(l.entries()).map(([i,p])=>s(p,`按单位分组泳道（${i}）`)).join("")}function yc(e){const t=[["时段",`数值 (${e.unit})`,`基线 (${e.unit})`].map(ba).join(","),...e.series.map(l=>[l.label,l.value,l.baseline].map(ba).join(","))],a=new Blob([`\uFEFF${t.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),o=URL.createObjectURL(a),s=document.createElement("a");s.href=o,s.download=`pacom-${e.category}-${e.range}.csv`,s.click(),URL.revokeObjectURL(o)}function $c(e){const t=["00:00","03:00","06:00","09:00","12:00","15:00","18:00","21:00"],a=["时间",...e.map(p=>`${p.deviceName}｜${p.label}(${p.unit})`)].map(ba).join(","),o=t.map((p,g)=>[p,...e.map(f=>f.points[g]??"No Data")].map(ba).join(",")),s=new Blob([`\uFEFF${[a,...o].join(`
`)}`],{type:"text/csv;charset=utf-8;"}),l=URL.createObjectURL(s),i=document.createElement("a");i.href=l,i.download="pacom-timeseries-export.csv",i.click(),URL.revokeObjectURL(l)}async function wc(e,t,a){const o=new URLSearchParams(window.location.hash.split("?")[1]??""),s=o.get("tab"),l=o.get("cat"),i=o.get("device"),p=o.get("points"),g=o.get("mode"),f=o.get("interval");let c=s==="timeseries"?"timeseries":l&&Vo.some(Ae=>Ae.id===l)?l:"energy",v="7d",w="2026-11-16",y="2026-11-23";const S=await t.getSpatialTree(),I=Ha(S,a.scope),m=!!a.scope.allowedZoneIds?.length||a.role==="operator"||a.role==="space_user",d=t.mode!=="demo";function h(Ae){if(I.projects.length===0)return{scope:{level:"all-projects"},scopeId:"",scopeLabel:"暂无授权空间",floorIds:[]};if(Ae.level==="all-projects")return{scope:Ae,scopeId:"",scopeLabel:"全部项目",floorIds:I.floors.map(j=>j.id)};const Te=I.floors[0],we=Te?I.buildings.find(j=>j.id===Te.buildingId):I.buildings[0],Ne=we?I.projects.find(j=>j.id===we.projectId):I.projects[0],B=()=>Te&&we&&Ne?{scope:{level:"floor",projectId:Ne.id,buildingId:we.id,floorId:Te.id},scopeId:Te.id,scopeLabel:`${Ne.name} / ${we.name} / ${Te.name}`,floorIds:[Te.id]}:we&&Ne?{scope:{level:"building",projectId:Ne.id,buildingId:we.id},scopeId:m?"":we.id,scopeLabel:`${Ne.name} / ${we.name}`,floorIds:[]}:{scope:{level:"project",projectId:Ne.id},scopeId:m?"":Ne.id,scopeLabel:Ne.name,floorIds:[]};if(Ae.level==="floor"){const j=I.floors.find(pe=>pe.id===Ae.floorId);if(j){const pe=I.buildings.find(X=>X.id===j.buildingId),_=pe?I.projects.find(X=>X.id===pe.projectId):void 0;return{scope:{level:"floor",projectId:_?.id??Ae.projectId,buildingId:pe?.id??Ae.buildingId,floorId:j.id},scopeId:j.id,scopeLabel:[_?.name,pe?.name,j.name].filter(Boolean).join(" / "),floorIds:[j.id]}}return B()}if(Ae.level==="building"){const j=I.buildings.find(pe=>pe.id===Ae.buildingId);if(j){const pe=I.projects.find(_=>_.id===j.projectId);return{scope:{level:"building",projectId:pe?.id??Ae.projectId,buildingId:j.id},scopeId:m?"":j.id,scopeLabel:[pe?.name,j.name].filter(Boolean).join(" / "),floorIds:I.floors.filter(_=>_.buildingId===j.id).map(_=>_.id)}}return B()}if(Ae.level==="project"){const j=I.projects.find(pe=>pe.id===Ae.projectId);if(j){const pe=new Set(I.buildings.filter(_=>_.projectId===j.id).map(_=>_.id));return{scope:{level:"project",projectId:j.id},scopeId:m?"":j.id,scopeLabel:j.name,floorIds:I.floors.filter(_=>pe.has(_.buildingId)).map(_=>_.id)}}return B()}return B()}const L=h(Wa());let D=L.scope;const K=Jn();let Z=!1,ee=L.scopeId,ae=L.scopeLabel,H=L.floorIds,oe="chart",fe=!d,Ce="breakdown",ve=!1,je=[],Oe=null,me=null,ke=0,P=0,M=[],N=!1,z="",G=[];const $e=new Map;let Me=[],Xe=new Map;const ne=new Set,ce=new Set;let Je=[];function qe(Ae){if($e.clear(),Me=[],d){ne.clear(),ce.clear(),Je=[];return}G.forEach(we=>{const Ne=gc(we).map(B=>({...B,colorIdx:Xs(B.id)}));$e.set(we.id,Ne),Me.push(...Ne)}),ne.clear(),ce.clear();const Te=[];if(Ae&&p?p.split(",").forEach(we=>{Me.some(Ne=>Ne.id===we)&&Te.push(we)}):Ae&&i&&$e.has(i)&&($e.get(i)??[]).slice(0,2).forEach(we=>Te.push(we.id)),!Te.length){const we=G.find(j=>j.category==="hvac"),Ne=G.find(j=>j.category==="sensor"),B=G.find(j=>j.category==="lighting");we&&($e.get(we.id)??[]).slice(0,2).forEach(j=>Te.push(j.id)),Ne&&($e.get(Ne.id)??[]).slice(0,1).forEach(j=>Te.push(j.id)),B&&($e.get(B.id)??[]).slice(0,1).forEach(j=>Te.push(j.id)),Te.length||Me.slice(0,3).forEach(j=>Te.push(j.id))}Te.forEach(we=>ne.add(we)),G.filter((we,Ne)=>Ne<2||($e.get(we.id)??[]).some(B=>ne.has(B.id))).forEach(we=>ce.add(we.id)),Je=[{id:"fav-hvac",name:"空调温控与 CO₂ 联动对照",pointIds:Me.filter(we=>we.pointKey==="temp"||we.pointKey==="setpoint"||we.pointKey==="co2").slice(0,4).map(we=>we.id),mode:"grouped",interval:"1h"},{id:"fav-light",name:"照明回路亮度与功率对比",pointIds:Me.filter(we=>we.pointKey==="dimming"||we.pointKey==="power").slice(0,4).map(we=>we.id),mode:"grouped",interval:"15m"}]}async function F(Ae){if(d)return;const Te=++P,we=[...H];Ae||(G=[],qe(!1));const Ne=await Promise.allSettled(we.map(async B=>ja(await t.getFloorDevices(B),B,a.scope)));Te===P&&(M=we.filter((B,j)=>Ne[j]?.status==="rejected"),G=Ne.flatMap(B=>B.status==="fulfilled"?B.value:[]),qe(Ae),!Ae&&c==="timeseries"&&Ve())}await F(!0);let q=g==="shared"||g==="grouped"?g:"grouped",Y=f==="15m"||f==="1h"||f==="1d"?f:"1h",Se=!1,Q="";function ye(){return v==="custom"&&!d?"30d":v==="custom"?"7d":v}async function re(){const Ae=++ke,Te=ee,we=ae,Ne=c==="timeseries"?"energy":c,B=ye();if(!Te){Oe=null,me=null,je=[],z="";const j=new Set(H),pe=m?I.floors.filter(X=>j.has(X.id)).map(X=>{const Re=I.buildings.find(Qe=>Qe.id===X.buildingId),rt=I.projects.find(Qe=>Qe.id===Re.projectId);return{id:X.id,label:[rt.name,Re.name,X.name].join(" / "),key:ra({level:"floor",projectId:rt.id,buildingId:Re.id,floorId:X.id})}}):I.projects.map(X=>({id:X.id,label:X.name,key:ra({level:"project",projectId:X.id})}));if(N=pe.length>0&&c!=="timeseries",Ve(),!N)return;const _=await Promise.all(pe.map(async X=>{try{const Re=await t.getAnalysisReport(Ne,B,X.id);if(Re.scopeId!==X.id||Re.category!==Ne||Re.range!==B)throw Error("返回的报表范围不符");const rt=Re.kpis[0];return{...X,value:rt?[rt.label,rt.value,rt.unit].filter(Boolean).join(" "):"暂无指标"}}catch(Re){return{...X,value:ha(Re).status==="forbidden"?"无权查看报表":"报表读取失败"}}}));if(Ae!==ke)return;je=_,N=!1,Ve();return}N=!0,z="",Ve();try{const j=await t.getAnalysisReport(Ne,B,Te);if(Ae!==ke)return;if(j?.scopeId!==Te||j.category!==Ne||j.range!==B)throw new Error("报表范围、分类或期间与当前选择不一致，请重新加载。");Oe=j,me={scopeId:Te,scopeLabel:we,category:Ne,range:B},N=!1,Ve()}catch(j){if(Ae!==ke)return;Oe=null,me=null,N=!1,z=j instanceof Error?j.message:String(j),Ve()}}function Ve(){if(Z&&K.deferWhileComposing(Ve))return;if(!I.projects.length){Aa(e,"analysis",{scrollContext:[c,ra(D)],body:`
          <div class="pacom-workspace-tools">
            ${K.render({placement:"content",tree:I,session:a,scope:D,isOpen:Z})}
          </div>

          <div class="pacom-content-page">
            <div class="pacom-card">
              <div class="pacom-empty-state">
                <strong>当前无可分析空间</strong>
                <span>您的账号暂未分配可查看的项目或楼层范围，请联系管理员授权。</span>
              </div>
            </div>
          </div>
      `});return}const Ae=c==="timeseries",Te=c==="timeseries"?"energy":c,we=ye(),Ne=!!(!N&&!z&&Oe&&me&&me.scopeId===ee&&me.category===Te&&me.range===we),B=Vo.find($=>$.id===Te)??Vo[0],j=Ne?Oe:null,pe=D.level==="floor"?D.floorId:null,_=pe?I.floors.find($=>$.id===pe):I.floors.find($=>H.includes($.id)&&!!$.plan?.imageUrl),X=j?j.zoneBreakdown.filter($=>$.status==="warning"):[],Re=pc[Te],rt=j?Math.max(...j.zoneBreakdown.map($=>$.value),1):1,Qe=Me.filter($=>ne.has($.id));Xe=mc(Qe.map($=>$.id),Xe);for(const $ of Me)$.colorIdx=Xe.get($.id)??Xs($.id);const nt=Ae?!M.length&&!d&&!N&&Qe.length>0:Ne;Aa(e,"analysis",{scrollContext:[c,ra(D)],body:`
          <div class="pacom-workspace-tools">
            ${K.render({placement:"content",tree:I,session:a,scope:D,isOpen:Z})}
            <div class="pacom-workspace-actions">
              <select class="pacom-select" name="analysisRange" data-range-select aria-label="选择时间范围" style="height:32px; width:108px;">
                <option value="today" ${v==="today"?"selected":""}>今日</option>
                <option value="7d" ${v==="7d"?"selected":""}>近 7 天</option>
                <option value="30d" ${v==="30d"?"selected":""}>近 30 天</option>
                ${d?"":`<option value="custom" ${v==="custom"?"selected":""}>自定义范围</option>`}
              </select>
              <button class="pacom-btn" data-export-csv="1" ${nt?"":"disabled"}>导出 CSV</button>
              ${!Ae&&ee?`<button class="pacom-btn ${ve?"pacom-btn--primary":""}" data-toggle-canvas="1">${ve?"关闭对照":"空间对照"}</button>`:""}
            </div>
          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="分析维度">
            ${Vo.map($=>`<button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${c===$.id}" data-cat="${$.id}">${$.label}</button>`).join("")}
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${c==="timeseries"}" data-cat="timeseries">多点时序</button>
          </nav>
          ${v==="custom"?`
              <div class="pacom-header-toolbar" style="justify-content:flex-end;">
                <div style="display:inline-flex; align-items:center; gap:8px; font-size:12px;">
                  <span class="pacom-row-sub">自定义统计区间（最长支持 371 天）：</span>
                  <input class="pacom-input" name="customStart" type="date" style="width:136px; height:28px;" value="${n(w)}" data-custom-start />
                  <span class="pacom-row-sub">至</span>
                  <input class="pacom-input" name="customEnd" type="date" style="width:136px; height:28px;" value="${n(y)}" data-custom-end />
                </div>
              </div>`:""}


        ${!ee&&!Ae?`<section class="pacom-settings-card pacom-project-directory" aria-label="${m?"分楼层分析":"分项目分析"}"><h3 class="pacom-section-title">${m?"授权楼层":"项目"} · ${B?.label??Te}</h3>
                ${N?'<p role="status">正在读取各范围的报表…</p>':je.map($=>`<button type="button" class="pacom-project-directory-row" data-global-space-pick="${n($.key)}">
                <strong>${n($.label)}</strong><span>${n($.value)} ${_e("chevron-right",16)}</span></button>`).join("")||"<p>暂无可分析的楼层</p>"}
              </section>`:Ae?d?`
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
                    <span class="pacom-row-sub">已选 ${Qe.length} 个测点</span>
                  </div>
                  <div style="display:flex; flex-direction:column; gap:4px;">
                    <span class="pacom-row-sub">常用收藏视图</span>
                    ${Je.map($=>`<button type="button" class="pacom-btn" style="height:28px; justify-content:flex-start; font-size:12px;" data-load-fav="${n($.id)}">${_e("star",14)}<span style="overflow:hidden;text-overflow:ellipsis;">${n($.name)}</span></button>`).join("")}
                    <button type="button" class="pacom-btn pacom-btn--ghost" style="height:26px; font-size:12px;" data-save-fav="1">+ 保存当前为收藏</button>
                  </div>
                </div>
                <div class="pacom-list">
                  ${G.map($=>{const A=$e.get($.id)??[],R=ce.has($.id),O=A.filter(le=>ne.has(le.id)).length;return`
                        <div style="display:flex; flex-direction:column; gap:2px;">
                          <button type="button" class="pacom-row" data-ts-expand="${n($.id)}" style="cursor:pointer; justify-content:space-between;" title="${n($.name)}">
                            <div style="display:flex; align-items:center; gap:6px; min-width:0; flex:1;">
                              <span style="display:inline-flex; transition:transform 140ms ease; transform:rotate(${R?"0deg":"-90deg"}); opacity:0.65;">${dc}</span>
                              <div style="min-width:0; flex:1; text-align:left;">
                                <div class="pacom-row-title" style="font-size:13px;">${n($.name)}</div>
                                <div class="pacom-row-sub">${A.length} 个测点 ｜ ${$.connectivity==="online"?"在线":"离线"}</div>
                              </div>
                            </div>
                            ${O>0?`<span class="pacom-badge pacom-badge--accent">${O}</span>`:""}
                          </button>
                          ${R?`<div style="display:flex; flex-direction:column; gap:2px; padding-left:20px; padding-bottom:4px;">
                                  ${A.map(le=>{const Ee=ne.has(le.id);return`
                                        <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding:5px 8px; border-radius:var(--pacom-control-radius); cursor:pointer; font-size:12px; background:${Ee?"var(--pacom-surface-recessed)":"transparent"};">
                                          <span style="display:inline-flex; align-items:center; gap:6px;">
                                            <input type="checkbox" name="tsPoint-${n(le.id)}" data-ts-point="${n(le.id)}" ${Ee?"checked":""} />
                                            ${Ys(le.colorIdx)}
                                            <span style="color:var(--pacom-text-primary);">${n(le.label)}</span>
                                          </span>
                                          <span class="pacom-row-sub">${n(le.unit)}</span>
                                        </label>`}).join("")}
                                </div>`:""}
                        </div>`}).join("")}
                </div>
              </aside>
              <div class="pacom-subnav-main">
                ${Q?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${n(Q)}</span></div>`:""}
                <div class="pacom-section-head">
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    <h2 class="pacom-section-title">多测点实时遥测对比（Time Series）</h2>
                    <span class="pacom-row-sub" style="display:inline-flex; align-items:center; gap:6px;">${_e("clock",12)} 排程(S) ｜ ${_e("triangle-alert",12)} 告警(!) ｜ 虚线为断流/上周同期</span>
                  </div>
                  <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                    <label style="display:inline-flex; align-items:center; gap:6px; font-size:12px; color:var(--pacom-text-secondary); cursor:pointer;">
                      <span>对比上周同期</span>
                      <button type="button" class="pacom-switch" role="switch" aria-checked="${Se}" data-ts-compare="1" aria-label="叠加对比上周同期曲线">
                        <span class="pacom-switch-thumb"></span>
                      </button>
                    </label>
                    <select class="pacom-select" name="tsInterval" data-ts-interval aria-label="采样粒度" style="height:28px; font-size:12px;">
                      <option value="15m" ${Y==="15m"?"selected":""}>15 分钟</option>
                      <option value="1h" ${Y==="1h"?"selected":""}>1 小时</option>
                      <option value="1d" ${Y==="1d"?"selected":""}>1 天</option>
                    </select>
                    <div class="pacom-tabs" role="group" aria-label="时序单位分组">
                      <button class="pacom-tab" aria-pressed="${q==="grouped"}" data-ts-mode="grouped">按单位分组</button>
                      <button class="pacom-tab" aria-pressed="${q==="shared"}" data-ts-mode="shared">单图叠合</button>
                    </div>
                    <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-ts-share="1">复制分享链接</button>
                  </div>
                </div>
                ${hc(Qe,q,Se)}
              </div>
            </div>`:z?`
              <div class="pacom-content-page">
                <div class="pacom-alert-banner">分析报表加载失败：${n(z)}</div>
              </div>`:j?`
            <div class="pacom-content-page">
              <div class="pacom-kpi-strip" role="region" aria-label="核心统计指标">
                ${j.kpis.map($=>{const A=fc($.value,$.unit);return`
                      <div class="pacom-kpi-cell" title="${n(A.title)}">
                        <span class="pacom-kpi-label">${n($.label)}</span>
                        <div class="pacom-kpi-value">
                          <span>${n(A.value)}</span>
                          ${A.unit?`<span class="pacom-kpi-unit">${n(A.unit)}</span>`:""}
                        </div>
                        <span class="pacom-kpi-delta">${n($.delta??"")}</span>
                      </div>`}).join("")}
              </div>

              <section class="pacom-section">
                <div class="pacom-section-head">
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    <h2 class="pacom-section-title">${n(B?.label??"趋势")}趋势（${n(j.unit)}）</h2>
                    ${d?"":'<span class="pacom-badge pacom-badge--online">数据完整度 99.4%</span>'}
                    <span class="pacom-row-sub">口径：${n(ae)} ｜ 更新于 ${n(j.updatedAt.slice(5,16).replace("T"," "))}</span>
                  </div>
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    ${d?"":`<label style="display:inline-flex; align-items:center; gap:6px; font-size:12px; color:var(--pacom-text-secondary); cursor:pointer;">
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
                      ${X.length>0?`关注：${X.map($=>n($.zoneName)).join("、")} 指标偏高，建议前往场景优化启停时段。`:d?"":`${n(B?.desc??"空间运行洞察")} ｜ ${n(Re.summary)}`}
                    </span>
                    <button class="pacom-btn pacom-btn--ghost" style="height:26px; padding:0 8px; font-size:12px;" data-go-strategy="1">去场景优化 →</button>
                  </div>
                  ${oe==="chart"?j.series.length?vc(j,fe&&!d):"<p>当前期间暂无趋势记录</p>":`
                      <div class="pacom-table-wrap">
                        <table class="pacom-table">
                          <thead>
                            <tr>
                              <th>统计时段</th>
                              <th>实测值（${n(j.unit)}）</th>
                              <th>基线参考</th>
                              <th>状态</th>
                            </tr>
                          </thead>
                          <tbody>
                            ${j.series.map($=>{const A=typeof $.baseline=="number"&&$.value>$.baseline*1.08;return`
                                  <tr>
                                    <td><strong>${n($.label)}</strong></td>
                                    <td>${$.value.toLocaleString("en-US")}</td>
                                    <td>${$.baseline!==void 0?$.baseline.toLocaleString("en-US"):"-"}</td>
                                    <td><span class="pacom-badge ${$.baseline===void 0?"pacom-badge--neutral":A?"pacom-badge--warning":"pacom-badge--online"}">${$.baseline===void 0?"无基线":A?"超基线":"正常"}</span></td>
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
                    <span class="pacom-row-sub">${j.zoneBreakdown.length} 个功能区</span>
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
                          ${j.zoneBreakdown.map($=>{const A=Math.max(0,Math.round($.value/rt*100));return`
                                <tr>
                                  <td style="font-weight:500;">${n($.zoneName.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</td>
                                  <td style="width:140px;">
                                    <div style="height:6px; border-radius:999px; background:var(--pacom-surface-recessed); overflow:hidden;">
                                      <div style="width:${A}%; height:100%; border-radius:999px; background:${$.status==="warning"?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"};"></div>
                                    </div>
                                  </td>
                                  <td><strong>${$.value.toLocaleString("en-US")}</strong> <span class="pacom-row-sub">${n($.unit)}</span></td>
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
                    <h2 class="pacom-section-title">${ve?`${n(_?.name??"当前范围")} 空间对照预览`:d?"报表范围":Te==="energy"&&Ce==="load"?"峰谷负荷分布（Load Profile）":Re.title}</h2>
                    ${!d&&!ve&&Te==="energy"?`
                        <div class="pacom-tabs" role="group" aria-label="能源分项与负荷">
                          <button class="pacom-tab" aria-pressed="${Ce==="breakdown"}" data-energy-right="breakdown">分项构成</button>
                          <button class="pacom-tab" aria-pressed="${Ce==="load"}" data-energy-right="load">峰谷负荷</button>
                        </div>`:`<span class="pacom-row-sub">${ve?"与首页状态独立":d?"":"当前周期结构占比"}</span>`}
                  </div>
                  <div class="pacom-card" style="flex:1; justify-content:center; gap:14px;">
                    ${ve?_?.plan?.imageUrl?`<img class="pacom-plan-img" src="${n(_.plan.imageUrl)}" alt="${n(_.name)} 平面图预览" style="max-height:240px; margin:0 auto;" />`:'<div class="pacom-empty-state"><strong>当前范围暂无平面图</strong><span>该楼层尚未上传平面图或当前选择为汇总范围。</span></div>':d?`<strong>${n(ae)}</strong><span class="pacom-row-sub">已返回 ${j.series.length} 个统计时段、${j.zoneBreakdown.length} 个功能区。分项节能与舒适带数据尚未接入。</span>`:`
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
                        ${(Te==="energy"&&Ce==="load"?uc:Re.items).map($=>`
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
                      <strong>正在加载 ${n(ae)} 的分析报表…</strong>
                      <span>数据加载完成前已暂停图表与导出操作，避免跨范围错配。</span>
                    </div>
                  </div>
                </div>`}
    `}),K.bind(e,{onToggle:()=>{Z=!Z,Ve(),Z&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{Z=!1},onPick:$=>{const A=h($);D=A.scope,ee=A.scopeId,ae=A.scopeLabel,H=A.floorIds,me=null,F(!1),re()}}),e.querySelector("[data-retry-points]")?.addEventListener("click",()=>{F(!1)}),e.querySelectorAll("[data-cat]").forEach($=>{$.addEventListener("click",()=>{c=$.dataset.cat??"energy",Q="",c==="timeseries"?Ve():re()})}),e.querySelector("[data-range-select]")?.addEventListener("change",$=>{v=$.currentTarget.value??"7d",re()}),e.querySelector("[data-custom-start]")?.addEventListener("change",$=>{w=$.currentTarget.value}),e.querySelector("[data-custom-end]")?.addEventListener("change",$=>{y=$.currentTarget.value}),e.querySelectorAll("[data-chart-mode]").forEach($=>{$.addEventListener("click",()=>{oe=$.dataset.chartMode??"chart",Ve()})}),e.querySelector("[data-toggle-events]")?.addEventListener("click",()=>{fe=!fe,Ve()}),e.querySelectorAll("[data-energy-right]").forEach($=>{$.addEventListener("click",()=>{Ce=$.dataset.energyRight??"breakdown",Ve()})}),e.querySelector("[data-export-csv]")?.addEventListener("click",()=>{Ae?nt&&$c(Qe):Ne&&j&&yc(j)}),e.querySelector("[data-toggle-canvas]")?.addEventListener("click",()=>{ve=!ve,Ve()}),e.querySelector("[data-go-strategy]")?.addEventListener("click",()=>{window.location.hash="#scenes"}),e.querySelectorAll("[data-ts-expand]").forEach($=>{$.addEventListener("click",()=>{const A=$.dataset.tsExpand;A&&(ce.has(A)?ce.delete(A):ce.add(A),Ve())})}),e.querySelectorAll("[data-ts-point]").forEach($=>{$.addEventListener("change",()=>{const A=$.dataset.tsPoint;A&&($.checked?ne.add(A):ne.delete(A),Q="",Ve())})}),e.querySelectorAll("[data-ts-mode]").forEach($=>{$.addEventListener("click",()=>{q=$.dataset.tsMode??"grouped",Ve()})}),e.querySelector("[data-ts-interval]")?.addEventListener("change",$=>{Y=$.currentTarget.value??"1h",Ve()}),e.querySelector("[data-ts-compare]")?.addEventListener("click",()=>{Se=!Se,Ve()}),e.querySelector("[data-ts-share]")?.addEventListener("click",()=>{const A=`#analysis?tab=timeseries&points=${encodeURIComponent(Array.from(ne).join(","))}&mode=${q}&interval=${Y}`,R=`${window.location.origin}${window.location.pathname}${A}`;navigator.clipboard?.writeText&&navigator.clipboard.writeText(R).catch(()=>{}),window.history.replaceState(null,"",A),Q=`已复制分享链接（含 ${ne.size} 个测点、${q==="grouped"?"按单位分组":"单图叠合"}、${Y} 粒度）。`,Ve()}),e.querySelectorAll("[data-load-fav]").forEach($=>{$.addEventListener("click",()=>{const A=Je.find(R=>R.id===$.dataset.loadFav);A&&(ne.clear(),A.pointIds.forEach(R=>{ne.add(R);const O=R.split(":")[0];O&&ce.add(O)}),q=A.mode,Y=A.interval,Q=`已加载收藏视图「${A.name}」。`,Ve())})}),e.querySelector("[data-save-fav]")?.addEventListener("click",()=>{if(ne.size===0)return;const $=`自定义对比 #${Je.length+1}（${ne.size} 测点）`;Je.push({id:`fav-${Date.now()}`,name:$,pointIds:Array.from(ne),mode:q,interval:Y}),Q=`已保存当前时序配置为「${$}」。`,Ve()})}await re()}function Js(e,t,a,o,s=!0,l=!0){return`<div><span class="reg-label" id="reg-image-label">${e==="project"?"项目图片":"楼宇图片"}</span><div class="reg-drop${a?" reg-has-image":""}" role="group" aria-labelledby="reg-image-label" data-reg-drop>
          <div data-object-preview><img alt="${e==="project"?"项目封面预览":"楼宇外观预览"}" ${a?`src="${n(a)}"`:"hidden"}></div>
          <div class="reg-drop-copy"><span data-image-caption>${n(o||"支持 JPG、PNG、WebP")}</span><span role="status" data-image-status></span></div>
          <label class="pacom-btn reg-upload">${_e("upload",16)}<span data-upload-caption>${a?"更换图片":"上传图片"}</span>
          <input type="file" name="${t}" class="dep-file-input" accept="image/jpeg,image/png,image/webp" data-object-image="${e}" ${s?"":"disabled"} aria-label="${a?"更换图片":"上传图片"}"></label>
          <button type="button" class="reg-text-action" data-remove-photo ${l&&a?"":"hidden"}>${e==="project"?"移除图片":"撤销选图"}</button></div></div>`}function zl(e,t,a){const o=e.querySelector("[data-object-image]"),s=e.querySelector("[data-reg-drop]"),l=e.querySelector("[data-image-status]");o.oncancel=()=>o.focus({preventScroll:!0}),o.onchange=()=>{const g=o.files?.[0];o.value="",o.focus({preventScroll:!0}),a(g)},s.onclick=g=>{!t()&&!g.target.closest("label,button,input")&&o.click()};let i=0;const p=()=>{i=0,s.classList.remove("reg-drag-over"),l.textContent=""};s.ondragenter=g=>{!g.dataTransfer?.types.includes("Files")||t()||(g.preventDefault(),++i,s.classList.add("reg-drag-over"),l.textContent="松开即可添加图片")},s.ondragover=g=>{g.dataTransfer?.types.includes("Files")&&(g.preventDefault(),g.dataTransfer.dropEffect=t()?"none":"copy")},s.ondragleave=()=>{--i<=0&&p()},s.ondrop=g=>{g.preventDefault(),p(),t()||a(g.dataTransfer?.files[0])}}function Pl(e,t){const a=e.querySelector(".dep-modal-body");function o(){e.classList.toggle("reg-hidden-above",a.scrollTop>1),e.classList.toggle("reg-hidden-below",a.scrollHeight-a.clientHeight-a.scrollTop>1)}const s=new ResizeObserver(o);s.observe(a),s.observe(e.querySelector(".reg-fields")),a.addEventListener("scroll",o,{passive:!0,signal:t}),o(),t.addEventListener("abort",()=>s.disconnect(),{once:!0})}const Bl={GCJ02:"GCJ-02",WGS84:"WGS 84",CGCS2000:"CGCS2000"};function Qn(e){return!!e&&Object.hasOwn(Bl,e)}function Io(e){return Qn(e)?Bl[e]:e?"待核对":"未记录"}function Lo(e){return!!e&&Number.isFinite(e.lng)&&Math.abs(e.lng)<=180&&Number.isFinite(e.lat)&&Math.abs(e.lat)<=90}function Bi(e){return Lo(e)?`经度 ${e.lng.toFixed(6)}°，纬度 ${e.lat.toFixed(6)}°`:null}function gs(e,t){return!e||!t?!e&&!t:e.lng===t.lng&&e.lat===t.lat&&e.crs===t.crs}function Qo(e){return{lng:String(e?.lng??""),lat:String(e?.lat??""),crs:e?.crs??"",confirmed:!1,open:!1}}function Qs(e,t){if(e.badInput)return{changed:!0,valid:!1,point:null};if(e.lng===String(t?.lng??"")&&e.lat===String(t?.lat??"")&&e.crs===(t?.crs??""))return{changed:!1,valid:!0,point:t??null};if(!e.lng.trim()&&!e.lat.trim())return{changed:!!t,valid:!0,point:null};if(!e.lng.trim()||!e.lat.trim()||!Qn(e.crs))return{changed:!0,valid:!1,point:null};const a={lng:Number(e.lng),lat:Number(e.lat),crs:e.crs};return{changed:!gs(a,t),valid:Lo(a),point:a}}function Sc(){return`<div class="reg-address-control"><input id="reg-address" class="pacom-input" name="pAddr" type="text" role="combobox" aria-autocomplete="list"
    aria-controls="reg-places" aria-expanded="false" autocomplete="off" placeholder="区县、街道门牌或地点名称">
    <button type="button" class="reg-map-toggle" data-map-toggle aria-label="地图选点" title="地图选点" aria-expanded="false" aria-controls="reg-map">${_e("map-pin",16)}</button>
    <div id="reg-places" class="reg-places" role="listbox" aria-label="地点候选" hidden></div></div>
    <p class="reg-hint" data-search-status role="status" hidden></p>
    <section id="reg-map" class="reg-map" aria-label="核对项目位置" hidden>
      <div class="reg-map-view" tabindex="0" role="group" aria-label="地图选点，方向键移动，回车选择中心位置" data-map-canvas>
        <img data-map-image alt="" draggable="false" hidden><span class="reg-map-pin" hidden>${_e("map-pin",20)}</span>
        <div class="reg-map-zoom"><button type="button" aria-label="放大地图" data-map-zoom="1">${_e("plus",14)}</button><button type="button" aria-label="缩小地图" data-map-zoom="-1">${_e("minus",14)}</button></div>
        <span class="reg-map-attribution" data-map-attribution hidden></span></div>
      <div class="reg-map-actions"><span role="status" data-map-status></span><button type="button" data-map-use-address hidden>填入详细地址</button>
        <button type="button" data-map-confirm>确认落点</button><button type="button" data-map-cancel>取消选点</button></div></section>
    <div class="reg-position" hidden><span data-position-text></span><button type="button" data-map-address-only>仅保留地址</button></div>`}const kn=e=>Math.log(Math.tan(Math.PI/4+e*Math.PI/360)),xc=e=>(2*Math.atan(Math.exp(e))-Math.PI/2)*180/Math.PI;function co(e,t){const a=e.bounds;return{lng:a.west+t.x*(a.east-a.west),lat:xc(kn(a.north)+t.y*(kn(a.south)-kn(a.north))),crs:e.crs}}function yo(e,t){const a=e.bounds;return{x:(t.lng-a.west)/(a.east-a.west),y:(kn(t.lat)-kn(a.north))/(kn(a.south)-kn(a.north))}}function Oa(e,t){if(!e||!jo(t)||t.crs!==e.crs)return!1;const{west:a,east:o,south:s,north:l}=e.bounds;return t.lng>=a&&t.lng<=o&&t.lat>=s&&t.lat<=l}function jo(e){return!!e&&Number.isFinite(e.lng)&&Math.abs(e.lng)<=180&&Number.isFinite(e.lat)&&Math.abs(e.lat)<85.1&&Qn(e.crs)}function ci(e){const t=e.bounds;if(!jo({lng:t.west,lat:t.north,crs:e.crs})||!jo({lng:t.east,lat:t.south,crs:e.crs})||t.west>=t.east||t.south>=t.north)throw Error("底图范围无效");const a=new URL(e.imageUrl,document.baseURI);if(a.origin!==location.origin||!/^https?:$/.test(a.protocol))throw Error("底图地址无效");return a.href}function di(e,t){const a=document.createElement("a");a.textContent=t.attribution,/^https:\/\//.test(t.attributionUrl)&&(a.href=t.attributionUrl,a.target="_blank",a.rel="noopener noreferrer"),e.replaceChildren(...t.extentLabel?[t.extentLabel+" · "]:[],a),e.hidden=!1}function kc(e,t,a){const o=t.location,s=e.querySelector("img"),l=e.querySelector("figure"),i=e.querySelector("[role=status]"),p=l.querySelector(".reg-map-pin");let g;const f=async()=>{if(g?.abort(),!e.open||!l.hidden||!o?.confirmed)return;const c=g=new AbortController;i.textContent="正在读取地图…";try{const v=await a.frame({city:t.city,province:t.province,center:o},c.signal);if(c.signal.aborted)return;const w=ci(v);if(!Oa(v,o)){i.textContent=o.crs!==v.crs?"此底图与已保存位置的坐标系不同，暂时无法显示落点。":"已保存的位置超出此底图覆盖范围。";return}if(s.src=w,await s.decode(),c.signal.aborted)return;const y=yo(v,o);p.style.left=y.x*100+"%",p.style.top=y.y*100+"%",di(l.querySelector("figcaption"),v),l.hidden=!1,i.textContent=""}catch{c.signal.aborted||(i.textContent="地图暂时无法加载，重新展开可重试。")}};return e.addEventListener("toggle",f),()=>{g?.abort(),e.removeEventListener("toggle",f)}}function Ic(e,t,a,o,s,l,i,p){const g=Q=>e.querySelector(Q),f=g("[name=pAddr]"),c=g("#reg-places"),v=g("#reg-map"),w=g("[data-map-canvas]"),y=g("[data-map-image]"),S=g(".reg-map-pin"),I=g("[data-map-attribution]"),m=g("[data-map-toggle]"),d=g("[data-map-status]"),h=g("[data-search-status]");let L=!1;const D=()=>p?p.preview():t.location;let K,Z=!1,ee=[],ae=-1,H,oe,fe,Ce,ve={x:.5,y:.5},je=1,Oe=0,me=0,ke=1,P=1;const M=(Q,ye,re)=>Math.max(ye,Math.min(re,Q)),N=Q=>{h.textContent=Q,h.hidden=!Q};function z(){clearTimeout(H),oe?.abort(),ee=[],ae=-1,c.hidden=!0,f.setAttribute("aria-expanded","false"),f.removeAttribute("aria-activedescendant"),N("")}function G(){if(!Z||!K||!t.open||!w.clientWidth||!y.naturalWidth)return;const Q=w.clientWidth,ye=w.clientHeight,re=Math.max(Q/y.naturalWidth,ye/y.naturalHeight)*je;ke=y.naturalWidth*re,P=y.naturalHeight*re,Oe=M(Q/2-ve.x*ke,Q-ke,0),me=M(ye/2-ve.y*P,ye-P,0),ve={x:(Q/2-Oe)/ke,y:(ye/2-me)/P},Object.assign(y.style,{width:ke+"px",height:P+"px",left:Oe+"px",top:me+"px"});const Ve=t.pending??D();if(S.hidden=!Oa(K,Ve),Ve&&!S.hidden){const Ae=yo(K,Ve);S.style.left=Oe+Ae.x*ke+"px",S.style.top=me+Ae.y*P+"px"}}function $e(){v.hidden=!t.open,m.setAttribute("aria-expanded",String(t.open)),g("[data-map-confirm]").disabled=!Z||!Oa(K,t.pending),g("[data-map-use-address]").hidden=!t.nearby||!Oa(K,t.pending),t.open&&Z&&t.pending&&!Oa(K,t.pending)&&(d.textContent="落点未在当前底图内，请重新选点或仅保留地址。"),l()}async function Me(Q){fe?.abort(),Ce?.abort();const ye=fe=new AbortController;K=void 0,Z=!1,y.hidden=!0,S.hidden=!0,I.hidden=!0,d.textContent="正在读取底图…",$e();try{if(!a)throw Error();const re=await a.frame({...o(),center:Q,zoom:t.zoom},ye.signal);if(ye.signal.aborted||i.aborted)return;const Ve=ci(re);if(K=re,je=1,ve=Q?.crs===re.crs?yo(re,Q):{x:.5,y:.5},y.src=Ve,await y.decode(),ye.signal.aborted||i.aborted)return;Z=!0,y.hidden=!1,di(I,re);const Ae=D();d.textContent=t.nearby||(t.pending?"请核对落点":Ae&&Ae.crs!==re.crs?`当前坐标为 ${Io(Ae.crs)}，此底图为 ${Io(re.crs)}。可重新选点。`:"点击地图选择位置"),G(),$e()}catch{if(ye.signal.aborted||i.aborted)return;d.textContent="此范围的底图暂不可用，可保留手填地址。",$e()}}function Xe(Q){t.beforeMap??={fields:s.snapshot(),needsReview:t.needsReview},z(),t.open=!0,$e(),Me(Q??t.pending??D())}function ne(Q){fe?.abort(),Ce?.abort(),t.open=!1,Q&&t.beforeMap&&(s.restore(t.beforeMap.fields),t.needsReview=t.beforeMap.needsReview),t.pending=void 0,t.nearby=void 0,t.beforeMap=void 0,$e(),m.focus({preventScroll:!0})}async function ce(Q,ye){t.pending=Q,t.source=ye,t.nearby=void 0,d.textContent="落点待确认",G(),$e(),Ce?.abort();const re=Ce=new AbortController;try{const Ve=await a?.reverse(Q,re.signal);if(re.signal.aborted||i.aborted)return;t.nearby=Ve?.address??Ve?.label,Z&&Oa(K,t.pending)&&(d.textContent=t.nearby?"附近："+t.nearby:"落点待确认"),$e()}catch{!re.signal.aborted&&!i.aborted&&(d.textContent=Z&&Oa(K,t.pending)?"附近地址暂不可用，可确认当前落点。":"附近地址暂不可用，可保留手填地址。")}}function Je(Q){const ye=ee[Q];ye&&(z(),jo(ye.point)&&(t.beforeMap??={fields:s.snapshot(),needsReview:t.needsReview}),s.apply(ye),t.needsReview=!!t.location,t.nearby=void 0,t.pending=void 0,jo(ye.point)?(Xe(ye.point),ce(ye.point,"search"),w.focus({preventScroll:!0})):(p?.invalidate(),t.open&&ne(!1),$e(),f.focus()))}function qe(){t.beforeMap=void 0,p?.invalidate(),z(),t.needsReview=!!t.location,t.pending=void 0,t.nearby=void 0,Ce?.abort(),t.open&&(fe?.abort(),t.open=!1),$e()}f.addEventListener("compositionstart",()=>{L=!0,z()}),f.addEventListener("compositionend",()=>{L=!1,F()}),f.addEventListener("input",F);function F(){qe();const Q=f.value.trim();if(L||Q.length<2||!a)return;const ye=oe=new AbortController;H=setTimeout(async()=>{try{const re=await a.search(Q,o(),ye.signal);if(ye.signal.aborted||i.aborted)return;ee=re.slice(0,8),c.replaceChildren(),ae=-1,ee.forEach((Ve,Ae)=>{const Te=document.createElement("div");Te.id="reg-place-"+Ae,Te.dataset.place=String(Ae),Te.setAttribute("role","option"),Te.setAttribute("aria-selected","false"),Te.textContent=Ve.label,c.append(Te)}),c.hidden=!ee.length,f.setAttribute("aria-expanded",String(!!ee.length)),N(ee.length?"":"未找到候选，可保留手填地址。")}catch{!ye.signal.aborted&&!i.aborted&&N("地址检索暂不可用，可保留手填地址。")}},250)}c.addEventListener("pointerdown",Q=>Q.preventDefault()),c.addEventListener("click",Q=>{const ye=Q.target.closest("[data-place]");ye&&Je(Number(ye.dataset.place))}),f.addEventListener("blur",()=>z()),f.addEventListener("keydown",Q=>{if(L||Q.isComposing||Q.keyCode===229||!ee.length)return;if(Q.key==="Enter"&&ae>=0){Q.preventDefault(),Je(ae);return}if(!["ArrowDown","ArrowUp"].includes(Q.key))return;Q.preventDefault(),ae=M(ae+(Q.key==="ArrowDown"?1:-1),0,ee.length-1),Array.from(c.children).forEach((re,Ve)=>re.setAttribute("aria-selected",String(Ve===ae)));const ye=c.children[ae];f.setAttribute("aria-activedescendant",ye.id),ye.scrollIntoView({block:"nearest"})}),m.onclick=()=>{t.open?ne(!0):(Xe(),w.focus({preventScroll:!0}))},g("[data-map-confirm]").onclick=()=>{if(!Z||!t.pending||!Oa(K,t.pending))return;const Q=t.pending,ye=t.location;(!ye?.confirmed||!gs(ye,Q))&&(t.location={...Q,confirmed:!0,source:t.source,confirmedAt:new Date().toISOString()}),p?.reset(),t.needsReview=!1,ne(!1)},g("[data-map-cancel]").onclick=()=>ne(!0),g("[data-map-address-only]").onclick=()=>{t.location=void 0,p?.reset(),t.needsReview=!1,ne(!1),f.focus()},g("[data-map-use-address]").onclick=()=>{t.nearby&&(f.value=t.nearby,l())};function q(Q){!K||!Z||(K.extentLabel?(je=M(je*2**Q,1,8),G()):(t.zoom=M(t.zoom+Q,3,18),Me(co(K,ve))))}e.querySelectorAll("[data-map-zoom]").forEach(Q=>Q.onclick=()=>q(Number(Q.dataset.mapZoom)));let Y;w.addEventListener("pointerdown",Q=>{!Z||Q.button!==0||Q.target.closest("button,a")||(w.setPointerCapture(Q.pointerId),Y={id:Q.pointerId,x:Q.clientX,y:Q.clientY,start:{...ve},moved:!1})}),w.addEventListener("pointermove",Q=>{if(!Y||Q.pointerId!==Y.id)return;const ye=Q.clientX-Y.x,re=Q.clientY-Y.y;Math.abs(ye)+Math.abs(re)>4&&(Y.moved=!0),Y.moved&&(ve={x:Y.start.x-ye/ke,y:Y.start.y-re/P},G())}),w.addEventListener("pointercancel",()=>{Y=void 0}),w.addEventListener("pointerup",Q=>{if(!Y||Q.pointerId!==Y.id||!K||!Z)return;const ye=Y;if(Y=void 0,ye.moved){if(!K.extentLabel){const Ve={x:ye.start.x-(Q.clientX-ye.x)/ke,y:ye.start.y-(Q.clientY-ye.y)/P};Me(co(K,Ve))}return}const re=w.getBoundingClientRect();ce(co(K,{x:M((Q.clientX-re.left-Oe)/ke,0,1),y:M((Q.clientY-re.top-me)/P,0,1)}),"map")}),w.addEventListener("keydown",Q=>{if(Q.target!==w||!K||!Z)return;if(Q.key==="Enter"||Q.key===" "){Q.preventDefault(),t.pending?g("[data-map-confirm]").focus():ce(co(K,ve),"map");return}const ye=+(Q.key==="ArrowRight")-+(Q.key==="ArrowLeft"),re=+(Q.key==="ArrowDown")-+(Q.key==="ArrowUp");if(ye||re){Q.preventDefault();const Ve=t.pending??D(),Ae=Ve?.crs===K.crs?yo(K,Ve):ve,Te={x:M(Ae.x+ye*12/ke,0,1),y:M(Ae.y+re*12/P,0,1)};ve=Te,ce(co(K,Te),"map")}else(Q.key==="+"||Q.key==="-")&&(Q.preventDefault(),q(Q.key==="+"?1:-1))}),e.addEventListener("keydown",Q=>{L||Q.isComposing||Q.keyCode===229||Q.key!=="Escape"||c.hidden&&!t.open||(Q.preventDefault(),Q.stopPropagation(),c.hidden?ne(!0):z())});const Se=new ResizeObserver(G);return Se.observe(w),i.addEventListener("abort",()=>{z(),fe?.abort(),Ce?.abort(),Se.disconnect()},{once:!0}),t.open?Xe():$e(),{regionChanged:qe}}const jc={cards:"卡片",list:"列表",map:"地图"};function Ol(e,t,a,o=""){const s=e==="项目",l=!s&&a==="map"?"cards":a;return`<section class="pacom-project-directory dep-project-directory" data-object-directory="${e}" aria-label="可访问${e}">
    <header><h3 class="pacom-section-title">${e} <span data-dir-count>${t.length}</span></h3>${o}</header>
    <div class="dep-directory-tools"><label class="dep-directory-search">${_e("search",16)}
      <input class="pacom-input" name="directorySearch" type="search" aria-label="搜索${e}" placeholder="搜索${e}"></label>
      <select class="pacom-select" name="directorySort" aria-label="${e}排序"><option value="default">默认排序</option><option value="name">名称升序</option><option value="reverse">名称降序</option></select>
      <div class="pacom-tabs" role="tablist" aria-label="${e}显示方式">${(s?["cards","list","map"]:["cards","list"]).map(i=>`<button type="button" class="pacom-tab" role="tab" id="dir-${i}" aria-controls="dir-results" aria-selected="${i===l}" tabindex="${i===l?0:-1}" data-directory-mode="${i}">${jc[i]}</button>`).join("")}</div>
    </div><div id="dir-results" role="tabpanel" aria-labelledby="dir-${l}"><div data-directory-map hidden>
      <p class="pacom-row-sub" role="status"></p><figure hidden><img alt="项目位置底图"><div data-directory-pins></div><figcaption class="reg-map-attribution"></figcaption></figure><div data-colocated hidden></div></div>
      <div class="dep-project-grid">${t.map(i=>`<article data-directory-entry="${n(i.id)}" data-name="${n(i.name)}" data-search="${n(i.search)}">${i.html}</article>`).join("")}</div>
      <p class="pacom-row-sub" data-dir-empty hidden>没有匹配的${e}。</p></div></section>`}function Ec(e,t,a,o,s){const l=[...e.querySelectorAll("[data-directory-mode]")],i=e.querySelector(".dep-project-grid"),p=e.querySelector("[role=tabpanel]"),g=e.querySelector("[name=directorySearch]"),f=e.querySelector("[name=directorySort]"),c=e.querySelector("[data-directory-map]"),v=c.querySelector("figure"),w=c.querySelector("[role=status]"),y=[...i.querySelectorAll("[data-directory-entry]")],S=new Map(a.map(ee=>[ee.id,ee])),I=new Intl.Collator("zh-CN",{numeric:!0}),m=c.querySelector("[data-colocated]");let d;const h=ee=>ee.dataset.directoryEntry,L=ee=>ee.querySelector("[data-global-space-pick],[data-drill-building]"),D=ee=>!!ee?.location?.confirmed&&Lo(ee.location)&&Qn(ee.location.crs);async function K(ee){if(d?.abort(),m.hidden=!0,m.replaceChildren(),v.hidden=!0,w.textContent="",t.mode!=="map"||!ee.length)return;const ae=ee.map(fe=>S.get(h(fe))).filter(fe=>D(fe));if(!ae.length||!s){w.textContent=ae.length?"地图服务暂不可用，可从下方目录进入项目。":"当前项目均无已确认的可用位置，可从下方目录进入。";return}const H=ae.find(fe=>fe.id===t.selectedId)??ae[0],oe=d=new AbortController;w.textContent="正在读取地图…";try{const fe=await s.frame({center:H.location,city:H.city,province:H.province},oe.signal);if(oe.signal.aborted)return;const Ce=new Image;if(Ce.alt="项目位置底图",Ce.src=ci(fe),await Ce.decode(),oe.signal.aborted)return;const ve=c.querySelector("[data-directory-pins]");ve.replaceChildren();const je=new Map;for(const me of ae.filter(ke=>Oa(fe,ke.location))){const ke=[me.location.lng,me.location.lat].join(",");je.set(ke,[...je.get(ke)??[],me])}let Oe=0;for(const me of je.values()){const ke=me[0],P=yo(fe,ke.location),M=document.createElement("button");M.type="button",M.className="dep-directory-pin",M.textContent=me.length===1?ke.name:`${me.length} 个项目`,M.setAttribute("aria-label",me.map(N=>N.name).join("、")),M.style.left=`${P.x*100}%`,M.style.top=`${P.y*100}%`,M.onclick=()=>{const N=ee.find(z=>h(z)===ke.id);if(N)if(me.length===1)L(N).click();else{const z=document.createElement("span");z.setAttribute("role","heading"),z.setAttribute("aria-level","4"),z.textContent="同一位置的项目",m.replaceChildren(z);for(const G of me){const $e=document.createElement("button");$e.type="button",$e.className="pacom-btn",$e.textContent=G.name,$e.onclick=()=>L(ee.find(Me=>h(Me)===G.id)).click(),m.append($e)}m.hidden=!1,m.onkeydown=G=>{G.key==="Escape"&&(G.preventDefault(),m.hidden=!0,M.focus())},m.querySelector("button")?.focus()}},ve.append(M),Oe+=me.length}v.querySelector("img").replaceWith(Ce),di(v.querySelector("figcaption"),fe),v.hidden=!1,w.textContent=`此图显示 ${Oe} / ${ee.length} 个项目。`+(Oe<ee.length?"其余项目可在下方查看，定位仅使用底图支持的已确认坐标。":"")}catch{oe.signal.aborted||(w.textContent="地图读取失败，可重新定位或切换视图重试。")}}function Z(){const ee=l.find(Ce=>Ce.dataset.directoryMode===t.mode)??l[0];t.mode=ee.dataset.directoryMode;for(const Ce of l)Ce.setAttribute("aria-selected",String(Ce===ee)),Ce.tabIndex=Ce===ee?0:-1;Xn(e),p.setAttribute("aria-labelledby",ee.id),e.dataset.mode=t.mode;const ae=t.query.trim().toLocaleLowerCase(),H=[...y];t.sort!=="default"&&H.sort((Ce,ve)=>I.compare(Ce.dataset.name,ve.dataset.name)*(t.sort==="reverse"?-1:1));const oe=H.filter(Ce=>Ce.dataset.search.toLocaleLowerCase().includes(ae)),fe=new Set(oe);for(const Ce of H)Ce.hidden=!fe.has(Ce),Ce.toggleAttribute("data-directory-current",h(Ce)===t.selectedId),i.append(Ce);c.hidden=t.mode!=="map",e.querySelector("[data-dir-count]").textContent=ae?`${oe.length} / ${y.length}`:String(y.length),e.querySelector("[data-dir-empty]").hidden=!!oe.length,K(oe)}g.value=t.query,f.value=t.sort,g.oninput=()=>{t.query=g.value,o(),Z()},f.onchange=()=>{t.sort=f.value,o(),Z()};for(const ee of l)ee.onclick=()=>{t.mode=ee.dataset.directoryMode,o(),Z()};for(const ee of y){const ae=h(ee);if(L(ee).addEventListener("click",()=>{t.selectedId=ae,t.scrollTop=e.closest("#deployment-content")?.scrollTop,o()},{capture:!0}),s&&D(S.get(ae))){const H=document.createElement("button");H.type="button",H.className="pacom-btn dep-directory-locate",H.textContent="地图定位",H.setAttribute("aria-label",`定位${ee.dataset.name}`),H.onclick=()=>{t.selectedId=ae,o(),Z(),c.scrollIntoView({block:"nearest"})},ee.append(H)}}return Z(),()=>d?.abort()}const Nl=`<svg class="logo" role="img" aria-label="PACOM" xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 220 50">
  <defs><style>.st0{fill:var(--pacom-brand);}</style></defs>
  <path class="st0" d="M45,17C45,7.61,37.39,0,28,0H0l5,10h23c3.87,0,7,3.13,7,7s-3.13,7-7,7H0v26h10v-16h18c9.39,0,17-7.61,17-17Z"/>
  <polygon class="st0" points="32.25 50 43.66 50 59.75 20.75 75.84 50 87.25 50 59.75 0 32.25 50"/>
  <polygon class="st0" points="208.59 0 192.5 29.25 176.41 0 165 0 192.5 50 210 18.18 210 50 220 50 220 0 208.59 0"/>
  <path class="st0" d="M146.75,0c-13.81,0-25,11.19-25,25s11.19,25,25,25,25-11.19,25-25S160.56,0,146.75,0ZM146.75,40c-8.28,0-15-6.72-15-15s6.72-15,15-15,15,6.72,15,15-6.72,15-15,15Z"/>
  <path class="st0" d="M105.25,40c-8.28,0-15-6.72-15-15s6.72-15,15-15c6.06,0,11.44,2.36,14.81,6.01,1.16-3.28,2.94-6.26,5.19-8.82-5.15-4.45-12.21-7.19-20-7.19-13.81,0-25,11.19-25,25s11.19,25,25,25c7.79,0,14.85-2.74,20-7.19-2.25-2.56-4.03-5.54-5.19-8.82-3.37,3.65-8.75,6.01-14.81,6.01Z"/>
</svg>`,tn='<svg viewBox="0 0 24 24" aria-hidden="true"><g transform="translate(0 -1.5)"><path d="M2 8a10.6 10.6 0 0 0 20 0"/><path d="m4 15 1.7-2"/><path d="m20 15-1.7-2"/><path d="m9 18 .7-3.2"/><path d="m15 18-.7-3.2"/></g></svg>',an='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',Lc='<svg class="ic ws-info-icon" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true"><path d="M13 7.5a1 1 0 1 0-2 0 1 1 0 0 0 2 0Z"/><path fill-rule="evenodd" d="M21.75 12a9.75 9.75 0 1 1-19.5 0 9.75 9.75 0 0 1 19.5 0Zm-1.5 0a8.25 8.25 0 1 0-16.5 0 8.25 8.25 0 0 0 16.5 0Zm-9 4.5V11a.75.75 0 0 1 1.5 0v5.5a.75.75 0 0 1-1.5 0Z"/></svg>',Qa='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',Wn='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',$o='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',Cc='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',qc='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',Oi='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/></svg>',Ni='<svg class="au-sel-caret" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',Ui='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',Eo=_e("x",16),Ul=_e("check",14),Ac="北京市:北京市;天津市:天津市;河北省:石家庄市,唐山市,秦皇岛市,邯郸市,邢台市,保定市,张家口市,承德市,沧州市,廊坊市,衡水市;山西省:太原市,大同市,阳泉市,长治市,晋城市,朔州市,晋中市,运城市,忻州市,临汾市,吕梁市;内蒙古自治区:呼和浩特市,包头市,乌海市,赤峰市,通辽市,鄂尔多斯市,呼伦贝尔市,巴彦淖尔市,乌兰察布市,兴安盟,锡林郭勒盟,阿拉善盟;辽宁省:沈阳市,大连市,鞍山市,抚顺市,本溪市,丹东市,锦州市,营口市,阜新市,辽阳市,盘锦市,铁岭市,朝阳市,葫芦岛市;吉林省:长春市,吉林市,四平市,辽源市,通化市,白山市,松原市,白城市,延边朝鲜族自治州;黑龙江省:哈尔滨市,齐齐哈尔市,鸡西市,鹤岗市,双鸭山市,大庆市,伊春市,佳木斯市,七台河市,牡丹江市,黑河市,绥化市,大兴安岭地区;上海市:上海市;江苏省:南京市,无锡市,徐州市,常州市,苏州市,南通市,连云港市,淮安市,盐城市,扬州市,镇江市,泰州市,宿迁市;浙江省:杭州市,宁波市,温州市,嘉兴市,湖州市,绍兴市,金华市,衢州市,舟山市,台州市,丽水市;安徽省:合肥市,芜湖市,蚌埠市,淮南市,马鞍山市,淮北市,铜陵市,安庆市,黄山市,滁州市,阜阳市,宿州市,六安市,亳州市,池州市,宣城市;福建省:福州市,厦门市,莆田市,三明市,泉州市,漳州市,南平市,龙岩市,宁德市;江西省:南昌市,景德镇市,萍乡市,九江市,新余市,鹰潭市,赣州市,吉安市,宜春市,抚州市,上饶市;山东省:济南市,青岛市,淄博市,枣庄市,东营市,烟台市,潍坊市,济宁市,泰安市,威海市,日照市,临沂市,德州市,聊城市,滨州市,菏泽市;河南省:郑州市,开封市,洛阳市,平顶山市,安阳市,鹤壁市,新乡市,焦作市,濮阳市,许昌市,漯河市,三门峡市,南阳市,商丘市,信阳市,周口市,驻马店市,济源市;湖北省:武汉市,黄石市,十堰市,宜昌市,襄阳市,鄂州市,荆门市,孝感市,荆州市,黄冈市,咸宁市,随州市,恩施土家族苗族自治州,仙桃市,潜江市,天门市,神农架林区;湖南省:长沙市,株洲市,湘潭市,衡阳市,邵阳市,岳阳市,常德市,张家界市,益阳市,郴州市,永州市,怀化市,娄底市,湘西土家族苗族自治州;广东省:广州市,韶关市,深圳市,珠海市,汕头市,佛山市,江门市,湛江市,茂名市,肇庆市,惠州市,梅州市,汕尾市,河源市,阳江市,清远市,东莞市,中山市,潮州市,揭阳市,云浮市;广西壮族自治区:南宁市,柳州市,桂林市,梧州市,北海市,防城港市,钦州市,贵港市,玉林市,百色市,贺州市,河池市,来宾市,崇左市;海南省:海口市,三亚市,三沙市,儋州市,五指山市,琼海市,文昌市,万宁市,东方市,定安县,屯昌县,澄迈县,临高县,白沙黎族自治县,昌江黎族自治县,乐东黎族自治县,陵水黎族自治县,保亭黎族苗族自治县,琼中黎族苗族自治县;重庆市:重庆市;四川省:成都市,自贡市,攀枝花市,泸州市,德阳市,绵阳市,广元市,遂宁市,内江市,乐山市,南充市,眉山市,宜宾市,广安市,达州市,雅安市,巴中市,资阳市,阿坝藏族羌族自治州,甘孜藏族自治州,凉山彝族自治州;贵州省:贵阳市,六盘水市,遵义市,安顺市,毕节市,铜仁市,黔西南布依族苗族自治州,黔东南苗族侗族自治州,黔南布依族苗族自治州;云南省:昆明市,曲靖市,玉溪市,保山市,昭通市,丽江市,普洱市,临沧市,楚雄彝族自治州,红河哈尼族彝族自治州,文山壮族苗族自治州,西双版纳傣族自治州,大理白族自治州,德宏傣族景颇族自治州,怒江傈僳族自治州,迪庆藏族自治州;西藏自治区:拉萨市,日喀则市,昌都市,林芝市,山南市,那曲市,阿里地区;陕西省:西安市,铜川市,宝鸡市,咸阳市,渭南市,延安市,汉中市,榆林市,安康市,商洛市;甘肃省:兰州市,嘉峪关市,金昌市,白银市,天水市,武威市,张掖市,平凉市,酒泉市,庆阳市,定西市,陇南市,临夏回族自治州,甘南藏族自治州;青海省:西宁市,海东市,海北藏族自治州,黄南藏族自治州,海南藏族自治州,果洛藏族自治州,玉树藏族自治州,海西蒙古族自治州;宁夏回族自治区:银川市,石嘴山市,吴忠市,固原市,中卫市;新疆维吾尔自治区:乌鲁木齐市,克拉玛依市,吐鲁番市,哈密市,昌吉回族自治州,博尔塔拉蒙古自治州,巴音郭楞蒙古自治州,阿克苏地区,克孜勒苏柯尔克孜自治州,喀什地区,和田地区,伊犁哈萨克自治州,塔城地区,阿勒泰地区,石河子市,阿拉尔市,图木舒克市,五家渠市,北屯市,铁门关市,双河市,可克达拉市,昆玉市,胡杨河市,新星市,白杨市;台湾省:台北市,新北市,桃园市,台中市,台南市,高雄市,基隆市,新竹市,嘉义市,新竹县,苗栗县,彰化县,南投县,云林县,嘉义县,屏东县,宜兰县,花莲县,台东县,澎湖县;香港特别行政区:香港特别行政区;澳门特别行政区:澳门特别行政区",Vl=Ac.split(";").map(e=>{const[t="",a=""]=e.split(":");return[t,a.split(",")]});function Vi(e){return Vl.find(([t])=>t===e)?.[1]??[]}const Mc=[["+852",8],["+853",8],["+65",8],["+886",9],["+44",10]];function qa(e){return Array.from(String(e??"")).length}function zt(e){return String(e||"").replace(/[\uFF01-\uFF5E]/g,t=>String.fromCharCode(t.charCodeAt(0)-65248)).replace(/\u3000/g," ").trim()}function Zn(e){const t=zt(e);if(t.length>254||/\s/.test(t))return!1;const a=t.split("@");if(a.length!==2)return!1;const[o,s]=a;if(!o||!s||o.length>64||!s.includes("."))return!1;const l=/^[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+(?:\.[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+)*$/u.test(o),i=s.split(".").every(p=>/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(p));return l&&i}function bs(e){const t=zt(e);if(!t)return"";if(t.includes("@"))return Zn(t)?"email":"bad";const a=t.replace(/[\s\-()]/g,"");if(/^1[3-9]\d{9}$/.test(a))return"cn";if(!/^\+[1-9]\d{7,14}$/.test(a)||a.startsWith("+1")&&!/^\+1\d{10}$/.test(a)||a.startsWith("+86")&&!/^\+861[3-9]\d{9}$/.test(a))return"bad";const o=Mc.find(([s])=>a.startsWith(s));return o&&a.length-o[0].length!==o[1]?"bad":"phone"}function Na(e){const t=zt(e);if(!t)return"请输入有效的手机号码";const a=bs(t);if(a==="cn"||a==="phone")return"";const o=t.replace(/[\s\-()]/g,"");return/^\d{8,10}$/.test(o)?"非中国大陆号码请包含国家或地区区号，如 +852 9123 4567。":"请输入有效的手机号码"}function es(e){const t=zt(e);if(!t)return"请输入电子邮箱或手机号码";const a=bs(t);if(a==="email"||a==="cn"||a==="phone")return"";if(t.includes("@"))return"请输入有效的电子邮箱";const o=t.replace(/[\s\-()]/g,"");return/^\d{8,10}$/.test(o)?"非中国大陆号码请包含国家或地区区号，如 +852 9123 4567。":"请输入有效的电子邮箱或手机号码"}function en(e){const t=zt(e);if(!t)return"";if(t.includes("@"))return Zn(t)?t.replace(/^([^@])[^@]*(@.+)$/,"$1•••$2"):"••••";const a=t.replace(/[\s\-()]/g,""),o=/^(?:(\+86|0086))?(1\d{10})$/.exec(a);return o?`${o[1]?"+86 ":""}${o[2].slice(0,3)} •••• ${o[2].slice(-4)}`:bs(t)==="phone"?`${a.slice(0,4)} •••• ${a.slice(-4)}`:"••••"}function Hi(e){return e.replace(/\D/g,"").slice(0,9).replace(/(\d{3})(?=\d)/g,"$1 ")}function Wi(e){const t=zt(e),a=t.replace(/[\s-]/g,"");return/^1[3-9]\d{9}$/.test(a)?`${a.slice(0,3)} ${a.slice(3,7)} ${a.slice(7)}`:t}const ei=["至少 8 个字符","至少一个字母（a-z 或 A-Z）","至少一个数字（0-9）","至少一个符号，如 ! @ # $ %"],Fc="!@#$%^&*()_-+={}[]|\\:;\"'<>,.?/~`";function ti(e){if(!e)return"请设置密码";const t=qa(e);if(t<8)return"密码至少需要 8 个字符";if(t>64)return"密码不能超过 64 个字符";const a=e.normalize("NFKC"),o=/[A-Za-z]/.test(a),s=/[0-9]/.test(a),l=Array.from(e).some(i=>Fc.includes(i));return!o||!s||!l?"密码需要包含字母、数字和英文符号":""}function Hl(){return"https://docs.pacom.cn".trim()}function Zi(){const e=Hl(),t=e.replace(/\/+$/,""),a="".trim()||e&&`${t}/policies/cookies-notice/privacy-notice`,o="".trim()||e&&`${t}/policies/terms-of-use`,s=(l,i)=>i?`<a class="au-consent-link" href="${n(i)}" target="_blank" rel="noopener noreferrer">${l}</a>`:`<span class="au-consent-unavailable">《${l}》（暂不可读）</span>`;return s("隐私保护声明",a)+`<span class="au-consent-last">和${s("使用条款",o)}</span>`}function Wl(){const e=Hl();return`
    <footer class="au-foot" aria-label="版权、法律与联系信息">
      <span class="au-copyright">© 2026 广州天环智能技术有限公司</span>
      <div class="au-foot-links">
        ${e?`<a href="${n(e)}" target="_blank" rel="noopener noreferrer">隐私和法律</a>`:""}
        <button type="button" data-act="open-contact">联系我们</button>
      </div>
    </footer>
  `}function Zl(e){return`
    <div class="au-account-scrim" data-role="modal-scrim">
      <section class="au-account-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
        <div class="dh">
          <h2 id="au-dlg-title">联系我们</h2>
          <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Eo}</button>
        </div>
        <div class="db">
          <p class="au-dlead">如需账户协助、机构开通或现场部署技术支持，请通过官方支持邮箱联系 PACOM 团队。</p>
          <div class="au-contact-card">
            <div class="au-contact-main">
              <span class="au-contact-icon" aria-hidden="true">${Cc}</span>
              <div class="au-contact-meta">
                <span class="au-contact-label">支持邮箱</span>
                <span class="au-contact-value">support@pacom.cn</span>
              </div>
            </div>
            <button type="button" class="au-copy-btn " data-act="copy-support" aria-label="复制支持邮箱">
              ${`${$o}<span>复制</span>`}
            </button>
          </div>
          <p class="au-contact-note">工作日 09:00–18:00 响应</p>
        </div>
        <div class="df">
          <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">关闭</button>
          <a class="au-dlg-btn au-dlg-btn--primary" href="mailto:support@pacom.cn">${qc}<span>发送邮件</span></a>
        </div>
      </section>
    </div>
  `}function Vn(e,t,a){const o=a.length>1?a.map(s=>`<span class="au-info-l au-info-li">${n(s)}</span>`).join(""):n(a[0]??"");return`
    <span class="au-field-info-wrap">
      <button type="button" class="au-field-info-trigger" data-info-preview data-info-trigger="${n(e)}" aria-label="${n(t)}" aria-expanded="false" aria-haspopup="dialog" aria-controls="${n(e)}">
        ${Lc}
      </button>
      <span id="${n(e)}" class="pacom-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="${n(t)}" hidden>
        <span class="pacom-info-title">${n(t)}</span>
        <span class="ws-info-text">${o}</span>
      </span>
    </span>
  `}function Gl(e){e.querySelectorAll("[data-space-resize]").forEach(t=>{t.dataset.resizeBound!=="1"&&(t.dataset.resizeBound="1",t.addEventListener("pointerdown",a=>{if(t.disabled)return;const o=t.dataset.spaceResize,s=o?document.getElementById(o):null;if(!(s instanceof HTMLTextAreaElement)||s.disabled)return;a.preventDefault();const l=a.clientY,i=s.getBoundingClientRect().height,p=parseFloat(getComputedStyle(s).minHeight)||72;try{t.setPointerCapture(a.pointerId)}catch{}const g=c=>{s.style.height=`${Math.max(p,Math.round(i+c.clientY-l))}px`},f=()=>{t.removeEventListener("pointermove",g),t.removeEventListener("pointerup",f),t.removeEventListener("pointercancel",f)};t.addEventListener("pointermove",g),t.addEventListener("pointerup",f),t.addEventListener("pointercancel",f)}),t.addEventListener("keydown",a=>{if(t.disabled||a.key!=="ArrowUp"&&a.key!=="ArrowDown")return;const o=t.dataset.spaceResize,s=o?document.getElementById(o):null;if(!(s instanceof HTMLTextAreaElement)||s.disabled)return;a.preventDefault();const l=parseFloat(getComputedStyle(s).minHeight)||72,i=Math.max(l,Math.round(s.getBoundingClientRect().height+(a.key==="ArrowDown"?16:-16)));s.style.height=`${i}px`}))})}function Kl(e){const t=e.querySelector(".au-split"),a=e.querySelector(".au-left");if(!t||!a)return()=>{};const o=()=>{const i=a.scrollHeight-a.clientHeight-a.scrollTop;t.classList.toggle("has-scroll-more",i>6)};a.addEventListener("scroll",o,{passive:!0}),window.addEventListener("resize",o);const s=typeof ResizeObserver<"u"?new ResizeObserver(o):null;if(s){s.observe(a);const i=a.querySelector(".au-center");i&&s.observe(i)}o();const l=window.requestAnimationFrame(o);return()=>{window.cancelAnimationFrame(l),a.removeEventListener("scroll",o),window.removeEventListener("resize",o),s?.disconnect()}}function Yl(e,t="support@pacom.cn"){const a=e.querySelector('[data-act="copy-support"]');if(!a)return()=>{};let o=null;const s=()=>{navigator.clipboard?.writeText&&navigator.clipboard.writeText(t).catch(()=>{}),a.classList.add("is-copied"),a.innerHTML=`${Ul}<span>已复制</span>`,o!==null&&window.clearTimeout(o),o=window.setTimeout(()=>{o=null,document.contains(a)&&(a.classList.remove("is-copied"),a.innerHTML=`${$o}<span>复制</span>`)},1800)};return a.addEventListener("click",s),()=>{a.removeEventListener("click",s),o!==null&&(window.clearTimeout(o),o=null)}}function Xl(e){if(!e)return()=>{};const t='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',a=o=>{if(o.key!=="Tab")return;const s=Array.from(e.querySelectorAll(t)).filter(g=>!g.closest("[hidden]")&&g.offsetParent!==null);if(s.length===0){o.preventDefault(),e.focus();return}const l=s[0],i=s[s.length-1],p=document.activeElement;o.shiftKey?(!p||p===l||!e.contains(p))&&(o.preventDefault(),i.focus()):(!p||p===i||!e.contains(p))&&(o.preventDefault(),l.focus())};return e.addEventListener("keydown",a),()=>{e.removeEventListener("keydown",a)}}const us={北京市:["北京市"],天津市:["天津市"],河北省:["石家庄市","唐山市","秦皇岛市","邯郸市","邢台市","保定市","张家口市","承德市","沧州市","廊坊市","衡水市"],山西省:["太原市","大同市","阳泉市","长治市","晋城市","朔州市","晋中市","运城市","忻州市","临汾市","吕梁市"],内蒙古自治区:["呼和浩特市","包头市","乌海市","赤峰市","通辽市","鄂尔多斯市","呼伦贝尔市","巴彦淖尔市","乌兰察布市","兴安盟","锡林郭勒盟","阿拉善盟"],辽宁省:["沈阳市","大连市","鞍山市","抚顺市","本溪市","丹东市","锦州市","营口市","阜新市","辽阳市","盘锦市","铁岭市","朝阳市","葫芦岛市"],吉林省:["长春市","吉林市","四平市","辽源市","通化市","白山市","松原市","白城市","延边朝鲜族自治州"],黑龙江省:["哈尔滨市","齐齐哈尔市","鸡西市","鹤岗市","双鸭山市","大庆市","伊春市","佳木斯市","七台河市","牡丹江市","黑河市","绥化市","大兴安岭地区"],上海市:["上海市"],江苏省:["南京市","无锡市","徐州市","常州市","苏州市","南通市","连云港市","淮安市","盐城市","扬州市","镇江市","泰州市","宿迁市"],浙江省:["杭州市","宁波市","温州市","嘉兴市","湖州市","绍兴市","金华市","衢州市","舟山市","台州市","丽水市"],安徽省:["合肥市","芜湖市","蚌埠市","淮南市","马鞍山市","淮北市","铜陵市","安庆市","黄山市","滁州市","阜阳市","宿州市","六安市","亳州市","池州市","宣城市"],福建省:["福州市","厦门市","莆田市","三明市","泉州市","漳州市","南平市","龙岩市","宁德市"],江西省:["南昌市","景德镇市","萍乡市","九江市","新余市","鹰潭市","赣州市","吉安市","宜春市","抚州市","上饶市"],山东省:["济南市","青岛市","淄博市","枣庄市","东营市","烟台市","潍坊市","济宁市","泰安市","威海市","日照市","临沂市","德州市","聊城市","滨州市","菏泽市"],河南省:["郑州市","开封市","洛阳市","平顶山市","安阳市","鹤壁市","新乡市","焦作市","濮阳市","许昌市","漯河市","三门峡市","南阳市","商丘市","信阳市","周口市","驻马店市","济源市"],湖北省:["武汉市","黄石市","十堰市","宜昌市","襄阳市","鄂州市","荆门市","孝感市","荆州市","黄冈市","咸宁市","随州市","恩施土家族苗族自治州","仙桃市","潜江市","天门市","神农架林区"],湖南省:["长沙市","株洲市","湘潭市","衡阳市","邵阳市","岳阳市","常德市","张家界市","益阳市","郴州市","永州市","怀化市","娄底市","湘西土家族苗族自治州"],广东省:["广州市","韶关市","深圳市","珠海市","汕头市","佛山市","江门市","湛江市","茂名市","肇庆市","惠州市","梅州市","汕尾市","河源市","阳江市","清远市","东莞市","中山市","潮州市","揭阳市","云浮市"],广西壮族自治区:["南宁市","柳州市","桂林市","梧州市","北海市","防城港市","钦州市","贵港市","玉林市","百色市","贺州市","河池市","来宾市","崇左市"],海南省:["海口市","三亚市","三沙市","儋州市","五指山市","琼海市","文昌市","万宁市","东方市","定安县","屯昌县","澄迈县","临高县","白沙黎族自治县","昌江黎族自治县","乐东黎族自治县","陵水黎族自治县","保亭黎族苗族自治县","琼中黎族苗族自治县"],重庆市:["重庆市"],四川省:["成都市","自贡市","攀枝花市","泸州市","德阳市","绵阳市","广元市","遂宁市","内江市","乐山市","南充市","眉山市","宜宾市","广安市","达州市","雅安市","巴中市","资阳市","阿坝藏族羌族自治州","甘孜藏族自治州","凉山彝族自治州"],贵州省:["贵阳市","六盘水市","遵义市","安顺市","毕节市","铜仁市","黔西南布依族苗族自治州","黔东南苗族侗族自治州","黔南布依族苗族自治州"],云南省:["昆明市","曲靖市","玉溪市","保山市","昭通市","丽江市","普洱市","临沧市","楚雄彝族自治州","红河哈尼族彝族自治州","文山壮族苗族自治州","西双版纳傣族自治州","大理白族自治州","德宏傣族景颇族自治州","怒江傈僳族自治州","迪庆藏族自治州"],西藏自治区:["拉萨市","日喀则市","昌都市","林芝市","山南市","那曲市","阿里地区"],陕西省:["西安市","铜川市","宝鸡市","咸阳市","渭南市","延安市","汉中市","榆林市","安康市","商洛市"],甘肃省:["兰州市","嘉峪关市","金昌市","白银市","天水市","武威市","张掖市","平凉市","酒泉市","庆阳市","定西市","陇南市","临夏回族自治州","甘南藏族自治州"],青海省:["西宁市","海东市","海北藏族自治州","黄南藏族自治州","海南藏族自治州","果洛藏族自治州","玉树藏族自治州","海西蒙古族自治州"],宁夏回族自治区:["银川市","石嘴山市","吴忠市","固原市","中卫市"],新疆维吾尔自治区:["乌鲁木齐市","克拉玛依市","吐鲁番市","哈密市","昌吉回族自治州","博尔塔拉蒙古自治州","巴音郭楞蒙古自治州","阿克苏地区","克孜勒苏柯尔克孜自治州","喀什地区","和田地区","伊犁哈萨克自治州","塔城地区","阿勒泰地区","石河子市","阿拉尔市","图木舒克市","五家渠市","北屯市","铁门关市","双河市","可克达拉市","昆玉市","胡杨河市","新星市","白杨市"],台湾省:["台北市","新北市","桃园市","台中市","台南市","高雄市","基隆市","新竹市","嘉义市","新竹县","苗栗县","彰化县","南投县","云林县","嘉义县","屏东县","宜兰县","花莲县","台东县","澎湖县"],香港特别行政区:["香港特别行政区"],澳门特别行政区:["澳门特别行政区"]},_c=["办公","商业","酒店","医疗","教育","科研","文化体育","住宅","工业","数据中心","混合用途","其他"],Jl={"Asia/Shanghai":"中国标准时间（UTC+08:00）","Asia/Hong_Kong":"香港时间（UTC+08:00）","Asia/Macau":"澳门时间（UTC+08:00）","Asia/Taipei":"台北时间（UTC+08:00）",UTC:"协调世界时（UTC）"},Dc=[...new Set([...Object.keys(Jl),...Intl.supportedValuesOf?.("timeZone")??[]])],Ql=e=>Jl[e]??e;function Tc(e){return{香港特别行政区:"Asia/Hong_Kong",澳门特别行政区:"Asia/Macau",台湾省:"Asia/Taipei"}[e]??"Asia/Shanghai"}function ya(e,t){return e==="online"?{label:"在线",cls:"pacom-badge--online",dot:"pacom-dot--online"}:e==="degraded"?{label:"信号降级",cls:"pacom-badge--warning",dot:"pacom-dot--warning"}:e==="unknown"?{label:t?"状态未知":"待入网",cls:"pacom-badge--neutral",dot:"pacom-dot--offline"}:{label:"离线",cls:"pacom-badge--critical",dot:"pacom-dot--critical"}}function Rc(e){return{updateProject:!!e.updateProject,spatial:!!(e.createProject&&e.upsertFloor&&e.upsertZone),createBuilding:!!e.createBuildingWithFloors,createDevice:!!e.createDeploymentDevice,manageDevice:!!(e.updateDeploymentDevice&&e.deleteDeploymentDevice),lightMarkers:!!(e.addLightMarker&&e.deleteLightMarker),meshRoles:!!e.updateMeshRole,edgeSync:!!e.syncEdgeGateway,deviceParams:!!(e.getDeviceParams&&e.saveDeviceParams&&e.getFloorCurrentSignature),deviceGroups:!!(e.upsertDeviceGroup&&e.deleteDeviceGroup),floorDocs:!!e.attachFloorDoc,manageDocs:!!(e.deleteFloorDoc&&e.updateFloorDocCategory),manageConnections:!!(e.upsertConnection&&e.deleteConnection),restartEdge:!!e.restartEdgeService,stageSnapshot:!!e.saveDeliveryStageSnapshot,signOffDelivery:!!e.signOffDeliveryBatch,rejectDelivery:!!e.rejectDeliveryBatch,deferredFloors:!!e.toggleFloorDeferred}}function la(e){return(e instanceof Error?e.message:String(e)).replace(/^\s*(?:400|401|403|404|409|500)\s+[A-Z_]+:\s*/i,"").trim()}const Rn={project_config:{title:"项目配置",subtitle:"管理项目、楼宇、楼层图和功能区。",granularity:"floor"},device_marking:{title:"设备标记",subtitle:"在楼层图上标记设备、灯点和回路，核对安装位置。",granularity:"floor"},device_list:{title:"设备清单",subtitle:"查看当前范围的设备、绑定关系和在线状态。",granularity:"floor"},device_groups:{title:"设备分组",subtitle:"维护端侧蓝牙 Mesh 自治联动组与云端业务分组，支持成员编排与群组试控。",granularity:"floor"},device_network:{title:"设备网络",subtitle:"查看无线蓝牙 Mesh 通信树与业务供能流向，执行网络体检与边缘网关同步。",granularity:"floor"},connections:{title:"系统接入",subtitle:"查看范围内的接入通道、端点和点位映射。",granularity:"floor"},acceptance:{title:"配置进度",subtitle:"核对本期楼层、待处理事项与交付记录。",granularity:"floor"}},ts={pending:{label:"待测通",cls:"pacom-badge--neutral"},connected:{label:"已连通",cls:"pacom-badge--online"},degraded:{label:"通信降级",cls:"pacom-badge--warning"},disconnected:{label:"已断开",cls:"pacom-badge--critical"}},wo={gateway:"网关 / 适配器",lighting:"照明回路",hvac:"暖通空调",sensor:"环境传感",meter:"智能电表"},Hn={lab:"实验区",office:"办公区",meeting:"会议室",corridor:"走廊 / 公区",utility:"机房 / 后勤",outdoor:"露台 / 活动区",unclassified:"未分类"},ai=[{key:"sensor",label:"智能传感器",category:"sensor",defaultProxy:!0,defaultRelay:!1,hint:"建议每层启用 2–3 个 Proxy，空旷 20–30m 按需开 Relay"},{key:"panel_3",label:"三控开关面板",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"建议关闭 Proxy/Relay 防止广播干扰，自动生成回路灯点"},{key:"driver",label:"调光驱动器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"支持亮度调光，自动生成 1 个回路灯点"},{key:"breaker",label:"智能断路器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"用于非调光照明回路改造"},{key:"adapter",label:"蓝牙适配器",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"Mesh 网络收发中心，默认关闭 Proxy/Relay"},{key:"gateway",label:"边缘网关",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"承载云边同步与本地自治"},{key:"repeater",label:"纯中继器",category:"gateway",defaultProxy:!1,defaultRelay:!0,hint:"混凝土墙 / 拐角弱信号区专用中继，默认开启 Relay"},{key:"hvac",label:"空调内机",category:"hvac",defaultProxy:!1,defaultRelay:!1,hint:"经空调网关有线接入，不加入蓝牙 Mesh"},{key:"meter",label:"智能电表",category:"meter",defaultProxy:!1,defaultRelay:!1,hint:"经 485 / 通讯管理机有线接入"}],er=[{key:"lab_std",label:"标准实验层",items:[{suffix:"东侧实验区",category:"lab"},{suffix:"西侧实验区",category:"lab"},{suffix:"核心走廊与管井",category:"corridor"}]},{key:"office_std",label:"标准办公层",items:[{suffix:"开放办公区",category:"office"},{suffix:"会议室",category:"meeting"},{suffix:"公共走廊与茶水区",category:"corridor"}]},{key:"lobby_1f",label:"首层大堂",items:[{suffix:"入口大堂与展厅",category:"corridor"},{suffix:"配电与后勤机房",category:"utility"}]},{key:"roof_plant",label:"屋面设备层",items:[{suffix:"空调主机区",category:"utility"},{suffix:"水泵与排风设备区",category:"utility"}]}],ni=["bacnet_ip","modbus_tcp","modbus_rtu","knx","mqtt","dali"],zc=new Set(["bacnet_ip","modbus_tcp","modbus_rtu","knx"]);function ln(e){return!(e.category==="hvac"||e.category==="meter"||e.category!=="gateway"&&e.hardwareBinding&&zc.has(e.hardwareBinding.protocol))}function tr(e){return`mesh-${e.replace(/[^a-z0-9]/gi,"").slice(-4).toLowerCase()||"01"}`}function Ho(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面")||t.includes("屋顶")||t.includes("天面"))return 999;const a=t.match(/(-?\d+)/);if(!a)return 0;const o=Number(a[1]);return t.startsWith("B")||t.includes("地下")||t.includes("负")?-Math.abs(o):o}const Gi={一:1,二:2,三:3,四:4,五:5,六:6,七:7,八:8,九:9,十:10,十一:11,十二:12,十三:13,十四:14,十五:15,十六:16,十七:17,十八:18,十九:19,二十:20,二十一:21,二十二:22,二十三:23,二十四:24,二十五:25},oi={mesh_auto:["灯光联动组（传感-面板）","调光器群控组"],cloud_biz:["空调业务组","行政 / 标牌管控组","跨区综合管控组"]},Pc=["竣工图纸","回路图纸","点位清单","设备手册","调试记录","其他资料"];function Bc(e){const t=e.toLowerCase();return t.endsWith(".xlsx")||t.endsWith(".xls")||t.endsWith(".csv")?"点位清单":t.endsWith(".doc")||t.endsWith(".docx")?"设备手册":t.endsWith(".dwg")||t.endsWith(".dxf")||t.endsWith(".png")||t.endsWith(".jpg")||t.endsWith(".jpeg")||t.endsWith(".webp")?"竣工图纸":t.endsWith(".pdf")?t.includes("手册")||t.includes("维保")?"设备手册":t.includes("回路")?"回路图纸":"竣工图纸":"其他资料"}function zn(e){const a=e.trim().replace(/\.[a-z0-9]{1,6}$/i,""),o=a.toUpperCase();if(/(?:^|[^A-Z0-9])(RF|ROOF)(?:[^A-Z0-9]|$)/.test(o)||/屋面|屋顶|天面/.test(a))return"RF";const s=o.match(/(?:^|[^A-Z0-9])B0*(\d+)F?(?:[^A-Z0-9]|$)/);if(s)return`B${Number(s[1])}`;const l=a.match(/(?:地下|负)(0*\d+|[一二三四五六七八九十]+)(?:层|楼)?/);if(l){const f=/^\d+$/.test(l[1])?Number(l[1]):Gi[l[1]];if(f)return`B${f}`}if(/首层|一层/.test(a))return"1F";const i=o.match(/(?:^|[^A-Z0-9])0*(\d+)F(?:[^A-Z0-9]|$)/);if(i)return`${Number(i[1])}F`;const p=o.match(/(?:^|[^A-Z0-9])F0*(\d+)(?:[^A-Z0-9]|$)/);if(p)return`${Number(p[1])}F`;const g=a.match(/(0*\d+|[一二三四五六七八九十]+)(?:层|楼)/);if(g){const f=/^\d+$/.test(g[1])?Number(g[1]):Gi[g[1]];if(f)return`${f}F`}return null}function ar(e){return new Promise((t,a)=>{const o=new FileReader;o.onload=()=>typeof o.result=="string"?t(o.result):a(new Error("无法读取图片内容")),o.onerror=()=>a(new Error(`读取文件「${e.name}」失败`)),o.readAsDataURL(e)})}async function as(e,t=1600,a=.82){if(!e.size||e.type&&!e.type.startsWith("image/"))throw new Error("请选择有效的楼层图或图片文件");const o=await ar(e);return typeof document>"u"?o:new Promise((s,l)=>{const i=new Image;i.onload=()=>{if(!i.naturalWidth||!i.naturalHeight){l(new Error("图片无法解码，请重新选择文件"));return}if(e.size<140*1024){s(o);return}try{const p=Math.min(1,t/Math.max(i.naturalWidth||1,i.naturalHeight||1)),g=Math.max(1,Math.round(i.naturalWidth*p)),f=Math.max(1,Math.round(i.naturalHeight*p)),c=document.createElement("canvas");c.width=g,c.height=f;const v=c.getContext("2d");if(!v){s(o);return}v.drawImage(i,0,0,g,f);const w=c.toDataURL("image/webp",a);s(w.length>0&&w.length<o.length?w:o)}catch{s(o)}},i.onerror=()=>l(new Error("图片无法解码，请移除后重新选择文件")),i.src=o})}function Ki(e){const t=e.name.match(/\b((?:FCU|VAV|AHU|PAU|GW|AP|SW|DM)-\d+)\b/i);if(t?.[1])return t[1].toUpperCase();const a=e.name.replace(/^[A-Z]?\d+F\s*|[A-Z]?RF\s*|[A-Z]?B\d+\s*/i,"").trim()||e.name.trim();return a.length>9?`${a.slice(0,8)}…`:a}function nr(e,t,a){return e.status!=="frozen"?!1:!e.deviceCount||e.verifiedCount!==e.deviceCount||!t?!0:t.snapshotSource==="legacy_missing"||!t.configSignature||!t.fttPassedAt||!Mr(t.devices,e.deviceCount,a)}function Oc(e,t){if(t.status!=="frozen")return!1;if(e.buildingDeliveries.some(l=>l.floorId===t.floorId&&l.id!==t.id&&l.status!=="draft"&&l.frozenAt>t.frozenAt)||e.planChangeAlerts[t.floorId]||e.edgeSyncByFloor[t.floorId]?.dirty)return!0;const o=e.deliverySnapshotMetaMap[t.id],s=e.floorCurrentSignatures[t.floorId];return!!(o&&o.snapshotSource!=="legacy_missing"&&s&&o.configSignature!==s)}function pi(e,t){const a=e.floorCurrentSignatures[t];if(!a||e.floorGateReadErrors?.[t]||e.planChangeAlerts[t]||e.edgeSyncByFloor[t]?.dirty)return null;for(const o of e.buildingDeliveries){if(o.floorId!==t||o.status==="draft")continue;const s=e.deliverySnapshotMetaMap[o.id];if(s&&s.snapshotSource!=="legacy_missing"&&s.devices.length>0&&s.configSignature===a&&(o.status==="delivered"||!nr(o,s,e.isDemoMode?"demo":"live")))return{batch:o,status:o.status==="delivered"?"delivered":"frozen"}}return null}function nn(e,t,a){const o=a??e.deliverySnapshotMetaMap[t.id]??null,s=e.floorCurrentSignatures[t.floorId],l=Oc(e,t)||t.status==="frozen"&&!!(s&&o?.configSignature&&s!==o.configSignature),i=!l&&nr(t,o,e.isDemoMode?"demo":"live"),p=t.status==="draft"&&!!(o?.rejectedAt||o?.rejectReason),g=pi(e,t.floorId),f=g?.batch.versionTag??"—";if(t.status==="delivered")return{actionLabel:"已交付",badgeLabel:"已交付",badgeCls:"pacom-badge--online",validityLabel:g?.batch.id===t.id?"当前有效（已签收交付）":"历史已交付（后续已有新变更）",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:f};if(t.status==="draft")return{actionLabel:p?"已退回整改":"阶段留档",badgeLabel:p?"已退回":"阶段留档",badgeCls:p?"pacom-badge--critical":"pacom-badge--warning",validityLabel:p?"已退回整改（不可签收）":"施工过程留档（不可签收）",superseded:!1,missingEvidence:!1,isRejected:p,canSignOff:!1,latestEffectiveVersion:f};if(l)return{actionLabel:"已冻结",badgeLabel:"已过期",badgeCls:"pacom-badge--neutral",validityLabel:"已过期（现场已变更或被新版替代）",superseded:!0,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:f};if(i)return{actionLabel:"已冻结",badgeLabel:"缺证据",badgeCls:"pacom-badge--warning",validityLabel:"缺原始证据或核验不完整（仅限查阅）",superseded:!1,missingEvidence:!0,isRejected:!1,canSignOff:!1,latestEffectiveVersion:f};const c=e.tree.floors.find(I=>I.id===t.floorId),v=e.tree.buildings.find(I=>I.id===c?.buildingId),w=e.session.scope,y=!!(s&&o?.configSignature===s&&!e.floorGateReadErrors?.[t.floorId]),S=e.deferredFloorIds.has(t.floorId);return{actionLabel:"已冻结",badgeLabel:y?S?"已暂缓":"待签收":"待核实",badgeCls:"pacom-badge--accent",validityLabel:y?S?"本层已暂缓本期交付":"当前有效（待接收方签收）":"尚未核实当前配置与交付条件，请重新读取",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!!(y&&!S&&w.canReceiveDelivery&&!w.allowedZoneIds?.length&&v?.projectId===t.projectId&&w.allowedProjectIds.includes(t.projectId)&&w.allowedBuildingIds.includes(v.id)&&w.allowedFloorIds.includes(t.floorId)),latestEffectiveVersion:f}}function or(e,t,a){const o=a??Kn(e,t);if(o.deviceLoadState==="forbidden")return{label:"无权查看",cls:"pacom-badge--warning",currentVersionTag:"",curDelivery:null};if(o.deviceLoadState==="error")return{label:"读取失败",cls:"pacom-badge--critical",currentVersionTag:"",curDelivery:null};const s=e.buildingDevicesByFloor.get(t)??(t===e.activeFloorId?e.floorDevices:[]),l=o.deferred?null:pi(e,t),i=o.deferred?"本期不纳入":l?.status==="delivered"?"已交付":l?.status==="frozen"?"待签收":o.readyForFormalFreeze?"可正式冻结":o.planAlert?"换图待核对":s.length>0?!o.fttRecord&&!o.syncDirty&&o.placedCount===s.length&&o.boundVerifiedCount===s.length&&o.onlineCount===s.length?"待执行自检":"实施中":"待配置",p=o.deferred?"pacom-badge--neutral":l?.status==="delivered"||o.readyForFormalFreeze?"pacom-badge--online":l?.status==="frozen"?"pacom-badge--accent":s.length>0?"pacom-badge--warning":"pacom-badge--neutral";return{label:i,cls:p,currentVersionTag:l?.batch.versionTag??"",curDelivery:l}}function Kn(e,t){const a=e.tree.floors.find(D=>D.id===t),o=e.floorDeviceLoadState?.[t],s=o?.state??"loaded",l=o?.message,i=s==="loaded"?e.buildingDevicesByFloor.get(t)??(t===e.activeFloorId?e.floorDevices:[]):[],p=e.deferredFloorIds.has(t),g=!!a?.plan,f=i.filter(D=>!!D.planPoint).length,c=i.filter(D=>D.physicalInstalled&&!!D.hardwareBinding).length,v=i.filter(D=>D.connectivity==="online").length,w=e.edgeSyncByFloor[t]??(t===e.activeFloorId?e.edgeSync:void 0),y=!w||w.dirty||!w.lastSyncedAt,S=e.planChangeAlerts[t]??null,I=jn(a),m=e.floorFttRecords[t],d=m?.edgeSyncVersion!=null?m.edgeSyncVersion===w?.version:!!(m?.configSignature&&m.configSignature===e.floorCurrentSignatures?.[t]),h=!y&&!S&&!I&&d&&m?.floorId===t&&m.deviceCount===i.length&&Number.isFinite(Date.parse(m.passedAt))?m:null,L=[];return e.floorCurrentSignatures?.[t]||L.push("尚未读取楼层配置版本"),e.floorGateReadErrors?.[t]&&L.push(e.floorGateReadErrors[t]),e.session.scope.allowedZoneIds?.length&&L.push("全层验收需要完整楼层权限"),p||(s==="forbidden"?L.push(l||"无权查看本层设备（403）"):s==="error"?L.push(l||"设备列表加载失败"):(g||L.push("待上传平面底图"),i.length===0&&L.push("本层尚无登记设备"),i.length>0&&f<i.length&&L.push(`未标记 ${i.length-f} 台`),i.length>0&&c<i.length&&L.push(`待绑定或复核 ${i.length-c} 台`),i.length>0&&v<i.length&&L.push(`待入网或离线 ${i.length-v} 台`),y&&L.push("待同步边缘配置"),S&&L.push("换图后待核对点位"),I&&L.push("管理边界待复核"),a&&e.tree.zones.some(D=>D.floorId===t&&Yn(D,a))&&L.push("功能区轮廓待复核"),i.length>0&&!h&&L.push("尚未通过全层自检（FTT）"))),{hasPlan:g,deviceLoadState:s,deviceLoadError:l,deviceCount:i.length,placedCount:f,boundVerifiedCount:c,onlineCount:v,syncDirty:y,planAlert:S,fttRecord:h,deferred:p,blockers:L,readyForFormalFreeze:!p&&s==="loaded"&&i.length>0&&L.length===0}}function Nc(e,t){return(e.pointMappings??[]).map(a=>{const o=t.find(i=>i.id===a.deviceId&&i.projectId===e.projectId&&(!e.floorId||i.floorId===e.floorId)),s=o?.telemetry[a.pointKey],l=!!s&&s.value!=null&&Number.isFinite(Date.parse(s.collectedAt));return{deviceId:o?.id??"",deviceName:o?.name??"设备资料不可用",pointName:s?.label??a.pointKey,value:l?`${s.value}${s.unit?" "+s.unit:""}`:"暂无采样",interval:"",lastSeen:l?s.collectedAt:"",quality:l?s.stale?"delayed":"online":"unknown"}})}function hs(e,t){if(e.managedFloorMode==="selected")return[];const a=new Set(t.map(s=>s.kind==="roof"?"RF":s.kind==="below"?`B${Math.abs(s.level)}`:`${s.level}F`)),o=[];for(let s=1;s<=e.aboveFloors;s+=1){const l=`${s}F`;a.has(l)||o.push({kind:"above",level:s,name:l})}for(let s=1;s<=e.belowFloors;s+=1){const l=`B${s}`;a.has(l)||o.push({kind:"below",level:-s,name:l})}return e.hasRoof&&!a.has("RF")&&o.push({kind:"roof",level:99,name:"RF"}),o}function In(e,t){return`<button type="button" class="dep-info-btn" data-info-note="${n(t)}" aria-haspopup="dialog" aria-label="${n(e)}" aria-expanded="false">${_e("info",14)}</button>`}function Uc(e){const t=e.manual??Qo(e.position.location),a=["CGCS2000","WGS84","GCJ02"];return`<details class="reg-coordinate-editor" data-manual-position ${t.open?"open":""}>
    <summary>手动输入坐标</summary>
    <div class="reg-region">
      <label><span class="reg-label">经度（°）</span><input class="pacom-input" type="number" step="any" min="-180" max="180" name="pLng" value="${n(t.lng)}"></label>
      <label><span class="reg-label">纬度（°）</span><input class="pacom-input" type="number" step="any" min="-90" max="90" name="pLat" value="${n(t.lat)}"></label>
    </div>
    <label><span class="reg-label">原始坐标系</span><select name="pCrs" class="pacom-select"><option value="">选择坐标来源</option>
      ${a.map(o=>`<option value="${o}" ${t.crs===o?"selected":""}>${Io(o)}</option>`).join("")}</select></label>
    <p class="reg-hint" data-coordinate-error role="status" hidden></p>
    <div class="reg-manual-actions"><label data-manual-confirm hidden><input type="checkbox" name="pConfirmLocation"><span></span></label>
      <button type="button" class="reg-text-action" data-reset-coordinates hidden>撤销坐标修改</button></div>
  </details>`}function Vc(e,t,a){const o=e.querySelector("[data-manual-position]"),s=I=>o.querySelector(`[name="${I}"]`),l=s("pLng"),i=s("pLat"),p=s("pConfirmLocation"),g=o.querySelector("[name=pCrs]"),f=o.querySelector("[data-manual-confirm]"),c=o.querySelector("[data-coordinate-error]"),v=o.querySelector("[data-reset-coordinates]");function w(){const I=Qo(t.position.location);t.manual={...I,open:o.open},l.value=I.lng,i.value=I.lat,g.value=I.crs,p.checked=!1}function y(){o.hidden=t.position.open;const I=t.manual,m=I&&Qs(I,t.position.location);v.hidden=!m?.changed,f.hidden=!(m?.changed&&m.valid),p.checked=!f.hidden&&!!I?.confirmed,f.querySelector("span").textContent=m?.point?"确认使用这组坐标":"确认清除项目坐标",c.hidden=!m?.changed||m.valid,c.textContent=!I?.crs&&I?.lng&&I.lat?"请选择这组坐标的原始坐标系。":"请成对填写有效经纬度，或同时清空两项。"}const S=I=>{t.manual||(t.manual=Qo(t.position.location));const m=t.manual;(m.lng!==l.value||m.lat!==i.value||m.crs!==g.value)&&(m.confirmed=!1),Object.assign(m,{lng:l.value,lat:i.value,crs:g.value,open:o.open,badInput:l.validity.badInput||i.validity.badInput}),I.target===p&&(m.confirmed=p.checked),y()};return o.addEventListener("input",S),o.addEventListener("change",S),o.addEventListener("toggle",()=>{o.isConnected&&((t.manual??=Qo(t.position.location)).open=o.open)}),v.onclick=()=>{w(),y(),a(),l.focus()},y(),{sync:y,reset:w,invalidate(){t.manual&&(t.manual.confirmed=!1)},preview(){const I=t.manual&&Qs(t.manual,t.position.location);return I?.changed&&I.valid&&t.manual?.confirmed?I.point??void 0:t.position.location}}}function Ps(e){return{requestId:crypto.randomUUID(),name:e?.name??"",projectType:e?.projectType??"",province:e?.province??"",city:e?.city??"",address:e?.address??"",timezone:e?e.timezone||"":"Asia/Shanghai",manualTimezone:!!e,description:e?.description??"",imageUrl:e?.imageUrl,position:{location:e?.location,needsReview:!1,open:!1,zoom:15}}}function Hc(e){const t=e.name.trim();return!t||e.position.needsReview||e.position.pending?null:{name:t,requestId:e.requestId,projectType:e.projectType||void 0,province:e.province||void 0,city:e.city||void 0,address:e.address.trim()||void 0,timezone:e.timezone,description:e.description.trim()||void 0,imageUrl:e.imageUrl||void 0,location:e.position.location}}function sr(e,t,a){const{location:o,pending:s,needsReview:l,open:i}=e.position,p=e.manual&&Qs(e.manual,o),g=(c,v)=>({status:c,reason:v,next:void 0});if(s)return g("落点待确认","请确认落点，或仅保留地址");if(p?.changed){if(i)return g("已保留手工坐标草稿，请确认或取消地图选点。","请确认或取消地图选点");if(!p.valid||!e.manual?.confirmed)return g("手工坐标待确认","请核对手工坐标");const c=p.point?{...p.point,confirmed:!0,confirmedAt:a}:null;return{status:c?`待保存 · ${Bi(c)} · 坐标系 ${Io(c.crs)}`:"保存后将清除项目坐标",reason:"",next:c}}if(l&&!(t?.location&&gs(t.location,o)))return g("地址已更改，请重新核对落点","请确认落点，或仅保留地址");let f="";if(l)f="地址已更改，原落点将保留";else if(o){const c=Bi(o);f=c?`${o.confirmed?"已确认":"待核对"} · ${c} · 坐标系 ${Io(o.crs)}`:"坐标无效，请核对"}else t?.location&&(f="保存后将清除项目坐标");return{status:f,reason:"",next:o}}function Yi(e,t,a){const{reason:o,next:s}=sr(e,t,a);if(!e.name.trim()||o)return null;const l={};for(const i of["name","projectType","province","city","address","timezone","description"]){const p=e[i].trim();p!==(t[i]??"").trim()&&(l[i]=p)}return(e.imageUrl||"")!==(t.imageUrl||"")&&(l.imageUrl=e.imageUrl||""),(!gs(s,t.location)||s?.confirmed&&!t.location?.confirmed)&&(l.location=s??null),l}function fo(e,t,a,o=s=>s){const s=t&&!e.includes(t)?[t,...e]:e;return(a===void 0?"":`<option value="">${n(a)}</option>`)+s.map(l=>`<option value="${n(l)}"${l===t?" selected":""}>${n(o(l))}</option>`).join("")}function Xi(e,t,a){const o=a?"编辑项目":"创建项目",s=a?"保存更改":"创建项目";return`<dialog class="dep-modal-scrim reg-dialog" data-modal-scrim role="dialog" aria-modal="true" aria-label="${o}">
    <form class="dep-modal-card dep-object-form reg-form" ${a?`data-save-project="${n(a.project.id)}"`:"data-create-project"} novalidate>
      <header class="dep-modal-head"><div><h3 class="dep-modal-title">${o}</h3>
        ${t?`<p class="reg-org">所属机构　${n(t)}</p>`:""}</div>
        <button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${_e("x",16)}</button></header>
      <div class="dep-modal-body"><div class="reg-fields">
        <div class="dep-modal-error" role="alert" data-object-error>${n(e.saveError||a?.error||"")}</div>
        <div><label for="reg-name">项目名称</label><input class="pacom-input" name="pName" id="reg-name" required autofocus autocomplete="off"
          value="${n(e.name)}" aria-describedby="reg-name-error"><p id="reg-name-error" class="reg-error" hidden>请输入项目名称。</p></div>
        ${a?.profileOnly?"<fieldset hidden disabled>":""}
        <div><label for="reg-type">项目类型</label><select id="reg-type" name="pType" class="pacom-select">${fo(_c,e.projectType,"选择主要用途")}</select></div>
        <div role="group" aria-labelledby="reg-region-label"><span id="reg-region-label" class="reg-label">项目所在地</span><div class="reg-region">
          <select name="pProvince" class="pacom-select" aria-label="省级地区">${fo(Object.keys(us),e.province,"省级地区")}</select>
          <select name="pCity" class="pacom-select" aria-label="城市" ${e.province?"":"disabled"}>${fo(us[e.province]??[],e.city,"城市")}</select></div></div>
        <div><label for="reg-address">详细地址</label>${Sc()}${a?Uc(e):""}</div>
        <div><label for="reg-tz">项目时区</label><select id="reg-tz" name="pTimezone" class="pacom-select">${fo(Dc,e.timezone,a&&!e.timezone?"尚未设置":void 0,Ql)}</select></div>
        ${a?.profileOnly?"</fieldset>":""}
        <div><label for="reg-description">项目说明</label><div class="ws-textarea-shell"><textarea id="reg-description" name="pDescription" rows="2">${n(e.description)}</textarea>
          <button type="button" class="ws-resize" data-space-resize="reg-description" aria-controls="reg-description" aria-label="调整项目说明高度，使用上下方向键"></button></div></div>
        ${a?.profileOnly?"<fieldset hidden disabled>":""}
        ${Js("project",a?"projCoverUpload":"newProjCover",e.imageUrl,e.filename)}
        ${a?.profileOnly?"</fieldset>":""}
        ${a?.deleteSection??""}
      </div></div>
      <footer class="dep-modal-foot"><button type="button" class="pacom-btn dep-modal-cancel" data-close-modals>取消</button>
        <span class="reg-submit-wrap"><button type="submit" class="pacom-btn reg-primary" aria-disabled="true" ${a?"disabled":""} aria-describedby="reg-submit-reason">${s}</button><span role="tooltip" id="reg-submit-reason"></span></span></footer>
    </form></dialog>`}function Wc(e,t,a,o,s){const l=me=>e.querySelector(me),i=l("[name=pName]"),p=l("[name=pType]"),g=l("[name=pProvince]"),f=l("[name=pCity]"),c=l("[name=pAddr]"),v=l("[name=pTimezone]"),w=l("[name=pDescription]"),y=l("[type=submit]"),S=l("[data-object-error]"),I=l("[data-reg-drop]"),m=l("[data-object-image]"),d=l("[data-object-preview] img");let h=!1,L=!1;const D=o.kind==="edit"?o.project:void 0,K=D?Vc(e,t,ae):void 0,Z=l(".reg-position"),ee=l("[data-position-text]");c.value=t.address;function ae(){Object.assign(t,{name:i.value,projectType:p.value,province:g.value,city:f.value,address:c.value,timezone:v.value,description:w.value}),K?.sync();const{status:me,reason:ke}=sr(t,D);Z.hidden=!me,ee.textContent=me;const P=D&&Yi(t,D);let M="";h?M=D?"正在保存项目":"正在创建项目":t.imageRead?M="正在读取图片":t.name.trim()?ke?M=ke:P&&!Object.keys(P).length&&(M="尚无更改"):M="请先填写项目名称",y.setAttribute("aria-disabled",String(!!M)),y.disabled=D?!!M:h,l("#reg-submit-reason").textContent=M,y.textContent=D?h?"正在保存…":"保存更改":h?"正在创建…":"创建项目";const N=L&&!t.name.trim();l("#reg-name-error").hidden=!N,i.setAttribute("aria-invalid",String(N))}function H(me,ke,P=!1){P&&me&&!Array.from(g.options).some(N=>N.value===me)&&g.add(new Option(me,me)),g.value=me;const M=us[me]??[];f.innerHTML=fo(M,P||M.includes(ke)?ke:M.length===1?M[0]:"","城市"),f.disabled=!me,t.manualTimezone||(v.value=Tc(me))}function oe(me){me.province&&Object.hasOwn(us,me.province)&&H(me.province,me.city??""),me.point?c.value=me.address??me.label:c.value="",ae()}const fe=Ic(e,t.position,a,()=>({province:g.value,city:f.value}),{apply:oe,snapshot:()=>({province:g.value,city:f.value,address:c.value,timezone:v.value}),restore:me=>{H(me.province,me.city,!0),c.value=me.address,t.manualTimezone||(v.value=me.timezone)}},ae,s,K);g.onchange=()=>{H(g.value,""),fe.regionChanged(),ae()},f.onchange=()=>{fe.regionChanged(),ae()},v.onchange=()=>{t.manualTimezone=!0,ae()},e.addEventListener("input",ae),e.addEventListener("change",ae),Gl(e),Pl(e,s);function Ce(){t.imageUrl?d.src=t.imageUrl:d.removeAttribute("src"),d.hidden=!t.imageUrl,l("[data-remove-photo]").hidden=!t.imageUrl,I.classList.toggle("reg-has-image",!!t.imageUrl);const me=t.imageUrl?"更换图片":"上传图片";l("[data-upload-caption]").textContent=me,m.setAttribute("aria-label",me),l("[data-image-caption]").textContent=t.filename||"支持 JPG、PNG、WebP"}const ve=l("[data-image-status]");function je(){const me=t.imageRead;ve.textContent=me?"正在读取图片…":t.imageError||"",me&&me.then(()=>{s.aborted||t.imageRead||(Ce(),ve.textContent=t.imageError||"",ae())})}function Oe(me){if(!(!me||h)){if(t.imageRead=void 0,t.imageError="",!["image/jpeg","image/png","image/webp"].includes(me.type))t.imageError="请选择 JPG、PNG 或 WebP 图片。";else{const ke=as(me,1400,.82).then(P=>{t.imageRead===ke&&(t.imageUrl=P,t.filename=me.name)},P=>{t.imageRead===ke&&(t.imageError=P instanceof Error?P.message:"无法读取图片，请重新选择。")}).finally(()=>{t.imageRead===ke&&(t.imageRead=void 0)});t.imageRead=ke}je(),ae()}}zl(e,()=>h,Oe),l("[data-remove-photo]").onclick=()=>{t.imageRead=void 0,t.imageError="",t.imageUrl=t.filename=void 0,Ce(),ve.textContent="",ae(),m.focus({preventScroll:!0})},e.onsubmit=async me=>{if(me.preventDefault(),h||t.imageRead)return;if(L=!0,ae(),y.getAttribute("aria-disabled")==="true"){t.name.trim()?t.position.open?l("[data-map-canvas]").focus():t.manual?l("[data-manual-position] > summary").focus():l("[data-map-toggle]").focus():i.focus();return}const ke=e.ownerDocument.activeElement;h=!0,t.saveError=S.textContent="",ae(),e.setAttribute("aria-busy","true"),e.inert=!0;try{if(o.kind==="edit"){const P=Yi(t,o.project,new Date().toISOString());P&&Object.keys(P).length&&await o.save(P)}else{const P=Hc(t);P&&await o.save(P)}}catch(P){s.aborted||(t.saveError=S.textContent=P instanceof Error?P.message:"提交失败，请重试。",S.scrollIntoView({block:"nearest"}))}finally{s.aborted||(h=!1,e.removeAttribute("aria-busy"),e.inert=!1,ae(),ke instanceof HTMLElement&&e.contains(ke)&&ke.focus({preventScroll:!0}))}},Ce(),je(),ae()}function ir(e,t){const a=e.viewScope.level==="all-projects"&&e.tree.projects.find(o=>o.id===t.projectId);return[a&&a.name,t.name].filter(Boolean).join(" / ")}function Zc(e,t){const a=t==="device"?"新增设备":"新建分组",o=vs(e.tree,e.viewScope).map(s=>{const l=e.sortedBuildingFloors(s.id).reverse();return l.length?`<optgroup label="${n(ir(e,s))}">
      ${l.map(i=>`<option value="${n(i.id)}">${n(s.name+" / "+i.name)}</option>`).join("")}
    </optgroup>`:""}).join("");return`<dialog class="dep-modal-scrim" data-modal-scrim aria-label="${a}">
    <form class="dep-modal-card dep-modal-card--sm" data-target-floor-form>
      <div class="dep-modal-head">
        <h3 class="dep-modal-title">${a}</h3>
        <button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${_e("x",16)}</button>
      </div>
      <div class="dep-modal-body">
        <label class="dep-field"><span class="dep-field-label">所属楼层</span>
          <select name="target" class="pacom-select" required autofocus><option value="">选择楼层</option>${o}</select>
        </label>
      </div>
      <div class="dep-modal-foot">
        <button type="button" class="pacom-btn" data-close-modals>取消</button>
        <button type="submit" class="pacom-btn pacom-btn--primary">下一步</button>
      </div>
    </form>
  </dialog>`}function Gc(e,t){const a=vs(e.tree,e.viewScope),o=e.activeNav==="device_marking"?"选择楼层，在对应图纸上标记设备。":e.activeNav==="device_groups"?"选择楼层，查看设备分组。":"选择楼层，查看设备网络和同步状态。";function s(l){const i=e.buildingDevicesByFloor.get(l.id)??[];if(e.activeNav==="device_groups"){const p=t.get(l.id);return p===void 0?"分组信息未提供":`${p} 个分组`}if(e.activeNav==="device_network"){const p=i.filter(g=>g.category==="gateway").length;return i.length?`${p} 网关 · ${i.length-p} 末端`:"暂无设备"}return l.plan?i.length?`${i.filter(p=>p.planPoint).length} / ${i.length} 台已标记`:"已传图 · 暂无设备":"待上传楼层图"}return`<section class="dep-floor-directory" aria-label="按楼宇选择楼层"><h3>选择楼层</h3><p class="pacom-row-sub">${o}</p>
    ${a.map(l=>{const i=e.sortedBuildingFloors(l.id).reverse();return`<section class="dep-directory-building"><header><h4>${n(ir(e,l))}</h4><span>${i.length} 个楼层</span></header>
        ${i.length?`<div class="dep-directory-floors">${i.map(p=>{const g=s(p);return`<button type="button" data-deploy-floor="${n(p.id)}" aria-label="${n(Va(e.tree,p.id,!0))}，${n(g)}">
            <strong>${n(p.name)}</strong><small>${n(g)}</small></button>`}).join("")}</div>`:'<p class="pacom-row-sub">尚无可用楼层</p>'}</section>`}).join("")}
    ${a.length?"":'<p class="pacom-empty-state">当前范围尚无可用楼宇</p>'}</section>`}function lr(e,t,a){const o=(s,l)=>`<button type="button" data-rail-scroll="${s}" aria-label="${l}">${_e("chevron-down",12)}</button>`;return`<nav class="dep-floor-rail" aria-label="楼层选择器">${o("up","向上滚动楼层")}<div class="dep-rail-scroll"><div class="dep-rail-list" role="group" aria-label="选择楼层">${e.map(s=>`<button type="button" data-${a}="${n(s.id)}" data-rail-pick aria-label="${n(s.name)}" aria-pressed="${s.id===t}" tabindex="${s.id===t?0:-1}">${n(s.name.replace(/^(\d+)F$/i,"$1"))}</button>`).join("")}</div></div>${o("down","向下滚动楼层")}</nav>`}function Kc(e,t){const a=e.location;if(!a?.confirmed||!Lo(a)||!Qn(a.crs))return null;const o="".trim();if(!o)return null;const s=a.crs;if(o.includes("{lng}")||o.includes("{lat}"))return o.replaceAll("{lng}",encodeURIComponent(String(a.lng))).replaceAll("{lat}",encodeURIComponent(String(a.lat))).replaceAll("{name}",encodeURIComponent(e.name)).replaceAll("{crs}",encodeURIComponent(s));const l=o.includes("?")?"&":"?",i=new URLSearchParams({lng:String(a.lng),lat:String(a.lat),name:e.name,crs:s});return`${o}${l}${i}`}function Ji(e,t,a=1){if(!e.naturalWidth||!e.naturalHeight||!t.clientHeight||!t.clientWidth)return;const o=.85*a*Math.min(t.clientWidth/e.naturalWidth,t.clientHeight/e.naturalHeight);e.style.width=`${e.naturalWidth*o}px`,e.style.height="auto",e.dataset.fitReady="true"}function Yc(e,t){const a=e.querySelector(".dep-floor-workbench"),o=e.querySelector('[data-role="dep-stage"]'),s=e.querySelector(".dep-floor-rail"),l=s?.querySelector(".dep-rail-scroll"),i=Array.from(s?.querySelectorAll("[data-rail-pick]")??[]),p=i.find(S=>S.getAttribute("aria-pressed")==="true");if(!a&&!o&&!s)return()=>{};function g(){if(a){a.classList.toggle("is-detail-closed",!t.detail);const I=a.querySelector(".dep-fit-area");I&&a.querySelectorAll(".dep-zone-image img,.dep-boundary-map img").forEach(m=>Ji(m,I,t.floorZoom))}const S=o?.querySelector(".pacom-plan-img");S&&o&&Ji(S,o)}function f(S){if(!l)return;const I=l.getBoundingClientRect(),m=S.getBoundingClientRect();m.top<I.top?l.scrollTop+=m.top-I.top:m.bottom>I.bottom&&(l.scrollTop+=m.bottom-I.bottom)}s?.addEventListener("keydown",S=>{if(!(S.target instanceof HTMLButtonElement))return;const I=i.indexOf(S.target);if(I<0)return;const m={ArrowUp:I-1,ArrowDown:I+1,Home:0,End:i.length-1}[S.key];if(m===void 0)return;S.preventDefault();const d=i[Math.max(0,Math.min(m,i.length-1))];i.forEach(h=>{h.tabIndex=h===d?0:-1}),d.focus({preventScroll:!0}),f(d)}),s?.querySelectorAll("[data-rail-scroll]").forEach(S=>S.onclick=()=>l?.scrollBy({top:(S.dataset.railScroll==="up"?-1:1)*Math.max(44,(l?.clientHeight??88)-44),behavior:"smooth"})),e.querySelectorAll("[data-spatial-zoom]").forEach(S=>S.onclick=()=>{t.floorZoom=S.dataset.spatialZoom==="reset"?1:Math.min(3,Math.max(.4,Math.round((t.floorZoom+Number(S.dataset.spatialZoom))*10)/10)),g()});const c=a?.querySelector("[data-floor-inspector]"),v=()=>{c&&(c.textContent=t.detail?"收起详情":"展开详情",c.setAttribute("aria-expanded",String(t.detail)))};c&&(c.onclick=()=>{t.detail=!t.detail,v(),g()},v());const w=new ResizeObserver(g);[a,a?.querySelector(".dep-fit-area"),o,l].forEach(S=>{S&&w.observe(S)});const y=new MutationObserver(()=>g());return a&&y.observe(a,{childList:!0,subtree:!0}),e.addEventListener("load",g,!0),g(),p&&f(p),()=>{w.disconnect(),y.disconnect(),e.removeEventListener("load",g,!0)}}function Xc(){return`<div class="dep-spatial-tools" aria-label="画布工具"><button type="button" data-spatial-zoom="reset" aria-label="复位视角">${_e("rotate-ccw",16)}</button><i aria-hidden="true"></i><button type="button" data-spatial-zoom="0.2" aria-label="放大">${_e("plus",16)}</button><button type="button" data-spatial-zoom="-0.2" aria-label="缩小">${_e("minus",16)}</button></div>`}function rn(e,t,a="layers",o="deployment",s=e){const l=o==="home"?"data-go-create-first-project":"data-open-new-proj";return`<section class="dep-first-project" aria-label="项目空状态">
    <span class="dep-first-icon" aria-hidden="true">${_e(a,20)}</span>
    <h3>${s?"尚无项目":"暂无可访问的项目"}</h3>
    <p>${e?"创建项目后，即可创建楼宇并配置楼层。":"请联系机构管理员开通项目访问权限。"}</p>
    ${e&&t?`<button type="button" class="pacom-btn" ${l}="1">${_e("plus",16)} 创建项目</button>`:o==="home"&&!e?'<button type="button" class="pacom-btn" data-go-account>查看账号与权限</button>':""}
  </section>`}function rr(e,t=e.floorDevices){if(!t.length)return'<p class="pacom-empty-state">当前范围没有匹配设备</p>';const a=new Map(e.floorDevices.map(l=>[l.id,l])),o=new Set(t.map(l=>l.category==="gateway"?l.id:l.hardwareBinding?.gatewayId??"")),s=l=>{const i=ya(l.connectivity,!!l.hardwareBinding),p=l.hardwareBinding,g=[e.tree.projects.find(f=>f.id===l.projectId)?.name,e.tree.buildings.find(f=>f.id===l.buildingId)?.name,e.tree.floors.find(f=>f.id===l.floorId)?.name].filter(Boolean).join(" / ");return`<button type="button" class="dep-graph-node" data-topo-jump="${n(l.id)}"><strong>${n(l.name)}</strong>${l.category==="gateway"?`<small>${n(g)}</small>`:""}<span>${n(e.getZoneLabel(l.logicalZoneId))} · ${n(i.label)}</span><small>${n(p?[p.protocol.toUpperCase(),p.networkAddress,p.portOrChannel].filter(Boolean).join(" / "):"待绑定")}</small></button>`};return`<div class="dep-binding-graph" aria-label="当前设备硬件绑定">${[...o].map(l=>{const i=a.get(l),p=t.filter(g=>g.category!=="gateway"&&(g.hardwareBinding?.gatewayId??"")===l);return`<div class="dep-graph-branch"><div class="dep-graph-root">${i?s(i):'<span class="dep-unknown-node">上游网关待登记</span>'}</div><ul class="dep-graph-targets">${p.map(g=>`<li data-binding-to="${n(g.id)}" class="${g.connectivity==="offline"?"is-offline":""}">${s(g)}</li>`).join("")}</ul></div>`}).join("")}</div>`}function ys(e,t,a,o){return`<div class="dep-review-switch pacom-tabs" role="group" aria-label="${n(e)}">${a.map(([s,l])=>`<button type="button" class="pacom-tab" data-${t}="${n(s)}" aria-pressed="${s===o}">${n(l)}</button>`).join("")}</div>`}function Qi(e,t,a){return e?t?"":`disabled title="${n(a)}"`:'disabled title="当前角色为只读权限"'}function Jc(e){const{tree:t,canEdit:a,caps:o,viewScope:s}=e;if(!t.projects.length)return rn(a,o.spatial,"plug");const l=Un(e.connections,s,e.session.scope),i=s.level==="all-projects"?t.projects.length:1,p=i-e.unreadConnectionProjects,g=e.unreadConnectionProjects>0,f=g?`<div class="pacom-alert-banner" role="status">已读取 ${p} / ${i} 个项目的通道。${p?"下方为已读取项目的小计。":"当前无法确定通道和点位数量。"} <button type="button" class="pacom-btn" data-retry-connections>重新读取</button></div>`:"",c=H=>[t.projects.find(oe=>oe.id===H.projectId)?.name,t.buildings.find(oe=>oe.id===H.buildingId)?.name,t.floors.find(oe=>oe.id===H.floorId)?.name].filter(Boolean).join(" / "),v=H=>n(oc(H,s.level==="floor"?t.floors.find(oe=>oe.id===H.floorId)?.name:void 0)),w=e.connSearch.trim().toLowerCase(),y=l.filter(H=>(e.connStatusFilter==="all"||(e.connStatusFilter==="attention"?ps(H):e.connStatusFilter===H.status))&&[H.name,H.protocol,H.endpoint,c(H)].some(oe=>oe.toLowerCase().includes(w))),S=l.filter(ps),I=y.find(H=>H.id===e.expandedConnId),m=[...e.buildingDevicesByFloor.values()].flat(),d=Qi(a,o.manageConnections,"接入服务尚未提供编辑能力"),h=Qi(a,e.canDiagnose,"诊断服务尚未接通"),L=H=>{const oe=Nc(H,m);return oe.length?oe.map(fe=>`<div class="pacom-setting-row"><div><strong>${n(fe.pointName)}</strong><div>${n(fe.deviceName)} · ${n(fe.value)} · ${n(fe.lastSeen||"暂无采样时间")}${fe.quality==="delayed"?" · 过期":""}</div></div>${fe.deviceId?`<button class="pacom-btn" data-conn-jump-dev="${n(fe.deviceId)}" data-conn-jump-floor="${n(m.find(Ce=>Ce.id===fe.deviceId)?.floorId??"")}">定位设备</button>`:""}</div>`).join(""):'<p class="pacom-row-sub">尚无点位映射</p>'},D=H=>`<div class="dep-conn-ops"><button type="button" class="pacom-btn" data-ping-conn="${n(H.id)}" ${h}>测通</button><button class="pacom-btn" data-toggle-conn-row-menu="${n(H.id)}" aria-label="更多通道操作" aria-expanded="${e.connMenuOpenId===H.id}">更多</button>${e.connMenuOpenId===H.id?`<div class="dep-conn-actions"><button class="pacom-btn" data-copy-endpoint="${n(H.id)}" data-endpoint-val="${n(H.endpoint)}">复制端点</button><button class="pacom-btn" data-edit-conn="${n(H.id)}" ${d}>编辑</button><button class="pacom-btn" data-del-conn="${n(H.id)}" ${d}>删除</button></div>`:""}</div>`,K=H=>`<span class="pacom-badge ${ts[H.status]?.cls}">${ts[H.status]?.label??"未知"}</span>`,Z=H=>l.reduce((oe,fe)=>oe+fe[H],0),ee=`<div class="pacom-table-wrap dep-conn-table-wrap"><table class="pacom-table"><thead><tr><th>通道</th><th>协议</th><th>端点</th><th>登记点数</th><th>状态</th><th>操作</th></tr></thead><tbody>${y.map(H=>`<tr><td><strong>${v(H)}</strong>${s.level!=="floor"?`<small>${n(c(H))}</small>`:""}</td><td>${n(H.protocol.toUpperCase())}</td><td>${n(H.endpoint)}</td><td>${H.collectedPoints} 采集 / ${H.calculatedPoints} 计算</td><td>${K(H)}</td><td><button class="pacom-btn" data-expand-conn="${n(H.id)}" aria-expanded="${I?.id===H.id}">点位</button>${D(H)}</td></tr>${I?.id===H.id?`<tr class="pacom-table-detail-row"><td colspan="6">${L(H)}</td></tr>`:""}`).join("")}</tbody></table></div>`,ae=`<div class="dep-review-split"><div class="dep-connection-graph">${y.map(H=>{const oe=m.find(fe=>fe.id===H.gatewayId);return`<div class="dep-channel-path" data-channel="${n(H.id)}" data-state="${n(H.status)}"><span class="dep-graph-node ${oe?"":"is-unknown"}">${n(oe?.name??"网关映射待建立")}</span><i></i><button class="dep-graph-node" data-select-topo-conn="${n(H.id)}" aria-pressed="${I?.id===H.id}"><strong>${v(H)}</strong><small>${n(H.protocol.toUpperCase())} · ${n(H.endpoint)}</small>${K(H)}</button><i></i><span class="dep-graph-node ${H.pointMappings?.length?"":"is-unknown"}">${H.pointMappings?.length?`已映射 ${H.pointMappings.length} 个点位`:"点位映射待建立"}</span></div>`}).join("")}</div>${I?`<aside class="dep-review-detail"><button class="pacom-btn dep-close-detail" data-expand-conn="${n(I.id)}" aria-label="关闭通道详情">×</button><h3>${v(I)}</h3><p>${n(c(I))}</p><p>端点　${n(I.endpoint)}</p><p>最近心跳　${n(I.lastHeartbeatAt||"暂无记录")}</p>${L(I)}${D(I)}${a?"":"<p>只读权限，可查看通道和点位。</p>"}</aside>`:""}</div>`;return`${f}<div class="dep-summary-strip"><span>通道连通 <b>${p?`${l.filter(H=>H.status==="connected").length} / ${l.length}`:"未知"}</b></span><span>登记采集点 <b>${p?Z("collectedPoints"):"未知"}</b></span><span>登记计算点 <b>${p?Z("calculatedPoints"):"未知"}</b></span></div>
    ${S.length?`<div class="dep-issue-line">${S.length} 条连接需检查 <button class="pacom-btn" data-inspect-connection="${n(S[0].id)}">查看异常连接</button></div>`:""}
    <div class="dep-review-toolbar">${ys("接入视图","conn-view",[["list","清单"],["topology","拓扑"]],e.connViewMode)}<input class="pacom-input" type="search" data-conn-search placeholder="搜索通道或端点" aria-label="搜索通道或端点" value="${n(e.connSearch)}"><select class="pacom-select" data-conn-status-filter aria-label="通道状态">${["all","attention","connected","degraded","disconnected","pending"].map(H=>`<option value="${H}" ${e.connStatusFilter===H?"selected":""}>${H==="attention"?"异常（降级或断开）":ts[H]?.label??"全部状态"}</option>`).join("")}</select></div>
    ${y.length?e.connViewMode==="list"?ee:ae:`<div class="pacom-empty-state">${p?g?"已读取的结果中没有匹配通道":"当前范围没有匹配通道":"通道列表暂时不可用"}</div>`}`}function Sn(e){const t=e.viewScope;return vs(e.tree,t).flatMap(o=>e.sortedBuildingFloors(o.id).slice().reverse()).filter(o=>e.session.scope.allowedFloorIds.includes(o.id)&&(t.level!=="floor"||o.id===t.floorId))}function el(e){const t=e.viewScope;return t.level==="all-projects"?"全部授权项目":[e.tree.projects.find(a=>a.id===t.projectId)?.name,t.level!=="project"&&e.tree.buildings.find(a=>a.id===t.buildingId)?.name,t.level==="floor"&&e.tree.floors.find(a=>a.id===t.floorId)?.name].filter(Boolean).join(" / ")}function Qc(e){const{tree:t,caps:a}=e,o=e.canEdit&&!e.session.scope.allowedZoneIds?.length;if(t.projects.length===0)return rn(o,a.spatial,"clipboard-check");const s=Sn(e),l=M=>Va(t,M,e.viewScope.level==="all-projects"),i=e.buildingDeliveries.filter(M=>s.some(N=>N.id===M.floorId)),p=new Map(s.map(M=>[M.id,Kn(e,M.id)])),g=s.filter(M=>!p.get(M.id)?.deferred),f=s.length-g.length,c=g.filter(M=>!!M.plan).length,v=g.filter(M=>p.get(M.id)?.deviceLoadState==="loaded"),w=g.length-v.length,y=v.flatMap(M=>e.buildingDevicesByFloor.get(M.id)??[]),S=y.filter(M=>!!M.planPoint).length,I=y.filter(M=>M.connectivity==="online").length,m=y.filter(M=>M.physicalInstalled&&!!M.hardwareBinding).length,d=v.filter(M=>p.get(M.id)?.deviceCount),h=d.filter(M=>e.edgeSyncByFloor[M.id]?.lastSyncedAt&&!e.edgeSyncByFloor[M.id]?.dirty).length,L=d.filter(M=>!!p.get(M.id)?.fttRecord).length,D=v.filter(M=>!p.get(M.id)?.deviceCount),K=`${d.length} 层已有登记设备 · ${D.length} 层待登记`,Z=w?[v.length?`已读 ${v.length} 层中，${K}`:"设备登记状态待核实",`${w} 层读取失败/无权`].join(" · "):K,ee=new Map(s.map(M=>[M.id,or(e,M.id,p.get(M.id))])),ae=g.filter(M=>ee.get(M.id)?.curDelivery?.status==="delivered").length,H=g.filter(M=>ee.get(M.id)?.curDelivery?.status==="frozen").length,oe=g.filter(M=>p.get(M.id)?.readyForFormalFreeze&&!ee.get(M.id)?.curDelivery).length,fe=[];oe>0&&fe.push(`待冻结 ${oe} 层`),H>0&&fe.push(`待签收 ${H} 层`),ae>0&&fe.push(`已交付 ${ae} 层`);const Ce=e.acceptanceFilter,ve=Ce==="active"?d:Ce==="pending"?D:s,je=[["底图",c,g.length,"层"],["设备标记",S,y.length,"台"],["现场核验",m,y.length,"台"],["设备在线",I,y.length,"台"],["边缘同步",h,d.length,"层"],["全层自检",L,d.length,"层"],["签收交付",ae,g.length,"层"]],Oe=d.flatMap(M=>(e.buildingDevicesByFloor.get(M.id)??[]).flatMap(N=>{const z=N.planPoint?!N.hardwareBinding||!N.physicalInstalled?"待绑定或复核":N.connectivity!=="online"?"待恢复连接":"":"待标记";return z?[{floor:M,device:N,problem:z}]:[]})),me=d.find(M=>!ee.get(M.id)?.curDelivery)??d.find(M=>ee.get(M.id)?.curDelivery?.status==="frozen")??g[0],ke=()=>{if(!me)return"";const M=n(me.id),N=(Me,Xe)=>`<div class="dep-issue-line"><span>下一步 · ${n(l(me.id))}</span><button class="pacom-btn pacom-btn--primary" ${Xe}>${n(Me)}</button></div>`,z=p.get(me.id),G=ee.get(me.id)?.curDelivery;if(z.deviceLoadState!=="loaded")return z.deviceLoadState==="forbidden"?'<p class="pacom-row-sub">当前账号无权读取设备，请联系项目管理员。</p>':N("重新读取设备",'data-refresh-dep="1"');if(G?.status==="delivered")return"";if(G)return N("查看交付快照",`data-open-snapshot="${n(G.batch.id)}"`);if(!o)return"";if(!z.hasPlan||z.blockers.some(Me=>Me.includes("边界")||Me.includes("轮廓")))return N("查看楼层配置",`data-matrix-nav="project_config" data-matrix-floor="${M}"`);if(z.planAlert)return N("核对换图点位",`data-matrix-nav="device_marking" data-matrix-floor="${M}"`);const $e=Oe.find(Me=>Me.floor.id===me.id);return $e?N(`处理 ${$e.device.name}`,`data-matrix-nav="device_marking" data-matrix-floor="${M}" data-matrix-device="${n($e.device.id)}"`):z.deviceCount?z.syncDirty?N("检查边缘同步",`data-matrix-nav="device_network" data-matrix-floor="${M}"`):!z.fttRecord&&e.canDiagnose?N("执行全层自检",`data-floor-ftt="${M}"`):z.readyForFormalFreeze?N("冻结本层基线",`data-open-freeze-floor="${M}"`):"":N("登记设备",`data-matrix-nav="device_marking" data-matrix-floor="${M}"`)},P=e.batchFttResult&&s.some(M=>M.id===e.batchFttResult?.floorId)&&!e.planChangeAlerts[e.batchFttResult.floorId]&&!e.edgeSyncByFloor[e.batchFttResult.floorId]?.dirty&&(e.batchFttResult.failed>0||e.floorFttRecords[e.batchFttResult.floorId])?e.batchFttResult:null;return`
    <div class="dep-review-toolbar"><span class="dep-range-summary">${new Set(s.map(M=>M.buildingId)).size} 栋楼宇 · ${s.length} 个楼层</span>${ys("配置进度视图","progress-view",[["checks","配置进度"],["history","交付与签收"]],e.progressView)}</div>
    ${e.progressView==="checks"?`
    <div class="dep-progress-card"><h3>本期部署进度</h3><p class="pacom-row-sub">本期纳入 ${g.length} 层 · 暂缓 ${f} 层 · ${Z}</p>
    <div class="dep-progress-steps">${je.map(([M,N,z,G])=>{const $e=w>0&&M!=="底图",Me=$e?v.length&&z&&M!=="签收交付"?`已读 ${N} / ${z} ${G} · 部分楼层未读取`:"数据未读全":z?`${N} / ${z} ${G}`:"不适用";return`<div><span>${M}</span><strong>${Me}</strong>${z&&!$e?`<progress aria-label="${M}" value="${N}" max="${z}"></progress>`:""}</div>`}).join("")}</div>
    </div>
    ${e.viewScope.level==="floor"?ke():""}
    ${Oe.length?`<section class="dep-section-card"><h3>待处理设备 <span class="pacom-row-sub">${Oe.length} 台</span></h3>${Oe.map(({floor:M,device:N,problem:z})=>`<button class="dep-blocker-row" data-matrix-nav="device_marking" data-matrix-floor="${n(M.id)}" data-matrix-device="${n(N.id)}"><strong>${n(N.name)}</strong><span>${n(l(M.id))} · ${z}</span>${_e("chevron-right",14)}</button>`).join("")}</section>`:""}
    ${P?`<div class="pacom-banner ${P.failed===0?"pacom-banner--ok":"pacom-banner--critical"}">
            <div class="pacom-banner-text">
              <span class="pacom-banner-title">最近全层自检（${e.isDemoMode?"演示模拟回读":"FTT"} ｜ ${n(P.floorName)} ｜ ${P.ranAt}）</span>
              <span class="pacom-banner-sub">通过 ${P.passed}/${P.total} 台${P.failedNames.length?` ｜ 异常：${n(P.failedNames.join("、"))}`:e.isDemoMode?" ｜ 演示环境验证通过，允许正式冻结":" ｜ 已完成状态回读与安全复位"}</span>
            </div>
            <button type="button" class="pacom-drawer-close" data-dismiss-ftt="1" aria-label="关闭自检提示">${_e("x",14)}</button>
          </div>`:""}

    <section class="pacom-section">
      <div class="pacom-section-head">
        <div>
          <h2 class="pacom-section-title">楼层部署明细</h2>
          <span class="pacom-row-sub">${fe.length>0?`当前验收进展：${fe.join(" ｜ ")} ｜ `:""}选择楼层对应工序可继续配置。</span>
        </div>
        <div class="pacom-tabs" role="tablist" aria-label="验收楼层筛选">
          ${[["all","全部楼层",s.length],["active","已登记设备",d.length],["pending","待登记设备",D.length]].map(([M,N,z])=>{const G=M==="all"||!w?z:v.length?`已读 ${z}`:"待核实";return`<button type="button" class="pacom-tab" role="tab" aria-selected="${Ce===M}" id="dep-accept-tab-${M}" aria-controls="dep-accept-floor-panel" data-acc-filter="${M}">${N} ${G}</button>`}).join("")}
        </div>
      </div>

          <div class="pacom-table-card" role="tabpanel" id="dep-accept-floor-panel" aria-labelledby="dep-accept-tab-${Ce}">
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
                  ${ve.length===0?`<tr><td colspan="7"><div class="pacom-empty-state" style="padding:32px 16px;">${w&&Ce!=="all"?"<strong>已读范围内暂无匹配楼层</strong><span>切换至全部楼层可查看尚未核实的记录。</span>":"<strong>当前筛选无楼层</strong><span>可切换至全部楼层，或在项目配置中创建楼宇和楼层。</span>"}</div></td></tr>`:ve.map(M=>{const N=e.buildingDevicesByFloor.get(M.id)??[],z=t.zones.filter(q=>q.floorId===M.id),G=p.get(M.id),$e=N.some(q=>q.connectivity!=="online"&&!ln(q)),Me=$e?"device_list":"device_network",Xe=ee.get(M.id),ne=Xe.curDelivery,ce=e.buildingDeliveries.find(q=>q.floorId===M.id&&q.status!=="draft"),Je=Xe.label,qe=Xe.cls,F=a.deferredFloors&&!ne;return`
                              <tr style="${G.deferred?"opacity:0.65;":""}">
                                <td>
                                  <div class="dep-matrix-floor-head">
                                    <strong>${n(l(M.id))}</strong>
                                    <span class="pacom-row-sub">${M.areaSqm?`${M.areaSqm} m²`:"待补面积"}</span>
                                  </div>
                                  ${Xe.currentVersionTag?`<div class="pacom-row-sub dep-nowrap">${n(Xe.currentVersionTag)}</div>`:ce?`<div class="pacom-row-sub dep-nowrap">历史 ${n(ce.versionTag)}</div>`:""}
                                </td>
                                <td>
                                  <button type="button" class="dep-matrix-btn" data-matrix-nav="project_config" data-matrix-floor="${n(M.id)}">
                                    <span class="pacom-dot ${G.planAlert?"pacom-dot--warning":G.hasPlan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                    <span>${G.planAlert?"换图待核对":G.hasPlan?`已传图 ｜ ${z.length} 区`:"待传底图"}</span>
                                  </button>
                                </td>
                                <td>
                                  ${G.deviceLoadState!=="loaded"?`<span class="pacom-row-sub" style="color:var(--pacom-status-critical);">${G.deviceLoadState==="forbidden"?"无权查看":"读取失败"}</span>`:`<button type="button" class="dep-matrix-btn" data-matrix-nav="device_marking" data-matrix-floor="${n(M.id)}">
                                        <span class="pacom-dot ${N.length>0&&G.placedCount===N.length&&!G.planAlert?"pacom-dot--online":N.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${N.length>0?`${G.placedCount}/${N.length}`:o?"登记设备":"暂无设备"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  ${G.deviceLoadState!=="loaded"?'<span class="pacom-row-sub">—</span>':`<button type="button" class="dep-matrix-btn" ${N.length?"":"disabled"} data-matrix-nav="${Me}" data-matrix-floor="${n(M.id)}" ${$e?'data-matrix-offline="1"':""}>
                                        <span class="pacom-dot ${N.length>0&&G.onlineCount===N.length?"pacom-dot--online":N.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${N.length>0?`${G.onlineCount}/${N.length}`:"—"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  ${G.deviceLoadState!=="loaded"?'<span class="pacom-row-sub">—</span>':`<button type="button" class="dep-matrix-btn" ${N.length?"":"disabled"} data-matrix-nav="device_list" data-matrix-floor="${n(M.id)}">
                                        <span class="pacom-dot ${N.length>0&&G.boundVerifiedCount===N.length?"pacom-dot--online":N.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${N.length>0?`${G.boundVerifiedCount}/${N.length}`:"—"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  <span class="pacom-badge ${qe}" title="${n(G.blockers.join("；"))}">${Je}</span>
                                </td>
                                <td>
                                  <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                    ${F?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-toggle-defer-floor="${n(M.id)}" data-defer-next="${G.deferred?"0":"1"}" ${o?"":'disabled title="当前角色为只读权限"'}>${G.deferred?"恢复纳入":"暂缓本期"}</button>`:""}
                                    ${!G.deferred&&N.length>0?`
                                        <button type="button" class="pacom-btn pacom-btn--sm" data-floor-ftt="${n(M.id)}" ${!o||!e.canDiagnose||G.blockers.some(q=>!q.includes("FTT"))?`disabled title="${n(G.blockers.filter(q=>!q.includes("FTT")).join("、")||"当前无法执行自检")}"`:""}>自检</button>
                                        ${ne?.status==="delivered"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${n(ne.batch.id)}">查看交付</button>`:ne?.status==="frozen"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${n(ne.batch.id)}">${nn(e,ne.batch).canSignOff&&a.signOffDelivery?"去签收":"查看快照"}</button>`:`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-freeze-floor="${n(M.id)}" ${o?"":'disabled title="当前角色为只读权限"'}>${G.readyForFormalFreeze?"冻结":"留档"}</button>`}`:""}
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
          ${In("冻结、留档与签收说明","存在待补项时仅可保存「阶段留档」；本期楼层完成底图、点位、绑定、连通、同步及逐台自检后可生成「已冻结」正式基线；正式基线可查看逐设备不可变快照并由接收方执行「签收交付（已交付）」。")}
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
              ${i.length===0?'<tr><td colspan="6"><div class="pacom-empty-state" style="padding:28px 16px;"><strong>当前范围暂无交付冻结或阶段留档记录</strong><span>完成设备核验与全层自检后，可从配置进度冻结当前楼层。</span></div></td></tr>':i.map(M=>{const N=l(M.floorId),z=nn(e,M),G=e.deliverySnapshotMetaMap[M.id];return`
                          <tr style="${z.superseded?"opacity:0.72;":""}">
                            <td>
                              <div style="font-weight:450;">${n(M.versionTag)}</div>

                            </td>
                            <td>${n(N)}</td>
                            <td><strong>${M.verifiedCount}</strong> / ${M.deviceCount} 台</td>
                            <td>
                              <div>${n(M.frozenBy)}${z.isRejected&&G?.rejectedBy?` → ${n(G.rejectedBy)}退回`:""}</div>
                              <div class="pacom-row-sub">${n(M.note??"—")}</div>
                            </td>
                            <td><span class="pacom-badge ${z.badgeCls}">${z.badgeLabel}</span><div class="pacom-row-sub">${z.actionLabel} · ${n(z.validityLabel)}</div>${M.status==="frozen"&&(z.missingEvidence||z.superseded)?"<strong>历史冻结 · 当前不可签收</strong>":""}</td>
                            <td>
                              <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                ${z.canSignOff&&a.signOffDelivery?`<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" data-open-snapshot="${n(M.id)}">去签收</button>`:`<button type="button" class="pacom-btn pacom-btn--sm" data-open-snapshot="${n(M.id)}">${M.status==="delivered"?"查看交付":"查看快照"}</button>`}
                              </div>
                            </td>
                          </tr>`}).join("")}
            </tbody>
          </table>
        </div>
      </div>
    </section>`}
  `}function tl(e,t){if(!(t instanceof HTMLElement)||!e.contains(t))return;const a=[...t.attributes].find(s=>s.name==="name"||s.name.startsWith("data-"))??[...t.attributes].find(s=>["id","aria-label","type"].includes(s.name));if(!a)return;const o=`${t.localName}[${CSS.escape(a.name)}="${CSS.escape(a.value)}"]`;return{selector:o,index:[...e.querySelectorAll(o)].indexOf(t)}}function Bs(e,t){const a=t&&e.querySelectorAll(t.selector)[t.index];return!a||a.matches(":disabled")||!a.getClientRects().length?!1:(a.focus({preventScroll:!0}),a===document.activeElement)}function ed(e){const t=new Map,a=()=>[...e.querySelectorAll("dialog[data-modal-scrim], dialog[data-lightbox-scrim]")],o=s=>s?.getAttribute("aria-label")??"";return function(){const l=a().filter(y=>y.open),i=l.at(-1),p=document.activeElement,g=tl(i??e,p),f=p?.closest('[role="tab"]')?.closest('[role="tablist"]')?.getAttribute("aria-label"),c=p?.closest("[popover]")?.id,v=c?e.querySelector(`[popovertarget="${CSS.escape(c)}"]`):p?.closest('[role="menu"]')?.closest(".dep-l2-more-wrap")?.querySelector("[data-toggle-l2-more]"),w=tl(e,v??null);return function(){if(!e.isConnected)return;const S=a(),I=S.at(-1),m=i&&!S.some(h=>o(h)===o(i)),d=m?t.get(o(i)):void 0;for(const h of l)S.some(L=>o(L)===o(h))||t.delete(o(h));I&&!l.some(h=>o(h)===o(I))&&t.set(o(I),w??g);for(const h of S)l.some(L=>o(L)===o(h))&&h.setAttribute("data-redrawn",""),h.showModal();if(I){if(m&&Bs(I,d)||o(I)===o(i)&&Bs(I,g))return;(I.querySelector('[autofocus], input:not(:disabled):not([type="hidden"]):not([type="file"]):not([type="checkbox"]):not([type="radio"]), select:not(:disabled), textarea:not(:disabled)')??I.querySelector("button:not(:disabled)"))?.focus({preventScroll:!0})}else m?Bs(e,d)||(e.querySelector("[data-open-new-proj]:not(:disabled)")??e.querySelector("[data-project-config-heading]")??e.querySelector('.pacom-unified-item[aria-current="true"]'))?.focus({preventScroll:!0}):f&&e.querySelector(`[role="tablist"][aria-label="${CSS.escape(f)}"]`)?.querySelector('[role="tab"][aria-selected="true"]')?.focus({preventScroll:!0})}}}function td(e,t){const a=[...t.querySelectorAll("dialog:modal")].at(-1);if(!a||e.key!=="Tab")return;const o=[...a.querySelectorAll("button, input, select, textarea, a[href], summary, [tabindex]")].filter(i=>i.tabIndex>=0&&!i.matches(":disabled")&&i.getClientRects().length&&getComputedStyle(i).visibility==="visible"),s=o[0],l=o.at(-1);(!a.contains(document.activeElement)||document.activeElement===(e.shiftKey?s:l))&&(e.preventDefault(),(e.shiftKey?l:s)?.focus())}function Gn(e,t){return e==="roof"?{kind:e,level:Qt.roofLevel,name:"RF"}:e==="below"?{kind:e,level:-t,name:`B${t}`}:{kind:e,level:t,name:`${t}F`}}function al(e){if(e==="RF")return Gn("roof",Qt.roofLevel);const t=/^(\d+)F$/.exec(e),a=/^B(\d+)$/.exec(e),o=t??a;if(!o)return null;const s=Number(o[1]),l=t?"above":"below";return!Number.isSafeInteger(s)||s<1||s>Qt[l]?null:Gn(l,s)}function ms(e){if(e.floorMode!=="whole"&&e.floorMode!=="selected")return{ok:!1,field:"floorMode",error:"请选择整栋或指定楼层。"};const t=[];if(e.floorMode==="whole"){const a=e.above.trim(),o=e.below.trim();if(!/^\d+$/.test(a)||Number(a)>Qt.above)return{ok:!1,field:"above",error:`地上层数请填写 0–${Qt.above} 的整数；仅管理地下楼层时填 0。`};if(o&&(!/^\d+$/.test(o)||Number(o)>Qt.below))return{ok:!1,field:"below",error:`地下层数请填写 0–${Qt.below} 的整数，未填写表示无地下楼层。`};for(let s=1;s<=Number(a);s+=1)t.push(Gn("above",s));for(let s=1;s<=Number(o);s+=1)t.push(Gn("below",s));if(e.hasRoof&&t.push(Gn("roof",Qt.roofLevel)),!t.length)return{ok:!1,field:"above",error:"请至少设置一个地上、地下或屋顶楼层。"}}else{const a=e.selectedFloors.normalize("NFKC").trim().toUpperCase();if(!a)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"};if(a.length>4096)return{ok:!1,field:"selectedFloors",error:"楼层输入过长，请缩短后重试。"};const s=a.replace(/\s*[-~～—–至]\s*/g,"-").split(/[\s,，、;；]+/).filter(Boolean);if(s.length>Qt.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${Qt.total} 个楼层。`};const l=new Set;for(const i of s){const p=i.split("-"),g=al(p[0]??""),f=p.length===2?al(p[1]??""):null;if(!g||p.length>2||p.length===2&&(!f||g.kind!==f.kind||g.kind==="roof"))return{ok:!1,field:"selectedFloors",error:`“${i}”不是有效楼层。支持 1F–${Qt.above}F、B1–B${Qt.below}、RF；范围请使用同类楼层，如 7F-9F。`};const c=[];if(f){const v=Math.min(Math.abs(g.level),Math.abs(f.level)),w=Math.max(Math.abs(g.level),Math.abs(f.level));for(let y=v;y<=w;y+=1)c.push(Gn(g.kind,y))}else c.push(g);for(const v of c){if(l.has(v.name))return{ok:!1,field:"selectedFloors",error:`楼层 ${v.name} 重复，请删除重复项或重叠范围。`};l.add(v.name),t.push(v)}if(t.length>Qt.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${Qt.total} 个楼层。`}}if(!t.length)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"}}return t.sort((a,o)=>a.level-o.level),{ok:!0,floors:t,aboveFloors:Math.max(0,...t.filter(a=>a.kind==="above").map(a=>a.level)),belowFloors:Math.max(0,...t.filter(a=>a.kind==="below").map(a=>-a.level)),hasRoof:t.some(a=>a.kind==="roof")}}function Ya(e){return e?`<div class="dep-modal-error" role="alert">${n(e)}</div>`:""}function nl(e,t){const a=e==="proj"?"项目":"楼宇";return`<section class="dep-object-danger" aria-label="危险操作">
    <div><strong class="dep-field-label">危险操作</strong><p id="dep-delete-reason-${e}" class="pacom-row-sub" data-delete-reason role="status" tabindex="-1"></p></div>
    <div><button type="button" class="pacom-btn" data-retry-object-inventory hidden>重新核查</button>
    <button type="button" class="pacom-btn pacom-btn--danger" data-delete-${e}="${n(t)}" aria-describedby="dep-delete-reason-${e}" disabled>删除${a}</button></div>
  </section>`}function cr(e){if(!e.floorMode)return'<span class="pacom-row-sub">选择管理范围后，预览将创建的楼层。</span>';const t=ms(e);return t.ok?`<span class="dep-field-label">将创建 ${t.floors.length} 个楼层</span>
    <div class="pacom-row-sub" style="overflow-wrap:anywhere; max-height:112px; overflow-y:auto;">${n(t.floors.map(a=>a.name).join("、"))}</div>`:`<span class="pacom-row-sub">${n(t.error)}</span>`}const ol=new WeakSet;function ad(e){if(!e.matches("[data-create-bld]")||ol.has(e))return;ol.add(e);const t=s=>e.querySelector(`[name="${s}"]`)?.value??"",a=()=>{const s=e.querySelector('[name="bFloorMode"]:checked')?.value,l=s==="whole"||s==="selected"?s:"",i=e.dataset.floorPlanReadonly==="true",p={floorMode:l,above:t("bAbove"),below:t("bBelow"),hasRoof:e.querySelector('[name="bRoof"]')?.checked??!1,selectedFloors:t("bSelectedFloors")};e.querySelectorAll("[data-project-floor-panel]").forEach(v=>{const w=v.dataset.projectFloorPanel===l;v.hidden=!w,v.querySelectorAll("input").forEach(y=>{y.disabled=i||!w,y.required=w&&(y.name==="bAbove"||y.name==="bSelectedFloors"),y.removeAttribute("aria-invalid")})});const g=ms(p);if(!g.ok&&l){const v={floorMode:"bFloorMode",above:"bAbove",below:"bBelow",selectedFloors:"bSelectedFloors"}[g.field];e.querySelector(`[name="${v}"]`)?.setAttribute("aria-invalid","true")}const f=e.querySelector("[data-project-floor-preview]"),c=cr(p);f&&f.innerHTML!==c&&(f.innerHTML=c)},o=s=>{s.target instanceof HTMLInputElement&&s.target.matches("[data-project-floor-input]")&&a()};e.addEventListener("input",o),e.addEventListener("change",o),a()}function nd(e){const{tree:t,canEdit:a,caps:o}=e,s=[];let l="";const i=t.projects.find(f=>f.id===e.activeProjectId)??t.projects[0]??null,p=t.buildings.find(f=>f.id===e.activeBuildingId)??(i?t.buildings.find(f=>f.projectId===i.id):null)??null;if(e.showNewProjectModal&&e.registration&&s.push(Xi(e.registration,e.organizationName??e.session.orgName??"")),e.showEditProjectModal&&e.registration&&i&&s.push(Xi(e.registration,e.organizationName??e.session.orgName??"",{project:i,profileOnly:!e.session.scope.canEditDeployment&&e.session.scope.projectProfileWriteIds?.includes(i.id),deleteSection:e.session.scope.canEditDeployment?nl("proj",i.id):"",error:e.modalError})),e.showNewBuildingModal&&i){const f=e.bldFormDraft,c={floorMode:f?.floorMode??"",above:f?.above??"",below:f?.below??"",hasRoof:f?.hasRoof??!1,selectedFloors:f?.selectedFloors??""},v=a&&o.createBuilding,w=v?"":"disabled",y=v&&c.floorMode==="whole"?"":"disabled",S=v&&c.floorMode==="selected"?"":"disabled";s.push(`
      <dialog class="dep-modal-scrim reg-dialog" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="创建楼宇">
        <form class="dep-modal-card dep-object-form reg-form dep-building-form" data-create-bld="${n(i.id)}" data-floor-plan-readonly="${!v}">
          <div class="dep-modal-head">
            <div><h3 class="dep-modal-title">创建楼宇</h3><p class="reg-org">所属项目　${n(i.name)}</p></div>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${_e("x",16)}</button>
          </div>
          <div class="dep-modal-body"><div class="reg-fields">
            <div class="dep-modal-error" data-object-error role="alert">${n(e.modalError)}</div>
            <div>
              <label class="dep-field"><span class="dep-field-label">楼宇名称</span><input class="pacom-input" name="bName" value="${n(f?.name??"")}" required ${w} /></label>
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
                <label class="dep-field"><span class="dep-field-label">地上层数</span><input class="pacom-input" name="bAbove" type="number" min="0" max="${Qt.above}" step="1" placeholder="填写实际层数" value="${n(c.above)}" data-project-floor-input="1" aria-describedby="new-building-floor-preview" ${c.floorMode==="whole"?"required":""} ${y} /></label>
                <label class="dep-field"><span class="dep-field-label">地下层数</span><input class="pacom-input" name="bBelow" type="number" min="0" max="${Qt.below}" step="1" placeholder="留空表示无地下楼层" value="${n(c.below)}" data-project-floor-input="1" aria-describedby="new-building-floor-preview" ${y} /></label>
              </div>
              <label style="display:inline-flex; align-items:center; gap:8px; margin-top:12px; font-size:14px; cursor:pointer;"><input type="checkbox" name="bRoof" data-project-floor-input="1" ${c.hasRoof?"checked":""} ${y} />包含屋顶层（RF）</label>
            </div>
            <div data-project-floor-panel="selected" ${c.floorMode==="selected"?"":"hidden"}>
              <label class="dep-field"><span class="dep-field-label">管理楼层</span><input class="pacom-input" name="bSelectedFloors" value="${n(c.selectedFloors)}" placeholder="如：7F、9F 或 B1、7F-9F、RF" maxlength="4096" data-project-floor-input="1" aria-describedby="new-building-floor-format new-building-floor-preview" ${c.floorMode==="selected"?"required":""} ${S} /></label>
              <span id="new-building-floor-format" class="pacom-row-sub">多个楼层用顿号或逗号分隔，连续楼层可写为 7F-9F。只管理半层时，建档后在楼层图上圈定边界。</span>
            </div>
            <div id="new-building-floor-preview" data-project-floor-preview="1" role="status" aria-live="polite" aria-atomic="true" style="display:grid; gap:4px;">${cr(c)}</div>
<label class="dep-field"><span class="dep-field-label">总建筑面积（m²）</span><input class="pacom-input" name="bArea" type="number" min="0.1" step="0.1" placeholder="填写实际建筑面积" value="${n(f?.area??"")}" ${w} /></label>
            <label class="dep-field"><span class="dep-field-label">地上标准层面积（m²）</span><input class="pacom-input" name="bStdFloorArea" type="number" min="0.1" step="0.1" placeholder="仅预填本次创建的地上楼层" value="${n(f?.stdFloorArea??"")}" ${w} /></label>
            ${Js("building","newBldImg",f?.imageUrl,void 0,v,!!f?.imageUrl)}
          </div></div>
          <div class="dep-modal-foot">
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn reg-primary" data-project-floor-submit="1" disabled>创建楼宇</button>
            </div>
          </div>
        </form>
      </dialog>`)}const g=e.editingBuildingId?t.buildings.find(f=>f.id===e.editingBuildingId)??null:null;if(g){const f=e.bldFormDraft,c=e.sortedBuildingFloors(g.id),v=g.managedFloorMode==="selected",w=e.hasFullSpatialInventory&&g.managedFloorMode==="whole"?hs(g,c):[];s.push(`
      <dialog class="dep-modal-scrim reg-dialog" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="编辑楼宇">
        <form class="dep-modal-card dep-object-form reg-form dep-building-form" data-save-building="${n(g.id)}">
          <div class="dep-modal-head">
            <div><h3 class="dep-modal-title">编辑楼宇</h3><p class="reg-org">所属项目　${n(t.projects.find(y=>y.id===g.projectId)?.name??"")}</p></div>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${_e("x",16)}</button>
          </div>
          <div class="dep-modal-body"><div class="reg-fields">
            <div class="dep-modal-error" data-object-error role="alert">${n(e.modalError)}</div>
            <div>
              <label class="dep-field"><span class="dep-field-label">楼宇名称</span><input class="pacom-input" name="bName" value="${n(f?.name??g.name)}" required ${a?"":"disabled"} /></label>
            </div>
            <div><span class="reg-label">管理范围</span><span class="pacom-row-sub">${v?"指定楼层":g.managedFloorMode==="whole"?"整栋":"管理范围待确认"} · ${v?n(c.map(y=>y.name).join("、")||"尚无已建楼层"):`地上 ${g.aboveFloors} 层 · 地下 ${g.belowFloors} 层${g.hasRoof?" · 含 RF":""}`}</span></div>
            <div class="dep-param-grid">
              ${v?"":`
                <label class="dep-field"><span class="dep-field-label">规划地上层数</span><input class="pacom-input" name="bAbove" type="number" min="0" max="${Qt.above}" value="${n(f?.above??g.aboveFloors)}" ${a?"":"disabled"} /></label>
                <label class="dep-field"><span class="dep-field-label">规划地下层数</span><input class="pacom-input" name="bBelow" type="number" min="0" max="${Qt.below}" value="${n(f?.below??g.belowFloors)}" ${a?"":"disabled"} /></label>
              `}
            </div>
            <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap;">
              ${v?'<span class="pacom-row-sub">指定楼层由本栋楼层清单维护。</span>':`<label style="display:inline-flex; align-items:center; gap:8px; font-size:14px; cursor:pointer;"><input type="checkbox" name="bRoof" ${f?.hasRoof??g.hasRoof?"checked":""} ${a?"":"disabled"} />含屋面层 (RF)</label>`}
              ${w.length>0?`<span class="pacom-row-sub">已建 ${c.length} 个楼层，待补齐 ${w.length} 层。</span>`:`<span class="pacom-row-sub">${e.hasFullSpatialInventory?"已建":"可见"} ${c.length} 个楼层</span>`}
            </div>
            <p class="reg-error" data-plan-impact role="status" hidden></p>
            <label class="dep-field"><span class="dep-field-label">总建筑面积（m²）</span><input class="pacom-input" name="bArea" type="number" min="0" step="any" value="${n(f?.area??g.areaSqm??"")}" ${a?"":"disabled"} /></label>
            ${Js("building","bldImgUpload",f?.imageUrl??g.imageUrl,void 0,a&&o.spatial,!!f?.imageUrl&&f.imageUrl!==g.imageUrl)}
            ${nl("building",g.id)}
          </div></div>
          <div class="dep-modal-foot">
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn reg-primary" disabled>保存更改</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(e.showNewFloorModal&&p){const f=e.floorFormDraft;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新增楼层">
        <form class="dep-modal-card dep-modal-card--sm" data-create-floor="${n(p.id)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新增楼层（${n(p.name)}）</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${_e("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Ya(e.modalError)}
            <div class="dep-param-grid">
              <label class="dep-field"><span class="dep-field-label">楼层名称</span><input class="pacom-input" name="fName" placeholder="如：23F / B1 / RF" value="${n(f?.name??"")}" required /></label>
              <label class="dep-field"><span class="dep-field-label">建筑面积 (m²)</span><input class="pacom-input" name="fArea" type="number" step="0.1" placeholder="选填" value="${n(f?.area??"")}" /></label>
            </div>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!a||!o.spatial?"disabled":""}>确认新增</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(e.showBatchModal&&p){const f=e.sortedBuildingFloors(p.id),{counts:c,duplicates:v,missing:w,ready:y}=Tl(e.pendingBatchUploads,f),S=c.size,I=v.size>0,m=Array.from(c.keys()).filter(d=>!!f.find(h=>h.id===d)?.plan).length;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="批量导入平面底图">
        <div class="dep-modal-card dep-modal-card--wide">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">批量导入楼层图</h3><span class="pacom-row-sub">${n(e.tree.projects.find(d=>d.id===p.projectId)?.name??"")} / ${n(p.name)}</span>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${_e("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Ya(e.modalError)}
            <div class="dep-upload-drop" data-batch-dropzone="${n(p.id)}" style="padding:22px; flex-direction:column; align-items:center; text-align:center; gap:8px; ${e.batchDropActive?"border-color:var(--pacom-accent-solid); background:var(--pacom-accent-soft);":""}">
              <strong style="font-size:14px; font-weight:450;">拖拽多张平面图到此区域，或点击选择文件</strong>
              <span class="pacom-row-sub">自动识别 01F、02F平面、首层、屋面、RF、地下室B1 等中英文文件名，支持手动调整目标楼层</span>
              <label class="pacom-btn" style="cursor:${!a||!o.spatial?"not-allowed":"pointer"}; margin-top:4px; opacity:${!a||!o.spatial?"0.45":"1"};">
                <span>选择多张图片</span>
                <input type="file" name="batchFloorPlans" accept="image/*" multiple data-batch-upload-floors="${n(p.id)}" class="dep-file-input" aria-label="选择多张楼层图" ${e.batchBusy||!a||!o.spatial?"disabled":""} />
              </label>
            </div>
            ${I?`<div class="pacom-banner pacom-banner--critical" style="padding:10px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">检测到 ${v.size} 个目标楼层被多张文件重复匹配</span>
                       <span class="pacom-banner-sub">每个楼层仅允许导入 1 张底图，请移除重复项或指定其他楼层后再导入。</span>
                     </div>
                   </div>`:m>0?`<div class="pacom-banner" style="padding:10px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">其中 ${m} 个目标楼层已有底图，导入后将升级底图版本</span>
                         <span class="pacom-banner-sub">已关联设备的楼层将保留硬件绑定并标记「换图待核对」。</span>
                       </div>
                     </div>`:""}
            ${e.pendingBatchUploads.length>0?`<div style="display:flex; flex-direction:column; gap:8px;">
                    <div class="pacom-row-sub" role="status">已匹配 ${S} 层 · 待选 ${w} 张 · 重复 ${v.size} 层</div>
                    <div style="display:grid; grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:8px;">
                      ${e.pendingBatchUploads.map(d=>{const h=!!(d.matchedFloorId&&v.has(d.matchedFloorId)),L=d.matchedFloorId?!!f.find(D=>D.id===d.matchedFloorId)?.plan:!1;return`
                          <div class="pacom-receipt-item" style="padding:8px 10px; gap:8px; ${h?"box-shadow:inset 0 0 0 1px var(--pacom-status-critical);":""}">
                            <div style="min-width:0; flex:1;">
                              <div style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:14px;" title="${n(d.file.name)}">${n(d.file.name)}</div>
                              ${h?'<span class="pacom-row-sub" style="color:var(--pacom-status-critical);">目标层重复，请改选或移除</span>':L?'<span class="pacom-row-sub">将覆盖已有底图</span>':d.matchedFloorId?"新底图":"待选目标楼层"}
                            </div>
                            <select class="pacom-select" name="overrideFloor_${n(d.id)}" style="width:104px; flex:none;" ${e.batchBusy?"disabled":""} data-batch-override-floor="${n(d.id)}" aria-label="指定目标楼层">
                              <option value="">未分配</option>
                              ${f.map(D=>`<option value="${n(D.id)}" ${d.matchedFloorId===D.id?"selected":""}>${n(D.name)}</option>`).join("")}
                            </select>
                            <button type="button" class="pacom-btn pacom-btn--ghost" data-remove-batch-file="${n(d.id)}" ${e.batchBusy?"disabled":""}>移除</button>
                            ${d.error?`<span role="alert">${n(d.error)}</span>`:""}
                          </div>`}).join("")}
                    </div>
                  </div>`:""}
          </div>
          <div class="dep-modal-foot">
            <span aria-live="polite">${e.batchBusy?"正在导入…":e.batchCompleted.map(n).join("、")}</span><button type="button" class="pacom-btn pacom-btn--ghost" data-cancel-batch-upload="1" ${e.batchBusy||e.pendingBatchUploads.length===0?"disabled":""}>清空已选</button>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="button" class="pacom-btn pacom-btn--primary" data-confirm-batch-upload="1" ${!y||e.batchBusy||!a||!o.spatial?"disabled":""}>确认导入（${S} 层）</button>
            </div>
          </div>
        </div>
      </dialog>`)}if(e.copyZoneSourceFloorId&&p){const f=t.floors.find(v=>v.id===e.copyZoneSourceFloorId),c=e.sortedBuildingFloors(p.id).filter(v=>v.id!==e.copyZoneSourceFloorId);f&&c.length>0&&s.push(`
        <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="复用功能区至其他楼层">
          <div class="dep-modal-card">
            <div class="dep-modal-head">
              <h3 class="dep-modal-title">复用 ${n(f.name)} 功能区至其他楼层</h3>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${_e("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${Ya(e.modalError)}
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                <span class="pacom-row-sub">复用名称和类型，目标层需单独绘制轮廓。已选 ${e.copyTargetFloorIds.size} 层。</span>
                <div style="display:flex; gap:6px;">
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="empty">空白地上层</button>
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="above">全部地上层</button>
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="clear">清空</button>
                </div>
              </div>
              <div style="display:flex; flex-wrap:wrap; gap:8px;">
                ${c.map(v=>{const w=e.copyTargetFloorIds.has(v.id),y=t.zones.filter(S=>S.floorId===v.id).length;return`
                      <label class="pacom-btn pacom-btn--sm" style="cursor:pointer; ${w?"box-shadow:0 0 0 1.5px var(--pacom-accent-solid);":""}">
                        <input type="checkbox" name="copyFloor_${n(v.id)}" data-copy-target-floor="${n(v.id)}" ${w?"checked":""} style="margin:0;" />
                        <span>${n(v.name)}${y>0?` (${y}区)`:""}</span>
                      </label>`}).join("")}
              </div>
            </div>
            <div class="dep-modal-foot">
              <span></span>
              <div style="display:flex; gap:8px;">
                <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
                <button type="button" class="pacom-btn pacom-btn--primary" data-confirm-copy-zones="${n(f.id)}" ${e.copyTargetFloorIds.size===0||!a||!o.spatial?"disabled":""}>确认复制（${e.copyTargetFloorIds.size} 层）</button>
              </div>
            </div>
          </div>
        </dialog>`)}if(e.showNewDevModal){const f=t.zones.filter(c=>c.floorId===e.activeFloorId);s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新增设备">
        <form class="dep-modal-card" data-create-dev="1">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新增设备</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${_e("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Ya(e.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">设备名称</span>
              <input class="pacom-input" name="devName" placeholder="如：703 会议室三控面板" required />
            </label>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">设备类型</span>
                <select class="pacom-select" name="devPreset">${ai.map(c=>`<option value="${c.key}">${c.label}</option>`).join("")}</select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">所属功能区</span>
                <select class="pacom-select" name="devZone">
                  <option value="">暂不分配</option>
                  ${f.map(c=>`<option value="${n(c.id)}">${n(c.name)}</option>`).join("")}
                </select>
              </label>
            </div>
            <span class="pacom-row-sub">新增设备初始为「待入网 ｜ 未标记」状态，创建后将引导点图落点并完成硬件绑定。</span>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!a||!o.createDevice?"disabled":""}>确认新增</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(e.groupModal){const f=e.groupModal.mode==="edit"&&e.groupModal.groupId?e.groups.find(h=>h.id===e.groupModal.groupId)??null:null,c=e.groupModal.track,v=oi[c],w=v.includes(e.groupModal.draftType)?e.groupModal.draftType:v[0],y=new Set(e.groupModal.draftMemberIds),S=c==="mesh_auto"?e.floorDevices.filter(h=>h.category==="gateway"):[],I=new Set(S.map(h=>h.id));c==="mesh_auto"&&I.forEach(h=>y.add(h));const m=c==="mesh_auto"?e.floorDevices.filter(h=>ln(h)&&h.category!=="gateway"):e.floorDevices,d=c==="mesh_auto"&&w.includes("灯")&&!m.some(h=>h.category==="lighting"&&y.has(h.id));s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${f?"编辑设备分组":"新建设备分组"}">
        <form class="dep-modal-card" data-save-group="${n(f?.id??"")}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${f?"编辑设备分组":"新建设备分组"}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${_e("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Ya(e.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">分组名称</span>
              <input class="pacom-input" name="gName" data-group-draft-name="1" placeholder="如：7F 西侧办公区联动组" value="${n(e.groupModal.draftName)}" required />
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
                  ${v.map(h=>`<option value="${h}" ${w===h?"selected":""}>${h}</option>`).join("")}
                </select>
              </label>
            </div>
            ${c==="mesh_auto"?`<div class="pacom-receipt-item" style="padding:8px 12px;">
                     <span style="font-size:13px;">
                       <strong>基础设施网关</strong>
                       <span class="pacom-row-sub"> ｜ ${S.length>0?n(S.map(h=>h.name).join("、")):"本层暂未登记边缘网关"}</span>
                     </span>
                     <span class="pacom-badge pacom-badge--accent">自动同步</span>
                     ${S.map(h=>`<input type="hidden" name="gMemberIds" value="${n(h.id)}" />`).join("")}
                   </div>`:""}
            ${d?`<div class="pacom-banner" style="padding:9px 12px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title" style="font-size:13px;">当前未勾选照明执行设备（驱动器 / 开关面板）</span>
                       <span class="pacom-banner-sub">灯光联动组至少需勾选 1 台照明执行端才可创建；可点击下方「一键勾选本层照明与传感」。</span>
                     </div>
                   </div>`:""}
            <div class="dep-field">
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                <span class="dep-field-label">
                  <span>选择末端成员（可选 ${m.length} 台）</span>
                  ${In("分组成员规则","端侧蓝牙 Mesh 自治组会自动将边缘网关纳入同步基础设施，此处只需勾选末端传感与执行设备；云端业务分组可自由混选本层所有设备。")}
                </span>
                ${c==="mesh_auto"&&m.some(h=>h.category==="lighting"||h.category==="sensor")?'<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-group-select-ls="1">一键勾选本层照明与传感</button>':""}
              </div>
              <div class="dep-check-list">
                ${m.length===0?'<div class="pacom-row-sub" style="padding:12px; text-align:center;">本层暂无可选末端设备，请先在「设备标记」或「设备列表」中新增设备。</div>':m.map(h=>{const L=y.has(h.id);return`
                            <label class="dep-check-item">
                              <span style="display:inline-flex; align-items:center; gap:8px; min-width:0;">
                                <input type="checkbox" name="gMemberIds" data-group-draft-member="1" value="${n(h.id)}" ${L?"checked":""} />
                                <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${n(h.name)}</span>
                              </span>
                              <span class="pacom-badge pacom-badge--neutral">${wo[h.category]}</span>
                            </label>`}).join("")}
              </div>
            </div>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!a||!o.deviceGroups?"disabled":""}>${f?"保存分组":"创建分组"}</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(e.connModal){const f=e.connModal.mode==="edit"&&e.connModal.connectionId?e.connections.find(d=>d.id===e.connModal.connectionId)??null:null,c=e.connFormDraft,v=f?.projectId??c?.projectId??"",w=t.buildings.filter(d=>d.projectId===v),y=c?.buildingId??f?.buildingId??"",S=y?e.sortedBuildingFloors(y):[],I=c?.floorId??f?.floorId??"",m=c?.protocol??f?.protocol??"bacnet_ip";s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${f?"编辑接入通道":"新增接入通道"}">
        <form class="dep-modal-card" data-save-conn="${n(f?.id??"")}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${f?"编辑接入通道":"新增子系统接入通道"}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${_e("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Ya(e.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">所属项目</span>
              ${f||e.viewScope.level!=="all-projects"?`<strong>${n(t.projects.find(d=>d.id===v)?.name??"")}</strong>`:`<select class="pacom-select" name="cProject" data-conn-project required><option value="">选择项目</option>${t.projects.map(d=>`<option value="${n(d.id)}" ${d.id===v?"selected":""}>${n(d.name)}</option>`).join("")}</select>`}
            </label>
            <label class="dep-field">
              <span class="dep-field-label">通道名称</span>
              <input class="pacom-input" name="cName" placeholder="如：E栋 8F 中央空调网关" value="${n(c?.name??f?.name??"")}" required />
            </label>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">服务楼宇</span>
                <select class="pacom-select" name="cBuilding" data-conn-bld-select="1">
                  <option value="">全项目通用</option>
                  ${w.map(d=>`<option value="${n(d.id)}" ${y===d.id?"selected":""}>${n(d.name)}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">服务楼层</span>
                <select class="pacom-select" name="cFloor" ${y?"":"disabled"}>
                  <option value="">${y?"整栋 / 不限楼层":"全项目不限楼层"}</option>
                  ${S.map(d=>`<option value="${n(d.id)}" ${I===d.id?"selected":""}>${n(d.name)}</option>`).join("")}
                </select>
              </label>
            </div>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">协议类型</span>
                <select class="pacom-select" name="cProto">
                  ${[["bacnet_ip","空调 / BACnet IP"],["modbus_tcp","电表 / Modbus TCP"],["modbus_rtu","RS485 / Modbus RTU"],["dali","照明 / DALI-2"],["mqtt","空气质量 / MQTT"],["knx","楼宇总线 / KNX"]].map(([d,h])=>`<option value="${d}" ${m===d?"selected":""}>${h}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">网关端点</span>
                <input class="pacom-input" name="cEndpoint" placeholder="如：10.7.8.20:47808" value="${n(c?.endpoint??f?.endpoint??"")}" required />
              </label>
            </div>
            <span class="pacom-row-sub">提交时将自动检测同项目局域网端点冲突并按已绑定同协议设备统计采集点位。</span>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!a||!o.manageConnections?"disabled":""}>${f?"保存通道":"校验并接入"}</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(e.showFreezeModal){const c=t.floors.find(h=>h.id===e.freezeTargetFloorId&&e.session.scope.allowedFloorIds.includes(h.id))?.id??"",v=t.floors.find(h=>h.id===c),w=c?Kn(e,c):null,y=c&&!w?.deferred?pi(e,c):null,S=!w||w.deviceCount===0,I=!!w?.deferred,m=!!y,d=!!w?.readyForFormalFreeze&&!m;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="交付冻结与阶段留档">
        <form class="dep-modal-card" data-confirm-freeze="${n(c)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${d?"正式交付冻结":"交付冻结与阶段留档"}</span>
              ${In("正式冻结与阶段留档区别","仅当底图、点位标记、绑定复核、在线入网、边缘同步及最新全层自检（FTT）全部通过时，才允许生成「正式冻结」基线；参数或配置变更后必须重新同步并重测；存在待补项时仅支持保存「阶段留档（草稿）」。")}
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${_e("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Ya(e.modalError)}
            <div class="dep-field"><span class="dep-field-label">目标楼层</span><strong>${n(Va(t,c,!0))}</strong></div>
            ${I?`<div class="pacom-banner" style="padding:12px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">${n(v?.name??"")} 当前标为「本期不纳入」</span>
                       <span class="pacom-banner-sub">暂缓楼层不参与本期交付冻结；如需纳入验收，请先在门控矩阵点击「恢复纳入」。</span>
                     </div>
                   </div>`:S?`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">本层尚无已登记设备（0 / 0）</span>
                         <span class="pacom-banner-sub">禁止为空楼层生成阶段留档或正式冻结快照，请先在「设备标记」添加并配置设备。</span>
                       </div>
                     </div>`:m&&y?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                         <div class="pacom-banner-text">
                           <span class="pacom-banner-title">${y.status==="delivered"?`当前基线已完成签收交付（${n(y.batch.versionTag)}）`:`当前基线已正式冻结待签收（${n(y.batch.versionTag)}）`}</span>
                           <span class="pacom-banner-sub">${y.status==="delivered"?"当前配置与图纸点位无新增变更，无需重复冻结；可直接点击下方「查看交付」追溯签收凭证。":"当前配置与图纸点位无新增变更，无需重复冻结；可直接点击下方「去签收」完成接收方签收。"}</span>
                         </div>
                       </div>`:d?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">${n(v?.name??"")} 已满足全部正式交付冻结门槛</span>
                             <span class="pacom-banner-sub">${w.deviceCount} 台设备均已完成底图标记、硬件绑定与物理复核、在线入网、最新边缘同步及全层自检。</span>
                           </div>
                         </div>`:`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">尚未满足正式冻结门槛（不可正式冻结）</span>
                             <span class="pacom-banner-sub">阻止项：${n(w.blockers.join(" ｜ "))}。可先保存为「阶段留档」记录当前施工进度。</span>
                           </div>
                         </div>`}
            ${S||I||m?"":`<label class="dep-field">
                     <span class="dep-field-label">基线 / 留档备注</span>
                     <input class="pacom-input" name="freezeNote" placeholder="如：首期调试验收基线冻结" value="${n(e.freezeNoteDraft??(d?"全层自检通过，正式交付冻结":"阶段性施工留档（待补齐剩余门控项后正式冻结）"))}" />
                   </label>`}
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              ${m&&y?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-snapshot="${n(y.batch.id)}">${y.status==="delivered"?"查看交付":nn(e,y.batch).canSignOff?"去签收":"查看快照"}</button>`:`
                    ${!S&&!I&&!d&&!e.session.scope.allowedZoneIds?.length&&o.stageSnapshot?`<button type="button" class="pacom-btn pacom-btn--primary" data-submit-stage-snapshot="${n(c)}" ${!a||e.writingSnapshot?"disabled":""}>保存阶段留档</button>`:""}
                    <button type="submit" class="pacom-btn ${d?"pacom-btn--primary":""}" ${!a||e.writingSnapshot||!d?'disabled title="需满足全部交付门控与最新自检后才可正式冻结"':""}>正式交付冻结</button>`}
            </div>
          </div>
        </form>
      </dialog>`)}if(e.snapshotDetailModal&&!e.snapshotDetailModal.meta){const{batch:f,error:c}=e.snapshotDetailModal;l=`<aside class="dep-evidence-dock" aria-label="交付证据"><div class="dep-evidence-card">
      <div class="dep-modal-head"><h3 class="dep-modal-title">${n(f.versionTag)}</h3><button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${_e("x",16)}</button></div>
      <div class="dep-modal-body" role="status">${n(c||"正在读取交付证据…")}</div>
      <div class="dep-modal-foot">${c?'<button type="button" class="pacom-btn" data-retry-snapshot>重新读取</button>':""}</div>
    </div></aside>`}if(e.snapshotDetailModal?.meta){const{batch:f,meta:c}=e.snapshotDetailModal,v=nn(e,f,c),w=c.snapshotSource==="legacy_missing";l=`
      <aside class="dep-evidence-dock" aria-label="交付基线快照与签收"><div class="dep-evidence-card">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${n(f.versionTag)}</span>
              <span class="pacom-badge ${v.badgeCls}">${v.badgeLabel}</span>
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${_e("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Ya(e.modalError)}
            <p class="pacom-row-sub">${n(v.actionLabel)} · ${n(v.validityLabel)}</p><p class="pacom-row-sub">签收账号 ${n(c.signedOffAccountName??"尚无授权账号回执")}</p>
            <div class="dep-snapshot-grid">
              <div class="dep-snapshot-kv"><span>所属楼层</span><strong>${n(c.floorName)}</strong></div>
              <div class="dep-snapshot-kv"><span>底图版本</span><strong>${c.planVersion>0?`v${c.planVersion}`:"无底图"}</strong></div>
              <div class="dep-snapshot-kv"><span>边缘基线</span><strong>${c.edgeSyncVersion?`v${c.edgeSyncVersion}`:"未记录"}</strong></div>
              <div class="dep-snapshot-kv"><span>核验设备</span><strong>${f.verifiedCount} / ${f.deviceCount} 台</strong></div>
            </div>
            <div class="pacom-row-sub">
              冻结人：${n(f.frozenBy)} ｜ 时间：${n(f.frozenAt.replace("T"," ").slice(0,19))}${c.fttPassedAt?` ｜ 自检凭证：${n(c.fttPassedAt.replace("T"," ").slice(0,19))}`:""}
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
                          ${c.devices.length===0?'<tr><td colspan="5" style="text-align:center; padding:16px;" class="pacom-row-sub">无设备快照明细</td></tr>':c.devices.map(y=>{const S=ya(y.connectivity,y.bound),I=y.placed&&y.planX!==void 0&&y.planY!==void 0?`${Math.round(y.planX*100)}% / ${Math.round(y.planY*100)}%`:y.placed?"已标记":"未标记";return`
                                      <tr>
                                        <td>
                                          <strong>${n(y.name)}</strong>
                                          <div class="pacom-row-sub">${n(y.zoneLabel)}</div>
                                        </td>
                                        <td style="white-space:nowrap;"><span class="pacom-row-sub">${I}</span></td>
                                        <td>
                                          <div style="font-size:13px;">${y.bound?`${n((y.protocol??"").toUpperCase())} ${n(y.address??"")}`:"未绑定"}</div>
                                          <div class="pacom-row-sub">${n(y.gatewayName??"—")}${y.portOrChannel?` ｜ ${n(y.portOrChannel)}`:""}</div>
                                        </td>
                                        <td><span class="pacom-row-sub">${n(y.paramsSummary??"未记录参数")}</span><div>${y.diagnostic?`${y.diagnostic.mode==="demo"?"演示回读":"现场回读"} · ${n(y.diagnostic.recordedAt)} · ${n(y.diagnostic.requestId)}`:"无逐设备回执记录"}</div></td>
                                        <td style="white-space:nowrap;">
                                          <span class="pacom-badge ${y.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${y.physicalInstalled?"已复核":"待复核"}</span>
                                          <span class="pacom-badge ${S.cls}" style="margin-left:4px;">${S.label}</span>
                                        </td>
                                      </tr>`}).join("")}
                        </tbody>
                      </table>
                    </div>
                  </div>`}
            ${f.status==="delivered"?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">已完成正式签收交付（签收人：${n(c.signedOffBy??"未记录")}）</span>
                       <span class="pacom-banner-sub">${c.signedOffAt?`签收时间：${n(c.signedOffAt.replace("T"," ").slice(0,19))} ｜ `:""}${n(c.signOffNote??"验收通过，正式移交运维")}</span>
                     </div>
                   </div>`:v.superseded?`<div class="pacom-banner" style="padding:12px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">该冻结基线已过期，禁止签收旧版本</span>
                         <span class="pacom-banner-sub">现场设备配置、图纸、功能区、回路灯点或设备坐标已发生后续变更；请完成最新版本的核验与正式冻结后再执行签收。本历史快照仍可供查阅与导出。</span>
                       </div>
                     </div>`:v.missingEvidence?w?`<div class="pacom-row-sub">当前记录核验进度 ${f.verifiedCount}/${f.deviceCount} 且缺少冻结时刻完整逐设备证据，禁止直接签收或退回；请补齐现场核验与全层自检后重新冻结新版。</div>`:`<div class="pacom-banner" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">缺少原始逐设备证据或核验不完整，禁止直接签收</span>
                             <span class="pacom-banner-sub">当前记录核验进度 ${f.verifiedCount}/${f.deviceCount}，仅支持只读查阅与导出；请完成现场复核与全层自检后重新冻结新版。</span>
                           </div>
                         </div>`:v.canSignOff&&o.signOffDelivery?`<div style="display:flex; flex-direction:column; gap:10px;">
                           <form data-sign-off-delivery="${n(f.id)}" style="display:flex; flex-direction:column; gap:10px; padding:12px 14px; border-radius:12px; background:var(--pacom-surface-primary); box-shadow:inset 0 0 0 var(--hw) var(--pacom-border-subtle);">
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
                               ${o.rejectDelivery?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-open-reject-form="1">${e.snapshotRejectOpen?"收起退回整改":"退回整改…"}</button>`:"<span></span>"}
                               <button type="submit" class="pacom-btn pacom-btn--primary">确认签收交付</button>
                             </div>
                           </form>
                           ${e.snapshotRejectOpen&&o.rejectDelivery?`<form data-confirm-reject-delivery="${n(f.id)}" style="display:flex; flex-direction:column; gap:10px; padding:12px 14px; border-radius:12px; background:var(--pacom-status-critical-soft); box-shadow:inset 0 0 0 var(--hw) rgba(217, 45, 32, 0.25);">
                                    <strong role="heading" aria-level="3" style="font-size:13px; color:var(--pacom-status-critical);">退回整改确认（将作废当前待签基线并记录退回事件）</strong>
                                    <label class="dep-field">
                                      <span class="dep-field-label">具体退回原因（必填）</span>
                                      <input class="pacom-input" name="rejectReason" data-reject-reason-input="1" placeholder="请明确说明需整改项，如：702 会议室驱动器接线标识缺失" value="${n(e.snapshotRejectReason)}" required />
                                    </label>
                                    <div style="display:flex; justify-content:flex-end; gap:8px;">
                                      <button type="button" class="pacom-btn pacom-btn--sm" data-cancel-reject-form="1">取消</button>
                                      <button type="submit" class="pacom-btn pacom-btn--danger pacom-btn--sm">确认退回整改</button>
                                    </div>
                                  </form>`:""}
                         </div>`:v.isRejected?`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                             <div class="pacom-banner-text">
                               <span class="pacom-banner-title">已退回整改${c.rejectedBy?`（退回人：${n(c.rejectedBy)}）`:""}</span>
                               <span class="pacom-banner-sub">${c.rejectedAt?`时间：${n(c.rejectedAt.replace("T"," ").slice(0,19))} ｜ `:""}原因：${n(c.rejectReason??f.note??"需现场整改后重新冻结")}</span>
                             </div>
                           </div>`:`<span class="pacom-row-sub">${f.status==="frozen"?n(v.validityLabel+"。签收和退回需要完整楼层的接收权限。"):"阶段留档仅用于施工过程记录，需满足全部门控并正式冻结后才可签收交付。"}</span>`}
          </div>
          <div class="dep-modal-foot">
            <button type="button" class="pacom-btn" data-export-snapshot="${n(f.id)}">导出单批快照 CSV</button>
            <button type="button" class="pacom-btn" data-close-modals="1">关闭</button>
          </div>
        </div>
      </aside>`}if(e.planSwapReviewFloorId){const f=t.floors.find(S=>S.id===e.planSwapReviewFloorId),c=e.planChangeAlerts[e.planSwapReviewFloorId],w=(e.planSwapReviewFloorId===e.activeFloorId?e.floorDevices:e.buildingDevicesByFloor.get(e.planSwapReviewFloorId)??[]).filter(S=>!!S.planPoint),y=e.lightMarkers.filter(S=>S.floorId===e.planSwapReviewFloorId);if(f&&c){const S=jn(f),I=a&&e.session.scope.allowedFloorIds.includes(f.id)&&!e.session.scope.allowedZoneIds?.length,m=S?"先回到该层配置，复核管理边界后再确认点位。":I?"":"确认全层点位需要该楼层的完整部署权限。",d=[...w.map(h=>({name:h.name,point:h.planPoint})),...y.map(h=>({name:h.label,point:h}))];s.push(`
        <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="换图影响核对清单">
          <div class="dep-modal-card">
            <div class="dep-modal-head">
              <h3 class="dep-modal-title">换图影响核对（${n(f.name)} ｜ v${c.previousVersion} → v${c.currentVersion}）</h3>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${_e("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              <div class="pacom-banner" style="padding:10px 12px;">
                <div class="pacom-banner-text">
                  <span class="pacom-banner-title">已保留全部硬件绑定与物理安装复核，需核对图纸落点是否偏移</span>
                  <span class="pacom-banner-sub">如有位移可直接在画布上拖拽设备点位微调；确认无误后仍须重新执行全层自检（FTT）方可冻结新版本。</span>
                </div>
              </div>
              <div class="pacom-row-sub">受影响已标记设备 ${w.length} 台 ｜ 关联回路灯点 ${y.length} 个</div>
              <div class="dep-check-list" style="max-height:200px;">
                ${d.length?d.map(({name:h,point:L})=>`<div class="dep-check-item">
                  <span>${n(h)}</span>
                  <span class="pacom-row-sub">${Math.round(L.x*100)}%, ${Math.round(L.y*100)}%</span>
                </div>`).join(""):'<div class="pacom-row-sub">本层尚无已标记的设备或灯点。</div>'}
              </div>
              ${m?`<p class="pacom-row-sub">${n(m)}</p>`:""}
            </div>
            <div class="dep-modal-foot">
              <button type="button" class="pacom-btn" data-close-modals="1">返回画布拖拽微调</button>
              <button type="button" class="pacom-btn pacom-btn--primary" data-clear-plan-alert="${n(f.id)}" ${m?"disabled":""}>确认点位核对无误</button>
            </div>
          </div>
        </dialog>`)}}if(e.confirmDialog){const f=e.confirmDialog;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${n(f.title)}">
        <div class="dep-modal-card dep-modal-card--sm">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${n(f.title)}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${_e("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            <p style="margin:0; font-size:14px; line-height:22px; color:var(--pacom-text-body);">${n(f.body)}</p>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="button" class="pacom-btn ${f.danger?"pacom-btn--danger":"pacom-btn--primary"}" data-confirm-dialog-ok="1">${n(f.confirmLabel)}</button>
            </div>
          </div>
        </div>
      </dialog>`)}return e.lightboxPlan&&s.push(`
      <dialog class="dep-lightbox-scrim" data-lightbox-scrim="1" role="dialog" aria-modal="true" aria-label="${n(e.lightboxPlan.title)}">
        <div class="dep-lightbox-card">
          <div class="dep-lightbox-head">
            <strong role="heading" aria-level="2" style="font-size:16px;">${n(e.lightboxPlan.title)}</strong>
            <button type="button" class="pacom-drawer-close" data-close-lightbox="1" aria-label="关闭预览">${_e("x",16)}</button>
          </div>
          <div class="dep-lightbox-body">
            <img src="${n(e.lightboxPlan.imageUrl)}" alt="${n(e.lightboxPlan.title)}" />
          </div>
        </div>
      </dialog>`),{dialogs:s.join(""),evidenceDock:l}}const sl={pdf:["application/pdf"],jpg:["image/jpeg"],jpeg:["image/jpeg"],png:["image/png"],webp:["image/webp"],txt:["text/plain"],csv:["text/csv","text/plain","application/vnd.ms-excel"],xls:["application/vnd.ms-excel"],xlsx:["application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"],doc:["application/msword"],docx:["application/vnd.openxmlformats-officedocument.wordprocessingml.document"],dwg:["image/vnd.dwg","application/acad","application/x-acad","application/dwg","image/x-dwg"]},il=4*1024*1024;function dr(e,t){const a=e.split(".").at(-1)?.toLowerCase()??"",o=Object.hasOwn(sl,a)?sl[a]:void 0;if(!o||t&&t!=="application/octet-stream"&&!o.includes(t.toLowerCase()))throw new Error("文件名或文件类型不受支持，请选择图片、工程图纸或文档。");return o[0]}async function pr(e,t){const a=e.getFloorDocContent?(await e.getFloorDocContent(t.id))?.fileUrl:e.mode==="demo"?t.fileUrl:"";if(!a||a.length>Math.ceil(il/3)*4+170)throw new Error("附件内容不可用或超过 4 MB。");const o=a.indexOf(","),s=/^data:([\w.+/-]*);base64$/i.exec(a.slice(0,o));if(!s||o<0)throw new Error("附件内容格式无效。");const l=dr(t.name,s[1]??""),i=atob(a.slice(o+1));if(!i.length||i.length>il)throw new Error("请选择非空且不超过 4 MB 的附件。");return{type:l,url:`data:${l};base64,${a.slice(o+1)}`,blob:new Blob([Uint8Array.from(i,p=>p.charCodeAt(0))],{type:l})}}function ur(e,t){const a=URL.createObjectURL(t),o=document.createElement("a");o.href=a,o.download=e,document.body.append(o);try{o.click()}finally{o.remove(),setTimeout(()=>URL.revokeObjectURL(a),1e3)}}function ns(e,t,a,o,s,l){return!o||!a.canEditDeployment||!Ja(t,a,e)?"删除需要整个楼层的管理权限。":l?.state!=="loaded"||!s||s.some(i=>i.floorId!==e)?"整层设备清单尚未核实，请重新读取。":El(s)}function ll(e,t,a,o,s,l,i){const p=a.buildings.filter(d=>e==="project"?d.projectId===t:d.id===t),g=new Set(p.map(d=>d.id)),f=e==="project"?t:p[0]?.projectId,c=a.floors.filter(d=>g.has(d.buildingId)),v=s&&o.canEditDeployment&&f!==void 0&&a.projects.some(d=>d.id===f)&&o.allowedProjectIds.includes(f)&&p.every(d=>o.allowedBuildingIds.includes(d.id))&&c.every(d=>o.allowedFloorIds.includes(d.id))&&!o.allowedZoneIds?.length,w=new Map;for(const d of c){const h=l.get(d.id);v&&h&&i[d.id]?.state==="loaded"&&h.every(L=>L.floorId===d.id)&&w.set(d.id,h)}const y=new Map;let S=!1;function I(){if(!v)return{state:"blocked",reason:"删除需要整个对象的管理权限。"};if(!S&&y.size)return{state:"retry",reason:[...y.values()].some(L=>L==="forbidden")?"部分楼层的设备清单无权读取，暂时无法核实删除条件。":"楼层设备清单读取失败，暂时无法核实删除条件。"};if(w.size!==c.length)return{state:"checking",reason:"正在核对该对象的楼层设备清单…"};const d=El([...w.values()].flat());return{state:d?"blocked":"ready",reason:d}}async function m(d,h){if(S||!v)return;const L=c.filter(D=>!w.has(D.id));S=!0;try{for(let D=0;D<L.length&&h();D+=4)await Promise.all(L.slice(D,D+4).map(async K=>{try{const Z=await d(K.id);if(Z.some(ee=>ee.floorId!==K.id))throw new Error("设备清单与楼层不符");w.set(K.id,Z),y.delete(K.id)}catch(Z){y.set(K.id,ha(Z).status)}}))}finally{S=!1}}return{kind:e,id:t,status:I,readMissing:m}}const od="button[data-info-trigger],button[data-info-note],button[data-info-hint]",sd=600,id=300,ld=200;let rd=0;function ui(e){const t=new AbortController;let a,o,s,l,i;function p(){clearTimeout(s),o=void 0}function g(){clearTimeout(l),a&&delete a.panel.dataset.exiting}function f(){if(g(),!a)return;const{trigger:D,panel:K,placeholder:Z}=a;a=void 0,D.hasAttribute("data-info-hint")||D.setAttribute("aria-expanded","false");const ee=(D.getAttribute("aria-describedby")??"").split(/\s+/).filter(ae=>ae&&ae!==K.id);ee.length?D.setAttribute("aria-describedby",ee.join(" ")):D.removeAttribute("aria-describedby"),Z||D.removeAttribute("aria-controls"),K.popover==="manual"&&(K.hidePopover(),K.removeAttribute("popover")),K.hidden=!0,Z?.isConnected?Z.replaceWith(K):K.remove()}function c(){p(),f()}function v(){if(!a)return;const{trigger:D,panel:K}=a;if(!D.isConnected||!D.getClientRects().length)return c();const Z=D.getBoundingClientRect(),ee=12,ae=K.offsetWidth,H=K.offsetHeight,oe=(je,Oe)=>Math.max(ee,Math.min(je,Oe-ee));let fe=oe(Z.left+(Z.width-ae)/2,window.innerWidth-ae),Ce=Z.top-H-4,ve="top";Ce<ee&&(ve="bottom",Ce=Z.bottom+4),D.hasAttribute("data-info-hint")&&window.innerWidth>=961&&Z.right+8+ae<=window.innerWidth-ee&&(ve="right",fe=Z.right+8,Ce=Z.top+(Z.height-H)/2),K.dataset.side=ve,K.style.left=Math.round(fe)+"px",K.style.top=Math.round(oe(Ce,window.innerHeight-H))+"px"}function w(D,K){if(!D.isConnected||!D.getClientRects().length)return;if(a?.trigger!==D){c();const ee=D.dataset.infoTrigger?document.getElementById(D.dataset.infoTrigger):null;if(D.dataset.infoTrigger&&!ee)return;const ae=ee??document.createElement("div"),H=ee?document.createComment("info"):void 0;if(H&&ae.replaceWith(H),!ee)if(ae.id="pacom-info-"+ ++rd,ae.className="pacom-info-popover",ae.textContent=D.dataset.infoHint??D.dataset.infoNote??"",D.hasAttribute("data-info-hint"))ae.dataset.menuHint="";else{const Ce=document.createElement("span");Ce.className="pacom-info-title",Ce.textContent=D.getAttribute("aria-label"),ae.prepend(Ce),D.setAttribute("aria-controls",ae.id)}const oe=D.closest('dialog:modal,[aria-modal="true"]');(oe??document.body).appendChild(ae),ae.tabIndex=-1,ae.hidden=!1,oe&&typeof ae.showPopover=="function"&&(ae.popover="manual",ae.showPopover());const fe=[D.getAttribute("aria-describedby"),ae.id].filter(Boolean).join(" ");D.setAttribute("aria-describedby",fe),a={trigger:D,panel:ae,placeholder:H,display:K}}const{panel:Z}=a;g(),a.display=K,Z.dataset.display=K,Z.setAttribute("role",K==="pinned"?"dialog":"tooltip"),K==="pinned"?(Z.setAttribute("aria-modal","false"),Z.setAttribute("aria-label",D.getAttribute("aria-label")??D.textContent?.trim()??"")):(Z.removeAttribute("aria-modal"),Z.removeAttribute("aria-label")),D.hasAttribute("data-info-hint")||D.setAttribute("aria-expanded",String(K==="pinned")),v()}function y(D){const K=D instanceof Element?D.closest(od):null;return K&&e.contains(K)&&!K.matches(":disabled")?K:null}function S(D){return D instanceof Node&&a&&(a.trigger.contains(D)||a.panel.contains(D))}function I(D){return D.hasAttribute("data-info-preview")||D.hasAttribute("data-info-note")||D.hasAttribute("data-info-hint")}function m(){g(),l=window.setTimeout(()=>{if(a?.display==="preview"){if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return f();a.panel.dataset.exiting="",l=window.setTimeout(f,ld)}},id)}function d(D){if(D.pointerType!=="mouse")return;const K=i;if(K&&(D.clientX<K.left||D.clientX>=K.right||D.clientY<K.top||D.clientY>=K.bottom)&&(i=void 0),S(D.target))return g();const Z=y(D.target);Z?.hasAttribute("data-info-hint")&&i||!Z||D.relatedTarget instanceof Node&&Z.contains(D.relatedTarget)||!I(Z)||a?.display==="pinned"||(p(),o=Z,s=window.setTimeout(()=>{o=void 0,a?.display!=="pinned"&&w(Z,"preview")},Z.hasAttribute("data-info-hint")?0:sd))}function h(D){if(D.pointerType!=="mouse")return;const K=D.relatedTarget instanceof Node?D.relatedTarget:null;o&&!o.contains(K)&&p(),a?.display==="preview"&&S(D.target)&&!S(K)&&!a.trigger.matches(":focus-visible")&&m()}const L={signal:t.signal};return document.addEventListener("pointerover",d,L),document.addEventListener("pointerout",h,L),document.addEventListener("click",D=>{const K=y(D.target);K?.hasAttribute("data-info-hint")&&(i=K.matches(":hover")?K.getBoundingClientRect():void 0,c())},{...L,capture:!0}),document.addEventListener("focusin",D=>{const K=y(D.target);K&&I(K)&&K.matches(":focus-visible")&&a?.display!=="pinned"&&(p(),w(K,"preview"))},L),document.addEventListener("focusout",D=>{S(D.target)&&!S(D.relatedTarget)&&c()},L),document.addEventListener("pointerdown",D=>{a&&!S(D.target)?c():p()},{...L,capture:!0}),document.addEventListener("click",D=>{const K=y(D.target);!K||K.hasAttribute("data-info-hint")||(D.preventDefault(),a?.trigger===K&&a.display==="pinned"?c():w(K,"pinned"))},L),document.addEventListener("keydown",D=>{if(i=void 0,D.key==="Tab"&&a?.panel.contains(document.activeElement)){a.trigger.focus({preventScroll:!0}),c();return}if(D.key!=="Escape"||(p(),!a))return;D.preventDefault(),D.stopImmediatePropagation(),(a.panel.contains(document.activeElement)?a.trigger:null)?.focus({preventScroll:!0}),c()},{...L,capture:!0}),window.addEventListener("resize",v,L),window.addEventListener("scroll",v,{...L,capture:!0}),{close:c,destroy(){t.abort(),c()}}}const mr={lighting:{title:"人感与光感自治参数",help:"保存后需重新同步边缘配置并执行全层自检。",fields:[["offDelayMin","自动关灯延时 (分)",1,180],["restoreMin","恢复自动延时 (分)",1,180],["luxOn","开灯光感门限 (lx)",10,2e3],["luxOff","关灯光感门限 (lx)",10,2e3]]},hvac:{title:"暖通温控与保护参数",help:"设定温度安全边界与无人节能回退。",fields:[["coolMinC","制冷下限 (°C)",16,30,.5],["heatMaxC","制热上限 (°C)",16,32,.5],["unoccupiedDelayMin","无人节能延时 (分)",1,240],["minCycleMin","防频繁启停 (分)",1,30]]},gateway:{title:"网关离线自治与心跳策略",help:"配置断网期间的本地联动与边缘缓存。",fields:[["heartbeatSec","心跳周期 (秒)",5,300],["offlineHoldMin","断网自治保持 (分)",5,1440],["cacheFlushSec","边缘缓存刷新间隔 (秒)",10,600]]},meter:{title:"智能电表计量采集参数",help:"配置轮询周期、互感器变比与需量统计窗口。",fields:[["pollSec","采集轮询周期 (秒)",5,300],["ctRatio","CT 变比倍率",1,1e3],["demandWindowMin","需量滑窗周期 (分)",5,60]]}},cd=new Set(Object.values(mr).flatMap(e=>e.fields.map(([t])=>t)));function dd(e){if(e===null)return!0;if(!e||typeof e!="object"||Array.isArray(e))return!1;const t=Object.entries(e);return t.length>0&&t.every(([a,o])=>cd.has(a)&&Number.isFinite(o))}function fr(e){return mr[e==="hvac"||e==="gateway"||e==="meter"?e:"lighting"]}function pd(e,t){if(t.category==="sensor")return'<div class="dep-drawer-section"><p role="status">该类设备暂无可编辑自治参数。</p></div>';const a=e.deviceParams.get(t.id);if(!a||a.state==="error")return`<div class="dep-drawer-section"><p role="status">${n(a?.message??"尚未读取设备参数。")}</p>
      <button type="button" class="pacom-btn" data-retry-device-params>重新读取参数</button></div>`;const{title:o,help:s,fields:l}=fr(t.category),i=e.canEdit&&e.caps.deviceParams?"":"disabled";return`<form data-save-dev-params="${n(t.id)}" class="dep-drawer-section">
    <div><div class="dep-drawer-section-title">${o}</div><div class="pacom-row-sub">${a.values?s:"本设备尚未配置自治参数。"}</div></div>
    <div class="dep-param-grid">${l.map(([p,g,f,c,v],w)=>{const y=a.values?.[p];return`<label class="dep-field"${l.length===3&&w===2?' style="grid-column:span 2;"':""}><span class="dep-field-label">${g}</span>
        <input class="pacom-input" name="${p}" type="number" min="${f}" max="${c}" step="${v??1}" value="${Number.isFinite(y)?y:""}" ${i}></label>`}).join("")}</div>
    <button class="pacom-btn pacom-btn--primary" type="submit" disabled>保存设备参数</button>
  </form>`}function rl(e,t,a){if(t.category==="sensor")return null;const o={...a};let s=!1;for(const[l]of fr(t.category).fields){const i=e.elements.namedItem(l);if(!(!i||i.value===i.defaultValue)){if(!i.value.trim()||!i.validity.valid||!Number.isFinite(i.valueAsNumber))return null;i.valueAsNumber!==a?.[l]&&(o[l]=i.valueAsNumber,s=!0)}}return s?o:null}function si(e){return e.map(t=>`${t.x*1e3},${t.y*1e3}`).join(" ")}function mi(e,t,a={}){const o=e.managementBoundary,s=[],l=[];o?.mode==="partial"&&s.push(`<polygon class="plan-management-line${jn(e)?" needs-review":""}" points="${si(o.vertices)}"><title>${n(o.areaName)}</title></polygon>`);for(const i of t){if(i.floorId!==e.id||!i.outline||i.id===a.omitId)continue;const p=a.selectedId===i.id,g=Yn(i,e),f=a.action==="filter-zone"&&p?"all":i.id,c=a.action?` data-${a.action}="${n(f)}"`:"",v=a.detail?.(i),w=n(i.name+(g?" · 待复核":"")+(v?` · ${v}`:""));if(s.push(`<polygon class="plan-zone-shape${p?" is-selected":""}${g?" needs-review":""}" data-zone-shape="${n(i.id)}" points="${si(i.outline.vertices)}"${c}><title>${w}</title></polygon>`),a.labels===!1)continue;const y=Fr(i.outline.vertices);if(!y)continue;const S=`left:${y.x*100}%;top:${y.y*100}%`;l.push(c?`<button type="button" class="plan-zone-label" style="${S}"${c} aria-pressed="${p}">${w}</button>`:`<span class="plan-zone-label" style="${S}">${w}</span>`)}return`<svg class="plan-area-layer" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">${s.join("")}</svg>${l.join("")}`}function So(e,t,a){return e?t?"":`disabled title="${n(a)}"`:'disabled title="当前角色为只读权限"'}function vr(e,t,a){const o=n(e);return`<button type="button" class="pacom-square-icon-btn" popovertarget="${o}" data-object-actions="${o}" aria-label="${n(t)}的更多操作">${_e("more-horizontal",16)}</button>
    <div popover="auto" id="${o}" class="dep-action-popover" role="group" aria-label="${n(t)}的操作">${a}</div>`}function gr(e,t=!1){if(!e.drawerOpen||e.activeNav!=="device_marking"&&e.activeNav!=="device_list")return"";const a=e.floorDevices.find(S=>S.id===e.selectedId)??null;if(!a)return"";const{canEdit:o,caps:s}=e,l=e.meshRoles[a.id]??{proxy:!1,relay:!1,meshUuid:tr(e.activeFloorId)},i=e.lightMarkers.filter(S=>S.deviceId===a.id),p=ya(a.connectivity,!!a.hardwareBinding),g=So(o,s.lightMarkers,"待后端回路灯点接口对接"),f=So(o,s.meshRoles,"待后端蓝牙 Mesh 接口对接"),c=So(o,s.manageDevice,"待后端设备管理接口对接"),v=e.tree.zones.filter(S=>S.floorId===e.activeFloorId),w=e.floorDevices.filter(S=>S.category==="gateway"),y=e.bindingDraft&&e.bindingDraft.deviceId===a.id?e.bindingDraft:{deviceId:a.id,gatewayId:a.hardwareBinding?.gatewayId??(a.category==="gateway"?a.id:w[0]?.id??""),protocol:a.hardwareBinding?.protocol??ni[0],networkAddress:a.hardwareBinding?.networkAddress??"",portOrChannel:a.hardwareBinding?.portOrChannel??"",modbusUnitId:String(a.hardwareBinding?.modbusUnitId??""),physicalInstalled:a.physicalInstalled};return`
    <aside class="dep-docked-drawer ${t?"dep-docked-drawer--sticky":""}" aria-label="设备配置抽屉">
      <div class="pacom-drawer-head">
        <div style="min-width:0; flex:1;">
          <div class="dep-drawer-title-row">
            <h3 class="pacom-drawer-title">${n(a.name)}</h3>
            <span class="pacom-badge ${p.cls}">${p.label}</span>
          </div>
          <div class="pacom-row-sub" style="margin-top:3px;">
            ${n(e.getZoneLabel(a.logicalZoneId))} ｜ ${n(wo[a.category])} ｜ v${a.version}
          </div>
        </div>
        <div style="display:inline-flex; align-items:center; gap:4px; flex-shrink:0;">
          <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-toggle-edit-dev-meta="1" ${c}>${e.editingDeviceMeta?"收起":"编辑"}</button>
          <button type="button" class="pacom-drawer-close" data-close-sel="1" aria-label="收起抽屉">${_e("x",16)}</button>
        </div>
      </div>

      ${e.editingDeviceMeta?`
          <form data-save-dev-meta="${n(a.id)}" class="dep-drawer-section" style="padding:10px 12px; border-radius:10px; background:var(--pacom-surface-primary); box-shadow:inset 0 0 0 var(--hw) var(--pacom-border-subtle);">
            <label class="dep-field">
              <span class="dep-field-label">设备名称</span>
              <input class="pacom-input" name="editDevName" value="${n(a.name)}" required ${c} />
            </label>
            <label class="dep-field">
              <span class="dep-field-label">所属功能区</span>
              <select class="pacom-select" name="editDevZone" ${c}>
                <option value="">暂不分配</option>
                ${v.map(S=>`<option value="${n(S.id)}" ${a.logicalZoneId===S.id?"selected":""}>${n(S.name)}</option>`).join("")}
              </select>
            </label>
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
              <button type="button" class="pacom-btn pacom-btn--danger pacom-btn--sm" data-del-dev="${n(a.id)}" ${c}>删除设备</button>
              <div style="display:inline-flex; gap:6px;">
                <button type="button" class="pacom-btn pacom-btn--sm" data-toggle-edit-dev-meta="1">取消</button>
                <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${c}>保存</button>
              </div>
            </div>
          </form>`:""}

      <div style="display:flex; gap:6px; flex-wrap:wrap;">
        <button type="button" class="pacom-btn pacom-btn--sm" data-toggle-place="1" ${o?"":'disabled title="当前角色为只读权限"'}>${e.placingMode?"点击图纸落点中…":a.planPoint?"点图更新坐标":"点图标记坐标"}</button>
        <button type="button" class="pacom-btn pacom-btn--sm" data-ping-dev="${n(a.id)}" ${e.canEdit?"":'disabled title="需部署编辑权限"'}>定位闪灯</button>
        <button type="button" class="pacom-btn pacom-btn--sm" data-ftt-test="1" ${o?"":'disabled title="当前角色为只读权限"'}>单机自检</button>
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
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-add-light-marker="${n(a.id)}" ${g}>+ 添加灯点</button>
                </div>
                ${i.length===0?'<span class="pacom-row-sub">可切至画布「回路灯点」直接点图落点，或点右上角添加</span>':i.map(S=>`
                          <div class="pacom-receipt-item" style="padding:8px 10px;">
                            <span style="font-size:14px;"><strong>${n(S.channel)}</strong> ｜ ${n(S.label)}</span>
                            <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-del-light-marker="${n(S.id)}" ${g}>删除</button>
                          </div>`).join("")}
              </div>`:""}

          ${ln(a)?`
              <div class="dep-drawer-section">
                <div class="dep-drawer-section-head">
                  <span class="dep-drawer-section-title">
                    <span>蓝牙 Mesh 节点角色</span>
                    ${In("蓝牙 Mesh 角色说明","Proxy 代理建议每层启用 2–3 个供现场移动端接入；Relay 中继建议控制在总节点 10% 以内，面板默认关闭以避免广播风暴。")}
                  </span>
                  <code style="font-size:12px; color:var(--pacom-text-secondary);">${n(l.meshUuid)}</code>
                </div>
                <div class="dep-drawer-switch-row">
                  <span>Proxy 代理</span>
                  <button type="button" class="pacom-switch" role="switch" aria-checked="${l.proxy}" aria-label="切换 Proxy 代理" data-toggle-mesh-role="proxy" data-mesh-dev="${n(a.id)}" ${f}><span class="pacom-switch-thumb"></span></button>
                </div>
                <div class="dep-drawer-switch-row">
                  <span>Relay 中继</span>
                  <button type="button" class="pacom-switch" role="switch" aria-checked="${l.relay}" aria-label="切换 Relay 中继" data-toggle-mesh-role="relay" data-mesh-dev="${n(a.id)}" ${f}><span class="pacom-switch-thumb"></span></button>
                </div>
              </div>`:""}

          <form data-role="binding-form" class="dep-drawer-section">
            <span class="dep-drawer-section-title">硬件绑定与物理安装复核</span>
            ${a.category!=="gateway"?`
                <label class="dep-field">
                  <span class="dep-field-label">所属上游网关</span>
                  <select class="pacom-select" name="gatewayId" data-binding-field="gatewayId" ${o?"":"disabled"}>
                    ${w.length===0?'<option value="">本层暂未登记网关（请先添加边缘网关）</option>':`<option value="">请选择上游网关</option>${w.map(S=>`<option value="${n(S.id)}" ${y.gatewayId===S.id?"selected":""}>${n(S.name)}${S.connectivity==="offline"?"（离线）":""}</option>`).join("")}`}
                  </select>
                </label>`:`<input type="hidden" name="gatewayId" value="${n(a.id)}" />`}
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">通信协议</span>
                <select class="pacom-select" name="protocol" data-binding-field="protocol" ${o?"":"disabled"}>
                  ${ni.map(S=>`<option value="${S}" ${y.protocol===S?"selected":""}>${S.toUpperCase()}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">网络地址 / 主题</span>
                <input class="pacom-input" name="networkAddress" data-binding-field="networkAddress" placeholder="地址或主题" value="${n(y.networkAddress)}" ${o?"":"disabled"} />
              </label>
            </div>
            <label class="dep-field">
              <span class="dep-field-label">端口 / 回路</span>
              <input class="pacom-input" name="portOrChannel" data-binding-field="portOrChannel" placeholder="端口或回路" value="${n(y.portOrChannel)}" ${o?"":"disabled"} />
            </label>
            <label class="dep-field" data-modbus-unit ${y.protocol.startsWith("modbus_")?"":"hidden"}><span class="dep-field-label">Modbus 单元地址</span><input class="pacom-input" type="number" min="0" max="255" step="1" name="modbusUnitId" data-binding-field="modbusUnitId" placeholder="未登记" value="${n(y.modbusUnitId)}" ${o?"":"disabled"}></label>
            <div class="dep-drawer-switch-row">
              <span>现场物理安装已复核</span>
              <button type="button" class="pacom-switch" role="switch" aria-checked="${y.physicalInstalled}" aria-label="切换现场物理安装复核状态" data-toggle-phys="1" ${o?"":"disabled"}><span class="pacom-switch-thumb"></span></button>
            </div>
            <button class="pacom-btn pacom-btn--primary" type="submit" ${o?"":'disabled title="当前角色为只读权限"'}>保存绑定与复核（v${e.bindingDraftVersion??a.version}）</button>
            ${e.bindingDraftVersion!==void 0?'<button class="pacom-btn" type="button" data-discard-binding>舍弃草稿并载入当前绑定</button>':""}
          </form>`:pd(e,a)}
      </div>
    </aside>
  `}function ud(e){const{tree:t,canEdit:a,caps:o}=e;if(t.projects.length===0)return`
      <div class="dep-work-row--canvas">
        <main class="pacom-spatial-stage" style="flex:1; min-width:0; display:flex; align-items:center; justify-content:center; padding:24px;">
          <div style="max-width:480px; width:100%;">${rn(a,o.spatial,"map-pin")}</div>
        </main>
      </div>`;const s=e.activeBuildingId?e.sortedBuildingFloors(e.activeBuildingId):[],l=s.find(d=>d.id===e.activeFloorId)??s[0],i=e.floorDevices,p=t.zones.filter(d=>d.floorId===e.activeFloorId),g=e.drawerOpen?i.find(d=>d.id===e.selectedId)??null:null,f=e.canvasSearch.trim().toLowerCase(),c=i.filter(d=>!(e.deviceFilter==="unverified"&&d.physicalInstalled||e.deviceFilter==="unplaced"&&d.planPoint||f&&!`${d.name} ${e.getZoneLabel(d.logicalZoneId)}`.toLowerCase().includes(f))),v=i.filter(d=>!d.planPoint).length,w=e.planChangeAlerts[e.activeFloorId]??null,y=i.find(d=>d.category==="lighting")??null,S=e.canvasBrush==="light_marker"&&g?.category==="lighting"&&a&&o.lightMarkers,I=!!l?.plan,m=So(a,o.spatial,"待后端空间建档接口对接");return`
    <div class="dep-work-row--canvas">
      <main class="pacom-spatial-stage" style="flex:1; min-width:0;">
        ${I?`
            <div class="pacom-hud-search-wrap dep-marking-search" data-open="${e.hudPoolOpen}">
              <button type="button" class="pacom-btn dep-open-compact-search" data-compact-search aria-label="搜索设备与打开设备池">${_e("search",16)}</button>
              <div class="pacom-hud-bar" style="padding:0 6px 0 12px;">
                ${_e("search",16)}
                <input class="pacom-hud-input" name="canvasSearch" data-dep-canvas-search placeholder="搜索本层设备或功能区…" value="${n(e.canvasSearch)}" aria-label="搜索本层设备" />
                <button type="button" class="pacom-hud-pill" style="${e.hudPoolOpen?"background:var(--pacom-selected-layer); color:var(--pacom-text-primary);":""}" data-toggle-hud-pool="1">设备池 ${i.length}${v>0?` ｜ 未标记 ${v}`:""}</button>
              </div>

              ${e.hudPoolOpen?`
                  <div class="pacom-hud-sheet">
                    <div class="pacom-hud-sheet-head">
                      <strong role="heading" aria-level="3" style="font-size:14px;">${n(l?.name??"当前楼层")} 设备池<span class="pacom-heading-count">（${c.length}）</span></strong>
                      <button type="button" class="pacom-drawer-close" data-close-hud-pool="1" aria-label="收起">${_e("x",16)}</button>
                    </div>
                    <div class="pacom-pane-toolbar" style="padding:8px 10px;">
                      <div class="pacom-tabs" role="tablist" aria-label="设备池筛选">
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.deviceFilter==="all"}" data-dev-filter="all">全部 ${i.length}</button>
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.deviceFilter==="unverified"}" data-dev-filter="unverified">待复核 ${i.filter(d=>!d.physicalInstalled).length}</button>
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.deviceFilter==="unplaced"}" data-dev-filter="unplaced">未标记 ${i.filter(d=>!d.planPoint).length}</button>
                      </div>
                    </div>
                    <div class="pacom-list" style="padding:6px;">
                      ${c.length===0?'<div class="pacom-row-sub" style="padding:20px; text-align:center;">本层暂无匹配设备</div>':c.map(d=>`
                                <div class="pacom-row ${d.id===e.selectedId&&e.drawerOpen?"is-selected":""}" data-pick-dev="${n(d.id)}" style="padding:8px 10px;">
                                  <div style="min-width:0;">
                                    <div class="pacom-row-title" style="font-size:14px;">${n(d.name)}</div>
                                    <div class="pacom-row-sub">${n(e.getZoneLabel(d.logicalZoneId))} ｜ ${d.physicalInstalled?"已复核":"待复核"}</div>
                                  </div>
                                  <span class="pacom-badge ${d.planPoint?"pacom-badge--online":"pacom-badge--warning"}">${d.planPoint?"已标记":"未标记"}</span>
                                </div>`).join("")}
                    </div>
                  </div>`:""}
            </div>`:""}

        ${e.canvasNotice?`<div class="dep-canvas-toast" role="status">
                 <span class="pacom-dot pacom-dot--online"></span>
                 <span>${n(e.canvasNotice)}</span>
                 <button type="button" class="pacom-drawer-close" style="width:22px; height:22px;" data-dismiss-canvas-notice="1" aria-label="关闭提示">${_e("x",12)}</button>
               </div>`:""}

        ${e.placingMode&&g?`<div class="dep-canvas-mode-pill" role="status">
                 <span>正在定位「${n(g.name)}」，请点击平面图落点</span>
                 <button type="button" class="dep-canvas-mode-cancel" data-toggle-place="1">取消</button>
               </div>`:S?`<div class="dep-canvas-mode-pill" role="status">
                   <span>回路灯点模式：点击平面图为「${n(g.name)}」布置灯点</span>
                   <button type="button" class="dep-canvas-mode-cancel" data-brush="device">退出</button>
                 </div>`:e.canvasBrush==="light_marker"?`<div class="dep-canvas-mode-pill" role="status">
                     <span>回路灯点模式：请先选择一台照明回路设备</span>
                     ${y?`<button type="button" class="dep-canvas-mode-cancel" data-pick-dev="${n(y.id)}">选中 ${n(Ki(y))}</button>`:""}
                   </div>`:w?`<div class="dep-canvas-mode-pill" role="status">
                       <span>底图已更新至 v${w.currentVersion}，请核对本层 ${i.filter(d=>d.planPoint).length} 个点位</span>
                       <button type="button" class="dep-canvas-mode-cancel" data-open-plan-swap-review="${n(e.activeFloorId)}">核对受影响点位</button>
                     </div>`:e.canvasBrush==="zone"&&l?.plan&&!p.some(d=>d.outline)?`<div class="dep-canvas-empty-hint" role="status"><span>本层尚无已绘制的功能区。</span>
                         <button type="button" class="pacom-btn" data-jump-floor-config="${n(l.id)}">前往楼层配置</button></div>`:l?.plan&&i.length===0?`<div class="dep-canvas-empty-hint" role="status">
                         <span>本层底图已就绪，点击右上角「+ 新增设备」即可开始标记</span>
                       </div>`:""}

        <div class="pacom-canvas-stage" data-role="dep-stage" style="cursor:${e.placingMode||S?"crosshair":"grab"};">
          ${l?.plan?`
              <div class="pacom-canvas-viewport" data-role="dep-viewport" style="transform: translate(${e.panX}px, ${e.panY}px) scale(${e.zoom});">
                <div class="pacom-plan-wrap" data-role="deploy-plan">
                  <img class="pacom-plan-img" src="${n(l.plan.imageUrl)}" alt="${n(l.name)} 平面底图" />
                  ${mi(l,p,{labels:e.canvasBrush==="zone"})}
                  ${i.filter(d=>d.planPoint).map(d=>{const h=a&&e.canvasBrush==="device"&&!e.placingMode,L=d.connectivity==="online"&&!d.physicalInstalled?"pacom-dot--warning":ya(d.connectivity,!!d.hardwareBinding).dot;return`
                        <button type="button" class="pacom-pin ${d.id===e.selectedId&&e.drawerOpen?"is-selected":""} ${d.connectivity==="offline"?"pacom-pin--offline":""} ${h?"is-draggable":""}"
                          style="left:${(d.planPoint.x*100).toFixed(2)}%; top:${(d.planPoint.y*100).toFixed(2)}%;"
                          data-pick-dev="${n(d.id)}" ${h?`data-drag-pin="${n(d.id)}"`:""}
                          title="${n(d.name)}${d.physicalInstalled?" ｜ 已复核":" ｜ 待复核"}${h?"（可直接拖拽调整坐标）":""}">
                          <span class="pacom-dot ${L}"></span>
                          <span>${n(Ki(d))}</span>
                        </button>`}).join("")}
                  ${e.canvasBrush==="light_marker"?e.lightMarkers.filter(d=>i.some(h=>h.id===d.deviceId)).map(d=>`
                            <span class="dep-light-dot" style="left:${(d.x*100).toFixed(1)}%; top:${(d.y*100).toFixed(1)}%;" title="${n(d.label)}（${n(d.channel)}）">
                              ${_e("sparkles",12)}<span>${n(d.label.slice(0,6))}</span>
                            </span>`).join(""):""}
                </div>
              </div>`:`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                  <div class="dep-empty-card" data-single-floor-drop="${n(e.activeFloorId)}" style="max-width:440px; width:100%;">
                    <div class="dep-empty-icon">${_e("upload",20)}</div>
                    <strong class="dep-empty-title">${n(l?.name??"当前楼层")} 暂未上传 2D 平面底图</strong>
                    <span class="pacom-row-sub">${a&&o.spatial?"可直接将平面底图拖拽至此，或点击下方按钮原地上传，上传后立即在此标记设备。":"当前角色为只读权限，请联系项目管理员先为本层上传平面底图。"}</span>
                    ${a&&o.spatial?`<div style="display:flex; gap:8px; flex-wrap:wrap; justify-content:center;">
                             <label class="pacom-btn pacom-btn--primary" style="cursor:pointer;">
                               <span>上传 ${n(l?.name??"本层")} 平面底图</span>
                               <input type="file" name="markingNoPlanUpload_${n(e.activeFloorId)}" accept="image/*" data-upload-floor="${n(e.activeFloorId)}" style="display:none;" ${m} />
                             </label>
                             <button type="button" class="pacom-btn" data-jump-floor-config="${n(e.activeFloorId)}">前往项目配置</button>
                           </div>`:""}
                  </div>
                </div>`}
        </div>

        ${lr(s,e.activeFloorId,"scrubber-floor")}

        ${I?`
            <div class="pacom-canvas-dock" role="toolbar" aria-label="标记图层与缩放">
              <div class="pacom-dock-modes" role="group" aria-label="标记工具">
                <button type="button" class="pacom-dock-btn" aria-pressed="${e.canvasBrush==="device"}" data-brush="device">设备标记</button>
                <button type="button" class="pacom-dock-btn" aria-pressed="${e.canvasBrush==="light_marker"}" data-brush="light_marker">回路灯点</button>
                <button type="button" class="pacom-dock-btn" aria-pressed="${e.canvasBrush==="zone"}" data-brush="zone">功能区</button>
              </div>
              <span class="pacom-dock-sep" aria-hidden="true"></span>
              <button type="button" class="pacom-dock-icon" data-dep-zoom="out" aria-label="缩小">${_e("minus",16)}</button>
              <button type="button" class="pacom-dock-btn" style="padding:0 8px; font-variant-numeric:tabular-nums;" data-dep-zoom="reset" data-role="dep-zoom-label">${Math.round(e.zoom*100)}%</button>
              <button type="button" class="pacom-dock-icon" data-dep-zoom="in" aria-label="放大">${_e("plus",16)}</button>
            </div>`:""}
      </main>
      ${gr(e,!1)}
    </div>
  `}function md(e){if(e.tree.projects.length===0)return rn(e.canEdit,e.caps.spatial,"list");const t=e.viewScope.level!=="floor",a=e.floorDevices,o=_l(e),s=a.filter(I=>I.connectivity==="online").length,l=a.filter(I=>I.connectivity==="offline").length,i=a.filter(ri).length,p=!!(e.listSearch.trim()||e.listStatusFilter!=="all"||e.listCategoryFilter!=="all"),g=e.floorDeviceLoadState??{},f=t?Object.entries(g).filter(([,I])=>I.state!=="loaded"):e.activeFloorId&&g[e.activeFloorId]&&g[e.activeFloorId].state!=="loaded"?[[e.activeFloorId,g[e.activeFloorId]]]:[],c=f.length>0,v=I=>c?"":`（${I}）`,w=t?Object.values(g).filter(I=>I.state==="loaded").length:c?0:1,y=c&&f.every(([,I])=>I.state==="forbidden"),S=c?w===0?y?"当前范围无权查看设备列表（403）":"当前范围设备列表读取失败，暂无法统计数量":`筛选结果 ${o.length} 台 · 已读取 ${a.length} 台（已读 ${w} 层，另有 ${f.length} 个楼层读取失败或无权查看）`:`筛选结果 ${o.length} 台 · 当前范围 ${a.length} 台（${s} 在线、${l} 离线${i?`、${i} 待入网`:""}）`;return`
    <div class="dep-work-row--list ${e.drawerOpen?"is-drawer-open":""}">
      <div class="dep-work-main">
        ${ys("设备展示","inventory-view",[["list","清单"],["topology","拓扑"]],e.inventoryView)}
        <div class="pacom-log-toolbar">
          <div class="pacom-log-filters">
            <input class="pacom-input" name="deviceListSearch" style="width:220px;" data-list-search placeholder="搜索设备名称或功能区…" value="${n(e.listSearch)}" aria-label="搜索设备列表" />
            <select class="pacom-select" name="deviceListFilter" data-list-filter aria-label="按设备状态筛选">
              <option value="all" ${e.listStatusFilter==="all"?"selected":""}>全部状态${v(a.length)}</option>
              <option value="online" ${e.listStatusFilter==="online"?"selected":""}>仅看在线${v(s)}</option>
              <option value="offline" ${e.listStatusFilter==="offline"?"selected":""}>仅看离线${v(l)}</option>
              ${i>0||e.listStatusFilter==="waiting"?`<option value="waiting" ${e.listStatusFilter==="waiting"?"selected":""}>待入网${v(i)}</option>`:""}
              <option value="unverified" ${e.listStatusFilter==="unverified"?"selected":""}>待物理复核${v(a.filter(I=>!I.physicalInstalled).length)}</option>
            </select>
            <select class="pacom-select" name="deviceCategoryFilter" data-list-cat-filter aria-label="按设备类别筛选">
              <option value="all" ${e.listCategoryFilter==="all"?"selected":""}>全部类别</option>
              ${Object.keys(wo).map(I=>`<option value="${I}" ${e.listCategoryFilter===I?"selected":""}>${wo[I]}</option>`).join("")}
            </select>
            <button type="button" class="pacom-square-icon-btn" data-refresh-dep="1" title="刷新设备列表" aria-label="刷新设备列表">${_e("refresh-cw",16)}</button>
          </div>
          <span class="pacom-row-sub">${n(S)}</span>
        </div>

        ${e.inventoryView==="topology"?rr(e,o):`<div class="pacom-table-card">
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
                ${o.length===0?a.length===0?c?`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>${y?"无权查看当前范围设备（403）":"设备列表读取失败"}</strong><span>${n(f.map(([,I])=>I.message).filter(Boolean).join("；")||"请刷新重试或联系管理员核对楼层权限。")}</span><button type="button" class="pacom-btn pacom-btn--sm" style="margin-top:6px;" data-refresh-dep="1">重新加载</button></div></td></tr>`:`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>当前范围暂无登记设备</strong><span>${t?"在设备标记中选择楼层后可登记设备。":"登记设备后可到楼层图上标记位置。"}</span>${!t&&e.canEdit&&e.caps.createDevice?'<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" style="margin-top:6px;" data-open-new-dev="1">+ 新增设备</button>':""}</div></td></tr>`:`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>暂无匹配筛选条件的设备</strong><span>可调整搜索关键词或清空状态与类别筛选条件。</span>${p?'<button type="button" class="pacom-btn pacom-btn--sm" style="margin-top:6px;" data-clear-list-filter="1">清空筛选</button>':""}</div></td></tr>`:o.map(I=>`
                          <tr style="${t?"":"cursor:pointer;"} ${I.id===e.selectedId&&e.drawerOpen?"background:var(--pacom-selected-layer);":""}" ${t?"":`data-open-dev-drawer="${n(I.id)}"`}>
                            <td>
                              <div style="font-weight:450;">${n(I.name)}</div>
                              <div class="pacom-row-sub">${t?n(Va(e.tree,I.floorId,e.viewScope.level==="all-projects"))+" · ":""}${n(e.getZoneLabel(I.logicalZoneId))} ｜ ${n(wo[I.category])} ｜ v${I.version}</div>
                              <div class="dep-compact-meta">
                                <span class="pacom-badge ${I.hardwareBinding?"pacom-badge--neutral":"pacom-badge--warning"}">${I.hardwareBinding?I.hardwareBinding.protocol.toUpperCase():"未绑定"}</span>
                                <span class="pacom-badge ${I.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${I.physicalInstalled?"已复核":"待复核"}</span>
                                ${I.planPoint?"":'<span class="pacom-badge pacom-badge--warning">未标记</span>'}
                              </div>
                            </td>
                            <td class="dep-col-secondary"><span class="${I.planPoint?"dep-coordinates":"pacom-badge pacom-badge--warning"}">${I.planPoint?`${Math.round(I.planPoint.x*100)}%, ${Math.round(I.planPoint.y*100)}%`:"未标记"}</span></td>
                            <td class="dep-col-secondary">${I.hardwareBinding?`<strong>${n(I.hardwareBinding.protocol.toUpperCase())} · ${n(I.hardwareBinding.networkAddress)}</strong><div class="pacom-row-sub">${n(I.hardwareBinding.portOrChannel||"通道待登记")}</div>`:"未绑定"}</td>
                            <td class="dep-col-secondary"><span class="pacom-badge ${I.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${I.physicalInstalled?"已复核":"待复核"}</span></td>
                            <td>${(()=>{const m=ya(I.connectivity,!!I.hardwareBinding);return`<span class="pacom-badge ${m.cls}">${m.label}</span>`})()}</td>
                            <td class="dep-device-actions">
                              <div class="dep-object-actions">
                                ${t?`<button type="button" class="pacom-btn pacom-btn--sm" data-open-scoped-device="${n(I.id)}">查看设备</button>`:`<button type="button" class="pacom-btn pacom-btn--sm" data-view-binding="${n(I.id)}">查看绑定</button>
                                ${vr("dep-device-"+I.id,I.name,`
                                ${I.hardwareBinding&&!I.physicalInstalled&&e.canEdit?`<button type="button" class="pacom-btn pacom-btn--sm" data-quick-verify-dev="${n(I.id)}">一键复核</button>`:""}
                                <button type="button" class="pacom-btn pacom-btn--sm" data-ping-dev="${n(I.id)}" ${e.canEdit?"":'disabled title="需部署编辑权限"'}>定位闪灯</button>
                                <button type="button" class="pacom-btn pacom-btn--sm" data-open-dev-params="${n(I.id)}">配置</button>
                                <button type="button" class="pacom-btn pacom-btn--sm" data-ftt-dev="${n(I.id)}" ${e.canEdit?"":'disabled title="当前角色为只读权限"'}>单机自检</button>`)}`}
                              </div>
                            </td>
                          </tr>`).join("")}
              </tbody>
            </table>
          </div>

        </div>`}
      </div>
      ${gr(e,!0)}
    </div>
  `}function fd(e){if(e.tree.projects.length===0)return rn(e.canEdit,e.caps.spatial,"folder-kanban");const t=So(e.canEdit,e.caps.deviceGroups,"待后端设备分组接口对接"),a=new Map(e.floorDevices.map(c=>[c.id,c])),o=e.groupSearch.trim().toLowerCase(),s=e.groups.filter(c=>[c.name,...c.deviceIds.map(v=>a.get(v)?.name??"")].some(v=>v.toLowerCase().includes(o))),l=s.filter(c=>c.track==="mesh_auto"),i=s.filter(c=>c.track==="cloud_biz"),p=s.find(c=>c.id===e.selectedGroupId)??s[0],g=c=>{const v=c.map(w=>a.get(w)?.name??w).slice(0,3);return v.length===0?"暂未编排成员设备":`${v.join("、")}${c.length>3?` 等 ${c.length} 台`:""}`},f=c=>{const v=c.deviceIds.map(y=>a.get(y)),w=c.track==="mesh_auto"&&c.groupType.includes("灯")&&!v.some(y=>y?.category==="lighting");return`
    <div class="pacom-setting-row dep-group-row" data-selected="${c.id===p?.id}">
      <div class="pacom-setting-meta" style="gap:4px;">
        <span class="pacom-setting-title" style="flex-wrap:wrap; row-gap:4px;">
          <button type="button" class="dep-text-button" data-select-group="${n(c.id)}" aria-expanded="${c.id===p?.id}">${n(c.name)}</button>
          <span class="pacom-badge pacom-badge--neutral" style="white-space:nowrap;">${n(c.groupType)}</span>
          ${w?'<span class="pacom-badge pacom-badge--warning" style="white-space:nowrap;">缺照明执行端</span>':""}
        </span>
        <span class="dep-group-desc">${c.deviceIds.length} 台成员 · ${v.filter(y=>!y||y.connectivity!=="online").length} 台待检查 ｜ ${n(g(c.deviceIds))}</span>
      </div>
      <div class="pacom-setting-control">
        <button type="button" class="pacom-btn pacom-btn--sm" data-test-group="${n(c.id)}" ${e.canEdit?"":'disabled title="需部署编辑权限"'}>组控测试</button>
        ${vr("dep-group-"+c.id,c.name,`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-group="${n(c.id)}" ${t}>编辑</button>
        <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-group="${n(c.id)}" ${t}>删除</button>`)}
      </div>
    </div>`};return`
    <input type="search" class="pacom-input" aria-label="搜索分组或成员" placeholder="搜索组名或成员" data-group-search value="${n(e.groupSearch)}">
    <div class="dep-group-columns">
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title" style="display:inline-flex; align-items:center; gap:6px;">
            <span>端侧蓝牙 Mesh 自治组（${l.length}）</span>
            ${In("端侧蓝牙 Mesh 自治组说明","用于照明与人感/光感本地自治联动，断网仍可端侧执行；系统会自动纳入本层蓝牙适配器或边缘网关以防状态漏报。")}
          </h2>
        </div>
        <div class="pacom-settings-card">
          ${l.length===0?`<div class="pacom-setting-row"><span class="pacom-row-sub">${o?"没有匹配的端侧自治分组":"本层暂无端侧自治分组"}</span></div>`:l.map(f).join("")}
        </div>
      </section>

      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title" style="display:inline-flex; align-items:center; gap:6px;">
            <span>云端业务分组（${i.length}）</span>
            ${In("云端业务分组说明","适用于空调、标牌或行政部门批控场景，无需依赖蓝牙 Mesh 配网，可供空间总览与智能策略复用。")}
          </h2>
        </div>
        <div class="pacom-settings-card">
          ${i.length===0?`<div class="pacom-setting-row"><span class="pacom-row-sub">${o?"没有匹配的云端业务分组":"本层暂无云端业务分组"}</span></div>`:i.map(f).join("")}
        </div>
      </section>
    </div>
    ${p?`<section class="dep-section-card"><h3>${n(p.name)} · 成员</h3>${p.deviceIds.map(c=>{const v=a.get(c);return v?`<div class="pacom-setting-row"><span>${n(v.name)} <small>${n(ya(v.connectivity,!!v.hardwareBinding).label)}</small></span><button class="pacom-btn" data-topo-jump="${n(c)}">定位设备</button></div>`:"<p>成员资料不可用</p>"}).join("")||"<p>尚未添加成员</p>"}</section>`:""}
  `}function vd(e){if(e.tree.projects.length===0)return rn(e.canEdit,e.caps.spatial,"waypoints");const t=e.floorDevices,a=t.filter(s=>s.category==="gateway"),o=t.filter(s=>s.connectivity==="online");return`<div class="dep-summary-strip"><span>网关 <b>${a.length}</b></span><span>关联末端 <b>${t.filter(s=>s.category!=="gateway"&&s.hardwareBinding).length}</b></span><span>无线末端 <b>${t.filter(s=>s.category!=="gateway"&&s.hardwareBinding&&ln(s)).length}</b> · 有线末端 <b>${t.filter(s=>s.category!=="gateway"&&s.hardwareBinding&&!ln(s)).length}</b></span><span>在线 <b>${o.length} / ${t.length}</b></span><span>基线 ${e.edgeSync.version>0?`v${e.edgeSync.version}`:"待建立"} · ${e.edgeSync.dirty||!e.edgeSync.lastSyncedAt?"待同步":"已同步"}<small>最近同步 ${n(e.edgeSync.lastSyncedAt||"暂无记录")}</small></span></div>
    ${ys("设备网络关系","topo-mode",[["mesh","硬件绑定"],["business","业务联动"]],e.topoMode)}
    ${e.meshFindings.length?`<div class="dep-section-card">${e.meshFindings.map(s=>`<p>${n(s.title)} ${s.deviceId?`<button class="pacom-btn" data-topo-jump="${n(s.deviceId)}">定位</button>`:""}</p>`).join("")}<button class="pacom-btn" data-clear-mesh-findings>清除结果</button></div>`:""}
    ${e.topoMode==="mesh"?rr(e):`<div class="dep-binding-graph">${e.groups.map(s=>`<div class="dep-graph-branch"><strong class="dep-graph-root">${n(s.name)}<small>${n(s.groupType)}</small></strong><ul class="dep-graph-targets">${s.deviceIds.map(l=>{const i=t.find(p=>p.id===l);return i?`<li><button class="dep-graph-node" data-topo-jump="${n(l)}">${n(i.name)}</button></li>`:"<li>成员资料不可用</li>"}).join("")}</ul></div>`).join("")||"<p>尚未登记业务分组</p>"}</div>`}`}function on(e,t,a){return e?t?"":`disabled title="${n(a)}"`:'disabled title="当前角色为只读权限"'}function fi(e){const t=[...new Set([e.province?.trim(),e.city?.trim()].filter(o=>!!o))];let a=e.address?.trim()??"";for(const o of t)a.startsWith(o)&&(a=a.slice(o.length).replace(/^[\s·，,]+/u,""));return[t.join(""),a].filter(Boolean).join(" · ")}function br(e,t,a){const o=[e.projectType?.trim(),fi(e)].filter(Boolean).join(" · ");return`<span class="dep-project-cover" aria-hidden="true">${e.imageUrl?`<img src="${n(e.imageUrl)}" alt="">`:_e("building-2",20)}</span>
    <span class="dep-project-root-copy"><strong class="dep-project-root-name">${n(e.name)}</strong>
      ${o?`<span class="pacom-row-sub dep-project-address">${n(o)}</span>`:""}
      <span class="pacom-row-sub dep-project-count">${a?"":"可见 "}${t} 栋楼宇</span></span>`}function gd(e,t){const{projects:a,buildings:o}=e.tree,s=new Map;for(const l of o)s.set(l.projectId,(s.get(l.projectId)??0)+1);return Ol("项目",a.map(l=>({id:l.id,name:l.name,search:[l.name,l.projectType,fi(l)].filter(Boolean).join(" "),html:`<button type="button" class="dep-project-card" data-global-space-pick="project:${n(l.id)}">
      ${br(l,s.get(l.id)??0,e.hasFullSpatialInventory)}</button>`})),t)}function bd(e,t,a,o="cards"){const{tree:s,canEdit:l,caps:i}=e;if(s.projects.length===0)return rn(l,i.spatial,"layers","deployment",e.hasFullSpatialInventory);const p=s.projects.find(f=>f.id===e.activeProjectId);if(e.viewScope.level==="all-projects"||!p)return gd(e,o);const g=s.buildings.filter(f=>f.projectId===p.id);if(e.projectDrill==="building"||e.projectDrill==="floor"){const f=g.find(c=>c.id===e.activeBuildingId)??g[0]??null;if(!f)return cl(e,p,g,o);if(e.session.scope.deploymentAccess==="project-directory"){const c=e.sortedBuildingFloors(f.id),v=e.projectDrill==="floor"&&c.find(y=>y.id===e.activeFloorId),w=vi(p.name,f.name,v?v.name:void 0);if(v){const y=s.zones.filter(S=>S.floorId===v.id);return w+'<h3 class="dep-project-root-name">功能区</h3>'+(y.length?'<ul class="pacom-list">'+y.map(S=>"<li>"+n(S.name)+"</li>").join("")+"</ul>":'<p class="pacom-row-sub">暂无可访问的功能区。</p>')}return w+'<h3 class="dep-project-root-name">楼层</h3>'+(c.length?c.map(y=>'<button type="button" class="dep-project-card" data-drill-floor-btn="'+n(y.id)+'">'+n(y.name)+"</button>").join(""):'<p class="pacom-row-sub">暂无可访问的楼层。</p>')}if(e.projectDrill==="floor"){const c=e.sortedBuildingFloors(f.id),v=c.find(w=>w.id===e.activeFloorId)??c[0]??null;if(v)return yd(e,p,f,c,v,t,a)}return hd(e,p,f)}return cl(e,p,g,o)}function hr(e,t,a){return a?e.managedFloorMode==="selected"?t.length?`指定楼层 · ${t.length>6?`${t.length} 个已建楼层`:t.map(o=>o.name).join("、")}`:"指定楼层 · 尚未添加":e.managedFloorMode?`整栋 · 地上 ${e.aboveFloors} 层${e.belowFloors>0?` · 地下 ${e.belowFloors} 层`:""}${e.hasRoof?" · 含 RF":""}`:`已建档 ${t.length} 层${t.some(o=>o.kind==="roof")?"（含 RF）":""} · 管理范围待确认`:`可见 ${t.length} 层${t.some(o=>o.kind==="roof")?"（含 RF）":""}`}function vi(e,t,a){return`<nav class="dep-project-location" aria-label="当前位置">
    <button type="button" class="dep-project-location-link" data-proj-drill="overview">${n(e)}</button>
    <span class="dep-project-location-sep" aria-hidden="true">›</span>
    ${a?`<button type="button" class="dep-project-location-link" data-proj-drill="building">${n(t)}</button><span class="dep-project-location-sep" aria-hidden="true">›</span><span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${n(a)}</span>`:`<span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${n(t)}</span>`}
  </nav>`}function cl(e,t,a,o){const{canEdit:s,caps:l}=e,i=s||!!e.session.scope.projectProfileWriteIds?.includes(t.id),p=on(i,l.updateProject,"待项目编辑接口对接"),g=on(s,l.spatial,"待后端空间建档接口对接"),f=on(s,l.createBuilding,"暂不支持创建楼宇与楼层"),c=Kc(t),v=e.hasProjectMap&&t.location?.confirmed&&Lo(t.location)&&Qn(t.location.crs),w=fi(t),y=e.hasFullSpatialInventory,S=!s||!l.createBuilding,I=t.description?.trim(),m=c?`<a href="${n(c)}" target="_blank" rel="noopener noreferrer">查看地图</a>`:v?`<details data-recorded-map><summary>查看地图</summary><span role="status"></span><figure hidden>
        <img alt="${n(t.name)}项目位置"><span aria-hidden="true" class="reg-map-pin">${_e("map-pin",20)}</span>
        <figcaption class="reg-map-attribution"></figcaption></figure></details>`:"";return`
    <section class="dep-project-config dep-project-config--overview" aria-label="项目资料与楼宇">

      <div class="dep-project-strip">
        <div class="dep-project-summary-row"><div class="dep-project-strip-main">
          ${br(t,a.length,y)}
        </div>
        <button type="button" class="dep-project-location-link dep-directory-back" data-global-space-pick="all">${_e("chevron-left",14)} 全部项目</button>
        ${i?`<button type="button" class="pacom-btn" data-open-edit-proj="1" ${p}>${_e("pencil",16)} 编辑项目</button>`:""}
        </div>
        <details class="dep-project-record"><summary><span>项目资料</span>${_e("chevron-down",16)}</summary>
          <dl>${w||m||t.location?`<dt>项目地址</dt><dd>${n(w)}${m}${t.location&&!t.location.confirmed?'<span class="pacom-row-sub">项目位置待核对</span>':""}</dd>`:""}
            <dt>项目时区</dt><dd>${t.timezone?n(Ql(t.timezone)):"尚未设置"}</dd>
            ${I?`<dt>项目说明</dt><dd class="dep-project-description">${n(I)}</dd>`:""}
          </dl></details>
      </div>
      ${a.length===0?`<section class="dep-first-project dep-first-building">
            <span class="dep-first-icon" aria-hidden="true">${_e("building-2",20)}</span>
            <h3>${y?"尚无楼宇":"暂无可访问的楼宇"}</h3>
            <p>${S?"请联系机构管理员核对楼宇访问范围。":y?"创建项目中的第一栋楼宇。":"可创建楼宇，或联系机构管理员核对现有楼宇的访问范围。"}</p>
            ${S?"":`<button type="button" class="pacom-btn" data-open-new-bld="1">${_e("plus",16)} 创建楼宇</button>`}
          </section>`:Ol("楼宇",a.map(d=>{const h=e.sortedBuildingFloors(d.id),L=d.managedFloorMode==="whole"&&y?hs(d,h):[],D=hr(d,h,y);return{id:d.id,name:d.name,search:[d.name,D].join(" "),html:`<button type="button" class="dep-project-card" data-drill-building="${n(d.id)}" aria-label="进入 ${n(d.name)} 楼层配置">
                <span class="dep-project-cover" aria-hidden="true">${d.imageUrl?`<img src="${n(d.imageUrl)}" alt="">`:_e("building-2",20)}</span>
                <span class="dep-project-root-copy"><strong class="dep-project-root-name">${n(d.name)}</strong>
                <span class="pacom-row-sub dep-project-address">${n(D)}</span></span></button>
                ${s?`<div class="dep-directory-actions">${L.length?`<button type="button" class="pacom-btn pacom-btn--ghost" data-fill-missing-floors="${n(d.id)}" ${g}>补齐 ${L.length} 个规划楼层</button>`:""}
                <button type="button" class="pacom-btn pacom-btn--ghost" data-edit-building="${n(d.id)}" ${g}>编辑</button></div>`:""}`}}),o,s?`<button type="button" class="pacom-btn" data-open-new-bld ${f}>${_e("plus",16)} 创建楼宇</button>`:"")}
    </section>
  `}function hd(e,t,a){const{canEdit:o,caps:s}=e,l=on(o,s.spatial,"待后端空间建档接口对接"),i=e.sortedBuildingFloors(a.id),p=i.filter(m=>!m.plan),g=p.length,f=g===1?p[0]:null,c=i.filter(m=>e.tree.zones.filter(d=>d.floorId===m.id).length===0).length,v=e.hasFullSpatialInventory&&a.managedFloorMode==="whole"?hs(a,i):[],w=i.filter(m=>!m.areaSqm),y=w.filter(m=>m.kind==="above"?!0:m.kind==="below"?e.batchAreaIncludeBelow:m.kind==="roof"?e.batchAreaIncludeRoof:!1),S=e.floorListSearch.trim().toLowerCase(),I=i.filter(m=>{if(e.floorListFilter==="missing_plan"&&m.plan||e.floorListFilter==="missing_zone"&&e.tree.zones.filter(d=>d.floorId===m.id).length>0)return!1;if(S){const d=e.tree.zones.filter(h=>h.floorId===m.id).map(h=>h.name).join(" ");if(!`${m.name} ${d}`.toLowerCase().includes(S))return!1}return!0});return`
    <div class="dep-project-config dep-project-config--building">
    <div class="dep-drill-bar">
      <div class="dep-project-heading-copy">
        ${vi(t.name,a.name)}
        <details class="dep-building-photo"><summary><span role="heading" aria-level="3">整栋楼宇图</span></summary>${a.imageUrl?`<img loading="lazy" src="${n(a.imageUrl)}" alt="${n(a.name)}整栋楼宇图">`:`<p class="pacom-row-sub">尚未上传楼宇图片。</p>${o&&s.spatial?`<button type="button" class="pacom-btn" data-edit-building="${n(a.id)}">上传楼宇图片</button>`:""}`}</details>
        <div class="dep-project-heading-meta">
        <span class="pacom-row-sub dep-project-managed-description">${n(hr(a,i,e.hasFullSpatialInventory))}</span>
        </div>
      </div>
      <div class="pacom-unified-head-actions">
        <div class="dep-row-menu-wrap dep-l2-more-wrap">
          <button type="button" class="pacom-square-icon-btn" data-toggle-l2-more="1" aria-haspopup="menu" aria-expanded="${e.l2MoreOpen}" aria-label="更多楼宇操作" title="更多楼宇操作">
            ${_e("more-horizontal",16)}
          </button>
          ${e.l2MoreOpen?`<div class="dep-row-menu" role="menu" style="min-width:148px;">
                   <button type="button" class="dep-row-menu-item" role="menuitem" data-edit-building="${n(a.id)}" ${l}>楼宇参数</button>
                   ${w.length>0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-batch-fill-area="${n(a.id)}" ${l}>批量填面积</button>`:""}
                   ${i.length>0&&v.length>0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-fill-missing-floors="${n(a.id)}" ${l}>补齐缺失 ${v.length} 层</button>`:""}
                   ${i.length>0&&g===0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-open-batch-modal="1" ${l}>批量替换底图</button>`:""}
                 </div>`:""}
        </div>
        ${i.length?`<button type="button" class="pacom-btn" data-open-new-floor="1" ${l}>新增楼层</button>`:""}
        ${f?`<label class="pacom-btn pacom-btn--primary dep-project-upload" style="opacity:${!o||!s.spatial?"0.45":"1"};">
                 <span>上传 ${n(f.name)} 底图</span>
                 <input type="file" class="dep-project-file-input" name="singleMissingPlan_${n(f.id)}" accept="image/*" data-upload-floor="${n(f.id)}" ${l} />
               </label>`:g>1?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-batch-modal="1" ${l}>批量上传底图</button>`:""}
      </div>
    </div>

    ${i.length===0?`
        <div class="dep-empty-card">
          <div class="dep-empty-icon">${_e("layers",20)}</div>
          <strong class="dep-empty-title">${n(a.name)} 暂无楼层</strong>
          <span class="pacom-row-sub">先添加需要管理的楼层，再上传对应的平面底图。</span>
          <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-floor="1" ${l}>新增楼层</button>
        </div>`:`
        <div class="pacom-log-toolbar">
          <div class="pacom-log-filters">
            <div class="pacom-tabs" role="tablist" aria-label="楼层筛选">
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorListFilter==="all"}" data-floor-list-filter="all">全部 ${i.length}</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorListFilter==="missing_plan"}" data-floor-list-filter="missing_plan">缺底图 ${g}</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorListFilter==="missing_zone"}" data-floor-list-filter="missing_zone">缺功能区 ${c}</button>
            </div>
            <input class="pacom-input" name="floorListSearch" style="width:220px;" data-floor-list-search placeholder="搜索楼层或功能区…" value="${n(e.floorListSearch)}" aria-label="搜索楼层或功能区" />
          </div>
        </div>

        ${e.batchAreaOpen?`<form data-apply-batch-area="${n(a.id)}" class="pacom-card" style="padding:14px 16px; gap:10px;">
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
                     <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${y.length===0||!o||!s.spatial?"disabled":""}>应用至 ${y.length} 个空缺层</button>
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
                ${I.length===0?'<tr><td colspan="6"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>当前筛选无匹配楼层</strong><span>可切换回「全部」查看已建楼层。</span></div></td></tr>':I.map(m=>{const d=e.tree.zones.filter(h=>h.floorId===m.id);return`
                            <tr style="cursor:pointer;" data-drill-floor="${n(m.id)}">
                              <td>
                                <div style="display:inline-flex; align-items:center; gap:8px;">
                                  <span class="pacom-dot ${m.plan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                  <strong>${n(m.name)}</strong>
                                </div>
                              </td>
                              <td><span class="pacom-row-sub">${m.areaSqm?`${m.areaSqm} m²`:"—"}</span></td>
                              <td><div class="dep-project-boundary-summary">${m.managementBoundary?.mode==="partial"?`<span>部分区域</span><span class="pacom-row-sub">${n(m.managementBoundary.areaName)}</span>${jn(m)?'<span class="pacom-badge pacom-badge--warning">边界待复核</span>':""}`:"<span>整层</span>"}</div></td>
                              <td>
                                <div style="display:inline-flex; align-items:center; gap:8px;">
                                  ${m.plan?`<button type="button" class="dep-floor-thumb" data-open-lightbox="1" data-lb-title="${n(a.name)} ${n(m.name)} 平面底图" data-lb-src="${n(m.plan.imageUrl)}" title="查看大图"><img src="${n(m.plan.imageUrl)}" alt="${n(m.name)}" /></button>
                                         <span class="pacom-badge ${e.planChangeAlerts[m.id]?"pacom-badge--warning":"pacom-badge--online"}">${e.planChangeAlerts[m.id]?"换图待核对":"已就绪"}</span>`:'<span class="pacom-badge pacom-badge--warning">待上传</span>'}
                                  <label class="pacom-btn pacom-btn--ghost pacom-btn--sm dep-project-upload" data-stop-row="1" style="opacity:${!o||!s.spatial?"0.45":"1"};">
                                    <span>${m.plan?"替换":"上传"}</span>
                                    <input type="file" class="dep-project-file-input" name="floorPlan_${n(m.id)}" accept="image/*" data-upload-floor="${n(m.id)}" ${l} />
                                  </label>
                                </div>
                              </td>
                              <td>
                                ${d.length>0?`<span>${d.length} 区</span> <span class="pacom-row-sub" style="margin-left:4px;">${n(d.slice(0,2).map(h=>h.name.replace(new RegExp(`^${m.name}\\s*`,"i"),"")).join("、"))}${d.length>2?"…":""}</span>`:'<span class="pacom-row-sub">未划分</span>'}
                              </td>
                              <td>
                                <div style="display:flex; justify-content:flex-end; gap:6px;">
                                  <button type="button" class="pacom-btn pacom-btn--sm" data-drill-floor-btn="${n(m.id)}">${o?"配置楼层":"查看楼层"}</button>
                                </div>
                              </td>
                            </tr>`}).join("")}
              </tbody>
            </table>
          </div>
          <div class="pacom-table-footer">
            <span>显示 ${I.length} / ${i.length} 层 ｜ 已传底图 ${i.length-g} 层</span>
          </div>
        </div>`}
    </div>
  `}function yd(e,t,a,o,s,l,i){const{canEdit:p,caps:g}=e,f=on(p,g.spatial,"待后端空间建档接口对接"),c=on(p,g.floorDocs,"待后端工程资料接口对接"),v=e.tree.zones.filter(h=>h.floorId===s.id),w=e.floorDocs.filter(h=>h.floorId===s.id),y=e.floorDevices.filter(h=>h.floorId===s.id),S=e.floorDeviceLoadState?.[s.id],I=ns(s.id,e.tree,e.session.scope,g.spatial,e.buildingDevicesByFloor.get(s.id),S),m=o.filter(h=>h.id!==s.id),d=p&&g.spatial;return`
    <div class="dep-project-config dep-project-config--floor">
    <div class="dep-drill-bar">
      <div class="dep-project-heading-copy">
        ${vi(t.name,a.name,s.name)}
        <div class="dep-project-heading-meta">
          <span class="pacom-row-sub">${s.plan?`底图 v${s.plan.planVersion}`:"待上传底图"} · ${v.length} 个功能区</span>
        </div>
      </div>
      ${s.plan?`<div class="pacom-unified-head-actions">
        <button type="button" class="pacom-btn" data-jump-floor-marking="${n(s.id)}">前往设备标记 →</button>
      </div>`:""}
    </div>

    <div class="dep-floor-workbench">
      <div class="dep-fit-area"><button type="button" class="dep-whole-building" data-return-whole aria-label="返回整栋楼宇" title="整栋楼宇">${_e("building-2",16)}</button>${lr(o,s.id,"drill-floor-btn")}${s.plan?Xc():""}</div>
      <button type="button" data-floor-inspector class="pacom-btn dep-inspector-switch" aria-expanded="true">收起详情</button>
      ${s.plan?l(s):""}
    <div class="dep-plan-preview-box" ${d?`data-single-floor-drop="${n(s.id)}"`:""}>
      ${s.plan?`<div class="dep-plan-toolbar">
        <button type="button" class="dep-plan-tool-btn" data-open-lightbox="1" data-lb-title="${n(a.name)} ${n(s.name)} 平面底图" data-lb-src="${n(s.plan.imageUrl)}">查看大图</button>
        <label class="dep-plan-tool-btn dep-project-upload" style="opacity:${d?"1":"0.45"};">
          <span>替换底图</span>
          <input type="file" class="dep-project-file-input" name="floorPlanDrop_${n(s.id)}" accept="image/*" data-upload-floor="${n(s.id)}" ${f} />
        </label>
        ${s.managementBoundary?.mode==="partial"||v.some(h=>h.outline)?"":`<button type="button" class="dep-plan-tool-btn" style="color:var(--pacom-status-critical);" data-clear-floor-plan="${n(s.id)}" ${f}>移除底图</button>`}
      </div>`:""}
      ${s.plan?i(s):`<div class="dep-plan-empty-drop">
               <div class="dep-empty-icon">${_e("upload",20)}</div>
               <strong role="heading" aria-level="3" style="font-size:14px; color:var(--pacom-text-primary);">${n(s.name)} 尚未上传平面底图</strong>
               <span class="pacom-row-sub">${d?"拖拽图片到此处，或选择文件。支持 WebP / PNG / JPG。":p?"底图上传功能暂不可用。":"可由具有编辑权限的成员上传底图。"}</span>
               ${d?`<label class="pacom-btn pacom-btn--primary dep-project-upload">
                 <span>选择平面图文件</span>
                 <input type="file" class="dep-project-file-input" name="floorPlanEmpty_${n(s.id)}" accept="image/*" data-upload-floor="${n(s.id)}" ${f} />
               </label>`:""}
             </div>`}
    </div>

    ${s.plan?"":l(s)}
    </div>

    <section class="pacom-section">
      <div class="pacom-section-head">
        <h2 class="pacom-section-title">楼层属性与空间划分</h2>
        <span class="pacom-row-sub">${S?.state==="loaded"?`已关联 ${y.length} 台设备`:"设备清单待核实"} ｜ ${v.length} 个功能区</span>
      </div>
      <div class="pacom-settings-card">
        <div class="pacom-setting-row pacom-setting-row--end">
          <form data-save-floor="${n(s.id)}" style="display:flex; align-items:flex-end; gap:12px; flex-wrap:wrap; flex:1;">
            <label class="dep-field" style="width:120px;">
              <span class="dep-field-label">楼层名称</span>
              <input class="pacom-input" name="fName" value="${n(s.name)}" required ${f} />
            </label>
            <label class="dep-field" style="width:150px;">
              <span class="dep-field-label">建筑面积 (m²)</span>
              <input class="pacom-input" name="fArea" type="number" step="0.1" value="${n(s.areaSqm??"")}" placeholder="选填" ${f} />
            </label>
            <button type="submit" class="pacom-btn" ${f}>保存属性</button>
          </form>
          <button type="button" class="pacom-btn pacom-btn--danger" data-delete-floor="${n(s.id)}" ${I?`disabled title="${n(I)}"`:""}>删除楼层</button>
        </div>

        <div class="pacom-setting-row" style="justify-content:space-between; gap:12px;">
          <div style="display:flex; align-items:center; gap:8px;">
            <div class="pacom-tabs" role="tablist" aria-label="楼层附属配置">
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorDetailTab==="zones"}" data-floor-detail-tab="zones">功能区（${v.length}）</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorDetailTab==="docs"}" data-floor-detail-tab="docs">工程资料（${w.length}）</button>
            </div>
            ${In("功能区与工程资料说明","功能区用于按办公区、实验区、会议室等逻辑范围归类设备与策略；跨楼层复用名称和类型，轮廓在各层图纸上分别绘制。")}
          </div>
          ${e.floorDetailTab==="zones"?v.length>0&&m.length>0?`<button type="button" class="pacom-btn" data-open-copy-zones="${n(s.id)}" ${f}>复用至其他层…</button>`:"":`<label class="pacom-btn" style="cursor:${!p||!g.floorDocs?"not-allowed":"pointer"}; opacity:${!p||!g.floorDocs?"0.45":"1"};">
                   <span>+ 关联文件</span>
                   <input type="file" name="attachDoc_${n(s.id)}" accept=".pdf,.xlsx,.xls,.csv,.doc,.docx,.dwg,.png,.jpg,.jpeg,.webp,.txt" data-attach-doc="${n(s.id)}" style="display:none;" ${c} />
                 </label>`}
        </div>

        ${e.floorDetailTab==="zones"?`
              ${v.length===0?`
                  <div class="pacom-setting-row" style="flex-direction:column; align-items:flex-start; gap:10px;">
                    <span class="pacom-row-sub">可用模板批量添加功能区名称，再在图上绘制轮廓。</span>
                    <div style="display:flex; flex-wrap:wrap; gap:8px;">
                      ${er.map(h=>`<button type="button" class="pacom-btn pacom-btn--sm" data-apply-zone-tpl="${n(h.key)}" data-tpl-floor="${n(s.id)}" ${f}>+ ${n(h.label)}</button>`).join("")}
                    </div>
                  </div>`:v.map(h=>e.editingZoneId===h.id?`
                            <form class="pacom-setting-row" style="gap:10px; justify-content:flex-start; align-items:flex-end;" data-save-edit-zone="${n(h.id)}" data-zone-floor="${n(s.id)}">
                              <label class="dep-field" style="width:220px;">
                                <span class="dep-field-label">功能区名称</span>
                                <input class="pacom-input" name="zName" maxlength="80" value="${n(h.name)}" required ${f} />
                              </label>
                              <label class="dep-field" style="width:140px;">
                                <span class="dep-field-label">空间类型</span>
                                <select class="pacom-select" name="zCat" ${f}>
                                  ${Object.keys(Hn).map(L=>`<option value="${L}" ${h.category===L?"selected":""}>${Hn[L]}</option>`).join("")}
                                </select>
                              </label>
                              <button type="submit" class="pacom-btn pacom-btn--primary" ${f}>保存</button>
                              <button type="button" class="pacom-btn" data-cancel-edit-zone="1">取消</button>
                            </form>`:`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">${n(h.name)} <span class="pacom-badge pacom-badge--neutral">${n(Hn[h.category]??h.category)}</span></span><span class="pacom-row-sub">${h.outline?Yn(h,s)?"轮廓待复核":"已绘制轮廓":"待绘制"}</span>
                              </div>
                              <div class="pacom-setting-control">
                                ${s.plan?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-zone-list-draw="${n(h.id)}" ${jn(s)?'disabled title="请先复核管理边界"':f}>${h.outline?Yn(h,s)?"复核轮廓":"编辑轮廓":"绘制轮廓"}</button>`:""}
                                <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-zone="${n(h.id)}" ${f}>编辑资料</button>
                                <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-zone="${n(h.id)}" ${f}>删除</button>
                              </div>
                            </div>`).join("")}
              <form class="pacom-setting-row" style="gap:10px; justify-content:flex-start; align-items:flex-end;" data-add-zone="${n(s.id)}">
                <label class="dep-field" style="width:240px;">
                  <span class="dep-field-label">新增功能区</span>
                  <input class="pacom-input" name="zoneName" maxlength="80" placeholder="如：${n(s.name)} 东侧实验区" required ${f} />
                </label>
                <label class="dep-field" style="width:140px;">
                  <span class="dep-field-label">空间类型</span>
                  <select class="pacom-select" name="zoneCat" ${f}>
                    ${Object.keys(Hn).map(h=>`<option value="${h}">${Hn[h]}</option>`).join("")}
                  </select>
                </label>
                <button type="submit" class="pacom-btn" ${f}>+ 添加功能区</button>
              </form>`:w.length===0?'<div class="pacom-setting-row"><span class="pacom-row-sub">本层暂无关联竣工图纸或设备手册，可点击右上角「+ 关联文件」挂载。</span></div>':w.map(h=>`
                    <div class="pacom-setting-row">
                      <div class="pacom-setting-meta">
                        <span class="pacom-setting-title">${n(h.name)}</span>
                        <span class="pacom-row-sub">${n(h.boundScope)} · ${h.planVersion?`关联底图 v${h.planVersion}`:"未记录底图版本"} ｜ ${n(h.size)} ｜ ${n(h.updatedAt)}</span>
                      </div>
                      <div class="pacom-setting-control">
                        <select class="pacom-select" name="docCat_${n(h.id)}" data-doc-category="${n(h.id)}" aria-label="资料分类" style="width:108px;" ${on(p,g.manageDocs,"待后端资料分类接口对接")}>
                          ${Pc.map(L=>`<option value="${L}" ${h.category===L?"selected":""}>${L}</option>`).join("")}
                        </select>
                        <button type="button" class="pacom-btn pacom-btn--sm" data-preview-doc="${n(h.id)}">${h.fileUrl?"打开":"查阅"}</button>
                        <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-doc="${n(h.id)}" ${on(p,g.manageDocs,"待后端工程资料删除接口对接")}>删除</button>
                      </div>
                    </div>`).join("")}
      </div>
    </section>
    </div>
  `}function Wo(e,t,a){const o=e.projects.find(i=>i.id===t?.projectId);if(!o)return{level:"overview",projectId:(e.projects.find(p=>p.id===a)??e.projects[0])?.id??""};const s=e.buildings.find(i=>i.id===t?.buildingId&&i.projectId===o.id);if(!s||t?.level==="overview")return{level:"overview",projectId:o.id};const l=e.floors.find(i=>i.id===t?.floorId&&i.buildingId===s.id);return!l||t?.level!=="floor"?{level:"building",projectId:o.id,buildingId:s.id}:{level:"floor",projectId:o.id,buildingId:s.id,floorId:l.id}}function Pn(e,t){return e.querySelector(`[name="${t}"]`)?.value??""}function $d(e,t){const a=e.querySelector('[name="bFloorMode"]:checked')?.value;return{name:Pn(e,"bName"),area:Pn(e,"bArea"),stdFloorArea:Pn(e,"bStdFloorArea"),above:Pn(e,"bAbove"),below:Pn(e,"bBelow"),hasRoof:e.querySelector('[name="bRoof"]')?.checked??!1,floorMode:a==="whole"||a==="selected"?a:"",selectedFloors:Pn(e,"bSelectedFloors"),imageUrl:t}}function dl(e,t){const a=e.name.trim(),o=e.area.trim()?Number(e.area):null;if(!a||o!==null&&(!Number.isFinite(o)||o<0))return null;const s={};if(a!==t.name.trim()&&(s.name=a),o!==(t.areaSqm??null)&&(s.areaSqm=o),e.imageUrl&&e.imageUrl!==t.imageUrl&&(s.imageUrl=e.imageUrl),t.managedFloorMode!=="selected"&&(e.above!==String(t.aboveFloors)||e.below!==String(t.belowFloors)||e.hasRoof!==t.hasRoof)){const l=Number(e.above),i=Number(e.below);if(!e.above.trim()||!e.below.trim()||!Number.isInteger(l)||l<0||l>Qt.above||!Number.isInteger(i)||i<0||i>Qt.below||!(l||i||e.hasRoof))return null;l!==t.aboveFloors&&(s.aboveFloors=l),i!==t.belowFloors&&(s.belowFloors=i),e.hasRoof!==t.hasRoof&&(s.hasRoof=e.hasRoof)}return s}function po(e,t){e.selected=t,e.insertAfter=void 0;const a=e.vertices[t];a&&(e.cursor={...a})}function wd(e,{floor:t,zones:a}){const o=a.find(s=>s.id===e.id);return(!e.id||!!o)&&e.revision===(o?.revision??0)&&e.planVersion===t.plan?.planVersion&&e.boundaryRevision===(t.managementBoundary?.revision??0)}const Bn=e=>Math.round(Math.max(0,Math.min(1,e))*1e4)/1e4,Sd={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},Zo=e=>`left:${e.x*100}%;top:${e.y*100}%`;function xd(){const e=new Map,t=new Map;function a(l,i){if(!l.plan)return;const p=structuredClone(i?.outline?.vertices??[]);e.set(l.id,{id:i?.id,name:i?.name??"",category:i?.category??"office",revision:i?.revision??0,planVersion:l.plan.planVersion,boundaryRevision:l.managementBoundary?.revision??0,vertices:p,history:[],selected:-1,cursor:p.at(-1)??{x:.5,y:.5},saving:!1,error:""}),i&&t.set(l.id,i.id)}function o(l){const{floor:i,zones:p,devices:g,canWrite:f}=l;if(!i.plan)return"";const c=e.get(i.id),v=c&&f(c.id)?c:void 0,w=p.find(h=>h.id===t.get(i.id)),y=jn(i),S=!!(v&&(v.conflict||!wd(v,l))),I=!!v&&!S,m=p.filter(h=>h.outline).length,d=v?.saving?" disabled":"";return`<section class="dep-zone-studio" data-zone-workspace="${n(i.id)}" aria-label="楼层功能区图纸">
      <div class="dep-zone-tools">
        ${v?`<strong role="heading" aria-level="3">${v.id?"编辑功能区":"绘制功能区"}</strong>`:`${p.length>6?'<input class="pacom-input" type="search" placeholder="搜索功能区" aria-label="搜索本层功能区" data-zone-search>':""}<label class="dep-zone-choice">功能区
          <select class="pacom-select" data-zone-choice>
            <option value="">全部功能区（${p.length}）</option>
            ${p.map(h=>`<option value="${n(h.id)}"${h.id===w?.id?" selected":""}>${n(h.name)}${h.outline?Yn(h,i)?" · 待复核":"":" · 待绘制"}</option>`).join("")}
          </select></label>
          ${w&&f(w.id)?`<button type="button" class="pacom-btn" data-zone-edit${y?" disabled":""}>${w.outline?Yn(w,i)?"复核轮廓":"编辑轮廓":"绘制轮廓"}</button>
            <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-remove>删除功能区</button>`:""}
          ${f()?`<button type="button" class="pacom-btn" data-zone-new${y?" disabled":""}>绘制功能区</button>`:""}`}
      </div>
      ${I?`<div class="dep-zone-tools">
        <label class="dep-boundary-field"><span>功能区名称</span><input class="pacom-input" maxlength="80" data-zone-name value="${n(v.name)}"${d}></label>
        <label class="dep-boundary-field"><span>空间类型</span><select class="pacom-select" data-zone-type${d}>${Object.entries(Hn).map(([h,L])=>`<option value="${h}"${v.category===h?" selected":""}>${L}</option>`).join("")}</select></label>
      </div>`:""}
      <div class="dep-zone-paper"><div class="dep-zone-image">
        <img src="${n(i.plan.imageUrl)}" alt="${n(i.name)} 平面底图" draggable="false">
        ${mi(i,p,{selectedId:w?.id,omitId:I?v.id:void 0,action:v?void 0:"pick-zone",labels:!v})}
        ${g.filter(h=>h.floorId===i.id&&h.planPoint).map(h=>`<span class="dep-zone-device" data-zone-device="${n(h.id)}" style="${Zo(h.planPoint)}" title="${n(h.name)}"></span>`).join("")}
        ${I?`<div class="dep-zone-draw" data-zone-canvas tabindex="0" aria-label="功能区图纸。方向键移动光标，回车落点。">
          <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true"><polygon class="plan-zone-shape is-selected" data-zone-line /></svg>
          <div data-zone-handles aria-hidden="true"></div><span class="dep-zone-cursor" data-zone-cursor></span>
        </div>`:""}
      </div></div>
      ${S?`<p role="status">图纸、边界或功能区已更新。请重新载入后核对轮廓。</p>
        <div class="dep-zone-tools"><button type="button" class="pacom-btn" data-zone-reload>载入最新图纸</button><button type="button" class="pacom-btn" data-zone-cancel>取消</button></div>`:""}
      ${I?`<p class="pacom-row-sub">沿边线依次点选顶点。可拖动顶点，或选中顶点后在图上点选新位置。键盘用方向键移动，回车落点。</p>
        <div class="dep-zone-tools">
          <select class="pacom-select" data-zone-vertex aria-label="选择要编辑的顶点"${d}></select>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-insert${d}>在其后加点</button>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-drop-vertex${d}>删除顶点</button>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-undo${d}>撤销</button>
          <span class="pacom-row-sub" data-zone-count aria-live="polite"></span>
        </div>
        <p class="dep-boundary-error" role="status" data-zone-error></p>
        <div class="dep-zone-tools dep-zone-commit"><button type="button" class="pacom-btn" data-zone-cancel${d}>取消</button>
          <button type="button" class="pacom-btn pacom-btn--primary" data-zone-save>${v.saving?"保存中…":"保存功能区"}</button></div>`:!S&&(y||m<p.length)?`<p class="pacom-row-sub">${y?"请先在管理边界中复核新图纸，再编辑功能区。":`本层有 ${p.length-m} 个功能区待绘制。`}</p>`:""}
    </section>`}function s(l,i,p){const{floor:g,zones:f}=i,c=l.querySelector("[data-zone-workspace]");if(!c||c.dataset.zoneWorkspace!==g.id)return;const v=N=>c.querySelector(N),w=N=>{c.isConnected&&(c.outerHTML=o(i),s(l,i,p),l.querySelector(N)?.focus())},y=N=>{t.set(g.id,N),w("[data-zone-choice]")};v("[data-zone-search]")?.addEventListener("input",N=>{const z=N.currentTarget.value.trim().toLowerCase();c.querySelectorAll("[data-zone-choice] option").forEach(G=>{G.hidden=!!G.value&&!G.text.toLowerCase().includes(z)})}),v("[data-zone-choice]")?.addEventListener("change",N=>y(N.currentTarget.value)),c.querySelectorAll("[data-pick-zone]").forEach(N=>N.addEventListener("click",()=>y(N.dataset.pickZone)));const S=f.find(N=>N.id===t.get(g.id));v("[data-zone-new]")?.addEventListener("click",()=>{a(g),w("[data-zone-name]")}),v("[data-zone-edit]")?.addEventListener("click",()=>{a(g,S),w("[data-zone-name]")}),v("[data-zone-remove]")?.addEventListener("click",()=>{S&&p.remove(S)}),v("[data-zone-cancel]")?.addEventListener("click",()=>{e.delete(g.id),w("[data-zone-choice]")}),v("[data-zone-reload]")?.addEventListener("click",async()=>{e.delete(g.id),await p.reload()});const I=e.get(g.id),m=v("[data-zone-canvas]");if(!I||!m)return;const d=I,h=v("[data-zone-vertex]"),L=v("[data-zone-save]"),D=v("[data-zone-name]"),K=v("[data-zone-type]"),Z=v("[data-zone-drop-vertex]"),ee=v("[data-zone-insert]"),ae=v("[data-zone-undo]"),H=v("[data-zone-handles]"),oe=v("[data-zone-line]"),fe=v("[data-zone-cursor]"),Ce=v("[data-zone-error]"),ve=v("[data-zone-count]");function je(N){oe.setAttribute("points",si(N)),H.innerHTML=N.map((z,G)=>`<i class="dep-zone-handle${G===d.selected?" is-selected":""}" style="${Zo(z)}"></i>`).join(""),fe.style.cssText=Zo(d.cursor)}function Oe(){je(d.vertices);const N=d.insertAfter===void 0?"新增顶点":`在顶点 ${d.insertAfter+1} 后新增`;h.innerHTML=`<option value="-1">${N}</option>`+d.vertices.map((G,$e)=>`<option value="${$e}">顶点 ${$e+1}</option>`).join(""),h.value=String(d.selected),Z.disabled=d.saving||d.selected<0,ee.disabled=Z.disabled||d.vertices.length>=bo,ae.disabled=d.saving||!d.history.length,ve.textContent=`${d.vertices.length} 个顶点`;const z=_r(g,f,d.vertices,d.id);Ce.textContent=d.error||(d.vertices.length>=3?z:""),Ce.hidden=!Ce.textContent,L.disabled=d.saving||!d.name.trim()||!!z}function me(N,z){d.history.push(d.vertices),d.vertices=N,po(d,z),d.error="",Oe()}function ke(N){if(!d.saving)if(d.cursor=N,d.selected>=0){const z=d.vertices[d.selected];(z.x!==N.x||z.y!==N.y)&&me(d.vertices.map((G,$e)=>$e===d.selected?N:G),d.selected)}else if(d.vertices.length<bo){const z=[...d.vertices];z.splice(d.insertAfter===void 0?z.length:d.insertAfter+1,0,N),me(z,-1)}else d.error=`最多可绘制 ${bo} 个顶点。`,Oe()}const P=N=>{const z=m.getBoundingClientRect();return{x:Bn((N.clientX-z.left)/z.width),y:Bn((N.clientY-z.top)/z.height)}};let M;m.addEventListener("pointerdown",N=>{if(N.button!==0||d.saving||M)return;N.preventDefault(),m.focus({preventScroll:!0});const z=P(N),G=m.getBoundingClientRect();let $e=-1,Me=N.pointerType==="touch"?13:8;d.vertices.forEach((Xe,ne)=>{const ce=Math.hypot((z.x-Xe.x)*G.width,(z.y-Xe.y)*G.height);ce<Me&&($e=ne,Me=ce)}),$e>=0&&po(d,$e),M={id:N.pointerId,vertex:$e,x:N.clientX,y:N.clientY},m.setPointerCapture(N.pointerId),Oe()}),m.addEventListener("pointermove",N=>{if(M?.id!==N.pointerId||M.vertex<0)return;const z=P(N);je(d.vertices.map((G,$e)=>$e===M.vertex?z:G))}),m.addEventListener("pointerup",N=>{if(M?.id!==N.pointerId)return;const z=Math.hypot(N.clientX-M.x,N.clientY-M.y)>2;M.vertex<0||z?ke(P(N)):Oe(),M=void 0}),m.addEventListener("pointercancel",()=>{M=void 0,Oe()}),m.addEventListener("keydown",N=>{if(d.saving)return;const z=Sd[N.key];if(z){N.preventDefault();const G=N.shiftKey?.05:.01;d.cursor={x:Bn(d.cursor.x+z[0]*G),y:Bn(d.cursor.y+z[1]*G)},fe.style.cssText=Zo(d.cursor)}else(N.key==="Enter"||N.key===" ")&&(N.preventDefault(),ke({...d.cursor}))}),h.addEventListener("change",()=>{po(d,Number(h.value)),Oe(),m.focus()}),D.addEventListener("input",()=>{d.name=D.value,Oe()}),K.addEventListener("change",()=>{d.category=K.value}),ee.addEventListener("click",()=>{const N=d.selected,z=d.vertices[N],G=d.vertices[(N+1)%d.vertices.length];po(d,-1),d.insertAfter=N,d.cursor={x:Bn((z.x+G.x)/2),y:Bn((z.y+G.y)/2)},Oe(),m.focus()}),Z.addEventListener("click",()=>{me(d.vertices.filter((N,z)=>z!==d.selected),-1),m.focus()}),ae.addEventListener("click",()=>{d.vertices=d.history.pop(),po(d,-1),d.error="",Oe(),m.focus()}),L.addEventListener("click",async()=>{if(!(L.disabled||d.saving)){d.saving=!0;for(const N of c.querySelectorAll("input,select,button"))N.disabled=!0;L.textContent="保存中…";try{const N=await p.save({id:d.id,name:d.name.trim(),category:d.category,floorId:g.id,expectedRevision:d.revision,drawing:{vertices:structuredClone(d.vertices),expectedPlanVersion:d.planVersion,expectedBoundaryRevision:d.boundaryRevision}});e.get(g.id)===d&&e.delete(g.id),t.set(g.id,N.id),p.saved(N)}catch(N){d.saving=!1,d.conflict=[404,409,412].includes(Number(N?.status))||/^(404|409|412) /.test(String(N instanceof Error?N.message:N)),d.error=(N instanceof Error?N.message:String(N)).replace(/^\d{3} [A-Z_]+: /,""),c.isConnected?w(d.conflict?"[data-zone-reload]":"[data-zone-name]"):l.querySelector("[data-zone-workspace]")?.dataset.zoneWorkspace===g.id&&await p.reload()}}}),Oe()}return{render:o,bind:s,open(l,i){e.has(l.id)||a(l,i)},removed(l,i){e.get(l)?.id===i&&e.delete(l),t.get(l)===i&&t.delete(l)}}}const Go=e=>Math.round(Math.max(0,Math.min(1,e))*1e4)/1e4;function yr(e,t){const a=e.map(({x:i,y:p})=>`${i*1e3},${p*1e3}`).join(" "),o=e.length>=3?`<polygon class="dep-boundary-outline" points="${a}"/>`:`<polyline class="dep-boundary-outline" points="${a}"/>`,s=e.map(({x:i,y:p})=>`<circle class="dep-boundary-vertex" cx="${i*1e3}" cy="${p*1e3}" r="7" />`).join(""),l=t?`<circle class="dep-boundary-cursor" cx="${t.x*1e3}" cy="${t.y*1e3}" r="12" />`:"";return o+s+l}function os(e){return!e.saving&&(e.mode==="whole"||e.areaName.trim().length>0&&e.areaName.trim().length<=80&&Zs(e.vertices))}function pl(e){const t=e.managementBoundary,a=t?.mode==="partial"?structuredClone(t.vertices):[];return{expectedPlanVersion:e.plan?.planVersion??0,expectedBoundaryRevision:t?.revision??0,mode:e.plan?"partial":"whole",areaName:t?.mode==="partial"?t.areaName:"",vertices:structuredClone(a),saving:!1,error:""}}function $r(e,t){return t.expectedPlanVersion===(e.plan?.planVersion??0)&&t.expectedBoundaryRevision===(e.managementBoundary?.revision??0)}function kd(e,t){if(!$r(e,t))return`<div class="dep-boundary-editor">
      <p role="status">楼层图纸或管理边界已变更。请在最新图纸上重新核对后保存。</p>
      <button type="button" class="pacom-btn" data-boundary-reset>载入最新版本</button>
      <button type="button" class="pacom-btn pacom-btn--ghost" data-boundary-cancel>取消</button>
    </div>`;const o=t.mode==="partial",s=t.saving?" disabled":"";return`<div class="dep-boundary-editor">
    <label class="dep-boundary-field">
      <span>管理方式</span>
      <select class="pacom-select" data-boundary-mode${s}>
        <option value="whole"${o?"":" selected"}>整层</option>
        <option value="partial"${o?" selected":""}${e.plan?"":" disabled"}>部分区域</option>
      </select>
    </label>
    ${o&&e.plan?`
      <label class="dep-boundary-field">
        <span>区域名称</span>
        <input class="pacom-input" data-boundary-name maxlength="80" value="${n(t.areaName)}"${s} />
      </label>
      <p class="pacom-row-sub" data-boundary-instructions>在图纸上依次点选至少三个顶点。键盘聚焦图纸后，用方向键移动，回车添加。</p>
      <div class="dep-boundary-viewport">
        <div class="dep-boundary-map">
          <img src="${n(e.plan.imageUrl)}" alt="${n(e.name)} 楼层图" />
          <svg data-boundary-canvas viewBox="0 0 1000 1000" preserveAspectRatio="none" tabindex="0" aria-label="管理边界图纸。方向键移动，回车添加顶点。">${yr(t.vertices)}</svg>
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
    <p class="dep-boundary-error" data-boundary-error role="alert"${t.error?"":" hidden"}>${n(t.error)}</p>
    <div class="dep-boundary-actions">
      <button type="button" class="pacom-btn" data-boundary-cancel${s}>取消</button>
      <button type="button" class="pacom-btn pacom-btn--primary" data-boundary-save${os(t)?"":" disabled"}>${t.saving?"保存中…":"保存管理边界"}</button>
    </div>
  </div>`}function Id(){const e=new Map;function t(o,s){const l=o.managementBoundary,i=s?e.get(o.id):void 0,p=jn(o),g=l?.mode==="partial"?`${l.areaName} · 部分区域${p?" · 待复核":""}`:"整层";return`<section class="pacom-settings-card dep-boundary-panel" data-floor-management-boundary="${n(o.id)}" data-boundary-plan-version="${o.plan?.planVersion??0}" data-boundary-revision="${l?.revision??0}" aria-label="管理边界">
      <div class="dep-boundary-heading">
        <div>
          <h3>管理边界</h3>
          <p class="pacom-row-sub">${n(g)}</p>
        </div>
        ${!i&&s&&o.plan?`<button type="button" class="pacom-btn" data-boundary-open>${p?"复核边界":"设置边界"}</button>`:""}
      </div>
      ${o.plan?"":'<p class="pacom-row-sub">上传楼层图后可设置部分区域。</p>'}
      ${p&&!i?'<p class="pacom-row-sub">图纸已更换，复核前暂停设备与灯点落图。</p>':""}
      ${i?kd(o,i):""}
    </section>`}function a(o,s,l,i){const p=o.querySelector("[data-floor-management-boundary]");if(!p||p.dataset.floorManagementBoundary!==s.id||!l)return;function g(D){p?.isConnected&&(p.outerHTML=t(s,l),a(o,s,l,i),D&&o.querySelector(D)?.focus())}p.querySelector("[data-boundary-open]")?.addEventListener("click",()=>{e.set(s.id,pl(s)),g("[data-boundary-mode]")}),p.querySelector("[data-boundary-reset]")?.addEventListener("click",()=>{e.set(s.id,pl(s)),g("[data-boundary-mode]")}),p.querySelector("[data-boundary-cancel]")?.addEventListener("click",()=>{e.delete(s.id),g("[data-boundary-open]")});const f=e.get(s.id);if(!f||!$r(s,f))return;const c=f,v=p.querySelector("[data-boundary-canvas]"),w=p.querySelector("[data-boundary-save]"),y=p.querySelector("[data-boundary-undo]"),S=p.querySelector("[data-boundary-count]"),I=p.querySelector("[data-boundary-error]");let m=c.vertices.at(-1)??{x:.5,y:.5},d=!1;function h(){v&&(v.innerHTML=yr(c.vertices,d?m:void 0)),w&&(w.disabled=!os(c)),y&&(y.disabled=!c.vertices.length||c.saving),S&&(S.textContent=`${c.vertices.length} 个顶点`),I&&(I.textContent=c.error,I.hidden=!c.error)}function L(D){c.saving||(c.vertices.length>=bo?c.error=`边界最多可添加 ${bo} 个顶点。`:(c.vertices.push(D),c.error=c.vertices.length>=3&&!Zs(c.vertices)?"边线交叉、重合或无法围成有效区域。请撤销上一步或继续调整。":""),h())}p.querySelector("[data-boundary-mode]")?.addEventListener("change",D=>{c.mode=D.currentTarget.value==="whole"?"whole":"partial",c.error="",g("[data-boundary-mode]")}),p.querySelector("[data-boundary-name]")?.addEventListener("input",D=>{c.areaName=D.currentTarget.value,w&&(w.disabled=!os(c))}),p.querySelector("[data-boundary-redraw]")?.addEventListener("click",()=>{c.vertices=[],c.error="",h(),v?.focus()}),y?.addEventListener("click",()=>{c.vertices.pop(),c.error=c.vertices.length>=3&&!Zs(c.vertices)?"请继续调整边界顶点。":"",h(),y.disabled&&v?.focus()}),v?.addEventListener("click",D=>{const K=v.getBoundingClientRect();!K.width||!K.height||(m={x:Go((D.clientX-K.left)/K.width),y:Go((D.clientY-K.top)/K.height)},L(m))}),v?.addEventListener("focus",()=>{d=!0,h()}),v?.addEventListener("blur",()=>{d=!1,h()}),v?.addEventListener("keydown",D=>{if(c.saving)return;if(D.key==="Enter"||D.key===" "){D.preventDefault(),L({...m});return}const Z={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[D.key];if(!Z)return;D.preventDefault();const ee=D.shiftKey?.05:.01;m={x:Go(m.x+Z[0]*ee),y:Go(m.y+Z[1]*ee)},h()}),w?.addEventListener("click",async()=>{if(!os(c))return;c.saving=!0,g();let D;try{D=await i({floorId:s.id,expectedPlanVersion:c.expectedPlanVersion,expectedBoundaryRevision:c.expectedBoundaryRevision,boundary:c.mode==="whole"?{mode:"whole"}:{mode:"partial",areaName:c.areaName.trim(),vertices:structuredClone(c.vertices)}}),e.get(s.id)===c&&e.delete(s.id)}catch(H){c.error=(H instanceof Error?H.message:String(H)).replace(/^\d{3} [A-Z_]+: /,""),c.saving=!1}const K=o.querySelector("[data-floor-management-boundary]");if(!K||K.dataset.floorManagementBoundary!==s.id)return;const Z=Number(K.dataset.boundaryPlanVersion),ee=Number(K.dataset.boundaryRevision);if(Z!==c.expectedPlanVersion||ee!==c.expectedBoundaryRevision&&ee!==D?.managementBoundary?.revision)return;const ae=D??s;K.outerHTML=t(ae,l),a(o,ae,l,i),o.querySelector(D?"[data-boundary-open]":"[data-boundary-save]")?.focus()})}return{render:t,bind:a}}function ul(e,t){const a=t?`${t}：`:"",{status:o,detail:s}=ha(e);return o==="forbidden"?{state:"forbidden",message:`${a}无权查看设备列表（403）`}:{state:"error",message:`${a}设备列表加载失败：${s}`}}function Xa(e,t,a){return e?t?"":`disabled title="${n(a)}"`:'disabled title="当前角色为只读权限"'}function Os(){return{imageSequence:0,readingImage:!1,saving:!1}}const jd="pacom.web.deployState.v2";function Ed(e){try{if(sa.tab){const t=sa.tab.getItem(e);if(t)return JSON.parse(t)}}catch{}return{}}async function Ld(e,t,a,o,s,l=new Map){let i=a;const p=Rc(t),g=ui(e),f=Id(),c=xd(),v=[jd,t.mode,t.getActiveOrganizationId?.()||i.orgId||"",i.userId].map(encodeURIComponent).join(":"),w=Ed(v),y=new URLSearchParams(window.location.hash.split("?")[1]??""),S=y.get("sec"),I=y.get("floor");let m=S?S==="floorplan"||S==="devices"?"device_marking":S==="inventory"?"device_list":S==="groups"?"device_groups":S==="network"||S==="network_topo"?"device_network":S==="connections"?"connections":S==="overview"||S==="acceptance"?"acceptance":"project_config":w.activeNav??"project_config";const d=i.scope.deploymentAccess==="project-directory";d&&(m="project_config");let h=S==="floors"?"floor":S==="buildings"?"building":!S&&w.projectDrill?w.projectDrill:"overview",L=Wa();const D=Jn();let K;const Z=new Map;for(const[E,C]of Object.entries(w.directories??{}))!C||!["cards","list","map"].includes(C.mode)||typeof C.query!="string"||!["default","name","reverse"].includes(C.sort)||Z.set(E,{mode:C.mode,query:C.query,sort:C.sort,selectedId:typeof C.selectedId=="string"?C.selectedId:void 0,scrollTop:Number.isFinite(C.scrollTop)?C.scrollTop:0});let ee=!0,ae,H,oe=!1,fe=!0,Ce=m;const ve=[v,i.orgId??"","created-project"].map(encodeURIComponent).join(":");let je,Oe=!1,me="";try{const E=JSON.parse(sa.tab.getItem(ve)??"null");typeof E?.id=="string"&&typeof E.name=="string"&&(je=E)}catch{}let ke=je?{projects:[],buildings:[],floors:[],zones:[]}:await t.getSpatialTree(),P=Ha(ke,i.scope);function M(E,C){const{scope:Ie}=i;if(d||i.role!=="org_admin"||Ie.allowedZoneIds?.length)return!1;const te=new Set(Ie.allowedProjectIds),Ze=new Set(Ie.allowedBuildingIds),pt=new Set(Ie.allowedFloorIds);if(!E&&!C&&ke.projects.some(Ke=>!te.has(Ke.id)))return!1;const bt=ke.buildings.filter(Ke=>(!E||Ke.id===E)&&(!C||Ke.projectId===C));if(bt.some(Ke=>!te.has(Ke.projectId)||!Ze.has(Ke.id)))return!1;const et=new Set(bt.map(Ke=>Ke.id));return ke.floors.every(Ke=>!et.has(Ke.buildingId)||pt.has(Ke.id))}function N(){const E=new Set(P.floors.map(C=>C.id));for(const C of l.keys())(!i.scope.canEditDeployment||!E.has(C))&&l.delete(C)}N();let z=[];const G=new Map;let $e={},Me={};const Xe=new Map;let ne=[],ce={};const Je=()=>({version:0,dirty:!0,lastSyncedAt:null});let qe=Je(),F={};const q=new Map,Y=new Set,Se=new Set,Q=new Set;let ye=[],re=[],Ve=[],Ae=new Set,Te=[],we={},Ne={},B={},j={},pe=new Set;const _=new Map;let X=0,Re=!1;const rt=y.get("scope"),Qe=Zr()?L.level==="all-projects"?L:{level:"project",projectId:L.projectId}:void 0,nt=rt?li(rt):Qe??w.workScope,$=nt&&nt.level!=="all-projects"&&!P.projects.some(E=>E.id===nt.projectId)?{level:"all-projects"}:nt;L=Ka(P,$,w.activeProjectId);const A=w.reviewScope,R=L.level!=="all-projects"&&A&&A.level!=="all-projects"&&A.projectId===L.projectId;let O=!rt&&R?Ka(P,A):L;(m==="connections"||m==="acceptance")&&(L=O),!rt&&!I&&m==="project_config"&&!S&&w.projectLocation?.projectId!==(L.level==="all-projects"?"":L.projectId)&&(h="overview");const le=L.level!=="all-projects"?L.projectId:"",Ee=L.level==="building"||L.level==="floor"?L.buildingId:"",Pe=L.level==="floor"?L.floorId:"",He=I?P.floors.find(E=>E.id===I):null,ct=He?P.buildings.find(E=>E.id===He.buildingId):null,mt=!!(I&&(!ct||!P.projects.some(E=>E.id===ct.projectId)));mt&&(m="project_config",h="overview");let Le=mt?"":ct?.projectId??le,be=(mt?void 0:ct?.id)??(Ee&&P.buildings.some(E=>E.id===Ee&&E.projectId===Le)?Ee:w.activeBuildingId&&P.buildings.some(E=>E.id===w.activeBuildingId&&E.projectId===Le)?w.activeBuildingId:P.buildings.find(E=>E.projectId===Le)?.id??""),Ue=(mt?void 0:He?.id)??(Pe&&P.floors.some(E=>E.id===Pe&&E.buildingId===be)?Pe:w.activeFloorId&&P.floors.some(E=>E.id===w.activeFloorId&&E.buildingId===be)&&h==="floor"&&m==="project_config"?w.activeFloorId:"");He&&ct&&!mt&&(L={level:"floor",projectId:ct.projectId,buildingId:ct.id,floorId:He.id},(m==="connections"||m==="acceptance")&&(O=L)),!mt&&typeof history<"u"&&history.state?.deploymentScopeRoute===window.location.hash&&sn(L);let ft="all",wt="",ea=w.projectLocation;const Nt=new Map;let Yt,Ft,Rt=!1,da=!1,Ea=!1,Fa=!1,Pt=y.get("tab")==="docs"?"docs":"zones",Ht=null,_a="device",La="",fa="",Mt="all",pa=!1,Bt=!1,aa="binding",gt=null,W=null;const he=new Map;let ie=!1,se=!1,J=1,b=0,k=0,U=y.get("tab")==="topology"?"topology":"list",de="",ue=null,Be="",Ge="all",st="all",yt="mesh",ot=[],ge=y.get("tab")==="topology"?"topology":"list",at="",Ye="all",$t=null,ht=null,Vt=null,Xt=!1,cn=y.get("tab")==="history"?"history":"checks",gi="all",ua=null,Ot="",Gt=null,En=!je&&y.get("new")==="project"&&i.scope.canEditDeployment&&p.spatial;if(y.has("new")){const E=new URL(window.location.href);y.delete("new");const C=y.toString();E.hash="deployment"+(C?"?"+C:""),history.replaceState(history.state,"",E)}let dn=En?Ps():void 0,Ln;En&&(m="project_config",h="overview");let Ct=Os(),eo=!1,Co=!1,Da=null,Za=null,qo=!1,$s=null,pn=!1,to=!1,va=[],un=!1,ao=[];const no=w.markingOrigin;if(m==="device_marking"&&(!S||I===w.activeFloorId)&&no?.userId===i.userId&&no.orgId===t.getActiveOrganizationId?.()&&no.level==="floor"&&no.projectId===Le){const E=Wo(P,no,Le),C=P.floors.find(Ie=>Ie.id===E.floorId&&i.scope.allowedFloorIds.includes(Ie.id));C&&(Gt={nav:"project_config",label:`${C.name} 配置`,projectOrigin:E})}let oo=null,Ta=new Set,Cn=null,Ao=!1,Kt=null,so=null,qn=null,mn=!1,io="",ws=0,Ss,Mo;const Fo=new Set,An=new Set;let _t=null,Mn=!1,lo="",_o=null,na=null,Ra=null,xt="",oa="",fn,Ga=null;function Jt(E){oa="",Ga=null,m==="device_marking"?(fa=E,xt=""):(xt=E,fa="")}function It(E,C=null){xt="",fa="",oa=la(E),Ga=C}let Dt=!1,xs;function bi(){if(m==="project_config"&&(ea=Le?Wo(P,{level:h,projectId:Le,buildingId:be,floorId:Ue},Le):void 0),e.isConnected&&window.location.hash.split("?")[0]==="#deployment"&&typeof history<"u"){const E={project_config:h==="building"?"buildings":h==="floor"?"floors":"projects",device_marking:"floorplan",device_list:"inventory",device_groups:"groups",device_network:"network",connections:"connections",acceptance:"acceptance"},C=new URLSearchParams({sec:E[m]});L.level==="floor"?C.set("floor",L.floorId):C.set("scope",ra(L)),h==="floor"&&m==="project_config"&&Pt==="docs"&&C.set("tab","docs"),(m==="device_list"&&U==="topology"||m==="connections"&&ge==="topology")&&C.set("tab","topology"),m==="acceptance"&&cn==="history"&&C.set("tab","history");const Ie="#deployment?"+C;Ie!==xs&&Ie!==window.location.hash&&(xs?history.pushState({...history.state,deploymentScopeRoute:Ie},"",Ie):history.replaceState(history.state,"",Ie)),xs=Ie}try{sa.tab&&sa.tab.setItem(v,JSON.stringify({directories:Object.fromEntries(Z),activeNav:m,projectDrill:h,activeProjectId:Le,activeBuildingId:be,activeFloorId:Ue,projectLocation:ea,workScope:L,reviewScope:O,markingOrigin:m==="device_marking"&&Gt?.projectOrigin?{...Gt.projectOrigin,userId:i.userId,orgId:t.getActiveOrganizationId?.()}:void 0}))}catch{}}function ma(E){if(!E){W=null;return}const C=he.get(E.id);if(C){W={...C.draft};return}const Ie=z.filter(te=>te.category==="gateway");W={deviceId:E.id,gatewayId:E.hardwareBinding?.gatewayId??(E.category==="gateway"?E.id:Ie[0]?.id??""),protocol:E.hardwareBinding?.protocol??ni[0],networkAddress:E.hardwareBinding?.networkAddress??"",portOrChannel:E.hardwareBinding?.portOrChannel??"",modbusUnitId:String(E.hardwareBinding?.modbusUnitId??""),physicalInstalled:E.physicalInstalled}}function $a(E){return[...P.floors.filter(C=>C.buildingId===E)].sort((C,Ie)=>Ho(Ie.name)-Ho(C.name))}function ks(E){if(!E)return"未分配功能区";const C=P.zones.find(te=>te.id===E);if(!C)return E;const Ie=P.floors.find(te=>te.id===C.floorId);return Ie?C.name.replace(new RegExp(`^${Ie.name}\\s*`,"i"),""):C.name}function hi(){(e.querySelector("[data-open-batch-modal]")??e.querySelector("[data-toggle-l2-more], [data-project-building-more], [data-bld-more]"))?.focus()}function Do(){na&&(eo||Za)?na=null:vt()}function vt(){if(!(un||Ct.saving)){if(_t){const E=_t.batch.id;queueMicrotask(()=>e.querySelector(`[data-open-snapshot="${CSS.escape(E)}"]`)?.focus({preventScroll:!0}))}pn&&(va=[],ao=[],queueMicrotask(hi)),Ot="",En=!1,dn=void 0,Ct=Os(),eo=!1,Co=!1,Da=null,Za=null,qo=!1,$s=null,pn=!1,oo=null,Cn=null,Ao=!1,Kt=null,so=null,qn=null,mn=!1,ws++,Ss=void 0,_t=null,Mn=!1,lo="",_o=null,na=null}}function Sr(){return!!(En||eo||Co||Za||qo||pn||oo||Cn||Ao||Kt||so||mn||_t||_o||na)}function To(){if(m==="connections"||m==="acceptance"){L=O=Ka(P,O,Le);return}if(m==="project_config"){if(!Le){L={level:"all-projects"},h="overview";return}const E=Wo(P,{level:h,projectId:Le,buildingId:be,floorId:Ue},Le);E.level==="floor"?L={level:"floor",projectId:E.projectId,buildingId:E.buildingId,floorId:E.floorId}:E.level==="building"?L={level:"building",projectId:E.projectId,buildingId:E.buildingId}:L=Ka(P,void 0,E.projectId)}else L=Ka(P,L,Le)}function wa(E){const C=P.floors.find(Ze=>Ze.id===E);if(!C)return;Ue&&Ue!==C.id&&(gt?_.set(Ue,{selectedId:gt,drawerOpen:Bt,drawerTab:aa}):_.delete(Ue)),Ue=C.id,be=C.buildingId;const Ie=P.buildings.find(Ze=>Ze.id===C.buildingId);Ie&&(Le=Ie.projectId,L={level:"floor",projectId:Ie.projectId,buildingId:Ie.id,floorId:C.id});const te=_.get(C.id);te?(gt=te.selectedId,Bt=te.drawerOpen,aa=te.drawerTab):(gt=null,Bt=!1),se=!1,Ht=null,J=1,b=0,k=0}function ro(){if(m!=="project_config")return;const E=h==="building"?be:h==="overview"?Le||"all":"",C=e.querySelector("#deployment-content");if(E&&C){Nt.set(E,C.scrollTop);const Ie=Z.get(ra(L));Ie&&(Ie.scrollTop=C.scrollTop)}}function yi(E){if(!E&&L.level==="all-projects"){Le=be=Ue="",h="overview";return}const C=Wo(P,E,Le);Le=C.projectId,be=C.buildingId??"",Ue=C.floorId??"",h=C.level,Ft=C.level==="floor"?{selector:"[data-jump-floor-marking]"}:C.level==="building"?{selector:"[data-project-location-current]",scrollTop:Nt.get(be)}:{selector:"[data-project-config-heading]",scrollTop:Nt.get(Le)}}async function qt(){if(d)return;const E=++X,C=Ue;if(!C){z=[],ne=[],ce={},qe=Je(),ye=[],re=[];return}let Ie=null;const te=[],Ze=(ze,St)=>{const{status:Lt,detail:xa}=ha(St);te.push(Lt==="forbidden"?`无权查看${ze}（403）`:`${ze}加载失败：${xa}`)},[pt,bt,et,Ke,it,dt,Et,jt]=await Promise.all([t.getFloorDevices(C).catch(ze=>(Ie=ze,null)),t.listLightMarkers?t.listLightMarkers(C).catch(ze=>(Ze("照明灯点",ze),[])):Promise.resolve([]),t.listMeshRoles?t.listMeshRoles(C).catch(ze=>(Ze("Mesh 角色",ze),{})):Promise.resolve({}),t.getEdgeSyncState?t.getEdgeSyncState(C).catch(ze=>(Ze("边缘同步",ze),Je())):Promise.resolve(Je()),t.listDeviceGroups?t.listDeviceGroups(C).catch(ze=>(Ze("设备分组",ze),[])):Promise.resolve([]),t.listFloorDocs?t.listFloorDocs(C).catch(ze=>(Ze("工程资料",ze),[])):Promise.resolve([]),t.getFloorFttRecord?t.getFloorFttRecord(C).catch(ze=>(Ze("全层自检",ze),null)):Promise.resolve(null),t.getFloorCurrentSignature?t.getFloorCurrentSignature(C).catch(ze=>(Ze("配置版本",ze),"")):Promise.resolve("")]);if(E!==X||C!==Ue)return;if(Ie!==null){const ze=ul(Ie,Va(P,C,!0));z=[],G.delete(C),Me[C]=ze,It(ze.message??"设备列表加载失败")}else z=ja(pt??[],C,i.scope),G.set(C,z),Me[C]={state:"loaded"},te.length>0&&It(te.join("；"));const We=new Set(z.map(ze=>ze.id));if(ne=bt.filter(ze=>We.has(ze.deviceId)&&ze.floorId===C),ce=Object.fromEntries(Object.entries(et).filter(([ze])=>We.has(ze))),qe=Ke,F[C]=Ke,ye=it.filter(ze=>ze.floorId===C).map(ze=>({...ze,deviceIds:ze.deviceIds.filter(St=>We.has(St))})).filter(ze=>!i.scope.allowedZoneIds?.length||ze.deviceIds.length>0),re=dt,jt?Ne[C]=jt:delete Ne[C],Et?j[C]=Et:delete j[C],q.clear(),t.getDeviceParams){const ze=t.getDeviceParams.bind(t);await Promise.all(z.map(async St=>{try{if(!jt)throw new Error("尚未读到楼层配置版本，请重新读取。");const Lt=await ze(St.id);if(!dd(Lt))throw new Error("参数响应格式无效");E===X&&q.set(St.id,{state:"loaded",values:Lt,signature:jt})}catch(Lt){E===X&&q.set(St.id,{state:"error",message:"设备参数读取失败。"+la(Lt)})}}))}if(E!==X||C!==Ue)return;gt&&!z.some(ze=>ze.id===gt)&&(gt=null,Bt=!1,ie=!1,W=null);const lt=z.find(ze=>ze.id===gt);(!W||W.deviceId!==lt?.id)&&ma(lt)}let Ro=0,Is=0;async function vn(){if(d)return;const E=++Is,C=L.level==="all-projects"?P.projects.map(te=>te.id):[L.projectId].filter(Boolean),Ie=await Promise.allSettled(C.map(te=>t.listConnections(te)));E===Is&&(Ve=[],Ae=new Set,Ie.forEach((te,Ze)=>{const pt=C[Ze];te.status==="fulfilled"?Ve.push(...te.value.filter(bt=>bt.projectId===pt)):Ae.add(pt)}))}async function Ca(){if(d)return;const E=++Ro,C=L,Ie=vs(P,C),te=Ie.flatMap(We=>$a(We.id)).filter(We=>C.level!=="floor"||We.id===C.floorId),Ze=m==="acceptance"||C.level==="floor",pt=m==="device_groups"&&C.level!=="floor",bt=new Map;async function et(We,lt,ze){try{return await ze}catch(St){const Lt=bt.get(We)??[];Lt.push(lt+"读取失败。"+la(St)),bt.set(We,Lt);return}}const Ke=await Promise.all(Ie.map(async We=>{const[lt,ze,St]=await Promise.all([et(We.id,"图纸变更",t.listPlanChangeAlerts?.(We.id)),Ze?et(We.id,"本期范围",t.listDeferredFloorIds?.(We.id)):void 0,Ze&&!i.scope.allowedZoneIds?.length?et(We.id,"交付证据",t.listDeliverySnapshotMeta?.(We.id)):void 0]);return{alerts:lt,deferred:ze??[],evidence:St}})),it=async We=>{let lt=null;const[ze,St,Lt,xa,ta,za]=await Promise.all([t.getFloorDevices(We.id).catch(Ms=>(lt=Ms,null)),Ze?et(We.id,"边缘同步",t.getEdgeSyncState?.(We.id)):void 0,Ze?et(We.id,"全层自检",t.getFloorFttRecord?.(We.id)):void 0,Ze&&Ja(P,i.scope,We.id)?et(We.id,"交付批次",t.listDeliveryBatches(We.id)):void 0,Ze?et(We.id,"配置版本",t.getFloorCurrentSignature?.(We.id)):void 0,pt?et(We.id,"设备分组",t.listDeviceGroups?.(We.id)):void 0]);return{id:We.id,devices:ze,deviceError:lt,sync:St,ftt:Lt,deliveries:xa??[],signature:ta,floorGroups:za}},dt=[];for(let We=0;We<te.length;We+=4){if(E!==Ro)return;dt.push(...await Promise.all(te.slice(We,We+4).map(it)))}if(E!==Ro)return;Xe.clear(),G.clear(),Me={},F={},j={},B={},pe=new Set,we={},Ne={};const Et=new Map;for(const We of Ke){Object.assign(B,We.alerts),Object.assign(we,We.evidence);for(const lt of We.deferred)pe.add(lt)}$e={};const jt=[];for(const We of te){const lt=[...bt.get(We.buildingId)??[],...bt.get(We.id)??[]];lt.length&&($e[We.id]=lt.join("；"),jt.push(Va(P,We.id,!0)+"："+$e[We.id]))}for(const We of dt){if(We.deviceError!==null||We.devices===null){const lt=ul(We.deviceError,Va(P,We.id,!0));Me[We.id]=lt,jt.push(lt.message??"设备列表加载失败")}else G.set(We.id,ja(We.devices,We.id,i.scope)),Me[We.id]={state:"loaded"};We.floorGroups&&Xe.set(We.id,We.floorGroups.length),We.sync&&(F[We.id]=We.sync),We.ftt&&(j[We.id]=We.ftt),We.signature&&(Ne[We.id]=We.signature);for(const lt of We.deliveries)lt.floorId===We.id&&Et.set(lt.id,lt)}jt.length>0&&It(jt.join("；")),Te=[...Et.values()].sort((We,lt)=>lt.frozenAt.localeCompare(We.frozenAt))}async function Zt(E,C,Ie=!1,te=!1){oa="",Ga=null;const Ze=C||te?await t.getSession():await t.getSession().catch(()=>null);if((C||te)&&!Ze)throw Error("当前机构授权尚未同步");if(Ze&&(Ze.userId!==i.userId||Ze.orgId!==i.orgId))throw Error("当前机构或会话已切换，请重新进入项目配置");const pt=await t.getSpatialTree(),bt=Ha(pt,(Ze??i).scope);if(C&&!bt.projects.some(et=>et.id===C.id))throw Error("当前授权空间尚未返回新项目");if(Ze&&(i=Ze,(C||E||Ie||te)&&s?.(Ze)),ke=pt,P=bt,N(),C?(m="project_config",h="overview",Le=C.id,be=Ue="",L=O=sn({level:"project",projectId:C.id}),xt=`已创建项目「${C.name}」。`,Ft={selector:"[data-open-new-bld]"}):te&&(Le=be=Ue="",L=sn({level:"all-projects"}),m="project_config",h="overview",xt="",Ft={selector:P.projects.length?".pacom-path-trigger":"[data-open-new-proj]"}),E?.kind==="project")Le=P.projects[Math.min(E.index,P.projects.length-1)]?.id??"",Ft={selector:Le?".pacom-path-trigger":"[data-open-new-proj]"};else if(E?.kind==="building"){const et=P.buildings.filter(it=>it.projectId===Le),Ke=et[Math.min(E.index,et.length-1)];Ft={selector:Ke?`[data-drill-building="${CSS.escape(Ke.id)}"]`:"[data-open-new-bld]"}}if(P.projects.length===0)Le="",be="",Ue="",h="overview";else{Le&&!P.projects.some(it=>it.id===Le)&&(Le="",h="overview");const et=P.buildings.filter(it=>it.projectId===Le);et.some(it=>it.id===be)||(be=et[0]?.id??"",h!=="overview"&&(h="overview"),Ue=""),(be?$a(be):[]).some(it=>it.id===Ue)||(Ue="",h==="floor"&&(h=be?"building":"overview"))}if(To(),await Promise.all([vn(),Ca()]),await qt(),E&&(fn=void 0),C||te){je=void 0;try{sa.tab.removeItem(ve)}catch{}}V()}async function zo(E,C=!1){if(!Oe){Oe=!0,je={id:E.id,name:E.name},me="正在读取当前机构的授权项目…";try{sa.tab.setItem(ve,JSON.stringify(je))}catch{}V();try{await Zt(void 0,C?void 0:E,!1,C)}catch{if(!e.isConnected)return;me=C?"暂时无法读取可访问项目，请重试。":"尚未读到该项目的最新授权清单。"}finally{Oe=!1,e.isConnected&&je&&(xt="",Ft={selector:"[data-reload-created]"},V())}}}async function js(E){try{await Zt(E)}catch{if(!e.isConnected)return;fn=E,Ft={selector:"[data-reload-after-deletion]"},V()}}const Es=E=>{if(!document.body.contains(e)){document.removeEventListener("keydown",Es),document.removeEventListener("click",Po),Oo?.(),g.destroy();return}if(!(E.isComposing||E.keyCode===229)){if(E.key==="Escape"){const C=e.querySelector(".dep-action-popover:popover-open");if(C){E.preventDefault(),C.hidePopover(),e.querySelector(`[popovertarget="${CSS.escape(C.id)}"]`)?.focus();return}if(e.querySelector("dialog:modal")&&E.preventDefault(),Ct.saving)return;Ra?(Ra=null,V()):Sr()?(Do(),V()):Xt||ht||Rt?(Xt=!1,ht=null,Rt=!1,V()):oe?(oe=!1,V(),e.querySelector(".pacom-path-trigger")?.focus()):se?(se=!1,V()):Bt&&Ci();return}td(E,e)}},Po=E=>{if(!document.body.contains(e)){document.removeEventListener("click",Po);return}const C=E.target;Xt&&!C?.closest(".dep-more-wrap")&&(Xt=!1,V()),ht&&!C?.closest(".dep-conn-ops")&&(ht=null,V()),Rt&&!C?.closest(".dep-l2-more-wrap")&&(Rt=!1,V()),oe&&!C?.closest('[data-role="global-space-wrap"]')&&(oe=!1,V())};function Bo(){const E=e.querySelector('[data-role="dep-viewport"]');E&&(E.style.transform=`translate(${b}px, ${k}px) scale(${J})`);const C=e.querySelector('[data-role="dep-zoom-label"]');C&&(C.textContent=`${Math.round(J*100)}%`)}let gn,Ls=!1;function bn(E){return E.kind==="connection_probe"?m==="connections"&&Un(Ve,L,i.scope).some(C=>C.id===E.objectId&&C.projectId===E.projectId):E.kind==="floor_test"&&m==="acceptance"?Sn(Sa()).some(C=>C.id===E.floorId):Le===E.projectId&&Ue===E.floorId}async function Fn(E,C,Ie,te,Ze=!1){if(Ls||!i.scope.canEditDeployment||!t.runDeploymentDiagnostic)return;const pt=E==="connection_probe"?Un(Ve,L,i.scope).find(Ke=>Ke.id===C):void 0;if(E==="connection_probe"&&!pt)return;const bt=pt?.projectId??P.buildings.find(Ke=>Ke.id===P.floors.find(it=>it.id===te)?.buildingId)?.projectId;if(!bt||!i.scope.allowedProjectIds.includes(bt)||te&&!i.scope.allowedFloorIds.includes(te))return;const et=Ze?gn?.request:{requestId:crypto.randomUUID(),kind:E,objectId:C,projectId:bt,floorId:te,deviceIds:Ie};if(!(!et||!bn(et))){Ls=!0,Ze||(gn=void 0),oa="",xt="",V();try{if(E==="floor_test"&&(!te||!Ja(P,i.scope,te)))throw new Error("全层自检需要完整楼层权限。");if(E==="floor_test"&&te&&!Ze&&(et.configSignature=await t.getFloorCurrentSignature?.(te),!et.configSignature))throw new Error("尚未读取楼层配置版本，请重新读取后再自检。");if(Dt||!bn(et))return;const Ke=Ze&&t.getDeploymentDiagnostic?await t.getDeploymentDiagnostic(et.requestId,et):await t.runDeploymentDiagnostic(et),it=Dl(et,Ke,t.mode);if(bn(et)){gn={request:et,receipt:Ke};const Et=`${t.mode==="demo"?"演示回执":"设备回执"}：${it.confirmed} 已确认、${it.waiting} 待回读、${it.failed} 失败。`;it.failed?It(Et):Jt(Et)}if(E==="floor_test"&&te&&it.total&&it.confirmed===it.total&&t.recordFloorFttPass){if(Dt||!bn(et))return;const dt=et.configSignature,Et=await t.getFloorCurrentSignature?.(te);if(!Et||!dt)throw new Error("尚未读到本次自检的配置版本，请重新读取后再试。");if(Dt||!bn(et))return;if(dt!==Et)throw new Error("楼层配置已变化，请重新发起全层自检");const jt=await t.recordFloorFttPass(te,it.total,{requestId:et.requestId,configSignature:dt});(Sn(Sa()).some(We=>We.id===te)||Ue===te)&&(j[te]=jt)}}catch(Ke){bn(et)&&It(`未取得有效设备回执。${la(Ke)}`)}finally{Ls=!1,V()}}}function $i(E){Fn("device_test",E.id,[E.id],E.floorId)}async function wi(E){const C=G.get(E)??[],Ie=Kn(Sa(),E);if(Ie.deferred||Ie.blockers.some(te=>!te.includes("FTT"))||!C.length||F[E]?.dirty||C.some(te=>!te.planPoint||!te.physicalInstalled||!te.hardwareBinding||te.connectivity!=="online")){It("请先完成本层标记、绑定、现场复核、入网与配置同步。"),V();return}await Fn("floor_test",E,C.map(te=>te.id),E)}function xr(){const E=z.filter(ln),C=[],Ie=E.filter(dt=>dt.connectivity==="offline"),te=E.filter(ri),Ze=E.filter(dt=>dt.connectivity==="online"),pt=E.filter(dt=>!dt.planPoint),bt=E.filter(dt=>ce[dt.id]?.proxy).length,et=E.filter(dt=>ce[dt.id]?.relay).length,Ke=E.length?et/E.length:0;E.length===0?C.push({level:"warn",title:"本层暂无蓝牙 Mesh 无线节点",detail:"可在「设备标记」中新增网关、传感器或照明面板。"}):(Ie.length>0&&Ie.forEach(dt=>C.push({level:"fail",title:`无线节点不可达：${dt.name}`,detail:"建议核查供电及网关距离，必要时在遮挡拐角处增设中继器。",deviceId:dt.id})),te.length>0&&C.push({level:"warn",title:`尚有 ${te.length} 台无线节点待绑定入网`,detail:`${te.map(dt=>dt.name).join("、")} 尚未完成硬件绑定，无法参与组网同步与心跳探测。`,deviceId:te[0]?.id}),Ie.length===0&&te.length===0&&Ze.length>0&&C.push({level:"ok",title:"蓝牙 Mesh 节点全部在线可达",detail:`${Ze.length} 台已绑定无线节点均正常响应心跳。`})),E.length>0&&bt<1?C.push({level:"warn",title:"缺少代理节点（Proxy）",detail:"建议每层至少开启 1–3 个传感器的 Proxy 功能，便于移动端就近入网。"}):bt>0&&C.push({level:"ok",title:`代理节点配置合理（${bt} 个）`,detail:"满足现场移动端多区域快速接入要求。"}),Ke>.25&&E.length>=4&&C.push({level:"warn",title:`中继比例偏高（${Math.round(Ke*100)}%）`,detail:"建议将 Relay 中继控制在总节点 10% 左右，避免广播风暴。"}),pt.length>0&&C.push({level:"warn",title:`尚有 ${pt.length} 台无线节点未完成设备标记`,detail:"请前往「设备标记」补齐平面坐标以便现场施工定位。"}),ot=C;const it=C.filter(dt=>dt.level!=="ok").length;Jt(`已完成无线蓝牙 Mesh 网络体检（检测 ${E.length} 台节点，在线 ${Ze.length} 台，待处理 ${it} 项）。`),V()}function kr(){const E=Sa(),C=Ke=>Va(P,Ke,!0);if(m==="acceptance"){if(Sn(E).some(lt=>$e[lt.id])||i.scope.allowedZoneIds?.length){It("完整交付清单需要完整楼层权限及已核实的本期范围和交付证据。"),V();return}const Ke=Sn(E).filter(lt=>!E.deferredFloorIds.has(lt.id)),it=Ke.filter(lt=>Me[lt.id]&&Me[lt.id].state!=="loaded");if(it.length>0){const lt=it.map(ze=>Me[ze.id]?.message??`${C(ze.id)}：设备读取失败`).join("；");It(`存在未成功读取设备的楼层，完整交付清单需等全部楼层数据齐全后再导出（${lt}）。`),V();return}const dt=[`[楼层部署汇总 - ${el(E)}]`,["楼层","本期范围","底图状态","设备标记","绑定与物理复核","在线入网","边缘同步","自检FTT","当前交付状态","当前有效版本","阻止项"].join(","),...Ke.map(lt=>{const ze=Kn(E,lt.id),St=or(E,lt.id,ze);return[C(lt.id),ze.deferred?"本期不纳入（暂缓）":"纳入本期",ze.planAlert?"换图待核对":ze.hasPlan?`已就绪(v${lt.plan?.planVersion??1})`:"待传底图",`${ze.placedCount}/${ze.deviceCount}`,`${ze.boundVerifiedCount}/${ze.deviceCount}`,`${ze.onlineCount}/${ze.deviceCount}`,ze.deferred?"本期不纳入":ze.deviceCount===0?"未部署":ze.syncDirty?"待同步":"已同步",ze.deferred?"不适用":ze.deviceCount===0?"未部署":ze.fttRecord?"已通过":"未自检",St.label,St.currentVersionTag||"—",ze.blockers.join(" / ")||"无"].map(ba).join(",")}),"","[本期设备部署明细]",["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),...Ke.flatMap(lt=>(G.get(lt.id)??[]).map(ze=>[C(lt.id),ze.name,ze.category,ks(ze.logicalZoneId),ze.planPoint?`${Math.round(ze.planPoint.x*100)}%/${Math.round(ze.planPoint.y*100)}%`:"未标记",ze.hardwareBinding?`${ze.hardwareBinding.protocol} ${ze.hardwareBinding.networkAddress}`:"未绑定",ze.physicalInstalled?"已复核":"待复核",ya(ze.connectivity,!!ze.hardwareBinding).label].map(ba).join(","))),"","[交付冻结与阶段留档记录]",["版本标签","所属楼层","核验进度","原始动作状态","当前有效性","所属楼层当前有效版本","记录人","签收/退回人","时间","备注"].join(","),...Te.filter(lt=>Ke.some(ze=>ze.id===lt.floorId)).map(lt=>{const ze=nn(E,lt),St=we[lt.id],Lt=St?.signedOffBy?`签收:${St.signedOffBy}`:St?.rejectedBy?`退回:${St.rejectedBy}`:"—";return[lt.versionTag,C(lt.floorId),`${lt.verifiedCount}/${lt.deviceCount}`,ze.actionLabel,ze.validityLabel,ze.latestEffectiveVersion,lt.frozenBy,Lt,lt.frozenAt,lt.note??""].map(ba).join(",")})],Et=new Blob([`\uFEFF${dt.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),jt=URL.createObjectURL(Et),We=document.createElement("a");We.href=jt,We.download=`pacom-deployment-checklist-${el(E).replaceAll(" / ","-")}.csv`,We.click(),URL.revokeObjectURL(jt);return}const Ie=m==="device_list"?_l(E):z,te=(m==="device_list"&&L.level!=="floor"?Object.entries(Me):Ue&&Me[Ue]?[[Ue,Me[Ue]]]:[]).filter(([,Ke])=>Ke.state!=="loaded");if(te.length>0&&Ie.length===0){It(`当前范围设备列表读取失败或无权查看，无法导出：${te.map(([,Ke])=>Ke.message).filter(Boolean).join("；")}`),V();return}const Ze=[["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),...Ie.map(Ke=>[Va(P,Ke.floorId,!0),Ke.name,Ke.category,ks(Ke.logicalZoneId),Ke.planPoint?`${Math.round(Ke.planPoint.x*100)}%/${Math.round(Ke.planPoint.y*100)}%`:"未标记",Ke.hardwareBinding?`${Ke.hardwareBinding.protocol} ${Ke.hardwareBinding.networkAddress}`:"未绑定",Ke.physicalInstalled?"已复核":"待复核",ya(Ke.connectivity,!!Ke.hardwareBinding).label].map(ba).join(",")),...te.length>0?["","[缺失楼层说明（以下楼层未能成功读取设备，当前导出文件不含其明细）]",["楼层","状态","原因"].join(","),...te.map(([Ke,it])=>[C(Ke),it.state==="forbidden"?"无权查看（403）":"读取失败",it.message??""].map(ba).join(","))]:[]],pt=new Blob([`\uFEFF${Ze.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),bt=URL.createObjectURL(pt),et=document.createElement("a");et.href=bt,et.download="pacom-device-list.csv",et.click(),URL.revokeObjectURL(bt),te.length>0&&(It(`已导出已成功读取的设备，但以下楼层缺失并已在文件末尾标注：${te.map(([Ke])=>C(Ke)).join("、")}`),V())}async function Ir(E){const C=P.buildings.find(te=>te.id===E);if(!C||!t.upsertFloor)return 0;if(!i.scope.canEditDeployment||!M(C.id)||C.managedFloorMode!=="whole")throw Error("需拥有完整的楼层清单后才能补齐规划楼层。");const Ie=hs(C,$a(C.id));for(const te of Ie)await t.upsertFloor({buildingId:C.id,kind:te.kind,level:te.level,name:te.name,expectedBuildingPlan:{aboveFloors:C.aboveFloors,belowFloors:C.belowFloors,hasRoof:C.hasRoof}});return Ie.length}function jr(E,C){const Ie=nn(Sa(),E,C),te=[`[PACOM Station 单批交付快照 - ${E.versionTag}]`,["版本标签","原始动作状态","当前有效性","所属楼层当前有效版本","所属楼层","底图版本","边缘基线","核验进度","冻结人","冻结时间","签收人","签收时间","退回人","退回原因","备注"].join(","),[E.versionTag,Ie.actionLabel,Ie.validityLabel,Ie.latestEffectiveVersion,C.floorName,C.planVersion>0?`v${C.planVersion}`:"无底图",`v${C.edgeSyncVersion}`,`${E.verifiedCount}/${E.deviceCount}`,E.frozenBy,E.frozenAt,C.signedOffBy??"—",C.signedOffAt??"—",C.rejectedBy??"—",C.rejectReason??"—",C.signOffNote??E.note??""].map(ba).join(","),"","[逐设备核验快照]",...C.snapshotSource==="legacy_missing"?[ba("说明：历史种子基线不含冻结时刻的原始逐设备明细，不以当前实时设备冒充。")]:[["设备名称","类别","功能区","图上坐标","上游网关","硬件绑定协议与地址","端口/回路","自治参数摘要","物理复核","连通状态"].join(","),...C.devices.map(et=>[et.name,et.category,et.zoneLabel,et.placed&&et.planX!==void 0&&et.planY!==void 0?`${Math.round(et.planX*100)}%/${Math.round(et.planY*100)}%`:et.placed?"已标记":"未标记",et.gatewayName??"—",et.bound?`${(et.protocol??"").toUpperCase()} ${et.address??""}`:"未绑定",et.portOrChannel??"—",et.paramsSummary??"默认参数",et.physicalInstalled?"已复核":"待复核",ya(et.connectivity,et.bound).label].map(ba).join(","))]],Ze=new Blob([`\uFEFF${te.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),pt=URL.createObjectURL(Ze),bt=document.createElement("a");bt.href=pt,bt.download=`pacom-snapshot-${E.versionTag}.csv`,bt.click(),URL.revokeObjectURL(pt)}function Si(){return L.level==="all-projects"?Ae.size:Number(Ae.has(L.projectId))}function Er(){const E=Un(Ve,L,i.scope).filter(ps).length,C=Si(),te=(E?`当前范围有 ${E} 条通信降级或断开的通道，打开可查看异常通道。`:"")+(C?`${C} 个项目的通道未能读取。`:""),Ze=(pt,bt,et,Ke)=>`
      <button type="button" class="pacom-unified-item" aria-current="${m===pt}" data-dep-nav="${pt}" ${Ke&&et?`data-info-hint="${n(Ke)}"`:""}>
        ${bt?_e(bt,16):""}
        <span>${Rn[pt].title}</span>
        ${et?`<span class="dep-nav-meta" aria-hidden="true"><span class="dep-nav-pip dep-nav-pip--${et}"></span></span>`:""}
      </button>`;return`
      <nav class="pacom-unified-rail" aria-label="系统部署菜单" ${fn||je?'inert aria-disabled="true"':""}>
        ${Ze("project_config","layers")}
        ${d?"":`<div class="dep-device-menu">
          <div class="dep-device-parent">
            <button type="button" class="pacom-unified-item" data-device-entry aria-current="${m.startsWith("device_")&&!fe}"><span>设备部署</span></button>
            <button type="button" class="dep-menu-disclosure" data-device-disclosure aria-expanded="${fe}" aria-controls="dep-device-children" aria-label="${fe?"收起":"展开"}设备部署子菜单">${_e("network",16)}${_e("chevron-down",16)}</button>
          </div>
          <div class="dep-device-children" id="dep-device-children" ${fe?"":"hidden"}>
            ${Ze("device_marking")}
            ${Ze("device_list")}
            ${Ze("device_groups")}
            ${Ze("device_network",void 0,Ue&&L.level==="floor"&&qe.dirty?"warn":void 0,"当前层有未同步的配置变更")}
          </div>
        </div>
        ${Ze("connections","plug",E?"crit":C?"warn":void 0,te)}
        ${Ze("acceptance","clipboard-check")}`}
      </nav>
    `}function xi(E){if(P.projects.length===0)return"";if(m==="project_config"){if(h!=="overview")return"";const C=Xa(E,p.spatial,"待后端空间建档接口对接");return E?`<button type="button" class="pacom-btn" data-open-new-proj="1" ${C}>${_e("plus",16)} 创建项目</button>`:""}if(m.startsWith("device_")&&L.level!=="floor"){const C=m==="device_list"?'<button type="button" class="pacom-btn" data-export-inv>导出当前结果</button>':"";if(m==="device_network")return"";const Ie=m==="device_groups",te=Sn(Sa()).length?Xa(E,Ie?p.deviceGroups:p.createDevice,"服务暂不支持此操作"):'disabled title="请先添加楼层"';return C+'<button type="button" class="pacom-btn pacom-btn--primary" data-pick-target="'+(Ie?"group":"device")+'" '+te+">"+(Ie?"+ 新建分组":"+ 新增设备")+"</button>"}if(m==="device_marking")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出标记表</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${Xa(E,p.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if(m==="device_list")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出当前结果</button>
        <button type="button" class="pacom-btn" data-batch-ftt="1" ${!E||z.length===0?`disabled title="${E?Me[Ue]?.state!=="loaded"?n(Me[Ue]?.message??"设备数据未读取"):"本层暂无设备":"当前角色为只读权限"}"`:""}>全层自检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${Xa(E,p.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if(m==="device_groups")return`<button type="button" class="pacom-btn pacom-btn--primary" data-open-new-group="1" ${Xa(E,p.deviceGroups,"待后端设备分组接口对接")}>+ 新建分组</button>`;if(m==="device_network")return`
        <button type="button" class="pacom-btn" data-run-mesh-check="1">网络体检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-sync-edge="1" ${Y.has(Ue)?"disabled":Xa(E&&Ja(P,i.scope,Ue),p.edgeSync,"待后端边缘同步接口对接")}>${qe.dirty?"同步至边缘网关 *":"同步至边缘网关"}</button>
      `;if(m==="connections"){const C=Xa(E,p.restartEdge,"待后端边缘维护接口对接");return`
        <div class="dep-more-wrap">
          <button type="button" class="pacom-square-icon-btn" data-toggle-conn-more="1" aria-haspopup="menu" aria-expanded="${Xt}" aria-label="更多操作" title="更多操作">${_e("more-horizontal",16)}</button>
          ${Xt?`<div class="dep-more-menu" role="menu">
                   <button type="button" class="dep-more-item dep-more-item--danger" role="menuitem" data-req-restart-edge="1" ${C}>
                     ${_e("rotate-ccw",14)}
                     <span>重启边缘服务</span>
                   </button>
                 </div>`:""}
        </div>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-conn="1" ${Xa(E,p.manageConnections,"待后端系统接入写入接口对接")}>+ 新增接入通道</button>
      `}return'<button type="button" class="pacom-btn" data-export-inv="1">导出本期清单</button>'}function Cs(E){return{floor:E,zones:P.zones.filter(C=>C.floorId===E.id),devices:z.filter(C=>C.floorId===E.id),canWrite:C=>!!t.upsertZone&&i.scope.canEditDeployment&&i.scope.allowedFloorIds.includes(E.id)&&(!i.scope.allowedZoneIds?.length||!!(C&&i.scope.allowedZoneIds.includes(C)))}}function ki(E){vt(),na={title:`删除功能区「${E.name}」`,body:"名称和图上轮廓将一并删除。原归属设备转为未分配，保留图上点位、硬件绑定和安装记录。",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_zone",zoneId:E.id,revision:E.revision??0}},V()}function Ii(E){return!!t.saveFloorManagementBoundary&&i.scope.canEditDeployment&&!i.scope.allowedZoneIds?.length&&i.scope.allowedFloorIds.includes(E)}function Sa(){return{session:i,hasFullSpatialInventory:M(h==="building"||h==="floor"?be:void 0,L.level==="all-projects"?void 0:Le),hasProjectMap:!!t.projectMap,canDiagnose:!!t.runDeploymentDiagnostic,canEdit:i.scope.canEditDeployment,isDemoMode:t.mode==="demo",caps:p,tree:P,activeNav:m,projectDrill:h,activeProjectId:Le,activeBuildingId:be,activeFloorId:Ue,floorDevices:m==="device_list"&&L.level!=="floor"?[...G.values()].flat():z,buildingDevicesByFloor:G,floorDeviceLoadState:Me,floorGateReadErrors:$e,lightMarkers:ne,meshRoles:ce,edgeSync:qe,edgeSyncByFloor:F,deviceParams:q,groups:ye,floorDocs:re,connections:Ve,unreadConnectionProjects:Si(),buildingDeliveries:Te,deliverySnapshotMetaMap:we,floorCurrentSignatures:Ne,planChangeAlerts:B,floorFttRecords:j,deferredFloorIds:pe,floorListFilter:ft,floorListSearch:wt,l2MoreOpen:Rt,batchAreaOpen:da,batchAreaIncludeBelow:Ea,batchAreaIncludeRoof:Fa,floorDetailTab:Pt,editingZoneId:Ht,canvasBrush:_a,canvasSearch:La,canvasNotice:fa,deviceFilter:Mt,hudPoolOpen:pa,drawerOpen:Bt,drawerTab:aa,selectedId:gt,bindingDraft:W,bindingDraftVersion:gt?he.get(gt)?.version:void 0,editingDeviceMeta:ie,placingMode:se,zoom:J,panX:b,panY:k,listSearch:Be,inventoryView:U,groupSearch:de,selectedGroupId:ue,listStatusFilter:Ge,listCategoryFilter:st,topoMode:yt,meshFindings:ot,connViewMode:ge,connSearch:at,connStatusFilter:Ye,expandedConnId:$t,selectedTopoConnId:$t,viewScope:L,connMenuOpenId:ht,copiedEndpointId:Vt,connMoreOpen:Xt,acceptanceFilter:gi,progressView:cn,batchFttResult:ua,modalError:Ot,returnTrail:Gt,showNewProjectModal:En,registration:dn,organizationName:o,showEditProjectModal:eo,showNewBuildingModal:Co,bldFormDraft:Da,editingBuildingId:Za,showNewFloorModal:qo,floorFormDraft:$s,showBatchModal:pn,batchDropActive:to,pendingBatchUploads:va,batchBusy:un,batchCompleted:ao,copyZoneSourceFloorId:oo,copyTargetFloorIds:Ta,showNewDevModal:Ao,groupModal:Kt,connModal:so,connFormDraft:qn,showFreezeModal:mn,freezeNoteDraft:Ss,writingSnapshot:Fo.has(io),freezeTargetFloorId:io,snapshotDetailModal:_t,snapshotRejectOpen:Mn,snapshotRejectReason:lo,planSwapReviewFloorId:_o,confirmDialog:na,lightboxPlan:Ra,sortedBuildingFloors:$a,getZoneLabel:ks}}const ji=new Map;let Oo;const Lr=ed(e);function Cr(E){const C=Ct;if(C.deletion&&(_n(),E.querySelector("[data-retry-object-inventory]").onclick=()=>{qs()}),dn&&E.matches("[data-create-project],[data-save-project]")){Ln=new AbortController;const Ke=()=>C===Ct&&!Dt&&e.isConnected,it=()=>Ke()&&!C.saving&&(i.scope.canEditDeployment||!!C.project&&!!i.scope.projectProfileWriteIds?.includes(C.project.id)),dt=C.project;if(E.matches("[data-save-project]")&&(!dt||E.dataset.saveProject!==dt.id))return;Wc(E,dn,!i.scope.canEditDeployment&&dt&&i.scope.projectProfileWriteIds?.includes(dt.id)?void 0:t.projectMap,dt?{kind:"edit",project:dt,save:async Et=>{if(!it()||!t.updateProject||!i.scope.allowedProjectIds.includes(dt.id))throw Error("当前账号无法修改此项目。");C.saving=!0;try{await t.updateProject(dt.id,Et)}finally{C.saving=!1,Ke()&&_n()}if(Ke()){vt(),xt=`已保存项目「${Et.name??dt.name}」信息。`;try{await Zt(void 0,void 0,!0)}catch{oa="已保存。页面加载失败，请刷新后继续。",V()}}}}:{kind:"create",save:async Et=>{if(!it()||!t.createProject)throw Error("当前账号无法创建项目。");C.saving=!0;let jt;try{jt=await t.createProject(Et)}finally{C.saving=!1}Ke()&&(vt(),await zo(jt))}},Ln.signal);return}const Ie=E.matches("[data-create-bld]"),te=C.building,Ze=()=>i.scope.canEditDeployment&&(Ie?!!t.createBuildingWithFloors&&i.scope.allowedProjectIds.includes(E.dataset.createBld??""):!!t.updateBuilding&&!!te&&i.scope.allowedBuildingIds.includes(te.id));Ln=new AbortController,Pl(E,Ln.signal),Ie&&ad(E);const pt=()=>{const Ke=E.querySelector('button[type="submit"]'),it=$d(E,Da?.imageUrl);Da=it;const dt=!Ie&&te?dl(it,te):null,Et=Ie?!!it.name.trim()&&ms(it).ok:!!dt&&Object.keys(dt).length>0,jt=E.querySelector("[data-plan-impact]"),We=dt&&te?Dr(te,dt,P.floors,M(te.id)):"";jt&&(jt.textContent=We,jt.hidden=!We),Ke.disabled=!Ze()||C.saving||C.readingImage||!Et||!!We||E.matches(":invalid")};E.addEventListener("input",pt),E.addEventListener("change",pt),pt(),C.saving&&bt();function bt(){E.setAttribute("aria-busy","true"),E.querySelectorAll("input,button,select,textarea").forEach(Ke=>{Ke.disabled=!0})}const et=E.querySelector("[data-object-image]");E.querySelector("[data-remove-photo]").onclick=()=>{!Ze()||C.saving||(C.imageSequence++,C.readingImage=!1,Da&&(Da.imageUrl=void 0),V(),e.querySelector('[data-object-image="building"]')?.focus({preventScroll:!0}))},zl(E,()=>!Ze()||C.saving,async Ke=>{if(!Ke||!Ze()||C.saving)return;const it=++C.imageSequence;C.readingImage=!0,et.value="",et.focus({preventScroll:!0}),Ot="",E.querySelector("[data-object-error]").textContent="",pt();try{if(!["image/jpeg","image/png","image/webp"].includes(Ke.type))throw Error("请选择 JPG、PNG 或 WebP 图片。");const dt=await as(Ke,1200,.84);if(C!==Ct||it!==C.imageSequence||!e.isConnected)return;Da&&(Da.imageUrl=dt)}catch(dt){if(C!==Ct||it!==C.imageSequence)return;Ot=la(dt)}finally{C===Ct&&it===C.imageSequence&&e.isConnected&&(C.readingImage=!1,V())}}),E.addEventListener("submit",async Ke=>{if(Ke.preventDefault(),C!==Ct||C.saving||C.readingImage||!Ze()||(pt(),E.querySelector('button[type="submit"]').disabled||!E.reportValidity()))return;const it=Da;C.saving=!0,bt();let dt,Et;try{if(it&&Ie){const jt=ms(it);if(!jt.ok||!it.floorMode)throw new Error("请检查楼层范围。");const We={projectId:E.dataset.createBld,name:it.name.trim(),managedFloorMode:it.floorMode,aboveFloors:jt.aboveFloors,belowFloors:jt.belowFloors,hasRoof:jt.hasRoof,areaSqm:it.area?Number(it.area):null,imageUrl:it.imageUrl,floors:jt.floors.map(Lt=>({...Lt,areaSqm:Lt.kind==="above"&&it.stdFloorArea?Number(it.stdFloorArea):null}))},lt=JSON.stringify(We);C.createRequest?.key!==lt&&(C.createRequest={key:lt,id:crypto.randomUUID()});const ze=await t.createBuildingWithFloors({...We,requestId:C.createRequest.id});if(C!==Ct||!e.isConnected)return;ro(),be=ze.building.id;const St=ze.floors.length===1?ze.floors[0]:void 0;Ue=St?.id??"",h=St?"floor":"building",Pt="zones",ft="all",wt="",dt={selector:"[data-project-location-current]"},Et=St?`已创建「${ze.building.name}」，请上传 ${St.name} 底图。`:`已创建「${ze.building.name}」及 ${ze.floors.length} 个楼层。`}else{const jt=dl(it,te);await t.updateBuilding(te.id,jt),Et=`已保存楼宇「${it.name.trim()}」参数。`}}catch(jt){C===Ct&&e.isConnected&&(C.saving=!1,Ot=la(jt),V());return}if(!(C!==Ct||!e.isConnected)){C.saving=!1,vt(),xt=Et,dt&&(Ft=dt);try{await Zt(void 0,void 0,!0)}catch{oa="已保存。页面加载失败，请刷新后继续。",V()}}})}function V(){if(rs(e,V)||oe&&D.deferWhileComposing(V)||Dt||Ct.saving&&dn&&e.querySelector("form.reg-form"))return;ae?.(),ae=void 0,H?.(),H=void 0,Mo?.(),Ln?.abort();const E=Lr();Oo?.(),m!==Ce&&m.startsWith("device_")&&(fe=!0),Ce=m,bi(),g.close();const C=Sa(),{canEdit:Ie}=C,te=i.scope.activeOverrides.find(St=>St.module==="deployment"&&St.status==="active"),Ze=te?`<div class="pacom-banner pacom-banner--ok">
          <div class="pacom-banner-text">
            <span class="pacom-banner-title">临时提权生效中（系统部署 ｜ ${te.durationHours}h）</span>
            <span class="pacom-banner-sub">审批人：${n(te.approvedBy)} ｜ 到期自动收回：${n(te.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${n(te.reason)}</span>
          </div>
        </div>`:"",pt=Rn[m],bt=!!P.projects.length&&L.level!=="floor"&&["device_marking","device_groups","device_network"].includes(m),et=m==="device_marking"&&!bt,Ke=P.projects.length?qi():"",it=K?.nav===m&&K.key===ra(L),dt=gn?.request,Et=dt&&bn(dt)?gn:void 0,jt=Et?.request.kind==="connection_probe"?[Et.request.objectId]:Et?.request.deviceIds??[],We=Et?`<details class="dep-receipts"><summary><span role="heading" aria-level="3">逐对象回执</span>（${Et.receipt.results.length} / ${jt.length}）</summary>
      ${jt.map(St=>{const Lt=Et.receipt.results.find(ta=>ta.targetId===St),xa=z.find(ta=>ta.id===St)?.name??Ve.find(ta=>ta.id===St)?.name??St;return`<p>${n(xa)} · ${Lt?{queued:"已排队",confirmed:"已确认",failed:"失败"}[Lt.status]:"待回读"} ${Lt?`<time>${n(Lt.recordedAt)}</time> ${n(Lt.message??"")}`:""}</p>`}).join("")}<button type="button" class="pacom-btn" data-refresh-diagnostic>刷新回执</button></details>`:"",lt=(oa?`<div class="pacom-alert-banner" style="display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">
           <span>${n(oa)}</span>
           ${Ga?`<button type="button" class="pacom-btn pacom-btn--sm" data-dep-nav="${Ga.nav}">${n(Ga.label)}</button>`:""}
         </div>`:"")+We,ze=Cn?{dialogs:Zc(C,Cn),evidenceDock:""}:nd(C);if(Aa(e,"deployment",{scrollContext:[m,L,h,Le,be,Ue,U,ge,cn],menu:Er(),status:!Ie&&!i.scope.projectProfileWriteIds?.includes(Le)?'<span class="pacom-badge pacom-badge--warning">只读</span>':te?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"",dock:ze.evidenceDock,dialogs:ze.dialogs,body:`
          ${je?`<section class="pacom-unified-main"><div class="pacom-unified-inner"><h2 class="pacom-unified-title dep-project-title">项目配置</h2>
                <p role="status">已创建「${n(je.name)}」，${n(me)}</p>
                <button type="button" class="pacom-btn" data-reload-created ${Oe?"disabled":""}>重新读取项目</button>
                <button type="button" class="pacom-btn pacom-btn--ghost" data-return-projects ${Oe?"disabled":""}>返回可访问项目</button></div></section>`:fn?`<section class="pacom-unified-main"><div class="pacom-unified-inner">
                  <h2 class="pacom-unified-title dep-project-title">项目配置</h2>
                  <p role="status">${fn.kind==="project"?"项目":"楼宇"}已删除。空间清单加载失败，请重新加载。</p>
                  <div><button type="button" class="pacom-btn" data-reload-after-deletion>重新加载空间清单</button></div>
                </div></section>`:it?`<section class="pacom-unified-main"><div class="pacom-unified-inner"><h2 class="pacom-unified-title${m==="project_config"?" dep-project-title":""}">${pt.title}</h2>
                  ${Ke}<p role="status">正在读取所选范围…</p></div></section>`:et?`<div class="pacom-unified-main--canvas">
                  <div class="dep-canvas-topbar">
                    <div class="pacom-unified-head-copy">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <h2 class="pacom-unified-title">${pt.title}</h2>
                        ${Gt?`<button type="button" class="dep-return-pill" data-return-trail="1">${_e("arrow-left",14)}<span>返回${n(Gt.label)}</span></button>`:""}
                      </div>
                      ${m==="project_config"&&!P.projects.length?"":`<p class="pacom-unified-subtitle">${pt.subtitle}</p>`}
                    </div>
                    <div class="pacom-unified-head-actions">
                      ${xi(Ie)}
                    </div>
                  </div>
                  ${Ke}
                  ${Ze}
                  ${lt}
                  ${ud(C)}
                </div>`:`
              <div class="pacom-unified-main">
                <div class="pacom-unified-inner">
                  <div class="pacom-unified-head pacom-unified-head--split">
                          <div class="pacom-unified-head-copy">
                            <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                              <h2 class="pacom-unified-title${m==="project_config"?" dep-project-title":""}" ${m==="project_config"?'tabindex="-1" data-project-config-heading':""}>${pt.title}</h2>
                              ${Gt?`<button type="button" class="dep-return-pill" data-return-trail="1">${_e("arrow-left",14)}<span>返回${n(Gt.label)}</span></button>`:""}
                            </div>
                            ${m==="project_config"&&!P.projects.length?"":`<p class="pacom-unified-subtitle">${pt.subtitle}</p>`}
                          </div>
                          <div class="pacom-unified-head-actions">
                            ${xi(Ie)}
                          </div>
                        </div>
                  ${Ke}
                  ${Ze}
                  ${xt?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${n(xt)}</span></div>`:""}
                  ${lt}
                  ${bt?Gc(C,Xe):m==="project_config"?bd(C,St=>f.render(St,Ii(St.id)),St=>c.render(Cs(St)),Z.get(ra(L))?.mode):m==="device_list"?md(C):m==="device_groups"?fd(C):m==="device_network"?vd(C):m==="connections"?Jc(C):Qc(C)}
                </div>
              </div>`}
      `}),Ar(),E(),Ft){const{selector:St,scrollTop:Lt}=Ft;Ft=void 0;const xa=e.querySelector("#deployment-content");xa&&Lt!==void 0&&(xa.scrollTop=Lt),(e.querySelector(St)??e.querySelector("[data-project-location-current]"))?.focus({preventScroll:Lt!==void 0})}}function Ei(E,C){const Ie=E==="project"?!!t.deleteProject:!!t.deleteBuilding;Ct.deletion=ll(E,C,ke,i.scope,Ie,G,Me)}function _n(){const E=e.querySelector(".dep-object-danger"),C=Ct.deleteIssue??Ct.deletion?.status();if(!E||!C)return;const Ie=E.querySelector("[data-delete-reason]"),te=E.querySelector("[data-retry-object-inventory]"),Ze=E.querySelector("[data-delete-proj], [data-delete-building]");te===document.activeElement&&C.state!=="retry"&&Ie.focus({preventScroll:!0}),te.hidden=C.state!=="retry",te.disabled=Ct.saving,Ze.disabled=Ct.saving||C.state!=="ready",Ie.textContent=C.reason||"删除后将同时移除所属空间配置，无法撤销。"}async function qs(){const E=Ct;if(!E.deletion||E.saving||E.deleteIssue&&E.deleteIssue.state!=="retry")return;const C=()=>Ct===E&&e.isConnected;if(E.deleteIssue){const{kind:te,id:Ze}=E.deletion;E.deleteIssue={state:"checking",reason:"正在重新核对权限和楼层清单…"},_n();try{const[pt,bt]=await Promise.all([t.getSession(),t.getSpatialTree()]);if(!C())return;if(!pt)throw new Error("无权继续删除，请重新登录。");E.deletion=ll(te,Ze,bt,pt.scope,!0,new Map,{}),E.deleteIssue=void 0}catch(pt){C()&&Li(E,pt);return}}const Ie=E.deletion.readMissing(te=>t.getFloorDevices(te),C);_n(),await Ie,C()&&_n()}function Li(E,C){const{status:Ie,detail:te}=ha(C);E.deleteIssue={state:Ie==="forbidden"?"blocked":"retry",reason:te||"删除未获确认，请重新核查。"},_n()}function No(E,C){const Ie=Ct.deletion;if(!i.scope.canEditDeployment||!Ie||Ie.id!==C||Ie.kind!==E)return"无法核实该对象的删除权限。";const te=Ct.deleteIssue??Ie.status();return te.state==="ready"?"":te.reason}async function qr(E){if(Ct.saving)return;const C=Ct,Ie=E.kind==="delete_project"||E.kind==="delete_building";if(Ie){C.saving=!0;const te=e.querySelector("[data-confirm-dialog-ok]");te&&(te.disabled=!0)}try{if(E.kind==="delete_project"){const te=P.projects.find(bt=>bt.id===E.projectId);if(!te||!t.deleteProject)throw new Error("当前对象不可删除。");const Ze=No("project",te.id);if(Ze)throw new Error(Ze);const pt=P.projects.indexOf(te);if(await t.deleteProject(te.id),C!==Ct||!e.isConnected)return;C.saving=!1,vt(),h="overview",xt=`已删除项目「${te?.name??E.projectId}」。`,await js({kind:"project",index:pt})}else if(E.kind==="delete_building"){const te=P.buildings.find(bt=>bt.id===E.buildingId);if(!te||!t.deleteBuilding)throw new Error("当前对象不可删除。");const Ze=No("building",te.id);if(Ze)throw new Error(Ze);const pt=P.buildings.filter(bt=>bt.projectId===te.projectId).indexOf(te);if(await t.deleteBuilding(te.id),C!==Ct||!e.isConnected)return;C.saving=!1,vt(),h="overview",xt=`已删除楼宇「${te?.name??E.buildingId}」。`,await js({kind:"building",index:pt})}else if(E.kind==="delete_floor"){const te=P.floors.find(Ke=>Ke.id===E.floorId),Ze=t.deleteFloor?.bind(t),pt=ns(E.floorId,P,i.scope,!!Ze,G.get(E.floorId),Me[E.floorId]);if(pt||!Ze)throw new Error(pt||"无法删除楼层。");const bt=await t.getFloorDevices(E.floorId),et=ns(E.floorId,P,i.scope,!0,bt,{state:"loaded"});if(et)throw new Error(et);if(Dt||Ue!==E.floorId)return;await Ze(E.floorId),vt(),h="building",xt=`已删除楼层「${te?.name??E.floorId}」。`,await Zt()}else if(E.kind==="clear_floor_plan"){const te=P.floors.find(Ze=>Ze.id===E.floorId);te&&await t.upsertFloor?.({id:te.id,buildingId:te.buildingId,kind:te.kind,level:te.level,name:te.name,areaSqm:te.areaSqm,expectedPlanVersion:te.plan?.planVersion??0,planImageUrl:null}),vt(),xt=`已清空「${te?.name??""}」平面底图。`,await Zt()}else if(E.kind==="delete_zone"){const te=P.zones.find(Ze=>Ze.id===E.zoneId);await t.deleteZone?.(E.zoneId,E.revision),te&&c.removed(te.floorId,te.id),Ht===E.zoneId&&(Ht=null),Ft={selector:"[data-zone-choice]"},vt(),xt=`已删除功能区「${te?.name??""}」。`,await Zt()}else if(E.kind==="delete_doc"){const te=re.find(Ze=>Ze.id===E.docId);await t.deleteFloorDoc?.(E.docId),vt(),xt=`已移除工程资料「${te?.name??""}」。`,await qt(),V()}else if(E.kind==="delete_device"){const te=z.find(Ze=>Ze.id===E.deviceId);await t.deleteDeploymentDevice?.(E.deviceId),gt===E.deviceId&&(gt=null,Bt=!1,ie=!1,W=null),vt(),xt=`已删除设备「${te?.name??""}」（关联分组与灯点已同步清理）。`,await Ca(),await qt(),V()}else if(E.kind==="delete_group"){const te=ye.find(Ze=>Ze.id===E.groupId);await t.deleteDeviceGroup?.(E.groupId),vt(),xt=`已删除设备分组「${te?.name??""}」。`,await qt(),V()}else if(E.kind==="delete_connection"){const te=Ve.find(Ze=>Ze.id===E.connectionId);await t.deleteConnection?.(E.connectionId),vt(),xt=`已删除接入通道「${te?.name??""}」。`,await vn(),V()}else E.kind==="restart_edge"&&(await t.restartEdgeService?.(E.projectId),vt(),xt="已下发「重启边缘服务」指令，边缘网关将在 5 秒内平滑重连。",V())}catch(te){if(Ie&&C===Ct&&e.isConnected){C.saving=!1,na=null,Li(C,te),V(),(e.querySelector("[data-retry-object-inventory]:not([hidden])")??e.querySelector("[data-delete-reason]"))?.focus();return}if(Ie)return;vt(),It(te),V()}}let As="binding";function Ci(){if(Bt=!1,se=!1,ie=!1,V(),!gt)return;const E=CSS.escape(gt);(m==="device_list"?e.querySelector(As==="binding"?`[data-view-binding="${E}"]`:`[data-object-actions="dep-device-${E}"]`):e.querySelector(`button.pacom-pin[data-pick-dev="${E}"]`)??e.querySelector("[data-toggle-hud-pool]"))?.focus({preventScroll:!0})}function qi(){return D.render({tree:P,session:i,scope:L,maxGranularity:Rn[m].granularity,isOpen:oe,placement:"content"})}function Ai(E){D.bind(E,{onToggle:()=>{const C=e.querySelector('[data-role="global-space-wrap"]');if(!C)return;oe=!oe;const Ie=document.createRange().createContextualFragment(qi()),te=Ie.firstElementChild;C.replaceWith(Ie),Ai(te),te.querySelector(oe?"[data-global-space-search]":".pacom-path-trigger")?.focus({preventScroll:!0})},onDismiss:()=>{oe=!1},onPick:async C=>{_t&&vt();const Ie=Ka(P,C,Le);if(m==="project_config"&&ra(L)===ra(Ie))return;xt="",oa="",m==="project_config"&&(ro(),Rt=!1,(Ie.level!=="floor"||Ie.floorId!==Ue)&&(Ht=null),(Ie.level!=="building"&&Ie.level!=="floor"||Ie.buildingId!==be)&&(ft="all",wt="")),(m==="connections"||m==="acceptance"||Ie.level==="project"||Ie.level==="all-projects")&&(O=Ie),m==="connections"&&(Ye="all",at="",$t=null,ht=null),m==="project_config"&&Ie.level==="all-projects"&&Le&&(Ft={selector:`[data-global-space-pick="project:${CSS.escape(Le)}"].dep-project-card`,scrollTop:Nt.get("all")}),L=Ie,Le=Ie.level==="all-projects"?"":Ie.projectId,Ie.level==="floor"?wa(Ie.floorId):(be=Ie.level==="building"?Ie.buildingId:"",Ue="",gt=null,Bt=!1,se=!1),m==="project_config"&&(h=Ie.level==="floor"||Ie.level==="building"?Ie.level:"overview",Pt="zones"),Gt=null;const te=K={nav:m,key:ra(Ie)};V();try{await Promise.all([Ca(),vn(),qt()])}catch(pt){!Dt&&K===te&&m===te.nav&&ra(L)===te.key&&It(pt)}if(K!==te||(K=void 0,Dt||m!==te.nav||ra(L)!==te.key))return;const Ze=document.activeElement?.matches("button.pacom-path-trigger")&&e.contains(document.activeElement);V(),Ze&&e.querySelector("button.pacom-path-trigger")?.focus({preventScroll:!0})}})}function Ar(){const E=e.querySelector("[data-object-directory]");if(E){const r=ra(L),u=Z.get(r)??{mode:"cards",query:"",sort:"default"};Z.set(r,u),ae=Ec(E,u,P.projects,bi,t.projectMap),ee&&u.selectedId&&!Ft&&(Ft={selector:`[data-directory-entry="${CSS.escape(u.selectedId)}"]:not([hidden]) .dep-project-card`,scrollTop:u.scrollTop}),ee=!1}const C=e.querySelector("[data-return-whole]");C&&(C.onclick=()=>it("building",!0));const Ie=e.querySelector(".dep-building-photo");Ie&&(Ie.open=Yt===be,Ie.ontoggle=()=>{Ie.isConnected&&(Yt=Ie.open?be:void 0)});const te=e.querySelector("[data-recorded-map]"),Ze=te&&P.projects.find(r=>r.id===Le);te&&Ze&&t.projectMap&&(H=kc(te,Ze,t.projectMap)),e.querySelector("[data-reload-created]")?.addEventListener("click",()=>{je&&zo(je)}),e.querySelector("[data-return-projects]")?.addEventListener("click",()=>{je&&zo(je,!0)}),e.querySelector("[data-reload-after-deletion]")?.addEventListener("click",r=>{fn&&(r.currentTarget.disabled=!0,js(fn))}),e.querySelectorAll(".dep-action-popover").forEach(r=>{r.addEventListener("toggle",()=>{if(!r.matches(":popover-open"))return;const u=e.querySelector(`[popovertarget="${CSS.escape(r.id)}"]`);if(u){if(!CSS.supports("position-area","bottom span-left")){const x=u.getBoundingClientRect();r.style.left=Math.max(8,Math.min(x.right-r.offsetWidth,innerWidth-r.offsetWidth-8))+"px",r.style.top=(x.bottom+r.offsetHeight+8<innerHeight?x.bottom+4:Math.max(8,x.top-r.offsetHeight-4))+"px"}r.querySelector("button:not(:disabled)")?.focus({preventScroll:!0})}})});const pt=be,bt=ji.get(pt)??{floorZoom:1,detail:!0};if(ji.set(pt,bt),Oo=Yc(e,bt),e.querySelector("[data-refresh-diagnostic]")?.addEventListener("click",()=>{if(gn){const r=gn.request;Fn(r.kind,r.objectId,r.deviceIds,r.floorId,!0)}}),m==="project_config"&&h==="floor"){const r=P.floors.find(u=>u.id===Ue&&u.buildingId===be);r&&f.bind(e,r,Ii(r.id),async u=>{if(!t.saveFloorManagementBoundary||u.floorId!==Ue||m!=="project_config")throw new Error("请返回原楼层后再保存管理范围。");const x=await t.saveFloorManagementBoundary(u);return P={...P,floors:P.floors.map(T=>T.id===x.id?x:T)},m==="project_config"&&h==="floor"&&Ue===x.id&&V(),x}),r&&c.bind(e,Cs(r),{save:u=>{if(!t.upsertZone||m!=="project_config"||h!=="floor"||Ue!==u.floorId)throw new Error("请返回原楼层后保存功能区。");return t.upsertZone(u)},saved:u=>{P={...P,zones:P.zones.some(x=>x.id===u.id)?P.zones.map(x=>x.id===u.id?u:x):[...P.zones,u]},m==="project_config"&&h==="floor"&&Ue===u.floorId&&(Jt(`已保存「${u.name}」的功能区轮廓。`),V(),e.querySelector("[data-zone-choice]")?.focus())},remove:ki,reload:Zt})}Ai(e);const et=e.querySelector("[data-device-disclosure]");function Ke(r){fe=r,e.querySelector("[data-device-entry]")?.setAttribute("aria-current",String(m.startsWith("device_")&&!r));const u=e.querySelector("#dep-device-children");u&&(u.hidden=!r),et?.setAttribute("aria-expanded",String(r)),et?.setAttribute("aria-label",r?"收起设备部署子菜单":"展开设备部署子菜单")}et?.addEventListener("click",()=>Ke(!fe)),e.querySelector("[data-device-entry]")?.addEventListener("click",()=>{Ke(!0);const r=m.startsWith("device_")?m:"device_marking",u=e.querySelector(`.pacom-unified-rail [data-dep-nav="${r}"]`);r===m?u?.focus():u?.click()}),e.querySelector("[data-pick-target]")?.addEventListener("click",r=>{vt(),Cn=r.currentTarget.dataset.pickTarget==="group"?"group":"device",V()}),e.querySelector("[data-target-floor-form]")?.addEventListener("submit",async r=>{r.preventDefault();const u=Cn,x=String(new FormData(r.currentTarget).get("target")??"");if(!u||!i.scope.canEditDeployment||!Sn(Sa()).some(xe=>xe.id===x))return;const T=L;vt(),wa(x),Gt={nav:m,label:Rn[m].title,scope:T,floorId:x},await qt(),V(),e.querySelector(u==="group"?"[data-open-new-group]":"[data-open-new-dev]")?.click()}),e.querySelectorAll("[data-deploy-floor]").forEach(r=>{r.onclick=async()=>{const u=r.dataset.deployFloor,x=L;P.floors.some(T=>T.id===u)&&(wa(u),Gt={nav:m,label:"楼层列表",scope:x,floorId:u},await qt(),V(),e.querySelector("[data-return-trail]")?.focus({preventScroll:!0}))}}),e.querySelectorAll("[data-dep-nav]").forEach(r=>{r.addEventListener("click",async()=>{const u=r.dataset.depNav??"project_config",x=!!r.closest(".pacom-unified-rail"),T=u==="connections"&&x;if(!(m===u&&x&&!T)){if(T&&(O=L,Ye=Un(Ve,L,i.scope).some(ps)?"attention":"all",at="",$t=null),u.startsWith("device_")&&(fe=!0),ro(),_t&&vt(),m=u,Bt=!1,se=!1,Xt=!1,ht=null,Rt=!1,Gt=null,xt="",fa="",oa="",Ga=null,u==="project_config"){yi(ea),await Zt();return}if((u==="acceptance"||u==="connections")&&(L.level==="all-projects"?O=L:(O.level==="all-projects"||O.projectId!==Le)&&(O=Ka(P,void 0,Le)),L=O),L.level==="floor"?wa(L.floorId):(Ue="",be=L.level==="building"?L.buildingId:"",gt=null),To(),await Promise.all([Ca(),vn()]),await qt(),V(),x){const xe=T&&Ye==="attention"?"[data-conn-status-filter]":`.pacom-unified-rail [data-dep-nav="${u}"]`;e.querySelector(xe)?.focus({preventScroll:!0})}}})}),e.querySelector("[data-return-trail]")?.addEventListener("click",async()=>{if(!Gt)return;const{nav:r,projectOrigin:u,scope:x,deviceId:T,floorId:xe}=Gt;if(x&&(L=Ka(P,x,Le),(r==="connections"||r==="acceptance")&&(O=L),Ue=L.level==="floor"?L.floorId:"",be=L.level==="floor"||L.level==="building"?L.buildingId:"",L.level!=="all-projects"&&(Le=L.projectId),Bt=!1,gt=null),Gt=null,m=r,xt="",fa="",oa="",r==="project_config"){yi(u),await Zt();return}await Ca(),r==="connections"&&await vn(),await qt(),V(),xe&&e.querySelector(`[data-deploy-floor="${CSS.escape(xe)}"], [data-matrix-floor="${CSS.escape(xe)}"]`)?.focus(),T&&e.querySelector(`[data-open-scoped-device="${CSS.escape(T)}"], [data-topo-jump="${CSS.escape(T)}"], [data-matrix-device="${CSS.escape(T)}"]`)?.focus(),gt&&e.querySelector(`[data-topo-jump="${CSS.escape(gt)}"]`)?.focus({preventScroll:!0})}),e.querySelector("[data-dismiss-canvas-notice]")?.addEventListener("click",()=>{fa="",V()}),e.querySelector("[data-toggle-l2-more]")?.addEventListener("click",r=>{r.stopPropagation(),Rt=!Rt,V()}),e.querySelector("[data-batch-fill-area]")?.addEventListener("click",()=>{Rt=!1,da=!da,V()}),e.querySelectorAll("[data-batch-area-opt]").forEach(r=>{r.addEventListener("change",()=>{r.dataset.batchAreaOpt==="below"&&(Ea=r.checked),r.dataset.batchAreaOpt==="roof"&&(Fa=r.checked),V()})}),e.querySelector("[data-close-batch-area]")?.addEventListener("click",()=>{da=!1,V()}),e.querySelector("[data-apply-batch-area]")?.addEventListener("submit",async r=>{r.preventDefault();const u=r.currentTarget,x=u.dataset.applyBatchArea,T=Number(new FormData(u).get("batchStdArea")??0);if(!Number.isFinite(T)||T<=0)return;const xe=$a(x).filter(De=>De.areaSqm?!1:De.kind==="above"?!0:De.kind==="below"?Ea:De.kind==="roof"?Fa:!1);if(xe.length===0){It("当前勾选范围内没有空缺面积的楼层。"),V();return}try{for(const De of xe)await t.upsertFloor?.({id:De.id,buildingId:De.buildingId,kind:De.kind,level:De.level,name:De.name,areaSqm:T});da=!1,Jt(`已为 ${xe.length} 个楼层（${xe.map(De=>De.name).slice(0,4).join("、")}${xe.length>4?" 等":""}）批量填入面积 ${T} m²。`),await Zt()}catch(De){It(De),V()}}),e.querySelectorAll("[data-drill-building]").forEach(r=>{const u=async()=>{const x=r.dataset.drillBuilding;if(!x)return;const T=P.buildings.find(xe=>xe.id===x);T&&(ro(),Le=T.projectId,be=T.id,Ue="",gt=null,Bt=!1,se=!1,Rt=!1,ft="all",wt="",h="building",Ft={selector:"[data-project-location-current]",scrollTop:Nt.get(T.id)},To(),await Ca(),await qt(),V())};r.addEventListener("click",x=>{const T=x.target?.closest("button, label, input");T&&T!==r||u()}),r.addEventListener("keydown",x=>{!(r instanceof HTMLButtonElement)&&(x.key==="Enter"||x.key===" ")&&x.target===r&&(x.preventDefault(),u())})});function it(r,u=!1){u?(Yt=be,Ft={selector:".dep-building-photo summary",scrollTop:0}):(Yt=void 0,Ft=r==="building"?{selector:`[data-drill-floor-btn="${CSS.escape(Ue)}"]`,scrollTop:Nt.get(be)}:{selector:`[data-drill-building="${CSS.escape(be)}"]`,scrollTop:Nt.get(Le)}),h=r,To(),Ht=null,Rt=!1,xt="",oa="",Ga=null,V()}e.querySelectorAll("[data-proj-drill]").forEach(r=>{r.onclick=()=>it(r.dataset.projDrill??"overview")});const dt=async r=>{P.floors.some(u=>u.id===r&&u.buildingId===be)&&(ro(),wa(r),h="floor",Ft={selector:"[data-rail-pick][aria-pressed=true]"},await qt(),V())};e.querySelectorAll("[data-drill-floor]").forEach(r=>{r.addEventListener("click",u=>{if(u.target?.closest("button, label, input, [data-stop-row]"))return;const x=r.dataset.drillFloor;x&&dt(x)})}),e.querySelectorAll("[data-drill-floor-btn]").forEach(r=>{r.addEventListener("click",u=>{u.stopPropagation();const x=r.dataset.drillFloorBtn;x&&dt(x).then(()=>{r.hasAttribute("data-rail-pick")&&e.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0})})})}),e.querySelectorAll("[data-floor-list-filter]").forEach(r=>{r.addEventListener("click",()=>{ft=r.dataset.floorListFilter??"all",V()})}),Ua(e.querySelector("[data-floor-list-search]"),r=>{wt=r.currentTarget.value,V();const u=e.querySelector("[data-floor-list-search]");u&&(u.focus(),u.setSelectionRange(wt.length,wt.length))}),e.querySelectorAll("[data-floor-detail-tab]").forEach(r=>{r.addEventListener("click",()=>{Pt=r.dataset.floorDetailTab??"zones",V()})}),e.querySelectorAll("[data-jump-floor-marking]").forEach(r=>{r.addEventListener("click",async u=>{u.stopPropagation();const x=r.dataset.jumpFloorMarking,T=P.floors.find(xe=>xe.id===x&&xe.buildingId===be);T&&(Gt={nav:"project_config",label:`${T.name} 配置`,projectOrigin:{level:"floor",projectId:Le,buildingId:be,floorId:T.id}},wa(T.id),m="device_marking",await qt(),V())})}),e.querySelector("[data-jump-floor-config]")?.addEventListener("click",async r=>{const u=r.currentTarget.dataset.jumpFloorConfig;u&&wa(u),m="project_config",h=u?"floor":"overview",Gt=null,await qt(),V()}),e.querySelectorAll("dialog").forEach(r=>{r.addEventListener("cancel",u=>{u.target===r&&(u.preventDefault(),!Ct.saving&&(Ra?Ra=null:Do(),V()))})}),e.querySelectorAll("[data-close-modals]").forEach(r=>{r.addEventListener("click",()=>{Ct.saving||(Do(),V())})}),e.querySelectorAll("[data-modal-scrim]").forEach(r=>{r.addEventListener("click",u=>{u.target===r&&!Ct.saving&&(Do(),V())})}),e.querySelector("[data-confirm-dialog-ok]")?.addEventListener("click",()=>{na&&qr(na.action)}),e.querySelectorAll("[data-open-new-proj]").forEach(r=>{r.addEventListener("click",()=>{vt(),En=!0,dn=Ps(),r.focus({preventScroll:!0}),V()})});const Et=Le;e.querySelector("[data-open-edit-proj]")?.addEventListener("click",()=>{if(Le!==Et)return;vt();const r=P.projects.find(u=>u.id===Et);!r||!t.updateProject||!i.scope.allowedProjectIds.includes(r.id)||!i.scope.canEditDeployment&&!i.scope.projectProfileWriteIds?.includes(r.id)||(Ct.project=r,dn=Ps(r),eo=!0,i.scope.canEditDeployment&&Ei("project",Le),V(),Ct.deletion&&qs())}),e.querySelectorAll("[data-open-new-bld]").forEach(r=>{r.addEventListener("click",()=>{Le!==Et||!i.scope.canEditDeployment||!p.createBuilding||!P.projects.some(u=>u.id===Et)||(vt(),Co=!0,V())})}),e.querySelectorAll("[data-edit-building]").forEach(r=>{r.addEventListener("click",u=>{u.stopPropagation(),Rt=!1,vt(),Za=r.dataset.editBuilding??null,Ct.building=P.buildings.find(x=>x.id===Za),Za&&Ei("building",Za),r.focus({preventScroll:!0}),V(),qs()})}),e.querySelector("[data-open-new-floor]")?.addEventListener("click",()=>{vt(),qo=!0,V()}),e.querySelector("[data-open-batch-modal]")?.addEventListener("click",()=>{vt(),Rt=!1,pn=!0,V()}),e.querySelectorAll("[data-open-new-dev]").forEach(r=>{r.addEventListener("click",()=>{vt(),Ao=!0,V()})}),e.querySelector("[data-open-new-group]")?.addEventListener("click",()=>{vt(),Kt={mode:"create",track:"mesh_auto",draftName:"",draftType:oi.mesh_auto[0],draftMemberIds:[]},V()}),e.querySelectorAll("[data-edit-group]").forEach(r=>{r.addEventListener("click",()=>{const u=ye.find(x=>x.id===r.dataset.editGroup);u&&(vt(),Kt={mode:"edit",groupId:u.id,track:u.track,draftName:u.name,draftType:u.groupType,draftMemberIds:[...u.deviceIds]},V())})}),e.querySelector("[data-group-draft-name]")?.addEventListener("input",r=>{Kt&&(Kt.draftName=r.currentTarget.value)}),e.querySelector("[data-group-draft-type]")?.addEventListener("change",r=>{Kt&&(Kt.draftType=r.currentTarget.value)}),e.querySelectorAll("[data-group-draft-member]").forEach(r=>{r.addEventListener("change",()=>{if(!Kt)return;const u=new Set(Kt.draftMemberIds);r.checked?u.add(r.value):u.delete(r.value),Kt.draftMemberIds=Array.from(u),Ot="",V()})}),e.querySelector("[data-group-modal-track]")?.addEventListener("change",r=>{if(!Kt)return;const u=r.currentTarget.value??"mesh_auto",x=oi[u],T=x.includes(Kt.draftType)?Kt.draftType:x[0],xe=new Set((u==="mesh_auto"?z.filter(ln):z).map(De=>De.id));Kt={...Kt,track:u,draftType:T,draftMemberIds:Kt.draftMemberIds.filter(De=>xe.has(De))},V()}),e.querySelector("[data-open-new-conn]")?.addEventListener("click",()=>{vt(),Xt=!1,ht=null,so={mode:"create"};const r=L;qn={projectId:r.level==="all-projects"?"":r.projectId,name:"",protocol:"bacnet_ip",endpoint:"",buildingId:r.level==="building"||r.level==="floor"?r.buildingId:"",floorId:r.level==="floor"?r.floorId:""},V()}),e.querySelectorAll("[data-edit-conn]").forEach(r=>{r.addEventListener("click",()=>{const u=r.dataset.editConn;u&&(vt(),ht=null,so={mode:"edit",connectionId:u},V())})}),e.querySelectorAll("[data-open-freeze-floor]").forEach(r=>{r.addEventListener("click",()=>{const u=r.dataset.openFreezeFloor??"";vt(),io=u||Ue,mn=!0,V()})});const jt=e.querySelector("form.dep-object-form");jt&&Cr(jt),e.querySelector("[data-delete-proj]")?.addEventListener("click",r=>{const u=r.currentTarget.dataset.deleteProj,x=P.projects.find(T=>T.id===u);!u||!x||No("project",u)||(na={title:`删除项目「${x.name}」`,body:"将同时移除该项目下的全部楼宇、楼层与功能区配置，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_project",projectId:u}},V())}),e.querySelector("[data-delete-building]")?.addEventListener("click",r=>{const u=r.currentTarget.dataset.deleteBuilding,x=P.buildings.find(T=>T.id===u);!u||!x||No("building",u)||(na={title:`删除楼宇「${x.name}」`,body:"将同步删除该楼宇下的全部楼层底图与功能区配置，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_building",buildingId:u}},V())}),e.querySelectorAll("[data-fill-missing-floors]").forEach(r=>{r.addEventListener("click",async u=>{u.stopPropagation(),Rt=!1;const x=r.dataset.fillMissingFloors;if(x)try{const T=await Ir(x);Jt(T>0?"已核对并补齐规划楼层。":"当前楼宇楼层已完整。"),await Zt()}catch(T){It(T),V()}})}),e.querySelector("[data-create-floor]")?.addEventListener("submit",async r=>{r.preventDefault();const u=r.currentTarget,x=u.dataset.createFloor,T=new FormData(u),xe=String(T.get("fName")??"").trim().toUpperCase(),De=String(T.get("fArea")??"").trim();if($s={name:xe,area:De},!xe)return;const tt=zn(xe)??xe;if($a(x).some(ca=>(zn(ca.name)??ca.name.toUpperCase())===tt)){Ot=`楼层「${xe}」已存在，请使用其他名称。`,V(),e.querySelector('[data-create-floor] input[name="fName"]')?.focus();return}const Tt=Ho(xe),Wt=Tt>=999?"roof":Tt<0?"below":"above",At=Tt>=999?99:Tt||1;try{const ca=await t.upsertFloor?.({buildingId:x,kind:Wt,level:At,name:xe,areaSqm:De?Number(De):null});vt(),ca&&(Ue=ca.id),xt=`已新增楼层「${xe}」，可继续添加楼层或点击行内「配置」进入单层底图工作台。`,await Zt()}catch(ca){Ot=la(ca),V()}});const We=e.querySelector("[data-save-floor]");if(We&&p.spatial&&i.scope.canEditDeployment){const r=We.dataset.saveFloor,u=We.elements.namedItem("fName"),x=We.elements.namedItem("fArea"),T=l.get(r);T&&(u.value=T.name,x.value=T.area),We.addEventListener("input",()=>{l.set(r,{name:u.value,area:x.value})})}We?.addEventListener("submit",async r=>{r.preventDefault();const u=r.currentTarget,x=u.dataset.saveFloor,T=P.floors.find(ia=>ia.id===x);if(!T||!i.scope.canEditDeployment||!t.upsertFloor||!i.scope.allowedFloorIds.includes(x))return;const xe=l.get(x),De=new FormData(u),tt=String(De.get("fName")??"").trim()||T.name,kt=String(De.get("fArea")??"").trim(),Tt=zn(tt)??tt.toUpperCase();if($a(T.buildingId).some(ia=>ia.id!==T.id&&(zn(ia.name)??ia.name.toUpperCase())===Tt)){oa=`楼层「${tt}」已存在，请避免重复命名。`,V();return}const At=Ho(tt),ca=At>=999?"roof":At<0?"below":"above",Dn=At>=999?99:At||T.level;try{await t.upsertFloor({id:T.id,buildingId:T.buildingId,kind:ca,level:Dn,name:tt,areaSqm:kt?Number(kt):null}),l.get(x)===xe&&l.delete(x),xt=`已保存楼层「${tt}」属性。`,await Zt()}catch(ia){It(ia),V()}}),e.querySelector("[data-delete-floor]")?.addEventListener("click",r=>{const u=r.currentTarget.dataset.deleteFloor,x=P.floors.find(xe=>xe.id===u);if(!u||!x)return;const T=ns(u,P,i.scope,!!t.deleteFloor,G.get(u),Me[u]);if(T){It(T),V();return}vt(),na={title:`删除楼层「${x.name}」`,body:"将同时移除本层的平面底图与功能区划分，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_floor",floorId:u}},V()});async function lt(r,u){const x=P.floors.find(T=>T.id===r);if(x)try{const T=await as(u,1800,.84);await t.upsertFloor?.({id:x.id,buildingId:x.buildingId,kind:x.kind,level:x.level,name:x.name,areaSqm:x.areaSqm,expectedPlanVersion:x.plan?.planVersion??0,planImageUrl:T}),ua?.floorId===x.id&&(ua=null),Jt(`已更新「${x.name}」平面底图（${u.name}）。`),await Zt()}catch(T){It(T),V()}}e.querySelectorAll("[data-upload-floor]").forEach(r=>{r.addEventListener("change",()=>{const u=r.dataset.uploadFloor,x=r.files?.[0];u&&x&&lt(u,x)})});const ze=e.querySelector("[data-single-floor-drop]");ze&&i.scope.canEditDeployment&&p.spatial&&(ze.addEventListener("dragover",r=>{r.preventDefault(),ze.classList.add("is-drop-active")}),ze.addEventListener("dragleave",()=>{ze.classList.remove("is-drop-active")}),ze.addEventListener("drop",r=>{r.preventDefault(),ze.classList.remove("is-drop-active");const u=ze.dataset.singleFloorDrop,x=Array.from(r.dataTransfer?.files??[]).find(T=>T.type.startsWith("image/"));u&&x&&lt(u,x)})),e.querySelector("[data-clear-floor-plan]")?.addEventListener("click",r=>{const u=r.currentTarget.dataset.clearFloorPlan,x=P.floors.find(T=>T.id===u);!u||!x||(vt(),na={title:`清空「${x.name}」平面底图`,body:"清空后本层将回到无图状态（不会删除已绑定的设备物理安装记录）。确认清空吗？",confirmLabel:"确认清空",danger:!0,action:{kind:"clear_floor_plan",floorId:u}},V())}),e.querySelectorAll("[data-open-lightbox]").forEach(r=>{r.addEventListener("click",u=>{u.stopPropagation();const x=r.dataset.lbTitle??"平面底图预览",T=r.dataset.lbSrc??"";T&&(Ra={title:x,imageUrl:T},V())})}),e.querySelector("[data-close-lightbox]")?.addEventListener("click",()=>{Ra=null,V()}),e.querySelector("[data-lightbox-scrim]")?.addEventListener("click",r=>{r.target===r.currentTarget&&(Ra=null,V())});function St(r,u){if(!r||u.length===0)return;const x=$a(r),T=new Map;x.forEach(xe=>{const De=zn(xe.name)??xe.name.toUpperCase();T.set(De,T.has(De)?null:xe)}),!un&&(va.push(...u.map(xe=>{const De=zn(xe.name),tt=De?T.get(De):void 0;return{id:crypto.randomUUID(),file:xe,matchedFloorId:tt?.id??null,error:xe.type&&!xe.type.startsWith("image/")?"文件不是图片，请移除后选择楼层图":void 0}})),Ot="",pn=!0,V())}e.querySelector("[data-batch-upload-floors]")?.addEventListener("change",r=>{const u=r.currentTarget;St(u.dataset.batchUploadFloors??"",Array.from(u.files??[]))});const Lt=e.querySelector("[data-batch-dropzone]");Lt&&i.scope.canEditDeployment&&p.spatial&&(Lt.addEventListener("dragover",r=>{r.preventDefault(),to||(to=!0,Lt.style.borderColor="var(--pacom-accent-solid)",Lt.style.background="var(--pacom-accent-soft)")}),Lt.addEventListener("dragleave",()=>{to=!1,Lt.style.borderColor="",Lt.style.background=""}),Lt.addEventListener("drop",r=>{r.preventDefault(),to=!1;const u=Array.from(r.dataTransfer?.files??[]);St(Lt.dataset.batchDropzone??"",u)})),e.querySelectorAll("[data-batch-override-floor]").forEach(r=>{r.addEventListener("change",()=>{const u=va.find(x=>x.id===r.dataset.batchOverrideFloor);u&&(u.matchedFloorId=r.value||null,V())})}),e.querySelector("[data-cancel-batch-upload]")?.addEventListener("click",()=>{va=[],V()}),e.querySelectorAll("[data-remove-batch-file]").forEach(r=>{r.onclick=()=>{un||(va=va.filter(u=>u.id!==r.dataset.removeBatchFile),V())}}),e.querySelector("[data-confirm-batch-upload]")?.addEventListener("click",async()=>{if(un||!i.scope.canEditDeployment||!t.upsertFloor)return;const r=$a(be);if(!Tl(va,r).ready){Ot="请逐张选择不同的目标楼层，或移除不需要的文件。",V();return}const u=[...va];un=!0,Ot="",V();for(const x of u){const T=r.find(xe=>xe.id===x.matchedFloorId);try{if(!i.scope.allowedFloorIds.includes(T.id))throw new Error("当前账号无法更换该楼层图纸");const xe=await as(x.file,1800,.84);await t.upsertFloor({id:T.id,buildingId:T.buildingId,kind:T.kind,level:T.level,name:T.name,areaSqm:T.areaSqm,expectedPlanVersion:T.plan?.planVersion??0,planImageUrl:xe}),va=va.filter(De=>De.id!==x.id),ao.push(`${x.file.name} → ${T.name}`),ua?.floorId===T.id&&(ua=null)}catch(xe){x.error=la(xe)}}un=!1,va.length?Ot="以下文件未导入。成功文件已单独记录，重试只处理剩余文件。":(xt=`已导入 ${ao.length} 张底图：${ao.join("、")}。`,vt()),await Zt(),pn||hi()}),e.querySelectorAll("[data-apply-zone-tpl]").forEach(r=>{r.addEventListener("click",async()=>{const u=er.find(T=>T.key===r.dataset.applyZoneTpl),x=P.floors.find(T=>T.id===r.dataset.tplFloor);if(!(!u||!x))try{for(const T of u.items)await t.upsertZone?.({floorId:x.id,name:`${x.name} ${T.suffix}`,category:T.category});xt=`已按「${u.label}」模板为 ${x.name} 创建 ${u.items.length} 个功能区。`,await Zt()}catch(T){It(T),V()}})}),e.querySelector("[data-attach-doc]")?.addEventListener("change",async r=>{const u=r.currentTarget,x=u.dataset.attachDoc,T=u.files?.[0],xe=P.floors.find(tt=>tt.id===x);if(!x||!T||!xe||!t.attachFloorDoc)return;const De=T.size>=1024*1024?`${(T.size/(1024*1024)).toFixed(1)} MB`:`${Math.max(1,Math.round(T.size/1024))} KB`;try{if(!T.size||T.size>4*1024*1024)throw new Error("请选择非空且不超过 4 MB 的工程资料。");dr(T.name,T.type);const tt=await ar(T);if(Dt||Ue!==x)return;await t.attachFloorDoc({floorId:x,name:T.name,category:Bc(T.name),boundScope:`${xe.name} ｜ 工程资料`,planVersion:xe.plan?.planVersion,updatedAt:new Date().toISOString().slice(0,10),size:De,fileUrl:tt,mimeType:T.type||void 0}),xt=`已为 ${xe.name} 关联文档「${T.name}」。`,await qt(),V()}catch(tt){It(tt),V()}}),e.querySelectorAll("[data-doc-category]").forEach(r=>{r.addEventListener("change",async()=>{const u=r.dataset.docCategory;if(!(!u||!t.updateFloorDocCategory))try{await t.updateFloorDocCategory(u,r.value),xt=`已更新资料分类为「${r.value}」。`,await qt(),V()}catch(x){It(x),V()}})}),e.querySelectorAll("[data-del-doc]").forEach(r=>{r.addEventListener("click",()=>{const u=r.dataset.delDoc,x=re.find(T=>T.id===u);!u||!x||(vt(),na={title:`移除工程资料「${x.name}」`,body:"移除后将不再在此楼层的工程资料列表中显示，确认移除吗？",confirmLabel:"确认移除",danger:!0,action:{kind:"delete_doc",docId:u}},V())})}),e.querySelectorAll("[data-preview-doc]").forEach(r=>{r.addEventListener("click",async()=>{const u=re.find(T=>T.id===r.dataset.previewDoc);if(!u)return;const x=X;try{const T=await pr(t,u);if(Dt||x!==X||Ue!==u.floorId||!re.some(xe=>xe.id===u.id))return;T.type.startsWith("image/")&&!u.name.toLowerCase().endsWith(".dwg")?Ra={title:u.name,imageUrl:T.url}:(ur(u.name,T.blob),xt="已下载工程附件「"+u.name+"」。")}catch(T){if(Dt||x!==X)return;It(T)}V()})}),e.querySelector("[data-add-zone]")?.addEventListener("submit",async r=>{r.preventDefault();const u=r.currentTarget.dataset.addZone,x=new FormData(r.currentTarget),T=String(x.get("zoneName")??"").trim(),xe=String(x.get("zoneCat")??"office");if(T)try{await t.upsertZone?.({floorId:u,name:T,category:xe}),xt=`已添加功能区「${T}」。`,await Zt()}catch(De){It(De),V()}}),e.querySelectorAll("[data-zone-list-draw]").forEach(r=>{r.addEventListener("click",()=>{const u=P.floors.find(T=>T.id===Ue),x=P.zones.find(T=>T.id===r.dataset.zoneListDraw&&T.floorId===Ue);!u||!x||!Cs(u).canWrite(x.id)||(c.open(u,x),V(),e.querySelector("[data-zone-name], [data-zone-reload]")?.focus())})}),e.querySelectorAll("[data-edit-zone]").forEach(r=>{r.addEventListener("click",()=>{Ht=r.dataset.editZone??null,V()})}),e.querySelector("[data-cancel-edit-zone]")?.addEventListener("click",()=>{Ht=null,V()}),e.querySelector("[data-save-edit-zone]")?.addEventListener("submit",async r=>{r.preventDefault();const u=r.currentTarget,x=new FormData(u),T=String(x.get("zName")??"").trim(),xe=String(x.get("zCat")??"office");if(T)try{await t.upsertZone?.({id:u.dataset.saveEditZone,floorId:u.dataset.zoneFloor,name:T,category:xe,expectedRevision:P.zones.find(De=>De.id===u.dataset.saveEditZone)?.revision??0}),Ht=null,xt=`已更新功能区「${T}」。`,await Zt()}catch(De){It(De),V()}}),e.querySelectorAll("[data-del-zone]").forEach(r=>{r.addEventListener("click",()=>{const u=r.dataset.delZone,x=P.zones.find(T=>T.id===u);x&&ki(x)})}),e.querySelectorAll("[data-open-copy-zones]").forEach(r=>{r.addEventListener("click",()=>{const u=r.dataset.openCopyZones??null;vt(),oo=u,Ta=new Set,V()})}),e.querySelectorAll("[data-copy-preset]").forEach(r=>{r.addEventListener("click",()=>{const u=r.dataset.copyPreset,x=$a(be).filter(T=>T.id!==oo);u==="empty"?Ta=new Set(x.filter(T=>T.kind==="above"&&P.zones.filter(xe=>xe.floorId===T.id).length===0).map(T=>T.id)):u==="above"?Ta=new Set(x.filter(T=>T.kind==="above").map(T=>T.id)):Ta.clear(),V()})}),e.querySelectorAll("[data-copy-target-floor]").forEach(r=>{r.addEventListener("change",()=>{const u=r.dataset.copyTargetFloor;u&&(r.checked?Ta.add(u):Ta.delete(u),V())})}),e.querySelector("[data-confirm-copy-zones]")?.addEventListener("click",async r=>{const u=r.currentTarget.dataset.confirmCopyZones,x=Array.from(Ta);if(!(!u||x.length===0))try{const T=await t.copyZonesToFloors?.(u,x)??0;vt(),Ta.clear(),xt=`已将当前层功能区复用至 ${x.length} 个目标楼层（共新增 ${T} 个功能区）。`,await Zt()}catch(T){It(T),V()}}),e.querySelectorAll("[data-scrubber-floor]").forEach(r=>{r.addEventListener("click",async()=>{const u=r.dataset.scrubberFloor;u&&(wa(u),await qt(),V(),e.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0}))})}),e.querySelector("[data-compact-search]")?.addEventListener("click",()=>{pa=!0,V(),e.querySelector("[data-dep-canvas-search]")?.focus()});const xa=e.querySelector("[data-dep-canvas-search]");xa?.addEventListener("focus",()=>{pa||(pa=!0,V(),e.querySelector("[data-dep-canvas-search]")?.focus())}),Ua(xa,r=>{La=r.currentTarget.value,pa=!0,V();const u=e.querySelector("[data-dep-canvas-search]");u&&(u.focus(),u.setSelectionRange(La.length,La.length))}),e.querySelector("[data-toggle-hud-pool]")?.addEventListener("click",()=>{pa=!pa,V()}),e.querySelector("[data-close-hud-pool]")?.addEventListener("click",()=>{pa=!1,V();const r=e.querySelector("[data-compact-search]");(r?.getClientRects().length?r:e.querySelector("[data-toggle-hud-pool]"))?.focus()}),e.querySelectorAll("[data-dev-filter]").forEach(r=>{r.addEventListener("click",()=>{Mt=r.dataset.devFilter??"all",V()})}),e.querySelectorAll("[data-brush]").forEach(r=>{r.addEventListener("click",()=>{_a=r.dataset.brush??"device",V()})}),e.querySelectorAll("[data-dep-zoom]").forEach(r=>{r.addEventListener("click",()=>{const u=r.dataset.depZoom;u==="in"?J=Math.min(2.6,Number((J+.2).toFixed(2))):u==="out"?J=Math.max(.6,Number((J-.2).toFixed(2))):(J=1,b=0,k=0),Bo()})});const ta=e.querySelector('[data-role="dep-stage"]');if(ta&&!se){let r=!1,u=0,x=0,T=0,xe=0;ta.addEventListener("pointerdown",tt=>{tt.target?.closest("button, input, select, .pacom-hud-search-wrap, .dep-canvas-mode-pill, .dep-canvas-toast")||(r=!0,u=tt.clientX,x=tt.clientY,T=b,xe=k,ta.classList.add("is-panning"),ta.setPointerCapture?.(tt.pointerId))}),ta.addEventListener("pointermove",tt=>{r&&(b=T+(tt.clientX-u),k=xe+(tt.clientY-x),Bo())});const De=()=>{r&&(r=!1,ta.classList.remove("is-panning"))};ta.addEventListener("pointerup",De),ta.addEventListener("pointercancel",De),ta.addEventListener("wheel",tt=>{tt.preventDefault();const kt=tt.deltaY<0?.12:-.12;J=Math.max(.6,Math.min(2.6,Number((J+kt).toFixed(2)))),Bo()},{passive:!1}),ta.addEventListener("dblclick",tt=>{tt.target?.closest("button")||(J=1,b=0,k=0,Bo())})}e.querySelectorAll("[data-drag-pin]").forEach(r=>{r.addEventListener("pointerdown",u=>{if(u.button!==0||se||_a!=="device"||!i.scope.canEditDeployment)return;const x=e.querySelector('[data-role="deploy-plan"]');if(!x)return;const T=r.dataset.dragPin,xe=r.style.left,De=r.style.top,tt=u.clientX,kt=u.clientY;let Tt=!1,Wt=.5,At=.5;const ca=ga=>{const yn=Math.hypot(ga.clientX-tt,ga.clientY-kt);if(!Tt&&yn<5)return;Tt=!0,r.classList.add("is-dragging");const Tn=x.getBoundingClientRect();Wt=Math.max(.02,Math.min(.98,(ga.clientX-Tn.left)/Tn.width)),At=Math.max(.02,Math.min(.98,(ga.clientY-Tn.top)/Tn.height)),r.style.left=`${(Wt*100).toFixed(2)}%`,r.style.top=`${(At*100).toFixed(2)}%`},Dn=()=>{Mo=void 0,window.removeEventListener("pointermove",ca),window.removeEventListener("pointerup",_i),window.removeEventListener("pointercancel",ia),r.classList.remove("is-dragging")},ia=()=>{Dn(),r.style.left=xe,r.style.top=De};Mo=ia;const _i=async()=>{if(Dn(),Dt||!Tt)return;Re=!0,window.setTimeout(()=>{Re=!1},120);const ga=z.find(yn=>yn.id===T);if(ga){if(ga.planPoint&&Math.abs(ga.planPoint.x-Wt)<.001&&Math.abs(ga.planPoint.y-At)<.001){r.style.left=xe,r.style.top=De;return}try{const yn=P.floors.find(Tn=>Tn.id===Ue)?.plan?.planVersion??1;await t.updateDevicePlanPoint({deviceId:ga.id,floorId:Ue,planVersion:yn,x:Wt,y:At,expectedVersion:ga.version}),Jt(`已拖拽微调「${ga.name}」坐标（硬件绑定与物理复核保持不变）。`),await qt(),V()}catch(yn){r.style.left=xe,r.style.top=De,It(yn),V()}}};window.addEventListener("pointermove",ca),window.addEventListener("pointerup",_i),window.addEventListener("pointercancel",ia)})}),Ua(e.querySelector("[data-list-search]"),r=>{Be=r.currentTarget.value,V();const u=e.querySelector("[data-list-search]");u&&(u.focus(),u.setSelectionRange(Be.length,Be.length))}),e.querySelector("[data-list-filter]")?.addEventListener("change",r=>{Ge=r.currentTarget.value??"all",V()}),e.querySelector("[data-list-cat-filter]")?.addEventListener("change",r=>{st=r.currentTarget.value??"all",V()}),e.querySelector("[data-clear-list-filter]")?.addEventListener("click",()=>{Be="",Ge="all",st="all",V()}),e.querySelectorAll("[data-refresh-dep]").forEach(r=>{r.addEventListener("click",async()=>{await Zt(),e.querySelector("[data-refresh-dep]")?.focus({preventScroll:!0})})}),e.querySelector("[data-create-dev]")?.addEventListener("submit",async r=>{if(r.preventDefault(),!t.createDeploymentDevice)return;const u=new FormData(r.currentTarget),x=String(u.get("devName")??"").trim(),T=String(u.get("devPreset")??"sensor"),xe=String(u.get("devZone")??"")||null,De=ai.find(tt=>tt.key===T)??ai[0];if(!(!x||!Ue))try{const tt=await t.createDeploymentDevice({projectId:Le,buildingId:be,floorId:Ue,logicalZoneId:xe,name:x,category:De.category,defaultProxy:De.defaultProxy,defaultRelay:De.defaultRelay});vt(),gt=tt.id,Bt=!0,aa="binding",ie=!1;const kt=!!P.floors.find(Tt=>Tt.id===Ue)?.plan;se=m==="device_marking"&&kt,!kt&&m==="device_marking"&&(pa=!0),Jt(se?`已新增「${x}」（待入网 ｜ 未标记），请点击平面图落点。`:`已新增「${x}」（待入网 ｜ 未标记，${De.hint}）。`),await qt(),ma(z.find(Tt=>Tt.id===tt.id)),V()}catch(tt){Ot=la(tt),V()}}),e.querySelectorAll("[data-pick-dev]").forEach(r=>{r.addEventListener("click",u=>{if(u.stopPropagation(),Re)return;gt=r.dataset.pickDev??null,Bt=!0,aa="binding",ie=!1;const x=z.find(T=>T.id===gt);ma(x),V()})}),e.querySelectorAll("[data-open-dev-drawer]").forEach(r=>{r.addEventListener("click",u=>{if(u.target?.closest("button"))return;gt=r.dataset.openDevDrawer??null,Bt=!0,aa="binding",ie=!1;const x=z.find(T=>T.id===gt);ma(x),V()})}),e.querySelectorAll("[data-open-dev-params]").forEach(r=>{r.addEventListener("click",u=>{u.stopPropagation(),As="more",gt=r.dataset.openDevParams??null,Bt=!0,aa="params",ie=!1;const x=z.find(T=>T.id===gt);ma(x),V()})}),e.querySelectorAll("[data-quick-verify-dev]").forEach(r=>{r.addEventListener("click",async u=>{u.stopPropagation();const x=z.find(T=>T.id===r.dataset.quickVerifyDev);if(!(!x||!x.hardwareBinding))try{await t.updateDeviceHardwareBinding({deviceId:x.id,gatewayId:x.hardwareBinding.gatewayId,protocol:x.hardwareBinding.protocol,networkAddress:x.hardwareBinding.networkAddress,portOrChannel:x.hardwareBinding.portOrChannel,modbusUnitId:x.hardwareBinding.modbusUnitId,physicalInstalled:!0,expectedVersion:x.version}),xt=`已完成「${x.name}」现场物理安装一键复核。`,await qt(),gt===x.id&&ma(z.find(T=>T.id===x.id)),V()}catch(T){It(T),V()}})}),e.querySelectorAll("[data-toggle-edit-dev-meta]").forEach(r=>{r.addEventListener("click",()=>{ie=!ie,V()})}),e.querySelector("[data-save-dev-meta]")?.addEventListener("submit",async r=>{if(r.preventDefault(),!t.updateDeploymentDevice)return;const u=r.currentTarget,x=u.dataset.saveDevMeta,T=new FormData(u),xe=String(T.get("editDevName")??"").trim(),De=String(T.get("editDevZone")??"")||null;if(xe)try{await t.updateDeploymentDevice(x,{name:xe,logicalZoneId:De}),ie=!1,xt=`已更新设备基础信息「${xe}」。`,await qt(),V()}catch(tt){It(tt),V()}}),e.querySelector("[data-del-dev]")?.addEventListener("click",r=>{const u=r.currentTarget.dataset.delDev,x=z.find(T=>T.id===u);!u||!x||(vt(),na={title:`删除设备「${x.name}」`,body:"将同步移除该设备的平面坐标、硬件绑定、关联灯点及分组成员引用，此操作不可撤销。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_device",deviceId:u}},V())}),e.querySelector("[data-open-plan-swap-review]")?.addEventListener("click",r=>{const u=r.currentTarget.dataset.openPlanSwapReview??Ue;vt(),_o=u,V()}),e.querySelector("[data-clear-plan-alert]")?.addEventListener("click",async r=>{const u=r.currentTarget.dataset.clearPlanAlert;if(!(!u||!t.clearPlanChangeAlert))try{const x=B[u];if(!x||u!==Ue)return;await t.clearPlanChangeAlert(u,{expectedPlanVersion:x.currentVersion,devices:z.filter(T=>T.floorId===u&&T.planPoint).map(T=>({deviceId:T.id,version:T.version})),lightMarkers:ne.filter(T=>T.floorId===u).map(({id:T,x:xe,y:De})=>({id:T,x:xe,y:De}))}),await qt(),delete B[u],vt(),Jt("已确认换图后的设备点位无误，请前往「交付验收」重新执行全层自检后方可冻结新版本。"),V()}catch(x){It(x),V()}}),e.querySelectorAll("[data-drawer-tab]").forEach(r=>{r.addEventListener("click",()=>{aa=r.dataset.drawerTab??"binding",V()})}),e.querySelector("[data-close-sel]")?.addEventListener("click",Ci),e.querySelectorAll("[data-toggle-place]").forEach(r=>{r.addEventListener("click",()=>{m!=="device_marking"?(m="device_marking",se=!0):se=!se,V()})}),e.querySelectorAll("[data-binding-field]").forEach(r=>{const u=()=>{const x=z.find(xe=>xe.id===gt);if(!x||((!W||W.deviceId!==x.id)&&ma(x),!W))return;const T=r.dataset.bindingField;if(T==="protocol"?W.protocol=r.value:T==="gatewayId"?W.gatewayId=r.value:T==="networkAddress"?W.networkAddress=r.value:T==="portOrChannel"?W.portOrChannel=r.value:T==="modbusUnitId"&&(W.modbusUnitId=r.value),T==="protocol"){const xe=e.querySelector("[data-modbus-unit]");xe&&(xe.hidden=!r.value.startsWith("modbus_"))}he.set(x.id,{draft:{...W},version:he.get(x.id)?.version??x.version})};r.addEventListener("input",u),r.addEventListener("change",u)}),e.querySelector("[data-toggle-phys]")?.addEventListener("click",()=>{const r=z.find(u=>u.id===gt);r&&((!W||W.deviceId!==r.id)&&ma(r),W&&(W.physicalInstalled=!W.physicalInstalled,he.set(r.id,{draft:{...W},version:he.get(r.id)?.version??r.version})),V())}),e.querySelectorAll("[data-ping-dev]").forEach(r=>{r.addEventListener("click",u=>{u.stopPropagation();const x=z.find(T=>T.id===r.dataset.pingDev);x&&Fn("identify",x.id,[x.id],x.floorId)})}),e.querySelector("[data-add-light-marker]")?.addEventListener("click",async r=>{if(!t.addLightMarker)return;const u=r.currentTarget.dataset.addLightMarker,x=ne.filter(T=>T.deviceId===u).length+1;try{await t.addLightMarker({deviceId:u,floorId:Ue,channel:`回路 ${x}`,label:`照明点位 ${x}`,x:Math.min(.86,.35+x*.1),y:.42}),_a="light_marker",Jt(`已新增「回路 ${x}」可视化灯点。`),await qt(),V()}catch(T){It(T),V()}}),e.querySelectorAll("[data-del-light-marker]").forEach(r=>{r.addEventListener("click",async()=>{if(!t.deleteLightMarker)return;const u=r.dataset.delLightMarker;if(u)try{await t.deleteLightMarker(u),await qt(),V()}catch(x){It(x),V()}})}),e.querySelectorAll("[data-toggle-mesh-role]").forEach(r=>{r.addEventListener("click",async()=>{if(!t.updateMeshRole)return;const u=r.dataset.meshDev,x=r.dataset.toggleMeshRole,T=ce[u]??{proxy:!1,relay:!1,meshUuid:tr(Ue)};try{await t.updateMeshRole(u,Ue,{[x]:!T[x]}),ua?.floorId===Ue&&(ua=null),Jt(`已更新节点 ${x.toUpperCase()} 状态，请前往「设备网络」重新同步边缘。`),await qt(),V()}catch(xe){It(xe),V()}})}),e.querySelector('[data-role="deploy-plan"]')?.addEventListener("click",async r=>{if(Re)return;const u=z.find(De=>De.id===gt),x=r.currentTarget.getBoundingClientRect(),T=Math.max(.02,Math.min(.98,(r.clientX-x.left)/x.width)),xe=Math.max(.02,Math.min(.98,(r.clientY-x.top)/x.height));if(se&&u){try{const De=P.floors.find(tt=>tt.id===Ue)?.plan?.planVersion??1;await t.updateDevicePlanPoint({deviceId:u.id,floorId:Ue,planVersion:De,x:T,y:xe,expectedVersion:u.version}),se=!1,Jt(`已更新「${u.name}」图上坐标（硬件绑定与物理复核保持不变）。`),await qt(),V()}catch(De){It(De),V()}return}if(_a==="light_marker"&&u?.category==="lighting"&&i.scope.canEditDeployment&&t.addLightMarker){const De=ne.filter(tt=>tt.deviceId===u.id).length+1;try{await t.addLightMarker({deviceId:u.id,floorId:Ue,channel:`回路 ${De}`,label:`灯点 ${De}`,x:Number(T.toFixed(4)),y:Number(xe.toFixed(4))}),Jt(`已为「${u.name}」布置「回路 ${De}」可视化灯点。`),await qt(),V()}catch(tt){It(tt),V()}}}),e.querySelector("[data-discard-binding]")?.addEventListener("click",async()=>{const r=gt;r&&(he.delete(r),await qt(),ma(z.find(u=>u.id===r)),V(),e.querySelector('[data-binding-field="networkAddress"]')?.focus())}),e.querySelector('[data-role="binding-form"]')?.addEventListener("submit",async r=>{r.preventDefault();const u=z.find(tt=>tt.id===gt);if(!u)return;const x=new FormData(r.currentTarget),T=String(x.get("gatewayId")??"").trim(),xe=String(x.get("networkAddress")??"").trim(),De=String(x.get("portOrChannel")??"").trim();if(u.category!=="gateway"&&!T){oa="请先为本层登记并选择所属上游网关，再保存硬件绑定。",V();return}if(!xe){oa="请填写设备网络地址或通信主题后再保存硬件绑定。",V();return}try{await t.updateDeviceHardwareBinding({deviceId:u.id,gatewayId:u.category==="gateway"?u.id:T,protocol:String(x.get("protocol")),networkAddress:xe,portOrChannel:De,modbusUnitId:String(x.get("protocol")).startsWith("modbus_")&&x.get("modbusUnitId")?Number(x.get("modbusUnitId")):void 0,physicalInstalled:W?.deviceId===u.id?W.physicalInstalled:u.physicalInstalled,expectedVersion:he.get(u.id)?.version??u.version}),he.delete(u.id),oa="",ua?.floorId===Ue&&(ua=null),Jt(`已保存「${u.name}」硬件绑定与物理复核状态。`),await qt(),gt===u.id&&ma(z.find(tt=>tt.id===u.id)),V()}catch(tt){It(tt),V()}}),e.querySelector("[data-retry-device-params]")?.addEventListener("click",async()=>{await qt(),V()});const za=e.querySelector("[data-save-dev-params]");if(za){const r=za.dataset.saveDevParams,u=z.find(xe=>xe.id===r),x=q.get(r),T=za.querySelector("[type=submit]");if(u&&x?.state==="loaded"&&i.scope.canEditDeployment&&t.saveDeviceParams){const xe=t.saveDeviceParams.bind(t);za.addEventListener("input",()=>{T.disabled=Se.has(r)||!rl(za,u,x.values)}),za.addEventListener("submit",async De=>{De.preventDefault();const tt=rl(za,u,x.values);if(!(!tt||Se.has(r)||!i.scope.canEditDeployment||Ue!==u.floorId||q.get(r)!==x)){T.disabled=!0,Se.add(r);try{if(await xe(r,u.floorId,tt,x.signature),Dt||Ue!==u.floorId)return;ua?.floorId===u.floorId&&(ua=null),Jt("已保存设备自治参数，请重新同步边缘配置并执行全层自检。"),await qt()}catch(kt){!Dt&&Ue===u.floorId&&(q.set(r,{state:"error",message:"参数未确认保存，请重新读取。"+la(kt)}),It(kt))}finally{Se.delete(r),!Dt&&Ue===u.floorId&&V()}}})}}e.querySelector("[data-ftt-test]")?.addEventListener("click",()=>{const r=z.find(u=>u.id===gt);r&&$i(r)}),e.querySelectorAll("[data-ftt-dev]").forEach(r=>{r.addEventListener("click",u=>{u.stopPropagation();const x=z.find(T=>T.id===r.dataset.fttDev);x&&$i(x)})}),e.querySelectorAll("[data-batch-ftt]").forEach(r=>{r.addEventListener("click",()=>void wi(Ue))}),e.querySelectorAll("[data-floor-ftt]").forEach(r=>{r.addEventListener("click",()=>{const u=r.dataset.floorFtt;u&&wi(u)})}),e.querySelector("[data-dismiss-ftt]")?.addEventListener("click",()=>{ua=null,V()}),e.querySelectorAll("[data-export-inv]").forEach(r=>{r.addEventListener("click",()=>kr())}),e.querySelector("[data-group-select-ls]")?.addEventListener("click",()=>{if(!Kt)return;const r=z.filter(x=>ln(x)&&(x.category==="lighting"||x.category==="sensor")).map(x=>x.id),u=new Set([...Kt.draftMemberIds,...r]);Kt.draftMemberIds=Array.from(u),Ot="",V()}),e.querySelector("[data-save-group]")?.addEventListener("submit",async r=>{if(r.preventDefault(),!t.upsertDeviceGroup)return;const u=r.currentTarget,x=u.dataset.saveGroup||void 0,T=new FormData(u),xe=String(T.get("gName")??"").trim(),De=T.get("gTrack")??"mesh_auto",tt=String(T.get("gType")??"灯光联动组"),kt=Array.from(new Set(T.getAll("gMemberIds").map(Wt=>String(Wt)).filter(Boolean)));if(!xe)return;const Tt=kt.map(Wt=>z.find(At=>At.id===Wt)).filter(Wt=>!!(Wt&&Wt.category!=="gateway"));if(De==="mesh_auto"&&tt.includes("灯")&&!Tt.some(Wt=>Wt.category==="lighting")){Ot="端侧灯光联动组至少需勾选 1 台照明执行设备（驱动器 / 开关面板），不可创建仅含网关或传感器的空壳组；可点击上方「一键勾选本层照明与传感」。",V();return}if(Tt.length===0){Ot="请至少选择 1 台受控末端或传感器设备，不可创建空壳分组。",V();return}try{await t.upsertDeviceGroup({id:x,track:De,groupType:tt,name:xe,floorId:Ue,includesAdapter:De==="mesh_auto",deviceIds:kt}),vt(),Jt(`${x?"已更新":"已新建"}${De==="mesh_auto"?"端侧蓝牙 Mesh 自治组":"云端业务分组"}「${xe}」（${kt.length} 台成员）。`),await qt(),V()}catch(Wt){Ot=la(Wt),V()}}),e.querySelectorAll("[data-del-group]").forEach(r=>{r.addEventListener("click",()=>{const u=r.dataset.delGroup,x=ye.find(T=>T.id===u);!u||!x||(vt(),na={title:`删除设备分组「${x.name}」`,body:"删除分组不会移除成员设备，但会解除该群组的批量联动配置。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_group",groupId:u}},V())})}),e.querySelectorAll("[data-test-group]").forEach(r=>{r.addEventListener("click",()=>{const u=ye.find(T=>T.id===r.dataset.testGroup);if(!u)return;const x=z.filter(T=>u.deviceIds.includes(T.id)&&T.category!=="gateway");x.length&&Fn("group_test",u.id,x.map(T=>T.id),Ue)})}),e.querySelector("[data-run-mesh-check]")?.addEventListener("click",()=>xr()),e.querySelector("[data-clear-mesh-findings]")?.addEventListener("click",()=>{ot=[],V()}),e.querySelector("[data-sync-edge]")?.addEventListener("click",async()=>{if(!t.syncEdgeGateway||!Ue){It("当前未选中可同步的楼层或后端同步接口未就绪。"),V();return}const r=Ue;if(!i.scope.canEditDeployment||!Ja(P,i.scope,r)||Y.has(r))return;const u=F[r]??qe;Y.add(r),V();try{const x=await t.syncEdgeGateway(r);if(Dt)return;F[r]=x;const T=u.dirty||x.version!==u.version;T&&(delete j[r],ua?.floorId===r&&(ua=null)),Ue===r&&(qe=x,m==="device_network"&&Jt(T?`已同步边缘基线 v${x.version}，请重新执行全层自检。`:`本层已是最新边缘基线 v${x.version}。`))}catch(x){!Dt&&Ue===r&&It(x,{label:"前往设备标记绑定网关 →",nav:"device_marking"})}finally{Y.delete(r),!Dt&&Ue===r&&V()}}),e.querySelectorAll("[data-topo-mode]").forEach(r=>{r.addEventListener("click",()=>{yt=r.dataset.topoMode??"mesh",V()})}),e.querySelectorAll("[data-inventory-view]").forEach(r=>{r.onclick=()=>{U=r.dataset.inventoryView==="topology"?"topology":"list",V(),e.querySelector(`[data-inventory-view="${U}"]`)?.focus()}});const Ms=e.querySelector("[data-group-search]");Ua(Ms,r=>{de=r.currentTarget.value,V(),e.querySelector("[data-group-search]")?.focus()}),e.querySelectorAll("[data-select-group]").forEach(r=>{r.onclick=()=>{ue=r.dataset.selectGroup??null,V(),e.querySelector(`[data-select-group="${CSS.escape(ue??"")}"]`)?.focus()}}),e.querySelectorAll("[data-view-binding]").forEach(r=>{r.onclick=()=>{As="binding",gt=r.dataset.viewBinding??null,Bt=!0,aa="binding",ma(z.find(u=>u.id===gt)),V()}});async function Mi(r,u){const x=[...G.values()].flat().find(De=>De.id===r);if(!x||!i.scope.allowedFloorIds.includes(x.floorId))return;const T=L,xe=m;m=u,wa(x.floorId),await qt(),!(Ue!==x.floorId||!z.some(De=>De.id===r))&&(gt=r,Bt=!0,aa="binding",Gt={nav:xe,label:Rn[xe].title,scope:T,deviceId:r},ma(x),V(),e.querySelector('[data-drawer-tab="binding"]')?.focus({preventScroll:!0}))}e.querySelectorAll("[data-open-scoped-device]").forEach(r=>{r.onclick=()=>{Mi(r.dataset.openScopedDevice,"device_list")}}),e.querySelectorAll("[data-topo-jump]").forEach(r=>{r.addEventListener("click",()=>{if(L.level!=="floor"){Mi(r.dataset.topoJump,"device_marking");return}gt=r.dataset.topoJump??null,Bt=!0,aa="binding",ie=!1,Gt={nav:m,label:Rn[m].title},m="device_marking";const u=z.find(x=>x.id===gt);ma(u),V()})}),e.querySelector("[data-retry-connections]")?.addEventListener("click",async r=>{r.currentTarget.disabled=!0,await vn(),V(),(e.querySelector("[data-retry-connections]")??e.querySelector("[data-conn-status-filter]"))?.focus()}),e.querySelector("[data-inspect-connection]")?.addEventListener("click",r=>{$t=r.currentTarget.dataset.inspectConnection??null,Ye="attention",at="",V(),$t&&e.querySelector(`[data-select-topo-conn="${CSS.escape($t)}"],[data-expand-conn="${CSS.escape($t)}"]`)?.focus()}),e.querySelector("[data-toggle-conn-more]")?.addEventListener("click",r=>{r.stopPropagation(),Xt=!Xt,ht=null,V()}),e.querySelectorAll("[data-toggle-conn-row-menu]").forEach(r=>{r.addEventListener("click",u=>{u.stopPropagation();const x=r.dataset.toggleConnRowMenu??null;ht=ht===x?null:x,Xt=!1,V()})}),e.querySelectorAll("[data-select-topo-conn]").forEach(r=>{r.addEventListener("click",()=>{$t=r.dataset.selectTopoConn??null,V()})}),e.querySelectorAll("[data-conn-jump-dev]").forEach(r=>{r.addEventListener("click",async()=>{const u=r.dataset.connJumpDev??null,x=r.dataset.connJumpFloor??"",T=L;x&&wa(x),gt=u,Bt=!0,aa="binding",Gt={nav:"connections",label:"系统接入",scope:T},m="device_list",await qt(),ma(z.find(xe=>xe.id===u)),V()})}),e.querySelector("[data-req-restart-edge]")?.addEventListener("click",()=>{Xt=!1,vt(),na={title:"确认重启边缘服务",body:"重启将导致当前项目边缘网关通信短暂中断约 5 秒，正在进行的实时采集将自动重连。确认执行重启吗？",confirmLabel:"确认重启",danger:!0,action:{kind:"restart_edge",projectId:Le}},V()}),e.querySelectorAll("[data-conn-view]").forEach(r=>{r.addEventListener("click",()=>{ge=r.dataset.connView??"list",V()})}),Ua(e.querySelector("[data-conn-search]"),r=>{at=r.currentTarget.value,V();const u=e.querySelector("[data-conn-search]");u&&(u.focus(),u.setSelectionRange(at.length,at.length))}),e.querySelector("[data-conn-status-filter]")?.addEventListener("change",r=>{Ye=r.currentTarget.value??"all",V()}),e.querySelector("[data-conn-project]")?.addEventListener("change",r=>{const u=r.currentTarget.value,x=e.querySelector("[data-save-conn]"),T=new FormData(x);qn={projectId:u,buildingId:"",floorId:"",name:String(T.get("cName")??""),protocol:String(T.get("cProto")??"bacnet_ip"),endpoint:String(T.get("cEndpoint")??"")},V(),e.querySelector("[data-conn-project]")?.focus()}),e.querySelector("[data-conn-bld-select]")?.addEventListener("change",r=>{const u=r.currentTarget.value,x=e.querySelector('[data-save-conn] select[name="cFloor"]');if(!x)return;if(!u){x.disabled=!0,x.innerHTML='<option value="">全项目不限楼层</option>';return}x.disabled=!1;const T=$a(u);x.innerHTML=`<option value="">整栋 / 不限楼层</option>${T.map(xe=>`<option value="${n(xe.id)}">${n(xe.name)}</option>`).join("")}`}),e.querySelector("[data-save-conn]")?.addEventListener("submit",async r=>{if(r.preventDefault(),!t.upsertConnection)return;const u=r.currentTarget,x=u.dataset.saveConn||void 0,T=new FormData(u),xe=String(T.get("cName")??"").trim(),De=String(T.get("cProto")??"bacnet_ip"),tt=String(T.get("cEndpoint")??"").trim(),kt=String(T.get("cBuilding")??"").trim(),Tt=String(T.get("cFloor")??"").trim(),Wt=Ve.find(At=>At.id===x)?.projectId??String(T.get("cProject")??qn?.projectId??"");if(qn={projectId:Wt,name:xe,buildingId:kt,floorId:Tt,protocol:De,endpoint:tt},!xe||!tt||!P.projects.some(At=>At.id===Wt)||kt&&!P.buildings.some(At=>At.id===kt&&At.projectId===Wt)||Tt&&!P.floors.some(At=>At.id===Tt&&At.buildingId===kt)){Ot="请选择有效的项目和服务范围。",V();return}try{const At=await t.upsertConnection({id:x,projectId:Wt,buildingId:kt,floorId:Tt,name:xe,protocol:De,endpoint:tt});vt(),oa="";const ca=Un([At],L,i.scope).length>0;if(xt=`已保存通道「${xe}」。${ts[At.status]?.label??""}`,ca)at="",Ye="all",$t=At.id;else{const Dn=[P.projects.find(ia=>ia.id===At.projectId)?.name,P.buildings.find(ia=>ia.id===At.buildingId)?.name,P.floors.find(ia=>ia.id===At.floorId)?.name].filter(Boolean).join(" / ");xt+=` · 归属 ${Dn}，超出当前查看范围。`}await vn(),V(),ca&&e.querySelector(`[data-expand-conn="${CSS.escape(At.id)}"],[data-select-topo-conn="${CSS.escape(At.id)}"]`)?.focus()}catch(At){Ot=la(At),V(),e.querySelector('[data-save-conn] input[name="cEndpoint"]')?.focus()}}),e.querySelectorAll("[data-del-conn]").forEach(r=>{r.addEventListener("click",()=>{const u=r.dataset.delConn,x=Ve.find(T=>T.id===u);!u||!x||(vt(),ht=null,na={title:`删除接入通道「${x.name}」`,body:`删除后将停止对端点 ${x.endpoint} 的数据采集与控制下发，此操作不可撤销。确认删除吗？`,confirmLabel:"确认删除",danger:!0,action:{kind:"delete_connection",connectionId:u}},V())})}),e.querySelectorAll("[data-expand-conn]").forEach(r=>{r.addEventListener("click",()=>{const u=r.dataset.expandConn??null;$t=$t===u?null:u,V()})}),e.querySelectorAll("[data-ping-conn]").forEach(r=>{r.addEventListener("click",()=>{const u=Ve.find(x=>x.id===r.dataset.pingConn);u&&Fn("connection_probe",u.id,[],u.floorId||void 0)})}),e.querySelectorAll("[data-copy-endpoint]").forEach(r=>{r.addEventListener("click",async()=>{const u=r.dataset.endpointVal??"",x=r.dataset.copyEndpoint??null;ht=null;try{await navigator.clipboard.writeText(u),Vt=x,xt=`已复制接入端点：${u}`,V(),window.setTimeout(()=>{Vt=null,V()},1600)}catch{}})}),e.querySelectorAll("[data-acc-filter]").forEach(r=>{r.addEventListener("click",()=>{gi=r.dataset.accFilter??"all",V()})}),e.querySelectorAll("[data-toggle-defer-floor]").forEach(r=>{r.addEventListener("click",async()=>{const u=r.dataset.toggleDeferFloor,x=r.dataset.deferNext==="1";if(!(!u||!t.toggleFloorDeferred||!i.scope.canEditDeployment||!Ja(P,i.scope,u)||Q.has(u))){Q.add(u);try{const T=await t.toggleFloorDeferred(u,x);if(Dt)return;if(T.includes(u)!==x)throw new Error("本期范围未确认，请重新读取。");if(x?pe.add(u):pe.delete(u),delete Ne[u],await Ca(),Dt)return;const xe=P.floors.find(De=>De.id===u)?.name??u;xt=x?`已将「${xe}」标为本期不纳入（预留），不再计入缺项与同步分母。`:`已将「${xe}」恢复纳入本期交付范围。`,V()}catch(T){It(T),V()}finally{Q.delete(u)}}})});async function Fs(r){const u={batch:r,meta:null};_t=u,V();try{if(!Ja(P,i.scope,r.floorId))throw new Error("完整交付证据需要整层查看权限。");if(!t.getDeliverySnapshotMeta)throw new Error("交付证据接口尚未接入");const x=await t.getDeliverySnapshotMeta(r.id);if(x&&(x.batchId!==r.id||x.floorId!==r.floorId))throw new Error("返回的证据与当前批次或楼层不匹配");u.meta=x??{batchId:r.id,floorId:r.floorId,floorName:P.floors.find(T=>T.id===r.floorId)?.name??r.floorId,snapshotSource:"legacy_missing",planVersion:0,edgeSyncVersion:0,configSignature:"",fttPassedAt:null,devices:[]}}catch(x){u.error="交付证据读取失败。"+la(x)}!Dt&&_t===u&&V()}e.querySelectorAll("[data-open-snapshot]").forEach(r=>{r.onclick=()=>{const u=Te.find(x=>x.id===r.dataset.openSnapshot&&i.scope.allowedFloorIds.includes(x.floorId));u&&(vt(),Fs(u))}}),e.querySelector("[data-retry-snapshot]")?.addEventListener("click",()=>{_t&&Fs(_t.batch)}),e.querySelector("[data-sign-off-delivery]")?.addEventListener("submit",async r=>{if(r.preventDefault(),!t.signOffDeliveryBatch||!i.scope.canReceiveDelivery)return;const u=r.currentTarget,x=u.dataset.signOffDelivery,T=new FormData(u),xe=String(T.get("signRecipient")??"").trim(),De=String(T.get("signNote")??"").trim();if(!xe){Ot="请填写接收方签收人姓名与部门后再确认签收。",V();return}if(An.has(x))return;const tt=_t;An.add(x);try{const kt=_t?.meta;if(!kt||kt.batchId!==x||!kt.configSignature||!_t||!nn(Sa(),_t.batch,kt).canSignOff)throw new Error("签收证据或授权已变化，请重新核对当前基线");const Tt=await t.signOffDeliveryBatch(x,xe,De,kt.configSignature);if(Tt.id!==x||Tt.floorId!==kt.floorId||Tt.versionTag!==tt?.batch.versionTag||Tt.status!=="delivered")throw new Error("尚未收到当前批次的签收确认。");if(await Ca(),Dt||_t!==tt)return;Ot="",Jt(`交付基线 ${Tt.versionTag} 已由「${xe}」正式签收交付（状态：已交付）。`),await Fs(Tt)}catch(kt){!Dt&&_t===tt&&(Ot=la(kt),V())}finally{An.delete(x)}}),e.querySelector("[data-open-reject-form]")?.addEventListener("click",()=>{Mn=!Mn,Ot="",V(),Mn&&e.querySelector("[data-reject-reason-input]")?.focus()}),e.querySelector("[data-cancel-reject-form]")?.addEventListener("click",()=>{Mn=!1,lo="",Ot="",V()}),e.querySelector("[data-reject-reason-input]")?.addEventListener("input",r=>{lo=r.currentTarget.value}),e.querySelector("[data-confirm-reject-delivery]")?.addEventListener("submit",async r=>{if(r.preventDefault(),!t.rejectDeliveryBatch||!i.scope.canReceiveDelivery)return;const u=r.currentTarget,x=u.dataset.confirmRejectDelivery,T=String(new FormData(u).get("rejectReason")??"").trim();if(lo=T,!T){Ot="请填写具体退回整改原因后再确认退回。",V(),e.querySelector("[data-reject-reason-input]")?.focus();return}if(An.has(x))return;const xe=_t;An.add(x);try{if(!_t?.meta||!nn(Sa(),_t.batch,_t.meta).canSignOff||_t.batch.id!==x||_t.batch.status!=="frozen")throw new Error("交付批次状态已变化，请重新打开快照后再退回");if(u.inert)return;u.inert=!0;const De=_t.batch,tt=_t.meta?.configSignature;if(!tt)throw new Error("缺少冻结版本，请刷新交付记录。");const kt=await t.rejectDeliveryBatch(x,T,tt);if(kt.id!==De.id||kt.floorId!==De.floorId||kt.projectId!==De.projectId||kt.versionTag!==De.versionTag||kt.status!=="draft")throw new Error("未收到当前批次的退回状态。");if(await Ca(),Dt||_t!==xe)return;vt(),Jt(`基线 ${kt.versionTag} 已退回整改（原因：${T}）。`),V()}catch(De){!Dt&&_t===xe&&(Ot=la(De),V())}finally{An.delete(x)}}),e.querySelector("[data-export-snapshot]")?.addEventListener("click",()=>{_t?.meta&&jr(_t.batch,_t.meta)}),e.querySelectorAll("[data-progress-view]").forEach(r=>r.onclick=()=>{cn=r.dataset.progressView==="history"?"history":"checks",V(),e.querySelector(`[data-progress-view="${cn}"]`)?.focus({preventScroll:!0})}),e.querySelectorAll("[data-matrix-nav]").forEach(r=>{r.addEventListener("click",async()=>{const u=r.dataset.matrixFloor,x=r.dataset.matrixNav??"device_marking",T=r.dataset.matrixOffline==="1",xe=L;vt(),m=x,u&&wa(u),Gt={nav:"acceptance",label:"配置进度",scope:xe,deviceId:r.dataset.matrixDevice,floorId:u},gt=r.dataset.matrixDevice||null,Bt=!!gt,gt&&(aa="binding"),x==="project_config"&&(h=u?"floor":"overview"),x==="device_list"&&T&&(Ge="offline"),await qt(),V()})});const hn=e.querySelector("[data-confirm-freeze]");hn?.querySelector("[name=freezeNote]")?.addEventListener("input",r=>{Ss=r.currentTarget.value});async function Fi(r){const u=hn?.dataset.confirmFreeze;if(!hn||!u||!i.scope.canEditDeployment||!Ja(P,i.scope,u)||Fo.has(u))return;const x=ws,T=()=>!Dt&&x===ws&&mn&&u===io,xe=String(new FormData(hn).get("freezeNote")??"").trim();Fo.add(u),hn.querySelectorAll("[type=submit],[data-submit-stage-snapshot]").forEach(De=>{De.disabled=!0});try{let De;if(r){if(!t.saveDeliveryStageSnapshot)throw new Error("阶段留档服务不可用。");De=await t.saveDeliveryStageSnapshot(u,xe||"阶段性施工留档")}else{const tt=Ne[u];if(!tt||!Kn(Sa(),u).readyForFormalFreeze)throw new Error("当前楼层的版本或验收条件已变化，请重新核对。");De=await t.freezeDeliveryBatch(u,xe||"全层自检通过，正式交付冻结",tt)}if(Dt)return;T()&&(vt(),Jt(r?`已保存阶段留档 ${De.versionTag}（已核验 ${De.verifiedCount}/${De.deviceCount} 台，状态：阶段留档）。`:`已生成正式交付冻结基线 ${De.versionTag}（核验 ${De.verifiedCount}/${De.deviceCount}），可在下方记录中执行「去签收」。`)),m==="acceptance"&&!mn&&await Ca()}catch(De){T()&&(Ot=la(De))}finally{Fo.delete(u),!Dt&&(!mn||io===u)&&V()}}hn?.querySelector("[data-submit-stage-snapshot]")?.addEventListener("click",()=>{Fi(!0)}),hn?.addEventListener("submit",r=>{r.preventDefault(),Fi(!1)})}return je?await zo(je):await Zt(),document.addEventListener("keydown",Es),document.addEventListener("click",Po),mt&&(oa="该楼层不存在或当前账户无法访问。请从项目配置选择可访问的楼宇。",V()),()=>{Dt=!0,ae?.(),ae=void 0,H?.(),X+=1,Ro+=1,Is+=1,document.removeEventListener("keydown",Es),document.removeEventListener("click",Po),Ct=Os(),Ln?.abort(),Mo?.(),Oo?.(),g.destroy()}}const ml="pacom.web.home.list-width",fl=400,On=320,Cd=12;function qd(){let e=fl;try{const a=sa.persistent.getItem(ml),o=Number(a);Number.isFinite(o)&&o>=On&&(e=o)}catch{}let t;return{disconnect(){t?.disconnect()},bind(a){t?.disconnect();const o=a.querySelector(".pacom-home-split"),s=o?.querySelector('[role="separator"]');if(!o||!s)return;let l,i=fl,p=e;const g=v=>{p=Math.max(On,Math.min(i,Math.round(v))),o.style.setProperty("--home-list-width",p+"px"),s.setAttribute("aria-valuenow",String(p)),s.setAttribute("aria-valuetext",p+" 像素")},f=()=>{const v=o.clientWidth;i=Math.max(On,Math.floor(Math.min(v*.7,v-On-Cd))),s.setAttribute("aria-valuemin",String(On)),s.setAttribute("aria-valuemax",String(i)),g(l?p:e)};function c(){e=p;try{sa.persistent.setItem(ml,String(e))}catch{}}f(),t=new ResizeObserver(f),t.observe(o),s.addEventListener("pointerdown",v=>{v.button!==0||!v.isPrimary||(l={id:v.pointerId,initial:p,offset:v.clientX-o.getBoundingClientRect().left-p},s.setPointerCapture(v.pointerId),s.classList.add("is-dragging"))}),s.addEventListener("pointermove",v=>{v.pointerId===l?.id&&g(v.clientX-o.getBoundingClientRect().left-l.offset)}),s.addEventListener("pointerup",v=>{v.pointerId===l?.id&&(g(v.clientX-o.getBoundingClientRect().left-l.offset),p!==l.initial&&c(),l=void 0,s.classList.remove("is-dragging"))}),s.addEventListener("lostpointercapture",()=>{l=void 0,s.classList.remove("is-dragging"),g(e)}),s.addEventListener("keydown",v=>{if(v.altKey||v.ctrlKey||v.metaKey)return;const w=v.shiftKey?32:16,y={ArrowLeft:p-w,ArrowRight:p+w,Home:On,End:i};if(!Object.hasOwn(y,v.key))return;v.preventDefault();const S=p;g(y[v.key]),p!==S&&c()})}}}function vl(e){const t=new URLSearchParams;switch(e.level){case"all-projects":t.set("scope","all");break;case"project":t.set("project",e.projectId);break;case"building":t.set("building",e.buildingId);break;case"floor":t.set("floor",e.floorId);break}return"#home?"+t}function Ad(e){const t=e.match(/\b((?:FCU|VAV|AHU|PAU|GW|AP|SW|DM)-\d+)\b/i);if(t?.[1])return t[1].toUpperCase();const a=e.replace(/^[A-Z]?\d+F\s*|[A-Z]?RF\s*|[A-Z]?B\d+\s*/i,"").trim()||e.trim();return a.length>8?`${a.slice(0,7)}…`:a}function ss(e,t){const a=e.telemetry[t];return!a||a.stale||e.connectivity!=="online"||a.value===null||typeof a.value=="number"&&!Number.isFinite(a.value)?null:a.value}function ka(e,t){if(t==="device.restore_auto")return e.category==="lighting"||e.category==="hvac";const[a,o]=t.split(".");return e.category===a&&!!(o&&e.telemetry[o]?.writable)}function gl(e){const t=Ad(e.name);if(e.connectivity==="offline")return`${t} 离线`;const a=e.category==="lighting"?"dimming":e.category==="hvac"?"setpoint":"temp",o=ss(e,a);return o!==null?`${t} ${o}${e.telemetry[a]?.unit??(a==="dimming"?"%":"°C")}`:t}const bl={gateway:"网关",lighting:"照明",hvac:"暖通空调",sensor:"环境传感",meter:"计量表"},Md={queued:{text:"已排队",badge:"pacom-badge--neutral"},dispatched:{text:"已下发网关",badge:"pacom-badge--accent"},verified_success:{text:"回读已确认",badge:"pacom-badge--online"},timeout:{text:"回读超时",badge:"pacom-badge--critical"},rejected:{text:"设备拒绝",badge:"pacom-badge--warning"},failed:{text:"执行失败",badge:"pacom-badge--critical"}},Fd=_e("chevron-down",12);function Fe(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function hl(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面"))return 999;const a=t.match(/(-?\d+)/);if(!a)return 0;const o=Number(a[1]);return t.startsWith("B")?-Math.abs(o):o}async function _d(e,t,a){const o=Ha(await t.getSpatialTree(),a.scope),s=a.scope.canControlDevices,l=a.scope.canManageAlarms,i=a.scope.allowedZoneIds?.length?a.scope.allowedZoneIds:null,p=W=>a.scope.allowedFloorIds.includes(W),g=o.floors.filter(W=>p(W.id)),f=i||o.projects.length<=1&&o.buildings.length<=1&&g.length<=1?"floors-only":o.projects.length>1?"multi-project":o.buildings.length>1?"single-project-multi-building":"single-building",c=f!=="floors-only",v=f==="floors-only"&&g.length<=1;let w=Wa(),y="devices";const S=qd(),I=Jn();let m=!1,d="",h="all",L="all";const D=new URLSearchParams(window.location.hash.split("?")[1]??"");D.get("scope")==="all"&&(w={level:"all-projects"});const K=g.find(W=>W.id===D.get("floor")),Z=o.buildings.find(W=>W.id===(K?.buildingId??D.get("building"))),ee=o.projects.find(W=>W.id===D.get("project"));ee&&(w={level:"project",projectId:ee.id}),Z&&(w={level:"building",projectId:Z.projectId,buildingId:Z.id}),K&&Z&&(w={level:"floor",projectId:Z.projectId,buildingId:Z.id,floorId:K.id});const ae=D.get("device"),H=D.get("zone");let oe=ae,fe=!!ae,Ce,ve=ae||K&&!H?"canvas":"list",je="control",Oe="",me=!1,ke="today",P="devices";const M=t.mode==="demo",N=new Set,z=new Set;let G=[],$e=[],Me=[],Xe=[],ne=null,ce=null,Je=null,qe=null,F=[],q=0,Y="",Se=!1,Q="",ye="",re=!1,Ve=0;const Ae=new Map,Te=new Map;let we=[],Ne=[];function B(W){const he=_(W,G,we,Ne);$e=he.alarms,Me=he.orders}const j={devices:new Set,alarms:new Set,orders:new Set};function pe(W,he){const ie=j[W].size;if(!ie)return String(he);const se=Pe(w).length;return ie>=se?"暂无数据":`${he}（已读 ${se-ie}/${se} 层）`}function _(W,he,ie,se){return ii(W,a.scope,he,ie,se)}let X=1,Re=0,rt=0,Qe=!1,nt=null,$=!1;function A(W,he){const ie=ha(W);return ie.status==="forbidden"?`当前账号无权查看${he}（403）`:`${he}加载失败：${ie.detail}`}function R(W,he){if(he<=1)return{left:50,top:48};if(he===2)return W===0?{left:56,top:44}:{left:34,top:60};const ie=Math.min(3,Math.ceil(Math.sqrt(he))),se=Math.ceil(he/ie),J=W%ie,b=Math.floor(W/ie),k=ie===1?50:20+60/(ie-1)*J,U=se===1?48:24+52/(se-1)*b;return{left:Math.round(k),top:Math.round(U)}}function O(){return o.zones.filter(W=>!(w.level==="floor"&&W.floorId!==w.floorId||i&&!i.includes(W.id)))}function le(W){return[...o.floors.filter(ie=>ie.buildingId!==W?!1:f==="floors-only"?a.scope.allowedFloorIds.includes(ie.id):!0)].sort((ie,se)=>hl(se.name)-hl(ie.name))}function Ee(W){const he=le(W),ie=he.filter(b=>b.kind==="above").sort((b,k)=>b.level-k.level),se=ie.find(b=>!!b.plan),J=ie.find(b=>b.level===1)??ie[0];return se??J??he.find(b=>!!b.plan)??he[0]??null}function Pe(W){if(W.level==="floor")return g.filter(he=>he.id===W.floorId);if(W.level==="building")return le(W.buildingId).filter(he=>p(he.id));if(W.level==="project"){const he=new Set(o.buildings.filter(ie=>ie.projectId===W.projectId).map(ie=>ie.id));return g.filter(ie=>he.has(ie.buildingId))}return g}function He(W){if(W.level==="all-projects")return"全部项目";const he=o.projects.find(J=>J.id===W.projectId);if(W.level==="project")return he?.name??"当前项目";const ie=o.buildings.find(J=>J.id===W.buildingId);if(W.level==="building")return[he?.name,ie?.name].filter(Boolean).join(" ")||"当前楼宇";const se=o.floors.find(J=>J.id===W.floorId);return[he?.name,ie?.name,se?.name].filter(Boolean).join(" ")||"当前楼层"}function ct(W){const he=new Set(le(W).map(ie=>ie.id));return $e.some(ie=>he.has(ie.floorId)&&ie.status==="active")}function mt(W){return $e.some(he=>he.floorId===W&&he.status==="active")}function Le(W){const he=o.projects[0];if(!he)return{level:"all-projects"};let ie=W;if(ie.level==="floor"){const se=ie.floorId,J=o.floors.find(k=>k.id===se&&p(k.id)),b=J?o.buildings.find(k=>k.id===J.buildingId):null;J&&b?ie={level:"floor",projectId:b.projectId,buildingId:b.id,floorId:J.id}:ie={level:"all-projects"}}else if(ie.level==="building"){const se=ie.buildingId,J=o.buildings.find(b=>b.id===se);J?ie={level:"building",projectId:J.projectId,buildingId:J.id}:ie={level:"all-projects"}}else if(ie.level==="project"){const se=ie.projectId;o.projects.find(b=>b.id===se)||(ie={level:"all-projects"})}if(W.level!=="all-projects"&&ie.level==="all-projects"&&o.projects.length===1){const se=f==="floors-only"?g[0]:void 0;return se?{level:"floor",projectId:he.id,buildingId:se.buildingId,floorId:se.id}:{level:"project",projectId:he.id}}return ie}async function be(W,he="navigation"){const ie=he==="initial";he!=="picker"&&(m=!1);const se=++q;if(o.projects.length===0){w={level:"all-projects"},sn(w),G=[],$e=[],Me=[],Xe=[],ce=null,Je=null,qe=null,F=[],Mt();return}const J=Le(W),[b,k=""]=window.location.hash.replace(/^#\/?/,"").split("?");if(!ie&&typeof history<"u"&&b==="home"){const U=vl(w),de=vl(J);if(U!==de){const ue=new URLSearchParams(k);if(!["scope","project","building","floor"].some(Be=>ue.has(Be))){for(const[Be,Ge]of new URLSearchParams(U.slice(U.indexOf("?")+1)))ue.set(Be,Ge);history.replaceState(history.state,"","#home?"+ue)}history.pushState(history.state,"",de)}}if(d="",h="all",Ce=void 0,Y="",re=!1,Qe=!1,ne=null,Ae.clear(),we=[],Ne=[],Q="",ye="",Object.values(j).forEach(U=>U.clear()),G=[],$e=[],Me=[],oe=ie?ae:null,fe=!1,Se=!0,w=J,sn(J),ce=null,Je=null,qe=null,F=[],Xe=[],Oe="",L=ie&&H?H:"all",me=!1,z.clear(),X=1,Re=0,rt=0,nt&&(nt(),nt=null),Mt(),w.level==="floor"){const U=w.floorId,[de,ue,Be,Ge]=await Promise.allSettled([t.getFloorDevices(U),t.listAlarms(U),t.listWorkOrders(U),t.listFloorDocs?t.listFloorDocs(U):Promise.resolve([])]);if($||se!==q||w.level!=="floor"||w.floorId!==U)return;de.status==="fulfilled"?(G=ja(de.value,U,a.scope),Y=U):(G=[],oe=null,fe=!1,j.devices.add(U),ce=A(de.reason,"该楼层设备")),ue.status==="fulfilled"?we=ue.value:($e=[],j.alarms.add(U),Je=A(ue.reason,"该楼层告警")),Be.status==="fulfilled"?Ne=Be.value:(Me=[],j.orders.add(U),qe=A(Be.reason,"该楼层工单")),B(U),i&&de.status==="rejected"&&(j.alarms.add(U),j.orders.add(U)),Xe=Ge.status==="fulfilled"?Ge.value:[],ye=Ge.status==="rejected"?A(Ge.reason,"楼层文档"):"",ce||(G.some(ge=>ge.id===oe)?ie&&ae&&(fe=!0,ve="canvas"):(oe=G[1]?.id??G[0]?.id??null,fe=!1));const st=()=>!$&&se===q,yt={device:0,alarm:0,receipt:0,order:0},ot=async ge=>{if(!st())return;const at=ge.type==="control.receipt.updated"?"receipt":ge.type==="alarm.changed"?"alarm":ge.type==="telemetry.updated"||ge.type==="device.connectivity"?"device":null;if(!at)return;const Ye=ge.type==="control.receipt.updated"?Ae.get(ge.batchId):void 0;if(at==="receipt"&&(!Ye||Ye.complete))return;const $t=Ye?++Ye.revision:++yt[at],ht=()=>st()&&(Ye?Ye.revision:yt[at])===$t;try{if(ge.type==="control.receipt.updated"){const Vt=await t.getControlBatch(ge.batchId);ht()&&Ye&&Vt.batchId===ge.batchId&&ea(Vt,Ye)}else if(at==="device"){const Vt=await t.getFloorDevices(U);if(!ht())return;G=ja(Vt,U,a.scope),Y=U,j.devices.delete(U),ce=null,i&&(Je||j.alarms.delete(U),qe||j.orders.delete(U)),B(U)}else{const Vt=await t.listAlarms(U);if(!ht())return;we=Vt,B(U),Je=null,(!i||!ce)&&j.alarms.delete(U)}}catch(Vt){if(!ht())return;at==="device"?(G=[],Y="",fe=!1,i&&($e=[],Me=[],j.alarms.add(U),j.orders.add(U)),j.devices.add(U),ce=A(Vt,"该楼层设备")):at==="alarm"?(we=[],B(U),j.alarms.add(U),Je=A(Vt,"该楼层告警")):Q=A(Vt,"控制回执")}ht()&&Yt()};nt=t.subscribeFloorEvents(U,ot,async()=>{if(!st())return;Qe=!1;const[ge,at,Ye]=[++yt.device,++yt.alarm,++yt.order],$t=[...Ae.keys()].map(cn=>wt(cn,se)),[ht,Vt,Xt]=await Promise.allSettled([t.getFloorDevices(U),t.listAlarms(U),t.listWorkOrders(U)]);st()&&(ge===yt.device&&(G=ht.status==="fulfilled"?ja(ht.value,U,a.scope):[],Y=ht.status==="fulfilled"?U:"",ce=ht.status==="rejected"?A(ht.reason,"该楼层设备"):null,ce?j.devices.add(U):j.devices.delete(U)),at===yt.alarm&&(we=Vt.status==="fulfilled"?Vt.value:[],Je=Vt.status==="rejected"?A(Vt.reason,"该楼层告警"):null),Ye===yt.order&&(Ne=Xt.status==="fulfilled"?Xt.value:[],qe=Xt.status==="rejected"?A(Xt.reason,"该楼层工单"):null),Je||i&&ce?j.alarms.add(U):j.alarms.delete(U),qe||i&&ce?j.orders.add(U):j.orders.delete(U),B(U),Yt(),await Promise.all($t))},()=>{st()&&(Qe=!0,Yt())})}else{fe=!1;const U=Pe(w);if(U.length===0)G=[],$e=[],Me=[];else{const de=[],ue=[],Be=[],Ge=[];for(let st=0;st<U.length;st+=4){const yt=await Promise.all(U.slice(st,st+4).map(async ot=>{const[ge,at,Ye]=await Promise.allSettled([t.getFloorDevices(ot.id),t.listAlarms(ot.id),t.listWorkOrders(ot.id)]);return{fl:ot,dRes:ge,aRes:at,wRes:Ye}}));if(se!==q)return;for(const{fl:ot,dRes:ge,aRes:at,wRes:Ye}of yt){const ht=[o.buildings.find(Xt=>Xt.id===ot.buildingId)?.name??"",ot.name].filter(Boolean).join(" ")||ot.id,Vt=_(ot.id,ge.status==="fulfilled"?ge.value:[],at.status==="fulfilled"?at.value:[],Ye.status==="fulfilled"?Ye.value:[]);i&&ge.status==="rejected"&&(j.alarms.add(ot.id),j.orders.add(ot.id)),ge.status==="fulfilled"?de.push(...ja(ge.value,ot.id,a.scope)):(j.devices.add(ot.id),Ge.push(`${ht} 设备：${A(ge.reason,"设备")}`)),at.status==="fulfilled"?ue.push(...Vt.alarms):(j.alarms.add(ot.id),Ge.push(`${ht} 告警：${A(at.reason,"告警")}`)),Ye.status==="fulfilled"?Be.push(...Vt.orders):(j.orders.add(ot.id),Ge.push(`${ht} 工单：${A(Ye.reason,"工单")}`))}}if(se!==q)return;G=de,$e=ue,Me=Be,F=Ge}}Se=!1,Mt()}function Ue(W){return W?o.zones.find(he=>he.id===W)?.name??W:"未分配逻辑区"}function ft(){const W=d.trim().toLowerCase();return G.filter(he=>L!=="all"&&he.logicalZoneId!==L||h!=="all"&&he.category!==h?!1:W?he.name.toLowerCase().includes(W)||he.id.toLowerCase().includes(W)||Ue(he.logicalZoneId).toLowerCase().includes(W):!0)}async function wt(W,he){const ie=Ae.get(W);if(!ie||ie.complete)return;const se=++ie.revision,J=()=>!$&&he===q&&ie.revision===se;try{const b=await t.getControlBatch(W);if(!J())return;if(b.batchId!==W)throw new Error("回执批次不匹配。");ea(b,ie)}catch(b){J()&&(Q=A(b,"控制回执"))}J()&&Yt()}function ea(W,he){if(w.level!=="floor"||W.floorId!==w.floorId)throw new Error("回执范围不一致，请重新核对。");const ie=new Set(W.receipts.map(se=>se.deviceId));if(ie.size!==W.receipts.length||W.receipts.some(se=>!he.ids.has(se.deviceId)||se.command!==he.command||se.targetValue!==he.value))throw new Error("控制回执与下发对象不一致。");he.complete=ie.size===he.ids.size&&W.receipts.every(se=>["verified_success","rejected","timeout","failed"].includes(se.status)),(!ne||(Ae.get(ne.batchId)?.sequence??0)<=he.sequence)&&(ne=W,he.sequence===Ve&&(Q=he.complete?"":"已提交，等待逐设备回执。"));for(const se of W.receipts)se.status!=="verified_success"||!G.some(J=>J.id===se.deviceId)||(Te.get(se.deviceId)??0)>he.sequence||(Te.set(se.deviceId,he.sequence),se.command==="device.restore_auto"?N.delete(se.deviceId):N.add(se.deviceId))}async function Nt(W,he,ie){if($||re||w.level!=="floor"||Y!==w.floorId||!s||!W.length)return;const se=[...new Set(W)];if(se.map(U=>G.find(de=>de.floorId===Y&&de.id===U)).some(U=>!U||!ka(U,he))){Q="所选设备未全部开放此控制项。",Yt();return}const b=q,k={sequence:++Ve,ids:new Set(se),command:he,value:ie,revision:0,complete:!1};re=!0,Q="正在提交设备控制…",Yt();try{const U=await t.dispatchControlBatch({floorId:Y,idempotencyKey:crypto.randomUUID(),targets:se.map(de=>({deviceId:de,command:he,targetValue:ie}))});if($||b!==q)return;if(!U.batchId)throw new Error("缺少控制批次号。");ea(U,k),Ae.set(U.batchId,k),k.complete||wt(U.batchId,b)}catch(U){if($||b!==q)return;Q=U instanceof Error?`控制未确认：${U.message}`:"控制未确认，请核对设备状态。"}finally{!$&&b===q&&(re=!1,Yt())}}function Yt(){if(rs(e,Yt))return;const W=document.activeElement,he=W?.dataset?.role,ie=W&&"selectionStart"in W?W.selectionStart:null,se=W&&"selectionEnd"in W?W.selectionEnd:null,J=e.querySelector(".pacom-list")?.scrollTop??0;Mt();const b=e.querySelector(".pacom-list");if(b&&(b.scrollTop=J),he==="search"||he==="space-search"){const k=e.querySelector(`[data-role="${he}"]`);k&&(k.focus(),ie!==null&&se!==null&&k.setSelectionRange(ie,se))}}function Ft(){const W=e.querySelector('[data-role="canvas-viewport"]');W&&(W.style.transform=`translate(${Re}px, ${rt}px) scale(${X})`);const he=e.querySelector('[data-role="zoom-label"]');he&&(he.textContent=`${Math.round(X*100)}%`)}function Rt(W,he){return`<div class="pacom-directory-empty"><span>${he?"没有匹配的":"暂无"}${W}</span>${he?'<button type="button" class="pacom-btn" data-clear-directory>清除搜索</button>':""}</div>`}function da(){const W=w;if(W.level==="all-projects"){const se=d.trim().toLowerCase(),J=o.projects.filter(b=>!se||b.name.toLowerCase().includes(se));return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">项目<span class="pacom-heading-count">（${J.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:6px; padding:8px;">
          ${J.map(b=>{const k=o.buildings.filter(U=>U.projectId===b.id).length;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left;" data-nav-scope="project:${Fe(b.id)}">
                  <div>
                    <div class="pacom-row-title">${Fe(b.name)}</div>
                    <div class="pacom-row-sub">${Fe(b.city??"")} ｜ ${k} 栋楼宇</div>
                  </div>
                  <span class="pacom-badge pacom-badge--accent">进入 →</span>
                </button>`}).join("")}
          ${J.length?"":Rt("项目",!!se)}
        </div>
      `}if(W.level==="project"){const se=d.trim().toLowerCase(),J=o.buildings.filter(b=>b.projectId===W.projectId&&(!se||b.name.toLowerCase().includes(se)));return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">楼宇<span class="pacom-heading-count">（${J.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:4px; padding:8px;">
          ${J.map(b=>{const k=new Set(le(b.id).map(Ge=>Ge.id)),U=G.filter(Ge=>k.has(Ge.floorId)),de=U.filter(Ge=>Ge.connectivity==="online").length,ue=ct(b.id),Be=U.length?Math.round(de/U.length*100):null;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left;" data-nav-scope="building:${Fe(b.projectId)}:${Fe(b.id)}">
                  <div style="display:flex; align-items:center; gap:8px; min-width:0;">
                    <span class="pacom-dot ${ue?"pacom-dot--warning":de>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <div>
                      <div class="pacom-row-title">${Fe(b.name)}</div>
                      <div class="pacom-row-sub">地上 ${b.aboveFloors} 层 ｜ ${b.areaSqm??"-"} m²</div>
                    </div>
                  </div>
                  <span class="pacom-badge ${Be!==null?"pacom-badge--accent":"pacom-badge--neutral"}">${Be!==null?`在线 ${Be}%`:"暂无设备"}</span>
                </button>`}).join("")}
          ${J.length?"":Rt("楼宇",!!se)}
        </div>
      `}if(W.level==="building"){const se=d.trim().toLowerCase(),J=le(W.buildingId).filter(k=>!se||k.name.toLowerCase().includes(se)),b=o.buildings.find(k=>k.id===W.buildingId);return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">${Fe(b?.name??"楼宇")} 楼层导览<span class="pacom-heading-count">（${J.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:4px; padding:8px;">
          ${J.map(k=>{const U=p(k.id),de=$e.filter(ue=>ue.floorId===k.id&&ue.status==="active").length;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left; ${U?"":"opacity:0.6;"}" data-nav-scope="floor:${Fe(W.projectId)}:${Fe(W.buildingId)}:${Fe(k.id)}">
                  <div style="display:flex; align-items:center; gap:8px;">
                    <span class="pacom-dot ${de>0?"pacom-dot--warning":k.plan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <div>
                      <div class="pacom-row-title">${Fe(b?.name??"")} ${Fe(k.name)}</div>
                      <div class="pacom-row-sub">${k.plan?"2D 平面控图就绪":"暂未上传平面图"}${de>0?` ｜ ${de} 告警`:""}</div>
                    </div>
                  </div>
                  <span class="pacom-badge ${U&&k.plan?"pacom-badge--online":"pacom-badge--neutral"}">${U?k.plan?"进入 →":"待部署":"未授权"}</span>
                </button>`}).join("")}
          ${J.length?"":Rt("楼层",!!se)}
        </div>
      `}if(y==="devices"){const se=ft(),J=O(),b=G.filter(k=>z.has(k.id)&&ka(k,"lighting.power")).map(k=>k.id);return`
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
            <span style="font-size:12px; color:var(--pacom-text-secondary);">可见 ${se.length} 台${s&&b.length?` ｜ 已选 ${b.length}`:""}</span>
          </div>
          ${J.length>0&&!ce?`<div class="pacom-zone-pills" role="group" aria-label="按功能区筛选">
                  <button type="button" class="pacom-zone-pill ${L==="all"?"is-active":""}" data-filter-zone="all">全部区域</button>
                  ${J.map(k=>`<button type="button" class="pacom-zone-pill ${L===k.id?"is-active":""}" data-filter-zone="${Fe(k.id)}">${Fe(k.name.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</button>`).join("")}
                </div>`:""}
        </div>
        <div class="pacom-list" style="padding:6px;">
          ${ce?`<div class="pacom-alert-banner">${Fe(ce)}</div>`:se.length===0?Rt("设备",!!d.trim()):se.map(k=>{const U=k.id===oe&&fe,de=z.has(k.id),ue=ya(k.connectivity,!!k.hardwareBinding),Be=k.connectivity!=="online"?ue.label:k.category==="lighting"?`${k.telemetry.dimming?.value??"--"}%`:k.category==="hvac"?`${k.telemetry.setpoint?.value??"--"}°C`:k.category==="sensor"?`${k.telemetry.temp?.value??"--"}°C`:"在线";return`
                        <div class="pacom-row pacom-device-row ${U?"is-selected":""}">
                          ${s&&ka(k,"lighting.power")?`<input type="checkbox" name="devCheck-${Fe(k.id)}" data-check-device="${Fe(k.id)}" ${de?"checked":""} aria-label="勾选 ${Fe(k.name)}" />`:""}
                          <button type="button" class="pacom-device-open" data-select-device="${Fe(k.id)}">
                            <span class="pacom-device-copy">
                              <span class="pacom-row-title">${Fe(k.name)}</span>
                              <span class="pacom-row-sub">${Fe(Ue(k.logicalZoneId).replace(/^(?:\d+F|B\d+|RF)\s*/i,""))} ｜ ${Fe(bl[k.category])}</span>
                            </span>
                            <span class="pacom-badge ${ue.cls}">
                              <span class="pacom-dot ${ue.dot}"></span>${Fe(Be)}
                            </span>
                          </button>
                        </div>`}).join("")}
        </div>
        ${s&&b.length>0?`
            <div class="pacom-batch-bar" style="padding:8px 12px;">
              <span style="font-size:12px;">已选 <strong>${b.length} 台</strong></span>
              <div style="display:flex; gap:6px;">
                <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-batch-cmd="lighting.power" data-batch-val="true">批量开启</button>
                <button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-batch-cmd="lighting.power" data-batch-val="false">批量关闭</button>
              </div>
            </div>`:""}
      `}const he=d.trim().toLowerCase();if(y==="zones"){const se=O().filter(b=>b.name.toLowerCase().includes(he)),J={"zone-e7f-lab-east":{temp:"23.2°C",occ:"有人 74%"},"zone-e7f-office-west":{temp:"24.1°C",occ:"有人 52%"},"zone-e7f-meeting-702":{temp:"22.8°C",occ:"会议中"},"zone-e7f-corridor":{temp:"23.9°C",occ:"通行区"}};return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">功能区快控<span class="pacom-heading-count">（${se.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:8px; padding:10px;">
          ${se.map(b=>{const k=G.filter(Ge=>Ge.logicalZoneId===b.id),U=k.filter(Ge=>Ge.connectivity==="online").length,de=k.filter(Ge=>Ge.category==="lighting"||Ge.category==="hvac").length,ue=L===b.id,Be=J[b.id]??{temp:"23.4°C",occ:"正常"};return`
                <div class="pacom-control-box" style="background:var(--pacom-surface-card); cursor:pointer; ${ue?"box-shadow:0 0 0 1.5px var(--pacom-accent-solid);":""}" data-filter-zone="${Fe(ue?"all":b.id)}">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                    <strong role="heading" aria-level="3" style="font-size:13px;">${Fe(b.name.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</strong>
                    <span class="pacom-badge pacom-badge--online">在线 ${U}/${k.length}</span>
                  </div>
                  <div class="pacom-row-sub">实时 ${Be.temp} ｜ ${Be.occ}</div>
                  ${de>0?`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-zone-power="${Fe(b.id)}" data-zone-val="true" ${s?"":"disabled"}>区域全开</button>
                        <button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-zone-power="${Fe(b.id)}" data-zone-val="false" ${s?"":"disabled"}>区域全关</button>
                      </div>`:'<div class="pacom-row-sub">弱电 / 网关基础区</div>'}
                </div>`}).join("")}
          ${se.length?"":Rt("功能区",!!he)}
        </div>
      `}const ie=$e.filter(se=>(se.title+" "+se.message).toLowerCase().includes(he));return`
      <div class="pacom-hud-sheet-head">
        <strong role="heading" aria-level="2" style="font-size:13px;">本层告警<span class="pacom-heading-count">（${ie.length}）</span></strong>
        <div style="display:flex; align-items:center; gap:4px;">
          <button type="button" class="pacom-btn pacom-btn--ghost" style="height:24px; padding:0 8px; font-size:12px;" data-go-alarms="1">告警工单 →</button>
        </div>
      </div>
      <div class="pacom-list" style="gap:8px; padding:10px;">
        ${Je?`<div class="pacom-alert-banner">${Fe(Je)}</div>`:ie.length===0?Rt("告警",!!he):ie.map(se=>`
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
    `}function Ea(W){const he=w,ie=O().length,se=he.level==="floor"?{devices:"搜索设备或区域…",zones:"搜索功能区…",alarms:"搜索告警…"}[y]:he.level==="building"?"搜索楼层…":he.level==="project"?"搜索楼宇…":"搜索项目…",J=he.level==="floor"?`<div class="pacom-home-list-tabs pacom-tabs" role="group" aria-label="楼层列表内容">
          ${[["devices","设备",pe("devices",G.length)],["zones","区域",ie],["alarms","告警",pe("alarms",W)]].map(([b,k,U])=>`<button type="button" class="pacom-tab" aria-pressed="${y===b}" data-hud-tab="${b}">${k} ${U}</button>`).join("")}
        </div>`:(he.level==="project"||he.level==="building")&&W>0?`<button type="button" class="pacom-hud-pill pacom-hud-pill--alert" data-go-alarms>告警 ${pe("alarms",W)}</button>`:"";return`
      <aside class="pacom-home-directory" id="home-directory" aria-label="空间列表">
        <div class="pacom-home-search">
          <label class="pacom-home-search-field">
            ${_e("search",16)}
            <input class="pacom-input" name="spatialSearch" data-role="search" placeholder="${se}" value="${Fe(d)}" aria-label="${se}" />
          </label>
          ${J}
        </div>
        <div class="pacom-home-directory-body" data-role="hud-sheet">${da()}</div>
      </aside>
    `}function Fa(W){if(v||w.level!=="building"&&w.level!=="floor")return"";const he=w.buildingId,ie=w.projectId,se=le(he);return!c&&se.length<=1?"":`
      <nav class="pacom-elevation-scrubber" aria-label="建筑标高楼层切换" data-role="elevation-scrubber">
        ${c?`<button type="button" class="pacom-elev-item ${w.level==="building"?"is-active":""}" data-nav-scope="building:${Fe(ie)}:${Fe(he)}" title="查看整栋视图">
                <span>栋</span>
                <span class="pacom-elev-tick"></span>
              </button>`:""}
        ${se.map(J=>{const b=p(J.id),k=w.level==="floor"&&w.floorId===J.id,U=$e.filter(ue=>ue.floorId===J.id&&ue.status==="active").length,de=U>0;return`
              <button type="button" class="pacom-elev-item ${k?"is-active":""} ${b?"":"is-locked"}"
                data-nav-scope="floor:${Fe(ie)}:${Fe(he)}:${Fe(J.id)}"
                title="${Fe(J.name)}${b?de?` ｜ ${U} 条告警`:"":"（无权限）"}">
                ${de?'<span class="pacom-elev-dot" aria-hidden="true"></span>':""}
                <span>${Fe(J.name)}</span>
                <span class="pacom-elev-tick"></span>
              </button>`}).join("")}
      </nav>
    `}function Pt(W,he){const ie=w;if(ie.level==="floor")return ce?"":`
        <div class="pacom-canvas-dock" role="toolbar" aria-label="平面图图层与缩放控制">
          <div class="pacom-dock-modes" role="group" aria-label="楼层图层">
            <button type="button" class="pacom-dock-btn" aria-pressed="${P==="devices"}" data-canvas-layer="devices">设备点位</button>
            <button type="button" class="pacom-dock-btn" aria-pressed="${P==="temp"}" data-canvas-layer="temp">温度热力</button>
            <button type="button" class="pacom-dock-btn" aria-pressed="${P==="occupancy"}" data-canvas-layer="occupancy">占用状态</button>
          </div>
          <span class="pacom-dock-sep" aria-hidden="true"></span>
          <button type="button" class="pacom-dock-icon" data-zoom="out" title="缩小" aria-label="缩小">${_e("minus",14)}</button>
          <button type="button" class="pacom-dock-btn" style="padding:0 8px; font-variant-numeric:tabular-nums;" data-zoom="reset" data-role="zoom-label" title="点击复位 100%">${Math.round(X*100)}%</button>
          <button type="button" class="pacom-dock-icon" data-zoom="in" title="放大" aria-label="放大">${_e("plus",14)}</button>
        </div>
      `;const se=G.length>0?Math.round(W/G.length*100):null,J=M?ie.level==="building"?"418 kWh":"1,248 kWh":"暂无数据",b=M?"96.2%":"暂无数据",k=M?String(Math.round(96.2*.45+93.6*.35+(se??100)*.2)):se!==null?`${se}%`:"暂无数据",U=M?"健康":"在线率",de=ie.level==="building"?Ee(ie.buildingId):null;return`
      <div class="pacom-canvas-dock" role="region" aria-label="空间运行态势">
        <button type="button" class="pacom-dock-metric" data-go-analysis="health">
          <span class="pacom-dot ${se!==null&&se>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
          <span>${U} <strong>${k}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-analysis="environment">
          <span>舒适度 <strong>${b}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-analysis="energy">
          <span>今日能耗 <strong>${J}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-alarms="1">
          <span class="pacom-dot ${he>0||j.alarms.size?"pacom-dot--warning":"pacom-dot--online"}"></span>
          <span>告警 <strong>${pe("alarms",he)}</strong></span>
        </button>
        ${ie.level==="building"&&de?`<span class="pacom-dock-sep" aria-hidden="true"></span>
               <button type="button" class="pacom-dock-btn" aria-pressed="true" data-nav-scope="floor:${Fe(ie.projectId)}:${Fe(ie.buildingId)}:${Fe(de.id)}">进入 ${Fe(de.name)} 平面图 →</button>`:""}
      </div>
    `}function Ht(W,he){const ie=w;if(ie.level==="all-projects")return`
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
            ${o.projects.map((k,U)=>{const de=new Set(o.buildings.filter(ge=>ge.projectId===k.id).map(ge=>ge.id)),ue=new Set(o.floors.filter(ge=>de.has(ge.buildingId)).map(ge=>ge.id)),Be=G.filter(ge=>ue.has(ge.floorId)),Ge=Be.filter(ge=>ge.connectivity==="online").length,st=$e.filter(ge=>ue.has(ge.floorId)&&ge.status==="active").length,yt=[...ue].some(ge=>j.devices.has(ge))?"设备数据不完整":Be.length>0?`在线 ${Math.round(Ge/Be.length*100)}%${st>0?` ｜ 告警 ${st}`:""}`:"暂无设备",ot=R(U,o.projects.length);return`
                <button type="button" class="pacom-pin ${U===0?"is-selected":""}" style="left:${ot.left}%; top:${ot.top}%; padding:0 12px; height:32px; font-size:12px;" data-nav-scope="project:${Fe(k.id)}">
                  <span class="pacom-dot ${st>0||[...ue].some(ge=>j.alarms.has(ge)||j.devices.has(ge))?"pacom-dot--warning":Ge>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                  <span>${Fe(k.name)} ｜ ${yt}</span>
                </button>`}).join("")}
          </div>
        </div>
      `;if(ie.level==="project"){const k=o.projects.find(ue=>ue.id===ie.projectId)??o.projects[0],U=o.buildings.filter(ue=>!k||ue.projectId===k.id),de=U.map((ue,Be)=>{const Ge=new Set(le(ue.id).map(Ye=>Ye.id)),st=G.filter(Ye=>Ge.has(Ye.floorId)),yt=st.filter(Ye=>Ye.connectivity==="online").length,ot=$e.filter(Ye=>Ge.has(Ye.floorId)&&Ye.status==="active").length,ge=[...Ge].some(Ye=>j.devices.has(Ye))?"设备数据不完整":st.length>0?`在线 ${Math.round(yt/st.length*100)}%${ot>0?` ｜ 告警 ${ot}`:""}`:"暂无设备",at=R(Be,U.length);return`
            <button type="button" class="pacom-pin ${Be===0?"is-selected":""}" style="left:${at.left}%; top:${at.top}%; height:30px; padding:0 11px;" data-nav-scope="building:${Fe(ue.projectId)}:${Fe(ue.id)}">
              <span class="pacom-dot ${ot>0||[...Ge].some(Ye=>j.alarms.has(Ye)||j.devices.has(Ye))?"pacom-dot--warning":yt>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
              <span>${Fe(ue.name)} ｜ ${ge}</span>
            </button>`}).join("");return k?.imageUrl?`
        <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 24px 72px; cursor:default;">
          <div style="position:relative; width:min(940px, 92%); border-radius:16px; overflow:hidden; box-shadow:0 14px 36px color-mix(in oklch, var(--pacom-brand) 12%, transparent); background:var(--pacom-surface-card);">
            <img src="${Fe(k.imageUrl)}" alt="${Fe(k.name)}俯瞰" style="width:100%; max-height:72vh; object-fit:cover; display:block;" />
            ${de}
          </div>
        </div>
      `:`
          <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 24px 72px; cursor:default;">
            <div class="dep-empty-card" style="max-width:560px; width:100%; background:var(--pacom-surface-card);">
              <div class="dep-empty-icon">${_e("building-2",20)}</div>
              <strong role="heading" aria-level="2" style="font-size:16px; color:var(--pacom-text-primary);">${Fe(k?.name??"当前项目")}</strong>
              <span class="pacom-row-sub">暂未上传园区俯瞰图，可直接选择下方楼宇进入实时空间视图。</span>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:6px;">
                ${U.map(ue=>`<button type="button" class="pacom-btn" data-nav-scope="building:${Fe(ue.projectId)}:${Fe(ue.id)}">${Fe(ue.name)} →</button>`).join("")}
              </div>
            </div>
          </div>
        `}if(ie.level==="building"){const k=o.buildings.find(st=>st.id===ie.buildingId),U=Ee(ie.buildingId),de=le(ie.buildingId);if(!k?.imageUrl)return`
          <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 68px 72px 24px; cursor:default;">
            <div class="dep-empty-card" style="max-width:520px; width:100%; background:var(--pacom-surface-card);">
              <div class="dep-empty-icon">${_e("layers",20)}</div>
              <strong role="heading" aria-level="2" style="font-size:16px; color:var(--pacom-text-primary);">${Fe(k?.name??"当前楼宇")}</strong>
              <span class="pacom-row-sub">暂未上传楼宇外观图，请通过右侧标高尺或下方入口切换楼层。</span>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:6px;">
                ${de.slice(0,6).map(st=>`<button type="button" class="pacom-btn" data-nav-scope="floor:${Fe(ie.projectId)}:${Fe(ie.buildingId)}:${Fe(st.id)}">${Fe(st.name)}</button>`).join("")}
              </div>
            </div>
          </div>
        `;const ue=U?G.filter(st=>st.floorId===U.id):[],Be=ue.filter(st=>st.connectivity==="online").length,Ge=U&&j.devices.has(U.id)?"设备数据不完整":ue.length>0?`在线 ${Be}/${ue.length}`:"暂无设备";return`
        <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 68px 72px 24px; cursor:default;">
          <div style="position:relative; display:inline-block;">
            <img class="pacom-plan-img" src="${Fe(k.imageUrl)}" alt="${Fe(k.name)} 整栋实景图" style="max-height:74vh;" />
            ${U?`<button type="button" class="pacom-pin is-selected" style="left:52%; top:38%; height:30px; padding:0 11px;" data-nav-scope="floor:${Fe(ie.projectId)}:${Fe(ie.buildingId)}:${Fe(U.id)}">
                    <span class="pacom-dot ${mt(U.id)||j.devices.has(U.id)||j.alarms.has(U.id)?"pacom-dot--warning":Be>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <span>${Fe(k.name)} ${Fe(U.name)} ｜ ${Ge}</span>
                  </button>`:""}
          </div>
        </div>
      `}const se=o.floors.find(k=>k.id===ie.floorId),J=o.buildings.find(k=>k.id===ie.buildingId),b=O();return`
      <div class="pacom-canvas-stage" data-role="canvas-stage">
        ${ce?`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                <div class="pacom-alert-banner">${Fe(ce)}（已严格保留当前楼层上下文，不静默跳转到其他楼层）</div>
              </div>`:se?.plan?.imageUrl?`<div class="pacom-canvas-viewport" data-role="canvas-viewport" style="transform: translate(${Re}px, ${rt}px) scale(${X});">
                <div class="pacom-plan-wrap">
                  <img class="pacom-plan-img" src="${Fe(se.plan.imageUrl)}" alt="${Fe(J?.name??"楼宇")} ${Fe(se.name)} 平面图" />
                  ${mi(se,b,{selectedId:L,action:"filter-zone",detail:k=>{if(P==="devices")return"";const U=G.filter(ue=>ue.floorId===se.id&&ue.logicalZoneId===k.id).map(ue=>ue.telemetry[P]).filter(ue=>ue&&!ue.stale);if(P==="temp"){const ue=U.flatMap(Be=>typeof Be.value=="number"&&Be.unit==="°C"?[Be.value]:[]);return ue.length?`${(ue.reduce((Be,Ge)=>Be+Ge,0)/ue.length).toFixed(1)} °C`:"暂无温度数据"}const de=U.flatMap(ue=>typeof ue.value=="boolean"?[ue.value]:[]);return de.length?de.some(Boolean)?"有人":"无人":"暂无占用数据"}})}
                  ${G.filter(k=>k.planPoint).map(k=>{const U=$e.some(st=>st.deviceId===k.id&&st.status==="active"),de=y==="alarms",ue=L!=="all"&&k.logicalZoneId!==L||de&&!U,Be=de&&U?"background:var(--pacom-status-critical);":"",Ge=k.planPoint.y*100;return`
                        <button type="button" class="pacom-pin ${k.id===oe&&fe?"is-selected":""} ${k.connectivity==="offline"?"pacom-pin--offline":""} ${ue?"pacom-pin--dimmed":""}"
                          style="left:${(k.planPoint.x*100).toFixed(2)}%; top:${Ge.toFixed(2)}%; ${Be}"
                          data-pin-device="${Fe(k.id)}" title="${Fe(k.name)}">
                          <span class="pacom-dot ${U?"pacom-dot--critical":ya(k.connectivity,!!k.hardwareBinding).dot}"></span>
                          <span>${Fe(gl(k))}</span>
                        </button>`}).join("")}
                </div>
              </div>`:`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                  <div class="dep-empty-card" style="max-width:440px;">
                    <div class="dep-empty-icon">${_e("layers",20)}</div>
                    <strong role="heading" aria-level="2" style="font-size:16px; line-height:24px; color:var(--pacom-text-primary);">${Fe(J?.name??"")} ${Fe(se?.name??"当前楼层")} 暂未上传 2D 平面底图</strong>
                    <span class="pacom-row-sub">完成底图上传与设备标记后，即可在此实时查看点位与控制设备。</span>
                    ${a.scope.visibleModules.includes("deployment")?`<a class="pacom-btn pacom-btn--primary" style="text-decoration:none;" href="#deployment?sec=floors&floor=${encodeURIComponent(se?.id??"")}">前往系统部署上传底图 →</a>`:""}
                  </div>
                </div>`}
      </div>
    `}function _a(){if(w.level!=="floor"||!fe)return"";const W=G.find(ge=>ge.id===oe);if(!W)return"";const he=W.category==="lighting",ie=W.category==="hvac",se=ss(W,"dimming"),J=typeof se=="number"?se:50,b=ss(W,"setpoint"),k=typeof b=="number"?b:24,U=N.has(W.id),de=$e.filter(ge=>ge.deviceId===W.id&&ge.status==="active"),ue=Me.filter(ge=>ge.deviceId===W.id&&ge.status!=="closed"),Be=W.hardwareBinding?.gatewayId,Ge=Be?G.find(ge=>ge.id===Be)?.name??`已绑定网关（${Be}，详情不可见）`:"未绑定上游网关",st=Xe,yt=ya(W.connectivity,!!W.hardwareBinding),ot=M?he?[{label:"当前开关",value:J>0?"开启":"关闭"},{label:"当前亮度",value:`${J}%`},{label:"实时功率",value:J>0?`${Math.round(J*1.4)} W`:"0 W"},{label:"运行模式",value:U?"人工覆盖":"自动策略"}]:ie?[{label:"室内温度",value:`${W.telemetry.temp?.value??"23.8"}°C`},{label:"设定温度",value:`${k.toFixed(1)}°C`},{label:"运行工况",value:W.connectivity==="online"?"制冷运行":"通信离线"},{label:"控制模式",value:U?"人工覆盖":"自动策略"}]:W.category==="sensor"?[{label:"实时温度",value:`${W.telemetry.temp?.value??"23.4"}°C`},{label:"相对湿度",value:`${W.telemetry.humidity?.value??"52"}%`},{label:"CO₂ 浓度",value:`${W.telemetry.co2?.value??"485"} ppm`},{label:"采集状态",value:W.connectivity==="online"?"正常上报":"断流异常"}]:[{label:"通信状态",value:W.connectivity==="online"?"已连通":"离线"},{label:"通信协议",value:W.hardwareBinding?.protocol.toUpperCase()??"BACNET"},{label:"网络地址",value:W.hardwareBinding?.networkAddress??"-"},{label:"心跳延迟",value:W.connectivity==="online"?"18 ms":"--"}]:Object.values(W.telemetry).map(ge=>({label:ge.label||ge.key,value:ss(W,ge.key)===null?"暂无数据":`${ge.value}${ge.unit??""}`}));return`
      <aside class="pacom-drawer" aria-label="设备详情与控制">
        <div class="pacom-drawer-head">
          <div style="min-width:0;">
            <h2 class="pacom-drawer-title">${Fe(W.name)}</h2>
            <div class="pacom-row-sub">${Fe(Ue(W.logicalZoneId))} ｜ ${Fe(bl[W.category])}</div>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <span class="pacom-badge ${yt.cls}">
              ${yt.label}
            </span>
            <button type="button" class="pacom-drawer-close" data-role="close-drawer" aria-label="关闭设备详情" title="关闭（Esc）">
              ${_e("x",16)}
            </button>
          </div>
        </div>

        <div class="pacom-tabs" role="tablist" aria-label="设备档案分页" style="width:100%; justify-content:space-between;">
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${je==="control"}" data-drawer-tab="control">控制与工况</button>
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${je==="trend"}" data-drawer-tab="trend">趋势与告警${de.length>0?` (${de.length})`:""}</button>
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${je==="profile"}" data-drawer-tab="profile">档案与图纸</button>
        </div>

        ${je==="control"?`
            <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:6px;">
              ${ot.length?"":'<p class="pacom-row-sub">暂无遥测数据</p>'}
              ${ot.map(ge=>`
                  <div class="pacom-control-box" style="padding:8px 10px; gap:2px;">
                    <span class="pacom-row-sub">${Fe(ge.label)}</span>
                    <strong style="font-size:13px; font-weight:500;">${Fe(ge.value)}</strong>
                  </div>`).join("")}
            </div>

            ${ie&&M?`
                <div class="pacom-schematic-strip" aria-label="暖通工况简图">
                  <div style="display:flex; justify-content:space-between; align-items:center; font-size:12px;">
                    <span role="heading" aria-level="3" style="color:var(--pacom-text-primary);">实时气流工况示意</span>
                    <span class="pacom-row-sub">${W.connectivity==="online"?"制冷运转":"通信离线"}</span>
                  </div>
                  <svg viewBox="0 0 300 44" style="width:100%; height:44px; display:block;">
                    <line x1="10" y1="22" x2="290" y2="22" stroke="var(--pacom-stroke-light)" stroke-width="2" stroke-dasharray="4 3" />
                    <rect x="12" y="10" width="46" height="24" rx="6" fill="var(--pacom-surface-card)" stroke="var(--pacom-stroke-light)" />
                    <text x="35" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-secondary)">回风 ${Fe(W.telemetry.temp?.value??"23.8")}°</text>
                    <rect x="80" y="8" width="54" height="28" rx="6" fill="${W.connectivity==="online"?"var(--pacom-surface-primary)":"var(--pacom-surface-recessed)"}" stroke="${W.connectivity==="online"?"var(--pacom-status-online)":"var(--pacom-stroke-light)"}" />
                    <text x="107" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">${W.connectivity==="online"?"冷盘管 开":"盘管 离线"}</text>
                    <circle cx="172" cy="22" r="13" fill="var(--pacom-surface-card)" stroke="${W.connectivity==="online"?"var(--pacom-accent-solid)":"var(--pacom-stroke-light)"}" stroke-width="1.5" />
                    <text x="172" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">风机</text>
                    <rect x="208" y="10" width="78" height="24" rx="6" fill="var(--pacom-surface-card)" stroke="var(--pacom-accent-solid)" />
                    <text x="247" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">送风 ${k.toFixed(1)}°C</text>
                  </svg>
                </div>`:""}

            ${he||ie?`
                <div class="pacom-control-box">
                  <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span role="heading" aria-level="3" style="font-size:13px;">实时控制（网关逐设备回读）</span>
                    ${U&&s?`<button type="button" class="pacom-btn pacom-btn--ghost" style="height:24px; padding:0 8px; font-size:12px;" data-release-override="${Fe(W.id)}">恢复自动策略</button>`:s?"":'<span class="pacom-badge pacom-badge--neutral">只读</span>'}
                  </div>
                  ${W.connectivity==="offline"?'<div class="pacom-row-sub" style="color:var(--pacom-status-warning);">当前设备离线，下发后将返回网关回读超时回执。</div>':""}
                  ${he?`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" data-ctrl-cmd="lighting.power" data-ctrl-val="true" ${s&&ka(W,"lighting.power")&&!re?"":"disabled"}>开灯</button>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="lighting.power" data-ctrl-val="false" ${s&&ka(W,"lighting.power")&&!re?"":"disabled"}>关灯</button>
                      </div>
                      <label style="font-size:12px; display:flex; flex-direction:column; gap:4px;">
                        亮度目标：<strong>${se===null&&!M?"待选择":`${J}%`}</strong>
                        <input type="range" name="ctrlDimming" min="0" max="100" step="10" value="${J}" data-ctrl-slider="lighting.dimming" ${s&&ka(W,"lighting.dimming")&&!re?"":"disabled"} />
                      </label>`:`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.power" data-ctrl-val="true" ${s&&ka(W,"hvac.power")&&!re?"":"disabled"}>开机</button>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.power" data-ctrl-val="false" ${s&&ka(W,"hvac.power")&&!re?"":"disabled"}>关机</button>
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <span style="font-size:12px;">设定温度：</span>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.setpoint" data-ctrl-val="${k-.5}" ${s&&ka(W,"hvac.setpoint")&&typeof b=="number"&&!re?"":"disabled"}>-0.5°C</button>
                        <strong>${k.toFixed(1)}°C</strong>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.setpoint" data-ctrl-val="${k+.5}" ${s&&ka(W,"hvac.setpoint")&&typeof b=="number"&&!re?"":"disabled"}>+0.5°C</button>
                      </div>`}
                </div>`:""}

            ${ne?`
                <div class="pacom-control-box">
                  <div style="font-size:12px; font-weight:500;">最近批次：<code>${Fe(ne.batchId)}</code></div>
                  <div class="pacom-receipt-list">
                    ${ne.receipts.map(ge=>{const at=Md[ge.status]??{text:ge.status,badge:"pacom-badge--neutral"};return`
                          <div class="pacom-receipt-item">
                            <div>
                              <div><strong>${Fe(ge.deviceId)}</strong> ｜ ${Fe(ge.command)} → ${Fe(ge.targetValue)}</div>
                              ${ge.errorMessage?`<div style="color:var(--pacom-status-critical);">${Fe(ge.errorMessage)}</div>`:""}
                            </div>
                            <span class="pacom-badge ${at.badge}">${at.text}</span>
                          </div>`}).join("")}
                  </div>
                </div>`:""}`:je==="trend"?`
              <div class="pacom-control-box" style="padding:10px 12px; gap:6px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span class="pacom-row-sub">近 24 小时趋势（${he?"亮度 %":ie?"温度 °C":W.category==="sensor"?"室内温度 °C":"链路延迟 ms"}）</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost" style="height:22px; padding:0 6px; font-size:12px;" data-go-timeseries="${Fe(W.id)}">查看完整时序 →</button>
                </div>
                ${M?`<svg viewBox="0 0 280 48" style="width:100%; height:48px; display:block;">
                  <line x1="0" y1="24" x2="280" y2="24" stroke="var(--pacom-stroke-light)" stroke-dasharray="3 3" />
                  <polyline fill="none" stroke="${W.connectivity==="online"?"var(--pacom-accent-solid)":"var(--pacom-status-offline)"}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="${he?"0,38 40,38 80,16 120,12 160,14 200,20 240,14 280,16":ie?"0,28 40,30 80,25 120,20 160,18 200,22 240,24 280,20":"0,24 40,25 80,23 120,21 160,20 200,22 240,21 280,22"}" />
                </svg>`:'<span class="pacom-row-sub">暂无已接入的历史趋势</span>'}
              </div>

              <div class="pacom-control-box" style="gap:6px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span role="heading" aria-level="3" style="font-size:12px;">本机活跃告警与未结工单</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost" style="height:22px; padding:0 6px; font-size:12px;" data-go-alarms="1">告警工单 →</button>
                </div>
                ${de.length===0&&ue.length===0?`<div class="pacom-row-sub">${Je||qe?"告警或工单读取不完整":"当前设备没有未处理告警或未结工单。"}</div>`:`${de.map(ge=>`
                          <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-alarm-id="${Fe(ge.id)}">
                            <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${Fe(ge.title)}</span>
                            <span class="pacom-badge pacom-badge--warning">去诊断 →</span>
                          </button>`).join("")}${ue.map(ge=>`
                          <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-wo-id="${Fe(ge.id)}">
                            <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${Fe(ge.title)}</span>
                            <span class="pacom-badge pacom-badge--accent">查看工单 →</span>
                          </button>`).join("")}`}
              </div>`:`
              <div class="pacom-control-box" style="gap:6px;">
                <span role="heading" aria-level="3" style="font-size:12px;">上下游拓扑关系（Twin Relationships）</span>
                <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap; font-size:12px;">
                  <span class="pacom-badge pacom-badge--neutral">${Fe(Ge)}</span>
                  <span class="pacom-row-sub">→</span>
                  <span class="pacom-badge pacom-badge--accent">${Fe(gl(W))}</span>
                  <span class="pacom-row-sub">→</span>
                  <span class="pacom-badge pacom-badge--online">${Fe(Ue(W.logicalZoneId).replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</span>
                </div>
              </div>

              <div class="pacom-control-box" style="gap:6px;">
                <span role="heading" aria-level="3" style="font-size:12px;">关联竣工图纸与设备手册</span>
                ${Oe?`<div class="pacom-info-banner">${Fe(Oe)}</div>`:""}
                ${st.length===0?`<div class="pacom-row-sub">${ye?Fe(ye):"当前楼层尚未上传竣工图纸或设备手册。"}</div>`:st.map(ge=>`
                          <div class="pacom-receipt-item">
                            <span style="font-size:12px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${Fe(ge.name)}">${Fe(ge.name)}</span>
                            <button type="button" class="pacom-btn" style="height:24px; padding:0 8px; font-size:11px;" data-drawer-doc-id="${Fe(ge.id)}">查阅</button>
                          </div>`).join("")}
              </div>

              <details class="pacom-tech-details" open>
                <summary><span>技术标识与硬件绑定</span>${_e("chevron-down",12)}</summary>
                <div class="pacom-kv-grid">
                  <span class="pacom-kv-label">设备编号</span><span><code>${Fe(W.id)}</code> ｜ v${W.version}</span>
                  <span class="pacom-kv-label">图上点位</span><span>${W.planPoint?`x=${W.planPoint.x.toFixed(2)}, y=${W.planPoint.y.toFixed(2)} (图 v${W.planPoint.planVersion})`:"未标记"}</span>
                  <span class="pacom-kv-label">物理安装</span><span>${W.physicalInstalled?"现场已确认":"待现场复核"}</span>
                  <span class="pacom-kv-label">硬件绑定</span><span>${W.hardwareBinding?`${W.hardwareBinding.protocol.toUpperCase()} ｜ ${W.hardwareBinding.networkAddress}`:"未绑定"}</span>
                </div>
              </details>`}
      </aside>
    `}function La(W,he){const ie=ke==="week",se=G.flatMap(b=>{const k=b.telemetry.temp;return b.connectivity==="online"&&k&&!k.stale&&(!k.unit||["°C","℃","C"].includes(k.unit))&&typeof k.value=="number"&&Number.isFinite(k.value)?[k.value]:[]}),J=se.length?`${Number((se.reduce((b,k)=>b+k,0)/se.length).toFixed(1))}°C`:"暂无数据";return{isWeek:ie,periodTitle:ie?"本周运行汇总简报":"今日值班晨报",filename:ie?"pacom-weekly-briefing.txt":"pacom-daily-briefing.txt",weatherLine:M?"广州 26°C 多云 ｜ 湿度 64% ｜ 舒适度达标 96.2%":"室外气象：暂无数据 ｜ 舒适度：暂无数据",energyLabel:ie?"本周累计节能":"昨日能耗偏差",energyValue:M?ie?"-7.1%（省 ¥342）":"-6.4%（省 ¥48）":"暂无数据",tempDisplay:J,onlineDisplay:pe("devices",`${W}/${G.length}`),alarmDisplay:pe("alarms",he),offlineCount:pe("devices",G.filter(b=>b.connectivity==="offline").length),overrideCount:G.filter(b=>N.has(b.id)).length,openWorkOrderCount:pe("orders",Me.filter(b=>b.status!=="closed").length)}}function fa(W,he){if(!me)return"";const ie=La(W,he),se=$e.filter(J=>J.status==="active").slice(0,2);return`
      <div class="pacom-briefing-pop" style="width:420px; top:48px; right:20px;" role="dialog" aria-label="运行简报" data-role="briefing-pop">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
          <div>
            <strong role="heading" aria-level="2" style="font-size:14px;">${Fe(He(w))} ${ie.periodTitle}</strong>
            <div class="pacom-row-sub">${Fe(ie.weatherLine)}</div>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <div class="pacom-tabs" role="group" aria-label="值班简报期间">
              <button type="button" class="pacom-tab" style="height:24px; padding:0 8px; font-size:12px;" aria-pressed="${!ie.isWeek}" data-briefing-period="today">今日值班</button>
              <button type="button" class="pacom-tab" style="height:24px; padding:0 8px; font-size:12px;" aria-pressed="${ie.isWeek}" data-briefing-period="week">本周汇总</button>
            </div>
            <button type="button" class="pacom-drawer-close" data-toggle-briefing="1" aria-label="关闭简报">${_e("x",16)}</button>
          </div>
        </div>
        <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:6px;">
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">${ie.energyLabel}</span><strong style="color:${M?"var(--pacom-status-online)":"var(--pacom-text-secondary)"};">${Fe(ie.energyValue)}</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">当前测点均温 / 在线设备</span><strong>${Fe(ie.tempDisplay)} ｜ ${ie.onlineDisplay}</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">待处理告警 / 离线</span><strong style="color:var(--pacom-status-warning);">${ie.alarmDisplay} 告警 ｜ ${ie.offlineCount} 离线</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">本次确认覆盖 / 未结工单</span><strong>${ie.overrideCount} 覆盖 ｜ ${ie.openWorkOrderCount} 工单</strong></div>
        </div>
        ${se.length>0?`<div style="display:flex; flex-direction:column; gap:5px;">
                <span class="pacom-row-sub" role="heading" aria-level="3">优先关注事项（点击直达）</span>
                ${se.map(J=>`
                    <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-alarm-id="${Fe(J.id)}">
                      <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${Fe(J.title)}</span>
                      <span class="pacom-badge pacom-badge--warning">去处置 →</span>
                    </button>`).join("")}
              </div>`:""}
        <div style="display:flex; justify-content:space-between; gap:8px;">
          <button type="button" class="pacom-btn" data-export-briefing="1">导出简报 (.txt)</button>
          <button type="button" class="pacom-btn pacom-btn--primary" data-go-alarms="1">进入告警工单 →</button>
        </div>
      </div>
    `}function Mt(){if(rs(e,Mt)||m&&I.deferWhileComposing(Mt))return;if(S.disconnect(),Se){Aa(e,"home",{scrollContext:[w],body:`<div class="pacom-workspace-tools">${I.render({placement:"content",tree:o,session:a,scope:w,isOpen:m})}</div><p class="pacom-empty" role="status">正在读取当前空间…</p>`}),pa();return}if(o.projects.length===0){const b=a.scope.canEditDeployment&&a.scope.visibleModules.includes("deployment");Aa(e,"home",{scrollContext:[w],body:rn(b,!!t.createProject,"layers","home")}),e.querySelector("[data-go-create-first-project]")?.addEventListener("click",()=>{window.location.hash="#deployment?sec=projects&new=project"}),e.querySelector("[data-go-account]")?.addEventListener("click",()=>{window.location.hash="#account"});return}const W=$e.filter(b=>b.status==="active").length,he=G.filter(b=>b.connectivity==="online").length,ie=La(he,W),se=[];Je&&se.push(Je),qe&&se.push(qe),F.length>0&&se.push(...F);const J=ie.tempDisplay!=="暂无数据"?`${ie.onlineDisplay} 在线 ｜ ${ie.tempDisplay} ｜ 简报`:`${ie.onlineDisplay} 在线 ｜ 简报`;Aa(e,"home",{scrollContext:[w],body:`
          <div class="pacom-workspace-tools">
            ${I.render({placement:"content",tree:o,session:a,scope:w,alarmFloorIds:Array.from(new Set($e.filter(b=>b.status==="active").map(b=>b.floorId))),isOpen:m})}
            <div class="pacom-workspace-actions">
              ${ce?'<span class="pacom-badge pacom-badge--warning"><span class="pacom-dot pacom-dot--warning"></span>设备数据异常</span>':`<button type="button" class="pacom-pulse-btn" data-toggle-briefing="1" aria-expanded="${me}" title="点击查看运行简报">
                      <span class="pacom-dot ${se.length>0?"pacom-dot--warning":"pacom-dot--online"}"></span>
                      <span>${Fe(J)}</span>
                      <span style="display:inline-flex; color:var(--pacom-text-secondary);">${Fd}</span>
                    </button>`}
            </div>
            ${fa(he,W)}
          </div>

        ${Qe?'<p class="pacom-info-banner" role="status">实时连接已中断，重连后将重新读取设备和回执。</p>':""}
        ${Q?`<p class="pacom-info-banner" role="status">${Fe(Q)}</p>`:""}

        <div class="pacom-home-pane-switch pacom-tabs" role="group" aria-label="首页视图">
          <button type="button" class="pacom-tab" data-home-pane="list" aria-pressed="${ve==="list"}">列表</button>
          <button type="button" class="pacom-tab" data-home-pane="canvas" aria-pressed="${ve==="canvas"}">${w.level==="floor"?"楼层图":w.level==="building"?"楼宇图":"地图"}</button>
        </div>
        <div class="pacom-home-split" data-pane="${ve}">
          ${Ea(W)}
          <div class="pacom-splitter" role="separator" tabindex="0" aria-controls="home-directory" aria-label="调整首页列表宽度" aria-orientation="vertical"></div>
          <section class="pacom-spatial-stage">
          ${se.length>0?`<div class="pacom-alert-banner" data-role="partial-load-banner" style="position:absolute; top:12px; left:50%; transform:translateX(-50%); z-index:22; max-width:min(760px, 90%);">
                  部分数据读取受限或失败：${Fe(se.slice(0,3).join("；"))}${se.length>3?` 等 ${se.length} 项`:""}
                </div>`:""}
          ${Ht()}
          ${Fa()}
          ${Pt(he,W)}
          ${_a()}
          </section>
        </div>
    `}),aa()}function pa(){I.bind(e,{onToggle:()=>{m=!m,m&&(me=!1),Mt(),m&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{m=!1},onPick:W=>{be(W,"picker")}})}function Bt(){fe=!1,Ce&&(ve=Ce.pane),Mt();const W=e.querySelector(".pacom-list");W&&Ce&&(W.scrollTop=Ce.scrollTop);const he=Ce?.attribute??"data-pin-device",ie=Ce?.value??oe,se=[...e.querySelectorAll("["+he+"]")].find(b=>b.getAttribute(he)===ie),J=e.querySelector("button.pacom-path-trigger")??e.querySelector("#home-content");(se?.getClientRects().length?se:J)?.focus({preventScroll:!0}),Ce=void 0}function aa(){pa(),e.querySelectorAll("[data-nav-scope]").forEach(J=>{J.addEventListener("click",b=>{if(b.stopPropagation(),J.dataset.navScope){const k=li(J.dataset.navScope);k.level==="floor"&&(ve="canvas"),be(k)}})}),S.bind(e),e.querySelectorAll("[data-home-pane]").forEach(J=>{J.addEventListener("click",()=>{ve=J.dataset.homePane==="canvas"?"canvas":"list",Mt(),e.querySelector(`[data-home-pane="${ve}"]`)?.focus({preventScroll:!0})})}),e.querySelectorAll("[data-hud-tab]").forEach(J=>{J.addEventListener("click",()=>{y=J.dataset.hudTab,d="",Mt(),e.querySelector(`[data-hud-tab="${y}"]`)?.focus({preventScroll:!0})})}),e.querySelector("[data-clear-directory]")?.addEventListener("click",()=>{d="",Mt(),e.querySelector('[data-role="search"]')?.focus()});const W=e.querySelector('[data-role="search"]');Ua(W,J=>{d=J.currentTarget.value,Yt()}),e.querySelector('[data-role="category"]')?.addEventListener("change",J=>{h=J.currentTarget.value,Mt()}),e.querySelectorAll("[data-filter-zone]").forEach(J=>{J.addEventListener("click",b=>{b.stopPropagation(),L=J.dataset.filterZone??"all",Mt()})});for(const J of["data-select-device","data-pin-device","data-locate-device"])e.querySelectorAll("["+J+"]").forEach(b=>{b.addEventListener("click",k=>{const U=b.getAttribute(J);!U||!G.some(de=>de.id===U)||(k.stopPropagation(),Ce={attribute:J,value:U,pane:J==="data-pin-device"?"canvas":"list",scrollTop:e.querySelector(".pacom-list")?.scrollTop??0},oe=U,fe=!0,ve="canvas",m=!1,me=!1,Mt(),e.querySelector('[data-role="close-drawer"]')?.focus({preventScroll:!0}))})});e.querySelectorAll("[data-check-device]").forEach(J=>{J.addEventListener("change",()=>{const b=J.dataset.checkDevice;b&&(J.checked&&G.some(k=>k.id===b&&ka(k,"lighting.power"))?z.add(b):z.delete(b),Mt(),[...e.querySelectorAll("[data-check-device]")].find(k=>k.dataset.checkDevice===b)?.focus({preventScroll:!0}))})}),e.querySelector('[data-role="close-drawer"]')?.addEventListener("click",Bt),e.querySelectorAll("[data-drawer-tab]").forEach(J=>{J.addEventListener("click",()=>{je=J.dataset.drawerTab??"control",Oe="",Mt()})}),e.querySelectorAll("[data-drawer-doc-id]").forEach(J=>{J.addEventListener("click",async()=>{const b=J.dataset.drawerDocId??"",k=Xe.find(Be=>Be.id===b);if(!k)return;const U=q,de=oe,ue=()=>!$&&U===q&&fe&&je==="profile"&&oe===de;try{const Be=await pr(t,k);if(!ue())return;ur(k.name,Be.blob),Oe="已下载「"+k.name+"」。"}catch(Be){if(!ue())return;Oe="附件读取失败。"+(Be instanceof Error?Be.message:String(Be))}Mt()})}),e.querySelectorAll("[data-briefing-period]").forEach(J=>{J.addEventListener("click",()=>{ke=J.dataset.briefingPeriod??"today",Mt()})}),e.querySelectorAll("[data-go-alarm-id]").forEach(J=>{J.addEventListener("click",()=>{const b=J.dataset.goAlarmId??"",k=$e.find(U=>U.id===b)?.floorId;window.location.hash=b&&k?"#alarms?"+new URLSearchParams({alarm:b,floor:k}):"#alarms"})}),e.querySelectorAll("[data-go-wo-id]").forEach(J=>{J.addEventListener("click",()=>{const b=J.dataset.goWoId??"",k=Me.find(U=>U.id===b)?.floorId;window.location.hash=b&&k?"#alarms?"+new URLSearchParams({wo:b,floor:k}):"#alarms"})}),e.querySelector("[data-release-override]")?.addEventListener("click",J=>{const b=J.currentTarget.dataset.releaseOverride;b&&Nt([b],"device.restore_auto",!0)}),e.querySelectorAll("[data-zone-power]").forEach(J=>{J.addEventListener("click",b=>{b.stopPropagation();const k=J.dataset.zonePower,U=J.dataset.zoneVal==="true";if(!k)return;const de=G.filter(Be=>Be.logicalZoneId===k&&Be.category==="lighting").map(Be=>Be.id),ue=G.filter(Be=>Be.logicalZoneId===k&&Be.category==="hvac").map(Be=>Be.id);de.length?Nt(de,"lighting.power",U):ue.length&&Nt(ue,"hvac.power",U)})}),e.querySelectorAll("[data-go-alarms]").forEach(J=>{J.addEventListener("click",()=>{window.location.hash="#alarms"})}),e.querySelectorAll("[data-go-analysis]").forEach(J=>{J.addEventListener("click",()=>{const b=J.dataset.goAnalysis||"energy";window.location.hash=`#analysis?cat=${encodeURIComponent(b)}`})}),e.querySelectorAll("[data-go-timeseries]").forEach(J=>{J.addEventListener("click",()=>{const b=J.dataset.goTimeseries||"";window.location.hash=`#analysis?tab=timeseries&device=${encodeURIComponent(b)}`})}),e.querySelectorAll("[data-toggle-briefing]").forEach(J=>{J.addEventListener("click",b=>{b.stopPropagation(),me=!me,me&&(m=!1),Mt()})}),e.querySelector("[data-export-briefing]")?.addEventListener("click",()=>{const J=G.filter(Ge=>Ge.connectivity==="online").length,b=$e.filter(Ge=>Ge.status==="active").length,k=La(J,b),U=[`PACOM Station ${k.periodTitle}（${He(w)}）`,`生成时间：${new Date().toLocaleString("zh-CN")}`,k.weatherLine,`${k.energyLabel}：${k.energyValue}`,`当前有效测点均温：${k.tempDisplay}`,`设备在线：${k.onlineDisplay}（离线 ${k.offlineCount} 台）`,`待处理告警：${k.alarmDisplay}`,`本次确认人工覆盖：${k.overrideCount} 台 ｜ 未结工单：${k.openWorkOrderCount} 项`].join(`
`),de=new Blob([U],{type:"text/plain;charset=utf-8;"}),ue=URL.createObjectURL(de),Be=document.createElement("a");Be.href=ue,Be.download=k.filename,Be.click(),URL.revokeObjectURL(ue)}),e.querySelectorAll("[data-ctrl-cmd]").forEach(J=>{J.addEventListener("click",()=>{if(!oe||!J.dataset.ctrlCmd)return;const b=J.dataset.ctrlVal??"",k=b==="true"?!0:b==="false"?!1:Number(b);Nt([oe],J.dataset.ctrlCmd,k)})});const he=e.querySelector("[data-ctrl-slider]");Xr(he),he?.addEventListener("change",J=>{const b=J.currentTarget;!oe||!b.dataset.ctrlSlider||Nt([oe],b.dataset.ctrlSlider,Number(b.value))}),e.querySelectorAll("[data-batch-cmd]").forEach(J=>{J.addEventListener("click",()=>{const b=Array.from(z),k=J.dataset.batchVal??"",U=k==="true"?!0:k==="false"?!1:k;Nt(b,J.dataset.batchCmd,U)})}),e.querySelectorAll("[data-ack-alarm]").forEach(J=>{J.addEventListener("click",async()=>{if(!J.dataset.ackAlarm||w.level!=="floor"||!l||!$e.some(de=>de.id===J.dataset.ackAlarm)||J.disabled)return;J.disabled=!0;const b=w.floorId,k=q;let U=!1;try{await t.acknowledgeAlarm(J.dataset.ackAlarm,"首页快速确认"),U=!0;const de=await t.listAlarms(b);if($||k!==q||w.level!=="floor"||w.floorId!==b)return;we=de,B(b),Q="",j.alarms.delete(b),Je=null,Mt()}catch(de){if($||k!==q)return;U&&(Je=A(de,"告警列表"),j.alarms.add(b)),Q=U?"已确认，告警列表刷新失败。":A(de,"告警确认"),Mt()}})}),e.querySelectorAll("[data-canvas-layer]").forEach(J=>{J.addEventListener("click",()=>{const b=J.dataset.canvasLayer;b&&(P=b,Mt())})}),e.querySelectorAll("[data-zoom]").forEach(J=>{J.addEventListener("click",()=>{const b=J.dataset.zoom;b==="in"?X=Math.min(2.6,Number((X+.2).toFixed(2))):b==="out"?X=Math.max(.6,Number((X-.2).toFixed(2))):(X=1,Re=0,rt=0),Ft()})}),e.querySelector('[data-role="elevation-scrubber"]')?.addEventListener("wheel",J=>{J.preventDefault();const b=w;if(b.level!=="building"&&b.level!=="floor")return;const k=le(b.buildingId),U=[...c?[{level:"building",projectId:b.projectId,buildingId:b.buildingId}]:[],...k.map(Be=>({level:"floor",projectId:b.projectId,buildingId:b.buildingId,floorId:Be.id}))],de=U.findIndex(Be=>Be.level==="building"?b.level==="building":Be.level==="floor"&&b.level==="floor"&&Be.floorId===b.floorId);if(de<0)return;const ue=Math.max(0,Math.min(U.length-1,de+(J.deltaY>0?1:-1)));ue!==de&&U[ue]&&be(U[ue])},{passive:!1});const se=e.querySelector('[data-role="canvas-stage"]');if(se&&!ce){let J=!1,b=!1,k=0,U=0,de=0,ue=0;se.addEventListener("pointerdown",Ge=>{Ge.target?.closest("button, [data-filter-zone], input, select, .pacom-drawer")||(J=!0,b=!1,k=Ge.clientX,U=Ge.clientY,de=Re,ue=rt,se.classList.add("is-panning"),se.setPointerCapture?.(Ge.pointerId))}),se.addEventListener("pointermove",Ge=>{if(!J)return;const st=Ge.clientX-k,yt=Ge.clientY-U;(Math.abs(st)>3||Math.abs(yt)>3)&&(b=!0),Re=de+st,rt=ue+yt,Ft()});const Be=()=>{J&&(J=!1,se.classList.remove("is-panning"),!b&&(m||me)&&(m=!1,me=!1,Mt()))};se.addEventListener("pointerup",Be),se.addEventListener("pointercancel",Be),se.addEventListener("wheel",Ge=>{Ge.preventDefault();const st=Ge.deltaY<0?.12:-.12;X=Math.max(.6,Math.min(2.6,Number((X+st).toFixed(2)))),Ft()},{passive:!1}),se.addEventListener("dblclick",Ge=>{Ge.target?.closest("button")||(X=1,Re=0,rt=0,Ft())})}else e.querySelector(".pacom-spatial-stage")?.addEventListener("click",J=>{J.target?.closest("button, [data-filter-zone], input, select, .pacom-space-popover, .pacom-briefing-pop")||(m||me)&&(m=!1,me=!1,Mt())})}const gt=W=>{if(W.key==="Escape")if(m||me){const he=m?"button.pacom-path-trigger":"[data-toggle-briefing]";m=!1,me=!1,Mt(),e.querySelector(he)?.focus({preventScroll:!0})}else fe&&Bt()};return e.addEventListener("keydown",gt),await be(w,"initial"),()=>{$=!0,S.disconnect(),q+=1,nt&&(nt(),nt=null),e.removeEventListener("keydown",gt)}}const Dd=new Set(["lighting","hvac","alarm_rules"]),yl={lighting:"照明",hvac:"暖通",alarm_rules:"告警",cbm:"工时维保"},Ko=[{id:"comfort",title:"舒适优先",badge:"100% 准点达温",desc:"所有功能区在入驻时刻前全部达到设定温度，适合重要接待与精密实验时段。",estSaving:"预计节能 4%–6%",predictedStart:"08:02（提前 28 分钟）",savedHours:"2.4 小时"},{id:"balanced",title:"均衡节能（推荐）",badge:"动态预冷/预热",desc:"结合室外气象与历史热特性智能推迟开机，兼顾实验与办公舒适度。",estSaving:"预计节能 10%–14%",predictedStart:"08:12（推迟 18 分钟）",savedHours:"6.5 小时"},{id:"savings",title:"极致节能",badge:"无人区零新风",desc:"优先保障核心有人员区域，非占用区自动切入值守温区并降低新风负荷。",estSaving:"预计节能 16%–22%",predictedStart:"08:21（推迟 27 分钟）",savedHours:"10.8 小时"}];function Td(e){const t=new Set;for(const a of e.actions)a.command.startsWith("lighting")?t.add("照明"):a.command.startsWith("hvac")?t.add("暖通"):t.add("综合");return Array.from(t)}function Rd(e,t,a){const o=a?"var(--pacom-accent-solid)":"var(--pacom-text-muted)";return`
    <div style="width:150px; display:flex; flex-direction:column; gap:3px;">
      <div style="position:relative; height:6px; border-radius:999px; background:var(--pacom-surface-recessed); overflow:hidden;">
        ${e<t?`<div style="position:absolute; left:${e/24*100}%; width:${(t-e)/24*100}%; top:0; bottom:0; border-radius:999px; background:${o};"></div>`:`
        <div style="position:absolute; left:${e/24*100}%; width:${(24-e)/24*100}%; top:0; bottom:0; border-radius:999px; background:${o};"></div>
        <div style="position:absolute; left:0; width:${t/24*100}%; top:0; bottom:0; border-radius:999px; background:${o};"></div>`}
      </div>
      <div style="display:flex; justify-content:space-between; font-size:10px; color:var(--pacom-text-muted);">
        <span>00</span><span>12</span><span>24</span>
      </div>
    </div>
  `}function $l(e,t){return e?t.startsWith("lighting.")&&e.category!=="lighting"?{ok:!1,error:`设备「${e.name}」不支持照明指令（${t}）。`}:t.startsWith("hvac.")&&e.category!=="hvac"?{ok:!1,error:`设备「${e.name}」不支持暖通空调指令（${t}）。`}:e.category!=="lighting"&&e.category!=="hvac"?{ok:!1,error:`设备「${e.name}」为只读或基础设施类型，不支持场景控制指令。`}:{ok:!0}:{ok:!1,error:"目标设备不存在或不属于当前目标楼层。"}}function wr(e){return e?.category==="hvac"?[{value:"hvac.setpoint",label:"空调设温 (°C)",defaultVal:"24"}]:e?.category==="lighting"?[{value:"lighting.dimming",label:"照明调光 (%)",defaultVal:"60"},{value:"lighting.power",label:"照明开关 (true/false)",defaultVal:"true"}]:[{value:"lighting.dimming",label:"照明调光 (%)",defaultVal:"60"},{value:"lighting.power",label:"照明开关 (true/false)",defaultVal:"true"},{value:"hvac.setpoint",label:"空调设温 (°C)",defaultVal:"24"}]}function Yo(e){const a=wr(e)[0];return{deviceId:e?.id??"",command:a.value,targetValue:a.defaultVal}}function zd(e){return e.receipts.length?e.receipts.some(t=>t.status==="timeout"||t.status==="failed"||t.status==="rejected")?"timeout":e.receipts.every(t=>t.status==="verified_success")?"verified":"pending":"pending"}function wl(e,t){if(!e.batchId||e.floorId!==t.floorId)throw new Error("场景回执范围不一致。");const a=[...t.actions];for(const o of e.receipts){const s=a.findIndex(l=>l.deviceId===o.deviceId&&l.command===o.command&&l.targetValue===o.targetValue);if(s<0)throw new Error("场景回执的设备、指令或目标值不一致。");a.splice(s,1)}return a.length||e.receipts.some(o=>!["verified_success","timeout","failed","rejected"].includes(o.status))?"pending":zd(e)}function Pd(e,t){const a=t.trim();if(e==="lighting.power"){const s=a.toLowerCase();return s==="true"?{ok:!0,value:!0}:s==="false"?{ok:!0,value:!1}:{ok:!1,error:"照明开关目标值仅支持 true 或 false。"}}if(e==="lighting.dimming"){if(!a)return{ok:!1,error:"照明调光目标值不能为空，请输入 0–100 的数值。"};const s=Number(a);return Number.isFinite(s)?s<0||s>100?{ok:!1,error:`照明调光目标值 ${s} 超出允许范围（0–100%）。`}:{ok:!0,value:s}:{ok:!1,error:`无效的照明调光目标值「${a}」，请输入 0–100 的数值。`}}if(e==="hvac.setpoint"){if(!a)return{ok:!1,error:"空调设定温度不能为空，请输入 16–32°C 的数值。"};const s=Number(a);return Number.isFinite(s)?s<16||s>32?{ok:!1,error:`空调设定温度 ${s}°C 超出允许范围（16–32°C）。`}:{ok:!0,value:s}:{ok:!1,error:`无效的空调设定温度「${a}」，请输入 16–32°C 的数值。`}}if(!a)return{ok:!1,error:`指令 ${e} 的目标值不能为空。`};const o=Number(a);return Number.isFinite(o)?{ok:!0,value:o}:{ok:!1,error:`指令 ${e} 的目标值「${a}」无效。`}}function Bd(e,t){const a=e.floors.find(l=>l.id===t);if(!a)return t;const o=e.buildings.find(l=>l.id===a.buildingId);return[(o?e.projects.find(l=>l.id===o.projectId):void 0)?.name,o?.name,a.name].filter(Boolean).join(" / ")}function Od(e,t){const a=e.floors.find(s=>s.id===t);return a?e.buildings.find(s=>s.id===a.buildingId)?.projectId??"":""}function Sl(e,t){if(t.level==="floor"&&e.floors.some(o=>o.id===t.floorId)){const o=e.floors.find(i=>i.id===t.floorId),s=e.buildings.find(i=>i.id===o.buildingId);return{projectId:s?.projectId??"",scopeFloorIds:[o.id],defaultCreateFloorId:o.id,scopeLabel:[s?.name,o.name].filter(Boolean).join(" ")||o.name}}if(t.level==="building"&&e.buildings.some(o=>o.id===t.buildingId)){const o=e.buildings.find(l=>l.id===t.buildingId),s=e.floors.filter(l=>l.buildingId===o.id).map(l=>l.id);return{projectId:o.projectId,scopeFloorIds:s,defaultCreateFloorId:s[0]??"",scopeLabel:o.name}}if(t.level==="project"&&e.projects.some(o=>o.id===t.projectId)){const o=e.projects.find(i=>i.id===t.projectId),s=new Set(e.buildings.filter(i=>i.projectId===o.id).map(i=>i.id)),l=e.floors.filter(i=>s.has(i.buildingId)).map(i=>i.id);return{projectId:o.id,scopeFloorIds:l,defaultCreateFloorId:l[0]??"",scopeLabel:o.name}}return{projectId:"",scopeFloorIds:e.floors.map(o=>o.id),defaultCreateFloorId:"",scopeLabel:"全部项目"}}const Xo={projectId:"",calendar:{projectId:"",version:1,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:""},rules:[]};async function Nd(e,t,a){let o=Wa();const s=Jn();let l=!1;const i=await t.getSpatialTree(),p=Ha(i,a.scope);let g=Sl(p,o),f=g.projectId,c=g.scopeFloorIds,v=g.defaultCreateFloorId,w=g.scopeLabel,y=[],S=Xo,I=[];const m=new Map,d=new Set,h=new Map;function L(){d.clear(),h.forEach(Ae=>Ae()),h.clear()}let D=0,K=!1,Z=!1,ee="",ae="manual",H="balanced",oe="all",fe=null,Ce="",ve=!1,je="",Oe="",me=!1,ke=!1,P="all",M=null,N="",z="";const G=t.mode==="demo",$e=new Set,Me=new Map;let Xe=0,ne="",ce=G?[{id:"ov-hvac-01",name:"东侧实验区 FCU-01",reason:"现场手动设为 22.5°C（剩 2h 18m 自动释放）"}]:[];const Je=G?[{id:"cmd-1",at:"今日 12:15",source:"自动排程",device:"西侧办公区主照明",action:"调光 → 50%",status:"verified"},{id:"cmd-2",at:"今日 10:42",source:"条件联动",device:"东侧实验区 FCU-01",action:"节能设定 → 24.5°C",status:"overridden"},{id:"cmd-3",at:"今日 08:12",source:"自动排程",device:"当前楼层空调机组",action:"OSS 动态预冷启动",status:"verified"},{id:"cmd-4",at:"昨日 21:30",source:"自动排程",device:"西侧办公区 VAV-02",action:"夜间关停",status:"timeout"}]:[],qe=G?[{id:"cbm-fcu-01",name:"FCU 滤网清洗与风机轴承检查",equipment:"东侧实验区 FCU-01",runtimeHours:482,thresholdHours:500,enabled:!0,lastReset:"2026-09-14（CMMS 关单自动重置）"},{id:"cbm-vav-02",name:"VAV 执行器行程标定与风阀巡检",equipment:"西侧办公区 VAV-02",runtimeHours:310,thresholdHours:600,enabled:!0,lastReset:"2026-10-02（CMMS 关单自动重置）"}]:[];let F=[];function q(){return v?m.get(v)??[]:[]}function Y(){return G?[{id:"sch-morning",name:"工作日早间预冷与公区启动",windowLabel:`周一至周五 ｜ ${S.calendar.workdayStart} – ${S.calendar.workdayEnd}（节假日跳过）`,scope:`${w} 全部空调与公区照明`,ossManaged:!0,startHour:8.5,endHour:18.5,enabled:!0},{id:"sch-noon",name:"午间办公区柔光节能（50%）",windowLabel:"周一至周五 ｜ 12:15 – 13:45",scope:`${w} 开放办公区照明`,ossManaged:!1,startHour:12.25,endHour:13.75,enabled:!0},{id:"sch-night",name:"夜间值守巡检与非必要回路关闭",windowLabel:`每日 ｜ ${S.calendar.nightGuardStart} – 次日 ${S.calendar.nightGuardEnd}`,scope:`${w} 非实验室区域`,ossManaged:!1,startHour:21.5,endHour:6.5,enabled:!0}]:[]}let Se=[];async function Q(){const Ae=++D,Te=[...c],we=f;Z=!0,L();let Ne=!1;const[B,j,pe]=await Promise.all([Promise.allSettled(Te.map(Qe=>t.listScenes(Qe))),we?t.getRuntimeSettings(we).catch(()=>(Ne=!0,Xo)):Promise.resolve(Xo),Promise.allSettled(Te.map(Qe=>t.getFloorDevices(Qe)))]);if(K||Ae!==D)return;$e.clear();const _=[];we&&(j.projectId!==we||j.rules.some(Qe=>Qe.projectId!==we))&&(Ne=!0),Xe=B.filter(Qe=>Qe.status==="rejected").length,Ne&&_.push("项目策略读取失败");const X=new Map;B.forEach((Qe,nt)=>{const $=Te[nt];Qe.status==="fulfilled"&&a.scope.allowedZoneIds?.length&&pe[nt]?.status==="rejected"&&Xe++,Qe.status==="rejected"&&_.push(`${p.floors.find(O=>O.id===$)?.name??$} 场景读取失败`);const A=pe[nt],R=new Set(ja(A?.status==="fulfilled"?A.value:[],$,a.scope).map(O=>O.id));if(Qe.status==="fulfilled")for(const O of Qe.value)O.floorId!==$||a.scope.allowedZoneIds?.length&&!O.actions.every(le=>R.has(le.deviceId))||X.has(O.id)||X.set(O.id,O)}),y=Array.from(X.values()),S=Ne?Xo:j,ee=Ne?"":we,m.clear();const Re=[];Te.forEach((Qe,nt)=>{const $=pe[nt];$?.status!=="fulfilled"&&($e.add(Qe),_.push(`${p.floors.find(R=>R.id===Qe)?.name??Qe} 设备读取失败`));const A=$?.status==="fulfilled"?ja($.value,Qe,a.scope):[];m.set(Qe,A),Re.push(...A)}),I=Re,ne=_.join("；"),(!v||!Te.includes(v))&&(v=g.defaultCreateFloorId);const rt=q();F=[Yo(rt[0])],Se=Y(),Z=!1;for(const[Qe,nt]of Me)Te.includes(nt.scene.floorId)?ye(Qe,nt.scene.floorId,Ae):Me.delete(Qe)}function ye(Ae,Te,we){const Ne=async B=>{const j=Me.get(B);if(K||we!==D||!j||j.scene.floorId!==Te)return;const pe=++j.revision,_=()=>!K&&we===D&&Me.get(B)===j&&j.revision===pe;try{const X=await t.getControlBatch(B);if(!_())return;if(X.batchId!==B)throw new Error("返回的回执批次不一致。");const Re=wl(X,j.scene),rt=Je.find(Qe=>Qe.batchId===B);rt&&(rt.status=Re),fe?.batchId===B&&(fe=X),Re!=="pending"&&(Me.delete(B),[...Me.values()].some(Qe=>Qe.scene.floorId===Te)||(h.get(Te)?.(),h.delete(Te),d.delete(Te)))}catch(X){if(!_())return;z=X instanceof Error?X.message:"回执读取失败。"}re()};if(!h.has(Te)){const B=t.subscribeFloorEvents(Te,j=>{j.type==="control.receipt.updated"&&Ne(j.batchId)},()=>{d.delete(Te);for(const[j,pe]of Me)pe.scene.floorId===Te&&Ne(j)},()=>{!K&&we===D&&(d.add(Te),re())});h.set(Te,B)}Ne(Ae)}await Q();function re(){if(rs(e,re)||l&&s.deferWhileComposing(re))return;const Ae=Ce.trim().toLowerCase(),Te=Ae?y.filter($=>`${$.name} ${$.description}`.toLowerCase().includes(Ae)):y,we=S.rules.filter($=>Dd.has($.category)),Ne=oe==="all"?we:oe==="cbm"?[]:we.filter($=>$.category===oe),B=oe==="all"||oe==="cbm",j=P==="issues"?Je.filter($=>$.status!=="verified"):Je,pe=Ko.find($=>$.id===H)??Ko[1],_=a.scope.canControlDevices,X=a.scope.canEditScenes,Re=a.scope.canEditSettings,rt=a.scope.activeOverrides.find($=>$.module==="settings"&&$.status==="active");Aa(e,"scenes",{scrollContext:[ae,o],body:`
          <div class="pacom-workspace-tools">
            ${s.render({placement:"content",tree:p,session:a,scope:o,isOpen:l})}
            <div class="pacom-workspace-actions">
              ${ae==="rules"?Re?rt?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>':""}
              ${G?`<button type="button" class="pacom-badge ${ce.length>0?"pacom-badge--warning":"pacom-badge--online"}" style="border:0; cursor:pointer; height:26px; padding:0 10px;" data-toggle-overrides="1" title="安全优先级：人工覆盖 > 快捷场景 > 条件联动 > 排程与节能">
                ${ce.length>0?`人工覆盖中：${ce.length} 台 ${_e("chevron-down",12)}`:`全部自动托管 ${_e("check",12)}`}
              </button>`:""}
              <button type="button" class="pacom-btn ${ke?"pacom-btn--primary":""}" data-toggle-cmdlog="1">执行日志（${Je.length}）</button>
              ${ae==="manual"?`<button class="pacom-btn pacom-btn--primary" data-toggle-create="1" ${X?"":"disabled"}>${ve?"收起表单":"+ 新建场景"}</button>`:ae==="schedule_oss"?'<button class="pacom-btn" data-go-settings="1">调整工作日历 →</button>':""}
            </div>
        ${me?`
            <div class="pacom-briefing-pop" style="width:380px;" role="dialog" aria-label="人工覆盖设备管理">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <div>
                  <strong role="heading" aria-level="2" style="font-size:14px;">人工覆盖中设备<span class="pacom-heading-count">（${ce.length}）</span></strong>
                  <div class="pacom-row-sub">自动排程与节能策略已暂停，释放后恢复托管</div>
                </div>
                <button type="button" class="pacom-drawer-close" data-toggle-overrides="1" aria-label="关闭">${_e("x",16)}</button>
              </div>
              ${ce.length===0?'<div class="pacom-info-banner">当前无人工覆盖设备，所有可控设备均按自动策略运行。</div>':ce.map($=>`
                        <div class="pacom-receipt-item">
                          <div>
                            <div style="font-weight:500; font-size:13px;">${n($.name)}</div>
                            <div class="pacom-row-sub">${n($.reason)}</div>
                          </div>
                          <button type="button" class="pacom-btn" data-release-one="${n($.id)}" ${_?"":"disabled"}>恢复自动</button>
                        </div>`).join("")}
              ${ce.length>0?`<button type="button" class="pacom-btn pacom-btn--primary" data-release-all-overrides="1" ${_?"":"disabled"}>一键全部恢复自动策略</button>`:""}
            </div>`:""}

          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="场景分类">
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${ae==="manual"}" data-scene-tab="manual">快捷场景${Xe===0?`（${y.length}）`:Xe<c.length?`（已读 ${y.length}）`:""}</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${ae==="schedule_oss"}" data-scene-tab="schedule_oss">排程与节能</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${ae==="rules"}" data-scene-tab="rules">条件联动（${we.length+qe.length}）</button>
          </nav>

        ${ke?`
            <aside class="pacom-drawer-side" role="dialog" aria-label="策略指令执行流水">
              <div style="padding:14px 18px; border-bottom:var(--hw) solid var(--pacom-border-subtle); display:flex; justify-content:space-between; align-items:center; gap:8px;">
                <div>
                  <strong role="heading" aria-level="2" style="font-size:15px;">策略执行日志（Viewing Commands）</strong>
                  <div class="pacom-row-sub">自动排程、联动与场景下发的实时回读流水</div>
                </div>
                <button type="button" class="pacom-drawer-close" data-toggle-cmdlog="1" aria-label="关闭执行日志">${_e("x",16)}</button>
              </div>
              <div style="padding:10px 18px; border-bottom:var(--hw) solid var(--pacom-border-subtle); display:flex; justify-content:space-between; align-items:center;">
                <div class="pacom-tabs" role="group" aria-label="场景日志筛选">
                  <button class="pacom-tab" aria-pressed="${P==="all"}" data-log-filter="all">全部（${Je.length}）</button>
                  <button class="pacom-tab" aria-pressed="${P==="issues"}" data-log-filter="issues">异常与被覆盖</button>
                </div>
                <span class="pacom-row-sub">共 ${j.length} 条</span>
              </div>
              ${!G&&!j.length?'<p class="pacom-row-sub">本次访问尚无符合条件的执行记录。</p>':""}
              <div style="flex:1; overflow-y:auto; padding:12px 18px; display:flex; flex-direction:column; gap:8px;">
                ${j.map($=>`
                    <div class="pacom-receipt-item" style="align-items:flex-start;">
                      <div style="display:flex; flex-direction:column; gap:2px;">
                        <div style="display:flex; align-items:center; gap:6px;">
                          <strong style="font-size:13px;">${n($.device)}</strong>
                          <span class="pacom-badge pacom-badge--neutral">${n($.source)}</span>
                        </div>
                        <span class="pacom-row-sub">${n($.action)} ｜ ${n($.at)}</span>
                      </div>
                      <span class="pacom-badge ${$.status==="verified"?"pacom-badge--online":$.status==="pending"?"pacom-badge--accent":$.status==="overridden"?"pacom-badge--warning":"pacom-badge--critical"}">
                        ${$.status==="verified"?"回读确认":$.status==="pending"?"等待回读":$.status==="overridden"?"覆盖跳过":"执行异常/超时"}
                      </span>
                    </div>`).join("")}
              </div>
            </aside>`:""}

        <div class="pacom-content-page">
          ${N?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${n(N)}</span></div>`:""}
          ${d.size?'<div class="pacom-alert-banner" role="status">场景回执连接已中断，重连后核对未完成的设备。</div>':""}
          ${ne?`<div class="pacom-alert-banner" role="status">${n(ne)} <button class="pacom-btn" data-retry-scenes>重新读取</button></div>`:""}
          ${z?`<div class="pacom-alert-banner">${n(z)}</div>`:""}

          ${ae==="manual"?`
              ${fe?`
                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <div style="display:flex; align-items:center; gap:8px;">
                        <h2 class="pacom-section-title">最近执行逐设备回执</h2>
                        <span class="pacom-badge pacom-badge--accent">批次 ${n(fe.batchId)}</span>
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
                            ${fe.receipts.map($=>`
                                <tr>
                                  <td><code style="font-size:12px;">${n($.deviceId)}</code></td>
                                  <td>${n($.command)}</td>
                                  <td>${n(String($.targetValue))}${$.errorMessage?`<div class="pacom-row-sub" style="color:var(--pacom-status-critical);">${n($.errorMessage)}</div>`:""}</td>
                                  <td>
                                    <span class="pacom-badge ${$.status==="verified_success"?"pacom-badge--online":$.status==="timeout"?"pacom-badge--critical":"pacom-badge--accent"}">${n($.status)}</span>
                                  </td>
                                </tr>`).join("")}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </section>`:""}

              ${ve?(()=>{const $=q();return`
                  <section class="pacom-section">
                    <h2 class="pacom-section-title">新建快捷场景（多设备动作编排）</h2>
                    <form class="pacom-settings-card" data-role="new-scene-form">
                      ${c.length>1||o.level==="all-projects"&&c.length>0?`
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title">目标楼层</span>
                              <span class="pacom-setting-desc">当前为多楼层范围，请明确新场景归属的具体楼层</span>
                            </div>
                            <div class="pacom-setting-control" style="width:min(320px,100%);">
                              <select class="pacom-select" name="createFloorId" data-create-floor aria-label="目标楼层" ${Z?"disabled":""}>
                                <option value="" disabled ${v?"":"selected"}>选择目标楼层</option>
                                ${c.map(A=>`<option value="${n(A)}" ${A===v?"selected":""}>${n(Bd(p,A))}</option>`).join("")}
                              </select>
                            </div>
                          </div>`:""}
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">场景名称与说明</span>
                          <span class="pacom-setting-desc">例如「实验区午休调光」「重要来访接待模式」</span>
                        </div>
                        <div class="pacom-setting-control" style="width:min(460px,100%); gap:8px;">
                          <input class="pacom-input" name="name" value="${n(je)}" placeholder="场景名称" required />
                          <input class="pacom-input" name="description" value="${n(Oe)}" placeholder="联动效果说明" required />
                        </div>
                      </div>
                      <div class="pacom-setting-row" style="flex-direction:column; align-items:stretch; gap:8px;">
                        <div style="display:flex; justify-content:space-between; align-items:center;">
                          <span class="pacom-setting-title">联动动作列表（${F.length} 条）</span>
                          <button type="button" class="pacom-btn" data-add-draft-action="1" ${Z||$.length===0?"disabled":""}>+ 添加动作行</button>
                        </div>
                        ${$.length===0?'<div class="pacom-info-banner">当前目标楼层暂无可控设备，无法添加场景动作。</div>':F.map((A,R)=>{const O=$.find(Ee=>Ee.id===A.deviceId)??$[0],le=wr(O);return`
                            <div class="pacom-scene-action-fields">
                              <select class="pacom-select" name="draftDevice-${R}" data-draft-dev="${R}" aria-label="目标设备" ${Z?"disabled":""}>
                                ${$.map(Ee=>`<option value="${n(Ee.id)}" ${Ee.id===A.deviceId?"selected":""}>${n(Ee.name)}</option>`).join("")}
                              </select>
                              <select class="pacom-select" name="draftCommand-${R}" data-draft-cmd="${R}" aria-label="执行指令" ${Z?"disabled":""}>
                                ${le.map(Ee=>`<option value="${Ee.value}" ${A.command===Ee.value?"selected":""}>${n(Ee.label)}</option>`).join("")}
                              </select>
                              <input class="pacom-input" name="draftTargetValue-${R}" data-draft-val="${R}" value="${n(A.targetValue)}" placeholder="目标值" aria-label="目标值" ${Z?"disabled":""} />
                              <button type="button" class="pacom-btn pacom-btn--ghost" data-del-draft-action="${R}" ${F.length<=1?"disabled":""}>移除</button>
                            </div>`}).join("")}
                      </div>
                      <div class="pacom-setting-row" style="justify-content:flex-end;">
                        <button class="pacom-btn" type="button" data-toggle-create="1">取消</button>
                        <button class="pacom-btn pacom-btn--primary" type="submit" ${!X||Z||!v||$.length===0?"disabled":""}>保存场景</button>
                      </div>
                    </form>
                  </section>`})():""}

              <div class="pacom-table-toolbar" style="padding:0; border:0;">
                <input class="pacom-input" name="sceneSearch" style="max-width:300px;" data-scene-search placeholder="搜索快捷场景名称或说明…" value="${n(Ce)}" aria-label="搜索快捷场景" />
                <span class="pacom-row-sub">${Xe?"已读取的场景":`共 ${Te.length} 个一键场景`}</span>
              </div>

              <div class="pacom-scene-grid">
                ${Te.length===0?`<div class="pacom-card" style="grid-column:1/-1;"><div class="pacom-empty-state"><strong>${Xe?"当前范围的场景尚未读全":"暂无匹配场景"}</strong><span>可清空搜索条件或点击右上角新建快捷场景。</span></div></div>`:Te.map($=>{const A=Td($),R=$.actions.slice(0,3).map(O=>{const le=I.find(Pe=>Pe.id===O.deviceId)?.name.replace(/^东侧实验区\s*|^西侧办公区\s*/,"")??O.deviceId,Ee=O.command==="lighting.dimming"?`亮度 ${O.targetValue}%`:O.command==="hvac.setpoint"?`设温 ${O.targetValue}°C`:O.targetValue?"开启":"关闭";return`<span class="pacom-badge pacom-badge--neutral">${n(le)} → ${n(Ee)}</span>`}).join("");return`
                            <section class="pacom-card" style="gap:10px;">
                              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                                <strong role="heading" aria-level="2" style="font-size:15px;">${n($.name)}</strong>
                                <div style="display:flex; gap:4px; flex-wrap:wrap;">
                                  ${A.map(O=>`<span class="pacom-badge pacom-badge--accent">${n(O)}</span>`).join("")}
                                  <span class="pacom-badge pacom-badge--neutral">${$.actions.length} 动作</span>
                                </div>
                              </div>
                              <p style="margin:0; font-size:13px; color:var(--pacom-text-secondary); line-height:20px;">${n($.description)}</p>
                              <div style="display:flex; gap:6px; flex-wrap:wrap;">${R}</div>
                              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle); margin-top:auto;">
                                <div class="pacom-row-sub">
                                  最近执行：${n($.lastExecutedAt?$.lastExecutedAt.slice(5,16).replace("T"," "):"尚未执行")}
                                </div>
                                <button class="pacom-btn pacom-btn--primary" data-exec-scene="${n($.id)}" ${_?"":"disabled"}>一键执行</button>
                              </div>
                            </section>`}).join("")}
              </div>`:ae==="schedule_oss"?G?`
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
                    ${Ko.map($=>`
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
                    <h2 class="pacom-section-title">${n(w)} 自动排程时间表</h2>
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
                          ${Se.map($=>`
                              <tr>
                                <td>
                                  <div style="font-weight:500; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                    <span>${n($.name)}</span>
                                    ${$.ossManaged?'<span class="pacom-badge pacom-badge--accent">OSS 托管</span>':""}
                                  </div>
                                  <div class="pacom-row-sub">${n($.windowLabel)}</div>
                                </td>
                                <td>${Rd($.startHour,$.endHour,$.enabled)}</td>
                                <td><span class="pacom-row-sub">${n($.scope)}</span></td>
                                <td>
                                  <div style="display:flex; justify-content:flex-end; align-items:center; gap:8px;">
                                    <span class="pacom-row-sub">${$.enabled?"已启用":"已暂停"}</span>
                                    <button
                                      type="button"
                                      class="pacom-switch"
                                      role="switch"
                                      aria-checked="${$.enabled}"
                                      aria-label="切换排程 ${n($.name)}"
                                      data-toggle-schedule="${n($.id)}"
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
                      ${["all","lighting","hvac","alarm_rules","cbm"].map($=>{const A=$==="all"?"全部":yl[$]??$,R=$==="all"?we.length+qe.length:$==="cbm"?qe.length:we.filter(O=>O.category===$).length;return`
                            <button type="button" class="pacom-tab" aria-pressed="${oe===$}" data-rule-cat="${$}">
                              <span>${A}</span><span class="pacom-count-num">${R}</span>
                            </button>`}).join("")}
                    </div>
                  </div>
                  <div class="pacom-settings-card">
                    ${Ne.map($=>{const A=M===$.id;return`
                          <div class="pacom-setting-row" style="flex-direction:column; align-items:stretch; gap:10px;">
                            <div style="display:flex; align-items:center; justify-content:space-between; gap:16px; flex-wrap:wrap;">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">
                                  <span class="pacom-badge pacom-badge--accent">${n(yl[$.category]??$.category)}</span>
                                  <span>${n($.name)}</span>
                                  <span class="pacom-badge pacom-badge--neutral">v${$.version}</span>
                                </span>
                                <span class="pacom-setting-desc">${n($.summary)} ｜ 范围：${n($.scopeLabel)} ｜ 回执：${n($.receiptSummary??"暂无回执")}</span>
                              </div>
                              <div class="pacom-setting-control">
                                <button type="button" class="pacom-btn pacom-btn--ghost" data-expand-rule="${n($.id)}">${A?"收起逻辑":"查看逻辑"}</button>
                                <span class="pacom-row-sub">${$.enabled?"已启用":"已停用"}</span>
                                <button
                                  type="button"
                                  class="pacom-switch"
                                  role="switch"
                                  aria-checked="${$.enabled?"true":"false"}"
                                  aria-label="切换 ${n($.name)}"
                                  data-toggle-strategy-rule="${n($.id)}"
                                  data-rule-ver="${$.version}"
                                  data-rule-next="${!$.enabled}"
                                  ${Re?"":"disabled"}
                                >
                                  <span class="pacom-switch-thumb"></span>
                                </button>
                              </div>
                            </div>
                            ${A?`
                                <div class="pacom-control-box" style="gap:6px; font-size:12px;">
                                  ${G?`<div><strong>IF 触发条件：</strong>${$.category==="hvac"?"室外气象/室内 CO₂ 连续 10 分钟超出舒适基线":$.category==="lighting"?"功能区连续 15 分钟无人占用且照度 > 350 lx":"监测点连续 3 个心跳周期越限或断流"}</div>
                                  <div><strong>THEN 执行动作：</strong>自动下发边界内节能指令并等待网关逐设备回读（人工覆盖状态自动跳过）</div>`:`<div>${n($.summary)}</div>`}
                                  <div class="pacom-row-sub">作用范围：${n($.scopeLabel)} ｜ 当前版本：v${$.version} ｜ 最近同步：${n($.receiptSummary??"暂无回执")}</div>
                                </div>`:""}
                          </div>`}).join("")}
                    ${B?qe.map($=>{const A=Math.min(100,Math.round($.runtimeHours/$.thresholdHours*100));return`
                                <div class="pacom-setting-row">
                                  <div class="pacom-setting-meta" style="gap:6px;">
                                    <span class="pacom-setting-title">
                                      <span class="pacom-badge pacom-badge--online">工时维保 CBM</span>
                                      <span>${n($.name)}</span>
                                      <span class="pacom-badge ${A>=90?"pacom-badge--warning":"pacom-badge--neutral"}">${$.runtimeHours} / ${$.thresholdHours} h（${A}%）</span>
                                    </span>
                                    <div class="pacom-progress-track" style="max-width:340px;">
                                      <div class="pacom-progress-fill" style="width:${A}%; background:${A>=90?"var(--pacom-status-warning)":"var(--pacom-status-online)"};"></div>
                                    </div>
                                    <span class="pacom-setting-desc">绑定设备：${n($.equipment)} ｜ 上次重置：${n($.lastReset)}</span>
                                  </div>
                                  <div class="pacom-setting-control">
                                    <span class="pacom-row-sub">${$.enabled?"监测中":"已停用"}</span>
                                    <button type="button" class="pacom-switch" role="switch" aria-checked="${$.enabled}" data-toggle-cbm="${n($.id)}" aria-label="切换 ${n($.name)}" ${Re?"":"disabled"}>
                                      <span class="pacom-switch-thumb"></span>
                                    </button>
                                  </div>
                                </div>`}).join(""):""}
                  </div>
                </section>`}
        </div>
    `}),s.bind(e,{onToggle:()=>{l=!l,re(),l&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{l=!1},onPick:$=>{o=$,g=Sl(p,$),f=g.projectId,c=g.scopeFloorIds,v=g.defaultCreateFloorId,w=g.scopeLabel,fe=null,G||(Je.length=0),Me.clear(),ne="",N="",z="",Z=!0,re(),Q().then(()=>re())}}),e.querySelectorAll("[data-scene-tab]").forEach($=>{$.addEventListener("click",()=>{ae=$.dataset.sceneTab??"manual",N="",re()})}),e.querySelectorAll("[data-toggle-overrides]").forEach($=>{$.addEventListener("click",()=>{me=!me,re()})}),e.querySelector("[data-release-all-overrides]")?.addEventListener("click",()=>{_&&(ce=[],N="已释放全部人工覆盖设备，自动节能策略已恢复托管。",re())}),e.querySelectorAll("[data-release-one]").forEach($=>{$.addEventListener("click",()=>{if(!_)return;const A=$.dataset.releaseOne;ce=ce.filter(R=>R.id!==A),N="已恢复该设备的自动策略托管。",re()})}),e.querySelectorAll("[data-toggle-cmdlog]").forEach($=>{$.addEventListener("click",()=>{ke=!ke,re()})}),e.querySelectorAll("[data-log-filter]").forEach($=>{$.addEventListener("click",()=>{P=$.dataset.logFilter??"all",re()})}),e.querySelector("[data-close-batch]")?.addEventListener("click",()=>{fe=null,re()}),e.querySelector("[data-go-settings]")?.addEventListener("click",()=>{window.location.hash="#settings"}),e.querySelectorAll("[data-oss-mode]").forEach($=>{$.addEventListener("click",()=>{if(!_)return;const A=$.dataset.ossMode;if(!A)return;H=A;const R=Ko.find(O=>O.id===A);N=`已切换至「${R?.title??A}」模式（明日预测启动 ${R?.predictedStart??""}）。`,re()})}),e.querySelectorAll("[data-toggle-schedule]").forEach($=>{$.addEventListener("click",()=>{if(!_)return;const A=$.dataset.toggleSchedule,R=Se.find(O=>O.id===A);R&&(R.enabled=!R.enabled,N=`排程「${R.name}」已${R.enabled?"恢复启用":"临时暂停"}。`,re())})}),e.querySelectorAll("[data-rule-cat]").forEach($=>{$.addEventListener("click",()=>{oe=$.dataset.ruleCat??"all",re()})}),e.querySelectorAll("[data-expand-rule]").forEach($=>{$.addEventListener("click",()=>{const A=$.dataset.expandRule??null;M=M===A?null:A,re()})}),e.querySelectorAll("[data-toggle-cbm]").forEach($=>{$.addEventListener("click",()=>{if(!Re)return;const A=qe.find(R=>R.id===$.dataset.toggleCbm);A&&(A.enabled=!A.enabled,N=`工时维保规则「${A.name}」已${A.enabled?"启用":"停用"}。`,re())})}),e.querySelectorAll("[data-toggle-strategy-rule]").forEach($=>{$.addEventListener("click",async()=>{const A=f,R=D,O=$.dataset.toggleStrategyRule,le=S.rules.find(Ee=>Ee.id===O&&Ee.projectId===A);if(!(!Re||!le||Z||ee!==A||o.level==="all-projects")){z="";try{if(await t.toggleRuntimeRule(le.id,$.dataset.ruleNext==="true",le.version),K||R!==D)return;const Ee=await t.getRuntimeSettings(A);if(K||R!==D)return;if(Ee.projectId!==A||Ee.rules.some(Pe=>Pe.projectId!==A))throw new Error("返回的规则范围与当前项目不一致。");S=Ee,N="条件联动规则已更新。"}catch(Ee){if(K||R!==D)return;z=Ee instanceof Error?Ee.message:String(Ee)}re()}})}),e.querySelectorAll("[data-toggle-create]").forEach($=>{$.addEventListener("click",()=>{!X&&!ve||(ve=!ve,re())})}),e.querySelector("[data-create-floor]")?.addEventListener("change",$=>{const A=$.currentTarget.value;if(c.includes(A)){v=A;const R=q();F=[Yo(R[0])],z="",re()}});const Qe=e.querySelector('[data-role="new-scene-form"]');Qe?.querySelector('input[name="name"]')?.addEventListener("input",$=>{je=$.currentTarget.value}),Qe?.querySelector('input[name="description"]')?.addEventListener("input",$=>{Oe=$.currentTarget.value}),e.querySelector("[data-add-draft-action]")?.addEventListener("click",()=>{if(!X||Z)return;const $=q();F.push(Yo($[0])),re()}),e.querySelectorAll("[data-del-draft-action]").forEach($=>{$.addEventListener("click",()=>{if(!X)return;const A=Number($.dataset.delDraftAction);F.length>1&&(F.splice(A,1),re())})}),e.querySelectorAll("[data-draft-dev]").forEach($=>{$.addEventListener("change",()=>{if(!X)return;const A=F[Number($.dataset.draftDev)];if(!A)return;A.deviceId=$.value;const R=q().find(O=>O.id===$.value);if(R&&!$l(R,A.command).ok){const O=Yo(R);A.command=O.command,A.targetValue=O.targetValue}re()})}),e.querySelectorAll("[data-draft-cmd]").forEach($=>{$.addEventListener("change",()=>{if(!X)return;const A=F[Number($.dataset.draftCmd)];A&&(A.command=$.value)})}),e.querySelectorAll("[data-draft-val]").forEach($=>{$.addEventListener("change",()=>{if(!X)return;const A=F[Number($.dataset.draftVal)];A&&(A.targetValue=$.value)})});const nt=e.querySelector("[data-scene-search]");Ua(nt,$=>{const A=$.currentTarget,R=A.selectionStart??A.value.length;Ce=A.value,re();const O=e.querySelector("[data-scene-search]");O&&(O.focus(),O.setSelectionRange(R,R))}),e.querySelector("[data-retry-scenes]")?.addEventListener("click",()=>void Q().then(re)),e.querySelectorAll("[data-exec-scene]").forEach($=>{$.addEventListener("click",async()=>{if(!_)return;z="";const A=y.find(O=>O.id===$.dataset.execScene),R=D;try{if(!A||Z||$e.has(A.floorId)||$.disabled)return;$.disabled=!0;const O=await t.executeScene(A.id);if(K||R!==D)return;const le=wl(O,A);le==="pending"&&(Me.set(O.batchId,{scene:A,revision:0}),ye(O.batchId,A.floorId,R)),fe=O,A.lastExecutedAt=O.createdAt,Je.unshift({id:`cmd-${Date.now()}`,batchId:fe.batchId,at:"刚刚",source:"快捷场景",device:A?.name??"快捷场景",action:`${fe.receipts.length} 台设备联动下发`,status:le}),re()}catch(O){if(K||R!==D)return;z=O instanceof Error?O.message:String(O),re()}})}),e.querySelector('[data-role="new-scene-form"]')?.addEventListener("submit",async $=>{if($.preventDefault(),!X||Z)return;const A=new FormData($.currentTarget);je=String(A.get("name")??je),Oe=String(A.get("description")??Oe),z="";const R=v,O=R?Od(p,R):"";if(!O||!R||!c.includes(R)){z="当前无可用的已授权项目或楼层，无法创建场景。",re();return}const le=q(),Ee=[];for(let Pe=0;Pe<F.length;Pe++){const He=F[Pe];if(!He.deviceId){z=`第 ${Pe+1} 条动作未选择有效目标设备。`,re();return}const ct=le.find(be=>be.id===He.deviceId);if(!ct||ct.floorId&&ct.floorId!==R){z=`第 ${Pe+1} 条动作的目标设备不属于当前目标楼层，请重新选择。`,re();return}const mt=$l(ct,He.command);if(!mt.ok){z=`第 ${Pe+1} 条动作指令与设备能力不匹配：${mt.error}`,re();return}const Le=Pd(He.command,He.targetValue);if(!Le.ok){z=`第 ${Pe+1} 条动作参数无效：${Le.error}`,re();return}Ee.push({deviceId:He.deviceId,command:He.command,targetValue:Le.value})}try{await t.createScene({projectId:O,floorId:R,name:je,description:Oe,actions:Ee}),je="",Oe="",await Q(),ve=!1,N=`快捷场景已保存（共绑定 ${Ee.length} 条联动动作）。`,re()}catch(Pe){z=Pe instanceof Error?Pe.message:String(Pe),re()}})}re();const Ve=()=>{K||(K=!0,window.removeEventListener("hashchange",Ve),D+=1,L())};return window.addEventListener("hashchange",Ve,{once:!0}),Ve}function Ud(e){return`<section class="pacom-settings-card pacom-project-directory" aria-label="可访问项目">
    <h3 class="pacom-section-title">项目 <span>${e.projects.length}</span></h3>
    ${e.projects.map(t=>{const a=e.buildings.filter(o=>o.projectId===t.id);return`<button type="button" class="pacom-project-directory-row" data-global-space-pick="project:${n(t.id)}">
        <span><strong>${n(t.name)}</strong><small>${n([...new Set([t.province,t.city].filter(Boolean))].join(""))}</small></span>
        <span>${a.length} 栋可见楼宇 ${_e("chevron-right",16)}</span></button>`}).join("")}
  </section>`}const xl={calendar:{label:"工作时间",icon:"calendar",subtitle:"配置工作日作息时段、夜间值守窗口、法定节假日跳过与特殊例外日期。"},energy_weather:{label:"能耗计费",icon:"zap",subtitle:"维护室外气象数据源、计费与能效面积、电价计费模式及区域电网碳排放因子。"},guardrails:{label:"控制参数",icon:"shield-check",subtitle:"设定空调温区安全限值、人工覆盖自动释放时长、指令回读超时及默认参数模板。"},notifications:{label:"消息通知",icon:"bell",subtitle:"管理每日晨间简报、夜间静默免打扰、按工作组分流推送及超时自动派单规则。"}};function uo(e,t){return e.length===0?'<div class="pacom-empty-state"><strong>暂无关联策略项</strong><span>当前分类下尚未绑定后台规则。</span></div>':e.map(a=>`
      <div class="pacom-setting-row">
        <div class="pacom-setting-meta">
          <span class="pacom-setting-title">
            <span>${n(a.name)}</span>
            <span class="pacom-badge pacom-badge--neutral">v${a.version}</span>
            <span class="pacom-badge pacom-badge--accent">${n(a.scopeLabel)}</span>
          </span>
          <span class="pacom-setting-desc">${n(a.summary)} ｜ 回执：${n(a.receiptSummary??"暂无回执")}</span>
        </div>
        <div class="pacom-setting-control">
          <span class="pacom-row-sub">${a.enabled?"已启用":"已停用"}</span>
          <button
            type="button"
            class="pacom-switch"
            role="switch"
            aria-checked="${a.enabled?"true":"false"}"
            aria-label="切换 ${n(a.name)}"
            data-toggle-rule="${n(a.id)}"
            data-rule-ver="${a.version}"
            data-rule-next="${!a.enabled}"
            ${t?"":"disabled"}
          >
            <span class="pacom-switch-thumb"></span>
          </button>
        </div>
      </div>`).join("")}async function Vd(e,t,a){let o="calendar",s=Wa();const l=Jn();let i=!1;const p=Ha(await t.getSpatialTree(),a.scope);function g(P){return P.level!=="all-projects"&&p.projects.some(M=>M.id===P.projectId)?P.projectId:""}function f(P=""){return{projectId:P,calendar:{projectId:P,version:1,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:""},rules:[]}}function c(P){const M=p.projects.find(Xe=>Xe.id===P)?.name??"当前项目",z=p.buildings.filter(Xe=>Xe.projectId===P)[0],G=z?p.floors.find(Xe=>Xe.buildingId===z.id):void 0,$e=z?`${M} / ${z.name}`:M,Me=z&&G?`${z.name} ${G.name}`:$e;return[{id:"nr-1",groupName:"暖通运维组",scope:$e,severity:"严重与重要",channels:"短信 + 站内",enabled:!0},{id:"nr-2",groupName:"强电照明组",scope:Me,severity:"仅严重告警",channels:"站内 + 邮件",enabled:!0},{id:"nr-3",groupName:"园区物业值班组",scope:`${M}（全项目）`,severity:"全部告警",channels:"站内横幅",enabled:!0}]}let v=g(s),w="",y=0,S=!1,I="",m=f(""),d=m.calendar.workdayStart,h=m.calendar.workdayEnd,L=!0,D=[];const K=[{id:"sd-1",date:"2026-11-28",label:"实验室周末科研加班",mode:"保持工作日工况"}];let Z="flat";const ee=t.mode!=="demo",ae={weatherSource:"regional_station",billingArea:"34656.3",tariffYuan:"0.86",tariffPeak:"1.18",tariffFlat:"0.78",tariffValley:"0.36",carbonFactor:"0.5271"},H={minTemp:"20",maxTemp:"27",overrideAutoRelease:"4h",readbackTimeoutSec:"10"},oe={enabled:!0,delayMin:"15",defaultGroup:"暖通运维组",deduplicate:!0},fe={dailyDigest:!0,dailyDigestTime:"08:30",quietHours:!0};let Ce=c(v),ve="",je="";async function Oe(P,M=!0){const N=++y;if(v=P,w="",S=!!P,I="",D=[],ve="",je="",Ce=c(P),!P){m=f(""),d=m.calendar.workdayStart,h=m.calendar.workdayEnd,S=!1,ke();return}M&&ke();try{const z=await t.getRuntimeSettings(P);if(N!==y||v!==P)return;m={...z,projectId:P,calendar:{...z.calendar,projectId:P}},w=P,d=m.calendar.workdayStart,h=m.calendar.workdayEnd,S=!1,ke()}catch(z){if(N!==y||v!==P)return;const G=ha(z);w="",m=f(""),S=!1,I=G.status==="forbidden"?"当前账号无权查看该项目运行设置（403）":`运行设置加载失败：${G.detail}`,ke()}}function me(){return`
      <nav class="pacom-unified-rail" aria-label="运行设置菜单">
          ${["calendar","energy_weather","guardrails","notifications"].map(M=>{const N=xl[M];return`
                <button type="button" class="pacom-unified-item" aria-current="${o===M}" data-stab="${M}">
                  ${_e(N.icon,16)}
                  <span>${N.label}</span>
                </button>`}).join("")}
      </nav>
    `}function ke(){if(i&&l.deferWhileComposing(ke))return;const P=!!v&&!S&&!I&&w===v&&m.projectId===v,M=a.scope.canEditSettings&&P,N=a.scope.activeOverrides.find(ne=>ne.module==="settings"&&ne.status==="active"),z=p.projects.find(ne=>ne.id===v)?.name??"当前项目",G=P?m.rules.filter(ne=>ne.category==="weather_area"):[],$e=P?m.rules.filter(ne=>ne.category==="metering_carbon"):[],Me=P?m.rules.filter(ne=>ne.category==="templates"):[],Xe=xl[o];Aa(e,"settings",{scrollContext:[o,v,s],menu:me(),status:S?'<span class="pacom-badge pacom-badge--neutral">正在加载…</span>':a.scope.canEditSettings?N?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>',body:`
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head">
                <h2 class="pacom-unified-title">${Xe.label}</h2>
                <p class="pacom-unified-subtitle">${Xe.subtitle}</p>
              </div>
              ${l.render({placement:"content",tree:p,session:a,scope:s,maxGranularity:"project",isOpen:i})}
              ${N?`<div class="pacom-banner pacom-banner--ok">
                      <div class="pacom-banner-text">
                        <span class="pacom-banner-title">临时提权生效中（运行设置 ｜ ${N.durationHours}h）</span>
                        <span class="pacom-banner-sub">审批人：${n(N.approvedBy)} ｜ 到期自动收回：${n(N.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${n(N.reason)}</span>
                      </div>
                    </div>`:""}
              ${ve?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${n(ve)}</span></div>`:""}
              ${I?`<div class="pacom-alert-banner">${n(I)}</div>`:""}
              ${je?`<div class="pacom-alert-banner">${n(je)}</div>`:""}

              ${v?o==="calendar"?`
                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">工作时间与夜间值守基准</h2>
                      <span class="pacom-badge pacom-badge--neutral">${P?`版本 v${m.calendar.version}`:S?"加载中…":"未就绪"}</span>
                    </div>
                    <div class="pacom-settings-card">
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">工作日上班 / 下班时间</span>
                          <span class="pacom-setting-desc">驱动「场景 → 排程与节能」早间预冷及公区照明启停；晚于 21:30 将自动提示交叠冲突</span>
                        </div>
                        <div class="pacom-setting-control">
                          <input class="pacom-input" name="calWorkdayStart" style="width:116px;" type="time" data-cal-start value="${n(d)}" aria-label="工作日上班时间" ${M?"":"disabled"} />
                          <span class="pacom-row-sub">至</span>
                          <input class="pacom-input" name="calWorkdayEnd" style="width:116px;" type="time" data-cal-end value="${n(h)}" aria-label="工作日下班时间" ${M?"":"disabled"} />
                        </div>
                      </div>
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">夜间值守巡检窗口（服务端下发）</span>
                          <span class="pacom-setting-desc">当前日历接口仅保存工作日起止时间，夜间值守窗口按服务端回读展示。</span>
                        </div>
                        <div class="pacom-setting-control">
                          <input class="pacom-input" name="calNightGuardStart" style="width:116px;" type="time" data-night-start value="${n(m.calendar.nightGuardStart)}" aria-label="夜间值守开始" disabled />
                          <span class="pacom-row-sub">至次日</span>
                          <input class="pacom-input" name="calNightGuardEnd" style="width:116px;" type="time" data-night-end value="${n(m.calendar.nightGuardEnd)}" aria-label="夜间值守结束" disabled />
                        </div>
                      </div>
${ee?'<div class="pacom-row-sub">节假日与例外日期尚未接入。</div>':`                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">自动跳过中国法定节假日</span>
                          <span class="pacom-setting-desc">节假日期间自动挂起工作日早间启动排程，避免无人空转耗能</span>
                        </div>
                        <div class="pacom-setting-control">
                          <span class="pacom-row-sub">${L?"已开启":"已关闭"}</span>
                          <button type="button" class="pacom-switch" role="switch" aria-checked="${L}" data-toggle-holiday="1" aria-label="自动跳过法定节假日" ${M?"":"disabled"}>
                            <span class="pacom-switch-thumb"></span>
                          </button>
                        </div>
                      </div>
`}
                      <div class="pacom-setting-row" style="justify-content:flex-end;">
                        <button class="pacom-btn" data-preview-impact="1" ${P?"":"disabled"}>预览受影响规则</button>
                        <button class="pacom-btn pacom-btn--primary" data-save-cal="1" ${M?"":"disabled"}>保存并校验版本</button>
                      </div>
                    </div>
                  </section>

${ee?"":`                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">特殊例外日期（加班 / 接待覆盖默认日历）</h2>
                      <span class="pacom-row-sub">共 ${K.length} 条</span>
                    </div>
                    <div class="pacom-settings-card">
                      ${K.map(ne=>`
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title"><span>${n(ne.date)}</span><span class="pacom-badge pacom-badge--accent">${n(ne.mode)}</span></span>
                              <span class="pacom-setting-desc">${n(ne.label)}</span>
                            </div>
                            <button type="button" class="pacom-btn pacom-btn--ghost" data-del-sd="${n(ne.id)}" ${M?"":"disabled"}>移除</button>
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

                  ${D.length>0?`
                      <section class="pacom-section">
                        <div class="pacom-section-head">
                          <h2 class="pacom-section-title">受影响的定时与夜间规则预览</h2>
                          <span class="pacom-row-sub">共 ${D.length} 条</span>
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
                                ${D.map(ne=>`
                                    <tr>
                                      <td>
                                        <div style="font-weight:450;">${n(ne.ruleName)}</div>
                                        ${ne.conflictWarning?`<div class="pacom-row-sub" style="color:var(--pacom-status-critical);">${n(ne.conflictWarning)}</div>`:""}
                                      </td>
                                      <td>${n(ne.beforeWindow)}</td>
                                      <td><strong>${n(ne.afterWindow)}</strong></td>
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
                      </section>`:""}`:ee?`<section class="pacom-section"><p class="pacom-empty-state" role="status">${o==="energy_weather"?"计费、气象基准参数尚未接入。":o==="guardrails"?"控制保护参数尚未接入。":"通知路由尚未接入。"}</p>${o==="energy_weather"?uo([...G,...$e],M):o==="guardrails"?uo(Me,M):""}</section>`:o==="energy_weather"?`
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
                            <select class="pacom-select" name="energyWeatherSource" data-energy-field="weatherSource" aria-label="室外气象数据源" ${!M||ee?"disabled":""}>
                              <option value="regional_station" ${ae.weatherSource==="regional_station"?"selected":""}>区域气象站实况</option>
                              <option value="campus_sensor" ${ae.weatherSource==="campus_sensor"?"selected":""}>园区屋顶自建气象站</option>
                            </select>
                          </div>
                        </div>
                        <div class="pacom-setting-row">
                          <div class="pacom-setting-meta">
                            <span class="pacom-setting-title">${n(z)}计费与能效面积（m²）</span>
                            <span class="pacom-setting-desc">用于计算单位面积能耗（EUI，kWh/m²）</span>
                          </div>
                          <div class="pacom-setting-control">
                            <input class="pacom-input" name="energyBillingArea" style="width:150px;" type="number" step="0.1" data-energy-field="billingArea" value="${n(ae.billingArea)}" aria-label="计费面积" ${M?"":"disabled"} />
                          </div>
                        </div>
                        ${uo(G,M)}
                      </div>
                    </section>

                    <section class="pacom-section">
                      <div class="pacom-section-head">
                        <h2 class="pacom-section-title">电价与碳排口径</h2>
                        <div class="pacom-tabs" role="group" aria-label="电价方式">
                          <button class="pacom-tab" aria-pressed="${Z==="flat"}" data-tariff-mode="flat">单一综合电价</button>
                          <button class="pacom-tab" aria-pressed="${Z==="tou"}" data-tariff-mode="tou">峰平谷分时电价</button>
                        </div>
                      </div>
                      <div class="pacom-settings-card">
                        ${Z==="flat"?`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">综合电价参考（元 / kWh）</span>
                                <span class="pacom-setting-desc">用于数据分析中的月度节能金额估算</span>
                              </div>
                              <div class="pacom-setting-control">
                                <input class="pacom-input" name="energyTariffYuan" style="width:120px;" type="number" step="0.01" data-energy-field="tariffYuan" value="${n(ae.tariffYuan)}" aria-label="综合电价" ${M?"":"disabled"} />
                              </div>
                            </div>`:`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">峰 / 平 / 谷分时电价（元 / kWh）</span>
                                <span class="pacom-setting-desc">峰段 10:00–12:00 / 14:00–19:00 ｜ 谷段 00:00–08:00，同步支撑峰谷负荷测算</span>
                              </div>
                              <div class="pacom-setting-control" style="gap:6px;">
                                <span class="pacom-row-sub">峰</span><input class="pacom-input" name="energyTariffPeak" style="width:74px;" type="number" step="0.01" data-energy-field="tariffPeak" value="${n(ae.tariffPeak)}" aria-label="峰段电价" ${M?"":"disabled"} />
                                <span class="pacom-row-sub">平</span><input class="pacom-input" name="energyTariffFlat" style="width:74px;" type="number" step="0.01" data-energy-field="tariffFlat" value="${n(ae.tariffFlat)}" aria-label="平段电价" ${M?"":"disabled"} />
                                <span class="pacom-row-sub">谷</span><input class="pacom-input" name="energyTariffValley" style="width:74px;" type="number" step="0.01" data-energy-field="tariffValley" value="${n(ae.tariffValley)}" aria-label="谷段电价" ${M?"":"disabled"} />
                              </div>
                            </div>`}
                        <div class="pacom-setting-row">
                          <div class="pacom-setting-meta">
                            <span class="pacom-setting-title">区域电网碳排放因子</span>
                            <span class="pacom-setting-desc">按所选电网最新公布系数自动换算 kgCO₂e</span>
                          </div>
                          <div class="pacom-setting-control">
                            <select class="pacom-select" name="energyCarbonFactor" data-energy-field="carbonFactor" aria-label="电网碳排放因子" ${M?"":"disabled"}>
                              <option value="0.5271" ${ae.carbonFactor==="0.5271"?"selected":""}>南方电网 0.5271 kgCO₂/kWh</option>
                              <option value="0.5703" ${ae.carbonFactor==="0.5703"?"selected":""}>全国电网均值 0.5703 kgCO₂/kWh</option>
                            </select>
                          </div>
                        </div>
                        ${uo($e,M)}
                        <div class="pacom-setting-row" style="justify-content:flex-end; gap:10px;">
                          ${ee?'<span class="pacom-row-sub">口径参数待后端持久化接口对接，当前只读</span>':""}
                          <button class="pacom-btn pacom-btn--primary" data-save-energy="1" ${!M||ee?"disabled":""}>保存口径参数</button>
                        </div>
                      </div>
                    </section>`:o==="guardrails"?`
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
                              <input class="pacom-input" name="guardMinTemp" style="width:72px;" type="number" data-guard-field="minTemp" value="${n(H.minTemp)}" aria-label="最低设定温度" ${M?"":"disabled"} />
                              <span class="pacom-row-sub">至</span>
                              <input class="pacom-input" name="guardMaxTemp" style="width:72px;" type="number" data-guard-field="maxTemp" value="${n(H.maxTemp)}" aria-label="最高设定温度" ${M?"":"disabled"} />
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
                              <input class="pacom-input" name="guardReadbackTimeoutSec" style="width:90px;" type="number" min="3" max="60" data-guard-field="readbackTimeoutSec" value="${n(H.readbackTimeoutSec)}" aria-label="回读超时阈值" ${M?"":"disabled"} />
                              <span class="pacom-row-sub">秒</span>
                            </div>
                          </div>
                          <div class="pacom-setting-row" style="justify-content:flex-end; gap:10px;">
                            ${ee?'<span class="pacom-row-sub">保护参数待后端持久化接口对接，当前只读</span>':""}
                            <button class="pacom-btn pacom-btn--primary" data-save-guard="1" ${!M||ee?"disabled":""}>保存控制参数</button>
                          </div>
                        </div>
                      </section>

                      <section class="pacom-section">
                        <div class="pacom-section-head">
                          <h2 class="pacom-section-title">标准设备参数模板</h2>
                          <span class="pacom-row-sub">新设备入网时一键套用统一控制口径</span>
                        </div>
                        <div class="pacom-settings-card">
                          ${uo(Me,M)}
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
                              <input class="pacom-input" name="dailyDigestTime" style="width:116px;" type="time" data-digest-time value="${n(fe.dailyDigestTime)}" aria-label="每日简报发送时间" ${M?"":"disabled"} />
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${fe.dailyDigest}" data-notify-key="dailyDigest" aria-label="每日运行简报" ${M?"":"disabled"}>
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
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${fe.quietHours}" data-notify-key="quietHours" aria-label="夜间静默免打扰" ${M?"":"disabled"}>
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
                              <input class="pacom-input" name="autoWoDelayMin" style="width:72px;" type="number" data-auto-wo="delayMin" value="${n(oe.delayMin)}" aria-label="自动派单延迟分钟数" ${M?"":"disabled"} />
                              <span class="pacom-row-sub">分钟</span>
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${oe.enabled}" data-toggle-autowo="enabled" aria-label="开启严重告警自动转工单" ${M?"":"disabled"}>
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
                                <option value="暖通运维组" ${oe.defaultGroup==="暖通运维组"?"selected":""}>暖通运维组</option>
                                <option value="强电照明组" ${oe.defaultGroup==="强电照明组"?"selected":""}>强电照明组</option>
                                <option value="园区物业值班组" ${oe.defaultGroup==="园区物业值班组"?"selected":""}>园区物业值班组</option>
                              </select>
                              <span class="pacom-row-sub">防重</span>
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${oe.deduplicate}" data-toggle-autowo="deduplicate" aria-label="已有未结工单不重复建单" ${M?"":"disabled"}>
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
                                ${Ce.map(ne=>`
                                    <tr>
                                      <td><strong>${n(ne.groupName)}</strong></td>
                                      <td>${n(ne.scope)}</td>
                                      <td><span class="pacom-badge pacom-badge--neutral">${n(ne.severity)}</span></td>
                                      <td><span class="pacom-badge pacom-badge--accent">${n(ne.channels)}</span></td>
                                      <td style="text-align:right;">
                                        <button type="button" class="pacom-switch" role="switch" aria-checked="${ne.enabled}" data-toggle-nr="${n(ne.id)}" aria-label="切换 ${n(ne.groupName)} 通知规则" ${M?"":"disabled"}>
                                          <span class="pacom-switch-thumb"></span>
                                        </button>
                                      </td>
                                    </tr>`).join("")}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </section>`:p.projects.length?Ud(p):'<p class="pacom-empty">暂无可访问的项目</p>'}
            </div>
          </div>`}),l.bind(e,{onToggle:()=>{i=!i,ke(),i&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{i=!1},onPick:ne=>{s=ne;const ce=g(ne);if(ce!==v||!P){Oe(ce,!0);return}ke()}}),e.querySelectorAll("[data-stab]").forEach(ne=>{ne.addEventListener("click",()=>{o=ne.dataset.stab??"calendar",ve="",je="",ke()})}),e.querySelector("[data-toggle-holiday]")?.addEventListener("click",()=>{!M||ee||(L=!L,ve=`法定节假日自动跳过已${L?"开启":"关闭"}。`,ke())}),e.querySelector("[data-add-sd-form]")?.addEventListener("submit",ne=>{if(ne.preventDefault(),!M||ee)return;const ce=new FormData(ne.currentTarget);K.push({id:`sd-${Date.now()}`,date:String(ce.get("date")??""),label:String(ce.get("label")??""),mode:String(ce.get("mode")??"保持工作日工况")}),ve="已添加特殊例外日期，当日自动覆盖默认节假日排程。",ke()}),e.querySelectorAll("[data-del-sd]").forEach(ne=>{ne.addEventListener("click",()=>{if(!M||ee)return;const ce=K.findIndex(Je=>Je.id===ne.dataset.delSd);ce>=0&&K.splice(ce,1),ke()})}),e.querySelectorAll("[data-tariff-mode]").forEach(ne=>{ne.addEventListener("click",()=>{Z=ne.dataset.tariffMode??"flat",ke()})}),e.querySelectorAll("[data-energy-field]").forEach(ne=>{ne.addEventListener("change",()=>{if(!M||ee)return;const ce=ne.dataset.energyField;ce&&(ae[ce]=ne.value)})}),e.querySelector("[data-save-energy]")?.addEventListener("click",()=>{!M||ee||(ve=Z==="flat"?`能耗计费与气象口径已保存（面积 ${ae.billingArea} m² ｜ 综合电价 ¥${ae.tariffYuan}/kWh ｜ 因子 ${ae.carbonFactor}）。`:`峰平谷分时电价已保存（峰 ¥${ae.tariffPeak} / 平 ¥${ae.tariffFlat} / 谷 ¥${ae.tariffValley}）。`,ke())}),e.querySelectorAll("[data-guard-field]").forEach(ne=>{ne.addEventListener("change",()=>{if(!M||ee)return;const ce=ne.dataset.guardField;ce&&(H[ce]=ne.value)})}),e.querySelector("[data-save-guard]")?.addEventListener("click",()=>{!M||ee||(ve=`控制保护参数已保存（温区 ${H.minTemp}–${H.maxTemp}°C ｜ 超时 ${H.readbackTimeoutSec}s）。`,ke())}),e.querySelectorAll("[data-auto-wo]").forEach(ne=>{ne.addEventListener("change",()=>{if(!M)return;const ce=ne.dataset.autoWo;ce&&(oe[ce]=ne.value),ve="超时自动派单配置已更新。",ke()})}),e.querySelectorAll("[data-toggle-autowo]").forEach(ne=>{ne.addEventListener("click",()=>{if(!M)return;const ce=ne.dataset.toggleAutowo;ce&&(oe[ce]=!oe[ce],ve="自动派单保护策略已更新。",ke())})}),e.querySelector("[data-digest-time]")?.addEventListener("change",ne=>{M&&(fe.dailyDigestTime=ne.currentTarget.value,ve=`每日晨间简报发送时刻已更新为 ${fe.dailyDigestTime}。`,ke())}),e.querySelectorAll("[data-notify-key]").forEach(ne=>{ne.addEventListener("click",()=>{if(!M)return;const ce=ne.dataset.notifyKey;ce&&(fe[ce]=!fe[ce],ve="消息通知偏好已更新。",ke())})}),e.querySelectorAll("[data-toggle-nr]").forEach(ne=>{ne.addEventListener("click",()=>{if(!M)return;const ce=Ce.find(Je=>Je.id===ne.dataset.toggleNr);ce&&(ce.enabled=!ce.enabled,ve=`工作组「${ce.groupName}」的分流推送规则已${ce.enabled?"启用":"停用"}。`,ke())})}),e.querySelector("[data-cal-start]")?.addEventListener("change",ne=>{M&&(d=ne.currentTarget.value)}),e.querySelector("[data-cal-end]")?.addEventListener("change",ne=>{M&&(h=ne.currentTarget.value)}),e.querySelector("[data-preview-impact]")?.addEventListener("click",async()=>{if(!P||!v)return;const ne=y,ce=v;je="";try{const Je=await t.previewCalendarImpact(ce,d,h);if(ne!==y||v!==ce)return;D=Je,ke()}catch(Je){if(ne!==y||v!==ce)return;je=Je instanceof Error?Je.message:String(Je),ke()}}),e.querySelector("[data-save-cal]")?.addEventListener("click",async()=>{if(!M||!v||w!==v||m.projectId!==v)return;const ne=y,ce=v,Je=m.calendar.version;je="";try{const qe=await t.saveWorkCalendar(ce,d,h,Je);if(ne!==y||v!==ce)return;m={...m,calendar:{...qe,projectId:ce}},d=qe.workdayStart,h=qe.workdayEnd,ve=`工作时间配置已保存至 v${qe.version}（工作日 ${qe.workdayStart}–${qe.workdayEnd}）`,D=[],ke()}catch(qe){if(ne!==y||v!==ce)return;je=qe instanceof Error?qe.message:String(qe),ke()}}),e.querySelectorAll("[data-toggle-rule]").forEach(ne=>{ne.addEventListener("click",async()=>{if(!M||!v||w!==v||m.projectId!==v)return;const ce=ne.dataset.toggleRule,Je=m.rules.find(q=>q.id===ce);if(!Je)return;const qe=y,F=v;je="";try{if(await t.toggleRuntimeRule(ce,ne.dataset.ruleNext==="true",Je.version),qe!==y||v!==F)return;const q=await t.getRuntimeSettings(F);if(qe!==y||v!==F)return;m={...q,projectId:F,calendar:{...q.calendar,projectId:F}},w=F,ve="策略状态与版本回执已更新。",ke()}catch(q){if(qe!==y||v!==F)return;je=q instanceof Error?q.message:String(q),ke()}})})}await Oe(v,!1)}const kl="pacom.web.sidebar.collapsed",Hd=`<svg class="pacom-logo-wordmark" role="img" aria-label="PACOM" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 50">
  <path fill="var(--pacom-brand)" d="M45,17C45,7.61,37.39,0,28,0H0l5,10h23c3.87,0,7,3.13,7,7s-3.13,7-7,7H0v26h10v-16h18c9.39,0,17-7.61,17-17Z"/>
  <polygon fill="var(--pacom-brand)" points="32.25 50 43.66 50 59.75 20.75 75.84 50 87.25 50 59.75 0 32.25 50"/>
  <polygon fill="var(--pacom-brand)" points="208.59 0 192.5 29.25 176.41 0 165 0 192.5 50 210 18.18 210 50 220 50 220 0 208.59 0"/>
  <path fill="var(--pacom-brand)" d="M146.75,0c-13.81,0-25,11.19-25,25s11.19,25,25,25,25-11.19,25-25S160.56,0,146.75,0ZM146.75,40c-8.28,0-15-6.72-15-15s6.72-15,15-15,15,6.72,15,15-6.72,15-15,15Z"/>
  <path fill="var(--pacom-brand)" d="M105.25,40c-8.28,0-15-6.72-15-15s6.72-15,15-15c6.06,0,11.44,2.36,14.81,6.01,1.16-3.28,2.94-6.26,5.19-8.82-5.15-4.45-12.21-7.19-20-7.19-13.81,0-25,11.19-25,25s11.19,25,25,25c7.79,0,14.85-2.74,20-7.19-2.25-2.56-4.03-5.54-5.19-8.82-3.37,3.65-8.75,6.01-14.81,6.01Z"/>
</svg>`,Ns=[{id:"home",label:Ia.home,icon:"building-2"},{id:"analysis",label:Ia.analysis,icon:"chart-column"},{id:"alarms",label:Ia.alarms,icon:"triangle-alert"},{id:"scenes",label:Ia.scenes,icon:"sparkles"},{id:"settings",label:Ia.settings,icon:"settings-2"},{id:"deployment",label:Ia.deployment,icon:"network"}];function Us(){const e=window.location.hash.replace(/^#\/?/,"").split("?")[0]??"";return Object.hasOwn(Ia,e)?e:"home"}function Ut(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}const xn=new WeakMap;function Yd(e){xn.get(e)?.()}async function Xd(e,t,a,o,s,l){xn.get(e)?.(),e.classList.remove("bare-login");const{adapter:i,clear:p}=Yr(t);let g=a;const f=new Map;let c=Us(),v=sa.persistent.getItem(kl)==="1";const w=/Mac|iPhone|iPad/.test(navigator.platform)?"⌘K":"Ctrl K",y=window.matchMedia("(max-width: 850px)");let S=!1,I=!1,m=!1,d="",h=!1,L=!1,D=!1;xn.set(e,()=>{D=!0,p(),xn.delete(e)});function K(A){return g.orgId||g.orgName?[{id:g.orgId??"org-current",name:g.orgName??"当前机构",projectCount:A}]:g.scope.deploymentAccess==="project-directory"||A===0&&g.scope.allowedProjectIds.length===0?[]:[{id:"org-current",name:"当前机构",projectCount:A}]}const Z=()=>g.scope.deploymentAccess==="project-directory";let ee=!Z()&&i.listOrganizations?await i.listOrganizations().catch(()=>K(g.scope.allowedProjectIds.length)):K(g.scope.allowedProjectIds.length);if(D)return;let ae=i.getActiveOrganizationId?.()||ee[0]?.id||"",H="",oe=!1,fe=null,Ce=0,ve={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]};function je(A){return g.scope.visibleModules.includes(A)}function Oe(){if(je(c))return;const A=Ns.find(R=>je(R.id));if(!A&&!je("account"))throw new Error("当前账号没有可访问的工作区。");c=A?.id??"account",history.replaceState(null,"","#"+c)}Oe();function me(){return ee.find(A=>A.id===ae)??ee[0]??{id:g.orgId??"",name:g.orgName??"暂无机构信息",projectCount:0}}function ke(A){if(i.mode==="demo"&&A.id==="org-gzlab")return'<span class="pacom-org-mark" aria-hidden="true"><img src="./media/gzlab-mark.svg" alt="" /></span>';const R=A.name.slice(0,1)||"机";return`<span class="pacom-pop-avatar" style="width:24px; height:24px; font-size:12px; border-radius:6px;" aria-hidden="true">${Ut(R)}</span>`}async function P(A,R=M){if(!Z()&&i.listOrganizations){const O=await i.listOrganizations().catch(()=>K(A??g.scope.allowedProjectIds.length));if(R!==M||L||D)return;ee=O,ae=i.getActiveOrganizationId?.()||ee[0]?.id||""}else ee=K(A??g.scope.allowedProjectIds.length),ae=ee[0]?.id??""}let M=0,N="loading",z=[],G=[],$e=new Map;async function Me(){if(L||D)return;const A=++M;N="loading";let R=!1;const O=le=>le.catch(()=>(R=!0,[]));z=[],G=[],$e=new Map,ve={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]};try{const le=Ha(await i.getSpatialTree(),g.scope);if(A!==M)return;const Ee=new Map(le.projects.map(ft=>[ft.id,ft.name])),Pe=new Map(le.buildings.map(ft=>[ft.id,[Ee.get(ft.projectId),ft.name].join(" / ")]));if(Z()){const ft=(wt,ea,Nt,Yt,Ft)=>({id:wt,title:ea,category:Nt,hash:"#deployment?sec="+Yt+"&scope="+encodeURIComponent(Ft)});G=[...le.projects.map(wt=>ft(wt.id,wt.name,"项目","projects","project:"+wt.id)),...le.buildings.map(wt=>ft(wt.id,Pe.get(wt.id),"楼宇","buildings","building:"+wt.projectId+":"+wt.id)),...le.floors.map(wt=>{const ea=le.buildings.find(Nt=>Nt.id===wt.buildingId);return ft(wt.id,Pe.get(ea.id)+" / "+wt.name,"楼层","floors","floor:"+ea.projectId+":"+ea.id+":"+wt.id)})];return}G=[...le.projects.map(ft=>({id:ft.id,title:ft.name,category:"项目",hash:"#home?project="+encodeURIComponent(ft.id)})),...le.buildings.map(ft=>({id:ft.id,title:Pe.get(ft.id),category:"楼宇",hash:"#home?building="+encodeURIComponent(ft.id)})),...le.floors.map(ft=>({id:ft.id,title:[Pe.get(ft.buildingId),ft.name].join(" / "),category:"楼层",hash:"#home?floor="+encodeURIComponent(ft.id)}))],ce(),await P(le.projects.length,A);const He=[],ct=[],mt=[],Le=[],be=new Map,Ue=[];for(let ft=0;ft<le.floors.length;ft+=6){if(A!==M)return;await Promise.all(le.floors.slice(ft,ft+6).map(async wt=>{const[ea,Nt,Yt,Ft]=await Promise.all([O(i.getFloorDevices(wt.id)),je("alarms")?O(i.listAlarms(wt.id)):[],je("alarms")?O(i.listWorkOrders(wt.id)):[],je("scenes")?O(i.listScenes(wt.id)):[]]),Rt=le.buildings.find(Pt=>Pt.id===wt.buildingId),da=[le.projects.find(Pt=>Pt.id===Rt?.projectId)?.name,Rt?.name,wt.name].filter(Boolean).join(" / ");if(je("deployment")){const Pt="#deployment?sec=floors&floor="+encodeURIComponent(wt.id);wt.plan&&Ue.push({id:wt.id,title:da+" · 楼层图",category:"图纸",hash:Pt});for(const Ht of i.listFloorDocs?await O(i.listFloorDocs(wt.id)):[])Ue.push({id:Ht.id,title:da+" · "+Ht.name,category:Ht.category,hash:Pt+"&tab=docs"})}for(const Pt of ea)Pt.floorId===wt.id&&(!g.scope.allowedZoneIds?.length||g.scope.allowedZoneIds.includes(Pt.logicalZoneId??""))&&(He.push(Pt),be.set(Pt.id,da));const Ea=ii(wt.id,g.scope,ea,Nt,Yt);ct.push(...Ea.alarms),mt.push(...Ea.orders);const Fa=new Set(He.map(Pt=>Pt.id));Le.push(...Ft.filter(Pt=>Pt.floorId===wt.id&&(!g.scope.allowedZoneIds?.length||Pt.actions.every(Ht=>Fa.has(Ht.deviceId)))))}))}if(A!==M)return;z=Ue.sort((ft,wt)=>ft.title.localeCompare(wt.title,"zh-CN",{numeric:!0})),$e=be,ve={devices:He,zones:le.zones,alarms:ct,workOrders:mt,scenes:Le},Ce=ct.filter(ft=>ft.status==="active").length,B()}catch{R=!0}finally{A===M&&(N=R?"partial":"ready",ce())}}function Xe(){const A=Ns.filter(O=>je(O.id));let R=!1;return A.map(O=>`
        ${(O.id==="settings"||O.id==="deployment")&&!R?(R=!0,'<div class="pacom-nav-group-title">配置</div>'):""}
        <a class="pacom-nav-item" href="#${O.id}" data-route="${O.id}" aria-current="${c===O.id?"page":"false"}" aria-label="${O.label}" title="${O.label}">
          ${_e(O.icon,16,"pacom-nav-icon")}
          <span class="pacom-nav-label">${O.label}</span>
          ${O.id==="alarms"&&Ce>0?`<span class="pacom-nav-count" title="待处理告警 ${Ce} 条">${Ce}</span>`:""}
        </a>`).join("")}function ne(){const A=H.trim().toLowerCase(),R=Ns.filter(be=>je(be.id)),O=A?R.filter(be=>be.label.toLowerCase().includes(A)).slice(0,4):R,le=A?ve.devices.filter(be=>`${be.name} ${be.id} ${be.category} ${$e.get(be.id)??""}`.toLowerCase().includes(A)).slice(0,5):ve.devices.slice(0,3),Ee=A?ve.zones.filter(be=>be.name.toLowerCase().includes(A)).slice(0,3):[],Pe=je("alarms")?A?ve.alarms.filter(be=>`${be.title} ${be.message} ${be.id}`.toLowerCase().includes(A)).slice(0,4):ve.alarms.filter(be=>be.status==="active").slice(0,2):[],He=je("alarms")?A?ve.workOrders.filter(be=>`${be.title} ${be.id}`.toLowerCase().includes(A)).slice(0,3):[]:[],ct=je("scenes")?A?ve.scenes.filter(be=>`${be.name} ${be.description}`.toLowerCase().includes(A)).slice(0,3):[]:[],mt=je("deployment")?A?z.filter(be=>`${be.title} ${be.category}`.toLowerCase().includes(A)).slice(0,4):z.slice(0,2):[],Le=[];if(A){const be=A.split(/\s+/),Ue=G.filter(ft=>be.every(wt=>ft.title.toLowerCase().includes(wt))).slice(0,6);Ue.length&&Le.push('<div class="pacom-search-group">项目、楼宇与楼层</div>'+Ue.map(ft=>`<button type="button" class="pacom-search-hit" data-search-hash="${Ut(ft.hash)}"><span>${Ut(ft.title)}</span><span class="pacom-badge pacom-badge--neutral">${ft.category}</span></button>`).join(""))}return le.length&&Le.push(`<div class="pacom-search-group">${A?"设备（首页）":"常用设备直达"}</div>`+le.map(be=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?floor=${encodeURIComponent(be.floorId)}&amp;device=${encodeURIComponent(be.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Ut(be.name)}<small class="pacom-row-sub" style="display:block">${Ut($e.get(be.id)??"")}</small></span><span class="pacom-badge ${be.connectivity==="online"?"pacom-badge--online":"pacom-badge--critical"}">${be.connectivity==="online"?"在线":"离线"}</span></button>`).join("")),Ee.length&&Le.push('<div class="pacom-search-group">功能区</div>'+Ee.map(be=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?floor=${encodeURIComponent(be.floorId)}&amp;zone=${encodeURIComponent(be.id)}"><span>${Ut(be.name)}</span><span class="pacom-badge pacom-badge--neutral">区域</span></button>`).join("")),Pe.length&&Le.push(`<div class="pacom-search-group">${A?"告警":"待处理告警"}</div>`+Pe.map(be=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?alarm=${encodeURIComponent(be.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Ut(be.title)}</span><span class="pacom-badge pacom-badge--warning">${be.status==="active"?"待处理":"已确认"}</span></button>`).join("")),He.length&&Le.push('<div class="pacom-search-group">运维工单</div>'+He.map(be=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?wo=${encodeURIComponent(be.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Ut(be.title)}</span><span class="pacom-badge pacom-badge--accent">工单</span></button>`).join("")),ct.length&&Le.push('<div class="pacom-search-group">场景</div>'+ct.map(be=>`<button type="button" class="pacom-search-hit" data-search-hash="#scenes"><span>${Ut(be.name)}</span><span class="pacom-badge pacom-badge--neutral">场景</span></button>`).join("")),mt.length&&Le.push('<div class="pacom-search-group">图纸与工程文档</div>'+mt.map(be=>`<button type="button" class="pacom-search-hit" data-search-hash="${be.hash}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Ut(be.title)}</span><span class="pacom-badge pacom-badge--neutral">${Ut(be.category)}</span></button>`).join("")),O.length&&Le.push('<div class="pacom-search-group">工作区</div>'+O.map(be=>`<button type="button" class="pacom-search-hit" data-search-hash="#${be.id}"><span style="display:inline-flex; align-items:center; gap:8px;">${_e(be.icon,14)}${Ut(be.label)}</span><span class="pacom-badge pacom-badge--neutral">前往</span></button>`).join("")),N!=="ready"&&Le.push(`<div class="pacom-nav-empty" role="status">${N==="loading"?"正在读取可访问的对象…":"部分搜索数据未能读取，仅显示已取得的结果。"}</div>`),Le.length?Le.join(""):`<div class="pacom-nav-empty">未找到与「${Ut(H)}」匹配的设备、区域、告警、工单或图纸</div>`}function ce(){const A=e.querySelector('[data-role="cmd-body"]');if(!oe||!A)return;const R=document.activeElement,O=R&&A.contains(R)?R.dataset.searchHash:void 0;A.innerHTML=ne(),Je(A),O&&(A.querySelector(`[data-search-hash="${CSS.escape(O)}"]`)??e.querySelector("[data-role=cmd-input]"))?.focus({preventScroll:!0})}function Je(A){A.querySelectorAll("[data-search-hash]").forEach(R=>{R.addEventListener("click",()=>{const O=R.dataset.searchHash||"#home";oe=!1,H="",q(),S=!1,window.location.hash===O?(c=Us(),X(!0)):window.location.hash=O})})}function qe(){oe=!1,q();const A=y.matches&&!S?"mobile-menu-btn":"open-cmd";(fe?.isConnected?fe:e.querySelector(`[data-role="${A}"]`))?.focus(),fe=null}function F(){const A=document.activeElement;fe=A instanceof HTMLElement&&A!==document.body?A:null,I=!1,j(),oe=!0,q()}function q(){if(e.querySelector('[data-role="cmd-scrim"]')?.remove(),!oe)return;const A=document.createElement("div");A.className="pacom-cmd-scrim",A.dataset.role="cmd-scrim",A.innerHTML=`
      <div class="pacom-cmd-modal" role="dialog" aria-modal="true" aria-label="全局快速搜索">
        <div class="pacom-cmd-head">
          ${_e("search",16)}
          <input class="pacom-cmd-input" name="cmdSearch" data-role="cmd-input" type="search" placeholder="搜索设备、空间、告警、工单、图纸或工作区…" value="${Ut(H)}" autocomplete="off" />
          <kbd class="pacom-kbd">Esc</kbd>
        </div>
        <div class="pacom-cmd-body" data-role="cmd-body">
          ${ne()}
        </div>
      </div>
    `,e.appendChild(A),A.addEventListener("click",le=>{le.target===A&&qe()});const R=A.querySelector('[data-role="cmd-input"]'),O=A.querySelector('[data-role="cmd-body"]');O&&Je(O),A.addEventListener("keydown",le=>{if(le.isComposing||le.keyCode===229)return;const Ee=Array.from(A.querySelectorAll("[data-search-hash]")),Pe=Ee.indexOf(document.activeElement);if(Ee.length&&(le.key==="ArrowDown"||le.key==="ArrowUp"))le.preventDefault(),Ee[le.key==="ArrowDown"?(Pe+1)%Ee.length:Pe<=0?Ee.length-1:Pe-1]?.focus();else if(le.key==="Tab"){const He=Ee.at(-1)??R;le.shiftKey&&document.activeElement===R?(le.preventDefault(),He?.focus()):!le.shiftKey&&document.activeElement===He&&(le.preventDefault(),R?.focus())}}),R?.focus(),R?.addEventListener("input",le=>{H=le.currentTarget.value,ce()})}function Y(){return!Z()&&g.role==="org_admin"&&!!i.createOrganization}function Se(){if(!I)return"";const A=g.displayName.slice(0,1)||"U",R=Y();return`
      <div class="pacom-org-popover ${v?"is-collapsed-anchor":""}" role="menu" aria-label="机构与账户" data-role="org-popover">
        <div class="pacom-pop-section-label">切换机构</div>
        ${d?`<div class="pacom-alert-banner" role="alert" data-role="org-action-error" style="margin:6px 8px; padding:6px 8px; font-size:12px;">${Ut(d)}</div>`:""}
        ${ee.length===0?'<div class="pacom-row-sub" style="padding:8px 10px;">当前会话未返回机构信息</div>':ee.map(O=>{const le=O.id===ae;return`
                  <button type="button" class="pacom-pop-item pacom-pop-item--tall" role="menuitemradio" aria-checked="${le}" data-pop-org="${Ut(O.id)}" ${h?"disabled":""}>
                    ${ke(O)}
                    <span class="pacom-pop-text">
                      <b>${Ut(O.name)}</b>
                      <small>${O.projectCount>0?`${O.projectCount} 个项目`:"暂无项目"}</small>
                    </span>
                    ${le?_e("check",16,"pacom-pop-check"):""}
                  </button>`}).join("")}
        ${R?m?`
                <form data-create-org-form="1" style="padding:6px 8px; display:flex; gap:6px; align-items:center;">
                  <input class="pacom-input" name="orgName" placeholder="输入机构名称" style="height:30px; font-size:13px; flex:1; min-width:0;" required />
                  <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${h?"disabled":""}>创建</button>
                </form>`:`
                <button type="button" class="pacom-pop-item" role="menuitem" data-pop-act="toggle-new-org">
                  <span class="pacom-pop-icon" aria-hidden="true">${_e("plus",16)}</span>
                  <span class="pacom-pop-text">新建机构</span>
                </button>`:""}

        <button type="button" class="pacom-pop-item" role="menuitem" data-pop-act="go-account">
          <span class="pacom-pop-icon" aria-hidden="true">${_e("settings",16)}</span>
          <span class="pacom-pop-text">机构与权限</span>
        </button>

        <hr class="pacom-pop-hr" />

        <button type="button" class="pacom-pop-item pacom-pop-item--tall" role="menuitem" data-pop-act="go-account">
          <span class="pacom-pop-avatar" aria-hidden="true">${Ut(A)}</span>
          <span class="pacom-pop-text">
            <b>${Ut(g.displayName)}</b>
            <small>${Ut(g.roleLabel)}</small>
          </span>
        </button>

        <hr class="pacom-pop-hr" />

        <button type="button" class="pacom-pop-item pacom-pop-item--danger" role="menuitem" data-pop-act="logout">
          <span class="pacom-pop-icon" aria-hidden="true">${_e("log-out",16)}</span>
          <span class="pacom-pop-text">退出登录</span>
        </button>
      </div>
    `}let Q=null,ye=0,re=null;function Ve(){const A=e.querySelector(".pacom-skip-to-content");A&&(A.hidden=!re);const R=y.matches&&re?e.querySelector(".pacom-mobile-bar"):re;l?.(R)}function Ae(A){A.target instanceof HTMLElement&&(re=A.target,Ve())}function Te(){ye++,re=null,Ve(),Q?.(),Q=null}async function we(A){Te(),c!=="deployment"&&f.clear();const R=ye,O=new Proxy(i,{get(Ee,Pe){const He=Reflect.get(Ee,Pe);if(typeof He!="function")return He;const ct=()=>{if(R!==ye)throw new DOMException("工作区已关闭","AbortError")};return(...mt)=>{ct();const Le=He.apply(Ee,mt);return Le instanceof Promise?Le.then(be=>(ct(),be)):Le}}}),le=Ee=>{R===ye?Q=Ee??null:Ee?.()};Oe(),document.title=`${Ia[c]} ｜ PACOM Station`;try{switch(c){case"home":le(await _d(A,O,g));return;case"analysis":await wc(A,O,g);return;case"alarms":await cc(A,O,g);return;case"scenes":le(await Nd(A,O,g));return;case"settings":await Vd(A,O,g);return;case"deployment":le(await Ld(A,O,g,me().name,Ee=>{R!==ye||D||L||(g=Ee,s?.(Ee),B(),Me())},f));return;case"account":await nc(A,O,g,Ee=>{R===ye&&(g=Ee,s?.(Ee),B(),j())},Ne);return}}catch(Ee){if(R===ye)throw Ee}}async function Ne(){I=!1,S=!1,oe=!1,Ti(),$();try{await i.logout()}finally{window.location.hash="#login",o()}}function B(){const A=e.querySelector('[data-role="nav-list"]');if(!A)return;const R=document.activeElement,O=R instanceof HTMLElement&&A.contains(R)?R.dataset.route:void 0;A.innerHTML=Xe(),O&&A.querySelector(`[data-route="${CSS.escape(O)}"]`)?.focus({preventScroll:!0})}function j(){e.querySelector('[data-role="org-popover"]')?.remove();const A=e.querySelector('[data-role="org-menu-btn"]');if(A&&A.setAttribute("aria-expanded",String(I)),!I)return;const R=document.createElement("div");R.innerHTML=Se().trim();const O=R.firstElementChild;O&&(e.appendChild(O),_())}async function pe(A){if(!i.switchOrganization||h)return;h=!0,d="";const R=Wa();let O=!1;L=!0,f.clear(),s?.(null),M++,Te(),p(),I=!1,oe=!1,Ce=0,z=[],G=[],$e.clear(),ve={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]},Ti();const le=(Pe,He=!1)=>{D||(e.innerHTML=`<main class="pacom-shell" aria-label="切换机构"><p role="status">${Ut(Pe)}</p>${He?'<button class="pacom-btn" data-retry-session>重新读取机构权限</button><button class="pacom-btn" data-exit-session>退出登录</button>':""}</main>`,e.querySelector("[data-retry-session]")?.addEventListener("click",()=>void Ee()),e.querySelector("[data-exit-session]")?.addEventListener("click",()=>void Ne()))},Ee=async()=>{le("正在确认机构和访问范围…");try{const Pe=await i.getSession();if(D)return;if(!Pe){$(),window.location.hash="#login",o();return}if(O&&(Pe.orgId??(i.mode==="demo"?i.getActiveOrganizationId?.():""))!==A)throw new Error("会话尚未确认目标机构，请重新读取。");const[He,ct]=await Promise.all([i.getSpatialTree(),i.listOrganizations?.()]);if(D)return;g=Pe,s?.(Pe),ee=ct??K(He.projects.length),ae=Pe.orgId??i.getActiveOrganizationId?.()??"",sn({level:"all-projects"}),L=!1,h=!1,S=!1,m=!1,c="home",history.replaceState(null,"","#home"),await X(!0),Me()}catch(Pe){le(Pe instanceof Error?Pe.message:"机构权限加载失败。",!0)}};le("正在切换机构…");try{await i.switchOrganization(A),O=!0,D||await Ee()}catch(Pe){if(D)return;typeof Pe=="object"&&Pe!==null&&"status"in Pe&&Pe.status===403?(L=!1,h=!1,I=!0,d=Pe instanceof Error?Pe.message:"无权切换机构",s?.(g),sn(R),await X(!0),Me()):le(Pe instanceof Error?Pe.message:"未能确认机构切换结果。",!0)}}function _(){e.querySelectorAll("[data-pop-org]").forEach(A=>{A.addEventListener("click",()=>{const R=A.dataset.popOrg;if(R){if(R===ae){I=!1,d="",j();return}pe(R)}})}),e.querySelector('[data-pop-act="toggle-new-org"]')?.addEventListener("click",A=>{A.stopPropagation(),d="",m=!m,j(),m&&e.querySelector('[data-create-org-form] input[name="orgName"]')?.focus()}),e.querySelector("[data-create-org-form]")?.addEventListener("submit",async A=>{if(A.preventDefault(),!Y()||!i.createOrganization||h)return;const R=new FormData(A.currentTarget),O=String(R.get("orgName")??"").trim();if(!O)return;h=!0,d="",j();let le;try{le=await i.createOrganization(O)}catch(Ee){h=!1,d=Ee instanceof Error&&Ee.message.trim()?Ee.message.trim():"新建机构失败，请稍后重试。",j();return}h=!1,await pe(le.id)}),e.querySelectorAll('[data-pop-act="go-account"]').forEach(A=>{A.addEventListener("click",()=>{I=!1,m=!1,S=!1,c="account",window.location.hash==="#account"?X(!0):window.location.hash="#account"})}),e.querySelector('[data-pop-act="logout"]')?.addEventListener("click",()=>{Ne()})}async function X(A){if(L||D)return;const R=e.querySelector('[data-role="main-stage"]');if(!A&&R){const le=e.querySelector(".pacom-nav-rail");le&&(le.classList.toggle("is-collapsed",v&&!y.matches),le.classList.toggle("is-mobile-open",S),le.inert=y.matches&&!S);const Ee=e.querySelector('[data-role="mobile-scrim"]');Ee&&Ee.classList.toggle("is-open",S),e.querySelector('[data-role="mobile-menu-btn"]')?.setAttribute("aria-expanded",String(S)),j();return}e.innerHTML=`
      <div class="pacom-app-frame">
        <a class="pacom-skip-to-content" href="#${c}-content" hidden>跳至${c==="deployment"?"部署":Ia[c]}正文</a>
        <header class="pacom-mobile-bar">
          <button type="button" class="pacom-mobile-menu-btn" data-role="mobile-menu-btn" aria-controls="pacom-primary-nav" aria-expanded="${S}" aria-label="打开导航菜单">
            ${_e("menu",20)}
          </button>
          <h1 class="pacom-mobile-title">${Ia[c]}</h1>
          <span class="pacom-badge pacom-badge--neutral">${Ut(g.roleLabel)}</span>
        </header>

        <div class="pacom-mobile-scrim ${S?"is-open":""}" data-role="mobile-scrim"></div>

        <aside id="pacom-primary-nav" class="pacom-nav-rail ${v&&!y.matches?"is-collapsed":""} ${S?"is-mobile-open":""}" aria-label="主导航" ${y.matches&&!S?"inert":""}>
          <div class="pacom-nav-brand">
            <div class="pacom-nav-logo">${Hd}</div>
            <button type="button" class="pacom-collapse-btn" data-role="toggle-sidebar" title="${v?"展开侧栏":"收起侧栏"}" aria-label="${v?"展开侧栏":"收起侧栏"}">
              ${_e("panel-left",16)}
            </button>
          </div>

          <button type="button" class="pacom-search-trigger" data-role="open-cmd" title="全局快速搜索（${w}）" aria-keyshortcuts="Meta+K Control+K" aria-label="打开全局快速搜索">
            ${_e("search",16,"pacom-nav-icon")}
            <span class="pacom-search-trigger-label">搜索</span>
            <kbd class="pacom-kbd">${w}</kbd>
          </button>

          <nav class="pacom-nav-list" data-role="nav-list">
            ${Xe()}
          </nav>

          <div class="pacom-nav-footer">
            <button type="button" class="pacom-org-btn ${c==="account"?"is-active":""}" data-role="org-menu-btn" aria-haspopup="menu" aria-expanded="${I}" aria-label="${Ut(me().name)}，机构与账户" title="${Ut(me().name)} ｜ ${Ut(g.displayName)}">
              ${ke(me())}
              <span class="pacom-org-name">${Ut(me().name)}</span>
              ${_e("chevrons-up-down",14,"pacom-org-arrows")}
            </button>
          </div>
        </aside>

        <div class="pacom-main-stage" data-role="main-stage"></div>
      </div>
    `,e.querySelector('[data-role="toggle-sidebar"]')?.addEventListener("click",()=>{v=!v,I=!1,sa.persistent.setItem(kl,v?"1":"0");const le=e.querySelector(".pacom-nav-rail"),Ee=e.querySelector('[data-role="toggle-sidebar"]');le&&le.classList.toggle("is-collapsed",v),Ee&&(Ee.title=v?"展开侧栏":"收起侧栏",Ee.setAttribute("aria-label",Ee.title),Ee.innerHTML=_e("panel-left",16)),j()}),e.querySelector('[data-role="open-cmd"]')?.addEventListener("click",F),e.querySelector('[data-role="mobile-menu-btn"]')?.addEventListener("click",()=>{S=!S,X(!1)}),e.querySelector('[data-role="mobile-scrim"]')?.addEventListener("click",()=>{S=!1,I=!1,X(!1)}),e.querySelector('[data-role="org-menu-btn"]')?.addEventListener("click",le=>{le.stopPropagation(),I=!I,I||(d=""),j()}),e.querySelector('[data-role="nav-list"]')?.addEventListener("click",le=>{if(le.button!==0||le.ctrlKey||le.metaKey||le.shiftKey||le.altKey)return;const Ee=le.target instanceof Element?le.target.closest("a[data-route]"):null;Ee?.dataset.route===c&&(S&&Ee.hash!==window.location.hash||(le.preventDefault(),S&&(S=!1,X(!1),e.querySelector('[data-role="mobile-menu-btn"]')?.focus())))}),e.querySelector(".pacom-skip-to-content")?.addEventListener("click",le=>{le.preventDefault(),S&&(S=!1,X(!1));const Ee=e.querySelector(".pacom-workspace-content");Ee&&(Ee.scrollTop=0,Ee.focus())}),j(),q();const O=e.querySelector('[data-role="main-stage"]');O&&await we(O)}const Re=A=>{const R=A.target;I&&!R?.closest('[data-role="org-popover"]')&&!R?.closest('[data-role="org-menu-btn"]')&&(I=!1,d="",j())},rt=A=>{if(A.isComposing||A.keyCode===229||L||D)return;const R=(A.metaKey||A.ctrlKey)&&A.key.toLowerCase()==="k";if(document.querySelector("dialog:modal")){R&&A.preventDefault();return}if(R){A.preventDefault(),oe?qe():F();return}A.key==="Escape"&&(oe?(A.preventDefault(),A.stopImmediatePropagation(),qe()):I?(A.preventDefault(),A.stopImmediatePropagation(),I=!1,d="",j(),e.querySelector('[data-role="org-menu-btn"]')?.focus()):S&&(A.preventDefault(),A.stopImmediatePropagation(),S=!1,X(!1),e.querySelector('[data-role="mobile-menu-btn"]')?.focus()))},Qe=()=>{if(L||D)return;p(),c=Us(),I=!1,S=!1,oe=!1,X(!0),Me()},nt=()=>{S=!1,Ve(),X(!1)};function $(){D=!0,f.clear(),M++,Te(),p(),e.removeEventListener("pacom-workspace-header",Ae),document.removeEventListener("click",Re),document.removeEventListener("keydown",rt,!0),y.removeEventListener("change",nt),window.removeEventListener("hashchange",Qe),xn.get(e)===$&&xn.delete(e)}xn.set(e,$),e.addEventListener("pacom-workspace-header",Ae),document.addEventListener("click",Re),document.addEventListener("keydown",rt,!0),y.addEventListener("change",nt),window.addEventListener("hashchange",Qe),await X(!0),Me()}const Pa=["password","sms"];function Vs(e){return/^[^\s@]+@[^\s@]+$/.test(zt(e))}function Hs(e){const t=bs(e);return t==="cn"||t==="phone"}const vo=new WeakMap;function Jd(e){vo.get(e)?.()}function Qd(e,t,a,o){vo.get(e)?.(),e.classList.add("bare-login"),document.title="登录 ｜ PACOM Station";const s=t.authCapabilities,l=s.has("password-phone"),i=s.has("password-username"),p=s.has("password-email"),g=p&&!l&&!i,f=l&&!p&&!i,c=Pr(s),v=c??"登录账号",w=typeof a=="function"?void 0:a.reconnect;let y=!1,S=!1;const I=(o?.prefillAccount??"").trim();let m=g&&!Vs(I)?"":I,d="",h=Hs(I)?I:"",L="",D=!1,K=(o?.notice??"").trim(),Z={},ee="",ae=!1,H="",oe=0,fe=null,Ce=0,ve=null,je=1,Oe="",me="",ke="",P="",M=!1,N=!1,z={},G="",$e=0,Me=null,Xe=0,ne=null,ce=null,Je=null,qe=null,F=!1;const q=ui(e);function Y(R){R.key==="Escape"&&ve&&(R.preventDefault(),X())}function Se(){oe=0,fe!==null&&(window.clearInterval(fe),fe=null)}function Q(){$e=0,Me!==null&&(window.clearInterval(Me),Me=null)}function ye(){ce?.(),ce=null,Je?.(),Je=null}function re(){F=!0,qe?.(),qe=null,ye(),q.destroy(),Se(),Q(),document.removeEventListener("keydown",Y),e.classList.remove("bare-login"),vo.get(e)===re&&vo.delete(e)}document.addEventListener("keydown",Y),vo.set(e,re);function Ve(R=60){Se(),oe=R,fe=window.setInterval(()=>{oe-=1,oe<=0&&Se();const O=e.querySelector('[data-act="send-sms"]');O&&(O.disabled=oe>0,O.textContent=oe>0?`${oe} 秒后重发`:H?"重新获取":"获取验证码")},1e3)}function Ae(R=60){Q(),$e=R,Me=window.setInterval(()=>{$e-=1,$e<=0&&Q();const O=e.querySelector('[data-act="reset-resend"]');O&&(O.disabled=$e>0||N,O.textContent=$e>0?`${$e} 秒后重发`:"重新获取")},1e3)}function Te(R){K=R.trim();const O=e.querySelector('[data-role="login-notice"]');if(!K){O?.remove();return}if(O){const Ee=O.querySelector("span");Ee&&(Ee.textContent=K);return}const le=e.querySelector(".au-h1");le&&le.insertAdjacentHTML("afterend",`<div class="au-notice-soft au-login-notice" data-role="login-notice" role="status">${Wn}<span>${n(K)}</span></div>`)}function we(){const R=e.querySelector("#au-login-ferr");if(R)if(ee){R.hidden=!1;const O=R.querySelector('[data-role="ferr-text"]');O&&(O.textContent=ee)}else R.hidden=!0}function Ne(R){const O=e.querySelector(`.au-field[data-f="${R}"]`),le=e.querySelector(`#au-${R}`),Ee=e.querySelector(`#au-${R}-err`),Pe=Z[R]??"";O?.classList.toggle("bad",!!Pe),le?.setAttribute("aria-invalid",Pe?"true":"false"),Ee&&(Ee.textContent=Pe)}function B(R,O){const le=R.querySelector(`.au-field[data-f="${O}"]`),Ee=R.querySelector(`#au-${O}`),Pe=R.querySelector(`#au-${O}-err`),He=z[O]??"";le?.classList.toggle("bad",!!He),Ee?.setAttribute("aria-invalid",He?"true":"false"),Pe&&(Pe.textContent=He)}function j(R){const O=R.querySelector("#au-rs-ferr");if(O)if(G){O.hidden=!1;const le=O.querySelector('[data-role="rs-ferr-text"]');le&&(le.textContent=G)}else O.hidden=!0}function pe(){const R=e.querySelector('form[data-form="login"] fieldset'),O=e.querySelector('form[data-form="login"] button[type="submit"]');R&&(R.disabled=ae),O&&(O.disabled=ae,O.innerHTML=ae?'<span class="au-spinner" aria-hidden="true"></span><span>正在登录…</span>':"<span>登录</span>")}function _(R,O){q.close(),ne=O??(document.activeElement instanceof HTMLElement?document.activeElement:null),ve=R,Qe(),R==="reset"?e.querySelector(je===1?"#au-rs_id":"#au-rs_code")?.focus():e.querySelector('[data-role="modal-host"] .au-account-dlg')?.focus()}function X(R=!0){if(!ve)return;q.close(),ve=null,Xe+=1,N=!1,Q(),ye(),Qe();const O=ne;ne=null,R&&O&&document.contains(O)&&O.focus({preventScroll:!0})}function Re(R){const O=R?"au-account-scrim is-no-anim":"au-account-scrim";if(je===1){const Ee=Oe.trim().length>0&&!N;return`
        <div class="${O}" data-role="modal-scrim">
          <section class="au-account-dlg au-reset-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
            <div class="dh">
              <h2 id="au-dlg-title">重置密码</h2>
              <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Eo}</button>
            </div>
            <div class="db">
              <p class="au-dlead">${s.has("password-reset")?"输入注册时使用的电子邮箱或手机号码，验证后即可设置新密码。":is["password-reset"]}</p>
              <form id="au-reset-form" novalidate>
                <fieldset ${N?"disabled":""}>
                  <div class="au-field ${z.rs_id?"bad":""}" data-f="rs_id">
                    <div class="au-lab"><label for="au-rs_id">电子邮箱或手机号码</label></div>
                    <div class="au-ctl">
                      <input id="au-rs_id" name="rs_id" class="au-in" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(Oe)}" aria-invalid="${z.rs_id?"true":"false"}" />
                    </div>
                    <p class="au-err" id="au-rs_id-err" aria-live="polite">${n(z.rs_id??"")}</p>
                  </div>
                  <div class="au-ferr" id="au-rs-ferr" role="alert" ${G?"":"hidden"}>
                    ${Qa}
                    <span data-role="rs-ferr-text">${n(G)}</span>
                  </div>
                </fieldset>
              </form>
            </div>
            <div class="df">
              <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">取消</button>
              <button type="submit" form="au-reset-form" class="au-dlg-btn au-dlg-btn--primary" data-role="reset-submit" ${Ee?"":"disabled"}>
                ${N?'<span class="au-spinner" aria-hidden="true"></span><span>发送中…</span>':"<span>发送验证码</span>"}
              </button>
            </div>
          </section>
        </div>
      `}return`
      <div class="${O}" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">重置密码</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Eo}</button>
          </div>
          <div class="db">
            <div class="au-notice-soft au-reset-step-notice" role="status" aria-live="polite">
              <span class="au-notice-main">${Wn}<span>如该账户已注册，验证码已发送至 ${n(me)}</span></span>
              <button type="button" class="au-notice-action" data-act="reset-back-step1" ${N?"disabled":""}>更换账户</button>
            </div>
            <form id="au-reset-confirm-form" novalidate>
              <fieldset ${N?"disabled":""}>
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
                    <input id="au-rs_code" name="rs_code" class="au-in has-code-btn" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(ke)}" aria-invalid="${z.rs_code?"true":"false"}" />
                    <button type="button" class="au-suffix au-getcode" data-act="reset-resend" ${$e>0||N?"disabled":""}>
                      ${$e>0?`${$e} 秒后重发`:"重新获取"}
                    </button>
                  </div>
                  <p class="au-err" id="au-rs_code-err" aria-live="polite">${n(z.rs_code??"")}</p>
                </div>

                <div class="au-field ${z.rs_pwd?"bad":""}" data-f="rs_pwd">
                  <div class="au-lab">
                    <span class="au-lab-group">
                      <label for="au-rs_pwd">设置新密码</label>
                      ${Vn("au-rs-pwd-info","设置新密码说明",ei)}
                    </span>
                  </div>
                  <div class="au-ctl">
                    <input id="au-rs_pwd" name="rs_pwd" class="au-in has-suffix" type="${M?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(P)}" aria-invalid="${z.rs_pwd?"true":"false"}" />
                    <button type="button" class="au-suffix au-eye" data-act="reset-toggle-eye" aria-controls="au-rs_pwd" aria-label="${M?"隐藏密码":"显示密码"}">
                      ${M?an:tn}
                    </button>
                  </div>
                  <p class="au-err" id="au-rs_pwd-err" aria-live="polite">${n(z.rs_pwd??"")}</p>
                </div>

                <div class="au-ferr" id="au-rs-ferr" role="alert" ${G?"":"hidden"}>
                  ${Qa}
                  <span data-role="rs-ferr-text">${n(G)}</span>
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
    `}function rt(R){return ve?ve==="reset"?Re(R):ve==="contact"?Zl():"":""}function Qe(){const R=e.querySelector('[data-role="modal-host"]');if(!R)return;const O=R.childElementCount>0;if(ye(),q.close(),R.innerHTML=rt(O),!ve)return;ce=Xl(R.querySelector(".au-account-dlg")),Je=Yl(R),R.querySelectorAll('[data-act="close-modal"]').forEach(ct=>{ct.addEventListener("click",()=>X())}),R.querySelector('[data-role="modal-scrim"]')?.addEventListener("click",ct=>{ct.target===ct.currentTarget&&X()});const le=R.querySelector("#au-rs_id"),Ee=R.querySelector('[data-role="reset-submit"]');le?.addEventListener("input",()=>{Oe=le.value,Ee&&(Ee.disabled=Oe.trim().length===0||N),(z.rs_id||G)&&(delete z.rs_id,G="",B(R,"rs_id"),j(R))}),R.querySelector("#au-reset-form")?.addEventListener("submit",async ct=>{if(ct.preventDefault(),N)return;z={},G="";const mt=zt(le?.value??Oe);Oe=mt;const Le=es(mt);if(Le){z.rs_id=Le,B(R,"rs_id"),le?.focus({preventScroll:!0});return}const be=++Xe;N=!0,Qe();try{const Ue=await t.sendVerificationCode({target:mt,purpose:"reset"});if(F||ve!=="reset"||be!==Xe)return;N=!1,me=Ue.maskedTarget||en(mt),ke="",P="",z={},G="",je=2,Ae(Ue.cooldownSeconds||60),Qe(),e.querySelector("#au-rs_code")?.focus({preventScroll:!0})}catch(Ue){if(F||ve!=="reset"||be!==Xe)return;N=!1,G=Ue instanceof Error?Ue.message:"暂时无法发送验证码，请稍后再试。",Qe(),e.querySelector("#au-rs_id")?.focus({preventScroll:!0})}}),R.querySelector('[data-act="reset-back-step1"]')?.addEventListener("click",()=>{N||(Xe+=1,Q(),je=1,ke="",P="",z={},G="",Qe(),e.querySelector("#au-rs_id")?.focus({preventScroll:!0}))});const Pe=R.querySelector("#au-rs_code"),He=R.querySelector("#au-rs_pwd");Pe?.addEventListener("input",()=>{ke=Pe.value.replace(/\D/g,"").slice(0,6),Pe.value=ke,(z.rs_code||G)&&(delete z.rs_code,G="",B(R,"rs_code"),j(R))}),He?.addEventListener("input",()=>{P=He.value,(z.rs_pwd||G)&&(delete z.rs_pwd,G="",B(R,"rs_pwd"),j(R))}),R.querySelector('[data-act="reset-toggle-eye"]')?.addEventListener("click",ct=>{M=!M;const mt=ct.currentTarget;if(He){const Le=He.selectionStart,be=He.selectionEnd;He.type=M?"text":"password",He.focus({preventScroll:!0}),Le!==null&&be!==null&&He.setSelectionRange(Le,be)}mt.setAttribute("aria-label",M?"隐藏密码":"显示密码"),mt.innerHTML=M?an:tn}),R.querySelector('[data-act="reset-resend"]')?.addEventListener("click",async()=>{if($e>0||N)return;const ct=zt(Oe),mt=++Xe,Le=R.querySelector('[data-act="reset-resend"]');Le&&(Le.disabled=!0,Le.textContent="发送中…"),G="",j(R);try{const be=await t.sendVerificationCode({target:ct,purpose:"reset"});if(F||ve!=="reset"||je!==2||mt!==Xe)return;me=be.maskedTarget||en(ct),Ae(be.cooldownSeconds||60),Le&&(Le.disabled=!0,Le.textContent=`${$e} 秒后重发`),Pe?.focus({preventScroll:!0})}catch(be){if(F||ve!=="reset"||je!==2||mt!==Xe)return;Le&&(Le.disabled=!1,Le.textContent="重新获取"),G=be instanceof Error?be.message:"暂时无法发送验证码，请稍后再试。",j(R)}}),R.querySelector("#au-reset-confirm-form")?.addEventListener("submit",async ct=>{if(ct.preventDefault(),N)return;z={},G="",/^\d{6}$/.test(ke.trim())||(z.rs_code="请输入 6 位验证码");const mt=ti(P);if(mt&&(z.rs_pwd=mt),B(R,"rs_code"),B(R,"rs_pwd"),j(R),Object.keys(z).length>0){const be=Object.keys(z)[0];R.querySelector(`#au-${be}`)?.focus({preventScroll:!0});return}const Le=zt(Oe);N=!0,Qe();try{if(await t.confirmPasswordReset({account:Le,verificationCode:ke.trim(),newPassword:P}),F)return;X(!1),m=g&&!Vs(Le)?"":Le,d="",Hs(Le)&&(h=Le),ee="",Z={},y?$("password",!1):(nt(),we()),Te("密码已重置，请使用新密码登录"),e.querySelector(m?"#au-pwd":"#au-id")?.focus({preventScroll:!0})}catch(be){if(F||ve!=="reset")return;N=!1,G=be instanceof Error?be.message:"验证码不正确或已过期，请检查后重试。",Qe(),e.querySelector("#au-rs_code")?.focus({preventScroll:!0})}})}function nt(){q.close();const R=`
      <span data-role="login-novcode-wrap" ${H?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-login-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-login-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-login-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `,O=y?`
        <div class="au-field ${Z.sphone?"bad":""}" data-f="sphone">
          <div class="au-lab"><label for="au-sphone">手机号码</label></div>
          <div class="au-ctl">
            <input id="au-sphone" name="sphone" class="au-in has-code-btn" type="tel" inputmode="tel" autocomplete="tel" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(h)}" aria-invalid="${Z.sphone?"true":"false"}" />
            <button type="button" class="au-suffix au-getcode" data-act="send-sms" ${oe>0?"disabled":""}>
              ${oe>0?`${oe} 秒后重发`:H?"重新获取":"获取验证码"}
            </button>
          </div>
          <p class="au-err" id="au-sphone-err" aria-live="polite">${n(Z.sphone??"")}</p>
          <p class="au-hint" id="au-sphone-hint" role="status" aria-live="polite">${!s.has("sms-login")&&!w?is["sms-login"]:H?`验证码已发送至 ${n(H)}`:""}</p>
        </div>
      `:`
        <div class="au-field ${Z.id?"bad":""}" data-f="id">
          <div class="au-lab"><label for="au-id">${v}</label></div>
          <div class="au-ctl">
            <input id="au-id" name="id" class="au-in" type="${g?"email":f?"tel":"text"}" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(m)}" aria-invalid="${Z.id?"true":"false"}" />
          </div>
          ${c?"":`<p class="au-hint" role="status">${Rr}</p>`}
          <p class="au-err" id="au-id-err" aria-live="polite">${n(Z.id??"")}</p>
        </div>
      `,le=y?`
        <div class="au-field ${Z.scode?"bad":""}" data-f="scode">
          <div class="au-lab">
            <label for="au-scode">短信验证码</label>
            ${R}
          </div>
          <div class="au-ctl">
            <input id="au-scode" name="scode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(L)}" aria-invalid="${Z.scode?"true":"false"}" />
          </div>
          <p class="au-err" id="au-scode-err" aria-live="polite">${n(Z.scode??"")}</p>
        </div>
      `:`
        <div class="au-field ${Z.pwd?"bad":""}" data-f="pwd">
          <div class="au-lab">
            <label for="au-pwd">密码</label>
            <button type="button" class="au-textbtn au-login-forgot" data-act="open-reset"><span>忘记密码？</span></button>
          </div>
          <div class="au-ctl">
            <input id="au-pwd" name="pwd" class="au-in has-suffix" type="${S?"text":"password"}" autocomplete="current-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(d)}" aria-invalid="${Z.pwd?"true":"false"}" />
            <button type="button" class="au-suffix au-eye" data-act="toggle-eye" aria-controls="au-pwd" aria-label="${S?"隐藏密码":"显示密码"}">
              ${S?an:tn}
            </button>
          </div>
          <p class="au-err" id="au-pwd-err" aria-live="polite">${n(Z.pwd??"")}</p>
        </div>
      `,Ee=e.querySelector('[data-role="fields-host"]');if(Ee){if(Ee.setAttribute("aria-labelledby",y?"au-tab-sms":"au-tab-password"),Ee.innerHTML=`${O}${le}`,w){Ee.querySelectorAll("input").forEach(Pe=>{Pe.readOnly=!0}),Ee.querySelectorAll("button").forEach(Pe=>{Pe.disabled=!0});return}A(Ee)}}function $(R,O=!1){const le=R==="sms";y===le||ae||(le&&!h.trim()&&Hs(m)?h=m.trim():!le&&l&&!m.trim()&&h.trim()&&(m=h.trim()),y=le,Z={},ee="",e.querySelectorAll('[data-act="switch-mode"]').forEach(Ee=>{const Pe=Ee.dataset.mode===R;Ee.setAttribute("aria-selected",String(Pe)),Ee.tabIndex=Pe?0:-1,Pe&&O&&Ee.focus({preventScroll:!0})}),Xn(e),nt(),we(),O||(y?H?e.querySelector("#au-scode")?.focus({preventScroll:!0}):h.trim()?e.querySelector('[data-act="send-sms"]')?.focus({preventScroll:!0}):e.querySelector("#au-sphone")?.focus({preventScroll:!0}):e.querySelector(m.trim()?"#au-pwd":"#au-id")?.focus({preventScroll:!0})))}function A(R){const O=R.querySelector("#au-id"),le=R.querySelector("#au-pwd"),Ee=R.querySelector("#au-sphone"),Pe=R.querySelector("#au-scode");O?.addEventListener("input",()=>{m=O.value,(Z.id||ee)&&(delete Z.id,ee="",Ne("id"),we())}),le?.addEventListener("input",()=>{d=le.value,(Z.pwd||ee)&&(delete Z.pwd,ee="",Ne("pwd"),we())}),Ee?.addEventListener("input",()=>{if(h=Ee.value,Ce+=1,H||oe>0){H="",Se();const He=R.querySelector("#au-sphone-hint");He&&(He.textContent="");const ct=R.querySelector('[data-role="login-novcode-wrap"]');ct&&(ct.hidden=!0),q.close();const mt=R.querySelector('[data-act="send-sms"]');mt&&(mt.disabled=!1,mt.textContent="获取验证码")}(Z.sphone||ee)&&(delete Z.sphone,ee="",Ne("sphone"),we())}),Pe?.addEventListener("input",()=>{L=Pe.value.replace(/\D/g,"").slice(0,6),Pe.value=L,(Z.scode||ee)&&(delete Z.scode,ee="",Ne("scode"),we())}),R.querySelector('[data-act="toggle-eye"]')?.addEventListener("click",He=>{S=!S;const ct=He.currentTarget,mt=R.querySelector("#au-pwd");if(mt){const Le=mt.selectionStart,be=mt.selectionEnd;mt.type=S?"text":"password",mt.focus({preventScroll:!0}),Le!==null&&be!==null&&mt.setSelectionRange(Le,be)}ct.setAttribute("aria-label",S?"隐藏密码":"显示密码"),ct.innerHTML=S?an:tn}),R.querySelector('[data-act="send-sms"]')?.addEventListener("click",async()=>{const He=Na(h);if(He){Z={...Z,sphone:He},Ne("sphone"),R.querySelector("#au-sphone")?.focus({preventScroll:!0});return}delete Z.sphone,Ne("sphone");const ct=zt(h),mt=++Ce,Le=R.querySelector('[data-act="send-sms"]');Le&&(Le.disabled=!0,Le.textContent="发送中…");try{const be=await t.sendVerificationCode({target:ct,purpose:"login"});if(F||mt!==Ce||zt(h)!==ct)return;H=be.maskedTarget||en(ct);const Ue=R.querySelector("#au-sphone-hint");Ue&&(Ue.textContent=`验证码已发送至 ${H}`);const ft=R.querySelector('[data-role="login-novcode-wrap"]');ft&&(ft.hidden=!1),Ve(be.cooldownSeconds||60),Le&&(Le.disabled=!0,Le.textContent=`${oe} 秒后重发`),R.querySelector("#au-scode")?.focus({preventScroll:!0})}catch(be){if(F||mt!==Ce||zt(h)!==ct)return;Le&&(Le.disabled=!1,Le.textContent=H?"重新获取":"获取验证码"),ee=be instanceof Error?be.message:"暂时无法发送验证码，请稍后再试。",we()}}),R.querySelector('[data-act="open-reset"]')?.addEventListener("click",He=>{je=1,Oe=(y?h:m).trim(),me="",ke="",P="",M=!1,N=!1,z={},G="",Q(),_("reset",He.currentTarget)})}e.innerHTML=`
    <div class="au au-split">
      <section class="au-left">
        <div class="au-center">
          <main class="au-group">
            <div class="au-logo">${Nl}</div>
            <h1 class="au-h1">登录</h1>
            ${w?`<div class="au-notice-soft au-reset-step-notice" data-role="auth-unavailable">
              <span class="au-notice-main" role="status">${Wn}<span>认证服务暂不可用，请重新连接后登录。</span></span>
              <button type="button" class="au-notice-action" data-act="reconnect-auth">重新连接</button>
            </div>`:""}
            ${K?`<div class="au-notice-soft au-login-notice" data-role="login-notice" role="status">${Wn}<span>${n(K)}</span></div>`:""}
            <div class="au-mode-seg" role="tablist" aria-label="登录方式" data-role="mode-seg">
              <button type="button" role="tab" aria-selected="true" tabindex="0" class="au-mode-tab" data-act="switch-mode" data-mode="password" id="au-tab-password" aria-controls="au-login-panel">密码登录</button>
              <button type="button" role="tab" aria-selected="false" tabindex="-1" class="au-mode-tab" data-act="switch-mode" data-mode="sms" id="au-tab-sms" aria-controls="au-login-panel">短信登录</button>
            </div>
            <form data-form="login" novalidate>
              <fieldset>
                <div data-role="fields-host" role="tabpanel" id="au-login-panel" aria-labelledby="au-tab-password"></div>
                <div class="au-ferr" id="au-login-ferr" role="alert" hidden>
                  ${Qa}
                  <span data-role="ferr-text"></span>
                </div>
                <label class="au-check au-keep-login" data-f="keep">
                  <input type="checkbox" name="keep" ${w?"disabled":""} />
                  <span>30 天内保持登录</span>
                </label>
                <button type="submit" class="au-primary" ${w?"disabled":""}>
                  <span>登录</span>
                </button>
              </fieldset>
            </form>
            <div class="au-login-actions">
              <div class="au-login-divider" aria-hidden="true"></div>
              <p class="au-noacct">
                没有账户？<button type="button" class="au-inline" data-act="open-register" ${w?"disabled":""}>注册</button>
              </p>
            </div>
          </main>
        </div>
        ${Wl()}
      </section>
      <aside class="au-art" aria-hidden="true">
        <div class="au-art-frame">
          <img src="./media/auth-hero.webp" alt="" />
        </div>
      </aside>
    </div>
    <div data-role="modal-host"></div>
  `,w&&e.querySelector('[data-act="reconnect-auth"]')?.addEventListener("click",w,{once:!0}),e.querySelector('input[name="keep"]')?.addEventListener("change",R=>{D=R.currentTarget.checked}),e.querySelector('form[data-form="login"]')?.addEventListener("submit",async R=>{if(R.preventDefault(),!(ae||typeof a!="function")){if(Z={},ee="",y){const O=Na(h);O&&(Z.sphone=O),/^\d{6}$/.test(L.trim())||(Z.scode="请输入 6 位验证码"),Ne("sphone"),Ne("scode")}else{if(!m.trim())Z.id="请输入"+v;else if(g&&!Vs(m))Z.id="请输入有效的电子邮箱";else if(f){const O=Na(m);O&&(Z.id=O)}d||(Z.pwd="请输入密码"),Ne("id"),Ne("pwd")}if(we(),Object.keys(Z).length>0){const O=Object.keys(Z)[0];e.querySelector(`#au-${O}`)?.focus({preventScroll:!0});return}ae=!0,pe();try{const O=await t.login({method:y?"sms":"password",account:zt(y?h:m),...y?{smsCode:L.trim()}:{password:d},rememberMe:D});if(F)return;re(),a(O)}catch(O){if(F)return;ae=!1,ee=O instanceof Error?O.message:y?"验证码不正确或已过期":"账户或密码不正确",pe(),we()}}}),e.querySelector('[data-act="open-register"]')?.addEventListener("click",()=>{w||(o?.onOpenRegister?(re(),o.onOpenRegister()):window.location.hash="#register")}),e.querySelectorAll('[data-act="switch-mode"]').forEach(R=>{R.addEventListener("click",()=>{const O=R.dataset.mode;O&&$(O,!1)}),R.addEventListener("keydown",O=>{const le=y?"sms":"password",Ee=Pa.indexOf(le);O.key==="ArrowRight"?(O.preventDefault(),$(Pa[(Ee+1)%Pa.length],!0)):O.key==="ArrowLeft"?(O.preventDefault(),$(Pa[(Ee-1+Pa.length)%Pa.length],!0)):O.key==="Home"?(O.preventDefault(),$(Pa[0],!0)):O.key==="End"&&(O.preventDefault(),$(Pa[Pa.length-1],!0))})}),e.querySelector('[data-act="open-contact"]')?.addEventListener("click",R=>{_("contact",R.currentTarget)}),nt(),Xn(e),qe=Kl(e),m.trim()&&e.querySelector("#au-pwd")?.focus({preventScroll:!0})}const Ws="请阅读并同意《隐私保护声明》和《使用条款》。",Ba=["join","apply"],wn=1e3,Nn=50,Jo=60,Il=110,go=new WeakMap;function Wd(e,t){if(!e||e.kind!=="member"&&e.kind!=="owner"||e.token!==void 0&&e.token!==t)return!1;const a=s=>typeof s=="string"&&s.trim().length>0,o=s=>s==="email"||s==="phone";if([e.organizationName,e.inviterName,e.roleLabel,e.prefillName,e.verifiedSecondaryMasked].some(s=>s!=null&&typeof s!="string"))return!1;switch(e.status){case"expired":case"revoked":return!0;case"accepted":return a(e.organizationName);case"pending":return e.token===t&&a(e.organizationName)&&a(e.expiresAt)&&o(e.targetChannel)&&a(e.targetValue)&&(e.role===void 0||Object.hasOwn(mo,e.role))&&(e.accountExists===void 0||typeof e.accountExists=="boolean")&&(e.requiredSecondaryChannel==null||o(e.requiredSecondaryChannel));default:return!1}}function ep(e){go.get(e)?.()}function tp(e,t,a){go.get(e)?.(),e.classList.add("bare-login");let o=!1,s=a.initialMode??"join",l=null,i=null,p=null,g=null,f=null,c=a.initialJoinReceipt??null,v=a.initialApplyReceipt??null,w="",y=!1,S=null;const I=(a.inviteToken??"").trim(),m=!!(a.isInviteRoute||I),d=a.currentSession??null;let h=!1,L=null,D=null,K="",Z="",ee="",ae="",H=0,oe=null,fe=0,Ce="",ve=!1,je=!1,Oe=Hi(a.prefillCode??""),me="",ke=!1,P=0,M="",N="",z="",G="",$e="",Me=!1,Xe=!1,ne="",ce=0,Je=null,qe=0,F="",q="",Y="",Se="",Q="",ye="",re="",Ve="",Ae="",Te=!1,we="",Ne=0,B=null,j=0,pe=null,_={},X="",Re=!1;const rt=ui(e);function Qe(b){b.key==="Escape"&&l&&(b.preventDefault(),Le())}function nt(){ce=0,Je!==null&&(window.clearInterval(Je),Je=null)}function $(){Ne=0,B!==null&&(window.clearInterval(B),B=null)}function A(){H=0,oe!==null&&(window.clearInterval(oe),oe=null)}function R(){g?.(),g=null,f?.(),f=null}function O(){o=!0,S?.(),S=null,R(),rt.destroy(),nt(),$(),A(),pe!==null&&(window.clearTimeout(pe),pe=null),document.removeEventListener("keydown",Qe),e.classList.remove("bare-login"),go.get(e)===O&&go.delete(e)}document.addEventListener("keydown",Qe),go.set(e,O);function le(b){nt(),ce=b,Je=window.setInterval(()=>{ce-=1,ce<=0&&nt();const k=e.querySelector('[data-act="jn-send-code"]');k&&(k.disabled=ce>0,k.textContent=ce>0?`${ce} 秒后重发`:ne?"重新获取":"获取验证码")},1e3)}function Ee(b){$(),Ne=b,B=window.setInterval(()=>{Ne-=1,Ne<=0&&$();const k=e.querySelector('[data-act="ap-send-code"]');k&&(k.disabled=Ne>0,k.textContent=Ne>0?`${Ne} 秒后重发`:we?"重新获取":"获取验证码")},1e3)}function Pe(){const b=e.querySelector("#au-reg-ferr");if(b)if(X){b.hidden=!1;const k=b.querySelector('[data-role="ferr-text"]');k&&(k.textContent=X)}else b.hidden=!0}function He(b){const k=e.querySelector(`.au-field[data-f="${b}"]`),U=e.querySelector(`#au-${b}`),de=e.querySelector(`#au-${b}-err`),ue=_[b]??"";k?.classList.toggle("bad",!!ue),U?.setAttribute("aria-invalid",ue?"true":"false"),de&&(de.textContent=ue)}function ct(b,k){const U=e.querySelector("form[data-reg-form] fieldset"),de=e.querySelector('form[data-reg-form] button[type="submit"]');U&&(U.disabled=Re),de&&(de.disabled=Re,de.innerHTML=Re?`<span class="au-spinner" aria-hidden="true"></span><span>${n(b)}</span>`:`<span>${n(k)}</span>`)}function mt(b,k){rt.close(),i=k??(document.activeElement instanceof HTMLElement?document.activeElement:null),l=b,ft(),e.querySelector('[data-role="modal-host"] .au-account-dlg')?.focus()}function Le(){if(!l)return;l=null,p=null,R(),ft();const b=i;i=null,b&&document.contains(b)&&b.focus({preventScroll:!0})}function be(){return`
      <div class="au-account-scrim" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="alertdialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">请阅读并同意</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Eo}</button>
          </div>
          <div class="db">
            <p class="au-dlead" style="margin-bottom:0;">
              发送验证码前，请先阅读并同意 PACOM
              ${Zi()}。
            </p>
          </div>
          <div class="df">
            <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">取消</button>
            <button type="button" class="au-dlg-btn au-dlg-btn--primary" data-act="consent-confirm">同意并发送</button>
          </div>
        </section>
      </div>
    `}function Ue(){return`
      <div class="au-account-scrim" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="alertdialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">撤回加入申请</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Eo}</button>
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
    `}function ft(){const b=e.querySelector('[data-role="modal-host"]');if(b){if(R(),!l){b.innerHTML="";return}b.innerHTML=l==="contact"?Zl():l==="withdraw_confirm"?Ue():be(),g=Xl(b.querySelector(".au-account-dlg")),f=Yl(b),b.querySelectorAll('[data-act="close-modal"]').forEach(k=>{k.addEventListener("click",()=>Le())}),b.querySelector('[data-role="modal-scrim"]')?.addEventListener("click",k=>{k.target===k.currentTarget&&Le()}),b.querySelector('[data-act="consent-confirm"]')?.addEventListener("click",()=>{const k=p;p=null,l=null,R(),ft(),k?.()}),b.querySelector('[data-act="withdraw-confirm"]')?.addEventListener("click",async()=>{if(!(!c||!t.withdrawJoinApplication||y)){l=null,R(),ft(),y=!0,X="",ie();try{if(await t.withdrawJoinApplication(c.requestId,c.withdrawToken),o)return;y=!1,c=null,G="",ne="",qe+=1,nt(),w="申请已撤回，修改信息并重新验证后即可再次提交。",ie()}catch(k){if(o)return;y=!1,X=k instanceof Error?k.message:"暂时无法撤回申请，请稍后再试。",ie()}}})}}function wt(b,k,U,de){return`
      <div class="au-field au-consent-field ${_[de]?"bad":""}" data-f="${de}">
        <div class="au-check au-consent-row">
          <input id="${b}" type="checkbox" name="${k}" aria-labelledby="${b}-text" aria-describedby="au-${de}-err" ${U?"checked":""} aria-invalid="${_[de]?"true":"false"}" />
          <span class="au-consent-text" id="${b}-text">
            <label class="au-consent-label" for="${b}">我已阅读并同意 PACOM </label>${Zi()}
          </span>
        </div>
        <p class="au-err" id="au-${de}-err" aria-live="polite">${n(_[de]??"")}</p>
      </div>
    `}async function ea(b){const k=b.replace(/\D/g,"");if(k.length!==9){me="",ke=!1,Nt();return}const U=++P;ke=!0,me="",Nt();try{const de=await t.resolveInviteCode(k);if(o||U!==P)return;ke=!1,de.valid&&de.organizationName?(me=de.organizationName,delete _.jn_code):(me="",_.jn_code=de.message??"邀请码不正确或已失效，请向机构管理员确认。"),He("jn_code"),Nt()}catch(de){if(o||U!==P)return;ke=!1,me="",_.jn_code=de instanceof Error?de.message:"暂时无法核验邀请码，请稍后再试。",He("jn_code"),Nt()}}function Nt(){const b=e.querySelector('[data-role="jn-code-match"]'),k=e.querySelector('[data-role="jn-nocode-wrap"]');b&&(me?(b.hidden=!1,b.innerHTML=`${Oi}<span>目标机构：${n(me)}</span>`):(b.hidden=!0,b.innerHTML="")),k&&(k.hidden=!!me)}function Yt(){const b=`
      <span data-role="jn-nocode-wrap" ${me?"hidden":""}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-jn-nocode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-jn-nocode-pop"><span>没有邀请码？</span></button>
        <span id="au-jn-nocode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="没有邀请码说明" hidden>
          <span class="ws-info-text">请向所在机构的管理员获取 9 位邀请码；如需为新企业开通，请切换上方「申请开通机构」。</span>
        </span>
      </span>
    `,k=`
      <span data-role="jn-novcode-wrap" ${ne?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-jn-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-jn-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-jn-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认邮箱或手机号码无误，检查垃圾邮件或短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `;return`
      <p class="au-lead">填写机构 9 位邀请码，管理员批准后即可访问。</p>
      ${w?`<div class="au-notice-soft au-form-notice" data-role="jn-form-notice" role="status">${Wn}<span>${n(w)}</span></div>`:""}
      <form class="au-reg-form" data-reg-form="join" novalidate>
        <fieldset ${Re?"disabled":""}>
          <div class="au-field ${_.jn_code?"bad":""}" data-f="jn_code">
            <div class="au-lab">
              <label for="au-jn_code">机构邀请码</label>
              ${b}
            </div>
            <div class="au-ctl">
              <input id="au-jn_code" name="jn_code" class="au-in" type="text" inputmode="numeric" autocomplete="off" maxlength="11" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(Oe)}" aria-invalid="${_.jn_code?"true":"false"}" />
            </div>
            <div class="au-code-match" data-role="jn-code-match" role="status" aria-live="polite" ${me?"":"hidden"}>
              ${me?`${Oi}<span>目标机构：${n(me)}</span>`:""}
            </div>
            <p class="au-err" id="au-jn_code-err" aria-live="polite">${n(_.jn_code??"")}</p>
          </div>

          <div class="au-field ${_.jn_name?"bad":""}" data-f="jn_name">
            <div class="au-lab"><label for="au-jn_name">姓名</label></div>
            <div class="au-ctl">
              <input id="au-jn_name" name="jn_name" class="au-in" type="text" autocomplete="name" value="${n(M)}" aria-invalid="${_.jn_name?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_name-err" aria-live="polite">${n(_.jn_name??"")}</p>
          </div>

          <div class="au-field ${_.jn_dept?"bad":""}" data-f="jn_dept">
            <div class="au-lab"><label for="au-jn_dept">部门 / 职务<span class="fld-opt">选填</span></label></div>
            <div class="au-ctl">
              <input id="au-jn_dept" name="jn_dept" class="au-in" type="text" autocomplete="organization-title" value="${n(N)}" aria-invalid="${_.jn_dept?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_dept-err" aria-live="polite">${n(_.jn_dept??"")}</p>
          </div>

          <div class="au-field ${_.jn_account?"bad":""}" data-f="jn_account">
            <div class="au-lab"><label for="au-jn_account">电子邮箱或手机号码</label></div>
            <div class="au-ctl">
              <input id="au-jn_account" name="jn_account" class="au-in has-code-btn" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(z)}" aria-invalid="${_.jn_account?"true":"false"}" />
              <button type="button" class="au-suffix au-getcode" data-act="jn-send-code" ${ce>0?"disabled":""}>
                ${ce>0?`${ce} 秒后重发`:ne?"重新获取":"获取验证码"}
              </button>
            </div>
            <p class="au-err" id="au-jn_account-err" aria-live="polite">${n(_.jn_account??"")}</p>
            <p class="au-hint" id="au-jn_account-hint" role="status" aria-live="polite">${ne?`验证码已发送至 ${n(ne)}`:""}</p>
          </div>

          <div class="au-field ${_.jn_vcode?"bad":""}" data-f="jn_vcode">
            <div class="au-lab">
              <label for="au-jn_vcode">验证码</label>
              ${k}
            </div>
            <div class="au-ctl">
              <input id="au-jn_vcode" name="jn_vcode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(G)}" aria-invalid="${_.jn_vcode?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_vcode-err" aria-live="polite">${n(_.jn_vcode??"")}</p>
          </div>

          <div class="au-field ${_.jn_pwd?"bad":""}" data-f="jn_pwd">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-jn_pwd">设置密码</label>
                ${Vn("au-jn-pwd-info","设置密码说明",ei)}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-jn_pwd" name="jn_pwd" class="au-in has-suffix" type="${Me?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n($e)}" aria-invalid="${_.jn_pwd?"true":"false"}" />
              <button type="button" class="au-suffix au-eye" data-act="jn-toggle-eye" aria-controls="au-jn_pwd" aria-label="${Me?"隐藏密码":"显示密码"}">
                ${Me?an:tn}
              </button>
            </div>
            <p class="au-err" id="au-jn_pwd-err" aria-live="polite">${n(_.jn_pwd??"")}</p>
          </div>

          ${wt("au-jn_consent","jn_consent",Xe,"jn_consent")}

          <div class="au-ferr" id="au-reg-ferr" role="alert" ${X?"":"hidden"}>
            ${Qa}
            <span data-role="ferr-text">${n(X)}</span>
          </div>

          <button type="submit" class="au-primary" ${Re?"disabled":""}>
            ${Re?'<span class="au-spinner" aria-hidden="true"></span><span>正在提交…</span>':"<span>注册并申请加入</span>"}
          </button>
        </fieldset>
      </form>
    `}function Ft(){const b=Vi(q),k=qa(Ae),U=k>=wn*.8?`${k} / ${wn}`:"",de=`
      <span data-role="ap-novcode-wrap" ${we?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-ap-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-ap-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-ap-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `;return`
      <p class="au-lead">提交企业信息，经 PACOM 审核通过后开通机构。</p>
      <form class="au-reg-form" data-reg-form="apply" novalidate>
        <fieldset ${Re?"disabled":""}>
          <div class="au-field ${_.ap_org?"bad":""}" data-f="ap_org">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-ap_org">机构名称</label>
                ${Vn("au-ap-org-info","机构名称说明",["请填写营业执照等登记证书上的完整名称。"])}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-ap_org" name="ap_org" class="au-in" type="text" autocomplete="organization" value="${n(F)}" aria-invalid="${_.ap_org?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_org-err" aria-live="polite">${n(_.ap_org??"")}</p>
          </div>

          <div class="au-field ${_.ap_region?"bad":""}" data-f="ap_region">
            <div class="au-lab"><label for="au-ap_prov">所在地区</label></div>
            <div class="au-row-eq">
              <div class="au-select-wrap">
                <select id="au-ap_prov" name="ap_prov" class="au-select ${q?"":"is-placeholder"}" aria-label="省份" aria-invalid="${_.ap_region?"true":"false"}">
                  <option value="" ${q?"":"selected"}>省份</option>
                  ${Vl.map(([ue])=>`<option value="${n(ue)}" ${q===ue?"selected":""}>${n(ue)}</option>`).join("")}
                </select>
                ${Ni}
              </div>
              <div class="au-select-wrap">
                <select id="au-ap_city" name="ap_city" class="au-select ${Y?"":"is-placeholder"}" aria-label="城市" ${q?"":"disabled"} aria-invalid="${_.ap_region?"true":"false"}">
                  <option value="" ${Y?"":"selected"}>城市</option>
                  ${b.map(ue=>`<option value="${n(ue)}" ${Y===ue?"selected":""}>${n(ue)}</option>`).join("")}
                </select>
                ${Ni}
              </div>
            </div>
            <p class="au-err" id="au-ap_region-err" aria-live="polite">${n(_.ap_region??"")}</p>
          </div>

          <div class="au-field ${_.ap_name?"bad":""}" data-f="ap_name">
            <div class="au-lab"><label for="au-ap_name">姓名</label></div>
            <div class="au-ctl">
              <input id="au-ap_name" name="ap_name" class="au-in" type="text" autocomplete="name" value="${n(Se)}" aria-invalid="${_.ap_name?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_name-err" aria-live="polite">${n(_.ap_name??"")}</p>
          </div>

          <div class="au-field ${_.ap_dept?"bad":""}" data-f="ap_dept">
            <div class="au-lab"><label for="au-ap_dept">部门 / 职务<span class="fld-opt">选填</span></label></div>
            <div class="au-ctl">
              <input id="au-ap_dept" name="ap_dept" class="au-in" type="text" autocomplete="organization-title" value="${n(Q)}" aria-invalid="${_.ap_dept?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_dept-err" aria-live="polite">${n(_.ap_dept??"")}</p>
          </div>

          <div class="au-field ${_.ap_email?"bad":""}" data-f="ap_email">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-ap_email">电子邮箱</label>
                ${Vn("au-ap-email-info","电子邮箱说明",["审核结果与机构开通链接将发送至此邮箱，请填写常用工作邮箱。"])}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-ap_email" name="ap_email" class="au-in" type="email" inputmode="email" autocomplete="email" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(ye)}" aria-invalid="${_.ap_email?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_email-err" aria-live="polite">${n(_.ap_email??"")}</p>
          </div>

          <div class="au-field ${_.ap_phone?"bad":""}" data-f="ap_phone">
            <div class="au-lab"><label for="au-ap_phone">手机号码</label></div>
            <div class="au-ctl">
              <input id="au-ap_phone" name="ap_phone" class="au-in has-code-btn" type="tel" inputmode="tel" autocomplete="tel" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(re)}" aria-invalid="${_.ap_phone?"true":"false"}" />
              <button type="button" class="au-suffix au-getcode" data-act="ap-send-code" ${Ne>0?"disabled":""}>
                ${Ne>0?`${Ne} 秒后重发`:we?"重新获取":"获取验证码"}
              </button>
            </div>
            <p class="au-err" id="au-ap_phone-err" aria-live="polite">${n(_.ap_phone??"")}</p>
            <p class="au-hint" id="au-ap_phone-hint" role="status" aria-live="polite">${we?`验证码已发送至 ${n(we)}`:""}</p>
          </div>

          <div class="au-field ${_.ap_sms?"bad":""}" data-f="ap_sms">
            <div class="au-lab">
              <label for="au-ap_sms">短信验证码</label>
              ${de}
            </div>
            <div class="au-ctl">
              <input id="au-ap_sms" name="ap_sms" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(Ve)}" aria-invalid="${_.ap_sms?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_sms-err" aria-live="polite">${n(_.ap_sms??"")}</p>
          </div>

          <div class="au-field ${_.ap_overview?"bad":""}" data-f="ap_overview">
            <div class="au-lab"><label for="au-ap_overview">项目概况<span class="fld-opt">选填</span></label></div>
            <div class="ws-textarea-shell au-note-shell">
              <textarea id="au-ap_overview" name="ap_overview" class="au-in au-ta au-ta-std" rows="3" aria-invalid="${_.ap_overview?"true":"false"}">${n(Ae)}</textarea>
              <button type="button" class="ws-resize" data-space-resize="au-ap_overview" aria-label="调整项目概况输入框高度；按上下方向键调整"></button>
            </div>
            <p class="au-err" id="au-ap_overview-err" aria-live="polite">${n(_.ap_overview??"")}</p>
            <p class="au-hint au-char-count" id="au-ap_overview-count" ${U?"":"hidden"}>${n(U)}</p>
          </div>

          ${wt("au-ap_consent","ap_consent",Te,"ap_consent")}

          <div class="au-ferr" id="au-reg-ferr" role="alert" ${X?"":"hidden"}>
            ${Qa}
            <span data-role="ferr-text">${n(X)}</span>
          </div>

          <button type="submit" class="au-primary" ${Re?"disabled":""}>
            ${Re?'<span class="au-spinner" aria-hidden="true"></span><span>正在提交…</span>':"<span>提交开通申请</span>"}
          </button>
        </fieldset>
      </form>
    `}async function Rt(){const b=es(z);if(b){_.jn_account=b,He("jn_account"),e.querySelector("#au-jn_account")?.focus({preventScroll:!0});return}delete _.jn_account,He("jn_account");const k=zt(z),U=++qe,de=e.querySelector('[data-act="jn-send-code"]');de&&(de.disabled=!0,de.textContent="发送中…");try{const ue=await t.sendVerificationCode({target:k,purpose:"register_join",consentAcceptedAt:new Date().toISOString()});if(o||U!==qe||zt(z)!==k)return;ne=ue.maskedTarget||en(k);const Be=e.querySelector("#au-jn_account-hint");Be&&(Be.textContent=`验证码已发送至 ${ne}`);const Ge=e.querySelector('[data-role="jn-novcode-wrap"]');Ge&&(Ge.hidden=!1),le(ue.cooldownSeconds||60),de&&(de.disabled=!0,de.textContent=`${ce} 秒后重发`),e.querySelector("#au-jn_vcode")?.focus({preventScroll:!0})}catch(ue){if(o||U!==qe||zt(z)!==k)return;de&&(de.disabled=!1,de.textContent=ne?"重新获取":"获取验证码"),X=ue instanceof Error?ue.message:"暂时无法发送验证码，请稍后再试。",Pe()}}async function da(){const b=Na(re);if(b){_.ap_phone=b,He("ap_phone"),e.querySelector("#au-ap_phone")?.focus({preventScroll:!0});return}delete _.ap_phone,He("ap_phone");const k=zt(re),U=++j,de=e.querySelector('[data-act="ap-send-code"]');de&&(de.disabled=!0,de.textContent="发送中…");try{const ue=await t.sendVerificationCode({target:k,purpose:"org_apply",consentAcceptedAt:new Date().toISOString()});if(o||U!==j||zt(re)!==k)return;we=ue.maskedTarget||en(k);const Be=e.querySelector("#au-ap_phone-hint");Be&&(Be.textContent=`验证码已发送至 ${we}`);const Ge=e.querySelector('[data-role="ap-novcode-wrap"]');Ge&&(Ge.hidden=!1),Ee(ue.cooldownSeconds||60),de&&(de.disabled=!0,de.textContent=`${Ne} 秒后重发`),e.querySelector("#au-ap_sms")?.focus({preventScroll:!0})}catch(ue){if(o||U!==j||zt(re)!==k)return;de&&(de.disabled=!1,de.textContent=we?"重新获取":"获取验证码"),X=ue instanceof Error?ue.message:"暂时无法发送验证码，请稍后再试。",Pe()}}function Ea(b){const k=b.querySelector("#au-jn_code"),U=b.querySelector("#au-jn_name"),de=b.querySelector("#au-jn_dept"),ue=b.querySelector("#au-jn_account"),Be=b.querySelector("#au-jn_vcode"),Ge=b.querySelector("#au-jn_pwd"),st=b.querySelector("#au-jn_consent");k?.addEventListener("input",()=>{Oe=Hi(k.value),k.value=Oe,(_.jn_code||X)&&(delete _.jn_code,X="",He("jn_code"),Pe()),ea(Oe)}),U?.addEventListener("input",()=>{M=U.value,(_.jn_name||X)&&(delete _.jn_name,X="",He("jn_name"),Pe())}),de?.addEventListener("input",()=>{N=de.value,_.jn_dept&&(delete _.jn_dept,He("jn_dept"))}),ue?.addEventListener("input",()=>{if(z=ue.value,qe+=1,ne||ce>0){ne="",nt();const yt=b.querySelector("#au-jn_account-hint");yt&&(yt.textContent="");const ot=b.querySelector('[data-role="jn-novcode-wrap"]');ot&&(ot.hidden=!0),rt.close();const ge=b.querySelector('[data-act="jn-send-code"]');ge&&(ge.disabled=!1,ge.textContent="获取验证码")}(_.jn_account||X)&&(delete _.jn_account,X="",He("jn_account"),Pe())}),Be?.addEventListener("input",()=>{G=Be.value.replace(/\D/g,"").slice(0,6),Be.value=G,(_.jn_vcode||X)&&(delete _.jn_vcode,X="",He("jn_vcode"),Pe())}),Ge?.addEventListener("input",()=>{$e=Ge.value,(_.jn_pwd||X)&&(delete _.jn_pwd,X="",He("jn_pwd"),Pe())}),st?.addEventListener("change",()=>{Xe=st.checked,Xe&&_.jn_consent&&(delete _.jn_consent,He("jn_consent"))}),b.querySelector('[data-act="jn-toggle-eye"]')?.addEventListener("click",yt=>{Me=!Me;const ot=yt.currentTarget;if(Ge){const ge=Ge.selectionStart,at=Ge.selectionEnd;Ge.type=Me?"text":"password",Ge.focus({preventScroll:!0}),ge!==null&&at!==null&&Ge.setSelectionRange(ge,at)}ot.setAttribute("aria-label",Me?"隐藏密码":"显示密码"),ot.innerHTML=Me?an:tn}),b.querySelector('[data-act="jn-send-code"]')?.addEventListener("click",yt=>{const ot=es(z);if(ot){_.jn_account=ot,He("jn_account"),ue?.focus({preventScroll:!0});return}if(!Xe){p=()=>{Xe=!0,st&&(st.checked=!0),delete _.jn_consent,He("jn_consent"),Rt()},mt("consent_ask",yt.currentTarget);return}Rt()}),b.querySelector('form[data-reg-form="join"]')?.addEventListener("submit",async yt=>{if(yt.preventDefault(),Re)return;_={},X="",w&&(w="",b.querySelector('[data-role="jn-form-notice"]')?.remove());const ot=Oe.replace(/\D/g,"");if(ot.length!==9)_.jn_code="请输入 9 位机构邀请码";else if(!me){const Ye=++P;ke=!0;try{const $t=await t.resolveInviteCode(ot);if(o||Ye!==P)return;ke=!1,$t.valid&&$t.organizationName?(me=$t.organizationName,Nt()):_.jn_code=$t.message??"邀请码不正确或已失效，请向机构管理员确认。"}catch($t){if(o||Ye!==P)return;ke=!1,_.jn_code=$t instanceof Error?$t.message:"暂时无法核验邀请码，请稍后再试。"}}M.trim()?qa(M.trim())>Nn&&(_.jn_name=`姓名不超过 ${Nn} 个字`):_.jn_name="请输入姓名",qa(N.trim())>Jo&&(_.jn_dept=`部门 / 职务不超过 ${Jo} 个字`);const ge=es(z);ge&&(_.jn_account=ge),/^\d{6}$/.test(G.trim())||(_.jn_vcode="请输入 6 位验证码");const at=ti($e);at&&(_.jn_pwd=at),Xe||(_.jn_consent=Ws);for(const Ye of["jn_code","jn_name","jn_dept","jn_account","jn_vcode","jn_pwd","jn_consent"])He(Ye);if(Pe(),Object.keys(_).length>0){const Ye=Object.keys(_)[0];b.querySelector(`#au-${Ye}`)?.focus({preventScroll:!0});return}Re=!0,ct("正在提交…","注册并申请加入");try{if(c=await t.registerAndJoin({inviteCode:ot,displayName:M.trim(),departmentTitle:N.trim()||void 0,account:zt(z),verificationCode:G.trim(),password:$e,consentAcceptedAt:new Date().toISOString()}),o)return;Re=!1,ie()}catch(Ye){if(o)return;Re=!1,X=Ye instanceof Error?Ye.message:"暂时无法提交申请，请稍后再试。",ct("正在提交…","注册并申请加入"),Pe()}})}function Fa(b){Gl(b);const k=b.querySelector("#au-ap_org"),U=b.querySelector("#au-ap_prov"),de=b.querySelector("#au-ap_city"),ue=b.querySelector("#au-ap_name"),Be=b.querySelector("#au-ap_dept"),Ge=b.querySelector("#au-ap_email"),st=b.querySelector("#au-ap_phone"),yt=b.querySelector("#au-ap_sms"),ot=b.querySelector("#au-ap_overview"),ge=b.querySelector("#au-ap_overview-count"),at=b.querySelector("#au-ap_consent");k?.addEventListener("input",()=>{F=k.value,(_.ap_org||X)&&(delete _.ap_org,X="",He("ap_org"),Pe())}),U?.addEventListener("change",()=>{q=U.value,U.classList.toggle("is-placeholder",!q);const Ye=Vi(q);Y=Ye.length===1?Ye[0]:"",de&&(de.disabled=!q,de.innerHTML=`<option value="" ${Y?"":"selected"}>城市</option>`+Ye.map($t=>`<option value="${n($t)}" ${Y===$t?"selected":""}>${n($t)}</option>`).join(""),de.classList.toggle("is-placeholder",!Y)),q&&Y&&_.ap_region&&(delete _.ap_region,He("ap_region"))}),de?.addEventListener("change",()=>{Y=de.value,de.classList.toggle("is-placeholder",!Y),q&&Y&&_.ap_region&&(delete _.ap_region,He("ap_region"))}),ue?.addEventListener("input",()=>{Se=ue.value,(_.ap_name||X)&&(delete _.ap_name,X="",He("ap_name"),Pe())}),Be?.addEventListener("input",()=>{Q=Be.value,_.ap_dept&&(delete _.ap_dept,He("ap_dept"))}),Ge?.addEventListener("input",()=>{ye=Ge.value,(_.ap_email||X)&&(delete _.ap_email,X="",He("ap_email"),Pe())}),st?.addEventListener("input",()=>{if(re=st.value,j+=1,we||Ne>0){we="",$();const Ye=b.querySelector("#au-ap_phone-hint");Ye&&(Ye.textContent="");const $t=b.querySelector('[data-role="ap-novcode-wrap"]');$t&&($t.hidden=!0),rt.close();const ht=b.querySelector('[data-act="ap-send-code"]');ht&&(ht.disabled=!1,ht.textContent="获取验证码")}(_.ap_phone||X)&&(delete _.ap_phone,X="",He("ap_phone"),Pe())}),yt?.addEventListener("input",()=>{Ve=yt.value.replace(/\D/g,"").slice(0,6),yt.value=Ve,(_.ap_sms||X)&&(delete _.ap_sms,X="",He("ap_sms"),Pe())}),ot?.addEventListener("input",()=>{Ae=ot.value;const Ye=qa(Ae);ge&&(Ye>=wn*.8?(ge.textContent=`${Ye} / ${wn}`,ge.hidden=!1):ge.hidden=!0),_.ap_overview&&Ye<=wn&&(delete _.ap_overview,He("ap_overview"))}),at?.addEventListener("change",()=>{Te=at.checked,Te&&_.ap_consent&&(delete _.ap_consent,He("ap_consent"))}),b.querySelector('[data-act="ap-send-code"]')?.addEventListener("click",Ye=>{const $t=Na(re);if($t){_.ap_phone=$t,He("ap_phone"),st?.focus({preventScroll:!0});return}if(!Te){p=()=>{Te=!0,at&&(at.checked=!0),delete _.ap_consent,He("ap_consent"),da()},mt("consent_ask",Ye.currentTarget);return}da()}),b.querySelector('form[data-reg-form="apply"]')?.addEventListener("submit",async Ye=>{if(Ye.preventDefault(),Re)return;_={},X="",F.trim()?qa(F.trim())>Il&&(_.ap_org=`机构名称不超过 ${Il} 个字`):_.ap_org="请输入机构名称",(!q||!Y)&&(_.ap_region="请选择所在地区"),Se.trim()?qa(Se.trim())>Nn&&(_.ap_name=`姓名不超过 ${Nn} 个字`):_.ap_name="请输入姓名",qa(Q.trim())>Jo&&(_.ap_dept=`部门 / 职务不超过 ${Jo} 个字`),Zn(ye)||(_.ap_email="请输入有效的电子邮箱");const $t=Na(re);$t&&(_.ap_phone=$t),/^\d{6}$/.test(Ve.trim())||(_.ap_sms="请输入 6 位短信验证码"),qa(Ae)>wn&&(_.ap_overview=`项目概况不超过 ${wn} 个字`),Te||(_.ap_consent=Ws);for(const ht of["ap_org","ap_region","ap_name","ap_dept","ap_email","ap_phone","ap_sms","ap_overview","ap_consent"])He(ht);if(Pe(),Object.keys(_).length>0){const ht=Object.keys(_)[0],Vt=ht==="ap_region"?q?"au-ap_city":"au-ap_prov":`au-${ht}`;b.querySelector(`#${Vt}`)?.focus({preventScroll:!0});return}Re=!0,ct("正在提交…","提交开通申请");try{if(v=await t.submitOrgApplication({organizationName:F.trim(),province:q,city:Y,contactName:Se.trim(),departmentTitle:Q.trim()||void 0,email:zt(ye),phone:zt(re),smsCode:Ve.trim(),projectOverview:Ae.trim()||void 0,consentAcceptedAt:new Date().toISOString()}),o)return;Re=!1,ie()}catch(ht){if(o)return;Re=!1,X=ht instanceof Error?ht.message:"暂时无法提交开通申请，请稍后再试。",ct("正在提交…","提交开通申请"),Pe()}})}function Pt(){rt.close();const b=e.querySelector('[data-role="reg-body-host"]');if(!b)return;b.setAttribute("aria-labelledby","au-tab-"+s);const k=s==="join"?"register-join":"org-application",U=t.authCapabilities.has(k)?"":`<div class="au-notice-soft au-form-notice" role="status">${Wn}<span>${is[k]}</span></div>`;s==="join"?(b.innerHTML=U+Yt(),Ea(b)):(b.innerHTML=U+Ft(),Fa(b))}function Ht(b,k=!1){s===b||Re||(s=b,_={},X="",w="",e.querySelectorAll('[data-act="switch-reg-tab"]').forEach(U=>{const de=U.dataset.tab===b;U.setAttribute("aria-selected",String(de)),U.tabIndex=de?0:-1,de&&k&&U.focus({preventScroll:!0})}),Xn(e),Pt(),e.querySelector(".au-left")?.scrollTo({top:0}))}function _a(){if(v)return{title:"开通申请已提交 ｜ PACOM Station",bodyHtml:`
          <h1 class="au-h1">开通申请已提交</h1>
          <p class="au-lead">预计在 1 至 2 个工作日内完成审核。审核通过后，我们会将开通链接发送至你的邮箱。</p>
          <div class="au-summary-card">
            <div class="au-summary-row">
              <span class="au-summary-k">申请单号</span>
              <span class="au-summary-v au-summary-v-copy is-tabular">
                <span>${n(v.applicationId)}</span>
                <button type="button" class="au-summary-copy-btn" data-act="copy-receipt" data-copy-val="${n(v.applicationId)}" aria-label="复制申请单号" title="复制申请单号">${$o}</button>
              </span>
            </div>
            <div class="au-summary-row"><span class="au-summary-k">申请机构</span><span class="au-summary-v">${n(v.organizationName)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">通知邮箱</span><span class="au-summary-v is-tabular">${n(v.maskedEmail)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">当前状态</span><span class="au-status-pill au-status-pill--pending">待审核</span></div>
          </div>
          <button type="button" class="au-secondary" data-act="back-login"><span>返回登录</span></button>
        `};const b=c;return{title:"加入申请已提交 ｜ PACOM Station",bodyHtml:`
        <h1 class="au-h1">加入申请已提交</h1>
        <p class="au-lead">已提交至<b>${n(b.organizationName)}</b>，管理员批准后将发送登录通知。</p>
        <div class="au-summary-card">
          <div class="au-summary-row">
            <span class="au-summary-k">申请单号</span>
            <span class="au-summary-v au-summary-v-copy is-tabular">
              <span>${n(b.requestId)}</span>
              <button type="button" class="au-summary-copy-btn" data-act="copy-receipt" data-copy-val="${n(b.requestId)}" aria-label="复制申请单号" title="复制申请单号">${$o}</button>
            </span>
          </div>
          <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${n(b.organizationName)}</span></div>
          <div class="au-summary-row"><span class="au-summary-k">登录账户</span><span class="au-summary-v is-tabular">${n(b.maskedAccount)}</span></div>
          <div class="au-summary-row"><span class="au-summary-k">当前状态</span><span class="au-status-pill au-status-pill--pending">待管理员审批</span></div>
        </div>
        <div class="au-ferr" id="au-reg-ferr" role="alert" ${X?"":"hidden"}>
          ${Qa}
          <span data-role="ferr-text">${n(X)}</span>
        </div>
        <button type="button" class="au-secondary" data-act="back-login"><span>返回登录</span></button>
        ${t.withdrawJoinApplication?`
          <div class="au-quiet-action">
            <button type="button" class="au-quiet-btn" data-act="ask-withdraw" ${y?"disabled":""}>${y?"正在撤回…":"撤回申请"}</button>
          </div>`:""}
      `}}function La(b){A(),H=b,oe=window.setInterval(()=>{H-=1,H<=0&&A();const k=e.querySelector('[data-act="iv-send-sec"]');k&&(k.disabled=H>0,k.textContent=H>0?`${H} 秒后重发`:ae?"重新获取":"获取验证码")},1e3)}function fa(b){return b.requiredSecondaryChannel!==void 0?b.requiredSecondaryChannel:Tr(b.kind,b.role,b.targetChannel)}function Mt(b){return zt(b).toLowerCase().replace(/[\s\-()]/g,"")}function pa(b,k){if(!b)return!1;const U=Mt(k.targetValue);if(!U)return!1;const de=k.targetChannel==="email"?b.email:b.phone;return!!de&&Mt(de)===U}async function Bt(b){const k=b==="phone"?Na(Z):Zn(Z)?"":"请输入有效的电子邮箱";if(k){_.iv_sec=k,He("iv_sec"),e.querySelector("#au-iv_sec")?.focus({preventScroll:!0});return}delete _.iv_sec,He("iv_sec");const U=zt(Z),de=++fe,ue=e.querySelector('[data-act="iv-send-sec"]');ue&&(ue.disabled=!0,ue.textContent="发送中…");try{const Be=await t.sendVerificationCode({target:U,purpose:"bind",consentAcceptedAt:new Date().toISOString()});if(o||de!==fe||zt(Z)!==U)return;ae=Be.maskedTarget||en(U);const Ge=e.querySelector("#au-iv_sec-hint");Ge&&(Ge.textContent=`验证码已发送至 ${ae}`);const st=e.querySelector('[data-role="iv-novcode-wrap"]');st&&(st.hidden=!1),La(Be.cooldownSeconds||60),ue&&(ue.disabled=!0,ue.textContent=`${H} 秒后重发`),e.querySelector("#au-iv_seccode")?.focus({preventScroll:!0})}catch(Be){if(o||de!==fe||zt(Z)!==U)return;ue&&(ue.disabled=!1,ue.textContent=ae?"重新获取":"获取验证码"),X=Be instanceof Error?Be.message:"暂时无法发送验证码，请稍后再试。",Pe()}}function aa(){if(h)return{title:"核验链接 ｜ PACOM Station",bodyHtml:`
          <div class="au-loading-state" role="status" aria-live="polite">
            <span class="au-spinner au-spinner--muted" aria-hidden="true"></span>
            <span>正在核验链接…</span>
          </div>
        `};if(L&&L.status==="accepted"){const ge=L.kind==="owner",at=ge?"机构已完成开通":"邀请已被接受",Ye=d?`该${ge?"开通":"邀请"}链接已完成激活，你可以直接进入工作区访问<b>${n(L.organizationName)}</b>。`:`该${ge?"开通":"邀请"}链接已完成激活，你可以直接登录访问<b>${n(L.organizationName)}</b>。`;return{title:`${at} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${at}</h1>
          <p class="au-lead">${Ye}</p>
          <button type="button" class="au-secondary" data-act="${d?"iv-back-ws":"back-login"}"><span>${d?"进入工作区":"前往登录"}</span></button>
        `}}if(D||!L||L.status!=="pending"){const ge=L?.kind==="owner",at=L?.organizationName?n(L.organizationName):"",Ye=L?.inviterName?n(L.inviterName):"机构管理员";let $t="邀请链接已失效",ht="此链接无效或已过期，请联系邀请人或机构管理员重新发送。";return D==="unavailable"?($t="暂时无法核验邀请",ht=n(is.invitation)):D==="temporary"?($t="暂时无法核验链接",ht="暂时无法读取邀请信息，请稍后重试。"):L?.status==="expired"?($t=ge?"开通链接已过期":"邀请链接已过期",ht=ge?`开通${at?`<b>${at}</b>的`:""}链接已过期，请联系支持团队重新发送。`:`加入${at?`<b>${at}</b>的`:""}邀请链接已过期，请联系${Ye}重新发送。`):L?.status==="revoked"&&($t=ge?"开通链接已撤销":"邀请已撤销",ht=ge?`开通${at?`<b>${at}</b>的`:""}链接已被撤销，请联系支持团队重新发送。`:`加入${at?`<b>${at}</b>的`:""}邀请已被撤销，如需加入请联系${Ye}重新发送。`),{title:`${$t} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${$t}</h1>
          <p class="au-lead">${ht}</p>
          ${D==="temporary"?'<button type="button" class="au-primary" data-act="iv-retry">重试</button>':""}
          <button type="button" class="au-secondary" data-act="${d?"iv-back-ws":"back-login"}"><span>${d?"返回工作区":"返回登录"}</span></button>
        `}}const b=L,k=b.kind==="owner",U=k?"开通机构":"加入机构",de=b.targetChannel==="phone"?"受邀手机号码":"受邀电子邮箱",ue=b.targetChannel==="phone"?Wi(b.targetValue):b.targetValue;if(d){if(pa(d,b)){const $t=k?`<b>${n(b.organizationName)}</b>已审核通过，确认后即以机构管理员身份完成开通。<span class="au-lead-meta">有效期至 ${n(b.expiresAt)}</span>`:`${n(b.inviterName||"机构管理员")}邀请你以${n(b.roleLabel||"成员")}身份加入<b>${n(b.organizationName)}</b>。<span class="au-lead-meta">有效期至 ${n(b.expiresAt)}</span>`;return{title:`${U} ｜ PACOM Station`,bodyHtml:`
            <h1 class="au-h1">${U}</h1>
            <p class="au-lead">${$t}</p>
            <div class="au-summary-card">
              <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${n(b.organizationName)}</span></div>
              <div class="au-summary-row"><span class="au-summary-k">授予角色</span><span class="au-summary-v">${n(b.roleLabel||(k?"机构管理员":"成员"))}</span></div>
              <div class="au-summary-row"><span class="au-summary-k">当前账户</span><span class="au-summary-v is-tabular">${n(d.displayName)} ｜ ${n(ue)}</span></div>
            </div>
            <div class="au-ferr" id="au-reg-ferr" role="alert" ${X?"":"hidden"}>
              ${Qa}
              <span data-role="ferr-text">${n(X)}</span>
            </div>
            <button type="button" class="au-primary" data-act="iv-confirm-join" ${Re?"disabled":""}>
              ${Re?'<span class="au-spinner" aria-hidden="true"></span><span>正在处理…</span>':`<span>${k?"确认开通":"确认加入"}</span>`}
            </button>
            <div class="au-quiet-action">
              <button type="button" class="au-quiet-btn" data-act="iv-back-ws">返回工作区</button>
            </div>
          `}}const ge=en(b.targetValue),at=d.email||(d.phone?Wi(d.phone):"");return{title:"请切换至受邀账户 ｜ PACOM Station",bodyHtml:`
          <h1 class="au-h1">请切换至受邀账户</h1>
          <p class="au-lead">${k?`该开通链接面向 <b>${n(ge)}</b> 开通${n(b.organizationName)}，与当前登录账户不一致。`:`该邀请面向 <b>${n(ge)}</b> 加入${n(b.organizationName)}，与当前登录账户不一致。`}</p>
          <div class="au-summary-card">
            <div class="au-summary-row"><span class="au-summary-k">当前账户</span><span class="au-summary-v is-tabular">${n(d.displayName)}${at?` ｜ ${n(at)}`:""}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">受邀账户</span><span class="au-summary-v is-tabular">${n(ge)}</span></div>
          </div>
          <button type="button" class="au-primary" data-act="iv-switch-account"><span>切换账户登录</span></button>
          <div class="au-quiet-action">
            <button type="button" class="au-quiet-btn" data-act="iv-back-ws">返回工作区</button>
          </div>
        `}}if(b.accountExists){const ge=k?`<b>${n(b.organizationName)}</b>已审核通过，请先登录已有账户完成开通。<span class="au-lead-meta">有效期至 ${n(b.expiresAt)}</span>`:`${n(b.inviterName||"机构管理员")}邀请你以${n(b.roleLabel||"成员")}身份加入<b>${n(b.organizationName)}</b>，请先登录已有账户完成确认。<span class="au-lead-meta">有效期至 ${n(b.expiresAt)}</span>`;return{title:`${U} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${U}</h1>
          <p class="au-lead">${ge}</p>
          <div class="au-summary-card">
            <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${n(b.organizationName)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">授予角色</span><span class="au-summary-v">${n(b.roleLabel||(k?"机构管理员":"成员"))}</span></div>
            <div class="au-summary-row">
              <span class="au-summary-k">受邀账户</span>
              <span class="au-summary-v au-summary-v-copy is-tabular">
                <span>${n(ue)}</span>
                <span class="au-status-pill au-status-pill--neutral">已注册</span>
              </span>
            </div>
          </div>
          <button type="button" class="au-primary" data-act="iv-go-login"><span>${k?"登录并开通":"登录并加入"}</span></button>
        `}}const Be=k?`<b>${n(b.organizationName)}</b>已审核通过，设置密码后即以机构管理员身份开通。<span class="au-lead-meta">有效期至 ${n(b.expiresAt)}</span>`:`${n(b.inviterName||"机构管理员")}邀请你以${n(b.roleLabel||"成员")}身份加入<b>${n(b.organizationName)}</b>。<span class="au-lead-meta">有效期至 ${n(b.expiresAt)}</span>`,Ge=k?"完成开通":"注册并加入",st=fa(b),yt=k?`
        <div class="au-field">
          <div class="au-lab">
            <span class="au-lab-t">管理员账户</span>
            <span class="au-lab-status">${Ui}<span>已核验</span></span>
          </div>
          <div class="au-verified-card">
            <div class="au-verified-row">
              <span class="au-verified-k">${b.targetChannel==="phone"?"手机号码":"电子邮箱"}</span>
              <span class="au-verified-v">${n(ue)}</span>
            </div>
            ${b.verifiedSecondaryMasked?`
              <div class="au-verified-row">
                <span class="au-verified-k">${b.targetChannel==="phone"?"电子邮箱":"手机号码"}</span>
                <span class="au-verified-v">${n(b.verifiedSecondaryMasked)}</span>
              </div>`:""}
          </div>
        </div>`:`
        <div class="au-field">
          <div class="au-lab">
            <span class="au-lab-t">${de}</span>
            <span class="au-lab-status">${Ui}<span>已核验</span></span>
          </div>
          <div class="au-locked-card">
            <span class="au-locked-val">${n(ue)}</span>
          </div>
        </div>`,ot=st?(()=>{const ge=st==="phone",at=ge?"手机号码":"电子邮箱",Ye=ge?"用于新设备登录、敏感操作与重置密码时的身份验证。":"机构管理员须绑定电子邮箱，用于接收订单、续费与安全通知。",$t=ge?"短信验证码":"邮件验证码",ht=ge?"请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。":"请确认电子邮箱无误并检查垃圾邮件箱；如仍未收到，可点击页脚「联系我们」获取协助。";return`
            <div class="au-field ${_.iv_sec?"bad":""}" data-f="iv_sec">
              <div class="au-lab">
                <span class="au-lab-group">
                  <label for="au-iv_sec">${at}</label>
                  ${Vn("au-iv-sec-info",`${at}说明`,[Ye])}
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_sec" name="iv_sec" class="au-in has-code-btn" type="${ge?"tel":"email"}" inputmode="${ge?"tel":"email"}" autocomplete="${ge?"tel":"email"}" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(Z)}" aria-invalid="${_.iv_sec?"true":"false"}" />
                <button type="button" class="au-suffix au-getcode" data-act="iv-send-sec" ${H>0?"disabled":""}>
                  ${H>0?`${H} 秒后重发`:ae?"重新获取":"获取验证码"}
                </button>
              </div>
              <p class="au-err" id="au-iv_sec-err" aria-live="polite">${n(_.iv_sec??"")}</p>
              <p class="au-hint" id="au-iv_sec-hint" role="status" aria-live="polite">${ae?`验证码已发送至 ${n(ae)}`:""}</p>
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
                <input id="au-iv_seccode" name="iv_seccode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(ee)}" aria-invalid="${_.iv_seccode?"true":"false"}" />
              </div>
              <p class="au-err" id="au-iv_seccode-err" aria-live="polite">${n(_.iv_seccode??"")}</p>
            </div>
          `})():"";return{title:`${U} ｜ PACOM Station`,bodyHtml:`
        <h1 class="au-h1">${U}</h1>
        <p class="au-lead">${Be}</p>
        <form class="au-reg-form" data-reg-form="invite" novalidate>
          <fieldset ${Re?"disabled":""}>
            ${yt}

            <div class="au-field ${_.iv_name?"bad":""}" data-f="iv_name">
              <div class="au-lab"><label for="au-iv_name">姓名</label></div>
              <div class="au-ctl">
                <input id="au-iv_name" name="iv_name" class="au-in" type="text" autocomplete="name" value="${n(K)}" aria-invalid="${_.iv_name?"true":"false"}" />
              </div>
              <p class="au-err" id="au-iv_name-err" aria-live="polite">${n(_.iv_name??"")}</p>
            </div>

            ${ot}

            <div class="au-field ${_.iv_pwd?"bad":""}" data-f="iv_pwd">
              <div class="au-lab">
                <span class="au-lab-group">
                  <label for="au-iv_pwd">设置密码</label>
                  ${Vn("au-iv-pwd-info","设置密码说明",ei)}
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_pwd" name="iv_pwd" class="au-in has-suffix" type="${ve?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(Ce)}" aria-invalid="${_.iv_pwd?"true":"false"}" />
                <button type="button" class="au-suffix au-eye" data-act="iv-toggle-eye" aria-controls="au-iv_pwd" aria-label="${ve?"隐藏密码":"显示密码"}">
                  ${ve?an:tn}
                </button>
              </div>
              <p class="au-err" id="au-iv_pwd-err" aria-live="polite">${n(_.iv_pwd??"")}</p>
            </div>

            ${wt("au-iv_consent","iv_consent",je,"iv_consent")}

            <div class="au-ferr" id="au-reg-ferr" role="alert" ${X?"":"hidden"}>
              ${Qa}
              <span data-role="ferr-text">${n(X)}</span>
            </div>

            <button type="submit" class="au-primary" ${Re?"disabled":""}>
              ${Re?`<span class="au-spinner" aria-hidden="true"></span><span>${k?"正在开通…":"正在提交…"}</span>`:`<span>${Ge}</span>`}
            </button>
          </fieldset>
        </form>
      `}}function gt(){e.querySelector('[data-act="iv-retry"]')?.addEventListener("click",()=>{J(!0)}),e.querySelector('[data-act="iv-back-ws"]')?.addEventListener("click",()=>{O(),a.onBackToWorkspace?a.onBackToWorkspace():a.onBackToLogin()}),e.querySelector('[data-act="iv-go-login"]')?.addEventListener("click",()=>{if(!L)return;const ot=`#invite?token=${encodeURIComponent(L.token)}`,ge=L.kind==="owner"?`登录后即可开通${L.organizationName}`:`登录后即可加入${L.organizationName}`;O(),a.onGoLoginForInvite?a.onGoLoginForInvite(L.targetValue,ge,ot):a.onBackToLogin()}),e.querySelector('[data-act="iv-switch-account"]')?.addEventListener("click",()=>{if(!L)return;const ot=`#invite?token=${encodeURIComponent(L.token)}`,at=`请使用 ${en(L.targetValue)} 登录以${L.kind==="owner"?"开通机构":"接受邀请"}`;O(),a.onSwitchAccountForInvite?a.onSwitchAccountForInvite(ot,at):a.onBackToLogin()}),e.querySelector('[data-act="iv-confirm-join"]')?.addEventListener("click",async()=>{if(!(Re||!L)){Re=!0,X="",ie();try{const ot=await t.acceptInvitation({token:L.token});if(o)return;O(),a.onAuthenticated(ot)}catch(ot){if(o)return;Re=!1,X=ot instanceof Error?ot.message:"暂时无法确认加入，请稍后再试。",ie()}}});const b=e.querySelector('form[data-reg-form="invite"]');if(!b||!L)return;const k=e.querySelector("#au-iv_name"),U=e.querySelector("#au-iv_sec"),de=e.querySelector("#au-iv_seccode"),ue=e.querySelector("#au-iv_pwd"),Be=e.querySelector("#au-iv_consent"),Ge=L.kind==="owner",st=Ge?"完成开通":"注册并加入",yt=fa(L);k?.addEventListener("input",()=>{K=k.value,(_.iv_name||X)&&(delete _.iv_name,X="",He("iv_name"),Pe())}),U?.addEventListener("input",()=>{if(Z=U.value,fe+=1,ae||H>0){ae="",A();const ot=e.querySelector("#au-iv_sec-hint");ot&&(ot.textContent="");const ge=e.querySelector('[data-role="iv-novcode-wrap"]');ge&&(ge.hidden=!0),rt.close();const at=e.querySelector('[data-act="iv-send-sec"]');at&&(at.disabled=!1,at.textContent="获取验证码")}(_.iv_sec||X)&&(delete _.iv_sec,X="",He("iv_sec"),Pe())}),de?.addEventListener("input",()=>{ee=de.value.replace(/\D/g,"").slice(0,6),de.value=ee,(_.iv_seccode||X)&&(delete _.iv_seccode,X="",He("iv_seccode"),Pe())}),ue?.addEventListener("input",()=>{Ce=ue.value,(_.iv_pwd||X)&&(delete _.iv_pwd,X="",He("iv_pwd"),Pe())}),Be?.addEventListener("change",()=>{je=Be.checked,je&&_.iv_consent&&(delete _.iv_consent,He("iv_consent"))}),e.querySelector('[data-act="iv-send-sec"]')?.addEventListener("click",ot=>{if(!yt)return;const ge=yt==="phone"?Na(Z):Zn(Z)?"":"请输入有效的电子邮箱";if(ge){_.iv_sec=ge,He("iv_sec"),U?.focus({preventScroll:!0});return}if(!je){p=()=>{je=!0,Be&&(Be.checked=!0),delete _.iv_consent,He("iv_consent"),Bt(yt)},mt("consent_ask",ot.currentTarget);return}Bt(yt)}),e.querySelector('[data-act="iv-toggle-eye"]')?.addEventListener("click",ot=>{ve=!ve;const ge=ot.currentTarget;if(ue){const at=ue.selectionStart,Ye=ue.selectionEnd;ue.type=ve?"text":"password",ue.focus({preventScroll:!0}),at!==null&&Ye!==null&&ue.setSelectionRange(at,Ye)}ge.setAttribute("aria-label",ve?"隐藏密码":"显示密码"),ge.innerHTML=ve?an:tn}),b.addEventListener("submit",async ot=>{if(ot.preventDefault(),Re||!L)return;if(_={},X="",K.trim()?qa(K.trim())>Nn&&(_.iv_name=`姓名不超过 ${Nn} 个字`):_.iv_name="请输入姓名",yt){const Ye=yt==="phone"?Na(Z):Zn(Z)?"":"请输入有效的电子邮箱";Ye&&(_.iv_sec=Ye),/^\d{6}$/.test(ee.trim())||(_.iv_seccode=yt==="phone"?"请输入 6 位短信验证码":"请输入 6 位邮件验证码")}const ge=ti(Ce);ge&&(_.iv_pwd=ge),je||(_.iv_consent=Ws);const at=yt?["iv_name","iv_sec","iv_seccode","iv_pwd","iv_consent"]:["iv_name","iv_pwd","iv_consent"];for(const Ye of at)He(Ye);if(Pe(),Object.keys(_).length>0){const Ye=Object.keys(_)[0];e.querySelector(`#au-${Ye}`)?.focus({preventScroll:!0});return}Re=!0,ct(Ge?"正在开通…":"正在提交…",st);try{const Ye=await t.acceptInvitation({token:L.token,displayName:K.trim(),password:Ce,consentAcceptedAt:new Date().toISOString(),...yt?{secondaryContact:zt(Z),secondaryVerificationCode:ee.trim()}:{}});if(o)return;O(),a.onAuthenticated(Ye)}catch(Ye){if(o)return;Re=!1,X=Ye instanceof Error?Ye.message:"暂时无法完成激活，请稍后再试。",ct(Ge?"正在开通…":"正在提交…",st),Pe()}})}function W(b){b.querySelectorAll('[data-act="back-login"]').forEach(k=>{k.addEventListener("click",()=>{O(),a.onBackToLogin()})})}function he(b){return`<div class="au-logo">${Nl}</div>${b}`}function ie(){S?.(),S=null,rt.close();let b="";if(c||v){const k=_a();document.title=k.title,b=k.bodyHtml}else if(m){const k=aa();document.title=k.title,b=k.bodyHtml}else document.title="注册 ｜ PACOM Station",b=`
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
            <main class="au-group">${he(b)}</main>
          </div>
          ${Wl()}
        </section>
        <aside class="au-art" aria-hidden="true">
          <div class="au-art-frame">
            <img src="./media/auth-hero.webp" alt="" />
          </div>
        </aside>
      </div>
      <div data-role="modal-host"></div>
    `,W(e),e.querySelectorAll('[data-act="open-contact"]').forEach(k=>{k.addEventListener("click",U=>{mt("contact",U.currentTarget)})}),e.querySelector('[data-act="ask-withdraw"]')?.addEventListener("click",k=>{!c||!t.withdrawJoinApplication||y||mt("withdraw_confirm",k.currentTarget)}),e.querySelectorAll('[data-act="copy-receipt"]').forEach(k=>{k.addEventListener("click",()=>{const U=k.dataset.copyVal??"";U&&(navigator.clipboard?.writeText&&navigator.clipboard.writeText(U).catch(()=>{}),k.classList.add("is-copied"),k.setAttribute("aria-label","已复制申请单号"),k.innerHTML=Ul,pe!==null&&window.clearTimeout(pe),pe=window.setTimeout(()=>{pe=null,k.classList.remove("is-copied"),k.setAttribute("aria-label","复制申请单号"),k.innerHTML=$o},1800))})}),!c&&!v&&!m?(e.querySelectorAll('[data-act="switch-reg-tab"]').forEach(k=>{k.addEventListener("click",()=>{const U=k.dataset.tab;U&&Ht(U,!1)}),k.addEventListener("keydown",U=>{const de=Ba.indexOf(s);U.key==="ArrowRight"?(U.preventDefault(),Ht(Ba[(de+1)%Ba.length],!0)):U.key==="ArrowLeft"?(U.preventDefault(),Ht(Ba[(de-1+Ba.length)%Ba.length],!0)):U.key==="Home"?(U.preventDefault(),Ht(Ba[0],!0)):U.key==="End"&&(U.preventDefault(),Ht(Ba[Ba.length-1],!0))})}),Pt(),Xn(e)):m&&!h&&gt(),S=Kl(e)}function se(){const b=e.querySelector("main.au-group");if(!b)return;const k=aa();document.title=k.title,b.innerHTML=he(k.bodyHtml),W(b),h||gt()}async function J(b=!1){if(!(o||h)){h=!0,L=null,D=null,b?se():ie();try{const k=await t.getInvitationPreview(I);if(o)return;Wd(k,I)?(L=k,K=k.prefillName??""):D="temporary"}catch(k){if(o)return;if(!t.authCapabilities.has("invitation"))D="unavailable";else{const U=k&&typeof k=="object"&&"status"in k?k.status:void 0,de=k&&typeof k=="object"&&"code"in k?k.code:void 0;D=U===410||U===404&&de==="NOT_FOUND"?"invalid":"temporary"}}if(h=!1,se(),!(l||e.querySelector("footer")?.contains(document.activeElement))){if(!d&&L?.status==="pending"&&!L.accountExists){const k=fa(L),U=K.trim()?k?"#au-iv_sec":"#au-iv_pwd":"#au-iv_name";e.querySelector(U)?.focus({preventScroll:!0})}else if(b){const k=e.querySelector('[data-act="iv-retry"]')??e.querySelector("main h1");k?.tagName==="H1"&&(k.tabIndex=-1),k?.focus({preventScroll:!0})}}}}m&&I&&!c&&!v?J():(ie(),!m&&!c&&!v&&Oe.replace(/\D/g,"").length===9&&(ea(Oe),e.querySelector("#au-jn_name")?.focus({preventScroll:!0})))}function ap(e){const t=e.replace(/^#\/?/,"").split("?")[0]??"";return t==="login"||t==="register"||t==="join"||t==="apply"||t==="invite"}function np(e){const t=e.replace(/^#\/?/,""),[a="",o=""]=t.split("?"),s=new URLSearchParams(o);if(a==="invite")return{kind:"invite",inviteToken:(s.get("token")??"").trim()};if(a==="register"||a==="join"||a==="apply"){const l=s.get("tab");return{kind:"register",initialMode:a==="apply"||l==="apply"?"apply":"join",prefillCode:s.get("code")??void 0}}return{kind:"login"}}export{is as A,Br as F,Rr as P,Ha as a,Yd as b,Jd as c,ep as d,Qd as e,Xd as f,_e as g,Ja as h,ap as i,Gd as j,Pr as k,Ti as l,tp as m,np as p,El as r,sn as s,Kd as u,sa as w};
