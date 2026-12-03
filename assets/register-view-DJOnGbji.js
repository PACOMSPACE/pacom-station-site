import{P as jl,j as Fi,R as mo,n as In,e as Kn,h as Mr,B as Xt,k as _r,M as bo,z as Fr,a as Ws,b as Dr,g as Tr}from"./contracts-BmByTsdO.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const l of s)if(l.type==="childList")for(const i of l.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&o(i)}).observe(document,{childList:!0,subtree:!0});function a(s){const l={};return s.integrity&&(l.integrity=s.integrity),s.referrerPolicy&&(l.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?l.credentials="include":s.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function o(s){if(s.ep)return;s.ep=!0;const l=a(s);fetch(s.href,l)}})();const is={"sms-login":"短信登录尚未接通，请使用密码登录。","password-reset":"找回密码尚未接通。","register-join":"申请加入机构尚未接通。","org-application":"申请开通机构尚未接通。",invitation:"邀请加入尚未接通。"},zr="密码登录尚未接通。",Rr=[["password-email","电子邮箱"],["password-phone","手机号码"],["password-username","用户名"]];function Pr(e){const t=Rr.filter(([a])=>e.has(a)).map(([,a])=>a);return t.length<=1?t[0]:t.slice(0,-1).join("、")+"或"+t.at(-1)}const Br=new Set(jl.filter(e=>e!=="password-username"));function Gd(e){const t=e.get("X-PACOM-Auth-Capabilities");if(t===null)return e.get("X-PACOM-Auth-Profile")==="cloud-password"?new Set(["password-email","password-username"]):Br;const a=new Set(t.split(",").map(o=>o.trim()));return new Set(jl.filter(o=>a.has(o)))}let Zs;function Kd(e){Zs=e}const na={get persistent(){return Zs?.persistent??globalThis.localStorage},get tab(){return Zs?.tab??globalThis.sessionStorage}};function Xa(e,t,a){const o=e.floors.find(l=>l.id===a),s=o&&e.buildings.find(l=>l.id===o.buildingId);return!!s&&!t.allowedZoneIds?.length&&t.allowedFloorIds.includes(a)&&t.allowedBuildingIds.includes(s.id)&&t.allowedProjectIds.includes(s.projectId)}function El(e){const t=e.filter(a=>a.hardwareBinding).length;return t?`仍有 ${e.length} 台登记设备，其中 ${t} 台已绑定。请先解绑，再移除登记设备。`:e.length?`仍有 ${e.length} 台登记设备，移除设备后可删除。`:""}function ha(e){const t=typeof e=="object"&&e!==null&&"status"in e?e.status:void 0,a=typeof e=="object"&&e!==null&&"code"in e?String(e.code??""):"",o=e instanceof Error?e.message:String(e),s=o.replace(/^\s*(?:400|401|403|404|409|500)\s+[A-Z_]+:\s*/i,"").trim()||o;return typeof t=="number"?{status:t===403?"forbidden":"error",detail:s}:{status:a.toUpperCase()==="FORBIDDEN"||/^403\b|\bFORBIDDEN\b|无权/i.test(o)?"forbidden":"error",detail:s}}function ja(e,t,a){const o=a.allowedZoneIds?.length?new Set(a.allowedZoneIds):null;return e.filter(s=>!(s.floorId!==t||o&&(!s.logicalZoneId||!o.has(s.logicalZoneId))))}function si(e,t,a,o,s){if(!t.allowedFloorIds.includes(e))return{alarms:[],orders:[]};const l=!!t.allowedZoneIds?.length,i=new Set(ja(a,e,t).map(m=>m.id)),d=o.filter(m=>m.floorId===e&&(!l||i.has(m.deviceId))),g=new Set(d.map(m=>m.id));return{alarms:d,orders:s.filter(m=>m.floorId===e&&(!l||(m.deviceId?i.has(m.deviceId):!!(m.alarmId&&g.has(m.alarmId)))))}}function Ha(e,t){const a=e.projects.filter(m=>t.allowedProjectIds.includes(m.id)),o=new Set(a.map(m=>m.id)),s=e.buildings.filter(m=>o.has(m.projectId)&&t.allowedBuildingIds.includes(m.id)),l=new Set(s.map(m=>m.id)),i=e.floors.filter(m=>l.has(m.buildingId)&&t.allowedFloorIds.includes(m.id)),d=new Set(i.map(m=>m.id)),g=e.zones.filter(m=>d.has(m.floorId)&&(!t.allowedZoneIds?.length||t.allowedZoneIds.includes(m.id)));return{projects:a,buildings:s,floors:i,zones:g}}function n(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function Fs(e){return e.kind==="roof"?"rf":String(e.kind==="below"?-Math.abs(e.level):e.level)}const ho=e=>e.normalize("NFKC").toLowerCase().replace(/[\s/|｜·]+/gu,"");function xo(e){if(/^(rf|roof|屋顶层?|屋面层?)$/u.test(e))return"rf";const t=e.match(/^(b|地下|负|-)?(\d+)(?:f|楼|层)?$/u);if(t)return String(Number(t[2])*(t[1]?-1:1))}function Gs(e,t){const a=ho(e.names.at(-1));if(a===t)return!0;const o=xo(t);return e.level==="floor"&&o!==void 0&&(o===e.floorNumber||o===xo(a))}function Or(e,t){const a=e.names.slice(0,-1).map(ho);function o(l){let i=t;for(const d of l){if(!i.startsWith(d))return!1;i=i.slice(d.length).replace(/^\//,"")}return Gs(e,i)}function s(l){let i=t;for(const d of[...l].reverse()){if(!i.endsWith(d))return!1;i=i.slice(0,-d.length).replace(/\/$/,"")}return Gs(e,i)}return a.some((l,i)=>{const d=a.slice(i);return o(d)||s(d)})}function Nr(e){return e.flatMap((t,a)=>{const o=t.match(/(rf|roof|屋顶层?|屋面层?|(?:地下|负|b|-)?\d+(?:f|楼|层)?)$/u);if(!o)return[];const s=t.slice(0,o.index);return[{number:xo(o[0]),parents:[...e.slice(0,a),s,...e.slice(a+1)].filter(Boolean)}]})}function Ur(e,t){const a=t.normalize("NFKC").toLowerCase().trim().split(/[\s/|｜·]+/u).filter(Boolean);if(!a.length)return[];const o=a.join("/"),s=e.filter(m=>Gs(m,o));if(s.length)return s;const l=e.filter(m=>Or(m,o));if(l.length)return l;const i=a.join(""),d=m=>ho(m.names.at(-1)),g=e.some(m=>m.level==="floor")?Nr(a):[];return e.filter(m=>{const c=d(m),v=m.names.slice(0,-1).map(ho),$=v.join("");function y(I){const f=I.indexOf(v[0]??""),p=v[1];return f>=0&&p?I.every((S,L)=>L===f||(/^\d+$/.test(S)?p===S:p.includes(S))):I.every(S=>/^\d+$/.test(S)?v.includes(S):$.includes(S))}if(a.includes(c)&&y(a.filter(I=>I!==c)))return!0;if(g.length){if(m.level==="floor")return g.some(I=>(m.floorNumber===I.number||xo(c)===I.number)&&y(I.parents));if(xo(i)!==void 0)return!1}const x=ho(m.place??"");return c.includes(i)||x&&x.includes(i)?!0:a.length>1&&a.some(I=>c.includes(I)||x.includes(I))&&a.every(I=>c.includes(I)||$.includes(I)||x.includes(I))})}const Vr={"building-2":'<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>',"chart-column":'<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',"triangle-alert":'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',sparkles:'<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/>',"settings-2":'<path d="M20 7h-9"/><path d="M14 17H5"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/>',network:'<rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',"chevrons-up-down":'<path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',"chevron-left":'<path d="m15 18-6-6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',plus:'<path d="M5 12h14"/><path d="M12 5v14"/>',minus:'<path d="M5 12h14"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',"refresh-cw":'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',"arrow-left":'<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',star:'<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',check:'<path d="M20 6 9 17l-5-5"/>',menu:'<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',settings:'<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',"log-out":'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>',"panel-left":'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/>',"layout-dashboard":'<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',layers:'<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',"map-pin":'<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',list:'<path d="M3 12h.01"/><path d="M3 18h.01"/><path d="M3 6h.01"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M8 6h13"/>',"folder-kanban":'<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/><path d="M8 10v4"/><path d="M12 10v2"/><path d="M16 10v6"/>',waypoints:'<circle cx="12" cy="4.5" r="2.5"/><path d="m10.2 6.3-3.9 3.9"/><circle cx="4.5" cy="12" r="2.5"/><path d="M7 12h10"/><circle cx="19.5" cy="12" r="2.5"/><path d="m13.8 17.7 3.9-3.9"/><circle cx="12" cy="19.5" r="2.5"/>',plug:'<path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/>',calendar:'<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',zap:'<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',"shield-check":'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',"key-round":'<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',"more-horizontal":'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',pencil:'<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',"trash-2":'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>',upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',"clipboard-check":'<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>'};function Hr(e){return e>=20?"1.5":e>=16?"1.75":e>=14?"2":"2.25"}function _e(e,t=16,a=""){const o=Hr(t);return`<svg${a?` class="${a}"`:""} width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${o}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;">${Vr[e]}</svg>`}const fs="pacom.web.spaceScope.v1";function Wr(){try{if(na.tab){const e=na.tab.getItem(fs);if(e){const t=JSON.parse(e);if(t&&typeof t=="object"&&"level"in t)return t}}}catch{}return{level:"all-projects"}}let ls;function ln(){return ls??=Wr()}function on(e){ls=e;try{na.tab&&na.tab.setItem(fs,JSON.stringify(e))}catch{}return ls}function Zr(){try{return!!na.tab.getItem(fs)}catch{return!1}}function Di(){ls={level:"all-projects"};try{na.tab&&na.tab.removeItem(fs)}catch{}}function ii(e){if(e==="all")return{level:"all-projects"};const t=e.split(":");return t[0]==="project"&&t[1]?{level:"project",projectId:t[1]}:t[0]==="building"&&t[1]&&t[2]?{level:"building",projectId:t[1],buildingId:t[2]}:t[0]==="floor"&&t[1]&&t[2]&&t[3]?{level:"floor",projectId:t[1],buildingId:t[2],floorId:t[3]}:{level:"all-projects"}}function ra(e){switch(e.level){case"all-projects":return"all";case"project":return"project:"+e.projectId;case"building":return["building",e.projectId,e.buildingId].join(":");case"floor":return["floor",e.projectId,e.buildingId,e.floorId].join(":")}}function Gr(e){const t=Ha(e.tree,e.session.scope),a=e.maxGranularity??"floor",o=t.projects.map(x=>({key:"project:"+x.id,names:[x.name],level:"project",place:[x.province,x.city,x.address].filter(Boolean).join(" ")})),s=new Map(t.projects.map(x=>[x.id,x.name])),l=new Map(t.buildings.map(x=>[x.id,{key:["building",x.projectId,x.id].join(":"),names:[s.get(x.projectId),x.name],parent:"project:"+x.projectId,level:"building"}])),i=new Set(e.alarmFloorIds),d=a==="floor"?[...t.floors].sort((x,I)=>+(I.kind==="roof")-+(x.kind==="roof")||Number(Fs(I))-Number(Fs(x))).map(x=>{const I=l.get(x.buildingId);return{key:"floor:"+I.key.slice(9)+":"+x.id,names:[...I.names,x.name],parent:I.key,level:"floor",floorNumber:Fs(x),alarm:i.has(x.id)}}):[],g={key:"all",level:"all",names:["全部项目"]},m=[g,...o,...a==="project"?[]:l.values(),...d],c=new Map(m.map(x=>[x.key,x])),v=new Map;for(const x of m){if(!x.parent)continue;const I=v.get(x.parent);I?I.push(x):v.set(x.parent,[x])}const $=e.scope??ln();let y=ra($);return a==="project"&&$.level!=="all-projects"&&(y="project:"+$.projectId),a==="building"&&$.level==="floor"&&(y=["building",$.projectId,$.buildingId].join(":")),{choices:m,byKey:c,children:v,roots:[g,...o],selected:c.get(y)??g,granularity:a,projectCount:o.length}}function Ti({selected:e,byKey:t,children:a}){const o=t.get(e.parent??""),s=e.level==="project"?e.key:e.level==="building"?o?.key:o?.parent,l=e.level==="building"?e.key:e.level==="floor"?o?.key:"";return{project:s&&a.has(s)?s:"",building:l&&a.has(l)?l:"",column:e.level==="all"?"project":e.level,query:""}}function Ll(e,t){const a=m=>m.names.at(-1);function o(m,c=""){const v=n(m.key),$=m.key===e.selected.key,y=e.children.has(m.key),x=m.alarm?'<i class="pacom-elev-dot" role="img" aria-label="有告警" title="有告警"></i>':"";return`<div class="pacom-space-choice${$?" is-active":""}">
      <button type="button" class="pacom-space-pop-item" data-global-space-pick="${v}" aria-current="${$}" tabindex="-1"${y?' aria-keyshortcuts="ArrowRight"':""}>
        <span class="pacom-space-choice-copy"><span>${n(a(m))}${x}</span>${c?"<small>"+n(c)+"</small>":""}</span>
      </button>${y?`<button type="button" class="pacom-space-drill" data-space-browse="${v}" tabindex="-1" aria-expanded="false" aria-label="浏览${n(a(m))}的${m.level==="project"?"楼宇":"楼层"}">${_e("chevron-right",16)}</button>`:""}
    </div>`}if(t.query.trim()){const m=Ur(e.choices,t.query),c={all:"搜索结果",project:"项目",building:"楼宇",floor:"楼层"},v=m[0],$=v&&m.every(x=>x.level===v.level)?c[v.level]:"搜索结果",y=e.granularity==="project"?"未找到匹配项目":"未找到匹配空间";return`<div class="pacom-space-pop-col" data-search-results><div class="pacom-space-pop-label" role="status">${v?$+" "+m.length:y}</div>
      ${m.map(x=>o(x,x.names.slice(0,-1).join(" / ")||(x.place&&!a(x).includes(t.query.trim())?x.place:""))).join("")}</div>`}function s(m,c,v,$,y){const x=y?`<button type="button" class="pacom-space-back" data-space-back="${y}" aria-label="返回${y==="project"?"项目":"楼宇"}列表">${_e("chevron-left",14)}</button>`:"",I=$?`${n(a($))} ${_e("chevron-right",12)} `:"";return`<div class="pacom-space-pop-col" data-space-column="${m}" data-pane-path="${n($?.key??"root")}" ${t.column===m?"data-shown":""}>
      <div class="pacom-space-pop-label">${x}<span role="heading" aria-level="2">${I}${c}</span></div>${v.map(f=>o(f)).join("")}</div>`}const l=e.byKey.get(t.project),i=e.byKey.get(t.building),d=()=>s("project","项目",e.roots);if(!l||!e.children.has(l.key))return d();const g=s("building","楼宇",e.children.get(l.key),l,"project");return!i||i.parent!==l.key||!e.children.has(i.key)?d()+g:g+s("floor","楼层",e.children.get(i.key),i,"building")}function Kr(e,t,a){if(!t.projectCount)return"";const o=t.selected.names,s=o.join(" / "),l=o.map((d,g)=>g<o.length-1?`<span class="pacom-path-muted">${n(d)}</span>`:n(d)).join(" ｜ "),i=t.granularity==="project"?"搜索项目":t.granularity==="building"?"搜索项目或楼宇":"搜索项目、楼宇或楼层";return`${e.placement==="content"?"":'<span class="pacom-title-slash" aria-hidden="true">/</span>'}
    <div class="pacom-path-wrap" data-role="global-space-wrap">
      <button type="button" class="pacom-path-trigger" data-global-space-toggle="1" aria-expanded="${e.isOpen}" aria-haspopup="dialog" aria-label="查看范围，${n(s)}" title="${n(s)}">
        <span>${l}</span>${_e("chevron-down",16)}</button>
      ${e.isOpen?`<div popover="manual" class="pacom-space-popover pacom-path-popover" role="dialog" aria-label="${t.granularity==="project"?"切换项目":"切换空间"}" data-role="global-space-pop">
        <div class="pacom-space-pop-head">${_e("search",16)}<input name="globalSpaceSearch" autocomplete="off" data-global-space-search aria-label="${i}" placeholder="${i}" value="${n(a.query)}">
          <button type="button" class="pacom-space-clear" data-clear-space-search aria-label="清除搜索"${a.query?"":" hidden"}>清除</button><button type="button" class="pacom-space-close" data-close-space aria-label="关闭">${_e("x",16)}</button></div>
        <div class="pacom-space-pop-cols">${Ll(t,a)}</div></div>`:""}
    </div>`}function Xn(){let e,t,a=!1,o=!1,s=!1,l,i,d=null,g="",m;const c=new Map;let v,$=!1,y;function x(I){I?.querySelectorAll("[data-pane-path]").forEach(f=>{f.getClientRects().length&&c.set(f.dataset.panePath,f.scrollTop)})}return{deferWhileComposing(I){return!$||!i?.isConnected?!1:(y=I,!0)},render(I){v?.abort(),l=void 0,$=!1,y=void 0;const f=typeof document>"u"?null:document.activeElement,p=a&&I.isOpen?i:void 0;d&&f===d&&!I.isOpen&&(o=!0),p?x(p):c.clear();const S=p?.querySelector("[data-search-results]")?.scrollTop??0;if(c.set("results",S),g="",f&&p?.contains(f)){const L=["data-global-space-pick","data-space-browse","data-space-back","data-close-space","data-clear-space-search","data-global-space-search"].find(_=>f.hasAttribute(_));g=L?"["+L+'="'+CSS.escape(f.getAttribute(L)??"")+'"]':"[data-global-space-search]"}return i=void 0,m=a&&I.isOpen&&typeof HTMLInputElement<"u"&&f instanceof HTMLInputElement&&f.hasAttribute("data-global-space-search")?[f.selectionStart??0,f.selectionEnd??0]:void 0,e=Gr(I),!a||!I.isOpen?t=Ti(e):(t.project&&!e.children.has(t.project)||t.building&&!e.children.has(t.building))&&(t={...Ti(e),query:t.query}),a=I.isOpen,Kr(I,e,t)},bind(I,f){const p=I.querySelector("button.pacom-path-trigger");d=p,o&&p&&(p.focus({preventScroll:!0}),o=!1),p?.addEventListener("click",ne=>{ne.stopPropagation(),s=ne.detail===0,f.onToggle()});function S(ne){const W=ne.dataset.globalSpacePick;!W||!e?.byKey.has(W)||(o=a,l?.(!0),f.onPick(on(ii(W))))}function L(ne){ne.querySelectorAll("[data-global-space-pick]").forEach(W=>{W.addEventListener("click",ee=>{ee.stopPropagation(),S(W)})})}if(L(I),!a||!p)return;const _=I.querySelector('[data-role="global-space-pop"]'),K=_?.querySelector("[data-global-space-search]"),Y=_?.querySelector(".pacom-space-pop-cols");if(!_||!K||!Y)return;i=_,_.toggleAttribute("data-keyboard-focus",s),v=new AbortController;const{signal:Q}=v;function oe(){$=!1;const ne=y;y=void 0,ne&&queueMicrotask(()=>{I.isConnected&&ne()})}function V(ne=!1){Q.aborted||(v?.abort(),l=void 0,a=!1,i=void 0,f.onDismiss(),oe(),_.remove(),p.setAttribute("aria-expanded","false"),ne&&p.focus({preventScroll:!0}))}l=V,_.addEventListener("pointerdown",()=>{s=!1,_.removeAttribute("data-keyboard-focus")});const se=_.querySelector("[data-clear-space-search]");let ve;function Le(){const ne=p.getBoundingClientRect(),W=window.visualViewport,ee=W?.width??innerWidth,Ve=W?.height??innerHeight,$e=W?.offsetLeft??0,Z=W?.offsetTop??0;if(ne.bottom<=Z||ne.top>=Z+Ve||ne.right<=$e||ne.left>=$e+ee){V();return}const M=Math.max(0,ee-16),fe=Math.min(M,Y.children.length>1&&M>=520?640:400),Re=Z+Ve-ne.bottom-14,re=ne.top-Z-14,Ce=Re<220&&re>Re,we=M<520;ve!==we&&(ve=we,_.toggleAttribute("data-narrow",we),Y.querySelectorAll("[data-space-browse]").forEach(We=>{const Pe=We.dataset.spaceBrowse;We.setAttribute("aria-expanded",String(!we&&!t.query.trim()&&(Pe===t.project||Pe===t.building)))})),_.style.width=fe+"px",_.style.maxHeight=Math.max(0,Ce?re:Re)+"px";const Xe=(!W||W.scale===1)&&CSS.supports("left","anchor(--pacom-space-trigger left)");_.style.left=Xe?`clamp(8px, anchor(--pacom-space-trigger left), calc(100vw - ${fe+8}px))`:Math.max($e+8,Math.min(ne.left,$e+ee-fe-8))+"px",_.style.top=(Ce?ne.top-6-_.offsetHeight:ne.bottom+6)+"px"}function ue(ne=Y){return[...ne.querySelectorAll(".pacom-space-pop-item")].filter(W=>W.getClientRects().length)}function je(ne,W=!1){if(!ne)return;Y.querySelectorAll('.pacom-space-pop-item[tabindex="0"]').forEach(Z=>{Z.tabIndex=-1}),ne.tabIndex=0,W&&ne.focus({preventScroll:!0});const ee=ne.closest(".pacom-space-pop-col"),Ve=ne.getBoundingClientRect(),$e=ee.getBoundingClientRect();Ve.top<$e.top?ee.scrollTop+=Ve.top-$e.top:Ve.bottom>$e.bottom&&(ee.scrollTop+=Ve.bottom-$e.bottom)}function Ne(){for(const ne of Y.querySelectorAll(".pacom-space-pop-col")){const W=c.get(ne.dataset.panePath??"results");W!==void 0&&(ne.scrollTop=W)}}function de(ne=!1,W){x(_),Y.innerHTML=Ll(e,t),ve=void 0,se.hidden=!t.query,L(Y),Le(),Ne();const ee=ue(),Ve=W&&ee.find($e=>$e.dataset.globalSpacePick===W)||ne&&ee.find($e=>$e.closest("[data-shown]"))||ee.find($e=>$e.getAttribute("aria-current")==="true")||ee[0];je(Ve,ne)}function ke(ne){if(e.children.has(ne.key)){if(K.value=t.query="",ne.level==="project")t.project=ne.key,t.building="",t.column="building";else if(ne.level==="building")t.project=ne.parent,t.building=ne.key,t.column="floor";else return;de(!0)}}function z(ne){const W=ne==="project"?t.project:t.building;t.column=ne,t.building="",ne==="project"&&(t.project=""),de(!0,W)}_.showPopover?.(),Le();const q=ue();if(je(q.find(ne=>ne.getAttribute("aria-current")==="true")??q[0]),Ne(),g){const ne=_.querySelector(g);ne?.matches(".pacom-space-pop-item")&&ne.getClientRects().length?je(ne,!0):(ne?.getClientRects().length?ne:K).focus({preventScroll:!0})}m&&K.setSelectionRange(...m);function O(){!$&&t.query!==K.value&&(t.query=K.value,de())}K.addEventListener("compositionstart",()=>{$=!0}),K.addEventListener("compositionend",()=>{oe(),O()}),K.addEventListener("input",O),_.addEventListener("click",ne=>{ne.stopPropagation();const W=ne.target.closest("button");if(!W)return;if(W.hasAttribute("data-close-space"))return V(!0);if(W.hasAttribute("data-clear-space-search")){K.value=t.query="",de(),K.focus();return}const ee=W.dataset.spaceBack;if(ee==="project"||ee==="building")return z(ee);const Ve=e.byKey.get(W.dataset.spaceBrowse??"");Ve&&ke(Ve)}),_.addEventListener("keydown",ne=>{if(ne.isComposing||$||ne.keyCode===229)return;if(["Tab","ArrowLeft","ArrowRight","ArrowDown","ArrowUp","Home","End"].includes(ne.key)&&(s=!0,_.setAttribute("data-keyboard-focus","")),ne.key==="Escape"||ne.key==="Tab"&&ne.shiftKey&&ne.target===K){ne.preventDefault(),ne.stopPropagation(),V(!0);return}const W=ne.target;if(W===K){if(ne.key==="Enter"&&t.query.trim()){const Re=ue();Re.length===1&&(ne.preventDefault(),S(Re[0]));return}if(ne.key!=="ArrowDown"&&ne.key!=="ArrowUp")return}const ee=W.closest(".pacom-space-choice")?.querySelector("[data-global-space-pick]"),Ve=W.closest(".pacom-space-pop-col");if(ne.key==="ArrowRight"&&ee){const Re=e.byKey.get(ee.dataset.globalSpacePick);Re&&e.children.has(Re.key)&&(ne.preventDefault(),ke(Re));return}if(ne.key==="ArrowLeft"&&Ve&&!t.query){const Re=Ve.dataset.spaceColumn==="floor"?"building":Ve.dataset.spaceColumn==="building"?"project":void 0;Re&&(ne.preventDefault(),z(Re));return}if(!["ArrowDown","ArrowUp","Home","End"].includes(ne.key))return;const $e=ue(Ve??Y);if(!$e.length)return;ne.preventDefault();const Z=ee?$e.indexOf(ee):-1,M=$e.length-1,fe=ne.key==="Home"?0:ne.key==="End"?M:ne.key==="ArrowDown"?Math.min(M,Z+1):Z<0?M:Math.max(0,Z-1);je($e[fe],!0)});const P=ne=>{ne.target instanceof Node&&!_.contains(ne.target)&&!p.contains(ne.target)&&V()};document.addEventListener("focusin",P,{signal:Q}),document.addEventListener("pointerdown",P,{capture:!0,signal:Q});const G=()=>{if(Le(),!Q.aborted&&!ue().some(ne=>ne.tabIndex===0)){const ne=ue();je(ne.find(W=>W.getAttribute("aria-current")==="true")??ne[0],!!Y.contains(document.activeElement))}};window.addEventListener("resize",G,{signal:Q}),document.addEventListener("transitionend",ne=>{!_.contains(ne.target)&&["width","padding","padding-left","margin-left","grid-template-columns","transform"].includes(ne.propertyName)&&G()},{capture:!0,signal:Q}),window.visualViewport?.addEventListener("resize",G,{signal:Q}),window.visualViewport?.addEventListener("scroll",Le,{signal:Q}),document.addEventListener("scroll",ne=>{_.contains(ne.target)||Le()},{capture:!0,signal:Q});const ye=new IntersectionObserver(ne=>{ne.some(W=>!W.isIntersecting)&&V()});ye.observe(p);const Me=new MutationObserver(()=>{_.isConnected||v?.abort()});Me.observe(I.ownerDocument.body,{childList:!0,subtree:!0}),Q.addEventListener("abort",()=>{Me.disconnect(),ye.disconnect()},{once:!0})}}}function Yr(e){const t=new Map,a=2e3,o=()=>t.clear(),s=(i,d)=>{const g=t.get(i);if(g&&g.expiresAt>Date.now())return g.promise;const m={promise:d(),expiresAt:1/0};return t.set(i,m),m.promise.then(()=>{m.expiresAt=Date.now()+a},()=>{t.get(i)===m&&t.delete(i)}),m.promise};return{adapter:new Proxy(e,{get(i,d,g){if(d==="subscribeFloorEvents")return(c,v,$,y)=>i.subscribeFloorEvents(c,x=>((x.type==="telemetry.updated"||x.type==="device.connectivity")&&t.delete(`getFloorDevices:${c}`),x.type==="alarm.changed"&&(t.delete(`listAlarms:${c}`),t.delete(`listWorkOrders:${c}`)),v(x)),()=>{t.delete(`getFloorDevices:${c}`),t.delete(`listAlarms:${c}`),t.delete(`listWorkOrders:${c}`),$?.()},y);if(d==="getSpatialTree")return()=>s("getSpatialTree",()=>i.getSpatialTree());if(d==="getFloorDevices")return c=>s(`getFloorDevices:${c}`,()=>i.getFloorDevices(c));if(d==="listAlarms")return c=>s(`listAlarms:${c}`,()=>i.listAlarms(c));if(d==="listWorkOrders")return c=>s(`listWorkOrders:${c}`,()=>i.listWorkOrders(c));const m=Reflect.get(i,d,g);if(typeof m=="function"){const c=String(d),v=c.startsWith("get")||c.startsWith("list")||c.startsWith("subscribe")||c.startsWith("preview");return(...$)=>{v||o();const y=m.apply(i,$);return!v&&y instanceof Promise?y.finally(o):y}}return m}}),clear:o}}const ko=new WeakMap;function rs(e,t){const a=document.activeElement,o=a&&ko.get(a);return!o||!e.contains(a)?!1:(o.redraw=t,!0)}function Cl(e){const t=ko.get(e);ko.delete(e),t?.redraw&&queueMicrotask(()=>{e.isConnected&&t.redraw?.()})}function Xr(e){if(e){e.addEventListener("pointerdown",()=>{ko.set(e,{})});for(const t of["pointerup","pointercancel","lostpointercapture","blur"])e.addEventListener(t,()=>{setTimeout(()=>Cl(e),0)})}}function Ua(e,t){if(!e)return;let a=!1,o;const s=l=>{a||l.isComposing||o===e.value||(o=e.value,t(l))};e.addEventListener("compositionstart",()=>{a=!0,ko.set(e,{})}),e.addEventListener("compositionend",l=>{a=!1,Cl(e),s(l)}),e.addEventListener("input",s)}const ql=".pacom-tabs, .au-mode-seg, .dep-rail-list, .pacom-dock-modes",Jr=[[0,0],[40,.0859],[50,.1482],[60,.2198],[70,.3395],[80,.4408],[90,.5707],[100,.6652],[110,.7499],[120,.7996],[140,.872],[160,.9095],[180,.9364],[220,.9684],[280,.9916],[365,1]],zi=365,Qr=':scope > button:is([aria-selected="true"],[aria-pressed="true"])';function Al(e,t){const a=e.getBoundingClientRect(),o=t.getBoundingClientRect();return{x:a.left-o.left+t.scrollLeft,y:a.top-o.top+t.scrollTop,width:a.width,height:a.height}}function cs(e){return e.id||JSON.stringify(e.dataset)}function Ml(e){const t=new Map;for(const a of e.querySelectorAll(ql)){const o=a.getAttribute("aria-label"),s=a.querySelector(":scope > button > .pacom-pill-surface");if(!o||!s)continue;const l=document.activeElement;t.set(o,{surface:s,button:cs(s.parentElement),bounds:Al(s,a),focused:l instanceof HTMLButtonElement&&l.parentElement===a?cs(l):void 0,scrollLeft:a.scrollLeft})}return t}function Yn(e,t=Ml(e)){for(const a of e.querySelectorAll(ql)){const o=a.querySelector(Qr);if(!o)continue;const s=t.get(a.getAttribute("aria-label")??""),l=s?.surface??document.createElement("span");if(l.className="pacom-pill-surface",l.setAttribute("aria-hidden","true"),l.parentElement!==o&&o.prepend(l),s&&a.getAttribute("role")==="group"&&(a.scrollLeft=s.scrollLeft,s.focused&&[...a.querySelectorAll(":scope > button")].find(y=>cs(y)===s.focused)?.focus({preventScroll:!0})),!s||s.button===cs(o))continue;l.getAnimations?.().forEach($=>$.cancel());const i=s.bounds,d=Al(l,a);if(!i.width||!d.width||!l.animate||window.matchMedia("(prefers-reduced-motion: reduce)").matches)continue;const g=i.x-d.x,m=i.y-d.y,c=d.width-i.width-g,v=d.height-i.height-m;l.animate(Jr.map(([$,y])=>({offset:$/zi,left:g*(1-y)+"px",right:c*(1-y)+"px",top:m*(1-y)+"px",bottom:v*(1-y)+"px"})),{duration:zi,composite:"add"})}}typeof customElements<"u"&&!customElements.get("pacom-workspace-body")&&customElements.define("pacom-workspace-body",class extends HTMLElement{resize;frame=0;wide=[];main;connectedCallback(){const e=this.querySelector("main");if(!e||typeof ResizeObserver>"u")return;this.main=e;const t=[...e.querySelectorAll(".pacom-table-wrap > table.pacom-table")].filter(o=>o.tHead);if(!t.length)return;const a=()=>{this.wide=[];for(const o of t){const s=o.parentElement,l=o.getBoundingClientRect().width>s.clientWidth+.5;if(s.dataset.tableWidth=l?"wide":"fit",l){const i=o.closest(".pacom-subnav-main"),d=i&&getComputedStyle(i).overflowY==="auto"?i:e;this.wide.push({table:o,pane:d})}else o.tHead.style.removeProperty("--table-head-shift")}this.positionHeads()};this.resize=new ResizeObserver(a);for(const o of t)this.resize.observe(o),this.resize.observe(o.parentElement);this.resize.observe(e),a(),e.addEventListener("scroll",this.onScroll,{capture:!0,passive:!0})}positionHeads(){const e=this.main.getBoundingClientRect().top+this.main.clientTop;for(const{table:t,pane:a}of this.wide){const o=t.getBoundingClientRect(),s=t.tHead,l=Math.max(e,a.getBoundingClientRect().top+a.clientTop),i=Math.max(0,Math.min(l-o.top,o.height-s.offsetHeight));s.style.setProperty("--table-head-shift",i+"px")}}onScroll=e=>{this.frame||!this.wide.length||e.target!==this.main&&!this.wide.some(({pane:t})=>t===e.target)||(this.frame=requestAnimationFrame(()=>{this.frame=0,this.positionHeads()}))};disconnectedCallback(){this.resize?.disconnect(),this.main?.removeEventListener("scroll",this.onScroll,!0),cancelAnimationFrame(this.frame)}});const Ri=".pacom-home-directory-body, .pacom-subnav-main, .pacom-subnav-layout .pacom-left-pane > .pacom-list, .pacom-table-wrap";function Pi(e){if(e.dataset.scrollPane)return e.dataset.scrollPane;const t=e.querySelector(":scope > table > thead");return t?"table:"+t.textContent?.trim():e.className}function ec(e,t){if(!e||e.dataset.scrollKey!==t)return;const a=e.scrollTop,o=new Map;for(const s of e.querySelectorAll(Ri))(s.scrollLeft||s.scrollTop)&&o.set(Pi(s),{top:s.scrollTop,left:s.scrollLeft});return s=>{for(const l of s.querySelectorAll(Ri)){const i=o.get(Pi(l));i&&l.scrollTo(i)}s.scrollTop=a}}const Ia={home:"首页",analysis:"数据分析",alarms:"告警工单",scenes:"场景",settings:"运行设置",deployment:"系统部署",account:"机构与账户"};function Aa(e,t,a){const o=Ia[t],s=JSON.stringify(a.scrollContext??[]),l=ec(e.querySelector(`#${t}-content`),s),i=e.querySelector(`#${t}-content`)?Ml(e):new Map,d=document.activeElement,g=d?.closest('[role="tablist"]'),m=g&&e.contains(g)?{label:g.getAttribute("aria-label"),index:[...g.querySelectorAll(_l)].indexOf(d)}:void 0,c=d?.closest(".pacom-unified-rail button[aria-current]")&&e.contains(d),v=t==="deployment"?"部署正文":o+"正文";e.innerHTML=`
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
    ${a.dialogs??""}`;const $=e.querySelector(`#${t}-content`);$&&($.dataset.scrollKey=s,l?.($)),tc(e,m),Yn(e,i);const y=e.querySelector(".pacom-unified-rail"),x=y?.querySelector('[aria-current="true"]');y?.addEventListener("focusin",I=>{I.target instanceof HTMLElement&&ds(y,I.target,!0)}),y&&x&&(c&&x.focus({preventScroll:!0}),ds(y,x,!0)),e.querySelector(".pacom-header-meta")?.dispatchEvent(new Event("pacom-workspace-header",{bubbles:!0}))}function ds(e,t,a=!1){const o=e.scrollWidth>e.clientWidth,s=a&&e.scrollHeight>e.clientHeight;if(!o&&!s)return;const l=e.getBoundingClientRect(),i=t.getBoundingClientRect(),d=a?parseFloat(getComputedStyle(e).paddingLeft):0,g=(m,c,v,$)=>m<v?m-v:Math.max(0,c-$);if(o){const m=l.left+e.clientLeft;e.scrollLeft+=g(i.left,i.right,m+d,m+e.clientWidth-d)}if(s){const m=l.top+e.clientTop;e.scrollTop+=g(i.top,i.bottom,m+d,m+e.clientHeight-d)}}const _l='button[role="tab"]:not(:disabled)';function tc(e,t){for(const a of e.querySelectorAll('[role="tablist"]')){const o=[...a.querySelectorAll(_l)],s=g=>o.forEach(m=>{m.tabIndex=m===g?0:-1}),l=o.find(g=>g.getAttribute("aria-selected")==="true")??o[0],i=t&&t.index>=0&&t.label===a.getAttribute("aria-label"),d=i&&o[t.index]||l;s(d),d&&(i&&d.focus({preventScroll:!0}),ds(a,d)),a.addEventListener("focusout",g=>{(!(g.relatedTarget instanceof Node)||!a.contains(g.relatedTarget))&&s(o.find(m=>m.getAttribute("aria-selected")==="true")??l)}),a.addEventListener("keydown",g=>{const m=o.indexOf(g.target);if(m<0||g.altKey||g.ctrlKey||g.metaKey)return;let c;switch(g.key){case"ArrowLeft":c=(m+o.length-1)%o.length;break;case"ArrowRight":c=(m+1)%o.length;break;case"Home":c=0;break;case"End":c=o.length-1;break;default:return}g.preventDefault(),s(o[c]);const v=o[c];v&&(v.focus({preventScroll:!0}),ds(a,v))})}}const Ds=["org_admin","project_admin","operator","space_user"],ac=[{module:"首页与设备控制",org_admin:{text:"机构全范围读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"授权范围读写",tone:"online"},space_user:{text:"授权空间可控",tone:"online"}},{module:"数据分析与报表导出",org_admin:{text:"查看与导出",tone:"online"},project_admin:{text:"查看与导出",tone:"online"},operator:{text:"查看与导出",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"告警工单与运维工单",org_admin:{text:"处置与派单",tone:"online"},project_admin:{text:"处置与派单",tone:"online"},operator:{text:"处置与派单",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"场景与快捷场景",org_admin:{text:"编排与执行",tone:"online"},project_admin:{text:"编排与执行",tone:"online"},operator:{text:"执行与编排",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"运行设置（日历/能耗/保护）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"系统部署（项目/设备/拓扑）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"成员管理与限时提权审批",org_admin:{text:"机构级管理与审批",tone:"accent"},project_admin:{text:"项目内管理与审批",tone:"accent"},operator:{text:"仅查看本人提权",tone:"neutral"},space_user:{text:"不可见",tone:"neutral"}},{module:"安全与操作审计日志（SR 6.1）",org_admin:{text:"只读查阅（防篡改）",tone:"accent"},project_admin:{text:"只读查阅（防篡改）",tone:"accent"},operator:{text:"无权访问",tone:"neutral"},space_user:{text:"无权访问",tone:"neutral"}}];function mt(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function Ts(e){return e?e.slice(0,16).replace("T"," "):"—"}function Uo(e){return e==="deployment"?"系统部署":"运行设置"}async function nc(e,t,a,o,s){const l=a.scope.canManageMembers,i=a.scope.canGrantOverride,d=a.scope.canViewAuditLogs,g=i||a.role==="operator",m=a.scope.deploymentAccess==="project-directory",c=!m&&a.role!=="space_user";let v="profile";const $=t.mode==="live";let y=[],x=[],I=[],f={state:"loaded"},p={state:"loaded"},S={state:"loaded"};function L($e,Z){const{status:M,detail:fe}=ha($e);return M==="forbidden"?{state:"forbidden",message:`无权查看${Z}（403）`}:{state:"error",message:`${Z}加载失败：${fe}`}}let _="",K="all",Y="all",Q="all",oe=!1,V=!1,se="",ve=a.displayName,Le=a.role==="org_admin"?"机构负责人":a.role==="project_admin"?"项目负责人":a.role==="operator"?"运行值守工程师":"园区空间用户",ue=$?"":"138-0013-8072",je="",Ne="";const de={profile:{label:"个人资料",icon:"user",subtitle:"管理个人联系信息、查看当前角色与空间授权范围，以及本人正在生效的临时提权。"},members:{label:"成员管理",icon:"users",subtitle:"严格落实唯一账号与独立认证（SR 1.1），按 4 级角色与空间范围维护机构成员。"},roles:{label:"角色权限",icon:"shield-check",subtitle:"遵循 IEC 62443-3-3 与等保 2.0 最小权限原则，写权限与读权限严格隔离。"},overrides:{label:"限时提权",icon:"key-round",subtitle:"按 IEC 62443-3-3 SR 2.1 RE 3 为运营人员授予限时修改权，必须记录审批人与事由，到期自动收回。"},audit:{label:"审计日志",icon:"file-text",subtitle:"按 SR 6.1 仅授权管理员只读访问，防篡改记录所有登录、控制、配置变更与越权拦截事件。"}};async function ke($e){const[Z,M,fe,Re]=await Promise.allSettled([$e?t.getSession():Promise.resolve(null),c?t.listOrgMembers():Promise.resolve([]),g?t.listOverrides():Promise.resolve([]),d?t.listAuditLogs():Promise.resolve([])]);M.status==="fulfilled"?(y=M.value,f={state:"loaded"}):(y=[],f=L(M.reason,"成员列表")),fe.status==="fulfilled"?(x=fe.value,p={state:"loaded"}):(x=[],p=L(fe.reason,"限时提权记录")),Re.status==="fulfilled"?(I=Re.value,S={state:"loaded"}):(I=[],S=L(Re.reason,"审计日志")),$e&&Z.status==="fulfilled"&&Z.value&&(a=Z.value,o(Z.value))}async function z(){await ke(!0),ee()}await ke(!1);function q(){const $e=["profile"];return c&&$e.push("members","roles"),g&&$e.push("overrides"),d&&$e.push("audit"),`
      <nav class="pacom-unified-rail" aria-label="机构与账户菜单">
          ${$e.map(Z=>{const M=de[Z],fe=Z==="overrides"?x.filter(Re=>Re.status==="active").length:0;return`
                <button type="button" class="pacom-unified-item" aria-current="${v===Z}" data-anav="${Z}">
                  ${_e(M.icon,16)}
                  <span>${M.label}</span>
                  ${fe>0?`<span class="pacom-badge pacom-badge--accent" style="margin-left:auto;">${fe}</span>`:""}
                </button>`}).join("")}
      </nav>
    `}function O(){return v==="members"&&l?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-invite="1">+ 邀请成员</button>':v==="overrides"&&i?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-grant="1">+ 授予限时提权</button>':v==="audit"?'<span class="pacom-badge pacom-badge--neutral">只读防篡改 ｜ SR 6.1</span>':""}function P(){const $e=a.scope.activeOverrides.filter(M=>M.status==="active"),Z=a.scope.allowedZoneIds?.length?`授权 ${a.scope.allowedFloorIds.length} 个楼层 ｜ ${a.scope.allowedZoneIds.length} 个指定功能区`:`授权 ${a.scope.allowedProjectIds.length} 个项目 ｜ ${a.scope.allowedBuildingIds.length} 栋楼宇 ｜ ${a.scope.allowedFloorIds.length} 个楼层`;return`
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">个人资料与联系方式</h2>
          <span class="pacom-badge pacom-badge--accent">${mt(a.roleLabel)}</span>
        </div>
        ${$?`<div class="pacom-settings-card" data-role="profile-readonly">
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">唯一身份与账号编号</span>
                    <span class="pacom-setting-desc">账号编号：${mt(a.userId)}（独立实名账号，禁止共用）</span>
                  </div>
                  <div class="pacom-setting-control">
                    <span style="font-weight:500;">${mt(a.displayName)}</span>
                  </div>
                </div>
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">所属机构与资料维护</span>
                    <span class="pacom-setting-desc">个人联系信息由所属机构账号中心统一维护，此处仅作只读核对。</span>
                  </div>
                  <span class="pacom-badge pacom-badge--neutral">${mt(a.orgName??"暂无机构信息")}</span>
                </div>
              </div>`:`<form class="pacom-settings-card" data-role="profile-form">
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">唯一身份与职务</span>
                    <span class="pacom-setting-desc">账号编号：${mt(a.userId)}（独立实名账号，禁止共用）</span>
                  </div>
                  <div class="pacom-setting-control" style="flex-wrap:wrap;">
                    <input class="pacom-input" style="width:140px;" name="displayName" value="${mt(ve)}" aria-label="显示姓名" required />
                    <input class="pacom-input" style="width:170px;" name="jobTitle" value="${mt(Le)}" aria-label="岗位职务" />
                  </div>
                </div>
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">告警接收手机号</span>
                    <span class="pacom-setting-desc">用于接收重要告警短信与审批通知</span>
                  </div>
                  <div class="pacom-setting-control">
                    <input class="pacom-input" style="width:170px;" name="phone" value="${mt(ue)}" placeholder="138-xxxx-xxxx" aria-label="手机号" />
                    <button type="submit" class="pacom-btn pacom-btn--primary">保存资料</button>
                  </div>
                </div>
              </form>`}
      </section>

      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">当前权限与空间范围</h2>
          <span class="pacom-row-sub">${mt(Z)}</span>
        </div>
        <div class="pacom-settings-card">
          <div class="pacom-setting-row">
            <div class="pacom-setting-meta">
              <span class="pacom-setting-title">角色职责</span>
              <span class="pacom-setting-desc">${mt(m?"按云平台授权查看项目和空间目录。":Fi[a.role])}</span>
            </div>
            <span class="pacom-badge pacom-badge--online">${mt(a.roleLabel)}</span>
          </div>
          <div class="pacom-setting-row">
            <div class="pacom-setting-meta">
              <span class="pacom-setting-title">当前写权限状态</span>
              <span class="pacom-setting-desc">写权限独立授予，绝不隐含在只读访问中</span>
            </div>
            <div class="pacom-setting-control" style="flex-wrap:wrap;">
              <span class="pacom-badge ${a.scope.canControlDevices?"pacom-badge--online":"pacom-badge--neutral"}">设备控制：${a.scope.canControlDevices?"允许":"无"}</span>
              ${m?`<span class="pacom-badge pacom-badge--neutral">项目资料：${a.scope.projectProfileWriteIds?.length?"可编辑 "+a.scope.projectProfileWriteIds.length+" 个项目的名称与说明":"只读"}</span>`:a.role==="space_user"?'<span class="pacom-badge pacom-badge--neutral">配置与管理模块：不可见</span>':`<span class="pacom-badge ${a.scope.canEditSettings?"pacom-badge--online":"pacom-badge--warning"}">运行设置：${a.scope.canEditSettings?"可改":"只读"}</span>
                     <span class="pacom-badge ${a.scope.canEditDeployment?"pacom-badge--online":"pacom-badge--warning"}">系统部署：${a.scope.canEditDeployment?"可改":"只读"}</span>`}
            </div>
          </div>
          ${$e.length>0?$e.map(M=>`
                    <div class="pacom-setting-row">
                      <div class="pacom-setting-meta">
                        <span class="pacom-setting-title">生效中的限时提权：${mt(Uo(M.module))}（${M.durationHours}h）</span>
                        <span class="pacom-setting-desc">审批人：${mt(M.approvedBy)} ｜ 到期时间：${mt(Ts(M.expiresAt))} ｜ 事由：${mt(M.reason)}</span>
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
    `}function G(){if(f.state!=="loaded")return`<div class="pacom-alert-banner" role="alert" data-role="members-load-error">${mt(f.message??"成员列表加载失败")}</div>`;const $e=_.trim().toLowerCase(),Z=y.filter(M=>K!=="all"&&M.role!==K?!1:$e?`${M.displayName} ${M.email} ${M.roleLabel} ${M.scopeSummary}`.toLowerCase().includes($e):!0);return`
      <div class="pacom-log-toolbar">
        <div class="pacom-log-filters">
          <input class="pacom-input" name="memberSearch" style="width:240px;" data-member-search placeholder="搜索成员姓名或授权范围…" value="${mt(_)}" aria-label="搜索机构成员" />
          <select class="pacom-select" name="memberRoleFilter" data-role-filter aria-label="按角色筛选">
            <option value="all" ${K==="all"?"selected":""}>全部角色（${y.length}）</option>
            ${Ds.map(M=>`<option value="${M}" ${K===M?"selected":""}>${mt(mo[M])}</option>`).join("")}
          </select>
        </div>
        <span class="pacom-row-sub">显示 ${Z.length} / ${y.length} 人</span>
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
              ${Z.length===0?'<tr><td colspan="4"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>无匹配成员</strong><span>可调整搜索关键词或角色筛选。</span></div></td></tr>':Z.map(M=>`
                        <tr>
                          <td>
                            <div style="display:flex; align-items:center; gap:10px;">
                              <span class="pacom-pop-avatar">${mt(M.displayName.slice(0,1))}</span>
                              <div>
                                <div style="font-weight:450;">${mt(M.displayName)}</div>
                                ${l?`<div class="pacom-row-sub">${mt(M.email)}</div>`:""}
                              </div>
                            </div>
                          </td>
                          <td><span class="pacom-badge ${M.role==="org_admin"||M.role==="project_admin"?"pacom-badge--accent":"pacom-badge--neutral"}">${mt(M.roleLabel)}</span></td>
                          <td><span class="pacom-row-sub">${mt(M.scopeSummary)}</span></td>
                          <td>
                            <span class="pacom-badge ${M.status==="active"?"pacom-badge--online":"pacom-badge--neutral"}">
                              ${M.status==="active"?"正常":M.status==="invited"?"邀请中":"已停用"}
                            </span>
                          </td>
                        </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `}function ye(){return`
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">四级标准角色说明</h2>
          <span class="pacom-row-sub">IEC 62443-3-3 SR 2.1 RE 2 ｜ 最小权限与职责分离</span>
        </div>
        <div class="pacom-settings-card">
          ${Ds.map($e=>{const Z=f.state==="loaded"?y.filter(M=>M.role===$e).length+" 人":f.state==="forbidden"?"无权查看人数":"人数读取失败";return`
              <div class="pacom-setting-row">
                <div class="pacom-setting-meta">
                  <span class="pacom-setting-title">${mt(mo[$e])}</span>
                  <span class="pacom-setting-desc">${mt(Fi[$e])}</span>
                </div>
                <span class="pacom-badge pacom-badge--neutral">${Z}</span>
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
                ${ac.map($e=>`
                  <tr>
                    <td><strong style="font-weight:450;">${mt($e.module)}</strong></td>
                    <td><span class="pacom-badge pacom-badge--${$e.org_admin.tone}">${mt($e.org_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${$e.project_admin.tone}">${mt($e.project_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${$e.operator.tone}">${mt($e.operator.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${$e.space_user.tone}">${mt($e.space_user.text)}</span></td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `}function Me(){return p.state!=="loaded"?`<div class="pacom-alert-banner" role="alert" data-role="overrides-load-error">${mt(p.message??"限时提权记录加载失败")}</div>`:`
      <div class="pacom-kpi-strip pacom-kpi-strip--3" role="region" aria-label="限时提权统计">
        <div class="pacom-kpi-cell">
          <span class="pacom-kpi-label">当前生效提权</span>
          <div class="pacom-kpi-value">${x.filter(Z=>Z.status==="active").length}<span class="pacom-kpi-unit">条</span></div>
          <span class="pacom-kpi-delta">到期自动收回，无需人工盯守</span>
        </div>
        <div class="pacom-kpi-cell">
          <span class="pacom-kpi-label">可选有效期窗口</span>
          <div class="pacom-kpi-value">2 / 8 / 24<span class="pacom-kpi-unit">小时</span></div>
          <span class="pacom-kpi-delta">严格遵循 IEC 62443-3-3 SR 2.1 RE 3</span>
        </div>
        <div class="pacom-kpi-cell">
          <span class="pacom-kpi-label">累计审批记录</span>
          <div class="pacom-kpi-value">${x.length}<span class="pacom-kpi-unit">条</span></div>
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
                ${x.length===0?`<tr><td colspan="${i?6:5}"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>暂无限时提权记录</strong><span>${i?"点击右上角「+ 授予限时提权」为运营人员按需开启限时修改权。":"当前无需临时提权，「运行设置」与「系统部署」保持默认只读。"}</span></div></td></tr>`:x.map(Z=>`
                          <tr>
                            <td><strong style="font-weight:450;">${mt(Z.targetUserName)}</strong></td>
                            <td><span class="pacom-badge pacom-badge--accent">${mt(Uo(Z.module))}</span></td>
                            <td>
                              <div>${Z.durationHours} 小时</div>
                              <div class="pacom-row-sub">至 ${mt(Ts(Z.expiresAt))}</div>
                            </td>
                            <td>
                              <div>${mt(Z.approvedBy)}</div>
                              <div class="pacom-row-sub">${mt(Z.reason)}</div>
                            </td>
                            <td>
                              <span class="pacom-badge ${Z.status==="active"?"pacom-badge--online":Z.status==="revoked"?"pacom-badge--warning":"pacom-badge--neutral"}">
                                ${Z.status==="active"?"生效中":Z.status==="revoked"?"已收回":"已到期"}
                              </span>
                            </td>
                            ${i?`<td style="text-align:right;">
                                    ${Z.status==="active"?`<button type="button" class="pacom-btn pacom-btn--danger pacom-btn--sm" data-revoke-override="${mt(Z.id)}">提前收回</button>`:`<span class="pacom-row-sub">${Z.revokedBy?`${mt(Z.revokedBy)} 收回`:"已结束"}</span>`}
                                  </td>`:""}
                          </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `}function ne(){if(S.state!=="loaded")return`<div class="pacom-alert-banner" role="alert" data-role="audit-load-error">${mt(S.message??"审计日志加载失败")}</div>`;const $e=I.filter(Z=>{if(Y==="success"&&Z.result!=="success"||Y==="denied"&&Z.result==="success")return!1;if(Q!=="all"){const M=`${Z.action} ${Z.target}`.toLowerCase();if(Q==="control"&&!M.includes("control")&&!M.includes("scene")||Q==="alarm"&&!M.includes("alarm")&&!M.includes("work")||Q==="deploy"&&!M.includes("deploy")&&!M.includes("plan")&&!M.includes("hardware")&&!M.includes("project")&&!M.includes("building")&&!M.includes("floor")&&!M.includes("zone")||Q==="settings"&&!M.includes("settings")||Q==="override"&&!M.includes("override"))return!1}return!0});return`
      <div class="pacom-log-toolbar">
        <div class="pacom-log-filters">
          <select class="pacom-select" name="auditActionCat" data-audit-cat aria-label="按行为类别筛选">
            <option value="all" ${Q==="all"?"selected":""}>全部操作类别</option>
            <option value="override" ${Q==="override"?"selected":""}>限时提权审批</option>
            <option value="control" ${Q==="control"?"selected":""}>设备控制与场景</option>
            <option value="alarm" ${Q==="alarm"?"selected":""}>告警与工单处置</option>
            <option value="deploy" ${Q==="deploy"?"selected":""}>系统部署与空间</option>
            <option value="settings" ${Q==="settings"?"selected":""}>运行设置变更</option>
          </select>
          <div class="pacom-tabs" role="tablist" aria-label="按执行结果筛选">
            <button type="button" class="pacom-tab" role="tab" aria-selected="${Y==="all"}" data-audit-filter="all">全部（${I.length}）</button>
            <button type="button" class="pacom-tab" role="tab" aria-selected="${Y==="success"}" data-audit-filter="success">成功</button>
            <button type="button" class="pacom-tab" role="tab" aria-selected="${Y==="denied"}" data-audit-filter="denied">已拦截</button>
          </div>
        </div>
        <span class="pacom-row-sub">共 ${$e.length} 条只读记录</span>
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
              ${$e.length===0?'<tr><td colspan="5"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>无匹配审计记录</strong><span>可放宽筛选条件查看全部日志。</span></div></td></tr>':$e.map(Z=>`
                        <tr>
                          <td>
                            <div style="font-weight:450;">${mt(Z.action)}</div>
                            ${Z.detail?`<div class="pacom-row-sub">${mt(Z.detail)}</div>`:""}
                          </td>
                          <td><code style="font-size:12px;">${mt(Z.target)}</code></td>
                          <td>
                            <div>${mt(Z.actor)}</div>
                            <div class="pacom-row-sub">${mt(mo[Z.role]??Z.role)}</div>
                          </td>
                          <td><span class="pacom-row-sub">${mt(Ts(Z.at))}</span></td>
                          <td style="text-align:right;">
                            <span class="pacom-badge ${Z.result==="success"?"pacom-badge--online":"pacom-badge--critical"}">
                              ${Z.result==="success"?"成功":"已拦截"}
                            </span>
                          </td>
                        </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `}function W(){const $e=[];if(oe&&l){const Z=a.role==="org_admin"?Ds:["project_admin","operator","space_user"];$e.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="邀请成员">
          <form class="dep-modal-card" data-role="invite-form" style="width:min(460px, 92vw);">
            <div class="dep-modal-head">
              <strong role="heading" aria-level="2" style="font-size:15px;">邀请新成员</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${_e("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${se?`<div class="pacom-alert-banner" role="alert" data-role="account-modal-error">${mt(se)}</div>`:""}
              <label class="dep-field">
                <span class="dep-field-label">成员电子邮箱（唯一登录账号）</span>
                <input class="pacom-input" name="email" type="email" placeholder="name@company.com" required />
              </label>
              <label class="dep-field">
                <span class="dep-field-label">分配角色</span>
                <select class="pacom-select" name="role">
                  ${Z.map(M=>`<option value="${M}" ${M==="space_user"?"selected":""}>${mt(mo[M])}</option>`).join("")}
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
        </div>`)}if(V&&i){const Z=y.filter(M=>M.role==="operator");$e.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="授予限时提权">
          <form class="dep-modal-card" data-role="grant-override-form" style="width:min(480px, 92vw);">
            <div class="dep-modal-head">
              <strong role="heading" aria-level="2" style="font-size:15px;">授予运营人员限时提权（SR 2.1 RE 3）</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${_e("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${se?`<div class="pacom-alert-banner" role="alert" data-role="account-modal-error">${mt(se)}</div>`:""}
              <label class="dep-field">
                <span class="dep-field-label">目标运营人员</span>
                <select class="pacom-select" name="targetUserId" required>
                  ${Z.length===0?'<option value="">暂无运营人员</option>':Z.map(M=>`<option value="${mt(M.userId)}">${mt(M.displayName)}（${mt(M.email)}）</option>`).join("")}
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
              <span class="pacom-row-sub">审批人：${mt(a.displayName)}</span>
              <div style="display:flex; gap:8px;">
                <button type="button" class="pacom-btn pacom-btn--sm" data-close-modals="1">取消</button>
                <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${Z.length===0?"disabled":""}>确认授权</button>
              </div>
            </div>
          </form>
        </div>`)}return $e.join("")}function ee(){const $e=de[v],Z=O();Aa(e,"account",{scrollContext:[v],menu:q(),status:`<span class="pacom-badge pacom-badge--neutral" data-desktop-role>${mt(a.roleLabel)}</span>`,dialogs:W(),body:`
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head ${Z?"pacom-unified-head--split":""}">
                <div class="pacom-unified-head-copy">
                  <h2 class="pacom-unified-title">${$e.label}</h2>
                  <p class="pacom-unified-subtitle">${$e.subtitle}</p>
                </div>
                ${Z?`<div class="pacom-unified-head-actions">${Z}</div>`:""}
              </div>
              ${je?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${mt(je)}</span></div>`:""}
              ${Ne?`<div class="pacom-alert-banner">${mt(Ne)}</div>`:""}
              ${v==="profile"?P():v==="members"?G():v==="roles"?ye():v==="overrides"?Me():ne()}
            </div>
          </div>`}),Ve()}function Ve(){e.querySelectorAll("[data-anav]").forEach(Z=>{Z.addEventListener("click",()=>{v=Z.dataset.anav??"profile",je="",Ne="",ee()})}),e.querySelector('[data-role="profile-form"]')?.addEventListener("submit",Z=>{Z.preventDefault();const M=new FormData(Z.currentTarget);ve=String(M.get("displayName")??"").trim()||a.displayName,Le=String(M.get("jobTitle")??"").trim()||Le,ue=String(M.get("phone")??"").trim()||ue,je=`已保存个人资料：${ve}（${Le}）｜ ${ue}`,ee()}),e.querySelector('[data-role="logout-btn"]')?.addEventListener("click",()=>{s()}),e.querySelector("[data-open-invite]")?.addEventListener("click",()=>{oe=!0,V=!1,se="",ee()}),e.querySelector("[data-open-grant]")?.addEventListener("click",()=>{V=!0,oe=!1,se="",ee()}),e.querySelectorAll("[data-close-modals]").forEach(Z=>{Z.addEventListener("click",()=>{oe=!1,V=!1,se="",ee()})}),e.querySelectorAll("[data-modal-scrim]").forEach(Z=>{Z.addEventListener("click",M=>{M.target===Z&&(oe=!1,V=!1,se="",ee())})});const $e=e.querySelector("[data-member-search]");Ua($e,Z=>{const M=Z.currentTarget,fe=M.selectionStart??M.value.length;_=M.value,ee();const Re=e.querySelector("[data-member-search]");Re&&(Re.focus(),Re.setSelectionRange(fe,fe))}),e.querySelector("[data-role-filter]")?.addEventListener("change",Z=>{K=Z.currentTarget.value,ee()}),e.querySelector('[data-role="invite-form"]')?.addEventListener("submit",async Z=>{Z.preventDefault(),se="",Ne="";const M=Z.currentTarget;if(M.inert)return;const fe=new FormData(M);M.inert=!0;try{const Re=await t.inviteOrgMember(String(fe.get("email")??""),String(fe.get("role")));oe=!1,se="",je=`已向 ${Re.email} 发送「${Re.roleLabel}」邀请。`,await z()}catch(Re){if(se=Re instanceof Error?Re.message:String(Re),M.isConnected){const re=M.querySelector('[data-role="account-modal-error"]'),Ce=re??document.createElement("div");Ce.className="pacom-alert-banner",Ce.setAttribute("role","alert"),Ce.setAttribute("data-role","account-modal-error"),Ce.textContent=se,re||M.querySelector(".dep-modal-body")?.prepend(Ce)}}finally{M.inert=!1,se&&M.isConnected&&M.querySelector('[type="submit"]')?.focus()}}),e.querySelector('[data-role="grant-override-form"]')?.addEventListener("submit",async Z=>{Z.preventDefault(),se="",Ne="";const M=Z.currentTarget;if(M.inert)return;const fe=new FormData(M);M.inert=!0;try{const Re=await t.grantOverride({targetUserId:String(fe.get("targetUserId")??""),module:String(fe.get("module")??"deployment"),durationHours:Number(fe.get("durationHours")??8),reason:String(fe.get("reason")??"")});V=!1,se="",je=`已为「${Re.targetUserName}」开启「${Uo(Re.module)}」${Re.durationHours} 小时限时修改权，到期自动收回。`,await z()}catch(Re){if(se=Re instanceof Error?Re.message:String(Re),M.isConnected){const re=M.querySelector('[data-role="account-modal-error"]'),Ce=re??document.createElement("div");Ce.className="pacom-alert-banner",Ce.setAttribute("role","alert"),Ce.setAttribute("data-role","account-modal-error"),Ce.textContent=se,re||M.querySelector(".dep-modal-body")?.prepend(Ce)}}finally{M.inert=!1,se&&M.isConnected&&M.querySelector('[type="submit"]')?.focus()}}),e.querySelectorAll("[data-revoke-override]").forEach(Z=>{Z.addEventListener("click",async()=>{const M=Z.dataset.revokeOverride;if(M){Ne="";try{const fe=await t.revokeOverride(M);je=`已提前收回「${fe.targetUserName}」的「${Uo(fe.module)}」限时修改权。`,await z()}catch(fe){Ne=fe instanceof Error?fe.message:String(fe),ee()}}})}),e.querySelectorAll("[data-audit-filter]").forEach(Z=>{Z.addEventListener("click",()=>{Y=Z.dataset.auditFilter??"all",ee()})}),e.querySelector("[data-audit-cat]")?.addEventListener("change",Z=>{Q=Z.currentTarget.value??"all",ee()})}ee()}function li(e){return e.connectivity==="unknown"&&!e.hardwareBinding}function Fl(e){const t=e.listSearch.trim().toLowerCase();return e.floorDevices.filter(a=>{const o=e.listStatusFilter;if((o==="online"||o==="offline")&&a.connectivity!==o||o==="waiting"&&!li(a)||o==="unverified"&&a.physicalInstalled||e.listCategoryFilter!=="all"&&a.category!==e.listCategoryFilter)return!1;const s=a.hardwareBinding;return[a.name,e.getZoneLabel(a.logicalZoneId),s?.protocol,s?.networkAddress,s?.portOrChannel].some(l=>l?.toLowerCase().includes(t))})}function Dl(e,t,a){if(t.mode!==a||t.requestId!==e.requestId||t.kind!==e.kind||t.objectId!==e.objectId||!Array.isArray(t.results))throw new Error("回执与请求不匹配");const o=e.kind==="connection_probe"?[e.objectId]:e.deviceIds;if(new Map(t.results.map(d=>[d.targetId,d])).size!==t.results.length||t.results.some(d=>!o.includes(d.targetId)||!Number.isFinite(Date.parse(d.recordedAt))||!["queued","confirmed","failed"].includes(d.status)))throw new Error("回执目标或时间无效");const l=t.results.filter(d=>d.status==="confirmed").length,i=t.results.filter(d=>d.status==="failed").length;return{confirmed:l,failed:i,waiting:o.length-l-i,total:o.length}}function Tl(e,t){const a=new Set(t.map(i=>i.id)),o=new Map;let s=0;for(const{matchedFloorId:i}of e)!i||!a.has(i)?s++:o.set(i,(o.get(i)??0)+1);const l=new Set([...o].filter(([,i])=>i>1).map(([i])=>i));return{ready:e.length>0&&!s&&!l.size&&e.every(i=>!i.file.type||i.file.type.startsWith("image/")),counts:o,duplicates:l,missing:s}}function Nn(e,t,a){return e.filter(o=>!a.allowedProjectIds.includes(o.projectId)||o.buildingId&&!a.allowedBuildingIds.includes(o.buildingId)||o.floorId&&!a.allowedFloorIds.includes(o.floorId)?!1:t.level==="all-projects"?!0:o.projectId!==t.projectId?!1:t.level==="project"?!0:o.buildingId===t.buildingId&&(t.level==="building"||o.floorId===t.floorId))}function ps(e){return e.status==="degraded"||e.status==="disconnected"}function oc(e,t){if(!t)return e.name;const a=e.name.split(/\s+/),o=t.toUpperCase();return a.length>1&&(a[0]?.toUpperCase()===o||a[0]?.toUpperCase().endsWith(o)&&/^[A-Z]\d+F$/i.test(a[0]))?a.slice(1).join(" "):e.name}function Ga(e,t,a=""){if(t?.level==="all-projects")return t;const o=t?.projectId??a,s=e.projects.find(l=>l.id===o)??e.projects.find(l=>l.id===a)??e.projects[0];if(!s)return{level:"all-projects"};if(t?.level==="building"||t?.level==="floor"){const l=e.buildings.find(i=>i.id===t.buildingId&&i.projectId===t.projectId&&i.projectId===s.id);if(l)return t.level==="floor"&&e.floors.some(i=>i.id===t.floorId&&i.buildingId===l.id)?t:{level:"building",projectId:s.id,buildingId:l.id}}return{level:"project",projectId:s.id}}function vs(e,t){return e.buildings.filter(a=>t.level==="all-projects"||a.projectId===t.projectId&&(t.level==="project"||a.id===t.buildingId))}function Va(e,t,a=!1){const o=e.floors.find(i=>i.id===t);if(!o)return"";const s=e.buildings.find(i=>i.id===o.buildingId),l=a&&e.projects.find(i=>i.id===s?.projectId);return[l&&l.name,s?.name,o.name].filter(Boolean).join(" / ")}const yn={open:"待分派",assigned:"已指派",in_progress:"处理中",resolved:"已解决",closed:"已关闭"},sc={critical:{label:"严重",cls:"pacom-badge--critical"},major:{label:"重要",cls:"pacom-badge--warning"},minor:{label:"一般",cls:"pacom-badge--accent"},info:{label:"提示",cls:"pacom-badge--neutral"}},ic={"zone-e7f-lab-east":"东侧实验区","zone-e7f-office-west":"西侧办公区","zone-e7f-meeting-702":"702 会议室","zone-e7f-corridor":"核心走廊与弱电井"};function lc(e){const t=`${e.title} ${e.message}`.toLowerCase();return t.includes("离线")||t.includes("modbus")||t.includes("心跳")?"建议先运行下方「单机自检（FTT）」或在「系统部署 → 网关与数据健康」核查 RS485/Modbus 链路状态，排除通信中断后再派单现场排查。":t.includes("co₂")||t.includes("co2")||t.includes("新风")?"建议在「首页」提高该区域新风/空调风速，或前往「场景」检查 CO₂ 联动阈值。":"建议先点击右侧「定位到首页」或「查看时序对比」核查实时工况，确认后可标记已处置或一键转工单。"}function rc(e){return e.severity==="critical"?{duration:"9.2h",trend:"↑ 24%",worsening:!0}:e.severity==="major"?{duration:"6.5h",trend:"↑ 18%",worsening:!0}:{duration:"2.1h",trend:"↓ 8%",worsening:!1}}function zs(e){const t=`${e.title} ${e.message}`.toLowerCase();return t.includes("离线")||t.includes("vav")||e.severity==="critical"?{costYuan:840,costLabel:"¥ 840/月",comfortLabel:"舒适度 -4%"}:t.includes("co₂")||t.includes("co2")||e.severity==="major"?{costYuan:580,costLabel:"¥ 580/月",comfortLabel:"空气质量关注"}:{costYuan:210,costLabel:"¥ 210/月",comfortLabel:"能效轻度偏离"}}async function cc(e,t,a){const o=new URLSearchParams(window.location.hash.split("?")[1]??""),s=o.get("alarm"),l=o.get("wo"),i=a.scope.canManageAlarms;let d=Ha(await t.getSpatialTree(),a.scope);function g(M){return M.level==="floor"?d.floors.some(fe=>fe.id===M.floorId)?M:{level:"all-projects"}:M.level==="building"?d.buildings.some(fe=>fe.id===M.buildingId)?M:{level:"all-projects"}:M.level==="project"?d.projects.some(fe=>fe.id===M.projectId)?M:{level:"all-projects"}:{level:"all-projects"}}let m=g(ln());const c=d.floors.find(M=>M.id===o.get("floor")),v=d.buildings.find(M=>M.id===c?.buildingId);(s||l)&&c&&v&&(m={level:"floor",projectId:v.projectId,buildingId:v.id,floorId:c.id});const $=Xn();let y=!1,x=[],I=[],f=[],p=l?"workorders":"alarms",S="all",L="all",_="all",K=t.mode==="demo"?"impact":"time",Y=!1,Q="",oe=s,V=l,se=null,ve=null,Le="resolved";const ue=new Set,je=new Map,Ne=new Map,de=new Set,ke=new Map,z=new Map;let q=0,O="loaded",P="loaded",G=[],ye="",Me="";function ne(M){if(M.level==="floor")return d.floors.some(fe=>fe.id===M.floorId)?[M.floorId]:[];if(M.level==="building")return d.buildings.some(fe=>fe.id===M.buildingId)?d.floors.filter(fe=>fe.buildingId===M.buildingId).map(fe=>fe.id):[];if(M.level==="project"){if(!d.projects.some(Re=>Re.id===M.projectId))return[];const fe=new Set(d.buildings.filter(Re=>Re.projectId===M.projectId).map(Re=>Re.id));return d.floors.filter(Re=>fe.has(Re.buildingId)).map(Re=>Re.id)}return d.floors.map(fe=>fe.id)}function W(M){const fe=z.get(M.id);if(fe)return fe;if(t.mode!=="demo")return{estCost:"",actualCost:"",cmmsNo:"",assigneeGroup:M.assigneeId??"",tasks:[],history:[]};const Re=M.id.match(/(\d+)$/),re=`WO-2026-${Re?Re[1]:M.id.replace(/[^a-zA-Z0-9]/g,"").slice(-3).toUpperCase()}`,Ce={estCost:"¥ 450",actualCost:M.status==="closed"?"¥ 380":"--",cmmsNo:re,assigneeGroup:"暖通运维组",tasks:[{id:`${M.id}-t1`,label:"核查设备供电与现场指示灯状态",done:M.status!=="open"},{id:`${M.id}-t2`,label:"实测送风/回风温度并确认执行器动作",done:M.status==="resolved"||M.status==="closed",reading:"23.6",unit:"°C"}],history:[{at:M.createdAt?M.createdAt.slice(5,16).replace("T"," "):"刚刚",text:`创建工单并同步至 CMMS（${re}）`}]};return z.set(M.id,Ce),Ce}async function ee(){const M=++q,fe=ne(m);if(O="loaded",P="loaded",G=[],fe.length===0){x=[],I=[],f=[],ue.clear(),Z();return}const Re=[],re=[],Ce=[],we=[];let Xe=0,We=0,Pe=0,Be=0,B=0,N=0;for(let Ie=0;Ie<fe.length;Ie+=4){const F=await Promise.all(fe.slice(Ie,Ie+4).map(async ae=>{const[Ge,ot,Je]=await Promise.allSettled([t.listAlarms(ae),t.listWorkOrders(ae),t.getFloorDevices(ae)]);return{fid:ae,aRes:Ge,wRes:ot,dRes:Je}}));if(M!==q)return;for(const{fid:ae,aRes:Ge,wRes:ot,dRes:Je}of F){const $t=d.floors.find(T=>T.id===ae),E=[($t?d.buildings.find(T=>T.id===$t.buildingId):void 0)?.name,$t?.name].filter(Boolean).join(" ")||ae,R=si(ae,a.scope,Je.status==="fulfilled"?Je.value:[],Ge.status==="fulfilled"?Ge.value:[],ot.status==="fulfilled"?ot.value:[]);if(a.scope.allowedZoneIds?.length&&Je.status==="rejected"){const T=ha(Je.reason);T.status==="forbidden"?(We++,B++):(Pe++,N++),we.push(`${E} 无法核实功能区的设备范围：${T.detail}`);continue}if(Ge.status==="fulfilled")Xe+=1,Re.push(...R.alarms);else{const T=ha(Ge.reason);T.status==="forbidden"?We+=1:Pe+=1,we.push(`${E} 告警：${T.status==="forbidden"?"无权查看（403）":T.detail}`)}if(ot.status==="fulfilled")Be+=1,re.push(...R.orders);else{const T=ha(ot.reason);T.status==="forbidden"?B+=1:N+=1,we.push(`${E} 工单：${T.status==="forbidden"?"无权查看（403）":T.detail}`)}if(Je.status==="fulfilled")Ce.push(...ja(Je.value,ae,a.scope));else{const T=ha(Je.reason);we.push(`${E} 设备资料：${T.status==="forbidden"?"无权查看（403）":T.detail}`)}}}if(M!==q)return;x=Re,I=re,f=Ce,G=we,O=We+Pe===0?"loaded":Xe>0?"partial":Pe===0?"forbidden":"error",P=B+N===0?"loaded":Be>0?"partial":N===0?"forbidden":"error";const D=new Set(x.filter(Ie=>Ie.status==="active"&&!je.has(Ie.id)).map(Ie=>Ie.id));for(const Ie of Array.from(ue))D.has(Ie)||ue.delete(Ie);I.forEach(Ie=>W(Ie)),Z()}function Ve(M){if(!M)return{name:"楼层通用",zone:"当前范围",dev:null};const fe=f.find(Ce=>Ce.id===M)??null;if(!fe)return{name:M,zone:"当前范围",dev:null};const Re=fe.logicalZoneId?d.zones.find(Ce=>Ce.id===fe.logicalZoneId)?.name??ic[fe.logicalZoneId]:void 0,re=d.floors.find(Ce=>Ce.id===fe.floorId)?.name??"当前楼层";return{name:fe.name,zone:Re??re,dev:fe}}async function $e(M){const fe=Ve(M.deviceId).dev;if(!fe){ke.set(M.id,{verdict:"fail",summary:`无法执行单机自检：未获取到设备（${M.deviceId}）资料或资料加载失败，未向现场下发任何指令。`,steps:["1. 前置检查（Pre-check）：设备资料缺失，已中止诊断","2. 下发序列（Sequence）：未发起诊断请求"]}),oe=M.id,Z();return}if(fe.connectivity==="offline"){ke.set(M.id,{verdict:"fail",summary:`前置检查未通过（FAIL）：「${fe.name}」当前通信离线，未向现场 BMS 下发任何覆盖指令。`,steps:["1. 前置检查（Pre-check）：设备离线，已安全中止","2. 下发序列（Sequence）：已跳过（保护现场工况）","3. 诊断建议：优先核查上游网关链路与现场供电状态"]}),oe=M.id,Z();return}if(!t.runDeploymentDiagnostic||!a.scope.canEditDeployment){ke.set(M.id,{verdict:"warning",summary:"当前环境或账号权限未开放实时单机诊断接口，未下发试探指令。",steps:["1. 前置检查（Pre-check）：设备在线（资料已核对）","2. 下发序列（Sequence）：未调用真实诊断接口，不生成通过结论"]}),oe=M.id,Z();return}try{if(de.has(M.id))return;de.add(M.id);const Re=Ne.get(M.id),re=Re??{requestId:`ftt-alm-${M.id}-${Date.now().toString(36)}`,kind:"device_test",projectId:fe.projectId,floorId:fe.floorId,objectId:fe.id,deviceIds:[fe.id]},Ce=Re&&t.getDeploymentDiagnostic?await t.getDeploymentDiagnostic(Re.requestId,Re):await t.runDeploymentDiagnostic(re);if(Dl(re,Ce,t.mode).waiting){Ne.set(M.id,re),ke.set(M.id,{verdict:"warning",summary:"诊断已受理，等待设备回读。",steps:["请求编号："+re.requestId]}),x.some(Pe=>Pe.id===M.id)&&Z();return}Ne.delete(M.id);const Xe=Ce.results.find(Pe=>Pe.targetId===fe.id),We=Xe?.status==="confirmed";ke.set(M.id,{verdict:We?"pass":"fail",summary:We?`自检通过（PASS）：「${fe.name}」已收到网关诊断确认回执（${Ce.requestId}）。`:`自检未通过（FAIL）：「${fe.name}」诊断状态 ${Xe?.status??"failed"}（${Xe?.message??"未收到确认回执"}）。`,steps:[`1. 诊断请求编号：${Ce.requestId}（模式：${Ce.mode}）`,`2. 设备回执状态：${Xe?.status??"failed"}${Xe?.message?` ｜ ${Xe.message}`:""}`]})}catch(Re){ke.set(M.id,{verdict:"fail",summary:`单机自检请求失败：${Re instanceof Error?Re.message:String(Re)}`,steps:["1. 诊断接口返回异常，未确认通过。"]})}finally{de.delete(M.id)}x.some(Re=>Re.id===M.id)&&(oe=M.id,Z())}function Z(){if(y&&$.deferWhileComposing(Z))return;const M=x.filter(B=>B.status==="active"&&!je.has(B.id)),fe=I.filter(B=>!W(B).cancelled&&(B.status==="open"||B.status==="assigned"||B.status==="in_progress")),Re=new Set(x.filter(B=>B.status==="acknowledged").map(B=>B.id)).size,re=x.filter(B=>je.has(B.id)).length,Ce=Q.trim().toLowerCase(),we=x.filter(B=>{const N=je.has(B.id);if(S==="snoozed"){if(!N)return!1}else if(S==="active"){if(B.status!=="active"||N)return!1}else if(S==="acknowledged"){if(B.status!=="acknowledged")return!1}else if(N)return!1;if(_!=="all"&&B.severity!==_)return!1;if(!Ce)return!0;const D=Ve(B.deviceId);return`${B.title} ${B.message} ${D.name} ${D.zone} ${B.deviceId}`.toLowerCase().includes(Ce)}),Xe=new Map;for(const B of we){const N=Ve(B.deviceId),D=N.dev?.hardwareBinding?.gatewayId,Ie=D?f.find(ot=>ot.id===D&&ot.floorId===B.floorId):void 0,F=Y?D?`gw:${B.projectId}:${B.floorId}:${D}`:`dev:${B.projectId}:${B.floorId}:${B.deviceId}`:B.id,ae=D?`根因网关：${Ie?.name??D}`:`根因设备：${N.name}`,Ge=Xe.get(F)??{rootLabel:ae,items:[]};Ge.items.push(B),Xe.set(F,Ge)}const We=Array.from(Xe.values());K==="impact"&&We.sort((B,N)=>zs(N.items[0]).costYuan-zs(B.items[0]).costYuan);const Pe=I.filter(B=>{const N=W(B);if(L==="cancelled"){if(!N.cancelled)return!1}else if(N.cancelled||L==="open"&&(B.status==="resolved"||B.status==="closed")||L==="resolved"&&B.status!=="resolved"||L==="closed"&&B.status!=="closed")return!1;if(!Ce)return!0;const D=Ve(B.deviceId);return`${B.title} ${B.description} ${B.id} ${N.cmmsNo} ${D.name}`.toLowerCase().includes(Ce)});Aa(e,"alarms",{scrollContext:[p,m],body:`
          <div class="pacom-workspace-tools">
            ${$.render({placement:"content",tree:d,session:a,scope:m,alarmFloorIds:M.map(B=>B.floorId),isOpen:y})}
            <div class="pacom-workspace-actions">
              ${p==="alarms"?`
                  <label style="display:inline-flex; align-items:center; gap:8px; font-size:13px; color:var(--pacom-text-body); cursor:pointer;">
                    <span>根因归并</span>
                    <button type="button" class="pacom-switch" role="switch" aria-checked="${Y}" data-toggle-group="1" aria-label="按拓扑根因归并">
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
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${p==="alarms"}" data-main-tab="alarms">实时告警${O==="loaded"?`（${x.length-re}）`:O==="partial"?`（${x.length-re}·不完整）`:"（读取异常）"}</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${p==="workorders"}" data-main-tab="workorders">运维工单${P==="loaded"?`（${I.length}）`:P==="partial"?`（${I.length}·不完整）`:"（读取异常）"}</button>
          </nav>

        <div class="pacom-content-page">
          <div class="pacom-kpi-strip" role="region" aria-label="告警闭环状态筛选">
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="active"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${p==="alarms"&&S==="active"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">待处理告警</span>
              <div class="pacom-kpi-value">${O==="forbidden"?"无权查看":O==="error"?"加载失败":`${M.length}<span class="pacom-kpi-unit">条${O==="partial"?"（统计不完整）":""}</span>`}</div>
              <span class="pacom-kpi-delta">点击筛选待处理告警</span>
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="workorders"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${p==="workorders"&&L==="open"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">处理中工单</span>
              <div class="pacom-kpi-value">${P==="forbidden"?"无权查看":P==="error"?"加载失败":`${fe.length}<span class="pacom-kpi-unit">单${P==="partial"?"（统计不完整）":""}</span>`}</div>
              ${t.mode==="demo"?'<span class="pacom-kpi-delta">演示工单同步</span>':""}
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="acknowledged"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${p==="alarms"&&S==="acknowledged"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">已确认告警</span>
              <div class="pacom-kpi-value">${O==="loaded"||O==="partial"?`${Re}<span class="pacom-kpi-unit">项</span>`:"--"}</div>
            </button>
            <div class="pacom-kpi-cell">
              <span class="pacom-kpi-label">关单复发待查</span>
              <div class="pacom-kpi-value">—</div>
              <span class="pacom-kpi-delta">暂无复发记录数据</span>
            </div>
          </div>

          ${ye?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${n(ye)}</span></div>`:""}
          ${G.length>0?`<div class="pacom-alert-banner" data-role="alarm-load-banner">${O==="partial"||P==="partial"?"部分楼层数据读取失败，统计不完整：":"数据读取受限或失败："}${n(G.slice(0,3).join("；"))}${G.length>3?` 等 ${G.length} 项`:""}</div>`:""}
          ${Me?`<div class="pacom-alert-banner">${n(Me)}</div>`:""}

          ${p==="alarms"?`
              <section class="pacom-table-card">
                <div class="pacom-table-toolbar">
                  <div class="pacom-table-toolbar-group" style="flex:1; min-width:min(240px,100%);">
                    <input class="pacom-input" name="alarmSearch" style="max-width:240px;" data-alarm-search placeholder="搜索告警、设备或功能区…" value="${n(Q)}" aria-label="搜索告警" />
                    <select class="pacom-select" name="severityFilter" data-severity-filter aria-label="按告警级别筛选">
                      <option value="all" ${_==="all"?"selected":""}>全部级别</option>
                      <option value="critical" ${_==="critical"?"selected":""}>严重</option>
                      <option value="major" ${_==="major"?"selected":""}>重要</option>
                      <option value="minor" ${_==="minor"?"selected":""}>一般</option>
                    </select>
                    <select class="pacom-select" name="alarmSort" data-alarm-sort aria-label="告警排序方式">
                      ${t.mode==="demo"?`<option value="impact" ${K==="impact"?"selected":""}>按影响优先</option>`:""}
                      <option value="time" ${K==="time"?"selected":""}>按触发时间</option>
                    </select>
                    <div class="pacom-tabs" role="group" aria-label="按状态筛选">
                      <button class="pacom-tab" aria-pressed="${S==="all"}" data-status-pill="all">全部</button>
                      <button class="pacom-tab" aria-pressed="${S==="active"}" data-status-pill="active">待处理</button>
                      <button class="pacom-tab" aria-pressed="${S==="acknowledged"}" data-status-pill="acknowledged">已确认</button>
                      ${t.mode==="demo"?`<button class="pacom-tab" aria-pressed="${S==="snoozed"}" data-status-pill="snoozed">已忽略（${re}）</button>`:""}
                    </div>
                  </div>
                  <div class="pacom-table-toolbar-group">
                    ${ue.size>0&&a.scope.canManageAlarms?`<button type="button" class="pacom-btn pacom-btn--primary" data-batch-ack="1">批量确认（${ue.size}）</button>`:""}
                    <span class="pacom-row-sub">${O==="forbidden"?"无权查看":O==="error"?"加载失败":`共 ${We.length} 项${O==="partial"?"（部分楼层缺失）":""}`}</span>
                  </div>
                </div>
                ${O==="forbidden"?'<div class="pacom-empty-state"><strong>无权查看告警列表（403）</strong><span>当前账号无权读取所选范围的告警记录，请联系管理员确认权限。</span></div>':O==="error"?'<div class="pacom-empty-state"><strong>告警列表加载失败</strong><span>接口返回异常，请稍后重试或检查网络与后端服务。</span></div>':ne(m).length===0?'<div class="pacom-empty-state"><strong>当前范围暂无楼层与告警数据</strong><span>该项目尚未建立楼宇或楼层，或暂未分配楼层权限。</span></div>':We.length===0?'<div class="pacom-empty-state"><strong>当前条件下无告警</strong><span>楼层运行平稳，可切换筛选条件查看全部记录。</span></div>':`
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
                          ${We.map(B=>{const N=B.items[0],D=sc[N.severity]??{label:N.severity,cls:"pacom-badge--neutral"},Ie=Ve(N.deviceId),F=t.mode==="demo"?rc(N):null,ae=(Date.now()-Date.parse(N.triggeredAt))/6e4,Ge=zs(N),ot=oe===N.id,Je=je.get(N.id),$t=!!Je,w=ue.has(N.id),E=ke.get(N.id);return`
                                <tr>
                                  <td>
                                    <input type="checkbox" name="alarmCheck-${n(N.id)}" data-check-alarm="${n(N.id)}" ${w?"checked":""} ${!i||N.status!=="active"||$t?"disabled":""} aria-label="选择 ${n(N.title)}" />
                                  </td>
                                  <td><span class="pacom-badge ${D.cls}">${n(D.label)}</span></td>
                                  <td>
                                    <div style="font-weight:500; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                      <span>${n(N.title)}</span>
                                      ${Y?`<span class="pacom-badge pacom-badge--accent">${n(B.rootLabel)}${B.items.length>1?` ｜ 影响 ${B.items.length} 项`:""}</span>`:""}
                                      ${E?`<span class="pacom-badge ${E.verdict==="pass"?"pacom-badge--online":"pacom-badge--critical"}">自检 ${n(E.verdict.toUpperCase())}</span>`:""}
                                    </div>
                                    <div class="pacom-row-sub">${n(N.message)}</div>
                                  </td>
                                  <td>
                                    <div style="font-weight:500;">${n(Ie.name)}</div>
                                    <div class="pacom-row-sub">${n(Ie.zone)}</div>
                                  </td>
                                  <td>
                                    ${t.mode==="demo"?`<div style="font-weight:500; color:var(--pacom-status-warning);">${n(Ge.costLabel)}</div><div class="pacom-row-sub">${n(Ge.comfortLabel)}</div>`:n(N.triggeredAt)}
                                  </td>
                                  <td>
                                    <div style="font-weight:500;">${F?n(F.duration):N.status!=="resolved"&&Number.isFinite(ae)&&ae>=0?`${Math.floor(ae)} 分钟`:"暂无数据"}</div>
                                    ${F?`<div class="pacom-row-sub" style="color:${F.worsening?"var(--pacom-status-warning)":"var(--pacom-status-online)"};">${n(F.trend)}</div>`:""}
                                  </td>
                                  <td>
                                    <span class="pacom-badge ${$t?"pacom-badge--neutral":N.status==="active"?"pacom-badge--warning":"pacom-badge--online"}">
                                      ${$t?`忽略 ${n(Je?.duration)}`:N.status==="active"?"待处理":N.status==="resolved"?"已恢复":"已确认"}
                                    </span>
                                  </td>
                                  <td>
                                    <div style="display:flex; justify-content:flex-end; gap:6px; align-items:center;">
                                      ${$t?`<button class="pacom-btn" data-unsnooze="${n(N.id)}" ${i?"":"disabled"}>恢复监控</button>`:`
                                            ${N.status==="active"?`<button class="pacom-btn" data-mark-actioned="${n(N.id)}" ${i?"":"disabled"}>标记已处置</button>`:""}
                                            ${N.workOrderId?'<span class="pacom-badge pacom-badge--accent">已转单</span>':`<button class="pacom-btn pacom-btn--primary" data-to-wo="${n(N.id)}" ${i?"":"disabled"}>转工单</button>`}
                                          `}
                                      <button class="pacom-btn pacom-btn--ghost" data-expand-alarm="${n(N.id)}">${ot?"收起":"诊断"}</button>
                                    </div>
                                  </td>
                                </tr>
                                ${ot?`
                                    <tr class="pacom-table-detail-row">
                                      <td colspan="8">
                                        <div class="pacom-wo-workbench" style="gap:14px;">
                                          <div style="display:flex; flex-direction:column; gap:10px;">
                                            <div style="font-size:13px; color:var(--pacom-text-body);">
                                              <strong style="font-weight:500; color:var(--pacom-text-primary);">诊断建议：</strong>${n(lc(N))}
                                            </div>
                                            ${Je?`<div class="pacom-info-banner">忽略周期：${n(Je.duration)} ｜ 原因备注：${n(Je.reason)}</div>`:""}
                                            ${E?`
                                                <div class="pacom-banner ${E.verdict==="pass"?"pacom-banner--ok":E.verdict==="fail"?"pacom-banner--critical":""}" style="flex-direction:column; align-items:flex-start; gap:6px;">
                                                  <span class="pacom-banner-title">${n(E.summary)}</span>
                                                  <div style="display:flex; flex-direction:column; gap:2px; font-size:12px; color:var(--pacom-text-body);">
                                                    ${E.steps.map(R=>`<span>${n(R)}</span>`).join("")}
                                                  </div>
                                                </div>`:""}
                                            <div class="pacom-row-sub">告警编号 <code>${n(N.id)}</code> ｜ 设备编号 <code>${n(N.deviceId)}</code> ｜ 关联工单 ${n(N.workOrderId??"无")}</div>
                                          </div>
                                          <div style="display:flex; flex-direction:column; gap:8px; padding:12px 14px; border-radius:12px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-xs);">
                                            <strong role="heading" aria-level="3" style="font-size:12px; color:var(--pacom-text-secondary);">快速验真与处置</strong>
                                            <div style="display:flex; gap:6px; flex-wrap:wrap;">
                                              <button class="pacom-btn pacom-btn--primary" data-run-ftt="${n(N.id)}">${Ne.has(N.id)?"刷新诊断回执":"单机自检（FTT）"}</button>
                                              ${t.mode==="demo"&&!$t&&N.status==="active"?`<button class="pacom-btn" data-open-snooze="${n(N.id)}" ${i?"":"disabled"}>限时忽略</button>`:""}
                                              <button class="pacom-btn" data-go-ts="${n(N.deviceId)}">时序对比 →</button>
                                              <button class="pacom-btn" data-locate-home="${n(N.deviceId)}" data-device-floor="${n(N.floorId)}">定位设备 →</button>
                                            </div>
                                            ${t.mode==="demo"&&se===N.id?`
                                                <form data-snooze-form="${n(N.id)}" style="display:flex; flex-direction:column; gap:6px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle);">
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
              ${(()=>{const B=V?I.find(N=>N.id===V)??null:null;if(B){const N=Ve(B.deviceId),D=W(B),Ie=!!(!i||D.cancelled||B.status==="closed");return`
                  <section class="pacom-section" data-role="wo-workbench">
                    <div class="pacom-section-head">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <button type="button" class="pacom-btn" data-expand-wo="${n(B.id)}">← 返回运维工单列表</button>
                        <h2 class="pacom-section-title">${n(B.title)}</h2>
                        <span class="pacom-badge pacom-badge--accent">${n(t.mode==="demo"?D.cmmsNo:B.id)}</span>
                        ${D.cancelled?'<span class="pacom-badge pacom-badge--neutral">已取消</span>':""}
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <select class="pacom-select" name="woStatus-${n(B.id)}" data-wo-status="${n(B.id)}" aria-label="更新工单状态" ${Ie?"disabled":""}>
                          ${["open","assigned","in_progress","resolved","closed"].map(F=>`<option value="${F}" ${B.status===F?"selected":""}>${yn[F]}</option>`).join("")}
                          ${t.mode==="demo"?`<option value="cancelled" ${D.cancelled?"selected":""}>已取消</option>`:""}
                        </select>
                      </div>
                    </div>
                    ${ve===B.id?`
                        <form data-close-wo-form="${n(B.id)}" class="pacom-card" style="gap:10px;">
                          <strong role="heading" aria-level="3" style="font-size:13px;">流转至「${yn[Le]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
                          <div class="pacom-work-order-fields">
                            <input class="pacom-input" name="cause" placeholder="故障根因（如：Modbus 端子松动）" value="${n(D.cause??"")}" required />
                            <input class="pacom-input" name="solution" placeholder="处置方案（如：紧固端子并重启采集确认回读）" value="${n(D.solution??"")}" required />
                            <input class="pacom-input" name="actualCost" placeholder="实际费用（如 ¥380）" value="${n(D.actualCost==="--"?"":D.actualCost)}" />
                          </div>
                          <div style="display:flex; justify-content:flex-end; gap:8px;">
                            <button class="pacom-btn" type="button" data-cancel-close-wo="1">取消</button>
                            <button class="pacom-btn pacom-btn--primary" type="submit" ${i?"":"disabled"}>保存并更新状态</button>
                          </div>
                        </form>`:""}
                    ${t.mode==="live"?`<div class="pacom-card"><p>${n(B.description)}</p><div class="pacom-kv-grid">
                      <span>关联设备</span><span>${n(N.name)}</span><span>负责人</span><span>${n(B.assigneeId||"待分派")}</span>
                      <span>创建时间</span><span>${n(B.createdAt)}</span><span>更新时间</span><span>${n(B.updatedAt)}</span></div>
                      ${B.deviceId?`<button class="pacom-btn" data-locate-home="${n(B.deviceId)}" data-device-floor="${n(B.floorId)}">定位设备</button>`:""}</div>`:`<div class="pacom-wo-workbench">
                      <div style="display:flex; flex-direction:column; gap:14px;">
                        <div class="pacom-card" style="gap:10px;">
                          <strong role="heading" aria-level="3" style="font-size:14px;">工单描述与现场检查任务清单</strong>
                          <div class="pacom-row-sub">${n(B.description)}</div>
                          <div style="display:flex; flex-direction:column; gap:6px;">
                            ${D.tasks.map(F=>`
                                <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; font-size:13px; padding:8px 12px; border-radius:10px; background:var(--pacom-surface-primary);">
                                  <span style="display:inline-flex; align-items:center; gap:8px;">
                                    <input type="checkbox" name="woTask-${n(F.id)}" data-wo-task="${n(B.id)}" data-task-id="${n(F.id)}" ${F.done?"checked":""} ${Ie?"disabled":""} />
                                    <span>${n(F.label)}</span>
                                  </span>
                                  ${F.unit?`<span class="pacom-row-sub">实测：${n(F.reading??"--")} ${n(F.unit)}</span>`:""}
                                </label>`).join("")}
                          </div>
                        </div>
                        <div class="pacom-card" style="gap:8px;">
                          <strong role="heading" aria-level="3" style="font-size:14px;">全生命周期操作历史</strong>
                          <div style="display:flex; flex-direction:column; gap:6px; font-size:13px; color:var(--pacom-text-body);">
                            ${D.history.map(F=>`<span>• <span class="pacom-row-sub">${n(F.at)}</span> — ${n(F.text)}</span>`).join("")}
                          </div>
                        </div>
                      </div>
                      <div class="pacom-card" style="gap:10px;">
                        <strong role="heading" aria-level="3" style="font-size:14px;">工单摘要与费用核算</strong>
                        <div class="pacom-kv-grid">
                          <span class="pacom-kv-label">内部编号</span><span><code>${n(B.id)}</code></span>
                          <span class="pacom-kv-label">CMMS 同步</span><span><code>${n(D.cmmsNo)}</code> ｜ 已同步</span>
                          <span class="pacom-kv-label">关联设备</span><span>${n(N.name)}（${n(N.zone)}）</span>
                          <span class="pacom-kv-label">处理工作组</span><span>${n(D.assigneeGroup)}</span>
                          <span class="pacom-kv-label">费用核算</span><span>预估 ${n(D.estCost)} / 实际 ${n(D.actualCost)}</span>
                          <span class="pacom-kv-label">故障根因</span><span>${n(D.cause??"待完单填写")}</span>
                          <span class="pacom-kv-label">处置方案</span><span>${n(D.solution??"待完单填写")}</span>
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
                      <input class="pacom-input" name="woSearch" style="max-width:240px;" data-alarm-search placeholder="搜索工单标题、编号或设备…" value="${n(Q)}" aria-label="搜索工单" />
                      <div class="pacom-tabs" role="group" aria-label="工单状态筛选">
                        <button class="pacom-tab" aria-pressed="${L==="all"}" data-wo-pill="all">全部</button>
                        <button class="pacom-tab" aria-pressed="${L==="open"}" data-wo-pill="open">进行中</button>
                        <button class="pacom-tab" aria-pressed="${L==="resolved"}" data-wo-pill="resolved">已解决</button>
                        <button class="pacom-tab" aria-pressed="${L==="closed"}" data-wo-pill="closed">已关闭</button>
                        ${t.mode==="demo"?`<button class="pacom-tab" aria-pressed="${L==="cancelled"}" data-wo-pill="cancelled">已取消</button>`:""}
                      </div>
                    </div>
                    <span class="pacom-row-sub">共 ${Pe.length} 条工单</span>
                  </div>
                  ${Pe.length===0?'<div class="pacom-empty-state"><strong>暂无符合条件的运维工单</strong><span>可在「实时告警」中一键将告警转为运维工单。</span></div>':`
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
                            ${Pe.map(N=>{const D=Ve(N.deviceId),Ie=W(N),F=!!(!i||Ie.cancelled||N.status==="closed");return`
                                  <tr>
                                    <td>
                                      <div style="font-weight:500; display:flex; align-items:center; gap:6px;">
                                        <span>${n(N.title)}</span>
                                        ${Ie.cancelled?'<span class="pacom-badge pacom-badge--neutral">已取消</span>':""}
                                      </div>
                                      <div class="pacom-row-sub">${n(N.description)} ｜ <code>${n(N.id)}</code></div>
                                    </td>
                                    <td>
                                      <div style="font-weight:500;">${n(D.name)}</div>
                                      <div class="pacom-row-sub">${n(D.zone)}</div>
                                    </td>
                                    <td>
                                      ${t.mode==="live"?n(N.assigneeId||"待分派"):`<div style="font-weight:500;"><code>${n(Ie.cmmsNo)}</code> <span class="pacom-badge pacom-badge--online">已同步</span></div>
                                      <div class="pacom-row-sub">${n(Ie.assigneeGroup)} ｜ 预估 ${n(Ie.estCost)}</div>`}
                                    </td>
                                    <td>
                                      <div style="display:flex; justify-content:flex-end; gap:6px; align-items:center;">
                                        <select class="pacom-select" name="woStatusList-${n(N.id)}" data-wo-status="${n(N.id)}" aria-label="更新工单状态" ${F?"disabled":""}>
                                          ${["open","assigned","in_progress","resolved","closed"].map(ae=>`<option value="${ae}" ${N.status===ae?"selected":""}>${yn[ae]}</option>`).join("")}
                                          ${t.mode==="demo"?`<option value="cancelled" ${Ie.cancelled?"selected":""}>已取消</option>`:""}
                                        </select>
                                        <button class="pacom-btn" data-expand-wo="${n(N.id)}">进入详情 →</button>
                                      </div>
                                    </td>
                                  </tr>
                                  ${ve===N.id?`
                                      <tr class="pacom-table-detail-row">
                                        <td colspan="4">
                                          <form data-close-wo-form="${n(N.id)}" style="display:flex; flex-direction:column; gap:8px; padding:12px; border-radius:12px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-xs);">
                                            <strong role="heading" aria-level="3" style="font-size:13px;">流转至「${yn[Le]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
                                            <div class="pacom-work-order-fields">
                                              <input class="pacom-input" name="cause" placeholder="故障根因（如：Modbus 端子松动）" value="${n(Ie.cause??"")}" required />
                                              <input class="pacom-input" name="solution" placeholder="处置方案（如：紧固端子并重启采集确认回读）" value="${n(Ie.solution??"")}" required />
                                              <input class="pacom-input" name="actualCost" placeholder="实际费用（如 ¥380）" value="${n(Ie.actualCost==="--"?"":Ie.actualCost)}" />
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
                </section>`})()}`}
        </div>
    `}),$.bind(e,{onToggle:()=>{y=!y,Z(),y&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{y=!1},onPick:B=>{m=B,y=!1,ue.clear(),oe=null,V=null,se=null,ve=null,ye="",Me="",ee()}}),e.querySelectorAll("[data-main-tab]").forEach(B=>{B.addEventListener("click",()=>{p=B.dataset.mainTab??"alarms",ye="",Z()})}),e.querySelectorAll("[data-kpi-filter]").forEach(B=>{B.addEventListener("click",()=>{const N=B.dataset.kpiFilter;ye="",N==="workorders"?(p="workorders",L=L==="open"?"all":"open"):(N==="active"||N==="acknowledged")&&(p="alarms",S=S===N?"all":N),Z()})}),e.querySelectorAll("[data-status-pill]").forEach(B=>{B.addEventListener("click",()=>{S=B.dataset.statusPill??"all",Z()})}),e.querySelectorAll("[data-wo-pill]").forEach(B=>{B.addEventListener("click",()=>{L=B.dataset.woPill??"all",Z()})}),e.querySelector("[data-refresh-alarms]")?.addEventListener("click",()=>{ye="",ee()}),e.querySelector("[data-toggle-group]")?.addEventListener("click",()=>{Y=!Y,Z()}),e.querySelector("[data-severity-filter]")?.addEventListener("change",B=>{_=B.currentTarget.value,Z()}),e.querySelector("[data-alarm-sort]")?.addEventListener("change",B=>{K=B.currentTarget.value??"impact",Z()});const Be=e.querySelector("[data-alarm-search]");Ua(Be,B=>{const N=B.currentTarget,D=N.selectionStart??N.value.length;Q=N.value,Z();const Ie=e.querySelector("[data-alarm-search]");Ie&&(Ie.focus(),Ie.setSelectionRange(D,D))}),e.querySelectorAll("[data-check-alarm]").forEach(B=>{B.addEventListener("change",()=>{if(!i)return;const N=B.dataset.checkAlarm;N&&(B.checked?ue.add(N):ue.delete(N),Z())})}),e.querySelector("[data-batch-ack]")?.addEventListener("click",async()=>{if(!i)return;Me="";const B=new Set(x.filter(D=>D.status==="active"&&!je.has(D.id)).map(D=>D.id)),N=Array.from(ue).filter(D=>B.has(D));if(N.length===0){ue.clear(),Z();return}try{for(const D of N)await t.acknowledgeAlarm(D,"告警中心批量确认");ue.clear(),ye=`已批量确认 ${N.length} 条告警。`,await ee()}catch(D){Me=D instanceof Error?D.message:String(D),Z()}}),e.querySelectorAll("[data-expand-alarm]").forEach(B=>{B.addEventListener("click",()=>{const N=B.dataset.expandAlarm??null;oe=oe===N?null:N,se=null,Z(),N&&e.querySelector(`[data-expand-alarm="${CSS.escape(N)}"]`)?.focus({preventScroll:!0})})}),e.querySelectorAll("[data-expand-wo]").forEach(B=>{B.addEventListener("click",()=>{const N=B.dataset.expandWo??null;V=V===N?null:N,Z(),N&&e.querySelector(`[data-expand-wo="${CSS.escape(N)}"]`)?.focus({preventScroll:!0})})}),e.querySelectorAll("[data-run-ftt]").forEach(B=>{B.addEventListener("click",()=>{const N=x.find(D=>D.id===B.dataset.runFtt);N&&$e(N)})}),e.querySelectorAll("[data-open-snooze]").forEach(B=>{B.addEventListener("click",()=>{i&&(se=B.dataset.openSnooze??null,Z())})}),e.querySelector("[data-cancel-snooze]")?.addEventListener("click",()=>{se=null,Z()}),e.querySelectorAll("[data-snooze-form]").forEach(B=>{B.addEventListener("submit",N=>{if(N.preventDefault(),!i)return;const D=B.dataset.snoozeForm;if(!D)return;const Ie=new FormData(B),F=String(Ie.get("duration")??"24h"),ae=String(Ie.get("reason")??"").trim()||"现场核查中";je.set(D,{duration:F,reason:ae}),ue.delete(D),se=null,ye=`已限时忽略该告警（${F} ｜ ${ae}），可在「已忽略」页签中随时恢复。`,Z()})}),e.querySelectorAll("[data-unsnooze]").forEach(B=>{B.addEventListener("click",()=>{if(!i)return;const N=B.dataset.unsnooze;N&&(je.delete(N),ye="已恢复该告警的实时监控。",Z())})}),e.querySelectorAll("[data-go-ts]").forEach(B=>{B.addEventListener("click",()=>{const N=B.dataset.goTs??"";window.location.hash=`#analysis?tab=timeseries&device=${encodeURIComponent(N)}`})}),e.querySelectorAll("[data-locate-home]").forEach(B=>{B.addEventListener("click",()=>{const N=B.dataset.locateHome??"",D=B.dataset.deviceFloor;window.location.hash=N&&D?`#home?${new URLSearchParams({floor:D,device:N})}`:"#home"})}),e.querySelectorAll("[data-mark-actioned]").forEach(B=>{B.addEventListener("click",async()=>{if(!i)return;Me="";const N=B.dataset.markActioned;try{await t.acknowledgeAlarm(N,"现场自处理完成（Mark Actioned）"),ue.delete(N),ye="已确认该告警并记录现场处理说明。",await ee()}catch(D){Me=D instanceof Error?D.message:String(D),Z()}})}),e.querySelectorAll("[data-to-wo]").forEach(B=>{B.addEventListener("click",async()=>{if(!i)return;Me="";const N=x.find(D=>D.id===B.dataset.toWo);if(N)try{await t.createWorkOrder({floorId:N.floorId,deviceId:N.deviceId,alarmId:N.id,title:`处置告警：${N.title}`,description:N.message}),ye=`已将「${N.title}」转为运维工单。`,await ee()}catch(D){Me=D instanceof Error?D.message:String(D),Z()}})}),e.querySelectorAll("[data-wo-status]").forEach(B=>{B.addEventListener("change",async()=>{if(!i)return;const N=B.dataset.woStatus,D=B.value;if(Me="",D==="cancelled"){if(t.mode!=="demo")return;const Ie=I.find(F=>F.id===N);if(Ie){const F=W(Ie);F.cancelled=!0,F.history.unshift({at:"刚刚",text:"将工单标记为「已取消」（不计入已关闭闭环率）"}),ye="工单已移入「已取消」分类并锁定编辑。",Z()}return}if(t.mode==="demo"&&(D==="resolved"||D==="closed")){ve=N,Le=D,Z();return}try{B.disabled=!0;const Ie=await t.updateWorkOrderStatus(N,D);if(Ie?.id!==N||Ie.status!==D)throw new Error("尚未收到该工单的状态确认。");const F=I.find(ae=>ae.id===N);F&&W(F).history.unshift({at:"刚刚",text:`状态变更为「${yn[D]}」`}),ye="工单状态已更新。",await ee()}catch(Ie){Me=Ie instanceof Error?Ie.message:String(Ie),await ee()}})}),e.querySelector("[data-cancel-close-wo]")?.addEventListener("click",()=>{ve=null,Z()}),e.querySelectorAll("[data-close-wo-form]").forEach(B=>{B.addEventListener("submit",async N=>{if(N.preventDefault(),!i||t.mode!=="demo")return;const D=B.dataset.closeWoForm,Ie=new FormData(B),F=String(Ie.get("cause")??"").trim(),ae=String(Ie.get("solution")??"").trim(),Ge=String(Ie.get("actualCost")??"").trim();try{await t.updateWorkOrderStatus(D,Le);const ot=I.find(Je=>Je.id===D);if(ot){const Je=W(ot);Je.cause=F,Je.solution=ae,Ge&&(Je.actualCost=Ge),Je.history.unshift({at:"刚刚",text:`流转至「${yn[Le]}」｜ 根因：${F}`})}ve=null,V=D,ye=`工单已更新为「${yn[Le]}」，根因与方案已沉淀归档。`,await ee()}catch(ot){Me=ot instanceof Error?ot.message:String(ot),Z()}})}),e.querySelectorAll("[data-wo-task]").forEach(B=>{B.addEventListener("change",()=>{if(!i)return;const N=I.find(F=>F.id===B.dataset.woTask);if(!N)return;const Ie=W(N).tasks.find(F=>F.id===B.dataset.taskId);Ie&&(Ie.done=B.checked),Z()})})}await ee()}function ba(e){if(typeof e=="number"&&Number.isFinite(e))return String(e);const t=String(e??"");return'"'+(/^\s*[=+@-]|^[\t\r\n]/.test(t)?"'"+t:t).replaceAll('"','""')+'"'}const dc=_e("chevron-down",12),Vo=[{id:"energy",label:"能源",desc:"分项能耗、峰谷负荷与节能基线对比"},{id:"environment",label:"环境",desc:"ASHRAE 舒适带、室内温湿度与 CO₂ 空气质量"},{id:"occupancy",label:"占用",desc:"工位与会议室空间利用率分析"},{id:"health",label:"设备健康",desc:"在线率、通信延迟与数采断流分布"},{id:"carbon",label:"碳排放",desc:"等效碳排强度与节能减碳基线"}],pc={energy:{title:"分项能耗构成与节能估算",summary:"已实现月度节省约 ¥ 1,420（潜在可再挖潜 ¥ 680），主要来自非占用时段暖通降载。",items:[{name:"暖通空调系统",pct:54.2,detail:"1,206 kWh",color:"var(--pacom-chart-series-1)"},{name:"智能照明回路",pct:28.6,detail:"637 kWh",color:"var(--pacom-chart-series-2)"},{name:"实验仪器与插座",pct:12.4,detail:"276 kWh",color:"var(--pacom-chart-series-3)"},{name:"网关与公共设施",pct:4.8,detail:"107 kWh",color:"var(--pacom-chart-series-4)"}]},environment:{title:"ASHRAE 舒适带与室内空气质量",summary:"全天温湿度综合达标率 96.2%，室内空间 CO₂ 全程低于 650 ppm。",items:[{name:"温度舒适区间（22–25°C）",pct:96.2,detail:"均温 23.4°C",color:"var(--pacom-chart-series-3)"},{name:"相对湿度达标（40–60%）",pct:94.5,detail:"均湿 51%",color:"var(--pacom-chart-series-1)"},{name:"室内 CO₂ 优良（<600 ppm）",pct:98.1,detail:"峰值 540 ppm",color:"var(--pacom-chart-series-2)"}]},occupancy:{title:"空间类型利用率分布",summary:"工作日 09:30–17:30 为使用高峰，午间与晚间具备进一步节能空间。",items:[{name:"东侧实验区",pct:74,detail:"高频使用",color:"var(--pacom-chart-series-1)"},{name:"702 会议室",pct:62,detail:"日均 4.8 小时",color:"var(--pacom-chart-series-2)"},{name:"西侧办公区",pct:52,detail:"弹性工位",color:"var(--pacom-chart-series-3)"}]},health:{title:"子系统在线与通信健康度",summary:"边缘网关与照明/传感链路运行稳定，1 台 VAV 离线待复核。",items:[{name:"照明与调光回路",pct:100,detail:"全部在线",color:"var(--pacom-status-online)"},{name:"环境传感网络",pct:100,detail:"延迟 18 ms",color:"var(--pacom-chart-series-1)"},{name:"暖通末端控制",pct:50,detail:"1 台离线",color:"var(--pacom-status-warning)"}]},carbon:{title:"碳排放来源拆解",summary:"按华南电网排放因子折算，本周期较基线减少碳排约 86 kgCO₂e。",items:[{name:"暖通制冷碳排",pct:54.2,detail:"634 kgCO₂e",color:"var(--pacom-chart-series-1)"},{name:"照明用电碳排",pct:28.6,detail:"335 kgCO₂e",color:"var(--pacom-chart-series-2)"},{name:"设备与基础负荷",pct:17.2,detail:"201 kgCO₂e",color:"var(--pacom-chart-series-4)"}]}},uc=[{name:"14:00–16:00 峰值时段（主空调主机 + FCU）",pct:88,detail:"峰值 42.6 kW",color:"var(--pacom-status-warning)"},{name:"10:00–12:00 上午高峰（实验区全负荷）",pct:76,detail:"36.8 kW",color:"var(--pacom-chart-series-1)"},{name:"19:00–21:00 晚间值守（基础照明与通风）",pct:29,detail:"14.2 kW",color:"var(--pacom-chart-series-3)"}],Ma=[1,3,4,2,5,6].map(e=>`var(--pacom-chart-series-${e})`);function zl(e){return e<Ma.length?"none":`${4+Math.floor(e/Ma.length)*2} 3`}function Ks(e){return`<svg aria-hidden="true" width="20" height="8" viewBox="0 0 20 8" style="flex:none"><line x1="1" x2="19" y1="4" y2="4" stroke="${Ma[e%Ma.length]}" stroke-width="2" stroke-linecap="round" stroke-dasharray="${zl(e)}"/></svg>`}function Ys(e){let t=0;for(const a of e)t=Math.imul(t,31)+a.charCodeAt(0)>>>0;return t%Ma.length}function mc(e,t){const a=new Set(e),o=new Map([...t].filter(([l])=>a.has(l))),s=new Set(o.values());for(const l of[...a].sort()){if(o.has(l))continue;const i=Ys(l);let d=0,g=i;for(;s.has(g);)d++,g=Math.floor(d/Ma.length)*Ma.length+(i+d)%Ma.length;o.set(l,g),s.add(g)}return o}function fc(e,t){const a=Number(String(e).replaceAll(",","")),o=t??"";return Number.isFinite(a)?o==="kWh"&&Math.abs(a)>=1e4?{value:(a/1e3).toFixed(1),unit:"MWh",title:`精确值：${a.toLocaleString("en-US")} kWh`}:{value:Number.isInteger(a)?a.toLocaleString("en-US"):a.toLocaleString("en-US",{maximumFractionDigits:1}),unit:o,title:`${a.toLocaleString("en-US")} ${o}`.trim()}:{value:e,unit:o,title:`${e} ${o}`.trim()}}function vc(e,t){const a=Math.max(...e.series.map($=>Math.max($.value,$.baseline??0)),1),o=46,s=34,l=36,i=Math.max(e.series.length*(o+s)+l*2,620),d=228,g=184,m=132,c=[0,.25,.5,.75,1].map($=>{const y=Math.round(g-$*m);return`<line x1="${l-8}" y1="${y}" x2="${i-18}" y2="${y}" stroke="color-mix(in oklch, var(--pacom-stroke-light) 55%, transparent)" stroke-dasharray="${$===0?"0":"3 3"}" />`}).join(""),v=e.series.map(($,y)=>{const x=l+y*(o+s),I=Math.max(0,Math.round($.value/a*m)),f=g-I,p=typeof $.baseline=="number"&&$.value>$.baseline*1.08,S=p?`<rect x="${x-8}" y="34" width="${o+16}" height="${g-34}" rx="8" fill="color-mix(in oklch, var(--pacom-status-critical) 9%, transparent)" />`:"",L=typeof $.baseline=="number"?`<line x1="${x-5}" y1="${Math.round(g-$.baseline/a*m)}" x2="${x+o+5}" y2="${Math.round(g-$.baseline/a*m)}" stroke="var(--pacom-chart-series-2)" stroke-width="1.5" stroke-dasharray="3 2" opacity="0.6" />`:"",_=t&&(p||y===1)?`<g><title>${p?"事件：告警触发 / 负荷超基线":"事件：执行节能排程下发"}</title><circle cx="${x+o/2}" cy="18" r="7" fill="${p?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"}" /><text x="${x+o/2}" y="21" text-anchor="middle" font-size="8.5" font-weight="500" fill="var(--pacom-surface-card)">${p?"!":"S"}</text></g>`:"",K=$.value>=1e4?`${($.value/1e3).toFixed(1)}k`:$.value.toLocaleString("en-US");return`
        ${S}
        ${L}
        ${_}
        <g>
          <title>${n($.label)}：实测 ${$.value.toLocaleString("en-US")} ${n(e.unit)}${$.baseline!==void 0?` / 基线 ${$.baseline.toLocaleString("en-US")} ${n(e.unit)}`:""}</title>
          <rect x="${x}" y="${f}" width="${o}" height="${I}" rx="7" fill="${p?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"}" opacity="0.88" />
        </g>
        <text x="${x+o/2}" y="${f-8}" text-anchor="middle" font-size="11" font-weight="500" fill="var(--pacom-text-primary)">${K}</text>
        <text x="${x+o/2}" y="${g+22}" text-anchor="middle" font-size="11" fill="var(--pacom-text-secondary)">${n($.label)}</text>
      `}).join("");return`
    <svg viewBox="0 0 ${i} ${d}" style="width:100%; height:232px; display:block;" role="img" aria-label="${n(e.category)} 趋势图">
      ${c}
      ${v}
    </svg>
  `}function gc(e){const t=e.connectivity==="offline";if(e.category==="hvac"){const a=Number(e.telemetry.setpoint?.value??24);return[{id:`${e.id}:temp`,deviceId:e.id,deviceName:e.name,pointKey:"temp",label:"室内温度",unit:"°C",points:t?[23.8,24,24.1,null,null,null,null,null]:[a+.8,a+.6,a+.3,a,a-.2,a+.1,a+.2,a],offline:t},{id:`${e.id}:setpoint`,deviceId:e.id,deviceName:e.name,pointKey:"setpoint",label:"设定温度",unit:"°C",points:t?[24,24,24,null,null,null,null,null]:[a,a,a,a,a,a,a,a],offline:t},{id:`${e.id}:valve`,deviceId:e.id,deviceName:e.name,pointKey:"valve",label:"冷阀开度",unit:"%",points:t?[42,46,51,null,null,null,null,null]:[20,24,38,62,74,68,52,30],offline:t}]}if(e.category==="lighting"){const a=Number(e.telemetry.dimming?.value??60);return[{id:`${e.id}:dimming`,deviceId:e.id,deviceName:e.name,pointKey:"dimming",label:"回路亮度",unit:"%",points:[0,0,Math.round(a*.8),a,a,Math.round(a*.6),a,Math.round(a*.9)],offline:t},{id:`${e.id}:power`,deviceId:e.id,deviceName:e.name,pointKey:"power",label:"实时功率",unit:"W",points:[12,12,220,285,290,175,280,245],offline:t}]}if(e.category==="sensor"){const a=Number(e.telemetry.temp?.value??23.4);return[{id:`${e.id}:temp`,deviceId:e.id,deviceName:e.name,pointKey:"temp",label:"室内温度",unit:"°C",points:[a-.5,a-.3,a,a+.3,a+.5,a+.2,a+.1,a],offline:t},{id:`${e.id}:co2`,deviceId:e.id,deviceName:e.name,pointKey:"co2",label:"CO₂ 浓度",unit:"ppm",points:[410,415,440,520,580,540,495,430],offline:t},{id:`${e.id}:humidity`,deviceId:e.id,deviceName:e.name,pointKey:"humidity",label:"相对湿度",unit:"%RH",points:[49,50,51,52,53,51,50,49],offline:t}]}return[{id:`${e.id}:latency`,deviceId:e.id,deviceName:e.name,pointKey:"latency",label:"心跳延迟",unit:"ms",points:[16,18,17,19,18,17,18,18],offline:t}]}function bc(e){const t=e.points.filter(d=>typeof d=="number");if(!t.length)return{min:"-",avg:"-",max:"-",curr:"离线"};const a=Math.min(...t),o=Math.max(...t),s=t.reduce((d,g)=>d+g,0)/t.length,l=e.points[e.points.length-1],i=d=>Math.abs(d)<100&&!Number.isInteger(d)?d.toFixed(1):Math.round(d).toString();return{min:i(a),avg:s.toFixed(Math.abs(s)<100?1:0),max:i(o),curr:typeof l=="number"?i(l):"离线"}}function hc(e,t,a){const o=["00:00","03:00","06:00","09:00","12:00","15:00","18:00","21:00"];if(!e.length)return'<div class="pacom-empty-state"><strong>尚未勾选设备测点</strong><span>请在左侧展开设备并勾选 1 个或多个测点以开始多点时序对比。</span></div>';const s=(i,d)=>{const f=[];for(const V of i)for(const se of V.points)typeof se=="number"&&f.push(se);const p=f.length?Math.min(...f)*.92:0,S=f.length?Math.max(...f)*1.08:100,L=Math.max(S-p,1),_=[0,.5,1].map(V=>{const se=Math.round(26+106*(1-V)),ve=(p+L*V).toFixed(L<15?1:0);return`
          <line x1="44" y1="${se}" x2="662" y2="${se}" stroke="color-mix(in oklch, var(--pacom-stroke-light) 50%, transparent)" stroke-dasharray="${V===0?"0":"3 3"}" />
          <text x="38" y="${se+3}" text-anchor="end" font-size="10" fill="var(--pacom-text-secondary)">${ve}</text>
        `}).join(""),K=o.map((V,se)=>`<text x="${44+se/(o.length-1)*618}" y="152" text-anchor="middle" font-size="10" fill="var(--pacom-text-secondary)">${V}</text>`).join(""),Y=i.map((V,se)=>{const ve=Ma[V.colorIdx%Ma.length],Le=V.points,ue=[];let je=44,Ne=26+106/2,de=!1;Le.forEach((z,q)=>{const O=44+q/(Le.length-1)*618;if(typeof z=="number"){const P=26+106*(1-(z-p)/L);ue.push(`${O.toFixed(1)},${P.toFixed(1)}`),je=O,Ne=P}else de=!0});const ke=a?Le.map((z,q)=>{if(typeof z!="number")return null;const O=44+q/(Le.length-1)*618,G=26+106*(1-(z*.96-p)/L);return`${O.toFixed(1)},${G.toFixed(1)}`}).filter(Boolean).join(" "):"";return`
          ${ke?`<polyline fill="none" stroke="${ve}" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.42" points="${ke}" />`:""}
          ${ue.length?`<polyline fill="none" stroke="${ve}" stroke-width="2" stroke-dasharray="${zl(V.colorIdx)}" stroke-linecap="round" stroke-linejoin="round" points="${ue.join(" ")}" />`:""}
          ${de?`<line x1="${je.toFixed(1)}" y1="${Ne.toFixed(1)}" x2="662" y2="${Ne.toFixed(1)}" stroke="var(--pacom-status-offline)" stroke-width="1.6" stroke-dasharray="4 4" /><text x="658" y="${Ne-6}" text-anchor="end" font-size="10" fill="var(--pacom-status-warning)">No Data（断流离线）</text>`:""}
        `}).join(""),Q=`
      <g><title>09:00 自动执行早间预冷排程</title><circle cx="${44+3/7*618}" cy="12" r="6" fill="var(--pacom-chart-series-1)" /><text x="${44+3/7*618}" y="14.8" text-anchor="middle" font-size="7.5" font-weight="500" fill="var(--pacom-surface-card)">S</text></g>
      <g><title>15:00 VAV-02 通信离线告警</title><circle cx="${44+5/7*618}" cy="12" r="6" fill="var(--pacom-status-warning)" /><text x="${44+5/7*618}" y="15" text-anchor="middle" font-size="8" fill="var(--pacom-surface-card)">!</text></g>
    `,oe=i.map((V,se)=>{const ve=bc(V);return`
          <tr>
            <td><span style="display:inline-flex; align-items:center; gap:6px;">${Ks(V.colorIdx)}${n(V.deviceName)} ｜ ${n(V.label)}</span></td>
            <td><strong>${n(ve.curr)}</strong> <span class="pacom-row-sub">${n(V.unit)}</span></td>
            <td>${n(ve.min)} <span class="pacom-row-sub">${n(V.unit)}</span></td>
            <td>${n(ve.avg)} <span class="pacom-row-sub">${n(V.unit)}</span></td>
            <td>${n(ve.max)} <span class="pacom-row-sub">${n(V.unit)}</span></td>
          </tr>`}).join("");return`
      <div class="pacom-card" style="padding:14px 16px; gap:10px;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
          <strong role="heading" aria-level="3" style="font-size:13px;">${n(d)}</strong>
          <div style="display:flex; gap:10px; flex-wrap:wrap; font-size:12px;">
            ${i.map((V,se)=>`<span style="display:inline-flex; align-items:center; gap:5px;">${Ks(V.colorIdx)}${n(V.deviceName)}｜${n(V.label)}</span>`).join("")}
          </div>
        </div>
        <svg viewBox="0 0 680 158" style="width:100%; height:158px; display:block;">
          ${_}
          ${K}
          ${Q}
          ${Y}
        </svg>
        <div class="pacom-table-wrap" data-scroll-pane="${n(d)}" style="border-top:var(--hw) solid var(--pacom-border-subtle); padding-top:6px;">
          <table class="pacom-table" style="font-size:12px;">
            <thead><tr><th>测点</th><th>当前值</th><th>最小值 (Min)</th><th>平均值 (Avg)</th><th>最大值 (Max)</th></tr></thead>
            <tbody>${oe}</tbody>
          </table>
        </div>
      </div>
    `};if(t==="shared")return s(e,"单图叠合对比（Shared）");const l=new Map;for(const i of e){const d=l.get(i.unit)??[];d.push(i),l.set(i.unit,d)}return Array.from(l.entries()).map(([i,d])=>s(d,`按单位分组泳道（${i}）`)).join("")}function yc(e){const t=[["时段",`数值 (${e.unit})`,`基线 (${e.unit})`].map(ba).join(","),...e.series.map(l=>[l.label,l.value,l.baseline].map(ba).join(","))],a=new Blob([`\uFEFF${t.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),o=URL.createObjectURL(a),s=document.createElement("a");s.href=o,s.download=`pacom-${e.category}-${e.range}.csv`,s.click(),URL.revokeObjectURL(o)}function $c(e){const t=["00:00","03:00","06:00","09:00","12:00","15:00","18:00","21:00"],a=["时间",...e.map(d=>`${d.deviceName}｜${d.label}(${d.unit})`)].map(ba).join(","),o=t.map((d,g)=>[d,...e.map(m=>m.points[g]??"No Data")].map(ba).join(",")),s=new Blob([`\uFEFF${[a,...o].join(`
`)}`],{type:"text/csv;charset=utf-8;"}),l=URL.createObjectURL(s),i=document.createElement("a");i.href=l,i.download="pacom-timeseries-export.csv",i.click(),URL.revokeObjectURL(l)}async function wc(e,t,a){const o=new URLSearchParams(window.location.hash.split("?")[1]??""),s=o.get("tab"),l=o.get("cat"),i=o.get("device"),d=o.get("points"),g=o.get("mode"),m=o.get("interval");let c=s==="timeseries"?"timeseries":l&&Vo.some(We=>We.id===l)?l:"energy",v="7d",$="2026-11-16",y="2026-11-23";const x=await t.getSpatialTree(),I=Ha(x,a.scope),f=!!a.scope.allowedZoneIds?.length||a.role==="operator"||a.role==="space_user",p=t.mode!=="demo";function S(We){if(I.projects.length===0)return{scope:{level:"all-projects"},scopeId:"",scopeLabel:"暂无授权空间",floorIds:[]};if(We.level==="all-projects")return{scope:We,scopeId:"",scopeLabel:"全部项目",floorIds:I.floors.map(D=>D.id)};const Pe=I.floors[0],Be=Pe?I.buildings.find(D=>D.id===Pe.buildingId):I.buildings[0],B=Be?I.projects.find(D=>D.id===Be.projectId):I.projects[0],N=()=>Pe&&Be&&B?{scope:{level:"floor",projectId:B.id,buildingId:Be.id,floorId:Pe.id},scopeId:Pe.id,scopeLabel:`${B.name} / ${Be.name} / ${Pe.name}`,floorIds:[Pe.id]}:Be&&B?{scope:{level:"building",projectId:B.id,buildingId:Be.id},scopeId:f?"":Be.id,scopeLabel:`${B.name} / ${Be.name}`,floorIds:[]}:{scope:{level:"project",projectId:B.id},scopeId:f?"":B.id,scopeLabel:B.name,floorIds:[]};if(We.level==="floor"){const D=I.floors.find(Ie=>Ie.id===We.floorId);if(D){const Ie=I.buildings.find(ae=>ae.id===D.buildingId),F=Ie?I.projects.find(ae=>ae.id===Ie.projectId):void 0;return{scope:{level:"floor",projectId:F?.id??We.projectId,buildingId:Ie?.id??We.buildingId,floorId:D.id},scopeId:D.id,scopeLabel:[F?.name,Ie?.name,D.name].filter(Boolean).join(" / "),floorIds:[D.id]}}return N()}if(We.level==="building"){const D=I.buildings.find(Ie=>Ie.id===We.buildingId);if(D){const Ie=I.projects.find(F=>F.id===D.projectId);return{scope:{level:"building",projectId:Ie?.id??We.projectId,buildingId:D.id},scopeId:f?"":D.id,scopeLabel:[Ie?.name,D.name].filter(Boolean).join(" / "),floorIds:I.floors.filter(F=>F.buildingId===D.id).map(F=>F.id)}}return N()}if(We.level==="project"){const D=I.projects.find(Ie=>Ie.id===We.projectId);if(D){const Ie=new Set(I.buildings.filter(F=>F.projectId===D.id).map(F=>F.id));return{scope:{level:"project",projectId:D.id},scopeId:f?"":D.id,scopeLabel:D.name,floorIds:I.floors.filter(F=>Ie.has(F.buildingId)).map(F=>F.id)}}return N()}return N()}const L=S(ln());let _=L.scope;const K=Xn();let Y=!1,Q=L.scopeId,oe=L.scopeLabel,V=L.floorIds,se="chart",ve=!p,Le="breakdown",ue=!1,je=[],Ne=null,de=null,ke=0,z=0,q=[],O=!1,P="",G=[];const ye=new Map;let Me=[],ne=new Map;const W=new Set,ee=new Set;let Ve=[];function $e(We){if(ye.clear(),Me=[],p){W.clear(),ee.clear(),Ve=[];return}G.forEach(Be=>{const B=gc(Be).map(N=>({...N,colorIdx:Ys(N.id)}));ye.set(Be.id,B),Me.push(...B)}),W.clear(),ee.clear();const Pe=[];if(We&&d?d.split(",").forEach(Be=>{Me.some(B=>B.id===Be)&&Pe.push(Be)}):We&&i&&ye.has(i)&&(ye.get(i)??[]).slice(0,2).forEach(Be=>Pe.push(Be.id)),!Pe.length){const Be=G.find(D=>D.category==="hvac"),B=G.find(D=>D.category==="sensor"),N=G.find(D=>D.category==="lighting");Be&&(ye.get(Be.id)??[]).slice(0,2).forEach(D=>Pe.push(D.id)),B&&(ye.get(B.id)??[]).slice(0,1).forEach(D=>Pe.push(D.id)),N&&(ye.get(N.id)??[]).slice(0,1).forEach(D=>Pe.push(D.id)),Pe.length||Me.slice(0,3).forEach(D=>Pe.push(D.id))}Pe.forEach(Be=>W.add(Be)),G.filter((Be,B)=>B<2||(ye.get(Be.id)??[]).some(N=>W.has(N.id))).forEach(Be=>ee.add(Be.id)),Ve=[{id:"fav-hvac",name:"空调温控与 CO₂ 联动对照",pointIds:Me.filter(Be=>Be.pointKey==="temp"||Be.pointKey==="setpoint"||Be.pointKey==="co2").slice(0,4).map(Be=>Be.id),mode:"grouped",interval:"1h"},{id:"fav-light",name:"照明回路亮度与功率对比",pointIds:Me.filter(Be=>Be.pointKey==="dimming"||Be.pointKey==="power").slice(0,4).map(Be=>Be.id),mode:"grouped",interval:"15m"}]}async function Z(We){if(p)return;const Pe=++z,Be=[...V];We||(G=[],$e(!1));const B=await Promise.allSettled(Be.map(async N=>ja(await t.getFloorDevices(N),N,a.scope)));Pe===z&&(q=Be.filter((N,D)=>B[D]?.status==="rejected"),G=B.flatMap(N=>N.status==="fulfilled"?N.value:[]),$e(We),!We&&c==="timeseries"&&Xe())}await Z(!0);let M=g==="shared"||g==="grouped"?g:"grouped",fe=m==="15m"||m==="1h"||m==="1d"?m:"1h",Re=!1,re="";function Ce(){return v==="custom"&&!p?"30d":v==="custom"?"7d":v}async function we(){const We=++ke,Pe=Q,Be=oe,B=c==="timeseries"?"energy":c,N=Ce();if(!Pe){Ne=null,de=null,je=[],P="";const D=new Set(V),Ie=f?I.floors.filter(ae=>D.has(ae.id)).map(ae=>{const Ge=I.buildings.find(Je=>Je.id===ae.buildingId),ot=I.projects.find(Je=>Je.id===Ge.projectId);return{id:ae.id,label:[ot.name,Ge.name,ae.name].join(" / "),key:ra({level:"floor",projectId:ot.id,buildingId:Ge.id,floorId:ae.id})}}):I.projects.map(ae=>({id:ae.id,label:ae.name,key:ra({level:"project",projectId:ae.id})}));if(O=Ie.length>0&&c!=="timeseries",Xe(),!O)return;const F=await Promise.all(Ie.map(async ae=>{try{const Ge=await t.getAnalysisReport(B,N,ae.id);if(Ge.scopeId!==ae.id||Ge.category!==B||Ge.range!==N)throw Error("返回的报表范围不符");const ot=Ge.kpis[0];return{...ae,value:ot?[ot.label,ot.value,ot.unit].filter(Boolean).join(" "):"暂无指标"}}catch(Ge){return{...ae,value:ha(Ge).status==="forbidden"?"无权查看报表":"报表读取失败"}}}));if(We!==ke)return;je=F,O=!1,Xe();return}O=!0,P="",Xe();try{const D=await t.getAnalysisReport(B,N,Pe);if(We!==ke)return;if(D?.scopeId!==Pe||D.category!==B||D.range!==N)throw new Error("报表范围、分类或期间与当前选择不一致，请重新加载。");Ne=D,de={scopeId:Pe,scopeLabel:Be,category:B,range:N},O=!1,Xe()}catch(D){if(We!==ke)return;Ne=null,de=null,O=!1,P=D instanceof Error?D.message:String(D),Xe()}}function Xe(){if(Y&&K.deferWhileComposing(Xe))return;if(!I.projects.length){Aa(e,"analysis",{scrollContext:[c,ra(_)],body:`
          <div class="pacom-workspace-tools">
            ${K.render({placement:"content",tree:I,session:a,scope:_,isOpen:Y})}
          </div>

          <div class="pacom-content-page">
            <div class="pacom-card">
              <div class="pacom-empty-state">
                <strong>当前无可分析空间</strong>
                <span>您的账号暂未分配可查看的项目或楼层范围，请联系管理员授权。</span>
              </div>
            </div>
          </div>
      `});return}const We=c==="timeseries",Pe=c==="timeseries"?"energy":c,Be=Ce(),B=!!(!O&&!P&&Ne&&de&&de.scopeId===Q&&de.category===Pe&&de.range===Be),N=Vo.find(w=>w.id===Pe)??Vo[0],D=B?Ne:null,Ie=_.level==="floor"?_.floorId:null,F=Ie?I.floors.find(w=>w.id===Ie):I.floors.find(w=>V.includes(w.id)&&!!w.plan?.imageUrl),ae=D?D.zoneBreakdown.filter(w=>w.status==="warning"):[],Ge=pc[Pe],ot=D?Math.max(...D.zoneBreakdown.map(w=>w.value),1):1,Je=Me.filter(w=>W.has(w.id));ne=mc(Je.map(w=>w.id),ne);for(const w of Me)w.colorIdx=ne.get(w.id)??Ys(w.id);const $t=We?!q.length&&!p&&!O&&Je.length>0:B;Aa(e,"analysis",{scrollContext:[c,ra(_)],body:`
          <div class="pacom-workspace-tools">
            ${K.render({placement:"content",tree:I,session:a,scope:_,isOpen:Y})}
            <div class="pacom-workspace-actions">
              <select class="pacom-select" name="analysisRange" data-range-select aria-label="选择时间范围" style="height:32px; width:108px;">
                <option value="today" ${v==="today"?"selected":""}>今日</option>
                <option value="7d" ${v==="7d"?"selected":""}>近 7 天</option>
                <option value="30d" ${v==="30d"?"selected":""}>近 30 天</option>
                ${p?"":`<option value="custom" ${v==="custom"?"selected":""}>自定义范围</option>`}
              </select>
              <button class="pacom-btn" data-export-csv="1" ${$t?"":"disabled"}>导出 CSV</button>
              ${!We&&Q?`<button class="pacom-btn ${ue?"pacom-btn--primary":""}" data-toggle-canvas="1">${ue?"关闭对照":"空间对照"}</button>`:""}
            </div>
          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="分析维度">
            ${Vo.map(w=>`<button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${c===w.id}" data-cat="${w.id}">${w.label}</button>`).join("")}
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${c==="timeseries"}" data-cat="timeseries">多点时序</button>
          </nav>
          ${v==="custom"?`
              <div class="pacom-header-toolbar" style="justify-content:flex-end;">
                <div style="display:inline-flex; align-items:center; gap:8px; font-size:12px;">
                  <span class="pacom-row-sub">自定义统计区间（最长支持 371 天）：</span>
                  <input class="pacom-input" name="customStart" type="date" style="width:136px; height:28px;" value="${n($)}" data-custom-start />
                  <span class="pacom-row-sub">至</span>
                  <input class="pacom-input" name="customEnd" type="date" style="width:136px; height:28px;" value="${n(y)}" data-custom-end />
                </div>
              </div>`:""}


        ${!Q&&!We?`<section class="pacom-settings-card pacom-project-directory" aria-label="${f?"分楼层分析":"分项目分析"}"><h3 class="pacom-section-title">${f?"授权楼层":"项目"} · ${N?.label??Pe}</h3>
                ${O?'<p role="status">正在读取各范围的报表…</p>':je.map(w=>`<button type="button" class="pacom-project-directory-row" data-global-space-pick="${n(w.key)}">
                <strong>${n(w.label)}</strong><span>${n(w.value)} ${_e("chevron-right",16)}</span></button>`).join("")||"<p>暂无可分析的楼层</p>"}
              </section>`:We?p?`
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
                    <span class="pacom-row-sub">已选 ${Je.length} 个测点</span>
                  </div>
                  <div style="display:flex; flex-direction:column; gap:4px;">
                    <span class="pacom-row-sub">常用收藏视图</span>
                    ${Ve.map(w=>`<button type="button" class="pacom-btn" style="height:28px; justify-content:flex-start; font-size:12px;" data-load-fav="${n(w.id)}">${_e("star",14)}<span style="overflow:hidden;text-overflow:ellipsis;">${n(w.name)}</span></button>`).join("")}
                    <button type="button" class="pacom-btn pacom-btn--ghost" style="height:26px; font-size:12px;" data-save-fav="1">+ 保存当前为收藏</button>
                  </div>
                </div>
                <div class="pacom-list">
                  ${G.map(w=>{const E=ye.get(w.id)??[],R=ee.has(w.id),T=E.filter(me=>W.has(me.id)).length;return`
                        <div style="display:flex; flex-direction:column; gap:2px;">
                          <button type="button" class="pacom-row" data-ts-expand="${n(w.id)}" style="cursor:pointer; justify-content:space-between;" title="${n(w.name)}">
                            <div style="display:flex; align-items:center; gap:6px; min-width:0; flex:1;">
                              <span style="display:inline-flex; transition:transform 140ms ease; transform:rotate(${R?"0deg":"-90deg"}); opacity:0.65;">${dc}</span>
                              <div style="min-width:0; flex:1; text-align:left;">
                                <div class="pacom-row-title" style="font-size:13px;">${n(w.name)}</div>
                                <div class="pacom-row-sub">${E.length} 个测点 ｜ ${w.connectivity==="online"?"在线":"离线"}</div>
                              </div>
                            </div>
                            ${T>0?`<span class="pacom-badge pacom-badge--accent">${T}</span>`:""}
                          </button>
                          ${R?`<div style="display:flex; flex-direction:column; gap:2px; padding-left:20px; padding-bottom:4px;">
                                  ${E.map(me=>{const Ee=W.has(me.id);return`
                                        <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding:5px 8px; border-radius:var(--pacom-control-radius); cursor:pointer; font-size:12px; background:${Ee?"var(--pacom-surface-recessed)":"transparent"};">
                                          <span style="display:inline-flex; align-items:center; gap:6px;">
                                            <input type="checkbox" name="tsPoint-${n(me.id)}" data-ts-point="${n(me.id)}" ${Ee?"checked":""} />
                                            ${Ks(me.colorIdx)}
                                            <span style="color:var(--pacom-text-primary);">${n(me.label)}</span>
                                          </span>
                                          <span class="pacom-row-sub">${n(me.unit)}</span>
                                        </label>`}).join("")}
                                </div>`:""}
                        </div>`}).join("")}
                </div>
              </aside>
              <div class="pacom-subnav-main">
                ${re?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${n(re)}</span></div>`:""}
                <div class="pacom-section-head">
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    <h2 class="pacom-section-title">多测点实时遥测对比（Time Series）</h2>
                    <span class="pacom-row-sub" style="display:inline-flex; align-items:center; gap:6px;">${_e("clock",12)} 排程(S) ｜ ${_e("triangle-alert",12)} 告警(!) ｜ 虚线为断流/上周同期</span>
                  </div>
                  <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                    <label style="display:inline-flex; align-items:center; gap:6px; font-size:12px; color:var(--pacom-text-secondary); cursor:pointer;">
                      <span>对比上周同期</span>
                      <button type="button" class="pacom-switch" role="switch" aria-checked="${Re}" data-ts-compare="1" aria-label="叠加对比上周同期曲线">
                        <span class="pacom-switch-thumb"></span>
                      </button>
                    </label>
                    <select class="pacom-select" name="tsInterval" data-ts-interval aria-label="采样粒度" style="height:28px; font-size:12px;">
                      <option value="15m" ${fe==="15m"?"selected":""}>15 分钟</option>
                      <option value="1h" ${fe==="1h"?"selected":""}>1 小时</option>
                      <option value="1d" ${fe==="1d"?"selected":""}>1 天</option>
                    </select>
                    <div class="pacom-tabs" role="group" aria-label="时序单位分组">
                      <button class="pacom-tab" aria-pressed="${M==="grouped"}" data-ts-mode="grouped">按单位分组</button>
                      <button class="pacom-tab" aria-pressed="${M==="shared"}" data-ts-mode="shared">单图叠合</button>
                    </div>
                    <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-ts-share="1">复制分享链接</button>
                  </div>
                </div>
                ${hc(Je,M,Re)}
              </div>
            </div>`:P?`
              <div class="pacom-content-page">
                <div class="pacom-alert-banner">分析报表加载失败：${n(P)}</div>
              </div>`:D?`
            <div class="pacom-content-page">
              <div class="pacom-kpi-strip" role="region" aria-label="核心统计指标">
                ${D.kpis.map(w=>{const E=fc(w.value,w.unit);return`
                      <div class="pacom-kpi-cell" title="${n(E.title)}">
                        <span class="pacom-kpi-label">${n(w.label)}</span>
                        <div class="pacom-kpi-value">
                          <span>${n(E.value)}</span>
                          ${E.unit?`<span class="pacom-kpi-unit">${n(E.unit)}</span>`:""}
                        </div>
                        <span class="pacom-kpi-delta">${n(w.delta??"")}</span>
                      </div>`}).join("")}
              </div>

              <section class="pacom-section">
                <div class="pacom-section-head">
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    <h2 class="pacom-section-title">${n(N?.label??"趋势")}趋势（${n(D.unit)}）</h2>
                    ${p?"":'<span class="pacom-badge pacom-badge--online">数据完整度 99.4%</span>'}
                    <span class="pacom-row-sub">口径：${n(oe)} ｜ 更新于 ${n(D.updatedAt.slice(5,16).replace("T"," "))}</span>
                  </div>
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    ${p?"":`<label style="display:inline-flex; align-items:center; gap:6px; font-size:12px; color:var(--pacom-text-secondary); cursor:pointer;">
                      <span>叠加事件标记</span>
                      <button type="button" class="pacom-switch" role="switch" aria-checked="${ve}" data-toggle-events="1" aria-label="叠加告警与指令事件标记">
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
                      ${ae.length>0?`关注：${ae.map(w=>n(w.zoneName)).join("、")} 指标偏高，建议前往场景优化启停时段。`:p?"":`${n(N?.desc??"空间运行洞察")} ｜ ${n(Ge.summary)}`}
                    </span>
                    <button class="pacom-btn pacom-btn--ghost" style="height:26px; padding:0 8px; font-size:12px;" data-go-strategy="1">去场景优化 →</button>
                  </div>
                  ${se==="chart"?D.series.length?vc(D,ve&&!p):"<p>当前期间暂无趋势记录</p>":`
                      <div class="pacom-table-wrap">
                        <table class="pacom-table">
                          <thead>
                            <tr>
                              <th>统计时段</th>
                              <th>实测值（${n(D.unit)}）</th>
                              <th>基线参考</th>
                              <th>状态</th>
                            </tr>
                          </thead>
                          <tbody>
                            ${D.series.map(w=>{const E=typeof w.baseline=="number"&&w.value>w.baseline*1.08;return`
                                  <tr>
                                    <td><strong>${n(w.label)}</strong></td>
                                    <td>${w.value.toLocaleString("en-US")}</td>
                                    <td>${w.baseline!==void 0?w.baseline.toLocaleString("en-US"):"-"}</td>
                                    <td><span class="pacom-badge ${w.baseline===void 0?"pacom-badge--neutral":E?"pacom-badge--warning":"pacom-badge--online"}">${w.baseline===void 0?"无基线":E?"超基线":"正常"}</span></td>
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
                    <span class="pacom-row-sub">${D.zoneBreakdown.length} 个功能区</span>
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
                          ${D.zoneBreakdown.map(w=>{const E=Math.max(0,Math.round(w.value/ot*100));return`
                                <tr>
                                  <td style="font-weight:500;">${n(w.zoneName.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</td>
                                  <td style="width:140px;">
                                    <div style="height:6px; border-radius:999px; background:var(--pacom-surface-recessed); overflow:hidden;">
                                      <div style="width:${E}%; height:100%; border-radius:999px; background:${w.status==="warning"?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"};"></div>
                                    </div>
                                  </td>
                                  <td><strong>${w.value.toLocaleString("en-US")}</strong> <span class="pacom-row-sub">${n(w.unit)}</span></td>
                                  <td>
                                    <span class="pacom-badge ${w.status==="warning"?"pacom-badge--warning":"pacom-badge--online"}">
                                      ${w.status==="warning"?"偏高关注":"正常"}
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
                    <h2 class="pacom-section-title">${ue?`${n(F?.name??"当前范围")} 空间对照预览`:p?"报表范围":Pe==="energy"&&Le==="load"?"峰谷负荷分布（Load Profile）":Ge.title}</h2>
                    ${!p&&!ue&&Pe==="energy"?`
                        <div class="pacom-tabs" role="group" aria-label="能源分项与负荷">
                          <button class="pacom-tab" aria-pressed="${Le==="breakdown"}" data-energy-right="breakdown">分项构成</button>
                          <button class="pacom-tab" aria-pressed="${Le==="load"}" data-energy-right="load">峰谷负荷</button>
                        </div>`:`<span class="pacom-row-sub">${ue?"与首页状态独立":p?"":"当前周期结构占比"}</span>`}
                  </div>
                  <div class="pacom-card" style="flex:1; justify-content:center; gap:14px;">
                    ${ue?F?.plan?.imageUrl?`<img class="pacom-plan-img" src="${n(F.plan.imageUrl)}" alt="${n(F.name)} 平面图预览" style="max-height:240px; margin:0 auto;" />`:'<div class="pacom-empty-state"><strong>当前范围暂无平面图</strong><span>该楼层尚未上传平面图或当前选择为汇总范围。</span></div>':p?`<strong>${n(oe)}</strong><span class="pacom-row-sub">已返回 ${D.series.length} 个统计时段、${D.zoneBreakdown.length} 个功能区。分项节能与舒适带数据尚未接入。</span>`:`
                        ${Pe==="environment"?`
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
                        ${(Pe==="energy"&&Le==="load"?uc:Ge.items).map(w=>`
                            <div style="display:flex; flex-direction:column; gap:6px;">
                              <div style="display:flex; justify-content:space-between; align-items:center; font-size:13px;">
                                <span style="font-weight:500; color:var(--pacom-text-primary);">${w.name}</span>
                                <span class="pacom-row-sub">${w.detail} ｜ <strong style="color:var(--pacom-text-primary);">${w.pct}%</strong></span>
                              </div>
                              <div style="height:7px; border-radius:999px; background:var(--pacom-surface-recessed); overflow:hidden;">
                                <div style="width:${Math.min(100,w.pct)}%; height:100%; border-radius:999px; background:${w.color};"></div>
                              </div>
                            </div>`).join("")}`}
                  </div>
                </section>
              </div>
            </div>`:`
                <div class="pacom-content-page">
                  <div class="pacom-card">
                    <div class="pacom-empty-state">
                      <strong>正在加载 ${n(oe)} 的分析报表…</strong>
                      <span>数据加载完成前已暂停图表与导出操作，避免跨范围错配。</span>
                    </div>
                  </div>
                </div>`}
    `}),K.bind(e,{onToggle:()=>{Y=!Y,Xe(),Y&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{Y=!1},onPick:w=>{const E=S(w);_=E.scope,Q=E.scopeId,oe=E.scopeLabel,V=E.floorIds,Y=!1,de=null,Z(!1),we()}}),e.querySelector("[data-retry-points]")?.addEventListener("click",()=>{Z(!1)}),e.querySelectorAll("[data-cat]").forEach(w=>{w.addEventListener("click",()=>{c=w.dataset.cat??"energy",re="",c==="timeseries"?Xe():we()})}),e.querySelector("[data-range-select]")?.addEventListener("change",w=>{v=w.currentTarget.value??"7d",we()}),e.querySelector("[data-custom-start]")?.addEventListener("change",w=>{$=w.currentTarget.value}),e.querySelector("[data-custom-end]")?.addEventListener("change",w=>{y=w.currentTarget.value}),e.querySelectorAll("[data-chart-mode]").forEach(w=>{w.addEventListener("click",()=>{se=w.dataset.chartMode??"chart",Xe()})}),e.querySelector("[data-toggle-events]")?.addEventListener("click",()=>{ve=!ve,Xe()}),e.querySelectorAll("[data-energy-right]").forEach(w=>{w.addEventListener("click",()=>{Le=w.dataset.energyRight??"breakdown",Xe()})}),e.querySelector("[data-export-csv]")?.addEventListener("click",()=>{We?$t&&$c(Je):B&&D&&yc(D)}),e.querySelector("[data-toggle-canvas]")?.addEventListener("click",()=>{ue=!ue,Xe()}),e.querySelector("[data-go-strategy]")?.addEventListener("click",()=>{window.location.hash="#scenes"}),e.querySelectorAll("[data-ts-expand]").forEach(w=>{w.addEventListener("click",()=>{const E=w.dataset.tsExpand;E&&(ee.has(E)?ee.delete(E):ee.add(E),Xe())})}),e.querySelectorAll("[data-ts-point]").forEach(w=>{w.addEventListener("change",()=>{const E=w.dataset.tsPoint;E&&(w.checked?W.add(E):W.delete(E),re="",Xe())})}),e.querySelectorAll("[data-ts-mode]").forEach(w=>{w.addEventListener("click",()=>{M=w.dataset.tsMode??"grouped",Xe()})}),e.querySelector("[data-ts-interval]")?.addEventListener("change",w=>{fe=w.currentTarget.value??"1h",Xe()}),e.querySelector("[data-ts-compare]")?.addEventListener("click",()=>{Re=!Re,Xe()}),e.querySelector("[data-ts-share]")?.addEventListener("click",()=>{const E=`#analysis?tab=timeseries&points=${encodeURIComponent(Array.from(W).join(","))}&mode=${M}&interval=${fe}`,R=`${window.location.origin}${window.location.pathname}${E}`;navigator.clipboard?.writeText&&navigator.clipboard.writeText(R).catch(()=>{}),window.history.replaceState(null,"",E),re=`已复制分享链接（含 ${W.size} 个测点、${M==="grouped"?"按单位分组":"单图叠合"}、${fe} 粒度）。`,Xe()}),e.querySelectorAll("[data-load-fav]").forEach(w=>{w.addEventListener("click",()=>{const E=Ve.find(R=>R.id===w.dataset.loadFav);E&&(W.clear(),E.pointIds.forEach(R=>{W.add(R);const T=R.split(":")[0];T&&ee.add(T)}),M=E.mode,fe=E.interval,re=`已加载收藏视图「${E.name}」。`,Xe())})}),e.querySelector("[data-save-fav]")?.addEventListener("click",()=>{if(W.size===0)return;const w=`自定义对比 #${Ve.length+1}（${W.size} 测点）`;Ve.push({id:`fav-${Date.now()}`,name:w,pointIds:Array.from(W),mode:M,interval:fe}),re=`已保存当前时序配置为「${w}」。`,Xe()})}await we()}function Xs(e,t,a,o,s=!0,l=!0){return`<div><span class="reg-label" id="reg-image-label">${e==="project"?"项目图片":"楼宇图片"}</span><div class="reg-drop${a?" reg-has-image":""}" role="group" aria-labelledby="reg-image-label" data-reg-drop>
          <div data-object-preview><img alt="${e==="project"?"项目封面预览":"楼宇外观预览"}" ${a?`src="${n(a)}"`:"hidden"}></div>
          <div class="reg-drop-copy"><span data-image-caption>${n(o||"支持 JPG、PNG、WebP")}</span><span role="status" data-image-status></span></div>
          <label class="pacom-btn reg-upload">${_e("upload",16)}<span data-upload-caption>${a?"更换图片":"上传图片"}</span>
          <input type="file" name="${t}" class="dep-file-input" accept="image/jpeg,image/png,image/webp" data-object-image="${e}" ${s?"":"disabled"} aria-label="${a?"更换图片":"上传图片"}"></label>
          <button type="button" class="reg-text-action" data-remove-photo ${l&&a?"":"hidden"}>${e==="project"?"移除图片":"撤销选图"}</button></div></div>`}function Rl(e,t,a){const o=e.querySelector("[data-object-image]"),s=e.querySelector("[data-reg-drop]"),l=e.querySelector("[data-image-status]");o.oncancel=()=>o.focus({preventScroll:!0}),o.onchange=()=>{const g=o.files?.[0];o.value="",o.focus({preventScroll:!0}),a(g)},s.onclick=g=>{!t()&&!g.target.closest("label,button,input")&&o.click()};let i=0;const d=()=>{i=0,s.classList.remove("reg-drag-over"),l.textContent=""};s.ondragenter=g=>{!g.dataTransfer?.types.includes("Files")||t()||(g.preventDefault(),++i,s.classList.add("reg-drag-over"),l.textContent="松开即可添加图片")},s.ondragover=g=>{g.dataTransfer?.types.includes("Files")&&(g.preventDefault(),g.dataTransfer.dropEffect=t()?"none":"copy")},s.ondragleave=()=>{--i<=0&&d()},s.ondrop=g=>{g.preventDefault(),d(),t()||a(g.dataTransfer?.files[0])}}function Pl(e,t){const a=e.querySelector(".dep-modal-body");function o(){e.classList.toggle("reg-hidden-above",a.scrollTop>1),e.classList.toggle("reg-hidden-below",a.scrollHeight-a.clientHeight-a.scrollTop>1)}const s=new ResizeObserver(o);s.observe(a),s.observe(e.querySelector(".reg-fields")),a.addEventListener("scroll",o,{passive:!0,signal:t}),o(),t.addEventListener("abort",()=>s.disconnect(),{once:!0})}const Bl={GCJ02:"GCJ-02",WGS84:"WGS 84",CGCS2000:"CGCS2000"};function Jn(e){return!!e&&Object.hasOwn(Bl,e)}function Io(e){return Jn(e)?Bl[e]:e?"待核对":"未记录"}function Lo(e){return!!e&&Number.isFinite(e.lng)&&Math.abs(e.lng)<=180&&Number.isFinite(e.lat)&&Math.abs(e.lat)<=90}function Bi(e){return Lo(e)?`经度 ${e.lng.toFixed(6)}°，纬度 ${e.lat.toFixed(6)}°`:null}function gs(e,t){return!e||!t?!e&&!t:e.lng===t.lng&&e.lat===t.lat&&e.crs===t.crs}function Qo(e){return{lng:String(e?.lng??""),lat:String(e?.lat??""),crs:e?.crs??"",confirmed:!1,open:!1}}function Js(e,t){if(e.badInput)return{changed:!0,valid:!1,point:null};if(e.lng===String(t?.lng??"")&&e.lat===String(t?.lat??"")&&e.crs===(t?.crs??""))return{changed:!1,valid:!0,point:t??null};if(!e.lng.trim()&&!e.lat.trim())return{changed:!!t,valid:!0,point:null};if(!e.lng.trim()||!e.lat.trim()||!Jn(e.crs))return{changed:!0,valid:!1,point:null};const a={lng:Number(e.lng),lat:Number(e.lat),crs:e.crs};return{changed:!gs(a,t),valid:Lo(a),point:a}}function Sc(){return`<div class="reg-address-control"><input id="reg-address" class="pacom-input" name="pAddr" type="text" role="combobox" aria-autocomplete="list"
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
    <div class="reg-position" hidden><span data-position-text></span><button type="button" data-map-address-only>仅保留地址</button></div>`}const xn=e=>Math.log(Math.tan(Math.PI/4+e*Math.PI/360)),xc=e=>(2*Math.atan(Math.exp(e))-Math.PI/2)*180/Math.PI;function co(e,t){const a=e.bounds;return{lng:a.west+t.x*(a.east-a.west),lat:xc(xn(a.north)+t.y*(xn(a.south)-xn(a.north))),crs:e.crs}}function yo(e,t){const a=e.bounds;return{x:(t.lng-a.west)/(a.east-a.west),y:(xn(t.lat)-xn(a.north))/(xn(a.south)-xn(a.north))}}function Oa(e,t){if(!e||!jo(t)||t.crs!==e.crs)return!1;const{west:a,east:o,south:s,north:l}=e.bounds;return t.lng>=a&&t.lng<=o&&t.lat>=s&&t.lat<=l}function jo(e){return!!e&&Number.isFinite(e.lng)&&Math.abs(e.lng)<=180&&Number.isFinite(e.lat)&&Math.abs(e.lat)<85.1&&Jn(e.crs)}function ri(e){const t=e.bounds;if(!jo({lng:t.west,lat:t.north,crs:e.crs})||!jo({lng:t.east,lat:t.south,crs:e.crs})||t.west>=t.east||t.south>=t.north)throw Error("底图范围无效");const a=new URL(e.imageUrl,document.baseURI);if(a.origin!==location.origin||!/^https?:$/.test(a.protocol))throw Error("底图地址无效");return a.href}function ci(e,t){const a=document.createElement("a");a.textContent=t.attribution,/^https:\/\//.test(t.attributionUrl)&&(a.href=t.attributionUrl,a.target="_blank",a.rel="noopener noreferrer"),e.replaceChildren(...t.extentLabel?[t.extentLabel+" · "]:[],a),e.hidden=!1}function kc(e,t,a){const o=t.location,s=e.querySelector("img"),l=e.querySelector("figure"),i=e.querySelector("[role=status]"),d=l.querySelector(".reg-map-pin");let g;const m=async()=>{if(g?.abort(),!e.open||!l.hidden||!o?.confirmed)return;const c=g=new AbortController;i.textContent="正在读取地图…";try{const v=await a.frame({city:t.city,province:t.province,center:o},c.signal);if(c.signal.aborted)return;const $=ri(v);if(!Oa(v,o)){i.textContent=o.crs!==v.crs?"此底图与已保存位置的坐标系不同，暂时无法显示落点。":"已保存的位置超出此底图覆盖范围。";return}if(s.src=$,await s.decode(),c.signal.aborted)return;const y=yo(v,o);d.style.left=y.x*100+"%",d.style.top=y.y*100+"%",ci(l.querySelector("figcaption"),v),l.hidden=!1,i.textContent=""}catch{c.signal.aborted||(i.textContent="地图暂时无法加载，重新展开可重试。")}};return e.addEventListener("toggle",m),()=>{g?.abort(),e.removeEventListener("toggle",m)}}function Ic(e,t,a,o,s,l,i,d){const g=re=>e.querySelector(re),m=g("[name=pAddr]"),c=g("#reg-places"),v=g("#reg-map"),$=g("[data-map-canvas]"),y=g("[data-map-image]"),x=g(".reg-map-pin"),I=g("[data-map-attribution]"),f=g("[data-map-toggle]"),p=g("[data-map-status]"),S=g("[data-search-status]");let L=!1;const _=()=>d?d.preview():t.location;let K,Y=!1,Q=[],oe=-1,V,se,ve,Le,ue={x:.5,y:.5},je=1,Ne=0,de=0,ke=1,z=1;const q=(re,Ce,we)=>Math.max(Ce,Math.min(we,re)),O=re=>{S.textContent=re,S.hidden=!re};function P(){clearTimeout(V),se?.abort(),Q=[],oe=-1,c.hidden=!0,m.setAttribute("aria-expanded","false"),m.removeAttribute("aria-activedescendant"),O("")}function G(){if(!Y||!K||!t.open||!$.clientWidth||!y.naturalWidth)return;const re=$.clientWidth,Ce=$.clientHeight,we=Math.max(re/y.naturalWidth,Ce/y.naturalHeight)*je;ke=y.naturalWidth*we,z=y.naturalHeight*we,Ne=q(re/2-ue.x*ke,re-ke,0),de=q(Ce/2-ue.y*z,Ce-z,0),ue={x:(re/2-Ne)/ke,y:(Ce/2-de)/z},Object.assign(y.style,{width:ke+"px",height:z+"px",left:Ne+"px",top:de+"px"});const Xe=t.pending??_();if(x.hidden=!Oa(K,Xe),Xe&&!x.hidden){const We=yo(K,Xe);x.style.left=Ne+We.x*ke+"px",x.style.top=de+We.y*z+"px"}}function ye(){v.hidden=!t.open,f.setAttribute("aria-expanded",String(t.open)),g("[data-map-confirm]").disabled=!Y||!Oa(K,t.pending),g("[data-map-use-address]").hidden=!t.nearby||!Oa(K,t.pending),t.open&&Y&&t.pending&&!Oa(K,t.pending)&&(p.textContent="落点未在当前底图内，请重新选点或仅保留地址。"),l()}async function Me(re){ve?.abort(),Le?.abort();const Ce=ve=new AbortController;K=void 0,Y=!1,y.hidden=!0,x.hidden=!0,I.hidden=!0,p.textContent="正在读取底图…",ye();try{if(!a)throw Error();const we=await a.frame({...o(),center:re,zoom:t.zoom},Ce.signal);if(Ce.signal.aborted||i.aborted)return;const Xe=ri(we);if(K=we,je=1,ue=re?.crs===we.crs?yo(we,re):{x:.5,y:.5},y.src=Xe,await y.decode(),Ce.signal.aborted||i.aborted)return;Y=!0,y.hidden=!1,ci(I,we);const We=_();p.textContent=t.nearby||(t.pending?"请核对落点":We&&We.crs!==we.crs?`当前坐标为 ${Io(We.crs)}，此底图为 ${Io(we.crs)}。可重新选点。`:"点击地图选择位置"),G(),ye()}catch{if(Ce.signal.aborted||i.aborted)return;p.textContent="此范围的底图暂不可用，可保留手填地址。",ye()}}function ne(re){t.beforeMap??={fields:s.snapshot(),needsReview:t.needsReview},P(),t.open=!0,ye(),Me(re??t.pending??_())}function W(re){ve?.abort(),Le?.abort(),t.open=!1,re&&t.beforeMap&&(s.restore(t.beforeMap.fields),t.needsReview=t.beforeMap.needsReview),t.pending=void 0,t.nearby=void 0,t.beforeMap=void 0,ye(),f.focus({preventScroll:!0})}async function ee(re,Ce){t.pending=re,t.source=Ce,t.nearby=void 0,p.textContent="落点待确认",G(),ye(),Le?.abort();const we=Le=new AbortController;try{const Xe=await a?.reverse(re,we.signal);if(we.signal.aborted||i.aborted)return;t.nearby=Xe?.address??Xe?.label,Y&&Oa(K,t.pending)&&(p.textContent=t.nearby?"附近："+t.nearby:"落点待确认"),ye()}catch{!we.signal.aborted&&!i.aborted&&(p.textContent=Y&&Oa(K,t.pending)?"附近地址暂不可用，可确认当前落点。":"附近地址暂不可用，可保留手填地址。")}}function Ve(re){const Ce=Q[re];Ce&&(P(),jo(Ce.point)&&(t.beforeMap??={fields:s.snapshot(),needsReview:t.needsReview}),s.apply(Ce),t.needsReview=!!t.location,t.nearby=void 0,t.pending=void 0,jo(Ce.point)?(ne(Ce.point),ee(Ce.point,"search"),$.focus({preventScroll:!0})):(d?.invalidate(),t.open&&W(!1),ye(),m.focus()))}function $e(){t.beforeMap=void 0,d?.invalidate(),P(),t.needsReview=!!t.location,t.pending=void 0,t.nearby=void 0,Le?.abort(),t.open&&(ve?.abort(),t.open=!1),ye()}m.addEventListener("compositionstart",()=>{L=!0,P()}),m.addEventListener("compositionend",()=>{L=!1,Z()}),m.addEventListener("input",Z);function Z(){$e();const re=m.value.trim();if(L||re.length<2||!a)return;const Ce=se=new AbortController;V=setTimeout(async()=>{try{const we=await a.search(re,o(),Ce.signal);if(Ce.signal.aborted||i.aborted)return;Q=we.slice(0,8),c.replaceChildren(),oe=-1,Q.forEach((Xe,We)=>{const Pe=document.createElement("div");Pe.id="reg-place-"+We,Pe.dataset.place=String(We),Pe.setAttribute("role","option"),Pe.setAttribute("aria-selected","false"),Pe.textContent=Xe.label,c.append(Pe)}),c.hidden=!Q.length,m.setAttribute("aria-expanded",String(!!Q.length)),O(Q.length?"":"未找到候选，可保留手填地址。")}catch{!Ce.signal.aborted&&!i.aborted&&O("地址检索暂不可用，可保留手填地址。")}},250)}c.addEventListener("pointerdown",re=>re.preventDefault()),c.addEventListener("click",re=>{const Ce=re.target.closest("[data-place]");Ce&&Ve(Number(Ce.dataset.place))}),m.addEventListener("blur",()=>P()),m.addEventListener("keydown",re=>{if(L||re.isComposing||re.keyCode===229||!Q.length)return;if(re.key==="Enter"&&oe>=0){re.preventDefault(),Ve(oe);return}if(!["ArrowDown","ArrowUp"].includes(re.key))return;re.preventDefault(),oe=q(oe+(re.key==="ArrowDown"?1:-1),0,Q.length-1),Array.from(c.children).forEach((we,Xe)=>we.setAttribute("aria-selected",String(Xe===oe)));const Ce=c.children[oe];m.setAttribute("aria-activedescendant",Ce.id),Ce.scrollIntoView({block:"nearest"})}),f.onclick=()=>{t.open?W(!0):(ne(),$.focus({preventScroll:!0}))},g("[data-map-confirm]").onclick=()=>{if(!Y||!t.pending||!Oa(K,t.pending))return;const re=t.pending,Ce=t.location;(!Ce?.confirmed||!gs(Ce,re))&&(t.location={...re,confirmed:!0,source:t.source,confirmedAt:new Date().toISOString()}),d?.reset(),t.needsReview=!1,W(!1)},g("[data-map-cancel]").onclick=()=>W(!0),g("[data-map-address-only]").onclick=()=>{t.location=void 0,d?.reset(),t.needsReview=!1,W(!1),m.focus()},g("[data-map-use-address]").onclick=()=>{t.nearby&&(m.value=t.nearby,l())};function M(re){!K||!Y||(K.extentLabel?(je=q(je*2**re,1,8),G()):(t.zoom=q(t.zoom+re,3,18),Me(co(K,ue))))}e.querySelectorAll("[data-map-zoom]").forEach(re=>re.onclick=()=>M(Number(re.dataset.mapZoom)));let fe;$.addEventListener("pointerdown",re=>{!Y||re.button!==0||re.target.closest("button,a")||($.setPointerCapture(re.pointerId),fe={id:re.pointerId,x:re.clientX,y:re.clientY,start:{...ue},moved:!1})}),$.addEventListener("pointermove",re=>{if(!fe||re.pointerId!==fe.id)return;const Ce=re.clientX-fe.x,we=re.clientY-fe.y;Math.abs(Ce)+Math.abs(we)>4&&(fe.moved=!0),fe.moved&&(ue={x:fe.start.x-Ce/ke,y:fe.start.y-we/z},G())}),$.addEventListener("pointercancel",()=>{fe=void 0}),$.addEventListener("pointerup",re=>{if(!fe||re.pointerId!==fe.id||!K||!Y)return;const Ce=fe;if(fe=void 0,Ce.moved){if(!K.extentLabel){const Xe={x:Ce.start.x-(re.clientX-Ce.x)/ke,y:Ce.start.y-(re.clientY-Ce.y)/z};Me(co(K,Xe))}return}const we=$.getBoundingClientRect();ee(co(K,{x:q((re.clientX-we.left-Ne)/ke,0,1),y:q((re.clientY-we.top-de)/z,0,1)}),"map")}),$.addEventListener("keydown",re=>{if(re.target!==$||!K||!Y)return;if(re.key==="Enter"||re.key===" "){re.preventDefault(),t.pending?g("[data-map-confirm]").focus():ee(co(K,ue),"map");return}const Ce=+(re.key==="ArrowRight")-+(re.key==="ArrowLeft"),we=+(re.key==="ArrowDown")-+(re.key==="ArrowUp");if(Ce||we){re.preventDefault();const Xe=t.pending??_(),We=Xe?.crs===K.crs?yo(K,Xe):ue,Pe={x:q(We.x+Ce*12/ke,0,1),y:q(We.y+we*12/z,0,1)};ue=Pe,ee(co(K,Pe),"map")}else(re.key==="+"||re.key==="-")&&(re.preventDefault(),M(re.key==="+"?1:-1))}),e.addEventListener("keydown",re=>{L||re.isComposing||re.keyCode===229||re.key!=="Escape"||c.hidden&&!t.open||(re.preventDefault(),re.stopPropagation(),c.hidden?W(!0):P())});const Re=new ResizeObserver(G);return Re.observe($),i.addEventListener("abort",()=>{P(),ve?.abort(),Le?.abort(),Re.disconnect()},{once:!0}),t.open?ne():ye(),{regionChanged:$e}}const jc={cards:"卡片",list:"列表",map:"地图"};function Ol(e,t,a,o=""){const s=e==="项目",l=!s&&a==="map"?"cards":a;return`<section class="pacom-project-directory dep-project-directory" data-object-directory="${e}" aria-label="可访问${e}">
    <header><h3 class="pacom-section-title">${e} <span data-dir-count>${t.length}</span></h3>${o}</header>
    <div class="dep-directory-tools"><label class="dep-directory-search">${_e("search",16)}
      <input class="pacom-input" name="directorySearch" type="search" aria-label="搜索${e}" placeholder="搜索${e}"></label>
      <select class="pacom-select" name="directorySort" aria-label="${e}排序"><option value="default">默认排序</option><option value="name">名称升序</option><option value="reverse">名称降序</option></select>
      <div class="pacom-tabs" role="tablist" aria-label="${e}显示方式">${(s?["cards","list","map"]:["cards","list"]).map(i=>`<button type="button" class="pacom-tab" role="tab" id="dir-${i}" aria-controls="dir-results" aria-selected="${i===l}" tabindex="${i===l?0:-1}" data-directory-mode="${i}">${jc[i]}</button>`).join("")}</div>
    </div><div id="dir-results" role="tabpanel" aria-labelledby="dir-${l}"><div data-directory-map hidden>
      <p class="pacom-row-sub" role="status"></p><figure hidden><img alt="项目位置底图"><div data-directory-pins></div><figcaption class="reg-map-attribution"></figcaption></figure><div data-colocated hidden></div></div>
      <div class="dep-project-grid">${t.map(i=>`<article data-directory-entry="${n(i.id)}" data-name="${n(i.name)}" data-search="${n(i.search)}">${i.html}</article>`).join("")}</div>
      <p class="pacom-row-sub" data-dir-empty hidden>没有匹配的${e}。</p></div></section>`}function Ec(e,t,a,o,s){const l=[...e.querySelectorAll("[data-directory-mode]")],i=e.querySelector(".dep-project-grid"),d=e.querySelector("[role=tabpanel]"),g=e.querySelector("[name=directorySearch]"),m=e.querySelector("[name=directorySort]"),c=e.querySelector("[data-directory-map]"),v=c.querySelector("figure"),$=c.querySelector("[role=status]"),y=[...i.querySelectorAll("[data-directory-entry]")],x=new Map(a.map(Q=>[Q.id,Q])),I=new Intl.Collator("zh-CN",{numeric:!0}),f=c.querySelector("[data-colocated]");let p;const S=Q=>Q.dataset.directoryEntry,L=Q=>Q.querySelector("[data-global-space-pick],[data-drill-building]"),_=Q=>!!Q?.location?.confirmed&&Lo(Q.location)&&Jn(Q.location.crs);async function K(Q){if(p?.abort(),f.hidden=!0,f.replaceChildren(),v.hidden=!0,$.textContent="",t.mode!=="map"||!Q.length)return;const oe=Q.map(ve=>x.get(S(ve))).filter(ve=>_(ve));if(!oe.length||!s){$.textContent=oe.length?"地图服务暂不可用，可从下方目录进入项目。":"当前项目均无已确认的可用位置，可从下方目录进入。";return}const V=oe.find(ve=>ve.id===t.selectedId)??oe[0],se=p=new AbortController;$.textContent="正在读取地图…";try{const ve=await s.frame({center:V.location,city:V.city,province:V.province},se.signal);if(se.signal.aborted)return;const Le=new Image;if(Le.alt="项目位置底图",Le.src=ri(ve),await Le.decode(),se.signal.aborted)return;const ue=c.querySelector("[data-directory-pins]");ue.replaceChildren();const je=new Map;for(const de of oe.filter(ke=>Oa(ve,ke.location))){const ke=[de.location.lng,de.location.lat].join(",");je.set(ke,[...je.get(ke)??[],de])}let Ne=0;for(const de of je.values()){const ke=de[0],z=yo(ve,ke.location),q=document.createElement("button");q.type="button",q.className="dep-directory-pin",q.textContent=de.length===1?ke.name:`${de.length} 个项目`,q.setAttribute("aria-label",de.map(O=>O.name).join("、")),q.style.left=`${z.x*100}%`,q.style.top=`${z.y*100}%`,q.onclick=()=>{const O=Q.find(P=>S(P)===ke.id);if(O)if(de.length===1)L(O).click();else{const P=document.createElement("span");P.setAttribute("role","heading"),P.setAttribute("aria-level","4"),P.textContent="同一位置的项目",f.replaceChildren(P);for(const G of de){const ye=document.createElement("button");ye.type="button",ye.className="pacom-btn",ye.textContent=G.name,ye.onclick=()=>L(Q.find(Me=>S(Me)===G.id)).click(),f.append(ye)}f.hidden=!1,f.onkeydown=G=>{G.key==="Escape"&&(G.preventDefault(),f.hidden=!0,q.focus())},f.querySelector("button")?.focus()}},ue.append(q),Ne+=de.length}v.querySelector("img").replaceWith(Le),ci(v.querySelector("figcaption"),ve),v.hidden=!1,$.textContent=`此图显示 ${Ne} / ${Q.length} 个项目。`+(Ne<Q.length?"其余项目可在下方查看，定位仅使用底图支持的已确认坐标。":"")}catch{se.signal.aborted||($.textContent="地图读取失败，可重新定位或切换视图重试。")}}function Y(){const Q=l.find(Le=>Le.dataset.directoryMode===t.mode)??l[0];t.mode=Q.dataset.directoryMode;for(const Le of l)Le.setAttribute("aria-selected",String(Le===Q)),Le.tabIndex=Le===Q?0:-1;Yn(e),d.setAttribute("aria-labelledby",Q.id),e.dataset.mode=t.mode;const oe=t.query.trim().toLocaleLowerCase(),V=[...y];t.sort!=="default"&&V.sort((Le,ue)=>I.compare(Le.dataset.name,ue.dataset.name)*(t.sort==="reverse"?-1:1));const se=V.filter(Le=>Le.dataset.search.toLocaleLowerCase().includes(oe)),ve=new Set(se);for(const Le of V)Le.hidden=!ve.has(Le),Le.toggleAttribute("data-directory-current",S(Le)===t.selectedId),i.append(Le);c.hidden=t.mode!=="map",e.querySelector("[data-dir-count]").textContent=oe?`${se.length} / ${y.length}`:String(y.length),e.querySelector("[data-dir-empty]").hidden=!!se.length,K(se)}g.value=t.query,m.value=t.sort,g.oninput=()=>{t.query=g.value,o(),Y()},m.onchange=()=>{t.sort=m.value,o(),Y()};for(const Q of l)Q.onclick=()=>{t.mode=Q.dataset.directoryMode,o(),Y()};for(const Q of y){const oe=S(Q);if(L(Q).addEventListener("click",()=>{t.selectedId=oe,t.scrollTop=e.closest("#deployment-content")?.scrollTop,o()},{capture:!0}),s&&_(x.get(oe))){const V=document.createElement("button");V.type="button",V.className="pacom-btn dep-directory-locate",V.textContent="地图定位",V.setAttribute("aria-label",`定位${Q.dataset.name}`),V.onclick=()=>{t.selectedId=oe,o(),Y(),c.scrollIntoView({block:"nearest"})},Q.append(V)}}return Y(),()=>p?.abort()}const Nl=`<svg class="logo" role="img" aria-label="PACOM" xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 220 50">
  <defs><style>.st0{fill:var(--pacom-brand);}</style></defs>
  <path class="st0" d="M45,17C45,7.61,37.39,0,28,0H0l5,10h23c3.87,0,7,3.13,7,7s-3.13,7-7,7H0v26h10v-16h18c9.39,0,17-7.61,17-17Z"/>
  <polygon class="st0" points="32.25 50 43.66 50 59.75 20.75 75.84 50 87.25 50 59.75 0 32.25 50"/>
  <polygon class="st0" points="208.59 0 192.5 29.25 176.41 0 165 0 192.5 50 210 18.18 210 50 220 50 220 0 208.59 0"/>
  <path class="st0" d="M146.75,0c-13.81,0-25,11.19-25,25s11.19,25,25,25,25-11.19,25-25S160.56,0,146.75,0ZM146.75,40c-8.28,0-15-6.72-15-15s6.72-15,15-15,15,6.72,15,15-6.72,15-15,15Z"/>
  <path class="st0" d="M105.25,40c-8.28,0-15-6.72-15-15s6.72-15,15-15c6.06,0,11.44,2.36,14.81,6.01,1.16-3.28,2.94-6.26,5.19-8.82-5.15-4.45-12.21-7.19-20-7.19-13.81,0-25,11.19-25,25s11.19,25,25,25c7.79,0,14.85-2.74,20-7.19-2.25-2.56-4.03-5.54-5.19-8.82-3.37,3.65-8.75,6.01-14.81,6.01Z"/>
</svg>`,en='<svg viewBox="0 0 24 24" aria-hidden="true"><g transform="translate(0 -1.5)"><path d="M2 8a10.6 10.6 0 0 0 20 0"/><path d="m4 15 1.7-2"/><path d="m20 15-1.7-2"/><path d="m9 18 .7-3.2"/><path d="m15 18-.7-3.2"/></g></svg>',tn='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',Lc='<svg class="ic ws-info-icon" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true"><path d="M13 7.5a1 1 0 1 0-2 0 1 1 0 0 0 2 0Z"/><path fill-rule="evenodd" d="M21.75 12a9.75 9.75 0 1 1-19.5 0 9.75 9.75 0 0 1 19.5 0Zm-1.5 0a8.25 8.25 0 1 0-16.5 0 8.25 8.25 0 0 0 16.5 0Zm-9 4.5V11a.75.75 0 0 1 1.5 0v5.5a.75.75 0 0 1-1.5 0Z"/></svg>',Ja='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',Hn='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',$o='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',Cc='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',qc='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',Oi='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/></svg>',Ni='<svg class="au-sel-caret" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',Ui='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',Eo=_e("x",16),Ul=_e("check",14),Ac="北京市:北京市;天津市:天津市;河北省:石家庄市,唐山市,秦皇岛市,邯郸市,邢台市,保定市,张家口市,承德市,沧州市,廊坊市,衡水市;山西省:太原市,大同市,阳泉市,长治市,晋城市,朔州市,晋中市,运城市,忻州市,临汾市,吕梁市;内蒙古自治区:呼和浩特市,包头市,乌海市,赤峰市,通辽市,鄂尔多斯市,呼伦贝尔市,巴彦淖尔市,乌兰察布市,兴安盟,锡林郭勒盟,阿拉善盟;辽宁省:沈阳市,大连市,鞍山市,抚顺市,本溪市,丹东市,锦州市,营口市,阜新市,辽阳市,盘锦市,铁岭市,朝阳市,葫芦岛市;吉林省:长春市,吉林市,四平市,辽源市,通化市,白山市,松原市,白城市,延边朝鲜族自治州;黑龙江省:哈尔滨市,齐齐哈尔市,鸡西市,鹤岗市,双鸭山市,大庆市,伊春市,佳木斯市,七台河市,牡丹江市,黑河市,绥化市,大兴安岭地区;上海市:上海市;江苏省:南京市,无锡市,徐州市,常州市,苏州市,南通市,连云港市,淮安市,盐城市,扬州市,镇江市,泰州市,宿迁市;浙江省:杭州市,宁波市,温州市,嘉兴市,湖州市,绍兴市,金华市,衢州市,舟山市,台州市,丽水市;安徽省:合肥市,芜湖市,蚌埠市,淮南市,马鞍山市,淮北市,铜陵市,安庆市,黄山市,滁州市,阜阳市,宿州市,六安市,亳州市,池州市,宣城市;福建省:福州市,厦门市,莆田市,三明市,泉州市,漳州市,南平市,龙岩市,宁德市;江西省:南昌市,景德镇市,萍乡市,九江市,新余市,鹰潭市,赣州市,吉安市,宜春市,抚州市,上饶市;山东省:济南市,青岛市,淄博市,枣庄市,东营市,烟台市,潍坊市,济宁市,泰安市,威海市,日照市,临沂市,德州市,聊城市,滨州市,菏泽市;河南省:郑州市,开封市,洛阳市,平顶山市,安阳市,鹤壁市,新乡市,焦作市,濮阳市,许昌市,漯河市,三门峡市,南阳市,商丘市,信阳市,周口市,驻马店市,济源市;湖北省:武汉市,黄石市,十堰市,宜昌市,襄阳市,鄂州市,荆门市,孝感市,荆州市,黄冈市,咸宁市,随州市,恩施土家族苗族自治州,仙桃市,潜江市,天门市,神农架林区;湖南省:长沙市,株洲市,湘潭市,衡阳市,邵阳市,岳阳市,常德市,张家界市,益阳市,郴州市,永州市,怀化市,娄底市,湘西土家族苗族自治州;广东省:广州市,韶关市,深圳市,珠海市,汕头市,佛山市,江门市,湛江市,茂名市,肇庆市,惠州市,梅州市,汕尾市,河源市,阳江市,清远市,东莞市,中山市,潮州市,揭阳市,云浮市;广西壮族自治区:南宁市,柳州市,桂林市,梧州市,北海市,防城港市,钦州市,贵港市,玉林市,百色市,贺州市,河池市,来宾市,崇左市;海南省:海口市,三亚市,三沙市,儋州市,五指山市,琼海市,文昌市,万宁市,东方市,定安县,屯昌县,澄迈县,临高县,白沙黎族自治县,昌江黎族自治县,乐东黎族自治县,陵水黎族自治县,保亭黎族苗族自治县,琼中黎族苗族自治县;重庆市:重庆市;四川省:成都市,自贡市,攀枝花市,泸州市,德阳市,绵阳市,广元市,遂宁市,内江市,乐山市,南充市,眉山市,宜宾市,广安市,达州市,雅安市,巴中市,资阳市,阿坝藏族羌族自治州,甘孜藏族自治州,凉山彝族自治州;贵州省:贵阳市,六盘水市,遵义市,安顺市,毕节市,铜仁市,黔西南布依族苗族自治州,黔东南苗族侗族自治州,黔南布依族苗族自治州;云南省:昆明市,曲靖市,玉溪市,保山市,昭通市,丽江市,普洱市,临沧市,楚雄彝族自治州,红河哈尼族彝族自治州,文山壮族苗族自治州,西双版纳傣族自治州,大理白族自治州,德宏傣族景颇族自治州,怒江傈僳族自治州,迪庆藏族自治州;西藏自治区:拉萨市,日喀则市,昌都市,林芝市,山南市,那曲市,阿里地区;陕西省:西安市,铜川市,宝鸡市,咸阳市,渭南市,延安市,汉中市,榆林市,安康市,商洛市;甘肃省:兰州市,嘉峪关市,金昌市,白银市,天水市,武威市,张掖市,平凉市,酒泉市,庆阳市,定西市,陇南市,临夏回族自治州,甘南藏族自治州;青海省:西宁市,海东市,海北藏族自治州,黄南藏族自治州,海南藏族自治州,果洛藏族自治州,玉树藏族自治州,海西蒙古族自治州;宁夏回族自治区:银川市,石嘴山市,吴忠市,固原市,中卫市;新疆维吾尔自治区:乌鲁木齐市,克拉玛依市,吐鲁番市,哈密市,昌吉回族自治州,博尔塔拉蒙古自治州,巴音郭楞蒙古自治州,阿克苏地区,克孜勒苏柯尔克孜自治州,喀什地区,和田地区,伊犁哈萨克自治州,塔城地区,阿勒泰地区,石河子市,阿拉尔市,图木舒克市,五家渠市,北屯市,铁门关市,双河市,可克达拉市,昆玉市,胡杨河市,新星市,白杨市;台湾省:台北市,新北市,桃园市,台中市,台南市,高雄市,基隆市,新竹市,嘉义市,新竹县,苗栗县,彰化县,南投县,云林县,嘉义县,屏东县,宜兰县,花莲县,台东县,澎湖县;香港特别行政区:香港特别行政区;澳门特别行政区:澳门特别行政区",Vl=Ac.split(";").map(e=>{const[t="",a=""]=e.split(":");return[t,a.split(",")]});function Vi(e){return Vl.find(([t])=>t===e)?.[1]??[]}const Mc=[["+852",8],["+853",8],["+65",8],["+886",9],["+44",10]];function qa(e){return Array.from(String(e??"")).length}function Rt(e){return String(e||"").replace(/[\uFF01-\uFF5E]/g,t=>String.fromCharCode(t.charCodeAt(0)-65248)).replace(/\u3000/g," ").trim()}function Wn(e){const t=Rt(e);if(t.length>254||/\s/.test(t))return!1;const a=t.split("@");if(a.length!==2)return!1;const[o,s]=a;if(!o||!s||o.length>64||!s.includes("."))return!1;const l=/^[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+(?:\.[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+)*$/u.test(o),i=s.split(".").every(d=>/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(d));return l&&i}function bs(e){const t=Rt(e);if(!t)return"";if(t.includes("@"))return Wn(t)?"email":"bad";const a=t.replace(/[\s\-()]/g,"");if(/^1[3-9]\d{9}$/.test(a))return"cn";if(!/^\+[1-9]\d{7,14}$/.test(a)||a.startsWith("+1")&&!/^\+1\d{10}$/.test(a)||a.startsWith("+86")&&!/^\+861[3-9]\d{9}$/.test(a))return"bad";const o=Mc.find(([s])=>a.startsWith(s));return o&&a.length-o[0].length!==o[1]?"bad":"phone"}function Na(e){const t=Rt(e);if(!t)return"请输入有效的手机号码";const a=bs(t);if(a==="cn"||a==="phone")return"";const o=t.replace(/[\s\-()]/g,"");return/^\d{8,10}$/.test(o)?"非中国大陆号码请包含国家或地区区号，如 +852 9123 4567。":"请输入有效的手机号码"}function es(e){const t=Rt(e);if(!t)return"请输入电子邮箱或手机号码";const a=bs(t);if(a==="email"||a==="cn"||a==="phone")return"";if(t.includes("@"))return"请输入有效的电子邮箱";const o=t.replace(/[\s\-()]/g,"");return/^\d{8,10}$/.test(o)?"非中国大陆号码请包含国家或地区区号，如 +852 9123 4567。":"请输入有效的电子邮箱或手机号码"}function Qa(e){const t=Rt(e);if(!t)return"";if(t.includes("@"))return Wn(t)?t.replace(/^([^@])[^@]*(@.+)$/,"$1•••$2"):"••••";const a=t.replace(/[\s\-()]/g,""),o=/^(?:(\+86|0086))?(1\d{10})$/.exec(a);return o?`${o[1]?"+86 ":""}${o[2].slice(0,3)} •••• ${o[2].slice(-4)}`:bs(t)==="phone"?`${a.slice(0,4)} •••• ${a.slice(-4)}`:"••••"}function Hi(e){return e.replace(/\D/g,"").slice(0,9).replace(/(\d{3})(?=\d)/g,"$1 ")}function Wi(e){const t=Rt(e),a=t.replace(/[\s-]/g,"");return/^1[3-9]\d{9}$/.test(a)?`${a.slice(0,3)} ${a.slice(3,7)} ${a.slice(7)}`:t}const Qs=["至少 8 个字符","至少一个字母（a-z 或 A-Z）","至少一个数字（0-9）","至少一个符号，如 ! @ # $ %"],_c="!@#$%^&*()_-+={}[]|\\:;\"'<>,.?/~`";function ei(e){if(!e)return"请设置密码";const t=qa(e);if(t<8)return"密码至少需要 8 个字符";if(t>64)return"密码不能超过 64 个字符";const a=e.normalize("NFKC"),o=/[A-Za-z]/.test(a),s=/[0-9]/.test(a),l=Array.from(e).some(i=>_c.includes(i));return!o||!s||!l?"密码需要包含字母、数字和英文符号":""}function Hl(){return"https://docs.pacom.cn".trim()}function Zi(){const e=Hl(),t=e.replace(/\/+$/,""),a="".trim()||e&&`${t}/policies/cookies-notice/privacy-notice`,o="".trim()||e&&`${t}/policies/terms-of-use`,s=(l,i)=>i?`<a class="au-consent-link" href="${n(i)}" target="_blank" rel="noopener noreferrer">${l}</a>`:`<span class="au-consent-unavailable">《${l}》（暂不可读）</span>`;return s("隐私保护声明",a)+`<span class="au-consent-last">和${s("使用条款",o)}</span>`}function Wl(){const e=Hl();return`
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
  `}function Un(e,t,a){const o=a.length>1?a.map(s=>`<span class="au-info-l au-info-li">${n(s)}</span>`).join(""):n(a[0]??"");return`
    <span class="au-field-info-wrap">
      <button type="button" class="au-field-info-trigger" data-info-preview data-info-trigger="${n(e)}" aria-label="${n(t)}" aria-expanded="false" aria-haspopup="dialog" aria-controls="${n(e)}">
        ${Lc}
      </button>
      <span id="${n(e)}" class="pacom-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="${n(t)}" hidden>
        <span class="pacom-info-title">${n(t)}</span>
        <span class="ws-info-text">${o}</span>
      </span>
    </span>
  `}function Gl(e){e.querySelectorAll("[data-space-resize]").forEach(t=>{t.dataset.resizeBound!=="1"&&(t.dataset.resizeBound="1",t.addEventListener("pointerdown",a=>{if(t.disabled)return;const o=t.dataset.spaceResize,s=o?document.getElementById(o):null;if(!(s instanceof HTMLTextAreaElement)||s.disabled)return;a.preventDefault();const l=a.clientY,i=s.getBoundingClientRect().height,d=parseFloat(getComputedStyle(s).minHeight)||72;try{t.setPointerCapture(a.pointerId)}catch{}const g=c=>{s.style.height=`${Math.max(d,Math.round(i+c.clientY-l))}px`},m=()=>{t.removeEventListener("pointermove",g),t.removeEventListener("pointerup",m),t.removeEventListener("pointercancel",m)};t.addEventListener("pointermove",g),t.addEventListener("pointerup",m),t.addEventListener("pointercancel",m)}),t.addEventListener("keydown",a=>{if(t.disabled||a.key!=="ArrowUp"&&a.key!=="ArrowDown")return;const o=t.dataset.spaceResize,s=o?document.getElementById(o):null;if(!(s instanceof HTMLTextAreaElement)||s.disabled)return;a.preventDefault();const l=parseFloat(getComputedStyle(s).minHeight)||72,i=Math.max(l,Math.round(s.getBoundingClientRect().height+(a.key==="ArrowDown"?16:-16)));s.style.height=`${i}px`}))})}function Kl(e){const t=e.querySelector(".au-split"),a=e.querySelector(".au-left");if(!t||!a)return()=>{};const o=()=>{const i=a.scrollHeight-a.clientHeight-a.scrollTop;t.classList.toggle("has-scroll-more",i>6)};a.addEventListener("scroll",o,{passive:!0}),window.addEventListener("resize",o);const s=typeof ResizeObserver<"u"?new ResizeObserver(o):null;if(s){s.observe(a);const i=a.querySelector(".au-center");i&&s.observe(i)}o();const l=window.requestAnimationFrame(o);return()=>{window.cancelAnimationFrame(l),a.removeEventListener("scroll",o),window.removeEventListener("resize",o),s?.disconnect()}}function Yl(e,t="support@pacom.cn"){const a=e.querySelector('[data-act="copy-support"]');if(!a)return()=>{};let o=null;const s=()=>{navigator.clipboard?.writeText&&navigator.clipboard.writeText(t).catch(()=>{}),a.classList.add("is-copied"),a.innerHTML=`${Ul}<span>已复制</span>`,o!==null&&window.clearTimeout(o),o=window.setTimeout(()=>{o=null,document.contains(a)&&(a.classList.remove("is-copied"),a.innerHTML=`${$o}<span>复制</span>`)},1800)};return a.addEventListener("click",s),()=>{a.removeEventListener("click",s),o!==null&&(window.clearTimeout(o),o=null)}}function Xl(e){if(!e)return()=>{};const t='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',a=o=>{if(o.key!=="Tab")return;const s=Array.from(e.querySelectorAll(t)).filter(g=>!g.closest("[hidden]")&&g.offsetParent!==null);if(s.length===0){o.preventDefault(),e.focus();return}const l=s[0],i=s[s.length-1],d=document.activeElement;o.shiftKey?(!d||d===l||!e.contains(d))&&(o.preventDefault(),i.focus()):(!d||d===i||!e.contains(d))&&(o.preventDefault(),l.focus())};return e.addEventListener("keydown",a),()=>{e.removeEventListener("keydown",a)}}const us={北京市:["北京市"],天津市:["天津市"],河北省:["石家庄市","唐山市","秦皇岛市","邯郸市","邢台市","保定市","张家口市","承德市","沧州市","廊坊市","衡水市"],山西省:["太原市","大同市","阳泉市","长治市","晋城市","朔州市","晋中市","运城市","忻州市","临汾市","吕梁市"],内蒙古自治区:["呼和浩特市","包头市","乌海市","赤峰市","通辽市","鄂尔多斯市","呼伦贝尔市","巴彦淖尔市","乌兰察布市","兴安盟","锡林郭勒盟","阿拉善盟"],辽宁省:["沈阳市","大连市","鞍山市","抚顺市","本溪市","丹东市","锦州市","营口市","阜新市","辽阳市","盘锦市","铁岭市","朝阳市","葫芦岛市"],吉林省:["长春市","吉林市","四平市","辽源市","通化市","白山市","松原市","白城市","延边朝鲜族自治州"],黑龙江省:["哈尔滨市","齐齐哈尔市","鸡西市","鹤岗市","双鸭山市","大庆市","伊春市","佳木斯市","七台河市","牡丹江市","黑河市","绥化市","大兴安岭地区"],上海市:["上海市"],江苏省:["南京市","无锡市","徐州市","常州市","苏州市","南通市","连云港市","淮安市","盐城市","扬州市","镇江市","泰州市","宿迁市"],浙江省:["杭州市","宁波市","温州市","嘉兴市","湖州市","绍兴市","金华市","衢州市","舟山市","台州市","丽水市"],安徽省:["合肥市","芜湖市","蚌埠市","淮南市","马鞍山市","淮北市","铜陵市","安庆市","黄山市","滁州市","阜阳市","宿州市","六安市","亳州市","池州市","宣城市"],福建省:["福州市","厦门市","莆田市","三明市","泉州市","漳州市","南平市","龙岩市","宁德市"],江西省:["南昌市","景德镇市","萍乡市","九江市","新余市","鹰潭市","赣州市","吉安市","宜春市","抚州市","上饶市"],山东省:["济南市","青岛市","淄博市","枣庄市","东营市","烟台市","潍坊市","济宁市","泰安市","威海市","日照市","临沂市","德州市","聊城市","滨州市","菏泽市"],河南省:["郑州市","开封市","洛阳市","平顶山市","安阳市","鹤壁市","新乡市","焦作市","濮阳市","许昌市","漯河市","三门峡市","南阳市","商丘市","信阳市","周口市","驻马店市","济源市"],湖北省:["武汉市","黄石市","十堰市","宜昌市","襄阳市","鄂州市","荆门市","孝感市","荆州市","黄冈市","咸宁市","随州市","恩施土家族苗族自治州","仙桃市","潜江市","天门市","神农架林区"],湖南省:["长沙市","株洲市","湘潭市","衡阳市","邵阳市","岳阳市","常德市","张家界市","益阳市","郴州市","永州市","怀化市","娄底市","湘西土家族苗族自治州"],广东省:["广州市","韶关市","深圳市","珠海市","汕头市","佛山市","江门市","湛江市","茂名市","肇庆市","惠州市","梅州市","汕尾市","河源市","阳江市","清远市","东莞市","中山市","潮州市","揭阳市","云浮市"],广西壮族自治区:["南宁市","柳州市","桂林市","梧州市","北海市","防城港市","钦州市","贵港市","玉林市","百色市","贺州市","河池市","来宾市","崇左市"],海南省:["海口市","三亚市","三沙市","儋州市","五指山市","琼海市","文昌市","万宁市","东方市","定安县","屯昌县","澄迈县","临高县","白沙黎族自治县","昌江黎族自治县","乐东黎族自治县","陵水黎族自治县","保亭黎族苗族自治县","琼中黎族苗族自治县"],重庆市:["重庆市"],四川省:["成都市","自贡市","攀枝花市","泸州市","德阳市","绵阳市","广元市","遂宁市","内江市","乐山市","南充市","眉山市","宜宾市","广安市","达州市","雅安市","巴中市","资阳市","阿坝藏族羌族自治州","甘孜藏族自治州","凉山彝族自治州"],贵州省:["贵阳市","六盘水市","遵义市","安顺市","毕节市","铜仁市","黔西南布依族苗族自治州","黔东南苗族侗族自治州","黔南布依族苗族自治州"],云南省:["昆明市","曲靖市","玉溪市","保山市","昭通市","丽江市","普洱市","临沧市","楚雄彝族自治州","红河哈尼族彝族自治州","文山壮族苗族自治州","西双版纳傣族自治州","大理白族自治州","德宏傣族景颇族自治州","怒江傈僳族自治州","迪庆藏族自治州"],西藏自治区:["拉萨市","日喀则市","昌都市","林芝市","山南市","那曲市","阿里地区"],陕西省:["西安市","铜川市","宝鸡市","咸阳市","渭南市","延安市","汉中市","榆林市","安康市","商洛市"],甘肃省:["兰州市","嘉峪关市","金昌市","白银市","天水市","武威市","张掖市","平凉市","酒泉市","庆阳市","定西市","陇南市","临夏回族自治州","甘南藏族自治州"],青海省:["西宁市","海东市","海北藏族自治州","黄南藏族自治州","海南藏族自治州","果洛藏族自治州","玉树藏族自治州","海西蒙古族自治州"],宁夏回族自治区:["银川市","石嘴山市","吴忠市","固原市","中卫市"],新疆维吾尔自治区:["乌鲁木齐市","克拉玛依市","吐鲁番市","哈密市","昌吉回族自治州","博尔塔拉蒙古自治州","巴音郭楞蒙古自治州","阿克苏地区","克孜勒苏柯尔克孜自治州","喀什地区","和田地区","伊犁哈萨克自治州","塔城地区","阿勒泰地区","石河子市","阿拉尔市","图木舒克市","五家渠市","北屯市","铁门关市","双河市","可克达拉市","昆玉市","胡杨河市","新星市","白杨市"],台湾省:["台北市","新北市","桃园市","台中市","台南市","高雄市","基隆市","新竹市","嘉义市","新竹县","苗栗县","彰化县","南投县","云林县","嘉义县","屏东县","宜兰县","花莲县","台东县","澎湖县"],香港特别行政区:["香港特别行政区"],澳门特别行政区:["澳门特别行政区"]},Fc=["办公","商业","酒店","医疗","教育","科研","文化体育","住宅","工业","数据中心","混合用途","其他"],Jl={"Asia/Shanghai":"中国标准时间（UTC+08:00）","Asia/Hong_Kong":"香港时间（UTC+08:00）","Asia/Macau":"澳门时间（UTC+08:00）","Asia/Taipei":"台北时间（UTC+08:00）",UTC:"协调世界时（UTC）"},Dc=[...new Set([...Object.keys(Jl),...Intl.supportedValuesOf?.("timeZone")??[]])],Ql=e=>Jl[e]??e;function Tc(e){return{香港特别行政区:"Asia/Hong_Kong",澳门特别行政区:"Asia/Macau",台湾省:"Asia/Taipei"}[e]??"Asia/Shanghai"}function ya(e,t){return e==="online"?{label:"在线",cls:"pacom-badge--online",dot:"pacom-dot--online"}:e==="degraded"?{label:"信号降级",cls:"pacom-badge--warning",dot:"pacom-dot--warning"}:e==="unknown"?{label:t?"状态未知":"待入网",cls:"pacom-badge--neutral",dot:"pacom-dot--offline"}:{label:"离线",cls:"pacom-badge--critical",dot:"pacom-dot--critical"}}function zc(e){return{updateProject:!!e.updateProject,spatial:!!(e.createProject&&e.upsertFloor&&e.upsertZone),createBuilding:!!e.createBuildingWithFloors,createDevice:!!e.createDeploymentDevice,manageDevice:!!(e.updateDeploymentDevice&&e.deleteDeploymentDevice),lightMarkers:!!(e.addLightMarker&&e.deleteLightMarker),meshRoles:!!e.updateMeshRole,edgeSync:!!e.syncEdgeGateway,deviceParams:!!(e.getDeviceParams&&e.saveDeviceParams&&e.getFloorCurrentSignature),deviceGroups:!!(e.upsertDeviceGroup&&e.deleteDeviceGroup),floorDocs:!!e.attachFloorDoc,manageDocs:!!(e.deleteFloorDoc&&e.updateFloorDocCategory),manageConnections:!!(e.upsertConnection&&e.deleteConnection),restartEdge:!!e.restartEdgeService,stageSnapshot:!!e.saveDeliveryStageSnapshot,signOffDelivery:!!e.signOffDeliveryBatch,rejectDelivery:!!e.rejectDeliveryBatch,deferredFloors:!!e.toggleFloorDeferred}}function sa(e){return(e instanceof Error?e.message:String(e)).replace(/^\s*(?:400|401|403|404|409|500)\s+[A-Z_]+:\s*/i,"").trim()}const Tn={project_config:{title:"项目配置",subtitle:"管理项目、楼宇、楼层图和功能区。",granularity:"floor"},device_marking:{title:"设备标记",subtitle:"在楼层图上标记设备、灯点和回路，核对安装位置。",granularity:"floor"},device_list:{title:"设备清单",subtitle:"查看当前范围的设备、绑定关系和在线状态。",granularity:"floor"},device_groups:{title:"设备分组",subtitle:"维护端侧蓝牙 Mesh 自治联动组与云端业务分组，支持成员编排与群组试控。",granularity:"floor"},device_network:{title:"设备网络",subtitle:"查看无线蓝牙 Mesh 通信树与业务供能流向，执行网络体检与边缘网关同步。",granularity:"floor"},connections:{title:"系统接入",subtitle:"查看范围内的接入通道、端点和点位映射。",granularity:"floor"},acceptance:{title:"配置进度",subtitle:"核对本期楼层、待处理事项与交付记录。",granularity:"floor"}},ts={pending:{label:"待测通",cls:"pacom-badge--neutral"},connected:{label:"已连通",cls:"pacom-badge--online"},degraded:{label:"通信降级",cls:"pacom-badge--warning"},disconnected:{label:"已断开",cls:"pacom-badge--critical"}},wo={gateway:"网关 / 适配器",lighting:"照明回路",hvac:"暖通空调",sensor:"环境传感",meter:"智能电表"},Vn={lab:"实验区",office:"办公区",meeting:"会议室",corridor:"走廊 / 公区",utility:"机房 / 后勤",outdoor:"露台 / 活动区",unclassified:"未分类"},ti=[{key:"sensor",label:"智能传感器",category:"sensor",defaultProxy:!0,defaultRelay:!1,hint:"建议每层启用 2–3 个 Proxy，空旷 20–30m 按需开 Relay"},{key:"panel_3",label:"三控开关面板",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"建议关闭 Proxy/Relay 防止广播干扰，自动生成回路灯点"},{key:"driver",label:"调光驱动器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"支持亮度调光，自动生成 1 个回路灯点"},{key:"breaker",label:"智能断路器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"用于非调光照明回路改造"},{key:"adapter",label:"蓝牙适配器",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"Mesh 网络收发中心，默认关闭 Proxy/Relay"},{key:"gateway",label:"边缘网关",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"承载云边同步与本地自治"},{key:"repeater",label:"纯中继器",category:"gateway",defaultProxy:!1,defaultRelay:!0,hint:"混凝土墙 / 拐角弱信号区专用中继，默认开启 Relay"},{key:"hvac",label:"空调内机",category:"hvac",defaultProxy:!1,defaultRelay:!1,hint:"经空调网关有线接入，不加入蓝牙 Mesh"},{key:"meter",label:"智能电表",category:"meter",defaultProxy:!1,defaultRelay:!1,hint:"经 485 / 通讯管理机有线接入"}],er=[{key:"lab_std",label:"标准实验层",items:[{suffix:"东侧实验区",category:"lab"},{suffix:"西侧实验区",category:"lab"},{suffix:"核心走廊与管井",category:"corridor"}]},{key:"office_std",label:"标准办公层",items:[{suffix:"开放办公区",category:"office"},{suffix:"会议室",category:"meeting"},{suffix:"公共走廊与茶水区",category:"corridor"}]},{key:"lobby_1f",label:"首层大堂",items:[{suffix:"入口大堂与展厅",category:"corridor"},{suffix:"配电与后勤机房",category:"utility"}]},{key:"roof_plant",label:"屋面设备层",items:[{suffix:"空调主机区",category:"utility"},{suffix:"水泵与排风设备区",category:"utility"}]}],ai=["bacnet_ip","modbus_tcp","modbus_rtu","knx","mqtt","dali"],Rc=new Set(["bacnet_ip","modbus_tcp","modbus_rtu","knx"]);function sn(e){return!(e.category==="hvac"||e.category==="meter"||e.category!=="gateway"&&e.hardwareBinding&&Rc.has(e.hardwareBinding.protocol))}function tr(e){return`mesh-${e.replace(/[^a-z0-9]/gi,"").slice(-4).toLowerCase()||"01"}`}function Ho(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面")||t.includes("屋顶")||t.includes("天面"))return 999;const a=t.match(/(-?\d+)/);if(!a)return 0;const o=Number(a[1]);return t.startsWith("B")||t.includes("地下")||t.includes("负")?-Math.abs(o):o}const Gi={一:1,二:2,三:3,四:4,五:5,六:6,七:7,八:8,九:9,十:10,十一:11,十二:12,十三:13,十四:14,十五:15,十六:16,十七:17,十八:18,十九:19,二十:20,二十一:21,二十二:22,二十三:23,二十四:24,二十五:25},ni={mesh_auto:["灯光联动组（传感-面板）","调光器群控组"],cloud_biz:["空调业务组","行政 / 标牌管控组","跨区综合管控组"]},Pc=["竣工图纸","回路图纸","点位清单","设备手册","调试记录","其他资料"];function Bc(e){const t=e.toLowerCase();return t.endsWith(".xlsx")||t.endsWith(".xls")||t.endsWith(".csv")?"点位清单":t.endsWith(".doc")||t.endsWith(".docx")?"设备手册":t.endsWith(".dwg")||t.endsWith(".dxf")||t.endsWith(".png")||t.endsWith(".jpg")||t.endsWith(".jpeg")||t.endsWith(".webp")?"竣工图纸":t.endsWith(".pdf")?t.includes("手册")||t.includes("维保")?"设备手册":t.includes("回路")?"回路图纸":"竣工图纸":"其他资料"}function zn(e){const a=e.trim().replace(/\.[a-z0-9]{1,6}$/i,""),o=a.toUpperCase();if(/(?:^|[^A-Z0-9])(RF|ROOF)(?:[^A-Z0-9]|$)/.test(o)||/屋面|屋顶|天面/.test(a))return"RF";const s=o.match(/(?:^|[^A-Z0-9])B0*(\d+)F?(?:[^A-Z0-9]|$)/);if(s)return`B${Number(s[1])}`;const l=a.match(/(?:地下|负)(0*\d+|[一二三四五六七八九十]+)(?:层|楼)?/);if(l){const m=/^\d+$/.test(l[1])?Number(l[1]):Gi[l[1]];if(m)return`B${m}`}if(/首层|一层/.test(a))return"1F";const i=o.match(/(?:^|[^A-Z0-9])0*(\d+)F(?:[^A-Z0-9]|$)/);if(i)return`${Number(i[1])}F`;const d=o.match(/(?:^|[^A-Z0-9])F0*(\d+)(?:[^A-Z0-9]|$)/);if(d)return`${Number(d[1])}F`;const g=a.match(/(0*\d+|[一二三四五六七八九十]+)(?:层|楼)/);if(g){const m=/^\d+$/.test(g[1])?Number(g[1]):Gi[g[1]];if(m)return`${m}F`}return null}function ar(e){return new Promise((t,a)=>{const o=new FileReader;o.onload=()=>typeof o.result=="string"?t(o.result):a(new Error("无法读取图片内容")),o.onerror=()=>a(new Error(`读取文件「${e.name}」失败`)),o.readAsDataURL(e)})}async function as(e,t=1600,a=.82){if(!e.size||e.type&&!e.type.startsWith("image/"))throw new Error("请选择有效的楼层图或图片文件");const o=await ar(e);return typeof document>"u"?o:new Promise((s,l)=>{const i=new Image;i.onload=()=>{if(!i.naturalWidth||!i.naturalHeight){l(new Error("图片无法解码，请重新选择文件"));return}if(e.size<140*1024){s(o);return}try{const d=Math.min(1,t/Math.max(i.naturalWidth||1,i.naturalHeight||1)),g=Math.max(1,Math.round(i.naturalWidth*d)),m=Math.max(1,Math.round(i.naturalHeight*d)),c=document.createElement("canvas");c.width=g,c.height=m;const v=c.getContext("2d");if(!v){s(o);return}v.drawImage(i,0,0,g,m);const $=c.toDataURL("image/webp",a);s($.length>0&&$.length<o.length?$:o)}catch{s(o)}},i.onerror=()=>l(new Error("图片无法解码，请移除后重新选择文件")),i.src=o})}function Ki(e){const t=e.name.match(/\b((?:FCU|VAV|AHU|PAU|GW|AP|SW|DM)-\d+)\b/i);if(t?.[1])return t[1].toUpperCase();const a=e.name.replace(/^[A-Z]?\d+F\s*|[A-Z]?RF\s*|[A-Z]?B\d+\s*/i,"").trim()||e.name.trim();return a.length>9?`${a.slice(0,8)}…`:a}function nr(e,t,a){return e.status!=="frozen"?!1:!e.deviceCount||e.verifiedCount!==e.deviceCount||!t?!0:t.snapshotSource==="legacy_missing"||!t.configSignature||!t.fttPassedAt||!Mr(t.devices,e.deviceCount,a)}function Oc(e,t){if(t.status!=="frozen")return!1;if(e.buildingDeliveries.some(l=>l.floorId===t.floorId&&l.id!==t.id&&l.status!=="draft"&&l.frozenAt>t.frozenAt)||e.planChangeAlerts[t.floorId]||e.edgeSyncByFloor[t.floorId]?.dirty)return!0;const o=e.deliverySnapshotMetaMap[t.id],s=e.floorCurrentSignatures[t.floorId];return!!(o&&o.snapshotSource!=="legacy_missing"&&s&&o.configSignature!==s)}function di(e,t){const a=e.floorCurrentSignatures[t];if(!a||e.floorGateReadErrors?.[t]||e.planChangeAlerts[t]||e.edgeSyncByFloor[t]?.dirty)return null;for(const o of e.buildingDeliveries){if(o.floorId!==t||o.status==="draft")continue;const s=e.deliverySnapshotMetaMap[o.id];if(s&&s.snapshotSource!=="legacy_missing"&&s.devices.length>0&&s.configSignature===a&&(o.status==="delivered"||!nr(o,s,e.isDemoMode?"demo":"live")))return{batch:o,status:o.status==="delivered"?"delivered":"frozen"}}return null}function an(e,t,a){const o=a??e.deliverySnapshotMetaMap[t.id]??null,s=e.floorCurrentSignatures[t.floorId],l=Oc(e,t)||t.status==="frozen"&&!!(s&&o?.configSignature&&s!==o.configSignature),i=!l&&nr(t,o,e.isDemoMode?"demo":"live"),d=t.status==="draft"&&!!(o?.rejectedAt||o?.rejectReason),g=di(e,t.floorId),m=g?.batch.versionTag??"—";if(t.status==="delivered")return{actionLabel:"已交付",badgeLabel:"已交付",badgeCls:"pacom-badge--online",validityLabel:g?.batch.id===t.id?"当前有效（已签收交付）":"历史已交付（后续已有新变更）",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:m};if(t.status==="draft")return{actionLabel:d?"已退回整改":"阶段留档",badgeLabel:d?"已退回":"阶段留档",badgeCls:d?"pacom-badge--critical":"pacom-badge--warning",validityLabel:d?"已退回整改（不可签收）":"施工过程留档（不可签收）",superseded:!1,missingEvidence:!1,isRejected:d,canSignOff:!1,latestEffectiveVersion:m};if(l)return{actionLabel:"已冻结",badgeLabel:"已过期",badgeCls:"pacom-badge--neutral",validityLabel:"已过期（现场已变更或被新版替代）",superseded:!0,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:m};if(i)return{actionLabel:"已冻结",badgeLabel:"缺证据",badgeCls:"pacom-badge--warning",validityLabel:"缺原始证据或核验不完整（仅限查阅）",superseded:!1,missingEvidence:!0,isRejected:!1,canSignOff:!1,latestEffectiveVersion:m};const c=e.tree.floors.find(I=>I.id===t.floorId),v=e.tree.buildings.find(I=>I.id===c?.buildingId),$=e.session.scope,y=!!(s&&o?.configSignature===s&&!e.floorGateReadErrors?.[t.floorId]),x=e.deferredFloorIds.has(t.floorId);return{actionLabel:"已冻结",badgeLabel:y?x?"已暂缓":"待签收":"待核实",badgeCls:"pacom-badge--accent",validityLabel:y?x?"本层已暂缓本期交付":"当前有效（待接收方签收）":"尚未核实当前配置与交付条件，请重新读取",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!!(y&&!x&&$.canReceiveDelivery&&!$.allowedZoneIds?.length&&v?.projectId===t.projectId&&$.allowedProjectIds.includes(t.projectId)&&$.allowedBuildingIds.includes(v.id)&&$.allowedFloorIds.includes(t.floorId)),latestEffectiveVersion:m}}function or(e,t,a){const o=a??Gn(e,t);if(o.deviceLoadState==="forbidden")return{label:"无权查看",cls:"pacom-badge--warning",currentVersionTag:"",curDelivery:null};if(o.deviceLoadState==="error")return{label:"读取失败",cls:"pacom-badge--critical",currentVersionTag:"",curDelivery:null};const s=e.buildingDevicesByFloor.get(t)??(t===e.activeFloorId?e.floorDevices:[]),l=o.deferred?null:di(e,t),i=o.deferred?"本期不纳入":l?.status==="delivered"?"已交付":l?.status==="frozen"?"待签收":o.readyForFormalFreeze?"可正式冻结":o.planAlert?"换图待核对":s.length>0?!o.fttRecord&&!o.syncDirty&&o.placedCount===s.length&&o.boundVerifiedCount===s.length&&o.onlineCount===s.length?"待执行自检":"实施中":"待配置",d=o.deferred?"pacom-badge--neutral":l?.status==="delivered"||o.readyForFormalFreeze?"pacom-badge--online":l?.status==="frozen"?"pacom-badge--accent":s.length>0?"pacom-badge--warning":"pacom-badge--neutral";return{label:i,cls:d,currentVersionTag:l?.batch.versionTag??"",curDelivery:l}}function Gn(e,t){const a=e.tree.floors.find(_=>_.id===t),o=e.floorDeviceLoadState?.[t],s=o?.state??"loaded",l=o?.message,i=s==="loaded"?e.buildingDevicesByFloor.get(t)??(t===e.activeFloorId?e.floorDevices:[]):[],d=e.deferredFloorIds.has(t),g=!!a?.plan,m=i.filter(_=>!!_.planPoint).length,c=i.filter(_=>_.physicalInstalled&&!!_.hardwareBinding).length,v=i.filter(_=>_.connectivity==="online").length,$=e.edgeSyncByFloor[t]??(t===e.activeFloorId?e.edgeSync:void 0),y=!$||$.dirty||!$.lastSyncedAt,x=e.planChangeAlerts[t]??null,I=In(a),f=e.floorFttRecords[t],p=f?.edgeSyncVersion!=null?f.edgeSyncVersion===$?.version:!!(f?.configSignature&&f.configSignature===e.floorCurrentSignatures?.[t]),S=!y&&!x&&!I&&p&&f?.floorId===t&&f.deviceCount===i.length&&Number.isFinite(Date.parse(f.passedAt))?f:null,L=[];return e.floorCurrentSignatures?.[t]||L.push("尚未读取楼层配置版本"),e.floorGateReadErrors?.[t]&&L.push(e.floorGateReadErrors[t]),e.session.scope.allowedZoneIds?.length&&L.push("全层验收需要完整楼层权限"),d||(s==="forbidden"?L.push(l||"无权查看本层设备（403）"):s==="error"?L.push(l||"设备列表加载失败"):(g||L.push("待上传平面底图"),i.length===0&&L.push("本层尚无登记设备"),i.length>0&&m<i.length&&L.push(`未标记 ${i.length-m} 台`),i.length>0&&c<i.length&&L.push(`待绑定或复核 ${i.length-c} 台`),i.length>0&&v<i.length&&L.push(`待入网或离线 ${i.length-v} 台`),y&&L.push("待同步边缘配置"),x&&L.push("换图后待核对点位"),I&&L.push("管理边界待复核"),a&&e.tree.zones.some(_=>_.floorId===t&&Kn(_,a))&&L.push("功能区轮廓待复核"),i.length>0&&!S&&L.push("尚未通过全层自检（FTT）"))),{hasPlan:g,deviceLoadState:s,deviceLoadError:l,deviceCount:i.length,placedCount:m,boundVerifiedCount:c,onlineCount:v,syncDirty:y,planAlert:x,fttRecord:S,deferred:d,blockers:L,readyForFormalFreeze:!d&&s==="loaded"&&i.length>0&&L.length===0}}function Nc(e,t){return(e.pointMappings??[]).map(a=>{const o=t.find(i=>i.id===a.deviceId&&i.projectId===e.projectId&&(!e.floorId||i.floorId===e.floorId)),s=o?.telemetry[a.pointKey],l=!!s&&s.value!=null&&Number.isFinite(Date.parse(s.collectedAt));return{deviceId:o?.id??"",deviceName:o?.name??"设备资料不可用",pointName:s?.label??a.pointKey,value:l?`${s.value}${s.unit?" "+s.unit:""}`:"暂无采样",interval:"",lastSeen:l?s.collectedAt:"",quality:l?s.stale?"delayed":"online":"unknown"}})}function hs(e,t){if(e.managedFloorMode==="selected")return[];const a=new Set(t.map(s=>s.kind==="roof"?"RF":s.kind==="below"?`B${Math.abs(s.level)}`:`${s.level}F`)),o=[];for(let s=1;s<=e.aboveFloors;s+=1){const l=`${s}F`;a.has(l)||o.push({kind:"above",level:s,name:l})}for(let s=1;s<=e.belowFloors;s+=1){const l=`B${s}`;a.has(l)||o.push({kind:"below",level:-s,name:l})}return e.hasRoof&&!a.has("RF")&&o.push({kind:"roof",level:99,name:"RF"}),o}function kn(e,t){return`<button type="button" class="dep-info-btn" data-info-note="${n(t)}" aria-haspopup="dialog" aria-label="${n(e)}" aria-expanded="false">${_e("info",14)}</button>`}function Uc(e){const t=e.manual??Qo(e.position.location),a=["CGCS2000","WGS84","GCJ02"];return`<details class="reg-coordinate-editor" data-manual-position ${t.open?"open":""}>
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
  </details>`}function Vc(e,t,a){const o=e.querySelector("[data-manual-position]"),s=I=>o.querySelector(`[name="${I}"]`),l=s("pLng"),i=s("pLat"),d=s("pConfirmLocation"),g=o.querySelector("[name=pCrs]"),m=o.querySelector("[data-manual-confirm]"),c=o.querySelector("[data-coordinate-error]"),v=o.querySelector("[data-reset-coordinates]");function $(){const I=Qo(t.position.location);t.manual={...I,open:o.open},l.value=I.lng,i.value=I.lat,g.value=I.crs,d.checked=!1}function y(){o.hidden=t.position.open;const I=t.manual,f=I&&Js(I,t.position.location);v.hidden=!f?.changed,m.hidden=!(f?.changed&&f.valid),d.checked=!m.hidden&&!!I?.confirmed,m.querySelector("span").textContent=f?.point?"确认使用这组坐标":"确认清除项目坐标",c.hidden=!f?.changed||f.valid,c.textContent=!I?.crs&&I?.lng&&I.lat?"请选择这组坐标的原始坐标系。":"请成对填写有效经纬度，或同时清空两项。"}const x=I=>{t.manual||(t.manual=Qo(t.position.location));const f=t.manual;(f.lng!==l.value||f.lat!==i.value||f.crs!==g.value)&&(f.confirmed=!1),Object.assign(f,{lng:l.value,lat:i.value,crs:g.value,open:o.open,badInput:l.validity.badInput||i.validity.badInput}),I.target===d&&(f.confirmed=d.checked),y()};return o.addEventListener("input",x),o.addEventListener("change",x),o.addEventListener("toggle",()=>{o.isConnected&&((t.manual??=Qo(t.position.location)).open=o.open)}),v.onclick=()=>{$(),y(),a(),l.focus()},y(),{sync:y,reset:$,invalidate(){t.manual&&(t.manual.confirmed=!1)},preview(){const I=t.manual&&Js(t.manual,t.position.location);return I?.changed&&I.valid&&t.manual?.confirmed?I.point??void 0:t.position.location}}}function Rs(e){return{requestId:crypto.randomUUID(),name:e?.name??"",projectType:e?.projectType??"",province:e?.province??"",city:e?.city??"",address:e?.address??"",timezone:e?e.timezone||"":"Asia/Shanghai",manualTimezone:!!e,description:e?.description??"",imageUrl:e?.imageUrl,position:{location:e?.location,needsReview:!1,open:!1,zoom:15}}}function Hc(e){const t=e.name.trim();return!t||e.position.needsReview||e.position.pending?null:{name:t,requestId:e.requestId,projectType:e.projectType||void 0,province:e.province||void 0,city:e.city||void 0,address:e.address.trim()||void 0,timezone:e.timezone,description:e.description.trim()||void 0,imageUrl:e.imageUrl||void 0,location:e.position.location}}function sr(e,t,a){const{location:o,pending:s,needsReview:l,open:i}=e.position,d=e.manual&&Js(e.manual,o),g=(c,v)=>({status:c,reason:v,next:void 0});if(s)return g("落点待确认","请确认落点，或仅保留地址");if(d?.changed){if(i)return g("已保留手工坐标草稿，请确认或取消地图选点。","请确认或取消地图选点");if(!d.valid||!e.manual?.confirmed)return g("手工坐标待确认","请核对手工坐标");const c=d.point?{...d.point,confirmed:!0,confirmedAt:a}:null;return{status:c?`待保存 · ${Bi(c)} · 坐标系 ${Io(c.crs)}`:"保存后将清除项目坐标",reason:"",next:c}}if(l&&!(t?.location&&gs(t.location,o)))return g("地址已更改，请重新核对落点","请确认落点，或仅保留地址");let m="";if(l)m="地址已更改，原落点将保留";else if(o){const c=Bi(o);m=c?`${o.confirmed?"已确认":"待核对"} · ${c} · 坐标系 ${Io(o.crs)}`:"坐标无效，请核对"}else t?.location&&(m="保存后将清除项目坐标");return{status:m,reason:"",next:o}}function Yi(e,t,a){const{reason:o,next:s}=sr(e,t,a);if(!e.name.trim()||o)return null;const l={};for(const i of["name","projectType","province","city","address","timezone","description"]){const d=e[i].trim();d!==(t[i]??"").trim()&&(l[i]=d)}return(e.imageUrl||"")!==(t.imageUrl||"")&&(l.imageUrl=e.imageUrl||""),(!gs(s,t.location)||s?.confirmed&&!t.location?.confirmed)&&(l.location=s??null),l}function fo(e,t,a,o=s=>s){const s=t&&!e.includes(t)?[t,...e]:e;return(a===void 0?"":`<option value="">${n(a)}</option>`)+s.map(l=>`<option value="${n(l)}"${l===t?" selected":""}>${n(o(l))}</option>`).join("")}function Xi(e,t,a){const o=a?"编辑项目":"创建项目",s=a?"保存更改":"创建项目";return`<dialog class="dep-modal-scrim reg-dialog" data-modal-scrim role="dialog" aria-modal="true" aria-label="${o}">
    <form class="dep-modal-card dep-object-form reg-form" ${a?`data-save-project="${n(a.project.id)}"`:"data-create-project"} novalidate>
      <header class="dep-modal-head"><div><h3 class="dep-modal-title">${o}</h3>
        ${t?`<p class="reg-org">所属机构　${n(t)}</p>`:""}</div>
        <button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${_e("x",16)}</button></header>
      <div class="dep-modal-body"><div class="reg-fields">
        <div class="dep-modal-error" role="alert" data-object-error>${n(e.saveError||a?.error||"")}</div>
        <div><label for="reg-name">项目名称</label><input class="pacom-input" name="pName" id="reg-name" required autofocus autocomplete="off"
          value="${n(e.name)}" aria-describedby="reg-name-error"><p id="reg-name-error" class="reg-error" hidden>请输入项目名称。</p></div>
        ${a?.profileOnly?"<fieldset hidden disabled>":""}
        <div><label for="reg-type">项目类型</label><select id="reg-type" name="pType" class="pacom-select">${fo(Fc,e.projectType,"选择主要用途")}</select></div>
        <div role="group" aria-labelledby="reg-region-label"><span id="reg-region-label" class="reg-label">项目所在地</span><div class="reg-region">
          <select name="pProvince" class="pacom-select" aria-label="省级地区">${fo(Object.keys(us),e.province,"省级地区")}</select>
          <select name="pCity" class="pacom-select" aria-label="城市" ${e.province?"":"disabled"}>${fo(us[e.province]??[],e.city,"城市")}</select></div></div>
        <div><label for="reg-address">详细地址</label>${Sc()}${a?Uc(e):""}</div>
        <div><label for="reg-tz">项目时区</label><select id="reg-tz" name="pTimezone" class="pacom-select">${fo(Dc,e.timezone,a&&!e.timezone?"尚未设置":void 0,Ql)}</select></div>
        ${a?.profileOnly?"</fieldset>":""}
        <div><label for="reg-description">项目说明</label><div class="ws-textarea-shell"><textarea id="reg-description" name="pDescription" rows="2">${n(e.description)}</textarea>
          <button type="button" class="ws-resize" data-space-resize="reg-description" aria-controls="reg-description" aria-label="调整项目说明高度，使用上下方向键"></button></div></div>
        ${a?.profileOnly?"<fieldset hidden disabled>":""}
        ${Xs("project",a?"projCoverUpload":"newProjCover",e.imageUrl,e.filename)}
        ${a?.profileOnly?"</fieldset>":""}
        ${a?.deleteSection??""}
      </div></div>
      <footer class="dep-modal-foot"><button type="button" class="pacom-btn dep-modal-cancel" data-close-modals>取消</button>
        <span class="reg-submit-wrap"><button type="submit" class="pacom-btn reg-primary" aria-disabled="true" ${a?"disabled":""} aria-describedby="reg-submit-reason">${s}</button><span role="tooltip" id="reg-submit-reason"></span></span></footer>
    </form></dialog>`}function Wc(e,t,a,o,s){const l=de=>e.querySelector(de),i=l("[name=pName]"),d=l("[name=pType]"),g=l("[name=pProvince]"),m=l("[name=pCity]"),c=l("[name=pAddr]"),v=l("[name=pTimezone]"),$=l("[name=pDescription]"),y=l("[type=submit]"),x=l("[data-object-error]"),I=l("[data-reg-drop]"),f=l("[data-object-image]"),p=l("[data-object-preview] img");let S=!1,L=!1;const _=o.kind==="edit"?o.project:void 0,K=_?Vc(e,t,oe):void 0,Y=l(".reg-position"),Q=l("[data-position-text]");c.value=t.address;function oe(){Object.assign(t,{name:i.value,projectType:d.value,province:g.value,city:m.value,address:c.value,timezone:v.value,description:$.value}),K?.sync();const{status:de,reason:ke}=sr(t,_);Y.hidden=!de,Q.textContent=de;const z=_&&Yi(t,_);let q="";S?q=_?"正在保存项目":"正在创建项目":t.imageRead?q="正在读取图片":t.name.trim()?ke?q=ke:z&&!Object.keys(z).length&&(q="尚无更改"):q="请先填写项目名称",y.setAttribute("aria-disabled",String(!!q)),y.disabled=_?!!q:S,l("#reg-submit-reason").textContent=q,y.textContent=_?S?"正在保存…":"保存更改":S?"正在创建…":"创建项目";const O=L&&!t.name.trim();l("#reg-name-error").hidden=!O,i.setAttribute("aria-invalid",String(O))}function V(de,ke,z=!1){z&&de&&!Array.from(g.options).some(O=>O.value===de)&&g.add(new Option(de,de)),g.value=de;const q=us[de]??[];m.innerHTML=fo(q,z||q.includes(ke)?ke:q.length===1?q[0]:"","城市"),m.disabled=!de,t.manualTimezone||(v.value=Tc(de))}function se(de){de.province&&Object.hasOwn(us,de.province)&&V(de.province,de.city??""),de.point?c.value=de.address??de.label:c.value="",oe()}const ve=Ic(e,t.position,a,()=>({province:g.value,city:m.value}),{apply:se,snapshot:()=>({province:g.value,city:m.value,address:c.value,timezone:v.value}),restore:de=>{V(de.province,de.city,!0),c.value=de.address,t.manualTimezone||(v.value=de.timezone)}},oe,s,K);g.onchange=()=>{V(g.value,""),ve.regionChanged(),oe()},m.onchange=()=>{ve.regionChanged(),oe()},v.onchange=()=>{t.manualTimezone=!0,oe()},e.addEventListener("input",oe),e.addEventListener("change",oe),Gl(e),Pl(e,s);function Le(){t.imageUrl?p.src=t.imageUrl:p.removeAttribute("src"),p.hidden=!t.imageUrl,l("[data-remove-photo]").hidden=!t.imageUrl,I.classList.toggle("reg-has-image",!!t.imageUrl);const de=t.imageUrl?"更换图片":"上传图片";l("[data-upload-caption]").textContent=de,f.setAttribute("aria-label",de),l("[data-image-caption]").textContent=t.filename||"支持 JPG、PNG、WebP"}const ue=l("[data-image-status]");function je(){const de=t.imageRead;ue.textContent=de?"正在读取图片…":t.imageError||"",de&&de.then(()=>{s.aborted||t.imageRead||(Le(),ue.textContent=t.imageError||"",oe())})}function Ne(de){if(!(!de||S)){if(t.imageRead=void 0,t.imageError="",!["image/jpeg","image/png","image/webp"].includes(de.type))t.imageError="请选择 JPG、PNG 或 WebP 图片。";else{const ke=as(de,1400,.82).then(z=>{t.imageRead===ke&&(t.imageUrl=z,t.filename=de.name)},z=>{t.imageRead===ke&&(t.imageError=z instanceof Error?z.message:"无法读取图片，请重新选择。")}).finally(()=>{t.imageRead===ke&&(t.imageRead=void 0)});t.imageRead=ke}je(),oe()}}Rl(e,()=>S,Ne),l("[data-remove-photo]").onclick=()=>{t.imageRead=void 0,t.imageError="",t.imageUrl=t.filename=void 0,Le(),ue.textContent="",oe(),f.focus({preventScroll:!0})},e.onsubmit=async de=>{if(de.preventDefault(),S||t.imageRead)return;if(L=!0,oe(),y.getAttribute("aria-disabled")==="true"){t.name.trim()?t.position.open?l("[data-map-canvas]").focus():t.manual?l("[data-manual-position] > summary").focus():l("[data-map-toggle]").focus():i.focus();return}const ke=e.ownerDocument.activeElement;S=!0,t.saveError=x.textContent="",oe(),e.setAttribute("aria-busy","true"),e.inert=!0;try{if(o.kind==="edit"){const z=Yi(t,o.project,new Date().toISOString());z&&Object.keys(z).length&&await o.save(z)}else{const z=Hc(t);z&&await o.save(z)}}catch(z){s.aborted||(t.saveError=x.textContent=z instanceof Error?z.message:"提交失败，请重试。",x.scrollIntoView({block:"nearest"}))}finally{s.aborted||(S=!1,e.removeAttribute("aria-busy"),e.inert=!1,oe(),ke instanceof HTMLElement&&e.contains(ke)&&ke.focus({preventScroll:!0}))}},Le(),je(),oe()}function ir(e,t){const a=e.viewScope.level==="all-projects"&&e.tree.projects.find(o=>o.id===t.projectId);return[a&&a.name,t.name].filter(Boolean).join(" / ")}function Zc(e,t){const a=t==="device"?"新增设备":"新建分组",o=vs(e.tree,e.viewScope).map(s=>{const l=e.sortedBuildingFloors(s.id).reverse();return l.length?`<optgroup label="${n(ir(e,s))}">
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
  </dialog>`}function Gc(e,t){const a=vs(e.tree,e.viewScope),o=e.activeNav==="device_marking"?"选择楼层，在对应图纸上标记设备。":e.activeNav==="device_groups"?"选择楼层，查看设备分组。":"选择楼层，查看设备网络和同步状态。";function s(l){const i=e.buildingDevicesByFloor.get(l.id)??[];if(e.activeNav==="device_groups"){const d=t.get(l.id);return d===void 0?"分组信息未提供":`${d} 个分组`}if(e.activeNav==="device_network"){const d=i.filter(g=>g.category==="gateway").length;return i.length?`${d} 网关 · ${i.length-d} 末端`:"暂无设备"}return l.plan?i.length?`${i.filter(d=>d.planPoint).length} / ${i.length} 台已标记`:"已传图 · 暂无设备":"待上传楼层图"}return`<section class="dep-floor-directory" aria-label="按楼宇选择楼层"><h3>选择楼层</h3><p class="pacom-row-sub">${o}</p>
    ${a.map(l=>{const i=e.sortedBuildingFloors(l.id).reverse();return`<section class="dep-directory-building"><header><h4>${n(ir(e,l))}</h4><span>${i.length} 个楼层</span></header>
        ${i.length?`<div class="dep-directory-floors">${i.map(d=>{const g=s(d);return`<button type="button" data-deploy-floor="${n(d.id)}" aria-label="${n(Va(e.tree,d.id,!0))}，${n(g)}">
            <strong>${n(d.name)}</strong><small>${n(g)}</small></button>`}).join("")}</div>`:'<p class="pacom-row-sub">尚无可用楼层</p>'}</section>`}).join("")}
    ${a.length?"":'<p class="pacom-empty-state">当前范围尚无可用楼宇</p>'}</section>`}function lr(e,t,a){const o=(s,l)=>`<button type="button" data-rail-scroll="${s}" aria-label="${l}">${_e("chevron-down",12)}</button>`;return`<nav class="dep-floor-rail" aria-label="楼层选择器">${o("up","向上滚动楼层")}<div class="dep-rail-scroll"><div class="dep-rail-list" role="group" aria-label="选择楼层">${e.map(s=>`<button type="button" data-${a}="${n(s.id)}" data-rail-pick aria-label="${n(s.name)}" aria-pressed="${s.id===t}" tabindex="${s.id===t?0:-1}">${n(s.name.replace(/^(\d+)F$/i,"$1"))}</button>`).join("")}</div></div>${o("down","向下滚动楼层")}</nav>`}function Kc(e,t){const a=e.location;if(!a?.confirmed||!Lo(a)||!Jn(a.crs))return null;const o="".trim();if(!o)return null;const s=a.crs;if(o.includes("{lng}")||o.includes("{lat}"))return o.replaceAll("{lng}",encodeURIComponent(String(a.lng))).replaceAll("{lat}",encodeURIComponent(String(a.lat))).replaceAll("{name}",encodeURIComponent(e.name)).replaceAll("{crs}",encodeURIComponent(s));const l=o.includes("?")?"&":"?",i=new URLSearchParams({lng:String(a.lng),lat:String(a.lat),name:e.name,crs:s});return`${o}${l}${i}`}function Ji(e,t,a=1){if(!e.naturalWidth||!e.naturalHeight||!t.clientHeight||!t.clientWidth)return;const o=.85*a*Math.min(t.clientWidth/e.naturalWidth,t.clientHeight/e.naturalHeight);e.style.width=`${e.naturalWidth*o}px`,e.style.height="auto",e.dataset.fitReady="true"}function Yc(e,t){const a=e.querySelector(".dep-floor-workbench"),o=e.querySelector('[data-role="dep-stage"]'),s=e.querySelector(".dep-floor-rail"),l=s?.querySelector(".dep-rail-scroll"),i=Array.from(s?.querySelectorAll("[data-rail-pick]")??[]),d=i.find(x=>x.getAttribute("aria-pressed")==="true");if(!a&&!o&&!s)return()=>{};function g(){if(a){a.classList.toggle("is-detail-closed",!t.detail);const I=a.querySelector(".dep-fit-area");I&&a.querySelectorAll(".dep-zone-image img,.dep-boundary-map img").forEach(f=>Ji(f,I,t.floorZoom))}const x=o?.querySelector(".pacom-plan-img");x&&o&&Ji(x,o)}function m(x){if(!l)return;const I=l.getBoundingClientRect(),f=x.getBoundingClientRect();f.top<I.top?l.scrollTop+=f.top-I.top:f.bottom>I.bottom&&(l.scrollTop+=f.bottom-I.bottom)}s?.addEventListener("keydown",x=>{if(!(x.target instanceof HTMLButtonElement))return;const I=i.indexOf(x.target);if(I<0)return;const f={ArrowUp:I-1,ArrowDown:I+1,Home:0,End:i.length-1}[x.key];if(f===void 0)return;x.preventDefault();const p=i[Math.max(0,Math.min(f,i.length-1))];i.forEach(S=>{S.tabIndex=S===p?0:-1}),p.focus({preventScroll:!0}),m(p)}),s?.querySelectorAll("[data-rail-scroll]").forEach(x=>x.onclick=()=>l?.scrollBy({top:(x.dataset.railScroll==="up"?-1:1)*Math.max(44,(l?.clientHeight??88)-44),behavior:"smooth"})),e.querySelectorAll("[data-spatial-zoom]").forEach(x=>x.onclick=()=>{t.floorZoom=x.dataset.spatialZoom==="reset"?1:Math.min(3,Math.max(.4,Math.round((t.floorZoom+Number(x.dataset.spatialZoom))*10)/10)),g()});const c=a?.querySelector("[data-floor-inspector]"),v=()=>{c&&(c.textContent=t.detail?"收起详情":"展开详情",c.setAttribute("aria-expanded",String(t.detail)))};c&&(c.onclick=()=>{t.detail=!t.detail,v(),g()},v());const $=new ResizeObserver(g);[a,a?.querySelector(".dep-fit-area"),o,l].forEach(x=>{x&&$.observe(x)});const y=new MutationObserver(()=>g());return a&&y.observe(a,{childList:!0,subtree:!0}),e.addEventListener("load",g,!0),g(),d&&m(d),()=>{$.disconnect(),y.disconnect(),e.removeEventListener("load",g,!0)}}function Xc(){return`<div class="dep-spatial-tools" aria-label="画布工具"><button type="button" data-spatial-zoom="reset" aria-label="复位视角">${_e("rotate-ccw",16)}</button><i aria-hidden="true"></i><button type="button" data-spatial-zoom="0.2" aria-label="放大">${_e("plus",16)}</button><button type="button" data-spatial-zoom="-0.2" aria-label="缩小">${_e("minus",16)}</button></div>`}function rn(e,t,a="layers",o="deployment",s=e){const l=o==="home"?"data-go-create-first-project":"data-open-new-proj";return`<section class="dep-first-project" aria-label="项目空状态">
    <span class="dep-first-icon" aria-hidden="true">${_e(a,20)}</span>
    <h3>${s?"尚无项目":"暂无可访问的项目"}</h3>
    <p>${e?"创建项目后，即可创建楼宇并配置楼层。":"请联系机构管理员开通项目访问权限。"}</p>
    ${e&&t?`<button type="button" class="pacom-btn" ${l}="1">${_e("plus",16)} 创建项目</button>`:o==="home"&&!e?'<button type="button" class="pacom-btn" data-go-account>查看账号与权限</button>':""}
  </section>`}function rr(e,t=e.floorDevices){if(!t.length)return'<p class="pacom-empty-state">当前范围没有匹配设备</p>';const a=new Map(e.floorDevices.map(l=>[l.id,l])),o=new Set(t.map(l=>l.category==="gateway"?l.id:l.hardwareBinding?.gatewayId??"")),s=l=>{const i=ya(l.connectivity,!!l.hardwareBinding),d=l.hardwareBinding,g=[e.tree.projects.find(m=>m.id===l.projectId)?.name,e.tree.buildings.find(m=>m.id===l.buildingId)?.name,e.tree.floors.find(m=>m.id===l.floorId)?.name].filter(Boolean).join(" / ");return`<button type="button" class="dep-graph-node" data-topo-jump="${n(l.id)}"><strong>${n(l.name)}</strong>${l.category==="gateway"?`<small>${n(g)}</small>`:""}<span>${n(e.getZoneLabel(l.logicalZoneId))} · ${n(i.label)}</span><small>${n(d?[d.protocol.toUpperCase(),d.networkAddress,d.portOrChannel].filter(Boolean).join(" / "):"待绑定")}</small></button>`};return`<div class="dep-binding-graph" aria-label="当前设备硬件绑定">${[...o].map(l=>{const i=a.get(l),d=t.filter(g=>g.category!=="gateway"&&(g.hardwareBinding?.gatewayId??"")===l);return`<div class="dep-graph-branch"><div class="dep-graph-root">${i?s(i):'<span class="dep-unknown-node">上游网关待登记</span>'}</div><ul class="dep-graph-targets">${d.map(g=>`<li data-binding-to="${n(g.id)}" class="${g.connectivity==="offline"?"is-offline":""}">${s(g)}</li>`).join("")}</ul></div>`}).join("")}</div>`}function ys(e,t,a,o){return`<div class="dep-review-switch pacom-tabs" role="group" aria-label="${n(e)}">${a.map(([s,l])=>`<button type="button" class="pacom-tab" data-${t}="${n(s)}" aria-pressed="${s===o}">${n(l)}</button>`).join("")}</div>`}function Qi(e,t,a){return e?t?"":`disabled title="${n(a)}"`:'disabled title="当前角色为只读权限"'}function Jc(e){const{tree:t,canEdit:a,caps:o,viewScope:s}=e;if(!t.projects.length)return rn(a,o.spatial,"plug");const l=Nn(e.connections,s,e.session.scope),i=s.level==="all-projects"?t.projects.length:1,d=i-e.unreadConnectionProjects,g=e.unreadConnectionProjects>0,m=g?`<div class="pacom-alert-banner" role="status">已读取 ${d} / ${i} 个项目的通道。${d?"下方为已读取项目的小计。":"当前无法确定通道和点位数量。"} <button type="button" class="pacom-btn" data-retry-connections>重新读取</button></div>`:"",c=V=>[t.projects.find(se=>se.id===V.projectId)?.name,t.buildings.find(se=>se.id===V.buildingId)?.name,t.floors.find(se=>se.id===V.floorId)?.name].filter(Boolean).join(" / "),v=V=>n(oc(V,s.level==="floor"?t.floors.find(se=>se.id===V.floorId)?.name:void 0)),$=e.connSearch.trim().toLowerCase(),y=l.filter(V=>(e.connStatusFilter==="all"||(e.connStatusFilter==="attention"?ps(V):e.connStatusFilter===V.status))&&[V.name,V.protocol,V.endpoint,c(V)].some(se=>se.toLowerCase().includes($))),x=l.filter(ps),I=y.find(V=>V.id===e.expandedConnId),f=[...e.buildingDevicesByFloor.values()].flat(),p=Qi(a,o.manageConnections,"接入服务尚未提供编辑能力"),S=Qi(a,e.canDiagnose,"诊断服务尚未接通"),L=V=>{const se=Nc(V,f);return se.length?se.map(ve=>`<div class="pacom-setting-row"><div><strong>${n(ve.pointName)}</strong><div>${n(ve.deviceName)} · ${n(ve.value)} · ${n(ve.lastSeen||"暂无采样时间")}${ve.quality==="delayed"?" · 过期":""}</div></div>${ve.deviceId?`<button class="pacom-btn" data-conn-jump-dev="${n(ve.deviceId)}" data-conn-jump-floor="${n(f.find(Le=>Le.id===ve.deviceId)?.floorId??"")}">定位设备</button>`:""}</div>`).join(""):'<p class="pacom-row-sub">尚无点位映射</p>'},_=V=>`<div class="dep-conn-ops"><button type="button" class="pacom-btn" data-ping-conn="${n(V.id)}" ${S}>测通</button><button class="pacom-btn" data-toggle-conn-row-menu="${n(V.id)}" aria-label="更多通道操作" aria-expanded="${e.connMenuOpenId===V.id}">更多</button>${e.connMenuOpenId===V.id?`<div class="dep-conn-actions"><button class="pacom-btn" data-copy-endpoint="${n(V.id)}" data-endpoint-val="${n(V.endpoint)}">复制端点</button><button class="pacom-btn" data-edit-conn="${n(V.id)}" ${p}>编辑</button><button class="pacom-btn" data-del-conn="${n(V.id)}" ${p}>删除</button></div>`:""}</div>`,K=V=>`<span class="pacom-badge ${ts[V.status]?.cls}">${ts[V.status]?.label??"未知"}</span>`,Y=V=>l.reduce((se,ve)=>se+ve[V],0),Q=`<div class="pacom-table-wrap dep-conn-table-wrap"><table class="pacom-table"><thead><tr><th>通道</th><th>协议</th><th>端点</th><th>登记点数</th><th>状态</th><th>操作</th></tr></thead><tbody>${y.map(V=>`<tr><td><strong>${v(V)}</strong>${s.level!=="floor"?`<small>${n(c(V))}</small>`:""}</td><td>${n(V.protocol.toUpperCase())}</td><td>${n(V.endpoint)}</td><td>${V.collectedPoints} 采集 / ${V.calculatedPoints} 计算</td><td>${K(V)}</td><td><button class="pacom-btn" data-expand-conn="${n(V.id)}" aria-expanded="${I?.id===V.id}">点位</button>${_(V)}</td></tr>${I?.id===V.id?`<tr class="pacom-table-detail-row"><td colspan="6">${L(V)}</td></tr>`:""}`).join("")}</tbody></table></div>`,oe=`<div class="dep-review-split"><div class="dep-connection-graph">${y.map(V=>{const se=f.find(ve=>ve.id===V.gatewayId);return`<div class="dep-channel-path" data-channel="${n(V.id)}" data-state="${n(V.status)}"><span class="dep-graph-node ${se?"":"is-unknown"}">${n(se?.name??"网关映射待建立")}</span><i></i><button class="dep-graph-node" data-select-topo-conn="${n(V.id)}" aria-pressed="${I?.id===V.id}"><strong>${v(V)}</strong><small>${n(V.protocol.toUpperCase())} · ${n(V.endpoint)}</small>${K(V)}</button><i></i><span class="dep-graph-node ${V.pointMappings?.length?"":"is-unknown"}">${V.pointMappings?.length?`已映射 ${V.pointMappings.length} 个点位`:"点位映射待建立"}</span></div>`}).join("")}</div>${I?`<aside class="dep-review-detail"><button class="pacom-btn dep-close-detail" data-expand-conn="${n(I.id)}" aria-label="关闭通道详情">×</button><h3>${v(I)}</h3><p>${n(c(I))}</p><p>端点　${n(I.endpoint)}</p><p>最近心跳　${n(I.lastHeartbeatAt||"暂无记录")}</p>${L(I)}${_(I)}${a?"":"<p>只读权限，可查看通道和点位。</p>"}</aside>`:""}</div>`;return`${m}<div class="dep-summary-strip"><span>通道连通 <b>${d?`${l.filter(V=>V.status==="connected").length} / ${l.length}`:"未知"}</b></span><span>登记采集点 <b>${d?Y("collectedPoints"):"未知"}</b></span><span>登记计算点 <b>${d?Y("calculatedPoints"):"未知"}</b></span></div>
    ${x.length?`<div class="dep-issue-line">${x.length} 条连接需检查 <button class="pacom-btn" data-inspect-connection="${n(x[0].id)}">查看异常连接</button></div>`:""}
    <div class="dep-review-toolbar">${ys("接入视图","conn-view",[["list","清单"],["topology","拓扑"]],e.connViewMode)}<input class="pacom-input" type="search" data-conn-search placeholder="搜索通道或端点" aria-label="搜索通道或端点" value="${n(e.connSearch)}"><select class="pacom-select" data-conn-status-filter aria-label="通道状态">${["all","attention","connected","degraded","disconnected","pending"].map(V=>`<option value="${V}" ${e.connStatusFilter===V?"selected":""}>${V==="attention"?"异常（降级或断开）":ts[V]?.label??"全部状态"}</option>`).join("")}</select></div>
    ${y.length?e.connViewMode==="list"?Q:oe:`<div class="pacom-empty-state">${d?g?"已读取的结果中没有匹配通道":"当前范围没有匹配通道":"通道列表暂时不可用"}</div>`}`}function wn(e){const t=e.viewScope;return vs(e.tree,t).flatMap(o=>e.sortedBuildingFloors(o.id).slice().reverse()).filter(o=>e.session.scope.allowedFloorIds.includes(o.id)&&(t.level!=="floor"||o.id===t.floorId))}function el(e){const t=e.viewScope;return t.level==="all-projects"?"全部授权项目":[e.tree.projects.find(a=>a.id===t.projectId)?.name,t.level!=="project"&&e.tree.buildings.find(a=>a.id===t.buildingId)?.name,t.level==="floor"&&e.tree.floors.find(a=>a.id===t.floorId)?.name].filter(Boolean).join(" / ")}function Qc(e){const{tree:t,caps:a}=e,o=e.canEdit&&!e.session.scope.allowedZoneIds?.length;if(t.projects.length===0)return rn(o,a.spatial,"clipboard-check");const s=wn(e),l=q=>Va(t,q,e.viewScope.level==="all-projects"),i=e.buildingDeliveries.filter(q=>s.some(O=>O.id===q.floorId)),d=new Map(s.map(q=>[q.id,Gn(e,q.id)])),g=s.filter(q=>!d.get(q.id)?.deferred),m=s.length-g.length,c=g.filter(q=>!!q.plan).length,v=g.filter(q=>d.get(q.id)?.deviceLoadState==="loaded"),$=g.length-v.length,y=v.flatMap(q=>e.buildingDevicesByFloor.get(q.id)??[]),x=y.filter(q=>!!q.planPoint).length,I=y.filter(q=>q.connectivity==="online").length,f=y.filter(q=>q.physicalInstalled&&!!q.hardwareBinding).length,p=v.filter(q=>d.get(q.id)?.deviceCount),S=p.filter(q=>e.edgeSyncByFloor[q.id]?.lastSyncedAt&&!e.edgeSyncByFloor[q.id]?.dirty).length,L=p.filter(q=>!!d.get(q.id)?.fttRecord).length,_=v.filter(q=>!d.get(q.id)?.deviceCount),K=`${p.length} 层已有登记设备 · ${_.length} 层待登记`,Y=$?[v.length?`已读 ${v.length} 层中，${K}`:"设备登记状态待核实",`${$} 层读取失败/无权`].join(" · "):K,Q=new Map(s.map(q=>[q.id,or(e,q.id,d.get(q.id))])),oe=g.filter(q=>Q.get(q.id)?.curDelivery?.status==="delivered").length,V=g.filter(q=>Q.get(q.id)?.curDelivery?.status==="frozen").length,se=g.filter(q=>d.get(q.id)?.readyForFormalFreeze&&!Q.get(q.id)?.curDelivery).length,ve=[];se>0&&ve.push(`待冻结 ${se} 层`),V>0&&ve.push(`待签收 ${V} 层`),oe>0&&ve.push(`已交付 ${oe} 层`);const Le=e.acceptanceFilter,ue=Le==="active"?p:Le==="pending"?_:s,je=[["底图",c,g.length,"层"],["设备标记",x,y.length,"台"],["现场核验",f,y.length,"台"],["设备在线",I,y.length,"台"],["边缘同步",S,p.length,"层"],["全层自检",L,p.length,"层"],["签收交付",oe,g.length,"层"]],Ne=p.flatMap(q=>(e.buildingDevicesByFloor.get(q.id)??[]).flatMap(O=>{const P=O.planPoint?!O.hardwareBinding||!O.physicalInstalled?"待绑定或复核":O.connectivity!=="online"?"待恢复连接":"":"待标记";return P?[{floor:q,device:O,problem:P}]:[]})),de=p.find(q=>!Q.get(q.id)?.curDelivery)??p.find(q=>Q.get(q.id)?.curDelivery?.status==="frozen")??g[0],ke=()=>{if(!de)return"";const q=n(de.id),O=(Me,ne)=>`<div class="dep-issue-line"><span>下一步 · ${n(l(de.id))}</span><button class="pacom-btn pacom-btn--primary" ${ne}>${n(Me)}</button></div>`,P=d.get(de.id),G=Q.get(de.id)?.curDelivery;if(P.deviceLoadState!=="loaded")return P.deviceLoadState==="forbidden"?'<p class="pacom-row-sub">当前账号无权读取设备，请联系项目管理员。</p>':O("重新读取设备",'data-refresh-dep="1"');if(G?.status==="delivered")return"";if(G)return O("查看交付快照",`data-open-snapshot="${n(G.batch.id)}"`);if(!o)return"";if(!P.hasPlan||P.blockers.some(Me=>Me.includes("边界")||Me.includes("轮廓")))return O("查看楼层配置",`data-matrix-nav="project_config" data-matrix-floor="${q}"`);if(P.planAlert)return O("核对换图点位",`data-matrix-nav="device_marking" data-matrix-floor="${q}"`);const ye=Ne.find(Me=>Me.floor.id===de.id);return ye?O(`处理 ${ye.device.name}`,`data-matrix-nav="device_marking" data-matrix-floor="${q}" data-matrix-device="${n(ye.device.id)}"`):P.deviceCount?P.syncDirty?O("检查边缘同步",`data-matrix-nav="device_network" data-matrix-floor="${q}"`):!P.fttRecord&&e.canDiagnose?O("执行全层自检",`data-floor-ftt="${q}"`):P.readyForFormalFreeze?O("冻结本层基线",`data-open-freeze-floor="${q}"`):"":O("登记设备",`data-matrix-nav="device_marking" data-matrix-floor="${q}"`)},z=e.batchFttResult&&s.some(q=>q.id===e.batchFttResult?.floorId)&&!e.planChangeAlerts[e.batchFttResult.floorId]&&!e.edgeSyncByFloor[e.batchFttResult.floorId]?.dirty&&(e.batchFttResult.failed>0||e.floorFttRecords[e.batchFttResult.floorId])?e.batchFttResult:null;return`
    <div class="dep-review-toolbar"><span class="dep-range-summary">${new Set(s.map(q=>q.buildingId)).size} 栋楼宇 · ${s.length} 个楼层</span>${ys("配置进度视图","progress-view",[["checks","配置进度"],["history","交付与签收"]],e.progressView)}</div>
    ${e.progressView==="checks"?`
    <div class="dep-progress-card"><h3>本期部署进度</h3><p class="pacom-row-sub">本期纳入 ${g.length} 层 · 暂缓 ${m} 层 · ${Y}</p>
    <div class="dep-progress-steps">${je.map(([q,O,P,G])=>{const ye=$>0&&q!=="底图",Me=ye?v.length&&P&&q!=="签收交付"?`已读 ${O} / ${P} ${G} · 部分楼层未读取`:"数据未读全":P?`${O} / ${P} ${G}`:"不适用";return`<div><span>${q}</span><strong>${Me}</strong>${P&&!ye?`<progress aria-label="${q}" value="${O}" max="${P}"></progress>`:""}</div>`}).join("")}</div>
    </div>
    ${e.viewScope.level==="floor"?ke():""}
    ${Ne.length?`<section class="dep-section-card"><h3>待处理设备 <span class="pacom-row-sub">${Ne.length} 台</span></h3>${Ne.map(({floor:q,device:O,problem:P})=>`<button class="dep-blocker-row" data-matrix-nav="device_marking" data-matrix-floor="${n(q.id)}" data-matrix-device="${n(O.id)}"><strong>${n(O.name)}</strong><span>${n(l(q.id))} · ${P}</span>${_e("chevron-right",14)}</button>`).join("")}</section>`:""}
    ${z?`<div class="pacom-banner ${z.failed===0?"pacom-banner--ok":"pacom-banner--critical"}">
            <div class="pacom-banner-text">
              <span class="pacom-banner-title">最近全层自检（${e.isDemoMode?"演示模拟回读":"FTT"} ｜ ${n(z.floorName)} ｜ ${z.ranAt}）</span>
              <span class="pacom-banner-sub">通过 ${z.passed}/${z.total} 台${z.failedNames.length?` ｜ 异常：${n(z.failedNames.join("、"))}`:e.isDemoMode?" ｜ 演示环境验证通过，允许正式冻结":" ｜ 已完成状态回读与安全复位"}</span>
            </div>
            <button type="button" class="pacom-drawer-close" data-dismiss-ftt="1" aria-label="关闭自检提示">${_e("x",14)}</button>
          </div>`:""}

    <section class="pacom-section">
      <div class="pacom-section-head">
        <div>
          <h2 class="pacom-section-title">楼层部署明细</h2>
          <span class="pacom-row-sub">${ve.length>0?`当前验收进展：${ve.join(" ｜ ")} ｜ `:""}选择楼层对应工序可继续配置。</span>
        </div>
        <div class="pacom-tabs" role="tablist" aria-label="验收楼层筛选">
          ${[["all","全部楼层",s.length],["active","已登记设备",p.length],["pending","待登记设备",_.length]].map(([q,O,P])=>{const G=q==="all"||!$?P:v.length?`已读 ${P}`:"待核实";return`<button type="button" class="pacom-tab" role="tab" aria-selected="${Le===q}" id="dep-accept-tab-${q}" aria-controls="dep-accept-floor-panel" data-acc-filter="${q}">${O} ${G}</button>`}).join("")}
        </div>
      </div>

          <div class="pacom-table-card" role="tabpanel" id="dep-accept-floor-panel" aria-labelledby="dep-accept-tab-${Le}">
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
                  ${ue.length===0?`<tr><td colspan="7"><div class="pacom-empty-state" style="padding:32px 16px;">${$&&Le!=="all"?"<strong>已读范围内暂无匹配楼层</strong><span>切换至全部楼层可查看尚未核实的记录。</span>":"<strong>当前筛选无楼层</strong><span>可切换至全部楼层，或在项目配置中创建楼宇和楼层。</span>"}</div></td></tr>`:ue.map(q=>{const O=e.buildingDevicesByFloor.get(q.id)??[],P=t.zones.filter(M=>M.floorId===q.id),G=d.get(q.id),ye=O.some(M=>M.connectivity!=="online"&&!sn(M)),Me=ye?"device_list":"device_network",ne=Q.get(q.id),W=ne.curDelivery,ee=e.buildingDeliveries.find(M=>M.floorId===q.id&&M.status!=="draft"),Ve=ne.label,$e=ne.cls,Z=a.deferredFloors&&!W;return`
                              <tr style="${G.deferred?"opacity:0.65;":""}">
                                <td>
                                  <div class="dep-matrix-floor-head">
                                    <strong>${n(l(q.id))}</strong>
                                    <span class="pacom-row-sub">${q.areaSqm?`${q.areaSqm} m²`:"待补面积"}</span>
                                  </div>
                                  ${ne.currentVersionTag?`<div class="pacom-row-sub dep-nowrap">${n(ne.currentVersionTag)}</div>`:ee?`<div class="pacom-row-sub dep-nowrap">历史 ${n(ee.versionTag)}</div>`:""}
                                </td>
                                <td>
                                  <button type="button" class="dep-matrix-btn" data-matrix-nav="project_config" data-matrix-floor="${n(q.id)}">
                                    <span class="pacom-dot ${G.planAlert?"pacom-dot--warning":G.hasPlan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                    <span>${G.planAlert?"换图待核对":G.hasPlan?`已传图 ｜ ${P.length} 区`:"待传底图"}</span>
                                  </button>
                                </td>
                                <td>
                                  ${G.deviceLoadState!=="loaded"?`<span class="pacom-row-sub" style="color:var(--pacom-status-critical);">${G.deviceLoadState==="forbidden"?"无权查看":"读取失败"}</span>`:`<button type="button" class="dep-matrix-btn" data-matrix-nav="device_marking" data-matrix-floor="${n(q.id)}">
                                        <span class="pacom-dot ${O.length>0&&G.placedCount===O.length&&!G.planAlert?"pacom-dot--online":O.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${O.length>0?`${G.placedCount}/${O.length}`:o?"登记设备":"暂无设备"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  ${G.deviceLoadState!=="loaded"?'<span class="pacom-row-sub">—</span>':`<button type="button" class="dep-matrix-btn" ${O.length?"":"disabled"} data-matrix-nav="${Me}" data-matrix-floor="${n(q.id)}" ${ye?'data-matrix-offline="1"':""}>
                                        <span class="pacom-dot ${O.length>0&&G.onlineCount===O.length?"pacom-dot--online":O.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${O.length>0?`${G.onlineCount}/${O.length}`:"—"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  ${G.deviceLoadState!=="loaded"?'<span class="pacom-row-sub">—</span>':`<button type="button" class="dep-matrix-btn" ${O.length?"":"disabled"} data-matrix-nav="device_list" data-matrix-floor="${n(q.id)}">
                                        <span class="pacom-dot ${O.length>0&&G.boundVerifiedCount===O.length?"pacom-dot--online":O.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${O.length>0?`${G.boundVerifiedCount}/${O.length}`:"—"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  <span class="pacom-badge ${$e}" title="${n(G.blockers.join("；"))}">${Ve}</span>
                                </td>
                                <td>
                                  <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                    ${Z?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-toggle-defer-floor="${n(q.id)}" data-defer-next="${G.deferred?"0":"1"}" ${o?"":'disabled title="当前角色为只读权限"'}>${G.deferred?"恢复纳入":"暂缓本期"}</button>`:""}
                                    ${!G.deferred&&O.length>0?`
                                        <button type="button" class="pacom-btn pacom-btn--sm" data-floor-ftt="${n(q.id)}" ${!o||!e.canDiagnose||G.blockers.some(M=>!M.includes("FTT"))?`disabled title="${n(G.blockers.filter(M=>!M.includes("FTT")).join("、")||"当前无法执行自检")}"`:""}>自检</button>
                                        ${W?.status==="delivered"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${n(W.batch.id)}">查看交付</button>`:W?.status==="frozen"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${n(W.batch.id)}">${an(e,W.batch).canSignOff&&a.signOffDelivery?"去签收":"查看快照"}</button>`:`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-freeze-floor="${n(q.id)}" ${o?"":'disabled title="当前角色为只读权限"'}>${G.readyForFormalFreeze?"冻结":"留档"}</button>`}`:""}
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
          ${kn("冻结、留档与签收说明","存在待补项时仅可保存「阶段留档」；本期楼层完成底图、点位、绑定、连通、同步及逐台自检后可生成「已冻结」正式基线；正式基线可查看逐设备不可变快照并由接收方执行「签收交付（已交付）」。")}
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
              ${i.length===0?'<tr><td colspan="6"><div class="pacom-empty-state" style="padding:28px 16px;"><strong>当前范围暂无交付冻结或阶段留档记录</strong><span>完成设备核验与全层自检后，可从配置进度冻结当前楼层。</span></div></td></tr>':i.map(q=>{const O=l(q.floorId),P=an(e,q),G=e.deliverySnapshotMetaMap[q.id];return`
                          <tr style="${P.superseded?"opacity:0.72;":""}">
                            <td>
                              <div style="font-weight:450;">${n(q.versionTag)}</div>

                            </td>
                            <td>${n(O)}</td>
                            <td><strong>${q.verifiedCount}</strong> / ${q.deviceCount} 台</td>
                            <td>
                              <div>${n(q.frozenBy)}${P.isRejected&&G?.rejectedBy?` → ${n(G.rejectedBy)}退回`:""}</div>
                              <div class="pacom-row-sub">${n(q.note??"—")}</div>
                            </td>
                            <td><span class="pacom-badge ${P.badgeCls}">${P.badgeLabel}</span><div class="pacom-row-sub">${P.actionLabel} · ${n(P.validityLabel)}</div>${q.status==="frozen"&&(P.missingEvidence||P.superseded)?"<strong>历史冻结 · 当前不可签收</strong>":""}</td>
                            <td>
                              <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                ${P.canSignOff&&a.signOffDelivery?`<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" data-open-snapshot="${n(q.id)}">去签收</button>`:`<button type="button" class="pacom-btn pacom-btn--sm" data-open-snapshot="${n(q.id)}">${q.status==="delivered"?"查看交付":"查看快照"}</button>`}
                              </div>
                            </td>
                          </tr>`}).join("")}
            </tbody>
          </table>
        </div>
      </div>
    </section>`}
  `}function tl(e,t){if(!(t instanceof HTMLElement)||!e.contains(t))return;const a=[...t.attributes].find(s=>s.name==="name"||s.name.startsWith("data-"))??[...t.attributes].find(s=>["id","aria-label","type"].includes(s.name));if(!a)return;const o=`${t.localName}[${CSS.escape(a.name)}="${CSS.escape(a.value)}"]`;return{selector:o,index:[...e.querySelectorAll(o)].indexOf(t)}}function Ps(e,t){const a=t&&e.querySelectorAll(t.selector)[t.index];return!a||a.matches(":disabled")||!a.getClientRects().length?!1:(a.focus({preventScroll:!0}),a===document.activeElement)}function ed(e){const t=new Map,a=()=>[...e.querySelectorAll("dialog[data-modal-scrim], dialog[data-lightbox-scrim]")],o=s=>s?.getAttribute("aria-label")??"";return function(){const l=a().filter(y=>y.open),i=l.at(-1),d=document.activeElement,g=tl(i??e,d),m=d?.closest('[role="tab"]')?.closest('[role="tablist"]')?.getAttribute("aria-label"),c=d?.closest("[popover]")?.id,v=c?e.querySelector(`[popovertarget="${CSS.escape(c)}"]`):d?.closest('[role="menu"]')?.closest(".dep-l2-more-wrap")?.querySelector("[data-toggle-l2-more]"),$=tl(e,v??null);return function(){if(!e.isConnected)return;const x=a(),I=x.at(-1),f=i&&!x.some(S=>o(S)===o(i)),p=f?t.get(o(i)):void 0;for(const S of l)x.some(L=>o(L)===o(S))||t.delete(o(S));I&&!l.some(S=>o(S)===o(I))&&t.set(o(I),$??g);for(const S of x)l.some(L=>o(L)===o(S))&&S.setAttribute("data-redrawn",""),S.showModal();if(I){if(f&&Ps(I,p)||o(I)===o(i)&&Ps(I,g))return;(I.querySelector('[autofocus], input:not(:disabled):not([type="hidden"]):not([type="file"]):not([type="checkbox"]):not([type="radio"]), select:not(:disabled), textarea:not(:disabled)')??I.querySelector("button:not(:disabled)"))?.focus({preventScroll:!0})}else f?Ps(e,p)||(e.querySelector("[data-open-new-proj]:not(:disabled)")??e.querySelector("[data-project-config-heading]")??e.querySelector('.pacom-unified-item[aria-current="true"]'))?.focus({preventScroll:!0}):m&&e.querySelector(`[role="tablist"][aria-label="${CSS.escape(m)}"]`)?.querySelector('[role="tab"][aria-selected="true"]')?.focus({preventScroll:!0})}}}function td(e,t){const a=[...t.querySelectorAll("dialog:modal")].at(-1);if(!a||e.key!=="Tab")return;const o=[...a.querySelectorAll("button, input, select, textarea, a[href], summary, [tabindex]")].filter(i=>i.tabIndex>=0&&!i.matches(":disabled")&&i.getClientRects().length&&getComputedStyle(i).visibility==="visible"),s=o[0],l=o.at(-1);(!a.contains(document.activeElement)||document.activeElement===(e.shiftKey?s:l))&&(e.preventDefault(),(e.shiftKey?l:s)?.focus())}function Zn(e,t){return e==="roof"?{kind:e,level:Xt.roofLevel,name:"RF"}:e==="below"?{kind:e,level:-t,name:`B${t}`}:{kind:e,level:t,name:`${t}F`}}function al(e){if(e==="RF")return Zn("roof",Xt.roofLevel);const t=/^(\d+)F$/.exec(e),a=/^B(\d+)$/.exec(e),o=t??a;if(!o)return null;const s=Number(o[1]),l=t?"above":"below";return!Number.isSafeInteger(s)||s<1||s>Xt[l]?null:Zn(l,s)}function ms(e){if(e.floorMode!=="whole"&&e.floorMode!=="selected")return{ok:!1,field:"floorMode",error:"请选择整栋或指定楼层。"};const t=[];if(e.floorMode==="whole"){const a=e.above.trim(),o=e.below.trim();if(!/^\d+$/.test(a)||Number(a)>Xt.above)return{ok:!1,field:"above",error:`地上层数请填写 0–${Xt.above} 的整数；仅管理地下楼层时填 0。`};if(o&&(!/^\d+$/.test(o)||Number(o)>Xt.below))return{ok:!1,field:"below",error:`地下层数请填写 0–${Xt.below} 的整数，未填写表示无地下楼层。`};for(let s=1;s<=Number(a);s+=1)t.push(Zn("above",s));for(let s=1;s<=Number(o);s+=1)t.push(Zn("below",s));if(e.hasRoof&&t.push(Zn("roof",Xt.roofLevel)),!t.length)return{ok:!1,field:"above",error:"请至少设置一个地上、地下或屋顶楼层。"}}else{const a=e.selectedFloors.normalize("NFKC").trim().toUpperCase();if(!a)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"};if(a.length>4096)return{ok:!1,field:"selectedFloors",error:"楼层输入过长，请缩短后重试。"};const s=a.replace(/\s*[-~～—–至]\s*/g,"-").split(/[\s,，、;；]+/).filter(Boolean);if(s.length>Xt.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${Xt.total} 个楼层。`};const l=new Set;for(const i of s){const d=i.split("-"),g=al(d[0]??""),m=d.length===2?al(d[1]??""):null;if(!g||d.length>2||d.length===2&&(!m||g.kind!==m.kind||g.kind==="roof"))return{ok:!1,field:"selectedFloors",error:`“${i}”不是有效楼层。支持 1F–${Xt.above}F、B1–B${Xt.below}、RF；范围请使用同类楼层，如 7F-9F。`};const c=[];if(m){const v=Math.min(Math.abs(g.level),Math.abs(m.level)),$=Math.max(Math.abs(g.level),Math.abs(m.level));for(let y=v;y<=$;y+=1)c.push(Zn(g.kind,y))}else c.push(g);for(const v of c){if(l.has(v.name))return{ok:!1,field:"selectedFloors",error:`楼层 ${v.name} 重复，请删除重复项或重叠范围。`};l.add(v.name),t.push(v)}if(t.length>Xt.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${Xt.total} 个楼层。`}}if(!t.length)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"}}return t.sort((a,o)=>a.level-o.level),{ok:!0,floors:t,aboveFloors:Math.max(0,...t.filter(a=>a.kind==="above").map(a=>a.level)),belowFloors:Math.max(0,...t.filter(a=>a.kind==="below").map(a=>-a.level)),hasRoof:t.some(a=>a.kind==="roof")}}function Ka(e){return e?`<div class="dep-modal-error" role="alert">${n(e)}</div>`:""}function nl(e,t){const a=e==="proj"?"项目":"楼宇";return`<section class="dep-object-danger" aria-label="危险操作">
    <div><strong class="dep-field-label">危险操作</strong><p id="dep-delete-reason-${e}" class="pacom-row-sub" data-delete-reason role="status" tabindex="-1"></p></div>
    <div><button type="button" class="pacom-btn" data-retry-object-inventory hidden>重新核查</button>
    <button type="button" class="pacom-btn pacom-btn--danger" data-delete-${e}="${n(t)}" aria-describedby="dep-delete-reason-${e}" disabled>删除${a}</button></div>
  </section>`}function cr(e){if(!e.floorMode)return'<span class="pacom-row-sub">选择管理范围后，预览将创建的楼层。</span>';const t=ms(e);return t.ok?`<span class="dep-field-label">将创建 ${t.floors.length} 个楼层</span>
    <div class="pacom-row-sub" style="overflow-wrap:anywhere; max-height:112px; overflow-y:auto;">${n(t.floors.map(a=>a.name).join("、"))}</div>`:`<span class="pacom-row-sub">${n(t.error)}</span>`}const ol=new WeakSet;function ad(e){if(!e.matches("[data-create-bld]")||ol.has(e))return;ol.add(e);const t=s=>e.querySelector(`[name="${s}"]`)?.value??"",a=()=>{const s=e.querySelector('[name="bFloorMode"]:checked')?.value,l=s==="whole"||s==="selected"?s:"",i=e.dataset.floorPlanReadonly==="true",d={floorMode:l,above:t("bAbove"),below:t("bBelow"),hasRoof:e.querySelector('[name="bRoof"]')?.checked??!1,selectedFloors:t("bSelectedFloors")};e.querySelectorAll("[data-project-floor-panel]").forEach(v=>{const $=v.dataset.projectFloorPanel===l;v.hidden=!$,v.querySelectorAll("input").forEach(y=>{y.disabled=i||!$,y.required=$&&(y.name==="bAbove"||y.name==="bSelectedFloors"),y.removeAttribute("aria-invalid")})});const g=ms(d);if(!g.ok&&l){const v={floorMode:"bFloorMode",above:"bAbove",below:"bBelow",selectedFloors:"bSelectedFloors"}[g.field];e.querySelector(`[name="${v}"]`)?.setAttribute("aria-invalid","true")}const m=e.querySelector("[data-project-floor-preview]"),c=cr(d);m&&m.innerHTML!==c&&(m.innerHTML=c)},o=s=>{s.target instanceof HTMLInputElement&&s.target.matches("[data-project-floor-input]")&&a()};e.addEventListener("input",o),e.addEventListener("change",o),a()}function nd(e){const{tree:t,canEdit:a,caps:o}=e,s=[];let l="";const i=t.projects.find(m=>m.id===e.activeProjectId)??t.projects[0]??null,d=t.buildings.find(m=>m.id===e.activeBuildingId)??(i?t.buildings.find(m=>m.projectId===i.id):null)??null;if(e.showNewProjectModal&&e.registration&&s.push(Xi(e.registration,e.organizationName??e.session.orgName??"")),e.showEditProjectModal&&e.registration&&i&&s.push(Xi(e.registration,e.organizationName??e.session.orgName??"",{project:i,profileOnly:!e.session.scope.canEditDeployment&&e.session.scope.projectProfileWriteIds?.includes(i.id),deleteSection:e.session.scope.canEditDeployment?nl("proj",i.id):"",error:e.modalError})),e.showNewBuildingModal&&i){const m=e.bldFormDraft,c={floorMode:m?.floorMode??"",above:m?.above??"",below:m?.below??"",hasRoof:m?.hasRoof??!1,selectedFloors:m?.selectedFloors??""},v=a&&o.createBuilding,$=v?"":"disabled",y=v&&c.floorMode==="whole"?"":"disabled",x=v&&c.floorMode==="selected"?"":"disabled";s.push(`
      <dialog class="dep-modal-scrim reg-dialog" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="创建楼宇">
        <form class="dep-modal-card dep-object-form reg-form dep-building-form" data-create-bld="${n(i.id)}" data-floor-plan-readonly="${!v}">
          <div class="dep-modal-head">
            <div><h3 class="dep-modal-title">创建楼宇</h3><p class="reg-org">所属项目　${n(i.name)}</p></div>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${_e("x",16)}</button>
          </div>
          <div class="dep-modal-body"><div class="reg-fields">
            <div class="dep-modal-error" data-object-error role="alert">${n(e.modalError)}</div>
            <div>
              <label class="dep-field"><span class="dep-field-label">楼宇名称</span><input class="pacom-input" name="bName" value="${n(m?.name??"")}" required ${$} /></label>
            </div>
            <fieldset style="border:0; margin:0; padding:0; min-width:0;">
              <legend class="dep-field-label" style="padding:0; margin-bottom:10px;">管理范围</legend>
              <div style="display:flex; align-items:center; gap:24px; flex-wrap:wrap; font-size:14px;">
                <label style="display:inline-flex; align-items:center; gap:8px; cursor:pointer;"><input type="radio" name="bFloorMode" value="whole" data-project-floor-input="1" ${c.floorMode==="whole"?"checked":""} required ${$} />整栋</label>
                <label style="display:inline-flex; align-items:center; gap:8px; cursor:pointer;"><input type="radio" name="bFloorMode" value="selected" data-project-floor-input="1" ${c.floorMode==="selected"?"checked":""} required ${$} />指定楼层</label>
              </div>
            </fieldset>
            <div data-project-floor-panel="whole" ${c.floorMode==="whole"?"":"hidden"}>
              <div class="dep-param-grid">
                <label class="dep-field"><span class="dep-field-label">地上层数</span><input class="pacom-input" name="bAbove" type="number" min="0" max="${Xt.above}" step="1" placeholder="填写实际层数" value="${n(c.above)}" data-project-floor-input="1" aria-describedby="new-building-floor-preview" ${c.floorMode==="whole"?"required":""} ${y} /></label>
                <label class="dep-field"><span class="dep-field-label">地下层数</span><input class="pacom-input" name="bBelow" type="number" min="0" max="${Xt.below}" step="1" placeholder="留空表示无地下楼层" value="${n(c.below)}" data-project-floor-input="1" aria-describedby="new-building-floor-preview" ${y} /></label>
              </div>
              <label style="display:inline-flex; align-items:center; gap:8px; margin-top:12px; font-size:14px; cursor:pointer;"><input type="checkbox" name="bRoof" data-project-floor-input="1" ${c.hasRoof?"checked":""} ${y} />包含屋顶层（RF）</label>
            </div>
            <div data-project-floor-panel="selected" ${c.floorMode==="selected"?"":"hidden"}>
              <label class="dep-field"><span class="dep-field-label">管理楼层</span><input class="pacom-input" name="bSelectedFloors" value="${n(c.selectedFloors)}" placeholder="如：7F、9F 或 B1、7F-9F、RF" maxlength="4096" data-project-floor-input="1" aria-describedby="new-building-floor-format new-building-floor-preview" ${c.floorMode==="selected"?"required":""} ${x} /></label>
              <span id="new-building-floor-format" class="pacom-row-sub">多个楼层用顿号或逗号分隔，连续楼层可写为 7F-9F。只管理半层时，建档后在楼层图上圈定边界。</span>
            </div>
            <div id="new-building-floor-preview" data-project-floor-preview="1" role="status" aria-live="polite" aria-atomic="true" style="display:grid; gap:4px;">${cr(c)}</div>
<label class="dep-field"><span class="dep-field-label">总建筑面积（m²）</span><input class="pacom-input" name="bArea" type="number" min="0.1" step="0.1" placeholder="填写实际建筑面积" value="${n(m?.area??"")}" ${$} /></label>
            <label class="dep-field"><span class="dep-field-label">地上标准层面积（m²）</span><input class="pacom-input" name="bStdFloorArea" type="number" min="0.1" step="0.1" placeholder="仅预填本次创建的地上楼层" value="${n(m?.stdFloorArea??"")}" ${$} /></label>
            ${Xs("building","newBldImg",m?.imageUrl,void 0,v,!!m?.imageUrl)}
          </div></div>
          <div class="dep-modal-foot">
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn reg-primary" data-project-floor-submit="1" disabled>创建楼宇</button>
            </div>
          </div>
        </form>
      </dialog>`)}const g=e.editingBuildingId?t.buildings.find(m=>m.id===e.editingBuildingId)??null:null;if(g){const m=e.bldFormDraft,c=e.sortedBuildingFloors(g.id),v=g.managedFloorMode==="selected",$=e.hasFullSpatialInventory&&g.managedFloorMode==="whole"?hs(g,c):[];s.push(`
      <dialog class="dep-modal-scrim reg-dialog" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="编辑楼宇">
        <form class="dep-modal-card dep-object-form reg-form dep-building-form" data-save-building="${n(g.id)}">
          <div class="dep-modal-head">
            <div><h3 class="dep-modal-title">编辑楼宇</h3><p class="reg-org">所属项目　${n(t.projects.find(y=>y.id===g.projectId)?.name??"")}</p></div>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${_e("x",16)}</button>
          </div>
          <div class="dep-modal-body"><div class="reg-fields">
            <div class="dep-modal-error" data-object-error role="alert">${n(e.modalError)}</div>
            <div>
              <label class="dep-field"><span class="dep-field-label">楼宇名称</span><input class="pacom-input" name="bName" value="${n(m?.name??g.name)}" required ${a?"":"disabled"} /></label>
            </div>
            <div><span class="reg-label">管理范围</span><span class="pacom-row-sub">${v?"指定楼层":g.managedFloorMode==="whole"?"整栋":"管理范围待确认"} · ${v?n(c.map(y=>y.name).join("、")||"尚无已建楼层"):`地上 ${g.aboveFloors} 层 · 地下 ${g.belowFloors} 层${g.hasRoof?" · 含 RF":""}`}</span></div>
            <div class="dep-param-grid">
              ${v?"":`
                <label class="dep-field"><span class="dep-field-label">规划地上层数</span><input class="pacom-input" name="bAbove" type="number" min="0" max="${Xt.above}" value="${n(m?.above??g.aboveFloors)}" ${a?"":"disabled"} /></label>
                <label class="dep-field"><span class="dep-field-label">规划地下层数</span><input class="pacom-input" name="bBelow" type="number" min="0" max="${Xt.below}" value="${n(m?.below??g.belowFloors)}" ${a?"":"disabled"} /></label>
              `}
            </div>
            <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap;">
              ${v?'<span class="pacom-row-sub">指定楼层由本栋楼层清单维护。</span>':`<label style="display:inline-flex; align-items:center; gap:8px; font-size:14px; cursor:pointer;"><input type="checkbox" name="bRoof" ${m?.hasRoof??g.hasRoof?"checked":""} ${a?"":"disabled"} />含屋面层 (RF)</label>`}
              ${$.length>0?`<span class="pacom-row-sub">已建 ${c.length} 个楼层，待补齐 ${$.length} 层。</span>`:`<span class="pacom-row-sub">${e.hasFullSpatialInventory?"已建":"可见"} ${c.length} 个楼层</span>`}
            </div>
            <p class="reg-error" data-plan-impact role="status" hidden></p>
            <label class="dep-field"><span class="dep-field-label">总建筑面积（m²）</span><input class="pacom-input" name="bArea" type="number" min="0" step="any" value="${n(m?.area??g.areaSqm??"")}" ${a?"":"disabled"} /></label>
            ${Xs("building","bldImgUpload",m?.imageUrl??g.imageUrl,void 0,a&&o.spatial,!!m?.imageUrl&&m.imageUrl!==g.imageUrl)}
            ${nl("building",g.id)}
          </div></div>
          <div class="dep-modal-foot">
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn reg-primary" disabled>保存更改</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(e.showNewFloorModal&&d){const m=e.floorFormDraft;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新增楼层">
        <form class="dep-modal-card dep-modal-card--sm" data-create-floor="${n(d.id)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新增楼层（${n(d.name)}）</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${_e("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Ka(e.modalError)}
            <div class="dep-param-grid">
              <label class="dep-field"><span class="dep-field-label">楼层名称</span><input class="pacom-input" name="fName" placeholder="如：23F / B1 / RF" value="${n(m?.name??"")}" required /></label>
              <label class="dep-field"><span class="dep-field-label">建筑面积 (m²)</span><input class="pacom-input" name="fArea" type="number" step="0.1" placeholder="选填" value="${n(m?.area??"")}" /></label>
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
      </dialog>`)}if(e.showBatchModal&&d){const m=e.sortedBuildingFloors(d.id),{counts:c,duplicates:v,missing:$,ready:y}=Tl(e.pendingBatchUploads,m),x=c.size,I=v.size>0,f=Array.from(c.keys()).filter(p=>!!m.find(S=>S.id===p)?.plan).length;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="批量导入平面底图">
        <div class="dep-modal-card dep-modal-card--wide">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">批量导入楼层图</h3><span class="pacom-row-sub">${n(e.tree.projects.find(p=>p.id===d.projectId)?.name??"")} / ${n(d.name)}</span>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${_e("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Ka(e.modalError)}
            <div class="dep-upload-drop" data-batch-dropzone="${n(d.id)}" style="padding:22px; flex-direction:column; align-items:center; text-align:center; gap:8px; ${e.batchDropActive?"border-color:var(--pacom-accent-solid); background:var(--pacom-accent-soft);":""}">
              <strong style="font-size:14px; font-weight:450;">拖拽多张平面图到此区域，或点击选择文件</strong>
              <span class="pacom-row-sub">自动识别 01F、02F平面、首层、屋面、RF、地下室B1 等中英文文件名，支持手动调整目标楼层</span>
              <label class="pacom-btn" style="cursor:${!a||!o.spatial?"not-allowed":"pointer"}; margin-top:4px; opacity:${!a||!o.spatial?"0.45":"1"};">
                <span>选择多张图片</span>
                <input type="file" name="batchFloorPlans" accept="image/*" multiple data-batch-upload-floors="${n(d.id)}" class="dep-file-input" aria-label="选择多张楼层图" ${e.batchBusy||!a||!o.spatial?"disabled":""} />
              </label>
            </div>
            ${I?`<div class="pacom-banner pacom-banner--critical" style="padding:10px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">检测到 ${v.size} 个目标楼层被多张文件重复匹配</span>
                       <span class="pacom-banner-sub">每个楼层仅允许导入 1 张底图，请移除重复项或指定其他楼层后再导入。</span>
                     </div>
                   </div>`:f>0?`<div class="pacom-banner" style="padding:10px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">其中 ${f} 个目标楼层已有底图，导入后将升级底图版本</span>
                         <span class="pacom-banner-sub">已关联设备的楼层将保留硬件绑定并标记「换图待核对」。</span>
                       </div>
                     </div>`:""}
            ${e.pendingBatchUploads.length>0?`<div style="display:flex; flex-direction:column; gap:8px;">
                    <div class="pacom-row-sub" role="status">已匹配 ${x} 层 · 待选 ${$} 张 · 重复 ${v.size} 层</div>
                    <div style="display:grid; grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:8px;">
                      ${e.pendingBatchUploads.map(p=>{const S=!!(p.matchedFloorId&&v.has(p.matchedFloorId)),L=p.matchedFloorId?!!m.find(_=>_.id===p.matchedFloorId)?.plan:!1;return`
                          <div class="pacom-receipt-item" style="padding:8px 10px; gap:8px; ${S?"box-shadow:inset 0 0 0 1px var(--pacom-status-critical);":""}">
                            <div style="min-width:0; flex:1;">
                              <div style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:14px;" title="${n(p.file.name)}">${n(p.file.name)}</div>
                              ${S?'<span class="pacom-row-sub" style="color:var(--pacom-status-critical);">目标层重复，请改选或移除</span>':L?'<span class="pacom-row-sub">将覆盖已有底图</span>':p.matchedFloorId?"新底图":"待选目标楼层"}
                            </div>
                            <select class="pacom-select" name="overrideFloor_${n(p.id)}" style="width:104px; flex:none;" ${e.batchBusy?"disabled":""} data-batch-override-floor="${n(p.id)}" aria-label="指定目标楼层">
                              <option value="">未分配</option>
                              ${m.map(_=>`<option value="${n(_.id)}" ${p.matchedFloorId===_.id?"selected":""}>${n(_.name)}</option>`).join("")}
                            </select>
                            <button type="button" class="pacom-btn pacom-btn--ghost" data-remove-batch-file="${n(p.id)}" ${e.batchBusy?"disabled":""}>移除</button>
                            ${p.error?`<span role="alert">${n(p.error)}</span>`:""}
                          </div>`}).join("")}
                    </div>
                  </div>`:""}
          </div>
          <div class="dep-modal-foot">
            <span aria-live="polite">${e.batchBusy?"正在导入…":e.batchCompleted.map(n).join("、")}</span><button type="button" class="pacom-btn pacom-btn--ghost" data-cancel-batch-upload="1" ${e.batchBusy||e.pendingBatchUploads.length===0?"disabled":""}>清空已选</button>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="button" class="pacom-btn pacom-btn--primary" data-confirm-batch-upload="1" ${!y||e.batchBusy||!a||!o.spatial?"disabled":""}>确认导入（${x} 层）</button>
            </div>
          </div>
        </div>
      </dialog>`)}if(e.copyZoneSourceFloorId&&d){const m=t.floors.find(v=>v.id===e.copyZoneSourceFloorId),c=e.sortedBuildingFloors(d.id).filter(v=>v.id!==e.copyZoneSourceFloorId);m&&c.length>0&&s.push(`
        <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="复用功能区至其他楼层">
          <div class="dep-modal-card">
            <div class="dep-modal-head">
              <h3 class="dep-modal-title">复用 ${n(m.name)} 功能区至其他楼层</h3>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${_e("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${Ka(e.modalError)}
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                <span class="pacom-row-sub">复用名称和类型，目标层需单独绘制轮廓。已选 ${e.copyTargetFloorIds.size} 层。</span>
                <div style="display:flex; gap:6px;">
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="empty">空白地上层</button>
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="above">全部地上层</button>
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="clear">清空</button>
                </div>
              </div>
              <div style="display:flex; flex-wrap:wrap; gap:8px;">
                ${c.map(v=>{const $=e.copyTargetFloorIds.has(v.id),y=t.zones.filter(x=>x.floorId===v.id).length;return`
                      <label class="pacom-btn pacom-btn--sm" style="cursor:pointer; ${$?"box-shadow:0 0 0 1.5px var(--pacom-accent-solid);":""}">
                        <input type="checkbox" name="copyFloor_${n(v.id)}" data-copy-target-floor="${n(v.id)}" ${$?"checked":""} style="margin:0;" />
                        <span>${n(v.name)}${y>0?` (${y}区)`:""}</span>
                      </label>`}).join("")}
              </div>
            </div>
            <div class="dep-modal-foot">
              <span></span>
              <div style="display:flex; gap:8px;">
                <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
                <button type="button" class="pacom-btn pacom-btn--primary" data-confirm-copy-zones="${n(m.id)}" ${e.copyTargetFloorIds.size===0||!a||!o.spatial?"disabled":""}>确认复制（${e.copyTargetFloorIds.size} 层）</button>
              </div>
            </div>
          </div>
        </dialog>`)}if(e.showNewDevModal){const m=t.zones.filter(c=>c.floorId===e.activeFloorId);s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新增设备">
        <form class="dep-modal-card" data-create-dev="1">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新增设备</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${_e("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Ka(e.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">设备名称</span>
              <input class="pacom-input" name="devName" placeholder="如：703 会议室三控面板" required />
            </label>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">设备类型</span>
                <select class="pacom-select" name="devPreset">${ti.map(c=>`<option value="${c.key}">${c.label}</option>`).join("")}</select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">所属功能区</span>
                <select class="pacom-select" name="devZone">
                  <option value="">暂不分配</option>
                  ${m.map(c=>`<option value="${n(c.id)}">${n(c.name)}</option>`).join("")}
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
      </dialog>`)}if(e.groupModal){const m=e.groupModal.mode==="edit"&&e.groupModal.groupId?e.groups.find(S=>S.id===e.groupModal.groupId)??null:null,c=e.groupModal.track,v=ni[c],$=v.includes(e.groupModal.draftType)?e.groupModal.draftType:v[0],y=new Set(e.groupModal.draftMemberIds),x=c==="mesh_auto"?e.floorDevices.filter(S=>S.category==="gateway"):[],I=new Set(x.map(S=>S.id));c==="mesh_auto"&&I.forEach(S=>y.add(S));const f=c==="mesh_auto"?e.floorDevices.filter(S=>sn(S)&&S.category!=="gateway"):e.floorDevices,p=c==="mesh_auto"&&$.includes("灯")&&!f.some(S=>S.category==="lighting"&&y.has(S.id));s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${m?"编辑设备分组":"新建设备分组"}">
        <form class="dep-modal-card" data-save-group="${n(m?.id??"")}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${m?"编辑设备分组":"新建设备分组"}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${_e("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Ka(e.modalError)}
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
                  ${v.map(S=>`<option value="${S}" ${$===S?"selected":""}>${S}</option>`).join("")}
                </select>
              </label>
            </div>
            ${c==="mesh_auto"?`<div class="pacom-receipt-item" style="padding:8px 12px;">
                     <span style="font-size:13px;">
                       <strong>基础设施网关</strong>
                       <span class="pacom-row-sub"> ｜ ${x.length>0?n(x.map(S=>S.name).join("、")):"本层暂未登记边缘网关"}</span>
                     </span>
                     <span class="pacom-badge pacom-badge--accent">自动同步</span>
                     ${x.map(S=>`<input type="hidden" name="gMemberIds" value="${n(S.id)}" />`).join("")}
                   </div>`:""}
            ${p?`<div class="pacom-banner" style="padding:9px 12px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title" style="font-size:13px;">当前未勾选照明执行设备（驱动器 / 开关面板）</span>
                       <span class="pacom-banner-sub">灯光联动组至少需勾选 1 台照明执行端才可创建；可点击下方「一键勾选本层照明与传感」。</span>
                     </div>
                   </div>`:""}
            <div class="dep-field">
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                <span class="dep-field-label">
                  <span>选择末端成员（可选 ${f.length} 台）</span>
                  ${kn("分组成员规则","端侧蓝牙 Mesh 自治组会自动将边缘网关纳入同步基础设施，此处只需勾选末端传感与执行设备；云端业务分组可自由混选本层所有设备。")}
                </span>
                ${c==="mesh_auto"&&f.some(S=>S.category==="lighting"||S.category==="sensor")?'<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-group-select-ls="1">一键勾选本层照明与传感</button>':""}
              </div>
              <div class="dep-check-list">
                ${f.length===0?'<div class="pacom-row-sub" style="padding:12px; text-align:center;">本层暂无可选末端设备，请先在「设备标记」或「设备列表」中新增设备。</div>':f.map(S=>{const L=y.has(S.id);return`
                            <label class="dep-check-item">
                              <span style="display:inline-flex; align-items:center; gap:8px; min-width:0;">
                                <input type="checkbox" name="gMemberIds" data-group-draft-member="1" value="${n(S.id)}" ${L?"checked":""} />
                                <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${n(S.name)}</span>
                              </span>
                              <span class="pacom-badge pacom-badge--neutral">${wo[S.category]}</span>
                            </label>`}).join("")}
              </div>
            </div>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!a||!o.deviceGroups?"disabled":""}>${m?"保存分组":"创建分组"}</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(e.connModal){const m=e.connModal.mode==="edit"&&e.connModal.connectionId?e.connections.find(p=>p.id===e.connModal.connectionId)??null:null,c=e.connFormDraft,v=m?.projectId??c?.projectId??"",$=t.buildings.filter(p=>p.projectId===v),y=c?.buildingId??m?.buildingId??"",x=y?e.sortedBuildingFloors(y):[],I=c?.floorId??m?.floorId??"",f=c?.protocol??m?.protocol??"bacnet_ip";s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${m?"编辑接入通道":"新增接入通道"}">
        <form class="dep-modal-card" data-save-conn="${n(m?.id??"")}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${m?"编辑接入通道":"新增子系统接入通道"}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${_e("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Ka(e.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">所属项目</span>
              ${m||e.viewScope.level!=="all-projects"?`<strong>${n(t.projects.find(p=>p.id===v)?.name??"")}</strong>`:`<select class="pacom-select" name="cProject" data-conn-project required><option value="">选择项目</option>${t.projects.map(p=>`<option value="${n(p.id)}" ${p.id===v?"selected":""}>${n(p.name)}</option>`).join("")}</select>`}
            </label>
            <label class="dep-field">
              <span class="dep-field-label">通道名称</span>
              <input class="pacom-input" name="cName" placeholder="如：E栋 8F 中央空调网关" value="${n(c?.name??m?.name??"")}" required />
            </label>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">服务楼宇</span>
                <select class="pacom-select" name="cBuilding" data-conn-bld-select="1">
                  <option value="">全项目通用</option>
                  ${$.map(p=>`<option value="${n(p.id)}" ${y===p.id?"selected":""}>${n(p.name)}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">服务楼层</span>
                <select class="pacom-select" name="cFloor" ${y?"":"disabled"}>
                  <option value="">${y?"整栋 / 不限楼层":"全项目不限楼层"}</option>
                  ${x.map(p=>`<option value="${n(p.id)}" ${I===p.id?"selected":""}>${n(p.name)}</option>`).join("")}
                </select>
              </label>
            </div>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">协议类型</span>
                <select class="pacom-select" name="cProto">
                  ${[["bacnet_ip","空调 / BACnet IP"],["modbus_tcp","电表 / Modbus TCP"],["modbus_rtu","RS485 / Modbus RTU"],["dali","照明 / DALI-2"],["mqtt","空气质量 / MQTT"],["knx","楼宇总线 / KNX"]].map(([p,S])=>`<option value="${p}" ${f===p?"selected":""}>${S}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">网关端点</span>
                <input class="pacom-input" name="cEndpoint" placeholder="如：10.7.8.20:47808" value="${n(c?.endpoint??m?.endpoint??"")}" required />
              </label>
            </div>
            <span class="pacom-row-sub">提交时将自动检测同项目局域网端点冲突并按已绑定同协议设备统计采集点位。</span>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!a||!o.manageConnections?"disabled":""}>${m?"保存通道":"校验并接入"}</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(e.showFreezeModal){const c=t.floors.find(S=>S.id===e.freezeTargetFloorId&&e.session.scope.allowedFloorIds.includes(S.id))?.id??"",v=t.floors.find(S=>S.id===c),$=c?Gn(e,c):null,y=c&&!$?.deferred?di(e,c):null,x=!$||$.deviceCount===0,I=!!$?.deferred,f=!!y,p=!!$?.readyForFormalFreeze&&!f;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="交付冻结与阶段留档">
        <form class="dep-modal-card" data-confirm-freeze="${n(c)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${p?"正式交付冻结":"交付冻结与阶段留档"}</span>
              ${kn("正式冻结与阶段留档区别","仅当底图、点位标记、绑定复核、在线入网、边缘同步及最新全层自检（FTT）全部通过时，才允许生成「正式冻结」基线；参数或配置变更后必须重新同步并重测；存在待补项时仅支持保存「阶段留档（草稿）」。")}
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${_e("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Ka(e.modalError)}
            <div class="dep-field"><span class="dep-field-label">目标楼层</span><strong>${n(Va(t,c,!0))}</strong></div>
            ${I?`<div class="pacom-banner" style="padding:12px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">${n(v?.name??"")} 当前标为「本期不纳入」</span>
                       <span class="pacom-banner-sub">暂缓楼层不参与本期交付冻结；如需纳入验收，请先在门控矩阵点击「恢复纳入」。</span>
                     </div>
                   </div>`:x?`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">本层尚无已登记设备（0 / 0）</span>
                         <span class="pacom-banner-sub">禁止为空楼层生成阶段留档或正式冻结快照，请先在「设备标记」添加并配置设备。</span>
                       </div>
                     </div>`:f&&y?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                         <div class="pacom-banner-text">
                           <span class="pacom-banner-title">${y.status==="delivered"?`当前基线已完成签收交付（${n(y.batch.versionTag)}）`:`当前基线已正式冻结待签收（${n(y.batch.versionTag)}）`}</span>
                           <span class="pacom-banner-sub">${y.status==="delivered"?"当前配置与图纸点位无新增变更，无需重复冻结；可直接点击下方「查看交付」追溯签收凭证。":"当前配置与图纸点位无新增变更，无需重复冻结；可直接点击下方「去签收」完成接收方签收。"}</span>
                         </div>
                       </div>`:p?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">${n(v?.name??"")} 已满足全部正式交付冻结门槛</span>
                             <span class="pacom-banner-sub">${$.deviceCount} 台设备均已完成底图标记、硬件绑定与物理复核、在线入网、最新边缘同步及全层自检。</span>
                           </div>
                         </div>`:`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">尚未满足正式冻结门槛（不可正式冻结）</span>
                             <span class="pacom-banner-sub">阻止项：${n($.blockers.join(" ｜ "))}。可先保存为「阶段留档」记录当前施工进度。</span>
                           </div>
                         </div>`}
            ${x||I||f?"":`<label class="dep-field">
                     <span class="dep-field-label">基线 / 留档备注</span>
                     <input class="pacom-input" name="freezeNote" placeholder="如：首期调试验收基线冻结" value="${n(e.freezeNoteDraft??(p?"全层自检通过，正式交付冻结":"阶段性施工留档（待补齐剩余门控项后正式冻结）"))}" />
                   </label>`}
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              ${f&&y?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-snapshot="${n(y.batch.id)}">${y.status==="delivered"?"查看交付":an(e,y.batch).canSignOff?"去签收":"查看快照"}</button>`:`
                    ${!x&&!I&&!p&&!e.session.scope.allowedZoneIds?.length&&o.stageSnapshot?`<button type="button" class="pacom-btn pacom-btn--primary" data-submit-stage-snapshot="${n(c)}" ${!a||e.writingSnapshot?"disabled":""}>保存阶段留档</button>`:""}
                    <button type="submit" class="pacom-btn ${p?"pacom-btn--primary":""}" ${!a||e.writingSnapshot||!p?'disabled title="需满足全部交付门控与最新自检后才可正式冻结"':""}>正式交付冻结</button>`}
            </div>
          </div>
        </form>
      </dialog>`)}if(e.snapshotDetailModal&&!e.snapshotDetailModal.meta){const{batch:m,error:c}=e.snapshotDetailModal;l=`<aside class="dep-evidence-dock" aria-label="交付证据"><div class="dep-evidence-card">
      <div class="dep-modal-head"><h3 class="dep-modal-title">${n(m.versionTag)}</h3><button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${_e("x",16)}</button></div>
      <div class="dep-modal-body" role="status">${n(c||"正在读取交付证据…")}</div>
      <div class="dep-modal-foot">${c?'<button type="button" class="pacom-btn" data-retry-snapshot>重新读取</button>':""}</div>
    </div></aside>`}if(e.snapshotDetailModal?.meta){const{batch:m,meta:c}=e.snapshotDetailModal,v=an(e,m,c),$=c.snapshotSource==="legacy_missing";l=`
      <aside class="dep-evidence-dock" aria-label="交付基线快照与签收"><div class="dep-evidence-card">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${n(m.versionTag)}</span>
              <span class="pacom-badge ${v.badgeCls}">${v.badgeLabel}</span>
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${_e("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Ka(e.modalError)}
            <p class="pacom-row-sub">${n(v.actionLabel)} · ${n(v.validityLabel)}</p><p class="pacom-row-sub">签收账号 ${n(c.signedOffAccountName??"尚无授权账号回执")}</p>
            <div class="dep-snapshot-grid">
              <div class="dep-snapshot-kv"><span>所属楼层</span><strong>${n(c.floorName)}</strong></div>
              <div class="dep-snapshot-kv"><span>底图版本</span><strong>${c.planVersion>0?`v${c.planVersion}`:"无底图"}</strong></div>
              <div class="dep-snapshot-kv"><span>边缘基线</span><strong>${c.edgeSyncVersion?`v${c.edgeSyncVersion}`:"未记录"}</strong></div>
              <div class="dep-snapshot-kv"><span>核验设备</span><strong>${m.verifiedCount} / ${m.deviceCount} 台</strong></div>
            </div>
            <div class="pacom-row-sub">
              冻结人：${n(m.frozenBy)} ｜ 时间：${n(m.frozenAt.replace("T"," ").slice(0,19))}${c.fttPassedAt?` ｜ 自检凭证：${n(c.fttPassedAt.replace("T"," ").slice(0,19))}`:""}
            </div>
            ${$?`<div class="pacom-banner" style="padding:10px 14px;">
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
                          ${c.devices.length===0?'<tr><td colspan="5" style="text-align:center; padding:16px;" class="pacom-row-sub">无设备快照明细</td></tr>':c.devices.map(y=>{const x=ya(y.connectivity,y.bound),I=y.placed&&y.planX!==void 0&&y.planY!==void 0?`${Math.round(y.planX*100)}% / ${Math.round(y.planY*100)}%`:y.placed?"已标记":"未标记";return`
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
                                          <span class="pacom-badge ${x.cls}" style="margin-left:4px;">${x.label}</span>
                                        </td>
                                      </tr>`}).join("")}
                        </tbody>
                      </table>
                    </div>
                  </div>`}
            ${m.status==="delivered"?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">已完成正式签收交付（签收人：${n(c.signedOffBy??"未记录")}）</span>
                       <span class="pacom-banner-sub">${c.signedOffAt?`签收时间：${n(c.signedOffAt.replace("T"," ").slice(0,19))} ｜ `:""}${n(c.signOffNote??"验收通过，正式移交运维")}</span>
                     </div>
                   </div>`:v.superseded?`<div class="pacom-banner" style="padding:12px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">该冻结基线已过期，禁止签收旧版本</span>
                         <span class="pacom-banner-sub">现场设备配置、图纸、功能区、回路灯点或设备坐标已发生后续变更；请完成最新版本的核验与正式冻结后再执行签收。本历史快照仍可供查阅与导出。</span>
                       </div>
                     </div>`:v.missingEvidence?$?`<div class="pacom-row-sub">当前记录核验进度 ${m.verifiedCount}/${m.deviceCount} 且缺少冻结时刻完整逐设备证据，禁止直接签收或退回；请补齐现场核验与全层自检后重新冻结新版。</div>`:`<div class="pacom-banner" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">缺少原始逐设备证据或核验不完整，禁止直接签收</span>
                             <span class="pacom-banner-sub">当前记录核验进度 ${m.verifiedCount}/${m.deviceCount}，仅支持只读查阅与导出；请完成现场复核与全层自检后重新冻结新版。</span>
                           </div>
                         </div>`:v.canSignOff&&o.signOffDelivery?`<div style="display:flex; flex-direction:column; gap:10px;">
                           <form data-sign-off-delivery="${n(m.id)}" style="display:flex; flex-direction:column; gap:10px; padding:12px 14px; border-radius:12px; background:var(--pacom-surface-primary); box-shadow:inset 0 0 0 var(--hw) var(--pacom-border-subtle);">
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
                           ${e.snapshotRejectOpen&&o.rejectDelivery?`<form data-confirm-reject-delivery="${n(m.id)}" style="display:flex; flex-direction:column; gap:10px; padding:12px 14px; border-radius:12px; background:var(--pacom-status-critical-soft); box-shadow:inset 0 0 0 var(--hw) rgba(217, 45, 32, 0.25);">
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
                               <span class="pacom-banner-sub">${c.rejectedAt?`时间：${n(c.rejectedAt.replace("T"," ").slice(0,19))} ｜ `:""}原因：${n(c.rejectReason??m.note??"需现场整改后重新冻结")}</span>
                             </div>
                           </div>`:`<span class="pacom-row-sub">${m.status==="frozen"?n(v.validityLabel+"。签收和退回需要完整楼层的接收权限。"):"阶段留档仅用于施工过程记录，需满足全部门控并正式冻结后才可签收交付。"}</span>`}
          </div>
          <div class="dep-modal-foot">
            <button type="button" class="pacom-btn" data-export-snapshot="${n(m.id)}">导出单批快照 CSV</button>
            <button type="button" class="pacom-btn" data-close-modals="1">关闭</button>
          </div>
        </div>
      </aside>`}if(e.planSwapReviewFloorId){const m=t.floors.find(x=>x.id===e.planSwapReviewFloorId),c=e.planChangeAlerts[e.planSwapReviewFloorId],$=(e.planSwapReviewFloorId===e.activeFloorId?e.floorDevices:e.buildingDevicesByFloor.get(e.planSwapReviewFloorId)??[]).filter(x=>!!x.planPoint),y=e.lightMarkers.filter(x=>x.floorId===e.planSwapReviewFloorId);if(m&&c){const x=In(m),I=a&&e.session.scope.allowedFloorIds.includes(m.id)&&!e.session.scope.allowedZoneIds?.length,f=x?"先回到该层配置，复核管理边界后再确认点位。":I?"":"确认全层点位需要该楼层的完整部署权限。",p=[...$.map(S=>({name:S.name,point:S.planPoint})),...y.map(S=>({name:S.label,point:S}))];s.push(`
        <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="换图影响核对清单">
          <div class="dep-modal-card">
            <div class="dep-modal-head">
              <h3 class="dep-modal-title">换图影响核对（${n(m.name)} ｜ v${c.previousVersion} → v${c.currentVersion}）</h3>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${_e("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              <div class="pacom-banner" style="padding:10px 12px;">
                <div class="pacom-banner-text">
                  <span class="pacom-banner-title">已保留全部硬件绑定与物理安装复核，需核对图纸落点是否偏移</span>
                  <span class="pacom-banner-sub">如有位移可直接在画布上拖拽设备点位微调；确认无误后仍须重新执行全层自检（FTT）方可冻结新版本。</span>
                </div>
              </div>
              <div class="pacom-row-sub">受影响已标记设备 ${$.length} 台 ｜ 关联回路灯点 ${y.length} 个</div>
              <div class="dep-check-list" style="max-height:200px;">
                ${p.length?p.map(({name:S,point:L})=>`<div class="dep-check-item">
                  <span>${n(S)}</span>
                  <span class="pacom-row-sub">${Math.round(L.x*100)}%, ${Math.round(L.y*100)}%</span>
                </div>`).join(""):'<div class="pacom-row-sub">本层尚无已标记的设备或灯点。</div>'}
              </div>
              ${f?`<p class="pacom-row-sub">${n(f)}</p>`:""}
            </div>
            <div class="dep-modal-foot">
              <button type="button" class="pacom-btn" data-close-modals="1">返回画布拖拽微调</button>
              <button type="button" class="pacom-btn pacom-btn--primary" data-clear-plan-alert="${n(m.id)}" ${f?"disabled":""}>确认点位核对无误</button>
            </div>
          </div>
        </dialog>`)}}if(e.confirmDialog){const m=e.confirmDialog;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${n(m.title)}">
        <div class="dep-modal-card dep-modal-card--sm">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${n(m.title)}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${_e("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            <p style="margin:0; font-size:14px; line-height:22px; color:var(--pacom-text-body);">${n(m.body)}</p>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="button" class="pacom-btn ${m.danger?"pacom-btn--danger":"pacom-btn--primary"}" data-confirm-dialog-ok="1">${n(m.confirmLabel)}</button>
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
      </dialog>`),{dialogs:s.join(""),evidenceDock:l}}const sl={pdf:["application/pdf"],jpg:["image/jpeg"],jpeg:["image/jpeg"],png:["image/png"],webp:["image/webp"],txt:["text/plain"],csv:["text/csv","text/plain","application/vnd.ms-excel"],xls:["application/vnd.ms-excel"],xlsx:["application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"],doc:["application/msword"],docx:["application/vnd.openxmlformats-officedocument.wordprocessingml.document"],dwg:["image/vnd.dwg","application/acad","application/x-acad","application/dwg","image/x-dwg"]},il=4*1024*1024;function dr(e,t){const a=e.split(".").at(-1)?.toLowerCase()??"",o=Object.hasOwn(sl,a)?sl[a]:void 0;if(!o||t&&t!=="application/octet-stream"&&!o.includes(t.toLowerCase()))throw new Error("文件名或文件类型不受支持，请选择图片、工程图纸或文档。");return o[0]}async function pr(e,t){const a=e.getFloorDocContent?(await e.getFloorDocContent(t.id))?.fileUrl:e.mode==="demo"?t.fileUrl:"";if(!a||a.length>Math.ceil(il/3)*4+170)throw new Error("附件内容不可用或超过 4 MB。");const o=a.indexOf(","),s=/^data:([\w.+/-]*);base64$/i.exec(a.slice(0,o));if(!s||o<0)throw new Error("附件内容格式无效。");const l=dr(t.name,s[1]??""),i=atob(a.slice(o+1));if(!i.length||i.length>il)throw new Error("请选择非空且不超过 4 MB 的附件。");return{type:l,url:`data:${l};base64,${a.slice(o+1)}`,blob:new Blob([Uint8Array.from(i,d=>d.charCodeAt(0))],{type:l})}}function ur(e,t){const a=URL.createObjectURL(t),o=document.createElement("a");o.href=a,o.download=e,document.body.append(o);try{o.click()}finally{o.remove(),setTimeout(()=>URL.revokeObjectURL(a),1e3)}}function ns(e,t,a,o,s,l){return!o||!a.canEditDeployment||!Xa(t,a,e)?"删除需要整个楼层的管理权限。":l?.state!=="loaded"||!s||s.some(i=>i.floorId!==e)?"整层设备清单尚未核实，请重新读取。":El(s)}function ll(e,t,a,o,s,l,i){const d=a.buildings.filter(p=>e==="project"?p.projectId===t:p.id===t),g=new Set(d.map(p=>p.id)),m=e==="project"?t:d[0]?.projectId,c=a.floors.filter(p=>g.has(p.buildingId)),v=s&&o.canEditDeployment&&m!==void 0&&a.projects.some(p=>p.id===m)&&o.allowedProjectIds.includes(m)&&d.every(p=>o.allowedBuildingIds.includes(p.id))&&c.every(p=>o.allowedFloorIds.includes(p.id))&&!o.allowedZoneIds?.length,$=new Map;for(const p of c){const S=l.get(p.id);v&&S&&i[p.id]?.state==="loaded"&&S.every(L=>L.floorId===p.id)&&$.set(p.id,S)}const y=new Map;let x=!1;function I(){if(!v)return{state:"blocked",reason:"删除需要整个对象的管理权限。"};if(!x&&y.size)return{state:"retry",reason:[...y.values()].some(L=>L==="forbidden")?"部分楼层的设备清单无权读取，暂时无法核实删除条件。":"楼层设备清单读取失败，暂时无法核实删除条件。"};if($.size!==c.length)return{state:"checking",reason:"正在核对该对象的楼层设备清单…"};const p=El([...$.values()].flat());return{state:p?"blocked":"ready",reason:p}}async function f(p,S){if(x||!v)return;const L=c.filter(_=>!$.has(_.id));x=!0;try{for(let _=0;_<L.length&&S();_+=4)await Promise.all(L.slice(_,_+4).map(async K=>{try{const Y=await p(K.id);if(Y.some(Q=>Q.floorId!==K.id))throw new Error("设备清单与楼层不符");$.set(K.id,Y),y.delete(K.id)}catch(Y){y.set(K.id,ha(Y).status)}}))}finally{x=!1}}return{kind:e,id:t,status:I,readMissing:f}}const od="button[data-info-trigger],button[data-info-note],button[data-info-hint]",sd=600,id=300,ld=200;let rd=0;function pi(e){const t=new AbortController;let a,o,s,l,i;function d(){clearTimeout(s),o=void 0}function g(){clearTimeout(l),a&&delete a.panel.dataset.exiting}function m(){if(g(),!a)return;const{trigger:_,panel:K,placeholder:Y}=a;a=void 0,_.hasAttribute("data-info-hint")||_.setAttribute("aria-expanded","false");const Q=(_.getAttribute("aria-describedby")??"").split(/\s+/).filter(oe=>oe&&oe!==K.id);Q.length?_.setAttribute("aria-describedby",Q.join(" ")):_.removeAttribute("aria-describedby"),Y||_.removeAttribute("aria-controls"),K.popover==="manual"&&(K.hidePopover(),K.removeAttribute("popover")),K.hidden=!0,Y?.isConnected?Y.replaceWith(K):K.remove()}function c(){d(),m()}function v(){if(!a)return;const{trigger:_,panel:K}=a;if(!_.isConnected||!_.getClientRects().length)return c();const Y=_.getBoundingClientRect(),Q=12,oe=K.offsetWidth,V=K.offsetHeight,se=(je,Ne)=>Math.max(Q,Math.min(je,Ne-Q));let ve=se(Y.left+(Y.width-oe)/2,window.innerWidth-oe),Le=Y.top-V-4,ue="top";Le<Q&&(ue="bottom",Le=Y.bottom+4),_.hasAttribute("data-info-hint")&&window.innerWidth>=961&&Y.right+8+oe<=window.innerWidth-Q&&(ue="right",ve=Y.right+8,Le=Y.top+(Y.height-V)/2),K.dataset.side=ue,K.style.left=Math.round(ve)+"px",K.style.top=Math.round(se(Le,window.innerHeight-V))+"px"}function $(_,K){if(!_.isConnected||!_.getClientRects().length)return;if(a?.trigger!==_){c();const Q=_.dataset.infoTrigger?document.getElementById(_.dataset.infoTrigger):null;if(_.dataset.infoTrigger&&!Q)return;const oe=Q??document.createElement("div"),V=Q?document.createComment("info"):void 0;if(V&&oe.replaceWith(V),!Q)if(oe.id="pacom-info-"+ ++rd,oe.className="pacom-info-popover",oe.textContent=_.dataset.infoHint??_.dataset.infoNote??"",_.hasAttribute("data-info-hint"))oe.dataset.menuHint="";else{const Le=document.createElement("span");Le.className="pacom-info-title",Le.textContent=_.getAttribute("aria-label"),oe.prepend(Le),_.setAttribute("aria-controls",oe.id)}const se=_.closest('dialog:modal,[aria-modal="true"]');(se??document.body).appendChild(oe),oe.tabIndex=-1,oe.hidden=!1,se&&typeof oe.showPopover=="function"&&(oe.popover="manual",oe.showPopover());const ve=[_.getAttribute("aria-describedby"),oe.id].filter(Boolean).join(" ");_.setAttribute("aria-describedby",ve),a={trigger:_,panel:oe,placeholder:V,display:K}}const{panel:Y}=a;g(),a.display=K,Y.dataset.display=K,Y.setAttribute("role",K==="pinned"?"dialog":"tooltip"),K==="pinned"?(Y.setAttribute("aria-modal","false"),Y.setAttribute("aria-label",_.getAttribute("aria-label")??_.textContent?.trim()??"")):(Y.removeAttribute("aria-modal"),Y.removeAttribute("aria-label")),_.hasAttribute("data-info-hint")||_.setAttribute("aria-expanded",String(K==="pinned")),v()}function y(_){const K=_ instanceof Element?_.closest(od):null;return K&&e.contains(K)&&!K.matches(":disabled")?K:null}function x(_){return _ instanceof Node&&a&&(a.trigger.contains(_)||a.panel.contains(_))}function I(_){return _.hasAttribute("data-info-preview")||_.hasAttribute("data-info-note")||_.hasAttribute("data-info-hint")}function f(){g(),l=window.setTimeout(()=>{if(a?.display==="preview"){if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return m();a.panel.dataset.exiting="",l=window.setTimeout(m,ld)}},id)}function p(_){if(_.pointerType!=="mouse")return;const K=i;if(K&&(_.clientX<K.left||_.clientX>=K.right||_.clientY<K.top||_.clientY>=K.bottom)&&(i=void 0),x(_.target))return g();const Y=y(_.target);Y?.hasAttribute("data-info-hint")&&i||!Y||_.relatedTarget instanceof Node&&Y.contains(_.relatedTarget)||!I(Y)||a?.display==="pinned"||(d(),o=Y,s=window.setTimeout(()=>{o=void 0,a?.display!=="pinned"&&$(Y,"preview")},Y.hasAttribute("data-info-hint")?0:sd))}function S(_){if(_.pointerType!=="mouse")return;const K=_.relatedTarget instanceof Node?_.relatedTarget:null;o&&!o.contains(K)&&d(),a?.display==="preview"&&x(_.target)&&!x(K)&&!a.trigger.matches(":focus-visible")&&f()}const L={signal:t.signal};return document.addEventListener("pointerover",p,L),document.addEventListener("pointerout",S,L),document.addEventListener("click",_=>{const K=y(_.target);K?.hasAttribute("data-info-hint")&&(i=K.matches(":hover")?K.getBoundingClientRect():void 0,c())},{...L,capture:!0}),document.addEventListener("focusin",_=>{const K=y(_.target);K&&I(K)&&K.matches(":focus-visible")&&a?.display!=="pinned"&&(d(),$(K,"preview"))},L),document.addEventListener("focusout",_=>{x(_.target)&&!x(_.relatedTarget)&&c()},L),document.addEventListener("pointerdown",_=>{a&&!x(_.target)?c():d()},{...L,capture:!0}),document.addEventListener("click",_=>{const K=y(_.target);!K||K.hasAttribute("data-info-hint")||(_.preventDefault(),a?.trigger===K&&a.display==="pinned"?c():$(K,"pinned"))},L),document.addEventListener("keydown",_=>{if(i=void 0,_.key==="Tab"&&a?.panel.contains(document.activeElement)){a.trigger.focus({preventScroll:!0}),c();return}if(_.key!=="Escape"||(d(),!a))return;_.preventDefault(),_.stopImmediatePropagation(),(a.panel.contains(document.activeElement)?a.trigger:null)?.focus({preventScroll:!0}),c()},{...L,capture:!0}),window.addEventListener("resize",v,L),window.addEventListener("scroll",v,{...L,capture:!0}),{close:c,destroy(){t.abort(),c()}}}const mr={lighting:{title:"人感与光感自治参数",help:"保存后需重新同步边缘配置并执行全层自检。",fields:[["offDelayMin","自动关灯延时 (分)",1,180],["restoreMin","恢复自动延时 (分)",1,180],["luxOn","开灯光感门限 (lx)",10,2e3],["luxOff","关灯光感门限 (lx)",10,2e3]]},hvac:{title:"暖通温控与保护参数",help:"设定温度安全边界与无人节能回退。",fields:[["coolMinC","制冷下限 (°C)",16,30,.5],["heatMaxC","制热上限 (°C)",16,32,.5],["unoccupiedDelayMin","无人节能延时 (分)",1,240],["minCycleMin","防频繁启停 (分)",1,30]]},gateway:{title:"网关离线自治与心跳策略",help:"配置断网期间的本地联动与边缘缓存。",fields:[["heartbeatSec","心跳周期 (秒)",5,300],["offlineHoldMin","断网自治保持 (分)",5,1440],["cacheFlushSec","边缘缓存刷新间隔 (秒)",10,600]]},meter:{title:"智能电表计量采集参数",help:"配置轮询周期、互感器变比与需量统计窗口。",fields:[["pollSec","采集轮询周期 (秒)",5,300],["ctRatio","CT 变比倍率",1,1e3],["demandWindowMin","需量滑窗周期 (分)",5,60]]}},cd=new Set(Object.values(mr).flatMap(e=>e.fields.map(([t])=>t)));function dd(e){if(e===null)return!0;if(!e||typeof e!="object"||Array.isArray(e))return!1;const t=Object.entries(e);return t.length>0&&t.every(([a,o])=>cd.has(a)&&Number.isFinite(o))}function fr(e){return mr[e==="hvac"||e==="gateway"||e==="meter"?e:"lighting"]}function pd(e,t){if(t.category==="sensor")return'<div class="dep-drawer-section"><p role="status">该类设备暂无可编辑自治参数。</p></div>';const a=e.deviceParams.get(t.id);if(!a||a.state==="error")return`<div class="dep-drawer-section"><p role="status">${n(a?.message??"尚未读取设备参数。")}</p>
      <button type="button" class="pacom-btn" data-retry-device-params>重新读取参数</button></div>`;const{title:o,help:s,fields:l}=fr(t.category),i=e.canEdit&&e.caps.deviceParams?"":"disabled";return`<form data-save-dev-params="${n(t.id)}" class="dep-drawer-section">
    <div><div class="dep-drawer-section-title">${o}</div><div class="pacom-row-sub">${a.values?s:"本设备尚未配置自治参数。"}</div></div>
    <div class="dep-param-grid">${l.map(([d,g,m,c,v],$)=>{const y=a.values?.[d];return`<label class="dep-field"${l.length===3&&$===2?' style="grid-column:span 2;"':""}><span class="dep-field-label">${g}</span>
        <input class="pacom-input" name="${d}" type="number" min="${m}" max="${c}" step="${v??1}" value="${Number.isFinite(y)?y:""}" ${i}></label>`}).join("")}</div>
    <button class="pacom-btn pacom-btn--primary" type="submit" disabled>保存设备参数</button>
  </form>`}function rl(e,t,a){if(t.category==="sensor")return null;const o={...a};let s=!1;for(const[l]of fr(t.category).fields){const i=e.elements.namedItem(l);if(!(!i||i.value===i.defaultValue)){if(!i.value.trim()||!i.validity.valid||!Number.isFinite(i.valueAsNumber))return null;i.valueAsNumber!==a?.[l]&&(o[l]=i.valueAsNumber,s=!0)}}return s?o:null}function oi(e){return e.map(t=>`${t.x*1e3},${t.y*1e3}`).join(" ")}function ui(e,t,a={}){const o=e.managementBoundary,s=[],l=[];o?.mode==="partial"&&s.push(`<polygon class="plan-management-line${In(e)?" needs-review":""}" points="${oi(o.vertices)}"><title>${n(o.areaName)}</title></polygon>`);for(const i of t){if(i.floorId!==e.id||!i.outline||i.id===a.omitId)continue;const d=a.selectedId===i.id,g=Kn(i,e),m=a.action==="filter-zone"&&d?"all":i.id,c=a.action?` data-${a.action}="${n(m)}"`:"",v=a.detail?.(i),$=n(i.name+(g?" · 待复核":"")+(v?` · ${v}`:""));if(s.push(`<polygon class="plan-zone-shape${d?" is-selected":""}${g?" needs-review":""}" data-zone-shape="${n(i.id)}" points="${oi(i.outline.vertices)}"${c}><title>${$}</title></polygon>`),a.labels===!1)continue;const y=_r(i.outline.vertices);if(!y)continue;const x=`left:${y.x*100}%;top:${y.y*100}%`;l.push(c?`<button type="button" class="plan-zone-label" style="${x}"${c} aria-pressed="${d}">${$}</button>`:`<span class="plan-zone-label" style="${x}">${$}</span>`)}return`<svg class="plan-area-layer" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">${s.join("")}</svg>${l.join("")}`}function So(e,t,a){return e?t?"":`disabled title="${n(a)}"`:'disabled title="当前角色为只读权限"'}function vr(e,t,a){const o=n(e);return`<button type="button" class="pacom-square-icon-btn" popovertarget="${o}" data-object-actions="${o}" aria-label="${n(t)}的更多操作">${_e("more-horizontal",16)}</button>
    <div popover="auto" id="${o}" class="dep-action-popover" role="group" aria-label="${n(t)}的操作">${a}</div>`}function gr(e,t=!1){if(!e.drawerOpen||e.activeNav!=="device_marking"&&e.activeNav!=="device_list")return"";const a=e.floorDevices.find(x=>x.id===e.selectedId)??null;if(!a)return"";const{canEdit:o,caps:s}=e,l=e.meshRoles[a.id]??{proxy:!1,relay:!1,meshUuid:tr(e.activeFloorId)},i=e.lightMarkers.filter(x=>x.deviceId===a.id),d=ya(a.connectivity,!!a.hardwareBinding),g=So(o,s.lightMarkers,"待后端回路灯点接口对接"),m=So(o,s.meshRoles,"待后端蓝牙 Mesh 接口对接"),c=So(o,s.manageDevice,"待后端设备管理接口对接"),v=e.tree.zones.filter(x=>x.floorId===e.activeFloorId),$=e.floorDevices.filter(x=>x.category==="gateway"),y=e.bindingDraft&&e.bindingDraft.deviceId===a.id?e.bindingDraft:{deviceId:a.id,gatewayId:a.hardwareBinding?.gatewayId??(a.category==="gateway"?a.id:$[0]?.id??""),protocol:a.hardwareBinding?.protocol??ai[0],networkAddress:a.hardwareBinding?.networkAddress??"",portOrChannel:a.hardwareBinding?.portOrChannel??"",modbusUnitId:String(a.hardwareBinding?.modbusUnitId??""),physicalInstalled:a.physicalInstalled};return`
    <aside class="dep-docked-drawer ${t?"dep-docked-drawer--sticky":""}" aria-label="设备配置抽屉">
      <div class="pacom-drawer-head">
        <div style="min-width:0; flex:1;">
          <div class="dep-drawer-title-row">
            <h3 class="pacom-drawer-title">${n(a.name)}</h3>
            <span class="pacom-badge ${d.cls}">${d.label}</span>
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
                ${v.map(x=>`<option value="${n(x.id)}" ${a.logicalZoneId===x.id?"selected":""}>${n(x.name)}</option>`).join("")}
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
                ${i.length===0?'<span class="pacom-row-sub">可切至画布「回路灯点」直接点图落点，或点右上角添加</span>':i.map(x=>`
                          <div class="pacom-receipt-item" style="padding:8px 10px;">
                            <span style="font-size:14px;"><strong>${n(x.channel)}</strong> ｜ ${n(x.label)}</span>
                            <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-del-light-marker="${n(x.id)}" ${g}>删除</button>
                          </div>`).join("")}
              </div>`:""}

          ${sn(a)?`
              <div class="dep-drawer-section">
                <div class="dep-drawer-section-head">
                  <span class="dep-drawer-section-title">
                    <span>蓝牙 Mesh 节点角色</span>
                    ${kn("蓝牙 Mesh 角色说明","Proxy 代理建议每层启用 2–3 个供现场移动端接入；Relay 中继建议控制在总节点 10% 以内，面板默认关闭以避免广播风暴。")}
                  </span>
                  <code style="font-size:12px; color:var(--pacom-text-secondary);">${n(l.meshUuid)}</code>
                </div>
                <div class="dep-drawer-switch-row">
                  <span>Proxy 代理</span>
                  <button type="button" class="pacom-switch" role="switch" aria-checked="${l.proxy}" aria-label="切换 Proxy 代理" data-toggle-mesh-role="proxy" data-mesh-dev="${n(a.id)}" ${m}><span class="pacom-switch-thumb"></span></button>
                </div>
                <div class="dep-drawer-switch-row">
                  <span>Relay 中继</span>
                  <button type="button" class="pacom-switch" role="switch" aria-checked="${l.relay}" aria-label="切换 Relay 中继" data-toggle-mesh-role="relay" data-mesh-dev="${n(a.id)}" ${m}><span class="pacom-switch-thumb"></span></button>
                </div>
              </div>`:""}

          <form data-role="binding-form" class="dep-drawer-section">
            <span class="dep-drawer-section-title">硬件绑定与物理安装复核</span>
            ${a.category!=="gateway"?`
                <label class="dep-field">
                  <span class="dep-field-label">所属上游网关</span>
                  <select class="pacom-select" name="gatewayId" data-binding-field="gatewayId" ${o?"":"disabled"}>
                    ${$.length===0?'<option value="">本层暂未登记网关（请先添加边缘网关）</option>':`<option value="">请选择上游网关</option>${$.map(x=>`<option value="${n(x.id)}" ${y.gatewayId===x.id?"selected":""}>${n(x.name)}${x.connectivity==="offline"?"（离线）":""}</option>`).join("")}`}
                  </select>
                </label>`:`<input type="hidden" name="gatewayId" value="${n(a.id)}" />`}
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">通信协议</span>
                <select class="pacom-select" name="protocol" data-binding-field="protocol" ${o?"":"disabled"}>
                  ${ai.map(x=>`<option value="${x}" ${y.protocol===x?"selected":""}>${x.toUpperCase()}</option>`).join("")}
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
      </div>`;const s=e.activeBuildingId?e.sortedBuildingFloors(e.activeBuildingId):[],l=s.find(p=>p.id===e.activeFloorId)??s[0],i=e.floorDevices,d=t.zones.filter(p=>p.floorId===e.activeFloorId),g=e.drawerOpen?i.find(p=>p.id===e.selectedId)??null:null,m=e.canvasSearch.trim().toLowerCase(),c=i.filter(p=>!(e.deviceFilter==="unverified"&&p.physicalInstalled||e.deviceFilter==="unplaced"&&p.planPoint||m&&!`${p.name} ${e.getZoneLabel(p.logicalZoneId)}`.toLowerCase().includes(m))),v=i.filter(p=>!p.planPoint).length,$=e.planChangeAlerts[e.activeFloorId]??null,y=i.find(p=>p.category==="lighting")??null,x=e.canvasBrush==="light_marker"&&g?.category==="lighting"&&a&&o.lightMarkers,I=!!l?.plan,f=So(a,o.spatial,"待后端空间建档接口对接");return`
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
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.deviceFilter==="unverified"}" data-dev-filter="unverified">待复核 ${i.filter(p=>!p.physicalInstalled).length}</button>
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.deviceFilter==="unplaced"}" data-dev-filter="unplaced">未标记 ${i.filter(p=>!p.planPoint).length}</button>
                      </div>
                    </div>
                    <div class="pacom-list" style="padding:6px;">
                      ${c.length===0?'<div class="pacom-row-sub" style="padding:20px; text-align:center;">本层暂无匹配设备</div>':c.map(p=>`
                                <div class="pacom-row ${p.id===e.selectedId&&e.drawerOpen?"is-selected":""}" data-pick-dev="${n(p.id)}" style="padding:8px 10px;">
                                  <div style="min-width:0;">
                                    <div class="pacom-row-title" style="font-size:14px;">${n(p.name)}</div>
                                    <div class="pacom-row-sub">${n(e.getZoneLabel(p.logicalZoneId))} ｜ ${p.physicalInstalled?"已复核":"待复核"}</div>
                                  </div>
                                  <span class="pacom-badge ${p.planPoint?"pacom-badge--online":"pacom-badge--warning"}">${p.planPoint?"已标记":"未标记"}</span>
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
               </div>`:x?`<div class="dep-canvas-mode-pill" role="status">
                   <span>回路灯点模式：点击平面图为「${n(g.name)}」布置灯点</span>
                   <button type="button" class="dep-canvas-mode-cancel" data-brush="device">退出</button>
                 </div>`:e.canvasBrush==="light_marker"?`<div class="dep-canvas-mode-pill" role="status">
                     <span>回路灯点模式：请先选择一台照明回路设备</span>
                     ${y?`<button type="button" class="dep-canvas-mode-cancel" data-pick-dev="${n(y.id)}">选中 ${n(Ki(y))}</button>`:""}
                   </div>`:$?`<div class="dep-canvas-mode-pill" role="status">
                       <span>底图已更新至 v${$.currentVersion}，请核对本层 ${i.filter(p=>p.planPoint).length} 个点位</span>
                       <button type="button" class="dep-canvas-mode-cancel" data-open-plan-swap-review="${n(e.activeFloorId)}">核对受影响点位</button>
                     </div>`:e.canvasBrush==="zone"&&l?.plan&&!d.some(p=>p.outline)?`<div class="dep-canvas-empty-hint" role="status"><span>本层尚无已绘制的功能区。</span>
                         <button type="button" class="pacom-btn" data-jump-floor-config="${n(l.id)}">前往楼层配置</button></div>`:l?.plan&&i.length===0?`<div class="dep-canvas-empty-hint" role="status">
                         <span>本层底图已就绪，点击右上角「+ 新增设备」即可开始标记</span>
                       </div>`:""}

        <div class="pacom-canvas-stage" data-role="dep-stage" style="cursor:${e.placingMode||x?"crosshair":"grab"};">
          ${l?.plan?`
              <div class="pacom-canvas-viewport" data-role="dep-viewport" style="transform: translate(${e.panX}px, ${e.panY}px) scale(${e.zoom});">
                <div class="pacom-plan-wrap" data-role="deploy-plan">
                  <img class="pacom-plan-img" src="${n(l.plan.imageUrl)}" alt="${n(l.name)} 平面底图" />
                  ${ui(l,d,{labels:e.canvasBrush==="zone"})}
                  ${i.filter(p=>p.planPoint).map(p=>{const S=a&&e.canvasBrush==="device"&&!e.placingMode,L=p.connectivity==="online"&&!p.physicalInstalled?"pacom-dot--warning":ya(p.connectivity,!!p.hardwareBinding).dot;return`
                        <button type="button" class="pacom-pin ${p.id===e.selectedId&&e.drawerOpen?"is-selected":""} ${p.connectivity==="offline"?"pacom-pin--offline":""} ${S?"is-draggable":""}"
                          style="left:${(p.planPoint.x*100).toFixed(2)}%; top:${(p.planPoint.y*100).toFixed(2)}%;"
                          data-pick-dev="${n(p.id)}" ${S?`data-drag-pin="${n(p.id)}"`:""}
                          title="${n(p.name)}${p.physicalInstalled?" ｜ 已复核":" ｜ 待复核"}${S?"（可直接拖拽调整坐标）":""}">
                          <span class="pacom-dot ${L}"></span>
                          <span>${n(Ki(p))}</span>
                        </button>`}).join("")}
                  ${e.canvasBrush==="light_marker"?e.lightMarkers.filter(p=>i.some(S=>S.id===p.deviceId)).map(p=>`
                            <span class="dep-light-dot" style="left:${(p.x*100).toFixed(1)}%; top:${(p.y*100).toFixed(1)}%;" title="${n(p.label)}（${n(p.channel)}）">
                              ${_e("sparkles",12)}<span>${n(p.label.slice(0,6))}</span>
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
                               <input type="file" name="markingNoPlanUpload_${n(e.activeFloorId)}" accept="image/*" data-upload-floor="${n(e.activeFloorId)}" style="display:none;" ${f} />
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
  `}function md(e){if(e.tree.projects.length===0)return rn(e.canEdit,e.caps.spatial,"list");const t=e.viewScope.level!=="floor",a=e.floorDevices,o=Fl(e),s=a.filter(I=>I.connectivity==="online").length,l=a.filter(I=>I.connectivity==="offline").length,i=a.filter(li).length,d=!!(e.listSearch.trim()||e.listStatusFilter!=="all"||e.listCategoryFilter!=="all"),g=e.floorDeviceLoadState??{},m=t?Object.entries(g).filter(([,I])=>I.state!=="loaded"):e.activeFloorId&&g[e.activeFloorId]&&g[e.activeFloorId].state!=="loaded"?[[e.activeFloorId,g[e.activeFloorId]]]:[],c=m.length>0,v=I=>c?"":`（${I}）`,$=t?Object.values(g).filter(I=>I.state==="loaded").length:c?0:1,y=c&&m.every(([,I])=>I.state==="forbidden"),x=c?$===0?y?"当前范围无权查看设备列表（403）":"当前范围设备列表读取失败，暂无法统计数量":`筛选结果 ${o.length} 台 · 已读取 ${a.length} 台（已读 ${$} 层，另有 ${m.length} 个楼层读取失败或无权查看）`:`筛选结果 ${o.length} 台 · 当前范围 ${a.length} 台（${s} 在线、${l} 离线${i?`、${i} 待入网`:""}）`;return`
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
          <span class="pacom-row-sub">${n(x)}</span>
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
                ${o.length===0?a.length===0?c?`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>${y?"无权查看当前范围设备（403）":"设备列表读取失败"}</strong><span>${n(m.map(([,I])=>I.message).filter(Boolean).join("；")||"请刷新重试或联系管理员核对楼层权限。")}</span><button type="button" class="pacom-btn pacom-btn--sm" style="margin-top:6px;" data-refresh-dep="1">重新加载</button></div></td></tr>`:`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>当前范围暂无登记设备</strong><span>${t?"在设备标记中选择楼层后可登记设备。":"登记设备后可到楼层图上标记位置。"}</span>${!t&&e.canEdit&&e.caps.createDevice?'<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" style="margin-top:6px;" data-open-new-dev="1">+ 新增设备</button>':""}</div></td></tr>`:`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>暂无匹配筛选条件的设备</strong><span>可调整搜索关键词或清空状态与类别筛选条件。</span>${d?'<button type="button" class="pacom-btn pacom-btn--sm" style="margin-top:6px;" data-clear-list-filter="1">清空筛选</button>':""}</div></td></tr>`:o.map(I=>`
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
                            <td>${(()=>{const f=ya(I.connectivity,!!I.hardwareBinding);return`<span class="pacom-badge ${f.cls}">${f.label}</span>`})()}</td>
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
  `}function fd(e){if(e.tree.projects.length===0)return rn(e.canEdit,e.caps.spatial,"folder-kanban");const t=So(e.canEdit,e.caps.deviceGroups,"待后端设备分组接口对接"),a=new Map(e.floorDevices.map(c=>[c.id,c])),o=e.groupSearch.trim().toLowerCase(),s=e.groups.filter(c=>[c.name,...c.deviceIds.map(v=>a.get(v)?.name??"")].some(v=>v.toLowerCase().includes(o))),l=s.filter(c=>c.track==="mesh_auto"),i=s.filter(c=>c.track==="cloud_biz"),d=s.find(c=>c.id===e.selectedGroupId)??s[0],g=c=>{const v=c.map($=>a.get($)?.name??$).slice(0,3);return v.length===0?"暂未编排成员设备":`${v.join("、")}${c.length>3?` 等 ${c.length} 台`:""}`},m=c=>{const v=c.deviceIds.map(y=>a.get(y)),$=c.track==="mesh_auto"&&c.groupType.includes("灯")&&!v.some(y=>y?.category==="lighting");return`
    <div class="pacom-setting-row dep-group-row" data-selected="${c.id===d?.id}">
      <div class="pacom-setting-meta" style="gap:4px;">
        <span class="pacom-setting-title" style="flex-wrap:wrap; row-gap:4px;">
          <button type="button" class="dep-text-button" data-select-group="${n(c.id)}" aria-expanded="${c.id===d?.id}">${n(c.name)}</button>
          <span class="pacom-badge pacom-badge--neutral" style="white-space:nowrap;">${n(c.groupType)}</span>
          ${$?'<span class="pacom-badge pacom-badge--warning" style="white-space:nowrap;">缺照明执行端</span>':""}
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
            ${kn("端侧蓝牙 Mesh 自治组说明","用于照明与人感/光感本地自治联动，断网仍可端侧执行；系统会自动纳入本层蓝牙适配器或边缘网关以防状态漏报。")}
          </h2>
        </div>
        <div class="pacom-settings-card">
          ${l.length===0?`<div class="pacom-setting-row"><span class="pacom-row-sub">${o?"没有匹配的端侧自治分组":"本层暂无端侧自治分组"}</span></div>`:l.map(m).join("")}
        </div>
      </section>

      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title" style="display:inline-flex; align-items:center; gap:6px;">
            <span>云端业务分组（${i.length}）</span>
            ${kn("云端业务分组说明","适用于空调、标牌或行政部门批控场景，无需依赖蓝牙 Mesh 配网，可供空间总览与智能策略复用。")}
          </h2>
        </div>
        <div class="pacom-settings-card">
          ${i.length===0?`<div class="pacom-setting-row"><span class="pacom-row-sub">${o?"没有匹配的云端业务分组":"本层暂无云端业务分组"}</span></div>`:i.map(m).join("")}
        </div>
      </section>
    </div>
    ${d?`<section class="dep-section-card"><h3>${n(d.name)} · 成员</h3>${d.deviceIds.map(c=>{const v=a.get(c);return v?`<div class="pacom-setting-row"><span>${n(v.name)} <small>${n(ya(v.connectivity,!!v.hardwareBinding).label)}</small></span><button class="pacom-btn" data-topo-jump="${n(c)}">定位设备</button></div>`:"<p>成员资料不可用</p>"}).join("")||"<p>尚未添加成员</p>"}</section>`:""}
  `}function vd(e){if(e.tree.projects.length===0)return rn(e.canEdit,e.caps.spatial,"waypoints");const t=e.floorDevices,a=t.filter(s=>s.category==="gateway"),o=t.filter(s=>s.connectivity==="online");return`<div class="dep-summary-strip"><span>网关 <b>${a.length}</b></span><span>关联末端 <b>${t.filter(s=>s.category!=="gateway"&&s.hardwareBinding).length}</b></span><span>无线末端 <b>${t.filter(s=>s.category!=="gateway"&&s.hardwareBinding&&sn(s)).length}</b> · 有线末端 <b>${t.filter(s=>s.category!=="gateway"&&s.hardwareBinding&&!sn(s)).length}</b></span><span>在线 <b>${o.length} / ${t.length}</b></span><span>基线 ${e.edgeSync.version>0?`v${e.edgeSync.version}`:"待建立"} · ${e.edgeSync.dirty||!e.edgeSync.lastSyncedAt?"待同步":"已同步"}<small>最近同步 ${n(e.edgeSync.lastSyncedAt||"暂无记录")}</small></span></div>
    ${ys("设备网络关系","topo-mode",[["mesh","硬件绑定"],["business","业务联动"]],e.topoMode)}
    ${e.meshFindings.length?`<div class="dep-section-card">${e.meshFindings.map(s=>`<p>${n(s.title)} ${s.deviceId?`<button class="pacom-btn" data-topo-jump="${n(s.deviceId)}">定位</button>`:""}</p>`).join("")}<button class="pacom-btn" data-clear-mesh-findings>清除结果</button></div>`:""}
    ${e.topoMode==="mesh"?rr(e):`<div class="dep-binding-graph">${e.groups.map(s=>`<div class="dep-graph-branch"><strong class="dep-graph-root">${n(s.name)}<small>${n(s.groupType)}</small></strong><ul class="dep-graph-targets">${s.deviceIds.map(l=>{const i=t.find(d=>d.id===l);return i?`<li><button class="dep-graph-node" data-topo-jump="${n(l)}">${n(i.name)}</button></li>`:"<li>成员资料不可用</li>"}).join("")}</ul></div>`).join("")||"<p>尚未登记业务分组</p>"}</div>`}`}function nn(e,t,a){return e?t?"":`disabled title="${n(a)}"`:'disabled title="当前角色为只读权限"'}function mi(e){const t=[...new Set([e.province?.trim(),e.city?.trim()].filter(o=>!!o))];let a=e.address?.trim()??"";for(const o of t)a.startsWith(o)&&(a=a.slice(o.length).replace(/^[\s·，,]+/u,""));return[t.join(""),a].filter(Boolean).join(" · ")}function br(e,t,a){const o=[e.projectType?.trim(),mi(e)].filter(Boolean).join(" · ");return`<span class="dep-project-cover" aria-hidden="true">${e.imageUrl?`<img src="${n(e.imageUrl)}" alt="">`:_e("building-2",20)}</span>
    <span class="dep-project-root-copy"><strong class="dep-project-root-name">${n(e.name)}</strong>
      ${o?`<span class="pacom-row-sub dep-project-address">${n(o)}</span>`:""}
      <span class="pacom-row-sub dep-project-count">${a?"":"可见 "}${t} 栋楼宇</span></span>`}function gd(e,t){const{projects:a,buildings:o}=e.tree,s=new Map;for(const l of o)s.set(l.projectId,(s.get(l.projectId)??0)+1);return Ol("项目",a.map(l=>({id:l.id,name:l.name,search:[l.name,l.projectType,mi(l)].filter(Boolean).join(" "),html:`<button type="button" class="dep-project-card" data-global-space-pick="project:${n(l.id)}">
      ${br(l,s.get(l.id)??0,e.hasFullSpatialInventory)}</button>`})),t)}function bd(e,t,a,o="cards"){const{tree:s,canEdit:l,caps:i}=e;if(s.projects.length===0)return rn(l,i.spatial,"layers","deployment",e.hasFullSpatialInventory);const d=s.projects.find(m=>m.id===e.activeProjectId);if(e.viewScope.level==="all-projects"||!d)return gd(e,o);const g=s.buildings.filter(m=>m.projectId===d.id);if(e.projectDrill==="building"||e.projectDrill==="floor"){const m=g.find(c=>c.id===e.activeBuildingId)??g[0]??null;if(!m)return cl(e,d,g,o);if(e.session.scope.deploymentAccess==="project-directory"){const c=e.sortedBuildingFloors(m.id),v=e.projectDrill==="floor"&&c.find(y=>y.id===e.activeFloorId),$=fi(d.name,m.name,v?v.name:void 0);if(v){const y=s.zones.filter(x=>x.floorId===v.id);return $+'<h3 class="dep-project-root-name">功能区</h3>'+(y.length?'<ul class="pacom-list">'+y.map(x=>"<li>"+n(x.name)+"</li>").join("")+"</ul>":'<p class="pacom-row-sub">暂无可访问的功能区。</p>')}return $+'<h3 class="dep-project-root-name">楼层</h3>'+(c.length?c.map(y=>'<button type="button" class="dep-project-card" data-drill-floor-btn="'+n(y.id)+'">'+n(y.name)+"</button>").join(""):'<p class="pacom-row-sub">暂无可访问的楼层。</p>')}if(e.projectDrill==="floor"){const c=e.sortedBuildingFloors(m.id),v=c.find($=>$.id===e.activeFloorId)??c[0]??null;if(v)return yd(e,d,m,c,v,t,a)}return hd(e,d,m)}return cl(e,d,g,o)}function hr(e,t,a){return a?e.managedFloorMode==="selected"?t.length?`指定楼层 · ${t.length>6?`${t.length} 个已建楼层`:t.map(o=>o.name).join("、")}`:"指定楼层 · 尚未添加":e.managedFloorMode?`整栋 · 地上 ${e.aboveFloors} 层${e.belowFloors>0?` · 地下 ${e.belowFloors} 层`:""}${e.hasRoof?" · 含 RF":""}`:`已建档 ${t.length} 层${t.some(o=>o.kind==="roof")?"（含 RF）":""} · 管理范围待确认`:`可见 ${t.length} 层${t.some(o=>o.kind==="roof")?"（含 RF）":""}`}function fi(e,t,a){return`<nav class="dep-project-location" aria-label="当前位置">
    <button type="button" class="dep-project-location-link" data-proj-drill="overview">${n(e)}</button>
    <span class="dep-project-location-sep" aria-hidden="true">›</span>
    ${a?`<button type="button" class="dep-project-location-link" data-proj-drill="building">${n(t)}</button><span class="dep-project-location-sep" aria-hidden="true">›</span><span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${n(a)}</span>`:`<span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${n(t)}</span>`}
  </nav>`}function cl(e,t,a,o){const{canEdit:s,caps:l}=e,i=s||!!e.session.scope.projectProfileWriteIds?.includes(t.id),d=nn(i,l.updateProject,"待项目编辑接口对接"),g=nn(s,l.spatial,"待后端空间建档接口对接"),m=nn(s,l.createBuilding,"暂不支持创建楼宇与楼层"),c=Kc(t),v=e.hasProjectMap&&t.location?.confirmed&&Lo(t.location)&&Jn(t.location.crs),$=mi(t),y=e.hasFullSpatialInventory,x=!s||!l.createBuilding,I=t.description?.trim(),f=c?`<a href="${n(c)}" target="_blank" rel="noopener noreferrer">查看地图</a>`:v?`<details data-recorded-map><summary>查看地图</summary><span role="status"></span><figure hidden>
        <img alt="${n(t.name)}项目位置"><span aria-hidden="true" class="reg-map-pin">${_e("map-pin",20)}</span>
        <figcaption class="reg-map-attribution"></figcaption></figure></details>`:"";return`
    <section class="dep-project-config dep-project-config--overview" aria-label="项目资料与楼宇">

      <div class="dep-project-strip">
        <div class="dep-project-summary-row"><div class="dep-project-strip-main">
          ${br(t,a.length,y)}
        </div>
        <button type="button" class="dep-project-location-link dep-directory-back" data-global-space-pick="all">${_e("chevron-left",14)} 全部项目</button>
        ${i?`<button type="button" class="pacom-btn" data-open-edit-proj="1" ${d}>${_e("pencil",16)} 编辑项目</button>`:""}
        </div>
        <details class="dep-project-record"><summary><span>项目资料</span>${_e("chevron-down",16)}</summary>
          <dl>${$||f||t.location?`<dt>项目地址</dt><dd>${n($)}${f}${t.location&&!t.location.confirmed?'<span class="pacom-row-sub">项目位置待核对</span>':""}</dd>`:""}
            <dt>项目时区</dt><dd>${t.timezone?n(Ql(t.timezone)):"尚未设置"}</dd>
            ${I?`<dt>项目说明</dt><dd class="dep-project-description">${n(I)}</dd>`:""}
          </dl></details>
      </div>
      ${a.length===0?`<section class="dep-first-project dep-first-building">
            <span class="dep-first-icon" aria-hidden="true">${_e("building-2",20)}</span>
            <h3>${y?"尚无楼宇":"暂无可访问的楼宇"}</h3>
            <p>${x?"请联系机构管理员核对楼宇访问范围。":y?"创建项目中的第一栋楼宇。":"可创建楼宇，或联系机构管理员核对现有楼宇的访问范围。"}</p>
            ${x?"":`<button type="button" class="pacom-btn" data-open-new-bld="1">${_e("plus",16)} 创建楼宇</button>`}
          </section>`:Ol("楼宇",a.map(p=>{const S=e.sortedBuildingFloors(p.id),L=p.managedFloorMode==="whole"&&y?hs(p,S):[],_=hr(p,S,y);return{id:p.id,name:p.name,search:[p.name,_].join(" "),html:`<button type="button" class="dep-project-card" data-drill-building="${n(p.id)}" aria-label="进入 ${n(p.name)} 楼层配置">
                <span class="dep-project-cover" aria-hidden="true">${p.imageUrl?`<img src="${n(p.imageUrl)}" alt="">`:_e("building-2",20)}</span>
                <span class="dep-project-root-copy"><strong class="dep-project-root-name">${n(p.name)}</strong>
                <span class="pacom-row-sub dep-project-address">${n(_)}</span></span></button>
                ${s?`<div class="dep-directory-actions">${L.length?`<button type="button" class="pacom-btn pacom-btn--ghost" data-fill-missing-floors="${n(p.id)}" ${g}>补齐 ${L.length} 个规划楼层</button>`:""}
                <button type="button" class="pacom-btn pacom-btn--ghost" data-edit-building="${n(p.id)}" ${g}>编辑</button></div>`:""}`}}),o,s?`<button type="button" class="pacom-btn" data-open-new-bld ${m}>${_e("plus",16)} 创建楼宇</button>`:"")}
    </section>
  `}function hd(e,t,a){const{canEdit:o,caps:s}=e,l=nn(o,s.spatial,"待后端空间建档接口对接"),i=e.sortedBuildingFloors(a.id),d=i.filter(f=>!f.plan),g=d.length,m=g===1?d[0]:null,c=i.filter(f=>e.tree.zones.filter(p=>p.floorId===f.id).length===0).length,v=e.hasFullSpatialInventory&&a.managedFloorMode==="whole"?hs(a,i):[],$=i.filter(f=>!f.areaSqm),y=$.filter(f=>f.kind==="above"?!0:f.kind==="below"?e.batchAreaIncludeBelow:f.kind==="roof"?e.batchAreaIncludeRoof:!1),x=e.floorListSearch.trim().toLowerCase(),I=i.filter(f=>{if(e.floorListFilter==="missing_plan"&&f.plan||e.floorListFilter==="missing_zone"&&e.tree.zones.filter(p=>p.floorId===f.id).length>0)return!1;if(x){const p=e.tree.zones.filter(S=>S.floorId===f.id).map(S=>S.name).join(" ");if(!`${f.name} ${p}`.toLowerCase().includes(x))return!1}return!0});return`
    <div class="dep-project-config dep-project-config--building">
    <div class="dep-drill-bar">
      <div class="dep-project-heading-copy">
        ${fi(t.name,a.name)}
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
                   ${$.length>0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-batch-fill-area="${n(a.id)}" ${l}>批量填面积</button>`:""}
                   ${i.length>0&&v.length>0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-fill-missing-floors="${n(a.id)}" ${l}>补齐缺失 ${v.length} 层</button>`:""}
                   ${i.length>0&&g===0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-open-batch-modal="1" ${l}>批量替换底图</button>`:""}
                 </div>`:""}
        </div>
        ${i.length?`<button type="button" class="pacom-btn" data-open-new-floor="1" ${l}>新增楼层</button>`:""}
        ${m?`<label class="pacom-btn pacom-btn--primary dep-project-upload" style="opacity:${!o||!s.spatial?"0.45":"1"};">
                 <span>上传 ${n(m.name)} 底图</span>
                 <input type="file" class="dep-project-file-input" name="singleMissingPlan_${n(m.id)}" accept="image/*" data-upload-floor="${n(m.id)}" ${l} />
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
                ${I.length===0?'<tr><td colspan="6"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>当前筛选无匹配楼层</strong><span>可切换回「全部」查看已建楼层。</span></div></td></tr>':I.map(f=>{const p=e.tree.zones.filter(S=>S.floorId===f.id);return`
                            <tr style="cursor:pointer;" data-drill-floor="${n(f.id)}">
                              <td>
                                <div style="display:inline-flex; align-items:center; gap:8px;">
                                  <span class="pacom-dot ${f.plan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                  <strong>${n(f.name)}</strong>
                                </div>
                              </td>
                              <td><span class="pacom-row-sub">${f.areaSqm?`${f.areaSqm} m²`:"—"}</span></td>
                              <td><div class="dep-project-boundary-summary">${f.managementBoundary?.mode==="partial"?`<span>部分区域</span><span class="pacom-row-sub">${n(f.managementBoundary.areaName)}</span>${In(f)?'<span class="pacom-badge pacom-badge--warning">边界待复核</span>':""}`:"<span>整层</span>"}</div></td>
                              <td>
                                <div style="display:inline-flex; align-items:center; gap:8px;">
                                  ${f.plan?`<button type="button" class="dep-floor-thumb" data-open-lightbox="1" data-lb-title="${n(a.name)} ${n(f.name)} 平面底图" data-lb-src="${n(f.plan.imageUrl)}" title="查看大图"><img src="${n(f.plan.imageUrl)}" alt="${n(f.name)}" /></button>
                                         <span class="pacom-badge ${e.planChangeAlerts[f.id]?"pacom-badge--warning":"pacom-badge--online"}">${e.planChangeAlerts[f.id]?"换图待核对":"已就绪"}</span>`:'<span class="pacom-badge pacom-badge--warning">待上传</span>'}
                                  <label class="pacom-btn pacom-btn--ghost pacom-btn--sm dep-project-upload" data-stop-row="1" style="opacity:${!o||!s.spatial?"0.45":"1"};">
                                    <span>${f.plan?"替换":"上传"}</span>
                                    <input type="file" class="dep-project-file-input" name="floorPlan_${n(f.id)}" accept="image/*" data-upload-floor="${n(f.id)}" ${l} />
                                  </label>
                                </div>
                              </td>
                              <td>
                                ${p.length>0?`<span>${p.length} 区</span> <span class="pacom-row-sub" style="margin-left:4px;">${n(p.slice(0,2).map(S=>S.name.replace(new RegExp(`^${f.name}\\s*`,"i"),"")).join("、"))}${p.length>2?"…":""}</span>`:'<span class="pacom-row-sub">未划分</span>'}
                              </td>
                              <td>
                                <div style="display:flex; justify-content:flex-end; gap:6px;">
                                  <button type="button" class="pacom-btn pacom-btn--sm" data-drill-floor-btn="${n(f.id)}">${o?"配置楼层":"查看楼层"}</button>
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
  `}function yd(e,t,a,o,s,l,i){const{canEdit:d,caps:g}=e,m=nn(d,g.spatial,"待后端空间建档接口对接"),c=nn(d,g.floorDocs,"待后端工程资料接口对接"),v=e.tree.zones.filter(S=>S.floorId===s.id),$=e.floorDocs.filter(S=>S.floorId===s.id),y=e.floorDevices.filter(S=>S.floorId===s.id),x=e.floorDeviceLoadState?.[s.id],I=ns(s.id,e.tree,e.session.scope,g.spatial,e.buildingDevicesByFloor.get(s.id),x),f=o.filter(S=>S.id!==s.id),p=d&&g.spatial;return`
    <div class="dep-project-config dep-project-config--floor">
    <div class="dep-drill-bar">
      <div class="dep-project-heading-copy">
        ${fi(t.name,a.name,s.name)}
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
    <div class="dep-plan-preview-box" ${p?`data-single-floor-drop="${n(s.id)}"`:""}>
      ${s.plan?`<div class="dep-plan-toolbar">
        <button type="button" class="dep-plan-tool-btn" data-open-lightbox="1" data-lb-title="${n(a.name)} ${n(s.name)} 平面底图" data-lb-src="${n(s.plan.imageUrl)}">查看大图</button>
        <label class="dep-plan-tool-btn dep-project-upload" style="opacity:${p?"1":"0.45"};">
          <span>替换底图</span>
          <input type="file" class="dep-project-file-input" name="floorPlanDrop_${n(s.id)}" accept="image/*" data-upload-floor="${n(s.id)}" ${m} />
        </label>
        ${s.managementBoundary?.mode==="partial"||v.some(S=>S.outline)?"":`<button type="button" class="dep-plan-tool-btn" style="color:var(--pacom-status-critical);" data-clear-floor-plan="${n(s.id)}" ${m}>移除底图</button>`}
      </div>`:""}
      ${s.plan?i(s):`<div class="dep-plan-empty-drop">
               <div class="dep-empty-icon">${_e("upload",20)}</div>
               <strong role="heading" aria-level="3" style="font-size:14px; color:var(--pacom-text-primary);">${n(s.name)} 尚未上传平面底图</strong>
               <span class="pacom-row-sub">${p?"拖拽图片到此处，或选择文件。支持 WebP / PNG / JPG。":d?"底图上传功能暂不可用。":"可由具有编辑权限的成员上传底图。"}</span>
               ${p?`<label class="pacom-btn pacom-btn--primary dep-project-upload">
                 <span>选择平面图文件</span>
                 <input type="file" class="dep-project-file-input" name="floorPlanEmpty_${n(s.id)}" accept="image/*" data-upload-floor="${n(s.id)}" ${m} />
               </label>`:""}
             </div>`}
    </div>

    ${s.plan?"":l(s)}
    </div>

    <section class="pacom-section">
      <div class="pacom-section-head">
        <h2 class="pacom-section-title">楼层属性与空间划分</h2>
        <span class="pacom-row-sub">${x?.state==="loaded"?`已关联 ${y.length} 台设备`:"设备清单待核实"} ｜ ${v.length} 个功能区</span>
      </div>
      <div class="pacom-settings-card">
        <div class="pacom-setting-row pacom-setting-row--end">
          <form data-save-floor="${n(s.id)}" style="display:flex; align-items:flex-end; gap:12px; flex-wrap:wrap; flex:1;">
            <label class="dep-field" style="width:120px;">
              <span class="dep-field-label">楼层名称</span>
              <input class="pacom-input" name="fName" value="${n(s.name)}" required ${m} />
            </label>
            <label class="dep-field" style="width:150px;">
              <span class="dep-field-label">建筑面积 (m²)</span>
              <input class="pacom-input" name="fArea" type="number" step="0.1" value="${n(s.areaSqm??"")}" placeholder="选填" ${m} />
            </label>
            <button type="submit" class="pacom-btn" ${m}>保存属性</button>
          </form>
          <button type="button" class="pacom-btn pacom-btn--danger" data-delete-floor="${n(s.id)}" ${I?`disabled title="${n(I)}"`:""}>删除楼层</button>
        </div>

        <div class="pacom-setting-row" style="justify-content:space-between; gap:12px;">
          <div style="display:flex; align-items:center; gap:8px;">
            <div class="pacom-tabs" role="tablist" aria-label="楼层附属配置">
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorDetailTab==="zones"}" data-floor-detail-tab="zones">功能区（${v.length}）</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorDetailTab==="docs"}" data-floor-detail-tab="docs">工程资料（${$.length}）</button>
            </div>
            ${kn("功能区与工程资料说明","功能区用于按办公区、实验区、会议室等逻辑范围归类设备与策略；跨楼层复用名称和类型，轮廓在各层图纸上分别绘制。")}
          </div>
          ${e.floorDetailTab==="zones"?v.length>0&&f.length>0?`<button type="button" class="pacom-btn" data-open-copy-zones="${n(s.id)}" ${m}>复用至其他层…</button>`:"":`<label class="pacom-btn" style="cursor:${!d||!g.floorDocs?"not-allowed":"pointer"}; opacity:${!d||!g.floorDocs?"0.45":"1"};">
                   <span>+ 关联文件</span>
                   <input type="file" name="attachDoc_${n(s.id)}" accept=".pdf,.xlsx,.xls,.csv,.doc,.docx,.dwg,.png,.jpg,.jpeg,.webp,.txt" data-attach-doc="${n(s.id)}" style="display:none;" ${c} />
                 </label>`}
        </div>

        ${e.floorDetailTab==="zones"?`
              ${v.length===0?`
                  <div class="pacom-setting-row" style="flex-direction:column; align-items:flex-start; gap:10px;">
                    <span class="pacom-row-sub">可用模板批量添加功能区名称，再在图上绘制轮廓。</span>
                    <div style="display:flex; flex-wrap:wrap; gap:8px;">
                      ${er.map(S=>`<button type="button" class="pacom-btn pacom-btn--sm" data-apply-zone-tpl="${n(S.key)}" data-tpl-floor="${n(s.id)}" ${m}>+ ${n(S.label)}</button>`).join("")}
                    </div>
                  </div>`:v.map(S=>e.editingZoneId===S.id?`
                            <form class="pacom-setting-row" style="gap:10px; justify-content:flex-start; align-items:flex-end;" data-save-edit-zone="${n(S.id)}" data-zone-floor="${n(s.id)}">
                              <label class="dep-field" style="width:220px;">
                                <span class="dep-field-label">功能区名称</span>
                                <input class="pacom-input" name="zName" maxlength="80" value="${n(S.name)}" required ${m} />
                              </label>
                              <label class="dep-field" style="width:140px;">
                                <span class="dep-field-label">空间类型</span>
                                <select class="pacom-select" name="zCat" ${m}>
                                  ${Object.keys(Vn).map(L=>`<option value="${L}" ${S.category===L?"selected":""}>${Vn[L]}</option>`).join("")}
                                </select>
                              </label>
                              <button type="submit" class="pacom-btn pacom-btn--primary" ${m}>保存</button>
                              <button type="button" class="pacom-btn" data-cancel-edit-zone="1">取消</button>
                            </form>`:`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">${n(S.name)} <span class="pacom-badge pacom-badge--neutral">${n(Vn[S.category]??S.category)}</span></span><span class="pacom-row-sub">${S.outline?Kn(S,s)?"轮廓待复核":"已绘制轮廓":"待绘制"}</span>
                              </div>
                              <div class="pacom-setting-control">
                                ${s.plan?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-zone-list-draw="${n(S.id)}" ${In(s)?'disabled title="请先复核管理边界"':m}>${S.outline?Kn(S,s)?"复核轮廓":"编辑轮廓":"绘制轮廓"}</button>`:""}
                                <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-zone="${n(S.id)}" ${m}>编辑资料</button>
                                <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-zone="${n(S.id)}" ${m}>删除</button>
                              </div>
                            </div>`).join("")}
              <form class="pacom-setting-row" style="gap:10px; justify-content:flex-start; align-items:flex-end;" data-add-zone="${n(s.id)}">
                <label class="dep-field" style="width:240px;">
                  <span class="dep-field-label">新增功能区</span>
                  <input class="pacom-input" name="zoneName" maxlength="80" placeholder="如：${n(s.name)} 东侧实验区" required ${m} />
                </label>
                <label class="dep-field" style="width:140px;">
                  <span class="dep-field-label">空间类型</span>
                  <select class="pacom-select" name="zoneCat" ${m}>
                    ${Object.keys(Vn).map(S=>`<option value="${S}">${Vn[S]}</option>`).join("")}
                  </select>
                </label>
                <button type="submit" class="pacom-btn" ${m}>+ 添加功能区</button>
              </form>`:$.length===0?'<div class="pacom-setting-row"><span class="pacom-row-sub">本层暂无关联竣工图纸或设备手册，可点击右上角「+ 关联文件」挂载。</span></div>':$.map(S=>`
                    <div class="pacom-setting-row">
                      <div class="pacom-setting-meta">
                        <span class="pacom-setting-title">${n(S.name)}</span>
                        <span class="pacom-row-sub">${n(S.boundScope)} · ${S.planVersion?`关联底图 v${S.planVersion}`:"未记录底图版本"} ｜ ${n(S.size)} ｜ ${n(S.updatedAt)}</span>
                      </div>
                      <div class="pacom-setting-control">
                        <select class="pacom-select" name="docCat_${n(S.id)}" data-doc-category="${n(S.id)}" aria-label="资料分类" style="width:108px;" ${nn(d,g.manageDocs,"待后端资料分类接口对接")}>
                          ${Pc.map(L=>`<option value="${L}" ${S.category===L?"selected":""}>${L}</option>`).join("")}
                        </select>
                        <button type="button" class="pacom-btn pacom-btn--sm" data-preview-doc="${n(S.id)}">${S.fileUrl?"打开":"查阅"}</button>
                        <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-doc="${n(S.id)}" ${nn(d,g.manageDocs,"待后端工程资料删除接口对接")}>删除</button>
                      </div>
                    </div>`).join("")}
      </div>
    </section>
    </div>
  `}function Wo(e,t,a){const o=e.projects.find(i=>i.id===t?.projectId);if(!o)return{level:"overview",projectId:(e.projects.find(d=>d.id===a)??e.projects[0])?.id??""};const s=e.buildings.find(i=>i.id===t?.buildingId&&i.projectId===o.id);if(!s||t?.level==="overview")return{level:"overview",projectId:o.id};const l=e.floors.find(i=>i.id===t?.floorId&&i.buildingId===s.id);return!l||t?.level!=="floor"?{level:"building",projectId:o.id,buildingId:s.id}:{level:"floor",projectId:o.id,buildingId:s.id,floorId:l.id}}function Rn(e,t){return e.querySelector(`[name="${t}"]`)?.value??""}function $d(e,t){const a=e.querySelector('[name="bFloorMode"]:checked')?.value;return{name:Rn(e,"bName"),area:Rn(e,"bArea"),stdFloorArea:Rn(e,"bStdFloorArea"),above:Rn(e,"bAbove"),below:Rn(e,"bBelow"),hasRoof:e.querySelector('[name="bRoof"]')?.checked??!1,floorMode:a==="whole"||a==="selected"?a:"",selectedFloors:Rn(e,"bSelectedFloors"),imageUrl:t}}function dl(e,t){const a=e.name.trim(),o=e.area.trim()?Number(e.area):null;if(!a||o!==null&&(!Number.isFinite(o)||o<0))return null;const s={};if(a!==t.name.trim()&&(s.name=a),o!==(t.areaSqm??null)&&(s.areaSqm=o),e.imageUrl&&e.imageUrl!==t.imageUrl&&(s.imageUrl=e.imageUrl),t.managedFloorMode!=="selected"&&(e.above!==String(t.aboveFloors)||e.below!==String(t.belowFloors)||e.hasRoof!==t.hasRoof)){const l=Number(e.above),i=Number(e.below);if(!e.above.trim()||!e.below.trim()||!Number.isInteger(l)||l<0||l>Xt.above||!Number.isInteger(i)||i<0||i>Xt.below||!(l||i||e.hasRoof))return null;l!==t.aboveFloors&&(s.aboveFloors=l),i!==t.belowFloors&&(s.belowFloors=i),e.hasRoof!==t.hasRoof&&(s.hasRoof=e.hasRoof)}return s}function po(e,t){e.selected=t,e.insertAfter=void 0;const a=e.vertices[t];a&&(e.cursor={...a})}function wd(e,{floor:t,zones:a}){const o=a.find(s=>s.id===e.id);return(!e.id||!!o)&&e.revision===(o?.revision??0)&&e.planVersion===t.plan?.planVersion&&e.boundaryRevision===(t.managementBoundary?.revision??0)}const Pn=e=>Math.round(Math.max(0,Math.min(1,e))*1e4)/1e4,Sd={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},Zo=e=>`left:${e.x*100}%;top:${e.y*100}%`;function xd(){const e=new Map,t=new Map;function a(l,i){if(!l.plan)return;const d=structuredClone(i?.outline?.vertices??[]);e.set(l.id,{id:i?.id,name:i?.name??"",category:i?.category??"office",revision:i?.revision??0,planVersion:l.plan.planVersion,boundaryRevision:l.managementBoundary?.revision??0,vertices:d,history:[],selected:-1,cursor:d.at(-1)??{x:.5,y:.5},saving:!1,error:""}),i&&t.set(l.id,i.id)}function o(l){const{floor:i,zones:d,devices:g,canWrite:m}=l;if(!i.plan)return"";const c=e.get(i.id),v=c&&m(c.id)?c:void 0,$=d.find(S=>S.id===t.get(i.id)),y=In(i),x=!!(v&&(v.conflict||!wd(v,l))),I=!!v&&!x,f=d.filter(S=>S.outline).length,p=v?.saving?" disabled":"";return`<section class="dep-zone-studio" data-zone-workspace="${n(i.id)}" aria-label="楼层功能区图纸">
      <div class="dep-zone-tools">
        ${v?`<strong role="heading" aria-level="3">${v.id?"编辑功能区":"绘制功能区"}</strong>`:`${d.length>6?'<input class="pacom-input" type="search" placeholder="搜索功能区" aria-label="搜索本层功能区" data-zone-search>':""}<label class="dep-zone-choice">功能区
          <select class="pacom-select" data-zone-choice>
            <option value="">全部功能区（${d.length}）</option>
            ${d.map(S=>`<option value="${n(S.id)}"${S.id===$?.id?" selected":""}>${n(S.name)}${S.outline?Kn(S,i)?" · 待复核":"":" · 待绘制"}</option>`).join("")}
          </select></label>
          ${$&&m($.id)?`<button type="button" class="pacom-btn" data-zone-edit${y?" disabled":""}>${$.outline?Kn($,i)?"复核轮廓":"编辑轮廓":"绘制轮廓"}</button>
            <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-remove>删除功能区</button>`:""}
          ${m()?`<button type="button" class="pacom-btn" data-zone-new${y?" disabled":""}>绘制功能区</button>`:""}`}
      </div>
      ${I?`<div class="dep-zone-tools">
        <label class="dep-boundary-field"><span>功能区名称</span><input class="pacom-input" maxlength="80" data-zone-name value="${n(v.name)}"${p}></label>
        <label class="dep-boundary-field"><span>空间类型</span><select class="pacom-select" data-zone-type${p}>${Object.entries(Vn).map(([S,L])=>`<option value="${S}"${v.category===S?" selected":""}>${L}</option>`).join("")}</select></label>
      </div>`:""}
      <div class="dep-zone-paper"><div class="dep-zone-image">
        <img src="${n(i.plan.imageUrl)}" alt="${n(i.name)} 平面底图" draggable="false">
        ${ui(i,d,{selectedId:$?.id,omitId:I?v.id:void 0,action:v?void 0:"pick-zone",labels:!v})}
        ${g.filter(S=>S.floorId===i.id&&S.planPoint).map(S=>`<span class="dep-zone-device" data-zone-device="${n(S.id)}" style="${Zo(S.planPoint)}" title="${n(S.name)}"></span>`).join("")}
        ${I?`<div class="dep-zone-draw" data-zone-canvas tabindex="0" aria-label="功能区图纸。方向键移动光标，回车落点。">
          <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true"><polygon class="plan-zone-shape is-selected" data-zone-line /></svg>
          <div data-zone-handles aria-hidden="true"></div><span class="dep-zone-cursor" data-zone-cursor></span>
        </div>`:""}
      </div></div>
      ${x?`<p role="status">图纸、边界或功能区已更新。请重新载入后核对轮廓。</p>
        <div class="dep-zone-tools"><button type="button" class="pacom-btn" data-zone-reload>载入最新图纸</button><button type="button" class="pacom-btn" data-zone-cancel>取消</button></div>`:""}
      ${I?`<p class="pacom-row-sub">沿边线依次点选顶点。可拖动顶点，或选中顶点后在图上点选新位置。键盘用方向键移动，回车落点。</p>
        <div class="dep-zone-tools">
          <select class="pacom-select" data-zone-vertex aria-label="选择要编辑的顶点"${p}></select>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-insert${p}>在其后加点</button>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-drop-vertex${p}>删除顶点</button>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-undo${p}>撤销</button>
          <span class="pacom-row-sub" data-zone-count aria-live="polite"></span>
        </div>
        <p class="dep-boundary-error" role="status" data-zone-error></p>
        <div class="dep-zone-tools dep-zone-commit"><button type="button" class="pacom-btn" data-zone-cancel${p}>取消</button>
          <button type="button" class="pacom-btn pacom-btn--primary" data-zone-save>${v.saving?"保存中…":"保存功能区"}</button></div>`:!x&&(y||f<d.length)?`<p class="pacom-row-sub">${y?"请先在管理边界中复核新图纸，再编辑功能区。":`本层有 ${d.length-f} 个功能区待绘制。`}</p>`:""}
    </section>`}function s(l,i,d){const{floor:g,zones:m}=i,c=l.querySelector("[data-zone-workspace]");if(!c||c.dataset.zoneWorkspace!==g.id)return;const v=O=>c.querySelector(O),$=O=>{c.isConnected&&(c.outerHTML=o(i),s(l,i,d),l.querySelector(O)?.focus())},y=O=>{t.set(g.id,O),$("[data-zone-choice]")};v("[data-zone-search]")?.addEventListener("input",O=>{const P=O.currentTarget.value.trim().toLowerCase();c.querySelectorAll("[data-zone-choice] option").forEach(G=>{G.hidden=!!G.value&&!G.text.toLowerCase().includes(P)})}),v("[data-zone-choice]")?.addEventListener("change",O=>y(O.currentTarget.value)),c.querySelectorAll("[data-pick-zone]").forEach(O=>O.addEventListener("click",()=>y(O.dataset.pickZone)));const x=m.find(O=>O.id===t.get(g.id));v("[data-zone-new]")?.addEventListener("click",()=>{a(g),$("[data-zone-name]")}),v("[data-zone-edit]")?.addEventListener("click",()=>{a(g,x),$("[data-zone-name]")}),v("[data-zone-remove]")?.addEventListener("click",()=>{x&&d.remove(x)}),v("[data-zone-cancel]")?.addEventListener("click",()=>{e.delete(g.id),$("[data-zone-choice]")}),v("[data-zone-reload]")?.addEventListener("click",async()=>{e.delete(g.id),await d.reload()});const I=e.get(g.id),f=v("[data-zone-canvas]");if(!I||!f)return;const p=I,S=v("[data-zone-vertex]"),L=v("[data-zone-save]"),_=v("[data-zone-name]"),K=v("[data-zone-type]"),Y=v("[data-zone-drop-vertex]"),Q=v("[data-zone-insert]"),oe=v("[data-zone-undo]"),V=v("[data-zone-handles]"),se=v("[data-zone-line]"),ve=v("[data-zone-cursor]"),Le=v("[data-zone-error]"),ue=v("[data-zone-count]");function je(O){se.setAttribute("points",oi(O)),V.innerHTML=O.map((P,G)=>`<i class="dep-zone-handle${G===p.selected?" is-selected":""}" style="${Zo(P)}"></i>`).join(""),ve.style.cssText=Zo(p.cursor)}function Ne(){je(p.vertices);const O=p.insertAfter===void 0?"新增顶点":`在顶点 ${p.insertAfter+1} 后新增`;S.innerHTML=`<option value="-1">${O}</option>`+p.vertices.map((G,ye)=>`<option value="${ye}">顶点 ${ye+1}</option>`).join(""),S.value=String(p.selected),Y.disabled=p.saving||p.selected<0,Q.disabled=Y.disabled||p.vertices.length>=bo,oe.disabled=p.saving||!p.history.length,ue.textContent=`${p.vertices.length} 个顶点`;const P=Fr(g,m,p.vertices,p.id);Le.textContent=p.error||(p.vertices.length>=3?P:""),Le.hidden=!Le.textContent,L.disabled=p.saving||!p.name.trim()||!!P}function de(O,P){p.history.push(p.vertices),p.vertices=O,po(p,P),p.error="",Ne()}function ke(O){if(!p.saving)if(p.cursor=O,p.selected>=0){const P=p.vertices[p.selected];(P.x!==O.x||P.y!==O.y)&&de(p.vertices.map((G,ye)=>ye===p.selected?O:G),p.selected)}else if(p.vertices.length<bo){const P=[...p.vertices];P.splice(p.insertAfter===void 0?P.length:p.insertAfter+1,0,O),de(P,-1)}else p.error=`最多可绘制 ${bo} 个顶点。`,Ne()}const z=O=>{const P=f.getBoundingClientRect();return{x:Pn((O.clientX-P.left)/P.width),y:Pn((O.clientY-P.top)/P.height)}};let q;f.addEventListener("pointerdown",O=>{if(O.button!==0||p.saving||q)return;O.preventDefault(),f.focus({preventScroll:!0});const P=z(O),G=f.getBoundingClientRect();let ye=-1,Me=O.pointerType==="touch"?13:8;p.vertices.forEach((ne,W)=>{const ee=Math.hypot((P.x-ne.x)*G.width,(P.y-ne.y)*G.height);ee<Me&&(ye=W,Me=ee)}),ye>=0&&po(p,ye),q={id:O.pointerId,vertex:ye,x:O.clientX,y:O.clientY},f.setPointerCapture(O.pointerId),Ne()}),f.addEventListener("pointermove",O=>{if(q?.id!==O.pointerId||q.vertex<0)return;const P=z(O);je(p.vertices.map((G,ye)=>ye===q.vertex?P:G))}),f.addEventListener("pointerup",O=>{if(q?.id!==O.pointerId)return;const P=Math.hypot(O.clientX-q.x,O.clientY-q.y)>2;q.vertex<0||P?ke(z(O)):Ne(),q=void 0}),f.addEventListener("pointercancel",()=>{q=void 0,Ne()}),f.addEventListener("keydown",O=>{if(p.saving)return;const P=Sd[O.key];if(P){O.preventDefault();const G=O.shiftKey?.05:.01;p.cursor={x:Pn(p.cursor.x+P[0]*G),y:Pn(p.cursor.y+P[1]*G)},ve.style.cssText=Zo(p.cursor)}else(O.key==="Enter"||O.key===" ")&&(O.preventDefault(),ke({...p.cursor}))}),S.addEventListener("change",()=>{po(p,Number(S.value)),Ne(),f.focus()}),_.addEventListener("input",()=>{p.name=_.value,Ne()}),K.addEventListener("change",()=>{p.category=K.value}),Q.addEventListener("click",()=>{const O=p.selected,P=p.vertices[O],G=p.vertices[(O+1)%p.vertices.length];po(p,-1),p.insertAfter=O,p.cursor={x:Pn((P.x+G.x)/2),y:Pn((P.y+G.y)/2)},Ne(),f.focus()}),Y.addEventListener("click",()=>{de(p.vertices.filter((O,P)=>P!==p.selected),-1),f.focus()}),oe.addEventListener("click",()=>{p.vertices=p.history.pop(),po(p,-1),p.error="",Ne(),f.focus()}),L.addEventListener("click",async()=>{if(!(L.disabled||p.saving)){p.saving=!0;for(const O of c.querySelectorAll("input,select,button"))O.disabled=!0;L.textContent="保存中…";try{const O=await d.save({id:p.id,name:p.name.trim(),category:p.category,floorId:g.id,expectedRevision:p.revision,drawing:{vertices:structuredClone(p.vertices),expectedPlanVersion:p.planVersion,expectedBoundaryRevision:p.boundaryRevision}});e.get(g.id)===p&&e.delete(g.id),t.set(g.id,O.id),d.saved(O)}catch(O){p.saving=!1,p.conflict=[404,409,412].includes(Number(O?.status))||/^(404|409|412) /.test(String(O instanceof Error?O.message:O)),p.error=(O instanceof Error?O.message:String(O)).replace(/^\d{3} [A-Z_]+: /,""),c.isConnected?$(p.conflict?"[data-zone-reload]":"[data-zone-name]"):l.querySelector("[data-zone-workspace]")?.dataset.zoneWorkspace===g.id&&await d.reload()}}}),Ne()}return{render:o,bind:s,open(l,i){e.has(l.id)||a(l,i)},removed(l,i){e.get(l)?.id===i&&e.delete(l),t.get(l)===i&&t.delete(l)}}}const Go=e=>Math.round(Math.max(0,Math.min(1,e))*1e4)/1e4;function yr(e,t){const a=e.map(({x:i,y:d})=>`${i*1e3},${d*1e3}`).join(" "),o=e.length>=3?`<polygon class="dep-boundary-outline" points="${a}"/>`:`<polyline class="dep-boundary-outline" points="${a}"/>`,s=e.map(({x:i,y:d})=>`<circle class="dep-boundary-vertex" cx="${i*1e3}" cy="${d*1e3}" r="7" />`).join(""),l=t?`<circle class="dep-boundary-cursor" cx="${t.x*1e3}" cy="${t.y*1e3}" r="12" />`:"";return o+s+l}function os(e){return!e.saving&&(e.mode==="whole"||e.areaName.trim().length>0&&e.areaName.trim().length<=80&&Ws(e.vertices))}function pl(e){const t=e.managementBoundary,a=t?.mode==="partial"?structuredClone(t.vertices):[];return{expectedPlanVersion:e.plan?.planVersion??0,expectedBoundaryRevision:t?.revision??0,mode:e.plan?"partial":"whole",areaName:t?.mode==="partial"?t.areaName:"",vertices:structuredClone(a),saving:!1,error:""}}function $r(e,t){return t.expectedPlanVersion===(e.plan?.planVersion??0)&&t.expectedBoundaryRevision===(e.managementBoundary?.revision??0)}function kd(e,t){if(!$r(e,t))return`<div class="dep-boundary-editor">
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
  </div>`}function Id(){const e=new Map;function t(o,s){const l=o.managementBoundary,i=s?e.get(o.id):void 0,d=In(o),g=l?.mode==="partial"?`${l.areaName} · 部分区域${d?" · 待复核":""}`:"整层";return`<section class="pacom-settings-card dep-boundary-panel" data-floor-management-boundary="${n(o.id)}" data-boundary-plan-version="${o.plan?.planVersion??0}" data-boundary-revision="${l?.revision??0}" aria-label="管理边界">
      <div class="dep-boundary-heading">
        <div>
          <h3>管理边界</h3>
          <p class="pacom-row-sub">${n(g)}</p>
        </div>
        ${!i&&s&&o.plan?`<button type="button" class="pacom-btn" data-boundary-open>${d?"复核边界":"设置边界"}</button>`:""}
      </div>
      ${o.plan?"":'<p class="pacom-row-sub">上传楼层图后可设置部分区域。</p>'}
      ${d&&!i?'<p class="pacom-row-sub">图纸已更换，复核前暂停设备与灯点落图。</p>':""}
      ${i?kd(o,i):""}
    </section>`}function a(o,s,l,i){const d=o.querySelector("[data-floor-management-boundary]");if(!d||d.dataset.floorManagementBoundary!==s.id||!l)return;function g(_){d?.isConnected&&(d.outerHTML=t(s,l),a(o,s,l,i),_&&o.querySelector(_)?.focus())}d.querySelector("[data-boundary-open]")?.addEventListener("click",()=>{e.set(s.id,pl(s)),g("[data-boundary-mode]")}),d.querySelector("[data-boundary-reset]")?.addEventListener("click",()=>{e.set(s.id,pl(s)),g("[data-boundary-mode]")}),d.querySelector("[data-boundary-cancel]")?.addEventListener("click",()=>{e.delete(s.id),g("[data-boundary-open]")});const m=e.get(s.id);if(!m||!$r(s,m))return;const c=m,v=d.querySelector("[data-boundary-canvas]"),$=d.querySelector("[data-boundary-save]"),y=d.querySelector("[data-boundary-undo]"),x=d.querySelector("[data-boundary-count]"),I=d.querySelector("[data-boundary-error]");let f=c.vertices.at(-1)??{x:.5,y:.5},p=!1;function S(){v&&(v.innerHTML=yr(c.vertices,p?f:void 0)),$&&($.disabled=!os(c)),y&&(y.disabled=!c.vertices.length||c.saving),x&&(x.textContent=`${c.vertices.length} 个顶点`),I&&(I.textContent=c.error,I.hidden=!c.error)}function L(_){c.saving||(c.vertices.length>=bo?c.error=`边界最多可添加 ${bo} 个顶点。`:(c.vertices.push(_),c.error=c.vertices.length>=3&&!Ws(c.vertices)?"边线交叉、重合或无法围成有效区域。请撤销上一步或继续调整。":""),S())}d.querySelector("[data-boundary-mode]")?.addEventListener("change",_=>{c.mode=_.currentTarget.value==="whole"?"whole":"partial",c.error="",g("[data-boundary-mode]")}),d.querySelector("[data-boundary-name]")?.addEventListener("input",_=>{c.areaName=_.currentTarget.value,$&&($.disabled=!os(c))}),d.querySelector("[data-boundary-redraw]")?.addEventListener("click",()=>{c.vertices=[],c.error="",S(),v?.focus()}),y?.addEventListener("click",()=>{c.vertices.pop(),c.error=c.vertices.length>=3&&!Ws(c.vertices)?"请继续调整边界顶点。":"",S(),y.disabled&&v?.focus()}),v?.addEventListener("click",_=>{const K=v.getBoundingClientRect();!K.width||!K.height||(f={x:Go((_.clientX-K.left)/K.width),y:Go((_.clientY-K.top)/K.height)},L(f))}),v?.addEventListener("focus",()=>{p=!0,S()}),v?.addEventListener("blur",()=>{p=!1,S()}),v?.addEventListener("keydown",_=>{if(c.saving)return;if(_.key==="Enter"||_.key===" "){_.preventDefault(),L({...f});return}const Y={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[_.key];if(!Y)return;_.preventDefault();const Q=_.shiftKey?.05:.01;f={x:Go(f.x+Y[0]*Q),y:Go(f.y+Y[1]*Q)},S()}),$?.addEventListener("click",async()=>{if(!os(c))return;c.saving=!0,g();let _;try{_=await i({floorId:s.id,expectedPlanVersion:c.expectedPlanVersion,expectedBoundaryRevision:c.expectedBoundaryRevision,boundary:c.mode==="whole"?{mode:"whole"}:{mode:"partial",areaName:c.areaName.trim(),vertices:structuredClone(c.vertices)}}),e.get(s.id)===c&&e.delete(s.id)}catch(V){c.error=(V instanceof Error?V.message:String(V)).replace(/^\d{3} [A-Z_]+: /,""),c.saving=!1}const K=o.querySelector("[data-floor-management-boundary]");if(!K||K.dataset.floorManagementBoundary!==s.id)return;const Y=Number(K.dataset.boundaryPlanVersion),Q=Number(K.dataset.boundaryRevision);if(Y!==c.expectedPlanVersion||Q!==c.expectedBoundaryRevision&&Q!==_?.managementBoundary?.revision)return;const oe=_??s;K.outerHTML=t(oe,l),a(o,oe,l,i),o.querySelector(_?"[data-boundary-open]":"[data-boundary-save]")?.focus()})}return{render:t,bind:a}}function ul(e,t){const a=t?`${t}：`:"",{status:o,detail:s}=ha(e);return o==="forbidden"?{state:"forbidden",message:`${a}无权查看设备列表（403）`}:{state:"error",message:`${a}设备列表加载失败：${s}`}}function Ya(e,t,a){return e?t?"":`disabled title="${n(a)}"`:'disabled title="当前角色为只读权限"'}function Bs(){return{imageSequence:0,readingImage:!1,saving:!1}}const jd="pacom.web.deployState.v2";function Ed(e){try{if(na.tab){const t=na.tab.getItem(e);if(t)return JSON.parse(t)}}catch{}return{}}async function Ld(e,t,a,o,s,l=new Map){let i=a;const d=zc(t),g=pi(e),m=Id(),c=xd(),v=[jd,t.mode,t.getActiveOrganizationId?.()||i.orgId||"",i.userId].map(encodeURIComponent).join(":"),$=Ed(v),y=new URLSearchParams(window.location.hash.split("?")[1]??""),x=y.get("sec"),I=y.get("floor");let f=x?x==="floorplan"||x==="devices"?"device_marking":x==="inventory"?"device_list":x==="groups"?"device_groups":x==="network"||x==="network_topo"?"device_network":x==="connections"?"connections":x==="overview"||x==="acceptance"?"acceptance":"project_config":$.activeNav??"project_config";const p=i.scope.deploymentAccess==="project-directory";p&&(f="project_config");let S=x==="floors"?"floor":x==="buildings"?"building":!x&&$.projectDrill?$.projectDrill:"overview",L=ln();const _=Xn();let K;const Y=new Map;for(const[j,C]of Object.entries($.directories??{}))!C||!["cards","list","map"].includes(C.mode)||typeof C.query!="string"||!["default","name","reverse"].includes(C.sort)||Y.set(j,{mode:C.mode,query:C.query,sort:C.sort,selectedId:typeof C.selectedId=="string"?C.selectedId:void 0,scrollTop:Number.isFinite(C.scrollTop)?C.scrollTop:0});let Q=!0,oe,V,se=!1,ve=!0,Le=f;const ue=[v,i.orgId??"","created-project"].map(encodeURIComponent).join(":");let je,Ne=!1,de="";try{const j=JSON.parse(na.tab.getItem(ue)??"null");typeof j?.id=="string"&&typeof j.name=="string"&&(je=j)}catch{}let ke=je?{projects:[],buildings:[],floors:[],zones:[]}:await t.getSpatialTree(),z=Ha(ke,i.scope);function q(j,C){const{scope:xe}=i;if(p||i.role!=="org_admin"||xe.allowedZoneIds?.length)return!1;const te=new Set(xe.allowedProjectIds),Ze=new Set(xe.allowedBuildingIds),ut=new Set(xe.allowedFloorIds);if(!j&&!C&&ke.projects.some(Ke=>!te.has(Ke.id)))return!1;const yt=ke.buildings.filter(Ke=>(!j||Ke.id===j)&&(!C||Ke.projectId===C));if(yt.some(Ke=>!te.has(Ke.projectId)||!Ze.has(Ke.id)))return!1;const Qe=new Set(yt.map(Ke=>Ke.id));return ke.floors.every(Ke=>!Qe.has(Ke.buildingId)||ut.has(Ke.id))}function O(){const j=new Set(z.floors.map(C=>C.id));for(const C of l.keys())(!i.scope.canEditDeployment||!j.has(C))&&l.delete(C)}O();let P=[];const G=new Map;let ye={},Me={};const ne=new Map;let W=[],ee={};const Ve=()=>({version:0,dirty:!0,lastSyncedAt:null});let $e=Ve(),Z={};const M=new Map,fe=new Set,Re=new Set,re=new Set;let Ce=[],we=[],Xe=[],We=new Set,Pe=[],Be={},B={},N={},D={},Ie=new Set;const F=new Map;let ae=0,Ge=!1;const ot=y.get("scope"),Je=Zr()?L.level==="all-projects"?L:{level:"project",projectId:L.projectId}:void 0,$t=ot?ii(ot):Je??$.workScope,w=$t&&$t.level!=="all-projects"&&!z.projects.some(j=>j.id===$t.projectId)?{level:"all-projects"}:$t;L=Ga(z,w,$.activeProjectId);const E=$.reviewScope,R=L.level!=="all-projects"&&E&&E.level!=="all-projects"&&E.projectId===L.projectId;let T=!ot&&R?Ga(z,E):L;(f==="connections"||f==="acceptance")&&(L=T),!ot&&!I&&f==="project_config"&&!x&&$.projectLocation?.projectId!==(L.level==="all-projects"?"":L.projectId)&&(S="overview");const me=L.level!=="all-projects"?L.projectId:"",Ee=L.level==="building"||L.level==="floor"?L.buildingId:"",ze=L.level==="floor"?L.floorId:"",Ue=I?z.floors.find(j=>j.id===I):null,ct=Ue?z.buildings.find(j=>j.id===Ue.buildingId):null,ft=!!(I&&(!ct||!z.projects.some(j=>j.id===ct.projectId)));ft&&(f="project_config",S="overview");let qe=ft?"":ct?.projectId??me,ge=(ft?void 0:ct?.id)??(Ee&&z.buildings.some(j=>j.id===Ee&&j.projectId===qe)?Ee:$.activeBuildingId&&z.buildings.some(j=>j.id===$.activeBuildingId&&j.projectId===qe)?$.activeBuildingId:z.buildings.find(j=>j.projectId===qe)?.id??""),Oe=(ft?void 0:Ue?.id)??(ze&&z.floors.some(j=>j.id===ze&&j.buildingId===ge)?ze:$.activeFloorId&&z.floors.some(j=>j.id===$.activeFloorId&&j.buildingId===ge)&&S==="floor"&&f==="project_config"?$.activeFloorId:"");Ue&&ct&&!ft&&(L={level:"floor",projectId:ct.projectId,buildingId:ct.id,floorId:Ue.id},(f==="connections"||f==="acceptance")&&(T=L)),!ft&&typeof history<"u"&&history.state?.deploymentScopeRoute===window.location.hash&&on(L);let vt="all",wt="",Jt=$.projectLocation;const Nt=new Map;let Kt,_t,zt=!1,ca=!1,Ea=!1,_a=!1,Pt=y.get("tab")==="docs"?"docs":"zones",Vt=null,Fa="device",La="",ma="",Mt="all",da=!1,Bt=!1,ea="binding",ht=null,H=null;const be=new Map;let ie=!1,le=!1,X=1,b=0,h=0,J=y.get("tab")==="topology"?"topology":"list",ce="",pe=null,Te="",Ye="all",st="all",pt="mesh",tt=[],he=y.get("tab")==="topology"?"topology":"list",at="",et="all",rt=null,gt=null,fa=null,ia=!1,Qn=y.get("tab")==="history"?"history":"checks",vi="all",pa=null,Ot="",Zt=null,jn=!je&&y.get("new")==="project"&&i.scope.canEditDeployment&&d.spatial;if(y.has("new")){const j=new URL(window.location.href);y.delete("new");const C=y.toString();j.hash="deployment"+(C?"?"+C:""),history.replaceState(history.state,"",j)}let cn=jn?Rs():void 0,En;jn&&(f="project_config",S="overview");let Ct=Bs(),eo=!1,Co=!1,Da=null,Wa=null,qo=!1,$s=null,dn=!1,to=!1,va=[],pn=!1,ao=[];const no=$.markingOrigin;if(f==="device_marking"&&(!x||I===$.activeFloorId)&&no?.userId===i.userId&&no.orgId===t.getActiveOrganizationId?.()&&no.level==="floor"&&no.projectId===qe){const j=Wo(z,no,qe),C=z.floors.find(xe=>xe.id===j.floorId&&i.scope.allowedFloorIds.includes(xe.id));C&&(Zt={nav:"project_config",label:`${C.name} 配置`,projectOrigin:j})}let oo=null,Ta=new Set,Ln=null,Ao=!1,Gt=null,so=null,Cn=null,un=!1,io="",ws=0,Ss,Mo;const _o=new Set,qn=new Set;let Ft=null,An=!1,lo="",Fo=null,ta=null,za=null,xt="",aa="",mn,Za=null;function Yt(j){aa="",Za=null,f==="device_marking"?(ma=j,xt=""):(xt=j,ma="")}function It(j,C=null){xt="",ma="",aa=sa(j),Za=C}let Dt=!1,xs;function gi(){if(f==="project_config"&&(Jt=qe?Wo(z,{level:S,projectId:qe,buildingId:ge,floorId:Oe},qe):void 0),e.isConnected&&window.location.hash.split("?")[0]==="#deployment"&&typeof history<"u"){const j={project_config:S==="building"?"buildings":S==="floor"?"floors":"projects",device_marking:"floorplan",device_list:"inventory",device_groups:"groups",device_network:"network",connections:"connections",acceptance:"acceptance"},C=new URLSearchParams({sec:j[f]});L.level==="floor"?C.set("floor",L.floorId):C.set("scope",ra(L)),S==="floor"&&f==="project_config"&&Pt==="docs"&&C.set("tab","docs"),(f==="device_list"&&J==="topology"||f==="connections"&&he==="topology")&&C.set("tab","topology"),f==="acceptance"&&Qn==="history"&&C.set("tab","history");const xe="#deployment?"+C;xe!==xs&&xe!==window.location.hash&&(xs?history.pushState({...history.state,deploymentScopeRoute:xe},"",xe):history.replaceState(history.state,"",xe)),xs=xe}try{na.tab&&na.tab.setItem(v,JSON.stringify({directories:Object.fromEntries(Y),activeNav:f,projectDrill:S,activeProjectId:qe,activeBuildingId:ge,activeFloorId:Oe,projectLocation:Jt,workScope:L,reviewScope:T,markingOrigin:f==="device_marking"&&Zt?.projectOrigin?{...Zt.projectOrigin,userId:i.userId,orgId:t.getActiveOrganizationId?.()}:void 0}))}catch{}}function ua(j){if(!j){H=null;return}const C=be.get(j.id);if(C){H={...C.draft};return}const xe=P.filter(te=>te.category==="gateway");H={deviceId:j.id,gatewayId:j.hardwareBinding?.gatewayId??(j.category==="gateway"?j.id:xe[0]?.id??""),protocol:j.hardwareBinding?.protocol??ai[0],networkAddress:j.hardwareBinding?.networkAddress??"",portOrChannel:j.hardwareBinding?.portOrChannel??"",modbusUnitId:String(j.hardwareBinding?.modbusUnitId??""),physicalInstalled:j.physicalInstalled}}function $a(j){return[...z.floors.filter(C=>C.buildingId===j)].sort((C,xe)=>Ho(xe.name)-Ho(C.name))}function ks(j){if(!j)return"未分配功能区";const C=z.zones.find(te=>te.id===j);if(!C)return j;const xe=z.floors.find(te=>te.id===C.floorId);return xe?C.name.replace(new RegExp(`^${xe.name}\\s*`,"i"),""):C.name}function bi(){(e.querySelector("[data-open-batch-modal]")??e.querySelector("[data-toggle-l2-more], [data-project-building-more], [data-bld-more]"))?.focus()}function Do(){ta&&(eo||Wa)?ta=null:bt()}function bt(){if(!(pn||Ct.saving)){if(Ft){const j=Ft.batch.id;queueMicrotask(()=>e.querySelector(`[data-open-snapshot="${CSS.escape(j)}"]`)?.focus({preventScroll:!0}))}dn&&(va=[],ao=[],queueMicrotask(bi)),Ot="",jn=!1,cn=void 0,Ct=Bs(),eo=!1,Co=!1,Da=null,Wa=null,qo=!1,$s=null,dn=!1,oo=null,Ln=null,Ao=!1,Gt=null,so=null,Cn=null,un=!1,ws++,Ss=void 0,Ft=null,An=!1,lo="",Fo=null,ta=null}}function Sr(){return!!(jn||eo||Co||Wa||qo||dn||oo||Ln||Ao||Gt||so||un||Ft||Fo||ta)}function To(){if(f==="connections"||f==="acceptance"){L=T=Ga(z,T,qe);return}if(f==="project_config"){if(!qe){L={level:"all-projects"},S="overview";return}const j=Wo(z,{level:S,projectId:qe,buildingId:ge,floorId:Oe},qe);j.level==="floor"?L={level:"floor",projectId:j.projectId,buildingId:j.buildingId,floorId:j.floorId}:j.level==="building"?L={level:"building",projectId:j.projectId,buildingId:j.buildingId}:L=Ga(z,void 0,j.projectId)}else L=Ga(z,L,qe)}function wa(j){const C=z.floors.find(Ze=>Ze.id===j);if(!C)return;Oe&&Oe!==C.id&&(ht?F.set(Oe,{selectedId:ht,drawerOpen:Bt,drawerTab:ea}):F.delete(Oe)),Oe=C.id,ge=C.buildingId;const xe=z.buildings.find(Ze=>Ze.id===C.buildingId);xe&&(qe=xe.projectId,L={level:"floor",projectId:xe.projectId,buildingId:xe.id,floorId:C.id});const te=F.get(C.id);te?(ht=te.selectedId,Bt=te.drawerOpen,ea=te.drawerTab):(ht=null,Bt=!1),le=!1,Vt=null,X=1,b=0,h=0}function ro(){if(f!=="project_config")return;const j=S==="building"?ge:S==="overview"?qe||"all":"",C=e.querySelector("#deployment-content");if(j&&C){Nt.set(j,C.scrollTop);const xe=Y.get(ra(L));xe&&(xe.scrollTop=C.scrollTop)}}function hi(j){if(!j&&L.level==="all-projects"){qe=ge=Oe="",S="overview";return}const C=Wo(z,j,qe);qe=C.projectId,ge=C.buildingId??"",Oe=C.floorId??"",S=C.level,_t=C.level==="floor"?{selector:"[data-jump-floor-marking]"}:C.level==="building"?{selector:"[data-project-location-current]",scrollTop:Nt.get(ge)}:{selector:"[data-project-config-heading]",scrollTop:Nt.get(qe)}}async function qt(){if(p)return;const j=++ae,C=Oe;if(!C){P=[],W=[],ee={},$e=Ve(),Ce=[],we=[];return}let xe=null;const te=[],Ze=(De,St)=>{const{status:Lt,detail:xa}=ha(St);te.push(Lt==="forbidden"?`无权查看${De}（403）`:`${De}加载失败：${xa}`)},[ut,yt,Qe,Ke,it,dt,Et,jt]=await Promise.all([t.getFloorDevices(C).catch(De=>(xe=De,null)),t.listLightMarkers?t.listLightMarkers(C).catch(De=>(Ze("照明灯点",De),[])):Promise.resolve([]),t.listMeshRoles?t.listMeshRoles(C).catch(De=>(Ze("Mesh 角色",De),{})):Promise.resolve({}),t.getEdgeSyncState?t.getEdgeSyncState(C).catch(De=>(Ze("边缘同步",De),Ve())):Promise.resolve(Ve()),t.listDeviceGroups?t.listDeviceGroups(C).catch(De=>(Ze("设备分组",De),[])):Promise.resolve([]),t.listFloorDocs?t.listFloorDocs(C).catch(De=>(Ze("工程资料",De),[])):Promise.resolve([]),t.getFloorFttRecord?t.getFloorFttRecord(C).catch(De=>(Ze("全层自检",De),null)):Promise.resolve(null),t.getFloorCurrentSignature?t.getFloorCurrentSignature(C).catch(De=>(Ze("配置版本",De),"")):Promise.resolve("")]);if(j!==ae||C!==Oe)return;if(xe!==null){const De=ul(xe,Va(z,C,!0));P=[],G.delete(C),Me[C]=De,It(De.message??"设备列表加载失败")}else P=ja(ut??[],C,i.scope),G.set(C,P),Me[C]={state:"loaded"},te.length>0&&It(te.join("；"));const He=new Set(P.map(De=>De.id));if(W=yt.filter(De=>He.has(De.deviceId)&&De.floorId===C),ee=Object.fromEntries(Object.entries(Qe).filter(([De])=>He.has(De))),$e=Ke,Z[C]=Ke,Ce=it.filter(De=>De.floorId===C).map(De=>({...De,deviceIds:De.deviceIds.filter(St=>He.has(St))})).filter(De=>!i.scope.allowedZoneIds?.length||De.deviceIds.length>0),we=dt,jt?B[C]=jt:delete B[C],Et?D[C]=Et:delete D[C],M.clear(),t.getDeviceParams){const De=t.getDeviceParams.bind(t);await Promise.all(P.map(async St=>{try{if(!jt)throw new Error("尚未读到楼层配置版本，请重新读取。");const Lt=await De(St.id);if(!dd(Lt))throw new Error("参数响应格式无效");j===ae&&M.set(St.id,{state:"loaded",values:Lt,signature:jt})}catch(Lt){j===ae&&M.set(St.id,{state:"error",message:"设备参数读取失败。"+sa(Lt)})}}))}if(j!==ae||C!==Oe)return;ht&&!P.some(De=>De.id===ht)&&(ht=null,Bt=!1,ie=!1,H=null);const lt=P.find(De=>De.id===ht);(!H||H.deviceId!==lt?.id)&&ua(lt)}let zo=0,Is=0;async function fn(){if(p)return;const j=++Is,C=L.level==="all-projects"?z.projects.map(te=>te.id):[L.projectId].filter(Boolean),xe=await Promise.allSettled(C.map(te=>t.listConnections(te)));j===Is&&(Xe=[],We=new Set,xe.forEach((te,Ze)=>{const ut=C[Ze];te.status==="fulfilled"?Xe.push(...te.value.filter(yt=>yt.projectId===ut)):We.add(ut)}))}async function Ca(){if(p)return;const j=++zo,C=L,xe=vs(z,C),te=xe.flatMap(He=>$a(He.id)).filter(He=>C.level!=="floor"||He.id===C.floorId),Ze=f==="acceptance"||C.level==="floor",ut=f==="device_groups"&&C.level!=="floor",yt=new Map;async function Qe(He,lt,De){try{return await De}catch(St){const Lt=yt.get(He)??[];Lt.push(lt+"读取失败。"+sa(St)),yt.set(He,Lt);return}}const Ke=await Promise.all(xe.map(async He=>{const[lt,De,St]=await Promise.all([Qe(He.id,"图纸变更",t.listPlanChangeAlerts?.(He.id)),Ze?Qe(He.id,"本期范围",t.listDeferredFloorIds?.(He.id)):void 0,Ze&&!i.scope.allowedZoneIds?.length?Qe(He.id,"交付证据",t.listDeliverySnapshotMeta?.(He.id)):void 0]);return{alerts:lt,deferred:De??[],evidence:St}})),it=async He=>{let lt=null;const[De,St,Lt,xa,Qt,Ra]=await Promise.all([t.getFloorDevices(He.id).catch(Ms=>(lt=Ms,null)),Ze?Qe(He.id,"边缘同步",t.getEdgeSyncState?.(He.id)):void 0,Ze?Qe(He.id,"全层自检",t.getFloorFttRecord?.(He.id)):void 0,Ze&&Xa(z,i.scope,He.id)?Qe(He.id,"交付批次",t.listDeliveryBatches(He.id)):void 0,Ze?Qe(He.id,"配置版本",t.getFloorCurrentSignature?.(He.id)):void 0,ut?Qe(He.id,"设备分组",t.listDeviceGroups?.(He.id)):void 0]);return{id:He.id,devices:De,deviceError:lt,sync:St,ftt:Lt,deliveries:xa??[],signature:Qt,floorGroups:Ra}},dt=[];for(let He=0;He<te.length;He+=4){if(j!==zo)return;dt.push(...await Promise.all(te.slice(He,He+4).map(it)))}if(j!==zo)return;ne.clear(),G.clear(),Me={},Z={},D={},N={},Ie=new Set,Be={},B={};const Et=new Map;for(const He of Ke){Object.assign(N,He.alerts),Object.assign(Be,He.evidence);for(const lt of He.deferred)Ie.add(lt)}ye={};const jt=[];for(const He of te){const lt=[...yt.get(He.buildingId)??[],...yt.get(He.id)??[]];lt.length&&(ye[He.id]=lt.join("；"),jt.push(Va(z,He.id,!0)+"："+ye[He.id]))}for(const He of dt){if(He.deviceError!==null||He.devices===null){const lt=ul(He.deviceError,Va(z,He.id,!0));Me[He.id]=lt,jt.push(lt.message??"设备列表加载失败")}else G.set(He.id,ja(He.devices,He.id,i.scope)),Me[He.id]={state:"loaded"};He.floorGroups&&ne.set(He.id,He.floorGroups.length),He.sync&&(Z[He.id]=He.sync),He.ftt&&(D[He.id]=He.ftt),He.signature&&(B[He.id]=He.signature);for(const lt of He.deliveries)lt.floorId===He.id&&Et.set(lt.id,lt)}jt.length>0&&It(jt.join("；")),Pe=[...Et.values()].sort((He,lt)=>lt.frozenAt.localeCompare(He.frozenAt))}async function Wt(j,C,xe=!1,te=!1){aa="",Za=null;const Ze=C||te?await t.getSession():await t.getSession().catch(()=>null);if((C||te)&&!Ze)throw Error("当前机构授权尚未同步");if(Ze&&(Ze.userId!==i.userId||Ze.orgId!==i.orgId))throw Error("当前机构或会话已切换，请重新进入项目配置");const ut=await t.getSpatialTree(),yt=Ha(ut,(Ze??i).scope);if(C&&!yt.projects.some(Qe=>Qe.id===C.id))throw Error("当前授权空间尚未返回新项目");if(Ze&&(i=Ze,(C||j||xe||te)&&s?.(Ze)),ke=ut,z=yt,O(),C?(f="project_config",S="overview",qe=C.id,ge=Oe="",L=T=on({level:"project",projectId:C.id}),xt=`已创建项目「${C.name}」。`,_t={selector:"[data-open-new-bld]"}):te&&(qe=ge=Oe="",L=on({level:"all-projects"}),f="project_config",S="overview",xt="",_t={selector:z.projects.length?".pacom-path-trigger":"[data-open-new-proj]"}),j?.kind==="project")qe=z.projects[Math.min(j.index,z.projects.length-1)]?.id??"",_t={selector:qe?".pacom-path-trigger":"[data-open-new-proj]"};else if(j?.kind==="building"){const Qe=z.buildings.filter(it=>it.projectId===qe),Ke=Qe[Math.min(j.index,Qe.length-1)];_t={selector:Ke?`[data-drill-building="${CSS.escape(Ke.id)}"]`:"[data-open-new-bld]"}}if(z.projects.length===0)qe="",ge="",Oe="",S="overview";else{qe&&!z.projects.some(it=>it.id===qe)&&(qe="",S="overview");const Qe=z.buildings.filter(it=>it.projectId===qe);Qe.some(it=>it.id===ge)||(ge=Qe[0]?.id??"",S!=="overview"&&(S="overview"),Oe=""),(ge?$a(ge):[]).some(it=>it.id===Oe)||(Oe="",S==="floor"&&(S=ge?"building":"overview"))}if(To(),await Promise.all([fn(),Ca()]),await qt(),j&&(mn=void 0),C||te){je=void 0;try{na.tab.removeItem(ue)}catch{}}U()}async function Ro(j,C=!1){if(!Ne){Ne=!0,je={id:j.id,name:j.name},de="正在读取当前机构的授权项目…";try{na.tab.setItem(ue,JSON.stringify(je))}catch{}U();try{await Wt(void 0,C?void 0:j,!1,C)}catch{if(!e.isConnected)return;de=C?"暂时无法读取可访问项目，请重试。":"尚未读到该项目的最新授权清单。"}finally{Ne=!1,e.isConnected&&je&&(xt="",_t={selector:"[data-reload-created]"},U())}}}async function js(j){try{await Wt(j)}catch{if(!e.isConnected)return;mn=j,_t={selector:"[data-reload-after-deletion]"},U()}}const Es=j=>{if(!document.body.contains(e)){document.removeEventListener("keydown",Es),document.removeEventListener("click",Po),Oo?.(),g.destroy();return}if(!(j.isComposing||j.keyCode===229)){if(j.key==="Escape"){const C=e.querySelector(".dep-action-popover:popover-open");if(C){j.preventDefault(),C.hidePopover(),e.querySelector(`[popovertarget="${CSS.escape(C.id)}"]`)?.focus();return}if(e.querySelector("dialog:modal")&&j.preventDefault(),Ct.saving)return;za?(za=null,U()):Sr()?(Do(),U()):ia||gt||zt?(ia=!1,gt=null,zt=!1,U()):se?(se=!1,U(),e.querySelector(".pacom-path-trigger")?.focus()):le?(le=!1,U()):Bt&&Li();return}td(j,e)}},Po=j=>{if(!document.body.contains(e)){document.removeEventListener("click",Po);return}const C=j.target;ia&&!C?.closest(".dep-more-wrap")&&(ia=!1,U()),gt&&!C?.closest(".dep-conn-ops")&&(gt=null,U()),zt&&!C?.closest(".dep-l2-more-wrap")&&(zt=!1,U()),se&&!C?.closest('[data-role="global-space-wrap"]')&&(se=!1,U())};function Bo(){const j=e.querySelector('[data-role="dep-viewport"]');j&&(j.style.transform=`translate(${b}px, ${h}px) scale(${X})`);const C=e.querySelector('[data-role="dep-zoom-label"]');C&&(C.textContent=`${Math.round(X*100)}%`)}let vn,Ls=!1;function gn(j){return j.kind==="connection_probe"?f==="connections"&&Nn(Xe,L,i.scope).some(C=>C.id===j.objectId&&C.projectId===j.projectId):j.kind==="floor_test"&&f==="acceptance"?wn(Sa()).some(C=>C.id===j.floorId):qe===j.projectId&&Oe===j.floorId}async function Mn(j,C,xe,te,Ze=!1){if(Ls||!i.scope.canEditDeployment||!t.runDeploymentDiagnostic)return;const ut=j==="connection_probe"?Nn(Xe,L,i.scope).find(Ke=>Ke.id===C):void 0;if(j==="connection_probe"&&!ut)return;const yt=ut?.projectId??z.buildings.find(Ke=>Ke.id===z.floors.find(it=>it.id===te)?.buildingId)?.projectId;if(!yt||!i.scope.allowedProjectIds.includes(yt)||te&&!i.scope.allowedFloorIds.includes(te))return;const Qe=Ze?vn?.request:{requestId:crypto.randomUUID(),kind:j,objectId:C,projectId:yt,floorId:te,deviceIds:xe};if(!(!Qe||!gn(Qe))){Ls=!0,Ze||(vn=void 0),aa="",xt="",U();try{if(j==="floor_test"&&(!te||!Xa(z,i.scope,te)))throw new Error("全层自检需要完整楼层权限。");if(j==="floor_test"&&te&&!Ze&&(Qe.configSignature=await t.getFloorCurrentSignature?.(te),!Qe.configSignature))throw new Error("尚未读取楼层配置版本，请重新读取后再自检。");if(Dt||!gn(Qe))return;const Ke=Ze&&t.getDeploymentDiagnostic?await t.getDeploymentDiagnostic(Qe.requestId,Qe):await t.runDeploymentDiagnostic(Qe),it=Dl(Qe,Ke,t.mode);if(gn(Qe)){vn={request:Qe,receipt:Ke};const Et=`${t.mode==="demo"?"演示回执":"设备回执"}：${it.confirmed} 已确认、${it.waiting} 待回读、${it.failed} 失败。`;it.failed?It(Et):Yt(Et)}if(j==="floor_test"&&te&&it.total&&it.confirmed===it.total&&t.recordFloorFttPass){if(Dt||!gn(Qe))return;const dt=Qe.configSignature,Et=await t.getFloorCurrentSignature?.(te);if(!Et||!dt)throw new Error("尚未读到本次自检的配置版本，请重新读取后再试。");if(Dt||!gn(Qe))return;if(dt!==Et)throw new Error("楼层配置已变化，请重新发起全层自检");const jt=await t.recordFloorFttPass(te,it.total,{requestId:Qe.requestId,configSignature:dt});(wn(Sa()).some(He=>He.id===te)||Oe===te)&&(D[te]=jt)}}catch(Ke){gn(Qe)&&It(`未取得有效设备回执。${sa(Ke)}`)}finally{Ls=!1,U()}}}function yi(j){Mn("device_test",j.id,[j.id],j.floorId)}async function $i(j){const C=G.get(j)??[],xe=Gn(Sa(),j);if(xe.deferred||xe.blockers.some(te=>!te.includes("FTT"))||!C.length||Z[j]?.dirty||C.some(te=>!te.planPoint||!te.physicalInstalled||!te.hardwareBinding||te.connectivity!=="online")){It("请先完成本层标记、绑定、现场复核、入网与配置同步。"),U();return}await Mn("floor_test",j,C.map(te=>te.id),j)}function xr(){const j=P.filter(sn),C=[],xe=j.filter(dt=>dt.connectivity==="offline"),te=j.filter(li),Ze=j.filter(dt=>dt.connectivity==="online"),ut=j.filter(dt=>!dt.planPoint),yt=j.filter(dt=>ee[dt.id]?.proxy).length,Qe=j.filter(dt=>ee[dt.id]?.relay).length,Ke=j.length?Qe/j.length:0;j.length===0?C.push({level:"warn",title:"本层暂无蓝牙 Mesh 无线节点",detail:"可在「设备标记」中新增网关、传感器或照明面板。"}):(xe.length>0&&xe.forEach(dt=>C.push({level:"fail",title:`无线节点不可达：${dt.name}`,detail:"建议核查供电及网关距离，必要时在遮挡拐角处增设中继器。",deviceId:dt.id})),te.length>0&&C.push({level:"warn",title:`尚有 ${te.length} 台无线节点待绑定入网`,detail:`${te.map(dt=>dt.name).join("、")} 尚未完成硬件绑定，无法参与组网同步与心跳探测。`,deviceId:te[0]?.id}),xe.length===0&&te.length===0&&Ze.length>0&&C.push({level:"ok",title:"蓝牙 Mesh 节点全部在线可达",detail:`${Ze.length} 台已绑定无线节点均正常响应心跳。`})),j.length>0&&yt<1?C.push({level:"warn",title:"缺少代理节点（Proxy）",detail:"建议每层至少开启 1–3 个传感器的 Proxy 功能，便于移动端就近入网。"}):yt>0&&C.push({level:"ok",title:`代理节点配置合理（${yt} 个）`,detail:"满足现场移动端多区域快速接入要求。"}),Ke>.25&&j.length>=4&&C.push({level:"warn",title:`中继比例偏高（${Math.round(Ke*100)}%）`,detail:"建议将 Relay 中继控制在总节点 10% 左右，避免广播风暴。"}),ut.length>0&&C.push({level:"warn",title:`尚有 ${ut.length} 台无线节点未完成设备标记`,detail:"请前往「设备标记」补齐平面坐标以便现场施工定位。"}),tt=C;const it=C.filter(dt=>dt.level!=="ok").length;Yt(`已完成无线蓝牙 Mesh 网络体检（检测 ${j.length} 台节点，在线 ${Ze.length} 台，待处理 ${it} 项）。`),U()}function kr(){const j=Sa(),C=Ke=>Va(z,Ke,!0);if(f==="acceptance"){if(wn(j).some(lt=>ye[lt.id])||i.scope.allowedZoneIds?.length){It("完整交付清单需要完整楼层权限及已核实的本期范围和交付证据。"),U();return}const Ke=wn(j).filter(lt=>!j.deferredFloorIds.has(lt.id)),it=Ke.filter(lt=>Me[lt.id]&&Me[lt.id].state!=="loaded");if(it.length>0){const lt=it.map(De=>Me[De.id]?.message??`${C(De.id)}：设备读取失败`).join("；");It(`存在未成功读取设备的楼层，完整交付清单需等全部楼层数据齐全后再导出（${lt}）。`),U();return}const dt=[`[楼层部署汇总 - ${el(j)}]`,["楼层","本期范围","底图状态","设备标记","绑定与物理复核","在线入网","边缘同步","自检FTT","当前交付状态","当前有效版本","阻止项"].join(","),...Ke.map(lt=>{const De=Gn(j,lt.id),St=or(j,lt.id,De);return[C(lt.id),De.deferred?"本期不纳入（暂缓）":"纳入本期",De.planAlert?"换图待核对":De.hasPlan?`已就绪(v${lt.plan?.planVersion??1})`:"待传底图",`${De.placedCount}/${De.deviceCount}`,`${De.boundVerifiedCount}/${De.deviceCount}`,`${De.onlineCount}/${De.deviceCount}`,De.deferred?"本期不纳入":De.deviceCount===0?"未部署":De.syncDirty?"待同步":"已同步",De.deferred?"不适用":De.deviceCount===0?"未部署":De.fttRecord?"已通过":"未自检",St.label,St.currentVersionTag||"—",De.blockers.join(" / ")||"无"].map(ba).join(",")}),"","[本期设备部署明细]",["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),...Ke.flatMap(lt=>(G.get(lt.id)??[]).map(De=>[C(lt.id),De.name,De.category,ks(De.logicalZoneId),De.planPoint?`${Math.round(De.planPoint.x*100)}%/${Math.round(De.planPoint.y*100)}%`:"未标记",De.hardwareBinding?`${De.hardwareBinding.protocol} ${De.hardwareBinding.networkAddress}`:"未绑定",De.physicalInstalled?"已复核":"待复核",ya(De.connectivity,!!De.hardwareBinding).label].map(ba).join(","))),"","[交付冻结与阶段留档记录]",["版本标签","所属楼层","核验进度","原始动作状态","当前有效性","所属楼层当前有效版本","记录人","签收/退回人","时间","备注"].join(","),...Pe.filter(lt=>Ke.some(De=>De.id===lt.floorId)).map(lt=>{const De=an(j,lt),St=Be[lt.id],Lt=St?.signedOffBy?`签收:${St.signedOffBy}`:St?.rejectedBy?`退回:${St.rejectedBy}`:"—";return[lt.versionTag,C(lt.floorId),`${lt.verifiedCount}/${lt.deviceCount}`,De.actionLabel,De.validityLabel,De.latestEffectiveVersion,lt.frozenBy,Lt,lt.frozenAt,lt.note??""].map(ba).join(",")})],Et=new Blob([`\uFEFF${dt.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),jt=URL.createObjectURL(Et),He=document.createElement("a");He.href=jt,He.download=`pacom-deployment-checklist-${el(j).replaceAll(" / ","-")}.csv`,He.click(),URL.revokeObjectURL(jt);return}const xe=f==="device_list"?Fl(j):P,te=(f==="device_list"&&L.level!=="floor"?Object.entries(Me):Oe&&Me[Oe]?[[Oe,Me[Oe]]]:[]).filter(([,Ke])=>Ke.state!=="loaded");if(te.length>0&&xe.length===0){It(`当前范围设备列表读取失败或无权查看，无法导出：${te.map(([,Ke])=>Ke.message).filter(Boolean).join("；")}`),U();return}const Ze=[["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),...xe.map(Ke=>[Va(z,Ke.floorId,!0),Ke.name,Ke.category,ks(Ke.logicalZoneId),Ke.planPoint?`${Math.round(Ke.planPoint.x*100)}%/${Math.round(Ke.planPoint.y*100)}%`:"未标记",Ke.hardwareBinding?`${Ke.hardwareBinding.protocol} ${Ke.hardwareBinding.networkAddress}`:"未绑定",Ke.physicalInstalled?"已复核":"待复核",ya(Ke.connectivity,!!Ke.hardwareBinding).label].map(ba).join(",")),...te.length>0?["","[缺失楼层说明（以下楼层未能成功读取设备，当前导出文件不含其明细）]",["楼层","状态","原因"].join(","),...te.map(([Ke,it])=>[C(Ke),it.state==="forbidden"?"无权查看（403）":"读取失败",it.message??""].map(ba).join(","))]:[]],ut=new Blob([`\uFEFF${Ze.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),yt=URL.createObjectURL(ut),Qe=document.createElement("a");Qe.href=yt,Qe.download="pacom-device-list.csv",Qe.click(),URL.revokeObjectURL(yt),te.length>0&&(It(`已导出已成功读取的设备，但以下楼层缺失并已在文件末尾标注：${te.map(([Ke])=>C(Ke)).join("、")}`),U())}async function Ir(j){const C=z.buildings.find(te=>te.id===j);if(!C||!t.upsertFloor)return 0;if(!i.scope.canEditDeployment||!q(C.id)||C.managedFloorMode!=="whole")throw Error("需拥有完整的楼层清单后才能补齐规划楼层。");const xe=hs(C,$a(C.id));for(const te of xe)await t.upsertFloor({buildingId:C.id,kind:te.kind,level:te.level,name:te.name,expectedBuildingPlan:{aboveFloors:C.aboveFloors,belowFloors:C.belowFloors,hasRoof:C.hasRoof}});return xe.length}function jr(j,C){const xe=an(Sa(),j,C),te=[`[PACOM Station 单批交付快照 - ${j.versionTag}]`,["版本标签","原始动作状态","当前有效性","所属楼层当前有效版本","所属楼层","底图版本","边缘基线","核验进度","冻结人","冻结时间","签收人","签收时间","退回人","退回原因","备注"].join(","),[j.versionTag,xe.actionLabel,xe.validityLabel,xe.latestEffectiveVersion,C.floorName,C.planVersion>0?`v${C.planVersion}`:"无底图",`v${C.edgeSyncVersion}`,`${j.verifiedCount}/${j.deviceCount}`,j.frozenBy,j.frozenAt,C.signedOffBy??"—",C.signedOffAt??"—",C.rejectedBy??"—",C.rejectReason??"—",C.signOffNote??j.note??""].map(ba).join(","),"","[逐设备核验快照]",...C.snapshotSource==="legacy_missing"?[ba("说明：历史种子基线不含冻结时刻的原始逐设备明细，不以当前实时设备冒充。")]:[["设备名称","类别","功能区","图上坐标","上游网关","硬件绑定协议与地址","端口/回路","自治参数摘要","物理复核","连通状态"].join(","),...C.devices.map(Qe=>[Qe.name,Qe.category,Qe.zoneLabel,Qe.placed&&Qe.planX!==void 0&&Qe.planY!==void 0?`${Math.round(Qe.planX*100)}%/${Math.round(Qe.planY*100)}%`:Qe.placed?"已标记":"未标记",Qe.gatewayName??"—",Qe.bound?`${(Qe.protocol??"").toUpperCase()} ${Qe.address??""}`:"未绑定",Qe.portOrChannel??"—",Qe.paramsSummary??"默认参数",Qe.physicalInstalled?"已复核":"待复核",ya(Qe.connectivity,Qe.bound).label].map(ba).join(","))]],Ze=new Blob([`\uFEFF${te.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),ut=URL.createObjectURL(Ze),yt=document.createElement("a");yt.href=ut,yt.download=`pacom-snapshot-${j.versionTag}.csv`,yt.click(),URL.revokeObjectURL(ut)}function wi(){return L.level==="all-projects"?We.size:Number(We.has(L.projectId))}function Er(){const j=Nn(Xe,L,i.scope).filter(ps).length,C=wi(),te=(j?`当前范围有 ${j} 条通信降级或断开的通道，打开可查看异常通道。`:"")+(C?`${C} 个项目的通道未能读取。`:""),Ze=(ut,yt,Qe,Ke)=>`
      <button type="button" class="pacom-unified-item" aria-current="${f===ut}" data-dep-nav="${ut}" ${Ke&&Qe?`data-info-hint="${n(Ke)}"`:""}>
        ${yt?_e(yt,16):""}
        <span>${Tn[ut].title}</span>
        ${Qe?`<span class="dep-nav-meta" aria-hidden="true"><span class="dep-nav-pip dep-nav-pip--${Qe}"></span></span>`:""}
      </button>`;return`
      <nav class="pacom-unified-rail" aria-label="系统部署菜单" ${mn||je?'inert aria-disabled="true"':""}>
        ${Ze("project_config","layers")}
        ${p?"":`<div class="dep-device-menu">
          <div class="dep-device-parent">
            <button type="button" class="pacom-unified-item" data-device-entry aria-current="${f.startsWith("device_")&&!ve}"><span>设备部署</span></button>
            <button type="button" class="dep-menu-disclosure" data-device-disclosure aria-expanded="${ve}" aria-controls="dep-device-children" aria-label="${ve?"收起":"展开"}设备部署子菜单">${_e("network",16)}${_e("chevron-down",16)}</button>
          </div>
          <div class="dep-device-children" id="dep-device-children" ${ve?"":"hidden"}>
            ${Ze("device_marking")}
            ${Ze("device_list")}
            ${Ze("device_groups")}
            ${Ze("device_network",void 0,Oe&&L.level==="floor"&&$e.dirty?"warn":void 0,"当前层有未同步的配置变更")}
          </div>
        </div>
        ${Ze("connections","plug",j?"crit":C?"warn":void 0,te)}
        ${Ze("acceptance","clipboard-check")}`}
      </nav>
    `}function Si(j){if(z.projects.length===0)return"";if(f==="project_config"){if(S!=="overview")return"";const C=Ya(j,d.spatial,"待后端空间建档接口对接");return j?`<button type="button" class="pacom-btn" data-open-new-proj="1" ${C}>${_e("plus",16)} 创建项目</button>`:""}if(f.startsWith("device_")&&L.level!=="floor"){const C=f==="device_list"?'<button type="button" class="pacom-btn" data-export-inv>导出当前结果</button>':"";if(f==="device_network")return"";const xe=f==="device_groups",te=wn(Sa()).length?Ya(j,xe?d.deviceGroups:d.createDevice,"服务暂不支持此操作"):'disabled title="请先添加楼层"';return C+'<button type="button" class="pacom-btn pacom-btn--primary" data-pick-target="'+(xe?"group":"device")+'" '+te+">"+(xe?"+ 新建分组":"+ 新增设备")+"</button>"}if(f==="device_marking")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出标记表</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${Ya(j,d.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if(f==="device_list")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出当前结果</button>
        <button type="button" class="pacom-btn" data-batch-ftt="1" ${!j||P.length===0?`disabled title="${j?Me[Oe]?.state!=="loaded"?n(Me[Oe]?.message??"设备数据未读取"):"本层暂无设备":"当前角色为只读权限"}"`:""}>全层自检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${Ya(j,d.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if(f==="device_groups")return`<button type="button" class="pacom-btn pacom-btn--primary" data-open-new-group="1" ${Ya(j,d.deviceGroups,"待后端设备分组接口对接")}>+ 新建分组</button>`;if(f==="device_network")return`
        <button type="button" class="pacom-btn" data-run-mesh-check="1">网络体检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-sync-edge="1" ${fe.has(Oe)?"disabled":Ya(j&&Xa(z,i.scope,Oe),d.edgeSync,"待后端边缘同步接口对接")}>${$e.dirty?"同步至边缘网关 *":"同步至边缘网关"}</button>
      `;if(f==="connections"){const C=Ya(j,d.restartEdge,"待后端边缘维护接口对接");return`
        <div class="dep-more-wrap">
          <button type="button" class="pacom-square-icon-btn" data-toggle-conn-more="1" aria-haspopup="menu" aria-expanded="${ia}" aria-label="更多操作" title="更多操作">${_e("more-horizontal",16)}</button>
          ${ia?`<div class="dep-more-menu" role="menu">
                   <button type="button" class="dep-more-item dep-more-item--danger" role="menuitem" data-req-restart-edge="1" ${C}>
                     ${_e("rotate-ccw",14)}
                     <span>重启边缘服务</span>
                   </button>
                 </div>`:""}
        </div>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-conn="1" ${Ya(j,d.manageConnections,"待后端系统接入写入接口对接")}>+ 新增接入通道</button>
      `}return'<button type="button" class="pacom-btn" data-export-inv="1">导出本期清单</button>'}function Cs(j){return{floor:j,zones:z.zones.filter(C=>C.floorId===j.id),devices:P.filter(C=>C.floorId===j.id),canWrite:C=>!!t.upsertZone&&i.scope.canEditDeployment&&i.scope.allowedFloorIds.includes(j.id)&&(!i.scope.allowedZoneIds?.length||!!(C&&i.scope.allowedZoneIds.includes(C)))}}function xi(j){bt(),ta={title:`删除功能区「${j.name}」`,body:"名称和图上轮廓将一并删除。原归属设备转为未分配，保留图上点位、硬件绑定和安装记录。",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_zone",zoneId:j.id,revision:j.revision??0}},U()}function ki(j){return!!t.saveFloorManagementBoundary&&i.scope.canEditDeployment&&!i.scope.allowedZoneIds?.length&&i.scope.allowedFloorIds.includes(j)}function Sa(){return{session:i,hasFullSpatialInventory:q(S==="building"||S==="floor"?ge:void 0,L.level==="all-projects"?void 0:qe),hasProjectMap:!!t.projectMap,canDiagnose:!!t.runDeploymentDiagnostic,canEdit:i.scope.canEditDeployment,isDemoMode:t.mode==="demo",caps:d,tree:z,activeNav:f,projectDrill:S,activeProjectId:qe,activeBuildingId:ge,activeFloorId:Oe,floorDevices:f==="device_list"&&L.level!=="floor"?[...G.values()].flat():P,buildingDevicesByFloor:G,floorDeviceLoadState:Me,floorGateReadErrors:ye,lightMarkers:W,meshRoles:ee,edgeSync:$e,edgeSyncByFloor:Z,deviceParams:M,groups:Ce,floorDocs:we,connections:Xe,unreadConnectionProjects:wi(),buildingDeliveries:Pe,deliverySnapshotMetaMap:Be,floorCurrentSignatures:B,planChangeAlerts:N,floorFttRecords:D,deferredFloorIds:Ie,floorListFilter:vt,floorListSearch:wt,l2MoreOpen:zt,batchAreaOpen:ca,batchAreaIncludeBelow:Ea,batchAreaIncludeRoof:_a,floorDetailTab:Pt,editingZoneId:Vt,canvasBrush:Fa,canvasSearch:La,canvasNotice:ma,deviceFilter:Mt,hudPoolOpen:da,drawerOpen:Bt,drawerTab:ea,selectedId:ht,bindingDraft:H,bindingDraftVersion:ht?be.get(ht)?.version:void 0,editingDeviceMeta:ie,placingMode:le,zoom:X,panX:b,panY:h,listSearch:Te,inventoryView:J,groupSearch:ce,selectedGroupId:pe,listStatusFilter:Ye,listCategoryFilter:st,topoMode:pt,meshFindings:tt,connViewMode:he,connSearch:at,connStatusFilter:et,expandedConnId:rt,selectedTopoConnId:rt,viewScope:L,connMenuOpenId:gt,copiedEndpointId:fa,connMoreOpen:ia,acceptanceFilter:vi,progressView:Qn,batchFttResult:pa,modalError:Ot,returnTrail:Zt,showNewProjectModal:jn,registration:cn,organizationName:o,showEditProjectModal:eo,showNewBuildingModal:Co,bldFormDraft:Da,editingBuildingId:Wa,showNewFloorModal:qo,floorFormDraft:$s,showBatchModal:dn,batchDropActive:to,pendingBatchUploads:va,batchBusy:pn,batchCompleted:ao,copyZoneSourceFloorId:oo,copyTargetFloorIds:Ta,showNewDevModal:Ao,groupModal:Gt,connModal:so,connFormDraft:Cn,showFreezeModal:un,freezeNoteDraft:Ss,writingSnapshot:_o.has(io),freezeTargetFloorId:io,snapshotDetailModal:Ft,snapshotRejectOpen:An,snapshotRejectReason:lo,planSwapReviewFloorId:Fo,confirmDialog:ta,lightboxPlan:za,sortedBuildingFloors:$a,getZoneLabel:ks}}const Ii=new Map;let Oo;const Lr=ed(e);function Cr(j){const C=Ct;if(C.deletion&&(_n(),j.querySelector("[data-retry-object-inventory]").onclick=()=>{qs()}),cn&&j.matches("[data-create-project],[data-save-project]")){En=new AbortController;const Ke=()=>C===Ct&&!Dt&&e.isConnected,it=()=>Ke()&&!C.saving&&(i.scope.canEditDeployment||!!C.project&&!!i.scope.projectProfileWriteIds?.includes(C.project.id)),dt=C.project;if(j.matches("[data-save-project]")&&(!dt||j.dataset.saveProject!==dt.id))return;Wc(j,cn,!i.scope.canEditDeployment&&dt&&i.scope.projectProfileWriteIds?.includes(dt.id)?void 0:t.projectMap,dt?{kind:"edit",project:dt,save:async Et=>{if(!it()||!t.updateProject||!i.scope.allowedProjectIds.includes(dt.id))throw Error("当前账号无法修改此项目。");C.saving=!0;try{await t.updateProject(dt.id,Et)}finally{C.saving=!1,Ke()&&_n()}if(Ke()){bt(),xt=`已保存项目「${Et.name??dt.name}」信息。`;try{await Wt(void 0,void 0,!0)}catch{aa="已保存。页面加载失败，请刷新后继续。",U()}}}}:{kind:"create",save:async Et=>{if(!it()||!t.createProject)throw Error("当前账号无法创建项目。");C.saving=!0;let jt;try{jt=await t.createProject(Et)}finally{C.saving=!1}Ke()&&(bt(),await Ro(jt))}},En.signal);return}const xe=j.matches("[data-create-bld]"),te=C.building,Ze=()=>i.scope.canEditDeployment&&(xe?!!t.createBuildingWithFloors&&i.scope.allowedProjectIds.includes(j.dataset.createBld??""):!!t.updateBuilding&&!!te&&i.scope.allowedBuildingIds.includes(te.id));En=new AbortController,Pl(j,En.signal),xe&&ad(j);const ut=()=>{const Ke=j.querySelector('button[type="submit"]'),it=$d(j,Da?.imageUrl);Da=it;const dt=!xe&&te?dl(it,te):null,Et=xe?!!it.name.trim()&&ms(it).ok:!!dt&&Object.keys(dt).length>0,jt=j.querySelector("[data-plan-impact]"),He=dt&&te?Dr(te,dt,z.floors,q(te.id)):"";jt&&(jt.textContent=He,jt.hidden=!He),Ke.disabled=!Ze()||C.saving||C.readingImage||!Et||!!He||j.matches(":invalid")};j.addEventListener("input",ut),j.addEventListener("change",ut),ut(),C.saving&&yt();function yt(){j.setAttribute("aria-busy","true"),j.querySelectorAll("input,button,select,textarea").forEach(Ke=>{Ke.disabled=!0})}const Qe=j.querySelector("[data-object-image]");j.querySelector("[data-remove-photo]").onclick=()=>{!Ze()||C.saving||(C.imageSequence++,C.readingImage=!1,Da&&(Da.imageUrl=void 0),U(),e.querySelector('[data-object-image="building"]')?.focus({preventScroll:!0}))},Rl(j,()=>!Ze()||C.saving,async Ke=>{if(!Ke||!Ze()||C.saving)return;const it=++C.imageSequence;C.readingImage=!0,Qe.value="",Qe.focus({preventScroll:!0}),Ot="",j.querySelector("[data-object-error]").textContent="",ut();try{if(!["image/jpeg","image/png","image/webp"].includes(Ke.type))throw Error("请选择 JPG、PNG 或 WebP 图片。");const dt=await as(Ke,1200,.84);if(C!==Ct||it!==C.imageSequence||!e.isConnected)return;Da&&(Da.imageUrl=dt)}catch(dt){if(C!==Ct||it!==C.imageSequence)return;Ot=sa(dt)}finally{C===Ct&&it===C.imageSequence&&e.isConnected&&(C.readingImage=!1,U())}}),j.addEventListener("submit",async Ke=>{if(Ke.preventDefault(),C!==Ct||C.saving||C.readingImage||!Ze()||(ut(),j.querySelector('button[type="submit"]').disabled||!j.reportValidity()))return;const it=Da;C.saving=!0,yt();let dt,Et;try{if(it&&xe){const jt=ms(it);if(!jt.ok||!it.floorMode)throw new Error("请检查楼层范围。");const He={projectId:j.dataset.createBld,name:it.name.trim(),managedFloorMode:it.floorMode,aboveFloors:jt.aboveFloors,belowFloors:jt.belowFloors,hasRoof:jt.hasRoof,areaSqm:it.area?Number(it.area):null,imageUrl:it.imageUrl,floors:jt.floors.map(Lt=>({...Lt,areaSqm:Lt.kind==="above"&&it.stdFloorArea?Number(it.stdFloorArea):null}))},lt=JSON.stringify(He);C.createRequest?.key!==lt&&(C.createRequest={key:lt,id:crypto.randomUUID()});const De=await t.createBuildingWithFloors({...He,requestId:C.createRequest.id});if(C!==Ct||!e.isConnected)return;ro(),ge=De.building.id;const St=De.floors.length===1?De.floors[0]:void 0;Oe=St?.id??"",S=St?"floor":"building",Pt="zones",vt="all",wt="",dt={selector:"[data-project-location-current]"},Et=St?`已创建「${De.building.name}」，请上传 ${St.name} 底图。`:`已创建「${De.building.name}」及 ${De.floors.length} 个楼层。`}else{const jt=dl(it,te);await t.updateBuilding(te.id,jt),Et=`已保存楼宇「${it.name.trim()}」参数。`}}catch(jt){C===Ct&&e.isConnected&&(C.saving=!1,Ot=sa(jt),U());return}if(!(C!==Ct||!e.isConnected)){C.saving=!1,bt(),xt=Et,dt&&(_t=dt);try{await Wt(void 0,void 0,!0)}catch{aa="已保存。页面加载失败，请刷新后继续。",U()}}})}function U(){if(rs(e,U)||se&&_.deferWhileComposing(U)||Dt||Ct.saving&&cn&&e.querySelector("form.reg-form"))return;oe?.(),oe=void 0,V?.(),V=void 0,Mo?.(),En?.abort();const j=Lr();Oo?.(),f!==Le&&f.startsWith("device_")&&(ve=!0),Le=f,gi(),g.close();const C=Sa(),{canEdit:xe}=C,te=i.scope.activeOverrides.find(St=>St.module==="deployment"&&St.status==="active"),Ze=te?`<div class="pacom-banner pacom-banner--ok">
          <div class="pacom-banner-text">
            <span class="pacom-banner-title">临时提权生效中（系统部署 ｜ ${te.durationHours}h）</span>
            <span class="pacom-banner-sub">审批人：${n(te.approvedBy)} ｜ 到期自动收回：${n(te.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${n(te.reason)}</span>
          </div>
        </div>`:"",ut=Tn[f],yt=!!z.projects.length&&L.level!=="floor"&&["device_marking","device_groups","device_network"].includes(f),Qe=f==="device_marking"&&!yt,Ke=z.projects.length?Ci():"",it=K?.nav===f&&K.key===ra(L),dt=vn?.request,Et=dt&&gn(dt)?vn:void 0,jt=Et?.request.kind==="connection_probe"?[Et.request.objectId]:Et?.request.deviceIds??[],He=Et?`<details class="dep-receipts"><summary><span role="heading" aria-level="3">逐对象回执</span>（${Et.receipt.results.length} / ${jt.length}）</summary>
      ${jt.map(St=>{const Lt=Et.receipt.results.find(Qt=>Qt.targetId===St),xa=P.find(Qt=>Qt.id===St)?.name??Xe.find(Qt=>Qt.id===St)?.name??St;return`<p>${n(xa)} · ${Lt?{queued:"已排队",confirmed:"已确认",failed:"失败"}[Lt.status]:"待回读"} ${Lt?`<time>${n(Lt.recordedAt)}</time> ${n(Lt.message??"")}`:""}</p>`}).join("")}<button type="button" class="pacom-btn" data-refresh-diagnostic>刷新回执</button></details>`:"",lt=(aa?`<div class="pacom-alert-banner" style="display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">
           <span>${n(aa)}</span>
           ${Za?`<button type="button" class="pacom-btn pacom-btn--sm" data-dep-nav="${Za.nav}">${n(Za.label)}</button>`:""}
         </div>`:"")+He,De=Ln?{dialogs:Zc(C,Ln),evidenceDock:""}:nd(C);if(Aa(e,"deployment",{scrollContext:[f,L,S,qe,ge,Oe,J,he,Qn],menu:Er(),status:!xe&&!i.scope.projectProfileWriteIds?.includes(qe)?'<span class="pacom-badge pacom-badge--warning">只读</span>':te?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"",dock:De.evidenceDock,dialogs:De.dialogs,body:`
          ${je?`<section class="pacom-unified-main"><div class="pacom-unified-inner"><h2 class="pacom-unified-title dep-project-title">项目配置</h2>
                <p role="status">已创建「${n(je.name)}」，${n(de)}</p>
                <button type="button" class="pacom-btn" data-reload-created ${Ne?"disabled":""}>重新读取项目</button>
                <button type="button" class="pacom-btn pacom-btn--ghost" data-return-projects ${Ne?"disabled":""}>返回可访问项目</button></div></section>`:mn?`<section class="pacom-unified-main"><div class="pacom-unified-inner">
                  <h2 class="pacom-unified-title dep-project-title">项目配置</h2>
                  <p role="status">${mn.kind==="project"?"项目":"楼宇"}已删除。空间清单加载失败，请重新加载。</p>
                  <div><button type="button" class="pacom-btn" data-reload-after-deletion>重新加载空间清单</button></div>
                </div></section>`:it?`<section class="pacom-unified-main"><div class="pacom-unified-inner"><h2 class="pacom-unified-title${f==="project_config"?" dep-project-title":""}">${ut.title}</h2>
                  ${Ke}<p role="status">正在读取所选范围…</p></div></section>`:Qe?`<div class="pacom-unified-main--canvas">
                  <div class="dep-canvas-topbar">
                    <div class="pacom-unified-head-copy">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <h2 class="pacom-unified-title">${ut.title}</h2>
                        ${Zt?`<button type="button" class="dep-return-pill" data-return-trail="1">${_e("arrow-left",14)}<span>返回${n(Zt.label)}</span></button>`:""}
                      </div>
                      ${f==="project_config"&&!z.projects.length?"":`<p class="pacom-unified-subtitle">${ut.subtitle}</p>`}
                    </div>
                    <div class="pacom-unified-head-actions">
                      ${Si(xe)}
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
                              <h2 class="pacom-unified-title${f==="project_config"?" dep-project-title":""}" ${f==="project_config"?'tabindex="-1" data-project-config-heading':""}>${ut.title}</h2>
                              ${Zt?`<button type="button" class="dep-return-pill" data-return-trail="1">${_e("arrow-left",14)}<span>返回${n(Zt.label)}</span></button>`:""}
                            </div>
                            ${f==="project_config"&&!z.projects.length?"":`<p class="pacom-unified-subtitle">${ut.subtitle}</p>`}
                          </div>
                          <div class="pacom-unified-head-actions">
                            ${Si(xe)}
                          </div>
                        </div>
                  ${Ke}
                  ${Ze}
                  ${xt?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${n(xt)}</span></div>`:""}
                  ${lt}
                  ${yt?Gc(C,ne):f==="project_config"?bd(C,St=>m.render(St,ki(St.id)),St=>c.render(Cs(St)),Y.get(ra(L))?.mode):f==="device_list"?md(C):f==="device_groups"?fd(C):f==="device_network"?vd(C):f==="connections"?Jc(C):Qc(C)}
                </div>
              </div>`}
      `}),Ar(),j(),_t){const{selector:St,scrollTop:Lt}=_t;_t=void 0;const xa=e.querySelector("#deployment-content");xa&&Lt!==void 0&&(xa.scrollTop=Lt),(e.querySelector(St)??e.querySelector("[data-project-location-current]"))?.focus({preventScroll:Lt!==void 0})}}function ji(j,C){const xe=j==="project"?!!t.deleteProject:!!t.deleteBuilding;Ct.deletion=ll(j,C,ke,i.scope,xe,G,Me)}function _n(){const j=e.querySelector(".dep-object-danger"),C=Ct.deleteIssue??Ct.deletion?.status();if(!j||!C)return;const xe=j.querySelector("[data-delete-reason]"),te=j.querySelector("[data-retry-object-inventory]"),Ze=j.querySelector("[data-delete-proj], [data-delete-building]");te===document.activeElement&&C.state!=="retry"&&xe.focus({preventScroll:!0}),te.hidden=C.state!=="retry",te.disabled=Ct.saving,Ze.disabled=Ct.saving||C.state!=="ready",xe.textContent=C.reason||"删除后将同时移除所属空间配置，无法撤销。"}async function qs(){const j=Ct;if(!j.deletion||j.saving||j.deleteIssue&&j.deleteIssue.state!=="retry")return;const C=()=>Ct===j&&e.isConnected;if(j.deleteIssue){const{kind:te,id:Ze}=j.deletion;j.deleteIssue={state:"checking",reason:"正在重新核对权限和楼层清单…"},_n();try{const[ut,yt]=await Promise.all([t.getSession(),t.getSpatialTree()]);if(!C())return;if(!ut)throw new Error("无权继续删除，请重新登录。");j.deletion=ll(te,Ze,yt,ut.scope,!0,new Map,{}),j.deleteIssue=void 0}catch(ut){C()&&Ei(j,ut);return}}const xe=j.deletion.readMissing(te=>t.getFloorDevices(te),C);_n(),await xe,C()&&_n()}function Ei(j,C){const{status:xe,detail:te}=ha(C);j.deleteIssue={state:xe==="forbidden"?"blocked":"retry",reason:te||"删除未获确认，请重新核查。"},_n()}function No(j,C){const xe=Ct.deletion;if(!i.scope.canEditDeployment||!xe||xe.id!==C||xe.kind!==j)return"无法核实该对象的删除权限。";const te=Ct.deleteIssue??xe.status();return te.state==="ready"?"":te.reason}async function qr(j){if(Ct.saving)return;const C=Ct,xe=j.kind==="delete_project"||j.kind==="delete_building";if(xe){C.saving=!0;const te=e.querySelector("[data-confirm-dialog-ok]");te&&(te.disabled=!0)}try{if(j.kind==="delete_project"){const te=z.projects.find(yt=>yt.id===j.projectId);if(!te||!t.deleteProject)throw new Error("当前对象不可删除。");const Ze=No("project",te.id);if(Ze)throw new Error(Ze);const ut=z.projects.indexOf(te);if(await t.deleteProject(te.id),C!==Ct||!e.isConnected)return;C.saving=!1,bt(),S="overview",xt=`已删除项目「${te?.name??j.projectId}」。`,await js({kind:"project",index:ut})}else if(j.kind==="delete_building"){const te=z.buildings.find(yt=>yt.id===j.buildingId);if(!te||!t.deleteBuilding)throw new Error("当前对象不可删除。");const Ze=No("building",te.id);if(Ze)throw new Error(Ze);const ut=z.buildings.filter(yt=>yt.projectId===te.projectId).indexOf(te);if(await t.deleteBuilding(te.id),C!==Ct||!e.isConnected)return;C.saving=!1,bt(),S="overview",xt=`已删除楼宇「${te?.name??j.buildingId}」。`,await js({kind:"building",index:ut})}else if(j.kind==="delete_floor"){const te=z.floors.find(Ke=>Ke.id===j.floorId),Ze=t.deleteFloor?.bind(t),ut=ns(j.floorId,z,i.scope,!!Ze,G.get(j.floorId),Me[j.floorId]);if(ut||!Ze)throw new Error(ut||"无法删除楼层。");const yt=await t.getFloorDevices(j.floorId),Qe=ns(j.floorId,z,i.scope,!0,yt,{state:"loaded"});if(Qe)throw new Error(Qe);if(Dt||Oe!==j.floorId)return;await Ze(j.floorId),bt(),S="building",xt=`已删除楼层「${te?.name??j.floorId}」。`,await Wt()}else if(j.kind==="clear_floor_plan"){const te=z.floors.find(Ze=>Ze.id===j.floorId);te&&await t.upsertFloor?.({id:te.id,buildingId:te.buildingId,kind:te.kind,level:te.level,name:te.name,areaSqm:te.areaSqm,expectedPlanVersion:te.plan?.planVersion??0,planImageUrl:null}),bt(),xt=`已清空「${te?.name??""}」平面底图。`,await Wt()}else if(j.kind==="delete_zone"){const te=z.zones.find(Ze=>Ze.id===j.zoneId);await t.deleteZone?.(j.zoneId,j.revision),te&&c.removed(te.floorId,te.id),Vt===j.zoneId&&(Vt=null),_t={selector:"[data-zone-choice]"},bt(),xt=`已删除功能区「${te?.name??""}」。`,await Wt()}else if(j.kind==="delete_doc"){const te=we.find(Ze=>Ze.id===j.docId);await t.deleteFloorDoc?.(j.docId),bt(),xt=`已移除工程资料「${te?.name??""}」。`,await qt(),U()}else if(j.kind==="delete_device"){const te=P.find(Ze=>Ze.id===j.deviceId);await t.deleteDeploymentDevice?.(j.deviceId),ht===j.deviceId&&(ht=null,Bt=!1,ie=!1,H=null),bt(),xt=`已删除设备「${te?.name??""}」（关联分组与灯点已同步清理）。`,await Ca(),await qt(),U()}else if(j.kind==="delete_group"){const te=Ce.find(Ze=>Ze.id===j.groupId);await t.deleteDeviceGroup?.(j.groupId),bt(),xt=`已删除设备分组「${te?.name??""}」。`,await qt(),U()}else if(j.kind==="delete_connection"){const te=Xe.find(Ze=>Ze.id===j.connectionId);await t.deleteConnection?.(j.connectionId),bt(),xt=`已删除接入通道「${te?.name??""}」。`,await fn(),U()}else j.kind==="restart_edge"&&(await t.restartEdgeService?.(j.projectId),bt(),xt="已下发「重启边缘服务」指令，边缘网关将在 5 秒内平滑重连。",U())}catch(te){if(xe&&C===Ct&&e.isConnected){C.saving=!1,ta=null,Ei(C,te),U(),(e.querySelector("[data-retry-object-inventory]:not([hidden])")??e.querySelector("[data-delete-reason]"))?.focus();return}if(xe)return;bt(),It(te),U()}}let As="binding";function Li(){if(Bt=!1,le=!1,ie=!1,U(),!ht)return;const j=CSS.escape(ht);(f==="device_list"?e.querySelector(As==="binding"?`[data-view-binding="${j}"]`:`[data-object-actions="dep-device-${j}"]`):e.querySelector(`button.pacom-pin[data-pick-dev="${j}"]`)??e.querySelector("[data-toggle-hud-pool]"))?.focus({preventScroll:!0})}function Ci(){return _.render({tree:z,session:i,scope:L,maxGranularity:Tn[f].granularity,isOpen:se,placement:"content"})}function qi(j){_.bind(j,{onToggle:()=>{const C=e.querySelector('[data-role="global-space-wrap"]');if(!C)return;se=!se;const xe=document.createRange().createContextualFragment(Ci()),te=xe.firstElementChild;C.replaceWith(xe),qi(te),te.querySelector(se?"[data-global-space-search]":".pacom-path-trigger")?.focus({preventScroll:!0})},onDismiss:()=>{se=!1},onPick:async C=>{Ft&&bt();const xe=Ga(z,C,qe);if(se=!1,f==="project_config"&&ra(L)===ra(xe))return;xt="",aa="",f==="project_config"&&(ro(),zt=!1,(xe.level!=="floor"||xe.floorId!==Oe)&&(Vt=null),(xe.level!=="building"&&xe.level!=="floor"||xe.buildingId!==ge)&&(vt="all",wt="")),(f==="connections"||f==="acceptance"||xe.level==="project"||xe.level==="all-projects")&&(T=xe),f==="connections"&&(et="all",at="",rt=null,gt=null),f==="project_config"&&xe.level==="all-projects"&&qe&&(_t={selector:`[data-global-space-pick="project:${CSS.escape(qe)}"].dep-project-card`,scrollTop:Nt.get("all")}),L=xe,qe=xe.level==="all-projects"?"":xe.projectId,xe.level==="floor"?wa(xe.floorId):(ge=xe.level==="building"?xe.buildingId:"",Oe="",ht=null,Bt=!1,le=!1),f==="project_config"&&(S=xe.level==="floor"||xe.level==="building"?xe.level:"overview",Pt="zones"),Zt=null;const te=K={nav:f,key:ra(xe)};U();try{await Promise.all([Ca(),fn(),qt()])}catch(ut){!Dt&&K===te&&f===te.nav&&ra(L)===te.key&&It(ut)}if(K!==te||(K=void 0,Dt||f!==te.nav||ra(L)!==te.key))return;const Ze=document.activeElement?.matches("button.pacom-path-trigger")&&e.contains(document.activeElement);U(),Ze&&e.querySelector("button.pacom-path-trigger")?.focus({preventScroll:!0})}})}function Ar(){const j=e.querySelector("[data-object-directory]");if(j){const r=ra(L),u=Y.get(r)??{mode:"cards",query:"",sort:"default"};Y.set(r,u),oe=Ec(j,u,z.projects,gi,t.projectMap),Q&&u.selectedId&&!_t&&(_t={selector:`[data-directory-entry="${CSS.escape(u.selectedId)}"]:not([hidden]) .dep-project-card`,scrollTop:u.scrollTop}),Q=!1}const C=e.querySelector("[data-return-whole]");C&&(C.onclick=()=>it("building",!0));const xe=e.querySelector(".dep-building-photo");xe&&(xe.open=Kt===ge,xe.ontoggle=()=>{xe.isConnected&&(Kt=xe.open?ge:void 0)});const te=e.querySelector("[data-recorded-map]"),Ze=te&&z.projects.find(r=>r.id===qe);te&&Ze&&t.projectMap&&(V=kc(te,Ze,t.projectMap)),e.querySelector("[data-reload-created]")?.addEventListener("click",()=>{je&&Ro(je)}),e.querySelector("[data-return-projects]")?.addEventListener("click",()=>{je&&Ro(je,!0)}),e.querySelector("[data-reload-after-deletion]")?.addEventListener("click",r=>{mn&&(r.currentTarget.disabled=!0,js(mn))}),e.querySelectorAll(".dep-action-popover").forEach(r=>{r.addEventListener("toggle",()=>{if(!r.matches(":popover-open"))return;const u=e.querySelector(`[popovertarget="${CSS.escape(r.id)}"]`);if(u){if(!CSS.supports("position-area","bottom span-left")){const k=u.getBoundingClientRect();r.style.left=Math.max(8,Math.min(k.right-r.offsetWidth,innerWidth-r.offsetWidth-8))+"px",r.style.top=(k.bottom+r.offsetHeight+8<innerHeight?k.bottom+4:Math.max(8,k.top-r.offsetHeight-4))+"px"}r.querySelector("button:not(:disabled)")?.focus({preventScroll:!0})}})});const ut=ge,yt=Ii.get(ut)??{floorZoom:1,detail:!0};if(Ii.set(ut,yt),Oo=Yc(e,yt),e.querySelector("[data-refresh-diagnostic]")?.addEventListener("click",()=>{if(vn){const r=vn.request;Mn(r.kind,r.objectId,r.deviceIds,r.floorId,!0)}}),f==="project_config"&&S==="floor"){const r=z.floors.find(u=>u.id===Oe&&u.buildingId===ge);r&&m.bind(e,r,ki(r.id),async u=>{if(!t.saveFloorManagementBoundary||u.floorId!==Oe||f!=="project_config")throw new Error("请返回原楼层后再保存管理范围。");const k=await t.saveFloorManagementBoundary(u);return z={...z,floors:z.floors.map(A=>A.id===k.id?k:A)},f==="project_config"&&S==="floor"&&Oe===k.id&&U(),k}),r&&c.bind(e,Cs(r),{save:u=>{if(!t.upsertZone||f!=="project_config"||S!=="floor"||Oe!==u.floorId)throw new Error("请返回原楼层后保存功能区。");return t.upsertZone(u)},saved:u=>{z={...z,zones:z.zones.some(k=>k.id===u.id)?z.zones.map(k=>k.id===u.id?u:k):[...z.zones,u]},f==="project_config"&&S==="floor"&&Oe===u.floorId&&(Yt(`已保存「${u.name}」的功能区轮廓。`),U(),e.querySelector("[data-zone-choice]")?.focus())},remove:xi,reload:Wt})}qi(e);const Qe=e.querySelector("[data-device-disclosure]");function Ke(r){ve=r,e.querySelector("[data-device-entry]")?.setAttribute("aria-current",String(f.startsWith("device_")&&!r));const u=e.querySelector("#dep-device-children");u&&(u.hidden=!r),Qe?.setAttribute("aria-expanded",String(r)),Qe?.setAttribute("aria-label",r?"收起设备部署子菜单":"展开设备部署子菜单")}Qe?.addEventListener("click",()=>Ke(!ve)),e.querySelector("[data-device-entry]")?.addEventListener("click",()=>{Ke(!0);const r=f.startsWith("device_")?f:"device_marking",u=e.querySelector(`.pacom-unified-rail [data-dep-nav="${r}"]`);r===f?u?.focus():u?.click()}),e.querySelector("[data-pick-target]")?.addEventListener("click",r=>{bt(),Ln=r.currentTarget.dataset.pickTarget==="group"?"group":"device",U()}),e.querySelector("[data-target-floor-form]")?.addEventListener("submit",async r=>{r.preventDefault();const u=Ln,k=String(new FormData(r.currentTarget).get("target")??"");if(!u||!i.scope.canEditDeployment||!wn(Sa()).some(Se=>Se.id===k))return;const A=L;bt(),wa(k),Zt={nav:f,label:Tn[f].title,scope:A,floorId:k},await qt(),U(),e.querySelector(u==="group"?"[data-open-new-group]":"[data-open-new-dev]")?.click()}),e.querySelectorAll("[data-deploy-floor]").forEach(r=>{r.onclick=async()=>{const u=r.dataset.deployFloor,k=L;z.floors.some(A=>A.id===u)&&(wa(u),Zt={nav:f,label:"楼层列表",scope:k,floorId:u},await qt(),U(),e.querySelector("[data-return-trail]")?.focus({preventScroll:!0}))}}),e.querySelectorAll("[data-dep-nav]").forEach(r=>{r.addEventListener("click",async()=>{const u=r.dataset.depNav??"project_config",k=!!r.closest(".pacom-unified-rail"),A=u==="connections"&&k;if(!(f===u&&k&&!A)){if(A&&(T=L,et=Nn(Xe,L,i.scope).some(ps)?"attention":"all",at="",rt=null),u.startsWith("device_")&&(ve=!0),ro(),Ft&&bt(),f=u,Bt=!1,le=!1,ia=!1,gt=null,zt=!1,Zt=null,xt="",ma="",aa="",Za=null,u==="project_config"){hi(Jt),await Wt();return}if((u==="acceptance"||u==="connections")&&(L.level==="all-projects"?T=L:(T.level==="all-projects"||T.projectId!==qe)&&(T=Ga(z,void 0,qe)),L=T),L.level==="floor"?wa(L.floorId):(Oe="",ge=L.level==="building"?L.buildingId:"",ht=null),To(),await Promise.all([Ca(),fn()]),await qt(),U(),k){const Se=A&&et==="attention"?"[data-conn-status-filter]":`.pacom-unified-rail [data-dep-nav="${u}"]`;e.querySelector(Se)?.focus({preventScroll:!0})}}})}),e.querySelector("[data-return-trail]")?.addEventListener("click",async()=>{if(!Zt)return;const{nav:r,projectOrigin:u,scope:k,deviceId:A,floorId:Se}=Zt;if(k&&(L=Ga(z,k,qe),(r==="connections"||r==="acceptance")&&(T=L),Oe=L.level==="floor"?L.floorId:"",ge=L.level==="floor"||L.level==="building"?L.buildingId:"",L.level!=="all-projects"&&(qe=L.projectId),Bt=!1,ht=null),Zt=null,f=r,xt="",ma="",aa="",r==="project_config"){hi(u),await Wt();return}await Ca(),r==="connections"&&await fn(),await qt(),U(),Se&&e.querySelector(`[data-deploy-floor="${CSS.escape(Se)}"], [data-matrix-floor="${CSS.escape(Se)}"]`)?.focus(),A&&e.querySelector(`[data-open-scoped-device="${CSS.escape(A)}"], [data-topo-jump="${CSS.escape(A)}"], [data-matrix-device="${CSS.escape(A)}"]`)?.focus(),ht&&e.querySelector(`[data-topo-jump="${CSS.escape(ht)}"]`)?.focus({preventScroll:!0})}),e.querySelector("[data-dismiss-canvas-notice]")?.addEventListener("click",()=>{ma="",U()}),e.querySelector("[data-toggle-l2-more]")?.addEventListener("click",r=>{r.stopPropagation(),zt=!zt,U()}),e.querySelector("[data-batch-fill-area]")?.addEventListener("click",()=>{zt=!1,ca=!ca,U()}),e.querySelectorAll("[data-batch-area-opt]").forEach(r=>{r.addEventListener("change",()=>{r.dataset.batchAreaOpt==="below"&&(Ea=r.checked),r.dataset.batchAreaOpt==="roof"&&(_a=r.checked),U()})}),e.querySelector("[data-close-batch-area]")?.addEventListener("click",()=>{ca=!1,U()}),e.querySelector("[data-apply-batch-area]")?.addEventListener("submit",async r=>{r.preventDefault();const u=r.currentTarget,k=u.dataset.applyBatchArea,A=Number(new FormData(u).get("batchStdArea")??0);if(!Number.isFinite(A)||A<=0)return;const Se=$a(k).filter(Fe=>Fe.areaSqm?!1:Fe.kind==="above"?!0:Fe.kind==="below"?Ea:Fe.kind==="roof"?_a:!1);if(Se.length===0){It("当前勾选范围内没有空缺面积的楼层。"),U();return}try{for(const Fe of Se)await t.upsertFloor?.({id:Fe.id,buildingId:Fe.buildingId,kind:Fe.kind,level:Fe.level,name:Fe.name,areaSqm:A});ca=!1,Yt(`已为 ${Se.length} 个楼层（${Se.map(Fe=>Fe.name).slice(0,4).join("、")}${Se.length>4?" 等":""}）批量填入面积 ${A} m²。`),await Wt()}catch(Fe){It(Fe),U()}}),e.querySelectorAll("[data-drill-building]").forEach(r=>{const u=async()=>{const k=r.dataset.drillBuilding;if(!k)return;const A=z.buildings.find(Se=>Se.id===k);A&&(ro(),qe=A.projectId,ge=A.id,Oe="",ht=null,Bt=!1,le=!1,zt=!1,vt="all",wt="",S="building",_t={selector:"[data-project-location-current]",scrollTop:Nt.get(A.id)},To(),await Ca(),await qt(),U())};r.addEventListener("click",k=>{const A=k.target?.closest("button, label, input");A&&A!==r||u()}),r.addEventListener("keydown",k=>{!(r instanceof HTMLButtonElement)&&(k.key==="Enter"||k.key===" ")&&k.target===r&&(k.preventDefault(),u())})});function it(r,u=!1){u?(Kt=ge,_t={selector:".dep-building-photo summary",scrollTop:0}):(Kt=void 0,_t=r==="building"?{selector:`[data-drill-floor-btn="${CSS.escape(Oe)}"]`,scrollTop:Nt.get(ge)}:{selector:`[data-drill-building="${CSS.escape(ge)}"]`,scrollTop:Nt.get(qe)}),S=r,To(),Vt=null,zt=!1,xt="",aa="",Za=null,U()}e.querySelectorAll("[data-proj-drill]").forEach(r=>{r.onclick=()=>it(r.dataset.projDrill??"overview")});const dt=async r=>{z.floors.some(u=>u.id===r&&u.buildingId===ge)&&(ro(),wa(r),S="floor",_t={selector:"[data-rail-pick][aria-pressed=true]"},await qt(),U())};e.querySelectorAll("[data-drill-floor]").forEach(r=>{r.addEventListener("click",u=>{if(u.target?.closest("button, label, input, [data-stop-row]"))return;const k=r.dataset.drillFloor;k&&dt(k)})}),e.querySelectorAll("[data-drill-floor-btn]").forEach(r=>{r.addEventListener("click",u=>{u.stopPropagation();const k=r.dataset.drillFloorBtn;k&&dt(k).then(()=>{r.hasAttribute("data-rail-pick")&&e.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0})})})}),e.querySelectorAll("[data-floor-list-filter]").forEach(r=>{r.addEventListener("click",()=>{vt=r.dataset.floorListFilter??"all",U()})}),Ua(e.querySelector("[data-floor-list-search]"),r=>{wt=r.currentTarget.value,U();const u=e.querySelector("[data-floor-list-search]");u&&(u.focus(),u.setSelectionRange(wt.length,wt.length))}),e.querySelectorAll("[data-floor-detail-tab]").forEach(r=>{r.addEventListener("click",()=>{Pt=r.dataset.floorDetailTab??"zones",U()})}),e.querySelectorAll("[data-jump-floor-marking]").forEach(r=>{r.addEventListener("click",async u=>{u.stopPropagation();const k=r.dataset.jumpFloorMarking,A=z.floors.find(Se=>Se.id===k&&Se.buildingId===ge);A&&(Zt={nav:"project_config",label:`${A.name} 配置`,projectOrigin:{level:"floor",projectId:qe,buildingId:ge,floorId:A.id}},wa(A.id),f="device_marking",await qt(),U())})}),e.querySelector("[data-jump-floor-config]")?.addEventListener("click",async r=>{const u=r.currentTarget.dataset.jumpFloorConfig;u&&wa(u),f="project_config",S=u?"floor":"overview",Zt=null,await qt(),U()}),e.querySelectorAll("dialog").forEach(r=>{r.addEventListener("cancel",u=>{u.target===r&&(u.preventDefault(),!Ct.saving&&(za?za=null:Do(),U()))})}),e.querySelectorAll("[data-close-modals]").forEach(r=>{r.addEventListener("click",()=>{Ct.saving||(Do(),U())})}),e.querySelectorAll("[data-modal-scrim]").forEach(r=>{r.addEventListener("click",u=>{u.target===r&&!Ct.saving&&(Do(),U())})}),e.querySelector("[data-confirm-dialog-ok]")?.addEventListener("click",()=>{ta&&qr(ta.action)}),e.querySelectorAll("[data-open-new-proj]").forEach(r=>{r.addEventListener("click",()=>{bt(),jn=!0,cn=Rs(),r.focus({preventScroll:!0}),U()})});const Et=qe;e.querySelector("[data-open-edit-proj]")?.addEventListener("click",()=>{if(qe!==Et)return;bt();const r=z.projects.find(u=>u.id===Et);!r||!t.updateProject||!i.scope.allowedProjectIds.includes(r.id)||!i.scope.canEditDeployment&&!i.scope.projectProfileWriteIds?.includes(r.id)||(Ct.project=r,cn=Rs(r),eo=!0,i.scope.canEditDeployment&&ji("project",qe),U(),Ct.deletion&&qs())}),e.querySelectorAll("[data-open-new-bld]").forEach(r=>{r.addEventListener("click",()=>{qe!==Et||!i.scope.canEditDeployment||!d.createBuilding||!z.projects.some(u=>u.id===Et)||(bt(),Co=!0,U())})}),e.querySelectorAll("[data-edit-building]").forEach(r=>{r.addEventListener("click",u=>{u.stopPropagation(),zt=!1,bt(),Wa=r.dataset.editBuilding??null,Ct.building=z.buildings.find(k=>k.id===Wa),Wa&&ji("building",Wa),r.focus({preventScroll:!0}),U(),qs()})}),e.querySelector("[data-open-new-floor]")?.addEventListener("click",()=>{bt(),qo=!0,U()}),e.querySelector("[data-open-batch-modal]")?.addEventListener("click",()=>{bt(),zt=!1,dn=!0,U()}),e.querySelectorAll("[data-open-new-dev]").forEach(r=>{r.addEventListener("click",()=>{bt(),Ao=!0,U()})}),e.querySelector("[data-open-new-group]")?.addEventListener("click",()=>{bt(),Gt={mode:"create",track:"mesh_auto",draftName:"",draftType:ni.mesh_auto[0],draftMemberIds:[]},U()}),e.querySelectorAll("[data-edit-group]").forEach(r=>{r.addEventListener("click",()=>{const u=Ce.find(k=>k.id===r.dataset.editGroup);u&&(bt(),Gt={mode:"edit",groupId:u.id,track:u.track,draftName:u.name,draftType:u.groupType,draftMemberIds:[...u.deviceIds]},U())})}),e.querySelector("[data-group-draft-name]")?.addEventListener("input",r=>{Gt&&(Gt.draftName=r.currentTarget.value)}),e.querySelector("[data-group-draft-type]")?.addEventListener("change",r=>{Gt&&(Gt.draftType=r.currentTarget.value)}),e.querySelectorAll("[data-group-draft-member]").forEach(r=>{r.addEventListener("change",()=>{if(!Gt)return;const u=new Set(Gt.draftMemberIds);r.checked?u.add(r.value):u.delete(r.value),Gt.draftMemberIds=Array.from(u),Ot="",U()})}),e.querySelector("[data-group-modal-track]")?.addEventListener("change",r=>{if(!Gt)return;const u=r.currentTarget.value??"mesh_auto",k=ni[u],A=k.includes(Gt.draftType)?Gt.draftType:k[0],Se=new Set((u==="mesh_auto"?P.filter(sn):P).map(Fe=>Fe.id));Gt={...Gt,track:u,draftType:A,draftMemberIds:Gt.draftMemberIds.filter(Fe=>Se.has(Fe))},U()}),e.querySelector("[data-open-new-conn]")?.addEventListener("click",()=>{bt(),ia=!1,gt=null,so={mode:"create"};const r=L;Cn={projectId:r.level==="all-projects"?"":r.projectId,name:"",protocol:"bacnet_ip",endpoint:"",buildingId:r.level==="building"||r.level==="floor"?r.buildingId:"",floorId:r.level==="floor"?r.floorId:""},U()}),e.querySelectorAll("[data-edit-conn]").forEach(r=>{r.addEventListener("click",()=>{const u=r.dataset.editConn;u&&(bt(),gt=null,so={mode:"edit",connectionId:u},U())})}),e.querySelectorAll("[data-open-freeze-floor]").forEach(r=>{r.addEventListener("click",()=>{const u=r.dataset.openFreezeFloor??"";bt(),io=u||Oe,un=!0,U()})});const jt=e.querySelector("form.dep-object-form");jt&&Cr(jt),e.querySelector("[data-delete-proj]")?.addEventListener("click",r=>{const u=r.currentTarget.dataset.deleteProj,k=z.projects.find(A=>A.id===u);!u||!k||No("project",u)||(ta={title:`删除项目「${k.name}」`,body:"将同时移除该项目下的全部楼宇、楼层与功能区配置，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_project",projectId:u}},U())}),e.querySelector("[data-delete-building]")?.addEventListener("click",r=>{const u=r.currentTarget.dataset.deleteBuilding,k=z.buildings.find(A=>A.id===u);!u||!k||No("building",u)||(ta={title:`删除楼宇「${k.name}」`,body:"将同步删除该楼宇下的全部楼层底图与功能区配置，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_building",buildingId:u}},U())}),e.querySelectorAll("[data-fill-missing-floors]").forEach(r=>{r.addEventListener("click",async u=>{u.stopPropagation(),zt=!1;const k=r.dataset.fillMissingFloors;if(k)try{const A=await Ir(k);Yt(A>0?"已核对并补齐规划楼层。":"当前楼宇楼层已完整。"),await Wt()}catch(A){It(A),U()}})}),e.querySelector("[data-create-floor]")?.addEventListener("submit",async r=>{r.preventDefault();const u=r.currentTarget,k=u.dataset.createFloor,A=new FormData(u),Se=String(A.get("fName")??"").trim().toUpperCase(),Fe=String(A.get("fArea")??"").trim();if($s={name:Se,area:Fe},!Se)return;const nt=zn(Se)??Se;if($a(k).some(la=>(zn(la.name)??la.name.toUpperCase())===nt)){Ot=`楼层「${Se}」已存在，请使用其他名称。`,U(),e.querySelector('[data-create-floor] input[name="fName"]')?.focus();return}const Tt=Ho(Se),Ht=Tt>=999?"roof":Tt<0?"below":"above",At=Tt>=999?99:Tt||1;try{const la=await t.upsertFloor?.({buildingId:k,kind:Ht,level:At,name:Se,areaSqm:Fe?Number(Fe):null});bt(),la&&(Oe=la.id),xt=`已新增楼层「${Se}」，可继续添加楼层或点击行内「配置」进入单层底图工作台。`,await Wt()}catch(la){Ot=sa(la),U()}});const He=e.querySelector("[data-save-floor]");if(He&&d.spatial&&i.scope.canEditDeployment){const r=He.dataset.saveFloor,u=He.elements.namedItem("fName"),k=He.elements.namedItem("fArea"),A=l.get(r);A&&(u.value=A.name,k.value=A.area),He.addEventListener("input",()=>{l.set(r,{name:u.value,area:k.value})})}He?.addEventListener("submit",async r=>{r.preventDefault();const u=r.currentTarget,k=u.dataset.saveFloor,A=z.floors.find(oa=>oa.id===k);if(!A||!i.scope.canEditDeployment||!t.upsertFloor||!i.scope.allowedFloorIds.includes(k))return;const Se=l.get(k),Fe=new FormData(u),nt=String(Fe.get("fName")??"").trim()||A.name,kt=String(Fe.get("fArea")??"").trim(),Tt=zn(nt)??nt.toUpperCase();if($a(A.buildingId).some(oa=>oa.id!==A.id&&(zn(oa.name)??oa.name.toUpperCase())===Tt)){aa=`楼层「${nt}」已存在，请避免重复命名。`,U();return}const At=Ho(nt),la=At>=999?"roof":At<0?"below":"above",Fn=At>=999?99:At||A.level;try{await t.upsertFloor({id:A.id,buildingId:A.buildingId,kind:la,level:Fn,name:nt,areaSqm:kt?Number(kt):null}),l.get(k)===Se&&l.delete(k),xt=`已保存楼层「${nt}」属性。`,await Wt()}catch(oa){It(oa),U()}}),e.querySelector("[data-delete-floor]")?.addEventListener("click",r=>{const u=r.currentTarget.dataset.deleteFloor,k=z.floors.find(Se=>Se.id===u);if(!u||!k)return;const A=ns(u,z,i.scope,!!t.deleteFloor,G.get(u),Me[u]);if(A){It(A),U();return}bt(),ta={title:`删除楼层「${k.name}」`,body:"将同时移除本层的平面底图与功能区划分，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_floor",floorId:u}},U()});async function lt(r,u){const k=z.floors.find(A=>A.id===r);if(k)try{const A=await as(u,1800,.84);await t.upsertFloor?.({id:k.id,buildingId:k.buildingId,kind:k.kind,level:k.level,name:k.name,areaSqm:k.areaSqm,expectedPlanVersion:k.plan?.planVersion??0,planImageUrl:A}),pa?.floorId===k.id&&(pa=null),Yt(`已更新「${k.name}」平面底图（${u.name}）。`),await Wt()}catch(A){It(A),U()}}e.querySelectorAll("[data-upload-floor]").forEach(r=>{r.addEventListener("change",()=>{const u=r.dataset.uploadFloor,k=r.files?.[0];u&&k&&lt(u,k)})});const De=e.querySelector("[data-single-floor-drop]");De&&i.scope.canEditDeployment&&d.spatial&&(De.addEventListener("dragover",r=>{r.preventDefault(),De.classList.add("is-drop-active")}),De.addEventListener("dragleave",()=>{De.classList.remove("is-drop-active")}),De.addEventListener("drop",r=>{r.preventDefault(),De.classList.remove("is-drop-active");const u=De.dataset.singleFloorDrop,k=Array.from(r.dataTransfer?.files??[]).find(A=>A.type.startsWith("image/"));u&&k&&lt(u,k)})),e.querySelector("[data-clear-floor-plan]")?.addEventListener("click",r=>{const u=r.currentTarget.dataset.clearFloorPlan,k=z.floors.find(A=>A.id===u);!u||!k||(bt(),ta={title:`清空「${k.name}」平面底图`,body:"清空后本层将回到无图状态（不会删除已绑定的设备物理安装记录）。确认清空吗？",confirmLabel:"确认清空",danger:!0,action:{kind:"clear_floor_plan",floorId:u}},U())}),e.querySelectorAll("[data-open-lightbox]").forEach(r=>{r.addEventListener("click",u=>{u.stopPropagation();const k=r.dataset.lbTitle??"平面底图预览",A=r.dataset.lbSrc??"";A&&(za={title:k,imageUrl:A},U())})}),e.querySelector("[data-close-lightbox]")?.addEventListener("click",()=>{za=null,U()}),e.querySelector("[data-lightbox-scrim]")?.addEventListener("click",r=>{r.target===r.currentTarget&&(za=null,U())});function St(r,u){if(!r||u.length===0)return;const k=$a(r),A=new Map;k.forEach(Se=>{const Fe=zn(Se.name)??Se.name.toUpperCase();A.set(Fe,A.has(Fe)?null:Se)}),!pn&&(va.push(...u.map(Se=>{const Fe=zn(Se.name),nt=Fe?A.get(Fe):void 0;return{id:crypto.randomUUID(),file:Se,matchedFloorId:nt?.id??null,error:Se.type&&!Se.type.startsWith("image/")?"文件不是图片，请移除后选择楼层图":void 0}})),Ot="",dn=!0,U())}e.querySelector("[data-batch-upload-floors]")?.addEventListener("change",r=>{const u=r.currentTarget;St(u.dataset.batchUploadFloors??"",Array.from(u.files??[]))});const Lt=e.querySelector("[data-batch-dropzone]");Lt&&i.scope.canEditDeployment&&d.spatial&&(Lt.addEventListener("dragover",r=>{r.preventDefault(),to||(to=!0,Lt.style.borderColor="var(--pacom-accent-solid)",Lt.style.background="var(--pacom-accent-soft)")}),Lt.addEventListener("dragleave",()=>{to=!1,Lt.style.borderColor="",Lt.style.background=""}),Lt.addEventListener("drop",r=>{r.preventDefault(),to=!1;const u=Array.from(r.dataTransfer?.files??[]);St(Lt.dataset.batchDropzone??"",u)})),e.querySelectorAll("[data-batch-override-floor]").forEach(r=>{r.addEventListener("change",()=>{const u=va.find(k=>k.id===r.dataset.batchOverrideFloor);u&&(u.matchedFloorId=r.value||null,U())})}),e.querySelector("[data-cancel-batch-upload]")?.addEventListener("click",()=>{va=[],U()}),e.querySelectorAll("[data-remove-batch-file]").forEach(r=>{r.onclick=()=>{pn||(va=va.filter(u=>u.id!==r.dataset.removeBatchFile),U())}}),e.querySelector("[data-confirm-batch-upload]")?.addEventListener("click",async()=>{if(pn||!i.scope.canEditDeployment||!t.upsertFloor)return;const r=$a(ge);if(!Tl(va,r).ready){Ot="请逐张选择不同的目标楼层，或移除不需要的文件。",U();return}const u=[...va];pn=!0,Ot="",U();for(const k of u){const A=r.find(Se=>Se.id===k.matchedFloorId);try{if(!i.scope.allowedFloorIds.includes(A.id))throw new Error("当前账号无法更换该楼层图纸");const Se=await as(k.file,1800,.84);await t.upsertFloor({id:A.id,buildingId:A.buildingId,kind:A.kind,level:A.level,name:A.name,areaSqm:A.areaSqm,expectedPlanVersion:A.plan?.planVersion??0,planImageUrl:Se}),va=va.filter(Fe=>Fe.id!==k.id),ao.push(`${k.file.name} → ${A.name}`),pa?.floorId===A.id&&(pa=null)}catch(Se){k.error=sa(Se)}}pn=!1,va.length?Ot="以下文件未导入。成功文件已单独记录，重试只处理剩余文件。":(xt=`已导入 ${ao.length} 张底图：${ao.join("、")}。`,bt()),await Wt(),dn||bi()}),e.querySelectorAll("[data-apply-zone-tpl]").forEach(r=>{r.addEventListener("click",async()=>{const u=er.find(A=>A.key===r.dataset.applyZoneTpl),k=z.floors.find(A=>A.id===r.dataset.tplFloor);if(!(!u||!k))try{for(const A of u.items)await t.upsertZone?.({floorId:k.id,name:`${k.name} ${A.suffix}`,category:A.category});xt=`已按「${u.label}」模板为 ${k.name} 创建 ${u.items.length} 个功能区。`,await Wt()}catch(A){It(A),U()}})}),e.querySelector("[data-attach-doc]")?.addEventListener("change",async r=>{const u=r.currentTarget,k=u.dataset.attachDoc,A=u.files?.[0],Se=z.floors.find(nt=>nt.id===k);if(!k||!A||!Se||!t.attachFloorDoc)return;const Fe=A.size>=1024*1024?`${(A.size/(1024*1024)).toFixed(1)} MB`:`${Math.max(1,Math.round(A.size/1024))} KB`;try{if(!A.size||A.size>4*1024*1024)throw new Error("请选择非空且不超过 4 MB 的工程资料。");dr(A.name,A.type);const nt=await ar(A);if(Dt||Oe!==k)return;await t.attachFloorDoc({floorId:k,name:A.name,category:Bc(A.name),boundScope:`${Se.name} ｜ 工程资料`,planVersion:Se.plan?.planVersion,updatedAt:new Date().toISOString().slice(0,10),size:Fe,fileUrl:nt,mimeType:A.type||void 0}),xt=`已为 ${Se.name} 关联文档「${A.name}」。`,await qt(),U()}catch(nt){It(nt),U()}}),e.querySelectorAll("[data-doc-category]").forEach(r=>{r.addEventListener("change",async()=>{const u=r.dataset.docCategory;if(!(!u||!t.updateFloorDocCategory))try{await t.updateFloorDocCategory(u,r.value),xt=`已更新资料分类为「${r.value}」。`,await qt(),U()}catch(k){It(k),U()}})}),e.querySelectorAll("[data-del-doc]").forEach(r=>{r.addEventListener("click",()=>{const u=r.dataset.delDoc,k=we.find(A=>A.id===u);!u||!k||(bt(),ta={title:`移除工程资料「${k.name}」`,body:"移除后将不再在此楼层的工程资料列表中显示，确认移除吗？",confirmLabel:"确认移除",danger:!0,action:{kind:"delete_doc",docId:u}},U())})}),e.querySelectorAll("[data-preview-doc]").forEach(r=>{r.addEventListener("click",async()=>{const u=we.find(A=>A.id===r.dataset.previewDoc);if(!u)return;const k=ae;try{const A=await pr(t,u);if(Dt||k!==ae||Oe!==u.floorId||!we.some(Se=>Se.id===u.id))return;A.type.startsWith("image/")&&!u.name.toLowerCase().endsWith(".dwg")?za={title:u.name,imageUrl:A.url}:(ur(u.name,A.blob),xt="已下载工程附件「"+u.name+"」。")}catch(A){if(Dt||k!==ae)return;It(A)}U()})}),e.querySelector("[data-add-zone]")?.addEventListener("submit",async r=>{r.preventDefault();const u=r.currentTarget.dataset.addZone,k=new FormData(r.currentTarget),A=String(k.get("zoneName")??"").trim(),Se=String(k.get("zoneCat")??"office");if(A)try{await t.upsertZone?.({floorId:u,name:A,category:Se}),xt=`已添加功能区「${A}」。`,await Wt()}catch(Fe){It(Fe),U()}}),e.querySelectorAll("[data-zone-list-draw]").forEach(r=>{r.addEventListener("click",()=>{const u=z.floors.find(A=>A.id===Oe),k=z.zones.find(A=>A.id===r.dataset.zoneListDraw&&A.floorId===Oe);!u||!k||!Cs(u).canWrite(k.id)||(c.open(u,k),U(),e.querySelector("[data-zone-name], [data-zone-reload]")?.focus())})}),e.querySelectorAll("[data-edit-zone]").forEach(r=>{r.addEventListener("click",()=>{Vt=r.dataset.editZone??null,U()})}),e.querySelector("[data-cancel-edit-zone]")?.addEventListener("click",()=>{Vt=null,U()}),e.querySelector("[data-save-edit-zone]")?.addEventListener("submit",async r=>{r.preventDefault();const u=r.currentTarget,k=new FormData(u),A=String(k.get("zName")??"").trim(),Se=String(k.get("zCat")??"office");if(A)try{await t.upsertZone?.({id:u.dataset.saveEditZone,floorId:u.dataset.zoneFloor,name:A,category:Se,expectedRevision:z.zones.find(Fe=>Fe.id===u.dataset.saveEditZone)?.revision??0}),Vt=null,xt=`已更新功能区「${A}」。`,await Wt()}catch(Fe){It(Fe),U()}}),e.querySelectorAll("[data-del-zone]").forEach(r=>{r.addEventListener("click",()=>{const u=r.dataset.delZone,k=z.zones.find(A=>A.id===u);k&&xi(k)})}),e.querySelectorAll("[data-open-copy-zones]").forEach(r=>{r.addEventListener("click",()=>{const u=r.dataset.openCopyZones??null;bt(),oo=u,Ta=new Set,U()})}),e.querySelectorAll("[data-copy-preset]").forEach(r=>{r.addEventListener("click",()=>{const u=r.dataset.copyPreset,k=$a(ge).filter(A=>A.id!==oo);u==="empty"?Ta=new Set(k.filter(A=>A.kind==="above"&&z.zones.filter(Se=>Se.floorId===A.id).length===0).map(A=>A.id)):u==="above"?Ta=new Set(k.filter(A=>A.kind==="above").map(A=>A.id)):Ta.clear(),U()})}),e.querySelectorAll("[data-copy-target-floor]").forEach(r=>{r.addEventListener("change",()=>{const u=r.dataset.copyTargetFloor;u&&(r.checked?Ta.add(u):Ta.delete(u),U())})}),e.querySelector("[data-confirm-copy-zones]")?.addEventListener("click",async r=>{const u=r.currentTarget.dataset.confirmCopyZones,k=Array.from(Ta);if(!(!u||k.length===0))try{const A=await t.copyZonesToFloors?.(u,k)??0;bt(),Ta.clear(),xt=`已将当前层功能区复用至 ${k.length} 个目标楼层（共新增 ${A} 个功能区）。`,await Wt()}catch(A){It(A),U()}}),e.querySelectorAll("[data-scrubber-floor]").forEach(r=>{r.addEventListener("click",async()=>{const u=r.dataset.scrubberFloor;u&&(wa(u),await qt(),U(),e.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0}))})}),e.querySelector("[data-compact-search]")?.addEventListener("click",()=>{da=!0,U(),e.querySelector("[data-dep-canvas-search]")?.focus()});const xa=e.querySelector("[data-dep-canvas-search]");xa?.addEventListener("focus",()=>{da||(da=!0,U(),e.querySelector("[data-dep-canvas-search]")?.focus())}),Ua(xa,r=>{La=r.currentTarget.value,da=!0,U();const u=e.querySelector("[data-dep-canvas-search]");u&&(u.focus(),u.setSelectionRange(La.length,La.length))}),e.querySelector("[data-toggle-hud-pool]")?.addEventListener("click",()=>{da=!da,U()}),e.querySelector("[data-close-hud-pool]")?.addEventListener("click",()=>{da=!1,U();const r=e.querySelector("[data-compact-search]");(r?.getClientRects().length?r:e.querySelector("[data-toggle-hud-pool]"))?.focus()}),e.querySelectorAll("[data-dev-filter]").forEach(r=>{r.addEventListener("click",()=>{Mt=r.dataset.devFilter??"all",U()})}),e.querySelectorAll("[data-brush]").forEach(r=>{r.addEventListener("click",()=>{Fa=r.dataset.brush??"device",U()})}),e.querySelectorAll("[data-dep-zoom]").forEach(r=>{r.addEventListener("click",()=>{const u=r.dataset.depZoom;u==="in"?X=Math.min(2.6,Number((X+.2).toFixed(2))):u==="out"?X=Math.max(.6,Number((X-.2).toFixed(2))):(X=1,b=0,h=0),Bo()})});const Qt=e.querySelector('[data-role="dep-stage"]');if(Qt&&!le){let r=!1,u=0,k=0,A=0,Se=0;Qt.addEventListener("pointerdown",nt=>{nt.target?.closest("button, input, select, .pacom-hud-search-wrap, .dep-canvas-mode-pill, .dep-canvas-toast")||(r=!0,u=nt.clientX,k=nt.clientY,A=b,Se=h,Qt.classList.add("is-panning"),Qt.setPointerCapture?.(nt.pointerId))}),Qt.addEventListener("pointermove",nt=>{r&&(b=A+(nt.clientX-u),h=Se+(nt.clientY-k),Bo())});const Fe=()=>{r&&(r=!1,Qt.classList.remove("is-panning"))};Qt.addEventListener("pointerup",Fe),Qt.addEventListener("pointercancel",Fe),Qt.addEventListener("wheel",nt=>{nt.preventDefault();const kt=nt.deltaY<0?.12:-.12;X=Math.max(.6,Math.min(2.6,Number((X+kt).toFixed(2)))),Bo()},{passive:!1}),Qt.addEventListener("dblclick",nt=>{nt.target?.closest("button")||(X=1,b=0,h=0,Bo())})}e.querySelectorAll("[data-drag-pin]").forEach(r=>{r.addEventListener("pointerdown",u=>{if(u.button!==0||le||Fa!=="device"||!i.scope.canEditDeployment)return;const k=e.querySelector('[data-role="deploy-plan"]');if(!k)return;const A=r.dataset.dragPin,Se=r.style.left,Fe=r.style.top,nt=u.clientX,kt=u.clientY;let Tt=!1,Ht=.5,At=.5;const la=ga=>{const hn=Math.hypot(ga.clientX-nt,ga.clientY-kt);if(!Tt&&hn<5)return;Tt=!0,r.classList.add("is-dragging");const Dn=k.getBoundingClientRect();Ht=Math.max(.02,Math.min(.98,(ga.clientX-Dn.left)/Dn.width)),At=Math.max(.02,Math.min(.98,(ga.clientY-Dn.top)/Dn.height)),r.style.left=`${(Ht*100).toFixed(2)}%`,r.style.top=`${(At*100).toFixed(2)}%`},Fn=()=>{Mo=void 0,window.removeEventListener("pointermove",la),window.removeEventListener("pointerup",_i),window.removeEventListener("pointercancel",oa),r.classList.remove("is-dragging")},oa=()=>{Fn(),r.style.left=Se,r.style.top=Fe};Mo=oa;const _i=async()=>{if(Fn(),Dt||!Tt)return;Ge=!0,window.setTimeout(()=>{Ge=!1},120);const ga=P.find(hn=>hn.id===A);if(ga){if(ga.planPoint&&Math.abs(ga.planPoint.x-Ht)<.001&&Math.abs(ga.planPoint.y-At)<.001){r.style.left=Se,r.style.top=Fe;return}try{const hn=z.floors.find(Dn=>Dn.id===Oe)?.plan?.planVersion??1;await t.updateDevicePlanPoint({deviceId:ga.id,floorId:Oe,planVersion:hn,x:Ht,y:At,expectedVersion:ga.version}),Yt(`已拖拽微调「${ga.name}」坐标（硬件绑定与物理复核保持不变）。`),await qt(),U()}catch(hn){r.style.left=Se,r.style.top=Fe,It(hn),U()}}};window.addEventListener("pointermove",la),window.addEventListener("pointerup",_i),window.addEventListener("pointercancel",oa)})}),Ua(e.querySelector("[data-list-search]"),r=>{Te=r.currentTarget.value,U();const u=e.querySelector("[data-list-search]");u&&(u.focus(),u.setSelectionRange(Te.length,Te.length))}),e.querySelector("[data-list-filter]")?.addEventListener("change",r=>{Ye=r.currentTarget.value??"all",U()}),e.querySelector("[data-list-cat-filter]")?.addEventListener("change",r=>{st=r.currentTarget.value??"all",U()}),e.querySelector("[data-clear-list-filter]")?.addEventListener("click",()=>{Te="",Ye="all",st="all",U()}),e.querySelectorAll("[data-refresh-dep]").forEach(r=>{r.addEventListener("click",async()=>{await Wt(),e.querySelector("[data-refresh-dep]")?.focus({preventScroll:!0})})}),e.querySelector("[data-create-dev]")?.addEventListener("submit",async r=>{if(r.preventDefault(),!t.createDeploymentDevice)return;const u=new FormData(r.currentTarget),k=String(u.get("devName")??"").trim(),A=String(u.get("devPreset")??"sensor"),Se=String(u.get("devZone")??"")||null,Fe=ti.find(nt=>nt.key===A)??ti[0];if(!(!k||!Oe))try{const nt=await t.createDeploymentDevice({projectId:qe,buildingId:ge,floorId:Oe,logicalZoneId:Se,name:k,category:Fe.category,defaultProxy:Fe.defaultProxy,defaultRelay:Fe.defaultRelay});bt(),ht=nt.id,Bt=!0,ea="binding",ie=!1;const kt=!!z.floors.find(Tt=>Tt.id===Oe)?.plan;le=f==="device_marking"&&kt,!kt&&f==="device_marking"&&(da=!0),Yt(le?`已新增「${k}」（待入网 ｜ 未标记），请点击平面图落点。`:`已新增「${k}」（待入网 ｜ 未标记，${Fe.hint}）。`),await qt(),ua(P.find(Tt=>Tt.id===nt.id)),U()}catch(nt){Ot=sa(nt),U()}}),e.querySelectorAll("[data-pick-dev]").forEach(r=>{r.addEventListener("click",u=>{if(u.stopPropagation(),Ge)return;ht=r.dataset.pickDev??null,Bt=!0,ea="binding",ie=!1;const k=P.find(A=>A.id===ht);ua(k),U()})}),e.querySelectorAll("[data-open-dev-drawer]").forEach(r=>{r.addEventListener("click",u=>{if(u.target?.closest("button"))return;ht=r.dataset.openDevDrawer??null,Bt=!0,ea="binding",ie=!1;const k=P.find(A=>A.id===ht);ua(k),U()})}),e.querySelectorAll("[data-open-dev-params]").forEach(r=>{r.addEventListener("click",u=>{u.stopPropagation(),As="more",ht=r.dataset.openDevParams??null,Bt=!0,ea="params",ie=!1;const k=P.find(A=>A.id===ht);ua(k),U()})}),e.querySelectorAll("[data-quick-verify-dev]").forEach(r=>{r.addEventListener("click",async u=>{u.stopPropagation();const k=P.find(A=>A.id===r.dataset.quickVerifyDev);if(!(!k||!k.hardwareBinding))try{await t.updateDeviceHardwareBinding({deviceId:k.id,gatewayId:k.hardwareBinding.gatewayId,protocol:k.hardwareBinding.protocol,networkAddress:k.hardwareBinding.networkAddress,portOrChannel:k.hardwareBinding.portOrChannel,modbusUnitId:k.hardwareBinding.modbusUnitId,physicalInstalled:!0,expectedVersion:k.version}),xt=`已完成「${k.name}」现场物理安装一键复核。`,await qt(),ht===k.id&&ua(P.find(A=>A.id===k.id)),U()}catch(A){It(A),U()}})}),e.querySelectorAll("[data-toggle-edit-dev-meta]").forEach(r=>{r.addEventListener("click",()=>{ie=!ie,U()})}),e.querySelector("[data-save-dev-meta]")?.addEventListener("submit",async r=>{if(r.preventDefault(),!t.updateDeploymentDevice)return;const u=r.currentTarget,k=u.dataset.saveDevMeta,A=new FormData(u),Se=String(A.get("editDevName")??"").trim(),Fe=String(A.get("editDevZone")??"")||null;if(Se)try{await t.updateDeploymentDevice(k,{name:Se,logicalZoneId:Fe}),ie=!1,xt=`已更新设备基础信息「${Se}」。`,await qt(),U()}catch(nt){It(nt),U()}}),e.querySelector("[data-del-dev]")?.addEventListener("click",r=>{const u=r.currentTarget.dataset.delDev,k=P.find(A=>A.id===u);!u||!k||(bt(),ta={title:`删除设备「${k.name}」`,body:"将同步移除该设备的平面坐标、硬件绑定、关联灯点及分组成员引用，此操作不可撤销。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_device",deviceId:u}},U())}),e.querySelector("[data-open-plan-swap-review]")?.addEventListener("click",r=>{const u=r.currentTarget.dataset.openPlanSwapReview??Oe;bt(),Fo=u,U()}),e.querySelector("[data-clear-plan-alert]")?.addEventListener("click",async r=>{const u=r.currentTarget.dataset.clearPlanAlert;if(!(!u||!t.clearPlanChangeAlert))try{const k=N[u];if(!k||u!==Oe)return;await t.clearPlanChangeAlert(u,{expectedPlanVersion:k.currentVersion,devices:P.filter(A=>A.floorId===u&&A.planPoint).map(A=>({deviceId:A.id,version:A.version})),lightMarkers:W.filter(A=>A.floorId===u).map(({id:A,x:Se,y:Fe})=>({id:A,x:Se,y:Fe}))}),await qt(),delete N[u],bt(),Yt("已确认换图后的设备点位无误，请前往「交付验收」重新执行全层自检后方可冻结新版本。"),U()}catch(k){It(k),U()}}),e.querySelectorAll("[data-drawer-tab]").forEach(r=>{r.addEventListener("click",()=>{ea=r.dataset.drawerTab??"binding",U()})}),e.querySelector("[data-close-sel]")?.addEventListener("click",Li),e.querySelectorAll("[data-toggle-place]").forEach(r=>{r.addEventListener("click",()=>{f!=="device_marking"?(f="device_marking",le=!0):le=!le,U()})}),e.querySelectorAll("[data-binding-field]").forEach(r=>{const u=()=>{const k=P.find(Se=>Se.id===ht);if(!k||((!H||H.deviceId!==k.id)&&ua(k),!H))return;const A=r.dataset.bindingField;if(A==="protocol"?H.protocol=r.value:A==="gatewayId"?H.gatewayId=r.value:A==="networkAddress"?H.networkAddress=r.value:A==="portOrChannel"?H.portOrChannel=r.value:A==="modbusUnitId"&&(H.modbusUnitId=r.value),A==="protocol"){const Se=e.querySelector("[data-modbus-unit]");Se&&(Se.hidden=!r.value.startsWith("modbus_"))}be.set(k.id,{draft:{...H},version:be.get(k.id)?.version??k.version})};r.addEventListener("input",u),r.addEventListener("change",u)}),e.querySelector("[data-toggle-phys]")?.addEventListener("click",()=>{const r=P.find(u=>u.id===ht);r&&((!H||H.deviceId!==r.id)&&ua(r),H&&(H.physicalInstalled=!H.physicalInstalled,be.set(r.id,{draft:{...H},version:be.get(r.id)?.version??r.version})),U())}),e.querySelectorAll("[data-ping-dev]").forEach(r=>{r.addEventListener("click",u=>{u.stopPropagation();const k=P.find(A=>A.id===r.dataset.pingDev);k&&Mn("identify",k.id,[k.id],k.floorId)})}),e.querySelector("[data-add-light-marker]")?.addEventListener("click",async r=>{if(!t.addLightMarker)return;const u=r.currentTarget.dataset.addLightMarker,k=W.filter(A=>A.deviceId===u).length+1;try{await t.addLightMarker({deviceId:u,floorId:Oe,channel:`回路 ${k}`,label:`照明点位 ${k}`,x:Math.min(.86,.35+k*.1),y:.42}),Fa="light_marker",Yt(`已新增「回路 ${k}」可视化灯点。`),await qt(),U()}catch(A){It(A),U()}}),e.querySelectorAll("[data-del-light-marker]").forEach(r=>{r.addEventListener("click",async()=>{if(!t.deleteLightMarker)return;const u=r.dataset.delLightMarker;if(u)try{await t.deleteLightMarker(u),await qt(),U()}catch(k){It(k),U()}})}),e.querySelectorAll("[data-toggle-mesh-role]").forEach(r=>{r.addEventListener("click",async()=>{if(!t.updateMeshRole)return;const u=r.dataset.meshDev,k=r.dataset.toggleMeshRole,A=ee[u]??{proxy:!1,relay:!1,meshUuid:tr(Oe)};try{await t.updateMeshRole(u,Oe,{[k]:!A[k]}),pa?.floorId===Oe&&(pa=null),Yt(`已更新节点 ${k.toUpperCase()} 状态，请前往「设备网络」重新同步边缘。`),await qt(),U()}catch(Se){It(Se),U()}})}),e.querySelector('[data-role="deploy-plan"]')?.addEventListener("click",async r=>{if(Ge)return;const u=P.find(Fe=>Fe.id===ht),k=r.currentTarget.getBoundingClientRect(),A=Math.max(.02,Math.min(.98,(r.clientX-k.left)/k.width)),Se=Math.max(.02,Math.min(.98,(r.clientY-k.top)/k.height));if(le&&u){try{const Fe=z.floors.find(nt=>nt.id===Oe)?.plan?.planVersion??1;await t.updateDevicePlanPoint({deviceId:u.id,floorId:Oe,planVersion:Fe,x:A,y:Se,expectedVersion:u.version}),le=!1,Yt(`已更新「${u.name}」图上坐标（硬件绑定与物理复核保持不变）。`),await qt(),U()}catch(Fe){It(Fe),U()}return}if(Fa==="light_marker"&&u?.category==="lighting"&&i.scope.canEditDeployment&&t.addLightMarker){const Fe=W.filter(nt=>nt.deviceId===u.id).length+1;try{await t.addLightMarker({deviceId:u.id,floorId:Oe,channel:`回路 ${Fe}`,label:`灯点 ${Fe}`,x:Number(A.toFixed(4)),y:Number(Se.toFixed(4))}),Yt(`已为「${u.name}」布置「回路 ${Fe}」可视化灯点。`),await qt(),U()}catch(nt){It(nt),U()}}}),e.querySelector("[data-discard-binding]")?.addEventListener("click",async()=>{const r=ht;r&&(be.delete(r),await qt(),ua(P.find(u=>u.id===r)),U(),e.querySelector('[data-binding-field="networkAddress"]')?.focus())}),e.querySelector('[data-role="binding-form"]')?.addEventListener("submit",async r=>{r.preventDefault();const u=P.find(nt=>nt.id===ht);if(!u)return;const k=new FormData(r.currentTarget),A=String(k.get("gatewayId")??"").trim(),Se=String(k.get("networkAddress")??"").trim(),Fe=String(k.get("portOrChannel")??"").trim();if(u.category!=="gateway"&&!A){aa="请先为本层登记并选择所属上游网关，再保存硬件绑定。",U();return}if(!Se){aa="请填写设备网络地址或通信主题后再保存硬件绑定。",U();return}try{await t.updateDeviceHardwareBinding({deviceId:u.id,gatewayId:u.category==="gateway"?u.id:A,protocol:String(k.get("protocol")),networkAddress:Se,portOrChannel:Fe,modbusUnitId:String(k.get("protocol")).startsWith("modbus_")&&k.get("modbusUnitId")?Number(k.get("modbusUnitId")):void 0,physicalInstalled:H?.deviceId===u.id?H.physicalInstalled:u.physicalInstalled,expectedVersion:be.get(u.id)?.version??u.version}),be.delete(u.id),aa="",pa?.floorId===Oe&&(pa=null),Yt(`已保存「${u.name}」硬件绑定与物理复核状态。`),await qt(),ht===u.id&&ua(P.find(nt=>nt.id===u.id)),U()}catch(nt){It(nt),U()}}),e.querySelector("[data-retry-device-params]")?.addEventListener("click",async()=>{await qt(),U()});const Ra=e.querySelector("[data-save-dev-params]");if(Ra){const r=Ra.dataset.saveDevParams,u=P.find(Se=>Se.id===r),k=M.get(r),A=Ra.querySelector("[type=submit]");if(u&&k?.state==="loaded"&&i.scope.canEditDeployment&&t.saveDeviceParams){const Se=t.saveDeviceParams.bind(t);Ra.addEventListener("input",()=>{A.disabled=Re.has(r)||!rl(Ra,u,k.values)}),Ra.addEventListener("submit",async Fe=>{Fe.preventDefault();const nt=rl(Ra,u,k.values);if(!(!nt||Re.has(r)||!i.scope.canEditDeployment||Oe!==u.floorId||M.get(r)!==k)){A.disabled=!0,Re.add(r);try{if(await Se(r,u.floorId,nt,k.signature),Dt||Oe!==u.floorId)return;pa?.floorId===u.floorId&&(pa=null),Yt("已保存设备自治参数，请重新同步边缘配置并执行全层自检。"),await qt()}catch(kt){!Dt&&Oe===u.floorId&&(M.set(r,{state:"error",message:"参数未确认保存，请重新读取。"+sa(kt)}),It(kt))}finally{Re.delete(r),!Dt&&Oe===u.floorId&&U()}}})}}e.querySelector("[data-ftt-test]")?.addEventListener("click",()=>{const r=P.find(u=>u.id===ht);r&&yi(r)}),e.querySelectorAll("[data-ftt-dev]").forEach(r=>{r.addEventListener("click",u=>{u.stopPropagation();const k=P.find(A=>A.id===r.dataset.fttDev);k&&yi(k)})}),e.querySelectorAll("[data-batch-ftt]").forEach(r=>{r.addEventListener("click",()=>void $i(Oe))}),e.querySelectorAll("[data-floor-ftt]").forEach(r=>{r.addEventListener("click",()=>{const u=r.dataset.floorFtt;u&&$i(u)})}),e.querySelector("[data-dismiss-ftt]")?.addEventListener("click",()=>{pa=null,U()}),e.querySelectorAll("[data-export-inv]").forEach(r=>{r.addEventListener("click",()=>kr())}),e.querySelector("[data-group-select-ls]")?.addEventListener("click",()=>{if(!Gt)return;const r=P.filter(k=>sn(k)&&(k.category==="lighting"||k.category==="sensor")).map(k=>k.id),u=new Set([...Gt.draftMemberIds,...r]);Gt.draftMemberIds=Array.from(u),Ot="",U()}),e.querySelector("[data-save-group]")?.addEventListener("submit",async r=>{if(r.preventDefault(),!t.upsertDeviceGroup)return;const u=r.currentTarget,k=u.dataset.saveGroup||void 0,A=new FormData(u),Se=String(A.get("gName")??"").trim(),Fe=A.get("gTrack")??"mesh_auto",nt=String(A.get("gType")??"灯光联动组"),kt=Array.from(new Set(A.getAll("gMemberIds").map(Ht=>String(Ht)).filter(Boolean)));if(!Se)return;const Tt=kt.map(Ht=>P.find(At=>At.id===Ht)).filter(Ht=>!!(Ht&&Ht.category!=="gateway"));if(Fe==="mesh_auto"&&nt.includes("灯")&&!Tt.some(Ht=>Ht.category==="lighting")){Ot="端侧灯光联动组至少需勾选 1 台照明执行设备（驱动器 / 开关面板），不可创建仅含网关或传感器的空壳组；可点击上方「一键勾选本层照明与传感」。",U();return}if(Tt.length===0){Ot="请至少选择 1 台受控末端或传感器设备，不可创建空壳分组。",U();return}try{await t.upsertDeviceGroup({id:k,track:Fe,groupType:nt,name:Se,floorId:Oe,includesAdapter:Fe==="mesh_auto",deviceIds:kt}),bt(),Yt(`${k?"已更新":"已新建"}${Fe==="mesh_auto"?"端侧蓝牙 Mesh 自治组":"云端业务分组"}「${Se}」（${kt.length} 台成员）。`),await qt(),U()}catch(Ht){Ot=sa(Ht),U()}}),e.querySelectorAll("[data-del-group]").forEach(r=>{r.addEventListener("click",()=>{const u=r.dataset.delGroup,k=Ce.find(A=>A.id===u);!u||!k||(bt(),ta={title:`删除设备分组「${k.name}」`,body:"删除分组不会移除成员设备，但会解除该群组的批量联动配置。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_group",groupId:u}},U())})}),e.querySelectorAll("[data-test-group]").forEach(r=>{r.addEventListener("click",()=>{const u=Ce.find(A=>A.id===r.dataset.testGroup);if(!u)return;const k=P.filter(A=>u.deviceIds.includes(A.id)&&A.category!=="gateway");k.length&&Mn("group_test",u.id,k.map(A=>A.id),Oe)})}),e.querySelector("[data-run-mesh-check]")?.addEventListener("click",()=>xr()),e.querySelector("[data-clear-mesh-findings]")?.addEventListener("click",()=>{tt=[],U()}),e.querySelector("[data-sync-edge]")?.addEventListener("click",async()=>{if(!t.syncEdgeGateway||!Oe){It("当前未选中可同步的楼层或后端同步接口未就绪。"),U();return}const r=Oe;if(!i.scope.canEditDeployment||!Xa(z,i.scope,r)||fe.has(r))return;const u=Z[r]??$e;fe.add(r),U();try{const k=await t.syncEdgeGateway(r);if(Dt)return;Z[r]=k;const A=u.dirty||k.version!==u.version;A&&(delete D[r],pa?.floorId===r&&(pa=null)),Oe===r&&($e=k,f==="device_network"&&Yt(A?`已同步边缘基线 v${k.version}，请重新执行全层自检。`:`本层已是最新边缘基线 v${k.version}。`))}catch(k){!Dt&&Oe===r&&It(k,{label:"前往设备标记绑定网关 →",nav:"device_marking"})}finally{fe.delete(r),!Dt&&Oe===r&&U()}}),e.querySelectorAll("[data-topo-mode]").forEach(r=>{r.addEventListener("click",()=>{pt=r.dataset.topoMode??"mesh",U()})}),e.querySelectorAll("[data-inventory-view]").forEach(r=>{r.onclick=()=>{J=r.dataset.inventoryView==="topology"?"topology":"list",U(),e.querySelector(`[data-inventory-view="${J}"]`)?.focus()}});const Ms=e.querySelector("[data-group-search]");Ua(Ms,r=>{ce=r.currentTarget.value,U(),e.querySelector("[data-group-search]")?.focus()}),e.querySelectorAll("[data-select-group]").forEach(r=>{r.onclick=()=>{pe=r.dataset.selectGroup??null,U(),e.querySelector(`[data-select-group="${CSS.escape(pe??"")}"]`)?.focus()}}),e.querySelectorAll("[data-view-binding]").forEach(r=>{r.onclick=()=>{As="binding",ht=r.dataset.viewBinding??null,Bt=!0,ea="binding",ua(P.find(u=>u.id===ht)),U()}});async function Ai(r,u){const k=[...G.values()].flat().find(Fe=>Fe.id===r);if(!k||!i.scope.allowedFloorIds.includes(k.floorId))return;const A=L,Se=f;f=u,wa(k.floorId),await qt(),!(Oe!==k.floorId||!P.some(Fe=>Fe.id===r))&&(ht=r,Bt=!0,ea="binding",Zt={nav:Se,label:Tn[Se].title,scope:A,deviceId:r},ua(k),U(),e.querySelector('[data-drawer-tab="binding"]')?.focus({preventScroll:!0}))}e.querySelectorAll("[data-open-scoped-device]").forEach(r=>{r.onclick=()=>{Ai(r.dataset.openScopedDevice,"device_list")}}),e.querySelectorAll("[data-topo-jump]").forEach(r=>{r.addEventListener("click",()=>{if(L.level!=="floor"){Ai(r.dataset.topoJump,"device_marking");return}ht=r.dataset.topoJump??null,Bt=!0,ea="binding",ie=!1,Zt={nav:f,label:Tn[f].title},f="device_marking";const u=P.find(k=>k.id===ht);ua(u),U()})}),e.querySelector("[data-retry-connections]")?.addEventListener("click",async r=>{r.currentTarget.disabled=!0,await fn(),U(),(e.querySelector("[data-retry-connections]")??e.querySelector("[data-conn-status-filter]"))?.focus()}),e.querySelector("[data-inspect-connection]")?.addEventListener("click",r=>{rt=r.currentTarget.dataset.inspectConnection??null,et="attention",at="",U(),rt&&e.querySelector(`[data-select-topo-conn="${CSS.escape(rt)}"],[data-expand-conn="${CSS.escape(rt)}"]`)?.focus()}),e.querySelector("[data-toggle-conn-more]")?.addEventListener("click",r=>{r.stopPropagation(),ia=!ia,gt=null,U()}),e.querySelectorAll("[data-toggle-conn-row-menu]").forEach(r=>{r.addEventListener("click",u=>{u.stopPropagation();const k=r.dataset.toggleConnRowMenu??null;gt=gt===k?null:k,ia=!1,U()})}),e.querySelectorAll("[data-select-topo-conn]").forEach(r=>{r.addEventListener("click",()=>{rt=r.dataset.selectTopoConn??null,U()})}),e.querySelectorAll("[data-conn-jump-dev]").forEach(r=>{r.addEventListener("click",async()=>{const u=r.dataset.connJumpDev??null,k=r.dataset.connJumpFloor??"",A=L;k&&wa(k),ht=u,Bt=!0,ea="binding",Zt={nav:"connections",label:"系统接入",scope:A},f="device_list",await qt(),ua(P.find(Se=>Se.id===u)),U()})}),e.querySelector("[data-req-restart-edge]")?.addEventListener("click",()=>{ia=!1,bt(),ta={title:"确认重启边缘服务",body:"重启将导致当前项目边缘网关通信短暂中断约 5 秒，正在进行的实时采集将自动重连。确认执行重启吗？",confirmLabel:"确认重启",danger:!0,action:{kind:"restart_edge",projectId:qe}},U()}),e.querySelectorAll("[data-conn-view]").forEach(r=>{r.addEventListener("click",()=>{he=r.dataset.connView??"list",U()})}),Ua(e.querySelector("[data-conn-search]"),r=>{at=r.currentTarget.value,U();const u=e.querySelector("[data-conn-search]");u&&(u.focus(),u.setSelectionRange(at.length,at.length))}),e.querySelector("[data-conn-status-filter]")?.addEventListener("change",r=>{et=r.currentTarget.value??"all",U()}),e.querySelector("[data-conn-project]")?.addEventListener("change",r=>{const u=r.currentTarget.value,k=e.querySelector("[data-save-conn]"),A=new FormData(k);Cn={projectId:u,buildingId:"",floorId:"",name:String(A.get("cName")??""),protocol:String(A.get("cProto")??"bacnet_ip"),endpoint:String(A.get("cEndpoint")??"")},U(),e.querySelector("[data-conn-project]")?.focus()}),e.querySelector("[data-conn-bld-select]")?.addEventListener("change",r=>{const u=r.currentTarget.value,k=e.querySelector('[data-save-conn] select[name="cFloor"]');if(!k)return;if(!u){k.disabled=!0,k.innerHTML='<option value="">全项目不限楼层</option>';return}k.disabled=!1;const A=$a(u);k.innerHTML=`<option value="">整栋 / 不限楼层</option>${A.map(Se=>`<option value="${n(Se.id)}">${n(Se.name)}</option>`).join("")}`}),e.querySelector("[data-save-conn]")?.addEventListener("submit",async r=>{if(r.preventDefault(),!t.upsertConnection)return;const u=r.currentTarget,k=u.dataset.saveConn||void 0,A=new FormData(u),Se=String(A.get("cName")??"").trim(),Fe=String(A.get("cProto")??"bacnet_ip"),nt=String(A.get("cEndpoint")??"").trim(),kt=String(A.get("cBuilding")??"").trim(),Tt=String(A.get("cFloor")??"").trim(),Ht=Xe.find(At=>At.id===k)?.projectId??String(A.get("cProject")??Cn?.projectId??"");if(Cn={projectId:Ht,name:Se,buildingId:kt,floorId:Tt,protocol:Fe,endpoint:nt},!Se||!nt||!z.projects.some(At=>At.id===Ht)||kt&&!z.buildings.some(At=>At.id===kt&&At.projectId===Ht)||Tt&&!z.floors.some(At=>At.id===Tt&&At.buildingId===kt)){Ot="请选择有效的项目和服务范围。",U();return}try{const At=await t.upsertConnection({id:k,projectId:Ht,buildingId:kt,floorId:Tt,name:Se,protocol:Fe,endpoint:nt});bt(),aa="";const la=Nn([At],L,i.scope).length>0;if(xt=`已保存通道「${Se}」。${ts[At.status]?.label??""}`,la)at="",et="all",rt=At.id;else{const Fn=[z.projects.find(oa=>oa.id===At.projectId)?.name,z.buildings.find(oa=>oa.id===At.buildingId)?.name,z.floors.find(oa=>oa.id===At.floorId)?.name].filter(Boolean).join(" / ");xt+=` · 归属 ${Fn}，超出当前查看范围。`}await fn(),U(),la&&e.querySelector(`[data-expand-conn="${CSS.escape(At.id)}"],[data-select-topo-conn="${CSS.escape(At.id)}"]`)?.focus()}catch(At){Ot=sa(At),U(),e.querySelector('[data-save-conn] input[name="cEndpoint"]')?.focus()}}),e.querySelectorAll("[data-del-conn]").forEach(r=>{r.addEventListener("click",()=>{const u=r.dataset.delConn,k=Xe.find(A=>A.id===u);!u||!k||(bt(),gt=null,ta={title:`删除接入通道「${k.name}」`,body:`删除后将停止对端点 ${k.endpoint} 的数据采集与控制下发，此操作不可撤销。确认删除吗？`,confirmLabel:"确认删除",danger:!0,action:{kind:"delete_connection",connectionId:u}},U())})}),e.querySelectorAll("[data-expand-conn]").forEach(r=>{r.addEventListener("click",()=>{const u=r.dataset.expandConn??null;rt=rt===u?null:u,U()})}),e.querySelectorAll("[data-ping-conn]").forEach(r=>{r.addEventListener("click",()=>{const u=Xe.find(k=>k.id===r.dataset.pingConn);u&&Mn("connection_probe",u.id,[],u.floorId||void 0)})}),e.querySelectorAll("[data-copy-endpoint]").forEach(r=>{r.addEventListener("click",async()=>{const u=r.dataset.endpointVal??"",k=r.dataset.copyEndpoint??null;gt=null;try{await navigator.clipboard.writeText(u),fa=k,xt=`已复制接入端点：${u}`,U(),window.setTimeout(()=>{fa=null,U()},1600)}catch{}})}),e.querySelectorAll("[data-acc-filter]").forEach(r=>{r.addEventListener("click",()=>{vi=r.dataset.accFilter??"all",U()})}),e.querySelectorAll("[data-toggle-defer-floor]").forEach(r=>{r.addEventListener("click",async()=>{const u=r.dataset.toggleDeferFloor,k=r.dataset.deferNext==="1";if(!(!u||!t.toggleFloorDeferred||!i.scope.canEditDeployment||!Xa(z,i.scope,u)||re.has(u))){re.add(u);try{const A=await t.toggleFloorDeferred(u,k);if(Dt)return;if(A.includes(u)!==k)throw new Error("本期范围未确认，请重新读取。");if(k?Ie.add(u):Ie.delete(u),delete B[u],await Ca(),Dt)return;const Se=z.floors.find(Fe=>Fe.id===u)?.name??u;xt=k?`已将「${Se}」标为本期不纳入（预留），不再计入缺项与同步分母。`:`已将「${Se}」恢复纳入本期交付范围。`,U()}catch(A){It(A),U()}finally{re.delete(u)}}})});async function _s(r){const u={batch:r,meta:null};Ft=u,U();try{if(!Xa(z,i.scope,r.floorId))throw new Error("完整交付证据需要整层查看权限。");if(!t.getDeliverySnapshotMeta)throw new Error("交付证据接口尚未接入");const k=await t.getDeliverySnapshotMeta(r.id);if(k&&(k.batchId!==r.id||k.floorId!==r.floorId))throw new Error("返回的证据与当前批次或楼层不匹配");u.meta=k??{batchId:r.id,floorId:r.floorId,floorName:z.floors.find(A=>A.id===r.floorId)?.name??r.floorId,snapshotSource:"legacy_missing",planVersion:0,edgeSyncVersion:0,configSignature:"",fttPassedAt:null,devices:[]}}catch(k){u.error="交付证据读取失败。"+sa(k)}!Dt&&Ft===u&&U()}e.querySelectorAll("[data-open-snapshot]").forEach(r=>{r.onclick=()=>{const u=Pe.find(k=>k.id===r.dataset.openSnapshot&&i.scope.allowedFloorIds.includes(k.floorId));u&&(bt(),_s(u))}}),e.querySelector("[data-retry-snapshot]")?.addEventListener("click",()=>{Ft&&_s(Ft.batch)}),e.querySelector("[data-sign-off-delivery]")?.addEventListener("submit",async r=>{if(r.preventDefault(),!t.signOffDeliveryBatch||!i.scope.canReceiveDelivery)return;const u=r.currentTarget,k=u.dataset.signOffDelivery,A=new FormData(u),Se=String(A.get("signRecipient")??"").trim(),Fe=String(A.get("signNote")??"").trim();if(!Se){Ot="请填写接收方签收人姓名与部门后再确认签收。",U();return}if(qn.has(k))return;const nt=Ft;qn.add(k);try{const kt=Ft?.meta;if(!kt||kt.batchId!==k||!kt.configSignature||!Ft||!an(Sa(),Ft.batch,kt).canSignOff)throw new Error("签收证据或授权已变化，请重新核对当前基线");const Tt=await t.signOffDeliveryBatch(k,Se,Fe,kt.configSignature);if(Tt.id!==k||Tt.floorId!==kt.floorId||Tt.versionTag!==nt?.batch.versionTag||Tt.status!=="delivered")throw new Error("尚未收到当前批次的签收确认。");if(await Ca(),Dt||Ft!==nt)return;Ot="",Yt(`交付基线 ${Tt.versionTag} 已由「${Se}」正式签收交付（状态：已交付）。`),await _s(Tt)}catch(kt){!Dt&&Ft===nt&&(Ot=sa(kt),U())}finally{qn.delete(k)}}),e.querySelector("[data-open-reject-form]")?.addEventListener("click",()=>{An=!An,Ot="",U(),An&&e.querySelector("[data-reject-reason-input]")?.focus()}),e.querySelector("[data-cancel-reject-form]")?.addEventListener("click",()=>{An=!1,lo="",Ot="",U()}),e.querySelector("[data-reject-reason-input]")?.addEventListener("input",r=>{lo=r.currentTarget.value}),e.querySelector("[data-confirm-reject-delivery]")?.addEventListener("submit",async r=>{if(r.preventDefault(),!t.rejectDeliveryBatch||!i.scope.canReceiveDelivery)return;const u=r.currentTarget,k=u.dataset.confirmRejectDelivery,A=String(new FormData(u).get("rejectReason")??"").trim();if(lo=A,!A){Ot="请填写具体退回整改原因后再确认退回。",U(),e.querySelector("[data-reject-reason-input]")?.focus();return}if(qn.has(k))return;const Se=Ft;qn.add(k);try{if(!Ft?.meta||!an(Sa(),Ft.batch,Ft.meta).canSignOff||Ft.batch.id!==k||Ft.batch.status!=="frozen")throw new Error("交付批次状态已变化，请重新打开快照后再退回");if(u.inert)return;u.inert=!0;const Fe=Ft.batch,nt=Ft.meta?.configSignature;if(!nt)throw new Error("缺少冻结版本，请刷新交付记录。");const kt=await t.rejectDeliveryBatch(k,A,nt);if(kt.id!==Fe.id||kt.floorId!==Fe.floorId||kt.projectId!==Fe.projectId||kt.versionTag!==Fe.versionTag||kt.status!=="draft")throw new Error("未收到当前批次的退回状态。");if(await Ca(),Dt||Ft!==Se)return;bt(),Yt(`基线 ${kt.versionTag} 已退回整改（原因：${A}）。`),U()}catch(Fe){!Dt&&Ft===Se&&(Ot=sa(Fe),U())}finally{qn.delete(k)}}),e.querySelector("[data-export-snapshot]")?.addEventListener("click",()=>{Ft?.meta&&jr(Ft.batch,Ft.meta)}),e.querySelectorAll("[data-progress-view]").forEach(r=>r.onclick=()=>{Qn=r.dataset.progressView==="history"?"history":"checks",U(),e.querySelector(`[data-progress-view="${Qn}"]`)?.focus({preventScroll:!0})}),e.querySelectorAll("[data-matrix-nav]").forEach(r=>{r.addEventListener("click",async()=>{const u=r.dataset.matrixFloor,k=r.dataset.matrixNav??"device_marking",A=r.dataset.matrixOffline==="1",Se=L;bt(),f=k,u&&wa(u),Zt={nav:"acceptance",label:"配置进度",scope:Se,deviceId:r.dataset.matrixDevice,floorId:u},ht=r.dataset.matrixDevice||null,Bt=!!ht,ht&&(ea="binding"),k==="project_config"&&(S=u?"floor":"overview"),k==="device_list"&&A&&(Ye="offline"),await qt(),U()})});const bn=e.querySelector("[data-confirm-freeze]");bn?.querySelector("[name=freezeNote]")?.addEventListener("input",r=>{Ss=r.currentTarget.value});async function Mi(r){const u=bn?.dataset.confirmFreeze;if(!bn||!u||!i.scope.canEditDeployment||!Xa(z,i.scope,u)||_o.has(u))return;const k=ws,A=()=>!Dt&&k===ws&&un&&u===io,Se=String(new FormData(bn).get("freezeNote")??"").trim();_o.add(u),bn.querySelectorAll("[type=submit],[data-submit-stage-snapshot]").forEach(Fe=>{Fe.disabled=!0});try{let Fe;if(r){if(!t.saveDeliveryStageSnapshot)throw new Error("阶段留档服务不可用。");Fe=await t.saveDeliveryStageSnapshot(u,Se||"阶段性施工留档")}else{const nt=B[u];if(!nt||!Gn(Sa(),u).readyForFormalFreeze)throw new Error("当前楼层的版本或验收条件已变化，请重新核对。");Fe=await t.freezeDeliveryBatch(u,Se||"全层自检通过，正式交付冻结",nt)}if(Dt)return;A()&&(bt(),Yt(r?`已保存阶段留档 ${Fe.versionTag}（已核验 ${Fe.verifiedCount}/${Fe.deviceCount} 台，状态：阶段留档）。`:`已生成正式交付冻结基线 ${Fe.versionTag}（核验 ${Fe.verifiedCount}/${Fe.deviceCount}），可在下方记录中执行「去签收」。`)),f==="acceptance"&&!un&&await Ca()}catch(Fe){A()&&(Ot=sa(Fe))}finally{_o.delete(u),!Dt&&(!un||io===u)&&U()}}bn?.querySelector("[data-submit-stage-snapshot]")?.addEventListener("click",()=>{Mi(!0)}),bn?.addEventListener("submit",r=>{r.preventDefault(),Mi(!1)})}return je?await Ro(je):await Wt(),document.addEventListener("keydown",Es),document.addEventListener("click",Po),ft&&(aa="该楼层不存在或当前账户无法访问。请从项目配置选择可访问的楼宇。",U()),()=>{Dt=!0,oe?.(),oe=void 0,V?.(),ae+=1,zo+=1,Is+=1,document.removeEventListener("keydown",Es),document.removeEventListener("click",Po),Ct=Bs(),En?.abort(),Mo?.(),Oo?.(),g.destroy()}}const ml="pacom.web.home.list-width",fl=400,Bn=320,Cd=12;function qd(){let e=fl;try{const a=na.persistent.getItem(ml),o=Number(a);Number.isFinite(o)&&o>=Bn&&(e=o)}catch{}let t;return{disconnect(){t?.disconnect()},bind(a){t?.disconnect();const o=a.querySelector(".pacom-home-split"),s=o?.querySelector('[role="separator"]');if(!o||!s)return;let l,i=fl,d=e;const g=v=>{d=Math.max(Bn,Math.min(i,Math.round(v))),o.style.setProperty("--home-list-width",d+"px"),s.setAttribute("aria-valuenow",String(d)),s.setAttribute("aria-valuetext",d+" 像素")},m=()=>{const v=o.clientWidth;i=Math.max(Bn,Math.floor(Math.min(v*.7,v-Bn-Cd))),s.setAttribute("aria-valuemin",String(Bn)),s.setAttribute("aria-valuemax",String(i)),g(l?d:e)};function c(){e=d;try{na.persistent.setItem(ml,String(e))}catch{}}m(),t=new ResizeObserver(m),t.observe(o),s.addEventListener("pointerdown",v=>{v.button!==0||!v.isPrimary||(l={id:v.pointerId,initial:d,offset:v.clientX-o.getBoundingClientRect().left-d},s.setPointerCapture(v.pointerId),s.classList.add("is-dragging"))}),s.addEventListener("pointermove",v=>{v.pointerId===l?.id&&g(v.clientX-o.getBoundingClientRect().left-l.offset)}),s.addEventListener("pointerup",v=>{v.pointerId===l?.id&&(g(v.clientX-o.getBoundingClientRect().left-l.offset),d!==l.initial&&c(),l=void 0,s.classList.remove("is-dragging"))}),s.addEventListener("lostpointercapture",()=>{l=void 0,s.classList.remove("is-dragging"),g(e)}),s.addEventListener("keydown",v=>{if(v.altKey||v.ctrlKey||v.metaKey)return;const $=v.shiftKey?32:16,y={ArrowLeft:d-$,ArrowRight:d+$,Home:Bn,End:i};if(!Object.hasOwn(y,v.key))return;v.preventDefault();const x=d;g(y[v.key]),d!==x&&c()})}}}function vl(e){const t=new URLSearchParams;switch(e.level){case"all-projects":t.set("scope","all");break;case"project":t.set("project",e.projectId);break;case"building":t.set("building",e.buildingId);break;case"floor":t.set("floor",e.floorId);break}return"#home?"+t}function Ad(e){const t=e.match(/\b((?:FCU|VAV|AHU|PAU|GW|AP|SW|DM)-\d+)\b/i);if(t?.[1])return t[1].toUpperCase();const a=e.replace(/^[A-Z]?\d+F\s*|[A-Z]?RF\s*|[A-Z]?B\d+\s*/i,"").trim()||e.trim();return a.length>8?`${a.slice(0,7)}…`:a}function ss(e,t){const a=e.telemetry[t];return!a||a.stale||e.connectivity!=="online"||a.value===null||typeof a.value=="number"&&!Number.isFinite(a.value)?null:a.value}function ka(e,t){if(t==="device.restore_auto")return e.category==="lighting"||e.category==="hvac";const[a,o]=t.split(".");return e.category===a&&!!(o&&e.telemetry[o]?.writable)}function gl(e){const t=Ad(e.name);if(e.connectivity==="offline")return`${t} 离线`;const a=e.category==="lighting"?"dimming":e.category==="hvac"?"setpoint":"temp",o=ss(e,a);return o!==null?`${t} ${o}${e.telemetry[a]?.unit??(a==="dimming"?"%":"°C")}`:t}const bl={gateway:"网关",lighting:"照明",hvac:"暖通空调",sensor:"环境传感",meter:"计量表"},Md={queued:{text:"已排队",badge:"pacom-badge--neutral"},dispatched:{text:"已下发网关",badge:"pacom-badge--accent"},verified_success:{text:"回读已确认",badge:"pacom-badge--online"},timeout:{text:"回读超时",badge:"pacom-badge--critical"},rejected:{text:"设备拒绝",badge:"pacom-badge--warning"},failed:{text:"执行失败",badge:"pacom-badge--critical"}},_d=_e("chevron-down",12);function Ae(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function hl(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面"))return 999;const a=t.match(/(-?\d+)/);if(!a)return 0;const o=Number(a[1]);return t.startsWith("B")?-Math.abs(o):o}async function Fd(e,t,a){const o=Ha(await t.getSpatialTree(),a.scope),s=a.scope.canControlDevices,l=a.scope.canManageAlarms,i=a.scope.allowedZoneIds?.length?a.scope.allowedZoneIds:null,d=H=>a.scope.allowedFloorIds.includes(H),g=o.floors.filter(H=>d(H.id)),m=i||o.projects.length<=1&&o.buildings.length<=1&&g.length<=1?"floors-only":o.projects.length>1?"multi-project":o.buildings.length>1?"single-project-multi-building":"single-building",c=m!=="floors-only",v=m==="floors-only"&&g.length<=1;let $=ln(),y="devices";const x=qd(),I=Xn();let f=!1,p="",S="all",L="all";const _=new URLSearchParams(window.location.hash.split("?")[1]??"");_.get("scope")==="all"&&($={level:"all-projects"});const K=g.find(H=>H.id===_.get("floor")),Y=o.buildings.find(H=>H.id===(K?.buildingId??_.get("building"))),Q=o.projects.find(H=>H.id===_.get("project"));Q&&($={level:"project",projectId:Q.id}),Y&&($={level:"building",projectId:Y.projectId,buildingId:Y.id}),K&&Y&&($={level:"floor",projectId:Y.projectId,buildingId:Y.id,floorId:K.id});const oe=_.get("device"),V=_.get("zone");let se=oe,ve=!!oe,Le,ue=oe||K&&!V?"canvas":"list",je="control",Ne="",de=!1,ke="today",z="devices";const q=t.mode==="demo",O=new Set,P=new Set;let G=[],ye=[],Me=[],ne=[],W=null,ee=null,Ve=null,$e=null,Z=[],M=0,fe="",Re=!1,re="",Ce="",we=!1,Xe=0;const We=new Map,Pe=new Map;let Be=[],B=[];function N(H){const be=F(H,G,Be,B);ye=be.alarms,Me=be.orders}const D={devices:new Set,alarms:new Set,orders:new Set};function Ie(H,be){const ie=D[H].size;if(!ie)return String(be);const le=ze($).length;return ie>=le?"暂无数据":`${be}（已读 ${le-ie}/${le} 层）`}function F(H,be,ie,le){return si(H,a.scope,be,ie,le)}let ae=1,Ge=0,ot=0,Je=!1,$t=null,w=!1;function E(H,be){const ie=ha(H);return ie.status==="forbidden"?`当前账号无权查看${be}（403）`:`${be}加载失败：${ie.detail}`}function R(H,be){if(be<=1)return{left:50,top:48};if(be===2)return H===0?{left:56,top:44}:{left:34,top:60};const ie=Math.min(3,Math.ceil(Math.sqrt(be))),le=Math.ceil(be/ie),X=H%ie,b=Math.floor(H/ie),h=ie===1?50:20+60/(ie-1)*X,J=le===1?48:24+52/(le-1)*b;return{left:Math.round(h),top:Math.round(J)}}function T(){return o.zones.filter(H=>!($.level==="floor"&&H.floorId!==$.floorId||i&&!i.includes(H.id)))}function me(H){return[...o.floors.filter(ie=>ie.buildingId!==H?!1:m==="floors-only"?a.scope.allowedFloorIds.includes(ie.id):!0)].sort((ie,le)=>hl(le.name)-hl(ie.name))}function Ee(H){const be=me(H),ie=be.filter(b=>b.kind==="above").sort((b,h)=>b.level-h.level),le=ie.find(b=>!!b.plan),X=ie.find(b=>b.level===1)??ie[0];return le??X??be.find(b=>!!b.plan)??be[0]??null}function ze(H){if(H.level==="floor")return g.filter(be=>be.id===H.floorId);if(H.level==="building")return me(H.buildingId).filter(be=>d(be.id));if(H.level==="project"){const be=new Set(o.buildings.filter(ie=>ie.projectId===H.projectId).map(ie=>ie.id));return g.filter(ie=>be.has(ie.buildingId))}return g}function Ue(H){if(H.level==="all-projects")return"全部项目";const be=o.projects.find(X=>X.id===H.projectId);if(H.level==="project")return be?.name??"当前项目";const ie=o.buildings.find(X=>X.id===H.buildingId);if(H.level==="building")return[be?.name,ie?.name].filter(Boolean).join(" ")||"当前楼宇";const le=o.floors.find(X=>X.id===H.floorId);return[be?.name,ie?.name,le?.name].filter(Boolean).join(" ")||"当前楼层"}function ct(H){const be=new Set(me(H).map(ie=>ie.id));return ye.some(ie=>be.has(ie.floorId)&&ie.status==="active")}function ft(H){return ye.some(be=>be.floorId===H&&be.status==="active")}function qe(H){const be=o.projects[0];if(!be)return{level:"all-projects"};let ie=H;if(ie.level==="floor"){const le=ie.floorId,X=o.floors.find(h=>h.id===le&&d(h.id)),b=X?o.buildings.find(h=>h.id===X.buildingId):null;X&&b?ie={level:"floor",projectId:b.projectId,buildingId:b.id,floorId:X.id}:ie={level:"all-projects"}}else if(ie.level==="building"){const le=ie.buildingId,X=o.buildings.find(b=>b.id===le);X?ie={level:"building",projectId:X.projectId,buildingId:X.id}:ie={level:"all-projects"}}else if(ie.level==="project"){const le=ie.projectId;o.projects.find(b=>b.id===le)||(ie={level:"all-projects"})}if(H.level!=="all-projects"&&ie.level==="all-projects"&&o.projects.length===1){const le=m==="floors-only"?g[0]:void 0;return le?{level:"floor",projectId:be.id,buildingId:le.buildingId,floorId:le.id}:{level:"project",projectId:be.id}}return ie}async function ge(H,be=!1){const ie=++M;if(o.projects.length===0){$={level:"all-projects"},on($),G=[],ye=[],Me=[],ne=[],ee=null,Ve=null,$e=null,Z=[],Mt();return}const le=qe(H),[X,b=""]=window.location.hash.replace(/^#\/?/,"").split("?");if(!be&&typeof history<"u"&&X==="home"){const h=vl($),J=vl(le);if(h!==J){const ce=new URLSearchParams(b);if(!["scope","project","building","floor"].some(pe=>ce.has(pe))){for(const[pe,Te]of new URLSearchParams(h.slice(h.indexOf("?")+1)))ce.set(pe,Te);history.replaceState(history.state,"","#home?"+ce)}history.pushState(history.state,"",J)}}if(p="",S="all",Le=void 0,fe="",we=!1,Je=!1,W=null,We.clear(),Be=[],B=[],re="",Ce="",Object.values(D).forEach(h=>h.clear()),G=[],ye=[],Me=[],se=be?oe:null,ve=!1,Re=!0,$=le,on(le),ee=null,Ve=null,$e=null,Z=[],ne=[],Ne="",L=be&&V?V:"all",de=!1,f=!1,P.clear(),ae=1,Ge=0,ot=0,$t&&($t(),$t=null),Mt(),$.level==="floor"){const h=$.floorId,[J,ce,pe,Te]=await Promise.allSettled([t.getFloorDevices(h),t.listAlarms(h),t.listWorkOrders(h),t.listFloorDocs?t.listFloorDocs(h):Promise.resolve([])]);if(w||ie!==M||$.level!=="floor"||$.floorId!==h)return;J.status==="fulfilled"?(G=ja(J.value,h,a.scope),fe=h):(G=[],se=null,ve=!1,D.devices.add(h),ee=E(J.reason,"该楼层设备")),ce.status==="fulfilled"?Be=ce.value:(ye=[],D.alarms.add(h),Ve=E(ce.reason,"该楼层告警")),pe.status==="fulfilled"?B=pe.value:(Me=[],D.orders.add(h),$e=E(pe.reason,"该楼层工单")),N(h),i&&J.status==="rejected"&&(D.alarms.add(h),D.orders.add(h)),ne=Te.status==="fulfilled"?Te.value:[],Ce=Te.status==="rejected"?E(Te.reason,"楼层文档"):"",ee||(G.some(tt=>tt.id===se)?be&&oe&&(ve=!0,ue="canvas"):(se=G[1]?.id??G[0]?.id??null,ve=!1));const Ye=()=>!w&&ie===M,st={device:0,alarm:0,receipt:0,order:0},pt=async tt=>{if(!Ye())return;const he=tt.type==="control.receipt.updated"?"receipt":tt.type==="alarm.changed"?"alarm":tt.type==="telemetry.updated"||tt.type==="device.connectivity"?"device":null;if(!he)return;const at=tt.type==="control.receipt.updated"?We.get(tt.batchId):void 0;if(he==="receipt"&&(!at||at.complete))return;const et=at?++at.revision:++st[he],rt=()=>Ye()&&(at?at.revision:st[he])===et;try{if(tt.type==="control.receipt.updated"){const gt=await t.getControlBatch(tt.batchId);rt()&&at&&gt.batchId===tt.batchId&&Jt(gt,at)}else if(he==="device"){const gt=await t.getFloorDevices(h);if(!rt())return;G=ja(gt,h,a.scope),fe=h,D.devices.delete(h),ee=null,i&&(Ve||D.alarms.delete(h),$e||D.orders.delete(h)),N(h)}else{const gt=await t.listAlarms(h);if(!rt())return;Be=gt,N(h),Ve=null,(!i||!ee)&&D.alarms.delete(h)}}catch(gt){if(!rt())return;he==="device"?(G=[],fe="",ve=!1,i&&(ye=[],Me=[],D.alarms.add(h),D.orders.add(h)),D.devices.add(h),ee=E(gt,"该楼层设备")):he==="alarm"?(Be=[],N(h),D.alarms.add(h),Ve=E(gt,"该楼层告警")):re=E(gt,"控制回执")}rt()&&Kt()};$t=t.subscribeFloorEvents(h,pt,async()=>{if(!Ye())return;Je=!1;const[tt,he,at]=[++st.device,++st.alarm,++st.order],et=[...We.keys()].map(ia=>wt(ia,ie)),[rt,gt,fa]=await Promise.allSettled([t.getFloorDevices(h),t.listAlarms(h),t.listWorkOrders(h)]);Ye()&&(tt===st.device&&(G=rt.status==="fulfilled"?ja(rt.value,h,a.scope):[],fe=rt.status==="fulfilled"?h:"",ee=rt.status==="rejected"?E(rt.reason,"该楼层设备"):null,ee?D.devices.add(h):D.devices.delete(h)),he===st.alarm&&(Be=gt.status==="fulfilled"?gt.value:[],Ve=gt.status==="rejected"?E(gt.reason,"该楼层告警"):null),at===st.order&&(B=fa.status==="fulfilled"?fa.value:[],$e=fa.status==="rejected"?E(fa.reason,"该楼层工单"):null),Ve||i&&ee?D.alarms.add(h):D.alarms.delete(h),$e||i&&ee?D.orders.add(h):D.orders.delete(h),N(h),Kt(),await Promise.all(et))},()=>{Ye()&&(Je=!0,Kt())})}else{ve=!1;const h=ze($);if(h.length===0)G=[],ye=[],Me=[];else{const J=[],ce=[],pe=[],Te=[];for(let Ye=0;Ye<h.length;Ye+=4){const st=await Promise.all(h.slice(Ye,Ye+4).map(async pt=>{const[tt,he,at]=await Promise.allSettled([t.getFloorDevices(pt.id),t.listAlarms(pt.id),t.listWorkOrders(pt.id)]);return{fl:pt,dRes:tt,aRes:he,wRes:at}}));if(ie!==M)return;for(const{fl:pt,dRes:tt,aRes:he,wRes:at}of st){const rt=[o.buildings.find(fa=>fa.id===pt.buildingId)?.name??"",pt.name].filter(Boolean).join(" ")||pt.id,gt=F(pt.id,tt.status==="fulfilled"?tt.value:[],he.status==="fulfilled"?he.value:[],at.status==="fulfilled"?at.value:[]);i&&tt.status==="rejected"&&(D.alarms.add(pt.id),D.orders.add(pt.id)),tt.status==="fulfilled"?J.push(...ja(tt.value,pt.id,a.scope)):(D.devices.add(pt.id),Te.push(`${rt} 设备：${E(tt.reason,"设备")}`)),he.status==="fulfilled"?ce.push(...gt.alarms):(D.alarms.add(pt.id),Te.push(`${rt} 告警：${E(he.reason,"告警")}`)),at.status==="fulfilled"?pe.push(...gt.orders):(D.orders.add(pt.id),Te.push(`${rt} 工单：${E(at.reason,"工单")}`))}}if(ie!==M)return;G=J,ye=ce,Me=pe,Z=Te}}Re=!1,Mt()}function Oe(H){return H?o.zones.find(be=>be.id===H)?.name??H:"未分配逻辑区"}function vt(){const H=p.trim().toLowerCase();return G.filter(be=>L!=="all"&&be.logicalZoneId!==L||S!=="all"&&be.category!==S?!1:H?be.name.toLowerCase().includes(H)||be.id.toLowerCase().includes(H)||Oe(be.logicalZoneId).toLowerCase().includes(H):!0)}async function wt(H,be){const ie=We.get(H);if(!ie||ie.complete)return;const le=++ie.revision,X=()=>!w&&be===M&&ie.revision===le;try{const b=await t.getControlBatch(H);if(!X())return;if(b.batchId!==H)throw new Error("回执批次不匹配。");Jt(b,ie)}catch(b){X()&&(re=E(b,"控制回执"))}X()&&Kt()}function Jt(H,be){if($.level!=="floor"||H.floorId!==$.floorId)throw new Error("回执范围不一致，请重新核对。");const ie=new Set(H.receipts.map(le=>le.deviceId));if(ie.size!==H.receipts.length||H.receipts.some(le=>!be.ids.has(le.deviceId)||le.command!==be.command||le.targetValue!==be.value))throw new Error("控制回执与下发对象不一致。");be.complete=ie.size===be.ids.size&&H.receipts.every(le=>["verified_success","rejected","timeout","failed"].includes(le.status)),(!W||(We.get(W.batchId)?.sequence??0)<=be.sequence)&&(W=H,be.sequence===Xe&&(re=be.complete?"":"已提交，等待逐设备回执。"));for(const le of H.receipts)le.status!=="verified_success"||!G.some(X=>X.id===le.deviceId)||(Pe.get(le.deviceId)??0)>be.sequence||(Pe.set(le.deviceId,be.sequence),le.command==="device.restore_auto"?O.delete(le.deviceId):O.add(le.deviceId))}async function Nt(H,be,ie){if(w||we||$.level!=="floor"||fe!==$.floorId||!s||!H.length)return;const le=[...new Set(H)];if(le.map(J=>G.find(ce=>ce.floorId===fe&&ce.id===J)).some(J=>!J||!ka(J,be))){re="所选设备未全部开放此控制项。",Kt();return}const b=M,h={sequence:++Xe,ids:new Set(le),command:be,value:ie,revision:0,complete:!1};we=!0,re="正在提交设备控制…",Kt();try{const J=await t.dispatchControlBatch({floorId:fe,idempotencyKey:crypto.randomUUID(),targets:le.map(ce=>({deviceId:ce,command:be,targetValue:ie}))});if(w||b!==M)return;if(!J.batchId)throw new Error("缺少控制批次号。");Jt(J,h),We.set(J.batchId,h),h.complete||wt(J.batchId,b)}catch(J){if(w||b!==M)return;re=J instanceof Error?`控制未确认：${J.message}`:"控制未确认，请核对设备状态。"}finally{!w&&b===M&&(we=!1,Kt())}}function Kt(){if(rs(e,Kt))return;const H=document.activeElement,be=H?.dataset?.role,ie=H&&"selectionStart"in H?H.selectionStart:null,le=H&&"selectionEnd"in H?H.selectionEnd:null,X=e.querySelector(".pacom-list")?.scrollTop??0;Mt();const b=e.querySelector(".pacom-list");if(b&&(b.scrollTop=X),be==="search"||be==="space-search"){const h=e.querySelector(`[data-role="${be}"]`);h&&(h.focus(),ie!==null&&le!==null&&h.setSelectionRange(ie,le))}}function _t(){const H=e.querySelector('[data-role="canvas-viewport"]');H&&(H.style.transform=`translate(${Ge}px, ${ot}px) scale(${ae})`);const be=e.querySelector('[data-role="zoom-label"]');be&&(be.textContent=`${Math.round(ae*100)}%`)}function zt(H,be){return`<div class="pacom-directory-empty"><span>${be?"没有匹配的":"暂无"}${H}</span>${be?'<button type="button" class="pacom-btn" data-clear-directory>清除搜索</button>':""}</div>`}function ca(){const H=$;if(H.level==="all-projects"){const le=p.trim().toLowerCase(),X=o.projects.filter(b=>!le||b.name.toLowerCase().includes(le));return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">项目<span class="pacom-heading-count">（${X.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:6px; padding:8px;">
          ${X.map(b=>{const h=o.buildings.filter(J=>J.projectId===b.id).length;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left;" data-nav-scope="project:${Ae(b.id)}">
                  <div>
                    <div class="pacom-row-title">${Ae(b.name)}</div>
                    <div class="pacom-row-sub">${Ae(b.city??"")} ｜ ${h} 栋楼宇</div>
                  </div>
                  <span class="pacom-badge pacom-badge--accent">进入 →</span>
                </button>`}).join("")}
          ${X.length?"":zt("项目",!!le)}
        </div>
      `}if(H.level==="project"){const le=p.trim().toLowerCase(),X=o.buildings.filter(b=>b.projectId===H.projectId&&(!le||b.name.toLowerCase().includes(le)));return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">楼宇<span class="pacom-heading-count">（${X.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:4px; padding:8px;">
          ${X.map(b=>{const h=new Set(me(b.id).map(Ye=>Ye.id)),J=G.filter(Ye=>h.has(Ye.floorId)),ce=J.filter(Ye=>Ye.connectivity==="online").length,pe=ct(b.id),Te=J.length?Math.round(ce/J.length*100):null;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left;" data-nav-scope="building:${Ae(b.projectId)}:${Ae(b.id)}">
                  <div style="display:flex; align-items:center; gap:8px; min-width:0;">
                    <span class="pacom-dot ${pe?"pacom-dot--warning":ce>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <div>
                      <div class="pacom-row-title">${Ae(b.name)}</div>
                      <div class="pacom-row-sub">地上 ${b.aboveFloors} 层 ｜ ${b.areaSqm??"-"} m²</div>
                    </div>
                  </div>
                  <span class="pacom-badge ${Te!==null?"pacom-badge--accent":"pacom-badge--neutral"}">${Te!==null?`在线 ${Te}%`:"暂无设备"}</span>
                </button>`}).join("")}
          ${X.length?"":zt("楼宇",!!le)}
        </div>
      `}if(H.level==="building"){const le=p.trim().toLowerCase(),X=me(H.buildingId).filter(h=>!le||h.name.toLowerCase().includes(le)),b=o.buildings.find(h=>h.id===H.buildingId);return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">${Ae(b?.name??"楼宇")} 楼层导览<span class="pacom-heading-count">（${X.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:4px; padding:8px;">
          ${X.map(h=>{const J=d(h.id),ce=ye.filter(pe=>pe.floorId===h.id&&pe.status==="active").length;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left; ${J?"":"opacity:0.6;"}" data-nav-scope="floor:${Ae(H.projectId)}:${Ae(H.buildingId)}:${Ae(h.id)}">
                  <div style="display:flex; align-items:center; gap:8px;">
                    <span class="pacom-dot ${ce>0?"pacom-dot--warning":h.plan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <div>
                      <div class="pacom-row-title">${Ae(b?.name??"")} ${Ae(h.name)}</div>
                      <div class="pacom-row-sub">${h.plan?"2D 平面控图就绪":"暂未上传平面图"}${ce>0?` ｜ ${ce} 告警`:""}</div>
                    </div>
                  </div>
                  <span class="pacom-badge ${J&&h.plan?"pacom-badge--online":"pacom-badge--neutral"}">${J?h.plan?"进入 →":"待部署":"未授权"}</span>
                </button>`}).join("")}
          ${X.length?"":zt("楼层",!!le)}
        </div>
      `}if(y==="devices"){const le=vt(),X=T(),b=G.filter(h=>P.has(h.id)&&ka(h,"lighting.power")).map(h=>h.id);return`
        <div class="pacom-pane-toolbar" style="padding:10px 12px; gap:8px;">
          ${i?`<div class="pacom-info-banner">我的区域视图：仅显示获授权的 ${i.length} 个功能区及设备。</div>`:""}
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
            <select class="pacom-select" style="height:28px; font-size:12px;" name="deviceCategory" data-role="category" aria-label="按设备类型筛选">
              <option value="all" ${S==="all"?"selected":""}>全部类型</option>
              <option value="lighting" ${S==="lighting"?"selected":""}>照明</option>
              <option value="hvac" ${S==="hvac"?"selected":""}>暖通空调</option>
              <option value="sensor" ${S==="sensor"?"selected":""}>环境传感</option>
              <option value="gateway" ${S==="gateway"?"selected":""}>网关</option>
            </select>
            <span style="font-size:12px; color:var(--pacom-text-secondary);">可见 ${le.length} 台${s&&b.length?` ｜ 已选 ${b.length}`:""}</span>
          </div>
          ${X.length>0&&!ee?`<div class="pacom-zone-pills" role="group" aria-label="按功能区筛选">
                  <button type="button" class="pacom-zone-pill ${L==="all"?"is-active":""}" data-filter-zone="all">全部区域</button>
                  ${X.map(h=>`<button type="button" class="pacom-zone-pill ${L===h.id?"is-active":""}" data-filter-zone="${Ae(h.id)}">${Ae(h.name.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</button>`).join("")}
                </div>`:""}
        </div>
        <div class="pacom-list" style="padding:6px;">
          ${ee?`<div class="pacom-alert-banner">${Ae(ee)}</div>`:le.length===0?zt("设备",!!p.trim()):le.map(h=>{const J=h.id===se&&ve,ce=P.has(h.id),pe=ya(h.connectivity,!!h.hardwareBinding),Te=h.connectivity!=="online"?pe.label:h.category==="lighting"?`${h.telemetry.dimming?.value??"--"}%`:h.category==="hvac"?`${h.telemetry.setpoint?.value??"--"}°C`:h.category==="sensor"?`${h.telemetry.temp?.value??"--"}°C`:"在线";return`
                        <div class="pacom-row pacom-device-row ${J?"is-selected":""}">
                          ${s&&ka(h,"lighting.power")?`<input type="checkbox" name="devCheck-${Ae(h.id)}" data-check-device="${Ae(h.id)}" ${ce?"checked":""} aria-label="勾选 ${Ae(h.name)}" />`:""}
                          <button type="button" class="pacom-device-open" data-select-device="${Ae(h.id)}">
                            <span class="pacom-device-copy">
                              <span class="pacom-row-title">${Ae(h.name)}</span>
                              <span class="pacom-row-sub">${Ae(Oe(h.logicalZoneId).replace(/^(?:\d+F|B\d+|RF)\s*/i,""))} ｜ ${Ae(bl[h.category])}</span>
                            </span>
                            <span class="pacom-badge ${pe.cls}">
                              <span class="pacom-dot ${pe.dot}"></span>${Ae(Te)}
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
      `}const be=p.trim().toLowerCase();if(y==="zones"){const le=T().filter(b=>b.name.toLowerCase().includes(be)),X={"zone-e7f-lab-east":{temp:"23.2°C",occ:"有人 74%"},"zone-e7f-office-west":{temp:"24.1°C",occ:"有人 52%"},"zone-e7f-meeting-702":{temp:"22.8°C",occ:"会议中"},"zone-e7f-corridor":{temp:"23.9°C",occ:"通行区"}};return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">功能区快控<span class="pacom-heading-count">（${le.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:8px; padding:10px;">
          ${le.map(b=>{const h=G.filter(Ye=>Ye.logicalZoneId===b.id),J=h.filter(Ye=>Ye.connectivity==="online").length,ce=h.filter(Ye=>Ye.category==="lighting"||Ye.category==="hvac").length,pe=L===b.id,Te=X[b.id]??{temp:"23.4°C",occ:"正常"};return`
                <div class="pacom-control-box" style="background:var(--pacom-surface-card); cursor:pointer; ${pe?"box-shadow:0 0 0 1.5px var(--pacom-accent-solid);":""}" data-filter-zone="${Ae(pe?"all":b.id)}">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                    <strong role="heading" aria-level="3" style="font-size:13px;">${Ae(b.name.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</strong>
                    <span class="pacom-badge pacom-badge--online">在线 ${J}/${h.length}</span>
                  </div>
                  <div class="pacom-row-sub">实时 ${Te.temp} ｜ ${Te.occ}</div>
                  ${ce>0?`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-zone-power="${Ae(b.id)}" data-zone-val="true" ${s?"":"disabled"}>区域全开</button>
                        <button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-zone-power="${Ae(b.id)}" data-zone-val="false" ${s?"":"disabled"}>区域全关</button>
                      </div>`:'<div class="pacom-row-sub">弱电 / 网关基础区</div>'}
                </div>`}).join("")}
          ${le.length?"":zt("功能区",!!be)}
        </div>
      `}const ie=ye.filter(le=>(le.title+" "+le.message).toLowerCase().includes(be));return`
      <div class="pacom-hud-sheet-head">
        <strong role="heading" aria-level="2" style="font-size:13px;">本层告警<span class="pacom-heading-count">（${ie.length}）</span></strong>
        <div style="display:flex; align-items:center; gap:4px;">
          <button type="button" class="pacom-btn pacom-btn--ghost" style="height:24px; padding:0 8px; font-size:12px;" data-go-alarms="1">告警工单 →</button>
        </div>
      </div>
      <div class="pacom-list" style="gap:8px; padding:10px;">
        ${Ve?`<div class="pacom-alert-banner">${Ae(Ve)}</div>`:ie.length===0?zt("告警",!!be):ie.map(le=>`
                  <div class="pacom-control-box" style="background:var(--pacom-surface-card);">
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
                      <strong role="heading" aria-level="3" style="font-size:13px;">${Ae(le.title)}</strong>
                      <span class="pacom-badge ${le.status==="active"?"pacom-badge--warning":"pacom-badge--online"}">${le.status==="active"?"待处理":"已确认"}</span>
                    </div>
                    <div class="pacom-row-sub">${Ae(le.message)}</div>
                    <div style="display:flex; gap:6px; flex-wrap:wrap;">
                      <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-locate-device="${Ae(le.deviceId)}">定位设备</button>
                      ${le.status==="active"?`<button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-ack-alarm="${Ae(le.id)}" ${l?"":'disabled title="当前角色无告警处理权限"'}>快速确认</button>`:""}
                    </div>
                  </div>`).join("")}
      </div>
    `}function Ea(H){const be=$,ie=T().length,le=be.level==="floor"?{devices:"搜索设备或区域…",zones:"搜索功能区…",alarms:"搜索告警…"}[y]:be.level==="building"?"搜索楼层…":be.level==="project"?"搜索楼宇…":"搜索项目…",X=be.level==="floor"?`<div class="pacom-home-list-tabs pacom-tabs" role="group" aria-label="楼层列表内容">
          ${[["devices","设备",Ie("devices",G.length)],["zones","区域",ie],["alarms","告警",Ie("alarms",H)]].map(([b,h,J])=>`<button type="button" class="pacom-tab" aria-pressed="${y===b}" data-hud-tab="${b}">${h} ${J}</button>`).join("")}
        </div>`:(be.level==="project"||be.level==="building")&&H>0?`<button type="button" class="pacom-hud-pill pacom-hud-pill--alert" data-go-alarms>告警 ${Ie("alarms",H)}</button>`:"";return`
      <aside class="pacom-home-directory" id="home-directory" aria-label="空间列表">
        <div class="pacom-home-search">
          <label class="pacom-home-search-field">
            ${_e("search",16)}
            <input class="pacom-input" name="spatialSearch" data-role="search" placeholder="${le}" value="${Ae(p)}" aria-label="${le}" />
          </label>
          ${X}
        </div>
        <div class="pacom-home-directory-body" data-role="hud-sheet">${ca()}</div>
      </aside>
    `}function _a(H){if(v||$.level!=="building"&&$.level!=="floor")return"";const be=$.buildingId,ie=$.projectId,le=me(be);return!c&&le.length<=1?"":`
      <nav class="pacom-elevation-scrubber" aria-label="建筑标高楼层切换" data-role="elevation-scrubber">
        ${c?`<button type="button" class="pacom-elev-item ${$.level==="building"?"is-active":""}" data-nav-scope="building:${Ae(ie)}:${Ae(be)}" title="查看整栋视图">
                <span>栋</span>
                <span class="pacom-elev-tick"></span>
              </button>`:""}
        ${le.map(X=>{const b=d(X.id),h=$.level==="floor"&&$.floorId===X.id,J=ye.filter(pe=>pe.floorId===X.id&&pe.status==="active").length,ce=J>0;return`
              <button type="button" class="pacom-elev-item ${h?"is-active":""} ${b?"":"is-locked"}"
                data-nav-scope="floor:${Ae(ie)}:${Ae(be)}:${Ae(X.id)}"
                title="${Ae(X.name)}${b?ce?` ｜ ${J} 条告警`:"":"（无权限）"}">
                ${ce?'<span class="pacom-elev-dot" aria-hidden="true"></span>':""}
                <span>${Ae(X.name)}</span>
                <span class="pacom-elev-tick"></span>
              </button>`}).join("")}
      </nav>
    `}function Pt(H,be){const ie=$;if(ie.level==="floor")return ee?"":`
        <div class="pacom-canvas-dock" role="toolbar" aria-label="平面图图层与缩放控制">
          <div class="pacom-dock-modes" role="group" aria-label="楼层图层">
            <button type="button" class="pacom-dock-btn" aria-pressed="${z==="devices"}" data-canvas-layer="devices">设备点位</button>
            <button type="button" class="pacom-dock-btn" aria-pressed="${z==="temp"}" data-canvas-layer="temp">温度热力</button>
            <button type="button" class="pacom-dock-btn" aria-pressed="${z==="occupancy"}" data-canvas-layer="occupancy">占用状态</button>
          </div>
          <span class="pacom-dock-sep" aria-hidden="true"></span>
          <button type="button" class="pacom-dock-icon" data-zoom="out" title="缩小" aria-label="缩小">${_e("minus",14)}</button>
          <button type="button" class="pacom-dock-btn" style="padding:0 8px; font-variant-numeric:tabular-nums;" data-zoom="reset" data-role="zoom-label" title="点击复位 100%">${Math.round(ae*100)}%</button>
          <button type="button" class="pacom-dock-icon" data-zoom="in" title="放大" aria-label="放大">${_e("plus",14)}</button>
        </div>
      `;const le=G.length>0?Math.round(H/G.length*100):null,X=q?ie.level==="building"?"418 kWh":"1,248 kWh":"暂无数据",b=q?"96.2%":"暂无数据",h=q?String(Math.round(96.2*.45+93.6*.35+(le??100)*.2)):le!==null?`${le}%`:"暂无数据",J=q?"健康":"在线率",ce=ie.level==="building"?Ee(ie.buildingId):null;return`
      <div class="pacom-canvas-dock" role="region" aria-label="空间运行态势">
        <button type="button" class="pacom-dock-metric" data-go-analysis="health">
          <span class="pacom-dot ${le!==null&&le>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
          <span>${J} <strong>${h}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-analysis="environment">
          <span>舒适度 <strong>${b}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-analysis="energy">
          <span>今日能耗 <strong>${X}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-alarms="1">
          <span class="pacom-dot ${be>0||D.alarms.size?"pacom-dot--warning":"pacom-dot--online"}"></span>
          <span>告警 <strong>${Ie("alarms",be)}</strong></span>
        </button>
        ${ie.level==="building"&&ce?`<span class="pacom-dock-sep" aria-hidden="true"></span>
               <button type="button" class="pacom-dock-btn" aria-pressed="true" data-nav-scope="floor:${Ae(ie.projectId)}:${Ae(ie.buildingId)}:${Ae(ce.id)}">进入 ${Ae(ce.name)} 平面图 →</button>`:""}
      </div>
    `}function Vt(H,be){const ie=$;if(ie.level==="all-projects")return`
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
            ${o.projects.map((h,J)=>{const ce=new Set(o.buildings.filter(he=>he.projectId===h.id).map(he=>he.id)),pe=new Set(o.floors.filter(he=>ce.has(he.buildingId)).map(he=>he.id)),Te=G.filter(he=>pe.has(he.floorId)),Ye=Te.filter(he=>he.connectivity==="online").length,st=ye.filter(he=>pe.has(he.floorId)&&he.status==="active").length,pt=[...pe].some(he=>D.devices.has(he))?"设备数据不完整":Te.length>0?`在线 ${Math.round(Ye/Te.length*100)}%${st>0?` ｜ 告警 ${st}`:""}`:"暂无设备",tt=R(J,o.projects.length);return`
                <button type="button" class="pacom-pin ${J===0?"is-selected":""}" style="left:${tt.left}%; top:${tt.top}%; padding:0 12px; height:32px; font-size:12px;" data-nav-scope="project:${Ae(h.id)}">
                  <span class="pacom-dot ${st>0||[...pe].some(he=>D.alarms.has(he)||D.devices.has(he))?"pacom-dot--warning":Ye>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                  <span>${Ae(h.name)} ｜ ${pt}</span>
                </button>`}).join("")}
          </div>
        </div>
      `;if(ie.level==="project"){const h=o.projects.find(pe=>pe.id===ie.projectId)??o.projects[0],J=o.buildings.filter(pe=>!h||pe.projectId===h.id),ce=J.map((pe,Te)=>{const Ye=new Set(me(pe.id).map(et=>et.id)),st=G.filter(et=>Ye.has(et.floorId)),pt=st.filter(et=>et.connectivity==="online").length,tt=ye.filter(et=>Ye.has(et.floorId)&&et.status==="active").length,he=[...Ye].some(et=>D.devices.has(et))?"设备数据不完整":st.length>0?`在线 ${Math.round(pt/st.length*100)}%${tt>0?` ｜ 告警 ${tt}`:""}`:"暂无设备",at=R(Te,J.length);return`
            <button type="button" class="pacom-pin ${Te===0?"is-selected":""}" style="left:${at.left}%; top:${at.top}%; height:30px; padding:0 11px;" data-nav-scope="building:${Ae(pe.projectId)}:${Ae(pe.id)}">
              <span class="pacom-dot ${tt>0||[...Ye].some(et=>D.alarms.has(et)||D.devices.has(et))?"pacom-dot--warning":pt>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
              <span>${Ae(pe.name)} ｜ ${he}</span>
            </button>`}).join("");return h?.imageUrl?`
        <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 24px 72px; cursor:default;">
          <div style="position:relative; width:min(940px, 92%); border-radius:16px; overflow:hidden; box-shadow:0 14px 36px color-mix(in oklch, var(--pacom-brand) 12%, transparent); background:var(--pacom-surface-card);">
            <img src="${Ae(h.imageUrl)}" alt="${Ae(h.name)}俯瞰" style="width:100%; max-height:72vh; object-fit:cover; display:block;" />
            ${ce}
          </div>
        </div>
      `:`
          <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 24px 72px; cursor:default;">
            <div class="dep-empty-card" style="max-width:560px; width:100%; background:var(--pacom-surface-card);">
              <div class="dep-empty-icon">${_e("building-2",20)}</div>
              <strong role="heading" aria-level="2" style="font-size:16px; color:var(--pacom-text-primary);">${Ae(h?.name??"当前项目")}</strong>
              <span class="pacom-row-sub">暂未上传园区俯瞰图，可直接选择下方楼宇进入实时空间视图。</span>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:6px;">
                ${J.map(pe=>`<button type="button" class="pacom-btn" data-nav-scope="building:${Ae(pe.projectId)}:${Ae(pe.id)}">${Ae(pe.name)} →</button>`).join("")}
              </div>
            </div>
          </div>
        `}if(ie.level==="building"){const h=o.buildings.find(st=>st.id===ie.buildingId),J=Ee(ie.buildingId),ce=me(ie.buildingId);if(!h?.imageUrl)return`
          <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 68px 72px 24px; cursor:default;">
            <div class="dep-empty-card" style="max-width:520px; width:100%; background:var(--pacom-surface-card);">
              <div class="dep-empty-icon">${_e("layers",20)}</div>
              <strong role="heading" aria-level="2" style="font-size:16px; color:var(--pacom-text-primary);">${Ae(h?.name??"当前楼宇")}</strong>
              <span class="pacom-row-sub">暂未上传楼宇外观图，请通过右侧标高尺或下方入口切换楼层。</span>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:6px;">
                ${ce.slice(0,6).map(st=>`<button type="button" class="pacom-btn" data-nav-scope="floor:${Ae(ie.projectId)}:${Ae(ie.buildingId)}:${Ae(st.id)}">${Ae(st.name)}</button>`).join("")}
              </div>
            </div>
          </div>
        `;const pe=J?G.filter(st=>st.floorId===J.id):[],Te=pe.filter(st=>st.connectivity==="online").length,Ye=J&&D.devices.has(J.id)?"设备数据不完整":pe.length>0?`在线 ${Te}/${pe.length}`:"暂无设备";return`
        <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 68px 72px 24px; cursor:default;">
          <div style="position:relative; display:inline-block;">
            <img class="pacom-plan-img" src="${Ae(h.imageUrl)}" alt="${Ae(h.name)} 整栋实景图" style="max-height:74vh;" />
            ${J?`<button type="button" class="pacom-pin is-selected" style="left:52%; top:38%; height:30px; padding:0 11px;" data-nav-scope="floor:${Ae(ie.projectId)}:${Ae(ie.buildingId)}:${Ae(J.id)}">
                    <span class="pacom-dot ${ft(J.id)||D.devices.has(J.id)||D.alarms.has(J.id)?"pacom-dot--warning":Te>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <span>${Ae(h.name)} ${Ae(J.name)} ｜ ${Ye}</span>
                  </button>`:""}
          </div>
        </div>
      `}const le=o.floors.find(h=>h.id===ie.floorId),X=o.buildings.find(h=>h.id===ie.buildingId),b=T();return`
      <div class="pacom-canvas-stage" data-role="canvas-stage">
        ${ee?`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                <div class="pacom-alert-banner">${Ae(ee)}（已严格保留当前楼层上下文，不静默跳转到其他楼层）</div>
              </div>`:le?.plan?.imageUrl?`<div class="pacom-canvas-viewport" data-role="canvas-viewport" style="transform: translate(${Ge}px, ${ot}px) scale(${ae});">
                <div class="pacom-plan-wrap">
                  <img class="pacom-plan-img" src="${Ae(le.plan.imageUrl)}" alt="${Ae(X?.name??"楼宇")} ${Ae(le.name)} 平面图" />
                  ${ui(le,b,{selectedId:L,action:"filter-zone",detail:h=>{if(z==="devices")return"";const J=G.filter(pe=>pe.floorId===le.id&&pe.logicalZoneId===h.id).map(pe=>pe.telemetry[z]).filter(pe=>pe&&!pe.stale);if(z==="temp"){const pe=J.flatMap(Te=>typeof Te.value=="number"&&Te.unit==="°C"?[Te.value]:[]);return pe.length?`${(pe.reduce((Te,Ye)=>Te+Ye,0)/pe.length).toFixed(1)} °C`:"暂无温度数据"}const ce=J.flatMap(pe=>typeof pe.value=="boolean"?[pe.value]:[]);return ce.length?ce.some(Boolean)?"有人":"无人":"暂无占用数据"}})}
                  ${G.filter(h=>h.planPoint).map(h=>{const J=ye.some(st=>st.deviceId===h.id&&st.status==="active"),ce=y==="alarms",pe=L!=="all"&&h.logicalZoneId!==L||ce&&!J,Te=ce&&J?"background:var(--pacom-status-critical);":"",Ye=h.planPoint.y*100;return`
                        <button type="button" class="pacom-pin ${h.id===se&&ve?"is-selected":""} ${h.connectivity==="offline"?"pacom-pin--offline":""} ${pe?"pacom-pin--dimmed":""}"
                          style="left:${(h.planPoint.x*100).toFixed(2)}%; top:${Ye.toFixed(2)}%; ${Te}"
                          data-pin-device="${Ae(h.id)}" title="${Ae(h.name)}">
                          <span class="pacom-dot ${J?"pacom-dot--critical":ya(h.connectivity,!!h.hardwareBinding).dot}"></span>
                          <span>${Ae(gl(h))}</span>
                        </button>`}).join("")}
                </div>
              </div>`:`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                  <div class="dep-empty-card" style="max-width:440px;">
                    <div class="dep-empty-icon">${_e("layers",20)}</div>
                    <strong role="heading" aria-level="2" style="font-size:16px; line-height:24px; color:var(--pacom-text-primary);">${Ae(X?.name??"")} ${Ae(le?.name??"当前楼层")} 暂未上传 2D 平面底图</strong>
                    <span class="pacom-row-sub">完成底图上传与设备标记后，即可在此实时查看点位与控制设备。</span>
                    ${a.scope.visibleModules.includes("deployment")?`<a class="pacom-btn pacom-btn--primary" style="text-decoration:none;" href="#deployment?sec=floors&floor=${encodeURIComponent(le?.id??"")}">前往系统部署上传底图 →</a>`:""}
                  </div>
                </div>`}
      </div>
    `}function Fa(){if($.level!=="floor"||!ve)return"";const H=G.find(he=>he.id===se);if(!H)return"";const be=H.category==="lighting",ie=H.category==="hvac",le=ss(H,"dimming"),X=typeof le=="number"?le:50,b=ss(H,"setpoint"),h=typeof b=="number"?b:24,J=O.has(H.id),ce=ye.filter(he=>he.deviceId===H.id&&he.status==="active"),pe=Me.filter(he=>he.deviceId===H.id&&he.status!=="closed"),Te=H.hardwareBinding?.gatewayId,Ye=Te?G.find(he=>he.id===Te)?.name??`已绑定网关（${Te}，详情不可见）`:"未绑定上游网关",st=ne,pt=ya(H.connectivity,!!H.hardwareBinding),tt=q?be?[{label:"当前开关",value:X>0?"开启":"关闭"},{label:"当前亮度",value:`${X}%`},{label:"实时功率",value:X>0?`${Math.round(X*1.4)} W`:"0 W"},{label:"运行模式",value:J?"人工覆盖":"自动策略"}]:ie?[{label:"室内温度",value:`${H.telemetry.temp?.value??"23.8"}°C`},{label:"设定温度",value:`${h.toFixed(1)}°C`},{label:"运行工况",value:H.connectivity==="online"?"制冷运行":"通信离线"},{label:"控制模式",value:J?"人工覆盖":"自动策略"}]:H.category==="sensor"?[{label:"实时温度",value:`${H.telemetry.temp?.value??"23.4"}°C`},{label:"相对湿度",value:`${H.telemetry.humidity?.value??"52"}%`},{label:"CO₂ 浓度",value:`${H.telemetry.co2?.value??"485"} ppm`},{label:"采集状态",value:H.connectivity==="online"?"正常上报":"断流异常"}]:[{label:"通信状态",value:H.connectivity==="online"?"已连通":"离线"},{label:"通信协议",value:H.hardwareBinding?.protocol.toUpperCase()??"BACNET"},{label:"网络地址",value:H.hardwareBinding?.networkAddress??"-"},{label:"心跳延迟",value:H.connectivity==="online"?"18 ms":"--"}]:Object.values(H.telemetry).map(he=>({label:he.label||he.key,value:ss(H,he.key)===null?"暂无数据":`${he.value}${he.unit??""}`}));return`
      <aside class="pacom-drawer" aria-label="设备详情与控制">
        <div class="pacom-drawer-head">
          <div style="min-width:0;">
            <h2 class="pacom-drawer-title">${Ae(H.name)}</h2>
            <div class="pacom-row-sub">${Ae(Oe(H.logicalZoneId))} ｜ ${Ae(bl[H.category])}</div>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <span class="pacom-badge ${pt.cls}">
              ${pt.label}
            </span>
            <button type="button" class="pacom-drawer-close" data-role="close-drawer" aria-label="关闭设备详情" title="关闭（Esc）">
              ${_e("x",16)}
            </button>
          </div>
        </div>

        <div class="pacom-tabs" role="tablist" aria-label="设备档案分页" style="width:100%; justify-content:space-between;">
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${je==="control"}" data-drawer-tab="control">控制与工况</button>
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${je==="trend"}" data-drawer-tab="trend">趋势与告警${ce.length>0?` (${ce.length})`:""}</button>
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${je==="profile"}" data-drawer-tab="profile">档案与图纸</button>
        </div>

        ${je==="control"?`
            <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:6px;">
              ${tt.length?"":'<p class="pacom-row-sub">暂无遥测数据</p>'}
              ${tt.map(he=>`
                  <div class="pacom-control-box" style="padding:8px 10px; gap:2px;">
                    <span class="pacom-row-sub">${Ae(he.label)}</span>
                    <strong style="font-size:13px; font-weight:500;">${Ae(he.value)}</strong>
                  </div>`).join("")}
            </div>

            ${ie&&q?`
                <div class="pacom-schematic-strip" aria-label="暖通工况简图">
                  <div style="display:flex; justify-content:space-between; align-items:center; font-size:12px;">
                    <span role="heading" aria-level="3" style="color:var(--pacom-text-primary);">实时气流工况示意</span>
                    <span class="pacom-row-sub">${H.connectivity==="online"?"制冷运转":"通信离线"}</span>
                  </div>
                  <svg viewBox="0 0 300 44" style="width:100%; height:44px; display:block;">
                    <line x1="10" y1="22" x2="290" y2="22" stroke="var(--pacom-stroke-light)" stroke-width="2" stroke-dasharray="4 3" />
                    <rect x="12" y="10" width="46" height="24" rx="6" fill="var(--pacom-surface-card)" stroke="var(--pacom-stroke-light)" />
                    <text x="35" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-secondary)">回风 ${Ae(H.telemetry.temp?.value??"23.8")}°</text>
                    <rect x="80" y="8" width="54" height="28" rx="6" fill="${H.connectivity==="online"?"var(--pacom-surface-primary)":"var(--pacom-surface-recessed)"}" stroke="${H.connectivity==="online"?"var(--pacom-status-online)":"var(--pacom-stroke-light)"}" />
                    <text x="107" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">${H.connectivity==="online"?"冷盘管 开":"盘管 离线"}</text>
                    <circle cx="172" cy="22" r="13" fill="var(--pacom-surface-card)" stroke="${H.connectivity==="online"?"var(--pacom-accent-solid)":"var(--pacom-stroke-light)"}" stroke-width="1.5" />
                    <text x="172" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">风机</text>
                    <rect x="208" y="10" width="78" height="24" rx="6" fill="var(--pacom-surface-card)" stroke="var(--pacom-accent-solid)" />
                    <text x="247" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">送风 ${h.toFixed(1)}°C</text>
                  </svg>
                </div>`:""}

            ${be||ie?`
                <div class="pacom-control-box">
                  <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span role="heading" aria-level="3" style="font-size:13px;">实时控制（网关逐设备回读）</span>
                    ${J&&s?`<button type="button" class="pacom-btn pacom-btn--ghost" style="height:24px; padding:0 8px; font-size:12px;" data-release-override="${Ae(H.id)}">恢复自动策略</button>`:s?"":'<span class="pacom-badge pacom-badge--neutral">只读</span>'}
                  </div>
                  ${H.connectivity==="offline"?'<div class="pacom-row-sub" style="color:var(--pacom-status-warning);">当前设备离线，下发后将返回网关回读超时回执。</div>':""}
                  ${be?`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" data-ctrl-cmd="lighting.power" data-ctrl-val="true" ${s&&ka(H,"lighting.power")&&!we?"":"disabled"}>开灯</button>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="lighting.power" data-ctrl-val="false" ${s&&ka(H,"lighting.power")&&!we?"":"disabled"}>关灯</button>
                      </div>
                      <label style="font-size:12px; display:flex; flex-direction:column; gap:4px;">
                        亮度目标：<strong>${le===null&&!q?"待选择":`${X}%`}</strong>
                        <input type="range" name="ctrlDimming" min="0" max="100" step="10" value="${X}" data-ctrl-slider="lighting.dimming" ${s&&ka(H,"lighting.dimming")&&!we?"":"disabled"} />
                      </label>`:`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.power" data-ctrl-val="true" ${s&&ka(H,"hvac.power")&&!we?"":"disabled"}>开机</button>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.power" data-ctrl-val="false" ${s&&ka(H,"hvac.power")&&!we?"":"disabled"}>关机</button>
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <span style="font-size:12px;">设定温度：</span>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.setpoint" data-ctrl-val="${h-.5}" ${s&&ka(H,"hvac.setpoint")&&typeof b=="number"&&!we?"":"disabled"}>-0.5°C</button>
                        <strong>${h.toFixed(1)}°C</strong>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.setpoint" data-ctrl-val="${h+.5}" ${s&&ka(H,"hvac.setpoint")&&typeof b=="number"&&!we?"":"disabled"}>+0.5°C</button>
                      </div>`}
                </div>`:""}

            ${W?`
                <div class="pacom-control-box">
                  <div style="font-size:12px; font-weight:500;">最近批次：<code>${Ae(W.batchId)}</code></div>
                  <div class="pacom-receipt-list">
                    ${W.receipts.map(he=>{const at=Md[he.status]??{text:he.status,badge:"pacom-badge--neutral"};return`
                          <div class="pacom-receipt-item">
                            <div>
                              <div><strong>${Ae(he.deviceId)}</strong> ｜ ${Ae(he.command)} → ${Ae(he.targetValue)}</div>
                              ${he.errorMessage?`<div style="color:var(--pacom-status-critical);">${Ae(he.errorMessage)}</div>`:""}
                            </div>
                            <span class="pacom-badge ${at.badge}">${at.text}</span>
                          </div>`}).join("")}
                  </div>
                </div>`:""}`:je==="trend"?`
              <div class="pacom-control-box" style="padding:10px 12px; gap:6px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span class="pacom-row-sub">近 24 小时趋势（${be?"亮度 %":ie?"温度 °C":H.category==="sensor"?"室内温度 °C":"链路延迟 ms"}）</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost" style="height:22px; padding:0 6px; font-size:12px;" data-go-timeseries="${Ae(H.id)}">查看完整时序 →</button>
                </div>
                ${q?`<svg viewBox="0 0 280 48" style="width:100%; height:48px; display:block;">
                  <line x1="0" y1="24" x2="280" y2="24" stroke="var(--pacom-stroke-light)" stroke-dasharray="3 3" />
                  <polyline fill="none" stroke="${H.connectivity==="online"?"var(--pacom-accent-solid)":"var(--pacom-status-offline)"}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="${be?"0,38 40,38 80,16 120,12 160,14 200,20 240,14 280,16":ie?"0,28 40,30 80,25 120,20 160,18 200,22 240,24 280,20":"0,24 40,25 80,23 120,21 160,20 200,22 240,21 280,22"}" />
                </svg>`:'<span class="pacom-row-sub">暂无已接入的历史趋势</span>'}
              </div>

              <div class="pacom-control-box" style="gap:6px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span role="heading" aria-level="3" style="font-size:12px;">本机活跃告警与未结工单</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost" style="height:22px; padding:0 6px; font-size:12px;" data-go-alarms="1">告警工单 →</button>
                </div>
                ${ce.length===0&&pe.length===0?`<div class="pacom-row-sub">${Ve||$e?"告警或工单读取不完整":"当前设备没有未处理告警或未结工单。"}</div>`:`${ce.map(he=>`
                          <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-alarm-id="${Ae(he.id)}">
                            <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${Ae(he.title)}</span>
                            <span class="pacom-badge pacom-badge--warning">去诊断 →</span>
                          </button>`).join("")}${pe.map(he=>`
                          <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-wo-id="${Ae(he.id)}">
                            <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${Ae(he.title)}</span>
                            <span class="pacom-badge pacom-badge--accent">查看工单 →</span>
                          </button>`).join("")}`}
              </div>`:`
              <div class="pacom-control-box" style="gap:6px;">
                <span role="heading" aria-level="3" style="font-size:12px;">上下游拓扑关系（Twin Relationships）</span>
                <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap; font-size:12px;">
                  <span class="pacom-badge pacom-badge--neutral">${Ae(Ye)}</span>
                  <span class="pacom-row-sub">→</span>
                  <span class="pacom-badge pacom-badge--accent">${Ae(gl(H))}</span>
                  <span class="pacom-row-sub">→</span>
                  <span class="pacom-badge pacom-badge--online">${Ae(Oe(H.logicalZoneId).replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</span>
                </div>
              </div>

              <div class="pacom-control-box" style="gap:6px;">
                <span role="heading" aria-level="3" style="font-size:12px;">关联竣工图纸与设备手册</span>
                ${Ne?`<div class="pacom-info-banner">${Ae(Ne)}</div>`:""}
                ${st.length===0?`<div class="pacom-row-sub">${Ce?Ae(Ce):"当前楼层尚未上传竣工图纸或设备手册。"}</div>`:st.map(he=>`
                          <div class="pacom-receipt-item">
                            <span style="font-size:12px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${Ae(he.name)}">${Ae(he.name)}</span>
                            <button type="button" class="pacom-btn" style="height:24px; padding:0 8px; font-size:11px;" data-drawer-doc-id="${Ae(he.id)}">查阅</button>
                          </div>`).join("")}
              </div>

              <details class="pacom-tech-details" open>
                <summary><span>技术标识与硬件绑定</span>${_e("chevron-down",12)}</summary>
                <div class="pacom-kv-grid">
                  <span class="pacom-kv-label">设备编号</span><span><code>${Ae(H.id)}</code> ｜ v${H.version}</span>
                  <span class="pacom-kv-label">图上点位</span><span>${H.planPoint?`x=${H.planPoint.x.toFixed(2)}, y=${H.planPoint.y.toFixed(2)} (图 v${H.planPoint.planVersion})`:"未标记"}</span>
                  <span class="pacom-kv-label">物理安装</span><span>${H.physicalInstalled?"现场已确认":"待现场复核"}</span>
                  <span class="pacom-kv-label">硬件绑定</span><span>${H.hardwareBinding?`${H.hardwareBinding.protocol.toUpperCase()} ｜ ${H.hardwareBinding.networkAddress}`:"未绑定"}</span>
                </div>
              </details>`}
      </aside>
    `}function La(H,be){const ie=ke==="week",le=G.flatMap(b=>{const h=b.telemetry.temp;return b.connectivity==="online"&&h&&!h.stale&&(!h.unit||["°C","℃","C"].includes(h.unit))&&typeof h.value=="number"&&Number.isFinite(h.value)?[h.value]:[]}),X=le.length?`${Number((le.reduce((b,h)=>b+h,0)/le.length).toFixed(1))}°C`:"暂无数据";return{isWeek:ie,periodTitle:ie?"本周运行汇总简报":"今日值班晨报",filename:ie?"pacom-weekly-briefing.txt":"pacom-daily-briefing.txt",weatherLine:q?"广州 26°C 多云 ｜ 湿度 64% ｜ 舒适度达标 96.2%":"室外气象：暂无数据 ｜ 舒适度：暂无数据",energyLabel:ie?"本周累计节能":"昨日能耗偏差",energyValue:q?ie?"-7.1%（省 ¥342）":"-6.4%（省 ¥48）":"暂无数据",tempDisplay:X,onlineDisplay:Ie("devices",`${H}/${G.length}`),alarmDisplay:Ie("alarms",be),offlineCount:Ie("devices",G.filter(b=>b.connectivity==="offline").length),overrideCount:G.filter(b=>O.has(b.id)).length,openWorkOrderCount:Ie("orders",Me.filter(b=>b.status!=="closed").length)}}function ma(H,be){if(!de)return"";const ie=La(H,be),le=ye.filter(X=>X.status==="active").slice(0,2);return`
      <div class="pacom-briefing-pop" style="width:420px; top:48px; right:20px;" role="dialog" aria-label="运行简报" data-role="briefing-pop">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
          <div>
            <strong role="heading" aria-level="2" style="font-size:14px;">${Ae(Ue($))} ${ie.periodTitle}</strong>
            <div class="pacom-row-sub">${Ae(ie.weatherLine)}</div>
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
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">${ie.energyLabel}</span><strong style="color:${q?"var(--pacom-status-online)":"var(--pacom-text-secondary)"};">${Ae(ie.energyValue)}</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">当前测点均温 / 在线设备</span><strong>${Ae(ie.tempDisplay)} ｜ ${ie.onlineDisplay}</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">待处理告警 / 离线</span><strong style="color:var(--pacom-status-warning);">${ie.alarmDisplay} 告警 ｜ ${ie.offlineCount} 离线</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">本次确认覆盖 / 未结工单</span><strong>${ie.overrideCount} 覆盖 ｜ ${ie.openWorkOrderCount} 工单</strong></div>
        </div>
        ${le.length>0?`<div style="display:flex; flex-direction:column; gap:5px;">
                <span class="pacom-row-sub" role="heading" aria-level="3">优先关注事项（点击直达）</span>
                ${le.map(X=>`
                    <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-alarm-id="${Ae(X.id)}">
                      <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${Ae(X.title)}</span>
                      <span class="pacom-badge pacom-badge--warning">去处置 →</span>
                    </button>`).join("")}
              </div>`:""}
        <div style="display:flex; justify-content:space-between; gap:8px;">
          <button type="button" class="pacom-btn" data-export-briefing="1">导出简报 (.txt)</button>
          <button type="button" class="pacom-btn pacom-btn--primary" data-go-alarms="1">进入告警工单 →</button>
        </div>
      </div>
    `}function Mt(){if(rs(e,Mt)||f&&I.deferWhileComposing(Mt))return;if(x.disconnect(),Re){Aa(e,"home",{scrollContext:[$],body:`<div class="pacom-workspace-tools">${I.render({placement:"content",tree:o,session:a,scope:$,isOpen:f})}</div><p class="pacom-empty" role="status">正在读取当前空间…</p>`}),da();return}if(o.projects.length===0){const b=a.scope.canEditDeployment&&a.scope.visibleModules.includes("deployment");Aa(e,"home",{scrollContext:[$],body:rn(b,!!t.createProject,"layers","home")}),e.querySelector("[data-go-create-first-project]")?.addEventListener("click",()=>{window.location.hash="#deployment?sec=projects&new=project"}),e.querySelector("[data-go-account]")?.addEventListener("click",()=>{window.location.hash="#account"});return}const H=ye.filter(b=>b.status==="active").length,be=G.filter(b=>b.connectivity==="online").length,ie=La(be,H),le=[];Ve&&le.push(Ve),$e&&le.push($e),Z.length>0&&le.push(...Z);const X=ie.tempDisplay!=="暂无数据"?`${ie.onlineDisplay} 在线 ｜ ${ie.tempDisplay} ｜ 简报`:`${ie.onlineDisplay} 在线 ｜ 简报`;Aa(e,"home",{scrollContext:[$],body:`
          <div class="pacom-workspace-tools">
            ${I.render({placement:"content",tree:o,session:a,scope:$,alarmFloorIds:Array.from(new Set(ye.filter(b=>b.status==="active").map(b=>b.floorId))),isOpen:f})}
            <div class="pacom-workspace-actions">
              ${ee?'<span class="pacom-badge pacom-badge--warning"><span class="pacom-dot pacom-dot--warning"></span>设备数据异常</span>':`<button type="button" class="pacom-pulse-btn" data-toggle-briefing="1" aria-expanded="${de}" title="点击查看运行简报">
                      <span class="pacom-dot ${le.length>0?"pacom-dot--warning":"pacom-dot--online"}"></span>
                      <span>${Ae(X)}</span>
                      <span style="display:inline-flex; color:var(--pacom-text-secondary);">${_d}</span>
                    </button>`}
            </div>
            ${ma(be,H)}
          </div>

        ${Je?'<p class="pacom-info-banner" role="status">实时连接已中断，重连后将重新读取设备和回执。</p>':""}
        ${re?`<p class="pacom-info-banner" role="status">${Ae(re)}</p>`:""}

        <div class="pacom-home-pane-switch pacom-tabs" role="group" aria-label="首页视图">
          <button type="button" class="pacom-tab" data-home-pane="list" aria-pressed="${ue==="list"}">列表</button>
          <button type="button" class="pacom-tab" data-home-pane="canvas" aria-pressed="${ue==="canvas"}">${$.level==="floor"?"楼层图":$.level==="building"?"楼宇图":"地图"}</button>
        </div>
        <div class="pacom-home-split" data-pane="${ue}">
          ${Ea(H)}
          <div class="pacom-splitter" role="separator" tabindex="0" aria-controls="home-directory" aria-label="调整首页列表宽度" aria-orientation="vertical"></div>
          <section class="pacom-spatial-stage">
          ${le.length>0?`<div class="pacom-alert-banner" data-role="partial-load-banner" style="position:absolute; top:12px; left:50%; transform:translateX(-50%); z-index:22; max-width:min(760px, 90%);">
                  部分数据读取受限或失败：${Ae(le.slice(0,3).join("；"))}${le.length>3?` 等 ${le.length} 项`:""}
                </div>`:""}
          ${Vt()}
          ${_a()}
          ${Pt(be,H)}
          ${Fa()}
          </section>
        </div>
    `}),ea()}function da(){I.bind(e,{onToggle:()=>{f=!f,f&&(de=!1),Mt(),f&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{f=!1},onPick:H=>{f=!1,ge(H)}})}function Bt(){ve=!1,Le&&(ue=Le.pane),Mt();const H=e.querySelector(".pacom-list");H&&Le&&(H.scrollTop=Le.scrollTop);const be=Le?.attribute??"data-pin-device",ie=Le?.value??se,le=[...e.querySelectorAll("["+be+"]")].find(b=>b.getAttribute(be)===ie),X=e.querySelector("button.pacom-path-trigger")??e.querySelector("#home-content");(le?.getClientRects().length?le:X)?.focus({preventScroll:!0}),Le=void 0}function ea(){da(),e.querySelectorAll("[data-nav-scope]").forEach(X=>{X.addEventListener("click",b=>{if(b.stopPropagation(),X.dataset.navScope){const h=ii(X.dataset.navScope);h.level==="floor"&&(ue="canvas"),ge(h)}})}),x.bind(e),e.querySelectorAll("[data-home-pane]").forEach(X=>{X.addEventListener("click",()=>{ue=X.dataset.homePane==="canvas"?"canvas":"list",Mt(),e.querySelector(`[data-home-pane="${ue}"]`)?.focus({preventScroll:!0})})}),e.querySelectorAll("[data-hud-tab]").forEach(X=>{X.addEventListener("click",()=>{y=X.dataset.hudTab,p="",Mt(),e.querySelector(`[data-hud-tab="${y}"]`)?.focus({preventScroll:!0})})}),e.querySelector("[data-clear-directory]")?.addEventListener("click",()=>{p="",Mt(),e.querySelector('[data-role="search"]')?.focus()});const H=e.querySelector('[data-role="search"]');Ua(H,X=>{p=X.currentTarget.value,Kt()}),e.querySelector('[data-role="category"]')?.addEventListener("change",X=>{S=X.currentTarget.value,Mt()}),e.querySelectorAll("[data-filter-zone]").forEach(X=>{X.addEventListener("click",b=>{b.stopPropagation(),L=X.dataset.filterZone??"all",Mt()})});for(const X of["data-select-device","data-pin-device","data-locate-device"])e.querySelectorAll("["+X+"]").forEach(b=>{b.addEventListener("click",h=>{const J=b.getAttribute(X);!J||!G.some(ce=>ce.id===J)||(h.stopPropagation(),Le={attribute:X,value:J,pane:X==="data-pin-device"?"canvas":"list",scrollTop:e.querySelector(".pacom-list")?.scrollTop??0},se=J,ve=!0,ue="canvas",f=!1,de=!1,Mt(),e.querySelector('[data-role="close-drawer"]')?.focus({preventScroll:!0}))})});e.querySelectorAll("[data-check-device]").forEach(X=>{X.addEventListener("change",()=>{const b=X.dataset.checkDevice;b&&(X.checked&&G.some(h=>h.id===b&&ka(h,"lighting.power"))?P.add(b):P.delete(b),Mt(),[...e.querySelectorAll("[data-check-device]")].find(h=>h.dataset.checkDevice===b)?.focus({preventScroll:!0}))})}),e.querySelector('[data-role="close-drawer"]')?.addEventListener("click",Bt),e.querySelectorAll("[data-drawer-tab]").forEach(X=>{X.addEventListener("click",()=>{je=X.dataset.drawerTab??"control",Ne="",Mt()})}),e.querySelectorAll("[data-drawer-doc-id]").forEach(X=>{X.addEventListener("click",async()=>{const b=X.dataset.drawerDocId??"",h=ne.find(Te=>Te.id===b);if(!h)return;const J=M,ce=se,pe=()=>!w&&J===M&&ve&&je==="profile"&&se===ce;try{const Te=await pr(t,h);if(!pe())return;ur(h.name,Te.blob),Ne="已下载「"+h.name+"」。"}catch(Te){if(!pe())return;Ne="附件读取失败。"+(Te instanceof Error?Te.message:String(Te))}Mt()})}),e.querySelectorAll("[data-briefing-period]").forEach(X=>{X.addEventListener("click",()=>{ke=X.dataset.briefingPeriod??"today",Mt()})}),e.querySelectorAll("[data-go-alarm-id]").forEach(X=>{X.addEventListener("click",()=>{const b=X.dataset.goAlarmId??"",h=ye.find(J=>J.id===b)?.floorId;window.location.hash=b&&h?"#alarms?"+new URLSearchParams({alarm:b,floor:h}):"#alarms"})}),e.querySelectorAll("[data-go-wo-id]").forEach(X=>{X.addEventListener("click",()=>{const b=X.dataset.goWoId??"",h=Me.find(J=>J.id===b)?.floorId;window.location.hash=b&&h?"#alarms?"+new URLSearchParams({wo:b,floor:h}):"#alarms"})}),e.querySelector("[data-release-override]")?.addEventListener("click",X=>{const b=X.currentTarget.dataset.releaseOverride;b&&Nt([b],"device.restore_auto",!0)}),e.querySelectorAll("[data-zone-power]").forEach(X=>{X.addEventListener("click",b=>{b.stopPropagation();const h=X.dataset.zonePower,J=X.dataset.zoneVal==="true";if(!h)return;const ce=G.filter(Te=>Te.logicalZoneId===h&&Te.category==="lighting").map(Te=>Te.id),pe=G.filter(Te=>Te.logicalZoneId===h&&Te.category==="hvac").map(Te=>Te.id);ce.length?Nt(ce,"lighting.power",J):pe.length&&Nt(pe,"hvac.power",J)})}),e.querySelectorAll("[data-go-alarms]").forEach(X=>{X.addEventListener("click",()=>{window.location.hash="#alarms"})}),e.querySelectorAll("[data-go-analysis]").forEach(X=>{X.addEventListener("click",()=>{const b=X.dataset.goAnalysis||"energy";window.location.hash=`#analysis?cat=${encodeURIComponent(b)}`})}),e.querySelectorAll("[data-go-timeseries]").forEach(X=>{X.addEventListener("click",()=>{const b=X.dataset.goTimeseries||"";window.location.hash=`#analysis?tab=timeseries&device=${encodeURIComponent(b)}`})}),e.querySelectorAll("[data-toggle-briefing]").forEach(X=>{X.addEventListener("click",b=>{b.stopPropagation(),de=!de,de&&(f=!1),Mt()})}),e.querySelector("[data-export-briefing]")?.addEventListener("click",()=>{const X=G.filter(Ye=>Ye.connectivity==="online").length,b=ye.filter(Ye=>Ye.status==="active").length,h=La(X,b),J=[`PACOM Station ${h.periodTitle}（${Ue($)}）`,`生成时间：${new Date().toLocaleString("zh-CN")}`,h.weatherLine,`${h.energyLabel}：${h.energyValue}`,`当前有效测点均温：${h.tempDisplay}`,`设备在线：${h.onlineDisplay}（离线 ${h.offlineCount} 台）`,`待处理告警：${h.alarmDisplay}`,`本次确认人工覆盖：${h.overrideCount} 台 ｜ 未结工单：${h.openWorkOrderCount} 项`].join(`
`),ce=new Blob([J],{type:"text/plain;charset=utf-8;"}),pe=URL.createObjectURL(ce),Te=document.createElement("a");Te.href=pe,Te.download=h.filename,Te.click(),URL.revokeObjectURL(pe)}),e.querySelectorAll("[data-ctrl-cmd]").forEach(X=>{X.addEventListener("click",()=>{if(!se||!X.dataset.ctrlCmd)return;const b=X.dataset.ctrlVal??"",h=b==="true"?!0:b==="false"?!1:Number(b);Nt([se],X.dataset.ctrlCmd,h)})});const be=e.querySelector("[data-ctrl-slider]");Xr(be),be?.addEventListener("change",X=>{const b=X.currentTarget;!se||!b.dataset.ctrlSlider||Nt([se],b.dataset.ctrlSlider,Number(b.value))}),e.querySelectorAll("[data-batch-cmd]").forEach(X=>{X.addEventListener("click",()=>{const b=Array.from(P),h=X.dataset.batchVal??"",J=h==="true"?!0:h==="false"?!1:h;Nt(b,X.dataset.batchCmd,J)})}),e.querySelectorAll("[data-ack-alarm]").forEach(X=>{X.addEventListener("click",async()=>{if(!X.dataset.ackAlarm||$.level!=="floor"||!l||!ye.some(ce=>ce.id===X.dataset.ackAlarm)||X.disabled)return;X.disabled=!0;const b=$.floorId,h=M;let J=!1;try{await t.acknowledgeAlarm(X.dataset.ackAlarm,"首页快速确认"),J=!0;const ce=await t.listAlarms(b);if(w||h!==M||$.level!=="floor"||$.floorId!==b)return;Be=ce,N(b),re="",D.alarms.delete(b),Ve=null,Mt()}catch(ce){if(w||h!==M)return;J&&(Ve=E(ce,"告警列表"),D.alarms.add(b)),re=J?"已确认，告警列表刷新失败。":E(ce,"告警确认"),Mt()}})}),e.querySelectorAll("[data-canvas-layer]").forEach(X=>{X.addEventListener("click",()=>{const b=X.dataset.canvasLayer;b&&(z=b,Mt())})}),e.querySelectorAll("[data-zoom]").forEach(X=>{X.addEventListener("click",()=>{const b=X.dataset.zoom;b==="in"?ae=Math.min(2.6,Number((ae+.2).toFixed(2))):b==="out"?ae=Math.max(.6,Number((ae-.2).toFixed(2))):(ae=1,Ge=0,ot=0),_t()})}),e.querySelector('[data-role="elevation-scrubber"]')?.addEventListener("wheel",X=>{X.preventDefault();const b=$;if(b.level!=="building"&&b.level!=="floor")return;const h=me(b.buildingId),J=[...c?[{level:"building",projectId:b.projectId,buildingId:b.buildingId}]:[],...h.map(Te=>({level:"floor",projectId:b.projectId,buildingId:b.buildingId,floorId:Te.id}))],ce=J.findIndex(Te=>Te.level==="building"?b.level==="building":Te.level==="floor"&&b.level==="floor"&&Te.floorId===b.floorId);if(ce<0)return;const pe=Math.max(0,Math.min(J.length-1,ce+(X.deltaY>0?1:-1)));pe!==ce&&J[pe]&&ge(J[pe])},{passive:!1});const le=e.querySelector('[data-role="canvas-stage"]');if(le&&!ee){let X=!1,b=!1,h=0,J=0,ce=0,pe=0;le.addEventListener("pointerdown",Ye=>{Ye.target?.closest("button, [data-filter-zone], input, select, .pacom-drawer")||(X=!0,b=!1,h=Ye.clientX,J=Ye.clientY,ce=Ge,pe=ot,le.classList.add("is-panning"),le.setPointerCapture?.(Ye.pointerId))}),le.addEventListener("pointermove",Ye=>{if(!X)return;const st=Ye.clientX-h,pt=Ye.clientY-J;(Math.abs(st)>3||Math.abs(pt)>3)&&(b=!0),Ge=ce+st,ot=pe+pt,_t()});const Te=()=>{X&&(X=!1,le.classList.remove("is-panning"),!b&&(f||de)&&(f=!1,de=!1,Mt()))};le.addEventListener("pointerup",Te),le.addEventListener("pointercancel",Te),le.addEventListener("wheel",Ye=>{Ye.preventDefault();const st=Ye.deltaY<0?.12:-.12;ae=Math.max(.6,Math.min(2.6,Number((ae+st).toFixed(2)))),_t()},{passive:!1}),le.addEventListener("dblclick",Ye=>{Ye.target?.closest("button")||(ae=1,Ge=0,ot=0,_t())})}else e.querySelector(".pacom-spatial-stage")?.addEventListener("click",X=>{X.target?.closest("button, [data-filter-zone], input, select, .pacom-space-popover, .pacom-briefing-pop")||(f||de)&&(f=!1,de=!1,Mt())})}const ht=H=>{if(H.key==="Escape")if(f||de){const be=f?"button.pacom-path-trigger":"[data-toggle-briefing]";f=!1,de=!1,Mt(),e.querySelector(be)?.focus({preventScroll:!0})}else ve&&Bt()};return e.addEventListener("keydown",ht),await ge($,!0),()=>{w=!0,x.disconnect(),M+=1,$t&&($t(),$t=null),e.removeEventListener("keydown",ht)}}const Dd=new Set(["lighting","hvac","alarm_rules"]),yl={lighting:"照明",hvac:"暖通",alarm_rules:"告警",cbm:"工时维保"},Ko=[{id:"comfort",title:"舒适优先",badge:"100% 准点达温",desc:"所有功能区在入驻时刻前全部达到设定温度，适合重要接待与精密实验时段。",estSaving:"预计节能 4%–6%",predictedStart:"08:02（提前 28 分钟）",savedHours:"2.4 小时"},{id:"balanced",title:"均衡节能（推荐）",badge:"动态预冷/预热",desc:"结合室外气象与历史热特性智能推迟开机，兼顾实验与办公舒适度。",estSaving:"预计节能 10%–14%",predictedStart:"08:12（推迟 18 分钟）",savedHours:"6.5 小时"},{id:"savings",title:"极致节能",badge:"无人区零新风",desc:"优先保障核心有人员区域，非占用区自动切入值守温区并降低新风负荷。",estSaving:"预计节能 16%–22%",predictedStart:"08:21（推迟 27 分钟）",savedHours:"10.8 小时"}];function Td(e){const t=new Set;for(const a of e.actions)a.command.startsWith("lighting")?t.add("照明"):a.command.startsWith("hvac")?t.add("暖通"):t.add("综合");return Array.from(t)}function zd(e,t,a){const o=a?"var(--pacom-accent-solid)":"var(--pacom-text-muted)";return`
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
  `}function $l(e,t){return e?t.startsWith("lighting.")&&e.category!=="lighting"?{ok:!1,error:`设备「${e.name}」不支持照明指令（${t}）。`}:t.startsWith("hvac.")&&e.category!=="hvac"?{ok:!1,error:`设备「${e.name}」不支持暖通空调指令（${t}）。`}:e.category!=="lighting"&&e.category!=="hvac"?{ok:!1,error:`设备「${e.name}」为只读或基础设施类型，不支持场景控制指令。`}:{ok:!0}:{ok:!1,error:"目标设备不存在或不属于当前目标楼层。"}}function wr(e){return e?.category==="hvac"?[{value:"hvac.setpoint",label:"空调设温 (°C)",defaultVal:"24"}]:e?.category==="lighting"?[{value:"lighting.dimming",label:"照明调光 (%)",defaultVal:"60"},{value:"lighting.power",label:"照明开关 (true/false)",defaultVal:"true"}]:[{value:"lighting.dimming",label:"照明调光 (%)",defaultVal:"60"},{value:"lighting.power",label:"照明开关 (true/false)",defaultVal:"true"},{value:"hvac.setpoint",label:"空调设温 (°C)",defaultVal:"24"}]}function Yo(e){const a=wr(e)[0];return{deviceId:e?.id??"",command:a.value,targetValue:a.defaultVal}}function Rd(e){return e.receipts.length?e.receipts.some(t=>t.status==="timeout"||t.status==="failed"||t.status==="rejected")?"timeout":e.receipts.every(t=>t.status==="verified_success")?"verified":"pending":"pending"}function wl(e,t){if(!e.batchId||e.floorId!==t.floorId)throw new Error("场景回执范围不一致。");const a=[...t.actions];for(const o of e.receipts){const s=a.findIndex(l=>l.deviceId===o.deviceId&&l.command===o.command&&l.targetValue===o.targetValue);if(s<0)throw new Error("场景回执的设备、指令或目标值不一致。");a.splice(s,1)}return a.length||e.receipts.some(o=>!["verified_success","timeout","failed","rejected"].includes(o.status))?"pending":Rd(e)}function Pd(e,t){const a=t.trim();if(e==="lighting.power"){const s=a.toLowerCase();return s==="true"?{ok:!0,value:!0}:s==="false"?{ok:!0,value:!1}:{ok:!1,error:"照明开关目标值仅支持 true 或 false。"}}if(e==="lighting.dimming"){if(!a)return{ok:!1,error:"照明调光目标值不能为空，请输入 0–100 的数值。"};const s=Number(a);return Number.isFinite(s)?s<0||s>100?{ok:!1,error:`照明调光目标值 ${s} 超出允许范围（0–100%）。`}:{ok:!0,value:s}:{ok:!1,error:`无效的照明调光目标值「${a}」，请输入 0–100 的数值。`}}if(e==="hvac.setpoint"){if(!a)return{ok:!1,error:"空调设定温度不能为空，请输入 16–32°C 的数值。"};const s=Number(a);return Number.isFinite(s)?s<16||s>32?{ok:!1,error:`空调设定温度 ${s}°C 超出允许范围（16–32°C）。`}:{ok:!0,value:s}:{ok:!1,error:`无效的空调设定温度「${a}」，请输入 16–32°C 的数值。`}}if(!a)return{ok:!1,error:`指令 ${e} 的目标值不能为空。`};const o=Number(a);return Number.isFinite(o)?{ok:!0,value:o}:{ok:!1,error:`指令 ${e} 的目标值「${a}」无效。`}}function Bd(e,t){const a=e.floors.find(l=>l.id===t);if(!a)return t;const o=e.buildings.find(l=>l.id===a.buildingId);return[(o?e.projects.find(l=>l.id===o.projectId):void 0)?.name,o?.name,a.name].filter(Boolean).join(" / ")}function Od(e,t){const a=e.floors.find(s=>s.id===t);return a?e.buildings.find(s=>s.id===a.buildingId)?.projectId??"":""}function Sl(e,t){if(t.level==="floor"&&e.floors.some(o=>o.id===t.floorId)){const o=e.floors.find(i=>i.id===t.floorId),s=e.buildings.find(i=>i.id===o.buildingId);return{projectId:s?.projectId??"",scopeFloorIds:[o.id],defaultCreateFloorId:o.id,scopeLabel:[s?.name,o.name].filter(Boolean).join(" ")||o.name}}if(t.level==="building"&&e.buildings.some(o=>o.id===t.buildingId)){const o=e.buildings.find(l=>l.id===t.buildingId),s=e.floors.filter(l=>l.buildingId===o.id).map(l=>l.id);return{projectId:o.projectId,scopeFloorIds:s,defaultCreateFloorId:s[0]??"",scopeLabel:o.name}}if(t.level==="project"&&e.projects.some(o=>o.id===t.projectId)){const o=e.projects.find(i=>i.id===t.projectId),s=new Set(e.buildings.filter(i=>i.projectId===o.id).map(i=>i.id)),l=e.floors.filter(i=>s.has(i.buildingId)).map(i=>i.id);return{projectId:o.id,scopeFloorIds:l,defaultCreateFloorId:l[0]??"",scopeLabel:o.name}}return{projectId:"",scopeFloorIds:e.floors.map(o=>o.id),defaultCreateFloorId:"",scopeLabel:"全部项目"}}const Xo={projectId:"",calendar:{projectId:"",version:1,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:""},rules:[]};async function Nd(e,t,a){let o=ln();const s=Xn();let l=!1;const i=await t.getSpatialTree(),d=Ha(i,a.scope);let g=Sl(d,o),m=g.projectId,c=g.scopeFloorIds,v=g.defaultCreateFloorId,$=g.scopeLabel,y=[],x=Xo,I=[];const f=new Map,p=new Set,S=new Map;function L(){p.clear(),S.forEach(We=>We()),S.clear()}let _=0,K=!1,Y=!1,Q="",oe="manual",V="balanced",se="all",ve=null,Le="",ue=!1,je="",Ne="",de=!1,ke=!1,z="all",q=null,O="",P="";const G=t.mode==="demo",ye=new Set,Me=new Map;let ne=0,W="",ee=G?[{id:"ov-hvac-01",name:"东侧实验区 FCU-01",reason:"现场手动设为 22.5°C（剩 2h 18m 自动释放）"}]:[];const Ve=G?[{id:"cmd-1",at:"今日 12:15",source:"自动排程",device:"西侧办公区主照明",action:"调光 → 50%",status:"verified"},{id:"cmd-2",at:"今日 10:42",source:"条件联动",device:"东侧实验区 FCU-01",action:"节能设定 → 24.5°C",status:"overridden"},{id:"cmd-3",at:"今日 08:12",source:"自动排程",device:"当前楼层空调机组",action:"OSS 动态预冷启动",status:"verified"},{id:"cmd-4",at:"昨日 21:30",source:"自动排程",device:"西侧办公区 VAV-02",action:"夜间关停",status:"timeout"}]:[],$e=G?[{id:"cbm-fcu-01",name:"FCU 滤网清洗与风机轴承检查",equipment:"东侧实验区 FCU-01",runtimeHours:482,thresholdHours:500,enabled:!0,lastReset:"2026-09-14（CMMS 关单自动重置）"},{id:"cbm-vav-02",name:"VAV 执行器行程标定与风阀巡检",equipment:"西侧办公区 VAV-02",runtimeHours:310,thresholdHours:600,enabled:!0,lastReset:"2026-10-02（CMMS 关单自动重置）"}]:[];let Z=[];function M(){return v?f.get(v)??[]:[]}function fe(){return G?[{id:"sch-morning",name:"工作日早间预冷与公区启动",windowLabel:`周一至周五 ｜ ${x.calendar.workdayStart} – ${x.calendar.workdayEnd}（节假日跳过）`,scope:`${$} 全部空调与公区照明`,ossManaged:!0,startHour:8.5,endHour:18.5,enabled:!0},{id:"sch-noon",name:"午间办公区柔光节能（50%）",windowLabel:"周一至周五 ｜ 12:15 – 13:45",scope:`${$} 开放办公区照明`,ossManaged:!1,startHour:12.25,endHour:13.75,enabled:!0},{id:"sch-night",name:"夜间值守巡检与非必要回路关闭",windowLabel:`每日 ｜ ${x.calendar.nightGuardStart} – 次日 ${x.calendar.nightGuardEnd}`,scope:`${$} 非实验室区域`,ossManaged:!1,startHour:21.5,endHour:6.5,enabled:!0}]:[]}let Re=[];async function re(){const We=++_,Pe=[...c],Be=m;Y=!0,L();let B=!1;const[N,D,Ie]=await Promise.all([Promise.allSettled(Pe.map(Je=>t.listScenes(Je))),Be?t.getRuntimeSettings(Be).catch(()=>(B=!0,Xo)):Promise.resolve(Xo),Promise.allSettled(Pe.map(Je=>t.getFloorDevices(Je)))]);if(K||We!==_)return;ye.clear();const F=[];Be&&(D.projectId!==Be||D.rules.some(Je=>Je.projectId!==Be))&&(B=!0),ne=N.filter(Je=>Je.status==="rejected").length,B&&F.push("项目策略读取失败");const ae=new Map;N.forEach((Je,$t)=>{const w=Pe[$t];Je.status==="fulfilled"&&a.scope.allowedZoneIds?.length&&Ie[$t]?.status==="rejected"&&ne++,Je.status==="rejected"&&F.push(`${d.floors.find(T=>T.id===w)?.name??w} 场景读取失败`);const E=Ie[$t],R=new Set(ja(E?.status==="fulfilled"?E.value:[],w,a.scope).map(T=>T.id));if(Je.status==="fulfilled")for(const T of Je.value)T.floorId!==w||a.scope.allowedZoneIds?.length&&!T.actions.every(me=>R.has(me.deviceId))||ae.has(T.id)||ae.set(T.id,T)}),y=Array.from(ae.values()),x=B?Xo:D,Q=B?"":Be,f.clear();const Ge=[];Pe.forEach((Je,$t)=>{const w=Ie[$t];w?.status!=="fulfilled"&&(ye.add(Je),F.push(`${d.floors.find(R=>R.id===Je)?.name??Je} 设备读取失败`));const E=w?.status==="fulfilled"?ja(w.value,Je,a.scope):[];f.set(Je,E),Ge.push(...E)}),I=Ge,W=F.join("；"),(!v||!Pe.includes(v))&&(v=g.defaultCreateFloorId);const ot=M();Z=[Yo(ot[0])],Re=fe(),Y=!1;for(const[Je,$t]of Me)Pe.includes($t.scene.floorId)?Ce(Je,$t.scene.floorId,We):Me.delete(Je)}function Ce(We,Pe,Be){const B=async N=>{const D=Me.get(N);if(K||Be!==_||!D||D.scene.floorId!==Pe)return;const Ie=++D.revision,F=()=>!K&&Be===_&&Me.get(N)===D&&D.revision===Ie;try{const ae=await t.getControlBatch(N);if(!F())return;if(ae.batchId!==N)throw new Error("返回的回执批次不一致。");const Ge=wl(ae,D.scene),ot=Ve.find(Je=>Je.batchId===N);ot&&(ot.status=Ge),ve?.batchId===N&&(ve=ae),Ge!=="pending"&&(Me.delete(N),[...Me.values()].some(Je=>Je.scene.floorId===Pe)||(S.get(Pe)?.(),S.delete(Pe),p.delete(Pe)))}catch(ae){if(!F())return;P=ae instanceof Error?ae.message:"回执读取失败。"}we()};if(!S.has(Pe)){const N=t.subscribeFloorEvents(Pe,D=>{D.type==="control.receipt.updated"&&B(D.batchId)},()=>{p.delete(Pe);for(const[D,Ie]of Me)Ie.scene.floorId===Pe&&B(D)},()=>{!K&&Be===_&&(p.add(Pe),we())});S.set(Pe,N)}B(We)}await re();function we(){if(rs(e,we)||l&&s.deferWhileComposing(we))return;const We=Le.trim().toLowerCase(),Pe=We?y.filter(w=>`${w.name} ${w.description}`.toLowerCase().includes(We)):y,Be=x.rules.filter(w=>Dd.has(w.category)),B=se==="all"?Be:se==="cbm"?[]:Be.filter(w=>w.category===se),N=se==="all"||se==="cbm",D=z==="issues"?Ve.filter(w=>w.status!=="verified"):Ve,Ie=Ko.find(w=>w.id===V)??Ko[1],F=a.scope.canControlDevices,ae=a.scope.canEditScenes,Ge=a.scope.canEditSettings,ot=a.scope.activeOverrides.find(w=>w.module==="settings"&&w.status==="active");Aa(e,"scenes",{scrollContext:[oe,o],body:`
          <div class="pacom-workspace-tools">
            ${s.render({placement:"content",tree:d,session:a,scope:o,isOpen:l})}
            <div class="pacom-workspace-actions">
              ${oe==="rules"?Ge?ot?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>':""}
              ${G?`<button type="button" class="pacom-badge ${ee.length>0?"pacom-badge--warning":"pacom-badge--online"}" style="border:0; cursor:pointer; height:26px; padding:0 10px;" data-toggle-overrides="1" title="安全优先级：人工覆盖 > 快捷场景 > 条件联动 > 排程与节能">
                ${ee.length>0?`人工覆盖中：${ee.length} 台 ${_e("chevron-down",12)}`:`全部自动托管 ${_e("check",12)}`}
              </button>`:""}
              <button type="button" class="pacom-btn ${ke?"pacom-btn--primary":""}" data-toggle-cmdlog="1">执行日志（${Ve.length}）</button>
              ${oe==="manual"?`<button class="pacom-btn pacom-btn--primary" data-toggle-create="1" ${ae?"":"disabled"}>${ue?"收起表单":"+ 新建场景"}</button>`:oe==="schedule_oss"?'<button class="pacom-btn" data-go-settings="1">调整工作日历 →</button>':""}
            </div>
        ${de?`
            <div class="pacom-briefing-pop" style="width:380px;" role="dialog" aria-label="人工覆盖设备管理">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <div>
                  <strong role="heading" aria-level="2" style="font-size:14px;">人工覆盖中设备<span class="pacom-heading-count">（${ee.length}）</span></strong>
                  <div class="pacom-row-sub">自动排程与节能策略已暂停，释放后恢复托管</div>
                </div>
                <button type="button" class="pacom-drawer-close" data-toggle-overrides="1" aria-label="关闭">${_e("x",16)}</button>
              </div>
              ${ee.length===0?'<div class="pacom-info-banner">当前无人工覆盖设备，所有可控设备均按自动策略运行。</div>':ee.map(w=>`
                        <div class="pacom-receipt-item">
                          <div>
                            <div style="font-weight:500; font-size:13px;">${n(w.name)}</div>
                            <div class="pacom-row-sub">${n(w.reason)}</div>
                          </div>
                          <button type="button" class="pacom-btn" data-release-one="${n(w.id)}" ${F?"":"disabled"}>恢复自动</button>
                        </div>`).join("")}
              ${ee.length>0?`<button type="button" class="pacom-btn pacom-btn--primary" data-release-all-overrides="1" ${F?"":"disabled"}>一键全部恢复自动策略</button>`:""}
            </div>`:""}

          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="场景分类">
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${oe==="manual"}" data-scene-tab="manual">快捷场景${ne===0?`（${y.length}）`:ne<c.length?`（已读 ${y.length}）`:""}</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${oe==="schedule_oss"}" data-scene-tab="schedule_oss">排程与节能</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${oe==="rules"}" data-scene-tab="rules">条件联动（${Be.length+$e.length}）</button>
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
                  <button class="pacom-tab" aria-pressed="${z==="all"}" data-log-filter="all">全部（${Ve.length}）</button>
                  <button class="pacom-tab" aria-pressed="${z==="issues"}" data-log-filter="issues">异常与被覆盖</button>
                </div>
                <span class="pacom-row-sub">共 ${D.length} 条</span>
              </div>
              ${!G&&!D.length?'<p class="pacom-row-sub">本次访问尚无符合条件的执行记录。</p>':""}
              <div style="flex:1; overflow-y:auto; padding:12px 18px; display:flex; flex-direction:column; gap:8px;">
                ${D.map(w=>`
                    <div class="pacom-receipt-item" style="align-items:flex-start;">
                      <div style="display:flex; flex-direction:column; gap:2px;">
                        <div style="display:flex; align-items:center; gap:6px;">
                          <strong style="font-size:13px;">${n(w.device)}</strong>
                          <span class="pacom-badge pacom-badge--neutral">${n(w.source)}</span>
                        </div>
                        <span class="pacom-row-sub">${n(w.action)} ｜ ${n(w.at)}</span>
                      </div>
                      <span class="pacom-badge ${w.status==="verified"?"pacom-badge--online":w.status==="pending"?"pacom-badge--accent":w.status==="overridden"?"pacom-badge--warning":"pacom-badge--critical"}">
                        ${w.status==="verified"?"回读确认":w.status==="pending"?"等待回读":w.status==="overridden"?"覆盖跳过":"执行异常/超时"}
                      </span>
                    </div>`).join("")}
              </div>
            </aside>`:""}

        <div class="pacom-content-page">
          ${O?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${n(O)}</span></div>`:""}
          ${p.size?'<div class="pacom-alert-banner" role="status">场景回执连接已中断，重连后核对未完成的设备。</div>':""}
          ${W?`<div class="pacom-alert-banner" role="status">${n(W)} <button class="pacom-btn" data-retry-scenes>重新读取</button></div>`:""}
          ${P?`<div class="pacom-alert-banner">${n(P)}</div>`:""}

          ${oe==="manual"?`
              ${ve?`
                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <div style="display:flex; align-items:center; gap:8px;">
                        <h2 class="pacom-section-title">最近执行逐设备回执</h2>
                        <span class="pacom-badge pacom-badge--accent">批次 ${n(ve.batchId)}</span>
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
                            ${ve.receipts.map(w=>`
                                <tr>
                                  <td><code style="font-size:12px;">${n(w.deviceId)}</code></td>
                                  <td>${n(w.command)}</td>
                                  <td>${n(String(w.targetValue))}${w.errorMessage?`<div class="pacom-row-sub" style="color:var(--pacom-status-critical);">${n(w.errorMessage)}</div>`:""}</td>
                                  <td>
                                    <span class="pacom-badge ${w.status==="verified_success"?"pacom-badge--online":w.status==="timeout"?"pacom-badge--critical":"pacom-badge--accent"}">${n(w.status)}</span>
                                  </td>
                                </tr>`).join("")}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </section>`:""}

              ${ue?(()=>{const w=M();return`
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
                              <select class="pacom-select" name="createFloorId" data-create-floor aria-label="目标楼层" ${Y?"disabled":""}>
                                <option value="" disabled ${v?"":"selected"}>选择目标楼层</option>
                                ${c.map(E=>`<option value="${n(E)}" ${E===v?"selected":""}>${n(Bd(d,E))}</option>`).join("")}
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
                          <input class="pacom-input" name="description" value="${n(Ne)}" placeholder="联动效果说明" required />
                        </div>
                      </div>
                      <div class="pacom-setting-row" style="flex-direction:column; align-items:stretch; gap:8px;">
                        <div style="display:flex; justify-content:space-between; align-items:center;">
                          <span class="pacom-setting-title">联动动作列表（${Z.length} 条）</span>
                          <button type="button" class="pacom-btn" data-add-draft-action="1" ${Y||w.length===0?"disabled":""}>+ 添加动作行</button>
                        </div>
                        ${w.length===0?'<div class="pacom-info-banner">当前目标楼层暂无可控设备，无法添加场景动作。</div>':Z.map((E,R)=>{const T=w.find(Ee=>Ee.id===E.deviceId)??w[0],me=wr(T);return`
                            <div class="pacom-scene-action-fields">
                              <select class="pacom-select" name="draftDevice-${R}" data-draft-dev="${R}" aria-label="目标设备" ${Y?"disabled":""}>
                                ${w.map(Ee=>`<option value="${n(Ee.id)}" ${Ee.id===E.deviceId?"selected":""}>${n(Ee.name)}</option>`).join("")}
                              </select>
                              <select class="pacom-select" name="draftCommand-${R}" data-draft-cmd="${R}" aria-label="执行指令" ${Y?"disabled":""}>
                                ${me.map(Ee=>`<option value="${Ee.value}" ${E.command===Ee.value?"selected":""}>${n(Ee.label)}</option>`).join("")}
                              </select>
                              <input class="pacom-input" name="draftTargetValue-${R}" data-draft-val="${R}" value="${n(E.targetValue)}" placeholder="目标值" aria-label="目标值" ${Y?"disabled":""} />
                              <button type="button" class="pacom-btn pacom-btn--ghost" data-del-draft-action="${R}" ${Z.length<=1?"disabled":""}>移除</button>
                            </div>`}).join("")}
                      </div>
                      <div class="pacom-setting-row" style="justify-content:flex-end;">
                        <button class="pacom-btn" type="button" data-toggle-create="1">取消</button>
                        <button class="pacom-btn pacom-btn--primary" type="submit" ${!ae||Y||!v||w.length===0?"disabled":""}>保存场景</button>
                      </div>
                    </form>
                  </section>`})():""}

              <div class="pacom-table-toolbar" style="padding:0; border:0;">
                <input class="pacom-input" name="sceneSearch" style="max-width:300px;" data-scene-search placeholder="搜索快捷场景名称或说明…" value="${n(Le)}" aria-label="搜索快捷场景" />
                <span class="pacom-row-sub">${ne?"已读取的场景":`共 ${Pe.length} 个一键场景`}</span>
              </div>

              <div class="pacom-scene-grid">
                ${Pe.length===0?`<div class="pacom-card" style="grid-column:1/-1;"><div class="pacom-empty-state"><strong>${ne?"当前范围的场景尚未读全":"暂无匹配场景"}</strong><span>可清空搜索条件或点击右上角新建快捷场景。</span></div></div>`:Pe.map(w=>{const E=Td(w),R=w.actions.slice(0,3).map(T=>{const me=I.find(ze=>ze.id===T.deviceId)?.name.replace(/^东侧实验区\s*|^西侧办公区\s*/,"")??T.deviceId,Ee=T.command==="lighting.dimming"?`亮度 ${T.targetValue}%`:T.command==="hvac.setpoint"?`设温 ${T.targetValue}°C`:T.targetValue?"开启":"关闭";return`<span class="pacom-badge pacom-badge--neutral">${n(me)} → ${n(Ee)}</span>`}).join("");return`
                            <section class="pacom-card" style="gap:10px;">
                              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                                <strong role="heading" aria-level="2" style="font-size:15px;">${n(w.name)}</strong>
                                <div style="display:flex; gap:4px; flex-wrap:wrap;">
                                  ${E.map(T=>`<span class="pacom-badge pacom-badge--accent">${n(T)}</span>`).join("")}
                                  <span class="pacom-badge pacom-badge--neutral">${w.actions.length} 动作</span>
                                </div>
                              </div>
                              <p style="margin:0; font-size:13px; color:var(--pacom-text-secondary); line-height:20px;">${n(w.description)}</p>
                              <div style="display:flex; gap:6px; flex-wrap:wrap;">${R}</div>
                              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle); margin-top:auto;">
                                <div class="pacom-row-sub">
                                  最近执行：${n(w.lastExecutedAt?w.lastExecutedAt.slice(5,16).replace("T"," "):"尚未执行")}
                                </div>
                                <button class="pacom-btn pacom-btn--primary" data-exec-scene="${n(w.id)}" ${F?"":"disabled"}>一键执行</button>
                              </div>
                            </section>`}).join("")}
              </div>`:oe==="schedule_oss"?G?`
                <div class="pacom-kpi-strip pacom-kpi-strip--3" role="region" aria-label="优化启停运行状态">
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">当前优化启停模式</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${Ie.title}</div>
                    <span class="pacom-kpi-delta">${Ie.estSaving}</span>
                  </div>
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">明日预测预启动时刻</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${Ie.predictedStart}</div>
                    <span class="pacom-kpi-delta">结合室外气象与热惯性动态计算</span>
                  </div>
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">本周累计节省运行工时</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${Ie.savedHours}</div>
                    <span class="pacom-kpi-delta">当前人工覆盖挂起：${ee.length} 台</span>
                  </div>
                </div>

                <section class="pacom-section">
                  <div class="pacom-section-head">
                    <h2 class="pacom-section-title">智能启停节能策略（OSS）</h2>
                    <span class="pacom-row-sub">作用于下方标记为「OSS 托管」的排程</span>
                  </div>
                  <div class="pacom-mode-grid">
                    ${Ko.map(w=>`
                      <button type="button" class="pacom-mode-card" aria-pressed="${V===w.id}" data-oss-mode="${w.id}" ${F?"":"disabled"}>
                        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                          <strong role="heading" aria-level="3" style="font-size:15px;">${w.title}</strong>
                          <span class="pacom-badge ${V===w.id?"pacom-badge--online":"pacom-badge--neutral"}">${V===w.id?"当前生效":w.badge}</span>
                        </div>
                        <span class="pacom-setting-desc">${w.desc}</span>
                        <span class="pacom-row-sub" style="margin-top:4px; color:var(--pacom-text-primary); font-weight:500;">${w.estSaving}</span>
                      </button>`).join("")}
                  </div>
                </section>

                <section class="pacom-section">
                  <div class="pacom-section-head">
                    <h2 class="pacom-section-title">${n($)} 自动排程时间表</h2>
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
                          ${Re.map(w=>`
                              <tr>
                                <td>
                                  <div style="font-weight:500; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                    <span>${n(w.name)}</span>
                                    ${w.ossManaged?'<span class="pacom-badge pacom-badge--accent">OSS 托管</span>':""}
                                  </div>
                                  <div class="pacom-row-sub">${n(w.windowLabel)}</div>
                                </td>
                                <td>${zd(w.startHour,w.endHour,w.enabled)}</td>
                                <td><span class="pacom-row-sub">${n(w.scope)}</span></td>
                                <td>
                                  <div style="display:flex; justify-content:flex-end; align-items:center; gap:8px;">
                                    <span class="pacom-row-sub">${w.enabled?"已启用":"已暂停"}</span>
                                    <button
                                      type="button"
                                      class="pacom-switch"
                                      role="switch"
                                      aria-checked="${w.enabled}"
                                      aria-label="切换排程 ${n(w.name)}"
                                      data-toggle-schedule="${n(w.id)}"
                                      ${F?"":"disabled"}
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
                      ${["all","lighting","hvac","alarm_rules","cbm"].map(w=>{const E=w==="all"?"全部":yl[w]??w,R=w==="all"?Be.length+$e.length:w==="cbm"?$e.length:Be.filter(T=>T.category===w).length;return`
                            <button type="button" class="pacom-tab" aria-pressed="${se===w}" data-rule-cat="${w}">
                              <span>${E}</span><span class="pacom-count-num">${R}</span>
                            </button>`}).join("")}
                    </div>
                  </div>
                  <div class="pacom-settings-card">
                    ${B.map(w=>{const E=q===w.id;return`
                          <div class="pacom-setting-row" style="flex-direction:column; align-items:stretch; gap:10px;">
                            <div style="display:flex; align-items:center; justify-content:space-between; gap:16px; flex-wrap:wrap;">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">
                                  <span class="pacom-badge pacom-badge--accent">${n(yl[w.category]??w.category)}</span>
                                  <span>${n(w.name)}</span>
                                  <span class="pacom-badge pacom-badge--neutral">v${w.version}</span>
                                </span>
                                <span class="pacom-setting-desc">${n(w.summary)} ｜ 范围：${n(w.scopeLabel)} ｜ 回执：${n(w.receiptSummary??"暂无回执")}</span>
                              </div>
                              <div class="pacom-setting-control">
                                <button type="button" class="pacom-btn pacom-btn--ghost" data-expand-rule="${n(w.id)}">${E?"收起逻辑":"查看逻辑"}</button>
                                <span class="pacom-row-sub">${w.enabled?"已启用":"已停用"}</span>
                                <button
                                  type="button"
                                  class="pacom-switch"
                                  role="switch"
                                  aria-checked="${w.enabled?"true":"false"}"
                                  aria-label="切换 ${n(w.name)}"
                                  data-toggle-strategy-rule="${n(w.id)}"
                                  data-rule-ver="${w.version}"
                                  data-rule-next="${!w.enabled}"
                                  ${Ge?"":"disabled"}
                                >
                                  <span class="pacom-switch-thumb"></span>
                                </button>
                              </div>
                            </div>
                            ${E?`
                                <div class="pacom-control-box" style="gap:6px; font-size:12px;">
                                  ${G?`<div><strong>IF 触发条件：</strong>${w.category==="hvac"?"室外气象/室内 CO₂ 连续 10 分钟超出舒适基线":w.category==="lighting"?"功能区连续 15 分钟无人占用且照度 > 350 lx":"监测点连续 3 个心跳周期越限或断流"}</div>
                                  <div><strong>THEN 执行动作：</strong>自动下发边界内节能指令并等待网关逐设备回读（人工覆盖状态自动跳过）</div>`:`<div>${n(w.summary)}</div>`}
                                  <div class="pacom-row-sub">作用范围：${n(w.scopeLabel)} ｜ 当前版本：v${w.version} ｜ 最近同步：${n(w.receiptSummary??"暂无回执")}</div>
                                </div>`:""}
                          </div>`}).join("")}
                    ${N?$e.map(w=>{const E=Math.min(100,Math.round(w.runtimeHours/w.thresholdHours*100));return`
                                <div class="pacom-setting-row">
                                  <div class="pacom-setting-meta" style="gap:6px;">
                                    <span class="pacom-setting-title">
                                      <span class="pacom-badge pacom-badge--online">工时维保 CBM</span>
                                      <span>${n(w.name)}</span>
                                      <span class="pacom-badge ${E>=90?"pacom-badge--warning":"pacom-badge--neutral"}">${w.runtimeHours} / ${w.thresholdHours} h（${E}%）</span>
                                    </span>
                                    <div class="pacom-progress-track" style="max-width:340px;">
                                      <div class="pacom-progress-fill" style="width:${E}%; background:${E>=90?"var(--pacom-status-warning)":"var(--pacom-status-online)"};"></div>
                                    </div>
                                    <span class="pacom-setting-desc">绑定设备：${n(w.equipment)} ｜ 上次重置：${n(w.lastReset)}</span>
                                  </div>
                                  <div class="pacom-setting-control">
                                    <span class="pacom-row-sub">${w.enabled?"监测中":"已停用"}</span>
                                    <button type="button" class="pacom-switch" role="switch" aria-checked="${w.enabled}" data-toggle-cbm="${n(w.id)}" aria-label="切换 ${n(w.name)}" ${Ge?"":"disabled"}>
                                      <span class="pacom-switch-thumb"></span>
                                    </button>
                                  </div>
                                </div>`}).join(""):""}
                  </div>
                </section>`}
        </div>
    `}),s.bind(e,{onToggle:()=>{l=!l,we(),l&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{l=!1},onPick:w=>{o=w,l=!1,g=Sl(d,w),m=g.projectId,c=g.scopeFloorIds,v=g.defaultCreateFloorId,$=g.scopeLabel,ve=null,G||(Ve.length=0),Me.clear(),W="",O="",P="",Y=!0,we(),re().then(()=>we())}}),e.querySelectorAll("[data-scene-tab]").forEach(w=>{w.addEventListener("click",()=>{oe=w.dataset.sceneTab??"manual",O="",we()})}),e.querySelectorAll("[data-toggle-overrides]").forEach(w=>{w.addEventListener("click",()=>{de=!de,we()})}),e.querySelector("[data-release-all-overrides]")?.addEventListener("click",()=>{F&&(ee=[],O="已释放全部人工覆盖设备，自动节能策略已恢复托管。",we())}),e.querySelectorAll("[data-release-one]").forEach(w=>{w.addEventListener("click",()=>{if(!F)return;const E=w.dataset.releaseOne;ee=ee.filter(R=>R.id!==E),O="已恢复该设备的自动策略托管。",we()})}),e.querySelectorAll("[data-toggle-cmdlog]").forEach(w=>{w.addEventListener("click",()=>{ke=!ke,we()})}),e.querySelectorAll("[data-log-filter]").forEach(w=>{w.addEventListener("click",()=>{z=w.dataset.logFilter??"all",we()})}),e.querySelector("[data-close-batch]")?.addEventListener("click",()=>{ve=null,we()}),e.querySelector("[data-go-settings]")?.addEventListener("click",()=>{window.location.hash="#settings"}),e.querySelectorAll("[data-oss-mode]").forEach(w=>{w.addEventListener("click",()=>{if(!F)return;const E=w.dataset.ossMode;if(!E)return;V=E;const R=Ko.find(T=>T.id===E);O=`已切换至「${R?.title??E}」模式（明日预测启动 ${R?.predictedStart??""}）。`,we()})}),e.querySelectorAll("[data-toggle-schedule]").forEach(w=>{w.addEventListener("click",()=>{if(!F)return;const E=w.dataset.toggleSchedule,R=Re.find(T=>T.id===E);R&&(R.enabled=!R.enabled,O=`排程「${R.name}」已${R.enabled?"恢复启用":"临时暂停"}。`,we())})}),e.querySelectorAll("[data-rule-cat]").forEach(w=>{w.addEventListener("click",()=>{se=w.dataset.ruleCat??"all",we()})}),e.querySelectorAll("[data-expand-rule]").forEach(w=>{w.addEventListener("click",()=>{const E=w.dataset.expandRule??null;q=q===E?null:E,we()})}),e.querySelectorAll("[data-toggle-cbm]").forEach(w=>{w.addEventListener("click",()=>{if(!Ge)return;const E=$e.find(R=>R.id===w.dataset.toggleCbm);E&&(E.enabled=!E.enabled,O=`工时维保规则「${E.name}」已${E.enabled?"启用":"停用"}。`,we())})}),e.querySelectorAll("[data-toggle-strategy-rule]").forEach(w=>{w.addEventListener("click",async()=>{const E=m,R=_,T=w.dataset.toggleStrategyRule,me=x.rules.find(Ee=>Ee.id===T&&Ee.projectId===E);if(!(!Ge||!me||Y||Q!==E||o.level==="all-projects")){P="";try{if(await t.toggleRuntimeRule(me.id,w.dataset.ruleNext==="true",me.version),K||R!==_)return;const Ee=await t.getRuntimeSettings(E);if(K||R!==_)return;if(Ee.projectId!==E||Ee.rules.some(ze=>ze.projectId!==E))throw new Error("返回的规则范围与当前项目不一致。");x=Ee,O="条件联动规则已更新。"}catch(Ee){if(K||R!==_)return;P=Ee instanceof Error?Ee.message:String(Ee)}we()}})}),e.querySelectorAll("[data-toggle-create]").forEach(w=>{w.addEventListener("click",()=>{!ae&&!ue||(ue=!ue,we())})}),e.querySelector("[data-create-floor]")?.addEventListener("change",w=>{const E=w.currentTarget.value;if(c.includes(E)){v=E;const R=M();Z=[Yo(R[0])],P="",we()}});const Je=e.querySelector('[data-role="new-scene-form"]');Je?.querySelector('input[name="name"]')?.addEventListener("input",w=>{je=w.currentTarget.value}),Je?.querySelector('input[name="description"]')?.addEventListener("input",w=>{Ne=w.currentTarget.value}),e.querySelector("[data-add-draft-action]")?.addEventListener("click",()=>{if(!ae||Y)return;const w=M();Z.push(Yo(w[0])),we()}),e.querySelectorAll("[data-del-draft-action]").forEach(w=>{w.addEventListener("click",()=>{if(!ae)return;const E=Number(w.dataset.delDraftAction);Z.length>1&&(Z.splice(E,1),we())})}),e.querySelectorAll("[data-draft-dev]").forEach(w=>{w.addEventListener("change",()=>{if(!ae)return;const E=Z[Number(w.dataset.draftDev)];if(!E)return;E.deviceId=w.value;const R=M().find(T=>T.id===w.value);if(R&&!$l(R,E.command).ok){const T=Yo(R);E.command=T.command,E.targetValue=T.targetValue}we()})}),e.querySelectorAll("[data-draft-cmd]").forEach(w=>{w.addEventListener("change",()=>{if(!ae)return;const E=Z[Number(w.dataset.draftCmd)];E&&(E.command=w.value)})}),e.querySelectorAll("[data-draft-val]").forEach(w=>{w.addEventListener("change",()=>{if(!ae)return;const E=Z[Number(w.dataset.draftVal)];E&&(E.targetValue=w.value)})});const $t=e.querySelector("[data-scene-search]");Ua($t,w=>{const E=w.currentTarget,R=E.selectionStart??E.value.length;Le=E.value,we();const T=e.querySelector("[data-scene-search]");T&&(T.focus(),T.setSelectionRange(R,R))}),e.querySelector("[data-retry-scenes]")?.addEventListener("click",()=>void re().then(we)),e.querySelectorAll("[data-exec-scene]").forEach(w=>{w.addEventListener("click",async()=>{if(!F)return;P="";const E=y.find(T=>T.id===w.dataset.execScene),R=_;try{if(!E||Y||ye.has(E.floorId)||w.disabled)return;w.disabled=!0;const T=await t.executeScene(E.id);if(K||R!==_)return;const me=wl(T,E);me==="pending"&&(Me.set(T.batchId,{scene:E,revision:0}),Ce(T.batchId,E.floorId,R)),ve=T,E.lastExecutedAt=T.createdAt,Ve.unshift({id:`cmd-${Date.now()}`,batchId:ve.batchId,at:"刚刚",source:"快捷场景",device:E?.name??"快捷场景",action:`${ve.receipts.length} 台设备联动下发`,status:me}),we()}catch(T){if(K||R!==_)return;P=T instanceof Error?T.message:String(T),we()}})}),e.querySelector('[data-role="new-scene-form"]')?.addEventListener("submit",async w=>{if(w.preventDefault(),!ae||Y)return;const E=new FormData(w.currentTarget);je=String(E.get("name")??je),Ne=String(E.get("description")??Ne),P="";const R=v,T=R?Od(d,R):"";if(!T||!R||!c.includes(R)){P="当前无可用的已授权项目或楼层，无法创建场景。",we();return}const me=M(),Ee=[];for(let ze=0;ze<Z.length;ze++){const Ue=Z[ze];if(!Ue.deviceId){P=`第 ${ze+1} 条动作未选择有效目标设备。`,we();return}const ct=me.find(ge=>ge.id===Ue.deviceId);if(!ct||ct.floorId&&ct.floorId!==R){P=`第 ${ze+1} 条动作的目标设备不属于当前目标楼层，请重新选择。`,we();return}const ft=$l(ct,Ue.command);if(!ft.ok){P=`第 ${ze+1} 条动作指令与设备能力不匹配：${ft.error}`,we();return}const qe=Pd(Ue.command,Ue.targetValue);if(!qe.ok){P=`第 ${ze+1} 条动作参数无效：${qe.error}`,we();return}Ee.push({deviceId:Ue.deviceId,command:Ue.command,targetValue:qe.value})}try{await t.createScene({projectId:T,floorId:R,name:je,description:Ne,actions:Ee}),je="",Ne="",await re(),ue=!1,O=`快捷场景已保存（共绑定 ${Ee.length} 条联动动作）。`,we()}catch(ze){P=ze instanceof Error?ze.message:String(ze),we()}})}we();const Xe=()=>{K||(K=!0,window.removeEventListener("hashchange",Xe),_+=1,L())};return window.addEventListener("hashchange",Xe,{once:!0}),Xe}function Ud(e){return`<section class="pacom-settings-card pacom-project-directory" aria-label="可访问项目">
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
      </div>`).join("")}async function Vd(e,t,a){let o="calendar",s=ln();const l=Xn();let i=!1;const d=Ha(await t.getSpatialTree(),a.scope);function g(z){return z.level!=="all-projects"&&d.projects.some(q=>q.id===z.projectId)?z.projectId:""}function m(z=""){return{projectId:z,calendar:{projectId:z,version:1,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:""},rules:[]}}function c(z){const q=d.projects.find(ne=>ne.id===z)?.name??"当前项目",P=d.buildings.filter(ne=>ne.projectId===z)[0],G=P?d.floors.find(ne=>ne.buildingId===P.id):void 0,ye=P?`${q} / ${P.name}`:q,Me=P&&G?`${P.name} ${G.name}`:ye;return[{id:"nr-1",groupName:"暖通运维组",scope:ye,severity:"严重与重要",channels:"短信 + 站内",enabled:!0},{id:"nr-2",groupName:"强电照明组",scope:Me,severity:"仅严重告警",channels:"站内 + 邮件",enabled:!0},{id:"nr-3",groupName:"园区物业值班组",scope:`${q}（全项目）`,severity:"全部告警",channels:"站内横幅",enabled:!0}]}let v=g(s),$="",y=0,x=!1,I="",f=m(""),p=f.calendar.workdayStart,S=f.calendar.workdayEnd,L=!0,_=[];const K=[{id:"sd-1",date:"2026-11-28",label:"实验室周末科研加班",mode:"保持工作日工况"}];let Y="flat";const Q=t.mode!=="demo",oe={weatherSource:"regional_station",billingArea:"34656.3",tariffYuan:"0.86",tariffPeak:"1.18",tariffFlat:"0.78",tariffValley:"0.36",carbonFactor:"0.5271"},V={minTemp:"20",maxTemp:"27",overrideAutoRelease:"4h",readbackTimeoutSec:"10"},se={enabled:!0,delayMin:"15",defaultGroup:"暖通运维组",deduplicate:!0},ve={dailyDigest:!0,dailyDigestTime:"08:30",quietHours:!0};let Le=c(v),ue="",je="";async function Ne(z,q=!0){const O=++y;if(v=z,$="",x=!!z,I="",_=[],ue="",je="",Le=c(z),!z){f=m(""),p=f.calendar.workdayStart,S=f.calendar.workdayEnd,x=!1,ke();return}q&&ke();try{const P=await t.getRuntimeSettings(z);if(O!==y||v!==z)return;f={...P,projectId:z,calendar:{...P.calendar,projectId:z}},$=z,p=f.calendar.workdayStart,S=f.calendar.workdayEnd,x=!1,ke()}catch(P){if(O!==y||v!==z)return;const G=ha(P);$="",f=m(""),x=!1,I=G.status==="forbidden"?"当前账号无权查看该项目运行设置（403）":`运行设置加载失败：${G.detail}`,ke()}}function de(){return`
      <nav class="pacom-unified-rail" aria-label="运行设置菜单">
          ${["calendar","energy_weather","guardrails","notifications"].map(q=>{const O=xl[q];return`
                <button type="button" class="pacom-unified-item" aria-current="${o===q}" data-stab="${q}">
                  ${_e(O.icon,16)}
                  <span>${O.label}</span>
                </button>`}).join("")}
      </nav>
    `}function ke(){if(i&&l.deferWhileComposing(ke))return;const z=!!v&&!x&&!I&&$===v&&f.projectId===v,q=a.scope.canEditSettings&&z,O=a.scope.activeOverrides.find(W=>W.module==="settings"&&W.status==="active"),P=d.projects.find(W=>W.id===v)?.name??"当前项目",G=z?f.rules.filter(W=>W.category==="weather_area"):[],ye=z?f.rules.filter(W=>W.category==="metering_carbon"):[],Me=z?f.rules.filter(W=>W.category==="templates"):[],ne=xl[o];Aa(e,"settings",{scrollContext:[o,v,s],menu:de(),status:x?'<span class="pacom-badge pacom-badge--neutral">正在加载…</span>':a.scope.canEditSettings?O?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>',body:`
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head">
                <h2 class="pacom-unified-title">${ne.label}</h2>
                <p class="pacom-unified-subtitle">${ne.subtitle}</p>
              </div>
              ${l.render({placement:"content",tree:d,session:a,scope:s,maxGranularity:"project",isOpen:i})}
              ${O?`<div class="pacom-banner pacom-banner--ok">
                      <div class="pacom-banner-text">
                        <span class="pacom-banner-title">临时提权生效中（运行设置 ｜ ${O.durationHours}h）</span>
                        <span class="pacom-banner-sub">审批人：${n(O.approvedBy)} ｜ 到期自动收回：${n(O.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${n(O.reason)}</span>
                      </div>
                    </div>`:""}
              ${ue?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${n(ue)}</span></div>`:""}
              ${I?`<div class="pacom-alert-banner">${n(I)}</div>`:""}
              ${je?`<div class="pacom-alert-banner">${n(je)}</div>`:""}

              ${v?o==="calendar"?`
                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">工作时间与夜间值守基准</h2>
                      <span class="pacom-badge pacom-badge--neutral">${z?`版本 v${f.calendar.version}`:x?"加载中…":"未就绪"}</span>
                    </div>
                    <div class="pacom-settings-card">
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">工作日上班 / 下班时间</span>
                          <span class="pacom-setting-desc">驱动「场景 → 排程与节能」早间预冷及公区照明启停；晚于 21:30 将自动提示交叠冲突</span>
                        </div>
                        <div class="pacom-setting-control">
                          <input class="pacom-input" name="calWorkdayStart" style="width:116px;" type="time" data-cal-start value="${n(p)}" aria-label="工作日上班时间" ${q?"":"disabled"} />
                          <span class="pacom-row-sub">至</span>
                          <input class="pacom-input" name="calWorkdayEnd" style="width:116px;" type="time" data-cal-end value="${n(S)}" aria-label="工作日下班时间" ${q?"":"disabled"} />
                        </div>
                      </div>
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">夜间值守巡检窗口（服务端下发）</span>
                          <span class="pacom-setting-desc">当前日历接口仅保存工作日起止时间，夜间值守窗口按服务端回读展示。</span>
                        </div>
                        <div class="pacom-setting-control">
                          <input class="pacom-input" name="calNightGuardStart" style="width:116px;" type="time" data-night-start value="${n(f.calendar.nightGuardStart)}" aria-label="夜间值守开始" disabled />
                          <span class="pacom-row-sub">至次日</span>
                          <input class="pacom-input" name="calNightGuardEnd" style="width:116px;" type="time" data-night-end value="${n(f.calendar.nightGuardEnd)}" aria-label="夜间值守结束" disabled />
                        </div>
                      </div>
${Q?'<div class="pacom-row-sub">节假日与例外日期尚未接入。</div>':`                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">自动跳过中国法定节假日</span>
                          <span class="pacom-setting-desc">节假日期间自动挂起工作日早间启动排程，避免无人空转耗能</span>
                        </div>
                        <div class="pacom-setting-control">
                          <span class="pacom-row-sub">${L?"已开启":"已关闭"}</span>
                          <button type="button" class="pacom-switch" role="switch" aria-checked="${L}" data-toggle-holiday="1" aria-label="自动跳过法定节假日" ${q?"":"disabled"}>
                            <span class="pacom-switch-thumb"></span>
                          </button>
                        </div>
                      </div>
`}
                      <div class="pacom-setting-row" style="justify-content:flex-end;">
                        <button class="pacom-btn" data-preview-impact="1" ${z?"":"disabled"}>预览受影响规则</button>
                        <button class="pacom-btn pacom-btn--primary" data-save-cal="1" ${q?"":"disabled"}>保存并校验版本</button>
                      </div>
                    </div>
                  </section>

${Q?"":`                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">特殊例外日期（加班 / 接待覆盖默认日历）</h2>
                      <span class="pacom-row-sub">共 ${K.length} 条</span>
                    </div>
                    <div class="pacom-settings-card">
                      ${K.map(W=>`
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title"><span>${n(W.date)}</span><span class="pacom-badge pacom-badge--accent">${n(W.mode)}</span></span>
                              <span class="pacom-setting-desc">${n(W.label)}</span>
                            </div>
                            <button type="button" class="pacom-btn pacom-btn--ghost" data-del-sd="${n(W.id)}" ${q?"":"disabled"}>移除</button>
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

                  ${_.length>0?`
                      <section class="pacom-section">
                        <div class="pacom-section-head">
                          <h2 class="pacom-section-title">受影响的定时与夜间规则预览</h2>
                          <span class="pacom-row-sub">共 ${_.length} 条</span>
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
                                ${_.map(W=>`
                                    <tr>
                                      <td>
                                        <div style="font-weight:450;">${n(W.ruleName)}</div>
                                        ${W.conflictWarning?`<div class="pacom-row-sub" style="color:var(--pacom-status-critical);">${n(W.conflictWarning)}</div>`:""}
                                      </td>
                                      <td>${n(W.beforeWindow)}</td>
                                      <td><strong>${n(W.afterWindow)}</strong></td>
                                      <td>
                                        <span class="pacom-badge ${W.conflictWarning?"pacom-badge--critical":"pacom-badge--accent"}">
                                          ${W.conflictWarning?"交叠警告":"自动跟随"}
                                        </span>
                                      </td>
                                    </tr>`).join("")}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </section>`:""}`:Q?`<section class="pacom-section"><p class="pacom-empty-state" role="status">${o==="energy_weather"?"计费、气象基准参数尚未接入。":o==="guardrails"?"控制保护参数尚未接入。":"通知路由尚未接入。"}</p>${o==="energy_weather"?uo([...G,...ye],q):o==="guardrails"?uo(Me,q):""}</section>`:o==="energy_weather"?`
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
                            <select class="pacom-select" name="energyWeatherSource" data-energy-field="weatherSource" aria-label="室外气象数据源" ${!q||Q?"disabled":""}>
                              <option value="regional_station" ${oe.weatherSource==="regional_station"?"selected":""}>区域气象站实况</option>
                              <option value="campus_sensor" ${oe.weatherSource==="campus_sensor"?"selected":""}>园区屋顶自建气象站</option>
                            </select>
                          </div>
                        </div>
                        <div class="pacom-setting-row">
                          <div class="pacom-setting-meta">
                            <span class="pacom-setting-title">${n(P)}计费与能效面积（m²）</span>
                            <span class="pacom-setting-desc">用于计算单位面积能耗（EUI，kWh/m²）</span>
                          </div>
                          <div class="pacom-setting-control">
                            <input class="pacom-input" name="energyBillingArea" style="width:150px;" type="number" step="0.1" data-energy-field="billingArea" value="${n(oe.billingArea)}" aria-label="计费面积" ${q?"":"disabled"} />
                          </div>
                        </div>
                        ${uo(G,q)}
                      </div>
                    </section>

                    <section class="pacom-section">
                      <div class="pacom-section-head">
                        <h2 class="pacom-section-title">电价与碳排口径</h2>
                        <div class="pacom-tabs" role="group" aria-label="电价方式">
                          <button class="pacom-tab" aria-pressed="${Y==="flat"}" data-tariff-mode="flat">单一综合电价</button>
                          <button class="pacom-tab" aria-pressed="${Y==="tou"}" data-tariff-mode="tou">峰平谷分时电价</button>
                        </div>
                      </div>
                      <div class="pacom-settings-card">
                        ${Y==="flat"?`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">综合电价参考（元 / kWh）</span>
                                <span class="pacom-setting-desc">用于数据分析中的月度节能金额估算</span>
                              </div>
                              <div class="pacom-setting-control">
                                <input class="pacom-input" name="energyTariffYuan" style="width:120px;" type="number" step="0.01" data-energy-field="tariffYuan" value="${n(oe.tariffYuan)}" aria-label="综合电价" ${q?"":"disabled"} />
                              </div>
                            </div>`:`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">峰 / 平 / 谷分时电价（元 / kWh）</span>
                                <span class="pacom-setting-desc">峰段 10:00–12:00 / 14:00–19:00 ｜ 谷段 00:00–08:00，同步支撑峰谷负荷测算</span>
                              </div>
                              <div class="pacom-setting-control" style="gap:6px;">
                                <span class="pacom-row-sub">峰</span><input class="pacom-input" name="energyTariffPeak" style="width:74px;" type="number" step="0.01" data-energy-field="tariffPeak" value="${n(oe.tariffPeak)}" aria-label="峰段电价" ${q?"":"disabled"} />
                                <span class="pacom-row-sub">平</span><input class="pacom-input" name="energyTariffFlat" style="width:74px;" type="number" step="0.01" data-energy-field="tariffFlat" value="${n(oe.tariffFlat)}" aria-label="平段电价" ${q?"":"disabled"} />
                                <span class="pacom-row-sub">谷</span><input class="pacom-input" name="energyTariffValley" style="width:74px;" type="number" step="0.01" data-energy-field="tariffValley" value="${n(oe.tariffValley)}" aria-label="谷段电价" ${q?"":"disabled"} />
                              </div>
                            </div>`}
                        <div class="pacom-setting-row">
                          <div class="pacom-setting-meta">
                            <span class="pacom-setting-title">区域电网碳排放因子</span>
                            <span class="pacom-setting-desc">按所选电网最新公布系数自动换算 kgCO₂e</span>
                          </div>
                          <div class="pacom-setting-control">
                            <select class="pacom-select" name="energyCarbonFactor" data-energy-field="carbonFactor" aria-label="电网碳排放因子" ${q?"":"disabled"}>
                              <option value="0.5271" ${oe.carbonFactor==="0.5271"?"selected":""}>南方电网 0.5271 kgCO₂/kWh</option>
                              <option value="0.5703" ${oe.carbonFactor==="0.5703"?"selected":""}>全国电网均值 0.5703 kgCO₂/kWh</option>
                            </select>
                          </div>
                        </div>
                        ${uo(ye,q)}
                        <div class="pacom-setting-row" style="justify-content:flex-end; gap:10px;">
                          ${Q?'<span class="pacom-row-sub">口径参数待后端持久化接口对接，当前只读</span>':""}
                          <button class="pacom-btn pacom-btn--primary" data-save-energy="1" ${!q||Q?"disabled":""}>保存口径参数</button>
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
                              <input class="pacom-input" name="guardMinTemp" style="width:72px;" type="number" data-guard-field="minTemp" value="${n(V.minTemp)}" aria-label="最低设定温度" ${q?"":"disabled"} />
                              <span class="pacom-row-sub">至</span>
                              <input class="pacom-input" name="guardMaxTemp" style="width:72px;" type="number" data-guard-field="maxTemp" value="${n(V.maxTemp)}" aria-label="最高设定温度" ${q?"":"disabled"} />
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
                                <option value="2h" ${V.overrideAutoRelease==="2h"?"selected":""}>2 小时后自动释放</option>
                                <option value="4h" ${V.overrideAutoRelease==="4h"?"selected":""}>4 小时后自动释放（推荐）</option>
                                <option value="eod" ${V.overrideAutoRelease==="eod"?"selected":""}>当日下班自动释放</option>
                                <option value="permanent" ${V.overrideAutoRelease==="permanent"?"selected":""}>仅手动释放（永久覆盖）</option>
                              </select>
                            </div>
                          </div>
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title">控制指令回读超时阈值（秒）</span>
                              <span class="pacom-setting-desc">边缘网关在规定时间内未收到硬件状态确认即标记超时并告警</span>
                            </div>
                            <div class="pacom-setting-control">
                              <input class="pacom-input" name="guardReadbackTimeoutSec" style="width:90px;" type="number" min="3" max="60" data-guard-field="readbackTimeoutSec" value="${n(V.readbackTimeoutSec)}" aria-label="回读超时阈值" ${q?"":"disabled"} />
                              <span class="pacom-row-sub">秒</span>
                            </div>
                          </div>
                          <div class="pacom-setting-row" style="justify-content:flex-end; gap:10px;">
                            ${Q?'<span class="pacom-row-sub">保护参数待后端持久化接口对接，当前只读</span>':""}
                            <button class="pacom-btn pacom-btn--primary" data-save-guard="1" ${!q||Q?"disabled":""}>保存控制参数</button>
                          </div>
                        </div>
                      </section>

                      <section class="pacom-section">
                        <div class="pacom-section-head">
                          <h2 class="pacom-section-title">标准设备参数模板</h2>
                          <span class="pacom-row-sub">新设备入网时一键套用统一控制口径</span>
                        </div>
                        <div class="pacom-settings-card">
                          ${uo(Me,q)}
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
                              <input class="pacom-input" name="dailyDigestTime" style="width:116px;" type="time" data-digest-time value="${n(ve.dailyDigestTime)}" aria-label="每日简报发送时间" ${q?"":"disabled"} />
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${ve.dailyDigest}" data-notify-key="dailyDigest" aria-label="每日运行简报" ${q?"":"disabled"}>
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
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${ve.quietHours}" data-notify-key="quietHours" aria-label="夜间静默免打扰" ${q?"":"disabled"}>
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
                              <input class="pacom-input" name="autoWoDelayMin" style="width:72px;" type="number" data-auto-wo="delayMin" value="${n(se.delayMin)}" aria-label="自动派单延迟分钟数" ${q?"":"disabled"} />
                              <span class="pacom-row-sub">分钟</span>
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${se.enabled}" data-toggle-autowo="enabled" aria-label="开启严重告警自动转工单" ${q?"":"disabled"}>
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
                                <option value="暖通运维组" ${se.defaultGroup==="暖通运维组"?"selected":""}>暖通运维组</option>
                                <option value="强电照明组" ${se.defaultGroup==="强电照明组"?"selected":""}>强电照明组</option>
                                <option value="园区物业值班组" ${se.defaultGroup==="园区物业值班组"?"selected":""}>园区物业值班组</option>
                              </select>
                              <span class="pacom-row-sub">防重</span>
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${se.deduplicate}" data-toggle-autowo="deduplicate" aria-label="已有未结工单不重复建单" ${q?"":"disabled"}>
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
                                ${Le.map(W=>`
                                    <tr>
                                      <td><strong>${n(W.groupName)}</strong></td>
                                      <td>${n(W.scope)}</td>
                                      <td><span class="pacom-badge pacom-badge--neutral">${n(W.severity)}</span></td>
                                      <td><span class="pacom-badge pacom-badge--accent">${n(W.channels)}</span></td>
                                      <td style="text-align:right;">
                                        <button type="button" class="pacom-switch" role="switch" aria-checked="${W.enabled}" data-toggle-nr="${n(W.id)}" aria-label="切换 ${n(W.groupName)} 通知规则" ${q?"":"disabled"}>
                                          <span class="pacom-switch-thumb"></span>
                                        </button>
                                      </td>
                                    </tr>`).join("")}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </section>`:d.projects.length?Ud(d):'<p class="pacom-empty">暂无可访问的项目</p>'}
            </div>
          </div>`}),l.bind(e,{onToggle:()=>{i=!i,ke(),i&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{i=!1},onPick:W=>{s=W,i=!1;const ee=g(W);if(ee!==v||!z){Ne(ee,!0);return}ke()}}),e.querySelectorAll("[data-stab]").forEach(W=>{W.addEventListener("click",()=>{o=W.dataset.stab??"calendar",ue="",je="",ke()})}),e.querySelector("[data-toggle-holiday]")?.addEventListener("click",()=>{!q||Q||(L=!L,ue=`法定节假日自动跳过已${L?"开启":"关闭"}。`,ke())}),e.querySelector("[data-add-sd-form]")?.addEventListener("submit",W=>{if(W.preventDefault(),!q||Q)return;const ee=new FormData(W.currentTarget);K.push({id:`sd-${Date.now()}`,date:String(ee.get("date")??""),label:String(ee.get("label")??""),mode:String(ee.get("mode")??"保持工作日工况")}),ue="已添加特殊例外日期，当日自动覆盖默认节假日排程。",ke()}),e.querySelectorAll("[data-del-sd]").forEach(W=>{W.addEventListener("click",()=>{if(!q||Q)return;const ee=K.findIndex(Ve=>Ve.id===W.dataset.delSd);ee>=0&&K.splice(ee,1),ke()})}),e.querySelectorAll("[data-tariff-mode]").forEach(W=>{W.addEventListener("click",()=>{Y=W.dataset.tariffMode??"flat",ke()})}),e.querySelectorAll("[data-energy-field]").forEach(W=>{W.addEventListener("change",()=>{if(!q||Q)return;const ee=W.dataset.energyField;ee&&(oe[ee]=W.value)})}),e.querySelector("[data-save-energy]")?.addEventListener("click",()=>{!q||Q||(ue=Y==="flat"?`能耗计费与气象口径已保存（面积 ${oe.billingArea} m² ｜ 综合电价 ¥${oe.tariffYuan}/kWh ｜ 因子 ${oe.carbonFactor}）。`:`峰平谷分时电价已保存（峰 ¥${oe.tariffPeak} / 平 ¥${oe.tariffFlat} / 谷 ¥${oe.tariffValley}）。`,ke())}),e.querySelectorAll("[data-guard-field]").forEach(W=>{W.addEventListener("change",()=>{if(!q||Q)return;const ee=W.dataset.guardField;ee&&(V[ee]=W.value)})}),e.querySelector("[data-save-guard]")?.addEventListener("click",()=>{!q||Q||(ue=`控制保护参数已保存（温区 ${V.minTemp}–${V.maxTemp}°C ｜ 超时 ${V.readbackTimeoutSec}s）。`,ke())}),e.querySelectorAll("[data-auto-wo]").forEach(W=>{W.addEventListener("change",()=>{if(!q)return;const ee=W.dataset.autoWo;ee&&(se[ee]=W.value),ue="超时自动派单配置已更新。",ke()})}),e.querySelectorAll("[data-toggle-autowo]").forEach(W=>{W.addEventListener("click",()=>{if(!q)return;const ee=W.dataset.toggleAutowo;ee&&(se[ee]=!se[ee],ue="自动派单保护策略已更新。",ke())})}),e.querySelector("[data-digest-time]")?.addEventListener("change",W=>{q&&(ve.dailyDigestTime=W.currentTarget.value,ue=`每日晨间简报发送时刻已更新为 ${ve.dailyDigestTime}。`,ke())}),e.querySelectorAll("[data-notify-key]").forEach(W=>{W.addEventListener("click",()=>{if(!q)return;const ee=W.dataset.notifyKey;ee&&(ve[ee]=!ve[ee],ue="消息通知偏好已更新。",ke())})}),e.querySelectorAll("[data-toggle-nr]").forEach(W=>{W.addEventListener("click",()=>{if(!q)return;const ee=Le.find(Ve=>Ve.id===W.dataset.toggleNr);ee&&(ee.enabled=!ee.enabled,ue=`工作组「${ee.groupName}」的分流推送规则已${ee.enabled?"启用":"停用"}。`,ke())})}),e.querySelector("[data-cal-start]")?.addEventListener("change",W=>{q&&(p=W.currentTarget.value)}),e.querySelector("[data-cal-end]")?.addEventListener("change",W=>{q&&(S=W.currentTarget.value)}),e.querySelector("[data-preview-impact]")?.addEventListener("click",async()=>{if(!z||!v)return;const W=y,ee=v;je="";try{const Ve=await t.previewCalendarImpact(ee,p,S);if(W!==y||v!==ee)return;_=Ve,ke()}catch(Ve){if(W!==y||v!==ee)return;je=Ve instanceof Error?Ve.message:String(Ve),ke()}}),e.querySelector("[data-save-cal]")?.addEventListener("click",async()=>{if(!q||!v||$!==v||f.projectId!==v)return;const W=y,ee=v,Ve=f.calendar.version;je="";try{const $e=await t.saveWorkCalendar(ee,p,S,Ve);if(W!==y||v!==ee)return;f={...f,calendar:{...$e,projectId:ee}},p=$e.workdayStart,S=$e.workdayEnd,ue=`工作时间配置已保存至 v${$e.version}（工作日 ${$e.workdayStart}–${$e.workdayEnd}）`,_=[],ke()}catch($e){if(W!==y||v!==ee)return;je=$e instanceof Error?$e.message:String($e),ke()}}),e.querySelectorAll("[data-toggle-rule]").forEach(W=>{W.addEventListener("click",async()=>{if(!q||!v||$!==v||f.projectId!==v)return;const ee=W.dataset.toggleRule,Ve=f.rules.find(M=>M.id===ee);if(!Ve)return;const $e=y,Z=v;je="";try{if(await t.toggleRuntimeRule(ee,W.dataset.ruleNext==="true",Ve.version),$e!==y||v!==Z)return;const M=await t.getRuntimeSettings(Z);if($e!==y||v!==Z)return;f={...M,projectId:Z,calendar:{...M.calendar,projectId:Z}},$=Z,ue="策略状态与版本回执已更新。",ke()}catch(M){if($e!==y||v!==Z)return;je=M instanceof Error?M.message:String(M),ke()}})})}await Ne(v,!1)}const kl="pacom.web.sidebar.collapsed",Hd=`<svg class="pacom-logo-wordmark" role="img" aria-label="PACOM" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 50">
  <path fill="var(--pacom-brand)" d="M45,17C45,7.61,37.39,0,28,0H0l5,10h23c3.87,0,7,3.13,7,7s-3.13,7-7,7H0v26h10v-16h18c9.39,0,17-7.61,17-17Z"/>
  <polygon fill="var(--pacom-brand)" points="32.25 50 43.66 50 59.75 20.75 75.84 50 87.25 50 59.75 0 32.25 50"/>
  <polygon fill="var(--pacom-brand)" points="208.59 0 192.5 29.25 176.41 0 165 0 192.5 50 210 18.18 210 50 220 50 220 0 208.59 0"/>
  <path fill="var(--pacom-brand)" d="M146.75,0c-13.81,0-25,11.19-25,25s11.19,25,25,25,25-11.19,25-25S160.56,0,146.75,0ZM146.75,40c-8.28,0-15-6.72-15-15s6.72-15,15-15,15,6.72,15,15-6.72,15-15,15Z"/>
  <path fill="var(--pacom-brand)" d="M105.25,40c-8.28,0-15-6.72-15-15s6.72-15,15-15c6.06,0,11.44,2.36,14.81,6.01,1.16-3.28,2.94-6.26,5.19-8.82-5.15-4.45-12.21-7.19-20-7.19-13.81,0-25,11.19-25,25s11.19,25,25,25c7.79,0,14.85-2.74,20-7.19-2.25-2.56-4.03-5.54-5.19-8.82-3.37,3.65-8.75,6.01-14.81,6.01Z"/>
</svg>`,Os=[{id:"home",label:Ia.home,icon:"building-2"},{id:"analysis",label:Ia.analysis,icon:"chart-column"},{id:"alarms",label:Ia.alarms,icon:"triangle-alert"},{id:"scenes",label:Ia.scenes,icon:"sparkles"},{id:"settings",label:Ia.settings,icon:"settings-2"},{id:"deployment",label:Ia.deployment,icon:"network"}];function Ns(){const e=window.location.hash.replace(/^#\/?/,"").split("?")[0]??"";return Object.hasOwn(Ia,e)?e:"home"}function Ut(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}const Sn=new WeakMap;function Yd(e){Sn.get(e)?.()}async function Xd(e,t,a,o,s,l){Sn.get(e)?.(),e.classList.remove("bare-login");const{adapter:i,clear:d}=Yr(t);let g=a;const m=new Map;let c=Ns(),v=na.persistent.getItem(kl)==="1";const $=/Mac|iPhone|iPad/.test(navigator.platform)?"⌘K":"Ctrl K",y=window.matchMedia("(max-width: 850px)");let x=!1,I=!1,f=!1,p="",S=!1,L=!1,_=!1;Sn.set(e,()=>{_=!0,d(),Sn.delete(e)});function K(E){return g.orgId||g.orgName?[{id:g.orgId??"org-current",name:g.orgName??"当前机构",projectCount:E}]:g.scope.deploymentAccess==="project-directory"||E===0&&g.scope.allowedProjectIds.length===0?[]:[{id:"org-current",name:"当前机构",projectCount:E}]}const Y=()=>g.scope.deploymentAccess==="project-directory";let Q=!Y()&&i.listOrganizations?await i.listOrganizations().catch(()=>K(g.scope.allowedProjectIds.length)):K(g.scope.allowedProjectIds.length);if(_)return;let oe=i.getActiveOrganizationId?.()||Q[0]?.id||"",V="",se=!1,ve=null,Le=0,ue={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]};function je(E){return g.scope.visibleModules.includes(E)}function Ne(){if(je(c))return;const E=Os.find(R=>je(R.id));if(!E&&!je("account"))throw new Error("当前账号没有可访问的工作区。");c=E?.id??"account",history.replaceState(null,"","#"+c)}Ne();function de(){return Q.find(E=>E.id===oe)??Q[0]??{id:g.orgId??"",name:g.orgName??"暂无机构信息",projectCount:0}}function ke(E){if(i.mode==="demo"&&E.id==="org-gzlab")return'<span class="pacom-org-mark" aria-hidden="true"><img src="./media/gzlab-mark.svg" alt="" /></span>';const R=E.name.slice(0,1)||"机";return`<span class="pacom-pop-avatar" style="width:24px; height:24px; font-size:12px; border-radius:6px;" aria-hidden="true">${Ut(R)}</span>`}async function z(E,R=q){if(!Y()&&i.listOrganizations){const T=await i.listOrganizations().catch(()=>K(E??g.scope.allowedProjectIds.length));if(R!==q||L||_)return;Q=T,oe=i.getActiveOrganizationId?.()||Q[0]?.id||""}else Q=K(E??g.scope.allowedProjectIds.length),oe=Q[0]?.id??""}let q=0,O="loading",P=[],G=[],ye=new Map;async function Me(){if(L||_)return;const E=++q;O="loading";let R=!1;const T=me=>me.catch(()=>(R=!0,[]));P=[],G=[],ye=new Map,ue={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]};try{const me=Ha(await i.getSpatialTree(),g.scope);if(E!==q)return;const Ee=new Map(me.projects.map(vt=>[vt.id,vt.name])),ze=new Map(me.buildings.map(vt=>[vt.id,[Ee.get(vt.projectId),vt.name].join(" / ")]));if(Y()){const vt=(wt,Jt,Nt,Kt,_t)=>({id:wt,title:Jt,category:Nt,hash:"#deployment?sec="+Kt+"&scope="+encodeURIComponent(_t)});G=[...me.projects.map(wt=>vt(wt.id,wt.name,"项目","projects","project:"+wt.id)),...me.buildings.map(wt=>vt(wt.id,ze.get(wt.id),"楼宇","buildings","building:"+wt.projectId+":"+wt.id)),...me.floors.map(wt=>{const Jt=me.buildings.find(Nt=>Nt.id===wt.buildingId);return vt(wt.id,ze.get(Jt.id)+" / "+wt.name,"楼层","floors","floor:"+Jt.projectId+":"+Jt.id+":"+wt.id)})];return}G=[...me.projects.map(vt=>({id:vt.id,title:vt.name,category:"项目",hash:"#home?project="+encodeURIComponent(vt.id)})),...me.buildings.map(vt=>({id:vt.id,title:ze.get(vt.id),category:"楼宇",hash:"#home?building="+encodeURIComponent(vt.id)})),...me.floors.map(vt=>({id:vt.id,title:[ze.get(vt.buildingId),vt.name].join(" / "),category:"楼层",hash:"#home?floor="+encodeURIComponent(vt.id)}))],ee(),await z(me.projects.length,E);const Ue=[],ct=[],ft=[],qe=[],ge=new Map,Oe=[];for(let vt=0;vt<me.floors.length;vt+=6){if(E!==q)return;await Promise.all(me.floors.slice(vt,vt+6).map(async wt=>{const[Jt,Nt,Kt,_t]=await Promise.all([T(i.getFloorDevices(wt.id)),je("alarms")?T(i.listAlarms(wt.id)):[],je("alarms")?T(i.listWorkOrders(wt.id)):[],je("scenes")?T(i.listScenes(wt.id)):[]]),zt=me.buildings.find(Pt=>Pt.id===wt.buildingId),ca=[me.projects.find(Pt=>Pt.id===zt?.projectId)?.name,zt?.name,wt.name].filter(Boolean).join(" / ");if(je("deployment")){const Pt="#deployment?sec=floors&floor="+encodeURIComponent(wt.id);wt.plan&&Oe.push({id:wt.id,title:ca+" · 楼层图",category:"图纸",hash:Pt});for(const Vt of i.listFloorDocs?await T(i.listFloorDocs(wt.id)):[])Oe.push({id:Vt.id,title:ca+" · "+Vt.name,category:Vt.category,hash:Pt+"&tab=docs"})}for(const Pt of Jt)Pt.floorId===wt.id&&(!g.scope.allowedZoneIds?.length||g.scope.allowedZoneIds.includes(Pt.logicalZoneId??""))&&(Ue.push(Pt),ge.set(Pt.id,ca));const Ea=si(wt.id,g.scope,Jt,Nt,Kt);ct.push(...Ea.alarms),ft.push(...Ea.orders);const _a=new Set(Ue.map(Pt=>Pt.id));qe.push(..._t.filter(Pt=>Pt.floorId===wt.id&&(!g.scope.allowedZoneIds?.length||Pt.actions.every(Vt=>_a.has(Vt.deviceId)))))}))}if(E!==q)return;P=Oe.sort((vt,wt)=>vt.title.localeCompare(wt.title,"zh-CN",{numeric:!0})),ye=ge,ue={devices:Ue,zones:me.zones,alarms:ct,workOrders:ft,scenes:qe},Le=ct.filter(vt=>vt.status==="active").length,N()}catch{R=!0}finally{E===q&&(O=R?"partial":"ready",ee())}}function ne(){const E=Os.filter(T=>je(T.id));let R=!1;return E.map(T=>`
        ${(T.id==="settings"||T.id==="deployment")&&!R?(R=!0,'<div class="pacom-nav-group-title">配置</div>'):""}
        <a class="pacom-nav-item" href="#${T.id}" data-route="${T.id}" aria-current="${c===T.id?"page":"false"}" aria-label="${T.label}" title="${T.label}">
          ${_e(T.icon,16,"pacom-nav-icon")}
          <span class="pacom-nav-label">${T.label}</span>
          ${T.id==="alarms"&&Le>0?`<span class="pacom-nav-count" title="待处理告警 ${Le} 条">${Le}</span>`:""}
        </a>`).join("")}function W(){const E=V.trim().toLowerCase(),R=Os.filter(ge=>je(ge.id)),T=E?R.filter(ge=>ge.label.toLowerCase().includes(E)).slice(0,4):R,me=E?ue.devices.filter(ge=>`${ge.name} ${ge.id} ${ge.category} ${ye.get(ge.id)??""}`.toLowerCase().includes(E)).slice(0,5):ue.devices.slice(0,3),Ee=E?ue.zones.filter(ge=>ge.name.toLowerCase().includes(E)).slice(0,3):[],ze=je("alarms")?E?ue.alarms.filter(ge=>`${ge.title} ${ge.message} ${ge.id}`.toLowerCase().includes(E)).slice(0,4):ue.alarms.filter(ge=>ge.status==="active").slice(0,2):[],Ue=je("alarms")?E?ue.workOrders.filter(ge=>`${ge.title} ${ge.id}`.toLowerCase().includes(E)).slice(0,3):[]:[],ct=je("scenes")?E?ue.scenes.filter(ge=>`${ge.name} ${ge.description}`.toLowerCase().includes(E)).slice(0,3):[]:[],ft=je("deployment")?E?P.filter(ge=>`${ge.title} ${ge.category}`.toLowerCase().includes(E)).slice(0,4):P.slice(0,2):[],qe=[];if(E){const ge=E.split(/\s+/),Oe=G.filter(vt=>ge.every(wt=>vt.title.toLowerCase().includes(wt))).slice(0,6);Oe.length&&qe.push('<div class="pacom-search-group">项目、楼宇与楼层</div>'+Oe.map(vt=>`<button type="button" class="pacom-search-hit" data-search-hash="${Ut(vt.hash)}"><span>${Ut(vt.title)}</span><span class="pacom-badge pacom-badge--neutral">${vt.category}</span></button>`).join(""))}return me.length&&qe.push(`<div class="pacom-search-group">${E?"设备（首页）":"常用设备直达"}</div>`+me.map(ge=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?floor=${encodeURIComponent(ge.floorId)}&amp;device=${encodeURIComponent(ge.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Ut(ge.name)}<small class="pacom-row-sub" style="display:block">${Ut(ye.get(ge.id)??"")}</small></span><span class="pacom-badge ${ge.connectivity==="online"?"pacom-badge--online":"pacom-badge--critical"}">${ge.connectivity==="online"?"在线":"离线"}</span></button>`).join("")),Ee.length&&qe.push('<div class="pacom-search-group">功能区</div>'+Ee.map(ge=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?floor=${encodeURIComponent(ge.floorId)}&amp;zone=${encodeURIComponent(ge.id)}"><span>${Ut(ge.name)}</span><span class="pacom-badge pacom-badge--neutral">区域</span></button>`).join("")),ze.length&&qe.push(`<div class="pacom-search-group">${E?"告警":"待处理告警"}</div>`+ze.map(ge=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?alarm=${encodeURIComponent(ge.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Ut(ge.title)}</span><span class="pacom-badge pacom-badge--warning">${ge.status==="active"?"待处理":"已确认"}</span></button>`).join("")),Ue.length&&qe.push('<div class="pacom-search-group">运维工单</div>'+Ue.map(ge=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?wo=${encodeURIComponent(ge.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Ut(ge.title)}</span><span class="pacom-badge pacom-badge--accent">工单</span></button>`).join("")),ct.length&&qe.push('<div class="pacom-search-group">场景</div>'+ct.map(ge=>`<button type="button" class="pacom-search-hit" data-search-hash="#scenes"><span>${Ut(ge.name)}</span><span class="pacom-badge pacom-badge--neutral">场景</span></button>`).join("")),ft.length&&qe.push('<div class="pacom-search-group">图纸与工程文档</div>'+ft.map(ge=>`<button type="button" class="pacom-search-hit" data-search-hash="${ge.hash}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Ut(ge.title)}</span><span class="pacom-badge pacom-badge--neutral">${Ut(ge.category)}</span></button>`).join("")),T.length&&qe.push('<div class="pacom-search-group">工作区</div>'+T.map(ge=>`<button type="button" class="pacom-search-hit" data-search-hash="#${ge.id}"><span style="display:inline-flex; align-items:center; gap:8px;">${_e(ge.icon,14)}${Ut(ge.label)}</span><span class="pacom-badge pacom-badge--neutral">前往</span></button>`).join("")),O!=="ready"&&qe.push(`<div class="pacom-nav-empty" role="status">${O==="loading"?"正在读取可访问的对象…":"部分搜索数据未能读取，仅显示已取得的结果。"}</div>`),qe.length?qe.join(""):`<div class="pacom-nav-empty">未找到与「${Ut(V)}」匹配的设备、区域、告警、工单或图纸</div>`}function ee(){const E=e.querySelector('[data-role="cmd-body"]');if(!se||!E)return;const R=document.activeElement,T=R&&E.contains(R)?R.dataset.searchHash:void 0;E.innerHTML=W(),Ve(E),T&&(E.querySelector(`[data-search-hash="${CSS.escape(T)}"]`)??e.querySelector("[data-role=cmd-input]"))?.focus({preventScroll:!0})}function Ve(E){E.querySelectorAll("[data-search-hash]").forEach(R=>{R.addEventListener("click",()=>{const T=R.dataset.searchHash||"#home";se=!1,V="",M(),x=!1,window.location.hash===T?(c=Ns(),ae(!0)):window.location.hash=T})})}function $e(){se=!1,M();const E=y.matches&&!x?"mobile-menu-btn":"open-cmd";(ve?.isConnected?ve:e.querySelector(`[data-role="${E}"]`))?.focus(),ve=null}function Z(){const E=document.activeElement;ve=E instanceof HTMLElement&&E!==document.body?E:null,I=!1,D(),se=!0,M()}function M(){if(e.querySelector('[data-role="cmd-scrim"]')?.remove(),!se)return;const E=document.createElement("div");E.className="pacom-cmd-scrim",E.dataset.role="cmd-scrim",E.innerHTML=`
      <div class="pacom-cmd-modal" role="dialog" aria-modal="true" aria-label="全局快速搜索">
        <div class="pacom-cmd-head">
          ${_e("search",16)}
          <input class="pacom-cmd-input" name="cmdSearch" data-role="cmd-input" type="search" placeholder="搜索设备、空间、告警、工单、图纸或工作区…" value="${Ut(V)}" autocomplete="off" />
          <kbd class="pacom-kbd">Esc</kbd>
        </div>
        <div class="pacom-cmd-body" data-role="cmd-body">
          ${W()}
        </div>
      </div>
    `,e.appendChild(E),E.addEventListener("click",me=>{me.target===E&&$e()});const R=E.querySelector('[data-role="cmd-input"]'),T=E.querySelector('[data-role="cmd-body"]');T&&Ve(T),E.addEventListener("keydown",me=>{if(me.isComposing||me.keyCode===229)return;const Ee=Array.from(E.querySelectorAll("[data-search-hash]")),ze=Ee.indexOf(document.activeElement);if(Ee.length&&(me.key==="ArrowDown"||me.key==="ArrowUp"))me.preventDefault(),Ee[me.key==="ArrowDown"?(ze+1)%Ee.length:ze<=0?Ee.length-1:ze-1]?.focus();else if(me.key==="Tab"){const Ue=Ee.at(-1)??R;me.shiftKey&&document.activeElement===R?(me.preventDefault(),Ue?.focus()):!me.shiftKey&&document.activeElement===Ue&&(me.preventDefault(),R?.focus())}}),R?.focus(),R?.addEventListener("input",me=>{V=me.currentTarget.value,ee()})}function fe(){return!Y()&&g.role==="org_admin"&&!!i.createOrganization}function Re(){if(!I)return"";const E=g.displayName.slice(0,1)||"U",R=fe();return`
      <div class="pacom-org-popover ${v?"is-collapsed-anchor":""}" role="menu" aria-label="机构与账户" data-role="org-popover">
        <div class="pacom-pop-section-label">切换机构</div>
        ${p?`<div class="pacom-alert-banner" role="alert" data-role="org-action-error" style="margin:6px 8px; padding:6px 8px; font-size:12px;">${Ut(p)}</div>`:""}
        ${Q.length===0?'<div class="pacom-row-sub" style="padding:8px 10px;">当前会话未返回机构信息</div>':Q.map(T=>{const me=T.id===oe;return`
                  <button type="button" class="pacom-pop-item pacom-pop-item--tall" role="menuitemradio" aria-checked="${me}" data-pop-org="${Ut(T.id)}" ${S?"disabled":""}>
                    ${ke(T)}
                    <span class="pacom-pop-text">
                      <b>${Ut(T.name)}</b>
                      <small>${T.projectCount>0?`${T.projectCount} 个项目`:"暂无项目"}</small>
                    </span>
                    ${me?_e("check",16,"pacom-pop-check"):""}
                  </button>`}).join("")}
        ${R?f?`
                <form data-create-org-form="1" style="padding:6px 8px; display:flex; gap:6px; align-items:center;">
                  <input class="pacom-input" name="orgName" placeholder="输入机构名称" style="height:30px; font-size:13px; flex:1; min-width:0;" required />
                  <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${S?"disabled":""}>创建</button>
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
          <span class="pacom-pop-avatar" aria-hidden="true">${Ut(E)}</span>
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
    `}let re=null,Ce=0,we=null;function Xe(){const E=e.querySelector(".pacom-skip-to-content");E&&(E.hidden=!we);const R=y.matches&&we?e.querySelector(".pacom-mobile-bar"):we;l?.(R)}function We(E){E.target instanceof HTMLElement&&(we=E.target,Xe())}function Pe(){Ce++,we=null,Xe(),re?.(),re=null}async function Be(E){Pe(),c!=="deployment"&&m.clear();const R=Ce,T=new Proxy(i,{get(Ee,ze){const Ue=Reflect.get(Ee,ze);if(typeof Ue!="function")return Ue;const ct=()=>{if(R!==Ce)throw new DOMException("工作区已关闭","AbortError")};return(...ft)=>{ct();const qe=Ue.apply(Ee,ft);return qe instanceof Promise?qe.then(ge=>(ct(),ge)):qe}}}),me=Ee=>{R===Ce?re=Ee??null:Ee?.()};Ne(),document.title=`${Ia[c]} ｜ PACOM Station`;try{switch(c){case"home":me(await Fd(E,T,g));return;case"analysis":await wc(E,T,g);return;case"alarms":await cc(E,T,g);return;case"scenes":me(await Nd(E,T,g));return;case"settings":await Vd(E,T,g);return;case"deployment":me(await Ld(E,T,g,de().name,Ee=>{R!==Ce||_||L||(g=Ee,s?.(Ee),N(),Me())},m));return;case"account":await nc(E,T,g,Ee=>{R===Ce&&(g=Ee,s?.(Ee),N(),D())},B);return}}catch(Ee){if(R===Ce)throw Ee}}async function B(){I=!1,x=!1,se=!1,Di(),w();try{await i.logout()}finally{window.location.hash="#login",o()}}function N(){const E=e.querySelector('[data-role="nav-list"]');if(!E)return;const R=document.activeElement,T=R instanceof HTMLElement&&E.contains(R)?R.dataset.route:void 0;E.innerHTML=ne(),T&&E.querySelector(`[data-route="${CSS.escape(T)}"]`)?.focus({preventScroll:!0})}function D(){e.querySelector('[data-role="org-popover"]')?.remove();const E=e.querySelector('[data-role="org-menu-btn"]');if(E&&E.setAttribute("aria-expanded",String(I)),!I)return;const R=document.createElement("div");R.innerHTML=Re().trim();const T=R.firstElementChild;T&&(e.appendChild(T),F())}async function Ie(E){if(!i.switchOrganization||S)return;S=!0,p="";const R=ln();let T=!1;L=!0,m.clear(),s?.(null),q++,Pe(),d(),I=!1,se=!1,Le=0,P=[],G=[],ye.clear(),ue={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]},Di();const me=(ze,Ue=!1)=>{_||(e.innerHTML=`<main class="pacom-shell" aria-label="切换机构"><p role="status">${Ut(ze)}</p>${Ue?'<button class="pacom-btn" data-retry-session>重新读取机构权限</button><button class="pacom-btn" data-exit-session>退出登录</button>':""}</main>`,e.querySelector("[data-retry-session]")?.addEventListener("click",()=>void Ee()),e.querySelector("[data-exit-session]")?.addEventListener("click",()=>void B()))},Ee=async()=>{me("正在确认机构和访问范围…");try{const ze=await i.getSession();if(_)return;if(!ze){w(),window.location.hash="#login",o();return}if(T&&(ze.orgId??(i.mode==="demo"?i.getActiveOrganizationId?.():""))!==E)throw new Error("会话尚未确认目标机构，请重新读取。");const[Ue,ct]=await Promise.all([i.getSpatialTree(),i.listOrganizations?.()]);if(_)return;g=ze,s?.(ze),Q=ct??K(Ue.projects.length),oe=ze.orgId??i.getActiveOrganizationId?.()??"",on({level:"all-projects"}),L=!1,S=!1,x=!1,f=!1,c="home",history.replaceState(null,"","#home"),await ae(!0),Me()}catch(ze){me(ze instanceof Error?ze.message:"机构权限加载失败。",!0)}};me("正在切换机构…");try{await i.switchOrganization(E),T=!0,_||await Ee()}catch(ze){if(_)return;typeof ze=="object"&&ze!==null&&"status"in ze&&ze.status===403?(L=!1,S=!1,I=!0,p=ze instanceof Error?ze.message:"无权切换机构",s?.(g),on(R),await ae(!0),Me()):me(ze instanceof Error?ze.message:"未能确认机构切换结果。",!0)}}function F(){e.querySelectorAll("[data-pop-org]").forEach(E=>{E.addEventListener("click",()=>{const R=E.dataset.popOrg;if(R){if(R===oe){I=!1,p="",D();return}Ie(R)}})}),e.querySelector('[data-pop-act="toggle-new-org"]')?.addEventListener("click",E=>{E.stopPropagation(),p="",f=!f,D(),f&&e.querySelector('[data-create-org-form] input[name="orgName"]')?.focus()}),e.querySelector("[data-create-org-form]")?.addEventListener("submit",async E=>{if(E.preventDefault(),!fe()||!i.createOrganization||S)return;const R=new FormData(E.currentTarget),T=String(R.get("orgName")??"").trim();if(!T)return;S=!0,p="",D();let me;try{me=await i.createOrganization(T)}catch(Ee){S=!1,p=Ee instanceof Error&&Ee.message.trim()?Ee.message.trim():"新建机构失败，请稍后重试。",D();return}S=!1,await Ie(me.id)}),e.querySelectorAll('[data-pop-act="go-account"]').forEach(E=>{E.addEventListener("click",()=>{I=!1,f=!1,x=!1,c="account",window.location.hash==="#account"?ae(!0):window.location.hash="#account"})}),e.querySelector('[data-pop-act="logout"]')?.addEventListener("click",()=>{B()})}async function ae(E){if(L||_)return;const R=e.querySelector('[data-role="main-stage"]');if(!E&&R){const me=e.querySelector(".pacom-nav-rail");me&&(me.classList.toggle("is-collapsed",v&&!y.matches),me.classList.toggle("is-mobile-open",x),me.inert=y.matches&&!x);const Ee=e.querySelector('[data-role="mobile-scrim"]');Ee&&Ee.classList.toggle("is-open",x),e.querySelector('[data-role="mobile-menu-btn"]')?.setAttribute("aria-expanded",String(x)),D();return}e.innerHTML=`
      <div class="pacom-app-frame">
        <a class="pacom-skip-to-content" href="#${c}-content" hidden>跳至${c==="deployment"?"部署":Ia[c]}正文</a>
        <header class="pacom-mobile-bar">
          <button type="button" class="pacom-mobile-menu-btn" data-role="mobile-menu-btn" aria-controls="pacom-primary-nav" aria-expanded="${x}" aria-label="打开导航菜单">
            ${_e("menu",20)}
          </button>
          <h1 class="pacom-mobile-title">${Ia[c]}</h1>
          <span class="pacom-badge pacom-badge--neutral">${Ut(g.roleLabel)}</span>
        </header>

        <div class="pacom-mobile-scrim ${x?"is-open":""}" data-role="mobile-scrim"></div>

        <aside id="pacom-primary-nav" class="pacom-nav-rail ${v&&!y.matches?"is-collapsed":""} ${x?"is-mobile-open":""}" aria-label="主导航" ${y.matches&&!x?"inert":""}>
          <div class="pacom-nav-brand">
            <div class="pacom-nav-logo">${Hd}</div>
            <button type="button" class="pacom-collapse-btn" data-role="toggle-sidebar" title="${v?"展开侧栏":"收起侧栏"}" aria-label="${v?"展开侧栏":"收起侧栏"}">
              ${_e("panel-left",16)}
            </button>
          </div>

          <button type="button" class="pacom-search-trigger" data-role="open-cmd" title="全局快速搜索（${$}）" aria-keyshortcuts="Meta+K Control+K" aria-label="打开全局快速搜索">
            ${_e("search",16,"pacom-nav-icon")}
            <span class="pacom-search-trigger-label">搜索</span>
            <kbd class="pacom-kbd">${$}</kbd>
          </button>

          <nav class="pacom-nav-list" data-role="nav-list">
            ${ne()}
          </nav>

          <div class="pacom-nav-footer">
            <button type="button" class="pacom-org-btn ${c==="account"?"is-active":""}" data-role="org-menu-btn" aria-haspopup="menu" aria-expanded="${I}" aria-label="${Ut(de().name)}，机构与账户" title="${Ut(de().name)} ｜ ${Ut(g.displayName)}">
              ${ke(de())}
              <span class="pacom-org-name">${Ut(de().name)}</span>
              ${_e("chevrons-up-down",14,"pacom-org-arrows")}
            </button>
          </div>
        </aside>

        <div class="pacom-main-stage" data-role="main-stage"></div>
      </div>
    `,e.querySelector('[data-role="toggle-sidebar"]')?.addEventListener("click",()=>{v=!v,I=!1,na.persistent.setItem(kl,v?"1":"0");const me=e.querySelector(".pacom-nav-rail"),Ee=e.querySelector('[data-role="toggle-sidebar"]');me&&me.classList.toggle("is-collapsed",v),Ee&&(Ee.title=v?"展开侧栏":"收起侧栏",Ee.setAttribute("aria-label",Ee.title),Ee.innerHTML=_e("panel-left",16)),D()}),e.querySelector('[data-role="open-cmd"]')?.addEventListener("click",Z),e.querySelector('[data-role="mobile-menu-btn"]')?.addEventListener("click",()=>{x=!x,ae(!1)}),e.querySelector('[data-role="mobile-scrim"]')?.addEventListener("click",()=>{x=!1,I=!1,ae(!1)}),e.querySelector('[data-role="org-menu-btn"]')?.addEventListener("click",me=>{me.stopPropagation(),I=!I,I||(p=""),D()}),e.querySelector('[data-role="nav-list"]')?.addEventListener("click",me=>{if(me.button!==0||me.ctrlKey||me.metaKey||me.shiftKey||me.altKey)return;const Ee=me.target instanceof Element?me.target.closest("a[data-route]"):null;Ee?.dataset.route===c&&(x&&Ee.hash!==window.location.hash||(me.preventDefault(),x&&(x=!1,ae(!1),e.querySelector('[data-role="mobile-menu-btn"]')?.focus())))}),e.querySelector(".pacom-skip-to-content")?.addEventListener("click",me=>{me.preventDefault(),x&&(x=!1,ae(!1));const Ee=e.querySelector(".pacom-workspace-content");Ee&&(Ee.scrollTop=0,Ee.focus())}),D(),M();const T=e.querySelector('[data-role="main-stage"]');T&&await Be(T)}const Ge=E=>{const R=E.target;I&&!R?.closest('[data-role="org-popover"]')&&!R?.closest('[data-role="org-menu-btn"]')&&(I=!1,p="",D())},ot=E=>{if(E.isComposing||E.keyCode===229||L||_)return;const R=(E.metaKey||E.ctrlKey)&&E.key.toLowerCase()==="k";if(document.querySelector("dialog:modal")){R&&E.preventDefault();return}if(R){E.preventDefault(),se?$e():Z();return}E.key==="Escape"&&(se?(E.preventDefault(),E.stopImmediatePropagation(),$e()):I?(E.preventDefault(),E.stopImmediatePropagation(),I=!1,p="",D(),e.querySelector('[data-role="org-menu-btn"]')?.focus()):x&&(E.preventDefault(),E.stopImmediatePropagation(),x=!1,ae(!1),e.querySelector('[data-role="mobile-menu-btn"]')?.focus()))},Je=()=>{if(L||_)return;d(),c=Ns(),I=!1,x=!1,se=!1,ae(!0),Me()},$t=()=>{x=!1,Xe(),ae(!1)};function w(){_=!0,m.clear(),q++,Pe(),d(),e.removeEventListener("pacom-workspace-header",We),document.removeEventListener("click",Ge),document.removeEventListener("keydown",ot,!0),y.removeEventListener("change",$t),window.removeEventListener("hashchange",Je),Sn.get(e)===w&&Sn.delete(e)}Sn.set(e,w),e.addEventListener("pacom-workspace-header",We),document.addEventListener("click",Ge),document.addEventListener("keydown",ot,!0),y.addEventListener("change",$t),window.addEventListener("hashchange",Je),await ae(!0),Me()}const Pa=["password","sms"];function Us(e){return/^[^\s@]+@[^\s@]+$/.test(Rt(e))}function Vs(e){const t=bs(e);return t==="cn"||t==="phone"}const vo=new WeakMap;function Jd(e){vo.get(e)?.()}function Qd(e,t,a,o){vo.get(e)?.(),e.classList.add("bare-login"),document.title="登录 ｜ PACOM Station";const s=t.authCapabilities,l=s.has("password-phone"),i=s.has("password-username"),d=s.has("password-email"),g=d&&!l&&!i,m=l&&!d&&!i,c=Pr(s),v=c??"登录账号",$=typeof a=="function"?void 0:a.reconnect;let y=!1,x=!1;const I=(o?.prefillAccount??"").trim();let f=g&&!Us(I)?"":I,p="",S=Vs(I)?I:"",L="",_=!1,K=(o?.notice??"").trim(),Y={},Q="",oe=!1,V="",se=0,ve=null,Le=0,ue=null,je=1,Ne="",de="",ke="",z="",q=!1,O=!1,P={},G="",ye=0,Me=null,ne=0,W=null,ee=null,Ve=null,$e=null,Z=!1;const M=pi(e);function fe(R){R.key==="Escape"&&ue&&(R.preventDefault(),ae())}function Re(){se=0,ve!==null&&(window.clearInterval(ve),ve=null)}function re(){ye=0,Me!==null&&(window.clearInterval(Me),Me=null)}function Ce(){ee?.(),ee=null,Ve?.(),Ve=null}function we(){Z=!0,$e?.(),$e=null,Ce(),M.destroy(),Re(),re(),document.removeEventListener("keydown",fe),e.classList.remove("bare-login"),vo.get(e)===we&&vo.delete(e)}document.addEventListener("keydown",fe),vo.set(e,we);function Xe(R=60){Re(),se=R,ve=window.setInterval(()=>{se-=1,se<=0&&Re();const T=e.querySelector('[data-act="send-sms"]');T&&(T.disabled=se>0,T.textContent=se>0?`${se} 秒后重发`:V?"重新获取":"获取验证码")},1e3)}function We(R=60){re(),ye=R,Me=window.setInterval(()=>{ye-=1,ye<=0&&re();const T=e.querySelector('[data-act="reset-resend"]');T&&(T.disabled=ye>0||O,T.textContent=ye>0?`${ye} 秒后重发`:"重新获取")},1e3)}function Pe(R){K=R.trim();const T=e.querySelector('[data-role="login-notice"]');if(!K){T?.remove();return}if(T){const Ee=T.querySelector("span");Ee&&(Ee.textContent=K);return}const me=e.querySelector(".au-h1");me&&me.insertAdjacentHTML("afterend",`<div class="au-notice-soft au-login-notice" data-role="login-notice" role="status">${Hn}<span>${n(K)}</span></div>`)}function Be(){const R=e.querySelector("#au-login-ferr");if(R)if(Q){R.hidden=!1;const T=R.querySelector('[data-role="ferr-text"]');T&&(T.textContent=Q)}else R.hidden=!0}function B(R){const T=e.querySelector(`.au-field[data-f="${R}"]`),me=e.querySelector(`#au-${R}`),Ee=e.querySelector(`#au-${R}-err`),ze=Y[R]??"";T?.classList.toggle("bad",!!ze),me?.setAttribute("aria-invalid",ze?"true":"false"),Ee&&(Ee.textContent=ze)}function N(R,T){const me=R.querySelector(`.au-field[data-f="${T}"]`),Ee=R.querySelector(`#au-${T}`),ze=R.querySelector(`#au-${T}-err`),Ue=P[T]??"";me?.classList.toggle("bad",!!Ue),Ee?.setAttribute("aria-invalid",Ue?"true":"false"),ze&&(ze.textContent=Ue)}function D(R){const T=R.querySelector("#au-rs-ferr");if(T)if(G){T.hidden=!1;const me=T.querySelector('[data-role="rs-ferr-text"]');me&&(me.textContent=G)}else T.hidden=!0}function Ie(){const R=e.querySelector('form[data-form="login"] fieldset'),T=e.querySelector('form[data-form="login"] button[type="submit"]');R&&(R.disabled=oe),T&&(T.disabled=oe,T.innerHTML=oe?'<span class="au-spinner" aria-hidden="true"></span><span>正在登录…</span>':"<span>登录</span>")}function F(R,T){M.close(),W=T??(document.activeElement instanceof HTMLElement?document.activeElement:null),ue=R,Je(),R==="reset"?e.querySelector(je===1?"#au-rs_id":"#au-rs_code")?.focus():e.querySelector('[data-role="modal-host"] .au-account-dlg')?.focus()}function ae(R=!0){if(!ue)return;M.close(),ue=null,ne+=1,O=!1,re(),Ce(),Je();const T=W;W=null,R&&T&&document.contains(T)&&T.focus({preventScroll:!0})}function Ge(R){const T=R?"au-account-scrim is-no-anim":"au-account-scrim";if(je===1){const Ee=Ne.trim().length>0&&!O;return`
        <div class="${T}" data-role="modal-scrim">
          <section class="au-account-dlg au-reset-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
            <div class="dh">
              <h2 id="au-dlg-title">重置密码</h2>
              <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Eo}</button>
            </div>
            <div class="db">
              <p class="au-dlead">${s.has("password-reset")?"输入注册时使用的电子邮箱或手机号码，验证后即可设置新密码。":is["password-reset"]}</p>
              <form id="au-reset-form" novalidate>
                <fieldset ${O?"disabled":""}>
                  <div class="au-field ${P.rs_id?"bad":""}" data-f="rs_id">
                    <div class="au-lab"><label for="au-rs_id">电子邮箱或手机号码</label></div>
                    <div class="au-ctl">
                      <input id="au-rs_id" name="rs_id" class="au-in" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(Ne)}" aria-invalid="${P.rs_id?"true":"false"}" />
                    </div>
                    <p class="au-err" id="au-rs_id-err" aria-live="polite">${n(P.rs_id??"")}</p>
                  </div>
                  <div class="au-ferr" id="au-rs-ferr" role="alert" ${G?"":"hidden"}>
                    ${Ja}
                    <span data-role="rs-ferr-text">${n(G)}</span>
                  </div>
                </fieldset>
              </form>
            </div>
            <div class="df">
              <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">取消</button>
              <button type="submit" form="au-reset-form" class="au-dlg-btn au-dlg-btn--primary" data-role="reset-submit" ${Ee?"":"disabled"}>
                ${O?'<span class="au-spinner" aria-hidden="true"></span><span>发送中…</span>':"<span>发送验证码</span>"}
              </button>
            </div>
          </section>
        </div>
      `}return`
      <div class="${T}" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">重置密码</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Eo}</button>
          </div>
          <div class="db">
            <div class="au-notice-soft au-reset-step-notice" role="status" aria-live="polite">
              <span class="au-notice-main">${Hn}<span>如该账户已注册，验证码已发送至 ${n(de)}</span></span>
              <button type="button" class="au-notice-action" data-act="reset-back-step1" ${O?"disabled":""}>更换账户</button>
            </div>
            <form id="au-reset-confirm-form" novalidate>
              <fieldset ${O?"disabled":""}>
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
                    <input id="au-rs_code" name="rs_code" class="au-in has-code-btn" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(ke)}" aria-invalid="${P.rs_code?"true":"false"}" />
                    <button type="button" class="au-suffix au-getcode" data-act="reset-resend" ${ye>0||O?"disabled":""}>
                      ${ye>0?`${ye} 秒后重发`:"重新获取"}
                    </button>
                  </div>
                  <p class="au-err" id="au-rs_code-err" aria-live="polite">${n(P.rs_code??"")}</p>
                </div>

                <div class="au-field ${P.rs_pwd?"bad":""}" data-f="rs_pwd">
                  <div class="au-lab">
                    <span class="au-lab-group">
                      <label for="au-rs_pwd">设置新密码</label>
                      ${Un("au-rs-pwd-info","设置新密码说明",Qs)}
                    </span>
                  </div>
                  <div class="au-ctl">
                    <input id="au-rs_pwd" name="rs_pwd" class="au-in has-suffix" type="${q?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(z)}" aria-invalid="${P.rs_pwd?"true":"false"}" />
                    <button type="button" class="au-suffix au-eye" data-act="reset-toggle-eye" aria-controls="au-rs_pwd" aria-label="${q?"隐藏密码":"显示密码"}">
                      ${q?tn:en}
                    </button>
                  </div>
                  <p class="au-err" id="au-rs_pwd-err" aria-live="polite">${n(P.rs_pwd??"")}</p>
                </div>

                <div class="au-ferr" id="au-rs-ferr" role="alert" ${G?"":"hidden"}>
                  ${Ja}
                  <span data-role="rs-ferr-text">${n(G)}</span>
                </div>
              </fieldset>
            </form>
          </div>
          <div class="df">
            <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">取消</button>
            <button type="submit" form="au-reset-confirm-form" class="au-dlg-btn au-dlg-btn--primary" data-role="reset-confirm" ${O?"disabled":""}>
              ${O?'<span class="au-spinner" aria-hidden="true"></span><span>正在重置…</span>':"<span>确认重置</span>"}
            </button>
          </div>
        </section>
      </div>
    `}function ot(R){return ue?ue==="reset"?Ge(R):ue==="contact"?Zl():"":""}function Je(){const R=e.querySelector('[data-role="modal-host"]');if(!R)return;const T=R.childElementCount>0;if(Ce(),M.close(),R.innerHTML=ot(T),!ue)return;ee=Xl(R.querySelector(".au-account-dlg")),Ve=Yl(R),R.querySelectorAll('[data-act="close-modal"]').forEach(ct=>{ct.addEventListener("click",()=>ae())}),R.querySelector('[data-role="modal-scrim"]')?.addEventListener("click",ct=>{ct.target===ct.currentTarget&&ae()});const me=R.querySelector("#au-rs_id"),Ee=R.querySelector('[data-role="reset-submit"]');me?.addEventListener("input",()=>{Ne=me.value,Ee&&(Ee.disabled=Ne.trim().length===0||O),(P.rs_id||G)&&(delete P.rs_id,G="",N(R,"rs_id"),D(R))}),R.querySelector("#au-reset-form")?.addEventListener("submit",async ct=>{if(ct.preventDefault(),O)return;P={},G="";const ft=Rt(me?.value??Ne);Ne=ft;const qe=es(ft);if(qe){P.rs_id=qe,N(R,"rs_id"),me?.focus({preventScroll:!0});return}const ge=++ne;O=!0,Je();try{const Oe=await t.sendVerificationCode({target:ft,purpose:"reset"});if(Z||ue!=="reset"||ge!==ne)return;O=!1,de=Oe.maskedTarget||Qa(ft),ke="",z="",P={},G="",je=2,We(Oe.cooldownSeconds||60),Je(),e.querySelector("#au-rs_code")?.focus({preventScroll:!0})}catch(Oe){if(Z||ue!=="reset"||ge!==ne)return;O=!1,G=Oe instanceof Error?Oe.message:"暂时无法发送验证码，请稍后再试。",Je(),e.querySelector("#au-rs_id")?.focus({preventScroll:!0})}}),R.querySelector('[data-act="reset-back-step1"]')?.addEventListener("click",()=>{O||(ne+=1,re(),je=1,ke="",z="",P={},G="",Je(),e.querySelector("#au-rs_id")?.focus({preventScroll:!0}))});const ze=R.querySelector("#au-rs_code"),Ue=R.querySelector("#au-rs_pwd");ze?.addEventListener("input",()=>{ke=ze.value.replace(/\D/g,"").slice(0,6),ze.value=ke,(P.rs_code||G)&&(delete P.rs_code,G="",N(R,"rs_code"),D(R))}),Ue?.addEventListener("input",()=>{z=Ue.value,(P.rs_pwd||G)&&(delete P.rs_pwd,G="",N(R,"rs_pwd"),D(R))}),R.querySelector('[data-act="reset-toggle-eye"]')?.addEventListener("click",ct=>{q=!q;const ft=ct.currentTarget;if(Ue){const qe=Ue.selectionStart,ge=Ue.selectionEnd;Ue.type=q?"text":"password",Ue.focus({preventScroll:!0}),qe!==null&&ge!==null&&Ue.setSelectionRange(qe,ge)}ft.setAttribute("aria-label",q?"隐藏密码":"显示密码"),ft.innerHTML=q?tn:en}),R.querySelector('[data-act="reset-resend"]')?.addEventListener("click",async()=>{if(ye>0||O)return;const ct=Rt(Ne),ft=++ne,qe=R.querySelector('[data-act="reset-resend"]');qe&&(qe.disabled=!0,qe.textContent="发送中…"),G="",D(R);try{const ge=await t.sendVerificationCode({target:ct,purpose:"reset"});if(Z||ue!=="reset"||je!==2||ft!==ne)return;de=ge.maskedTarget||Qa(ct),We(ge.cooldownSeconds||60),qe&&(qe.disabled=!0,qe.textContent=`${ye} 秒后重发`),ze?.focus({preventScroll:!0})}catch(ge){if(Z||ue!=="reset"||je!==2||ft!==ne)return;qe&&(qe.disabled=!1,qe.textContent="重新获取"),G=ge instanceof Error?ge.message:"暂时无法发送验证码，请稍后再试。",D(R)}}),R.querySelector("#au-reset-confirm-form")?.addEventListener("submit",async ct=>{if(ct.preventDefault(),O)return;P={},G="",/^\d{6}$/.test(ke.trim())||(P.rs_code="请输入 6 位验证码");const ft=ei(z);if(ft&&(P.rs_pwd=ft),N(R,"rs_code"),N(R,"rs_pwd"),D(R),Object.keys(P).length>0){const ge=Object.keys(P)[0];R.querySelector(`#au-${ge}`)?.focus({preventScroll:!0});return}const qe=Rt(Ne);O=!0,Je();try{if(await t.confirmPasswordReset({account:qe,verificationCode:ke.trim(),newPassword:z}),Z)return;ae(!1),f=g&&!Us(qe)?"":qe,p="",Vs(qe)&&(S=qe),Q="",Y={},y?w("password",!1):($t(),Be()),Pe("密码已重置，请使用新密码登录"),e.querySelector(f?"#au-pwd":"#au-id")?.focus({preventScroll:!0})}catch(ge){if(Z||ue!=="reset")return;O=!1,G=ge instanceof Error?ge.message:"验证码不正确或已过期，请检查后重试。",Je(),e.querySelector("#au-rs_code")?.focus({preventScroll:!0})}})}function $t(){M.close();const R=`
      <span data-role="login-novcode-wrap" ${V?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-login-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-login-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-login-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `,T=y?`
        <div class="au-field ${Y.sphone?"bad":""}" data-f="sphone">
          <div class="au-lab"><label for="au-sphone">手机号码</label></div>
          <div class="au-ctl">
            <input id="au-sphone" name="sphone" class="au-in has-code-btn" type="tel" inputmode="tel" autocomplete="tel" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(S)}" aria-invalid="${Y.sphone?"true":"false"}" />
            <button type="button" class="au-suffix au-getcode" data-act="send-sms" ${se>0?"disabled":""}>
              ${se>0?`${se} 秒后重发`:V?"重新获取":"获取验证码"}
            </button>
          </div>
          <p class="au-err" id="au-sphone-err" aria-live="polite">${n(Y.sphone??"")}</p>
          <p class="au-hint" id="au-sphone-hint" role="status" aria-live="polite">${!s.has("sms-login")&&!$?is["sms-login"]:V?`验证码已发送至 ${n(V)}`:""}</p>
        </div>
      `:`
        <div class="au-field ${Y.id?"bad":""}" data-f="id">
          <div class="au-lab"><label for="au-id">${v}</label></div>
          <div class="au-ctl">
            <input id="au-id" name="id" class="au-in" type="${g?"email":m?"tel":"text"}" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(f)}" aria-invalid="${Y.id?"true":"false"}" />
          </div>
          ${c?"":`<p class="au-hint" role="status">${zr}</p>`}
          <p class="au-err" id="au-id-err" aria-live="polite">${n(Y.id??"")}</p>
        </div>
      `,me=y?`
        <div class="au-field ${Y.scode?"bad":""}" data-f="scode">
          <div class="au-lab">
            <label for="au-scode">短信验证码</label>
            ${R}
          </div>
          <div class="au-ctl">
            <input id="au-scode" name="scode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(L)}" aria-invalid="${Y.scode?"true":"false"}" />
          </div>
          <p class="au-err" id="au-scode-err" aria-live="polite">${n(Y.scode??"")}</p>
        </div>
      `:`
        <div class="au-field ${Y.pwd?"bad":""}" data-f="pwd">
          <div class="au-lab">
            <label for="au-pwd">密码</label>
            <button type="button" class="au-textbtn au-login-forgot" data-act="open-reset"><span>忘记密码？</span></button>
          </div>
          <div class="au-ctl">
            <input id="au-pwd" name="pwd" class="au-in has-suffix" type="${x?"text":"password"}" autocomplete="current-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(p)}" aria-invalid="${Y.pwd?"true":"false"}" />
            <button type="button" class="au-suffix au-eye" data-act="toggle-eye" aria-controls="au-pwd" aria-label="${x?"隐藏密码":"显示密码"}">
              ${x?tn:en}
            </button>
          </div>
          <p class="au-err" id="au-pwd-err" aria-live="polite">${n(Y.pwd??"")}</p>
        </div>
      `,Ee=e.querySelector('[data-role="fields-host"]');if(Ee){if(Ee.setAttribute("aria-labelledby",y?"au-tab-sms":"au-tab-password"),Ee.innerHTML=`${T}${me}`,$){Ee.querySelectorAll("input").forEach(ze=>{ze.readOnly=!0}),Ee.querySelectorAll("button").forEach(ze=>{ze.disabled=!0});return}E(Ee)}}function w(R,T=!1){const me=R==="sms";y===me||oe||(me&&!S.trim()&&Vs(f)?S=f.trim():!me&&l&&!f.trim()&&S.trim()&&(f=S.trim()),y=me,Y={},Q="",e.querySelectorAll('[data-act="switch-mode"]').forEach(Ee=>{const ze=Ee.dataset.mode===R;Ee.setAttribute("aria-selected",String(ze)),Ee.tabIndex=ze?0:-1,ze&&T&&Ee.focus({preventScroll:!0})}),Yn(e),$t(),Be(),T||(y?V?e.querySelector("#au-scode")?.focus({preventScroll:!0}):S.trim()?e.querySelector('[data-act="send-sms"]')?.focus({preventScroll:!0}):e.querySelector("#au-sphone")?.focus({preventScroll:!0}):e.querySelector(f.trim()?"#au-pwd":"#au-id")?.focus({preventScroll:!0})))}function E(R){const T=R.querySelector("#au-id"),me=R.querySelector("#au-pwd"),Ee=R.querySelector("#au-sphone"),ze=R.querySelector("#au-scode");T?.addEventListener("input",()=>{f=T.value,(Y.id||Q)&&(delete Y.id,Q="",B("id"),Be())}),me?.addEventListener("input",()=>{p=me.value,(Y.pwd||Q)&&(delete Y.pwd,Q="",B("pwd"),Be())}),Ee?.addEventListener("input",()=>{if(S=Ee.value,Le+=1,V||se>0){V="",Re();const Ue=R.querySelector("#au-sphone-hint");Ue&&(Ue.textContent="");const ct=R.querySelector('[data-role="login-novcode-wrap"]');ct&&(ct.hidden=!0),M.close();const ft=R.querySelector('[data-act="send-sms"]');ft&&(ft.disabled=!1,ft.textContent="获取验证码")}(Y.sphone||Q)&&(delete Y.sphone,Q="",B("sphone"),Be())}),ze?.addEventListener("input",()=>{L=ze.value.replace(/\D/g,"").slice(0,6),ze.value=L,(Y.scode||Q)&&(delete Y.scode,Q="",B("scode"),Be())}),R.querySelector('[data-act="toggle-eye"]')?.addEventListener("click",Ue=>{x=!x;const ct=Ue.currentTarget,ft=R.querySelector("#au-pwd");if(ft){const qe=ft.selectionStart,ge=ft.selectionEnd;ft.type=x?"text":"password",ft.focus({preventScroll:!0}),qe!==null&&ge!==null&&ft.setSelectionRange(qe,ge)}ct.setAttribute("aria-label",x?"隐藏密码":"显示密码"),ct.innerHTML=x?tn:en}),R.querySelector('[data-act="send-sms"]')?.addEventListener("click",async()=>{const Ue=Na(S);if(Ue){Y={...Y,sphone:Ue},B("sphone"),R.querySelector("#au-sphone")?.focus({preventScroll:!0});return}delete Y.sphone,B("sphone");const ct=Rt(S),ft=++Le,qe=R.querySelector('[data-act="send-sms"]');qe&&(qe.disabled=!0,qe.textContent="发送中…");try{const ge=await t.sendVerificationCode({target:ct,purpose:"login"});if(Z||ft!==Le||Rt(S)!==ct)return;V=ge.maskedTarget||Qa(ct);const Oe=R.querySelector("#au-sphone-hint");Oe&&(Oe.textContent=`验证码已发送至 ${V}`);const vt=R.querySelector('[data-role="login-novcode-wrap"]');vt&&(vt.hidden=!1),Xe(ge.cooldownSeconds||60),qe&&(qe.disabled=!0,qe.textContent=`${se} 秒后重发`),R.querySelector("#au-scode")?.focus({preventScroll:!0})}catch(ge){if(Z||ft!==Le||Rt(S)!==ct)return;qe&&(qe.disabled=!1,qe.textContent=V?"重新获取":"获取验证码"),Q=ge instanceof Error?ge.message:"暂时无法发送验证码，请稍后再试。",Be()}}),R.querySelector('[data-act="open-reset"]')?.addEventListener("click",Ue=>{je=1,Ne=(y?S:f).trim(),de="",ke="",z="",q=!1,O=!1,P={},G="",re(),F("reset",Ue.currentTarget)})}e.innerHTML=`
    <div class="au au-split">
      <section class="au-left">
        <div class="au-center">
          <main class="au-group">
            <div class="au-logo">${Nl}</div>
            <h1 class="au-h1">登录</h1>
            ${$?`<div class="au-notice-soft au-reset-step-notice" data-role="auth-unavailable">
              <span class="au-notice-main" role="status">${Hn}<span>认证服务暂不可用，请重新连接后登录。</span></span>
              <button type="button" class="au-notice-action" data-act="reconnect-auth">重新连接</button>
            </div>`:""}
            ${K?`<div class="au-notice-soft au-login-notice" data-role="login-notice" role="status">${Hn}<span>${n(K)}</span></div>`:""}
            <div class="au-mode-seg" role="tablist" aria-label="登录方式" data-role="mode-seg">
              <button type="button" role="tab" aria-selected="true" tabindex="0" class="au-mode-tab" data-act="switch-mode" data-mode="password" id="au-tab-password" aria-controls="au-login-panel">密码登录</button>
              <button type="button" role="tab" aria-selected="false" tabindex="-1" class="au-mode-tab" data-act="switch-mode" data-mode="sms" id="au-tab-sms" aria-controls="au-login-panel">短信登录</button>
            </div>
            <form data-form="login" novalidate>
              <fieldset>
                <div data-role="fields-host" role="tabpanel" id="au-login-panel" aria-labelledby="au-tab-password"></div>
                <div class="au-ferr" id="au-login-ferr" role="alert" hidden>
                  ${Ja}
                  <span data-role="ferr-text"></span>
                </div>
                <label class="au-check au-keep-login" data-f="keep">
                  <input type="checkbox" name="keep" ${$?"disabled":""} />
                  <span>30 天内保持登录</span>
                </label>
                <button type="submit" class="au-primary" ${$?"disabled":""}>
                  <span>登录</span>
                </button>
              </fieldset>
            </form>
            <div class="au-login-actions">
              <div class="au-login-divider" aria-hidden="true"></div>
              <p class="au-noacct">
                没有账户？<button type="button" class="au-inline" data-act="open-register" ${$?"disabled":""}>注册</button>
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
  `,$&&e.querySelector('[data-act="reconnect-auth"]')?.addEventListener("click",$,{once:!0}),e.querySelector('input[name="keep"]')?.addEventListener("change",R=>{_=R.currentTarget.checked}),e.querySelector('form[data-form="login"]')?.addEventListener("submit",async R=>{if(R.preventDefault(),!(oe||typeof a!="function")){if(Y={},Q="",y){const T=Na(S);T&&(Y.sphone=T),/^\d{6}$/.test(L.trim())||(Y.scode="请输入 6 位验证码"),B("sphone"),B("scode")}else{if(!f.trim())Y.id="请输入"+v;else if(g&&!Us(f))Y.id="请输入有效的电子邮箱";else if(m){const T=Na(f);T&&(Y.id=T)}p||(Y.pwd="请输入密码"),B("id"),B("pwd")}if(Be(),Object.keys(Y).length>0){const T=Object.keys(Y)[0];e.querySelector(`#au-${T}`)?.focus({preventScroll:!0});return}oe=!0,Ie();try{const T=await t.login({method:y?"sms":"password",account:Rt(y?S:f),...y?{smsCode:L.trim()}:{password:p},rememberMe:_});if(Z)return;we(),a(T)}catch(T){if(Z)return;oe=!1,Q=T instanceof Error?T.message:y?"验证码不正确或已过期":"账户或密码不正确",Ie(),Be()}}}),e.querySelector('[data-act="open-register"]')?.addEventListener("click",()=>{$||(o?.onOpenRegister?(we(),o.onOpenRegister()):window.location.hash="#register")}),e.querySelectorAll('[data-act="switch-mode"]').forEach(R=>{R.addEventListener("click",()=>{const T=R.dataset.mode;T&&w(T,!1)}),R.addEventListener("keydown",T=>{const me=y?"sms":"password",Ee=Pa.indexOf(me);T.key==="ArrowRight"?(T.preventDefault(),w(Pa[(Ee+1)%Pa.length],!0)):T.key==="ArrowLeft"?(T.preventDefault(),w(Pa[(Ee-1+Pa.length)%Pa.length],!0)):T.key==="Home"?(T.preventDefault(),w(Pa[0],!0)):T.key==="End"&&(T.preventDefault(),w(Pa[Pa.length-1],!0))})}),e.querySelector('[data-act="open-contact"]')?.addEventListener("click",R=>{F("contact",R.currentTarget)}),$t(),Yn(e),$e=Kl(e),f.trim()&&e.querySelector("#au-pwd")?.focus({preventScroll:!0})}const Hs="请阅读并同意《隐私保护声明》和《使用条款》。",Ba=["join","apply"],$n=1e3,On=50,Jo=60,Il=110,go=new WeakMap;function Wd(e,t){if(!e||e.kind!=="member"&&e.kind!=="owner"||e.token!==void 0&&e.token!==t)return!1;const a=s=>typeof s=="string"&&s.trim().length>0,o=s=>s==="email"||s==="phone";if([e.organizationName,e.inviterName,e.roleLabel,e.prefillName,e.verifiedSecondaryMasked].some(s=>s!=null&&typeof s!="string"))return!1;switch(e.status){case"expired":case"revoked":return!0;case"accepted":return a(e.organizationName);case"pending":return e.token===t&&a(e.organizationName)&&a(e.expiresAt)&&o(e.targetChannel)&&a(e.targetValue)&&(e.role===void 0||Object.hasOwn(mo,e.role))&&(e.accountExists===void 0||typeof e.accountExists=="boolean")&&(e.requiredSecondaryChannel==null||o(e.requiredSecondaryChannel));default:return!1}}function ep(e){go.get(e)?.()}function tp(e,t,a){go.get(e)?.(),e.classList.add("bare-login");let o=!1,s=a.initialMode??"join",l=null,i=null,d=null,g=null,m=null,c=a.initialJoinReceipt??null,v=a.initialApplyReceipt??null,$="",y=!1,x=null;const I=(a.inviteToken??"").trim(),f=!!(a.isInviteRoute||I),p=a.currentSession??null;let S=!1,L=null,_=null,K="",Y="",Q="",oe="",V=0,se=null,ve=0,Le="",ue=!1,je=!1,Ne=Hi(a.prefillCode??""),de="",ke=!1,z=0,q="",O="",P="",G="",ye="",Me=!1,ne=!1,W="",ee=0,Ve=null,$e=0,Z="",M="",fe="",Re="",re="",Ce="",we="",Xe="",We="",Pe=!1,Be="",B=0,N=null,D=0,Ie=null,F={},ae="",Ge=!1;const ot=pi(e);function Je(b){b.key==="Escape"&&l&&(b.preventDefault(),qe())}function $t(){ee=0,Ve!==null&&(window.clearInterval(Ve),Ve=null)}function w(){B=0,N!==null&&(window.clearInterval(N),N=null)}function E(){V=0,se!==null&&(window.clearInterval(se),se=null)}function R(){g?.(),g=null,m?.(),m=null}function T(){o=!0,x?.(),x=null,R(),ot.destroy(),$t(),w(),E(),Ie!==null&&(window.clearTimeout(Ie),Ie=null),document.removeEventListener("keydown",Je),e.classList.remove("bare-login"),go.get(e)===T&&go.delete(e)}document.addEventListener("keydown",Je),go.set(e,T);function me(b){$t(),ee=b,Ve=window.setInterval(()=>{ee-=1,ee<=0&&$t();const h=e.querySelector('[data-act="jn-send-code"]');h&&(h.disabled=ee>0,h.textContent=ee>0?`${ee} 秒后重发`:W?"重新获取":"获取验证码")},1e3)}function Ee(b){w(),B=b,N=window.setInterval(()=>{B-=1,B<=0&&w();const h=e.querySelector('[data-act="ap-send-code"]');h&&(h.disabled=B>0,h.textContent=B>0?`${B} 秒后重发`:Be?"重新获取":"获取验证码")},1e3)}function ze(){const b=e.querySelector("#au-reg-ferr");if(b)if(ae){b.hidden=!1;const h=b.querySelector('[data-role="ferr-text"]');h&&(h.textContent=ae)}else b.hidden=!0}function Ue(b){const h=e.querySelector(`.au-field[data-f="${b}"]`),J=e.querySelector(`#au-${b}`),ce=e.querySelector(`#au-${b}-err`),pe=F[b]??"";h?.classList.toggle("bad",!!pe),J?.setAttribute("aria-invalid",pe?"true":"false"),ce&&(ce.textContent=pe)}function ct(b,h){const J=e.querySelector("form[data-reg-form] fieldset"),ce=e.querySelector('form[data-reg-form] button[type="submit"]');J&&(J.disabled=Ge),ce&&(ce.disabled=Ge,ce.innerHTML=Ge?`<span class="au-spinner" aria-hidden="true"></span><span>${n(b)}</span>`:`<span>${n(h)}</span>`)}function ft(b,h){ot.close(),i=h??(document.activeElement instanceof HTMLElement?document.activeElement:null),l=b,vt(),e.querySelector('[data-role="modal-host"] .au-account-dlg')?.focus()}function qe(){if(!l)return;l=null,d=null,R(),vt();const b=i;i=null,b&&document.contains(b)&&b.focus({preventScroll:!0})}function ge(){return`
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
    `}function Oe(){return`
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
    `}function vt(){const b=e.querySelector('[data-role="modal-host"]');if(b){if(R(),!l){b.innerHTML="";return}b.innerHTML=l==="contact"?Zl():l==="withdraw_confirm"?Oe():ge(),g=Xl(b.querySelector(".au-account-dlg")),m=Yl(b),b.querySelectorAll('[data-act="close-modal"]').forEach(h=>{h.addEventListener("click",()=>qe())}),b.querySelector('[data-role="modal-scrim"]')?.addEventListener("click",h=>{h.target===h.currentTarget&&qe()}),b.querySelector('[data-act="consent-confirm"]')?.addEventListener("click",()=>{const h=d;d=null,l=null,R(),vt(),h?.()}),b.querySelector('[data-act="withdraw-confirm"]')?.addEventListener("click",async()=>{if(!(!c||!t.withdrawJoinApplication||y)){l=null,R(),vt(),y=!0,ae="",ie();try{if(await t.withdrawJoinApplication(c.requestId,c.withdrawToken),o)return;y=!1,c=null,G="",W="",$e+=1,$t(),$="申请已撤回，修改信息并重新验证后即可再次提交。",ie()}catch(h){if(o)return;y=!1,ae=h instanceof Error?h.message:"暂时无法撤回申请，请稍后再试。",ie()}}})}}function wt(b,h,J,ce){return`
      <div class="au-field au-consent-field ${F[ce]?"bad":""}" data-f="${ce}">
        <div class="au-check au-consent-row">
          <input id="${b}" type="checkbox" name="${h}" aria-labelledby="${b}-text" aria-describedby="au-${ce}-err" ${J?"checked":""} aria-invalid="${F[ce]?"true":"false"}" />
          <span class="au-consent-text" id="${b}-text">
            <label class="au-consent-label" for="${b}">我已阅读并同意 PACOM </label>${Zi()}
          </span>
        </div>
        <p class="au-err" id="au-${ce}-err" aria-live="polite">${n(F[ce]??"")}</p>
      </div>
    `}async function Jt(b){const h=b.replace(/\D/g,"");if(h.length!==9){de="",ke=!1,Nt();return}const J=++z;ke=!0,de="",Nt();try{const ce=await t.resolveInviteCode(h);if(o||J!==z)return;ke=!1,ce.valid&&ce.organizationName?(de=ce.organizationName,delete F.jn_code):(de="",F.jn_code=ce.message??"邀请码不正确或已失效，请向机构管理员确认。"),Ue("jn_code"),Nt()}catch(ce){if(o||J!==z)return;ke=!1,de="",F.jn_code=ce instanceof Error?ce.message:"暂时无法核验邀请码，请稍后再试。",Ue("jn_code"),Nt()}}function Nt(){const b=e.querySelector('[data-role="jn-code-match"]'),h=e.querySelector('[data-role="jn-nocode-wrap"]');b&&(de?(b.hidden=!1,b.innerHTML=`${Oi}<span>目标机构：${n(de)}</span>`):(b.hidden=!0,b.innerHTML="")),h&&(h.hidden=!!de)}function Kt(){const b=`
      <span data-role="jn-nocode-wrap" ${de?"hidden":""}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-jn-nocode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-jn-nocode-pop"><span>没有邀请码？</span></button>
        <span id="au-jn-nocode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="没有邀请码说明" hidden>
          <span class="ws-info-text">请向所在机构的管理员获取 9 位邀请码；如需为新企业开通，请切换上方「申请开通机构」。</span>
        </span>
      </span>
    `,h=`
      <span data-role="jn-novcode-wrap" ${W?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-jn-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-jn-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-jn-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认邮箱或手机号码无误，检查垃圾邮件或短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `;return`
      <p class="au-lead">填写机构 9 位邀请码，管理员批准后即可访问。</p>
      ${$?`<div class="au-notice-soft au-form-notice" data-role="jn-form-notice" role="status">${Hn}<span>${n($)}</span></div>`:""}
      <form class="au-reg-form" data-reg-form="join" novalidate>
        <fieldset ${Ge?"disabled":""}>
          <div class="au-field ${F.jn_code?"bad":""}" data-f="jn_code">
            <div class="au-lab">
              <label for="au-jn_code">机构邀请码</label>
              ${b}
            </div>
            <div class="au-ctl">
              <input id="au-jn_code" name="jn_code" class="au-in" type="text" inputmode="numeric" autocomplete="off" maxlength="11" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(Ne)}" aria-invalid="${F.jn_code?"true":"false"}" />
            </div>
            <div class="au-code-match" data-role="jn-code-match" role="status" aria-live="polite" ${de?"":"hidden"}>
              ${de?`${Oi}<span>目标机构：${n(de)}</span>`:""}
            </div>
            <p class="au-err" id="au-jn_code-err" aria-live="polite">${n(F.jn_code??"")}</p>
          </div>

          <div class="au-field ${F.jn_name?"bad":""}" data-f="jn_name">
            <div class="au-lab"><label for="au-jn_name">姓名</label></div>
            <div class="au-ctl">
              <input id="au-jn_name" name="jn_name" class="au-in" type="text" autocomplete="name" value="${n(q)}" aria-invalid="${F.jn_name?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_name-err" aria-live="polite">${n(F.jn_name??"")}</p>
          </div>

          <div class="au-field ${F.jn_dept?"bad":""}" data-f="jn_dept">
            <div class="au-lab"><label for="au-jn_dept">部门 / 职务<span class="fld-opt">选填</span></label></div>
            <div class="au-ctl">
              <input id="au-jn_dept" name="jn_dept" class="au-in" type="text" autocomplete="organization-title" value="${n(O)}" aria-invalid="${F.jn_dept?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_dept-err" aria-live="polite">${n(F.jn_dept??"")}</p>
          </div>

          <div class="au-field ${F.jn_account?"bad":""}" data-f="jn_account">
            <div class="au-lab"><label for="au-jn_account">电子邮箱或手机号码</label></div>
            <div class="au-ctl">
              <input id="au-jn_account" name="jn_account" class="au-in has-code-btn" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(P)}" aria-invalid="${F.jn_account?"true":"false"}" />
              <button type="button" class="au-suffix au-getcode" data-act="jn-send-code" ${ee>0?"disabled":""}>
                ${ee>0?`${ee} 秒后重发`:W?"重新获取":"获取验证码"}
              </button>
            </div>
            <p class="au-err" id="au-jn_account-err" aria-live="polite">${n(F.jn_account??"")}</p>
            <p class="au-hint" id="au-jn_account-hint" role="status" aria-live="polite">${W?`验证码已发送至 ${n(W)}`:""}</p>
          </div>

          <div class="au-field ${F.jn_vcode?"bad":""}" data-f="jn_vcode">
            <div class="au-lab">
              <label for="au-jn_vcode">验证码</label>
              ${h}
            </div>
            <div class="au-ctl">
              <input id="au-jn_vcode" name="jn_vcode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(G)}" aria-invalid="${F.jn_vcode?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_vcode-err" aria-live="polite">${n(F.jn_vcode??"")}</p>
          </div>

          <div class="au-field ${F.jn_pwd?"bad":""}" data-f="jn_pwd">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-jn_pwd">设置密码</label>
                ${Un("au-jn-pwd-info","设置密码说明",Qs)}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-jn_pwd" name="jn_pwd" class="au-in has-suffix" type="${Me?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(ye)}" aria-invalid="${F.jn_pwd?"true":"false"}" />
              <button type="button" class="au-suffix au-eye" data-act="jn-toggle-eye" aria-controls="au-jn_pwd" aria-label="${Me?"隐藏密码":"显示密码"}">
                ${Me?tn:en}
              </button>
            </div>
            <p class="au-err" id="au-jn_pwd-err" aria-live="polite">${n(F.jn_pwd??"")}</p>
          </div>

          ${wt("au-jn_consent","jn_consent",ne,"jn_consent")}

          <div class="au-ferr" id="au-reg-ferr" role="alert" ${ae?"":"hidden"}>
            ${Ja}
            <span data-role="ferr-text">${n(ae)}</span>
          </div>

          <button type="submit" class="au-primary" ${Ge?"disabled":""}>
            ${Ge?'<span class="au-spinner" aria-hidden="true"></span><span>正在提交…</span>':"<span>注册并申请加入</span>"}
          </button>
        </fieldset>
      </form>
    `}function _t(){const b=Vi(M),h=qa(We),J=h>=$n*.8?`${h} / ${$n}`:"",ce=`
      <span data-role="ap-novcode-wrap" ${Be?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-ap-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-ap-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-ap-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `;return`
      <p class="au-lead">提交企业信息，经 PACOM 审核通过后开通机构。</p>
      <form class="au-reg-form" data-reg-form="apply" novalidate>
        <fieldset ${Ge?"disabled":""}>
          <div class="au-field ${F.ap_org?"bad":""}" data-f="ap_org">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-ap_org">机构名称</label>
                ${Un("au-ap-org-info","机构名称说明",["请填写营业执照等登记证书上的完整名称。"])}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-ap_org" name="ap_org" class="au-in" type="text" autocomplete="organization" value="${n(Z)}" aria-invalid="${F.ap_org?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_org-err" aria-live="polite">${n(F.ap_org??"")}</p>
          </div>

          <div class="au-field ${F.ap_region?"bad":""}" data-f="ap_region">
            <div class="au-lab"><label for="au-ap_prov">所在地区</label></div>
            <div class="au-row-eq">
              <div class="au-select-wrap">
                <select id="au-ap_prov" name="ap_prov" class="au-select ${M?"":"is-placeholder"}" aria-label="省份" aria-invalid="${F.ap_region?"true":"false"}">
                  <option value="" ${M?"":"selected"}>省份</option>
                  ${Vl.map(([pe])=>`<option value="${n(pe)}" ${M===pe?"selected":""}>${n(pe)}</option>`).join("")}
                </select>
                ${Ni}
              </div>
              <div class="au-select-wrap">
                <select id="au-ap_city" name="ap_city" class="au-select ${fe?"":"is-placeholder"}" aria-label="城市" ${M?"":"disabled"} aria-invalid="${F.ap_region?"true":"false"}">
                  <option value="" ${fe?"":"selected"}>城市</option>
                  ${b.map(pe=>`<option value="${n(pe)}" ${fe===pe?"selected":""}>${n(pe)}</option>`).join("")}
                </select>
                ${Ni}
              </div>
            </div>
            <p class="au-err" id="au-ap_region-err" aria-live="polite">${n(F.ap_region??"")}</p>
          </div>

          <div class="au-field ${F.ap_name?"bad":""}" data-f="ap_name">
            <div class="au-lab"><label for="au-ap_name">姓名</label></div>
            <div class="au-ctl">
              <input id="au-ap_name" name="ap_name" class="au-in" type="text" autocomplete="name" value="${n(Re)}" aria-invalid="${F.ap_name?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_name-err" aria-live="polite">${n(F.ap_name??"")}</p>
          </div>

          <div class="au-field ${F.ap_dept?"bad":""}" data-f="ap_dept">
            <div class="au-lab"><label for="au-ap_dept">部门 / 职务<span class="fld-opt">选填</span></label></div>
            <div class="au-ctl">
              <input id="au-ap_dept" name="ap_dept" class="au-in" type="text" autocomplete="organization-title" value="${n(re)}" aria-invalid="${F.ap_dept?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_dept-err" aria-live="polite">${n(F.ap_dept??"")}</p>
          </div>

          <div class="au-field ${F.ap_email?"bad":""}" data-f="ap_email">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-ap_email">电子邮箱</label>
                ${Un("au-ap-email-info","电子邮箱说明",["审核结果与机构开通链接将发送至此邮箱，请填写常用工作邮箱。"])}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-ap_email" name="ap_email" class="au-in" type="email" inputmode="email" autocomplete="email" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(Ce)}" aria-invalid="${F.ap_email?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_email-err" aria-live="polite">${n(F.ap_email??"")}</p>
          </div>

          <div class="au-field ${F.ap_phone?"bad":""}" data-f="ap_phone">
            <div class="au-lab"><label for="au-ap_phone">手机号码</label></div>
            <div class="au-ctl">
              <input id="au-ap_phone" name="ap_phone" class="au-in has-code-btn" type="tel" inputmode="tel" autocomplete="tel" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(we)}" aria-invalid="${F.ap_phone?"true":"false"}" />
              <button type="button" class="au-suffix au-getcode" data-act="ap-send-code" ${B>0?"disabled":""}>
                ${B>0?`${B} 秒后重发`:Be?"重新获取":"获取验证码"}
              </button>
            </div>
            <p class="au-err" id="au-ap_phone-err" aria-live="polite">${n(F.ap_phone??"")}</p>
            <p class="au-hint" id="au-ap_phone-hint" role="status" aria-live="polite">${Be?`验证码已发送至 ${n(Be)}`:""}</p>
          </div>

          <div class="au-field ${F.ap_sms?"bad":""}" data-f="ap_sms">
            <div class="au-lab">
              <label for="au-ap_sms">短信验证码</label>
              ${ce}
            </div>
            <div class="au-ctl">
              <input id="au-ap_sms" name="ap_sms" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(Xe)}" aria-invalid="${F.ap_sms?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_sms-err" aria-live="polite">${n(F.ap_sms??"")}</p>
          </div>

          <div class="au-field ${F.ap_overview?"bad":""}" data-f="ap_overview">
            <div class="au-lab"><label for="au-ap_overview">项目概况<span class="fld-opt">选填</span></label></div>
            <div class="ws-textarea-shell au-note-shell">
              <textarea id="au-ap_overview" name="ap_overview" class="au-in au-ta au-ta-std" rows="3" aria-invalid="${F.ap_overview?"true":"false"}">${n(We)}</textarea>
              <button type="button" class="ws-resize" data-space-resize="au-ap_overview" aria-label="调整项目概况输入框高度；按上下方向键调整"></button>
            </div>
            <p class="au-err" id="au-ap_overview-err" aria-live="polite">${n(F.ap_overview??"")}</p>
            <p class="au-hint au-char-count" id="au-ap_overview-count" ${J?"":"hidden"}>${n(J)}</p>
          </div>

          ${wt("au-ap_consent","ap_consent",Pe,"ap_consent")}

          <div class="au-ferr" id="au-reg-ferr" role="alert" ${ae?"":"hidden"}>
            ${Ja}
            <span data-role="ferr-text">${n(ae)}</span>
          </div>

          <button type="submit" class="au-primary" ${Ge?"disabled":""}>
            ${Ge?'<span class="au-spinner" aria-hidden="true"></span><span>正在提交…</span>':"<span>提交开通申请</span>"}
          </button>
        </fieldset>
      </form>
    `}async function zt(){const b=es(P);if(b){F.jn_account=b,Ue("jn_account"),e.querySelector("#au-jn_account")?.focus({preventScroll:!0});return}delete F.jn_account,Ue("jn_account");const h=Rt(P),J=++$e,ce=e.querySelector('[data-act="jn-send-code"]');ce&&(ce.disabled=!0,ce.textContent="发送中…");try{const pe=await t.sendVerificationCode({target:h,purpose:"register_join",consentAcceptedAt:new Date().toISOString()});if(o||J!==$e||Rt(P)!==h)return;W=pe.maskedTarget||Qa(h);const Te=e.querySelector("#au-jn_account-hint");Te&&(Te.textContent=`验证码已发送至 ${W}`);const Ye=e.querySelector('[data-role="jn-novcode-wrap"]');Ye&&(Ye.hidden=!1),me(pe.cooldownSeconds||60),ce&&(ce.disabled=!0,ce.textContent=`${ee} 秒后重发`),e.querySelector("#au-jn_vcode")?.focus({preventScroll:!0})}catch(pe){if(o||J!==$e||Rt(P)!==h)return;ce&&(ce.disabled=!1,ce.textContent=W?"重新获取":"获取验证码"),ae=pe instanceof Error?pe.message:"暂时无法发送验证码，请稍后再试。",ze()}}async function ca(){const b=Na(we);if(b){F.ap_phone=b,Ue("ap_phone"),e.querySelector("#au-ap_phone")?.focus({preventScroll:!0});return}delete F.ap_phone,Ue("ap_phone");const h=Rt(we),J=++D,ce=e.querySelector('[data-act="ap-send-code"]');ce&&(ce.disabled=!0,ce.textContent="发送中…");try{const pe=await t.sendVerificationCode({target:h,purpose:"org_apply",consentAcceptedAt:new Date().toISOString()});if(o||J!==D||Rt(we)!==h)return;Be=pe.maskedTarget||Qa(h);const Te=e.querySelector("#au-ap_phone-hint");Te&&(Te.textContent=`验证码已发送至 ${Be}`);const Ye=e.querySelector('[data-role="ap-novcode-wrap"]');Ye&&(Ye.hidden=!1),Ee(pe.cooldownSeconds||60),ce&&(ce.disabled=!0,ce.textContent=`${B} 秒后重发`),e.querySelector("#au-ap_sms")?.focus({preventScroll:!0})}catch(pe){if(o||J!==D||Rt(we)!==h)return;ce&&(ce.disabled=!1,ce.textContent=Be?"重新获取":"获取验证码"),ae=pe instanceof Error?pe.message:"暂时无法发送验证码，请稍后再试。",ze()}}function Ea(b){const h=b.querySelector("#au-jn_code"),J=b.querySelector("#au-jn_name"),ce=b.querySelector("#au-jn_dept"),pe=b.querySelector("#au-jn_account"),Te=b.querySelector("#au-jn_vcode"),Ye=b.querySelector("#au-jn_pwd"),st=b.querySelector("#au-jn_consent");h?.addEventListener("input",()=>{Ne=Hi(h.value),h.value=Ne,(F.jn_code||ae)&&(delete F.jn_code,ae="",Ue("jn_code"),ze()),Jt(Ne)}),J?.addEventListener("input",()=>{q=J.value,(F.jn_name||ae)&&(delete F.jn_name,ae="",Ue("jn_name"),ze())}),ce?.addEventListener("input",()=>{O=ce.value,F.jn_dept&&(delete F.jn_dept,Ue("jn_dept"))}),pe?.addEventListener("input",()=>{if(P=pe.value,$e+=1,W||ee>0){W="",$t();const pt=b.querySelector("#au-jn_account-hint");pt&&(pt.textContent="");const tt=b.querySelector('[data-role="jn-novcode-wrap"]');tt&&(tt.hidden=!0),ot.close();const he=b.querySelector('[data-act="jn-send-code"]');he&&(he.disabled=!1,he.textContent="获取验证码")}(F.jn_account||ae)&&(delete F.jn_account,ae="",Ue("jn_account"),ze())}),Te?.addEventListener("input",()=>{G=Te.value.replace(/\D/g,"").slice(0,6),Te.value=G,(F.jn_vcode||ae)&&(delete F.jn_vcode,ae="",Ue("jn_vcode"),ze())}),Ye?.addEventListener("input",()=>{ye=Ye.value,(F.jn_pwd||ae)&&(delete F.jn_pwd,ae="",Ue("jn_pwd"),ze())}),st?.addEventListener("change",()=>{ne=st.checked,ne&&F.jn_consent&&(delete F.jn_consent,Ue("jn_consent"))}),b.querySelector('[data-act="jn-toggle-eye"]')?.addEventListener("click",pt=>{Me=!Me;const tt=pt.currentTarget;if(Ye){const he=Ye.selectionStart,at=Ye.selectionEnd;Ye.type=Me?"text":"password",Ye.focus({preventScroll:!0}),he!==null&&at!==null&&Ye.setSelectionRange(he,at)}tt.setAttribute("aria-label",Me?"隐藏密码":"显示密码"),tt.innerHTML=Me?tn:en}),b.querySelector('[data-act="jn-send-code"]')?.addEventListener("click",pt=>{const tt=es(P);if(tt){F.jn_account=tt,Ue("jn_account"),pe?.focus({preventScroll:!0});return}if(!ne){d=()=>{ne=!0,st&&(st.checked=!0),delete F.jn_consent,Ue("jn_consent"),zt()},ft("consent_ask",pt.currentTarget);return}zt()}),b.querySelector('form[data-reg-form="join"]')?.addEventListener("submit",async pt=>{if(pt.preventDefault(),Ge)return;F={},ae="",$&&($="",b.querySelector('[data-role="jn-form-notice"]')?.remove());const tt=Ne.replace(/\D/g,"");if(tt.length!==9)F.jn_code="请输入 9 位机构邀请码";else if(!de){const et=++z;ke=!0;try{const rt=await t.resolveInviteCode(tt);if(o||et!==z)return;ke=!1,rt.valid&&rt.organizationName?(de=rt.organizationName,Nt()):F.jn_code=rt.message??"邀请码不正确或已失效，请向机构管理员确认。"}catch(rt){if(o||et!==z)return;ke=!1,F.jn_code=rt instanceof Error?rt.message:"暂时无法核验邀请码，请稍后再试。"}}q.trim()?qa(q.trim())>On&&(F.jn_name=`姓名不超过 ${On} 个字`):F.jn_name="请输入姓名",qa(O.trim())>Jo&&(F.jn_dept=`部门 / 职务不超过 ${Jo} 个字`);const he=es(P);he&&(F.jn_account=he),/^\d{6}$/.test(G.trim())||(F.jn_vcode="请输入 6 位验证码");const at=ei(ye);at&&(F.jn_pwd=at),ne||(F.jn_consent=Hs);for(const et of["jn_code","jn_name","jn_dept","jn_account","jn_vcode","jn_pwd","jn_consent"])Ue(et);if(ze(),Object.keys(F).length>0){const et=Object.keys(F)[0];b.querySelector(`#au-${et}`)?.focus({preventScroll:!0});return}Ge=!0,ct("正在提交…","注册并申请加入");try{if(c=await t.registerAndJoin({inviteCode:tt,displayName:q.trim(),departmentTitle:O.trim()||void 0,account:Rt(P),verificationCode:G.trim(),password:ye,consentAcceptedAt:new Date().toISOString()}),o)return;Ge=!1,ie()}catch(et){if(o)return;Ge=!1,ae=et instanceof Error?et.message:"暂时无法提交申请，请稍后再试。",ct("正在提交…","注册并申请加入"),ze()}})}function _a(b){Gl(b);const h=b.querySelector("#au-ap_org"),J=b.querySelector("#au-ap_prov"),ce=b.querySelector("#au-ap_city"),pe=b.querySelector("#au-ap_name"),Te=b.querySelector("#au-ap_dept"),Ye=b.querySelector("#au-ap_email"),st=b.querySelector("#au-ap_phone"),pt=b.querySelector("#au-ap_sms"),tt=b.querySelector("#au-ap_overview"),he=b.querySelector("#au-ap_overview-count"),at=b.querySelector("#au-ap_consent");h?.addEventListener("input",()=>{Z=h.value,(F.ap_org||ae)&&(delete F.ap_org,ae="",Ue("ap_org"),ze())}),J?.addEventListener("change",()=>{M=J.value,J.classList.toggle("is-placeholder",!M);const et=Vi(M);fe=et.length===1?et[0]:"",ce&&(ce.disabled=!M,ce.innerHTML=`<option value="" ${fe?"":"selected"}>城市</option>`+et.map(rt=>`<option value="${n(rt)}" ${fe===rt?"selected":""}>${n(rt)}</option>`).join(""),ce.classList.toggle("is-placeholder",!fe)),M&&fe&&F.ap_region&&(delete F.ap_region,Ue("ap_region"))}),ce?.addEventListener("change",()=>{fe=ce.value,ce.classList.toggle("is-placeholder",!fe),M&&fe&&F.ap_region&&(delete F.ap_region,Ue("ap_region"))}),pe?.addEventListener("input",()=>{Re=pe.value,(F.ap_name||ae)&&(delete F.ap_name,ae="",Ue("ap_name"),ze())}),Te?.addEventListener("input",()=>{re=Te.value,F.ap_dept&&(delete F.ap_dept,Ue("ap_dept"))}),Ye?.addEventListener("input",()=>{Ce=Ye.value,(F.ap_email||ae)&&(delete F.ap_email,ae="",Ue("ap_email"),ze())}),st?.addEventListener("input",()=>{if(we=st.value,D+=1,Be||B>0){Be="",w();const et=b.querySelector("#au-ap_phone-hint");et&&(et.textContent="");const rt=b.querySelector('[data-role="ap-novcode-wrap"]');rt&&(rt.hidden=!0),ot.close();const gt=b.querySelector('[data-act="ap-send-code"]');gt&&(gt.disabled=!1,gt.textContent="获取验证码")}(F.ap_phone||ae)&&(delete F.ap_phone,ae="",Ue("ap_phone"),ze())}),pt?.addEventListener("input",()=>{Xe=pt.value.replace(/\D/g,"").slice(0,6),pt.value=Xe,(F.ap_sms||ae)&&(delete F.ap_sms,ae="",Ue("ap_sms"),ze())}),tt?.addEventListener("input",()=>{We=tt.value;const et=qa(We);he&&(et>=$n*.8?(he.textContent=`${et} / ${$n}`,he.hidden=!1):he.hidden=!0),F.ap_overview&&et<=$n&&(delete F.ap_overview,Ue("ap_overview"))}),at?.addEventListener("change",()=>{Pe=at.checked,Pe&&F.ap_consent&&(delete F.ap_consent,Ue("ap_consent"))}),b.querySelector('[data-act="ap-send-code"]')?.addEventListener("click",et=>{const rt=Na(we);if(rt){F.ap_phone=rt,Ue("ap_phone"),st?.focus({preventScroll:!0});return}if(!Pe){d=()=>{Pe=!0,at&&(at.checked=!0),delete F.ap_consent,Ue("ap_consent"),ca()},ft("consent_ask",et.currentTarget);return}ca()}),b.querySelector('form[data-reg-form="apply"]')?.addEventListener("submit",async et=>{if(et.preventDefault(),Ge)return;F={},ae="",Z.trim()?qa(Z.trim())>Il&&(F.ap_org=`机构名称不超过 ${Il} 个字`):F.ap_org="请输入机构名称",(!M||!fe)&&(F.ap_region="请选择所在地区"),Re.trim()?qa(Re.trim())>On&&(F.ap_name=`姓名不超过 ${On} 个字`):F.ap_name="请输入姓名",qa(re.trim())>Jo&&(F.ap_dept=`部门 / 职务不超过 ${Jo} 个字`),Wn(Ce)||(F.ap_email="请输入有效的电子邮箱");const rt=Na(we);rt&&(F.ap_phone=rt),/^\d{6}$/.test(Xe.trim())||(F.ap_sms="请输入 6 位短信验证码"),qa(We)>$n&&(F.ap_overview=`项目概况不超过 ${$n} 个字`),Pe||(F.ap_consent=Hs);for(const gt of["ap_org","ap_region","ap_name","ap_dept","ap_email","ap_phone","ap_sms","ap_overview","ap_consent"])Ue(gt);if(ze(),Object.keys(F).length>0){const gt=Object.keys(F)[0],fa=gt==="ap_region"?M?"au-ap_city":"au-ap_prov":`au-${gt}`;b.querySelector(`#${fa}`)?.focus({preventScroll:!0});return}Ge=!0,ct("正在提交…","提交开通申请");try{if(v=await t.submitOrgApplication({organizationName:Z.trim(),province:M,city:fe,contactName:Re.trim(),departmentTitle:re.trim()||void 0,email:Rt(Ce),phone:Rt(we),smsCode:Xe.trim(),projectOverview:We.trim()||void 0,consentAcceptedAt:new Date().toISOString()}),o)return;Ge=!1,ie()}catch(gt){if(o)return;Ge=!1,ae=gt instanceof Error?gt.message:"暂时无法提交开通申请，请稍后再试。",ct("正在提交…","提交开通申请"),ze()}})}function Pt(){ot.close();const b=e.querySelector('[data-role="reg-body-host"]');if(!b)return;b.setAttribute("aria-labelledby","au-tab-"+s);const h=s==="join"?"register-join":"org-application",J=t.authCapabilities.has(h)?"":`<div class="au-notice-soft au-form-notice" role="status">${Hn}<span>${is[h]}</span></div>`;s==="join"?(b.innerHTML=J+Kt(),Ea(b)):(b.innerHTML=J+_t(),_a(b))}function Vt(b,h=!1){s===b||Ge||(s=b,F={},ae="",$="",e.querySelectorAll('[data-act="switch-reg-tab"]').forEach(J=>{const ce=J.dataset.tab===b;J.setAttribute("aria-selected",String(ce)),J.tabIndex=ce?0:-1,ce&&h&&J.focus({preventScroll:!0})}),Yn(e),Pt(),e.querySelector(".au-left")?.scrollTo({top:0}))}function Fa(){if(v)return{title:"开通申请已提交 ｜ PACOM Station",bodyHtml:`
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
        <div class="au-ferr" id="au-reg-ferr" role="alert" ${ae?"":"hidden"}>
          ${Ja}
          <span data-role="ferr-text">${n(ae)}</span>
        </div>
        <button type="button" class="au-secondary" data-act="back-login"><span>返回登录</span></button>
        ${t.withdrawJoinApplication?`
          <div class="au-quiet-action">
            <button type="button" class="au-quiet-btn" data-act="ask-withdraw" ${y?"disabled":""}>${y?"正在撤回…":"撤回申请"}</button>
          </div>`:""}
      `}}function La(b){E(),V=b,se=window.setInterval(()=>{V-=1,V<=0&&E();const h=e.querySelector('[data-act="iv-send-sec"]');h&&(h.disabled=V>0,h.textContent=V>0?`${V} 秒后重发`:oe?"重新获取":"获取验证码")},1e3)}function ma(b){return b.requiredSecondaryChannel!==void 0?b.requiredSecondaryChannel:Tr(b.kind,b.role,b.targetChannel)}function Mt(b){return Rt(b).toLowerCase().replace(/[\s\-()]/g,"")}function da(b,h){if(!b)return!1;const J=Mt(h.targetValue);if(!J)return!1;const ce=h.targetChannel==="email"?b.email:b.phone;return!!ce&&Mt(ce)===J}async function Bt(b){const h=b==="phone"?Na(Y):Wn(Y)?"":"请输入有效的电子邮箱";if(h){F.iv_sec=h,Ue("iv_sec"),e.querySelector("#au-iv_sec")?.focus({preventScroll:!0});return}delete F.iv_sec,Ue("iv_sec");const J=Rt(Y),ce=++ve,pe=e.querySelector('[data-act="iv-send-sec"]');pe&&(pe.disabled=!0,pe.textContent="发送中…");try{const Te=await t.sendVerificationCode({target:J,purpose:"bind",consentAcceptedAt:new Date().toISOString()});if(o||ce!==ve||Rt(Y)!==J)return;oe=Te.maskedTarget||Qa(J);const Ye=e.querySelector("#au-iv_sec-hint");Ye&&(Ye.textContent=`验证码已发送至 ${oe}`);const st=e.querySelector('[data-role="iv-novcode-wrap"]');st&&(st.hidden=!1),La(Te.cooldownSeconds||60),pe&&(pe.disabled=!0,pe.textContent=`${V} 秒后重发`),e.querySelector("#au-iv_seccode")?.focus({preventScroll:!0})}catch(Te){if(o||ce!==ve||Rt(Y)!==J)return;pe&&(pe.disabled=!1,pe.textContent=oe?"重新获取":"获取验证码"),ae=Te instanceof Error?Te.message:"暂时无法发送验证码，请稍后再试。",ze()}}function ea(){if(S)return{title:"核验链接 ｜ PACOM Station",bodyHtml:`
          <div class="au-loading-state" role="status" aria-live="polite">
            <span class="au-spinner au-spinner--muted" aria-hidden="true"></span>
            <span>正在核验链接…</span>
          </div>
        `};if(L&&L.status==="accepted"){const he=L.kind==="owner",at=he?"机构已完成开通":"邀请已被接受",et=p?`该${he?"开通":"邀请"}链接已完成激活，你可以直接进入工作区访问<b>${n(L.organizationName)}</b>。`:`该${he?"开通":"邀请"}链接已完成激活，你可以直接登录访问<b>${n(L.organizationName)}</b>。`;return{title:`${at} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${at}</h1>
          <p class="au-lead">${et}</p>
          <button type="button" class="au-secondary" data-act="${p?"iv-back-ws":"back-login"}"><span>${p?"进入工作区":"前往登录"}</span></button>
        `}}if(_||!L||L.status!=="pending"){const he=L?.kind==="owner",at=L?.organizationName?n(L.organizationName):"",et=L?.inviterName?n(L.inviterName):"机构管理员";let rt="邀请链接已失效",gt="此链接无效或已过期，请联系邀请人或机构管理员重新发送。";return _==="unavailable"?(rt="暂时无法核验邀请",gt=n(is.invitation)):_==="temporary"?(rt="暂时无法核验链接",gt="暂时无法读取邀请信息，请稍后重试。"):L?.status==="expired"?(rt=he?"开通链接已过期":"邀请链接已过期",gt=he?`开通${at?`<b>${at}</b>的`:""}链接已过期，请联系支持团队重新发送。`:`加入${at?`<b>${at}</b>的`:""}邀请链接已过期，请联系${et}重新发送。`):L?.status==="revoked"&&(rt=he?"开通链接已撤销":"邀请已撤销",gt=he?`开通${at?`<b>${at}</b>的`:""}链接已被撤销，请联系支持团队重新发送。`:`加入${at?`<b>${at}</b>的`:""}邀请已被撤销，如需加入请联系${et}重新发送。`),{title:`${rt} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${rt}</h1>
          <p class="au-lead">${gt}</p>
          ${_==="temporary"?'<button type="button" class="au-primary" data-act="iv-retry">重试</button>':""}
          <button type="button" class="au-secondary" data-act="${p?"iv-back-ws":"back-login"}"><span>${p?"返回工作区":"返回登录"}</span></button>
        `}}const b=L,h=b.kind==="owner",J=h?"开通机构":"加入机构",ce=b.targetChannel==="phone"?"受邀手机号码":"受邀电子邮箱",pe=b.targetChannel==="phone"?Wi(b.targetValue):b.targetValue;if(p){if(da(p,b)){const rt=h?`<b>${n(b.organizationName)}</b>已审核通过，确认后即以机构管理员身份完成开通。<span class="au-lead-meta">有效期至 ${n(b.expiresAt)}</span>`:`${n(b.inviterName||"机构管理员")}邀请你以${n(b.roleLabel||"成员")}身份加入<b>${n(b.organizationName)}</b>。<span class="au-lead-meta">有效期至 ${n(b.expiresAt)}</span>`;return{title:`${J} ｜ PACOM Station`,bodyHtml:`
            <h1 class="au-h1">${J}</h1>
            <p class="au-lead">${rt}</p>
            <div class="au-summary-card">
              <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${n(b.organizationName)}</span></div>
              <div class="au-summary-row"><span class="au-summary-k">授予角色</span><span class="au-summary-v">${n(b.roleLabel||(h?"机构管理员":"成员"))}</span></div>
              <div class="au-summary-row"><span class="au-summary-k">当前账户</span><span class="au-summary-v is-tabular">${n(p.displayName)} ｜ ${n(pe)}</span></div>
            </div>
            <div class="au-ferr" id="au-reg-ferr" role="alert" ${ae?"":"hidden"}>
              ${Ja}
              <span data-role="ferr-text">${n(ae)}</span>
            </div>
            <button type="button" class="au-primary" data-act="iv-confirm-join" ${Ge?"disabled":""}>
              ${Ge?'<span class="au-spinner" aria-hidden="true"></span><span>正在处理…</span>':`<span>${h?"确认开通":"确认加入"}</span>`}
            </button>
            <div class="au-quiet-action">
              <button type="button" class="au-quiet-btn" data-act="iv-back-ws">返回工作区</button>
            </div>
          `}}const he=Qa(b.targetValue),at=p.email||(p.phone?Wi(p.phone):"");return{title:"请切换至受邀账户 ｜ PACOM Station",bodyHtml:`
          <h1 class="au-h1">请切换至受邀账户</h1>
          <p class="au-lead">${h?`该开通链接面向 <b>${n(he)}</b> 开通${n(b.organizationName)}，与当前登录账户不一致。`:`该邀请面向 <b>${n(he)}</b> 加入${n(b.organizationName)}，与当前登录账户不一致。`}</p>
          <div class="au-summary-card">
            <div class="au-summary-row"><span class="au-summary-k">当前账户</span><span class="au-summary-v is-tabular">${n(p.displayName)}${at?` ｜ ${n(at)}`:""}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">受邀账户</span><span class="au-summary-v is-tabular">${n(he)}</span></div>
          </div>
          <button type="button" class="au-primary" data-act="iv-switch-account"><span>切换账户登录</span></button>
          <div class="au-quiet-action">
            <button type="button" class="au-quiet-btn" data-act="iv-back-ws">返回工作区</button>
          </div>
        `}}if(b.accountExists){const he=h?`<b>${n(b.organizationName)}</b>已审核通过，请先登录已有账户完成开通。<span class="au-lead-meta">有效期至 ${n(b.expiresAt)}</span>`:`${n(b.inviterName||"机构管理员")}邀请你以${n(b.roleLabel||"成员")}身份加入<b>${n(b.organizationName)}</b>，请先登录已有账户完成确认。<span class="au-lead-meta">有效期至 ${n(b.expiresAt)}</span>`;return{title:`${J} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${J}</h1>
          <p class="au-lead">${he}</p>
          <div class="au-summary-card">
            <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${n(b.organizationName)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">授予角色</span><span class="au-summary-v">${n(b.roleLabel||(h?"机构管理员":"成员"))}</span></div>
            <div class="au-summary-row">
              <span class="au-summary-k">受邀账户</span>
              <span class="au-summary-v au-summary-v-copy is-tabular">
                <span>${n(pe)}</span>
                <span class="au-status-pill au-status-pill--neutral">已注册</span>
              </span>
            </div>
          </div>
          <button type="button" class="au-primary" data-act="iv-go-login"><span>${h?"登录并开通":"登录并加入"}</span></button>
        `}}const Te=h?`<b>${n(b.organizationName)}</b>已审核通过，设置密码后即以机构管理员身份开通。<span class="au-lead-meta">有效期至 ${n(b.expiresAt)}</span>`:`${n(b.inviterName||"机构管理员")}邀请你以${n(b.roleLabel||"成员")}身份加入<b>${n(b.organizationName)}</b>。<span class="au-lead-meta">有效期至 ${n(b.expiresAt)}</span>`,Ye=h?"完成开通":"注册并加入",st=ma(b),pt=h?`
        <div class="au-field">
          <div class="au-lab">
            <span class="au-lab-t">管理员账户</span>
            <span class="au-lab-status">${Ui}<span>已核验</span></span>
          </div>
          <div class="au-verified-card">
            <div class="au-verified-row">
              <span class="au-verified-k">${b.targetChannel==="phone"?"手机号码":"电子邮箱"}</span>
              <span class="au-verified-v">${n(pe)}</span>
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
            <span class="au-lab-t">${ce}</span>
            <span class="au-lab-status">${Ui}<span>已核验</span></span>
          </div>
          <div class="au-locked-card">
            <span class="au-locked-val">${n(pe)}</span>
          </div>
        </div>`,tt=st?(()=>{const he=st==="phone",at=he?"手机号码":"电子邮箱",et=he?"用于新设备登录、敏感操作与重置密码时的身份验证。":"机构管理员须绑定电子邮箱，用于接收订单、续费与安全通知。",rt=he?"短信验证码":"邮件验证码",gt=he?"请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。":"请确认电子邮箱无误并检查垃圾邮件箱；如仍未收到，可点击页脚「联系我们」获取协助。";return`
            <div class="au-field ${F.iv_sec?"bad":""}" data-f="iv_sec">
              <div class="au-lab">
                <span class="au-lab-group">
                  <label for="au-iv_sec">${at}</label>
                  ${Un("au-iv-sec-info",`${at}说明`,[et])}
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_sec" name="iv_sec" class="au-in has-code-btn" type="${he?"tel":"email"}" inputmode="${he?"tel":"email"}" autocomplete="${he?"tel":"email"}" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(Y)}" aria-invalid="${F.iv_sec?"true":"false"}" />
                <button type="button" class="au-suffix au-getcode" data-act="iv-send-sec" ${V>0?"disabled":""}>
                  ${V>0?`${V} 秒后重发`:oe?"重新获取":"获取验证码"}
                </button>
              </div>
              <p class="au-err" id="au-iv_sec-err" aria-live="polite">${n(F.iv_sec??"")}</p>
              <p class="au-hint" id="au-iv_sec-hint" role="status" aria-live="polite">${oe?`验证码已发送至 ${n(oe)}`:""}</p>
            </div>

            <div class="au-field ${F.iv_seccode?"bad":""}" data-f="iv_seccode">
              <div class="au-lab">
                <label for="au-iv_seccode">${rt}</label>
                <span data-role="iv-novcode-wrap" ${oe?"":"hidden"}>
                  <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-iv-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-iv-novcode-pop"><span>收不到验证码？</span></button>
                  <span id="au-iv-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
                    <span class="ws-info-text">${gt}</span>
                  </span>
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_seccode" name="iv_seccode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(Q)}" aria-invalid="${F.iv_seccode?"true":"false"}" />
              </div>
              <p class="au-err" id="au-iv_seccode-err" aria-live="polite">${n(F.iv_seccode??"")}</p>
            </div>
          `})():"";return{title:`${J} ｜ PACOM Station`,bodyHtml:`
        <h1 class="au-h1">${J}</h1>
        <p class="au-lead">${Te}</p>
        <form class="au-reg-form" data-reg-form="invite" novalidate>
          <fieldset ${Ge?"disabled":""}>
            ${pt}

            <div class="au-field ${F.iv_name?"bad":""}" data-f="iv_name">
              <div class="au-lab"><label for="au-iv_name">姓名</label></div>
              <div class="au-ctl">
                <input id="au-iv_name" name="iv_name" class="au-in" type="text" autocomplete="name" value="${n(K)}" aria-invalid="${F.iv_name?"true":"false"}" />
              </div>
              <p class="au-err" id="au-iv_name-err" aria-live="polite">${n(F.iv_name??"")}</p>
            </div>

            ${tt}

            <div class="au-field ${F.iv_pwd?"bad":""}" data-f="iv_pwd">
              <div class="au-lab">
                <span class="au-lab-group">
                  <label for="au-iv_pwd">设置密码</label>
                  ${Un("au-iv-pwd-info","设置密码说明",Qs)}
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_pwd" name="iv_pwd" class="au-in has-suffix" type="${ue?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(Le)}" aria-invalid="${F.iv_pwd?"true":"false"}" />
                <button type="button" class="au-suffix au-eye" data-act="iv-toggle-eye" aria-controls="au-iv_pwd" aria-label="${ue?"隐藏密码":"显示密码"}">
                  ${ue?tn:en}
                </button>
              </div>
              <p class="au-err" id="au-iv_pwd-err" aria-live="polite">${n(F.iv_pwd??"")}</p>
            </div>

            ${wt("au-iv_consent","iv_consent",je,"iv_consent")}

            <div class="au-ferr" id="au-reg-ferr" role="alert" ${ae?"":"hidden"}>
              ${Ja}
              <span data-role="ferr-text">${n(ae)}</span>
            </div>

            <button type="submit" class="au-primary" ${Ge?"disabled":""}>
              ${Ge?`<span class="au-spinner" aria-hidden="true"></span><span>${h?"正在开通…":"正在提交…"}</span>`:`<span>${Ye}</span>`}
            </button>
          </fieldset>
        </form>
      `}}function ht(){e.querySelector('[data-act="iv-retry"]')?.addEventListener("click",()=>{X(!0)}),e.querySelector('[data-act="iv-back-ws"]')?.addEventListener("click",()=>{T(),a.onBackToWorkspace?a.onBackToWorkspace():a.onBackToLogin()}),e.querySelector('[data-act="iv-go-login"]')?.addEventListener("click",()=>{if(!L)return;const tt=`#invite?token=${encodeURIComponent(L.token)}`,he=L.kind==="owner"?`登录后即可开通${L.organizationName}`:`登录后即可加入${L.organizationName}`;T(),a.onGoLoginForInvite?a.onGoLoginForInvite(L.targetValue,he,tt):a.onBackToLogin()}),e.querySelector('[data-act="iv-switch-account"]')?.addEventListener("click",()=>{if(!L)return;const tt=`#invite?token=${encodeURIComponent(L.token)}`,at=`请使用 ${Qa(L.targetValue)} 登录以${L.kind==="owner"?"开通机构":"接受邀请"}`;T(),a.onSwitchAccountForInvite?a.onSwitchAccountForInvite(tt,at):a.onBackToLogin()}),e.querySelector('[data-act="iv-confirm-join"]')?.addEventListener("click",async()=>{if(!(Ge||!L)){Ge=!0,ae="",ie();try{const tt=await t.acceptInvitation({token:L.token});if(o)return;T(),a.onAuthenticated(tt)}catch(tt){if(o)return;Ge=!1,ae=tt instanceof Error?tt.message:"暂时无法确认加入，请稍后再试。",ie()}}});const b=e.querySelector('form[data-reg-form="invite"]');if(!b||!L)return;const h=e.querySelector("#au-iv_name"),J=e.querySelector("#au-iv_sec"),ce=e.querySelector("#au-iv_seccode"),pe=e.querySelector("#au-iv_pwd"),Te=e.querySelector("#au-iv_consent"),Ye=L.kind==="owner",st=Ye?"完成开通":"注册并加入",pt=ma(L);h?.addEventListener("input",()=>{K=h.value,(F.iv_name||ae)&&(delete F.iv_name,ae="",Ue("iv_name"),ze())}),J?.addEventListener("input",()=>{if(Y=J.value,ve+=1,oe||V>0){oe="",E();const tt=e.querySelector("#au-iv_sec-hint");tt&&(tt.textContent="");const he=e.querySelector('[data-role="iv-novcode-wrap"]');he&&(he.hidden=!0),ot.close();const at=e.querySelector('[data-act="iv-send-sec"]');at&&(at.disabled=!1,at.textContent="获取验证码")}(F.iv_sec||ae)&&(delete F.iv_sec,ae="",Ue("iv_sec"),ze())}),ce?.addEventListener("input",()=>{Q=ce.value.replace(/\D/g,"").slice(0,6),ce.value=Q,(F.iv_seccode||ae)&&(delete F.iv_seccode,ae="",Ue("iv_seccode"),ze())}),pe?.addEventListener("input",()=>{Le=pe.value,(F.iv_pwd||ae)&&(delete F.iv_pwd,ae="",Ue("iv_pwd"),ze())}),Te?.addEventListener("change",()=>{je=Te.checked,je&&F.iv_consent&&(delete F.iv_consent,Ue("iv_consent"))}),e.querySelector('[data-act="iv-send-sec"]')?.addEventListener("click",tt=>{if(!pt)return;const he=pt==="phone"?Na(Y):Wn(Y)?"":"请输入有效的电子邮箱";if(he){F.iv_sec=he,Ue("iv_sec"),J?.focus({preventScroll:!0});return}if(!je){d=()=>{je=!0,Te&&(Te.checked=!0),delete F.iv_consent,Ue("iv_consent"),Bt(pt)},ft("consent_ask",tt.currentTarget);return}Bt(pt)}),e.querySelector('[data-act="iv-toggle-eye"]')?.addEventListener("click",tt=>{ue=!ue;const he=tt.currentTarget;if(pe){const at=pe.selectionStart,et=pe.selectionEnd;pe.type=ue?"text":"password",pe.focus({preventScroll:!0}),at!==null&&et!==null&&pe.setSelectionRange(at,et)}he.setAttribute("aria-label",ue?"隐藏密码":"显示密码"),he.innerHTML=ue?tn:en}),b.addEventListener("submit",async tt=>{if(tt.preventDefault(),Ge||!L)return;if(F={},ae="",K.trim()?qa(K.trim())>On&&(F.iv_name=`姓名不超过 ${On} 个字`):F.iv_name="请输入姓名",pt){const et=pt==="phone"?Na(Y):Wn(Y)?"":"请输入有效的电子邮箱";et&&(F.iv_sec=et),/^\d{6}$/.test(Q.trim())||(F.iv_seccode=pt==="phone"?"请输入 6 位短信验证码":"请输入 6 位邮件验证码")}const he=ei(Le);he&&(F.iv_pwd=he),je||(F.iv_consent=Hs);const at=pt?["iv_name","iv_sec","iv_seccode","iv_pwd","iv_consent"]:["iv_name","iv_pwd","iv_consent"];for(const et of at)Ue(et);if(ze(),Object.keys(F).length>0){const et=Object.keys(F)[0];e.querySelector(`#au-${et}`)?.focus({preventScroll:!0});return}Ge=!0,ct(Ye?"正在开通…":"正在提交…",st);try{const et=await t.acceptInvitation({token:L.token,displayName:K.trim(),password:Le,consentAcceptedAt:new Date().toISOString(),...pt?{secondaryContact:Rt(Y),secondaryVerificationCode:Q.trim()}:{}});if(o)return;T(),a.onAuthenticated(et)}catch(et){if(o)return;Ge=!1,ae=et instanceof Error?et.message:"暂时无法完成激活，请稍后再试。",ct(Ye?"正在开通…":"正在提交…",st),ze()}})}function H(b){b.querySelectorAll('[data-act="back-login"]').forEach(h=>{h.addEventListener("click",()=>{T(),a.onBackToLogin()})})}function be(b){return`<div class="au-logo">${Nl}</div>${b}`}function ie(){x?.(),x=null,ot.close();let b="";if(c||v){const h=Fa();document.title=h.title,b=h.bodyHtml}else if(f){const h=ea();document.title=h.title,b=h.bodyHtml}else document.title="注册 ｜ PACOM Station",b=`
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
            <main class="au-group">${be(b)}</main>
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
    `,H(e),e.querySelectorAll('[data-act="open-contact"]').forEach(h=>{h.addEventListener("click",J=>{ft("contact",J.currentTarget)})}),e.querySelector('[data-act="ask-withdraw"]')?.addEventListener("click",h=>{!c||!t.withdrawJoinApplication||y||ft("withdraw_confirm",h.currentTarget)}),e.querySelectorAll('[data-act="copy-receipt"]').forEach(h=>{h.addEventListener("click",()=>{const J=h.dataset.copyVal??"";J&&(navigator.clipboard?.writeText&&navigator.clipboard.writeText(J).catch(()=>{}),h.classList.add("is-copied"),h.setAttribute("aria-label","已复制申请单号"),h.innerHTML=Ul,Ie!==null&&window.clearTimeout(Ie),Ie=window.setTimeout(()=>{Ie=null,h.classList.remove("is-copied"),h.setAttribute("aria-label","复制申请单号"),h.innerHTML=$o},1800))})}),!c&&!v&&!f?(e.querySelectorAll('[data-act="switch-reg-tab"]').forEach(h=>{h.addEventListener("click",()=>{const J=h.dataset.tab;J&&Vt(J,!1)}),h.addEventListener("keydown",J=>{const ce=Ba.indexOf(s);J.key==="ArrowRight"?(J.preventDefault(),Vt(Ba[(ce+1)%Ba.length],!0)):J.key==="ArrowLeft"?(J.preventDefault(),Vt(Ba[(ce-1+Ba.length)%Ba.length],!0)):J.key==="Home"?(J.preventDefault(),Vt(Ba[0],!0)):J.key==="End"&&(J.preventDefault(),Vt(Ba[Ba.length-1],!0))})}),Pt(),Yn(e)):f&&!S&&ht(),x=Kl(e)}function le(){const b=e.querySelector("main.au-group");if(!b)return;const h=ea();document.title=h.title,b.innerHTML=be(h.bodyHtml),H(b),S||ht()}async function X(b=!1){if(!(o||S)){S=!0,L=null,_=null,b?le():ie();try{const h=await t.getInvitationPreview(I);if(o)return;Wd(h,I)?(L=h,K=h.prefillName??""):_="temporary"}catch(h){if(o)return;if(!t.authCapabilities.has("invitation"))_="unavailable";else{const J=h&&typeof h=="object"&&"status"in h?h.status:void 0,ce=h&&typeof h=="object"&&"code"in h?h.code:void 0;_=J===410||J===404&&ce==="NOT_FOUND"?"invalid":"temporary"}}if(S=!1,le(),!(l||e.querySelector("footer")?.contains(document.activeElement))){if(!p&&L?.status==="pending"&&!L.accountExists){const h=ma(L),J=K.trim()?h?"#au-iv_sec":"#au-iv_pwd":"#au-iv_name";e.querySelector(J)?.focus({preventScroll:!0})}else if(b){const h=e.querySelector('[data-act="iv-retry"]')??e.querySelector("main h1");h?.tagName==="H1"&&(h.tabIndex=-1),h?.focus({preventScroll:!0})}}}}f&&I&&!c&&!v?X():(ie(),!f&&!c&&!v&&Ne.replace(/\D/g,"").length===9&&(Jt(Ne),e.querySelector("#au-jn_name")?.focus({preventScroll:!0})))}function ap(e){const t=e.replace(/^#\/?/,"").split("?")[0]??"";return t==="login"||t==="register"||t==="join"||t==="apply"||t==="invite"}function np(e){const t=e.replace(/^#\/?/,""),[a="",o=""]=t.split("?"),s=new URLSearchParams(o);if(a==="invite")return{kind:"invite",inviteToken:(s.get("token")??"").trim()};if(a==="register"||a==="join"||a==="apply"){const l=s.get("tab");return{kind:"register",initialMode:a==="apply"||l==="apply"?"apply":"join",prefillCode:s.get("code")??void 0}}return{kind:"login"}}export{is as A,Br as F,zr as P,Ha as a,Yd as b,Jd as c,ep as d,Qd as e,Xd as f,_e as g,Xa as h,ap as i,Gd as j,Pr as k,Di as l,tp as m,np as p,El as r,on as s,Kd as u,na as w};
