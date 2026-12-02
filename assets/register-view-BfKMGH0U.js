import{e as Hs,R as xo,n as wn,d as Rn,h as zl,B as Ot,f as Tl,M as no,z as Bl,a as hs,g as Rl}from"./contracts-C5-AyxBQ.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const i of r.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&o(i)}).observe(document,{childList:!0,subtree:!0});function n(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function o(s){if(s.ep)return;s.ep=!0;const r=n(s);fetch(s.href,r)}})();let ys;function Ac(e){ys=e}const Zt={get persistent(){return ys?.persistent??globalThis.localStorage},get tab(){return ys?.tab??globalThis.sessionStorage}};function Oa(e,t,n){const o=e.floors.find(r=>r.id===n),s=o&&e.buildings.find(r=>r.id===o.buildingId);return!!s&&!t.allowedZoneIds?.length&&t.allowedFloorIds.includes(n)&&t.allowedBuildingIds.includes(s.id)&&t.allowedProjectIds.includes(s.projectId)}function Fi(e){const t=e.filter(n=>n.hardwareBinding).length;return t?`仍有 ${e.length} 台登记设备，其中 ${t} 台已绑定。请先解绑，再移除登记设备。`:e.length?`仍有 ${e.length} 台登记设备，移除设备后可删除。`:""}function ca(e){const t=typeof e=="object"&&e!==null&&"status"in e?e.status:void 0,n=typeof e=="object"&&e!==null&&"code"in e?String(e.code??""):"",o=e instanceof Error?e.message:String(e),s=o.replace(/^\s*(?:400|401|403|404|409|500)\s+[A-Z_]+:\s*/i,"").trim()||o;return typeof t=="number"?{status:t===403?"forbidden":"error",detail:s}:{status:n.toUpperCase()==="FORBIDDEN"||/^403\b|\bFORBIDDEN\b|无权/i.test(o)?"forbidden":"error",detail:s}}function Sa(e,t,n){const o=n.allowedZoneIds?.length?new Set(n.allowedZoneIds):null;return e.filter(s=>!(s.floorId!==t||o&&(!s.logicalZoneId||!o.has(s.logicalZoneId))))}function Es(e,t,n,o,s){if(!t.allowedFloorIds.includes(e))return{alarms:[],orders:[]};const r=!!t.allowedZoneIds?.length,i=new Set(Sa(n,e,t).map(m=>m.id)),u=o.filter(m=>m.floorId===e&&(!r||i.has(m.deviceId))),y=new Set(u.map(m=>m.id));return{alarms:u,orders:s.filter(m=>m.floorId===e&&(!r||(m.deviceId?i.has(m.deviceId):!!(m.alarmId&&y.has(m.alarmId)))))}}function Fa(e,t){const n=e.projects.filter(m=>t.allowedProjectIds.includes(m.id)),o=new Set(n.map(m=>m.id)),s=e.buildings.filter(m=>o.has(m.projectId)&&t.allowedBuildingIds.includes(m.id)),r=new Set(s.map(m=>m.id)),i=e.floors.filter(m=>r.has(m.buildingId)&&t.allowedFloorIds.includes(m.id)),u=new Set(i.map(m=>m.id)),y=e.zones.filter(m=>u.has(m.floorId)&&(!t.allowedZoneIds?.length||t.allowedZoneIds.includes(m.id)));return{projects:n,buildings:s,floors:i,zones:y}}function a(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}const Pl={"building-2":'<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>',"chart-column":'<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',"triangle-alert":'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',sparkles:'<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/>',"settings-2":'<path d="M20 7h-9"/><path d="M14 17H5"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/>',network:'<rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',"chevrons-up-down":'<path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',"chevron-left":'<path d="m15 18-6-6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',plus:'<path d="M5 12h14"/><path d="M12 5v14"/>',minus:'<path d="M5 12h14"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',"refresh-cw":'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',"arrow-left":'<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',star:'<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',check:'<path d="M20 6 9 17l-5-5"/>',menu:'<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',settings:'<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',"log-out":'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>',"panel-left":'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/>',"layout-dashboard":'<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',layers:'<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',"map-pin":'<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',list:'<path d="M3 12h.01"/><path d="M3 18h.01"/><path d="M3 6h.01"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M8 6h13"/>',"folder-kanban":'<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/><path d="M8 10v4"/><path d="M12 10v2"/><path d="M16 10v6"/>',waypoints:'<circle cx="12" cy="4.5" r="2.5"/><path d="m10.2 6.3-3.9 3.9"/><circle cx="4.5" cy="12" r="2.5"/><path d="M7 12h10"/><circle cx="19.5" cy="12" r="2.5"/><path d="m13.8 17.7 3.9-3.9"/><circle cx="12" cy="19.5" r="2.5"/>',plug:'<path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/>',calendar:'<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',zap:'<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',"shield-check":'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',"key-round":'<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',"more-horizontal":'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',pencil:'<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',"trash-2":'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>',upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',"clipboard-check":'<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>'};function Ol(e){return e>=20?"1.5":e>=16?"1.75":e>=14?"2":"2.25"}function De(e,t=16,n=""){const o=Ol(t);return`<svg${n?` class="${n}"`:""} width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${o}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;">${Pl[e]}</svg>`}const Wo="pacom.web.spaceScope.v1";function Nl(){try{if(Zt.tab){const e=Zt.tab.getItem(Wo);if(e){const t=JSON.parse(e);if(t&&typeof t=="object"&&"level"in t)return t}}}catch{}return{level:"all-projects"}}let No;function Ja(){return No??=Nl()}function Ya(e){No=e;try{Zt.tab&&Zt.tab.setItem(Wo,JSON.stringify(e))}catch{}return No}function Ul(){try{return!!Zt.tab.getItem(Wo)}catch{return!1}}function Ws(){No={level:"all-projects"};try{Zt.tab&&Zt.tab.removeItem(Wo)}catch{}}function Zs(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面"))return 999;const n=t.match(/(-?\d+)/);if(!n)return 0;const o=Number(n[1]);return t.startsWith("B")?-Math.abs(o):o}function Di(e){if(e==="all")return{level:"all-projects"};const t=e.split(":");return t[0]==="project"&&t[1]?{level:"project",projectId:t[1]}:t[0]==="building"&&t[1]&&t[2]?{level:"building",projectId:t[1],buildingId:t[2]}:t[0]==="floor"&&t[1]&&t[2]&&t[3]?{level:"floor",projectId:t[1],buildingId:t[2],floorId:t[3]}:{level:"all-projects"}}function Dn(e){switch(e.level){case"all-projects":return"all";case"project":return"project:"+e.projectId;case"building":return["building",e.projectId,e.buildingId].join(":");case"floor":return["floor",e.projectId,e.buildingId,e.floorId].join(":")}}function Vl(e){const t=Fa(e.tree,e.session.scope),n=e.maxGranularity??"floor",o=t.projects.map(g=>({key:"project:"+g.id,names:[g.name],level:"project"})),s=new Map(t.projects.map(g=>[g.id,g.name])),r=new Map(t.buildings.map(g=>[g.id,{key:["building",g.projectId,g.id].join(":"),names:[s.get(g.projectId),g.name],parent:"project:"+g.projectId,level:"building"}])),i=new Set(e.alarmFloorIds),u=n==="floor"?[...t.floors].sort((g,C)=>Zs(C.name)-Zs(g.name)).map(g=>{const C=r.get(g.buildingId);return{key:"floor:"+C.key.slice(9)+":"+g.id,names:[...C.names,g.name],parent:C.key,level:"floor",alarm:i.has(g.id)}}):[],y={key:"all",level:"all",names:["全部项目"]},m=[y,...o,...n==="project"?[]:r.values(),...u],f=new Map(m.map(g=>[g.key,g])),p=e.scope??Ja();let h=Dn(p);return n==="project"&&p.level!=="all-projects"&&(h="project:"+p.projectId),n==="building"&&p.level==="floor"&&(h=["building",p.projectId,p.buildingId].join(":")),{choices:m,byKey:f,selected:f.get(h)??y,granularity:n,projectCount:o.length}}function Hl(e){const t=e.selected,n=t.parent?e.byKey.get(t.parent):void 0,o=t.level==="project"?t.key:t.level==="building"?t.parent:n?.parent,s=t.level==="building"?t.key:t.level==="floor"?t.parent:"";return{project:o||e.choices.find(r=>r.level==="project")?.key||"",building:s||e.choices.find(r=>r.level==="building"&&r.parent===(o||e.choices[1]?.key))?.key||"",column:t.level==="all"?"project":t.level,query:""}}function zi(e,t){const{choices:n,selected:o,granularity:s,byKey:r}=e;function i(g,C=!1,v=g.names.at(-1),I=""){const c=g.key===o.key&&!C,E=C&&(t.building===g.key||t.project===g.key);return`<button type="button" class="pacom-space-pop-item${c?" is-active":""}" ${C?"data-space-browse":"data-global-space-pick"}="${a(g.key)}"
      ${C?'aria-label="'+a("浏览"+v+"下级空间")+'"':'aria-current="'+c+'"'} ${E?'data-preview="true"':""}>
      <span class="pacom-space-choice-copy"><span>${a(v)}${g.alarm?'<i class="pacom-elev-dot" aria-label="有告警"></i>':""}</span>${I?"<small>"+a(I)+"</small>":""}</span>
      ${c?De("check",16):C?De("chevron-right",16):""}</button>`}const u=g=>g.normalize("NFKC").toLowerCase().trim(),y=u(t.query).split(/[\s/|｜]+/u).filter(Boolean);if(y.length){const g=n.filter(v=>y.every(I=>u(v.names.join(" ")).includes(I))),C=v=>y.includes(u(v.names.at(-1)))?0:1;return g.sort((v,I)=>C(v)-C(I)),`<div class="pacom-space-pop-col" data-search-results><span class="pacom-space-pop-label" role="status">${g.length?g.length+" 个结果":s==="project"?"未找到匹配项目":"未找到匹配空间"}</span>
      ${g.map(v=>i(v,!1,v.names.at(-1),v.names.slice(0,-1).join(" / "))).join("")}
      ${g.length?"":'<button type="button" class="pacom-btn" data-clear-space-search>清除搜索</button>'}</div>`}function m(g,C,v,I){return`<div class="pacom-space-pop-col" data-space-column="${g}" ${t.column===g?"data-shown":""}>
      ${I?`<button type="button" class="pacom-space-back" data-space-back="${I}" aria-label="返回上一级">${De("chevron-left",14)} 返回</button>`:""}
      <span class="pacom-space-pop-label">${a(C)}</span>${v}</div>`}const f=n[0],p=[m("project","项目",i(f)+n.filter(g=>g.level==="project").map(g=>i(g,s!=="project")).join(""))],h=r.get(t.project);if(h&&s!=="project"){const g=n.filter(v=>v.level==="building"&&v.parent===h.key);p.push(m("building",h.names[0]+" / 楼宇",i(h,!1,"选择整个项目")+g.map(v=>i(v,s==="floor")).join(""),"project"));const C=r.get(t.building);s==="floor"&&C?.parent===h.key&&p.push(m("floor",C.names.at(-1)+" / 楼层",i(C,!1,"选择整栋")+n.filter(v=>v.parent===C.key).map(v=>i(v)).join(""),"building"))}return p.join("")}function Wl(e,t,n){if(!t.projectCount)return"";const o=t.selected.names,s=o.join(" / "),r=o.map((u,y)=>y<o.length-1?`<span class="pacom-path-muted">${a(u)}</span>`:a(u)).join(" ｜ "),i=t.granularity==="project"?"搜索项目":t.granularity==="building"?"搜索项目或楼宇":"搜索项目、楼宇或楼层";return`${e.placement==="content"?"":'<span class="pacom-title-slash" aria-hidden="true">/</span>'}
    <div class="pacom-path-wrap" data-role="global-space-wrap">
      <button type="button" class="pacom-path-trigger" data-global-space-toggle="1" aria-expanded="${e.isOpen}" aria-haspopup="dialog" aria-label="查看范围，${a(s)}" title="${a(s)}">
        <span>${r}</span>${De("chevron-down",16)}</button>
      ${e.isOpen?`<div popover="manual" class="pacom-space-popover pacom-path-popover" role="dialog" aria-label="${t.granularity==="project"?"切换项目":"切换空间"}" data-role="global-space-pop">
        <div class="pacom-space-pop-head">${De("search",16)}<input name="globalSpaceSearch" autocomplete="off" data-global-space-search aria-label="${i}" placeholder="${i}" value="${a(n.query)}">
          <button type="button" class="pacom-space-close" data-close-space aria-label="关闭">${De("x",16)}</button></div>
        <div class="pacom-space-pop-cols">${zi(t,n)}</div></div>`:""}
    </div>`}function Pn(){let e,t,n=!1,o=!1,s,r="",i;const u=new Map;let y,m=!1,f;return{deferWhileComposing(p){return!m||!s?.isConnected?!1:(f=p,!0)},render(p){y?.abort(),m=!1,f=void 0;const h=typeof document>"u"?null:document.activeElement,g=n&&p.isOpen?s:void 0;if(u.clear(),g?.querySelectorAll(".pacom-space-pop-col").forEach(C=>u.set(C.dataset.spaceColumn??"results",C.scrollTop)),r="",h&&g?.contains(h)){const C=["data-global-space-pick","data-space-browse","data-space-back","data-close-space","data-clear-space-search","data-global-space-search"].find(v=>h.hasAttribute(v));r=C?"["+C+'="'+CSS.escape(h.getAttribute(C)??"")+'"]':"[data-global-space-search]"}return s=void 0,i=n&&p.isOpen&&typeof HTMLInputElement<"u"&&h instanceof HTMLInputElement&&h.hasAttribute("data-global-space-search")?[h.selectionStart??0,h.selectionEnd??0]:void 0,e=Vl(p),(!n||!p.isOpen)&&(t=Hl(e)),n=p.isOpen,Wl(p,e,t)},bind(p,h){const g=p.querySelector("button.pacom-path-trigger");o&&g&&(g.focus({preventScroll:!0}),o=!1),g?.addEventListener("click",me=>{me.stopPropagation(),h.onToggle()});function C(me){const he=me.dataset.globalSpacePick;!he||!e?.byKey.has(he)||(o=n,n=!1,h.onPick(Ya(Di(he))))}function v(me){me.querySelectorAll("[data-global-space-pick]").forEach(he=>{he.addEventListener("click",_e=>{_e.stopPropagation(),C(he)})})}if(v(p),!n||!g)return;const I=p.querySelector('[data-role="global-space-pop"]'),c=I?.querySelector("[data-global-space-search]"),E=I?.querySelector(".pacom-space-pop-cols");if(!I||!c||!E)return;s=I,y=new AbortController;const{signal:T}=y;function Y(){m=!1;const me=f;f=void 0,me&&queueMicrotask(()=>{p.isConnected&&me()})}function ne(me=!1){T.aborted||(y?.abort(),n=!1,s=void 0,h.onDismiss(),Y(),I.remove(),g.setAttribute("aria-expanded","false"),me&&g.focus({preventScroll:!0}))}function se(){const me=g.getBoundingClientRect(),he=window.visualViewport,_e=he?.width??innerWidth,re=he?.height??innerHeight,ge=he?.offsetLeft??0,q=he?.offsetTop??0;if(me.bottom<=q||me.top>=q+re||me.right<=ge||me.left>=ge+_e){ne();return}const B=Math.min(_e-16,e.granularity==="floor"?640:e.granularity==="building"?480:Math.max(280,me.width)),X=q+re-me.bottom-14,ee=me.top-q-14,Ce=X<220&&ee>X,We=Math.max(0,Ce?ee:X);I.toggleAttribute("data-narrow",B<520),I.style.width=B+"px",I.style.maxHeight=We+"px",I.style.left=Math.max(ge+8,Math.min(me.left,ge+_e-B-8))+"px",I.style.top=(Ce?me.top-6-I.offsetHeight:me.bottom+6)+"px"}function Se(me=!1){E.innerHTML=zi(e,t),v(E),se(),me&&E.querySelector("[data-shown] .pacom-space-pop-item")?.focus()}I.showPopover?.(),se();const xe=E.querySelector("[aria-current=true]"),H=xe?.closest(".pacom-space-pop-col");!u.size&&xe&&H&&xe.getClientRects().length&&(H.scrollTop+=Math.max(0,xe.getBoundingClientRect().bottom-H.getBoundingClientRect().bottom)),E.querySelectorAll(".pacom-space-pop-col").forEach(me=>{const he=u.get(me.dataset.spaceColumn??"results");he!==void 0&&(me.scrollTop=he)}),r&&(I.querySelector(r)??c).focus({preventScroll:!0}),i&&c.setSelectionRange(...i);function de(){!m&&t.query!==c.value&&(t.query=c.value,Se())}c.addEventListener("compositionstart",()=>{m=!0}),c.addEventListener("compositionend",()=>{Y(),de()}),c.addEventListener("input",de),I.addEventListener("click",me=>{me.stopPropagation();const he=me.target.closest("button");if(!he)return;if(he.hasAttribute("data-close-space"))return ne(!0);if(he.hasAttribute("data-clear-space-search")){c.value=t.query="",Se(),c.focus();return}const _e=he.dataset.spaceBack;if(_e==="project"||_e==="building"){t.column=_e,Se(!0);return}const re=e.byKey.get(he.dataset.spaceBrowse??"");if(re?.level==="project")t.project=re.key,t.building=e.choices.find(ge=>ge.parent===re.key)?.key??"",t.column="building";else if(re?.level==="building")t.building=re.key,t.column="floor";else return;Se(!0)}),I.addEventListener("keydown",me=>{if(me.isComposing||me.keyCode===229)return;if(me.key==="Escape"){me.preventDefault(),me.stopPropagation(),ne(!0);return}if(!["ArrowDown","ArrowUp","Home","End"].includes(me.key)||me.target===c&&["Home","End"].includes(me.key))return;const _e=[...(me.target.closest(".pacom-space-pop-col")??E).querySelectorAll(".pacom-space-pop-item")].filter(B=>B.getClientRects().length);if(!_e.length)return;me.preventDefault();const re=_e.indexOf(document.activeElement),ge=_e.length-1,q=me.key==="Home"?0:me.key==="End"?ge:me.key==="ArrowDown"?Math.min(ge,re+1):re<0?ge:Math.max(0,re-1);_e[q]?.focus()});const F=me=>{me.target instanceof Node&&!I.contains(me.target)&&!g.contains(me.target)&&ne()};document.addEventListener("focusin",F,{signal:T}),document.addEventListener("pointerdown",F,{capture:!0,signal:T}),window.addEventListener("resize",se,{signal:T}),window.visualViewport?.addEventListener("resize",se,{signal:T}),window.visualViewport?.addEventListener("scroll",se,{signal:T}),document.addEventListener("scroll",me=>{I.contains(me.target)||se()},{capture:!0,signal:T});const te=new IntersectionObserver(me=>{me.some(he=>!he.isIntersecting)&&ne()});te.observe(g);const ue=new MutationObserver(()=>{I.isConnected||y?.abort()});ue.observe(p.ownerDocument.body,{childList:!0,subtree:!0}),T.addEventListener("abort",()=>{ue.disconnect(),te.disconnect()},{once:!0})}}}function Zl(e){const t=new Map,n=2e3,o=()=>t.clear(),s=(i,u)=>{const y=t.get(i);if(y&&y.expiresAt>Date.now())return y.promise;const m={promise:u(),expiresAt:1/0};return t.set(i,m),m.promise.then(()=>{m.expiresAt=Date.now()+n},()=>{t.get(i)===m&&t.delete(i)}),m.promise};return{adapter:new Proxy(e,{get(i,u,y){if(u==="subscribeFloorEvents")return(f,p,h,g)=>i.subscribeFloorEvents(f,C=>((C.type==="telemetry.updated"||C.type==="device.connectivity")&&t.delete(`getFloorDevices:${f}`),C.type==="alarm.changed"&&(t.delete(`listAlarms:${f}`),t.delete(`listWorkOrders:${f}`)),p(C)),()=>{t.delete(`getFloorDevices:${f}`),t.delete(`listAlarms:${f}`),t.delete(`listWorkOrders:${f}`),h?.()},g);if(u==="getSpatialTree")return()=>s("getSpatialTree",()=>i.getSpatialTree());if(u==="getFloorDevices")return f=>s(`getFloorDevices:${f}`,()=>i.getFloorDevices(f));if(u==="listAlarms")return f=>s(`listAlarms:${f}`,()=>i.listAlarms(f));if(u==="listWorkOrders")return f=>s(`listWorkOrders:${f}`,()=>i.listWorkOrders(f));const m=Reflect.get(i,u,y);if(typeof m=="function"){const f=String(u),p=f.startsWith("get")||f.startsWith("list")||f.startsWith("subscribe")||f.startsWith("preview");return(...h)=>{p||o();const g=m.apply(i,h);return!p&&g instanceof Promise?g.finally(o):g}}return m}}),clear:o}}const lo=new WeakMap;function Uo(e,t){const n=document.activeElement,o=n&&lo.get(n);return!o||!e.contains(n)?!1:(o.redraw=t,!0)}function Ti(e){const t=lo.get(e);lo.delete(e),t?.redraw&&queueMicrotask(()=>{e.isConnected&&t.redraw?.()})}function Gl(e){if(e){e.addEventListener("pointerdown",()=>{lo.set(e,{})});for(const t of["pointerup","pointercancel","lostpointercapture","blur"])e.addEventListener(t,()=>{setTimeout(()=>Ti(e),0)})}}function Ma(e,t){if(!e)return;let n=!1,o;const s=r=>{n||r.isComposing||o===e.value||(o=e.value,t(r))};e.addEventListener("compositionstart",()=>{n=!0,lo.set(e,{})}),e.addEventListener("compositionend",r=>{n=!1,Ti(e),s(r)}),e.addEventListener("input",s)}typeof customElements<"u"&&!customElements.get("pacom-workspace-body")&&customElements.define("pacom-workspace-body",class extends HTMLElement{resize;frame=0;wide=[];main;connectedCallback(){const e=this.querySelector("main");if(!e||typeof ResizeObserver>"u")return;this.main=e;const t=[...e.querySelectorAll(".pacom-table-wrap > table.pacom-table")].filter(o=>o.tHead);if(!t.length)return;const n=()=>{this.wide=[];for(const o of t){const s=o.parentElement,r=o.getBoundingClientRect().width>s.clientWidth+.5;if(s.dataset.tableWidth=r?"wide":"fit",r){const i=o.closest(".pacom-subnav-main"),u=i&&getComputedStyle(i).overflowY==="auto"?i:e;this.wide.push({table:o,pane:u})}else o.tHead.style.removeProperty("--table-head-shift")}this.positionHeads()};this.resize=new ResizeObserver(n);for(const o of t)this.resize.observe(o),this.resize.observe(o.parentElement);this.resize.observe(e),n(),e.addEventListener("scroll",this.onScroll,{capture:!0,passive:!0})}positionHeads(){const e=this.main.getBoundingClientRect().top+this.main.clientTop;for(const{table:t,pane:n}of this.wide){const o=t.getBoundingClientRect(),s=t.tHead,r=Math.max(e,n.getBoundingClientRect().top+n.clientTop),i=Math.max(0,Math.min(r-o.top,o.height-s.offsetHeight));s.style.setProperty("--table-head-shift",i+"px")}}onScroll=e=>{this.frame||!this.wide.length||e.target!==this.main&&!this.wide.some(({pane:t})=>t===e.target)||(this.frame=requestAnimationFrame(()=>{this.frame=0,this.positionHeads()}))};disconnectedCallback(){this.resize?.disconnect(),this.main?.removeEventListener("scroll",this.onScroll,!0),cancelAnimationFrame(this.frame)}});const Gs=".pacom-home-directory-body, .pacom-subnav-main, .pacom-subnav-layout .pacom-left-pane > .pacom-list, .pacom-table-wrap";function Ks(e){if(e.dataset.scrollPane)return e.dataset.scrollPane;const t=e.querySelector(":scope > table > thead");return t?"table:"+t.textContent?.trim():e.className}function Kl(e,t){if(!e||e.dataset.scrollKey!==t)return;const n=e.scrollTop,o=new Map;for(const s of e.querySelectorAll(Gs))(s.scrollLeft||s.scrollTop)&&o.set(Ks(s),{top:s.scrollTop,left:s.scrollLeft});return s=>{for(const r of s.querySelectorAll(Gs)){const i=o.get(Ks(r));i&&r.scrollTo(i)}s.scrollTop=n}}const $a={home:"首页",analysis:"数据分析",alarms:"告警工单",scenes:"场景",settings:"运行设置",deployment:"系统部署",account:"机构与账户"};function ja(e,t,n){const o=$a[t],s=JSON.stringify(n.scrollContext??[]),r=Kl(e.querySelector(`#${t}-content`),s),i=document.activeElement,u=i?.closest('[role="tablist"]'),y=u&&e.contains(u)?{label:u.getAttribute("aria-label"),index:[...u.querySelectorAll(Bi)].indexOf(i)}:void 0,m=i?.closest(".pacom-unified-rail button[aria-current]")&&e.contains(i),f=t==="deployment"?"部署正文":o+"正文";e.innerHTML=`
    <div class="pacom-shell pacom-workspace${t==="deployment"?" dep-workspace-shell":""}">
      <div class="pacom-unified-sheet ${n.menu?"pacom-sheet-with-menu":"pacom-sheet-page"}">
        <header class="pacom-header">
          <div class="pacom-header-top">
            <h1 class="pacom-title">${o}</h1>
            <div class="pacom-header-meta">${n.status??""}</div>
          </div>
        </header>
        ${n.menu??""}
        <pacom-workspace-body class="pacom-workspace-bounds">
          <main id="${t}-content" class="pacom-workspace-content" tabindex="-1" aria-label="${f}">
            ${n.menu?n.body:`<div class="pacom-page-layout">${n.body}</div>`}
          </main>
        </pacom-workspace-body>
        ${n.dock??""}
      </div>
    </div>
    ${n.dialogs??""}`;const p=e.querySelector(`#${t}-content`);p&&(p.dataset.scrollKey=s,r?.(p)),Yl(e,y);const h=e.querySelector(".pacom-unified-rail"),g=h?.querySelector('[aria-current="true"]');h&&g&&(m&&g.focus({preventScroll:!0}),$s(h,g)),e.querySelector(".pacom-header-meta")?.dispatchEvent(new Event("pacom-workspace-header",{bubbles:!0}))}function $s(e,t){if(e.scrollWidth<=e.clientWidth)return;const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();o.left<n.left?e.scrollLeft+=o.left-n.left:o.right>n.right&&(e.scrollLeft+=o.right-n.right)}const Bi='button[role="tab"]:not(:disabled)';function Yl(e,t){for(const n of e.querySelectorAll('[role="tablist"]')){const o=[...n.querySelectorAll(Bi)],s=y=>o.forEach(m=>{m.tabIndex=m===y?0:-1}),r=o.find(y=>y.getAttribute("aria-selected")==="true")??o[0],i=t&&t.index>=0&&t.label===n.getAttribute("aria-label"),u=i&&o[t.index]||r;s(u),u&&(i&&u.focus({preventScroll:!0}),$s(n,u)),n.addEventListener("focusout",y=>{(!(y.relatedTarget instanceof Node)||!n.contains(y.relatedTarget))&&s(r)}),n.addEventListener("keydown",y=>{const m=o.indexOf(y.target);if(m<0||y.altKey||y.ctrlKey||y.metaKey)return;let f;switch(y.key){case"ArrowLeft":f=(m+o.length-1)%o.length;break;case"ArrowRight":f=(m+1)%o.length;break;case"Home":f=0;break;case"End":f=o.length-1;break;default:return}y.preventDefault(),s(o[f]);const p=o[f];p&&(p.focus({preventScroll:!0}),$s(n,p))})}}const cs=["org_admin","project_admin","operator","space_user"],Xl=[{module:"首页与设备控制",org_admin:{text:"机构全范围读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"授权范围读写",tone:"online"},space_user:{text:"授权空间可控",tone:"online"}},{module:"数据分析与报表导出",org_admin:{text:"查看与导出",tone:"online"},project_admin:{text:"查看与导出",tone:"online"},operator:{text:"查看与导出",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"告警工单与运维工单",org_admin:{text:"处置与派单",tone:"online"},project_admin:{text:"处置与派单",tone:"online"},operator:{text:"处置与派单",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"场景与快捷场景",org_admin:{text:"编排与执行",tone:"online"},project_admin:{text:"编排与执行",tone:"online"},operator:{text:"执行与编排",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"运行设置（日历/能耗/保护）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"系统部署（项目/设备/拓扑）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"成员管理与限时提权审批",org_admin:{text:"机构级管理与审批",tone:"accent"},project_admin:{text:"项目内管理与审批",tone:"accent"},operator:{text:"仅查看本人提权",tone:"neutral"},space_user:{text:"不可见",tone:"neutral"}},{module:"安全与操作审计日志（SR 6.1）",org_admin:{text:"只读查阅（防篡改）",tone:"accent"},project_admin:{text:"只读查阅（防篡改）",tone:"accent"},operator:{text:"无权访问",tone:"neutral"},space_user:{text:"无权访问",tone:"neutral"}}];function it(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function ds(e){return e?e.slice(0,16).replace("T"," "):"—"}function ko(e){return e==="deployment"?"系统部署":"运行设置"}async function Jl(e,t,n,o,s){const r=n.scope.canManageMembers,i=n.scope.canGrantOverride,u=n.scope.canViewAuditLogs,y=i||n.role==="operator",m=n.role!=="space_user";let f="profile";const p=t.mode==="live";let h=[],g=[],C=[],v={state:"loaded"},I={state:"loaded"},c={state:"loaded"};function E(ye,le){const{status:Z,detail:K}=ca(ye);return Z==="forbidden"?{state:"forbidden",message:`无权查看${le}（403）`}:{state:"error",message:`${le}加载失败：${K}`}}let T="",Y="all",ne="all",se="all",Se=!1,xe=!1,H="",de=n.displayName,F=n.role==="org_admin"?"机构负责人":n.role==="project_admin"?"项目负责人":n.role==="operator"?"运行值守工程师":"园区空间用户",te=p?"":"138-0013-8072",ue="",me="";const he={profile:{label:"个人资料",icon:"user",subtitle:"管理个人联系信息、查看当前角色与空间授权范围，以及本人正在生效的临时提权。"},members:{label:"成员管理",icon:"users",subtitle:"严格落实唯一账号与独立认证（SR 1.1），按 4 级角色与空间范围维护机构成员。"},roles:{label:"角色权限",icon:"shield-check",subtitle:"遵循 IEC 62443-3-3 与等保 2.0 最小权限原则，写权限与读权限严格隔离。"},overrides:{label:"限时提权",icon:"key-round",subtitle:"按 IEC 62443-3-3 SR 2.1 RE 3 为运营人员授予限时修改权，必须记录审批人与事由，到期自动收回。"},audit:{label:"审计日志",icon:"file-text",subtitle:"按 SR 6.1 仅授权管理员只读访问，防篡改记录所有登录、控制、配置变更与越权拦截事件。"}};async function _e(ye){const[le,Z,K,fe]=await Promise.allSettled([ye?t.getSession():Promise.resolve(null),m?t.listOrgMembers():Promise.resolve([]),y?t.listOverrides():Promise.resolve([]),u?t.listAuditLogs():Promise.resolve([])]);Z.status==="fulfilled"?(h=Z.value,v={state:"loaded"}):(h=[],v=E(Z.reason,"成员列表")),K.status==="fulfilled"?(g=K.value,I={state:"loaded"}):(g=[],I=E(K.reason,"限时提权记录")),fe.status==="fulfilled"?(C=fe.value,c={state:"loaded"}):(C=[],c=E(fe.reason,"审计日志")),ye&&le.status==="fulfilled"&&le.value&&(n=le.value,o(le.value))}async function re(){await _e(!0),J()}await _e(!1);function ge(){const ye=["profile"];return m&&ye.push("members","roles"),y&&ye.push("overrides"),u&&ye.push("audit"),`
      <nav class="pacom-unified-rail" aria-label="机构与账户菜单">
          ${ye.map(le=>{const Z=he[le],K=le==="overrides"?g.filter(fe=>fe.status==="active").length:0;return`
                <button type="button" class="pacom-unified-item" aria-current="${f===le}" data-anav="${le}">
                  ${De(Z.icon,16)}
                  <span>${Z.label}</span>
                  ${K>0?`<span class="pacom-badge pacom-badge--accent" style="margin-left:auto;">${K}</span>`:""}
                </button>`}).join("")}
      </nav>
    `}function q(){return f==="members"&&r?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-invite="1">+ 邀请成员</button>':f==="overrides"&&i?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-grant="1">+ 授予限时提权</button>':f==="audit"?'<span class="pacom-badge pacom-badge--neutral">只读防篡改 ｜ SR 6.1</span>':""}function B(){const ye=n.scope.activeOverrides.filter(Z=>Z.status==="active"),le=n.scope.allowedZoneIds?.length?`授权 ${n.scope.allowedFloorIds.length} 个楼层 ｜ ${n.scope.allowedZoneIds.length} 个指定功能区`:`授权 ${n.scope.allowedProjectIds.length} 个项目 ｜ ${n.scope.allowedBuildingIds.length} 栋楼宇 ｜ ${n.scope.allowedFloorIds.length} 个楼层`;return`
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">个人资料与联系方式</h2>
          <span class="pacom-badge pacom-badge--accent">${it(n.roleLabel)}</span>
        </div>
        ${p?`<div class="pacom-settings-card" data-role="profile-readonly">
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">唯一身份与账号编号</span>
                    <span class="pacom-setting-desc">账号编号：${it(n.userId)}（独立实名账号，禁止共用）</span>
                  </div>
                  <div class="pacom-setting-control">
                    <span style="font-weight:500;">${it(n.displayName)}</span>
                  </div>
                </div>
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">所属机构与资料维护</span>
                    <span class="pacom-setting-desc">个人联系信息由所属机构账号中心统一维护，此处仅作只读核对。</span>
                  </div>
                  <span class="pacom-badge pacom-badge--neutral">${it(n.orgName??"当前机构")}</span>
                </div>
              </div>`:`<form class="pacom-settings-card" data-role="profile-form">
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">唯一身份与职务</span>
                    <span class="pacom-setting-desc">账号编号：${it(n.userId)}（独立实名账号，禁止共用）</span>
                  </div>
                  <div class="pacom-setting-control" style="flex-wrap:wrap;">
                    <input class="pacom-input" style="width:140px;" name="displayName" value="${it(de)}" aria-label="显示姓名" required />
                    <input class="pacom-input" style="width:170px;" name="jobTitle" value="${it(F)}" aria-label="岗位职务" />
                  </div>
                </div>
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">告警接收手机号</span>
                    <span class="pacom-setting-desc">用于接收重要告警短信与审批通知</span>
                  </div>
                  <div class="pacom-setting-control">
                    <input class="pacom-input" style="width:170px;" name="phone" value="${it(te)}" placeholder="138-xxxx-xxxx" aria-label="手机号" />
                    <button type="submit" class="pacom-btn pacom-btn--primary">保存资料</button>
                  </div>
                </div>
              </form>`}
      </section>

      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">当前权限与空间范围</h2>
          <span class="pacom-row-sub">${it(le)}</span>
        </div>
        <div class="pacom-settings-card">
          <div class="pacom-setting-row">
            <div class="pacom-setting-meta">
              <span class="pacom-setting-title">角色职责</span>
              <span class="pacom-setting-desc">${it(Hs[n.role])}</span>
            </div>
            <span class="pacom-badge pacom-badge--online">${it(n.roleLabel)}</span>
          </div>
          <div class="pacom-setting-row">
            <div class="pacom-setting-meta">
              <span class="pacom-setting-title">当前写权限状态</span>
              <span class="pacom-setting-desc">写权限独立授予，绝不隐含在只读访问中</span>
            </div>
            <div class="pacom-setting-control" style="flex-wrap:wrap;">
              <span class="pacom-badge ${n.scope.canControlDevices?"pacom-badge--online":"pacom-badge--neutral"}">设备控制：${n.scope.canControlDevices?"允许":"无"}</span>
              ${n.role==="space_user"?'<span class="pacom-badge pacom-badge--neutral">配置与管理模块：不可见</span>':`<span class="pacom-badge ${n.scope.canEditSettings?"pacom-badge--online":"pacom-badge--warning"}">运行设置：${n.scope.canEditSettings?"可改":"只读"}</span>
                     <span class="pacom-badge ${n.scope.canEditDeployment?"pacom-badge--online":"pacom-badge--warning"}">系统部署：${n.scope.canEditDeployment?"可改":"只读"}</span>`}
            </div>
          </div>
          ${ye.length>0?ye.map(Z=>`
                    <div class="pacom-setting-row">
                      <div class="pacom-setting-meta">
                        <span class="pacom-setting-title">生效中的限时提权：${it(ko(Z.module))}（${Z.durationHours}h）</span>
                        <span class="pacom-setting-desc">审批人：${it(Z.approvedBy)} ｜ 到期时间：${it(ds(Z.expiresAt))} ｜ 事由：${it(Z.reason)}</span>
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
    `}function X(){if(v.state!=="loaded")return`<div class="pacom-alert-banner" role="alert" data-role="members-load-error">${it(v.message??"成员列表加载失败")}</div>`;const ye=T.trim().toLowerCase(),le=h.filter(Z=>Y!=="all"&&Z.role!==Y?!1:ye?`${Z.displayName} ${Z.email} ${Z.roleLabel} ${Z.scopeSummary}`.toLowerCase().includes(ye):!0);return`
      <div class="pacom-log-toolbar">
        <div class="pacom-log-filters">
          <input class="pacom-input" name="memberSearch" style="width:240px;" data-member-search placeholder="搜索成员姓名或授权范围…" value="${it(T)}" aria-label="搜索机构成员" />
          <select class="pacom-select" name="memberRoleFilter" data-role-filter aria-label="按角色筛选">
            <option value="all" ${Y==="all"?"selected":""}>全部角色（${h.length}）</option>
            ${cs.map(Z=>`<option value="${Z}" ${Y===Z?"selected":""}>${it(xo[Z])}</option>`).join("")}
          </select>
        </div>
        <span class="pacom-row-sub">显示 ${le.length} / ${h.length} 人</span>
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
              ${le.length===0?'<tr><td colspan="4"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>无匹配成员</strong><span>可调整搜索关键词或角色筛选。</span></div></td></tr>':le.map(Z=>`
                        <tr>
                          <td>
                            <div style="display:flex; align-items:center; gap:10px;">
                              <span class="pacom-pop-avatar">${it(Z.displayName.slice(0,1))}</span>
                              <div>
                                <div style="font-weight:450;">${it(Z.displayName)}</div>
                                ${r?`<div class="pacom-row-sub">${it(Z.email)}</div>`:""}
                              </div>
                            </div>
                          </td>
                          <td><span class="pacom-badge ${Z.role==="org_admin"||Z.role==="project_admin"?"pacom-badge--accent":"pacom-badge--neutral"}">${it(Z.roleLabel)}</span></td>
                          <td><span class="pacom-row-sub">${it(Z.scopeSummary)}</span></td>
                          <td>
                            <span class="pacom-badge ${Z.status==="active"?"pacom-badge--online":"pacom-badge--neutral"}">
                              ${Z.status==="active"?"正常":Z.status==="invited"?"邀请中":"已停用"}
                            </span>
                          </td>
                        </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `}function ee(){return`
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">四级标准角色说明</h2>
          <span class="pacom-row-sub">IEC 62443-3-3 SR 2.1 RE 2 ｜ 最小权限与职责分离</span>
        </div>
        <div class="pacom-settings-card">
          ${cs.map(ye=>{const le=v.state==="loaded"?h.filter(Z=>Z.role===ye).length+" 人":v.state==="forbidden"?"无权查看人数":"人数读取失败";return`
              <div class="pacom-setting-row">
                <div class="pacom-setting-meta">
                  <span class="pacom-setting-title">${it(xo[ye])}</span>
                  <span class="pacom-setting-desc">${it(Hs[ye])}</span>
                </div>
                <span class="pacom-badge pacom-badge--neutral">${le}</span>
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
                ${Xl.map(ye=>`
                  <tr>
                    <td><strong style="font-weight:450;">${it(ye.module)}</strong></td>
                    <td><span class="pacom-badge pacom-badge--${ye.org_admin.tone}">${it(ye.org_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${ye.project_admin.tone}">${it(ye.project_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${ye.operator.tone}">${it(ye.operator.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${ye.space_user.tone}">${it(ye.space_user.text)}</span></td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `}function Ce(){return I.state!=="loaded"?`<div class="pacom-alert-banner" role="alert" data-role="overrides-load-error">${it(I.message??"限时提权记录加载失败")}</div>`:`
      <div class="pacom-kpi-strip pacom-kpi-strip--3" role="region" aria-label="限时提权统计">
        <div class="pacom-kpi-cell">
          <span class="pacom-kpi-label">当前生效提权</span>
          <div class="pacom-kpi-value">${g.filter(le=>le.status==="active").length}<span class="pacom-kpi-unit">条</span></div>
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
                ${g.length===0?`<tr><td colspan="${i?6:5}"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>暂无限时提权记录</strong><span>${i?"点击右上角「+ 授予限时提权」为运营人员按需开启限时修改权。":"当前无需临时提权，「运行设置」与「系统部署」保持默认只读。"}</span></div></td></tr>`:g.map(le=>`
                          <tr>
                            <td><strong style="font-weight:450;">${it(le.targetUserName)}</strong></td>
                            <td><span class="pacom-badge pacom-badge--accent">${it(ko(le.module))}</span></td>
                            <td>
                              <div>${le.durationHours} 小时</div>
                              <div class="pacom-row-sub">至 ${it(ds(le.expiresAt))}</div>
                            </td>
                            <td>
                              <div>${it(le.approvedBy)}</div>
                              <div class="pacom-row-sub">${it(le.reason)}</div>
                            </td>
                            <td>
                              <span class="pacom-badge ${le.status==="active"?"pacom-badge--online":le.status==="revoked"?"pacom-badge--warning":"pacom-badge--neutral"}">
                                ${le.status==="active"?"生效中":le.status==="revoked"?"已收回":"已到期"}
                              </span>
                            </td>
                            ${i?`<td style="text-align:right;">
                                    ${le.status==="active"?`<button type="button" class="pacom-btn pacom-btn--danger pacom-btn--sm" data-revoke-override="${it(le.id)}">提前收回</button>`:`<span class="pacom-row-sub">${le.revokedBy?`${it(le.revokedBy)} 收回`:"已结束"}</span>`}
                                  </td>`:""}
                          </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `}function We(){if(c.state!=="loaded")return`<div class="pacom-alert-banner" role="alert" data-role="audit-load-error">${it(c.message??"审计日志加载失败")}</div>`;const ye=C.filter(le=>{if(ne==="success"&&le.result!=="success"||ne==="denied"&&le.result==="success")return!1;if(se!=="all"){const Z=`${le.action} ${le.target}`.toLowerCase();if(se==="control"&&!Z.includes("control")&&!Z.includes("scene")||se==="alarm"&&!Z.includes("alarm")&&!Z.includes("work")||se==="deploy"&&!Z.includes("deploy")&&!Z.includes("plan")&&!Z.includes("hardware")&&!Z.includes("project")&&!Z.includes("building")&&!Z.includes("floor")&&!Z.includes("zone")||se==="settings"&&!Z.includes("settings")||se==="override"&&!Z.includes("override"))return!1}return!0});return`
      <div class="pacom-log-toolbar">
        <div class="pacom-log-filters">
          <select class="pacom-select" name="auditActionCat" data-audit-cat aria-label="按行为类别筛选">
            <option value="all" ${se==="all"?"selected":""}>全部操作类别</option>
            <option value="override" ${se==="override"?"selected":""}>限时提权审批</option>
            <option value="control" ${se==="control"?"selected":""}>设备控制与场景</option>
            <option value="alarm" ${se==="alarm"?"selected":""}>告警与工单处置</option>
            <option value="deploy" ${se==="deploy"?"selected":""}>系统部署与空间</option>
            <option value="settings" ${se==="settings"?"selected":""}>运行设置变更</option>
          </select>
          <div class="pacom-tabs" role="tablist" aria-label="按执行结果筛选">
            <button type="button" class="pacom-tab" role="tab" aria-selected="${ne==="all"}" data-audit-filter="all">全部（${C.length}）</button>
            <button type="button" class="pacom-tab" role="tab" aria-selected="${ne==="success"}" data-audit-filter="success">成功</button>
            <button type="button" class="pacom-tab" role="tab" aria-selected="${ne==="denied"}" data-audit-filter="denied">已拦截</button>
          </div>
        </div>
        <span class="pacom-row-sub">共 ${ye.length} 条只读记录</span>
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
              ${ye.length===0?'<tr><td colspan="5"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>无匹配审计记录</strong><span>可放宽筛选条件查看全部日志。</span></div></td></tr>':ye.map(le=>`
                        <tr>
                          <td>
                            <div style="font-weight:450;">${it(le.action)}</div>
                            ${le.detail?`<div class="pacom-row-sub">${it(le.detail)}</div>`:""}
                          </td>
                          <td><code style="font-size:12px;">${it(le.target)}</code></td>
                          <td>
                            <div>${it(le.actor)}</div>
                            <div class="pacom-row-sub">${it(xo[le.role]??le.role)}</div>
                          </td>
                          <td><span class="pacom-row-sub">${it(ds(le.at))}</span></td>
                          <td style="text-align:right;">
                            <span class="pacom-badge ${le.result==="success"?"pacom-badge--online":"pacom-badge--critical"}">
                              ${le.result==="success"?"成功":"已拦截"}
                            </span>
                          </td>
                        </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `}function Je(){const ye=[];if(Se&&r){const le=n.role==="org_admin"?cs:["project_admin","operator","space_user"];ye.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="邀请成员">
          <form class="dep-modal-card" data-role="invite-form" style="width:min(460px, 92vw);">
            <div class="dep-modal-head">
              <strong style="font-size:15px; font-weight:500;">邀请新成员</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${De("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${H?`<div class="pacom-alert-banner" role="alert" data-role="account-modal-error">${it(H)}</div>`:""}
              <label class="dep-field">
                <span class="dep-field-label">成员电子邮箱（唯一登录账号）</span>
                <input class="pacom-input" name="email" type="email" placeholder="name@company.com" required />
              </label>
              <label class="dep-field">
                <span class="dep-field-label">分配角色</span>
                <select class="pacom-select" name="role">
                  ${le.map(Z=>`<option value="${Z}" ${Z==="space_user"?"selected":""}>${it(xo[Z])}</option>`).join("")}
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
        </div>`)}if(xe&&i){const le=h.filter(Z=>Z.role==="operator");ye.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="授予限时提权">
          <form class="dep-modal-card" data-role="grant-override-form" style="width:min(480px, 92vw);">
            <div class="dep-modal-head">
              <strong style="font-size:15px; font-weight:500;">授予运营人员限时提权（SR 2.1 RE 3）</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${De("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${H?`<div class="pacom-alert-banner" role="alert" data-role="account-modal-error">${it(H)}</div>`:""}
              <label class="dep-field">
                <span class="dep-field-label">目标运营人员</span>
                <select class="pacom-select" name="targetUserId" required>
                  ${le.length===0?'<option value="">暂无运营人员</option>':le.map(Z=>`<option value="${it(Z.userId)}">${it(Z.displayName)}（${it(Z.email)}）</option>`).join("")}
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
              <span class="pacom-row-sub">审批人：${it(n.displayName)}</span>
              <div style="display:flex; gap:8px;">
                <button type="button" class="pacom-btn pacom-btn--sm" data-close-modals="1">取消</button>
                <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${le.length===0?"disabled":""}>确认授权</button>
              </div>
            </div>
          </form>
        </div>`)}return ye.join("")}function J(){const ye=he[f],le=q();ja(e,"account",{scrollContext:[f],menu:ge(),status:`<span class="pacom-badge pacom-badge--neutral" data-desktop-role>${it(n.roleLabel)}</span>`,dialogs:Je(),body:`
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head ${le?"pacom-unified-head--split":""}">
                <div class="pacom-unified-head-copy">
                  <h2 class="pacom-unified-title">${ye.label}</h2>
                  <p class="pacom-unified-subtitle">${ye.subtitle}</p>
                </div>
                ${le?`<div class="pacom-unified-head-actions">${le}</div>`:""}
              </div>
              ${ue?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${it(ue)}</span></div>`:""}
              ${me?`<div class="pacom-alert-banner">${it(me)}</div>`:""}
              ${f==="profile"?B():f==="members"?X():f==="roles"?ee():f==="overrides"?Ce():We()}
            </div>
          </div>`}),be()}function be(){e.querySelectorAll("[data-anav]").forEach(le=>{le.addEventListener("click",()=>{f=le.dataset.anav??"profile",ue="",me="",J()})}),e.querySelector('[data-role="profile-form"]')?.addEventListener("submit",le=>{le.preventDefault();const Z=new FormData(le.currentTarget);de=String(Z.get("displayName")??"").trim()||n.displayName,F=String(Z.get("jobTitle")??"").trim()||F,te=String(Z.get("phone")??"").trim()||te,ue=`已保存个人资料：${de}（${F}）｜ ${te}`,J()}),e.querySelector('[data-role="logout-btn"]')?.addEventListener("click",()=>{s()}),e.querySelector("[data-open-invite]")?.addEventListener("click",()=>{Se=!0,xe=!1,H="",J()}),e.querySelector("[data-open-grant]")?.addEventListener("click",()=>{xe=!0,Se=!1,H="",J()}),e.querySelectorAll("[data-close-modals]").forEach(le=>{le.addEventListener("click",()=>{Se=!1,xe=!1,H="",J()})}),e.querySelectorAll("[data-modal-scrim]").forEach(le=>{le.addEventListener("click",Z=>{Z.target===le&&(Se=!1,xe=!1,H="",J())})});const ye=e.querySelector("[data-member-search]");Ma(ye,le=>{const Z=le.currentTarget,K=Z.selectionStart??Z.value.length;T=Z.value,J();const fe=e.querySelector("[data-member-search]");fe&&(fe.focus(),fe.setSelectionRange(K,K))}),e.querySelector("[data-role-filter]")?.addEventListener("change",le=>{Y=le.currentTarget.value,J()}),e.querySelector('[data-role="invite-form"]')?.addEventListener("submit",async le=>{le.preventDefault(),H="",me="";const Z=le.currentTarget;if(Z.inert)return;const K=new FormData(Z);Z.inert=!0;try{const fe=await t.inviteOrgMember(String(K.get("email")??""),String(K.get("role")));Se=!1,H="",ue=`已向 ${fe.email} 发送「${fe.roleLabel}」邀请。`,await re()}catch(fe){if(H=fe instanceof Error?fe.message:String(fe),Z.isConnected){const Ge=Z.querySelector('[data-role="account-modal-error"]'),ae=Ge??document.createElement("div");ae.className="pacom-alert-banner",ae.setAttribute("role","alert"),ae.setAttribute("data-role","account-modal-error"),ae.textContent=H,Ge||Z.querySelector(".dep-modal-body")?.prepend(ae)}}finally{Z.inert=!1,H&&Z.isConnected&&Z.querySelector('[type="submit"]')?.focus()}}),e.querySelector('[data-role="grant-override-form"]')?.addEventListener("submit",async le=>{le.preventDefault(),H="",me="";const Z=le.currentTarget;if(Z.inert)return;const K=new FormData(Z);Z.inert=!0;try{const fe=await t.grantOverride({targetUserId:String(K.get("targetUserId")??""),module:String(K.get("module")??"deployment"),durationHours:Number(K.get("durationHours")??8),reason:String(K.get("reason")??"")});xe=!1,H="",ue=`已为「${fe.targetUserName}」开启「${ko(fe.module)}」${fe.durationHours} 小时限时修改权，到期自动收回。`,await re()}catch(fe){if(H=fe instanceof Error?fe.message:String(fe),Z.isConnected){const Ge=Z.querySelector('[data-role="account-modal-error"]'),ae=Ge??document.createElement("div");ae.className="pacom-alert-banner",ae.setAttribute("role","alert"),ae.setAttribute("data-role","account-modal-error"),ae.textContent=H,Ge||Z.querySelector(".dep-modal-body")?.prepend(ae)}}finally{Z.inert=!1,H&&Z.isConnected&&Z.querySelector('[type="submit"]')?.focus()}}),e.querySelectorAll("[data-revoke-override]").forEach(le=>{le.addEventListener("click",async()=>{const Z=le.dataset.revokeOverride;if(Z){me="";try{const K=await t.revokeOverride(Z);ue=`已提前收回「${K.targetUserName}」的「${ko(K.module)}」限时修改权。`,await re()}catch(K){me=K instanceof Error?K.message:String(K),J()}}})}),e.querySelectorAll("[data-audit-filter]").forEach(le=>{le.addEventListener("click",()=>{ne=le.dataset.auditFilter??"all",J()})}),e.querySelector("[data-audit-cat]")?.addEventListener("change",le=>{se=le.currentTarget.value??"all",J()})}J()}function Ls(e){return e.connectivity==="unknown"&&!e.hardwareBinding}function Ri(e){const t=e.listSearch.trim().toLowerCase();return e.floorDevices.filter(n=>{const o=e.listStatusFilter;if((o==="online"||o==="offline")&&n.connectivity!==o||o==="waiting"&&!Ls(n)||o==="unverified"&&n.physicalInstalled||e.listCategoryFilter!=="all"&&n.category!==e.listCategoryFilter)return!1;const s=n.hardwareBinding;return[n.name,e.getZoneLabel(n.logicalZoneId),s?.protocol,s?.networkAddress,s?.portOrChannel].some(r=>r?.toLowerCase().includes(t))})}function Pi(e,t,n){if(t.mode!==n||t.requestId!==e.requestId||t.kind!==e.kind||t.objectId!==e.objectId||!Array.isArray(t.results))throw new Error("回执与请求不匹配");const o=e.kind==="connection_probe"?[e.objectId]:e.deviceIds;if(new Map(t.results.map(u=>[u.targetId,u])).size!==t.results.length||t.results.some(u=>!o.includes(u.targetId)||!Number.isFinite(Date.parse(u.recordedAt))||!["queued","confirmed","failed"].includes(u.status)))throw new Error("回执目标或时间无效");const r=t.results.filter(u=>u.status==="confirmed").length,i=t.results.filter(u=>u.status==="failed").length;return{confirmed:r,failed:i,waiting:o.length-r-i,total:o.length}}function Oi(e,t){const n=new Set(t.map(i=>i.id)),o=new Map;let s=0;for(const{matchedFloorId:i}of e)!i||!n.has(i)?s++:o.set(i,(o.get(i)??0)+1);const r=new Set([...o].filter(([,i])=>i>1).map(([i])=>i));return{ready:e.length>0&&!s&&!r.size&&e.every(i=>!i.file.type||i.file.type.startsWith("image/")),counts:o,duplicates:r,missing:s}}function Mn(e,t,n){return e.filter(o=>!n.allowedProjectIds.includes(o.projectId)||o.buildingId&&!n.allowedBuildingIds.includes(o.buildingId)||o.floorId&&!n.allowedFloorIds.includes(o.floorId)?!1:t.level==="all-projects"?!0:o.projectId!==t.projectId?!1:t.level==="project"?!0:o.buildingId===t.buildingId&&(t.level==="building"||o.floorId===t.floorId))}function Vo(e){return e.status==="degraded"||e.status==="disconnected"}function Ql(e,t){if(!t)return e.name;const n=e.name.split(/\s+/),o=t.toUpperCase();return n.length>1&&(n[0]?.toUpperCase()===o||n[0]?.toUpperCase().endsWith(o)&&/^[A-Z]\d+F$/i.test(n[0]))?n.slice(1).join(" "):e.name}function Ba(e,t,n=""){if(t?.level==="all-projects")return t;const o=t?.projectId??n,s=e.projects.find(r=>r.id===o)??e.projects.find(r=>r.id===n)??e.projects[0];if(!s)return{level:"all-projects"};if(t?.level==="building"||t?.level==="floor"){const r=e.buildings.find(i=>i.id===t.buildingId&&i.projectId===t.projectId&&i.projectId===s.id);if(r)return t.level==="floor"&&e.floors.some(i=>i.id===t.floorId&&i.buildingId===r.id)?t:{level:"building",projectId:s.id,buildingId:r.id}}return{level:"project",projectId:s.id}}function Zo(e,t){return e.buildings.filter(n=>t.level==="all-projects"||n.projectId===t.projectId&&(t.level==="project"||n.id===t.buildingId))}function _a(e,t,n=!1){const o=e.floors.find(i=>i.id===t);if(!o)return"";const s=e.buildings.find(i=>i.id===o.buildingId),r=n&&e.projects.find(i=>i.id===s?.projectId);return[r&&r.name,s?.name,o.name].filter(Boolean).join(" / ")}const pn={open:"待分派",assigned:"已指派",in_progress:"处理中",resolved:"已解决",closed:"已关闭"},er={critical:{label:"严重",cls:"pacom-badge--critical"},major:{label:"重要",cls:"pacom-badge--warning"},minor:{label:"一般",cls:"pacom-badge--accent"},info:{label:"提示",cls:"pacom-badge--neutral"}},tr={"zone-e7f-lab-east":"东侧实验区","zone-e7f-office-west":"西侧办公区","zone-e7f-meeting-702":"702 会议室","zone-e7f-corridor":"核心走廊与弱电井"};function ar(e){const t=`${e.title} ${e.message}`.toLowerCase();return t.includes("离线")||t.includes("modbus")||t.includes("心跳")?"建议先运行下方「单机自检（FTT）」或在「系统部署 → 网关与数据健康」核查 RS485/Modbus 链路状态，排除通信中断后再派单现场排查。":t.includes("co₂")||t.includes("co2")||t.includes("新风")?"建议在「首页」提高该区域新风/空调风速，或前往「场景」检查 CO₂ 联动阈值。":"建议先点击右侧「定位到首页」或「查看时序对比」核查实时工况，确认后可标记已处置或一键转工单。"}function nr(e){return e.severity==="critical"?{duration:"9.2h",trend:"↑ 24%",worsening:!0}:e.severity==="major"?{duration:"6.5h",trend:"↑ 18%",worsening:!0}:{duration:"2.1h",trend:"↓ 8%",worsening:!1}}function ps(e){const t=`${e.title} ${e.message}`.toLowerCase();return t.includes("离线")||t.includes("vav")||e.severity==="critical"?{costYuan:840,costLabel:"¥ 840/月",comfortLabel:"舒适度 -4%"}:t.includes("co₂")||t.includes("co2")||e.severity==="major"?{costYuan:580,costLabel:"¥ 580/月",comfortLabel:"空气质量关注"}:{costYuan:210,costLabel:"¥ 210/月",comfortLabel:"能效轻度偏离"}}async function or(e,t,n){const o=new URLSearchParams(window.location.hash.split("?")[1]??""),s=o.get("alarm"),r=o.get("wo"),i=n.scope.canManageAlarms;let u=Fa(await t.getSpatialTree(),n.scope);function y(K){return K.level==="floor"?u.floors.some(fe=>fe.id===K.floorId)?K:{level:"all-projects"}:K.level==="building"?u.buildings.some(fe=>fe.id===K.buildingId)?K:{level:"all-projects"}:K.level==="project"?u.projects.some(fe=>fe.id===K.projectId)?K:{level:"all-projects"}:{level:"all-projects"}}let m=y(Ja());const f=u.floors.find(K=>K.id===o.get("floor")),p=u.buildings.find(K=>K.id===f?.buildingId);(s||r)&&f&&p&&(m={level:"floor",projectId:p.projectId,buildingId:p.id,floorId:f.id});const h=Pn();let g=!1,C=[],v=[],I=[],c=r?"workorders":"alarms",E="all",T="all",Y="all",ne=t.mode==="demo"?"impact":"time",se=!1,Se="",xe=s,H=r,de=null,F=null,te="resolved";const ue=new Set,me=new Map,he=new Map,_e=new Set,re=new Map,ge=new Map;let q=0,B="loaded",X="loaded",ee=[],Ce="",We="";function Je(K){if(K.level==="floor")return u.floors.some(fe=>fe.id===K.floorId)?[K.floorId]:[];if(K.level==="building")return u.buildings.some(fe=>fe.id===K.buildingId)?u.floors.filter(fe=>fe.buildingId===K.buildingId).map(fe=>fe.id):[];if(K.level==="project"){if(!u.projects.some(Ge=>Ge.id===K.projectId))return[];const fe=new Set(u.buildings.filter(Ge=>Ge.projectId===K.projectId).map(Ge=>Ge.id));return u.floors.filter(Ge=>fe.has(Ge.buildingId)).map(Ge=>Ge.id)}return u.floors.map(fe=>fe.id)}function J(K){const fe=ge.get(K.id);if(fe)return fe;if(t.mode!=="demo")return{estCost:"",actualCost:"",cmmsNo:"",assigneeGroup:K.assigneeId??"",tasks:[],history:[]};const Ge=K.id.match(/(\d+)$/),ae=`WO-2026-${Ge?Ge[1]:K.id.replace(/[^a-zA-Z0-9]/g,"").slice(-3).toUpperCase()}`,Te={estCost:"¥ 450",actualCost:K.status==="closed"?"¥ 380":"--",cmmsNo:ae,assigneeGroup:"暖通运维组",tasks:[{id:`${K.id}-t1`,label:"核查设备供电与现场指示灯状态",done:K.status!=="open"},{id:`${K.id}-t2`,label:"实测送风/回风温度并确认执行器动作",done:K.status==="resolved"||K.status==="closed",reading:"23.6",unit:"°C"}],history:[{at:K.createdAt?K.createdAt.slice(5,16).replace("T"," "):"刚刚",text:`创建工单并同步至 CMMS（${ae}）`}]};return ge.set(K.id,Te),Te}async function be(){const K=++q,fe=Je(m);if(B="loaded",X="loaded",ee=[],fe.length===0){C=[],v=[],I=[],ue.clear(),Z();return}const Ge=[],ae=[],Te=[],ve=[];let Pe=0,Oe=0,$e=0,Xe=0,R=0,A=0;for(let Ie=0;Ie<fe.length;Ie+=4){const b=await Promise.all(fe.slice(Ie,Ie+4).map(async V=>{const[ke,O,ce]=await Promise.allSettled([t.listAlarms(V),t.listWorkOrders(V),t.getFloorDevices(V)]);return{fid:V,aRes:ke,wRes:O,dRes:ce}}));if(K!==q)return;for(const{fid:V,aRes:ke,wRes:O,dRes:ce}of b){const P=u.floors.find(N=>N.id===V),M=[(P?u.buildings.find(N=>N.id===P.buildingId):void 0)?.name,P?.name].filter(Boolean).join(" ")||V,Q=Es(V,n.scope,ce.status==="fulfilled"?ce.value:[],ke.status==="fulfilled"?ke.value:[],O.status==="fulfilled"?O.value:[]);if(n.scope.allowedZoneIds?.length&&ce.status==="rejected"){const N=ca(ce.reason);N.status==="forbidden"?(Oe++,R++):($e++,A++),ve.push(`${M} 无法核实功能区的设备范围：${N.detail}`);continue}if(ke.status==="fulfilled")Pe+=1,Ge.push(...Q.alarms);else{const N=ca(ke.reason);N.status==="forbidden"?Oe+=1:$e+=1,ve.push(`${M} 告警：${N.status==="forbidden"?"无权查看（403）":N.detail}`)}if(O.status==="fulfilled")Xe+=1,ae.push(...Q.orders);else{const N=ca(O.reason);N.status==="forbidden"?R+=1:A+=1,ve.push(`${M} 工单：${N.status==="forbidden"?"无权查看（403）":N.detail}`)}if(ce.status==="fulfilled")Te.push(...Sa(ce.value,V,n.scope));else{const N=ca(ce.reason);ve.push(`${M} 设备资料：${N.status==="forbidden"?"无权查看（403）":N.detail}`)}}}if(K!==q)return;C=Ge,v=ae,I=Te,ee=ve,B=Oe+$e===0?"loaded":Pe>0?"partial":$e===0?"forbidden":"error",X=R+A===0?"loaded":Xe>0?"partial":A===0?"forbidden":"error";const G=new Set(C.filter(Ie=>Ie.status==="active"&&!me.has(Ie.id)).map(Ie=>Ie.id));for(const Ie of Array.from(ue))G.has(Ie)||ue.delete(Ie);v.forEach(Ie=>J(Ie)),Z()}function ye(K){if(!K)return{name:"楼层通用",zone:"当前范围",dev:null};const fe=I.find(Te=>Te.id===K)??null;if(!fe)return{name:K,zone:"当前范围",dev:null};const Ge=fe.logicalZoneId?u.zones.find(Te=>Te.id===fe.logicalZoneId)?.name??tr[fe.logicalZoneId]:void 0,ae=u.floors.find(Te=>Te.id===fe.floorId)?.name??"当前楼层";return{name:fe.name,zone:Ge??ae,dev:fe}}async function le(K){const fe=ye(K.deviceId).dev;if(!fe){re.set(K.id,{verdict:"fail",summary:`无法执行单机自检：未获取到设备（${K.deviceId}）资料或资料加载失败，未向现场下发任何指令。`,steps:["1. 前置检查（Pre-check）：设备资料缺失，已中止诊断","2. 下发序列（Sequence）：未发起诊断请求"]}),xe=K.id,Z();return}if(fe.connectivity==="offline"){re.set(K.id,{verdict:"fail",summary:`前置检查未通过（FAIL）：「${fe.name}」当前通信离线，未向现场 BMS 下发任何覆盖指令。`,steps:["1. 前置检查（Pre-check）：设备离线，已安全中止","2. 下发序列（Sequence）：已跳过（保护现场工况）","3. 诊断建议：优先核查上游网关链路与现场供电状态"]}),xe=K.id,Z();return}if(!t.runDeploymentDiagnostic||!n.scope.canEditDeployment){re.set(K.id,{verdict:"warning",summary:"当前环境或账号权限未开放实时单机诊断接口，未下发试探指令。",steps:["1. 前置检查（Pre-check）：设备在线（资料已核对）","2. 下发序列（Sequence）：未调用真实诊断接口，不生成通过结论"]}),xe=K.id,Z();return}try{if(_e.has(K.id))return;_e.add(K.id);const Ge=he.get(K.id),ae=Ge??{requestId:`ftt-alm-${K.id}-${Date.now().toString(36)}`,kind:"device_test",projectId:fe.projectId,floorId:fe.floorId,objectId:fe.id,deviceIds:[fe.id]},Te=Ge&&t.getDeploymentDiagnostic?await t.getDeploymentDiagnostic(Ge.requestId,Ge):await t.runDeploymentDiagnostic(ae);if(Pi(ae,Te,t.mode).waiting){he.set(K.id,ae),re.set(K.id,{verdict:"warning",summary:"诊断已受理，等待设备回读。",steps:["请求编号："+ae.requestId]}),C.some($e=>$e.id===K.id)&&Z();return}he.delete(K.id);const Pe=Te.results.find($e=>$e.targetId===fe.id),Oe=Pe?.status==="confirmed";re.set(K.id,{verdict:Oe?"pass":"fail",summary:Oe?`自检通过（PASS）：「${fe.name}」已收到网关诊断确认回执（${Te.requestId}）。`:`自检未通过（FAIL）：「${fe.name}」诊断状态 ${Pe?.status??"failed"}（${Pe?.message??"未收到确认回执"}）。`,steps:[`1. 诊断请求编号：${Te.requestId}（模式：${Te.mode}）`,`2. 设备回执状态：${Pe?.status??"failed"}${Pe?.message?` ｜ ${Pe.message}`:""}`]})}catch(Ge){re.set(K.id,{verdict:"fail",summary:`单机自检请求失败：${Ge instanceof Error?Ge.message:String(Ge)}`,steps:["1. 诊断接口返回异常，未确认通过。"]})}finally{_e.delete(K.id)}C.some(Ge=>Ge.id===K.id)&&(xe=K.id,Z())}function Z(){if(g&&h.deferWhileComposing(Z))return;const K=C.filter(R=>R.status==="active"&&!me.has(R.id)),fe=v.filter(R=>!J(R).cancelled&&(R.status==="open"||R.status==="assigned"||R.status==="in_progress")),Ge=new Set(C.filter(R=>R.status==="acknowledged").map(R=>R.id)).size,ae=C.filter(R=>me.has(R.id)).length,Te=Se.trim().toLowerCase(),ve=C.filter(R=>{const A=me.has(R.id);if(E==="snoozed"){if(!A)return!1}else if(E==="active"){if(R.status!=="active"||A)return!1}else if(E==="acknowledged"){if(R.status!=="acknowledged")return!1}else if(A)return!1;if(Y!=="all"&&R.severity!==Y)return!1;if(!Te)return!0;const G=ye(R.deviceId);return`${R.title} ${R.message} ${G.name} ${G.zone} ${R.deviceId}`.toLowerCase().includes(Te)}),Pe=new Map;for(const R of ve){const A=ye(R.deviceId),G=A.dev?.hardwareBinding?.gatewayId,Ie=G?I.find(O=>O.id===G&&O.floorId===R.floorId):void 0,b=se?G?`gw:${R.projectId}:${R.floorId}:${G}`:`dev:${R.projectId}:${R.floorId}:${R.deviceId}`:R.id,V=G?`根因网关：${Ie?.name??G}`:`根因设备：${A.name}`,ke=Pe.get(b)??{rootLabel:V,items:[]};ke.items.push(R),Pe.set(b,ke)}const Oe=Array.from(Pe.values());ne==="impact"&&Oe.sort((R,A)=>ps(A.items[0]).costYuan-ps(R.items[0]).costYuan);const $e=v.filter(R=>{const A=J(R);if(T==="cancelled"){if(!A.cancelled)return!1}else if(A.cancelled||T==="open"&&(R.status==="resolved"||R.status==="closed")||T==="resolved"&&R.status!=="resolved"||T==="closed"&&R.status!=="closed")return!1;if(!Te)return!0;const G=ye(R.deviceId);return`${R.title} ${R.description} ${R.id} ${A.cmmsNo} ${G.name}`.toLowerCase().includes(Te)});ja(e,"alarms",{scrollContext:[c,m],body:`
          <div class="pacom-workspace-tools">
            ${h.render({placement:"content",tree:u,session:n,scope:m,alarmFloorIds:K.map(R=>R.floorId),isOpen:g})}
            <div class="pacom-workspace-actions">
              ${c==="alarms"?`
                  <label style="display:inline-flex; align-items:center; gap:8px; font-size:13px; color:var(--pacom-text-body); cursor:pointer;">
                    <span>根因归并</span>
                    <button type="button" class="pacom-switch" role="switch" aria-checked="${se}" data-toggle-group="1" aria-label="按拓扑根因归并">
                      <span class="pacom-switch-thumb"></span>
                    </button>
                  </label>`:""}
              <span class="pacom-badge ${n.scope.canManageAlarms?"pacom-badge--online":"pacom-badge--warning"}">
                ${n.scope.canManageAlarms?"可处置与转单":"只读权限"}
              </span>
              <button class="pacom-icon-btn" data-refresh-alarms="1" title="刷新告警与工单" aria-label="刷新告警与工单">${De("refresh-cw",14)}</button>
            </div>
          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="告警工单视图">
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${c==="alarms"}" data-main-tab="alarms">实时告警${B==="loaded"?`（${C.length-ae}）`:B==="partial"?`（${C.length-ae}·不完整）`:"（读取异常）"}</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${c==="workorders"}" data-main-tab="workorders">运维工单${X==="loaded"?`（${v.length}）`:X==="partial"?`（${v.length}·不完整）`:"（读取异常）"}</button>
          </nav>

        <div class="pacom-content-page">
          <div class="pacom-kpi-strip" role="region" aria-label="告警闭环状态筛选">
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="active"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${c==="alarms"&&E==="active"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">待处理告警</span>
              <div class="pacom-kpi-value">${B==="forbidden"?"无权查看":B==="error"?"加载失败":`${K.length}<span class="pacom-kpi-unit">条${B==="partial"?"（统计不完整）":""}</span>`}</div>
              <span class="pacom-kpi-delta">点击筛选待处理告警</span>
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="workorders"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${c==="workorders"&&T==="open"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">处理中工单</span>
              <div class="pacom-kpi-value">${X==="forbidden"?"无权查看":X==="error"?"加载失败":`${fe.length}<span class="pacom-kpi-unit">单${X==="partial"?"（统计不完整）":""}</span>`}</div>
              ${t.mode==="demo"?'<span class="pacom-kpi-delta">演示工单同步</span>':""}
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="acknowledged"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${c==="alarms"&&E==="acknowledged"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">已确认告警</span>
              <div class="pacom-kpi-value">${B==="loaded"||B==="partial"?`${Ge}<span class="pacom-kpi-unit">项</span>`:"--"}</div>
            </button>
            <div class="pacom-kpi-cell">
              <span class="pacom-kpi-label">关单复发待查</span>
              <div class="pacom-kpi-value">—</div>
              <span class="pacom-kpi-delta">暂无复发记录数据</span>
            </div>
          </div>

          ${Ce?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${a(Ce)}</span></div>`:""}
          ${ee.length>0?`<div class="pacom-alert-banner" data-role="alarm-load-banner">${B==="partial"||X==="partial"?"部分楼层数据读取失败，统计不完整：":"数据读取受限或失败："}${a(ee.slice(0,3).join("；"))}${ee.length>3?` 等 ${ee.length} 项`:""}</div>`:""}
          ${We?`<div class="pacom-alert-banner">${a(We)}</div>`:""}

          ${c==="alarms"?`
              <section class="pacom-table-card">
                <div class="pacom-table-toolbar">
                  <div class="pacom-table-toolbar-group" style="flex:1; min-width:min(240px,100%);">
                    <input class="pacom-input" name="alarmSearch" style="max-width:240px;" data-alarm-search placeholder="搜索告警、设备或功能区…" value="${a(Se)}" aria-label="搜索告警" />
                    <select class="pacom-select" name="severityFilter" data-severity-filter aria-label="按告警级别筛选">
                      <option value="all" ${Y==="all"?"selected":""}>全部级别</option>
                      <option value="critical" ${Y==="critical"?"selected":""}>严重</option>
                      <option value="major" ${Y==="major"?"selected":""}>重要</option>
                      <option value="minor" ${Y==="minor"?"selected":""}>一般</option>
                    </select>
                    <select class="pacom-select" name="alarmSort" data-alarm-sort aria-label="告警排序方式">
                      ${t.mode==="demo"?`<option value="impact" ${ne==="impact"?"selected":""}>按影响优先</option>`:""}
                      <option value="time" ${ne==="time"?"selected":""}>按触发时间</option>
                    </select>
                    <div class="pacom-tabs" role="group" aria-label="按状态筛选">
                      <button class="pacom-tab" aria-selected="${E==="all"}" data-status-pill="all">全部</button>
                      <button class="pacom-tab" aria-selected="${E==="active"}" data-status-pill="active">待处理</button>
                      <button class="pacom-tab" aria-selected="${E==="acknowledged"}" data-status-pill="acknowledged">已确认</button>
                      ${t.mode==="demo"?`<button class="pacom-tab" aria-selected="${E==="snoozed"}" data-status-pill="snoozed">已忽略（${ae}）</button>`:""}
                    </div>
                  </div>
                  <div class="pacom-table-toolbar-group">
                    ${ue.size>0&&n.scope.canManageAlarms?`<button type="button" class="pacom-btn pacom-btn--primary" data-batch-ack="1">批量确认（${ue.size}）</button>`:""}
                    <span class="pacom-row-sub">${B==="forbidden"?"无权查看":B==="error"?"加载失败":`共 ${Oe.length} 项${B==="partial"?"（部分楼层缺失）":""}`}</span>
                  </div>
                </div>
                ${B==="forbidden"?'<div class="pacom-empty-state"><strong>无权查看告警列表（403）</strong><span>当前账号无权读取所选范围的告警记录，请联系管理员确认权限。</span></div>':B==="error"?'<div class="pacom-empty-state"><strong>告警列表加载失败</strong><span>接口返回异常，请稍后重试或检查网络与后端服务。</span></div>':Je(m).length===0?'<div class="pacom-empty-state"><strong>当前范围暂无楼层与告警数据</strong><span>该项目尚未建立楼宇或楼层，或暂未分配楼层权限。</span></div>':Oe.length===0?'<div class="pacom-empty-state"><strong>当前条件下无告警</strong><span>楼层运行平稳，可切换筛选条件查看全部记录。</span></div>':`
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
                          ${Oe.map(R=>{const A=R.items[0],G=er[A.severity]??{label:A.severity,cls:"pacom-badge--neutral"},Ie=ye(A.deviceId),b=t.mode==="demo"?nr(A):null,V=(Date.now()-Date.parse(A.triggeredAt))/6e4,ke=ps(A),O=xe===A.id,ce=me.get(A.id),P=!!ce,$=ue.has(A.id),M=re.get(A.id);return`
                                <tr>
                                  <td>
                                    <input type="checkbox" name="alarmCheck-${a(A.id)}" data-check-alarm="${a(A.id)}" ${$?"checked":""} ${!i||A.status!=="active"||P?"disabled":""} aria-label="选择 ${a(A.title)}" />
                                  </td>
                                  <td><span class="pacom-badge ${G.cls}">${a(G.label)}</span></td>
                                  <td>
                                    <div style="font-weight:500; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                      <span>${a(A.title)}</span>
                                      ${se?`<span class="pacom-badge pacom-badge--accent">${a(R.rootLabel)}${R.items.length>1?` ｜ 影响 ${R.items.length} 项`:""}</span>`:""}
                                      ${M?`<span class="pacom-badge ${M.verdict==="pass"?"pacom-badge--online":"pacom-badge--critical"}">自检 ${a(M.verdict.toUpperCase())}</span>`:""}
                                    </div>
                                    <div class="pacom-row-sub">${a(A.message)}</div>
                                  </td>
                                  <td>
                                    <div style="font-weight:500;">${a(Ie.name)}</div>
                                    <div class="pacom-row-sub">${a(Ie.zone)}</div>
                                  </td>
                                  <td>
                                    ${t.mode==="demo"?`<div style="font-weight:500; color:var(--pacom-status-warning);">${a(ke.costLabel)}</div><div class="pacom-row-sub">${a(ke.comfortLabel)}</div>`:a(A.triggeredAt)}
                                  </td>
                                  <td>
                                    <div style="font-weight:500;">${b?a(b.duration):A.status!=="resolved"&&Number.isFinite(V)&&V>=0?`${Math.floor(V)} 分钟`:"暂无数据"}</div>
                                    ${b?`<div class="pacom-row-sub" style="color:${b.worsening?"var(--pacom-status-warning)":"var(--pacom-status-online)"};">${a(b.trend)}</div>`:""}
                                  </td>
                                  <td>
                                    <span class="pacom-badge ${P?"pacom-badge--neutral":A.status==="active"?"pacom-badge--warning":"pacom-badge--online"}">
                                      ${P?`忽略 ${a(ce?.duration)}`:A.status==="active"?"待处理":A.status==="resolved"?"已恢复":"已确认"}
                                    </span>
                                  </td>
                                  <td>
                                    <div style="display:flex; justify-content:flex-end; gap:6px; align-items:center;">
                                      ${P?`<button class="pacom-btn" data-unsnooze="${a(A.id)}" ${i?"":"disabled"}>恢复监控</button>`:`
                                            ${A.status==="active"?`<button class="pacom-btn" data-mark-actioned="${a(A.id)}" ${i?"":"disabled"}>标记已处置</button>`:""}
                                            ${A.workOrderId?'<span class="pacom-badge pacom-badge--accent">已转单</span>':`<button class="pacom-btn pacom-btn--primary" data-to-wo="${a(A.id)}" ${i?"":"disabled"}>转工单</button>`}
                                          `}
                                      <button class="pacom-btn pacom-btn--ghost" data-expand-alarm="${a(A.id)}">${O?"收起":"诊断"}</button>
                                    </div>
                                  </td>
                                </tr>
                                ${O?`
                                    <tr class="pacom-table-detail-row">
                                      <td colspan="8">
                                        <div class="pacom-wo-workbench" style="gap:14px;">
                                          <div style="display:flex; flex-direction:column; gap:10px;">
                                            <div style="font-size:13px; color:var(--pacom-text-body);">
                                              <strong style="font-weight:500; color:var(--pacom-text-primary);">诊断建议：</strong>${a(ar(A))}
                                            </div>
                                            ${ce?`<div class="pacom-info-banner">忽略周期：${a(ce.duration)} ｜ 原因备注：${a(ce.reason)}</div>`:""}
                                            ${M?`
                                                <div class="pacom-banner ${M.verdict==="pass"?"pacom-banner--ok":M.verdict==="fail"?"pacom-banner--critical":""}" style="flex-direction:column; align-items:flex-start; gap:6px;">
                                                  <span class="pacom-banner-title">${a(M.summary)}</span>
                                                  <div style="display:flex; flex-direction:column; gap:2px; font-size:12px; color:var(--pacom-text-body);">
                                                    ${M.steps.map(Q=>`<span>${a(Q)}</span>`).join("")}
                                                  </div>
                                                </div>`:""}
                                            <div class="pacom-row-sub">告警编号 <code>${a(A.id)}</code> ｜ 设备编号 <code>${a(A.deviceId)}</code> ｜ 关联工单 ${a(A.workOrderId??"无")}</div>
                                          </div>
                                          <div style="display:flex; flex-direction:column; gap:8px; padding:12px 14px; border-radius:12px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-xs);">
                                            <strong style="font-size:12px; font-weight:500; color:var(--pacom-text-secondary);">快速验真与处置</strong>
                                            <div style="display:flex; gap:6px; flex-wrap:wrap;">
                                              <button class="pacom-btn pacom-btn--primary" data-run-ftt="${a(A.id)}">${he.has(A.id)?"刷新诊断回执":"单机自检（FTT）"}</button>
                                              ${t.mode==="demo"&&!P&&A.status==="active"?`<button class="pacom-btn" data-open-snooze="${a(A.id)}" ${i?"":"disabled"}>限时忽略</button>`:""}
                                              <button class="pacom-btn" data-go-ts="${a(A.deviceId)}">时序对比 →</button>
                                              <button class="pacom-btn" data-locate-home="${a(A.deviceId)}" data-device-floor="${a(A.floorId)}">定位设备 →</button>
                                            </div>
                                            ${t.mode==="demo"&&de===A.id?`
                                                <form data-snooze-form="${a(A.id)}" style="display:flex; flex-direction:column; gap:6px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle);">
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
              ${(()=>{const R=H?v.find(A=>A.id===H)??null:null;if(R){const A=ye(R.deviceId),G=J(R),Ie=!!(!i||G.cancelled||R.status==="closed");return`
                  <section class="pacom-section" data-role="wo-workbench">
                    <div class="pacom-section-head">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <button type="button" class="pacom-btn" data-expand-wo="${a(R.id)}">← 返回运维工单列表</button>
                        <h2 class="pacom-section-title">${a(R.title)}</h2>
                        <span class="pacom-badge pacom-badge--accent">${a(t.mode==="demo"?G.cmmsNo:R.id)}</span>
                        ${G.cancelled?'<span class="pacom-badge pacom-badge--neutral">已取消</span>':""}
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <select class="pacom-select" name="woStatus-${a(R.id)}" data-wo-status="${a(R.id)}" aria-label="更新工单状态" ${Ie?"disabled":""}>
                          ${["open","assigned","in_progress","resolved","closed"].map(b=>`<option value="${b}" ${R.status===b?"selected":""}>${pn[b]}</option>`).join("")}
                          ${t.mode==="demo"?`<option value="cancelled" ${G.cancelled?"selected":""}>已取消</option>`:""}
                        </select>
                      </div>
                    </div>
                    ${F===R.id?`
                        <form data-close-wo-form="${a(R.id)}" class="pacom-card" style="gap:10px;">
                          <strong style="font-size:13px; font-weight:500;">流转至「${pn[te]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
                          <div class="pacom-work-order-fields">
                            <input class="pacom-input" name="cause" placeholder="故障根因（如：Modbus 端子松动）" value="${a(G.cause??"")}" required />
                            <input class="pacom-input" name="solution" placeholder="处置方案（如：紧固端子并重启采集确认回读）" value="${a(G.solution??"")}" required />
                            <input class="pacom-input" name="actualCost" placeholder="实际费用（如 ¥380）" value="${a(G.actualCost==="--"?"":G.actualCost)}" />
                          </div>
                          <div style="display:flex; justify-content:flex-end; gap:8px;">
                            <button class="pacom-btn" type="button" data-cancel-close-wo="1">取消</button>
                            <button class="pacom-btn pacom-btn--primary" type="submit" ${i?"":"disabled"}>保存并更新状态</button>
                          </div>
                        </form>`:""}
                    ${t.mode==="live"?`<div class="pacom-card"><p>${a(R.description)}</p><div class="pacom-kv-grid">
                      <span>关联设备</span><span>${a(A.name)}</span><span>负责人</span><span>${a(R.assigneeId||"待分派")}</span>
                      <span>创建时间</span><span>${a(R.createdAt)}</span><span>更新时间</span><span>${a(R.updatedAt)}</span></div>
                      ${R.deviceId?`<button class="pacom-btn" data-locate-home="${a(R.deviceId)}" data-device-floor="${a(R.floorId)}">定位设备</button>`:""}</div>`:`<div class="pacom-wo-workbench">
                      <div style="display:flex; flex-direction:column; gap:14px;">
                        <div class="pacom-card" style="gap:10px;">
                          <strong style="font-size:14px; font-weight:500;">工单描述与现场检查任务清单</strong>
                          <div class="pacom-row-sub">${a(R.description)}</div>
                          <div style="display:flex; flex-direction:column; gap:6px;">
                            ${G.tasks.map(b=>`
                                <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; font-size:13px; padding:8px 12px; border-radius:10px; background:var(--pacom-surface-primary);">
                                  <span style="display:inline-flex; align-items:center; gap:8px;">
                                    <input type="checkbox" name="woTask-${a(b.id)}" data-wo-task="${a(R.id)}" data-task-id="${a(b.id)}" ${b.done?"checked":""} ${Ie?"disabled":""} />
                                    <span>${a(b.label)}</span>
                                  </span>
                                  ${b.unit?`<span class="pacom-row-sub">实测：${a(b.reading??"--")} ${a(b.unit)}</span>`:""}
                                </label>`).join("")}
                          </div>
                        </div>
                        <div class="pacom-card" style="gap:8px;">
                          <strong style="font-size:14px; font-weight:500;">全生命周期操作历史</strong>
                          <div style="display:flex; flex-direction:column; gap:6px; font-size:13px; color:var(--pacom-text-body);">
                            ${G.history.map(b=>`<span>• <span class="pacom-row-sub">${a(b.at)}</span> — ${a(b.text)}</span>`).join("")}
                          </div>
                        </div>
                      </div>
                      <div class="pacom-card" style="gap:10px;">
                        <strong style="font-size:14px; font-weight:500;">工单摘要与费用核算</strong>
                        <div class="pacom-kv-grid">
                          <span class="pacom-kv-label">内部编号</span><span><code>${a(R.id)}</code></span>
                          <span class="pacom-kv-label">CMMS 同步</span><span><code>${a(G.cmmsNo)}</code> ｜ 已同步</span>
                          <span class="pacom-kv-label">关联设备</span><span>${a(A.name)}（${a(A.zone)}）</span>
                          <span class="pacom-kv-label">处理工作组</span><span>${a(G.assigneeGroup)}</span>
                          <span class="pacom-kv-label">费用核算</span><span>预估 ${a(G.estCost)} / 实际 ${a(G.actualCost)}</span>
                          <span class="pacom-kv-label">故障根因</span><span>${a(G.cause??"待完单填写")}</span>
                          <span class="pacom-kv-label">处置方案</span><span>${a(G.solution??"待完单填写")}</span>
                        </div>
                        <div style="display:flex; gap:8px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle);">
                          <button class="pacom-btn" data-go-ts="${a(R.deviceId??"")}">查看时序 →</button>
                          <button class="pacom-btn" data-locate-home="${a(R.deviceId??"")}" data-device-floor="${a(R.floorId)}">定位设备 →</button>
                        </div>
                      </div>
                    </div>`}
                  </section>`}return`
                <section class="pacom-table-card">
                  <div class="pacom-table-toolbar">
                    <div class="pacom-table-toolbar-group" style="flex:1; min-width:min(220px,100%);">
                      <input class="pacom-input" name="woSearch" style="max-width:240px;" data-alarm-search placeholder="搜索工单标题、编号或设备…" value="${a(Se)}" aria-label="搜索工单" />
                      <div class="pacom-tabs" role="group" aria-label="工单状态筛选">
                        <button class="pacom-tab" aria-selected="${T==="all"}" data-wo-pill="all">全部</button>
                        <button class="pacom-tab" aria-selected="${T==="open"}" data-wo-pill="open">进行中</button>
                        <button class="pacom-tab" aria-selected="${T==="resolved"}" data-wo-pill="resolved">已解决</button>
                        <button class="pacom-tab" aria-selected="${T==="closed"}" data-wo-pill="closed">已关闭</button>
                        ${t.mode==="demo"?`<button class="pacom-tab" aria-selected="${T==="cancelled"}" data-wo-pill="cancelled">已取消</button>`:""}
                      </div>
                    </div>
                    <span class="pacom-row-sub">共 ${$e.length} 条工单</span>
                  </div>
                  ${$e.length===0?'<div class="pacom-empty-state"><strong>暂无符合条件的运维工单</strong><span>可在「实时告警」中一键将告警转为运维工单。</span></div>':`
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
                            ${$e.map(A=>{const G=ye(A.deviceId),Ie=J(A),b=!!(!i||Ie.cancelled||A.status==="closed");return`
                                  <tr>
                                    <td>
                                      <div style="font-weight:500; display:flex; align-items:center; gap:6px;">
                                        <span>${a(A.title)}</span>
                                        ${Ie.cancelled?'<span class="pacom-badge pacom-badge--neutral">已取消</span>':""}
                                      </div>
                                      <div class="pacom-row-sub">${a(A.description)} ｜ <code>${a(A.id)}</code></div>
                                    </td>
                                    <td>
                                      <div style="font-weight:500;">${a(G.name)}</div>
                                      <div class="pacom-row-sub">${a(G.zone)}</div>
                                    </td>
                                    <td>
                                      ${t.mode==="live"?a(A.assigneeId||"待分派"):`<div style="font-weight:500;"><code>${a(Ie.cmmsNo)}</code> <span class="pacom-badge pacom-badge--online">已同步</span></div>
                                      <div class="pacom-row-sub">${a(Ie.assigneeGroup)} ｜ 预估 ${a(Ie.estCost)}</div>`}
                                    </td>
                                    <td>
                                      <div style="display:flex; justify-content:flex-end; gap:6px; align-items:center;">
                                        <select class="pacom-select" name="woStatusList-${a(A.id)}" data-wo-status="${a(A.id)}" aria-label="更新工单状态" ${b?"disabled":""}>
                                          ${["open","assigned","in_progress","resolved","closed"].map(V=>`<option value="${V}" ${A.status===V?"selected":""}>${pn[V]}</option>`).join("")}
                                          ${t.mode==="demo"?`<option value="cancelled" ${Ie.cancelled?"selected":""}>已取消</option>`:""}
                                        </select>
                                        <button class="pacom-btn" data-expand-wo="${a(A.id)}">进入详情 →</button>
                                      </div>
                                    </td>
                                  </tr>
                                  ${F===A.id?`
                                      <tr class="pacom-table-detail-row">
                                        <td colspan="4">
                                          <form data-close-wo-form="${a(A.id)}" style="display:flex; flex-direction:column; gap:8px; padding:12px; border-radius:12px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-xs);">
                                            <strong style="font-size:13px; font-weight:500;">流转至「${pn[te]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
                                            <div class="pacom-work-order-fields">
                                              <input class="pacom-input" name="cause" placeholder="故障根因（如：Modbus 端子松动）" value="${a(Ie.cause??"")}" required />
                                              <input class="pacom-input" name="solution" placeholder="处置方案（如：紧固端子并重启采集确认回读）" value="${a(Ie.solution??"")}" required />
                                              <input class="pacom-input" name="actualCost" placeholder="实际费用（如 ¥380）" value="${a(Ie.actualCost==="--"?"":Ie.actualCost)}" />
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
    `}),h.bind(e,{onToggle:()=>{g=!g,Z(),g&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{g=!1},onPick:R=>{m=R,g=!1,ue.clear(),xe=null,H=null,de=null,F=null,Ce="",We="",be()}}),e.querySelectorAll("[data-main-tab]").forEach(R=>{R.addEventListener("click",()=>{c=R.dataset.mainTab??"alarms",Ce="",Z()})}),e.querySelectorAll("[data-kpi-filter]").forEach(R=>{R.addEventListener("click",()=>{const A=R.dataset.kpiFilter;Ce="",A==="workorders"?(c="workorders",T=T==="open"?"all":"open"):(A==="active"||A==="acknowledged")&&(c="alarms",E=E===A?"all":A),Z()})}),e.querySelectorAll("[data-status-pill]").forEach(R=>{R.addEventListener("click",()=>{E=R.dataset.statusPill??"all",Z()})}),e.querySelectorAll("[data-wo-pill]").forEach(R=>{R.addEventListener("click",()=>{T=R.dataset.woPill??"all",Z()})}),e.querySelector("[data-refresh-alarms]")?.addEventListener("click",()=>{Ce="",be()}),e.querySelector("[data-toggle-group]")?.addEventListener("click",()=>{se=!se,Z()}),e.querySelector("[data-severity-filter]")?.addEventListener("change",R=>{Y=R.currentTarget.value,Z()}),e.querySelector("[data-alarm-sort]")?.addEventListener("change",R=>{ne=R.currentTarget.value??"impact",Z()});const Xe=e.querySelector("[data-alarm-search]");Ma(Xe,R=>{const A=R.currentTarget,G=A.selectionStart??A.value.length;Se=A.value,Z();const Ie=e.querySelector("[data-alarm-search]");Ie&&(Ie.focus(),Ie.setSelectionRange(G,G))}),e.querySelectorAll("[data-check-alarm]").forEach(R=>{R.addEventListener("change",()=>{if(!i)return;const A=R.dataset.checkAlarm;A&&(R.checked?ue.add(A):ue.delete(A),Z())})}),e.querySelector("[data-batch-ack]")?.addEventListener("click",async()=>{if(!i)return;We="";const R=new Set(C.filter(G=>G.status==="active"&&!me.has(G.id)).map(G=>G.id)),A=Array.from(ue).filter(G=>R.has(G));if(A.length===0){ue.clear(),Z();return}try{for(const G of A)await t.acknowledgeAlarm(G,"告警中心批量确认");ue.clear(),Ce=`已批量确认 ${A.length} 条告警。`,await be()}catch(G){We=G instanceof Error?G.message:String(G),Z()}}),e.querySelectorAll("[data-expand-alarm]").forEach(R=>{R.addEventListener("click",()=>{const A=R.dataset.expandAlarm??null;xe=xe===A?null:A,de=null,Z(),A&&e.querySelector(`[data-expand-alarm="${CSS.escape(A)}"]`)?.focus({preventScroll:!0})})}),e.querySelectorAll("[data-expand-wo]").forEach(R=>{R.addEventListener("click",()=>{const A=R.dataset.expandWo??null;H=H===A?null:A,Z(),A&&e.querySelector(`[data-expand-wo="${CSS.escape(A)}"]`)?.focus({preventScroll:!0})})}),e.querySelectorAll("[data-run-ftt]").forEach(R=>{R.addEventListener("click",()=>{const A=C.find(G=>G.id===R.dataset.runFtt);A&&le(A)})}),e.querySelectorAll("[data-open-snooze]").forEach(R=>{R.addEventListener("click",()=>{i&&(de=R.dataset.openSnooze??null,Z())})}),e.querySelector("[data-cancel-snooze]")?.addEventListener("click",()=>{de=null,Z()}),e.querySelectorAll("[data-snooze-form]").forEach(R=>{R.addEventListener("submit",A=>{if(A.preventDefault(),!i)return;const G=R.dataset.snoozeForm;if(!G)return;const Ie=new FormData(R),b=String(Ie.get("duration")??"24h"),V=String(Ie.get("reason")??"").trim()||"现场核查中";me.set(G,{duration:b,reason:V}),ue.delete(G),de=null,Ce=`已限时忽略该告警（${b} ｜ ${V}），可在「已忽略」页签中随时恢复。`,Z()})}),e.querySelectorAll("[data-unsnooze]").forEach(R=>{R.addEventListener("click",()=>{if(!i)return;const A=R.dataset.unsnooze;A&&(me.delete(A),Ce="已恢复该告警的实时监控。",Z())})}),e.querySelectorAll("[data-go-ts]").forEach(R=>{R.addEventListener("click",()=>{const A=R.dataset.goTs??"";window.location.hash=`#analysis?tab=timeseries&device=${encodeURIComponent(A)}`})}),e.querySelectorAll("[data-locate-home]").forEach(R=>{R.addEventListener("click",()=>{const A=R.dataset.locateHome??"",G=R.dataset.deviceFloor;window.location.hash=A&&G?`#home?${new URLSearchParams({floor:G,device:A})}`:"#home"})}),e.querySelectorAll("[data-mark-actioned]").forEach(R=>{R.addEventListener("click",async()=>{if(!i)return;We="";const A=R.dataset.markActioned;try{await t.acknowledgeAlarm(A,"现场自处理完成（Mark Actioned）"),ue.delete(A),Ce="已确认该告警并记录现场处理说明。",await be()}catch(G){We=G instanceof Error?G.message:String(G),Z()}})}),e.querySelectorAll("[data-to-wo]").forEach(R=>{R.addEventListener("click",async()=>{if(!i)return;We="";const A=C.find(G=>G.id===R.dataset.toWo);if(A)try{await t.createWorkOrder({floorId:A.floorId,deviceId:A.deviceId,alarmId:A.id,title:`处置告警：${A.title}`,description:A.message}),Ce=`已将「${A.title}」转为运维工单。`,await be()}catch(G){We=G instanceof Error?G.message:String(G),Z()}})}),e.querySelectorAll("[data-wo-status]").forEach(R=>{R.addEventListener("change",async()=>{if(!i)return;const A=R.dataset.woStatus,G=R.value;if(We="",G==="cancelled"){if(t.mode!=="demo")return;const Ie=v.find(b=>b.id===A);if(Ie){const b=J(Ie);b.cancelled=!0,b.history.unshift({at:"刚刚",text:"将工单标记为「已取消」（不计入已关闭闭环率）"}),Ce="工单已移入「已取消」分类并锁定编辑。",Z()}return}if(t.mode==="demo"&&(G==="resolved"||G==="closed")){F=A,te=G,Z();return}try{R.disabled=!0;const Ie=await t.updateWorkOrderStatus(A,G);if(Ie?.id!==A||Ie.status!==G)throw new Error("尚未收到该工单的状态确认。");const b=v.find(V=>V.id===A);b&&J(b).history.unshift({at:"刚刚",text:`状态变更为「${pn[G]}」`}),Ce="工单状态已更新。",await be()}catch(Ie){We=Ie instanceof Error?Ie.message:String(Ie),await be()}})}),e.querySelector("[data-cancel-close-wo]")?.addEventListener("click",()=>{F=null,Z()}),e.querySelectorAll("[data-close-wo-form]").forEach(R=>{R.addEventListener("submit",async A=>{if(A.preventDefault(),!i||t.mode!=="demo")return;const G=R.dataset.closeWoForm,Ie=new FormData(R),b=String(Ie.get("cause")??"").trim(),V=String(Ie.get("solution")??"").trim(),ke=String(Ie.get("actualCost")??"").trim();try{await t.updateWorkOrderStatus(G,te);const O=v.find(ce=>ce.id===G);if(O){const ce=J(O);ce.cause=b,ce.solution=V,ke&&(ce.actualCost=ke),ce.history.unshift({at:"刚刚",text:`流转至「${pn[te]}」｜ 根因：${b}`})}F=null,H=G,Ce=`工单已更新为「${pn[te]}」，根因与方案已沉淀归档。`,await be()}catch(O){We=O instanceof Error?O.message:String(O),Z()}})}),e.querySelectorAll("[data-wo-task]").forEach(R=>{R.addEventListener("change",()=>{if(!i)return;const A=v.find(b=>b.id===R.dataset.woTask);if(!A)return;const Ie=J(A).tasks.find(b=>b.id===R.dataset.taskId);Ie&&(Ie.done=R.checked),Z()})})}await be()}function ra(e){if(typeof e=="number"&&Number.isFinite(e))return String(e);const t=String(e??"");return'"'+(/^\s*[=+@-]|^[\t\r\n]/.test(t)?"'"+t:t).replaceAll('"','""')+'"'}const sr=De("chevron-down",12),Io=[{id:"energy",label:"能源",desc:"分项能耗、峰谷负荷与节能基线对比"},{id:"environment",label:"环境",desc:"ASHRAE 舒适带、室内温湿度与 CO₂ 空气质量"},{id:"occupancy",label:"占用",desc:"工位与会议室空间利用率分析"},{id:"health",label:"设备健康",desc:"在线率、通信延迟与数采断流分布"},{id:"carbon",label:"碳排放",desc:"等效碳排强度与节能减碳基线"}],ir={energy:{title:"分项能耗构成与节能估算",summary:"已实现月度节省约 ¥ 1,420（潜在可再挖潜 ¥ 680），主要来自非占用时段暖通降载。",items:[{name:"暖通空调系统",pct:54.2,detail:"1,206 kWh",color:"var(--pacom-accent-solid)"},{name:"智能照明回路",pct:28.6,detail:"637 kWh",color:"var(--pacom-brand)"},{name:"实验仪器与插座",pct:12.4,detail:"276 kWh",color:"var(--pacom-status-online)"},{name:"网关与公共设施",pct:4.8,detail:"107 kWh",color:"var(--pacom-text-muted)"}]},environment:{title:"ASHRAE 舒适带与室内空气质量",summary:"全天温湿度综合达标率 96.2%，室内空间 CO₂ 全程低于 650 ppm。",items:[{name:"温度舒适区间（22–25°C）",pct:96.2,detail:"均温 23.4°C",color:"var(--pacom-status-online)"},{name:"相对湿度达标（40–60%）",pct:94.5,detail:"均湿 51%",color:"var(--pacom-accent-solid)"},{name:"室内 CO₂ 优良（<600 ppm）",pct:98.1,detail:"峰值 540 ppm",color:"var(--pacom-brand)"}]},occupancy:{title:"空间类型利用率分布",summary:"工作日 09:30–17:30 为使用高峰，午间与晚间具备进一步节能空间。",items:[{name:"东侧实验区",pct:74,detail:"高频使用",color:"var(--pacom-accent-solid)"},{name:"702 会议室",pct:62,detail:"日均 4.8 小时",color:"var(--pacom-brand)"},{name:"西侧办公区",pct:52,detail:"弹性工位",color:"var(--pacom-status-online)"}]},health:{title:"子系统在线与通信健康度",summary:"边缘网关与照明/传感链路运行稳定，1 台 VAV 离线待复核。",items:[{name:"照明与调光回路",pct:100,detail:"全部在线",color:"var(--pacom-status-online)"},{name:"环境传感网络",pct:100,detail:"延迟 18 ms",color:"var(--pacom-accent-solid)"},{name:"暖通末端控制",pct:50,detail:"1 台离线",color:"var(--pacom-status-warning)"}]},carbon:{title:"碳排放来源拆解",summary:"按华南电网排放因子折算，本周期较基线减少碳排约 86 kgCO₂e。",items:[{name:"暖通制冷碳排",pct:54.2,detail:"634 kgCO₂e",color:"var(--pacom-accent-solid)"},{name:"照明用电碳排",pct:28.6,detail:"335 kgCO₂e",color:"var(--pacom-brand)"},{name:"设备与基础负荷",pct:17.2,detail:"201 kgCO₂e",color:"var(--pacom-text-muted)"}]}},lr=[{name:"14:00–16:00 峰值时段（主空调主机 + FCU）",pct:88,detail:"峰值 42.6 kW",color:"var(--pacom-status-warning)"},{name:"10:00–12:00 上午高峰（实验区全负荷）",pct:76,detail:"36.8 kW",color:"var(--pacom-accent-solid)"},{name:"19:00–21:00 晚间值守（基础照明与通风）",pct:29,detail:"14.2 kW",color:"var(--pacom-status-online)"}],Na=["#0088cc","#2e9461","#d97706","#6d4aff","#c2410c","#202a44"];function rr(e,t){const n=Number(String(e).replaceAll(",","")),o=t??"";return Number.isFinite(n)?o==="kWh"&&Math.abs(n)>=1e4?{value:(n/1e3).toFixed(1),unit:"MWh",title:`精确值：${n.toLocaleString("en-US")} kWh`}:{value:Number.isInteger(n)?n.toLocaleString("en-US"):n.toLocaleString("en-US",{maximumFractionDigits:1}),unit:o,title:`${n.toLocaleString("en-US")} ${o}`.trim()}:{value:e,unit:o,title:`${e} ${o}`.trim()}}function cr(e,t){const n=Math.max(...e.series.map(h=>Math.max(h.value,h.baseline??0)),1),o=46,s=34,r=36,i=Math.max(e.series.length*(o+s)+r*2,620),u=228,y=184,m=132,f=[0,.25,.5,.75,1].map(h=>{const g=Math.round(y-h*m);return`<line x1="${r-8}" y1="${g}" x2="${i-18}" y2="${g}" stroke="oklch(85.12% 0 107 / 0.55)" stroke-dasharray="${h===0?"0":"3 3"}" />`}).join(""),p=e.series.map((h,g)=>{const C=r+g*(o+s),v=Math.max(0,Math.round(h.value/n*m)),I=y-v,c=typeof h.baseline=="number"&&h.value>h.baseline*1.08,E=c?`<rect x="${C-8}" y="34" width="${o+16}" height="${y-34}" rx="8" fill="oklch(58.53% 0.2203 26.56 / 0.09)" />`:"",T=typeof h.baseline=="number"?`<line x1="${C-5}" y1="${Math.round(y-h.baseline/n*m)}" x2="${C+o+5}" y2="${Math.round(y-h.baseline/n*m)}" stroke="var(--pacom-brand)" stroke-width="1.5" stroke-dasharray="3 2" opacity="0.6" />`:"",Y=t&&(c||g===1)?`<g><title>${c?"事件：告警触发 / 负荷超基线":"事件：执行节能排程下发"}</title><circle cx="${C+o/2}" cy="18" r="7" fill="${c?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"}" /><text x="${C+o/2}" y="21" text-anchor="middle" font-size="8.5" font-weight="500" fill="#fff">${c?"!":"S"}</text></g>`:"",ne=h.value>=1e4?`${(h.value/1e3).toFixed(1)}k`:h.value.toLocaleString("en-US");return`
        ${E}
        ${T}
        ${Y}
        <g>
          <title>${a(h.label)}：实测 ${h.value.toLocaleString("en-US")} ${a(e.unit)}${h.baseline!==void 0?` / 基线 ${h.baseline.toLocaleString("en-US")} ${a(e.unit)}`:""}</title>
          <rect x="${C}" y="${I}" width="${o}" height="${v}" rx="7" fill="${c?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"}" opacity="0.88" />
        </g>
        <text x="${C+o/2}" y="${I-8}" text-anchor="middle" font-size="11" font-weight="500" fill="var(--pacom-text-primary)">${ne}</text>
        <text x="${C+o/2}" y="${y+22}" text-anchor="middle" font-size="11" fill="var(--pacom-text-secondary)">${a(h.label)}</text>
      `}).join("");return`
    <svg viewBox="0 0 ${i} ${u}" style="width:100%; height:232px; display:block;" role="img" aria-label="${a(e.category)} 趋势图">
      ${f}
      ${p}
    </svg>
  `}function dr(e,t){const n=e.connectivity==="offline";if(e.category==="hvac"){const o=Number(e.telemetry.setpoint?.value??24);return[{id:`${e.id}:temp`,deviceId:e.id,deviceName:e.name,pointKey:"temp",label:"室内温度",unit:"°C",points:n?[23.8,24,24.1,null,null,null,null,null]:[o+.8,o+.6,o+.3,o,o-.2,o+.1,o+.2,o],offline:n,colorIdx:t},{id:`${e.id}:setpoint`,deviceId:e.id,deviceName:e.name,pointKey:"setpoint",label:"设定温度",unit:"°C",points:n?[24,24,24,null,null,null,null,null]:[o,o,o,o,o,o,o,o],offline:n,colorIdx:t+1},{id:`${e.id}:valve`,deviceId:e.id,deviceName:e.name,pointKey:"valve",label:"冷阀开度",unit:"%",points:n?[42,46,51,null,null,null,null,null]:[20,24,38,62,74,68,52,30],offline:n,colorIdx:t+2}]}if(e.category==="lighting"){const o=Number(e.telemetry.dimming?.value??60);return[{id:`${e.id}:dimming`,deviceId:e.id,deviceName:e.name,pointKey:"dimming",label:"回路亮度",unit:"%",points:[0,0,Math.round(o*.8),o,o,Math.round(o*.6),o,Math.round(o*.9)],offline:n,colorIdx:t},{id:`${e.id}:power`,deviceId:e.id,deviceName:e.name,pointKey:"power",label:"实时功率",unit:"W",points:[12,12,220,285,290,175,280,245],offline:n,colorIdx:t+1}]}if(e.category==="sensor"){const o=Number(e.telemetry.temp?.value??23.4);return[{id:`${e.id}:temp`,deviceId:e.id,deviceName:e.name,pointKey:"temp",label:"室内温度",unit:"°C",points:[o-.5,o-.3,o,o+.3,o+.5,o+.2,o+.1,o],offline:n,colorIdx:t},{id:`${e.id}:co2`,deviceId:e.id,deviceName:e.name,pointKey:"co2",label:"CO₂ 浓度",unit:"ppm",points:[410,415,440,520,580,540,495,430],offline:n,colorIdx:t+1},{id:`${e.id}:humidity`,deviceId:e.id,deviceName:e.name,pointKey:"humidity",label:"相对湿度",unit:"%RH",points:[49,50,51,52,53,51,50,49],offline:n,colorIdx:t+2}]}return[{id:`${e.id}:latency`,deviceId:e.id,deviceName:e.name,pointKey:"latency",label:"心跳延迟",unit:"ms",points:[16,18,17,19,18,17,18,18],offline:n,colorIdx:t}]}function pr(e){const t=e.points.filter(u=>typeof u=="number");if(!t.length)return{min:"-",avg:"-",max:"-",curr:"离线"};const n=Math.min(...t),o=Math.max(...t),s=t.reduce((u,y)=>u+y,0)/t.length,r=e.points[e.points.length-1],i=u=>Math.abs(u)<100&&!Number.isInteger(u)?u.toFixed(1):Math.round(u).toString();return{min:i(n),avg:s.toFixed(Math.abs(s)<100?1:0),max:i(o),curr:typeof r=="number"?i(r):"离线"}}function ur(e,t,n){const o=["00:00","03:00","06:00","09:00","12:00","15:00","18:00","21:00"];if(!e.length)return'<div class="pacom-empty-state"><strong>尚未勾选设备测点</strong><span>请在左侧展开设备并勾选 1 个或多个测点以开始多点时序对比。</span></div>';const s=(i,u)=>{const I=[];for(const H of i)for(const de of H.points)typeof de=="number"&&I.push(de);const c=I.length?Math.min(...I)*.92:0,E=I.length?Math.max(...I)*1.08:100,T=Math.max(E-c,1),Y=[0,.5,1].map(H=>{const de=Math.round(26+106*(1-H)),F=(c+T*H).toFixed(T<15?1:0);return`
          <line x1="44" y1="${de}" x2="662" y2="${de}" stroke="oklch(85.12% 0 107 / 0.5)" stroke-dasharray="${H===0?"0":"3 3"}" />
          <text x="38" y="${de+3}" text-anchor="end" font-size="10" fill="var(--pacom-text-secondary)">${F}</text>
        `}).join(""),ne=o.map((H,de)=>`<text x="${44+de/(o.length-1)*618}" y="152" text-anchor="middle" font-size="10" fill="var(--pacom-text-secondary)">${H}</text>`).join(""),se=i.map((H,de)=>{const F=Na[(H.colorIdx+de)%Na.length],te=H.points,ue=[];let me=44,he=26+106/2,_e=!1;te.forEach((ge,q)=>{const B=44+q/(te.length-1)*618;if(typeof ge=="number"){const X=26+106*(1-(ge-c)/T);ue.push(`${B.toFixed(1)},${X.toFixed(1)}`),me=B,he=X}else _e=!0});const re=n?te.map((ge,q)=>{if(typeof ge!="number")return null;const B=44+q/(te.length-1)*618,ee=26+106*(1-(ge*.96-c)/T);return`${B.toFixed(1)},${ee.toFixed(1)}`}).filter(Boolean).join(" "):"";return`
          ${re?`<polyline fill="none" stroke="${F}" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.42" points="${re}" />`:""}
          ${ue.length?`<polyline fill="none" stroke="${F}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="${ue.join(" ")}" />`:""}
          ${_e?`<line x1="${me.toFixed(1)}" y1="${he.toFixed(1)}" x2="662" y2="${he.toFixed(1)}" stroke="var(--pacom-status-offline)" stroke-width="1.6" stroke-dasharray="4 4" /><text x="658" y="${he-6}" text-anchor="end" font-size="10" fill="var(--pacom-status-warning)">No Data（断流离线）</text>`:""}
        `}).join(""),Se=`
      <g><title>09:00 自动执行早间预冷排程</title><circle cx="${44+3/7*618}" cy="12" r="6" fill="var(--pacom-accent-solid)" /><text x="${44+3/7*618}" y="14.8" text-anchor="middle" font-size="7.5" font-weight="500" fill="#fff">S</text></g>
      <g><title>15:00 VAV-02 通信离线告警</title><circle cx="${44+5/7*618}" cy="12" r="6" fill="var(--pacom-status-warning)" /><text x="${44+5/7*618}" y="15" text-anchor="middle" font-size="8" fill="#fff">!</text></g>
    `,xe=i.map((H,de)=>{const F=Na[(H.colorIdx+de)%Na.length],te=pr(H);return`
          <tr>
            <td><span style="display:inline-flex; align-items:center; gap:6px;"><span style="width:7px; height:7px; border-radius:50%; background:${F};"></span>${a(H.deviceName)} ｜ ${a(H.label)}</span></td>
            <td><strong>${a(te.curr)}</strong> <span class="pacom-row-sub">${a(H.unit)}</span></td>
            <td>${a(te.min)} <span class="pacom-row-sub">${a(H.unit)}</span></td>
            <td>${a(te.avg)} <span class="pacom-row-sub">${a(H.unit)}</span></td>
            <td>${a(te.max)} <span class="pacom-row-sub">${a(H.unit)}</span></td>
          </tr>`}).join("");return`
      <div class="pacom-card" style="padding:14px 16px; gap:10px;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
          <strong style="font-size:13px; font-weight:500;">${a(u)}</strong>
          <div style="display:flex; gap:10px; flex-wrap:wrap; font-size:12px;">
            ${i.map((H,de)=>`<span style="display:inline-flex; align-items:center; gap:5px;"><span style="width:8px; height:8px; border-radius:50%; background:${Na[(H.colorIdx+de)%Na.length]};"></span>${a(H.deviceName)}｜${a(H.label)}</span>`).join("")}
          </div>
        </div>
        <svg viewBox="0 0 680 158" style="width:100%; height:158px; display:block;">
          ${Y}
          ${ne}
          ${Se}
          ${se}
        </svg>
        <div class="pacom-table-wrap" data-scroll-pane="${a(u)}" style="border-top:var(--hw) solid var(--pacom-border-subtle); padding-top:6px;">
          <table class="pacom-table" style="font-size:12px;">
            <thead><tr><th>测点</th><th>当前值</th><th>最小值 (Min)</th><th>平均值 (Avg)</th><th>最大值 (Max)</th></tr></thead>
            <tbody>${xe}</tbody>
          </table>
        </div>
      </div>
    `};if(t==="shared")return s(e,"单图叠合对比（Shared）");const r=new Map;for(const i of e){const u=r.get(i.unit)??[];u.push(i),r.set(i.unit,u)}return Array.from(r.entries()).map(([i,u])=>s(u,`按单位分组泳道（${i}）`)).join("")}function mr(e){const t=[["时段",`数值 (${e.unit})`,`基线 (${e.unit})`].map(ra).join(","),...e.series.map(r=>[r.label,r.value,r.baseline].map(ra).join(","))],n=new Blob([`\uFEFF${t.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),o=URL.createObjectURL(n),s=document.createElement("a");s.href=o,s.download=`pacom-${e.category}-${e.range}.csv`,s.click(),URL.revokeObjectURL(o)}function fr(e){const t=["00:00","03:00","06:00","09:00","12:00","15:00","18:00","21:00"],n=["时间",...e.map(u=>`${u.deviceName}｜${u.label}(${u.unit})`)].map(ra).join(","),o=t.map((u,y)=>[u,...e.map(m=>m.points[y]??"No Data")].map(ra).join(",")),s=new Blob([`\uFEFF${[n,...o].join(`
`)}`],{type:"text/csv;charset=utf-8;"}),r=URL.createObjectURL(s),i=document.createElement("a");i.href=r,i.download="pacom-timeseries-export.csv",i.click(),URL.revokeObjectURL(r)}async function vr(e,t,n){const o=new URLSearchParams(window.location.hash.split("?")[1]??""),s=o.get("tab"),r=o.get("cat"),i=o.get("device"),u=o.get("points"),y=o.get("mode"),m=o.get("interval");let f=s==="timeseries"?"timeseries":r&&Io.some(Pe=>Pe.id===r)?r:"energy",p="7d",h="2026-11-16",g="2026-11-23";const C=await t.getSpatialTree(),v=Fa(C,n.scope),I=!!n.scope.allowedZoneIds?.length||n.role==="operator"||n.role==="space_user",c=t.mode!=="demo";function E(Pe){if(v.projects.length===0)return{scope:{level:"all-projects"},scopeId:"",scopeLabel:"暂无授权空间",floorIds:[]};if(Pe.level==="all-projects")return{scope:Pe,scopeId:"",scopeLabel:"全部项目",floorIds:v.floors.map(A=>A.id)};const Oe=v.floors[0],$e=Oe?v.buildings.find(A=>A.id===Oe.buildingId):v.buildings[0],Xe=$e?v.projects.find(A=>A.id===$e.projectId):v.projects[0],R=()=>Oe&&$e&&Xe?{scope:{level:"floor",projectId:Xe.id,buildingId:$e.id,floorId:Oe.id},scopeId:Oe.id,scopeLabel:`${Xe.name} / ${$e.name} / ${Oe.name}`,floorIds:[Oe.id]}:$e&&Xe?{scope:{level:"building",projectId:Xe.id,buildingId:$e.id},scopeId:I?"":$e.id,scopeLabel:`${Xe.name} / ${$e.name}`,floorIds:[]}:{scope:{level:"project",projectId:Xe.id},scopeId:I?"":Xe.id,scopeLabel:Xe.name,floorIds:[]};if(Pe.level==="floor"){const A=v.floors.find(G=>G.id===Pe.floorId);if(A){const G=v.buildings.find(b=>b.id===A.buildingId),Ie=G?v.projects.find(b=>b.id===G.projectId):void 0;return{scope:{level:"floor",projectId:Ie?.id??Pe.projectId,buildingId:G?.id??Pe.buildingId,floorId:A.id},scopeId:A.id,scopeLabel:[Ie?.name,G?.name,A.name].filter(Boolean).join(" / "),floorIds:[A.id]}}return R()}if(Pe.level==="building"){const A=v.buildings.find(G=>G.id===Pe.buildingId);if(A){const G=v.projects.find(Ie=>Ie.id===A.projectId);return{scope:{level:"building",projectId:G?.id??Pe.projectId,buildingId:A.id},scopeId:I?"":A.id,scopeLabel:[G?.name,A.name].filter(Boolean).join(" / "),floorIds:v.floors.filter(Ie=>Ie.buildingId===A.id).map(Ie=>Ie.id)}}return R()}if(Pe.level==="project"){const A=v.projects.find(G=>G.id===Pe.projectId);if(A){const G=new Set(v.buildings.filter(Ie=>Ie.projectId===A.id).map(Ie=>Ie.id));return{scope:{level:"project",projectId:A.id},scopeId:I?"":A.id,scopeLabel:A.name,floorIds:v.floors.filter(Ie=>G.has(Ie.buildingId)).map(Ie=>Ie.id)}}return R()}return R()}const T=E(Ja());let Y=T.scope;const ne=Pn();let se=!1,Se=T.scopeId,xe=T.scopeLabel,H=T.floorIds,de="chart",F=!c,te="breakdown",ue=!1,me=[],he=null,_e=null,re=0,ge=0,q=[],B=!1,X="",ee=[];const Ce=new Map;let We=[];const Je=new Set,J=new Set;let be=[];function ye(Pe){if(Ce.clear(),We=[],c){Je.clear(),J.clear(),be=[];return}ee.forEach(($e,Xe)=>{const R=dr($e,Xe);Ce.set($e.id,R),We.push(...R)}),Je.clear(),J.clear();const Oe=[];if(Pe&&u?u.split(",").forEach($e=>{We.some(Xe=>Xe.id===$e)&&Oe.push($e)}):Pe&&i&&Ce.has(i)&&(Ce.get(i)??[]).slice(0,2).forEach($e=>Oe.push($e.id)),!Oe.length){const $e=ee.find(A=>A.category==="hvac"),Xe=ee.find(A=>A.category==="sensor"),R=ee.find(A=>A.category==="lighting");$e&&(Ce.get($e.id)??[]).slice(0,2).forEach(A=>Oe.push(A.id)),Xe&&(Ce.get(Xe.id)??[]).slice(0,1).forEach(A=>Oe.push(A.id)),R&&(Ce.get(R.id)??[]).slice(0,1).forEach(A=>Oe.push(A.id)),Oe.length||We.slice(0,3).forEach(A=>Oe.push(A.id))}Oe.forEach($e=>Je.add($e)),ee.filter(($e,Xe)=>Xe<2||(Ce.get($e.id)??[]).some(R=>Je.has(R.id))).forEach($e=>J.add($e.id)),be=[{id:"fav-hvac",name:"空调温控与 CO₂ 联动对照",pointIds:We.filter($e=>$e.pointKey==="temp"||$e.pointKey==="setpoint"||$e.pointKey==="co2").slice(0,4).map($e=>$e.id),mode:"grouped",interval:"1h"},{id:"fav-light",name:"照明回路亮度与功率对比",pointIds:We.filter($e=>$e.pointKey==="dimming"||$e.pointKey==="power").slice(0,4).map($e=>$e.id),mode:"grouped",interval:"15m"}]}async function le(Pe){if(c)return;const Oe=++ge,$e=[...H];Pe||(ee=[],ye(!1));const Xe=await Promise.allSettled($e.map(async R=>Sa(await t.getFloorDevices(R),R,n.scope)));Oe===ge&&(q=$e.filter((R,A)=>Xe[A]?.status==="rejected"),ee=Xe.flatMap(R=>R.status==="fulfilled"?R.value:[]),ye(Pe),!Pe&&f==="timeseries"&&ve())}await le(!0);let Z=y==="shared"||y==="grouped"?y:"grouped",K=m==="15m"||m==="1h"||m==="1d"?m:"1h",fe=!1,Ge="";function ae(){return p==="custom"&&!c?"30d":p==="custom"?"7d":p}async function Te(){const Pe=++re,Oe=Se,$e=xe,Xe=f==="timeseries"?"energy":f,R=ae();if(!Oe){he=null,_e=null,me=[],X="";const A=new Set(H),G=I?v.floors.filter(b=>A.has(b.id)).map(b=>{const V=v.buildings.find(O=>O.id===b.buildingId),ke=v.projects.find(O=>O.id===V.projectId);return{id:b.id,label:[ke.name,V.name,b.name].join(" / "),key:Dn({level:"floor",projectId:ke.id,buildingId:V.id,floorId:b.id})}}):v.projects.map(b=>({id:b.id,label:b.name,key:Dn({level:"project",projectId:b.id})}));if(B=G.length>0&&f!=="timeseries",ve(),!B)return;const Ie=await Promise.all(G.map(async b=>{try{const V=await t.getAnalysisReport(Xe,R,b.id);if(V.scopeId!==b.id||V.category!==Xe||V.range!==R)throw Error("返回的报表范围不符");const ke=V.kpis[0];return{...b,value:ke?[ke.label,ke.value,ke.unit].filter(Boolean).join(" "):"暂无指标"}}catch(V){return{...b,value:ca(V).status==="forbidden"?"无权查看报表":"报表读取失败"}}}));if(Pe!==re)return;me=Ie,B=!1,ve();return}B=!0,X="",ve();try{const A=await t.getAnalysisReport(Xe,R,Oe);if(Pe!==re)return;if(A?.scopeId!==Oe||A.category!==Xe||A.range!==R)throw new Error("报表范围、分类或期间与当前选择不一致，请重新加载。");he=A,_e={scopeId:Oe,scopeLabel:$e,category:Xe,range:R},B=!1,ve()}catch(A){if(Pe!==re)return;he=null,_e=null,B=!1,X=A instanceof Error?A.message:String(A),ve()}}function ve(){if(se&&ne.deferWhileComposing(ve))return;if(!v.projects.length){ja(e,"analysis",{scrollContext:[f,Dn(Y)],body:`
          <div class="pacom-workspace-tools">
            ${ne.render({placement:"content",tree:v,session:n,scope:Y,isOpen:se})}
          </div>

          <div class="pacom-content-page">
            <div class="pacom-card">
              <div class="pacom-empty-state">
                <strong>当前无可分析空间</strong>
                <span>您的账号暂未分配可查看的项目或楼层范围，请联系管理员授权。</span>
              </div>
            </div>
          </div>
      `});return}const Pe=f==="timeseries",Oe=f==="timeseries"?"energy":f,$e=ae(),Xe=!!(!B&&!X&&he&&_e&&_e.scopeId===Se&&_e.category===Oe&&_e.range===$e),R=Io.find(P=>P.id===Oe)??Io[0],A=Xe?he:null,G=Y.level==="floor"?Y.floorId:null,Ie=G?v.floors.find(P=>P.id===G):v.floors.find(P=>H.includes(P.id)&&!!P.plan?.imageUrl),b=A?A.zoneBreakdown.filter(P=>P.status==="warning"):[],V=ir[Oe],ke=A?Math.max(...A.zoneBreakdown.map(P=>P.value),1):1,O=We.filter(P=>Je.has(P.id)),ce=Pe?!q.length&&!c&&!B&&O.length>0:Xe;ja(e,"analysis",{scrollContext:[f,Dn(Y)],body:`
          <div class="pacom-workspace-tools">
            ${ne.render({placement:"content",tree:v,session:n,scope:Y,isOpen:se})}
            <div class="pacom-workspace-actions">
              <select class="pacom-select" name="analysisRange" data-range-select aria-label="选择时间范围" style="height:32px; width:108px;">
                <option value="today" ${p==="today"?"selected":""}>今日</option>
                <option value="7d" ${p==="7d"?"selected":""}>近 7 天</option>
                <option value="30d" ${p==="30d"?"selected":""}>近 30 天</option>
                ${c?"":`<option value="custom" ${p==="custom"?"selected":""}>自定义范围</option>`}
              </select>
              <button class="pacom-btn" data-export-csv="1" ${ce?"":"disabled"}>导出 CSV</button>
              ${!Pe&&Se?`<button class="pacom-btn ${ue?"pacom-btn--primary":""}" data-toggle-canvas="1">${ue?"关闭对照":"空间对照"}</button>`:""}
            </div>
          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="分析维度">
            ${Io.map(P=>`<button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${f===P.id}" data-cat="${P.id}">${P.label}</button>`).join("")}
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${f==="timeseries"}" data-cat="timeseries">多点时序</button>
          </nav>
          ${p==="custom"?`
              <div class="pacom-header-toolbar" style="justify-content:flex-end;">
                <div style="display:inline-flex; align-items:center; gap:8px; font-size:12px;">
                  <span class="pacom-row-sub">自定义统计区间（最长支持 371 天）：</span>
                  <input class="pacom-input" name="customStart" type="date" style="width:136px; height:28px;" value="${a(h)}" data-custom-start />
                  <span class="pacom-row-sub">至</span>
                  <input class="pacom-input" name="customEnd" type="date" style="width:136px; height:28px;" value="${a(g)}" data-custom-end />
                </div>
              </div>`:""}


        ${!Se&&!Pe?`<section class="pacom-settings-card pacom-project-directory" aria-label="${I?"分楼层分析":"分项目分析"}"><h3 class="pacom-section-title">${I?"授权楼层":"项目"} · ${R?.label??Oe}</h3>
                ${B?'<p role="status">正在读取各范围的报表…</p>':me.map(P=>`<button type="button" class="pacom-project-directory-row" data-global-space-pick="${a(P.key)}">
                <strong>${a(P.label)}</strong><span>${a(P.value)} ${De("chevron-right",16)}</span></button>`).join("")||"<p>暂无可分析的楼层</p>"}
              </section>`:Pe?c?`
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
                    <span style="font-weight:500;">设备 → 测点树</span>
                    <span class="pacom-row-sub">已选 ${O.length} 个测点</span>
                  </div>
                  <div style="display:flex; flex-direction:column; gap:4px;">
                    <span class="pacom-row-sub">常用收藏视图</span>
                    ${be.map(P=>`<button type="button" class="pacom-btn" style="height:28px; justify-content:flex-start; font-size:12px;" data-load-fav="${a(P.id)}">${De("star",14)}<span style="overflow:hidden;text-overflow:ellipsis;">${a(P.name)}</span></button>`).join("")}
                    <button type="button" class="pacom-btn pacom-btn--ghost" style="height:26px; font-size:12px;" data-save-fav="1">+ 保存当前为收藏</button>
                  </div>
                </div>
                <div class="pacom-list">
                  ${ee.map(P=>{const $=Ce.get(P.id)??[],M=J.has(P.id),Q=$.filter(N=>Je.has(N.id)).length;return`
                        <div style="display:flex; flex-direction:column; gap:2px;">
                          <button type="button" class="pacom-row" data-ts-expand="${a(P.id)}" style="cursor:pointer; justify-content:space-between;" title="${a(P.name)}">
                            <div style="display:flex; align-items:center; gap:6px; min-width:0; flex:1;">
                              <span style="display:inline-flex; transition:transform 140ms ease; transform:rotate(${M?"0deg":"-90deg"}); opacity:0.65;">${sr}</span>
                              <div style="min-width:0; flex:1; text-align:left;">
                                <div class="pacom-row-title" style="font-size:13px;">${a(P.name)}</div>
                                <div class="pacom-row-sub">${$.length} 个测点 ｜ ${P.connectivity==="online"?"在线":"离线"}</div>
                              </div>
                            </div>
                            ${Q>0?`<span class="pacom-badge pacom-badge--accent">${Q}</span>`:""}
                          </button>
                          ${M?`<div style="display:flex; flex-direction:column; gap:2px; padding-left:20px; padding-bottom:4px;">
                                  ${$.map(N=>{const at=Je.has(N.id),nt=Na[N.colorIdx%Na.length];return`
                                        <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding:5px 8px; border-radius:var(--pacom-control-radius); cursor:pointer; font-size:12px; background:${at?"var(--pacom-surface-recessed)":"transparent"};">
                                          <span style="display:inline-flex; align-items:center; gap:6px;">
                                            <input type="checkbox" name="tsPoint-${a(N.id)}" data-ts-point="${a(N.id)}" ${at?"checked":""} />
                                            <span style="width:7px; height:7px; border-radius:50%; background:${nt};"></span>
                                            <span style="color:var(--pacom-text-primary);">${a(N.label)}</span>
                                          </span>
                                          <span class="pacom-row-sub">${a(N.unit)}</span>
                                        </label>`}).join("")}
                                </div>`:""}
                        </div>`}).join("")}
                </div>
              </aside>
              <div class="pacom-subnav-main">
                ${Ge?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${a(Ge)}</span></div>`:""}
                <div class="pacom-section-head">
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    <h2 class="pacom-section-title">多测点实时遥测对比（Time Series）</h2>
                    <span class="pacom-row-sub" style="display:inline-flex; align-items:center; gap:6px;">${De("clock",12)} 排程(S) ｜ ${De("triangle-alert",12)} 告警(!) ｜ 虚线为断流/上周同期</span>
                  </div>
                  <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                    <label style="display:inline-flex; align-items:center; gap:6px; font-size:12px; color:var(--pacom-text-secondary); cursor:pointer;">
                      <span>对比上周同期</span>
                      <button type="button" class="pacom-switch" role="switch" aria-checked="${fe}" data-ts-compare="1" aria-label="叠加对比上周同期曲线">
                        <span class="pacom-switch-thumb"></span>
                      </button>
                    </label>
                    <select class="pacom-select" name="tsInterval" data-ts-interval aria-label="采样粒度" style="height:28px; font-size:12px;">
                      <option value="15m" ${K==="15m"?"selected":""}>15 分钟</option>
                      <option value="1h" ${K==="1h"?"selected":""}>1 小时</option>
                      <option value="1d" ${K==="1d"?"selected":""}>1 天</option>
                    </select>
                    <div class="pacom-tabs">
                      <button class="pacom-tab" aria-selected="${Z==="grouped"}" data-ts-mode="grouped">按单位分组</button>
                      <button class="pacom-tab" aria-selected="${Z==="shared"}" data-ts-mode="shared">单图叠合</button>
                    </div>
                    <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-ts-share="1">复制分享链接</button>
                  </div>
                </div>
                ${ur(O,Z,fe)}
              </div>
            </div>`:X?`
              <div class="pacom-content-page">
                <div class="pacom-alert-banner">分析报表加载失败：${a(X)}</div>
              </div>`:A?`
            <div class="pacom-content-page">
              <div class="pacom-kpi-strip" role="region" aria-label="核心统计指标">
                ${A.kpis.map(P=>{const $=rr(P.value,P.unit);return`
                      <div class="pacom-kpi-cell" title="${a($.title)}">
                        <span class="pacom-kpi-label">${a(P.label)}</span>
                        <div class="pacom-kpi-value">
                          <span>${a($.value)}</span>
                          ${$.unit?`<span class="pacom-kpi-unit">${a($.unit)}</span>`:""}
                        </div>
                        <span class="pacom-kpi-delta">${a(P.delta??"")}</span>
                      </div>`}).join("")}
              </div>

              <section class="pacom-section">
                <div class="pacom-section-head">
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    <h2 class="pacom-section-title">${a(R?.label??"趋势")}趋势（${a(A.unit)}）</h2>
                    ${c?"":'<span class="pacom-badge pacom-badge--online">数据完整度 99.4%</span>'}
                    <span class="pacom-row-sub">口径：${a(xe)} ｜ 更新于 ${a(A.updatedAt.slice(5,16).replace("T"," "))}</span>
                  </div>
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    ${c?"":`<label style="display:inline-flex; align-items:center; gap:6px; font-size:12px; color:var(--pacom-text-secondary); cursor:pointer;">
                      <span>叠加事件标记</span>
                      <button type="button" class="pacom-switch" role="switch" aria-checked="${F}" data-toggle-events="1" aria-label="叠加告警与指令事件标记">
                        <span class="pacom-switch-thumb"></span>
                      </button>
                    </label>`}
                    <div class="pacom-tabs">
                      <button class="pacom-tab" aria-selected="${de==="chart"}" data-chart-mode="chart">趋势图</button>
                      <button class="pacom-tab" aria-selected="${de==="table"}" data-chart-mode="table">明细原表</button>
                    </div>
                  </div>
                </div>

                <div class="pacom-card" style="gap:10px;">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap;">
                    <span class="pacom-row-sub">
                      ${b.length>0?`关注：${b.map(P=>a(P.zoneName)).join("、")} 指标偏高，建议前往场景优化启停时段。`:c?"":`${a(R?.desc??"空间运行洞察")} ｜ ${a(V.summary)}`}
                    </span>
                    <button class="pacom-btn pacom-btn--ghost" style="height:26px; padding:0 8px; font-size:12px;" data-go-strategy="1">去场景优化 →</button>
                  </div>
                  ${de==="chart"?A.series.length?cr(A,F&&!c):"<p>当前期间暂无趋势记录</p>":`
                      <div class="pacom-table-wrap">
                        <table class="pacom-table">
                          <thead>
                            <tr>
                              <th>统计时段</th>
                              <th>实测值（${a(A.unit)}）</th>
                              <th>基线参考</th>
                              <th>状态</th>
                            </tr>
                          </thead>
                          <tbody>
                            ${A.series.map(P=>{const $=typeof P.baseline=="number"&&P.value>P.baseline*1.08;return`
                                  <tr>
                                    <td><strong>${a(P.label)}</strong></td>
                                    <td>${P.value.toLocaleString("en-US")}</td>
                                    <td>${P.baseline!==void 0?P.baseline.toLocaleString("en-US"):"-"}</td>
                                    <td><span class="pacom-badge ${P.baseline===void 0?"pacom-badge--neutral":$?"pacom-badge--warning":"pacom-badge--online"}">${P.baseline===void 0?"无基线":$?"超基线":"正常"}</span></td>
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
                          ${A.zoneBreakdown.map(P=>{const $=Math.max(0,Math.round(P.value/ke*100));return`
                                <tr>
                                  <td style="font-weight:500;">${a(P.zoneName.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</td>
                                  <td style="width:140px;">
                                    <div style="height:6px; border-radius:999px; background:var(--pacom-surface-recessed); overflow:hidden;">
                                      <div style="width:${$}%; height:100%; border-radius:999px; background:${P.status==="warning"?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"};"></div>
                                    </div>
                                  </td>
                                  <td><strong>${P.value.toLocaleString("en-US")}</strong> <span class="pacom-row-sub">${a(P.unit)}</span></td>
                                  <td>
                                    <span class="pacom-badge ${P.status==="warning"?"pacom-badge--warning":"pacom-badge--online"}">
                                      ${P.status==="warning"?"偏高关注":"正常"}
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
                    <h2 class="pacom-section-title">${ue?`${a(Ie?.name??"当前范围")} 空间对照预览`:c?"报表范围":Oe==="energy"&&te==="load"?"峰谷负荷分布（Load Profile）":V.title}</h2>
                    ${!c&&!ue&&Oe==="energy"?`
                        <div class="pacom-tabs">
                          <button class="pacom-tab" aria-selected="${te==="breakdown"}" data-energy-right="breakdown">分项构成</button>
                          <button class="pacom-tab" aria-selected="${te==="load"}" data-energy-right="load">峰谷负荷</button>
                        </div>`:`<span class="pacom-row-sub">${ue?"与首页状态独立":c?"":"当前周期结构占比"}</span>`}
                  </div>
                  <div class="pacom-card" style="flex:1; justify-content:center; gap:14px;">
                    ${ue?Ie?.plan?.imageUrl?`<img class="pacom-plan-img" src="${a(Ie.plan.imageUrl)}" alt="${a(Ie.name)} 平面图预览" style="max-height:240px; margin:0 auto;" />`:'<div class="pacom-empty-state"><strong>当前范围暂无平面图</strong><span>该楼层尚未上传平面图或当前选择为汇总范围。</span></div>':c?`<strong>${a(xe)}</strong><span class="pacom-row-sub">已返回 ${A.series.length} 个统计时段、${A.zoneBreakdown.length} 个功能区。分项节能与舒适带数据尚未接入。</span>`:`
                        ${Oe==="environment"?`
                            <div style="display:flex; flex-direction:column; gap:6px; padding-bottom:8px; border-bottom:var(--hw) solid var(--pacom-border-subtle);">
                              <div style="display:flex; justify-content:space-between; font-size:12px;">
                                <span style="font-weight:500;">ASHRAE 舒适带时长分布</span>
                                <span class="pacom-row-sub">过冷 1.6% ｜ 舒适 96.2% ｜ 过热 2.2%</span>
                              </div>
                              <div style="display:flex; height:10px; border-radius:999px; overflow:hidden; gap:2px;">
                                <div style="width:4%; background:var(--pacom-accent-solid);" title="过冷 1.6%"></div>
                                <div style="width:91%; background:var(--pacom-status-online);" title="舒适达标 96.2%"></div>
                                <div style="width:5%; background:var(--pacom-status-warning);" title="过热 2.2%"></div>
                              </div>
                            </div>`:""}
                        ${(Oe==="energy"&&te==="load"?lr:V.items).map(P=>`
                            <div style="display:flex; flex-direction:column; gap:6px;">
                              <div style="display:flex; justify-content:space-between; align-items:center; font-size:13px;">
                                <span style="font-weight:500; color:var(--pacom-text-primary);">${P.name}</span>
                                <span class="pacom-row-sub">${P.detail} ｜ <strong style="color:var(--pacom-text-primary);">${P.pct}%</strong></span>
                              </div>
                              <div style="height:7px; border-radius:999px; background:var(--pacom-surface-recessed); overflow:hidden;">
                                <div style="width:${Math.min(100,P.pct)}%; height:100%; border-radius:999px; background:${P.color};"></div>
                              </div>
                            </div>`).join("")}`}
                  </div>
                </section>
              </div>
            </div>`:`
                <div class="pacom-content-page">
                  <div class="pacom-card">
                    <div class="pacom-empty-state">
                      <strong>正在加载 ${a(xe)} 的分析报表…</strong>
                      <span>数据加载完成前已暂停图表与导出操作，避免跨范围错配。</span>
                    </div>
                  </div>
                </div>`}
    `}),ne.bind(e,{onToggle:()=>{se=!se,ve(),se&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{se=!1},onPick:P=>{const $=E(P);Y=$.scope,Se=$.scopeId,xe=$.scopeLabel,H=$.floorIds,se=!1,_e=null,le(!1),Te()}}),e.querySelector("[data-retry-points]")?.addEventListener("click",()=>{le(!1)}),e.querySelectorAll("[data-cat]").forEach(P=>{P.addEventListener("click",()=>{f=P.dataset.cat??"energy",Ge="",f==="timeseries"?ve():Te()})}),e.querySelector("[data-range-select]")?.addEventListener("change",P=>{p=P.currentTarget.value??"7d",Te()}),e.querySelector("[data-custom-start]")?.addEventListener("change",P=>{h=P.currentTarget.value}),e.querySelector("[data-custom-end]")?.addEventListener("change",P=>{g=P.currentTarget.value}),e.querySelectorAll("[data-chart-mode]").forEach(P=>{P.addEventListener("click",()=>{de=P.dataset.chartMode??"chart",ve()})}),e.querySelector("[data-toggle-events]")?.addEventListener("click",()=>{F=!F,ve()}),e.querySelectorAll("[data-energy-right]").forEach(P=>{P.addEventListener("click",()=>{te=P.dataset.energyRight??"breakdown",ve()})}),e.querySelector("[data-export-csv]")?.addEventListener("click",()=>{Pe?ce&&fr(O):Xe&&A&&mr(A)}),e.querySelector("[data-toggle-canvas]")?.addEventListener("click",()=>{ue=!ue,ve()}),e.querySelector("[data-go-strategy]")?.addEventListener("click",()=>{window.location.hash="#scenes"}),e.querySelectorAll("[data-ts-expand]").forEach(P=>{P.addEventListener("click",()=>{const $=P.dataset.tsExpand;$&&(J.has($)?J.delete($):J.add($),ve())})}),e.querySelectorAll("[data-ts-point]").forEach(P=>{P.addEventListener("change",()=>{const $=P.dataset.tsPoint;$&&(P.checked?Je.add($):Je.delete($),Ge="",ve())})}),e.querySelectorAll("[data-ts-mode]").forEach(P=>{P.addEventListener("click",()=>{Z=P.dataset.tsMode??"grouped",ve()})}),e.querySelector("[data-ts-interval]")?.addEventListener("change",P=>{K=P.currentTarget.value??"1h",ve()}),e.querySelector("[data-ts-compare]")?.addEventListener("click",()=>{fe=!fe,ve()}),e.querySelector("[data-ts-share]")?.addEventListener("click",()=>{const $=`#analysis?tab=timeseries&points=${encodeURIComponent(Array.from(Je).join(","))}&mode=${Z}&interval=${K}`,M=`${window.location.origin}${window.location.pathname}${$}`;navigator.clipboard?.writeText&&navigator.clipboard.writeText(M).catch(()=>{}),window.history.replaceState(null,"",$),Ge=`已复制分享链接（含 ${Je.size} 个测点、${Z==="grouped"?"按单位分组":"单图叠合"}、${K} 粒度）。`,ve()}),e.querySelectorAll("[data-load-fav]").forEach(P=>{P.addEventListener("click",()=>{const $=be.find(M=>M.id===P.dataset.loadFav);$&&(Je.clear(),$.pointIds.forEach(M=>{Je.add(M);const Q=M.split(":")[0];Q&&J.add(Q)}),Z=$.mode,K=$.interval,Ge=`已加载收藏视图「${$.name}」。`,ve())})}),e.querySelector("[data-save-fav]")?.addEventListener("click",()=>{if(Je.size===0)return;const P=`自定义对比 #${be.length+1}（${Je.size} 测点）`;be.push({id:`fav-${Date.now()}`,name:P,pointIds:Array.from(Je),mode:Z,interval:K}),Ge=`已保存当前时序配置为「${P}」。`,ve()})}await Te()}const yn={北京市:["北京市"],天津市:["天津市"],河北省:["石家庄市","唐山市","秦皇岛市","邯郸市","邢台市","保定市","张家口市","承德市","沧州市","廊坊市","衡水市"],山西省:["太原市","大同市","阳泉市","长治市","晋城市","朔州市","晋中市","运城市","忻州市","临汾市","吕梁市"],内蒙古自治区:["呼和浩特市","包头市","乌海市","赤峰市","通辽市","鄂尔多斯市","呼伦贝尔市","巴彦淖尔市","乌兰察布市","兴安盟","锡林郭勒盟","阿拉善盟"],辽宁省:["沈阳市","大连市","鞍山市","抚顺市","本溪市","丹东市","锦州市","营口市","阜新市","辽阳市","盘锦市","铁岭市","朝阳市","葫芦岛市"],吉林省:["长春市","吉林市","四平市","辽源市","通化市","白山市","松原市","白城市","延边朝鲜族自治州"],黑龙江省:["哈尔滨市","齐齐哈尔市","鸡西市","鹤岗市","双鸭山市","大庆市","伊春市","佳木斯市","七台河市","牡丹江市","黑河市","绥化市","大兴安岭地区"],上海市:["上海市"],江苏省:["南京市","无锡市","徐州市","常州市","苏州市","南通市","连云港市","淮安市","盐城市","扬州市","镇江市","泰州市","宿迁市"],浙江省:["杭州市","宁波市","温州市","嘉兴市","湖州市","绍兴市","金华市","衢州市","舟山市","台州市","丽水市"],安徽省:["合肥市","芜湖市","蚌埠市","淮南市","马鞍山市","淮北市","铜陵市","安庆市","黄山市","滁州市","阜阳市","宿州市","六安市","亳州市","池州市","宣城市"],福建省:["福州市","厦门市","莆田市","三明市","泉州市","漳州市","南平市","龙岩市","宁德市"],江西省:["南昌市","景德镇市","萍乡市","九江市","新余市","鹰潭市","赣州市","吉安市","宜春市","抚州市","上饶市"],山东省:["济南市","青岛市","淄博市","枣庄市","东营市","烟台市","潍坊市","济宁市","泰安市","威海市","日照市","临沂市","德州市","聊城市","滨州市","菏泽市"],河南省:["郑州市","开封市","洛阳市","平顶山市","安阳市","鹤壁市","新乡市","焦作市","濮阳市","许昌市","漯河市","三门峡市","南阳市","商丘市","信阳市","周口市","驻马店市","济源市"],湖北省:["武汉市","黄石市","十堰市","宜昌市","襄阳市","鄂州市","荆门市","孝感市","荆州市","黄冈市","咸宁市","随州市","恩施土家族苗族自治州","仙桃市","潜江市","天门市","神农架林区"],湖南省:["长沙市","株洲市","湘潭市","衡阳市","邵阳市","岳阳市","常德市","张家界市","益阳市","郴州市","永州市","怀化市","娄底市","湘西土家族苗族自治州"],广东省:["广州市","韶关市","深圳市","珠海市","汕头市","佛山市","江门市","湛江市","茂名市","肇庆市","惠州市","梅州市","汕尾市","河源市","阳江市","清远市","东莞市","中山市","潮州市","揭阳市","云浮市"],广西壮族自治区:["南宁市","柳州市","桂林市","梧州市","北海市","防城港市","钦州市","贵港市","玉林市","百色市","贺州市","河池市","来宾市","崇左市"],海南省:["海口市","三亚市","三沙市","儋州市","五指山市","琼海市","文昌市","万宁市","东方市","定安县","屯昌县","澄迈县","临高县","白沙黎族自治县","昌江黎族自治县","乐东黎族自治县","陵水黎族自治县","保亭黎族苗族自治县","琼中黎族苗族自治县"],重庆市:["重庆市"],四川省:["成都市","自贡市","攀枝花市","泸州市","德阳市","绵阳市","广元市","遂宁市","内江市","乐山市","南充市","眉山市","宜宾市","广安市","达州市","雅安市","巴中市","资阳市","阿坝藏族羌族自治州","甘孜藏族自治州","凉山彝族自治州"],贵州省:["贵阳市","六盘水市","遵义市","安顺市","毕节市","铜仁市","黔西南布依族苗族自治州","黔东南苗族侗族自治州","黔南布依族苗族自治州"],云南省:["昆明市","曲靖市","玉溪市","保山市","昭通市","丽江市","普洱市","临沧市","楚雄彝族自治州","红河哈尼族彝族自治州","文山壮族苗族自治州","西双版纳傣族自治州","大理白族自治州","德宏傣族景颇族自治州","怒江傈僳族自治州","迪庆藏族自治州"],西藏自治区:["拉萨市","日喀则市","昌都市","林芝市","山南市","那曲市","阿里地区"],陕西省:["西安市","铜川市","宝鸡市","咸阳市","渭南市","延安市","汉中市","榆林市","安康市","商洛市"],甘肃省:["兰州市","嘉峪关市","金昌市","白银市","天水市","武威市","张掖市","平凉市","酒泉市","庆阳市","定西市","陇南市","临夏回族自治州","甘南藏族自治州"],青海省:["西宁市","海东市","海北藏族自治州","黄南藏族自治州","海南藏族自治州","果洛藏族自治州","玉树藏族自治州","海西蒙古族自治州"],宁夏回族自治区:["银川市","石嘴山市","吴忠市","固原市","中卫市"],新疆维吾尔自治区:["乌鲁木齐市","克拉玛依市","吐鲁番市","哈密市","昌吉回族自治州","博尔塔拉蒙古自治州","巴音郭楞蒙古自治州","阿克苏地区","克孜勒苏柯尔克孜自治州","喀什地区","和田地区","伊犁哈萨克自治州","塔城地区","阿勒泰地区","石河子市","阿拉尔市","图木舒克市","五家渠市","北屯市","铁门关市","双河市","可克达拉市","昆玉市","胡杨河市","新星市","白杨市"],台湾省:["台北市","新北市","桃园市","台中市","台南市","高雄市","基隆市","新竹市","嘉义市","新竹县","苗栗县","彰化县","南投县","云林县","嘉义县","屏东县","宜兰县","花莲县","台东县","澎湖县"],香港特别行政区:["香港特别行政区"],澳门特别行政区:["澳门特别行政区"]},Ni=["办公","商业","酒店","医疗","教育","科研","文化体育","住宅","工业","数据中心","混合用途","其他"],Ui={"Asia/Shanghai":"北京时间（UTC+08:00）","Asia/Hong_Kong":"香港时间（UTC+08:00）","Asia/Macau":"澳门时间（UTC+08:00）","Asia/Taipei":"台北时间（UTC+08:00）",UTC:"协调世界时（UTC）"},Vi=[...new Set([...Object.keys(Ui),...Intl.supportedValuesOf?.("timeZone")??[]])],Cs=e=>Ui[e]??e;function gr(e){return{香港特别行政区:"Asia/Hong_Kong",澳门特别行政区:"Asia/Macau",台湾省:"Asia/Taipei"}[e]??"Asia/Shanghai"}const Hi=`<svg class="logo" role="img" aria-label="PACOM" xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 220 50">
  <defs><style>.st0{fill:#202a44;}</style></defs>
  <path class="st0" d="M45,17C45,7.61,37.39,0,28,0H0l5,10h23c3.87,0,7,3.13,7,7s-3.13,7-7,7H0v26h10v-16h18c9.39,0,17-7.61,17-17Z"/>
  <polygon class="st0" points="32.25 50 43.66 50 59.75 20.75 75.84 50 87.25 50 59.75 0 32.25 50"/>
  <polygon class="st0" points="208.59 0 192.5 29.25 176.41 0 165 0 192.5 50 210 18.18 210 50 220 50 220 0 208.59 0"/>
  <path class="st0" d="M146.75,0c-13.81,0-25,11.19-25,25s11.19,25,25,25,25-11.19,25-25S160.56,0,146.75,0ZM146.75,40c-8.28,0-15-6.72-15-15s6.72-15,15-15,15,6.72,15,15-6.72,15-15,15Z"/>
  <path class="st0" d="M105.25,40c-8.28,0-15-6.72-15-15s6.72-15,15-15c6.06,0,11.44,2.36,14.81,6.01,1.16-3.28,2.94-6.26,5.19-8.82-5.15-4.45-12.21-7.19-20-7.19-13.81,0-25,11.19-25,25s11.19,25,25,25c7.79,0,14.85-2.74,20-7.19-2.25-2.56-4.03-5.54-5.19-8.82-3.37,3.65-8.75,6.01-14.81,6.01Z"/>
</svg>`,Za='<svg viewBox="0 0 24 24" aria-hidden="true"><g transform="translate(0 -1.5)"><path d="M2 8a10.6 10.6 0 0 0 20 0"/><path d="m4 15 1.7-2"/><path d="m20 15-1.7-2"/><path d="m9 18 .7-3.2"/><path d="m15 18-.7-3.2"/></g></svg>',Ga='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',br='<svg class="ic ws-info-icon" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true"><path d="M13 7.5a1 1 0 1 0-2 0 1 1 0 0 0 2 0Z"/><path fill-rule="evenodd" d="M21.75 12a9.75 9.75 0 1 1-19.5 0 9.75 9.75 0 0 1 19.5 0Zm-1.5 0a8.25 8.25 0 1 0-16.5 0 8.25 8.25 0 0 0 16.5 0Zm-9 4.5V11a.75.75 0 0 1 1.5 0v5.5a.75.75 0 0 1-1.5 0Z"/></svg>',Ha='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',Fo='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',oo='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',hr='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',yr='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',Ys='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/></svg>',Xs='<svg class="au-sel-caret" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',Js='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',ro=De("x",16),Wi=De("check",14),Ua="".trim(),$r="北京市:北京市;天津市:天津市;河北省:石家庄市,唐山市,秦皇岛市,邯郸市,邢台市,保定市,张家口市,承德市,沧州市,廊坊市,衡水市;山西省:太原市,大同市,阳泉市,长治市,晋城市,朔州市,晋中市,运城市,忻州市,临汾市,吕梁市;内蒙古自治区:呼和浩特市,包头市,乌海市,赤峰市,通辽市,鄂尔多斯市,呼伦贝尔市,巴彦淖尔市,乌兰察布市,兴安盟,锡林郭勒盟,阿拉善盟;辽宁省:沈阳市,大连市,鞍山市,抚顺市,本溪市,丹东市,锦州市,营口市,阜新市,辽阳市,盘锦市,铁岭市,朝阳市,葫芦岛市;吉林省:长春市,吉林市,四平市,辽源市,通化市,白山市,松原市,白城市,延边朝鲜族自治州;黑龙江省:哈尔滨市,齐齐哈尔市,鸡西市,鹤岗市,双鸭山市,大庆市,伊春市,佳木斯市,七台河市,牡丹江市,黑河市,绥化市,大兴安岭地区;上海市:上海市;江苏省:南京市,无锡市,徐州市,常州市,苏州市,南通市,连云港市,淮安市,盐城市,扬州市,镇江市,泰州市,宿迁市;浙江省:杭州市,宁波市,温州市,嘉兴市,湖州市,绍兴市,金华市,衢州市,舟山市,台州市,丽水市;安徽省:合肥市,芜湖市,蚌埠市,淮南市,马鞍山市,淮北市,铜陵市,安庆市,黄山市,滁州市,阜阳市,宿州市,六安市,亳州市,池州市,宣城市;福建省:福州市,厦门市,莆田市,三明市,泉州市,漳州市,南平市,龙岩市,宁德市;江西省:南昌市,景德镇市,萍乡市,九江市,新余市,鹰潭市,赣州市,吉安市,宜春市,抚州市,上饶市;山东省:济南市,青岛市,淄博市,枣庄市,东营市,烟台市,潍坊市,济宁市,泰安市,威海市,日照市,临沂市,德州市,聊城市,滨州市,菏泽市;河南省:郑州市,开封市,洛阳市,平顶山市,安阳市,鹤壁市,新乡市,焦作市,濮阳市,许昌市,漯河市,三门峡市,南阳市,商丘市,信阳市,周口市,驻马店市,济源市;湖北省:武汉市,黄石市,十堰市,宜昌市,襄阳市,鄂州市,荆门市,孝感市,荆州市,黄冈市,咸宁市,随州市,恩施土家族苗族自治州,仙桃市,潜江市,天门市,神农架林区;湖南省:长沙市,株洲市,湘潭市,衡阳市,邵阳市,岳阳市,常德市,张家界市,益阳市,郴州市,永州市,怀化市,娄底市,湘西土家族苗族自治州;广东省:广州市,韶关市,深圳市,珠海市,汕头市,佛山市,江门市,湛江市,茂名市,肇庆市,惠州市,梅州市,汕尾市,河源市,阳江市,清远市,东莞市,中山市,潮州市,揭阳市,云浮市;广西壮族自治区:南宁市,柳州市,桂林市,梧州市,北海市,防城港市,钦州市,贵港市,玉林市,百色市,贺州市,河池市,来宾市,崇左市;海南省:海口市,三亚市,三沙市,儋州市,五指山市,琼海市,文昌市,万宁市,东方市,定安县,屯昌县,澄迈县,临高县,白沙黎族自治县,昌江黎族自治县,乐东黎族自治县,陵水黎族自治县,保亭黎族苗族自治县,琼中黎族苗族自治县;重庆市:重庆市;四川省:成都市,自贡市,攀枝花市,泸州市,德阳市,绵阳市,广元市,遂宁市,内江市,乐山市,南充市,眉山市,宜宾市,广安市,达州市,雅安市,巴中市,资阳市,阿坝藏族羌族自治州,甘孜藏族自治州,凉山彝族自治州;贵州省:贵阳市,六盘水市,遵义市,安顺市,毕节市,铜仁市,黔西南布依族苗族自治州,黔东南苗族侗族自治州,黔南布依族苗族自治州;云南省:昆明市,曲靖市,玉溪市,保山市,昭通市,丽江市,普洱市,临沧市,楚雄彝族自治州,红河哈尼族彝族自治州,文山壮族苗族自治州,西双版纳傣族自治州,大理白族自治州,德宏傣族景颇族自治州,怒江傈僳族自治州,迪庆藏族自治州;西藏自治区:拉萨市,日喀则市,昌都市,林芝市,山南市,那曲市,阿里地区;陕西省:西安市,铜川市,宝鸡市,咸阳市,渭南市,延安市,汉中市,榆林市,安康市,商洛市;甘肃省:兰州市,嘉峪关市,金昌市,白银市,天水市,武威市,张掖市,平凉市,酒泉市,庆阳市,定西市,陇南市,临夏回族自治州,甘南藏族自治州;青海省:西宁市,海东市,海北藏族自治州,黄南藏族自治州,海南藏族自治州,果洛藏族自治州,玉树藏族自治州,海西蒙古族自治州;宁夏回族自治区:银川市,石嘴山市,吴忠市,固原市,中卫市;新疆维吾尔自治区:乌鲁木齐市,克拉玛依市,吐鲁番市,哈密市,昌吉回族自治州,博尔塔拉蒙古自治州,巴音郭楞蒙古自治州,阿克苏地区,克孜勒苏柯尔克孜自治州,喀什地区,和田地区,伊犁哈萨克自治州,塔城地区,阿勒泰地区,石河子市,阿拉尔市,图木舒克市,五家渠市,北屯市,铁门关市,双河市,可克达拉市,昆玉市,胡杨河市,新星市,白杨市;台湾省:台北市,新北市,桃园市,台中市,台南市,高雄市,基隆市,新竹市,嘉义市,新竹县,苗栗县,彰化县,南投县,云林县,嘉义县,屏东县,宜兰县,花莲县,台东县,澎湖县;香港特别行政区:香港特别行政区;澳门特别行政区:澳门特别行政区",Zi=$r.split(";").map(e=>{const[t="",n=""]=e.split(":");return[t,n.split(",")]});function Qs(e){return Zi.find(([t])=>t===e)?.[1]??[]}const wr=[["+852",8],["+853",8],["+65",8],["+886",9],["+44",10]];function Ia(e){return Array.from(String(e??"")).length}function _t(e){return String(e||"").replace(/[\uFF01-\uFF5E]/g,t=>String.fromCharCode(t.charCodeAt(0)-65248)).replace(/\u3000/g," ").trim()}function zn(e){const t=_t(e);if(t.length>254||/\s/.test(t))return!1;const n=t.split("@");if(n.length!==2)return!1;const[o,s]=n;if(!o||!s||o.length>64||!s.includes("."))return!1;const r=/^[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+(?:\.[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+)*$/u.test(o),i=s.split(".").every(u=>/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(u));return r&&i}function Go(e){const t=_t(e);if(!t)return"";if(t.includes("@"))return zn(t)?"email":"bad";const n=t.replace(/[\s\-()]/g,"");if(/^1[3-9]\d{9}$/.test(n))return"cn";if(!/^\+[1-9]\d{7,14}$/.test(n)||n.startsWith("+1")&&!/^\+1\d{10}$/.test(n)||n.startsWith("+86")&&!/^\+861[3-9]\d{9}$/.test(n))return"bad";const o=wr.find(([s])=>n.startsWith(s));return o&&n.length-o[0].length!==o[1]?"bad":"phone"}function Va(e){const t=_t(e);if(!t)return"请输入有效的手机号码";const n=Go(t);if(n==="cn"||n==="phone")return"";const o=t.replace(/[\s\-()]/g,"");return/^\d{8,10}$/.test(o)?"非中国大陆号码请包含国家或地区区号，如 +852 9123 4567。":"请输入有效的手机号码"}function Do(e){const t=_t(e);if(!t)return"请输入电子邮箱或手机号码";const n=Go(t);if(n==="email"||n==="cn"||n==="phone")return"";if(t.includes("@"))return"请输入有效的电子邮箱";const o=t.replace(/[\s\-()]/g,"");return/^\d{8,10}$/.test(o)?"非中国大陆号码请包含国家或地区区号，如 +852 9123 4567。":"请输入有效的电子邮箱或手机号码"}function Wa(e){const t=_t(e);if(!t)return"";if(t.includes("@"))return zn(t)?t.replace(/^([^@])[^@]*(@.+)$/,"$1•••$2"):"••••";const n=t.replace(/[\s\-()]/g,""),o=/^(?:(\+86|0086))?(1\d{10})$/.exec(n);return o?`${o[1]?"+86 ":""}${o[2].slice(0,3)} •••• ${o[2].slice(-4)}`:Go(t)==="phone"?`${n.slice(0,4)} •••• ${n.slice(-4)}`:"••••"}function ei(e){return e.replace(/\D/g,"").slice(0,9).replace(/(\d{3})(?=\d)/g,"$1 ")}function ti(e){const t=_t(e),n=t.replace(/[\s-]/g,"");return/^1[3-9]\d{9}$/.test(n)?`${n.slice(0,3)} ${n.slice(3,7)} ${n.slice(7)}`:t}const ws=["至少 8 个字符","至少一个字母（a-z 或 A-Z）","至少一个数字（0-9）","至少一个符号，如 ! @ # $ %"],Sr="!@#$%^&*()_-+={}[]|\\:;\"'<>,.?/~`";function Ss(e){if(!e)return"请设置密码";const t=Ia(e);if(t<8)return"密码至少需要 8 个字符";if(t>64)return"密码不能超过 64 个字符";const n=e.normalize("NFKC"),o=/[A-Za-z]/.test(n),s=/[0-9]/.test(n),r=Array.from(e).some(i=>Sr.includes(i));return!o||!s||!r?"密码需要包含字母、数字和英文符号":""}function Gi(){return`
    <footer class="au-foot" aria-label="版权、法律与联系信息">
      <span class="au-copyright">© 2026 广州天环智能技术有限公司</span>
      <div class="au-foot-links">
        ${Ua?`<a href="${a(Ua)}" target="_blank" rel="noopener noreferrer">隐私和法律</a>`:""}
        <button type="button" data-act="open-contact">联系我们</button>
      </div>
    </footer>
  `}function Ki(e){return`
    <div class="au-account-scrim" data-role="modal-scrim">
      <section class="au-account-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
        <div class="dh">
          <h2 id="au-dlg-title">联系我们</h2>
          <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${ro}</button>
        </div>
        <div class="db">
          <p class="au-dlead">如需账户协助、机构开通或现场部署技术支持，请通过官方支持邮箱联系 PACOM 团队。</p>
          <div class="au-contact-card">
            <div class="au-contact-main">
              <span class="au-contact-icon" aria-hidden="true">${hr}</span>
              <div class="au-contact-meta">
                <span class="au-contact-label">支持邮箱</span>
                <span class="au-contact-value">support@pacom.cn</span>
              </div>
            </div>
            <button type="button" class="au-copy-btn " data-act="copy-support" aria-label="复制支持邮箱">
              ${`${oo}<span>复制</span>`}
            </button>
          </div>
          <p class="au-contact-note">工作日 09:00–18:00 响应</p>
        </div>
        <div class="df">
          <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">关闭</button>
          <a class="au-dlg-btn au-dlg-btn--primary" href="mailto:support@pacom.cn">${yr}<span>发送邮件</span></a>
        </div>
      </section>
    </div>
  `}function _n(e,t,n){const o=n.length>1?n.map(s=>`<span class="au-info-l au-info-li">${a(s)}</span>`).join(""):a(n[0]??"");return`
    <span class="au-field-info-wrap">
      <button type="button" class="au-field-info-trigger" data-info-trigger="${a(e)}" aria-label="${a(t)}" aria-expanded="false" aria-haspopup="dialog" aria-controls="${a(e)}">
        ${br}
      </button>
      <span id="${a(e)}" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="${a(t)}" hidden>
        <span class="ws-info-text">${o}</span>
      </span>
    </span>
  `}function Yi(){let e=null,t=null,n=null,o=null;function s(){if(!e||!t||t.hidden)return;if(!document.contains(e)){i(!1);return}const p=e.getBoundingClientRect(),h=t.getBoundingClientRect(),g=12,C=4;let v="top",I=p.top-h.height-C;I<g&&(v="bottom",I=p.bottom+C);let c=p.left+p.width/2-h.width/2;c=Math.max(g,Math.min(c,window.innerWidth-h.width-g)),t.dataset.side=v,t.style.top=`${Math.round(I)}px`,t.style.left=`${Math.round(c)}px`}function r(){t&&(n&&document.contains(n)?o&&o.parentNode===n?n.insertBefore(t,o):n.appendChild(t):t.parentNode===document.body&&t.remove(),n=null,o=null)}function i(p=!1){const h=e;e&&e.setAttribute("aria-expanded","false"),t&&(t.hidden=!0,r()),e=null,t=null,p&&h&&document.contains(h)&&h.focus({preventScroll:!0})}function u(p){const h=p.dataset.infoTrigger;if(!h)return;const g=document.getElementById(h);if(g){if(e===p&&!g.hidden){i(!1);return}i(!1),e=p,t=g,n=g.parentNode,o=g.nextSibling,g.parentNode!==document.body&&document.body.appendChild(g),p.setAttribute("aria-expanded","true"),g.hidden=!1,s()}}function y(p){if(!t||t.hidden)return;const h=p.target;h&&(t.contains(h)||e?.contains(h))||i(!1)}function m(p){p.key==="Escape"&&t&&!t.hidden&&(p.preventDefault(),p.stopPropagation(),i(!0))}function f(){s()}return document.addEventListener("pointerdown",y,!0),document.addEventListener("keydown",m,!0),window.addEventListener("resize",f),window.addEventListener("scroll",f,!0),{bind(p){p.querySelectorAll("[data-info-trigger]").forEach(h=>{h.dataset.infoBound!=="1"&&(h.dataset.infoBound="1",h.addEventListener("click",g=>{g.preventDefault(),u(h)}))})},close:i,isOpen:()=>!!(t&&!t.hidden),destroy(){i(!1),document.removeEventListener("pointerdown",y,!0),document.removeEventListener("keydown",m,!0),window.removeEventListener("resize",f),window.removeEventListener("scroll",f,!0)}}}function Xi(e){e.querySelectorAll("[data-space-resize]").forEach(t=>{t.dataset.resizeBound!=="1"&&(t.dataset.resizeBound="1",t.addEventListener("pointerdown",n=>{if(t.disabled)return;const o=t.dataset.spaceResize,s=o?document.getElementById(o):null;if(!(s instanceof HTMLTextAreaElement)||s.disabled)return;n.preventDefault();const r=n.clientY,i=s.getBoundingClientRect().height,u=parseFloat(getComputedStyle(s).minHeight)||72;try{t.setPointerCapture(n.pointerId)}catch{}const y=f=>{s.style.height=`${Math.max(u,Math.round(i+f.clientY-r))}px`},m=()=>{t.removeEventListener("pointermove",y),t.removeEventListener("pointerup",m),t.removeEventListener("pointercancel",m)};t.addEventListener("pointermove",y),t.addEventListener("pointerup",m),t.addEventListener("pointercancel",m)}),t.addEventListener("keydown",n=>{if(t.disabled||n.key!=="ArrowUp"&&n.key!=="ArrowDown")return;const o=t.dataset.spaceResize,s=o?document.getElementById(o):null;if(!(s instanceof HTMLTextAreaElement)||s.disabled)return;n.preventDefault();const r=parseFloat(getComputedStyle(s).minHeight)||72,i=Math.max(r,Math.round(s.getBoundingClientRect().height+(n.key==="ArrowDown"?16:-16)));s.style.height=`${i}px`}))})}function Ji(e){const t=e.querySelector(".au-split"),n=e.querySelector(".au-left");if(!t||!n)return()=>{};const o=()=>{const i=n.scrollHeight-n.clientHeight-n.scrollTop;t.classList.toggle("has-scroll-more",i>6)};n.addEventListener("scroll",o,{passive:!0}),window.addEventListener("resize",o);const s=typeof ResizeObserver<"u"?new ResizeObserver(o):null;if(s){s.observe(n);const i=n.querySelector(".au-center");i&&s.observe(i)}o();const r=window.requestAnimationFrame(o);return()=>{window.cancelAnimationFrame(r),n.removeEventListener("scroll",o),window.removeEventListener("resize",o),s?.disconnect()}}function Qi(e,t="support@pacom.cn"){const n=e.querySelector('[data-act="copy-support"]');if(!n)return()=>{};let o=null;const s=()=>{navigator.clipboard?.writeText&&navigator.clipboard.writeText(t).catch(()=>{}),n.classList.add("is-copied"),n.innerHTML=`${Wi}<span>已复制</span>`,o!==null&&window.clearTimeout(o),o=window.setTimeout(()=>{o=null,document.contains(n)&&(n.classList.remove("is-copied"),n.innerHTML=`${oo}<span>复制</span>`)},1800)};return n.addEventListener("click",s),()=>{n.removeEventListener("click",s),o!==null&&(window.clearTimeout(o),o=null)}}function el(e){if(!e)return()=>{};const t='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',n=o=>{if(o.key!=="Tab")return;const s=Array.from(e.querySelectorAll(t)).filter(y=>!y.closest("[hidden]")&&y.offsetParent!==null);if(s.length===0){o.preventDefault(),e.focus();return}const r=s[0],i=s[s.length-1],u=document.activeElement;o.shiftKey?(!u||u===r||!e.contains(u))&&(o.preventDefault(),i.focus()):(!u||u===i||!e.contains(u))&&(o.preventDefault(),r.focus())};return e.addEventListener("keydown",n),()=>{e.removeEventListener("keydown",n)}}function xr(){return`<div class="reg-address-control"><input id="reg-address" class="pacom-input" name="pAddr" type="text" role="combobox" aria-autocomplete="list"
    aria-controls="reg-places" aria-expanded="false" autocomplete="off" placeholder="区县、街道门牌或地点名称">
    <button type="button" class="reg-map-toggle" data-map-toggle aria-label="地图选点" title="地图选点" aria-expanded="false" aria-controls="reg-map">${De("map-pin",16)}</button>
    <div id="reg-places" class="reg-places" role="listbox" aria-label="地点候选" hidden></div></div>
    <p class="reg-hint" data-search-status role="status" hidden></p>
    <section id="reg-map" class="reg-map" aria-label="核对项目位置" hidden>
      <div class="reg-map-view" tabindex="0" role="group" aria-label="地图选点，方向键移动，回车选择中心位置" data-map-canvas>
        <img data-map-image alt="" draggable="false" hidden><span class="reg-map-pin" hidden>${De("map-pin",20)}</span>
        <div class="reg-map-zoom"><button type="button" aria-label="放大地图" data-map-zoom="1">${De("plus",14)}</button><button type="button" aria-label="缩小地图" data-map-zoom="-1">${De("minus",14)}</button></div>
        <span class="reg-map-attribution" data-map-attribution hidden></span></div>
      <div class="reg-map-actions"><span role="status" data-map-status></span><button type="button" data-map-use-address hidden>填入详细地址</button>
        <button type="button" data-map-confirm>确认落点</button><button type="button" data-map-cancel>取消选点</button></div></section>
    <div class="reg-position" hidden><span data-position-text></span><button type="button" data-map-address-only>仅保留地址</button></div>`}const bn=e=>Math.log(Math.tan(Math.PI/4+e*Math.PI/360)),kr=e=>(2*Math.atan(Math.exp(e))-Math.PI/2)*180/Math.PI;function Xn(e,t){const n=e.bounds;return{lng:n.west+t.x*(n.east-n.west),lat:kr(bn(n.north)+t.y*(bn(n.south)-bn(n.north))),crs:e.crs}}function us(e,t){const n=e.bounds;return{x:(t.lng-n.west)/(n.east-n.west),y:(bn(t.lat)-bn(n.north))/(bn(n.south)-bn(n.north))}}function un(e,t){if(!e||!zo(t)||t.crs!==e.crs)return!1;const{west:n,east:o,south:s,north:r}=e.bounds;return t.lng>=n&&t.lng<=o&&t.lat>=s&&t.lat<=r}function zo(e){return!!e&&Number.isFinite(e.lng)&&Math.abs(e.lng)<=180&&Number.isFinite(e.lat)&&Math.abs(e.lat)<85.1&&["GCJ02","WGS84","CGCS2000"].includes(e.crs)}function Ir(e,t,n,o,s,r,i){const u=ae=>e.querySelector(ae),y=u("[name=pAddr]"),m=u("#reg-places"),f=u("#reg-map"),p=u("[data-map-canvas]"),h=u("[data-map-image]"),g=u(".reg-map-pin"),C=u("[data-map-attribution]"),v=u("[data-map-toggle]"),I=u("[data-map-status]"),c=u("[data-search-status]");let E,T=!1,Y=t.needsReview,ne,se=!1,Se=[],xe=-1,H,de,F,te,ue={x:.5,y:.5},me=1,he=0,_e=0,re=1,ge=1;const q=(ae,Te,ve)=>Math.max(Te,Math.min(ve,ae)),B=ae=>{c.textContent=ae,c.hidden=!ae};function X(){clearTimeout(H),de?.abort(),Se=[],xe=-1,m.hidden=!0,y.setAttribute("aria-expanded","false"),y.removeAttribute("aria-activedescendant"),B("")}function ee(){if(!se||!ne||!t.open||!p.clientWidth||!h.naturalWidth)return;const ae=p.clientWidth,Te=p.clientHeight,ve=Math.max(ae/h.naturalWidth,Te/h.naturalHeight)*me;re=h.naturalWidth*ve,ge=h.naturalHeight*ve,he=q(ae/2-ue.x*re,ae-re,0),_e=q(Te/2-ue.y*ge,Te-ge,0),ue={x:(ae/2-he)/re,y:(Te/2-_e)/ge},Object.assign(h.style,{width:re+"px",height:ge+"px",left:he+"px",top:_e+"px"});const Pe=t.pending??t.location;if(g.hidden=!un(ne,Pe),Pe&&!g.hidden){const Oe=us(ne,Pe);g.style.left=he+Oe.x*re+"px",g.style.top=_e+Oe.y*ge+"px"}}function Ce(){f.hidden=!t.open,v.setAttribute("aria-expanded",String(t.open)),u("[data-map-confirm]").disabled=!se||!un(ne,t.pending),u("[data-map-use-address]").hidden=!t.nearby||!un(ne,t.pending),t.open&&se&&t.pending&&!un(ne,t.pending)&&(I.textContent="落点未在当前底图内，请重新选点或仅保留地址。"),u(".reg-position").hidden=!t.needsReview&&!t.location&&!t.pending,u("[data-position-text]").textContent=t.needsReview?"地址已更改，请重新核对落点":t.pending?"落点待确认":t.location?"已确认项目落点":"",r()}async function We(ae){F?.abort(),te?.abort();const Te=F=new AbortController;ne=void 0,se=!1,h.hidden=!0,g.hidden=!0,C.hidden=!0,I.textContent="正在读取底图…",Ce();try{if(!n)throw Error();const ve=await n.frame({...o(),center:ae,zoom:t.zoom},Te.signal);if(Te.signal.aborted||i.aborted)return;const Pe=ve.bounds;if(!zo({lng:Pe.west,lat:Pe.north,crs:ve.crs})||!zo({lng:Pe.east,lat:Pe.south,crs:ve.crs})||Pe.west>=Pe.east||Pe.south>=Pe.north)throw Error();const Oe=new URL(ve.imageUrl,document.baseURI);if(Oe.origin!==location.origin||!/^https?:$/.test(Oe.protocol))throw Error();if(ne=ve,me=1,ue=ae?.crs===ve.crs?us(ve,ae):{x:.5,y:.5},h.src=Oe.href,await h.decode(),Te.signal.aborted||i.aborted)return;se=!0,h.hidden=!1,C.replaceChildren();const $e=document.createElement("a");$e.textContent=ve.attribution,/^https:\/\//.test(ve.attributionUrl)&&($e.href=ve.attributionUrl,$e.target="_blank",$e.rel="noopener noreferrer"),ve.extentLabel&&C.append(ve.extentLabel+" · "),C.append($e),C.hidden=!1,I.textContent=t.nearby||(t.pending?"请核对落点":"点击地图选择位置"),ee(),Ce()}catch{if(Te.signal.aborted||i.aborted)return;I.textContent="此范围的底图暂不可用，可保留手填地址。",Ce()}}function Je(ae){t.open||(Y=t.needsReview),X(),t.open=!0,Ce(),We(ae??t.pending??t.location)}function J(ae){F?.abort(),te?.abort(),t.open=!1,ae&&(E?.(),t.addressBeforeMap!==void 0&&(y.value=t.addressBeforeMap),t.needsReview=Y),E=void 0,t.pending=void 0,t.nearby=void 0,t.addressBeforeMap=void 0,Ce(),v.focus({preventScroll:!0})}async function be(ae,Te){t.pending=ae,t.source=Te,t.nearby=void 0,I.textContent="落点待确认",ee(),Ce(),te?.abort();const ve=te=new AbortController;try{const Pe=await n?.reverse(ae,ve.signal);if(ve.signal.aborted||i.aborted)return;t.nearby=Pe?.address??Pe?.label,se&&un(ne,t.pending)&&(I.textContent=t.nearby?"附近："+t.nearby:"落点待确认"),Ce()}catch{!ve.signal.aborted&&!i.aborted&&(I.textContent=se&&un(ne,t.pending)?"附近地址暂不可用，可确认当前落点。":"附近地址暂不可用，可保留手填地址。")}}function ye(ae){const Te=Se[ae];if(!Te)return;X();const ve=y.value,Pe=t.needsReview;E=s(Te),t.needsReview=!!t.location,t.nearby=void 0,t.pending=void 0,t.addressBeforeMap=Te.point?ve:void 0,zo(Te.point)?(Je(Te.point),Y=Pe,be(Te.point,"search"),p.focus({preventScroll:!0})):(E=void 0,t.open&&J(!1),Ce(),y.focus())}function le(){E=void 0,t.addressBeforeMap=void 0,X(),t.needsReview=!!t.location,t.pending=void 0,t.nearby=void 0,te?.abort(),t.open&&(F?.abort(),t.open=!1),Ce()}y.addEventListener("compositionstart",()=>{T=!0,X()}),y.addEventListener("compositionend",()=>{T=!1,Z()}),y.addEventListener("input",Z);function Z(){le();const ae=y.value.trim();if(T||ae.length<2||!n)return;const Te=de=new AbortController;H=setTimeout(async()=>{try{const ve=await n.search(ae,o(),Te.signal);if(Te.signal.aborted||i.aborted)return;Se=ve.slice(0,8),m.replaceChildren(),xe=-1,Se.forEach((Pe,Oe)=>{const $e=document.createElement("div");$e.id="reg-place-"+Oe,$e.dataset.place=String(Oe),$e.setAttribute("role","option"),$e.setAttribute("aria-selected","false"),$e.textContent=Pe.label,m.append($e)}),m.hidden=!Se.length,y.setAttribute("aria-expanded",String(!!Se.length)),B(Se.length?"":"未找到候选，可保留手填地址。")}catch{!Te.signal.aborted&&!i.aborted&&B("地址检索暂不可用，可保留手填地址。")}},250)}m.addEventListener("pointerdown",ae=>ae.preventDefault()),m.addEventListener("click",ae=>{const Te=ae.target.closest("[data-place]");Te&&ye(Number(Te.dataset.place))}),y.addEventListener("blur",()=>X()),y.addEventListener("keydown",ae=>{if(T||ae.isComposing||ae.keyCode===229||!Se.length)return;if(ae.key==="Enter"&&xe>=0){ae.preventDefault(),ye(xe);return}if(!["ArrowDown","ArrowUp"].includes(ae.key))return;ae.preventDefault(),xe=q(xe+(ae.key==="ArrowDown"?1:-1),0,Se.length-1),Array.from(m.children).forEach((ve,Pe)=>ve.setAttribute("aria-selected",String(Pe===xe)));const Te=m.children[xe];y.setAttribute("aria-activedescendant",Te.id),Te.scrollIntoView({block:"nearest"})}),v.onclick=()=>{t.open?J(!0):(Je(),p.focus({preventScroll:!0}))},u("[data-map-confirm]").onclick=()=>{if(!se||!t.pending||!un(ne,t.pending))return;const ae=t.pending,Te=t.location;(!Te||Te.crs!==ae.crs||Te.lng!==ae.lng||Te.lat!==ae.lat)&&(t.location={...ae,confirmed:!0,source:t.source,confirmedAt:new Date().toISOString()}),t.addressBeforeMap=void 0,t.needsReview=!1,J(!1)},u("[data-map-cancel]").onclick=()=>J(!0),u("[data-map-address-only]").onclick=()=>{t.location=void 0,t.addressBeforeMap=void 0,t.needsReview=!1,J(!1),y.focus()},u("[data-map-use-address]").onclick=()=>{t.nearby&&(t.addressBeforeMap??=y.value,y.value=t.nearby,r())};function K(ae){!ne||!se||(ne.extentLabel?(me=q(me*2**ae,1,8),ee()):(t.zoom=q(t.zoom+ae,3,18),We(Xn(ne,ue))))}e.querySelectorAll("[data-map-zoom]").forEach(ae=>ae.onclick=()=>K(Number(ae.dataset.mapZoom)));let fe;p.addEventListener("pointerdown",ae=>{!se||ae.button!==0||ae.target.closest("button,a")||(p.setPointerCapture(ae.pointerId),fe={id:ae.pointerId,x:ae.clientX,y:ae.clientY,start:{...ue},moved:!1})}),p.addEventListener("pointermove",ae=>{if(!fe||ae.pointerId!==fe.id)return;const Te=ae.clientX-fe.x,ve=ae.clientY-fe.y;Math.abs(Te)+Math.abs(ve)>4&&(fe.moved=!0),fe.moved&&(ue={x:fe.start.x-Te/re,y:fe.start.y-ve/ge},ee())}),p.addEventListener("pointercancel",()=>{fe=void 0}),p.addEventListener("pointerup",ae=>{if(!fe||ae.pointerId!==fe.id||!ne||!se)return;const Te=fe;if(fe=void 0,Te.moved){if(!ne.extentLabel){const Pe={x:Te.start.x-(ae.clientX-Te.x)/re,y:Te.start.y-(ae.clientY-Te.y)/ge};We(Xn(ne,Pe))}return}const ve=p.getBoundingClientRect();be(Xn(ne,{x:q((ae.clientX-ve.left-he)/re,0,1),y:q((ae.clientY-ve.top-_e)/ge,0,1)}),"map")}),p.addEventListener("keydown",ae=>{if(ae.target!==p||!ne||!se)return;if(ae.key==="Enter"||ae.key===" "){ae.preventDefault(),t.pending?u("[data-map-confirm]").focus():be(Xn(ne,ue),"map");return}const Te=+(ae.key==="ArrowRight")-+(ae.key==="ArrowLeft"),ve=+(ae.key==="ArrowDown")-+(ae.key==="ArrowUp");if(Te||ve){ae.preventDefault();const Pe=t.pending??t.location,Oe=Pe?.crs===ne.crs?us(ne,Pe):ue,$e={x:q(Oe.x+Te*12/re,0,1),y:q(Oe.y+ve*12/ge,0,1)};ue=$e,be(Xn(ne,$e),"map")}else(ae.key==="+"||ae.key==="-")&&(ae.preventDefault(),K(ae.key==="+"?1:-1))}),e.addEventListener("keydown",ae=>{T||ae.isComposing||ae.keyCode===229||ae.key!=="Escape"||m.hidden&&!t.open||(ae.preventDefault(),ae.stopPropagation(),m.hidden?J(!0):X())});const Ge=new ResizeObserver(ee);return Ge.observe(p),i.addEventListener("abort",()=>{X(),F?.abort(),te?.abort(),Ge.disconnect()},{once:!0}),t.open?Je():Ce(),{regionChanged:le}}function da(e,t){return e==="online"?{label:"在线",cls:"pacom-badge--online",dot:"pacom-dot--online"}:e==="degraded"?{label:"信号降级",cls:"pacom-badge--warning",dot:"pacom-dot--warning"}:e==="unknown"?{label:t?"状态未知":"待入网",cls:"pacom-badge--neutral",dot:"pacom-dot--offline"}:{label:"离线",cls:"pacom-badge--critical",dot:"pacom-dot--critical"}}function jr(e){return{spatial:!!(e.createProject&&e.upsertFloor&&e.upsertZone),createBuilding:!!e.createBuildingWithFloors,createDevice:!!e.createDeploymentDevice,manageDevice:!!(e.updateDeploymentDevice&&e.deleteDeploymentDevice),lightMarkers:!!(e.addLightMarker&&e.deleteLightMarker),meshRoles:!!e.updateMeshRole,edgeSync:!!e.syncEdgeGateway,deviceParams:!!(e.getDeviceParams&&e.saveDeviceParams&&e.getFloorCurrentSignature),deviceGroups:!!(e.upsertDeviceGroup&&e.deleteDeviceGroup),floorDocs:!!e.attachFloorDoc,manageDocs:!!(e.deleteFloorDoc&&e.updateFloorDocCategory),manageConnections:!!(e.upsertConnection&&e.deleteConnection),restartEdge:!!e.restartEdgeService,stageSnapshot:!!e.saveDeliveryStageSnapshot,signOffDelivery:!!e.signOffDeliveryBatch,rejectDelivery:!!e.rejectDeliveryBatch,deferredFloors:!!e.toggleFloorDeferred}}function Xt(e){return(e instanceof Error?e.message:String(e)).replace(/^\s*(?:400|401|403|404|409|500)\s+[A-Z_]+:\s*/i,"").trim()}const Jn={project_config:{title:"项目配置",subtitle:"管理项目、楼宇、楼层图和功能区。",granularity:"project"},device_marking:{title:"设备标记",subtitle:"在楼层图上标记设备、灯点和回路，核对安装位置。",granularity:"floor"},device_list:{title:"设备清单",subtitle:"查看当前范围的设备、绑定关系和在线状态。",granularity:"floor"},device_groups:{title:"设备分组",subtitle:"维护端侧蓝牙 Mesh 自治联动组与云端业务分组，支持成员编排与群组试控。",granularity:"floor"},device_network:{title:"设备网络",subtitle:"查看无线蓝牙 Mesh 通信树与业务供能流向，执行网络体检与边缘网关同步。",granularity:"floor"},connections:{title:"系统接入",subtitle:"查看范围内的接入通道、端点和点位映射。",granularity:"floor"},acceptance:{title:"配置进度",subtitle:"核对本期楼层、待处理事项与交付记录。",granularity:"floor"}},To={pending:{label:"待测通",cls:"pacom-badge--neutral"},connected:{label:"已连通",cls:"pacom-badge--online"},degraded:{label:"通信降级",cls:"pacom-badge--warning"},disconnected:{label:"已断开",cls:"pacom-badge--critical"}},so={gateway:"网关 / 适配器",lighting:"照明回路",hvac:"暖通空调",sensor:"环境传感",meter:"智能电表"},Fn={lab:"实验区",office:"办公区",meeting:"会议室",corridor:"走廊 / 公区",utility:"机房 / 后勤",outdoor:"露台 / 活动区"},xs=[{key:"sensor",label:"智能传感器",category:"sensor",defaultProxy:!0,defaultRelay:!1,hint:"建议每层启用 2–3 个 Proxy，空旷 20–30m 按需开 Relay"},{key:"panel_3",label:"三控开关面板",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"建议关闭 Proxy/Relay 防止广播干扰，自动生成回路灯点"},{key:"driver",label:"调光驱动器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"支持亮度调光，自动生成 1 个回路灯点"},{key:"breaker",label:"智能断路器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"用于非调光照明回路改造"},{key:"adapter",label:"蓝牙适配器",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"Mesh 网络收发中心，默认关闭 Proxy/Relay"},{key:"gateway",label:"边缘网关",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"承载云边同步与本地自治"},{key:"repeater",label:"纯中继器",category:"gateway",defaultProxy:!1,defaultRelay:!0,hint:"混凝土墙 / 拐角弱信号区专用中继，默认开启 Relay"},{key:"hvac",label:"空调内机",category:"hvac",defaultProxy:!1,defaultRelay:!1,hint:"经空调网关有线接入，不加入蓝牙 Mesh"},{key:"meter",label:"智能电表",category:"meter",defaultProxy:!1,defaultRelay:!1,hint:"经 485 / 通讯管理机有线接入"}],tl=[{key:"lab_std",label:"标准实验层",items:[{suffix:"东侧实验区",category:"lab"},{suffix:"西侧实验区",category:"lab"},{suffix:"核心走廊与管井",category:"corridor"}]},{key:"office_std",label:"标准办公层",items:[{suffix:"开放办公区",category:"office"},{suffix:"会议室",category:"meeting"},{suffix:"公共走廊与茶水区",category:"corridor"}]},{key:"lobby_1f",label:"首层大堂",items:[{suffix:"入口大堂与展厅",category:"corridor"},{suffix:"配电与后勤机房",category:"utility"}]},{key:"roof_plant",label:"屋面设备层",items:[{suffix:"空调主机区",category:"utility"},{suffix:"水泵与排风设备区",category:"utility"}]}],ks=["bacnet_ip","modbus_tcp","modbus_rtu","knx","mqtt","dali"],Er=new Set(["bacnet_ip","modbus_tcp","modbus_rtu","knx"]);function Xa(e){return!(e.category==="hvac"||e.category==="meter"||e.category!=="gateway"&&e.hardwareBinding&&Er.has(e.hardwareBinding.protocol))}function al(e){return`mesh-${e.replace(/[^a-z0-9]/gi,"").slice(-4).toLowerCase()||"01"}`}function jo(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面")||t.includes("屋顶")||t.includes("天面"))return 999;const n=t.match(/(-?\d+)/);if(!n)return 0;const o=Number(n[1]);return t.startsWith("B")||t.includes("地下")||t.includes("负")?-Math.abs(o):o}const ai={一:1,二:2,三:3,四:4,五:5,六:6,七:7,八:8,九:9,十:10,十一:11,十二:12,十三:13,十四:14,十五:15,十六:16,十七:17,十八:18,十九:19,二十:20,二十一:21,二十二:22,二十三:23,二十四:24,二十五:25},Is={mesh_auto:["灯光联动组（传感-面板）","调光器群控组"],cloud_biz:["空调业务组","行政 / 标牌管控组","跨区综合管控组"]},Lr=["竣工图纸","回路图纸","点位清单","设备手册","调试记录","其他资料"];function Cr(e){const t=e.toLowerCase();return t.endsWith(".xlsx")||t.endsWith(".xls")||t.endsWith(".csv")?"点位清单":t.endsWith(".doc")||t.endsWith(".docx")?"设备手册":t.endsWith(".dwg")||t.endsWith(".dxf")||t.endsWith(".png")||t.endsWith(".jpg")||t.endsWith(".jpeg")||t.endsWith(".webp")?"竣工图纸":t.endsWith(".pdf")?t.includes("手册")||t.includes("维保")?"设备手册":t.includes("回路")?"回路图纸":"竣工图纸":"其他资料"}function fn(e){const n=e.trim().replace(/\.[a-z0-9]{1,6}$/i,""),o=n.toUpperCase();if(/(?:^|[^A-Z0-9])(RF|ROOF)(?:[^A-Z0-9]|$)/.test(o)||/屋面|屋顶|天面/.test(n))return"RF";const s=o.match(/(?:^|[^A-Z0-9])B0*(\d+)F?(?:[^A-Z0-9]|$)/);if(s)return`B${Number(s[1])}`;const r=n.match(/(?:地下|负)(0*\d+|[一二三四五六七八九十]+)(?:层|楼)?/);if(r){const m=/^\d+$/.test(r[1])?Number(r[1]):ai[r[1]];if(m)return`B${m}`}if(/首层|一层/.test(n))return"1F";const i=o.match(/(?:^|[^A-Z0-9])0*(\d+)F(?:[^A-Z0-9]|$)/);if(i)return`${Number(i[1])}F`;const u=o.match(/(?:^|[^A-Z0-9])F0*(\d+)(?:[^A-Z0-9]|$)/);if(u)return`${Number(u[1])}F`;const y=n.match(/(0*\d+|[一二三四五六七八九十]+)(?:层|楼)/);if(y){const m=/^\d+$/.test(y[1])?Number(y[1]):ai[y[1]];if(m)return`${m}F`}return null}function nl(e){return new Promise((t,n)=>{const o=new FileReader;o.onload=()=>typeof o.result=="string"?t(o.result):n(new Error("无法读取图片内容")),o.onerror=()=>n(new Error(`读取文件「${e.name}」失败`)),o.readAsDataURL(e)})}async function Bo(e,t=1600,n=.82){if(!e.size||e.type&&!e.type.startsWith("image/"))throw new Error("请选择有效的楼层图或图片文件");const o=await nl(e);return typeof document>"u"?o:new Promise((s,r)=>{const i=new Image;i.onload=()=>{if(!i.naturalWidth||!i.naturalHeight){r(new Error("图片无法解码，请重新选择文件"));return}if(e.size<140*1024){s(o);return}try{const u=Math.min(1,t/Math.max(i.naturalWidth||1,i.naturalHeight||1)),y=Math.max(1,Math.round(i.naturalWidth*u)),m=Math.max(1,Math.round(i.naturalHeight*u)),f=document.createElement("canvas");f.width=y,f.height=m;const p=f.getContext("2d");if(!p){s(o);return}p.drawImage(i,0,0,y,m);const h=f.toDataURL("image/webp",n);s(h.length>0&&h.length<o.length?h:o)}catch{s(o)}},i.onerror=()=>r(new Error("图片无法解码，请移除后重新选择文件")),i.src=o})}function ni(e){const t=e.name.match(/\b((?:FCU|VAV|AHU|PAU|GW|AP|SW|DM)-\d+)\b/i);if(t?.[1])return t[1].toUpperCase();const n=e.name.replace(/^[A-Z]?\d+F\s*|[A-Z]?RF\s*|[A-Z]?B\d+\s*/i,"").trim()||e.name.trim();return n.length>9?`${n.slice(0,8)}…`:n}function ol(e,t,n){return e.status!=="frozen"?!1:!e.deviceCount||e.verifiedCount!==e.deviceCount||!t?!0:t.snapshotSource==="legacy_missing"||!t.configSignature||!t.fttPassedAt||!zl(t.devices,e.deviceCount,n)}function qr(e,t){if(t.status!=="frozen")return!1;if(e.buildingDeliveries.some(r=>r.floorId===t.floorId&&r.id!==t.id&&r.status!=="draft"&&r.frozenAt>t.frozenAt)||e.planChangeAlerts[t.floorId]||e.edgeSyncByFloor[t.floorId]?.dirty)return!0;const o=e.deliverySnapshotMetaMap[t.id],s=e.floorCurrentSignatures[t.floorId];return!!(o&&o.snapshotSource!=="legacy_missing"&&s&&o.configSignature!==s)}function qs(e,t){const n=e.floorCurrentSignatures[t];if(!n||e.floorGateReadErrors?.[t]||e.planChangeAlerts[t]||e.edgeSyncByFloor[t]?.dirty)return null;for(const o of e.buildingDeliveries){if(o.floorId!==t||o.status==="draft")continue;const s=e.deliverySnapshotMetaMap[o.id];if(s&&s.snapshotSource!=="legacy_missing"&&s.devices.length>0&&s.configSignature===n&&(o.status==="delivered"||!ol(o,s,e.isDemoMode?"demo":"live")))return{batch:o,status:o.status==="delivered"?"delivered":"frozen"}}return null}function Ka(e,t,n){const o=n??e.deliverySnapshotMetaMap[t.id]??null,s=e.floorCurrentSignatures[t.floorId],r=qr(e,t)||t.status==="frozen"&&!!(s&&o?.configSignature&&s!==o.configSignature),i=!r&&ol(t,o,e.isDemoMode?"demo":"live"),u=t.status==="draft"&&!!(o?.rejectedAt||o?.rejectReason),y=qs(e,t.floorId),m=y?.batch.versionTag??"—";if(t.status==="delivered")return{actionLabel:"已交付",badgeLabel:"已交付",badgeCls:"pacom-badge--online",validityLabel:y?.batch.id===t.id?"当前有效（已签收交付）":"历史已交付（后续已有新变更）",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:m};if(t.status==="draft")return{actionLabel:u?"已退回整改":"阶段留档",badgeLabel:u?"已退回":"阶段留档",badgeCls:u?"pacom-badge--critical":"pacom-badge--warning",validityLabel:u?"已退回整改（不可签收）":"施工过程留档（不可签收）",superseded:!1,missingEvidence:!1,isRejected:u,canSignOff:!1,latestEffectiveVersion:m};if(r)return{actionLabel:"已冻结",badgeLabel:"已过期",badgeCls:"pacom-badge--neutral",validityLabel:"已过期（现场已变更或被新版替代）",superseded:!0,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:m};if(i)return{actionLabel:"已冻结",badgeLabel:"缺证据",badgeCls:"pacom-badge--warning",validityLabel:"缺原始证据或核验不完整（仅限查阅）",superseded:!1,missingEvidence:!0,isRejected:!1,canSignOff:!1,latestEffectiveVersion:m};const f=e.tree.floors.find(v=>v.id===t.floorId),p=e.tree.buildings.find(v=>v.id===f?.buildingId),h=e.session.scope,g=!!(s&&o?.configSignature===s&&!e.floorGateReadErrors?.[t.floorId]),C=e.deferredFloorIds.has(t.floorId);return{actionLabel:"已冻结",badgeLabel:g?C?"已暂缓":"待签收":"待核实",badgeCls:"pacom-badge--accent",validityLabel:g?C?"本层已暂缓本期交付":"当前有效（待接收方签收）":"尚未核实当前配置与交付条件，请重新读取",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!!(g&&!C&&h.canReceiveDelivery&&!h.allowedZoneIds?.length&&p?.projectId===t.projectId&&h.allowedProjectIds.includes(t.projectId)&&h.allowedBuildingIds.includes(p.id)&&h.allowedFloorIds.includes(t.floorId)),latestEffectiveVersion:m}}function sl(e,t,n){const o=n??Bn(e,t);if(o.deviceLoadState==="forbidden")return{label:"无权查看",cls:"pacom-badge--warning",currentVersionTag:"",curDelivery:null};if(o.deviceLoadState==="error")return{label:"读取失败",cls:"pacom-badge--critical",currentVersionTag:"",curDelivery:null};const s=e.buildingDevicesByFloor.get(t)??(t===e.activeFloorId?e.floorDevices:[]),r=o.deferred?null:qs(e,t),i=o.deferred?"本期不纳入":r?.status==="delivered"?"已交付":r?.status==="frozen"?"待签收":o.readyForFormalFreeze?"可正式冻结":o.planAlert?"换图待核对":s.length>0?!o.fttRecord&&!o.syncDirty&&o.placedCount===s.length&&o.boundVerifiedCount===s.length&&o.onlineCount===s.length?"待执行自检":"实施中":"待配置",u=o.deferred?"pacom-badge--neutral":r?.status==="delivered"||o.readyForFormalFreeze?"pacom-badge--online":r?.status==="frozen"?"pacom-badge--accent":s.length>0?"pacom-badge--warning":"pacom-badge--neutral";return{label:i,cls:u,currentVersionTag:r?.batch.versionTag??"",curDelivery:r}}function Bn(e,t){const n=e.tree.floors.find(Y=>Y.id===t),o=e.floorDeviceLoadState?.[t],s=o?.state??"loaded",r=o?.message,i=s==="loaded"?e.buildingDevicesByFloor.get(t)??(t===e.activeFloorId?e.floorDevices:[]):[],u=e.deferredFloorIds.has(t),y=!!n?.plan,m=i.filter(Y=>!!Y.planPoint).length,f=i.filter(Y=>Y.physicalInstalled&&!!Y.hardwareBinding).length,p=i.filter(Y=>Y.connectivity==="online").length,h=e.edgeSyncByFloor[t]??(t===e.activeFloorId?e.edgeSync:void 0),g=!h||h.dirty||!h.lastSyncedAt,C=e.planChangeAlerts[t]??null,v=wn(n),I=e.floorFttRecords[t],c=I?.edgeSyncVersion!=null?I.edgeSyncVersion===h?.version:!!(I?.configSignature&&I.configSignature===e.floorCurrentSignatures?.[t]),E=!g&&!C&&!v&&c&&I?.floorId===t&&I.deviceCount===i.length&&Number.isFinite(Date.parse(I.passedAt))?I:null,T=[];return e.floorCurrentSignatures?.[t]||T.push("尚未读取楼层配置版本"),e.floorGateReadErrors?.[t]&&T.push(e.floorGateReadErrors[t]),e.session.scope.allowedZoneIds?.length&&T.push("全层验收需要完整楼层权限"),u||(s==="forbidden"?T.push(r||"无权查看本层设备（403）"):s==="error"?T.push(r||"设备列表加载失败"):(y||T.push("待上传平面底图"),i.length===0&&T.push("本层尚无登记设备"),i.length>0&&m<i.length&&T.push(`未标记 ${i.length-m} 台`),i.length>0&&f<i.length&&T.push(`待绑定或复核 ${i.length-f} 台`),i.length>0&&p<i.length&&T.push(`待入网或离线 ${i.length-p} 台`),g&&T.push("待同步边缘配置"),C&&T.push("换图后待核对点位"),v&&T.push("管理边界待复核"),n&&e.tree.zones.some(Y=>Y.floorId===t&&Rn(Y,n))&&T.push("功能区轮廓待复核"),i.length>0&&!E&&T.push("尚未通过全层自检（FTT）"))),{hasPlan:y,deviceLoadState:s,deviceLoadError:r,deviceCount:i.length,placedCount:m,boundVerifiedCount:f,onlineCount:p,syncDirty:g,planAlert:C,fttRecord:E,deferred:u,blockers:T,readyForFormalFreeze:!u&&s==="loaded"&&i.length>0&&T.length===0}}function Ar(e,t){return(e.pointMappings??[]).map(n=>{const o=t.find(i=>i.id===n.deviceId&&i.projectId===e.projectId&&(!e.floorId||i.floorId===e.floorId)),s=o?.telemetry[n.pointKey],r=!!s&&s.value!=null&&Number.isFinite(Date.parse(s.collectedAt));return{deviceId:o?.id??"",deviceName:o?.name??"设备资料不可用",pointName:s?.label??n.pointKey,value:r?`${s.value}${s.unit?" "+s.unit:""}`:"暂无采样",interval:"",lastSeen:r?s.collectedAt:"",quality:r?s.stale?"delayed":"online":"unknown"}})}function Ko(e,t){if(e.managedFloorMode==="selected")return[];const n=new Set(t.map(s=>fn(s.name)??s.name.toUpperCase())),o=[];for(let s=1;s<=e.aboveFloors;s+=1){const r=`${s}F`;n.has(r)||o.push({kind:"above",level:s,name:r})}for(let s=1;s<=e.belowFloors;s+=1){const r=`B${s}`;n.has(r)||o.push({kind:"below",level:-s,name:r})}return e.hasRoof&&!n.has("RF")&&o.push({kind:"roof",level:99,name:"RF"}),o}function $n(e,t){return`<button type="button" class="dep-info-btn" data-dep-info="${a(t)}" aria-label="${a(e)}" aria-expanded="false">${De("info",14)}</button>`}function oi(){return{requestId:crypto.randomUUID(),name:"",projectType:"",province:"",city:"",address:"",timezone:"Asia/Shanghai",description:"",manualTimezone:!1,position:{needsReview:!1,open:!1,zoom:15},imageRead:0}}function Mr(e){const t=e.name.trim();return!t||e.position.needsReview||e.position.pending?null:{name:t,requestId:e.requestId,projectType:e.projectType||void 0,province:e.province||void 0,city:e.city||void 0,address:e.address.trim()||void 0,timezone:e.timezone,description:e.description.trim()||void 0,imageUrl:e.imageUrl||void 0,location:e.position.location}}function wa(e,t,n,o=s=>s){const s=t&&!e.includes(t)?[t,...e]:e;return(n===void 0?"":`<option value="">${a(n)}</option>`)+s.map(r=>`<option value="${a(r)}"${r===t?" selected":""}>${a(o(r))}</option>`).join("")}function _r(e,t){return`<dialog class="dep-modal-scrim reg-dialog" data-modal-scrim role="dialog" aria-modal="true" aria-label="创建项目">
    <form class="dep-modal-card dep-object-form reg-form" data-create-project novalidate>
      <header class="dep-modal-head"><div><h3 class="dep-modal-title">创建项目</h3>
        ${t?`<p class="reg-org">所属机构　${a(t)}</p>`:""}</div>
        <button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${De("x",16)}</button></header>
      <div class="dep-modal-body"><div class="reg-fields">
        <div class="dep-modal-error" role="alert" data-object-error></div>
        <div><label for="reg-name">项目名称</label><input class="pacom-input" name="pName" id="reg-name" required autofocus autocomplete="off"
          value="${a(e.name)}" aria-describedby="reg-name-error"><p id="reg-name-error" class="reg-error" hidden>请输入项目名称。</p></div>
        <div><label for="reg-type">项目类型</label><select id="reg-type" name="pType" class="pacom-select">${wa(Ni,e.projectType,"选择主要用途")}</select></div>
        <div role="group" aria-labelledby="reg-region-label"><span id="reg-region-label" class="reg-label">项目所在地</span><div class="reg-region">
          <select name="pProvince" class="pacom-select" aria-label="省级地区">${wa(Object.keys(yn),e.province,"省级地区")}</select>
          <select name="pCity" class="pacom-select" aria-label="城市" ${e.province?"":"disabled"}>${wa(yn[e.province]??[],e.city,"城市")}</select></div></div>
        <div><label for="reg-address">详细地址</label>${xr()}</div>
        <div><label for="reg-tz">项目时区</label><select id="reg-tz" name="pTimezone" class="pacom-select">${wa(Vi,e.timezone,void 0,Cs)}</select></div>
        <div><label for="reg-description">项目说明</label><div class="ws-textarea-shell"><textarea id="reg-description" name="pDescription" rows="2">${a(e.description)}</textarea>
          <button type="button" class="ws-resize" data-space-resize="reg-description" aria-controls="reg-description" aria-label="调整项目说明高度，使用上下方向键"></button></div></div>
        <div><span class="reg-label" id="reg-image-label">项目图片</span><div class="reg-drop" role="group" aria-labelledby="reg-image-label" data-reg-drop>
          <div data-object-preview><img alt="项目封面预览" ${e.imageUrl?`src="${a(e.imageUrl)}"`:"hidden"}></div>
          <div class="reg-drop-copy"><span data-image-caption>${a(e.filename||"支持 JPG、PNG、WebP")}</span><span role="status" data-image-status></span></div>
          <label class="pacom-btn reg-upload">${De("upload",16)}<span data-upload-caption>${e.imageUrl?"更换图片":"上传图片"}</span>
          <input type="file" name="newProjCover" class="dep-file-input" accept="image/jpeg,image/png,image/webp" data-object-image="project" aria-label="${e.imageUrl?"更换图片":"上传图片"}"></label>
          <button type="button" class="reg-text-action" data-remove-photo ${e.imageUrl?"":"hidden"}>移除图片</button></div></div>
      </div></div>
      <footer class="dep-modal-foot"><button type="button" class="pacom-btn dep-modal-cancel" data-close-modals>取消</button>
        <span class="reg-submit-wrap"><button type="submit" class="pacom-btn reg-primary" aria-disabled="true" aria-describedby="reg-submit-reason">创建项目</button><span role="tooltip" id="reg-submit-reason"></span></span></footer>
    </form></dialog>`}function Fr(e,t,n,o,s){const r=re=>e.querySelector(re),i=r("[name=pName]"),u=r("[name=pType]"),y=r("[name=pProvince]"),m=r("[name=pCity]"),f=r("[name=pAddr]"),p=r("[name=pTimezone]"),h=r("[name=pDescription]"),g=r("[type=submit]"),C=r(".dep-modal-body"),v=r("[data-object-error]"),I=r("[data-reg-drop]"),c=r("[data-object-image]"),E=r("[data-object-preview] img");let T=!1,Y=!1,ne=!1;f.value=t.address;function se(){Object.assign(t,{name:i.value,projectType:u.value,province:y.value,city:m.value,address:f.value,timezone:p.value,description:h.value});const re=Y?"正在创建项目":T?"正在读取图片":t.name.trim()?t.position.pending||t.position.needsReview?"请确认落点，或仅保留地址":"":"请先填写项目名称";g.setAttribute("aria-disabled",String(!!re)),r("#reg-submit-reason").textContent=re,g.textContent=Y?"正在创建…":"创建项目";const ge=ne&&!t.name.trim();r("#reg-name-error").hidden=!ge,i.setAttribute("aria-invalid",String(ge))}function Se(re,ge){y.value=re;const q=yn[re]??[];m.innerHTML=wa(q,q.includes(ge)?ge:q.length===1?q[0]:"","城市"),m.disabled=!re,t.manualTimezone||(p.value=gr(re))}function xe(re){const ge={province:y.value,city:m.value,address:f.value,timezone:p.value},q=t.manualTimezone;return re.province&&Object.hasOwn(yn,re.province)&&Se(re.province,re.city??""),re.point?f.value=re.address??re.label:f.value="",se(),()=>{Se(ge.province,ge.city),f.value=ge.address,!q&&!t.manualTimezone&&(p.value=ge.timezone)}}const H=Ir(e,t.position,n,()=>({province:y.value,city:m.value}),xe,se,s);y.onchange=()=>{Se(y.value,""),H.regionChanged(),se()},m.onchange=()=>{H.regionChanged(),se()},p.onchange=()=>{t.manualTimezone=!0,se()},e.addEventListener("input",se),e.addEventListener("change",se),Xi(e);function de(){e.classList.toggle("reg-hidden-above",C.scrollTop>1),e.classList.toggle("reg-hidden-below",C.scrollHeight-C.clientHeight-C.scrollTop>1)}const F=new ResizeObserver(de);F.observe(C),F.observe(r(".reg-fields")),C.addEventListener("scroll",de,{passive:!0}),s.addEventListener("abort",()=>F.disconnect(),{once:!0});function te(){t.imageUrl?E.src=t.imageUrl:E.removeAttribute("src"),E.hidden=!t.imageUrl,r("[data-remove-photo]").hidden=!t.imageUrl,I.classList.toggle("reg-has-image",!!t.imageUrl);const re=t.imageUrl?"更换图片":"上传图片";r("[data-upload-caption]").textContent=re,c.setAttribute("aria-label",re),r("[data-image-caption]").textContent=t.filename||"支持 JPG、PNG、WebP"}const ue=r("[data-image-status]");async function me(re){if(!re||Y)return;const ge=++t.imageRead;T=!0,se();try{if(!["image/jpeg","image/png","image/webp"].includes(re.type))throw Error("请选择 JPG、PNG 或 WebP 图片。");ue.textContent="正在读取图片…";const q=await Bo(re,1400,.82);if(ge!==t.imageRead||s.aborted)return;t.imageUrl=q,t.filename=re.name,te(),ue.textContent=""}catch(q){ge===t.imageRead&&!s.aborted&&(ue.textContent=q instanceof Error?q.message:"无法读取图片，请重新选择。")}finally{ge===t.imageRead&&!s.aborted&&(T=!1,se())}}c.oncancel=()=>c.focus({preventScroll:!0}),c.onchange=()=>{const re=c.files?.[0];c.value="",c.focus({preventScroll:!0}),me(re)},r("[data-remove-photo]").onclick=()=>{++t.imageRead,T=!1,t.imageUrl=t.filename=void 0,te(),ue.textContent="",se(),c.focus({preventScroll:!0})},I.onclick=re=>{!Y&&!re.target.closest("label,button,input")&&c.click()};let he=0;const _e=()=>{he=0,I.classList.remove("reg-drag-over"),ue.textContent=""};I.ondragenter=re=>{!re.dataTransfer?.types.includes("Files")||Y||(re.preventDefault(),++he,I.classList.add("reg-drag-over"),ue.textContent="松开即可添加图片")},I.ondragover=re=>{re.dataTransfer?.types.includes("Files")&&(re.preventDefault(),re.dataTransfer.dropEffect=Y?"none":"copy")},I.ondragleave=()=>{--he<=0&&_e()},I.ondrop=re=>{re.preventDefault(),_e(),Y||me(re.dataTransfer?.files[0])},e.onsubmit=async re=>{if(re.preventDefault(),Y||T)return;ne=!0,se();const ge=Mr(t);if(!ge){t.name.trim()?r("[data-map-toggle]").focus():i.focus();return}Y=!0,v.textContent="",se(),e.setAttribute("aria-busy","true");const q=[...e.querySelectorAll("input,select,textarea,button")].filter(B=>!B.disabled);q.forEach(B=>B.disabled=!0);try{await o(ge)}catch(B){s.aborted||(v.textContent=B instanceof Error?B.message:"创建失败，请重试。",v.scrollIntoView({block:"nearest"}))}finally{s.aborted||(Y=!1,e.removeAttribute("aria-busy"),q.forEach(B=>B.disabled=!1),se())}},te(),se()}function il(e,t){const n=e.viewScope.level==="all-projects"&&e.tree.projects.find(o=>o.id===t.projectId);return[n&&n.name,t.name].filter(Boolean).join(" / ")}function Dr(e,t){const n=t==="device"?"新增设备":"新建分组",o=Zo(e.tree,e.viewScope).map(s=>{const r=e.sortedBuildingFloors(s.id).reverse();return r.length?`<optgroup label="${a(il(e,s))}">
      ${r.map(i=>`<option value="${a(i.id)}">${a(s.name+" / "+i.name)}</option>`).join("")}
    </optgroup>`:""}).join("");return`<dialog class="dep-modal-scrim" data-modal-scrim aria-label="${n}">
    <form class="dep-modal-card dep-modal-card--sm" data-target-floor-form>
      <div class="dep-modal-head">
        <h3 class="dep-modal-title">${n}</h3>
        <button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${De("x",16)}</button>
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
  </dialog>`}function zr(e,t){const n=Zo(e.tree,e.viewScope),o=e.activeNav==="device_marking"?"选择楼层，在对应图纸上标记设备。":e.activeNav==="device_groups"?"选择楼层，查看设备分组。":"选择楼层，查看设备网络和同步状态。";function s(r){const i=e.buildingDevicesByFloor.get(r.id)??[];if(e.activeNav==="device_groups"){const u=t.get(r.id);return u===void 0?"分组信息未提供":`${u} 个分组`}if(e.activeNav==="device_network"){const u=i.filter(y=>y.category==="gateway").length;return i.length?`${u} 网关 · ${i.length-u} 末端`:"暂无设备"}return r.plan?i.length?`${i.filter(u=>u.planPoint).length} / ${i.length} 台已标记`:"已传图 · 暂无设备":"待上传楼层图"}return`<section class="dep-floor-directory" aria-label="按楼宇选择楼层"><h3>选择楼层</h3><p class="pacom-row-sub">${o}</p>
    ${n.map(r=>{const i=e.sortedBuildingFloors(r.id).reverse();return`<section class="dep-directory-building"><header><h4>${a(il(e,r))}</h4><span>${i.length} 个楼层</span></header>
        ${i.length?`<div class="dep-directory-floors">${i.map(u=>{const y=s(u);return`<button type="button" data-deploy-floor="${a(u.id)}" aria-label="${a(_a(e.tree,u.id,!0))}，${a(y)}">
            <strong>${a(u.name)}</strong><small>${a(y)}</small></button>`}).join("")}</div>`:'<p class="pacom-row-sub">尚无可用楼层</p>'}</section>`}).join("")}
    ${n.length?"":'<p class="pacom-empty-state">当前范围尚无可用楼宇</p>'}</section>`}function ll(e,t,n){const o=(s,r)=>`<button type="button" data-rail-scroll="${s}" aria-label="${r}">${De("chevron-down",12)}</button>`;return`<nav class="dep-floor-rail" aria-label="楼层选择器">${o("up","向上滚动楼层")}<div class="dep-rail-scroll"><div class="dep-rail-list" role="group" aria-label="选择楼层"><span class="dep-rail-slider" aria-hidden="true"></span>${e.map(s=>`<button type="button" data-${n}="${a(s.id)}" data-rail-pick aria-label="${a(s.name)}" aria-pressed="${s.id===t}" tabindex="${s.id===t?0:-1}">${a(s.name.replace(/^(\d+)F$/i,"$1"))}</button>`).join("")}</div></div>${o("down","向下滚动楼层")}</nav>`}function Tr(e){const t=e.location;if(!t||!Number.isFinite(t.lng)||!Number.isFinite(t.lat)||Math.abs(t.lng)>180||Math.abs(t.lat)>90)return null;const n=t.crs;return`${t.lng.toFixed(6)}, ${t.lat.toFixed(6)} (${n})`}function Br(e,t){const n=e.location;if(!n||!Number.isFinite(n.lng)||!Number.isFinite(n.lat)||Math.abs(n.lng)>180||Math.abs(n.lat)>90)return null;const o="".trim();if(!o)return null;const s=n.crs;if(o.includes("{lng}")||o.includes("{lat}"))return o.replaceAll("{lng}",encodeURIComponent(String(n.lng))).replaceAll("{lat}",encodeURIComponent(String(n.lat))).replaceAll("{name}",encodeURIComponent(e.name)).replaceAll("{crs}",encodeURIComponent(s));const r=o.includes("?")?"&":"?",i=new URLSearchParams({lng:String(n.lng),lat:String(n.lat),name:e.name,crs:s});return`${o}${r}${i}`}function si(e,t,n=1){if(!e.naturalWidth||!e.naturalHeight||!t.clientHeight||!t.clientWidth)return;const o=.85*n*Math.min(t.clientWidth/e.naturalWidth,t.clientHeight/e.naturalHeight);e.style.width=`${e.naturalWidth*o}px`,e.style.height="auto",e.dataset.fitReady="true"}function Rr(e,t){const n=e.querySelector("[data-spatial-tree]"),o=n?.querySelector(".dep-tree-scene"),s=o?.querySelector("svg.dep-tree-edges"),r=e.querySelector(".dep-floor-workbench"),i=e.querySelector('[data-role="dep-stage"]'),u=e.querySelector(".dep-floor-rail"),y=u?.querySelector(".dep-rail-scroll"),m=Array.from(u?.querySelectorAll("[data-rail-pick]")??[]),f=m.find(T=>T.getAttribute("aria-pressed")==="true"),p=u?.querySelector(".dep-rail-slider");if(!o&&!r&&!i&&!u)return()=>{};p&&t.sliderY!==void 0&&(p.style.transition="none",p.style.transform=`translateY(${t.sliderY}px)`,p.getBoundingClientRect(),p.style.transition="");function h(){if(!o||!s)return;o.style.zoom=String(t.projectZoom);const T=o.querySelector(".dep-tree-root");if(!T)return;const Y=o.getBoundingClientRect(),ne=T.getBoundingClientRect(),se=t.projectZoom,Se=e.querySelector("[data-tree-zoom-label]");Se&&(Se.textContent=`${Math.round(100*se)}%`);const xe=Array.from(o.querySelectorAll(".dep-project-building-card")).map(H=>{const de=H.getBoundingClientRect(),F=ne.right<de.left,te=((F?ne.right:ne.left+ne.width/2)-Y.left)/se,ue=((F?ne.top+ne.height/2:ne.bottom)-Y.top)/se,me=((F?de.left:de.left+de.width/2)-Y.left)/se,he=((F?de.top+de.height/2:de.top)-Y.top)/se;return`<path d="${F?`M${te} ${ue} H${(te+me)/2} V${he} H${me}`:`M${te} ${ue} V${(ue+he)/2} H${me} V${he}`}" class="${H.querySelector("[data-drill-building]")?.dataset.drillBuilding===t.activeBuilding?"is-active":""}"/>`}).join("");s.innerHTML!==xe&&(s.innerHTML=xe)}function g(){if(h(),f&&p&&(t.sliderY=f.offsetTop+(f.offsetHeight-32)/2,p.style.transform=`translateY(${t.sliderY}px)`),r){r.classList.toggle("is-detail-closed",!t.detail);const Y=r.querySelector(".dep-fit-area");Y&&r.querySelectorAll(".dep-zone-image img,.dep-boundary-map img").forEach(ne=>si(ne,Y,t.floorZoom))}const T=i?.querySelector(".pacom-plan-img");T&&i&&si(T,i)}function C(T){if(!y)return;const Y=y.getBoundingClientRect(),ne=T.getBoundingClientRect();ne.top<Y.top?y.scrollTop+=ne.top-Y.top:ne.bottom>Y.bottom&&(y.scrollTop+=ne.bottom-Y.bottom)}u?.addEventListener("keydown",T=>{if(!(T.target instanceof HTMLButtonElement))return;const Y=m.indexOf(T.target);if(Y<0)return;const ne={ArrowUp:Y-1,ArrowDown:Y+1,Home:0,End:m.length-1}[T.key];if(ne===void 0)return;T.preventDefault();const se=m[Math.max(0,Math.min(ne,m.length-1))];m.forEach(Se=>{Se.tabIndex=Se===se?0:-1}),se.focus({preventScroll:!0}),C(se)}),u?.querySelectorAll("[data-rail-scroll]").forEach(T=>T.onclick=()=>y?.scrollBy({top:(T.dataset.railScroll==="up"?-1:1)*Math.max(44,(y?.clientHeight??88)-44),behavior:"smooth"})),e.querySelectorAll("[data-spatial-zoom]").forEach(T=>T.onclick=()=>{const Y=o?"projectZoom":"floorZoom";t[Y]=T.dataset.spatialZoom==="reset"?1:Math.min(3,Math.max(.4,Math.round((t[Y]+Number(T.dataset.spatialZoom))*10)/10)),T.dataset.spatialZoom==="reset"&&n&&n.scrollTo(0,0),g()});const v=r?.querySelector("[data-floor-inspector]"),I=()=>{v&&(v.textContent=t.detail?"收起详情":"展开详情",v.setAttribute("aria-expanded",String(t.detail)))};v&&(v.onclick=()=>{t.detail=!t.detail,I(),g()},I());const c=new ResizeObserver(g);[o,r,r?.querySelector(".dep-fit-area"),i,y].forEach(T=>{T&&c.observe(T)});const E=new MutationObserver(()=>g());return r&&E.observe(r,{childList:!0,subtree:!0}),e.addEventListener("load",g,!0),n?.addEventListener("focusin",T=>{const Y=T.target.closest(".dep-project-building-card");Y&&(t.activeBuilding=Y.querySelector("[data-drill-building]")?.dataset.drillBuilding),h()}),g(),f&&C(f),n?.scrollTo(t.scrollLeft??0,t.scrollTop??0),()=>{n&&(t.scrollLeft=n.scrollLeft,t.scrollTop=n.scrollTop),c.disconnect(),E.disconnect(),e.removeEventListener("load",g,!0)}}function rl(){return`<div class="dep-spatial-tools" aria-label="画布工具"><button type="button" data-spatial-zoom="reset" aria-label="复位视角">${De("rotate-ccw",16)}</button><i aria-hidden="true"></i><button type="button" data-spatial-zoom="0.2" aria-label="放大">${De("plus",16)}</button><button type="button" data-spatial-zoom="-0.2" aria-label="缩小">${De("minus",16)}</button></div>`}function Qa(e,t,n="layers",o="deployment"){const s=o==="home"?"data-go-create-first-project":"data-open-new-proj";return`<section class="dep-first-project" aria-label="项目空状态">
    <span class="dep-first-icon" aria-hidden="true">${De(n,20)}</span>
    <h3>${e?"尚无项目":"暂无可访问的项目"}</h3>
    <p>${e?"创建项目后，即可添加楼宇并配置楼层。":"请联系机构管理员开通项目访问权限。"}</p>
    ${e&&t?`<button type="button" class="pacom-btn" ${s}="1">${De("plus",16)} 创建项目</button>`:o==="home"&&!e?'<button type="button" class="pacom-btn" data-go-account>查看账号与权限</button>':""}
  </section>`}function cl(e,t=e.floorDevices){if(!t.length)return'<p class="pacom-empty-state">当前范围没有匹配设备</p>';const n=new Map(e.floorDevices.map(r=>[r.id,r])),o=new Set(t.map(r=>r.category==="gateway"?r.id:r.hardwareBinding?.gatewayId??"")),s=r=>{const i=da(r.connectivity,!!r.hardwareBinding),u=r.hardwareBinding,y=[e.tree.projects.find(m=>m.id===r.projectId)?.name,e.tree.buildings.find(m=>m.id===r.buildingId)?.name,e.tree.floors.find(m=>m.id===r.floorId)?.name].filter(Boolean).join(" / ");return`<button type="button" class="dep-graph-node" data-topo-jump="${a(r.id)}"><strong>${a(r.name)}</strong>${r.category==="gateway"?`<small>${a(y)}</small>`:""}<span>${a(e.getZoneLabel(r.logicalZoneId))} · ${a(i.label)}</span><small>${a(u?[u.protocol.toUpperCase(),u.networkAddress,u.portOrChannel].filter(Boolean).join(" / "):"待绑定")}</small></button>`};return`<div class="dep-binding-graph" aria-label="当前设备硬件绑定">${[...o].map(r=>{const i=n.get(r),u=t.filter(y=>y.category!=="gateway"&&(y.hardwareBinding?.gatewayId??"")===r);return`<div class="dep-graph-branch"><div class="dep-graph-root">${i?s(i):'<span class="dep-unknown-node">上游网关待登记</span>'}</div><ul class="dep-graph-targets">${u.map(y=>`<li data-binding-to="${a(y.id)}" class="${y.connectivity==="offline"?"is-offline":""}">${s(y)}</li>`).join("")}</ul></div>`}).join("")}</div>`}function Yo(e,t,n,o){return`<div class="dep-review-switch" role="group" aria-label="${a(e)}">${n.map(([s,r])=>`<button type="button" data-${t}="${a(s)}" aria-pressed="${s===o}">${a(r)}</button>`).join("")}</div>`}function ii(e,t,n){return e?t?"":`disabled title="${a(n)}"`:'disabled title="当前角色为只读权限"'}function Pr(e){const{tree:t,canEdit:n,caps:o,viewScope:s}=e;if(!t.projects.length)return Qa(n,o.spatial,"plug");const r=Mn(e.connections,s,e.session.scope),i=s.level==="all-projects"?t.projects.length:1,u=i-e.unreadConnectionProjects,y=e.unreadConnectionProjects>0,m=y?`<div class="pacom-alert-banner" role="status">已读取 ${u} / ${i} 个项目的通道。${u?"下方为已读取项目的小计。":"当前无法确定通道和点位数量。"} <button type="button" class="pacom-btn" data-retry-connections>重新读取</button></div>`:"",f=H=>[t.projects.find(de=>de.id===H.projectId)?.name,t.buildings.find(de=>de.id===H.buildingId)?.name,t.floors.find(de=>de.id===H.floorId)?.name].filter(Boolean).join(" / "),p=H=>a(Ql(H,s.level==="floor"?t.floors.find(de=>de.id===H.floorId)?.name:void 0)),h=e.connSearch.trim().toLowerCase(),g=r.filter(H=>(e.connStatusFilter==="all"||(e.connStatusFilter==="attention"?Vo(H):e.connStatusFilter===H.status))&&[H.name,H.protocol,H.endpoint,f(H)].some(de=>de.toLowerCase().includes(h))),C=r.filter(Vo),v=g.find(H=>H.id===e.expandedConnId),I=[...e.buildingDevicesByFloor.values()].flat(),c=ii(n,o.manageConnections,"接入服务尚未提供编辑能力"),E=ii(n,e.canDiagnose,"诊断服务尚未接通"),T=H=>{const de=Ar(H,I);return de.length?de.map(F=>`<div class="pacom-setting-row"><div><strong>${a(F.pointName)}</strong><div>${a(F.deviceName)} · ${a(F.value)} · ${a(F.lastSeen||"暂无采样时间")}${F.quality==="delayed"?" · 过期":""}</div></div>${F.deviceId?`<button class="pacom-btn" data-conn-jump-dev="${a(F.deviceId)}" data-conn-jump-floor="${a(I.find(te=>te.id===F.deviceId)?.floorId??"")}">定位设备</button>`:""}</div>`).join(""):'<p class="pacom-row-sub">尚无点位映射</p>'},Y=H=>`<div class="dep-conn-ops"><button type="button" class="pacom-btn" data-ping-conn="${a(H.id)}" ${E}>测通</button><button class="pacom-btn" data-toggle-conn-row-menu="${a(H.id)}" aria-label="更多通道操作" aria-expanded="${e.connMenuOpenId===H.id}">更多</button>${e.connMenuOpenId===H.id?`<div class="dep-conn-actions"><button class="pacom-btn" data-copy-endpoint="${a(H.id)}" data-endpoint-val="${a(H.endpoint)}">复制端点</button><button class="pacom-btn" data-edit-conn="${a(H.id)}" ${c}>编辑</button><button class="pacom-btn" data-del-conn="${a(H.id)}" ${c}>删除</button></div>`:""}</div>`,ne=H=>`<span class="pacom-badge ${To[H.status]?.cls}">${To[H.status]?.label??"未知"}</span>`,se=H=>r.reduce((de,F)=>de+F[H],0),Se=`<div class="pacom-table-wrap dep-conn-table-wrap"><table class="pacom-table"><thead><tr><th>通道</th><th>协议</th><th>端点</th><th>登记点数</th><th>状态</th><th>操作</th></tr></thead><tbody>${g.map(H=>`<tr><td><strong>${p(H)}</strong>${s.level!=="floor"?`<small>${a(f(H))}</small>`:""}</td><td>${a(H.protocol.toUpperCase())}</td><td>${a(H.endpoint)}</td><td>${H.collectedPoints} 采集 / ${H.calculatedPoints} 计算</td><td>${ne(H)}</td><td><button class="pacom-btn" data-expand-conn="${a(H.id)}" aria-expanded="${v?.id===H.id}">点位</button>${Y(H)}</td></tr>${v?.id===H.id?`<tr class="pacom-table-detail-row"><td colspan="6">${T(H)}</td></tr>`:""}`).join("")}</tbody></table></div>`,xe=`<div class="dep-review-split"><div class="dep-connection-graph">${g.map(H=>{const de=I.find(F=>F.id===H.gatewayId);return`<div class="dep-channel-path" data-channel="${a(H.id)}" data-state="${a(H.status)}"><span class="dep-graph-node ${de?"":"is-unknown"}">${a(de?.name??"网关映射待建立")}</span><i></i><button class="dep-graph-node" data-select-topo-conn="${a(H.id)}" aria-pressed="${v?.id===H.id}"><strong>${p(H)}</strong><small>${a(H.protocol.toUpperCase())} · ${a(H.endpoint)}</small>${ne(H)}</button><i></i><span class="dep-graph-node ${H.pointMappings?.length?"":"is-unknown"}">${H.pointMappings?.length?`已映射 ${H.pointMappings.length} 个点位`:"点位映射待建立"}</span></div>`}).join("")}</div>${v?`<aside class="dep-review-detail"><button class="pacom-btn dep-close-detail" data-expand-conn="${a(v.id)}" aria-label="关闭通道详情">×</button><h3>${p(v)}</h3><p>${a(f(v))}</p><p>端点　${a(v.endpoint)}</p><p>最近心跳　${a(v.lastHeartbeatAt||"暂无记录")}</p>${T(v)}${Y(v)}${n?"":"<p>只读权限，可查看通道和点位。</p>"}</aside>`:""}</div>`;return`${m}<div class="dep-summary-strip"><span>通道连通 <b>${u?`${r.filter(H=>H.status==="connected").length} / ${r.length}`:"未知"}</b></span><span>登记采集点 <b>${u?se("collectedPoints"):"未知"}</b></span><span>登记计算点 <b>${u?se("calculatedPoints"):"未知"}</b></span></div>
    ${C.length?`<div class="dep-issue-line">${C.length} 条连接需检查 <button class="pacom-btn" data-inspect-connection="${a(C[0].id)}">查看异常连接</button></div>`:""}
    <div class="dep-review-toolbar">${Yo("接入视图","conn-view",[["list","清单"],["topology","拓扑"]],e.connViewMode)}<input class="pacom-input" type="search" data-conn-search placeholder="搜索通道或端点" aria-label="搜索通道或端点" value="${a(e.connSearch)}"><select class="pacom-select" data-conn-status-filter aria-label="通道状态">${["all","attention","connected","degraded","disconnected","pending"].map(H=>`<option value="${H}" ${e.connStatusFilter===H?"selected":""}>${H==="attention"?"异常（降级或断开）":To[H]?.label??"全部状态"}</option>`).join("")}</select></div>
    ${g.length?e.connViewMode==="list"?Se:xe:`<div class="pacom-empty-state">${u?y?"已读取的结果中没有匹配通道":"当前范围没有匹配通道":"通道列表暂时不可用"}</div>`}`}function vn(e){const t=e.viewScope;return Zo(e.tree,t).flatMap(o=>e.sortedBuildingFloors(o.id).slice().reverse()).filter(o=>e.session.scope.allowedFloorIds.includes(o.id)&&(t.level!=="floor"||o.id===t.floorId))}function li(e){const t=e.viewScope;return t.level==="all-projects"?"全部授权项目":[e.tree.projects.find(n=>n.id===t.projectId)?.name,t.level!=="project"&&e.tree.buildings.find(n=>n.id===t.buildingId)?.name,t.level==="floor"&&e.tree.floors.find(n=>n.id===t.floorId)?.name].filter(Boolean).join(" / ")}function Or(e){const{tree:t,caps:n}=e,o=e.canEdit&&!e.session.scope.allowedZoneIds?.length;if(t.projects.length===0)return Qa(o,n.spatial,"clipboard-check");const s=vn(e),r=q=>_a(t,q,e.viewScope.level==="all-projects"),i=e.buildingDeliveries.filter(q=>s.some(B=>B.id===q.floorId)),u=new Map(s.map(q=>[q.id,Bn(e,q.id)])),y=s.filter(q=>!u.get(q.id)?.deferred),m=s.length-y.length,f=y.filter(q=>!!q.plan).length,p=y.filter(q=>u.get(q.id)?.deviceLoadState==="loaded"),h=y.length-p.length,g=p.flatMap(q=>e.buildingDevicesByFloor.get(q.id)??[]),C=g.filter(q=>!!q.planPoint).length,v=g.filter(q=>q.connectivity==="online").length,I=g.filter(q=>q.physicalInstalled&&!!q.hardwareBinding).length,c=p.filter(q=>u.get(q.id)?.deviceCount),E=c.filter(q=>e.edgeSyncByFloor[q.id]?.lastSyncedAt&&!e.edgeSyncByFloor[q.id]?.dirty).length,T=c.filter(q=>!!u.get(q.id)?.fttRecord).length,Y=p.filter(q=>!u.get(q.id)?.deviceCount),ne=`${c.length} 层已有登记设备 · ${Y.length} 层待登记`,se=h?[p.length?`已读 ${p.length} 层中，${ne}`:"设备登记状态待核实",`${h} 层读取失败/无权`].join(" · "):ne,Se=new Map(s.map(q=>[q.id,sl(e,q.id,u.get(q.id))])),xe=y.filter(q=>Se.get(q.id)?.curDelivery?.status==="delivered").length,H=y.filter(q=>Se.get(q.id)?.curDelivery?.status==="frozen").length,de=y.filter(q=>u.get(q.id)?.readyForFormalFreeze&&!Se.get(q.id)?.curDelivery).length,F=[];de>0&&F.push(`待冻结 ${de} 层`),H>0&&F.push(`待签收 ${H} 层`),xe>0&&F.push(`已交付 ${xe} 层`);const te=e.acceptanceFilter,ue=te==="active"?c:te==="pending"?Y:s,me=[["底图",f,y.length,"层"],["设备标记",C,g.length,"台"],["现场核验",I,g.length,"台"],["设备在线",v,g.length,"台"],["边缘同步",E,c.length,"层"],["全层自检",T,c.length,"层"],["签收交付",xe,y.length,"层"]],he=c.flatMap(q=>(e.buildingDevicesByFloor.get(q.id)??[]).flatMap(B=>{const X=B.planPoint?!B.hardwareBinding||!B.physicalInstalled?"待绑定或复核":B.connectivity!=="online"?"待恢复连接":"":"待标记";return X?[{floor:q,device:B,problem:X}]:[]})),_e=c.find(q=>!Se.get(q.id)?.curDelivery)??c.find(q=>Se.get(q.id)?.curDelivery?.status==="frozen")??y[0],re=()=>{if(!_e)return"";const q=a(_e.id),B=(We,Je)=>`<div class="dep-issue-line"><span>下一步 · ${a(r(_e.id))}</span><button class="pacom-btn pacom-btn--primary" ${Je}>${a(We)}</button></div>`,X=u.get(_e.id),ee=Se.get(_e.id)?.curDelivery;if(X.deviceLoadState!=="loaded")return X.deviceLoadState==="forbidden"?'<p class="pacom-row-sub">当前账号无权读取设备，请联系项目管理员。</p>':B("重新读取设备",'data-refresh-dep="1"');if(ee?.status==="delivered")return"";if(ee)return B("查看交付快照",`data-open-snapshot="${a(ee.batch.id)}"`);if(!o)return"";if(!X.hasPlan||X.blockers.some(We=>We.includes("边界")||We.includes("轮廓")))return B("查看楼层配置",`data-matrix-nav="project_config" data-matrix-floor="${q}"`);if(X.planAlert)return B("核对换图点位",`data-matrix-nav="device_marking" data-matrix-floor="${q}"`);const Ce=he.find(We=>We.floor.id===_e.id);return Ce?B(`处理 ${Ce.device.name}`,`data-matrix-nav="device_marking" data-matrix-floor="${q}" data-matrix-device="${a(Ce.device.id)}"`):X.deviceCount?X.syncDirty?B("检查边缘同步",`data-matrix-nav="device_network" data-matrix-floor="${q}"`):!X.fttRecord&&e.canDiagnose?B("执行全层自检",`data-floor-ftt="${q}"`):X.readyForFormalFreeze?B("冻结本层基线",`data-open-freeze-floor="${q}"`):"":B("登记设备",`data-matrix-nav="device_marking" data-matrix-floor="${q}"`)},ge=e.batchFttResult&&s.some(q=>q.id===e.batchFttResult?.floorId)&&!e.planChangeAlerts[e.batchFttResult.floorId]&&!e.edgeSyncByFloor[e.batchFttResult.floorId]?.dirty&&(e.batchFttResult.failed>0||e.floorFttRecords[e.batchFttResult.floorId])?e.batchFttResult:null;return`
    <div class="dep-review-toolbar"><span class="dep-range-summary">${new Set(s.map(q=>q.buildingId)).size} 栋楼宇 · ${s.length} 个楼层</span>${Yo("配置进度视图","progress-view",[["checks","配置进度"],["history","交付与签收"]],e.progressView)}</div>
    ${e.progressView==="checks"?`
    <div class="dep-progress-card"><h3>本期部署进度</h3><p class="pacom-row-sub">本期纳入 ${y.length} 层 · 暂缓 ${m} 层 · ${se}</p>
    <div class="dep-progress-steps">${me.map(([q,B,X,ee])=>{const Ce=h>0&&q!=="底图",We=Ce?p.length&&X&&q!=="签收交付"?`已读 ${B} / ${X} ${ee} · 部分楼层未读取`:"数据未读全":X?`${B} / ${X} ${ee}`:"不适用";return`<div><span>${q}</span><strong>${We}</strong>${X&&!Ce?`<progress aria-label="${q}" value="${B}" max="${X}"></progress>`:""}</div>`}).join("")}</div>
    </div>
    ${e.viewScope.level==="floor"?re():""}
    ${he.length?`<section class="dep-section-card"><h3>待处理设备 <span class="pacom-row-sub">${he.length} 台</span></h3>${he.map(({floor:q,device:B,problem:X})=>`<button class="dep-blocker-row" data-matrix-nav="device_marking" data-matrix-floor="${a(q.id)}" data-matrix-device="${a(B.id)}"><strong>${a(B.name)}</strong><span>${a(r(q.id))} · ${X}</span>${De("chevron-right",14)}</button>`).join("")}</section>`:""}
    ${ge?`<div class="pacom-banner ${ge.failed===0?"pacom-banner--ok":"pacom-banner--critical"}">
            <div class="pacom-banner-text">
              <span class="pacom-banner-title">最近全层自检（${e.isDemoMode?"演示模拟回读":"FTT"} ｜ ${a(ge.floorName)} ｜ ${ge.ranAt}）</span>
              <span class="pacom-banner-sub">通过 ${ge.passed}/${ge.total} 台${ge.failedNames.length?` ｜ 异常：${a(ge.failedNames.join("、"))}`:e.isDemoMode?" ｜ 演示环境验证通过，允许正式冻结":" ｜ 已完成状态回读与安全复位"}</span>
            </div>
            <button type="button" class="pacom-drawer-close" data-dismiss-ftt="1" aria-label="关闭自检提示">${De("x",14)}</button>
          </div>`:""}

    <section class="pacom-section">
      <div class="pacom-section-head">
        <div>
          <h2 class="pacom-section-title">楼层部署明细</h2>
          <span class="pacom-row-sub">${F.length>0?`当前验收进展：${F.join(" ｜ ")} ｜ `:""}选择楼层对应工序可继续配置。</span>
        </div>
        <div class="pacom-tabs" role="tablist" aria-label="验收楼层筛选">
          ${[["all","全部楼层",s.length],["active","已登记设备",c.length],["pending","待登记设备",Y.length]].map(([q,B,X])=>{const ee=q==="all"||!h?X:p.length?`已读 ${X}`:"待核实";return`<button type="button" class="pacom-tab" role="tab" aria-selected="${te===q}" id="dep-accept-tab-${q}" aria-controls="dep-accept-floor-panel" data-acc-filter="${q}">${B} ${ee}</button>`}).join("")}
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
                  ${ue.length===0?`<tr><td colspan="7"><div class="pacom-empty-state" style="padding:32px 16px;">${h&&te!=="all"?"<strong>已读范围内暂无匹配楼层</strong><span>切换至全部楼层可查看尚未核实的记录。</span>":"<strong>当前筛选无楼层</strong><span>可切换至全部楼层，或在项目配置中添加楼宇和楼层。</span>"}</div></td></tr>`:ue.map(q=>{const B=e.buildingDevicesByFloor.get(q.id)??[],X=t.zones.filter(K=>K.floorId===q.id),ee=u.get(q.id),Ce=B.some(K=>K.connectivity!=="online"&&!Xa(K)),We=Ce?"device_list":"device_network",Je=Se.get(q.id),J=Je.curDelivery,be=e.buildingDeliveries.find(K=>K.floorId===q.id&&K.status!=="draft"),ye=Je.label,le=Je.cls,Z=n.deferredFloors&&!J;return`
                              <tr style="${ee.deferred?"opacity:0.65;":""}">
                                <td>
                                  <div class="dep-matrix-floor-head">
                                    <strong>${a(r(q.id))}</strong>
                                    <span class="pacom-row-sub">${q.areaSqm?`${q.areaSqm} m²`:"待补面积"}</span>
                                  </div>
                                  ${Je.currentVersionTag?`<div class="pacom-row-sub dep-nowrap">${a(Je.currentVersionTag)}</div>`:be?`<div class="pacom-row-sub dep-nowrap">历史 ${a(be.versionTag)}</div>`:""}
                                </td>
                                <td>
                                  <button type="button" class="dep-matrix-btn" data-matrix-nav="project_config" data-matrix-floor="${a(q.id)}">
                                    <span class="pacom-dot ${ee.planAlert?"pacom-dot--warning":ee.hasPlan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                    <span>${ee.planAlert?"换图待核对":ee.hasPlan?`已传图 ｜ ${X.length} 区`:"待传底图"}</span>
                                  </button>
                                </td>
                                <td>
                                  ${ee.deviceLoadState!=="loaded"?`<span class="pacom-row-sub" style="color:var(--pacom-status-critical);">${ee.deviceLoadState==="forbidden"?"无权查看":"读取失败"}</span>`:`<button type="button" class="dep-matrix-btn" data-matrix-nav="device_marking" data-matrix-floor="${a(q.id)}">
                                        <span class="pacom-dot ${B.length>0&&ee.placedCount===B.length&&!ee.planAlert?"pacom-dot--online":B.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${B.length>0?`${ee.placedCount}/${B.length}`:o?"登记设备":"暂无设备"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  ${ee.deviceLoadState!=="loaded"?'<span class="pacom-row-sub">—</span>':`<button type="button" class="dep-matrix-btn" ${B.length?"":"disabled"} data-matrix-nav="${We}" data-matrix-floor="${a(q.id)}" ${Ce?'data-matrix-offline="1"':""}>
                                        <span class="pacom-dot ${B.length>0&&ee.onlineCount===B.length?"pacom-dot--online":B.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${B.length>0?`${ee.onlineCount}/${B.length}`:"—"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  ${ee.deviceLoadState!=="loaded"?'<span class="pacom-row-sub">—</span>':`<button type="button" class="dep-matrix-btn" ${B.length?"":"disabled"} data-matrix-nav="device_list" data-matrix-floor="${a(q.id)}">
                                        <span class="pacom-dot ${B.length>0&&ee.boundVerifiedCount===B.length?"pacom-dot--online":B.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${B.length>0?`${ee.boundVerifiedCount}/${B.length}`:"—"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  <span class="pacom-badge ${le}" title="${a(ee.blockers.join("；"))}">${ye}</span>
                                </td>
                                <td>
                                  <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                    ${Z?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-toggle-defer-floor="${a(q.id)}" data-defer-next="${ee.deferred?"0":"1"}" ${o?"":'disabled title="当前角色为只读权限"'}>${ee.deferred?"恢复纳入":"暂缓本期"}</button>`:""}
                                    ${!ee.deferred&&B.length>0?`
                                        <button type="button" class="pacom-btn pacom-btn--sm" data-floor-ftt="${a(q.id)}" ${!o||!e.canDiagnose||ee.blockers.some(K=>!K.includes("FTT"))?`disabled title="${a(ee.blockers.filter(K=>!K.includes("FTT")).join("、")||"当前无法执行自检")}"`:""}>自检</button>
                                        ${J?.status==="delivered"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${a(J.batch.id)}">查看交付</button>`:J?.status==="frozen"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${a(J.batch.id)}">${Ka(e,J.batch).canSignOff&&n.signOffDelivery?"去签收":"查看快照"}</button>`:`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-freeze-floor="${a(q.id)}" ${o?"":'disabled title="当前角色为只读权限"'}>${ee.readyForFormalFreeze?"冻结":"留档"}</button>`}`:""}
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
          ${$n("冻结、留档与签收说明","存在待补项时仅可保存「阶段留档」；本期楼层完成底图、点位、绑定、连通、同步及逐台自检后可生成「已冻结」正式基线；正式基线可查看逐设备不可变快照并由接收方执行「签收交付（已交付）」。")}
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
              ${i.length===0?'<tr><td colspan="6"><div class="pacom-empty-state" style="padding:28px 16px;"><strong>当前范围暂无交付冻结或阶段留档记录</strong><span>完成设备核验与全层自检后，可从配置进度冻结当前楼层。</span></div></td></tr>':i.map(q=>{const B=r(q.floorId),X=Ka(e,q),ee=e.deliverySnapshotMetaMap[q.id];return`
                          <tr style="${X.superseded?"opacity:0.72;":""}">
                            <td>
                              <div style="font-weight:450;">${a(q.versionTag)}</div>

                            </td>
                            <td>${a(B)}</td>
                            <td><strong>${q.verifiedCount}</strong> / ${q.deviceCount} 台</td>
                            <td>
                              <div>${a(q.frozenBy)}${X.isRejected&&ee?.rejectedBy?` → ${a(ee.rejectedBy)}退回`:""}</div>
                              <div class="pacom-row-sub">${a(q.note??"—")}</div>
                            </td>
                            <td><span class="pacom-badge ${X.badgeCls}">${X.badgeLabel}</span><div class="pacom-row-sub">${X.actionLabel} · ${a(X.validityLabel)}</div>${q.status==="frozen"&&(X.missingEvidence||X.superseded)?"<strong>历史冻结 · 当前不可签收</strong>":""}</td>
                            <td>
                              <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                ${X.canSignOff&&n.signOffDelivery?`<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" data-open-snapshot="${a(q.id)}">去签收</button>`:`<button type="button" class="pacom-btn pacom-btn--sm" data-open-snapshot="${a(q.id)}">${q.status==="delivered"?"查看交付":"查看快照"}</button>`}
                              </div>
                            </td>
                          </tr>`}).join("")}
            </tbody>
          </table>
        </div>
      </div>
    </section>`}
  `}function ri(e,t){if(!(t instanceof HTMLElement)||!e.contains(t))return;const n=[...t.attributes].find(s=>s.name==="name"||s.name.startsWith("data-"))??[...t.attributes].find(s=>["id","aria-label","type"].includes(s.name));if(!n)return;const o=`${t.localName}[${CSS.escape(n.name)}="${CSS.escape(n.value)}"]`;return{selector:o,index:[...e.querySelectorAll(o)].indexOf(t)}}function ms(e,t){const n=t&&e.querySelectorAll(t.selector)[t.index];return!n||n.matches(":disabled")||!n.getClientRects().length?!1:(n.focus({preventScroll:!0}),n===document.activeElement)}function Nr(e){const t=new Map,n=()=>[...e.querySelectorAll("dialog[data-modal-scrim], dialog[data-lightbox-scrim]")],o=s=>s?.getAttribute("aria-label")??"";return function(){const r=n().filter(g=>g.open),i=r.at(-1),u=document.activeElement,y=ri(i??e,u),m=u?.closest('[role="tab"]')?.closest('[role="tablist"]')?.getAttribute("aria-label"),f=u?.closest("[popover]")?.id,p=f?e.querySelector(`[popovertarget="${CSS.escape(f)}"]`):u?.closest('[role="menu"]')?.closest(".dep-l2-more-wrap")?.querySelector("[data-toggle-l2-more]"),h=ri(e,p??null);return function(){if(!e.isConnected)return;const C=n(),v=C.at(-1),I=i&&!C.some(E=>o(E)===o(i)),c=I?t.get(o(i)):void 0;for(const E of r)C.some(T=>o(T)===o(E))||t.delete(o(E));v&&!r.some(E=>o(E)===o(v))&&t.set(o(v),h??y);for(const E of C)r.some(T=>o(T)===o(E))&&E.setAttribute("data-redrawn",""),E.showModal();if(v){if(I&&ms(v,c)||o(v)===o(i)&&ms(v,y))return;(v.querySelector('[autofocus], input:not(:disabled):not([type="hidden"]):not([type="file"]):not([type="checkbox"]):not([type="radio"]), select:not(:disabled), textarea:not(:disabled)')??v.querySelector("button:not(:disabled)"))?.focus({preventScroll:!0})}else I?ms(e,c)||(e.querySelector("[data-open-new-proj]:not(:disabled)")??e.querySelector("[data-project-config-heading]")??e.querySelector('.pacom-unified-item[aria-current="true"]'))?.focus({preventScroll:!0}):m&&e.querySelector(`[role="tablist"][aria-label="${CSS.escape(m)}"]`)?.querySelector('[role="tab"][aria-selected="true"]')?.focus({preventScroll:!0})}}}function Ur(e,t){const n=[...t.querySelectorAll("dialog:modal")].at(-1);if(!n||e.key!=="Tab")return;const o=[...n.querySelectorAll("button, input, select, textarea, a[href], summary, [tabindex]")].filter(i=>i.tabIndex>=0&&!i.matches(":disabled")&&i.getClientRects().length&&getComputedStyle(i).visibility==="visible"),s=o[0],r=o.at(-1);(!n.contains(document.activeElement)||document.activeElement===(e.shiftKey?s:r))&&(e.preventDefault(),(e.shiftKey?r:s)?.focus())}function Tn(e,t){return e==="roof"?{kind:e,level:Ot.roofLevel,name:"RF"}:e==="below"?{kind:e,level:-t,name:`B${t}`}:{kind:e,level:t,name:`${t}F`}}function ci(e){if(e==="RF")return Tn("roof",Ot.roofLevel);const t=/^(\d+)F$/.exec(e),n=/^B(\d+)$/.exec(e),o=t??n;if(!o)return null;const s=Number(o[1]),r=t?"above":"below";return!Number.isSafeInteger(s)||s<1||s>Ot[r]?null:Tn(r,s)}function Ho(e){if(e.floorMode!=="whole"&&e.floorMode!=="selected")return{ok:!1,field:"floorMode",error:"请选择整栋或指定楼层。"};const t=[];if(e.floorMode==="whole"){const n=e.above.trim(),o=e.below.trim();if(!/^\d+$/.test(n)||Number(n)>Ot.above)return{ok:!1,field:"above",error:`地上层数请填写 0–${Ot.above} 的整数；仅管理地下楼层时填 0。`};if(o&&(!/^\d+$/.test(o)||Number(o)>Ot.below))return{ok:!1,field:"below",error:`地下层数请填写 0–${Ot.below} 的整数，未填写表示无地下楼层。`};for(let s=1;s<=Number(n);s+=1)t.push(Tn("above",s));for(let s=1;s<=Number(o);s+=1)t.push(Tn("below",s));if(e.hasRoof&&t.push(Tn("roof",Ot.roofLevel)),!t.length)return{ok:!1,field:"above",error:"请至少设置一个地上、地下或屋顶楼层。"}}else{const n=e.selectedFloors.normalize("NFKC").trim().toUpperCase();if(!n)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"};if(n.length>4096)return{ok:!1,field:"selectedFloors",error:"楼层输入过长，请缩短后重试。"};const s=n.replace(/\s*[-~～—–至]\s*/g,"-").split(/[\s,，、;；]+/).filter(Boolean);if(s.length>Ot.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${Ot.total} 个楼层。`};const r=new Set;for(const i of s){const u=i.split("-"),y=ci(u[0]??""),m=u.length===2?ci(u[1]??""):null;if(!y||u.length>2||u.length===2&&(!m||y.kind!==m.kind||y.kind==="roof"))return{ok:!1,field:"selectedFloors",error:`“${i}”不是有效楼层。支持 1F–${Ot.above}F、B1–B${Ot.below}、RF；范围请使用同类楼层，如 7F-9F。`};const f=[];if(m){const p=Math.min(Math.abs(y.level),Math.abs(m.level)),h=Math.max(Math.abs(y.level),Math.abs(m.level));for(let g=p;g<=h;g+=1)f.push(Tn(y.kind,g))}else f.push(y);for(const p of f){if(r.has(p.name))return{ok:!1,field:"selectedFloors",error:`楼层 ${p.name} 重复，请删除重复项或重叠范围。`};r.add(p.name),t.push(p)}if(t.length>Ot.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${Ot.total} 个楼层。`}}if(!t.length)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"}}return t.sort((n,o)=>n.level-o.level),{ok:!0,floors:t,aboveFloors:Math.max(0,...t.filter(n=>n.kind==="above").map(n=>n.level)),belowFloors:Math.max(0,...t.filter(n=>n.kind==="below").map(n=>-n.level)),hasRoof:t.some(n=>n.kind==="roof")}}function Ra(e){return e?`<div class="dep-modal-error" role="alert">${a(e)}</div>`:""}function fs(e,t,n,o){const s=e==="project",r=s?"项目封面图":"楼宇外观 / 白模图",i=s?"项目封面预览":"楼宇外观预览",u=s?t?"projCoverUpload":"newProjCover":t?"bldImgUpload":"newBldImg",y=t?s?"更换封面":"替换图片":n?"更换":"上传";return`<div class="dep-object-image">
    <div class="dep-object-image-preview dep-object-image-preview--${e}" data-object-preview>
      ${n?`<img src="${a(n)}" alt="${i}" />`:De(s?"building-2":"layers",20)}
    </div>
    <div class="dep-object-image-copy"><strong>${r}${t?"":"（选填）"}</strong><div class="pacom-row-sub">支持 JPG / PNG / WebP</div></div>
    <label class="pacom-btn pacom-btn--sm"><span data-image-caption>${y}</span>
      <input name="${u}" type="file" accept="image/jpeg,image/png,image/webp" class="dep-file-input" data-object-image="${e}" aria-label="${y}，${r}" ${o?"":"disabled"} />
    </label>
  </div>`}function Vr(e=!1){return`<p class="pacom-row-sub" data-coordinate-error hidden>请成对填写有效的经度和纬度，或将两项同时清空。</p>
    <label class="dep-coordinate-check" hidden><input type="checkbox" name="pConfirmLocation" ${e?"checked":""} /><span></span></label>`}function di(e,t){const n=e==="proj"?"项目":"楼宇";return`<section class="dep-object-danger" aria-label="危险操作">
    <div><strong class="dep-field-label">危险操作</strong><p id="dep-delete-reason-${e}" class="pacom-row-sub" data-delete-reason role="status" tabindex="-1"></p></div>
    <div><button type="button" class="pacom-btn" data-retry-object-inventory hidden>重新核查</button>
    <button type="button" class="pacom-btn pacom-btn--danger" data-delete-${e}="${a(t)}" aria-describedby="dep-delete-reason-${e}" disabled>删除${n}</button></div>
  </section>`}function dl(e){if(!e.floorMode)return'<span class="pacom-row-sub">选择管理范围后，预览将创建的楼层。</span>';const t=Ho(e);return t.ok?`<span class="dep-field-label">将创建 ${t.floors.length} 个楼层</span>
    <div class="pacom-row-sub" style="overflow-wrap:anywhere; max-height:112px; overflow-y:auto;">${a(t.floors.map(n=>n.name).join("、"))}</div>`:`<span class="pacom-row-sub">${a(t.error)}</span>`}const pi=new WeakSet;function Hr(e){if(!e.matches("[data-create-bld]")||pi.has(e))return;pi.add(e);const t=s=>e.querySelector(`[name="${s}"]`)?.value??"",n=()=>{const s=e.querySelector('[name="bFloorMode"]:checked')?.value,r=s==="whole"||s==="selected"?s:"",i=e.dataset.floorPlanReadonly==="true",u={floorMode:r,above:t("bAbove"),below:t("bBelow"),hasRoof:e.querySelector('[name="bRoof"]')?.checked??!1,selectedFloors:t("bSelectedFloors")};e.querySelectorAll("[data-project-floor-panel]").forEach(p=>{const h=p.dataset.projectFloorPanel===r;p.hidden=!h,p.querySelectorAll("input").forEach(g=>{g.disabled=i||!h,g.required=h&&(g.name==="bAbove"||g.name==="bSelectedFloors"),g.removeAttribute("aria-invalid")})});const y=Ho(u);if(!y.ok&&r){const p={floorMode:"bFloorMode",above:"bAbove",below:"bBelow",selectedFloors:"bSelectedFloors"}[y.field];e.querySelector(`[name="${p}"]`)?.setAttribute("aria-invalid","true")}const m=e.querySelector("[data-project-floor-preview]"),f=dl(u);m&&m.innerHTML!==f&&(m.innerHTML=f)},o=s=>{s.target instanceof HTMLInputElement&&s.target.matches("[data-project-floor-input]")&&n()};e.addEventListener("input",o),e.addEventListener("change",o),n()}function Wr(e){const{tree:t,canEdit:n,caps:o}=e,s=[];let r="";const i=t.projects.find(m=>m.id===e.activeProjectId)??t.projects[0]??null,u=t.buildings.find(m=>m.id===e.activeBuildingId)??(i?t.buildings.find(m=>m.projectId===i.id):null)??null;if(e.showNewProjectModal&&e.registration&&s.push(_r(e.registration,e.organizationName??e.session.orgName??"")),e.showEditProjectModal&&i){const m=e.projFormDraft;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="编辑项目">
        <form class="dep-modal-card dep-object-form" data-save-project="${a(i.id)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">编辑项目：${a(i.name)}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${De("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            <div class="dep-modal-error" data-object-error role="alert">${a(e.modalError)}</div>
            ${fs("project",!0,m?.imageUrl??i.imageUrl,n&&o.spatial)}
            <div class="dep-param-grid">
              <label class="dep-field"><span class="dep-field-label">项目名称</span><input class="pacom-input" name="pName" value="${a(m?.name??i.name)}" required ${n?"":"disabled"} /></label>
              <label class="dep-field"><span class="dep-field-label">项目类型</span><select class="pacom-select" name="pType">${wa(Ni,m?.projectType??i.projectType??"","选择主要用途")}</select></label>
              <label class="dep-field"><span class="dep-field-label">省级地区</span><select class="pacom-select" name="pProvince">${wa(Object.keys(yn),m?.province??i.province??"","省级地区")}</select></label>
              <label class="dep-field"><span class="dep-field-label">所在城市</span><select class="pacom-select" name="pCity" ${!n||!(m?.province??i.province)?"disabled":""}>${wa(yn[m?.province??i.province??""]??[],m?.city??i.city??"","城市")}</select></label>
              <label class="dep-field" style="grid-column:span 2;"><span class="dep-field-label">详细地址</span><input class="pacom-input" name="pAddr" value="${a(m?.address??i.address??"")}" ${n?"":"disabled"} /></label>
              <label class="dep-field"><span class="dep-field-label">经度 (Lng)</span><input class="pacom-input" name="pLng" type="number" step="any" min="-180" max="180" value="${a(m?m.lng:i.location?.lng??"")}" ${n?"":"disabled"} /></label>
              <label class="dep-field"><span class="dep-field-label">纬度 (Lat)</span><input class="pacom-input" name="pLat" type="number" step="any" min="-90" max="90" value="${a(m?m.lat:i.location?.lat??"")}" ${n?"":"disabled"} /></label>
            </div>
            ${i.location?"":`<label class="dep-field" data-manual-crs hidden><span class="dep-field-label">手工坐标来源</span><select class="pacom-select" name="pCrs">${wa(["CGCS2000","WGS84","GCJ02"],m?.crs??"","选择原始坐标系")}</select></label>`}
            ${Vr(m?.confirmed)}
            <label class="dep-field"><span class="dep-field-label">项目时区</span><select name="pTimezone" class="pacom-select">${wa(Vi,m?.timezone??i.timezone,void 0,Cs)}</select></label>
            <label class="dep-field"><span class="dep-field-label">项目说明</span><textarea class="pacom-input dep-edit-description" name="pDescription" rows="3">${a(m?.description??i.description??"")}</textarea></label>
            ${di("proj",i.id)}
          </div>
          <div class="dep-modal-foot">
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" disabled>保存更改</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(e.showNewBuildingModal&&i){const m=e.bldFormDraft,f={floorMode:m?.floorMode??"",above:m?.above??"",below:m?.below??"",hasRoof:m?.hasRoof??!1,selectedFloors:m?.selectedFloors??""},p=n&&o.createBuilding,h=p?"":"disabled",g=p&&f.floorMode==="whole"?"":"disabled",C=p&&f.floorMode==="selected"?"":"disabled";s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新建楼宇">
        <form class="dep-modal-card dep-object-form" data-create-bld="${a(i.id)}" data-floor-plan-readonly="${!p}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新建楼宇（${a(i.name)}）</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${De("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            <div class="dep-modal-error" data-object-error role="alert">${a(e.modalError)}</div>
            ${fs("building",!1,m?.imageUrl,p)}
            <div class="dep-param-grid">
              <label class="dep-field"><span class="dep-field-label">楼宇名称</span><input class="pacom-input" name="bName" placeholder="如：G栋" value="${a(m?.name??"")}" required ${h} /></label>
              <label class="dep-field"><span class="dep-field-label">总建筑面积（m²，选填）</span><input class="pacom-input" name="bArea" type="number" min="0.1" step="0.1" placeholder="填写实际建筑面积" value="${a(m?.area??"")}" ${h} /></label>
            </div>
            <fieldset style="border:0; margin:0; padding:0; min-width:0;">
              <legend class="dep-field-label" style="padding:0; margin-bottom:10px;">管理范围</legend>
              <div style="display:flex; align-items:center; gap:24px; flex-wrap:wrap; font-size:14px;">
                <label style="display:inline-flex; align-items:center; gap:8px; cursor:pointer;"><input type="radio" name="bFloorMode" value="whole" data-project-floor-input="1" ${f.floorMode==="whole"?"checked":""} required ${h} />整栋</label>
                <label style="display:inline-flex; align-items:center; gap:8px; cursor:pointer;"><input type="radio" name="bFloorMode" value="selected" data-project-floor-input="1" ${f.floorMode==="selected"?"checked":""} required ${h} />指定楼层</label>
              </div>
            </fieldset>
            <div data-project-floor-panel="whole" ${f.floorMode==="whole"?"":"hidden"}>
              <div class="dep-param-grid">
                <label class="dep-field"><span class="dep-field-label">地上层数</span><input class="pacom-input" name="bAbove" type="number" min="0" max="${Ot.above}" step="1" placeholder="填写实际层数" value="${a(f.above)}" data-project-floor-input="1" aria-describedby="new-building-floor-preview" ${f.floorMode==="whole"?"required":""} ${g} /></label>
                <label class="dep-field"><span class="dep-field-label">地下层数（选填）</span><input class="pacom-input" name="bBelow" type="number" min="0" max="${Ot.below}" step="1" placeholder="留空表示无地下楼层" value="${a(f.below)}" data-project-floor-input="1" aria-describedby="new-building-floor-preview" ${g} /></label>
              </div>
              <label style="display:inline-flex; align-items:center; gap:8px; margin-top:12px; font-size:14px; cursor:pointer;"><input type="checkbox" name="bRoof" data-project-floor-input="1" ${f.hasRoof?"checked":""} ${g} />包含屋顶层（RF）</label>
            </div>
            <div data-project-floor-panel="selected" ${f.floorMode==="selected"?"":"hidden"}>
              <label class="dep-field"><span class="dep-field-label">管理楼层</span><input class="pacom-input" name="bSelectedFloors" value="${a(f.selectedFloors)}" placeholder="如：7F、9F 或 B1、7F-9F、RF" maxlength="4096" data-project-floor-input="1" aria-describedby="new-building-floor-format new-building-floor-preview" ${f.floorMode==="selected"?"required":""} ${C} /></label>
              <span id="new-building-floor-format" class="pacom-row-sub">可只填一层；多个楼层用顿号或逗号分隔，连续楼层可写为 7F-9F。</span>
            </div>
            <div id="new-building-floor-preview" data-project-floor-preview="1" role="status" aria-live="polite" aria-atomic="true" style="display:grid; gap:4px;">${dl(f)}</div>
            <label class="dep-field"><span class="dep-field-label">地上标准层面积（m²，选填）</span><input class="pacom-input" name="bStdFloorArea" type="number" min="0.1" step="0.1" placeholder="仅预填本次创建的地上楼层" value="${a(m?.stdFloorArea??"")}" ${h} /></label>
          </div>
          <div class="dep-modal-foot">
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" data-project-floor-submit="1" disabled>创建楼宇</button>
            </div>
          </div>
        </form>
      </dialog>`)}const y=e.editingBuildingId?t.buildings.find(m=>m.id===e.editingBuildingId)??null:null;if(y){const m=e.bldFormDraft,f=e.sortedBuildingFloors(y.id),p=y.managedFloorMode==="selected",h=Ko(y,f);s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="编辑楼宇">
        <form class="dep-modal-card dep-object-form" data-save-building="${a(y.id)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">编辑楼宇：${a(y.name)}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${De("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            <div class="dep-modal-error" data-object-error role="alert">${a(e.modalError)}</div>
            ${fs("building",!0,m?.imageUrl??y.imageUrl,n&&o.spatial)}
            <div class="dep-param-grid">
              <label class="dep-field"><span class="dep-field-label">楼宇名称</span><input class="pacom-input" name="bName" value="${a(m?.name??y.name)}" required ${n?"":"disabled"} /></label>
              <label class="dep-field"><span class="dep-field-label">总建筑面积 (m²)</span><input class="pacom-input" name="bArea" type="number" min="0" step="any" value="${a(m?.area??y.areaSqm??"")}" placeholder="选填" ${n?"":"disabled"} /></label>
              ${p?"":`
                <label class="dep-field"><span class="dep-field-label">规划地上层数</span><input class="pacom-input" name="bAbove" type="number" min="0" max="${Ot.above}" value="${a(m?.above??y.aboveFloors)}" ${n?"":"disabled"} /></label>
                <label class="dep-field"><span class="dep-field-label">规划地下层数</span><input class="pacom-input" name="bBelow" type="number" min="0" max="${Ot.below}" value="${a(m?.below??y.belowFloors)}" ${n?"":"disabled"} /></label>
              `}
            </div>
            <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap;">
              ${p?'<span class="pacom-row-sub">指定楼层由本栋楼层清单维护。</span>':`<label style="display:inline-flex; align-items:center; gap:8px; font-size:14px; cursor:pointer;"><input type="checkbox" name="bRoof" ${m?.hasRoof??y.hasRoof?"checked":""} ${n?"":"disabled"} />含屋面层 (RF)</label>`}
              ${h.length>0?`<span class="pacom-row-sub">已建 ${f.length} 个楼层，待补齐 ${h.length} 层。</span>`:`<span class="pacom-row-sub">已建 ${f.length} 个楼层</span>`}
            </div>
            ${di("building",y.id)}
          </div>
          <div class="dep-modal-foot">
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" disabled>保存更改</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(e.showNewFloorModal&&u){const m=e.floorFormDraft;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新增楼层">
        <form class="dep-modal-card dep-modal-card--sm" data-create-floor="${a(u.id)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新增楼层（${a(u.name)}）</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${De("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Ra(e.modalError)}
            <div class="dep-param-grid">
              <label class="dep-field"><span class="dep-field-label">楼层名称</span><input class="pacom-input" name="fName" placeholder="如：23F / B1 / RF" value="${a(m?.name??"")}" required /></label>
              <label class="dep-field"><span class="dep-field-label">建筑面积 (m²)</span><input class="pacom-input" name="fArea" type="number" step="0.1" placeholder="选填" value="${a(m?.area??"")}" /></label>
            </div>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!n||!o.spatial?"disabled":""}>确认新增</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(e.showBatchModal&&u){const m=e.sortedBuildingFloors(u.id),{counts:f,duplicates:p,missing:h,ready:g}=Oi(e.pendingBatchUploads,m),C=f.size,v=p.size>0,I=Array.from(f.keys()).filter(c=>!!m.find(E=>E.id===c)?.plan).length;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="批量导入平面底图">
        <div class="dep-modal-card dep-modal-card--wide">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">批量导入楼层图</h3><span class="pacom-row-sub">${a(e.tree.projects.find(c=>c.id===u.projectId)?.name??"")} / ${a(u.name)}</span>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${De("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Ra(e.modalError)}
            <div class="dep-upload-drop" data-batch-dropzone="${a(u.id)}" style="padding:22px; flex-direction:column; align-items:center; text-align:center; gap:8px; ${e.batchDropActive?"border-color:var(--pacom-accent-solid); background:var(--pacom-accent-soft);":""}">
              <strong style="font-size:14px; font-weight:450;">拖拽多张平面图到此区域，或点击选择文件</strong>
              <span class="pacom-row-sub">自动识别 01F、02F平面、首层、屋面、RF、地下室B1 等中英文文件名，支持手动调整目标楼层</span>
              <label class="pacom-btn" style="cursor:${!n||!o.spatial?"not-allowed":"pointer"}; margin-top:4px; opacity:${!n||!o.spatial?"0.45":"1"};">
                <span>选择多张图片</span>
                <input type="file" name="batchFloorPlans" accept="image/*" multiple data-batch-upload-floors="${a(u.id)}" class="dep-file-input" aria-label="选择多张楼层图" ${e.batchBusy||!n||!o.spatial?"disabled":""} />
              </label>
            </div>
            ${v?`<div class="pacom-banner pacom-banner--critical" style="padding:10px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">检测到 ${p.size} 个目标楼层被多张文件重复匹配</span>
                       <span class="pacom-banner-sub">每个楼层仅允许导入 1 张底图，请移除重复项或指定其他楼层后再导入。</span>
                     </div>
                   </div>`:I>0?`<div class="pacom-banner" style="padding:10px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">其中 ${I} 个目标楼层已有底图，导入后将升级底图版本</span>
                         <span class="pacom-banner-sub">已关联设备的楼层将保留硬件绑定并标记「换图待核对」。</span>
                       </div>
                     </div>`:""}
            ${e.pendingBatchUploads.length>0?`<div style="display:flex; flex-direction:column; gap:8px;">
                    <div class="pacom-row-sub" role="status">已匹配 ${C} 层 · 待选 ${h} 张 · 重复 ${p.size} 层</div>
                    <div style="display:grid; grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:8px;">
                      ${e.pendingBatchUploads.map(c=>{const E=!!(c.matchedFloorId&&p.has(c.matchedFloorId)),T=c.matchedFloorId?!!m.find(Y=>Y.id===c.matchedFloorId)?.plan:!1;return`
                          <div class="pacom-receipt-item" style="padding:8px 10px; gap:8px; ${E?"box-shadow:inset 0 0 0 1px var(--pacom-status-critical);":""}">
                            <div style="min-width:0; flex:1;">
                              <div style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:14px;" title="${a(c.file.name)}">${a(c.file.name)}</div>
                              ${E?'<span class="pacom-row-sub" style="color:var(--pacom-status-critical);">目标层重复，请改选或移除</span>':T?'<span class="pacom-row-sub">将覆盖已有底图</span>':c.matchedFloorId?"新底图":"待选目标楼层"}
                            </div>
                            <select class="pacom-select" name="overrideFloor_${a(c.id)}" style="width:104px; flex:none;" ${e.batchBusy?"disabled":""} data-batch-override-floor="${a(c.id)}" aria-label="指定目标楼层">
                              <option value="">未分配</option>
                              ${m.map(Y=>`<option value="${a(Y.id)}" ${c.matchedFloorId===Y.id?"selected":""}>${a(Y.name)}</option>`).join("")}
                            </select>
                            <button type="button" class="pacom-btn pacom-btn--ghost" data-remove-batch-file="${a(c.id)}" ${e.batchBusy?"disabled":""}>移除</button>
                            ${c.error?`<span role="alert">${a(c.error)}</span>`:""}
                          </div>`}).join("")}
                    </div>
                  </div>`:""}
          </div>
          <div class="dep-modal-foot">
            <span aria-live="polite">${e.batchBusy?"正在导入…":e.batchCompleted.map(a).join("、")}</span><button type="button" class="pacom-btn pacom-btn--ghost" data-cancel-batch-upload="1" ${e.batchBusy||e.pendingBatchUploads.length===0?"disabled":""}>清空已选</button>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="button" class="pacom-btn pacom-btn--primary" data-confirm-batch-upload="1" ${!g||e.batchBusy||!n||!o.spatial?"disabled":""}>确认导入（${C} 层）</button>
            </div>
          </div>
        </div>
      </dialog>`)}if(e.copyZoneSourceFloorId&&u){const m=t.floors.find(p=>p.id===e.copyZoneSourceFloorId),f=e.sortedBuildingFloors(u.id).filter(p=>p.id!==e.copyZoneSourceFloorId);m&&f.length>0&&s.push(`
        <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="复用功能区至其他楼层">
          <div class="dep-modal-card">
            <div class="dep-modal-head">
              <h3 class="dep-modal-title">复用 ${a(m.name)} 功能区至其他楼层</h3>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${De("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${Ra(e.modalError)}
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                <span class="pacom-row-sub">复用名称和类型，目标层需单独绘制轮廓。已选 ${e.copyTargetFloorIds.size} 层。</span>
                <div style="display:flex; gap:6px;">
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="empty">空白地上层</button>
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="above">全部地上层</button>
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="clear">清空</button>
                </div>
              </div>
              <div style="display:flex; flex-wrap:wrap; gap:8px;">
                ${f.map(p=>{const h=e.copyTargetFloorIds.has(p.id),g=t.zones.filter(C=>C.floorId===p.id).length;return`
                      <label class="pacom-btn pacom-btn--sm" style="cursor:pointer; ${h?"box-shadow:0 0 0 1.5px var(--pacom-accent-solid);":""}">
                        <input type="checkbox" name="copyFloor_${a(p.id)}" data-copy-target-floor="${a(p.id)}" ${h?"checked":""} style="margin:0;" />
                        <span>${a(p.name)}${g>0?` (${g}区)`:""}</span>
                      </label>`}).join("")}
              </div>
            </div>
            <div class="dep-modal-foot">
              <span></span>
              <div style="display:flex; gap:8px;">
                <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
                <button type="button" class="pacom-btn pacom-btn--primary" data-confirm-copy-zones="${a(m.id)}" ${e.copyTargetFloorIds.size===0||!n||!o.spatial?"disabled":""}>确认复制（${e.copyTargetFloorIds.size} 层）</button>
              </div>
            </div>
          </div>
        </dialog>`)}if(e.showNewDevModal){const m=t.zones.filter(f=>f.floorId===e.activeFloorId);s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新增设备">
        <form class="dep-modal-card" data-create-dev="1">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新增设备</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${De("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Ra(e.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">设备名称</span>
              <input class="pacom-input" name="devName" placeholder="如：703 会议室三控面板" required />
            </label>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">设备类型</span>
                <select class="pacom-select" name="devPreset">${xs.map(f=>`<option value="${f.key}">${f.label}</option>`).join("")}</select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">所属功能区</span>
                <select class="pacom-select" name="devZone">
                  <option value="">暂不分配</option>
                  ${m.map(f=>`<option value="${a(f.id)}">${a(f.name)}</option>`).join("")}
                </select>
              </label>
            </div>
            <span class="pacom-row-sub">新增设备初始为「待入网 ｜ 未标记」状态，创建后将引导点图落点并完成硬件绑定。</span>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!n||!o.createDevice?"disabled":""}>确认新增</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(e.groupModal){const m=e.groupModal.mode==="edit"&&e.groupModal.groupId?e.groups.find(E=>E.id===e.groupModal.groupId)??null:null,f=e.groupModal.track,p=Is[f],h=p.includes(e.groupModal.draftType)?e.groupModal.draftType:p[0],g=new Set(e.groupModal.draftMemberIds),C=f==="mesh_auto"?e.floorDevices.filter(E=>E.category==="gateway"):[],v=new Set(C.map(E=>E.id));f==="mesh_auto"&&v.forEach(E=>g.add(E));const I=f==="mesh_auto"?e.floorDevices.filter(E=>Xa(E)&&E.category!=="gateway"):e.floorDevices,c=f==="mesh_auto"&&h.includes("灯")&&!I.some(E=>E.category==="lighting"&&g.has(E.id));s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${m?"编辑设备分组":"新建设备分组"}">
        <form class="dep-modal-card" data-save-group="${a(m?.id??"")}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${m?"编辑设备分组":"新建设备分组"}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${De("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Ra(e.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">分组名称</span>
              <input class="pacom-input" name="gName" data-group-draft-name="1" placeholder="如：7F 西侧办公区联动组" value="${a(e.groupModal.draftName)}" required />
            </label>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">运行模式</span>
                <select class="pacom-select" name="gTrack" data-group-modal-track="1">
                  <option value="mesh_auto" ${f==="mesh_auto"?"selected":""}>端侧 Mesh 自治组</option>
                  <option value="cloud_biz" ${f==="cloud_biz"?"selected":""}>云端业务分组</option>
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">分组类别</span>
                <select class="pacom-select" name="gType" data-group-draft-type="1">
                  ${p.map(E=>`<option value="${E}" ${h===E?"selected":""}>${E}</option>`).join("")}
                </select>
              </label>
            </div>
            ${f==="mesh_auto"?`<div class="pacom-receipt-item" style="padding:8px 12px;">
                     <span style="font-size:13px;">
                       <strong>基础设施网关</strong>
                       <span class="pacom-row-sub"> ｜ ${C.length>0?a(C.map(E=>E.name).join("、")):"本层暂未登记边缘网关"}</span>
                     </span>
                     <span class="pacom-badge pacom-badge--accent">自动同步</span>
                     ${C.map(E=>`<input type="hidden" name="gMemberIds" value="${a(E.id)}" />`).join("")}
                   </div>`:""}
            ${c?`<div class="pacom-banner" style="padding:9px 12px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title" style="font-size:13px;">当前未勾选照明执行设备（驱动器 / 开关面板）</span>
                       <span class="pacom-banner-sub">灯光联动组至少需勾选 1 台照明执行端才可创建；可点击下方「一键勾选本层照明与传感」。</span>
                     </div>
                   </div>`:""}
            <div class="dep-field">
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                <span class="dep-field-label">
                  <span>选择末端成员（可选 ${I.length} 台）</span>
                  ${$n("分组成员规则","端侧蓝牙 Mesh 自治组会自动将边缘网关纳入同步基础设施，此处只需勾选末端传感与执行设备；云端业务分组可自由混选本层所有设备。")}
                </span>
                ${f==="mesh_auto"&&I.some(E=>E.category==="lighting"||E.category==="sensor")?'<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-group-select-ls="1">一键勾选本层照明与传感</button>':""}
              </div>
              <div class="dep-check-list">
                ${I.length===0?'<div class="pacom-row-sub" style="padding:12px; text-align:center;">本层暂无可选末端设备，请先在「设备标记」或「设备列表」中新增设备。</div>':I.map(E=>{const T=g.has(E.id);return`
                            <label class="dep-check-item">
                              <span style="display:inline-flex; align-items:center; gap:8px; min-width:0;">
                                <input type="checkbox" name="gMemberIds" data-group-draft-member="1" value="${a(E.id)}" ${T?"checked":""} />
                                <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${a(E.name)}</span>
                              </span>
                              <span class="pacom-badge pacom-badge--neutral">${so[E.category]}</span>
                            </label>`}).join("")}
              </div>
            </div>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!n||!o.deviceGroups?"disabled":""}>${m?"保存分组":"创建分组"}</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(e.connModal){const m=e.connModal.mode==="edit"&&e.connModal.connectionId?e.connections.find(c=>c.id===e.connModal.connectionId)??null:null,f=e.connFormDraft,p=m?.projectId??f?.projectId??"",h=t.buildings.filter(c=>c.projectId===p),g=f?.buildingId??m?.buildingId??"",C=g?e.sortedBuildingFloors(g):[],v=f?.floorId??m?.floorId??"",I=f?.protocol??m?.protocol??"bacnet_ip";s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${m?"编辑接入通道":"新增接入通道"}">
        <form class="dep-modal-card" data-save-conn="${a(m?.id??"")}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${m?"编辑接入通道":"新增子系统接入通道"}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${De("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Ra(e.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">所属项目</span>
              ${m||e.viewScope.level!=="all-projects"?`<strong>${a(t.projects.find(c=>c.id===p)?.name??"")}</strong>`:`<select class="pacom-select" name="cProject" data-conn-project required><option value="">选择项目</option>${t.projects.map(c=>`<option value="${a(c.id)}" ${c.id===p?"selected":""}>${a(c.name)}</option>`).join("")}</select>`}
            </label>
            <label class="dep-field">
              <span class="dep-field-label">通道名称</span>
              <input class="pacom-input" name="cName" placeholder="如：E栋 8F 中央空调网关" value="${a(f?.name??m?.name??"")}" required />
            </label>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">服务楼宇</span>
                <select class="pacom-select" name="cBuilding" data-conn-bld-select="1">
                  <option value="">全项目通用</option>
                  ${h.map(c=>`<option value="${a(c.id)}" ${g===c.id?"selected":""}>${a(c.name)}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">服务楼层</span>
                <select class="pacom-select" name="cFloor" ${g?"":"disabled"}>
                  <option value="">${g?"整栋 / 不限楼层":"全项目不限楼层"}</option>
                  ${C.map(c=>`<option value="${a(c.id)}" ${v===c.id?"selected":""}>${a(c.name)}</option>`).join("")}
                </select>
              </label>
            </div>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">协议类型</span>
                <select class="pacom-select" name="cProto">
                  ${[["bacnet_ip","空调 / BACnet IP"],["modbus_tcp","电表 / Modbus TCP"],["modbus_rtu","RS485 / Modbus RTU"],["dali","照明 / DALI-2"],["mqtt","空气质量 / MQTT"],["knx","楼宇总线 / KNX"]].map(([c,E])=>`<option value="${c}" ${I===c?"selected":""}>${E}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">网关端点</span>
                <input class="pacom-input" name="cEndpoint" placeholder="如：10.7.8.20:47808" value="${a(f?.endpoint??m?.endpoint??"")}" required />
              </label>
            </div>
            <span class="pacom-row-sub">提交时将自动检测同项目局域网端点冲突并按已绑定同协议设备统计采集点位。</span>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!n||!o.manageConnections?"disabled":""}>${m?"保存通道":"校验并接入"}</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(e.showFreezeModal){const f=t.floors.find(E=>E.id===e.freezeTargetFloorId&&e.session.scope.allowedFloorIds.includes(E.id))?.id??"",p=t.floors.find(E=>E.id===f),h=f?Bn(e,f):null,g=f&&!h?.deferred?qs(e,f):null,C=!h||h.deviceCount===0,v=!!h?.deferred,I=!!g,c=!!h?.readyForFormalFreeze&&!I;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="交付冻结与阶段留档">
        <form class="dep-modal-card" data-confirm-freeze="${a(f)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${c?"正式交付冻结":"交付冻结与阶段留档"}</span>
              ${$n("正式冻结与阶段留档区别","仅当底图、点位标记、绑定复核、在线入网、边缘同步及最新全层自检（FTT）全部通过时，才允许生成「正式冻结」基线；参数或配置变更后必须重新同步并重测；存在待补项时仅支持保存「阶段留档（草稿）」。")}
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${De("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Ra(e.modalError)}
            <div class="dep-field"><span class="dep-field-label">目标楼层</span><strong>${a(_a(t,f,!0))}</strong></div>
            ${v?`<div class="pacom-banner" style="padding:12px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">${a(p?.name??"")} 当前标为「本期不纳入」</span>
                       <span class="pacom-banner-sub">暂缓楼层不参与本期交付冻结；如需纳入验收，请先在门控矩阵点击「恢复纳入」。</span>
                     </div>
                   </div>`:C?`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">本层尚无已登记设备（0 / 0）</span>
                         <span class="pacom-banner-sub">禁止为空楼层生成阶段留档或正式冻结快照，请先在「设备标记」添加并配置设备。</span>
                       </div>
                     </div>`:I&&g?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                         <div class="pacom-banner-text">
                           <span class="pacom-banner-title">${g.status==="delivered"?`当前基线已完成签收交付（${a(g.batch.versionTag)}）`:`当前基线已正式冻结待签收（${a(g.batch.versionTag)}）`}</span>
                           <span class="pacom-banner-sub">${g.status==="delivered"?"当前配置与图纸点位无新增变更，无需重复冻结；可直接点击下方「查看交付」追溯签收凭证。":"当前配置与图纸点位无新增变更，无需重复冻结；可直接点击下方「去签收」完成接收方签收。"}</span>
                         </div>
                       </div>`:c?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">${a(p?.name??"")} 已满足全部正式交付冻结门槛</span>
                             <span class="pacom-banner-sub">${h.deviceCount} 台设备均已完成底图标记、硬件绑定与物理复核、在线入网、最新边缘同步及全层自检。</span>
                           </div>
                         </div>`:`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">尚未满足正式冻结门槛（不可正式冻结）</span>
                             <span class="pacom-banner-sub">阻止项：${a(h.blockers.join(" ｜ "))}。可先保存为「阶段留档」记录当前施工进度。</span>
                           </div>
                         </div>`}
            ${C||v||I?"":`<label class="dep-field">
                     <span class="dep-field-label">基线 / 留档备注</span>
                     <input class="pacom-input" name="freezeNote" placeholder="如：首期调试验收基线冻结" value="${a(e.freezeNoteDraft??(c?"全层自检通过，正式交付冻结":"阶段性施工留档（待补齐剩余门控项后正式冻结）"))}" />
                   </label>`}
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              ${I&&g?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-snapshot="${a(g.batch.id)}">${g.status==="delivered"?"查看交付":Ka(e,g.batch).canSignOff?"去签收":"查看快照"}</button>`:`
                    ${!C&&!v&&!c&&!e.session.scope.allowedZoneIds?.length&&o.stageSnapshot?`<button type="button" class="pacom-btn pacom-btn--primary" data-submit-stage-snapshot="${a(f)}" ${!n||e.writingSnapshot?"disabled":""}>保存阶段留档</button>`:""}
                    <button type="submit" class="pacom-btn ${c?"pacom-btn--primary":""}" ${!n||e.writingSnapshot||!c?'disabled title="需满足全部交付门控与最新自检后才可正式冻结"':""}>正式交付冻结</button>`}
            </div>
          </div>
        </form>
      </dialog>`)}if(e.snapshotDetailModal&&!e.snapshotDetailModal.meta){const{batch:m,error:f}=e.snapshotDetailModal;r=`<aside class="dep-evidence-dock" aria-label="交付证据"><div class="dep-evidence-card">
      <div class="dep-modal-head"><h3 class="dep-modal-title">${a(m.versionTag)}</h3><button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${De("x",16)}</button></div>
      <div class="dep-modal-body" role="status">${a(f||"正在读取交付证据…")}</div>
      <div class="dep-modal-foot">${f?'<button type="button" class="pacom-btn" data-retry-snapshot>重新读取</button>':""}</div>
    </div></aside>`}if(e.snapshotDetailModal?.meta){const{batch:m,meta:f}=e.snapshotDetailModal,p=Ka(e,m,f),h=f.snapshotSource==="legacy_missing";r=`
      <aside class="dep-evidence-dock" aria-label="交付基线快照与签收"><div class="dep-evidence-card">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${a(m.versionTag)}</span>
              <span class="pacom-badge ${p.badgeCls}">${p.badgeLabel}</span>
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${De("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Ra(e.modalError)}
            <p class="pacom-row-sub">${a(p.actionLabel)} · ${a(p.validityLabel)}</p><p class="pacom-row-sub">签收账号 ${a(f.signedOffAccountName??"尚无授权账号回执")}</p>
            <div class="dep-snapshot-grid">
              <div class="dep-snapshot-kv"><span>所属楼层</span><strong>${a(f.floorName)}</strong></div>
              <div class="dep-snapshot-kv"><span>底图版本</span><strong>${f.planVersion>0?`v${f.planVersion}`:"无底图"}</strong></div>
              <div class="dep-snapshot-kv"><span>边缘基线</span><strong>${f.edgeSyncVersion?`v${f.edgeSyncVersion}`:"未记录"}</strong></div>
              <div class="dep-snapshot-kv"><span>核验设备</span><strong>${m.verifiedCount} / ${m.deviceCount} 台</strong></div>
            </div>
            <div class="pacom-row-sub">
              冻结人：${a(m.frozenBy)} ｜ 时间：${a(m.frozenAt.replace("T"," ").slice(0,19))}${f.fttPassedAt?` ｜ 自检凭证：${a(f.fttPassedAt.replace("T"," ").slice(0,19))}`:""}
            </div>
            ${h?`<div class="pacom-banner" style="padding:10px 14px;">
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
                          ${f.devices.length===0?'<tr><td colspan="5" style="text-align:center; padding:16px;" class="pacom-row-sub">无设备快照明细</td></tr>':f.devices.map(g=>{const C=da(g.connectivity,g.bound),v=g.placed&&g.planX!==void 0&&g.planY!==void 0?`${Math.round(g.planX*100)}% / ${Math.round(g.planY*100)}%`:g.placed?"已标记":"未标记";return`
                                      <tr>
                                        <td>
                                          <strong>${a(g.name)}</strong>
                                          <div class="pacom-row-sub">${a(g.zoneLabel)}</div>
                                        </td>
                                        <td style="white-space:nowrap;"><span class="pacom-row-sub">${v}</span></td>
                                        <td>
                                          <div style="font-size:13px;">${g.bound?`${a((g.protocol??"").toUpperCase())} ${a(g.address??"")}`:"未绑定"}</div>
                                          <div class="pacom-row-sub">${a(g.gatewayName??"—")}${g.portOrChannel?` ｜ ${a(g.portOrChannel)}`:""}</div>
                                        </td>
                                        <td><span class="pacom-row-sub">${a(g.paramsSummary??"未记录参数")}</span><div>${g.diagnostic?`${g.diagnostic.mode==="demo"?"演示回读":"现场回读"} · ${a(g.diagnostic.recordedAt)} · ${a(g.diagnostic.requestId)}`:"无逐设备回执记录"}</div></td>
                                        <td style="white-space:nowrap;">
                                          <span class="pacom-badge ${g.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${g.physicalInstalled?"已复核":"待复核"}</span>
                                          <span class="pacom-badge ${C.cls}" style="margin-left:4px;">${C.label}</span>
                                        </td>
                                      </tr>`}).join("")}
                        </tbody>
                      </table>
                    </div>
                  </div>`}
            ${m.status==="delivered"?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">已完成正式签收交付（签收人：${a(f.signedOffBy??"未记录")}）</span>
                       <span class="pacom-banner-sub">${f.signedOffAt?`签收时间：${a(f.signedOffAt.replace("T"," ").slice(0,19))} ｜ `:""}${a(f.signOffNote??"验收通过，正式移交运维")}</span>
                     </div>
                   </div>`:p.superseded?`<div class="pacom-banner" style="padding:12px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">该冻结基线已过期，禁止签收旧版本</span>
                         <span class="pacom-banner-sub">现场设备配置、图纸、功能区、回路灯点或设备坐标已发生后续变更；请完成最新版本的核验与正式冻结后再执行签收。本历史快照仍可供查阅与导出。</span>
                       </div>
                     </div>`:p.missingEvidence?h?`<div class="pacom-row-sub">当前记录核验进度 ${m.verifiedCount}/${m.deviceCount} 且缺少冻结时刻完整逐设备证据，禁止直接签收或退回；请补齐现场核验与全层自检后重新冻结新版。</div>`:`<div class="pacom-banner" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">缺少原始逐设备证据或核验不完整，禁止直接签收</span>
                             <span class="pacom-banner-sub">当前记录核验进度 ${m.verifiedCount}/${m.deviceCount}，仅支持只读查阅与导出；请完成现场复核与全层自检后重新冻结新版。</span>
                           </div>
                         </div>`:p.canSignOff&&o.signOffDelivery?`<div style="display:flex; flex-direction:column; gap:10px;">
                           <form data-sign-off-delivery="${a(m.id)}" style="display:flex; flex-direction:column; gap:10px; padding:12px 14px; border-radius:12px; background:var(--pacom-surface-primary); box-shadow:inset 0 0 0 var(--hw) var(--pacom-border-subtle);">
                             <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
                               <strong style="font-size:14px; font-weight:500;">接收方签收确认（待签收 → 正式交付）</strong>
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
                           ${e.snapshotRejectOpen&&o.rejectDelivery?`<form data-confirm-reject-delivery="${a(m.id)}" style="display:flex; flex-direction:column; gap:10px; padding:12px 14px; border-radius:12px; background:var(--pacom-status-critical-soft); box-shadow:inset 0 0 0 var(--hw) rgba(217, 45, 32, 0.25);">
                                    <strong style="font-size:13px; font-weight:500; color:var(--pacom-status-critical);">退回整改确认（将作废当前待签基线并记录退回事件）</strong>
                                    <label class="dep-field">
                                      <span class="dep-field-label">具体退回原因（必填）</span>
                                      <input class="pacom-input" name="rejectReason" data-reject-reason-input="1" placeholder="请明确说明需整改项，如：702 会议室驱动器接线标识缺失" value="${a(e.snapshotRejectReason)}" required />
                                    </label>
                                    <div style="display:flex; justify-content:flex-end; gap:8px;">
                                      <button type="button" class="pacom-btn pacom-btn--sm" data-cancel-reject-form="1">取消</button>
                                      <button type="submit" class="pacom-btn pacom-btn--danger pacom-btn--sm">确认退回整改</button>
                                    </div>
                                  </form>`:""}
                         </div>`:p.isRejected?`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                             <div class="pacom-banner-text">
                               <span class="pacom-banner-title">已退回整改${f.rejectedBy?`（退回人：${a(f.rejectedBy)}）`:""}</span>
                               <span class="pacom-banner-sub">${f.rejectedAt?`时间：${a(f.rejectedAt.replace("T"," ").slice(0,19))} ｜ `:""}原因：${a(f.rejectReason??m.note??"需现场整改后重新冻结")}</span>
                             </div>
                           </div>`:`<span class="pacom-row-sub">${m.status==="frozen"?a(p.validityLabel+"。签收和退回需要完整楼层的接收权限。"):"阶段留档仅用于施工过程记录，需满足全部门控并正式冻结后才可签收交付。"}</span>`}
          </div>
          <div class="dep-modal-foot">
            <button type="button" class="pacom-btn" data-export-snapshot="${a(m.id)}">导出单批快照 CSV</button>
            <button type="button" class="pacom-btn" data-close-modals="1">关闭</button>
          </div>
        </div>
      </aside>`}if(e.planSwapReviewFloorId){const m=t.floors.find(C=>C.id===e.planSwapReviewFloorId),f=e.planChangeAlerts[e.planSwapReviewFloorId],h=(e.planSwapReviewFloorId===e.activeFloorId?e.floorDevices:e.buildingDevicesByFloor.get(e.planSwapReviewFloorId)??[]).filter(C=>!!C.planPoint),g=e.lightMarkers.filter(C=>C.floorId===e.planSwapReviewFloorId);if(m&&f){const C=wn(m),v=n&&e.session.scope.allowedFloorIds.includes(m.id)&&!e.session.scope.allowedZoneIds?.length,I=C?"先回到该层配置，复核管理边界后再确认点位。":v?"":"确认全层点位需要该楼层的完整部署权限。",c=[...h.map(E=>({name:E.name,point:E.planPoint})),...g.map(E=>({name:E.label,point:E}))];s.push(`
        <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="换图影响核对清单">
          <div class="dep-modal-card">
            <div class="dep-modal-head">
              <h3 class="dep-modal-title">换图影响核对（${a(m.name)} ｜ v${f.previousVersion} → v${f.currentVersion}）</h3>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${De("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              <div class="pacom-banner" style="padding:10px 12px;">
                <div class="pacom-banner-text">
                  <span class="pacom-banner-title">已保留全部硬件绑定与物理安装复核，需核对图纸落点是否偏移</span>
                  <span class="pacom-banner-sub">如有位移可直接在画布上拖拽设备点位微调；确认无误后仍须重新执行全层自检（FTT）方可冻结新版本。</span>
                </div>
              </div>
              <div class="pacom-row-sub">受影响已标记设备 ${h.length} 台 ｜ 关联回路灯点 ${g.length} 个</div>
              <div class="dep-check-list" style="max-height:200px;">
                ${c.length?c.map(({name:E,point:T})=>`<div class="dep-check-item">
                  <span>${a(E)}</span>
                  <span class="pacom-row-sub">${Math.round(T.x*100)}%, ${Math.round(T.y*100)}%</span>
                </div>`).join(""):'<div class="pacom-row-sub">本层尚无已标记的设备或灯点。</div>'}
              </div>
              ${I?`<p class="pacom-row-sub">${a(I)}</p>`:""}
            </div>
            <div class="dep-modal-foot">
              <button type="button" class="pacom-btn" data-close-modals="1">返回画布拖拽微调</button>
              <button type="button" class="pacom-btn pacom-btn--primary" data-clear-plan-alert="${a(m.id)}" ${I?"disabled":""}>确认点位核对无误</button>
            </div>
          </div>
        </dialog>`)}}if(e.confirmDialog){const m=e.confirmDialog;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${a(m.title)}">
        <div class="dep-modal-card dep-modal-card--sm">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${a(m.title)}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${De("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            <p style="margin:0; font-size:14px; line-height:22px; color:var(--pacom-text-body);">${a(m.body)}</p>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="button" class="pacom-btn ${m.danger?"pacom-btn--danger":"pacom-btn--primary"}" data-confirm-dialog-ok="1">${a(m.confirmLabel)}</button>
            </div>
          </div>
        </div>
      </dialog>`)}return e.lightboxPlan&&s.push(`
      <dialog class="dep-lightbox-scrim" data-lightbox-scrim="1" role="dialog" aria-modal="true" aria-label="${a(e.lightboxPlan.title)}">
        <div class="dep-lightbox-card">
          <div class="dep-lightbox-head">
            <strong style="font-size:16px; font-weight:500;">${a(e.lightboxPlan.title)}</strong>
            <button type="button" class="pacom-drawer-close" data-close-lightbox="1" aria-label="关闭预览">${De("x",16)}</button>
          </div>
          <div class="dep-lightbox-body">
            <img src="${a(e.lightboxPlan.imageUrl)}" alt="${a(e.lightboxPlan.title)}" />
          </div>
        </div>
      </dialog>`),{dialogs:s.join(""),evidenceDock:r}}const ui={pdf:["application/pdf"],jpg:["image/jpeg"],jpeg:["image/jpeg"],png:["image/png"],webp:["image/webp"],txt:["text/plain"],csv:["text/csv","text/plain","application/vnd.ms-excel"],xls:["application/vnd.ms-excel"],xlsx:["application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"],doc:["application/msword"],docx:["application/vnd.openxmlformats-officedocument.wordprocessingml.document"],dwg:["image/vnd.dwg","application/acad","application/x-acad","application/dwg","image/x-dwg"]},mi=4*1024*1024;function pl(e,t){const n=e.split(".").at(-1)?.toLowerCase()??"",o=Object.hasOwn(ui,n)?ui[n]:void 0;if(!o||t&&t!=="application/octet-stream"&&!o.includes(t.toLowerCase()))throw new Error("文件名或文件类型不受支持，请选择图片、工程图纸或文档。");return o[0]}async function ul(e,t){const n=e.getFloorDocContent?(await e.getFloorDocContent(t.id))?.fileUrl:e.mode==="demo"?t.fileUrl:"";if(!n||n.length>Math.ceil(mi/3)*4+170)throw new Error("附件内容不可用或超过 4 MB。");const o=n.indexOf(","),s=/^data:([\w.+/-]*);base64$/i.exec(n.slice(0,o));if(!s||o<0)throw new Error("附件内容格式无效。");const r=pl(t.name,s[1]??""),i=atob(n.slice(o+1));if(!i.length||i.length>mi)throw new Error("请选择非空且不超过 4 MB 的附件。");return{type:r,url:`data:${r};base64,${n.slice(o+1)}`,blob:new Blob([Uint8Array.from(i,u=>u.charCodeAt(0))],{type:r})}}function ml(e,t){const n=URL.createObjectURL(t),o=document.createElement("a");o.href=n,o.download=e,document.body.append(o);try{o.click()}finally{o.remove(),setTimeout(()=>URL.revokeObjectURL(n),1e3)}}function Ro(e,t,n,o,s,r){return!o||!n.canEditDeployment||!Oa(t,n,e)?"删除需要整个楼层的管理权限。":r?.state!=="loaded"||!s||s.some(i=>i.floorId!==e)?"整层设备清单尚未核实，请重新读取。":Fi(s)}function fi(e,t,n,o,s,r,i){const u=n.buildings.filter(c=>e==="project"?c.projectId===t:c.id===t),y=new Set(u.map(c=>c.id)),m=e==="project"?t:u[0]?.projectId,f=n.floors.filter(c=>y.has(c.buildingId)),p=s&&o.canEditDeployment&&m!==void 0&&n.projects.some(c=>c.id===m)&&o.allowedProjectIds.includes(m)&&u.every(c=>o.allowedBuildingIds.includes(c.id))&&f.every(c=>o.allowedFloorIds.includes(c.id))&&!o.allowedZoneIds?.length,h=new Map;for(const c of f){const E=r.get(c.id);p&&E&&i[c.id]?.state==="loaded"&&E.every(T=>T.floorId===c.id)&&h.set(c.id,E)}const g=new Map;let C=!1;function v(){if(!p)return{state:"blocked",reason:"删除需要整个对象的管理权限。"};if(!C&&g.size)return{state:"retry",reason:[...g.values()].some(T=>T==="forbidden")?"部分楼层的设备清单无权读取，暂时无法核实删除条件。":"楼层设备清单读取失败，暂时无法核实删除条件。"};if(h.size!==f.length)return{state:"checking",reason:"正在核对该对象的楼层设备清单…"};const c=Fi([...h.values()].flat());return{state:c?"blocked":"ready",reason:c}}async function I(c,E){if(C||!p)return;const T=f.filter(Y=>!h.has(Y.id));C=!0;try{for(let Y=0;Y<T.length&&E();Y+=4)await Promise.all(T.slice(Y,Y+4).map(async ne=>{try{const se=await c(ne.id);if(se.some(Se=>Se.floorId!==ne.id))throw new Error("设备清单与楼层不符");h.set(ne.id,se),g.delete(ne.id)}catch(se){g.set(ne.id,ca(se).status)}}))}finally{C=!1}}return{kind:e,id:t,status:v,readMissing:I}}function Zr(){let e=null,t=null;function n(){e&&(e.hasAttribute("data-dep-info")&&e.setAttribute("aria-expanded","false"),e.removeAttribute("aria-describedby"),e=null),t&&(t.remove(),t=null)}function o(y,m){const f=y.getBoundingClientRect(),p=m.getBoundingClientRect(),h=16,g=8;let C=f.left+f.width/2-p.width/2;C=Math.max(h,Math.min(window.innerWidth-p.width-h,C));let v=f.bottom+g;v+p.height+h>window.innerHeight&&(v=f.top-p.height-g),v=Math.max(h,Math.min(window.innerHeight-p.height-h,v)),y.hasAttribute("data-dep-hint")&&window.matchMedia("(min-width: 961px)").matches&&f.right+g+p.width<=window.innerWidth-h&&(C=f.right+g,v=Math.max(h,Math.min(window.innerHeight-p.height-h,f.top+(f.height-p.height)/2))),m.style.left=`${Math.round(C)}px`,m.style.top=`${Math.round(v)}px`}function s(y){const m=y.hasAttribute("data-dep-hint"),f=(y.dataset.depHint??y.dataset.depInfo)?.trim();if(!f)return;if(e===y){m||n();return}n(),e=y,m||y.setAttribute("aria-expanded","true");const p=document.createElement("div");p.className="pacom-info-popover",m&&(p.dataset.passive=""),p.setAttribute("role","tooltip"),p.textContent=f,p.id="dep-active-info",y.setAttribute("aria-describedby",p.id),(y.closest("dialog:modal")??document.body).appendChild(p),t=p,o(y,p)}const r=y=>{const m=y.target;t&&(t.contains(m)||e?.contains(m))||n()},i=y=>{y.key==="Escape"&&t&&(y.preventDefault(),y.stopImmediatePropagation(),e?.hasAttribute("data-dep-info")&&e.focus({preventScroll:!0}),n())},u=()=>{e&&t&&(document.body.contains(e)?o(e,t):n())};return document.addEventListener("click",r),document.addEventListener("keydown",i),window.addEventListener("resize",u),window.addEventListener("scroll",u,!0),{bind(y){e&&!document.body.contains(e)&&n(),y.querySelectorAll("[data-dep-hint]").forEach(m=>{m.addEventListener("pointerenter",f=>{f.pointerType!=="touch"&&s(m)}),m.addEventListener("focus",()=>{m.matches(":focus-visible")&&s(m)}),m.addEventListener("pointerleave",()=>{e===m&&!m.matches(":focus-visible")&&n()}),m.addEventListener("blur",()=>{e===m&&n()})}),y.querySelectorAll("[data-dep-info]").forEach(m=>{m.addEventListener("click",f=>{f.preventDefault(),f.stopPropagation(),s(m)})})},close:n,destroy(){n(),document.removeEventListener("click",r),document.removeEventListener("keydown",i),window.removeEventListener("resize",u),window.removeEventListener("scroll",u,!0)}}}const fl={lighting:{title:"人感与光感自治参数",help:"保存后需重新同步边缘配置并执行全层自检。",fields:[["offDelayMin","自动关灯延时 (分)",1,180],["restoreMin","恢复自动延时 (分)",1,180],["luxOn","开灯光感门限 (lx)",10,2e3],["luxOff","关灯光感门限 (lx)",10,2e3]]},hvac:{title:"暖通温控与保护参数",help:"设定温度安全边界与无人节能回退。",fields:[["coolMinC","制冷下限 (°C)",16,30,.5],["heatMaxC","制热上限 (°C)",16,32,.5],["unoccupiedDelayMin","无人节能延时 (分)",1,240],["minCycleMin","防频繁启停 (分)",1,30]]},gateway:{title:"网关离线自治与心跳策略",help:"配置断网期间的本地联动与边缘缓存。",fields:[["heartbeatSec","心跳周期 (秒)",5,300],["offlineHoldMin","断网自治保持 (分)",5,1440],["cacheFlushSec","边缘缓存刷新间隔 (秒)",10,600]]},meter:{title:"智能电表计量采集参数",help:"配置轮询周期、互感器变比与需量统计窗口。",fields:[["pollSec","采集轮询周期 (秒)",5,300],["ctRatio","CT 变比倍率",1,1e3],["demandWindowMin","需量滑窗周期 (分)",5,60]]}},Gr=new Set(Object.values(fl).flatMap(e=>e.fields.map(([t])=>t)));function Kr(e){if(e===null)return!0;if(!e||typeof e!="object"||Array.isArray(e))return!1;const t=Object.entries(e);return t.length>0&&t.every(([n,o])=>Gr.has(n)&&Number.isFinite(o))}function vl(e){return fl[e==="hvac"||e==="gateway"||e==="meter"?e:"lighting"]}function Yr(e,t){if(t.category==="sensor")return'<div class="dep-drawer-section"><p role="status">该类设备暂无可编辑自治参数。</p></div>';const n=e.deviceParams.get(t.id);if(!n||n.state==="error")return`<div class="dep-drawer-section"><p role="status">${a(n?.message??"尚未读取设备参数。")}</p>
      <button type="button" class="pacom-btn" data-retry-device-params>重新读取参数</button></div>`;const{title:o,help:s,fields:r}=vl(t.category),i=e.canEdit&&e.caps.deviceParams?"":"disabled";return`<form data-save-dev-params="${a(t.id)}" class="dep-drawer-section">
    <div><div class="dep-drawer-section-title">${o}</div><div class="pacom-row-sub">${n.values?s:"本设备尚未配置自治参数。"}</div></div>
    <div class="dep-param-grid">${r.map(([u,y,m,f,p],h)=>{const g=n.values?.[u];return`<label class="dep-field"${r.length===3&&h===2?' style="grid-column:span 2;"':""}><span class="dep-field-label">${y}</span>
        <input class="pacom-input" name="${u}" type="number" min="${m}" max="${f}" step="${p??1}" value="${Number.isFinite(g)?g:""}" ${i}></label>`}).join("")}</div>
    <button class="pacom-btn pacom-btn--primary" type="submit" disabled>保存设备参数</button>
  </form>`}function vi(e,t,n){if(t.category==="sensor")return null;const o={...n};let s=!1;for(const[r]of vl(t.category).fields){const i=e.elements.namedItem(r);if(!(!i||i.value===i.defaultValue)){if(!i.value.trim()||!i.validity.valid||!Number.isFinite(i.valueAsNumber))return null;i.valueAsNumber!==n?.[r]&&(o[r]=i.valueAsNumber,s=!0)}}return s?o:null}function js(e){return e.map(t=>`${t.x*1e3},${t.y*1e3}`).join(" ")}function As(e,t,n={}){const o=e.managementBoundary,s=[],r=[];o?.mode==="partial"&&s.push(`<polygon class="plan-management-line${wn(e)?" needs-review":""}" points="${js(o.vertices)}"><title>${a(o.areaName)}</title></polygon>`);for(const i of t){if(i.floorId!==e.id||!i.outline||i.id===n.omitId)continue;const u=n.selectedId===i.id,y=Rn(i,e),m=n.action==="filter-zone"&&u?"all":i.id,f=n.action?` data-${n.action}="${a(m)}"`:"",p=n.detail?.(i),h=a(i.name+(y?" · 待复核":"")+(p?` · ${p}`:""));if(s.push(`<polygon class="plan-zone-shape${u?" is-selected":""}${y?" needs-review":""}" data-zone-shape="${a(i.id)}" points="${js(i.outline.vertices)}"${f}><title>${h}</title></polygon>`),n.labels===!1)continue;const g=Tl(i.outline.vertices);if(!g)continue;const C=`left:${g.x*100}%;top:${g.y*100}%`;r.push(f?`<button type="button" class="plan-zone-label" style="${C}"${f} aria-pressed="${u}">${h}</button>`:`<span class="plan-zone-label" style="${C}">${h}</span>`)}return`<svg class="plan-area-layer" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">${s.join("")}</svg>${r.join("")}`}function io(e,t,n){return e?t?"":`disabled title="${a(n)}"`:'disabled title="当前角色为只读权限"'}function gl(e,t,n){const o=a(e);return`<button type="button" class="pacom-square-icon-btn" popovertarget="${o}" data-object-actions="${o}" aria-label="${a(t)}的更多操作">${De("more-horizontal",16)}</button>
    <div popover="auto" id="${o}" class="dep-action-popover" role="group" aria-label="${a(t)}的操作">${n}</div>`}function bl(e,t=!1){if(!e.drawerOpen||e.activeNav!=="device_marking"&&e.activeNav!=="device_list")return"";const n=e.floorDevices.find(C=>C.id===e.selectedId)??null;if(!n)return"";const{canEdit:o,caps:s}=e,r=e.meshRoles[n.id]??{proxy:!1,relay:!1,meshUuid:al(e.activeFloorId)},i=e.lightMarkers.filter(C=>C.deviceId===n.id),u=da(n.connectivity,!!n.hardwareBinding),y=io(o,s.lightMarkers,"待后端回路灯点接口对接"),m=io(o,s.meshRoles,"待后端蓝牙 Mesh 接口对接"),f=io(o,s.manageDevice,"待后端设备管理接口对接"),p=e.tree.zones.filter(C=>C.floorId===e.activeFloorId),h=e.floorDevices.filter(C=>C.category==="gateway"),g=e.bindingDraft&&e.bindingDraft.deviceId===n.id?e.bindingDraft:{deviceId:n.id,gatewayId:n.hardwareBinding?.gatewayId??(n.category==="gateway"?n.id:h[0]?.id??""),protocol:n.hardwareBinding?.protocol??ks[0],networkAddress:n.hardwareBinding?.networkAddress??"",portOrChannel:n.hardwareBinding?.portOrChannel??"",modbusUnitId:String(n.hardwareBinding?.modbusUnitId??""),physicalInstalled:n.physicalInstalled};return`
    <aside class="dep-docked-drawer ${t?"dep-docked-drawer--sticky":""}" aria-label="设备配置抽屉">
      <div class="pacom-drawer-head">
        <div style="min-width:0; flex:1;">
          <div class="dep-drawer-title-row">
            <h3 class="pacom-drawer-title">${a(n.name)}</h3>
            <span class="pacom-badge ${u.cls}">${u.label}</span>
          </div>
          <div class="pacom-row-sub" style="margin-top:3px;">
            ${a(e.getZoneLabel(n.logicalZoneId))} ｜ ${a(so[n.category])} ｜ v${n.version}
          </div>
        </div>
        <div style="display:inline-flex; align-items:center; gap:4px; flex-shrink:0;">
          <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-toggle-edit-dev-meta="1" ${f}>${e.editingDeviceMeta?"收起":"编辑"}</button>
          <button type="button" class="pacom-drawer-close" data-close-sel="1" aria-label="收起抽屉">${De("x",16)}</button>
        </div>
      </div>

      ${e.editingDeviceMeta?`
          <form data-save-dev-meta="${a(n.id)}" class="dep-drawer-section" style="padding:10px 12px; border-radius:10px; background:var(--pacom-surface-primary); box-shadow:inset 0 0 0 var(--hw) var(--pacom-border-subtle);">
            <label class="dep-field">
              <span class="dep-field-label">设备名称</span>
              <input class="pacom-input" name="editDevName" value="${a(n.name)}" required ${f} />
            </label>
            <label class="dep-field">
              <span class="dep-field-label">所属功能区</span>
              <select class="pacom-select" name="editDevZone" ${f}>
                <option value="">暂不分配</option>
                ${p.map(C=>`<option value="${a(C.id)}" ${n.logicalZoneId===C.id?"selected":""}>${a(C.name)}</option>`).join("")}
              </select>
            </label>
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
              <button type="button" class="pacom-btn pacom-btn--danger pacom-btn--sm" data-del-dev="${a(n.id)}" ${f}>删除设备</button>
              <div style="display:inline-flex; gap:6px;">
                <button type="button" class="pacom-btn pacom-btn--sm" data-toggle-edit-dev-meta="1">取消</button>
                <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${f}>保存</button>
              </div>
            </div>
          </form>`:""}

      <div style="display:flex; gap:6px; flex-wrap:wrap;">
        <button type="button" class="pacom-btn pacom-btn--sm" data-toggle-place="1" ${o?"":'disabled title="当前角色为只读权限"'}>${e.placingMode?"点击图纸落点中…":n.planPoint?"点图更新坐标":"点图标记坐标"}</button>
        <button type="button" class="pacom-btn pacom-btn--sm" data-ping-dev="${a(n.id)}" ${e.canEdit?"":'disabled title="需部署编辑权限"'}>定位闪灯</button>
        <button type="button" class="pacom-btn pacom-btn--sm" data-ftt-test="1" ${o?"":'disabled title="当前角色为只读权限"'}>单机自检</button>
      </div>

      <div class="pacom-tabs" role="tablist" aria-label="设备配置分页" style="align-self:flex-start;">
        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.drawerTab==="binding"}" id="dep-tab-binding" aria-controls="dep-device-panel" data-drawer-tab="binding">绑定与安装</button>
        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.drawerTab==="params"}" id="dep-tab-params" aria-controls="dep-device-panel" data-drawer-tab="params">自治参数</button>
      </div>

      <div class="dep-device-tab-panel" role="tabpanel" id="dep-device-panel" aria-labelledby="dep-tab-${e.drawerTab}">
      ${e.drawerTab==="binding"?`
          ${n.category==="lighting"?`
              <div class="dep-drawer-section">
                <div class="dep-drawer-section-head">
                  <span class="dep-drawer-section-title">回路可视化灯点（${i.length}）</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-add-light-marker="${a(n.id)}" ${y}>+ 添加灯点</button>
                </div>
                ${i.length===0?'<span class="pacom-row-sub">可切至画布「回路灯点」直接点图落点，或点右上角添加</span>':i.map(C=>`
                          <div class="pacom-receipt-item" style="padding:8px 10px;">
                            <span style="font-size:14px;"><strong>${a(C.channel)}</strong> ｜ ${a(C.label)}</span>
                            <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-del-light-marker="${a(C.id)}" ${y}>删除</button>
                          </div>`).join("")}
              </div>`:""}

          ${Xa(n)?`
              <div class="dep-drawer-section">
                <div class="dep-drawer-section-head">
                  <span class="dep-drawer-section-title">
                    <span>蓝牙 Mesh 节点角色</span>
                    ${$n("蓝牙 Mesh 角色说明","Proxy 代理建议每层启用 2–3 个供现场移动端接入；Relay 中继建议控制在总节点 10% 以内，面板默认关闭以避免广播风暴。")}
                  </span>
                  <code style="font-size:12px; color:var(--pacom-text-secondary);">${a(r.meshUuid)}</code>
                </div>
                <div class="dep-drawer-switch-row">
                  <span>Proxy 代理</span>
                  <button type="button" class="pacom-switch" role="switch" aria-checked="${r.proxy}" aria-label="切换 Proxy 代理" data-toggle-mesh-role="proxy" data-mesh-dev="${a(n.id)}" ${m}><span class="pacom-switch-thumb"></span></button>
                </div>
                <div class="dep-drawer-switch-row">
                  <span>Relay 中继</span>
                  <button type="button" class="pacom-switch" role="switch" aria-checked="${r.relay}" aria-label="切换 Relay 中继" data-toggle-mesh-role="relay" data-mesh-dev="${a(n.id)}" ${m}><span class="pacom-switch-thumb"></span></button>
                </div>
              </div>`:""}

          <form data-role="binding-form" class="dep-drawer-section">
            <span class="dep-drawer-section-title">硬件绑定与物理安装复核</span>
            ${n.category!=="gateway"?`
                <label class="dep-field">
                  <span class="dep-field-label">所属上游网关</span>
                  <select class="pacom-select" name="gatewayId" data-binding-field="gatewayId" ${o?"":"disabled"}>
                    ${h.length===0?'<option value="">本层暂未登记网关（请先添加边缘网关）</option>':`<option value="">请选择上游网关</option>${h.map(C=>`<option value="${a(C.id)}" ${g.gatewayId===C.id?"selected":""}>${a(C.name)}${C.connectivity==="offline"?"（离线）":""}</option>`).join("")}`}
                  </select>
                </label>`:`<input type="hidden" name="gatewayId" value="${a(n.id)}" />`}
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">通信协议</span>
                <select class="pacom-select" name="protocol" data-binding-field="protocol" ${o?"":"disabled"}>
                  ${ks.map(C=>`<option value="${C}" ${g.protocol===C?"selected":""}>${C.toUpperCase()}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">网络地址 / 主题</span>
                <input class="pacom-input" name="networkAddress" data-binding-field="networkAddress" placeholder="地址或主题" value="${a(g.networkAddress)}" ${o?"":"disabled"} />
              </label>
            </div>
            <label class="dep-field">
              <span class="dep-field-label">端口 / 回路</span>
              <input class="pacom-input" name="portOrChannel" data-binding-field="portOrChannel" placeholder="端口或回路" value="${a(g.portOrChannel)}" ${o?"":"disabled"} />
            </label>
            <label class="dep-field" data-modbus-unit ${g.protocol.startsWith("modbus_")?"":"hidden"}><span class="dep-field-label">Modbus 单元地址</span><input class="pacom-input" type="number" min="0" max="255" step="1" name="modbusUnitId" data-binding-field="modbusUnitId" placeholder="未登记" value="${a(g.modbusUnitId)}" ${o?"":"disabled"}></label>
            <div class="dep-drawer-switch-row">
              <span>现场物理安装已复核</span>
              <button type="button" class="pacom-switch" role="switch" aria-checked="${g.physicalInstalled}" aria-label="切换现场物理安装复核状态" data-toggle-phys="1" ${o?"":"disabled"}><span class="pacom-switch-thumb"></span></button>
            </div>
            <button class="pacom-btn pacom-btn--primary" type="submit" ${o?"":'disabled title="当前角色为只读权限"'}>保存绑定与复核（v${e.bindingDraftVersion??n.version}）</button>
            ${e.bindingDraftVersion!==void 0?'<button class="pacom-btn" type="button" data-discard-binding>舍弃草稿并载入当前绑定</button>':""}
          </form>`:Yr(e,n)}
      </div>
    </aside>
  `}function Xr(e){const{tree:t,canEdit:n,caps:o}=e;if(t.projects.length===0)return`
      <div class="dep-work-row--canvas">
        <main class="pacom-spatial-stage" style="flex:1; min-width:0; display:flex; align-items:center; justify-content:center; padding:24px;">
          <div style="max-width:480px; width:100%;">${Qa(n,o.spatial,"map-pin")}</div>
        </main>
      </div>`;const s=e.activeBuildingId?e.sortedBuildingFloors(e.activeBuildingId):[],r=s.find(c=>c.id===e.activeFloorId)??s[0],i=e.floorDevices,u=t.zones.filter(c=>c.floorId===e.activeFloorId),y=e.drawerOpen?i.find(c=>c.id===e.selectedId)??null:null,m=e.canvasSearch.trim().toLowerCase(),f=i.filter(c=>!(e.deviceFilter==="unverified"&&c.physicalInstalled||e.deviceFilter==="unplaced"&&c.planPoint||m&&!`${c.name} ${e.getZoneLabel(c.logicalZoneId)}`.toLowerCase().includes(m))),p=i.filter(c=>!c.planPoint).length,h=e.planChangeAlerts[e.activeFloorId]??null,g=i.find(c=>c.category==="lighting")??null,C=e.canvasBrush==="light_marker"&&y?.category==="lighting"&&n&&o.lightMarkers,v=!!r?.plan,I=io(n,o.spatial,"待后端空间建档接口对接");return`
    <div class="dep-work-row--canvas">
      <main class="pacom-spatial-stage" style="flex:1; min-width:0;">
        ${v?`
            <div class="pacom-hud-search-wrap dep-marking-search" data-open="${e.hudPoolOpen}">
              <button type="button" class="pacom-btn dep-open-compact-search" data-compact-search aria-label="搜索设备与打开设备池">${De("search",16)}</button>
              <div class="pacom-hud-bar" style="padding:0 6px 0 12px;">
                ${De("search",16)}
                <input class="pacom-hud-input" name="canvasSearch" data-dep-canvas-search placeholder="搜索本层设备或功能区…" value="${a(e.canvasSearch)}" aria-label="搜索本层设备" />
                <button type="button" class="pacom-hud-pill" style="${e.hudPoolOpen?"background:var(--pacom-selected-layer); color:var(--pacom-text-primary);":""}" data-toggle-hud-pool="1">设备池 ${i.length}${p>0?` ｜ 未标记 ${p}`:""}</button>
              </div>

              ${e.hudPoolOpen?`
                  <div class="pacom-hud-sheet">
                    <div class="pacom-hud-sheet-head">
                      <strong style="font-size:14px; font-weight:500;">${a(r?.name??"当前楼层")} 设备池（${f.length}）</strong>
                      <button type="button" class="pacom-drawer-close" data-close-hud-pool="1" aria-label="收起">${De("x",16)}</button>
                    </div>
                    <div class="pacom-pane-toolbar" style="padding:8px 10px;">
                      <div class="pacom-tabs" role="tablist" aria-label="设备池筛选">
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.deviceFilter==="all"}" data-dev-filter="all">全部 ${i.length}</button>
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.deviceFilter==="unverified"}" data-dev-filter="unverified">待复核 ${i.filter(c=>!c.physicalInstalled).length}</button>
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.deviceFilter==="unplaced"}" data-dev-filter="unplaced">未标记 ${i.filter(c=>!c.planPoint).length}</button>
                      </div>
                    </div>
                    <div class="pacom-list" style="padding:6px;">
                      ${f.length===0?'<div class="pacom-row-sub" style="padding:20px; text-align:center;">本层暂无匹配设备</div>':f.map(c=>`
                                <div class="pacom-row ${c.id===e.selectedId&&e.drawerOpen?"is-selected":""}" data-pick-dev="${a(c.id)}" style="padding:8px 10px;">
                                  <div style="min-width:0;">
                                    <div class="pacom-row-title" style="font-size:14px; font-weight:450;">${a(c.name)}</div>
                                    <div class="pacom-row-sub">${a(e.getZoneLabel(c.logicalZoneId))} ｜ ${c.physicalInstalled?"已复核":"待复核"}</div>
                                  </div>
                                  <span class="pacom-badge ${c.planPoint?"pacom-badge--online":"pacom-badge--warning"}">${c.planPoint?"已标记":"未标记"}</span>
                                </div>`).join("")}
                    </div>
                  </div>`:""}
            </div>`:""}

        ${e.canvasNotice?`<div class="dep-canvas-toast" role="status">
                 <span class="pacom-dot pacom-dot--online"></span>
                 <span>${a(e.canvasNotice)}</span>
                 <button type="button" class="pacom-drawer-close" style="width:22px; height:22px;" data-dismiss-canvas-notice="1" aria-label="关闭提示">${De("x",12)}</button>
               </div>`:""}

        ${e.placingMode&&y?`<div class="dep-canvas-mode-pill" role="status">
                 <span>正在定位「${a(y.name)}」，请点击平面图落点</span>
                 <button type="button" class="dep-canvas-mode-cancel" data-toggle-place="1">取消</button>
               </div>`:C?`<div class="dep-canvas-mode-pill" role="status">
                   <span>回路灯点模式：点击平面图为「${a(y.name)}」布置灯点</span>
                   <button type="button" class="dep-canvas-mode-cancel" data-brush="device">退出</button>
                 </div>`:e.canvasBrush==="light_marker"?`<div class="dep-canvas-mode-pill" role="status">
                     <span>回路灯点模式：请先选择一台照明回路设备</span>
                     ${g?`<button type="button" class="dep-canvas-mode-cancel" data-pick-dev="${a(g.id)}">选中 ${a(ni(g))}</button>`:""}
                   </div>`:h?`<div class="dep-canvas-mode-pill" role="status">
                       <span>底图已更新至 v${h.currentVersion}，请核对本层 ${i.filter(c=>c.planPoint).length} 个点位</span>
                       <button type="button" class="dep-canvas-mode-cancel" data-open-plan-swap-review="${a(e.activeFloorId)}">核对受影响点位</button>
                     </div>`:e.canvasBrush==="zone"&&r?.plan&&!u.some(c=>c.outline)?`<div class="dep-canvas-empty-hint" role="status"><span>本层尚无已绘制的功能区。</span>
                         <button type="button" class="pacom-btn" data-jump-floor-config="${a(r.id)}">前往楼层配置</button></div>`:r?.plan&&i.length===0?`<div class="dep-canvas-empty-hint" role="status">
                         <span>本层底图已就绪，点击右上角「+ 新增设备」即可开始标记</span>
                       </div>`:""}

        <div class="pacom-canvas-stage" data-role="dep-stage" style="cursor:${e.placingMode||C?"crosshair":"grab"};">
          ${r?.plan?`
              <div class="pacom-canvas-viewport" data-role="dep-viewport" style="transform: translate(${e.panX}px, ${e.panY}px) scale(${e.zoom});">
                <div class="pacom-plan-wrap" data-role="deploy-plan">
                  <img class="pacom-plan-img" src="${a(r.plan.imageUrl)}" alt="${a(r.name)} 平面底图" />
                  ${As(r,u,{labels:e.canvasBrush==="zone"})}
                  ${i.filter(c=>c.planPoint).map(c=>{const E=n&&e.canvasBrush==="device"&&!e.placingMode,T=c.connectivity==="online"&&!c.physicalInstalled?"pacom-dot--warning":da(c.connectivity,!!c.hardwareBinding).dot;return`
                        <button type="button" class="pacom-pin ${c.id===e.selectedId&&e.drawerOpen?"is-selected":""} ${c.connectivity==="offline"?"pacom-pin--offline":""} ${E?"is-draggable":""}"
                          style="left:${(c.planPoint.x*100).toFixed(2)}%; top:${(c.planPoint.y*100).toFixed(2)}%;"
                          data-pick-dev="${a(c.id)}" ${E?`data-drag-pin="${a(c.id)}"`:""}
                          title="${a(c.name)}${c.physicalInstalled?" ｜ 已复核":" ｜ 待复核"}${E?"（可直接拖拽调整坐标）":""}">
                          <span class="pacom-dot ${T}"></span>
                          <span>${a(ni(c))}</span>
                        </button>`}).join("")}
                  ${e.canvasBrush==="light_marker"?e.lightMarkers.filter(c=>i.some(E=>E.id===c.deviceId)).map(c=>`
                            <span class="dep-light-dot" style="left:${(c.x*100).toFixed(1)}%; top:${(c.y*100).toFixed(1)}%;" title="${a(c.label)}（${a(c.channel)}）">
                              ${De("sparkles",12)}<span>${a(c.label.slice(0,6))}</span>
                            </span>`).join(""):""}
                </div>
              </div>`:`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                  <div class="dep-empty-card" data-single-floor-drop="${a(e.activeFloorId)}" style="max-width:440px; width:100%;">
                    <div class="dep-empty-icon">${De("upload",20)}</div>
                    <strong class="dep-empty-title">${a(r?.name??"当前楼层")} 暂未上传 2D 平面底图</strong>
                    <span class="pacom-row-sub">${n&&o.spatial?"可直接将平面底图拖拽至此，或点击下方按钮原地上传，上传后立即在此标记设备。":"当前角色为只读权限，请联系项目管理员先为本层上传平面底图。"}</span>
                    ${n&&o.spatial?`<div style="display:flex; gap:8px; flex-wrap:wrap; justify-content:center;">
                             <label class="pacom-btn pacom-btn--primary" style="cursor:pointer;">
                               <span>上传 ${a(r?.name??"本层")} 平面底图</span>
                               <input type="file" name="markingNoPlanUpload_${a(e.activeFloorId)}" accept="image/*" data-upload-floor="${a(e.activeFloorId)}" style="display:none;" ${I} />
                             </label>
                             <button type="button" class="pacom-btn" data-jump-floor-config="${a(e.activeFloorId)}">前往项目配置</button>
                           </div>`:""}
                  </div>
                </div>`}
        </div>

        ${ll(s,e.activeFloorId,"scrubber-floor")}

        ${v?`
            <div class="pacom-canvas-dock" role="toolbar" aria-label="标记图层与缩放">
              <button type="button" class="pacom-dock-btn" aria-pressed="${e.canvasBrush==="device"}" data-brush="device">设备标记</button>
              <button type="button" class="pacom-dock-btn" aria-pressed="${e.canvasBrush==="light_marker"}" data-brush="light_marker">回路灯点</button>
              <button type="button" class="pacom-dock-btn" aria-pressed="${e.canvasBrush==="zone"}" data-brush="zone">功能区</button>
              <span class="pacom-dock-sep" aria-hidden="true"></span>
              <button type="button" class="pacom-dock-icon" data-dep-zoom="out" aria-label="缩小">${De("minus",16)}</button>
              <button type="button" class="pacom-dock-btn" style="padding:0 8px; font-variant-numeric:tabular-nums;" data-dep-zoom="reset" data-role="dep-zoom-label">${Math.round(e.zoom*100)}%</button>
              <button type="button" class="pacom-dock-icon" data-dep-zoom="in" aria-label="放大">${De("plus",16)}</button>
            </div>`:""}
      </main>
      ${bl(e,!1)}
    </div>
  `}function Jr(e){if(e.tree.projects.length===0)return Qa(e.canEdit,e.caps.spatial,"list");const t=e.viewScope.level!=="floor",n=e.floorDevices,o=Ri(e),s=n.filter(v=>v.connectivity==="online").length,r=n.filter(v=>v.connectivity==="offline").length,i=n.filter(Ls).length,u=!!(e.listSearch.trim()||e.listStatusFilter!=="all"||e.listCategoryFilter!=="all"),y=e.floorDeviceLoadState??{},m=t?Object.entries(y).filter(([,v])=>v.state!=="loaded"):e.activeFloorId&&y[e.activeFloorId]&&y[e.activeFloorId].state!=="loaded"?[[e.activeFloorId,y[e.activeFloorId]]]:[],f=m.length>0,p=v=>f?"":`（${v}）`,h=t?Object.values(y).filter(v=>v.state==="loaded").length:f?0:1,g=f&&m.every(([,v])=>v.state==="forbidden"),C=f?h===0?g?"当前范围无权查看设备列表（403）":"当前范围设备列表读取失败，暂无法统计数量":`筛选结果 ${o.length} 台 · 已读取 ${n.length} 台（已读 ${h} 层，另有 ${m.length} 个楼层读取失败或无权查看）`:`筛选结果 ${o.length} 台 · 当前范围 ${n.length} 台（${s} 在线、${r} 离线${i?`、${i} 待入网`:""}）`;return`
    <div class="dep-work-row--list ${e.drawerOpen?"is-drawer-open":""}">
      <div class="dep-work-main">
        ${Yo("设备展示","inventory-view",[["list","清单"],["topology","拓扑"]],e.inventoryView)}
        <div class="pacom-log-toolbar">
          <div class="pacom-log-filters">
            <input class="pacom-input" name="deviceListSearch" style="width:220px;" data-list-search placeholder="搜索设备名称或功能区…" value="${a(e.listSearch)}" aria-label="搜索设备列表" />
            <select class="pacom-select" name="deviceListFilter" data-list-filter aria-label="按设备状态筛选">
              <option value="all" ${e.listStatusFilter==="all"?"selected":""}>全部状态${p(n.length)}</option>
              <option value="online" ${e.listStatusFilter==="online"?"selected":""}>仅看在线${p(s)}</option>
              <option value="offline" ${e.listStatusFilter==="offline"?"selected":""}>仅看离线${p(r)}</option>
              ${i>0||e.listStatusFilter==="waiting"?`<option value="waiting" ${e.listStatusFilter==="waiting"?"selected":""}>待入网${p(i)}</option>`:""}
              <option value="unverified" ${e.listStatusFilter==="unverified"?"selected":""}>待物理复核${p(n.filter(v=>!v.physicalInstalled).length)}</option>
            </select>
            <select class="pacom-select" name="deviceCategoryFilter" data-list-cat-filter aria-label="按设备类别筛选">
              <option value="all" ${e.listCategoryFilter==="all"?"selected":""}>全部类别</option>
              ${Object.keys(so).map(v=>`<option value="${v}" ${e.listCategoryFilter===v?"selected":""}>${so[v]}</option>`).join("")}
            </select>
            <button type="button" class="pacom-square-icon-btn" data-refresh-dep="1" title="刷新设备列表" aria-label="刷新设备列表">${De("refresh-cw",16)}</button>
          </div>
          <span class="pacom-row-sub">${a(C)}</span>
        </div>

        ${e.inventoryView==="topology"?cl(e,o):`<div class="pacom-table-card">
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
                ${o.length===0?n.length===0?f?`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>${g?"无权查看当前范围设备（403）":"设备列表读取失败"}</strong><span>${a(m.map(([,v])=>v.message).filter(Boolean).join("；")||"请刷新重试或联系管理员核对楼层权限。")}</span><button type="button" class="pacom-btn pacom-btn--sm" style="margin-top:6px;" data-refresh-dep="1">重新加载</button></div></td></tr>`:`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>当前范围暂无登记设备</strong><span>${t?"在设备标记中选择楼层后可登记设备。":"登记设备后可到楼层图上标记位置。"}</span>${!t&&e.canEdit&&e.caps.createDevice?'<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" style="margin-top:6px;" data-open-new-dev="1">+ 新增设备</button>':""}</div></td></tr>`:`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>暂无匹配筛选条件的设备</strong><span>可调整搜索关键词或清空状态与类别筛选条件。</span>${u?'<button type="button" class="pacom-btn pacom-btn--sm" style="margin-top:6px;" data-clear-list-filter="1">清空筛选</button>':""}</div></td></tr>`:o.map(v=>`
                          <tr style="${t?"":"cursor:pointer;"} ${v.id===e.selectedId&&e.drawerOpen?"background:var(--pacom-selected-layer);":""}" ${t?"":`data-open-dev-drawer="${a(v.id)}"`}>
                            <td>
                              <div style="font-weight:450;">${a(v.name)}</div>
                              <div class="pacom-row-sub">${t?a(_a(e.tree,v.floorId,e.viewScope.level==="all-projects"))+" · ":""}${a(e.getZoneLabel(v.logicalZoneId))} ｜ ${a(so[v.category])} ｜ v${v.version}</div>
                              <div class="dep-compact-meta">
                                <span class="pacom-badge ${v.hardwareBinding?"pacom-badge--neutral":"pacom-badge--warning"}">${v.hardwareBinding?v.hardwareBinding.protocol.toUpperCase():"未绑定"}</span>
                                <span class="pacom-badge ${v.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${v.physicalInstalled?"已复核":"待复核"}</span>
                                ${v.planPoint?"":'<span class="pacom-badge pacom-badge--warning">未标记</span>'}
                              </div>
                            </td>
                            <td class="dep-col-secondary"><span class="${v.planPoint?"dep-coordinates":"pacom-badge pacom-badge--warning"}">${v.planPoint?`${Math.round(v.planPoint.x*100)}%, ${Math.round(v.planPoint.y*100)}%`:"未标记"}</span></td>
                            <td class="dep-col-secondary">${v.hardwareBinding?`<strong>${a(v.hardwareBinding.protocol.toUpperCase())} · ${a(v.hardwareBinding.networkAddress)}</strong><div class="pacom-row-sub">${a(v.hardwareBinding.portOrChannel||"通道待登记")}</div>`:"未绑定"}</td>
                            <td class="dep-col-secondary"><span class="pacom-badge ${v.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${v.physicalInstalled?"已复核":"待复核"}</span></td>
                            <td>${(()=>{const I=da(v.connectivity,!!v.hardwareBinding);return`<span class="pacom-badge ${I.cls}">${I.label}</span>`})()}</td>
                            <td class="dep-device-actions">
                              <div class="dep-object-actions">
                                ${t?`<button type="button" class="pacom-btn pacom-btn--sm" data-open-scoped-device="${a(v.id)}">查看设备</button>`:`<button type="button" class="pacom-btn pacom-btn--sm" data-view-binding="${a(v.id)}">查看绑定</button>
                                ${gl("dep-device-"+v.id,v.name,`
                                ${v.hardwareBinding&&!v.physicalInstalled&&e.canEdit?`<button type="button" class="pacom-btn pacom-btn--sm" data-quick-verify-dev="${a(v.id)}">一键复核</button>`:""}
                                <button type="button" class="pacom-btn pacom-btn--sm" data-ping-dev="${a(v.id)}" ${e.canEdit?"":'disabled title="需部署编辑权限"'}>定位闪灯</button>
                                <button type="button" class="pacom-btn pacom-btn--sm" data-open-dev-params="${a(v.id)}">配置</button>
                                <button type="button" class="pacom-btn pacom-btn--sm" data-ftt-dev="${a(v.id)}" ${e.canEdit?"":'disabled title="当前角色为只读权限"'}>单机自检</button>`)}`}
                              </div>
                            </td>
                          </tr>`).join("")}
              </tbody>
            </table>
          </div>

        </div>`}
      </div>
      ${bl(e,!0)}
    </div>
  `}function Qr(e){if(e.tree.projects.length===0)return Qa(e.canEdit,e.caps.spatial,"folder-kanban");const t=io(e.canEdit,e.caps.deviceGroups,"待后端设备分组接口对接"),n=new Map(e.floorDevices.map(f=>[f.id,f])),o=e.groupSearch.trim().toLowerCase(),s=e.groups.filter(f=>[f.name,...f.deviceIds.map(p=>n.get(p)?.name??"")].some(p=>p.toLowerCase().includes(o))),r=s.filter(f=>f.track==="mesh_auto"),i=s.filter(f=>f.track==="cloud_biz"),u=s.find(f=>f.id===e.selectedGroupId)??s[0],y=f=>{const p=f.map(h=>n.get(h)?.name??h).slice(0,3);return p.length===0?"暂未编排成员设备":`${p.join("、")}${f.length>3?` 等 ${f.length} 台`:""}`},m=f=>{const p=f.deviceIds.map(g=>n.get(g)),h=f.track==="mesh_auto"&&f.groupType.includes("灯")&&!p.some(g=>g?.category==="lighting");return`
    <div class="pacom-setting-row dep-group-row" data-selected="${f.id===u?.id}">
      <div class="pacom-setting-meta" style="gap:4px;">
        <span class="pacom-setting-title" style="flex-wrap:wrap; row-gap:4px;">
          <button type="button" class="dep-text-button" data-select-group="${a(f.id)}" aria-expanded="${f.id===u?.id}">${a(f.name)}</button>
          <span class="pacom-badge pacom-badge--neutral" style="white-space:nowrap;">${a(f.groupType)}</span>
          ${h?'<span class="pacom-badge pacom-badge--warning" style="white-space:nowrap;">缺照明执行端</span>':""}
        </span>
        <span class="dep-group-desc">${f.deviceIds.length} 台成员 · ${p.filter(g=>!g||g.connectivity!=="online").length} 台待检查 ｜ ${a(y(f.deviceIds))}</span>
      </div>
      <div class="pacom-setting-control">
        <button type="button" class="pacom-btn pacom-btn--sm" data-test-group="${a(f.id)}" ${e.canEdit?"":'disabled title="需部署编辑权限"'}>组控测试</button>
        ${gl("dep-group-"+f.id,f.name,`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-group="${a(f.id)}" ${t}>编辑</button>
        <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-group="${a(f.id)}" ${t}>删除</button>`)}
      </div>
    </div>`};return`
    <input type="search" class="pacom-input" aria-label="搜索分组或成员" placeholder="搜索组名或成员" data-group-search value="${a(e.groupSearch)}">
    <div class="dep-group-columns">
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title" style="display:inline-flex; align-items:center; gap:6px;">
            <span>端侧蓝牙 Mesh 自治组（${r.length}）</span>
            ${$n("端侧蓝牙 Mesh 自治组说明","用于照明与人感/光感本地自治联动，断网仍可端侧执行；系统会自动纳入本层蓝牙适配器或边缘网关以防状态漏报。")}
          </h2>
        </div>
        <div class="pacom-settings-card">
          ${r.length===0?`<div class="pacom-setting-row"><span class="pacom-row-sub">${o?"没有匹配的端侧自治分组":"本层暂无端侧自治分组"}</span></div>`:r.map(m).join("")}
        </div>
      </section>

      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title" style="display:inline-flex; align-items:center; gap:6px;">
            <span>云端业务分组（${i.length}）</span>
            ${$n("云端业务分组说明","适用于空调、标牌或行政部门批控场景，无需依赖蓝牙 Mesh 配网，可供空间总览与智能策略复用。")}
          </h2>
        </div>
        <div class="pacom-settings-card">
          ${i.length===0?`<div class="pacom-setting-row"><span class="pacom-row-sub">${o?"没有匹配的云端业务分组":"本层暂无云端业务分组"}</span></div>`:i.map(m).join("")}
        </div>
      </section>
    </div>
    ${u?`<section class="dep-section-card"><h3>${a(u.name)} · 成员</h3>${u.deviceIds.map(f=>{const p=n.get(f);return p?`<div class="pacom-setting-row"><span>${a(p.name)} <small>${a(da(p.connectivity,!!p.hardwareBinding).label)}</small></span><button class="pacom-btn" data-topo-jump="${a(f)}">定位设备</button></div>`:"<p>成员资料不可用</p>"}).join("")||"<p>尚未添加成员</p>"}</section>`:""}
  `}function ec(e){if(e.tree.projects.length===0)return Qa(e.canEdit,e.caps.spatial,"waypoints");const t=e.floorDevices,n=t.filter(s=>s.category==="gateway"),o=t.filter(s=>s.connectivity==="online");return`<div class="dep-summary-strip"><span>网关 <b>${n.length}</b></span><span>关联末端 <b>${t.filter(s=>s.category!=="gateway"&&s.hardwareBinding).length}</b></span><span>无线末端 <b>${t.filter(s=>s.category!=="gateway"&&s.hardwareBinding&&Xa(s)).length}</b> · 有线末端 <b>${t.filter(s=>s.category!=="gateway"&&s.hardwareBinding&&!Xa(s)).length}</b></span><span>在线 <b>${o.length} / ${t.length}</b></span><span>基线 ${e.edgeSync.version>0?`v${e.edgeSync.version}`:"待建立"} · ${e.edgeSync.dirty||!e.edgeSync.lastSyncedAt?"待同步":"已同步"}<small>最近同步 ${a(e.edgeSync.lastSyncedAt||"暂无记录")}</small></span></div>
    ${Yo("设备网络关系","topo-mode",[["mesh","硬件绑定"],["business","业务联动"]],e.topoMode)}
    ${e.meshFindings.length?`<div class="dep-section-card">${e.meshFindings.map(s=>`<p>${a(s.title)} ${s.deviceId?`<button class="pacom-btn" data-topo-jump="${a(s.deviceId)}">定位</button>`:""}</p>`).join("")}<button class="pacom-btn" data-clear-mesh-findings>清除结果</button></div>`:""}
    ${e.topoMode==="mesh"?cl(e):`<div class="dep-binding-graph">${e.groups.map(s=>`<div class="dep-graph-branch"><strong class="dep-graph-root">${a(s.name)}<small>${a(s.groupType)}</small></strong><ul class="dep-graph-targets">${s.deviceIds.map(r=>{const i=t.find(u=>u.id===r);return i?`<li><button class="dep-graph-node" data-topo-jump="${a(r)}">${a(i.name)}</button></li>`:"<li>成员资料不可用</li>"}).join("")}</ul></div>`).join("")||"<p>尚未登记业务分组</p>"}</div>`}`}function hl(e){return`<section class="pacom-settings-card pacom-project-directory" aria-label="可访问项目">
    <h3 class="pacom-section-title">项目 <span>${e.projects.length}</span></h3>
    ${e.projects.map(t=>{const n=e.buildings.filter(o=>o.projectId===t.id);return`<button type="button" class="pacom-project-directory-row" data-global-space-pick="project:${a(t.id)}">
        <span><strong>${a(t.name)}</strong><small>${a([...new Set([t.province,t.city].filter(Boolean))].join(""))}</small></span>
        <span>${n.length} 栋可见楼宇 ${De("chevron-right",16)}</span></button>`}).join("")}
  </section>`}function hn(e,t,n){return e?t?"":`disabled title="${a(n)}"`:'disabled title="当前角色为只读权限"'}function tc(e,t,n){const{tree:o,canEdit:s,caps:r}=e;if(o.projects.length===0)return Qa(s,r.spatial,"layers");const i=o.projects.find(y=>y.id===e.activeProjectId);if(e.viewScope.level==="all-projects"||!i)return hl(o);const u=o.buildings.filter(y=>y.projectId===i.id);if(e.projectDrill==="building"||e.projectDrill==="floor"){const y=u.find(m=>m.id===e.activeBuildingId)??u[0]??null;if(!y)return gi(e,i,u);if(e.projectDrill==="floor"){const m=e.sortedBuildingFloors(y.id),f=m.find(p=>p.id===e.activeFloorId)??m[0]??null;if(f)return nc(e,i,y,m,f,t,n)}return ac(e,i,u,y)}return gi(e,i,u)}function yl(e,t){return e.managedFloorMode==="selected"?t.length?`指定楼层 · ${t.length>6?`${t.length} 个已建楼层`:t.map(n=>n.name).join("、")}`:"指定楼层 · 尚未添加":e.managedFloorMode?`整栋 · 地上 ${e.aboveFloors} 层${e.belowFloors>0?` · 地下 ${e.belowFloors} 层`:""}${e.hasRoof?" · 含 RF":""}`:`已建 ${t.length} 个楼层 · 管理范围待确认`}function $l(e,t,n){return`<nav class="dep-project-location" aria-label="当前位置">
    <button type="button" class="dep-project-location-link" data-proj-drill="overview">${a(e)}</button>
    <span class="dep-project-location-sep" aria-hidden="true">›</span>
    ${n?`<button type="button" class="dep-project-location-link" data-proj-drill="building">${a(t)}</button><span class="dep-project-location-sep" aria-hidden="true">›</span><span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${a(n)}</span>`:`<span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${a(t)}</span>`}
  </nav>`}function gi(e,t,n){const{canEdit:o,caps:s}=e,r=hn(o,s.spatial,"待后端空间建档接口对接"),i=hn(o,s.createBuilding,"暂不支持创建楼宇与楼层"),u=n.flatMap(v=>e.sortedBuildingFloors(v.id)),y=Br(t),m=Tr(t),f=u.filter(v=>!!v.plan).length,h=[[...new Set([t.province,t.city].filter(Boolean))].join(""),t.address].filter(Boolean).join(" · "),g=!o||!s.createBuilding,C=t.description?.trim();return`
    <section class="dep-project-config dep-project-config--overview" aria-label="项目空间结构">
      <div class="dep-project-strip">
        <div class="dep-project-summary-row"><div class="dep-project-strip-main">
          <div class="dep-project-cover" aria-hidden="true">${t.imageUrl?`<img src="${a(t.imageUrl)}" alt="" />`:De("building-2",20)}</div>
          <div class="dep-project-root-copy">
            <strong class="dep-project-root-name">${a(t.name)}</strong>
            ${h||t.projectType?`<span class="pacom-row-sub">${a([t.projectType,h].filter(Boolean).join(" · "))}</span>`:""}
            <span class="pacom-row-sub">${n.length} 栋${o?"":"可见"}楼宇${u.length?` · ${u.length} 个已建楼层`:""}${t.location?.confirmed?" · 已确认项目落点":""}${u.length?` · 底图 ${f}/${u.length}`:""}</span>
          </div>
        </div>
        ${o?`<button type="button" class="pacom-btn" data-open-edit-proj="1" ${r}>编辑项目</button>`:""}
        </div>
        <details class="dep-project-record"><summary><span>项目资料</span>${De("chevron-down",16)}</summary>
          <dl>${C?`<dt>项目说明</dt><dd class="dep-project-description">${a(C)}</dd>`:""}
            <dt>项目时区</dt><dd>${a(Cs(t.timezone||"Asia/Shanghai"))}</dd>
            <dt>项目位置</dt><dd>${y?`<a href="${a(y)}" target="_blank" rel="noopener noreferrer">查看项目地图</a>`:m?`<span data-project-coords="${a(m)}">${a(m)}</span>`:"尚未设置"}</dd>
          </dl></details>
      </div>
      ${n.length===0?`<section class="dep-first-project dep-first-building">
            <span class="dep-first-icon" aria-hidden="true">${De("building-2",20)}</span>
            <h3>${g?"暂无可访问的楼宇":"尚无楼宇"}</h3>
            <p>${g?"请联系机构管理员核对楼宇访问范围。":"添加项目中的第一栋楼宇。"}</p>
            ${g?"":`<button type="button" class="pacom-btn" data-open-new-bld="1">${De("plus",16)} 添加楼宇</button>`}
          </section>`:`<section class="dep-project-topology"><header><h2 class="pacom-section-title">空间拓扑</h2><div class="dep-topology-actions">${o?`<button type="button" class="pacom-btn" data-open-new-bld="1" ${i}>${De("plus",16)} 添加楼宇</button>`:""}<div class="dep-tree-zoom"><output aria-label="当前缩放" data-tree-zoom-label>100%</output>${rl()}</div></div></header><div class="dep-tree-frame"><div data-spatial-tree class="dep-spatial-children-scroll" tabindex="0" aria-label="${a(t.name)}的楼宇">
            <div class="dep-tree-scene"><svg class="dep-tree-edges" aria-hidden="true"></svg><div class="dep-tree-root" aria-current="true">${De("building-2",16)} ${a(t.name)}</div><ul class="dep-spatial-children">
              ${n.map(v=>{const I=e.sortedBuildingFloors(v.id),c=I.filter(T=>!!T.plan).length,E=v.managedFloorMode==="whole"?Ko(v,I):[];return`<li class="dep-spatial-branch">
                  <article class="dep-building-card dep-project-building-card">
                    <button type="button" class="dep-project-building-open" data-drill-building="${a(v.id)}" aria-label="进入 ${a(v.name)} 楼层配置">
                      <span class="dep-building-stage">
                        ${v.imageUrl?`<img src="${a(v.imageUrl)}" alt="" />`:`<span class="dep-project-building-no-image">${De("building-2",20)}<span>未上传楼宇图片</span></span>`}
                      </span>
                      <span class="dep-building-body">
                        <span class="dep-building-name"><span>${a(v.name)}</span></span>
                        <span class="pacom-row-sub dep-project-managed-description">${a(yl(v,I))}</span>
                        <span class="pacom-row-sub">${I.length?`底图 ${c}/${I.length}${c===I.length?" · 已齐全":` · 待上传 ${I.length-c} 层`}`:"尚未添加楼层"}</span>
                      </span>
                      <span class="dep-building-arrow" aria-hidden="true">查看楼层 ${De("chevron-right",14)}</span>
                    </button>
                    <div class="dep-project-building-actions">
                      ${E.length?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-fill-missing-floors="${a(v.id)}" ${r}>补齐 ${E.length} 个规划楼层</button>`:"<span></span>"}
                      <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-building="${a(v.id)}" ${r}>编辑</button>
                    </div>
                  </article>
                </li>`}).join("")}
            </ul></div>
          </div></div></section>`}
    </section>
  `}function ac(e,t,n,o){const{canEdit:s,caps:r}=e,i=hn(s,r.spatial,"待后端空间建档接口对接"),u=e.sortedBuildingFloors(o.id),y=u.filter(c=>!c.plan),m=y.length,f=m===1?y[0]:null,p=u.filter(c=>e.tree.zones.filter(E=>E.floorId===c.id).length===0).length,h=o.managedFloorMode==="whole"?Ko(o,u):[],g=u.filter(c=>!c.areaSqm),C=g.filter(c=>c.kind==="above"?!0:c.kind==="below"?e.batchAreaIncludeBelow:c.kind==="roof"?e.batchAreaIncludeRoof:!1),v=e.floorListSearch.trim().toLowerCase(),I=u.filter(c=>{if(e.floorListFilter==="missing_plan"&&c.plan||e.floorListFilter==="missing_zone"&&e.tree.zones.filter(E=>E.floorId===c.id).length>0)return!1;if(v){const E=e.tree.zones.filter(T=>T.floorId===c.id).map(T=>T.name).join(" ");if(!`${c.name} ${E}`.toLowerCase().includes(v))return!1}return!0});return`
    <div class="dep-project-config dep-project-config--building">
    <div class="dep-drill-bar">
      <div class="dep-project-heading-copy">
        ${$l(t.name,o.name)}
        <div class="dep-project-heading-meta">
        ${n.length>1?`<select class="pacom-select" name="drillBuildingSelect" data-switch-drill-building aria-label="切换当前楼宇">
                 ${n.map(c=>`<option value="${a(c.id)}" ${c.id===o.id?"selected":""}>${a(c.name)}</option>`).join("")}
               </select>`:""}
        <span class="pacom-row-sub dep-project-managed-description">${a(yl(o,u))}</span>
        </div>
      </div>
      <div class="pacom-unified-head-actions">
        <div class="dep-row-menu-wrap dep-l2-more-wrap">
          <button type="button" class="pacom-square-icon-btn" data-toggle-l2-more="1" aria-haspopup="menu" aria-expanded="${e.l2MoreOpen}" aria-label="更多楼宇操作" title="更多楼宇操作">
            ${De("more-horizontal",16)}
          </button>
          ${e.l2MoreOpen?`<div class="dep-row-menu" role="menu" style="min-width:148px;">
                   <button type="button" class="dep-row-menu-item" role="menuitem" data-edit-building="${a(o.id)}" ${i}>楼宇参数</button>
                   ${g.length>0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-batch-fill-area="${a(o.id)}" ${i}>批量填面积</button>`:""}
                   ${u.length>0&&h.length>0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-fill-missing-floors="${a(o.id)}" ${i}>补齐缺失 ${h.length} 层</button>`:""}
                   ${u.length>0&&m===0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-open-batch-modal="1" ${i}>批量替换底图</button>`:""}
                 </div>`:""}
        </div>
        ${u.length?`<button type="button" class="pacom-btn" data-open-new-floor="1" ${i}>新增楼层</button>`:""}
        ${f?`<label class="pacom-btn pacom-btn--primary dep-project-upload" style="opacity:${!s||!r.spatial?"0.45":"1"};">
                 <span>上传 ${a(f.name)} 底图</span>
                 <input type="file" class="dep-project-file-input" name="singleMissingPlan_${a(f.id)}" accept="image/*" data-upload-floor="${a(f.id)}" ${i} />
               </label>`:m>1?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-batch-modal="1" ${i}>批量上传底图</button>`:""}
      </div>
    </div>

    ${u.length===0?`
        <div class="dep-empty-card">
          <div class="dep-empty-icon">${De("layers",20)}</div>
          <strong class="dep-empty-title">${a(o.name)} 暂无楼层</strong>
          <span class="pacom-row-sub">先添加需要管理的楼层，再上传对应的平面底图。</span>
          <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-floor="1" ${i}>新增楼层</button>
        </div>`:`
        <div class="pacom-log-toolbar">
          <div class="pacom-log-filters">
            <div class="pacom-tabs" role="tablist" aria-label="楼层筛选">
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorListFilter==="all"}" data-floor-list-filter="all">全部 ${u.length}</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorListFilter==="missing_plan"}" data-floor-list-filter="missing_plan">缺底图 ${m}</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorListFilter==="missing_zone"}" data-floor-list-filter="missing_zone">缺功能区 ${p}</button>
            </div>
            <input class="pacom-input" name="floorListSearch" style="width:220px;" data-floor-list-search placeholder="搜索楼层或功能区…" value="${a(e.floorListSearch)}" aria-label="搜索楼层或功能区" />
          </div>
        </div>

        ${e.batchAreaOpen?`<form data-apply-batch-area="${a(o.id)}" class="pacom-card" style="padding:14px 16px; gap:10px;">
                 <div style="display:flex; align-items:flex-end; justify-content:space-between; gap:12px; flex-wrap:wrap;">
                   <div style="display:flex; align-items:flex-end; gap:14px; flex-wrap:wrap;">
                     <label class="dep-field" style="width:190px;">
                       <span class="dep-field-label">标准层面积 (m²)</span>
                       <input class="pacom-input" name="batchStdArea" type="number" step="0.1" min="1" placeholder="填写实际标准层面积" required ${i} />
                     </label>
                     <div style="display:flex; align-items:center; gap:14px; padding-bottom:6px; font-size:13px; color:var(--pacom-text-secondary); flex-wrap:wrap;">
                       <label style="display:inline-flex; align-items:center; gap:6px; cursor:pointer;"><input type="checkbox" name="incBelow" data-batch-area-opt="below" ${e.batchAreaIncludeBelow?"checked":""} />包含地下层</label>
                       <label style="display:inline-flex; align-items:center; gap:6px; cursor:pointer;"><input type="checkbox" name="incRoof" data-batch-area-opt="roof" ${e.batchAreaIncludeRoof?"checked":""} />包含屋面层 (RF)</label>
                     </div>
                   </div>
                   <div style="display:inline-flex; gap:8px;">
                     <button type="button" class="pacom-btn pacom-btn--sm" data-close-batch-area="1">取消</button>
                     <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${C.length===0||!s||!r.spatial?"disabled":""}>应用至 ${C.length} 个空缺层</button>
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
                ${I.length===0?'<tr><td colspan="6"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>当前筛选无匹配楼层</strong><span>可切换回「全部」查看已建楼层。</span></div></td></tr>':I.map(c=>{const E=e.tree.zones.filter(T=>T.floorId===c.id);return`
                            <tr style="cursor:pointer;" data-drill-floor="${a(c.id)}">
                              <td>
                                <div style="display:inline-flex; align-items:center; gap:8px;">
                                  <span class="pacom-dot ${c.plan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                  <strong>${a(c.name)}</strong>
                                </div>
                              </td>
                              <td><span class="pacom-row-sub">${c.areaSqm?`${c.areaSqm} m²`:"—"}</span></td>
                              <td><div class="dep-project-boundary-summary">${c.managementBoundary?.mode==="partial"?`<span>部分区域</span><span class="pacom-row-sub">${a(c.managementBoundary.areaName)}</span>${wn(c)?'<span class="pacom-badge pacom-badge--warning">边界待复核</span>':""}`:"<span>整层</span>"}</div></td>
                              <td>
                                <div style="display:inline-flex; align-items:center; gap:8px;">
                                  ${c.plan?`<button type="button" class="dep-floor-thumb" data-open-lightbox="1" data-lb-title="${a(o.name)} ${a(c.name)} 平面底图" data-lb-src="${a(c.plan.imageUrl)}" title="查看大图"><img src="${a(c.plan.imageUrl)}" alt="${a(c.name)}" /></button>
                                         <span class="pacom-badge ${e.planChangeAlerts[c.id]?"pacom-badge--warning":"pacom-badge--online"}">${e.planChangeAlerts[c.id]?"换图待核对":"已就绪"}</span>`:'<span class="pacom-badge pacom-badge--warning">待上传</span>'}
                                  <label class="pacom-btn pacom-btn--ghost pacom-btn--sm dep-project-upload" data-stop-row="1" style="opacity:${!s||!r.spatial?"0.45":"1"};">
                                    <span>${c.plan?"替换":"上传"}</span>
                                    <input type="file" class="dep-project-file-input" name="floorPlan_${a(c.id)}" accept="image/*" data-upload-floor="${a(c.id)}" ${i} />
                                  </label>
                                </div>
                              </td>
                              <td>
                                ${E.length>0?`<span>${E.length} 区</span> <span class="pacom-row-sub" style="margin-left:4px;">${a(E.slice(0,2).map(T=>T.name.replace(new RegExp(`^${c.name}\\s*`,"i"),"")).join("、"))}${E.length>2?"…":""}</span>`:'<span class="pacom-row-sub">未划分</span>'}
                              </td>
                              <td>
                                <div style="display:flex; justify-content:flex-end; gap:6px;">
                                  <button type="button" class="pacom-btn pacom-btn--sm" data-drill-floor-btn="${a(c.id)}">${s?"配置楼层":"查看楼层"}</button>
                                </div>
                              </td>
                            </tr>`}).join("")}
              </tbody>
            </table>
          </div>
          <div class="pacom-table-footer">
            <span>显示 ${I.length} / ${u.length} 层 ｜ 已传底图 ${u.length-m} 层</span>
          </div>
        </div>`}
    </div>
  `}function nc(e,t,n,o,s,r,i){const{canEdit:u,caps:y}=e,m=hn(u,y.spatial,"待后端空间建档接口对接"),f=hn(u,y.floorDocs,"待后端工程资料接口对接"),p=e.tree.zones.filter(E=>E.floorId===s.id),h=e.floorDocs.filter(E=>E.floorId===s.id),g=e.floorDevices.filter(E=>E.floorId===s.id),C=e.floorDeviceLoadState?.[s.id],v=Ro(s.id,e.tree,e.session.scope,y.spatial,e.buildingDevicesByFloor.get(s.id),C),I=o.filter(E=>E.id!==s.id),c=u&&y.spatial;return`
    <div class="dep-project-config dep-project-config--floor">
    <div class="dep-drill-bar">
      <div class="dep-project-heading-copy">
        ${$l(t.name,n.name,s.name)}
        <div class="dep-project-heading-meta">
          <span class="pacom-row-sub">${s.plan?`底图 v${s.plan.planVersion}`:"待上传底图"} · ${p.length} 个功能区</span>
        </div>
      </div>
      ${s.plan?`<div class="pacom-unified-head-actions">
        <button type="button" class="pacom-btn" data-jump-floor-marking="${a(s.id)}">前往设备标记 →</button>
      </div>`:""}
    </div>

    <div class="dep-floor-workbench">
      <div class="dep-fit-area">${ll(o,s.id,"drill-floor-btn")}${s.plan?rl():""}</div>
      <button type="button" data-floor-inspector class="pacom-btn dep-inspector-switch" aria-expanded="true">收起详情</button>
      ${s.plan?r(s):""}
    <div class="dep-plan-preview-box" ${c?`data-single-floor-drop="${a(s.id)}"`:""}>
      ${s.plan?`<div class="dep-plan-toolbar">
        <button type="button" class="dep-plan-tool-btn" data-open-lightbox="1" data-lb-title="${a(n.name)} ${a(s.name)} 平面底图" data-lb-src="${a(s.plan.imageUrl)}">查看大图</button>
        <label class="dep-plan-tool-btn dep-project-upload" style="opacity:${c?"1":"0.45"};">
          <span>替换底图</span>
          <input type="file" class="dep-project-file-input" name="floorPlanDrop_${a(s.id)}" accept="image/*" data-upload-floor="${a(s.id)}" ${m} />
        </label>
        ${s.managementBoundary?.mode==="partial"||p.some(E=>E.outline)?"":`<button type="button" class="dep-plan-tool-btn" style="color:var(--pacom-status-critical);" data-clear-floor-plan="${a(s.id)}" ${m}>移除底图</button>`}
      </div>`:""}
      ${s.plan?i(s):`<div class="dep-plan-empty-drop">
               <div class="dep-empty-icon">${De("upload",20)}</div>
               <strong style="font-size:14px; font-weight:450; color:var(--pacom-text-primary);">${a(s.name)} 尚未上传平面底图</strong>
               <span class="pacom-row-sub">${c?"拖拽图片到此处，或选择文件。支持 WebP / PNG / JPG。":u?"底图上传功能暂不可用。":"可由具有编辑权限的成员上传底图。"}</span>
               ${c?`<label class="pacom-btn pacom-btn--primary dep-project-upload">
                 <span>选择平面图文件</span>
                 <input type="file" class="dep-project-file-input" name="floorPlanEmpty_${a(s.id)}" accept="image/*" data-upload-floor="${a(s.id)}" ${m} />
               </label>`:""}
             </div>`}
    </div>

    ${s.plan?"":r(s)}
    </div>

    <section class="pacom-section">
      <div class="pacom-section-head">
        <h2 class="pacom-section-title">楼层属性与空间划分</h2>
        <span class="pacom-row-sub">${C?.state==="loaded"?`已关联 ${g.length} 台设备`:"设备清单待核实"} ｜ ${p.length} 个功能区</span>
      </div>
      <div class="pacom-settings-card">
        <div class="pacom-setting-row pacom-setting-row--end">
          <form data-save-floor="${a(s.id)}" style="display:flex; align-items:flex-end; gap:12px; flex-wrap:wrap; flex:1;">
            <label class="dep-field" style="width:120px;">
              <span class="dep-field-label">楼层名称</span>
              <input class="pacom-input" name="fName" value="${a(s.name)}" required ${m} />
            </label>
            <label class="dep-field" style="width:150px;">
              <span class="dep-field-label">建筑面积 (m²)</span>
              <input class="pacom-input" name="fArea" type="number" step="0.1" value="${a(s.areaSqm??"")}" placeholder="选填" ${m} />
            </label>
            <button type="submit" class="pacom-btn" ${m}>保存属性</button>
          </form>
          <button type="button" class="pacom-btn pacom-btn--danger" data-delete-floor="${a(s.id)}" ${v?`disabled title="${a(v)}"`:""}>删除楼层</button>
        </div>

        <div class="pacom-setting-row" style="justify-content:space-between; gap:12px;">
          <div style="display:flex; align-items:center; gap:8px;">
            <div class="pacom-tabs" role="tablist" aria-label="楼层附属配置">
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorDetailTab==="zones"}" data-floor-detail-tab="zones">功能区（${p.length}）</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorDetailTab==="docs"}" data-floor-detail-tab="docs">工程资料（${h.length}）</button>
            </div>
            ${$n("功能区与工程资料说明","功能区用于按办公区、实验区、会议室等逻辑范围归类设备与策略；跨楼层复用名称和类型，轮廓在各层图纸上分别绘制。")}
          </div>
          ${e.floorDetailTab==="zones"?p.length>0&&I.length>0?`<button type="button" class="pacom-btn" data-open-copy-zones="${a(s.id)}" ${m}>复用至其他层…</button>`:"":`<label class="pacom-btn" style="cursor:${!u||!y.floorDocs?"not-allowed":"pointer"}; opacity:${!u||!y.floorDocs?"0.45":"1"};">
                   <span>+ 关联文件</span>
                   <input type="file" name="attachDoc_${a(s.id)}" accept=".pdf,.xlsx,.xls,.csv,.doc,.docx,.dwg,.png,.jpg,.jpeg,.webp,.txt" data-attach-doc="${a(s.id)}" style="display:none;" ${f} />
                 </label>`}
        </div>

        ${e.floorDetailTab==="zones"?`
              ${p.length===0?`
                  <div class="pacom-setting-row" style="flex-direction:column; align-items:flex-start; gap:10px;">
                    <span class="pacom-row-sub">可用模板批量添加功能区名称，再在图上绘制轮廓。</span>
                    <div style="display:flex; flex-wrap:wrap; gap:8px;">
                      ${tl.map(E=>`<button type="button" class="pacom-btn pacom-btn--sm" data-apply-zone-tpl="${a(E.key)}" data-tpl-floor="${a(s.id)}" ${m}>+ ${a(E.label)}</button>`).join("")}
                    </div>
                  </div>`:p.map(E=>e.editingZoneId===E.id?`
                            <form class="pacom-setting-row" style="gap:10px; justify-content:flex-start; align-items:flex-end;" data-save-edit-zone="${a(E.id)}" data-zone-floor="${a(s.id)}">
                              <label class="dep-field" style="width:220px;">
                                <span class="dep-field-label">功能区名称</span>
                                <input class="pacom-input" name="zName" maxlength="80" value="${a(E.name)}" required ${m} />
                              </label>
                              <label class="dep-field" style="width:140px;">
                                <span class="dep-field-label">空间类型</span>
                                <select class="pacom-select" name="zCat" ${m}>
                                  ${Object.keys(Fn).map(T=>`<option value="${T}" ${E.category===T?"selected":""}>${Fn[T]}</option>`).join("")}
                                </select>
                              </label>
                              <button type="submit" class="pacom-btn pacom-btn--primary" ${m}>保存</button>
                              <button type="button" class="pacom-btn" data-cancel-edit-zone="1">取消</button>
                            </form>`:`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">${a(E.name)} <span class="pacom-badge pacom-badge--neutral">${a(Fn[E.category]??E.category)}</span></span><span class="pacom-row-sub">${E.outline?Rn(E,s)?"轮廓待复核":"已绘制轮廓":"待绘制"}</span>
                              </div>
                              <div class="pacom-setting-control">
                                ${s.plan?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-zone-list-draw="${a(E.id)}" ${wn(s)?'disabled title="请先复核管理边界"':m}>${E.outline?Rn(E,s)?"复核轮廓":"编辑轮廓":"绘制轮廓"}</button>`:""}
                                <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-zone="${a(E.id)}" ${m}>编辑资料</button>
                                <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-zone="${a(E.id)}" ${m}>删除</button>
                              </div>
                            </div>`).join("")}
              <form class="pacom-setting-row" style="gap:10px; justify-content:flex-start; align-items:flex-end;" data-add-zone="${a(s.id)}">
                <label class="dep-field" style="width:240px;">
                  <span class="dep-field-label">新增功能区</span>
                  <input class="pacom-input" name="zoneName" maxlength="80" placeholder="如：${a(s.name)} 东侧实验区" required ${m} />
                </label>
                <label class="dep-field" style="width:140px;">
                  <span class="dep-field-label">空间类型</span>
                  <select class="pacom-select" name="zoneCat" ${m}>
                    ${Object.keys(Fn).map(E=>`<option value="${E}">${Fn[E]}</option>`).join("")}
                  </select>
                </label>
                <button type="submit" class="pacom-btn" ${m}>+ 添加功能区</button>
              </form>`:h.length===0?'<div class="pacom-setting-row"><span class="pacom-row-sub">本层暂无关联竣工图纸或设备手册，可点击右上角「+ 关联文件」挂载。</span></div>':h.map(E=>`
                    <div class="pacom-setting-row">
                      <div class="pacom-setting-meta">
                        <span class="pacom-setting-title">${a(E.name)}</span>
                        <span class="pacom-row-sub">${a(E.boundScope)} · ${E.planVersion?`关联底图 v${E.planVersion}`:"未记录底图版本"} ｜ ${a(E.size)} ｜ ${a(E.updatedAt)}</span>
                      </div>
                      <div class="pacom-setting-control">
                        <select class="pacom-select" name="docCat_${a(E.id)}" data-doc-category="${a(E.id)}" aria-label="资料分类" style="width:108px;" ${hn(u,y.manageDocs,"待后端资料分类接口对接")}>
                          ${Lr.map(T=>`<option value="${T}" ${E.category===T?"selected":""}>${T}</option>`).join("")}
                        </select>
                        <button type="button" class="pacom-btn pacom-btn--sm" data-preview-doc="${a(E.id)}">${E.fileUrl?"打开":"查阅"}</button>
                        <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-doc="${a(E.id)}" ${hn(u,y.manageDocs,"待后端工程资料删除接口对接")}>删除</button>
                      </div>
                    </div>`).join("")}
      </div>
    </section>
    </div>
  `}function Eo(e,t,n){const o=e.projects.find(i=>i.id===t?.projectId);if(!o)return{level:"overview",projectId:(e.projects.find(u=>u.id===n)??e.projects[0])?.id??""};const s=e.buildings.find(i=>i.id===t?.buildingId&&i.projectId===o.id);if(!s||t?.level==="overview")return{level:"overview",projectId:o.id};const r=e.floors.find(i=>i.id===t?.floorId&&i.buildingId===s.id);return!r||t?.level!=="floor"?{level:"building",projectId:o.id,buildingId:s.id}:{level:"floor",projectId:o.id,buildingId:s.id,floorId:r.id}}function Jt(e,t){return e.querySelector(`[name="${t}"]`)?.value??""}function oc(e,t){return{projectType:Jt(e,"pType"),province:Jt(e,"pProvince"),description:Jt(e,"pDescription"),timezone:Jt(e,"pTimezone"),crs:Jt(e,"pCrs")||void 0,name:Jt(e,"pName"),city:Jt(e,"pCity"),address:Jt(e,"pAddr"),lng:Jt(e,"pLng"),lat:Jt(e,"pLat"),imageUrl:t,confirmed:e.querySelector('[name="pConfirmLocation"]')?.checked??!1}}function sc(e,t){const n=e.querySelector('[name="bFloorMode"]:checked')?.value;return{name:Jt(e,"bName"),area:Jt(e,"bArea"),stdFloorArea:Jt(e,"bStdFloorArea"),above:Jt(e,"bAbove"),below:Jt(e,"bBelow"),hasRoof:e.querySelector('[name="bRoof"]')?.checked??!1,floorMode:n==="whole"||n==="selected"?n:"",selectedFloors:Jt(e,"bSelectedFloors"),imageUrl:t}}function wl(e,t){const n=e.lng.trim(),o=e.lat.trim();if(!n&&!o)return{valid:!0,changed:!!t,point:null};const s={lng:Number(n),lat:Number(o)};return{valid:!!n&&!!o&&Number.isFinite(s.lng)&&Number.isFinite(s.lat)&&Math.abs(s.lng)<=180&&Math.abs(s.lat)<=90,changed:!t||s.lng!==t.lng||s.lat!==t.lat,point:s}}function bi(e,t,n){const o=e.name.trim(),s=wl(e,t?.location);if(!o||!s.valid||s.changed&&!e.confirmed)return null;const r={};o!==t?.name.trim()&&(r.name=o);for(const i of["city","address"]){const u=e[i].trim();u!==(t?.[i]??"").trim()&&(r[i]=u)}for(const i of["projectType","province","description","timezone"]){if(e[i]===void 0)continue;const u=e[i].trim();u!==(t?.[i]??"").trim()&&(r[i]=u)}return s.changed&&s.point&&!e.crs&&!t?.location?.crs?null:(e.imageUrl&&e.imageUrl!==t?.imageUrl&&(r.imageUrl=e.imageUrl),s.changed&&(r.location=s.point?{...s.point,crs:e.crs??t.location.crs,confirmed:!0,confirmedAt:n}:null),r)}function hi(e,t){const n=e.name.trim(),o=e.area.trim()?Number(e.area):null;if(!n||o!==null&&(!Number.isFinite(o)||o<0))return null;const s={};if(n!==t.name.trim()&&(s.name=n),o!==(t.areaSqm??null)&&(s.areaSqm=o),e.imageUrl&&e.imageUrl!==t.imageUrl&&(s.imageUrl=e.imageUrl),t.managedFloorMode!=="selected"&&(e.above!==String(t.aboveFloors)||e.below!==String(t.belowFloors)||e.hasRoof!==t.hasRoof)){const r=Number(e.above),i=Number(e.below);if(!e.above.trim()||!e.below.trim()||!Number.isInteger(r)||r<0||r>Ot.above||!Number.isInteger(i)||i<0||i>Ot.below||!(r||i||e.hasRoof))return null;r!==t.aboveFloors&&(s.aboveFloors=r),i!==t.belowFloors&&(s.belowFloors=i),e.hasRoof!==t.hasRoof&&(s.hasRoof=e.hasRoof)}return s}function Qn(e,t){e.selected=t,e.insertAfter=void 0;const n=e.vertices[t];n&&(e.cursor={...n})}function ic(e,{floor:t,zones:n}){const o=n.find(s=>s.id===e.id);return(!e.id||!!o)&&e.revision===(o?.revision??0)&&e.planVersion===t.plan?.planVersion&&e.boundaryRevision===(t.managementBoundary?.revision??0)}const Cn=e=>Math.round(Math.max(0,Math.min(1,e))*1e4)/1e4,lc={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},Lo=e=>`left:${e.x*100}%;top:${e.y*100}%`;function rc(){const e=new Map,t=new Map;function n(r,i){if(!r.plan)return;const u=structuredClone(i?.outline?.vertices??[]);e.set(r.id,{id:i?.id,name:i?.name??"",category:i?.category??"office",revision:i?.revision??0,planVersion:r.plan.planVersion,boundaryRevision:r.managementBoundary?.revision??0,vertices:u,history:[],selected:-1,cursor:u.at(-1)??{x:.5,y:.5},saving:!1,error:""}),i&&t.set(r.id,i.id)}function o(r){const{floor:i,zones:u,devices:y,canWrite:m}=r;if(!i.plan)return"";const f=e.get(i.id),p=f&&m(f.id)?f:void 0,h=u.find(E=>E.id===t.get(i.id)),g=wn(i),C=!!(p&&(p.conflict||!ic(p,r))),v=!!p&&!C,I=u.filter(E=>E.outline).length,c=p?.saving?" disabled":"";return`<section class="dep-zone-studio" data-zone-workspace="${a(i.id)}" aria-label="楼层功能区图纸">
      <div class="dep-zone-tools">
        ${p?`<strong>${p.id?"编辑功能区":"绘制功能区"}</strong>`:`${u.length>6?'<input class="pacom-input" type="search" placeholder="搜索功能区" aria-label="搜索本层功能区" data-zone-search>':""}<label class="dep-zone-choice">功能区
          <select class="pacom-select" data-zone-choice>
            <option value="">全部功能区（${u.length}）</option>
            ${u.map(E=>`<option value="${a(E.id)}"${E.id===h?.id?" selected":""}>${a(E.name)}${E.outline?Rn(E,i)?" · 待复核":"":" · 待绘制"}</option>`).join("")}
          </select></label>
          ${h&&m(h.id)?`<button type="button" class="pacom-btn" data-zone-edit${g?" disabled":""}>${h.outline?Rn(h,i)?"复核轮廓":"编辑轮廓":"绘制轮廓"}</button>
            <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-remove>删除功能区</button>`:""}
          ${m()?`<button type="button" class="pacom-btn" data-zone-new${g?" disabled":""}>绘制功能区</button>`:""}`}
      </div>
      ${v?`<div class="dep-zone-tools">
        <label class="dep-boundary-field"><span>功能区名称</span><input class="pacom-input" maxlength="80" data-zone-name value="${a(p.name)}"${c}></label>
        <label class="dep-boundary-field"><span>空间类型</span><select class="pacom-select" data-zone-type${c}>${Object.entries(Fn).map(([E,T])=>`<option value="${E}"${p.category===E?" selected":""}>${T}</option>`).join("")}</select></label>
      </div>`:""}
      <div class="dep-zone-paper"><div class="dep-zone-image">
        <img src="${a(i.plan.imageUrl)}" alt="${a(i.name)} 平面底图" draggable="false">
        ${As(i,u,{selectedId:h?.id,omitId:v?p.id:void 0,action:p?void 0:"pick-zone",labels:!p})}
        ${y.filter(E=>E.floorId===i.id&&E.planPoint).map(E=>`<span class="dep-zone-device" data-zone-device="${a(E.id)}" style="${Lo(E.planPoint)}" title="${a(E.name)}"></span>`).join("")}
        ${v?`<div class="dep-zone-draw" data-zone-canvas tabindex="0" aria-label="功能区图纸。方向键移动光标，回车落点。">
          <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true"><polygon class="plan-zone-shape is-selected" data-zone-line /></svg>
          <div data-zone-handles aria-hidden="true"></div><span class="dep-zone-cursor" data-zone-cursor></span>
        </div>`:""}
      </div></div>
      ${C?`<p role="status">图纸、边界或功能区已更新。请重新载入后核对轮廓。</p>
        <div class="dep-zone-tools"><button type="button" class="pacom-btn" data-zone-reload>载入最新图纸</button><button type="button" class="pacom-btn" data-zone-cancel>取消</button></div>`:""}
      ${v?`<p class="pacom-row-sub">沿边线依次点选顶点。可拖动顶点，或选中顶点后在图上点选新位置。键盘用方向键移动，回车落点。</p>
        <div class="dep-zone-tools">
          <select class="pacom-select" data-zone-vertex aria-label="选择要编辑的顶点"${c}></select>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-insert${c}>在其后加点</button>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-drop-vertex${c}>删除顶点</button>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-undo${c}>撤销</button>
          <span class="pacom-row-sub" data-zone-count aria-live="polite"></span>
        </div>
        <p class="dep-boundary-error" role="status" data-zone-error></p>
        <div class="dep-zone-tools dep-zone-commit"><button type="button" class="pacom-btn" data-zone-cancel${c}>取消</button>
          <button type="button" class="pacom-btn pacom-btn--primary" data-zone-save>${p.saving?"保存中…":"保存功能区"}</button></div>`:!C&&(g||I<u.length)?`<p class="pacom-row-sub">${g?"请先在管理边界中复核新图纸，再编辑功能区。":`本层有 ${u.length-I} 个功能区待绘制。`}</p>`:""}
    </section>`}function s(r,i,u){const{floor:y,zones:m}=i,f=r.querySelector("[data-zone-workspace]");if(!f||f.dataset.zoneWorkspace!==y.id)return;const p=B=>f.querySelector(B),h=B=>{f.isConnected&&(f.outerHTML=o(i),s(r,i,u),r.querySelector(B)?.focus())},g=B=>{t.set(y.id,B),h("[data-zone-choice]")};p("[data-zone-search]")?.addEventListener("input",B=>{const X=B.currentTarget.value.trim().toLowerCase();f.querySelectorAll("[data-zone-choice] option").forEach(ee=>{ee.hidden=!!ee.value&&!ee.text.toLowerCase().includes(X)})}),p("[data-zone-choice]")?.addEventListener("change",B=>g(B.currentTarget.value)),f.querySelectorAll("[data-pick-zone]").forEach(B=>B.addEventListener("click",()=>g(B.dataset.pickZone)));const C=m.find(B=>B.id===t.get(y.id));p("[data-zone-new]")?.addEventListener("click",()=>{n(y),h("[data-zone-name]")}),p("[data-zone-edit]")?.addEventListener("click",()=>{n(y,C),h("[data-zone-name]")}),p("[data-zone-remove]")?.addEventListener("click",()=>{C&&u.remove(C)}),p("[data-zone-cancel]")?.addEventListener("click",()=>{e.delete(y.id),h("[data-zone-choice]")}),p("[data-zone-reload]")?.addEventListener("click",async()=>{e.delete(y.id),await u.reload()});const v=e.get(y.id),I=p("[data-zone-canvas]");if(!v||!I)return;const c=v,E=p("[data-zone-vertex]"),T=p("[data-zone-save]"),Y=p("[data-zone-name]"),ne=p("[data-zone-type]"),se=p("[data-zone-drop-vertex]"),Se=p("[data-zone-insert]"),xe=p("[data-zone-undo]"),H=p("[data-zone-handles]"),de=p("[data-zone-line]"),F=p("[data-zone-cursor]"),te=p("[data-zone-error]"),ue=p("[data-zone-count]");function me(B){de.setAttribute("points",js(B)),H.innerHTML=B.map((X,ee)=>`<i class="dep-zone-handle${ee===c.selected?" is-selected":""}" style="${Lo(X)}"></i>`).join(""),F.style.cssText=Lo(c.cursor)}function he(){me(c.vertices);const B=c.insertAfter===void 0?"新增顶点":`在顶点 ${c.insertAfter+1} 后新增`;E.innerHTML=`<option value="-1">${B}</option>`+c.vertices.map((ee,Ce)=>`<option value="${Ce}">顶点 ${Ce+1}</option>`).join(""),E.value=String(c.selected),se.disabled=c.saving||c.selected<0,Se.disabled=se.disabled||c.vertices.length>=no,xe.disabled=c.saving||!c.history.length,ue.textContent=`${c.vertices.length} 个顶点`;const X=Bl(y,m,c.vertices,c.id);te.textContent=c.error||(c.vertices.length>=3?X:""),te.hidden=!te.textContent,T.disabled=c.saving||!c.name.trim()||!!X}function _e(B,X){c.history.push(c.vertices),c.vertices=B,Qn(c,X),c.error="",he()}function re(B){if(!c.saving)if(c.cursor=B,c.selected>=0){const X=c.vertices[c.selected];(X.x!==B.x||X.y!==B.y)&&_e(c.vertices.map((ee,Ce)=>Ce===c.selected?B:ee),c.selected)}else if(c.vertices.length<no){const X=[...c.vertices];X.splice(c.insertAfter===void 0?X.length:c.insertAfter+1,0,B),_e(X,-1)}else c.error=`最多可绘制 ${no} 个顶点。`,he()}const ge=B=>{const X=I.getBoundingClientRect();return{x:Cn((B.clientX-X.left)/X.width),y:Cn((B.clientY-X.top)/X.height)}};let q;I.addEventListener("pointerdown",B=>{if(B.button!==0||c.saving||q)return;B.preventDefault(),I.focus({preventScroll:!0});const X=ge(B),ee=I.getBoundingClientRect();let Ce=-1,We=B.pointerType==="touch"?13:8;c.vertices.forEach((Je,J)=>{const be=Math.hypot((X.x-Je.x)*ee.width,(X.y-Je.y)*ee.height);be<We&&(Ce=J,We=be)}),Ce>=0&&Qn(c,Ce),q={id:B.pointerId,vertex:Ce,x:B.clientX,y:B.clientY},I.setPointerCapture(B.pointerId),he()}),I.addEventListener("pointermove",B=>{if(q?.id!==B.pointerId||q.vertex<0)return;const X=ge(B);me(c.vertices.map((ee,Ce)=>Ce===q.vertex?X:ee))}),I.addEventListener("pointerup",B=>{if(q?.id!==B.pointerId)return;const X=Math.hypot(B.clientX-q.x,B.clientY-q.y)>2;q.vertex<0||X?re(ge(B)):he(),q=void 0}),I.addEventListener("pointercancel",()=>{q=void 0,he()}),I.addEventListener("keydown",B=>{if(c.saving)return;const X=lc[B.key];if(X){B.preventDefault();const ee=B.shiftKey?.05:.01;c.cursor={x:Cn(c.cursor.x+X[0]*ee),y:Cn(c.cursor.y+X[1]*ee)},F.style.cssText=Lo(c.cursor)}else(B.key==="Enter"||B.key===" ")&&(B.preventDefault(),re({...c.cursor}))}),E.addEventListener("change",()=>{Qn(c,Number(E.value)),he(),I.focus()}),Y.addEventListener("input",()=>{c.name=Y.value,he()}),ne.addEventListener("change",()=>{c.category=ne.value}),Se.addEventListener("click",()=>{const B=c.selected,X=c.vertices[B],ee=c.vertices[(B+1)%c.vertices.length];Qn(c,-1),c.insertAfter=B,c.cursor={x:Cn((X.x+ee.x)/2),y:Cn((X.y+ee.y)/2)},he(),I.focus()}),se.addEventListener("click",()=>{_e(c.vertices.filter((B,X)=>X!==c.selected),-1),I.focus()}),xe.addEventListener("click",()=>{c.vertices=c.history.pop(),Qn(c,-1),c.error="",he(),I.focus()}),T.addEventListener("click",async()=>{if(!(T.disabled||c.saving)){c.saving=!0;for(const B of f.querySelectorAll("input,select,button"))B.disabled=!0;T.textContent="保存中…";try{const B=await u.save({id:c.id,name:c.name.trim(),category:c.category,floorId:y.id,expectedRevision:c.revision,drawing:{vertices:structuredClone(c.vertices),expectedPlanVersion:c.planVersion,expectedBoundaryRevision:c.boundaryRevision}});e.get(y.id)===c&&e.delete(y.id),t.set(y.id,B.id),u.saved(B)}catch(B){c.saving=!1,c.conflict=[404,409,412].includes(Number(B?.status))||/^(404|409|412) /.test(String(B instanceof Error?B.message:B)),c.error=(B instanceof Error?B.message:String(B)).replace(/^\d{3} [A-Z_]+: /,""),f.isConnected?h(c.conflict?"[data-zone-reload]":"[data-zone-name]"):r.querySelector("[data-zone-workspace]")?.dataset.zoneWorkspace===y.id&&await u.reload()}}}),he()}return{render:o,bind:s,open(r,i){e.has(r.id)||n(r,i)},removed(r,i){e.get(r)?.id===i&&e.delete(r),t.get(r)===i&&t.delete(r)}}}const Co=e=>Math.round(Math.max(0,Math.min(1,e))*1e4)/1e4;function Sl(e,t){const n=e.map(({x:i,y:u})=>`${i*1e3},${u*1e3}`).join(" "),o=e.length>=3?`<polygon class="dep-boundary-outline" points="${n}"/>`:`<polyline class="dep-boundary-outline" points="${n}"/>`,s=e.map(({x:i,y:u})=>`<circle class="dep-boundary-vertex" cx="${i*1e3}" cy="${u*1e3}" r="7" />`).join(""),r=t?`<circle class="dep-boundary-cursor" cx="${t.x*1e3}" cy="${t.y*1e3}" r="12" />`:"";return o+s+r}function Po(e){return!e.saving&&(e.mode==="whole"||e.areaName.trim().length>0&&e.areaName.trim().length<=80&&hs(e.vertices))}function yi(e){const t=e.managementBoundary,n=t?.mode==="partial"?structuredClone(t.vertices):[];return{expectedPlanVersion:e.plan?.planVersion??0,expectedBoundaryRevision:t?.revision??0,mode:e.plan?"partial":"whole",areaName:t?.mode==="partial"?t.areaName:"",vertices:structuredClone(n),saving:!1,error:""}}function xl(e,t){return t.expectedPlanVersion===(e.plan?.planVersion??0)&&t.expectedBoundaryRevision===(e.managementBoundary?.revision??0)}function cc(e,t){if(!xl(e,t))return`<div class="dep-boundary-editor">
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
        <input class="pacom-input" data-boundary-name maxlength="80" value="${a(t.areaName)}"${s} />
      </label>
      <p class="pacom-row-sub" data-boundary-instructions>在图纸上依次点选至少三个顶点。键盘聚焦图纸后，用方向键移动，回车添加。</p>
      <div class="dep-boundary-viewport">
        <div class="dep-boundary-map">
          <img src="${a(e.plan.imageUrl)}" alt="${a(e.name)} 楼层图" />
          <svg data-boundary-canvas viewBox="0 0 1000 1000" preserveAspectRatio="none" tabindex="0" aria-label="管理边界图纸。方向键移动，回车添加顶点。">${Sl(t.vertices)}</svg>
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
    <p class="dep-boundary-error" data-boundary-error role="alert"${t.error?"":" hidden"}>${a(t.error)}</p>
    <div class="dep-boundary-actions">
      <button type="button" class="pacom-btn" data-boundary-cancel${s}>取消</button>
      <button type="button" class="pacom-btn pacom-btn--primary" data-boundary-save${Po(t)?"":" disabled"}>${t.saving?"保存中…":"保存管理边界"}</button>
    </div>
  </div>`}function dc(){const e=new Map;function t(o,s){const r=o.managementBoundary,i=s?e.get(o.id):void 0,u=wn(o),y=r?.mode==="partial"?`${r.areaName} · 部分区域${u?" · 待复核":""}`:"整层";return`<section class="pacom-settings-card dep-boundary-panel" data-floor-management-boundary="${a(o.id)}" data-boundary-plan-version="${o.plan?.planVersion??0}" data-boundary-revision="${r?.revision??0}" aria-label="管理边界">
      <div class="dep-boundary-heading">
        <div>
          <h3>管理边界</h3>
          <p class="pacom-row-sub">${a(y)}</p>
        </div>
        ${!i&&s&&o.plan?`<button type="button" class="pacom-btn" data-boundary-open>${u?"复核边界":"设置边界"}</button>`:""}
      </div>
      ${o.plan?"":'<p class="pacom-row-sub">上传楼层图后可设置部分区域。</p>'}
      ${u&&!i?'<p class="pacom-row-sub">图纸已更换，复核前暂停设备与灯点落图。</p>':""}
      ${i?cc(o,i):""}
    </section>`}function n(o,s,r,i){const u=o.querySelector("[data-floor-management-boundary]");if(!u||u.dataset.floorManagementBoundary!==s.id||!r)return;function y(Y){u?.isConnected&&(u.outerHTML=t(s,r),n(o,s,r,i),Y&&o.querySelector(Y)?.focus())}u.querySelector("[data-boundary-open]")?.addEventListener("click",()=>{e.set(s.id,yi(s)),y("[data-boundary-mode]")}),u.querySelector("[data-boundary-reset]")?.addEventListener("click",()=>{e.set(s.id,yi(s)),y("[data-boundary-mode]")}),u.querySelector("[data-boundary-cancel]")?.addEventListener("click",()=>{e.delete(s.id),y("[data-boundary-open]")});const m=e.get(s.id);if(!m||!xl(s,m))return;const f=m,p=u.querySelector("[data-boundary-canvas]"),h=u.querySelector("[data-boundary-save]"),g=u.querySelector("[data-boundary-undo]"),C=u.querySelector("[data-boundary-count]"),v=u.querySelector("[data-boundary-error]");let I=f.vertices.at(-1)??{x:.5,y:.5},c=!1;function E(){p&&(p.innerHTML=Sl(f.vertices,c?I:void 0)),h&&(h.disabled=!Po(f)),g&&(g.disabled=!f.vertices.length||f.saving),C&&(C.textContent=`${f.vertices.length} 个顶点`),v&&(v.textContent=f.error,v.hidden=!f.error)}function T(Y){f.saving||(f.vertices.length>=no?f.error=`边界最多可添加 ${no} 个顶点。`:(f.vertices.push(Y),f.error=f.vertices.length>=3&&!hs(f.vertices)?"边线交叉、重合或无法围成有效区域。请撤销上一步或继续调整。":""),E())}u.querySelector("[data-boundary-mode]")?.addEventListener("change",Y=>{f.mode=Y.currentTarget.value==="whole"?"whole":"partial",f.error="",y("[data-boundary-mode]")}),u.querySelector("[data-boundary-name]")?.addEventListener("input",Y=>{f.areaName=Y.currentTarget.value,h&&(h.disabled=!Po(f))}),u.querySelector("[data-boundary-redraw]")?.addEventListener("click",()=>{f.vertices=[],f.error="",E(),p?.focus()}),g?.addEventListener("click",()=>{f.vertices.pop(),f.error=f.vertices.length>=3&&!hs(f.vertices)?"请继续调整边界顶点。":"",E(),g.disabled&&p?.focus()}),p?.addEventListener("click",Y=>{const ne=p.getBoundingClientRect();!ne.width||!ne.height||(I={x:Co((Y.clientX-ne.left)/ne.width),y:Co((Y.clientY-ne.top)/ne.height)},T(I))}),p?.addEventListener("focus",()=>{c=!0,E()}),p?.addEventListener("blur",()=>{c=!1,E()}),p?.addEventListener("keydown",Y=>{if(f.saving)return;if(Y.key==="Enter"||Y.key===" "){Y.preventDefault(),T({...I});return}const se={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[Y.key];if(!se)return;Y.preventDefault();const Se=Y.shiftKey?.05:.01;I={x:Co(I.x+se[0]*Se),y:Co(I.y+se[1]*Se)},E()}),h?.addEventListener("click",async()=>{if(!Po(f))return;f.saving=!0,y();let Y;try{Y=await i({floorId:s.id,expectedPlanVersion:f.expectedPlanVersion,expectedBoundaryRevision:f.expectedBoundaryRevision,boundary:f.mode==="whole"?{mode:"whole"}:{mode:"partial",areaName:f.areaName.trim(),vertices:structuredClone(f.vertices)}}),e.get(s.id)===f&&e.delete(s.id)}catch(H){f.error=(H instanceof Error?H.message:String(H)).replace(/^\d{3} [A-Z_]+: /,""),f.saving=!1}const ne=o.querySelector("[data-floor-management-boundary]");if(!ne||ne.dataset.floorManagementBoundary!==s.id)return;const se=Number(ne.dataset.boundaryPlanVersion),Se=Number(ne.dataset.boundaryRevision);if(se!==f.expectedPlanVersion||Se!==f.expectedBoundaryRevision&&Se!==Y?.managementBoundary?.revision)return;const xe=Y??s;ne.outerHTML=t(xe,r),n(o,xe,r,i),o.querySelector(Y?"[data-boundary-open]":"[data-boundary-save]")?.focus()})}return{render:t,bind:n}}function $i(e,t){const n=t?`${t}：`:"",{status:o,detail:s}=ca(e);return o==="forbidden"?{state:"forbidden",message:`${n}无权查看设备列表（403）`}:{state:"error",message:`${n}设备列表加载失败：${s}`}}function Pa(e,t,n){return e?t?"":`disabled title="${a(n)}"`:'disabled title="当前角色为只读权限"'}function vs(){return{imageSequence:0,readingImage:!1,saving:!1}}const pc="pacom.web.deployState.v2";function uc(e){try{if(Zt.tab){const t=Zt.tab.getItem(e);if(t)return JSON.parse(t)}}catch{}return{}}async function mc(e,t,n,o,s){let r=n;const i=jr(t),u=Zr(),y=dc(),m=rc(),f=[pc,t.mode,t.getActiveOrganizationId?.()??"",r.userId].map(encodeURIComponent).join(":"),p=uc(f),h=new URLSearchParams(window.location.hash.split("?")[1]??""),g=h.get("sec"),C=h.get("floor");let v=g?g==="floorplan"||g==="devices"?"device_marking":g==="inventory"?"device_list":g==="groups"?"device_groups":g==="network"||g==="network_topo"?"device_network":g==="connections"?"connections":g==="overview"||g==="acceptance"?"acceptance":"project_config":p.activeNav??"project_config",I=g==="floors"?"floor":g==="buildings"?"building":!g&&p.projectDrill?p.projectDrill:"overview",c=Ja();const E=Pn();let T=!1,Y=!0,ne=v;const se=[f,r.orgId??"","created-project"].map(encodeURIComponent).join(":");let Se,xe=!1,H="";try{const x=JSON.parse(Zt.tab.getItem(se)??"null");typeof x?.id=="string"&&typeof x.name=="string"&&(Se=x)}catch{}let de=Se?{projects:[],buildings:[],floors:[],zones:[]}:await t.getSpatialTree(),F=Fa(de,r.scope),te=[];const ue=new Map;let me={},he={};const _e=new Map;let re=[],ge={};const q=()=>({version:0,dirty:!0,lastSyncedAt:null});let B=q(),X={};const ee=new Map,Ce=new Set,We=new Set,Je=new Set;let J=[],be=[],ye=[],le=new Set,Z=[],K={},fe={},Ge={},ae={},Te=new Set;const ve=new Map;let Pe=0,Oe=!1;const $e=h.get("scope"),Xe=Ul()?c.level==="all-projects"?c:{level:"project",projectId:c.projectId}:void 0,R=$e?Di($e):Xe??p.workScope,A=R&&R.level!=="all-projects"&&!F.projects.some(x=>x.id===R.projectId)?{level:"all-projects"}:R;c=Ba(F,A,p.activeProjectId);const G=p.reviewScope,Ie=c.level!=="all-projects"&&G&&G.level!=="all-projects"&&G.projectId===c.projectId;let b=!$e&&Ie?Ba(F,G):c;(v==="connections"||v==="acceptance")&&(c=b),!$e&&!C&&v==="project_config"&&!g&&p.projectLocation?.projectId!==(c.level==="all-projects"?"":c.projectId)&&(I="overview");const V=c.level!=="all-projects"?c.projectId:"",ke=c.level==="building"||c.level==="floor"?c.buildingId:"",O=c.level==="floor"?c.floorId:"",ce=C?F.floors.find(x=>x.id===C):null,P=ce?F.buildings.find(x=>x.id===ce.buildingId):null,$=!!(C&&(!P||!F.projects.some(x=>x.id===P.projectId)));$&&(v="project_config",I="overview");let M=$?"":P?.projectId??V,Q=($?void 0:P?.id)??(ke&&F.buildings.some(x=>x.id===ke&&x.projectId===M)?ke:p.activeBuildingId&&F.buildings.some(x=>x.id===p.activeBuildingId&&x.projectId===M)?p.activeBuildingId:F.buildings.find(x=>x.projectId===M)?.id??""),N=($?void 0:ce?.id)??(O&&F.floors.some(x=>x.id===O&&x.buildingId===Q)?O:p.activeFloorId&&F.floors.some(x=>x.id===p.activeFloorId&&x.buildingId===Q)&&I==="floor"&&v==="project_config"?p.activeFloorId:"");ce&&P&&!$&&(c={level:"floor",projectId:P.projectId,buildingId:P.id,floorId:ce.id},(v==="connections"||v==="acceptance")&&(b=c)),!$&&typeof history<"u"&&history.state?.deploymentScopeRoute===window.location.hash&&Ya(c);let at="all",nt="",gt=p.projectLocation;const Ke=new Map;let st,Ue=!1,xt=!1,Nt=!1,aa=!1,xa=h.get("tab")==="docs"?"docs":"zones",Qt=null,Gt="device",Ut="",Tt="",ea="all",Lt=!1,wt=!1,Vt="binding",dt=null,qt=null;const oa=new Map;let Kt=!1,Ft=!1,Ht=1,pa=0,St=0,ua=h.get("tab")==="topology"?"topology":"list",en="",Da=null,ka="",W="all",ie="all",S="mesh",_=[],k=h.get("tab")==="topology"?"topology":"list",j="",D="all",pe=null,Ee=null,ze=null,qe=!1,Be=h.get("tab")==="history"?"history":"checks",Fe="all",Ye=null,Re="",je=null,ft=!Se&&h.get("new")==="project"&&r.scope.canEditDeployment&&i.spatial;if(h.has("new")){const x=new URL(window.location.href);h.delete("new");const z=h.toString();x.hash="deployment"+(z?"?"+z:""),history.replaceState(history.state,"",x)}let bt=ft?oi():void 0,ma;ft&&(v="project_config",I="overview");let fa=null,It=vs(),On=!1,co=!1,tn=null,za=null,po=!1,Xo=null,an=!1,Nn=!1,sa=[],nn=!1,Un=[];const Vn=p.markingOrigin;if(v==="device_marking"&&(!g||C===p.activeFloorId)&&Vn?.userId===r.userId&&Vn.orgId===t.getActiveOrganizationId?.()&&Vn.level==="floor"&&Vn.projectId===M){const x=Eo(F,Vn,M),z=F.floors.find(Ve=>Ve.id===x.floorId&&r.scope.allowedFloorIds.includes(Ve.id));z&&(je={nav:"project_config",label:`${z.name} 配置`,projectOrigin:x})}let Hn=null,Ea=new Set,Sn=null,uo=!1,Bt=null,Wn=null,xn=null,on=!1,Zn="",Jo=0,Qo,mo;const fo=new Set,kn=new Set;let Ct=null,In=!1,Gn="",vo=null,Wt=null,La=null,ht="",Yt="",sn,Ta=null;function Pt(x){Yt="",Ta=null,v==="device_marking"?(Tt=x,ht=""):(ht=x,Tt="")}function $t(x,z=null){ht="",Tt="",Yt=Xt(x),Ta=z}let Dt=!1,es;function Il(){if(v==="project_config"&&(gt=M?Eo(F,{level:I,projectId:M,buildingId:Q,floorId:N},M):void 0),e.isConnected&&window.location.hash.split("?")[0]==="#deployment"&&typeof history<"u"){const x={project_config:I==="building"?"buildings":I==="floor"?"floors":"projects",device_marking:"floorplan",device_list:"inventory",device_groups:"groups",device_network:"network",connections:"connections",acceptance:"acceptance"},z=new URLSearchParams({sec:x[v]});c.level==="floor"?z.set("floor",c.floorId):z.set("scope",Dn(c)),I==="floor"&&v==="project_config"&&xa==="docs"&&z.set("tab","docs"),(v==="device_list"&&ua==="topology"||v==="connections"&&k==="topology")&&z.set("tab","topology"),v==="acceptance"&&Be==="history"&&z.set("tab","history");const Ve="#deployment?"+z;Ve!==es&&Ve!==window.location.hash&&(es?history.pushState({...history.state,deploymentScopeRoute:Ve},"",Ve):history.replaceState(history.state,"",Ve)),es=Ve}try{Zt.tab&&Zt.tab.setItem(f,JSON.stringify({activeNav:v,projectDrill:I,activeProjectId:M,activeBuildingId:Q,activeFloorId:N,projectLocation:gt,workScope:c,reviewScope:b,markingOrigin:v==="device_marking"&&je?.projectOrigin?{...je.projectOrigin,userId:r.userId,orgId:t.getActiveOrganizationId?.()}:void 0}))}catch{}}function na(x){if(!x){qt=null;return}const z=oa.get(x.id);if(z){qt={...z.draft};return}const Ve=te.filter(oe=>oe.category==="gateway");qt={deviceId:x.id,gatewayId:x.hardwareBinding?.gatewayId??(x.category==="gateway"?x.id:Ve[0]?.id??""),protocol:x.hardwareBinding?.protocol??ks[0],networkAddress:x.hardwareBinding?.networkAddress??"",portOrChannel:x.hardwareBinding?.portOrChannel??"",modbusUnitId:String(x.hardwareBinding?.modbusUnitId??""),physicalInstalled:x.physicalInstalled}}function va(x){return[...F.floors.filter(z=>z.buildingId===x)].sort((z,Ve)=>jo(Ve.name)-jo(z.name))}function ts(x){if(!x)return"未分配功能区";const z=F.zones.find(oe=>oe.id===x);if(!z)return x;const Ve=F.floors.find(oe=>oe.id===z.floorId);return Ve?z.name.replace(new RegExp(`^${Ve.name}\\s*`,"i"),""):z.name}function Ms(){(e.querySelector("[data-open-batch-modal]")??e.querySelector("[data-toggle-l2-more], [data-project-building-more], [data-bld-more]"))?.focus()}function go(){Wt&&(On||za)?Wt=null:pt()}function pt(){if(!(nn||It.saving)){if(Ct){const x=Ct.batch.id;queueMicrotask(()=>e.querySelector(`[data-open-snapshot="${CSS.escape(x)}"]`)?.focus({preventScroll:!0}))}an&&(sa=[],Un=[],queueMicrotask(Ms)),Re="",ft=!1,bt=void 0,fa=null,It=vs(),On=!1,co=!1,tn=null,za=null,po=!1,Xo=null,an=!1,Hn=null,Sn=null,uo=!1,Bt=null,Wn=null,xn=null,on=!1,Jo++,Qo=void 0,Ct=null,In=!1,Gn="",vo=null,Wt=null}}function jl(){return!!(ft||On||co||za||po||an||Hn||Sn||uo||Bt||Wn||on||Ct||vo||Wt)}function Kn(){if(v==="connections"||v==="acceptance"){c=b=Ba(F,b,M);return}if(v==="project_config"){if(!M){c={level:"all-projects"},I="overview";return}const x=Eo(F,{level:I,projectId:M,buildingId:Q,floorId:N},M);x.level==="floor"?c={level:"floor",projectId:x.projectId,buildingId:x.buildingId,floorId:x.floorId}:x.level==="building"?c={level:"building",projectId:x.projectId,buildingId:x.buildingId}:c=Ba(F,void 0,x.projectId)}else c=Ba(F,c,M)}function ga(x){const z=F.floors.find(He=>He.id===x);if(!z)return;N&&N!==z.id&&(dt?ve.set(N,{selectedId:dt,drawerOpen:wt,drawerTab:Vt}):ve.delete(N)),N=z.id,Q=z.buildingId;const Ve=F.buildings.find(He=>He.id===z.buildingId);Ve&&(M=Ve.projectId,c={level:"floor",projectId:Ve.projectId,buildingId:Ve.id,floorId:z.id});const oe=ve.get(z.id);oe?(dt=oe.selectedId,wt=oe.drawerOpen,Vt=oe.drawerTab):(dt=null,wt=!1),Ft=!1,Qt=null,Ht=1,pa=0,St=0}function jn(){if(v!=="project_config")return;const x=I==="building"?Q:I==="overview"?M:"",z=e.querySelector("#deployment-content");x&&z&&Ke.set(x,z.scrollTop)}function _s(x){if(!x&&c.level==="all-projects"){M=Q=N="",I="overview";return}const z=Eo(F,x,M);M=z.projectId,Q=z.buildingId??"",N=z.floorId??"",I=z.level,st=z.level==="floor"?{selector:"[data-jump-floor-marking]"}:z.level==="building"?{selector:"[data-switch-drill-building], [data-project-location-current]",scrollTop:Ke.get(Q)}:{selector:"[data-project-config-heading]",scrollTop:Ke.get(M)}}async function kt(){const x=++Pe,z=N;if(!z){te=[],re=[],ge={},B=q(),J=[],be=[];return}let Ve=null;const oe=[],He=(Le,ut)=>{const{status:jt,detail:l}=ca(ut);oe.push(jt==="forbidden"?`无权查看${Le}（403）`:`${Le}加载失败：${l}`)},[lt,mt,Ze,tt,rt,ot,vt,ct]=await Promise.all([t.getFloorDevices(z).catch(Le=>(Ve=Le,null)),t.listLightMarkers?t.listLightMarkers(z).catch(Le=>(He("照明灯点",Le),[])):Promise.resolve([]),t.listMeshRoles?t.listMeshRoles(z).catch(Le=>(He("Mesh 角色",Le),{})):Promise.resolve({}),t.getEdgeSyncState?t.getEdgeSyncState(z).catch(Le=>(He("边缘同步",Le),q())):Promise.resolve(q()),t.listDeviceGroups?t.listDeviceGroups(z).catch(Le=>(He("设备分组",Le),[])):Promise.resolve([]),t.listFloorDocs?t.listFloorDocs(z).catch(Le=>(He("工程资料",Le),[])):Promise.resolve([]),t.getFloorFttRecord?t.getFloorFttRecord(z).catch(Le=>(He("全层自检",Le),null)):Promise.resolve(null),t.getFloorCurrentSignature?t.getFloorCurrentSignature(z).catch(Le=>(He("配置版本",Le),"")):Promise.resolve("")]);if(x!==Pe||z!==N)return;if(Ve!==null){const Le=$i(Ve,_a(F,z,!0));te=[],ue.delete(z),he[z]=Le,$t(Le.message??"设备列表加载失败")}else te=Sa(lt??[],z,r.scope),ue.set(z,te),he[z]={state:"loaded"},oe.length>0&&$t(oe.join("；"));const Ne=new Set(te.map(Le=>Le.id));if(re=mt.filter(Le=>Ne.has(Le.deviceId)&&Le.floorId===z),ge=Object.fromEntries(Object.entries(Ze).filter(([Le])=>Ne.has(Le))),B=tt,X[z]=tt,J=rt.filter(Le=>Le.floorId===z).map(Le=>({...Le,deviceIds:Le.deviceIds.filter(ut=>Ne.has(ut))})).filter(Le=>!r.scope.allowedZoneIds?.length||Le.deviceIds.length>0),be=ot,ct?fe[z]=ct:delete fe[z],vt?ae[z]=vt:delete ae[z],ee.clear(),t.getDeviceParams){const Le=t.getDeviceParams.bind(t);await Promise.all(te.map(async ut=>{try{if(!ct)throw new Error("尚未读到楼层配置版本，请重新读取。");const jt=await Le(ut.id);if(!Kr(jt))throw new Error("参数响应格式无效");x===Pe&&ee.set(ut.id,{state:"loaded",values:jt,signature:ct})}catch(jt){x===Pe&&ee.set(ut.id,{state:"error",message:"设备参数读取失败。"+Xt(jt)})}}))}if(x!==Pe||z!==N)return;dt&&!te.some(Le=>Le.id===dt)&&(dt=null,wt=!1,Kt=!1,qt=null);const Qe=te.find(Le=>Le.id===dt);(!qt||qt.deviceId!==Qe?.id)&&na(Qe)}let bo=0,as=0;async function ln(){const x=++as,z=c.level==="all-projects"?F.projects.map(oe=>oe.id):[c.projectId].filter(Boolean),Ve=await Promise.allSettled(z.map(oe=>t.listConnections(oe)));x===as&&(ye=[],le=new Set,Ve.forEach((oe,He)=>{const lt=z[He];oe.status==="fulfilled"?ye.push(...oe.value.filter(mt=>mt.projectId===lt)):le.add(lt)}))}async function ba(){const x=++bo,z=c,Ve=Zo(F,z),oe=Ve.flatMap(Ne=>va(Ne.id)).filter(Ne=>z.level!=="floor"||Ne.id===z.floorId),He=v==="acceptance"||z.level==="floor",lt=v==="device_groups"&&z.level!=="floor",mt=new Map;async function Ze(Ne,Qe,Le){try{return await Le}catch(ut){const jt=mt.get(Ne)??[];jt.push(Qe+"读取失败。"+Xt(ut)),mt.set(Ne,jt);return}}const tt=await Promise.all(Ve.map(async Ne=>{const[Qe,Le,ut]=await Promise.all([Ze(Ne.id,"图纸变更",t.listPlanChangeAlerts?.(Ne.id)),He?Ze(Ne.id,"本期范围",t.listDeferredFloorIds?.(Ne.id)):void 0,He&&!r.scope.allowedZoneIds?.length?Ze(Ne.id,"交付证据",t.listDeliverySnapshotMeta?.(Ne.id)):void 0]);return{alerts:Qe,deferred:Le??[],evidence:ut}})),rt=async Ne=>{let Qe=null;const[Le,ut,jt,l,d,w]=await Promise.all([t.getFloorDevices(Ne.id).catch(L=>(Qe=L,null)),He?Ze(Ne.id,"边缘同步",t.getEdgeSyncState?.(Ne.id)):void 0,He?Ze(Ne.id,"全层自检",t.getFloorFttRecord?.(Ne.id)):void 0,He&&Oa(F,r.scope,Ne.id)?Ze(Ne.id,"交付批次",t.listDeliveryBatches(Ne.id)):void 0,He?Ze(Ne.id,"配置版本",t.getFloorCurrentSignature?.(Ne.id)):void 0,lt?Ze(Ne.id,"设备分组",t.listDeviceGroups?.(Ne.id)):void 0]);return{id:Ne.id,devices:Le,deviceError:Qe,sync:ut,ftt:jt,deliveries:l??[],signature:d,floorGroups:w}},ot=[];for(let Ne=0;Ne<oe.length;Ne+=4){if(x!==bo)return;ot.push(...await Promise.all(oe.slice(Ne,Ne+4).map(rt)))}if(x!==bo)return;_e.clear(),ue.clear(),he={},X={},ae={},Ge={},Te=new Set,K={},fe={};const vt=new Map;for(const Ne of tt){Object.assign(Ge,Ne.alerts),Object.assign(K,Ne.evidence);for(const Qe of Ne.deferred)Te.add(Qe)}me={};const ct=[];for(const Ne of oe){const Qe=[...mt.get(Ne.buildingId)??[],...mt.get(Ne.id)??[]];Qe.length&&(me[Ne.id]=Qe.join("；"),ct.push(_a(F,Ne.id,!0)+"："+me[Ne.id]))}for(const Ne of ot){if(Ne.deviceError!==null||Ne.devices===null){const Qe=$i(Ne.deviceError,_a(F,Ne.id,!0));he[Ne.id]=Qe,ct.push(Qe.message??"设备列表加载失败")}else ue.set(Ne.id,Sa(Ne.devices,Ne.id,r.scope)),he[Ne.id]={state:"loaded"};Ne.floorGroups&&_e.set(Ne.id,Ne.floorGroups.length),Ne.sync&&(X[Ne.id]=Ne.sync),Ne.ftt&&(ae[Ne.id]=Ne.ftt),Ne.signature&&(fe[Ne.id]=Ne.signature);for(const Qe of Ne.deliveries)Qe.floorId===Ne.id&&vt.set(Qe.id,Qe)}ct.length>0&&$t(ct.join("；")),Z=[...vt.values()].sort((Ne,Qe)=>Qe.frozenAt.localeCompare(Ne.frozenAt))}async function Rt(x,z,Ve=!1,oe=!1){Yt="",Ta=null;const He=z||oe?await t.getSession():await t.getSession().catch(()=>null);if((z||oe)&&!He)throw Error("当前机构授权尚未同步");if(He&&(He.userId!==r.userId||He.orgId!==r.orgId))throw Error("当前机构或会话已切换，请重新进入项目配置");const lt=await t.getSpatialTree(),mt=Fa(lt,(He??r).scope);if(z&&!mt.projects.some(Ze=>Ze.id===z.id))throw Error("当前授权空间尚未返回新项目");if(He&&(r=He,(z||x||Ve||oe)&&s?.(He)),de=lt,F=mt,z?(v="project_config",I="overview",M=z.id,Q=N="",c=b=Ya({level:"project",projectId:z.id}),ht=`已创建项目「${z.name}」。`,st={selector:"[data-open-new-bld]"}):oe&&(M=Q=N="",c=Ya({level:"all-projects"}),v="project_config",I="overview",ht="",st={selector:F.projects.length?".pacom-path-trigger":"[data-open-new-proj]"}),x?.kind==="project")M=F.projects[Math.min(x.index,F.projects.length-1)]?.id??"",st={selector:M?".pacom-path-trigger":"[data-open-new-proj]"};else if(x?.kind==="building"){const Ze=F.buildings.filter(rt=>rt.projectId===M),tt=Ze[Math.min(x.index,Ze.length-1)];st={selector:tt?`[data-drill-building="${CSS.escape(tt.id)}"]`:"[data-open-new-bld]"}}if(F.projects.length===0)M="",Q="",N="",I="overview";else{M&&!F.projects.some(rt=>rt.id===M)&&(M="",I="overview");const Ze=F.buildings.filter(rt=>rt.projectId===M);Ze.some(rt=>rt.id===Q)||(Q=Ze[0]?.id??"",I!=="overview"&&(I="overview"),N=""),(Q?va(Q):[]).some(rt=>rt.id===N)||(N="",I==="floor"&&(I=Q?"building":"overview"))}if(Kn(),await Promise.all([ln(),ba()]),await kt(),x&&(sn=void 0),z||oe){Se=void 0;try{Zt.tab.removeItem(se)}catch{}}U()}async function ho(x,z=!1){if(!xe){xe=!0,Se={id:x.id,name:x.name},H="正在读取当前机构的授权项目…";try{Zt.tab.setItem(se,JSON.stringify(Se))}catch{}U();try{await Rt(void 0,z?void 0:x,!1,z)}catch{if(!e.isConnected)return;H=z?"暂时无法读取可访问项目，请重试。":"尚未读到该项目的最新授权清单。"}finally{xe=!1,e.isConnected&&Se&&(ht="",st={selector:"[data-reload-created]"},U())}}}async function ns(x){try{await Rt(x)}catch{if(!e.isConnected)return;sn=x,st={selector:"[data-reload-after-deletion]"},U()}}const os=x=>{if(!document.body.contains(e)){document.removeEventListener("keydown",os),document.removeEventListener("click",yo),wo?.(),u.destroy();return}if(!(x.isComposing||x.keyCode===229)){if(x.key==="Escape"){const z=e.querySelector(".dep-action-popover:popover-open");if(z){x.preventDefault(),z.hidePopover(),e.querySelector(`[popovertarget="${CSS.escape(z.id)}"]`)?.focus();return}if(e.querySelector("dialog:modal")&&x.preventDefault(),It.saving)return;La?(La=null,U()):jl()?(go(),U()):qe||Ee||Ue?(qe=!1,Ee=null,Ue=!1,U()):T?(T=!1,U(),e.querySelector(".pacom-path-trigger")?.focus()):Ft?(Ft=!1,U()):wt&&Us();return}Ur(x,e)}},yo=x=>{if(!document.body.contains(e)){document.removeEventListener("click",yo);return}const z=x.target;qe&&!z?.closest(".dep-more-wrap")&&(qe=!1,U()),Ee&&!z?.closest(".dep-conn-ops")&&(Ee=null,U()),Ue&&!z?.closest(".dep-l2-more-wrap")&&(Ue=!1,U()),T&&!z?.closest('[data-role="global-space-wrap"]')&&(T=!1,U())};function $o(){const x=e.querySelector('[data-role="dep-viewport"]');x&&(x.style.transform=`translate(${pa}px, ${St}px) scale(${Ht})`);const z=e.querySelector('[data-role="dep-zoom-label"]');z&&(z.textContent=`${Math.round(Ht*100)}%`)}let rn,ss=!1;function cn(x){return x.kind==="connection_probe"?v==="connections"&&Mn(ye,c,r.scope).some(z=>z.id===x.objectId&&z.projectId===x.projectId):x.kind==="floor_test"&&v==="acceptance"?vn(ha()).some(z=>z.id===x.floorId):M===x.projectId&&N===x.floorId}async function En(x,z,Ve,oe,He=!1){if(ss||!r.scope.canEditDeployment||!t.runDeploymentDiagnostic)return;const lt=x==="connection_probe"?Mn(ye,c,r.scope).find(tt=>tt.id===z):void 0;if(x==="connection_probe"&&!lt)return;const mt=lt?.projectId??F.buildings.find(tt=>tt.id===F.floors.find(rt=>rt.id===oe)?.buildingId)?.projectId;if(!mt||!r.scope.allowedProjectIds.includes(mt)||oe&&!r.scope.allowedFloorIds.includes(oe))return;const Ze=He?rn?.request:{requestId:crypto.randomUUID(),kind:x,objectId:z,projectId:mt,floorId:oe,deviceIds:Ve};if(!(!Ze||!cn(Ze))){ss=!0,He||(rn=void 0),Yt="",ht="",U();try{if(x==="floor_test"&&(!oe||!Oa(F,r.scope,oe)))throw new Error("全层自检需要完整楼层权限。");if(x==="floor_test"&&oe&&!He&&(Ze.configSignature=await t.getFloorCurrentSignature?.(oe),!Ze.configSignature))throw new Error("尚未读取楼层配置版本，请重新读取后再自检。");if(Dt||!cn(Ze))return;const tt=He&&t.getDeploymentDiagnostic?await t.getDeploymentDiagnostic(Ze.requestId,Ze):await t.runDeploymentDiagnostic(Ze),rt=Pi(Ze,tt,t.mode);if(cn(Ze)){rn={request:Ze,receipt:tt};const vt=`${t.mode==="demo"?"演示回执":"设备回执"}：${rt.confirmed} 已确认、${rt.waiting} 待回读、${rt.failed} 失败。`;rt.failed?$t(vt):Pt(vt)}if(x==="floor_test"&&oe&&rt.total&&rt.confirmed===rt.total&&t.recordFloorFttPass){if(Dt||!cn(Ze))return;const ot=Ze.configSignature,vt=await t.getFloorCurrentSignature?.(oe);if(!vt||!ot)throw new Error("尚未读到本次自检的配置版本，请重新读取后再试。");if(Dt||!cn(Ze))return;if(ot!==vt)throw new Error("楼层配置已变化，请重新发起全层自检");const ct=await t.recordFloorFttPass(oe,rt.total,{requestId:Ze.requestId,configSignature:ot});(vn(ha()).some(Ne=>Ne.id===oe)||N===oe)&&(ae[oe]=ct)}}catch(tt){cn(Ze)&&$t(`未取得有效设备回执。${Xt(tt)}`)}finally{ss=!1,U()}}}function Fs(x){En("device_test",x.id,[x.id],x.floorId)}async function Ds(x){const z=ue.get(x)??[],Ve=Bn(ha(),x);if(Ve.deferred||Ve.blockers.some(oe=>!oe.includes("FTT"))||!z.length||X[x]?.dirty||z.some(oe=>!oe.planPoint||!oe.physicalInstalled||!oe.hardwareBinding||oe.connectivity!=="online")){$t("请先完成本层标记、绑定、现场复核、入网与配置同步。"),U();return}await En("floor_test",x,z.map(oe=>oe.id),x)}function El(){const x=te.filter(Xa),z=[],Ve=x.filter(ot=>ot.connectivity==="offline"),oe=x.filter(Ls),He=x.filter(ot=>ot.connectivity==="online"),lt=x.filter(ot=>!ot.planPoint),mt=x.filter(ot=>ge[ot.id]?.proxy).length,Ze=x.filter(ot=>ge[ot.id]?.relay).length,tt=x.length?Ze/x.length:0;x.length===0?z.push({level:"warn",title:"本层暂无蓝牙 Mesh 无线节点",detail:"可在「设备标记」中新增网关、传感器或照明面板。"}):(Ve.length>0&&Ve.forEach(ot=>z.push({level:"fail",title:`无线节点不可达：${ot.name}`,detail:"建议核查供电及网关距离，必要时在遮挡拐角处增设中继器。",deviceId:ot.id})),oe.length>0&&z.push({level:"warn",title:`尚有 ${oe.length} 台无线节点待绑定入网`,detail:`${oe.map(ot=>ot.name).join("、")} 尚未完成硬件绑定，无法参与组网同步与心跳探测。`,deviceId:oe[0]?.id}),Ve.length===0&&oe.length===0&&He.length>0&&z.push({level:"ok",title:"蓝牙 Mesh 节点全部在线可达",detail:`${He.length} 台已绑定无线节点均正常响应心跳。`})),x.length>0&&mt<1?z.push({level:"warn",title:"缺少代理节点（Proxy）",detail:"建议每层至少开启 1–3 个传感器的 Proxy 功能，便于移动端就近入网。"}):mt>0&&z.push({level:"ok",title:`代理节点配置合理（${mt} 个）`,detail:"满足现场移动端多区域快速接入要求。"}),tt>.25&&x.length>=4&&z.push({level:"warn",title:`中继比例偏高（${Math.round(tt*100)}%）`,detail:"建议将 Relay 中继控制在总节点 10% 左右，避免广播风暴。"}),lt.length>0&&z.push({level:"warn",title:`尚有 ${lt.length} 台无线节点未完成设备标记`,detail:"请前往「设备标记」补齐平面坐标以便现场施工定位。"}),_=z;const rt=z.filter(ot=>ot.level!=="ok").length;Pt(`已完成无线蓝牙 Mesh 网络体检（检测 ${x.length} 台节点，在线 ${He.length} 台，待处理 ${rt} 项）。`),U()}function Ll(){const x=ha(),z=tt=>_a(F,tt,!0);if(v==="acceptance"){if(vn(x).some(Qe=>me[Qe.id])||r.scope.allowedZoneIds?.length){$t("完整交付清单需要完整楼层权限及已核实的本期范围和交付证据。"),U();return}const tt=vn(x).filter(Qe=>!x.deferredFloorIds.has(Qe.id)),rt=tt.filter(Qe=>he[Qe.id]&&he[Qe.id].state!=="loaded");if(rt.length>0){const Qe=rt.map(Le=>he[Le.id]?.message??`${z(Le.id)}：设备读取失败`).join("；");$t(`存在未成功读取设备的楼层，完整交付清单需等全部楼层数据齐全后再导出（${Qe}）。`),U();return}const ot=[`[楼层部署汇总 - ${li(x)}]`,["楼层","本期范围","底图状态","设备标记","绑定与物理复核","在线入网","边缘同步","自检FTT","当前交付状态","当前有效版本","阻止项"].join(","),...tt.map(Qe=>{const Le=Bn(x,Qe.id),ut=sl(x,Qe.id,Le);return[z(Qe.id),Le.deferred?"本期不纳入（暂缓）":"纳入本期",Le.planAlert?"换图待核对":Le.hasPlan?`已就绪(v${Qe.plan?.planVersion??1})`:"待传底图",`${Le.placedCount}/${Le.deviceCount}`,`${Le.boundVerifiedCount}/${Le.deviceCount}`,`${Le.onlineCount}/${Le.deviceCount}`,Le.deferred?"本期不纳入":Le.deviceCount===0?"未部署":Le.syncDirty?"待同步":"已同步",Le.deferred?"不适用":Le.deviceCount===0?"未部署":Le.fttRecord?"已通过":"未自检",ut.label,ut.currentVersionTag||"—",Le.blockers.join(" / ")||"无"].map(ra).join(",")}),"","[本期设备部署明细]",["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),...tt.flatMap(Qe=>(ue.get(Qe.id)??[]).map(Le=>[z(Qe.id),Le.name,Le.category,ts(Le.logicalZoneId),Le.planPoint?`${Math.round(Le.planPoint.x*100)}%/${Math.round(Le.planPoint.y*100)}%`:"未标记",Le.hardwareBinding?`${Le.hardwareBinding.protocol} ${Le.hardwareBinding.networkAddress}`:"未绑定",Le.physicalInstalled?"已复核":"待复核",da(Le.connectivity,!!Le.hardwareBinding).label].map(ra).join(","))),"","[交付冻结与阶段留档记录]",["版本标签","所属楼层","核验进度","原始动作状态","当前有效性","所属楼层当前有效版本","记录人","签收/退回人","时间","备注"].join(","),...Z.filter(Qe=>tt.some(Le=>Le.id===Qe.floorId)).map(Qe=>{const Le=Ka(x,Qe),ut=K[Qe.id],jt=ut?.signedOffBy?`签收:${ut.signedOffBy}`:ut?.rejectedBy?`退回:${ut.rejectedBy}`:"—";return[Qe.versionTag,z(Qe.floorId),`${Qe.verifiedCount}/${Qe.deviceCount}`,Le.actionLabel,Le.validityLabel,Le.latestEffectiveVersion,Qe.frozenBy,jt,Qe.frozenAt,Qe.note??""].map(ra).join(",")})],vt=new Blob([`\uFEFF${ot.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),ct=URL.createObjectURL(vt),Ne=document.createElement("a");Ne.href=ct,Ne.download=`pacom-deployment-checklist-${li(x).replaceAll(" / ","-")}.csv`,Ne.click(),URL.revokeObjectURL(ct);return}const Ve=v==="device_list"?Ri(x):te,oe=(v==="device_list"&&c.level!=="floor"?Object.entries(he):N&&he[N]?[[N,he[N]]]:[]).filter(([,tt])=>tt.state!=="loaded");if(oe.length>0&&Ve.length===0){$t(`当前范围设备列表读取失败或无权查看，无法导出：${oe.map(([,tt])=>tt.message).filter(Boolean).join("；")}`),U();return}const He=[["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),...Ve.map(tt=>[_a(F,tt.floorId,!0),tt.name,tt.category,ts(tt.logicalZoneId),tt.planPoint?`${Math.round(tt.planPoint.x*100)}%/${Math.round(tt.planPoint.y*100)}%`:"未标记",tt.hardwareBinding?`${tt.hardwareBinding.protocol} ${tt.hardwareBinding.networkAddress}`:"未绑定",tt.physicalInstalled?"已复核":"待复核",da(tt.connectivity,!!tt.hardwareBinding).label].map(ra).join(",")),...oe.length>0?["","[缺失楼层说明（以下楼层未能成功读取设备，当前导出文件不含其明细）]",["楼层","状态","原因"].join(","),...oe.map(([tt,rt])=>[z(tt),rt.state==="forbidden"?"无权查看（403）":"读取失败",rt.message??""].map(ra).join(","))]:[]],lt=new Blob([`\uFEFF${He.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),mt=URL.createObjectURL(lt),Ze=document.createElement("a");Ze.href=mt,Ze.download="pacom-device-list.csv",Ze.click(),URL.revokeObjectURL(mt),oe.length>0&&($t(`已导出已成功读取的设备，但以下楼层缺失并已在文件末尾标注：${oe.map(([tt])=>z(tt)).join("、")}`),U())}async function Cl(x){const z=F.buildings.find(oe=>oe.id===x);if(!z||!t.upsertFloor)return 0;const Ve=Ko(z,va(z.id));for(const oe of Ve)await t.upsertFloor({buildingId:z.id,kind:oe.kind,level:oe.level,name:oe.name});return Ve.length}function ql(x,z){const Ve=Ka(ha(),x,z),oe=[`[PACOM Station 单批交付快照 - ${x.versionTag}]`,["版本标签","原始动作状态","当前有效性","所属楼层当前有效版本","所属楼层","底图版本","边缘基线","核验进度","冻结人","冻结时间","签收人","签收时间","退回人","退回原因","备注"].join(","),[x.versionTag,Ve.actionLabel,Ve.validityLabel,Ve.latestEffectiveVersion,z.floorName,z.planVersion>0?`v${z.planVersion}`:"无底图",`v${z.edgeSyncVersion}`,`${x.verifiedCount}/${x.deviceCount}`,x.frozenBy,x.frozenAt,z.signedOffBy??"—",z.signedOffAt??"—",z.rejectedBy??"—",z.rejectReason??"—",z.signOffNote??x.note??""].map(ra).join(","),"","[逐设备核验快照]",...z.snapshotSource==="legacy_missing"?[ra("说明：历史种子基线不含冻结时刻的原始逐设备明细，不以当前实时设备冒充。")]:[["设备名称","类别","功能区","图上坐标","上游网关","硬件绑定协议与地址","端口/回路","自治参数摘要","物理复核","连通状态"].join(","),...z.devices.map(Ze=>[Ze.name,Ze.category,Ze.zoneLabel,Ze.placed&&Ze.planX!==void 0&&Ze.planY!==void 0?`${Math.round(Ze.planX*100)}%/${Math.round(Ze.planY*100)}%`:Ze.placed?"已标记":"未标记",Ze.gatewayName??"—",Ze.bound?`${(Ze.protocol??"").toUpperCase()} ${Ze.address??""}`:"未绑定",Ze.portOrChannel??"—",Ze.paramsSummary??"默认参数",Ze.physicalInstalled?"已复核":"待复核",da(Ze.connectivity,Ze.bound).label].map(ra).join(","))]],He=new Blob([`\uFEFF${oe.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),lt=URL.createObjectURL(He),mt=document.createElement("a");mt.href=lt,mt.download=`pacom-snapshot-${x.versionTag}.csv`,mt.click(),URL.revokeObjectURL(lt)}function zs(){return c.level==="all-projects"?le.size:Number(le.has(c.projectId))}function Al(){const x=Mn(ye,c,r.scope).filter(Vo).length,z=zs(),oe=(x?`当前范围有 ${x} 条通信降级或断开的通道，打开可查看异常通道。`:"")+(z?`${z} 个项目的通道未能读取。`:""),He=(lt,mt,Ze,tt)=>`
      <button type="button" class="pacom-unified-item" aria-current="${v===lt}" data-dep-nav="${lt}" ${tt&&Ze?`data-dep-hint="${a(tt)}"`:""}>
        ${mt?De(mt,16):""}
        <span>${Jn[lt].title}</span>
        ${Ze?`<span class="dep-nav-meta" aria-hidden="true"><span class="dep-nav-pip dep-nav-pip--${Ze}"></span></span>`:""}
      </button>`;return`
      <nav class="pacom-unified-rail" aria-label="系统部署菜单" ${sn||Se?'inert aria-disabled="true"':""}>
        ${He("project_config","layers")}
        <div class="dep-device-menu">
          <div class="dep-device-parent">
            <button type="button" class="pacom-unified-item" data-device-entry aria-current="${v.startsWith("device_")&&!Y}"><span>设备部署</span></button>
            <button type="button" class="dep-menu-disclosure" data-device-disclosure aria-expanded="${Y}" aria-controls="dep-device-children" aria-label="${Y?"收起":"展开"}设备部署子菜单">${De("network",16)}${De("chevron-down",16)}</button>
          </div>
          <div class="dep-device-children" id="dep-device-children" ${Y?"":"hidden"}>
            ${He("device_marking")}
            ${He("device_list")}
            ${He("device_groups")}
            ${He("device_network",void 0,N&&c.level==="floor"&&B.dirty?"warn":void 0,"当前层有未同步的配置变更")}
          </div>
        </div>
        ${He("connections","plug",x?"crit":z?"warn":void 0,oe)}
        ${He("acceptance","clipboard-check")}
      </nav>
    `}function Ts(x){if(F.projects.length===0)return"";if(v==="project_config"){if(I!=="overview")return"";const z=Pa(x,i.spatial,"待后端空间建档接口对接");return x?`<button type="button" class="pacom-btn" data-open-new-proj="1" ${z}>${De("plus",16)} 创建项目</button>`:""}if(v.startsWith("device_")&&c.level!=="floor"){const z=v==="device_list"?'<button type="button" class="pacom-btn" data-export-inv>导出当前结果</button>':"";if(v==="device_network")return"";const Ve=v==="device_groups",oe=vn(ha()).length?Pa(x,Ve?i.deviceGroups:i.createDevice,"服务暂不支持此操作"):'disabled title="请先添加楼层"';return z+'<button type="button" class="pacom-btn pacom-btn--primary" data-pick-target="'+(Ve?"group":"device")+'" '+oe+">"+(Ve?"+ 新建分组":"+ 新增设备")+"</button>"}if(v==="device_marking")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出标记表</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${Pa(x,i.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if(v==="device_list")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出当前结果</button>
        <button type="button" class="pacom-btn" data-batch-ftt="1" ${!x||te.length===0?`disabled title="${x?he[N]?.state!=="loaded"?a(he[N]?.message??"设备数据未读取"):"本层暂无设备":"当前角色为只读权限"}"`:""}>全层自检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${Pa(x,i.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if(v==="device_groups")return`<button type="button" class="pacom-btn pacom-btn--primary" data-open-new-group="1" ${Pa(x,i.deviceGroups,"待后端设备分组接口对接")}>+ 新建分组</button>`;if(v==="device_network")return`
        <button type="button" class="pacom-btn" data-run-mesh-check="1">网络体检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-sync-edge="1" ${Ce.has(N)?"disabled":Pa(x&&Oa(F,r.scope,N),i.edgeSync,"待后端边缘同步接口对接")}>${B.dirty?"同步至边缘网关 *":"同步至边缘网关"}</button>
      `;if(v==="connections"){const z=Pa(x,i.restartEdge,"待后端边缘维护接口对接");return`
        <div class="dep-more-wrap">
          <button type="button" class="pacom-square-icon-btn" data-toggle-conn-more="1" aria-haspopup="menu" aria-expanded="${qe}" aria-label="更多操作" title="更多操作">${De("more-horizontal",16)}</button>
          ${qe?`<div class="dep-more-menu" role="menu">
                   <button type="button" class="dep-more-item dep-more-item--danger" role="menuitem" data-req-restart-edge="1" ${z}>
                     ${De("rotate-ccw",14)}
                     <span>重启边缘服务</span>
                   </button>
                 </div>`:""}
        </div>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-conn="1" ${Pa(x,i.manageConnections,"待后端系统接入写入接口对接")}>+ 新增接入通道</button>
      `}return'<button type="button" class="pacom-btn" data-export-inv="1">导出本期清单</button>'}function is(x){return{floor:x,zones:F.zones.filter(z=>z.floorId===x.id),devices:te.filter(z=>z.floorId===x.id),canWrite:z=>!!t.upsertZone&&r.scope.canEditDeployment&&r.scope.allowedFloorIds.includes(x.id)&&(!r.scope.allowedZoneIds?.length||!!(z&&r.scope.allowedZoneIds.includes(z)))}}function Bs(x){pt(),Wt={title:`删除功能区「${x.name}」`,body:"名称和图上轮廓将一并删除。原归属设备转为未分配，保留图上点位、硬件绑定和安装记录。",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_zone",zoneId:x.id,revision:x.revision??0}},U()}function Rs(x){return!!t.saveFloorManagementBoundary&&r.scope.canEditDeployment&&!r.scope.allowedZoneIds?.length&&r.scope.allowedFloorIds.includes(x)}function ha(){return{session:r,canDiagnose:!!t.runDeploymentDiagnostic,canEdit:r.scope.canEditDeployment,isDemoMode:t.mode==="demo",caps:i,tree:F,activeNav:v,projectDrill:I,activeProjectId:M,activeBuildingId:Q,activeFloorId:N,floorDevices:v==="device_list"&&c.level!=="floor"?[...ue.values()].flat():te,buildingDevicesByFloor:ue,floorDeviceLoadState:he,floorGateReadErrors:me,lightMarkers:re,meshRoles:ge,edgeSync:B,edgeSyncByFloor:X,deviceParams:ee,groups:J,floorDocs:be,connections:ye,unreadConnectionProjects:zs(),buildingDeliveries:Z,deliverySnapshotMetaMap:K,floorCurrentSignatures:fe,planChangeAlerts:Ge,floorFttRecords:ae,deferredFloorIds:Te,floorListFilter:at,floorListSearch:nt,l2MoreOpen:Ue,batchAreaOpen:xt,batchAreaIncludeBelow:Nt,batchAreaIncludeRoof:aa,floorDetailTab:xa,editingZoneId:Qt,canvasBrush:Gt,canvasSearch:Ut,canvasNotice:Tt,deviceFilter:ea,hudPoolOpen:Lt,drawerOpen:wt,drawerTab:Vt,selectedId:dt,bindingDraft:qt,bindingDraftVersion:dt?oa.get(dt)?.version:void 0,editingDeviceMeta:Kt,placingMode:Ft,zoom:Ht,panX:pa,panY:St,listSearch:ka,inventoryView:ua,groupSearch:en,selectedGroupId:Da,listStatusFilter:W,listCategoryFilter:ie,topoMode:S,meshFindings:_,connViewMode:k,connSearch:j,connStatusFilter:D,expandedConnId:pe,selectedTopoConnId:pe,viewScope:c,connMenuOpenId:Ee,copiedEndpointId:ze,connMoreOpen:qe,acceptanceFilter:Fe,progressView:Be,batchFttResult:Ye,modalError:Re,returnTrail:je,showNewProjectModal:ft,registration:bt,organizationName:o,projFormDraft:fa,showEditProjectModal:On,showNewBuildingModal:co,bldFormDraft:tn,editingBuildingId:za,showNewFloorModal:po,floorFormDraft:Xo,showBatchModal:an,batchDropActive:Nn,pendingBatchUploads:sa,batchBusy:nn,batchCompleted:Un,copyZoneSourceFloorId:Hn,copyTargetFloorIds:Ea,showNewDevModal:uo,groupModal:Bt,connModal:Wn,connFormDraft:xn,showFreezeModal:on,freezeNoteDraft:Qo,writingSnapshot:fo.has(Zn),freezeTargetFloorId:Zn,snapshotDetailModal:Ct,snapshotRejectOpen:In,snapshotRejectReason:Gn,planSwapReviewFloorId:vo,confirmDialog:Wt,lightboxPlan:La,sortedBuildingFloors:va,getZoneLabel:ts}}const Ps=new Map;let wo;const Ml=Nr(e);function _l(x){const z=It;if(x.matches("[data-create-project]")&&bt){ma=new AbortController,Fr(x,bt,t.projectMap,async ot=>{if(z!==It||!e.isConnected||z.saving||!r.scope.canEditDeployment||!t.createProject)throw Error("当前账号无法创建项目。");z.saving=!0;let vt;try{vt=await t.createProject(ot)}finally{z.saving=!1}z!==It||!e.isConnected||(pt(),await ho(vt))},ma.signal);return}const Ve=x.matches("[data-save-project]"),oe=x.matches("[data-create-bld]"),He=z.project,lt=z.building,mt=()=>r.scope.canEditDeployment&&(Ve?!!t.updateProject&&!!He&&r.scope.allowedProjectIds.includes(He.id):oe?!!t.createBuildingWithFloors&&r.scope.allowedProjectIds.includes(x.dataset.createBld??""):!!t.updateBuilding&&!!lt&&r.scope.allowedBuildingIds.includes(lt.id));if(!Ve&&oe&&Hr(x),Ve){const ot=x.querySelector("[name=pProvince]"),vt=x.querySelector("[name=pCity]");ot.addEventListener("change",()=>{const ct=yn[ot.value]??[];vt.innerHTML=wa(ct,ct.length===1?ct[0]:"","城市"),vt.disabled=!ot.value})}z.deletion&&(Yn(),x.querySelector("[data-retry-object-inventory]").onclick=()=>{ls()});const Ze=ot=>{const vt=x.querySelector('button[type="submit"]');let ct=!1;if(Ve){const Ne=x.querySelector('[name="pConfirmLocation"]'),Qe=oc(x,fa?.imageUrl);ot instanceof HTMLInputElement&&["pLng","pLat"].includes(ot.name)&&(Qe.lng!==fa?.lng||Qe.lat!==fa?.lat)&&(Ne.checked=Qe.confirmed=!1),ot instanceof HTMLSelectElement&&ot.name==="pCrs"&&(Ne.checked=Qe.confirmed=!1);const Le=wl(Qe,He?.location),ut=x.querySelector("[data-manual-crs]");ut&&(ut.hidden=!(Le.changed&&Le.point&&Le.valid));const jt=Ne.closest("label");jt.hidden=!(Le.changed&&Le.valid),jt.hidden&&(Ne.checked=Qe.confirmed=!1),jt.querySelector("span").textContent=Le.point?"确认更新以上坐标"+(Qe.crs||He?.location?.crs?`（${Qe.crs??He?.location?.crs}）`:""):"确认清除项目坐标",x.querySelector("[data-coordinate-error]").hidden=Le.valid,fa=Qe;const l=bi(Qe,He);ct=!!l&&Object.keys(l).length>0}else{const Ne=sc(x,tn?.imageUrl);if(tn=Ne,oe)ct=!!Ne.name.trim()&&Ho(Ne).ok;else if(lt){const Qe=hi(Ne,lt);ct=!!Qe&&Object.keys(Qe).length>0}}vt.disabled=!mt()||z.saving||z.readingImage||!ct||x.matches(":invalid")};x.addEventListener("input",ot=>Ze(ot.target)),x.addEventListener("change",ot=>Ze(ot.target)),Ze(),z.saving&&tt();function tt(){x.setAttribute("aria-busy","true"),x.querySelectorAll("input,button,select,textarea").forEach(ot=>{ot.disabled=!0})}const rt=x.querySelector("[data-object-image]");rt.addEventListener("cancel",()=>rt.focus({preventScroll:!0})),rt.addEventListener("change",async()=>{const ot=rt.files?.[0];if(!ot||!mt()||z.saving)return;const vt=++z.imageSequence;z.readingImage=!0,rt.value="",rt.focus({preventScroll:!0}),Re="",x.querySelector("[data-object-error]").textContent="",Ze();try{const ct=await Bo(ot,Ve?1400:1200,Ve?.82:.84);if(z!==It||vt!==z.imageSequence||!e.isConnected)return;Ve&&fa&&(fa.imageUrl=ct),!Ve&&tn&&(tn.imageUrl=ct)}catch(ct){if(z!==It||vt!==z.imageSequence)return;Re=Xt(ct)}finally{z===It&&vt===z.imageSequence&&e.isConnected&&(z.readingImage=!1,U())}}),x.addEventListener("submit",async ot=>{if(ot.preventDefault(),z!==It||z.saving||z.readingImage||!mt()||(Ze(),x.querySelector('button[type="submit"]').disabled||!x.reportValidity()))return;const vt=fa,ct=tn;z.saving=!0,tt();let Ne,Qe;try{if(Ve&&vt){const Le=bi(vt,He,new Date().toISOString());await t.updateProject(He.id,Le),Qe=`已保存项目「${vt.name.trim()}」信息。`}else if(ct&&oe){const Le=Ho(ct);if(!Le.ok||!ct.floorMode)throw new Error("请检查楼层范围。");const ut={projectId:x.dataset.createBld,name:ct.name.trim(),managedFloorMode:ct.floorMode,aboveFloors:Le.aboveFloors,belowFloors:Le.belowFloors,hasRoof:Le.hasRoof,areaSqm:ct.area?Number(ct.area):null,imageUrl:ct.imageUrl,floors:Le.floors.map(w=>({...w,areaSqm:w.kind==="above"&&ct.stdFloorArea?Number(ct.stdFloorArea):null}))},jt=JSON.stringify(ut);z.createRequest?.key!==jt&&(z.createRequest={key:jt,id:crypto.randomUUID()});const l=await t.createBuildingWithFloors({...ut,requestId:z.createRequest.id});if(z!==It||!e.isConnected)return;jn(),Q=l.building.id;const d=l.floors.length===1?l.floors[0]:void 0;N=d?.id??"",I=d?"floor":"building",xa="zones",at="all",nt="",Ne={selector:"[data-project-location-current]"},Qe=d?`已创建「${l.building.name}」，请上传 ${d.name} 底图。`:`已创建「${l.building.name}」及 ${l.floors.length} 个楼层。`}else{const Le=hi(ct,lt);await t.updateBuilding(lt.id,Le),Qe=`已保存楼宇「${ct.name.trim()}」参数。`}}catch(Le){z===It&&e.isConnected&&(z.saving=!1,Re=Xt(Le),U());return}if(!(z!==It||!e.isConnected)){z.saving=!1,pt(),ht=Qe,Ne&&(st=Ne);try{await Rt(void 0,void 0,!0)}catch{Yt="已保存。页面加载失败，请刷新后继续。",U()}}})}function U(){if(Uo(e,U)||T&&E.deferWhileComposing(U)||Dt)return;mo?.(),ma?.abort();const x=Ml();wo?.(),v!==ne&&v.startsWith("device_")&&(Y=!0),ne=v,Il(),u.close();const z=ha(),{canEdit:Ve}=z,oe=r.scope.activeOverrides.find(ut=>ut.module==="deployment"&&ut.status==="active"),He=oe?`<div class="pacom-banner pacom-banner--ok">
          <div class="pacom-banner-text">
            <span class="pacom-banner-title">临时提权生效中（系统部署 ｜ ${oe.durationHours}h）</span>
            <span class="pacom-banner-sub">审批人：${a(oe.approvedBy)} ｜ 到期自动收回：${a(oe.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${a(oe.reason)}</span>
          </div>
        </div>`:"",lt=Jn[v],mt=!!F.projects.length&&c.level!=="floor"&&["device_marking","device_groups","device_network"].includes(v),Ze=v==="device_marking"&&!mt,tt=v==="project_config"&&I!=="overview",rt=F.projects.length&&!tt?E.render({tree:F,session:r,scope:c,maxGranularity:lt.granularity,isOpen:T,placement:"content"}):"",ot=rn?.request,vt=ot&&cn(ot)?rn:void 0,ct=vt?.request.kind==="connection_probe"?[vt.request.objectId]:vt?.request.deviceIds??[],Ne=vt?`<details class="dep-receipts"><summary>逐对象回执（${vt.receipt.results.length} / ${ct.length}）</summary>
      ${ct.map(ut=>{const jt=vt.receipt.results.find(d=>d.targetId===ut),l=te.find(d=>d.id===ut)?.name??ye.find(d=>d.id===ut)?.name??ut;return`<p>${a(l)} · ${jt?{queued:"已排队",confirmed:"已确认",failed:"失败"}[jt.status]:"待回读"} ${jt?`<time>${a(jt.recordedAt)}</time> ${a(jt.message??"")}`:""}</p>`}).join("")}<button type="button" class="pacom-btn" data-refresh-diagnostic>刷新回执</button></details>`:"",Qe=(Yt?`<div class="pacom-alert-banner" style="display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">
           <span>${a(Yt)}</span>
           ${Ta?`<button type="button" class="pacom-btn pacom-btn--sm" data-dep-nav="${Ta.nav}">${a(Ta.label)}</button>`:""}
         </div>`:"")+Ne,Le=Sn?{dialogs:Dr(z,Sn),evidenceDock:""}:Wr(z);if(ja(e,"deployment",{scrollContext:[v,c,I,M,Q,N,ua,k,Be],menu:Al(),status:Ve?oe?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>',dock:Le.evidenceDock,dialogs:Le.dialogs,body:`
          ${Se?`<section class="pacom-unified-main"><div class="pacom-unified-inner"><h2 class="pacom-unified-title">项目配置</h2>
                <p role="status">已创建「${a(Se.name)}」，${a(H)}</p>
                <button type="button" class="pacom-btn" data-reload-created ${xe?"disabled":""}>重新读取项目</button>
                <button type="button" class="pacom-btn pacom-btn--ghost" data-return-projects ${xe?"disabled":""}>返回可访问项目</button></div></section>`:sn?`<section class="pacom-unified-main"><div class="pacom-unified-inner">
                  <h2 class="pacom-unified-title">项目配置</h2>
                  <p role="status">${sn.kind==="project"?"项目":"楼宇"}已删除。空间清单加载失败，请重新加载。</p>
                  <div><button type="button" class="pacom-btn" data-reload-after-deletion>重新加载空间清单</button></div>
                </div></section>`:Ze?`<div class="pacom-unified-main--canvas">
                  <div class="dep-canvas-topbar">
                    <div class="pacom-unified-head-copy">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <h2 class="pacom-unified-title">${lt.title}</h2>
                        ${je?`<button type="button" class="dep-return-pill" data-return-trail="1">${De("arrow-left",14)}<span>返回${a(je.label)}</span></button>`:""}
                      </div>
                      ${v==="project_config"&&!F.projects.length?"":`<p class="pacom-unified-subtitle">${lt.subtitle}</p>`}
                    </div>
                    <div class="pacom-unified-head-actions">
                      ${Ts(Ve)}
                    </div>
                  </div>
                  ${rt}
                  ${He}
                  ${Qe}
                  ${Xr(z)}
                </div>`:`
              <div class="pacom-unified-main">
                <div class="pacom-unified-inner">
                  ${tt?"":`<div class="pacom-unified-head pacom-unified-head--split">
                          <div class="pacom-unified-head-copy">
                            <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                              <h2 class="pacom-unified-title" ${v==="project_config"?'tabindex="-1" data-project-config-heading':""}>${lt.title}</h2>
                              ${je?`<button type="button" class="dep-return-pill" data-return-trail="1">${De("arrow-left",14)}<span>返回${a(je.label)}</span></button>`:""}
                            </div>
                            ${v==="project_config"&&!F.projects.length?"":`<p class="pacom-unified-subtitle">${lt.subtitle}</p>`}
                          </div>
                          <div class="pacom-unified-head-actions">
                            ${Ts(Ve)}
                          </div>
                        </div>`}
                  ${tt&&je?`<button type="button" class="dep-return-pill" data-return-trail>${De("arrow-left",14)} 返回${a(je.label)}</button>`:""}
                  ${rt}
                  ${He}
                  ${ht?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${a(ht)}</span></div>`:""}
                  ${Qe}
                  ${mt?zr(z,_e):v==="project_config"?tc(z,ut=>y.render(ut,Rs(ut.id)),ut=>m.render(is(ut))):v==="device_list"?Jr(z):v==="device_groups"?Qr(z):v==="device_network"?ec(z):v==="connections"?Pr(z):Or(z)}
                </div>
              </div>`}
      `}),Dl(),u.bind(e),x(),st){const{selector:ut,scrollTop:jt}=st;st=void 0;const l=e.querySelector("#deployment-content");l&&jt!==void 0&&(l.scrollTop=jt),(e.querySelector(ut)??e.querySelector("[data-project-location-current]"))?.focus({preventScroll:jt!==void 0})}}function Os(x,z){const Ve=x==="project"?!!t.deleteProject:!!t.deleteBuilding;It.deletion=fi(x,z,de,r.scope,Ve,ue,he)}function Yn(){const x=e.querySelector(".dep-object-danger"),z=It.deleteIssue??It.deletion?.status();if(!x||!z)return;const Ve=x.querySelector("[data-delete-reason]"),oe=x.querySelector("[data-retry-object-inventory]"),He=x.querySelector("[data-delete-proj], [data-delete-building]");oe===document.activeElement&&z.state!=="retry"&&Ve.focus({preventScroll:!0}),oe.hidden=z.state!=="retry",oe.disabled=It.saving,He.disabled=It.saving||z.state!=="ready",Ve.textContent=z.reason||"删除后将同时移除所属空间配置，无法撤销。"}async function ls(){const x=It;if(!x.deletion||x.saving||x.deleteIssue&&x.deleteIssue.state!=="retry")return;const z=()=>It===x&&e.isConnected;if(x.deleteIssue){const{kind:oe,id:He}=x.deletion;x.deleteIssue={state:"checking",reason:"正在重新核对权限和楼层清单…"},Yn();try{const[lt,mt]=await Promise.all([t.getSession(),t.getSpatialTree()]);if(!z())return;if(!lt)throw new Error("无权继续删除，请重新登录。");x.deletion=fi(oe,He,mt,lt.scope,!0,new Map,{}),x.deleteIssue=void 0}catch(lt){z()&&Ns(x,lt);return}}const Ve=x.deletion.readMissing(oe=>t.getFloorDevices(oe),z);Yn(),await Ve,z()&&Yn()}function Ns(x,z){const{status:Ve,detail:oe}=ca(z);x.deleteIssue={state:Ve==="forbidden"?"blocked":"retry",reason:oe||"删除未获确认，请重新核查。"},Yn()}function So(x,z){const Ve=It.deletion;if(!r.scope.canEditDeployment||!Ve||Ve.id!==z||Ve.kind!==x)return"无法核实该对象的删除权限。";const oe=It.deleteIssue??Ve.status();return oe.state==="ready"?"":oe.reason}async function Fl(x){if(It.saving)return;const z=It,Ve=x.kind==="delete_project"||x.kind==="delete_building";if(Ve){z.saving=!0;const oe=e.querySelector("[data-confirm-dialog-ok]");oe&&(oe.disabled=!0)}try{if(x.kind==="delete_project"){const oe=F.projects.find(mt=>mt.id===x.projectId);if(!oe||!t.deleteProject)throw new Error("当前对象不可删除。");const He=So("project",oe.id);if(He)throw new Error(He);const lt=F.projects.indexOf(oe);if(await t.deleteProject(oe.id),z!==It||!e.isConnected)return;z.saving=!1,pt(),I="overview",ht=`已删除项目「${oe?.name??x.projectId}」。`,await ns({kind:"project",index:lt})}else if(x.kind==="delete_building"){const oe=F.buildings.find(mt=>mt.id===x.buildingId);if(!oe||!t.deleteBuilding)throw new Error("当前对象不可删除。");const He=So("building",oe.id);if(He)throw new Error(He);const lt=F.buildings.filter(mt=>mt.projectId===oe.projectId).indexOf(oe);if(await t.deleteBuilding(oe.id),z!==It||!e.isConnected)return;z.saving=!1,pt(),I="overview",ht=`已删除楼宇「${oe?.name??x.buildingId}」。`,await ns({kind:"building",index:lt})}else if(x.kind==="delete_floor"){const oe=F.floors.find(tt=>tt.id===x.floorId),He=t.deleteFloor?.bind(t),lt=Ro(x.floorId,F,r.scope,!!He,ue.get(x.floorId),he[x.floorId]);if(lt||!He)throw new Error(lt||"无法删除楼层。");const mt=await t.getFloorDevices(x.floorId),Ze=Ro(x.floorId,F,r.scope,!0,mt,{state:"loaded"});if(Ze)throw new Error(Ze);if(Dt||N!==x.floorId)return;await He(x.floorId),pt(),I="building",ht=`已删除楼层「${oe?.name??x.floorId}」。`,await Rt()}else if(x.kind==="clear_floor_plan"){const oe=F.floors.find(He=>He.id===x.floorId);oe&&await t.upsertFloor?.({id:oe.id,buildingId:oe.buildingId,kind:oe.kind,level:oe.level,name:oe.name,areaSqm:oe.areaSqm,expectedPlanVersion:oe.plan?.planVersion??0,planImageUrl:null}),pt(),ht=`已清空「${oe?.name??""}」平面底图。`,await Rt()}else if(x.kind==="delete_zone"){const oe=F.zones.find(He=>He.id===x.zoneId);await t.deleteZone?.(x.zoneId,x.revision),oe&&m.removed(oe.floorId,oe.id),Qt===x.zoneId&&(Qt=null),st={selector:"[data-zone-choice]"},pt(),ht=`已删除功能区「${oe?.name??""}」。`,await Rt()}else if(x.kind==="delete_doc"){const oe=be.find(He=>He.id===x.docId);await t.deleteFloorDoc?.(x.docId),pt(),ht=`已移除工程资料「${oe?.name??""}」。`,await kt(),U()}else if(x.kind==="delete_device"){const oe=te.find(He=>He.id===x.deviceId);await t.deleteDeploymentDevice?.(x.deviceId),dt===x.deviceId&&(dt=null,wt=!1,Kt=!1,qt=null),pt(),ht=`已删除设备「${oe?.name??""}」（关联分组与灯点已同步清理）。`,await ba(),await kt(),U()}else if(x.kind==="delete_group"){const oe=J.find(He=>He.id===x.groupId);await t.deleteDeviceGroup?.(x.groupId),pt(),ht=`已删除设备分组「${oe?.name??""}」。`,await kt(),U()}else if(x.kind==="delete_connection"){const oe=ye.find(He=>He.id===x.connectionId);await t.deleteConnection?.(x.connectionId),pt(),ht=`已删除接入通道「${oe?.name??""}」。`,await ln(),U()}else x.kind==="restart_edge"&&(await t.restartEdgeService?.(x.projectId),pt(),ht="已下发「重启边缘服务」指令，边缘网关将在 5 秒内平滑重连。",U())}catch(oe){if(Ve&&z===It&&e.isConnected){z.saving=!1,Wt=null,Ns(z,oe),U(),(e.querySelector("[data-retry-object-inventory]:not([hidden])")??e.querySelector("[data-delete-reason]"))?.focus();return}if(Ve)return;pt(),$t(oe),U()}}let rs="binding";function Us(){if(wt=!1,Ft=!1,Kt=!1,U(),!dt)return;const x=CSS.escape(dt);(v==="device_list"?e.querySelector(rs==="binding"?`[data-view-binding="${x}"]`:`[data-object-actions="dep-device-${x}"]`):e.querySelector(`button.pacom-pin[data-pick-dev="${x}"]`)??e.querySelector("[data-toggle-hud-pool]"))?.focus({preventScroll:!0})}function Dl(){e.querySelector("[data-reload-created]")?.addEventListener("click",()=>{Se&&ho(Se)}),e.querySelector("[data-return-projects]")?.addEventListener("click",()=>{Se&&ho(Se,!0)}),e.querySelector("[data-reload-after-deletion]")?.addEventListener("click",l=>{sn&&(l.currentTarget.disabled=!0,ns(sn))}),e.querySelectorAll(".dep-action-popover").forEach(l=>{l.addEventListener("toggle",()=>{if(!l.matches(":popover-open"))return;const d=e.querySelector(`[popovertarget="${CSS.escape(l.id)}"]`);if(d){if(!CSS.supports("position-area","bottom span-left")){const w=d.getBoundingClientRect();l.style.left=Math.max(8,Math.min(w.right-l.offsetWidth,innerWidth-l.offsetWidth-8))+"px",l.style.top=(w.bottom+l.offsetHeight+8<innerHeight?w.bottom+4:Math.max(8,w.top-l.offsetHeight-4))+"px"}l.querySelector("button:not(:disabled)")?.focus({preventScroll:!0})}})});const x=I==="overview"&&v==="project_config"?M:Q,z=Ps.get(x)??{projectZoom:1,floorZoom:1,detail:!0};if(Ps.set(x,z),wo=Rr(e,z),e.querySelector("[data-refresh-diagnostic]")?.addEventListener("click",()=>{if(rn){const l=rn.request;En(l.kind,l.objectId,l.deviceIds,l.floorId,!0)}}),v==="project_config"&&I==="floor"){const l=F.floors.find(d=>d.id===N&&d.buildingId===Q);l&&y.bind(e,l,Rs(l.id),async d=>{if(!t.saveFloorManagementBoundary||d.floorId!==N||v!=="project_config")throw new Error("请返回原楼层后再保存管理范围。");const w=await t.saveFloorManagementBoundary(d);return F={...F,floors:F.floors.map(L=>L.id===w.id?w:L)},v==="project_config"&&I==="floor"&&N===w.id&&U(),w}),l&&m.bind(e,is(l),{save:d=>{if(!t.upsertZone||v!=="project_config"||I!=="floor"||N!==d.floorId)throw new Error("请返回原楼层后保存功能区。");return t.upsertZone(d)},saved:d=>{F={...F,zones:F.zones.some(w=>w.id===d.id)?F.zones.map(w=>w.id===d.id?d:w):[...F.zones,d]},v==="project_config"&&I==="floor"&&N===d.floorId&&(Pt(`已保存「${d.name}」的功能区轮廓。`),U(),e.querySelector("[data-zone-choice]")?.focus())},remove:Bs,reload:Rt})}E.bind(e,{onToggle:()=>{T=!T,U(),e.querySelector(T?"[data-global-space-search]":".pacom-path-trigger")?.focus()},onDismiss:()=>{T=!1},onPick:async l=>{Ct&&pt();const d=Ba(F,l,M);T=!1,ht="",Yt="",v==="project_config"&&jn(),(v==="connections"||v==="acceptance"||d.level==="project"||d.level==="all-projects")&&(b=d),v==="connections"&&(D="all",j="",pe=null,Ee=null),c=d,M=d.level==="all-projects"?"":d.projectId,d.level==="floor"?ga(d.floorId):(Q=d.level==="building"?d.buildingId:"",N="",dt=null,wt=!1,Ft=!1),v==="project_config"&&(I="overview",st={selector:"[data-project-config-heading]",scrollTop:Ke.get(M)}),je=null,await Promise.all([ba(),ln(),kt()]),U(),e.querySelector("button.pacom-path-trigger")?.focus({preventScroll:!0})}});const Ve=e.querySelector("[data-device-disclosure]");function oe(l){Y=l,e.querySelector("[data-device-entry]")?.setAttribute("aria-current",String(v.startsWith("device_")&&!l));const d=e.querySelector("#dep-device-children");d&&(d.hidden=!l),Ve?.setAttribute("aria-expanded",String(l)),Ve?.setAttribute("aria-label",l?"收起设备部署子菜单":"展开设备部署子菜单")}Ve?.addEventListener("click",()=>oe(!Y)),e.querySelector("[data-device-entry]")?.addEventListener("click",()=>{oe(!0);const l=v.startsWith("device_")?v:"device_marking",d=e.querySelector(`.pacom-unified-rail [data-dep-nav="${l}"]`);l===v?d?.focus():d?.click()}),e.querySelector("[data-pick-target]")?.addEventListener("click",l=>{pt(),Sn=l.currentTarget.dataset.pickTarget==="group"?"group":"device",U()}),e.querySelector("[data-target-floor-form]")?.addEventListener("submit",async l=>{l.preventDefault();const d=Sn,w=String(new FormData(l.currentTarget).get("target")??"");if(!d||!r.scope.canEditDeployment||!vn(ha()).some(we=>we.id===w))return;const L=c;pt(),ga(w),je={nav:v,label:Jn[v].title,scope:L,floorId:w},await kt(),U(),e.querySelector(d==="group"?"[data-open-new-group]":"[data-open-new-dev]")?.click()}),e.querySelectorAll("[data-deploy-floor]").forEach(l=>{l.onclick=async()=>{const d=l.dataset.deployFloor,w=c;F.floors.some(L=>L.id===d)&&(ga(d),je={nav:v,label:"楼层列表",scope:w,floorId:d},await kt(),U(),e.querySelector("[data-return-trail]")?.focus({preventScroll:!0}))}}),e.querySelectorAll("[data-dep-nav]").forEach(l=>{l.addEventListener("click",async()=>{const d=l.dataset.depNav??"project_config",w=!!l.closest(".pacom-unified-rail"),L=d==="connections"&&w;if(!(v===d&&w&&!L)){if(L&&(b=c,D=Mn(ye,c,r.scope).some(Vo)?"attention":"all",j="",pe=null),d.startsWith("device_")&&(Y=!0),jn(),Ct&&pt(),v=d,wt=!1,Ft=!1,qe=!1,Ee=null,Ue=!1,je=null,ht="",Tt="",Yt="",Ta=null,d==="project_config"){_s(gt),await Rt();return}if((d==="acceptance"||d==="connections")&&(c.level==="all-projects"?b=c:(b.level==="all-projects"||b.projectId!==M)&&(b=Ba(F,void 0,M)),c=b),c.level==="floor"?ga(c.floorId):(N="",Q=c.level==="building"?c.buildingId:"",dt=null),Kn(),await Promise.all([ba(),ln()]),await kt(),U(),w){const we=L&&D==="attention"?"[data-conn-status-filter]":`.pacom-unified-rail [data-dep-nav="${d}"]`;e.querySelector(we)?.focus({preventScroll:!0})}}})}),e.querySelector("[data-return-trail]")?.addEventListener("click",async()=>{if(!je)return;const{nav:l,projectOrigin:d,scope:w,deviceId:L,floorId:we}=je;if(w&&(c=Ba(F,w,M),(l==="connections"||l==="acceptance")&&(b=c),N=c.level==="floor"?c.floorId:"",Q=c.level==="floor"||c.level==="building"?c.buildingId:"",c.level!=="all-projects"&&(M=c.projectId),wt=!1,dt=null),je=null,v=l,ht="",Tt="",Yt="",l==="project_config"){_s(d),await Rt();return}await ba(),l==="connections"&&await ln(),await kt(),U(),we&&e.querySelector(`[data-deploy-floor="${CSS.escape(we)}"], [data-matrix-floor="${CSS.escape(we)}"]`)?.focus(),L&&e.querySelector(`[data-open-scoped-device="${CSS.escape(L)}"], [data-topo-jump="${CSS.escape(L)}"], [data-matrix-device="${CSS.escape(L)}"]`)?.focus(),dt&&e.querySelector(`[data-topo-jump="${CSS.escape(dt)}"]`)?.focus({preventScroll:!0})}),e.querySelector("[data-dismiss-canvas-notice]")?.addEventListener("click",()=>{Tt="",U()}),e.querySelector("[data-toggle-l2-more]")?.addEventListener("click",l=>{l.stopPropagation(),Ue=!Ue,U()}),e.querySelector("[data-batch-fill-area]")?.addEventListener("click",()=>{Ue=!1,xt=!xt,U()}),e.querySelectorAll("[data-batch-area-opt]").forEach(l=>{l.addEventListener("change",()=>{l.dataset.batchAreaOpt==="below"&&(Nt=l.checked),l.dataset.batchAreaOpt==="roof"&&(aa=l.checked),U()})}),e.querySelector("[data-close-batch-area]")?.addEventListener("click",()=>{xt=!1,U()}),e.querySelector("[data-apply-batch-area]")?.addEventListener("submit",async l=>{l.preventDefault();const d=l.currentTarget,w=d.dataset.applyBatchArea,L=Number(new FormData(d).get("batchStdArea")??0);if(!Number.isFinite(L)||L<=0)return;const we=va(w).filter(Ae=>Ae.areaSqm?!1:Ae.kind==="above"?!0:Ae.kind==="below"?Nt:Ae.kind==="roof"?aa:!1);if(we.length===0){$t("当前勾选范围内没有空缺面积的楼层。"),U();return}try{for(const Ae of we)await t.upsertFloor?.({id:Ae.id,buildingId:Ae.buildingId,kind:Ae.kind,level:Ae.level,name:Ae.name,areaSqm:L});xt=!1,Pt(`已为 ${we.length} 个楼层（${we.map(Ae=>Ae.name).slice(0,4).join("、")}${we.length>4?" 等":""}）批量填入面积 ${L} m²。`),await Rt()}catch(Ae){$t(Ae),U()}}),e.querySelectorAll("[data-drill-building]").forEach(l=>{const d=async()=>{const w=l.dataset.drillBuilding;if(!w)return;const L=F.buildings.find(we=>we.id===w);L&&(jn(),M=L.projectId,Q=L.id,N="",dt=null,wt=!1,Ft=!1,Ue=!1,at="all",nt="",I="building",st={selector:"[data-project-location-current]",scrollTop:Ke.get(L.id)},Kn(),await ba(),await kt(),U())};l.addEventListener("click",w=>{const L=w.target?.closest("button, label, input");L&&L!==l||d()}),l.addEventListener("keydown",w=>{!(l instanceof HTMLButtonElement)&&(w.key==="Enter"||w.key===" ")&&w.target===l&&(w.preventDefault(),d())})}),e.querySelectorAll("[data-proj-drill]").forEach(l=>{l.addEventListener("click",()=>{const d=l.dataset.projDrill??"overview";st=d==="building"?{selector:`[data-drill-floor-btn="${CSS.escape(N)}"]`,scrollTop:Ke.get(Q)}:{selector:`[data-drill-building="${CSS.escape(Q)}"]`,scrollTop:Ke.get(M)},I=d,Kn(),Qt=null,Ue=!1,ht="",Yt="",Ta=null,U()})}),e.querySelector("[data-switch-drill-building]")?.addEventListener("change",async l=>{const d=l.currentTarget.value,w=F.buildings.find(L=>L.id===d);!d||!w||(jn(),M=w.projectId,Q=w.id,N="",dt=null,wt=!1,Ft=!1,Ue=!1,at="all",nt="",st={selector:"[data-switch-drill-building]",scrollTop:Ke.get(w.id)},Kn(),await ba(),await kt(),U())});const He=async l=>{F.floors.some(d=>d.id===l&&d.buildingId===Q)&&(jn(),ga(l),I="floor",st={selector:"[data-rail-pick][aria-pressed=true]"},await kt(),U())};e.querySelectorAll("[data-drill-floor]").forEach(l=>{l.addEventListener("click",d=>{if(d.target?.closest("button, label, input, [data-stop-row]"))return;const w=l.dataset.drillFloor;w&&He(w)})}),e.querySelectorAll("[data-drill-floor-btn]").forEach(l=>{l.addEventListener("click",d=>{d.stopPropagation();const w=l.dataset.drillFloorBtn;w&&He(w).then(()=>{l.hasAttribute("data-rail-pick")&&e.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0})})})}),e.querySelectorAll("[data-floor-list-filter]").forEach(l=>{l.addEventListener("click",()=>{at=l.dataset.floorListFilter??"all",U()})}),Ma(e.querySelector("[data-floor-list-search]"),l=>{nt=l.currentTarget.value,U();const d=e.querySelector("[data-floor-list-search]");d&&(d.focus(),d.setSelectionRange(nt.length,nt.length))}),e.querySelectorAll("[data-floor-detail-tab]").forEach(l=>{l.addEventListener("click",()=>{xa=l.dataset.floorDetailTab??"zones",U()})}),e.querySelectorAll("[data-jump-floor-marking]").forEach(l=>{l.addEventListener("click",async d=>{d.stopPropagation();const w=l.dataset.jumpFloorMarking,L=F.floors.find(we=>we.id===w&&we.buildingId===Q);L&&(je={nav:"project_config",label:`${L.name} 配置`,projectOrigin:{level:"floor",projectId:M,buildingId:Q,floorId:L.id}},ga(L.id),v="device_marking",await kt(),U())})}),e.querySelector("[data-jump-floor-config]")?.addEventListener("click",async l=>{const d=l.currentTarget.dataset.jumpFloorConfig;d&&ga(d),v="project_config",I=d?"floor":"overview",je=null,await kt(),U()}),e.querySelectorAll("dialog").forEach(l=>{l.addEventListener("cancel",d=>{d.target===l&&(d.preventDefault(),!It.saving&&(La?La=null:go(),U()))})}),e.querySelectorAll("[data-close-modals]").forEach(l=>{l.addEventListener("click",()=>{It.saving||(go(),U())})}),e.querySelectorAll("[data-modal-scrim]").forEach(l=>{l.addEventListener("click",d=>{d.target===l&&!It.saving&&(go(),U())})}),e.querySelector("[data-confirm-dialog-ok]")?.addEventListener("click",()=>{Wt&&Fl(Wt.action)}),e.querySelectorAll("[data-open-new-proj]").forEach(l=>{l.addEventListener("click",()=>{pt(),ft=!0,bt=oi(),l.focus({preventScroll:!0}),U()})}),e.querySelector("[data-open-edit-proj]")?.addEventListener("click",()=>{pt(),It.project=F.projects.find(l=>l.id===M),On=!0,Os("project",M),U(),ls()}),e.querySelectorAll("[data-open-new-bld]").forEach(l=>{l.addEventListener("click",()=>{!r.scope.canEditDeployment||!i.createBuilding||!F.projects.some(d=>d.id===M)||(pt(),co=!0,U())})}),e.querySelectorAll("[data-edit-building]").forEach(l=>{l.addEventListener("click",d=>{d.stopPropagation(),Ue=!1,pt(),za=l.dataset.editBuilding??null,It.building=F.buildings.find(w=>w.id===za),za&&Os("building",za),l.focus({preventScroll:!0}),U(),ls()})}),e.querySelector("[data-open-new-floor]")?.addEventListener("click",()=>{pt(),po=!0,U()}),e.querySelector("[data-open-batch-modal]")?.addEventListener("click",()=>{pt(),Ue=!1,an=!0,U()}),e.querySelectorAll("[data-open-new-dev]").forEach(l=>{l.addEventListener("click",()=>{pt(),uo=!0,U()})}),e.querySelector("[data-open-new-group]")?.addEventListener("click",()=>{pt(),Bt={mode:"create",track:"mesh_auto",draftName:"",draftType:Is.mesh_auto[0],draftMemberIds:[]},U()}),e.querySelectorAll("[data-edit-group]").forEach(l=>{l.addEventListener("click",()=>{const d=J.find(w=>w.id===l.dataset.editGroup);d&&(pt(),Bt={mode:"edit",groupId:d.id,track:d.track,draftName:d.name,draftType:d.groupType,draftMemberIds:[...d.deviceIds]},U())})}),e.querySelector("[data-group-draft-name]")?.addEventListener("input",l=>{Bt&&(Bt.draftName=l.currentTarget.value)}),e.querySelector("[data-group-draft-type]")?.addEventListener("change",l=>{Bt&&(Bt.draftType=l.currentTarget.value)}),e.querySelectorAll("[data-group-draft-member]").forEach(l=>{l.addEventListener("change",()=>{if(!Bt)return;const d=new Set(Bt.draftMemberIds);l.checked?d.add(l.value):d.delete(l.value),Bt.draftMemberIds=Array.from(d),Re="",U()})}),e.querySelector("[data-group-modal-track]")?.addEventListener("change",l=>{if(!Bt)return;const d=l.currentTarget.value??"mesh_auto",w=Is[d],L=w.includes(Bt.draftType)?Bt.draftType:w[0],we=new Set((d==="mesh_auto"?te.filter(Xa):te).map(Ae=>Ae.id));Bt={...Bt,track:d,draftType:L,draftMemberIds:Bt.draftMemberIds.filter(Ae=>we.has(Ae))},U()}),e.querySelector("[data-open-new-conn]")?.addEventListener("click",()=>{pt(),qe=!1,Ee=null,Wn={mode:"create"};const l=c;xn={projectId:l.level==="all-projects"?"":l.projectId,name:"",protocol:"bacnet_ip",endpoint:"",buildingId:l.level==="building"||l.level==="floor"?l.buildingId:"",floorId:l.level==="floor"?l.floorId:""},U()}),e.querySelectorAll("[data-edit-conn]").forEach(l=>{l.addEventListener("click",()=>{const d=l.dataset.editConn;d&&(pt(),Ee=null,Wn={mode:"edit",connectionId:d},U())})}),e.querySelectorAll("[data-open-freeze-floor]").forEach(l=>{l.addEventListener("click",()=>{const d=l.dataset.openFreezeFloor??"";pt(),Zn=d||N,on=!0,U()})});const lt=e.querySelector("form.dep-object-form");lt&&_l(lt),e.querySelector("[data-delete-proj]")?.addEventListener("click",l=>{const d=l.currentTarget.dataset.deleteProj,w=F.projects.find(L=>L.id===d);!d||!w||So("project",d)||(Wt={title:`删除项目「${w.name}」`,body:"将同时移除该项目下的全部楼宇、楼层与功能区配置，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_project",projectId:d}},U())}),e.querySelector("[data-delete-building]")?.addEventListener("click",l=>{const d=l.currentTarget.dataset.deleteBuilding,w=F.buildings.find(L=>L.id===d);!d||!w||So("building",d)||(Wt={title:`删除楼宇「${w.name}」`,body:"将同步删除该楼宇下的全部楼层底图与功能区配置，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_building",buildingId:d}},U())}),e.querySelectorAll("[data-fill-missing-floors]").forEach(l=>{l.addEventListener("click",async d=>{d.stopPropagation(),Ue=!1;const w=l.dataset.fillMissingFloors;if(w)try{const L=await Cl(w);Pt(L>0?`已自动补齐 ${L} 个楼层。`:"当前楼宇楼层已完整。"),await Rt()}catch(L){$t(L),U()}})}),e.querySelector("[data-create-floor]")?.addEventListener("submit",async l=>{l.preventDefault();const d=l.currentTarget,w=d.dataset.createFloor,L=new FormData(d),we=String(L.get("fName")??"").trim().toUpperCase(),Ae=String(L.get("fArea")??"").trim();if(Xo={name:we,area:Ae},!we)return;const et=fn(we)??we;if(va(w).some(ta=>(fn(ta.name)??ta.name.toUpperCase())===et)){Re=`楼层「${we}」已存在，请使用其他名称。`,U(),e.querySelector('[data-create-floor] input[name="fName"]')?.focus();return}const At=jo(we),Mt=At>=999?"roof":At<0?"below":"above",Et=At>=999?99:At||1;try{const ta=await t.upsertFloor?.({buildingId:w,kind:Mt,level:Et,name:we,areaSqm:Ae?Number(Ae):null});pt(),ta&&(N=ta.id),ht=`已新增楼层「${we}」，可继续添加楼层或点击行内「配置」进入单层底图工作台。`,await Rt()}catch(ta){Re=Xt(ta),U()}}),e.querySelector("[data-save-floor]")?.addEventListener("submit",async l=>{l.preventDefault();const d=l.currentTarget,w=d.dataset.saveFloor,L=F.floors.find(ia=>ia.id===w);if(!L)return;const we=new FormData(d),Ae=String(we.get("fName")??"").trim()||L.name,et=String(we.get("fArea")??"").trim(),yt=fn(Ae)??Ae.toUpperCase();if(va(L.buildingId).some(ia=>ia.id!==L.id&&(fn(ia.name)??ia.name.toUpperCase())===yt)){Yt=`楼层「${Ae}」已存在，请避免重复命名。`,U();return}const Mt=jo(Ae),Et=Mt>=999?"roof":Mt<0?"below":"above",ta=Mt>=999?99:Mt||L.level;try{await t.upsertFloor?.({id:L.id,buildingId:L.buildingId,kind:Et,level:ta,name:Ae,areaSqm:et?Number(et):null}),ht=`已保存楼层「${Ae}」属性。`,await Rt()}catch(ia){$t(ia),U()}}),e.querySelector("[data-delete-floor]")?.addEventListener("click",l=>{const d=l.currentTarget.dataset.deleteFloor,w=F.floors.find(we=>we.id===d);if(!d||!w)return;const L=Ro(d,F,r.scope,!!t.deleteFloor,ue.get(d),he[d]);if(L){$t(L),U();return}pt(),Wt={title:`删除楼层「${w.name}」`,body:"将同时移除本层的平面底图与功能区划分，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_floor",floorId:d}},U()});async function mt(l,d){const w=F.floors.find(L=>L.id===l);if(w)try{const L=await Bo(d,1800,.84);await t.upsertFloor?.({id:w.id,buildingId:w.buildingId,kind:w.kind,level:w.level,name:w.name,areaSqm:w.areaSqm,expectedPlanVersion:w.plan?.planVersion??0,planImageUrl:L}),Ye?.floorId===w.id&&(Ye=null),Pt(`已更新「${w.name}」平面底图（${d.name}）。`),await Rt()}catch(L){$t(L),U()}}e.querySelectorAll("[data-upload-floor]").forEach(l=>{l.addEventListener("change",()=>{const d=l.dataset.uploadFloor,w=l.files?.[0];d&&w&&mt(d,w)})});const Ze=e.querySelector("[data-single-floor-drop]");Ze&&r.scope.canEditDeployment&&i.spatial&&(Ze.addEventListener("dragover",l=>{l.preventDefault(),Ze.classList.add("is-drop-active")}),Ze.addEventListener("dragleave",()=>{Ze.classList.remove("is-drop-active")}),Ze.addEventListener("drop",l=>{l.preventDefault(),Ze.classList.remove("is-drop-active");const d=Ze.dataset.singleFloorDrop,w=Array.from(l.dataTransfer?.files??[]).find(L=>L.type.startsWith("image/"));d&&w&&mt(d,w)})),e.querySelector("[data-clear-floor-plan]")?.addEventListener("click",l=>{const d=l.currentTarget.dataset.clearFloorPlan,w=F.floors.find(L=>L.id===d);!d||!w||(pt(),Wt={title:`清空「${w.name}」平面底图`,body:"清空后本层将回到无图状态（不会删除已绑定的设备物理安装记录）。确认清空吗？",confirmLabel:"确认清空",danger:!0,action:{kind:"clear_floor_plan",floorId:d}},U())}),e.querySelectorAll("[data-open-lightbox]").forEach(l=>{l.addEventListener("click",d=>{d.stopPropagation();const w=l.dataset.lbTitle??"平面底图预览",L=l.dataset.lbSrc??"";L&&(La={title:w,imageUrl:L},U())})}),e.querySelector("[data-close-lightbox]")?.addEventListener("click",()=>{La=null,U()}),e.querySelector("[data-lightbox-scrim]")?.addEventListener("click",l=>{l.target===l.currentTarget&&(La=null,U())});function tt(l,d){if(!l||d.length===0)return;const w=va(l),L=new Map;w.forEach(we=>{const Ae=fn(we.name)??we.name.toUpperCase();L.set(Ae,L.has(Ae)?null:we)}),!nn&&(sa.push(...d.map(we=>{const Ae=fn(we.name),et=Ae?L.get(Ae):void 0;return{id:crypto.randomUUID(),file:we,matchedFloorId:et?.id??null,error:we.type&&!we.type.startsWith("image/")?"文件不是图片，请移除后选择楼层图":void 0}})),Re="",an=!0,U())}e.querySelector("[data-batch-upload-floors]")?.addEventListener("change",l=>{const d=l.currentTarget;tt(d.dataset.batchUploadFloors??"",Array.from(d.files??[]))});const rt=e.querySelector("[data-batch-dropzone]");rt&&r.scope.canEditDeployment&&i.spatial&&(rt.addEventListener("dragover",l=>{l.preventDefault(),Nn||(Nn=!0,rt.style.borderColor="var(--pacom-accent-solid)",rt.style.background="var(--pacom-accent-soft)")}),rt.addEventListener("dragleave",()=>{Nn=!1,rt.style.borderColor="",rt.style.background=""}),rt.addEventListener("drop",l=>{l.preventDefault(),Nn=!1;const d=Array.from(l.dataTransfer?.files??[]);tt(rt.dataset.batchDropzone??"",d)})),e.querySelectorAll("[data-batch-override-floor]").forEach(l=>{l.addEventListener("change",()=>{const d=sa.find(w=>w.id===l.dataset.batchOverrideFloor);d&&(d.matchedFloorId=l.value||null,U())})}),e.querySelector("[data-cancel-batch-upload]")?.addEventListener("click",()=>{sa=[],U()}),e.querySelectorAll("[data-remove-batch-file]").forEach(l=>{l.onclick=()=>{nn||(sa=sa.filter(d=>d.id!==l.dataset.removeBatchFile),U())}}),e.querySelector("[data-confirm-batch-upload]")?.addEventListener("click",async()=>{if(nn||!r.scope.canEditDeployment||!t.upsertFloor)return;const l=va(Q);if(!Oi(sa,l).ready){Re="请逐张选择不同的目标楼层，或移除不需要的文件。",U();return}const d=[...sa];nn=!0,Re="",U();for(const w of d){const L=l.find(we=>we.id===w.matchedFloorId);try{if(!r.scope.allowedFloorIds.includes(L.id))throw new Error("当前账号无法更换该楼层图纸");const we=await Bo(w.file,1800,.84);await t.upsertFloor({id:L.id,buildingId:L.buildingId,kind:L.kind,level:L.level,name:L.name,areaSqm:L.areaSqm,expectedPlanVersion:L.plan?.planVersion??0,planImageUrl:we}),sa=sa.filter(Ae=>Ae.id!==w.id),Un.push(`${w.file.name} → ${L.name}`),Ye?.floorId===L.id&&(Ye=null)}catch(we){w.error=Xt(we)}}nn=!1,sa.length?Re="以下文件未导入。成功文件已单独记录，重试只处理剩余文件。":(ht=`已导入 ${Un.length} 张底图：${Un.join("、")}。`,pt()),await Rt(),an||Ms()}),e.querySelectorAll("[data-apply-zone-tpl]").forEach(l=>{l.addEventListener("click",async()=>{const d=tl.find(L=>L.key===l.dataset.applyZoneTpl),w=F.floors.find(L=>L.id===l.dataset.tplFloor);if(!(!d||!w))try{for(const L of d.items)await t.upsertZone?.({floorId:w.id,name:`${w.name} ${L.suffix}`,category:L.category});ht=`已按「${d.label}」模板为 ${w.name} 创建 ${d.items.length} 个功能区。`,await Rt()}catch(L){$t(L),U()}})}),e.querySelector("[data-attach-doc]")?.addEventListener("change",async l=>{const d=l.currentTarget,w=d.dataset.attachDoc,L=d.files?.[0],we=F.floors.find(et=>et.id===w);if(!w||!L||!we||!t.attachFloorDoc)return;const Ae=L.size>=1024*1024?`${(L.size/(1024*1024)).toFixed(1)} MB`:`${Math.max(1,Math.round(L.size/1024))} KB`;try{if(!L.size||L.size>4*1024*1024)throw new Error("请选择非空且不超过 4 MB 的工程资料。");pl(L.name,L.type);const et=await nl(L);if(Dt||N!==w)return;await t.attachFloorDoc({floorId:w,name:L.name,category:Cr(L.name),boundScope:`${we.name} ｜ 工程资料`,planVersion:we.plan?.planVersion,updatedAt:new Date().toISOString().slice(0,10),size:Ae,fileUrl:et,mimeType:L.type||void 0}),ht=`已为 ${we.name} 关联文档「${L.name}」。`,await kt(),U()}catch(et){$t(et),U()}}),e.querySelectorAll("[data-doc-category]").forEach(l=>{l.addEventListener("change",async()=>{const d=l.dataset.docCategory;if(!(!d||!t.updateFloorDocCategory))try{await t.updateFloorDocCategory(d,l.value),ht=`已更新资料分类为「${l.value}」。`,await kt(),U()}catch(w){$t(w),U()}})}),e.querySelectorAll("[data-del-doc]").forEach(l=>{l.addEventListener("click",()=>{const d=l.dataset.delDoc,w=be.find(L=>L.id===d);!d||!w||(pt(),Wt={title:`移除工程资料「${w.name}」`,body:"移除后将不再在此楼层的工程资料列表中显示，确认移除吗？",confirmLabel:"确认移除",danger:!0,action:{kind:"delete_doc",docId:d}},U())})}),e.querySelectorAll("[data-preview-doc]").forEach(l=>{l.addEventListener("click",async()=>{const d=be.find(L=>L.id===l.dataset.previewDoc);if(!d)return;const w=Pe;try{const L=await ul(t,d);if(Dt||w!==Pe||N!==d.floorId||!be.some(we=>we.id===d.id))return;L.type.startsWith("image/")&&!d.name.toLowerCase().endsWith(".dwg")?La={title:d.name,imageUrl:L.url}:(ml(d.name,L.blob),ht="已下载工程附件「"+d.name+"」。")}catch(L){if(Dt||w!==Pe)return;$t(L)}U()})}),e.querySelector("[data-add-zone]")?.addEventListener("submit",async l=>{l.preventDefault();const d=l.currentTarget.dataset.addZone,w=new FormData(l.currentTarget),L=String(w.get("zoneName")??"").trim(),we=String(w.get("zoneCat")??"office");if(L)try{await t.upsertZone?.({floorId:d,name:L,category:we}),ht=`已添加功能区「${L}」。`,await Rt()}catch(Ae){$t(Ae),U()}}),e.querySelectorAll("[data-zone-list-draw]").forEach(l=>{l.addEventListener("click",()=>{const d=F.floors.find(L=>L.id===N),w=F.zones.find(L=>L.id===l.dataset.zoneListDraw&&L.floorId===N);!d||!w||!is(d).canWrite(w.id)||(m.open(d,w),U(),e.querySelector("[data-zone-name], [data-zone-reload]")?.focus())})}),e.querySelectorAll("[data-edit-zone]").forEach(l=>{l.addEventListener("click",()=>{Qt=l.dataset.editZone??null,U()})}),e.querySelector("[data-cancel-edit-zone]")?.addEventListener("click",()=>{Qt=null,U()}),e.querySelector("[data-save-edit-zone]")?.addEventListener("submit",async l=>{l.preventDefault();const d=l.currentTarget,w=new FormData(d),L=String(w.get("zName")??"").trim(),we=String(w.get("zCat")??"office");if(L)try{await t.upsertZone?.({id:d.dataset.saveEditZone,floorId:d.dataset.zoneFloor,name:L,category:we,expectedRevision:F.zones.find(Ae=>Ae.id===d.dataset.saveEditZone)?.revision??0}),Qt=null,ht=`已更新功能区「${L}」。`,await Rt()}catch(Ae){$t(Ae),U()}}),e.querySelectorAll("[data-del-zone]").forEach(l=>{l.addEventListener("click",()=>{const d=l.dataset.delZone,w=F.zones.find(L=>L.id===d);w&&Bs(w)})}),e.querySelectorAll("[data-open-copy-zones]").forEach(l=>{l.addEventListener("click",()=>{const d=l.dataset.openCopyZones??null;pt(),Hn=d,Ea=new Set,U()})}),e.querySelectorAll("[data-copy-preset]").forEach(l=>{l.addEventListener("click",()=>{const d=l.dataset.copyPreset,w=va(Q).filter(L=>L.id!==Hn);d==="empty"?Ea=new Set(w.filter(L=>L.kind==="above"&&F.zones.filter(we=>we.floorId===L.id).length===0).map(L=>L.id)):d==="above"?Ea=new Set(w.filter(L=>L.kind==="above").map(L=>L.id)):Ea.clear(),U()})}),e.querySelectorAll("[data-copy-target-floor]").forEach(l=>{l.addEventListener("change",()=>{const d=l.dataset.copyTargetFloor;d&&(l.checked?Ea.add(d):Ea.delete(d),U())})}),e.querySelector("[data-confirm-copy-zones]")?.addEventListener("click",async l=>{const d=l.currentTarget.dataset.confirmCopyZones,w=Array.from(Ea);if(!(!d||w.length===0))try{const L=await t.copyZonesToFloors?.(d,w)??0;pt(),Ea.clear(),ht=`已将当前层功能区复用至 ${w.length} 个目标楼层（共新增 ${L} 个功能区）。`,await Rt()}catch(L){$t(L),U()}}),e.querySelectorAll("[data-scrubber-floor]").forEach(l=>{l.addEventListener("click",async()=>{const d=l.dataset.scrubberFloor;d&&(ga(d),await kt(),U(),e.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0}))})}),e.querySelector("[data-compact-search]")?.addEventListener("click",()=>{Lt=!0,U(),e.querySelector("[data-dep-canvas-search]")?.focus()});const ot=e.querySelector("[data-dep-canvas-search]");ot?.addEventListener("focus",()=>{Lt||(Lt=!0,U(),e.querySelector("[data-dep-canvas-search]")?.focus())}),Ma(ot,l=>{Ut=l.currentTarget.value,Lt=!0,U();const d=e.querySelector("[data-dep-canvas-search]");d&&(d.focus(),d.setSelectionRange(Ut.length,Ut.length))}),e.querySelector("[data-toggle-hud-pool]")?.addEventListener("click",()=>{Lt=!Lt,U()}),e.querySelector("[data-close-hud-pool]")?.addEventListener("click",()=>{Lt=!1,U();const l=e.querySelector("[data-compact-search]");(l?.getClientRects().length?l:e.querySelector("[data-toggle-hud-pool]"))?.focus()}),e.querySelectorAll("[data-dev-filter]").forEach(l=>{l.addEventListener("click",()=>{ea=l.dataset.devFilter??"all",U()})}),e.querySelectorAll("[data-brush]").forEach(l=>{l.addEventListener("click",()=>{Gt=l.dataset.brush??"device",U()})}),e.querySelectorAll("[data-dep-zoom]").forEach(l=>{l.addEventListener("click",()=>{const d=l.dataset.depZoom;d==="in"?Ht=Math.min(2.6,Number((Ht+.2).toFixed(2))):d==="out"?Ht=Math.max(.6,Number((Ht-.2).toFixed(2))):(Ht=1,pa=0,St=0),$o()})});const vt=e.querySelector('[data-role="dep-stage"]');if(vt&&!Ft){let l=!1,d=0,w=0,L=0,we=0;vt.addEventListener("pointerdown",et=>{et.target?.closest("button, input, select, .pacom-hud-search-wrap, .dep-canvas-mode-pill, .dep-canvas-toast")||(l=!0,d=et.clientX,w=et.clientY,L=pa,we=St,vt.classList.add("is-panning"),vt.setPointerCapture?.(et.pointerId))}),vt.addEventListener("pointermove",et=>{l&&(pa=L+(et.clientX-d),St=we+(et.clientY-w),$o())});const Ae=()=>{l&&(l=!1,vt.classList.remove("is-panning"))};vt.addEventListener("pointerup",Ae),vt.addEventListener("pointercancel",Ae),vt.addEventListener("wheel",et=>{et.preventDefault();const yt=et.deltaY<0?.12:-.12;Ht=Math.max(.6,Math.min(2.6,Number((Ht+yt).toFixed(2)))),$o()},{passive:!1}),vt.addEventListener("dblclick",et=>{et.target?.closest("button")||(Ht=1,pa=0,St=0,$o())})}e.querySelectorAll("[data-drag-pin]").forEach(l=>{l.addEventListener("pointerdown",d=>{if(d.button!==0||Ft||Gt!=="device"||!r.scope.canEditDeployment)return;const w=e.querySelector('[data-role="deploy-plan"]');if(!w)return;const L=l.dataset.dragPin,we=l.style.left,Ae=l.style.top,et=d.clientX,yt=d.clientY;let At=!1,Mt=.5,Et=.5;const ta=la=>{const dn=Math.hypot(la.clientX-et,la.clientY-yt);if(!At&&dn<5)return;At=!0,l.classList.add("is-dragging");const Ln=w.getBoundingClientRect();Mt=Math.max(.02,Math.min(.98,(la.clientX-Ln.left)/Ln.width)),Et=Math.max(.02,Math.min(.98,(la.clientY-Ln.top)/Ln.height)),l.style.left=`${(Mt*100).toFixed(2)}%`,l.style.top=`${(Et*100).toFixed(2)}%`},ia=()=>{mo=void 0,window.removeEventListener("pointermove",ta),window.removeEventListener("pointerup",Vs),window.removeEventListener("pointercancel",Ca),l.classList.remove("is-dragging")},Ca=()=>{ia(),l.style.left=we,l.style.top=Ae};mo=Ca;const Vs=async()=>{if(ia(),Dt||!At)return;Oe=!0,window.setTimeout(()=>{Oe=!1},120);const la=te.find(dn=>dn.id===L);if(la){if(la.planPoint&&Math.abs(la.planPoint.x-Mt)<.001&&Math.abs(la.planPoint.y-Et)<.001){l.style.left=we,l.style.top=Ae;return}try{const dn=F.floors.find(Ln=>Ln.id===N)?.plan?.planVersion??1;await t.updateDevicePlanPoint({deviceId:la.id,floorId:N,planVersion:dn,x:Mt,y:Et,expectedVersion:la.version}),Pt(`已拖拽微调「${la.name}」坐标（硬件绑定与物理复核保持不变）。`),await kt(),U()}catch(dn){l.style.left=we,l.style.top=Ae,$t(dn),U()}}};window.addEventListener("pointermove",ta),window.addEventListener("pointerup",Vs),window.addEventListener("pointercancel",Ca)})}),Ma(e.querySelector("[data-list-search]"),l=>{ka=l.currentTarget.value,U();const d=e.querySelector("[data-list-search]");d&&(d.focus(),d.setSelectionRange(ka.length,ka.length))}),e.querySelector("[data-list-filter]")?.addEventListener("change",l=>{W=l.currentTarget.value??"all",U()}),e.querySelector("[data-list-cat-filter]")?.addEventListener("change",l=>{ie=l.currentTarget.value??"all",U()}),e.querySelector("[data-clear-list-filter]")?.addEventListener("click",()=>{ka="",W="all",ie="all",U()}),e.querySelectorAll("[data-refresh-dep]").forEach(l=>{l.addEventListener("click",async()=>{await Rt(),e.querySelector("[data-refresh-dep]")?.focus({preventScroll:!0})})}),e.querySelector("[data-create-dev]")?.addEventListener("submit",async l=>{if(l.preventDefault(),!t.createDeploymentDevice)return;const d=new FormData(l.currentTarget),w=String(d.get("devName")??"").trim(),L=String(d.get("devPreset")??"sensor"),we=String(d.get("devZone")??"")||null,Ae=xs.find(et=>et.key===L)??xs[0];if(!(!w||!N))try{const et=await t.createDeploymentDevice({projectId:M,buildingId:Q,floorId:N,logicalZoneId:we,name:w,category:Ae.category,defaultProxy:Ae.defaultProxy,defaultRelay:Ae.defaultRelay});pt(),dt=et.id,wt=!0,Vt="binding",Kt=!1;const yt=!!F.floors.find(At=>At.id===N)?.plan;Ft=v==="device_marking"&&yt,!yt&&v==="device_marking"&&(Lt=!0),Pt(Ft?`已新增「${w}」（待入网 ｜ 未标记），请点击平面图落点。`:`已新增「${w}」（待入网 ｜ 未标记，${Ae.hint}）。`),await kt(),na(te.find(At=>At.id===et.id)),U()}catch(et){Re=Xt(et),U()}}),e.querySelectorAll("[data-pick-dev]").forEach(l=>{l.addEventListener("click",d=>{if(d.stopPropagation(),Oe)return;dt=l.dataset.pickDev??null,wt=!0,Vt="binding",Kt=!1;const w=te.find(L=>L.id===dt);na(w),U()})}),e.querySelectorAll("[data-open-dev-drawer]").forEach(l=>{l.addEventListener("click",d=>{if(d.target?.closest("button"))return;dt=l.dataset.openDevDrawer??null,wt=!0,Vt="binding",Kt=!1;const w=te.find(L=>L.id===dt);na(w),U()})}),e.querySelectorAll("[data-open-dev-params]").forEach(l=>{l.addEventListener("click",d=>{d.stopPropagation(),rs="more",dt=l.dataset.openDevParams??null,wt=!0,Vt="params",Kt=!1;const w=te.find(L=>L.id===dt);na(w),U()})}),e.querySelectorAll("[data-quick-verify-dev]").forEach(l=>{l.addEventListener("click",async d=>{d.stopPropagation();const w=te.find(L=>L.id===l.dataset.quickVerifyDev);if(!(!w||!w.hardwareBinding))try{await t.updateDeviceHardwareBinding({deviceId:w.id,gatewayId:w.hardwareBinding.gatewayId,protocol:w.hardwareBinding.protocol,networkAddress:w.hardwareBinding.networkAddress,portOrChannel:w.hardwareBinding.portOrChannel,modbusUnitId:w.hardwareBinding.modbusUnitId,physicalInstalled:!0,expectedVersion:w.version}),ht=`已完成「${w.name}」现场物理安装一键复核。`,await kt(),dt===w.id&&na(te.find(L=>L.id===w.id)),U()}catch(L){$t(L),U()}})}),e.querySelectorAll("[data-toggle-edit-dev-meta]").forEach(l=>{l.addEventListener("click",()=>{Kt=!Kt,U()})}),e.querySelector("[data-save-dev-meta]")?.addEventListener("submit",async l=>{if(l.preventDefault(),!t.updateDeploymentDevice)return;const d=l.currentTarget,w=d.dataset.saveDevMeta,L=new FormData(d),we=String(L.get("editDevName")??"").trim(),Ae=String(L.get("editDevZone")??"")||null;if(we)try{await t.updateDeploymentDevice(w,{name:we,logicalZoneId:Ae}),Kt=!1,ht=`已更新设备基础信息「${we}」。`,await kt(),U()}catch(et){$t(et),U()}}),e.querySelector("[data-del-dev]")?.addEventListener("click",l=>{const d=l.currentTarget.dataset.delDev,w=te.find(L=>L.id===d);!d||!w||(pt(),Wt={title:`删除设备「${w.name}」`,body:"将同步移除该设备的平面坐标、硬件绑定、关联灯点及分组成员引用，此操作不可撤销。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_device",deviceId:d}},U())}),e.querySelector("[data-open-plan-swap-review]")?.addEventListener("click",l=>{const d=l.currentTarget.dataset.openPlanSwapReview??N;pt(),vo=d,U()}),e.querySelector("[data-clear-plan-alert]")?.addEventListener("click",async l=>{const d=l.currentTarget.dataset.clearPlanAlert;if(!(!d||!t.clearPlanChangeAlert))try{const w=Ge[d];if(!w||d!==N)return;await t.clearPlanChangeAlert(d,{expectedPlanVersion:w.currentVersion,devices:te.filter(L=>L.floorId===d&&L.planPoint).map(L=>({deviceId:L.id,version:L.version})),lightMarkers:re.filter(L=>L.floorId===d).map(({id:L,x:we,y:Ae})=>({id:L,x:we,y:Ae}))}),await kt(),delete Ge[d],pt(),Pt("已确认换图后的设备点位无误，请前往「交付验收」重新执行全层自检后方可冻结新版本。"),U()}catch(w){$t(w),U()}}),e.querySelectorAll("[data-drawer-tab]").forEach(l=>{l.addEventListener("click",()=>{Vt=l.dataset.drawerTab??"binding",U()})}),e.querySelector("[data-close-sel]")?.addEventListener("click",Us),e.querySelectorAll("[data-toggle-place]").forEach(l=>{l.addEventListener("click",()=>{v!=="device_marking"?(v="device_marking",Ft=!0):Ft=!Ft,U()})}),e.querySelectorAll("[data-binding-field]").forEach(l=>{const d=()=>{const w=te.find(we=>we.id===dt);if(!w||((!qt||qt.deviceId!==w.id)&&na(w),!qt))return;const L=l.dataset.bindingField;if(L==="protocol"?qt.protocol=l.value:L==="gatewayId"?qt.gatewayId=l.value:L==="networkAddress"?qt.networkAddress=l.value:L==="portOrChannel"?qt.portOrChannel=l.value:L==="modbusUnitId"&&(qt.modbusUnitId=l.value),L==="protocol"){const we=e.querySelector("[data-modbus-unit]");we&&(we.hidden=!l.value.startsWith("modbus_"))}oa.set(w.id,{draft:{...qt},version:oa.get(w.id)?.version??w.version})};l.addEventListener("input",d),l.addEventListener("change",d)}),e.querySelector("[data-toggle-phys]")?.addEventListener("click",()=>{const l=te.find(d=>d.id===dt);l&&((!qt||qt.deviceId!==l.id)&&na(l),qt&&(qt.physicalInstalled=!qt.physicalInstalled,oa.set(l.id,{draft:{...qt},version:oa.get(l.id)?.version??l.version})),U())}),e.querySelectorAll("[data-ping-dev]").forEach(l=>{l.addEventListener("click",d=>{d.stopPropagation();const w=te.find(L=>L.id===l.dataset.pingDev);w&&En("identify",w.id,[w.id],w.floorId)})}),e.querySelector("[data-add-light-marker]")?.addEventListener("click",async l=>{if(!t.addLightMarker)return;const d=l.currentTarget.dataset.addLightMarker,w=re.filter(L=>L.deviceId===d).length+1;try{await t.addLightMarker({deviceId:d,floorId:N,channel:`回路 ${w}`,label:`照明点位 ${w}`,x:Math.min(.86,.35+w*.1),y:.42}),Gt="light_marker",Pt(`已新增「回路 ${w}」可视化灯点。`),await kt(),U()}catch(L){$t(L),U()}}),e.querySelectorAll("[data-del-light-marker]").forEach(l=>{l.addEventListener("click",async()=>{if(!t.deleteLightMarker)return;const d=l.dataset.delLightMarker;if(d)try{await t.deleteLightMarker(d),await kt(),U()}catch(w){$t(w),U()}})}),e.querySelectorAll("[data-toggle-mesh-role]").forEach(l=>{l.addEventListener("click",async()=>{if(!t.updateMeshRole)return;const d=l.dataset.meshDev,w=l.dataset.toggleMeshRole,L=ge[d]??{proxy:!1,relay:!1,meshUuid:al(N)};try{await t.updateMeshRole(d,N,{[w]:!L[w]}),Ye?.floorId===N&&(Ye=null),Pt(`已更新节点 ${w.toUpperCase()} 状态，请前往「设备网络」重新同步边缘。`),await kt(),U()}catch(we){$t(we),U()}})}),e.querySelector('[data-role="deploy-plan"]')?.addEventListener("click",async l=>{if(Oe)return;const d=te.find(Ae=>Ae.id===dt),w=l.currentTarget.getBoundingClientRect(),L=Math.max(.02,Math.min(.98,(l.clientX-w.left)/w.width)),we=Math.max(.02,Math.min(.98,(l.clientY-w.top)/w.height));if(Ft&&d){try{const Ae=F.floors.find(et=>et.id===N)?.plan?.planVersion??1;await t.updateDevicePlanPoint({deviceId:d.id,floorId:N,planVersion:Ae,x:L,y:we,expectedVersion:d.version}),Ft=!1,Pt(`已更新「${d.name}」图上坐标（硬件绑定与物理复核保持不变）。`),await kt(),U()}catch(Ae){$t(Ae),U()}return}if(Gt==="light_marker"&&d?.category==="lighting"&&r.scope.canEditDeployment&&t.addLightMarker){const Ae=re.filter(et=>et.deviceId===d.id).length+1;try{await t.addLightMarker({deviceId:d.id,floorId:N,channel:`回路 ${Ae}`,label:`灯点 ${Ae}`,x:Number(L.toFixed(4)),y:Number(we.toFixed(4))}),Pt(`已为「${d.name}」布置「回路 ${Ae}」可视化灯点。`),await kt(),U()}catch(et){$t(et),U()}}}),e.querySelector("[data-discard-binding]")?.addEventListener("click",async()=>{const l=dt;l&&(oa.delete(l),await kt(),na(te.find(d=>d.id===l)),U(),e.querySelector('[data-binding-field="networkAddress"]')?.focus())}),e.querySelector('[data-role="binding-form"]')?.addEventListener("submit",async l=>{l.preventDefault();const d=te.find(et=>et.id===dt);if(!d)return;const w=new FormData(l.currentTarget),L=String(w.get("gatewayId")??"").trim(),we=String(w.get("networkAddress")??"").trim(),Ae=String(w.get("portOrChannel")??"").trim();if(d.category!=="gateway"&&!L){Yt="请先为本层登记并选择所属上游网关，再保存硬件绑定。",U();return}if(!we){Yt="请填写设备网络地址或通信主题后再保存硬件绑定。",U();return}try{await t.updateDeviceHardwareBinding({deviceId:d.id,gatewayId:d.category==="gateway"?d.id:L,protocol:String(w.get("protocol")),networkAddress:we,portOrChannel:Ae,modbusUnitId:String(w.get("protocol")).startsWith("modbus_")&&w.get("modbusUnitId")?Number(w.get("modbusUnitId")):void 0,physicalInstalled:qt?.deviceId===d.id?qt.physicalInstalled:d.physicalInstalled,expectedVersion:oa.get(d.id)?.version??d.version}),oa.delete(d.id),Yt="",Ye?.floorId===N&&(Ye=null),Pt(`已保存「${d.name}」硬件绑定与物理复核状态。`),await kt(),dt===d.id&&na(te.find(et=>et.id===d.id)),U()}catch(et){$t(et),U()}}),e.querySelector("[data-retry-device-params]")?.addEventListener("click",async()=>{await kt(),U()});const ct=e.querySelector("[data-save-dev-params]");if(ct){const l=ct.dataset.saveDevParams,d=te.find(we=>we.id===l),w=ee.get(l),L=ct.querySelector("[type=submit]");if(d&&w?.state==="loaded"&&r.scope.canEditDeployment&&t.saveDeviceParams){const we=t.saveDeviceParams.bind(t);ct.addEventListener("input",()=>{L.disabled=We.has(l)||!vi(ct,d,w.values)}),ct.addEventListener("submit",async Ae=>{Ae.preventDefault();const et=vi(ct,d,w.values);if(!(!et||We.has(l)||!r.scope.canEditDeployment||N!==d.floorId||ee.get(l)!==w)){L.disabled=!0,We.add(l);try{if(await we(l,d.floorId,et,w.signature),Dt||N!==d.floorId)return;Ye?.floorId===d.floorId&&(Ye=null),Pt("已保存设备自治参数，请重新同步边缘配置并执行全层自检。"),await kt()}catch(yt){!Dt&&N===d.floorId&&(ee.set(l,{state:"error",message:"参数未确认保存，请重新读取。"+Xt(yt)}),$t(yt))}finally{We.delete(l),!Dt&&N===d.floorId&&U()}}})}}e.querySelector("[data-ftt-test]")?.addEventListener("click",()=>{const l=te.find(d=>d.id===dt);l&&Fs(l)}),e.querySelectorAll("[data-ftt-dev]").forEach(l=>{l.addEventListener("click",d=>{d.stopPropagation();const w=te.find(L=>L.id===l.dataset.fttDev);w&&Fs(w)})}),e.querySelectorAll("[data-batch-ftt]").forEach(l=>{l.addEventListener("click",()=>void Ds(N))}),e.querySelectorAll("[data-floor-ftt]").forEach(l=>{l.addEventListener("click",()=>{const d=l.dataset.floorFtt;d&&Ds(d)})}),e.querySelector("[data-dismiss-ftt]")?.addEventListener("click",()=>{Ye=null,U()}),e.querySelectorAll("[data-export-inv]").forEach(l=>{l.addEventListener("click",()=>Ll())}),e.querySelector("[data-group-select-ls]")?.addEventListener("click",()=>{if(!Bt)return;const l=te.filter(w=>Xa(w)&&(w.category==="lighting"||w.category==="sensor")).map(w=>w.id),d=new Set([...Bt.draftMemberIds,...l]);Bt.draftMemberIds=Array.from(d),Re="",U()}),e.querySelector("[data-save-group]")?.addEventListener("submit",async l=>{if(l.preventDefault(),!t.upsertDeviceGroup)return;const d=l.currentTarget,w=d.dataset.saveGroup||void 0,L=new FormData(d),we=String(L.get("gName")??"").trim(),Ae=L.get("gTrack")??"mesh_auto",et=String(L.get("gType")??"灯光联动组"),yt=Array.from(new Set(L.getAll("gMemberIds").map(Mt=>String(Mt)).filter(Boolean)));if(!we)return;const At=yt.map(Mt=>te.find(Et=>Et.id===Mt)).filter(Mt=>!!(Mt&&Mt.category!=="gateway"));if(Ae==="mesh_auto"&&et.includes("灯")&&!At.some(Mt=>Mt.category==="lighting")){Re="端侧灯光联动组至少需勾选 1 台照明执行设备（驱动器 / 开关面板），不可创建仅含网关或传感器的空壳组；可点击上方「一键勾选本层照明与传感」。",U();return}if(At.length===0){Re="请至少选择 1 台受控末端或传感器设备，不可创建空壳分组。",U();return}try{await t.upsertDeviceGroup({id:w,track:Ae,groupType:et,name:we,floorId:N,includesAdapter:Ae==="mesh_auto",deviceIds:yt}),pt(),Pt(`${w?"已更新":"已新建"}${Ae==="mesh_auto"?"端侧蓝牙 Mesh 自治组":"云端业务分组"}「${we}」（${yt.length} 台成员）。`),await kt(),U()}catch(Mt){Re=Xt(Mt),U()}}),e.querySelectorAll("[data-del-group]").forEach(l=>{l.addEventListener("click",()=>{const d=l.dataset.delGroup,w=J.find(L=>L.id===d);!d||!w||(pt(),Wt={title:`删除设备分组「${w.name}」`,body:"删除分组不会移除成员设备，但会解除该群组的批量联动配置。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_group",groupId:d}},U())})}),e.querySelectorAll("[data-test-group]").forEach(l=>{l.addEventListener("click",()=>{const d=J.find(L=>L.id===l.dataset.testGroup);if(!d)return;const w=te.filter(L=>d.deviceIds.includes(L.id)&&L.category!=="gateway");w.length&&En("group_test",d.id,w.map(L=>L.id),N)})}),e.querySelector("[data-run-mesh-check]")?.addEventListener("click",()=>El()),e.querySelector("[data-clear-mesh-findings]")?.addEventListener("click",()=>{_=[],U()}),e.querySelector("[data-sync-edge]")?.addEventListener("click",async()=>{if(!t.syncEdgeGateway||!N){$t("当前未选中可同步的楼层或后端同步接口未就绪。"),U();return}const l=N;if(!r.scope.canEditDeployment||!Oa(F,r.scope,l)||Ce.has(l))return;const d=X[l]??B;Ce.add(l),U();try{const w=await t.syncEdgeGateway(l);if(Dt)return;X[l]=w;const L=d.dirty||w.version!==d.version;L&&(delete ae[l],Ye?.floorId===l&&(Ye=null)),N===l&&(B=w,v==="device_network"&&Pt(L?`已同步边缘基线 v${w.version}，请重新执行全层自检。`:`本层已是最新边缘基线 v${w.version}。`))}catch(w){!Dt&&N===l&&$t(w,{label:"前往设备标记绑定网关 →",nav:"device_marking"})}finally{Ce.delete(l),!Dt&&N===l&&U()}}),e.querySelectorAll("[data-topo-mode]").forEach(l=>{l.addEventListener("click",()=>{S=l.dataset.topoMode??"mesh",U()})}),e.querySelectorAll("[data-inventory-view]").forEach(l=>{l.onclick=()=>{ua=l.dataset.inventoryView==="topology"?"topology":"list",U(),e.querySelector(`[data-inventory-view="${ua}"]`)?.focus()}});const Ne=e.querySelector("[data-group-search]");Ma(Ne,l=>{en=l.currentTarget.value,U(),e.querySelector("[data-group-search]")?.focus()}),e.querySelectorAll("[data-select-group]").forEach(l=>{l.onclick=()=>{Da=l.dataset.selectGroup??null,U(),e.querySelector(`[data-select-group="${CSS.escape(Da??"")}"]`)?.focus()}}),e.querySelectorAll("[data-view-binding]").forEach(l=>{l.onclick=()=>{rs="binding",dt=l.dataset.viewBinding??null,wt=!0,Vt="binding",na(te.find(d=>d.id===dt)),U()}});async function Qe(l,d){const w=[...ue.values()].flat().find(Ae=>Ae.id===l);if(!w||!r.scope.allowedFloorIds.includes(w.floorId))return;const L=c,we=v;v=d,ga(w.floorId),await kt(),!(N!==w.floorId||!te.some(Ae=>Ae.id===l))&&(dt=l,wt=!0,Vt="binding",je={nav:we,label:Jn[we].title,scope:L,deviceId:l},na(w),U(),e.querySelector('[data-drawer-tab="binding"]')?.focus({preventScroll:!0}))}e.querySelectorAll("[data-open-scoped-device]").forEach(l=>{l.onclick=()=>{Qe(l.dataset.openScopedDevice,"device_list")}}),e.querySelectorAll("[data-topo-jump]").forEach(l=>{l.addEventListener("click",()=>{if(c.level!=="floor"){Qe(l.dataset.topoJump,"device_marking");return}dt=l.dataset.topoJump??null,wt=!0,Vt="binding",Kt=!1,je={nav:v,label:Jn[v].title},v="device_marking";const d=te.find(w=>w.id===dt);na(d),U()})}),e.querySelector("[data-retry-connections]")?.addEventListener("click",async l=>{l.currentTarget.disabled=!0,await ln(),U(),(e.querySelector("[data-retry-connections]")??e.querySelector("[data-conn-status-filter]"))?.focus()}),e.querySelector("[data-inspect-connection]")?.addEventListener("click",l=>{pe=l.currentTarget.dataset.inspectConnection??null,D="attention",j="",U(),pe&&e.querySelector(`[data-select-topo-conn="${CSS.escape(pe)}"],[data-expand-conn="${CSS.escape(pe)}"]`)?.focus()}),e.querySelector("[data-toggle-conn-more]")?.addEventListener("click",l=>{l.stopPropagation(),qe=!qe,Ee=null,U()}),e.querySelectorAll("[data-toggle-conn-row-menu]").forEach(l=>{l.addEventListener("click",d=>{d.stopPropagation();const w=l.dataset.toggleConnRowMenu??null;Ee=Ee===w?null:w,qe=!1,U()})}),e.querySelectorAll("[data-select-topo-conn]").forEach(l=>{l.addEventListener("click",()=>{pe=l.dataset.selectTopoConn??null,U()})}),e.querySelectorAll("[data-conn-jump-dev]").forEach(l=>{l.addEventListener("click",async()=>{const d=l.dataset.connJumpDev??null,w=l.dataset.connJumpFloor??"",L=c;w&&ga(w),dt=d,wt=!0,Vt="binding",je={nav:"connections",label:"系统接入",scope:L},v="device_list",await kt(),na(te.find(we=>we.id===d)),U()})}),e.querySelector("[data-req-restart-edge]")?.addEventListener("click",()=>{qe=!1,pt(),Wt={title:"确认重启边缘服务",body:"重启将导致当前项目边缘网关通信短暂中断约 5 秒，正在进行的实时采集将自动重连。确认执行重启吗？",confirmLabel:"确认重启",danger:!0,action:{kind:"restart_edge",projectId:M}},U()}),e.querySelectorAll("[data-conn-view]").forEach(l=>{l.addEventListener("click",()=>{k=l.dataset.connView??"list",U()})}),Ma(e.querySelector("[data-conn-search]"),l=>{j=l.currentTarget.value,U();const d=e.querySelector("[data-conn-search]");d&&(d.focus(),d.setSelectionRange(j.length,j.length))}),e.querySelector("[data-conn-status-filter]")?.addEventListener("change",l=>{D=l.currentTarget.value??"all",U()}),e.querySelector("[data-conn-project]")?.addEventListener("change",l=>{const d=l.currentTarget.value,w=e.querySelector("[data-save-conn]"),L=new FormData(w);xn={projectId:d,buildingId:"",floorId:"",name:String(L.get("cName")??""),protocol:String(L.get("cProto")??"bacnet_ip"),endpoint:String(L.get("cEndpoint")??"")},U(),e.querySelector("[data-conn-project]")?.focus()}),e.querySelector("[data-conn-bld-select]")?.addEventListener("change",l=>{const d=l.currentTarget.value,w=e.querySelector('[data-save-conn] select[name="cFloor"]');if(!w)return;if(!d){w.disabled=!0,w.innerHTML='<option value="">全项目不限楼层</option>';return}w.disabled=!1;const L=va(d);w.innerHTML=`<option value="">整栋 / 不限楼层</option>${L.map(we=>`<option value="${a(we.id)}">${a(we.name)}</option>`).join("")}`}),e.querySelector("[data-save-conn]")?.addEventListener("submit",async l=>{if(l.preventDefault(),!t.upsertConnection)return;const d=l.currentTarget,w=d.dataset.saveConn||void 0,L=new FormData(d),we=String(L.get("cName")??"").trim(),Ae=String(L.get("cProto")??"bacnet_ip"),et=String(L.get("cEndpoint")??"").trim(),yt=String(L.get("cBuilding")??"").trim(),At=String(L.get("cFloor")??"").trim(),Mt=ye.find(Et=>Et.id===w)?.projectId??String(L.get("cProject")??xn?.projectId??"");if(xn={projectId:Mt,name:we,buildingId:yt,floorId:At,protocol:Ae,endpoint:et},!we||!et||!F.projects.some(Et=>Et.id===Mt)||yt&&!F.buildings.some(Et=>Et.id===yt&&Et.projectId===Mt)||At&&!F.floors.some(Et=>Et.id===At&&Et.buildingId===yt)){Re="请选择有效的项目和服务范围。",U();return}try{const Et=await t.upsertConnection({id:w,projectId:Mt,buildingId:yt,floorId:At,name:we,protocol:Ae,endpoint:et});pt(),Yt="";const ta=Mn([Et],c,r.scope).length>0;if(ht=`已保存通道「${we}」。${To[Et.status]?.label??""}`,ta)j="",D="all",pe=Et.id;else{const ia=[F.projects.find(Ca=>Ca.id===Et.projectId)?.name,F.buildings.find(Ca=>Ca.id===Et.buildingId)?.name,F.floors.find(Ca=>Ca.id===Et.floorId)?.name].filter(Boolean).join(" / ");ht+=` · 归属 ${ia}，超出当前查看范围。`}await ln(),U(),ta&&e.querySelector(`[data-expand-conn="${CSS.escape(Et.id)}"],[data-select-topo-conn="${CSS.escape(Et.id)}"]`)?.focus()}catch(Et){Re=Xt(Et),U(),e.querySelector('[data-save-conn] input[name="cEndpoint"]')?.focus()}}),e.querySelectorAll("[data-del-conn]").forEach(l=>{l.addEventListener("click",()=>{const d=l.dataset.delConn,w=ye.find(L=>L.id===d);!d||!w||(pt(),Ee=null,Wt={title:`删除接入通道「${w.name}」`,body:`删除后将停止对端点 ${w.endpoint} 的数据采集与控制下发，此操作不可撤销。确认删除吗？`,confirmLabel:"确认删除",danger:!0,action:{kind:"delete_connection",connectionId:d}},U())})}),e.querySelectorAll("[data-expand-conn]").forEach(l=>{l.addEventListener("click",()=>{const d=l.dataset.expandConn??null;pe=pe===d?null:d,U()})}),e.querySelectorAll("[data-ping-conn]").forEach(l=>{l.addEventListener("click",()=>{const d=ye.find(w=>w.id===l.dataset.pingConn);d&&En("connection_probe",d.id,[],d.floorId||void 0)})}),e.querySelectorAll("[data-copy-endpoint]").forEach(l=>{l.addEventListener("click",async()=>{const d=l.dataset.endpointVal??"",w=l.dataset.copyEndpoint??null;Ee=null;try{await navigator.clipboard.writeText(d),ze=w,ht=`已复制接入端点：${d}`,U(),window.setTimeout(()=>{ze=null,U()},1600)}catch{}})}),e.querySelectorAll("[data-acc-filter]").forEach(l=>{l.addEventListener("click",()=>{Fe=l.dataset.accFilter??"all",U()})}),e.querySelectorAll("[data-toggle-defer-floor]").forEach(l=>{l.addEventListener("click",async()=>{const d=l.dataset.toggleDeferFloor,w=l.dataset.deferNext==="1";if(!(!d||!t.toggleFloorDeferred||!r.scope.canEditDeployment||!Oa(F,r.scope,d)||Je.has(d))){Je.add(d);try{const L=await t.toggleFloorDeferred(d,w);if(Dt)return;if(L.includes(d)!==w)throw new Error("本期范围未确认，请重新读取。");if(w?Te.add(d):Te.delete(d),delete fe[d],await ba(),Dt)return;const we=F.floors.find(Ae=>Ae.id===d)?.name??d;ht=w?`已将「${we}」标为本期不纳入（预留），不再计入缺项与同步分母。`:`已将「${we}」恢复纳入本期交付范围。`,U()}catch(L){$t(L),U()}finally{Je.delete(d)}}})});async function Le(l){const d={batch:l,meta:null};Ct=d,U();try{if(!Oa(F,r.scope,l.floorId))throw new Error("完整交付证据需要整层查看权限。");if(!t.getDeliverySnapshotMeta)throw new Error("交付证据接口尚未接入");const w=await t.getDeliverySnapshotMeta(l.id);if(w&&(w.batchId!==l.id||w.floorId!==l.floorId))throw new Error("返回的证据与当前批次或楼层不匹配");d.meta=w??{batchId:l.id,floorId:l.floorId,floorName:F.floors.find(L=>L.id===l.floorId)?.name??l.floorId,snapshotSource:"legacy_missing",planVersion:0,edgeSyncVersion:0,configSignature:"",fttPassedAt:null,devices:[]}}catch(w){d.error="交付证据读取失败。"+Xt(w)}!Dt&&Ct===d&&U()}e.querySelectorAll("[data-open-snapshot]").forEach(l=>{l.onclick=()=>{const d=Z.find(w=>w.id===l.dataset.openSnapshot&&r.scope.allowedFloorIds.includes(w.floorId));d&&(pt(),Le(d))}}),e.querySelector("[data-retry-snapshot]")?.addEventListener("click",()=>{Ct&&Le(Ct.batch)}),e.querySelector("[data-sign-off-delivery]")?.addEventListener("submit",async l=>{if(l.preventDefault(),!t.signOffDeliveryBatch||!r.scope.canReceiveDelivery)return;const d=l.currentTarget,w=d.dataset.signOffDelivery,L=new FormData(d),we=String(L.get("signRecipient")??"").trim(),Ae=String(L.get("signNote")??"").trim();if(!we){Re="请填写接收方签收人姓名与部门后再确认签收。",U();return}if(kn.has(w))return;const et=Ct;kn.add(w);try{const yt=Ct?.meta;if(!yt||yt.batchId!==w||!yt.configSignature||!Ct||!Ka(ha(),Ct.batch,yt).canSignOff)throw new Error("签收证据或授权已变化，请重新核对当前基线");const At=await t.signOffDeliveryBatch(w,we,Ae,yt.configSignature);if(At.id!==w||At.floorId!==yt.floorId||At.versionTag!==et?.batch.versionTag||At.status!=="delivered")throw new Error("尚未收到当前批次的签收确认。");if(await ba(),Dt||Ct!==et)return;Re="",Pt(`交付基线 ${At.versionTag} 已由「${we}」正式签收交付（状态：已交付）。`),await Le(At)}catch(yt){!Dt&&Ct===et&&(Re=Xt(yt),U())}finally{kn.delete(w)}}),e.querySelector("[data-open-reject-form]")?.addEventListener("click",()=>{In=!In,Re="",U(),In&&e.querySelector("[data-reject-reason-input]")?.focus()}),e.querySelector("[data-cancel-reject-form]")?.addEventListener("click",()=>{In=!1,Gn="",Re="",U()}),e.querySelector("[data-reject-reason-input]")?.addEventListener("input",l=>{Gn=l.currentTarget.value}),e.querySelector("[data-confirm-reject-delivery]")?.addEventListener("submit",async l=>{if(l.preventDefault(),!t.rejectDeliveryBatch||!r.scope.canReceiveDelivery)return;const d=l.currentTarget,w=d.dataset.confirmRejectDelivery,L=String(new FormData(d).get("rejectReason")??"").trim();if(Gn=L,!L){Re="请填写具体退回整改原因后再确认退回。",U(),e.querySelector("[data-reject-reason-input]")?.focus();return}if(kn.has(w))return;const we=Ct;kn.add(w);try{if(!Ct?.meta||!Ka(ha(),Ct.batch,Ct.meta).canSignOff||Ct.batch.id!==w||Ct.batch.status!=="frozen")throw new Error("交付批次状态已变化，请重新打开快照后再退回");if(d.inert)return;d.inert=!0;const Ae=Ct.batch,et=Ct.meta?.configSignature;if(!et)throw new Error("缺少冻结版本，请刷新交付记录。");const yt=await t.rejectDeliveryBatch(w,L,et);if(yt.id!==Ae.id||yt.floorId!==Ae.floorId||yt.projectId!==Ae.projectId||yt.versionTag!==Ae.versionTag||yt.status!=="draft")throw new Error("未收到当前批次的退回状态。");if(await ba(),Dt||Ct!==we)return;pt(),Pt(`基线 ${yt.versionTag} 已退回整改（原因：${L}）。`),U()}catch(Ae){!Dt&&Ct===we&&(Re=Xt(Ae),U())}finally{kn.delete(w)}}),e.querySelector("[data-export-snapshot]")?.addEventListener("click",()=>{Ct?.meta&&ql(Ct.batch,Ct.meta)}),e.querySelectorAll("[data-progress-view]").forEach(l=>l.onclick=()=>{Be=l.dataset.progressView==="history"?"history":"checks",U(),e.querySelector(`[data-progress-view="${Be}"]`)?.focus({preventScroll:!0})}),e.querySelectorAll("[data-matrix-nav]").forEach(l=>{l.addEventListener("click",async()=>{const d=l.dataset.matrixFloor,w=l.dataset.matrixNav??"device_marking",L=l.dataset.matrixOffline==="1",we=c;pt(),v=w,d&&ga(d),je={nav:"acceptance",label:"配置进度",scope:we,deviceId:l.dataset.matrixDevice,floorId:d},dt=l.dataset.matrixDevice||null,wt=!!dt,dt&&(Vt="binding"),w==="project_config"&&(I=d?"floor":"overview"),w==="device_list"&&L&&(W="offline"),await kt(),U()})});const ut=e.querySelector("[data-confirm-freeze]");ut?.querySelector("[name=freezeNote]")?.addEventListener("input",l=>{Qo=l.currentTarget.value});async function jt(l){const d=ut?.dataset.confirmFreeze;if(!ut||!d||!r.scope.canEditDeployment||!Oa(F,r.scope,d)||fo.has(d))return;const w=Jo,L=()=>!Dt&&w===Jo&&on&&d===Zn,we=String(new FormData(ut).get("freezeNote")??"").trim();fo.add(d),ut.querySelectorAll("[type=submit],[data-submit-stage-snapshot]").forEach(Ae=>{Ae.disabled=!0});try{let Ae;if(l){if(!t.saveDeliveryStageSnapshot)throw new Error("阶段留档服务不可用。");Ae=await t.saveDeliveryStageSnapshot(d,we||"阶段性施工留档")}else{const et=fe[d];if(!et||!Bn(ha(),d).readyForFormalFreeze)throw new Error("当前楼层的版本或验收条件已变化，请重新核对。");Ae=await t.freezeDeliveryBatch(d,we||"全层自检通过，正式交付冻结",et)}if(Dt)return;L()&&(pt(),Pt(l?`已保存阶段留档 ${Ae.versionTag}（已核验 ${Ae.verifiedCount}/${Ae.deviceCount} 台，状态：阶段留档）。`:`已生成正式交付冻结基线 ${Ae.versionTag}（核验 ${Ae.verifiedCount}/${Ae.deviceCount}），可在下方记录中执行「去签收」。`)),v==="acceptance"&&!on&&await ba()}catch(Ae){L()&&(Re=Xt(Ae))}finally{fo.delete(d),!Dt&&(!on||Zn===d)&&U()}}ut?.querySelector("[data-submit-stage-snapshot]")?.addEventListener("click",()=>{jt(!0)}),ut?.addEventListener("submit",l=>{l.preventDefault(),jt(!1)})}return Se?await ho(Se):await Rt(),document.addEventListener("keydown",os),document.addEventListener("click",yo),$&&(Yt="该楼层不存在或当前账户无法访问。请从项目配置选择可访问的楼宇。",U()),()=>{Dt=!0,Pe+=1,bo+=1,as+=1,document.removeEventListener("keydown",os),document.removeEventListener("click",yo),It=vs(),ma?.abort(),mo?.(),wo?.(),u.destroy()}}const wi="pacom.web.home.list-width",Si=400,qn=320,fc=12;function vc(){let e=Si;try{const n=Zt.persistent.getItem(wi),o=Number(n);Number.isFinite(o)&&o>=qn&&(e=o)}catch{}let t;return{disconnect(){t?.disconnect()},bind(n){t?.disconnect();const o=n.querySelector(".pacom-home-split"),s=o?.querySelector('[role="separator"]');if(!o||!s)return;let r,i=Si,u=e;const y=p=>{u=Math.max(qn,Math.min(i,Math.round(p))),o.style.setProperty("--home-list-width",u+"px"),s.setAttribute("aria-valuenow",String(u)),s.setAttribute("aria-valuetext",u+" 像素")},m=()=>{const p=o.clientWidth;i=Math.max(qn,Math.floor(Math.min(p*.7,p-qn-fc))),s.setAttribute("aria-valuemin",String(qn)),s.setAttribute("aria-valuemax",String(i)),y(r?u:e)};function f(){e=u;try{Zt.persistent.setItem(wi,String(e))}catch{}}m(),t=new ResizeObserver(m),t.observe(o),s.addEventListener("pointerdown",p=>{p.button!==0||!p.isPrimary||(r={id:p.pointerId,initial:u,offset:p.clientX-o.getBoundingClientRect().left-u},s.setPointerCapture(p.pointerId),s.classList.add("is-dragging"))}),s.addEventListener("pointermove",p=>{p.pointerId===r?.id&&y(p.clientX-o.getBoundingClientRect().left-r.offset)}),s.addEventListener("pointerup",p=>{p.pointerId===r?.id&&(y(p.clientX-o.getBoundingClientRect().left-r.offset),u!==r.initial&&f(),r=void 0,s.classList.remove("is-dragging"))}),s.addEventListener("lostpointercapture",()=>{r=void 0,s.classList.remove("is-dragging"),y(e)}),s.addEventListener("keydown",p=>{if(p.altKey||p.ctrlKey||p.metaKey)return;const h=p.shiftKey?32:16,g={ArrowLeft:u-h,ArrowRight:u+h,Home:qn,End:i};if(!Object.hasOwn(g,p.key))return;p.preventDefault();const C=u;y(g[p.key]),u!==C&&f()})}}}function gc(e){const t=e.match(/\b((?:FCU|VAV|AHU|PAU|GW|AP|SW|DM)-\d+)\b/i);if(t?.[1])return t[1].toUpperCase();const n=e.replace(/^[A-Z]?\d+F\s*|[A-Z]?RF\s*|[A-Z]?B\d+\s*/i,"").trim()||e.trim();return n.length>8?`${n.slice(0,7)}…`:n}function Oo(e,t){const n=e.telemetry[t];return!n||n.stale||e.connectivity!=="online"||n.value===null||typeof n.value=="number"&&!Number.isFinite(n.value)?null:n.value}function ya(e,t){if(t==="device.restore_auto")return e.category==="lighting"||e.category==="hvac";const[n,o]=t.split(".");return e.category===n&&!!(o&&e.telemetry[o]?.writable)}function xi(e){const t=gc(e.name);if(e.connectivity==="offline")return`${t} 离线`;const n=e.category==="lighting"?"dimming":e.category==="hvac"?"setpoint":"temp",o=Oo(e,n);return o!==null?`${t} ${o}${e.telemetry[n]?.unit??(n==="dimming"?"%":"°C")}`:t}const ki={gateway:"网关",lighting:"照明",hvac:"暖通空调",sensor:"环境传感",meter:"计量表"},bc={queued:{text:"已排队",badge:"pacom-badge--neutral"},dispatched:{text:"已下发网关",badge:"pacom-badge--accent"},verified_success:{text:"回读已确认",badge:"pacom-badge--online"},timeout:{text:"回读超时",badge:"pacom-badge--critical"},rejected:{text:"设备拒绝",badge:"pacom-badge--warning"},failed:{text:"执行失败",badge:"pacom-badge--critical"}},hc=De("chevron-down",12);function Me(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function Ii(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面"))return 999;const n=t.match(/(-?\d+)/);if(!n)return 0;const o=Number(n[1]);return t.startsWith("B")?-Math.abs(o):o}async function yc(e,t,n){const o=Fa(await t.getSpatialTree(),n.scope),s=n.scope.canControlDevices,r=n.scope.canManageAlarms,i=n.scope.allowedZoneIds?.length?n.scope.allowedZoneIds:null,u=W=>n.scope.allowedFloorIds.includes(W),y=o.floors.filter(W=>u(W.id)),m=i||o.projects.length<=1&&o.buildings.length<=1&&y.length<=1?"floors-only":o.projects.length>1?"multi-project":o.buildings.length>1?"single-project-multi-building":"single-building",f=m!=="floors-only",p=m==="floors-only"&&y.length<=1;let h=Ja(),g="devices";const C=vc(),v=Pn();let I=!1,c="",E="all",T="all";const Y=new URLSearchParams(window.location.hash.split("?")[1]??""),ne=y.find(W=>W.id===Y.get("floor")),se=o.buildings.find(W=>W.id===(ne?.buildingId??Y.get("building"))),Se=o.projects.find(W=>W.id===Y.get("project"));Se&&(h={level:"project",projectId:Se.id}),se&&(h={level:"building",projectId:se.projectId,buildingId:se.id}),ne&&se&&(h={level:"floor",projectId:se.projectId,buildingId:se.id,floorId:ne.id});const xe=Y.get("device"),H=Y.get("zone");let de=xe,F=!!xe,te,ue=xe||ne&&!H?"canvas":"list",me="control",he="",_e=!1,re="today",ge="devices";const q=t.mode==="demo",B=new Set,X=new Set;let ee=[],Ce=[],We=[],Je=[],J=null,be=null,ye=null,le=null,Z=[],K=0,fe="",Ge=!1,ae="",Te="",ve=!1,Pe=0;const Oe=new Map,$e=new Map;let Xe=[],R=[];function A(W){const ie=b(W,ee,Xe,R);Ce=ie.alarms,We=ie.orders}const G={devices:new Set,alarms:new Set,orders:new Set};function Ie(W,ie){const S=G[W].size;if(!S)return String(ie);const _=gt(h).length;return S>=_?"暂无数据":`${ie}（已读 ${_-S}/${_} 层）`}function b(W,ie,S,_){return Es(W,n.scope,ie,S,_)}let V=1,ke=0,O=0,ce=!1,P=null,$=!1;function M(W,ie){const S=ca(W);return S.status==="forbidden"?`当前账号无权查看${ie}（403）`:`${ie}加载失败：${S.detail}`}function Q(W,ie){if(ie<=1)return{left:50,top:48};if(ie===2)return W===0?{left:56,top:44}:{left:34,top:60};const S=Math.min(3,Math.ceil(Math.sqrt(ie))),_=Math.ceil(ie/S),k=W%S,j=Math.floor(W/S),D=S===1?50:20+60/(S-1)*k,pe=_===1?48:24+52/(_-1)*j;return{left:Math.round(D),top:Math.round(pe)}}function N(){return o.zones.filter(W=>!(h.level==="floor"&&W.floorId!==h.floorId||i&&!i.includes(W.id)))}function at(W){return[...o.floors.filter(S=>S.buildingId!==W?!1:m==="floors-only"?n.scope.allowedFloorIds.includes(S.id):!0)].sort((S,_)=>Ii(_.name)-Ii(S.name))}function nt(W){const ie=at(W),S=ie.filter(j=>j.kind==="above").sort((j,D)=>j.level-D.level),_=S.find(j=>!!j.plan),k=S.find(j=>j.level===1)??S[0];return _??k??ie.find(j=>!!j.plan)??ie[0]??null}function gt(W){if(W.level==="floor")return y.filter(ie=>ie.id===W.floorId);if(W.level==="building")return at(W.buildingId).filter(ie=>u(ie.id));if(W.level==="project"){const ie=new Set(o.buildings.filter(S=>S.projectId===W.projectId).map(S=>S.id));return y.filter(S=>ie.has(S.buildingId))}return y}function Ke(W){if(W.level==="all-projects")return"全部项目";const ie=o.projects.find(k=>k.id===W.projectId);if(W.level==="project")return ie?.name??"当前项目";const S=o.buildings.find(k=>k.id===W.buildingId);if(W.level==="building")return[ie?.name,S?.name].filter(Boolean).join(" ")||"当前楼宇";const _=o.floors.find(k=>k.id===W.floorId);return[ie?.name,S?.name,_?.name].filter(Boolean).join(" ")||"当前楼层"}function st(W){const ie=new Set(at(W).map(S=>S.id));return Ce.some(S=>ie.has(S.floorId)&&S.status==="active")}function Ue(W){return Ce.some(ie=>ie.floorId===W&&ie.status==="active")}function xt(W){const ie=o.projects[0];if(!ie)return{level:"all-projects"};let S=W;if(S.level==="floor"){const _=S.floorId,k=o.floors.find(D=>D.id===_&&u(D.id)),j=k?o.buildings.find(D=>D.id===k.buildingId):null;k&&j?S={level:"floor",projectId:j.projectId,buildingId:j.id,floorId:k.id}:S={level:"all-projects"}}else if(S.level==="building"){const _=S.buildingId,k=o.buildings.find(j=>j.id===_);k?S={level:"building",projectId:k.projectId,buildingId:k.id}:S={level:"all-projects"}}else if(S.level==="project"){const _=S.projectId;o.projects.find(j=>j.id===_)||(S={level:"all-projects"})}if(W.level!=="all-projects"&&S.level==="all-projects"&&o.projects.length===1){const _=m==="floors-only"?y[0]:void 0;return _?{level:"floor",projectId:ie.id,buildingId:_.buildingId,floorId:_.id}:{level:"project",projectId:ie.id}}return S}async function Nt(W,ie=!1){const S=++K;if(o.projects.length===0){h={level:"all-projects"},Ya(h),ee=[],Ce=[],We=[],Je=[],be=null,ye=null,le=null,Z=[],St();return}const _=xt(W);if(c="",E="all",te=void 0,fe="",ve=!1,ce=!1,J=null,Oe.clear(),Xe=[],R=[],ae="",Te="",Object.values(G).forEach(k=>k.clear()),ee=[],Ce=[],We=[],de=ie?xe:null,F=!1,Ge=!0,h=_,Ya(_),be=null,ye=null,le=null,Z=[],Je=[],he="",T=ie&&H?H:"all",_e=!1,I=!1,X.clear(),V=1,ke=0,O=0,P&&(P(),P=null),St(),h.level==="floor"){const k=h.floorId,[j,D,pe,Ee]=await Promise.allSettled([t.getFloorDevices(k),t.listAlarms(k),t.listWorkOrders(k),t.listFloorDocs?t.listFloorDocs(k):Promise.resolve([])]);if($||S!==K||h.level!=="floor"||h.floorId!==k)return;j.status==="fulfilled"?(ee=Sa(j.value,k,n.scope),fe=k):(ee=[],de=null,F=!1,G.devices.add(k),be=M(j.reason,"该楼层设备")),D.status==="fulfilled"?Xe=D.value:(Ce=[],G.alarms.add(k),ye=M(D.reason,"该楼层告警")),pe.status==="fulfilled"?R=pe.value:(We=[],G.orders.add(k),le=M(pe.reason,"该楼层工单")),A(k),i&&j.status==="rejected"&&(G.alarms.add(k),G.orders.add(k)),Je=Ee.status==="fulfilled"?Ee.value:[],Te=Ee.status==="rejected"?M(Ee.reason,"楼层文档"):"",be||(ee.some(Fe=>Fe.id===de)?ie&&xe&&(F=!0,ue="canvas"):(de=ee[1]?.id??ee[0]?.id??null,F=!1));const ze=()=>!$&&S===K,qe={device:0,alarm:0,receipt:0,order:0},Be=async Fe=>{if(!ze())return;const Ye=Fe.type==="control.receipt.updated"?"receipt":Fe.type==="alarm.changed"?"alarm":Fe.type==="telemetry.updated"||Fe.type==="device.connectivity"?"device":null;if(!Ye)return;const Re=Fe.type==="control.receipt.updated"?Oe.get(Fe.batchId):void 0;if(Ye==="receipt"&&(!Re||Re.complete))return;const je=Re?++Re.revision:++qe[Ye],ft=()=>ze()&&(Re?Re.revision:qe[Ye])===je;try{if(Fe.type==="control.receipt.updated"){const bt=await t.getControlBatch(Fe.batchId);ft()&&Re&&bt.batchId===Fe.batchId&&Gt(bt,Re)}else if(Ye==="device"){const bt=await t.getFloorDevices(k);if(!ft())return;ee=Sa(bt,k,n.scope),fe=k,G.devices.delete(k),be=null,i&&(ye||G.alarms.delete(k),le||G.orders.delete(k)),A(k)}else{const bt=await t.listAlarms(k);if(!ft())return;Xe=bt,A(k),ye=null,(!i||!be)&&G.alarms.delete(k)}}catch(bt){if(!ft())return;Ye==="device"?(ee=[],fe="",F=!1,i&&(Ce=[],We=[],G.alarms.add(k),G.orders.add(k)),G.devices.add(k),be=M(bt,"该楼层设备")):Ye==="alarm"?(Xe=[],A(k),G.alarms.add(k),ye=M(bt,"该楼层告警")):ae=M(bt,"控制回执")}ft()&&Tt()};P=t.subscribeFloorEvents(k,Be,async()=>{if(!ze())return;ce=!1;const[Fe,Ye,Re]=[++qe.device,++qe.alarm,++qe.order],je=[...Oe.keys()].map(fa=>Qt(fa,S)),[ft,bt,ma]=await Promise.allSettled([t.getFloorDevices(k),t.listAlarms(k),t.listWorkOrders(k)]);ze()&&(Fe===qe.device&&(ee=ft.status==="fulfilled"?Sa(ft.value,k,n.scope):[],fe=ft.status==="fulfilled"?k:"",be=ft.status==="rejected"?M(ft.reason,"该楼层设备"):null,be?G.devices.add(k):G.devices.delete(k)),Ye===qe.alarm&&(Xe=bt.status==="fulfilled"?bt.value:[],ye=bt.status==="rejected"?M(bt.reason,"该楼层告警"):null),Re===qe.order&&(R=ma.status==="fulfilled"?ma.value:[],le=ma.status==="rejected"?M(ma.reason,"该楼层工单"):null),ye||i&&be?G.alarms.add(k):G.alarms.delete(k),le||i&&be?G.orders.add(k):G.orders.delete(k),A(k),Tt(),await Promise.all(je))},()=>{ze()&&(ce=!0,Tt())})}else{F=!1;const k=gt(h);if(k.length===0)ee=[],Ce=[],We=[];else{const j=[],D=[],pe=[],Ee=[];for(let ze=0;ze<k.length;ze+=4){const qe=await Promise.all(k.slice(ze,ze+4).map(async Be=>{const[Fe,Ye,Re]=await Promise.allSettled([t.getFloorDevices(Be.id),t.listAlarms(Be.id),t.listWorkOrders(Be.id)]);return{fl:Be,dRes:Fe,aRes:Ye,wRes:Re}}));if(S!==K)return;for(const{fl:Be,dRes:Fe,aRes:Ye,wRes:Re}of qe){const ft=[o.buildings.find(ma=>ma.id===Be.buildingId)?.name??"",Be.name].filter(Boolean).join(" ")||Be.id,bt=b(Be.id,Fe.status==="fulfilled"?Fe.value:[],Ye.status==="fulfilled"?Ye.value:[],Re.status==="fulfilled"?Re.value:[]);i&&Fe.status==="rejected"&&(G.alarms.add(Be.id),G.orders.add(Be.id)),Fe.status==="fulfilled"?j.push(...Sa(Fe.value,Be.id,n.scope)):(G.devices.add(Be.id),Ee.push(`${ft} 设备：${M(Fe.reason,"设备")}`)),Ye.status==="fulfilled"?D.push(...bt.alarms):(G.alarms.add(Be.id),Ee.push(`${ft} 告警：${M(Ye.reason,"告警")}`)),Re.status==="fulfilled"?pe.push(...bt.orders):(G.orders.add(Be.id),Ee.push(`${ft} 工单：${M(Re.reason,"工单")}`))}}if(S!==K)return;ee=j,Ce=D,We=pe,Z=Ee}}Ge=!1,St()}function aa(W){return W?o.zones.find(ie=>ie.id===W)?.name??W:"未分配逻辑区"}function xa(){const W=c.trim().toLowerCase();return ee.filter(ie=>T!=="all"&&ie.logicalZoneId!==T||E!=="all"&&ie.category!==E?!1:W?ie.name.toLowerCase().includes(W)||ie.id.toLowerCase().includes(W)||aa(ie.logicalZoneId).toLowerCase().includes(W):!0)}async function Qt(W,ie){const S=Oe.get(W);if(!S||S.complete)return;const _=++S.revision,k=()=>!$&&ie===K&&S.revision===_;try{const j=await t.getControlBatch(W);if(!k())return;if(j.batchId!==W)throw new Error("回执批次不匹配。");Gt(j,S)}catch(j){k()&&(ae=M(j,"控制回执"))}k()&&Tt()}function Gt(W,ie){if(h.level!=="floor"||W.floorId!==h.floorId)throw new Error("回执范围不一致，请重新核对。");const S=new Set(W.receipts.map(_=>_.deviceId));if(S.size!==W.receipts.length||W.receipts.some(_=>!ie.ids.has(_.deviceId)||_.command!==ie.command||_.targetValue!==ie.value))throw new Error("控制回执与下发对象不一致。");ie.complete=S.size===ie.ids.size&&W.receipts.every(_=>["verified_success","rejected","timeout","failed"].includes(_.status)),(!J||(Oe.get(J.batchId)?.sequence??0)<=ie.sequence)&&(J=W,ie.sequence===Pe&&(ae=ie.complete?"":"已提交，等待逐设备回执。"));for(const _ of W.receipts)_.status!=="verified_success"||!ee.some(k=>k.id===_.deviceId)||($e.get(_.deviceId)??0)>ie.sequence||($e.set(_.deviceId,ie.sequence),_.command==="device.restore_auto"?B.delete(_.deviceId):B.add(_.deviceId))}async function Ut(W,ie,S){if($||ve||h.level!=="floor"||fe!==h.floorId||!s||!W.length)return;const _=[...new Set(W)];if(_.map(pe=>ee.find(Ee=>Ee.floorId===fe&&Ee.id===pe)).some(pe=>!pe||!ya(pe,ie))){ae="所选设备未全部开放此控制项。",Tt();return}const j=K,D={sequence:++Pe,ids:new Set(_),command:ie,value:S,revision:0,complete:!1};ve=!0,ae="正在提交设备控制…",Tt();try{const pe=await t.dispatchControlBatch({floorId:fe,idempotencyKey:crypto.randomUUID(),targets:_.map(Ee=>({deviceId:Ee,command:ie,targetValue:S}))});if($||j!==K)return;if(!pe.batchId)throw new Error("缺少控制批次号。");Gt(pe,D),Oe.set(pe.batchId,D),D.complete||Qt(pe.batchId,j)}catch(pe){if($||j!==K)return;ae=pe instanceof Error?`控制未确认：${pe.message}`:"控制未确认，请核对设备状态。"}finally{!$&&j===K&&(ve=!1,Tt())}}function Tt(){if(Uo(e,Tt))return;const W=document.activeElement,ie=W?.dataset?.role,S=W&&"selectionStart"in W?W.selectionStart:null,_=W&&"selectionEnd"in W?W.selectionEnd:null,k=e.querySelector(".pacom-list")?.scrollTop??0;St();const j=e.querySelector(".pacom-list");if(j&&(j.scrollTop=k),ie==="search"||ie==="space-search"){const D=e.querySelector(`[data-role="${ie}"]`);D&&(D.focus(),S!==null&&_!==null&&D.setSelectionRange(S,_))}}function ea(){const W=e.querySelector('[data-role="canvas-viewport"]');W&&(W.style.transform=`translate(${ke}px, ${O}px) scale(${V})`);const ie=e.querySelector('[data-role="zoom-label"]');ie&&(ie.textContent=`${Math.round(V*100)}%`)}function Lt(W){if(W==="all")return{level:"all-projects"};const ie=W.split(":");return ie[0]==="project"&&ie[1]?{level:"project",projectId:ie[1]}:ie[0]==="building"&&ie[1]&&ie[2]?{level:"building",projectId:ie[1],buildingId:ie[2]}:ie[0]==="floor"&&ie[1]&&ie[2]&&ie[3]?{level:"floor",projectId:ie[1],buildingId:ie[2],floorId:ie[3]}:{level:"all-projects"}}function wt(W,ie){return`<div class="pacom-directory-empty"><span>${ie?"没有匹配的":"暂无"}${W}</span>${ie?'<button type="button" class="pacom-btn" data-clear-directory>清除搜索</button>':""}</div>`}function Vt(){const W=h;if(W.level==="all-projects"){const _=c.trim().toLowerCase(),k=o.projects.filter(j=>!_||j.name.toLowerCase().includes(_));return`
        <div class="pacom-hud-sheet-head">
          <strong style="font-size:13px; font-weight:500;">项目（${k.length}）</strong>
        </div>
        <div class="pacom-list" style="gap:6px; padding:8px;">
          ${k.map(j=>{const D=o.buildings.filter(pe=>pe.projectId===j.id).length;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left;" data-nav-scope="project:${Me(j.id)}">
                  <div>
                    <div class="pacom-row-title">${Me(j.name)}</div>
                    <div class="pacom-row-sub">${Me(j.city??"")} ｜ ${D} 栋楼宇</div>
                  </div>
                  <span class="pacom-badge pacom-badge--accent">进入 →</span>
                </button>`}).join("")}
          ${k.length?"":wt("项目",!!_)}
        </div>
      `}if(W.level==="project"){const _=c.trim().toLowerCase(),k=o.buildings.filter(j=>j.projectId===W.projectId&&(!_||j.name.toLowerCase().includes(_)));return`
        <div class="pacom-hud-sheet-head">
          <strong style="font-size:13px; font-weight:500;">楼宇（${k.length}）</strong>
        </div>
        <div class="pacom-list" style="gap:4px; padding:8px;">
          ${k.map(j=>{const D=new Set(at(j.id).map(Be=>Be.id)),pe=ee.filter(Be=>D.has(Be.floorId)),Ee=pe.filter(Be=>Be.connectivity==="online").length,ze=st(j.id),qe=pe.length?Math.round(Ee/pe.length*100):null;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left;" data-nav-scope="building:${Me(j.projectId)}:${Me(j.id)}">
                  <div style="display:flex; align-items:center; gap:8px; min-width:0;">
                    <span class="pacom-dot ${ze?"pacom-dot--warning":Ee>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <div>
                      <div class="pacom-row-title">${Me(j.name)}</div>
                      <div class="pacom-row-sub">地上 ${j.aboveFloors} 层 ｜ ${j.areaSqm??"-"} m²</div>
                    </div>
                  </div>
                  <span class="pacom-badge ${qe!==null?"pacom-badge--accent":"pacom-badge--neutral"}">${qe!==null?`在线 ${qe}%`:"暂无设备"}</span>
                </button>`}).join("")}
          ${k.length?"":wt("楼宇",!!_)}
        </div>
      `}if(W.level==="building"){const _=c.trim().toLowerCase(),k=at(W.buildingId).filter(D=>!_||D.name.toLowerCase().includes(_)),j=o.buildings.find(D=>D.id===W.buildingId);return`
        <div class="pacom-hud-sheet-head">
          <strong style="font-size:13px; font-weight:500;">${Me(j?.name??"楼宇")} 楼层导览（${k.length}）</strong>
        </div>
        <div class="pacom-list" style="gap:4px; padding:8px;">
          ${k.map(D=>{const pe=u(D.id),Ee=Ce.filter(ze=>ze.floorId===D.id&&ze.status==="active").length;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left; ${pe?"":"opacity:0.6;"}" data-nav-scope="floor:${Me(W.projectId)}:${Me(W.buildingId)}:${Me(D.id)}">
                  <div style="display:flex; align-items:center; gap:8px;">
                    <span class="pacom-dot ${Ee>0?"pacom-dot--warning":D.plan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <div>
                      <div class="pacom-row-title">${Me(j?.name??"")} ${Me(D.name)}</div>
                      <div class="pacom-row-sub">${D.plan?"2D 平面控图就绪":"暂未上传平面图"}${Ee>0?` ｜ ${Ee} 告警`:""}</div>
                    </div>
                  </div>
                  <span class="pacom-badge ${pe&&D.plan?"pacom-badge--online":"pacom-badge--neutral"}">${pe?D.plan?"进入 →":"待部署":"未授权"}</span>
                </button>`}).join("")}
          ${k.length?"":wt("楼层",!!_)}
        </div>
      `}if(g==="devices"){const _=xa(),k=N(),j=ee.filter(D=>X.has(D.id)&&ya(D,"lighting.power")).map(D=>D.id);return`
        <div class="pacom-pane-toolbar" style="padding:10px 12px; gap:8px;">
          ${i?`<div class="pacom-info-banner">我的区域视图：仅显示获授权的 ${i.length} 个功能区及设备。</div>`:""}
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
            <select class="pacom-select" style="height:28px; font-size:12px;" name="deviceCategory" data-role="category" aria-label="按设备类型筛选">
              <option value="all" ${E==="all"?"selected":""}>全部类型</option>
              <option value="lighting" ${E==="lighting"?"selected":""}>照明</option>
              <option value="hvac" ${E==="hvac"?"selected":""}>暖通空调</option>
              <option value="sensor" ${E==="sensor"?"selected":""}>环境传感</option>
              <option value="gateway" ${E==="gateway"?"selected":""}>网关</option>
            </select>
            <span style="font-size:12px; color:var(--pacom-text-secondary);">可见 ${_.length} 台${s&&j.length?` ｜ 已选 ${j.length}`:""}</span>
          </div>
          ${k.length>0&&!be?`<div class="pacom-zone-pills" role="group" aria-label="按功能区筛选">
                  <button type="button" class="pacom-zone-pill ${T==="all"?"is-active":""}" data-filter-zone="all">全部区域</button>
                  ${k.map(D=>`<button type="button" class="pacom-zone-pill ${T===D.id?"is-active":""}" data-filter-zone="${Me(D.id)}">${Me(D.name.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</button>`).join("")}
                </div>`:""}
        </div>
        <div class="pacom-list" style="padding:6px;">
          ${be?`<div class="pacom-alert-banner">${Me(be)}</div>`:_.length===0?wt("设备",!!c.trim()):_.map(D=>{const pe=D.id===de&&F,Ee=X.has(D.id),ze=da(D.connectivity,!!D.hardwareBinding),qe=D.connectivity!=="online"?ze.label:D.category==="lighting"?`${D.telemetry.dimming?.value??"--"}%`:D.category==="hvac"?`${D.telemetry.setpoint?.value??"--"}°C`:D.category==="sensor"?`${D.telemetry.temp?.value??"--"}°C`:"在线";return`
                        <div class="pacom-row pacom-device-row ${pe?"is-selected":""}">
                          ${s&&ya(D,"lighting.power")?`<input type="checkbox" name="devCheck-${Me(D.id)}" data-check-device="${Me(D.id)}" ${Ee?"checked":""} aria-label="勾选 ${Me(D.name)}" />`:""}
                          <button type="button" class="pacom-device-open" data-select-device="${Me(D.id)}">
                            <span class="pacom-device-copy">
                              <span class="pacom-row-title">${Me(D.name)}</span>
                              <span class="pacom-row-sub">${Me(aa(D.logicalZoneId).replace(/^(?:\d+F|B\d+|RF)\s*/i,""))} ｜ ${Me(ki[D.category])}</span>
                            </span>
                            <span class="pacom-badge ${ze.cls}">
                              <span class="pacom-dot ${ze.dot}"></span>${Me(qe)}
                            </span>
                          </button>
                        </div>`}).join("")}
        </div>
        ${s&&j.length>0?`
            <div class="pacom-batch-bar" style="padding:8px 12px;">
              <span style="font-size:12px;">已选 <strong>${j.length} 台</strong></span>
              <div style="display:flex; gap:6px;">
                <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-batch-cmd="lighting.power" data-batch-val="true">批量开启</button>
                <button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-batch-cmd="lighting.power" data-batch-val="false">批量关闭</button>
              </div>
            </div>`:""}
      `}const ie=c.trim().toLowerCase();if(g==="zones"){const _=N().filter(j=>j.name.toLowerCase().includes(ie)),k={"zone-e7f-lab-east":{temp:"23.2°C",occ:"有人 74%"},"zone-e7f-office-west":{temp:"24.1°C",occ:"有人 52%"},"zone-e7f-meeting-702":{temp:"22.8°C",occ:"会议中"},"zone-e7f-corridor":{temp:"23.9°C",occ:"通行区"}};return`
        <div class="pacom-hud-sheet-head">
          <strong style="font-size:13px; font-weight:500;">功能区快控（${_.length}）</strong>
        </div>
        <div class="pacom-list" style="gap:8px; padding:10px;">
          ${_.map(j=>{const D=ee.filter(Be=>Be.logicalZoneId===j.id),pe=D.filter(Be=>Be.connectivity==="online").length,Ee=D.filter(Be=>Be.category==="lighting"||Be.category==="hvac").length,ze=T===j.id,qe=k[j.id]??{temp:"23.4°C",occ:"正常"};return`
                <div class="pacom-control-box" style="background:${ze?"var(--pacom-surface-card)":"#fff"}; cursor:pointer; ${ze?"box-shadow:0 0 0 1.5px var(--pacom-accent-solid);":""}" data-filter-zone="${Me(ze?"all":j.id)}">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                    <strong style="font-size:13px; font-weight:500;">${Me(j.name.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</strong>
                    <span class="pacom-badge pacom-badge--online">在线 ${pe}/${D.length}</span>
                  </div>
                  <div class="pacom-row-sub">实时 ${qe.temp} ｜ ${qe.occ}</div>
                  ${Ee>0?`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-zone-power="${Me(j.id)}" data-zone-val="true" ${s?"":"disabled"}>区域全开</button>
                        <button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-zone-power="${Me(j.id)}" data-zone-val="false" ${s?"":"disabled"}>区域全关</button>
                      </div>`:'<div class="pacom-row-sub">弱电 / 网关基础区</div>'}
                </div>`}).join("")}
          ${_.length?"":wt("功能区",!!ie)}
        </div>
      `}const S=Ce.filter(_=>(_.title+" "+_.message).toLowerCase().includes(ie));return`
      <div class="pacom-hud-sheet-head">
        <strong style="font-size:13px; font-weight:500;">本层告警（${S.length}）</strong>
        <div style="display:flex; align-items:center; gap:4px;">
          <button type="button" class="pacom-btn pacom-btn--ghost" style="height:24px; padding:0 8px; font-size:12px;" data-go-alarms="1">告警工单 →</button>
        </div>
      </div>
      <div class="pacom-list" style="gap:8px; padding:10px;">
        ${ye?`<div class="pacom-alert-banner">${Me(ye)}</div>`:S.length===0?wt("告警",!!ie):S.map(_=>`
                  <div class="pacom-control-box" style="background:#fff;">
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
                      <strong style="font-size:13px;">${Me(_.title)}</strong>
                      <span class="pacom-badge ${_.status==="active"?"pacom-badge--warning":"pacom-badge--online"}">${_.status==="active"?"待处理":"已确认"}</span>
                    </div>
                    <div class="pacom-row-sub">${Me(_.message)}</div>
                    <div style="display:flex; gap:6px; flex-wrap:wrap;">
                      <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-locate-device="${Me(_.deviceId)}">定位设备</button>
                      ${_.status==="active"?`<button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-ack-alarm="${Me(_.id)}" ${r?"":'disabled title="当前角色无告警处理权限"'}>快速确认</button>`:""}
                    </div>
                  </div>`).join("")}
      </div>
    `}function dt(W){const ie=h,S=N().length,_=ie.level==="floor"?{devices:"搜索设备或区域…",zones:"搜索功能区…",alarms:"搜索告警…"}[g]:ie.level==="building"?"搜索楼层…":ie.level==="project"?"搜索楼宇…":"搜索项目…",k=ie.level==="floor"?`<div class="pacom-home-list-tabs" role="group" aria-label="楼层列表内容">
          ${[["devices","设备",Ie("devices",ee.length)],["zones","区域",S],["alarms","告警",Ie("alarms",W)]].map(([j,D,pe])=>`<button type="button" class="pacom-hud-pill" aria-pressed="${g===j}" data-hud-tab="${j}">${D} ${pe}</button>`).join("")}
        </div>`:(ie.level==="project"||ie.level==="building")&&W>0?`<button type="button" class="pacom-hud-pill pacom-hud-pill--alert" data-go-alarms>告警 ${Ie("alarms",W)}</button>`:"";return`
      <aside class="pacom-home-directory" id="home-directory" aria-label="空间列表">
        <div class="pacom-home-search">
          <label class="pacom-home-search-field">
            ${De("search",16)}
            <input class="pacom-input" name="spatialSearch" data-role="search" placeholder="${_}" value="${Me(c)}" aria-label="${_}" />
          </label>
          ${k}
        </div>
        <div class="pacom-home-directory-body" data-role="hud-sheet">${Vt()}</div>
      </aside>
    `}function qt(W){if(p||h.level!=="building"&&h.level!=="floor")return"";const ie=h.buildingId,S=h.projectId,_=at(ie);return!f&&_.length<=1?"":`
      <nav class="pacom-elevation-scrubber" aria-label="建筑标高楼层切换" data-role="elevation-scrubber">
        ${f?`<button type="button" class="pacom-elev-item ${h.level==="building"?"is-active":""}" data-nav-scope="building:${Me(S)}:${Me(ie)}" title="查看整栋视图">
                <span>栋</span>
                <span class="pacom-elev-tick"></span>
              </button>`:""}
        ${_.map(k=>{const j=u(k.id),D=h.level==="floor"&&h.floorId===k.id,pe=Ce.filter(ze=>ze.floorId===k.id&&ze.status==="active").length,Ee=pe>0;return`
              <button type="button" class="pacom-elev-item ${D?"is-active":""} ${j?"":"is-locked"}"
                data-nav-scope="floor:${Me(S)}:${Me(ie)}:${Me(k.id)}"
                title="${Me(k.name)}${j?Ee?` ｜ ${pe} 条告警`:"":"（无权限）"}">
                ${Ee?'<span class="pacom-elev-dot" aria-hidden="true"></span>':""}
                <span>${Me(k.name)}</span>
                <span class="pacom-elev-tick"></span>
              </button>`}).join("")}
      </nav>
    `}function oa(W,ie){const S=h;if(S.level==="floor")return be?"":`
        <div class="pacom-canvas-dock" role="toolbar" aria-label="平面图图层与缩放控制">
          <button type="button" class="pacom-dock-btn" aria-pressed="${ge==="devices"}" data-canvas-layer="devices">设备点位</button>
          <button type="button" class="pacom-dock-btn" aria-pressed="${ge==="temp"}" data-canvas-layer="temp">温度热力</button>
          <button type="button" class="pacom-dock-btn" aria-pressed="${ge==="occupancy"}" data-canvas-layer="occupancy">占用状态</button>
          <span class="pacom-dock-sep" aria-hidden="true"></span>
          <button type="button" class="pacom-dock-icon" data-zoom="out" title="缩小" aria-label="缩小">${De("minus",14)}</button>
          <button type="button" class="pacom-dock-btn" style="padding:0 8px; font-variant-numeric:tabular-nums;" data-zoom="reset" data-role="zoom-label" title="点击复位 100%">${Math.round(V*100)}%</button>
          <button type="button" class="pacom-dock-icon" data-zoom="in" title="放大" aria-label="放大">${De("plus",14)}</button>
        </div>
      `;const _=ee.length>0?Math.round(W/ee.length*100):null,k=q?S.level==="building"?"418 kWh":"1,248 kWh":"暂无数据",j=q?"96.2%":"暂无数据",D=q?String(Math.round(96.2*.45+93.6*.35+(_??100)*.2)):_!==null?`${_}%`:"暂无数据",pe=q?"健康":"在线率",Ee=S.level==="building"?nt(S.buildingId):null;return`
      <div class="pacom-canvas-dock" role="region" aria-label="空间运行态势">
        <button type="button" class="pacom-dock-metric" data-go-analysis="health">
          <span class="pacom-dot ${_!==null&&_>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
          <span>${pe} <strong>${D}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-analysis="environment">
          <span>舒适度 <strong>${j}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-analysis="energy">
          <span>今日能耗 <strong>${k}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-alarms="1">
          <span class="pacom-dot ${ie>0||G.alarms.size?"pacom-dot--warning":"pacom-dot--online"}"></span>
          <span>告警 <strong>${Ie("alarms",ie)}</strong></span>
        </button>
        ${S.level==="building"&&Ee?`<span class="pacom-dock-sep" aria-hidden="true"></span>
               <button type="button" class="pacom-dock-btn" aria-pressed="true" data-nav-scope="floor:${Me(S.projectId)}:${Me(S.buildingId)}:${Me(Ee.id)}">进入 ${Me(Ee.name)} 平面图 →</button>`:""}
      </div>
    `}function Kt(W,ie){const S=h;if(S.level==="all-projects")return`
        <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 24px 72px; cursor:default; background:radial-gradient(circle at 50% 45%, #fafaf9 0%, #f1f1ef 100%);">
          <div style="position:relative; width:min(920px, 94%); height:min(520px, 74vh); border-radius:16px; background:#ffffff; box-shadow:var(--pacom-shadow-sm); overflow:hidden;">
            <svg viewBox="0 0 920 520" style="width:100%; height:100%; display:block;" aria-label="多园区空间分布底图">
              <defs>
                <pattern id="pacom-map-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="oklch(88% 0 107 / 0.55)" stroke-width="0.75" />
                </pattern>
              </defs>
              <rect width="920" height="520" fill="url(#pacom-map-grid)" />
              <path d="M 80 340 Q 260 280 460 300 T 840 210" fill="none" stroke="oklch(82% 0.02 220 / 0.55)" stroke-width="18" stroke-linecap="round" />
              <path d="M 180 90 L 340 440 M 540 60 L 660 460" fill="none" stroke="oklch(86% 0 107 / 0.7)" stroke-width="2" stroke-dasharray="6 6" />
            </svg>
            ${o.projects.map((D,pe)=>{const Ee=new Set(o.buildings.filter(je=>je.projectId===D.id).map(je=>je.id)),ze=new Set(o.floors.filter(je=>Ee.has(je.buildingId)).map(je=>je.id)),qe=ee.filter(je=>ze.has(je.floorId)),Be=qe.filter(je=>je.connectivity==="online").length,Fe=Ce.filter(je=>ze.has(je.floorId)&&je.status==="active").length,Ye=[...ze].some(je=>G.devices.has(je))?"设备数据不完整":qe.length>0?`在线 ${Math.round(Be/qe.length*100)}%${Fe>0?` ｜ 告警 ${Fe}`:""}`:"暂无设备",Re=Q(pe,o.projects.length);return`
                <button type="button" class="pacom-pin ${pe===0?"is-selected":""}" style="left:${Re.left}%; top:${Re.top}%; padding:0 12px; height:32px; font-size:12px;" data-nav-scope="project:${Me(D.id)}">
                  <span class="pacom-dot ${Fe>0||[...ze].some(je=>G.alarms.has(je)||G.devices.has(je))?"pacom-dot--warning":Be>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                  <span>${Me(D.name)} ｜ ${Ye}</span>
                </button>`}).join("")}
          </div>
        </div>
      `;if(S.level==="project"){const D=o.projects.find(ze=>ze.id===S.projectId)??o.projects[0],pe=o.buildings.filter(ze=>!D||ze.projectId===D.id),Ee=pe.map((ze,qe)=>{const Be=new Set(at(ze.id).map(bt=>bt.id)),Fe=ee.filter(bt=>Be.has(bt.floorId)),Ye=Fe.filter(bt=>bt.connectivity==="online").length,Re=Ce.filter(bt=>Be.has(bt.floorId)&&bt.status==="active").length,je=[...Be].some(bt=>G.devices.has(bt))?"设备数据不完整":Fe.length>0?`在线 ${Math.round(Ye/Fe.length*100)}%${Re>0?` ｜ 告警 ${Re}`:""}`:"暂无设备",ft=Q(qe,pe.length);return`
            <button type="button" class="pacom-pin ${qe===0?"is-selected":""}" style="left:${ft.left}%; top:${ft.top}%; height:30px; padding:0 11px;" data-nav-scope="building:${Me(ze.projectId)}:${Me(ze.id)}">
              <span class="pacom-dot ${Re>0||[...Be].some(bt=>G.alarms.has(bt)||G.devices.has(bt))?"pacom-dot--warning":Ye>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
              <span>${Me(ze.name)} ｜ ${je}</span>
            </button>`}).join("");return D?.imageUrl?`
        <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 24px 72px; cursor:default;">
          <div style="position:relative; width:min(940px, 92%); border-radius:16px; overflow:hidden; box-shadow:0 14px 36px rgba(15,23,42,0.12); background:#fff;">
            <img src="${Me(D.imageUrl)}" alt="${Me(D.name)}俯瞰" style="width:100%; max-height:72vh; object-fit:cover; display:block;" />
            ${Ee}
          </div>
        </div>
      `:`
          <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 24px 72px; cursor:default;">
            <div class="dep-empty-card" style="max-width:560px; width:100%; background:#ffffff;">
              <div class="dep-empty-icon">${De("building-2",20)}</div>
              <strong style="font-size:16px; font-weight:500; color:var(--pacom-text-primary);">${Me(D?.name??"当前项目")}</strong>
              <span class="pacom-row-sub">暂未上传园区俯瞰图，可直接选择下方楼宇进入实时空间视图。</span>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:6px;">
                ${pe.map(ze=>`<button type="button" class="pacom-btn" data-nav-scope="building:${Me(ze.projectId)}:${Me(ze.id)}">${Me(ze.name)} →</button>`).join("")}
              </div>
            </div>
          </div>
        `}if(S.level==="building"){const D=o.buildings.find(Fe=>Fe.id===S.buildingId),pe=nt(S.buildingId),Ee=at(S.buildingId);if(!D?.imageUrl)return`
          <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 68px 72px 24px; cursor:default;">
            <div class="dep-empty-card" style="max-width:520px; width:100%; background:#ffffff;">
              <div class="dep-empty-icon">${De("layers",20)}</div>
              <strong style="font-size:16px; font-weight:500; color:var(--pacom-text-primary);">${Me(D?.name??"当前楼宇")}</strong>
              <span class="pacom-row-sub">暂未上传楼宇外观图，请通过右侧标高尺或下方入口切换楼层。</span>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:6px;">
                ${Ee.slice(0,6).map(Fe=>`<button type="button" class="pacom-btn" data-nav-scope="floor:${Me(S.projectId)}:${Me(S.buildingId)}:${Me(Fe.id)}">${Me(Fe.name)}</button>`).join("")}
              </div>
            </div>
          </div>
        `;const ze=pe?ee.filter(Fe=>Fe.floorId===pe.id):[],qe=ze.filter(Fe=>Fe.connectivity==="online").length,Be=pe&&G.devices.has(pe.id)?"设备数据不完整":ze.length>0?`在线 ${qe}/${ze.length}`:"暂无设备";return`
        <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 68px 72px 24px; cursor:default;">
          <div style="position:relative; display:inline-block;">
            <img class="pacom-plan-img" src="${Me(D.imageUrl)}" alt="${Me(D.name)} 整栋实景图" style="max-height:74vh;" />
            ${pe?`<button type="button" class="pacom-pin is-selected" style="left:52%; top:38%; height:30px; padding:0 11px;" data-nav-scope="floor:${Me(S.projectId)}:${Me(S.buildingId)}:${Me(pe.id)}">
                    <span class="pacom-dot ${Ue(pe.id)||G.devices.has(pe.id)||G.alarms.has(pe.id)?"pacom-dot--warning":qe>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <span>${Me(D.name)} ${Me(pe.name)} ｜ ${Be}</span>
                  </button>`:""}
          </div>
        </div>
      `}const _=o.floors.find(D=>D.id===S.floorId),k=o.buildings.find(D=>D.id===S.buildingId),j=N();return`
      <div class="pacom-canvas-stage" data-role="canvas-stage">
        ${be?`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                <div class="pacom-alert-banner">${Me(be)}（已严格保留当前楼层上下文，不静默跳转到其他楼层）</div>
              </div>`:_?.plan?.imageUrl?`<div class="pacom-canvas-viewport" data-role="canvas-viewport" style="transform: translate(${ke}px, ${O}px) scale(${V});">
                <div class="pacom-plan-wrap">
                  <img class="pacom-plan-img" src="${Me(_.plan.imageUrl)}" alt="${Me(k?.name??"楼宇")} ${Me(_.name)} 平面图" />
                  ${As(_,j,{selectedId:T,action:"filter-zone",detail:D=>{if(ge==="devices")return"";const pe=ee.filter(ze=>ze.floorId===_.id&&ze.logicalZoneId===D.id).map(ze=>ze.telemetry[ge]).filter(ze=>ze&&!ze.stale);if(ge==="temp"){const ze=pe.flatMap(qe=>typeof qe.value=="number"&&qe.unit==="°C"?[qe.value]:[]);return ze.length?`${(ze.reduce((qe,Be)=>qe+Be,0)/ze.length).toFixed(1)} °C`:"暂无温度数据"}const Ee=pe.flatMap(ze=>typeof ze.value=="boolean"?[ze.value]:[]);return Ee.length?Ee.some(Boolean)?"有人":"无人":"暂无占用数据"}})}
                  ${ee.filter(D=>D.planPoint).map(D=>{const pe=Ce.some(Fe=>Fe.deviceId===D.id&&Fe.status==="active"),Ee=g==="alarms",ze=T!=="all"&&D.logicalZoneId!==T||Ee&&!pe,qe=Ee&&pe?"background:var(--pacom-status-critical);":"",Be=D.planPoint.y*100;return`
                        <button type="button" class="pacom-pin ${D.id===de&&F?"is-selected":""} ${D.connectivity==="offline"?"pacom-pin--offline":""} ${ze?"pacom-pin--dimmed":""}"
                          style="left:${(D.planPoint.x*100).toFixed(2)}%; top:${Be.toFixed(2)}%; ${qe}"
                          data-pin-device="${Me(D.id)}" title="${Me(D.name)}">
                          <span class="pacom-dot ${pe?"pacom-dot--critical":da(D.connectivity,!!D.hardwareBinding).dot}"></span>
                          <span>${Me(xi(D))}</span>
                        </button>`}).join("")}
                </div>
              </div>`:`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                  <div class="dep-empty-card" style="max-width:440px;">
                    <div class="dep-empty-icon">${De("layers",20)}</div>
                    <strong style="font-size:16px; line-height:24px; font-weight:500; color:var(--pacom-text-primary);">${Me(k?.name??"")} ${Me(_?.name??"当前楼层")} 暂未上传 2D 平面底图</strong>
                    <span class="pacom-row-sub">完成底图上传与设备标记后，即可在此实时查看点位与控制设备。</span>
                    ${n.scope.visibleModules.includes("deployment")?`<a class="pacom-btn pacom-btn--primary" style="text-decoration:none;" href="#deployment?sec=floors&floor=${encodeURIComponent(_?.id??"")}">前往系统部署上传底图 →</a>`:""}
                  </div>
                </div>`}
      </div>
    `}function Ft(){if(h.level!=="floor"||!F)return"";const W=ee.find(je=>je.id===de);if(!W)return"";const ie=W.category==="lighting",S=W.category==="hvac",_=Oo(W,"dimming"),k=typeof _=="number"?_:50,j=Oo(W,"setpoint"),D=typeof j=="number"?j:24,pe=B.has(W.id),Ee=Ce.filter(je=>je.deviceId===W.id&&je.status==="active"),ze=We.filter(je=>je.deviceId===W.id&&je.status!=="closed"),qe=W.hardwareBinding?.gatewayId,Be=qe?ee.find(je=>je.id===qe)?.name??`已绑定网关（${qe}，详情不可见）`:"未绑定上游网关",Fe=Je,Ye=da(W.connectivity,!!W.hardwareBinding),Re=q?ie?[{label:"当前开关",value:k>0?"开启":"关闭"},{label:"当前亮度",value:`${k}%`},{label:"实时功率",value:k>0?`${Math.round(k*1.4)} W`:"0 W"},{label:"运行模式",value:pe?"人工覆盖":"自动策略"}]:S?[{label:"室内温度",value:`${W.telemetry.temp?.value??"23.8"}°C`},{label:"设定温度",value:`${D.toFixed(1)}°C`},{label:"运行工况",value:W.connectivity==="online"?"制冷运行":"通信离线"},{label:"控制模式",value:pe?"人工覆盖":"自动策略"}]:W.category==="sensor"?[{label:"实时温度",value:`${W.telemetry.temp?.value??"23.4"}°C`},{label:"相对湿度",value:`${W.telemetry.humidity?.value??"52"}%`},{label:"CO₂ 浓度",value:`${W.telemetry.co2?.value??"485"} ppm`},{label:"采集状态",value:W.connectivity==="online"?"正常上报":"断流异常"}]:[{label:"通信状态",value:W.connectivity==="online"?"已连通":"离线"},{label:"通信协议",value:W.hardwareBinding?.protocol.toUpperCase()??"BACNET"},{label:"网络地址",value:W.hardwareBinding?.networkAddress??"-"},{label:"心跳延迟",value:W.connectivity==="online"?"18 ms":"--"}]:Object.values(W.telemetry).map(je=>({label:je.label||je.key,value:Oo(W,je.key)===null?"暂无数据":`${je.value}${je.unit??""}`}));return`
      <aside class="pacom-drawer" aria-label="设备详情与控制">
        <div class="pacom-drawer-head">
          <div style="min-width:0;">
            <h2 class="pacom-drawer-title">${Me(W.name)}</h2>
            <div class="pacom-row-sub">${Me(aa(W.logicalZoneId))} ｜ ${Me(ki[W.category])}</div>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <span class="pacom-badge ${Ye.cls}">
              ${Ye.label}
            </span>
            <button type="button" class="pacom-drawer-close" data-role="close-drawer" aria-label="关闭设备详情" title="关闭（Esc）">
              ${De("x",16)}
            </button>
          </div>
        </div>

        <div class="pacom-tabs" role="tablist" aria-label="设备档案分页" style="width:100%; justify-content:space-between;">
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${me==="control"}" data-drawer-tab="control">控制与工况</button>
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${me==="trend"}" data-drawer-tab="trend">趋势与告警${Ee.length>0?` (${Ee.length})`:""}</button>
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${me==="profile"}" data-drawer-tab="profile">档案与图纸</button>
        </div>

        ${me==="control"?`
            <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:6px;">
              ${Re.length?"":'<p class="pacom-row-sub">暂无遥测数据</p>'}
              ${Re.map(je=>`
                  <div class="pacom-control-box" style="padding:8px 10px; gap:2px;">
                    <span class="pacom-row-sub">${Me(je.label)}</span>
                    <strong style="font-size:13px; font-weight:500;">${Me(je.value)}</strong>
                  </div>`).join("")}
            </div>

            ${S&&q?`
                <div class="pacom-schematic-strip" aria-label="暖通工况简图">
                  <div style="display:flex; justify-content:space-between; align-items:center; font-size:12px;">
                    <span style="font-weight:500; color:var(--pacom-text-primary);">实时气流工况示意</span>
                    <span class="pacom-row-sub">${W.connectivity==="online"?"制冷运转":"通信离线"}</span>
                  </div>
                  <svg viewBox="0 0 300 44" style="width:100%; height:44px; display:block;">
                    <line x1="10" y1="22" x2="290" y2="22" stroke="oklch(85.12% 0 107)" stroke-width="2" stroke-dasharray="4 3" />
                    <rect x="12" y="10" width="46" height="24" rx="6" fill="var(--pacom-surface-card)" stroke="oklch(82% 0 107)" />
                    <text x="35" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-secondary)">回风 ${Me(W.telemetry.temp?.value??"23.8")}°</text>
                    <rect x="80" y="8" width="54" height="28" rx="6" fill="${W.connectivity==="online"?"oklch(95% 0.04 145)":"var(--pacom-surface-recessed)"}" stroke="${W.connectivity==="online"?"var(--pacom-status-online)":"oklch(82% 0 107)"}" />
                    <text x="107" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">${W.connectivity==="online"?"冷盘管 开":"盘管 离线"}</text>
                    <circle cx="172" cy="22" r="13" fill="var(--pacom-surface-card)" stroke="${W.connectivity==="online"?"var(--pacom-accent-solid)":"oklch(75% 0 107)"}" stroke-width="1.5" />
                    <text x="172" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">风机</text>
                    <rect x="208" y="10" width="78" height="24" rx="6" fill="var(--pacom-surface-card)" stroke="var(--pacom-accent-solid)" />
                    <text x="247" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">送风 ${D.toFixed(1)}°C</text>
                  </svg>
                </div>`:""}

            ${ie||S?`
                <div class="pacom-control-box">
                  <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span style="font-weight:500; font-size:13px;">实时控制（网关逐设备回读）</span>
                    ${pe&&s?`<button type="button" class="pacom-btn pacom-btn--ghost" style="height:24px; padding:0 8px; font-size:12px;" data-release-override="${Me(W.id)}">恢复自动策略</button>`:s?"":'<span class="pacom-badge pacom-badge--neutral">只读</span>'}
                  </div>
                  ${W.connectivity==="offline"?'<div class="pacom-row-sub" style="color:var(--pacom-status-warning);">当前设备离线，下发后将返回网关回读超时回执。</div>':""}
                  ${ie?`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" data-ctrl-cmd="lighting.power" data-ctrl-val="true" ${s&&ya(W,"lighting.power")&&!ve?"":"disabled"}>开灯</button>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="lighting.power" data-ctrl-val="false" ${s&&ya(W,"lighting.power")&&!ve?"":"disabled"}>关灯</button>
                      </div>
                      <label style="font-size:12px; display:flex; flex-direction:column; gap:4px;">
                        亮度目标：<strong>${_===null&&!q?"待选择":`${k}%`}</strong>
                        <input type="range" name="ctrlDimming" min="0" max="100" step="10" value="${k}" data-ctrl-slider="lighting.dimming" ${s&&ya(W,"lighting.dimming")&&!ve?"":"disabled"} />
                      </label>`:`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.power" data-ctrl-val="true" ${s&&ya(W,"hvac.power")&&!ve?"":"disabled"}>开机</button>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.power" data-ctrl-val="false" ${s&&ya(W,"hvac.power")&&!ve?"":"disabled"}>关机</button>
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <span style="font-size:12px;">设定温度：</span>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.setpoint" data-ctrl-val="${D-.5}" ${s&&ya(W,"hvac.setpoint")&&typeof j=="number"&&!ve?"":"disabled"}>-0.5°C</button>
                        <strong>${D.toFixed(1)}°C</strong>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.setpoint" data-ctrl-val="${D+.5}" ${s&&ya(W,"hvac.setpoint")&&typeof j=="number"&&!ve?"":"disabled"}>+0.5°C</button>
                      </div>`}
                </div>`:""}

            ${J?`
                <div class="pacom-control-box">
                  <div style="font-size:12px; font-weight:500;">最近批次：<code>${Me(J.batchId)}</code></div>
                  <div class="pacom-receipt-list">
                    ${J.receipts.map(je=>{const ft=bc[je.status]??{text:je.status,badge:"pacom-badge--neutral"};return`
                          <div class="pacom-receipt-item">
                            <div>
                              <div><strong>${Me(je.deviceId)}</strong> ｜ ${Me(je.command)} → ${Me(je.targetValue)}</div>
                              ${je.errorMessage?`<div style="color:var(--pacom-status-critical);">${Me(je.errorMessage)}</div>`:""}
                            </div>
                            <span class="pacom-badge ${ft.badge}">${ft.text}</span>
                          </div>`}).join("")}
                  </div>
                </div>`:""}`:me==="trend"?`
              <div class="pacom-control-box" style="padding:10px 12px; gap:6px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span class="pacom-row-sub">近 24 小时趋势（${ie?"亮度 %":S?"温度 °C":W.category==="sensor"?"室内温度 °C":"链路延迟 ms"}）</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost" style="height:22px; padding:0 6px; font-size:12px;" data-go-timeseries="${Me(W.id)}">查看完整时序 →</button>
                </div>
                ${q?`<svg viewBox="0 0 280 48" style="width:100%; height:48px; display:block;">
                  <line x1="0" y1="24" x2="280" y2="24" stroke="oklch(82% 0 107)" stroke-dasharray="3 3" />
                  <polyline fill="none" stroke="${W.connectivity==="online"?"var(--pacom-accent-solid)":"var(--pacom-status-offline)"}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="${ie?"0,38 40,38 80,16 120,12 160,14 200,20 240,14 280,16":S?"0,28 40,30 80,25 120,20 160,18 200,22 240,24 280,20":"0,24 40,25 80,23 120,21 160,20 200,22 240,21 280,22"}" />
                </svg>`:'<span class="pacom-row-sub">暂无已接入的历史趋势</span>'}
              </div>

              <div class="pacom-control-box" style="gap:6px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span style="font-size:12px; font-weight:500;">本机活跃告警与未结工单</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost" style="height:22px; padding:0 6px; font-size:12px;" data-go-alarms="1">告警工单 →</button>
                </div>
                ${Ee.length===0&&ze.length===0?`<div class="pacom-row-sub">${ye||le?"告警或工单读取不完整":"当前设备没有未处理告警或未结工单。"}</div>`:`${Ee.map(je=>`
                          <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-alarm-id="${Me(je.id)}">
                            <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${Me(je.title)}</span>
                            <span class="pacom-badge pacom-badge--warning">去诊断 →</span>
                          </button>`).join("")}${ze.map(je=>`
                          <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-wo-id="${Me(je.id)}">
                            <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${Me(je.title)}</span>
                            <span class="pacom-badge pacom-badge--accent">查看工单 →</span>
                          </button>`).join("")}`}
              </div>`:`
              <div class="pacom-control-box" style="gap:6px;">
                <span style="font-size:12px; font-weight:500;">上下游拓扑关系（Twin Relationships）</span>
                <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap; font-size:12px;">
                  <span class="pacom-badge pacom-badge--neutral">${Me(Be)}</span>
                  <span class="pacom-row-sub">→</span>
                  <span class="pacom-badge pacom-badge--accent">${Me(xi(W))}</span>
                  <span class="pacom-row-sub">→</span>
                  <span class="pacom-badge pacom-badge--online">${Me(aa(W.logicalZoneId).replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</span>
                </div>
              </div>

              <div class="pacom-control-box" style="gap:6px;">
                <span style="font-size:12px; font-weight:500;">关联竣工图纸与设备手册</span>
                ${he?`<div class="pacom-info-banner">${Me(he)}</div>`:""}
                ${Fe.length===0?`<div class="pacom-row-sub">${Te?Me(Te):"当前楼层尚未上传竣工图纸或设备手册。"}</div>`:Fe.map(je=>`
                          <div class="pacom-receipt-item">
                            <span style="font-size:12px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${Me(je.name)}">${Me(je.name)}</span>
                            <button type="button" class="pacom-btn" style="height:24px; padding:0 8px; font-size:11px;" data-drawer-doc-id="${Me(je.id)}">查阅</button>
                          </div>`).join("")}
              </div>

              <details class="pacom-tech-details" open>
                <summary><span>技术标识与硬件绑定</span>${De("chevron-down",12)}</summary>
                <div class="pacom-kv-grid">
                  <span class="pacom-kv-label">设备编号</span><span><code>${Me(W.id)}</code> ｜ v${W.version}</span>
                  <span class="pacom-kv-label">图上点位</span><span>${W.planPoint?`x=${W.planPoint.x.toFixed(2)}, y=${W.planPoint.y.toFixed(2)} (图 v${W.planPoint.planVersion})`:"未标记"}</span>
                  <span class="pacom-kv-label">物理安装</span><span>${W.physicalInstalled?"现场已确认":"待现场复核"}</span>
                  <span class="pacom-kv-label">硬件绑定</span><span>${W.hardwareBinding?`${W.hardwareBinding.protocol.toUpperCase()} ｜ ${W.hardwareBinding.networkAddress}`:"未绑定"}</span>
                </div>
              </details>`}
      </aside>
    `}function Ht(W,ie){const S=re==="week",_=ee.flatMap(j=>{const D=j.telemetry.temp;return j.connectivity==="online"&&D&&!D.stale&&(!D.unit||["°C","℃","C"].includes(D.unit))&&typeof D.value=="number"&&Number.isFinite(D.value)?[D.value]:[]}),k=_.length?`${Number((_.reduce((j,D)=>j+D,0)/_.length).toFixed(1))}°C`:"暂无数据";return{isWeek:S,periodTitle:S?"本周运行汇总简报":"今日值班晨报",filename:S?"pacom-weekly-briefing.txt":"pacom-daily-briefing.txt",weatherLine:q?"广州 26°C 多云 ｜ 湿度 64% ｜ 舒适度达标 96.2%":"室外气象：暂无数据 ｜ 舒适度：暂无数据",energyLabel:S?"本周累计节能":"昨日能耗偏差",energyValue:q?S?"-7.1%（省 ¥342）":"-6.4%（省 ¥48）":"暂无数据",tempDisplay:k,onlineDisplay:Ie("devices",`${W}/${ee.length}`),alarmDisplay:Ie("alarms",ie),offlineCount:Ie("devices",ee.filter(j=>j.connectivity==="offline").length),overrideCount:ee.filter(j=>B.has(j.id)).length,openWorkOrderCount:Ie("orders",We.filter(j=>j.status!=="closed").length)}}function pa(W,ie){if(!_e)return"";const S=Ht(W,ie),_=Ce.filter(k=>k.status==="active").slice(0,2);return`
      <div class="pacom-briefing-pop" style="width:420px; top:48px; right:20px;" role="dialog" aria-label="运行简报" data-role="briefing-pop">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
          <div>
            <strong style="font-size:14px; font-weight:500;">${Me(Ke(h))} ${S.periodTitle}</strong>
            <div class="pacom-row-sub">${Me(S.weatherLine)}</div>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <div class="pacom-tabs">
              <button type="button" class="pacom-tab" style="height:24px; padding:0 8px; font-size:12px;" aria-selected="${!S.isWeek}" data-briefing-period="today">今日值班</button>
              <button type="button" class="pacom-tab" style="height:24px; padding:0 8px; font-size:12px;" aria-selected="${S.isWeek}" data-briefing-period="week">本周汇总</button>
            </div>
            <button type="button" class="pacom-drawer-close" data-toggle-briefing="1" aria-label="关闭简报">${De("x",16)}</button>
          </div>
        </div>
        <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:6px;">
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">${S.energyLabel}</span><strong style="color:${q?"var(--pacom-status-online)":"var(--pacom-text-secondary)"};">${Me(S.energyValue)}</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">当前测点均温 / 在线设备</span><strong>${Me(S.tempDisplay)} ｜ ${S.onlineDisplay}</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">待处理告警 / 离线</span><strong style="color:var(--pacom-status-warning);">${S.alarmDisplay} 告警 ｜ ${S.offlineCount} 离线</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">本次确认覆盖 / 未结工单</span><strong>${S.overrideCount} 覆盖 ｜ ${S.openWorkOrderCount} 工单</strong></div>
        </div>
        ${_.length>0?`<div style="display:flex; flex-direction:column; gap:5px;">
                <span class="pacom-row-sub">优先关注事项（点击直达）</span>
                ${_.map(k=>`
                    <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-alarm-id="${Me(k.id)}">
                      <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${Me(k.title)}</span>
                      <span class="pacom-badge pacom-badge--warning">去处置 →</span>
                    </button>`).join("")}
              </div>`:""}
        <div style="display:flex; justify-content:space-between; gap:8px;">
          <button type="button" class="pacom-btn" data-export-briefing="1">导出简报 (.txt)</button>
          <button type="button" class="pacom-btn pacom-btn--primary" data-go-alarms="1">进入告警工单 →</button>
        </div>
      </div>
    `}function St(){if(Uo(e,St)||I&&v.deferWhileComposing(St))return;if(C.disconnect(),Ge){ja(e,"home",{scrollContext:[h],body:`<div class="pacom-workspace-tools">${v.render({placement:"content",tree:o,session:n,scope:h,isOpen:I})}</div><p class="pacom-empty" role="status">正在读取当前空间…</p>`}),ua();return}if(o.projects.length===0){const j=n.scope.canEditDeployment&&n.scope.visibleModules.includes("deployment");ja(e,"home",{scrollContext:[h],body:Qa(j,!!t.createProject,"layers","home")}),e.querySelector("[data-go-create-first-project]")?.addEventListener("click",()=>{window.location.hash="#deployment?sec=projects&new=project"}),e.querySelector("[data-go-account]")?.addEventListener("click",()=>{window.location.hash="#account"});return}const W=Ce.filter(j=>j.status==="active").length,ie=ee.filter(j=>j.connectivity==="online").length,S=Ht(ie,W),_=[];ye&&_.push(ye),le&&_.push(le),Z.length>0&&_.push(...Z);const k=S.tempDisplay!=="暂无数据"?`${S.onlineDisplay} 在线 ｜ ${S.tempDisplay} ｜ 简报`:`${S.onlineDisplay} 在线 ｜ 简报`;ja(e,"home",{scrollContext:[h],body:`
          <div class="pacom-workspace-tools">
            ${v.render({placement:"content",tree:o,session:n,scope:h,alarmFloorIds:Array.from(new Set(Ce.filter(j=>j.status==="active").map(j=>j.floorId))),isOpen:I})}
            <div class="pacom-workspace-actions">
              ${be?'<span class="pacom-badge pacom-badge--warning"><span class="pacom-dot pacom-dot--warning"></span>设备数据异常</span>':`<button type="button" class="pacom-pulse-btn" data-toggle-briefing="1" aria-expanded="${_e}" title="点击查看运行简报">
                      <span class="pacom-dot ${_.length>0?"pacom-dot--warning":"pacom-dot--online"}"></span>
                      <span>${Me(k)}</span>
                      <span style="display:inline-flex; color:var(--pacom-text-secondary);">${hc}</span>
                    </button>`}
            </div>
            ${pa(ie,W)}
          </div>

        ${ce?'<p class="pacom-info-banner" role="status">实时连接已中断，重连后将重新读取设备和回执。</p>':""}
        ${ae?`<p class="pacom-info-banner" role="status">${Me(ae)}</p>`:""}

        <div class="pacom-home-pane-switch" role="group" aria-label="首页视图">
          <button type="button" class="pacom-tab" data-home-pane="list" aria-pressed="${ue==="list"}">列表</button>
          <button type="button" class="pacom-tab" data-home-pane="canvas" aria-pressed="${ue==="canvas"}">${h.level==="floor"?"楼层图":h.level==="building"?"楼宇图":"地图"}</button>
        </div>
        <div class="pacom-home-split" data-pane="${ue}">
          ${dt(W)}
          <div class="pacom-splitter" role="separator" tabindex="0" aria-controls="home-directory" aria-label="调整首页列表宽度" aria-orientation="vertical"></div>
          <section class="pacom-spatial-stage">
          ${_.length>0?`<div class="pacom-alert-banner" data-role="partial-load-banner" style="position:absolute; top:12px; left:50%; transform:translateX(-50%); z-index:22; max-width:min(760px, 90%);">
                  部分数据读取受限或失败：${Me(_.slice(0,3).join("；"))}${_.length>3?` 等 ${_.length} 项`:""}
                </div>`:""}
          ${Kt()}
          ${qt()}
          ${oa(ie,W)}
          ${Ft()}
          </section>
        </div>
    `}),Da()}function ua(){v.bind(e,{onToggle:()=>{I=!I,I&&(_e=!1),St(),I&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{I=!1},onPick:W=>{I=!1,Nt(W)}})}function en(){F=!1,te&&(ue=te.pane),St();const W=e.querySelector(".pacom-list");W&&te&&(W.scrollTop=te.scrollTop);const ie=te?.attribute??"data-pin-device",S=te?.value??de,_=[...e.querySelectorAll("["+ie+"]")].find(j=>j.getAttribute(ie)===S),k=e.querySelector("button.pacom-path-trigger")??e.querySelector("#home-content");(_?.getClientRects().length?_:k)?.focus({preventScroll:!0}),te=void 0}function Da(){ua(),e.querySelectorAll("[data-nav-scope]").forEach(k=>{k.addEventListener("click",j=>{if(j.stopPropagation(),k.dataset.navScope){const D=Lt(k.dataset.navScope);D.level==="floor"&&(ue="canvas"),Nt(D)}})}),C.bind(e),e.querySelectorAll("[data-home-pane]").forEach(k=>{k.addEventListener("click",()=>{ue=k.dataset.homePane==="canvas"?"canvas":"list",St(),e.querySelector(`[data-home-pane="${ue}"]`)?.focus({preventScroll:!0})})}),e.querySelectorAll("[data-hud-tab]").forEach(k=>{k.addEventListener("click",()=>{g=k.dataset.hudTab,c="",St(),e.querySelector(`[data-hud-tab="${g}"]`)?.focus({preventScroll:!0})})}),e.querySelector("[data-clear-directory]")?.addEventListener("click",()=>{c="",St(),e.querySelector('[data-role="search"]')?.focus()});const W=e.querySelector('[data-role="search"]');Ma(W,k=>{c=k.currentTarget.value,Tt()}),e.querySelector('[data-role="category"]')?.addEventListener("change",k=>{E=k.currentTarget.value,St()}),e.querySelectorAll("[data-filter-zone]").forEach(k=>{k.addEventListener("click",j=>{j.stopPropagation(),T=k.dataset.filterZone??"all",St()})});for(const k of["data-select-device","data-pin-device","data-locate-device"])e.querySelectorAll("["+k+"]").forEach(j=>{j.addEventListener("click",D=>{const pe=j.getAttribute(k);!pe||!ee.some(Ee=>Ee.id===pe)||(D.stopPropagation(),te={attribute:k,value:pe,pane:k==="data-pin-device"?"canvas":"list",scrollTop:e.querySelector(".pacom-list")?.scrollTop??0},de=pe,F=!0,ue="canvas",I=!1,_e=!1,St(),e.querySelector('[data-role="close-drawer"]')?.focus({preventScroll:!0}))})});e.querySelectorAll("[data-check-device]").forEach(k=>{k.addEventListener("change",()=>{const j=k.dataset.checkDevice;j&&(k.checked&&ee.some(D=>D.id===j&&ya(D,"lighting.power"))?X.add(j):X.delete(j),St(),[...e.querySelectorAll("[data-check-device]")].find(D=>D.dataset.checkDevice===j)?.focus({preventScroll:!0}))})}),e.querySelector('[data-role="close-drawer"]')?.addEventListener("click",en),e.querySelectorAll("[data-drawer-tab]").forEach(k=>{k.addEventListener("click",()=>{me=k.dataset.drawerTab??"control",he="",St()})}),e.querySelectorAll("[data-drawer-doc-id]").forEach(k=>{k.addEventListener("click",async()=>{const j=k.dataset.drawerDocId??"",D=Je.find(qe=>qe.id===j);if(!D)return;const pe=K,Ee=de,ze=()=>!$&&pe===K&&F&&me==="profile"&&de===Ee;try{const qe=await ul(t,D);if(!ze())return;ml(D.name,qe.blob),he="已下载「"+D.name+"」。"}catch(qe){if(!ze())return;he="附件读取失败。"+(qe instanceof Error?qe.message:String(qe))}St()})}),e.querySelectorAll("[data-briefing-period]").forEach(k=>{k.addEventListener("click",()=>{re=k.dataset.briefingPeriod??"today",St()})}),e.querySelectorAll("[data-go-alarm-id]").forEach(k=>{k.addEventListener("click",()=>{const j=k.dataset.goAlarmId??"",D=Ce.find(pe=>pe.id===j)?.floorId;window.location.hash=j&&D?"#alarms?"+new URLSearchParams({alarm:j,floor:D}):"#alarms"})}),e.querySelectorAll("[data-go-wo-id]").forEach(k=>{k.addEventListener("click",()=>{const j=k.dataset.goWoId??"",D=We.find(pe=>pe.id===j)?.floorId;window.location.hash=j&&D?"#alarms?"+new URLSearchParams({wo:j,floor:D}):"#alarms"})}),e.querySelector("[data-release-override]")?.addEventListener("click",k=>{const j=k.currentTarget.dataset.releaseOverride;j&&Ut([j],"device.restore_auto",!0)}),e.querySelectorAll("[data-zone-power]").forEach(k=>{k.addEventListener("click",j=>{j.stopPropagation();const D=k.dataset.zonePower,pe=k.dataset.zoneVal==="true";if(!D)return;const Ee=ee.filter(qe=>qe.logicalZoneId===D&&qe.category==="lighting").map(qe=>qe.id),ze=ee.filter(qe=>qe.logicalZoneId===D&&qe.category==="hvac").map(qe=>qe.id);Ee.length?Ut(Ee,"lighting.power",pe):ze.length&&Ut(ze,"hvac.power",pe)})}),e.querySelectorAll("[data-go-alarms]").forEach(k=>{k.addEventListener("click",()=>{window.location.hash="#alarms"})}),e.querySelectorAll("[data-go-analysis]").forEach(k=>{k.addEventListener("click",()=>{const j=k.dataset.goAnalysis||"energy";window.location.hash=`#analysis?cat=${encodeURIComponent(j)}`})}),e.querySelectorAll("[data-go-timeseries]").forEach(k=>{k.addEventListener("click",()=>{const j=k.dataset.goTimeseries||"";window.location.hash=`#analysis?tab=timeseries&device=${encodeURIComponent(j)}`})}),e.querySelectorAll("[data-toggle-briefing]").forEach(k=>{k.addEventListener("click",j=>{j.stopPropagation(),_e=!_e,_e&&(I=!1),St()})}),e.querySelector("[data-export-briefing]")?.addEventListener("click",()=>{const k=ee.filter(Be=>Be.connectivity==="online").length,j=Ce.filter(Be=>Be.status==="active").length,D=Ht(k,j),pe=[`PACOM Station ${D.periodTitle}（${Ke(h)}）`,`生成时间：${new Date().toLocaleString("zh-CN")}`,D.weatherLine,`${D.energyLabel}：${D.energyValue}`,`当前有效测点均温：${D.tempDisplay}`,`设备在线：${D.onlineDisplay}（离线 ${D.offlineCount} 台）`,`待处理告警：${D.alarmDisplay}`,`本次确认人工覆盖：${D.overrideCount} 台 ｜ 未结工单：${D.openWorkOrderCount} 项`].join(`
`),Ee=new Blob([pe],{type:"text/plain;charset=utf-8;"}),ze=URL.createObjectURL(Ee),qe=document.createElement("a");qe.href=ze,qe.download=D.filename,qe.click(),URL.revokeObjectURL(ze)}),e.querySelectorAll("[data-ctrl-cmd]").forEach(k=>{k.addEventListener("click",()=>{if(!de||!k.dataset.ctrlCmd)return;const j=k.dataset.ctrlVal??"",D=j==="true"?!0:j==="false"?!1:Number(j);Ut([de],k.dataset.ctrlCmd,D)})});const ie=e.querySelector("[data-ctrl-slider]");Gl(ie),ie?.addEventListener("change",k=>{const j=k.currentTarget;!de||!j.dataset.ctrlSlider||Ut([de],j.dataset.ctrlSlider,Number(j.value))}),e.querySelectorAll("[data-batch-cmd]").forEach(k=>{k.addEventListener("click",()=>{const j=Array.from(X),D=k.dataset.batchVal??"",pe=D==="true"?!0:D==="false"?!1:D;Ut(j,k.dataset.batchCmd,pe)})}),e.querySelectorAll("[data-ack-alarm]").forEach(k=>{k.addEventListener("click",async()=>{if(!k.dataset.ackAlarm||h.level!=="floor"||!r||!Ce.some(Ee=>Ee.id===k.dataset.ackAlarm)||k.disabled)return;k.disabled=!0;const j=h.floorId,D=K;let pe=!1;try{await t.acknowledgeAlarm(k.dataset.ackAlarm,"首页快速确认"),pe=!0;const Ee=await t.listAlarms(j);if($||D!==K||h.level!=="floor"||h.floorId!==j)return;Xe=Ee,A(j),ae="",G.alarms.delete(j),ye=null,St()}catch(Ee){if($||D!==K)return;pe&&(ye=M(Ee,"告警列表"),G.alarms.add(j)),ae=pe?"已确认，告警列表刷新失败。":M(Ee,"告警确认"),St()}})}),e.querySelectorAll("[data-canvas-layer]").forEach(k=>{k.addEventListener("click",()=>{const j=k.dataset.canvasLayer;j&&(ge=j,St())})}),e.querySelectorAll("[data-zoom]").forEach(k=>{k.addEventListener("click",()=>{const j=k.dataset.zoom;j==="in"?V=Math.min(2.6,Number((V+.2).toFixed(2))):j==="out"?V=Math.max(.6,Number((V-.2).toFixed(2))):(V=1,ke=0,O=0),ea()})}),e.querySelector('[data-role="elevation-scrubber"]')?.addEventListener("wheel",k=>{k.preventDefault();const j=h;if(j.level!=="building"&&j.level!=="floor")return;const D=at(j.buildingId),pe=[...f?[{level:"building",projectId:j.projectId,buildingId:j.buildingId}]:[],...D.map(qe=>({level:"floor",projectId:j.projectId,buildingId:j.buildingId,floorId:qe.id}))],Ee=pe.findIndex(qe=>qe.level==="building"?j.level==="building":qe.level==="floor"&&j.level==="floor"&&qe.floorId===j.floorId);if(Ee<0)return;const ze=Math.max(0,Math.min(pe.length-1,Ee+(k.deltaY>0?1:-1)));ze!==Ee&&pe[ze]&&Nt(pe[ze])},{passive:!1});const _=e.querySelector('[data-role="canvas-stage"]');if(_&&!be){let k=!1,j=!1,D=0,pe=0,Ee=0,ze=0;_.addEventListener("pointerdown",Be=>{Be.target?.closest("button, [data-filter-zone], input, select, .pacom-drawer")||(k=!0,j=!1,D=Be.clientX,pe=Be.clientY,Ee=ke,ze=O,_.classList.add("is-panning"),_.setPointerCapture?.(Be.pointerId))}),_.addEventListener("pointermove",Be=>{if(!k)return;const Fe=Be.clientX-D,Ye=Be.clientY-pe;(Math.abs(Fe)>3||Math.abs(Ye)>3)&&(j=!0),ke=Ee+Fe,O=ze+Ye,ea()});const qe=()=>{k&&(k=!1,_.classList.remove("is-panning"),!j&&(I||_e)&&(I=!1,_e=!1,St()))};_.addEventListener("pointerup",qe),_.addEventListener("pointercancel",qe),_.addEventListener("wheel",Be=>{Be.preventDefault();const Fe=Be.deltaY<0?.12:-.12;V=Math.max(.6,Math.min(2.6,Number((V+Fe).toFixed(2)))),ea()},{passive:!1}),_.addEventListener("dblclick",Be=>{Be.target?.closest("button")||(V=1,ke=0,O=0,ea())})}else e.querySelector(".pacom-spatial-stage")?.addEventListener("click",k=>{k.target?.closest("button, [data-filter-zone], input, select, .pacom-space-popover, .pacom-briefing-pop")||(I||_e)&&(I=!1,_e=!1,St())})}const ka=W=>{if(W.key==="Escape")if(I||_e){const ie=I?"button.pacom-path-trigger":"[data-toggle-briefing]";I=!1,_e=!1,St(),e.querySelector(ie)?.focus({preventScroll:!0})}else F&&en()};return e.addEventListener("keydown",ka),await Nt(h,!0),()=>{$=!0,C.disconnect(),K+=1,P&&(P(),P=null),e.removeEventListener("keydown",ka)}}const $c=new Set(["lighting","hvac","alarm_rules"]),ji={lighting:"照明",hvac:"暖通",alarm_rules:"告警",cbm:"工时维保"},qo=[{id:"comfort",title:"舒适优先",badge:"100% 准点达温",desc:"所有功能区在入驻时刻前全部达到设定温度，适合重要接待与精密实验时段。",estSaving:"预计节能 4%–6%",predictedStart:"08:02（提前 28 分钟）",savedHours:"2.4 小时"},{id:"balanced",title:"均衡节能（推荐）",badge:"动态预冷/预热",desc:"结合室外气象与历史热特性智能推迟开机，兼顾实验与办公舒适度。",estSaving:"预计节能 10%–14%",predictedStart:"08:12（推迟 18 分钟）",savedHours:"6.5 小时"},{id:"savings",title:"极致节能",badge:"无人区零新风",desc:"优先保障核心有人员区域，非占用区自动切入值守温区并降低新风负荷。",estSaving:"预计节能 16%–22%",predictedStart:"08:21（推迟 27 分钟）",savedHours:"10.8 小时"}];function wc(e){const t=new Set;for(const n of e.actions)n.command.startsWith("lighting")?t.add("照明"):n.command.startsWith("hvac")?t.add("暖通"):t.add("综合");return Array.from(t)}function Sc(e,t,n){const o=n?"var(--pacom-accent-solid)":"var(--pacom-text-muted)";return`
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
  `}function Ei(e,t){return e?t.startsWith("lighting.")&&e.category!=="lighting"?{ok:!1,error:`设备「${e.name}」不支持照明指令（${t}）。`}:t.startsWith("hvac.")&&e.category!=="hvac"?{ok:!1,error:`设备「${e.name}」不支持暖通空调指令（${t}）。`}:e.category!=="lighting"&&e.category!=="hvac"?{ok:!1,error:`设备「${e.name}」为只读或基础设施类型，不支持场景控制指令。`}:{ok:!0}:{ok:!1,error:"目标设备不存在或不属于当前目标楼层。"}}function kl(e){return e?.category==="hvac"?[{value:"hvac.setpoint",label:"空调设温 (°C)",defaultVal:"24"}]:e?.category==="lighting"?[{value:"lighting.dimming",label:"照明调光 (%)",defaultVal:"60"},{value:"lighting.power",label:"照明开关 (true/false)",defaultVal:"true"}]:[{value:"lighting.dimming",label:"照明调光 (%)",defaultVal:"60"},{value:"lighting.power",label:"照明开关 (true/false)",defaultVal:"true"},{value:"hvac.setpoint",label:"空调设温 (°C)",defaultVal:"24"}]}function Ao(e){const n=kl(e)[0];return{deviceId:e?.id??"",command:n.value,targetValue:n.defaultVal}}function xc(e){return e.receipts.length?e.receipts.some(t=>t.status==="timeout"||t.status==="failed"||t.status==="rejected")?"timeout":e.receipts.every(t=>t.status==="verified_success")?"verified":"pending":"pending"}function Li(e,t){if(!e.batchId||e.floorId!==t.floorId)throw new Error("场景回执范围不一致。");const n=[...t.actions];for(const o of e.receipts){const s=n.findIndex(r=>r.deviceId===o.deviceId&&r.command===o.command&&r.targetValue===o.targetValue);if(s<0)throw new Error("场景回执的设备、指令或目标值不一致。");n.splice(s,1)}return n.length||e.receipts.some(o=>!["verified_success","timeout","failed","rejected"].includes(o.status))?"pending":xc(e)}function kc(e,t){const n=t.trim();if(e==="lighting.power"){const s=n.toLowerCase();return s==="true"?{ok:!0,value:!0}:s==="false"?{ok:!0,value:!1}:{ok:!1,error:"照明开关目标值仅支持 true 或 false。"}}if(e==="lighting.dimming"){if(!n)return{ok:!1,error:"照明调光目标值不能为空，请输入 0–100 的数值。"};const s=Number(n);return Number.isFinite(s)?s<0||s>100?{ok:!1,error:`照明调光目标值 ${s} 超出允许范围（0–100%）。`}:{ok:!0,value:s}:{ok:!1,error:`无效的照明调光目标值「${n}」，请输入 0–100 的数值。`}}if(e==="hvac.setpoint"){if(!n)return{ok:!1,error:"空调设定温度不能为空，请输入 16–32°C 的数值。"};const s=Number(n);return Number.isFinite(s)?s<16||s>32?{ok:!1,error:`空调设定温度 ${s}°C 超出允许范围（16–32°C）。`}:{ok:!0,value:s}:{ok:!1,error:`无效的空调设定温度「${n}」，请输入 16–32°C 的数值。`}}if(!n)return{ok:!1,error:`指令 ${e} 的目标值不能为空。`};const o=Number(n);return Number.isFinite(o)?{ok:!0,value:o}:{ok:!1,error:`指令 ${e} 的目标值「${n}」无效。`}}function Ic(e,t){const n=e.floors.find(r=>r.id===t);if(!n)return t;const o=e.buildings.find(r=>r.id===n.buildingId);return[(o?e.projects.find(r=>r.id===o.projectId):void 0)?.name,o?.name,n.name].filter(Boolean).join(" / ")}function jc(e,t){const n=e.floors.find(s=>s.id===t);return n?e.buildings.find(s=>s.id===n.buildingId)?.projectId??"":""}function Ci(e,t){if(t.level==="floor"&&e.floors.some(o=>o.id===t.floorId)){const o=e.floors.find(i=>i.id===t.floorId),s=e.buildings.find(i=>i.id===o.buildingId);return{projectId:s?.projectId??"",scopeFloorIds:[o.id],defaultCreateFloorId:o.id,scopeLabel:[s?.name,o.name].filter(Boolean).join(" ")||o.name}}if(t.level==="building"&&e.buildings.some(o=>o.id===t.buildingId)){const o=e.buildings.find(r=>r.id===t.buildingId),s=e.floors.filter(r=>r.buildingId===o.id).map(r=>r.id);return{projectId:o.projectId,scopeFloorIds:s,defaultCreateFloorId:s[0]??"",scopeLabel:o.name}}if(t.level==="project"&&e.projects.some(o=>o.id===t.projectId)){const o=e.projects.find(i=>i.id===t.projectId),s=new Set(e.buildings.filter(i=>i.projectId===o.id).map(i=>i.id)),r=e.floors.filter(i=>s.has(i.buildingId)).map(i=>i.id);return{projectId:o.id,scopeFloorIds:r,defaultCreateFloorId:r[0]??"",scopeLabel:o.name}}return{projectId:"",scopeFloorIds:e.floors.map(o=>o.id),defaultCreateFloorId:"",scopeLabel:"全部项目"}}const Mo={projectId:"",calendar:{projectId:"",version:1,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:""},rules:[]};async function Ec(e,t,n){let o=Ja();const s=Pn();let r=!1;const i=await t.getSpatialTree(),u=Fa(i,n.scope);let y=Ci(u,o),m=y.projectId,f=y.scopeFloorIds,p=y.defaultCreateFloorId,h=y.scopeLabel,g=[],C=Mo,v=[];const I=new Map,c=new Set,E=new Map;function T(){c.clear(),E.forEach(Oe=>Oe()),E.clear()}let Y=0,ne=!1,se=!1,Se="",xe="manual",H="balanced",de="all",F=null,te="",ue=!1,me="",he="",_e=!1,re=!1,ge="all",q=null,B="",X="";const ee=t.mode==="demo",Ce=new Set,We=new Map;let Je=0,J="",be=ee?[{id:"ov-hvac-01",name:"东侧实验区 FCU-01",reason:"现场手动设为 22.5°C（剩 2h 18m 自动释放）"}]:[];const ye=ee?[{id:"cmd-1",at:"今日 12:15",source:"自动排程",device:"西侧办公区主照明",action:"调光 → 50%",status:"verified"},{id:"cmd-2",at:"今日 10:42",source:"条件联动",device:"东侧实验区 FCU-01",action:"节能设定 → 24.5°C",status:"overridden"},{id:"cmd-3",at:"今日 08:12",source:"自动排程",device:"当前楼层空调机组",action:"OSS 动态预冷启动",status:"verified"},{id:"cmd-4",at:"昨日 21:30",source:"自动排程",device:"西侧办公区 VAV-02",action:"夜间关停",status:"timeout"}]:[],le=ee?[{id:"cbm-fcu-01",name:"FCU 滤网清洗与风机轴承检查",equipment:"东侧实验区 FCU-01",runtimeHours:482,thresholdHours:500,enabled:!0,lastReset:"2026-09-14（CMMS 关单自动重置）"},{id:"cbm-vav-02",name:"VAV 执行器行程标定与风阀巡检",equipment:"西侧办公区 VAV-02",runtimeHours:310,thresholdHours:600,enabled:!0,lastReset:"2026-10-02（CMMS 关单自动重置）"}]:[];let Z=[];function K(){return p?I.get(p)??[]:[]}function fe(){return ee?[{id:"sch-morning",name:"工作日早间预冷与公区启动",windowLabel:`周一至周五 ｜ ${C.calendar.workdayStart} – ${C.calendar.workdayEnd}（节假日跳过）`,scope:`${h} 全部空调与公区照明`,ossManaged:!0,startHour:8.5,endHour:18.5,enabled:!0},{id:"sch-noon",name:"午间办公区柔光节能（50%）",windowLabel:"周一至周五 ｜ 12:15 – 13:45",scope:`${h} 开放办公区照明`,ossManaged:!1,startHour:12.25,endHour:13.75,enabled:!0},{id:"sch-night",name:"夜间值守巡检与非必要回路关闭",windowLabel:`每日 ｜ ${C.calendar.nightGuardStart} – 次日 ${C.calendar.nightGuardEnd}`,scope:`${h} 非实验室区域`,ossManaged:!1,startHour:21.5,endHour:6.5,enabled:!0}]:[]}let Ge=[];async function ae(){const Oe=++Y,$e=[...f],Xe=m;se=!0,T();let R=!1;const[A,G,Ie]=await Promise.all([Promise.allSettled($e.map(ce=>t.listScenes(ce))),Xe?t.getRuntimeSettings(Xe).catch(()=>(R=!0,Mo)):Promise.resolve(Mo),Promise.allSettled($e.map(ce=>t.getFloorDevices(ce)))]);if(ne||Oe!==Y)return;Ce.clear();const b=[];Xe&&(G.projectId!==Xe||G.rules.some(ce=>ce.projectId!==Xe))&&(R=!0),Je=A.filter(ce=>ce.status==="rejected").length,R&&b.push("项目策略读取失败");const V=new Map;A.forEach((ce,P)=>{const $=$e[P];ce.status==="fulfilled"&&n.scope.allowedZoneIds?.length&&Ie[P]?.status==="rejected"&&Je++,ce.status==="rejected"&&b.push(`${u.floors.find(N=>N.id===$)?.name??$} 场景读取失败`);const M=Ie[P],Q=new Set(Sa(M?.status==="fulfilled"?M.value:[],$,n.scope).map(N=>N.id));if(ce.status==="fulfilled")for(const N of ce.value)N.floorId!==$||n.scope.allowedZoneIds?.length&&!N.actions.every(at=>Q.has(at.deviceId))||V.has(N.id)||V.set(N.id,N)}),g=Array.from(V.values()),C=R?Mo:G,Se=R?"":Xe,I.clear();const ke=[];$e.forEach((ce,P)=>{const $=Ie[P];$?.status!=="fulfilled"&&(Ce.add(ce),b.push(`${u.floors.find(Q=>Q.id===ce)?.name??ce} 设备读取失败`));const M=$?.status==="fulfilled"?Sa($.value,ce,n.scope):[];I.set(ce,M),ke.push(...M)}),v=ke,J=b.join("；"),(!p||!$e.includes(p))&&(p=y.defaultCreateFloorId);const O=K();Z=[Ao(O[0])],Ge=fe(),se=!1;for(const[ce,P]of We)$e.includes(P.scene.floorId)?Te(ce,P.scene.floorId,Oe):We.delete(ce)}function Te(Oe,$e,Xe){const R=async A=>{const G=We.get(A);if(ne||Xe!==Y||!G||G.scene.floorId!==$e)return;const Ie=++G.revision,b=()=>!ne&&Xe===Y&&We.get(A)===G&&G.revision===Ie;try{const V=await t.getControlBatch(A);if(!b())return;if(V.batchId!==A)throw new Error("返回的回执批次不一致。");const ke=Li(V,G.scene),O=ye.find(ce=>ce.batchId===A);O&&(O.status=ke),F?.batchId===A&&(F=V),ke!=="pending"&&(We.delete(A),[...We.values()].some(ce=>ce.scene.floorId===$e)||(E.get($e)?.(),E.delete($e),c.delete($e)))}catch(V){if(!b())return;X=V instanceof Error?V.message:"回执读取失败。"}ve()};if(!E.has($e)){const A=t.subscribeFloorEvents($e,G=>{G.type==="control.receipt.updated"&&R(G.batchId)},()=>{c.delete($e);for(const[G,Ie]of We)Ie.scene.floorId===$e&&R(G)},()=>{!ne&&Xe===Y&&(c.add($e),ve())});E.set($e,A)}R(Oe)}await ae();function ve(){if(Uo(e,ve)||r&&s.deferWhileComposing(ve))return;const Oe=te.trim().toLowerCase(),$e=Oe?g.filter($=>`${$.name} ${$.description}`.toLowerCase().includes(Oe)):g,Xe=C.rules.filter($=>$c.has($.category)),R=de==="all"?Xe:de==="cbm"?[]:Xe.filter($=>$.category===de),A=de==="all"||de==="cbm",G=ge==="issues"?ye.filter($=>$.status!=="verified"):ye,Ie=qo.find($=>$.id===H)??qo[1],b=n.scope.canControlDevices,V=n.scope.canEditScenes,ke=n.scope.canEditSettings,O=n.scope.activeOverrides.find($=>$.module==="settings"&&$.status==="active");ja(e,"scenes",{scrollContext:[xe,o],body:`
          <div class="pacom-workspace-tools">
            ${s.render({placement:"content",tree:u,session:n,scope:o,isOpen:r})}
            <div class="pacom-workspace-actions">
              ${xe==="rules"?ke?O?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>':""}
              ${ee?`<button type="button" class="pacom-badge ${be.length>0?"pacom-badge--warning":"pacom-badge--online"}" style="border:0; cursor:pointer; height:26px; padding:0 10px;" data-toggle-overrides="1" title="安全优先级：人工覆盖 > 快捷场景 > 条件联动 > 排程与节能">
                ${be.length>0?`人工覆盖中：${be.length} 台 ${De("chevron-down",12)}`:`全部自动托管 ${De("check",12)}`}
              </button>`:""}
              <button type="button" class="pacom-btn ${re?"pacom-btn--primary":""}" data-toggle-cmdlog="1">执行日志（${ye.length}）</button>
              ${xe==="manual"?`<button class="pacom-btn pacom-btn--primary" data-toggle-create="1" ${V?"":"disabled"}>${ue?"收起表单":"+ 新建场景"}</button>`:xe==="schedule_oss"?'<button class="pacom-btn" data-go-settings="1">调整工作日历 →</button>':""}
            </div>
        ${_e?`
            <div class="pacom-briefing-pop" style="width:380px;" role="dialog" aria-label="人工覆盖设备管理">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <div>
                  <strong style="font-size:14px; font-weight:500;">人工覆盖中设备（${be.length}）</strong>
                  <div class="pacom-row-sub">自动排程与节能策略已暂停，释放后恢复托管</div>
                </div>
                <button type="button" class="pacom-drawer-close" data-toggle-overrides="1" aria-label="关闭">${De("x",16)}</button>
              </div>
              ${be.length===0?'<div class="pacom-info-banner">当前无人工覆盖设备，所有可控设备均按自动策略运行。</div>':be.map($=>`
                        <div class="pacom-receipt-item">
                          <div>
                            <div style="font-weight:500; font-size:13px;">${a($.name)}</div>
                            <div class="pacom-row-sub">${a($.reason)}</div>
                          </div>
                          <button type="button" class="pacom-btn" data-release-one="${a($.id)}" ${b?"":"disabled"}>恢复自动</button>
                        </div>`).join("")}
              ${be.length>0?`<button type="button" class="pacom-btn pacom-btn--primary" data-release-all-overrides="1" ${b?"":"disabled"}>一键全部恢复自动策略</button>`:""}
            </div>`:""}

          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="场景分类">
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${xe==="manual"}" data-scene-tab="manual">快捷场景${Je===0?`（${g.length}）`:Je<f.length?`（已读 ${g.length}）`:""}</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${xe==="schedule_oss"}" data-scene-tab="schedule_oss">排程与节能</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${xe==="rules"}" data-scene-tab="rules">条件联动（${Xe.length+le.length}）</button>
          </nav>

        ${re?`
            <aside class="pacom-drawer-side" role="dialog" aria-label="策略指令执行流水">
              <div style="padding:14px 18px; border-bottom:var(--hw) solid var(--pacom-border-subtle); display:flex; justify-content:space-between; align-items:center; gap:8px;">
                <div>
                  <strong style="font-size:15px; font-weight:500;">策略执行日志（Viewing Commands）</strong>
                  <div class="pacom-row-sub">自动排程、联动与场景下发的实时回读流水</div>
                </div>
                <button type="button" class="pacom-drawer-close" data-toggle-cmdlog="1" aria-label="关闭执行日志">${De("x",16)}</button>
              </div>
              <div style="padding:10px 18px; border-bottom:var(--hw) solid var(--pacom-border-subtle); display:flex; justify-content:space-between; align-items:center;">
                <div class="pacom-tabs">
                  <button class="pacom-tab" aria-selected="${ge==="all"}" data-log-filter="all">全部（${ye.length}）</button>
                  <button class="pacom-tab" aria-selected="${ge==="issues"}" data-log-filter="issues">异常与被覆盖</button>
                </div>
                <span class="pacom-row-sub">共 ${G.length} 条</span>
              </div>
              ${!ee&&!G.length?'<p class="pacom-row-sub">本次访问尚无符合条件的执行记录。</p>':""}
              <div style="flex:1; overflow-y:auto; padding:12px 18px; display:flex; flex-direction:column; gap:8px;">
                ${G.map($=>`
                    <div class="pacom-receipt-item" style="align-items:flex-start;">
                      <div style="display:flex; flex-direction:column; gap:2px;">
                        <div style="display:flex; align-items:center; gap:6px;">
                          <strong style="font-size:13px;">${a($.device)}</strong>
                          <span class="pacom-badge pacom-badge--neutral">${a($.source)}</span>
                        </div>
                        <span class="pacom-row-sub">${a($.action)} ｜ ${a($.at)}</span>
                      </div>
                      <span class="pacom-badge ${$.status==="verified"?"pacom-badge--online":$.status==="pending"?"pacom-badge--accent":$.status==="overridden"?"pacom-badge--warning":"pacom-badge--critical"}">
                        ${$.status==="verified"?"回读确认":$.status==="pending"?"等待回读":$.status==="overridden"?"覆盖跳过":"执行异常/超时"}
                      </span>
                    </div>`).join("")}
              </div>
            </aside>`:""}

        <div class="pacom-content-page">
          ${B?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${a(B)}</span></div>`:""}
          ${c.size?'<div class="pacom-alert-banner" role="status">场景回执连接已中断，重连后核对未完成的设备。</div>':""}
          ${J?`<div class="pacom-alert-banner" role="status">${a(J)} <button class="pacom-btn" data-retry-scenes>重新读取</button></div>`:""}
          ${X?`<div class="pacom-alert-banner">${a(X)}</div>`:""}

          ${xe==="manual"?`
              ${F?`
                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <div style="display:flex; align-items:center; gap:8px;">
                        <h2 class="pacom-section-title">最近执行逐设备回执</h2>
                        <span class="pacom-badge pacom-badge--accent">批次 ${a(F.batchId)}</span>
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
                            ${F.receipts.map($=>`
                                <tr>
                                  <td><code style="font-size:12px;">${a($.deviceId)}</code></td>
                                  <td>${a($.command)}</td>
                                  <td>${a(String($.targetValue))}${$.errorMessage?`<div class="pacom-row-sub" style="color:var(--pacom-status-critical);">${a($.errorMessage)}</div>`:""}</td>
                                  <td>
                                    <span class="pacom-badge ${$.status==="verified_success"?"pacom-badge--online":$.status==="timeout"?"pacom-badge--critical":"pacom-badge--accent"}">${a($.status)}</span>
                                  </td>
                                </tr>`).join("")}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </section>`:""}

              ${ue?(()=>{const $=K();return`
                  <section class="pacom-section">
                    <h2 class="pacom-section-title">新建快捷场景（多设备动作编排）</h2>
                    <form class="pacom-settings-card" data-role="new-scene-form">
                      ${f.length>1||o.level==="all-projects"&&f.length>0?`
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title">目标楼层</span>
                              <span class="pacom-setting-desc">当前为多楼层范围，请明确新场景归属的具体楼层</span>
                            </div>
                            <div class="pacom-setting-control" style="width:min(320px,100%);">
                              <select class="pacom-select" name="createFloorId" data-create-floor aria-label="目标楼层" ${se?"disabled":""}>
                                <option value="" disabled ${p?"":"selected"}>选择目标楼层</option>
                                ${f.map(M=>`<option value="${a(M)}" ${M===p?"selected":""}>${a(Ic(u,M))}</option>`).join("")}
                              </select>
                            </div>
                          </div>`:""}
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">场景名称与说明</span>
                          <span class="pacom-setting-desc">例如「实验区午休调光」「重要来访接待模式」</span>
                        </div>
                        <div class="pacom-setting-control" style="width:min(460px,100%); gap:8px;">
                          <input class="pacom-input" name="name" value="${a(me)}" placeholder="场景名称" required />
                          <input class="pacom-input" name="description" value="${a(he)}" placeholder="联动效果说明" required />
                        </div>
                      </div>
                      <div class="pacom-setting-row" style="flex-direction:column; align-items:stretch; gap:8px;">
                        <div style="display:flex; justify-content:space-between; align-items:center;">
                          <span class="pacom-setting-title">联动动作列表（${Z.length} 条）</span>
                          <button type="button" class="pacom-btn" data-add-draft-action="1" ${se||$.length===0?"disabled":""}>+ 添加动作行</button>
                        </div>
                        ${$.length===0?'<div class="pacom-info-banner">当前目标楼层暂无可控设备，无法添加场景动作。</div>':Z.map((M,Q)=>{const N=$.find(nt=>nt.id===M.deviceId)??$[0],at=kl(N);return`
                            <div class="pacom-scene-action-fields">
                              <select class="pacom-select" name="draftDevice-${Q}" data-draft-dev="${Q}" aria-label="目标设备" ${se?"disabled":""}>
                                ${$.map(nt=>`<option value="${a(nt.id)}" ${nt.id===M.deviceId?"selected":""}>${a(nt.name)}</option>`).join("")}
                              </select>
                              <select class="pacom-select" name="draftCommand-${Q}" data-draft-cmd="${Q}" aria-label="执行指令" ${se?"disabled":""}>
                                ${at.map(nt=>`<option value="${nt.value}" ${M.command===nt.value?"selected":""}>${a(nt.label)}</option>`).join("")}
                              </select>
                              <input class="pacom-input" name="draftTargetValue-${Q}" data-draft-val="${Q}" value="${a(M.targetValue)}" placeholder="目标值" aria-label="目标值" ${se?"disabled":""} />
                              <button type="button" class="pacom-btn pacom-btn--ghost" data-del-draft-action="${Q}" ${Z.length<=1?"disabled":""}>移除</button>
                            </div>`}).join("")}
                      </div>
                      <div class="pacom-setting-row" style="justify-content:flex-end;">
                        <button class="pacom-btn" type="button" data-toggle-create="1">取消</button>
                        <button class="pacom-btn pacom-btn--primary" type="submit" ${!V||se||!p||$.length===0?"disabled":""}>保存场景</button>
                      </div>
                    </form>
                  </section>`})():""}

              <div class="pacom-table-toolbar" style="padding:0; border:0;">
                <input class="pacom-input" name="sceneSearch" style="max-width:300px;" data-scene-search placeholder="搜索快捷场景名称或说明…" value="${a(te)}" aria-label="搜索快捷场景" />
                <span class="pacom-row-sub">${Je?"已读取的场景":`共 ${$e.length} 个一键场景`}</span>
              </div>

              <div class="pacom-scene-grid">
                ${$e.length===0?`<div class="pacom-card" style="grid-column:1/-1;"><div class="pacom-empty-state"><strong>${Je?"当前范围的场景尚未读全":"暂无匹配场景"}</strong><span>可清空搜索条件或点击右上角新建快捷场景。</span></div></div>`:$e.map($=>{const M=wc($),Q=$.actions.slice(0,3).map(N=>{const at=v.find(gt=>gt.id===N.deviceId)?.name.replace(/^东侧实验区\s*|^西侧办公区\s*/,"")??N.deviceId,nt=N.command==="lighting.dimming"?`亮度 ${N.targetValue}%`:N.command==="hvac.setpoint"?`设温 ${N.targetValue}°C`:N.targetValue?"开启":"关闭";return`<span class="pacom-badge pacom-badge--neutral">${a(at)} → ${a(nt)}</span>`}).join("");return`
                            <section class="pacom-card" style="gap:10px;">
                              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                                <strong style="font-size:15px; font-weight:500;">${a($.name)}</strong>
                                <div style="display:flex; gap:4px; flex-wrap:wrap;">
                                  ${M.map(N=>`<span class="pacom-badge pacom-badge--accent">${a(N)}</span>`).join("")}
                                  <span class="pacom-badge pacom-badge--neutral">${$.actions.length} 动作</span>
                                </div>
                              </div>
                              <p style="margin:0; font-size:13px; color:var(--pacom-text-secondary); line-height:20px;">${a($.description)}</p>
                              <div style="display:flex; gap:6px; flex-wrap:wrap;">${Q}</div>
                              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle); margin-top:auto;">
                                <div class="pacom-row-sub">
                                  最近执行：${a($.lastExecutedAt?$.lastExecutedAt.slice(5,16).replace("T"," "):"尚未执行")}
                                </div>
                                <button class="pacom-btn pacom-btn--primary" data-exec-scene="${a($.id)}" ${b?"":"disabled"}>一键执行</button>
                              </div>
                            </section>`}).join("")}
              </div>`:xe==="schedule_oss"?ee?`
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
                    <span class="pacom-kpi-delta">当前人工覆盖挂起：${be.length} 台</span>
                  </div>
                </div>

                <section class="pacom-section">
                  <div class="pacom-section-head">
                    <h2 class="pacom-section-title">智能启停节能策略（OSS）</h2>
                    <span class="pacom-row-sub">作用于下方标记为「OSS 托管」的排程</span>
                  </div>
                  <div class="pacom-mode-grid">
                    ${qo.map($=>`
                      <button type="button" class="pacom-mode-card" aria-pressed="${H===$.id}" data-oss-mode="${$.id}" ${b?"":"disabled"}>
                        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                          <strong style="font-size:15px; font-weight:500;">${$.title}</strong>
                          <span class="pacom-badge ${H===$.id?"pacom-badge--online":"pacom-badge--neutral"}">${H===$.id?"当前生效":$.badge}</span>
                        </div>
                        <span class="pacom-setting-desc">${$.desc}</span>
                        <span class="pacom-row-sub" style="margin-top:4px; color:var(--pacom-text-primary); font-weight:500;">${$.estSaving}</span>
                      </button>`).join("")}
                  </div>
                </section>

                <section class="pacom-section">
                  <div class="pacom-section-head">
                    <h2 class="pacom-section-title">${a(h)} 自动排程时间表</h2>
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
                          ${Ge.map($=>`
                              <tr>
                                <td>
                                  <div style="font-weight:500; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                    <span>${a($.name)}</span>
                                    ${$.ossManaged?'<span class="pacom-badge pacom-badge--accent">OSS 托管</span>':""}
                                  </div>
                                  <div class="pacom-row-sub">${a($.windowLabel)}</div>
                                </td>
                                <td>${Sc($.startHour,$.endHour,$.enabled)}</td>
                                <td><span class="pacom-row-sub">${a($.scope)}</span></td>
                                <td>
                                  <div style="display:flex; justify-content:flex-end; align-items:center; gap:8px;">
                                    <span class="pacom-row-sub">${$.enabled?"已启用":"已暂停"}</span>
                                    <button
                                      type="button"
                                      class="pacom-switch"
                                      role="switch"
                                      aria-checked="${$.enabled}"
                                      aria-label="切换排程 ${a($.name)}"
                                      data-toggle-schedule="${a($.id)}"
                                      ${b?"":"disabled"}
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
                    <div class="pacom-count-pills" role="group" aria-label="按系统筛选规则">
                      ${["all","lighting","hvac","alarm_rules","cbm"].map($=>{const M=$==="all"?"全部":ji[$]??$,Q=$==="all"?Xe.length+le.length:$==="cbm"?le.length:Xe.filter(N=>N.category===$).length;return`
                            <button type="button" class="pacom-count-pill" aria-pressed="${de===$}" data-rule-cat="${$}">
                              <span>${M}</span><span class="pacom-count-num">${Q}</span>
                            </button>`}).join("")}
                    </div>
                  </div>
                  <div class="pacom-settings-card">
                    ${R.map($=>{const M=q===$.id;return`
                          <div class="pacom-setting-row" style="flex-direction:column; align-items:stretch; gap:10px;">
                            <div style="display:flex; align-items:center; justify-content:space-between; gap:16px; flex-wrap:wrap;">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">
                                  <span class="pacom-badge pacom-badge--accent">${a(ji[$.category]??$.category)}</span>
                                  <span>${a($.name)}</span>
                                  <span class="pacom-badge pacom-badge--neutral">v${$.version}</span>
                                </span>
                                <span class="pacom-setting-desc">${a($.summary)} ｜ 范围：${a($.scopeLabel)} ｜ 回执：${a($.receiptSummary??"暂无回执")}</span>
                              </div>
                              <div class="pacom-setting-control">
                                <button type="button" class="pacom-btn pacom-btn--ghost" data-expand-rule="${a($.id)}">${M?"收起逻辑":"查看逻辑"}</button>
                                <span class="pacom-row-sub">${$.enabled?"已启用":"已停用"}</span>
                                <button
                                  type="button"
                                  class="pacom-switch"
                                  role="switch"
                                  aria-checked="${$.enabled?"true":"false"}"
                                  aria-label="切换 ${a($.name)}"
                                  data-toggle-strategy-rule="${a($.id)}"
                                  data-rule-ver="${$.version}"
                                  data-rule-next="${!$.enabled}"
                                  ${ke?"":"disabled"}
                                >
                                  <span class="pacom-switch-thumb"></span>
                                </button>
                              </div>
                            </div>
                            ${M?`
                                <div class="pacom-control-box" style="gap:6px; font-size:12px;">
                                  ${ee?`<div><strong>IF 触发条件：</strong>${$.category==="hvac"?"室外气象/室内 CO₂ 连续 10 分钟超出舒适基线":$.category==="lighting"?"功能区连续 15 分钟无人占用且照度 > 350 lx":"监测点连续 3 个心跳周期越限或断流"}</div>
                                  <div><strong>THEN 执行动作：</strong>自动下发边界内节能指令并等待网关逐设备回读（人工覆盖状态自动跳过）</div>`:`<div>${a($.summary)}</div>`}
                                  <div class="pacom-row-sub">作用范围：${a($.scopeLabel)} ｜ 当前版本：v${$.version} ｜ 最近同步：${a($.receiptSummary??"暂无回执")}</div>
                                </div>`:""}
                          </div>`}).join("")}
                    ${A?le.map($=>{const M=Math.min(100,Math.round($.runtimeHours/$.thresholdHours*100));return`
                                <div class="pacom-setting-row">
                                  <div class="pacom-setting-meta" style="gap:6px;">
                                    <span class="pacom-setting-title">
                                      <span class="pacom-badge pacom-badge--online">工时维保 CBM</span>
                                      <span>${a($.name)}</span>
                                      <span class="pacom-badge ${M>=90?"pacom-badge--warning":"pacom-badge--neutral"}">${$.runtimeHours} / ${$.thresholdHours} h（${M}%）</span>
                                    </span>
                                    <div class="pacom-progress-track" style="max-width:340px;">
                                      <div class="pacom-progress-fill" style="width:${M}%; background:${M>=90?"var(--pacom-status-warning)":"var(--pacom-status-online)"};"></div>
                                    </div>
                                    <span class="pacom-setting-desc">绑定设备：${a($.equipment)} ｜ 上次重置：${a($.lastReset)}</span>
                                  </div>
                                  <div class="pacom-setting-control">
                                    <span class="pacom-row-sub">${$.enabled?"监测中":"已停用"}</span>
                                    <button type="button" class="pacom-switch" role="switch" aria-checked="${$.enabled}" data-toggle-cbm="${a($.id)}" aria-label="切换 ${a($.name)}" ${ke?"":"disabled"}>
                                      <span class="pacom-switch-thumb"></span>
                                    </button>
                                  </div>
                                </div>`}).join(""):""}
                  </div>
                </section>`}
        </div>
    `}),s.bind(e,{onToggle:()=>{r=!r,ve(),r&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{r=!1},onPick:$=>{o=$,r=!1,y=Ci(u,$),m=y.projectId,f=y.scopeFloorIds,p=y.defaultCreateFloorId,h=y.scopeLabel,F=null,ee||(ye.length=0),We.clear(),J="",B="",X="",se=!0,ve(),ae().then(()=>ve())}}),e.querySelectorAll("[data-scene-tab]").forEach($=>{$.addEventListener("click",()=>{xe=$.dataset.sceneTab??"manual",B="",ve()})}),e.querySelectorAll("[data-toggle-overrides]").forEach($=>{$.addEventListener("click",()=>{_e=!_e,ve()})}),e.querySelector("[data-release-all-overrides]")?.addEventListener("click",()=>{b&&(be=[],B="已释放全部人工覆盖设备，自动节能策略已恢复托管。",ve())}),e.querySelectorAll("[data-release-one]").forEach($=>{$.addEventListener("click",()=>{if(!b)return;const M=$.dataset.releaseOne;be=be.filter(Q=>Q.id!==M),B="已恢复该设备的自动策略托管。",ve()})}),e.querySelectorAll("[data-toggle-cmdlog]").forEach($=>{$.addEventListener("click",()=>{re=!re,ve()})}),e.querySelectorAll("[data-log-filter]").forEach($=>{$.addEventListener("click",()=>{ge=$.dataset.logFilter??"all",ve()})}),e.querySelector("[data-close-batch]")?.addEventListener("click",()=>{F=null,ve()}),e.querySelector("[data-go-settings]")?.addEventListener("click",()=>{window.location.hash="#settings"}),e.querySelectorAll("[data-oss-mode]").forEach($=>{$.addEventListener("click",()=>{if(!b)return;const M=$.dataset.ossMode;if(!M)return;H=M;const Q=qo.find(N=>N.id===M);B=`已切换至「${Q?.title??M}」模式（明日预测启动 ${Q?.predictedStart??""}）。`,ve()})}),e.querySelectorAll("[data-toggle-schedule]").forEach($=>{$.addEventListener("click",()=>{if(!b)return;const M=$.dataset.toggleSchedule,Q=Ge.find(N=>N.id===M);Q&&(Q.enabled=!Q.enabled,B=`排程「${Q.name}」已${Q.enabled?"恢复启用":"临时暂停"}。`,ve())})}),e.querySelectorAll("[data-rule-cat]").forEach($=>{$.addEventListener("click",()=>{de=$.dataset.ruleCat??"all",ve()})}),e.querySelectorAll("[data-expand-rule]").forEach($=>{$.addEventListener("click",()=>{const M=$.dataset.expandRule??null;q=q===M?null:M,ve()})}),e.querySelectorAll("[data-toggle-cbm]").forEach($=>{$.addEventListener("click",()=>{if(!ke)return;const M=le.find(Q=>Q.id===$.dataset.toggleCbm);M&&(M.enabled=!M.enabled,B=`工时维保规则「${M.name}」已${M.enabled?"启用":"停用"}。`,ve())})}),e.querySelectorAll("[data-toggle-strategy-rule]").forEach($=>{$.addEventListener("click",async()=>{const M=m,Q=Y,N=$.dataset.toggleStrategyRule,at=C.rules.find(nt=>nt.id===N&&nt.projectId===M);if(!(!ke||!at||se||Se!==M||o.level==="all-projects")){X="";try{if(await t.toggleRuntimeRule(at.id,$.dataset.ruleNext==="true",at.version),ne||Q!==Y)return;const nt=await t.getRuntimeSettings(M);if(ne||Q!==Y)return;if(nt.projectId!==M||nt.rules.some(gt=>gt.projectId!==M))throw new Error("返回的规则范围与当前项目不一致。");C=nt,B="条件联动规则已更新。"}catch(nt){if(ne||Q!==Y)return;X=nt instanceof Error?nt.message:String(nt)}ve()}})}),e.querySelectorAll("[data-toggle-create]").forEach($=>{$.addEventListener("click",()=>{!V&&!ue||(ue=!ue,ve())})}),e.querySelector("[data-create-floor]")?.addEventListener("change",$=>{const M=$.currentTarget.value;if(f.includes(M)){p=M;const Q=K();Z=[Ao(Q[0])],X="",ve()}});const ce=e.querySelector('[data-role="new-scene-form"]');ce?.querySelector('input[name="name"]')?.addEventListener("input",$=>{me=$.currentTarget.value}),ce?.querySelector('input[name="description"]')?.addEventListener("input",$=>{he=$.currentTarget.value}),e.querySelector("[data-add-draft-action]")?.addEventListener("click",()=>{if(!V||se)return;const $=K();Z.push(Ao($[0])),ve()}),e.querySelectorAll("[data-del-draft-action]").forEach($=>{$.addEventListener("click",()=>{if(!V)return;const M=Number($.dataset.delDraftAction);Z.length>1&&(Z.splice(M,1),ve())})}),e.querySelectorAll("[data-draft-dev]").forEach($=>{$.addEventListener("change",()=>{if(!V)return;const M=Z[Number($.dataset.draftDev)];if(!M)return;M.deviceId=$.value;const Q=K().find(N=>N.id===$.value);if(Q&&!Ei(Q,M.command).ok){const N=Ao(Q);M.command=N.command,M.targetValue=N.targetValue}ve()})}),e.querySelectorAll("[data-draft-cmd]").forEach($=>{$.addEventListener("change",()=>{if(!V)return;const M=Z[Number($.dataset.draftCmd)];M&&(M.command=$.value)})}),e.querySelectorAll("[data-draft-val]").forEach($=>{$.addEventListener("change",()=>{if(!V)return;const M=Z[Number($.dataset.draftVal)];M&&(M.targetValue=$.value)})});const P=e.querySelector("[data-scene-search]");Ma(P,$=>{const M=$.currentTarget,Q=M.selectionStart??M.value.length;te=M.value,ve();const N=e.querySelector("[data-scene-search]");N&&(N.focus(),N.setSelectionRange(Q,Q))}),e.querySelector("[data-retry-scenes]")?.addEventListener("click",()=>void ae().then(ve)),e.querySelectorAll("[data-exec-scene]").forEach($=>{$.addEventListener("click",async()=>{if(!b)return;X="";const M=g.find(N=>N.id===$.dataset.execScene),Q=Y;try{if(!M||se||Ce.has(M.floorId)||$.disabled)return;$.disabled=!0;const N=await t.executeScene(M.id);if(ne||Q!==Y)return;const at=Li(N,M);at==="pending"&&(We.set(N.batchId,{scene:M,revision:0}),Te(N.batchId,M.floorId,Q)),F=N,M.lastExecutedAt=N.createdAt,ye.unshift({id:`cmd-${Date.now()}`,batchId:F.batchId,at:"刚刚",source:"快捷场景",device:M?.name??"快捷场景",action:`${F.receipts.length} 台设备联动下发`,status:at}),ve()}catch(N){if(ne||Q!==Y)return;X=N instanceof Error?N.message:String(N),ve()}})}),e.querySelector('[data-role="new-scene-form"]')?.addEventListener("submit",async $=>{if($.preventDefault(),!V||se)return;const M=new FormData($.currentTarget);me=String(M.get("name")??me),he=String(M.get("description")??he),X="";const Q=p,N=Q?jc(u,Q):"";if(!N||!Q||!f.includes(Q)){X="当前无可用的已授权项目或楼层，无法创建场景。",ve();return}const at=K(),nt=[];for(let gt=0;gt<Z.length;gt++){const Ke=Z[gt];if(!Ke.deviceId){X=`第 ${gt+1} 条动作未选择有效目标设备。`,ve();return}const st=at.find(Nt=>Nt.id===Ke.deviceId);if(!st||st.floorId&&st.floorId!==Q){X=`第 ${gt+1} 条动作的目标设备不属于当前目标楼层，请重新选择。`,ve();return}const Ue=Ei(st,Ke.command);if(!Ue.ok){X=`第 ${gt+1} 条动作指令与设备能力不匹配：${Ue.error}`,ve();return}const xt=kc(Ke.command,Ke.targetValue);if(!xt.ok){X=`第 ${gt+1} 条动作参数无效：${xt.error}`,ve();return}nt.push({deviceId:Ke.deviceId,command:Ke.command,targetValue:xt.value})}try{await t.createScene({projectId:N,floorId:Q,name:me,description:he,actions:nt}),me="",he="",await ae(),ue=!1,B=`快捷场景已保存（共绑定 ${nt.length} 条联动动作）。`,ve()}catch(gt){X=gt instanceof Error?gt.message:String(gt),ve()}})}ve();const Pe=()=>{ne||(ne=!0,window.removeEventListener("hashchange",Pe),Y+=1,T())};return window.addEventListener("hashchange",Pe,{once:!0}),Pe}const qi={calendar:{label:"工作时间",icon:"calendar",subtitle:"配置工作日作息时段、夜间值守窗口、法定节假日跳过与特殊例外日期。"},energy_weather:{label:"能耗计费",icon:"zap",subtitle:"维护室外气象数据源、计费与能效面积、电价计费模式及区域电网碳排放因子。"},guardrails:{label:"控制参数",icon:"shield-check",subtitle:"设定空调温区安全限值、人工覆盖自动释放时长、指令回读超时及默认参数模板。"},notifications:{label:"消息通知",icon:"bell",subtitle:"管理每日晨间简报、夜间静默免打扰、按工作组分流推送及超时自动派单规则。"}};function eo(e,t){return e.length===0?'<div class="pacom-empty-state"><strong>暂无关联策略项</strong><span>当前分类下尚未绑定后台规则。</span></div>':e.map(n=>`
      <div class="pacom-setting-row">
        <div class="pacom-setting-meta">
          <span class="pacom-setting-title">
            <span>${a(n.name)}</span>
            <span class="pacom-badge pacom-badge--neutral">v${n.version}</span>
            <span class="pacom-badge pacom-badge--accent">${a(n.scopeLabel)}</span>
          </span>
          <span class="pacom-setting-desc">${a(n.summary)} ｜ 回执：${a(n.receiptSummary??"暂无回执")}</span>
        </div>
        <div class="pacom-setting-control">
          <span class="pacom-row-sub">${n.enabled?"已启用":"已停用"}</span>
          <button
            type="button"
            class="pacom-switch"
            role="switch"
            aria-checked="${n.enabled?"true":"false"}"
            aria-label="切换 ${a(n.name)}"
            data-toggle-rule="${a(n.id)}"
            data-rule-ver="${n.version}"
            data-rule-next="${!n.enabled}"
            ${t?"":"disabled"}
          >
            <span class="pacom-switch-thumb"></span>
          </button>
        </div>
      </div>`).join("")}async function Lc(e,t,n){let o="calendar",s=Ja();const r=Pn();let i=!1;const u=Fa(await t.getSpatialTree(),n.scope);function y(ge){return ge.level!=="all-projects"&&u.projects.some(q=>q.id===ge.projectId)?ge.projectId:""}function m(ge=""){return{projectId:ge,calendar:{projectId:ge,version:1,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:""},rules:[]}}function f(ge){const q=u.projects.find(Je=>Je.id===ge)?.name??"当前项目",X=u.buildings.filter(Je=>Je.projectId===ge)[0],ee=X?u.floors.find(Je=>Je.buildingId===X.id):void 0,Ce=X?`${q} / ${X.name}`:q,We=X&&ee?`${X.name} ${ee.name}`:Ce;return[{id:"nr-1",groupName:"暖通运维组",scope:Ce,severity:"严重与重要",channels:"短信 + 站内",enabled:!0},{id:"nr-2",groupName:"强电照明组",scope:We,severity:"仅严重告警",channels:"站内 + 邮件",enabled:!0},{id:"nr-3",groupName:"园区物业值班组",scope:`${q}（全项目）`,severity:"全部告警",channels:"站内横幅",enabled:!0}]}let p=y(s),h="",g=0,C=!1,v="",I=m(""),c=I.calendar.workdayStart,E=I.calendar.workdayEnd,T=!0,Y=[];const ne=[{id:"sd-1",date:"2026-11-28",label:"实验室周末科研加班",mode:"保持工作日工况"}];let se="flat";const Se=t.mode!=="demo",xe={weatherSource:"regional_station",billingArea:"34656.3",tariffYuan:"0.86",tariffPeak:"1.18",tariffFlat:"0.78",tariffValley:"0.36",carbonFactor:"0.5271"},H={minTemp:"20",maxTemp:"27",overrideAutoRelease:"4h",readbackTimeoutSec:"10"},de={enabled:!0,delayMin:"15",defaultGroup:"暖通运维组",deduplicate:!0},F={dailyDigest:!0,dailyDigestTime:"08:30",quietHours:!0};let te=f(p),ue="",me="";async function he(ge,q=!0){const B=++g;if(p=ge,h="",C=!!ge,v="",Y=[],ue="",me="",te=f(ge),!ge){I=m(""),c=I.calendar.workdayStart,E=I.calendar.workdayEnd,C=!1,re();return}q&&re();try{const X=await t.getRuntimeSettings(ge);if(B!==g||p!==ge)return;I={...X,projectId:ge,calendar:{...X.calendar,projectId:ge}},h=ge,c=I.calendar.workdayStart,E=I.calendar.workdayEnd,C=!1,re()}catch(X){if(B!==g||p!==ge)return;const ee=ca(X);h="",I=m(""),C=!1,v=ee.status==="forbidden"?"当前账号无权查看该项目运行设置（403）":`运行设置加载失败：${ee.detail}`,re()}}function _e(){return`
      <nav class="pacom-unified-rail" aria-label="运行设置菜单">
          ${["calendar","energy_weather","guardrails","notifications"].map(q=>{const B=qi[q];return`
                <button type="button" class="pacom-unified-item" aria-current="${o===q}" data-stab="${q}">
                  ${De(B.icon,16)}
                  <span>${B.label}</span>
                </button>`}).join("")}
      </nav>
    `}function re(){if(i&&r.deferWhileComposing(re))return;const ge=!!p&&!C&&!v&&h===p&&I.projectId===p,q=n.scope.canEditSettings&&ge,B=n.scope.activeOverrides.find(J=>J.module==="settings"&&J.status==="active"),X=u.projects.find(J=>J.id===p)?.name??"当前项目",ee=ge?I.rules.filter(J=>J.category==="weather_area"):[],Ce=ge?I.rules.filter(J=>J.category==="metering_carbon"):[],We=ge?I.rules.filter(J=>J.category==="templates"):[],Je=qi[o];ja(e,"settings",{scrollContext:[o,p,s],menu:_e(),status:C?'<span class="pacom-badge pacom-badge--neutral">正在加载…</span>':n.scope.canEditSettings?B?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>',body:`
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head">
                <h2 class="pacom-unified-title">${Je.label}</h2>
                <p class="pacom-unified-subtitle">${Je.subtitle}</p>
              </div>
              ${r.render({placement:"content",tree:u,session:n,scope:s,maxGranularity:"project",isOpen:i})}
              ${B?`<div class="pacom-banner pacom-banner--ok">
                      <div class="pacom-banner-text">
                        <span class="pacom-banner-title">临时提权生效中（运行设置 ｜ ${B.durationHours}h）</span>
                        <span class="pacom-banner-sub">审批人：${a(B.approvedBy)} ｜ 到期自动收回：${a(B.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${a(B.reason)}</span>
                      </div>
                    </div>`:""}
              ${ue?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${a(ue)}</span></div>`:""}
              ${v?`<div class="pacom-alert-banner">${a(v)}</div>`:""}
              ${me?`<div class="pacom-alert-banner">${a(me)}</div>`:""}

              ${p?o==="calendar"?`
                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">工作时间与夜间值守基准</h2>
                      <span class="pacom-badge pacom-badge--neutral">${ge?`版本 v${I.calendar.version}`:C?"加载中…":"未就绪"}</span>
                    </div>
                    <div class="pacom-settings-card">
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">工作日上班 / 下班时间</span>
                          <span class="pacom-setting-desc">驱动「场景 → 排程与节能」早间预冷及公区照明启停；晚于 21:30 将自动提示交叠冲突</span>
                        </div>
                        <div class="pacom-setting-control">
                          <input class="pacom-input" name="calWorkdayStart" style="width:116px;" type="time" data-cal-start value="${a(c)}" aria-label="工作日上班时间" ${q?"":"disabled"} />
                          <span class="pacom-row-sub">至</span>
                          <input class="pacom-input" name="calWorkdayEnd" style="width:116px;" type="time" data-cal-end value="${a(E)}" aria-label="工作日下班时间" ${q?"":"disabled"} />
                        </div>
                      </div>
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">夜间值守巡检窗口（服务端下发）</span>
                          <span class="pacom-setting-desc">当前日历接口仅保存工作日起止时间，夜间值守窗口按服务端回读展示。</span>
                        </div>
                        <div class="pacom-setting-control">
                          <input class="pacom-input" name="calNightGuardStart" style="width:116px;" type="time" data-night-start value="${a(I.calendar.nightGuardStart)}" aria-label="夜间值守开始" disabled />
                          <span class="pacom-row-sub">至次日</span>
                          <input class="pacom-input" name="calNightGuardEnd" style="width:116px;" type="time" data-night-end value="${a(I.calendar.nightGuardEnd)}" aria-label="夜间值守结束" disabled />
                        </div>
                      </div>
${Se?'<div class="pacom-row-sub">节假日与例外日期尚未接入。</div>':`                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">自动跳过中国法定节假日</span>
                          <span class="pacom-setting-desc">节假日期间自动挂起工作日早间启动排程，避免无人空转耗能</span>
                        </div>
                        <div class="pacom-setting-control">
                          <span class="pacom-row-sub">${T?"已开启":"已关闭"}</span>
                          <button type="button" class="pacom-switch" role="switch" aria-checked="${T}" data-toggle-holiday="1" aria-label="自动跳过法定节假日" ${q?"":"disabled"}>
                            <span class="pacom-switch-thumb"></span>
                          </button>
                        </div>
                      </div>
`}
                      <div class="pacom-setting-row" style="justify-content:flex-end;">
                        <button class="pacom-btn" data-preview-impact="1" ${ge?"":"disabled"}>预览受影响规则</button>
                        <button class="pacom-btn pacom-btn--primary" data-save-cal="1" ${q?"":"disabled"}>保存并校验版本</button>
                      </div>
                    </div>
                  </section>

${Se?"":`                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">特殊例外日期（加班 / 接待覆盖默认日历）</h2>
                      <span class="pacom-row-sub">共 ${ne.length} 条</span>
                    </div>
                    <div class="pacom-settings-card">
                      ${ne.map(J=>`
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title"><span>${a(J.date)}</span><span class="pacom-badge pacom-badge--accent">${a(J.mode)}</span></span>
                              <span class="pacom-setting-desc">${a(J.label)}</span>
                            </div>
                            <button type="button" class="pacom-btn pacom-btn--ghost" data-del-sd="${a(J.id)}" ${q?"":"disabled"}>移除</button>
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

                  ${Y.length>0?`
                      <section class="pacom-section">
                        <div class="pacom-section-head">
                          <h2 class="pacom-section-title">受影响的定时与夜间规则预览</h2>
                          <span class="pacom-row-sub">共 ${Y.length} 条</span>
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
                                ${Y.map(J=>`
                                    <tr>
                                      <td>
                                        <div style="font-weight:450;">${a(J.ruleName)}</div>
                                        ${J.conflictWarning?`<div class="pacom-row-sub" style="color:var(--pacom-status-critical);">${a(J.conflictWarning)}</div>`:""}
                                      </td>
                                      <td>${a(J.beforeWindow)}</td>
                                      <td><strong>${a(J.afterWindow)}</strong></td>
                                      <td>
                                        <span class="pacom-badge ${J.conflictWarning?"pacom-badge--critical":"pacom-badge--accent"}">
                                          ${J.conflictWarning?"交叠警告":"自动跟随"}
                                        </span>
                                      </td>
                                    </tr>`).join("")}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </section>`:""}`:Se?`<section class="pacom-section"><p class="pacom-empty-state" role="status">${o==="energy_weather"?"计费、气象基准参数尚未接入。":o==="guardrails"?"控制保护参数尚未接入。":"通知路由尚未接入。"}</p>${o==="energy_weather"?eo([...ee,...Ce],q):o==="guardrails"?eo(We,q):""}</section>`:o==="energy_weather"?`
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
                            <select class="pacom-select" name="energyWeatherSource" data-energy-field="weatherSource" aria-label="室外气象数据源" ${!q||Se?"disabled":""}>
                              <option value="regional_station" ${xe.weatherSource==="regional_station"?"selected":""}>区域气象站实况</option>
                              <option value="campus_sensor" ${xe.weatherSource==="campus_sensor"?"selected":""}>园区屋顶自建气象站</option>
                            </select>
                          </div>
                        </div>
                        <div class="pacom-setting-row">
                          <div class="pacom-setting-meta">
                            <span class="pacom-setting-title">${a(X)}计费与能效面积（m²）</span>
                            <span class="pacom-setting-desc">用于计算单位面积能耗（EUI，kWh/m²）</span>
                          </div>
                          <div class="pacom-setting-control">
                            <input class="pacom-input" name="energyBillingArea" style="width:150px;" type="number" step="0.1" data-energy-field="billingArea" value="${a(xe.billingArea)}" aria-label="计费面积" ${q?"":"disabled"} />
                          </div>
                        </div>
                        ${eo(ee,q)}
                      </div>
                    </section>

                    <section class="pacom-section">
                      <div class="pacom-section-head">
                        <h2 class="pacom-section-title">电价与碳排口径</h2>
                        <div class="pacom-tabs">
                          <button class="pacom-tab" aria-selected="${se==="flat"}" data-tariff-mode="flat">单一综合电价</button>
                          <button class="pacom-tab" aria-selected="${se==="tou"}" data-tariff-mode="tou">峰平谷分时电价</button>
                        </div>
                      </div>
                      <div class="pacom-settings-card">
                        ${se==="flat"?`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">综合电价参考（元 / kWh）</span>
                                <span class="pacom-setting-desc">用于数据分析中的月度节能金额估算</span>
                              </div>
                              <div class="pacom-setting-control">
                                <input class="pacom-input" name="energyTariffYuan" style="width:120px;" type="number" step="0.01" data-energy-field="tariffYuan" value="${a(xe.tariffYuan)}" aria-label="综合电价" ${q?"":"disabled"} />
                              </div>
                            </div>`:`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">峰 / 平 / 谷分时电价（元 / kWh）</span>
                                <span class="pacom-setting-desc">峰段 10:00–12:00 / 14:00–19:00 ｜ 谷段 00:00–08:00，同步支撑峰谷负荷测算</span>
                              </div>
                              <div class="pacom-setting-control" style="gap:6px;">
                                <span class="pacom-row-sub">峰</span><input class="pacom-input" name="energyTariffPeak" style="width:74px;" type="number" step="0.01" data-energy-field="tariffPeak" value="${a(xe.tariffPeak)}" aria-label="峰段电价" ${q?"":"disabled"} />
                                <span class="pacom-row-sub">平</span><input class="pacom-input" name="energyTariffFlat" style="width:74px;" type="number" step="0.01" data-energy-field="tariffFlat" value="${a(xe.tariffFlat)}" aria-label="平段电价" ${q?"":"disabled"} />
                                <span class="pacom-row-sub">谷</span><input class="pacom-input" name="energyTariffValley" style="width:74px;" type="number" step="0.01" data-energy-field="tariffValley" value="${a(xe.tariffValley)}" aria-label="谷段电价" ${q?"":"disabled"} />
                              </div>
                            </div>`}
                        <div class="pacom-setting-row">
                          <div class="pacom-setting-meta">
                            <span class="pacom-setting-title">区域电网碳排放因子</span>
                            <span class="pacom-setting-desc">按所选电网最新公布系数自动换算 kgCO₂e</span>
                          </div>
                          <div class="pacom-setting-control">
                            <select class="pacom-select" name="energyCarbonFactor" data-energy-field="carbonFactor" aria-label="电网碳排放因子" ${q?"":"disabled"}>
                              <option value="0.5271" ${xe.carbonFactor==="0.5271"?"selected":""}>南方电网 0.5271 kgCO₂/kWh</option>
                              <option value="0.5703" ${xe.carbonFactor==="0.5703"?"selected":""}>全国电网均值 0.5703 kgCO₂/kWh</option>
                            </select>
                          </div>
                        </div>
                        ${eo(Ce,q)}
                        <div class="pacom-setting-row" style="justify-content:flex-end; gap:10px;">
                          ${Se?'<span class="pacom-row-sub">口径参数待后端持久化接口对接，当前只读</span>':""}
                          <button class="pacom-btn pacom-btn--primary" data-save-energy="1" ${!q||Se?"disabled":""}>保存口径参数</button>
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
                              <input class="pacom-input" name="guardMinTemp" style="width:72px;" type="number" data-guard-field="minTemp" value="${a(H.minTemp)}" aria-label="最低设定温度" ${q?"":"disabled"} />
                              <span class="pacom-row-sub">至</span>
                              <input class="pacom-input" name="guardMaxTemp" style="width:72px;" type="number" data-guard-field="maxTemp" value="${a(H.maxTemp)}" aria-label="最高设定温度" ${q?"":"disabled"} />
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
                              <input class="pacom-input" name="guardReadbackTimeoutSec" style="width:90px;" type="number" min="3" max="60" data-guard-field="readbackTimeoutSec" value="${a(H.readbackTimeoutSec)}" aria-label="回读超时阈值" ${q?"":"disabled"} />
                              <span class="pacom-row-sub">秒</span>
                            </div>
                          </div>
                          <div class="pacom-setting-row" style="justify-content:flex-end; gap:10px;">
                            ${Se?'<span class="pacom-row-sub">保护参数待后端持久化接口对接，当前只读</span>':""}
                            <button class="pacom-btn pacom-btn--primary" data-save-guard="1" ${!q||Se?"disabled":""}>保存控制参数</button>
                          </div>
                        </div>
                      </section>

                      <section class="pacom-section">
                        <div class="pacom-section-head">
                          <h2 class="pacom-section-title">标准设备参数模板</h2>
                          <span class="pacom-row-sub">新设备入网时一键套用统一控制口径</span>
                        </div>
                        <div class="pacom-settings-card">
                          ${eo(We,q)}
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
                              <input class="pacom-input" name="dailyDigestTime" style="width:116px;" type="time" data-digest-time value="${a(F.dailyDigestTime)}" aria-label="每日简报发送时间" ${q?"":"disabled"} />
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${F.dailyDigest}" data-notify-key="dailyDigest" aria-label="每日运行简报" ${q?"":"disabled"}>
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
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${F.quietHours}" data-notify-key="quietHours" aria-label="夜间静默免打扰" ${q?"":"disabled"}>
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
                              <input class="pacom-input" name="autoWoDelayMin" style="width:72px;" type="number" data-auto-wo="delayMin" value="${a(de.delayMin)}" aria-label="自动派单延迟分钟数" ${q?"":"disabled"} />
                              <span class="pacom-row-sub">分钟</span>
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${de.enabled}" data-toggle-autowo="enabled" aria-label="开启严重告警自动转工单" ${q?"":"disabled"}>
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
                                <option value="暖通运维组" ${de.defaultGroup==="暖通运维组"?"selected":""}>暖通运维组</option>
                                <option value="强电照明组" ${de.defaultGroup==="强电照明组"?"selected":""}>强电照明组</option>
                                <option value="园区物业值班组" ${de.defaultGroup==="园区物业值班组"?"selected":""}>园区物业值班组</option>
                              </select>
                              <span class="pacom-row-sub">防重</span>
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${de.deduplicate}" data-toggle-autowo="deduplicate" aria-label="已有未结工单不重复建单" ${q?"":"disabled"}>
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
                                ${te.map(J=>`
                                    <tr>
                                      <td><strong>${a(J.groupName)}</strong></td>
                                      <td>${a(J.scope)}</td>
                                      <td><span class="pacom-badge pacom-badge--neutral">${a(J.severity)}</span></td>
                                      <td><span class="pacom-badge pacom-badge--accent">${a(J.channels)}</span></td>
                                      <td style="text-align:right;">
                                        <button type="button" class="pacom-switch" role="switch" aria-checked="${J.enabled}" data-toggle-nr="${a(J.id)}" aria-label="切换 ${a(J.groupName)} 通知规则" ${q?"":"disabled"}>
                                          <span class="pacom-switch-thumb"></span>
                                        </button>
                                      </td>
                                    </tr>`).join("")}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </section>`:u.projects.length?hl(u):'<p class="pacom-empty">暂无可访问的项目</p>'}
            </div>
          </div>`}),r.bind(e,{onToggle:()=>{i=!i,re(),i&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{i=!1},onPick:J=>{s=J,i=!1;const be=y(J);if(be!==p||!ge){he(be,!0);return}re()}}),e.querySelectorAll("[data-stab]").forEach(J=>{J.addEventListener("click",()=>{o=J.dataset.stab??"calendar",ue="",me="",re()})}),e.querySelector("[data-toggle-holiday]")?.addEventListener("click",()=>{!q||Se||(T=!T,ue=`法定节假日自动跳过已${T?"开启":"关闭"}。`,re())}),e.querySelector("[data-add-sd-form]")?.addEventListener("submit",J=>{if(J.preventDefault(),!q||Se)return;const be=new FormData(J.currentTarget);ne.push({id:`sd-${Date.now()}`,date:String(be.get("date")??""),label:String(be.get("label")??""),mode:String(be.get("mode")??"保持工作日工况")}),ue="已添加特殊例外日期，当日自动覆盖默认节假日排程。",re()}),e.querySelectorAll("[data-del-sd]").forEach(J=>{J.addEventListener("click",()=>{if(!q||Se)return;const be=ne.findIndex(ye=>ye.id===J.dataset.delSd);be>=0&&ne.splice(be,1),re()})}),e.querySelectorAll("[data-tariff-mode]").forEach(J=>{J.addEventListener("click",()=>{se=J.dataset.tariffMode??"flat",re()})}),e.querySelectorAll("[data-energy-field]").forEach(J=>{J.addEventListener("change",()=>{if(!q||Se)return;const be=J.dataset.energyField;be&&(xe[be]=J.value)})}),e.querySelector("[data-save-energy]")?.addEventListener("click",()=>{!q||Se||(ue=se==="flat"?`能耗计费与气象口径已保存（面积 ${xe.billingArea} m² ｜ 综合电价 ¥${xe.tariffYuan}/kWh ｜ 因子 ${xe.carbonFactor}）。`:`峰平谷分时电价已保存（峰 ¥${xe.tariffPeak} / 平 ¥${xe.tariffFlat} / 谷 ¥${xe.tariffValley}）。`,re())}),e.querySelectorAll("[data-guard-field]").forEach(J=>{J.addEventListener("change",()=>{if(!q||Se)return;const be=J.dataset.guardField;be&&(H[be]=J.value)})}),e.querySelector("[data-save-guard]")?.addEventListener("click",()=>{!q||Se||(ue=`控制保护参数已保存（温区 ${H.minTemp}–${H.maxTemp}°C ｜ 超时 ${H.readbackTimeoutSec}s）。`,re())}),e.querySelectorAll("[data-auto-wo]").forEach(J=>{J.addEventListener("change",()=>{if(!q)return;const be=J.dataset.autoWo;be&&(de[be]=J.value),ue="超时自动派单配置已更新。",re()})}),e.querySelectorAll("[data-toggle-autowo]").forEach(J=>{J.addEventListener("click",()=>{if(!q)return;const be=J.dataset.toggleAutowo;be&&(de[be]=!de[be],ue="自动派单保护策略已更新。",re())})}),e.querySelector("[data-digest-time]")?.addEventListener("change",J=>{q&&(F.dailyDigestTime=J.currentTarget.value,ue=`每日晨间简报发送时刻已更新为 ${F.dailyDigestTime}。`,re())}),e.querySelectorAll("[data-notify-key]").forEach(J=>{J.addEventListener("click",()=>{if(!q)return;const be=J.dataset.notifyKey;be&&(F[be]=!F[be],ue="消息通知偏好已更新。",re())})}),e.querySelectorAll("[data-toggle-nr]").forEach(J=>{J.addEventListener("click",()=>{if(!q)return;const be=te.find(ye=>ye.id===J.dataset.toggleNr);be&&(be.enabled=!be.enabled,ue=`工作组「${be.groupName}」的分流推送规则已${be.enabled?"启用":"停用"}。`,re())})}),e.querySelector("[data-cal-start]")?.addEventListener("change",J=>{q&&(c=J.currentTarget.value)}),e.querySelector("[data-cal-end]")?.addEventListener("change",J=>{q&&(E=J.currentTarget.value)}),e.querySelector("[data-preview-impact]")?.addEventListener("click",async()=>{if(!ge||!p)return;const J=g,be=p;me="";try{const ye=await t.previewCalendarImpact(be,c,E);if(J!==g||p!==be)return;Y=ye,re()}catch(ye){if(J!==g||p!==be)return;me=ye instanceof Error?ye.message:String(ye),re()}}),e.querySelector("[data-save-cal]")?.addEventListener("click",async()=>{if(!q||!p||h!==p||I.projectId!==p)return;const J=g,be=p,ye=I.calendar.version;me="";try{const le=await t.saveWorkCalendar(be,c,E,ye);if(J!==g||p!==be)return;I={...I,calendar:{...le,projectId:be}},c=le.workdayStart,E=le.workdayEnd,ue=`工作时间配置已保存至 v${le.version}（工作日 ${le.workdayStart}–${le.workdayEnd}）`,Y=[],re()}catch(le){if(J!==g||p!==be)return;me=le instanceof Error?le.message:String(le),re()}}),e.querySelectorAll("[data-toggle-rule]").forEach(J=>{J.addEventListener("click",async()=>{if(!q||!p||h!==p||I.projectId!==p)return;const be=J.dataset.toggleRule,ye=I.rules.find(K=>K.id===be);if(!ye)return;const le=g,Z=p;me="";try{if(await t.toggleRuntimeRule(be,J.dataset.ruleNext==="true",ye.version),le!==g||p!==Z)return;const K=await t.getRuntimeSettings(Z);if(le!==g||p!==Z)return;I={...K,projectId:Z,calendar:{...K.calendar,projectId:Z}},h=Z,ue="策略状态与版本回执已更新。",re()}catch(K){if(le!==g||p!==Z)return;me=K instanceof Error?K.message:String(K),re()}})})}await he(p,!1)}const Ai="pacom.web.sidebar.collapsed",Cc=`<svg class="pacom-logo-wordmark" role="img" aria-label="PACOM" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 50">
  <path fill="#202a44" d="M45,17C45,7.61,37.39,0,28,0H0l5,10h23c3.87,0,7,3.13,7,7s-3.13,7-7,7H0v26h10v-16h18c9.39,0,17-7.61,17-17Z"/>
  <polygon fill="#202a44" points="32.25 50 43.66 50 59.75 20.75 75.84 50 87.25 50 59.75 0 32.25 50"/>
  <polygon fill="#202a44" points="208.59 0 192.5 29.25 176.41 0 165 0 192.5 50 210 18.18 210 50 220 50 220 0 208.59 0"/>
  <path fill="#202a44" d="M146.75,0c-13.81,0-25,11.19-25,25s11.19,25,25,25,25-11.19,25-25S160.56,0,146.75,0ZM146.75,40c-8.28,0-15-6.72-15-15s6.72-15,15-15,15,6.72,15,15-6.72,15-15,15Z"/>
  <path fill="#202a44" d="M105.25,40c-8.28,0-15-6.72-15-15s6.72-15,15-15c6.06,0,11.44,2.36,14.81,6.01,1.16-3.28,2.94-6.26,5.19-8.82-5.15-4.45-12.21-7.19-20-7.19-13.81,0-25,11.19-25,25s11.19,25,25,25c7.79,0,14.85-2.74,20-7.19-2.25-2.56-4.03-5.54-5.19-8.82-3.37,3.65-8.75,6.01-14.81,6.01Z"/>
</svg>`,Mi=[{id:"home",label:$a.home,icon:"building-2"},{id:"analysis",label:$a.analysis,icon:"chart-column"},{id:"alarms",label:$a.alarms,icon:"triangle-alert"},{id:"scenes",label:$a.scenes,icon:"sparkles"},{id:"settings",label:$a.settings,icon:"settings-2"},{id:"deployment",label:$a.deployment,icon:"network"}];function gs(){const e=window.location.hash.replace(/^#\/?/,"").split("?")[0]??"";return Object.hasOwn($a,e)?e:"home"}function zt(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}const gn=new WeakMap;function Mc(e){gn.get(e)?.()}async function _c(e,t,n,o,s,r){gn.get(e)?.(),e.classList.remove("bare-login");const{adapter:i,clear:u}=Zl(t);let y=n,m=gs(),f=Zt.persistent.getItem(Ai)==="1";const p=/Mac|iPhone|iPad/.test(navigator.platform)?"⌘K":"Ctrl K",h=window.matchMedia("(max-width: 850px)");let g=!1,C=!1,v=!1,I="",c=!1,E=!1,T=!1;gn.set(e,()=>{T=!0,u(),gn.delete(e)});function Y(O){return y.orgId||y.orgName?[{id:y.orgId??"org-current",name:y.orgName??"当前机构",projectCount:O}]:O===0&&y.scope.allowedProjectIds.length===0?[]:[{id:"org-current",name:"当前机构",projectCount:O}]}let ne=i.listOrganizations?await i.listOrganizations().catch(()=>Y(y.scope.allowedProjectIds.length)):Y(y.scope.allowedProjectIds.length);if(T)return;let se=i.getActiveOrganizationId?.()||ne[0]?.id||"",Se="",xe=!1,H=null,de=0,F={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]};function te(O){return y.scope.visibleModules.includes(O)}te(m)||(m="home",window.location.hash="#home");function ue(){return ne.find(O=>O.id===se)??ne[0]??{id:y.orgId??"",name:y.orgName??"暂无机构信息",projectCount:0}}function me(O){if(i.mode==="demo"&&O.id==="org-gzlab")return'<span class="pacom-org-mark" aria-hidden="true"><img src="./media/gzlab-mark.svg" alt="" /></span>';const ce=O.name.slice(0,1)||"机";return`<span class="pacom-pop-avatar" style="width:24px; height:24px; font-size:12px; border-radius:6px;" aria-hidden="true">${zt(ce)}</span>`}async function he(O,ce=_e){if(i.listOrganizations){const P=await i.listOrganizations().catch(()=>Y(O??y.scope.allowedProjectIds.length));if(ce!==_e||E||T)return;ne=P,se=i.getActiveOrganizationId?.()||ne[0]?.id||""}else ne=Y(O??y.scope.allowedProjectIds.length),se=ne[0]?.id??""}let _e=0,re="loading",ge=[],q=[],B=new Map;async function X(){if(E||T)return;const O=++_e;re="loading";let ce=!1;const P=$=>$.catch(()=>(ce=!0,[]));ge=[],q=[],B=new Map,F={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]};try{const $=Fa(await i.getSpatialTree(),y.scope);if(O!==_e)return;const M=new Map($.projects.map(Ue=>[Ue.id,Ue.name])),Q=new Map($.buildings.map(Ue=>[Ue.id,[M.get(Ue.projectId),Ue.name].join(" / ")]));q=[...$.projects.map(Ue=>({id:Ue.id,title:Ue.name,category:"项目",hash:"#home?project="+encodeURIComponent(Ue.id)})),...$.buildings.map(Ue=>({id:Ue.id,title:Q.get(Ue.id),category:"楼宇",hash:"#home?building="+encodeURIComponent(Ue.id)})),...$.floors.map(Ue=>({id:Ue.id,title:[Q.get(Ue.buildingId),Ue.name].join(" / "),category:"楼层",hash:"#home?floor="+encodeURIComponent(Ue.id)}))],We(),await he($.projects.length,O);const N=[],at=[],nt=[],gt=[],Ke=new Map,st=[];for(let Ue=0;Ue<$.floors.length;Ue+=6){if(O!==_e)return;await Promise.all($.floors.slice(Ue,Ue+6).map(async xt=>{const[Nt,aa,xa,Qt]=await Promise.all([P(i.getFloorDevices(xt.id)),te("alarms")?P(i.listAlarms(xt.id)):[],te("alarms")?P(i.listWorkOrders(xt.id)):[],te("scenes")?P(i.listScenes(xt.id)):[]]),Gt=$.buildings.find(Lt=>Lt.id===xt.buildingId),Ut=[$.projects.find(Lt=>Lt.id===Gt?.projectId)?.name,Gt?.name,xt.name].filter(Boolean).join(" / ");if(te("deployment")){const Lt="#deployment?sec=floors&floor="+encodeURIComponent(xt.id);xt.plan&&st.push({id:xt.id,title:Ut+" · 楼层图",category:"图纸",hash:Lt});for(const wt of i.listFloorDocs?await P(i.listFloorDocs(xt.id)):[])st.push({id:wt.id,title:Ut+" · "+wt.name,category:wt.category,hash:Lt+"&tab=docs"})}for(const Lt of Nt)Lt.floorId===xt.id&&(!y.scope.allowedZoneIds?.length||y.scope.allowedZoneIds.includes(Lt.logicalZoneId??""))&&(N.push(Lt),Ke.set(Lt.id,Ut));const Tt=Es(xt.id,y.scope,Nt,aa,xa);at.push(...Tt.alarms),nt.push(...Tt.orders);const ea=new Set(N.map(Lt=>Lt.id));gt.push(...Qt.filter(Lt=>Lt.floorId===xt.id&&(!y.scope.allowedZoneIds?.length||Lt.actions.every(wt=>ea.has(wt.deviceId)))))}))}if(O!==_e)return;ge=st.sort((Ue,xt)=>Ue.title.localeCompare(xt.title,"zh-CN",{numeric:!0})),B=Ke,F={devices:N,zones:$.zones,alarms:at,workOrders:nt,scenes:gt},de=at.filter(Ue=>Ue.status==="active").length,Oe()}catch{ce=!0}finally{O===_e&&(re=ce?"partial":"ready",We())}}function ee(){const O=Mi.filter(P=>te(P.id));let ce=!1;return O.map(P=>`
        ${(P.id==="settings"||P.id==="deployment")&&!ce?(ce=!0,'<div class="pacom-nav-group-title">配置</div>'):""}
        <a class="pacom-nav-item" href="#${P.id}" data-route="${P.id}" aria-current="${m===P.id?"page":"false"}" aria-label="${P.label}" title="${P.label}">
          ${De(P.icon,16,"pacom-nav-icon")}
          <span class="pacom-nav-label">${P.label}</span>
          ${P.id==="alarms"&&de>0?`<span class="pacom-nav-count" title="待处理告警 ${de} 条">${de}</span>`:""}
        </a>`).join("")}function Ce(){const O=Se.trim().toLowerCase(),ce=Mi.filter(Ke=>te(Ke.id)),P=O?ce.filter(Ke=>Ke.label.toLowerCase().includes(O)).slice(0,4):ce,$=O?F.devices.filter(Ke=>`${Ke.name} ${Ke.id} ${Ke.category} ${B.get(Ke.id)??""}`.toLowerCase().includes(O)).slice(0,5):F.devices.slice(0,3),M=O?F.zones.filter(Ke=>Ke.name.toLowerCase().includes(O)).slice(0,3):[],Q=te("alarms")?O?F.alarms.filter(Ke=>`${Ke.title} ${Ke.message} ${Ke.id}`.toLowerCase().includes(O)).slice(0,4):F.alarms.filter(Ke=>Ke.status==="active").slice(0,2):[],N=te("alarms")?O?F.workOrders.filter(Ke=>`${Ke.title} ${Ke.id}`.toLowerCase().includes(O)).slice(0,3):[]:[],at=te("scenes")?O?F.scenes.filter(Ke=>`${Ke.name} ${Ke.description}`.toLowerCase().includes(O)).slice(0,3):[]:[],nt=te("deployment")?O?ge.filter(Ke=>`${Ke.title} ${Ke.category}`.toLowerCase().includes(O)).slice(0,4):ge.slice(0,2):[],gt=[];if(O){const Ke=O.split(/\s+/),st=q.filter(Ue=>Ke.every(xt=>Ue.title.toLowerCase().includes(xt))).slice(0,6);st.length&&gt.push('<div class="pacom-search-group">项目、楼宇与楼层</div>'+st.map(Ue=>`<button type="button" class="pacom-search-hit" data-search-hash="${zt(Ue.hash)}"><span>${zt(Ue.title)}</span><span class="pacom-badge pacom-badge--neutral">${Ue.category}</span></button>`).join(""))}return $.length&&gt.push(`<div class="pacom-search-group">${O?"设备（首页）":"常用设备直达"}</div>`+$.map(Ke=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?floor=${encodeURIComponent(Ke.floorId)}&amp;device=${encodeURIComponent(Ke.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${zt(Ke.name)}<small class="pacom-row-sub" style="display:block">${zt(B.get(Ke.id)??"")}</small></span><span class="pacom-badge ${Ke.connectivity==="online"?"pacom-badge--online":"pacom-badge--critical"}">${Ke.connectivity==="online"?"在线":"离线"}</span></button>`).join("")),M.length&&gt.push('<div class="pacom-search-group">功能区</div>'+M.map(Ke=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?floor=${encodeURIComponent(Ke.floorId)}&amp;zone=${encodeURIComponent(Ke.id)}"><span>${zt(Ke.name)}</span><span class="pacom-badge pacom-badge--neutral">区域</span></button>`).join("")),Q.length&&gt.push(`<div class="pacom-search-group">${O?"告警":"待处理告警"}</div>`+Q.map(Ke=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?alarm=${encodeURIComponent(Ke.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${zt(Ke.title)}</span><span class="pacom-badge pacom-badge--warning">${Ke.status==="active"?"待处理":"已确认"}</span></button>`).join("")),N.length&&gt.push('<div class="pacom-search-group">运维工单</div>'+N.map(Ke=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?wo=${encodeURIComponent(Ke.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${zt(Ke.title)}</span><span class="pacom-badge pacom-badge--accent">工单</span></button>`).join("")),at.length&&gt.push('<div class="pacom-search-group">场景</div>'+at.map(Ke=>`<button type="button" class="pacom-search-hit" data-search-hash="#scenes"><span>${zt(Ke.name)}</span><span class="pacom-badge pacom-badge--neutral">场景</span></button>`).join("")),nt.length&&gt.push('<div class="pacom-search-group">图纸与工程文档</div>'+nt.map(Ke=>`<button type="button" class="pacom-search-hit" data-search-hash="${Ke.hash}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${zt(Ke.title)}</span><span class="pacom-badge pacom-badge--neutral">${zt(Ke.category)}</span></button>`).join("")),P.length&&gt.push('<div class="pacom-search-group">工作区</div>'+P.map(Ke=>`<button type="button" class="pacom-search-hit" data-search-hash="#${Ke.id}"><span style="display:inline-flex; align-items:center; gap:8px;">${De(Ke.icon,14)}${zt(Ke.label)}</span><span class="pacom-badge pacom-badge--neutral">前往</span></button>`).join("")),re!=="ready"&&gt.push(`<div class="pacom-nav-empty" role="status">${re==="loading"?"正在读取可访问的对象…":"部分搜索数据未能读取，仅显示已取得的结果。"}</div>`),gt.length?gt.join(""):`<div class="pacom-nav-empty">未找到与「${zt(Se)}」匹配的设备、区域、告警、工单或图纸</div>`}function We(){const O=e.querySelector('[data-role="cmd-body"]');if(!xe||!O)return;const ce=document.activeElement,P=ce&&O.contains(ce)?ce.dataset.searchHash:void 0;O.innerHTML=Ce(),Je(O),P&&(O.querySelector(`[data-search-hash="${CSS.escape(P)}"]`)??e.querySelector("[data-role=cmd-input]"))?.focus({preventScroll:!0})}function Je(O){O.querySelectorAll("[data-search-hash]").forEach(ce=>{ce.addEventListener("click",()=>{const P=ce.dataset.searchHash||"#home";xe=!1,Se="",ye(),g=!1,window.location.hash===P?(m=gs(),A(!0)):window.location.hash=P})})}function J(){xe=!1,ye();const O=h.matches&&!g?"mobile-menu-btn":"open-cmd";(H?.isConnected?H:e.querySelector(`[data-role="${O}"]`))?.focus(),H=null}function be(){const O=document.activeElement;H=O instanceof HTMLElement&&O!==document.body?O:null,C=!1,$e(),xe=!0,ye()}function ye(){if(e.querySelector('[data-role="cmd-scrim"]')?.remove(),!xe)return;const O=document.createElement("div");O.className="pacom-cmd-scrim",O.dataset.role="cmd-scrim",O.innerHTML=`
      <div class="pacom-cmd-modal" role="dialog" aria-modal="true" aria-label="全局快速搜索">
        <div class="pacom-cmd-head">
          ${De("search",16)}
          <input class="pacom-cmd-input" name="cmdSearch" data-role="cmd-input" type="search" placeholder="搜索设备、空间、告警、工单、图纸或工作区…" value="${zt(Se)}" autocomplete="off" />
          <kbd class="pacom-kbd">Esc</kbd>
        </div>
        <div class="pacom-cmd-body" data-role="cmd-body">
          ${Ce()}
        </div>
      </div>
    `,e.appendChild(O),O.addEventListener("click",$=>{$.target===O&&J()});const ce=O.querySelector('[data-role="cmd-input"]'),P=O.querySelector('[data-role="cmd-body"]');P&&Je(P),O.addEventListener("keydown",$=>{if($.isComposing||$.keyCode===229)return;const M=Array.from(O.querySelectorAll("[data-search-hash]")),Q=M.indexOf(document.activeElement);if(M.length&&($.key==="ArrowDown"||$.key==="ArrowUp"))$.preventDefault(),M[$.key==="ArrowDown"?(Q+1)%M.length:Q<=0?M.length-1:Q-1]?.focus();else if($.key==="Tab"){const N=M.at(-1)??ce;$.shiftKey&&document.activeElement===ce?($.preventDefault(),N?.focus()):!$.shiftKey&&document.activeElement===N&&($.preventDefault(),ce?.focus())}}),ce?.focus(),ce?.addEventListener("input",$=>{Se=$.currentTarget.value,We()})}function le(){if(!C)return"";const O=y.displayName.slice(0,1)||"U",ce=!!(i.createOrganization&&y.role==="org_admin");return`
      <div class="pacom-org-popover ${f?"is-collapsed-anchor":""}" role="menu" aria-label="机构与账户" data-role="org-popover">
        <div class="pacom-pop-section-label">切换机构</div>
        ${I?`<div class="pacom-alert-banner" role="alert" data-role="org-action-error" style="margin:6px 8px; padding:6px 8px; font-size:12px;">${zt(I)}</div>`:""}
        ${ne.length===0?'<div class="pacom-row-sub" style="padding:8px 10px;">当前会话未返回机构信息</div>':ne.map(P=>{const $=P.id===se;return`
                  <button type="button" class="pacom-pop-item pacom-pop-item--tall" role="menuitemradio" aria-checked="${$}" data-pop-org="${zt(P.id)}" ${c?"disabled":""}>
                    ${me(P)}
                    <span class="pacom-pop-text">
                      <b>${zt(P.name)}</b>
                      <small>${P.projectCount>0?`${P.projectCount} 个项目`:"暂无项目"}</small>
                    </span>
                    ${$?De("check",16,"pacom-pop-check"):""}
                  </button>`}).join("")}
        ${ce?v?`
                <form data-create-org-form="1" style="padding:6px 8px; display:flex; gap:6px; align-items:center;">
                  <input class="pacom-input" name="orgName" placeholder="输入机构名称" style="height:30px; font-size:13px; flex:1; min-width:0;" required />
                  <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${c?"disabled":""}>创建</button>
                </form>`:`
                <button type="button" class="pacom-pop-item" role="menuitem" data-pop-act="toggle-new-org">
                  <span class="pacom-pop-icon" aria-hidden="true">${De("plus",16)}</span>
                  <span class="pacom-pop-text">新建机构</span>
                </button>`:""}

        <button type="button" class="pacom-pop-item" role="menuitem" data-pop-act="go-account">
          <span class="pacom-pop-icon" aria-hidden="true">${De("settings",16)}</span>
          <span class="pacom-pop-text">机构与权限</span>
        </button>

        <hr class="pacom-pop-hr" />

        <button type="button" class="pacom-pop-item pacom-pop-item--tall" role="menuitem" data-pop-act="go-account">
          <span class="pacom-pop-avatar" aria-hidden="true">${zt(O)}</span>
          <span class="pacom-pop-text">
            <b>${zt(y.displayName)}</b>
            <small>${zt(y.roleLabel)}</small>
          </span>
        </button>

        <hr class="pacom-pop-hr" />

        <button type="button" class="pacom-pop-item pacom-pop-item--danger" role="menuitem" data-pop-act="logout">
          <span class="pacom-pop-icon" aria-hidden="true">${De("log-out",16)}</span>
          <span class="pacom-pop-text">退出登录</span>
        </button>
      </div>
    `}let Z=null,K=0,fe=null;function Ge(){const O=e.querySelector(".pacom-skip-to-content");O&&(O.hidden=!fe);const ce=h.matches&&fe?e.querySelector(".pacom-mobile-bar"):fe;r?.(ce)}function ae(O){O.target instanceof HTMLElement&&(fe=O.target,Ge())}function Te(){K++,fe=null,Ge(),Z?.(),Z=null}async function ve(O){Te();const ce=K,P=new Proxy(i,{get(M,Q){const N=Reflect.get(M,Q);if(typeof N!="function")return N;const at=()=>{if(ce!==K)throw new DOMException("工作区已关闭","AbortError")};return(...nt)=>{at();const gt=N.apply(M,nt);return gt instanceof Promise?gt.then(Ke=>(at(),Ke)):gt}}}),$=M=>{ce===K?Z=M??null:M?.()};te(m)||(m="home",window.location.hash="#home"),document.title=`${$a[m]} ｜ PACOM Station`;try{switch(m){case"home":$(await yc(O,P,y));return;case"analysis":await vr(O,P,y);return;case"alarms":await or(O,P,y);return;case"scenes":$(await Ec(O,P,y));return;case"settings":await Lc(O,P,y);return;case"deployment":$(await mc(O,P,y,ue().name,M=>{ce!==K||T||E||(y=M,s?.(M),Oe(),X())}));return;case"account":await Jl(O,P,y,M=>{ce===K&&(y=M,s?.(M),Oe(),$e())},Pe);return}}catch(M){if(ce===K)throw M}}async function Pe(){C=!1,g=!1,xe=!1,Ws(),ke();try{await i.logout()}finally{window.location.hash="#login",o()}}function Oe(){const O=e.querySelector('[data-role="nav-list"]');if(!O)return;const ce=document.activeElement,P=ce instanceof HTMLElement&&O.contains(ce)?ce.dataset.route:void 0;O.innerHTML=ee(),P&&O.querySelector(`[data-route="${CSS.escape(P)}"]`)?.focus({preventScroll:!0})}function $e(){e.querySelector('[data-role="org-popover"]')?.remove();const O=e.querySelector('[data-role="org-menu-btn"]');if(O&&O.setAttribute("aria-expanded",String(C)),!C)return;const ce=document.createElement("div");ce.innerHTML=le().trim();const P=ce.firstElementChild;P&&(e.appendChild(P),R())}async function Xe(O){if(!i.switchOrganization||c)return;c=!0,I="";const ce=Ja();let P=!1;E=!0,s?.(null),_e++,Te(),u(),C=!1,xe=!1,de=0,ge=[],q=[],B.clear(),F={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]},Ws();const $=(Q,N=!1)=>{T||(e.innerHTML=`<main class="pacom-shell" aria-label="切换机构"><p role="status">${zt(Q)}</p>${N?'<button class="pacom-btn" data-retry-session>重新读取机构权限</button><button class="pacom-btn" data-exit-session>退出登录</button>':""}</main>`,e.querySelector("[data-retry-session]")?.addEventListener("click",()=>void M()),e.querySelector("[data-exit-session]")?.addEventListener("click",()=>void Pe()))},M=async()=>{$("正在确认机构和访问范围…");try{const Q=await i.getSession();if(T)return;if(!Q){ke(),window.location.hash="#login",o();return}if(P&&(Q.orgId??(i.mode==="demo"?i.getActiveOrganizationId?.():""))!==O)throw new Error("会话尚未确认目标机构，请重新读取。");const[N,at]=await Promise.all([i.getSpatialTree(),i.listOrganizations?.()]);if(T)return;y=Q,s?.(Q),ne=at??Y(N.projects.length),se=Q.orgId??i.getActiveOrganizationId?.()??"",Ya({level:"all-projects"}),E=!1,c=!1,g=!1,v=!1,m="home",history.replaceState(null,"","#home"),await A(!0),X()}catch(Q){$(Q instanceof Error?Q.message:"机构权限加载失败。",!0)}};$("正在切换机构…");try{await i.switchOrganization(O),P=!0,T||await M()}catch(Q){if(T)return;typeof Q=="object"&&Q!==null&&"status"in Q&&Q.status===403?(E=!1,c=!1,C=!0,I=Q instanceof Error?Q.message:"无权切换机构",s?.(y),Ya(ce),await A(!0),X()):$(Q instanceof Error?Q.message:"未能确认机构切换结果。",!0)}}function R(){e.querySelectorAll("[data-pop-org]").forEach(O=>{O.addEventListener("click",()=>{const ce=O.dataset.popOrg;if(ce){if(ce===se){C=!1,I="",$e();return}Xe(ce)}})}),e.querySelector('[data-pop-act="toggle-new-org"]')?.addEventListener("click",O=>{O.stopPropagation(),I="",v=!v,$e(),v&&e.querySelector('[data-create-org-form] input[name="orgName"]')?.focus()}),e.querySelector("[data-create-org-form]")?.addEventListener("submit",async O=>{if(O.preventDefault(),!i.createOrganization||c)return;const ce=new FormData(O.currentTarget),P=String(ce.get("orgName")??"").trim();if(!P)return;c=!0,I="",$e();let $;try{$=await i.createOrganization(P)}catch(M){c=!1,I=M instanceof Error&&M.message.trim()?M.message.trim():"新建机构失败，请稍后重试。",$e();return}c=!1,await Xe($.id)}),e.querySelectorAll('[data-pop-act="go-account"]').forEach(O=>{O.addEventListener("click",()=>{C=!1,v=!1,g=!1,m="account",window.location.hash==="#account"?A(!0):window.location.hash="#account"})}),e.querySelector('[data-pop-act="logout"]')?.addEventListener("click",()=>{Pe()})}async function A(O){if(E||T)return;const ce=e.querySelector('[data-role="main-stage"]');if(!O&&ce){const $=e.querySelector(".pacom-nav-rail");$&&($.classList.toggle("is-collapsed",f&&!h.matches),$.classList.toggle("is-mobile-open",g),$.inert=h.matches&&!g);const M=e.querySelector('[data-role="mobile-scrim"]');M&&M.classList.toggle("is-open",g),e.querySelector('[data-role="mobile-menu-btn"]')?.setAttribute("aria-expanded",String(g)),$e();return}e.innerHTML=`
      <div class="pacom-app-frame">
        <a class="pacom-skip-to-content" href="#${m}-content" hidden>跳至${m==="deployment"?"部署":$a[m]}正文</a>
        <header class="pacom-mobile-bar">
          <button type="button" class="pacom-mobile-menu-btn" data-role="mobile-menu-btn" aria-controls="pacom-primary-nav" aria-expanded="${g}" aria-label="打开导航菜单">
            ${De("menu",20)}
          </button>
          <h1 class="pacom-mobile-title">${$a[m]}</h1>
          <span class="pacom-badge pacom-badge--neutral">${zt(y.roleLabel)}</span>
        </header>

        <div class="pacom-mobile-scrim ${g?"is-open":""}" data-role="mobile-scrim"></div>

        <aside id="pacom-primary-nav" class="pacom-nav-rail ${f&&!h.matches?"is-collapsed":""} ${g?"is-mobile-open":""}" aria-label="主导航" ${h.matches&&!g?"inert":""}>
          <div class="pacom-nav-brand">
            <div class="pacom-nav-logo">${Cc}</div>
            <button type="button" class="pacom-collapse-btn" data-role="toggle-sidebar" title="${f?"展开侧栏":"收起侧栏"}" aria-label="${f?"展开侧栏":"收起侧栏"}">
              ${De("panel-left",16)}
            </button>
          </div>

          <button type="button" class="pacom-search-trigger" data-role="open-cmd" title="全局快速搜索（${p}）" aria-keyshortcuts="Meta+K Control+K" aria-label="打开全局快速搜索">
            ${De("search",16,"pacom-nav-icon")}
            <span class="pacom-search-trigger-label">搜索</span>
            <kbd class="pacom-kbd">${p}</kbd>
          </button>

          <nav class="pacom-nav-list" data-role="nav-list">
            ${ee()}
          </nav>

          <div class="pacom-nav-footer">
            <button type="button" class="pacom-org-btn ${m==="account"?"is-active":""}" data-role="org-menu-btn" aria-haspopup="menu" aria-expanded="${C}" aria-label="${zt(ue().name)}，机构与账户" title="${zt(ue().name)} ｜ ${zt(y.displayName)}">
              ${me(ue())}
              <span class="pacom-org-name">${zt(ue().name)}</span>
              ${De("chevrons-up-down",14,"pacom-org-arrows")}
            </button>
          </div>
        </aside>

        <div class="pacom-main-stage" data-role="main-stage"></div>
      </div>
    `,e.querySelector('[data-role="toggle-sidebar"]')?.addEventListener("click",()=>{f=!f,C=!1,Zt.persistent.setItem(Ai,f?"1":"0");const $=e.querySelector(".pacom-nav-rail"),M=e.querySelector('[data-role="toggle-sidebar"]');$&&$.classList.toggle("is-collapsed",f),M&&(M.title=f?"展开侧栏":"收起侧栏",M.setAttribute("aria-label",M.title),M.innerHTML=De("panel-left",16)),$e()}),e.querySelector('[data-role="open-cmd"]')?.addEventListener("click",be),e.querySelector('[data-role="mobile-menu-btn"]')?.addEventListener("click",()=>{g=!g,A(!1)}),e.querySelector('[data-role="mobile-scrim"]')?.addEventListener("click",()=>{g=!1,C=!1,A(!1)}),e.querySelector('[data-role="org-menu-btn"]')?.addEventListener("click",$=>{$.stopPropagation(),C=!C,C||(I=""),$e()}),e.querySelector('[data-role="nav-list"]')?.addEventListener("click",$=>{if($.button!==0||$.ctrlKey||$.metaKey||$.shiftKey||$.altKey)return;const M=$.target instanceof Element?$.target.closest("a[data-route]"):null;M?.dataset.route===m&&(g&&M.hash!==window.location.hash||($.preventDefault(),g&&(g=!1,A(!1),e.querySelector('[data-role="mobile-menu-btn"]')?.focus())))}),e.querySelector(".pacom-skip-to-content")?.addEventListener("click",$=>{$.preventDefault(),g&&(g=!1,A(!1));const M=e.querySelector(".pacom-workspace-content");M&&(M.scrollTop=0,M.focus())}),$e(),ye();const P=e.querySelector('[data-role="main-stage"]');P&&await ve(P)}const G=O=>{const ce=O.target;C&&!ce?.closest('[data-role="org-popover"]')&&!ce?.closest('[data-role="org-menu-btn"]')&&(C=!1,I="",$e())},Ie=O=>{if(O.isComposing||O.keyCode===229||E||T)return;const ce=(O.metaKey||O.ctrlKey)&&O.key.toLowerCase()==="k";if(document.querySelector("dialog:modal")){ce&&O.preventDefault();return}if(ce){O.preventDefault(),xe?J():be();return}O.key==="Escape"&&(xe?(O.preventDefault(),O.stopImmediatePropagation(),J()):C?(O.preventDefault(),O.stopImmediatePropagation(),C=!1,I="",$e(),e.querySelector('[data-role="org-menu-btn"]')?.focus()):g&&(O.preventDefault(),O.stopImmediatePropagation(),g=!1,A(!1),e.querySelector('[data-role="mobile-menu-btn"]')?.focus()))},b=()=>{if(E||T)return;u(),m=gs(),C=!1,g=!1,xe=!1,A(!0),X()},V=()=>{g=!1,Ge(),A(!1)};function ke(){T=!0,_e++,Te(),u(),e.removeEventListener("pacom-workspace-header",ae),document.removeEventListener("click",G),document.removeEventListener("keydown",Ie,!0),h.removeEventListener("change",V),window.removeEventListener("hashchange",b),gn.get(e)===ke&&gn.delete(e)}gn.set(e,ke),e.addEventListener("pacom-workspace-header",ae),document.addEventListener("click",G),document.addEventListener("keydown",Ie,!0),h.addEventListener("change",V),window.addEventListener("hashchange",b),await A(!0),X()}const qa=["password","sms"];function bs(e){const t=Go(e);return t==="cn"||t==="phone"}const to=new WeakMap;function Fc(e){to.get(e)?.()}function Dc(e,t,n,o){to.get(e)?.(),e.classList.add("bare-login"),document.title="登录 ｜ PACOM Station";let s=!1,r=!1,i=(o?.prefillAccount??"").trim(),u="",y=bs(i)?i:"",m="",f=!1,p=(o?.notice??"").trim(),h={},g="",C=!1,v="",I=0,c=null,E=0,T=null,Y=1,ne="",se="",Se="",xe="",H=!1,de=!1,F={},te="",ue=0,me=null,he=0,_e=null,re=null,ge=null,q=null,B=!1;const X=Yi();function ee(b){if(b.key==="Escape"){if(X.isOpen()){b.preventDefault(),X.close(!0);return}T&&(b.preventDefault(),Oe())}}function Ce(b){const V=e.querySelector('[data-role="mode-seg"]'),ke=V?.querySelector(".au-mode-indicator"),O=V?.querySelector('.au-mode-tab[aria-selected="true"]');!ke||!O||(ke.style.transition=b?"":"none",ke.style.transform=`translateX(${O.offsetLeft}px)`,ke.style.width=`${O.offsetWidth}px`,b||(ke.offsetWidth,ke.style.transition=""))}function We(){Ce(!1)}function Je(){I=0,c!==null&&(window.clearInterval(c),c=null)}function J(){ue=0,me!==null&&(window.clearInterval(me),me=null)}function be(){re?.(),re=null,ge?.(),ge=null}function ye(){B=!0,q?.(),q=null,be(),X.destroy(),Je(),J(),document.removeEventListener("keydown",ee),window.removeEventListener("resize",We),e.classList.remove("bare-login"),to.get(e)===ye&&to.delete(e)}document.addEventListener("keydown",ee),window.addEventListener("resize",We),to.set(e,ye);function le(b=60){Je(),I=b,c=window.setInterval(()=>{I-=1,I<=0&&Je();const V=e.querySelector('[data-act="send-sms"]');V&&(V.disabled=I>0,V.textContent=I>0?`${I} 秒后重发`:v?"重新获取":"获取验证码")},1e3)}function Z(b=60){J(),ue=b,me=window.setInterval(()=>{ue-=1,ue<=0&&J();const V=e.querySelector('[data-act="reset-resend"]');V&&(V.disabled=ue>0||de,V.textContent=ue>0?`${ue} 秒后重发`:"重新获取")},1e3)}function K(b){p=b.trim();const V=e.querySelector('[data-role="login-notice"]');if(!p){V?.remove();return}if(V){const O=V.querySelector("span");O&&(O.textContent=p);return}const ke=e.querySelector(".au-h1");ke&&ke.insertAdjacentHTML("afterend",`<div class="au-notice-soft au-login-notice" data-role="login-notice" role="status">${Fo}<span>${a(p)}</span></div>`)}function fe(){const b=e.querySelector("#au-login-ferr");if(b)if(g){b.hidden=!1;const V=b.querySelector('[data-role="ferr-text"]');V&&(V.textContent=g)}else b.hidden=!0}function Ge(b){const V=e.querySelector(`.au-field[data-f="${b}"]`),ke=e.querySelector(`#au-${b}`),O=e.querySelector(`#au-${b}-err`),ce=h[b]??"";V?.classList.toggle("bad",!!ce),ke?.setAttribute("aria-invalid",ce?"true":"false"),O&&(O.textContent=ce)}function ae(b,V){const ke=b.querySelector(`.au-field[data-f="${V}"]`),O=b.querySelector(`#au-${V}`),ce=b.querySelector(`#au-${V}-err`),P=F[V]??"";ke?.classList.toggle("bad",!!P),O?.setAttribute("aria-invalid",P?"true":"false"),ce&&(ce.textContent=P)}function Te(b){const V=b.querySelector("#au-rs-ferr");if(V)if(te){V.hidden=!1;const ke=V.querySelector('[data-role="rs-ferr-text"]');ke&&(ke.textContent=te)}else V.hidden=!0}function ve(){const b=e.querySelector('form[data-form="login"] fieldset'),V=e.querySelector('form[data-form="login"] button[type="submit"]');b&&(b.disabled=C),V&&(V.disabled=C,V.innerHTML=C?'<span class="au-spinner" aria-hidden="true"></span><span>正在登录…</span>':"<span>登录</span>")}function Pe(b,V){X.close(!1),_e=V??(document.activeElement instanceof HTMLElement?document.activeElement:null),T=b,R(),b==="reset"?e.querySelector(Y===1?"#au-rs_id":"#au-rs_code")?.focus():e.querySelector('[data-role="modal-host"] .au-account-dlg')?.focus()}function Oe(b=!0){if(!T)return;X.close(!1),T=null,he+=1,de=!1,J(),be(),R();const V=_e;_e=null,b&&V&&document.contains(V)&&V.focus({preventScroll:!0})}function $e(b){const V=b?"au-account-scrim is-no-anim":"au-account-scrim";if(Y===1){const O=ne.trim().length>0&&!de;return`
        <div class="${V}" data-role="modal-scrim">
          <section class="au-account-dlg au-reset-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
            <div class="dh">
              <h2 id="au-dlg-title">重置密码</h2>
              <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${ro}</button>
            </div>
            <div class="db">
              <p class="au-dlead">输入注册时使用的电子邮箱或手机号码，验证后即可设置新密码。</p>
              <form id="au-reset-form" novalidate>
                <fieldset ${de?"disabled":""}>
                  <div class="au-field ${F.rs_id?"bad":""}" data-f="rs_id">
                    <div class="au-lab"><label for="au-rs_id">电子邮箱或手机号码</label></div>
                    <div class="au-ctl">
                      <input id="au-rs_id" name="rs_id" class="au-in" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${a(ne)}" aria-invalid="${F.rs_id?"true":"false"}" />
                    </div>
                    <p class="au-err" id="au-rs_id-err" aria-live="polite">${a(F.rs_id??"")}</p>
                  </div>
                  <div class="au-ferr" id="au-rs-ferr" role="alert" ${te?"":"hidden"}>
                    ${Ha}
                    <span data-role="rs-ferr-text">${a(te)}</span>
                  </div>
                </fieldset>
              </form>
            </div>
            <div class="df">
              <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">取消</button>
              <button type="submit" form="au-reset-form" class="au-dlg-btn au-dlg-btn--primary" data-role="reset-submit" ${O?"":"disabled"}>
                ${de?'<span class="au-spinner" aria-hidden="true"></span><span>发送中…</span>':"<span>发送验证码</span>"}
              </button>
            </div>
          </section>
        </div>
      `}return`
      <div class="${V}" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">重置密码</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${ro}</button>
          </div>
          <div class="db">
            <div class="au-notice-soft au-reset-step-notice" role="status" aria-live="polite">
              <span class="au-notice-main">${Fo}<span>如该账户已注册，验证码已发送至 ${a(se)}</span></span>
              <button type="button" class="au-notice-action" data-act="reset-back-step1" ${de?"disabled":""}>更换账户</button>
            </div>
            <form id="au-reset-confirm-form" novalidate>
              <fieldset ${de?"disabled":""}>
                <div class="au-field ${F.rs_code?"bad":""}" data-f="rs_code">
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
                    <input id="au-rs_code" name="rs_code" class="au-in has-code-btn" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${a(Se)}" aria-invalid="${F.rs_code?"true":"false"}" />
                    <button type="button" class="au-suffix au-getcode" data-act="reset-resend" ${ue>0||de?"disabled":""}>
                      ${ue>0?`${ue} 秒后重发`:"重新获取"}
                    </button>
                  </div>
                  <p class="au-err" id="au-rs_code-err" aria-live="polite">${a(F.rs_code??"")}</p>
                </div>

                <div class="au-field ${F.rs_pwd?"bad":""}" data-f="rs_pwd">
                  <div class="au-lab">
                    <span class="au-lab-group">
                      <label for="au-rs_pwd">设置新密码</label>
                      ${_n("au-rs-pwd-info","设置新密码说明",ws)}
                    </span>
                  </div>
                  <div class="au-ctl">
                    <input id="au-rs_pwd" name="rs_pwd" class="au-in has-suffix" type="${H?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${a(xe)}" aria-invalid="${F.rs_pwd?"true":"false"}" />
                    <button type="button" class="au-suffix au-eye" data-act="reset-toggle-eye" aria-controls="au-rs_pwd" aria-label="${H?"隐藏密码":"显示密码"}">
                      ${H?Ga:Za}
                    </button>
                  </div>
                  <p class="au-err" id="au-rs_pwd-err" aria-live="polite">${a(F.rs_pwd??"")}</p>
                </div>

                <div class="au-ferr" id="au-rs-ferr" role="alert" ${te?"":"hidden"}>
                  ${Ha}
                  <span data-role="rs-ferr-text">${a(te)}</span>
                </div>
              </fieldset>
            </form>
          </div>
          <div class="df">
            <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">取消</button>
            <button type="submit" form="au-reset-confirm-form" class="au-dlg-btn au-dlg-btn--primary" data-role="reset-confirm" ${de?"disabled":""}>
              ${de?'<span class="au-spinner" aria-hidden="true"></span><span>正在重置…</span>':"<span>确认重置</span>"}
            </button>
          </div>
        </section>
      </div>
    `}function Xe(b){return T?T==="reset"?$e(b):T==="contact"?Ki():"":""}function R(){const b=e.querySelector('[data-role="modal-host"]');if(!b)return;const V=b.childElementCount>0;if(be(),X.close(!1),b.innerHTML=Xe(V),!T)return;X.bind(b),re=el(b.querySelector(".au-account-dlg")),ge=Qi(b),b.querySelectorAll('[data-act="close-modal"]').forEach($=>{$.addEventListener("click",()=>Oe())}),b.querySelector('[data-role="modal-scrim"]')?.addEventListener("click",$=>{$.target===$.currentTarget&&Oe()});const ke=b.querySelector("#au-rs_id"),O=b.querySelector('[data-role="reset-submit"]');ke?.addEventListener("input",()=>{ne=ke.value,O&&(O.disabled=ne.trim().length===0||de),(F.rs_id||te)&&(delete F.rs_id,te="",ae(b,"rs_id"),Te(b))}),b.querySelector("#au-reset-form")?.addEventListener("submit",async $=>{if($.preventDefault(),de)return;F={},te="";const M=_t(ke?.value??ne);ne=M;const Q=Do(M);if(Q){F.rs_id=Q,ae(b,"rs_id"),ke?.focus({preventScroll:!0});return}const N=++he;de=!0,R();try{const at=await t.sendVerificationCode({target:M,purpose:"reset"});if(B||T!=="reset"||N!==he)return;de=!1,se=at.maskedTarget||Wa(M),Se="",xe="",F={},te="",Y=2,Z(at.cooldownSeconds||60),R(),e.querySelector("#au-rs_code")?.focus({preventScroll:!0})}catch(at){if(B||T!=="reset"||N!==he)return;de=!1,te=at instanceof Error?at.message:"暂时无法发送验证码，请稍后再试。",R(),e.querySelector("#au-rs_id")?.focus({preventScroll:!0})}}),b.querySelector('[data-act="reset-back-step1"]')?.addEventListener("click",()=>{de||(he+=1,J(),Y=1,Se="",xe="",F={},te="",R(),e.querySelector("#au-rs_id")?.focus({preventScroll:!0}))});const ce=b.querySelector("#au-rs_code"),P=b.querySelector("#au-rs_pwd");ce?.addEventListener("input",()=>{Se=ce.value.replace(/\D/g,"").slice(0,6),ce.value=Se,(F.rs_code||te)&&(delete F.rs_code,te="",ae(b,"rs_code"),Te(b))}),P?.addEventListener("input",()=>{xe=P.value,(F.rs_pwd||te)&&(delete F.rs_pwd,te="",ae(b,"rs_pwd"),Te(b))}),b.querySelector('[data-act="reset-toggle-eye"]')?.addEventListener("click",$=>{H=!H;const M=$.currentTarget;if(P){const Q=P.selectionStart,N=P.selectionEnd;P.type=H?"text":"password",P.focus({preventScroll:!0}),Q!==null&&N!==null&&P.setSelectionRange(Q,N)}M.setAttribute("aria-label",H?"隐藏密码":"显示密码"),M.innerHTML=H?Ga:Za}),b.querySelector('[data-act="reset-resend"]')?.addEventListener("click",async()=>{if(ue>0||de)return;const $=_t(ne),M=++he,Q=b.querySelector('[data-act="reset-resend"]');Q&&(Q.disabled=!0,Q.textContent="发送中…"),te="",Te(b);try{const N=await t.sendVerificationCode({target:$,purpose:"reset"});if(B||T!=="reset"||Y!==2||M!==he)return;se=N.maskedTarget||Wa($),Z(N.cooldownSeconds||60),Q&&(Q.disabled=!0,Q.textContent=`${ue} 秒后重发`),ce?.focus({preventScroll:!0})}catch(N){if(B||T!=="reset"||Y!==2||M!==he)return;Q&&(Q.disabled=!1,Q.textContent="重新获取"),te=N instanceof Error?N.message:"暂时无法发送验证码，请稍后再试。",Te(b)}}),b.querySelector("#au-reset-confirm-form")?.addEventListener("submit",async $=>{if($.preventDefault(),de)return;F={},te="",/^\d{6}$/.test(Se.trim())||(F.rs_code="请输入 6 位验证码");const M=Ss(xe);if(M&&(F.rs_pwd=M),ae(b,"rs_code"),ae(b,"rs_pwd"),Te(b),Object.keys(F).length>0){const N=Object.keys(F)[0];b.querySelector(`#au-${N}`)?.focus({preventScroll:!0});return}const Q=_t(ne);de=!0,R();try{if(await t.confirmPasswordReset({account:Q,verificationCode:Se.trim(),newPassword:xe}),B)return;Oe(!1),i=Q,u="",bs(Q)&&(y=Q),g="",h={},s?G("password",!1):(A(),fe()),K("密码已重置，请使用新密码登录"),e.querySelector("#au-pwd")?.focus({preventScroll:!0})}catch(N){if(B||T!=="reset")return;de=!1,te=N instanceof Error?N.message:"验证码不正确或已过期，请检查后重试。",R(),e.querySelector("#au-rs_code")?.focus({preventScroll:!0})}})}function A(){X.close(!1);const b=`
      <span data-role="login-novcode-wrap" ${v?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-login-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-login-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-login-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `,V=s?`
        <div class="au-field ${h.sphone?"bad":""}" data-f="sphone">
          <div class="au-lab"><label for="au-sphone">手机号码</label></div>
          <div class="au-ctl">
            <input id="au-sphone" name="sphone" class="au-in has-code-btn" type="tel" inputmode="tel" autocomplete="tel" autocapitalize="none" autocorrect="off" spellcheck="false" value="${a(y)}" aria-invalid="${h.sphone?"true":"false"}" />
            <button type="button" class="au-suffix au-getcode" data-act="send-sms" ${I>0?"disabled":""}>
              ${I>0?`${I} 秒后重发`:v?"重新获取":"获取验证码"}
            </button>
          </div>
          <p class="au-err" id="au-sphone-err" aria-live="polite">${a(h.sphone??"")}</p>
          <p class="au-hint" id="au-sphone-hint" role="status" aria-live="polite">${v?`验证码已发送至 ${a(v)}`:""}</p>
        </div>
      `:`
        <div class="au-field ${h.id?"bad":""}" data-f="id">
          <div class="au-lab"><label for="au-id">电子邮箱或手机号码</label></div>
          <div class="au-ctl">
            <input id="au-id" name="id" class="au-in" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${a(i)}" aria-invalid="${h.id?"true":"false"}" />
          </div>
          <p class="au-err" id="au-id-err" aria-live="polite">${a(h.id??"")}</p>
        </div>
      `,ke=s?`
        <div class="au-field ${h.scode?"bad":""}" data-f="scode">
          <div class="au-lab">
            <label for="au-scode">短信验证码</label>
            ${b}
          </div>
          <div class="au-ctl">
            <input id="au-scode" name="scode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${a(m)}" aria-invalid="${h.scode?"true":"false"}" />
          </div>
          <p class="au-err" id="au-scode-err" aria-live="polite">${a(h.scode??"")}</p>
        </div>
      `:`
        <div class="au-field ${h.pwd?"bad":""}" data-f="pwd">
          <div class="au-lab">
            <label for="au-pwd">密码</label>
            <button type="button" class="au-textbtn au-login-forgot" data-act="open-reset"><span>忘记密码？</span></button>
          </div>
          <div class="au-ctl">
            <input id="au-pwd" name="pwd" class="au-in has-suffix" type="${r?"text":"password"}" autocomplete="current-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${a(u)}" aria-invalid="${h.pwd?"true":"false"}" />
            <button type="button" class="au-suffix au-eye" data-act="toggle-eye" aria-controls="au-pwd" aria-label="${r?"隐藏密码":"显示密码"}">
              ${r?Ga:Za}
            </button>
          </div>
          <p class="au-err" id="au-pwd-err" aria-live="polite">${a(h.pwd??"")}</p>
        </div>
      `,O=e.querySelector('[data-role="fields-host"]');O&&(O.innerHTML=`${V}${ke}`,Ie(O))}function G(b,V=!1){const ke=b==="sms";s===ke||C||(ke&&!y.trim()&&bs(i)?y=i.trim():!ke&&!i.trim()&&y.trim()&&(i=y.trim()),s=ke,h={},g="",e.querySelectorAll('[data-act="switch-mode"]').forEach(O=>{const ce=O.dataset.mode===b;O.setAttribute("aria-selected",String(ce)),O.tabIndex=ce?0:-1,ce&&V&&O.focus({preventScroll:!0})}),Ce(!0),A(),fe(),V||(s?v?e.querySelector("#au-scode")?.focus({preventScroll:!0}):y.trim()?e.querySelector('[data-act="send-sms"]')?.focus({preventScroll:!0}):e.querySelector("#au-sphone")?.focus({preventScroll:!0}):e.querySelector(i.trim()?"#au-pwd":"#au-id")?.focus({preventScroll:!0})))}function Ie(b){X.bind(b);const V=b.querySelector("#au-id"),ke=b.querySelector("#au-pwd"),O=b.querySelector("#au-sphone"),ce=b.querySelector("#au-scode");V?.addEventListener("input",()=>{i=V.value,(h.id||g)&&(delete h.id,g="",Ge("id"),fe())}),ke?.addEventListener("input",()=>{u=ke.value,(h.pwd||g)&&(delete h.pwd,g="",Ge("pwd"),fe())}),O?.addEventListener("input",()=>{if(y=O.value,E+=1,v||I>0){v="",Je();const P=b.querySelector("#au-sphone-hint");P&&(P.textContent="");const $=b.querySelector('[data-role="login-novcode-wrap"]');$&&($.hidden=!0),X.close(!1);const M=b.querySelector('[data-act="send-sms"]');M&&(M.disabled=!1,M.textContent="获取验证码")}(h.sphone||g)&&(delete h.sphone,g="",Ge("sphone"),fe())}),ce?.addEventListener("input",()=>{m=ce.value.replace(/\D/g,"").slice(0,6),ce.value=m,(h.scode||g)&&(delete h.scode,g="",Ge("scode"),fe())}),b.querySelector('[data-act="toggle-eye"]')?.addEventListener("click",P=>{r=!r;const $=P.currentTarget,M=b.querySelector("#au-pwd");if(M){const Q=M.selectionStart,N=M.selectionEnd;M.type=r?"text":"password",M.focus({preventScroll:!0}),Q!==null&&N!==null&&M.setSelectionRange(Q,N)}$.setAttribute("aria-label",r?"隐藏密码":"显示密码"),$.innerHTML=r?Ga:Za}),b.querySelector('[data-act="send-sms"]')?.addEventListener("click",async()=>{const P=Va(y);if(P){h={...h,sphone:P},Ge("sphone"),b.querySelector("#au-sphone")?.focus({preventScroll:!0});return}delete h.sphone,Ge("sphone");const $=_t(y),M=++E,Q=b.querySelector('[data-act="send-sms"]');Q&&(Q.disabled=!0,Q.textContent="发送中…");try{const N=await t.sendVerificationCode({target:$,purpose:"login"});if(B||M!==E||_t(y)!==$)return;v=N.maskedTarget||Wa($);const at=b.querySelector("#au-sphone-hint");at&&(at.textContent=`验证码已发送至 ${v}`);const nt=b.querySelector('[data-role="login-novcode-wrap"]');nt&&(nt.hidden=!1),le(N.cooldownSeconds||60),Q&&(Q.disabled=!0,Q.textContent=`${I} 秒后重发`),b.querySelector("#au-scode")?.focus({preventScroll:!0})}catch(N){if(B||M!==E||_t(y)!==$)return;Q&&(Q.disabled=!1,Q.textContent=v?"重新获取":"获取验证码"),g=N instanceof Error?N.message:"暂时无法发送验证码，请稍后再试。",fe()}}),b.querySelector('[data-act="open-reset"]')?.addEventListener("click",P=>{Y=1,ne=(s?y:i).trim(),se="",Se="",xe="",H=!1,de=!1,F={},te="",J(),Pe("reset",P.currentTarget)})}e.innerHTML=`
    <div class="au au-split">
      <section class="au-left">
        <div class="au-center">
          <main class="au-group">
            <div class="au-logo">${Hi}</div>
            <h1 class="au-h1">登录</h1>
            ${p?`<div class="au-notice-soft au-login-notice" data-role="login-notice" role="status">${Fo}<span>${a(p)}</span></div>`:""}
            <div class="au-mode-seg" role="tablist" aria-label="登录方式" data-role="mode-seg">
              <span class="au-mode-indicator" aria-hidden="true"></span>
              <button type="button" role="tab" aria-selected="true" tabindex="0" class="au-mode-tab" data-act="switch-mode" data-mode="password">密码登录</button>
              <button type="button" role="tab" aria-selected="false" tabindex="-1" class="au-mode-tab" data-act="switch-mode" data-mode="sms">短信登录</button>
            </div>
            <form data-form="login" novalidate>
              <fieldset>
                <div data-role="fields-host"></div>
                <div class="au-ferr" id="au-login-ferr" role="alert" hidden>
                  ${Ha}
                  <span data-role="ferr-text"></span>
                </div>
                <label class="au-check au-keep-login" data-f="keep">
                  <input type="checkbox" name="keep" />
                  <span>30 天内保持登录</span>
                </label>
                <button type="submit" class="au-primary">
                  <span>登录</span>
                </button>
              </fieldset>
            </form>
            <div class="au-login-actions">
              <div class="au-login-divider" aria-hidden="true"></div>
              <p class="au-noacct">
                没有账户？<button type="button" class="au-inline" data-act="open-register">注册</button>
              </p>
            </div>
          </main>
        </div>
        ${Gi()}
      </section>
      <aside class="au-art" aria-hidden="true">
        <div class="au-art-frame">
          <img src="./media/auth-hero.webp" alt="" />
        </div>
      </aside>
    </div>
    <div data-role="modal-host"></div>
  `,e.querySelector('input[name="keep"]')?.addEventListener("change",b=>{f=b.currentTarget.checked}),e.querySelector('form[data-form="login"]')?.addEventListener("submit",async b=>{if(b.preventDefault(),!C){if(h={},g="",s){const V=Va(y);V&&(h.sphone=V),/^\d{6}$/.test(m.trim())||(h.scode="请输入 6 位验证码"),Ge("sphone"),Ge("scode")}else i.trim()||(h.id="请输入电子邮箱或手机号码"),u||(h.pwd="请输入密码"),Ge("id"),Ge("pwd");if(fe(),Object.keys(h).length>0){const V=Object.keys(h)[0];e.querySelector(`#au-${V}`)?.focus({preventScroll:!0});return}C=!0,ve();try{const V=await t.login({method:s?"sms":"password",account:_t(s?y:i),...s?{smsCode:m.trim()}:{password:u},rememberMe:f});if(B)return;ye(),n(V)}catch(V){if(B)return;C=!1,g=V instanceof Error?V.message:s?"验证码不正确或已过期":"账户或密码不正确",ve(),fe()}}}),e.querySelector('[data-act="open-register"]')?.addEventListener("click",()=>{o?.onOpenRegister?(ye(),o.onOpenRegister()):window.location.hash="#register"}),e.querySelectorAll('[data-act="switch-mode"]').forEach(b=>{b.addEventListener("click",()=>{const V=b.dataset.mode;V&&G(V,!1)}),b.addEventListener("keydown",V=>{const ke=s?"sms":"password",O=qa.indexOf(ke);V.key==="ArrowRight"?(V.preventDefault(),G(qa[(O+1)%qa.length],!0)):V.key==="ArrowLeft"?(V.preventDefault(),G(qa[(O-1+qa.length)%qa.length],!0)):V.key==="Home"?(V.preventDefault(),G(qa[0],!0)):V.key==="End"&&(V.preventDefault(),G(qa[qa.length-1],!0))})}),e.querySelector('[data-act="open-contact"]')?.addEventListener("click",b=>{Pe("contact",b.currentTarget)}),A(),Ce(!1),q=Ji(e),i.trim()&&e.querySelector("#au-pwd")?.focus({preventScroll:!0}),document.fonts?.ready.then(()=>{B||Ce(!1)})}const Aa=["join","apply"],mn=1e3,An=50,_o=60,_i=110,ao=new WeakMap;function zc(e){ao.get(e)?.()}function Tc(e,t,n){ao.get(e)?.(),e.classList.add("bare-login");let o=!1,s=n.initialMode??"join",r=null,i=null,u=null,y=null,m=null,f=n.initialJoinReceipt??null,p=n.initialApplyReceipt??null,h="",g=!1,C=null;const v=(n.inviteToken??"").trim(),I=!!(n.isInviteRoute||v),c=n.currentSession??null;let E=!!(I&&v),T=null,Y="",ne="",se="",Se="",xe="",H=0,de=null,F=0,te="",ue=!1,me=!1,he=ei(n.prefillCode??""),_e="",re=!1,ge=0,q="",B="",X="",ee="",Ce="",We=!1,Je=!1,J="",be=0,ye=null,le=0,Z="",K="",fe="",Ge="",ae="",Te="",ve="",Pe="",Oe="",$e=!1,Xe="",R=0,A=null,G=0,Ie=null,b={},V="",ke=!1;const O=Yi();function ce(S){if(S.key==="Escape"){if(O.isOpen()){S.preventDefault(),O.close(!0);return}r&&(S.preventDefault(),aa())}}function P(S){const _=e.querySelector('[data-role="reg-seg"]'),k=_?.querySelector(".au-mode-indicator"),j=_?.querySelector('.au-mode-tab[aria-selected="true"]');!k||!j||(k.style.transition=S?"":"none",k.style.transform=`translateX(${j.offsetLeft}px)`,k.style.width=`${j.offsetWidth}px`,S||(k.offsetWidth,k.style.transition=""))}function $(){P(!1)}function M(){be=0,ye!==null&&(window.clearInterval(ye),ye=null)}function Q(){R=0,A!==null&&(window.clearInterval(A),A=null)}function N(){H=0,de!==null&&(window.clearInterval(de),de=null)}function at(){y?.(),y=null,m?.(),m=null}function nt(){o=!0,C?.(),C=null,at(),O.destroy(),M(),Q(),N(),Ie!==null&&(window.clearTimeout(Ie),Ie=null),document.removeEventListener("keydown",ce),window.removeEventListener("resize",$),e.classList.remove("bare-login"),ao.get(e)===nt&&ao.delete(e)}document.addEventListener("keydown",ce),window.addEventListener("resize",$),ao.set(e,nt);function gt(S){M(),be=S,ye=window.setInterval(()=>{be-=1,be<=0&&M();const _=e.querySelector('[data-act="jn-send-code"]');_&&(_.disabled=be>0,_.textContent=be>0?`${be} 秒后重发`:J?"重新获取":"获取验证码")},1e3)}function Ke(S){Q(),R=S,A=window.setInterval(()=>{R-=1,R<=0&&Q();const _=e.querySelector('[data-act="ap-send-code"]');_&&(_.disabled=R>0,_.textContent=R>0?`${R} 秒后重发`:Xe?"重新获取":"获取验证码")},1e3)}function st(){const S=e.querySelector("#au-reg-ferr");if(S)if(V){S.hidden=!1;const _=S.querySelector('[data-role="ferr-text"]');_&&(_.textContent=V)}else S.hidden=!0}function Ue(S){const _=e.querySelector(`.au-field[data-f="${S}"]`),k=e.querySelector(`#au-${S}`),j=e.querySelector(`#au-${S}-err`),D=b[S]??"";_?.classList.toggle("bad",!!D),k?.setAttribute("aria-invalid",D?"true":"false"),j&&(j.textContent=D)}function xt(S,_){const k=e.querySelector("form[data-reg-form] fieldset"),j=e.querySelector('form[data-reg-form] button[type="submit"]');k&&(k.disabled=ke),j&&(j.disabled=ke,j.innerHTML=ke?`<span class="au-spinner" aria-hidden="true"></span><span>${a(S)}</span>`:`<span>${a(_)}</span>`)}function Nt(S,_){O.close(!1),i=_??(document.activeElement instanceof HTMLElement?document.activeElement:null),r=S,Gt(),e.querySelector('[data-role="modal-host"] .au-account-dlg')?.focus()}function aa(){if(!r)return;r=null,u=null,at(),Gt();const S=i;i=null,S&&document.contains(S)&&S.focus({preventScroll:!0})}function xa(){return`
      <div class="au-account-scrim" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="alertdialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">请阅读并同意</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${ro}</button>
          </div>
          <div class="db">
            <p class="au-dlead" style="margin-bottom:0;">
              发送验证码前，请先阅读并同意 PACOM
              ${Ua?`<a class="au-consent-link" href="${a(Ua)}" target="_blank" rel="noopener noreferrer">隐私政策</a>和<a class="au-consent-link" href="${a(Ua)}" target="_blank" rel="noopener noreferrer">使用条款</a>`:"《隐私政策》和《使用条款》"}。
            </p>
          </div>
          <div class="df">
            <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">取消</button>
            <button type="button" class="au-dlg-btn au-dlg-btn--primary" data-act="consent-confirm">同意并发送</button>
          </div>
        </section>
      </div>
    `}function Qt(){return`
      <div class="au-account-scrim" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="alertdialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">撤回加入申请</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${ro}</button>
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
    `}function Gt(){const S=e.querySelector('[data-role="modal-host"]');if(S){if(at(),!r){S.innerHTML="";return}S.innerHTML=r==="contact"?Ki():r==="withdraw_confirm"?Qt():xa(),y=el(S.querySelector(".au-account-dlg")),m=Qi(S),S.querySelectorAll('[data-act="close-modal"]').forEach(_=>{_.addEventListener("click",()=>aa())}),S.querySelector('[data-role="modal-scrim"]')?.addEventListener("click",_=>{_.target===_.currentTarget&&aa()}),S.querySelector('[data-act="consent-confirm"]')?.addEventListener("click",()=>{const _=u;u=null,r=null,at(),Gt(),_?.()}),S.querySelector('[data-act="withdraw-confirm"]')?.addEventListener("click",async()=>{if(!(!f||!t.withdrawJoinApplication||g)){r=null,at(),Gt(),g=!0,V="",ie();try{if(await t.withdrawJoinApplication(f.requestId,f.withdrawToken),o)return;g=!1,f=null,ee="",J="",le+=1,M(),h="申请已撤回，修改信息并重新验证后即可再次提交。",ie()}catch(_){if(o)return;g=!1,V=_ instanceof Error?_.message:"暂时无法撤回申请，请稍后再试。",ie()}}})}}function Ut(S,_,k,j){return`
      <div class="au-field au-consent-field ${b[j]?"bad":""}" data-f="${j}">
        <div class="au-check au-consent-row">
          <input id="${S}" type="checkbox" name="${_}" ${k?"checked":""} aria-invalid="${b[j]?"true":"false"}" />
          <span class="au-consent-text">
            <label class="au-consent-label" for="${S}">我已阅读并同意 PACOM </label>${Ua?`<a class="au-consent-link" href="${a(Ua)}" target="_blank" rel="noopener noreferrer">隐私政策</a><label class="au-consent-label" for="${S}">和</label><a class="au-consent-link" href="${a(Ua)}" target="_blank" rel="noopener noreferrer">使用条款</a>`:`<label class="au-consent-label" for="${S}">《隐私政策》和《使用条款》</label>`}
          </span>
        </div>
        <p class="au-err" id="au-${j}-err" aria-live="polite">${a(b[j]??"")}</p>
      </div>
    `}async function Tt(S){const _=S.replace(/\D/g,"");if(_.length!==9){_e="",re=!1,ea();return}const k=++ge;re=!0,_e="",ea();try{const j=await t.resolveInviteCode(_);if(o||k!==ge)return;re=!1,j.valid&&j.organizationName?(_e=j.organizationName,delete b.jn_code):(_e="",b.jn_code=j.message??"邀请码不正确或已失效，请向机构管理员确认。"),Ue("jn_code"),ea()}catch(j){if(o||k!==ge)return;re=!1,_e="",b.jn_code=j instanceof Error?j.message:"暂时无法核验邀请码，请稍后再试。",Ue("jn_code"),ea()}}function ea(){const S=e.querySelector('[data-role="jn-code-match"]'),_=e.querySelector('[data-role="jn-nocode-wrap"]');S&&(_e?(S.hidden=!1,S.innerHTML=`${Ys}<span>目标机构：${a(_e)}</span>`):(S.hidden=!0,S.innerHTML="")),_&&(_.hidden=!!_e)}function Lt(){const S=`
      <span data-role="jn-nocode-wrap" ${_e?"hidden":""}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-jn-nocode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-jn-nocode-pop"><span>没有邀请码？</span></button>
        <span id="au-jn-nocode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="没有邀请码说明" hidden>
          <span class="ws-info-text">请向所在机构的管理员获取 9 位邀请码；如需为新企业开通，请切换上方「申请开通机构」。</span>
        </span>
      </span>
    `,_=`
      <span data-role="jn-novcode-wrap" ${J?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-jn-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-jn-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-jn-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认邮箱或手机号码无误，检查垃圾邮件或短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `;return`
      <p class="au-lead">填写机构 9 位邀请码，管理员批准后即可访问。</p>
      ${h?`<div class="au-notice-soft au-form-notice" data-role="jn-form-notice" role="status">${Fo}<span>${a(h)}</span></div>`:""}
      <form class="au-reg-form" data-reg-form="join" novalidate>
        <fieldset ${ke?"disabled":""}>
          <div class="au-field ${b.jn_code?"bad":""}" data-f="jn_code">
            <div class="au-lab">
              <label for="au-jn_code">机构邀请码</label>
              ${S}
            </div>
            <div class="au-ctl">
              <input id="au-jn_code" name="jn_code" class="au-in" type="text" inputmode="numeric" autocomplete="off" maxlength="11" autocapitalize="none" autocorrect="off" spellcheck="false" value="${a(he)}" aria-invalid="${b.jn_code?"true":"false"}" />
            </div>
            <div class="au-code-match" data-role="jn-code-match" role="status" aria-live="polite" ${_e?"":"hidden"}>
              ${_e?`${Ys}<span>目标机构：${a(_e)}</span>`:""}
            </div>
            <p class="au-err" id="au-jn_code-err" aria-live="polite">${a(b.jn_code??"")}</p>
          </div>

          <div class="au-field ${b.jn_name?"bad":""}" data-f="jn_name">
            <div class="au-lab"><label for="au-jn_name">姓名</label></div>
            <div class="au-ctl">
              <input id="au-jn_name" name="jn_name" class="au-in" type="text" autocomplete="name" value="${a(q)}" aria-invalid="${b.jn_name?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_name-err" aria-live="polite">${a(b.jn_name??"")}</p>
          </div>

          <div class="au-field ${b.jn_dept?"bad":""}" data-f="jn_dept">
            <div class="au-lab"><label for="au-jn_dept">部门 / 职务<span class="fld-opt">选填</span></label></div>
            <div class="au-ctl">
              <input id="au-jn_dept" name="jn_dept" class="au-in" type="text" autocomplete="organization-title" value="${a(B)}" aria-invalid="${b.jn_dept?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_dept-err" aria-live="polite">${a(b.jn_dept??"")}</p>
          </div>

          <div class="au-field ${b.jn_account?"bad":""}" data-f="jn_account">
            <div class="au-lab"><label for="au-jn_account">电子邮箱或手机号码</label></div>
            <div class="au-ctl">
              <input id="au-jn_account" name="jn_account" class="au-in has-code-btn" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${a(X)}" aria-invalid="${b.jn_account?"true":"false"}" />
              <button type="button" class="au-suffix au-getcode" data-act="jn-send-code" ${be>0?"disabled":""}>
                ${be>0?`${be} 秒后重发`:J?"重新获取":"获取验证码"}
              </button>
            </div>
            <p class="au-err" id="au-jn_account-err" aria-live="polite">${a(b.jn_account??"")}</p>
            <p class="au-hint" id="au-jn_account-hint" role="status" aria-live="polite">${J?`验证码已发送至 ${a(J)}`:""}</p>
          </div>

          <div class="au-field ${b.jn_vcode?"bad":""}" data-f="jn_vcode">
            <div class="au-lab">
              <label for="au-jn_vcode">验证码</label>
              ${_}
            </div>
            <div class="au-ctl">
              <input id="au-jn_vcode" name="jn_vcode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${a(ee)}" aria-invalid="${b.jn_vcode?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_vcode-err" aria-live="polite">${a(b.jn_vcode??"")}</p>
          </div>

          <div class="au-field ${b.jn_pwd?"bad":""}" data-f="jn_pwd">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-jn_pwd">设置密码</label>
                ${_n("au-jn-pwd-info","设置密码说明",ws)}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-jn_pwd" name="jn_pwd" class="au-in has-suffix" type="${We?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${a(Ce)}" aria-invalid="${b.jn_pwd?"true":"false"}" />
              <button type="button" class="au-suffix au-eye" data-act="jn-toggle-eye" aria-controls="au-jn_pwd" aria-label="${We?"隐藏密码":"显示密码"}">
                ${We?Ga:Za}
              </button>
            </div>
            <p class="au-err" id="au-jn_pwd-err" aria-live="polite">${a(b.jn_pwd??"")}</p>
          </div>

          ${Ut("au-jn_consent","jn_consent",Je,"jn_consent")}

          <div class="au-ferr" id="au-reg-ferr" role="alert" ${V?"":"hidden"}>
            ${Ha}
            <span data-role="ferr-text">${a(V)}</span>
          </div>

          <button type="submit" class="au-primary" ${ke?"disabled":""}>
            ${ke?'<span class="au-spinner" aria-hidden="true"></span><span>正在提交…</span>':"<span>注册并申请加入</span>"}
          </button>
        </fieldset>
      </form>
    `}function wt(){const S=Qs(K),_=Ia(Oe),k=_>=mn*.8?`${_} / ${mn}`:"",j=`
      <span data-role="ap-novcode-wrap" ${Xe?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-ap-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-ap-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-ap-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `;return`
      <p class="au-lead">提交企业信息，经 PACOM 审核通过后开通机构。</p>
      <form class="au-reg-form" data-reg-form="apply" novalidate>
        <fieldset ${ke?"disabled":""}>
          <div class="au-field ${b.ap_org?"bad":""}" data-f="ap_org">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-ap_org">机构名称</label>
                ${_n("au-ap-org-info","机构名称说明",["请填写营业执照等登记证书上的完整名称。"])}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-ap_org" name="ap_org" class="au-in" type="text" autocomplete="organization" value="${a(Z)}" aria-invalid="${b.ap_org?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_org-err" aria-live="polite">${a(b.ap_org??"")}</p>
          </div>

          <div class="au-field ${b.ap_region?"bad":""}" data-f="ap_region">
            <div class="au-lab"><label for="au-ap_prov">所在地区</label></div>
            <div class="au-row-eq">
              <div class="au-select-wrap">
                <select id="au-ap_prov" name="ap_prov" class="au-select ${K?"":"is-placeholder"}" aria-label="省份" aria-invalid="${b.ap_region?"true":"false"}">
                  <option value="" ${K?"":"selected"}>省份</option>
                  ${Zi.map(([D])=>`<option value="${a(D)}" ${K===D?"selected":""}>${a(D)}</option>`).join("")}
                </select>
                ${Xs}
              </div>
              <div class="au-select-wrap">
                <select id="au-ap_city" name="ap_city" class="au-select ${fe?"":"is-placeholder"}" aria-label="城市" ${K?"":"disabled"} aria-invalid="${b.ap_region?"true":"false"}">
                  <option value="" ${fe?"":"selected"}>城市</option>
                  ${S.map(D=>`<option value="${a(D)}" ${fe===D?"selected":""}>${a(D)}</option>`).join("")}
                </select>
                ${Xs}
              </div>
            </div>
            <p class="au-err" id="au-ap_region-err" aria-live="polite">${a(b.ap_region??"")}</p>
          </div>

          <div class="au-field ${b.ap_name?"bad":""}" data-f="ap_name">
            <div class="au-lab"><label for="au-ap_name">姓名</label></div>
            <div class="au-ctl">
              <input id="au-ap_name" name="ap_name" class="au-in" type="text" autocomplete="name" value="${a(Ge)}" aria-invalid="${b.ap_name?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_name-err" aria-live="polite">${a(b.ap_name??"")}</p>
          </div>

          <div class="au-field ${b.ap_dept?"bad":""}" data-f="ap_dept">
            <div class="au-lab"><label for="au-ap_dept">部门 / 职务<span class="fld-opt">选填</span></label></div>
            <div class="au-ctl">
              <input id="au-ap_dept" name="ap_dept" class="au-in" type="text" autocomplete="organization-title" value="${a(ae)}" aria-invalid="${b.ap_dept?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_dept-err" aria-live="polite">${a(b.ap_dept??"")}</p>
          </div>

          <div class="au-field ${b.ap_email?"bad":""}" data-f="ap_email">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-ap_email">电子邮箱</label>
                ${_n("au-ap-email-info","电子邮箱说明",["审核结果与机构开通链接将发送至此邮箱，请填写常用工作邮箱。"])}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-ap_email" name="ap_email" class="au-in" type="email" inputmode="email" autocomplete="email" autocapitalize="none" autocorrect="off" spellcheck="false" value="${a(Te)}" aria-invalid="${b.ap_email?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_email-err" aria-live="polite">${a(b.ap_email??"")}</p>
          </div>

          <div class="au-field ${b.ap_phone?"bad":""}" data-f="ap_phone">
            <div class="au-lab"><label for="au-ap_phone">手机号码</label></div>
            <div class="au-ctl">
              <input id="au-ap_phone" name="ap_phone" class="au-in has-code-btn" type="tel" inputmode="tel" autocomplete="tel" autocapitalize="none" autocorrect="off" spellcheck="false" value="${a(ve)}" aria-invalid="${b.ap_phone?"true":"false"}" />
              <button type="button" class="au-suffix au-getcode" data-act="ap-send-code" ${R>0?"disabled":""}>
                ${R>0?`${R} 秒后重发`:Xe?"重新获取":"获取验证码"}
              </button>
            </div>
            <p class="au-err" id="au-ap_phone-err" aria-live="polite">${a(b.ap_phone??"")}</p>
            <p class="au-hint" id="au-ap_phone-hint" role="status" aria-live="polite">${Xe?`验证码已发送至 ${a(Xe)}`:""}</p>
          </div>

          <div class="au-field ${b.ap_sms?"bad":""}" data-f="ap_sms">
            <div class="au-lab">
              <label for="au-ap_sms">短信验证码</label>
              ${j}
            </div>
            <div class="au-ctl">
              <input id="au-ap_sms" name="ap_sms" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${a(Pe)}" aria-invalid="${b.ap_sms?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_sms-err" aria-live="polite">${a(b.ap_sms??"")}</p>
          </div>

          <div class="au-field ${b.ap_overview?"bad":""}" data-f="ap_overview">
            <div class="au-lab"><label for="au-ap_overview">项目概况<span class="fld-opt">选填</span></label></div>
            <div class="ws-textarea-shell au-note-shell">
              <textarea id="au-ap_overview" name="ap_overview" class="au-in au-ta au-ta-std" rows="3" aria-invalid="${b.ap_overview?"true":"false"}">${a(Oe)}</textarea>
              <button type="button" class="ws-resize" data-space-resize="au-ap_overview" aria-label="调整项目概况输入框高度；按上下方向键调整"></button>
            </div>
            <p class="au-err" id="au-ap_overview-err" aria-live="polite">${a(b.ap_overview??"")}</p>
            <p class="au-hint au-char-count" id="au-ap_overview-count" ${k?"":"hidden"}>${a(k)}</p>
          </div>

          ${Ut("au-ap_consent","ap_consent",$e,"ap_consent")}

          <div class="au-ferr" id="au-reg-ferr" role="alert" ${V?"":"hidden"}>
            ${Ha}
            <span data-role="ferr-text">${a(V)}</span>
          </div>

          <button type="submit" class="au-primary" ${ke?"disabled":""}>
            ${ke?'<span class="au-spinner" aria-hidden="true"></span><span>正在提交…</span>':"<span>提交开通申请</span>"}
          </button>
        </fieldset>
      </form>
    `}async function Vt(){const S=Do(X);if(S){b.jn_account=S,Ue("jn_account"),e.querySelector("#au-jn_account")?.focus({preventScroll:!0});return}delete b.jn_account,Ue("jn_account");const _=_t(X),k=++le,j=e.querySelector('[data-act="jn-send-code"]');j&&(j.disabled=!0,j.textContent="发送中…");try{const D=await t.sendVerificationCode({target:_,purpose:"register_join",consentAcceptedAt:new Date().toISOString()});if(o||k!==le||_t(X)!==_)return;J=D.maskedTarget||Wa(_);const pe=e.querySelector("#au-jn_account-hint");pe&&(pe.textContent=`验证码已发送至 ${J}`);const Ee=e.querySelector('[data-role="jn-novcode-wrap"]');Ee&&(Ee.hidden=!1),gt(D.cooldownSeconds||60),j&&(j.disabled=!0,j.textContent=`${be} 秒后重发`),e.querySelector("#au-jn_vcode")?.focus({preventScroll:!0})}catch(D){if(o||k!==le||_t(X)!==_)return;j&&(j.disabled=!1,j.textContent=J?"重新获取":"获取验证码"),V=D instanceof Error?D.message:"暂时无法发送验证码，请稍后再试。",st()}}async function dt(){const S=Va(ve);if(S){b.ap_phone=S,Ue("ap_phone"),e.querySelector("#au-ap_phone")?.focus({preventScroll:!0});return}delete b.ap_phone,Ue("ap_phone");const _=_t(ve),k=++G,j=e.querySelector('[data-act="ap-send-code"]');j&&(j.disabled=!0,j.textContent="发送中…");try{const D=await t.sendVerificationCode({target:_,purpose:"org_apply",consentAcceptedAt:new Date().toISOString()});if(o||k!==G||_t(ve)!==_)return;Xe=D.maskedTarget||Wa(_);const pe=e.querySelector("#au-ap_phone-hint");pe&&(pe.textContent=`验证码已发送至 ${Xe}`);const Ee=e.querySelector('[data-role="ap-novcode-wrap"]');Ee&&(Ee.hidden=!1),Ke(D.cooldownSeconds||60),j&&(j.disabled=!0,j.textContent=`${R} 秒后重发`),e.querySelector("#au-ap_sms")?.focus({preventScroll:!0})}catch(D){if(o||k!==G||_t(ve)!==_)return;j&&(j.disabled=!1,j.textContent=Xe?"重新获取":"获取验证码"),V=D instanceof Error?D.message:"暂时无法发送验证码，请稍后再试。",st()}}function qt(S){O.bind(S);const _=S.querySelector("#au-jn_code"),k=S.querySelector("#au-jn_name"),j=S.querySelector("#au-jn_dept"),D=S.querySelector("#au-jn_account"),pe=S.querySelector("#au-jn_vcode"),Ee=S.querySelector("#au-jn_pwd"),ze=S.querySelector("#au-jn_consent");_?.addEventListener("input",()=>{he=ei(_.value),_.value=he,(b.jn_code||V)&&(delete b.jn_code,V="",Ue("jn_code"),st()),Tt(he)}),k?.addEventListener("input",()=>{q=k.value,(b.jn_name||V)&&(delete b.jn_name,V="",Ue("jn_name"),st())}),j?.addEventListener("input",()=>{B=j.value,b.jn_dept&&(delete b.jn_dept,Ue("jn_dept"))}),D?.addEventListener("input",()=>{if(X=D.value,le+=1,J||be>0){J="",M();const qe=S.querySelector("#au-jn_account-hint");qe&&(qe.textContent="");const Be=S.querySelector('[data-role="jn-novcode-wrap"]');Be&&(Be.hidden=!0),O.close(!1);const Fe=S.querySelector('[data-act="jn-send-code"]');Fe&&(Fe.disabled=!1,Fe.textContent="获取验证码")}(b.jn_account||V)&&(delete b.jn_account,V="",Ue("jn_account"),st())}),pe?.addEventListener("input",()=>{ee=pe.value.replace(/\D/g,"").slice(0,6),pe.value=ee,(b.jn_vcode||V)&&(delete b.jn_vcode,V="",Ue("jn_vcode"),st())}),Ee?.addEventListener("input",()=>{Ce=Ee.value,(b.jn_pwd||V)&&(delete b.jn_pwd,V="",Ue("jn_pwd"),st())}),ze?.addEventListener("change",()=>{Je=ze.checked,Je&&b.jn_consent&&(delete b.jn_consent,Ue("jn_consent"))}),S.querySelector('[data-act="jn-toggle-eye"]')?.addEventListener("click",qe=>{We=!We;const Be=qe.currentTarget;if(Ee){const Fe=Ee.selectionStart,Ye=Ee.selectionEnd;Ee.type=We?"text":"password",Ee.focus({preventScroll:!0}),Fe!==null&&Ye!==null&&Ee.setSelectionRange(Fe,Ye)}Be.setAttribute("aria-label",We?"隐藏密码":"显示密码"),Be.innerHTML=We?Ga:Za}),S.querySelector('[data-act="jn-send-code"]')?.addEventListener("click",qe=>{const Be=Do(X);if(Be){b.jn_account=Be,Ue("jn_account"),D?.focus({preventScroll:!0});return}if(!Je){u=()=>{Je=!0,ze&&(ze.checked=!0),delete b.jn_consent,Ue("jn_consent"),Vt()},Nt("consent_ask",qe.currentTarget);return}Vt()}),S.querySelector('form[data-reg-form="join"]')?.addEventListener("submit",async qe=>{if(qe.preventDefault(),ke)return;b={},V="",h&&(h="",S.querySelector('[data-role="jn-form-notice"]')?.remove());const Be=he.replace(/\D/g,"");if(Be.length!==9)b.jn_code="请输入 9 位机构邀请码";else if(!_e){const Re=++ge;re=!0;try{const je=await t.resolveInviteCode(Be);if(o||Re!==ge)return;re=!1,je.valid&&je.organizationName?(_e=je.organizationName,ea()):b.jn_code=je.message??"邀请码不正确或已失效，请向机构管理员确认。"}catch(je){if(o||Re!==ge)return;re=!1,b.jn_code=je instanceof Error?je.message:"暂时无法核验邀请码，请稍后再试。"}}q.trim()?Ia(q.trim())>An&&(b.jn_name=`姓名不超过 ${An} 个字`):b.jn_name="请输入姓名",Ia(B.trim())>_o&&(b.jn_dept=`部门 / 职务不超过 ${_o} 个字`);const Fe=Do(X);Fe&&(b.jn_account=Fe),/^\d{6}$/.test(ee.trim())||(b.jn_vcode="请输入 6 位验证码");const Ye=Ss(Ce);Ye&&(b.jn_pwd=Ye),Je||(b.jn_consent="请阅读并同意隐私政策和使用条款");for(const Re of["jn_code","jn_name","jn_dept","jn_account","jn_vcode","jn_pwd","jn_consent"])Ue(Re);if(st(),Object.keys(b).length>0){const Re=Object.keys(b)[0];S.querySelector(`#au-${Re}`)?.focus({preventScroll:!0});return}ke=!0,xt("正在提交…","注册并申请加入");try{if(f=await t.registerAndJoin({inviteCode:Be,displayName:q.trim(),departmentTitle:B.trim()||void 0,account:_t(X),verificationCode:ee.trim(),password:Ce,consentAcceptedAt:new Date().toISOString()}),o)return;ke=!1,ie()}catch(Re){if(o)return;ke=!1,V=Re instanceof Error?Re.message:"暂时无法提交申请，请稍后再试。",xt("正在提交…","注册并申请加入"),st()}})}function oa(S){O.bind(S),Xi(S);const _=S.querySelector("#au-ap_org"),k=S.querySelector("#au-ap_prov"),j=S.querySelector("#au-ap_city"),D=S.querySelector("#au-ap_name"),pe=S.querySelector("#au-ap_dept"),Ee=S.querySelector("#au-ap_email"),ze=S.querySelector("#au-ap_phone"),qe=S.querySelector("#au-ap_sms"),Be=S.querySelector("#au-ap_overview"),Fe=S.querySelector("#au-ap_overview-count"),Ye=S.querySelector("#au-ap_consent");_?.addEventListener("input",()=>{Z=_.value,(b.ap_org||V)&&(delete b.ap_org,V="",Ue("ap_org"),st())}),k?.addEventListener("change",()=>{K=k.value,k.classList.toggle("is-placeholder",!K);const Re=Qs(K);fe=Re.length===1?Re[0]:"",j&&(j.disabled=!K,j.innerHTML=`<option value="" ${fe?"":"selected"}>城市</option>`+Re.map(je=>`<option value="${a(je)}" ${fe===je?"selected":""}>${a(je)}</option>`).join(""),j.classList.toggle("is-placeholder",!fe)),K&&fe&&b.ap_region&&(delete b.ap_region,Ue("ap_region"))}),j?.addEventListener("change",()=>{fe=j.value,j.classList.toggle("is-placeholder",!fe),K&&fe&&b.ap_region&&(delete b.ap_region,Ue("ap_region"))}),D?.addEventListener("input",()=>{Ge=D.value,(b.ap_name||V)&&(delete b.ap_name,V="",Ue("ap_name"),st())}),pe?.addEventListener("input",()=>{ae=pe.value,b.ap_dept&&(delete b.ap_dept,Ue("ap_dept"))}),Ee?.addEventListener("input",()=>{Te=Ee.value,(b.ap_email||V)&&(delete b.ap_email,V="",Ue("ap_email"),st())}),ze?.addEventListener("input",()=>{if(ve=ze.value,G+=1,Xe||R>0){Xe="",Q();const Re=S.querySelector("#au-ap_phone-hint");Re&&(Re.textContent="");const je=S.querySelector('[data-role="ap-novcode-wrap"]');je&&(je.hidden=!0),O.close(!1);const ft=S.querySelector('[data-act="ap-send-code"]');ft&&(ft.disabled=!1,ft.textContent="获取验证码")}(b.ap_phone||V)&&(delete b.ap_phone,V="",Ue("ap_phone"),st())}),qe?.addEventListener("input",()=>{Pe=qe.value.replace(/\D/g,"").slice(0,6),qe.value=Pe,(b.ap_sms||V)&&(delete b.ap_sms,V="",Ue("ap_sms"),st())}),Be?.addEventListener("input",()=>{Oe=Be.value;const Re=Ia(Oe);Fe&&(Re>=mn*.8?(Fe.textContent=`${Re} / ${mn}`,Fe.hidden=!1):Fe.hidden=!0),b.ap_overview&&Re<=mn&&(delete b.ap_overview,Ue("ap_overview"))}),Ye?.addEventListener("change",()=>{$e=Ye.checked,$e&&b.ap_consent&&(delete b.ap_consent,Ue("ap_consent"))}),S.querySelector('[data-act="ap-send-code"]')?.addEventListener("click",Re=>{const je=Va(ve);if(je){b.ap_phone=je,Ue("ap_phone"),ze?.focus({preventScroll:!0});return}if(!$e){u=()=>{$e=!0,Ye&&(Ye.checked=!0),delete b.ap_consent,Ue("ap_consent"),dt()},Nt("consent_ask",Re.currentTarget);return}dt()}),S.querySelector('form[data-reg-form="apply"]')?.addEventListener("submit",async Re=>{if(Re.preventDefault(),ke)return;b={},V="",Z.trim()?Ia(Z.trim())>_i&&(b.ap_org=`机构名称不超过 ${_i} 个字`):b.ap_org="请输入机构名称",(!K||!fe)&&(b.ap_region="请选择所在地区"),Ge.trim()?Ia(Ge.trim())>An&&(b.ap_name=`姓名不超过 ${An} 个字`):b.ap_name="请输入姓名",Ia(ae.trim())>_o&&(b.ap_dept=`部门 / 职务不超过 ${_o} 个字`),zn(Te)||(b.ap_email="请输入有效的电子邮箱");const je=Va(ve);je&&(b.ap_phone=je),/^\d{6}$/.test(Pe.trim())||(b.ap_sms="请输入 6 位短信验证码"),Ia(Oe)>mn&&(b.ap_overview=`项目概况不超过 ${mn} 个字`),$e||(b.ap_consent="请阅读并同意隐私政策和使用条款");for(const ft of["ap_org","ap_region","ap_name","ap_dept","ap_email","ap_phone","ap_sms","ap_overview","ap_consent"])Ue(ft);if(st(),Object.keys(b).length>0){const ft=Object.keys(b)[0],bt=ft==="ap_region"?K?"au-ap_city":"au-ap_prov":`au-${ft}`;S.querySelector(`#${bt}`)?.focus({preventScroll:!0});return}ke=!0,xt("正在提交…","提交开通申请");try{if(p=await t.submitOrgApplication({organizationName:Z.trim(),province:K,city:fe,contactName:Ge.trim(),departmentTitle:ae.trim()||void 0,email:_t(Te),phone:_t(ve),smsCode:Pe.trim(),projectOverview:Oe.trim()||void 0,consentAcceptedAt:new Date().toISOString()}),o)return;ke=!1,ie()}catch(ft){if(o)return;ke=!1,V=ft instanceof Error?ft.message:"暂时无法提交开通申请，请稍后再试。",xt("正在提交…","提交开通申请"),st()}})}function Kt(){O.close(!1);const S=e.querySelector('[data-role="reg-body-host"]');S&&(s==="join"?(S.innerHTML=Lt(),qt(S)):(S.innerHTML=wt(),oa(S)))}function Ft(S,_=!1){s===S||ke||(s=S,b={},V="",h="",e.querySelectorAll('[data-act="switch-reg-tab"]').forEach(k=>{const j=k.dataset.tab===S;k.setAttribute("aria-selected",String(j)),k.tabIndex=j?0:-1,j&&_&&k.focus({preventScroll:!0})}),P(!0),Kt(),e.querySelector(".au-left")?.scrollTo({top:0}))}function Ht(){if(p)return{title:"开通申请已提交 ｜ PACOM Station",bodyHtml:`
          <h1 class="au-h1">开通申请已提交</h1>
          <p class="au-lead">预计 1–2 个工作日完成审核，审核通过后将发送开通链接至你的邮箱。</p>
          <div class="au-summary-card">
            <div class="au-summary-row">
              <span class="au-summary-k">申请单号</span>
              <span class="au-summary-v au-summary-v-copy is-tabular">
                <span>${a(p.applicationId)}</span>
                <button type="button" class="au-summary-copy-btn" data-act="copy-receipt" data-copy-val="${a(p.applicationId)}" aria-label="复制申请单号" title="复制申请单号">${oo}</button>
              </span>
            </div>
            <div class="au-summary-row"><span class="au-summary-k">申请机构</span><span class="au-summary-v">${a(p.organizationName)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">通知邮箱</span><span class="au-summary-v is-tabular">${a(p.maskedEmail)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">当前状态</span><span class="au-status-pill au-status-pill--pending">待审核</span></div>
          </div>
          <button type="button" class="au-secondary" data-act="back-login"><span>返回登录</span></button>
        `};const S=f;return{title:"加入申请已提交 ｜ PACOM Station",bodyHtml:`
        <h1 class="au-h1">加入申请已提交</h1>
        <p class="au-lead">已提交至<b>${a(S.organizationName)}</b>，管理员批准后将发送登录通知。</p>
        <div class="au-summary-card">
          <div class="au-summary-row">
            <span class="au-summary-k">申请单号</span>
            <span class="au-summary-v au-summary-v-copy is-tabular">
              <span>${a(S.requestId)}</span>
              <button type="button" class="au-summary-copy-btn" data-act="copy-receipt" data-copy-val="${a(S.requestId)}" aria-label="复制申请单号" title="复制申请单号">${oo}</button>
            </span>
          </div>
          <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${a(S.organizationName)}</span></div>
          <div class="au-summary-row"><span class="au-summary-k">登录账户</span><span class="au-summary-v is-tabular">${a(S.maskedAccount)}</span></div>
          <div class="au-summary-row"><span class="au-summary-k">当前状态</span><span class="au-status-pill au-status-pill--pending">待管理员审批</span></div>
        </div>
        <div class="au-ferr" id="au-reg-ferr" role="alert" ${V?"":"hidden"}>
          ${Ha}
          <span data-role="ferr-text">${a(V)}</span>
        </div>
        <button type="button" class="au-secondary" data-act="back-login"><span>返回登录</span></button>
        ${t.withdrawJoinApplication?`
          <div class="au-quiet-action">
            <button type="button" class="au-quiet-btn" data-act="ask-withdraw" ${g?"disabled":""}>${g?"正在撤回…":"撤回申请"}</button>
          </div>`:""}
      `}}function pa(S){N(),H=S,de=window.setInterval(()=>{H-=1,H<=0&&N();const _=e.querySelector('[data-act="iv-send-sec"]');_&&(_.disabled=H>0,_.textContent=H>0?`${H} 秒后重发`:xe?"重新获取":"获取验证码")},1e3)}function St(S){return S.requiredSecondaryChannel!==void 0?S.requiredSecondaryChannel:Rl(S.kind,S.role,S.targetChannel)}function ua(S){return _t(S).toLowerCase().replace(/[\s\-()]/g,"")}function en(S,_){if(!S)return!1;const k=ua(_.targetValue);if(!k)return!1;const j=_.targetChannel==="email"?S.email:S.phone;return!!j&&ua(j)===k}async function Da(S){const _=S==="phone"?Va(se):zn(se)?"":"请输入有效的电子邮箱";if(_){b.iv_sec=_,Ue("iv_sec"),e.querySelector("#au-iv_sec")?.focus({preventScroll:!0});return}delete b.iv_sec,Ue("iv_sec");const k=_t(se),j=++F,D=e.querySelector('[data-act="iv-send-sec"]');D&&(D.disabled=!0,D.textContent="发送中…");try{const pe=await t.sendVerificationCode({target:k,purpose:"bind",consentAcceptedAt:new Date().toISOString()});if(o||j!==F||_t(se)!==k)return;xe=pe.maskedTarget||Wa(k);const Ee=e.querySelector("#au-iv_sec-hint");Ee&&(Ee.textContent=`验证码已发送至 ${xe}`);const ze=e.querySelector('[data-role="iv-novcode-wrap"]');ze&&(ze.hidden=!1),pa(pe.cooldownSeconds||60),D&&(D.disabled=!0,D.textContent=`${H} 秒后重发`),e.querySelector("#au-iv_seccode")?.focus({preventScroll:!0})}catch(pe){if(o||j!==F||_t(se)!==k)return;D&&(D.disabled=!1,D.textContent=xe?"重新获取":"获取验证码"),V=pe instanceof Error?pe.message:"暂时无法发送验证码，请稍后再试。",st()}}function ka(){if(E)return{title:"核验链接 ｜ PACOM Station",bodyHtml:`
          <div class="au-loading-state" role="status" aria-live="polite">
            <span class="au-spinner au-spinner--muted" aria-hidden="true"></span>
            <span>正在核验链接…</span>
          </div>
        `};if(T&&T.status==="accepted"){const Fe=T.kind==="owner",Ye=Fe?"机构已完成开通":"邀请已被接受",Re=c?`该${Fe?"开通":"邀请"}链接已完成激活，你可以直接进入工作区访问<b>${a(T.organizationName)}</b>。`:`该${Fe?"开通":"邀请"}链接已完成激活，你可以直接登录访问<b>${a(T.organizationName)}</b>。`;return{title:`${Ye} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${Ye}</h1>
          <p class="au-lead">${Re}</p>
          <button type="button" class="au-secondary" data-act="${c?"iv-back-ws":"back-login"}"><span>${c?"进入工作区":"前往登录"}</span></button>
        `}}if(Y||!T||T.status!=="pending"){const Fe=T?.kind==="owner",Ye=T?.organizationName?a(T.organizationName):"",Re=T?.inviterName?a(T.inviterName):"机构管理员";let je="邀请链接已失效",ft="此链接无效或已过期，请联系邀请人或机构管理员重新发送。";return Y?ft=a(Y):T?.status==="expired"?(je=Fe?"开通链接已过期":"邀请链接已过期",ft=Fe?`开通${Ye?`<b>${Ye}</b>的`:""}链接已过期，请联系支持团队重新发送。`:`加入${Ye?`<b>${Ye}</b>的`:""}邀请链接已过期，请联系${Re}重新发送。`):T?.status==="revoked"&&(je=Fe?"开通链接已撤销":"邀请已撤销",ft=Fe?`开通${Ye?`<b>${Ye}</b>的`:""}链接已被撤销，请联系支持团队重新发送。`:`加入${Ye?`<b>${Ye}</b>的`:""}邀请已被撤销，如需加入请联系${Re}重新发送。`),{title:`${je} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${je}</h1>
          <p class="au-lead">${ft}</p>
          <button type="button" class="au-secondary" data-act="${c?"iv-back-ws":"back-login"}"><span>${c?"返回工作区":"返回登录"}</span></button>
        `}}const S=T,_=S.kind==="owner",k=_?"开通机构":"加入机构",j=S.targetChannel==="phone"?"受邀手机号码":"受邀电子邮箱",D=S.targetChannel==="phone"?ti(S.targetValue):S.targetValue;if(c){if(en(c,S)){const je=_?`<b>${a(S.organizationName)}</b>已审核通过，确认后即以机构管理员身份完成开通。<span class="au-lead-meta">有效期至 ${a(S.expiresAt)}</span>`:`${a(S.inviterName||"机构管理员")}邀请你以${a(S.roleLabel||"成员")}身份加入<b>${a(S.organizationName)}</b>。<span class="au-lead-meta">有效期至 ${a(S.expiresAt)}</span>`;return{title:`${k} ｜ PACOM Station`,bodyHtml:`
            <h1 class="au-h1">${k}</h1>
            <p class="au-lead">${je}</p>
            <div class="au-summary-card">
              <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${a(S.organizationName)}</span></div>
              <div class="au-summary-row"><span class="au-summary-k">授予角色</span><span class="au-summary-v">${a(S.roleLabel||(_?"机构管理员":"成员"))}</span></div>
              <div class="au-summary-row"><span class="au-summary-k">当前账户</span><span class="au-summary-v is-tabular">${a(c.displayName)} ｜ ${a(D)}</span></div>
            </div>
            <div class="au-ferr" id="au-reg-ferr" role="alert" ${V?"":"hidden"}>
              ${Ha}
              <span data-role="ferr-text">${a(V)}</span>
            </div>
            <button type="button" class="au-primary" data-act="iv-confirm-join" ${ke?"disabled":""}>
              ${ke?'<span class="au-spinner" aria-hidden="true"></span><span>正在处理…</span>':`<span>${_?"确认开通":"确认加入"}</span>`}
            </button>
            <div class="au-quiet-action">
              <button type="button" class="au-quiet-btn" data-act="iv-back-ws">返回工作区</button>
            </div>
          `}}const Fe=Wa(S.targetValue),Ye=c.email||(c.phone?ti(c.phone):"");return{title:"请切换至受邀账户 ｜ PACOM Station",bodyHtml:`
          <h1 class="au-h1">请切换至受邀账户</h1>
          <p class="au-lead">${_?`该开通链接面向 <b>${a(Fe)}</b> 开通${a(S.organizationName)}，与当前登录账户不一致。`:`该邀请面向 <b>${a(Fe)}</b> 加入${a(S.organizationName)}，与当前登录账户不一致。`}</p>
          <div class="au-summary-card">
            <div class="au-summary-row"><span class="au-summary-k">当前账户</span><span class="au-summary-v is-tabular">${a(c.displayName)}${Ye?` ｜ ${a(Ye)}`:""}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">受邀账户</span><span class="au-summary-v is-tabular">${a(Fe)}</span></div>
          </div>
          <button type="button" class="au-primary" data-act="iv-switch-account"><span>切换账户登录</span></button>
          <div class="au-quiet-action">
            <button type="button" class="au-quiet-btn" data-act="iv-back-ws">返回工作区</button>
          </div>
        `}}if(S.accountExists){const Fe=_?`<b>${a(S.organizationName)}</b>已审核通过，请先登录已有账户完成开通。<span class="au-lead-meta">有效期至 ${a(S.expiresAt)}</span>`:`${a(S.inviterName||"机构管理员")}邀请你以${a(S.roleLabel||"成员")}身份加入<b>${a(S.organizationName)}</b>，请先登录已有账户完成确认。<span class="au-lead-meta">有效期至 ${a(S.expiresAt)}</span>`;return{title:`${k} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${k}</h1>
          <p class="au-lead">${Fe}</p>
          <div class="au-summary-card">
            <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${a(S.organizationName)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">授予角色</span><span class="au-summary-v">${a(S.roleLabel||(_?"机构管理员":"成员"))}</span></div>
            <div class="au-summary-row">
              <span class="au-summary-k">受邀账户</span>
              <span class="au-summary-v au-summary-v-copy is-tabular">
                <span>${a(D)}</span>
                <span class="au-status-pill au-status-pill--neutral">已注册</span>
              </span>
            </div>
          </div>
          <button type="button" class="au-primary" data-act="iv-go-login"><span>${_?"登录并开通":"登录并加入"}</span></button>
        `}}const pe=_?`<b>${a(S.organizationName)}</b>已审核通过，设置密码后即以机构管理员身份开通。<span class="au-lead-meta">有效期至 ${a(S.expiresAt)}</span>`:`${a(S.inviterName||"机构管理员")}邀请你以${a(S.roleLabel||"成员")}身份加入<b>${a(S.organizationName)}</b>。<span class="au-lead-meta">有效期至 ${a(S.expiresAt)}</span>`,Ee=_?"完成开通":"注册并加入",ze=St(S),qe=_?`
        <div class="au-field">
          <div class="au-lab">
            <span class="au-lab-t">管理员账户</span>
            <span class="au-lab-status">${Js}<span>已核验</span></span>
          </div>
          <div class="au-verified-card">
            <div class="au-verified-row">
              <span class="au-verified-k">${S.targetChannel==="phone"?"手机号码":"电子邮箱"}</span>
              <span class="au-verified-v">${a(D)}</span>
            </div>
            ${S.verifiedSecondaryMasked?`
              <div class="au-verified-row">
                <span class="au-verified-k">${S.targetChannel==="phone"?"电子邮箱":"手机号码"}</span>
                <span class="au-verified-v">${a(S.verifiedSecondaryMasked)}</span>
              </div>`:""}
          </div>
        </div>`:`
        <div class="au-field">
          <div class="au-lab">
            <span class="au-lab-t">${j}</span>
            <span class="au-lab-status">${Js}<span>已核验</span></span>
          </div>
          <div class="au-locked-card">
            <span class="au-locked-val">${a(D)}</span>
          </div>
        </div>`,Be=ze?(()=>{const Fe=ze==="phone",Ye=Fe?"手机号码":"电子邮箱",Re=Fe?"用于新设备登录、敏感操作与重置密码时的身份验证。":"机构管理员须绑定电子邮箱，用于接收订单、续费与安全通知。",je=Fe?"短信验证码":"邮件验证码",ft=Fe?"请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。":"请确认电子邮箱无误并检查垃圾邮件箱；如仍未收到，可点击页脚「联系我们」获取协助。";return`
            <div class="au-field ${b.iv_sec?"bad":""}" data-f="iv_sec">
              <div class="au-lab">
                <span class="au-lab-group">
                  <label for="au-iv_sec">${Ye}</label>
                  ${_n("au-iv-sec-info",`${Ye}说明`,[Re])}
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_sec" name="iv_sec" class="au-in has-code-btn" type="${Fe?"tel":"email"}" inputmode="${Fe?"tel":"email"}" autocomplete="${Fe?"tel":"email"}" autocapitalize="none" autocorrect="off" spellcheck="false" value="${a(se)}" aria-invalid="${b.iv_sec?"true":"false"}" />
                <button type="button" class="au-suffix au-getcode" data-act="iv-send-sec" ${H>0?"disabled":""}>
                  ${H>0?`${H} 秒后重发`:xe?"重新获取":"获取验证码"}
                </button>
              </div>
              <p class="au-err" id="au-iv_sec-err" aria-live="polite">${a(b.iv_sec??"")}</p>
              <p class="au-hint" id="au-iv_sec-hint" role="status" aria-live="polite">${xe?`验证码已发送至 ${a(xe)}`:""}</p>
            </div>

            <div class="au-field ${b.iv_seccode?"bad":""}" data-f="iv_seccode">
              <div class="au-lab">
                <label for="au-iv_seccode">${je}</label>
                <span data-role="iv-novcode-wrap" ${xe?"":"hidden"}>
                  <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-iv-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-iv-novcode-pop"><span>收不到验证码？</span></button>
                  <span id="au-iv-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
                    <span class="ws-info-text">${ft}</span>
                  </span>
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_seccode" name="iv_seccode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${a(Se)}" aria-invalid="${b.iv_seccode?"true":"false"}" />
              </div>
              <p class="au-err" id="au-iv_seccode-err" aria-live="polite">${a(b.iv_seccode??"")}</p>
            </div>
          `})():"";return{title:`${k} ｜ PACOM Station`,bodyHtml:`
        <h1 class="au-h1">${k}</h1>
        <p class="au-lead">${pe}</p>
        <form class="au-reg-form" data-reg-form="invite" novalidate>
          <fieldset ${ke?"disabled":""}>
            ${qe}

            <div class="au-field ${b.iv_name?"bad":""}" data-f="iv_name">
              <div class="au-lab"><label for="au-iv_name">姓名</label></div>
              <div class="au-ctl">
                <input id="au-iv_name" name="iv_name" class="au-in" type="text" autocomplete="name" value="${a(ne)}" aria-invalid="${b.iv_name?"true":"false"}" />
              </div>
              <p class="au-err" id="au-iv_name-err" aria-live="polite">${a(b.iv_name??"")}</p>
            </div>

            ${Be}

            <div class="au-field ${b.iv_pwd?"bad":""}" data-f="iv_pwd">
              <div class="au-lab">
                <span class="au-lab-group">
                  <label for="au-iv_pwd">设置密码</label>
                  ${_n("au-iv-pwd-info","设置密码说明",ws)}
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_pwd" name="iv_pwd" class="au-in has-suffix" type="${ue?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${a(te)}" aria-invalid="${b.iv_pwd?"true":"false"}" />
                <button type="button" class="au-suffix au-eye" data-act="iv-toggle-eye" aria-controls="au-iv_pwd" aria-label="${ue?"隐藏密码":"显示密码"}">
                  ${ue?Ga:Za}
                </button>
              </div>
              <p class="au-err" id="au-iv_pwd-err" aria-live="polite">${a(b.iv_pwd??"")}</p>
            </div>

            ${Ut("au-iv_consent","iv_consent",me,"iv_consent")}

            <div class="au-ferr" id="au-reg-ferr" role="alert" ${V?"":"hidden"}>
              ${Ha}
              <span data-role="ferr-text">${a(V)}</span>
            </div>

            <button type="submit" class="au-primary" ${ke?"disabled":""}>
              ${ke?`<span class="au-spinner" aria-hidden="true"></span><span>${_?"正在开通…":"正在提交…"}</span>`:`<span>${Ee}</span>`}
            </button>
          </fieldset>
        </form>
      `}}function W(){O.bind(e),e.querySelector('[data-act="iv-back-ws"]')?.addEventListener("click",()=>{nt(),n.onBackToWorkspace?n.onBackToWorkspace():n.onBackToLogin()}),e.querySelector('[data-act="iv-go-login"]')?.addEventListener("click",()=>{if(!T)return;const Be=`#invite?token=${encodeURIComponent(T.token)}`,Fe=T.kind==="owner"?`登录后即可开通${T.organizationName}`:`登录后即可加入${T.organizationName}`;nt(),n.onGoLoginForInvite?n.onGoLoginForInvite(T.targetValue,Fe,Be):n.onBackToLogin()}),e.querySelector('[data-act="iv-switch-account"]')?.addEventListener("click",()=>{if(!T)return;const Be=`#invite?token=${encodeURIComponent(T.token)}`,Ye=`请使用 ${Wa(T.targetValue)} 登录以${T.kind==="owner"?"开通机构":"接受邀请"}`;nt(),n.onSwitchAccountForInvite?n.onSwitchAccountForInvite(Be,Ye):n.onBackToLogin()}),e.querySelector('[data-act="iv-confirm-join"]')?.addEventListener("click",async()=>{if(!(ke||!T)){ke=!0,V="",ie();try{const Be=await t.acceptInvitation({token:T.token});if(o)return;nt(),n.onAuthenticated(Be)}catch(Be){if(o)return;ke=!1,V=Be instanceof Error?Be.message:"暂时无法确认加入，请稍后再试。",ie()}}});const S=e.querySelector('form[data-reg-form="invite"]');if(!S||!T)return;const _=e.querySelector("#au-iv_name"),k=e.querySelector("#au-iv_sec"),j=e.querySelector("#au-iv_seccode"),D=e.querySelector("#au-iv_pwd"),pe=e.querySelector("#au-iv_consent"),Ee=T.kind==="owner",ze=Ee?"完成开通":"注册并加入",qe=St(T);_?.addEventListener("input",()=>{ne=_.value,(b.iv_name||V)&&(delete b.iv_name,V="",Ue("iv_name"),st())}),k?.addEventListener("input",()=>{if(se=k.value,F+=1,xe||H>0){xe="",N();const Be=e.querySelector("#au-iv_sec-hint");Be&&(Be.textContent="");const Fe=e.querySelector('[data-role="iv-novcode-wrap"]');Fe&&(Fe.hidden=!0),O.close(!1);const Ye=e.querySelector('[data-act="iv-send-sec"]');Ye&&(Ye.disabled=!1,Ye.textContent="获取验证码")}(b.iv_sec||V)&&(delete b.iv_sec,V="",Ue("iv_sec"),st())}),j?.addEventListener("input",()=>{Se=j.value.replace(/\D/g,"").slice(0,6),j.value=Se,(b.iv_seccode||V)&&(delete b.iv_seccode,V="",Ue("iv_seccode"),st())}),D?.addEventListener("input",()=>{te=D.value,(b.iv_pwd||V)&&(delete b.iv_pwd,V="",Ue("iv_pwd"),st())}),pe?.addEventListener("change",()=>{me=pe.checked,me&&b.iv_consent&&(delete b.iv_consent,Ue("iv_consent"))}),e.querySelector('[data-act="iv-send-sec"]')?.addEventListener("click",Be=>{if(!qe)return;const Fe=qe==="phone"?Va(se):zn(se)?"":"请输入有效的电子邮箱";if(Fe){b.iv_sec=Fe,Ue("iv_sec"),k?.focus({preventScroll:!0});return}if(!me){u=()=>{me=!0,pe&&(pe.checked=!0),delete b.iv_consent,Ue("iv_consent"),Da(qe)},Nt("consent_ask",Be.currentTarget);return}Da(qe)}),e.querySelector('[data-act="iv-toggle-eye"]')?.addEventListener("click",Be=>{ue=!ue;const Fe=Be.currentTarget;if(D){const Ye=D.selectionStart,Re=D.selectionEnd;D.type=ue?"text":"password",D.focus({preventScroll:!0}),Ye!==null&&Re!==null&&D.setSelectionRange(Ye,Re)}Fe.setAttribute("aria-label",ue?"隐藏密码":"显示密码"),Fe.innerHTML=ue?Ga:Za}),S.addEventListener("submit",async Be=>{if(Be.preventDefault(),ke||!T)return;if(b={},V="",ne.trim()?Ia(ne.trim())>An&&(b.iv_name=`姓名不超过 ${An} 个字`):b.iv_name="请输入姓名",qe){const Re=qe==="phone"?Va(se):zn(se)?"":"请输入有效的电子邮箱";Re&&(b.iv_sec=Re),/^\d{6}$/.test(Se.trim())||(b.iv_seccode=qe==="phone"?"请输入 6 位短信验证码":"请输入 6 位邮件验证码")}const Fe=Ss(te);Fe&&(b.iv_pwd=Fe),me||(b.iv_consent="请阅读并同意隐私政策和使用条款");const Ye=qe?["iv_name","iv_sec","iv_seccode","iv_pwd","iv_consent"]:["iv_name","iv_pwd","iv_consent"];for(const Re of Ye)Ue(Re);if(st(),Object.keys(b).length>0){const Re=Object.keys(b)[0];e.querySelector(`#au-${Re}`)?.focus({preventScroll:!0});return}ke=!0,xt(Ee?"正在开通…":"正在提交…",ze);try{const Re=await t.acceptInvitation({token:T.token,displayName:ne.trim(),password:te,consentAcceptedAt:new Date().toISOString(),...qe?{secondaryContact:_t(se),secondaryVerificationCode:Se.trim()}:{}});if(o)return;nt(),n.onAuthenticated(Re)}catch(Re){if(o)return;ke=!1,V=Re instanceof Error?Re.message:"暂时无法完成激活，请稍后再试。",xt(Ee?"正在开通…":"正在提交…",ze),st()}})}function ie(){C?.(),C=null,O.close(!1);let S="";if(f||p){const _=Ht();document.title=_.title,S=_.bodyHtml}else if(I){const _=ka();document.title=_.title,S=_.bodyHtml}else document.title="注册 ｜ PACOM Station",S=`
        <h1 class="au-h1">注册</h1>
        <div class="au-mode-seg" role="tablist" aria-label="注册方式" data-role="reg-seg">
          <span class="au-mode-indicator" aria-hidden="true"></span>
          <button type="button" role="tab" aria-selected="${s==="join"}" tabindex="${s==="join"?"0":"-1"}" class="au-mode-tab" data-act="switch-reg-tab" data-tab="join">加入已有机构</button>
          <button type="button" role="tab" aria-selected="${s==="apply"}" tabindex="${s==="apply"?"0":"-1"}" class="au-mode-tab" data-act="switch-reg-tab" data-tab="apply">申请开通机构</button>
        </div>
        <div data-role="reg-body-host"></div>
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
            <main class="au-group">
              <div class="au-logo">${Hi}</div>
              ${S}
            </main>
          </div>
          ${Gi()}
        </section>
        <aside class="au-art" aria-hidden="true">
          <div class="au-art-frame">
            <img src="./media/auth-hero.webp" alt="" />
          </div>
        </aside>
      </div>
      <div data-role="modal-host"></div>
    `,e.querySelectorAll('[data-act="back-login"]').forEach(_=>{_.addEventListener("click",()=>{nt(),n.onBackToLogin()})}),e.querySelectorAll('[data-act="open-contact"]').forEach(_=>{_.addEventListener("click",k=>{Nt("contact",k.currentTarget)})}),e.querySelector('[data-act="ask-withdraw"]')?.addEventListener("click",_=>{!f||!t.withdrawJoinApplication||g||Nt("withdraw_confirm",_.currentTarget)}),e.querySelectorAll('[data-act="copy-receipt"]').forEach(_=>{_.addEventListener("click",()=>{const k=_.dataset.copyVal??"";k&&(navigator.clipboard?.writeText&&navigator.clipboard.writeText(k).catch(()=>{}),_.classList.add("is-copied"),_.setAttribute("aria-label","已复制申请单号"),_.innerHTML=Wi,Ie!==null&&window.clearTimeout(Ie),Ie=window.setTimeout(()=>{Ie=null,_.classList.remove("is-copied"),_.setAttribute("aria-label","复制申请单号"),_.innerHTML=oo},1800))})}),!f&&!p&&!I?(e.querySelectorAll('[data-act="switch-reg-tab"]').forEach(_=>{_.addEventListener("click",()=>{const k=_.dataset.tab;k&&Ft(k,!1)}),_.addEventListener("keydown",k=>{const j=Aa.indexOf(s);k.key==="ArrowRight"?(k.preventDefault(),Ft(Aa[(j+1)%Aa.length],!0)):k.key==="ArrowLeft"?(k.preventDefault(),Ft(Aa[(j-1+Aa.length)%Aa.length],!0)):k.key==="Home"?(k.preventDefault(),Ft(Aa[0],!0)):k.key==="End"&&(k.preventDefault(),Ft(Aa[Aa.length-1],!0))})}),Kt(),P(!1),document.fonts?.ready.then(()=>{o||P(!1)})):I&&!E&&W(),C=Ji(e)}ie(),I&&v&&!f&&!p?(async()=>{try{const S=await t.getInvitationPreview(v);if(o)return;if(T=S,ne=S.prefillName??"",E=!1,ie(),!c&&S.status==="pending"&&!S.accountExists){const _=St(S),k=ne.trim()?_?"#au-iv_sec":"#au-iv_pwd":"#au-iv_name";e.querySelector(k)?.focus({preventScroll:!0})}}catch(S){if(o)return;E=!1,Y=S instanceof Error?S.message:"暂时无法读取邀请信息，请稍后再试。",ie()}})():!I&&!f&&!p&&he.replace(/\D/g,"").length===9&&(Tt(he),e.querySelector("#au-jn_name")?.focus({preventScroll:!0}))}function Bc(e){const t=e.replace(/^#\/?/,"").split("?")[0]??"";return t==="login"||t==="register"||t==="join"||t==="apply"||t==="invite"}function Rc(e){const t=e.replace(/^#\/?/,""),[n="",o=""]=t.split("?"),s=new URLSearchParams(o);if(n==="invite")return{kind:"invite",inviteToken:(s.get("token")??"").trim()};if(n==="register"||n==="join"||n==="apply"){const r=s.get("tab");return{kind:"register",initialMode:n==="apply"||r==="apply"?"apply":"join",prefillCode:s.get("code")??void 0}}return{kind:"login"}}export{Fa as a,Mc as b,Fc as c,zc as d,Dc as e,_c as f,De as g,Oa as h,Bc as i,Ws as j,Tc as m,Rc as p,Fi as r,Ya as s,Ac as u,Zt as w};
