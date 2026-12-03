import{P as $l,j as Ci,R as mo,n as In,e as Kn,h as Er,B as Xt,k as Lr,M as bo,z as Cr,a as Us,b as qr,g as Ar}from"./contracts-BmByTsdO.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const i of r.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&o(i)}).observe(document,{childList:!0,subtree:!0});function a(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function o(s){if(s.ep)return;s.ep=!0;const r=a(s);fetch(s.href,r)}})();const os={"sms-login":"短信登录尚未接通，请使用密码登录。","password-reset":"找回密码尚未接通。","register-join":"申请加入机构尚未接通。","org-application":"申请开通机构尚未接通。",invitation:"邀请加入尚未接通。"},Mr="密码登录尚未接通。",Fr=[["password-email","电子邮箱"],["password-phone","手机号码"],["password-username","用户名"]];function _r(e){const t=Fr.filter(([a])=>e.has(a)).map(([,a])=>a);return t.length<=1?t[0]:t.slice(0,-1).join("、")+"或"+t.at(-1)}const Dr=new Set($l.filter(e=>e!=="password-username"));function Od(e){const t=e.get("X-PACOM-Auth-Capabilities");if(t===null)return e.get("X-PACOM-Auth-Profile")==="cloud-password"?new Set(["password-email","password-username"]):Dr;const a=new Set(t.split(",").map(o=>o.trim()));return new Set($l.filter(o=>a.has(o)))}let Vs;function Nd(e){Vs=e}const oa={get persistent(){return Vs?.persistent??globalThis.localStorage},get tab(){return Vs?.tab??globalThis.sessionStorage}};function Ka(e,t,a){const o=e.floors.find(r=>r.id===a),s=o&&e.buildings.find(r=>r.id===o.buildingId);return!!s&&!t.allowedZoneIds?.length&&t.allowedFloorIds.includes(a)&&t.allowedBuildingIds.includes(s.id)&&t.allowedProjectIds.includes(s.projectId)}function wl(e){const t=e.filter(a=>a.hardwareBinding).length;return t?`仍有 ${e.length} 台登记设备，其中 ${t} 台已绑定。请先解绑，再移除登记设备。`:e.length?`仍有 ${e.length} 台登记设备，移除设备后可删除。`:""}function ga(e){const t=typeof e=="object"&&e!==null&&"status"in e?e.status:void 0,a=typeof e=="object"&&e!==null&&"code"in e?String(e.code??""):"",o=e instanceof Error?e.message:String(e),s=o.replace(/^\s*(?:400|401|403|404|409|500)\s+[A-Z_]+:\s*/i,"").trim()||o;return typeof t=="number"?{status:t===403?"forbidden":"error",detail:s}:{status:a.toUpperCase()==="FORBIDDEN"||/^403\b|\bFORBIDDEN\b|无权/i.test(o)?"forbidden":"error",detail:s}}function ka(e,t,a){const o=a.allowedZoneIds?.length?new Set(a.allowedZoneIds):null;return e.filter(s=>!(s.floorId!==t||o&&(!s.logicalZoneId||!o.has(s.logicalZoneId))))}function ti(e,t,a,o,s){if(!t.allowedFloorIds.includes(e))return{alarms:[],orders:[]};const r=!!t.allowedZoneIds?.length,i=new Set(ka(a,e,t).map(v=>v.id)),p=o.filter(v=>v.floorId===e&&(!r||i.has(v.deviceId))),h=new Set(p.map(v=>v.id));return{alarms:p,orders:s.filter(v=>v.floorId===e&&(!r||(v.deviceId?i.has(v.deviceId):!!(v.alarmId&&h.has(v.alarmId)))))}}function Na(e,t){const a=e.projects.filter(v=>t.allowedProjectIds.includes(v.id)),o=new Set(a.map(v=>v.id)),s=e.buildings.filter(v=>o.has(v.projectId)&&t.allowedBuildingIds.includes(v.id)),r=new Set(s.map(v=>v.id)),i=e.floors.filter(v=>r.has(v.buildingId)&&t.allowedFloorIds.includes(v.id)),p=new Set(i.map(v=>v.id)),h=e.zones.filter(v=>p.has(v.floorId)&&(!t.allowedZoneIds?.length||t.allowedZoneIds.includes(v.id)));return{projects:a,buildings:s,floors:i,zones:h}}function n(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}const Tr={"building-2":'<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>',"chart-column":'<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',"triangle-alert":'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',sparkles:'<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/>',"settings-2":'<path d="M20 7h-9"/><path d="M14 17H5"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/>',network:'<rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',"chevrons-up-down":'<path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',"chevron-left":'<path d="m15 18-6-6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',plus:'<path d="M5 12h14"/><path d="M12 5v14"/>',minus:'<path d="M5 12h14"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',"refresh-cw":'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',"arrow-left":'<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',star:'<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',check:'<path d="M20 6 9 17l-5-5"/>',menu:'<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',settings:'<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',"log-out":'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>',"panel-left":'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/>',"layout-dashboard":'<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',layers:'<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',"map-pin":'<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',list:'<path d="M3 12h.01"/><path d="M3 18h.01"/><path d="M3 6h.01"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M8 6h13"/>',"folder-kanban":'<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/><path d="M8 10v4"/><path d="M12 10v2"/><path d="M16 10v6"/>',waypoints:'<circle cx="12" cy="4.5" r="2.5"/><path d="m10.2 6.3-3.9 3.9"/><circle cx="4.5" cy="12" r="2.5"/><path d="M7 12h10"/><circle cx="19.5" cy="12" r="2.5"/><path d="m13.8 17.7 3.9-3.9"/><circle cx="12" cy="19.5" r="2.5"/>',plug:'<path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/>',calendar:'<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',zap:'<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',"shield-check":'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',"key-round":'<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',"more-horizontal":'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',pencil:'<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',"trash-2":'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>',upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',"clipboard-check":'<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>'};function zr(e){return e>=20?"1.5":e>=16?"1.75":e>=14?"2":"2.25"}function Ae(e,t=16,a=""){const o=zr(t);return`<svg${a?` class="${a}"`:""} width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${o}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;">${Tr[e]}</svg>`}const us="pacom.web.spaceScope.v1";function Rr(){try{if(oa.tab){const e=oa.tab.getItem(us);if(e){const t=JSON.parse(e);if(t&&typeof t=="object"&&"level"in t)return t}}}catch{}return{level:"all-projects"}}let ss;function on(){return ss??=Rr()}function an(e){ss=e;try{oa.tab&&oa.tab.setItem(us,JSON.stringify(e))}catch{}return ss}function Pr(){try{return!!oa.tab.getItem(us)}catch{return!1}}function qi(){ss={level:"all-projects"};try{oa.tab&&oa.tab.removeItem(us)}catch{}}function Ai(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面"))return 999;const a=t.match(/(-?\d+)/);if(!a)return 0;const o=Number(a[1]);return t.startsWith("B")?-Math.abs(o):o}function Sl(e){if(e==="all")return{level:"all-projects"};const t=e.split(":");return t[0]==="project"&&t[1]?{level:"project",projectId:t[1]}:t[0]==="building"&&t[1]&&t[2]?{level:"building",projectId:t[1],buildingId:t[2]}:t[0]==="floor"&&t[1]&&t[2]&&t[3]?{level:"floor",projectId:t[1],buildingId:t[2],floorId:t[3]}:{level:"all-projects"}}function ca(e){switch(e.level){case"all-projects":return"all";case"project":return"project:"+e.projectId;case"building":return["building",e.projectId,e.buildingId].join(":");case"floor":return["floor",e.projectId,e.buildingId,e.floorId].join(":")}}function Br(e){const t=Na(e.tree,e.session.scope),a=e.maxGranularity??"floor",o=t.projects.map(g=>({key:"project:"+g.id,names:[g.name],level:"project"})),s=new Map(t.projects.map(g=>[g.id,g.name])),r=new Map(t.buildings.map(g=>[g.id,{key:["building",g.projectId,g.id].join(":"),names:[s.get(g.projectId),g.name],parent:"project:"+g.projectId,level:"building"}])),i=new Set(e.alarmFloorIds),p=a==="floor"?[...t.floors].sort((g,k)=>Ai(k.name)-Ai(g.name)).map(g=>{const k=r.get(g.buildingId);return{key:"floor:"+k.key.slice(9)+":"+g.id,names:[...k.names,g.name],parent:k.key,level:"floor",alarm:i.has(g.id)}}):[],h={key:"all",level:"all",names:["全部项目"]},v=[h,...o,...a==="project"?[]:r.values(),...p],c=new Map(v.map(g=>[g.key,g])),b=e.scope??on();let S=ca(b);return a==="project"&&b.level!=="all-projects"&&(S="project:"+b.projectId),a==="building"&&b.level==="floor"&&(S=["building",b.projectId,b.buildingId].join(":")),{choices:v,byKey:c,selected:c.get(S)??h,granularity:a,projectCount:o.length}}function Or(e){const t=e.selected,a=t.parent?e.byKey.get(t.parent):void 0,o=t.level==="project"?t.key:t.level==="building"?t.parent:a?.parent,s=t.level==="building"?t.key:t.level==="floor"?t.parent:"";return{project:o||e.choices.find(r=>r.level==="project")?.key||"",building:s||e.choices.find(r=>r.level==="building"&&r.parent===(o||e.choices[1]?.key))?.key||"",column:t.level==="all"?"project":t.level,query:""}}function xl(e,t){const{choices:a,selected:o,granularity:s,byKey:r}=e;function i(g,k=!1,I=g.names.at(-1),f=""){const u=g.key===o.key&&!k,y=k&&(t.building===g.key||t.project===g.key);return`<button type="button" class="pacom-space-pop-item${u?" is-active":""}" ${k?"data-space-browse":"data-global-space-pick"}="${n(g.key)}"
      ${k?'aria-label="'+n("浏览"+I+"下级空间")+'"':'aria-current="'+u+'"'} ${y?'data-preview="true"':""}>
      <span class="pacom-space-choice-copy"><span>${n(I)}${g.alarm?'<i class="pacom-elev-dot" aria-label="有告警"></i>':""}</span>${f?"<small>"+n(f)+"</small>":""}</span>
      ${u?Ae("check",16):k?Ae("chevron-right",16):""}</button>`}const p=g=>g.normalize("NFKC").toLowerCase().trim(),h=p(t.query).split(/[\s/|｜]+/u).filter(Boolean);if(h.length){const g=a.filter(I=>h.every(f=>p(I.names.join(" ")).includes(f))),k=I=>h.includes(p(I.names.at(-1)))?0:1;return g.sort((I,f)=>k(I)-k(f)),`<div class="pacom-space-pop-col" data-search-results><span class="pacom-space-pop-label" role="status">${g.length?g.length+" 个结果":s==="project"?"未找到匹配项目":"未找到匹配空间"}</span>
      ${g.map(I=>i(I,!1,I.names.at(-1),I.names.slice(0,-1).join(" / "))).join("")}
      ${g.length?"":'<button type="button" class="pacom-btn" data-clear-space-search>清除搜索</button>'}</div>`}function v(g,k,I,f){return`<div class="pacom-space-pop-col" data-space-column="${g}" ${t.column===g?"data-shown":""}>
      ${f?`<button type="button" class="pacom-space-back" data-space-back="${f}" aria-label="返回上一级">${Ae("chevron-left",14)} 返回</button>`:""}
      <span class="pacom-space-pop-label" role="heading" aria-level="2">${n(k)}</span>${I}</div>`}const c=a[0],b=[v("project","项目",i(c)+a.filter(g=>g.level==="project").map(g=>i(g,s!=="project")).join(""))],S=r.get(t.project);if(S&&s!=="project"){const g=a.filter(I=>I.level==="building"&&I.parent===S.key);b.push(v("building",S.names[0]+" / 楼宇",i(S,!1,"选择整个项目")+g.map(I=>i(I,s==="floor")).join(""),"project"));const k=r.get(t.building);s==="floor"&&k?.parent===S.key&&b.push(v("floor",k.names.at(-1)+" / 楼层",i(k,!1,"选择整栋")+a.filter(I=>I.parent===k.key).map(I=>i(I)).join(""),"building"))}return b.join("")}function Nr(e,t,a){if(!t.projectCount)return"";const o=t.selected.names,s=o.join(" / "),r=o.map((p,h)=>h<o.length-1?`<span class="pacom-path-muted">${n(p)}</span>`:n(p)).join(" ｜ "),i=t.granularity==="project"?"搜索项目":t.granularity==="building"?"搜索项目或楼宇":"搜索项目、楼宇或楼层";return`${e.placement==="content"?"":'<span class="pacom-title-slash" aria-hidden="true">/</span>'}
    <div class="pacom-path-wrap" data-role="global-space-wrap">
      <button type="button" class="pacom-path-trigger" data-global-space-toggle="1" aria-expanded="${e.isOpen}" aria-haspopup="dialog" aria-label="查看范围，${n(s)}" title="${n(s)}">
        <span>${r}</span>${Ae("chevron-down",16)}</button>
      ${e.isOpen?`<div popover="manual" class="pacom-space-popover pacom-path-popover" role="dialog" aria-label="${t.granularity==="project"?"切换项目":"切换空间"}" data-role="global-space-pop">
        <div class="pacom-space-pop-head">${Ae("search",16)}<input name="globalSpaceSearch" autocomplete="off" data-global-space-search aria-label="${i}" placeholder="${i}" value="${n(a.query)}">
          <button type="button" class="pacom-space-close" data-close-space aria-label="关闭">${Ae("x",16)}</button></div>
        <div class="pacom-space-pop-cols">${xl(t,a)}</div></div>`:""}
    </div>`}function Xn(){let e,t,a=!1,o=!1,s=!1,r,i,p="",h;const v=new Map;let c,b=!1,S;return{deferWhileComposing(g){return!b||!i?.isConnected?!1:(S=g,!0)},render(g){c?.abort(),r=void 0,b=!1,S=void 0;const k=typeof document>"u"?null:document.activeElement,I=a&&g.isOpen?i:void 0;if(v.clear(),I?.querySelectorAll(".pacom-space-pop-col").forEach(f=>v.set(f.dataset.spaceColumn??"results",f.scrollTop)),p="",k&&I?.contains(k)){const f=["data-global-space-pick","data-space-browse","data-space-back","data-close-space","data-clear-space-search","data-global-space-search"].find(u=>k.hasAttribute(u));p=f?"["+f+'="'+CSS.escape(k.getAttribute(f)??"")+'"]':"[data-global-space-search]"}return i=void 0,h=a&&g.isOpen&&typeof HTMLInputElement<"u"&&k instanceof HTMLInputElement&&k.hasAttribute("data-global-space-search")?[k.selectionStart??0,k.selectionEnd??0]:void 0,e=Br(g),(!a||!g.isOpen)&&(t=Or(e)),a=g.isOpen,Nr(g,e,t)},bind(g,k){const I=g.querySelector("button.pacom-path-trigger");o&&I&&(I.focus({preventScroll:!0}),o=!1),I?.addEventListener("click",G=>{G.stopPropagation(),s=G.detail===0,k.onToggle()});function f(G){const de=G.dataset.globalSpacePick;!de||!e?.byKey.has(de)||(o=a,r?.(!0),k.onPick(an(Sl(de))))}function u(G){G.querySelectorAll("[data-global-space-pick]").forEach(de=>{de.addEventListener("click",D=>{D.stopPropagation(),f(de)})})}if(u(g),!a||!I)return;const y=g.querySelector('[data-role="global-space-pop"]'),E=y?.querySelector("[data-global-space-search]"),B=y?.querySelector(".pacom-space-pop-cols");if(!y||!E||!B)return;i=y,y.toggleAttribute("data-keyboard-focus",s),c=new AbortController;const{signal:Y}=c;function X(){b=!1;const G=S;S=void 0,G&&queueMicrotask(()=>{g.isConnected&&G()})}function ae(G=!1){Y.aborted||(c?.abort(),r=void 0,a=!1,i=void 0,k.onDismiss(),X(),y.remove(),I.setAttribute("aria-expanded","false"),G&&I.focus({preventScroll:!0}))}r=ae,y.addEventListener("pointerdown",()=>{s=!1,y.removeAttribute("data-keyboard-focus")});function ee(){const G=I.getBoundingClientRect(),de=window.visualViewport,D=de?.width??innerWidth,C=de?.height??innerHeight,z=de?.offsetLeft??0,P=de?.offsetTop??0;if(G.bottom<=P||G.top>=P+C||G.right<=z||G.left>=z+D){ae();return}const W=Math.min(D-16,e.granularity==="floor"?640:e.granularity==="building"?480:Math.max(280,G.width)),ve=P+C-G.bottom-14,qe=G.top-P-14,ot=ve<220&&qe>ve,te=Math.max(0,ot?qe:ve);y.toggleAttribute("data-narrow",W<520),y.style.width=W+"px",y.style.maxHeight=te+"px",y.style.left=Math.max(z+8,Math.min(G.left,z+D-W-8))+"px",y.style.top=(ot?G.top-6-y.offsetHeight:G.bottom+6)+"px"}function H(G=!1){B.innerHTML=xl(e,t),u(B),ee(),G&&B.querySelector("[data-shown] .pacom-space-pop-item")?.focus()}y.showPopover?.(),ee();const oe=B.querySelector("[aria-current=true]"),ue=oe?.closest(".pacom-space-pop-col");!v.size&&oe&&ue&&oe.getClientRects().length&&(ue.scrollTop+=Math.max(0,oe.getBoundingClientRect().bottom-ue.getBoundingClientRect().bottom)),B.querySelectorAll(".pacom-space-pop-col").forEach(G=>{const de=v.get(G.dataset.spaceColumn??"results");de!==void 0&&(G.scrollTop=de)}),p&&(y.querySelector(p)??E).focus({preventScroll:!0}),h&&E.setSelectionRange(...h);function Ie(){!b&&t.query!==E.value&&(t.query=E.value,H())}E.addEventListener("compositionstart",()=>{b=!0}),E.addEventListener("compositionend",()=>{X(),Ie()}),E.addEventListener("input",Ie),y.addEventListener("click",G=>{G.stopPropagation();const de=G.target.closest("button");if(!de)return;if(de.hasAttribute("data-close-space"))return ae(!0);if(de.hasAttribute("data-clear-space-search")){E.value=t.query="",H(),E.focus();return}const D=de.dataset.spaceBack;if(D==="project"||D==="building"){t.column=D,H(!0);return}const C=e.byKey.get(de.dataset.spaceBrowse??"");if(C?.level==="project")t.project=C.key,t.building=e.choices.find(z=>z.parent===C.key)?.key??"",t.column="building";else if(C?.level==="building")t.building=C.key,t.column="floor";else return;H(!0)}),y.addEventListener("keydown",G=>{if(["Tab","ArrowDown","ArrowUp","Home","End"].includes(G.key)&&(s=!0,y.setAttribute("data-keyboard-focus","")),G.isComposing||G.keyCode===229)return;if(G.key==="Escape"){G.preventDefault(),G.stopPropagation(),ae(!0);return}if(!["ArrowDown","ArrowUp","Home","End"].includes(G.key)||G.target===E&&["Home","End"].includes(G.key))return;const D=[...(G.target.closest(".pacom-space-pop-col")??B).querySelectorAll(".pacom-space-pop-item")].filter(W=>W.getClientRects().length);if(!D.length)return;G.preventDefault();const C=D.indexOf(document.activeElement),z=D.length-1,P=G.key==="Home"?0:G.key==="End"?z:G.key==="ArrowDown"?Math.min(z,C+1):C<0?z:Math.max(0,C-1);D[P]?.focus()});const fe=G=>{G.target instanceof Node&&!y.contains(G.target)&&!I.contains(G.target)&&ae()};document.addEventListener("focusin",fe,{signal:Y}),document.addEventListener("pointerdown",fe,{capture:!0,signal:Y}),window.addEventListener("resize",ee,{signal:Y}),window.visualViewport?.addEventListener("resize",ee,{signal:Y}),window.visualViewport?.addEventListener("scroll",ee,{signal:Y}),document.addEventListener("scroll",G=>{y.contains(G.target)||ee()},{capture:!0,signal:Y});const xe=new IntersectionObserver(G=>{G.some(de=>!de.isIntersecting)&&ae()});xe.observe(I);const Pe=new MutationObserver(()=>{y.isConnected||c?.abort()});Pe.observe(g.ownerDocument.body,{childList:!0,subtree:!0}),Y.addEventListener("abort",()=>{Pe.disconnect(),xe.disconnect()},{once:!0})}}}function Ur(e){const t=new Map,a=2e3,o=()=>t.clear(),s=(i,p)=>{const h=t.get(i);if(h&&h.expiresAt>Date.now())return h.promise;const v={promise:p(),expiresAt:1/0};return t.set(i,v),v.promise.then(()=>{v.expiresAt=Date.now()+a},()=>{t.get(i)===v&&t.delete(i)}),v.promise};return{adapter:new Proxy(e,{get(i,p,h){if(p==="subscribeFloorEvents")return(c,b,S,g)=>i.subscribeFloorEvents(c,k=>((k.type==="telemetry.updated"||k.type==="device.connectivity")&&t.delete(`getFloorDevices:${c}`),k.type==="alarm.changed"&&(t.delete(`listAlarms:${c}`),t.delete(`listWorkOrders:${c}`)),b(k)),()=>{t.delete(`getFloorDevices:${c}`),t.delete(`listAlarms:${c}`),t.delete(`listWorkOrders:${c}`),S?.()},g);if(p==="getSpatialTree")return()=>s("getSpatialTree",()=>i.getSpatialTree());if(p==="getFloorDevices")return c=>s(`getFloorDevices:${c}`,()=>i.getFloorDevices(c));if(p==="listAlarms")return c=>s(`listAlarms:${c}`,()=>i.listAlarms(c));if(p==="listWorkOrders")return c=>s(`listWorkOrders:${c}`,()=>i.listWorkOrders(c));const v=Reflect.get(i,p,h);if(typeof v=="function"){const c=String(p),b=c.startsWith("get")||c.startsWith("list")||c.startsWith("subscribe")||c.startsWith("preview");return(...S)=>{b||o();const g=v.apply(i,S);return!b&&g instanceof Promise?g.finally(o):g}}return v}}),clear:o}}const So=new WeakMap;function is(e,t){const a=document.activeElement,o=a&&So.get(a);return!o||!e.contains(a)?!1:(o.redraw=t,!0)}function kl(e){const t=So.get(e);So.delete(e),t?.redraw&&queueMicrotask(()=>{e.isConnected&&t.redraw?.()})}function Vr(e){if(e){e.addEventListener("pointerdown",()=>{So.set(e,{})});for(const t of["pointerup","pointercancel","lostpointercapture","blur"])e.addEventListener(t,()=>{setTimeout(()=>kl(e),0)})}}function Ba(e,t){if(!e)return;let a=!1,o;const s=r=>{a||r.isComposing||o===e.value||(o=e.value,t(r))};e.addEventListener("compositionstart",()=>{a=!0,So.set(e,{})}),e.addEventListener("compositionend",r=>{a=!1,kl(e),s(r)}),e.addEventListener("input",s)}const Il=".pacom-tabs, .au-mode-seg, .dep-rail-list, .pacom-dock-modes",Hr=[[0,0],[40,.0859],[50,.1482],[60,.2198],[70,.3395],[80,.4408],[90,.5707],[100,.6652],[110,.7499],[120,.7996],[140,.872],[160,.9095],[180,.9364],[220,.9684],[280,.9916],[365,1]],Mi=365,Wr=':scope > button:is([aria-selected="true"],[aria-pressed="true"])';function jl(e,t){const a=e.getBoundingClientRect(),o=t.getBoundingClientRect();return{x:a.left-o.left+t.scrollLeft,y:a.top-o.top+t.scrollTop,width:a.width,height:a.height}}function ls(e){return e.id||JSON.stringify(e.dataset)}function El(e){const t=new Map;for(const a of e.querySelectorAll(Il)){const o=a.getAttribute("aria-label"),s=a.querySelector(":scope > button > .pacom-pill-surface");if(!o||!s)continue;const r=document.activeElement;t.set(o,{surface:s,button:ls(s.parentElement),bounds:jl(s,a),focused:r instanceof HTMLButtonElement&&r.parentElement===a?ls(r):void 0,scrollLeft:a.scrollLeft})}return t}function Yn(e,t=El(e)){for(const a of e.querySelectorAll(Il)){const o=a.querySelector(Wr);if(!o)continue;const s=t.get(a.getAttribute("aria-label")??""),r=s?.surface??document.createElement("span");if(r.className="pacom-pill-surface",r.setAttribute("aria-hidden","true"),r.parentElement!==o&&o.prepend(r),s&&a.getAttribute("role")==="group"&&(a.scrollLeft=s.scrollLeft,s.focused&&[...a.querySelectorAll(":scope > button")].find(g=>ls(g)===s.focused)?.focus({preventScroll:!0})),!s||s.button===ls(o))continue;r.getAnimations?.().forEach(S=>S.cancel());const i=s.bounds,p=jl(r,a);if(!i.width||!p.width||!r.animate||window.matchMedia("(prefers-reduced-motion: reduce)").matches)continue;const h=i.x-p.x,v=i.y-p.y,c=p.width-i.width-h,b=p.height-i.height-v;r.animate(Hr.map(([S,g])=>({offset:S/Mi,left:h*(1-g)+"px",right:c*(1-g)+"px",top:v*(1-g)+"px",bottom:b*(1-g)+"px"})),{duration:Mi,composite:"add"})}}typeof customElements<"u"&&!customElements.get("pacom-workspace-body")&&customElements.define("pacom-workspace-body",class extends HTMLElement{resize;frame=0;wide=[];main;connectedCallback(){const e=this.querySelector("main");if(!e||typeof ResizeObserver>"u")return;this.main=e;const t=[...e.querySelectorAll(".pacom-table-wrap > table.pacom-table")].filter(o=>o.tHead);if(!t.length)return;const a=()=>{this.wide=[];for(const o of t){const s=o.parentElement,r=o.getBoundingClientRect().width>s.clientWidth+.5;if(s.dataset.tableWidth=r?"wide":"fit",r){const i=o.closest(".pacom-subnav-main"),p=i&&getComputedStyle(i).overflowY==="auto"?i:e;this.wide.push({table:o,pane:p})}else o.tHead.style.removeProperty("--table-head-shift")}this.positionHeads()};this.resize=new ResizeObserver(a);for(const o of t)this.resize.observe(o),this.resize.observe(o.parentElement);this.resize.observe(e),a(),e.addEventListener("scroll",this.onScroll,{capture:!0,passive:!0})}positionHeads(){const e=this.main.getBoundingClientRect().top+this.main.clientTop;for(const{table:t,pane:a}of this.wide){const o=t.getBoundingClientRect(),s=t.tHead,r=Math.max(e,a.getBoundingClientRect().top+a.clientTop),i=Math.max(0,Math.min(r-o.top,o.height-s.offsetHeight));s.style.setProperty("--table-head-shift",i+"px")}}onScroll=e=>{this.frame||!this.wide.length||e.target!==this.main&&!this.wide.some(({pane:t})=>t===e.target)||(this.frame=requestAnimationFrame(()=>{this.frame=0,this.positionHeads()}))};disconnectedCallback(){this.resize?.disconnect(),this.main?.removeEventListener("scroll",this.onScroll,!0),cancelAnimationFrame(this.frame)}});const Fi=".pacom-home-directory-body, .pacom-subnav-main, .pacom-subnav-layout .pacom-left-pane > .pacom-list, .pacom-table-wrap";function _i(e){if(e.dataset.scrollPane)return e.dataset.scrollPane;const t=e.querySelector(":scope > table > thead");return t?"table:"+t.textContent?.trim():e.className}function Zr(e,t){if(!e||e.dataset.scrollKey!==t)return;const a=e.scrollTop,o=new Map;for(const s of e.querySelectorAll(Fi))(s.scrollLeft||s.scrollTop)&&o.set(_i(s),{top:s.scrollTop,left:s.scrollLeft});return s=>{for(const r of s.querySelectorAll(Fi)){const i=o.get(_i(r));i&&r.scrollTo(i)}s.scrollTop=a}}const xa={home:"首页",analysis:"数据分析",alarms:"告警工单",scenes:"场景",settings:"运行设置",deployment:"系统部署",account:"机构与账户"};function La(e,t,a){const o=xa[t],s=JSON.stringify(a.scrollContext??[]),r=Zr(e.querySelector(`#${t}-content`),s),i=e.querySelector(`#${t}-content`)?El(e):new Map,p=document.activeElement,h=p?.closest('[role="tablist"]'),v=h&&e.contains(h)?{label:h.getAttribute("aria-label"),index:[...h.querySelectorAll(Ll)].indexOf(p)}:void 0,c=p?.closest(".pacom-unified-rail button[aria-current]")&&e.contains(p),b=t==="deployment"?"部署正文":o+"正文";e.innerHTML=`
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
          <main id="${t}-content" class="pacom-workspace-content" tabindex="-1" aria-label="${b}">
            ${a.menu?a.body:`<div class="pacom-page-layout">${a.body}</div>`}
          </main>
        </pacom-workspace-body>
        ${a.dock??""}
      </div>
    </div>
    ${a.dialogs??""}`;const S=e.querySelector(`#${t}-content`);S&&(S.dataset.scrollKey=s,r?.(S)),Gr(e,v),Yn(e,i);const g=e.querySelector(".pacom-unified-rail"),k=g?.querySelector('[aria-current="true"]');g?.addEventListener("focusin",I=>{I.target instanceof HTMLElement&&rs(g,I.target,!0)}),g&&k&&(c&&k.focus({preventScroll:!0}),rs(g,k,!0)),e.querySelector(".pacom-header-meta")?.dispatchEvent(new Event("pacom-workspace-header",{bubbles:!0}))}function rs(e,t,a=!1){const o=e.scrollWidth>e.clientWidth,s=a&&e.scrollHeight>e.clientHeight;if(!o&&!s)return;const r=e.getBoundingClientRect(),i=t.getBoundingClientRect(),p=a?parseFloat(getComputedStyle(e).paddingLeft):0,h=(v,c,b,S)=>v<b?v-b:Math.max(0,c-S);if(o){const v=r.left+e.clientLeft;e.scrollLeft+=h(i.left,i.right,v+p,v+e.clientWidth-p)}if(s){const v=r.top+e.clientTop;e.scrollTop+=h(i.top,i.bottom,v+p,v+e.clientHeight-p)}}const Ll='button[role="tab"]:not(:disabled)';function Gr(e,t){for(const a of e.querySelectorAll('[role="tablist"]')){const o=[...a.querySelectorAll(Ll)],s=h=>o.forEach(v=>{v.tabIndex=v===h?0:-1}),r=o.find(h=>h.getAttribute("aria-selected")==="true")??o[0],i=t&&t.index>=0&&t.label===a.getAttribute("aria-label"),p=i&&o[t.index]||r;s(p),p&&(i&&p.focus({preventScroll:!0}),rs(a,p)),a.addEventListener("focusout",h=>{(!(h.relatedTarget instanceof Node)||!a.contains(h.relatedTarget))&&s(o.find(v=>v.getAttribute("aria-selected")==="true")??r)}),a.addEventListener("keydown",h=>{const v=o.indexOf(h.target);if(v<0||h.altKey||h.ctrlKey||h.metaKey)return;let c;switch(h.key){case"ArrowLeft":c=(v+o.length-1)%o.length;break;case"ArrowRight":c=(v+1)%o.length;break;case"Home":c=0;break;case"End":c=o.length-1;break;default:return}h.preventDefault(),s(o[c]);const b=o[c];b&&(b.focus({preventScroll:!0}),rs(a,b))})}}const Ms=["org_admin","project_admin","operator","space_user"],Kr=[{module:"首页与设备控制",org_admin:{text:"机构全范围读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"授权范围读写",tone:"online"},space_user:{text:"授权空间可控",tone:"online"}},{module:"数据分析与报表导出",org_admin:{text:"查看与导出",tone:"online"},project_admin:{text:"查看与导出",tone:"online"},operator:{text:"查看与导出",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"告警工单与运维工单",org_admin:{text:"处置与派单",tone:"online"},project_admin:{text:"处置与派单",tone:"online"},operator:{text:"处置与派单",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"场景与快捷场景",org_admin:{text:"编排与执行",tone:"online"},project_admin:{text:"编排与执行",tone:"online"},operator:{text:"执行与编排",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"运行设置（日历/能耗/保护）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"系统部署（项目/设备/拓扑）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"成员管理与限时提权审批",org_admin:{text:"机构级管理与审批",tone:"accent"},project_admin:{text:"项目内管理与审批",tone:"accent"},operator:{text:"仅查看本人提权",tone:"neutral"},space_user:{text:"不可见",tone:"neutral"}},{module:"安全与操作审计日志（SR 6.1）",org_admin:{text:"只读查阅（防篡改）",tone:"accent"},project_admin:{text:"只读查阅（防篡改）",tone:"accent"},operator:{text:"无权访问",tone:"neutral"},space_user:{text:"无权访问",tone:"neutral"}}];function ut(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function Fs(e){return e?e.slice(0,16).replace("T"," "):"—"}function Oo(e){return e==="deployment"?"系统部署":"运行设置"}async function Yr(e,t,a,o,s){const r=a.scope.canManageMembers,i=a.scope.canGrantOverride,p=a.scope.canViewAuditLogs,h=i||a.role==="operator",v=a.scope.deploymentAccess==="project-directory",c=!v&&a.role!=="space_user";let b="profile";const S=t.mode==="live";let g=[],k=[],I=[],f={state:"loaded"},u={state:"loaded"},y={state:"loaded"};function E(Fe,K){const{status:F,detail:ge}=ga(Fe);return F==="forbidden"?{state:"forbidden",message:`无权查看${K}（403）`}:{state:"error",message:`${K}加载失败：${ge}`}}let B="",Y="all",X="all",ae="all",ee=!1,H=!1,oe="",ue=a.displayName,Ie=a.role==="org_admin"?"机构负责人":a.role==="project_admin"?"项目负责人":a.role==="operator"?"运行值守工程师":"园区空间用户",fe=S?"":"138-0013-8072",xe="",Pe="";const G={profile:{label:"个人资料",icon:"user",subtitle:"管理个人联系信息、查看当前角色与空间授权范围，以及本人正在生效的临时提权。"},members:{label:"成员管理",icon:"users",subtitle:"严格落实唯一账号与独立认证（SR 1.1），按 4 级角色与空间范围维护机构成员。"},roles:{label:"角色权限",icon:"shield-check",subtitle:"遵循 IEC 62443-3-3 与等保 2.0 最小权限原则，写权限与读权限严格隔离。"},overrides:{label:"限时提权",icon:"key-round",subtitle:"按 IEC 62443-3-3 SR 2.1 RE 3 为运营人员授予限时修改权，必须记录审批人与事由，到期自动收回。"},audit:{label:"审计日志",icon:"file-text",subtitle:"按 SR 6.1 仅授权管理员只读访问，防篡改记录所有登录、控制、配置变更与越权拦截事件。"}};async function de(Fe){const[K,F,ge,We]=await Promise.allSettled([Fe?t.getSession():Promise.resolve(null),c?t.listOrgMembers():Promise.resolve([]),h?t.listOverrides():Promise.resolve([]),p?t.listAuditLogs():Promise.resolve([])]);F.status==="fulfilled"?(g=F.value,f={state:"loaded"}):(g=[],f=E(F.reason,"成员列表")),ge.status==="fulfilled"?(k=ge.value,u={state:"loaded"}):(k=[],u=E(ge.reason,"限时提权记录")),We.status==="fulfilled"?(I=We.value,y={state:"loaded"}):(I=[],y=E(We.reason,"审计日志")),Fe&&K.status==="fulfilled"&&K.value&&(a=K.value,o(K.value))}async function D(){await de(!0),ce()}await de(!1);function C(){const Fe=["profile"];return c&&Fe.push("members","roles"),h&&Fe.push("overrides"),p&&Fe.push("audit"),`
      <nav class="pacom-unified-rail" aria-label="机构与账户菜单">
          ${Fe.map(K=>{const F=G[K],ge=K==="overrides"?k.filter(We=>We.status==="active").length:0;return`
                <button type="button" class="pacom-unified-item" aria-current="${b===K}" data-anav="${K}">
                  ${Ae(F.icon,16)}
                  <span>${F.label}</span>
                  ${ge>0?`<span class="pacom-badge pacom-badge--accent" style="margin-left:auto;">${ge}</span>`:""}
                </button>`}).join("")}
      </nav>
    `}function z(){return b==="members"&&r?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-invite="1">+ 邀请成员</button>':b==="overrides"&&i?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-grant="1">+ 授予限时提权</button>':b==="audit"?'<span class="pacom-badge pacom-badge--neutral">只读防篡改 ｜ SR 6.1</span>':""}function P(){const Fe=a.scope.activeOverrides.filter(F=>F.status==="active"),K=a.scope.allowedZoneIds?.length?`授权 ${a.scope.allowedFloorIds.length} 个楼层 ｜ ${a.scope.allowedZoneIds.length} 个指定功能区`:`授权 ${a.scope.allowedProjectIds.length} 个项目 ｜ ${a.scope.allowedBuildingIds.length} 栋楼宇 ｜ ${a.scope.allowedFloorIds.length} 个楼层`;return`
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">个人资料与联系方式</h2>
          <span class="pacom-badge pacom-badge--accent">${ut(a.roleLabel)}</span>
        </div>
        ${S?`<div class="pacom-settings-card" data-role="profile-readonly">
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
                    <input class="pacom-input" style="width:140px;" name="displayName" value="${ut(ue)}" aria-label="显示姓名" required />
                    <input class="pacom-input" style="width:170px;" name="jobTitle" value="${ut(Ie)}" aria-label="岗位职务" />
                  </div>
                </div>
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">告警接收手机号</span>
                    <span class="pacom-setting-desc">用于接收重要告警短信与审批通知</span>
                  </div>
                  <div class="pacom-setting-control">
                    <input class="pacom-input" style="width:170px;" name="phone" value="${ut(fe)}" placeholder="138-xxxx-xxxx" aria-label="手机号" />
                    <button type="submit" class="pacom-btn pacom-btn--primary">保存资料</button>
                  </div>
                </div>
              </form>`}
      </section>

      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">当前权限与空间范围</h2>
          <span class="pacom-row-sub">${ut(K)}</span>
        </div>
        <div class="pacom-settings-card">
          <div class="pacom-setting-row">
            <div class="pacom-setting-meta">
              <span class="pacom-setting-title">角色职责</span>
              <span class="pacom-setting-desc">${ut(v?"按云平台授权查看项目和空间目录。":Ci[a.role])}</span>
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
              ${v?`<span class="pacom-badge pacom-badge--neutral">项目资料：${a.scope.projectProfileWriteIds?.length?"可编辑 "+a.scope.projectProfileWriteIds.length+" 个项目的名称与说明":"只读"}</span>`:a.role==="space_user"?'<span class="pacom-badge pacom-badge--neutral">配置与管理模块：不可见</span>':`<span class="pacom-badge ${a.scope.canEditSettings?"pacom-badge--online":"pacom-badge--warning"}">运行设置：${a.scope.canEditSettings?"可改":"只读"}</span>
                     <span class="pacom-badge ${a.scope.canEditDeployment?"pacom-badge--online":"pacom-badge--warning"}">系统部署：${a.scope.canEditDeployment?"可改":"只读"}</span>`}
            </div>
          </div>
          ${Fe.length>0?Fe.map(F=>`
                    <div class="pacom-setting-row">
                      <div class="pacom-setting-meta">
                        <span class="pacom-setting-title">生效中的限时提权：${ut(Oo(F.module))}（${F.durationHours}h）</span>
                        <span class="pacom-setting-desc">审批人：${ut(F.approvedBy)} ｜ 到期时间：${ut(Fs(F.expiresAt))} ｜ 事由：${ut(F.reason)}</span>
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
    `}function W(){if(f.state!=="loaded")return`<div class="pacom-alert-banner" role="alert" data-role="members-load-error">${ut(f.message??"成员列表加载失败")}</div>`;const Fe=B.trim().toLowerCase(),K=g.filter(F=>Y!=="all"&&F.role!==Y?!1:Fe?`${F.displayName} ${F.email} ${F.roleLabel} ${F.scopeSummary}`.toLowerCase().includes(Fe):!0);return`
      <div class="pacom-log-toolbar">
        <div class="pacom-log-filters">
          <input class="pacom-input" name="memberSearch" style="width:240px;" data-member-search placeholder="搜索成员姓名或授权范围…" value="${ut(B)}" aria-label="搜索机构成员" />
          <select class="pacom-select" name="memberRoleFilter" data-role-filter aria-label="按角色筛选">
            <option value="all" ${Y==="all"?"selected":""}>全部角色（${g.length}）</option>
            ${Ms.map(F=>`<option value="${F}" ${Y===F?"selected":""}>${ut(mo[F])}</option>`).join("")}
          </select>
        </div>
        <span class="pacom-row-sub">显示 ${K.length} / ${g.length} 人</span>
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
              ${K.length===0?'<tr><td colspan="4"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>无匹配成员</strong><span>可调整搜索关键词或角色筛选。</span></div></td></tr>':K.map(F=>`
                        <tr>
                          <td>
                            <div style="display:flex; align-items:center; gap:10px;">
                              <span class="pacom-pop-avatar">${ut(F.displayName.slice(0,1))}</span>
                              <div>
                                <div style="font-weight:450;">${ut(F.displayName)}</div>
                                ${r?`<div class="pacom-row-sub">${ut(F.email)}</div>`:""}
                              </div>
                            </div>
                          </td>
                          <td><span class="pacom-badge ${F.role==="org_admin"||F.role==="project_admin"?"pacom-badge--accent":"pacom-badge--neutral"}">${ut(F.roleLabel)}</span></td>
                          <td><span class="pacom-row-sub">${ut(F.scopeSummary)}</span></td>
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
    `}function ve(){return`
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">四级标准角色说明</h2>
          <span class="pacom-row-sub">IEC 62443-3-3 SR 2.1 RE 2 ｜ 最小权限与职责分离</span>
        </div>
        <div class="pacom-settings-card">
          ${Ms.map(Fe=>{const K=f.state==="loaded"?g.filter(F=>F.role===Fe).length+" 人":f.state==="forbidden"?"无权查看人数":"人数读取失败";return`
              <div class="pacom-setting-row">
                <div class="pacom-setting-meta">
                  <span class="pacom-setting-title">${ut(mo[Fe])}</span>
                  <span class="pacom-setting-desc">${ut(Ci[Fe])}</span>
                </div>
                <span class="pacom-badge pacom-badge--neutral">${K}</span>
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
                ${Kr.map(Fe=>`
                  <tr>
                    <td><strong style="font-weight:450;">${ut(Fe.module)}</strong></td>
                    <td><span class="pacom-badge pacom-badge--${Fe.org_admin.tone}">${ut(Fe.org_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${Fe.project_admin.tone}">${ut(Fe.project_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${Fe.operator.tone}">${ut(Fe.operator.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${Fe.space_user.tone}">${ut(Fe.space_user.text)}</span></td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `}function qe(){return u.state!=="loaded"?`<div class="pacom-alert-banner" role="alert" data-role="overrides-load-error">${ut(u.message??"限时提权记录加载失败")}</div>`:`
      <div class="pacom-kpi-strip pacom-kpi-strip--3" role="region" aria-label="限时提权统计">
        <div class="pacom-kpi-cell">
          <span class="pacom-kpi-label">当前生效提权</span>
          <div class="pacom-kpi-value">${k.filter(K=>K.status==="active").length}<span class="pacom-kpi-unit">条</span></div>
          <span class="pacom-kpi-delta">到期自动收回，无需人工盯守</span>
        </div>
        <div class="pacom-kpi-cell">
          <span class="pacom-kpi-label">可选有效期窗口</span>
          <div class="pacom-kpi-value">2 / 8 / 24<span class="pacom-kpi-unit">小时</span></div>
          <span class="pacom-kpi-delta">严格遵循 IEC 62443-3-3 SR 2.1 RE 3</span>
        </div>
        <div class="pacom-kpi-cell">
          <span class="pacom-kpi-label">累计审批记录</span>
          <div class="pacom-kpi-value">${k.length}<span class="pacom-kpi-unit">条</span></div>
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
                ${k.length===0?`<tr><td colspan="${i?6:5}"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>暂无限时提权记录</strong><span>${i?"点击右上角「+ 授予限时提权」为运营人员按需开启限时修改权。":"当前无需临时提权，「运行设置」与「系统部署」保持默认只读。"}</span></div></td></tr>`:k.map(K=>`
                          <tr>
                            <td><strong style="font-weight:450;">${ut(K.targetUserName)}</strong></td>
                            <td><span class="pacom-badge pacom-badge--accent">${ut(Oo(K.module))}</span></td>
                            <td>
                              <div>${K.durationHours} 小时</div>
                              <div class="pacom-row-sub">至 ${ut(Fs(K.expiresAt))}</div>
                            </td>
                            <td>
                              <div>${ut(K.approvedBy)}</div>
                              <div class="pacom-row-sub">${ut(K.reason)}</div>
                            </td>
                            <td>
                              <span class="pacom-badge ${K.status==="active"?"pacom-badge--online":K.status==="revoked"?"pacom-badge--warning":"pacom-badge--neutral"}">
                                ${K.status==="active"?"生效中":K.status==="revoked"?"已收回":"已到期"}
                              </span>
                            </td>
                            ${i?`<td style="text-align:right;">
                                    ${K.status==="active"?`<button type="button" class="pacom-btn pacom-btn--danger pacom-btn--sm" data-revoke-override="${ut(K.id)}">提前收回</button>`:`<span class="pacom-row-sub">${K.revokedBy?`${ut(K.revokedBy)} 收回`:"已结束"}</span>`}
                                  </td>`:""}
                          </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `}function ot(){if(y.state!=="loaded")return`<div class="pacom-alert-banner" role="alert" data-role="audit-load-error">${ut(y.message??"审计日志加载失败")}</div>`;const Fe=I.filter(K=>{if(X==="success"&&K.result!=="success"||X==="denied"&&K.result==="success")return!1;if(ae!=="all"){const F=`${K.action} ${K.target}`.toLowerCase();if(ae==="control"&&!F.includes("control")&&!F.includes("scene")||ae==="alarm"&&!F.includes("alarm")&&!F.includes("work")||ae==="deploy"&&!F.includes("deploy")&&!F.includes("plan")&&!F.includes("hardware")&&!F.includes("project")&&!F.includes("building")&&!F.includes("floor")&&!F.includes("zone")||ae==="settings"&&!F.includes("settings")||ae==="override"&&!F.includes("override"))return!1}return!0});return`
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
            <button type="button" class="pacom-tab" role="tab" aria-selected="${X==="all"}" data-audit-filter="all">全部（${I.length}）</button>
            <button type="button" class="pacom-tab" role="tab" aria-selected="${X==="success"}" data-audit-filter="success">成功</button>
            <button type="button" class="pacom-tab" role="tab" aria-selected="${X==="denied"}" data-audit-filter="denied">已拦截</button>
          </div>
        </div>
        <span class="pacom-row-sub">共 ${Fe.length} 条只读记录</span>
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
              ${Fe.length===0?'<tr><td colspan="5"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>无匹配审计记录</strong><span>可放宽筛选条件查看全部日志。</span></div></td></tr>':Fe.map(K=>`
                        <tr>
                          <td>
                            <div style="font-weight:450;">${ut(K.action)}</div>
                            ${K.detail?`<div class="pacom-row-sub">${ut(K.detail)}</div>`:""}
                          </td>
                          <td><code style="font-size:12px;">${ut(K.target)}</code></td>
                          <td>
                            <div>${ut(K.actor)}</div>
                            <div class="pacom-row-sub">${ut(mo[K.role]??K.role)}</div>
                          </td>
                          <td><span class="pacom-row-sub">${ut(Fs(K.at))}</span></td>
                          <td style="text-align:right;">
                            <span class="pacom-badge ${K.result==="success"?"pacom-badge--online":"pacom-badge--critical"}">
                              ${K.result==="success"?"成功":"已拦截"}
                            </span>
                          </td>
                        </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `}function te(){const Fe=[];if(ee&&r){const K=a.role==="org_admin"?Ms:["project_admin","operator","space_user"];Fe.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="邀请成员">
          <form class="dep-modal-card" data-role="invite-form" style="width:min(460px, 92vw);">
            <div class="dep-modal-head">
              <strong role="heading" aria-level="2" style="font-size:15px;">邀请新成员</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ae("x",16)}</button>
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
                  ${K.map(F=>`<option value="${F}" ${F==="space_user"?"selected":""}>${ut(mo[F])}</option>`).join("")}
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
        </div>`)}if(H&&i){const K=g.filter(F=>F.role==="operator");Fe.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="授予限时提权">
          <form class="dep-modal-card" data-role="grant-override-form" style="width:min(480px, 92vw);">
            <div class="dep-modal-head">
              <strong role="heading" aria-level="2" style="font-size:15px;">授予运营人员限时提权（SR 2.1 RE 3）</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ae("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${oe?`<div class="pacom-alert-banner" role="alert" data-role="account-modal-error">${ut(oe)}</div>`:""}
              <label class="dep-field">
                <span class="dep-field-label">目标运营人员</span>
                <select class="pacom-select" name="targetUserId" required>
                  ${K.length===0?'<option value="">暂无运营人员</option>':K.map(F=>`<option value="${ut(F.userId)}">${ut(F.displayName)}（${ut(F.email)}）</option>`).join("")}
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
                <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${K.length===0?"disabled":""}>确认授权</button>
              </div>
            </div>
          </form>
        </div>`)}return Fe.join("")}function ce(){const Fe=G[b],K=z();La(e,"account",{scrollContext:[b],menu:C(),status:`<span class="pacom-badge pacom-badge--neutral" data-desktop-role>${ut(a.roleLabel)}</span>`,dialogs:te(),body:`
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head ${K?"pacom-unified-head--split":""}">
                <div class="pacom-unified-head-copy">
                  <h2 class="pacom-unified-title">${Fe.label}</h2>
                  <p class="pacom-unified-subtitle">${Fe.subtitle}</p>
                </div>
                ${K?`<div class="pacom-unified-head-actions">${K}</div>`:""}
              </div>
              ${xe?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${ut(xe)}</span></div>`:""}
              ${Pe?`<div class="pacom-alert-banner">${ut(Pe)}</div>`:""}
              ${b==="profile"?P():b==="members"?W():b==="roles"?ve():b==="overrides"?qe():ot()}
            </div>
          </div>`}),et()}function et(){e.querySelectorAll("[data-anav]").forEach(K=>{K.addEventListener("click",()=>{b=K.dataset.anav??"profile",xe="",Pe="",ce()})}),e.querySelector('[data-role="profile-form"]')?.addEventListener("submit",K=>{K.preventDefault();const F=new FormData(K.currentTarget);ue=String(F.get("displayName")??"").trim()||a.displayName,Ie=String(F.get("jobTitle")??"").trim()||Ie,fe=String(F.get("phone")??"").trim()||fe,xe=`已保存个人资料：${ue}（${Ie}）｜ ${fe}`,ce()}),e.querySelector('[data-role="logout-btn"]')?.addEventListener("click",()=>{s()}),e.querySelector("[data-open-invite]")?.addEventListener("click",()=>{ee=!0,H=!1,oe="",ce()}),e.querySelector("[data-open-grant]")?.addEventListener("click",()=>{H=!0,ee=!1,oe="",ce()}),e.querySelectorAll("[data-close-modals]").forEach(K=>{K.addEventListener("click",()=>{ee=!1,H=!1,oe="",ce()})}),e.querySelectorAll("[data-modal-scrim]").forEach(K=>{K.addEventListener("click",F=>{F.target===K&&(ee=!1,H=!1,oe="",ce())})});const Fe=e.querySelector("[data-member-search]");Ba(Fe,K=>{const F=K.currentTarget,ge=F.selectionStart??F.value.length;B=F.value,ce();const We=e.querySelector("[data-member-search]");We&&(We.focus(),We.setSelectionRange(ge,ge))}),e.querySelector("[data-role-filter]")?.addEventListener("change",K=>{Y=K.currentTarget.value,ce()}),e.querySelector('[data-role="invite-form"]')?.addEventListener("submit",async K=>{K.preventDefault(),oe="",Pe="";const F=K.currentTarget;if(F.inert)return;const ge=new FormData(F);F.inert=!0;try{const We=await t.inviteOrgMember(String(ge.get("email")??""),String(ge.get("role")));ee=!1,oe="",xe=`已向 ${We.email} 发送「${We.roleLabel}」邀请。`,await D()}catch(We){if(oe=We instanceof Error?We.message:String(We),F.isConnected){const le=F.querySelector('[data-role="account-modal-error"]'),je=le??document.createElement("div");je.className="pacom-alert-banner",je.setAttribute("role","alert"),je.setAttribute("data-role","account-modal-error"),je.textContent=oe,le||F.querySelector(".dep-modal-body")?.prepend(je)}}finally{F.inert=!1,oe&&F.isConnected&&F.querySelector('[type="submit"]')?.focus()}}),e.querySelector('[data-role="grant-override-form"]')?.addEventListener("submit",async K=>{K.preventDefault(),oe="",Pe="";const F=K.currentTarget;if(F.inert)return;const ge=new FormData(F);F.inert=!0;try{const We=await t.grantOverride({targetUserId:String(ge.get("targetUserId")??""),module:String(ge.get("module")??"deployment"),durationHours:Number(ge.get("durationHours")??8),reason:String(ge.get("reason")??"")});H=!1,oe="",xe=`已为「${We.targetUserName}」开启「${Oo(We.module)}」${We.durationHours} 小时限时修改权，到期自动收回。`,await D()}catch(We){if(oe=We instanceof Error?We.message:String(We),F.isConnected){const le=F.querySelector('[data-role="account-modal-error"]'),je=le??document.createElement("div");je.className="pacom-alert-banner",je.setAttribute("role","alert"),je.setAttribute("data-role","account-modal-error"),je.textContent=oe,le||F.querySelector(".dep-modal-body")?.prepend(je)}}finally{F.inert=!1,oe&&F.isConnected&&F.querySelector('[type="submit"]')?.focus()}}),e.querySelectorAll("[data-revoke-override]").forEach(K=>{K.addEventListener("click",async()=>{const F=K.dataset.revokeOverride;if(F){Pe="";try{const ge=await t.revokeOverride(F);xe=`已提前收回「${ge.targetUserName}」的「${Oo(ge.module)}」限时修改权。`,await D()}catch(ge){Pe=ge instanceof Error?ge.message:String(ge),ce()}}})}),e.querySelectorAll("[data-audit-filter]").forEach(K=>{K.addEventListener("click",()=>{X=K.dataset.auditFilter??"all",ce()})}),e.querySelector("[data-audit-cat]")?.addEventListener("change",K=>{ae=K.currentTarget.value??"all",ce()})}ce()}function ai(e){return e.connectivity==="unknown"&&!e.hardwareBinding}function Cl(e){const t=e.listSearch.trim().toLowerCase();return e.floorDevices.filter(a=>{const o=e.listStatusFilter;if((o==="online"||o==="offline")&&a.connectivity!==o||o==="waiting"&&!ai(a)||o==="unverified"&&a.physicalInstalled||e.listCategoryFilter!=="all"&&a.category!==e.listCategoryFilter)return!1;const s=a.hardwareBinding;return[a.name,e.getZoneLabel(a.logicalZoneId),s?.protocol,s?.networkAddress,s?.portOrChannel].some(r=>r?.toLowerCase().includes(t))})}function ql(e,t,a){if(t.mode!==a||t.requestId!==e.requestId||t.kind!==e.kind||t.objectId!==e.objectId||!Array.isArray(t.results))throw new Error("回执与请求不匹配");const o=e.kind==="connection_probe"?[e.objectId]:e.deviceIds;if(new Map(t.results.map(p=>[p.targetId,p])).size!==t.results.length||t.results.some(p=>!o.includes(p.targetId)||!Number.isFinite(Date.parse(p.recordedAt))||!["queued","confirmed","failed"].includes(p.status)))throw new Error("回执目标或时间无效");const r=t.results.filter(p=>p.status==="confirmed").length,i=t.results.filter(p=>p.status==="failed").length;return{confirmed:r,failed:i,waiting:o.length-r-i,total:o.length}}function Al(e,t){const a=new Set(t.map(i=>i.id)),o=new Map;let s=0;for(const{matchedFloorId:i}of e)!i||!a.has(i)?s++:o.set(i,(o.get(i)??0)+1);const r=new Set([...o].filter(([,i])=>i>1).map(([i])=>i));return{ready:e.length>0&&!s&&!r.size&&e.every(i=>!i.file.type||i.file.type.startsWith("image/")),counts:o,duplicates:r,missing:s}}function Nn(e,t,a){return e.filter(o=>!a.allowedProjectIds.includes(o.projectId)||o.buildingId&&!a.allowedBuildingIds.includes(o.buildingId)||o.floorId&&!a.allowedFloorIds.includes(o.floorId)?!1:t.level==="all-projects"?!0:o.projectId!==t.projectId?!1:t.level==="project"?!0:o.buildingId===t.buildingId&&(t.level==="building"||o.floorId===t.floorId))}function cs(e){return e.status==="degraded"||e.status==="disconnected"}function Xr(e,t){if(!t)return e.name;const a=e.name.split(/\s+/),o=t.toUpperCase();return a.length>1&&(a[0]?.toUpperCase()===o||a[0]?.toUpperCase().endsWith(o)&&/^[A-Z]\d+F$/i.test(a[0]))?a.slice(1).join(" "):e.name}function Wa(e,t,a=""){if(t?.level==="all-projects")return t;const o=t?.projectId??a,s=e.projects.find(r=>r.id===o)??e.projects.find(r=>r.id===a)??e.projects[0];if(!s)return{level:"all-projects"};if(t?.level==="building"||t?.level==="floor"){const r=e.buildings.find(i=>i.id===t.buildingId&&i.projectId===t.projectId&&i.projectId===s.id);if(r)return t.level==="floor"&&e.floors.some(i=>i.id===t.floorId&&i.buildingId===r.id)?t:{level:"building",projectId:s.id,buildingId:r.id}}return{level:"project",projectId:s.id}}function ms(e,t){return e.buildings.filter(a=>t.level==="all-projects"||a.projectId===t.projectId&&(t.level==="project"||a.id===t.buildingId))}function Oa(e,t,a=!1){const o=e.floors.find(i=>i.id===t);if(!o)return"";const s=e.buildings.find(i=>i.id===o.buildingId),r=a&&e.projects.find(i=>i.id===s?.projectId);return[r&&r.name,s?.name,o.name].filter(Boolean).join(" / ")}const yn={open:"待分派",assigned:"已指派",in_progress:"处理中",resolved:"已解决",closed:"已关闭"},Jr={critical:{label:"严重",cls:"pacom-badge--critical"},major:{label:"重要",cls:"pacom-badge--warning"},minor:{label:"一般",cls:"pacom-badge--accent"},info:{label:"提示",cls:"pacom-badge--neutral"}},Qr={"zone-e7f-lab-east":"东侧实验区","zone-e7f-office-west":"西侧办公区","zone-e7f-meeting-702":"702 会议室","zone-e7f-corridor":"核心走廊与弱电井"};function ec(e){const t=`${e.title} ${e.message}`.toLowerCase();return t.includes("离线")||t.includes("modbus")||t.includes("心跳")?"建议先运行下方「单机自检（FTT）」或在「系统部署 → 网关与数据健康」核查 RS485/Modbus 链路状态，排除通信中断后再派单现场排查。":t.includes("co₂")||t.includes("co2")||t.includes("新风")?"建议在「首页」提高该区域新风/空调风速，或前往「场景」检查 CO₂ 联动阈值。":"建议先点击右侧「定位到首页」或「查看时序对比」核查实时工况，确认后可标记已处置或一键转工单。"}function tc(e){return e.severity==="critical"?{duration:"9.2h",trend:"↑ 24%",worsening:!0}:e.severity==="major"?{duration:"6.5h",trend:"↑ 18%",worsening:!0}:{duration:"2.1h",trend:"↓ 8%",worsening:!1}}function _s(e){const t=`${e.title} ${e.message}`.toLowerCase();return t.includes("离线")||t.includes("vav")||e.severity==="critical"?{costYuan:840,costLabel:"¥ 840/月",comfortLabel:"舒适度 -4%"}:t.includes("co₂")||t.includes("co2")||e.severity==="major"?{costYuan:580,costLabel:"¥ 580/月",comfortLabel:"空气质量关注"}:{costYuan:210,costLabel:"¥ 210/月",comfortLabel:"能效轻度偏离"}}async function ac(e,t,a){const o=new URLSearchParams(window.location.hash.split("?")[1]??""),s=o.get("alarm"),r=o.get("wo"),i=a.scope.canManageAlarms;let p=Na(await t.getSpatialTree(),a.scope);function h(F){return F.level==="floor"?p.floors.some(ge=>ge.id===F.floorId)?F:{level:"all-projects"}:F.level==="building"?p.buildings.some(ge=>ge.id===F.buildingId)?F:{level:"all-projects"}:F.level==="project"?p.projects.some(ge=>ge.id===F.projectId)?F:{level:"all-projects"}:{level:"all-projects"}}let v=h(on());const c=p.floors.find(F=>F.id===o.get("floor")),b=p.buildings.find(F=>F.id===c?.buildingId);(s||r)&&c&&b&&(v={level:"floor",projectId:b.projectId,buildingId:b.id,floorId:c.id});const S=Xn();let g=!1,k=[],I=[],f=[],u=r?"workorders":"alarms",y="all",E="all",B="all",Y=t.mode==="demo"?"impact":"time",X=!1,ae="",ee=s,H=r,oe=null,ue=null,Ie="resolved";const fe=new Set,xe=new Map,Pe=new Map,G=new Set,de=new Map,D=new Map;let C=0,z="loaded",P="loaded",W=[],ve="",qe="";function ot(F){if(F.level==="floor")return p.floors.some(ge=>ge.id===F.floorId)?[F.floorId]:[];if(F.level==="building")return p.buildings.some(ge=>ge.id===F.buildingId)?p.floors.filter(ge=>ge.buildingId===F.buildingId).map(ge=>ge.id):[];if(F.level==="project"){if(!p.projects.some(We=>We.id===F.projectId))return[];const ge=new Set(p.buildings.filter(We=>We.projectId===F.projectId).map(We=>We.id));return p.floors.filter(We=>ge.has(We.buildingId)).map(We=>We.id)}return p.floors.map(ge=>ge.id)}function te(F){const ge=D.get(F.id);if(ge)return ge;if(t.mode!=="demo")return{estCost:"",actualCost:"",cmmsNo:"",assigneeGroup:F.assigneeId??"",tasks:[],history:[]};const We=F.id.match(/(\d+)$/),le=`WO-2026-${We?We[1]:F.id.replace(/[^a-zA-Z0-9]/g,"").slice(-3).toUpperCase()}`,je={estCost:"¥ 450",actualCost:F.status==="closed"?"¥ 380":"--",cmmsNo:le,assigneeGroup:"暖通运维组",tasks:[{id:`${F.id}-t1`,label:"核查设备供电与现场指示灯状态",done:F.status!=="open"},{id:`${F.id}-t2`,label:"实测送风/回风温度并确认执行器动作",done:F.status==="resolved"||F.status==="closed",reading:"23.6",unit:"°C"}],history:[{at:F.createdAt?F.createdAt.slice(5,16).replace("T"," "):"刚刚",text:`创建工单并同步至 CMMS（${le}）`}]};return D.set(F.id,je),je}async function ce(){const F=++C,ge=ot(v);if(z="loaded",P="loaded",W=[],ge.length===0){k=[],I=[],f=[],fe.clear(),K();return}const We=[],le=[],je=[],$e=[];let Ge=0,Ve=0,Be=0,ze=0,N=0,U=0;for(let we=0;we<ge.length;we+=4){const _=await Promise.all(ge.slice(we,we+4).map(async ne=>{const[He,it,Xe]=await Promise.allSettled([t.listAlarms(ne),t.listWorkOrders(ne),t.getFloorDevices(ne)]);return{fid:ne,aRes:He,wRes:it,dRes:Xe}}));if(F!==C)return;for(const{fid:ne,aRes:He,wRes:it,dRes:Xe}of _){const ht=p.floors.find(R=>R.id===ne),L=[(ht?p.buildings.find(R=>R.id===ht.buildingId):void 0)?.name,ht?.name].filter(Boolean).join(" ")||ne,O=ti(ne,a.scope,Xe.status==="fulfilled"?Xe.value:[],He.status==="fulfilled"?He.value:[],it.status==="fulfilled"?it.value:[]);if(a.scope.allowedZoneIds?.length&&Xe.status==="rejected"){const R=ga(Xe.reason);R.status==="forbidden"?(Ve++,N++):(Be++,U++),$e.push(`${L} 无法核实功能区的设备范围：${R.detail}`);continue}if(He.status==="fulfilled")Ge+=1,We.push(...O.alarms);else{const R=ga(He.reason);R.status==="forbidden"?Ve+=1:Be+=1,$e.push(`${L} 告警：${R.status==="forbidden"?"无权查看（403）":R.detail}`)}if(it.status==="fulfilled")ze+=1,le.push(...O.orders);else{const R=ga(it.reason);R.status==="forbidden"?N+=1:U+=1,$e.push(`${L} 工单：${R.status==="forbidden"?"无权查看（403）":R.detail}`)}if(Xe.status==="fulfilled")je.push(...ka(Xe.value,ne,a.scope));else{const R=ga(Xe.reason);$e.push(`${L} 设备资料：${R.status==="forbidden"?"无权查看（403）":R.detail}`)}}}if(F!==C)return;k=We,I=le,f=je,W=$e,z=Ve+Be===0?"loaded":Ge>0?"partial":Be===0?"forbidden":"error",P=N+U===0?"loaded":ze>0?"partial":U===0?"forbidden":"error";const T=new Set(k.filter(we=>we.status==="active"&&!xe.has(we.id)).map(we=>we.id));for(const we of Array.from(fe))T.has(we)||fe.delete(we);I.forEach(we=>te(we)),K()}function et(F){if(!F)return{name:"楼层通用",zone:"当前范围",dev:null};const ge=f.find(je=>je.id===F)??null;if(!ge)return{name:F,zone:"当前范围",dev:null};const We=ge.logicalZoneId?p.zones.find(je=>je.id===ge.logicalZoneId)?.name??Qr[ge.logicalZoneId]:void 0,le=p.floors.find(je=>je.id===ge.floorId)?.name??"当前楼层";return{name:ge.name,zone:We??le,dev:ge}}async function Fe(F){const ge=et(F.deviceId).dev;if(!ge){de.set(F.id,{verdict:"fail",summary:`无法执行单机自检：未获取到设备（${F.deviceId}）资料或资料加载失败，未向现场下发任何指令。`,steps:["1. 前置检查（Pre-check）：设备资料缺失，已中止诊断","2. 下发序列（Sequence）：未发起诊断请求"]}),ee=F.id,K();return}if(ge.connectivity==="offline"){de.set(F.id,{verdict:"fail",summary:`前置检查未通过（FAIL）：「${ge.name}」当前通信离线，未向现场 BMS 下发任何覆盖指令。`,steps:["1. 前置检查（Pre-check）：设备离线，已安全中止","2. 下发序列（Sequence）：已跳过（保护现场工况）","3. 诊断建议：优先核查上游网关链路与现场供电状态"]}),ee=F.id,K();return}if(!t.runDeploymentDiagnostic||!a.scope.canEditDeployment){de.set(F.id,{verdict:"warning",summary:"当前环境或账号权限未开放实时单机诊断接口，未下发试探指令。",steps:["1. 前置检查（Pre-check）：设备在线（资料已核对）","2. 下发序列（Sequence）：未调用真实诊断接口，不生成通过结论"]}),ee=F.id,K();return}try{if(G.has(F.id))return;G.add(F.id);const We=Pe.get(F.id),le=We??{requestId:`ftt-alm-${F.id}-${Date.now().toString(36)}`,kind:"device_test",projectId:ge.projectId,floorId:ge.floorId,objectId:ge.id,deviceIds:[ge.id]},je=We&&t.getDeploymentDiagnostic?await t.getDeploymentDiagnostic(We.requestId,We):await t.runDeploymentDiagnostic(le);if(ql(le,je,t.mode).waiting){Pe.set(F.id,le),de.set(F.id,{verdict:"warning",summary:"诊断已受理，等待设备回读。",steps:["请求编号："+le.requestId]}),k.some(Be=>Be.id===F.id)&&K();return}Pe.delete(F.id);const Ge=je.results.find(Be=>Be.targetId===ge.id),Ve=Ge?.status==="confirmed";de.set(F.id,{verdict:Ve?"pass":"fail",summary:Ve?`自检通过（PASS）：「${ge.name}」已收到网关诊断确认回执（${je.requestId}）。`:`自检未通过（FAIL）：「${ge.name}」诊断状态 ${Ge?.status??"failed"}（${Ge?.message??"未收到确认回执"}）。`,steps:[`1. 诊断请求编号：${je.requestId}（模式：${je.mode}）`,`2. 设备回执状态：${Ge?.status??"failed"}${Ge?.message?` ｜ ${Ge.message}`:""}`]})}catch(We){de.set(F.id,{verdict:"fail",summary:`单机自检请求失败：${We instanceof Error?We.message:String(We)}`,steps:["1. 诊断接口返回异常，未确认通过。"]})}finally{G.delete(F.id)}k.some(We=>We.id===F.id)&&(ee=F.id,K())}function K(){if(g&&S.deferWhileComposing(K))return;const F=k.filter(N=>N.status==="active"&&!xe.has(N.id)),ge=I.filter(N=>!te(N).cancelled&&(N.status==="open"||N.status==="assigned"||N.status==="in_progress")),We=new Set(k.filter(N=>N.status==="acknowledged").map(N=>N.id)).size,le=k.filter(N=>xe.has(N.id)).length,je=ae.trim().toLowerCase(),$e=k.filter(N=>{const U=xe.has(N.id);if(y==="snoozed"){if(!U)return!1}else if(y==="active"){if(N.status!=="active"||U)return!1}else if(y==="acknowledged"){if(N.status!=="acknowledged")return!1}else if(U)return!1;if(B!=="all"&&N.severity!==B)return!1;if(!je)return!0;const T=et(N.deviceId);return`${N.title} ${N.message} ${T.name} ${T.zone} ${N.deviceId}`.toLowerCase().includes(je)}),Ge=new Map;for(const N of $e){const U=et(N.deviceId),T=U.dev?.hardwareBinding?.gatewayId,we=T?f.find(it=>it.id===T&&it.floorId===N.floorId):void 0,_=X?T?`gw:${N.projectId}:${N.floorId}:${T}`:`dev:${N.projectId}:${N.floorId}:${N.deviceId}`:N.id,ne=T?`根因网关：${we?.name??T}`:`根因设备：${U.name}`,He=Ge.get(_)??{rootLabel:ne,items:[]};He.items.push(N),Ge.set(_,He)}const Ve=Array.from(Ge.values());Y==="impact"&&Ve.sort((N,U)=>_s(U.items[0]).costYuan-_s(N.items[0]).costYuan);const Be=I.filter(N=>{const U=te(N);if(E==="cancelled"){if(!U.cancelled)return!1}else if(U.cancelled||E==="open"&&(N.status==="resolved"||N.status==="closed")||E==="resolved"&&N.status!=="resolved"||E==="closed"&&N.status!=="closed")return!1;if(!je)return!0;const T=et(N.deviceId);return`${N.title} ${N.description} ${N.id} ${U.cmmsNo} ${T.name}`.toLowerCase().includes(je)});La(e,"alarms",{scrollContext:[u,v],body:`
          <div class="pacom-workspace-tools">
            ${S.render({placement:"content",tree:p,session:a,scope:v,alarmFloorIds:F.map(N=>N.floorId),isOpen:g})}
            <div class="pacom-workspace-actions">
              ${u==="alarms"?`
                  <label style="display:inline-flex; align-items:center; gap:8px; font-size:13px; color:var(--pacom-text-body); cursor:pointer;">
                    <span>根因归并</span>
                    <button type="button" class="pacom-switch" role="switch" aria-checked="${X}" data-toggle-group="1" aria-label="按拓扑根因归并">
                      <span class="pacom-switch-thumb"></span>
                    </button>
                  </label>`:""}
              <span class="pacom-badge ${a.scope.canManageAlarms?"pacom-badge--online":"pacom-badge--warning"}">
                ${a.scope.canManageAlarms?"可处置与转单":"只读权限"}
              </span>
              <button class="pacom-icon-btn" data-refresh-alarms="1" title="刷新告警与工单" aria-label="刷新告警与工单">${Ae("refresh-cw",14)}</button>
            </div>
          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="告警工单视图">
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${u==="alarms"}" data-main-tab="alarms">实时告警${z==="loaded"?`（${k.length-le}）`:z==="partial"?`（${k.length-le}·不完整）`:"（读取异常）"}</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${u==="workorders"}" data-main-tab="workorders">运维工单${P==="loaded"?`（${I.length}）`:P==="partial"?`（${I.length}·不完整）`:"（读取异常）"}</button>
          </nav>

        <div class="pacom-content-page">
          <div class="pacom-kpi-strip" role="region" aria-label="告警闭环状态筛选">
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="active"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${u==="alarms"&&y==="active"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">待处理告警</span>
              <div class="pacom-kpi-value">${z==="forbidden"?"无权查看":z==="error"?"加载失败":`${F.length}<span class="pacom-kpi-unit">条${z==="partial"?"（统计不完整）":""}</span>`}</div>
              <span class="pacom-kpi-delta">点击筛选待处理告警</span>
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="workorders"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${u==="workorders"&&E==="open"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">处理中工单</span>
              <div class="pacom-kpi-value">${P==="forbidden"?"无权查看":P==="error"?"加载失败":`${ge.length}<span class="pacom-kpi-unit">单${P==="partial"?"（统计不完整）":""}</span>`}</div>
              ${t.mode==="demo"?'<span class="pacom-kpi-delta">演示工单同步</span>':""}
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="acknowledged"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${u==="alarms"&&y==="acknowledged"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">已确认告警</span>
              <div class="pacom-kpi-value">${z==="loaded"||z==="partial"?`${We}<span class="pacom-kpi-unit">项</span>`:"--"}</div>
            </button>
            <div class="pacom-kpi-cell">
              <span class="pacom-kpi-label">关单复发待查</span>
              <div class="pacom-kpi-value">—</div>
              <span class="pacom-kpi-delta">暂无复发记录数据</span>
            </div>
          </div>

          ${ve?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${n(ve)}</span></div>`:""}
          ${W.length>0?`<div class="pacom-alert-banner" data-role="alarm-load-banner">${z==="partial"||P==="partial"?"部分楼层数据读取失败，统计不完整：":"数据读取受限或失败："}${n(W.slice(0,3).join("；"))}${W.length>3?` 等 ${W.length} 项`:""}</div>`:""}
          ${qe?`<div class="pacom-alert-banner">${n(qe)}</div>`:""}

          ${u==="alarms"?`
              <section class="pacom-table-card">
                <div class="pacom-table-toolbar">
                  <div class="pacom-table-toolbar-group" style="flex:1; min-width:min(240px,100%);">
                    <input class="pacom-input" name="alarmSearch" style="max-width:240px;" data-alarm-search placeholder="搜索告警、设备或功能区…" value="${n(ae)}" aria-label="搜索告警" />
                    <select class="pacom-select" name="severityFilter" data-severity-filter aria-label="按告警级别筛选">
                      <option value="all" ${B==="all"?"selected":""}>全部级别</option>
                      <option value="critical" ${B==="critical"?"selected":""}>严重</option>
                      <option value="major" ${B==="major"?"selected":""}>重要</option>
                      <option value="minor" ${B==="minor"?"selected":""}>一般</option>
                    </select>
                    <select class="pacom-select" name="alarmSort" data-alarm-sort aria-label="告警排序方式">
                      ${t.mode==="demo"?`<option value="impact" ${Y==="impact"?"selected":""}>按影响优先</option>`:""}
                      <option value="time" ${Y==="time"?"selected":""}>按触发时间</option>
                    </select>
                    <div class="pacom-tabs" role="group" aria-label="按状态筛选">
                      <button class="pacom-tab" aria-pressed="${y==="all"}" data-status-pill="all">全部</button>
                      <button class="pacom-tab" aria-pressed="${y==="active"}" data-status-pill="active">待处理</button>
                      <button class="pacom-tab" aria-pressed="${y==="acknowledged"}" data-status-pill="acknowledged">已确认</button>
                      ${t.mode==="demo"?`<button class="pacom-tab" aria-pressed="${y==="snoozed"}" data-status-pill="snoozed">已忽略（${le}）</button>`:""}
                    </div>
                  </div>
                  <div class="pacom-table-toolbar-group">
                    ${fe.size>0&&a.scope.canManageAlarms?`<button type="button" class="pacom-btn pacom-btn--primary" data-batch-ack="1">批量确认（${fe.size}）</button>`:""}
                    <span class="pacom-row-sub">${z==="forbidden"?"无权查看":z==="error"?"加载失败":`共 ${Ve.length} 项${z==="partial"?"（部分楼层缺失）":""}`}</span>
                  </div>
                </div>
                ${z==="forbidden"?'<div class="pacom-empty-state"><strong>无权查看告警列表（403）</strong><span>当前账号无权读取所选范围的告警记录，请联系管理员确认权限。</span></div>':z==="error"?'<div class="pacom-empty-state"><strong>告警列表加载失败</strong><span>接口返回异常，请稍后重试或检查网络与后端服务。</span></div>':ot(v).length===0?'<div class="pacom-empty-state"><strong>当前范围暂无楼层与告警数据</strong><span>该项目尚未建立楼宇或楼层，或暂未分配楼层权限。</span></div>':Ve.length===0?'<div class="pacom-empty-state"><strong>当前条件下无告警</strong><span>楼层运行平稳，可切换筛选条件查看全部记录。</span></div>':`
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
                          ${Ve.map(N=>{const U=N.items[0],T=Jr[U.severity]??{label:U.severity,cls:"pacom-badge--neutral"},we=et(U.deviceId),_=t.mode==="demo"?tc(U):null,ne=(Date.now()-Date.parse(U.triggeredAt))/6e4,He=_s(U),it=ee===U.id,Xe=xe.get(U.id),ht=!!Xe,$=fe.has(U.id),L=de.get(U.id);return`
                                <tr>
                                  <td>
                                    <input type="checkbox" name="alarmCheck-${n(U.id)}" data-check-alarm="${n(U.id)}" ${$?"checked":""} ${!i||U.status!=="active"||ht?"disabled":""} aria-label="选择 ${n(U.title)}" />
                                  </td>
                                  <td><span class="pacom-badge ${T.cls}">${n(T.label)}</span></td>
                                  <td>
                                    <div style="font-weight:500; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                      <span>${n(U.title)}</span>
                                      ${X?`<span class="pacom-badge pacom-badge--accent">${n(N.rootLabel)}${N.items.length>1?` ｜ 影响 ${N.items.length} 项`:""}</span>`:""}
                                      ${L?`<span class="pacom-badge ${L.verdict==="pass"?"pacom-badge--online":"pacom-badge--critical"}">自检 ${n(L.verdict.toUpperCase())}</span>`:""}
                                    </div>
                                    <div class="pacom-row-sub">${n(U.message)}</div>
                                  </td>
                                  <td>
                                    <div style="font-weight:500;">${n(we.name)}</div>
                                    <div class="pacom-row-sub">${n(we.zone)}</div>
                                  </td>
                                  <td>
                                    ${t.mode==="demo"?`<div style="font-weight:500; color:var(--pacom-status-warning);">${n(He.costLabel)}</div><div class="pacom-row-sub">${n(He.comfortLabel)}</div>`:n(U.triggeredAt)}
                                  </td>
                                  <td>
                                    <div style="font-weight:500;">${_?n(_.duration):U.status!=="resolved"&&Number.isFinite(ne)&&ne>=0?`${Math.floor(ne)} 分钟`:"暂无数据"}</div>
                                    ${_?`<div class="pacom-row-sub" style="color:${_.worsening?"var(--pacom-status-warning)":"var(--pacom-status-online)"};">${n(_.trend)}</div>`:""}
                                  </td>
                                  <td>
                                    <span class="pacom-badge ${ht?"pacom-badge--neutral":U.status==="active"?"pacom-badge--warning":"pacom-badge--online"}">
                                      ${ht?`忽略 ${n(Xe?.duration)}`:U.status==="active"?"待处理":U.status==="resolved"?"已恢复":"已确认"}
                                    </span>
                                  </td>
                                  <td>
                                    <div style="display:flex; justify-content:flex-end; gap:6px; align-items:center;">
                                      ${ht?`<button class="pacom-btn" data-unsnooze="${n(U.id)}" ${i?"":"disabled"}>恢复监控</button>`:`
                                            ${U.status==="active"?`<button class="pacom-btn" data-mark-actioned="${n(U.id)}" ${i?"":"disabled"}>标记已处置</button>`:""}
                                            ${U.workOrderId?'<span class="pacom-badge pacom-badge--accent">已转单</span>':`<button class="pacom-btn pacom-btn--primary" data-to-wo="${n(U.id)}" ${i?"":"disabled"}>转工单</button>`}
                                          `}
                                      <button class="pacom-btn pacom-btn--ghost" data-expand-alarm="${n(U.id)}">${it?"收起":"诊断"}</button>
                                    </div>
                                  </td>
                                </tr>
                                ${it?`
                                    <tr class="pacom-table-detail-row">
                                      <td colspan="8">
                                        <div class="pacom-wo-workbench" style="gap:14px;">
                                          <div style="display:flex; flex-direction:column; gap:10px;">
                                            <div style="font-size:13px; color:var(--pacom-text-body);">
                                              <strong style="font-weight:500; color:var(--pacom-text-primary);">诊断建议：</strong>${n(ec(U))}
                                            </div>
                                            ${Xe?`<div class="pacom-info-banner">忽略周期：${n(Xe.duration)} ｜ 原因备注：${n(Xe.reason)}</div>`:""}
                                            ${L?`
                                                <div class="pacom-banner ${L.verdict==="pass"?"pacom-banner--ok":L.verdict==="fail"?"pacom-banner--critical":""}" style="flex-direction:column; align-items:flex-start; gap:6px;">
                                                  <span class="pacom-banner-title">${n(L.summary)}</span>
                                                  <div style="display:flex; flex-direction:column; gap:2px; font-size:12px; color:var(--pacom-text-body);">
                                                    ${L.steps.map(O=>`<span>${n(O)}</span>`).join("")}
                                                  </div>
                                                </div>`:""}
                                            <div class="pacom-row-sub">告警编号 <code>${n(U.id)}</code> ｜ 设备编号 <code>${n(U.deviceId)}</code> ｜ 关联工单 ${n(U.workOrderId??"无")}</div>
                                          </div>
                                          <div style="display:flex; flex-direction:column; gap:8px; padding:12px 14px; border-radius:12px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-xs);">
                                            <strong role="heading" aria-level="3" style="font-size:12px; color:var(--pacom-text-secondary);">快速验真与处置</strong>
                                            <div style="display:flex; gap:6px; flex-wrap:wrap;">
                                              <button class="pacom-btn pacom-btn--primary" data-run-ftt="${n(U.id)}">${Pe.has(U.id)?"刷新诊断回执":"单机自检（FTT）"}</button>
                                              ${t.mode==="demo"&&!ht&&U.status==="active"?`<button class="pacom-btn" data-open-snooze="${n(U.id)}" ${i?"":"disabled"}>限时忽略</button>`:""}
                                              <button class="pacom-btn" data-go-ts="${n(U.deviceId)}">时序对比 →</button>
                                              <button class="pacom-btn" data-locate-home="${n(U.deviceId)}" data-device-floor="${n(U.floorId)}">定位设备 →</button>
                                            </div>
                                            ${t.mode==="demo"&&oe===U.id?`
                                                <form data-snooze-form="${n(U.id)}" style="display:flex; flex-direction:column; gap:6px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle);">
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
              ${(()=>{const N=H?I.find(U=>U.id===H)??null:null;if(N){const U=et(N.deviceId),T=te(N),we=!!(!i||T.cancelled||N.status==="closed");return`
                  <section class="pacom-section" data-role="wo-workbench">
                    <div class="pacom-section-head">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <button type="button" class="pacom-btn" data-expand-wo="${n(N.id)}">← 返回运维工单列表</button>
                        <h2 class="pacom-section-title">${n(N.title)}</h2>
                        <span class="pacom-badge pacom-badge--accent">${n(t.mode==="demo"?T.cmmsNo:N.id)}</span>
                        ${T.cancelled?'<span class="pacom-badge pacom-badge--neutral">已取消</span>':""}
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <select class="pacom-select" name="woStatus-${n(N.id)}" data-wo-status="${n(N.id)}" aria-label="更新工单状态" ${we?"disabled":""}>
                          ${["open","assigned","in_progress","resolved","closed"].map(_=>`<option value="${_}" ${N.status===_?"selected":""}>${yn[_]}</option>`).join("")}
                          ${t.mode==="demo"?`<option value="cancelled" ${T.cancelled?"selected":""}>已取消</option>`:""}
                        </select>
                      </div>
                    </div>
                    ${ue===N.id?`
                        <form data-close-wo-form="${n(N.id)}" class="pacom-card" style="gap:10px;">
                          <strong role="heading" aria-level="3" style="font-size:13px;">流转至「${yn[Ie]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
                          <div class="pacom-work-order-fields">
                            <input class="pacom-input" name="cause" placeholder="故障根因（如：Modbus 端子松动）" value="${n(T.cause??"")}" required />
                            <input class="pacom-input" name="solution" placeholder="处置方案（如：紧固端子并重启采集确认回读）" value="${n(T.solution??"")}" required />
                            <input class="pacom-input" name="actualCost" placeholder="实际费用（如 ¥380）" value="${n(T.actualCost==="--"?"":T.actualCost)}" />
                          </div>
                          <div style="display:flex; justify-content:flex-end; gap:8px;">
                            <button class="pacom-btn" type="button" data-cancel-close-wo="1">取消</button>
                            <button class="pacom-btn pacom-btn--primary" type="submit" ${i?"":"disabled"}>保存并更新状态</button>
                          </div>
                        </form>`:""}
                    ${t.mode==="live"?`<div class="pacom-card"><p>${n(N.description)}</p><div class="pacom-kv-grid">
                      <span>关联设备</span><span>${n(U.name)}</span><span>负责人</span><span>${n(N.assigneeId||"待分派")}</span>
                      <span>创建时间</span><span>${n(N.createdAt)}</span><span>更新时间</span><span>${n(N.updatedAt)}</span></div>
                      ${N.deviceId?`<button class="pacom-btn" data-locate-home="${n(N.deviceId)}" data-device-floor="${n(N.floorId)}">定位设备</button>`:""}</div>`:`<div class="pacom-wo-workbench">
                      <div style="display:flex; flex-direction:column; gap:14px;">
                        <div class="pacom-card" style="gap:10px;">
                          <strong role="heading" aria-level="3" style="font-size:14px;">工单描述与现场检查任务清单</strong>
                          <div class="pacom-row-sub">${n(N.description)}</div>
                          <div style="display:flex; flex-direction:column; gap:6px;">
                            ${T.tasks.map(_=>`
                                <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; font-size:13px; padding:8px 12px; border-radius:10px; background:var(--pacom-surface-primary);">
                                  <span style="display:inline-flex; align-items:center; gap:8px;">
                                    <input type="checkbox" name="woTask-${n(_.id)}" data-wo-task="${n(N.id)}" data-task-id="${n(_.id)}" ${_.done?"checked":""} ${we?"disabled":""} />
                                    <span>${n(_.label)}</span>
                                  </span>
                                  ${_.unit?`<span class="pacom-row-sub">实测：${n(_.reading??"--")} ${n(_.unit)}</span>`:""}
                                </label>`).join("")}
                          </div>
                        </div>
                        <div class="pacom-card" style="gap:8px;">
                          <strong role="heading" aria-level="3" style="font-size:14px;">全生命周期操作历史</strong>
                          <div style="display:flex; flex-direction:column; gap:6px; font-size:13px; color:var(--pacom-text-body);">
                            ${T.history.map(_=>`<span>• <span class="pacom-row-sub">${n(_.at)}</span> — ${n(_.text)}</span>`).join("")}
                          </div>
                        </div>
                      </div>
                      <div class="pacom-card" style="gap:10px;">
                        <strong role="heading" aria-level="3" style="font-size:14px;">工单摘要与费用核算</strong>
                        <div class="pacom-kv-grid">
                          <span class="pacom-kv-label">内部编号</span><span><code>${n(N.id)}</code></span>
                          <span class="pacom-kv-label">CMMS 同步</span><span><code>${n(T.cmmsNo)}</code> ｜ 已同步</span>
                          <span class="pacom-kv-label">关联设备</span><span>${n(U.name)}（${n(U.zone)}）</span>
                          <span class="pacom-kv-label">处理工作组</span><span>${n(T.assigneeGroup)}</span>
                          <span class="pacom-kv-label">费用核算</span><span>预估 ${n(T.estCost)} / 实际 ${n(T.actualCost)}</span>
                          <span class="pacom-kv-label">故障根因</span><span>${n(T.cause??"待完单填写")}</span>
                          <span class="pacom-kv-label">处置方案</span><span>${n(T.solution??"待完单填写")}</span>
                        </div>
                        <div style="display:flex; gap:8px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle);">
                          <button class="pacom-btn" data-go-ts="${n(N.deviceId??"")}">查看时序 →</button>
                          <button class="pacom-btn" data-locate-home="${n(N.deviceId??"")}" data-device-floor="${n(N.floorId)}">定位设备 →</button>
                        </div>
                      </div>
                    </div>`}
                  </section>`}return`
                <section class="pacom-table-card">
                  <div class="pacom-table-toolbar">
                    <div class="pacom-table-toolbar-group" style="flex:1; min-width:min(220px,100%);">
                      <input class="pacom-input" name="woSearch" style="max-width:240px;" data-alarm-search placeholder="搜索工单标题、编号或设备…" value="${n(ae)}" aria-label="搜索工单" />
                      <div class="pacom-tabs" role="group" aria-label="工单状态筛选">
                        <button class="pacom-tab" aria-pressed="${E==="all"}" data-wo-pill="all">全部</button>
                        <button class="pacom-tab" aria-pressed="${E==="open"}" data-wo-pill="open">进行中</button>
                        <button class="pacom-tab" aria-pressed="${E==="resolved"}" data-wo-pill="resolved">已解决</button>
                        <button class="pacom-tab" aria-pressed="${E==="closed"}" data-wo-pill="closed">已关闭</button>
                        ${t.mode==="demo"?`<button class="pacom-tab" aria-pressed="${E==="cancelled"}" data-wo-pill="cancelled">已取消</button>`:""}
                      </div>
                    </div>
                    <span class="pacom-row-sub">共 ${Be.length} 条工单</span>
                  </div>
                  ${Be.length===0?'<div class="pacom-empty-state"><strong>暂无符合条件的运维工单</strong><span>可在「实时告警」中一键将告警转为运维工单。</span></div>':`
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
                            ${Be.map(U=>{const T=et(U.deviceId),we=te(U),_=!!(!i||we.cancelled||U.status==="closed");return`
                                  <tr>
                                    <td>
                                      <div style="font-weight:500; display:flex; align-items:center; gap:6px;">
                                        <span>${n(U.title)}</span>
                                        ${we.cancelled?'<span class="pacom-badge pacom-badge--neutral">已取消</span>':""}
                                      </div>
                                      <div class="pacom-row-sub">${n(U.description)} ｜ <code>${n(U.id)}</code></div>
                                    </td>
                                    <td>
                                      <div style="font-weight:500;">${n(T.name)}</div>
                                      <div class="pacom-row-sub">${n(T.zone)}</div>
                                    </td>
                                    <td>
                                      ${t.mode==="live"?n(U.assigneeId||"待分派"):`<div style="font-weight:500;"><code>${n(we.cmmsNo)}</code> <span class="pacom-badge pacom-badge--online">已同步</span></div>
                                      <div class="pacom-row-sub">${n(we.assigneeGroup)} ｜ 预估 ${n(we.estCost)}</div>`}
                                    </td>
                                    <td>
                                      <div style="display:flex; justify-content:flex-end; gap:6px; align-items:center;">
                                        <select class="pacom-select" name="woStatusList-${n(U.id)}" data-wo-status="${n(U.id)}" aria-label="更新工单状态" ${_?"disabled":""}>
                                          ${["open","assigned","in_progress","resolved","closed"].map(ne=>`<option value="${ne}" ${U.status===ne?"selected":""}>${yn[ne]}</option>`).join("")}
                                          ${t.mode==="demo"?`<option value="cancelled" ${we.cancelled?"selected":""}>已取消</option>`:""}
                                        </select>
                                        <button class="pacom-btn" data-expand-wo="${n(U.id)}">进入详情 →</button>
                                      </div>
                                    </td>
                                  </tr>
                                  ${ue===U.id?`
                                      <tr class="pacom-table-detail-row">
                                        <td colspan="4">
                                          <form data-close-wo-form="${n(U.id)}" style="display:flex; flex-direction:column; gap:8px; padding:12px; border-radius:12px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-xs);">
                                            <strong role="heading" aria-level="3" style="font-size:13px;">流转至「${yn[Ie]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
                                            <div class="pacom-work-order-fields">
                                              <input class="pacom-input" name="cause" placeholder="故障根因（如：Modbus 端子松动）" value="${n(we.cause??"")}" required />
                                              <input class="pacom-input" name="solution" placeholder="处置方案（如：紧固端子并重启采集确认回读）" value="${n(we.solution??"")}" required />
                                              <input class="pacom-input" name="actualCost" placeholder="实际费用（如 ¥380）" value="${n(we.actualCost==="--"?"":we.actualCost)}" />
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
    `}),S.bind(e,{onToggle:()=>{g=!g,K(),g&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{g=!1},onPick:N=>{v=N,g=!1,fe.clear(),ee=null,H=null,oe=null,ue=null,ve="",qe="",ce()}}),e.querySelectorAll("[data-main-tab]").forEach(N=>{N.addEventListener("click",()=>{u=N.dataset.mainTab??"alarms",ve="",K()})}),e.querySelectorAll("[data-kpi-filter]").forEach(N=>{N.addEventListener("click",()=>{const U=N.dataset.kpiFilter;ve="",U==="workorders"?(u="workorders",E=E==="open"?"all":"open"):(U==="active"||U==="acknowledged")&&(u="alarms",y=y===U?"all":U),K()})}),e.querySelectorAll("[data-status-pill]").forEach(N=>{N.addEventListener("click",()=>{y=N.dataset.statusPill??"all",K()})}),e.querySelectorAll("[data-wo-pill]").forEach(N=>{N.addEventListener("click",()=>{E=N.dataset.woPill??"all",K()})}),e.querySelector("[data-refresh-alarms]")?.addEventListener("click",()=>{ve="",ce()}),e.querySelector("[data-toggle-group]")?.addEventListener("click",()=>{X=!X,K()}),e.querySelector("[data-severity-filter]")?.addEventListener("change",N=>{B=N.currentTarget.value,K()}),e.querySelector("[data-alarm-sort]")?.addEventListener("change",N=>{Y=N.currentTarget.value??"impact",K()});const ze=e.querySelector("[data-alarm-search]");Ba(ze,N=>{const U=N.currentTarget,T=U.selectionStart??U.value.length;ae=U.value,K();const we=e.querySelector("[data-alarm-search]");we&&(we.focus(),we.setSelectionRange(T,T))}),e.querySelectorAll("[data-check-alarm]").forEach(N=>{N.addEventListener("change",()=>{if(!i)return;const U=N.dataset.checkAlarm;U&&(N.checked?fe.add(U):fe.delete(U),K())})}),e.querySelector("[data-batch-ack]")?.addEventListener("click",async()=>{if(!i)return;qe="";const N=new Set(k.filter(T=>T.status==="active"&&!xe.has(T.id)).map(T=>T.id)),U=Array.from(fe).filter(T=>N.has(T));if(U.length===0){fe.clear(),K();return}try{for(const T of U)await t.acknowledgeAlarm(T,"告警中心批量确认");fe.clear(),ve=`已批量确认 ${U.length} 条告警。`,await ce()}catch(T){qe=T instanceof Error?T.message:String(T),K()}}),e.querySelectorAll("[data-expand-alarm]").forEach(N=>{N.addEventListener("click",()=>{const U=N.dataset.expandAlarm??null;ee=ee===U?null:U,oe=null,K(),U&&e.querySelector(`[data-expand-alarm="${CSS.escape(U)}"]`)?.focus({preventScroll:!0})})}),e.querySelectorAll("[data-expand-wo]").forEach(N=>{N.addEventListener("click",()=>{const U=N.dataset.expandWo??null;H=H===U?null:U,K(),U&&e.querySelector(`[data-expand-wo="${CSS.escape(U)}"]`)?.focus({preventScroll:!0})})}),e.querySelectorAll("[data-run-ftt]").forEach(N=>{N.addEventListener("click",()=>{const U=k.find(T=>T.id===N.dataset.runFtt);U&&Fe(U)})}),e.querySelectorAll("[data-open-snooze]").forEach(N=>{N.addEventListener("click",()=>{i&&(oe=N.dataset.openSnooze??null,K())})}),e.querySelector("[data-cancel-snooze]")?.addEventListener("click",()=>{oe=null,K()}),e.querySelectorAll("[data-snooze-form]").forEach(N=>{N.addEventListener("submit",U=>{if(U.preventDefault(),!i)return;const T=N.dataset.snoozeForm;if(!T)return;const we=new FormData(N),_=String(we.get("duration")??"24h"),ne=String(we.get("reason")??"").trim()||"现场核查中";xe.set(T,{duration:_,reason:ne}),fe.delete(T),oe=null,ve=`已限时忽略该告警（${_} ｜ ${ne}），可在「已忽略」页签中随时恢复。`,K()})}),e.querySelectorAll("[data-unsnooze]").forEach(N=>{N.addEventListener("click",()=>{if(!i)return;const U=N.dataset.unsnooze;U&&(xe.delete(U),ve="已恢复该告警的实时监控。",K())})}),e.querySelectorAll("[data-go-ts]").forEach(N=>{N.addEventListener("click",()=>{const U=N.dataset.goTs??"";window.location.hash=`#analysis?tab=timeseries&device=${encodeURIComponent(U)}`})}),e.querySelectorAll("[data-locate-home]").forEach(N=>{N.addEventListener("click",()=>{const U=N.dataset.locateHome??"",T=N.dataset.deviceFloor;window.location.hash=U&&T?`#home?${new URLSearchParams({floor:T,device:U})}`:"#home"})}),e.querySelectorAll("[data-mark-actioned]").forEach(N=>{N.addEventListener("click",async()=>{if(!i)return;qe="";const U=N.dataset.markActioned;try{await t.acknowledgeAlarm(U,"现场自处理完成（Mark Actioned）"),fe.delete(U),ve="已确认该告警并记录现场处理说明。",await ce()}catch(T){qe=T instanceof Error?T.message:String(T),K()}})}),e.querySelectorAll("[data-to-wo]").forEach(N=>{N.addEventListener("click",async()=>{if(!i)return;qe="";const U=k.find(T=>T.id===N.dataset.toWo);if(U)try{await t.createWorkOrder({floorId:U.floorId,deviceId:U.deviceId,alarmId:U.id,title:`处置告警：${U.title}`,description:U.message}),ve=`已将「${U.title}」转为运维工单。`,await ce()}catch(T){qe=T instanceof Error?T.message:String(T),K()}})}),e.querySelectorAll("[data-wo-status]").forEach(N=>{N.addEventListener("change",async()=>{if(!i)return;const U=N.dataset.woStatus,T=N.value;if(qe="",T==="cancelled"){if(t.mode!=="demo")return;const we=I.find(_=>_.id===U);if(we){const _=te(we);_.cancelled=!0,_.history.unshift({at:"刚刚",text:"将工单标记为「已取消」（不计入已关闭闭环率）"}),ve="工单已移入「已取消」分类并锁定编辑。",K()}return}if(t.mode==="demo"&&(T==="resolved"||T==="closed")){ue=U,Ie=T,K();return}try{N.disabled=!0;const we=await t.updateWorkOrderStatus(U,T);if(we?.id!==U||we.status!==T)throw new Error("尚未收到该工单的状态确认。");const _=I.find(ne=>ne.id===U);_&&te(_).history.unshift({at:"刚刚",text:`状态变更为「${yn[T]}」`}),ve="工单状态已更新。",await ce()}catch(we){qe=we instanceof Error?we.message:String(we),await ce()}})}),e.querySelector("[data-cancel-close-wo]")?.addEventListener("click",()=>{ue=null,K()}),e.querySelectorAll("[data-close-wo-form]").forEach(N=>{N.addEventListener("submit",async U=>{if(U.preventDefault(),!i||t.mode!=="demo")return;const T=N.dataset.closeWoForm,we=new FormData(N),_=String(we.get("cause")??"").trim(),ne=String(we.get("solution")??"").trim(),He=String(we.get("actualCost")??"").trim();try{await t.updateWorkOrderStatus(T,Ie);const it=I.find(Xe=>Xe.id===T);if(it){const Xe=te(it);Xe.cause=_,Xe.solution=ne,He&&(Xe.actualCost=He),Xe.history.unshift({at:"刚刚",text:`流转至「${yn[Ie]}」｜ 根因：${_}`})}ue=null,H=T,ve=`工单已更新为「${yn[Ie]}」，根因与方案已沉淀归档。`,await ce()}catch(it){qe=it instanceof Error?it.message:String(it),K()}})}),e.querySelectorAll("[data-wo-task]").forEach(N=>{N.addEventListener("change",()=>{if(!i)return;const U=I.find(_=>_.id===N.dataset.woTask);if(!U)return;const we=te(U).tasks.find(_=>_.id===N.dataset.taskId);we&&(we.done=N.checked),K()})})}await ce()}function va(e){if(typeof e=="number"&&Number.isFinite(e))return String(e);const t=String(e??"");return'"'+(/^\s*[=+@-]|^[\t\r\n]/.test(t)?"'"+t:t).replaceAll('"','""')+'"'}const nc=Ae("chevron-down",12),No=[{id:"energy",label:"能源",desc:"分项能耗、峰谷负荷与节能基线对比"},{id:"environment",label:"环境",desc:"ASHRAE 舒适带、室内温湿度与 CO₂ 空气质量"},{id:"occupancy",label:"占用",desc:"工位与会议室空间利用率分析"},{id:"health",label:"设备健康",desc:"在线率、通信延迟与数采断流分布"},{id:"carbon",label:"碳排放",desc:"等效碳排强度与节能减碳基线"}],oc={energy:{title:"分项能耗构成与节能估算",summary:"已实现月度节省约 ¥ 1,420（潜在可再挖潜 ¥ 680），主要来自非占用时段暖通降载。",items:[{name:"暖通空调系统",pct:54.2,detail:"1,206 kWh",color:"var(--pacom-chart-series-1)"},{name:"智能照明回路",pct:28.6,detail:"637 kWh",color:"var(--pacom-chart-series-2)"},{name:"实验仪器与插座",pct:12.4,detail:"276 kWh",color:"var(--pacom-chart-series-3)"},{name:"网关与公共设施",pct:4.8,detail:"107 kWh",color:"var(--pacom-chart-series-4)"}]},environment:{title:"ASHRAE 舒适带与室内空气质量",summary:"全天温湿度综合达标率 96.2%，室内空间 CO₂ 全程低于 650 ppm。",items:[{name:"温度舒适区间（22–25°C）",pct:96.2,detail:"均温 23.4°C",color:"var(--pacom-chart-series-3)"},{name:"相对湿度达标（40–60%）",pct:94.5,detail:"均湿 51%",color:"var(--pacom-chart-series-1)"},{name:"室内 CO₂ 优良（<600 ppm）",pct:98.1,detail:"峰值 540 ppm",color:"var(--pacom-chart-series-2)"}]},occupancy:{title:"空间类型利用率分布",summary:"工作日 09:30–17:30 为使用高峰，午间与晚间具备进一步节能空间。",items:[{name:"东侧实验区",pct:74,detail:"高频使用",color:"var(--pacom-chart-series-1)"},{name:"702 会议室",pct:62,detail:"日均 4.8 小时",color:"var(--pacom-chart-series-2)"},{name:"西侧办公区",pct:52,detail:"弹性工位",color:"var(--pacom-chart-series-3)"}]},health:{title:"子系统在线与通信健康度",summary:"边缘网关与照明/传感链路运行稳定，1 台 VAV 离线待复核。",items:[{name:"照明与调光回路",pct:100,detail:"全部在线",color:"var(--pacom-status-online)"},{name:"环境传感网络",pct:100,detail:"延迟 18 ms",color:"var(--pacom-chart-series-1)"},{name:"暖通末端控制",pct:50,detail:"1 台离线",color:"var(--pacom-status-warning)"}]},carbon:{title:"碳排放来源拆解",summary:"按华南电网排放因子折算，本周期较基线减少碳排约 86 kgCO₂e。",items:[{name:"暖通制冷碳排",pct:54.2,detail:"634 kgCO₂e",color:"var(--pacom-chart-series-1)"},{name:"照明用电碳排",pct:28.6,detail:"335 kgCO₂e",color:"var(--pacom-chart-series-2)"},{name:"设备与基础负荷",pct:17.2,detail:"201 kgCO₂e",color:"var(--pacom-chart-series-4)"}]}},sc=[{name:"14:00–16:00 峰值时段（主空调主机 + FCU）",pct:88,detail:"峰值 42.6 kW",color:"var(--pacom-status-warning)"},{name:"10:00–12:00 上午高峰（实验区全负荷）",pct:76,detail:"36.8 kW",color:"var(--pacom-chart-series-1)"},{name:"19:00–21:00 晚间值守（基础照明与通风）",pct:29,detail:"14.2 kW",color:"var(--pacom-chart-series-3)"}],Ca=[1,3,4,2,5,6].map(e=>`var(--pacom-chart-series-${e})`);function Ml(e){return e<Ca.length?"none":`${4+Math.floor(e/Ca.length)*2} 3`}function Hs(e){return`<svg aria-hidden="true" width="20" height="8" viewBox="0 0 20 8" style="flex:none"><line x1="1" x2="19" y1="4" y2="4" stroke="${Ca[e%Ca.length]}" stroke-width="2" stroke-linecap="round" stroke-dasharray="${Ml(e)}"/></svg>`}function Ws(e){let t=0;for(const a of e)t=Math.imul(t,31)+a.charCodeAt(0)>>>0;return t%Ca.length}function ic(e,t){const a=new Set(e),o=new Map([...t].filter(([r])=>a.has(r))),s=new Set(o.values());for(const r of[...a].sort()){if(o.has(r))continue;const i=Ws(r);let p=0,h=i;for(;s.has(h);)p++,h=Math.floor(p/Ca.length)*Ca.length+(i+p)%Ca.length;o.set(r,h),s.add(h)}return o}function lc(e,t){const a=Number(String(e).replaceAll(",","")),o=t??"";return Number.isFinite(a)?o==="kWh"&&Math.abs(a)>=1e4?{value:(a/1e3).toFixed(1),unit:"MWh",title:`精确值：${a.toLocaleString("en-US")} kWh`}:{value:Number.isInteger(a)?a.toLocaleString("en-US"):a.toLocaleString("en-US",{maximumFractionDigits:1}),unit:o,title:`${a.toLocaleString("en-US")} ${o}`.trim()}:{value:e,unit:o,title:`${e} ${o}`.trim()}}function rc(e,t){const a=Math.max(...e.series.map(S=>Math.max(S.value,S.baseline??0)),1),o=46,s=34,r=36,i=Math.max(e.series.length*(o+s)+r*2,620),p=228,h=184,v=132,c=[0,.25,.5,.75,1].map(S=>{const g=Math.round(h-S*v);return`<line x1="${r-8}" y1="${g}" x2="${i-18}" y2="${g}" stroke="color-mix(in oklch, var(--pacom-stroke-light) 55%, transparent)" stroke-dasharray="${S===0?"0":"3 3"}" />`}).join(""),b=e.series.map((S,g)=>{const k=r+g*(o+s),I=Math.max(0,Math.round(S.value/a*v)),f=h-I,u=typeof S.baseline=="number"&&S.value>S.baseline*1.08,y=u?`<rect x="${k-8}" y="34" width="${o+16}" height="${h-34}" rx="8" fill="color-mix(in oklch, var(--pacom-status-critical) 9%, transparent)" />`:"",E=typeof S.baseline=="number"?`<line x1="${k-5}" y1="${Math.round(h-S.baseline/a*v)}" x2="${k+o+5}" y2="${Math.round(h-S.baseline/a*v)}" stroke="var(--pacom-chart-series-2)" stroke-width="1.5" stroke-dasharray="3 2" opacity="0.6" />`:"",B=t&&(u||g===1)?`<g><title>${u?"事件：告警触发 / 负荷超基线":"事件：执行节能排程下发"}</title><circle cx="${k+o/2}" cy="18" r="7" fill="${u?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"}" /><text x="${k+o/2}" y="21" text-anchor="middle" font-size="8.5" font-weight="500" fill="var(--pacom-surface-card)">${u?"!":"S"}</text></g>`:"",Y=S.value>=1e4?`${(S.value/1e3).toFixed(1)}k`:S.value.toLocaleString("en-US");return`
        ${y}
        ${E}
        ${B}
        <g>
          <title>${n(S.label)}：实测 ${S.value.toLocaleString("en-US")} ${n(e.unit)}${S.baseline!==void 0?` / 基线 ${S.baseline.toLocaleString("en-US")} ${n(e.unit)}`:""}</title>
          <rect x="${k}" y="${f}" width="${o}" height="${I}" rx="7" fill="${u?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"}" opacity="0.88" />
        </g>
        <text x="${k+o/2}" y="${f-8}" text-anchor="middle" font-size="11" font-weight="500" fill="var(--pacom-text-primary)">${Y}</text>
        <text x="${k+o/2}" y="${h+22}" text-anchor="middle" font-size="11" fill="var(--pacom-text-secondary)">${n(S.label)}</text>
      `}).join("");return`
    <svg viewBox="0 0 ${i} ${p}" style="width:100%; height:232px; display:block;" role="img" aria-label="${n(e.category)} 趋势图">
      ${c}
      ${b}
    </svg>
  `}function cc(e){const t=e.connectivity==="offline";if(e.category==="hvac"){const a=Number(e.telemetry.setpoint?.value??24);return[{id:`${e.id}:temp`,deviceId:e.id,deviceName:e.name,pointKey:"temp",label:"室内温度",unit:"°C",points:t?[23.8,24,24.1,null,null,null,null,null]:[a+.8,a+.6,a+.3,a,a-.2,a+.1,a+.2,a],offline:t},{id:`${e.id}:setpoint`,deviceId:e.id,deviceName:e.name,pointKey:"setpoint",label:"设定温度",unit:"°C",points:t?[24,24,24,null,null,null,null,null]:[a,a,a,a,a,a,a,a],offline:t},{id:`${e.id}:valve`,deviceId:e.id,deviceName:e.name,pointKey:"valve",label:"冷阀开度",unit:"%",points:t?[42,46,51,null,null,null,null,null]:[20,24,38,62,74,68,52,30],offline:t}]}if(e.category==="lighting"){const a=Number(e.telemetry.dimming?.value??60);return[{id:`${e.id}:dimming`,deviceId:e.id,deviceName:e.name,pointKey:"dimming",label:"回路亮度",unit:"%",points:[0,0,Math.round(a*.8),a,a,Math.round(a*.6),a,Math.round(a*.9)],offline:t},{id:`${e.id}:power`,deviceId:e.id,deviceName:e.name,pointKey:"power",label:"实时功率",unit:"W",points:[12,12,220,285,290,175,280,245],offline:t}]}if(e.category==="sensor"){const a=Number(e.telemetry.temp?.value??23.4);return[{id:`${e.id}:temp`,deviceId:e.id,deviceName:e.name,pointKey:"temp",label:"室内温度",unit:"°C",points:[a-.5,a-.3,a,a+.3,a+.5,a+.2,a+.1,a],offline:t},{id:`${e.id}:co2`,deviceId:e.id,deviceName:e.name,pointKey:"co2",label:"CO₂ 浓度",unit:"ppm",points:[410,415,440,520,580,540,495,430],offline:t},{id:`${e.id}:humidity`,deviceId:e.id,deviceName:e.name,pointKey:"humidity",label:"相对湿度",unit:"%RH",points:[49,50,51,52,53,51,50,49],offline:t}]}return[{id:`${e.id}:latency`,deviceId:e.id,deviceName:e.name,pointKey:"latency",label:"心跳延迟",unit:"ms",points:[16,18,17,19,18,17,18,18],offline:t}]}function dc(e){const t=e.points.filter(p=>typeof p=="number");if(!t.length)return{min:"-",avg:"-",max:"-",curr:"离线"};const a=Math.min(...t),o=Math.max(...t),s=t.reduce((p,h)=>p+h,0)/t.length,r=e.points[e.points.length-1],i=p=>Math.abs(p)<100&&!Number.isInteger(p)?p.toFixed(1):Math.round(p).toString();return{min:i(a),avg:s.toFixed(Math.abs(s)<100?1:0),max:i(o),curr:typeof r=="number"?i(r):"离线"}}function pc(e,t,a){const o=["00:00","03:00","06:00","09:00","12:00","15:00","18:00","21:00"];if(!e.length)return'<div class="pacom-empty-state"><strong>尚未勾选设备测点</strong><span>请在左侧展开设备并勾选 1 个或多个测点以开始多点时序对比。</span></div>';const s=(i,p)=>{const f=[];for(const H of i)for(const oe of H.points)typeof oe=="number"&&f.push(oe);const u=f.length?Math.min(...f)*.92:0,y=f.length?Math.max(...f)*1.08:100,E=Math.max(y-u,1),B=[0,.5,1].map(H=>{const oe=Math.round(26+106*(1-H)),ue=(u+E*H).toFixed(E<15?1:0);return`
          <line x1="44" y1="${oe}" x2="662" y2="${oe}" stroke="color-mix(in oklch, var(--pacom-stroke-light) 50%, transparent)" stroke-dasharray="${H===0?"0":"3 3"}" />
          <text x="38" y="${oe+3}" text-anchor="end" font-size="10" fill="var(--pacom-text-secondary)">${ue}</text>
        `}).join(""),Y=o.map((H,oe)=>`<text x="${44+oe/(o.length-1)*618}" y="152" text-anchor="middle" font-size="10" fill="var(--pacom-text-secondary)">${H}</text>`).join(""),X=i.map((H,oe)=>{const ue=Ca[H.colorIdx%Ca.length],Ie=H.points,fe=[];let xe=44,Pe=26+106/2,G=!1;Ie.forEach((D,C)=>{const z=44+C/(Ie.length-1)*618;if(typeof D=="number"){const P=26+106*(1-(D-u)/E);fe.push(`${z.toFixed(1)},${P.toFixed(1)}`),xe=z,Pe=P}else G=!0});const de=a?Ie.map((D,C)=>{if(typeof D!="number")return null;const z=44+C/(Ie.length-1)*618,W=26+106*(1-(D*.96-u)/E);return`${z.toFixed(1)},${W.toFixed(1)}`}).filter(Boolean).join(" "):"";return`
          ${de?`<polyline fill="none" stroke="${ue}" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.42" points="${de}" />`:""}
          ${fe.length?`<polyline fill="none" stroke="${ue}" stroke-width="2" stroke-dasharray="${Ml(H.colorIdx)}" stroke-linecap="round" stroke-linejoin="round" points="${fe.join(" ")}" />`:""}
          ${G?`<line x1="${xe.toFixed(1)}" y1="${Pe.toFixed(1)}" x2="662" y2="${Pe.toFixed(1)}" stroke="var(--pacom-status-offline)" stroke-width="1.6" stroke-dasharray="4 4" /><text x="658" y="${Pe-6}" text-anchor="end" font-size="10" fill="var(--pacom-status-warning)">No Data（断流离线）</text>`:""}
        `}).join(""),ae=`
      <g><title>09:00 自动执行早间预冷排程</title><circle cx="${44+3/7*618}" cy="12" r="6" fill="var(--pacom-chart-series-1)" /><text x="${44+3/7*618}" y="14.8" text-anchor="middle" font-size="7.5" font-weight="500" fill="var(--pacom-surface-card)">S</text></g>
      <g><title>15:00 VAV-02 通信离线告警</title><circle cx="${44+5/7*618}" cy="12" r="6" fill="var(--pacom-status-warning)" /><text x="${44+5/7*618}" y="15" text-anchor="middle" font-size="8" fill="var(--pacom-surface-card)">!</text></g>
    `,ee=i.map((H,oe)=>{const ue=dc(H);return`
          <tr>
            <td><span style="display:inline-flex; align-items:center; gap:6px;">${Hs(H.colorIdx)}${n(H.deviceName)} ｜ ${n(H.label)}</span></td>
            <td><strong>${n(ue.curr)}</strong> <span class="pacom-row-sub">${n(H.unit)}</span></td>
            <td>${n(ue.min)} <span class="pacom-row-sub">${n(H.unit)}</span></td>
            <td>${n(ue.avg)} <span class="pacom-row-sub">${n(H.unit)}</span></td>
            <td>${n(ue.max)} <span class="pacom-row-sub">${n(H.unit)}</span></td>
          </tr>`}).join("");return`
      <div class="pacom-card" style="padding:14px 16px; gap:10px;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
          <strong role="heading" aria-level="3" style="font-size:13px;">${n(p)}</strong>
          <div style="display:flex; gap:10px; flex-wrap:wrap; font-size:12px;">
            ${i.map((H,oe)=>`<span style="display:inline-flex; align-items:center; gap:5px;">${Hs(H.colorIdx)}${n(H.deviceName)}｜${n(H.label)}</span>`).join("")}
          </div>
        </div>
        <svg viewBox="0 0 680 158" style="width:100%; height:158px; display:block;">
          ${B}
          ${Y}
          ${ae}
          ${X}
        </svg>
        <div class="pacom-table-wrap" data-scroll-pane="${n(p)}" style="border-top:var(--hw) solid var(--pacom-border-subtle); padding-top:6px;">
          <table class="pacom-table" style="font-size:12px;">
            <thead><tr><th>测点</th><th>当前值</th><th>最小值 (Min)</th><th>平均值 (Avg)</th><th>最大值 (Max)</th></tr></thead>
            <tbody>${ee}</tbody>
          </table>
        </div>
      </div>
    `};if(t==="shared")return s(e,"单图叠合对比（Shared）");const r=new Map;for(const i of e){const p=r.get(i.unit)??[];p.push(i),r.set(i.unit,p)}return Array.from(r.entries()).map(([i,p])=>s(p,`按单位分组泳道（${i}）`)).join("")}function uc(e){const t=[["时段",`数值 (${e.unit})`,`基线 (${e.unit})`].map(va).join(","),...e.series.map(r=>[r.label,r.value,r.baseline].map(va).join(","))],a=new Blob([`\uFEFF${t.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),o=URL.createObjectURL(a),s=document.createElement("a");s.href=o,s.download=`pacom-${e.category}-${e.range}.csv`,s.click(),URL.revokeObjectURL(o)}function mc(e){const t=["00:00","03:00","06:00","09:00","12:00","15:00","18:00","21:00"],a=["时间",...e.map(p=>`${p.deviceName}｜${p.label}(${p.unit})`)].map(va).join(","),o=t.map((p,h)=>[p,...e.map(v=>v.points[h]??"No Data")].map(va).join(",")),s=new Blob([`\uFEFF${[a,...o].join(`
`)}`],{type:"text/csv;charset=utf-8;"}),r=URL.createObjectURL(s),i=document.createElement("a");i.href=r,i.download="pacom-timeseries-export.csv",i.click(),URL.revokeObjectURL(r)}async function fc(e,t,a){const o=new URLSearchParams(window.location.hash.split("?")[1]??""),s=o.get("tab"),r=o.get("cat"),i=o.get("device"),p=o.get("points"),h=o.get("mode"),v=o.get("interval");let c=s==="timeseries"?"timeseries":r&&No.some(Ve=>Ve.id===r)?r:"energy",b="7d",S="2026-11-16",g="2026-11-23";const k=await t.getSpatialTree(),I=Na(k,a.scope),f=!!a.scope.allowedZoneIds?.length||a.role==="operator"||a.role==="space_user",u=t.mode!=="demo";function y(Ve){if(I.projects.length===0)return{scope:{level:"all-projects"},scopeId:"",scopeLabel:"暂无授权空间",floorIds:[]};if(Ve.level==="all-projects")return{scope:Ve,scopeId:"",scopeLabel:"全部项目",floorIds:I.floors.map(T=>T.id)};const Be=I.floors[0],ze=Be?I.buildings.find(T=>T.id===Be.buildingId):I.buildings[0],N=ze?I.projects.find(T=>T.id===ze.projectId):I.projects[0],U=()=>Be&&ze&&N?{scope:{level:"floor",projectId:N.id,buildingId:ze.id,floorId:Be.id},scopeId:Be.id,scopeLabel:`${N.name} / ${ze.name} / ${Be.name}`,floorIds:[Be.id]}:ze&&N?{scope:{level:"building",projectId:N.id,buildingId:ze.id},scopeId:f?"":ze.id,scopeLabel:`${N.name} / ${ze.name}`,floorIds:[]}:{scope:{level:"project",projectId:N.id},scopeId:f?"":N.id,scopeLabel:N.name,floorIds:[]};if(Ve.level==="floor"){const T=I.floors.find(we=>we.id===Ve.floorId);if(T){const we=I.buildings.find(ne=>ne.id===T.buildingId),_=we?I.projects.find(ne=>ne.id===we.projectId):void 0;return{scope:{level:"floor",projectId:_?.id??Ve.projectId,buildingId:we?.id??Ve.buildingId,floorId:T.id},scopeId:T.id,scopeLabel:[_?.name,we?.name,T.name].filter(Boolean).join(" / "),floorIds:[T.id]}}return U()}if(Ve.level==="building"){const T=I.buildings.find(we=>we.id===Ve.buildingId);if(T){const we=I.projects.find(_=>_.id===T.projectId);return{scope:{level:"building",projectId:we?.id??Ve.projectId,buildingId:T.id},scopeId:f?"":T.id,scopeLabel:[we?.name,T.name].filter(Boolean).join(" / "),floorIds:I.floors.filter(_=>_.buildingId===T.id).map(_=>_.id)}}return U()}if(Ve.level==="project"){const T=I.projects.find(we=>we.id===Ve.projectId);if(T){const we=new Set(I.buildings.filter(_=>_.projectId===T.id).map(_=>_.id));return{scope:{level:"project",projectId:T.id},scopeId:f?"":T.id,scopeLabel:T.name,floorIds:I.floors.filter(_=>we.has(_.buildingId)).map(_=>_.id)}}return U()}return U()}const E=y(on());let B=E.scope;const Y=Xn();let X=!1,ae=E.scopeId,ee=E.scopeLabel,H=E.floorIds,oe="chart",ue=!u,Ie="breakdown",fe=!1,xe=[],Pe=null,G=null,de=0,D=0,C=[],z=!1,P="",W=[];const ve=new Map;let qe=[],ot=new Map;const te=new Set,ce=new Set;let et=[];function Fe(Ve){if(ve.clear(),qe=[],u){te.clear(),ce.clear(),et=[];return}W.forEach(ze=>{const N=cc(ze).map(U=>({...U,colorIdx:Ws(U.id)}));ve.set(ze.id,N),qe.push(...N)}),te.clear(),ce.clear();const Be=[];if(Ve&&p?p.split(",").forEach(ze=>{qe.some(N=>N.id===ze)&&Be.push(ze)}):Ve&&i&&ve.has(i)&&(ve.get(i)??[]).slice(0,2).forEach(ze=>Be.push(ze.id)),!Be.length){const ze=W.find(T=>T.category==="hvac"),N=W.find(T=>T.category==="sensor"),U=W.find(T=>T.category==="lighting");ze&&(ve.get(ze.id)??[]).slice(0,2).forEach(T=>Be.push(T.id)),N&&(ve.get(N.id)??[]).slice(0,1).forEach(T=>Be.push(T.id)),U&&(ve.get(U.id)??[]).slice(0,1).forEach(T=>Be.push(T.id)),Be.length||qe.slice(0,3).forEach(T=>Be.push(T.id))}Be.forEach(ze=>te.add(ze)),W.filter((ze,N)=>N<2||(ve.get(ze.id)??[]).some(U=>te.has(U.id))).forEach(ze=>ce.add(ze.id)),et=[{id:"fav-hvac",name:"空调温控与 CO₂ 联动对照",pointIds:qe.filter(ze=>ze.pointKey==="temp"||ze.pointKey==="setpoint"||ze.pointKey==="co2").slice(0,4).map(ze=>ze.id),mode:"grouped",interval:"1h"},{id:"fav-light",name:"照明回路亮度与功率对比",pointIds:qe.filter(ze=>ze.pointKey==="dimming"||ze.pointKey==="power").slice(0,4).map(ze=>ze.id),mode:"grouped",interval:"15m"}]}async function K(Ve){if(u)return;const Be=++D,ze=[...H];Ve||(W=[],Fe(!1));const N=await Promise.allSettled(ze.map(async U=>ka(await t.getFloorDevices(U),U,a.scope)));Be===D&&(C=ze.filter((U,T)=>N[T]?.status==="rejected"),W=N.flatMap(U=>U.status==="fulfilled"?U.value:[]),Fe(Ve),!Ve&&c==="timeseries"&&Ge())}await K(!0);let F=h==="shared"||h==="grouped"?h:"grouped",ge=v==="15m"||v==="1h"||v==="1d"?v:"1h",We=!1,le="";function je(){return b==="custom"&&!u?"30d":b==="custom"?"7d":b}async function $e(){const Ve=++de,Be=ae,ze=ee,N=c==="timeseries"?"energy":c,U=je();if(!Be){Pe=null,G=null,xe=[],P="";const T=new Set(H),we=f?I.floors.filter(ne=>T.has(ne.id)).map(ne=>{const He=I.buildings.find(Xe=>Xe.id===ne.buildingId),it=I.projects.find(Xe=>Xe.id===He.projectId);return{id:ne.id,label:[it.name,He.name,ne.name].join(" / "),key:ca({level:"floor",projectId:it.id,buildingId:He.id,floorId:ne.id})}}):I.projects.map(ne=>({id:ne.id,label:ne.name,key:ca({level:"project",projectId:ne.id})}));if(z=we.length>0&&c!=="timeseries",Ge(),!z)return;const _=await Promise.all(we.map(async ne=>{try{const He=await t.getAnalysisReport(N,U,ne.id);if(He.scopeId!==ne.id||He.category!==N||He.range!==U)throw Error("返回的报表范围不符");const it=He.kpis[0];return{...ne,value:it?[it.label,it.value,it.unit].filter(Boolean).join(" "):"暂无指标"}}catch(He){return{...ne,value:ga(He).status==="forbidden"?"无权查看报表":"报表读取失败"}}}));if(Ve!==de)return;xe=_,z=!1,Ge();return}z=!0,P="",Ge();try{const T=await t.getAnalysisReport(N,U,Be);if(Ve!==de)return;if(T?.scopeId!==Be||T.category!==N||T.range!==U)throw new Error("报表范围、分类或期间与当前选择不一致，请重新加载。");Pe=T,G={scopeId:Be,scopeLabel:ze,category:N,range:U},z=!1,Ge()}catch(T){if(Ve!==de)return;Pe=null,G=null,z=!1,P=T instanceof Error?T.message:String(T),Ge()}}function Ge(){if(X&&Y.deferWhileComposing(Ge))return;if(!I.projects.length){La(e,"analysis",{scrollContext:[c,ca(B)],body:`
          <div class="pacom-workspace-tools">
            ${Y.render({placement:"content",tree:I,session:a,scope:B,isOpen:X})}
          </div>

          <div class="pacom-content-page">
            <div class="pacom-card">
              <div class="pacom-empty-state">
                <strong>当前无可分析空间</strong>
                <span>您的账号暂未分配可查看的项目或楼层范围，请联系管理员授权。</span>
              </div>
            </div>
          </div>
      `});return}const Ve=c==="timeseries",Be=c==="timeseries"?"energy":c,ze=je(),N=!!(!z&&!P&&Pe&&G&&G.scopeId===ae&&G.category===Be&&G.range===ze),U=No.find($=>$.id===Be)??No[0],T=N?Pe:null,we=B.level==="floor"?B.floorId:null,_=we?I.floors.find($=>$.id===we):I.floors.find($=>H.includes($.id)&&!!$.plan?.imageUrl),ne=T?T.zoneBreakdown.filter($=>$.status==="warning"):[],He=oc[Be],it=T?Math.max(...T.zoneBreakdown.map($=>$.value),1):1,Xe=qe.filter($=>te.has($.id));ot=ic(Xe.map($=>$.id),ot);for(const $ of qe)$.colorIdx=ot.get($.id)??Ws($.id);const ht=Ve?!C.length&&!u&&!z&&Xe.length>0:N;La(e,"analysis",{scrollContext:[c,ca(B)],body:`
          <div class="pacom-workspace-tools">
            ${Y.render({placement:"content",tree:I,session:a,scope:B,isOpen:X})}
            <div class="pacom-workspace-actions">
              <select class="pacom-select" name="analysisRange" data-range-select aria-label="选择时间范围" style="height:32px; width:108px;">
                <option value="today" ${b==="today"?"selected":""}>今日</option>
                <option value="7d" ${b==="7d"?"selected":""}>近 7 天</option>
                <option value="30d" ${b==="30d"?"selected":""}>近 30 天</option>
                ${u?"":`<option value="custom" ${b==="custom"?"selected":""}>自定义范围</option>`}
              </select>
              <button class="pacom-btn" data-export-csv="1" ${ht?"":"disabled"}>导出 CSV</button>
              ${!Ve&&ae?`<button class="pacom-btn ${fe?"pacom-btn--primary":""}" data-toggle-canvas="1">${fe?"关闭对照":"空间对照"}</button>`:""}
            </div>
          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="分析维度">
            ${No.map($=>`<button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${c===$.id}" data-cat="${$.id}">${$.label}</button>`).join("")}
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${c==="timeseries"}" data-cat="timeseries">多点时序</button>
          </nav>
          ${b==="custom"?`
              <div class="pacom-header-toolbar" style="justify-content:flex-end;">
                <div style="display:inline-flex; align-items:center; gap:8px; font-size:12px;">
                  <span class="pacom-row-sub">自定义统计区间（最长支持 371 天）：</span>
                  <input class="pacom-input" name="customStart" type="date" style="width:136px; height:28px;" value="${n(S)}" data-custom-start />
                  <span class="pacom-row-sub">至</span>
                  <input class="pacom-input" name="customEnd" type="date" style="width:136px; height:28px;" value="${n(g)}" data-custom-end />
                </div>
              </div>`:""}


        ${!ae&&!Ve?`<section class="pacom-settings-card pacom-project-directory" aria-label="${f?"分楼层分析":"分项目分析"}"><h3 class="pacom-section-title">${f?"授权楼层":"项目"} · ${U?.label??Be}</h3>
                ${z?'<p role="status">正在读取各范围的报表…</p>':xe.map($=>`<button type="button" class="pacom-project-directory-row" data-global-space-pick="${n($.key)}">
                <strong>${n($.label)}</strong><span>${n($.value)} ${Ae("chevron-right",16)}</span></button>`).join("")||"<p>暂无可分析的楼层</p>"}
              </section>`:Ve?u?`
              <div class="pacom-content-page">
                <div class="pacom-card">
                  <div class="pacom-empty-state">
                    <strong>暂未接入实时历史时序接口</strong>
                    <span>当前正式环境不生成合成历史曲线，待后端开放多点历史遥测接口后启用对比与导出。</span>
                  </div>
                </div>
              </div>`:`
            ${C.length?`<p role="status">${C.length} 个楼层的设备点位尚未读取，完整时序清单暂不能导出。<button type="button" class="pacom-btn" data-retry-points>重新读取</button></p>`:""}
            <div class="pacom-subnav-layout">
              <aside class="pacom-left-pane" style="--pacom-sidebar-width:296px;">
                <div class="pacom-pane-toolbar">
                  <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span role="heading" aria-level="2">设备 → 测点树</span>
                    <span class="pacom-row-sub">已选 ${Xe.length} 个测点</span>
                  </div>
                  <div style="display:flex; flex-direction:column; gap:4px;">
                    <span class="pacom-row-sub">常用收藏视图</span>
                    ${et.map($=>`<button type="button" class="pacom-btn" style="height:28px; justify-content:flex-start; font-size:12px;" data-load-fav="${n($.id)}">${Ae("star",14)}<span style="overflow:hidden;text-overflow:ellipsis;">${n($.name)}</span></button>`).join("")}
                    <button type="button" class="pacom-btn pacom-btn--ghost" style="height:26px; font-size:12px;" data-save-fav="1">+ 保存当前为收藏</button>
                  </div>
                </div>
                <div class="pacom-list">
                  ${W.map($=>{const L=ve.get($.id)??[],O=ce.has($.id),R=L.filter(pe=>te.has(pe.id)).length;return`
                        <div style="display:flex; flex-direction:column; gap:2px;">
                          <button type="button" class="pacom-row" data-ts-expand="${n($.id)}" style="cursor:pointer; justify-content:space-between;" title="${n($.name)}">
                            <div style="display:flex; align-items:center; gap:6px; min-width:0; flex:1;">
                              <span style="display:inline-flex; transition:transform 140ms ease; transform:rotate(${O?"0deg":"-90deg"}); opacity:0.65;">${nc}</span>
                              <div style="min-width:0; flex:1; text-align:left;">
                                <div class="pacom-row-title" style="font-size:13px;">${n($.name)}</div>
                                <div class="pacom-row-sub">${L.length} 个测点 ｜ ${$.connectivity==="online"?"在线":"离线"}</div>
                              </div>
                            </div>
                            ${R>0?`<span class="pacom-badge pacom-badge--accent">${R}</span>`:""}
                          </button>
                          ${O?`<div style="display:flex; flex-direction:column; gap:2px; padding-left:20px; padding-bottom:4px;">
                                  ${L.map(pe=>{const Se=te.has(pe.id);return`
                                        <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding:5px 8px; border-radius:var(--pacom-control-radius); cursor:pointer; font-size:12px; background:${Se?"var(--pacom-surface-recessed)":"transparent"};">
                                          <span style="display:inline-flex; align-items:center; gap:6px;">
                                            <input type="checkbox" name="tsPoint-${n(pe.id)}" data-ts-point="${n(pe.id)}" ${Se?"checked":""} />
                                            ${Hs(pe.colorIdx)}
                                            <span style="color:var(--pacom-text-primary);">${n(pe.label)}</span>
                                          </span>
                                          <span class="pacom-row-sub">${n(pe.unit)}</span>
                                        </label>`}).join("")}
                                </div>`:""}
                        </div>`}).join("")}
                </div>
              </aside>
              <div class="pacom-subnav-main">
                ${le?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${n(le)}</span></div>`:""}
                <div class="pacom-section-head">
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    <h2 class="pacom-section-title">多测点实时遥测对比（Time Series）</h2>
                    <span class="pacom-row-sub" style="display:inline-flex; align-items:center; gap:6px;">${Ae("clock",12)} 排程(S) ｜ ${Ae("triangle-alert",12)} 告警(!) ｜ 虚线为断流/上周同期</span>
                  </div>
                  <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                    <label style="display:inline-flex; align-items:center; gap:6px; font-size:12px; color:var(--pacom-text-secondary); cursor:pointer;">
                      <span>对比上周同期</span>
                      <button type="button" class="pacom-switch" role="switch" aria-checked="${We}" data-ts-compare="1" aria-label="叠加对比上周同期曲线">
                        <span class="pacom-switch-thumb"></span>
                      </button>
                    </label>
                    <select class="pacom-select" name="tsInterval" data-ts-interval aria-label="采样粒度" style="height:28px; font-size:12px;">
                      <option value="15m" ${ge==="15m"?"selected":""}>15 分钟</option>
                      <option value="1h" ${ge==="1h"?"selected":""}>1 小时</option>
                      <option value="1d" ${ge==="1d"?"selected":""}>1 天</option>
                    </select>
                    <div class="pacom-tabs" role="group" aria-label="时序单位分组">
                      <button class="pacom-tab" aria-pressed="${F==="grouped"}" data-ts-mode="grouped">按单位分组</button>
                      <button class="pacom-tab" aria-pressed="${F==="shared"}" data-ts-mode="shared">单图叠合</button>
                    </div>
                    <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-ts-share="1">复制分享链接</button>
                  </div>
                </div>
                ${pc(Xe,F,We)}
              </div>
            </div>`:P?`
              <div class="pacom-content-page">
                <div class="pacom-alert-banner">分析报表加载失败：${n(P)}</div>
              </div>`:T?`
            <div class="pacom-content-page">
              <div class="pacom-kpi-strip" role="region" aria-label="核心统计指标">
                ${T.kpis.map($=>{const L=lc($.value,$.unit);return`
                      <div class="pacom-kpi-cell" title="${n(L.title)}">
                        <span class="pacom-kpi-label">${n($.label)}</span>
                        <div class="pacom-kpi-value">
                          <span>${n(L.value)}</span>
                          ${L.unit?`<span class="pacom-kpi-unit">${n(L.unit)}</span>`:""}
                        </div>
                        <span class="pacom-kpi-delta">${n($.delta??"")}</span>
                      </div>`}).join("")}
              </div>

              <section class="pacom-section">
                <div class="pacom-section-head">
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    <h2 class="pacom-section-title">${n(U?.label??"趋势")}趋势（${n(T.unit)}）</h2>
                    ${u?"":'<span class="pacom-badge pacom-badge--online">数据完整度 99.4%</span>'}
                    <span class="pacom-row-sub">口径：${n(ee)} ｜ 更新于 ${n(T.updatedAt.slice(5,16).replace("T"," "))}</span>
                  </div>
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    ${u?"":`<label style="display:inline-flex; align-items:center; gap:6px; font-size:12px; color:var(--pacom-text-secondary); cursor:pointer;">
                      <span>叠加事件标记</span>
                      <button type="button" class="pacom-switch" role="switch" aria-checked="${ue}" data-toggle-events="1" aria-label="叠加告警与指令事件标记">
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
                      ${ne.length>0?`关注：${ne.map($=>n($.zoneName)).join("、")} 指标偏高，建议前往场景优化启停时段。`:u?"":`${n(U?.desc??"空间运行洞察")} ｜ ${n(He.summary)}`}
                    </span>
                    <button class="pacom-btn pacom-btn--ghost" style="height:26px; padding:0 8px; font-size:12px;" data-go-strategy="1">去场景优化 →</button>
                  </div>
                  ${oe==="chart"?T.series.length?rc(T,ue&&!u):"<p>当前期间暂无趋势记录</p>":`
                      <div class="pacom-table-wrap">
                        <table class="pacom-table">
                          <thead>
                            <tr>
                              <th>统计时段</th>
                              <th>实测值（${n(T.unit)}）</th>
                              <th>基线参考</th>
                              <th>状态</th>
                            </tr>
                          </thead>
                          <tbody>
                            ${T.series.map($=>{const L=typeof $.baseline=="number"&&$.value>$.baseline*1.08;return`
                                  <tr>
                                    <td><strong>${n($.label)}</strong></td>
                                    <td>${$.value.toLocaleString("en-US")}</td>
                                    <td>${$.baseline!==void 0?$.baseline.toLocaleString("en-US"):"-"}</td>
                                    <td><span class="pacom-badge ${$.baseline===void 0?"pacom-badge--neutral":L?"pacom-badge--warning":"pacom-badge--online"}">${$.baseline===void 0?"无基线":L?"超基线":"正常"}</span></td>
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
                    <span class="pacom-row-sub">${T.zoneBreakdown.length} 个功能区</span>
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
                          ${T.zoneBreakdown.map($=>{const L=Math.max(0,Math.round($.value/it*100));return`
                                <tr>
                                  <td style="font-weight:500;">${n($.zoneName.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</td>
                                  <td style="width:140px;">
                                    <div style="height:6px; border-radius:999px; background:var(--pacom-surface-recessed); overflow:hidden;">
                                      <div style="width:${L}%; height:100%; border-radius:999px; background:${$.status==="warning"?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"};"></div>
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
                    <h2 class="pacom-section-title">${fe?`${n(_?.name??"当前范围")} 空间对照预览`:u?"报表范围":Be==="energy"&&Ie==="load"?"峰谷负荷分布（Load Profile）":He.title}</h2>
                    ${!u&&!fe&&Be==="energy"?`
                        <div class="pacom-tabs" role="group" aria-label="能源分项与负荷">
                          <button class="pacom-tab" aria-pressed="${Ie==="breakdown"}" data-energy-right="breakdown">分项构成</button>
                          <button class="pacom-tab" aria-pressed="${Ie==="load"}" data-energy-right="load">峰谷负荷</button>
                        </div>`:`<span class="pacom-row-sub">${fe?"与首页状态独立":u?"":"当前周期结构占比"}</span>`}
                  </div>
                  <div class="pacom-card" style="flex:1; justify-content:center; gap:14px;">
                    ${fe?_?.plan?.imageUrl?`<img class="pacom-plan-img" src="${n(_.plan.imageUrl)}" alt="${n(_.name)} 平面图预览" style="max-height:240px; margin:0 auto;" />`:'<div class="pacom-empty-state"><strong>当前范围暂无平面图</strong><span>该楼层尚未上传平面图或当前选择为汇总范围。</span></div>':u?`<strong>${n(ee)}</strong><span class="pacom-row-sub">已返回 ${T.series.length} 个统计时段、${T.zoneBreakdown.length} 个功能区。分项节能与舒适带数据尚未接入。</span>`:`
                        ${Be==="environment"?`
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
                        ${(Be==="energy"&&Ie==="load"?sc:He.items).map($=>`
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
                      <strong>正在加载 ${n(ee)} 的分析报表…</strong>
                      <span>数据加载完成前已暂停图表与导出操作，避免跨范围错配。</span>
                    </div>
                  </div>
                </div>`}
    `}),Y.bind(e,{onToggle:()=>{X=!X,Ge(),X&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{X=!1},onPick:$=>{const L=y($);B=L.scope,ae=L.scopeId,ee=L.scopeLabel,H=L.floorIds,X=!1,G=null,K(!1),$e()}}),e.querySelector("[data-retry-points]")?.addEventListener("click",()=>{K(!1)}),e.querySelectorAll("[data-cat]").forEach($=>{$.addEventListener("click",()=>{c=$.dataset.cat??"energy",le="",c==="timeseries"?Ge():$e()})}),e.querySelector("[data-range-select]")?.addEventListener("change",$=>{b=$.currentTarget.value??"7d",$e()}),e.querySelector("[data-custom-start]")?.addEventListener("change",$=>{S=$.currentTarget.value}),e.querySelector("[data-custom-end]")?.addEventListener("change",$=>{g=$.currentTarget.value}),e.querySelectorAll("[data-chart-mode]").forEach($=>{$.addEventListener("click",()=>{oe=$.dataset.chartMode??"chart",Ge()})}),e.querySelector("[data-toggle-events]")?.addEventListener("click",()=>{ue=!ue,Ge()}),e.querySelectorAll("[data-energy-right]").forEach($=>{$.addEventListener("click",()=>{Ie=$.dataset.energyRight??"breakdown",Ge()})}),e.querySelector("[data-export-csv]")?.addEventListener("click",()=>{Ve?ht&&mc(Xe):N&&T&&uc(T)}),e.querySelector("[data-toggle-canvas]")?.addEventListener("click",()=>{fe=!fe,Ge()}),e.querySelector("[data-go-strategy]")?.addEventListener("click",()=>{window.location.hash="#scenes"}),e.querySelectorAll("[data-ts-expand]").forEach($=>{$.addEventListener("click",()=>{const L=$.dataset.tsExpand;L&&(ce.has(L)?ce.delete(L):ce.add(L),Ge())})}),e.querySelectorAll("[data-ts-point]").forEach($=>{$.addEventListener("change",()=>{const L=$.dataset.tsPoint;L&&($.checked?te.add(L):te.delete(L),le="",Ge())})}),e.querySelectorAll("[data-ts-mode]").forEach($=>{$.addEventListener("click",()=>{F=$.dataset.tsMode??"grouped",Ge()})}),e.querySelector("[data-ts-interval]")?.addEventListener("change",$=>{ge=$.currentTarget.value??"1h",Ge()}),e.querySelector("[data-ts-compare]")?.addEventListener("click",()=>{We=!We,Ge()}),e.querySelector("[data-ts-share]")?.addEventListener("click",()=>{const L=`#analysis?tab=timeseries&points=${encodeURIComponent(Array.from(te).join(","))}&mode=${F}&interval=${ge}`,O=`${window.location.origin}${window.location.pathname}${L}`;navigator.clipboard?.writeText&&navigator.clipboard.writeText(O).catch(()=>{}),window.history.replaceState(null,"",L),le=`已复制分享链接（含 ${te.size} 个测点、${F==="grouped"?"按单位分组":"单图叠合"}、${ge} 粒度）。`,Ge()}),e.querySelectorAll("[data-load-fav]").forEach($=>{$.addEventListener("click",()=>{const L=et.find(O=>O.id===$.dataset.loadFav);L&&(te.clear(),L.pointIds.forEach(O=>{te.add(O);const R=O.split(":")[0];R&&ce.add(R)}),F=L.mode,ge=L.interval,le=`已加载收藏视图「${L.name}」。`,Ge())})}),e.querySelector("[data-save-fav]")?.addEventListener("click",()=>{if(te.size===0)return;const $=`自定义对比 #${et.length+1}（${te.size} 测点）`;et.push({id:`fav-${Date.now()}`,name:$,pointIds:Array.from(te),mode:F,interval:ge}),le=`已保存当前时序配置为「${$}」。`,Ge()})}await $e()}function Zs(e,t,a,o,s=!0,r=!0){return`<div><span class="reg-label" id="reg-image-label">${e==="project"?"项目图片":"楼宇图片"}</span><div class="reg-drop${a?" reg-has-image":""}" role="group" aria-labelledby="reg-image-label" data-reg-drop>
          <div data-object-preview><img alt="${e==="project"?"项目封面预览":"楼宇外观预览"}" ${a?`src="${n(a)}"`:"hidden"}></div>
          <div class="reg-drop-copy"><span data-image-caption>${n(o||"支持 JPG、PNG、WebP")}</span><span role="status" data-image-status></span></div>
          <label class="pacom-btn reg-upload">${Ae("upload",16)}<span data-upload-caption>${a?"更换图片":"上传图片"}</span>
          <input type="file" name="${t}" class="dep-file-input" accept="image/jpeg,image/png,image/webp" data-object-image="${e}" ${s?"":"disabled"} aria-label="${a?"更换图片":"上传图片"}"></label>
          <button type="button" class="reg-text-action" data-remove-photo ${r&&a?"":"hidden"}>${e==="project"?"移除图片":"撤销选图"}</button></div></div>`}function Fl(e,t,a){const o=e.querySelector("[data-object-image]"),s=e.querySelector("[data-reg-drop]"),r=e.querySelector("[data-image-status]");o.oncancel=()=>o.focus({preventScroll:!0}),o.onchange=()=>{const h=o.files?.[0];o.value="",o.focus({preventScroll:!0}),a(h)},s.onclick=h=>{!t()&&!h.target.closest("label,button,input")&&o.click()};let i=0;const p=()=>{i=0,s.classList.remove("reg-drag-over"),r.textContent=""};s.ondragenter=h=>{!h.dataTransfer?.types.includes("Files")||t()||(h.preventDefault(),++i,s.classList.add("reg-drag-over"),r.textContent="松开即可添加图片")},s.ondragover=h=>{h.dataTransfer?.types.includes("Files")&&(h.preventDefault(),h.dataTransfer.dropEffect=t()?"none":"copy")},s.ondragleave=()=>{--i<=0&&p()},s.ondrop=h=>{h.preventDefault(),p(),t()||a(h.dataTransfer?.files[0])}}function _l(e,t){const a=e.querySelector(".dep-modal-body");function o(){e.classList.toggle("reg-hidden-above",a.scrollTop>1),e.classList.toggle("reg-hidden-below",a.scrollHeight-a.clientHeight-a.scrollTop>1)}const s=new ResizeObserver(o);s.observe(a),s.observe(e.querySelector(".reg-fields")),a.addEventListener("scroll",o,{passive:!0,signal:t}),o(),t.addEventListener("abort",()=>s.disconnect(),{once:!0})}const Dl={GCJ02:"GCJ-02",WGS84:"WGS 84",CGCS2000:"CGCS2000"};function Jn(e){return!!e&&Object.hasOwn(Dl,e)}function xo(e){return Jn(e)?Dl[e]:e?"待核对":"未记录"}function jo(e){return!!e&&Number.isFinite(e.lng)&&Math.abs(e.lng)<=180&&Number.isFinite(e.lat)&&Math.abs(e.lat)<=90}function Di(e){return jo(e)?`经度 ${e.lng.toFixed(6)}°，纬度 ${e.lat.toFixed(6)}°`:null}function fs(e,t){return!e||!t?!e&&!t:e.lng===t.lng&&e.lat===t.lat&&e.crs===t.crs}function Xo(e){return{lng:String(e?.lng??""),lat:String(e?.lat??""),crs:e?.crs??"",confirmed:!1,open:!1}}function Gs(e,t){if(e.badInput)return{changed:!0,valid:!1,point:null};if(e.lng===String(t?.lng??"")&&e.lat===String(t?.lat??"")&&e.crs===(t?.crs??""))return{changed:!1,valid:!0,point:t??null};if(!e.lng.trim()&&!e.lat.trim())return{changed:!!t,valid:!0,point:null};if(!e.lng.trim()||!e.lat.trim()||!Jn(e.crs))return{changed:!0,valid:!1,point:null};const a={lng:Number(e.lng),lat:Number(e.lat),crs:e.crs};return{changed:!fs(a,t),valid:jo(a),point:a}}function vc(){return`<div class="reg-address-control"><input id="reg-address" class="pacom-input" name="pAddr" type="text" role="combobox" aria-autocomplete="list"
    aria-controls="reg-places" aria-expanded="false" autocomplete="off" placeholder="区县、街道门牌或地点名称">
    <button type="button" class="reg-map-toggle" data-map-toggle aria-label="地图选点" title="地图选点" aria-expanded="false" aria-controls="reg-map">${Ae("map-pin",16)}</button>
    <div id="reg-places" class="reg-places" role="listbox" aria-label="地点候选" hidden></div></div>
    <p class="reg-hint" data-search-status role="status" hidden></p>
    <section id="reg-map" class="reg-map" aria-label="核对项目位置" hidden>
      <div class="reg-map-view" tabindex="0" role="group" aria-label="地图选点，方向键移动，回车选择中心位置" data-map-canvas>
        <img data-map-image alt="" draggable="false" hidden><span class="reg-map-pin" hidden>${Ae("map-pin",20)}</span>
        <div class="reg-map-zoom"><button type="button" aria-label="放大地图" data-map-zoom="1">${Ae("plus",14)}</button><button type="button" aria-label="缩小地图" data-map-zoom="-1">${Ae("minus",14)}</button></div>
        <span class="reg-map-attribution" data-map-attribution hidden></span></div>
      <div class="reg-map-actions"><span role="status" data-map-status></span><button type="button" data-map-use-address hidden>填入详细地址</button>
        <button type="button" data-map-confirm>确认落点</button><button type="button" data-map-cancel>取消选点</button></div></section>
    <div class="reg-position" hidden><span data-position-text></span><button type="button" data-map-address-only>仅保留地址</button></div>`}const xn=e=>Math.log(Math.tan(Math.PI/4+e*Math.PI/360)),gc=e=>(2*Math.atan(Math.exp(e))-Math.PI/2)*180/Math.PI;function co(e,t){const a=e.bounds;return{lng:a.west+t.x*(a.east-a.west),lat:gc(xn(a.north)+t.y*(xn(a.south)-xn(a.north))),crs:e.crs}}function ho(e,t){const a=e.bounds;return{x:(t.lng-a.west)/(a.east-a.west),y:(xn(t.lat)-xn(a.north))/(xn(a.south)-xn(a.north))}}function Ra(e,t){if(!e||!ko(t)||t.crs!==e.crs)return!1;const{west:a,east:o,south:s,north:r}=e.bounds;return t.lng>=a&&t.lng<=o&&t.lat>=s&&t.lat<=r}function ko(e){return!!e&&Number.isFinite(e.lng)&&Math.abs(e.lng)<=180&&Number.isFinite(e.lat)&&Math.abs(e.lat)<85.1&&Jn(e.crs)}function ni(e){const t=e.bounds;if(!ko({lng:t.west,lat:t.north,crs:e.crs})||!ko({lng:t.east,lat:t.south,crs:e.crs})||t.west>=t.east||t.south>=t.north)throw Error("底图范围无效");const a=new URL(e.imageUrl,document.baseURI);if(a.origin!==location.origin||!/^https?:$/.test(a.protocol))throw Error("底图地址无效");return a.href}function oi(e,t){const a=document.createElement("a");a.textContent=t.attribution,/^https:\/\//.test(t.attributionUrl)&&(a.href=t.attributionUrl,a.target="_blank",a.rel="noopener noreferrer"),e.replaceChildren(...t.extentLabel?[t.extentLabel+" · "]:[],a),e.hidden=!1}function bc(e,t,a){const o=t.location,s=e.querySelector("img"),r=e.querySelector("figure"),i=e.querySelector("[role=status]"),p=r.querySelector(".reg-map-pin");let h;const v=async()=>{if(h?.abort(),!e.open||!r.hidden||!o?.confirmed)return;const c=h=new AbortController;i.textContent="正在读取地图…";try{const b=await a.frame({city:t.city,province:t.province,center:o},c.signal);if(c.signal.aborted)return;const S=ni(b);if(!Ra(b,o)){i.textContent=o.crs!==b.crs?"此底图与已保存位置的坐标系不同，暂时无法显示落点。":"已保存的位置超出此底图覆盖范围。";return}if(s.src=S,await s.decode(),c.signal.aborted)return;const g=ho(b,o);p.style.left=g.x*100+"%",p.style.top=g.y*100+"%",oi(r.querySelector("figcaption"),b),r.hidden=!1,i.textContent=""}catch{c.signal.aborted||(i.textContent="地图暂时无法加载，重新展开可重试。")}};return e.addEventListener("toggle",v),()=>{h?.abort(),e.removeEventListener("toggle",v)}}function hc(e,t,a,o,s,r,i,p){const h=le=>e.querySelector(le),v=h("[name=pAddr]"),c=h("#reg-places"),b=h("#reg-map"),S=h("[data-map-canvas]"),g=h("[data-map-image]"),k=h(".reg-map-pin"),I=h("[data-map-attribution]"),f=h("[data-map-toggle]"),u=h("[data-map-status]"),y=h("[data-search-status]");let E=!1;const B=()=>p?p.preview():t.location;let Y,X=!1,ae=[],ee=-1,H,oe,ue,Ie,fe={x:.5,y:.5},xe=1,Pe=0,G=0,de=1,D=1;const C=(le,je,$e)=>Math.max(je,Math.min($e,le)),z=le=>{y.textContent=le,y.hidden=!le};function P(){clearTimeout(H),oe?.abort(),ae=[],ee=-1,c.hidden=!0,v.setAttribute("aria-expanded","false"),v.removeAttribute("aria-activedescendant"),z("")}function W(){if(!X||!Y||!t.open||!S.clientWidth||!g.naturalWidth)return;const le=S.clientWidth,je=S.clientHeight,$e=Math.max(le/g.naturalWidth,je/g.naturalHeight)*xe;de=g.naturalWidth*$e,D=g.naturalHeight*$e,Pe=C(le/2-fe.x*de,le-de,0),G=C(je/2-fe.y*D,je-D,0),fe={x:(le/2-Pe)/de,y:(je/2-G)/D},Object.assign(g.style,{width:de+"px",height:D+"px",left:Pe+"px",top:G+"px"});const Ge=t.pending??B();if(k.hidden=!Ra(Y,Ge),Ge&&!k.hidden){const Ve=ho(Y,Ge);k.style.left=Pe+Ve.x*de+"px",k.style.top=G+Ve.y*D+"px"}}function ve(){b.hidden=!t.open,f.setAttribute("aria-expanded",String(t.open)),h("[data-map-confirm]").disabled=!X||!Ra(Y,t.pending),h("[data-map-use-address]").hidden=!t.nearby||!Ra(Y,t.pending),t.open&&X&&t.pending&&!Ra(Y,t.pending)&&(u.textContent="落点未在当前底图内，请重新选点或仅保留地址。"),r()}async function qe(le){ue?.abort(),Ie?.abort();const je=ue=new AbortController;Y=void 0,X=!1,g.hidden=!0,k.hidden=!0,I.hidden=!0,u.textContent="正在读取底图…",ve();try{if(!a)throw Error();const $e=await a.frame({...o(),center:le,zoom:t.zoom},je.signal);if(je.signal.aborted||i.aborted)return;const Ge=ni($e);if(Y=$e,xe=1,fe=le?.crs===$e.crs?ho($e,le):{x:.5,y:.5},g.src=Ge,await g.decode(),je.signal.aborted||i.aborted)return;X=!0,g.hidden=!1,oi(I,$e);const Ve=B();u.textContent=t.nearby||(t.pending?"请核对落点":Ve&&Ve.crs!==$e.crs?`当前坐标为 ${xo(Ve.crs)}，此底图为 ${xo($e.crs)}。可重新选点。`:"点击地图选择位置"),W(),ve()}catch{if(je.signal.aborted||i.aborted)return;u.textContent="此范围的底图暂不可用，可保留手填地址。",ve()}}function ot(le){t.beforeMap??={fields:s.snapshot(),needsReview:t.needsReview},P(),t.open=!0,ve(),qe(le??t.pending??B())}function te(le){ue?.abort(),Ie?.abort(),t.open=!1,le&&t.beforeMap&&(s.restore(t.beforeMap.fields),t.needsReview=t.beforeMap.needsReview),t.pending=void 0,t.nearby=void 0,t.beforeMap=void 0,ve(),f.focus({preventScroll:!0})}async function ce(le,je){t.pending=le,t.source=je,t.nearby=void 0,u.textContent="落点待确认",W(),ve(),Ie?.abort();const $e=Ie=new AbortController;try{const Ge=await a?.reverse(le,$e.signal);if($e.signal.aborted||i.aborted)return;t.nearby=Ge?.address??Ge?.label,X&&Ra(Y,t.pending)&&(u.textContent=t.nearby?"附近："+t.nearby:"落点待确认"),ve()}catch{!$e.signal.aborted&&!i.aborted&&(u.textContent=X&&Ra(Y,t.pending)?"附近地址暂不可用，可确认当前落点。":"附近地址暂不可用，可保留手填地址。")}}function et(le){const je=ae[le];je&&(P(),ko(je.point)&&(t.beforeMap??={fields:s.snapshot(),needsReview:t.needsReview}),s.apply(je),t.needsReview=!!t.location,t.nearby=void 0,t.pending=void 0,ko(je.point)?(ot(je.point),ce(je.point,"search"),S.focus({preventScroll:!0})):(p?.invalidate(),t.open&&te(!1),ve(),v.focus()))}function Fe(){t.beforeMap=void 0,p?.invalidate(),P(),t.needsReview=!!t.location,t.pending=void 0,t.nearby=void 0,Ie?.abort(),t.open&&(ue?.abort(),t.open=!1),ve()}v.addEventListener("compositionstart",()=>{E=!0,P()}),v.addEventListener("compositionend",()=>{E=!1,K()}),v.addEventListener("input",K);function K(){Fe();const le=v.value.trim();if(E||le.length<2||!a)return;const je=oe=new AbortController;H=setTimeout(async()=>{try{const $e=await a.search(le,o(),je.signal);if(je.signal.aborted||i.aborted)return;ae=$e.slice(0,8),c.replaceChildren(),ee=-1,ae.forEach((Ge,Ve)=>{const Be=document.createElement("div");Be.id="reg-place-"+Ve,Be.dataset.place=String(Ve),Be.setAttribute("role","option"),Be.setAttribute("aria-selected","false"),Be.textContent=Ge.label,c.append(Be)}),c.hidden=!ae.length,v.setAttribute("aria-expanded",String(!!ae.length)),z(ae.length?"":"未找到候选，可保留手填地址。")}catch{!je.signal.aborted&&!i.aborted&&z("地址检索暂不可用，可保留手填地址。")}},250)}c.addEventListener("pointerdown",le=>le.preventDefault()),c.addEventListener("click",le=>{const je=le.target.closest("[data-place]");je&&et(Number(je.dataset.place))}),v.addEventListener("blur",()=>P()),v.addEventListener("keydown",le=>{if(E||le.isComposing||le.keyCode===229||!ae.length)return;if(le.key==="Enter"&&ee>=0){le.preventDefault(),et(ee);return}if(!["ArrowDown","ArrowUp"].includes(le.key))return;le.preventDefault(),ee=C(ee+(le.key==="ArrowDown"?1:-1),0,ae.length-1),Array.from(c.children).forEach(($e,Ge)=>$e.setAttribute("aria-selected",String(Ge===ee)));const je=c.children[ee];v.setAttribute("aria-activedescendant",je.id),je.scrollIntoView({block:"nearest"})}),f.onclick=()=>{t.open?te(!0):(ot(),S.focus({preventScroll:!0}))},h("[data-map-confirm]").onclick=()=>{if(!X||!t.pending||!Ra(Y,t.pending))return;const le=t.pending,je=t.location;(!je?.confirmed||!fs(je,le))&&(t.location={...le,confirmed:!0,source:t.source,confirmedAt:new Date().toISOString()}),p?.reset(),t.needsReview=!1,te(!1)},h("[data-map-cancel]").onclick=()=>te(!0),h("[data-map-address-only]").onclick=()=>{t.location=void 0,p?.reset(),t.needsReview=!1,te(!1),v.focus()},h("[data-map-use-address]").onclick=()=>{t.nearby&&(v.value=t.nearby,r())};function F(le){!Y||!X||(Y.extentLabel?(xe=C(xe*2**le,1,8),W()):(t.zoom=C(t.zoom+le,3,18),qe(co(Y,fe))))}e.querySelectorAll("[data-map-zoom]").forEach(le=>le.onclick=()=>F(Number(le.dataset.mapZoom)));let ge;S.addEventListener("pointerdown",le=>{!X||le.button!==0||le.target.closest("button,a")||(S.setPointerCapture(le.pointerId),ge={id:le.pointerId,x:le.clientX,y:le.clientY,start:{...fe},moved:!1})}),S.addEventListener("pointermove",le=>{if(!ge||le.pointerId!==ge.id)return;const je=le.clientX-ge.x,$e=le.clientY-ge.y;Math.abs(je)+Math.abs($e)>4&&(ge.moved=!0),ge.moved&&(fe={x:ge.start.x-je/de,y:ge.start.y-$e/D},W())}),S.addEventListener("pointercancel",()=>{ge=void 0}),S.addEventListener("pointerup",le=>{if(!ge||le.pointerId!==ge.id||!Y||!X)return;const je=ge;if(ge=void 0,je.moved){if(!Y.extentLabel){const Ge={x:je.start.x-(le.clientX-je.x)/de,y:je.start.y-(le.clientY-je.y)/D};qe(co(Y,Ge))}return}const $e=S.getBoundingClientRect();ce(co(Y,{x:C((le.clientX-$e.left-Pe)/de,0,1),y:C((le.clientY-$e.top-G)/D,0,1)}),"map")}),S.addEventListener("keydown",le=>{if(le.target!==S||!Y||!X)return;if(le.key==="Enter"||le.key===" "){le.preventDefault(),t.pending?h("[data-map-confirm]").focus():ce(co(Y,fe),"map");return}const je=+(le.key==="ArrowRight")-+(le.key==="ArrowLeft"),$e=+(le.key==="ArrowDown")-+(le.key==="ArrowUp");if(je||$e){le.preventDefault();const Ge=t.pending??B(),Ve=Ge?.crs===Y.crs?ho(Y,Ge):fe,Be={x:C(Ve.x+je*12/de,0,1),y:C(Ve.y+$e*12/D,0,1)};fe=Be,ce(co(Y,Be),"map")}else(le.key==="+"||le.key==="-")&&(le.preventDefault(),F(le.key==="+"?1:-1))}),e.addEventListener("keydown",le=>{E||le.isComposing||le.keyCode===229||le.key!=="Escape"||c.hidden&&!t.open||(le.preventDefault(),le.stopPropagation(),c.hidden?te(!0):P())});const We=new ResizeObserver(W);return We.observe(S),i.addEventListener("abort",()=>{P(),ue?.abort(),Ie?.abort(),We.disconnect()},{once:!0}),t.open?ot():ve(),{regionChanged:Fe}}const yc={cards:"卡片",list:"列表",map:"地图"};function Tl(e,t,a,o=""){const s=e==="项目",r=!s&&a==="map"?"cards":a;return`<section class="pacom-project-directory dep-project-directory" data-object-directory="${e}" aria-label="可访问${e}">
    <header><h3 class="pacom-section-title">${e} <span data-dir-count>${t.length}</span></h3>${o}</header>
    <div class="dep-directory-tools"><label class="dep-directory-search">${Ae("search",16)}
      <input class="pacom-input" name="directorySearch" type="search" aria-label="搜索${e}" placeholder="搜索${e}"></label>
      <select class="pacom-select" name="directorySort" aria-label="${e}排序"><option value="default">默认排序</option><option value="name">名称升序</option><option value="reverse">名称降序</option></select>
      <div class="pacom-tabs" role="tablist" aria-label="${e}显示方式">${(s?["cards","list","map"]:["cards","list"]).map(i=>`<button type="button" class="pacom-tab" role="tab" id="dir-${i}" aria-controls="dir-results" aria-selected="${i===r}" tabindex="${i===r?0:-1}" data-directory-mode="${i}">${yc[i]}</button>`).join("")}</div>
    </div><div id="dir-results" role="tabpanel" aria-labelledby="dir-${r}"><div data-directory-map hidden>
      <p class="pacom-row-sub" role="status"></p><figure hidden><img alt="项目位置底图"><div data-directory-pins></div><figcaption class="reg-map-attribution"></figcaption></figure><div data-colocated hidden></div></div>
      <div class="dep-project-grid">${t.map(i=>`<article data-directory-entry="${n(i.id)}" data-name="${n(i.name)}" data-search="${n(i.search)}">${i.html}</article>`).join("")}</div>
      <p class="pacom-row-sub" data-dir-empty hidden>没有匹配的${e}。</p></div></section>`}function $c(e,t,a,o,s){const r=[...e.querySelectorAll("[data-directory-mode]")],i=e.querySelector(".dep-project-grid"),p=e.querySelector("[role=tabpanel]"),h=e.querySelector("[name=directorySearch]"),v=e.querySelector("[name=directorySort]"),c=e.querySelector("[data-directory-map]"),b=c.querySelector("figure"),S=c.querySelector("[role=status]"),g=[...i.querySelectorAll("[data-directory-entry]")],k=new Map(a.map(ae=>[ae.id,ae])),I=new Intl.Collator("zh-CN",{numeric:!0}),f=c.querySelector("[data-colocated]");let u;const y=ae=>ae.dataset.directoryEntry,E=ae=>ae.querySelector("[data-global-space-pick],[data-drill-building]"),B=ae=>!!ae?.location?.confirmed&&jo(ae.location)&&Jn(ae.location.crs);async function Y(ae){if(u?.abort(),f.hidden=!0,f.replaceChildren(),b.hidden=!0,S.textContent="",t.mode!=="map"||!ae.length)return;const ee=ae.map(ue=>k.get(y(ue))).filter(ue=>B(ue));if(!ee.length||!s){S.textContent=ee.length?"地图服务暂不可用，可从下方目录进入项目。":"当前项目均无已确认的可用位置，可从下方目录进入。";return}const H=ee.find(ue=>ue.id===t.selectedId)??ee[0],oe=u=new AbortController;S.textContent="正在读取地图…";try{const ue=await s.frame({center:H.location,city:H.city,province:H.province},oe.signal);if(oe.signal.aborted)return;const Ie=new Image;if(Ie.alt="项目位置底图",Ie.src=ni(ue),await Ie.decode(),oe.signal.aborted)return;const fe=c.querySelector("[data-directory-pins]");fe.replaceChildren();const xe=new Map;for(const G of ee.filter(de=>Ra(ue,de.location))){const de=[G.location.lng,G.location.lat].join(",");xe.set(de,[...xe.get(de)??[],G])}let Pe=0;for(const G of xe.values()){const de=G[0],D=ho(ue,de.location),C=document.createElement("button");C.type="button",C.className="dep-directory-pin",C.textContent=G.length===1?de.name:`${G.length} 个项目`,C.setAttribute("aria-label",G.map(z=>z.name).join("、")),C.style.left=`${D.x*100}%`,C.style.top=`${D.y*100}%`,C.onclick=()=>{const z=ae.find(P=>y(P)===de.id);if(z)if(G.length===1)E(z).click();else{const P=document.createElement("span");P.setAttribute("role","heading"),P.setAttribute("aria-level","4"),P.textContent="同一位置的项目",f.replaceChildren(P);for(const W of G){const ve=document.createElement("button");ve.type="button",ve.className="pacom-btn",ve.textContent=W.name,ve.onclick=()=>E(ae.find(qe=>y(qe)===W.id)).click(),f.append(ve)}f.hidden=!1,f.onkeydown=W=>{W.key==="Escape"&&(W.preventDefault(),f.hidden=!0,C.focus())},f.querySelector("button")?.focus()}},fe.append(C),Pe+=G.length}b.querySelector("img").replaceWith(Ie),oi(b.querySelector("figcaption"),ue),b.hidden=!1,S.textContent=`此图显示 ${Pe} / ${ae.length} 个项目。`+(Pe<ae.length?"其余项目可在下方查看，定位仅使用底图支持的已确认坐标。":"")}catch{oe.signal.aborted||(S.textContent="地图读取失败，可重新定位或切换视图重试。")}}function X(){const ae=r.find(Ie=>Ie.dataset.directoryMode===t.mode)??r[0];t.mode=ae.dataset.directoryMode;for(const Ie of r)Ie.setAttribute("aria-selected",String(Ie===ae)),Ie.tabIndex=Ie===ae?0:-1;Yn(e),p.setAttribute("aria-labelledby",ae.id),e.dataset.mode=t.mode;const ee=t.query.trim().toLocaleLowerCase(),H=[...g];t.sort!=="default"&&H.sort((Ie,fe)=>I.compare(Ie.dataset.name,fe.dataset.name)*(t.sort==="reverse"?-1:1));const oe=H.filter(Ie=>Ie.dataset.search.toLocaleLowerCase().includes(ee)),ue=new Set(oe);for(const Ie of H)Ie.hidden=!ue.has(Ie),Ie.toggleAttribute("data-directory-current",y(Ie)===t.selectedId),i.append(Ie);c.hidden=t.mode!=="map",e.querySelector("[data-dir-count]").textContent=ee?`${oe.length} / ${g.length}`:String(g.length),e.querySelector("[data-dir-empty]").hidden=!!oe.length,Y(oe)}h.value=t.query,v.value=t.sort,h.oninput=()=>{t.query=h.value,o(),X()},v.onchange=()=>{t.sort=v.value,o(),X()};for(const ae of r)ae.onclick=()=>{t.mode=ae.dataset.directoryMode,o(),X()};for(const ae of g){const ee=y(ae);if(E(ae).addEventListener("click",()=>{t.selectedId=ee,t.scrollTop=e.closest("#deployment-content")?.scrollTop,o()},{capture:!0}),s&&B(k.get(ee))){const H=document.createElement("button");H.type="button",H.className="pacom-btn dep-directory-locate",H.textContent="地图定位",H.setAttribute("aria-label",`定位${ae.dataset.name}`),H.onclick=()=>{t.selectedId=ee,o(),X(),c.scrollIntoView({block:"nearest"})},ae.append(H)}}return X(),()=>u?.abort()}const zl=`<svg class="logo" role="img" aria-label="PACOM" xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 220 50">
  <defs><style>.st0{fill:var(--pacom-brand);}</style></defs>
  <path class="st0" d="M45,17C45,7.61,37.39,0,28,0H0l5,10h23c3.87,0,7,3.13,7,7s-3.13,7-7,7H0v26h10v-16h18c9.39,0,17-7.61,17-17Z"/>
  <polygon class="st0" points="32.25 50 43.66 50 59.75 20.75 75.84 50 87.25 50 59.75 0 32.25 50"/>
  <polygon class="st0" points="208.59 0 192.5 29.25 176.41 0 165 0 192.5 50 210 18.18 210 50 220 50 220 0 208.59 0"/>
  <path class="st0" d="M146.75,0c-13.81,0-25,11.19-25,25s11.19,25,25,25,25-11.19,25-25S160.56,0,146.75,0ZM146.75,40c-8.28,0-15-6.72-15-15s6.72-15,15-15,15,6.72,15,15-6.72,15-15,15Z"/>
  <path class="st0" d="M105.25,40c-8.28,0-15-6.72-15-15s6.72-15,15-15c6.06,0,11.44,2.36,14.81,6.01,1.16-3.28,2.94-6.26,5.19-8.82-5.15-4.45-12.21-7.19-20-7.19-13.81,0-25,11.19-25,25s11.19,25,25,25c7.79,0,14.85-2.74,20-7.19-2.25-2.56-4.03-5.54-5.19-8.82-3.37,3.65-8.75,6.01-14.81,6.01Z"/>
</svg>`,Ja='<svg viewBox="0 0 24 24" aria-hidden="true"><g transform="translate(0 -1.5)"><path d="M2 8a10.6 10.6 0 0 0 20 0"/><path d="m4 15 1.7-2"/><path d="m20 15-1.7-2"/><path d="m9 18 .7-3.2"/><path d="m15 18-.7-3.2"/></g></svg>',Qa='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',wc='<svg class="ic ws-info-icon" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true"><path d="M13 7.5a1 1 0 1 0-2 0 1 1 0 0 0 2 0Z"/><path fill-rule="evenodd" d="M21.75 12a9.75 9.75 0 1 1-19.5 0 9.75 9.75 0 0 1 19.5 0Zm-1.5 0a8.25 8.25 0 1 0-16.5 0 8.25 8.25 0 0 0 16.5 0Zm-9 4.5V11a.75.75 0 0 1 1.5 0v5.5a.75.75 0 0 1-1.5 0Z"/></svg>',Ya='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',Hn='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',yo='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',Sc='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',xc='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',Ti='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/></svg>',zi='<svg class="au-sel-caret" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',Ri='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',Io=Ae("x",16),Rl=Ae("check",14),kc="北京市:北京市;天津市:天津市;河北省:石家庄市,唐山市,秦皇岛市,邯郸市,邢台市,保定市,张家口市,承德市,沧州市,廊坊市,衡水市;山西省:太原市,大同市,阳泉市,长治市,晋城市,朔州市,晋中市,运城市,忻州市,临汾市,吕梁市;内蒙古自治区:呼和浩特市,包头市,乌海市,赤峰市,通辽市,鄂尔多斯市,呼伦贝尔市,巴彦淖尔市,乌兰察布市,兴安盟,锡林郭勒盟,阿拉善盟;辽宁省:沈阳市,大连市,鞍山市,抚顺市,本溪市,丹东市,锦州市,营口市,阜新市,辽阳市,盘锦市,铁岭市,朝阳市,葫芦岛市;吉林省:长春市,吉林市,四平市,辽源市,通化市,白山市,松原市,白城市,延边朝鲜族自治州;黑龙江省:哈尔滨市,齐齐哈尔市,鸡西市,鹤岗市,双鸭山市,大庆市,伊春市,佳木斯市,七台河市,牡丹江市,黑河市,绥化市,大兴安岭地区;上海市:上海市;江苏省:南京市,无锡市,徐州市,常州市,苏州市,南通市,连云港市,淮安市,盐城市,扬州市,镇江市,泰州市,宿迁市;浙江省:杭州市,宁波市,温州市,嘉兴市,湖州市,绍兴市,金华市,衢州市,舟山市,台州市,丽水市;安徽省:合肥市,芜湖市,蚌埠市,淮南市,马鞍山市,淮北市,铜陵市,安庆市,黄山市,滁州市,阜阳市,宿州市,六安市,亳州市,池州市,宣城市;福建省:福州市,厦门市,莆田市,三明市,泉州市,漳州市,南平市,龙岩市,宁德市;江西省:南昌市,景德镇市,萍乡市,九江市,新余市,鹰潭市,赣州市,吉安市,宜春市,抚州市,上饶市;山东省:济南市,青岛市,淄博市,枣庄市,东营市,烟台市,潍坊市,济宁市,泰安市,威海市,日照市,临沂市,德州市,聊城市,滨州市,菏泽市;河南省:郑州市,开封市,洛阳市,平顶山市,安阳市,鹤壁市,新乡市,焦作市,濮阳市,许昌市,漯河市,三门峡市,南阳市,商丘市,信阳市,周口市,驻马店市,济源市;湖北省:武汉市,黄石市,十堰市,宜昌市,襄阳市,鄂州市,荆门市,孝感市,荆州市,黄冈市,咸宁市,随州市,恩施土家族苗族自治州,仙桃市,潜江市,天门市,神农架林区;湖南省:长沙市,株洲市,湘潭市,衡阳市,邵阳市,岳阳市,常德市,张家界市,益阳市,郴州市,永州市,怀化市,娄底市,湘西土家族苗族自治州;广东省:广州市,韶关市,深圳市,珠海市,汕头市,佛山市,江门市,湛江市,茂名市,肇庆市,惠州市,梅州市,汕尾市,河源市,阳江市,清远市,东莞市,中山市,潮州市,揭阳市,云浮市;广西壮族自治区:南宁市,柳州市,桂林市,梧州市,北海市,防城港市,钦州市,贵港市,玉林市,百色市,贺州市,河池市,来宾市,崇左市;海南省:海口市,三亚市,三沙市,儋州市,五指山市,琼海市,文昌市,万宁市,东方市,定安县,屯昌县,澄迈县,临高县,白沙黎族自治县,昌江黎族自治县,乐东黎族自治县,陵水黎族自治县,保亭黎族苗族自治县,琼中黎族苗族自治县;重庆市:重庆市;四川省:成都市,自贡市,攀枝花市,泸州市,德阳市,绵阳市,广元市,遂宁市,内江市,乐山市,南充市,眉山市,宜宾市,广安市,达州市,雅安市,巴中市,资阳市,阿坝藏族羌族自治州,甘孜藏族自治州,凉山彝族自治州;贵州省:贵阳市,六盘水市,遵义市,安顺市,毕节市,铜仁市,黔西南布依族苗族自治州,黔东南苗族侗族自治州,黔南布依族苗族自治州;云南省:昆明市,曲靖市,玉溪市,保山市,昭通市,丽江市,普洱市,临沧市,楚雄彝族自治州,红河哈尼族彝族自治州,文山壮族苗族自治州,西双版纳傣族自治州,大理白族自治州,德宏傣族景颇族自治州,怒江傈僳族自治州,迪庆藏族自治州;西藏自治区:拉萨市,日喀则市,昌都市,林芝市,山南市,那曲市,阿里地区;陕西省:西安市,铜川市,宝鸡市,咸阳市,渭南市,延安市,汉中市,榆林市,安康市,商洛市;甘肃省:兰州市,嘉峪关市,金昌市,白银市,天水市,武威市,张掖市,平凉市,酒泉市,庆阳市,定西市,陇南市,临夏回族自治州,甘南藏族自治州;青海省:西宁市,海东市,海北藏族自治州,黄南藏族自治州,海南藏族自治州,果洛藏族自治州,玉树藏族自治州,海西蒙古族自治州;宁夏回族自治区:银川市,石嘴山市,吴忠市,固原市,中卫市;新疆维吾尔自治区:乌鲁木齐市,克拉玛依市,吐鲁番市,哈密市,昌吉回族自治州,博尔塔拉蒙古自治州,巴音郭楞蒙古自治州,阿克苏地区,克孜勒苏柯尔克孜自治州,喀什地区,和田地区,伊犁哈萨克自治州,塔城地区,阿勒泰地区,石河子市,阿拉尔市,图木舒克市,五家渠市,北屯市,铁门关市,双河市,可克达拉市,昆玉市,胡杨河市,新星市,白杨市;台湾省:台北市,新北市,桃园市,台中市,台南市,高雄市,基隆市,新竹市,嘉义市,新竹县,苗栗县,彰化县,南投县,云林县,嘉义县,屏东县,宜兰县,花莲县,台东县,澎湖县;香港特别行政区:香港特别行政区;澳门特别行政区:澳门特别行政区",Pl=kc.split(";").map(e=>{const[t="",a=""]=e.split(":");return[t,a.split(",")]});function Pi(e){return Pl.find(([t])=>t===e)?.[1]??[]}const Ic=[["+852",8],["+853",8],["+65",8],["+886",9],["+44",10]];function Ea(e){return Array.from(String(e??"")).length}function zt(e){return String(e||"").replace(/[\uFF01-\uFF5E]/g,t=>String.fromCharCode(t.charCodeAt(0)-65248)).replace(/\u3000/g," ").trim()}function Wn(e){const t=zt(e);if(t.length>254||/\s/.test(t))return!1;const a=t.split("@");if(a.length!==2)return!1;const[o,s]=a;if(!o||!s||o.length>64||!s.includes("."))return!1;const r=/^[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+(?:\.[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+)*$/u.test(o),i=s.split(".").every(p=>/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(p));return r&&i}function vs(e){const t=zt(e);if(!t)return"";if(t.includes("@"))return Wn(t)?"email":"bad";const a=t.replace(/[\s\-()]/g,"");if(/^1[3-9]\d{9}$/.test(a))return"cn";if(!/^\+[1-9]\d{7,14}$/.test(a)||a.startsWith("+1")&&!/^\+1\d{10}$/.test(a)||a.startsWith("+86")&&!/^\+861[3-9]\d{9}$/.test(a))return"bad";const o=Ic.find(([s])=>a.startsWith(s));return o&&a.length-o[0].length!==o[1]?"bad":"phone"}function Pa(e){const t=zt(e);if(!t)return"请输入有效的手机号码";const a=vs(t);if(a==="cn"||a==="phone")return"";const o=t.replace(/[\s\-()]/g,"");return/^\d{8,10}$/.test(o)?"非中国大陆号码请包含国家或地区区号，如 +852 9123 4567。":"请输入有效的手机号码"}function Jo(e){const t=zt(e);if(!t)return"请输入电子邮箱或手机号码";const a=vs(t);if(a==="email"||a==="cn"||a==="phone")return"";if(t.includes("@"))return"请输入有效的电子邮箱";const o=t.replace(/[\s\-()]/g,"");return/^\d{8,10}$/.test(o)?"非中国大陆号码请包含国家或地区区号，如 +852 9123 4567。":"请输入有效的电子邮箱或手机号码"}function Xa(e){const t=zt(e);if(!t)return"";if(t.includes("@"))return Wn(t)?t.replace(/^([^@])[^@]*(@.+)$/,"$1•••$2"):"••••";const a=t.replace(/[\s\-()]/g,""),o=/^(?:(\+86|0086))?(1\d{10})$/.exec(a);return o?`${o[1]?"+86 ":""}${o[2].slice(0,3)} •••• ${o[2].slice(-4)}`:vs(t)==="phone"?`${a.slice(0,4)} •••• ${a.slice(-4)}`:"••••"}function Bi(e){return e.replace(/\D/g,"").slice(0,9).replace(/(\d{3})(?=\d)/g,"$1 ")}function Oi(e){const t=zt(e),a=t.replace(/[\s-]/g,"");return/^1[3-9]\d{9}$/.test(a)?`${a.slice(0,3)} ${a.slice(3,7)} ${a.slice(7)}`:t}const Ks=["至少 8 个字符","至少一个字母（a-z 或 A-Z）","至少一个数字（0-9）","至少一个符号，如 ! @ # $ %"],jc="!@#$%^&*()_-+={}[]|\\:;\"'<>,.?/~`";function Ys(e){if(!e)return"请设置密码";const t=Ea(e);if(t<8)return"密码至少需要 8 个字符";if(t>64)return"密码不能超过 64 个字符";const a=e.normalize("NFKC"),o=/[A-Za-z]/.test(a),s=/[0-9]/.test(a),r=Array.from(e).some(i=>jc.includes(i));return!o||!s||!r?"密码需要包含字母、数字和英文符号":""}function Bl(){return"https://docs.pacom.cn".trim()}function Ni(){const e=Bl(),t=e.replace(/\/+$/,""),a="".trim()||e&&`${t}/policies/cookies-notice/privacy-notice`,o="".trim()||e&&`${t}/policies/terms-of-use`,s=(r,i)=>i?`<a class="au-consent-link" href="${n(i)}" target="_blank" rel="noopener noreferrer">${r}</a>`:`<span class="au-consent-unavailable">《${r}》（暂不可读）</span>`;return s("隐私保护声明",a)+`<span class="au-consent-last">和${s("使用条款",o)}</span>`}function Ol(){const e=Bl();return`
    <footer class="au-foot" aria-label="版权、法律与联系信息">
      <span class="au-copyright">© 2026 广州天环智能技术有限公司</span>
      <div class="au-foot-links">
        ${e?`<a href="${n(e)}" target="_blank" rel="noopener noreferrer">隐私和法律</a>`:""}
        <button type="button" data-act="open-contact">联系我们</button>
      </div>
    </footer>
  `}function Nl(e){return`
    <div class="au-account-scrim" data-role="modal-scrim">
      <section class="au-account-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
        <div class="dh">
          <h2 id="au-dlg-title">联系我们</h2>
          <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Io}</button>
        </div>
        <div class="db">
          <p class="au-dlead">如需账户协助、机构开通或现场部署技术支持，请通过官方支持邮箱联系 PACOM 团队。</p>
          <div class="au-contact-card">
            <div class="au-contact-main">
              <span class="au-contact-icon" aria-hidden="true">${Sc}</span>
              <div class="au-contact-meta">
                <span class="au-contact-label">支持邮箱</span>
                <span class="au-contact-value">support@pacom.cn</span>
              </div>
            </div>
            <button type="button" class="au-copy-btn " data-act="copy-support" aria-label="复制支持邮箱">
              ${`${yo}<span>复制</span>`}
            </button>
          </div>
          <p class="au-contact-note">工作日 09:00–18:00 响应</p>
        </div>
        <div class="df">
          <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">关闭</button>
          <a class="au-dlg-btn au-dlg-btn--primary" href="mailto:support@pacom.cn">${xc}<span>发送邮件</span></a>
        </div>
      </section>
    </div>
  `}function Un(e,t,a){const o=a.length>1?a.map(s=>`<span class="au-info-l au-info-li">${n(s)}</span>`).join(""):n(a[0]??"");return`
    <span class="au-field-info-wrap">
      <button type="button" class="au-field-info-trigger" data-info-preview data-info-trigger="${n(e)}" aria-label="${n(t)}" aria-expanded="false" aria-haspopup="dialog" aria-controls="${n(e)}">
        ${wc}
      </button>
      <span id="${n(e)}" class="pacom-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="${n(t)}" hidden>
        <span class="pacom-info-title">${n(t)}</span>
        <span class="ws-info-text">${o}</span>
      </span>
    </span>
  `}function Ul(e){e.querySelectorAll("[data-space-resize]").forEach(t=>{t.dataset.resizeBound!=="1"&&(t.dataset.resizeBound="1",t.addEventListener("pointerdown",a=>{if(t.disabled)return;const o=t.dataset.spaceResize,s=o?document.getElementById(o):null;if(!(s instanceof HTMLTextAreaElement)||s.disabled)return;a.preventDefault();const r=a.clientY,i=s.getBoundingClientRect().height,p=parseFloat(getComputedStyle(s).minHeight)||72;try{t.setPointerCapture(a.pointerId)}catch{}const h=c=>{s.style.height=`${Math.max(p,Math.round(i+c.clientY-r))}px`},v=()=>{t.removeEventListener("pointermove",h),t.removeEventListener("pointerup",v),t.removeEventListener("pointercancel",v)};t.addEventListener("pointermove",h),t.addEventListener("pointerup",v),t.addEventListener("pointercancel",v)}),t.addEventListener("keydown",a=>{if(t.disabled||a.key!=="ArrowUp"&&a.key!=="ArrowDown")return;const o=t.dataset.spaceResize,s=o?document.getElementById(o):null;if(!(s instanceof HTMLTextAreaElement)||s.disabled)return;a.preventDefault();const r=parseFloat(getComputedStyle(s).minHeight)||72,i=Math.max(r,Math.round(s.getBoundingClientRect().height+(a.key==="ArrowDown"?16:-16)));s.style.height=`${i}px`}))})}function Vl(e){const t=e.querySelector(".au-split"),a=e.querySelector(".au-left");if(!t||!a)return()=>{};const o=()=>{const i=a.scrollHeight-a.clientHeight-a.scrollTop;t.classList.toggle("has-scroll-more",i>6)};a.addEventListener("scroll",o,{passive:!0}),window.addEventListener("resize",o);const s=typeof ResizeObserver<"u"?new ResizeObserver(o):null;if(s){s.observe(a);const i=a.querySelector(".au-center");i&&s.observe(i)}o();const r=window.requestAnimationFrame(o);return()=>{window.cancelAnimationFrame(r),a.removeEventListener("scroll",o),window.removeEventListener("resize",o),s?.disconnect()}}function Hl(e,t="support@pacom.cn"){const a=e.querySelector('[data-act="copy-support"]');if(!a)return()=>{};let o=null;const s=()=>{navigator.clipboard?.writeText&&navigator.clipboard.writeText(t).catch(()=>{}),a.classList.add("is-copied"),a.innerHTML=`${Rl}<span>已复制</span>`,o!==null&&window.clearTimeout(o),o=window.setTimeout(()=>{o=null,document.contains(a)&&(a.classList.remove("is-copied"),a.innerHTML=`${yo}<span>复制</span>`)},1800)};return a.addEventListener("click",s),()=>{a.removeEventListener("click",s),o!==null&&(window.clearTimeout(o),o=null)}}function Wl(e){if(!e)return()=>{};const t='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',a=o=>{if(o.key!=="Tab")return;const s=Array.from(e.querySelectorAll(t)).filter(h=>!h.closest("[hidden]")&&h.offsetParent!==null);if(s.length===0){o.preventDefault(),e.focus();return}const r=s[0],i=s[s.length-1],p=document.activeElement;o.shiftKey?(!p||p===r||!e.contains(p))&&(o.preventDefault(),i.focus()):(!p||p===i||!e.contains(p))&&(o.preventDefault(),r.focus())};return e.addEventListener("keydown",a),()=>{e.removeEventListener("keydown",a)}}const ds={北京市:["北京市"],天津市:["天津市"],河北省:["石家庄市","唐山市","秦皇岛市","邯郸市","邢台市","保定市","张家口市","承德市","沧州市","廊坊市","衡水市"],山西省:["太原市","大同市","阳泉市","长治市","晋城市","朔州市","晋中市","运城市","忻州市","临汾市","吕梁市"],内蒙古自治区:["呼和浩特市","包头市","乌海市","赤峰市","通辽市","鄂尔多斯市","呼伦贝尔市","巴彦淖尔市","乌兰察布市","兴安盟","锡林郭勒盟","阿拉善盟"],辽宁省:["沈阳市","大连市","鞍山市","抚顺市","本溪市","丹东市","锦州市","营口市","阜新市","辽阳市","盘锦市","铁岭市","朝阳市","葫芦岛市"],吉林省:["长春市","吉林市","四平市","辽源市","通化市","白山市","松原市","白城市","延边朝鲜族自治州"],黑龙江省:["哈尔滨市","齐齐哈尔市","鸡西市","鹤岗市","双鸭山市","大庆市","伊春市","佳木斯市","七台河市","牡丹江市","黑河市","绥化市","大兴安岭地区"],上海市:["上海市"],江苏省:["南京市","无锡市","徐州市","常州市","苏州市","南通市","连云港市","淮安市","盐城市","扬州市","镇江市","泰州市","宿迁市"],浙江省:["杭州市","宁波市","温州市","嘉兴市","湖州市","绍兴市","金华市","衢州市","舟山市","台州市","丽水市"],安徽省:["合肥市","芜湖市","蚌埠市","淮南市","马鞍山市","淮北市","铜陵市","安庆市","黄山市","滁州市","阜阳市","宿州市","六安市","亳州市","池州市","宣城市"],福建省:["福州市","厦门市","莆田市","三明市","泉州市","漳州市","南平市","龙岩市","宁德市"],江西省:["南昌市","景德镇市","萍乡市","九江市","新余市","鹰潭市","赣州市","吉安市","宜春市","抚州市","上饶市"],山东省:["济南市","青岛市","淄博市","枣庄市","东营市","烟台市","潍坊市","济宁市","泰安市","威海市","日照市","临沂市","德州市","聊城市","滨州市","菏泽市"],河南省:["郑州市","开封市","洛阳市","平顶山市","安阳市","鹤壁市","新乡市","焦作市","濮阳市","许昌市","漯河市","三门峡市","南阳市","商丘市","信阳市","周口市","驻马店市","济源市"],湖北省:["武汉市","黄石市","十堰市","宜昌市","襄阳市","鄂州市","荆门市","孝感市","荆州市","黄冈市","咸宁市","随州市","恩施土家族苗族自治州","仙桃市","潜江市","天门市","神农架林区"],湖南省:["长沙市","株洲市","湘潭市","衡阳市","邵阳市","岳阳市","常德市","张家界市","益阳市","郴州市","永州市","怀化市","娄底市","湘西土家族苗族自治州"],广东省:["广州市","韶关市","深圳市","珠海市","汕头市","佛山市","江门市","湛江市","茂名市","肇庆市","惠州市","梅州市","汕尾市","河源市","阳江市","清远市","东莞市","中山市","潮州市","揭阳市","云浮市"],广西壮族自治区:["南宁市","柳州市","桂林市","梧州市","北海市","防城港市","钦州市","贵港市","玉林市","百色市","贺州市","河池市","来宾市","崇左市"],海南省:["海口市","三亚市","三沙市","儋州市","五指山市","琼海市","文昌市","万宁市","东方市","定安县","屯昌县","澄迈县","临高县","白沙黎族自治县","昌江黎族自治县","乐东黎族自治县","陵水黎族自治县","保亭黎族苗族自治县","琼中黎族苗族自治县"],重庆市:["重庆市"],四川省:["成都市","自贡市","攀枝花市","泸州市","德阳市","绵阳市","广元市","遂宁市","内江市","乐山市","南充市","眉山市","宜宾市","广安市","达州市","雅安市","巴中市","资阳市","阿坝藏族羌族自治州","甘孜藏族自治州","凉山彝族自治州"],贵州省:["贵阳市","六盘水市","遵义市","安顺市","毕节市","铜仁市","黔西南布依族苗族自治州","黔东南苗族侗族自治州","黔南布依族苗族自治州"],云南省:["昆明市","曲靖市","玉溪市","保山市","昭通市","丽江市","普洱市","临沧市","楚雄彝族自治州","红河哈尼族彝族自治州","文山壮族苗族自治州","西双版纳傣族自治州","大理白族自治州","德宏傣族景颇族自治州","怒江傈僳族自治州","迪庆藏族自治州"],西藏自治区:["拉萨市","日喀则市","昌都市","林芝市","山南市","那曲市","阿里地区"],陕西省:["西安市","铜川市","宝鸡市","咸阳市","渭南市","延安市","汉中市","榆林市","安康市","商洛市"],甘肃省:["兰州市","嘉峪关市","金昌市","白银市","天水市","武威市","张掖市","平凉市","酒泉市","庆阳市","定西市","陇南市","临夏回族自治州","甘南藏族自治州"],青海省:["西宁市","海东市","海北藏族自治州","黄南藏族自治州","海南藏族自治州","果洛藏族自治州","玉树藏族自治州","海西蒙古族自治州"],宁夏回族自治区:["银川市","石嘴山市","吴忠市","固原市","中卫市"],新疆维吾尔自治区:["乌鲁木齐市","克拉玛依市","吐鲁番市","哈密市","昌吉回族自治州","博尔塔拉蒙古自治州","巴音郭楞蒙古自治州","阿克苏地区","克孜勒苏柯尔克孜自治州","喀什地区","和田地区","伊犁哈萨克自治州","塔城地区","阿勒泰地区","石河子市","阿拉尔市","图木舒克市","五家渠市","北屯市","铁门关市","双河市","可克达拉市","昆玉市","胡杨河市","新星市","白杨市"],台湾省:["台北市","新北市","桃园市","台中市","台南市","高雄市","基隆市","新竹市","嘉义市","新竹县","苗栗县","彰化县","南投县","云林县","嘉义县","屏东县","宜兰县","花莲县","台东县","澎湖县"],香港特别行政区:["香港特别行政区"],澳门特别行政区:["澳门特别行政区"]},Ec=["办公","商业","酒店","医疗","教育","科研","文化体育","住宅","工业","数据中心","混合用途","其他"],Zl={"Asia/Shanghai":"中国标准时间（UTC+08:00）","Asia/Hong_Kong":"香港时间（UTC+08:00）","Asia/Macau":"澳门时间（UTC+08:00）","Asia/Taipei":"台北时间（UTC+08:00）",UTC:"协调世界时（UTC）"},Lc=[...new Set([...Object.keys(Zl),...Intl.supportedValuesOf?.("timeZone")??[]])],Gl=e=>Zl[e]??e;function Cc(e){return{香港特别行政区:"Asia/Hong_Kong",澳门特别行政区:"Asia/Macau",台湾省:"Asia/Taipei"}[e]??"Asia/Shanghai"}function ba(e,t){return e==="online"?{label:"在线",cls:"pacom-badge--online",dot:"pacom-dot--online"}:e==="degraded"?{label:"信号降级",cls:"pacom-badge--warning",dot:"pacom-dot--warning"}:e==="unknown"?{label:t?"状态未知":"待入网",cls:"pacom-badge--neutral",dot:"pacom-dot--offline"}:{label:"离线",cls:"pacom-badge--critical",dot:"pacom-dot--critical"}}function qc(e){return{updateProject:!!e.updateProject,spatial:!!(e.createProject&&e.upsertFloor&&e.upsertZone),createBuilding:!!e.createBuildingWithFloors,createDevice:!!e.createDeploymentDevice,manageDevice:!!(e.updateDeploymentDevice&&e.deleteDeploymentDevice),lightMarkers:!!(e.addLightMarker&&e.deleteLightMarker),meshRoles:!!e.updateMeshRole,edgeSync:!!e.syncEdgeGateway,deviceParams:!!(e.getDeviceParams&&e.saveDeviceParams&&e.getFloorCurrentSignature),deviceGroups:!!(e.upsertDeviceGroup&&e.deleteDeviceGroup),floorDocs:!!e.attachFloorDoc,manageDocs:!!(e.deleteFloorDoc&&e.updateFloorDocCategory),manageConnections:!!(e.upsertConnection&&e.deleteConnection),restartEdge:!!e.restartEdgeService,stageSnapshot:!!e.saveDeliveryStageSnapshot,signOffDelivery:!!e.signOffDeliveryBatch,rejectDelivery:!!e.rejectDeliveryBatch,deferredFloors:!!e.toggleFloorDeferred}}function ia(e){return(e instanceof Error?e.message:String(e)).replace(/^\s*(?:400|401|403|404|409|500)\s+[A-Z_]+:\s*/i,"").trim()}const Tn={project_config:{title:"项目配置",subtitle:"管理项目、楼宇、楼层图和功能区。",granularity:"floor"},device_marking:{title:"设备标记",subtitle:"在楼层图上标记设备、灯点和回路，核对安装位置。",granularity:"floor"},device_list:{title:"设备清单",subtitle:"查看当前范围的设备、绑定关系和在线状态。",granularity:"floor"},device_groups:{title:"设备分组",subtitle:"维护端侧蓝牙 Mesh 自治联动组与云端业务分组，支持成员编排与群组试控。",granularity:"floor"},device_network:{title:"设备网络",subtitle:"查看无线蓝牙 Mesh 通信树与业务供能流向，执行网络体检与边缘网关同步。",granularity:"floor"},connections:{title:"系统接入",subtitle:"查看范围内的接入通道、端点和点位映射。",granularity:"floor"},acceptance:{title:"配置进度",subtitle:"核对本期楼层、待处理事项与交付记录。",granularity:"floor"}},Qo={pending:{label:"待测通",cls:"pacom-badge--neutral"},connected:{label:"已连通",cls:"pacom-badge--online"},degraded:{label:"通信降级",cls:"pacom-badge--warning"},disconnected:{label:"已断开",cls:"pacom-badge--critical"}},$o={gateway:"网关 / 适配器",lighting:"照明回路",hvac:"暖通空调",sensor:"环境传感",meter:"智能电表"},Vn={lab:"实验区",office:"办公区",meeting:"会议室",corridor:"走廊 / 公区",utility:"机房 / 后勤",outdoor:"露台 / 活动区",unclassified:"未分类"},Xs=[{key:"sensor",label:"智能传感器",category:"sensor",defaultProxy:!0,defaultRelay:!1,hint:"建议每层启用 2–3 个 Proxy，空旷 20–30m 按需开 Relay"},{key:"panel_3",label:"三控开关面板",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"建议关闭 Proxy/Relay 防止广播干扰，自动生成回路灯点"},{key:"driver",label:"调光驱动器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"支持亮度调光，自动生成 1 个回路灯点"},{key:"breaker",label:"智能断路器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"用于非调光照明回路改造"},{key:"adapter",label:"蓝牙适配器",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"Mesh 网络收发中心，默认关闭 Proxy/Relay"},{key:"gateway",label:"边缘网关",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"承载云边同步与本地自治"},{key:"repeater",label:"纯中继器",category:"gateway",defaultProxy:!1,defaultRelay:!0,hint:"混凝土墙 / 拐角弱信号区专用中继，默认开启 Relay"},{key:"hvac",label:"空调内机",category:"hvac",defaultProxy:!1,defaultRelay:!1,hint:"经空调网关有线接入，不加入蓝牙 Mesh"},{key:"meter",label:"智能电表",category:"meter",defaultProxy:!1,defaultRelay:!1,hint:"经 485 / 通讯管理机有线接入"}],Kl=[{key:"lab_std",label:"标准实验层",items:[{suffix:"东侧实验区",category:"lab"},{suffix:"西侧实验区",category:"lab"},{suffix:"核心走廊与管井",category:"corridor"}]},{key:"office_std",label:"标准办公层",items:[{suffix:"开放办公区",category:"office"},{suffix:"会议室",category:"meeting"},{suffix:"公共走廊与茶水区",category:"corridor"}]},{key:"lobby_1f",label:"首层大堂",items:[{suffix:"入口大堂与展厅",category:"corridor"},{suffix:"配电与后勤机房",category:"utility"}]},{key:"roof_plant",label:"屋面设备层",items:[{suffix:"空调主机区",category:"utility"},{suffix:"水泵与排风设备区",category:"utility"}]}],Js=["bacnet_ip","modbus_tcp","modbus_rtu","knx","mqtt","dali"],Ac=new Set(["bacnet_ip","modbus_tcp","modbus_rtu","knx"]);function nn(e){return!(e.category==="hvac"||e.category==="meter"||e.category!=="gateway"&&e.hardwareBinding&&Ac.has(e.hardwareBinding.protocol))}function Yl(e){return`mesh-${e.replace(/[^a-z0-9]/gi,"").slice(-4).toLowerCase()||"01"}`}function Uo(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面")||t.includes("屋顶")||t.includes("天面"))return 999;const a=t.match(/(-?\d+)/);if(!a)return 0;const o=Number(a[1]);return t.startsWith("B")||t.includes("地下")||t.includes("负")?-Math.abs(o):o}const Ui={一:1,二:2,三:3,四:4,五:5,六:6,七:7,八:8,九:9,十:10,十一:11,十二:12,十三:13,十四:14,十五:15,十六:16,十七:17,十八:18,十九:19,二十:20,二十一:21,二十二:22,二十三:23,二十四:24,二十五:25},Qs={mesh_auto:["灯光联动组（传感-面板）","调光器群控组"],cloud_biz:["空调业务组","行政 / 标牌管控组","跨区综合管控组"]},Mc=["竣工图纸","回路图纸","点位清单","设备手册","调试记录","其他资料"];function Fc(e){const t=e.toLowerCase();return t.endsWith(".xlsx")||t.endsWith(".xls")||t.endsWith(".csv")?"点位清单":t.endsWith(".doc")||t.endsWith(".docx")?"设备手册":t.endsWith(".dwg")||t.endsWith(".dxf")||t.endsWith(".png")||t.endsWith(".jpg")||t.endsWith(".jpeg")||t.endsWith(".webp")?"竣工图纸":t.endsWith(".pdf")?t.includes("手册")||t.includes("维保")?"设备手册":t.includes("回路")?"回路图纸":"竣工图纸":"其他资料"}function zn(e){const a=e.trim().replace(/\.[a-z0-9]{1,6}$/i,""),o=a.toUpperCase();if(/(?:^|[^A-Z0-9])(RF|ROOF)(?:[^A-Z0-9]|$)/.test(o)||/屋面|屋顶|天面/.test(a))return"RF";const s=o.match(/(?:^|[^A-Z0-9])B0*(\d+)F?(?:[^A-Z0-9]|$)/);if(s)return`B${Number(s[1])}`;const r=a.match(/(?:地下|负)(0*\d+|[一二三四五六七八九十]+)(?:层|楼)?/);if(r){const v=/^\d+$/.test(r[1])?Number(r[1]):Ui[r[1]];if(v)return`B${v}`}if(/首层|一层/.test(a))return"1F";const i=o.match(/(?:^|[^A-Z0-9])0*(\d+)F(?:[^A-Z0-9]|$)/);if(i)return`${Number(i[1])}F`;const p=o.match(/(?:^|[^A-Z0-9])F0*(\d+)(?:[^A-Z0-9]|$)/);if(p)return`${Number(p[1])}F`;const h=a.match(/(0*\d+|[一二三四五六七八九十]+)(?:层|楼)/);if(h){const v=/^\d+$/.test(h[1])?Number(h[1]):Ui[h[1]];if(v)return`${v}F`}return null}function Xl(e){return new Promise((t,a)=>{const o=new FileReader;o.onload=()=>typeof o.result=="string"?t(o.result):a(new Error("无法读取图片内容")),o.onerror=()=>a(new Error(`读取文件「${e.name}」失败`)),o.readAsDataURL(e)})}async function es(e,t=1600,a=.82){if(!e.size||e.type&&!e.type.startsWith("image/"))throw new Error("请选择有效的楼层图或图片文件");const o=await Xl(e);return typeof document>"u"?o:new Promise((s,r)=>{const i=new Image;i.onload=()=>{if(!i.naturalWidth||!i.naturalHeight){r(new Error("图片无法解码，请重新选择文件"));return}if(e.size<140*1024){s(o);return}try{const p=Math.min(1,t/Math.max(i.naturalWidth||1,i.naturalHeight||1)),h=Math.max(1,Math.round(i.naturalWidth*p)),v=Math.max(1,Math.round(i.naturalHeight*p)),c=document.createElement("canvas");c.width=h,c.height=v;const b=c.getContext("2d");if(!b){s(o);return}b.drawImage(i,0,0,h,v);const S=c.toDataURL("image/webp",a);s(S.length>0&&S.length<o.length?S:o)}catch{s(o)}},i.onerror=()=>r(new Error("图片无法解码，请移除后重新选择文件")),i.src=o})}function Vi(e){const t=e.name.match(/\b((?:FCU|VAV|AHU|PAU|GW|AP|SW|DM)-\d+)\b/i);if(t?.[1])return t[1].toUpperCase();const a=e.name.replace(/^[A-Z]?\d+F\s*|[A-Z]?RF\s*|[A-Z]?B\d+\s*/i,"").trim()||e.name.trim();return a.length>9?`${a.slice(0,8)}…`:a}function Jl(e,t,a){return e.status!=="frozen"?!1:!e.deviceCount||e.verifiedCount!==e.deviceCount||!t?!0:t.snapshotSource==="legacy_missing"||!t.configSignature||!t.fttPassedAt||!Er(t.devices,e.deviceCount,a)}function _c(e,t){if(t.status!=="frozen")return!1;if(e.buildingDeliveries.some(r=>r.floorId===t.floorId&&r.id!==t.id&&r.status!=="draft"&&r.frozenAt>t.frozenAt)||e.planChangeAlerts[t.floorId]||e.edgeSyncByFloor[t.floorId]?.dirty)return!0;const o=e.deliverySnapshotMetaMap[t.id],s=e.floorCurrentSignatures[t.floorId];return!!(o&&o.snapshotSource!=="legacy_missing"&&s&&o.configSignature!==s)}function si(e,t){const a=e.floorCurrentSignatures[t];if(!a||e.floorGateReadErrors?.[t]||e.planChangeAlerts[t]||e.edgeSyncByFloor[t]?.dirty)return null;for(const o of e.buildingDeliveries){if(o.floorId!==t||o.status==="draft")continue;const s=e.deliverySnapshotMetaMap[o.id];if(s&&s.snapshotSource!=="legacy_missing"&&s.devices.length>0&&s.configSignature===a&&(o.status==="delivered"||!Jl(o,s,e.isDemoMode?"demo":"live")))return{batch:o,status:o.status==="delivered"?"delivered":"frozen"}}return null}function en(e,t,a){const o=a??e.deliverySnapshotMetaMap[t.id]??null,s=e.floorCurrentSignatures[t.floorId],r=_c(e,t)||t.status==="frozen"&&!!(s&&o?.configSignature&&s!==o.configSignature),i=!r&&Jl(t,o,e.isDemoMode?"demo":"live"),p=t.status==="draft"&&!!(o?.rejectedAt||o?.rejectReason),h=si(e,t.floorId),v=h?.batch.versionTag??"—";if(t.status==="delivered")return{actionLabel:"已交付",badgeLabel:"已交付",badgeCls:"pacom-badge--online",validityLabel:h?.batch.id===t.id?"当前有效（已签收交付）":"历史已交付（后续已有新变更）",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:v};if(t.status==="draft")return{actionLabel:p?"已退回整改":"阶段留档",badgeLabel:p?"已退回":"阶段留档",badgeCls:p?"pacom-badge--critical":"pacom-badge--warning",validityLabel:p?"已退回整改（不可签收）":"施工过程留档（不可签收）",superseded:!1,missingEvidence:!1,isRejected:p,canSignOff:!1,latestEffectiveVersion:v};if(r)return{actionLabel:"已冻结",badgeLabel:"已过期",badgeCls:"pacom-badge--neutral",validityLabel:"已过期（现场已变更或被新版替代）",superseded:!0,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:v};if(i)return{actionLabel:"已冻结",badgeLabel:"缺证据",badgeCls:"pacom-badge--warning",validityLabel:"缺原始证据或核验不完整（仅限查阅）",superseded:!1,missingEvidence:!0,isRejected:!1,canSignOff:!1,latestEffectiveVersion:v};const c=e.tree.floors.find(I=>I.id===t.floorId),b=e.tree.buildings.find(I=>I.id===c?.buildingId),S=e.session.scope,g=!!(s&&o?.configSignature===s&&!e.floorGateReadErrors?.[t.floorId]),k=e.deferredFloorIds.has(t.floorId);return{actionLabel:"已冻结",badgeLabel:g?k?"已暂缓":"待签收":"待核实",badgeCls:"pacom-badge--accent",validityLabel:g?k?"本层已暂缓本期交付":"当前有效（待接收方签收）":"尚未核实当前配置与交付条件，请重新读取",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!!(g&&!k&&S.canReceiveDelivery&&!S.allowedZoneIds?.length&&b?.projectId===t.projectId&&S.allowedProjectIds.includes(t.projectId)&&S.allowedBuildingIds.includes(b.id)&&S.allowedFloorIds.includes(t.floorId)),latestEffectiveVersion:v}}function Ql(e,t,a){const o=a??Gn(e,t);if(o.deviceLoadState==="forbidden")return{label:"无权查看",cls:"pacom-badge--warning",currentVersionTag:"",curDelivery:null};if(o.deviceLoadState==="error")return{label:"读取失败",cls:"pacom-badge--critical",currentVersionTag:"",curDelivery:null};const s=e.buildingDevicesByFloor.get(t)??(t===e.activeFloorId?e.floorDevices:[]),r=o.deferred?null:si(e,t),i=o.deferred?"本期不纳入":r?.status==="delivered"?"已交付":r?.status==="frozen"?"待签收":o.readyForFormalFreeze?"可正式冻结":o.planAlert?"换图待核对":s.length>0?!o.fttRecord&&!o.syncDirty&&o.placedCount===s.length&&o.boundVerifiedCount===s.length&&o.onlineCount===s.length?"待执行自检":"实施中":"待配置",p=o.deferred?"pacom-badge--neutral":r?.status==="delivered"||o.readyForFormalFreeze?"pacom-badge--online":r?.status==="frozen"?"pacom-badge--accent":s.length>0?"pacom-badge--warning":"pacom-badge--neutral";return{label:i,cls:p,currentVersionTag:r?.batch.versionTag??"",curDelivery:r}}function Gn(e,t){const a=e.tree.floors.find(B=>B.id===t),o=e.floorDeviceLoadState?.[t],s=o?.state??"loaded",r=o?.message,i=s==="loaded"?e.buildingDevicesByFloor.get(t)??(t===e.activeFloorId?e.floorDevices:[]):[],p=e.deferredFloorIds.has(t),h=!!a?.plan,v=i.filter(B=>!!B.planPoint).length,c=i.filter(B=>B.physicalInstalled&&!!B.hardwareBinding).length,b=i.filter(B=>B.connectivity==="online").length,S=e.edgeSyncByFloor[t]??(t===e.activeFloorId?e.edgeSync:void 0),g=!S||S.dirty||!S.lastSyncedAt,k=e.planChangeAlerts[t]??null,I=In(a),f=e.floorFttRecords[t],u=f?.edgeSyncVersion!=null?f.edgeSyncVersion===S?.version:!!(f?.configSignature&&f.configSignature===e.floorCurrentSignatures?.[t]),y=!g&&!k&&!I&&u&&f?.floorId===t&&f.deviceCount===i.length&&Number.isFinite(Date.parse(f.passedAt))?f:null,E=[];return e.floorCurrentSignatures?.[t]||E.push("尚未读取楼层配置版本"),e.floorGateReadErrors?.[t]&&E.push(e.floorGateReadErrors[t]),e.session.scope.allowedZoneIds?.length&&E.push("全层验收需要完整楼层权限"),p||(s==="forbidden"?E.push(r||"无权查看本层设备（403）"):s==="error"?E.push(r||"设备列表加载失败"):(h||E.push("待上传平面底图"),i.length===0&&E.push("本层尚无登记设备"),i.length>0&&v<i.length&&E.push(`未标记 ${i.length-v} 台`),i.length>0&&c<i.length&&E.push(`待绑定或复核 ${i.length-c} 台`),i.length>0&&b<i.length&&E.push(`待入网或离线 ${i.length-b} 台`),g&&E.push("待同步边缘配置"),k&&E.push("换图后待核对点位"),I&&E.push("管理边界待复核"),a&&e.tree.zones.some(B=>B.floorId===t&&Kn(B,a))&&E.push("功能区轮廓待复核"),i.length>0&&!y&&E.push("尚未通过全层自检（FTT）"))),{hasPlan:h,deviceLoadState:s,deviceLoadError:r,deviceCount:i.length,placedCount:v,boundVerifiedCount:c,onlineCount:b,syncDirty:g,planAlert:k,fttRecord:y,deferred:p,blockers:E,readyForFormalFreeze:!p&&s==="loaded"&&i.length>0&&E.length===0}}function Dc(e,t){return(e.pointMappings??[]).map(a=>{const o=t.find(i=>i.id===a.deviceId&&i.projectId===e.projectId&&(!e.floorId||i.floorId===e.floorId)),s=o?.telemetry[a.pointKey],r=!!s&&s.value!=null&&Number.isFinite(Date.parse(s.collectedAt));return{deviceId:o?.id??"",deviceName:o?.name??"设备资料不可用",pointName:s?.label??a.pointKey,value:r?`${s.value}${s.unit?" "+s.unit:""}`:"暂无采样",interval:"",lastSeen:r?s.collectedAt:"",quality:r?s.stale?"delayed":"online":"unknown"}})}function gs(e,t){if(e.managedFloorMode==="selected")return[];const a=new Set(t.map(s=>s.kind==="roof"?"RF":s.kind==="below"?`B${Math.abs(s.level)}`:`${s.level}F`)),o=[];for(let s=1;s<=e.aboveFloors;s+=1){const r=`${s}F`;a.has(r)||o.push({kind:"above",level:s,name:r})}for(let s=1;s<=e.belowFloors;s+=1){const r=`B${s}`;a.has(r)||o.push({kind:"below",level:-s,name:r})}return e.hasRoof&&!a.has("RF")&&o.push({kind:"roof",level:99,name:"RF"}),o}function kn(e,t){return`<button type="button" class="dep-info-btn" data-info-note="${n(t)}" aria-haspopup="dialog" aria-label="${n(e)}" aria-expanded="false">${Ae("info",14)}</button>`}function Tc(e){const t=e.manual??Xo(e.position.location),a=["CGCS2000","WGS84","GCJ02"];return`<details class="reg-coordinate-editor" data-manual-position ${t.open?"open":""}>
    <summary>手动输入坐标</summary>
    <div class="reg-region">
      <label><span class="reg-label">经度（°）</span><input class="pacom-input" type="number" step="any" min="-180" max="180" name="pLng" value="${n(t.lng)}"></label>
      <label><span class="reg-label">纬度（°）</span><input class="pacom-input" type="number" step="any" min="-90" max="90" name="pLat" value="${n(t.lat)}"></label>
    </div>
    <label><span class="reg-label">原始坐标系</span><select name="pCrs" class="pacom-select"><option value="">选择坐标来源</option>
      ${a.map(o=>`<option value="${o}" ${t.crs===o?"selected":""}>${xo(o)}</option>`).join("")}</select></label>
    <p class="reg-hint" data-coordinate-error role="status" hidden></p>
    <div class="reg-manual-actions"><label data-manual-confirm hidden><input type="checkbox" name="pConfirmLocation"><span></span></label>
      <button type="button" class="reg-text-action" data-reset-coordinates hidden>撤销坐标修改</button></div>
  </details>`}function zc(e,t,a){const o=e.querySelector("[data-manual-position]"),s=I=>o.querySelector(`[name="${I}"]`),r=s("pLng"),i=s("pLat"),p=s("pConfirmLocation"),h=o.querySelector("[name=pCrs]"),v=o.querySelector("[data-manual-confirm]"),c=o.querySelector("[data-coordinate-error]"),b=o.querySelector("[data-reset-coordinates]");function S(){const I=Xo(t.position.location);t.manual={...I,open:o.open},r.value=I.lng,i.value=I.lat,h.value=I.crs,p.checked=!1}function g(){o.hidden=t.position.open;const I=t.manual,f=I&&Gs(I,t.position.location);b.hidden=!f?.changed,v.hidden=!(f?.changed&&f.valid),p.checked=!v.hidden&&!!I?.confirmed,v.querySelector("span").textContent=f?.point?"确认使用这组坐标":"确认清除项目坐标",c.hidden=!f?.changed||f.valid,c.textContent=!I?.crs&&I?.lng&&I.lat?"请选择这组坐标的原始坐标系。":"请成对填写有效经纬度，或同时清空两项。"}const k=I=>{t.manual||(t.manual=Xo(t.position.location));const f=t.manual;(f.lng!==r.value||f.lat!==i.value||f.crs!==h.value)&&(f.confirmed=!1),Object.assign(f,{lng:r.value,lat:i.value,crs:h.value,open:o.open,badInput:r.validity.badInput||i.validity.badInput}),I.target===p&&(f.confirmed=p.checked),g()};return o.addEventListener("input",k),o.addEventListener("change",k),o.addEventListener("toggle",()=>{o.isConnected&&((t.manual??=Xo(t.position.location)).open=o.open)}),b.onclick=()=>{S(),g(),a(),r.focus()},g(),{sync:g,reset:S,invalidate(){t.manual&&(t.manual.confirmed=!1)},preview(){const I=t.manual&&Gs(t.manual,t.position.location);return I?.changed&&I.valid&&t.manual?.confirmed?I.point??void 0:t.position.location}}}function Ds(e){return{requestId:crypto.randomUUID(),name:e?.name??"",projectType:e?.projectType??"",province:e?.province??"",city:e?.city??"",address:e?.address??"",timezone:e?e.timezone||"":"Asia/Shanghai",manualTimezone:!!e,description:e?.description??"",imageUrl:e?.imageUrl,position:{location:e?.location,needsReview:!1,open:!1,zoom:15}}}function Rc(e){const t=e.name.trim();return!t||e.position.needsReview||e.position.pending?null:{name:t,requestId:e.requestId,projectType:e.projectType||void 0,province:e.province||void 0,city:e.city||void 0,address:e.address.trim()||void 0,timezone:e.timezone,description:e.description.trim()||void 0,imageUrl:e.imageUrl||void 0,location:e.position.location}}function er(e,t,a){const{location:o,pending:s,needsReview:r,open:i}=e.position,p=e.manual&&Gs(e.manual,o),h=(c,b)=>({status:c,reason:b,next:void 0});if(s)return h("落点待确认","请确认落点，或仅保留地址");if(p?.changed){if(i)return h("已保留手工坐标草稿，请确认或取消地图选点。","请确认或取消地图选点");if(!p.valid||!e.manual?.confirmed)return h("手工坐标待确认","请核对手工坐标");const c=p.point?{...p.point,confirmed:!0,confirmedAt:a}:null;return{status:c?`待保存 · ${Di(c)} · 坐标系 ${xo(c.crs)}`:"保存后将清除项目坐标",reason:"",next:c}}if(r&&!(t?.location&&fs(t.location,o)))return h("地址已更改，请重新核对落点","请确认落点，或仅保留地址");let v="";if(r)v="地址已更改，原落点将保留";else if(o){const c=Di(o);v=c?`${o.confirmed?"已确认":"待核对"} · ${c} · 坐标系 ${xo(o.crs)}`:"坐标无效，请核对"}else t?.location&&(v="保存后将清除项目坐标");return{status:v,reason:"",next:o}}function Hi(e,t,a){const{reason:o,next:s}=er(e,t,a);if(!e.name.trim()||o)return null;const r={};for(const i of["name","projectType","province","city","address","timezone","description"]){const p=e[i].trim();p!==(t[i]??"").trim()&&(r[i]=p)}return(e.imageUrl||"")!==(t.imageUrl||"")&&(r.imageUrl=e.imageUrl||""),(!fs(s,t.location)||s?.confirmed&&!t.location?.confirmed)&&(r.location=s??null),r}function fo(e,t,a,o=s=>s){const s=t&&!e.includes(t)?[t,...e]:e;return(a===void 0?"":`<option value="">${n(a)}</option>`)+s.map(r=>`<option value="${n(r)}"${r===t?" selected":""}>${n(o(r))}</option>`).join("")}function Wi(e,t,a){const o=a?"编辑项目":"创建项目",s=a?"保存更改":"创建项目";return`<dialog class="dep-modal-scrim reg-dialog" data-modal-scrim role="dialog" aria-modal="true" aria-label="${o}">
    <form class="dep-modal-card dep-object-form reg-form" ${a?`data-save-project="${n(a.project.id)}"`:"data-create-project"} novalidate>
      <header class="dep-modal-head"><div><h3 class="dep-modal-title">${o}</h3>
        ${t?`<p class="reg-org">所属机构　${n(t)}</p>`:""}</div>
        <button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${Ae("x",16)}</button></header>
      <div class="dep-modal-body"><div class="reg-fields">
        <div class="dep-modal-error" role="alert" data-object-error>${n(e.saveError||a?.error||"")}</div>
        <div><label for="reg-name">项目名称</label><input class="pacom-input" name="pName" id="reg-name" required autofocus autocomplete="off"
          value="${n(e.name)}" aria-describedby="reg-name-error"><p id="reg-name-error" class="reg-error" hidden>请输入项目名称。</p></div>
        ${a?.profileOnly?"<fieldset hidden disabled>":""}
        <div><label for="reg-type">项目类型</label><select id="reg-type" name="pType" class="pacom-select">${fo(Ec,e.projectType,"选择主要用途")}</select></div>
        <div role="group" aria-labelledby="reg-region-label"><span id="reg-region-label" class="reg-label">项目所在地</span><div class="reg-region">
          <select name="pProvince" class="pacom-select" aria-label="省级地区">${fo(Object.keys(ds),e.province,"省级地区")}</select>
          <select name="pCity" class="pacom-select" aria-label="城市" ${e.province?"":"disabled"}>${fo(ds[e.province]??[],e.city,"城市")}</select></div></div>
        <div><label for="reg-address">详细地址</label>${vc()}${a?Tc(e):""}</div>
        <div><label for="reg-tz">项目时区</label><select id="reg-tz" name="pTimezone" class="pacom-select">${fo(Lc,e.timezone,a&&!e.timezone?"尚未设置":void 0,Gl)}</select></div>
        ${a?.profileOnly?"</fieldset>":""}
        <div><label for="reg-description">项目说明</label><div class="ws-textarea-shell"><textarea id="reg-description" name="pDescription" rows="2">${n(e.description)}</textarea>
          <button type="button" class="ws-resize" data-space-resize="reg-description" aria-controls="reg-description" aria-label="调整项目说明高度，使用上下方向键"></button></div></div>
        ${a?.profileOnly?"<fieldset hidden disabled>":""}
        ${Zs("project",a?"projCoverUpload":"newProjCover",e.imageUrl,e.filename)}
        ${a?.profileOnly?"</fieldset>":""}
        ${a?.deleteSection??""}
      </div></div>
      <footer class="dep-modal-foot"><button type="button" class="pacom-btn dep-modal-cancel" data-close-modals>取消</button>
        <span class="reg-submit-wrap"><button type="submit" class="pacom-btn reg-primary" aria-disabled="true" ${a?"disabled":""} aria-describedby="reg-submit-reason">${s}</button><span role="tooltip" id="reg-submit-reason"></span></span></footer>
    </form></dialog>`}function Pc(e,t,a,o,s){const r=G=>e.querySelector(G),i=r("[name=pName]"),p=r("[name=pType]"),h=r("[name=pProvince]"),v=r("[name=pCity]"),c=r("[name=pAddr]"),b=r("[name=pTimezone]"),S=r("[name=pDescription]"),g=r("[type=submit]"),k=r("[data-object-error]"),I=r("[data-reg-drop]"),f=r("[data-object-image]"),u=r("[data-object-preview] img");let y=!1,E=!1;const B=o.kind==="edit"?o.project:void 0,Y=B?zc(e,t,ee):void 0,X=r(".reg-position"),ae=r("[data-position-text]");c.value=t.address;function ee(){Object.assign(t,{name:i.value,projectType:p.value,province:h.value,city:v.value,address:c.value,timezone:b.value,description:S.value}),Y?.sync();const{status:G,reason:de}=er(t,B);X.hidden=!G,ae.textContent=G;const D=B&&Hi(t,B);let C="";y?C=B?"正在保存项目":"正在创建项目":t.imageRead?C="正在读取图片":t.name.trim()?de?C=de:D&&!Object.keys(D).length&&(C="尚无更改"):C="请先填写项目名称",g.setAttribute("aria-disabled",String(!!C)),g.disabled=B?!!C:y,r("#reg-submit-reason").textContent=C,g.textContent=B?y?"正在保存…":"保存更改":y?"正在创建…":"创建项目";const z=E&&!t.name.trim();r("#reg-name-error").hidden=!z,i.setAttribute("aria-invalid",String(z))}function H(G,de,D=!1){D&&G&&!Array.from(h.options).some(z=>z.value===G)&&h.add(new Option(G,G)),h.value=G;const C=ds[G]??[];v.innerHTML=fo(C,D||C.includes(de)?de:C.length===1?C[0]:"","城市"),v.disabled=!G,t.manualTimezone||(b.value=Cc(G))}function oe(G){G.province&&Object.hasOwn(ds,G.province)&&H(G.province,G.city??""),G.point?c.value=G.address??G.label:c.value="",ee()}const ue=hc(e,t.position,a,()=>({province:h.value,city:v.value}),{apply:oe,snapshot:()=>({province:h.value,city:v.value,address:c.value,timezone:b.value}),restore:G=>{H(G.province,G.city,!0),c.value=G.address,t.manualTimezone||(b.value=G.timezone)}},ee,s,Y);h.onchange=()=>{H(h.value,""),ue.regionChanged(),ee()},v.onchange=()=>{ue.regionChanged(),ee()},b.onchange=()=>{t.manualTimezone=!0,ee()},e.addEventListener("input",ee),e.addEventListener("change",ee),Ul(e),_l(e,s);function Ie(){t.imageUrl?u.src=t.imageUrl:u.removeAttribute("src"),u.hidden=!t.imageUrl,r("[data-remove-photo]").hidden=!t.imageUrl,I.classList.toggle("reg-has-image",!!t.imageUrl);const G=t.imageUrl?"更换图片":"上传图片";r("[data-upload-caption]").textContent=G,f.setAttribute("aria-label",G),r("[data-image-caption]").textContent=t.filename||"支持 JPG、PNG、WebP"}const fe=r("[data-image-status]");function xe(){const G=t.imageRead;fe.textContent=G?"正在读取图片…":t.imageError||"",G&&G.then(()=>{s.aborted||t.imageRead||(Ie(),fe.textContent=t.imageError||"",ee())})}function Pe(G){if(!(!G||y)){if(t.imageRead=void 0,t.imageError="",!["image/jpeg","image/png","image/webp"].includes(G.type))t.imageError="请选择 JPG、PNG 或 WebP 图片。";else{const de=es(G,1400,.82).then(D=>{t.imageRead===de&&(t.imageUrl=D,t.filename=G.name)},D=>{t.imageRead===de&&(t.imageError=D instanceof Error?D.message:"无法读取图片，请重新选择。")}).finally(()=>{t.imageRead===de&&(t.imageRead=void 0)});t.imageRead=de}xe(),ee()}}Fl(e,()=>y,Pe),r("[data-remove-photo]").onclick=()=>{t.imageRead=void 0,t.imageError="",t.imageUrl=t.filename=void 0,Ie(),fe.textContent="",ee(),f.focus({preventScroll:!0})},e.onsubmit=async G=>{if(G.preventDefault(),y||t.imageRead)return;if(E=!0,ee(),g.getAttribute("aria-disabled")==="true"){t.name.trim()?t.position.open?r("[data-map-canvas]").focus():t.manual?r("[data-manual-position] > summary").focus():r("[data-map-toggle]").focus():i.focus();return}const de=e.ownerDocument.activeElement;y=!0,t.saveError=k.textContent="",ee(),e.setAttribute("aria-busy","true"),e.inert=!0;try{if(o.kind==="edit"){const D=Hi(t,o.project,new Date().toISOString());D&&Object.keys(D).length&&await o.save(D)}else{const D=Rc(t);D&&await o.save(D)}}catch(D){s.aborted||(t.saveError=k.textContent=D instanceof Error?D.message:"提交失败，请重试。",k.scrollIntoView({block:"nearest"}))}finally{s.aborted||(y=!1,e.removeAttribute("aria-busy"),e.inert=!1,ee(),de instanceof HTMLElement&&e.contains(de)&&de.focus({preventScroll:!0}))}},Ie(),xe(),ee()}function tr(e,t){const a=e.viewScope.level==="all-projects"&&e.tree.projects.find(o=>o.id===t.projectId);return[a&&a.name,t.name].filter(Boolean).join(" / ")}function Bc(e,t){const a=t==="device"?"新增设备":"新建分组",o=ms(e.tree,e.viewScope).map(s=>{const r=e.sortedBuildingFloors(s.id).reverse();return r.length?`<optgroup label="${n(tr(e,s))}">
      ${r.map(i=>`<option value="${n(i.id)}">${n(s.name+" / "+i.name)}</option>`).join("")}
    </optgroup>`:""}).join("");return`<dialog class="dep-modal-scrim" data-modal-scrim aria-label="${a}">
    <form class="dep-modal-card dep-modal-card--sm" data-target-floor-form>
      <div class="dep-modal-head">
        <h3 class="dep-modal-title">${a}</h3>
        <button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${Ae("x",16)}</button>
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
  </dialog>`}function Oc(e,t){const a=ms(e.tree,e.viewScope),o=e.activeNav==="device_marking"?"选择楼层，在对应图纸上标记设备。":e.activeNav==="device_groups"?"选择楼层，查看设备分组。":"选择楼层，查看设备网络和同步状态。";function s(r){const i=e.buildingDevicesByFloor.get(r.id)??[];if(e.activeNav==="device_groups"){const p=t.get(r.id);return p===void 0?"分组信息未提供":`${p} 个分组`}if(e.activeNav==="device_network"){const p=i.filter(h=>h.category==="gateway").length;return i.length?`${p} 网关 · ${i.length-p} 末端`:"暂无设备"}return r.plan?i.length?`${i.filter(p=>p.planPoint).length} / ${i.length} 台已标记`:"已传图 · 暂无设备":"待上传楼层图"}return`<section class="dep-floor-directory" aria-label="按楼宇选择楼层"><h3>选择楼层</h3><p class="pacom-row-sub">${o}</p>
    ${a.map(r=>{const i=e.sortedBuildingFloors(r.id).reverse();return`<section class="dep-directory-building"><header><h4>${n(tr(e,r))}</h4><span>${i.length} 个楼层</span></header>
        ${i.length?`<div class="dep-directory-floors">${i.map(p=>{const h=s(p);return`<button type="button" data-deploy-floor="${n(p.id)}" aria-label="${n(Oa(e.tree,p.id,!0))}，${n(h)}">
            <strong>${n(p.name)}</strong><small>${n(h)}</small></button>`}).join("")}</div>`:'<p class="pacom-row-sub">尚无可用楼层</p>'}</section>`}).join("")}
    ${a.length?"":'<p class="pacom-empty-state">当前范围尚无可用楼宇</p>'}</section>`}function ar(e,t,a){const o=(s,r)=>`<button type="button" data-rail-scroll="${s}" aria-label="${r}">${Ae("chevron-down",12)}</button>`;return`<nav class="dep-floor-rail" aria-label="楼层选择器">${o("up","向上滚动楼层")}<div class="dep-rail-scroll"><div class="dep-rail-list" role="group" aria-label="选择楼层">${e.map(s=>`<button type="button" data-${a}="${n(s.id)}" data-rail-pick aria-label="${n(s.name)}" aria-pressed="${s.id===t}" tabindex="${s.id===t?0:-1}">${n(s.name.replace(/^(\d+)F$/i,"$1"))}</button>`).join("")}</div></div>${o("down","向下滚动楼层")}</nav>`}function Nc(e,t){const a=e.location;if(!a?.confirmed||!jo(a)||!Jn(a.crs))return null;const o="".trim();if(!o)return null;const s=a.crs;if(o.includes("{lng}")||o.includes("{lat}"))return o.replaceAll("{lng}",encodeURIComponent(String(a.lng))).replaceAll("{lat}",encodeURIComponent(String(a.lat))).replaceAll("{name}",encodeURIComponent(e.name)).replaceAll("{crs}",encodeURIComponent(s));const r=o.includes("?")?"&":"?",i=new URLSearchParams({lng:String(a.lng),lat:String(a.lat),name:e.name,crs:s});return`${o}${r}${i}`}function Zi(e,t,a=1){if(!e.naturalWidth||!e.naturalHeight||!t.clientHeight||!t.clientWidth)return;const o=.85*a*Math.min(t.clientWidth/e.naturalWidth,t.clientHeight/e.naturalHeight);e.style.width=`${e.naturalWidth*o}px`,e.style.height="auto",e.dataset.fitReady="true"}function Uc(e,t){const a=e.querySelector(".dep-floor-workbench"),o=e.querySelector('[data-role="dep-stage"]'),s=e.querySelector(".dep-floor-rail"),r=s?.querySelector(".dep-rail-scroll"),i=Array.from(s?.querySelectorAll("[data-rail-pick]")??[]),p=i.find(k=>k.getAttribute("aria-pressed")==="true");if(!a&&!o&&!s)return()=>{};function h(){if(a){a.classList.toggle("is-detail-closed",!t.detail);const I=a.querySelector(".dep-fit-area");I&&a.querySelectorAll(".dep-zone-image img,.dep-boundary-map img").forEach(f=>Zi(f,I,t.floorZoom))}const k=o?.querySelector(".pacom-plan-img");k&&o&&Zi(k,o)}function v(k){if(!r)return;const I=r.getBoundingClientRect(),f=k.getBoundingClientRect();f.top<I.top?r.scrollTop+=f.top-I.top:f.bottom>I.bottom&&(r.scrollTop+=f.bottom-I.bottom)}s?.addEventListener("keydown",k=>{if(!(k.target instanceof HTMLButtonElement))return;const I=i.indexOf(k.target);if(I<0)return;const f={ArrowUp:I-1,ArrowDown:I+1,Home:0,End:i.length-1}[k.key];if(f===void 0)return;k.preventDefault();const u=i[Math.max(0,Math.min(f,i.length-1))];i.forEach(y=>{y.tabIndex=y===u?0:-1}),u.focus({preventScroll:!0}),v(u)}),s?.querySelectorAll("[data-rail-scroll]").forEach(k=>k.onclick=()=>r?.scrollBy({top:(k.dataset.railScroll==="up"?-1:1)*Math.max(44,(r?.clientHeight??88)-44),behavior:"smooth"})),e.querySelectorAll("[data-spatial-zoom]").forEach(k=>k.onclick=()=>{t.floorZoom=k.dataset.spatialZoom==="reset"?1:Math.min(3,Math.max(.4,Math.round((t.floorZoom+Number(k.dataset.spatialZoom))*10)/10)),h()});const c=a?.querySelector("[data-floor-inspector]"),b=()=>{c&&(c.textContent=t.detail?"收起详情":"展开详情",c.setAttribute("aria-expanded",String(t.detail)))};c&&(c.onclick=()=>{t.detail=!t.detail,b(),h()},b());const S=new ResizeObserver(h);[a,a?.querySelector(".dep-fit-area"),o,r].forEach(k=>{k&&S.observe(k)});const g=new MutationObserver(()=>h());return a&&g.observe(a,{childList:!0,subtree:!0}),e.addEventListener("load",h,!0),h(),p&&v(p),()=>{S.disconnect(),g.disconnect(),e.removeEventListener("load",h,!0)}}function Vc(){return`<div class="dep-spatial-tools" aria-label="画布工具"><button type="button" data-spatial-zoom="reset" aria-label="复位视角">${Ae("rotate-ccw",16)}</button><i aria-hidden="true"></i><button type="button" data-spatial-zoom="0.2" aria-label="放大">${Ae("plus",16)}</button><button type="button" data-spatial-zoom="-0.2" aria-label="缩小">${Ae("minus",16)}</button></div>`}function sn(e,t,a="layers",o="deployment",s=e){const r=o==="home"?"data-go-create-first-project":"data-open-new-proj";return`<section class="dep-first-project" aria-label="项目空状态">
    <span class="dep-first-icon" aria-hidden="true">${Ae(a,20)}</span>
    <h3>${s?"尚无项目":"暂无可访问的项目"}</h3>
    <p>${e?"创建项目后，即可创建楼宇并配置楼层。":"请联系机构管理员开通项目访问权限。"}</p>
    ${e&&t?`<button type="button" class="pacom-btn" ${r}="1">${Ae("plus",16)} 创建项目</button>`:o==="home"&&!e?'<button type="button" class="pacom-btn" data-go-account>查看账号与权限</button>':""}
  </section>`}function nr(e,t=e.floorDevices){if(!t.length)return'<p class="pacom-empty-state">当前范围没有匹配设备</p>';const a=new Map(e.floorDevices.map(r=>[r.id,r])),o=new Set(t.map(r=>r.category==="gateway"?r.id:r.hardwareBinding?.gatewayId??"")),s=r=>{const i=ba(r.connectivity,!!r.hardwareBinding),p=r.hardwareBinding,h=[e.tree.projects.find(v=>v.id===r.projectId)?.name,e.tree.buildings.find(v=>v.id===r.buildingId)?.name,e.tree.floors.find(v=>v.id===r.floorId)?.name].filter(Boolean).join(" / ");return`<button type="button" class="dep-graph-node" data-topo-jump="${n(r.id)}"><strong>${n(r.name)}</strong>${r.category==="gateway"?`<small>${n(h)}</small>`:""}<span>${n(e.getZoneLabel(r.logicalZoneId))} · ${n(i.label)}</span><small>${n(p?[p.protocol.toUpperCase(),p.networkAddress,p.portOrChannel].filter(Boolean).join(" / "):"待绑定")}</small></button>`};return`<div class="dep-binding-graph" aria-label="当前设备硬件绑定">${[...o].map(r=>{const i=a.get(r),p=t.filter(h=>h.category!=="gateway"&&(h.hardwareBinding?.gatewayId??"")===r);return`<div class="dep-graph-branch"><div class="dep-graph-root">${i?s(i):'<span class="dep-unknown-node">上游网关待登记</span>'}</div><ul class="dep-graph-targets">${p.map(h=>`<li data-binding-to="${n(h.id)}" class="${h.connectivity==="offline"?"is-offline":""}">${s(h)}</li>`).join("")}</ul></div>`}).join("")}</div>`}function bs(e,t,a,o){return`<div class="dep-review-switch pacom-tabs" role="group" aria-label="${n(e)}">${a.map(([s,r])=>`<button type="button" class="pacom-tab" data-${t}="${n(s)}" aria-pressed="${s===o}">${n(r)}</button>`).join("")}</div>`}function Gi(e,t,a){return e?t?"":`disabled title="${n(a)}"`:'disabled title="当前角色为只读权限"'}function Hc(e){const{tree:t,canEdit:a,caps:o,viewScope:s}=e;if(!t.projects.length)return sn(a,o.spatial,"plug");const r=Nn(e.connections,s,e.session.scope),i=s.level==="all-projects"?t.projects.length:1,p=i-e.unreadConnectionProjects,h=e.unreadConnectionProjects>0,v=h?`<div class="pacom-alert-banner" role="status">已读取 ${p} / ${i} 个项目的通道。${p?"下方为已读取项目的小计。":"当前无法确定通道和点位数量。"} <button type="button" class="pacom-btn" data-retry-connections>重新读取</button></div>`:"",c=H=>[t.projects.find(oe=>oe.id===H.projectId)?.name,t.buildings.find(oe=>oe.id===H.buildingId)?.name,t.floors.find(oe=>oe.id===H.floorId)?.name].filter(Boolean).join(" / "),b=H=>n(Xr(H,s.level==="floor"?t.floors.find(oe=>oe.id===H.floorId)?.name:void 0)),S=e.connSearch.trim().toLowerCase(),g=r.filter(H=>(e.connStatusFilter==="all"||(e.connStatusFilter==="attention"?cs(H):e.connStatusFilter===H.status))&&[H.name,H.protocol,H.endpoint,c(H)].some(oe=>oe.toLowerCase().includes(S))),k=r.filter(cs),I=g.find(H=>H.id===e.expandedConnId),f=[...e.buildingDevicesByFloor.values()].flat(),u=Gi(a,o.manageConnections,"接入服务尚未提供编辑能力"),y=Gi(a,e.canDiagnose,"诊断服务尚未接通"),E=H=>{const oe=Dc(H,f);return oe.length?oe.map(ue=>`<div class="pacom-setting-row"><div><strong>${n(ue.pointName)}</strong><div>${n(ue.deviceName)} · ${n(ue.value)} · ${n(ue.lastSeen||"暂无采样时间")}${ue.quality==="delayed"?" · 过期":""}</div></div>${ue.deviceId?`<button class="pacom-btn" data-conn-jump-dev="${n(ue.deviceId)}" data-conn-jump-floor="${n(f.find(Ie=>Ie.id===ue.deviceId)?.floorId??"")}">定位设备</button>`:""}</div>`).join(""):'<p class="pacom-row-sub">尚无点位映射</p>'},B=H=>`<div class="dep-conn-ops"><button type="button" class="pacom-btn" data-ping-conn="${n(H.id)}" ${y}>测通</button><button class="pacom-btn" data-toggle-conn-row-menu="${n(H.id)}" aria-label="更多通道操作" aria-expanded="${e.connMenuOpenId===H.id}">更多</button>${e.connMenuOpenId===H.id?`<div class="dep-conn-actions"><button class="pacom-btn" data-copy-endpoint="${n(H.id)}" data-endpoint-val="${n(H.endpoint)}">复制端点</button><button class="pacom-btn" data-edit-conn="${n(H.id)}" ${u}>编辑</button><button class="pacom-btn" data-del-conn="${n(H.id)}" ${u}>删除</button></div>`:""}</div>`,Y=H=>`<span class="pacom-badge ${Qo[H.status]?.cls}">${Qo[H.status]?.label??"未知"}</span>`,X=H=>r.reduce((oe,ue)=>oe+ue[H],0),ae=`<div class="pacom-table-wrap dep-conn-table-wrap"><table class="pacom-table"><thead><tr><th>通道</th><th>协议</th><th>端点</th><th>登记点数</th><th>状态</th><th>操作</th></tr></thead><tbody>${g.map(H=>`<tr><td><strong>${b(H)}</strong>${s.level!=="floor"?`<small>${n(c(H))}</small>`:""}</td><td>${n(H.protocol.toUpperCase())}</td><td>${n(H.endpoint)}</td><td>${H.collectedPoints} 采集 / ${H.calculatedPoints} 计算</td><td>${Y(H)}</td><td><button class="pacom-btn" data-expand-conn="${n(H.id)}" aria-expanded="${I?.id===H.id}">点位</button>${B(H)}</td></tr>${I?.id===H.id?`<tr class="pacom-table-detail-row"><td colspan="6">${E(H)}</td></tr>`:""}`).join("")}</tbody></table></div>`,ee=`<div class="dep-review-split"><div class="dep-connection-graph">${g.map(H=>{const oe=f.find(ue=>ue.id===H.gatewayId);return`<div class="dep-channel-path" data-channel="${n(H.id)}" data-state="${n(H.status)}"><span class="dep-graph-node ${oe?"":"is-unknown"}">${n(oe?.name??"网关映射待建立")}</span><i></i><button class="dep-graph-node" data-select-topo-conn="${n(H.id)}" aria-pressed="${I?.id===H.id}"><strong>${b(H)}</strong><small>${n(H.protocol.toUpperCase())} · ${n(H.endpoint)}</small>${Y(H)}</button><i></i><span class="dep-graph-node ${H.pointMappings?.length?"":"is-unknown"}">${H.pointMappings?.length?`已映射 ${H.pointMappings.length} 个点位`:"点位映射待建立"}</span></div>`}).join("")}</div>${I?`<aside class="dep-review-detail"><button class="pacom-btn dep-close-detail" data-expand-conn="${n(I.id)}" aria-label="关闭通道详情">×</button><h3>${b(I)}</h3><p>${n(c(I))}</p><p>端点　${n(I.endpoint)}</p><p>最近心跳　${n(I.lastHeartbeatAt||"暂无记录")}</p>${E(I)}${B(I)}${a?"":"<p>只读权限，可查看通道和点位。</p>"}</aside>`:""}</div>`;return`${v}<div class="dep-summary-strip"><span>通道连通 <b>${p?`${r.filter(H=>H.status==="connected").length} / ${r.length}`:"未知"}</b></span><span>登记采集点 <b>${p?X("collectedPoints"):"未知"}</b></span><span>登记计算点 <b>${p?X("calculatedPoints"):"未知"}</b></span></div>
    ${k.length?`<div class="dep-issue-line">${k.length} 条连接需检查 <button class="pacom-btn" data-inspect-connection="${n(k[0].id)}">查看异常连接</button></div>`:""}
    <div class="dep-review-toolbar">${bs("接入视图","conn-view",[["list","清单"],["topology","拓扑"]],e.connViewMode)}<input class="pacom-input" type="search" data-conn-search placeholder="搜索通道或端点" aria-label="搜索通道或端点" value="${n(e.connSearch)}"><select class="pacom-select" data-conn-status-filter aria-label="通道状态">${["all","attention","connected","degraded","disconnected","pending"].map(H=>`<option value="${H}" ${e.connStatusFilter===H?"selected":""}>${H==="attention"?"异常（降级或断开）":Qo[H]?.label??"全部状态"}</option>`).join("")}</select></div>
    ${g.length?e.connViewMode==="list"?ae:ee:`<div class="pacom-empty-state">${p?h?"已读取的结果中没有匹配通道":"当前范围没有匹配通道":"通道列表暂时不可用"}</div>`}`}function wn(e){const t=e.viewScope;return ms(e.tree,t).flatMap(o=>e.sortedBuildingFloors(o.id).slice().reverse()).filter(o=>e.session.scope.allowedFloorIds.includes(o.id)&&(t.level!=="floor"||o.id===t.floorId))}function Ki(e){const t=e.viewScope;return t.level==="all-projects"?"全部授权项目":[e.tree.projects.find(a=>a.id===t.projectId)?.name,t.level!=="project"&&e.tree.buildings.find(a=>a.id===t.buildingId)?.name,t.level==="floor"&&e.tree.floors.find(a=>a.id===t.floorId)?.name].filter(Boolean).join(" / ")}function Wc(e){const{tree:t,caps:a}=e,o=e.canEdit&&!e.session.scope.allowedZoneIds?.length;if(t.projects.length===0)return sn(o,a.spatial,"clipboard-check");const s=wn(e),r=C=>Oa(t,C,e.viewScope.level==="all-projects"),i=e.buildingDeliveries.filter(C=>s.some(z=>z.id===C.floorId)),p=new Map(s.map(C=>[C.id,Gn(e,C.id)])),h=s.filter(C=>!p.get(C.id)?.deferred),v=s.length-h.length,c=h.filter(C=>!!C.plan).length,b=h.filter(C=>p.get(C.id)?.deviceLoadState==="loaded"),S=h.length-b.length,g=b.flatMap(C=>e.buildingDevicesByFloor.get(C.id)??[]),k=g.filter(C=>!!C.planPoint).length,I=g.filter(C=>C.connectivity==="online").length,f=g.filter(C=>C.physicalInstalled&&!!C.hardwareBinding).length,u=b.filter(C=>p.get(C.id)?.deviceCount),y=u.filter(C=>e.edgeSyncByFloor[C.id]?.lastSyncedAt&&!e.edgeSyncByFloor[C.id]?.dirty).length,E=u.filter(C=>!!p.get(C.id)?.fttRecord).length,B=b.filter(C=>!p.get(C.id)?.deviceCount),Y=`${u.length} 层已有登记设备 · ${B.length} 层待登记`,X=S?[b.length?`已读 ${b.length} 层中，${Y}`:"设备登记状态待核实",`${S} 层读取失败/无权`].join(" · "):Y,ae=new Map(s.map(C=>[C.id,Ql(e,C.id,p.get(C.id))])),ee=h.filter(C=>ae.get(C.id)?.curDelivery?.status==="delivered").length,H=h.filter(C=>ae.get(C.id)?.curDelivery?.status==="frozen").length,oe=h.filter(C=>p.get(C.id)?.readyForFormalFreeze&&!ae.get(C.id)?.curDelivery).length,ue=[];oe>0&&ue.push(`待冻结 ${oe} 层`),H>0&&ue.push(`待签收 ${H} 层`),ee>0&&ue.push(`已交付 ${ee} 层`);const Ie=e.acceptanceFilter,fe=Ie==="active"?u:Ie==="pending"?B:s,xe=[["底图",c,h.length,"层"],["设备标记",k,g.length,"台"],["现场核验",f,g.length,"台"],["设备在线",I,g.length,"台"],["边缘同步",y,u.length,"层"],["全层自检",E,u.length,"层"],["签收交付",ee,h.length,"层"]],Pe=u.flatMap(C=>(e.buildingDevicesByFloor.get(C.id)??[]).flatMap(z=>{const P=z.planPoint?!z.hardwareBinding||!z.physicalInstalled?"待绑定或复核":z.connectivity!=="online"?"待恢复连接":"":"待标记";return P?[{floor:C,device:z,problem:P}]:[]})),G=u.find(C=>!ae.get(C.id)?.curDelivery)??u.find(C=>ae.get(C.id)?.curDelivery?.status==="frozen")??h[0],de=()=>{if(!G)return"";const C=n(G.id),z=(qe,ot)=>`<div class="dep-issue-line"><span>下一步 · ${n(r(G.id))}</span><button class="pacom-btn pacom-btn--primary" ${ot}>${n(qe)}</button></div>`,P=p.get(G.id),W=ae.get(G.id)?.curDelivery;if(P.deviceLoadState!=="loaded")return P.deviceLoadState==="forbidden"?'<p class="pacom-row-sub">当前账号无权读取设备，请联系项目管理员。</p>':z("重新读取设备",'data-refresh-dep="1"');if(W?.status==="delivered")return"";if(W)return z("查看交付快照",`data-open-snapshot="${n(W.batch.id)}"`);if(!o)return"";if(!P.hasPlan||P.blockers.some(qe=>qe.includes("边界")||qe.includes("轮廓")))return z("查看楼层配置",`data-matrix-nav="project_config" data-matrix-floor="${C}"`);if(P.planAlert)return z("核对换图点位",`data-matrix-nav="device_marking" data-matrix-floor="${C}"`);const ve=Pe.find(qe=>qe.floor.id===G.id);return ve?z(`处理 ${ve.device.name}`,`data-matrix-nav="device_marking" data-matrix-floor="${C}" data-matrix-device="${n(ve.device.id)}"`):P.deviceCount?P.syncDirty?z("检查边缘同步",`data-matrix-nav="device_network" data-matrix-floor="${C}"`):!P.fttRecord&&e.canDiagnose?z("执行全层自检",`data-floor-ftt="${C}"`):P.readyForFormalFreeze?z("冻结本层基线",`data-open-freeze-floor="${C}"`):"":z("登记设备",`data-matrix-nav="device_marking" data-matrix-floor="${C}"`)},D=e.batchFttResult&&s.some(C=>C.id===e.batchFttResult?.floorId)&&!e.planChangeAlerts[e.batchFttResult.floorId]&&!e.edgeSyncByFloor[e.batchFttResult.floorId]?.dirty&&(e.batchFttResult.failed>0||e.floorFttRecords[e.batchFttResult.floorId])?e.batchFttResult:null;return`
    <div class="dep-review-toolbar"><span class="dep-range-summary">${new Set(s.map(C=>C.buildingId)).size} 栋楼宇 · ${s.length} 个楼层</span>${bs("配置进度视图","progress-view",[["checks","配置进度"],["history","交付与签收"]],e.progressView)}</div>
    ${e.progressView==="checks"?`
    <div class="dep-progress-card"><h3>本期部署进度</h3><p class="pacom-row-sub">本期纳入 ${h.length} 层 · 暂缓 ${v} 层 · ${X}</p>
    <div class="dep-progress-steps">${xe.map(([C,z,P,W])=>{const ve=S>0&&C!=="底图",qe=ve?b.length&&P&&C!=="签收交付"?`已读 ${z} / ${P} ${W} · 部分楼层未读取`:"数据未读全":P?`${z} / ${P} ${W}`:"不适用";return`<div><span>${C}</span><strong>${qe}</strong>${P&&!ve?`<progress aria-label="${C}" value="${z}" max="${P}"></progress>`:""}</div>`}).join("")}</div>
    </div>
    ${e.viewScope.level==="floor"?de():""}
    ${Pe.length?`<section class="dep-section-card"><h3>待处理设备 <span class="pacom-row-sub">${Pe.length} 台</span></h3>${Pe.map(({floor:C,device:z,problem:P})=>`<button class="dep-blocker-row" data-matrix-nav="device_marking" data-matrix-floor="${n(C.id)}" data-matrix-device="${n(z.id)}"><strong>${n(z.name)}</strong><span>${n(r(C.id))} · ${P}</span>${Ae("chevron-right",14)}</button>`).join("")}</section>`:""}
    ${D?`<div class="pacom-banner ${D.failed===0?"pacom-banner--ok":"pacom-banner--critical"}">
            <div class="pacom-banner-text">
              <span class="pacom-banner-title">最近全层自检（${e.isDemoMode?"演示模拟回读":"FTT"} ｜ ${n(D.floorName)} ｜ ${D.ranAt}）</span>
              <span class="pacom-banner-sub">通过 ${D.passed}/${D.total} 台${D.failedNames.length?` ｜ 异常：${n(D.failedNames.join("、"))}`:e.isDemoMode?" ｜ 演示环境验证通过，允许正式冻结":" ｜ 已完成状态回读与安全复位"}</span>
            </div>
            <button type="button" class="pacom-drawer-close" data-dismiss-ftt="1" aria-label="关闭自检提示">${Ae("x",14)}</button>
          </div>`:""}

    <section class="pacom-section">
      <div class="pacom-section-head">
        <div>
          <h2 class="pacom-section-title">楼层部署明细</h2>
          <span class="pacom-row-sub">${ue.length>0?`当前验收进展：${ue.join(" ｜ ")} ｜ `:""}选择楼层对应工序可继续配置。</span>
        </div>
        <div class="pacom-tabs" role="tablist" aria-label="验收楼层筛选">
          ${[["all","全部楼层",s.length],["active","已登记设备",u.length],["pending","待登记设备",B.length]].map(([C,z,P])=>{const W=C==="all"||!S?P:b.length?`已读 ${P}`:"待核实";return`<button type="button" class="pacom-tab" role="tab" aria-selected="${Ie===C}" id="dep-accept-tab-${C}" aria-controls="dep-accept-floor-panel" data-acc-filter="${C}">${z} ${W}</button>`}).join("")}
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
                  ${fe.length===0?`<tr><td colspan="7"><div class="pacom-empty-state" style="padding:32px 16px;">${S&&Ie!=="all"?"<strong>已读范围内暂无匹配楼层</strong><span>切换至全部楼层可查看尚未核实的记录。</span>":"<strong>当前筛选无楼层</strong><span>可切换至全部楼层，或在项目配置中创建楼宇和楼层。</span>"}</div></td></tr>`:fe.map(C=>{const z=e.buildingDevicesByFloor.get(C.id)??[],P=t.zones.filter(F=>F.floorId===C.id),W=p.get(C.id),ve=z.some(F=>F.connectivity!=="online"&&!nn(F)),qe=ve?"device_list":"device_network",ot=ae.get(C.id),te=ot.curDelivery,ce=e.buildingDeliveries.find(F=>F.floorId===C.id&&F.status!=="draft"),et=ot.label,Fe=ot.cls,K=a.deferredFloors&&!te;return`
                              <tr style="${W.deferred?"opacity:0.65;":""}">
                                <td>
                                  <div class="dep-matrix-floor-head">
                                    <strong>${n(r(C.id))}</strong>
                                    <span class="pacom-row-sub">${C.areaSqm?`${C.areaSqm} m²`:"待补面积"}</span>
                                  </div>
                                  ${ot.currentVersionTag?`<div class="pacom-row-sub dep-nowrap">${n(ot.currentVersionTag)}</div>`:ce?`<div class="pacom-row-sub dep-nowrap">历史 ${n(ce.versionTag)}</div>`:""}
                                </td>
                                <td>
                                  <button type="button" class="dep-matrix-btn" data-matrix-nav="project_config" data-matrix-floor="${n(C.id)}">
                                    <span class="pacom-dot ${W.planAlert?"pacom-dot--warning":W.hasPlan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                    <span>${W.planAlert?"换图待核对":W.hasPlan?`已传图 ｜ ${P.length} 区`:"待传底图"}</span>
                                  </button>
                                </td>
                                <td>
                                  ${W.deviceLoadState!=="loaded"?`<span class="pacom-row-sub" style="color:var(--pacom-status-critical);">${W.deviceLoadState==="forbidden"?"无权查看":"读取失败"}</span>`:`<button type="button" class="dep-matrix-btn" data-matrix-nav="device_marking" data-matrix-floor="${n(C.id)}">
                                        <span class="pacom-dot ${z.length>0&&W.placedCount===z.length&&!W.planAlert?"pacom-dot--online":z.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${z.length>0?`${W.placedCount}/${z.length}`:o?"登记设备":"暂无设备"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  ${W.deviceLoadState!=="loaded"?'<span class="pacom-row-sub">—</span>':`<button type="button" class="dep-matrix-btn" ${z.length?"":"disabled"} data-matrix-nav="${qe}" data-matrix-floor="${n(C.id)}" ${ve?'data-matrix-offline="1"':""}>
                                        <span class="pacom-dot ${z.length>0&&W.onlineCount===z.length?"pacom-dot--online":z.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${z.length>0?`${W.onlineCount}/${z.length}`:"—"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  ${W.deviceLoadState!=="loaded"?'<span class="pacom-row-sub">—</span>':`<button type="button" class="dep-matrix-btn" ${z.length?"":"disabled"} data-matrix-nav="device_list" data-matrix-floor="${n(C.id)}">
                                        <span class="pacom-dot ${z.length>0&&W.boundVerifiedCount===z.length?"pacom-dot--online":z.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${z.length>0?`${W.boundVerifiedCount}/${z.length}`:"—"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  <span class="pacom-badge ${Fe}" title="${n(W.blockers.join("；"))}">${et}</span>
                                </td>
                                <td>
                                  <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                    ${K?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-toggle-defer-floor="${n(C.id)}" data-defer-next="${W.deferred?"0":"1"}" ${o?"":'disabled title="当前角色为只读权限"'}>${W.deferred?"恢复纳入":"暂缓本期"}</button>`:""}
                                    ${!W.deferred&&z.length>0?`
                                        <button type="button" class="pacom-btn pacom-btn--sm" data-floor-ftt="${n(C.id)}" ${!o||!e.canDiagnose||W.blockers.some(F=>!F.includes("FTT"))?`disabled title="${n(W.blockers.filter(F=>!F.includes("FTT")).join("、")||"当前无法执行自检")}"`:""}>自检</button>
                                        ${te?.status==="delivered"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${n(te.batch.id)}">查看交付</button>`:te?.status==="frozen"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${n(te.batch.id)}">${en(e,te.batch).canSignOff&&a.signOffDelivery?"去签收":"查看快照"}</button>`:`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-freeze-floor="${n(C.id)}" ${o?"":'disabled title="当前角色为只读权限"'}>${W.readyForFormalFreeze?"冻结":"留档"}</button>`}`:""}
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
              ${i.length===0?'<tr><td colspan="6"><div class="pacom-empty-state" style="padding:28px 16px;"><strong>当前范围暂无交付冻结或阶段留档记录</strong><span>完成设备核验与全层自检后，可从配置进度冻结当前楼层。</span></div></td></tr>':i.map(C=>{const z=r(C.floorId),P=en(e,C),W=e.deliverySnapshotMetaMap[C.id];return`
                          <tr style="${P.superseded?"opacity:0.72;":""}">
                            <td>
                              <div style="font-weight:450;">${n(C.versionTag)}</div>

                            </td>
                            <td>${n(z)}</td>
                            <td><strong>${C.verifiedCount}</strong> / ${C.deviceCount} 台</td>
                            <td>
                              <div>${n(C.frozenBy)}${P.isRejected&&W?.rejectedBy?` → ${n(W.rejectedBy)}退回`:""}</div>
                              <div class="pacom-row-sub">${n(C.note??"—")}</div>
                            </td>
                            <td><span class="pacom-badge ${P.badgeCls}">${P.badgeLabel}</span><div class="pacom-row-sub">${P.actionLabel} · ${n(P.validityLabel)}</div>${C.status==="frozen"&&(P.missingEvidence||P.superseded)?"<strong>历史冻结 · 当前不可签收</strong>":""}</td>
                            <td>
                              <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                ${P.canSignOff&&a.signOffDelivery?`<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" data-open-snapshot="${n(C.id)}">去签收</button>`:`<button type="button" class="pacom-btn pacom-btn--sm" data-open-snapshot="${n(C.id)}">${C.status==="delivered"?"查看交付":"查看快照"}</button>`}
                              </div>
                            </td>
                          </tr>`}).join("")}
            </tbody>
          </table>
        </div>
      </div>
    </section>`}
  `}function Yi(e,t){if(!(t instanceof HTMLElement)||!e.contains(t))return;const a=[...t.attributes].find(s=>s.name==="name"||s.name.startsWith("data-"))??[...t.attributes].find(s=>["id","aria-label","type"].includes(s.name));if(!a)return;const o=`${t.localName}[${CSS.escape(a.name)}="${CSS.escape(a.value)}"]`;return{selector:o,index:[...e.querySelectorAll(o)].indexOf(t)}}function Ts(e,t){const a=t&&e.querySelectorAll(t.selector)[t.index];return!a||a.matches(":disabled")||!a.getClientRects().length?!1:(a.focus({preventScroll:!0}),a===document.activeElement)}function Zc(e){const t=new Map,a=()=>[...e.querySelectorAll("dialog[data-modal-scrim], dialog[data-lightbox-scrim]")],o=s=>s?.getAttribute("aria-label")??"";return function(){const r=a().filter(g=>g.open),i=r.at(-1),p=document.activeElement,h=Yi(i??e,p),v=p?.closest('[role="tab"]')?.closest('[role="tablist"]')?.getAttribute("aria-label"),c=p?.closest("[popover]")?.id,b=c?e.querySelector(`[popovertarget="${CSS.escape(c)}"]`):p?.closest('[role="menu"]')?.closest(".dep-l2-more-wrap")?.querySelector("[data-toggle-l2-more]"),S=Yi(e,b??null);return function(){if(!e.isConnected)return;const k=a(),I=k.at(-1),f=i&&!k.some(y=>o(y)===o(i)),u=f?t.get(o(i)):void 0;for(const y of r)k.some(E=>o(E)===o(y))||t.delete(o(y));I&&!r.some(y=>o(y)===o(I))&&t.set(o(I),S??h);for(const y of k)r.some(E=>o(E)===o(y))&&y.setAttribute("data-redrawn",""),y.showModal();if(I){if(f&&Ts(I,u)||o(I)===o(i)&&Ts(I,h))return;(I.querySelector('[autofocus], input:not(:disabled):not([type="hidden"]):not([type="file"]):not([type="checkbox"]):not([type="radio"]), select:not(:disabled), textarea:not(:disabled)')??I.querySelector("button:not(:disabled)"))?.focus({preventScroll:!0})}else f?Ts(e,u)||(e.querySelector("[data-open-new-proj]:not(:disabled)")??e.querySelector("[data-project-config-heading]")??e.querySelector('.pacom-unified-item[aria-current="true"]'))?.focus({preventScroll:!0}):v&&e.querySelector(`[role="tablist"][aria-label="${CSS.escape(v)}"]`)?.querySelector('[role="tab"][aria-selected="true"]')?.focus({preventScroll:!0})}}}function Gc(e,t){const a=[...t.querySelectorAll("dialog:modal")].at(-1);if(!a||e.key!=="Tab")return;const o=[...a.querySelectorAll("button, input, select, textarea, a[href], summary, [tabindex]")].filter(i=>i.tabIndex>=0&&!i.matches(":disabled")&&i.getClientRects().length&&getComputedStyle(i).visibility==="visible"),s=o[0],r=o.at(-1);(!a.contains(document.activeElement)||document.activeElement===(e.shiftKey?s:r))&&(e.preventDefault(),(e.shiftKey?r:s)?.focus())}function Zn(e,t){return e==="roof"?{kind:e,level:Xt.roofLevel,name:"RF"}:e==="below"?{kind:e,level:-t,name:`B${t}`}:{kind:e,level:t,name:`${t}F`}}function Xi(e){if(e==="RF")return Zn("roof",Xt.roofLevel);const t=/^(\d+)F$/.exec(e),a=/^B(\d+)$/.exec(e),o=t??a;if(!o)return null;const s=Number(o[1]),r=t?"above":"below";return!Number.isSafeInteger(s)||s<1||s>Xt[r]?null:Zn(r,s)}function ps(e){if(e.floorMode!=="whole"&&e.floorMode!=="selected")return{ok:!1,field:"floorMode",error:"请选择整栋或指定楼层。"};const t=[];if(e.floorMode==="whole"){const a=e.above.trim(),o=e.below.trim();if(!/^\d+$/.test(a)||Number(a)>Xt.above)return{ok:!1,field:"above",error:`地上层数请填写 0–${Xt.above} 的整数；仅管理地下楼层时填 0。`};if(o&&(!/^\d+$/.test(o)||Number(o)>Xt.below))return{ok:!1,field:"below",error:`地下层数请填写 0–${Xt.below} 的整数，未填写表示无地下楼层。`};for(let s=1;s<=Number(a);s+=1)t.push(Zn("above",s));for(let s=1;s<=Number(o);s+=1)t.push(Zn("below",s));if(e.hasRoof&&t.push(Zn("roof",Xt.roofLevel)),!t.length)return{ok:!1,field:"above",error:"请至少设置一个地上、地下或屋顶楼层。"}}else{const a=e.selectedFloors.normalize("NFKC").trim().toUpperCase();if(!a)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"};if(a.length>4096)return{ok:!1,field:"selectedFloors",error:"楼层输入过长，请缩短后重试。"};const s=a.replace(/\s*[-~～—–至]\s*/g,"-").split(/[\s,，、;；]+/).filter(Boolean);if(s.length>Xt.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${Xt.total} 个楼层。`};const r=new Set;for(const i of s){const p=i.split("-"),h=Xi(p[0]??""),v=p.length===2?Xi(p[1]??""):null;if(!h||p.length>2||p.length===2&&(!v||h.kind!==v.kind||h.kind==="roof"))return{ok:!1,field:"selectedFloors",error:`“${i}”不是有效楼层。支持 1F–${Xt.above}F、B1–B${Xt.below}、RF；范围请使用同类楼层，如 7F-9F。`};const c=[];if(v){const b=Math.min(Math.abs(h.level),Math.abs(v.level)),S=Math.max(Math.abs(h.level),Math.abs(v.level));for(let g=b;g<=S;g+=1)c.push(Zn(h.kind,g))}else c.push(h);for(const b of c){if(r.has(b.name))return{ok:!1,field:"selectedFloors",error:`楼层 ${b.name} 重复，请删除重复项或重叠范围。`};r.add(b.name),t.push(b)}if(t.length>Xt.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${Xt.total} 个楼层。`}}if(!t.length)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"}}return t.sort((a,o)=>a.level-o.level),{ok:!0,floors:t,aboveFloors:Math.max(0,...t.filter(a=>a.kind==="above").map(a=>a.level)),belowFloors:Math.max(0,...t.filter(a=>a.kind==="below").map(a=>-a.level)),hasRoof:t.some(a=>a.kind==="roof")}}function Za(e){return e?`<div class="dep-modal-error" role="alert">${n(e)}</div>`:""}function Ji(e,t){const a=e==="proj"?"项目":"楼宇";return`<section class="dep-object-danger" aria-label="危险操作">
    <div><strong class="dep-field-label">危险操作</strong><p id="dep-delete-reason-${e}" class="pacom-row-sub" data-delete-reason role="status" tabindex="-1"></p></div>
    <div><button type="button" class="pacom-btn" data-retry-object-inventory hidden>重新核查</button>
    <button type="button" class="pacom-btn pacom-btn--danger" data-delete-${e}="${n(t)}" aria-describedby="dep-delete-reason-${e}" disabled>删除${a}</button></div>
  </section>`}function or(e){if(!e.floorMode)return'<span class="pacom-row-sub">选择管理范围后，预览将创建的楼层。</span>';const t=ps(e);return t.ok?`<span class="dep-field-label">将创建 ${t.floors.length} 个楼层</span>
    <div class="pacom-row-sub" style="overflow-wrap:anywhere; max-height:112px; overflow-y:auto;">${n(t.floors.map(a=>a.name).join("、"))}</div>`:`<span class="pacom-row-sub">${n(t.error)}</span>`}const Qi=new WeakSet;function Kc(e){if(!e.matches("[data-create-bld]")||Qi.has(e))return;Qi.add(e);const t=s=>e.querySelector(`[name="${s}"]`)?.value??"",a=()=>{const s=e.querySelector('[name="bFloorMode"]:checked')?.value,r=s==="whole"||s==="selected"?s:"",i=e.dataset.floorPlanReadonly==="true",p={floorMode:r,above:t("bAbove"),below:t("bBelow"),hasRoof:e.querySelector('[name="bRoof"]')?.checked??!1,selectedFloors:t("bSelectedFloors")};e.querySelectorAll("[data-project-floor-panel]").forEach(b=>{const S=b.dataset.projectFloorPanel===r;b.hidden=!S,b.querySelectorAll("input").forEach(g=>{g.disabled=i||!S,g.required=S&&(g.name==="bAbove"||g.name==="bSelectedFloors"),g.removeAttribute("aria-invalid")})});const h=ps(p);if(!h.ok&&r){const b={floorMode:"bFloorMode",above:"bAbove",below:"bBelow",selectedFloors:"bSelectedFloors"}[h.field];e.querySelector(`[name="${b}"]`)?.setAttribute("aria-invalid","true")}const v=e.querySelector("[data-project-floor-preview]"),c=or(p);v&&v.innerHTML!==c&&(v.innerHTML=c)},o=s=>{s.target instanceof HTMLInputElement&&s.target.matches("[data-project-floor-input]")&&a()};e.addEventListener("input",o),e.addEventListener("change",o),a()}function Yc(e){const{tree:t,canEdit:a,caps:o}=e,s=[];let r="";const i=t.projects.find(v=>v.id===e.activeProjectId)??t.projects[0]??null,p=t.buildings.find(v=>v.id===e.activeBuildingId)??(i?t.buildings.find(v=>v.projectId===i.id):null)??null;if(e.showNewProjectModal&&e.registration&&s.push(Wi(e.registration,e.organizationName??e.session.orgName??"")),e.showEditProjectModal&&e.registration&&i&&s.push(Wi(e.registration,e.organizationName??e.session.orgName??"",{project:i,profileOnly:!e.session.scope.canEditDeployment&&e.session.scope.projectProfileWriteIds?.includes(i.id),deleteSection:e.session.scope.canEditDeployment?Ji("proj",i.id):"",error:e.modalError})),e.showNewBuildingModal&&i){const v=e.bldFormDraft,c={floorMode:v?.floorMode??"",above:v?.above??"",below:v?.below??"",hasRoof:v?.hasRoof??!1,selectedFloors:v?.selectedFloors??""},b=a&&o.createBuilding,S=b?"":"disabled",g=b&&c.floorMode==="whole"?"":"disabled",k=b&&c.floorMode==="selected"?"":"disabled";s.push(`
      <dialog class="dep-modal-scrim reg-dialog" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="创建楼宇">
        <form class="dep-modal-card dep-object-form reg-form dep-building-form" data-create-bld="${n(i.id)}" data-floor-plan-readonly="${!b}">
          <div class="dep-modal-head">
            <div><h3 class="dep-modal-title">创建楼宇</h3><p class="reg-org">所属项目　${n(i.name)}</p></div>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ae("x",16)}</button>
          </div>
          <div class="dep-modal-body"><div class="reg-fields">
            <div class="dep-modal-error" data-object-error role="alert">${n(e.modalError)}</div>
            <div>
              <label class="dep-field"><span class="dep-field-label">楼宇名称</span><input class="pacom-input" name="bName" value="${n(v?.name??"")}" required ${S} /></label>
            </div>
            <fieldset style="border:0; margin:0; padding:0; min-width:0;">
              <legend class="dep-field-label" style="padding:0; margin-bottom:10px;">管理范围</legend>
              <div style="display:flex; align-items:center; gap:24px; flex-wrap:wrap; font-size:14px;">
                <label style="display:inline-flex; align-items:center; gap:8px; cursor:pointer;"><input type="radio" name="bFloorMode" value="whole" data-project-floor-input="1" ${c.floorMode==="whole"?"checked":""} required ${S} />整栋</label>
                <label style="display:inline-flex; align-items:center; gap:8px; cursor:pointer;"><input type="radio" name="bFloorMode" value="selected" data-project-floor-input="1" ${c.floorMode==="selected"?"checked":""} required ${S} />指定楼层</label>
              </div>
            </fieldset>
            <div data-project-floor-panel="whole" ${c.floorMode==="whole"?"":"hidden"}>
              <div class="dep-param-grid">
                <label class="dep-field"><span class="dep-field-label">地上层数</span><input class="pacom-input" name="bAbove" type="number" min="0" max="${Xt.above}" step="1" placeholder="填写实际层数" value="${n(c.above)}" data-project-floor-input="1" aria-describedby="new-building-floor-preview" ${c.floorMode==="whole"?"required":""} ${g} /></label>
                <label class="dep-field"><span class="dep-field-label">地下层数</span><input class="pacom-input" name="bBelow" type="number" min="0" max="${Xt.below}" step="1" placeholder="留空表示无地下楼层" value="${n(c.below)}" data-project-floor-input="1" aria-describedby="new-building-floor-preview" ${g} /></label>
              </div>
              <label style="display:inline-flex; align-items:center; gap:8px; margin-top:12px; font-size:14px; cursor:pointer;"><input type="checkbox" name="bRoof" data-project-floor-input="1" ${c.hasRoof?"checked":""} ${g} />包含屋顶层（RF）</label>
            </div>
            <div data-project-floor-panel="selected" ${c.floorMode==="selected"?"":"hidden"}>
              <label class="dep-field"><span class="dep-field-label">管理楼层</span><input class="pacom-input" name="bSelectedFloors" value="${n(c.selectedFloors)}" placeholder="如：7F、9F 或 B1、7F-9F、RF" maxlength="4096" data-project-floor-input="1" aria-describedby="new-building-floor-format new-building-floor-preview" ${c.floorMode==="selected"?"required":""} ${k} /></label>
              <span id="new-building-floor-format" class="pacom-row-sub">多个楼层用顿号或逗号分隔，连续楼层可写为 7F-9F。只管理半层时，建档后在楼层图上圈定边界。</span>
            </div>
            <div id="new-building-floor-preview" data-project-floor-preview="1" role="status" aria-live="polite" aria-atomic="true" style="display:grid; gap:4px;">${or(c)}</div>
<label class="dep-field"><span class="dep-field-label">总建筑面积（m²）</span><input class="pacom-input" name="bArea" type="number" min="0.1" step="0.1" placeholder="填写实际建筑面积" value="${n(v?.area??"")}" ${S} /></label>
            <label class="dep-field"><span class="dep-field-label">地上标准层面积（m²）</span><input class="pacom-input" name="bStdFloorArea" type="number" min="0.1" step="0.1" placeholder="仅预填本次创建的地上楼层" value="${n(v?.stdFloorArea??"")}" ${S} /></label>
            ${Zs("building","newBldImg",v?.imageUrl,void 0,b,!!v?.imageUrl)}
          </div></div>
          <div class="dep-modal-foot">
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn reg-primary" data-project-floor-submit="1" disabled>创建楼宇</button>
            </div>
          </div>
        </form>
      </dialog>`)}const h=e.editingBuildingId?t.buildings.find(v=>v.id===e.editingBuildingId)??null:null;if(h){const v=e.bldFormDraft,c=e.sortedBuildingFloors(h.id),b=h.managedFloorMode==="selected",S=e.hasFullSpatialInventory&&h.managedFloorMode==="whole"?gs(h,c):[];s.push(`
      <dialog class="dep-modal-scrim reg-dialog" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="编辑楼宇">
        <form class="dep-modal-card dep-object-form reg-form dep-building-form" data-save-building="${n(h.id)}">
          <div class="dep-modal-head">
            <div><h3 class="dep-modal-title">编辑楼宇</h3><p class="reg-org">所属项目　${n(t.projects.find(g=>g.id===h.projectId)?.name??"")}</p></div>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ae("x",16)}</button>
          </div>
          <div class="dep-modal-body"><div class="reg-fields">
            <div class="dep-modal-error" data-object-error role="alert">${n(e.modalError)}</div>
            <div>
              <label class="dep-field"><span class="dep-field-label">楼宇名称</span><input class="pacom-input" name="bName" value="${n(v?.name??h.name)}" required ${a?"":"disabled"} /></label>
            </div>
            <div><span class="reg-label">管理范围</span><span class="pacom-row-sub">${b?"指定楼层":h.managedFloorMode==="whole"?"整栋":"管理范围待确认"} · ${b?n(c.map(g=>g.name).join("、")||"尚无已建楼层"):`地上 ${h.aboveFloors} 层 · 地下 ${h.belowFloors} 层${h.hasRoof?" · 含 RF":""}`}</span></div>
            <div class="dep-param-grid">
              ${b?"":`
                <label class="dep-field"><span class="dep-field-label">规划地上层数</span><input class="pacom-input" name="bAbove" type="number" min="0" max="${Xt.above}" value="${n(v?.above??h.aboveFloors)}" ${a?"":"disabled"} /></label>
                <label class="dep-field"><span class="dep-field-label">规划地下层数</span><input class="pacom-input" name="bBelow" type="number" min="0" max="${Xt.below}" value="${n(v?.below??h.belowFloors)}" ${a?"":"disabled"} /></label>
              `}
            </div>
            <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap;">
              ${b?'<span class="pacom-row-sub">指定楼层由本栋楼层清单维护。</span>':`<label style="display:inline-flex; align-items:center; gap:8px; font-size:14px; cursor:pointer;"><input type="checkbox" name="bRoof" ${v?.hasRoof??h.hasRoof?"checked":""} ${a?"":"disabled"} />含屋面层 (RF)</label>`}
              ${S.length>0?`<span class="pacom-row-sub">已建 ${c.length} 个楼层，待补齐 ${S.length} 层。</span>`:`<span class="pacom-row-sub">${e.hasFullSpatialInventory?"已建":"可见"} ${c.length} 个楼层</span>`}
            </div>
            <p class="reg-error" data-plan-impact role="status" hidden></p>
            <label class="dep-field"><span class="dep-field-label">总建筑面积（m²）</span><input class="pacom-input" name="bArea" type="number" min="0" step="any" value="${n(v?.area??h.areaSqm??"")}" ${a?"":"disabled"} /></label>
            ${Zs("building","bldImgUpload",v?.imageUrl??h.imageUrl,void 0,a&&o.spatial,!!v?.imageUrl&&v.imageUrl!==h.imageUrl)}
            ${Ji("building",h.id)}
          </div></div>
          <div class="dep-modal-foot">
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn reg-primary" disabled>保存更改</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(e.showNewFloorModal&&p){const v=e.floorFormDraft;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新增楼层">
        <form class="dep-modal-card dep-modal-card--sm" data-create-floor="${n(p.id)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新增楼层（${n(p.name)}）</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ae("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Za(e.modalError)}
            <div class="dep-param-grid">
              <label class="dep-field"><span class="dep-field-label">楼层名称</span><input class="pacom-input" name="fName" placeholder="如：23F / B1 / RF" value="${n(v?.name??"")}" required /></label>
              <label class="dep-field"><span class="dep-field-label">建筑面积 (m²)</span><input class="pacom-input" name="fArea" type="number" step="0.1" placeholder="选填" value="${n(v?.area??"")}" /></label>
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
      </dialog>`)}if(e.showBatchModal&&p){const v=e.sortedBuildingFloors(p.id),{counts:c,duplicates:b,missing:S,ready:g}=Al(e.pendingBatchUploads,v),k=c.size,I=b.size>0,f=Array.from(c.keys()).filter(u=>!!v.find(y=>y.id===u)?.plan).length;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="批量导入平面底图">
        <div class="dep-modal-card dep-modal-card--wide">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">批量导入楼层图</h3><span class="pacom-row-sub">${n(e.tree.projects.find(u=>u.id===p.projectId)?.name??"")} / ${n(p.name)}</span>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ae("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Za(e.modalError)}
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
                       <span class="pacom-banner-title">检测到 ${b.size} 个目标楼层被多张文件重复匹配</span>
                       <span class="pacom-banner-sub">每个楼层仅允许导入 1 张底图，请移除重复项或指定其他楼层后再导入。</span>
                     </div>
                   </div>`:f>0?`<div class="pacom-banner" style="padding:10px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">其中 ${f} 个目标楼层已有底图，导入后将升级底图版本</span>
                         <span class="pacom-banner-sub">已关联设备的楼层将保留硬件绑定并标记「换图待核对」。</span>
                       </div>
                     </div>`:""}
            ${e.pendingBatchUploads.length>0?`<div style="display:flex; flex-direction:column; gap:8px;">
                    <div class="pacom-row-sub" role="status">已匹配 ${k} 层 · 待选 ${S} 张 · 重复 ${b.size} 层</div>
                    <div style="display:grid; grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:8px;">
                      ${e.pendingBatchUploads.map(u=>{const y=!!(u.matchedFloorId&&b.has(u.matchedFloorId)),E=u.matchedFloorId?!!v.find(B=>B.id===u.matchedFloorId)?.plan:!1;return`
                          <div class="pacom-receipt-item" style="padding:8px 10px; gap:8px; ${y?"box-shadow:inset 0 0 0 1px var(--pacom-status-critical);":""}">
                            <div style="min-width:0; flex:1;">
                              <div style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:14px;" title="${n(u.file.name)}">${n(u.file.name)}</div>
                              ${y?'<span class="pacom-row-sub" style="color:var(--pacom-status-critical);">目标层重复，请改选或移除</span>':E?'<span class="pacom-row-sub">将覆盖已有底图</span>':u.matchedFloorId?"新底图":"待选目标楼层"}
                            </div>
                            <select class="pacom-select" name="overrideFloor_${n(u.id)}" style="width:104px; flex:none;" ${e.batchBusy?"disabled":""} data-batch-override-floor="${n(u.id)}" aria-label="指定目标楼层">
                              <option value="">未分配</option>
                              ${v.map(B=>`<option value="${n(B.id)}" ${u.matchedFloorId===B.id?"selected":""}>${n(B.name)}</option>`).join("")}
                            </select>
                            <button type="button" class="pacom-btn pacom-btn--ghost" data-remove-batch-file="${n(u.id)}" ${e.batchBusy?"disabled":""}>移除</button>
                            ${u.error?`<span role="alert">${n(u.error)}</span>`:""}
                          </div>`}).join("")}
                    </div>
                  </div>`:""}
          </div>
          <div class="dep-modal-foot">
            <span aria-live="polite">${e.batchBusy?"正在导入…":e.batchCompleted.map(n).join("、")}</span><button type="button" class="pacom-btn pacom-btn--ghost" data-cancel-batch-upload="1" ${e.batchBusy||e.pendingBatchUploads.length===0?"disabled":""}>清空已选</button>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="button" class="pacom-btn pacom-btn--primary" data-confirm-batch-upload="1" ${!g||e.batchBusy||!a||!o.spatial?"disabled":""}>确认导入（${k} 层）</button>
            </div>
          </div>
        </div>
      </dialog>`)}if(e.copyZoneSourceFloorId&&p){const v=t.floors.find(b=>b.id===e.copyZoneSourceFloorId),c=e.sortedBuildingFloors(p.id).filter(b=>b.id!==e.copyZoneSourceFloorId);v&&c.length>0&&s.push(`
        <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="复用功能区至其他楼层">
          <div class="dep-modal-card">
            <div class="dep-modal-head">
              <h3 class="dep-modal-title">复用 ${n(v.name)} 功能区至其他楼层</h3>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ae("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${Za(e.modalError)}
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                <span class="pacom-row-sub">复用名称和类型，目标层需单独绘制轮廓。已选 ${e.copyTargetFloorIds.size} 层。</span>
                <div style="display:flex; gap:6px;">
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="empty">空白地上层</button>
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="above">全部地上层</button>
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="clear">清空</button>
                </div>
              </div>
              <div style="display:flex; flex-wrap:wrap; gap:8px;">
                ${c.map(b=>{const S=e.copyTargetFloorIds.has(b.id),g=t.zones.filter(k=>k.floorId===b.id).length;return`
                      <label class="pacom-btn pacom-btn--sm" style="cursor:pointer; ${S?"box-shadow:0 0 0 1.5px var(--pacom-accent-solid);":""}">
                        <input type="checkbox" name="copyFloor_${n(b.id)}" data-copy-target-floor="${n(b.id)}" ${S?"checked":""} style="margin:0;" />
                        <span>${n(b.name)}${g>0?` (${g}区)`:""}</span>
                      </label>`}).join("")}
              </div>
            </div>
            <div class="dep-modal-foot">
              <span></span>
              <div style="display:flex; gap:8px;">
                <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
                <button type="button" class="pacom-btn pacom-btn--primary" data-confirm-copy-zones="${n(v.id)}" ${e.copyTargetFloorIds.size===0||!a||!o.spatial?"disabled":""}>确认复制（${e.copyTargetFloorIds.size} 层）</button>
              </div>
            </div>
          </div>
        </dialog>`)}if(e.showNewDevModal){const v=t.zones.filter(c=>c.floorId===e.activeFloorId);s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新增设备">
        <form class="dep-modal-card" data-create-dev="1">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新增设备</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ae("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Za(e.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">设备名称</span>
              <input class="pacom-input" name="devName" placeholder="如：703 会议室三控面板" required />
            </label>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">设备类型</span>
                <select class="pacom-select" name="devPreset">${Xs.map(c=>`<option value="${c.key}">${c.label}</option>`).join("")}</select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">所属功能区</span>
                <select class="pacom-select" name="devZone">
                  <option value="">暂不分配</option>
                  ${v.map(c=>`<option value="${n(c.id)}">${n(c.name)}</option>`).join("")}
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
      </dialog>`)}if(e.groupModal){const v=e.groupModal.mode==="edit"&&e.groupModal.groupId?e.groups.find(y=>y.id===e.groupModal.groupId)??null:null,c=e.groupModal.track,b=Qs[c],S=b.includes(e.groupModal.draftType)?e.groupModal.draftType:b[0],g=new Set(e.groupModal.draftMemberIds),k=c==="mesh_auto"?e.floorDevices.filter(y=>y.category==="gateway"):[],I=new Set(k.map(y=>y.id));c==="mesh_auto"&&I.forEach(y=>g.add(y));const f=c==="mesh_auto"?e.floorDevices.filter(y=>nn(y)&&y.category!=="gateway"):e.floorDevices,u=c==="mesh_auto"&&S.includes("灯")&&!f.some(y=>y.category==="lighting"&&g.has(y.id));s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${v?"编辑设备分组":"新建设备分组"}">
        <form class="dep-modal-card" data-save-group="${n(v?.id??"")}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${v?"编辑设备分组":"新建设备分组"}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ae("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Za(e.modalError)}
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
                  ${b.map(y=>`<option value="${y}" ${S===y?"selected":""}>${y}</option>`).join("")}
                </select>
              </label>
            </div>
            ${c==="mesh_auto"?`<div class="pacom-receipt-item" style="padding:8px 12px;">
                     <span style="font-size:13px;">
                       <strong>基础设施网关</strong>
                       <span class="pacom-row-sub"> ｜ ${k.length>0?n(k.map(y=>y.name).join("、")):"本层暂未登记边缘网关"}</span>
                     </span>
                     <span class="pacom-badge pacom-badge--accent">自动同步</span>
                     ${k.map(y=>`<input type="hidden" name="gMemberIds" value="${n(y.id)}" />`).join("")}
                   </div>`:""}
            ${u?`<div class="pacom-banner" style="padding:9px 12px;">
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
                ${c==="mesh_auto"&&f.some(y=>y.category==="lighting"||y.category==="sensor")?'<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-group-select-ls="1">一键勾选本层照明与传感</button>':""}
              </div>
              <div class="dep-check-list">
                ${f.length===0?'<div class="pacom-row-sub" style="padding:12px; text-align:center;">本层暂无可选末端设备，请先在「设备标记」或「设备列表」中新增设备。</div>':f.map(y=>{const E=g.has(y.id);return`
                            <label class="dep-check-item">
                              <span style="display:inline-flex; align-items:center; gap:8px; min-width:0;">
                                <input type="checkbox" name="gMemberIds" data-group-draft-member="1" value="${n(y.id)}" ${E?"checked":""} />
                                <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${n(y.name)}</span>
                              </span>
                              <span class="pacom-badge pacom-badge--neutral">${$o[y.category]}</span>
                            </label>`}).join("")}
              </div>
            </div>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!a||!o.deviceGroups?"disabled":""}>${v?"保存分组":"创建分组"}</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(e.connModal){const v=e.connModal.mode==="edit"&&e.connModal.connectionId?e.connections.find(u=>u.id===e.connModal.connectionId)??null:null,c=e.connFormDraft,b=v?.projectId??c?.projectId??"",S=t.buildings.filter(u=>u.projectId===b),g=c?.buildingId??v?.buildingId??"",k=g?e.sortedBuildingFloors(g):[],I=c?.floorId??v?.floorId??"",f=c?.protocol??v?.protocol??"bacnet_ip";s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${v?"编辑接入通道":"新增接入通道"}">
        <form class="dep-modal-card" data-save-conn="${n(v?.id??"")}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${v?"编辑接入通道":"新增子系统接入通道"}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ae("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Za(e.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">所属项目</span>
              ${v||e.viewScope.level!=="all-projects"?`<strong>${n(t.projects.find(u=>u.id===b)?.name??"")}</strong>`:`<select class="pacom-select" name="cProject" data-conn-project required><option value="">选择项目</option>${t.projects.map(u=>`<option value="${n(u.id)}" ${u.id===b?"selected":""}>${n(u.name)}</option>`).join("")}</select>`}
            </label>
            <label class="dep-field">
              <span class="dep-field-label">通道名称</span>
              <input class="pacom-input" name="cName" placeholder="如：E栋 8F 中央空调网关" value="${n(c?.name??v?.name??"")}" required />
            </label>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">服务楼宇</span>
                <select class="pacom-select" name="cBuilding" data-conn-bld-select="1">
                  <option value="">全项目通用</option>
                  ${S.map(u=>`<option value="${n(u.id)}" ${g===u.id?"selected":""}>${n(u.name)}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">服务楼层</span>
                <select class="pacom-select" name="cFloor" ${g?"":"disabled"}>
                  <option value="">${g?"整栋 / 不限楼层":"全项目不限楼层"}</option>
                  ${k.map(u=>`<option value="${n(u.id)}" ${I===u.id?"selected":""}>${n(u.name)}</option>`).join("")}
                </select>
              </label>
            </div>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">协议类型</span>
                <select class="pacom-select" name="cProto">
                  ${[["bacnet_ip","空调 / BACnet IP"],["modbus_tcp","电表 / Modbus TCP"],["modbus_rtu","RS485 / Modbus RTU"],["dali","照明 / DALI-2"],["mqtt","空气质量 / MQTT"],["knx","楼宇总线 / KNX"]].map(([u,y])=>`<option value="${u}" ${f===u?"selected":""}>${y}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">网关端点</span>
                <input class="pacom-input" name="cEndpoint" placeholder="如：10.7.8.20:47808" value="${n(c?.endpoint??v?.endpoint??"")}" required />
              </label>
            </div>
            <span class="pacom-row-sub">提交时将自动检测同项目局域网端点冲突并按已绑定同协议设备统计采集点位。</span>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!a||!o.manageConnections?"disabled":""}>${v?"保存通道":"校验并接入"}</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(e.showFreezeModal){const c=t.floors.find(y=>y.id===e.freezeTargetFloorId&&e.session.scope.allowedFloorIds.includes(y.id))?.id??"",b=t.floors.find(y=>y.id===c),S=c?Gn(e,c):null,g=c&&!S?.deferred?si(e,c):null,k=!S||S.deviceCount===0,I=!!S?.deferred,f=!!g,u=!!S?.readyForFormalFreeze&&!f;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="交付冻结与阶段留档">
        <form class="dep-modal-card" data-confirm-freeze="${n(c)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${u?"正式交付冻结":"交付冻结与阶段留档"}</span>
              ${kn("正式冻结与阶段留档区别","仅当底图、点位标记、绑定复核、在线入网、边缘同步及最新全层自检（FTT）全部通过时，才允许生成「正式冻结」基线；参数或配置变更后必须重新同步并重测；存在待补项时仅支持保存「阶段留档（草稿）」。")}
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ae("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Za(e.modalError)}
            <div class="dep-field"><span class="dep-field-label">目标楼层</span><strong>${n(Oa(t,c,!0))}</strong></div>
            ${I?`<div class="pacom-banner" style="padding:12px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">${n(b?.name??"")} 当前标为「本期不纳入」</span>
                       <span class="pacom-banner-sub">暂缓楼层不参与本期交付冻结；如需纳入验收，请先在门控矩阵点击「恢复纳入」。</span>
                     </div>
                   </div>`:k?`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">本层尚无已登记设备（0 / 0）</span>
                         <span class="pacom-banner-sub">禁止为空楼层生成阶段留档或正式冻结快照，请先在「设备标记」添加并配置设备。</span>
                       </div>
                     </div>`:f&&g?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                         <div class="pacom-banner-text">
                           <span class="pacom-banner-title">${g.status==="delivered"?`当前基线已完成签收交付（${n(g.batch.versionTag)}）`:`当前基线已正式冻结待签收（${n(g.batch.versionTag)}）`}</span>
                           <span class="pacom-banner-sub">${g.status==="delivered"?"当前配置与图纸点位无新增变更，无需重复冻结；可直接点击下方「查看交付」追溯签收凭证。":"当前配置与图纸点位无新增变更，无需重复冻结；可直接点击下方「去签收」完成接收方签收。"}</span>
                         </div>
                       </div>`:u?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">${n(b?.name??"")} 已满足全部正式交付冻结门槛</span>
                             <span class="pacom-banner-sub">${S.deviceCount} 台设备均已完成底图标记、硬件绑定与物理复核、在线入网、最新边缘同步及全层自检。</span>
                           </div>
                         </div>`:`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">尚未满足正式冻结门槛（不可正式冻结）</span>
                             <span class="pacom-banner-sub">阻止项：${n(S.blockers.join(" ｜ "))}。可先保存为「阶段留档」记录当前施工进度。</span>
                           </div>
                         </div>`}
            ${k||I||f?"":`<label class="dep-field">
                     <span class="dep-field-label">基线 / 留档备注</span>
                     <input class="pacom-input" name="freezeNote" placeholder="如：首期调试验收基线冻结" value="${n(e.freezeNoteDraft??(u?"全层自检通过，正式交付冻结":"阶段性施工留档（待补齐剩余门控项后正式冻结）"))}" />
                   </label>`}
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              ${f&&g?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-snapshot="${n(g.batch.id)}">${g.status==="delivered"?"查看交付":en(e,g.batch).canSignOff?"去签收":"查看快照"}</button>`:`
                    ${!k&&!I&&!u&&!e.session.scope.allowedZoneIds?.length&&o.stageSnapshot?`<button type="button" class="pacom-btn pacom-btn--primary" data-submit-stage-snapshot="${n(c)}" ${!a||e.writingSnapshot?"disabled":""}>保存阶段留档</button>`:""}
                    <button type="submit" class="pacom-btn ${u?"pacom-btn--primary":""}" ${!a||e.writingSnapshot||!u?'disabled title="需满足全部交付门控与最新自检后才可正式冻结"':""}>正式交付冻结</button>`}
            </div>
          </div>
        </form>
      </dialog>`)}if(e.snapshotDetailModal&&!e.snapshotDetailModal.meta){const{batch:v,error:c}=e.snapshotDetailModal;r=`<aside class="dep-evidence-dock" aria-label="交付证据"><div class="dep-evidence-card">
      <div class="dep-modal-head"><h3 class="dep-modal-title">${n(v.versionTag)}</h3><button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${Ae("x",16)}</button></div>
      <div class="dep-modal-body" role="status">${n(c||"正在读取交付证据…")}</div>
      <div class="dep-modal-foot">${c?'<button type="button" class="pacom-btn" data-retry-snapshot>重新读取</button>':""}</div>
    </div></aside>`}if(e.snapshotDetailModal?.meta){const{batch:v,meta:c}=e.snapshotDetailModal,b=en(e,v,c),S=c.snapshotSource==="legacy_missing";r=`
      <aside class="dep-evidence-dock" aria-label="交付基线快照与签收"><div class="dep-evidence-card">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${n(v.versionTag)}</span>
              <span class="pacom-badge ${b.badgeCls}">${b.badgeLabel}</span>
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ae("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Za(e.modalError)}
            <p class="pacom-row-sub">${n(b.actionLabel)} · ${n(b.validityLabel)}</p><p class="pacom-row-sub">签收账号 ${n(c.signedOffAccountName??"尚无授权账号回执")}</p>
            <div class="dep-snapshot-grid">
              <div class="dep-snapshot-kv"><span>所属楼层</span><strong>${n(c.floorName)}</strong></div>
              <div class="dep-snapshot-kv"><span>底图版本</span><strong>${c.planVersion>0?`v${c.planVersion}`:"无底图"}</strong></div>
              <div class="dep-snapshot-kv"><span>边缘基线</span><strong>${c.edgeSyncVersion?`v${c.edgeSyncVersion}`:"未记录"}</strong></div>
              <div class="dep-snapshot-kv"><span>核验设备</span><strong>${v.verifiedCount} / ${v.deviceCount} 台</strong></div>
            </div>
            <div class="pacom-row-sub">
              冻结人：${n(v.frozenBy)} ｜ 时间：${n(v.frozenAt.replace("T"," ").slice(0,19))}${c.fttPassedAt?` ｜ 自检凭证：${n(c.fttPassedAt.replace("T"," ").slice(0,19))}`:""}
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
                          ${c.devices.length===0?'<tr><td colspan="5" style="text-align:center; padding:16px;" class="pacom-row-sub">无设备快照明细</td></tr>':c.devices.map(g=>{const k=ba(g.connectivity,g.bound),I=g.placed&&g.planX!==void 0&&g.planY!==void 0?`${Math.round(g.planX*100)}% / ${Math.round(g.planY*100)}%`:g.placed?"已标记":"未标记";return`
                                      <tr>
                                        <td>
                                          <strong>${n(g.name)}</strong>
                                          <div class="pacom-row-sub">${n(g.zoneLabel)}</div>
                                        </td>
                                        <td style="white-space:nowrap;"><span class="pacom-row-sub">${I}</span></td>
                                        <td>
                                          <div style="font-size:13px;">${g.bound?`${n((g.protocol??"").toUpperCase())} ${n(g.address??"")}`:"未绑定"}</div>
                                          <div class="pacom-row-sub">${n(g.gatewayName??"—")}${g.portOrChannel?` ｜ ${n(g.portOrChannel)}`:""}</div>
                                        </td>
                                        <td><span class="pacom-row-sub">${n(g.paramsSummary??"未记录参数")}</span><div>${g.diagnostic?`${g.diagnostic.mode==="demo"?"演示回读":"现场回读"} · ${n(g.diagnostic.recordedAt)} · ${n(g.diagnostic.requestId)}`:"无逐设备回执记录"}</div></td>
                                        <td style="white-space:nowrap;">
                                          <span class="pacom-badge ${g.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${g.physicalInstalled?"已复核":"待复核"}</span>
                                          <span class="pacom-badge ${k.cls}" style="margin-left:4px;">${k.label}</span>
                                        </td>
                                      </tr>`}).join("")}
                        </tbody>
                      </table>
                    </div>
                  </div>`}
            ${v.status==="delivered"?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">已完成正式签收交付（签收人：${n(c.signedOffBy??"未记录")}）</span>
                       <span class="pacom-banner-sub">${c.signedOffAt?`签收时间：${n(c.signedOffAt.replace("T"," ").slice(0,19))} ｜ `:""}${n(c.signOffNote??"验收通过，正式移交运维")}</span>
                     </div>
                   </div>`:b.superseded?`<div class="pacom-banner" style="padding:12px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">该冻结基线已过期，禁止签收旧版本</span>
                         <span class="pacom-banner-sub">现场设备配置、图纸、功能区、回路灯点或设备坐标已发生后续变更；请完成最新版本的核验与正式冻结后再执行签收。本历史快照仍可供查阅与导出。</span>
                       </div>
                     </div>`:b.missingEvidence?S?`<div class="pacom-row-sub">当前记录核验进度 ${v.verifiedCount}/${v.deviceCount} 且缺少冻结时刻完整逐设备证据，禁止直接签收或退回；请补齐现场核验与全层自检后重新冻结新版。</div>`:`<div class="pacom-banner" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">缺少原始逐设备证据或核验不完整，禁止直接签收</span>
                             <span class="pacom-banner-sub">当前记录核验进度 ${v.verifiedCount}/${v.deviceCount}，仅支持只读查阅与导出；请完成现场复核与全层自检后重新冻结新版。</span>
                           </div>
                         </div>`:b.canSignOff&&o.signOffDelivery?`<div style="display:flex; flex-direction:column; gap:10px;">
                           <form data-sign-off-delivery="${n(v.id)}" style="display:flex; flex-direction:column; gap:10px; padding:12px 14px; border-radius:12px; background:var(--pacom-surface-primary); box-shadow:inset 0 0 0 var(--hw) var(--pacom-border-subtle);">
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
                           ${e.snapshotRejectOpen&&o.rejectDelivery?`<form data-confirm-reject-delivery="${n(v.id)}" style="display:flex; flex-direction:column; gap:10px; padding:12px 14px; border-radius:12px; background:var(--pacom-status-critical-soft); box-shadow:inset 0 0 0 var(--hw) rgba(217, 45, 32, 0.25);">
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
                         </div>`:b.isRejected?`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                             <div class="pacom-banner-text">
                               <span class="pacom-banner-title">已退回整改${c.rejectedBy?`（退回人：${n(c.rejectedBy)}）`:""}</span>
                               <span class="pacom-banner-sub">${c.rejectedAt?`时间：${n(c.rejectedAt.replace("T"," ").slice(0,19))} ｜ `:""}原因：${n(c.rejectReason??v.note??"需现场整改后重新冻结")}</span>
                             </div>
                           </div>`:`<span class="pacom-row-sub">${v.status==="frozen"?n(b.validityLabel+"。签收和退回需要完整楼层的接收权限。"):"阶段留档仅用于施工过程记录，需满足全部门控并正式冻结后才可签收交付。"}</span>`}
          </div>
          <div class="dep-modal-foot">
            <button type="button" class="pacom-btn" data-export-snapshot="${n(v.id)}">导出单批快照 CSV</button>
            <button type="button" class="pacom-btn" data-close-modals="1">关闭</button>
          </div>
        </div>
      </aside>`}if(e.planSwapReviewFloorId){const v=t.floors.find(k=>k.id===e.planSwapReviewFloorId),c=e.planChangeAlerts[e.planSwapReviewFloorId],S=(e.planSwapReviewFloorId===e.activeFloorId?e.floorDevices:e.buildingDevicesByFloor.get(e.planSwapReviewFloorId)??[]).filter(k=>!!k.planPoint),g=e.lightMarkers.filter(k=>k.floorId===e.planSwapReviewFloorId);if(v&&c){const k=In(v),I=a&&e.session.scope.allowedFloorIds.includes(v.id)&&!e.session.scope.allowedZoneIds?.length,f=k?"先回到该层配置，复核管理边界后再确认点位。":I?"":"确认全层点位需要该楼层的完整部署权限。",u=[...S.map(y=>({name:y.name,point:y.planPoint})),...g.map(y=>({name:y.label,point:y}))];s.push(`
        <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="换图影响核对清单">
          <div class="dep-modal-card">
            <div class="dep-modal-head">
              <h3 class="dep-modal-title">换图影响核对（${n(v.name)} ｜ v${c.previousVersion} → v${c.currentVersion}）</h3>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ae("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              <div class="pacom-banner" style="padding:10px 12px;">
                <div class="pacom-banner-text">
                  <span class="pacom-banner-title">已保留全部硬件绑定与物理安装复核，需核对图纸落点是否偏移</span>
                  <span class="pacom-banner-sub">如有位移可直接在画布上拖拽设备点位微调；确认无误后仍须重新执行全层自检（FTT）方可冻结新版本。</span>
                </div>
              </div>
              <div class="pacom-row-sub">受影响已标记设备 ${S.length} 台 ｜ 关联回路灯点 ${g.length} 个</div>
              <div class="dep-check-list" style="max-height:200px;">
                ${u.length?u.map(({name:y,point:E})=>`<div class="dep-check-item">
                  <span>${n(y)}</span>
                  <span class="pacom-row-sub">${Math.round(E.x*100)}%, ${Math.round(E.y*100)}%</span>
                </div>`).join(""):'<div class="pacom-row-sub">本层尚无已标记的设备或灯点。</div>'}
              </div>
              ${f?`<p class="pacom-row-sub">${n(f)}</p>`:""}
            </div>
            <div class="dep-modal-foot">
              <button type="button" class="pacom-btn" data-close-modals="1">返回画布拖拽微调</button>
              <button type="button" class="pacom-btn pacom-btn--primary" data-clear-plan-alert="${n(v.id)}" ${f?"disabled":""}>确认点位核对无误</button>
            </div>
          </div>
        </dialog>`)}}if(e.confirmDialog){const v=e.confirmDialog;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${n(v.title)}">
        <div class="dep-modal-card dep-modal-card--sm">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${n(v.title)}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ae("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            <p style="margin:0; font-size:14px; line-height:22px; color:var(--pacom-text-body);">${n(v.body)}</p>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="button" class="pacom-btn ${v.danger?"pacom-btn--danger":"pacom-btn--primary"}" data-confirm-dialog-ok="1">${n(v.confirmLabel)}</button>
            </div>
          </div>
        </div>
      </dialog>`)}return e.lightboxPlan&&s.push(`
      <dialog class="dep-lightbox-scrim" data-lightbox-scrim="1" role="dialog" aria-modal="true" aria-label="${n(e.lightboxPlan.title)}">
        <div class="dep-lightbox-card">
          <div class="dep-lightbox-head">
            <strong role="heading" aria-level="2" style="font-size:16px;">${n(e.lightboxPlan.title)}</strong>
            <button type="button" class="pacom-drawer-close" data-close-lightbox="1" aria-label="关闭预览">${Ae("x",16)}</button>
          </div>
          <div class="dep-lightbox-body">
            <img src="${n(e.lightboxPlan.imageUrl)}" alt="${n(e.lightboxPlan.title)}" />
          </div>
        </div>
      </dialog>`),{dialogs:s.join(""),evidenceDock:r}}const el={pdf:["application/pdf"],jpg:["image/jpeg"],jpeg:["image/jpeg"],png:["image/png"],webp:["image/webp"],txt:["text/plain"],csv:["text/csv","text/plain","application/vnd.ms-excel"],xls:["application/vnd.ms-excel"],xlsx:["application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"],doc:["application/msword"],docx:["application/vnd.openxmlformats-officedocument.wordprocessingml.document"],dwg:["image/vnd.dwg","application/acad","application/x-acad","application/dwg","image/x-dwg"]},tl=4*1024*1024;function sr(e,t){const a=e.split(".").at(-1)?.toLowerCase()??"",o=Object.hasOwn(el,a)?el[a]:void 0;if(!o||t&&t!=="application/octet-stream"&&!o.includes(t.toLowerCase()))throw new Error("文件名或文件类型不受支持，请选择图片、工程图纸或文档。");return o[0]}async function ir(e,t){const a=e.getFloorDocContent?(await e.getFloorDocContent(t.id))?.fileUrl:e.mode==="demo"?t.fileUrl:"";if(!a||a.length>Math.ceil(tl/3)*4+170)throw new Error("附件内容不可用或超过 4 MB。");const o=a.indexOf(","),s=/^data:([\w.+/-]*);base64$/i.exec(a.slice(0,o));if(!s||o<0)throw new Error("附件内容格式无效。");const r=sr(t.name,s[1]??""),i=atob(a.slice(o+1));if(!i.length||i.length>tl)throw new Error("请选择非空且不超过 4 MB 的附件。");return{type:r,url:`data:${r};base64,${a.slice(o+1)}`,blob:new Blob([Uint8Array.from(i,p=>p.charCodeAt(0))],{type:r})}}function lr(e,t){const a=URL.createObjectURL(t),o=document.createElement("a");o.href=a,o.download=e,document.body.append(o);try{o.click()}finally{o.remove(),setTimeout(()=>URL.revokeObjectURL(a),1e3)}}function ts(e,t,a,o,s,r){return!o||!a.canEditDeployment||!Ka(t,a,e)?"删除需要整个楼层的管理权限。":r?.state!=="loaded"||!s||s.some(i=>i.floorId!==e)?"整层设备清单尚未核实，请重新读取。":wl(s)}function al(e,t,a,o,s,r,i){const p=a.buildings.filter(u=>e==="project"?u.projectId===t:u.id===t),h=new Set(p.map(u=>u.id)),v=e==="project"?t:p[0]?.projectId,c=a.floors.filter(u=>h.has(u.buildingId)),b=s&&o.canEditDeployment&&v!==void 0&&a.projects.some(u=>u.id===v)&&o.allowedProjectIds.includes(v)&&p.every(u=>o.allowedBuildingIds.includes(u.id))&&c.every(u=>o.allowedFloorIds.includes(u.id))&&!o.allowedZoneIds?.length,S=new Map;for(const u of c){const y=r.get(u.id);b&&y&&i[u.id]?.state==="loaded"&&y.every(E=>E.floorId===u.id)&&S.set(u.id,y)}const g=new Map;let k=!1;function I(){if(!b)return{state:"blocked",reason:"删除需要整个对象的管理权限。"};if(!k&&g.size)return{state:"retry",reason:[...g.values()].some(E=>E==="forbidden")?"部分楼层的设备清单无权读取，暂时无法核实删除条件。":"楼层设备清单读取失败，暂时无法核实删除条件。"};if(S.size!==c.length)return{state:"checking",reason:"正在核对该对象的楼层设备清单…"};const u=wl([...S.values()].flat());return{state:u?"blocked":"ready",reason:u}}async function f(u,y){if(k||!b)return;const E=c.filter(B=>!S.has(B.id));k=!0;try{for(let B=0;B<E.length&&y();B+=4)await Promise.all(E.slice(B,B+4).map(async Y=>{try{const X=await u(Y.id);if(X.some(ae=>ae.floorId!==Y.id))throw new Error("设备清单与楼层不符");S.set(Y.id,X),g.delete(Y.id)}catch(X){g.set(Y.id,ga(X).status)}}))}finally{k=!1}}return{kind:e,id:t,status:I,readMissing:f}}const Xc="button[data-info-trigger],button[data-info-note],button[data-info-hint]",Jc=600,Qc=300,ed=200;let td=0;function ii(e){const t=new AbortController;let a,o,s,r,i;function p(){clearTimeout(s),o=void 0}function h(){clearTimeout(r),a&&delete a.panel.dataset.exiting}function v(){if(h(),!a)return;const{trigger:B,panel:Y,placeholder:X}=a;a=void 0,B.hasAttribute("data-info-hint")||B.setAttribute("aria-expanded","false");const ae=(B.getAttribute("aria-describedby")??"").split(/\s+/).filter(ee=>ee&&ee!==Y.id);ae.length?B.setAttribute("aria-describedby",ae.join(" ")):B.removeAttribute("aria-describedby"),X||B.removeAttribute("aria-controls"),Y.popover==="manual"&&(Y.hidePopover(),Y.removeAttribute("popover")),Y.hidden=!0,X?.isConnected?X.replaceWith(Y):Y.remove()}function c(){p(),v()}function b(){if(!a)return;const{trigger:B,panel:Y}=a;if(!B.isConnected||!B.getClientRects().length)return c();const X=B.getBoundingClientRect(),ae=12,ee=Y.offsetWidth,H=Y.offsetHeight,oe=(xe,Pe)=>Math.max(ae,Math.min(xe,Pe-ae));let ue=oe(X.left+(X.width-ee)/2,window.innerWidth-ee),Ie=X.top-H-4,fe="top";Ie<ae&&(fe="bottom",Ie=X.bottom+4),B.hasAttribute("data-info-hint")&&window.innerWidth>=961&&X.right+8+ee<=window.innerWidth-ae&&(fe="right",ue=X.right+8,Ie=X.top+(X.height-H)/2),Y.dataset.side=fe,Y.style.left=Math.round(ue)+"px",Y.style.top=Math.round(oe(Ie,window.innerHeight-H))+"px"}function S(B,Y){if(!B.isConnected||!B.getClientRects().length)return;if(a?.trigger!==B){c();const ae=B.dataset.infoTrigger?document.getElementById(B.dataset.infoTrigger):null;if(B.dataset.infoTrigger&&!ae)return;const ee=ae??document.createElement("div"),H=ae?document.createComment("info"):void 0;if(H&&ee.replaceWith(H),!ae)if(ee.id="pacom-info-"+ ++td,ee.className="pacom-info-popover",ee.textContent=B.dataset.infoHint??B.dataset.infoNote??"",B.hasAttribute("data-info-hint"))ee.dataset.menuHint="";else{const Ie=document.createElement("span");Ie.className="pacom-info-title",Ie.textContent=B.getAttribute("aria-label"),ee.prepend(Ie),B.setAttribute("aria-controls",ee.id)}const oe=B.closest('dialog:modal,[aria-modal="true"]');(oe??document.body).appendChild(ee),ee.tabIndex=-1,ee.hidden=!1,oe&&typeof ee.showPopover=="function"&&(ee.popover="manual",ee.showPopover());const ue=[B.getAttribute("aria-describedby"),ee.id].filter(Boolean).join(" ");B.setAttribute("aria-describedby",ue),a={trigger:B,panel:ee,placeholder:H,display:Y}}const{panel:X}=a;h(),a.display=Y,X.dataset.display=Y,X.setAttribute("role",Y==="pinned"?"dialog":"tooltip"),Y==="pinned"?(X.setAttribute("aria-modal","false"),X.setAttribute("aria-label",B.getAttribute("aria-label")??B.textContent?.trim()??"")):(X.removeAttribute("aria-modal"),X.removeAttribute("aria-label")),B.hasAttribute("data-info-hint")||B.setAttribute("aria-expanded",String(Y==="pinned")),b()}function g(B){const Y=B instanceof Element?B.closest(Xc):null;return Y&&e.contains(Y)&&!Y.matches(":disabled")?Y:null}function k(B){return B instanceof Node&&a&&(a.trigger.contains(B)||a.panel.contains(B))}function I(B){return B.hasAttribute("data-info-preview")||B.hasAttribute("data-info-note")||B.hasAttribute("data-info-hint")}function f(){h(),r=window.setTimeout(()=>{if(a?.display==="preview"){if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return v();a.panel.dataset.exiting="",r=window.setTimeout(v,ed)}},Qc)}function u(B){if(B.pointerType!=="mouse")return;const Y=i;if(Y&&(B.clientX<Y.left||B.clientX>=Y.right||B.clientY<Y.top||B.clientY>=Y.bottom)&&(i=void 0),k(B.target))return h();const X=g(B.target);X?.hasAttribute("data-info-hint")&&i||!X||B.relatedTarget instanceof Node&&X.contains(B.relatedTarget)||!I(X)||a?.display==="pinned"||(p(),o=X,s=window.setTimeout(()=>{o=void 0,a?.display!=="pinned"&&S(X,"preview")},X.hasAttribute("data-info-hint")?0:Jc))}function y(B){if(B.pointerType!=="mouse")return;const Y=B.relatedTarget instanceof Node?B.relatedTarget:null;o&&!o.contains(Y)&&p(),a?.display==="preview"&&k(B.target)&&!k(Y)&&!a.trigger.matches(":focus-visible")&&f()}const E={signal:t.signal};return document.addEventListener("pointerover",u,E),document.addEventListener("pointerout",y,E),document.addEventListener("click",B=>{const Y=g(B.target);Y?.hasAttribute("data-info-hint")&&(i=Y.matches(":hover")?Y.getBoundingClientRect():void 0,c())},{...E,capture:!0}),document.addEventListener("focusin",B=>{const Y=g(B.target);Y&&I(Y)&&Y.matches(":focus-visible")&&a?.display!=="pinned"&&(p(),S(Y,"preview"))},E),document.addEventListener("focusout",B=>{k(B.target)&&!k(B.relatedTarget)&&c()},E),document.addEventListener("pointerdown",B=>{a&&!k(B.target)?c():p()},{...E,capture:!0}),document.addEventListener("click",B=>{const Y=g(B.target);!Y||Y.hasAttribute("data-info-hint")||(B.preventDefault(),a?.trigger===Y&&a.display==="pinned"?c():S(Y,"pinned"))},E),document.addEventListener("keydown",B=>{if(i=void 0,B.key==="Tab"&&a?.panel.contains(document.activeElement)){a.trigger.focus({preventScroll:!0}),c();return}if(B.key!=="Escape"||(p(),!a))return;B.preventDefault(),B.stopImmediatePropagation(),(a.panel.contains(document.activeElement)?a.trigger:null)?.focus({preventScroll:!0}),c()},{...E,capture:!0}),window.addEventListener("resize",b,E),window.addEventListener("scroll",b,{...E,capture:!0}),{close:c,destroy(){t.abort(),c()}}}const rr={lighting:{title:"人感与光感自治参数",help:"保存后需重新同步边缘配置并执行全层自检。",fields:[["offDelayMin","自动关灯延时 (分)",1,180],["restoreMin","恢复自动延时 (分)",1,180],["luxOn","开灯光感门限 (lx)",10,2e3],["luxOff","关灯光感门限 (lx)",10,2e3]]},hvac:{title:"暖通温控与保护参数",help:"设定温度安全边界与无人节能回退。",fields:[["coolMinC","制冷下限 (°C)",16,30,.5],["heatMaxC","制热上限 (°C)",16,32,.5],["unoccupiedDelayMin","无人节能延时 (分)",1,240],["minCycleMin","防频繁启停 (分)",1,30]]},gateway:{title:"网关离线自治与心跳策略",help:"配置断网期间的本地联动与边缘缓存。",fields:[["heartbeatSec","心跳周期 (秒)",5,300],["offlineHoldMin","断网自治保持 (分)",5,1440],["cacheFlushSec","边缘缓存刷新间隔 (秒)",10,600]]},meter:{title:"智能电表计量采集参数",help:"配置轮询周期、互感器变比与需量统计窗口。",fields:[["pollSec","采集轮询周期 (秒)",5,300],["ctRatio","CT 变比倍率",1,1e3],["demandWindowMin","需量滑窗周期 (分)",5,60]]}},ad=new Set(Object.values(rr).flatMap(e=>e.fields.map(([t])=>t)));function nd(e){if(e===null)return!0;if(!e||typeof e!="object"||Array.isArray(e))return!1;const t=Object.entries(e);return t.length>0&&t.every(([a,o])=>ad.has(a)&&Number.isFinite(o))}function cr(e){return rr[e==="hvac"||e==="gateway"||e==="meter"?e:"lighting"]}function od(e,t){if(t.category==="sensor")return'<div class="dep-drawer-section"><p role="status">该类设备暂无可编辑自治参数。</p></div>';const a=e.deviceParams.get(t.id);if(!a||a.state==="error")return`<div class="dep-drawer-section"><p role="status">${n(a?.message??"尚未读取设备参数。")}</p>
      <button type="button" class="pacom-btn" data-retry-device-params>重新读取参数</button></div>`;const{title:o,help:s,fields:r}=cr(t.category),i=e.canEdit&&e.caps.deviceParams?"":"disabled";return`<form data-save-dev-params="${n(t.id)}" class="dep-drawer-section">
    <div><div class="dep-drawer-section-title">${o}</div><div class="pacom-row-sub">${a.values?s:"本设备尚未配置自治参数。"}</div></div>
    <div class="dep-param-grid">${r.map(([p,h,v,c,b],S)=>{const g=a.values?.[p];return`<label class="dep-field"${r.length===3&&S===2?' style="grid-column:span 2;"':""}><span class="dep-field-label">${h}</span>
        <input class="pacom-input" name="${p}" type="number" min="${v}" max="${c}" step="${b??1}" value="${Number.isFinite(g)?g:""}" ${i}></label>`}).join("")}</div>
    <button class="pacom-btn pacom-btn--primary" type="submit" disabled>保存设备参数</button>
  </form>`}function nl(e,t,a){if(t.category==="sensor")return null;const o={...a};let s=!1;for(const[r]of cr(t.category).fields){const i=e.elements.namedItem(r);if(!(!i||i.value===i.defaultValue)){if(!i.value.trim()||!i.validity.valid||!Number.isFinite(i.valueAsNumber))return null;i.valueAsNumber!==a?.[r]&&(o[r]=i.valueAsNumber,s=!0)}}return s?o:null}function ei(e){return e.map(t=>`${t.x*1e3},${t.y*1e3}`).join(" ")}function li(e,t,a={}){const o=e.managementBoundary,s=[],r=[];o?.mode==="partial"&&s.push(`<polygon class="plan-management-line${In(e)?" needs-review":""}" points="${ei(o.vertices)}"><title>${n(o.areaName)}</title></polygon>`);for(const i of t){if(i.floorId!==e.id||!i.outline||i.id===a.omitId)continue;const p=a.selectedId===i.id,h=Kn(i,e),v=a.action==="filter-zone"&&p?"all":i.id,c=a.action?` data-${a.action}="${n(v)}"`:"",b=a.detail?.(i),S=n(i.name+(h?" · 待复核":"")+(b?` · ${b}`:""));if(s.push(`<polygon class="plan-zone-shape${p?" is-selected":""}${h?" needs-review":""}" data-zone-shape="${n(i.id)}" points="${ei(i.outline.vertices)}"${c}><title>${S}</title></polygon>`),a.labels===!1)continue;const g=Lr(i.outline.vertices);if(!g)continue;const k=`left:${g.x*100}%;top:${g.y*100}%`;r.push(c?`<button type="button" class="plan-zone-label" style="${k}"${c} aria-pressed="${p}">${S}</button>`:`<span class="plan-zone-label" style="${k}">${S}</span>`)}return`<svg class="plan-area-layer" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">${s.join("")}</svg>${r.join("")}`}function wo(e,t,a){return e?t?"":`disabled title="${n(a)}"`:'disabled title="当前角色为只读权限"'}function dr(e,t,a){const o=n(e);return`<button type="button" class="pacom-square-icon-btn" popovertarget="${o}" data-object-actions="${o}" aria-label="${n(t)}的更多操作">${Ae("more-horizontal",16)}</button>
    <div popover="auto" id="${o}" class="dep-action-popover" role="group" aria-label="${n(t)}的操作">${a}</div>`}function pr(e,t=!1){if(!e.drawerOpen||e.activeNav!=="device_marking"&&e.activeNav!=="device_list")return"";const a=e.floorDevices.find(k=>k.id===e.selectedId)??null;if(!a)return"";const{canEdit:o,caps:s}=e,r=e.meshRoles[a.id]??{proxy:!1,relay:!1,meshUuid:Yl(e.activeFloorId)},i=e.lightMarkers.filter(k=>k.deviceId===a.id),p=ba(a.connectivity,!!a.hardwareBinding),h=wo(o,s.lightMarkers,"待后端回路灯点接口对接"),v=wo(o,s.meshRoles,"待后端蓝牙 Mesh 接口对接"),c=wo(o,s.manageDevice,"待后端设备管理接口对接"),b=e.tree.zones.filter(k=>k.floorId===e.activeFloorId),S=e.floorDevices.filter(k=>k.category==="gateway"),g=e.bindingDraft&&e.bindingDraft.deviceId===a.id?e.bindingDraft:{deviceId:a.id,gatewayId:a.hardwareBinding?.gatewayId??(a.category==="gateway"?a.id:S[0]?.id??""),protocol:a.hardwareBinding?.protocol??Js[0],networkAddress:a.hardwareBinding?.networkAddress??"",portOrChannel:a.hardwareBinding?.portOrChannel??"",modbusUnitId:String(a.hardwareBinding?.modbusUnitId??""),physicalInstalled:a.physicalInstalled};return`
    <aside class="dep-docked-drawer ${t?"dep-docked-drawer--sticky":""}" aria-label="设备配置抽屉">
      <div class="pacom-drawer-head">
        <div style="min-width:0; flex:1;">
          <div class="dep-drawer-title-row">
            <h3 class="pacom-drawer-title">${n(a.name)}</h3>
            <span class="pacom-badge ${p.cls}">${p.label}</span>
          </div>
          <div class="pacom-row-sub" style="margin-top:3px;">
            ${n(e.getZoneLabel(a.logicalZoneId))} ｜ ${n($o[a.category])} ｜ v${a.version}
          </div>
        </div>
        <div style="display:inline-flex; align-items:center; gap:4px; flex-shrink:0;">
          <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-toggle-edit-dev-meta="1" ${c}>${e.editingDeviceMeta?"收起":"编辑"}</button>
          <button type="button" class="pacom-drawer-close" data-close-sel="1" aria-label="收起抽屉">${Ae("x",16)}</button>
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
                ${b.map(k=>`<option value="${n(k.id)}" ${a.logicalZoneId===k.id?"selected":""}>${n(k.name)}</option>`).join("")}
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
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-add-light-marker="${n(a.id)}" ${h}>+ 添加灯点</button>
                </div>
                ${i.length===0?'<span class="pacom-row-sub">可切至画布「回路灯点」直接点图落点，或点右上角添加</span>':i.map(k=>`
                          <div class="pacom-receipt-item" style="padding:8px 10px;">
                            <span style="font-size:14px;"><strong>${n(k.channel)}</strong> ｜ ${n(k.label)}</span>
                            <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-del-light-marker="${n(k.id)}" ${h}>删除</button>
                          </div>`).join("")}
              </div>`:""}

          ${nn(a)?`
              <div class="dep-drawer-section">
                <div class="dep-drawer-section-head">
                  <span class="dep-drawer-section-title">
                    <span>蓝牙 Mesh 节点角色</span>
                    ${kn("蓝牙 Mesh 角色说明","Proxy 代理建议每层启用 2–3 个供现场移动端接入；Relay 中继建议控制在总节点 10% 以内，面板默认关闭以避免广播风暴。")}
                  </span>
                  <code style="font-size:12px; color:var(--pacom-text-secondary);">${n(r.meshUuid)}</code>
                </div>
                <div class="dep-drawer-switch-row">
                  <span>Proxy 代理</span>
                  <button type="button" class="pacom-switch" role="switch" aria-checked="${r.proxy}" aria-label="切换 Proxy 代理" data-toggle-mesh-role="proxy" data-mesh-dev="${n(a.id)}" ${v}><span class="pacom-switch-thumb"></span></button>
                </div>
                <div class="dep-drawer-switch-row">
                  <span>Relay 中继</span>
                  <button type="button" class="pacom-switch" role="switch" aria-checked="${r.relay}" aria-label="切换 Relay 中继" data-toggle-mesh-role="relay" data-mesh-dev="${n(a.id)}" ${v}><span class="pacom-switch-thumb"></span></button>
                </div>
              </div>`:""}

          <form data-role="binding-form" class="dep-drawer-section">
            <span class="dep-drawer-section-title">硬件绑定与物理安装复核</span>
            ${a.category!=="gateway"?`
                <label class="dep-field">
                  <span class="dep-field-label">所属上游网关</span>
                  <select class="pacom-select" name="gatewayId" data-binding-field="gatewayId" ${o?"":"disabled"}>
                    ${S.length===0?'<option value="">本层暂未登记网关（请先添加边缘网关）</option>':`<option value="">请选择上游网关</option>${S.map(k=>`<option value="${n(k.id)}" ${g.gatewayId===k.id?"selected":""}>${n(k.name)}${k.connectivity==="offline"?"（离线）":""}</option>`).join("")}`}
                  </select>
                </label>`:`<input type="hidden" name="gatewayId" value="${n(a.id)}" />`}
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">通信协议</span>
                <select class="pacom-select" name="protocol" data-binding-field="protocol" ${o?"":"disabled"}>
                  ${Js.map(k=>`<option value="${k}" ${g.protocol===k?"selected":""}>${k.toUpperCase()}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">网络地址 / 主题</span>
                <input class="pacom-input" name="networkAddress" data-binding-field="networkAddress" placeholder="地址或主题" value="${n(g.networkAddress)}" ${o?"":"disabled"} />
              </label>
            </div>
            <label class="dep-field">
              <span class="dep-field-label">端口 / 回路</span>
              <input class="pacom-input" name="portOrChannel" data-binding-field="portOrChannel" placeholder="端口或回路" value="${n(g.portOrChannel)}" ${o?"":"disabled"} />
            </label>
            <label class="dep-field" data-modbus-unit ${g.protocol.startsWith("modbus_")?"":"hidden"}><span class="dep-field-label">Modbus 单元地址</span><input class="pacom-input" type="number" min="0" max="255" step="1" name="modbusUnitId" data-binding-field="modbusUnitId" placeholder="未登记" value="${n(g.modbusUnitId)}" ${o?"":"disabled"}></label>
            <div class="dep-drawer-switch-row">
              <span>现场物理安装已复核</span>
              <button type="button" class="pacom-switch" role="switch" aria-checked="${g.physicalInstalled}" aria-label="切换现场物理安装复核状态" data-toggle-phys="1" ${o?"":"disabled"}><span class="pacom-switch-thumb"></span></button>
            </div>
            <button class="pacom-btn pacom-btn--primary" type="submit" ${o?"":'disabled title="当前角色为只读权限"'}>保存绑定与复核（v${e.bindingDraftVersion??a.version}）</button>
            ${e.bindingDraftVersion!==void 0?'<button class="pacom-btn" type="button" data-discard-binding>舍弃草稿并载入当前绑定</button>':""}
          </form>`:od(e,a)}
      </div>
    </aside>
  `}function sd(e){const{tree:t,canEdit:a,caps:o}=e;if(t.projects.length===0)return`
      <div class="dep-work-row--canvas">
        <main class="pacom-spatial-stage" style="flex:1; min-width:0; display:flex; align-items:center; justify-content:center; padding:24px;">
          <div style="max-width:480px; width:100%;">${sn(a,o.spatial,"map-pin")}</div>
        </main>
      </div>`;const s=e.activeBuildingId?e.sortedBuildingFloors(e.activeBuildingId):[],r=s.find(u=>u.id===e.activeFloorId)??s[0],i=e.floorDevices,p=t.zones.filter(u=>u.floorId===e.activeFloorId),h=e.drawerOpen?i.find(u=>u.id===e.selectedId)??null:null,v=e.canvasSearch.trim().toLowerCase(),c=i.filter(u=>!(e.deviceFilter==="unverified"&&u.physicalInstalled||e.deviceFilter==="unplaced"&&u.planPoint||v&&!`${u.name} ${e.getZoneLabel(u.logicalZoneId)}`.toLowerCase().includes(v))),b=i.filter(u=>!u.planPoint).length,S=e.planChangeAlerts[e.activeFloorId]??null,g=i.find(u=>u.category==="lighting")??null,k=e.canvasBrush==="light_marker"&&h?.category==="lighting"&&a&&o.lightMarkers,I=!!r?.plan,f=wo(a,o.spatial,"待后端空间建档接口对接");return`
    <div class="dep-work-row--canvas">
      <main class="pacom-spatial-stage" style="flex:1; min-width:0;">
        ${I?`
            <div class="pacom-hud-search-wrap dep-marking-search" data-open="${e.hudPoolOpen}">
              <button type="button" class="pacom-btn dep-open-compact-search" data-compact-search aria-label="搜索设备与打开设备池">${Ae("search",16)}</button>
              <div class="pacom-hud-bar" style="padding:0 6px 0 12px;">
                ${Ae("search",16)}
                <input class="pacom-hud-input" name="canvasSearch" data-dep-canvas-search placeholder="搜索本层设备或功能区…" value="${n(e.canvasSearch)}" aria-label="搜索本层设备" />
                <button type="button" class="pacom-hud-pill" style="${e.hudPoolOpen?"background:var(--pacom-selected-layer); color:var(--pacom-text-primary);":""}" data-toggle-hud-pool="1">设备池 ${i.length}${b>0?` ｜ 未标记 ${b}`:""}</button>
              </div>

              ${e.hudPoolOpen?`
                  <div class="pacom-hud-sheet">
                    <div class="pacom-hud-sheet-head">
                      <strong role="heading" aria-level="3" style="font-size:14px;">${n(r?.name??"当前楼层")} 设备池<span class="pacom-heading-count">（${c.length}）</span></strong>
                      <button type="button" class="pacom-drawer-close" data-close-hud-pool="1" aria-label="收起">${Ae("x",16)}</button>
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
                                <div class="pacom-row ${u.id===e.selectedId&&e.drawerOpen?"is-selected":""}" data-pick-dev="${n(u.id)}" style="padding:8px 10px;">
                                  <div style="min-width:0;">
                                    <div class="pacom-row-title" style="font-size:14px;">${n(u.name)}</div>
                                    <div class="pacom-row-sub">${n(e.getZoneLabel(u.logicalZoneId))} ｜ ${u.physicalInstalled?"已复核":"待复核"}</div>
                                  </div>
                                  <span class="pacom-badge ${u.planPoint?"pacom-badge--online":"pacom-badge--warning"}">${u.planPoint?"已标记":"未标记"}</span>
                                </div>`).join("")}
                    </div>
                  </div>`:""}
            </div>`:""}

        ${e.canvasNotice?`<div class="dep-canvas-toast" role="status">
                 <span class="pacom-dot pacom-dot--online"></span>
                 <span>${n(e.canvasNotice)}</span>
                 <button type="button" class="pacom-drawer-close" style="width:22px; height:22px;" data-dismiss-canvas-notice="1" aria-label="关闭提示">${Ae("x",12)}</button>
               </div>`:""}

        ${e.placingMode&&h?`<div class="dep-canvas-mode-pill" role="status">
                 <span>正在定位「${n(h.name)}」，请点击平面图落点</span>
                 <button type="button" class="dep-canvas-mode-cancel" data-toggle-place="1">取消</button>
               </div>`:k?`<div class="dep-canvas-mode-pill" role="status">
                   <span>回路灯点模式：点击平面图为「${n(h.name)}」布置灯点</span>
                   <button type="button" class="dep-canvas-mode-cancel" data-brush="device">退出</button>
                 </div>`:e.canvasBrush==="light_marker"?`<div class="dep-canvas-mode-pill" role="status">
                     <span>回路灯点模式：请先选择一台照明回路设备</span>
                     ${g?`<button type="button" class="dep-canvas-mode-cancel" data-pick-dev="${n(g.id)}">选中 ${n(Vi(g))}</button>`:""}
                   </div>`:S?`<div class="dep-canvas-mode-pill" role="status">
                       <span>底图已更新至 v${S.currentVersion}，请核对本层 ${i.filter(u=>u.planPoint).length} 个点位</span>
                       <button type="button" class="dep-canvas-mode-cancel" data-open-plan-swap-review="${n(e.activeFloorId)}">核对受影响点位</button>
                     </div>`:e.canvasBrush==="zone"&&r?.plan&&!p.some(u=>u.outline)?`<div class="dep-canvas-empty-hint" role="status"><span>本层尚无已绘制的功能区。</span>
                         <button type="button" class="pacom-btn" data-jump-floor-config="${n(r.id)}">前往楼层配置</button></div>`:r?.plan&&i.length===0?`<div class="dep-canvas-empty-hint" role="status">
                         <span>本层底图已就绪，点击右上角「+ 新增设备」即可开始标记</span>
                       </div>`:""}

        <div class="pacom-canvas-stage" data-role="dep-stage" style="cursor:${e.placingMode||k?"crosshair":"grab"};">
          ${r?.plan?`
              <div class="pacom-canvas-viewport" data-role="dep-viewport" style="transform: translate(${e.panX}px, ${e.panY}px) scale(${e.zoom});">
                <div class="pacom-plan-wrap" data-role="deploy-plan">
                  <img class="pacom-plan-img" src="${n(r.plan.imageUrl)}" alt="${n(r.name)} 平面底图" />
                  ${li(r,p,{labels:e.canvasBrush==="zone"})}
                  ${i.filter(u=>u.planPoint).map(u=>{const y=a&&e.canvasBrush==="device"&&!e.placingMode,E=u.connectivity==="online"&&!u.physicalInstalled?"pacom-dot--warning":ba(u.connectivity,!!u.hardwareBinding).dot;return`
                        <button type="button" class="pacom-pin ${u.id===e.selectedId&&e.drawerOpen?"is-selected":""} ${u.connectivity==="offline"?"pacom-pin--offline":""} ${y?"is-draggable":""}"
                          style="left:${(u.planPoint.x*100).toFixed(2)}%; top:${(u.planPoint.y*100).toFixed(2)}%;"
                          data-pick-dev="${n(u.id)}" ${y?`data-drag-pin="${n(u.id)}"`:""}
                          title="${n(u.name)}${u.physicalInstalled?" ｜ 已复核":" ｜ 待复核"}${y?"（可直接拖拽调整坐标）":""}">
                          <span class="pacom-dot ${E}"></span>
                          <span>${n(Vi(u))}</span>
                        </button>`}).join("")}
                  ${e.canvasBrush==="light_marker"?e.lightMarkers.filter(u=>i.some(y=>y.id===u.deviceId)).map(u=>`
                            <span class="dep-light-dot" style="left:${(u.x*100).toFixed(1)}%; top:${(u.y*100).toFixed(1)}%;" title="${n(u.label)}（${n(u.channel)}）">
                              ${Ae("sparkles",12)}<span>${n(u.label.slice(0,6))}</span>
                            </span>`).join(""):""}
                </div>
              </div>`:`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                  <div class="dep-empty-card" data-single-floor-drop="${n(e.activeFloorId)}" style="max-width:440px; width:100%;">
                    <div class="dep-empty-icon">${Ae("upload",20)}</div>
                    <strong class="dep-empty-title">${n(r?.name??"当前楼层")} 暂未上传 2D 平面底图</strong>
                    <span class="pacom-row-sub">${a&&o.spatial?"可直接将平面底图拖拽至此，或点击下方按钮原地上传，上传后立即在此标记设备。":"当前角色为只读权限，请联系项目管理员先为本层上传平面底图。"}</span>
                    ${a&&o.spatial?`<div style="display:flex; gap:8px; flex-wrap:wrap; justify-content:center;">
                             <label class="pacom-btn pacom-btn--primary" style="cursor:pointer;">
                               <span>上传 ${n(r?.name??"本层")} 平面底图</span>
                               <input type="file" name="markingNoPlanUpload_${n(e.activeFloorId)}" accept="image/*" data-upload-floor="${n(e.activeFloorId)}" style="display:none;" ${f} />
                             </label>
                             <button type="button" class="pacom-btn" data-jump-floor-config="${n(e.activeFloorId)}">前往项目配置</button>
                           </div>`:""}
                  </div>
                </div>`}
        </div>

        ${ar(s,e.activeFloorId,"scrubber-floor")}

        ${I?`
            <div class="pacom-canvas-dock" role="toolbar" aria-label="标记图层与缩放">
              <div class="pacom-dock-modes" role="group" aria-label="标记工具">
                <button type="button" class="pacom-dock-btn" aria-pressed="${e.canvasBrush==="device"}" data-brush="device">设备标记</button>
                <button type="button" class="pacom-dock-btn" aria-pressed="${e.canvasBrush==="light_marker"}" data-brush="light_marker">回路灯点</button>
                <button type="button" class="pacom-dock-btn" aria-pressed="${e.canvasBrush==="zone"}" data-brush="zone">功能区</button>
              </div>
              <span class="pacom-dock-sep" aria-hidden="true"></span>
              <button type="button" class="pacom-dock-icon" data-dep-zoom="out" aria-label="缩小">${Ae("minus",16)}</button>
              <button type="button" class="pacom-dock-btn" style="padding:0 8px; font-variant-numeric:tabular-nums;" data-dep-zoom="reset" data-role="dep-zoom-label">${Math.round(e.zoom*100)}%</button>
              <button type="button" class="pacom-dock-icon" data-dep-zoom="in" aria-label="放大">${Ae("plus",16)}</button>
            </div>`:""}
      </main>
      ${pr(e,!1)}
    </div>
  `}function id(e){if(e.tree.projects.length===0)return sn(e.canEdit,e.caps.spatial,"list");const t=e.viewScope.level!=="floor",a=e.floorDevices,o=Cl(e),s=a.filter(I=>I.connectivity==="online").length,r=a.filter(I=>I.connectivity==="offline").length,i=a.filter(ai).length,p=!!(e.listSearch.trim()||e.listStatusFilter!=="all"||e.listCategoryFilter!=="all"),h=e.floorDeviceLoadState??{},v=t?Object.entries(h).filter(([,I])=>I.state!=="loaded"):e.activeFloorId&&h[e.activeFloorId]&&h[e.activeFloorId].state!=="loaded"?[[e.activeFloorId,h[e.activeFloorId]]]:[],c=v.length>0,b=I=>c?"":`（${I}）`,S=t?Object.values(h).filter(I=>I.state==="loaded").length:c?0:1,g=c&&v.every(([,I])=>I.state==="forbidden"),k=c?S===0?g?"当前范围无权查看设备列表（403）":"当前范围设备列表读取失败，暂无法统计数量":`筛选结果 ${o.length} 台 · 已读取 ${a.length} 台（已读 ${S} 层，另有 ${v.length} 个楼层读取失败或无权查看）`:`筛选结果 ${o.length} 台 · 当前范围 ${a.length} 台（${s} 在线、${r} 离线${i?`、${i} 待入网`:""}）`;return`
    <div class="dep-work-row--list ${e.drawerOpen?"is-drawer-open":""}">
      <div class="dep-work-main">
        ${bs("设备展示","inventory-view",[["list","清单"],["topology","拓扑"]],e.inventoryView)}
        <div class="pacom-log-toolbar">
          <div class="pacom-log-filters">
            <input class="pacom-input" name="deviceListSearch" style="width:220px;" data-list-search placeholder="搜索设备名称或功能区…" value="${n(e.listSearch)}" aria-label="搜索设备列表" />
            <select class="pacom-select" name="deviceListFilter" data-list-filter aria-label="按设备状态筛选">
              <option value="all" ${e.listStatusFilter==="all"?"selected":""}>全部状态${b(a.length)}</option>
              <option value="online" ${e.listStatusFilter==="online"?"selected":""}>仅看在线${b(s)}</option>
              <option value="offline" ${e.listStatusFilter==="offline"?"selected":""}>仅看离线${b(r)}</option>
              ${i>0||e.listStatusFilter==="waiting"?`<option value="waiting" ${e.listStatusFilter==="waiting"?"selected":""}>待入网${b(i)}</option>`:""}
              <option value="unverified" ${e.listStatusFilter==="unverified"?"selected":""}>待物理复核${b(a.filter(I=>!I.physicalInstalled).length)}</option>
            </select>
            <select class="pacom-select" name="deviceCategoryFilter" data-list-cat-filter aria-label="按设备类别筛选">
              <option value="all" ${e.listCategoryFilter==="all"?"selected":""}>全部类别</option>
              ${Object.keys($o).map(I=>`<option value="${I}" ${e.listCategoryFilter===I?"selected":""}>${$o[I]}</option>`).join("")}
            </select>
            <button type="button" class="pacom-square-icon-btn" data-refresh-dep="1" title="刷新设备列表" aria-label="刷新设备列表">${Ae("refresh-cw",16)}</button>
          </div>
          <span class="pacom-row-sub">${n(k)}</span>
        </div>

        ${e.inventoryView==="topology"?nr(e,o):`<div class="pacom-table-card">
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
                ${o.length===0?a.length===0?c?`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>${g?"无权查看当前范围设备（403）":"设备列表读取失败"}</strong><span>${n(v.map(([,I])=>I.message).filter(Boolean).join("；")||"请刷新重试或联系管理员核对楼层权限。")}</span><button type="button" class="pacom-btn pacom-btn--sm" style="margin-top:6px;" data-refresh-dep="1">重新加载</button></div></td></tr>`:`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>当前范围暂无登记设备</strong><span>${t?"在设备标记中选择楼层后可登记设备。":"登记设备后可到楼层图上标记位置。"}</span>${!t&&e.canEdit&&e.caps.createDevice?'<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" style="margin-top:6px;" data-open-new-dev="1">+ 新增设备</button>':""}</div></td></tr>`:`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>暂无匹配筛选条件的设备</strong><span>可调整搜索关键词或清空状态与类别筛选条件。</span>${p?'<button type="button" class="pacom-btn pacom-btn--sm" style="margin-top:6px;" data-clear-list-filter="1">清空筛选</button>':""}</div></td></tr>`:o.map(I=>`
                          <tr style="${t?"":"cursor:pointer;"} ${I.id===e.selectedId&&e.drawerOpen?"background:var(--pacom-selected-layer);":""}" ${t?"":`data-open-dev-drawer="${n(I.id)}"`}>
                            <td>
                              <div style="font-weight:450;">${n(I.name)}</div>
                              <div class="pacom-row-sub">${t?n(Oa(e.tree,I.floorId,e.viewScope.level==="all-projects"))+" · ":""}${n(e.getZoneLabel(I.logicalZoneId))} ｜ ${n($o[I.category])} ｜ v${I.version}</div>
                              <div class="dep-compact-meta">
                                <span class="pacom-badge ${I.hardwareBinding?"pacom-badge--neutral":"pacom-badge--warning"}">${I.hardwareBinding?I.hardwareBinding.protocol.toUpperCase():"未绑定"}</span>
                                <span class="pacom-badge ${I.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${I.physicalInstalled?"已复核":"待复核"}</span>
                                ${I.planPoint?"":'<span class="pacom-badge pacom-badge--warning">未标记</span>'}
                              </div>
                            </td>
                            <td class="dep-col-secondary"><span class="${I.planPoint?"dep-coordinates":"pacom-badge pacom-badge--warning"}">${I.planPoint?`${Math.round(I.planPoint.x*100)}%, ${Math.round(I.planPoint.y*100)}%`:"未标记"}</span></td>
                            <td class="dep-col-secondary">${I.hardwareBinding?`<strong>${n(I.hardwareBinding.protocol.toUpperCase())} · ${n(I.hardwareBinding.networkAddress)}</strong><div class="pacom-row-sub">${n(I.hardwareBinding.portOrChannel||"通道待登记")}</div>`:"未绑定"}</td>
                            <td class="dep-col-secondary"><span class="pacom-badge ${I.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${I.physicalInstalled?"已复核":"待复核"}</span></td>
                            <td>${(()=>{const f=ba(I.connectivity,!!I.hardwareBinding);return`<span class="pacom-badge ${f.cls}">${f.label}</span>`})()}</td>
                            <td class="dep-device-actions">
                              <div class="dep-object-actions">
                                ${t?`<button type="button" class="pacom-btn pacom-btn--sm" data-open-scoped-device="${n(I.id)}">查看设备</button>`:`<button type="button" class="pacom-btn pacom-btn--sm" data-view-binding="${n(I.id)}">查看绑定</button>
                                ${dr("dep-device-"+I.id,I.name,`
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
      ${pr(e,!0)}
    </div>
  `}function ld(e){if(e.tree.projects.length===0)return sn(e.canEdit,e.caps.spatial,"folder-kanban");const t=wo(e.canEdit,e.caps.deviceGroups,"待后端设备分组接口对接"),a=new Map(e.floorDevices.map(c=>[c.id,c])),o=e.groupSearch.trim().toLowerCase(),s=e.groups.filter(c=>[c.name,...c.deviceIds.map(b=>a.get(b)?.name??"")].some(b=>b.toLowerCase().includes(o))),r=s.filter(c=>c.track==="mesh_auto"),i=s.filter(c=>c.track==="cloud_biz"),p=s.find(c=>c.id===e.selectedGroupId)??s[0],h=c=>{const b=c.map(S=>a.get(S)?.name??S).slice(0,3);return b.length===0?"暂未编排成员设备":`${b.join("、")}${c.length>3?` 等 ${c.length} 台`:""}`},v=c=>{const b=c.deviceIds.map(g=>a.get(g)),S=c.track==="mesh_auto"&&c.groupType.includes("灯")&&!b.some(g=>g?.category==="lighting");return`
    <div class="pacom-setting-row dep-group-row" data-selected="${c.id===p?.id}">
      <div class="pacom-setting-meta" style="gap:4px;">
        <span class="pacom-setting-title" style="flex-wrap:wrap; row-gap:4px;">
          <button type="button" class="dep-text-button" data-select-group="${n(c.id)}" aria-expanded="${c.id===p?.id}">${n(c.name)}</button>
          <span class="pacom-badge pacom-badge--neutral" style="white-space:nowrap;">${n(c.groupType)}</span>
          ${S?'<span class="pacom-badge pacom-badge--warning" style="white-space:nowrap;">缺照明执行端</span>':""}
        </span>
        <span class="dep-group-desc">${c.deviceIds.length} 台成员 · ${b.filter(g=>!g||g.connectivity!=="online").length} 台待检查 ｜ ${n(h(c.deviceIds))}</span>
      </div>
      <div class="pacom-setting-control">
        <button type="button" class="pacom-btn pacom-btn--sm" data-test-group="${n(c.id)}" ${e.canEdit?"":'disabled title="需部署编辑权限"'}>组控测试</button>
        ${dr("dep-group-"+c.id,c.name,`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-group="${n(c.id)}" ${t}>编辑</button>
        <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-group="${n(c.id)}" ${t}>删除</button>`)}
      </div>
    </div>`};return`
    <input type="search" class="pacom-input" aria-label="搜索分组或成员" placeholder="搜索组名或成员" data-group-search value="${n(e.groupSearch)}">
    <div class="dep-group-columns">
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title" style="display:inline-flex; align-items:center; gap:6px;">
            <span>端侧蓝牙 Mesh 自治组（${r.length}）</span>
            ${kn("端侧蓝牙 Mesh 自治组说明","用于照明与人感/光感本地自治联动，断网仍可端侧执行；系统会自动纳入本层蓝牙适配器或边缘网关以防状态漏报。")}
          </h2>
        </div>
        <div class="pacom-settings-card">
          ${r.length===0?`<div class="pacom-setting-row"><span class="pacom-row-sub">${o?"没有匹配的端侧自治分组":"本层暂无端侧自治分组"}</span></div>`:r.map(v).join("")}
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
          ${i.length===0?`<div class="pacom-setting-row"><span class="pacom-row-sub">${o?"没有匹配的云端业务分组":"本层暂无云端业务分组"}</span></div>`:i.map(v).join("")}
        </div>
      </section>
    </div>
    ${p?`<section class="dep-section-card"><h3>${n(p.name)} · 成员</h3>${p.deviceIds.map(c=>{const b=a.get(c);return b?`<div class="pacom-setting-row"><span>${n(b.name)} <small>${n(ba(b.connectivity,!!b.hardwareBinding).label)}</small></span><button class="pacom-btn" data-topo-jump="${n(c)}">定位设备</button></div>`:"<p>成员资料不可用</p>"}).join("")||"<p>尚未添加成员</p>"}</section>`:""}
  `}function rd(e){if(e.tree.projects.length===0)return sn(e.canEdit,e.caps.spatial,"waypoints");const t=e.floorDevices,a=t.filter(s=>s.category==="gateway"),o=t.filter(s=>s.connectivity==="online");return`<div class="dep-summary-strip"><span>网关 <b>${a.length}</b></span><span>关联末端 <b>${t.filter(s=>s.category!=="gateway"&&s.hardwareBinding).length}</b></span><span>无线末端 <b>${t.filter(s=>s.category!=="gateway"&&s.hardwareBinding&&nn(s)).length}</b> · 有线末端 <b>${t.filter(s=>s.category!=="gateway"&&s.hardwareBinding&&!nn(s)).length}</b></span><span>在线 <b>${o.length} / ${t.length}</b></span><span>基线 ${e.edgeSync.version>0?`v${e.edgeSync.version}`:"待建立"} · ${e.edgeSync.dirty||!e.edgeSync.lastSyncedAt?"待同步":"已同步"}<small>最近同步 ${n(e.edgeSync.lastSyncedAt||"暂无记录")}</small></span></div>
    ${bs("设备网络关系","topo-mode",[["mesh","硬件绑定"],["business","业务联动"]],e.topoMode)}
    ${e.meshFindings.length?`<div class="dep-section-card">${e.meshFindings.map(s=>`<p>${n(s.title)} ${s.deviceId?`<button class="pacom-btn" data-topo-jump="${n(s.deviceId)}">定位</button>`:""}</p>`).join("")}<button class="pacom-btn" data-clear-mesh-findings>清除结果</button></div>`:""}
    ${e.topoMode==="mesh"?nr(e):`<div class="dep-binding-graph">${e.groups.map(s=>`<div class="dep-graph-branch"><strong class="dep-graph-root">${n(s.name)}<small>${n(s.groupType)}</small></strong><ul class="dep-graph-targets">${s.deviceIds.map(r=>{const i=t.find(p=>p.id===r);return i?`<li><button class="dep-graph-node" data-topo-jump="${n(r)}">${n(i.name)}</button></li>`:"<li>成员资料不可用</li>"}).join("")}</ul></div>`).join("")||"<p>尚未登记业务分组</p>"}</div>`}`}function tn(e,t,a){return e?t?"":`disabled title="${n(a)}"`:'disabled title="当前角色为只读权限"'}function ri(e){const t=[...new Set([e.province?.trim(),e.city?.trim()].filter(o=>!!o))];let a=e.address?.trim()??"";for(const o of t)a.startsWith(o)&&(a=a.slice(o.length).replace(/^[\s·，,]+/u,""));return[t.join(""),a].filter(Boolean).join(" · ")}function ur(e,t,a){const o=[e.projectType?.trim(),ri(e)].filter(Boolean).join(" · ");return`<span class="dep-project-cover" aria-hidden="true">${e.imageUrl?`<img src="${n(e.imageUrl)}" alt="">`:Ae("building-2",20)}</span>
    <span class="dep-project-root-copy"><strong class="dep-project-root-name">${n(e.name)}</strong>
      ${o?`<span class="pacom-row-sub dep-project-address">${n(o)}</span>`:""}
      <span class="pacom-row-sub dep-project-count">${a?"":"可见 "}${t} 栋楼宇</span></span>`}function cd(e,t){const{projects:a,buildings:o}=e.tree,s=new Map;for(const r of o)s.set(r.projectId,(s.get(r.projectId)??0)+1);return Tl("项目",a.map(r=>({id:r.id,name:r.name,search:[r.name,r.projectType,ri(r)].filter(Boolean).join(" "),html:`<button type="button" class="dep-project-card" data-global-space-pick="project:${n(r.id)}">
      ${ur(r,s.get(r.id)??0,e.hasFullSpatialInventory)}</button>`})),t)}function dd(e,t,a,o="cards"){const{tree:s,canEdit:r,caps:i}=e;if(s.projects.length===0)return sn(r,i.spatial,"layers","deployment",e.hasFullSpatialInventory);const p=s.projects.find(v=>v.id===e.activeProjectId);if(e.viewScope.level==="all-projects"||!p)return cd(e,o);const h=s.buildings.filter(v=>v.projectId===p.id);if(e.projectDrill==="building"||e.projectDrill==="floor"){const v=h.find(c=>c.id===e.activeBuildingId)??h[0]??null;if(!v)return ol(e,p,h,o);if(e.session.scope.deploymentAccess==="project-directory"){const c=e.sortedBuildingFloors(v.id),b=e.projectDrill==="floor"&&c.find(g=>g.id===e.activeFloorId),S=ci(p.name,v.name,b?b.name:void 0);if(b){const g=s.zones.filter(k=>k.floorId===b.id);return S+'<h3 class="dep-project-root-name">功能区</h3>'+(g.length?'<ul class="pacom-list">'+g.map(k=>"<li>"+n(k.name)+"</li>").join("")+"</ul>":'<p class="pacom-row-sub">暂无可访问的功能区。</p>')}return S+'<h3 class="dep-project-root-name">楼层</h3>'+(c.length?c.map(g=>'<button type="button" class="dep-project-card" data-drill-floor-btn="'+n(g.id)+'">'+n(g.name)+"</button>").join(""):'<p class="pacom-row-sub">暂无可访问的楼层。</p>')}if(e.projectDrill==="floor"){const c=e.sortedBuildingFloors(v.id),b=c.find(S=>S.id===e.activeFloorId)??c[0]??null;if(b)return ud(e,p,v,c,b,t,a)}return pd(e,p,v)}return ol(e,p,h,o)}function mr(e,t,a){return a?e.managedFloorMode==="selected"?t.length?`指定楼层 · ${t.length>6?`${t.length} 个已建楼层`:t.map(o=>o.name).join("、")}`:"指定楼层 · 尚未添加":e.managedFloorMode?`整栋 · 地上 ${e.aboveFloors} 层${e.belowFloors>0?` · 地下 ${e.belowFloors} 层`:""}${e.hasRoof?" · 含 RF":""}`:`已建档 ${t.length} 层${t.some(o=>o.kind==="roof")?"（含 RF）":""} · 管理范围待确认`:`可见 ${t.length} 层${t.some(o=>o.kind==="roof")?"（含 RF）":""}`}function ci(e,t,a){return`<nav class="dep-project-location" aria-label="当前位置">
    <button type="button" class="dep-project-location-link" data-proj-drill="overview">${n(e)}</button>
    <span class="dep-project-location-sep" aria-hidden="true">›</span>
    ${a?`<button type="button" class="dep-project-location-link" data-proj-drill="building">${n(t)}</button><span class="dep-project-location-sep" aria-hidden="true">›</span><span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${n(a)}</span>`:`<span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${n(t)}</span>`}
  </nav>`}function ol(e,t,a,o){const{canEdit:s,caps:r}=e,i=s||!!e.session.scope.projectProfileWriteIds?.includes(t.id),p=tn(i,r.updateProject,"待项目编辑接口对接"),h=tn(s,r.spatial,"待后端空间建档接口对接"),v=tn(s,r.createBuilding,"暂不支持创建楼宇与楼层"),c=Nc(t),b=e.hasProjectMap&&t.location?.confirmed&&jo(t.location)&&Jn(t.location.crs),S=ri(t),g=e.hasFullSpatialInventory,k=!s||!r.createBuilding,I=t.description?.trim(),f=c?`<a href="${n(c)}" target="_blank" rel="noopener noreferrer">查看地图</a>`:b?`<details data-recorded-map><summary>查看地图</summary><span role="status"></span><figure hidden>
        <img alt="${n(t.name)}项目位置"><span aria-hidden="true" class="reg-map-pin">${Ae("map-pin",20)}</span>
        <figcaption class="reg-map-attribution"></figcaption></figure></details>`:"";return`
    <section class="dep-project-config dep-project-config--overview" aria-label="项目资料与楼宇">

      <div class="dep-project-strip">
        <div class="dep-project-summary-row"><div class="dep-project-strip-main">
          ${ur(t,a.length,g)}
        </div>
        <button type="button" class="dep-project-location-link dep-directory-back" data-global-space-pick="all">${Ae("chevron-left",14)} 全部项目</button>
        ${i?`<button type="button" class="pacom-btn" data-open-edit-proj="1" ${p}>${Ae("pencil",16)} 编辑项目</button>`:""}
        </div>
        <details class="dep-project-record"><summary><span>项目资料</span>${Ae("chevron-down",16)}</summary>
          <dl>${S||f||t.location?`<dt>项目地址</dt><dd>${n(S)}${f}${t.location&&!t.location.confirmed?'<span class="pacom-row-sub">项目位置待核对</span>':""}</dd>`:""}
            <dt>项目时区</dt><dd>${t.timezone?n(Gl(t.timezone)):"尚未设置"}</dd>
            ${I?`<dt>项目说明</dt><dd class="dep-project-description">${n(I)}</dd>`:""}
          </dl></details>
      </div>
      ${a.length===0?`<section class="dep-first-project dep-first-building">
            <span class="dep-first-icon" aria-hidden="true">${Ae("building-2",20)}</span>
            <h3>${g?"尚无楼宇":"暂无可访问的楼宇"}</h3>
            <p>${k?"请联系机构管理员核对楼宇访问范围。":g?"创建项目中的第一栋楼宇。":"可创建楼宇，或联系机构管理员核对现有楼宇的访问范围。"}</p>
            ${k?"":`<button type="button" class="pacom-btn" data-open-new-bld="1">${Ae("plus",16)} 创建楼宇</button>`}
          </section>`:Tl("楼宇",a.map(u=>{const y=e.sortedBuildingFloors(u.id),E=u.managedFloorMode==="whole"&&g?gs(u,y):[],B=mr(u,y,g);return{id:u.id,name:u.name,search:[u.name,B].join(" "),html:`<button type="button" class="dep-project-card" data-drill-building="${n(u.id)}" aria-label="进入 ${n(u.name)} 楼层配置">
                <span class="dep-project-cover" aria-hidden="true">${u.imageUrl?`<img src="${n(u.imageUrl)}" alt="">`:Ae("building-2",20)}</span>
                <span class="dep-project-root-copy"><strong class="dep-project-root-name">${n(u.name)}</strong>
                <span class="pacom-row-sub dep-project-address">${n(B)}</span></span></button>
                ${s?`<div class="dep-directory-actions">${E.length?`<button type="button" class="pacom-btn pacom-btn--ghost" data-fill-missing-floors="${n(u.id)}" ${h}>补齐 ${E.length} 个规划楼层</button>`:""}
                <button type="button" class="pacom-btn pacom-btn--ghost" data-edit-building="${n(u.id)}" ${h}>编辑</button></div>`:""}`}}),o,s?`<button type="button" class="pacom-btn" data-open-new-bld ${v}>${Ae("plus",16)} 创建楼宇</button>`:"")}
    </section>
  `}function pd(e,t,a){const{canEdit:o,caps:s}=e,r=tn(o,s.spatial,"待后端空间建档接口对接"),i=e.sortedBuildingFloors(a.id),p=i.filter(f=>!f.plan),h=p.length,v=h===1?p[0]:null,c=i.filter(f=>e.tree.zones.filter(u=>u.floorId===f.id).length===0).length,b=e.hasFullSpatialInventory&&a.managedFloorMode==="whole"?gs(a,i):[],S=i.filter(f=>!f.areaSqm),g=S.filter(f=>f.kind==="above"?!0:f.kind==="below"?e.batchAreaIncludeBelow:f.kind==="roof"?e.batchAreaIncludeRoof:!1),k=e.floorListSearch.trim().toLowerCase(),I=i.filter(f=>{if(e.floorListFilter==="missing_plan"&&f.plan||e.floorListFilter==="missing_zone"&&e.tree.zones.filter(u=>u.floorId===f.id).length>0)return!1;if(k){const u=e.tree.zones.filter(y=>y.floorId===f.id).map(y=>y.name).join(" ");if(!`${f.name} ${u}`.toLowerCase().includes(k))return!1}return!0});return`
    <div class="dep-project-config dep-project-config--building">
    <div class="dep-drill-bar">
      <div class="dep-project-heading-copy">
        ${ci(t.name,a.name)}
        <details class="dep-building-photo"><summary><span role="heading" aria-level="3">整栋楼宇图</span></summary>${a.imageUrl?`<img loading="lazy" src="${n(a.imageUrl)}" alt="${n(a.name)}整栋楼宇图">`:`<p class="pacom-row-sub">尚未上传楼宇图片。</p>${o&&s.spatial?`<button type="button" class="pacom-btn" data-edit-building="${n(a.id)}">上传楼宇图片</button>`:""}`}</details>
        <div class="dep-project-heading-meta">
        <span class="pacom-row-sub dep-project-managed-description">${n(mr(a,i,e.hasFullSpatialInventory))}</span>
        </div>
      </div>
      <div class="pacom-unified-head-actions">
        <div class="dep-row-menu-wrap dep-l2-more-wrap">
          <button type="button" class="pacom-square-icon-btn" data-toggle-l2-more="1" aria-haspopup="menu" aria-expanded="${e.l2MoreOpen}" aria-label="更多楼宇操作" title="更多楼宇操作">
            ${Ae("more-horizontal",16)}
          </button>
          ${e.l2MoreOpen?`<div class="dep-row-menu" role="menu" style="min-width:148px;">
                   <button type="button" class="dep-row-menu-item" role="menuitem" data-edit-building="${n(a.id)}" ${r}>楼宇参数</button>
                   ${S.length>0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-batch-fill-area="${n(a.id)}" ${r}>批量填面积</button>`:""}
                   ${i.length>0&&b.length>0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-fill-missing-floors="${n(a.id)}" ${r}>补齐缺失 ${b.length} 层</button>`:""}
                   ${i.length>0&&h===0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-open-batch-modal="1" ${r}>批量替换底图</button>`:""}
                 </div>`:""}
        </div>
        ${i.length?`<button type="button" class="pacom-btn" data-open-new-floor="1" ${r}>新增楼层</button>`:""}
        ${v?`<label class="pacom-btn pacom-btn--primary dep-project-upload" style="opacity:${!o||!s.spatial?"0.45":"1"};">
                 <span>上传 ${n(v.name)} 底图</span>
                 <input type="file" class="dep-project-file-input" name="singleMissingPlan_${n(v.id)}" accept="image/*" data-upload-floor="${n(v.id)}" ${r} />
               </label>`:h>1?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-batch-modal="1" ${r}>批量上传底图</button>`:""}
      </div>
    </div>

    ${i.length===0?`
        <div class="dep-empty-card">
          <div class="dep-empty-icon">${Ae("layers",20)}</div>
          <strong class="dep-empty-title">${n(a.name)} 暂无楼层</strong>
          <span class="pacom-row-sub">先添加需要管理的楼层，再上传对应的平面底图。</span>
          <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-floor="1" ${r}>新增楼层</button>
        </div>`:`
        <div class="pacom-log-toolbar">
          <div class="pacom-log-filters">
            <div class="pacom-tabs" role="tablist" aria-label="楼层筛选">
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorListFilter==="all"}" data-floor-list-filter="all">全部 ${i.length}</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorListFilter==="missing_plan"}" data-floor-list-filter="missing_plan">缺底图 ${h}</button>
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
                       <input class="pacom-input" name="batchStdArea" type="number" step="0.1" min="1" placeholder="填写实际标准层面积" required ${r} />
                     </label>
                     <div style="display:flex; align-items:center; gap:14px; padding-bottom:6px; font-size:13px; color:var(--pacom-text-secondary); flex-wrap:wrap;">
                       <label style="display:inline-flex; align-items:center; gap:6px; cursor:pointer;"><input type="checkbox" name="incBelow" data-batch-area-opt="below" ${e.batchAreaIncludeBelow?"checked":""} />包含地下层</label>
                       <label style="display:inline-flex; align-items:center; gap:6px; cursor:pointer;"><input type="checkbox" name="incRoof" data-batch-area-opt="roof" ${e.batchAreaIncludeRoof?"checked":""} />包含屋面层 (RF)</label>
                     </div>
                   </div>
                   <div style="display:inline-flex; gap:8px;">
                     <button type="button" class="pacom-btn pacom-btn--sm" data-close-batch-area="1">取消</button>
                     <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${g.length===0||!o||!s.spatial?"disabled":""}>应用至 ${g.length} 个空缺层</button>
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
                ${I.length===0?'<tr><td colspan="6"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>当前筛选无匹配楼层</strong><span>可切换回「全部」查看已建楼层。</span></div></td></tr>':I.map(f=>{const u=e.tree.zones.filter(y=>y.floorId===f.id);return`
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
                                    <input type="file" class="dep-project-file-input" name="floorPlan_${n(f.id)}" accept="image/*" data-upload-floor="${n(f.id)}" ${r} />
                                  </label>
                                </div>
                              </td>
                              <td>
                                ${u.length>0?`<span>${u.length} 区</span> <span class="pacom-row-sub" style="margin-left:4px;">${n(u.slice(0,2).map(y=>y.name.replace(new RegExp(`^${f.name}\\s*`,"i"),"")).join("、"))}${u.length>2?"…":""}</span>`:'<span class="pacom-row-sub">未划分</span>'}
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
            <span>显示 ${I.length} / ${i.length} 层 ｜ 已传底图 ${i.length-h} 层</span>
          </div>
        </div>`}
    </div>
  `}function ud(e,t,a,o,s,r,i){const{canEdit:p,caps:h}=e,v=tn(p,h.spatial,"待后端空间建档接口对接"),c=tn(p,h.floorDocs,"待后端工程资料接口对接"),b=e.tree.zones.filter(y=>y.floorId===s.id),S=e.floorDocs.filter(y=>y.floorId===s.id),g=e.floorDevices.filter(y=>y.floorId===s.id),k=e.floorDeviceLoadState?.[s.id],I=ts(s.id,e.tree,e.session.scope,h.spatial,e.buildingDevicesByFloor.get(s.id),k),f=o.filter(y=>y.id!==s.id),u=p&&h.spatial;return`
    <div class="dep-project-config dep-project-config--floor">
    <div class="dep-drill-bar">
      <div class="dep-project-heading-copy">
        ${ci(t.name,a.name,s.name)}
        <div class="dep-project-heading-meta">
          <span class="pacom-row-sub">${s.plan?`底图 v${s.plan.planVersion}`:"待上传底图"} · ${b.length} 个功能区</span>
        </div>
      </div>
      ${s.plan?`<div class="pacom-unified-head-actions">
        <button type="button" class="pacom-btn" data-jump-floor-marking="${n(s.id)}">前往设备标记 →</button>
      </div>`:""}
    </div>

    <div class="dep-floor-workbench">
      <div class="dep-fit-area"><button type="button" class="dep-whole-building" data-return-whole aria-label="返回整栋楼宇" title="整栋楼宇">${Ae("building-2",16)}</button>${ar(o,s.id,"drill-floor-btn")}${s.plan?Vc():""}</div>
      <button type="button" data-floor-inspector class="pacom-btn dep-inspector-switch" aria-expanded="true">收起详情</button>
      ${s.plan?r(s):""}
    <div class="dep-plan-preview-box" ${u?`data-single-floor-drop="${n(s.id)}"`:""}>
      ${s.plan?`<div class="dep-plan-toolbar">
        <button type="button" class="dep-plan-tool-btn" data-open-lightbox="1" data-lb-title="${n(a.name)} ${n(s.name)} 平面底图" data-lb-src="${n(s.plan.imageUrl)}">查看大图</button>
        <label class="dep-plan-tool-btn dep-project-upload" style="opacity:${u?"1":"0.45"};">
          <span>替换底图</span>
          <input type="file" class="dep-project-file-input" name="floorPlanDrop_${n(s.id)}" accept="image/*" data-upload-floor="${n(s.id)}" ${v} />
        </label>
        ${s.managementBoundary?.mode==="partial"||b.some(y=>y.outline)?"":`<button type="button" class="dep-plan-tool-btn" style="color:var(--pacom-status-critical);" data-clear-floor-plan="${n(s.id)}" ${v}>移除底图</button>`}
      </div>`:""}
      ${s.plan?i(s):`<div class="dep-plan-empty-drop">
               <div class="dep-empty-icon">${Ae("upload",20)}</div>
               <strong role="heading" aria-level="3" style="font-size:14px; color:var(--pacom-text-primary);">${n(s.name)} 尚未上传平面底图</strong>
               <span class="pacom-row-sub">${u?"拖拽图片到此处，或选择文件。支持 WebP / PNG / JPG。":p?"底图上传功能暂不可用。":"可由具有编辑权限的成员上传底图。"}</span>
               ${u?`<label class="pacom-btn pacom-btn--primary dep-project-upload">
                 <span>选择平面图文件</span>
                 <input type="file" class="dep-project-file-input" name="floorPlanEmpty_${n(s.id)}" accept="image/*" data-upload-floor="${n(s.id)}" ${v} />
               </label>`:""}
             </div>`}
    </div>

    ${s.plan?"":r(s)}
    </div>

    <section class="pacom-section">
      <div class="pacom-section-head">
        <h2 class="pacom-section-title">楼层属性与空间划分</h2>
        <span class="pacom-row-sub">${k?.state==="loaded"?`已关联 ${g.length} 台设备`:"设备清单待核实"} ｜ ${b.length} 个功能区</span>
      </div>
      <div class="pacom-settings-card">
        <div class="pacom-setting-row pacom-setting-row--end">
          <form data-save-floor="${n(s.id)}" style="display:flex; align-items:flex-end; gap:12px; flex-wrap:wrap; flex:1;">
            <label class="dep-field" style="width:120px;">
              <span class="dep-field-label">楼层名称</span>
              <input class="pacom-input" name="fName" value="${n(s.name)}" required ${v} />
            </label>
            <label class="dep-field" style="width:150px;">
              <span class="dep-field-label">建筑面积 (m²)</span>
              <input class="pacom-input" name="fArea" type="number" step="0.1" value="${n(s.areaSqm??"")}" placeholder="选填" ${v} />
            </label>
            <button type="submit" class="pacom-btn" ${v}>保存属性</button>
          </form>
          <button type="button" class="pacom-btn pacom-btn--danger" data-delete-floor="${n(s.id)}" ${I?`disabled title="${n(I)}"`:""}>删除楼层</button>
        </div>

        <div class="pacom-setting-row" style="justify-content:space-between; gap:12px;">
          <div style="display:flex; align-items:center; gap:8px;">
            <div class="pacom-tabs" role="tablist" aria-label="楼层附属配置">
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorDetailTab==="zones"}" data-floor-detail-tab="zones">功能区（${b.length}）</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorDetailTab==="docs"}" data-floor-detail-tab="docs">工程资料（${S.length}）</button>
            </div>
            ${kn("功能区与工程资料说明","功能区用于按办公区、实验区、会议室等逻辑范围归类设备与策略；跨楼层复用名称和类型，轮廓在各层图纸上分别绘制。")}
          </div>
          ${e.floorDetailTab==="zones"?b.length>0&&f.length>0?`<button type="button" class="pacom-btn" data-open-copy-zones="${n(s.id)}" ${v}>复用至其他层…</button>`:"":`<label class="pacom-btn" style="cursor:${!p||!h.floorDocs?"not-allowed":"pointer"}; opacity:${!p||!h.floorDocs?"0.45":"1"};">
                   <span>+ 关联文件</span>
                   <input type="file" name="attachDoc_${n(s.id)}" accept=".pdf,.xlsx,.xls,.csv,.doc,.docx,.dwg,.png,.jpg,.jpeg,.webp,.txt" data-attach-doc="${n(s.id)}" style="display:none;" ${c} />
                 </label>`}
        </div>

        ${e.floorDetailTab==="zones"?`
              ${b.length===0?`
                  <div class="pacom-setting-row" style="flex-direction:column; align-items:flex-start; gap:10px;">
                    <span class="pacom-row-sub">可用模板批量添加功能区名称，再在图上绘制轮廓。</span>
                    <div style="display:flex; flex-wrap:wrap; gap:8px;">
                      ${Kl.map(y=>`<button type="button" class="pacom-btn pacom-btn--sm" data-apply-zone-tpl="${n(y.key)}" data-tpl-floor="${n(s.id)}" ${v}>+ ${n(y.label)}</button>`).join("")}
                    </div>
                  </div>`:b.map(y=>e.editingZoneId===y.id?`
                            <form class="pacom-setting-row" style="gap:10px; justify-content:flex-start; align-items:flex-end;" data-save-edit-zone="${n(y.id)}" data-zone-floor="${n(s.id)}">
                              <label class="dep-field" style="width:220px;">
                                <span class="dep-field-label">功能区名称</span>
                                <input class="pacom-input" name="zName" maxlength="80" value="${n(y.name)}" required ${v} />
                              </label>
                              <label class="dep-field" style="width:140px;">
                                <span class="dep-field-label">空间类型</span>
                                <select class="pacom-select" name="zCat" ${v}>
                                  ${Object.keys(Vn).map(E=>`<option value="${E}" ${y.category===E?"selected":""}>${Vn[E]}</option>`).join("")}
                                </select>
                              </label>
                              <button type="submit" class="pacom-btn pacom-btn--primary" ${v}>保存</button>
                              <button type="button" class="pacom-btn" data-cancel-edit-zone="1">取消</button>
                            </form>`:`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">${n(y.name)} <span class="pacom-badge pacom-badge--neutral">${n(Vn[y.category]??y.category)}</span></span><span class="pacom-row-sub">${y.outline?Kn(y,s)?"轮廓待复核":"已绘制轮廓":"待绘制"}</span>
                              </div>
                              <div class="pacom-setting-control">
                                ${s.plan?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-zone-list-draw="${n(y.id)}" ${In(s)?'disabled title="请先复核管理边界"':v}>${y.outline?Kn(y,s)?"复核轮廓":"编辑轮廓":"绘制轮廓"}</button>`:""}
                                <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-zone="${n(y.id)}" ${v}>编辑资料</button>
                                <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-zone="${n(y.id)}" ${v}>删除</button>
                              </div>
                            </div>`).join("")}
              <form class="pacom-setting-row" style="gap:10px; justify-content:flex-start; align-items:flex-end;" data-add-zone="${n(s.id)}">
                <label class="dep-field" style="width:240px;">
                  <span class="dep-field-label">新增功能区</span>
                  <input class="pacom-input" name="zoneName" maxlength="80" placeholder="如：${n(s.name)} 东侧实验区" required ${v} />
                </label>
                <label class="dep-field" style="width:140px;">
                  <span class="dep-field-label">空间类型</span>
                  <select class="pacom-select" name="zoneCat" ${v}>
                    ${Object.keys(Vn).map(y=>`<option value="${y}">${Vn[y]}</option>`).join("")}
                  </select>
                </label>
                <button type="submit" class="pacom-btn" ${v}>+ 添加功能区</button>
              </form>`:S.length===0?'<div class="pacom-setting-row"><span class="pacom-row-sub">本层暂无关联竣工图纸或设备手册，可点击右上角「+ 关联文件」挂载。</span></div>':S.map(y=>`
                    <div class="pacom-setting-row">
                      <div class="pacom-setting-meta">
                        <span class="pacom-setting-title">${n(y.name)}</span>
                        <span class="pacom-row-sub">${n(y.boundScope)} · ${y.planVersion?`关联底图 v${y.planVersion}`:"未记录底图版本"} ｜ ${n(y.size)} ｜ ${n(y.updatedAt)}</span>
                      </div>
                      <div class="pacom-setting-control">
                        <select class="pacom-select" name="docCat_${n(y.id)}" data-doc-category="${n(y.id)}" aria-label="资料分类" style="width:108px;" ${tn(p,h.manageDocs,"待后端资料分类接口对接")}>
                          ${Mc.map(E=>`<option value="${E}" ${y.category===E?"selected":""}>${E}</option>`).join("")}
                        </select>
                        <button type="button" class="pacom-btn pacom-btn--sm" data-preview-doc="${n(y.id)}">${y.fileUrl?"打开":"查阅"}</button>
                        <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-doc="${n(y.id)}" ${tn(p,h.manageDocs,"待后端工程资料删除接口对接")}>删除</button>
                      </div>
                    </div>`).join("")}
      </div>
    </section>
    </div>
  `}function Vo(e,t,a){const o=e.projects.find(i=>i.id===t?.projectId);if(!o)return{level:"overview",projectId:(e.projects.find(p=>p.id===a)??e.projects[0])?.id??""};const s=e.buildings.find(i=>i.id===t?.buildingId&&i.projectId===o.id);if(!s||t?.level==="overview")return{level:"overview",projectId:o.id};const r=e.floors.find(i=>i.id===t?.floorId&&i.buildingId===s.id);return!r||t?.level!=="floor"?{level:"building",projectId:o.id,buildingId:s.id}:{level:"floor",projectId:o.id,buildingId:s.id,floorId:r.id}}function Rn(e,t){return e.querySelector(`[name="${t}"]`)?.value??""}function md(e,t){const a=e.querySelector('[name="bFloorMode"]:checked')?.value;return{name:Rn(e,"bName"),area:Rn(e,"bArea"),stdFloorArea:Rn(e,"bStdFloorArea"),above:Rn(e,"bAbove"),below:Rn(e,"bBelow"),hasRoof:e.querySelector('[name="bRoof"]')?.checked??!1,floorMode:a==="whole"||a==="selected"?a:"",selectedFloors:Rn(e,"bSelectedFloors"),imageUrl:t}}function sl(e,t){const a=e.name.trim(),o=e.area.trim()?Number(e.area):null;if(!a||o!==null&&(!Number.isFinite(o)||o<0))return null;const s={};if(a!==t.name.trim()&&(s.name=a),o!==(t.areaSqm??null)&&(s.areaSqm=o),e.imageUrl&&e.imageUrl!==t.imageUrl&&(s.imageUrl=e.imageUrl),t.managedFloorMode!=="selected"&&(e.above!==String(t.aboveFloors)||e.below!==String(t.belowFloors)||e.hasRoof!==t.hasRoof)){const r=Number(e.above),i=Number(e.below);if(!e.above.trim()||!e.below.trim()||!Number.isInteger(r)||r<0||r>Xt.above||!Number.isInteger(i)||i<0||i>Xt.below||!(r||i||e.hasRoof))return null;r!==t.aboveFloors&&(s.aboveFloors=r),i!==t.belowFloors&&(s.belowFloors=i),e.hasRoof!==t.hasRoof&&(s.hasRoof=e.hasRoof)}return s}function po(e,t){e.selected=t,e.insertAfter=void 0;const a=e.vertices[t];a&&(e.cursor={...a})}function fd(e,{floor:t,zones:a}){const o=a.find(s=>s.id===e.id);return(!e.id||!!o)&&e.revision===(o?.revision??0)&&e.planVersion===t.plan?.planVersion&&e.boundaryRevision===(t.managementBoundary?.revision??0)}const Pn=e=>Math.round(Math.max(0,Math.min(1,e))*1e4)/1e4,vd={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},Ho=e=>`left:${e.x*100}%;top:${e.y*100}%`;function gd(){const e=new Map,t=new Map;function a(r,i){if(!r.plan)return;const p=structuredClone(i?.outline?.vertices??[]);e.set(r.id,{id:i?.id,name:i?.name??"",category:i?.category??"office",revision:i?.revision??0,planVersion:r.plan.planVersion,boundaryRevision:r.managementBoundary?.revision??0,vertices:p,history:[],selected:-1,cursor:p.at(-1)??{x:.5,y:.5},saving:!1,error:""}),i&&t.set(r.id,i.id)}function o(r){const{floor:i,zones:p,devices:h,canWrite:v}=r;if(!i.plan)return"";const c=e.get(i.id),b=c&&v(c.id)?c:void 0,S=p.find(y=>y.id===t.get(i.id)),g=In(i),k=!!(b&&(b.conflict||!fd(b,r))),I=!!b&&!k,f=p.filter(y=>y.outline).length,u=b?.saving?" disabled":"";return`<section class="dep-zone-studio" data-zone-workspace="${n(i.id)}" aria-label="楼层功能区图纸">
      <div class="dep-zone-tools">
        ${b?`<strong role="heading" aria-level="3">${b.id?"编辑功能区":"绘制功能区"}</strong>`:`${p.length>6?'<input class="pacom-input" type="search" placeholder="搜索功能区" aria-label="搜索本层功能区" data-zone-search>':""}<label class="dep-zone-choice">功能区
          <select class="pacom-select" data-zone-choice>
            <option value="">全部功能区（${p.length}）</option>
            ${p.map(y=>`<option value="${n(y.id)}"${y.id===S?.id?" selected":""}>${n(y.name)}${y.outline?Kn(y,i)?" · 待复核":"":" · 待绘制"}</option>`).join("")}
          </select></label>
          ${S&&v(S.id)?`<button type="button" class="pacom-btn" data-zone-edit${g?" disabled":""}>${S.outline?Kn(S,i)?"复核轮廓":"编辑轮廓":"绘制轮廓"}</button>
            <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-remove>删除功能区</button>`:""}
          ${v()?`<button type="button" class="pacom-btn" data-zone-new${g?" disabled":""}>绘制功能区</button>`:""}`}
      </div>
      ${I?`<div class="dep-zone-tools">
        <label class="dep-boundary-field"><span>功能区名称</span><input class="pacom-input" maxlength="80" data-zone-name value="${n(b.name)}"${u}></label>
        <label class="dep-boundary-field"><span>空间类型</span><select class="pacom-select" data-zone-type${u}>${Object.entries(Vn).map(([y,E])=>`<option value="${y}"${b.category===y?" selected":""}>${E}</option>`).join("")}</select></label>
      </div>`:""}
      <div class="dep-zone-paper"><div class="dep-zone-image">
        <img src="${n(i.plan.imageUrl)}" alt="${n(i.name)} 平面底图" draggable="false">
        ${li(i,p,{selectedId:S?.id,omitId:I?b.id:void 0,action:b?void 0:"pick-zone",labels:!b})}
        ${h.filter(y=>y.floorId===i.id&&y.planPoint).map(y=>`<span class="dep-zone-device" data-zone-device="${n(y.id)}" style="${Ho(y.planPoint)}" title="${n(y.name)}"></span>`).join("")}
        ${I?`<div class="dep-zone-draw" data-zone-canvas tabindex="0" aria-label="功能区图纸。方向键移动光标，回车落点。">
          <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true"><polygon class="plan-zone-shape is-selected" data-zone-line /></svg>
          <div data-zone-handles aria-hidden="true"></div><span class="dep-zone-cursor" data-zone-cursor></span>
        </div>`:""}
      </div></div>
      ${k?`<p role="status">图纸、边界或功能区已更新。请重新载入后核对轮廓。</p>
        <div class="dep-zone-tools"><button type="button" class="pacom-btn" data-zone-reload>载入最新图纸</button><button type="button" class="pacom-btn" data-zone-cancel>取消</button></div>`:""}
      ${I?`<p class="pacom-row-sub">沿边线依次点选顶点。可拖动顶点，或选中顶点后在图上点选新位置。键盘用方向键移动，回车落点。</p>
        <div class="dep-zone-tools">
          <select class="pacom-select" data-zone-vertex aria-label="选择要编辑的顶点"${u}></select>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-insert${u}>在其后加点</button>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-drop-vertex${u}>删除顶点</button>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-undo${u}>撤销</button>
          <span class="pacom-row-sub" data-zone-count aria-live="polite"></span>
        </div>
        <p class="dep-boundary-error" role="status" data-zone-error></p>
        <div class="dep-zone-tools dep-zone-commit"><button type="button" class="pacom-btn" data-zone-cancel${u}>取消</button>
          <button type="button" class="pacom-btn pacom-btn--primary" data-zone-save>${b.saving?"保存中…":"保存功能区"}</button></div>`:!k&&(g||f<p.length)?`<p class="pacom-row-sub">${g?"请先在管理边界中复核新图纸，再编辑功能区。":`本层有 ${p.length-f} 个功能区待绘制。`}</p>`:""}
    </section>`}function s(r,i,p){const{floor:h,zones:v}=i,c=r.querySelector("[data-zone-workspace]");if(!c||c.dataset.zoneWorkspace!==h.id)return;const b=z=>c.querySelector(z),S=z=>{c.isConnected&&(c.outerHTML=o(i),s(r,i,p),r.querySelector(z)?.focus())},g=z=>{t.set(h.id,z),S("[data-zone-choice]")};b("[data-zone-search]")?.addEventListener("input",z=>{const P=z.currentTarget.value.trim().toLowerCase();c.querySelectorAll("[data-zone-choice] option").forEach(W=>{W.hidden=!!W.value&&!W.text.toLowerCase().includes(P)})}),b("[data-zone-choice]")?.addEventListener("change",z=>g(z.currentTarget.value)),c.querySelectorAll("[data-pick-zone]").forEach(z=>z.addEventListener("click",()=>g(z.dataset.pickZone)));const k=v.find(z=>z.id===t.get(h.id));b("[data-zone-new]")?.addEventListener("click",()=>{a(h),S("[data-zone-name]")}),b("[data-zone-edit]")?.addEventListener("click",()=>{a(h,k),S("[data-zone-name]")}),b("[data-zone-remove]")?.addEventListener("click",()=>{k&&p.remove(k)}),b("[data-zone-cancel]")?.addEventListener("click",()=>{e.delete(h.id),S("[data-zone-choice]")}),b("[data-zone-reload]")?.addEventListener("click",async()=>{e.delete(h.id),await p.reload()});const I=e.get(h.id),f=b("[data-zone-canvas]");if(!I||!f)return;const u=I,y=b("[data-zone-vertex]"),E=b("[data-zone-save]"),B=b("[data-zone-name]"),Y=b("[data-zone-type]"),X=b("[data-zone-drop-vertex]"),ae=b("[data-zone-insert]"),ee=b("[data-zone-undo]"),H=b("[data-zone-handles]"),oe=b("[data-zone-line]"),ue=b("[data-zone-cursor]"),Ie=b("[data-zone-error]"),fe=b("[data-zone-count]");function xe(z){oe.setAttribute("points",ei(z)),H.innerHTML=z.map((P,W)=>`<i class="dep-zone-handle${W===u.selected?" is-selected":""}" style="${Ho(P)}"></i>`).join(""),ue.style.cssText=Ho(u.cursor)}function Pe(){xe(u.vertices);const z=u.insertAfter===void 0?"新增顶点":`在顶点 ${u.insertAfter+1} 后新增`;y.innerHTML=`<option value="-1">${z}</option>`+u.vertices.map((W,ve)=>`<option value="${ve}">顶点 ${ve+1}</option>`).join(""),y.value=String(u.selected),X.disabled=u.saving||u.selected<0,ae.disabled=X.disabled||u.vertices.length>=bo,ee.disabled=u.saving||!u.history.length,fe.textContent=`${u.vertices.length} 个顶点`;const P=Cr(h,v,u.vertices,u.id);Ie.textContent=u.error||(u.vertices.length>=3?P:""),Ie.hidden=!Ie.textContent,E.disabled=u.saving||!u.name.trim()||!!P}function G(z,P){u.history.push(u.vertices),u.vertices=z,po(u,P),u.error="",Pe()}function de(z){if(!u.saving)if(u.cursor=z,u.selected>=0){const P=u.vertices[u.selected];(P.x!==z.x||P.y!==z.y)&&G(u.vertices.map((W,ve)=>ve===u.selected?z:W),u.selected)}else if(u.vertices.length<bo){const P=[...u.vertices];P.splice(u.insertAfter===void 0?P.length:u.insertAfter+1,0,z),G(P,-1)}else u.error=`最多可绘制 ${bo} 个顶点。`,Pe()}const D=z=>{const P=f.getBoundingClientRect();return{x:Pn((z.clientX-P.left)/P.width),y:Pn((z.clientY-P.top)/P.height)}};let C;f.addEventListener("pointerdown",z=>{if(z.button!==0||u.saving||C)return;z.preventDefault(),f.focus({preventScroll:!0});const P=D(z),W=f.getBoundingClientRect();let ve=-1,qe=z.pointerType==="touch"?13:8;u.vertices.forEach((ot,te)=>{const ce=Math.hypot((P.x-ot.x)*W.width,(P.y-ot.y)*W.height);ce<qe&&(ve=te,qe=ce)}),ve>=0&&po(u,ve),C={id:z.pointerId,vertex:ve,x:z.clientX,y:z.clientY},f.setPointerCapture(z.pointerId),Pe()}),f.addEventListener("pointermove",z=>{if(C?.id!==z.pointerId||C.vertex<0)return;const P=D(z);xe(u.vertices.map((W,ve)=>ve===C.vertex?P:W))}),f.addEventListener("pointerup",z=>{if(C?.id!==z.pointerId)return;const P=Math.hypot(z.clientX-C.x,z.clientY-C.y)>2;C.vertex<0||P?de(D(z)):Pe(),C=void 0}),f.addEventListener("pointercancel",()=>{C=void 0,Pe()}),f.addEventListener("keydown",z=>{if(u.saving)return;const P=vd[z.key];if(P){z.preventDefault();const W=z.shiftKey?.05:.01;u.cursor={x:Pn(u.cursor.x+P[0]*W),y:Pn(u.cursor.y+P[1]*W)},ue.style.cssText=Ho(u.cursor)}else(z.key==="Enter"||z.key===" ")&&(z.preventDefault(),de({...u.cursor}))}),y.addEventListener("change",()=>{po(u,Number(y.value)),Pe(),f.focus()}),B.addEventListener("input",()=>{u.name=B.value,Pe()}),Y.addEventListener("change",()=>{u.category=Y.value}),ae.addEventListener("click",()=>{const z=u.selected,P=u.vertices[z],W=u.vertices[(z+1)%u.vertices.length];po(u,-1),u.insertAfter=z,u.cursor={x:Pn((P.x+W.x)/2),y:Pn((P.y+W.y)/2)},Pe(),f.focus()}),X.addEventListener("click",()=>{G(u.vertices.filter((z,P)=>P!==u.selected),-1),f.focus()}),ee.addEventListener("click",()=>{u.vertices=u.history.pop(),po(u,-1),u.error="",Pe(),f.focus()}),E.addEventListener("click",async()=>{if(!(E.disabled||u.saving)){u.saving=!0;for(const z of c.querySelectorAll("input,select,button"))z.disabled=!0;E.textContent="保存中…";try{const z=await p.save({id:u.id,name:u.name.trim(),category:u.category,floorId:h.id,expectedRevision:u.revision,drawing:{vertices:structuredClone(u.vertices),expectedPlanVersion:u.planVersion,expectedBoundaryRevision:u.boundaryRevision}});e.get(h.id)===u&&e.delete(h.id),t.set(h.id,z.id),p.saved(z)}catch(z){u.saving=!1,u.conflict=[404,409,412].includes(Number(z?.status))||/^(404|409|412) /.test(String(z instanceof Error?z.message:z)),u.error=(z instanceof Error?z.message:String(z)).replace(/^\d{3} [A-Z_]+: /,""),c.isConnected?S(u.conflict?"[data-zone-reload]":"[data-zone-name]"):r.querySelector("[data-zone-workspace]")?.dataset.zoneWorkspace===h.id&&await p.reload()}}}),Pe()}return{render:o,bind:s,open(r,i){e.has(r.id)||a(r,i)},removed(r,i){e.get(r)?.id===i&&e.delete(r),t.get(r)===i&&t.delete(r)}}}const Wo=e=>Math.round(Math.max(0,Math.min(1,e))*1e4)/1e4;function fr(e,t){const a=e.map(({x:i,y:p})=>`${i*1e3},${p*1e3}`).join(" "),o=e.length>=3?`<polygon class="dep-boundary-outline" points="${a}"/>`:`<polyline class="dep-boundary-outline" points="${a}"/>`,s=e.map(({x:i,y:p})=>`<circle class="dep-boundary-vertex" cx="${i*1e3}" cy="${p*1e3}" r="7" />`).join(""),r=t?`<circle class="dep-boundary-cursor" cx="${t.x*1e3}" cy="${t.y*1e3}" r="12" />`:"";return o+s+r}function as(e){return!e.saving&&(e.mode==="whole"||e.areaName.trim().length>0&&e.areaName.trim().length<=80&&Us(e.vertices))}function il(e){const t=e.managementBoundary,a=t?.mode==="partial"?structuredClone(t.vertices):[];return{expectedPlanVersion:e.plan?.planVersion??0,expectedBoundaryRevision:t?.revision??0,mode:e.plan?"partial":"whole",areaName:t?.mode==="partial"?t.areaName:"",vertices:structuredClone(a),saving:!1,error:""}}function vr(e,t){return t.expectedPlanVersion===(e.plan?.planVersion??0)&&t.expectedBoundaryRevision===(e.managementBoundary?.revision??0)}function bd(e,t){if(!vr(e,t))return`<div class="dep-boundary-editor">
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
          <svg data-boundary-canvas viewBox="0 0 1000 1000" preserveAspectRatio="none" tabindex="0" aria-label="管理边界图纸。方向键移动，回车添加顶点。">${fr(t.vertices)}</svg>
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
      <button type="button" class="pacom-btn pacom-btn--primary" data-boundary-save${as(t)?"":" disabled"}>${t.saving?"保存中…":"保存管理边界"}</button>
    </div>
  </div>`}function hd(){const e=new Map;function t(o,s){const r=o.managementBoundary,i=s?e.get(o.id):void 0,p=In(o),h=r?.mode==="partial"?`${r.areaName} · 部分区域${p?" · 待复核":""}`:"整层";return`<section class="pacom-settings-card dep-boundary-panel" data-floor-management-boundary="${n(o.id)}" data-boundary-plan-version="${o.plan?.planVersion??0}" data-boundary-revision="${r?.revision??0}" aria-label="管理边界">
      <div class="dep-boundary-heading">
        <div>
          <h3>管理边界</h3>
          <p class="pacom-row-sub">${n(h)}</p>
        </div>
        ${!i&&s&&o.plan?`<button type="button" class="pacom-btn" data-boundary-open>${p?"复核边界":"设置边界"}</button>`:""}
      </div>
      ${o.plan?"":'<p class="pacom-row-sub">上传楼层图后可设置部分区域。</p>'}
      ${p&&!i?'<p class="pacom-row-sub">图纸已更换，复核前暂停设备与灯点落图。</p>':""}
      ${i?bd(o,i):""}
    </section>`}function a(o,s,r,i){const p=o.querySelector("[data-floor-management-boundary]");if(!p||p.dataset.floorManagementBoundary!==s.id||!r)return;function h(B){p?.isConnected&&(p.outerHTML=t(s,r),a(o,s,r,i),B&&o.querySelector(B)?.focus())}p.querySelector("[data-boundary-open]")?.addEventListener("click",()=>{e.set(s.id,il(s)),h("[data-boundary-mode]")}),p.querySelector("[data-boundary-reset]")?.addEventListener("click",()=>{e.set(s.id,il(s)),h("[data-boundary-mode]")}),p.querySelector("[data-boundary-cancel]")?.addEventListener("click",()=>{e.delete(s.id),h("[data-boundary-open]")});const v=e.get(s.id);if(!v||!vr(s,v))return;const c=v,b=p.querySelector("[data-boundary-canvas]"),S=p.querySelector("[data-boundary-save]"),g=p.querySelector("[data-boundary-undo]"),k=p.querySelector("[data-boundary-count]"),I=p.querySelector("[data-boundary-error]");let f=c.vertices.at(-1)??{x:.5,y:.5},u=!1;function y(){b&&(b.innerHTML=fr(c.vertices,u?f:void 0)),S&&(S.disabled=!as(c)),g&&(g.disabled=!c.vertices.length||c.saving),k&&(k.textContent=`${c.vertices.length} 个顶点`),I&&(I.textContent=c.error,I.hidden=!c.error)}function E(B){c.saving||(c.vertices.length>=bo?c.error=`边界最多可添加 ${bo} 个顶点。`:(c.vertices.push(B),c.error=c.vertices.length>=3&&!Us(c.vertices)?"边线交叉、重合或无法围成有效区域。请撤销上一步或继续调整。":""),y())}p.querySelector("[data-boundary-mode]")?.addEventListener("change",B=>{c.mode=B.currentTarget.value==="whole"?"whole":"partial",c.error="",h("[data-boundary-mode]")}),p.querySelector("[data-boundary-name]")?.addEventListener("input",B=>{c.areaName=B.currentTarget.value,S&&(S.disabled=!as(c))}),p.querySelector("[data-boundary-redraw]")?.addEventListener("click",()=>{c.vertices=[],c.error="",y(),b?.focus()}),g?.addEventListener("click",()=>{c.vertices.pop(),c.error=c.vertices.length>=3&&!Us(c.vertices)?"请继续调整边界顶点。":"",y(),g.disabled&&b?.focus()}),b?.addEventListener("click",B=>{const Y=b.getBoundingClientRect();!Y.width||!Y.height||(f={x:Wo((B.clientX-Y.left)/Y.width),y:Wo((B.clientY-Y.top)/Y.height)},E(f))}),b?.addEventListener("focus",()=>{u=!0,y()}),b?.addEventListener("blur",()=>{u=!1,y()}),b?.addEventListener("keydown",B=>{if(c.saving)return;if(B.key==="Enter"||B.key===" "){B.preventDefault(),E({...f});return}const X={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[B.key];if(!X)return;B.preventDefault();const ae=B.shiftKey?.05:.01;f={x:Wo(f.x+X[0]*ae),y:Wo(f.y+X[1]*ae)},y()}),S?.addEventListener("click",async()=>{if(!as(c))return;c.saving=!0,h();let B;try{B=await i({floorId:s.id,expectedPlanVersion:c.expectedPlanVersion,expectedBoundaryRevision:c.expectedBoundaryRevision,boundary:c.mode==="whole"?{mode:"whole"}:{mode:"partial",areaName:c.areaName.trim(),vertices:structuredClone(c.vertices)}}),e.get(s.id)===c&&e.delete(s.id)}catch(H){c.error=(H instanceof Error?H.message:String(H)).replace(/^\d{3} [A-Z_]+: /,""),c.saving=!1}const Y=o.querySelector("[data-floor-management-boundary]");if(!Y||Y.dataset.floorManagementBoundary!==s.id)return;const X=Number(Y.dataset.boundaryPlanVersion),ae=Number(Y.dataset.boundaryRevision);if(X!==c.expectedPlanVersion||ae!==c.expectedBoundaryRevision&&ae!==B?.managementBoundary?.revision)return;const ee=B??s;Y.outerHTML=t(ee,r),a(o,ee,r,i),o.querySelector(B?"[data-boundary-open]":"[data-boundary-save]")?.focus()})}return{render:t,bind:a}}function ll(e,t){const a=t?`${t}：`:"",{status:o,detail:s}=ga(e);return o==="forbidden"?{state:"forbidden",message:`${a}无权查看设备列表（403）`}:{state:"error",message:`${a}设备列表加载失败：${s}`}}function Ga(e,t,a){return e?t?"":`disabled title="${n(a)}"`:'disabled title="当前角色为只读权限"'}function zs(){return{imageSequence:0,readingImage:!1,saving:!1}}const yd="pacom.web.deployState.v2";function $d(e){try{if(oa.tab){const t=oa.tab.getItem(e);if(t)return JSON.parse(t)}}catch{}return{}}async function wd(e,t,a,o,s,r=new Map){let i=a;const p=qc(t),h=ii(e),v=hd(),c=gd(),b=[yd,t.mode,t.getActiveOrganizationId?.()||i.orgId||"",i.userId].map(encodeURIComponent).join(":"),S=$d(b),g=new URLSearchParams(window.location.hash.split("?")[1]??""),k=g.get("sec"),I=g.get("floor");let f=k?k==="floorplan"||k==="devices"?"device_marking":k==="inventory"?"device_list":k==="groups"?"device_groups":k==="network"||k==="network_topo"?"device_network":k==="connections"?"connections":k==="overview"||k==="acceptance"?"acceptance":"project_config":S.activeNav??"project_config";const u=i.scope.deploymentAccess==="project-directory";u&&(f="project_config");let y=k==="floors"?"floor":k==="buildings"?"building":!k&&S.projectDrill?S.projectDrill:"overview",E=on();const B=Xn();let Y;const X=new Map;for(const[j,q]of Object.entries(S.directories??{}))!q||!["cards","list","map"].includes(q.mode)||typeof q.query!="string"||!["default","name","reverse"].includes(q.sort)||X.set(j,{mode:q.mode,query:q.query,sort:q.sort,selectedId:typeof q.selectedId=="string"?q.selectedId:void 0,scrollTop:Number.isFinite(q.scrollTop)?q.scrollTop:0});let ae=!0,ee,H,oe=!1,ue=!0,Ie=f;const fe=[b,i.orgId??"","created-project"].map(encodeURIComponent).join(":");let xe,Pe=!1,G="";try{const j=JSON.parse(oa.tab.getItem(fe)??"null");typeof j?.id=="string"&&typeof j.name=="string"&&(xe=j)}catch{}let de=xe?{projects:[],buildings:[],floors:[],zones:[]}:await t.getSpatialTree(),D=Na(de,i.scope);function C(j,q){const{scope:ye}=i;if(u||i.role!=="org_admin"||ye.allowedZoneIds?.length)return!1;const Q=new Set(ye.allowedProjectIds),Ue=new Set(ye.allowedBuildingIds),pt=new Set(ye.allowedFloorIds);if(!j&&!q&&de.projects.some(Ze=>!Q.has(Ze.id)))return!1;const gt=de.buildings.filter(Ze=>(!j||Ze.id===j)&&(!q||Ze.projectId===q));if(gt.some(Ze=>!Q.has(Ze.projectId)||!Ue.has(Ze.id)))return!1;const Qe=new Set(gt.map(Ze=>Ze.id));return de.floors.every(Ze=>!Qe.has(Ze.buildingId)||pt.has(Ze.id))}function z(){const j=new Set(D.floors.map(q=>q.id));for(const q of r.keys())(!i.scope.canEditDeployment||!j.has(q))&&r.delete(q)}z();let P=[];const W=new Map;let ve={},qe={};const ot=new Map;let te=[],ce={};const et=()=>({version:0,dirty:!0,lastSyncedAt:null});let Fe=et(),K={};const F=new Map,ge=new Set,We=new Set,le=new Set;let je=[],$e=[],Ge=[],Ve=new Set,Be=[],ze={},N={},U={},T={},we=new Set;const _=new Map;let ne=0,He=!1;const it=g.get("scope"),Xe=Pr()?E.level==="all-projects"?E:{level:"project",projectId:E.projectId}:void 0,ht=it?Sl(it):Xe??S.workScope,$=ht&&ht.level!=="all-projects"&&!D.projects.some(j=>j.id===ht.projectId)?{level:"all-projects"}:ht;E=Wa(D,$,S.activeProjectId);const L=S.reviewScope,O=E.level!=="all-projects"&&L&&L.level!=="all-projects"&&L.projectId===E.projectId;let R=!it&&O?Wa(D,L):E;(f==="connections"||f==="acceptance")&&(E=R),!it&&!I&&f==="project_config"&&!k&&S.projectLocation?.projectId!==(E.level==="all-projects"?"":E.projectId)&&(y="overview");const pe=E.level!=="all-projects"?E.projectId:"",Se=E.level==="building"||E.level==="floor"?E.buildingId:"",De=E.level==="floor"?E.floorId:"",Oe=I?D.floors.find(j=>j.id===I):null,ct=Oe?D.buildings.find(j=>j.id===Oe.buildingId):null,mt=!!(I&&(!ct||!D.projects.some(j=>j.id===ct.projectId)));mt&&(f="project_config",y="overview");let ke=mt?"":ct?.projectId??pe,me=(mt?void 0:ct?.id)??(Se&&D.buildings.some(j=>j.id===Se&&j.projectId===ke)?Se:S.activeBuildingId&&D.buildings.some(j=>j.id===S.activeBuildingId&&j.projectId===ke)?S.activeBuildingId:D.buildings.find(j=>j.projectId===ke)?.id??""),Re=(mt?void 0:Oe?.id)??(De&&D.floors.some(j=>j.id===De&&j.buildingId===me)?De:S.activeFloorId&&D.floors.some(j=>j.id===S.activeFloorId&&j.buildingId===me)&&y==="floor"&&f==="project_config"?S.activeFloorId:"");Oe&&ct&&!mt&&(E={level:"floor",projectId:ct.projectId,buildingId:ct.id,floorId:Oe.id},(f==="connections"||f==="acceptance")&&(R=E)),!mt&&typeof history<"u"&&history.state?.deploymentScopeRoute===window.location.hash&&an(E);let ft="all",yt="",Jt=S.projectLocation;const Ot=new Map;let Kt,Ft,Ut=!1,Qt=!1,Ia=!1,qa=!1,Rt=g.get("tab")==="docs"?"docs":"zones",Vt=null,Aa="device",Ua="",la="",ln="all",It=!1,Pt=!1,ea="binding",bt=null,Mt=null;const Z=new Map;let se=!1,ie=!1,re=1,m=0,w=0,M=g.get("tab")==="topology"?"topology":"list",J="",be=null,Ee="",Te="all",Ke="all",Je="mesh",st=[],Ye=g.get("tab")==="topology"?"topology":"list",Le="",tt="all",at=null,wt=null,rn=null,ua=!1,Qn=g.get("tab")==="history"?"history":"checks",di="all",da=null,Bt="",Zt=null,jn=!xe&&g.get("new")==="project"&&i.scope.canEditDeployment&&p.spatial;if(g.has("new")){const j=new URL(window.location.href);g.delete("new");const q=g.toString();j.hash="deployment"+(q?"?"+q:""),history.replaceState(history.state,"",j)}let cn=jn?Ds():void 0,En;jn&&(f="project_config",y="overview");let Ct=zs(),eo=!1,Eo=!1,Ma=null,Va=null,Lo=!1,hs=null,dn=!1,to=!1,ma=[],pn=!1,ao=[];const no=S.markingOrigin;if(f==="device_marking"&&(!k||I===S.activeFloorId)&&no?.userId===i.userId&&no.orgId===t.getActiveOrganizationId?.()&&no.level==="floor"&&no.projectId===ke){const j=Vo(D,no,ke),q=D.floors.find(ye=>ye.id===j.floorId&&i.scope.allowedFloorIds.includes(ye.id));q&&(Zt={nav:"project_config",label:`${q.name} 配置`,projectOrigin:j})}let oo=null,Fa=new Set,Ln=null,Co=!1,Gt=null,so=null,Cn=null,un=!1,io="",ys=0,$s,qo;const Ao=new Set,qn=new Set;let _t=null,An=!1,lo="",Mo=null,aa=null,_a=null,St="",na="",mn,Ha=null;function Yt(j){na="",Ha=null,f==="device_marking"?(la=j,St=""):(St=j,la="")}function kt(j,q=null){St="",la="",na=ia(j),Ha=q}let Dt=!1,ws;function pi(){if(f==="project_config"&&(Jt=ke?Vo(D,{level:y,projectId:ke,buildingId:me,floorId:Re},ke):void 0),e.isConnected&&window.location.hash.split("?")[0]==="#deployment"&&typeof history<"u"){const j={project_config:y==="building"?"buildings":y==="floor"?"floors":"projects",device_marking:"floorplan",device_list:"inventory",device_groups:"groups",device_network:"network",connections:"connections",acceptance:"acceptance"},q=new URLSearchParams({sec:j[f]});E.level==="floor"?q.set("floor",E.floorId):q.set("scope",ca(E)),y==="floor"&&f==="project_config"&&Rt==="docs"&&q.set("tab","docs"),(f==="device_list"&&M==="topology"||f==="connections"&&Ye==="topology")&&q.set("tab","topology"),f==="acceptance"&&Qn==="history"&&q.set("tab","history");const ye="#deployment?"+q;ye!==ws&&ye!==window.location.hash&&(ws?history.pushState({...history.state,deploymentScopeRoute:ye},"",ye):history.replaceState(history.state,"",ye)),ws=ye}try{oa.tab&&oa.tab.setItem(b,JSON.stringify({directories:Object.fromEntries(X),activeNav:f,projectDrill:y,activeProjectId:ke,activeBuildingId:me,activeFloorId:Re,projectLocation:Jt,workScope:E,reviewScope:R,markingOrigin:f==="device_marking"&&Zt?.projectOrigin?{...Zt.projectOrigin,userId:i.userId,orgId:t.getActiveOrganizationId?.()}:void 0}))}catch{}}function pa(j){if(!j){Mt=null;return}const q=Z.get(j.id);if(q){Mt={...q.draft};return}const ye=P.filter(Q=>Q.category==="gateway");Mt={deviceId:j.id,gatewayId:j.hardwareBinding?.gatewayId??(j.category==="gateway"?j.id:ye[0]?.id??""),protocol:j.hardwareBinding?.protocol??Js[0],networkAddress:j.hardwareBinding?.networkAddress??"",portOrChannel:j.hardwareBinding?.portOrChannel??"",modbusUnitId:String(j.hardwareBinding?.modbusUnitId??""),physicalInstalled:j.physicalInstalled}}function ha(j){return[...D.floors.filter(q=>q.buildingId===j)].sort((q,ye)=>Uo(ye.name)-Uo(q.name))}function Ss(j){if(!j)return"未分配功能区";const q=D.zones.find(Q=>Q.id===j);if(!q)return j;const ye=D.floors.find(Q=>Q.id===q.floorId);return ye?q.name.replace(new RegExp(`^${ye.name}\\s*`,"i"),""):q.name}function ui(){(e.querySelector("[data-open-batch-modal]")??e.querySelector("[data-toggle-l2-more], [data-project-building-more], [data-bld-more]"))?.focus()}function Fo(){aa&&(eo||Va)?aa=null:vt()}function vt(){if(!(pn||Ct.saving)){if(_t){const j=_t.batch.id;queueMicrotask(()=>e.querySelector(`[data-open-snapshot="${CSS.escape(j)}"]`)?.focus({preventScroll:!0}))}dn&&(ma=[],ao=[],queueMicrotask(ui)),Bt="",jn=!1,cn=void 0,Ct=zs(),eo=!1,Eo=!1,Ma=null,Va=null,Lo=!1,hs=null,dn=!1,oo=null,Ln=null,Co=!1,Gt=null,so=null,Cn=null,un=!1,ys++,$s=void 0,_t=null,An=!1,lo="",Mo=null,aa=null}}function br(){return!!(jn||eo||Eo||Va||Lo||dn||oo||Ln||Co||Gt||so||un||_t||Mo||aa)}function _o(){if(f==="connections"||f==="acceptance"){E=R=Wa(D,R,ke);return}if(f==="project_config"){if(!ke){E={level:"all-projects"},y="overview";return}const j=Vo(D,{level:y,projectId:ke,buildingId:me,floorId:Re},ke);j.level==="floor"?E={level:"floor",projectId:j.projectId,buildingId:j.buildingId,floorId:j.floorId}:j.level==="building"?E={level:"building",projectId:j.projectId,buildingId:j.buildingId}:E=Wa(D,void 0,j.projectId)}else E=Wa(D,E,ke)}function ya(j){const q=D.floors.find(Ue=>Ue.id===j);if(!q)return;Re&&Re!==q.id&&(bt?_.set(Re,{selectedId:bt,drawerOpen:Pt,drawerTab:ea}):_.delete(Re)),Re=q.id,me=q.buildingId;const ye=D.buildings.find(Ue=>Ue.id===q.buildingId);ye&&(ke=ye.projectId,E={level:"floor",projectId:ye.projectId,buildingId:ye.id,floorId:q.id});const Q=_.get(q.id);Q?(bt=Q.selectedId,Pt=Q.drawerOpen,ea=Q.drawerTab):(bt=null,Pt=!1),ie=!1,Vt=null,re=1,m=0,w=0}function ro(){if(f!=="project_config")return;const j=y==="building"?me:y==="overview"?ke||"all":"",q=e.querySelector("#deployment-content");if(j&&q){Ot.set(j,q.scrollTop);const ye=X.get(ca(E));ye&&(ye.scrollTop=q.scrollTop)}}function mi(j){if(!j&&E.level==="all-projects"){ke=me=Re="",y="overview";return}const q=Vo(D,j,ke);ke=q.projectId,me=q.buildingId??"",Re=q.floorId??"",y=q.level,Ft=q.level==="floor"?{selector:"[data-jump-floor-marking]"}:q.level==="building"?{selector:"[data-project-location-current]",scrollTop:Ot.get(me)}:{selector:"[data-project-config-heading]",scrollTop:Ot.get(ke)}}async function qt(){if(u)return;const j=++ne,q=Re;if(!q){P=[],te=[],ce={},Fe=et(),je=[],$e=[];return}let ye=null;const Q=[],Ue=(_e,$t)=>{const{status:Lt,detail:wa}=ga($t);Q.push(Lt==="forbidden"?`无权查看${_e}（403）`:`${_e}加载失败：${wa}`)},[pt,gt,Qe,Ze,lt,dt,Et,jt]=await Promise.all([t.getFloorDevices(q).catch(_e=>(ye=_e,null)),t.listLightMarkers?t.listLightMarkers(q).catch(_e=>(Ue("照明灯点",_e),[])):Promise.resolve([]),t.listMeshRoles?t.listMeshRoles(q).catch(_e=>(Ue("Mesh 角色",_e),{})):Promise.resolve({}),t.getEdgeSyncState?t.getEdgeSyncState(q).catch(_e=>(Ue("边缘同步",_e),et())):Promise.resolve(et()),t.listDeviceGroups?t.listDeviceGroups(q).catch(_e=>(Ue("设备分组",_e),[])):Promise.resolve([]),t.listFloorDocs?t.listFloorDocs(q).catch(_e=>(Ue("工程资料",_e),[])):Promise.resolve([]),t.getFloorFttRecord?t.getFloorFttRecord(q).catch(_e=>(Ue("全层自检",_e),null)):Promise.resolve(null),t.getFloorCurrentSignature?t.getFloorCurrentSignature(q).catch(_e=>(Ue("配置版本",_e),"")):Promise.resolve("")]);if(j!==ne||q!==Re)return;if(ye!==null){const _e=ll(ye,Oa(D,q,!0));P=[],W.delete(q),qe[q]=_e,kt(_e.message??"设备列表加载失败")}else P=ka(pt??[],q,i.scope),W.set(q,P),qe[q]={state:"loaded"},Q.length>0&&kt(Q.join("；"));const Ne=new Set(P.map(_e=>_e.id));if(te=gt.filter(_e=>Ne.has(_e.deviceId)&&_e.floorId===q),ce=Object.fromEntries(Object.entries(Qe).filter(([_e])=>Ne.has(_e))),Fe=Ze,K[q]=Ze,je=lt.filter(_e=>_e.floorId===q).map(_e=>({..._e,deviceIds:_e.deviceIds.filter($t=>Ne.has($t))})).filter(_e=>!i.scope.allowedZoneIds?.length||_e.deviceIds.length>0),$e=dt,jt?N[q]=jt:delete N[q],Et?T[q]=Et:delete T[q],F.clear(),t.getDeviceParams){const _e=t.getDeviceParams.bind(t);await Promise.all(P.map(async $t=>{try{if(!jt)throw new Error("尚未读到楼层配置版本，请重新读取。");const Lt=await _e($t.id);if(!nd(Lt))throw new Error("参数响应格式无效");j===ne&&F.set($t.id,{state:"loaded",values:Lt,signature:jt})}catch(Lt){j===ne&&F.set($t.id,{state:"error",message:"设备参数读取失败。"+ia(Lt)})}}))}if(j!==ne||q!==Re)return;bt&&!P.some(_e=>_e.id===bt)&&(bt=null,Pt=!1,se=!1,Mt=null);const rt=P.find(_e=>_e.id===bt);(!Mt||Mt.deviceId!==rt?.id)&&pa(rt)}let Do=0,xs=0;async function fn(){if(u)return;const j=++xs,q=E.level==="all-projects"?D.projects.map(Q=>Q.id):[E.projectId].filter(Boolean),ye=await Promise.allSettled(q.map(Q=>t.listConnections(Q)));j===xs&&(Ge=[],Ve=new Set,ye.forEach((Q,Ue)=>{const pt=q[Ue];Q.status==="fulfilled"?Ge.push(...Q.value.filter(gt=>gt.projectId===pt)):Ve.add(pt)}))}async function ja(){if(u)return;const j=++Do,q=E,ye=ms(D,q),Q=ye.flatMap(Ne=>ha(Ne.id)).filter(Ne=>q.level!=="floor"||Ne.id===q.floorId),Ue=f==="acceptance"||q.level==="floor",pt=f==="device_groups"&&q.level!=="floor",gt=new Map;async function Qe(Ne,rt,_e){try{return await _e}catch($t){const Lt=gt.get(Ne)??[];Lt.push(rt+"读取失败。"+ia($t)),gt.set(Ne,Lt);return}}const Ze=await Promise.all(ye.map(async Ne=>{const[rt,_e,$t]=await Promise.all([Qe(Ne.id,"图纸变更",t.listPlanChangeAlerts?.(Ne.id)),Ue?Qe(Ne.id,"本期范围",t.listDeferredFloorIds?.(Ne.id)):void 0,Ue&&!i.scope.allowedZoneIds?.length?Qe(Ne.id,"交付证据",t.listDeliverySnapshotMeta?.(Ne.id)):void 0]);return{alerts:rt,deferred:_e??[],evidence:$t}})),lt=async Ne=>{let rt=null;const[_e,$t,Lt,wa,ta,Da]=await Promise.all([t.getFloorDevices(Ne.id).catch(qs=>(rt=qs,null)),Ue?Qe(Ne.id,"边缘同步",t.getEdgeSyncState?.(Ne.id)):void 0,Ue?Qe(Ne.id,"全层自检",t.getFloorFttRecord?.(Ne.id)):void 0,Ue&&Ka(D,i.scope,Ne.id)?Qe(Ne.id,"交付批次",t.listDeliveryBatches(Ne.id)):void 0,Ue?Qe(Ne.id,"配置版本",t.getFloorCurrentSignature?.(Ne.id)):void 0,pt?Qe(Ne.id,"设备分组",t.listDeviceGroups?.(Ne.id)):void 0]);return{id:Ne.id,devices:_e,deviceError:rt,sync:$t,ftt:Lt,deliveries:wa??[],signature:ta,floorGroups:Da}},dt=[];for(let Ne=0;Ne<Q.length;Ne+=4){if(j!==Do)return;dt.push(...await Promise.all(Q.slice(Ne,Ne+4).map(lt)))}if(j!==Do)return;ot.clear(),W.clear(),qe={},K={},T={},U={},we=new Set,ze={},N={};const Et=new Map;for(const Ne of Ze){Object.assign(U,Ne.alerts),Object.assign(ze,Ne.evidence);for(const rt of Ne.deferred)we.add(rt)}ve={};const jt=[];for(const Ne of Q){const rt=[...gt.get(Ne.buildingId)??[],...gt.get(Ne.id)??[]];rt.length&&(ve[Ne.id]=rt.join("；"),jt.push(Oa(D,Ne.id,!0)+"："+ve[Ne.id]))}for(const Ne of dt){if(Ne.deviceError!==null||Ne.devices===null){const rt=ll(Ne.deviceError,Oa(D,Ne.id,!0));qe[Ne.id]=rt,jt.push(rt.message??"设备列表加载失败")}else W.set(Ne.id,ka(Ne.devices,Ne.id,i.scope)),qe[Ne.id]={state:"loaded"};Ne.floorGroups&&ot.set(Ne.id,Ne.floorGroups.length),Ne.sync&&(K[Ne.id]=Ne.sync),Ne.ftt&&(T[Ne.id]=Ne.ftt),Ne.signature&&(N[Ne.id]=Ne.signature);for(const rt of Ne.deliveries)rt.floorId===Ne.id&&Et.set(rt.id,rt)}jt.length>0&&kt(jt.join("；")),Be=[...Et.values()].sort((Ne,rt)=>rt.frozenAt.localeCompare(Ne.frozenAt))}async function Wt(j,q,ye=!1,Q=!1){na="",Ha=null;const Ue=q||Q?await t.getSession():await t.getSession().catch(()=>null);if((q||Q)&&!Ue)throw Error("当前机构授权尚未同步");if(Ue&&(Ue.userId!==i.userId||Ue.orgId!==i.orgId))throw Error("当前机构或会话已切换，请重新进入项目配置");const pt=await t.getSpatialTree(),gt=Na(pt,(Ue??i).scope);if(q&&!gt.projects.some(Qe=>Qe.id===q.id))throw Error("当前授权空间尚未返回新项目");if(Ue&&(i=Ue,(q||j||ye||Q)&&s?.(Ue)),de=pt,D=gt,z(),q?(f="project_config",y="overview",ke=q.id,me=Re="",E=R=an({level:"project",projectId:q.id}),St=`已创建项目「${q.name}」。`,Ft={selector:"[data-open-new-bld]"}):Q&&(ke=me=Re="",E=an({level:"all-projects"}),f="project_config",y="overview",St="",Ft={selector:D.projects.length?".pacom-path-trigger":"[data-open-new-proj]"}),j?.kind==="project")ke=D.projects[Math.min(j.index,D.projects.length-1)]?.id??"",Ft={selector:ke?".pacom-path-trigger":"[data-open-new-proj]"};else if(j?.kind==="building"){const Qe=D.buildings.filter(lt=>lt.projectId===ke),Ze=Qe[Math.min(j.index,Qe.length-1)];Ft={selector:Ze?`[data-drill-building="${CSS.escape(Ze.id)}"]`:"[data-open-new-bld]"}}if(D.projects.length===0)ke="",me="",Re="",y="overview";else{ke&&!D.projects.some(lt=>lt.id===ke)&&(ke="",y="overview");const Qe=D.buildings.filter(lt=>lt.projectId===ke);Qe.some(lt=>lt.id===me)||(me=Qe[0]?.id??"",y!=="overview"&&(y="overview"),Re=""),(me?ha(me):[]).some(lt=>lt.id===Re)||(Re="",y==="floor"&&(y=me?"building":"overview"))}if(_o(),await Promise.all([fn(),ja()]),await qt(),j&&(mn=void 0),q||Q){xe=void 0;try{oa.tab.removeItem(fe)}catch{}}V()}async function To(j,q=!1){if(!Pe){Pe=!0,xe={id:j.id,name:j.name},G="正在读取当前机构的授权项目…";try{oa.tab.setItem(fe,JSON.stringify(xe))}catch{}V();try{await Wt(void 0,q?void 0:j,!1,q)}catch{if(!e.isConnected)return;G=q?"暂时无法读取可访问项目，请重试。":"尚未读到该项目的最新授权清单。"}finally{Pe=!1,e.isConnected&&xe&&(St="",Ft={selector:"[data-reload-created]"},V())}}}async function ks(j){try{await Wt(j)}catch{if(!e.isConnected)return;mn=j,Ft={selector:"[data-reload-after-deletion]"},V()}}const Is=j=>{if(!document.body.contains(e)){document.removeEventListener("keydown",Is),document.removeEventListener("click",zo),Po?.(),h.destroy();return}if(!(j.isComposing||j.keyCode===229)){if(j.key==="Escape"){const q=e.querySelector(".dep-action-popover:popover-open");if(q){j.preventDefault(),q.hidePopover(),e.querySelector(`[popovertarget="${CSS.escape(q.id)}"]`)?.focus();return}if(e.querySelector("dialog:modal")&&j.preventDefault(),Ct.saving)return;_a?(_a=null,V()):br()?(Fo(),V()):ua||wt||Ut?(ua=!1,wt=null,Ut=!1,V()):oe?(oe=!1,V(),e.querySelector(".pacom-path-trigger")?.focus()):ie?(ie=!1,V()):Pt&&xi();return}Gc(j,e)}},zo=j=>{if(!document.body.contains(e)){document.removeEventListener("click",zo);return}const q=j.target;ua&&!q?.closest(".dep-more-wrap")&&(ua=!1,V()),wt&&!q?.closest(".dep-conn-ops")&&(wt=null,V()),Ut&&!q?.closest(".dep-l2-more-wrap")&&(Ut=!1,V()),oe&&!q?.closest('[data-role="global-space-wrap"]')&&(oe=!1,V())};function Ro(){const j=e.querySelector('[data-role="dep-viewport"]');j&&(j.style.transform=`translate(${m}px, ${w}px) scale(${re})`);const q=e.querySelector('[data-role="dep-zoom-label"]');q&&(q.textContent=`${Math.round(re*100)}%`)}let vn,js=!1;function gn(j){return j.kind==="connection_probe"?f==="connections"&&Nn(Ge,E,i.scope).some(q=>q.id===j.objectId&&q.projectId===j.projectId):j.kind==="floor_test"&&f==="acceptance"?wn($a()).some(q=>q.id===j.floorId):ke===j.projectId&&Re===j.floorId}async function Mn(j,q,ye,Q,Ue=!1){if(js||!i.scope.canEditDeployment||!t.runDeploymentDiagnostic)return;const pt=j==="connection_probe"?Nn(Ge,E,i.scope).find(Ze=>Ze.id===q):void 0;if(j==="connection_probe"&&!pt)return;const gt=pt?.projectId??D.buildings.find(Ze=>Ze.id===D.floors.find(lt=>lt.id===Q)?.buildingId)?.projectId;if(!gt||!i.scope.allowedProjectIds.includes(gt)||Q&&!i.scope.allowedFloorIds.includes(Q))return;const Qe=Ue?vn?.request:{requestId:crypto.randomUUID(),kind:j,objectId:q,projectId:gt,floorId:Q,deviceIds:ye};if(!(!Qe||!gn(Qe))){js=!0,Ue||(vn=void 0),na="",St="",V();try{if(j==="floor_test"&&(!Q||!Ka(D,i.scope,Q)))throw new Error("全层自检需要完整楼层权限。");if(j==="floor_test"&&Q&&!Ue&&(Qe.configSignature=await t.getFloorCurrentSignature?.(Q),!Qe.configSignature))throw new Error("尚未读取楼层配置版本，请重新读取后再自检。");if(Dt||!gn(Qe))return;const Ze=Ue&&t.getDeploymentDiagnostic?await t.getDeploymentDiagnostic(Qe.requestId,Qe):await t.runDeploymentDiagnostic(Qe),lt=ql(Qe,Ze,t.mode);if(gn(Qe)){vn={request:Qe,receipt:Ze};const Et=`${t.mode==="demo"?"演示回执":"设备回执"}：${lt.confirmed} 已确认、${lt.waiting} 待回读、${lt.failed} 失败。`;lt.failed?kt(Et):Yt(Et)}if(j==="floor_test"&&Q&&lt.total&&lt.confirmed===lt.total&&t.recordFloorFttPass){if(Dt||!gn(Qe))return;const dt=Qe.configSignature,Et=await t.getFloorCurrentSignature?.(Q);if(!Et||!dt)throw new Error("尚未读到本次自检的配置版本，请重新读取后再试。");if(Dt||!gn(Qe))return;if(dt!==Et)throw new Error("楼层配置已变化，请重新发起全层自检");const jt=await t.recordFloorFttPass(Q,lt.total,{requestId:Qe.requestId,configSignature:dt});(wn($a()).some(Ne=>Ne.id===Q)||Re===Q)&&(T[Q]=jt)}}catch(Ze){gn(Qe)&&kt(`未取得有效设备回执。${ia(Ze)}`)}finally{js=!1,V()}}}function fi(j){Mn("device_test",j.id,[j.id],j.floorId)}async function vi(j){const q=W.get(j)??[],ye=Gn($a(),j);if(ye.deferred||ye.blockers.some(Q=>!Q.includes("FTT"))||!q.length||K[j]?.dirty||q.some(Q=>!Q.planPoint||!Q.physicalInstalled||!Q.hardwareBinding||Q.connectivity!=="online")){kt("请先完成本层标记、绑定、现场复核、入网与配置同步。"),V();return}await Mn("floor_test",j,q.map(Q=>Q.id),j)}function hr(){const j=P.filter(nn),q=[],ye=j.filter(dt=>dt.connectivity==="offline"),Q=j.filter(ai),Ue=j.filter(dt=>dt.connectivity==="online"),pt=j.filter(dt=>!dt.planPoint),gt=j.filter(dt=>ce[dt.id]?.proxy).length,Qe=j.filter(dt=>ce[dt.id]?.relay).length,Ze=j.length?Qe/j.length:0;j.length===0?q.push({level:"warn",title:"本层暂无蓝牙 Mesh 无线节点",detail:"可在「设备标记」中新增网关、传感器或照明面板。"}):(ye.length>0&&ye.forEach(dt=>q.push({level:"fail",title:`无线节点不可达：${dt.name}`,detail:"建议核查供电及网关距离，必要时在遮挡拐角处增设中继器。",deviceId:dt.id})),Q.length>0&&q.push({level:"warn",title:`尚有 ${Q.length} 台无线节点待绑定入网`,detail:`${Q.map(dt=>dt.name).join("、")} 尚未完成硬件绑定，无法参与组网同步与心跳探测。`,deviceId:Q[0]?.id}),ye.length===0&&Q.length===0&&Ue.length>0&&q.push({level:"ok",title:"蓝牙 Mesh 节点全部在线可达",detail:`${Ue.length} 台已绑定无线节点均正常响应心跳。`})),j.length>0&&gt<1?q.push({level:"warn",title:"缺少代理节点（Proxy）",detail:"建议每层至少开启 1–3 个传感器的 Proxy 功能，便于移动端就近入网。"}):gt>0&&q.push({level:"ok",title:`代理节点配置合理（${gt} 个）`,detail:"满足现场移动端多区域快速接入要求。"}),Ze>.25&&j.length>=4&&q.push({level:"warn",title:`中继比例偏高（${Math.round(Ze*100)}%）`,detail:"建议将 Relay 中继控制在总节点 10% 左右，避免广播风暴。"}),pt.length>0&&q.push({level:"warn",title:`尚有 ${pt.length} 台无线节点未完成设备标记`,detail:"请前往「设备标记」补齐平面坐标以便现场施工定位。"}),st=q;const lt=q.filter(dt=>dt.level!=="ok").length;Yt(`已完成无线蓝牙 Mesh 网络体检（检测 ${j.length} 台节点，在线 ${Ue.length} 台，待处理 ${lt} 项）。`),V()}function yr(){const j=$a(),q=Ze=>Oa(D,Ze,!0);if(f==="acceptance"){if(wn(j).some(rt=>ve[rt.id])||i.scope.allowedZoneIds?.length){kt("完整交付清单需要完整楼层权限及已核实的本期范围和交付证据。"),V();return}const Ze=wn(j).filter(rt=>!j.deferredFloorIds.has(rt.id)),lt=Ze.filter(rt=>qe[rt.id]&&qe[rt.id].state!=="loaded");if(lt.length>0){const rt=lt.map(_e=>qe[_e.id]?.message??`${q(_e.id)}：设备读取失败`).join("；");kt(`存在未成功读取设备的楼层，完整交付清单需等全部楼层数据齐全后再导出（${rt}）。`),V();return}const dt=[`[楼层部署汇总 - ${Ki(j)}]`,["楼层","本期范围","底图状态","设备标记","绑定与物理复核","在线入网","边缘同步","自检FTT","当前交付状态","当前有效版本","阻止项"].join(","),...Ze.map(rt=>{const _e=Gn(j,rt.id),$t=Ql(j,rt.id,_e);return[q(rt.id),_e.deferred?"本期不纳入（暂缓）":"纳入本期",_e.planAlert?"换图待核对":_e.hasPlan?`已就绪(v${rt.plan?.planVersion??1})`:"待传底图",`${_e.placedCount}/${_e.deviceCount}`,`${_e.boundVerifiedCount}/${_e.deviceCount}`,`${_e.onlineCount}/${_e.deviceCount}`,_e.deferred?"本期不纳入":_e.deviceCount===0?"未部署":_e.syncDirty?"待同步":"已同步",_e.deferred?"不适用":_e.deviceCount===0?"未部署":_e.fttRecord?"已通过":"未自检",$t.label,$t.currentVersionTag||"—",_e.blockers.join(" / ")||"无"].map(va).join(",")}),"","[本期设备部署明细]",["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),...Ze.flatMap(rt=>(W.get(rt.id)??[]).map(_e=>[q(rt.id),_e.name,_e.category,Ss(_e.logicalZoneId),_e.planPoint?`${Math.round(_e.planPoint.x*100)}%/${Math.round(_e.planPoint.y*100)}%`:"未标记",_e.hardwareBinding?`${_e.hardwareBinding.protocol} ${_e.hardwareBinding.networkAddress}`:"未绑定",_e.physicalInstalled?"已复核":"待复核",ba(_e.connectivity,!!_e.hardwareBinding).label].map(va).join(","))),"","[交付冻结与阶段留档记录]",["版本标签","所属楼层","核验进度","原始动作状态","当前有效性","所属楼层当前有效版本","记录人","签收/退回人","时间","备注"].join(","),...Be.filter(rt=>Ze.some(_e=>_e.id===rt.floorId)).map(rt=>{const _e=en(j,rt),$t=ze[rt.id],Lt=$t?.signedOffBy?`签收:${$t.signedOffBy}`:$t?.rejectedBy?`退回:${$t.rejectedBy}`:"—";return[rt.versionTag,q(rt.floorId),`${rt.verifiedCount}/${rt.deviceCount}`,_e.actionLabel,_e.validityLabel,_e.latestEffectiveVersion,rt.frozenBy,Lt,rt.frozenAt,rt.note??""].map(va).join(",")})],Et=new Blob([`\uFEFF${dt.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),jt=URL.createObjectURL(Et),Ne=document.createElement("a");Ne.href=jt,Ne.download=`pacom-deployment-checklist-${Ki(j).replaceAll(" / ","-")}.csv`,Ne.click(),URL.revokeObjectURL(jt);return}const ye=f==="device_list"?Cl(j):P,Q=(f==="device_list"&&E.level!=="floor"?Object.entries(qe):Re&&qe[Re]?[[Re,qe[Re]]]:[]).filter(([,Ze])=>Ze.state!=="loaded");if(Q.length>0&&ye.length===0){kt(`当前范围设备列表读取失败或无权查看，无法导出：${Q.map(([,Ze])=>Ze.message).filter(Boolean).join("；")}`),V();return}const Ue=[["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),...ye.map(Ze=>[Oa(D,Ze.floorId,!0),Ze.name,Ze.category,Ss(Ze.logicalZoneId),Ze.planPoint?`${Math.round(Ze.planPoint.x*100)}%/${Math.round(Ze.planPoint.y*100)}%`:"未标记",Ze.hardwareBinding?`${Ze.hardwareBinding.protocol} ${Ze.hardwareBinding.networkAddress}`:"未绑定",Ze.physicalInstalled?"已复核":"待复核",ba(Ze.connectivity,!!Ze.hardwareBinding).label].map(va).join(",")),...Q.length>0?["","[缺失楼层说明（以下楼层未能成功读取设备，当前导出文件不含其明细）]",["楼层","状态","原因"].join(","),...Q.map(([Ze,lt])=>[q(Ze),lt.state==="forbidden"?"无权查看（403）":"读取失败",lt.message??""].map(va).join(","))]:[]],pt=new Blob([`\uFEFF${Ue.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),gt=URL.createObjectURL(pt),Qe=document.createElement("a");Qe.href=gt,Qe.download="pacom-device-list.csv",Qe.click(),URL.revokeObjectURL(gt),Q.length>0&&(kt(`已导出已成功读取的设备，但以下楼层缺失并已在文件末尾标注：${Q.map(([Ze])=>q(Ze)).join("、")}`),V())}async function $r(j){const q=D.buildings.find(Q=>Q.id===j);if(!q||!t.upsertFloor)return 0;if(!i.scope.canEditDeployment||!C(q.id)||q.managedFloorMode!=="whole")throw Error("需拥有完整的楼层清单后才能补齐规划楼层。");const ye=gs(q,ha(q.id));for(const Q of ye)await t.upsertFloor({buildingId:q.id,kind:Q.kind,level:Q.level,name:Q.name,expectedBuildingPlan:{aboveFloors:q.aboveFloors,belowFloors:q.belowFloors,hasRoof:q.hasRoof}});return ye.length}function wr(j,q){const ye=en($a(),j,q),Q=[`[PACOM Station 单批交付快照 - ${j.versionTag}]`,["版本标签","原始动作状态","当前有效性","所属楼层当前有效版本","所属楼层","底图版本","边缘基线","核验进度","冻结人","冻结时间","签收人","签收时间","退回人","退回原因","备注"].join(","),[j.versionTag,ye.actionLabel,ye.validityLabel,ye.latestEffectiveVersion,q.floorName,q.planVersion>0?`v${q.planVersion}`:"无底图",`v${q.edgeSyncVersion}`,`${j.verifiedCount}/${j.deviceCount}`,j.frozenBy,j.frozenAt,q.signedOffBy??"—",q.signedOffAt??"—",q.rejectedBy??"—",q.rejectReason??"—",q.signOffNote??j.note??""].map(va).join(","),"","[逐设备核验快照]",...q.snapshotSource==="legacy_missing"?[va("说明：历史种子基线不含冻结时刻的原始逐设备明细，不以当前实时设备冒充。")]:[["设备名称","类别","功能区","图上坐标","上游网关","硬件绑定协议与地址","端口/回路","自治参数摘要","物理复核","连通状态"].join(","),...q.devices.map(Qe=>[Qe.name,Qe.category,Qe.zoneLabel,Qe.placed&&Qe.planX!==void 0&&Qe.planY!==void 0?`${Math.round(Qe.planX*100)}%/${Math.round(Qe.planY*100)}%`:Qe.placed?"已标记":"未标记",Qe.gatewayName??"—",Qe.bound?`${(Qe.protocol??"").toUpperCase()} ${Qe.address??""}`:"未绑定",Qe.portOrChannel??"—",Qe.paramsSummary??"默认参数",Qe.physicalInstalled?"已复核":"待复核",ba(Qe.connectivity,Qe.bound).label].map(va).join(","))]],Ue=new Blob([`\uFEFF${Q.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),pt=URL.createObjectURL(Ue),gt=document.createElement("a");gt.href=pt,gt.download=`pacom-snapshot-${j.versionTag}.csv`,gt.click(),URL.revokeObjectURL(pt)}function gi(){return E.level==="all-projects"?Ve.size:Number(Ve.has(E.projectId))}function Sr(){const j=Nn(Ge,E,i.scope).filter(cs).length,q=gi(),Q=(j?`当前范围有 ${j} 条通信降级或断开的通道，打开可查看异常通道。`:"")+(q?`${q} 个项目的通道未能读取。`:""),Ue=(pt,gt,Qe,Ze)=>`
      <button type="button" class="pacom-unified-item" aria-current="${f===pt}" data-dep-nav="${pt}" ${Ze&&Qe?`data-info-hint="${n(Ze)}"`:""}>
        ${gt?Ae(gt,16):""}
        <span>${Tn[pt].title}</span>
        ${Qe?`<span class="dep-nav-meta" aria-hidden="true"><span class="dep-nav-pip dep-nav-pip--${Qe}"></span></span>`:""}
      </button>`;return`
      <nav class="pacom-unified-rail" aria-label="系统部署菜单" ${mn||xe?'inert aria-disabled="true"':""}>
        ${Ue("project_config","layers")}
        ${u?"":`<div class="dep-device-menu">
          <div class="dep-device-parent">
            <button type="button" class="pacom-unified-item" data-device-entry aria-current="${f.startsWith("device_")&&!ue}"><span>设备部署</span></button>
            <button type="button" class="dep-menu-disclosure" data-device-disclosure aria-expanded="${ue}" aria-controls="dep-device-children" aria-label="${ue?"收起":"展开"}设备部署子菜单">${Ae("network",16)}${Ae("chevron-down",16)}</button>
          </div>
          <div class="dep-device-children" id="dep-device-children" ${ue?"":"hidden"}>
            ${Ue("device_marking")}
            ${Ue("device_list")}
            ${Ue("device_groups")}
            ${Ue("device_network",void 0,Re&&E.level==="floor"&&Fe.dirty?"warn":void 0,"当前层有未同步的配置变更")}
          </div>
        </div>
        ${Ue("connections","plug",j?"crit":q?"warn":void 0,Q)}
        ${Ue("acceptance","clipboard-check")}`}
      </nav>
    `}function bi(j){if(D.projects.length===0)return"";if(f==="project_config"){if(y!=="overview")return"";const q=Ga(j,p.spatial,"待后端空间建档接口对接");return j?`<button type="button" class="pacom-btn" data-open-new-proj="1" ${q}>${Ae("plus",16)} 创建项目</button>`:""}if(f.startsWith("device_")&&E.level!=="floor"){const q=f==="device_list"?'<button type="button" class="pacom-btn" data-export-inv>导出当前结果</button>':"";if(f==="device_network")return"";const ye=f==="device_groups",Q=wn($a()).length?Ga(j,ye?p.deviceGroups:p.createDevice,"服务暂不支持此操作"):'disabled title="请先添加楼层"';return q+'<button type="button" class="pacom-btn pacom-btn--primary" data-pick-target="'+(ye?"group":"device")+'" '+Q+">"+(ye?"+ 新建分组":"+ 新增设备")+"</button>"}if(f==="device_marking")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出标记表</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${Ga(j,p.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if(f==="device_list")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出当前结果</button>
        <button type="button" class="pacom-btn" data-batch-ftt="1" ${!j||P.length===0?`disabled title="${j?qe[Re]?.state!=="loaded"?n(qe[Re]?.message??"设备数据未读取"):"本层暂无设备":"当前角色为只读权限"}"`:""}>全层自检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${Ga(j,p.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if(f==="device_groups")return`<button type="button" class="pacom-btn pacom-btn--primary" data-open-new-group="1" ${Ga(j,p.deviceGroups,"待后端设备分组接口对接")}>+ 新建分组</button>`;if(f==="device_network")return`
        <button type="button" class="pacom-btn" data-run-mesh-check="1">网络体检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-sync-edge="1" ${ge.has(Re)?"disabled":Ga(j&&Ka(D,i.scope,Re),p.edgeSync,"待后端边缘同步接口对接")}>${Fe.dirty?"同步至边缘网关 *":"同步至边缘网关"}</button>
      `;if(f==="connections"){const q=Ga(j,p.restartEdge,"待后端边缘维护接口对接");return`
        <div class="dep-more-wrap">
          <button type="button" class="pacom-square-icon-btn" data-toggle-conn-more="1" aria-haspopup="menu" aria-expanded="${ua}" aria-label="更多操作" title="更多操作">${Ae("more-horizontal",16)}</button>
          ${ua?`<div class="dep-more-menu" role="menu">
                   <button type="button" class="dep-more-item dep-more-item--danger" role="menuitem" data-req-restart-edge="1" ${q}>
                     ${Ae("rotate-ccw",14)}
                     <span>重启边缘服务</span>
                   </button>
                 </div>`:""}
        </div>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-conn="1" ${Ga(j,p.manageConnections,"待后端系统接入写入接口对接")}>+ 新增接入通道</button>
      `}return'<button type="button" class="pacom-btn" data-export-inv="1">导出本期清单</button>'}function Es(j){return{floor:j,zones:D.zones.filter(q=>q.floorId===j.id),devices:P.filter(q=>q.floorId===j.id),canWrite:q=>!!t.upsertZone&&i.scope.canEditDeployment&&i.scope.allowedFloorIds.includes(j.id)&&(!i.scope.allowedZoneIds?.length||!!(q&&i.scope.allowedZoneIds.includes(q)))}}function hi(j){vt(),aa={title:`删除功能区「${j.name}」`,body:"名称和图上轮廓将一并删除。原归属设备转为未分配，保留图上点位、硬件绑定和安装记录。",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_zone",zoneId:j.id,revision:j.revision??0}},V()}function yi(j){return!!t.saveFloorManagementBoundary&&i.scope.canEditDeployment&&!i.scope.allowedZoneIds?.length&&i.scope.allowedFloorIds.includes(j)}function $a(){return{session:i,hasFullSpatialInventory:C(y==="building"||y==="floor"?me:void 0,E.level==="all-projects"?void 0:ke),hasProjectMap:!!t.projectMap,canDiagnose:!!t.runDeploymentDiagnostic,canEdit:i.scope.canEditDeployment,isDemoMode:t.mode==="demo",caps:p,tree:D,activeNav:f,projectDrill:y,activeProjectId:ke,activeBuildingId:me,activeFloorId:Re,floorDevices:f==="device_list"&&E.level!=="floor"?[...W.values()].flat():P,buildingDevicesByFloor:W,floorDeviceLoadState:qe,floorGateReadErrors:ve,lightMarkers:te,meshRoles:ce,edgeSync:Fe,edgeSyncByFloor:K,deviceParams:F,groups:je,floorDocs:$e,connections:Ge,unreadConnectionProjects:gi(),buildingDeliveries:Be,deliverySnapshotMetaMap:ze,floorCurrentSignatures:N,planChangeAlerts:U,floorFttRecords:T,deferredFloorIds:we,floorListFilter:ft,floorListSearch:yt,l2MoreOpen:Ut,batchAreaOpen:Qt,batchAreaIncludeBelow:Ia,batchAreaIncludeRoof:qa,floorDetailTab:Rt,editingZoneId:Vt,canvasBrush:Aa,canvasSearch:Ua,canvasNotice:la,deviceFilter:ln,hudPoolOpen:It,drawerOpen:Pt,drawerTab:ea,selectedId:bt,bindingDraft:Mt,bindingDraftVersion:bt?Z.get(bt)?.version:void 0,editingDeviceMeta:se,placingMode:ie,zoom:re,panX:m,panY:w,listSearch:Ee,inventoryView:M,groupSearch:J,selectedGroupId:be,listStatusFilter:Te,listCategoryFilter:Ke,topoMode:Je,meshFindings:st,connViewMode:Ye,connSearch:Le,connStatusFilter:tt,expandedConnId:at,selectedTopoConnId:at,viewScope:E,connMenuOpenId:wt,copiedEndpointId:rn,connMoreOpen:ua,acceptanceFilter:di,progressView:Qn,batchFttResult:da,modalError:Bt,returnTrail:Zt,showNewProjectModal:jn,registration:cn,organizationName:o,showEditProjectModal:eo,showNewBuildingModal:Eo,bldFormDraft:Ma,editingBuildingId:Va,showNewFloorModal:Lo,floorFormDraft:hs,showBatchModal:dn,batchDropActive:to,pendingBatchUploads:ma,batchBusy:pn,batchCompleted:ao,copyZoneSourceFloorId:oo,copyTargetFloorIds:Fa,showNewDevModal:Co,groupModal:Gt,connModal:so,connFormDraft:Cn,showFreezeModal:un,freezeNoteDraft:$s,writingSnapshot:Ao.has(io),freezeTargetFloorId:io,snapshotDetailModal:_t,snapshotRejectOpen:An,snapshotRejectReason:lo,planSwapReviewFloorId:Mo,confirmDialog:aa,lightboxPlan:_a,sortedBuildingFloors:ha,getZoneLabel:Ss}}const $i=new Map;let Po;const xr=Zc(e);function kr(j){const q=Ct;if(q.deletion&&(Fn(),j.querySelector("[data-retry-object-inventory]").onclick=()=>{Ls()}),cn&&j.matches("[data-create-project],[data-save-project]")){En=new AbortController;const Ze=()=>q===Ct&&!Dt&&e.isConnected,lt=()=>Ze()&&!q.saving&&(i.scope.canEditDeployment||!!q.project&&!!i.scope.projectProfileWriteIds?.includes(q.project.id)),dt=q.project;if(j.matches("[data-save-project]")&&(!dt||j.dataset.saveProject!==dt.id))return;Pc(j,cn,!i.scope.canEditDeployment&&dt&&i.scope.projectProfileWriteIds?.includes(dt.id)?void 0:t.projectMap,dt?{kind:"edit",project:dt,save:async Et=>{if(!lt()||!t.updateProject||!i.scope.allowedProjectIds.includes(dt.id))throw Error("当前账号无法修改此项目。");q.saving=!0;try{await t.updateProject(dt.id,Et)}finally{q.saving=!1,Ze()&&Fn()}if(Ze()){vt(),St=`已保存项目「${Et.name??dt.name}」信息。`;try{await Wt(void 0,void 0,!0)}catch{na="已保存。页面加载失败，请刷新后继续。",V()}}}}:{kind:"create",save:async Et=>{if(!lt()||!t.createProject)throw Error("当前账号无法创建项目。");q.saving=!0;let jt;try{jt=await t.createProject(Et)}finally{q.saving=!1}Ze()&&(vt(),await To(jt))}},En.signal);return}const ye=j.matches("[data-create-bld]"),Q=q.building,Ue=()=>i.scope.canEditDeployment&&(ye?!!t.createBuildingWithFloors&&i.scope.allowedProjectIds.includes(j.dataset.createBld??""):!!t.updateBuilding&&!!Q&&i.scope.allowedBuildingIds.includes(Q.id));En=new AbortController,_l(j,En.signal),ye&&Kc(j);const pt=()=>{const Ze=j.querySelector('button[type="submit"]'),lt=md(j,Ma?.imageUrl);Ma=lt;const dt=!ye&&Q?sl(lt,Q):null,Et=ye?!!lt.name.trim()&&ps(lt).ok:!!dt&&Object.keys(dt).length>0,jt=j.querySelector("[data-plan-impact]"),Ne=dt&&Q?qr(Q,dt,D.floors,C(Q.id)):"";jt&&(jt.textContent=Ne,jt.hidden=!Ne),Ze.disabled=!Ue()||q.saving||q.readingImage||!Et||!!Ne||j.matches(":invalid")};j.addEventListener("input",pt),j.addEventListener("change",pt),pt(),q.saving&&gt();function gt(){j.setAttribute("aria-busy","true"),j.querySelectorAll("input,button,select,textarea").forEach(Ze=>{Ze.disabled=!0})}const Qe=j.querySelector("[data-object-image]");j.querySelector("[data-remove-photo]").onclick=()=>{!Ue()||q.saving||(q.imageSequence++,q.readingImage=!1,Ma&&(Ma.imageUrl=void 0),V(),e.querySelector('[data-object-image="building"]')?.focus({preventScroll:!0}))},Fl(j,()=>!Ue()||q.saving,async Ze=>{if(!Ze||!Ue()||q.saving)return;const lt=++q.imageSequence;q.readingImage=!0,Qe.value="",Qe.focus({preventScroll:!0}),Bt="",j.querySelector("[data-object-error]").textContent="",pt();try{if(!["image/jpeg","image/png","image/webp"].includes(Ze.type))throw Error("请选择 JPG、PNG 或 WebP 图片。");const dt=await es(Ze,1200,.84);if(q!==Ct||lt!==q.imageSequence||!e.isConnected)return;Ma&&(Ma.imageUrl=dt)}catch(dt){if(q!==Ct||lt!==q.imageSequence)return;Bt=ia(dt)}finally{q===Ct&&lt===q.imageSequence&&e.isConnected&&(q.readingImage=!1,V())}}),j.addEventListener("submit",async Ze=>{if(Ze.preventDefault(),q!==Ct||q.saving||q.readingImage||!Ue()||(pt(),j.querySelector('button[type="submit"]').disabled||!j.reportValidity()))return;const lt=Ma;q.saving=!0,gt();let dt,Et;try{if(lt&&ye){const jt=ps(lt);if(!jt.ok||!lt.floorMode)throw new Error("请检查楼层范围。");const Ne={projectId:j.dataset.createBld,name:lt.name.trim(),managedFloorMode:lt.floorMode,aboveFloors:jt.aboveFloors,belowFloors:jt.belowFloors,hasRoof:jt.hasRoof,areaSqm:lt.area?Number(lt.area):null,imageUrl:lt.imageUrl,floors:jt.floors.map(Lt=>({...Lt,areaSqm:Lt.kind==="above"&&lt.stdFloorArea?Number(lt.stdFloorArea):null}))},rt=JSON.stringify(Ne);q.createRequest?.key!==rt&&(q.createRequest={key:rt,id:crypto.randomUUID()});const _e=await t.createBuildingWithFloors({...Ne,requestId:q.createRequest.id});if(q!==Ct||!e.isConnected)return;ro(),me=_e.building.id;const $t=_e.floors.length===1?_e.floors[0]:void 0;Re=$t?.id??"",y=$t?"floor":"building",Rt="zones",ft="all",yt="",dt={selector:"[data-project-location-current]"},Et=$t?`已创建「${_e.building.name}」，请上传 ${$t.name} 底图。`:`已创建「${_e.building.name}」及 ${_e.floors.length} 个楼层。`}else{const jt=sl(lt,Q);await t.updateBuilding(Q.id,jt),Et=`已保存楼宇「${lt.name.trim()}」参数。`}}catch(jt){q===Ct&&e.isConnected&&(q.saving=!1,Bt=ia(jt),V());return}if(!(q!==Ct||!e.isConnected)){q.saving=!1,vt(),St=Et,dt&&(Ft=dt);try{await Wt(void 0,void 0,!0)}catch{na="已保存。页面加载失败，请刷新后继续。",V()}}})}function V(){if(is(e,V)||oe&&B.deferWhileComposing(V)||Dt||Ct.saving&&cn&&e.querySelector("form.reg-form"))return;ee?.(),ee=void 0,H?.(),H=void 0,qo?.(),En?.abort();const j=xr();Po?.(),f!==Ie&&f.startsWith("device_")&&(ue=!0),Ie=f,pi(),h.close();const q=$a(),{canEdit:ye}=q,Q=i.scope.activeOverrides.find($t=>$t.module==="deployment"&&$t.status==="active"),Ue=Q?`<div class="pacom-banner pacom-banner--ok">
          <div class="pacom-banner-text">
            <span class="pacom-banner-title">临时提权生效中（系统部署 ｜ ${Q.durationHours}h）</span>
            <span class="pacom-banner-sub">审批人：${n(Q.approvedBy)} ｜ 到期自动收回：${n(Q.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${n(Q.reason)}</span>
          </div>
        </div>`:"",pt=Tn[f],gt=!!D.projects.length&&E.level!=="floor"&&["device_marking","device_groups","device_network"].includes(f),Qe=f==="device_marking"&&!gt,Ze=D.projects.length?ki():"",lt=Y?.nav===f&&Y.key===ca(E),dt=vn?.request,Et=dt&&gn(dt)?vn:void 0,jt=Et?.request.kind==="connection_probe"?[Et.request.objectId]:Et?.request.deviceIds??[],Ne=Et?`<details class="dep-receipts"><summary><span role="heading" aria-level="3">逐对象回执</span>（${Et.receipt.results.length} / ${jt.length}）</summary>
      ${jt.map($t=>{const Lt=Et.receipt.results.find(ta=>ta.targetId===$t),wa=P.find(ta=>ta.id===$t)?.name??Ge.find(ta=>ta.id===$t)?.name??$t;return`<p>${n(wa)} · ${Lt?{queued:"已排队",confirmed:"已确认",failed:"失败"}[Lt.status]:"待回读"} ${Lt?`<time>${n(Lt.recordedAt)}</time> ${n(Lt.message??"")}`:""}</p>`}).join("")}<button type="button" class="pacom-btn" data-refresh-diagnostic>刷新回执</button></details>`:"",rt=(na?`<div class="pacom-alert-banner" style="display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">
           <span>${n(na)}</span>
           ${Ha?`<button type="button" class="pacom-btn pacom-btn--sm" data-dep-nav="${Ha.nav}">${n(Ha.label)}</button>`:""}
         </div>`:"")+Ne,_e=Ln?{dialogs:Bc(q,Ln),evidenceDock:""}:Yc(q);if(La(e,"deployment",{scrollContext:[f,E,y,ke,me,Re,M,Ye,Qn],menu:Sr(),status:!ye&&!i.scope.projectProfileWriteIds?.includes(ke)?'<span class="pacom-badge pacom-badge--warning">只读</span>':Q?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"",dock:_e.evidenceDock,dialogs:_e.dialogs,body:`
          ${xe?`<section class="pacom-unified-main"><div class="pacom-unified-inner"><h2 class="pacom-unified-title dep-project-title">项目配置</h2>
                <p role="status">已创建「${n(xe.name)}」，${n(G)}</p>
                <button type="button" class="pacom-btn" data-reload-created ${Pe?"disabled":""}>重新读取项目</button>
                <button type="button" class="pacom-btn pacom-btn--ghost" data-return-projects ${Pe?"disabled":""}>返回可访问项目</button></div></section>`:mn?`<section class="pacom-unified-main"><div class="pacom-unified-inner">
                  <h2 class="pacom-unified-title dep-project-title">项目配置</h2>
                  <p role="status">${mn.kind==="project"?"项目":"楼宇"}已删除。空间清单加载失败，请重新加载。</p>
                  <div><button type="button" class="pacom-btn" data-reload-after-deletion>重新加载空间清单</button></div>
                </div></section>`:lt?`<section class="pacom-unified-main"><div class="pacom-unified-inner"><h2 class="pacom-unified-title${f==="project_config"?" dep-project-title":""}">${pt.title}</h2>
                  ${Ze}<p role="status">正在读取所选范围…</p></div></section>`:Qe?`<div class="pacom-unified-main--canvas">
                  <div class="dep-canvas-topbar">
                    <div class="pacom-unified-head-copy">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <h2 class="pacom-unified-title">${pt.title}</h2>
                        ${Zt?`<button type="button" class="dep-return-pill" data-return-trail="1">${Ae("arrow-left",14)}<span>返回${n(Zt.label)}</span></button>`:""}
                      </div>
                      ${f==="project_config"&&!D.projects.length?"":`<p class="pacom-unified-subtitle">${pt.subtitle}</p>`}
                    </div>
                    <div class="pacom-unified-head-actions">
                      ${bi(ye)}
                    </div>
                  </div>
                  ${Ze}
                  ${Ue}
                  ${rt}
                  ${sd(q)}
                </div>`:`
              <div class="pacom-unified-main">
                <div class="pacom-unified-inner">
                  <div class="pacom-unified-head pacom-unified-head--split">
                          <div class="pacom-unified-head-copy">
                            <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                              <h2 class="pacom-unified-title${f==="project_config"?" dep-project-title":""}" ${f==="project_config"?'tabindex="-1" data-project-config-heading':""}>${pt.title}</h2>
                              ${Zt?`<button type="button" class="dep-return-pill" data-return-trail="1">${Ae("arrow-left",14)}<span>返回${n(Zt.label)}</span></button>`:""}
                            </div>
                            ${f==="project_config"&&!D.projects.length?"":`<p class="pacom-unified-subtitle">${pt.subtitle}</p>`}
                          </div>
                          <div class="pacom-unified-head-actions">
                            ${bi(ye)}
                          </div>
                        </div>
                  ${Ze}
                  ${Ue}
                  ${St?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${n(St)}</span></div>`:""}
                  ${rt}
                  ${gt?Oc(q,ot):f==="project_config"?dd(q,$t=>v.render($t,yi($t.id)),$t=>c.render(Es($t)),X.get(ca(E))?.mode):f==="device_list"?id(q):f==="device_groups"?ld(q):f==="device_network"?rd(q):f==="connections"?Hc(q):Wc(q)}
                </div>
              </div>`}
      `}),jr(),j(),Ft){const{selector:$t,scrollTop:Lt}=Ft;Ft=void 0;const wa=e.querySelector("#deployment-content");wa&&Lt!==void 0&&(wa.scrollTop=Lt),(e.querySelector($t)??e.querySelector("[data-project-location-current]"))?.focus({preventScroll:Lt!==void 0})}}function wi(j,q){const ye=j==="project"?!!t.deleteProject:!!t.deleteBuilding;Ct.deletion=al(j,q,de,i.scope,ye,W,qe)}function Fn(){const j=e.querySelector(".dep-object-danger"),q=Ct.deleteIssue??Ct.deletion?.status();if(!j||!q)return;const ye=j.querySelector("[data-delete-reason]"),Q=j.querySelector("[data-retry-object-inventory]"),Ue=j.querySelector("[data-delete-proj], [data-delete-building]");Q===document.activeElement&&q.state!=="retry"&&ye.focus({preventScroll:!0}),Q.hidden=q.state!=="retry",Q.disabled=Ct.saving,Ue.disabled=Ct.saving||q.state!=="ready",ye.textContent=q.reason||"删除后将同时移除所属空间配置，无法撤销。"}async function Ls(){const j=Ct;if(!j.deletion||j.saving||j.deleteIssue&&j.deleteIssue.state!=="retry")return;const q=()=>Ct===j&&e.isConnected;if(j.deleteIssue){const{kind:Q,id:Ue}=j.deletion;j.deleteIssue={state:"checking",reason:"正在重新核对权限和楼层清单…"},Fn();try{const[pt,gt]=await Promise.all([t.getSession(),t.getSpatialTree()]);if(!q())return;if(!pt)throw new Error("无权继续删除，请重新登录。");j.deletion=al(Q,Ue,gt,pt.scope,!0,new Map,{}),j.deleteIssue=void 0}catch(pt){q()&&Si(j,pt);return}}const ye=j.deletion.readMissing(Q=>t.getFloorDevices(Q),q);Fn(),await ye,q()&&Fn()}function Si(j,q){const{status:ye,detail:Q}=ga(q);j.deleteIssue={state:ye==="forbidden"?"blocked":"retry",reason:Q||"删除未获确认，请重新核查。"},Fn()}function Bo(j,q){const ye=Ct.deletion;if(!i.scope.canEditDeployment||!ye||ye.id!==q||ye.kind!==j)return"无法核实该对象的删除权限。";const Q=Ct.deleteIssue??ye.status();return Q.state==="ready"?"":Q.reason}async function Ir(j){if(Ct.saving)return;const q=Ct,ye=j.kind==="delete_project"||j.kind==="delete_building";if(ye){q.saving=!0;const Q=e.querySelector("[data-confirm-dialog-ok]");Q&&(Q.disabled=!0)}try{if(j.kind==="delete_project"){const Q=D.projects.find(gt=>gt.id===j.projectId);if(!Q||!t.deleteProject)throw new Error("当前对象不可删除。");const Ue=Bo("project",Q.id);if(Ue)throw new Error(Ue);const pt=D.projects.indexOf(Q);if(await t.deleteProject(Q.id),q!==Ct||!e.isConnected)return;q.saving=!1,vt(),y="overview",St=`已删除项目「${Q?.name??j.projectId}」。`,await ks({kind:"project",index:pt})}else if(j.kind==="delete_building"){const Q=D.buildings.find(gt=>gt.id===j.buildingId);if(!Q||!t.deleteBuilding)throw new Error("当前对象不可删除。");const Ue=Bo("building",Q.id);if(Ue)throw new Error(Ue);const pt=D.buildings.filter(gt=>gt.projectId===Q.projectId).indexOf(Q);if(await t.deleteBuilding(Q.id),q!==Ct||!e.isConnected)return;q.saving=!1,vt(),y="overview",St=`已删除楼宇「${Q?.name??j.buildingId}」。`,await ks({kind:"building",index:pt})}else if(j.kind==="delete_floor"){const Q=D.floors.find(Ze=>Ze.id===j.floorId),Ue=t.deleteFloor?.bind(t),pt=ts(j.floorId,D,i.scope,!!Ue,W.get(j.floorId),qe[j.floorId]);if(pt||!Ue)throw new Error(pt||"无法删除楼层。");const gt=await t.getFloorDevices(j.floorId),Qe=ts(j.floorId,D,i.scope,!0,gt,{state:"loaded"});if(Qe)throw new Error(Qe);if(Dt||Re!==j.floorId)return;await Ue(j.floorId),vt(),y="building",St=`已删除楼层「${Q?.name??j.floorId}」。`,await Wt()}else if(j.kind==="clear_floor_plan"){const Q=D.floors.find(Ue=>Ue.id===j.floorId);Q&&await t.upsertFloor?.({id:Q.id,buildingId:Q.buildingId,kind:Q.kind,level:Q.level,name:Q.name,areaSqm:Q.areaSqm,expectedPlanVersion:Q.plan?.planVersion??0,planImageUrl:null}),vt(),St=`已清空「${Q?.name??""}」平面底图。`,await Wt()}else if(j.kind==="delete_zone"){const Q=D.zones.find(Ue=>Ue.id===j.zoneId);await t.deleteZone?.(j.zoneId,j.revision),Q&&c.removed(Q.floorId,Q.id),Vt===j.zoneId&&(Vt=null),Ft={selector:"[data-zone-choice]"},vt(),St=`已删除功能区「${Q?.name??""}」。`,await Wt()}else if(j.kind==="delete_doc"){const Q=$e.find(Ue=>Ue.id===j.docId);await t.deleteFloorDoc?.(j.docId),vt(),St=`已移除工程资料「${Q?.name??""}」。`,await qt(),V()}else if(j.kind==="delete_device"){const Q=P.find(Ue=>Ue.id===j.deviceId);await t.deleteDeploymentDevice?.(j.deviceId),bt===j.deviceId&&(bt=null,Pt=!1,se=!1,Mt=null),vt(),St=`已删除设备「${Q?.name??""}」（关联分组与灯点已同步清理）。`,await ja(),await qt(),V()}else if(j.kind==="delete_group"){const Q=je.find(Ue=>Ue.id===j.groupId);await t.deleteDeviceGroup?.(j.groupId),vt(),St=`已删除设备分组「${Q?.name??""}」。`,await qt(),V()}else if(j.kind==="delete_connection"){const Q=Ge.find(Ue=>Ue.id===j.connectionId);await t.deleteConnection?.(j.connectionId),vt(),St=`已删除接入通道「${Q?.name??""}」。`,await fn(),V()}else j.kind==="restart_edge"&&(await t.restartEdgeService?.(j.projectId),vt(),St="已下发「重启边缘服务」指令，边缘网关将在 5 秒内平滑重连。",V())}catch(Q){if(ye&&q===Ct&&e.isConnected){q.saving=!1,aa=null,Si(q,Q),V(),(e.querySelector("[data-retry-object-inventory]:not([hidden])")??e.querySelector("[data-delete-reason]"))?.focus();return}if(ye)return;vt(),kt(Q),V()}}let Cs="binding";function xi(){if(Pt=!1,ie=!1,se=!1,V(),!bt)return;const j=CSS.escape(bt);(f==="device_list"?e.querySelector(Cs==="binding"?`[data-view-binding="${j}"]`:`[data-object-actions="dep-device-${j}"]`):e.querySelector(`button.pacom-pin[data-pick-dev="${j}"]`)??e.querySelector("[data-toggle-hud-pool]"))?.focus({preventScroll:!0})}function ki(){return B.render({tree:D,session:i,scope:E,maxGranularity:Tn[f].granularity,isOpen:oe,placement:"content"})}function Ii(j){B.bind(j,{onToggle:()=>{const q=e.querySelector('[data-role="global-space-wrap"]');if(!q)return;oe=!oe;const ye=document.createRange().createContextualFragment(ki()),Q=ye.firstElementChild;q.replaceWith(ye),Ii(Q),Q.querySelector(oe?"[data-global-space-search]":".pacom-path-trigger")?.focus({preventScroll:!0})},onDismiss:()=>{oe=!1},onPick:async q=>{_t&&vt();const ye=Wa(D,q,ke);if(oe=!1,f==="project_config"&&ca(E)===ca(ye))return;St="",na="",f==="project_config"&&(ro(),Ut=!1,(ye.level!=="floor"||ye.floorId!==Re)&&(Vt=null),(ye.level!=="building"&&ye.level!=="floor"||ye.buildingId!==me)&&(ft="all",yt="")),(f==="connections"||f==="acceptance"||ye.level==="project"||ye.level==="all-projects")&&(R=ye),f==="connections"&&(tt="all",Le="",at=null,wt=null),f==="project_config"&&ye.level==="all-projects"&&ke&&(Ft={selector:`[data-global-space-pick="project:${CSS.escape(ke)}"].dep-project-card`,scrollTop:Ot.get("all")}),E=ye,ke=ye.level==="all-projects"?"":ye.projectId,ye.level==="floor"?ya(ye.floorId):(me=ye.level==="building"?ye.buildingId:"",Re="",bt=null,Pt=!1,ie=!1),f==="project_config"&&(y=ye.level==="floor"||ye.level==="building"?ye.level:"overview",Rt="zones"),Zt=null;const Q=Y={nav:f,key:ca(ye)};V();try{await Promise.all([ja(),fn(),qt()])}catch(pt){!Dt&&Y===Q&&f===Q.nav&&ca(E)===Q.key&&kt(pt)}if(Y!==Q||(Y=void 0,Dt||f!==Q.nav||ca(E)!==Q.key))return;const Ue=document.activeElement?.matches("button.pacom-path-trigger")&&e.contains(document.activeElement);V(),Ue&&e.querySelector("button.pacom-path-trigger")?.focus({preventScroll:!0})}})}function jr(){const j=e.querySelector("[data-object-directory]");if(j){const l=ca(E),d=X.get(l)??{mode:"cards",query:"",sort:"default"};X.set(l,d),ee=$c(j,d,D.projects,pi,t.projectMap),ae&&d.selectedId&&!Ft&&(Ft={selector:`[data-directory-entry="${CSS.escape(d.selectedId)}"]:not([hidden]) .dep-project-card`,scrollTop:d.scrollTop}),ae=!1}const q=e.querySelector("[data-return-whole]");q&&(q.onclick=()=>lt("building",!0));const ye=e.querySelector(".dep-building-photo");ye&&(ye.open=Kt===me,ye.ontoggle=()=>{ye.isConnected&&(Kt=ye.open?me:void 0)});const Q=e.querySelector("[data-recorded-map]"),Ue=Q&&D.projects.find(l=>l.id===ke);Q&&Ue&&t.projectMap&&(H=bc(Q,Ue,t.projectMap)),e.querySelector("[data-reload-created]")?.addEventListener("click",()=>{xe&&To(xe)}),e.querySelector("[data-return-projects]")?.addEventListener("click",()=>{xe&&To(xe,!0)}),e.querySelector("[data-reload-after-deletion]")?.addEventListener("click",l=>{mn&&(l.currentTarget.disabled=!0,ks(mn))}),e.querySelectorAll(".dep-action-popover").forEach(l=>{l.addEventListener("toggle",()=>{if(!l.matches(":popover-open"))return;const d=e.querySelector(`[popovertarget="${CSS.escape(l.id)}"]`);if(d){if(!CSS.supports("position-area","bottom span-left")){const x=d.getBoundingClientRect();l.style.left=Math.max(8,Math.min(x.right-l.offsetWidth,innerWidth-l.offsetWidth-8))+"px",l.style.top=(x.bottom+l.offsetHeight+8<innerHeight?x.bottom+4:Math.max(8,x.top-l.offsetHeight-4))+"px"}l.querySelector("button:not(:disabled)")?.focus({preventScroll:!0})}})});const pt=me,gt=$i.get(pt)??{floorZoom:1,detail:!0};if($i.set(pt,gt),Po=Uc(e,gt),e.querySelector("[data-refresh-diagnostic]")?.addEventListener("click",()=>{if(vn){const l=vn.request;Mn(l.kind,l.objectId,l.deviceIds,l.floorId,!0)}}),f==="project_config"&&y==="floor"){const l=D.floors.find(d=>d.id===Re&&d.buildingId===me);l&&v.bind(e,l,yi(l.id),async d=>{if(!t.saveFloorManagementBoundary||d.floorId!==Re||f!=="project_config")throw new Error("请返回原楼层后再保存管理范围。");const x=await t.saveFloorManagementBoundary(d);return D={...D,floors:D.floors.map(A=>A.id===x.id?x:A)},f==="project_config"&&y==="floor"&&Re===x.id&&V(),x}),l&&c.bind(e,Es(l),{save:d=>{if(!t.upsertZone||f!=="project_config"||y!=="floor"||Re!==d.floorId)throw new Error("请返回原楼层后保存功能区。");return t.upsertZone(d)},saved:d=>{D={...D,zones:D.zones.some(x=>x.id===d.id)?D.zones.map(x=>x.id===d.id?d:x):[...D.zones,d]},f==="project_config"&&y==="floor"&&Re===d.floorId&&(Yt(`已保存「${d.name}」的功能区轮廓。`),V(),e.querySelector("[data-zone-choice]")?.focus())},remove:hi,reload:Wt})}Ii(e);const Qe=e.querySelector("[data-device-disclosure]");function Ze(l){ue=l,e.querySelector("[data-device-entry]")?.setAttribute("aria-current",String(f.startsWith("device_")&&!l));const d=e.querySelector("#dep-device-children");d&&(d.hidden=!l),Qe?.setAttribute("aria-expanded",String(l)),Qe?.setAttribute("aria-label",l?"收起设备部署子菜单":"展开设备部署子菜单")}Qe?.addEventListener("click",()=>Ze(!ue)),e.querySelector("[data-device-entry]")?.addEventListener("click",()=>{Ze(!0);const l=f.startsWith("device_")?f:"device_marking",d=e.querySelector(`.pacom-unified-rail [data-dep-nav="${l}"]`);l===f?d?.focus():d?.click()}),e.querySelector("[data-pick-target]")?.addEventListener("click",l=>{vt(),Ln=l.currentTarget.dataset.pickTarget==="group"?"group":"device",V()}),e.querySelector("[data-target-floor-form]")?.addEventListener("submit",async l=>{l.preventDefault();const d=Ln,x=String(new FormData(l.currentTarget).get("target")??"");if(!d||!i.scope.canEditDeployment||!wn($a()).some(he=>he.id===x))return;const A=E;vt(),ya(x),Zt={nav:f,label:Tn[f].title,scope:A,floorId:x},await qt(),V(),e.querySelector(d==="group"?"[data-open-new-group]":"[data-open-new-dev]")?.click()}),e.querySelectorAll("[data-deploy-floor]").forEach(l=>{l.onclick=async()=>{const d=l.dataset.deployFloor,x=E;D.floors.some(A=>A.id===d)&&(ya(d),Zt={nav:f,label:"楼层列表",scope:x,floorId:d},await qt(),V(),e.querySelector("[data-return-trail]")?.focus({preventScroll:!0}))}}),e.querySelectorAll("[data-dep-nav]").forEach(l=>{l.addEventListener("click",async()=>{const d=l.dataset.depNav??"project_config",x=!!l.closest(".pacom-unified-rail"),A=d==="connections"&&x;if(!(f===d&&x&&!A)){if(A&&(R=E,tt=Nn(Ge,E,i.scope).some(cs)?"attention":"all",Le="",at=null),d.startsWith("device_")&&(ue=!0),ro(),_t&&vt(),f=d,Pt=!1,ie=!1,ua=!1,wt=null,Ut=!1,Zt=null,St="",la="",na="",Ha=null,d==="project_config"){mi(Jt),await Wt();return}if((d==="acceptance"||d==="connections")&&(E.level==="all-projects"?R=E:(R.level==="all-projects"||R.projectId!==ke)&&(R=Wa(D,void 0,ke)),E=R),E.level==="floor"?ya(E.floorId):(Re="",me=E.level==="building"?E.buildingId:"",bt=null),_o(),await Promise.all([ja(),fn()]),await qt(),V(),x){const he=A&&tt==="attention"?"[data-conn-status-filter]":`.pacom-unified-rail [data-dep-nav="${d}"]`;e.querySelector(he)?.focus({preventScroll:!0})}}})}),e.querySelector("[data-return-trail]")?.addEventListener("click",async()=>{if(!Zt)return;const{nav:l,projectOrigin:d,scope:x,deviceId:A,floorId:he}=Zt;if(x&&(E=Wa(D,x,ke),(l==="connections"||l==="acceptance")&&(R=E),Re=E.level==="floor"?E.floorId:"",me=E.level==="floor"||E.level==="building"?E.buildingId:"",E.level!=="all-projects"&&(ke=E.projectId),Pt=!1,bt=null),Zt=null,f=l,St="",la="",na="",l==="project_config"){mi(d),await Wt();return}await ja(),l==="connections"&&await fn(),await qt(),V(),he&&e.querySelector(`[data-deploy-floor="${CSS.escape(he)}"], [data-matrix-floor="${CSS.escape(he)}"]`)?.focus(),A&&e.querySelector(`[data-open-scoped-device="${CSS.escape(A)}"], [data-topo-jump="${CSS.escape(A)}"], [data-matrix-device="${CSS.escape(A)}"]`)?.focus(),bt&&e.querySelector(`[data-topo-jump="${CSS.escape(bt)}"]`)?.focus({preventScroll:!0})}),e.querySelector("[data-dismiss-canvas-notice]")?.addEventListener("click",()=>{la="",V()}),e.querySelector("[data-toggle-l2-more]")?.addEventListener("click",l=>{l.stopPropagation(),Ut=!Ut,V()}),e.querySelector("[data-batch-fill-area]")?.addEventListener("click",()=>{Ut=!1,Qt=!Qt,V()}),e.querySelectorAll("[data-batch-area-opt]").forEach(l=>{l.addEventListener("change",()=>{l.dataset.batchAreaOpt==="below"&&(Ia=l.checked),l.dataset.batchAreaOpt==="roof"&&(qa=l.checked),V()})}),e.querySelector("[data-close-batch-area]")?.addEventListener("click",()=>{Qt=!1,V()}),e.querySelector("[data-apply-batch-area]")?.addEventListener("submit",async l=>{l.preventDefault();const d=l.currentTarget,x=d.dataset.applyBatchArea,A=Number(new FormData(d).get("batchStdArea")??0);if(!Number.isFinite(A)||A<=0)return;const he=ha(x).filter(Me=>Me.areaSqm?!1:Me.kind==="above"?!0:Me.kind==="below"?Ia:Me.kind==="roof"?qa:!1);if(he.length===0){kt("当前勾选范围内没有空缺面积的楼层。"),V();return}try{for(const Me of he)await t.upsertFloor?.({id:Me.id,buildingId:Me.buildingId,kind:Me.kind,level:Me.level,name:Me.name,areaSqm:A});Qt=!1,Yt(`已为 ${he.length} 个楼层（${he.map(Me=>Me.name).slice(0,4).join("、")}${he.length>4?" 等":""}）批量填入面积 ${A} m²。`),await Wt()}catch(Me){kt(Me),V()}}),e.querySelectorAll("[data-drill-building]").forEach(l=>{const d=async()=>{const x=l.dataset.drillBuilding;if(!x)return;const A=D.buildings.find(he=>he.id===x);A&&(ro(),ke=A.projectId,me=A.id,Re="",bt=null,Pt=!1,ie=!1,Ut=!1,ft="all",yt="",y="building",Ft={selector:"[data-project-location-current]",scrollTop:Ot.get(A.id)},_o(),await ja(),await qt(),V())};l.addEventListener("click",x=>{const A=x.target?.closest("button, label, input");A&&A!==l||d()}),l.addEventListener("keydown",x=>{!(l instanceof HTMLButtonElement)&&(x.key==="Enter"||x.key===" ")&&x.target===l&&(x.preventDefault(),d())})});function lt(l,d=!1){d?(Kt=me,Ft={selector:".dep-building-photo summary",scrollTop:0}):(Kt=void 0,Ft=l==="building"?{selector:`[data-drill-floor-btn="${CSS.escape(Re)}"]`,scrollTop:Ot.get(me)}:{selector:`[data-drill-building="${CSS.escape(me)}"]`,scrollTop:Ot.get(ke)}),y=l,_o(),Vt=null,Ut=!1,St="",na="",Ha=null,V()}e.querySelectorAll("[data-proj-drill]").forEach(l=>{l.onclick=()=>lt(l.dataset.projDrill??"overview")});const dt=async l=>{D.floors.some(d=>d.id===l&&d.buildingId===me)&&(ro(),ya(l),y="floor",Ft={selector:"[data-rail-pick][aria-pressed=true]"},await qt(),V())};e.querySelectorAll("[data-drill-floor]").forEach(l=>{l.addEventListener("click",d=>{if(d.target?.closest("button, label, input, [data-stop-row]"))return;const x=l.dataset.drillFloor;x&&dt(x)})}),e.querySelectorAll("[data-drill-floor-btn]").forEach(l=>{l.addEventListener("click",d=>{d.stopPropagation();const x=l.dataset.drillFloorBtn;x&&dt(x).then(()=>{l.hasAttribute("data-rail-pick")&&e.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0})})})}),e.querySelectorAll("[data-floor-list-filter]").forEach(l=>{l.addEventListener("click",()=>{ft=l.dataset.floorListFilter??"all",V()})}),Ba(e.querySelector("[data-floor-list-search]"),l=>{yt=l.currentTarget.value,V();const d=e.querySelector("[data-floor-list-search]");d&&(d.focus(),d.setSelectionRange(yt.length,yt.length))}),e.querySelectorAll("[data-floor-detail-tab]").forEach(l=>{l.addEventListener("click",()=>{Rt=l.dataset.floorDetailTab??"zones",V()})}),e.querySelectorAll("[data-jump-floor-marking]").forEach(l=>{l.addEventListener("click",async d=>{d.stopPropagation();const x=l.dataset.jumpFloorMarking,A=D.floors.find(he=>he.id===x&&he.buildingId===me);A&&(Zt={nav:"project_config",label:`${A.name} 配置`,projectOrigin:{level:"floor",projectId:ke,buildingId:me,floorId:A.id}},ya(A.id),f="device_marking",await qt(),V())})}),e.querySelector("[data-jump-floor-config]")?.addEventListener("click",async l=>{const d=l.currentTarget.dataset.jumpFloorConfig;d&&ya(d),f="project_config",y=d?"floor":"overview",Zt=null,await qt(),V()}),e.querySelectorAll("dialog").forEach(l=>{l.addEventListener("cancel",d=>{d.target===l&&(d.preventDefault(),!Ct.saving&&(_a?_a=null:Fo(),V()))})}),e.querySelectorAll("[data-close-modals]").forEach(l=>{l.addEventListener("click",()=>{Ct.saving||(Fo(),V())})}),e.querySelectorAll("[data-modal-scrim]").forEach(l=>{l.addEventListener("click",d=>{d.target===l&&!Ct.saving&&(Fo(),V())})}),e.querySelector("[data-confirm-dialog-ok]")?.addEventListener("click",()=>{aa&&Ir(aa.action)}),e.querySelectorAll("[data-open-new-proj]").forEach(l=>{l.addEventListener("click",()=>{vt(),jn=!0,cn=Ds(),l.focus({preventScroll:!0}),V()})});const Et=ke;e.querySelector("[data-open-edit-proj]")?.addEventListener("click",()=>{if(ke!==Et)return;vt();const l=D.projects.find(d=>d.id===Et);!l||!t.updateProject||!i.scope.allowedProjectIds.includes(l.id)||!i.scope.canEditDeployment&&!i.scope.projectProfileWriteIds?.includes(l.id)||(Ct.project=l,cn=Ds(l),eo=!0,i.scope.canEditDeployment&&wi("project",ke),V(),Ct.deletion&&Ls())}),e.querySelectorAll("[data-open-new-bld]").forEach(l=>{l.addEventListener("click",()=>{ke!==Et||!i.scope.canEditDeployment||!p.createBuilding||!D.projects.some(d=>d.id===Et)||(vt(),Eo=!0,V())})}),e.querySelectorAll("[data-edit-building]").forEach(l=>{l.addEventListener("click",d=>{d.stopPropagation(),Ut=!1,vt(),Va=l.dataset.editBuilding??null,Ct.building=D.buildings.find(x=>x.id===Va),Va&&wi("building",Va),l.focus({preventScroll:!0}),V(),Ls()})}),e.querySelector("[data-open-new-floor]")?.addEventListener("click",()=>{vt(),Lo=!0,V()}),e.querySelector("[data-open-batch-modal]")?.addEventListener("click",()=>{vt(),Ut=!1,dn=!0,V()}),e.querySelectorAll("[data-open-new-dev]").forEach(l=>{l.addEventListener("click",()=>{vt(),Co=!0,V()})}),e.querySelector("[data-open-new-group]")?.addEventListener("click",()=>{vt(),Gt={mode:"create",track:"mesh_auto",draftName:"",draftType:Qs.mesh_auto[0],draftMemberIds:[]},V()}),e.querySelectorAll("[data-edit-group]").forEach(l=>{l.addEventListener("click",()=>{const d=je.find(x=>x.id===l.dataset.editGroup);d&&(vt(),Gt={mode:"edit",groupId:d.id,track:d.track,draftName:d.name,draftType:d.groupType,draftMemberIds:[...d.deviceIds]},V())})}),e.querySelector("[data-group-draft-name]")?.addEventListener("input",l=>{Gt&&(Gt.draftName=l.currentTarget.value)}),e.querySelector("[data-group-draft-type]")?.addEventListener("change",l=>{Gt&&(Gt.draftType=l.currentTarget.value)}),e.querySelectorAll("[data-group-draft-member]").forEach(l=>{l.addEventListener("change",()=>{if(!Gt)return;const d=new Set(Gt.draftMemberIds);l.checked?d.add(l.value):d.delete(l.value),Gt.draftMemberIds=Array.from(d),Bt="",V()})}),e.querySelector("[data-group-modal-track]")?.addEventListener("change",l=>{if(!Gt)return;const d=l.currentTarget.value??"mesh_auto",x=Qs[d],A=x.includes(Gt.draftType)?Gt.draftType:x[0],he=new Set((d==="mesh_auto"?P.filter(nn):P).map(Me=>Me.id));Gt={...Gt,track:d,draftType:A,draftMemberIds:Gt.draftMemberIds.filter(Me=>he.has(Me))},V()}),e.querySelector("[data-open-new-conn]")?.addEventListener("click",()=>{vt(),ua=!1,wt=null,so={mode:"create"};const l=E;Cn={projectId:l.level==="all-projects"?"":l.projectId,name:"",protocol:"bacnet_ip",endpoint:"",buildingId:l.level==="building"||l.level==="floor"?l.buildingId:"",floorId:l.level==="floor"?l.floorId:""},V()}),e.querySelectorAll("[data-edit-conn]").forEach(l=>{l.addEventListener("click",()=>{const d=l.dataset.editConn;d&&(vt(),wt=null,so={mode:"edit",connectionId:d},V())})}),e.querySelectorAll("[data-open-freeze-floor]").forEach(l=>{l.addEventListener("click",()=>{const d=l.dataset.openFreezeFloor??"";vt(),io=d||Re,un=!0,V()})});const jt=e.querySelector("form.dep-object-form");jt&&kr(jt),e.querySelector("[data-delete-proj]")?.addEventListener("click",l=>{const d=l.currentTarget.dataset.deleteProj,x=D.projects.find(A=>A.id===d);!d||!x||Bo("project",d)||(aa={title:`删除项目「${x.name}」`,body:"将同时移除该项目下的全部楼宇、楼层与功能区配置，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_project",projectId:d}},V())}),e.querySelector("[data-delete-building]")?.addEventListener("click",l=>{const d=l.currentTarget.dataset.deleteBuilding,x=D.buildings.find(A=>A.id===d);!d||!x||Bo("building",d)||(aa={title:`删除楼宇「${x.name}」`,body:"将同步删除该楼宇下的全部楼层底图与功能区配置，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_building",buildingId:d}},V())}),e.querySelectorAll("[data-fill-missing-floors]").forEach(l=>{l.addEventListener("click",async d=>{d.stopPropagation(),Ut=!1;const x=l.dataset.fillMissingFloors;if(x)try{const A=await $r(x);Yt(A>0?"已核对并补齐规划楼层。":"当前楼宇楼层已完整。"),await Wt()}catch(A){kt(A),V()}})}),e.querySelector("[data-create-floor]")?.addEventListener("submit",async l=>{l.preventDefault();const d=l.currentTarget,x=d.dataset.createFloor,A=new FormData(d),he=String(A.get("fName")??"").trim().toUpperCase(),Me=String(A.get("fArea")??"").trim();if(hs={name:he,area:Me},!he)return;const nt=zn(he)??he;if(ha(x).some(ra=>(zn(ra.name)??ra.name.toUpperCase())===nt)){Bt=`楼层「${he}」已存在，请使用其他名称。`,V(),e.querySelector('[data-create-floor] input[name="fName"]')?.focus();return}const Tt=Uo(he),Ht=Tt>=999?"roof":Tt<0?"below":"above",At=Tt>=999?99:Tt||1;try{const ra=await t.upsertFloor?.({buildingId:x,kind:Ht,level:At,name:he,areaSqm:Me?Number(Me):null});vt(),ra&&(Re=ra.id),St=`已新增楼层「${he}」，可继续添加楼层或点击行内「配置」进入单层底图工作台。`,await Wt()}catch(ra){Bt=ia(ra),V()}});const Ne=e.querySelector("[data-save-floor]");if(Ne&&p.spatial&&i.scope.canEditDeployment){const l=Ne.dataset.saveFloor,d=Ne.elements.namedItem("fName"),x=Ne.elements.namedItem("fArea"),A=r.get(l);A&&(d.value=A.name,x.value=A.area),Ne.addEventListener("input",()=>{r.set(l,{name:d.value,area:x.value})})}Ne?.addEventListener("submit",async l=>{l.preventDefault();const d=l.currentTarget,x=d.dataset.saveFloor,A=D.floors.find(sa=>sa.id===x);if(!A||!i.scope.canEditDeployment||!t.upsertFloor||!i.scope.allowedFloorIds.includes(x))return;const he=r.get(x),Me=new FormData(d),nt=String(Me.get("fName")??"").trim()||A.name,xt=String(Me.get("fArea")??"").trim(),Tt=zn(nt)??nt.toUpperCase();if(ha(A.buildingId).some(sa=>sa.id!==A.id&&(zn(sa.name)??sa.name.toUpperCase())===Tt)){na=`楼层「${nt}」已存在，请避免重复命名。`,V();return}const At=Uo(nt),ra=At>=999?"roof":At<0?"below":"above",_n=At>=999?99:At||A.level;try{await t.upsertFloor({id:A.id,buildingId:A.buildingId,kind:ra,level:_n,name:nt,areaSqm:xt?Number(xt):null}),r.get(x)===he&&r.delete(x),St=`已保存楼层「${nt}」属性。`,await Wt()}catch(sa){kt(sa),V()}}),e.querySelector("[data-delete-floor]")?.addEventListener("click",l=>{const d=l.currentTarget.dataset.deleteFloor,x=D.floors.find(he=>he.id===d);if(!d||!x)return;const A=ts(d,D,i.scope,!!t.deleteFloor,W.get(d),qe[d]);if(A){kt(A),V();return}vt(),aa={title:`删除楼层「${x.name}」`,body:"将同时移除本层的平面底图与功能区划分，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_floor",floorId:d}},V()});async function rt(l,d){const x=D.floors.find(A=>A.id===l);if(x)try{const A=await es(d,1800,.84);await t.upsertFloor?.({id:x.id,buildingId:x.buildingId,kind:x.kind,level:x.level,name:x.name,areaSqm:x.areaSqm,expectedPlanVersion:x.plan?.planVersion??0,planImageUrl:A}),da?.floorId===x.id&&(da=null),Yt(`已更新「${x.name}」平面底图（${d.name}）。`),await Wt()}catch(A){kt(A),V()}}e.querySelectorAll("[data-upload-floor]").forEach(l=>{l.addEventListener("change",()=>{const d=l.dataset.uploadFloor,x=l.files?.[0];d&&x&&rt(d,x)})});const _e=e.querySelector("[data-single-floor-drop]");_e&&i.scope.canEditDeployment&&p.spatial&&(_e.addEventListener("dragover",l=>{l.preventDefault(),_e.classList.add("is-drop-active")}),_e.addEventListener("dragleave",()=>{_e.classList.remove("is-drop-active")}),_e.addEventListener("drop",l=>{l.preventDefault(),_e.classList.remove("is-drop-active");const d=_e.dataset.singleFloorDrop,x=Array.from(l.dataTransfer?.files??[]).find(A=>A.type.startsWith("image/"));d&&x&&rt(d,x)})),e.querySelector("[data-clear-floor-plan]")?.addEventListener("click",l=>{const d=l.currentTarget.dataset.clearFloorPlan,x=D.floors.find(A=>A.id===d);!d||!x||(vt(),aa={title:`清空「${x.name}」平面底图`,body:"清空后本层将回到无图状态（不会删除已绑定的设备物理安装记录）。确认清空吗？",confirmLabel:"确认清空",danger:!0,action:{kind:"clear_floor_plan",floorId:d}},V())}),e.querySelectorAll("[data-open-lightbox]").forEach(l=>{l.addEventListener("click",d=>{d.stopPropagation();const x=l.dataset.lbTitle??"平面底图预览",A=l.dataset.lbSrc??"";A&&(_a={title:x,imageUrl:A},V())})}),e.querySelector("[data-close-lightbox]")?.addEventListener("click",()=>{_a=null,V()}),e.querySelector("[data-lightbox-scrim]")?.addEventListener("click",l=>{l.target===l.currentTarget&&(_a=null,V())});function $t(l,d){if(!l||d.length===0)return;const x=ha(l),A=new Map;x.forEach(he=>{const Me=zn(he.name)??he.name.toUpperCase();A.set(Me,A.has(Me)?null:he)}),!pn&&(ma.push(...d.map(he=>{const Me=zn(he.name),nt=Me?A.get(Me):void 0;return{id:crypto.randomUUID(),file:he,matchedFloorId:nt?.id??null,error:he.type&&!he.type.startsWith("image/")?"文件不是图片，请移除后选择楼层图":void 0}})),Bt="",dn=!0,V())}e.querySelector("[data-batch-upload-floors]")?.addEventListener("change",l=>{const d=l.currentTarget;$t(d.dataset.batchUploadFloors??"",Array.from(d.files??[]))});const Lt=e.querySelector("[data-batch-dropzone]");Lt&&i.scope.canEditDeployment&&p.spatial&&(Lt.addEventListener("dragover",l=>{l.preventDefault(),to||(to=!0,Lt.style.borderColor="var(--pacom-accent-solid)",Lt.style.background="var(--pacom-accent-soft)")}),Lt.addEventListener("dragleave",()=>{to=!1,Lt.style.borderColor="",Lt.style.background=""}),Lt.addEventListener("drop",l=>{l.preventDefault(),to=!1;const d=Array.from(l.dataTransfer?.files??[]);$t(Lt.dataset.batchDropzone??"",d)})),e.querySelectorAll("[data-batch-override-floor]").forEach(l=>{l.addEventListener("change",()=>{const d=ma.find(x=>x.id===l.dataset.batchOverrideFloor);d&&(d.matchedFloorId=l.value||null,V())})}),e.querySelector("[data-cancel-batch-upload]")?.addEventListener("click",()=>{ma=[],V()}),e.querySelectorAll("[data-remove-batch-file]").forEach(l=>{l.onclick=()=>{pn||(ma=ma.filter(d=>d.id!==l.dataset.removeBatchFile),V())}}),e.querySelector("[data-confirm-batch-upload]")?.addEventListener("click",async()=>{if(pn||!i.scope.canEditDeployment||!t.upsertFloor)return;const l=ha(me);if(!Al(ma,l).ready){Bt="请逐张选择不同的目标楼层，或移除不需要的文件。",V();return}const d=[...ma];pn=!0,Bt="",V();for(const x of d){const A=l.find(he=>he.id===x.matchedFloorId);try{if(!i.scope.allowedFloorIds.includes(A.id))throw new Error("当前账号无法更换该楼层图纸");const he=await es(x.file,1800,.84);await t.upsertFloor({id:A.id,buildingId:A.buildingId,kind:A.kind,level:A.level,name:A.name,areaSqm:A.areaSqm,expectedPlanVersion:A.plan?.planVersion??0,planImageUrl:he}),ma=ma.filter(Me=>Me.id!==x.id),ao.push(`${x.file.name} → ${A.name}`),da?.floorId===A.id&&(da=null)}catch(he){x.error=ia(he)}}pn=!1,ma.length?Bt="以下文件未导入。成功文件已单独记录，重试只处理剩余文件。":(St=`已导入 ${ao.length} 张底图：${ao.join("、")}。`,vt()),await Wt(),dn||ui()}),e.querySelectorAll("[data-apply-zone-tpl]").forEach(l=>{l.addEventListener("click",async()=>{const d=Kl.find(A=>A.key===l.dataset.applyZoneTpl),x=D.floors.find(A=>A.id===l.dataset.tplFloor);if(!(!d||!x))try{for(const A of d.items)await t.upsertZone?.({floorId:x.id,name:`${x.name} ${A.suffix}`,category:A.category});St=`已按「${d.label}」模板为 ${x.name} 创建 ${d.items.length} 个功能区。`,await Wt()}catch(A){kt(A),V()}})}),e.querySelector("[data-attach-doc]")?.addEventListener("change",async l=>{const d=l.currentTarget,x=d.dataset.attachDoc,A=d.files?.[0],he=D.floors.find(nt=>nt.id===x);if(!x||!A||!he||!t.attachFloorDoc)return;const Me=A.size>=1024*1024?`${(A.size/(1024*1024)).toFixed(1)} MB`:`${Math.max(1,Math.round(A.size/1024))} KB`;try{if(!A.size||A.size>4*1024*1024)throw new Error("请选择非空且不超过 4 MB 的工程资料。");sr(A.name,A.type);const nt=await Xl(A);if(Dt||Re!==x)return;await t.attachFloorDoc({floorId:x,name:A.name,category:Fc(A.name),boundScope:`${he.name} ｜ 工程资料`,planVersion:he.plan?.planVersion,updatedAt:new Date().toISOString().slice(0,10),size:Me,fileUrl:nt,mimeType:A.type||void 0}),St=`已为 ${he.name} 关联文档「${A.name}」。`,await qt(),V()}catch(nt){kt(nt),V()}}),e.querySelectorAll("[data-doc-category]").forEach(l=>{l.addEventListener("change",async()=>{const d=l.dataset.docCategory;if(!(!d||!t.updateFloorDocCategory))try{await t.updateFloorDocCategory(d,l.value),St=`已更新资料分类为「${l.value}」。`,await qt(),V()}catch(x){kt(x),V()}})}),e.querySelectorAll("[data-del-doc]").forEach(l=>{l.addEventListener("click",()=>{const d=l.dataset.delDoc,x=$e.find(A=>A.id===d);!d||!x||(vt(),aa={title:`移除工程资料「${x.name}」`,body:"移除后将不再在此楼层的工程资料列表中显示，确认移除吗？",confirmLabel:"确认移除",danger:!0,action:{kind:"delete_doc",docId:d}},V())})}),e.querySelectorAll("[data-preview-doc]").forEach(l=>{l.addEventListener("click",async()=>{const d=$e.find(A=>A.id===l.dataset.previewDoc);if(!d)return;const x=ne;try{const A=await ir(t,d);if(Dt||x!==ne||Re!==d.floorId||!$e.some(he=>he.id===d.id))return;A.type.startsWith("image/")&&!d.name.toLowerCase().endsWith(".dwg")?_a={title:d.name,imageUrl:A.url}:(lr(d.name,A.blob),St="已下载工程附件「"+d.name+"」。")}catch(A){if(Dt||x!==ne)return;kt(A)}V()})}),e.querySelector("[data-add-zone]")?.addEventListener("submit",async l=>{l.preventDefault();const d=l.currentTarget.dataset.addZone,x=new FormData(l.currentTarget),A=String(x.get("zoneName")??"").trim(),he=String(x.get("zoneCat")??"office");if(A)try{await t.upsertZone?.({floorId:d,name:A,category:he}),St=`已添加功能区「${A}」。`,await Wt()}catch(Me){kt(Me),V()}}),e.querySelectorAll("[data-zone-list-draw]").forEach(l=>{l.addEventListener("click",()=>{const d=D.floors.find(A=>A.id===Re),x=D.zones.find(A=>A.id===l.dataset.zoneListDraw&&A.floorId===Re);!d||!x||!Es(d).canWrite(x.id)||(c.open(d,x),V(),e.querySelector("[data-zone-name], [data-zone-reload]")?.focus())})}),e.querySelectorAll("[data-edit-zone]").forEach(l=>{l.addEventListener("click",()=>{Vt=l.dataset.editZone??null,V()})}),e.querySelector("[data-cancel-edit-zone]")?.addEventListener("click",()=>{Vt=null,V()}),e.querySelector("[data-save-edit-zone]")?.addEventListener("submit",async l=>{l.preventDefault();const d=l.currentTarget,x=new FormData(d),A=String(x.get("zName")??"").trim(),he=String(x.get("zCat")??"office");if(A)try{await t.upsertZone?.({id:d.dataset.saveEditZone,floorId:d.dataset.zoneFloor,name:A,category:he,expectedRevision:D.zones.find(Me=>Me.id===d.dataset.saveEditZone)?.revision??0}),Vt=null,St=`已更新功能区「${A}」。`,await Wt()}catch(Me){kt(Me),V()}}),e.querySelectorAll("[data-del-zone]").forEach(l=>{l.addEventListener("click",()=>{const d=l.dataset.delZone,x=D.zones.find(A=>A.id===d);x&&hi(x)})}),e.querySelectorAll("[data-open-copy-zones]").forEach(l=>{l.addEventListener("click",()=>{const d=l.dataset.openCopyZones??null;vt(),oo=d,Fa=new Set,V()})}),e.querySelectorAll("[data-copy-preset]").forEach(l=>{l.addEventListener("click",()=>{const d=l.dataset.copyPreset,x=ha(me).filter(A=>A.id!==oo);d==="empty"?Fa=new Set(x.filter(A=>A.kind==="above"&&D.zones.filter(he=>he.floorId===A.id).length===0).map(A=>A.id)):d==="above"?Fa=new Set(x.filter(A=>A.kind==="above").map(A=>A.id)):Fa.clear(),V()})}),e.querySelectorAll("[data-copy-target-floor]").forEach(l=>{l.addEventListener("change",()=>{const d=l.dataset.copyTargetFloor;d&&(l.checked?Fa.add(d):Fa.delete(d),V())})}),e.querySelector("[data-confirm-copy-zones]")?.addEventListener("click",async l=>{const d=l.currentTarget.dataset.confirmCopyZones,x=Array.from(Fa);if(!(!d||x.length===0))try{const A=await t.copyZonesToFloors?.(d,x)??0;vt(),Fa.clear(),St=`已将当前层功能区复用至 ${x.length} 个目标楼层（共新增 ${A} 个功能区）。`,await Wt()}catch(A){kt(A),V()}}),e.querySelectorAll("[data-scrubber-floor]").forEach(l=>{l.addEventListener("click",async()=>{const d=l.dataset.scrubberFloor;d&&(ya(d),await qt(),V(),e.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0}))})}),e.querySelector("[data-compact-search]")?.addEventListener("click",()=>{It=!0,V(),e.querySelector("[data-dep-canvas-search]")?.focus()});const wa=e.querySelector("[data-dep-canvas-search]");wa?.addEventListener("focus",()=>{It||(It=!0,V(),e.querySelector("[data-dep-canvas-search]")?.focus())}),Ba(wa,l=>{Ua=l.currentTarget.value,It=!0,V();const d=e.querySelector("[data-dep-canvas-search]");d&&(d.focus(),d.setSelectionRange(Ua.length,Ua.length))}),e.querySelector("[data-toggle-hud-pool]")?.addEventListener("click",()=>{It=!It,V()}),e.querySelector("[data-close-hud-pool]")?.addEventListener("click",()=>{It=!1,V();const l=e.querySelector("[data-compact-search]");(l?.getClientRects().length?l:e.querySelector("[data-toggle-hud-pool]"))?.focus()}),e.querySelectorAll("[data-dev-filter]").forEach(l=>{l.addEventListener("click",()=>{ln=l.dataset.devFilter??"all",V()})}),e.querySelectorAll("[data-brush]").forEach(l=>{l.addEventListener("click",()=>{Aa=l.dataset.brush??"device",V()})}),e.querySelectorAll("[data-dep-zoom]").forEach(l=>{l.addEventListener("click",()=>{const d=l.dataset.depZoom;d==="in"?re=Math.min(2.6,Number((re+.2).toFixed(2))):d==="out"?re=Math.max(.6,Number((re-.2).toFixed(2))):(re=1,m=0,w=0),Ro()})});const ta=e.querySelector('[data-role="dep-stage"]');if(ta&&!ie){let l=!1,d=0,x=0,A=0,he=0;ta.addEventListener("pointerdown",nt=>{nt.target?.closest("button, input, select, .pacom-hud-search-wrap, .dep-canvas-mode-pill, .dep-canvas-toast")||(l=!0,d=nt.clientX,x=nt.clientY,A=m,he=w,ta.classList.add("is-panning"),ta.setPointerCapture?.(nt.pointerId))}),ta.addEventListener("pointermove",nt=>{l&&(m=A+(nt.clientX-d),w=he+(nt.clientY-x),Ro())});const Me=()=>{l&&(l=!1,ta.classList.remove("is-panning"))};ta.addEventListener("pointerup",Me),ta.addEventListener("pointercancel",Me),ta.addEventListener("wheel",nt=>{nt.preventDefault();const xt=nt.deltaY<0?.12:-.12;re=Math.max(.6,Math.min(2.6,Number((re+xt).toFixed(2)))),Ro()},{passive:!1}),ta.addEventListener("dblclick",nt=>{nt.target?.closest("button")||(re=1,m=0,w=0,Ro())})}e.querySelectorAll("[data-drag-pin]").forEach(l=>{l.addEventListener("pointerdown",d=>{if(d.button!==0||ie||Aa!=="device"||!i.scope.canEditDeployment)return;const x=e.querySelector('[data-role="deploy-plan"]');if(!x)return;const A=l.dataset.dragPin,he=l.style.left,Me=l.style.top,nt=d.clientX,xt=d.clientY;let Tt=!1,Ht=.5,At=.5;const ra=fa=>{const hn=Math.hypot(fa.clientX-nt,fa.clientY-xt);if(!Tt&&hn<5)return;Tt=!0,l.classList.add("is-dragging");const Dn=x.getBoundingClientRect();Ht=Math.max(.02,Math.min(.98,(fa.clientX-Dn.left)/Dn.width)),At=Math.max(.02,Math.min(.98,(fa.clientY-Dn.top)/Dn.height)),l.style.left=`${(Ht*100).toFixed(2)}%`,l.style.top=`${(At*100).toFixed(2)}%`},_n=()=>{qo=void 0,window.removeEventListener("pointermove",ra),window.removeEventListener("pointerup",Li),window.removeEventListener("pointercancel",sa),l.classList.remove("is-dragging")},sa=()=>{_n(),l.style.left=he,l.style.top=Me};qo=sa;const Li=async()=>{if(_n(),Dt||!Tt)return;He=!0,window.setTimeout(()=>{He=!1},120);const fa=P.find(hn=>hn.id===A);if(fa){if(fa.planPoint&&Math.abs(fa.planPoint.x-Ht)<.001&&Math.abs(fa.planPoint.y-At)<.001){l.style.left=he,l.style.top=Me;return}try{const hn=D.floors.find(Dn=>Dn.id===Re)?.plan?.planVersion??1;await t.updateDevicePlanPoint({deviceId:fa.id,floorId:Re,planVersion:hn,x:Ht,y:At,expectedVersion:fa.version}),Yt(`已拖拽微调「${fa.name}」坐标（硬件绑定与物理复核保持不变）。`),await qt(),V()}catch(hn){l.style.left=he,l.style.top=Me,kt(hn),V()}}};window.addEventListener("pointermove",ra),window.addEventListener("pointerup",Li),window.addEventListener("pointercancel",sa)})}),Ba(e.querySelector("[data-list-search]"),l=>{Ee=l.currentTarget.value,V();const d=e.querySelector("[data-list-search]");d&&(d.focus(),d.setSelectionRange(Ee.length,Ee.length))}),e.querySelector("[data-list-filter]")?.addEventListener("change",l=>{Te=l.currentTarget.value??"all",V()}),e.querySelector("[data-list-cat-filter]")?.addEventListener("change",l=>{Ke=l.currentTarget.value??"all",V()}),e.querySelector("[data-clear-list-filter]")?.addEventListener("click",()=>{Ee="",Te="all",Ke="all",V()}),e.querySelectorAll("[data-refresh-dep]").forEach(l=>{l.addEventListener("click",async()=>{await Wt(),e.querySelector("[data-refresh-dep]")?.focus({preventScroll:!0})})}),e.querySelector("[data-create-dev]")?.addEventListener("submit",async l=>{if(l.preventDefault(),!t.createDeploymentDevice)return;const d=new FormData(l.currentTarget),x=String(d.get("devName")??"").trim(),A=String(d.get("devPreset")??"sensor"),he=String(d.get("devZone")??"")||null,Me=Xs.find(nt=>nt.key===A)??Xs[0];if(!(!x||!Re))try{const nt=await t.createDeploymentDevice({projectId:ke,buildingId:me,floorId:Re,logicalZoneId:he,name:x,category:Me.category,defaultProxy:Me.defaultProxy,defaultRelay:Me.defaultRelay});vt(),bt=nt.id,Pt=!0,ea="binding",se=!1;const xt=!!D.floors.find(Tt=>Tt.id===Re)?.plan;ie=f==="device_marking"&&xt,!xt&&f==="device_marking"&&(It=!0),Yt(ie?`已新增「${x}」（待入网 ｜ 未标记），请点击平面图落点。`:`已新增「${x}」（待入网 ｜ 未标记，${Me.hint}）。`),await qt(),pa(P.find(Tt=>Tt.id===nt.id)),V()}catch(nt){Bt=ia(nt),V()}}),e.querySelectorAll("[data-pick-dev]").forEach(l=>{l.addEventListener("click",d=>{if(d.stopPropagation(),He)return;bt=l.dataset.pickDev??null,Pt=!0,ea="binding",se=!1;const x=P.find(A=>A.id===bt);pa(x),V()})}),e.querySelectorAll("[data-open-dev-drawer]").forEach(l=>{l.addEventListener("click",d=>{if(d.target?.closest("button"))return;bt=l.dataset.openDevDrawer??null,Pt=!0,ea="binding",se=!1;const x=P.find(A=>A.id===bt);pa(x),V()})}),e.querySelectorAll("[data-open-dev-params]").forEach(l=>{l.addEventListener("click",d=>{d.stopPropagation(),Cs="more",bt=l.dataset.openDevParams??null,Pt=!0,ea="params",se=!1;const x=P.find(A=>A.id===bt);pa(x),V()})}),e.querySelectorAll("[data-quick-verify-dev]").forEach(l=>{l.addEventListener("click",async d=>{d.stopPropagation();const x=P.find(A=>A.id===l.dataset.quickVerifyDev);if(!(!x||!x.hardwareBinding))try{await t.updateDeviceHardwareBinding({deviceId:x.id,gatewayId:x.hardwareBinding.gatewayId,protocol:x.hardwareBinding.protocol,networkAddress:x.hardwareBinding.networkAddress,portOrChannel:x.hardwareBinding.portOrChannel,modbusUnitId:x.hardwareBinding.modbusUnitId,physicalInstalled:!0,expectedVersion:x.version}),St=`已完成「${x.name}」现场物理安装一键复核。`,await qt(),bt===x.id&&pa(P.find(A=>A.id===x.id)),V()}catch(A){kt(A),V()}})}),e.querySelectorAll("[data-toggle-edit-dev-meta]").forEach(l=>{l.addEventListener("click",()=>{se=!se,V()})}),e.querySelector("[data-save-dev-meta]")?.addEventListener("submit",async l=>{if(l.preventDefault(),!t.updateDeploymentDevice)return;const d=l.currentTarget,x=d.dataset.saveDevMeta,A=new FormData(d),he=String(A.get("editDevName")??"").trim(),Me=String(A.get("editDevZone")??"")||null;if(he)try{await t.updateDeploymentDevice(x,{name:he,logicalZoneId:Me}),se=!1,St=`已更新设备基础信息「${he}」。`,await qt(),V()}catch(nt){kt(nt),V()}}),e.querySelector("[data-del-dev]")?.addEventListener("click",l=>{const d=l.currentTarget.dataset.delDev,x=P.find(A=>A.id===d);!d||!x||(vt(),aa={title:`删除设备「${x.name}」`,body:"将同步移除该设备的平面坐标、硬件绑定、关联灯点及分组成员引用，此操作不可撤销。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_device",deviceId:d}},V())}),e.querySelector("[data-open-plan-swap-review]")?.addEventListener("click",l=>{const d=l.currentTarget.dataset.openPlanSwapReview??Re;vt(),Mo=d,V()}),e.querySelector("[data-clear-plan-alert]")?.addEventListener("click",async l=>{const d=l.currentTarget.dataset.clearPlanAlert;if(!(!d||!t.clearPlanChangeAlert))try{const x=U[d];if(!x||d!==Re)return;await t.clearPlanChangeAlert(d,{expectedPlanVersion:x.currentVersion,devices:P.filter(A=>A.floorId===d&&A.planPoint).map(A=>({deviceId:A.id,version:A.version})),lightMarkers:te.filter(A=>A.floorId===d).map(({id:A,x:he,y:Me})=>({id:A,x:he,y:Me}))}),await qt(),delete U[d],vt(),Yt("已确认换图后的设备点位无误，请前往「交付验收」重新执行全层自检后方可冻结新版本。"),V()}catch(x){kt(x),V()}}),e.querySelectorAll("[data-drawer-tab]").forEach(l=>{l.addEventListener("click",()=>{ea=l.dataset.drawerTab??"binding",V()})}),e.querySelector("[data-close-sel]")?.addEventListener("click",xi),e.querySelectorAll("[data-toggle-place]").forEach(l=>{l.addEventListener("click",()=>{f!=="device_marking"?(f="device_marking",ie=!0):ie=!ie,V()})}),e.querySelectorAll("[data-binding-field]").forEach(l=>{const d=()=>{const x=P.find(he=>he.id===bt);if(!x||((!Mt||Mt.deviceId!==x.id)&&pa(x),!Mt))return;const A=l.dataset.bindingField;if(A==="protocol"?Mt.protocol=l.value:A==="gatewayId"?Mt.gatewayId=l.value:A==="networkAddress"?Mt.networkAddress=l.value:A==="portOrChannel"?Mt.portOrChannel=l.value:A==="modbusUnitId"&&(Mt.modbusUnitId=l.value),A==="protocol"){const he=e.querySelector("[data-modbus-unit]");he&&(he.hidden=!l.value.startsWith("modbus_"))}Z.set(x.id,{draft:{...Mt},version:Z.get(x.id)?.version??x.version})};l.addEventListener("input",d),l.addEventListener("change",d)}),e.querySelector("[data-toggle-phys]")?.addEventListener("click",()=>{const l=P.find(d=>d.id===bt);l&&((!Mt||Mt.deviceId!==l.id)&&pa(l),Mt&&(Mt.physicalInstalled=!Mt.physicalInstalled,Z.set(l.id,{draft:{...Mt},version:Z.get(l.id)?.version??l.version})),V())}),e.querySelectorAll("[data-ping-dev]").forEach(l=>{l.addEventListener("click",d=>{d.stopPropagation();const x=P.find(A=>A.id===l.dataset.pingDev);x&&Mn("identify",x.id,[x.id],x.floorId)})}),e.querySelector("[data-add-light-marker]")?.addEventListener("click",async l=>{if(!t.addLightMarker)return;const d=l.currentTarget.dataset.addLightMarker,x=te.filter(A=>A.deviceId===d).length+1;try{await t.addLightMarker({deviceId:d,floorId:Re,channel:`回路 ${x}`,label:`照明点位 ${x}`,x:Math.min(.86,.35+x*.1),y:.42}),Aa="light_marker",Yt(`已新增「回路 ${x}」可视化灯点。`),await qt(),V()}catch(A){kt(A),V()}}),e.querySelectorAll("[data-del-light-marker]").forEach(l=>{l.addEventListener("click",async()=>{if(!t.deleteLightMarker)return;const d=l.dataset.delLightMarker;if(d)try{await t.deleteLightMarker(d),await qt(),V()}catch(x){kt(x),V()}})}),e.querySelectorAll("[data-toggle-mesh-role]").forEach(l=>{l.addEventListener("click",async()=>{if(!t.updateMeshRole)return;const d=l.dataset.meshDev,x=l.dataset.toggleMeshRole,A=ce[d]??{proxy:!1,relay:!1,meshUuid:Yl(Re)};try{await t.updateMeshRole(d,Re,{[x]:!A[x]}),da?.floorId===Re&&(da=null),Yt(`已更新节点 ${x.toUpperCase()} 状态，请前往「设备网络」重新同步边缘。`),await qt(),V()}catch(he){kt(he),V()}})}),e.querySelector('[data-role="deploy-plan"]')?.addEventListener("click",async l=>{if(He)return;const d=P.find(Me=>Me.id===bt),x=l.currentTarget.getBoundingClientRect(),A=Math.max(.02,Math.min(.98,(l.clientX-x.left)/x.width)),he=Math.max(.02,Math.min(.98,(l.clientY-x.top)/x.height));if(ie&&d){try{const Me=D.floors.find(nt=>nt.id===Re)?.plan?.planVersion??1;await t.updateDevicePlanPoint({deviceId:d.id,floorId:Re,planVersion:Me,x:A,y:he,expectedVersion:d.version}),ie=!1,Yt(`已更新「${d.name}」图上坐标（硬件绑定与物理复核保持不变）。`),await qt(),V()}catch(Me){kt(Me),V()}return}if(Aa==="light_marker"&&d?.category==="lighting"&&i.scope.canEditDeployment&&t.addLightMarker){const Me=te.filter(nt=>nt.deviceId===d.id).length+1;try{await t.addLightMarker({deviceId:d.id,floorId:Re,channel:`回路 ${Me}`,label:`灯点 ${Me}`,x:Number(A.toFixed(4)),y:Number(he.toFixed(4))}),Yt(`已为「${d.name}」布置「回路 ${Me}」可视化灯点。`),await qt(),V()}catch(nt){kt(nt),V()}}}),e.querySelector("[data-discard-binding]")?.addEventListener("click",async()=>{const l=bt;l&&(Z.delete(l),await qt(),pa(P.find(d=>d.id===l)),V(),e.querySelector('[data-binding-field="networkAddress"]')?.focus())}),e.querySelector('[data-role="binding-form"]')?.addEventListener("submit",async l=>{l.preventDefault();const d=P.find(nt=>nt.id===bt);if(!d)return;const x=new FormData(l.currentTarget),A=String(x.get("gatewayId")??"").trim(),he=String(x.get("networkAddress")??"").trim(),Me=String(x.get("portOrChannel")??"").trim();if(d.category!=="gateway"&&!A){na="请先为本层登记并选择所属上游网关，再保存硬件绑定。",V();return}if(!he){na="请填写设备网络地址或通信主题后再保存硬件绑定。",V();return}try{await t.updateDeviceHardwareBinding({deviceId:d.id,gatewayId:d.category==="gateway"?d.id:A,protocol:String(x.get("protocol")),networkAddress:he,portOrChannel:Me,modbusUnitId:String(x.get("protocol")).startsWith("modbus_")&&x.get("modbusUnitId")?Number(x.get("modbusUnitId")):void 0,physicalInstalled:Mt?.deviceId===d.id?Mt.physicalInstalled:d.physicalInstalled,expectedVersion:Z.get(d.id)?.version??d.version}),Z.delete(d.id),na="",da?.floorId===Re&&(da=null),Yt(`已保存「${d.name}」硬件绑定与物理复核状态。`),await qt(),bt===d.id&&pa(P.find(nt=>nt.id===d.id)),V()}catch(nt){kt(nt),V()}}),e.querySelector("[data-retry-device-params]")?.addEventListener("click",async()=>{await qt(),V()});const Da=e.querySelector("[data-save-dev-params]");if(Da){const l=Da.dataset.saveDevParams,d=P.find(he=>he.id===l),x=F.get(l),A=Da.querySelector("[type=submit]");if(d&&x?.state==="loaded"&&i.scope.canEditDeployment&&t.saveDeviceParams){const he=t.saveDeviceParams.bind(t);Da.addEventListener("input",()=>{A.disabled=We.has(l)||!nl(Da,d,x.values)}),Da.addEventListener("submit",async Me=>{Me.preventDefault();const nt=nl(Da,d,x.values);if(!(!nt||We.has(l)||!i.scope.canEditDeployment||Re!==d.floorId||F.get(l)!==x)){A.disabled=!0,We.add(l);try{if(await he(l,d.floorId,nt,x.signature),Dt||Re!==d.floorId)return;da?.floorId===d.floorId&&(da=null),Yt("已保存设备自治参数，请重新同步边缘配置并执行全层自检。"),await qt()}catch(xt){!Dt&&Re===d.floorId&&(F.set(l,{state:"error",message:"参数未确认保存，请重新读取。"+ia(xt)}),kt(xt))}finally{We.delete(l),!Dt&&Re===d.floorId&&V()}}})}}e.querySelector("[data-ftt-test]")?.addEventListener("click",()=>{const l=P.find(d=>d.id===bt);l&&fi(l)}),e.querySelectorAll("[data-ftt-dev]").forEach(l=>{l.addEventListener("click",d=>{d.stopPropagation();const x=P.find(A=>A.id===l.dataset.fttDev);x&&fi(x)})}),e.querySelectorAll("[data-batch-ftt]").forEach(l=>{l.addEventListener("click",()=>void vi(Re))}),e.querySelectorAll("[data-floor-ftt]").forEach(l=>{l.addEventListener("click",()=>{const d=l.dataset.floorFtt;d&&vi(d)})}),e.querySelector("[data-dismiss-ftt]")?.addEventListener("click",()=>{da=null,V()}),e.querySelectorAll("[data-export-inv]").forEach(l=>{l.addEventListener("click",()=>yr())}),e.querySelector("[data-group-select-ls]")?.addEventListener("click",()=>{if(!Gt)return;const l=P.filter(x=>nn(x)&&(x.category==="lighting"||x.category==="sensor")).map(x=>x.id),d=new Set([...Gt.draftMemberIds,...l]);Gt.draftMemberIds=Array.from(d),Bt="",V()}),e.querySelector("[data-save-group]")?.addEventListener("submit",async l=>{if(l.preventDefault(),!t.upsertDeviceGroup)return;const d=l.currentTarget,x=d.dataset.saveGroup||void 0,A=new FormData(d),he=String(A.get("gName")??"").trim(),Me=A.get("gTrack")??"mesh_auto",nt=String(A.get("gType")??"灯光联动组"),xt=Array.from(new Set(A.getAll("gMemberIds").map(Ht=>String(Ht)).filter(Boolean)));if(!he)return;const Tt=xt.map(Ht=>P.find(At=>At.id===Ht)).filter(Ht=>!!(Ht&&Ht.category!=="gateway"));if(Me==="mesh_auto"&&nt.includes("灯")&&!Tt.some(Ht=>Ht.category==="lighting")){Bt="端侧灯光联动组至少需勾选 1 台照明执行设备（驱动器 / 开关面板），不可创建仅含网关或传感器的空壳组；可点击上方「一键勾选本层照明与传感」。",V();return}if(Tt.length===0){Bt="请至少选择 1 台受控末端或传感器设备，不可创建空壳分组。",V();return}try{await t.upsertDeviceGroup({id:x,track:Me,groupType:nt,name:he,floorId:Re,includesAdapter:Me==="mesh_auto",deviceIds:xt}),vt(),Yt(`${x?"已更新":"已新建"}${Me==="mesh_auto"?"端侧蓝牙 Mesh 自治组":"云端业务分组"}「${he}」（${xt.length} 台成员）。`),await qt(),V()}catch(Ht){Bt=ia(Ht),V()}}),e.querySelectorAll("[data-del-group]").forEach(l=>{l.addEventListener("click",()=>{const d=l.dataset.delGroup,x=je.find(A=>A.id===d);!d||!x||(vt(),aa={title:`删除设备分组「${x.name}」`,body:"删除分组不会移除成员设备，但会解除该群组的批量联动配置。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_group",groupId:d}},V())})}),e.querySelectorAll("[data-test-group]").forEach(l=>{l.addEventListener("click",()=>{const d=je.find(A=>A.id===l.dataset.testGroup);if(!d)return;const x=P.filter(A=>d.deviceIds.includes(A.id)&&A.category!=="gateway");x.length&&Mn("group_test",d.id,x.map(A=>A.id),Re)})}),e.querySelector("[data-run-mesh-check]")?.addEventListener("click",()=>hr()),e.querySelector("[data-clear-mesh-findings]")?.addEventListener("click",()=>{st=[],V()}),e.querySelector("[data-sync-edge]")?.addEventListener("click",async()=>{if(!t.syncEdgeGateway||!Re){kt("当前未选中可同步的楼层或后端同步接口未就绪。"),V();return}const l=Re;if(!i.scope.canEditDeployment||!Ka(D,i.scope,l)||ge.has(l))return;const d=K[l]??Fe;ge.add(l),V();try{const x=await t.syncEdgeGateway(l);if(Dt)return;K[l]=x;const A=d.dirty||x.version!==d.version;A&&(delete T[l],da?.floorId===l&&(da=null)),Re===l&&(Fe=x,f==="device_network"&&Yt(A?`已同步边缘基线 v${x.version}，请重新执行全层自检。`:`本层已是最新边缘基线 v${x.version}。`))}catch(x){!Dt&&Re===l&&kt(x,{label:"前往设备标记绑定网关 →",nav:"device_marking"})}finally{ge.delete(l),!Dt&&Re===l&&V()}}),e.querySelectorAll("[data-topo-mode]").forEach(l=>{l.addEventListener("click",()=>{Je=l.dataset.topoMode??"mesh",V()})}),e.querySelectorAll("[data-inventory-view]").forEach(l=>{l.onclick=()=>{M=l.dataset.inventoryView==="topology"?"topology":"list",V(),e.querySelector(`[data-inventory-view="${M}"]`)?.focus()}});const qs=e.querySelector("[data-group-search]");Ba(qs,l=>{J=l.currentTarget.value,V(),e.querySelector("[data-group-search]")?.focus()}),e.querySelectorAll("[data-select-group]").forEach(l=>{l.onclick=()=>{be=l.dataset.selectGroup??null,V(),e.querySelector(`[data-select-group="${CSS.escape(be??"")}"]`)?.focus()}}),e.querySelectorAll("[data-view-binding]").forEach(l=>{l.onclick=()=>{Cs="binding",bt=l.dataset.viewBinding??null,Pt=!0,ea="binding",pa(P.find(d=>d.id===bt)),V()}});async function ji(l,d){const x=[...W.values()].flat().find(Me=>Me.id===l);if(!x||!i.scope.allowedFloorIds.includes(x.floorId))return;const A=E,he=f;f=d,ya(x.floorId),await qt(),!(Re!==x.floorId||!P.some(Me=>Me.id===l))&&(bt=l,Pt=!0,ea="binding",Zt={nav:he,label:Tn[he].title,scope:A,deviceId:l},pa(x),V(),e.querySelector('[data-drawer-tab="binding"]')?.focus({preventScroll:!0}))}e.querySelectorAll("[data-open-scoped-device]").forEach(l=>{l.onclick=()=>{ji(l.dataset.openScopedDevice,"device_list")}}),e.querySelectorAll("[data-topo-jump]").forEach(l=>{l.addEventListener("click",()=>{if(E.level!=="floor"){ji(l.dataset.topoJump,"device_marking");return}bt=l.dataset.topoJump??null,Pt=!0,ea="binding",se=!1,Zt={nav:f,label:Tn[f].title},f="device_marking";const d=P.find(x=>x.id===bt);pa(d),V()})}),e.querySelector("[data-retry-connections]")?.addEventListener("click",async l=>{l.currentTarget.disabled=!0,await fn(),V(),(e.querySelector("[data-retry-connections]")??e.querySelector("[data-conn-status-filter]"))?.focus()}),e.querySelector("[data-inspect-connection]")?.addEventListener("click",l=>{at=l.currentTarget.dataset.inspectConnection??null,tt="attention",Le="",V(),at&&e.querySelector(`[data-select-topo-conn="${CSS.escape(at)}"],[data-expand-conn="${CSS.escape(at)}"]`)?.focus()}),e.querySelector("[data-toggle-conn-more]")?.addEventListener("click",l=>{l.stopPropagation(),ua=!ua,wt=null,V()}),e.querySelectorAll("[data-toggle-conn-row-menu]").forEach(l=>{l.addEventListener("click",d=>{d.stopPropagation();const x=l.dataset.toggleConnRowMenu??null;wt=wt===x?null:x,ua=!1,V()})}),e.querySelectorAll("[data-select-topo-conn]").forEach(l=>{l.addEventListener("click",()=>{at=l.dataset.selectTopoConn??null,V()})}),e.querySelectorAll("[data-conn-jump-dev]").forEach(l=>{l.addEventListener("click",async()=>{const d=l.dataset.connJumpDev??null,x=l.dataset.connJumpFloor??"",A=E;x&&ya(x),bt=d,Pt=!0,ea="binding",Zt={nav:"connections",label:"系统接入",scope:A},f="device_list",await qt(),pa(P.find(he=>he.id===d)),V()})}),e.querySelector("[data-req-restart-edge]")?.addEventListener("click",()=>{ua=!1,vt(),aa={title:"确认重启边缘服务",body:"重启将导致当前项目边缘网关通信短暂中断约 5 秒，正在进行的实时采集将自动重连。确认执行重启吗？",confirmLabel:"确认重启",danger:!0,action:{kind:"restart_edge",projectId:ke}},V()}),e.querySelectorAll("[data-conn-view]").forEach(l=>{l.addEventListener("click",()=>{Ye=l.dataset.connView??"list",V()})}),Ba(e.querySelector("[data-conn-search]"),l=>{Le=l.currentTarget.value,V();const d=e.querySelector("[data-conn-search]");d&&(d.focus(),d.setSelectionRange(Le.length,Le.length))}),e.querySelector("[data-conn-status-filter]")?.addEventListener("change",l=>{tt=l.currentTarget.value??"all",V()}),e.querySelector("[data-conn-project]")?.addEventListener("change",l=>{const d=l.currentTarget.value,x=e.querySelector("[data-save-conn]"),A=new FormData(x);Cn={projectId:d,buildingId:"",floorId:"",name:String(A.get("cName")??""),protocol:String(A.get("cProto")??"bacnet_ip"),endpoint:String(A.get("cEndpoint")??"")},V(),e.querySelector("[data-conn-project]")?.focus()}),e.querySelector("[data-conn-bld-select]")?.addEventListener("change",l=>{const d=l.currentTarget.value,x=e.querySelector('[data-save-conn] select[name="cFloor"]');if(!x)return;if(!d){x.disabled=!0,x.innerHTML='<option value="">全项目不限楼层</option>';return}x.disabled=!1;const A=ha(d);x.innerHTML=`<option value="">整栋 / 不限楼层</option>${A.map(he=>`<option value="${n(he.id)}">${n(he.name)}</option>`).join("")}`}),e.querySelector("[data-save-conn]")?.addEventListener("submit",async l=>{if(l.preventDefault(),!t.upsertConnection)return;const d=l.currentTarget,x=d.dataset.saveConn||void 0,A=new FormData(d),he=String(A.get("cName")??"").trim(),Me=String(A.get("cProto")??"bacnet_ip"),nt=String(A.get("cEndpoint")??"").trim(),xt=String(A.get("cBuilding")??"").trim(),Tt=String(A.get("cFloor")??"").trim(),Ht=Ge.find(At=>At.id===x)?.projectId??String(A.get("cProject")??Cn?.projectId??"");if(Cn={projectId:Ht,name:he,buildingId:xt,floorId:Tt,protocol:Me,endpoint:nt},!he||!nt||!D.projects.some(At=>At.id===Ht)||xt&&!D.buildings.some(At=>At.id===xt&&At.projectId===Ht)||Tt&&!D.floors.some(At=>At.id===Tt&&At.buildingId===xt)){Bt="请选择有效的项目和服务范围。",V();return}try{const At=await t.upsertConnection({id:x,projectId:Ht,buildingId:xt,floorId:Tt,name:he,protocol:Me,endpoint:nt});vt(),na="";const ra=Nn([At],E,i.scope).length>0;if(St=`已保存通道「${he}」。${Qo[At.status]?.label??""}`,ra)Le="",tt="all",at=At.id;else{const _n=[D.projects.find(sa=>sa.id===At.projectId)?.name,D.buildings.find(sa=>sa.id===At.buildingId)?.name,D.floors.find(sa=>sa.id===At.floorId)?.name].filter(Boolean).join(" / ");St+=` · 归属 ${_n}，超出当前查看范围。`}await fn(),V(),ra&&e.querySelector(`[data-expand-conn="${CSS.escape(At.id)}"],[data-select-topo-conn="${CSS.escape(At.id)}"]`)?.focus()}catch(At){Bt=ia(At),V(),e.querySelector('[data-save-conn] input[name="cEndpoint"]')?.focus()}}),e.querySelectorAll("[data-del-conn]").forEach(l=>{l.addEventListener("click",()=>{const d=l.dataset.delConn,x=Ge.find(A=>A.id===d);!d||!x||(vt(),wt=null,aa={title:`删除接入通道「${x.name}」`,body:`删除后将停止对端点 ${x.endpoint} 的数据采集与控制下发，此操作不可撤销。确认删除吗？`,confirmLabel:"确认删除",danger:!0,action:{kind:"delete_connection",connectionId:d}},V())})}),e.querySelectorAll("[data-expand-conn]").forEach(l=>{l.addEventListener("click",()=>{const d=l.dataset.expandConn??null;at=at===d?null:d,V()})}),e.querySelectorAll("[data-ping-conn]").forEach(l=>{l.addEventListener("click",()=>{const d=Ge.find(x=>x.id===l.dataset.pingConn);d&&Mn("connection_probe",d.id,[],d.floorId||void 0)})}),e.querySelectorAll("[data-copy-endpoint]").forEach(l=>{l.addEventListener("click",async()=>{const d=l.dataset.endpointVal??"",x=l.dataset.copyEndpoint??null;wt=null;try{await navigator.clipboard.writeText(d),rn=x,St=`已复制接入端点：${d}`,V(),window.setTimeout(()=>{rn=null,V()},1600)}catch{}})}),e.querySelectorAll("[data-acc-filter]").forEach(l=>{l.addEventListener("click",()=>{di=l.dataset.accFilter??"all",V()})}),e.querySelectorAll("[data-toggle-defer-floor]").forEach(l=>{l.addEventListener("click",async()=>{const d=l.dataset.toggleDeferFloor,x=l.dataset.deferNext==="1";if(!(!d||!t.toggleFloorDeferred||!i.scope.canEditDeployment||!Ka(D,i.scope,d)||le.has(d))){le.add(d);try{const A=await t.toggleFloorDeferred(d,x);if(Dt)return;if(A.includes(d)!==x)throw new Error("本期范围未确认，请重新读取。");if(x?we.add(d):we.delete(d),delete N[d],await ja(),Dt)return;const he=D.floors.find(Me=>Me.id===d)?.name??d;St=x?`已将「${he}」标为本期不纳入（预留），不再计入缺项与同步分母。`:`已将「${he}」恢复纳入本期交付范围。`,V()}catch(A){kt(A),V()}finally{le.delete(d)}}})});async function As(l){const d={batch:l,meta:null};_t=d,V();try{if(!Ka(D,i.scope,l.floorId))throw new Error("完整交付证据需要整层查看权限。");if(!t.getDeliverySnapshotMeta)throw new Error("交付证据接口尚未接入");const x=await t.getDeliverySnapshotMeta(l.id);if(x&&(x.batchId!==l.id||x.floorId!==l.floorId))throw new Error("返回的证据与当前批次或楼层不匹配");d.meta=x??{batchId:l.id,floorId:l.floorId,floorName:D.floors.find(A=>A.id===l.floorId)?.name??l.floorId,snapshotSource:"legacy_missing",planVersion:0,edgeSyncVersion:0,configSignature:"",fttPassedAt:null,devices:[]}}catch(x){d.error="交付证据读取失败。"+ia(x)}!Dt&&_t===d&&V()}e.querySelectorAll("[data-open-snapshot]").forEach(l=>{l.onclick=()=>{const d=Be.find(x=>x.id===l.dataset.openSnapshot&&i.scope.allowedFloorIds.includes(x.floorId));d&&(vt(),As(d))}}),e.querySelector("[data-retry-snapshot]")?.addEventListener("click",()=>{_t&&As(_t.batch)}),e.querySelector("[data-sign-off-delivery]")?.addEventListener("submit",async l=>{if(l.preventDefault(),!t.signOffDeliveryBatch||!i.scope.canReceiveDelivery)return;const d=l.currentTarget,x=d.dataset.signOffDelivery,A=new FormData(d),he=String(A.get("signRecipient")??"").trim(),Me=String(A.get("signNote")??"").trim();if(!he){Bt="请填写接收方签收人姓名与部门后再确认签收。",V();return}if(qn.has(x))return;const nt=_t;qn.add(x);try{const xt=_t?.meta;if(!xt||xt.batchId!==x||!xt.configSignature||!_t||!en($a(),_t.batch,xt).canSignOff)throw new Error("签收证据或授权已变化，请重新核对当前基线");const Tt=await t.signOffDeliveryBatch(x,he,Me,xt.configSignature);if(Tt.id!==x||Tt.floorId!==xt.floorId||Tt.versionTag!==nt?.batch.versionTag||Tt.status!=="delivered")throw new Error("尚未收到当前批次的签收确认。");if(await ja(),Dt||_t!==nt)return;Bt="",Yt(`交付基线 ${Tt.versionTag} 已由「${he}」正式签收交付（状态：已交付）。`),await As(Tt)}catch(xt){!Dt&&_t===nt&&(Bt=ia(xt),V())}finally{qn.delete(x)}}),e.querySelector("[data-open-reject-form]")?.addEventListener("click",()=>{An=!An,Bt="",V(),An&&e.querySelector("[data-reject-reason-input]")?.focus()}),e.querySelector("[data-cancel-reject-form]")?.addEventListener("click",()=>{An=!1,lo="",Bt="",V()}),e.querySelector("[data-reject-reason-input]")?.addEventListener("input",l=>{lo=l.currentTarget.value}),e.querySelector("[data-confirm-reject-delivery]")?.addEventListener("submit",async l=>{if(l.preventDefault(),!t.rejectDeliveryBatch||!i.scope.canReceiveDelivery)return;const d=l.currentTarget,x=d.dataset.confirmRejectDelivery,A=String(new FormData(d).get("rejectReason")??"").trim();if(lo=A,!A){Bt="请填写具体退回整改原因后再确认退回。",V(),e.querySelector("[data-reject-reason-input]")?.focus();return}if(qn.has(x))return;const he=_t;qn.add(x);try{if(!_t?.meta||!en($a(),_t.batch,_t.meta).canSignOff||_t.batch.id!==x||_t.batch.status!=="frozen")throw new Error("交付批次状态已变化，请重新打开快照后再退回");if(d.inert)return;d.inert=!0;const Me=_t.batch,nt=_t.meta?.configSignature;if(!nt)throw new Error("缺少冻结版本，请刷新交付记录。");const xt=await t.rejectDeliveryBatch(x,A,nt);if(xt.id!==Me.id||xt.floorId!==Me.floorId||xt.projectId!==Me.projectId||xt.versionTag!==Me.versionTag||xt.status!=="draft")throw new Error("未收到当前批次的退回状态。");if(await ja(),Dt||_t!==he)return;vt(),Yt(`基线 ${xt.versionTag} 已退回整改（原因：${A}）。`),V()}catch(Me){!Dt&&_t===he&&(Bt=ia(Me),V())}finally{qn.delete(x)}}),e.querySelector("[data-export-snapshot]")?.addEventListener("click",()=>{_t?.meta&&wr(_t.batch,_t.meta)}),e.querySelectorAll("[data-progress-view]").forEach(l=>l.onclick=()=>{Qn=l.dataset.progressView==="history"?"history":"checks",V(),e.querySelector(`[data-progress-view="${Qn}"]`)?.focus({preventScroll:!0})}),e.querySelectorAll("[data-matrix-nav]").forEach(l=>{l.addEventListener("click",async()=>{const d=l.dataset.matrixFloor,x=l.dataset.matrixNav??"device_marking",A=l.dataset.matrixOffline==="1",he=E;vt(),f=x,d&&ya(d),Zt={nav:"acceptance",label:"配置进度",scope:he,deviceId:l.dataset.matrixDevice,floorId:d},bt=l.dataset.matrixDevice||null,Pt=!!bt,bt&&(ea="binding"),x==="project_config"&&(y=d?"floor":"overview"),x==="device_list"&&A&&(Te="offline"),await qt(),V()})});const bn=e.querySelector("[data-confirm-freeze]");bn?.querySelector("[name=freezeNote]")?.addEventListener("input",l=>{$s=l.currentTarget.value});async function Ei(l){const d=bn?.dataset.confirmFreeze;if(!bn||!d||!i.scope.canEditDeployment||!Ka(D,i.scope,d)||Ao.has(d))return;const x=ys,A=()=>!Dt&&x===ys&&un&&d===io,he=String(new FormData(bn).get("freezeNote")??"").trim();Ao.add(d),bn.querySelectorAll("[type=submit],[data-submit-stage-snapshot]").forEach(Me=>{Me.disabled=!0});try{let Me;if(l){if(!t.saveDeliveryStageSnapshot)throw new Error("阶段留档服务不可用。");Me=await t.saveDeliveryStageSnapshot(d,he||"阶段性施工留档")}else{const nt=N[d];if(!nt||!Gn($a(),d).readyForFormalFreeze)throw new Error("当前楼层的版本或验收条件已变化，请重新核对。");Me=await t.freezeDeliveryBatch(d,he||"全层自检通过，正式交付冻结",nt)}if(Dt)return;A()&&(vt(),Yt(l?`已保存阶段留档 ${Me.versionTag}（已核验 ${Me.verifiedCount}/${Me.deviceCount} 台，状态：阶段留档）。`:`已生成正式交付冻结基线 ${Me.versionTag}（核验 ${Me.verifiedCount}/${Me.deviceCount}），可在下方记录中执行「去签收」。`)),f==="acceptance"&&!un&&await ja()}catch(Me){A()&&(Bt=ia(Me))}finally{Ao.delete(d),!Dt&&(!un||io===d)&&V()}}bn?.querySelector("[data-submit-stage-snapshot]")?.addEventListener("click",()=>{Ei(!0)}),bn?.addEventListener("submit",l=>{l.preventDefault(),Ei(!1)})}return xe?await To(xe):await Wt(),document.addEventListener("keydown",Is),document.addEventListener("click",zo),mt&&(na="该楼层不存在或当前账户无法访问。请从项目配置选择可访问的楼宇。",V()),()=>{Dt=!0,ee?.(),ee=void 0,H?.(),ne+=1,Do+=1,xs+=1,document.removeEventListener("keydown",Is),document.removeEventListener("click",zo),Ct=zs(),En?.abort(),qo?.(),Po?.(),h.destroy()}}const rl="pacom.web.home.list-width",cl=400,Bn=320,Sd=12;function xd(){let e=cl;try{const a=oa.persistent.getItem(rl),o=Number(a);Number.isFinite(o)&&o>=Bn&&(e=o)}catch{}let t;return{disconnect(){t?.disconnect()},bind(a){t?.disconnect();const o=a.querySelector(".pacom-home-split"),s=o?.querySelector('[role="separator"]');if(!o||!s)return;let r,i=cl,p=e;const h=b=>{p=Math.max(Bn,Math.min(i,Math.round(b))),o.style.setProperty("--home-list-width",p+"px"),s.setAttribute("aria-valuenow",String(p)),s.setAttribute("aria-valuetext",p+" 像素")},v=()=>{const b=o.clientWidth;i=Math.max(Bn,Math.floor(Math.min(b*.7,b-Bn-Sd))),s.setAttribute("aria-valuemin",String(Bn)),s.setAttribute("aria-valuemax",String(i)),h(r?p:e)};function c(){e=p;try{oa.persistent.setItem(rl,String(e))}catch{}}v(),t=new ResizeObserver(v),t.observe(o),s.addEventListener("pointerdown",b=>{b.button!==0||!b.isPrimary||(r={id:b.pointerId,initial:p,offset:b.clientX-o.getBoundingClientRect().left-p},s.setPointerCapture(b.pointerId),s.classList.add("is-dragging"))}),s.addEventListener("pointermove",b=>{b.pointerId===r?.id&&h(b.clientX-o.getBoundingClientRect().left-r.offset)}),s.addEventListener("pointerup",b=>{b.pointerId===r?.id&&(h(b.clientX-o.getBoundingClientRect().left-r.offset),p!==r.initial&&c(),r=void 0,s.classList.remove("is-dragging"))}),s.addEventListener("lostpointercapture",()=>{r=void 0,s.classList.remove("is-dragging"),h(e)}),s.addEventListener("keydown",b=>{if(b.altKey||b.ctrlKey||b.metaKey)return;const S=b.shiftKey?32:16,g={ArrowLeft:p-S,ArrowRight:p+S,Home:Bn,End:i};if(!Object.hasOwn(g,b.key))return;b.preventDefault();const k=p;h(g[b.key]),p!==k&&c()})}}}function kd(e){const t=e.match(/\b((?:FCU|VAV|AHU|PAU|GW|AP|SW|DM)-\d+)\b/i);if(t?.[1])return t[1].toUpperCase();const a=e.replace(/^[A-Z]?\d+F\s*|[A-Z]?RF\s*|[A-Z]?B\d+\s*/i,"").trim()||e.trim();return a.length>8?`${a.slice(0,7)}…`:a}function ns(e,t){const a=e.telemetry[t];return!a||a.stale||e.connectivity!=="online"||a.value===null||typeof a.value=="number"&&!Number.isFinite(a.value)?null:a.value}function Sa(e,t){if(t==="device.restore_auto")return e.category==="lighting"||e.category==="hvac";const[a,o]=t.split(".");return e.category===a&&!!(o&&e.telemetry[o]?.writable)}function dl(e){const t=kd(e.name);if(e.connectivity==="offline")return`${t} 离线`;const a=e.category==="lighting"?"dimming":e.category==="hvac"?"setpoint":"temp",o=ns(e,a);return o!==null?`${t} ${o}${e.telemetry[a]?.unit??(a==="dimming"?"%":"°C")}`:t}const pl={gateway:"网关",lighting:"照明",hvac:"暖通空调",sensor:"环境传感",meter:"计量表"},Id={queued:{text:"已排队",badge:"pacom-badge--neutral"},dispatched:{text:"已下发网关",badge:"pacom-badge--accent"},verified_success:{text:"回读已确认",badge:"pacom-badge--online"},timeout:{text:"回读超时",badge:"pacom-badge--critical"},rejected:{text:"设备拒绝",badge:"pacom-badge--warning"},failed:{text:"执行失败",badge:"pacom-badge--critical"}},jd=Ae("chevron-down",12);function Ce(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function ul(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面"))return 999;const a=t.match(/(-?\d+)/);if(!a)return 0;const o=Number(a[1]);return t.startsWith("B")?-Math.abs(o):o}async function Ed(e,t,a){const o=Na(await t.getSpatialTree(),a.scope),s=a.scope.canControlDevices,r=a.scope.canManageAlarms,i=a.scope.allowedZoneIds?.length?a.scope.allowedZoneIds:null,p=Z=>a.scope.allowedFloorIds.includes(Z),h=o.floors.filter(Z=>p(Z.id)),v=i||o.projects.length<=1&&o.buildings.length<=1&&h.length<=1?"floors-only":o.projects.length>1?"multi-project":o.buildings.length>1?"single-project-multi-building":"single-building",c=v!=="floors-only",b=v==="floors-only"&&h.length<=1;let S=on(),g="devices";const k=xd(),I=Xn();let f=!1,u="",y="all",E="all";const B=new URLSearchParams(window.location.hash.split("?")[1]??""),Y=h.find(Z=>Z.id===B.get("floor")),X=o.buildings.find(Z=>Z.id===(Y?.buildingId??B.get("building"))),ae=o.projects.find(Z=>Z.id===B.get("project"));ae&&(S={level:"project",projectId:ae.id}),X&&(S={level:"building",projectId:X.projectId,buildingId:X.id}),Y&&X&&(S={level:"floor",projectId:X.projectId,buildingId:X.id,floorId:Y.id});const ee=B.get("device"),H=B.get("zone");let oe=ee,ue=!!ee,Ie,fe=ee||Y&&!H?"canvas":"list",xe="control",Pe="",G=!1,de="today",D="devices";const C=t.mode==="demo",z=new Set,P=new Set;let W=[],ve=[],qe=[],ot=[],te=null,ce=null,et=null,Fe=null,K=[],F=0,ge="",We=!1,le="",je="",$e=!1,Ge=0;const Ve=new Map,Be=new Map;let ze=[],N=[];function U(Z){const se=_(Z,W,ze,N);ve=se.alarms,qe=se.orders}const T={devices:new Set,alarms:new Set,orders:new Set};function we(Z,se){const ie=T[Z].size;if(!ie)return String(se);const re=De(S).length;return ie>=re?"暂无数据":`${se}（已读 ${re-ie}/${re} 层）`}function _(Z,se,ie,re){return ti(Z,a.scope,se,ie,re)}let ne=1,He=0,it=0,Xe=!1,ht=null,$=!1;function L(Z,se){const ie=ga(Z);return ie.status==="forbidden"?`当前账号无权查看${se}（403）`:`${se}加载失败：${ie.detail}`}function O(Z,se){if(se<=1)return{left:50,top:48};if(se===2)return Z===0?{left:56,top:44}:{left:34,top:60};const ie=Math.min(3,Math.ceil(Math.sqrt(se))),re=Math.ceil(se/ie),m=Z%ie,w=Math.floor(Z/ie),M=ie===1?50:20+60/(ie-1)*m,J=re===1?48:24+52/(re-1)*w;return{left:Math.round(M),top:Math.round(J)}}function R(){return o.zones.filter(Z=>!(S.level==="floor"&&Z.floorId!==S.floorId||i&&!i.includes(Z.id)))}function pe(Z){return[...o.floors.filter(ie=>ie.buildingId!==Z?!1:v==="floors-only"?a.scope.allowedFloorIds.includes(ie.id):!0)].sort((ie,re)=>ul(re.name)-ul(ie.name))}function Se(Z){const se=pe(Z),ie=se.filter(w=>w.kind==="above").sort((w,M)=>w.level-M.level),re=ie.find(w=>!!w.plan),m=ie.find(w=>w.level===1)??ie[0];return re??m??se.find(w=>!!w.plan)??se[0]??null}function De(Z){if(Z.level==="floor")return h.filter(se=>se.id===Z.floorId);if(Z.level==="building")return pe(Z.buildingId).filter(se=>p(se.id));if(Z.level==="project"){const se=new Set(o.buildings.filter(ie=>ie.projectId===Z.projectId).map(ie=>ie.id));return h.filter(ie=>se.has(ie.buildingId))}return h}function Oe(Z){if(Z.level==="all-projects")return"全部项目";const se=o.projects.find(m=>m.id===Z.projectId);if(Z.level==="project")return se?.name??"当前项目";const ie=o.buildings.find(m=>m.id===Z.buildingId);if(Z.level==="building")return[se?.name,ie?.name].filter(Boolean).join(" ")||"当前楼宇";const re=o.floors.find(m=>m.id===Z.floorId);return[se?.name,ie?.name,re?.name].filter(Boolean).join(" ")||"当前楼层"}function ct(Z){const se=new Set(pe(Z).map(ie=>ie.id));return ve.some(ie=>se.has(ie.floorId)&&ie.status==="active")}function mt(Z){return ve.some(se=>se.floorId===Z&&se.status==="active")}function ke(Z){const se=o.projects[0];if(!se)return{level:"all-projects"};let ie=Z;if(ie.level==="floor"){const re=ie.floorId,m=o.floors.find(M=>M.id===re&&p(M.id)),w=m?o.buildings.find(M=>M.id===m.buildingId):null;m&&w?ie={level:"floor",projectId:w.projectId,buildingId:w.id,floorId:m.id}:ie={level:"all-projects"}}else if(ie.level==="building"){const re=ie.buildingId,m=o.buildings.find(w=>w.id===re);m?ie={level:"building",projectId:m.projectId,buildingId:m.id}:ie={level:"all-projects"}}else if(ie.level==="project"){const re=ie.projectId;o.projects.find(w=>w.id===re)||(ie={level:"all-projects"})}if(Z.level!=="all-projects"&&ie.level==="all-projects"&&o.projects.length===1){const re=v==="floors-only"?h[0]:void 0;return re?{level:"floor",projectId:se.id,buildingId:re.buildingId,floorId:re.id}:{level:"project",projectId:se.id}}return ie}async function me(Z,se=!1){const ie=++F;if(o.projects.length===0){S={level:"all-projects"},an(S),W=[],ve=[],qe=[],ot=[],ce=null,et=null,Fe=null,K=[],It();return}const re=ke(Z);if(u="",y="all",Ie=void 0,ge="",$e=!1,Xe=!1,te=null,Ve.clear(),ze=[],N=[],le="",je="",Object.values(T).forEach(m=>m.clear()),W=[],ve=[],qe=[],oe=se?ee:null,ue=!1,We=!0,S=re,an(re),ce=null,et=null,Fe=null,K=[],ot=[],Pe="",E=se&&H?H:"all",G=!1,f=!1,P.clear(),ne=1,He=0,it=0,ht&&(ht(),ht=null),It(),S.level==="floor"){const m=S.floorId,[w,M,J,be]=await Promise.allSettled([t.getFloorDevices(m),t.listAlarms(m),t.listWorkOrders(m),t.listFloorDocs?t.listFloorDocs(m):Promise.resolve([])]);if($||ie!==F||S.level!=="floor"||S.floorId!==m)return;w.status==="fulfilled"?(W=ka(w.value,m,a.scope),ge=m):(W=[],oe=null,ue=!1,T.devices.add(m),ce=L(w.reason,"该楼层设备")),M.status==="fulfilled"?ze=M.value:(ve=[],T.alarms.add(m),et=L(M.reason,"该楼层告警")),J.status==="fulfilled"?N=J.value:(qe=[],T.orders.add(m),Fe=L(J.reason,"该楼层工单")),U(m),i&&w.status==="rejected"&&(T.alarms.add(m),T.orders.add(m)),ot=be.status==="fulfilled"?be.value:[],je=be.status==="rejected"?L(be.reason,"楼层文档"):"",ce||(W.some(Je=>Je.id===oe)?se&&ee&&(ue=!0,fe="canvas"):(oe=W[1]?.id??W[0]?.id??null,ue=!1));const Ee=()=>!$&&ie===F,Te={device:0,alarm:0,receipt:0,order:0},Ke=async Je=>{if(!Ee())return;const st=Je.type==="control.receipt.updated"?"receipt":Je.type==="alarm.changed"?"alarm":Je.type==="telemetry.updated"||Je.type==="device.connectivity"?"device":null;if(!st)return;const Ye=Je.type==="control.receipt.updated"?Ve.get(Je.batchId):void 0;if(st==="receipt"&&(!Ye||Ye.complete))return;const Le=Ye?++Ye.revision:++Te[st],tt=()=>Ee()&&(Ye?Ye.revision:Te[st])===Le;try{if(Je.type==="control.receipt.updated"){const at=await t.getControlBatch(Je.batchId);tt()&&Ye&&at.batchId===Je.batchId&&Jt(at,Ye)}else if(st==="device"){const at=await t.getFloorDevices(m);if(!tt())return;W=ka(at,m,a.scope),ge=m,T.devices.delete(m),ce=null,i&&(et||T.alarms.delete(m),Fe||T.orders.delete(m)),U(m)}else{const at=await t.listAlarms(m);if(!tt())return;ze=at,U(m),et=null,(!i||!ce)&&T.alarms.delete(m)}}catch(at){if(!tt())return;st==="device"?(W=[],ge="",ue=!1,i&&(ve=[],qe=[],T.alarms.add(m),T.orders.add(m)),T.devices.add(m),ce=L(at,"该楼层设备")):st==="alarm"?(ze=[],U(m),T.alarms.add(m),et=L(at,"该楼层告警")):le=L(at,"控制回执")}tt()&&Kt()};ht=t.subscribeFloorEvents(m,Ke,async()=>{if(!Ee())return;Xe=!1;const[Je,st,Ye]=[++Te.device,++Te.alarm,++Te.order],Le=[...Ve.keys()].map(rn=>yt(rn,ie)),[tt,at,wt]=await Promise.allSettled([t.getFloorDevices(m),t.listAlarms(m),t.listWorkOrders(m)]);Ee()&&(Je===Te.device&&(W=tt.status==="fulfilled"?ka(tt.value,m,a.scope):[],ge=tt.status==="fulfilled"?m:"",ce=tt.status==="rejected"?L(tt.reason,"该楼层设备"):null,ce?T.devices.add(m):T.devices.delete(m)),st===Te.alarm&&(ze=at.status==="fulfilled"?at.value:[],et=at.status==="rejected"?L(at.reason,"该楼层告警"):null),Ye===Te.order&&(N=wt.status==="fulfilled"?wt.value:[],Fe=wt.status==="rejected"?L(wt.reason,"该楼层工单"):null),et||i&&ce?T.alarms.add(m):T.alarms.delete(m),Fe||i&&ce?T.orders.add(m):T.orders.delete(m),U(m),Kt(),await Promise.all(Le))},()=>{Ee()&&(Xe=!0,Kt())})}else{ue=!1;const m=De(S);if(m.length===0)W=[],ve=[],qe=[];else{const w=[],M=[],J=[],be=[];for(let Ee=0;Ee<m.length;Ee+=4){const Te=await Promise.all(m.slice(Ee,Ee+4).map(async Ke=>{const[Je,st,Ye]=await Promise.allSettled([t.getFloorDevices(Ke.id),t.listAlarms(Ke.id),t.listWorkOrders(Ke.id)]);return{fl:Ke,dRes:Je,aRes:st,wRes:Ye}}));if(ie!==F)return;for(const{fl:Ke,dRes:Je,aRes:st,wRes:Ye}of Te){const tt=[o.buildings.find(wt=>wt.id===Ke.buildingId)?.name??"",Ke.name].filter(Boolean).join(" ")||Ke.id,at=_(Ke.id,Je.status==="fulfilled"?Je.value:[],st.status==="fulfilled"?st.value:[],Ye.status==="fulfilled"?Ye.value:[]);i&&Je.status==="rejected"&&(T.alarms.add(Ke.id),T.orders.add(Ke.id)),Je.status==="fulfilled"?w.push(...ka(Je.value,Ke.id,a.scope)):(T.devices.add(Ke.id),be.push(`${tt} 设备：${L(Je.reason,"设备")}`)),st.status==="fulfilled"?M.push(...at.alarms):(T.alarms.add(Ke.id),be.push(`${tt} 告警：${L(st.reason,"告警")}`)),Ye.status==="fulfilled"?J.push(...at.orders):(T.orders.add(Ke.id),be.push(`${tt} 工单：${L(Ye.reason,"工单")}`))}}if(ie!==F)return;W=w,ve=M,qe=J,K=be}}We=!1,It()}function Re(Z){return Z?o.zones.find(se=>se.id===Z)?.name??Z:"未分配逻辑区"}function ft(){const Z=u.trim().toLowerCase();return W.filter(se=>E!=="all"&&se.logicalZoneId!==E||y!=="all"&&se.category!==y?!1:Z?se.name.toLowerCase().includes(Z)||se.id.toLowerCase().includes(Z)||Re(se.logicalZoneId).toLowerCase().includes(Z):!0)}async function yt(Z,se){const ie=Ve.get(Z);if(!ie||ie.complete)return;const re=++ie.revision,m=()=>!$&&se===F&&ie.revision===re;try{const w=await t.getControlBatch(Z);if(!m())return;if(w.batchId!==Z)throw new Error("回执批次不匹配。");Jt(w,ie)}catch(w){m()&&(le=L(w,"控制回执"))}m()&&Kt()}function Jt(Z,se){if(S.level!=="floor"||Z.floorId!==S.floorId)throw new Error("回执范围不一致，请重新核对。");const ie=new Set(Z.receipts.map(re=>re.deviceId));if(ie.size!==Z.receipts.length||Z.receipts.some(re=>!se.ids.has(re.deviceId)||re.command!==se.command||re.targetValue!==se.value))throw new Error("控制回执与下发对象不一致。");se.complete=ie.size===se.ids.size&&Z.receipts.every(re=>["verified_success","rejected","timeout","failed"].includes(re.status)),(!te||(Ve.get(te.batchId)?.sequence??0)<=se.sequence)&&(te=Z,se.sequence===Ge&&(le=se.complete?"":"已提交，等待逐设备回执。"));for(const re of Z.receipts)re.status!=="verified_success"||!W.some(m=>m.id===re.deviceId)||(Be.get(re.deviceId)??0)>se.sequence||(Be.set(re.deviceId,se.sequence),re.command==="device.restore_auto"?z.delete(re.deviceId):z.add(re.deviceId))}async function Ot(Z,se,ie){if($||$e||S.level!=="floor"||ge!==S.floorId||!s||!Z.length)return;const re=[...new Set(Z)];if(re.map(J=>W.find(be=>be.floorId===ge&&be.id===J)).some(J=>!J||!Sa(J,se))){le="所选设备未全部开放此控制项。",Kt();return}const w=F,M={sequence:++Ge,ids:new Set(re),command:se,value:ie,revision:0,complete:!1};$e=!0,le="正在提交设备控制…",Kt();try{const J=await t.dispatchControlBatch({floorId:ge,idempotencyKey:crypto.randomUUID(),targets:re.map(be=>({deviceId:be,command:se,targetValue:ie}))});if($||w!==F)return;if(!J.batchId)throw new Error("缺少控制批次号。");Jt(J,M),Ve.set(J.batchId,M),M.complete||yt(J.batchId,w)}catch(J){if($||w!==F)return;le=J instanceof Error?`控制未确认：${J.message}`:"控制未确认，请核对设备状态。"}finally{!$&&w===F&&($e=!1,Kt())}}function Kt(){if(is(e,Kt))return;const Z=document.activeElement,se=Z?.dataset?.role,ie=Z&&"selectionStart"in Z?Z.selectionStart:null,re=Z&&"selectionEnd"in Z?Z.selectionEnd:null,m=e.querySelector(".pacom-list")?.scrollTop??0;It();const w=e.querySelector(".pacom-list");if(w&&(w.scrollTop=m),se==="search"||se==="space-search"){const M=e.querySelector(`[data-role="${se}"]`);M&&(M.focus(),ie!==null&&re!==null&&M.setSelectionRange(ie,re))}}function Ft(){const Z=e.querySelector('[data-role="canvas-viewport"]');Z&&(Z.style.transform=`translate(${He}px, ${it}px) scale(${ne})`);const se=e.querySelector('[data-role="zoom-label"]');se&&(se.textContent=`${Math.round(ne*100)}%`)}function Ut(Z){if(Z==="all")return{level:"all-projects"};const se=Z.split(":");return se[0]==="project"&&se[1]?{level:"project",projectId:se[1]}:se[0]==="building"&&se[1]&&se[2]?{level:"building",projectId:se[1],buildingId:se[2]}:se[0]==="floor"&&se[1]&&se[2]&&se[3]?{level:"floor",projectId:se[1],buildingId:se[2],floorId:se[3]}:{level:"all-projects"}}function Qt(Z,se){return`<div class="pacom-directory-empty"><span>${se?"没有匹配的":"暂无"}${Z}</span>${se?'<button type="button" class="pacom-btn" data-clear-directory>清除搜索</button>':""}</div>`}function Ia(){const Z=S;if(Z.level==="all-projects"){const re=u.trim().toLowerCase(),m=o.projects.filter(w=>!re||w.name.toLowerCase().includes(re));return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">项目<span class="pacom-heading-count">（${m.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:6px; padding:8px;">
          ${m.map(w=>{const M=o.buildings.filter(J=>J.projectId===w.id).length;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left;" data-nav-scope="project:${Ce(w.id)}">
                  <div>
                    <div class="pacom-row-title">${Ce(w.name)}</div>
                    <div class="pacom-row-sub">${Ce(w.city??"")} ｜ ${M} 栋楼宇</div>
                  </div>
                  <span class="pacom-badge pacom-badge--accent">进入 →</span>
                </button>`}).join("")}
          ${m.length?"":Qt("项目",!!re)}
        </div>
      `}if(Z.level==="project"){const re=u.trim().toLowerCase(),m=o.buildings.filter(w=>w.projectId===Z.projectId&&(!re||w.name.toLowerCase().includes(re)));return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">楼宇<span class="pacom-heading-count">（${m.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:4px; padding:8px;">
          ${m.map(w=>{const M=new Set(pe(w.id).map(Ke=>Ke.id)),J=W.filter(Ke=>M.has(Ke.floorId)),be=J.filter(Ke=>Ke.connectivity==="online").length,Ee=ct(w.id),Te=J.length?Math.round(be/J.length*100):null;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left;" data-nav-scope="building:${Ce(w.projectId)}:${Ce(w.id)}">
                  <div style="display:flex; align-items:center; gap:8px; min-width:0;">
                    <span class="pacom-dot ${Ee?"pacom-dot--warning":be>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <div>
                      <div class="pacom-row-title">${Ce(w.name)}</div>
                      <div class="pacom-row-sub">地上 ${w.aboveFloors} 层 ｜ ${w.areaSqm??"-"} m²</div>
                    </div>
                  </div>
                  <span class="pacom-badge ${Te!==null?"pacom-badge--accent":"pacom-badge--neutral"}">${Te!==null?`在线 ${Te}%`:"暂无设备"}</span>
                </button>`}).join("")}
          ${m.length?"":Qt("楼宇",!!re)}
        </div>
      `}if(Z.level==="building"){const re=u.trim().toLowerCase(),m=pe(Z.buildingId).filter(M=>!re||M.name.toLowerCase().includes(re)),w=o.buildings.find(M=>M.id===Z.buildingId);return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">${Ce(w?.name??"楼宇")} 楼层导览<span class="pacom-heading-count">（${m.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:4px; padding:8px;">
          ${m.map(M=>{const J=p(M.id),be=ve.filter(Ee=>Ee.floorId===M.id&&Ee.status==="active").length;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left; ${J?"":"opacity:0.6;"}" data-nav-scope="floor:${Ce(Z.projectId)}:${Ce(Z.buildingId)}:${Ce(M.id)}">
                  <div style="display:flex; align-items:center; gap:8px;">
                    <span class="pacom-dot ${be>0?"pacom-dot--warning":M.plan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <div>
                      <div class="pacom-row-title">${Ce(w?.name??"")} ${Ce(M.name)}</div>
                      <div class="pacom-row-sub">${M.plan?"2D 平面控图就绪":"暂未上传平面图"}${be>0?` ｜ ${be} 告警`:""}</div>
                    </div>
                  </div>
                  <span class="pacom-badge ${J&&M.plan?"pacom-badge--online":"pacom-badge--neutral"}">${J?M.plan?"进入 →":"待部署":"未授权"}</span>
                </button>`}).join("")}
          ${m.length?"":Qt("楼层",!!re)}
        </div>
      `}if(g==="devices"){const re=ft(),m=R(),w=W.filter(M=>P.has(M.id)&&Sa(M,"lighting.power")).map(M=>M.id);return`
        <div class="pacom-pane-toolbar" style="padding:10px 12px; gap:8px;">
          ${i?`<div class="pacom-info-banner">我的区域视图：仅显示获授权的 ${i.length} 个功能区及设备。</div>`:""}
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
            <select class="pacom-select" style="height:28px; font-size:12px;" name="deviceCategory" data-role="category" aria-label="按设备类型筛选">
              <option value="all" ${y==="all"?"selected":""}>全部类型</option>
              <option value="lighting" ${y==="lighting"?"selected":""}>照明</option>
              <option value="hvac" ${y==="hvac"?"selected":""}>暖通空调</option>
              <option value="sensor" ${y==="sensor"?"selected":""}>环境传感</option>
              <option value="gateway" ${y==="gateway"?"selected":""}>网关</option>
            </select>
            <span style="font-size:12px; color:var(--pacom-text-secondary);">可见 ${re.length} 台${s&&w.length?` ｜ 已选 ${w.length}`:""}</span>
          </div>
          ${m.length>0&&!ce?`<div class="pacom-zone-pills" role="group" aria-label="按功能区筛选">
                  <button type="button" class="pacom-zone-pill ${E==="all"?"is-active":""}" data-filter-zone="all">全部区域</button>
                  ${m.map(M=>`<button type="button" class="pacom-zone-pill ${E===M.id?"is-active":""}" data-filter-zone="${Ce(M.id)}">${Ce(M.name.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</button>`).join("")}
                </div>`:""}
        </div>
        <div class="pacom-list" style="padding:6px;">
          ${ce?`<div class="pacom-alert-banner">${Ce(ce)}</div>`:re.length===0?Qt("设备",!!u.trim()):re.map(M=>{const J=M.id===oe&&ue,be=P.has(M.id),Ee=ba(M.connectivity,!!M.hardwareBinding),Te=M.connectivity!=="online"?Ee.label:M.category==="lighting"?`${M.telemetry.dimming?.value??"--"}%`:M.category==="hvac"?`${M.telemetry.setpoint?.value??"--"}°C`:M.category==="sensor"?`${M.telemetry.temp?.value??"--"}°C`:"在线";return`
                        <div class="pacom-row pacom-device-row ${J?"is-selected":""}">
                          ${s&&Sa(M,"lighting.power")?`<input type="checkbox" name="devCheck-${Ce(M.id)}" data-check-device="${Ce(M.id)}" ${be?"checked":""} aria-label="勾选 ${Ce(M.name)}" />`:""}
                          <button type="button" class="pacom-device-open" data-select-device="${Ce(M.id)}">
                            <span class="pacom-device-copy">
                              <span class="pacom-row-title">${Ce(M.name)}</span>
                              <span class="pacom-row-sub">${Ce(Re(M.logicalZoneId).replace(/^(?:\d+F|B\d+|RF)\s*/i,""))} ｜ ${Ce(pl[M.category])}</span>
                            </span>
                            <span class="pacom-badge ${Ee.cls}">
                              <span class="pacom-dot ${Ee.dot}"></span>${Ce(Te)}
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
      `}const se=u.trim().toLowerCase();if(g==="zones"){const re=R().filter(w=>w.name.toLowerCase().includes(se)),m={"zone-e7f-lab-east":{temp:"23.2°C",occ:"有人 74%"},"zone-e7f-office-west":{temp:"24.1°C",occ:"有人 52%"},"zone-e7f-meeting-702":{temp:"22.8°C",occ:"会议中"},"zone-e7f-corridor":{temp:"23.9°C",occ:"通行区"}};return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">功能区快控<span class="pacom-heading-count">（${re.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:8px; padding:10px;">
          ${re.map(w=>{const M=W.filter(Ke=>Ke.logicalZoneId===w.id),J=M.filter(Ke=>Ke.connectivity==="online").length,be=M.filter(Ke=>Ke.category==="lighting"||Ke.category==="hvac").length,Ee=E===w.id,Te=m[w.id]??{temp:"23.4°C",occ:"正常"};return`
                <div class="pacom-control-box" style="background:var(--pacom-surface-card); cursor:pointer; ${Ee?"box-shadow:0 0 0 1.5px var(--pacom-accent-solid);":""}" data-filter-zone="${Ce(Ee?"all":w.id)}">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                    <strong role="heading" aria-level="3" style="font-size:13px;">${Ce(w.name.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</strong>
                    <span class="pacom-badge pacom-badge--online">在线 ${J}/${M.length}</span>
                  </div>
                  <div class="pacom-row-sub">实时 ${Te.temp} ｜ ${Te.occ}</div>
                  ${be>0?`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-zone-power="${Ce(w.id)}" data-zone-val="true" ${s?"":"disabled"}>区域全开</button>
                        <button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-zone-power="${Ce(w.id)}" data-zone-val="false" ${s?"":"disabled"}>区域全关</button>
                      </div>`:'<div class="pacom-row-sub">弱电 / 网关基础区</div>'}
                </div>`}).join("")}
          ${re.length?"":Qt("功能区",!!se)}
        </div>
      `}const ie=ve.filter(re=>(re.title+" "+re.message).toLowerCase().includes(se));return`
      <div class="pacom-hud-sheet-head">
        <strong role="heading" aria-level="2" style="font-size:13px;">本层告警<span class="pacom-heading-count">（${ie.length}）</span></strong>
        <div style="display:flex; align-items:center; gap:4px;">
          <button type="button" class="pacom-btn pacom-btn--ghost" style="height:24px; padding:0 8px; font-size:12px;" data-go-alarms="1">告警工单 →</button>
        </div>
      </div>
      <div class="pacom-list" style="gap:8px; padding:10px;">
        ${et?`<div class="pacom-alert-banner">${Ce(et)}</div>`:ie.length===0?Qt("告警",!!se):ie.map(re=>`
                  <div class="pacom-control-box" style="background:var(--pacom-surface-card);">
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
                      <strong role="heading" aria-level="3" style="font-size:13px;">${Ce(re.title)}</strong>
                      <span class="pacom-badge ${re.status==="active"?"pacom-badge--warning":"pacom-badge--online"}">${re.status==="active"?"待处理":"已确认"}</span>
                    </div>
                    <div class="pacom-row-sub">${Ce(re.message)}</div>
                    <div style="display:flex; gap:6px; flex-wrap:wrap;">
                      <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-locate-device="${Ce(re.deviceId)}">定位设备</button>
                      ${re.status==="active"?`<button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-ack-alarm="${Ce(re.id)}" ${r?"":'disabled title="当前角色无告警处理权限"'}>快速确认</button>`:""}
                    </div>
                  </div>`).join("")}
      </div>
    `}function qa(Z){const se=S,ie=R().length,re=se.level==="floor"?{devices:"搜索设备或区域…",zones:"搜索功能区…",alarms:"搜索告警…"}[g]:se.level==="building"?"搜索楼层…":se.level==="project"?"搜索楼宇…":"搜索项目…",m=se.level==="floor"?`<div class="pacom-home-list-tabs pacom-tabs" role="group" aria-label="楼层列表内容">
          ${[["devices","设备",we("devices",W.length)],["zones","区域",ie],["alarms","告警",we("alarms",Z)]].map(([w,M,J])=>`<button type="button" class="pacom-tab" aria-pressed="${g===w}" data-hud-tab="${w}">${M} ${J}</button>`).join("")}
        </div>`:(se.level==="project"||se.level==="building")&&Z>0?`<button type="button" class="pacom-hud-pill pacom-hud-pill--alert" data-go-alarms>告警 ${we("alarms",Z)}</button>`:"";return`
      <aside class="pacom-home-directory" id="home-directory" aria-label="空间列表">
        <div class="pacom-home-search">
          <label class="pacom-home-search-field">
            ${Ae("search",16)}
            <input class="pacom-input" name="spatialSearch" data-role="search" placeholder="${re}" value="${Ce(u)}" aria-label="${re}" />
          </label>
          ${m}
        </div>
        <div class="pacom-home-directory-body" data-role="hud-sheet">${Ia()}</div>
      </aside>
    `}function Rt(Z){if(b||S.level!=="building"&&S.level!=="floor")return"";const se=S.buildingId,ie=S.projectId,re=pe(se);return!c&&re.length<=1?"":`
      <nav class="pacom-elevation-scrubber" aria-label="建筑标高楼层切换" data-role="elevation-scrubber">
        ${c?`<button type="button" class="pacom-elev-item ${S.level==="building"?"is-active":""}" data-nav-scope="building:${Ce(ie)}:${Ce(se)}" title="查看整栋视图">
                <span>栋</span>
                <span class="pacom-elev-tick"></span>
              </button>`:""}
        ${re.map(m=>{const w=p(m.id),M=S.level==="floor"&&S.floorId===m.id,J=ve.filter(Ee=>Ee.floorId===m.id&&Ee.status==="active").length,be=J>0;return`
              <button type="button" class="pacom-elev-item ${M?"is-active":""} ${w?"":"is-locked"}"
                data-nav-scope="floor:${Ce(ie)}:${Ce(se)}:${Ce(m.id)}"
                title="${Ce(m.name)}${w?be?` ｜ ${J} 条告警`:"":"（无权限）"}">
                ${be?'<span class="pacom-elev-dot" aria-hidden="true"></span>':""}
                <span>${Ce(m.name)}</span>
                <span class="pacom-elev-tick"></span>
              </button>`}).join("")}
      </nav>
    `}function Vt(Z,se){const ie=S;if(ie.level==="floor")return ce?"":`
        <div class="pacom-canvas-dock" role="toolbar" aria-label="平面图图层与缩放控制">
          <div class="pacom-dock-modes" role="group" aria-label="楼层图层">
            <button type="button" class="pacom-dock-btn" aria-pressed="${D==="devices"}" data-canvas-layer="devices">设备点位</button>
            <button type="button" class="pacom-dock-btn" aria-pressed="${D==="temp"}" data-canvas-layer="temp">温度热力</button>
            <button type="button" class="pacom-dock-btn" aria-pressed="${D==="occupancy"}" data-canvas-layer="occupancy">占用状态</button>
          </div>
          <span class="pacom-dock-sep" aria-hidden="true"></span>
          <button type="button" class="pacom-dock-icon" data-zoom="out" title="缩小" aria-label="缩小">${Ae("minus",14)}</button>
          <button type="button" class="pacom-dock-btn" style="padding:0 8px; font-variant-numeric:tabular-nums;" data-zoom="reset" data-role="zoom-label" title="点击复位 100%">${Math.round(ne*100)}%</button>
          <button type="button" class="pacom-dock-icon" data-zoom="in" title="放大" aria-label="放大">${Ae("plus",14)}</button>
        </div>
      `;const re=W.length>0?Math.round(Z/W.length*100):null,m=C?ie.level==="building"?"418 kWh":"1,248 kWh":"暂无数据",w=C?"96.2%":"暂无数据",M=C?String(Math.round(96.2*.45+93.6*.35+(re??100)*.2)):re!==null?`${re}%`:"暂无数据",J=C?"健康":"在线率",be=ie.level==="building"?Se(ie.buildingId):null;return`
      <div class="pacom-canvas-dock" role="region" aria-label="空间运行态势">
        <button type="button" class="pacom-dock-metric" data-go-analysis="health">
          <span class="pacom-dot ${re!==null&&re>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
          <span>${J} <strong>${M}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-analysis="environment">
          <span>舒适度 <strong>${w}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-analysis="energy">
          <span>今日能耗 <strong>${m}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-alarms="1">
          <span class="pacom-dot ${se>0||T.alarms.size?"pacom-dot--warning":"pacom-dot--online"}"></span>
          <span>告警 <strong>${we("alarms",se)}</strong></span>
        </button>
        ${ie.level==="building"&&be?`<span class="pacom-dock-sep" aria-hidden="true"></span>
               <button type="button" class="pacom-dock-btn" aria-pressed="true" data-nav-scope="floor:${Ce(ie.projectId)}:${Ce(ie.buildingId)}:${Ce(be.id)}">进入 ${Ce(be.name)} 平面图 →</button>`:""}
      </div>
    `}function Aa(Z,se){const ie=S;if(ie.level==="all-projects")return`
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
            ${o.projects.map((M,J)=>{const be=new Set(o.buildings.filter(Le=>Le.projectId===M.id).map(Le=>Le.id)),Ee=new Set(o.floors.filter(Le=>be.has(Le.buildingId)).map(Le=>Le.id)),Te=W.filter(Le=>Ee.has(Le.floorId)),Ke=Te.filter(Le=>Le.connectivity==="online").length,Je=ve.filter(Le=>Ee.has(Le.floorId)&&Le.status==="active").length,st=[...Ee].some(Le=>T.devices.has(Le))?"设备数据不完整":Te.length>0?`在线 ${Math.round(Ke/Te.length*100)}%${Je>0?` ｜ 告警 ${Je}`:""}`:"暂无设备",Ye=O(J,o.projects.length);return`
                <button type="button" class="pacom-pin ${J===0?"is-selected":""}" style="left:${Ye.left}%; top:${Ye.top}%; padding:0 12px; height:32px; font-size:12px;" data-nav-scope="project:${Ce(M.id)}">
                  <span class="pacom-dot ${Je>0||[...Ee].some(Le=>T.alarms.has(Le)||T.devices.has(Le))?"pacom-dot--warning":Ke>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                  <span>${Ce(M.name)} ｜ ${st}</span>
                </button>`}).join("")}
          </div>
        </div>
      `;if(ie.level==="project"){const M=o.projects.find(Ee=>Ee.id===ie.projectId)??o.projects[0],J=o.buildings.filter(Ee=>!M||Ee.projectId===M.id),be=J.map((Ee,Te)=>{const Ke=new Set(pe(Ee.id).map(at=>at.id)),Je=W.filter(at=>Ke.has(at.floorId)),st=Je.filter(at=>at.connectivity==="online").length,Ye=ve.filter(at=>Ke.has(at.floorId)&&at.status==="active").length,Le=[...Ke].some(at=>T.devices.has(at))?"设备数据不完整":Je.length>0?`在线 ${Math.round(st/Je.length*100)}%${Ye>0?` ｜ 告警 ${Ye}`:""}`:"暂无设备",tt=O(Te,J.length);return`
            <button type="button" class="pacom-pin ${Te===0?"is-selected":""}" style="left:${tt.left}%; top:${tt.top}%; height:30px; padding:0 11px;" data-nav-scope="building:${Ce(Ee.projectId)}:${Ce(Ee.id)}">
              <span class="pacom-dot ${Ye>0||[...Ke].some(at=>T.alarms.has(at)||T.devices.has(at))?"pacom-dot--warning":st>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
              <span>${Ce(Ee.name)} ｜ ${Le}</span>
            </button>`}).join("");return M?.imageUrl?`
        <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 24px 72px; cursor:default;">
          <div style="position:relative; width:min(940px, 92%); border-radius:16px; overflow:hidden; box-shadow:0 14px 36px color-mix(in oklch, var(--pacom-brand) 12%, transparent); background:var(--pacom-surface-card);">
            <img src="${Ce(M.imageUrl)}" alt="${Ce(M.name)}俯瞰" style="width:100%; max-height:72vh; object-fit:cover; display:block;" />
            ${be}
          </div>
        </div>
      `:`
          <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 24px 72px; cursor:default;">
            <div class="dep-empty-card" style="max-width:560px; width:100%; background:var(--pacom-surface-card);">
              <div class="dep-empty-icon">${Ae("building-2",20)}</div>
              <strong role="heading" aria-level="2" style="font-size:16px; color:var(--pacom-text-primary);">${Ce(M?.name??"当前项目")}</strong>
              <span class="pacom-row-sub">暂未上传园区俯瞰图，可直接选择下方楼宇进入实时空间视图。</span>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:6px;">
                ${J.map(Ee=>`<button type="button" class="pacom-btn" data-nav-scope="building:${Ce(Ee.projectId)}:${Ce(Ee.id)}">${Ce(Ee.name)} →</button>`).join("")}
              </div>
            </div>
          </div>
        `}if(ie.level==="building"){const M=o.buildings.find(Je=>Je.id===ie.buildingId),J=Se(ie.buildingId),be=pe(ie.buildingId);if(!M?.imageUrl)return`
          <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 68px 72px 24px; cursor:default;">
            <div class="dep-empty-card" style="max-width:520px; width:100%; background:var(--pacom-surface-card);">
              <div class="dep-empty-icon">${Ae("layers",20)}</div>
              <strong role="heading" aria-level="2" style="font-size:16px; color:var(--pacom-text-primary);">${Ce(M?.name??"当前楼宇")}</strong>
              <span class="pacom-row-sub">暂未上传楼宇外观图，请通过右侧标高尺或下方入口切换楼层。</span>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:6px;">
                ${be.slice(0,6).map(Je=>`<button type="button" class="pacom-btn" data-nav-scope="floor:${Ce(ie.projectId)}:${Ce(ie.buildingId)}:${Ce(Je.id)}">${Ce(Je.name)}</button>`).join("")}
              </div>
            </div>
          </div>
        `;const Ee=J?W.filter(Je=>Je.floorId===J.id):[],Te=Ee.filter(Je=>Je.connectivity==="online").length,Ke=J&&T.devices.has(J.id)?"设备数据不完整":Ee.length>0?`在线 ${Te}/${Ee.length}`:"暂无设备";return`
        <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 68px 72px 24px; cursor:default;">
          <div style="position:relative; display:inline-block;">
            <img class="pacom-plan-img" src="${Ce(M.imageUrl)}" alt="${Ce(M.name)} 整栋实景图" style="max-height:74vh;" />
            ${J?`<button type="button" class="pacom-pin is-selected" style="left:52%; top:38%; height:30px; padding:0 11px;" data-nav-scope="floor:${Ce(ie.projectId)}:${Ce(ie.buildingId)}:${Ce(J.id)}">
                    <span class="pacom-dot ${mt(J.id)||T.devices.has(J.id)||T.alarms.has(J.id)?"pacom-dot--warning":Te>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <span>${Ce(M.name)} ${Ce(J.name)} ｜ ${Ke}</span>
                  </button>`:""}
          </div>
        </div>
      `}const re=o.floors.find(M=>M.id===ie.floorId),m=o.buildings.find(M=>M.id===ie.buildingId),w=R();return`
      <div class="pacom-canvas-stage" data-role="canvas-stage">
        ${ce?`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                <div class="pacom-alert-banner">${Ce(ce)}（已严格保留当前楼层上下文，不静默跳转到其他楼层）</div>
              </div>`:re?.plan?.imageUrl?`<div class="pacom-canvas-viewport" data-role="canvas-viewport" style="transform: translate(${He}px, ${it}px) scale(${ne});">
                <div class="pacom-plan-wrap">
                  <img class="pacom-plan-img" src="${Ce(re.plan.imageUrl)}" alt="${Ce(m?.name??"楼宇")} ${Ce(re.name)} 平面图" />
                  ${li(re,w,{selectedId:E,action:"filter-zone",detail:M=>{if(D==="devices")return"";const J=W.filter(Ee=>Ee.floorId===re.id&&Ee.logicalZoneId===M.id).map(Ee=>Ee.telemetry[D]).filter(Ee=>Ee&&!Ee.stale);if(D==="temp"){const Ee=J.flatMap(Te=>typeof Te.value=="number"&&Te.unit==="°C"?[Te.value]:[]);return Ee.length?`${(Ee.reduce((Te,Ke)=>Te+Ke,0)/Ee.length).toFixed(1)} °C`:"暂无温度数据"}const be=J.flatMap(Ee=>typeof Ee.value=="boolean"?[Ee.value]:[]);return be.length?be.some(Boolean)?"有人":"无人":"暂无占用数据"}})}
                  ${W.filter(M=>M.planPoint).map(M=>{const J=ve.some(Je=>Je.deviceId===M.id&&Je.status==="active"),be=g==="alarms",Ee=E!=="all"&&M.logicalZoneId!==E||be&&!J,Te=be&&J?"background:var(--pacom-status-critical);":"",Ke=M.planPoint.y*100;return`
                        <button type="button" class="pacom-pin ${M.id===oe&&ue?"is-selected":""} ${M.connectivity==="offline"?"pacom-pin--offline":""} ${Ee?"pacom-pin--dimmed":""}"
                          style="left:${(M.planPoint.x*100).toFixed(2)}%; top:${Ke.toFixed(2)}%; ${Te}"
                          data-pin-device="${Ce(M.id)}" title="${Ce(M.name)}">
                          <span class="pacom-dot ${J?"pacom-dot--critical":ba(M.connectivity,!!M.hardwareBinding).dot}"></span>
                          <span>${Ce(dl(M))}</span>
                        </button>`}).join("")}
                </div>
              </div>`:`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                  <div class="dep-empty-card" style="max-width:440px;">
                    <div class="dep-empty-icon">${Ae("layers",20)}</div>
                    <strong role="heading" aria-level="2" style="font-size:16px; line-height:24px; color:var(--pacom-text-primary);">${Ce(m?.name??"")} ${Ce(re?.name??"当前楼层")} 暂未上传 2D 平面底图</strong>
                    <span class="pacom-row-sub">完成底图上传与设备标记后，即可在此实时查看点位与控制设备。</span>
                    ${a.scope.visibleModules.includes("deployment")?`<a class="pacom-btn pacom-btn--primary" style="text-decoration:none;" href="#deployment?sec=floors&floor=${encodeURIComponent(re?.id??"")}">前往系统部署上传底图 →</a>`:""}
                  </div>
                </div>`}
      </div>
    `}function Ua(){if(S.level!=="floor"||!ue)return"";const Z=W.find(Le=>Le.id===oe);if(!Z)return"";const se=Z.category==="lighting",ie=Z.category==="hvac",re=ns(Z,"dimming"),m=typeof re=="number"?re:50,w=ns(Z,"setpoint"),M=typeof w=="number"?w:24,J=z.has(Z.id),be=ve.filter(Le=>Le.deviceId===Z.id&&Le.status==="active"),Ee=qe.filter(Le=>Le.deviceId===Z.id&&Le.status!=="closed"),Te=Z.hardwareBinding?.gatewayId,Ke=Te?W.find(Le=>Le.id===Te)?.name??`已绑定网关（${Te}，详情不可见）`:"未绑定上游网关",Je=ot,st=ba(Z.connectivity,!!Z.hardwareBinding),Ye=C?se?[{label:"当前开关",value:m>0?"开启":"关闭"},{label:"当前亮度",value:`${m}%`},{label:"实时功率",value:m>0?`${Math.round(m*1.4)} W`:"0 W"},{label:"运行模式",value:J?"人工覆盖":"自动策略"}]:ie?[{label:"室内温度",value:`${Z.telemetry.temp?.value??"23.8"}°C`},{label:"设定温度",value:`${M.toFixed(1)}°C`},{label:"运行工况",value:Z.connectivity==="online"?"制冷运行":"通信离线"},{label:"控制模式",value:J?"人工覆盖":"自动策略"}]:Z.category==="sensor"?[{label:"实时温度",value:`${Z.telemetry.temp?.value??"23.4"}°C`},{label:"相对湿度",value:`${Z.telemetry.humidity?.value??"52"}%`},{label:"CO₂ 浓度",value:`${Z.telemetry.co2?.value??"485"} ppm`},{label:"采集状态",value:Z.connectivity==="online"?"正常上报":"断流异常"}]:[{label:"通信状态",value:Z.connectivity==="online"?"已连通":"离线"},{label:"通信协议",value:Z.hardwareBinding?.protocol.toUpperCase()??"BACNET"},{label:"网络地址",value:Z.hardwareBinding?.networkAddress??"-"},{label:"心跳延迟",value:Z.connectivity==="online"?"18 ms":"--"}]:Object.values(Z.telemetry).map(Le=>({label:Le.label||Le.key,value:ns(Z,Le.key)===null?"暂无数据":`${Le.value}${Le.unit??""}`}));return`
      <aside class="pacom-drawer" aria-label="设备详情与控制">
        <div class="pacom-drawer-head">
          <div style="min-width:0;">
            <h2 class="pacom-drawer-title">${Ce(Z.name)}</h2>
            <div class="pacom-row-sub">${Ce(Re(Z.logicalZoneId))} ｜ ${Ce(pl[Z.category])}</div>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <span class="pacom-badge ${st.cls}">
              ${st.label}
            </span>
            <button type="button" class="pacom-drawer-close" data-role="close-drawer" aria-label="关闭设备详情" title="关闭（Esc）">
              ${Ae("x",16)}
            </button>
          </div>
        </div>

        <div class="pacom-tabs" role="tablist" aria-label="设备档案分页" style="width:100%; justify-content:space-between;">
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${xe==="control"}" data-drawer-tab="control">控制与工况</button>
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${xe==="trend"}" data-drawer-tab="trend">趋势与告警${be.length>0?` (${be.length})`:""}</button>
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${xe==="profile"}" data-drawer-tab="profile">档案与图纸</button>
        </div>

        ${xe==="control"?`
            <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:6px;">
              ${Ye.length?"":'<p class="pacom-row-sub">暂无遥测数据</p>'}
              ${Ye.map(Le=>`
                  <div class="pacom-control-box" style="padding:8px 10px; gap:2px;">
                    <span class="pacom-row-sub">${Ce(Le.label)}</span>
                    <strong style="font-size:13px; font-weight:500;">${Ce(Le.value)}</strong>
                  </div>`).join("")}
            </div>

            ${ie&&C?`
                <div class="pacom-schematic-strip" aria-label="暖通工况简图">
                  <div style="display:flex; justify-content:space-between; align-items:center; font-size:12px;">
                    <span role="heading" aria-level="3" style="color:var(--pacom-text-primary);">实时气流工况示意</span>
                    <span class="pacom-row-sub">${Z.connectivity==="online"?"制冷运转":"通信离线"}</span>
                  </div>
                  <svg viewBox="0 0 300 44" style="width:100%; height:44px; display:block;">
                    <line x1="10" y1="22" x2="290" y2="22" stroke="var(--pacom-stroke-light)" stroke-width="2" stroke-dasharray="4 3" />
                    <rect x="12" y="10" width="46" height="24" rx="6" fill="var(--pacom-surface-card)" stroke="var(--pacom-stroke-light)" />
                    <text x="35" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-secondary)">回风 ${Ce(Z.telemetry.temp?.value??"23.8")}°</text>
                    <rect x="80" y="8" width="54" height="28" rx="6" fill="${Z.connectivity==="online"?"var(--pacom-surface-primary)":"var(--pacom-surface-recessed)"}" stroke="${Z.connectivity==="online"?"var(--pacom-status-online)":"var(--pacom-stroke-light)"}" />
                    <text x="107" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">${Z.connectivity==="online"?"冷盘管 开":"盘管 离线"}</text>
                    <circle cx="172" cy="22" r="13" fill="var(--pacom-surface-card)" stroke="${Z.connectivity==="online"?"var(--pacom-accent-solid)":"var(--pacom-stroke-light)"}" stroke-width="1.5" />
                    <text x="172" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">风机</text>
                    <rect x="208" y="10" width="78" height="24" rx="6" fill="var(--pacom-surface-card)" stroke="var(--pacom-accent-solid)" />
                    <text x="247" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">送风 ${M.toFixed(1)}°C</text>
                  </svg>
                </div>`:""}

            ${se||ie?`
                <div class="pacom-control-box">
                  <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span role="heading" aria-level="3" style="font-size:13px;">实时控制（网关逐设备回读）</span>
                    ${J&&s?`<button type="button" class="pacom-btn pacom-btn--ghost" style="height:24px; padding:0 8px; font-size:12px;" data-release-override="${Ce(Z.id)}">恢复自动策略</button>`:s?"":'<span class="pacom-badge pacom-badge--neutral">只读</span>'}
                  </div>
                  ${Z.connectivity==="offline"?'<div class="pacom-row-sub" style="color:var(--pacom-status-warning);">当前设备离线，下发后将返回网关回读超时回执。</div>':""}
                  ${se?`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" data-ctrl-cmd="lighting.power" data-ctrl-val="true" ${s&&Sa(Z,"lighting.power")&&!$e?"":"disabled"}>开灯</button>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="lighting.power" data-ctrl-val="false" ${s&&Sa(Z,"lighting.power")&&!$e?"":"disabled"}>关灯</button>
                      </div>
                      <label style="font-size:12px; display:flex; flex-direction:column; gap:4px;">
                        亮度目标：<strong>${re===null&&!C?"待选择":`${m}%`}</strong>
                        <input type="range" name="ctrlDimming" min="0" max="100" step="10" value="${m}" data-ctrl-slider="lighting.dimming" ${s&&Sa(Z,"lighting.dimming")&&!$e?"":"disabled"} />
                      </label>`:`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.power" data-ctrl-val="true" ${s&&Sa(Z,"hvac.power")&&!$e?"":"disabled"}>开机</button>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.power" data-ctrl-val="false" ${s&&Sa(Z,"hvac.power")&&!$e?"":"disabled"}>关机</button>
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <span style="font-size:12px;">设定温度：</span>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.setpoint" data-ctrl-val="${M-.5}" ${s&&Sa(Z,"hvac.setpoint")&&typeof w=="number"&&!$e?"":"disabled"}>-0.5°C</button>
                        <strong>${M.toFixed(1)}°C</strong>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.setpoint" data-ctrl-val="${M+.5}" ${s&&Sa(Z,"hvac.setpoint")&&typeof w=="number"&&!$e?"":"disabled"}>+0.5°C</button>
                      </div>`}
                </div>`:""}

            ${te?`
                <div class="pacom-control-box">
                  <div style="font-size:12px; font-weight:500;">最近批次：<code>${Ce(te.batchId)}</code></div>
                  <div class="pacom-receipt-list">
                    ${te.receipts.map(Le=>{const tt=Id[Le.status]??{text:Le.status,badge:"pacom-badge--neutral"};return`
                          <div class="pacom-receipt-item">
                            <div>
                              <div><strong>${Ce(Le.deviceId)}</strong> ｜ ${Ce(Le.command)} → ${Ce(Le.targetValue)}</div>
                              ${Le.errorMessage?`<div style="color:var(--pacom-status-critical);">${Ce(Le.errorMessage)}</div>`:""}
                            </div>
                            <span class="pacom-badge ${tt.badge}">${tt.text}</span>
                          </div>`}).join("")}
                  </div>
                </div>`:""}`:xe==="trend"?`
              <div class="pacom-control-box" style="padding:10px 12px; gap:6px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span class="pacom-row-sub">近 24 小时趋势（${se?"亮度 %":ie?"温度 °C":Z.category==="sensor"?"室内温度 °C":"链路延迟 ms"}）</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost" style="height:22px; padding:0 6px; font-size:12px;" data-go-timeseries="${Ce(Z.id)}">查看完整时序 →</button>
                </div>
                ${C?`<svg viewBox="0 0 280 48" style="width:100%; height:48px; display:block;">
                  <line x1="0" y1="24" x2="280" y2="24" stroke="var(--pacom-stroke-light)" stroke-dasharray="3 3" />
                  <polyline fill="none" stroke="${Z.connectivity==="online"?"var(--pacom-accent-solid)":"var(--pacom-status-offline)"}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="${se?"0,38 40,38 80,16 120,12 160,14 200,20 240,14 280,16":ie?"0,28 40,30 80,25 120,20 160,18 200,22 240,24 280,20":"0,24 40,25 80,23 120,21 160,20 200,22 240,21 280,22"}" />
                </svg>`:'<span class="pacom-row-sub">暂无已接入的历史趋势</span>'}
              </div>

              <div class="pacom-control-box" style="gap:6px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span role="heading" aria-level="3" style="font-size:12px;">本机活跃告警与未结工单</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost" style="height:22px; padding:0 6px; font-size:12px;" data-go-alarms="1">告警工单 →</button>
                </div>
                ${be.length===0&&Ee.length===0?`<div class="pacom-row-sub">${et||Fe?"告警或工单读取不完整":"当前设备没有未处理告警或未结工单。"}</div>`:`${be.map(Le=>`
                          <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-alarm-id="${Ce(Le.id)}">
                            <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${Ce(Le.title)}</span>
                            <span class="pacom-badge pacom-badge--warning">去诊断 →</span>
                          </button>`).join("")}${Ee.map(Le=>`
                          <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-wo-id="${Ce(Le.id)}">
                            <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${Ce(Le.title)}</span>
                            <span class="pacom-badge pacom-badge--accent">查看工单 →</span>
                          </button>`).join("")}`}
              </div>`:`
              <div class="pacom-control-box" style="gap:6px;">
                <span role="heading" aria-level="3" style="font-size:12px;">上下游拓扑关系（Twin Relationships）</span>
                <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap; font-size:12px;">
                  <span class="pacom-badge pacom-badge--neutral">${Ce(Ke)}</span>
                  <span class="pacom-row-sub">→</span>
                  <span class="pacom-badge pacom-badge--accent">${Ce(dl(Z))}</span>
                  <span class="pacom-row-sub">→</span>
                  <span class="pacom-badge pacom-badge--online">${Ce(Re(Z.logicalZoneId).replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</span>
                </div>
              </div>

              <div class="pacom-control-box" style="gap:6px;">
                <span role="heading" aria-level="3" style="font-size:12px;">关联竣工图纸与设备手册</span>
                ${Pe?`<div class="pacom-info-banner">${Ce(Pe)}</div>`:""}
                ${Je.length===0?`<div class="pacom-row-sub">${je?Ce(je):"当前楼层尚未上传竣工图纸或设备手册。"}</div>`:Je.map(Le=>`
                          <div class="pacom-receipt-item">
                            <span style="font-size:12px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${Ce(Le.name)}">${Ce(Le.name)}</span>
                            <button type="button" class="pacom-btn" style="height:24px; padding:0 8px; font-size:11px;" data-drawer-doc-id="${Ce(Le.id)}">查阅</button>
                          </div>`).join("")}
              </div>

              <details class="pacom-tech-details" open>
                <summary><span>技术标识与硬件绑定</span>${Ae("chevron-down",12)}</summary>
                <div class="pacom-kv-grid">
                  <span class="pacom-kv-label">设备编号</span><span><code>${Ce(Z.id)}</code> ｜ v${Z.version}</span>
                  <span class="pacom-kv-label">图上点位</span><span>${Z.planPoint?`x=${Z.planPoint.x.toFixed(2)}, y=${Z.planPoint.y.toFixed(2)} (图 v${Z.planPoint.planVersion})`:"未标记"}</span>
                  <span class="pacom-kv-label">物理安装</span><span>${Z.physicalInstalled?"现场已确认":"待现场复核"}</span>
                  <span class="pacom-kv-label">硬件绑定</span><span>${Z.hardwareBinding?`${Z.hardwareBinding.protocol.toUpperCase()} ｜ ${Z.hardwareBinding.networkAddress}`:"未绑定"}</span>
                </div>
              </details>`}
      </aside>
    `}function la(Z,se){const ie=de==="week",re=W.flatMap(w=>{const M=w.telemetry.temp;return w.connectivity==="online"&&M&&!M.stale&&(!M.unit||["°C","℃","C"].includes(M.unit))&&typeof M.value=="number"&&Number.isFinite(M.value)?[M.value]:[]}),m=re.length?`${Number((re.reduce((w,M)=>w+M,0)/re.length).toFixed(1))}°C`:"暂无数据";return{isWeek:ie,periodTitle:ie?"本周运行汇总简报":"今日值班晨报",filename:ie?"pacom-weekly-briefing.txt":"pacom-daily-briefing.txt",weatherLine:C?"广州 26°C 多云 ｜ 湿度 64% ｜ 舒适度达标 96.2%":"室外气象：暂无数据 ｜ 舒适度：暂无数据",energyLabel:ie?"本周累计节能":"昨日能耗偏差",energyValue:C?ie?"-7.1%（省 ¥342）":"-6.4%（省 ¥48）":"暂无数据",tempDisplay:m,onlineDisplay:we("devices",`${Z}/${W.length}`),alarmDisplay:we("alarms",se),offlineCount:we("devices",W.filter(w=>w.connectivity==="offline").length),overrideCount:W.filter(w=>z.has(w.id)).length,openWorkOrderCount:we("orders",qe.filter(w=>w.status!=="closed").length)}}function ln(Z,se){if(!G)return"";const ie=la(Z,se),re=ve.filter(m=>m.status==="active").slice(0,2);return`
      <div class="pacom-briefing-pop" style="width:420px; top:48px; right:20px;" role="dialog" aria-label="运行简报" data-role="briefing-pop">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
          <div>
            <strong role="heading" aria-level="2" style="font-size:14px;">${Ce(Oe(S))} ${ie.periodTitle}</strong>
            <div class="pacom-row-sub">${Ce(ie.weatherLine)}</div>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <div class="pacom-tabs" role="group" aria-label="值班简报期间">
              <button type="button" class="pacom-tab" style="height:24px; padding:0 8px; font-size:12px;" aria-pressed="${!ie.isWeek}" data-briefing-period="today">今日值班</button>
              <button type="button" class="pacom-tab" style="height:24px; padding:0 8px; font-size:12px;" aria-pressed="${ie.isWeek}" data-briefing-period="week">本周汇总</button>
            </div>
            <button type="button" class="pacom-drawer-close" data-toggle-briefing="1" aria-label="关闭简报">${Ae("x",16)}</button>
          </div>
        </div>
        <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:6px;">
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">${ie.energyLabel}</span><strong style="color:${C?"var(--pacom-status-online)":"var(--pacom-text-secondary)"};">${Ce(ie.energyValue)}</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">当前测点均温 / 在线设备</span><strong>${Ce(ie.tempDisplay)} ｜ ${ie.onlineDisplay}</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">待处理告警 / 离线</span><strong style="color:var(--pacom-status-warning);">${ie.alarmDisplay} 告警 ｜ ${ie.offlineCount} 离线</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">本次确认覆盖 / 未结工单</span><strong>${ie.overrideCount} 覆盖 ｜ ${ie.openWorkOrderCount} 工单</strong></div>
        </div>
        ${re.length>0?`<div style="display:flex; flex-direction:column; gap:5px;">
                <span class="pacom-row-sub" role="heading" aria-level="3">优先关注事项（点击直达）</span>
                ${re.map(m=>`
                    <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-alarm-id="${Ce(m.id)}">
                      <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${Ce(m.title)}</span>
                      <span class="pacom-badge pacom-badge--warning">去处置 →</span>
                    </button>`).join("")}
              </div>`:""}
        <div style="display:flex; justify-content:space-between; gap:8px;">
          <button type="button" class="pacom-btn" data-export-briefing="1">导出简报 (.txt)</button>
          <button type="button" class="pacom-btn pacom-btn--primary" data-go-alarms="1">进入告警工单 →</button>
        </div>
      </div>
    `}function It(){if(is(e,It)||f&&I.deferWhileComposing(It))return;if(k.disconnect(),We){La(e,"home",{scrollContext:[S],body:`<div class="pacom-workspace-tools">${I.render({placement:"content",tree:o,session:a,scope:S,isOpen:f})}</div><p class="pacom-empty" role="status">正在读取当前空间…</p>`}),Pt();return}if(o.projects.length===0){const w=a.scope.canEditDeployment&&a.scope.visibleModules.includes("deployment");La(e,"home",{scrollContext:[S],body:sn(w,!!t.createProject,"layers","home")}),e.querySelector("[data-go-create-first-project]")?.addEventListener("click",()=>{window.location.hash="#deployment?sec=projects&new=project"}),e.querySelector("[data-go-account]")?.addEventListener("click",()=>{window.location.hash="#account"});return}const Z=ve.filter(w=>w.status==="active").length,se=W.filter(w=>w.connectivity==="online").length,ie=la(se,Z),re=[];et&&re.push(et),Fe&&re.push(Fe),K.length>0&&re.push(...K);const m=ie.tempDisplay!=="暂无数据"?`${ie.onlineDisplay} 在线 ｜ ${ie.tempDisplay} ｜ 简报`:`${ie.onlineDisplay} 在线 ｜ 简报`;La(e,"home",{scrollContext:[S],body:`
          <div class="pacom-workspace-tools">
            ${I.render({placement:"content",tree:o,session:a,scope:S,alarmFloorIds:Array.from(new Set(ve.filter(w=>w.status==="active").map(w=>w.floorId))),isOpen:f})}
            <div class="pacom-workspace-actions">
              ${ce?'<span class="pacom-badge pacom-badge--warning"><span class="pacom-dot pacom-dot--warning"></span>设备数据异常</span>':`<button type="button" class="pacom-pulse-btn" data-toggle-briefing="1" aria-expanded="${G}" title="点击查看运行简报">
                      <span class="pacom-dot ${re.length>0?"pacom-dot--warning":"pacom-dot--online"}"></span>
                      <span>${Ce(m)}</span>
                      <span style="display:inline-flex; color:var(--pacom-text-secondary);">${jd}</span>
                    </button>`}
            </div>
            ${ln(se,Z)}
          </div>

        ${Xe?'<p class="pacom-info-banner" role="status">实时连接已中断，重连后将重新读取设备和回执。</p>':""}
        ${le?`<p class="pacom-info-banner" role="status">${Ce(le)}</p>`:""}

        <div class="pacom-home-pane-switch pacom-tabs" role="group" aria-label="首页视图">
          <button type="button" class="pacom-tab" data-home-pane="list" aria-pressed="${fe==="list"}">列表</button>
          <button type="button" class="pacom-tab" data-home-pane="canvas" aria-pressed="${fe==="canvas"}">${S.level==="floor"?"楼层图":S.level==="building"?"楼宇图":"地图"}</button>
        </div>
        <div class="pacom-home-split" data-pane="${fe}">
          ${qa(Z)}
          <div class="pacom-splitter" role="separator" tabindex="0" aria-controls="home-directory" aria-label="调整首页列表宽度" aria-orientation="vertical"></div>
          <section class="pacom-spatial-stage">
          ${re.length>0?`<div class="pacom-alert-banner" data-role="partial-load-banner" style="position:absolute; top:12px; left:50%; transform:translateX(-50%); z-index:22; max-width:min(760px, 90%);">
                  部分数据读取受限或失败：${Ce(re.slice(0,3).join("；"))}${re.length>3?` 等 ${re.length} 项`:""}
                </div>`:""}
          ${Aa()}
          ${Rt()}
          ${Vt(se,Z)}
          ${Ua()}
          </section>
        </div>
    `}),bt()}function Pt(){I.bind(e,{onToggle:()=>{f=!f,f&&(G=!1),It(),f&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{f=!1},onPick:Z=>{f=!1,me(Z)}})}function ea(){ue=!1,Ie&&(fe=Ie.pane),It();const Z=e.querySelector(".pacom-list");Z&&Ie&&(Z.scrollTop=Ie.scrollTop);const se=Ie?.attribute??"data-pin-device",ie=Ie?.value??oe,re=[...e.querySelectorAll("["+se+"]")].find(w=>w.getAttribute(se)===ie),m=e.querySelector("button.pacom-path-trigger")??e.querySelector("#home-content");(re?.getClientRects().length?re:m)?.focus({preventScroll:!0}),Ie=void 0}function bt(){Pt(),e.querySelectorAll("[data-nav-scope]").forEach(m=>{m.addEventListener("click",w=>{if(w.stopPropagation(),m.dataset.navScope){const M=Ut(m.dataset.navScope);M.level==="floor"&&(fe="canvas"),me(M)}})}),k.bind(e),e.querySelectorAll("[data-home-pane]").forEach(m=>{m.addEventListener("click",()=>{fe=m.dataset.homePane==="canvas"?"canvas":"list",It(),e.querySelector(`[data-home-pane="${fe}"]`)?.focus({preventScroll:!0})})}),e.querySelectorAll("[data-hud-tab]").forEach(m=>{m.addEventListener("click",()=>{g=m.dataset.hudTab,u="",It(),e.querySelector(`[data-hud-tab="${g}"]`)?.focus({preventScroll:!0})})}),e.querySelector("[data-clear-directory]")?.addEventListener("click",()=>{u="",It(),e.querySelector('[data-role="search"]')?.focus()});const Z=e.querySelector('[data-role="search"]');Ba(Z,m=>{u=m.currentTarget.value,Kt()}),e.querySelector('[data-role="category"]')?.addEventListener("change",m=>{y=m.currentTarget.value,It()}),e.querySelectorAll("[data-filter-zone]").forEach(m=>{m.addEventListener("click",w=>{w.stopPropagation(),E=m.dataset.filterZone??"all",It()})});for(const m of["data-select-device","data-pin-device","data-locate-device"])e.querySelectorAll("["+m+"]").forEach(w=>{w.addEventListener("click",M=>{const J=w.getAttribute(m);!J||!W.some(be=>be.id===J)||(M.stopPropagation(),Ie={attribute:m,value:J,pane:m==="data-pin-device"?"canvas":"list",scrollTop:e.querySelector(".pacom-list")?.scrollTop??0},oe=J,ue=!0,fe="canvas",f=!1,G=!1,It(),e.querySelector('[data-role="close-drawer"]')?.focus({preventScroll:!0}))})});e.querySelectorAll("[data-check-device]").forEach(m=>{m.addEventListener("change",()=>{const w=m.dataset.checkDevice;w&&(m.checked&&W.some(M=>M.id===w&&Sa(M,"lighting.power"))?P.add(w):P.delete(w),It(),[...e.querySelectorAll("[data-check-device]")].find(M=>M.dataset.checkDevice===w)?.focus({preventScroll:!0}))})}),e.querySelector('[data-role="close-drawer"]')?.addEventListener("click",ea),e.querySelectorAll("[data-drawer-tab]").forEach(m=>{m.addEventListener("click",()=>{xe=m.dataset.drawerTab??"control",Pe="",It()})}),e.querySelectorAll("[data-drawer-doc-id]").forEach(m=>{m.addEventListener("click",async()=>{const w=m.dataset.drawerDocId??"",M=ot.find(Te=>Te.id===w);if(!M)return;const J=F,be=oe,Ee=()=>!$&&J===F&&ue&&xe==="profile"&&oe===be;try{const Te=await ir(t,M);if(!Ee())return;lr(M.name,Te.blob),Pe="已下载「"+M.name+"」。"}catch(Te){if(!Ee())return;Pe="附件读取失败。"+(Te instanceof Error?Te.message:String(Te))}It()})}),e.querySelectorAll("[data-briefing-period]").forEach(m=>{m.addEventListener("click",()=>{de=m.dataset.briefingPeriod??"today",It()})}),e.querySelectorAll("[data-go-alarm-id]").forEach(m=>{m.addEventListener("click",()=>{const w=m.dataset.goAlarmId??"",M=ve.find(J=>J.id===w)?.floorId;window.location.hash=w&&M?"#alarms?"+new URLSearchParams({alarm:w,floor:M}):"#alarms"})}),e.querySelectorAll("[data-go-wo-id]").forEach(m=>{m.addEventListener("click",()=>{const w=m.dataset.goWoId??"",M=qe.find(J=>J.id===w)?.floorId;window.location.hash=w&&M?"#alarms?"+new URLSearchParams({wo:w,floor:M}):"#alarms"})}),e.querySelector("[data-release-override]")?.addEventListener("click",m=>{const w=m.currentTarget.dataset.releaseOverride;w&&Ot([w],"device.restore_auto",!0)}),e.querySelectorAll("[data-zone-power]").forEach(m=>{m.addEventListener("click",w=>{w.stopPropagation();const M=m.dataset.zonePower,J=m.dataset.zoneVal==="true";if(!M)return;const be=W.filter(Te=>Te.logicalZoneId===M&&Te.category==="lighting").map(Te=>Te.id),Ee=W.filter(Te=>Te.logicalZoneId===M&&Te.category==="hvac").map(Te=>Te.id);be.length?Ot(be,"lighting.power",J):Ee.length&&Ot(Ee,"hvac.power",J)})}),e.querySelectorAll("[data-go-alarms]").forEach(m=>{m.addEventListener("click",()=>{window.location.hash="#alarms"})}),e.querySelectorAll("[data-go-analysis]").forEach(m=>{m.addEventListener("click",()=>{const w=m.dataset.goAnalysis||"energy";window.location.hash=`#analysis?cat=${encodeURIComponent(w)}`})}),e.querySelectorAll("[data-go-timeseries]").forEach(m=>{m.addEventListener("click",()=>{const w=m.dataset.goTimeseries||"";window.location.hash=`#analysis?tab=timeseries&device=${encodeURIComponent(w)}`})}),e.querySelectorAll("[data-toggle-briefing]").forEach(m=>{m.addEventListener("click",w=>{w.stopPropagation(),G=!G,G&&(f=!1),It()})}),e.querySelector("[data-export-briefing]")?.addEventListener("click",()=>{const m=W.filter(Ke=>Ke.connectivity==="online").length,w=ve.filter(Ke=>Ke.status==="active").length,M=la(m,w),J=[`PACOM Station ${M.periodTitle}（${Oe(S)}）`,`生成时间：${new Date().toLocaleString("zh-CN")}`,M.weatherLine,`${M.energyLabel}：${M.energyValue}`,`当前有效测点均温：${M.tempDisplay}`,`设备在线：${M.onlineDisplay}（离线 ${M.offlineCount} 台）`,`待处理告警：${M.alarmDisplay}`,`本次确认人工覆盖：${M.overrideCount} 台 ｜ 未结工单：${M.openWorkOrderCount} 项`].join(`
`),be=new Blob([J],{type:"text/plain;charset=utf-8;"}),Ee=URL.createObjectURL(be),Te=document.createElement("a");Te.href=Ee,Te.download=M.filename,Te.click(),URL.revokeObjectURL(Ee)}),e.querySelectorAll("[data-ctrl-cmd]").forEach(m=>{m.addEventListener("click",()=>{if(!oe||!m.dataset.ctrlCmd)return;const w=m.dataset.ctrlVal??"",M=w==="true"?!0:w==="false"?!1:Number(w);Ot([oe],m.dataset.ctrlCmd,M)})});const se=e.querySelector("[data-ctrl-slider]");Vr(se),se?.addEventListener("change",m=>{const w=m.currentTarget;!oe||!w.dataset.ctrlSlider||Ot([oe],w.dataset.ctrlSlider,Number(w.value))}),e.querySelectorAll("[data-batch-cmd]").forEach(m=>{m.addEventListener("click",()=>{const w=Array.from(P),M=m.dataset.batchVal??"",J=M==="true"?!0:M==="false"?!1:M;Ot(w,m.dataset.batchCmd,J)})}),e.querySelectorAll("[data-ack-alarm]").forEach(m=>{m.addEventListener("click",async()=>{if(!m.dataset.ackAlarm||S.level!=="floor"||!r||!ve.some(be=>be.id===m.dataset.ackAlarm)||m.disabled)return;m.disabled=!0;const w=S.floorId,M=F;let J=!1;try{await t.acknowledgeAlarm(m.dataset.ackAlarm,"首页快速确认"),J=!0;const be=await t.listAlarms(w);if($||M!==F||S.level!=="floor"||S.floorId!==w)return;ze=be,U(w),le="",T.alarms.delete(w),et=null,It()}catch(be){if($||M!==F)return;J&&(et=L(be,"告警列表"),T.alarms.add(w)),le=J?"已确认，告警列表刷新失败。":L(be,"告警确认"),It()}})}),e.querySelectorAll("[data-canvas-layer]").forEach(m=>{m.addEventListener("click",()=>{const w=m.dataset.canvasLayer;w&&(D=w,It())})}),e.querySelectorAll("[data-zoom]").forEach(m=>{m.addEventListener("click",()=>{const w=m.dataset.zoom;w==="in"?ne=Math.min(2.6,Number((ne+.2).toFixed(2))):w==="out"?ne=Math.max(.6,Number((ne-.2).toFixed(2))):(ne=1,He=0,it=0),Ft()})}),e.querySelector('[data-role="elevation-scrubber"]')?.addEventListener("wheel",m=>{m.preventDefault();const w=S;if(w.level!=="building"&&w.level!=="floor")return;const M=pe(w.buildingId),J=[...c?[{level:"building",projectId:w.projectId,buildingId:w.buildingId}]:[],...M.map(Te=>({level:"floor",projectId:w.projectId,buildingId:w.buildingId,floorId:Te.id}))],be=J.findIndex(Te=>Te.level==="building"?w.level==="building":Te.level==="floor"&&w.level==="floor"&&Te.floorId===w.floorId);if(be<0)return;const Ee=Math.max(0,Math.min(J.length-1,be+(m.deltaY>0?1:-1)));Ee!==be&&J[Ee]&&me(J[Ee])},{passive:!1});const re=e.querySelector('[data-role="canvas-stage"]');if(re&&!ce){let m=!1,w=!1,M=0,J=0,be=0,Ee=0;re.addEventListener("pointerdown",Ke=>{Ke.target?.closest("button, [data-filter-zone], input, select, .pacom-drawer")||(m=!0,w=!1,M=Ke.clientX,J=Ke.clientY,be=He,Ee=it,re.classList.add("is-panning"),re.setPointerCapture?.(Ke.pointerId))}),re.addEventListener("pointermove",Ke=>{if(!m)return;const Je=Ke.clientX-M,st=Ke.clientY-J;(Math.abs(Je)>3||Math.abs(st)>3)&&(w=!0),He=be+Je,it=Ee+st,Ft()});const Te=()=>{m&&(m=!1,re.classList.remove("is-panning"),!w&&(f||G)&&(f=!1,G=!1,It()))};re.addEventListener("pointerup",Te),re.addEventListener("pointercancel",Te),re.addEventListener("wheel",Ke=>{Ke.preventDefault();const Je=Ke.deltaY<0?.12:-.12;ne=Math.max(.6,Math.min(2.6,Number((ne+Je).toFixed(2)))),Ft()},{passive:!1}),re.addEventListener("dblclick",Ke=>{Ke.target?.closest("button")||(ne=1,He=0,it=0,Ft())})}else e.querySelector(".pacom-spatial-stage")?.addEventListener("click",m=>{m.target?.closest("button, [data-filter-zone], input, select, .pacom-space-popover, .pacom-briefing-pop")||(f||G)&&(f=!1,G=!1,It())})}const Mt=Z=>{if(Z.key==="Escape")if(f||G){const se=f?"button.pacom-path-trigger":"[data-toggle-briefing]";f=!1,G=!1,It(),e.querySelector(se)?.focus({preventScroll:!0})}else ue&&ea()};return e.addEventListener("keydown",Mt),await me(S,!0),()=>{$=!0,k.disconnect(),F+=1,ht&&(ht(),ht=null),e.removeEventListener("keydown",Mt)}}const Ld=new Set(["lighting","hvac","alarm_rules"]),ml={lighting:"照明",hvac:"暖通",alarm_rules:"告警",cbm:"工时维保"},Zo=[{id:"comfort",title:"舒适优先",badge:"100% 准点达温",desc:"所有功能区在入驻时刻前全部达到设定温度，适合重要接待与精密实验时段。",estSaving:"预计节能 4%–6%",predictedStart:"08:02（提前 28 分钟）",savedHours:"2.4 小时"},{id:"balanced",title:"均衡节能（推荐）",badge:"动态预冷/预热",desc:"结合室外气象与历史热特性智能推迟开机，兼顾实验与办公舒适度。",estSaving:"预计节能 10%–14%",predictedStart:"08:12（推迟 18 分钟）",savedHours:"6.5 小时"},{id:"savings",title:"极致节能",badge:"无人区零新风",desc:"优先保障核心有人员区域，非占用区自动切入值守温区并降低新风负荷。",estSaving:"预计节能 16%–22%",predictedStart:"08:21（推迟 27 分钟）",savedHours:"10.8 小时"}];function Cd(e){const t=new Set;for(const a of e.actions)a.command.startsWith("lighting")?t.add("照明"):a.command.startsWith("hvac")?t.add("暖通"):t.add("综合");return Array.from(t)}function qd(e,t,a){const o=a?"var(--pacom-accent-solid)":"var(--pacom-text-muted)";return`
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
  `}function fl(e,t){return e?t.startsWith("lighting.")&&e.category!=="lighting"?{ok:!1,error:`设备「${e.name}」不支持照明指令（${t}）。`}:t.startsWith("hvac.")&&e.category!=="hvac"?{ok:!1,error:`设备「${e.name}」不支持暖通空调指令（${t}）。`}:e.category!=="lighting"&&e.category!=="hvac"?{ok:!1,error:`设备「${e.name}」为只读或基础设施类型，不支持场景控制指令。`}:{ok:!0}:{ok:!1,error:"目标设备不存在或不属于当前目标楼层。"}}function gr(e){return e?.category==="hvac"?[{value:"hvac.setpoint",label:"空调设温 (°C)",defaultVal:"24"}]:e?.category==="lighting"?[{value:"lighting.dimming",label:"照明调光 (%)",defaultVal:"60"},{value:"lighting.power",label:"照明开关 (true/false)",defaultVal:"true"}]:[{value:"lighting.dimming",label:"照明调光 (%)",defaultVal:"60"},{value:"lighting.power",label:"照明开关 (true/false)",defaultVal:"true"},{value:"hvac.setpoint",label:"空调设温 (°C)",defaultVal:"24"}]}function Go(e){const a=gr(e)[0];return{deviceId:e?.id??"",command:a.value,targetValue:a.defaultVal}}function Ad(e){return e.receipts.length?e.receipts.some(t=>t.status==="timeout"||t.status==="failed"||t.status==="rejected")?"timeout":e.receipts.every(t=>t.status==="verified_success")?"verified":"pending":"pending"}function vl(e,t){if(!e.batchId||e.floorId!==t.floorId)throw new Error("场景回执范围不一致。");const a=[...t.actions];for(const o of e.receipts){const s=a.findIndex(r=>r.deviceId===o.deviceId&&r.command===o.command&&r.targetValue===o.targetValue);if(s<0)throw new Error("场景回执的设备、指令或目标值不一致。");a.splice(s,1)}return a.length||e.receipts.some(o=>!["verified_success","timeout","failed","rejected"].includes(o.status))?"pending":Ad(e)}function Md(e,t){const a=t.trim();if(e==="lighting.power"){const s=a.toLowerCase();return s==="true"?{ok:!0,value:!0}:s==="false"?{ok:!0,value:!1}:{ok:!1,error:"照明开关目标值仅支持 true 或 false。"}}if(e==="lighting.dimming"){if(!a)return{ok:!1,error:"照明调光目标值不能为空，请输入 0–100 的数值。"};const s=Number(a);return Number.isFinite(s)?s<0||s>100?{ok:!1,error:`照明调光目标值 ${s} 超出允许范围（0–100%）。`}:{ok:!0,value:s}:{ok:!1,error:`无效的照明调光目标值「${a}」，请输入 0–100 的数值。`}}if(e==="hvac.setpoint"){if(!a)return{ok:!1,error:"空调设定温度不能为空，请输入 16–32°C 的数值。"};const s=Number(a);return Number.isFinite(s)?s<16||s>32?{ok:!1,error:`空调设定温度 ${s}°C 超出允许范围（16–32°C）。`}:{ok:!0,value:s}:{ok:!1,error:`无效的空调设定温度「${a}」，请输入 16–32°C 的数值。`}}if(!a)return{ok:!1,error:`指令 ${e} 的目标值不能为空。`};const o=Number(a);return Number.isFinite(o)?{ok:!0,value:o}:{ok:!1,error:`指令 ${e} 的目标值「${a}」无效。`}}function Fd(e,t){const a=e.floors.find(r=>r.id===t);if(!a)return t;const o=e.buildings.find(r=>r.id===a.buildingId);return[(o?e.projects.find(r=>r.id===o.projectId):void 0)?.name,o?.name,a.name].filter(Boolean).join(" / ")}function _d(e,t){const a=e.floors.find(s=>s.id===t);return a?e.buildings.find(s=>s.id===a.buildingId)?.projectId??"":""}function gl(e,t){if(t.level==="floor"&&e.floors.some(o=>o.id===t.floorId)){const o=e.floors.find(i=>i.id===t.floorId),s=e.buildings.find(i=>i.id===o.buildingId);return{projectId:s?.projectId??"",scopeFloorIds:[o.id],defaultCreateFloorId:o.id,scopeLabel:[s?.name,o.name].filter(Boolean).join(" ")||o.name}}if(t.level==="building"&&e.buildings.some(o=>o.id===t.buildingId)){const o=e.buildings.find(r=>r.id===t.buildingId),s=e.floors.filter(r=>r.buildingId===o.id).map(r=>r.id);return{projectId:o.projectId,scopeFloorIds:s,defaultCreateFloorId:s[0]??"",scopeLabel:o.name}}if(t.level==="project"&&e.projects.some(o=>o.id===t.projectId)){const o=e.projects.find(i=>i.id===t.projectId),s=new Set(e.buildings.filter(i=>i.projectId===o.id).map(i=>i.id)),r=e.floors.filter(i=>s.has(i.buildingId)).map(i=>i.id);return{projectId:o.id,scopeFloorIds:r,defaultCreateFloorId:r[0]??"",scopeLabel:o.name}}return{projectId:"",scopeFloorIds:e.floors.map(o=>o.id),defaultCreateFloorId:"",scopeLabel:"全部项目"}}const Ko={projectId:"",calendar:{projectId:"",version:1,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:""},rules:[]};async function Dd(e,t,a){let o=on();const s=Xn();let r=!1;const i=await t.getSpatialTree(),p=Na(i,a.scope);let h=gl(p,o),v=h.projectId,c=h.scopeFloorIds,b=h.defaultCreateFloorId,S=h.scopeLabel,g=[],k=Ko,I=[];const f=new Map,u=new Set,y=new Map;function E(){u.clear(),y.forEach(Ve=>Ve()),y.clear()}let B=0,Y=!1,X=!1,ae="",ee="manual",H="balanced",oe="all",ue=null,Ie="",fe=!1,xe="",Pe="",G=!1,de=!1,D="all",C=null,z="",P="";const W=t.mode==="demo",ve=new Set,qe=new Map;let ot=0,te="",ce=W?[{id:"ov-hvac-01",name:"东侧实验区 FCU-01",reason:"现场手动设为 22.5°C（剩 2h 18m 自动释放）"}]:[];const et=W?[{id:"cmd-1",at:"今日 12:15",source:"自动排程",device:"西侧办公区主照明",action:"调光 → 50%",status:"verified"},{id:"cmd-2",at:"今日 10:42",source:"条件联动",device:"东侧实验区 FCU-01",action:"节能设定 → 24.5°C",status:"overridden"},{id:"cmd-3",at:"今日 08:12",source:"自动排程",device:"当前楼层空调机组",action:"OSS 动态预冷启动",status:"verified"},{id:"cmd-4",at:"昨日 21:30",source:"自动排程",device:"西侧办公区 VAV-02",action:"夜间关停",status:"timeout"}]:[],Fe=W?[{id:"cbm-fcu-01",name:"FCU 滤网清洗与风机轴承检查",equipment:"东侧实验区 FCU-01",runtimeHours:482,thresholdHours:500,enabled:!0,lastReset:"2026-09-14（CMMS 关单自动重置）"},{id:"cbm-vav-02",name:"VAV 执行器行程标定与风阀巡检",equipment:"西侧办公区 VAV-02",runtimeHours:310,thresholdHours:600,enabled:!0,lastReset:"2026-10-02（CMMS 关单自动重置）"}]:[];let K=[];function F(){return b?f.get(b)??[]:[]}function ge(){return W?[{id:"sch-morning",name:"工作日早间预冷与公区启动",windowLabel:`周一至周五 ｜ ${k.calendar.workdayStart} – ${k.calendar.workdayEnd}（节假日跳过）`,scope:`${S} 全部空调与公区照明`,ossManaged:!0,startHour:8.5,endHour:18.5,enabled:!0},{id:"sch-noon",name:"午间办公区柔光节能（50%）",windowLabel:"周一至周五 ｜ 12:15 – 13:45",scope:`${S} 开放办公区照明`,ossManaged:!1,startHour:12.25,endHour:13.75,enabled:!0},{id:"sch-night",name:"夜间值守巡检与非必要回路关闭",windowLabel:`每日 ｜ ${k.calendar.nightGuardStart} – 次日 ${k.calendar.nightGuardEnd}`,scope:`${S} 非实验室区域`,ossManaged:!1,startHour:21.5,endHour:6.5,enabled:!0}]:[]}let We=[];async function le(){const Ve=++B,Be=[...c],ze=v;X=!0,E();let N=!1;const[U,T,we]=await Promise.all([Promise.allSettled(Be.map(Xe=>t.listScenes(Xe))),ze?t.getRuntimeSettings(ze).catch(()=>(N=!0,Ko)):Promise.resolve(Ko),Promise.allSettled(Be.map(Xe=>t.getFloorDevices(Xe)))]);if(Y||Ve!==B)return;ve.clear();const _=[];ze&&(T.projectId!==ze||T.rules.some(Xe=>Xe.projectId!==ze))&&(N=!0),ot=U.filter(Xe=>Xe.status==="rejected").length,N&&_.push("项目策略读取失败");const ne=new Map;U.forEach((Xe,ht)=>{const $=Be[ht];Xe.status==="fulfilled"&&a.scope.allowedZoneIds?.length&&we[ht]?.status==="rejected"&&ot++,Xe.status==="rejected"&&_.push(`${p.floors.find(R=>R.id===$)?.name??$} 场景读取失败`);const L=we[ht],O=new Set(ka(L?.status==="fulfilled"?L.value:[],$,a.scope).map(R=>R.id));if(Xe.status==="fulfilled")for(const R of Xe.value)R.floorId!==$||a.scope.allowedZoneIds?.length&&!R.actions.every(pe=>O.has(pe.deviceId))||ne.has(R.id)||ne.set(R.id,R)}),g=Array.from(ne.values()),k=N?Ko:T,ae=N?"":ze,f.clear();const He=[];Be.forEach((Xe,ht)=>{const $=we[ht];$?.status!=="fulfilled"&&(ve.add(Xe),_.push(`${p.floors.find(O=>O.id===Xe)?.name??Xe} 设备读取失败`));const L=$?.status==="fulfilled"?ka($.value,Xe,a.scope):[];f.set(Xe,L),He.push(...L)}),I=He,te=_.join("；"),(!b||!Be.includes(b))&&(b=h.defaultCreateFloorId);const it=F();K=[Go(it[0])],We=ge(),X=!1;for(const[Xe,ht]of qe)Be.includes(ht.scene.floorId)?je(Xe,ht.scene.floorId,Ve):qe.delete(Xe)}function je(Ve,Be,ze){const N=async U=>{const T=qe.get(U);if(Y||ze!==B||!T||T.scene.floorId!==Be)return;const we=++T.revision,_=()=>!Y&&ze===B&&qe.get(U)===T&&T.revision===we;try{const ne=await t.getControlBatch(U);if(!_())return;if(ne.batchId!==U)throw new Error("返回的回执批次不一致。");const He=vl(ne,T.scene),it=et.find(Xe=>Xe.batchId===U);it&&(it.status=He),ue?.batchId===U&&(ue=ne),He!=="pending"&&(qe.delete(U),[...qe.values()].some(Xe=>Xe.scene.floorId===Be)||(y.get(Be)?.(),y.delete(Be),u.delete(Be)))}catch(ne){if(!_())return;P=ne instanceof Error?ne.message:"回执读取失败。"}$e()};if(!y.has(Be)){const U=t.subscribeFloorEvents(Be,T=>{T.type==="control.receipt.updated"&&N(T.batchId)},()=>{u.delete(Be);for(const[T,we]of qe)we.scene.floorId===Be&&N(T)},()=>{!Y&&ze===B&&(u.add(Be),$e())});y.set(Be,U)}N(Ve)}await le();function $e(){if(is(e,$e)||r&&s.deferWhileComposing($e))return;const Ve=Ie.trim().toLowerCase(),Be=Ve?g.filter($=>`${$.name} ${$.description}`.toLowerCase().includes(Ve)):g,ze=k.rules.filter($=>Ld.has($.category)),N=oe==="all"?ze:oe==="cbm"?[]:ze.filter($=>$.category===oe),U=oe==="all"||oe==="cbm",T=D==="issues"?et.filter($=>$.status!=="verified"):et,we=Zo.find($=>$.id===H)??Zo[1],_=a.scope.canControlDevices,ne=a.scope.canEditScenes,He=a.scope.canEditSettings,it=a.scope.activeOverrides.find($=>$.module==="settings"&&$.status==="active");La(e,"scenes",{scrollContext:[ee,o],body:`
          <div class="pacom-workspace-tools">
            ${s.render({placement:"content",tree:p,session:a,scope:o,isOpen:r})}
            <div class="pacom-workspace-actions">
              ${ee==="rules"?He?it?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>':""}
              ${W?`<button type="button" class="pacom-badge ${ce.length>0?"pacom-badge--warning":"pacom-badge--online"}" style="border:0; cursor:pointer; height:26px; padding:0 10px;" data-toggle-overrides="1" title="安全优先级：人工覆盖 > 快捷场景 > 条件联动 > 排程与节能">
                ${ce.length>0?`人工覆盖中：${ce.length} 台 ${Ae("chevron-down",12)}`:`全部自动托管 ${Ae("check",12)}`}
              </button>`:""}
              <button type="button" class="pacom-btn ${de?"pacom-btn--primary":""}" data-toggle-cmdlog="1">执行日志（${et.length}）</button>
              ${ee==="manual"?`<button class="pacom-btn pacom-btn--primary" data-toggle-create="1" ${ne?"":"disabled"}>${fe?"收起表单":"+ 新建场景"}</button>`:ee==="schedule_oss"?'<button class="pacom-btn" data-go-settings="1">调整工作日历 →</button>':""}
            </div>
        ${G?`
            <div class="pacom-briefing-pop" style="width:380px;" role="dialog" aria-label="人工覆盖设备管理">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <div>
                  <strong role="heading" aria-level="2" style="font-size:14px;">人工覆盖中设备<span class="pacom-heading-count">（${ce.length}）</span></strong>
                  <div class="pacom-row-sub">自动排程与节能策略已暂停，释放后恢复托管</div>
                </div>
                <button type="button" class="pacom-drawer-close" data-toggle-overrides="1" aria-label="关闭">${Ae("x",16)}</button>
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
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${ee==="manual"}" data-scene-tab="manual">快捷场景${ot===0?`（${g.length}）`:ot<c.length?`（已读 ${g.length}）`:""}</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${ee==="schedule_oss"}" data-scene-tab="schedule_oss">排程与节能</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${ee==="rules"}" data-scene-tab="rules">条件联动（${ze.length+Fe.length}）</button>
          </nav>

        ${de?`
            <aside class="pacom-drawer-side" role="dialog" aria-label="策略指令执行流水">
              <div style="padding:14px 18px; border-bottom:var(--hw) solid var(--pacom-border-subtle); display:flex; justify-content:space-between; align-items:center; gap:8px;">
                <div>
                  <strong role="heading" aria-level="2" style="font-size:15px;">策略执行日志（Viewing Commands）</strong>
                  <div class="pacom-row-sub">自动排程、联动与场景下发的实时回读流水</div>
                </div>
                <button type="button" class="pacom-drawer-close" data-toggle-cmdlog="1" aria-label="关闭执行日志">${Ae("x",16)}</button>
              </div>
              <div style="padding:10px 18px; border-bottom:var(--hw) solid var(--pacom-border-subtle); display:flex; justify-content:space-between; align-items:center;">
                <div class="pacom-tabs" role="group" aria-label="场景日志筛选">
                  <button class="pacom-tab" aria-pressed="${D==="all"}" data-log-filter="all">全部（${et.length}）</button>
                  <button class="pacom-tab" aria-pressed="${D==="issues"}" data-log-filter="issues">异常与被覆盖</button>
                </div>
                <span class="pacom-row-sub">共 ${T.length} 条</span>
              </div>
              ${!W&&!T.length?'<p class="pacom-row-sub">本次访问尚无符合条件的执行记录。</p>':""}
              <div style="flex:1; overflow-y:auto; padding:12px 18px; display:flex; flex-direction:column; gap:8px;">
                ${T.map($=>`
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
          ${z?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${n(z)}</span></div>`:""}
          ${u.size?'<div class="pacom-alert-banner" role="status">场景回执连接已中断，重连后核对未完成的设备。</div>':""}
          ${te?`<div class="pacom-alert-banner" role="status">${n(te)} <button class="pacom-btn" data-retry-scenes>重新读取</button></div>`:""}
          ${P?`<div class="pacom-alert-banner">${n(P)}</div>`:""}

          ${ee==="manual"?`
              ${ue?`
                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <div style="display:flex; align-items:center; gap:8px;">
                        <h2 class="pacom-section-title">最近执行逐设备回执</h2>
                        <span class="pacom-badge pacom-badge--accent">批次 ${n(ue.batchId)}</span>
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
                            ${ue.receipts.map($=>`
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

              ${fe?(()=>{const $=F();return`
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
                              <select class="pacom-select" name="createFloorId" data-create-floor aria-label="目标楼层" ${X?"disabled":""}>
                                <option value="" disabled ${b?"":"selected"}>选择目标楼层</option>
                                ${c.map(L=>`<option value="${n(L)}" ${L===b?"selected":""}>${n(Fd(p,L))}</option>`).join("")}
                              </select>
                            </div>
                          </div>`:""}
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">场景名称与说明</span>
                          <span class="pacom-setting-desc">例如「实验区午休调光」「重要来访接待模式」</span>
                        </div>
                        <div class="pacom-setting-control" style="width:min(460px,100%); gap:8px;">
                          <input class="pacom-input" name="name" value="${n(xe)}" placeholder="场景名称" required />
                          <input class="pacom-input" name="description" value="${n(Pe)}" placeholder="联动效果说明" required />
                        </div>
                      </div>
                      <div class="pacom-setting-row" style="flex-direction:column; align-items:stretch; gap:8px;">
                        <div style="display:flex; justify-content:space-between; align-items:center;">
                          <span class="pacom-setting-title">联动动作列表（${K.length} 条）</span>
                          <button type="button" class="pacom-btn" data-add-draft-action="1" ${X||$.length===0?"disabled":""}>+ 添加动作行</button>
                        </div>
                        ${$.length===0?'<div class="pacom-info-banner">当前目标楼层暂无可控设备，无法添加场景动作。</div>':K.map((L,O)=>{const R=$.find(Se=>Se.id===L.deviceId)??$[0],pe=gr(R);return`
                            <div class="pacom-scene-action-fields">
                              <select class="pacom-select" name="draftDevice-${O}" data-draft-dev="${O}" aria-label="目标设备" ${X?"disabled":""}>
                                ${$.map(Se=>`<option value="${n(Se.id)}" ${Se.id===L.deviceId?"selected":""}>${n(Se.name)}</option>`).join("")}
                              </select>
                              <select class="pacom-select" name="draftCommand-${O}" data-draft-cmd="${O}" aria-label="执行指令" ${X?"disabled":""}>
                                ${pe.map(Se=>`<option value="${Se.value}" ${L.command===Se.value?"selected":""}>${n(Se.label)}</option>`).join("")}
                              </select>
                              <input class="pacom-input" name="draftTargetValue-${O}" data-draft-val="${O}" value="${n(L.targetValue)}" placeholder="目标值" aria-label="目标值" ${X?"disabled":""} />
                              <button type="button" class="pacom-btn pacom-btn--ghost" data-del-draft-action="${O}" ${K.length<=1?"disabled":""}>移除</button>
                            </div>`}).join("")}
                      </div>
                      <div class="pacom-setting-row" style="justify-content:flex-end;">
                        <button class="pacom-btn" type="button" data-toggle-create="1">取消</button>
                        <button class="pacom-btn pacom-btn--primary" type="submit" ${!ne||X||!b||$.length===0?"disabled":""}>保存场景</button>
                      </div>
                    </form>
                  </section>`})():""}

              <div class="pacom-table-toolbar" style="padding:0; border:0;">
                <input class="pacom-input" name="sceneSearch" style="max-width:300px;" data-scene-search placeholder="搜索快捷场景名称或说明…" value="${n(Ie)}" aria-label="搜索快捷场景" />
                <span class="pacom-row-sub">${ot?"已读取的场景":`共 ${Be.length} 个一键场景`}</span>
              </div>

              <div class="pacom-scene-grid">
                ${Be.length===0?`<div class="pacom-card" style="grid-column:1/-1;"><div class="pacom-empty-state"><strong>${ot?"当前范围的场景尚未读全":"暂无匹配场景"}</strong><span>可清空搜索条件或点击右上角新建快捷场景。</span></div></div>`:Be.map($=>{const L=Cd($),O=$.actions.slice(0,3).map(R=>{const pe=I.find(De=>De.id===R.deviceId)?.name.replace(/^东侧实验区\s*|^西侧办公区\s*/,"")??R.deviceId,Se=R.command==="lighting.dimming"?`亮度 ${R.targetValue}%`:R.command==="hvac.setpoint"?`设温 ${R.targetValue}°C`:R.targetValue?"开启":"关闭";return`<span class="pacom-badge pacom-badge--neutral">${n(pe)} → ${n(Se)}</span>`}).join("");return`
                            <section class="pacom-card" style="gap:10px;">
                              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                                <strong role="heading" aria-level="2" style="font-size:15px;">${n($.name)}</strong>
                                <div style="display:flex; gap:4px; flex-wrap:wrap;">
                                  ${L.map(R=>`<span class="pacom-badge pacom-badge--accent">${n(R)}</span>`).join("")}
                                  <span class="pacom-badge pacom-badge--neutral">${$.actions.length} 动作</span>
                                </div>
                              </div>
                              <p style="margin:0; font-size:13px; color:var(--pacom-text-secondary); line-height:20px;">${n($.description)}</p>
                              <div style="display:flex; gap:6px; flex-wrap:wrap;">${O}</div>
                              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle); margin-top:auto;">
                                <div class="pacom-row-sub">
                                  最近执行：${n($.lastExecutedAt?$.lastExecutedAt.slice(5,16).replace("T"," "):"尚未执行")}
                                </div>
                                <button class="pacom-btn pacom-btn--primary" data-exec-scene="${n($.id)}" ${_?"":"disabled"}>一键执行</button>
                              </div>
                            </section>`}).join("")}
              </div>`:ee==="schedule_oss"?W?`
                <div class="pacom-kpi-strip pacom-kpi-strip--3" role="region" aria-label="优化启停运行状态">
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">当前优化启停模式</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${we.title}</div>
                    <span class="pacom-kpi-delta">${we.estSaving}</span>
                  </div>
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">明日预测预启动时刻</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${we.predictedStart}</div>
                    <span class="pacom-kpi-delta">结合室外气象与热惯性动态计算</span>
                  </div>
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">本周累计节省运行工时</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${we.savedHours}</div>
                    <span class="pacom-kpi-delta">当前人工覆盖挂起：${ce.length} 台</span>
                  </div>
                </div>

                <section class="pacom-section">
                  <div class="pacom-section-head">
                    <h2 class="pacom-section-title">智能启停节能策略（OSS）</h2>
                    <span class="pacom-row-sub">作用于下方标记为「OSS 托管」的排程</span>
                  </div>
                  <div class="pacom-mode-grid">
                    ${Zo.map($=>`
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
                    <h2 class="pacom-section-title">${n(S)} 自动排程时间表</h2>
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
                          ${We.map($=>`
                              <tr>
                                <td>
                                  <div style="font-weight:500; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                    <span>${n($.name)}</span>
                                    ${$.ossManaged?'<span class="pacom-badge pacom-badge--accent">OSS 托管</span>':""}
                                  </div>
                                  <div class="pacom-row-sub">${n($.windowLabel)}</div>
                                </td>
                                <td>${qd($.startHour,$.endHour,$.enabled)}</td>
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
                      ${["all","lighting","hvac","alarm_rules","cbm"].map($=>{const L=$==="all"?"全部":ml[$]??$,O=$==="all"?ze.length+Fe.length:$==="cbm"?Fe.length:ze.filter(R=>R.category===$).length;return`
                            <button type="button" class="pacom-tab" aria-pressed="${oe===$}" data-rule-cat="${$}">
                              <span>${L}</span><span class="pacom-count-num">${O}</span>
                            </button>`}).join("")}
                    </div>
                  </div>
                  <div class="pacom-settings-card">
                    ${N.map($=>{const L=C===$.id;return`
                          <div class="pacom-setting-row" style="flex-direction:column; align-items:stretch; gap:10px;">
                            <div style="display:flex; align-items:center; justify-content:space-between; gap:16px; flex-wrap:wrap;">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">
                                  <span class="pacom-badge pacom-badge--accent">${n(ml[$.category]??$.category)}</span>
                                  <span>${n($.name)}</span>
                                  <span class="pacom-badge pacom-badge--neutral">v${$.version}</span>
                                </span>
                                <span class="pacom-setting-desc">${n($.summary)} ｜ 范围：${n($.scopeLabel)} ｜ 回执：${n($.receiptSummary??"暂无回执")}</span>
                              </div>
                              <div class="pacom-setting-control">
                                <button type="button" class="pacom-btn pacom-btn--ghost" data-expand-rule="${n($.id)}">${L?"收起逻辑":"查看逻辑"}</button>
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
                                  ${He?"":"disabled"}
                                >
                                  <span class="pacom-switch-thumb"></span>
                                </button>
                              </div>
                            </div>
                            ${L?`
                                <div class="pacom-control-box" style="gap:6px; font-size:12px;">
                                  ${W?`<div><strong>IF 触发条件：</strong>${$.category==="hvac"?"室外气象/室内 CO₂ 连续 10 分钟超出舒适基线":$.category==="lighting"?"功能区连续 15 分钟无人占用且照度 > 350 lx":"监测点连续 3 个心跳周期越限或断流"}</div>
                                  <div><strong>THEN 执行动作：</strong>自动下发边界内节能指令并等待网关逐设备回读（人工覆盖状态自动跳过）</div>`:`<div>${n($.summary)}</div>`}
                                  <div class="pacom-row-sub">作用范围：${n($.scopeLabel)} ｜ 当前版本：v${$.version} ｜ 最近同步：${n($.receiptSummary??"暂无回执")}</div>
                                </div>`:""}
                          </div>`}).join("")}
                    ${U?Fe.map($=>{const L=Math.min(100,Math.round($.runtimeHours/$.thresholdHours*100));return`
                                <div class="pacom-setting-row">
                                  <div class="pacom-setting-meta" style="gap:6px;">
                                    <span class="pacom-setting-title">
                                      <span class="pacom-badge pacom-badge--online">工时维保 CBM</span>
                                      <span>${n($.name)}</span>
                                      <span class="pacom-badge ${L>=90?"pacom-badge--warning":"pacom-badge--neutral"}">${$.runtimeHours} / ${$.thresholdHours} h（${L}%）</span>
                                    </span>
                                    <div class="pacom-progress-track" style="max-width:340px;">
                                      <div class="pacom-progress-fill" style="width:${L}%; background:${L>=90?"var(--pacom-status-warning)":"var(--pacom-status-online)"};"></div>
                                    </div>
                                    <span class="pacom-setting-desc">绑定设备：${n($.equipment)} ｜ 上次重置：${n($.lastReset)}</span>
                                  </div>
                                  <div class="pacom-setting-control">
                                    <span class="pacom-row-sub">${$.enabled?"监测中":"已停用"}</span>
                                    <button type="button" class="pacom-switch" role="switch" aria-checked="${$.enabled}" data-toggle-cbm="${n($.id)}" aria-label="切换 ${n($.name)}" ${He?"":"disabled"}>
                                      <span class="pacom-switch-thumb"></span>
                                    </button>
                                  </div>
                                </div>`}).join(""):""}
                  </div>
                </section>`}
        </div>
    `}),s.bind(e,{onToggle:()=>{r=!r,$e(),r&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{r=!1},onPick:$=>{o=$,r=!1,h=gl(p,$),v=h.projectId,c=h.scopeFloorIds,b=h.defaultCreateFloorId,S=h.scopeLabel,ue=null,W||(et.length=0),qe.clear(),te="",z="",P="",X=!0,$e(),le().then(()=>$e())}}),e.querySelectorAll("[data-scene-tab]").forEach($=>{$.addEventListener("click",()=>{ee=$.dataset.sceneTab??"manual",z="",$e()})}),e.querySelectorAll("[data-toggle-overrides]").forEach($=>{$.addEventListener("click",()=>{G=!G,$e()})}),e.querySelector("[data-release-all-overrides]")?.addEventListener("click",()=>{_&&(ce=[],z="已释放全部人工覆盖设备，自动节能策略已恢复托管。",$e())}),e.querySelectorAll("[data-release-one]").forEach($=>{$.addEventListener("click",()=>{if(!_)return;const L=$.dataset.releaseOne;ce=ce.filter(O=>O.id!==L),z="已恢复该设备的自动策略托管。",$e()})}),e.querySelectorAll("[data-toggle-cmdlog]").forEach($=>{$.addEventListener("click",()=>{de=!de,$e()})}),e.querySelectorAll("[data-log-filter]").forEach($=>{$.addEventListener("click",()=>{D=$.dataset.logFilter??"all",$e()})}),e.querySelector("[data-close-batch]")?.addEventListener("click",()=>{ue=null,$e()}),e.querySelector("[data-go-settings]")?.addEventListener("click",()=>{window.location.hash="#settings"}),e.querySelectorAll("[data-oss-mode]").forEach($=>{$.addEventListener("click",()=>{if(!_)return;const L=$.dataset.ossMode;if(!L)return;H=L;const O=Zo.find(R=>R.id===L);z=`已切换至「${O?.title??L}」模式（明日预测启动 ${O?.predictedStart??""}）。`,$e()})}),e.querySelectorAll("[data-toggle-schedule]").forEach($=>{$.addEventListener("click",()=>{if(!_)return;const L=$.dataset.toggleSchedule,O=We.find(R=>R.id===L);O&&(O.enabled=!O.enabled,z=`排程「${O.name}」已${O.enabled?"恢复启用":"临时暂停"}。`,$e())})}),e.querySelectorAll("[data-rule-cat]").forEach($=>{$.addEventListener("click",()=>{oe=$.dataset.ruleCat??"all",$e()})}),e.querySelectorAll("[data-expand-rule]").forEach($=>{$.addEventListener("click",()=>{const L=$.dataset.expandRule??null;C=C===L?null:L,$e()})}),e.querySelectorAll("[data-toggle-cbm]").forEach($=>{$.addEventListener("click",()=>{if(!He)return;const L=Fe.find(O=>O.id===$.dataset.toggleCbm);L&&(L.enabled=!L.enabled,z=`工时维保规则「${L.name}」已${L.enabled?"启用":"停用"}。`,$e())})}),e.querySelectorAll("[data-toggle-strategy-rule]").forEach($=>{$.addEventListener("click",async()=>{const L=v,O=B,R=$.dataset.toggleStrategyRule,pe=k.rules.find(Se=>Se.id===R&&Se.projectId===L);if(!(!He||!pe||X||ae!==L||o.level==="all-projects")){P="";try{if(await t.toggleRuntimeRule(pe.id,$.dataset.ruleNext==="true",pe.version),Y||O!==B)return;const Se=await t.getRuntimeSettings(L);if(Y||O!==B)return;if(Se.projectId!==L||Se.rules.some(De=>De.projectId!==L))throw new Error("返回的规则范围与当前项目不一致。");k=Se,z="条件联动规则已更新。"}catch(Se){if(Y||O!==B)return;P=Se instanceof Error?Se.message:String(Se)}$e()}})}),e.querySelectorAll("[data-toggle-create]").forEach($=>{$.addEventListener("click",()=>{!ne&&!fe||(fe=!fe,$e())})}),e.querySelector("[data-create-floor]")?.addEventListener("change",$=>{const L=$.currentTarget.value;if(c.includes(L)){b=L;const O=F();K=[Go(O[0])],P="",$e()}});const Xe=e.querySelector('[data-role="new-scene-form"]');Xe?.querySelector('input[name="name"]')?.addEventListener("input",$=>{xe=$.currentTarget.value}),Xe?.querySelector('input[name="description"]')?.addEventListener("input",$=>{Pe=$.currentTarget.value}),e.querySelector("[data-add-draft-action]")?.addEventListener("click",()=>{if(!ne||X)return;const $=F();K.push(Go($[0])),$e()}),e.querySelectorAll("[data-del-draft-action]").forEach($=>{$.addEventListener("click",()=>{if(!ne)return;const L=Number($.dataset.delDraftAction);K.length>1&&(K.splice(L,1),$e())})}),e.querySelectorAll("[data-draft-dev]").forEach($=>{$.addEventListener("change",()=>{if(!ne)return;const L=K[Number($.dataset.draftDev)];if(!L)return;L.deviceId=$.value;const O=F().find(R=>R.id===$.value);if(O&&!fl(O,L.command).ok){const R=Go(O);L.command=R.command,L.targetValue=R.targetValue}$e()})}),e.querySelectorAll("[data-draft-cmd]").forEach($=>{$.addEventListener("change",()=>{if(!ne)return;const L=K[Number($.dataset.draftCmd)];L&&(L.command=$.value)})}),e.querySelectorAll("[data-draft-val]").forEach($=>{$.addEventListener("change",()=>{if(!ne)return;const L=K[Number($.dataset.draftVal)];L&&(L.targetValue=$.value)})});const ht=e.querySelector("[data-scene-search]");Ba(ht,$=>{const L=$.currentTarget,O=L.selectionStart??L.value.length;Ie=L.value,$e();const R=e.querySelector("[data-scene-search]");R&&(R.focus(),R.setSelectionRange(O,O))}),e.querySelector("[data-retry-scenes]")?.addEventListener("click",()=>void le().then($e)),e.querySelectorAll("[data-exec-scene]").forEach($=>{$.addEventListener("click",async()=>{if(!_)return;P="";const L=g.find(R=>R.id===$.dataset.execScene),O=B;try{if(!L||X||ve.has(L.floorId)||$.disabled)return;$.disabled=!0;const R=await t.executeScene(L.id);if(Y||O!==B)return;const pe=vl(R,L);pe==="pending"&&(qe.set(R.batchId,{scene:L,revision:0}),je(R.batchId,L.floorId,O)),ue=R,L.lastExecutedAt=R.createdAt,et.unshift({id:`cmd-${Date.now()}`,batchId:ue.batchId,at:"刚刚",source:"快捷场景",device:L?.name??"快捷场景",action:`${ue.receipts.length} 台设备联动下发`,status:pe}),$e()}catch(R){if(Y||O!==B)return;P=R instanceof Error?R.message:String(R),$e()}})}),e.querySelector('[data-role="new-scene-form"]')?.addEventListener("submit",async $=>{if($.preventDefault(),!ne||X)return;const L=new FormData($.currentTarget);xe=String(L.get("name")??xe),Pe=String(L.get("description")??Pe),P="";const O=b,R=O?_d(p,O):"";if(!R||!O||!c.includes(O)){P="当前无可用的已授权项目或楼层，无法创建场景。",$e();return}const pe=F(),Se=[];for(let De=0;De<K.length;De++){const Oe=K[De];if(!Oe.deviceId){P=`第 ${De+1} 条动作未选择有效目标设备。`,$e();return}const ct=pe.find(me=>me.id===Oe.deviceId);if(!ct||ct.floorId&&ct.floorId!==O){P=`第 ${De+1} 条动作的目标设备不属于当前目标楼层，请重新选择。`,$e();return}const mt=fl(ct,Oe.command);if(!mt.ok){P=`第 ${De+1} 条动作指令与设备能力不匹配：${mt.error}`,$e();return}const ke=Md(Oe.command,Oe.targetValue);if(!ke.ok){P=`第 ${De+1} 条动作参数无效：${ke.error}`,$e();return}Se.push({deviceId:Oe.deviceId,command:Oe.command,targetValue:ke.value})}try{await t.createScene({projectId:R,floorId:O,name:xe,description:Pe,actions:Se}),xe="",Pe="",await le(),fe=!1,z=`快捷场景已保存（共绑定 ${Se.length} 条联动动作）。`,$e()}catch(De){P=De instanceof Error?De.message:String(De),$e()}})}$e();const Ge=()=>{Y||(Y=!0,window.removeEventListener("hashchange",Ge),B+=1,E())};return window.addEventListener("hashchange",Ge,{once:!0}),Ge}function Td(e){return`<section class="pacom-settings-card pacom-project-directory" aria-label="可访问项目">
    <h3 class="pacom-section-title">项目 <span>${e.projects.length}</span></h3>
    ${e.projects.map(t=>{const a=e.buildings.filter(o=>o.projectId===t.id);return`<button type="button" class="pacom-project-directory-row" data-global-space-pick="project:${n(t.id)}">
        <span><strong>${n(t.name)}</strong><small>${n([...new Set([t.province,t.city].filter(Boolean))].join(""))}</small></span>
        <span>${a.length} 栋可见楼宇 ${Ae("chevron-right",16)}</span></button>`}).join("")}
  </section>`}const bl={calendar:{label:"工作时间",icon:"calendar",subtitle:"配置工作日作息时段、夜间值守窗口、法定节假日跳过与特殊例外日期。"},energy_weather:{label:"能耗计费",icon:"zap",subtitle:"维护室外气象数据源、计费与能效面积、电价计费模式及区域电网碳排放因子。"},guardrails:{label:"控制参数",icon:"shield-check",subtitle:"设定空调温区安全限值、人工覆盖自动释放时长、指令回读超时及默认参数模板。"},notifications:{label:"消息通知",icon:"bell",subtitle:"管理每日晨间简报、夜间静默免打扰、按工作组分流推送及超时自动派单规则。"}};function uo(e,t){return e.length===0?'<div class="pacom-empty-state"><strong>暂无关联策略项</strong><span>当前分类下尚未绑定后台规则。</span></div>':e.map(a=>`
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
      </div>`).join("")}async function zd(e,t,a){let o="calendar",s=on();const r=Xn();let i=!1;const p=Na(await t.getSpatialTree(),a.scope);function h(D){return D.level!=="all-projects"&&p.projects.some(C=>C.id===D.projectId)?D.projectId:""}function v(D=""){return{projectId:D,calendar:{projectId:D,version:1,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:""},rules:[]}}function c(D){const C=p.projects.find(ot=>ot.id===D)?.name??"当前项目",P=p.buildings.filter(ot=>ot.projectId===D)[0],W=P?p.floors.find(ot=>ot.buildingId===P.id):void 0,ve=P?`${C} / ${P.name}`:C,qe=P&&W?`${P.name} ${W.name}`:ve;return[{id:"nr-1",groupName:"暖通运维组",scope:ve,severity:"严重与重要",channels:"短信 + 站内",enabled:!0},{id:"nr-2",groupName:"强电照明组",scope:qe,severity:"仅严重告警",channels:"站内 + 邮件",enabled:!0},{id:"nr-3",groupName:"园区物业值班组",scope:`${C}（全项目）`,severity:"全部告警",channels:"站内横幅",enabled:!0}]}let b=h(s),S="",g=0,k=!1,I="",f=v(""),u=f.calendar.workdayStart,y=f.calendar.workdayEnd,E=!0,B=[];const Y=[{id:"sd-1",date:"2026-11-28",label:"实验室周末科研加班",mode:"保持工作日工况"}];let X="flat";const ae=t.mode!=="demo",ee={weatherSource:"regional_station",billingArea:"34656.3",tariffYuan:"0.86",tariffPeak:"1.18",tariffFlat:"0.78",tariffValley:"0.36",carbonFactor:"0.5271"},H={minTemp:"20",maxTemp:"27",overrideAutoRelease:"4h",readbackTimeoutSec:"10"},oe={enabled:!0,delayMin:"15",defaultGroup:"暖通运维组",deduplicate:!0},ue={dailyDigest:!0,dailyDigestTime:"08:30",quietHours:!0};let Ie=c(b),fe="",xe="";async function Pe(D,C=!0){const z=++g;if(b=D,S="",k=!!D,I="",B=[],fe="",xe="",Ie=c(D),!D){f=v(""),u=f.calendar.workdayStart,y=f.calendar.workdayEnd,k=!1,de();return}C&&de();try{const P=await t.getRuntimeSettings(D);if(z!==g||b!==D)return;f={...P,projectId:D,calendar:{...P.calendar,projectId:D}},S=D,u=f.calendar.workdayStart,y=f.calendar.workdayEnd,k=!1,de()}catch(P){if(z!==g||b!==D)return;const W=ga(P);S="",f=v(""),k=!1,I=W.status==="forbidden"?"当前账号无权查看该项目运行设置（403）":`运行设置加载失败：${W.detail}`,de()}}function G(){return`
      <nav class="pacom-unified-rail" aria-label="运行设置菜单">
          ${["calendar","energy_weather","guardrails","notifications"].map(C=>{const z=bl[C];return`
                <button type="button" class="pacom-unified-item" aria-current="${o===C}" data-stab="${C}">
                  ${Ae(z.icon,16)}
                  <span>${z.label}</span>
                </button>`}).join("")}
      </nav>
    `}function de(){if(i&&r.deferWhileComposing(de))return;const D=!!b&&!k&&!I&&S===b&&f.projectId===b,C=a.scope.canEditSettings&&D,z=a.scope.activeOverrides.find(te=>te.module==="settings"&&te.status==="active"),P=p.projects.find(te=>te.id===b)?.name??"当前项目",W=D?f.rules.filter(te=>te.category==="weather_area"):[],ve=D?f.rules.filter(te=>te.category==="metering_carbon"):[],qe=D?f.rules.filter(te=>te.category==="templates"):[],ot=bl[o];La(e,"settings",{scrollContext:[o,b,s],menu:G(),status:k?'<span class="pacom-badge pacom-badge--neutral">正在加载…</span>':a.scope.canEditSettings?z?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>',body:`
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head">
                <h2 class="pacom-unified-title">${ot.label}</h2>
                <p class="pacom-unified-subtitle">${ot.subtitle}</p>
              </div>
              ${r.render({placement:"content",tree:p,session:a,scope:s,maxGranularity:"project",isOpen:i})}
              ${z?`<div class="pacom-banner pacom-banner--ok">
                      <div class="pacom-banner-text">
                        <span class="pacom-banner-title">临时提权生效中（运行设置 ｜ ${z.durationHours}h）</span>
                        <span class="pacom-banner-sub">审批人：${n(z.approvedBy)} ｜ 到期自动收回：${n(z.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${n(z.reason)}</span>
                      </div>
                    </div>`:""}
              ${fe?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${n(fe)}</span></div>`:""}
              ${I?`<div class="pacom-alert-banner">${n(I)}</div>`:""}
              ${xe?`<div class="pacom-alert-banner">${n(xe)}</div>`:""}

              ${b?o==="calendar"?`
                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">工作时间与夜间值守基准</h2>
                      <span class="pacom-badge pacom-badge--neutral">${D?`版本 v${f.calendar.version}`:k?"加载中…":"未就绪"}</span>
                    </div>
                    <div class="pacom-settings-card">
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">工作日上班 / 下班时间</span>
                          <span class="pacom-setting-desc">驱动「场景 → 排程与节能」早间预冷及公区照明启停；晚于 21:30 将自动提示交叠冲突</span>
                        </div>
                        <div class="pacom-setting-control">
                          <input class="pacom-input" name="calWorkdayStart" style="width:116px;" type="time" data-cal-start value="${n(u)}" aria-label="工作日上班时间" ${C?"":"disabled"} />
                          <span class="pacom-row-sub">至</span>
                          <input class="pacom-input" name="calWorkdayEnd" style="width:116px;" type="time" data-cal-end value="${n(y)}" aria-label="工作日下班时间" ${C?"":"disabled"} />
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
${ae?'<div class="pacom-row-sub">节假日与例外日期尚未接入。</div>':`                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">自动跳过中国法定节假日</span>
                          <span class="pacom-setting-desc">节假日期间自动挂起工作日早间启动排程，避免无人空转耗能</span>
                        </div>
                        <div class="pacom-setting-control">
                          <span class="pacom-row-sub">${E?"已开启":"已关闭"}</span>
                          <button type="button" class="pacom-switch" role="switch" aria-checked="${E}" data-toggle-holiday="1" aria-label="自动跳过法定节假日" ${C?"":"disabled"}>
                            <span class="pacom-switch-thumb"></span>
                          </button>
                        </div>
                      </div>
`}
                      <div class="pacom-setting-row" style="justify-content:flex-end;">
                        <button class="pacom-btn" data-preview-impact="1" ${D?"":"disabled"}>预览受影响规则</button>
                        <button class="pacom-btn pacom-btn--primary" data-save-cal="1" ${C?"":"disabled"}>保存并校验版本</button>
                      </div>
                    </div>
                  </section>

${ae?"":`                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">特殊例外日期（加班 / 接待覆盖默认日历）</h2>
                      <span class="pacom-row-sub">共 ${Y.length} 条</span>
                    </div>
                    <div class="pacom-settings-card">
                      ${Y.map(te=>`
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title"><span>${n(te.date)}</span><span class="pacom-badge pacom-badge--accent">${n(te.mode)}</span></span>
                              <span class="pacom-setting-desc">${n(te.label)}</span>
                            </div>
                            <button type="button" class="pacom-btn pacom-btn--ghost" data-del-sd="${n(te.id)}" ${C?"":"disabled"}>移除</button>
                          </div>`).join("")}
                      <form data-add-sd-form class="pacom-setting-row pacom-calendar-exception">
                        <input class="pacom-input" name="date" type="date" required ${C?"":"disabled"} />
                        <input class="pacom-input" name="label" placeholder="说明（如：重要接待日 / 实验加班）" required ${C?"":"disabled"} />
                        <select class="pacom-select" name="mode" ${C?"":"disabled"}>
                          <option value="保持工作日工况">保持工作日工况</option>
                          <option value="全天节能值守">全天节能值守</option>
                        </select>
                        <button class="pacom-btn" type="submit" ${C?"":"disabled"}>+ 添加例外</button>
                      </form>
                    </div>
                  </section>`}

                  ${B.length>0?`
                      <section class="pacom-section">
                        <div class="pacom-section-head">
                          <h2 class="pacom-section-title">受影响的定时与夜间规则预览</h2>
                          <span class="pacom-row-sub">共 ${B.length} 条</span>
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
                                ${B.map(te=>`
                                    <tr>
                                      <td>
                                        <div style="font-weight:450;">${n(te.ruleName)}</div>
                                        ${te.conflictWarning?`<div class="pacom-row-sub" style="color:var(--pacom-status-critical);">${n(te.conflictWarning)}</div>`:""}
                                      </td>
                                      <td>${n(te.beforeWindow)}</td>
                                      <td><strong>${n(te.afterWindow)}</strong></td>
                                      <td>
                                        <span class="pacom-badge ${te.conflictWarning?"pacom-badge--critical":"pacom-badge--accent"}">
                                          ${te.conflictWarning?"交叠警告":"自动跟随"}
                                        </span>
                                      </td>
                                    </tr>`).join("")}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </section>`:""}`:ae?`<section class="pacom-section"><p class="pacom-empty-state" role="status">${o==="energy_weather"?"计费、气象基准参数尚未接入。":o==="guardrails"?"控制保护参数尚未接入。":"通知路由尚未接入。"}</p>${o==="energy_weather"?uo([...W,...ve],C):o==="guardrails"?uo(qe,C):""}</section>`:o==="energy_weather"?`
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
                            <select class="pacom-select" name="energyWeatherSource" data-energy-field="weatherSource" aria-label="室外气象数据源" ${!C||ae?"disabled":""}>
                              <option value="regional_station" ${ee.weatherSource==="regional_station"?"selected":""}>区域气象站实况</option>
                              <option value="campus_sensor" ${ee.weatherSource==="campus_sensor"?"selected":""}>园区屋顶自建气象站</option>
                            </select>
                          </div>
                        </div>
                        <div class="pacom-setting-row">
                          <div class="pacom-setting-meta">
                            <span class="pacom-setting-title">${n(P)}计费与能效面积（m²）</span>
                            <span class="pacom-setting-desc">用于计算单位面积能耗（EUI，kWh/m²）</span>
                          </div>
                          <div class="pacom-setting-control">
                            <input class="pacom-input" name="energyBillingArea" style="width:150px;" type="number" step="0.1" data-energy-field="billingArea" value="${n(ee.billingArea)}" aria-label="计费面积" ${C?"":"disabled"} />
                          </div>
                        </div>
                        ${uo(W,C)}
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
                                <input class="pacom-input" name="energyTariffYuan" style="width:120px;" type="number" step="0.01" data-energy-field="tariffYuan" value="${n(ee.tariffYuan)}" aria-label="综合电价" ${C?"":"disabled"} />
                              </div>
                            </div>`:`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">峰 / 平 / 谷分时电价（元 / kWh）</span>
                                <span class="pacom-setting-desc">峰段 10:00–12:00 / 14:00–19:00 ｜ 谷段 00:00–08:00，同步支撑峰谷负荷测算</span>
                              </div>
                              <div class="pacom-setting-control" style="gap:6px;">
                                <span class="pacom-row-sub">峰</span><input class="pacom-input" name="energyTariffPeak" style="width:74px;" type="number" step="0.01" data-energy-field="tariffPeak" value="${n(ee.tariffPeak)}" aria-label="峰段电价" ${C?"":"disabled"} />
                                <span class="pacom-row-sub">平</span><input class="pacom-input" name="energyTariffFlat" style="width:74px;" type="number" step="0.01" data-energy-field="tariffFlat" value="${n(ee.tariffFlat)}" aria-label="平段电价" ${C?"":"disabled"} />
                                <span class="pacom-row-sub">谷</span><input class="pacom-input" name="energyTariffValley" style="width:74px;" type="number" step="0.01" data-energy-field="tariffValley" value="${n(ee.tariffValley)}" aria-label="谷段电价" ${C?"":"disabled"} />
                              </div>
                            </div>`}
                        <div class="pacom-setting-row">
                          <div class="pacom-setting-meta">
                            <span class="pacom-setting-title">区域电网碳排放因子</span>
                            <span class="pacom-setting-desc">按所选电网最新公布系数自动换算 kgCO₂e</span>
                          </div>
                          <div class="pacom-setting-control">
                            <select class="pacom-select" name="energyCarbonFactor" data-energy-field="carbonFactor" aria-label="电网碳排放因子" ${C?"":"disabled"}>
                              <option value="0.5271" ${ee.carbonFactor==="0.5271"?"selected":""}>南方电网 0.5271 kgCO₂/kWh</option>
                              <option value="0.5703" ${ee.carbonFactor==="0.5703"?"selected":""}>全国电网均值 0.5703 kgCO₂/kWh</option>
                            </select>
                          </div>
                        </div>
                        ${uo(ve,C)}
                        <div class="pacom-setting-row" style="justify-content:flex-end; gap:10px;">
                          ${ae?'<span class="pacom-row-sub">口径参数待后端持久化接口对接，当前只读</span>':""}
                          <button class="pacom-btn pacom-btn--primary" data-save-energy="1" ${!C||ae?"disabled":""}>保存口径参数</button>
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
                              <input class="pacom-input" name="guardMinTemp" style="width:72px;" type="number" data-guard-field="minTemp" value="${n(H.minTemp)}" aria-label="最低设定温度" ${C?"":"disabled"} />
                              <span class="pacom-row-sub">至</span>
                              <input class="pacom-input" name="guardMaxTemp" style="width:72px;" type="number" data-guard-field="maxTemp" value="${n(H.maxTemp)}" aria-label="最高设定温度" ${C?"":"disabled"} />
                              <span class="pacom-row-sub">°C</span>
                            </div>
                          </div>
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title">人工覆盖自动释放时长</span>
                              <span class="pacom-setting-desc">手动控设备进入「人工覆盖」后，到达时长自动交回自动策略，避免整周忘关</span>
                            </div>
                            <div class="pacom-setting-control">
                              <select class="pacom-select" name="guardOverrideAutoRelease" data-guard-field="overrideAutoRelease" aria-label="人工覆盖自动释放时长" ${C?"":"disabled"}>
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
                              <input class="pacom-input" name="guardReadbackTimeoutSec" style="width:90px;" type="number" min="3" max="60" data-guard-field="readbackTimeoutSec" value="${n(H.readbackTimeoutSec)}" aria-label="回读超时阈值" ${C?"":"disabled"} />
                              <span class="pacom-row-sub">秒</span>
                            </div>
                          </div>
                          <div class="pacom-setting-row" style="justify-content:flex-end; gap:10px;">
                            ${ae?'<span class="pacom-row-sub">保护参数待后端持久化接口对接，当前只读</span>':""}
                            <button class="pacom-btn pacom-btn--primary" data-save-guard="1" ${!C||ae?"disabled":""}>保存控制参数</button>
                          </div>
                        </div>
                      </section>

                      <section class="pacom-section">
                        <div class="pacom-section-head">
                          <h2 class="pacom-section-title">标准设备参数模板</h2>
                          <span class="pacom-row-sub">新设备入网时一键套用统一控制口径</span>
                        </div>
                        <div class="pacom-settings-card">
                          ${uo(qe,C)}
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
                              <input class="pacom-input" name="dailyDigestTime" style="width:116px;" type="time" data-digest-time value="${n(ue.dailyDigestTime)}" aria-label="每日简报发送时间" ${C?"":"disabled"} />
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${ue.dailyDigest}" data-notify-key="dailyDigest" aria-label="每日运行简报" ${C?"":"disabled"}>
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
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${ue.quietHours}" data-notify-key="quietHours" aria-label="夜间静默免打扰" ${C?"":"disabled"}>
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
                              <input class="pacom-input" name="autoWoDelayMin" style="width:72px;" type="number" data-auto-wo="delayMin" value="${n(oe.delayMin)}" aria-label="自动派单延迟分钟数" ${C?"":"disabled"} />
                              <span class="pacom-row-sub">分钟</span>
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${oe.enabled}" data-toggle-autowo="enabled" aria-label="开启严重告警自动转工单" ${C?"":"disabled"}>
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
                              <select class="pacom-select" name="autoWoDefaultGroup" data-auto-wo="defaultGroup" aria-label="默认处理组" ${C?"":"disabled"}>
                                <option value="暖通运维组" ${oe.defaultGroup==="暖通运维组"?"selected":""}>暖通运维组</option>
                                <option value="强电照明组" ${oe.defaultGroup==="强电照明组"?"selected":""}>强电照明组</option>
                                <option value="园区物业值班组" ${oe.defaultGroup==="园区物业值班组"?"selected":""}>园区物业值班组</option>
                              </select>
                              <span class="pacom-row-sub">防重</span>
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${oe.deduplicate}" data-toggle-autowo="deduplicate" aria-label="已有未结工单不重复建单" ${C?"":"disabled"}>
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
                                ${Ie.map(te=>`
                                    <tr>
                                      <td><strong>${n(te.groupName)}</strong></td>
                                      <td>${n(te.scope)}</td>
                                      <td><span class="pacom-badge pacom-badge--neutral">${n(te.severity)}</span></td>
                                      <td><span class="pacom-badge pacom-badge--accent">${n(te.channels)}</span></td>
                                      <td style="text-align:right;">
                                        <button type="button" class="pacom-switch" role="switch" aria-checked="${te.enabled}" data-toggle-nr="${n(te.id)}" aria-label="切换 ${n(te.groupName)} 通知规则" ${C?"":"disabled"}>
                                          <span class="pacom-switch-thumb"></span>
                                        </button>
                                      </td>
                                    </tr>`).join("")}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </section>`:p.projects.length?Td(p):'<p class="pacom-empty">暂无可访问的项目</p>'}
            </div>
          </div>`}),r.bind(e,{onToggle:()=>{i=!i,de(),i&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{i=!1},onPick:te=>{s=te,i=!1;const ce=h(te);if(ce!==b||!D){Pe(ce,!0);return}de()}}),e.querySelectorAll("[data-stab]").forEach(te=>{te.addEventListener("click",()=>{o=te.dataset.stab??"calendar",fe="",xe="",de()})}),e.querySelector("[data-toggle-holiday]")?.addEventListener("click",()=>{!C||ae||(E=!E,fe=`法定节假日自动跳过已${E?"开启":"关闭"}。`,de())}),e.querySelector("[data-add-sd-form]")?.addEventListener("submit",te=>{if(te.preventDefault(),!C||ae)return;const ce=new FormData(te.currentTarget);Y.push({id:`sd-${Date.now()}`,date:String(ce.get("date")??""),label:String(ce.get("label")??""),mode:String(ce.get("mode")??"保持工作日工况")}),fe="已添加特殊例外日期，当日自动覆盖默认节假日排程。",de()}),e.querySelectorAll("[data-del-sd]").forEach(te=>{te.addEventListener("click",()=>{if(!C||ae)return;const ce=Y.findIndex(et=>et.id===te.dataset.delSd);ce>=0&&Y.splice(ce,1),de()})}),e.querySelectorAll("[data-tariff-mode]").forEach(te=>{te.addEventListener("click",()=>{X=te.dataset.tariffMode??"flat",de()})}),e.querySelectorAll("[data-energy-field]").forEach(te=>{te.addEventListener("change",()=>{if(!C||ae)return;const ce=te.dataset.energyField;ce&&(ee[ce]=te.value)})}),e.querySelector("[data-save-energy]")?.addEventListener("click",()=>{!C||ae||(fe=X==="flat"?`能耗计费与气象口径已保存（面积 ${ee.billingArea} m² ｜ 综合电价 ¥${ee.tariffYuan}/kWh ｜ 因子 ${ee.carbonFactor}）。`:`峰平谷分时电价已保存（峰 ¥${ee.tariffPeak} / 平 ¥${ee.tariffFlat} / 谷 ¥${ee.tariffValley}）。`,de())}),e.querySelectorAll("[data-guard-field]").forEach(te=>{te.addEventListener("change",()=>{if(!C||ae)return;const ce=te.dataset.guardField;ce&&(H[ce]=te.value)})}),e.querySelector("[data-save-guard]")?.addEventListener("click",()=>{!C||ae||(fe=`控制保护参数已保存（温区 ${H.minTemp}–${H.maxTemp}°C ｜ 超时 ${H.readbackTimeoutSec}s）。`,de())}),e.querySelectorAll("[data-auto-wo]").forEach(te=>{te.addEventListener("change",()=>{if(!C)return;const ce=te.dataset.autoWo;ce&&(oe[ce]=te.value),fe="超时自动派单配置已更新。",de()})}),e.querySelectorAll("[data-toggle-autowo]").forEach(te=>{te.addEventListener("click",()=>{if(!C)return;const ce=te.dataset.toggleAutowo;ce&&(oe[ce]=!oe[ce],fe="自动派单保护策略已更新。",de())})}),e.querySelector("[data-digest-time]")?.addEventListener("change",te=>{C&&(ue.dailyDigestTime=te.currentTarget.value,fe=`每日晨间简报发送时刻已更新为 ${ue.dailyDigestTime}。`,de())}),e.querySelectorAll("[data-notify-key]").forEach(te=>{te.addEventListener("click",()=>{if(!C)return;const ce=te.dataset.notifyKey;ce&&(ue[ce]=!ue[ce],fe="消息通知偏好已更新。",de())})}),e.querySelectorAll("[data-toggle-nr]").forEach(te=>{te.addEventListener("click",()=>{if(!C)return;const ce=Ie.find(et=>et.id===te.dataset.toggleNr);ce&&(ce.enabled=!ce.enabled,fe=`工作组「${ce.groupName}」的分流推送规则已${ce.enabled?"启用":"停用"}。`,de())})}),e.querySelector("[data-cal-start]")?.addEventListener("change",te=>{C&&(u=te.currentTarget.value)}),e.querySelector("[data-cal-end]")?.addEventListener("change",te=>{C&&(y=te.currentTarget.value)}),e.querySelector("[data-preview-impact]")?.addEventListener("click",async()=>{if(!D||!b)return;const te=g,ce=b;xe="";try{const et=await t.previewCalendarImpact(ce,u,y);if(te!==g||b!==ce)return;B=et,de()}catch(et){if(te!==g||b!==ce)return;xe=et instanceof Error?et.message:String(et),de()}}),e.querySelector("[data-save-cal]")?.addEventListener("click",async()=>{if(!C||!b||S!==b||f.projectId!==b)return;const te=g,ce=b,et=f.calendar.version;xe="";try{const Fe=await t.saveWorkCalendar(ce,u,y,et);if(te!==g||b!==ce)return;f={...f,calendar:{...Fe,projectId:ce}},u=Fe.workdayStart,y=Fe.workdayEnd,fe=`工作时间配置已保存至 v${Fe.version}（工作日 ${Fe.workdayStart}–${Fe.workdayEnd}）`,B=[],de()}catch(Fe){if(te!==g||b!==ce)return;xe=Fe instanceof Error?Fe.message:String(Fe),de()}}),e.querySelectorAll("[data-toggle-rule]").forEach(te=>{te.addEventListener("click",async()=>{if(!C||!b||S!==b||f.projectId!==b)return;const ce=te.dataset.toggleRule,et=f.rules.find(F=>F.id===ce);if(!et)return;const Fe=g,K=b;xe="";try{if(await t.toggleRuntimeRule(ce,te.dataset.ruleNext==="true",et.version),Fe!==g||b!==K)return;const F=await t.getRuntimeSettings(K);if(Fe!==g||b!==K)return;f={...F,projectId:K,calendar:{...F.calendar,projectId:K}},S=K,fe="策略状态与版本回执已更新。",de()}catch(F){if(Fe!==g||b!==K)return;xe=F instanceof Error?F.message:String(F),de()}})})}await Pe(b,!1)}const hl="pacom.web.sidebar.collapsed",Rd=`<svg class="pacom-logo-wordmark" role="img" aria-label="PACOM" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 50">
  <path fill="var(--pacom-brand)" d="M45,17C45,7.61,37.39,0,28,0H0l5,10h23c3.87,0,7,3.13,7,7s-3.13,7-7,7H0v26h10v-16h18c9.39,0,17-7.61,17-17Z"/>
  <polygon fill="var(--pacom-brand)" points="32.25 50 43.66 50 59.75 20.75 75.84 50 87.25 50 59.75 0 32.25 50"/>
  <polygon fill="var(--pacom-brand)" points="208.59 0 192.5 29.25 176.41 0 165 0 192.5 50 210 18.18 210 50 220 50 220 0 208.59 0"/>
  <path fill="var(--pacom-brand)" d="M146.75,0c-13.81,0-25,11.19-25,25s11.19,25,25,25,25-11.19,25-25S160.56,0,146.75,0ZM146.75,40c-8.28,0-15-6.72-15-15s6.72-15,15-15,15,6.72,15,15-6.72,15-15,15Z"/>
  <path fill="var(--pacom-brand)" d="M105.25,40c-8.28,0-15-6.72-15-15s6.72-15,15-15c6.06,0,11.44,2.36,14.81,6.01,1.16-3.28,2.94-6.26,5.19-8.82-5.15-4.45-12.21-7.19-20-7.19-13.81,0-25,11.19-25,25s11.19,25,25,25c7.79,0,14.85-2.74,20-7.19-2.25-2.56-4.03-5.54-5.19-8.82-3.37,3.65-8.75,6.01-14.81,6.01Z"/>
</svg>`,Rs=[{id:"home",label:xa.home,icon:"building-2"},{id:"analysis",label:xa.analysis,icon:"chart-column"},{id:"alarms",label:xa.alarms,icon:"triangle-alert"},{id:"scenes",label:xa.scenes,icon:"sparkles"},{id:"settings",label:xa.settings,icon:"settings-2"},{id:"deployment",label:xa.deployment,icon:"network"}];function Ps(){const e=window.location.hash.replace(/^#\/?/,"").split("?")[0]??"";return Object.hasOwn(xa,e)?e:"home"}function Nt(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}const Sn=new WeakMap;function Ud(e){Sn.get(e)?.()}async function Vd(e,t,a,o,s,r){Sn.get(e)?.(),e.classList.remove("bare-login");const{adapter:i,clear:p}=Ur(t);let h=a;const v=new Map;let c=Ps(),b=oa.persistent.getItem(hl)==="1";const S=/Mac|iPhone|iPad/.test(navigator.platform)?"⌘K":"Ctrl K",g=window.matchMedia("(max-width: 850px)");let k=!1,I=!1,f=!1,u="",y=!1,E=!1,B=!1;Sn.set(e,()=>{B=!0,p(),Sn.delete(e)});function Y(L){return h.orgId||h.orgName?[{id:h.orgId??"org-current",name:h.orgName??"当前机构",projectCount:L}]:h.scope.deploymentAccess==="project-directory"||L===0&&h.scope.allowedProjectIds.length===0?[]:[{id:"org-current",name:"当前机构",projectCount:L}]}const X=()=>h.scope.deploymentAccess==="project-directory";let ae=!X()&&i.listOrganizations?await i.listOrganizations().catch(()=>Y(h.scope.allowedProjectIds.length)):Y(h.scope.allowedProjectIds.length);if(B)return;let ee=i.getActiveOrganizationId?.()||ae[0]?.id||"",H="",oe=!1,ue=null,Ie=0,fe={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]};function xe(L){return h.scope.visibleModules.includes(L)}function Pe(){if(xe(c))return;const L=Rs.find(O=>xe(O.id));if(!L&&!xe("account"))throw new Error("当前账号没有可访问的工作区。");c=L?.id??"account",history.replaceState(null,"","#"+c)}Pe();function G(){return ae.find(L=>L.id===ee)??ae[0]??{id:h.orgId??"",name:h.orgName??"暂无机构信息",projectCount:0}}function de(L){if(i.mode==="demo"&&L.id==="org-gzlab")return'<span class="pacom-org-mark" aria-hidden="true"><img src="./media/gzlab-mark.svg" alt="" /></span>';const O=L.name.slice(0,1)||"机";return`<span class="pacom-pop-avatar" style="width:24px; height:24px; font-size:12px; border-radius:6px;" aria-hidden="true">${Nt(O)}</span>`}async function D(L,O=C){if(!X()&&i.listOrganizations){const R=await i.listOrganizations().catch(()=>Y(L??h.scope.allowedProjectIds.length));if(O!==C||E||B)return;ae=R,ee=i.getActiveOrganizationId?.()||ae[0]?.id||""}else ae=Y(L??h.scope.allowedProjectIds.length),ee=ae[0]?.id??""}let C=0,z="loading",P=[],W=[],ve=new Map;async function qe(){if(E||B)return;const L=++C;z="loading";let O=!1;const R=pe=>pe.catch(()=>(O=!0,[]));P=[],W=[],ve=new Map,fe={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]};try{const pe=Na(await i.getSpatialTree(),h.scope);if(L!==C)return;const Se=new Map(pe.projects.map(ft=>[ft.id,ft.name])),De=new Map(pe.buildings.map(ft=>[ft.id,[Se.get(ft.projectId),ft.name].join(" / ")]));if(X()){const ft=(yt,Jt,Ot,Kt,Ft)=>({id:yt,title:Jt,category:Ot,hash:"#deployment?sec="+Kt+"&scope="+encodeURIComponent(Ft)});W=[...pe.projects.map(yt=>ft(yt.id,yt.name,"项目","projects","project:"+yt.id)),...pe.buildings.map(yt=>ft(yt.id,De.get(yt.id),"楼宇","buildings","building:"+yt.projectId+":"+yt.id)),...pe.floors.map(yt=>{const Jt=pe.buildings.find(Ot=>Ot.id===yt.buildingId);return ft(yt.id,De.get(Jt.id)+" / "+yt.name,"楼层","floors","floor:"+Jt.projectId+":"+Jt.id+":"+yt.id)})];return}W=[...pe.projects.map(ft=>({id:ft.id,title:ft.name,category:"项目",hash:"#home?project="+encodeURIComponent(ft.id)})),...pe.buildings.map(ft=>({id:ft.id,title:De.get(ft.id),category:"楼宇",hash:"#home?building="+encodeURIComponent(ft.id)})),...pe.floors.map(ft=>({id:ft.id,title:[De.get(ft.buildingId),ft.name].join(" / "),category:"楼层",hash:"#home?floor="+encodeURIComponent(ft.id)}))],ce(),await D(pe.projects.length,L);const Oe=[],ct=[],mt=[],ke=[],me=new Map,Re=[];for(let ft=0;ft<pe.floors.length;ft+=6){if(L!==C)return;await Promise.all(pe.floors.slice(ft,ft+6).map(async yt=>{const[Jt,Ot,Kt,Ft]=await Promise.all([R(i.getFloorDevices(yt.id)),xe("alarms")?R(i.listAlarms(yt.id)):[],xe("alarms")?R(i.listWorkOrders(yt.id)):[],xe("scenes")?R(i.listScenes(yt.id)):[]]),Ut=pe.buildings.find(Rt=>Rt.id===yt.buildingId),Qt=[pe.projects.find(Rt=>Rt.id===Ut?.projectId)?.name,Ut?.name,yt.name].filter(Boolean).join(" / ");if(xe("deployment")){const Rt="#deployment?sec=floors&floor="+encodeURIComponent(yt.id);yt.plan&&Re.push({id:yt.id,title:Qt+" · 楼层图",category:"图纸",hash:Rt});for(const Vt of i.listFloorDocs?await R(i.listFloorDocs(yt.id)):[])Re.push({id:Vt.id,title:Qt+" · "+Vt.name,category:Vt.category,hash:Rt+"&tab=docs"})}for(const Rt of Jt)Rt.floorId===yt.id&&(!h.scope.allowedZoneIds?.length||h.scope.allowedZoneIds.includes(Rt.logicalZoneId??""))&&(Oe.push(Rt),me.set(Rt.id,Qt));const Ia=ti(yt.id,h.scope,Jt,Ot,Kt);ct.push(...Ia.alarms),mt.push(...Ia.orders);const qa=new Set(Oe.map(Rt=>Rt.id));ke.push(...Ft.filter(Rt=>Rt.floorId===yt.id&&(!h.scope.allowedZoneIds?.length||Rt.actions.every(Vt=>qa.has(Vt.deviceId)))))}))}if(L!==C)return;P=Re.sort((ft,yt)=>ft.title.localeCompare(yt.title,"zh-CN",{numeric:!0})),ve=me,fe={devices:Oe,zones:pe.zones,alarms:ct,workOrders:mt,scenes:ke},Ie=ct.filter(ft=>ft.status==="active").length,U()}catch{O=!0}finally{L===C&&(z=O?"partial":"ready",ce())}}function ot(){const L=Rs.filter(R=>xe(R.id));let O=!1;return L.map(R=>`
        ${(R.id==="settings"||R.id==="deployment")&&!O?(O=!0,'<div class="pacom-nav-group-title">配置</div>'):""}
        <a class="pacom-nav-item" href="#${R.id}" data-route="${R.id}" aria-current="${c===R.id?"page":"false"}" aria-label="${R.label}" title="${R.label}">
          ${Ae(R.icon,16,"pacom-nav-icon")}
          <span class="pacom-nav-label">${R.label}</span>
          ${R.id==="alarms"&&Ie>0?`<span class="pacom-nav-count" title="待处理告警 ${Ie} 条">${Ie}</span>`:""}
        </a>`).join("")}function te(){const L=H.trim().toLowerCase(),O=Rs.filter(me=>xe(me.id)),R=L?O.filter(me=>me.label.toLowerCase().includes(L)).slice(0,4):O,pe=L?fe.devices.filter(me=>`${me.name} ${me.id} ${me.category} ${ve.get(me.id)??""}`.toLowerCase().includes(L)).slice(0,5):fe.devices.slice(0,3),Se=L?fe.zones.filter(me=>me.name.toLowerCase().includes(L)).slice(0,3):[],De=xe("alarms")?L?fe.alarms.filter(me=>`${me.title} ${me.message} ${me.id}`.toLowerCase().includes(L)).slice(0,4):fe.alarms.filter(me=>me.status==="active").slice(0,2):[],Oe=xe("alarms")?L?fe.workOrders.filter(me=>`${me.title} ${me.id}`.toLowerCase().includes(L)).slice(0,3):[]:[],ct=xe("scenes")?L?fe.scenes.filter(me=>`${me.name} ${me.description}`.toLowerCase().includes(L)).slice(0,3):[]:[],mt=xe("deployment")?L?P.filter(me=>`${me.title} ${me.category}`.toLowerCase().includes(L)).slice(0,4):P.slice(0,2):[],ke=[];if(L){const me=L.split(/\s+/),Re=W.filter(ft=>me.every(yt=>ft.title.toLowerCase().includes(yt))).slice(0,6);Re.length&&ke.push('<div class="pacom-search-group">项目、楼宇与楼层</div>'+Re.map(ft=>`<button type="button" class="pacom-search-hit" data-search-hash="${Nt(ft.hash)}"><span>${Nt(ft.title)}</span><span class="pacom-badge pacom-badge--neutral">${ft.category}</span></button>`).join(""))}return pe.length&&ke.push(`<div class="pacom-search-group">${L?"设备（首页）":"常用设备直达"}</div>`+pe.map(me=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?floor=${encodeURIComponent(me.floorId)}&amp;device=${encodeURIComponent(me.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Nt(me.name)}<small class="pacom-row-sub" style="display:block">${Nt(ve.get(me.id)??"")}</small></span><span class="pacom-badge ${me.connectivity==="online"?"pacom-badge--online":"pacom-badge--critical"}">${me.connectivity==="online"?"在线":"离线"}</span></button>`).join("")),Se.length&&ke.push('<div class="pacom-search-group">功能区</div>'+Se.map(me=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?floor=${encodeURIComponent(me.floorId)}&amp;zone=${encodeURIComponent(me.id)}"><span>${Nt(me.name)}</span><span class="pacom-badge pacom-badge--neutral">区域</span></button>`).join("")),De.length&&ke.push(`<div class="pacom-search-group">${L?"告警":"待处理告警"}</div>`+De.map(me=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?alarm=${encodeURIComponent(me.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Nt(me.title)}</span><span class="pacom-badge pacom-badge--warning">${me.status==="active"?"待处理":"已确认"}</span></button>`).join("")),Oe.length&&ke.push('<div class="pacom-search-group">运维工单</div>'+Oe.map(me=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?wo=${encodeURIComponent(me.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Nt(me.title)}</span><span class="pacom-badge pacom-badge--accent">工单</span></button>`).join("")),ct.length&&ke.push('<div class="pacom-search-group">场景</div>'+ct.map(me=>`<button type="button" class="pacom-search-hit" data-search-hash="#scenes"><span>${Nt(me.name)}</span><span class="pacom-badge pacom-badge--neutral">场景</span></button>`).join("")),mt.length&&ke.push('<div class="pacom-search-group">图纸与工程文档</div>'+mt.map(me=>`<button type="button" class="pacom-search-hit" data-search-hash="${me.hash}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Nt(me.title)}</span><span class="pacom-badge pacom-badge--neutral">${Nt(me.category)}</span></button>`).join("")),R.length&&ke.push('<div class="pacom-search-group">工作区</div>'+R.map(me=>`<button type="button" class="pacom-search-hit" data-search-hash="#${me.id}"><span style="display:inline-flex; align-items:center; gap:8px;">${Ae(me.icon,14)}${Nt(me.label)}</span><span class="pacom-badge pacom-badge--neutral">前往</span></button>`).join("")),z!=="ready"&&ke.push(`<div class="pacom-nav-empty" role="status">${z==="loading"?"正在读取可访问的对象…":"部分搜索数据未能读取，仅显示已取得的结果。"}</div>`),ke.length?ke.join(""):`<div class="pacom-nav-empty">未找到与「${Nt(H)}」匹配的设备、区域、告警、工单或图纸</div>`}function ce(){const L=e.querySelector('[data-role="cmd-body"]');if(!oe||!L)return;const O=document.activeElement,R=O&&L.contains(O)?O.dataset.searchHash:void 0;L.innerHTML=te(),et(L),R&&(L.querySelector(`[data-search-hash="${CSS.escape(R)}"]`)??e.querySelector("[data-role=cmd-input]"))?.focus({preventScroll:!0})}function et(L){L.querySelectorAll("[data-search-hash]").forEach(O=>{O.addEventListener("click",()=>{const R=O.dataset.searchHash||"#home";oe=!1,H="",F(),k=!1,window.location.hash===R?(c=Ps(),ne(!0)):window.location.hash=R})})}function Fe(){oe=!1,F();const L=g.matches&&!k?"mobile-menu-btn":"open-cmd";(ue?.isConnected?ue:e.querySelector(`[data-role="${L}"]`))?.focus(),ue=null}function K(){const L=document.activeElement;ue=L instanceof HTMLElement&&L!==document.body?L:null,I=!1,T(),oe=!0,F()}function F(){if(e.querySelector('[data-role="cmd-scrim"]')?.remove(),!oe)return;const L=document.createElement("div");L.className="pacom-cmd-scrim",L.dataset.role="cmd-scrim",L.innerHTML=`
      <div class="pacom-cmd-modal" role="dialog" aria-modal="true" aria-label="全局快速搜索">
        <div class="pacom-cmd-head">
          ${Ae("search",16)}
          <input class="pacom-cmd-input" name="cmdSearch" data-role="cmd-input" type="search" placeholder="搜索设备、空间、告警、工单、图纸或工作区…" value="${Nt(H)}" autocomplete="off" />
          <kbd class="pacom-kbd">Esc</kbd>
        </div>
        <div class="pacom-cmd-body" data-role="cmd-body">
          ${te()}
        </div>
      </div>
    `,e.appendChild(L),L.addEventListener("click",pe=>{pe.target===L&&Fe()});const O=L.querySelector('[data-role="cmd-input"]'),R=L.querySelector('[data-role="cmd-body"]');R&&et(R),L.addEventListener("keydown",pe=>{if(pe.isComposing||pe.keyCode===229)return;const Se=Array.from(L.querySelectorAll("[data-search-hash]")),De=Se.indexOf(document.activeElement);if(Se.length&&(pe.key==="ArrowDown"||pe.key==="ArrowUp"))pe.preventDefault(),Se[pe.key==="ArrowDown"?(De+1)%Se.length:De<=0?Se.length-1:De-1]?.focus();else if(pe.key==="Tab"){const Oe=Se.at(-1)??O;pe.shiftKey&&document.activeElement===O?(pe.preventDefault(),Oe?.focus()):!pe.shiftKey&&document.activeElement===Oe&&(pe.preventDefault(),O?.focus())}}),O?.focus(),O?.addEventListener("input",pe=>{H=pe.currentTarget.value,ce()})}function ge(){return!X()&&h.role==="org_admin"&&!!i.createOrganization}function We(){if(!I)return"";const L=h.displayName.slice(0,1)||"U",O=ge();return`
      <div class="pacom-org-popover ${b?"is-collapsed-anchor":""}" role="menu" aria-label="机构与账户" data-role="org-popover">
        <div class="pacom-pop-section-label">切换机构</div>
        ${u?`<div class="pacom-alert-banner" role="alert" data-role="org-action-error" style="margin:6px 8px; padding:6px 8px; font-size:12px;">${Nt(u)}</div>`:""}
        ${ae.length===0?'<div class="pacom-row-sub" style="padding:8px 10px;">当前会话未返回机构信息</div>':ae.map(R=>{const pe=R.id===ee;return`
                  <button type="button" class="pacom-pop-item pacom-pop-item--tall" role="menuitemradio" aria-checked="${pe}" data-pop-org="${Nt(R.id)}" ${y?"disabled":""}>
                    ${de(R)}
                    <span class="pacom-pop-text">
                      <b>${Nt(R.name)}</b>
                      <small>${R.projectCount>0?`${R.projectCount} 个项目`:"暂无项目"}</small>
                    </span>
                    ${pe?Ae("check",16,"pacom-pop-check"):""}
                  </button>`}).join("")}
        ${O?f?`
                <form data-create-org-form="1" style="padding:6px 8px; display:flex; gap:6px; align-items:center;">
                  <input class="pacom-input" name="orgName" placeholder="输入机构名称" style="height:30px; font-size:13px; flex:1; min-width:0;" required />
                  <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${y?"disabled":""}>创建</button>
                </form>`:`
                <button type="button" class="pacom-pop-item" role="menuitem" data-pop-act="toggle-new-org">
                  <span class="pacom-pop-icon" aria-hidden="true">${Ae("plus",16)}</span>
                  <span class="pacom-pop-text">新建机构</span>
                </button>`:""}

        <button type="button" class="pacom-pop-item" role="menuitem" data-pop-act="go-account">
          <span class="pacom-pop-icon" aria-hidden="true">${Ae("settings",16)}</span>
          <span class="pacom-pop-text">机构与权限</span>
        </button>

        <hr class="pacom-pop-hr" />

        <button type="button" class="pacom-pop-item pacom-pop-item--tall" role="menuitem" data-pop-act="go-account">
          <span class="pacom-pop-avatar" aria-hidden="true">${Nt(L)}</span>
          <span class="pacom-pop-text">
            <b>${Nt(h.displayName)}</b>
            <small>${Nt(h.roleLabel)}</small>
          </span>
        </button>

        <hr class="pacom-pop-hr" />

        <button type="button" class="pacom-pop-item pacom-pop-item--danger" role="menuitem" data-pop-act="logout">
          <span class="pacom-pop-icon" aria-hidden="true">${Ae("log-out",16)}</span>
          <span class="pacom-pop-text">退出登录</span>
        </button>
      </div>
    `}let le=null,je=0,$e=null;function Ge(){const L=e.querySelector(".pacom-skip-to-content");L&&(L.hidden=!$e);const O=g.matches&&$e?e.querySelector(".pacom-mobile-bar"):$e;r?.(O)}function Ve(L){L.target instanceof HTMLElement&&($e=L.target,Ge())}function Be(){je++,$e=null,Ge(),le?.(),le=null}async function ze(L){Be(),c!=="deployment"&&v.clear();const O=je,R=new Proxy(i,{get(Se,De){const Oe=Reflect.get(Se,De);if(typeof Oe!="function")return Oe;const ct=()=>{if(O!==je)throw new DOMException("工作区已关闭","AbortError")};return(...mt)=>{ct();const ke=Oe.apply(Se,mt);return ke instanceof Promise?ke.then(me=>(ct(),me)):ke}}}),pe=Se=>{O===je?le=Se??null:Se?.()};Pe(),document.title=`${xa[c]} ｜ PACOM Station`;try{switch(c){case"home":pe(await Ed(L,R,h));return;case"analysis":await fc(L,R,h);return;case"alarms":await ac(L,R,h);return;case"scenes":pe(await Dd(L,R,h));return;case"settings":await zd(L,R,h);return;case"deployment":pe(await wd(L,R,h,G().name,Se=>{O!==je||B||E||(h=Se,s?.(Se),U(),qe())},v));return;case"account":await Yr(L,R,h,Se=>{O===je&&(h=Se,s?.(Se),U(),T())},N);return}}catch(Se){if(O===je)throw Se}}async function N(){I=!1,k=!1,oe=!1,qi(),$();try{await i.logout()}finally{window.location.hash="#login",o()}}function U(){const L=e.querySelector('[data-role="nav-list"]');if(!L)return;const O=document.activeElement,R=O instanceof HTMLElement&&L.contains(O)?O.dataset.route:void 0;L.innerHTML=ot(),R&&L.querySelector(`[data-route="${CSS.escape(R)}"]`)?.focus({preventScroll:!0})}function T(){e.querySelector('[data-role="org-popover"]')?.remove();const L=e.querySelector('[data-role="org-menu-btn"]');if(L&&L.setAttribute("aria-expanded",String(I)),!I)return;const O=document.createElement("div");O.innerHTML=We().trim();const R=O.firstElementChild;R&&(e.appendChild(R),_())}async function we(L){if(!i.switchOrganization||y)return;y=!0,u="";const O=on();let R=!1;E=!0,v.clear(),s?.(null),C++,Be(),p(),I=!1,oe=!1,Ie=0,P=[],W=[],ve.clear(),fe={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]},qi();const pe=(De,Oe=!1)=>{B||(e.innerHTML=`<main class="pacom-shell" aria-label="切换机构"><p role="status">${Nt(De)}</p>${Oe?'<button class="pacom-btn" data-retry-session>重新读取机构权限</button><button class="pacom-btn" data-exit-session>退出登录</button>':""}</main>`,e.querySelector("[data-retry-session]")?.addEventListener("click",()=>void Se()),e.querySelector("[data-exit-session]")?.addEventListener("click",()=>void N()))},Se=async()=>{pe("正在确认机构和访问范围…");try{const De=await i.getSession();if(B)return;if(!De){$(),window.location.hash="#login",o();return}if(R&&(De.orgId??(i.mode==="demo"?i.getActiveOrganizationId?.():""))!==L)throw new Error("会话尚未确认目标机构，请重新读取。");const[Oe,ct]=await Promise.all([i.getSpatialTree(),i.listOrganizations?.()]);if(B)return;h=De,s?.(De),ae=ct??Y(Oe.projects.length),ee=De.orgId??i.getActiveOrganizationId?.()??"",an({level:"all-projects"}),E=!1,y=!1,k=!1,f=!1,c="home",history.replaceState(null,"","#home"),await ne(!0),qe()}catch(De){pe(De instanceof Error?De.message:"机构权限加载失败。",!0)}};pe("正在切换机构…");try{await i.switchOrganization(L),R=!0,B||await Se()}catch(De){if(B)return;typeof De=="object"&&De!==null&&"status"in De&&De.status===403?(E=!1,y=!1,I=!0,u=De instanceof Error?De.message:"无权切换机构",s?.(h),an(O),await ne(!0),qe()):pe(De instanceof Error?De.message:"未能确认机构切换结果。",!0)}}function _(){e.querySelectorAll("[data-pop-org]").forEach(L=>{L.addEventListener("click",()=>{const O=L.dataset.popOrg;if(O){if(O===ee){I=!1,u="",T();return}we(O)}})}),e.querySelector('[data-pop-act="toggle-new-org"]')?.addEventListener("click",L=>{L.stopPropagation(),u="",f=!f,T(),f&&e.querySelector('[data-create-org-form] input[name="orgName"]')?.focus()}),e.querySelector("[data-create-org-form]")?.addEventListener("submit",async L=>{if(L.preventDefault(),!ge()||!i.createOrganization||y)return;const O=new FormData(L.currentTarget),R=String(O.get("orgName")??"").trim();if(!R)return;y=!0,u="",T();let pe;try{pe=await i.createOrganization(R)}catch(Se){y=!1,u=Se instanceof Error&&Se.message.trim()?Se.message.trim():"新建机构失败，请稍后重试。",T();return}y=!1,await we(pe.id)}),e.querySelectorAll('[data-pop-act="go-account"]').forEach(L=>{L.addEventListener("click",()=>{I=!1,f=!1,k=!1,c="account",window.location.hash==="#account"?ne(!0):window.location.hash="#account"})}),e.querySelector('[data-pop-act="logout"]')?.addEventListener("click",()=>{N()})}async function ne(L){if(E||B)return;const O=e.querySelector('[data-role="main-stage"]');if(!L&&O){const pe=e.querySelector(".pacom-nav-rail");pe&&(pe.classList.toggle("is-collapsed",b&&!g.matches),pe.classList.toggle("is-mobile-open",k),pe.inert=g.matches&&!k);const Se=e.querySelector('[data-role="mobile-scrim"]');Se&&Se.classList.toggle("is-open",k),e.querySelector('[data-role="mobile-menu-btn"]')?.setAttribute("aria-expanded",String(k)),T();return}e.innerHTML=`
      <div class="pacom-app-frame">
        <a class="pacom-skip-to-content" href="#${c}-content" hidden>跳至${c==="deployment"?"部署":xa[c]}正文</a>
        <header class="pacom-mobile-bar">
          <button type="button" class="pacom-mobile-menu-btn" data-role="mobile-menu-btn" aria-controls="pacom-primary-nav" aria-expanded="${k}" aria-label="打开导航菜单">
            ${Ae("menu",20)}
          </button>
          <h1 class="pacom-mobile-title">${xa[c]}</h1>
          <span class="pacom-badge pacom-badge--neutral">${Nt(h.roleLabel)}</span>
        </header>

        <div class="pacom-mobile-scrim ${k?"is-open":""}" data-role="mobile-scrim"></div>

        <aside id="pacom-primary-nav" class="pacom-nav-rail ${b&&!g.matches?"is-collapsed":""} ${k?"is-mobile-open":""}" aria-label="主导航" ${g.matches&&!k?"inert":""}>
          <div class="pacom-nav-brand">
            <div class="pacom-nav-logo">${Rd}</div>
            <button type="button" class="pacom-collapse-btn" data-role="toggle-sidebar" title="${b?"展开侧栏":"收起侧栏"}" aria-label="${b?"展开侧栏":"收起侧栏"}">
              ${Ae("panel-left",16)}
            </button>
          </div>

          <button type="button" class="pacom-search-trigger" data-role="open-cmd" title="全局快速搜索（${S}）" aria-keyshortcuts="Meta+K Control+K" aria-label="打开全局快速搜索">
            ${Ae("search",16,"pacom-nav-icon")}
            <span class="pacom-search-trigger-label">搜索</span>
            <kbd class="pacom-kbd">${S}</kbd>
          </button>

          <nav class="pacom-nav-list" data-role="nav-list">
            ${ot()}
          </nav>

          <div class="pacom-nav-footer">
            <button type="button" class="pacom-org-btn ${c==="account"?"is-active":""}" data-role="org-menu-btn" aria-haspopup="menu" aria-expanded="${I}" aria-label="${Nt(G().name)}，机构与账户" title="${Nt(G().name)} ｜ ${Nt(h.displayName)}">
              ${de(G())}
              <span class="pacom-org-name">${Nt(G().name)}</span>
              ${Ae("chevrons-up-down",14,"pacom-org-arrows")}
            </button>
          </div>
        </aside>

        <div class="pacom-main-stage" data-role="main-stage"></div>
      </div>
    `,e.querySelector('[data-role="toggle-sidebar"]')?.addEventListener("click",()=>{b=!b,I=!1,oa.persistent.setItem(hl,b?"1":"0");const pe=e.querySelector(".pacom-nav-rail"),Se=e.querySelector('[data-role="toggle-sidebar"]');pe&&pe.classList.toggle("is-collapsed",b),Se&&(Se.title=b?"展开侧栏":"收起侧栏",Se.setAttribute("aria-label",Se.title),Se.innerHTML=Ae("panel-left",16)),T()}),e.querySelector('[data-role="open-cmd"]')?.addEventListener("click",K),e.querySelector('[data-role="mobile-menu-btn"]')?.addEventListener("click",()=>{k=!k,ne(!1)}),e.querySelector('[data-role="mobile-scrim"]')?.addEventListener("click",()=>{k=!1,I=!1,ne(!1)}),e.querySelector('[data-role="org-menu-btn"]')?.addEventListener("click",pe=>{pe.stopPropagation(),I=!I,I||(u=""),T()}),e.querySelector('[data-role="nav-list"]')?.addEventListener("click",pe=>{if(pe.button!==0||pe.ctrlKey||pe.metaKey||pe.shiftKey||pe.altKey)return;const Se=pe.target instanceof Element?pe.target.closest("a[data-route]"):null;Se?.dataset.route===c&&(k&&Se.hash!==window.location.hash||(pe.preventDefault(),k&&(k=!1,ne(!1),e.querySelector('[data-role="mobile-menu-btn"]')?.focus())))}),e.querySelector(".pacom-skip-to-content")?.addEventListener("click",pe=>{pe.preventDefault(),k&&(k=!1,ne(!1));const Se=e.querySelector(".pacom-workspace-content");Se&&(Se.scrollTop=0,Se.focus())}),T(),F();const R=e.querySelector('[data-role="main-stage"]');R&&await ze(R)}const He=L=>{const O=L.target;I&&!O?.closest('[data-role="org-popover"]')&&!O?.closest('[data-role="org-menu-btn"]')&&(I=!1,u="",T())},it=L=>{if(L.isComposing||L.keyCode===229||E||B)return;const O=(L.metaKey||L.ctrlKey)&&L.key.toLowerCase()==="k";if(document.querySelector("dialog:modal")){O&&L.preventDefault();return}if(O){L.preventDefault(),oe?Fe():K();return}L.key==="Escape"&&(oe?(L.preventDefault(),L.stopImmediatePropagation(),Fe()):I?(L.preventDefault(),L.stopImmediatePropagation(),I=!1,u="",T(),e.querySelector('[data-role="org-menu-btn"]')?.focus()):k&&(L.preventDefault(),L.stopImmediatePropagation(),k=!1,ne(!1),e.querySelector('[data-role="mobile-menu-btn"]')?.focus()))},Xe=()=>{if(E||B)return;p(),c=Ps(),I=!1,k=!1,oe=!1,ne(!0),qe()},ht=()=>{k=!1,Ge(),ne(!1)};function $(){B=!0,v.clear(),C++,Be(),p(),e.removeEventListener("pacom-workspace-header",Ve),document.removeEventListener("click",He),document.removeEventListener("keydown",it,!0),g.removeEventListener("change",ht),window.removeEventListener("hashchange",Xe),Sn.get(e)===$&&Sn.delete(e)}Sn.set(e,$),e.addEventListener("pacom-workspace-header",Ve),document.addEventListener("click",He),document.addEventListener("keydown",it,!0),g.addEventListener("change",ht),window.addEventListener("hashchange",Xe),await ne(!0),qe()}const Ta=["password","sms"];function Bs(e){return/^[^\s@]+@[^\s@]+$/.test(zt(e))}function Os(e){const t=vs(e);return t==="cn"||t==="phone"}const vo=new WeakMap;function Hd(e){vo.get(e)?.()}function Wd(e,t,a,o){vo.get(e)?.(),e.classList.add("bare-login"),document.title="登录 ｜ PACOM Station";const s=t.authCapabilities,r=s.has("password-phone"),i=s.has("password-username"),p=s.has("password-email"),h=p&&!r&&!i,v=r&&!p&&!i,c=_r(s),b=c??"登录账号",S=typeof a=="function"?void 0:a.reconnect;let g=!1,k=!1;const I=(o?.prefillAccount??"").trim();let f=h&&!Bs(I)?"":I,u="",y=Os(I)?I:"",E="",B=!1,Y=(o?.notice??"").trim(),X={},ae="",ee=!1,H="",oe=0,ue=null,Ie=0,fe=null,xe=1,Pe="",G="",de="",D="",C=!1,z=!1,P={},W="",ve=0,qe=null,ot=0,te=null,ce=null,et=null,Fe=null,K=!1;const F=ii(e);function ge(O){O.key==="Escape"&&fe&&(O.preventDefault(),ne())}function We(){oe=0,ue!==null&&(window.clearInterval(ue),ue=null)}function le(){ve=0,qe!==null&&(window.clearInterval(qe),qe=null)}function je(){ce?.(),ce=null,et?.(),et=null}function $e(){K=!0,Fe?.(),Fe=null,je(),F.destroy(),We(),le(),document.removeEventListener("keydown",ge),e.classList.remove("bare-login"),vo.get(e)===$e&&vo.delete(e)}document.addEventListener("keydown",ge),vo.set(e,$e);function Ge(O=60){We(),oe=O,ue=window.setInterval(()=>{oe-=1,oe<=0&&We();const R=e.querySelector('[data-act="send-sms"]');R&&(R.disabled=oe>0,R.textContent=oe>0?`${oe} 秒后重发`:H?"重新获取":"获取验证码")},1e3)}function Ve(O=60){le(),ve=O,qe=window.setInterval(()=>{ve-=1,ve<=0&&le();const R=e.querySelector('[data-act="reset-resend"]');R&&(R.disabled=ve>0||z,R.textContent=ve>0?`${ve} 秒后重发`:"重新获取")},1e3)}function Be(O){Y=O.trim();const R=e.querySelector('[data-role="login-notice"]');if(!Y){R?.remove();return}if(R){const Se=R.querySelector("span");Se&&(Se.textContent=Y);return}const pe=e.querySelector(".au-h1");pe&&pe.insertAdjacentHTML("afterend",`<div class="au-notice-soft au-login-notice" data-role="login-notice" role="status">${Hn}<span>${n(Y)}</span></div>`)}function ze(){const O=e.querySelector("#au-login-ferr");if(O)if(ae){O.hidden=!1;const R=O.querySelector('[data-role="ferr-text"]');R&&(R.textContent=ae)}else O.hidden=!0}function N(O){const R=e.querySelector(`.au-field[data-f="${O}"]`),pe=e.querySelector(`#au-${O}`),Se=e.querySelector(`#au-${O}-err`),De=X[O]??"";R?.classList.toggle("bad",!!De),pe?.setAttribute("aria-invalid",De?"true":"false"),Se&&(Se.textContent=De)}function U(O,R){const pe=O.querySelector(`.au-field[data-f="${R}"]`),Se=O.querySelector(`#au-${R}`),De=O.querySelector(`#au-${R}-err`),Oe=P[R]??"";pe?.classList.toggle("bad",!!Oe),Se?.setAttribute("aria-invalid",Oe?"true":"false"),De&&(De.textContent=Oe)}function T(O){const R=O.querySelector("#au-rs-ferr");if(R)if(W){R.hidden=!1;const pe=R.querySelector('[data-role="rs-ferr-text"]');pe&&(pe.textContent=W)}else R.hidden=!0}function we(){const O=e.querySelector('form[data-form="login"] fieldset'),R=e.querySelector('form[data-form="login"] button[type="submit"]');O&&(O.disabled=ee),R&&(R.disabled=ee,R.innerHTML=ee?'<span class="au-spinner" aria-hidden="true"></span><span>正在登录…</span>':"<span>登录</span>")}function _(O,R){F.close(),te=R??(document.activeElement instanceof HTMLElement?document.activeElement:null),fe=O,Xe(),O==="reset"?e.querySelector(xe===1?"#au-rs_id":"#au-rs_code")?.focus():e.querySelector('[data-role="modal-host"] .au-account-dlg')?.focus()}function ne(O=!0){if(!fe)return;F.close(),fe=null,ot+=1,z=!1,le(),je(),Xe();const R=te;te=null,O&&R&&document.contains(R)&&R.focus({preventScroll:!0})}function He(O){const R=O?"au-account-scrim is-no-anim":"au-account-scrim";if(xe===1){const Se=Pe.trim().length>0&&!z;return`
        <div class="${R}" data-role="modal-scrim">
          <section class="au-account-dlg au-reset-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
            <div class="dh">
              <h2 id="au-dlg-title">重置密码</h2>
              <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Io}</button>
            </div>
            <div class="db">
              <p class="au-dlead">${s.has("password-reset")?"输入注册时使用的电子邮箱或手机号码，验证后即可设置新密码。":os["password-reset"]}</p>
              <form id="au-reset-form" novalidate>
                <fieldset ${z?"disabled":""}>
                  <div class="au-field ${P.rs_id?"bad":""}" data-f="rs_id">
                    <div class="au-lab"><label for="au-rs_id">电子邮箱或手机号码</label></div>
                    <div class="au-ctl">
                      <input id="au-rs_id" name="rs_id" class="au-in" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(Pe)}" aria-invalid="${P.rs_id?"true":"false"}" />
                    </div>
                    <p class="au-err" id="au-rs_id-err" aria-live="polite">${n(P.rs_id??"")}</p>
                  </div>
                  <div class="au-ferr" id="au-rs-ferr" role="alert" ${W?"":"hidden"}>
                    ${Ya}
                    <span data-role="rs-ferr-text">${n(W)}</span>
                  </div>
                </fieldset>
              </form>
            </div>
            <div class="df">
              <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">取消</button>
              <button type="submit" form="au-reset-form" class="au-dlg-btn au-dlg-btn--primary" data-role="reset-submit" ${Se?"":"disabled"}>
                ${z?'<span class="au-spinner" aria-hidden="true"></span><span>发送中…</span>':"<span>发送验证码</span>"}
              </button>
            </div>
          </section>
        </div>
      `}return`
      <div class="${R}" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">重置密码</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Io}</button>
          </div>
          <div class="db">
            <div class="au-notice-soft au-reset-step-notice" role="status" aria-live="polite">
              <span class="au-notice-main">${Hn}<span>如该账户已注册，验证码已发送至 ${n(G)}</span></span>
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
                    <input id="au-rs_code" name="rs_code" class="au-in has-code-btn" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(de)}" aria-invalid="${P.rs_code?"true":"false"}" />
                    <button type="button" class="au-suffix au-getcode" data-act="reset-resend" ${ve>0||z?"disabled":""}>
                      ${ve>0?`${ve} 秒后重发`:"重新获取"}
                    </button>
                  </div>
                  <p class="au-err" id="au-rs_code-err" aria-live="polite">${n(P.rs_code??"")}</p>
                </div>

                <div class="au-field ${P.rs_pwd?"bad":""}" data-f="rs_pwd">
                  <div class="au-lab">
                    <span class="au-lab-group">
                      <label for="au-rs_pwd">设置新密码</label>
                      ${Un("au-rs-pwd-info","设置新密码说明",Ks)}
                    </span>
                  </div>
                  <div class="au-ctl">
                    <input id="au-rs_pwd" name="rs_pwd" class="au-in has-suffix" type="${C?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(D)}" aria-invalid="${P.rs_pwd?"true":"false"}" />
                    <button type="button" class="au-suffix au-eye" data-act="reset-toggle-eye" aria-controls="au-rs_pwd" aria-label="${C?"隐藏密码":"显示密码"}">
                      ${C?Qa:Ja}
                    </button>
                  </div>
                  <p class="au-err" id="au-rs_pwd-err" aria-live="polite">${n(P.rs_pwd??"")}</p>
                </div>

                <div class="au-ferr" id="au-rs-ferr" role="alert" ${W?"":"hidden"}>
                  ${Ya}
                  <span data-role="rs-ferr-text">${n(W)}</span>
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
    `}function it(O){return fe?fe==="reset"?He(O):fe==="contact"?Nl():"":""}function Xe(){const O=e.querySelector('[data-role="modal-host"]');if(!O)return;const R=O.childElementCount>0;if(je(),F.close(),O.innerHTML=it(R),!fe)return;ce=Wl(O.querySelector(".au-account-dlg")),et=Hl(O),O.querySelectorAll('[data-act="close-modal"]').forEach(ct=>{ct.addEventListener("click",()=>ne())}),O.querySelector('[data-role="modal-scrim"]')?.addEventListener("click",ct=>{ct.target===ct.currentTarget&&ne()});const pe=O.querySelector("#au-rs_id"),Se=O.querySelector('[data-role="reset-submit"]');pe?.addEventListener("input",()=>{Pe=pe.value,Se&&(Se.disabled=Pe.trim().length===0||z),(P.rs_id||W)&&(delete P.rs_id,W="",U(O,"rs_id"),T(O))}),O.querySelector("#au-reset-form")?.addEventListener("submit",async ct=>{if(ct.preventDefault(),z)return;P={},W="";const mt=zt(pe?.value??Pe);Pe=mt;const ke=Jo(mt);if(ke){P.rs_id=ke,U(O,"rs_id"),pe?.focus({preventScroll:!0});return}const me=++ot;z=!0,Xe();try{const Re=await t.sendVerificationCode({target:mt,purpose:"reset"});if(K||fe!=="reset"||me!==ot)return;z=!1,G=Re.maskedTarget||Xa(mt),de="",D="",P={},W="",xe=2,Ve(Re.cooldownSeconds||60),Xe(),e.querySelector("#au-rs_code")?.focus({preventScroll:!0})}catch(Re){if(K||fe!=="reset"||me!==ot)return;z=!1,W=Re instanceof Error?Re.message:"暂时无法发送验证码，请稍后再试。",Xe(),e.querySelector("#au-rs_id")?.focus({preventScroll:!0})}}),O.querySelector('[data-act="reset-back-step1"]')?.addEventListener("click",()=>{z||(ot+=1,le(),xe=1,de="",D="",P={},W="",Xe(),e.querySelector("#au-rs_id")?.focus({preventScroll:!0}))});const De=O.querySelector("#au-rs_code"),Oe=O.querySelector("#au-rs_pwd");De?.addEventListener("input",()=>{de=De.value.replace(/\D/g,"").slice(0,6),De.value=de,(P.rs_code||W)&&(delete P.rs_code,W="",U(O,"rs_code"),T(O))}),Oe?.addEventListener("input",()=>{D=Oe.value,(P.rs_pwd||W)&&(delete P.rs_pwd,W="",U(O,"rs_pwd"),T(O))}),O.querySelector('[data-act="reset-toggle-eye"]')?.addEventListener("click",ct=>{C=!C;const mt=ct.currentTarget;if(Oe){const ke=Oe.selectionStart,me=Oe.selectionEnd;Oe.type=C?"text":"password",Oe.focus({preventScroll:!0}),ke!==null&&me!==null&&Oe.setSelectionRange(ke,me)}mt.setAttribute("aria-label",C?"隐藏密码":"显示密码"),mt.innerHTML=C?Qa:Ja}),O.querySelector('[data-act="reset-resend"]')?.addEventListener("click",async()=>{if(ve>0||z)return;const ct=zt(Pe),mt=++ot,ke=O.querySelector('[data-act="reset-resend"]');ke&&(ke.disabled=!0,ke.textContent="发送中…"),W="",T(O);try{const me=await t.sendVerificationCode({target:ct,purpose:"reset"});if(K||fe!=="reset"||xe!==2||mt!==ot)return;G=me.maskedTarget||Xa(ct),Ve(me.cooldownSeconds||60),ke&&(ke.disabled=!0,ke.textContent=`${ve} 秒后重发`),De?.focus({preventScroll:!0})}catch(me){if(K||fe!=="reset"||xe!==2||mt!==ot)return;ke&&(ke.disabled=!1,ke.textContent="重新获取"),W=me instanceof Error?me.message:"暂时无法发送验证码，请稍后再试。",T(O)}}),O.querySelector("#au-reset-confirm-form")?.addEventListener("submit",async ct=>{if(ct.preventDefault(),z)return;P={},W="",/^\d{6}$/.test(de.trim())||(P.rs_code="请输入 6 位验证码");const mt=Ys(D);if(mt&&(P.rs_pwd=mt),U(O,"rs_code"),U(O,"rs_pwd"),T(O),Object.keys(P).length>0){const me=Object.keys(P)[0];O.querySelector(`#au-${me}`)?.focus({preventScroll:!0});return}const ke=zt(Pe);z=!0,Xe();try{if(await t.confirmPasswordReset({account:ke,verificationCode:de.trim(),newPassword:D}),K)return;ne(!1),f=h&&!Bs(ke)?"":ke,u="",Os(ke)&&(y=ke),ae="",X={},g?$("password",!1):(ht(),ze()),Be("密码已重置，请使用新密码登录"),e.querySelector(f?"#au-pwd":"#au-id")?.focus({preventScroll:!0})}catch(me){if(K||fe!=="reset")return;z=!1,W=me instanceof Error?me.message:"验证码不正确或已过期，请检查后重试。",Xe(),e.querySelector("#au-rs_code")?.focus({preventScroll:!0})}})}function ht(){F.close();const O=`
      <span data-role="login-novcode-wrap" ${H?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-login-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-login-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-login-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `,R=g?`
        <div class="au-field ${X.sphone?"bad":""}" data-f="sphone">
          <div class="au-lab"><label for="au-sphone">手机号码</label></div>
          <div class="au-ctl">
            <input id="au-sphone" name="sphone" class="au-in has-code-btn" type="tel" inputmode="tel" autocomplete="tel" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(y)}" aria-invalid="${X.sphone?"true":"false"}" />
            <button type="button" class="au-suffix au-getcode" data-act="send-sms" ${oe>0?"disabled":""}>
              ${oe>0?`${oe} 秒后重发`:H?"重新获取":"获取验证码"}
            </button>
          </div>
          <p class="au-err" id="au-sphone-err" aria-live="polite">${n(X.sphone??"")}</p>
          <p class="au-hint" id="au-sphone-hint" role="status" aria-live="polite">${!s.has("sms-login")&&!S?os["sms-login"]:H?`验证码已发送至 ${n(H)}`:""}</p>
        </div>
      `:`
        <div class="au-field ${X.id?"bad":""}" data-f="id">
          <div class="au-lab"><label for="au-id">${b}</label></div>
          <div class="au-ctl">
            <input id="au-id" name="id" class="au-in" type="${h?"email":v?"tel":"text"}" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(f)}" aria-invalid="${X.id?"true":"false"}" />
          </div>
          ${c?"":`<p class="au-hint" role="status">${Mr}</p>`}
          <p class="au-err" id="au-id-err" aria-live="polite">${n(X.id??"")}</p>
        </div>
      `,pe=g?`
        <div class="au-field ${X.scode?"bad":""}" data-f="scode">
          <div class="au-lab">
            <label for="au-scode">短信验证码</label>
            ${O}
          </div>
          <div class="au-ctl">
            <input id="au-scode" name="scode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(E)}" aria-invalid="${X.scode?"true":"false"}" />
          </div>
          <p class="au-err" id="au-scode-err" aria-live="polite">${n(X.scode??"")}</p>
        </div>
      `:`
        <div class="au-field ${X.pwd?"bad":""}" data-f="pwd">
          <div class="au-lab">
            <label for="au-pwd">密码</label>
            <button type="button" class="au-textbtn au-login-forgot" data-act="open-reset"><span>忘记密码？</span></button>
          </div>
          <div class="au-ctl">
            <input id="au-pwd" name="pwd" class="au-in has-suffix" type="${k?"text":"password"}" autocomplete="current-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(u)}" aria-invalid="${X.pwd?"true":"false"}" />
            <button type="button" class="au-suffix au-eye" data-act="toggle-eye" aria-controls="au-pwd" aria-label="${k?"隐藏密码":"显示密码"}">
              ${k?Qa:Ja}
            </button>
          </div>
          <p class="au-err" id="au-pwd-err" aria-live="polite">${n(X.pwd??"")}</p>
        </div>
      `,Se=e.querySelector('[data-role="fields-host"]');if(Se){if(Se.setAttribute("aria-labelledby",g?"au-tab-sms":"au-tab-password"),Se.innerHTML=`${R}${pe}`,S){Se.querySelectorAll("input").forEach(De=>{De.readOnly=!0}),Se.querySelectorAll("button").forEach(De=>{De.disabled=!0});return}L(Se)}}function $(O,R=!1){const pe=O==="sms";g===pe||ee||(pe&&!y.trim()&&Os(f)?y=f.trim():!pe&&r&&!f.trim()&&y.trim()&&(f=y.trim()),g=pe,X={},ae="",e.querySelectorAll('[data-act="switch-mode"]').forEach(Se=>{const De=Se.dataset.mode===O;Se.setAttribute("aria-selected",String(De)),Se.tabIndex=De?0:-1,De&&R&&Se.focus({preventScroll:!0})}),Yn(e),ht(),ze(),R||(g?H?e.querySelector("#au-scode")?.focus({preventScroll:!0}):y.trim()?e.querySelector('[data-act="send-sms"]')?.focus({preventScroll:!0}):e.querySelector("#au-sphone")?.focus({preventScroll:!0}):e.querySelector(f.trim()?"#au-pwd":"#au-id")?.focus({preventScroll:!0})))}function L(O){const R=O.querySelector("#au-id"),pe=O.querySelector("#au-pwd"),Se=O.querySelector("#au-sphone"),De=O.querySelector("#au-scode");R?.addEventListener("input",()=>{f=R.value,(X.id||ae)&&(delete X.id,ae="",N("id"),ze())}),pe?.addEventListener("input",()=>{u=pe.value,(X.pwd||ae)&&(delete X.pwd,ae="",N("pwd"),ze())}),Se?.addEventListener("input",()=>{if(y=Se.value,Ie+=1,H||oe>0){H="",We();const Oe=O.querySelector("#au-sphone-hint");Oe&&(Oe.textContent="");const ct=O.querySelector('[data-role="login-novcode-wrap"]');ct&&(ct.hidden=!0),F.close();const mt=O.querySelector('[data-act="send-sms"]');mt&&(mt.disabled=!1,mt.textContent="获取验证码")}(X.sphone||ae)&&(delete X.sphone,ae="",N("sphone"),ze())}),De?.addEventListener("input",()=>{E=De.value.replace(/\D/g,"").slice(0,6),De.value=E,(X.scode||ae)&&(delete X.scode,ae="",N("scode"),ze())}),O.querySelector('[data-act="toggle-eye"]')?.addEventListener("click",Oe=>{k=!k;const ct=Oe.currentTarget,mt=O.querySelector("#au-pwd");if(mt){const ke=mt.selectionStart,me=mt.selectionEnd;mt.type=k?"text":"password",mt.focus({preventScroll:!0}),ke!==null&&me!==null&&mt.setSelectionRange(ke,me)}ct.setAttribute("aria-label",k?"隐藏密码":"显示密码"),ct.innerHTML=k?Qa:Ja}),O.querySelector('[data-act="send-sms"]')?.addEventListener("click",async()=>{const Oe=Pa(y);if(Oe){X={...X,sphone:Oe},N("sphone"),O.querySelector("#au-sphone")?.focus({preventScroll:!0});return}delete X.sphone,N("sphone");const ct=zt(y),mt=++Ie,ke=O.querySelector('[data-act="send-sms"]');ke&&(ke.disabled=!0,ke.textContent="发送中…");try{const me=await t.sendVerificationCode({target:ct,purpose:"login"});if(K||mt!==Ie||zt(y)!==ct)return;H=me.maskedTarget||Xa(ct);const Re=O.querySelector("#au-sphone-hint");Re&&(Re.textContent=`验证码已发送至 ${H}`);const ft=O.querySelector('[data-role="login-novcode-wrap"]');ft&&(ft.hidden=!1),Ge(me.cooldownSeconds||60),ke&&(ke.disabled=!0,ke.textContent=`${oe} 秒后重发`),O.querySelector("#au-scode")?.focus({preventScroll:!0})}catch(me){if(K||mt!==Ie||zt(y)!==ct)return;ke&&(ke.disabled=!1,ke.textContent=H?"重新获取":"获取验证码"),ae=me instanceof Error?me.message:"暂时无法发送验证码，请稍后再试。",ze()}}),O.querySelector('[data-act="open-reset"]')?.addEventListener("click",Oe=>{xe=1,Pe=(g?y:f).trim(),G="",de="",D="",C=!1,z=!1,P={},W="",le(),_("reset",Oe.currentTarget)})}e.innerHTML=`
    <div class="au au-split">
      <section class="au-left">
        <div class="au-center">
          <main class="au-group">
            <div class="au-logo">${zl}</div>
            <h1 class="au-h1">登录</h1>
            ${S?`<div class="au-notice-soft au-reset-step-notice" data-role="auth-unavailable">
              <span class="au-notice-main" role="status">${Hn}<span>认证服务暂不可用，请重新连接后登录。</span></span>
              <button type="button" class="au-notice-action" data-act="reconnect-auth">重新连接</button>
            </div>`:""}
            ${Y?`<div class="au-notice-soft au-login-notice" data-role="login-notice" role="status">${Hn}<span>${n(Y)}</span></div>`:""}
            <div class="au-mode-seg" role="tablist" aria-label="登录方式" data-role="mode-seg">
              <button type="button" role="tab" aria-selected="true" tabindex="0" class="au-mode-tab" data-act="switch-mode" data-mode="password" id="au-tab-password" aria-controls="au-login-panel">密码登录</button>
              <button type="button" role="tab" aria-selected="false" tabindex="-1" class="au-mode-tab" data-act="switch-mode" data-mode="sms" id="au-tab-sms" aria-controls="au-login-panel">短信登录</button>
            </div>
            <form data-form="login" novalidate>
              <fieldset>
                <div data-role="fields-host" role="tabpanel" id="au-login-panel" aria-labelledby="au-tab-password"></div>
                <div class="au-ferr" id="au-login-ferr" role="alert" hidden>
                  ${Ya}
                  <span data-role="ferr-text"></span>
                </div>
                <label class="au-check au-keep-login" data-f="keep">
                  <input type="checkbox" name="keep" ${S?"disabled":""} />
                  <span>30 天内保持登录</span>
                </label>
                <button type="submit" class="au-primary" ${S?"disabled":""}>
                  <span>登录</span>
                </button>
              </fieldset>
            </form>
            <div class="au-login-actions">
              <div class="au-login-divider" aria-hidden="true"></div>
              <p class="au-noacct">
                没有账户？<button type="button" class="au-inline" data-act="open-register" ${S?"disabled":""}>注册</button>
              </p>
            </div>
          </main>
        </div>
        ${Ol()}
      </section>
      <aside class="au-art" aria-hidden="true">
        <div class="au-art-frame">
          <img src="./media/auth-hero.webp" alt="" />
        </div>
      </aside>
    </div>
    <div data-role="modal-host"></div>
  `,S&&e.querySelector('[data-act="reconnect-auth"]')?.addEventListener("click",S,{once:!0}),e.querySelector('input[name="keep"]')?.addEventListener("change",O=>{B=O.currentTarget.checked}),e.querySelector('form[data-form="login"]')?.addEventListener("submit",async O=>{if(O.preventDefault(),!(ee||typeof a!="function")){if(X={},ae="",g){const R=Pa(y);R&&(X.sphone=R),/^\d{6}$/.test(E.trim())||(X.scode="请输入 6 位验证码"),N("sphone"),N("scode")}else{if(!f.trim())X.id="请输入"+b;else if(h&&!Bs(f))X.id="请输入有效的电子邮箱";else if(v){const R=Pa(f);R&&(X.id=R)}u||(X.pwd="请输入密码"),N("id"),N("pwd")}if(ze(),Object.keys(X).length>0){const R=Object.keys(X)[0];e.querySelector(`#au-${R}`)?.focus({preventScroll:!0});return}ee=!0,we();try{const R=await t.login({method:g?"sms":"password",account:zt(g?y:f),...g?{smsCode:E.trim()}:{password:u},rememberMe:B});if(K)return;$e(),a(R)}catch(R){if(K)return;ee=!1,ae=R instanceof Error?R.message:g?"验证码不正确或已过期":"账户或密码不正确",we(),ze()}}}),e.querySelector('[data-act="open-register"]')?.addEventListener("click",()=>{S||(o?.onOpenRegister?($e(),o.onOpenRegister()):window.location.hash="#register")}),e.querySelectorAll('[data-act="switch-mode"]').forEach(O=>{O.addEventListener("click",()=>{const R=O.dataset.mode;R&&$(R,!1)}),O.addEventListener("keydown",R=>{const pe=g?"sms":"password",Se=Ta.indexOf(pe);R.key==="ArrowRight"?(R.preventDefault(),$(Ta[(Se+1)%Ta.length],!0)):R.key==="ArrowLeft"?(R.preventDefault(),$(Ta[(Se-1+Ta.length)%Ta.length],!0)):R.key==="Home"?(R.preventDefault(),$(Ta[0],!0)):R.key==="End"&&(R.preventDefault(),$(Ta[Ta.length-1],!0))})}),e.querySelector('[data-act="open-contact"]')?.addEventListener("click",O=>{_("contact",O.currentTarget)}),ht(),Yn(e),Fe=Vl(e),f.trim()&&e.querySelector("#au-pwd")?.focus({preventScroll:!0})}const Ns="请阅读并同意《隐私保护声明》和《使用条款》。",za=["join","apply"],$n=1e3,On=50,Yo=60,yl=110,go=new WeakMap;function Pd(e,t){if(!e||e.kind!=="member"&&e.kind!=="owner"||e.token!==void 0&&e.token!==t)return!1;const a=s=>typeof s=="string"&&s.trim().length>0,o=s=>s==="email"||s==="phone";if([e.organizationName,e.inviterName,e.roleLabel,e.prefillName,e.verifiedSecondaryMasked].some(s=>s!=null&&typeof s!="string"))return!1;switch(e.status){case"expired":case"revoked":return!0;case"accepted":return a(e.organizationName);case"pending":return e.token===t&&a(e.organizationName)&&a(e.expiresAt)&&o(e.targetChannel)&&a(e.targetValue)&&(e.role===void 0||Object.hasOwn(mo,e.role))&&(e.accountExists===void 0||typeof e.accountExists=="boolean")&&(e.requiredSecondaryChannel==null||o(e.requiredSecondaryChannel));default:return!1}}function Zd(e){go.get(e)?.()}function Gd(e,t,a){go.get(e)?.(),e.classList.add("bare-login");let o=!1,s=a.initialMode??"join",r=null,i=null,p=null,h=null,v=null,c=a.initialJoinReceipt??null,b=a.initialApplyReceipt??null,S="",g=!1,k=null;const I=(a.inviteToken??"").trim(),f=!!(a.isInviteRoute||I),u=a.currentSession??null;let y=!1,E=null,B=null,Y="",X="",ae="",ee="",H=0,oe=null,ue=0,Ie="",fe=!1,xe=!1,Pe=Bi(a.prefillCode??""),G="",de=!1,D=0,C="",z="",P="",W="",ve="",qe=!1,ot=!1,te="",ce=0,et=null,Fe=0,K="",F="",ge="",We="",le="",je="",$e="",Ge="",Ve="",Be=!1,ze="",N=0,U=null,T=0,we=null,_={},ne="",He=!1;const it=ii(e);function Xe(m){m.key==="Escape"&&r&&(m.preventDefault(),ke())}function ht(){ce=0,et!==null&&(window.clearInterval(et),et=null)}function $(){N=0,U!==null&&(window.clearInterval(U),U=null)}function L(){H=0,oe!==null&&(window.clearInterval(oe),oe=null)}function O(){h?.(),h=null,v?.(),v=null}function R(){o=!0,k?.(),k=null,O(),it.destroy(),ht(),$(),L(),we!==null&&(window.clearTimeout(we),we=null),document.removeEventListener("keydown",Xe),e.classList.remove("bare-login"),go.get(e)===R&&go.delete(e)}document.addEventListener("keydown",Xe),go.set(e,R);function pe(m){ht(),ce=m,et=window.setInterval(()=>{ce-=1,ce<=0&&ht();const w=e.querySelector('[data-act="jn-send-code"]');w&&(w.disabled=ce>0,w.textContent=ce>0?`${ce} 秒后重发`:te?"重新获取":"获取验证码")},1e3)}function Se(m){$(),N=m,U=window.setInterval(()=>{N-=1,N<=0&&$();const w=e.querySelector('[data-act="ap-send-code"]');w&&(w.disabled=N>0,w.textContent=N>0?`${N} 秒后重发`:ze?"重新获取":"获取验证码")},1e3)}function De(){const m=e.querySelector("#au-reg-ferr");if(m)if(ne){m.hidden=!1;const w=m.querySelector('[data-role="ferr-text"]');w&&(w.textContent=ne)}else m.hidden=!0}function Oe(m){const w=e.querySelector(`.au-field[data-f="${m}"]`),M=e.querySelector(`#au-${m}`),J=e.querySelector(`#au-${m}-err`),be=_[m]??"";w?.classList.toggle("bad",!!be),M?.setAttribute("aria-invalid",be?"true":"false"),J&&(J.textContent=be)}function ct(m,w){const M=e.querySelector("form[data-reg-form] fieldset"),J=e.querySelector('form[data-reg-form] button[type="submit"]');M&&(M.disabled=He),J&&(J.disabled=He,J.innerHTML=He?`<span class="au-spinner" aria-hidden="true"></span><span>${n(m)}</span>`:`<span>${n(w)}</span>`)}function mt(m,w){it.close(),i=w??(document.activeElement instanceof HTMLElement?document.activeElement:null),r=m,ft(),e.querySelector('[data-role="modal-host"] .au-account-dlg')?.focus()}function ke(){if(!r)return;r=null,p=null,O(),ft();const m=i;i=null,m&&document.contains(m)&&m.focus({preventScroll:!0})}function me(){return`
      <div class="au-account-scrim" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="alertdialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">请阅读并同意</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Io}</button>
          </div>
          <div class="db">
            <p class="au-dlead" style="margin-bottom:0;">
              发送验证码前，请先阅读并同意 PACOM
              ${Ni()}。
            </p>
          </div>
          <div class="df">
            <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">取消</button>
            <button type="button" class="au-dlg-btn au-dlg-btn--primary" data-act="consent-confirm">同意并发送</button>
          </div>
        </section>
      </div>
    `}function Re(){return`
      <div class="au-account-scrim" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="alertdialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">撤回加入申请</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Io}</button>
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
    `}function ft(){const m=e.querySelector('[data-role="modal-host"]');if(m){if(O(),!r){m.innerHTML="";return}m.innerHTML=r==="contact"?Nl():r==="withdraw_confirm"?Re():me(),h=Wl(m.querySelector(".au-account-dlg")),v=Hl(m),m.querySelectorAll('[data-act="close-modal"]').forEach(w=>{w.addEventListener("click",()=>ke())}),m.querySelector('[data-role="modal-scrim"]')?.addEventListener("click",w=>{w.target===w.currentTarget&&ke()}),m.querySelector('[data-act="consent-confirm"]')?.addEventListener("click",()=>{const w=p;p=null,r=null,O(),ft(),w?.()}),m.querySelector('[data-act="withdraw-confirm"]')?.addEventListener("click",async()=>{if(!(!c||!t.withdrawJoinApplication||g)){r=null,O(),ft(),g=!0,ne="",se();try{if(await t.withdrawJoinApplication(c.requestId,c.withdrawToken),o)return;g=!1,c=null,W="",te="",Fe+=1,ht(),S="申请已撤回，修改信息并重新验证后即可再次提交。",se()}catch(w){if(o)return;g=!1,ne=w instanceof Error?w.message:"暂时无法撤回申请，请稍后再试。",se()}}})}}function yt(m,w,M,J){return`
      <div class="au-field au-consent-field ${_[J]?"bad":""}" data-f="${J}">
        <div class="au-check au-consent-row">
          <input id="${m}" type="checkbox" name="${w}" aria-labelledby="${m}-text" aria-describedby="au-${J}-err" ${M?"checked":""} aria-invalid="${_[J]?"true":"false"}" />
          <span class="au-consent-text" id="${m}-text">
            <label class="au-consent-label" for="${m}">我已阅读并同意 PACOM </label>${Ni()}
          </span>
        </div>
        <p class="au-err" id="au-${J}-err" aria-live="polite">${n(_[J]??"")}</p>
      </div>
    `}async function Jt(m){const w=m.replace(/\D/g,"");if(w.length!==9){G="",de=!1,Ot();return}const M=++D;de=!0,G="",Ot();try{const J=await t.resolveInviteCode(w);if(o||M!==D)return;de=!1,J.valid&&J.organizationName?(G=J.organizationName,delete _.jn_code):(G="",_.jn_code=J.message??"邀请码不正确或已失效，请向机构管理员确认。"),Oe("jn_code"),Ot()}catch(J){if(o||M!==D)return;de=!1,G="",_.jn_code=J instanceof Error?J.message:"暂时无法核验邀请码，请稍后再试。",Oe("jn_code"),Ot()}}function Ot(){const m=e.querySelector('[data-role="jn-code-match"]'),w=e.querySelector('[data-role="jn-nocode-wrap"]');m&&(G?(m.hidden=!1,m.innerHTML=`${Ti}<span>目标机构：${n(G)}</span>`):(m.hidden=!0,m.innerHTML="")),w&&(w.hidden=!!G)}function Kt(){const m=`
      <span data-role="jn-nocode-wrap" ${G?"hidden":""}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-jn-nocode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-jn-nocode-pop"><span>没有邀请码？</span></button>
        <span id="au-jn-nocode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="没有邀请码说明" hidden>
          <span class="ws-info-text">请向所在机构的管理员获取 9 位邀请码；如需为新企业开通，请切换上方「申请开通机构」。</span>
        </span>
      </span>
    `,w=`
      <span data-role="jn-novcode-wrap" ${te?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-jn-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-jn-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-jn-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认邮箱或手机号码无误，检查垃圾邮件或短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `;return`
      <p class="au-lead">填写机构 9 位邀请码，管理员批准后即可访问。</p>
      ${S?`<div class="au-notice-soft au-form-notice" data-role="jn-form-notice" role="status">${Hn}<span>${n(S)}</span></div>`:""}
      <form class="au-reg-form" data-reg-form="join" novalidate>
        <fieldset ${He?"disabled":""}>
          <div class="au-field ${_.jn_code?"bad":""}" data-f="jn_code">
            <div class="au-lab">
              <label for="au-jn_code">机构邀请码</label>
              ${m}
            </div>
            <div class="au-ctl">
              <input id="au-jn_code" name="jn_code" class="au-in" type="text" inputmode="numeric" autocomplete="off" maxlength="11" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(Pe)}" aria-invalid="${_.jn_code?"true":"false"}" />
            </div>
            <div class="au-code-match" data-role="jn-code-match" role="status" aria-live="polite" ${G?"":"hidden"}>
              ${G?`${Ti}<span>目标机构：${n(G)}</span>`:""}
            </div>
            <p class="au-err" id="au-jn_code-err" aria-live="polite">${n(_.jn_code??"")}</p>
          </div>

          <div class="au-field ${_.jn_name?"bad":""}" data-f="jn_name">
            <div class="au-lab"><label for="au-jn_name">姓名</label></div>
            <div class="au-ctl">
              <input id="au-jn_name" name="jn_name" class="au-in" type="text" autocomplete="name" value="${n(C)}" aria-invalid="${_.jn_name?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_name-err" aria-live="polite">${n(_.jn_name??"")}</p>
          </div>

          <div class="au-field ${_.jn_dept?"bad":""}" data-f="jn_dept">
            <div class="au-lab"><label for="au-jn_dept">部门 / 职务<span class="fld-opt">选填</span></label></div>
            <div class="au-ctl">
              <input id="au-jn_dept" name="jn_dept" class="au-in" type="text" autocomplete="organization-title" value="${n(z)}" aria-invalid="${_.jn_dept?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_dept-err" aria-live="polite">${n(_.jn_dept??"")}</p>
          </div>

          <div class="au-field ${_.jn_account?"bad":""}" data-f="jn_account">
            <div class="au-lab"><label for="au-jn_account">电子邮箱或手机号码</label></div>
            <div class="au-ctl">
              <input id="au-jn_account" name="jn_account" class="au-in has-code-btn" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(P)}" aria-invalid="${_.jn_account?"true":"false"}" />
              <button type="button" class="au-suffix au-getcode" data-act="jn-send-code" ${ce>0?"disabled":""}>
                ${ce>0?`${ce} 秒后重发`:te?"重新获取":"获取验证码"}
              </button>
            </div>
            <p class="au-err" id="au-jn_account-err" aria-live="polite">${n(_.jn_account??"")}</p>
            <p class="au-hint" id="au-jn_account-hint" role="status" aria-live="polite">${te?`验证码已发送至 ${n(te)}`:""}</p>
          </div>

          <div class="au-field ${_.jn_vcode?"bad":""}" data-f="jn_vcode">
            <div class="au-lab">
              <label for="au-jn_vcode">验证码</label>
              ${w}
            </div>
            <div class="au-ctl">
              <input id="au-jn_vcode" name="jn_vcode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(W)}" aria-invalid="${_.jn_vcode?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_vcode-err" aria-live="polite">${n(_.jn_vcode??"")}</p>
          </div>

          <div class="au-field ${_.jn_pwd?"bad":""}" data-f="jn_pwd">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-jn_pwd">设置密码</label>
                ${Un("au-jn-pwd-info","设置密码说明",Ks)}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-jn_pwd" name="jn_pwd" class="au-in has-suffix" type="${qe?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(ve)}" aria-invalid="${_.jn_pwd?"true":"false"}" />
              <button type="button" class="au-suffix au-eye" data-act="jn-toggle-eye" aria-controls="au-jn_pwd" aria-label="${qe?"隐藏密码":"显示密码"}">
                ${qe?Qa:Ja}
              </button>
            </div>
            <p class="au-err" id="au-jn_pwd-err" aria-live="polite">${n(_.jn_pwd??"")}</p>
          </div>

          ${yt("au-jn_consent","jn_consent",ot,"jn_consent")}

          <div class="au-ferr" id="au-reg-ferr" role="alert" ${ne?"":"hidden"}>
            ${Ya}
            <span data-role="ferr-text">${n(ne)}</span>
          </div>

          <button type="submit" class="au-primary" ${He?"disabled":""}>
            ${He?'<span class="au-spinner" aria-hidden="true"></span><span>正在提交…</span>':"<span>注册并申请加入</span>"}
          </button>
        </fieldset>
      </form>
    `}function Ft(){const m=Pi(F),w=Ea(Ve),M=w>=$n*.8?`${w} / ${$n}`:"",J=`
      <span data-role="ap-novcode-wrap" ${ze?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-ap-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-ap-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-ap-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `;return`
      <p class="au-lead">提交企业信息，经 PACOM 审核通过后开通机构。</p>
      <form class="au-reg-form" data-reg-form="apply" novalidate>
        <fieldset ${He?"disabled":""}>
          <div class="au-field ${_.ap_org?"bad":""}" data-f="ap_org">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-ap_org">机构名称</label>
                ${Un("au-ap-org-info","机构名称说明",["请填写营业执照等登记证书上的完整名称。"])}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-ap_org" name="ap_org" class="au-in" type="text" autocomplete="organization" value="${n(K)}" aria-invalid="${_.ap_org?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_org-err" aria-live="polite">${n(_.ap_org??"")}</p>
          </div>

          <div class="au-field ${_.ap_region?"bad":""}" data-f="ap_region">
            <div class="au-lab"><label for="au-ap_prov">所在地区</label></div>
            <div class="au-row-eq">
              <div class="au-select-wrap">
                <select id="au-ap_prov" name="ap_prov" class="au-select ${F?"":"is-placeholder"}" aria-label="省份" aria-invalid="${_.ap_region?"true":"false"}">
                  <option value="" ${F?"":"selected"}>省份</option>
                  ${Pl.map(([be])=>`<option value="${n(be)}" ${F===be?"selected":""}>${n(be)}</option>`).join("")}
                </select>
                ${zi}
              </div>
              <div class="au-select-wrap">
                <select id="au-ap_city" name="ap_city" class="au-select ${ge?"":"is-placeholder"}" aria-label="城市" ${F?"":"disabled"} aria-invalid="${_.ap_region?"true":"false"}">
                  <option value="" ${ge?"":"selected"}>城市</option>
                  ${m.map(be=>`<option value="${n(be)}" ${ge===be?"selected":""}>${n(be)}</option>`).join("")}
                </select>
                ${zi}
              </div>
            </div>
            <p class="au-err" id="au-ap_region-err" aria-live="polite">${n(_.ap_region??"")}</p>
          </div>

          <div class="au-field ${_.ap_name?"bad":""}" data-f="ap_name">
            <div class="au-lab"><label for="au-ap_name">姓名</label></div>
            <div class="au-ctl">
              <input id="au-ap_name" name="ap_name" class="au-in" type="text" autocomplete="name" value="${n(We)}" aria-invalid="${_.ap_name?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_name-err" aria-live="polite">${n(_.ap_name??"")}</p>
          </div>

          <div class="au-field ${_.ap_dept?"bad":""}" data-f="ap_dept">
            <div class="au-lab"><label for="au-ap_dept">部门 / 职务<span class="fld-opt">选填</span></label></div>
            <div class="au-ctl">
              <input id="au-ap_dept" name="ap_dept" class="au-in" type="text" autocomplete="organization-title" value="${n(le)}" aria-invalid="${_.ap_dept?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_dept-err" aria-live="polite">${n(_.ap_dept??"")}</p>
          </div>

          <div class="au-field ${_.ap_email?"bad":""}" data-f="ap_email">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-ap_email">电子邮箱</label>
                ${Un("au-ap-email-info","电子邮箱说明",["审核结果与机构开通链接将发送至此邮箱，请填写常用工作邮箱。"])}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-ap_email" name="ap_email" class="au-in" type="email" inputmode="email" autocomplete="email" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(je)}" aria-invalid="${_.ap_email?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_email-err" aria-live="polite">${n(_.ap_email??"")}</p>
          </div>

          <div class="au-field ${_.ap_phone?"bad":""}" data-f="ap_phone">
            <div class="au-lab"><label for="au-ap_phone">手机号码</label></div>
            <div class="au-ctl">
              <input id="au-ap_phone" name="ap_phone" class="au-in has-code-btn" type="tel" inputmode="tel" autocomplete="tel" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n($e)}" aria-invalid="${_.ap_phone?"true":"false"}" />
              <button type="button" class="au-suffix au-getcode" data-act="ap-send-code" ${N>0?"disabled":""}>
                ${N>0?`${N} 秒后重发`:ze?"重新获取":"获取验证码"}
              </button>
            </div>
            <p class="au-err" id="au-ap_phone-err" aria-live="polite">${n(_.ap_phone??"")}</p>
            <p class="au-hint" id="au-ap_phone-hint" role="status" aria-live="polite">${ze?`验证码已发送至 ${n(ze)}`:""}</p>
          </div>

          <div class="au-field ${_.ap_sms?"bad":""}" data-f="ap_sms">
            <div class="au-lab">
              <label for="au-ap_sms">短信验证码</label>
              ${J}
            </div>
            <div class="au-ctl">
              <input id="au-ap_sms" name="ap_sms" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(Ge)}" aria-invalid="${_.ap_sms?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_sms-err" aria-live="polite">${n(_.ap_sms??"")}</p>
          </div>

          <div class="au-field ${_.ap_overview?"bad":""}" data-f="ap_overview">
            <div class="au-lab"><label for="au-ap_overview">项目概况<span class="fld-opt">选填</span></label></div>
            <div class="ws-textarea-shell au-note-shell">
              <textarea id="au-ap_overview" name="ap_overview" class="au-in au-ta au-ta-std" rows="3" aria-invalid="${_.ap_overview?"true":"false"}">${n(Ve)}</textarea>
              <button type="button" class="ws-resize" data-space-resize="au-ap_overview" aria-label="调整项目概况输入框高度；按上下方向键调整"></button>
            </div>
            <p class="au-err" id="au-ap_overview-err" aria-live="polite">${n(_.ap_overview??"")}</p>
            <p class="au-hint au-char-count" id="au-ap_overview-count" ${M?"":"hidden"}>${n(M)}</p>
          </div>

          ${yt("au-ap_consent","ap_consent",Be,"ap_consent")}

          <div class="au-ferr" id="au-reg-ferr" role="alert" ${ne?"":"hidden"}>
            ${Ya}
            <span data-role="ferr-text">${n(ne)}</span>
          </div>

          <button type="submit" class="au-primary" ${He?"disabled":""}>
            ${He?'<span class="au-spinner" aria-hidden="true"></span><span>正在提交…</span>':"<span>提交开通申请</span>"}
          </button>
        </fieldset>
      </form>
    `}async function Ut(){const m=Jo(P);if(m){_.jn_account=m,Oe("jn_account"),e.querySelector("#au-jn_account")?.focus({preventScroll:!0});return}delete _.jn_account,Oe("jn_account");const w=zt(P),M=++Fe,J=e.querySelector('[data-act="jn-send-code"]');J&&(J.disabled=!0,J.textContent="发送中…");try{const be=await t.sendVerificationCode({target:w,purpose:"register_join",consentAcceptedAt:new Date().toISOString()});if(o||M!==Fe||zt(P)!==w)return;te=be.maskedTarget||Xa(w);const Ee=e.querySelector("#au-jn_account-hint");Ee&&(Ee.textContent=`验证码已发送至 ${te}`);const Te=e.querySelector('[data-role="jn-novcode-wrap"]');Te&&(Te.hidden=!1),pe(be.cooldownSeconds||60),J&&(J.disabled=!0,J.textContent=`${ce} 秒后重发`),e.querySelector("#au-jn_vcode")?.focus({preventScroll:!0})}catch(be){if(o||M!==Fe||zt(P)!==w)return;J&&(J.disabled=!1,J.textContent=te?"重新获取":"获取验证码"),ne=be instanceof Error?be.message:"暂时无法发送验证码，请稍后再试。",De()}}async function Qt(){const m=Pa($e);if(m){_.ap_phone=m,Oe("ap_phone"),e.querySelector("#au-ap_phone")?.focus({preventScroll:!0});return}delete _.ap_phone,Oe("ap_phone");const w=zt($e),M=++T,J=e.querySelector('[data-act="ap-send-code"]');J&&(J.disabled=!0,J.textContent="发送中…");try{const be=await t.sendVerificationCode({target:w,purpose:"org_apply",consentAcceptedAt:new Date().toISOString()});if(o||M!==T||zt($e)!==w)return;ze=be.maskedTarget||Xa(w);const Ee=e.querySelector("#au-ap_phone-hint");Ee&&(Ee.textContent=`验证码已发送至 ${ze}`);const Te=e.querySelector('[data-role="ap-novcode-wrap"]');Te&&(Te.hidden=!1),Se(be.cooldownSeconds||60),J&&(J.disabled=!0,J.textContent=`${N} 秒后重发`),e.querySelector("#au-ap_sms")?.focus({preventScroll:!0})}catch(be){if(o||M!==T||zt($e)!==w)return;J&&(J.disabled=!1,J.textContent=ze?"重新获取":"获取验证码"),ne=be instanceof Error?be.message:"暂时无法发送验证码，请稍后再试。",De()}}function Ia(m){const w=m.querySelector("#au-jn_code"),M=m.querySelector("#au-jn_name"),J=m.querySelector("#au-jn_dept"),be=m.querySelector("#au-jn_account"),Ee=m.querySelector("#au-jn_vcode"),Te=m.querySelector("#au-jn_pwd"),Ke=m.querySelector("#au-jn_consent");w?.addEventListener("input",()=>{Pe=Bi(w.value),w.value=Pe,(_.jn_code||ne)&&(delete _.jn_code,ne="",Oe("jn_code"),De()),Jt(Pe)}),M?.addEventListener("input",()=>{C=M.value,(_.jn_name||ne)&&(delete _.jn_name,ne="",Oe("jn_name"),De())}),J?.addEventListener("input",()=>{z=J.value,_.jn_dept&&(delete _.jn_dept,Oe("jn_dept"))}),be?.addEventListener("input",()=>{if(P=be.value,Fe+=1,te||ce>0){te="",ht();const Je=m.querySelector("#au-jn_account-hint");Je&&(Je.textContent="");const st=m.querySelector('[data-role="jn-novcode-wrap"]');st&&(st.hidden=!0),it.close();const Ye=m.querySelector('[data-act="jn-send-code"]');Ye&&(Ye.disabled=!1,Ye.textContent="获取验证码")}(_.jn_account||ne)&&(delete _.jn_account,ne="",Oe("jn_account"),De())}),Ee?.addEventListener("input",()=>{W=Ee.value.replace(/\D/g,"").slice(0,6),Ee.value=W,(_.jn_vcode||ne)&&(delete _.jn_vcode,ne="",Oe("jn_vcode"),De())}),Te?.addEventListener("input",()=>{ve=Te.value,(_.jn_pwd||ne)&&(delete _.jn_pwd,ne="",Oe("jn_pwd"),De())}),Ke?.addEventListener("change",()=>{ot=Ke.checked,ot&&_.jn_consent&&(delete _.jn_consent,Oe("jn_consent"))}),m.querySelector('[data-act="jn-toggle-eye"]')?.addEventListener("click",Je=>{qe=!qe;const st=Je.currentTarget;if(Te){const Ye=Te.selectionStart,Le=Te.selectionEnd;Te.type=qe?"text":"password",Te.focus({preventScroll:!0}),Ye!==null&&Le!==null&&Te.setSelectionRange(Ye,Le)}st.setAttribute("aria-label",qe?"隐藏密码":"显示密码"),st.innerHTML=qe?Qa:Ja}),m.querySelector('[data-act="jn-send-code"]')?.addEventListener("click",Je=>{const st=Jo(P);if(st){_.jn_account=st,Oe("jn_account"),be?.focus({preventScroll:!0});return}if(!ot){p=()=>{ot=!0,Ke&&(Ke.checked=!0),delete _.jn_consent,Oe("jn_consent"),Ut()},mt("consent_ask",Je.currentTarget);return}Ut()}),m.querySelector('form[data-reg-form="join"]')?.addEventListener("submit",async Je=>{if(Je.preventDefault(),He)return;_={},ne="",S&&(S="",m.querySelector('[data-role="jn-form-notice"]')?.remove());const st=Pe.replace(/\D/g,"");if(st.length!==9)_.jn_code="请输入 9 位机构邀请码";else if(!G){const tt=++D;de=!0;try{const at=await t.resolveInviteCode(st);if(o||tt!==D)return;de=!1,at.valid&&at.organizationName?(G=at.organizationName,Ot()):_.jn_code=at.message??"邀请码不正确或已失效，请向机构管理员确认。"}catch(at){if(o||tt!==D)return;de=!1,_.jn_code=at instanceof Error?at.message:"暂时无法核验邀请码，请稍后再试。"}}C.trim()?Ea(C.trim())>On&&(_.jn_name=`姓名不超过 ${On} 个字`):_.jn_name="请输入姓名",Ea(z.trim())>Yo&&(_.jn_dept=`部门 / 职务不超过 ${Yo} 个字`);const Ye=Jo(P);Ye&&(_.jn_account=Ye),/^\d{6}$/.test(W.trim())||(_.jn_vcode="请输入 6 位验证码");const Le=Ys(ve);Le&&(_.jn_pwd=Le),ot||(_.jn_consent=Ns);for(const tt of["jn_code","jn_name","jn_dept","jn_account","jn_vcode","jn_pwd","jn_consent"])Oe(tt);if(De(),Object.keys(_).length>0){const tt=Object.keys(_)[0];m.querySelector(`#au-${tt}`)?.focus({preventScroll:!0});return}He=!0,ct("正在提交…","注册并申请加入");try{if(c=await t.registerAndJoin({inviteCode:st,displayName:C.trim(),departmentTitle:z.trim()||void 0,account:zt(P),verificationCode:W.trim(),password:ve,consentAcceptedAt:new Date().toISOString()}),o)return;He=!1,se()}catch(tt){if(o)return;He=!1,ne=tt instanceof Error?tt.message:"暂时无法提交申请，请稍后再试。",ct("正在提交…","注册并申请加入"),De()}})}function qa(m){Ul(m);const w=m.querySelector("#au-ap_org"),M=m.querySelector("#au-ap_prov"),J=m.querySelector("#au-ap_city"),be=m.querySelector("#au-ap_name"),Ee=m.querySelector("#au-ap_dept"),Te=m.querySelector("#au-ap_email"),Ke=m.querySelector("#au-ap_phone"),Je=m.querySelector("#au-ap_sms"),st=m.querySelector("#au-ap_overview"),Ye=m.querySelector("#au-ap_overview-count"),Le=m.querySelector("#au-ap_consent");w?.addEventListener("input",()=>{K=w.value,(_.ap_org||ne)&&(delete _.ap_org,ne="",Oe("ap_org"),De())}),M?.addEventListener("change",()=>{F=M.value,M.classList.toggle("is-placeholder",!F);const tt=Pi(F);ge=tt.length===1?tt[0]:"",J&&(J.disabled=!F,J.innerHTML=`<option value="" ${ge?"":"selected"}>城市</option>`+tt.map(at=>`<option value="${n(at)}" ${ge===at?"selected":""}>${n(at)}</option>`).join(""),J.classList.toggle("is-placeholder",!ge)),F&&ge&&_.ap_region&&(delete _.ap_region,Oe("ap_region"))}),J?.addEventListener("change",()=>{ge=J.value,J.classList.toggle("is-placeholder",!ge),F&&ge&&_.ap_region&&(delete _.ap_region,Oe("ap_region"))}),be?.addEventListener("input",()=>{We=be.value,(_.ap_name||ne)&&(delete _.ap_name,ne="",Oe("ap_name"),De())}),Ee?.addEventListener("input",()=>{le=Ee.value,_.ap_dept&&(delete _.ap_dept,Oe("ap_dept"))}),Te?.addEventListener("input",()=>{je=Te.value,(_.ap_email||ne)&&(delete _.ap_email,ne="",Oe("ap_email"),De())}),Ke?.addEventListener("input",()=>{if($e=Ke.value,T+=1,ze||N>0){ze="",$();const tt=m.querySelector("#au-ap_phone-hint");tt&&(tt.textContent="");const at=m.querySelector('[data-role="ap-novcode-wrap"]');at&&(at.hidden=!0),it.close();const wt=m.querySelector('[data-act="ap-send-code"]');wt&&(wt.disabled=!1,wt.textContent="获取验证码")}(_.ap_phone||ne)&&(delete _.ap_phone,ne="",Oe("ap_phone"),De())}),Je?.addEventListener("input",()=>{Ge=Je.value.replace(/\D/g,"").slice(0,6),Je.value=Ge,(_.ap_sms||ne)&&(delete _.ap_sms,ne="",Oe("ap_sms"),De())}),st?.addEventListener("input",()=>{Ve=st.value;const tt=Ea(Ve);Ye&&(tt>=$n*.8?(Ye.textContent=`${tt} / ${$n}`,Ye.hidden=!1):Ye.hidden=!0),_.ap_overview&&tt<=$n&&(delete _.ap_overview,Oe("ap_overview"))}),Le?.addEventListener("change",()=>{Be=Le.checked,Be&&_.ap_consent&&(delete _.ap_consent,Oe("ap_consent"))}),m.querySelector('[data-act="ap-send-code"]')?.addEventListener("click",tt=>{const at=Pa($e);if(at){_.ap_phone=at,Oe("ap_phone"),Ke?.focus({preventScroll:!0});return}if(!Be){p=()=>{Be=!0,Le&&(Le.checked=!0),delete _.ap_consent,Oe("ap_consent"),Qt()},mt("consent_ask",tt.currentTarget);return}Qt()}),m.querySelector('form[data-reg-form="apply"]')?.addEventListener("submit",async tt=>{if(tt.preventDefault(),He)return;_={},ne="",K.trim()?Ea(K.trim())>yl&&(_.ap_org=`机构名称不超过 ${yl} 个字`):_.ap_org="请输入机构名称",(!F||!ge)&&(_.ap_region="请选择所在地区"),We.trim()?Ea(We.trim())>On&&(_.ap_name=`姓名不超过 ${On} 个字`):_.ap_name="请输入姓名",Ea(le.trim())>Yo&&(_.ap_dept=`部门 / 职务不超过 ${Yo} 个字`),Wn(je)||(_.ap_email="请输入有效的电子邮箱");const at=Pa($e);at&&(_.ap_phone=at),/^\d{6}$/.test(Ge.trim())||(_.ap_sms="请输入 6 位短信验证码"),Ea(Ve)>$n&&(_.ap_overview=`项目概况不超过 ${$n} 个字`),Be||(_.ap_consent=Ns);for(const wt of["ap_org","ap_region","ap_name","ap_dept","ap_email","ap_phone","ap_sms","ap_overview","ap_consent"])Oe(wt);if(De(),Object.keys(_).length>0){const wt=Object.keys(_)[0],rn=wt==="ap_region"?F?"au-ap_city":"au-ap_prov":`au-${wt}`;m.querySelector(`#${rn}`)?.focus({preventScroll:!0});return}He=!0,ct("正在提交…","提交开通申请");try{if(b=await t.submitOrgApplication({organizationName:K.trim(),province:F,city:ge,contactName:We.trim(),departmentTitle:le.trim()||void 0,email:zt(je),phone:zt($e),smsCode:Ge.trim(),projectOverview:Ve.trim()||void 0,consentAcceptedAt:new Date().toISOString()}),o)return;He=!1,se()}catch(wt){if(o)return;He=!1,ne=wt instanceof Error?wt.message:"暂时无法提交开通申请，请稍后再试。",ct("正在提交…","提交开通申请"),De()}})}function Rt(){it.close();const m=e.querySelector('[data-role="reg-body-host"]');if(!m)return;m.setAttribute("aria-labelledby","au-tab-"+s);const w=s==="join"?"register-join":"org-application",M=t.authCapabilities.has(w)?"":`<div class="au-notice-soft au-form-notice" role="status">${Hn}<span>${os[w]}</span></div>`;s==="join"?(m.innerHTML=M+Kt(),Ia(m)):(m.innerHTML=M+Ft(),qa(m))}function Vt(m,w=!1){s===m||He||(s=m,_={},ne="",S="",e.querySelectorAll('[data-act="switch-reg-tab"]').forEach(M=>{const J=M.dataset.tab===m;M.setAttribute("aria-selected",String(J)),M.tabIndex=J?0:-1,J&&w&&M.focus({preventScroll:!0})}),Yn(e),Rt(),e.querySelector(".au-left")?.scrollTo({top:0}))}function Aa(){if(b)return{title:"开通申请已提交 ｜ PACOM Station",bodyHtml:`
          <h1 class="au-h1">开通申请已提交</h1>
          <p class="au-lead">预计在 1 至 2 个工作日内完成审核。审核通过后，我们会将开通链接发送至你的邮箱。</p>
          <div class="au-summary-card">
            <div class="au-summary-row">
              <span class="au-summary-k">申请单号</span>
              <span class="au-summary-v au-summary-v-copy is-tabular">
                <span>${n(b.applicationId)}</span>
                <button type="button" class="au-summary-copy-btn" data-act="copy-receipt" data-copy-val="${n(b.applicationId)}" aria-label="复制申请单号" title="复制申请单号">${yo}</button>
              </span>
            </div>
            <div class="au-summary-row"><span class="au-summary-k">申请机构</span><span class="au-summary-v">${n(b.organizationName)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">通知邮箱</span><span class="au-summary-v is-tabular">${n(b.maskedEmail)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">当前状态</span><span class="au-status-pill au-status-pill--pending">待审核</span></div>
          </div>
          <button type="button" class="au-secondary" data-act="back-login"><span>返回登录</span></button>
        `};const m=c;return{title:"加入申请已提交 ｜ PACOM Station",bodyHtml:`
        <h1 class="au-h1">加入申请已提交</h1>
        <p class="au-lead">已提交至<b>${n(m.organizationName)}</b>，管理员批准后将发送登录通知。</p>
        <div class="au-summary-card">
          <div class="au-summary-row">
            <span class="au-summary-k">申请单号</span>
            <span class="au-summary-v au-summary-v-copy is-tabular">
              <span>${n(m.requestId)}</span>
              <button type="button" class="au-summary-copy-btn" data-act="copy-receipt" data-copy-val="${n(m.requestId)}" aria-label="复制申请单号" title="复制申请单号">${yo}</button>
            </span>
          </div>
          <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${n(m.organizationName)}</span></div>
          <div class="au-summary-row"><span class="au-summary-k">登录账户</span><span class="au-summary-v is-tabular">${n(m.maskedAccount)}</span></div>
          <div class="au-summary-row"><span class="au-summary-k">当前状态</span><span class="au-status-pill au-status-pill--pending">待管理员审批</span></div>
        </div>
        <div class="au-ferr" id="au-reg-ferr" role="alert" ${ne?"":"hidden"}>
          ${Ya}
          <span data-role="ferr-text">${n(ne)}</span>
        </div>
        <button type="button" class="au-secondary" data-act="back-login"><span>返回登录</span></button>
        ${t.withdrawJoinApplication?`
          <div class="au-quiet-action">
            <button type="button" class="au-quiet-btn" data-act="ask-withdraw" ${g?"disabled":""}>${g?"正在撤回…":"撤回申请"}</button>
          </div>`:""}
      `}}function Ua(m){L(),H=m,oe=window.setInterval(()=>{H-=1,H<=0&&L();const w=e.querySelector('[data-act="iv-send-sec"]');w&&(w.disabled=H>0,w.textContent=H>0?`${H} 秒后重发`:ee?"重新获取":"获取验证码")},1e3)}function la(m){return m.requiredSecondaryChannel!==void 0?m.requiredSecondaryChannel:Ar(m.kind,m.role,m.targetChannel)}function ln(m){return zt(m).toLowerCase().replace(/[\s\-()]/g,"")}function It(m,w){if(!m)return!1;const M=ln(w.targetValue);if(!M)return!1;const J=w.targetChannel==="email"?m.email:m.phone;return!!J&&ln(J)===M}async function Pt(m){const w=m==="phone"?Pa(X):Wn(X)?"":"请输入有效的电子邮箱";if(w){_.iv_sec=w,Oe("iv_sec"),e.querySelector("#au-iv_sec")?.focus({preventScroll:!0});return}delete _.iv_sec,Oe("iv_sec");const M=zt(X),J=++ue,be=e.querySelector('[data-act="iv-send-sec"]');be&&(be.disabled=!0,be.textContent="发送中…");try{const Ee=await t.sendVerificationCode({target:M,purpose:"bind",consentAcceptedAt:new Date().toISOString()});if(o||J!==ue||zt(X)!==M)return;ee=Ee.maskedTarget||Xa(M);const Te=e.querySelector("#au-iv_sec-hint");Te&&(Te.textContent=`验证码已发送至 ${ee}`);const Ke=e.querySelector('[data-role="iv-novcode-wrap"]');Ke&&(Ke.hidden=!1),Ua(Ee.cooldownSeconds||60),be&&(be.disabled=!0,be.textContent=`${H} 秒后重发`),e.querySelector("#au-iv_seccode")?.focus({preventScroll:!0})}catch(Ee){if(o||J!==ue||zt(X)!==M)return;be&&(be.disabled=!1,be.textContent=ee?"重新获取":"获取验证码"),ne=Ee instanceof Error?Ee.message:"暂时无法发送验证码，请稍后再试。",De()}}function ea(){if(y)return{title:"核验链接 ｜ PACOM Station",bodyHtml:`
          <div class="au-loading-state" role="status" aria-live="polite">
            <span class="au-spinner au-spinner--muted" aria-hidden="true"></span>
            <span>正在核验链接…</span>
          </div>
        `};if(E&&E.status==="accepted"){const Ye=E.kind==="owner",Le=Ye?"机构已完成开通":"邀请已被接受",tt=u?`该${Ye?"开通":"邀请"}链接已完成激活，你可以直接进入工作区访问<b>${n(E.organizationName)}</b>。`:`该${Ye?"开通":"邀请"}链接已完成激活，你可以直接登录访问<b>${n(E.organizationName)}</b>。`;return{title:`${Le} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${Le}</h1>
          <p class="au-lead">${tt}</p>
          <button type="button" class="au-secondary" data-act="${u?"iv-back-ws":"back-login"}"><span>${u?"进入工作区":"前往登录"}</span></button>
        `}}if(B||!E||E.status!=="pending"){const Ye=E?.kind==="owner",Le=E?.organizationName?n(E.organizationName):"",tt=E?.inviterName?n(E.inviterName):"机构管理员";let at="邀请链接已失效",wt="此链接无效或已过期，请联系邀请人或机构管理员重新发送。";return B==="unavailable"?(at="暂时无法核验邀请",wt=n(os.invitation)):B==="temporary"?(at="暂时无法核验链接",wt="暂时无法读取邀请信息，请稍后重试。"):E?.status==="expired"?(at=Ye?"开通链接已过期":"邀请链接已过期",wt=Ye?`开通${Le?`<b>${Le}</b>的`:""}链接已过期，请联系支持团队重新发送。`:`加入${Le?`<b>${Le}</b>的`:""}邀请链接已过期，请联系${tt}重新发送。`):E?.status==="revoked"&&(at=Ye?"开通链接已撤销":"邀请已撤销",wt=Ye?`开通${Le?`<b>${Le}</b>的`:""}链接已被撤销，请联系支持团队重新发送。`:`加入${Le?`<b>${Le}</b>的`:""}邀请已被撤销，如需加入请联系${tt}重新发送。`),{title:`${at} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${at}</h1>
          <p class="au-lead">${wt}</p>
          ${B==="temporary"?'<button type="button" class="au-primary" data-act="iv-retry">重试</button>':""}
          <button type="button" class="au-secondary" data-act="${u?"iv-back-ws":"back-login"}"><span>${u?"返回工作区":"返回登录"}</span></button>
        `}}const m=E,w=m.kind==="owner",M=w?"开通机构":"加入机构",J=m.targetChannel==="phone"?"受邀手机号码":"受邀电子邮箱",be=m.targetChannel==="phone"?Oi(m.targetValue):m.targetValue;if(u){if(It(u,m)){const at=w?`<b>${n(m.organizationName)}</b>已审核通过，确认后即以机构管理员身份完成开通。<span class="au-lead-meta">有效期至 ${n(m.expiresAt)}</span>`:`${n(m.inviterName||"机构管理员")}邀请你以${n(m.roleLabel||"成员")}身份加入<b>${n(m.organizationName)}</b>。<span class="au-lead-meta">有效期至 ${n(m.expiresAt)}</span>`;return{title:`${M} ｜ PACOM Station`,bodyHtml:`
            <h1 class="au-h1">${M}</h1>
            <p class="au-lead">${at}</p>
            <div class="au-summary-card">
              <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${n(m.organizationName)}</span></div>
              <div class="au-summary-row"><span class="au-summary-k">授予角色</span><span class="au-summary-v">${n(m.roleLabel||(w?"机构管理员":"成员"))}</span></div>
              <div class="au-summary-row"><span class="au-summary-k">当前账户</span><span class="au-summary-v is-tabular">${n(u.displayName)} ｜ ${n(be)}</span></div>
            </div>
            <div class="au-ferr" id="au-reg-ferr" role="alert" ${ne?"":"hidden"}>
              ${Ya}
              <span data-role="ferr-text">${n(ne)}</span>
            </div>
            <button type="button" class="au-primary" data-act="iv-confirm-join" ${He?"disabled":""}>
              ${He?'<span class="au-spinner" aria-hidden="true"></span><span>正在处理…</span>':`<span>${w?"确认开通":"确认加入"}</span>`}
            </button>
            <div class="au-quiet-action">
              <button type="button" class="au-quiet-btn" data-act="iv-back-ws">返回工作区</button>
            </div>
          `}}const Ye=Xa(m.targetValue),Le=u.email||(u.phone?Oi(u.phone):"");return{title:"请切换至受邀账户 ｜ PACOM Station",bodyHtml:`
          <h1 class="au-h1">请切换至受邀账户</h1>
          <p class="au-lead">${w?`该开通链接面向 <b>${n(Ye)}</b> 开通${n(m.organizationName)}，与当前登录账户不一致。`:`该邀请面向 <b>${n(Ye)}</b> 加入${n(m.organizationName)}，与当前登录账户不一致。`}</p>
          <div class="au-summary-card">
            <div class="au-summary-row"><span class="au-summary-k">当前账户</span><span class="au-summary-v is-tabular">${n(u.displayName)}${Le?` ｜ ${n(Le)}`:""}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">受邀账户</span><span class="au-summary-v is-tabular">${n(Ye)}</span></div>
          </div>
          <button type="button" class="au-primary" data-act="iv-switch-account"><span>切换账户登录</span></button>
          <div class="au-quiet-action">
            <button type="button" class="au-quiet-btn" data-act="iv-back-ws">返回工作区</button>
          </div>
        `}}if(m.accountExists){const Ye=w?`<b>${n(m.organizationName)}</b>已审核通过，请先登录已有账户完成开通。<span class="au-lead-meta">有效期至 ${n(m.expiresAt)}</span>`:`${n(m.inviterName||"机构管理员")}邀请你以${n(m.roleLabel||"成员")}身份加入<b>${n(m.organizationName)}</b>，请先登录已有账户完成确认。<span class="au-lead-meta">有效期至 ${n(m.expiresAt)}</span>`;return{title:`${M} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${M}</h1>
          <p class="au-lead">${Ye}</p>
          <div class="au-summary-card">
            <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${n(m.organizationName)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">授予角色</span><span class="au-summary-v">${n(m.roleLabel||(w?"机构管理员":"成员"))}</span></div>
            <div class="au-summary-row">
              <span class="au-summary-k">受邀账户</span>
              <span class="au-summary-v au-summary-v-copy is-tabular">
                <span>${n(be)}</span>
                <span class="au-status-pill au-status-pill--neutral">已注册</span>
              </span>
            </div>
          </div>
          <button type="button" class="au-primary" data-act="iv-go-login"><span>${w?"登录并开通":"登录并加入"}</span></button>
        `}}const Ee=w?`<b>${n(m.organizationName)}</b>已审核通过，设置密码后即以机构管理员身份开通。<span class="au-lead-meta">有效期至 ${n(m.expiresAt)}</span>`:`${n(m.inviterName||"机构管理员")}邀请你以${n(m.roleLabel||"成员")}身份加入<b>${n(m.organizationName)}</b>。<span class="au-lead-meta">有效期至 ${n(m.expiresAt)}</span>`,Te=w?"完成开通":"注册并加入",Ke=la(m),Je=w?`
        <div class="au-field">
          <div class="au-lab">
            <span class="au-lab-t">管理员账户</span>
            <span class="au-lab-status">${Ri}<span>已核验</span></span>
          </div>
          <div class="au-verified-card">
            <div class="au-verified-row">
              <span class="au-verified-k">${m.targetChannel==="phone"?"手机号码":"电子邮箱"}</span>
              <span class="au-verified-v">${n(be)}</span>
            </div>
            ${m.verifiedSecondaryMasked?`
              <div class="au-verified-row">
                <span class="au-verified-k">${m.targetChannel==="phone"?"电子邮箱":"手机号码"}</span>
                <span class="au-verified-v">${n(m.verifiedSecondaryMasked)}</span>
              </div>`:""}
          </div>
        </div>`:`
        <div class="au-field">
          <div class="au-lab">
            <span class="au-lab-t">${J}</span>
            <span class="au-lab-status">${Ri}<span>已核验</span></span>
          </div>
          <div class="au-locked-card">
            <span class="au-locked-val">${n(be)}</span>
          </div>
        </div>`,st=Ke?(()=>{const Ye=Ke==="phone",Le=Ye?"手机号码":"电子邮箱",tt=Ye?"用于新设备登录、敏感操作与重置密码时的身份验证。":"机构管理员须绑定电子邮箱，用于接收订单、续费与安全通知。",at=Ye?"短信验证码":"邮件验证码",wt=Ye?"请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。":"请确认电子邮箱无误并检查垃圾邮件箱；如仍未收到，可点击页脚「联系我们」获取协助。";return`
            <div class="au-field ${_.iv_sec?"bad":""}" data-f="iv_sec">
              <div class="au-lab">
                <span class="au-lab-group">
                  <label for="au-iv_sec">${Le}</label>
                  ${Un("au-iv-sec-info",`${Le}说明`,[tt])}
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_sec" name="iv_sec" class="au-in has-code-btn" type="${Ye?"tel":"email"}" inputmode="${Ye?"tel":"email"}" autocomplete="${Ye?"tel":"email"}" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(X)}" aria-invalid="${_.iv_sec?"true":"false"}" />
                <button type="button" class="au-suffix au-getcode" data-act="iv-send-sec" ${H>0?"disabled":""}>
                  ${H>0?`${H} 秒后重发`:ee?"重新获取":"获取验证码"}
                </button>
              </div>
              <p class="au-err" id="au-iv_sec-err" aria-live="polite">${n(_.iv_sec??"")}</p>
              <p class="au-hint" id="au-iv_sec-hint" role="status" aria-live="polite">${ee?`验证码已发送至 ${n(ee)}`:""}</p>
            </div>

            <div class="au-field ${_.iv_seccode?"bad":""}" data-f="iv_seccode">
              <div class="au-lab">
                <label for="au-iv_seccode">${at}</label>
                <span data-role="iv-novcode-wrap" ${ee?"":"hidden"}>
                  <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-iv-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-iv-novcode-pop"><span>收不到验证码？</span></button>
                  <span id="au-iv-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
                    <span class="ws-info-text">${wt}</span>
                  </span>
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_seccode" name="iv_seccode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(ae)}" aria-invalid="${_.iv_seccode?"true":"false"}" />
              </div>
              <p class="au-err" id="au-iv_seccode-err" aria-live="polite">${n(_.iv_seccode??"")}</p>
            </div>
          `})():"";return{title:`${M} ｜ PACOM Station`,bodyHtml:`
        <h1 class="au-h1">${M}</h1>
        <p class="au-lead">${Ee}</p>
        <form class="au-reg-form" data-reg-form="invite" novalidate>
          <fieldset ${He?"disabled":""}>
            ${Je}

            <div class="au-field ${_.iv_name?"bad":""}" data-f="iv_name">
              <div class="au-lab"><label for="au-iv_name">姓名</label></div>
              <div class="au-ctl">
                <input id="au-iv_name" name="iv_name" class="au-in" type="text" autocomplete="name" value="${n(Y)}" aria-invalid="${_.iv_name?"true":"false"}" />
              </div>
              <p class="au-err" id="au-iv_name-err" aria-live="polite">${n(_.iv_name??"")}</p>
            </div>

            ${st}

            <div class="au-field ${_.iv_pwd?"bad":""}" data-f="iv_pwd">
              <div class="au-lab">
                <span class="au-lab-group">
                  <label for="au-iv_pwd">设置密码</label>
                  ${Un("au-iv-pwd-info","设置密码说明",Ks)}
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_pwd" name="iv_pwd" class="au-in has-suffix" type="${fe?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(Ie)}" aria-invalid="${_.iv_pwd?"true":"false"}" />
                <button type="button" class="au-suffix au-eye" data-act="iv-toggle-eye" aria-controls="au-iv_pwd" aria-label="${fe?"隐藏密码":"显示密码"}">
                  ${fe?Qa:Ja}
                </button>
              </div>
              <p class="au-err" id="au-iv_pwd-err" aria-live="polite">${n(_.iv_pwd??"")}</p>
            </div>

            ${yt("au-iv_consent","iv_consent",xe,"iv_consent")}

            <div class="au-ferr" id="au-reg-ferr" role="alert" ${ne?"":"hidden"}>
              ${Ya}
              <span data-role="ferr-text">${n(ne)}</span>
            </div>

            <button type="submit" class="au-primary" ${He?"disabled":""}>
              ${He?`<span class="au-spinner" aria-hidden="true"></span><span>${w?"正在开通…":"正在提交…"}</span>`:`<span>${Te}</span>`}
            </button>
          </fieldset>
        </form>
      `}}function bt(){e.querySelector('[data-act="iv-retry"]')?.addEventListener("click",()=>{re(!0)}),e.querySelector('[data-act="iv-back-ws"]')?.addEventListener("click",()=>{R(),a.onBackToWorkspace?a.onBackToWorkspace():a.onBackToLogin()}),e.querySelector('[data-act="iv-go-login"]')?.addEventListener("click",()=>{if(!E)return;const st=`#invite?token=${encodeURIComponent(E.token)}`,Ye=E.kind==="owner"?`登录后即可开通${E.organizationName}`:`登录后即可加入${E.organizationName}`;R(),a.onGoLoginForInvite?a.onGoLoginForInvite(E.targetValue,Ye,st):a.onBackToLogin()}),e.querySelector('[data-act="iv-switch-account"]')?.addEventListener("click",()=>{if(!E)return;const st=`#invite?token=${encodeURIComponent(E.token)}`,Le=`请使用 ${Xa(E.targetValue)} 登录以${E.kind==="owner"?"开通机构":"接受邀请"}`;R(),a.onSwitchAccountForInvite?a.onSwitchAccountForInvite(st,Le):a.onBackToLogin()}),e.querySelector('[data-act="iv-confirm-join"]')?.addEventListener("click",async()=>{if(!(He||!E)){He=!0,ne="",se();try{const st=await t.acceptInvitation({token:E.token});if(o)return;R(),a.onAuthenticated(st)}catch(st){if(o)return;He=!1,ne=st instanceof Error?st.message:"暂时无法确认加入，请稍后再试。",se()}}});const m=e.querySelector('form[data-reg-form="invite"]');if(!m||!E)return;const w=e.querySelector("#au-iv_name"),M=e.querySelector("#au-iv_sec"),J=e.querySelector("#au-iv_seccode"),be=e.querySelector("#au-iv_pwd"),Ee=e.querySelector("#au-iv_consent"),Te=E.kind==="owner",Ke=Te?"完成开通":"注册并加入",Je=la(E);w?.addEventListener("input",()=>{Y=w.value,(_.iv_name||ne)&&(delete _.iv_name,ne="",Oe("iv_name"),De())}),M?.addEventListener("input",()=>{if(X=M.value,ue+=1,ee||H>0){ee="",L();const st=e.querySelector("#au-iv_sec-hint");st&&(st.textContent="");const Ye=e.querySelector('[data-role="iv-novcode-wrap"]');Ye&&(Ye.hidden=!0),it.close();const Le=e.querySelector('[data-act="iv-send-sec"]');Le&&(Le.disabled=!1,Le.textContent="获取验证码")}(_.iv_sec||ne)&&(delete _.iv_sec,ne="",Oe("iv_sec"),De())}),J?.addEventListener("input",()=>{ae=J.value.replace(/\D/g,"").slice(0,6),J.value=ae,(_.iv_seccode||ne)&&(delete _.iv_seccode,ne="",Oe("iv_seccode"),De())}),be?.addEventListener("input",()=>{Ie=be.value,(_.iv_pwd||ne)&&(delete _.iv_pwd,ne="",Oe("iv_pwd"),De())}),Ee?.addEventListener("change",()=>{xe=Ee.checked,xe&&_.iv_consent&&(delete _.iv_consent,Oe("iv_consent"))}),e.querySelector('[data-act="iv-send-sec"]')?.addEventListener("click",st=>{if(!Je)return;const Ye=Je==="phone"?Pa(X):Wn(X)?"":"请输入有效的电子邮箱";if(Ye){_.iv_sec=Ye,Oe("iv_sec"),M?.focus({preventScroll:!0});return}if(!xe){p=()=>{xe=!0,Ee&&(Ee.checked=!0),delete _.iv_consent,Oe("iv_consent"),Pt(Je)},mt("consent_ask",st.currentTarget);return}Pt(Je)}),e.querySelector('[data-act="iv-toggle-eye"]')?.addEventListener("click",st=>{fe=!fe;const Ye=st.currentTarget;if(be){const Le=be.selectionStart,tt=be.selectionEnd;be.type=fe?"text":"password",be.focus({preventScroll:!0}),Le!==null&&tt!==null&&be.setSelectionRange(Le,tt)}Ye.setAttribute("aria-label",fe?"隐藏密码":"显示密码"),Ye.innerHTML=fe?Qa:Ja}),m.addEventListener("submit",async st=>{if(st.preventDefault(),He||!E)return;if(_={},ne="",Y.trim()?Ea(Y.trim())>On&&(_.iv_name=`姓名不超过 ${On} 个字`):_.iv_name="请输入姓名",Je){const tt=Je==="phone"?Pa(X):Wn(X)?"":"请输入有效的电子邮箱";tt&&(_.iv_sec=tt),/^\d{6}$/.test(ae.trim())||(_.iv_seccode=Je==="phone"?"请输入 6 位短信验证码":"请输入 6 位邮件验证码")}const Ye=Ys(Ie);Ye&&(_.iv_pwd=Ye),xe||(_.iv_consent=Ns);const Le=Je?["iv_name","iv_sec","iv_seccode","iv_pwd","iv_consent"]:["iv_name","iv_pwd","iv_consent"];for(const tt of Le)Oe(tt);if(De(),Object.keys(_).length>0){const tt=Object.keys(_)[0];e.querySelector(`#au-${tt}`)?.focus({preventScroll:!0});return}He=!0,ct(Te?"正在开通…":"正在提交…",Ke);try{const tt=await t.acceptInvitation({token:E.token,displayName:Y.trim(),password:Ie,consentAcceptedAt:new Date().toISOString(),...Je?{secondaryContact:zt(X),secondaryVerificationCode:ae.trim()}:{}});if(o)return;R(),a.onAuthenticated(tt)}catch(tt){if(o)return;He=!1,ne=tt instanceof Error?tt.message:"暂时无法完成激活，请稍后再试。",ct(Te?"正在开通…":"正在提交…",Ke),De()}})}function Mt(m){m.querySelectorAll('[data-act="back-login"]').forEach(w=>{w.addEventListener("click",()=>{R(),a.onBackToLogin()})})}function Z(m){return`<div class="au-logo">${zl}</div>${m}`}function se(){k?.(),k=null,it.close();let m="";if(c||b){const w=Aa();document.title=w.title,m=w.bodyHtml}else if(f){const w=ea();document.title=w.title,m=w.bodyHtml}else document.title="注册 ｜ PACOM Station",m=`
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
            <main class="au-group">${Z(m)}</main>
          </div>
          ${Ol()}
        </section>
        <aside class="au-art" aria-hidden="true">
          <div class="au-art-frame">
            <img src="./media/auth-hero.webp" alt="" />
          </div>
        </aside>
      </div>
      <div data-role="modal-host"></div>
    `,Mt(e),e.querySelectorAll('[data-act="open-contact"]').forEach(w=>{w.addEventListener("click",M=>{mt("contact",M.currentTarget)})}),e.querySelector('[data-act="ask-withdraw"]')?.addEventListener("click",w=>{!c||!t.withdrawJoinApplication||g||mt("withdraw_confirm",w.currentTarget)}),e.querySelectorAll('[data-act="copy-receipt"]').forEach(w=>{w.addEventListener("click",()=>{const M=w.dataset.copyVal??"";M&&(navigator.clipboard?.writeText&&navigator.clipboard.writeText(M).catch(()=>{}),w.classList.add("is-copied"),w.setAttribute("aria-label","已复制申请单号"),w.innerHTML=Rl,we!==null&&window.clearTimeout(we),we=window.setTimeout(()=>{we=null,w.classList.remove("is-copied"),w.setAttribute("aria-label","复制申请单号"),w.innerHTML=yo},1800))})}),!c&&!b&&!f?(e.querySelectorAll('[data-act="switch-reg-tab"]').forEach(w=>{w.addEventListener("click",()=>{const M=w.dataset.tab;M&&Vt(M,!1)}),w.addEventListener("keydown",M=>{const J=za.indexOf(s);M.key==="ArrowRight"?(M.preventDefault(),Vt(za[(J+1)%za.length],!0)):M.key==="ArrowLeft"?(M.preventDefault(),Vt(za[(J-1+za.length)%za.length],!0)):M.key==="Home"?(M.preventDefault(),Vt(za[0],!0)):M.key==="End"&&(M.preventDefault(),Vt(za[za.length-1],!0))})}),Rt(),Yn(e)):f&&!y&&bt(),k=Vl(e)}function ie(){const m=e.querySelector("main.au-group");if(!m)return;const w=ea();document.title=w.title,m.innerHTML=Z(w.bodyHtml),Mt(m),y||bt()}async function re(m=!1){if(!(o||y)){y=!0,E=null,B=null,m?ie():se();try{const w=await t.getInvitationPreview(I);if(o)return;Pd(w,I)?(E=w,Y=w.prefillName??""):B="temporary"}catch(w){if(o)return;if(!t.authCapabilities.has("invitation"))B="unavailable";else{const M=w&&typeof w=="object"&&"status"in w?w.status:void 0,J=w&&typeof w=="object"&&"code"in w?w.code:void 0;B=M===410||M===404&&J==="NOT_FOUND"?"invalid":"temporary"}}if(y=!1,ie(),!(r||e.querySelector("footer")?.contains(document.activeElement))){if(!u&&E?.status==="pending"&&!E.accountExists){const w=la(E),M=Y.trim()?w?"#au-iv_sec":"#au-iv_pwd":"#au-iv_name";e.querySelector(M)?.focus({preventScroll:!0})}else if(m){const w=e.querySelector('[data-act="iv-retry"]')??e.querySelector("main h1");w?.tagName==="H1"&&(w.tabIndex=-1),w?.focus({preventScroll:!0})}}}}f&&I&&!c&&!b?re():(se(),!f&&!c&&!b&&Pe.replace(/\D/g,"").length===9&&(Jt(Pe),e.querySelector("#au-jn_name")?.focus({preventScroll:!0})))}function Kd(e){const t=e.replace(/^#\/?/,"").split("?")[0]??"";return t==="login"||t==="register"||t==="join"||t==="apply"||t==="invite"}function Yd(e){const t=e.replace(/^#\/?/,""),[a="",o=""]=t.split("?"),s=new URLSearchParams(o);if(a==="invite")return{kind:"invite",inviteToken:(s.get("token")??"").trim()};if(a==="register"||a==="join"||a==="apply"){const r=s.get("tab");return{kind:"register",initialMode:a==="apply"||r==="apply"?"apply":"join",prefillCode:s.get("code")??void 0}}return{kind:"login"}}export{os as A,Dr as F,Mr as P,Na as a,Ud as b,Hd as c,Zd as d,Wd as e,Vd as f,Ae as g,Ka as h,Kd as i,Od as j,_r as k,qi as l,Gd as m,Yd as p,wl as r,an as s,Nd as u,oa as w};
