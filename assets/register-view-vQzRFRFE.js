import{e as Ys,R as xo,n as bn,d as Tn,h as Nl,B as Ot,f as Ul,M as no,z as Vl,a as ws,g as Hl}from"./contracts-C5-AyxBQ.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const l of i.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&o(l)}).observe(document,{childList:!0,subtree:!0});function n(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function o(s){if(s.ep)return;s.ep=!0;const i=n(s);fetch(s.href,i)}})();let Ss;function Tc(e){Ss=e}const Gt={get persistent(){return Ss?.persistent??globalThis.localStorage},get tab(){return Ss?.tab??globalThis.sessionStorage}};function Ba(e,t,n){const o=e.floors.find(i=>i.id===n),s=o&&e.buildings.find(i=>i.id===o.buildingId);return!!s&&!t.allowedZoneIds?.length&&t.allowedFloorIds.includes(n)&&t.allowedBuildingIds.includes(s.id)&&t.allowedProjectIds.includes(s.projectId)}function Pi(e){const t=e.filter(n=>n.hardwareBinding).length;return t?`仍有 ${e.length} 台登记设备，其中 ${t} 台已绑定。请先解绑，再移除登记设备。`:e.length?`仍有 ${e.length} 台登记设备，移除设备后可删除。`:""}function ra(e){const t=typeof e=="object"&&e!==null&&"status"in e?e.status:void 0,n=typeof e=="object"&&e!==null&&"code"in e?String(e.code??""):"",o=e instanceof Error?e.message:String(e),s=o.replace(/^\s*(?:400|401|403|404|409|500)\s+[A-Z_]+:\s*/i,"").trim()||o;return typeof t=="number"?{status:t===403?"forbidden":"error",detail:s}:{status:n.toUpperCase()==="FORBIDDEN"||/^403\b|\bFORBIDDEN\b|无权/i.test(o)?"forbidden":"error",detail:s}}function ya(e,t,n){const o=n.allowedZoneIds?.length?new Set(n.allowedZoneIds):null;return e.filter(s=>!(s.floorId!==t||o&&(!s.logicalZoneId||!o.has(s.logicalZoneId))))}function Ms(e,t,n,o,s){if(!t.allowedFloorIds.includes(e))return{alarms:[],orders:[]};const i=!!t.allowedZoneIds?.length,l=new Set(ya(n,e,t).map(f=>f.id)),v=o.filter(f=>f.floorId===e&&(!i||l.has(f.deviceId))),h=new Set(v.map(f=>f.id));return{alarms:v,orders:s.filter(f=>f.floorId===e&&(!i||(f.deviceId?l.has(f.deviceId):!!(f.alarmId&&h.has(f.alarmId)))))}}function Aa(e,t){const n=e.projects.filter(f=>t.allowedProjectIds.includes(f.id)),o=new Set(n.map(f=>f.id)),s=e.buildings.filter(f=>o.has(f.projectId)&&t.allowedBuildingIds.includes(f.id)),i=new Set(s.map(f=>f.id)),l=e.floors.filter(f=>i.has(f.buildingId)&&t.allowedFloorIds.includes(f.id)),v=new Set(l.map(f=>f.id)),h=e.zones.filter(f=>v.has(f.floorId)&&(!t.allowedZoneIds?.length||t.allowedZoneIds.includes(f.id)));return{projects:n,buildings:s,floors:l,zones:h}}function a(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}const Wl={"building-2":'<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>',"chart-column":'<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',"triangle-alert":'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',sparkles:'<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/>',"settings-2":'<path d="M20 7h-9"/><path d="M14 17H5"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/>',network:'<rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',"chevrons-up-down":'<path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',"chevron-left":'<path d="m15 18-6-6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',plus:'<path d="M5 12h14"/><path d="M12 5v14"/>',minus:'<path d="M5 12h14"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',"refresh-cw":'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',"arrow-left":'<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',star:'<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',check:'<path d="M20 6 9 17l-5-5"/>',menu:'<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',settings:'<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',"log-out":'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>',"panel-left":'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/>',"layout-dashboard":'<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',layers:'<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',"map-pin":'<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',list:'<path d="M3 12h.01"/><path d="M3 18h.01"/><path d="M3 6h.01"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M8 6h13"/>',"folder-kanban":'<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/><path d="M8 10v4"/><path d="M12 10v2"/><path d="M16 10v6"/>',waypoints:'<circle cx="12" cy="4.5" r="2.5"/><path d="m10.2 6.3-3.9 3.9"/><circle cx="4.5" cy="12" r="2.5"/><path d="M7 12h10"/><circle cx="19.5" cy="12" r="2.5"/><path d="m13.8 17.7 3.9-3.9"/><circle cx="12" cy="19.5" r="2.5"/>',plug:'<path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/>',calendar:'<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',zap:'<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',"shield-check":'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',"key-round":'<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',"more-horizontal":'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',pencil:'<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',"trash-2":'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>',upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',"clipboard-check":'<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>'};function Zl(e){return e>=20?"1.5":e>=16?"1.75":e>=14?"2":"2.25"}function Fe(e,t=16,n=""){const o=Zl(t);return`<svg${n?` class="${n}"`:""} width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${o}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;">${Wl[e]}</svg>`}const Zo="pacom.web.spaceScope.v1";function Gl(){try{if(Gt.tab){const e=Gt.tab.getItem(Zo);if(e){const t=JSON.parse(e);if(t&&typeof t=="object"&&"level"in t)return t}}}catch{}return{level:"all-projects"}}let No;function Ka(){return No??=Gl()}function Za(e){No=e;try{Gt.tab&&Gt.tab.setItem(Zo,JSON.stringify(e))}catch{}return No}function Kl(){try{return!!Gt.tab.getItem(Zo)}catch{return!1}}function Xs(){No={level:"all-projects"};try{Gt.tab&&Gt.tab.removeItem(Zo)}catch{}}function Js(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面"))return 999;const n=t.match(/(-?\d+)/);if(!n)return 0;const o=Number(n[1]);return t.startsWith("B")?-Math.abs(o):o}function Oi(e){if(e==="all")return{level:"all-projects"};const t=e.split(":");return t[0]==="project"&&t[1]?{level:"project",projectId:t[1]}:t[0]==="building"&&t[1]&&t[2]?{level:"building",projectId:t[1],buildingId:t[2]}:t[0]==="floor"&&t[1]&&t[2]&&t[3]?{level:"floor",projectId:t[1],buildingId:t[2],floorId:t[3]}:{level:"all-projects"}}function _n(e){switch(e.level){case"all-projects":return"all";case"project":return"project:"+e.projectId;case"building":return["building",e.projectId,e.buildingId].join(":");case"floor":return["floor",e.projectId,e.buildingId,e.floorId].join(":")}}function Yl(e){const t=Aa(e.tree,e.session.scope),n=e.maxGranularity??"floor",o=t.projects.map(g=>({key:"project:"+g.id,names:[g.name],level:"project"})),s=new Map(t.projects.map(g=>[g.id,g.name])),i=new Map(t.buildings.map(g=>[g.id,{key:["building",g.projectId,g.id].join(":"),names:[s.get(g.projectId),g.name],parent:"project:"+g.projectId,level:"building"}])),l=new Set(e.alarmFloorIds),v=n==="floor"?[...t.floors].sort((g,C)=>Js(C.name)-Js(g.name)).map(g=>{const C=i.get(g.buildingId);return{key:"floor:"+C.key.slice(9)+":"+g.id,names:[...C.names,g.name],parent:C.key,level:"floor",alarm:l.has(g.id)}}):[],h={key:"all",level:"all",names:["全部项目"]},f=[h,...o,...n==="project"?[]:i.values(),...v],p=new Map(f.map(g=>[g.key,g])),u=e.scope??Ka();let y=_n(u);return n==="project"&&u.level!=="all-projects"&&(y="project:"+u.projectId),n==="building"&&u.level==="floor"&&(y=["building",u.projectId,u.buildingId].join(":")),{choices:f,byKey:p,selected:p.get(y)??h,granularity:n,projectCount:o.length}}function Xl(e){const t=e.selected,n=t.parent?e.byKey.get(t.parent):void 0,o=t.level==="project"?t.key:t.level==="building"?t.parent:n?.parent,s=t.level==="building"?t.key:t.level==="floor"?t.parent:"";return{project:o||e.choices.find(i=>i.level==="project")?.key||"",building:s||e.choices.find(i=>i.level==="building"&&i.parent===(o||e.choices[1]?.key))?.key||"",column:t.level==="all"?"project":t.level,query:""}}function Ni(e,t){const{choices:n,selected:o,granularity:s,byKey:i}=e;function l(g,C=!1,m=g.names.at(-1),k=""){const c=g.key===o.key&&!C,L=C&&(t.building===g.key||t.project===g.key);return`<button type="button" class="pacom-space-pop-item${c?" is-active":""}" ${C?"data-space-browse":"data-global-space-pick"}="${a(g.key)}"
      ${C?'aria-label="'+a("浏览"+m+"下级空间")+'"':'aria-current="'+c+'"'} ${L?'data-preview="true"':""}>
      <span class="pacom-space-choice-copy"><span>${a(m)}${g.alarm?'<i class="pacom-elev-dot" aria-label="有告警"></i>':""}</span>${k?"<small>"+a(k)+"</small>":""}</span>
      ${c?Fe("check",16):C?Fe("chevron-right",16):""}</button>`}const v=g=>g.normalize("NFKC").toLowerCase().trim(),h=v(t.query).split(/[\s/|｜]+/u).filter(Boolean);if(h.length){const g=n.filter(m=>h.every(k=>v(m.names.join(" ")).includes(k))),C=m=>h.includes(v(m.names.at(-1)))?0:1;return g.sort((m,k)=>C(m)-C(k)),`<div class="pacom-space-pop-col" data-search-results><span class="pacom-space-pop-label" role="status">${g.length?g.length+" 个结果":s==="project"?"未找到匹配项目":"未找到匹配空间"}</span>
      ${g.map(m=>l(m,!1,m.names.at(-1),m.names.slice(0,-1).join(" / "))).join("")}
      ${g.length?"":'<button type="button" class="pacom-btn" data-clear-space-search>清除搜索</button>'}</div>`}function f(g,C,m,k){return`<div class="pacom-space-pop-col" data-space-column="${g}" ${t.column===g?"data-shown":""}>
      ${k?`<button type="button" class="pacom-space-back" data-space-back="${k}" aria-label="返回上一级">${Fe("chevron-left",14)} 返回</button>`:""}
      <span class="pacom-space-pop-label">${a(C)}</span>${m}</div>`}const p=n[0],u=[f("project","项目",l(p)+n.filter(g=>g.level==="project").map(g=>l(g,s!=="project")).join(""))],y=i.get(t.project);if(y&&s!=="project"){const g=n.filter(m=>m.level==="building"&&m.parent===y.key);u.push(f("building",y.names[0]+" / 楼宇",l(y,!1,"选择整个项目")+g.map(m=>l(m,s==="floor")).join(""),"project"));const C=i.get(t.building);s==="floor"&&C?.parent===y.key&&u.push(f("floor",C.names.at(-1)+" / 楼层",l(C,!1,"选择整栋")+n.filter(m=>m.parent===C.key).map(m=>l(m)).join(""),"building"))}return u.join("")}function Jl(e,t,n){if(!t.projectCount)return"";const o=t.selected.names,s=o.join(" / "),i=o.map((v,h)=>h<o.length-1?`<span class="pacom-path-muted">${a(v)}</span>`:a(v)).join(" ｜ "),l=t.granularity==="project"?"搜索项目":t.granularity==="building"?"搜索项目或楼宇":"搜索项目、楼宇或楼层";return`${e.placement==="content"?"":'<span class="pacom-title-slash" aria-hidden="true">/</span>'}
    <div class="pacom-path-wrap" data-role="global-space-wrap">
      <button type="button" class="pacom-path-trigger" data-global-space-toggle="1" aria-expanded="${e.isOpen}" aria-haspopup="dialog" aria-label="查看范围，${a(s)}" title="${a(s)}">
        <span>${i}</span>${Fe("chevron-down",16)}</button>
      ${e.isOpen?`<div popover="manual" class="pacom-space-popover pacom-path-popover" role="dialog" aria-label="${t.granularity==="project"?"切换项目":"切换空间"}" data-role="global-space-pop">
        <div class="pacom-space-pop-head">${Fe("search",16)}<input name="globalSpaceSearch" autocomplete="off" data-global-space-search aria-label="${l}" placeholder="${l}" value="${a(n.query)}">
          <button type="button" class="pacom-space-close" data-close-space aria-label="关闭">${Fe("x",16)}</button></div>
        <div class="pacom-space-pop-cols">${Ni(t,n)}</div></div>`:""}
    </div>`}function Rn(){let e,t,n=!1,o=!1,s,i="",l;const v=new Map;let h,f=!1,p;return{deferWhileComposing(u){return!f||!s?.isConnected?!1:(p=u,!0)},render(u){h?.abort(),f=!1,p=void 0;const y=typeof document>"u"?null:document.activeElement,g=n&&u.isOpen?s:void 0;if(v.clear(),g?.querySelectorAll(".pacom-space-pop-col").forEach(C=>v.set(C.dataset.spaceColumn??"results",C.scrollTop)),i="",y&&g?.contains(y)){const C=["data-global-space-pick","data-space-browse","data-space-back","data-close-space","data-clear-space-search","data-global-space-search"].find(m=>y.hasAttribute(m));i=C?"["+C+'="'+CSS.escape(y.getAttribute(C)??"")+'"]':"[data-global-space-search]"}return s=void 0,l=n&&u.isOpen&&typeof HTMLInputElement<"u"&&y instanceof HTMLInputElement&&y.hasAttribute("data-global-space-search")?[y.selectionStart??0,y.selectionEnd??0]:void 0,e=Yl(u),(!n||!u.isOpen)&&(t=Xl(e)),n=u.isOpen,Jl(u,e,t)},bind(u,y){const g=u.querySelector("button.pacom-path-trigger");o&&g&&(g.focus({preventScroll:!0}),o=!1),g?.addEventListener("click",ce=>{ce.stopPropagation(),y.onToggle()});function C(ce){const be=ce.dataset.globalSpacePick;!be||!e?.byKey.has(be)||(o=n,n=!1,y.onPick(Za(Oi(be))))}function m(ce){ce.querySelectorAll("[data-global-space-pick]").forEach(be=>{be.addEventListener("click",Le=>{Le.stopPropagation(),C(be)})})}if(m(u),!n||!g)return;const k=u.querySelector('[data-role="global-space-pop"]'),c=k?.querySelector("[data-global-space-search]"),L=k?.querySelector(".pacom-space-pop-cols");if(!k||!c||!L)return;s=k,h=new AbortController;const{signal:_}=h;function ee(){f=!1;const ce=p;p=void 0,ce&&queueMicrotask(()=>{u.isConnected&&ce()})}function te(ce=!1){_.aborted||(h?.abort(),n=!1,s=void 0,y.onDismiss(),ee(),k.remove(),g.setAttribute("aria-expanded","false"),ce&&g.focus({preventScroll:!0}))}function pe(){const ce=g.getBoundingClientRect(),be=window.visualViewport,Le=be?.width??innerWidth,Me=be?.height??innerHeight,xe=be?.offsetLeft??0,D=be?.offsetTop??0;if(ce.bottom<=D||ce.top>=D+Me||ce.right<=xe||ce.left>=xe+Le){te();return}const R=Math.min(Le-16,e.granularity==="floor"?640:e.granularity==="building"?480:Math.max(280,ce.width)),B=D+Me-ce.bottom-14,X=ce.top-D-14,ve=B<220&&X>B,Te=Math.max(0,ve?X:B);k.toggleAttribute("data-narrow",R<520),k.style.width=R+"px",k.style.maxHeight=Te+"px",k.style.left=Math.max(xe+8,Math.min(ce.left,xe+Le-R-8))+"px",k.style.top=(ve?ce.top-6-k.offsetHeight:ce.bottom+6)+"px"}function Se(ce=!1){L.innerHTML=Ni(e,t),m(L),pe(),ce&&L.querySelector("[data-shown] .pacom-space-pop-item")?.focus()}k.showPopover?.(),pe();const we=L.querySelector("[aria-current=true]"),W=we?.closest(".pacom-space-pop-col");!v.size&&we&&W&&we.getClientRects().length&&(W.scrollTop+=Math.max(0,we.getBoundingClientRect().bottom-W.getBoundingClientRect().bottom)),L.querySelectorAll(".pacom-space-pop-col").forEach(ce=>{const be=v.get(ce.dataset.spaceColumn??"results");be!==void 0&&(ce.scrollTop=be)}),i&&(k.querySelector(i)??c).focus({preventScroll:!0}),l&&c.setSelectionRange(...l);function re(){!f&&t.query!==c.value&&(t.query=c.value,Se())}c.addEventListener("compositionstart",()=>{f=!0}),c.addEventListener("compositionend",()=>{ee(),re()}),c.addEventListener("input",re),k.addEventListener("click",ce=>{ce.stopPropagation();const be=ce.target.closest("button");if(!be)return;if(be.hasAttribute("data-close-space"))return te(!0);if(be.hasAttribute("data-clear-space-search")){c.value=t.query="",Se(),c.focus();return}const Le=be.dataset.spaceBack;if(Le==="project"||Le==="building"){t.column=Le,Se(!0);return}const Me=e.byKey.get(be.dataset.spaceBrowse??"");if(Me?.level==="project")t.project=Me.key,t.building=e.choices.find(xe=>xe.parent===Me.key)?.key??"",t.column="building";else if(Me?.level==="building")t.building=Me.key,t.column="floor";else return;Se(!0)}),k.addEventListener("keydown",ce=>{if(ce.isComposing||ce.keyCode===229)return;if(ce.key==="Escape"){ce.preventDefault(),ce.stopPropagation(),te(!0);return}if(!["ArrowDown","ArrowUp","Home","End"].includes(ce.key)||ce.target===c&&["Home","End"].includes(ce.key))return;const Le=[...(ce.target.closest(".pacom-space-pop-col")??L).querySelectorAll(".pacom-space-pop-item")].filter(R=>R.getClientRects().length);if(!Le.length)return;ce.preventDefault();const Me=Le.indexOf(document.activeElement),xe=Le.length-1,D=ce.key==="Home"?0:ce.key==="End"?xe:ce.key==="ArrowDown"?Math.min(xe,Me+1):Me<0?xe:Math.max(0,Me-1);Le[D]?.focus()});const F=ce=>{ce.target instanceof Node&&!k.contains(ce.target)&&!g.contains(ce.target)&&te()};document.addEventListener("focusin",F,{signal:_}),document.addEventListener("pointerdown",F,{capture:!0,signal:_}),window.addEventListener("resize",pe,{signal:_}),window.visualViewport?.addEventListener("resize",pe,{signal:_}),window.visualViewport?.addEventListener("scroll",pe,{signal:_}),document.addEventListener("scroll",ce=>{k.contains(ce.target)||pe()},{capture:!0,signal:_});const ae=new IntersectionObserver(ce=>{ce.some(be=>!be.isIntersecting)&&te()});ae.observe(g);const fe=new MutationObserver(()=>{k.isConnected||h?.abort()});fe.observe(u.ownerDocument.body,{childList:!0,subtree:!0}),_.addEventListener("abort",()=>{fe.disconnect(),ae.disconnect()},{once:!0})}}}function Ql(e){const t=new Map,n=2e3,o=()=>t.clear(),s=(l,v)=>{const h=t.get(l);if(h&&h.expiresAt>Date.now())return h.promise;const f={promise:v(),expiresAt:1/0};return t.set(l,f),f.promise.then(()=>{f.expiresAt=Date.now()+n},()=>{t.get(l)===f&&t.delete(l)}),f.promise};return{adapter:new Proxy(e,{get(l,v,h){if(v==="subscribeFloorEvents")return(p,u,y,g)=>l.subscribeFloorEvents(p,C=>((C.type==="telemetry.updated"||C.type==="device.connectivity")&&t.delete(`getFloorDevices:${p}`),C.type==="alarm.changed"&&(t.delete(`listAlarms:${p}`),t.delete(`listWorkOrders:${p}`)),u(C)),()=>{t.delete(`getFloorDevices:${p}`),t.delete(`listAlarms:${p}`),t.delete(`listWorkOrders:${p}`),y?.()},g);if(v==="getSpatialTree")return()=>s("getSpatialTree",()=>l.getSpatialTree());if(v==="getFloorDevices")return p=>s(`getFloorDevices:${p}`,()=>l.getFloorDevices(p));if(v==="listAlarms")return p=>s(`listAlarms:${p}`,()=>l.listAlarms(p));if(v==="listWorkOrders")return p=>s(`listWorkOrders:${p}`,()=>l.listWorkOrders(p));const f=Reflect.get(l,v,h);if(typeof f=="function"){const p=String(v),u=p.startsWith("get")||p.startsWith("list")||p.startsWith("subscribe")||p.startsWith("preview");return(...y)=>{u||o();const g=f.apply(l,y);return!u&&g instanceof Promise?g.finally(o):g}}return f}}),clear:o}}const lo=new WeakMap;function Uo(e,t){const n=document.activeElement,o=n&&lo.get(n);return!o||!e.contains(n)?!1:(o.redraw=t,!0)}function Ui(e){const t=lo.get(e);lo.delete(e),t?.redraw&&queueMicrotask(()=>{e.isConnected&&t.redraw?.()})}function er(e){if(e){e.addEventListener("pointerdown",()=>{lo.set(e,{})});for(const t of["pointerup","pointercancel","lostpointercapture","blur"])e.addEventListener(t,()=>{setTimeout(()=>Ui(e),0)})}}function Ca(e,t){if(!e)return;let n=!1,o;const s=i=>{n||i.isComposing||o===e.value||(o=e.value,t(i))};e.addEventListener("compositionstart",()=>{n=!0,lo.set(e,{})}),e.addEventListener("compositionend",i=>{n=!1,Ui(e),s(i)}),e.addEventListener("input",s)}typeof customElements<"u"&&!customElements.get("pacom-workspace-body")&&customElements.define("pacom-workspace-body",class extends HTMLElement{resize;frame=0;wide=[];main;connectedCallback(){const e=this.querySelector("main");if(!e||typeof ResizeObserver>"u")return;this.main=e;const t=[...e.querySelectorAll(".pacom-table-wrap > table.pacom-table")].filter(o=>o.tHead);if(!t.length)return;const n=()=>{this.wide=[];for(const o of t){const s=o.parentElement,i=o.getBoundingClientRect().width>s.clientWidth+.5;if(s.dataset.tableWidth=i?"wide":"fit",i){const l=o.closest(".pacom-subnav-main"),v=l&&getComputedStyle(l).overflowY==="auto"?l:e;this.wide.push({table:o,pane:v})}else o.tHead.style.removeProperty("--table-head-shift")}this.positionHeads()};this.resize=new ResizeObserver(n);for(const o of t)this.resize.observe(o),this.resize.observe(o.parentElement);this.resize.observe(e),n(),e.addEventListener("scroll",this.onScroll,{capture:!0,passive:!0})}positionHeads(){const e=this.main.getBoundingClientRect().top+this.main.clientTop;for(const{table:t,pane:n}of this.wide){const o=t.getBoundingClientRect(),s=t.tHead,i=Math.max(e,n.getBoundingClientRect().top+n.clientTop),l=Math.max(0,Math.min(i-o.top,o.height-s.offsetHeight));s.style.setProperty("--table-head-shift",l+"px")}}onScroll=e=>{this.frame||!this.wide.length||e.target!==this.main&&!this.wide.some(({pane:t})=>t===e.target)||(this.frame=requestAnimationFrame(()=>{this.frame=0,this.positionHeads()}))};disconnectedCallback(){this.resize?.disconnect(),this.main?.removeEventListener("scroll",this.onScroll,!0),cancelAnimationFrame(this.frame)}});const Qs=".pacom-home-directory-body, .pacom-subnav-main, .pacom-subnav-layout .pacom-left-pane > .pacom-list, .pacom-table-wrap";function ei(e){if(e.dataset.scrollPane)return e.dataset.scrollPane;const t=e.querySelector(":scope > table > thead");return t?"table:"+t.textContent?.trim():e.className}function tr(e,t){if(!e||e.dataset.scrollKey!==t)return;const n=e.scrollTop,o=new Map;for(const s of e.querySelectorAll(Qs))(s.scrollLeft||s.scrollTop)&&o.set(ei(s),{top:s.scrollTop,left:s.scrollLeft});return s=>{for(const i of s.querySelectorAll(Qs)){const l=o.get(ei(i));l&&i.scrollTo(l)}s.scrollTop=n}}const ha={home:"首页",analysis:"数据分析",alarms:"告警工单",scenes:"场景",settings:"运行设置",deployment:"系统部署",account:"机构与账户"};function xa(e,t,n){const o=ha[t],s=JSON.stringify(n.scrollContext??[]),i=tr(e.querySelector(`#${t}-content`),s),l=document.activeElement,v=l?.closest('[role="tablist"]'),h=v&&e.contains(v)?{label:v.getAttribute("aria-label"),index:[...v.querySelectorAll(Vi)].indexOf(l)}:void 0,f=l?.closest(".pacom-unified-rail button[aria-current]")&&e.contains(l),p=t==="deployment"?"部署正文":o+"正文";e.innerHTML=`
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
          <main id="${t}-content" class="pacom-workspace-content" tabindex="-1" aria-label="${p}">
            ${n.menu?n.body:`<div class="pacom-page-layout">${n.body}</div>`}
          </main>
        </pacom-workspace-body>
        ${n.dock??""}
      </div>
    </div>
    ${n.dialogs??""}`;const u=e.querySelector(`#${t}-content`);u&&(u.dataset.scrollKey=s,i?.(u)),ar(e,h);const y=e.querySelector(".pacom-unified-rail"),g=y?.querySelector('[aria-current="true"]');y&&g&&(f&&g.focus({preventScroll:!0}),xs(y,g)),e.querySelector(".pacom-header-meta")?.dispatchEvent(new Event("pacom-workspace-header",{bubbles:!0}))}function xs(e,t){if(e.scrollWidth<=e.clientWidth)return;const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();o.left<n.left?e.scrollLeft+=o.left-n.left:o.right>n.right&&(e.scrollLeft+=o.right-n.right)}const Vi='button[role="tab"]:not(:disabled)';function ar(e,t){for(const n of e.querySelectorAll('[role="tablist"]')){const o=[...n.querySelectorAll(Vi)],s=h=>o.forEach(f=>{f.tabIndex=f===h?0:-1}),i=o.find(h=>h.getAttribute("aria-selected")==="true")??o[0],l=t&&t.index>=0&&t.label===n.getAttribute("aria-label"),v=l&&o[t.index]||i;s(v),v&&(l&&v.focus({preventScroll:!0}),xs(n,v)),n.addEventListener("focusout",h=>{(!(h.relatedTarget instanceof Node)||!n.contains(h.relatedTarget))&&s(i)}),n.addEventListener("keydown",h=>{const f=o.indexOf(h.target);if(f<0||h.altKey||h.ctrlKey||h.metaKey)return;let p;switch(h.key){case"ArrowLeft":p=(f+o.length-1)%o.length;break;case"ArrowRight":p=(f+1)%o.length;break;case"Home":p=0;break;case"End":p=o.length-1;break;default:return}h.preventDefault(),s(o[p]);const u=o[p];u&&(u.focus({preventScroll:!0}),xs(n,u))})}}const us=["org_admin","project_admin","operator","space_user"],nr=[{module:"首页与设备控制",org_admin:{text:"机构全范围读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"授权范围读写",tone:"online"},space_user:{text:"授权空间可控",tone:"online"}},{module:"数据分析与报表导出",org_admin:{text:"查看与导出",tone:"online"},project_admin:{text:"查看与导出",tone:"online"},operator:{text:"查看与导出",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"告警工单与运维工单",org_admin:{text:"处置与派单",tone:"online"},project_admin:{text:"处置与派单",tone:"online"},operator:{text:"处置与派单",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"场景与快捷场景",org_admin:{text:"编排与执行",tone:"online"},project_admin:{text:"编排与执行",tone:"online"},operator:{text:"执行与编排",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"运行设置（日历/能耗/保护）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"系统部署（项目/设备/拓扑）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"成员管理与限时提权审批",org_admin:{text:"机构级管理与审批",tone:"accent"},project_admin:{text:"项目内管理与审批",tone:"accent"},operator:{text:"仅查看本人提权",tone:"neutral"},space_user:{text:"不可见",tone:"neutral"}},{module:"安全与操作审计日志（SR 6.1）",org_admin:{text:"只读查阅（防篡改）",tone:"accent"},project_admin:{text:"只读查阅（防篡改）",tone:"accent"},operator:{text:"无权访问",tone:"neutral"},space_user:{text:"无权访问",tone:"neutral"}}];function it(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function ms(e){return e?e.slice(0,16).replace("T"," "):"—"}function ko(e){return e==="deployment"?"系统部署":"运行设置"}async function or(e,t,n,o,s){const i=n.scope.canManageMembers,l=n.scope.canGrantOverride,v=n.scope.canViewAuditLogs,h=l||n.role==="operator",f=n.role!=="space_user";let p="profile";const u=t.mode==="live";let y=[],g=[],C=[],m={state:"loaded"},k={state:"loaded"},c={state:"loaded"};function L(he,ie){const{status:G,detail:Y}=ra(he);return G==="forbidden"?{state:"forbidden",message:`无权查看${ie}（403）`}:{state:"error",message:`${ie}加载失败：${Y}`}}let _="",ee="all",te="all",pe="all",Se=!1,we=!1,W="",re=n.displayName,F=n.role==="org_admin"?"机构负责人":n.role==="project_admin"?"项目负责人":n.role==="operator"?"运行值守工程师":"园区空间用户",ae=u?"":"138-0013-8072",fe="",ce="";const be={profile:{label:"个人资料",icon:"user",subtitle:"管理个人联系信息、查看当前角色与空间授权范围，以及本人正在生效的临时提权。"},members:{label:"成员管理",icon:"users",subtitle:"严格落实唯一账号与独立认证（SR 1.1），按 4 级角色与空间范围维护机构成员。"},roles:{label:"角色权限",icon:"shield-check",subtitle:"遵循 IEC 62443-3-3 与等保 2.0 最小权限原则，写权限与读权限严格隔离。"},overrides:{label:"限时提权",icon:"key-round",subtitle:"按 IEC 62443-3-3 SR 2.1 RE 3 为运营人员授予限时修改权，必须记录审批人与事由，到期自动收回。"},audit:{label:"审计日志",icon:"file-text",subtitle:"按 SR 6.1 仅授权管理员只读访问，防篡改记录所有登录、控制、配置变更与越权拦截事件。"}};async function Le(he){const[ie,G,Y,ue]=await Promise.allSettled([he?t.getSession():Promise.resolve(null),f?t.listOrgMembers():Promise.resolve([]),h?t.listOverrides():Promise.resolve([]),v?t.listAuditLogs():Promise.resolve([])]);G.status==="fulfilled"?(y=G.value,m={state:"loaded"}):(y=[],m=L(G.reason,"成员列表")),Y.status==="fulfilled"?(g=Y.value,k={state:"loaded"}):(g=[],k=L(Y.reason,"限时提权记录")),ue.status==="fulfilled"?(C=ue.value,c={state:"loaded"}):(C=[],c=L(ue.reason,"审计日志")),he&&ie.status==="fulfilled"&&ie.value&&(n=ie.value,o(ie.value))}async function Me(){await Le(!0),J()}await Le(!1);function xe(){const he=["profile"];return f&&he.push("members","roles"),h&&he.push("overrides"),v&&he.push("audit"),`
      <nav class="pacom-unified-rail" aria-label="机构与账户菜单">
          ${he.map(ie=>{const G=be[ie],Y=ie==="overrides"?g.filter(ue=>ue.status==="active").length:0;return`
                <button type="button" class="pacom-unified-item" aria-current="${p===ie}" data-anav="${ie}">
                  ${Fe(G.icon,16)}
                  <span>${G.label}</span>
                  ${Y>0?`<span class="pacom-badge pacom-badge--accent" style="margin-left:auto;">${Y}</span>`:""}
                </button>`}).join("")}
      </nav>
    `}function D(){return p==="members"&&i?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-invite="1">+ 邀请成员</button>':p==="overrides"&&l?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-grant="1">+ 授予限时提权</button>':p==="audit"?'<span class="pacom-badge pacom-badge--neutral">只读防篡改 ｜ SR 6.1</span>':""}function R(){const he=n.scope.activeOverrides.filter(G=>G.status==="active"),ie=n.scope.allowedZoneIds?.length?`授权 ${n.scope.allowedFloorIds.length} 个楼层 ｜ ${n.scope.allowedZoneIds.length} 个指定功能区`:`授权 ${n.scope.allowedProjectIds.length} 个项目 ｜ ${n.scope.allowedBuildingIds.length} 栋楼宇 ｜ ${n.scope.allowedFloorIds.length} 个楼层`;return`
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">个人资料与联系方式</h2>
          <span class="pacom-badge pacom-badge--accent">${it(n.roleLabel)}</span>
        </div>
        ${u?`<div class="pacom-settings-card" data-role="profile-readonly">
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
                    <input class="pacom-input" style="width:140px;" name="displayName" value="${it(re)}" aria-label="显示姓名" required />
                    <input class="pacom-input" style="width:170px;" name="jobTitle" value="${it(F)}" aria-label="岗位职务" />
                  </div>
                </div>
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">告警接收手机号</span>
                    <span class="pacom-setting-desc">用于接收重要告警短信与审批通知</span>
                  </div>
                  <div class="pacom-setting-control">
                    <input class="pacom-input" style="width:170px;" name="phone" value="${it(ae)}" placeholder="138-xxxx-xxxx" aria-label="手机号" />
                    <button type="submit" class="pacom-btn pacom-btn--primary">保存资料</button>
                  </div>
                </div>
              </form>`}
      </section>

      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">当前权限与空间范围</h2>
          <span class="pacom-row-sub">${it(ie)}</span>
        </div>
        <div class="pacom-settings-card">
          <div class="pacom-setting-row">
            <div class="pacom-setting-meta">
              <span class="pacom-setting-title">角色职责</span>
              <span class="pacom-setting-desc">${it(Ys[n.role])}</span>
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
          ${he.length>0?he.map(G=>`
                    <div class="pacom-setting-row">
                      <div class="pacom-setting-meta">
                        <span class="pacom-setting-title">生效中的限时提权：${it(ko(G.module))}（${G.durationHours}h）</span>
                        <span class="pacom-setting-desc">审批人：${it(G.approvedBy)} ｜ 到期时间：${it(ms(G.expiresAt))} ｜ 事由：${it(G.reason)}</span>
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
    `}function B(){if(m.state!=="loaded")return`<div class="pacom-alert-banner" role="alert" data-role="members-load-error">${it(m.message??"成员列表加载失败")}</div>`;const he=_.trim().toLowerCase(),ie=y.filter(G=>ee!=="all"&&G.role!==ee?!1:he?`${G.displayName} ${G.email} ${G.roleLabel} ${G.scopeSummary}`.toLowerCase().includes(he):!0);return`
      <div class="pacom-log-toolbar">
        <div class="pacom-log-filters">
          <input class="pacom-input" name="memberSearch" style="width:240px;" data-member-search placeholder="搜索成员姓名或授权范围…" value="${it(_)}" aria-label="搜索机构成员" />
          <select class="pacom-select" name="memberRoleFilter" data-role-filter aria-label="按角色筛选">
            <option value="all" ${ee==="all"?"selected":""}>全部角色（${y.length}）</option>
            ${us.map(G=>`<option value="${G}" ${ee===G?"selected":""}>${it(xo[G])}</option>`).join("")}
          </select>
        </div>
        <span class="pacom-row-sub">显示 ${ie.length} / ${y.length} 人</span>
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
              ${ie.length===0?'<tr><td colspan="4"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>无匹配成员</strong><span>可调整搜索关键词或角色筛选。</span></div></td></tr>':ie.map(G=>`
                        <tr>
                          <td>
                            <div style="display:flex; align-items:center; gap:10px;">
                              <span class="pacom-pop-avatar">${it(G.displayName.slice(0,1))}</span>
                              <div>
                                <div style="font-weight:450;">${it(G.displayName)}</div>
                                ${i?`<div class="pacom-row-sub">${it(G.email)}</div>`:""}
                              </div>
                            </div>
                          </td>
                          <td><span class="pacom-badge ${G.role==="org_admin"||G.role==="project_admin"?"pacom-badge--accent":"pacom-badge--neutral"}">${it(G.roleLabel)}</span></td>
                          <td><span class="pacom-row-sub">${it(G.scopeSummary)}</span></td>
                          <td>
                            <span class="pacom-badge ${G.status==="active"?"pacom-badge--online":"pacom-badge--neutral"}">
                              ${G.status==="active"?"正常":G.status==="invited"?"邀请中":"已停用"}
                            </span>
                          </td>
                        </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `}function X(){return`
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">四级标准角色说明</h2>
          <span class="pacom-row-sub">IEC 62443-3-3 SR 2.1 RE 2 ｜ 最小权限与职责分离</span>
        </div>
        <div class="pacom-settings-card">
          ${us.map(he=>{const ie=m.state==="loaded"?y.filter(G=>G.role===he).length+" 人":m.state==="forbidden"?"无权查看人数":"人数读取失败";return`
              <div class="pacom-setting-row">
                <div class="pacom-setting-meta">
                  <span class="pacom-setting-title">${it(xo[he])}</span>
                  <span class="pacom-setting-desc">${it(Ys[he])}</span>
                </div>
                <span class="pacom-badge pacom-badge--neutral">${ie}</span>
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
                ${nr.map(he=>`
                  <tr>
                    <td><strong style="font-weight:450;">${it(he.module)}</strong></td>
                    <td><span class="pacom-badge pacom-badge--${he.org_admin.tone}">${it(he.org_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${he.project_admin.tone}">${it(he.project_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${he.operator.tone}">${it(he.operator.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${he.space_user.tone}">${it(he.space_user.text)}</span></td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `}function ve(){return k.state!=="loaded"?`<div class="pacom-alert-banner" role="alert" data-role="overrides-load-error">${it(k.message??"限时提权记录加载失败")}</div>`:`
      <div class="pacom-kpi-strip pacom-kpi-strip--3" role="region" aria-label="限时提权统计">
        <div class="pacom-kpi-cell">
          <span class="pacom-kpi-label">当前生效提权</span>
          <div class="pacom-kpi-value">${g.filter(ie=>ie.status==="active").length}<span class="pacom-kpi-unit">条</span></div>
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
          <span class="pacom-row-sub">${l?"可为运营人员开启「系统部署」或「运行设置」限时修改权":"展示管理员为你授予的临时提权记录"}</span>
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
                  ${l?'<th style="text-align:right;">操作</th>':""}
                </tr>
              </thead>
              <tbody>
                ${g.length===0?`<tr><td colspan="${l?6:5}"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>暂无限时提权记录</strong><span>${l?"点击右上角「+ 授予限时提权」为运营人员按需开启限时修改权。":"当前无需临时提权，「运行设置」与「系统部署」保持默认只读。"}</span></div></td></tr>`:g.map(ie=>`
                          <tr>
                            <td><strong style="font-weight:450;">${it(ie.targetUserName)}</strong></td>
                            <td><span class="pacom-badge pacom-badge--accent">${it(ko(ie.module))}</span></td>
                            <td>
                              <div>${ie.durationHours} 小时</div>
                              <div class="pacom-row-sub">至 ${it(ms(ie.expiresAt))}</div>
                            </td>
                            <td>
                              <div>${it(ie.approvedBy)}</div>
                              <div class="pacom-row-sub">${it(ie.reason)}</div>
                            </td>
                            <td>
                              <span class="pacom-badge ${ie.status==="active"?"pacom-badge--online":ie.status==="revoked"?"pacom-badge--warning":"pacom-badge--neutral"}">
                                ${ie.status==="active"?"生效中":ie.status==="revoked"?"已收回":"已到期"}
                              </span>
                            </td>
                            ${l?`<td style="text-align:right;">
                                    ${ie.status==="active"?`<button type="button" class="pacom-btn pacom-btn--danger pacom-btn--sm" data-revoke-override="${it(ie.id)}">提前收回</button>`:`<span class="pacom-row-sub">${ie.revokedBy?`${it(ie.revokedBy)} 收回`:"已结束"}</span>`}
                                  </td>`:""}
                          </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `}function Te(){if(c.state!=="loaded")return`<div class="pacom-alert-banner" role="alert" data-role="audit-load-error">${it(c.message??"审计日志加载失败")}</div>`;const he=C.filter(ie=>{if(te==="success"&&ie.result!=="success"||te==="denied"&&ie.result==="success")return!1;if(pe!=="all"){const G=`${ie.action} ${ie.target}`.toLowerCase();if(pe==="control"&&!G.includes("control")&&!G.includes("scene")||pe==="alarm"&&!G.includes("alarm")&&!G.includes("work")||pe==="deploy"&&!G.includes("deploy")&&!G.includes("plan")&&!G.includes("hardware")&&!G.includes("project")&&!G.includes("building")&&!G.includes("floor")&&!G.includes("zone")||pe==="settings"&&!G.includes("settings")||pe==="override"&&!G.includes("override"))return!1}return!0});return`
      <div class="pacom-log-toolbar">
        <div class="pacom-log-filters">
          <select class="pacom-select" name="auditActionCat" data-audit-cat aria-label="按行为类别筛选">
            <option value="all" ${pe==="all"?"selected":""}>全部操作类别</option>
            <option value="override" ${pe==="override"?"selected":""}>限时提权审批</option>
            <option value="control" ${pe==="control"?"selected":""}>设备控制与场景</option>
            <option value="alarm" ${pe==="alarm"?"selected":""}>告警与工单处置</option>
            <option value="deploy" ${pe==="deploy"?"selected":""}>系统部署与空间</option>
            <option value="settings" ${pe==="settings"?"selected":""}>运行设置变更</option>
          </select>
          <div class="pacom-tabs" role="tablist" aria-label="按执行结果筛选">
            <button type="button" class="pacom-tab" role="tab" aria-selected="${te==="all"}" data-audit-filter="all">全部（${C.length}）</button>
            <button type="button" class="pacom-tab" role="tab" aria-selected="${te==="success"}" data-audit-filter="success">成功</button>
            <button type="button" class="pacom-tab" role="tab" aria-selected="${te==="denied"}" data-audit-filter="denied">已拦截</button>
          </div>
        </div>
        <span class="pacom-row-sub">共 ${he.length} 条只读记录</span>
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
              ${he.length===0?'<tr><td colspan="5"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>无匹配审计记录</strong><span>可放宽筛选条件查看全部日志。</span></div></td></tr>':he.map(ie=>`
                        <tr>
                          <td>
                            <div style="font-weight:450;">${it(ie.action)}</div>
                            ${ie.detail?`<div class="pacom-row-sub">${it(ie.detail)}</div>`:""}
                          </td>
                          <td><code style="font-size:12px;">${it(ie.target)}</code></td>
                          <td>
                            <div>${it(ie.actor)}</div>
                            <div class="pacom-row-sub">${it(xo[ie.role]??ie.role)}</div>
                          </td>
                          <td><span class="pacom-row-sub">${it(ms(ie.at))}</span></td>
                          <td style="text-align:right;">
                            <span class="pacom-badge ${ie.result==="success"?"pacom-badge--online":"pacom-badge--critical"}">
                              ${ie.result==="success"?"成功":"已拦截"}
                            </span>
                          </td>
                        </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `}function Ke(){const he=[];if(Se&&i){const ie=n.role==="org_admin"?us:["project_admin","operator","space_user"];he.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="邀请成员">
          <form class="dep-modal-card" data-role="invite-form" style="width:min(460px, 92vw);">
            <div class="dep-modal-head">
              <strong style="font-size:15px; font-weight:500;">邀请新成员</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Fe("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${W?`<div class="pacom-alert-banner" role="alert" data-role="account-modal-error">${it(W)}</div>`:""}
              <label class="dep-field">
                <span class="dep-field-label">成员电子邮箱（唯一登录账号）</span>
                <input class="pacom-input" name="email" type="email" placeholder="name@company.com" required />
              </label>
              <label class="dep-field">
                <span class="dep-field-label">分配角色</span>
                <select class="pacom-select" name="role">
                  ${ie.map(G=>`<option value="${G}" ${G==="space_user"?"selected":""}>${it(xo[G])}</option>`).join("")}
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
        </div>`)}if(we&&l){const ie=y.filter(G=>G.role==="operator");he.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="授予限时提权">
          <form class="dep-modal-card" data-role="grant-override-form" style="width:min(480px, 92vw);">
            <div class="dep-modal-head">
              <strong style="font-size:15px; font-weight:500;">授予运营人员限时提权（SR 2.1 RE 3）</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Fe("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${W?`<div class="pacom-alert-banner" role="alert" data-role="account-modal-error">${it(W)}</div>`:""}
              <label class="dep-field">
                <span class="dep-field-label">目标运营人员</span>
                <select class="pacom-select" name="targetUserId" required>
                  ${ie.length===0?'<option value="">暂无运营人员</option>':ie.map(G=>`<option value="${it(G.userId)}">${it(G.displayName)}（${it(G.email)}）</option>`).join("")}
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
                <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${ie.length===0?"disabled":""}>确认授权</button>
              </div>
            </div>
          </form>
        </div>`)}return he.join("")}function J(){const he=be[p],ie=D();xa(e,"account",{scrollContext:[p],menu:xe(),status:`<span class="pacom-badge pacom-badge--neutral" data-desktop-role>${it(n.roleLabel)}</span>`,dialogs:Ke(),body:`
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head ${ie?"pacom-unified-head--split":""}">
                <div class="pacom-unified-head-copy">
                  <h2 class="pacom-unified-title">${he.label}</h2>
                  <p class="pacom-unified-subtitle">${he.subtitle}</p>
                </div>
                ${ie?`<div class="pacom-unified-head-actions">${ie}</div>`:""}
              </div>
              ${fe?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${it(fe)}</span></div>`:""}
              ${ce?`<div class="pacom-alert-banner">${it(ce)}</div>`:""}
              ${p==="profile"?R():p==="members"?B():p==="roles"?X():p==="overrides"?ve():Te()}
            </div>
          </div>`}),ge()}function ge(){e.querySelectorAll("[data-anav]").forEach(ie=>{ie.addEventListener("click",()=>{p=ie.dataset.anav??"profile",fe="",ce="",J()})}),e.querySelector('[data-role="profile-form"]')?.addEventListener("submit",ie=>{ie.preventDefault();const G=new FormData(ie.currentTarget);re=String(G.get("displayName")??"").trim()||n.displayName,F=String(G.get("jobTitle")??"").trim()||F,ae=String(G.get("phone")??"").trim()||ae,fe=`已保存个人资料：${re}（${F}）｜ ${ae}`,J()}),e.querySelector('[data-role="logout-btn"]')?.addEventListener("click",()=>{s()}),e.querySelector("[data-open-invite]")?.addEventListener("click",()=>{Se=!0,we=!1,W="",J()}),e.querySelector("[data-open-grant]")?.addEventListener("click",()=>{we=!0,Se=!1,W="",J()}),e.querySelectorAll("[data-close-modals]").forEach(ie=>{ie.addEventListener("click",()=>{Se=!1,we=!1,W="",J()})}),e.querySelectorAll("[data-modal-scrim]").forEach(ie=>{ie.addEventListener("click",G=>{G.target===ie&&(Se=!1,we=!1,W="",J())})});const he=e.querySelector("[data-member-search]");Ca(he,ie=>{const G=ie.currentTarget,Y=G.selectionStart??G.value.length;_=G.value,J();const ue=e.querySelector("[data-member-search]");ue&&(ue.focus(),ue.setSelectionRange(Y,Y))}),e.querySelector("[data-role-filter]")?.addEventListener("change",ie=>{ee=ie.currentTarget.value,J()}),e.querySelector('[data-role="invite-form"]')?.addEventListener("submit",async ie=>{ie.preventDefault(),W="",ce="";const G=ie.currentTarget;if(G.inert)return;const Y=new FormData(G);G.inert=!0;try{const ue=await t.inviteOrgMember(String(Y.get("email")??""),String(Y.get("role")));Se=!1,W="",fe=`已向 ${ue.email} 发送「${ue.roleLabel}」邀请。`,await Me()}catch(ue){if(W=ue instanceof Error?ue.message:String(ue),G.isConnected){const Ye=G.querySelector('[data-role="account-modal-error"]'),ne=Ye??document.createElement("div");ne.className="pacom-alert-banner",ne.setAttribute("role","alert"),ne.setAttribute("data-role","account-modal-error"),ne.textContent=W,Ye||G.querySelector(".dep-modal-body")?.prepend(ne)}}finally{G.inert=!1,W&&G.isConnected&&G.querySelector('[type="submit"]')?.focus()}}),e.querySelector('[data-role="grant-override-form"]')?.addEventListener("submit",async ie=>{ie.preventDefault(),W="",ce="";const G=ie.currentTarget;if(G.inert)return;const Y=new FormData(G);G.inert=!0;try{const ue=await t.grantOverride({targetUserId:String(Y.get("targetUserId")??""),module:String(Y.get("module")??"deployment"),durationHours:Number(Y.get("durationHours")??8),reason:String(Y.get("reason")??"")});we=!1,W="",fe=`已为「${ue.targetUserName}」开启「${ko(ue.module)}」${ue.durationHours} 小时限时修改权，到期自动收回。`,await Me()}catch(ue){if(W=ue instanceof Error?ue.message:String(ue),G.isConnected){const Ye=G.querySelector('[data-role="account-modal-error"]'),ne=Ye??document.createElement("div");ne.className="pacom-alert-banner",ne.setAttribute("role","alert"),ne.setAttribute("data-role","account-modal-error"),ne.textContent=W,Ye||G.querySelector(".dep-modal-body")?.prepend(ne)}}finally{G.inert=!1,W&&G.isConnected&&G.querySelector('[type="submit"]')?.focus()}}),e.querySelectorAll("[data-revoke-override]").forEach(ie=>{ie.addEventListener("click",async()=>{const G=ie.dataset.revokeOverride;if(G){ce="";try{const Y=await t.revokeOverride(G);fe=`已提前收回「${Y.targetUserName}」的「${ko(Y.module)}」限时修改权。`,await Me()}catch(Y){ce=Y instanceof Error?Y.message:String(Y),J()}}})}),e.querySelectorAll("[data-audit-filter]").forEach(ie=>{ie.addEventListener("click",()=>{te=ie.dataset.auditFilter??"all",J()})}),e.querySelector("[data-audit-cat]")?.addEventListener("change",ie=>{pe=ie.currentTarget.value??"all",J()})}J()}function _s(e){return e.connectivity==="unknown"&&!e.hardwareBinding}function Hi(e){const t=e.listSearch.trim().toLowerCase();return e.floorDevices.filter(n=>{const o=e.listStatusFilter;if((o==="online"||o==="offline")&&n.connectivity!==o||o==="waiting"&&!_s(n)||o==="unverified"&&n.physicalInstalled||e.listCategoryFilter!=="all"&&n.category!==e.listCategoryFilter)return!1;const s=n.hardwareBinding;return[n.name,e.getZoneLabel(n.logicalZoneId),s?.protocol,s?.networkAddress,s?.portOrChannel].some(i=>i?.toLowerCase().includes(t))})}function Wi(e,t,n){if(t.mode!==n||t.requestId!==e.requestId||t.kind!==e.kind||t.objectId!==e.objectId||!Array.isArray(t.results))throw new Error("回执与请求不匹配");const o=e.kind==="connection_probe"?[e.objectId]:e.deviceIds;if(new Map(t.results.map(v=>[v.targetId,v])).size!==t.results.length||t.results.some(v=>!o.includes(v.targetId)||!Number.isFinite(Date.parse(v.recordedAt))||!["queued","confirmed","failed"].includes(v.status)))throw new Error("回执目标或时间无效");const i=t.results.filter(v=>v.status==="confirmed").length,l=t.results.filter(v=>v.status==="failed").length;return{confirmed:i,failed:l,waiting:o.length-i-l,total:o.length}}function Zi(e,t){const n=new Set(t.map(l=>l.id)),o=new Map;let s=0;for(const{matchedFloorId:l}of e)!l||!n.has(l)?s++:o.set(l,(o.get(l)??0)+1);const i=new Set([...o].filter(([,l])=>l>1).map(([l])=>l));return{ready:e.length>0&&!s&&!i.size&&e.every(l=>!l.file.type||l.file.type.startsWith("image/")),counts:o,duplicates:i,missing:s}}function qn(e,t,n){return e.filter(o=>!n.allowedProjectIds.includes(o.projectId)||o.buildingId&&!n.allowedBuildingIds.includes(o.buildingId)||o.floorId&&!n.allowedFloorIds.includes(o.floorId)?!1:t.level==="all-projects"?!0:o.projectId!==t.projectId?!1:t.level==="project"?!0:o.buildingId===t.buildingId&&(t.level==="building"||o.floorId===t.floorId))}function Vo(e){return e.status==="degraded"||e.status==="disconnected"}function sr(e,t){if(!t)return e.name;const n=e.name.split(/\s+/),o=t.toUpperCase();return n.length>1&&(n[0]?.toUpperCase()===o||n[0]?.toUpperCase().endsWith(o)&&/^[A-Z]\d+F$/i.test(n[0]))?n.slice(1).join(" "):e.name}function Da(e,t,n=""){if(t?.level==="all-projects")return t;const o=t?.projectId??n,s=e.projects.find(i=>i.id===o)??e.projects.find(i=>i.id===n)??e.projects[0];if(!s)return{level:"all-projects"};if(t?.level==="building"||t?.level==="floor"){const i=e.buildings.find(l=>l.id===t.buildingId&&l.projectId===t.projectId&&l.projectId===s.id);if(i)return t.level==="floor"&&e.floors.some(l=>l.id===t.floorId&&l.buildingId===i.id)?t:{level:"building",projectId:s.id,buildingId:i.id}}return{level:"project",projectId:s.id}}function Go(e,t){return e.buildings.filter(n=>t.level==="all-projects"||n.projectId===t.projectId&&(t.level==="project"||n.id===t.buildingId))}function qa(e,t,n=!1){const o=e.floors.find(l=>l.id===t);if(!o)return"";const s=e.buildings.find(l=>l.id===o.buildingId),i=n&&e.projects.find(l=>l.id===s?.projectId);return[i&&i.name,s?.name,o.name].filter(Boolean).join(" / ")}const rn={open:"待分派",assigned:"已指派",in_progress:"处理中",resolved:"已解决",closed:"已关闭"},ir={critical:{label:"严重",cls:"pacom-badge--critical"},major:{label:"重要",cls:"pacom-badge--warning"},minor:{label:"一般",cls:"pacom-badge--accent"},info:{label:"提示",cls:"pacom-badge--neutral"}},lr={"zone-e7f-lab-east":"东侧实验区","zone-e7f-office-west":"西侧办公区","zone-e7f-meeting-702":"702 会议室","zone-e7f-corridor":"核心走廊与弱电井"};function rr(e){const t=`${e.title} ${e.message}`.toLowerCase();return t.includes("离线")||t.includes("modbus")||t.includes("心跳")?"建议先运行下方「单机自检（FTT）」或在「系统部署 → 网关与数据健康」核查 RS485/Modbus 链路状态，排除通信中断后再派单现场排查。":t.includes("co₂")||t.includes("co2")||t.includes("新风")?"建议在「首页」提高该区域新风/空调风速，或前往「场景」检查 CO₂ 联动阈值。":"建议先点击右侧「定位到首页」或「查看时序对比」核查实时工况，确认后可标记已处置或一键转工单。"}function cr(e){return e.severity==="critical"?{duration:"9.2h",trend:"↑ 24%",worsening:!0}:e.severity==="major"?{duration:"6.5h",trend:"↑ 18%",worsening:!0}:{duration:"2.1h",trend:"↓ 8%",worsening:!1}}function fs(e){const t=`${e.title} ${e.message}`.toLowerCase();return t.includes("离线")||t.includes("vav")||e.severity==="critical"?{costYuan:840,costLabel:"¥ 840/月",comfortLabel:"舒适度 -4%"}:t.includes("co₂")||t.includes("co2")||e.severity==="major"?{costYuan:580,costLabel:"¥ 580/月",comfortLabel:"空气质量关注"}:{costYuan:210,costLabel:"¥ 210/月",comfortLabel:"能效轻度偏离"}}async function dr(e,t,n){const o=new URLSearchParams(window.location.hash.split("?")[1]??""),s=o.get("alarm"),i=o.get("wo"),l=n.scope.canManageAlarms;let v=Aa(await t.getSpatialTree(),n.scope);function h(Y){return Y.level==="floor"?v.floors.some(ue=>ue.id===Y.floorId)?Y:{level:"all-projects"}:Y.level==="building"?v.buildings.some(ue=>ue.id===Y.buildingId)?Y:{level:"all-projects"}:Y.level==="project"?v.projects.some(ue=>ue.id===Y.projectId)?Y:{level:"all-projects"}:{level:"all-projects"}}let f=h(Ka());const p=v.floors.find(Y=>Y.id===o.get("floor")),u=v.buildings.find(Y=>Y.id===p?.buildingId);(s||i)&&p&&u&&(f={level:"floor",projectId:u.projectId,buildingId:u.id,floorId:p.id});const y=Rn();let g=!1,C=[],m=[],k=[],c=i?"workorders":"alarms",L="all",_="all",ee="all",te=t.mode==="demo"?"impact":"time",pe=!1,Se="",we=s,W=i,re=null,F=null,ae="resolved";const fe=new Set,ce=new Map,be=new Map,Le=new Set,Me=new Map,xe=new Map;let D=0,R="loaded",B="loaded",X=[],ve="",Te="";function Ke(Y){if(Y.level==="floor")return v.floors.some(ue=>ue.id===Y.floorId)?[Y.floorId]:[];if(Y.level==="building")return v.buildings.some(ue=>ue.id===Y.buildingId)?v.floors.filter(ue=>ue.buildingId===Y.buildingId).map(ue=>ue.id):[];if(Y.level==="project"){if(!v.projects.some(Ye=>Ye.id===Y.projectId))return[];const ue=new Set(v.buildings.filter(Ye=>Ye.projectId===Y.projectId).map(Ye=>Ye.id));return v.floors.filter(Ye=>ue.has(Ye.buildingId)).map(Ye=>Ye.id)}return v.floors.map(ue=>ue.id)}function J(Y){const ue=xe.get(Y.id);if(ue)return ue;if(t.mode!=="demo")return{estCost:"",actualCost:"",cmmsNo:"",assigneeGroup:Y.assigneeId??"",tasks:[],history:[]};const Ye=Y.id.match(/(\d+)$/),ne=`WO-2026-${Ye?Ye[1]:Y.id.replace(/[^a-zA-Z0-9]/g,"").slice(-3).toUpperCase()}`,Be={estCost:"¥ 450",actualCost:Y.status==="closed"?"¥ 380":"--",cmmsNo:ne,assigneeGroup:"暖通运维组",tasks:[{id:`${Y.id}-t1`,label:"核查设备供电与现场指示灯状态",done:Y.status!=="open"},{id:`${Y.id}-t2`,label:"实测送风/回风温度并确认执行器动作",done:Y.status==="resolved"||Y.status==="closed",reading:"23.6",unit:"°C"}],history:[{at:Y.createdAt?Y.createdAt.slice(5,16).replace("T"," "):"刚刚",text:`创建工单并同步至 CMMS（${ne}）`}]};return xe.set(Y.id,Be),Be}async function ge(){const Y=++D,ue=Ke(f);if(R="loaded",B="loaded",X=[],ue.length===0){C=[],m=[],k=[],fe.clear(),G();return}const Ye=[],ne=[],Be=[],me=[];let Oe=0,Ne=0,ye=0,Ge=0,P=0,q=0;for(let Ie=0;Ie<ue.length;Ie+=4){const b=await Promise.all(ue.slice(Ie,Ie+4).map(async H=>{const[ke,N,le]=await Promise.allSettled([t.listAlarms(H),t.listWorkOrders(H),t.getFloorDevices(H)]);return{fid:H,aRes:ke,wRes:N,dRes:le}}));if(Y!==D)return;for(const{fid:H,aRes:ke,wRes:N,dRes:le}of b){const O=v.floors.find(U=>U.id===H),A=[(O?v.buildings.find(U=>U.id===O.buildingId):void 0)?.name,O?.name].filter(Boolean).join(" ")||H,Q=Ms(H,n.scope,le.status==="fulfilled"?le.value:[],ke.status==="fulfilled"?ke.value:[],N.status==="fulfilled"?N.value:[]);if(n.scope.allowedZoneIds?.length&&le.status==="rejected"){const U=ra(le.reason);U.status==="forbidden"?(Ne++,P++):(ye++,q++),me.push(`${A} 无法核实功能区的设备范围：${U.detail}`);continue}if(ke.status==="fulfilled")Oe+=1,Ye.push(...Q.alarms);else{const U=ra(ke.reason);U.status==="forbidden"?Ne+=1:ye+=1,me.push(`${A} 告警：${U.status==="forbidden"?"无权查看（403）":U.detail}`)}if(N.status==="fulfilled")Ge+=1,ne.push(...Q.orders);else{const U=ra(N.reason);U.status==="forbidden"?P+=1:q+=1,me.push(`${A} 工单：${U.status==="forbidden"?"无权查看（403）":U.detail}`)}if(le.status==="fulfilled")Be.push(...ya(le.value,H,n.scope));else{const U=ra(le.reason);me.push(`${A} 设备资料：${U.status==="forbidden"?"无权查看（403）":U.detail}`)}}}if(Y!==D)return;C=Ye,m=ne,k=Be,X=me,R=Ne+ye===0?"loaded":Oe>0?"partial":ye===0?"forbidden":"error",B=P+q===0?"loaded":Ge>0?"partial":q===0?"forbidden":"error";const K=new Set(C.filter(Ie=>Ie.status==="active"&&!ce.has(Ie.id)).map(Ie=>Ie.id));for(const Ie of Array.from(fe))K.has(Ie)||fe.delete(Ie);m.forEach(Ie=>J(Ie)),G()}function he(Y){if(!Y)return{name:"楼层通用",zone:"当前范围",dev:null};const ue=k.find(Be=>Be.id===Y)??null;if(!ue)return{name:Y,zone:"当前范围",dev:null};const Ye=ue.logicalZoneId?v.zones.find(Be=>Be.id===ue.logicalZoneId)?.name??lr[ue.logicalZoneId]:void 0,ne=v.floors.find(Be=>Be.id===ue.floorId)?.name??"当前楼层";return{name:ue.name,zone:Ye??ne,dev:ue}}async function ie(Y){const ue=he(Y.deviceId).dev;if(!ue){Me.set(Y.id,{verdict:"fail",summary:`无法执行单机自检：未获取到设备（${Y.deviceId}）资料或资料加载失败，未向现场下发任何指令。`,steps:["1. 前置检查（Pre-check）：设备资料缺失，已中止诊断","2. 下发序列（Sequence）：未发起诊断请求"]}),we=Y.id,G();return}if(ue.connectivity==="offline"){Me.set(Y.id,{verdict:"fail",summary:`前置检查未通过（FAIL）：「${ue.name}」当前通信离线，未向现场 BMS 下发任何覆盖指令。`,steps:["1. 前置检查（Pre-check）：设备离线，已安全中止","2. 下发序列（Sequence）：已跳过（保护现场工况）","3. 诊断建议：优先核查上游网关链路与现场供电状态"]}),we=Y.id,G();return}if(!t.runDeploymentDiagnostic||!n.scope.canEditDeployment){Me.set(Y.id,{verdict:"warning",summary:"当前环境或账号权限未开放实时单机诊断接口，未下发试探指令。",steps:["1. 前置检查（Pre-check）：设备在线（资料已核对）","2. 下发序列（Sequence）：未调用真实诊断接口，不生成通过结论"]}),we=Y.id,G();return}try{if(Le.has(Y.id))return;Le.add(Y.id);const Ye=be.get(Y.id),ne=Ye??{requestId:`ftt-alm-${Y.id}-${Date.now().toString(36)}`,kind:"device_test",projectId:ue.projectId,floorId:ue.floorId,objectId:ue.id,deviceIds:[ue.id]},Be=Ye&&t.getDeploymentDiagnostic?await t.getDeploymentDiagnostic(Ye.requestId,Ye):await t.runDeploymentDiagnostic(ne);if(Wi(ne,Be,t.mode).waiting){be.set(Y.id,ne),Me.set(Y.id,{verdict:"warning",summary:"诊断已受理，等待设备回读。",steps:["请求编号："+ne.requestId]}),C.some(ye=>ye.id===Y.id)&&G();return}be.delete(Y.id);const Oe=Be.results.find(ye=>ye.targetId===ue.id),Ne=Oe?.status==="confirmed";Me.set(Y.id,{verdict:Ne?"pass":"fail",summary:Ne?`自检通过（PASS）：「${ue.name}」已收到网关诊断确认回执（${Be.requestId}）。`:`自检未通过（FAIL）：「${ue.name}」诊断状态 ${Oe?.status??"failed"}（${Oe?.message??"未收到确认回执"}）。`,steps:[`1. 诊断请求编号：${Be.requestId}（模式：${Be.mode}）`,`2. 设备回执状态：${Oe?.status??"failed"}${Oe?.message?` ｜ ${Oe.message}`:""}`]})}catch(Ye){Me.set(Y.id,{verdict:"fail",summary:`单机自检请求失败：${Ye instanceof Error?Ye.message:String(Ye)}`,steps:["1. 诊断接口返回异常，未确认通过。"]})}finally{Le.delete(Y.id)}C.some(Ye=>Ye.id===Y.id)&&(we=Y.id,G())}function G(){if(g&&y.deferWhileComposing(G))return;const Y=C.filter(P=>P.status==="active"&&!ce.has(P.id)),ue=m.filter(P=>!J(P).cancelled&&(P.status==="open"||P.status==="assigned"||P.status==="in_progress")),Ye=new Set(C.filter(P=>P.status==="acknowledged").map(P=>P.id)).size,ne=C.filter(P=>ce.has(P.id)).length,Be=Se.trim().toLowerCase(),me=C.filter(P=>{const q=ce.has(P.id);if(L==="snoozed"){if(!q)return!1}else if(L==="active"){if(P.status!=="active"||q)return!1}else if(L==="acknowledged"){if(P.status!=="acknowledged")return!1}else if(q)return!1;if(ee!=="all"&&P.severity!==ee)return!1;if(!Be)return!0;const K=he(P.deviceId);return`${P.title} ${P.message} ${K.name} ${K.zone} ${P.deviceId}`.toLowerCase().includes(Be)}),Oe=new Map;for(const P of me){const q=he(P.deviceId),K=q.dev?.hardwareBinding?.gatewayId,Ie=K?k.find(N=>N.id===K&&N.floorId===P.floorId):void 0,b=pe?K?`gw:${P.projectId}:${P.floorId}:${K}`:`dev:${P.projectId}:${P.floorId}:${P.deviceId}`:P.id,H=K?`根因网关：${Ie?.name??K}`:`根因设备：${q.name}`,ke=Oe.get(b)??{rootLabel:H,items:[]};ke.items.push(P),Oe.set(b,ke)}const Ne=Array.from(Oe.values());te==="impact"&&Ne.sort((P,q)=>fs(q.items[0]).costYuan-fs(P.items[0]).costYuan);const ye=m.filter(P=>{const q=J(P);if(_==="cancelled"){if(!q.cancelled)return!1}else if(q.cancelled||_==="open"&&(P.status==="resolved"||P.status==="closed")||_==="resolved"&&P.status!=="resolved"||_==="closed"&&P.status!=="closed")return!1;if(!Be)return!0;const K=he(P.deviceId);return`${P.title} ${P.description} ${P.id} ${q.cmmsNo} ${K.name}`.toLowerCase().includes(Be)});xa(e,"alarms",{scrollContext:[c,f],body:`
          <div class="pacom-workspace-tools">
            ${y.render({placement:"content",tree:v,session:n,scope:f,alarmFloorIds:Y.map(P=>P.floorId),isOpen:g})}
            <div class="pacom-workspace-actions">
              ${c==="alarms"?`
                  <label style="display:inline-flex; align-items:center; gap:8px; font-size:13px; color:var(--pacom-text-body); cursor:pointer;">
                    <span>根因归并</span>
                    <button type="button" class="pacom-switch" role="switch" aria-checked="${pe}" data-toggle-group="1" aria-label="按拓扑根因归并">
                      <span class="pacom-switch-thumb"></span>
                    </button>
                  </label>`:""}
              <span class="pacom-badge ${n.scope.canManageAlarms?"pacom-badge--online":"pacom-badge--warning"}">
                ${n.scope.canManageAlarms?"可处置与转单":"只读权限"}
              </span>
              <button class="pacom-icon-btn" data-refresh-alarms="1" title="刷新告警与工单" aria-label="刷新告警与工单">${Fe("refresh-cw",14)}</button>
            </div>
          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="告警工单视图">
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${c==="alarms"}" data-main-tab="alarms">实时告警${R==="loaded"?`（${C.length-ne}）`:R==="partial"?`（${C.length-ne}·不完整）`:"（读取异常）"}</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${c==="workorders"}" data-main-tab="workorders">运维工单${B==="loaded"?`（${m.length}）`:B==="partial"?`（${m.length}·不完整）`:"（读取异常）"}</button>
          </nav>

        <div class="pacom-content-page">
          <div class="pacom-kpi-strip" role="region" aria-label="告警闭环状态筛选">
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="active"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${c==="alarms"&&L==="active"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">待处理告警</span>
              <div class="pacom-kpi-value">${R==="forbidden"?"无权查看":R==="error"?"加载失败":`${Y.length}<span class="pacom-kpi-unit">条${R==="partial"?"（统计不完整）":""}</span>`}</div>
              <span class="pacom-kpi-delta">点击筛选待处理告警</span>
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="workorders"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${c==="workorders"&&_==="open"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">处理中工单</span>
              <div class="pacom-kpi-value">${B==="forbidden"?"无权查看":B==="error"?"加载失败":`${ue.length}<span class="pacom-kpi-unit">单${B==="partial"?"（统计不完整）":""}</span>`}</div>
              ${t.mode==="demo"?'<span class="pacom-kpi-delta">演示工单同步</span>':""}
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="acknowledged"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${c==="alarms"&&L==="acknowledged"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">已确认告警</span>
              <div class="pacom-kpi-value">${R==="loaded"||R==="partial"?`${Ye}<span class="pacom-kpi-unit">项</span>`:"--"}</div>
            </button>
            <div class="pacom-kpi-cell">
              <span class="pacom-kpi-label">关单复发待查</span>
              <div class="pacom-kpi-value">—</div>
              <span class="pacom-kpi-delta">暂无复发记录数据</span>
            </div>
          </div>

          ${ve?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${a(ve)}</span></div>`:""}
          ${X.length>0?`<div class="pacom-alert-banner" data-role="alarm-load-banner">${R==="partial"||B==="partial"?"部分楼层数据读取失败，统计不完整：":"数据读取受限或失败："}${a(X.slice(0,3).join("；"))}${X.length>3?` 等 ${X.length} 项`:""}</div>`:""}
          ${Te?`<div class="pacom-alert-banner">${a(Te)}</div>`:""}

          ${c==="alarms"?`
              <section class="pacom-table-card">
                <div class="pacom-table-toolbar">
                  <div class="pacom-table-toolbar-group" style="flex:1; min-width:min(240px,100%);">
                    <input class="pacom-input" name="alarmSearch" style="max-width:240px;" data-alarm-search placeholder="搜索告警、设备或功能区…" value="${a(Se)}" aria-label="搜索告警" />
                    <select class="pacom-select" name="severityFilter" data-severity-filter aria-label="按告警级别筛选">
                      <option value="all" ${ee==="all"?"selected":""}>全部级别</option>
                      <option value="critical" ${ee==="critical"?"selected":""}>严重</option>
                      <option value="major" ${ee==="major"?"selected":""}>重要</option>
                      <option value="minor" ${ee==="minor"?"selected":""}>一般</option>
                    </select>
                    <select class="pacom-select" name="alarmSort" data-alarm-sort aria-label="告警排序方式">
                      ${t.mode==="demo"?`<option value="impact" ${te==="impact"?"selected":""}>按影响优先</option>`:""}
                      <option value="time" ${te==="time"?"selected":""}>按触发时间</option>
                    </select>
                    <div class="pacom-tabs" role="group" aria-label="按状态筛选">
                      <button class="pacom-tab" aria-selected="${L==="all"}" data-status-pill="all">全部</button>
                      <button class="pacom-tab" aria-selected="${L==="active"}" data-status-pill="active">待处理</button>
                      <button class="pacom-tab" aria-selected="${L==="acknowledged"}" data-status-pill="acknowledged">已确认</button>
                      ${t.mode==="demo"?`<button class="pacom-tab" aria-selected="${L==="snoozed"}" data-status-pill="snoozed">已忽略（${ne}）</button>`:""}
                    </div>
                  </div>
                  <div class="pacom-table-toolbar-group">
                    ${fe.size>0&&n.scope.canManageAlarms?`<button type="button" class="pacom-btn pacom-btn--primary" data-batch-ack="1">批量确认（${fe.size}）</button>`:""}
                    <span class="pacom-row-sub">${R==="forbidden"?"无权查看":R==="error"?"加载失败":`共 ${Ne.length} 项${R==="partial"?"（部分楼层缺失）":""}`}</span>
                  </div>
                </div>
                ${R==="forbidden"?'<div class="pacom-empty-state"><strong>无权查看告警列表（403）</strong><span>当前账号无权读取所选范围的告警记录，请联系管理员确认权限。</span></div>':R==="error"?'<div class="pacom-empty-state"><strong>告警列表加载失败</strong><span>接口返回异常，请稍后重试或检查网络与后端服务。</span></div>':Ke(f).length===0?'<div class="pacom-empty-state"><strong>当前范围暂无楼层与告警数据</strong><span>该项目尚未建立楼宇或楼层，或暂未分配楼层权限。</span></div>':Ne.length===0?'<div class="pacom-empty-state"><strong>当前条件下无告警</strong><span>楼层运行平稳，可切换筛选条件查看全部记录。</span></div>':`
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
                          ${Ne.map(P=>{const q=P.items[0],K=ir[q.severity]??{label:q.severity,cls:"pacom-badge--neutral"},Ie=he(q.deviceId),b=t.mode==="demo"?cr(q):null,H=(Date.now()-Date.parse(q.triggeredAt))/6e4,ke=fs(q),N=we===q.id,le=ce.get(q.id),O=!!le,$=fe.has(q.id),A=Me.get(q.id);return`
                                <tr>
                                  <td>
                                    <input type="checkbox" name="alarmCheck-${a(q.id)}" data-check-alarm="${a(q.id)}" ${$?"checked":""} ${!l||q.status!=="active"||O?"disabled":""} aria-label="选择 ${a(q.title)}" />
                                  </td>
                                  <td><span class="pacom-badge ${K.cls}">${a(K.label)}</span></td>
                                  <td>
                                    <div style="font-weight:500; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                      <span>${a(q.title)}</span>
                                      ${pe?`<span class="pacom-badge pacom-badge--accent">${a(P.rootLabel)}${P.items.length>1?` ｜ 影响 ${P.items.length} 项`:""}</span>`:""}
                                      ${A?`<span class="pacom-badge ${A.verdict==="pass"?"pacom-badge--online":"pacom-badge--critical"}">自检 ${a(A.verdict.toUpperCase())}</span>`:""}
                                    </div>
                                    <div class="pacom-row-sub">${a(q.message)}</div>
                                  </td>
                                  <td>
                                    <div style="font-weight:500;">${a(Ie.name)}</div>
                                    <div class="pacom-row-sub">${a(Ie.zone)}</div>
                                  </td>
                                  <td>
                                    ${t.mode==="demo"?`<div style="font-weight:500; color:var(--pacom-status-warning);">${a(ke.costLabel)}</div><div class="pacom-row-sub">${a(ke.comfortLabel)}</div>`:a(q.triggeredAt)}
                                  </td>
                                  <td>
                                    <div style="font-weight:500;">${b?a(b.duration):q.status!=="resolved"&&Number.isFinite(H)&&H>=0?`${Math.floor(H)} 分钟`:"暂无数据"}</div>
                                    ${b?`<div class="pacom-row-sub" style="color:${b.worsening?"var(--pacom-status-warning)":"var(--pacom-status-online)"};">${a(b.trend)}</div>`:""}
                                  </td>
                                  <td>
                                    <span class="pacom-badge ${O?"pacom-badge--neutral":q.status==="active"?"pacom-badge--warning":"pacom-badge--online"}">
                                      ${O?`忽略 ${a(le?.duration)}`:q.status==="active"?"待处理":q.status==="resolved"?"已恢复":"已确认"}
                                    </span>
                                  </td>
                                  <td>
                                    <div style="display:flex; justify-content:flex-end; gap:6px; align-items:center;">
                                      ${O?`<button class="pacom-btn" data-unsnooze="${a(q.id)}" ${l?"":"disabled"}>恢复监控</button>`:`
                                            ${q.status==="active"?`<button class="pacom-btn" data-mark-actioned="${a(q.id)}" ${l?"":"disabled"}>标记已处置</button>`:""}
                                            ${q.workOrderId?'<span class="pacom-badge pacom-badge--accent">已转单</span>':`<button class="pacom-btn pacom-btn--primary" data-to-wo="${a(q.id)}" ${l?"":"disabled"}>转工单</button>`}
                                          `}
                                      <button class="pacom-btn pacom-btn--ghost" data-expand-alarm="${a(q.id)}">${N?"收起":"诊断"}</button>
                                    </div>
                                  </td>
                                </tr>
                                ${N?`
                                    <tr class="pacom-table-detail-row">
                                      <td colspan="8">
                                        <div class="pacom-wo-workbench" style="gap:14px;">
                                          <div style="display:flex; flex-direction:column; gap:10px;">
                                            <div style="font-size:13px; color:var(--pacom-text-body);">
                                              <strong style="font-weight:500; color:var(--pacom-text-primary);">诊断建议：</strong>${a(rr(q))}
                                            </div>
                                            ${le?`<div class="pacom-info-banner">忽略周期：${a(le.duration)} ｜ 原因备注：${a(le.reason)}</div>`:""}
                                            ${A?`
                                                <div class="pacom-banner ${A.verdict==="pass"?"pacom-banner--ok":A.verdict==="fail"?"pacom-banner--critical":""}" style="flex-direction:column; align-items:flex-start; gap:6px;">
                                                  <span class="pacom-banner-title">${a(A.summary)}</span>
                                                  <div style="display:flex; flex-direction:column; gap:2px; font-size:12px; color:var(--pacom-text-body);">
                                                    ${A.steps.map(Q=>`<span>${a(Q)}</span>`).join("")}
                                                  </div>
                                                </div>`:""}
                                            <div class="pacom-row-sub">告警编号 <code>${a(q.id)}</code> ｜ 设备编号 <code>${a(q.deviceId)}</code> ｜ 关联工单 ${a(q.workOrderId??"无")}</div>
                                          </div>
                                          <div style="display:flex; flex-direction:column; gap:8px; padding:12px 14px; border-radius:12px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-xs);">
                                            <strong style="font-size:12px; font-weight:500; color:var(--pacom-text-secondary);">快速验真与处置</strong>
                                            <div style="display:flex; gap:6px; flex-wrap:wrap;">
                                              <button class="pacom-btn pacom-btn--primary" data-run-ftt="${a(q.id)}">${be.has(q.id)?"刷新诊断回执":"单机自检（FTT）"}</button>
                                              ${t.mode==="demo"&&!O&&q.status==="active"?`<button class="pacom-btn" data-open-snooze="${a(q.id)}" ${l?"":"disabled"}>限时忽略</button>`:""}
                                              <button class="pacom-btn" data-go-ts="${a(q.deviceId)}">时序对比 →</button>
                                              <button class="pacom-btn" data-locate-home="${a(q.deviceId)}" data-device-floor="${a(q.floorId)}">定位设备 →</button>
                                            </div>
                                            ${t.mode==="demo"&&re===q.id?`
                                                <form data-snooze-form="${a(q.id)}" style="display:flex; flex-direction:column; gap:6px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle);">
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
                                                    <button class="pacom-btn pacom-btn--primary" type="submit" style="height:28px;" ${l?"":"disabled"}>确认忽略</button>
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
              ${(()=>{const P=W?m.find(q=>q.id===W)??null:null;if(P){const q=he(P.deviceId),K=J(P),Ie=!!(!l||K.cancelled||P.status==="closed");return`
                  <section class="pacom-section" data-role="wo-workbench">
                    <div class="pacom-section-head">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <button type="button" class="pacom-btn" data-expand-wo="${a(P.id)}">← 返回运维工单列表</button>
                        <h2 class="pacom-section-title">${a(P.title)}</h2>
                        <span class="pacom-badge pacom-badge--accent">${a(t.mode==="demo"?K.cmmsNo:P.id)}</span>
                        ${K.cancelled?'<span class="pacom-badge pacom-badge--neutral">已取消</span>':""}
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <select class="pacom-select" name="woStatus-${a(P.id)}" data-wo-status="${a(P.id)}" aria-label="更新工单状态" ${Ie?"disabled":""}>
                          ${["open","assigned","in_progress","resolved","closed"].map(b=>`<option value="${b}" ${P.status===b?"selected":""}>${rn[b]}</option>`).join("")}
                          ${t.mode==="demo"?`<option value="cancelled" ${K.cancelled?"selected":""}>已取消</option>`:""}
                        </select>
                      </div>
                    </div>
                    ${F===P.id?`
                        <form data-close-wo-form="${a(P.id)}" class="pacom-card" style="gap:10px;">
                          <strong style="font-size:13px; font-weight:500;">流转至「${rn[ae]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
                          <div class="pacom-work-order-fields">
                            <input class="pacom-input" name="cause" placeholder="故障根因（如：Modbus 端子松动）" value="${a(K.cause??"")}" required />
                            <input class="pacom-input" name="solution" placeholder="处置方案（如：紧固端子并重启采集确认回读）" value="${a(K.solution??"")}" required />
                            <input class="pacom-input" name="actualCost" placeholder="实际费用（如 ¥380）" value="${a(K.actualCost==="--"?"":K.actualCost)}" />
                          </div>
                          <div style="display:flex; justify-content:flex-end; gap:8px;">
                            <button class="pacom-btn" type="button" data-cancel-close-wo="1">取消</button>
                            <button class="pacom-btn pacom-btn--primary" type="submit" ${l?"":"disabled"}>保存并更新状态</button>
                          </div>
                        </form>`:""}
                    ${t.mode==="live"?`<div class="pacom-card"><p>${a(P.description)}</p><div class="pacom-kv-grid">
                      <span>关联设备</span><span>${a(q.name)}</span><span>负责人</span><span>${a(P.assigneeId||"待分派")}</span>
                      <span>创建时间</span><span>${a(P.createdAt)}</span><span>更新时间</span><span>${a(P.updatedAt)}</span></div>
                      ${P.deviceId?`<button class="pacom-btn" data-locate-home="${a(P.deviceId)}" data-device-floor="${a(P.floorId)}">定位设备</button>`:""}</div>`:`<div class="pacom-wo-workbench">
                      <div style="display:flex; flex-direction:column; gap:14px;">
                        <div class="pacom-card" style="gap:10px;">
                          <strong style="font-size:14px; font-weight:500;">工单描述与现场检查任务清单</strong>
                          <div class="pacom-row-sub">${a(P.description)}</div>
                          <div style="display:flex; flex-direction:column; gap:6px;">
                            ${K.tasks.map(b=>`
                                <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; font-size:13px; padding:8px 12px; border-radius:10px; background:var(--pacom-surface-primary);">
                                  <span style="display:inline-flex; align-items:center; gap:8px;">
                                    <input type="checkbox" name="woTask-${a(b.id)}" data-wo-task="${a(P.id)}" data-task-id="${a(b.id)}" ${b.done?"checked":""} ${Ie?"disabled":""} />
                                    <span>${a(b.label)}</span>
                                  </span>
                                  ${b.unit?`<span class="pacom-row-sub">实测：${a(b.reading??"--")} ${a(b.unit)}</span>`:""}
                                </label>`).join("")}
                          </div>
                        </div>
                        <div class="pacom-card" style="gap:8px;">
                          <strong style="font-size:14px; font-weight:500;">全生命周期操作历史</strong>
                          <div style="display:flex; flex-direction:column; gap:6px; font-size:13px; color:var(--pacom-text-body);">
                            ${K.history.map(b=>`<span>• <span class="pacom-row-sub">${a(b.at)}</span> — ${a(b.text)}</span>`).join("")}
                          </div>
                        </div>
                      </div>
                      <div class="pacom-card" style="gap:10px;">
                        <strong style="font-size:14px; font-weight:500;">工单摘要与费用核算</strong>
                        <div class="pacom-kv-grid">
                          <span class="pacom-kv-label">内部编号</span><span><code>${a(P.id)}</code></span>
                          <span class="pacom-kv-label">CMMS 同步</span><span><code>${a(K.cmmsNo)}</code> ｜ 已同步</span>
                          <span class="pacom-kv-label">关联设备</span><span>${a(q.name)}（${a(q.zone)}）</span>
                          <span class="pacom-kv-label">处理工作组</span><span>${a(K.assigneeGroup)}</span>
                          <span class="pacom-kv-label">费用核算</span><span>预估 ${a(K.estCost)} / 实际 ${a(K.actualCost)}</span>
                          <span class="pacom-kv-label">故障根因</span><span>${a(K.cause??"待完单填写")}</span>
                          <span class="pacom-kv-label">处置方案</span><span>${a(K.solution??"待完单填写")}</span>
                        </div>
                        <div style="display:flex; gap:8px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle);">
                          <button class="pacom-btn" data-go-ts="${a(P.deviceId??"")}">查看时序 →</button>
                          <button class="pacom-btn" data-locate-home="${a(P.deviceId??"")}" data-device-floor="${a(P.floorId)}">定位设备 →</button>
                        </div>
                      </div>
                    </div>`}
                  </section>`}return`
                <section class="pacom-table-card">
                  <div class="pacom-table-toolbar">
                    <div class="pacom-table-toolbar-group" style="flex:1; min-width:min(220px,100%);">
                      <input class="pacom-input" name="woSearch" style="max-width:240px;" data-alarm-search placeholder="搜索工单标题、编号或设备…" value="${a(Se)}" aria-label="搜索工单" />
                      <div class="pacom-tabs" role="group" aria-label="工单状态筛选">
                        <button class="pacom-tab" aria-selected="${_==="all"}" data-wo-pill="all">全部</button>
                        <button class="pacom-tab" aria-selected="${_==="open"}" data-wo-pill="open">进行中</button>
                        <button class="pacom-tab" aria-selected="${_==="resolved"}" data-wo-pill="resolved">已解决</button>
                        <button class="pacom-tab" aria-selected="${_==="closed"}" data-wo-pill="closed">已关闭</button>
                        ${t.mode==="demo"?`<button class="pacom-tab" aria-selected="${_==="cancelled"}" data-wo-pill="cancelled">已取消</button>`:""}
                      </div>
                    </div>
                    <span class="pacom-row-sub">共 ${ye.length} 条工单</span>
                  </div>
                  ${ye.length===0?'<div class="pacom-empty-state"><strong>暂无符合条件的运维工单</strong><span>可在「实时告警」中一键将告警转为运维工单。</span></div>':`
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
                            ${ye.map(q=>{const K=he(q.deviceId),Ie=J(q),b=!!(!l||Ie.cancelled||q.status==="closed");return`
                                  <tr>
                                    <td>
                                      <div style="font-weight:500; display:flex; align-items:center; gap:6px;">
                                        <span>${a(q.title)}</span>
                                        ${Ie.cancelled?'<span class="pacom-badge pacom-badge--neutral">已取消</span>':""}
                                      </div>
                                      <div class="pacom-row-sub">${a(q.description)} ｜ <code>${a(q.id)}</code></div>
                                    </td>
                                    <td>
                                      <div style="font-weight:500;">${a(K.name)}</div>
                                      <div class="pacom-row-sub">${a(K.zone)}</div>
                                    </td>
                                    <td>
                                      ${t.mode==="live"?a(q.assigneeId||"待分派"):`<div style="font-weight:500;"><code>${a(Ie.cmmsNo)}</code> <span class="pacom-badge pacom-badge--online">已同步</span></div>
                                      <div class="pacom-row-sub">${a(Ie.assigneeGroup)} ｜ 预估 ${a(Ie.estCost)}</div>`}
                                    </td>
                                    <td>
                                      <div style="display:flex; justify-content:flex-end; gap:6px; align-items:center;">
                                        <select class="pacom-select" name="woStatusList-${a(q.id)}" data-wo-status="${a(q.id)}" aria-label="更新工单状态" ${b?"disabled":""}>
                                          ${["open","assigned","in_progress","resolved","closed"].map(H=>`<option value="${H}" ${q.status===H?"selected":""}>${rn[H]}</option>`).join("")}
                                          ${t.mode==="demo"?`<option value="cancelled" ${Ie.cancelled?"selected":""}>已取消</option>`:""}
                                        </select>
                                        <button class="pacom-btn" data-expand-wo="${a(q.id)}">进入详情 →</button>
                                      </div>
                                    </td>
                                  </tr>
                                  ${F===q.id?`
                                      <tr class="pacom-table-detail-row">
                                        <td colspan="4">
                                          <form data-close-wo-form="${a(q.id)}" style="display:flex; flex-direction:column; gap:8px; padding:12px; border-radius:12px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-xs);">
                                            <strong style="font-size:13px; font-weight:500;">流转至「${rn[ae]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
                                            <div class="pacom-work-order-fields">
                                              <input class="pacom-input" name="cause" placeholder="故障根因（如：Modbus 端子松动）" value="${a(Ie.cause??"")}" required />
                                              <input class="pacom-input" name="solution" placeholder="处置方案（如：紧固端子并重启采集确认回读）" value="${a(Ie.solution??"")}" required />
                                              <input class="pacom-input" name="actualCost" placeholder="实际费用（如 ¥380）" value="${a(Ie.actualCost==="--"?"":Ie.actualCost)}" />
                                            </div>
                                            <div style="display:flex; justify-content:flex-end; gap:8px;">
                                              <button class="pacom-btn" type="button" data-cancel-close-wo="1">取消</button>
                                              <button class="pacom-btn pacom-btn--primary" type="submit" ${l?"":"disabled"}>保存并更新状态</button>
                                            </div>
                                          </form>
                                        </td>
                                      </tr>`:""}`}).join("")}
                          </tbody>
                        </table>
                      </div>`}
                </section>`})()}`}
        </div>
    `}),y.bind(e,{onToggle:()=>{g=!g,G(),g&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{g=!1},onPick:P=>{f=P,g=!1,fe.clear(),we=null,W=null,re=null,F=null,ve="",Te="",ge()}}),e.querySelectorAll("[data-main-tab]").forEach(P=>{P.addEventListener("click",()=>{c=P.dataset.mainTab??"alarms",ve="",G()})}),e.querySelectorAll("[data-kpi-filter]").forEach(P=>{P.addEventListener("click",()=>{const q=P.dataset.kpiFilter;ve="",q==="workorders"?(c="workorders",_=_==="open"?"all":"open"):(q==="active"||q==="acknowledged")&&(c="alarms",L=L===q?"all":q),G()})}),e.querySelectorAll("[data-status-pill]").forEach(P=>{P.addEventListener("click",()=>{L=P.dataset.statusPill??"all",G()})}),e.querySelectorAll("[data-wo-pill]").forEach(P=>{P.addEventListener("click",()=>{_=P.dataset.woPill??"all",G()})}),e.querySelector("[data-refresh-alarms]")?.addEventListener("click",()=>{ve="",ge()}),e.querySelector("[data-toggle-group]")?.addEventListener("click",()=>{pe=!pe,G()}),e.querySelector("[data-severity-filter]")?.addEventListener("change",P=>{ee=P.currentTarget.value,G()}),e.querySelector("[data-alarm-sort]")?.addEventListener("change",P=>{te=P.currentTarget.value??"impact",G()});const Ge=e.querySelector("[data-alarm-search]");Ca(Ge,P=>{const q=P.currentTarget,K=q.selectionStart??q.value.length;Se=q.value,G();const Ie=e.querySelector("[data-alarm-search]");Ie&&(Ie.focus(),Ie.setSelectionRange(K,K))}),e.querySelectorAll("[data-check-alarm]").forEach(P=>{P.addEventListener("change",()=>{if(!l)return;const q=P.dataset.checkAlarm;q&&(P.checked?fe.add(q):fe.delete(q),G())})}),e.querySelector("[data-batch-ack]")?.addEventListener("click",async()=>{if(!l)return;Te="";const P=new Set(C.filter(K=>K.status==="active"&&!ce.has(K.id)).map(K=>K.id)),q=Array.from(fe).filter(K=>P.has(K));if(q.length===0){fe.clear(),G();return}try{for(const K of q)await t.acknowledgeAlarm(K,"告警中心批量确认");fe.clear(),ve=`已批量确认 ${q.length} 条告警。`,await ge()}catch(K){Te=K instanceof Error?K.message:String(K),G()}}),e.querySelectorAll("[data-expand-alarm]").forEach(P=>{P.addEventListener("click",()=>{const q=P.dataset.expandAlarm??null;we=we===q?null:q,re=null,G(),q&&e.querySelector(`[data-expand-alarm="${CSS.escape(q)}"]`)?.focus({preventScroll:!0})})}),e.querySelectorAll("[data-expand-wo]").forEach(P=>{P.addEventListener("click",()=>{const q=P.dataset.expandWo??null;W=W===q?null:q,G(),q&&e.querySelector(`[data-expand-wo="${CSS.escape(q)}"]`)?.focus({preventScroll:!0})})}),e.querySelectorAll("[data-run-ftt]").forEach(P=>{P.addEventListener("click",()=>{const q=C.find(K=>K.id===P.dataset.runFtt);q&&ie(q)})}),e.querySelectorAll("[data-open-snooze]").forEach(P=>{P.addEventListener("click",()=>{l&&(re=P.dataset.openSnooze??null,G())})}),e.querySelector("[data-cancel-snooze]")?.addEventListener("click",()=>{re=null,G()}),e.querySelectorAll("[data-snooze-form]").forEach(P=>{P.addEventListener("submit",q=>{if(q.preventDefault(),!l)return;const K=P.dataset.snoozeForm;if(!K)return;const Ie=new FormData(P),b=String(Ie.get("duration")??"24h"),H=String(Ie.get("reason")??"").trim()||"现场核查中";ce.set(K,{duration:b,reason:H}),fe.delete(K),re=null,ve=`已限时忽略该告警（${b} ｜ ${H}），可在「已忽略」页签中随时恢复。`,G()})}),e.querySelectorAll("[data-unsnooze]").forEach(P=>{P.addEventListener("click",()=>{if(!l)return;const q=P.dataset.unsnooze;q&&(ce.delete(q),ve="已恢复该告警的实时监控。",G())})}),e.querySelectorAll("[data-go-ts]").forEach(P=>{P.addEventListener("click",()=>{const q=P.dataset.goTs??"";window.location.hash=`#analysis?tab=timeseries&device=${encodeURIComponent(q)}`})}),e.querySelectorAll("[data-locate-home]").forEach(P=>{P.addEventListener("click",()=>{const q=P.dataset.locateHome??"",K=P.dataset.deviceFloor;window.location.hash=q&&K?`#home?${new URLSearchParams({floor:K,device:q})}`:"#home"})}),e.querySelectorAll("[data-mark-actioned]").forEach(P=>{P.addEventListener("click",async()=>{if(!l)return;Te="";const q=P.dataset.markActioned;try{await t.acknowledgeAlarm(q,"现场自处理完成（Mark Actioned）"),fe.delete(q),ve="已确认该告警并记录现场处理说明。",await ge()}catch(K){Te=K instanceof Error?K.message:String(K),G()}})}),e.querySelectorAll("[data-to-wo]").forEach(P=>{P.addEventListener("click",async()=>{if(!l)return;Te="";const q=C.find(K=>K.id===P.dataset.toWo);if(q)try{await t.createWorkOrder({floorId:q.floorId,deviceId:q.deviceId,alarmId:q.id,title:`处置告警：${q.title}`,description:q.message}),ve=`已将「${q.title}」转为运维工单。`,await ge()}catch(K){Te=K instanceof Error?K.message:String(K),G()}})}),e.querySelectorAll("[data-wo-status]").forEach(P=>{P.addEventListener("change",async()=>{if(!l)return;const q=P.dataset.woStatus,K=P.value;if(Te="",K==="cancelled"){if(t.mode!=="demo")return;const Ie=m.find(b=>b.id===q);if(Ie){const b=J(Ie);b.cancelled=!0,b.history.unshift({at:"刚刚",text:"将工单标记为「已取消」（不计入已关闭闭环率）"}),ve="工单已移入「已取消」分类并锁定编辑。",G()}return}if(t.mode==="demo"&&(K==="resolved"||K==="closed")){F=q,ae=K,G();return}try{P.disabled=!0;const Ie=await t.updateWorkOrderStatus(q,K);if(Ie?.id!==q||Ie.status!==K)throw new Error("尚未收到该工单的状态确认。");const b=m.find(H=>H.id===q);b&&J(b).history.unshift({at:"刚刚",text:`状态变更为「${rn[K]}」`}),ve="工单状态已更新。",await ge()}catch(Ie){Te=Ie instanceof Error?Ie.message:String(Ie),await ge()}})}),e.querySelector("[data-cancel-close-wo]")?.addEventListener("click",()=>{F=null,G()}),e.querySelectorAll("[data-close-wo-form]").forEach(P=>{P.addEventListener("submit",async q=>{if(q.preventDefault(),!l||t.mode!=="demo")return;const K=P.dataset.closeWoForm,Ie=new FormData(P),b=String(Ie.get("cause")??"").trim(),H=String(Ie.get("solution")??"").trim(),ke=String(Ie.get("actualCost")??"").trim();try{await t.updateWorkOrderStatus(K,ae);const N=m.find(le=>le.id===K);if(N){const le=J(N);le.cause=b,le.solution=H,ke&&(le.actualCost=ke),le.history.unshift({at:"刚刚",text:`流转至「${rn[ae]}」｜ 根因：${b}`})}F=null,W=K,ve=`工单已更新为「${rn[ae]}」，根因与方案已沉淀归档。`,await ge()}catch(N){Te=N instanceof Error?N.message:String(N),G()}})}),e.querySelectorAll("[data-wo-task]").forEach(P=>{P.addEventListener("change",()=>{if(!l)return;const q=m.find(b=>b.id===P.dataset.woTask);if(!q)return;const Ie=J(q).tasks.find(b=>b.id===P.dataset.taskId);Ie&&(Ie.done=P.checked),G()})})}await ge()}function la(e){if(typeof e=="number"&&Number.isFinite(e))return String(e);const t=String(e??"");return'"'+(/^\s*[=+@-]|^[\t\r\n]/.test(t)?"'"+t:t).replaceAll('"','""')+'"'}const pr=Fe("chevron-down",12),Io=[{id:"energy",label:"能源",desc:"分项能耗、峰谷负荷与节能基线对比"},{id:"environment",label:"环境",desc:"ASHRAE 舒适带、室内温湿度与 CO₂ 空气质量"},{id:"occupancy",label:"占用",desc:"工位与会议室空间利用率分析"},{id:"health",label:"设备健康",desc:"在线率、通信延迟与数采断流分布"},{id:"carbon",label:"碳排放",desc:"等效碳排强度与节能减碳基线"}],ur={energy:{title:"分项能耗构成与节能估算",summary:"已实现月度节省约 ¥ 1,420（潜在可再挖潜 ¥ 680），主要来自非占用时段暖通降载。",items:[{name:"暖通空调系统",pct:54.2,detail:"1,206 kWh",color:"var(--pacom-accent-solid)"},{name:"智能照明回路",pct:28.6,detail:"637 kWh",color:"var(--pacom-brand)"},{name:"实验仪器与插座",pct:12.4,detail:"276 kWh",color:"var(--pacom-status-online)"},{name:"网关与公共设施",pct:4.8,detail:"107 kWh",color:"var(--pacom-text-muted)"}]},environment:{title:"ASHRAE 舒适带与室内空气质量",summary:"全天温湿度综合达标率 96.2%，室内空间 CO₂ 全程低于 650 ppm。",items:[{name:"温度舒适区间（22–25°C）",pct:96.2,detail:"均温 23.4°C",color:"var(--pacom-status-online)"},{name:"相对湿度达标（40–60%）",pct:94.5,detail:"均湿 51%",color:"var(--pacom-accent-solid)"},{name:"室内 CO₂ 优良（<600 ppm）",pct:98.1,detail:"峰值 540 ppm",color:"var(--pacom-brand)"}]},occupancy:{title:"空间类型利用率分布",summary:"工作日 09:30–17:30 为使用高峰，午间与晚间具备进一步节能空间。",items:[{name:"东侧实验区",pct:74,detail:"高频使用",color:"var(--pacom-accent-solid)"},{name:"702 会议室",pct:62,detail:"日均 4.8 小时",color:"var(--pacom-brand)"},{name:"西侧办公区",pct:52,detail:"弹性工位",color:"var(--pacom-status-online)"}]},health:{title:"子系统在线与通信健康度",summary:"边缘网关与照明/传感链路运行稳定，1 台 VAV 离线待复核。",items:[{name:"照明与调光回路",pct:100,detail:"全部在线",color:"var(--pacom-status-online)"},{name:"环境传感网络",pct:100,detail:"延迟 18 ms",color:"var(--pacom-accent-solid)"},{name:"暖通末端控制",pct:50,detail:"1 台离线",color:"var(--pacom-status-warning)"}]},carbon:{title:"碳排放来源拆解",summary:"按华南电网排放因子折算，本周期较基线减少碳排约 86 kgCO₂e。",items:[{name:"暖通制冷碳排",pct:54.2,detail:"634 kgCO₂e",color:"var(--pacom-accent-solid)"},{name:"照明用电碳排",pct:28.6,detail:"335 kgCO₂e",color:"var(--pacom-brand)"},{name:"设备与基础负荷",pct:17.2,detail:"201 kgCO₂e",color:"var(--pacom-text-muted)"}]}},mr=[{name:"14:00–16:00 峰值时段（主空调主机 + FCU）",pct:88,detail:"峰值 42.6 kW",color:"var(--pacom-status-warning)"},{name:"10:00–12:00 上午高峰（实验区全负荷）",pct:76,detail:"36.8 kW",color:"var(--pacom-accent-solid)"},{name:"19:00–21:00 晚间值守（基础照明与通风）",pct:29,detail:"14.2 kW",color:"var(--pacom-status-online)"}],Ra=["#0088cc","#2e9461","#d97706","#6d4aff","#c2410c","#202a44"];function fr(e,t){const n=Number(String(e).replaceAll(",","")),o=t??"";return Number.isFinite(n)?o==="kWh"&&Math.abs(n)>=1e4?{value:(n/1e3).toFixed(1),unit:"MWh",title:`精确值：${n.toLocaleString("en-US")} kWh`}:{value:Number.isInteger(n)?n.toLocaleString("en-US"):n.toLocaleString("en-US",{maximumFractionDigits:1}),unit:o,title:`${n.toLocaleString("en-US")} ${o}`.trim()}:{value:e,unit:o,title:`${e} ${o}`.trim()}}function vr(e,t){const n=Math.max(...e.series.map(y=>Math.max(y.value,y.baseline??0)),1),o=46,s=34,i=36,l=Math.max(e.series.length*(o+s)+i*2,620),v=228,h=184,f=132,p=[0,.25,.5,.75,1].map(y=>{const g=Math.round(h-y*f);return`<line x1="${i-8}" y1="${g}" x2="${l-18}" y2="${g}" stroke="oklch(85.12% 0 107 / 0.55)" stroke-dasharray="${y===0?"0":"3 3"}" />`}).join(""),u=e.series.map((y,g)=>{const C=i+g*(o+s),m=Math.max(0,Math.round(y.value/n*f)),k=h-m,c=typeof y.baseline=="number"&&y.value>y.baseline*1.08,L=c?`<rect x="${C-8}" y="34" width="${o+16}" height="${h-34}" rx="8" fill="oklch(58.53% 0.2203 26.56 / 0.09)" />`:"",_=typeof y.baseline=="number"?`<line x1="${C-5}" y1="${Math.round(h-y.baseline/n*f)}" x2="${C+o+5}" y2="${Math.round(h-y.baseline/n*f)}" stroke="var(--pacom-brand)" stroke-width="1.5" stroke-dasharray="3 2" opacity="0.6" />`:"",ee=t&&(c||g===1)?`<g><title>${c?"事件：告警触发 / 负荷超基线":"事件：执行节能排程下发"}</title><circle cx="${C+o/2}" cy="18" r="7" fill="${c?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"}" /><text x="${C+o/2}" y="21" text-anchor="middle" font-size="8.5" font-weight="500" fill="#fff">${c?"!":"S"}</text></g>`:"",te=y.value>=1e4?`${(y.value/1e3).toFixed(1)}k`:y.value.toLocaleString("en-US");return`
        ${L}
        ${_}
        ${ee}
        <g>
          <title>${a(y.label)}：实测 ${y.value.toLocaleString("en-US")} ${a(e.unit)}${y.baseline!==void 0?` / 基线 ${y.baseline.toLocaleString("en-US")} ${a(e.unit)}`:""}</title>
          <rect x="${C}" y="${k}" width="${o}" height="${m}" rx="7" fill="${c?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"}" opacity="0.88" />
        </g>
        <text x="${C+o/2}" y="${k-8}" text-anchor="middle" font-size="11" font-weight="500" fill="var(--pacom-text-primary)">${te}</text>
        <text x="${C+o/2}" y="${h+22}" text-anchor="middle" font-size="11" fill="var(--pacom-text-secondary)">${a(y.label)}</text>
      `}).join("");return`
    <svg viewBox="0 0 ${l} ${v}" style="width:100%; height:232px; display:block;" role="img" aria-label="${a(e.category)} 趋势图">
      ${p}
      ${u}
    </svg>
  `}function gr(e,t){const n=e.connectivity==="offline";if(e.category==="hvac"){const o=Number(e.telemetry.setpoint?.value??24);return[{id:`${e.id}:temp`,deviceId:e.id,deviceName:e.name,pointKey:"temp",label:"室内温度",unit:"°C",points:n?[23.8,24,24.1,null,null,null,null,null]:[o+.8,o+.6,o+.3,o,o-.2,o+.1,o+.2,o],offline:n,colorIdx:t},{id:`${e.id}:setpoint`,deviceId:e.id,deviceName:e.name,pointKey:"setpoint",label:"设定温度",unit:"°C",points:n?[24,24,24,null,null,null,null,null]:[o,o,o,o,o,o,o,o],offline:n,colorIdx:t+1},{id:`${e.id}:valve`,deviceId:e.id,deviceName:e.name,pointKey:"valve",label:"冷阀开度",unit:"%",points:n?[42,46,51,null,null,null,null,null]:[20,24,38,62,74,68,52,30],offline:n,colorIdx:t+2}]}if(e.category==="lighting"){const o=Number(e.telemetry.dimming?.value??60);return[{id:`${e.id}:dimming`,deviceId:e.id,deviceName:e.name,pointKey:"dimming",label:"回路亮度",unit:"%",points:[0,0,Math.round(o*.8),o,o,Math.round(o*.6),o,Math.round(o*.9)],offline:n,colorIdx:t},{id:`${e.id}:power`,deviceId:e.id,deviceName:e.name,pointKey:"power",label:"实时功率",unit:"W",points:[12,12,220,285,290,175,280,245],offline:n,colorIdx:t+1}]}if(e.category==="sensor"){const o=Number(e.telemetry.temp?.value??23.4);return[{id:`${e.id}:temp`,deviceId:e.id,deviceName:e.name,pointKey:"temp",label:"室内温度",unit:"°C",points:[o-.5,o-.3,o,o+.3,o+.5,o+.2,o+.1,o],offline:n,colorIdx:t},{id:`${e.id}:co2`,deviceId:e.id,deviceName:e.name,pointKey:"co2",label:"CO₂ 浓度",unit:"ppm",points:[410,415,440,520,580,540,495,430],offline:n,colorIdx:t+1},{id:`${e.id}:humidity`,deviceId:e.id,deviceName:e.name,pointKey:"humidity",label:"相对湿度",unit:"%RH",points:[49,50,51,52,53,51,50,49],offline:n,colorIdx:t+2}]}return[{id:`${e.id}:latency`,deviceId:e.id,deviceName:e.name,pointKey:"latency",label:"心跳延迟",unit:"ms",points:[16,18,17,19,18,17,18,18],offline:n,colorIdx:t}]}function br(e){const t=e.points.filter(v=>typeof v=="number");if(!t.length)return{min:"-",avg:"-",max:"-",curr:"离线"};const n=Math.min(...t),o=Math.max(...t),s=t.reduce((v,h)=>v+h,0)/t.length,i=e.points[e.points.length-1],l=v=>Math.abs(v)<100&&!Number.isInteger(v)?v.toFixed(1):Math.round(v).toString();return{min:l(n),avg:s.toFixed(Math.abs(s)<100?1:0),max:l(o),curr:typeof i=="number"?l(i):"离线"}}function hr(e,t,n){const o=["00:00","03:00","06:00","09:00","12:00","15:00","18:00","21:00"];if(!e.length)return'<div class="pacom-empty-state"><strong>尚未勾选设备测点</strong><span>请在左侧展开设备并勾选 1 个或多个测点以开始多点时序对比。</span></div>';const s=(l,v)=>{const k=[];for(const W of l)for(const re of W.points)typeof re=="number"&&k.push(re);const c=k.length?Math.min(...k)*.92:0,L=k.length?Math.max(...k)*1.08:100,_=Math.max(L-c,1),ee=[0,.5,1].map(W=>{const re=Math.round(26+106*(1-W)),F=(c+_*W).toFixed(_<15?1:0);return`
          <line x1="44" y1="${re}" x2="662" y2="${re}" stroke="oklch(85.12% 0 107 / 0.5)" stroke-dasharray="${W===0?"0":"3 3"}" />
          <text x="38" y="${re+3}" text-anchor="end" font-size="10" fill="var(--pacom-text-secondary)">${F}</text>
        `}).join(""),te=o.map((W,re)=>`<text x="${44+re/(o.length-1)*618}" y="152" text-anchor="middle" font-size="10" fill="var(--pacom-text-secondary)">${W}</text>`).join(""),pe=l.map((W,re)=>{const F=Ra[(W.colorIdx+re)%Ra.length],ae=W.points,fe=[];let ce=44,be=26+106/2,Le=!1;ae.forEach((xe,D)=>{const R=44+D/(ae.length-1)*618;if(typeof xe=="number"){const B=26+106*(1-(xe-c)/_);fe.push(`${R.toFixed(1)},${B.toFixed(1)}`),ce=R,be=B}else Le=!0});const Me=n?ae.map((xe,D)=>{if(typeof xe!="number")return null;const R=44+D/(ae.length-1)*618,X=26+106*(1-(xe*.96-c)/_);return`${R.toFixed(1)},${X.toFixed(1)}`}).filter(Boolean).join(" "):"";return`
          ${Me?`<polyline fill="none" stroke="${F}" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.42" points="${Me}" />`:""}
          ${fe.length?`<polyline fill="none" stroke="${F}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="${fe.join(" ")}" />`:""}
          ${Le?`<line x1="${ce.toFixed(1)}" y1="${be.toFixed(1)}" x2="662" y2="${be.toFixed(1)}" stroke="var(--pacom-status-offline)" stroke-width="1.6" stroke-dasharray="4 4" /><text x="658" y="${be-6}" text-anchor="end" font-size="10" fill="var(--pacom-status-warning)">No Data（断流离线）</text>`:""}
        `}).join(""),Se=`
      <g><title>09:00 自动执行早间预冷排程</title><circle cx="${44+3/7*618}" cy="12" r="6" fill="var(--pacom-accent-solid)" /><text x="${44+3/7*618}" y="14.8" text-anchor="middle" font-size="7.5" font-weight="500" fill="#fff">S</text></g>
      <g><title>15:00 VAV-02 通信离线告警</title><circle cx="${44+5/7*618}" cy="12" r="6" fill="var(--pacom-status-warning)" /><text x="${44+5/7*618}" y="15" text-anchor="middle" font-size="8" fill="#fff">!</text></g>
    `,we=l.map((W,re)=>{const F=Ra[(W.colorIdx+re)%Ra.length],ae=br(W);return`
          <tr>
            <td><span style="display:inline-flex; align-items:center; gap:6px;"><span style="width:7px; height:7px; border-radius:50%; background:${F};"></span>${a(W.deviceName)} ｜ ${a(W.label)}</span></td>
            <td><strong>${a(ae.curr)}</strong> <span class="pacom-row-sub">${a(W.unit)}</span></td>
            <td>${a(ae.min)} <span class="pacom-row-sub">${a(W.unit)}</span></td>
            <td>${a(ae.avg)} <span class="pacom-row-sub">${a(W.unit)}</span></td>
            <td>${a(ae.max)} <span class="pacom-row-sub">${a(W.unit)}</span></td>
          </tr>`}).join("");return`
      <div class="pacom-card" style="padding:14px 16px; gap:10px;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
          <strong style="font-size:13px; font-weight:500;">${a(v)}</strong>
          <div style="display:flex; gap:10px; flex-wrap:wrap; font-size:12px;">
            ${l.map((W,re)=>`<span style="display:inline-flex; align-items:center; gap:5px;"><span style="width:8px; height:8px; border-radius:50%; background:${Ra[(W.colorIdx+re)%Ra.length]};"></span>${a(W.deviceName)}｜${a(W.label)}</span>`).join("")}
          </div>
        </div>
        <svg viewBox="0 0 680 158" style="width:100%; height:158px; display:block;">
          ${ee}
          ${te}
          ${Se}
          ${pe}
        </svg>
        <div class="pacom-table-wrap" data-scroll-pane="${a(v)}" style="border-top:var(--hw) solid var(--pacom-border-subtle); padding-top:6px;">
          <table class="pacom-table" style="font-size:12px;">
            <thead><tr><th>测点</th><th>当前值</th><th>最小值 (Min)</th><th>平均值 (Avg)</th><th>最大值 (Max)</th></tr></thead>
            <tbody>${we}</tbody>
          </table>
        </div>
      </div>
    `};if(t==="shared")return s(e,"单图叠合对比（Shared）");const i=new Map;for(const l of e){const v=i.get(l.unit)??[];v.push(l),i.set(l.unit,v)}return Array.from(i.entries()).map(([l,v])=>s(v,`按单位分组泳道（${l}）`)).join("")}function yr(e){const t=[["时段",`数值 (${e.unit})`,`基线 (${e.unit})`].map(la).join(","),...e.series.map(i=>[i.label,i.value,i.baseline].map(la).join(","))],n=new Blob([`\uFEFF${t.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),o=URL.createObjectURL(n),s=document.createElement("a");s.href=o,s.download=`pacom-${e.category}-${e.range}.csv`,s.click(),URL.revokeObjectURL(o)}function $r(e){const t=["00:00","03:00","06:00","09:00","12:00","15:00","18:00","21:00"],n=["时间",...e.map(v=>`${v.deviceName}｜${v.label}(${v.unit})`)].map(la).join(","),o=t.map((v,h)=>[v,...e.map(f=>f.points[h]??"No Data")].map(la).join(",")),s=new Blob([`\uFEFF${[n,...o].join(`
`)}`],{type:"text/csv;charset=utf-8;"}),i=URL.createObjectURL(s),l=document.createElement("a");l.href=i,l.download="pacom-timeseries-export.csv",l.click(),URL.revokeObjectURL(i)}async function wr(e,t,n){const o=new URLSearchParams(window.location.hash.split("?")[1]??""),s=o.get("tab"),i=o.get("cat"),l=o.get("device"),v=o.get("points"),h=o.get("mode"),f=o.get("interval");let p=s==="timeseries"?"timeseries":i&&Io.some(Oe=>Oe.id===i)?i:"energy",u="7d",y="2026-11-16",g="2026-11-23";const C=await t.getSpatialTree(),m=Aa(C,n.scope),k=!!n.scope.allowedZoneIds?.length||n.role==="operator"||n.role==="space_user",c=t.mode!=="demo";function L(Oe){if(m.projects.length===0)return{scope:{level:"all-projects"},scopeId:"",scopeLabel:"暂无授权空间",floorIds:[]};if(Oe.level==="all-projects")return{scope:Oe,scopeId:"",scopeLabel:"全部项目",floorIds:m.floors.map(q=>q.id)};const Ne=m.floors[0],ye=Ne?m.buildings.find(q=>q.id===Ne.buildingId):m.buildings[0],Ge=ye?m.projects.find(q=>q.id===ye.projectId):m.projects[0],P=()=>Ne&&ye&&Ge?{scope:{level:"floor",projectId:Ge.id,buildingId:ye.id,floorId:Ne.id},scopeId:Ne.id,scopeLabel:`${Ge.name} / ${ye.name} / ${Ne.name}`,floorIds:[Ne.id]}:ye&&Ge?{scope:{level:"building",projectId:Ge.id,buildingId:ye.id},scopeId:k?"":ye.id,scopeLabel:`${Ge.name} / ${ye.name}`,floorIds:[]}:{scope:{level:"project",projectId:Ge.id},scopeId:k?"":Ge.id,scopeLabel:Ge.name,floorIds:[]};if(Oe.level==="floor"){const q=m.floors.find(K=>K.id===Oe.floorId);if(q){const K=m.buildings.find(b=>b.id===q.buildingId),Ie=K?m.projects.find(b=>b.id===K.projectId):void 0;return{scope:{level:"floor",projectId:Ie?.id??Oe.projectId,buildingId:K?.id??Oe.buildingId,floorId:q.id},scopeId:q.id,scopeLabel:[Ie?.name,K?.name,q.name].filter(Boolean).join(" / "),floorIds:[q.id]}}return P()}if(Oe.level==="building"){const q=m.buildings.find(K=>K.id===Oe.buildingId);if(q){const K=m.projects.find(Ie=>Ie.id===q.projectId);return{scope:{level:"building",projectId:K?.id??Oe.projectId,buildingId:q.id},scopeId:k?"":q.id,scopeLabel:[K?.name,q.name].filter(Boolean).join(" / "),floorIds:m.floors.filter(Ie=>Ie.buildingId===q.id).map(Ie=>Ie.id)}}return P()}if(Oe.level==="project"){const q=m.projects.find(K=>K.id===Oe.projectId);if(q){const K=new Set(m.buildings.filter(Ie=>Ie.projectId===q.id).map(Ie=>Ie.id));return{scope:{level:"project",projectId:q.id},scopeId:k?"":q.id,scopeLabel:q.name,floorIds:m.floors.filter(Ie=>K.has(Ie.buildingId)).map(Ie=>Ie.id)}}return P()}return P()}const _=L(Ka());let ee=_.scope;const te=Rn();let pe=!1,Se=_.scopeId,we=_.scopeLabel,W=_.floorIds,re="chart",F=!c,ae="breakdown",fe=!1,ce=[],be=null,Le=null,Me=0,xe=0,D=[],R=!1,B="",X=[];const ve=new Map;let Te=[];const Ke=new Set,J=new Set;let ge=[];function he(Oe){if(ve.clear(),Te=[],c){Ke.clear(),J.clear(),ge=[];return}X.forEach((ye,Ge)=>{const P=gr(ye,Ge);ve.set(ye.id,P),Te.push(...P)}),Ke.clear(),J.clear();const Ne=[];if(Oe&&v?v.split(",").forEach(ye=>{Te.some(Ge=>Ge.id===ye)&&Ne.push(ye)}):Oe&&l&&ve.has(l)&&(ve.get(l)??[]).slice(0,2).forEach(ye=>Ne.push(ye.id)),!Ne.length){const ye=X.find(q=>q.category==="hvac"),Ge=X.find(q=>q.category==="sensor"),P=X.find(q=>q.category==="lighting");ye&&(ve.get(ye.id)??[]).slice(0,2).forEach(q=>Ne.push(q.id)),Ge&&(ve.get(Ge.id)??[]).slice(0,1).forEach(q=>Ne.push(q.id)),P&&(ve.get(P.id)??[]).slice(0,1).forEach(q=>Ne.push(q.id)),Ne.length||Te.slice(0,3).forEach(q=>Ne.push(q.id))}Ne.forEach(ye=>Ke.add(ye)),X.filter((ye,Ge)=>Ge<2||(ve.get(ye.id)??[]).some(P=>Ke.has(P.id))).forEach(ye=>J.add(ye.id)),ge=[{id:"fav-hvac",name:"空调温控与 CO₂ 联动对照",pointIds:Te.filter(ye=>ye.pointKey==="temp"||ye.pointKey==="setpoint"||ye.pointKey==="co2").slice(0,4).map(ye=>ye.id),mode:"grouped",interval:"1h"},{id:"fav-light",name:"照明回路亮度与功率对比",pointIds:Te.filter(ye=>ye.pointKey==="dimming"||ye.pointKey==="power").slice(0,4).map(ye=>ye.id),mode:"grouped",interval:"15m"}]}async function ie(Oe){if(c)return;const Ne=++xe,ye=[...W];Oe||(X=[],he(!1));const Ge=await Promise.allSettled(ye.map(async P=>ya(await t.getFloorDevices(P),P,n.scope)));Ne===xe&&(D=ye.filter((P,q)=>Ge[q]?.status==="rejected"),X=Ge.flatMap(P=>P.status==="fulfilled"?P.value:[]),he(Oe),!Oe&&p==="timeseries"&&me())}await ie(!0);let G=h==="shared"||h==="grouped"?h:"grouped",Y=f==="15m"||f==="1h"||f==="1d"?f:"1h",ue=!1,Ye="";function ne(){return u==="custom"&&!c?"30d":u==="custom"?"7d":u}async function Be(){const Oe=++Me,Ne=Se,ye=we,Ge=p==="timeseries"?"energy":p,P=ne();if(!Ne){be=null,Le=null,ce=[],B="";const q=new Set(W),K=k?m.floors.filter(b=>q.has(b.id)).map(b=>{const H=m.buildings.find(N=>N.id===b.buildingId),ke=m.projects.find(N=>N.id===H.projectId);return{id:b.id,label:[ke.name,H.name,b.name].join(" / "),key:_n({level:"floor",projectId:ke.id,buildingId:H.id,floorId:b.id})}}):m.projects.map(b=>({id:b.id,label:b.name,key:_n({level:"project",projectId:b.id})}));if(R=K.length>0&&p!=="timeseries",me(),!R)return;const Ie=await Promise.all(K.map(async b=>{try{const H=await t.getAnalysisReport(Ge,P,b.id);if(H.scopeId!==b.id||H.category!==Ge||H.range!==P)throw Error("返回的报表范围不符");const ke=H.kpis[0];return{...b,value:ke?[ke.label,ke.value,ke.unit].filter(Boolean).join(" "):"暂无指标"}}catch(H){return{...b,value:ra(H).status==="forbidden"?"无权查看报表":"报表读取失败"}}}));if(Oe!==Me)return;ce=Ie,R=!1,me();return}R=!0,B="",me();try{const q=await t.getAnalysisReport(Ge,P,Ne);if(Oe!==Me)return;if(q?.scopeId!==Ne||q.category!==Ge||q.range!==P)throw new Error("报表范围、分类或期间与当前选择不一致，请重新加载。");be=q,Le={scopeId:Ne,scopeLabel:ye,category:Ge,range:P},R=!1,me()}catch(q){if(Oe!==Me)return;be=null,Le=null,R=!1,B=q instanceof Error?q.message:String(q),me()}}function me(){if(pe&&te.deferWhileComposing(me))return;if(!m.projects.length){xa(e,"analysis",{scrollContext:[p,_n(ee)],body:`
          <div class="pacom-workspace-tools">
            ${te.render({placement:"content",tree:m,session:n,scope:ee,isOpen:pe})}
          </div>

          <div class="pacom-content-page">
            <div class="pacom-card">
              <div class="pacom-empty-state">
                <strong>当前无可分析空间</strong>
                <span>您的账号暂未分配可查看的项目或楼层范围，请联系管理员授权。</span>
              </div>
            </div>
          </div>
      `});return}const Oe=p==="timeseries",Ne=p==="timeseries"?"energy":p,ye=ne(),Ge=!!(!R&&!B&&be&&Le&&Le.scopeId===Se&&Le.category===Ne&&Le.range===ye),P=Io.find(O=>O.id===Ne)??Io[0],q=Ge?be:null,K=ee.level==="floor"?ee.floorId:null,Ie=K?m.floors.find(O=>O.id===K):m.floors.find(O=>W.includes(O.id)&&!!O.plan?.imageUrl),b=q?q.zoneBreakdown.filter(O=>O.status==="warning"):[],H=ur[Ne],ke=q?Math.max(...q.zoneBreakdown.map(O=>O.value),1):1,N=Te.filter(O=>Ke.has(O.id)),le=Oe?!D.length&&!c&&!R&&N.length>0:Ge;xa(e,"analysis",{scrollContext:[p,_n(ee)],body:`
          <div class="pacom-workspace-tools">
            ${te.render({placement:"content",tree:m,session:n,scope:ee,isOpen:pe})}
            <div class="pacom-workspace-actions">
              <select class="pacom-select" name="analysisRange" data-range-select aria-label="选择时间范围" style="height:32px; width:108px;">
                <option value="today" ${u==="today"?"selected":""}>今日</option>
                <option value="7d" ${u==="7d"?"selected":""}>近 7 天</option>
                <option value="30d" ${u==="30d"?"selected":""}>近 30 天</option>
                ${c?"":`<option value="custom" ${u==="custom"?"selected":""}>自定义范围</option>`}
              </select>
              <button class="pacom-btn" data-export-csv="1" ${le?"":"disabled"}>导出 CSV</button>
              ${!Oe&&Se?`<button class="pacom-btn ${fe?"pacom-btn--primary":""}" data-toggle-canvas="1">${fe?"关闭对照":"空间对照"}</button>`:""}
            </div>
          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="分析维度">
            ${Io.map(O=>`<button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${p===O.id}" data-cat="${O.id}">${O.label}</button>`).join("")}
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${p==="timeseries"}" data-cat="timeseries">多点时序</button>
          </nav>
          ${u==="custom"?`
              <div class="pacom-header-toolbar" style="justify-content:flex-end;">
                <div style="display:inline-flex; align-items:center; gap:8px; font-size:12px;">
                  <span class="pacom-row-sub">自定义统计区间（最长支持 371 天）：</span>
                  <input class="pacom-input" name="customStart" type="date" style="width:136px; height:28px;" value="${a(y)}" data-custom-start />
                  <span class="pacom-row-sub">至</span>
                  <input class="pacom-input" name="customEnd" type="date" style="width:136px; height:28px;" value="${a(g)}" data-custom-end />
                </div>
              </div>`:""}


        ${!Se&&!Oe?`<section class="pacom-settings-card pacom-project-directory" aria-label="${k?"分楼层分析":"分项目分析"}"><h3 class="pacom-section-title">${k?"授权楼层":"项目"} · ${P?.label??Ne}</h3>
                ${R?'<p role="status">正在读取各范围的报表…</p>':ce.map(O=>`<button type="button" class="pacom-project-directory-row" data-global-space-pick="${a(O.key)}">
                <strong>${a(O.label)}</strong><span>${a(O.value)} ${Fe("chevron-right",16)}</span></button>`).join("")||"<p>暂无可分析的楼层</p>"}
              </section>`:Oe?c?`
              <div class="pacom-content-page">
                <div class="pacom-card">
                  <div class="pacom-empty-state">
                    <strong>暂未接入实时历史时序接口</strong>
                    <span>当前正式环境不生成合成历史曲线，待后端开放多点历史遥测接口后启用对比与导出。</span>
                  </div>
                </div>
              </div>`:`
            ${D.length?`<p role="status">${D.length} 个楼层的设备点位尚未读取，完整时序清单暂不能导出。<button type="button" class="pacom-btn" data-retry-points>重新读取</button></p>`:""}
            <div class="pacom-subnav-layout">
              <aside class="pacom-left-pane" style="--pacom-sidebar-width:296px;">
                <div class="pacom-pane-toolbar">
                  <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span style="font-weight:500;">设备 → 测点树</span>
                    <span class="pacom-row-sub">已选 ${N.length} 个测点</span>
                  </div>
                  <div style="display:flex; flex-direction:column; gap:4px;">
                    <span class="pacom-row-sub">常用收藏视图</span>
                    ${ge.map(O=>`<button type="button" class="pacom-btn" style="height:28px; justify-content:flex-start; font-size:12px;" data-load-fav="${a(O.id)}">${Fe("star",14)}<span style="overflow:hidden;text-overflow:ellipsis;">${a(O.name)}</span></button>`).join("")}
                    <button type="button" class="pacom-btn pacom-btn--ghost" style="height:26px; font-size:12px;" data-save-fav="1">+ 保存当前为收藏</button>
                  </div>
                </div>
                <div class="pacom-list">
                  ${X.map(O=>{const $=ve.get(O.id)??[],A=J.has(O.id),Q=$.filter(U=>Ke.has(U.id)).length;return`
                        <div style="display:flex; flex-direction:column; gap:2px;">
                          <button type="button" class="pacom-row" data-ts-expand="${a(O.id)}" style="cursor:pointer; justify-content:space-between;" title="${a(O.name)}">
                            <div style="display:flex; align-items:center; gap:6px; min-width:0; flex:1;">
                              <span style="display:inline-flex; transition:transform 140ms ease; transform:rotate(${A?"0deg":"-90deg"}); opacity:0.65;">${pr}</span>
                              <div style="min-width:0; flex:1; text-align:left;">
                                <div class="pacom-row-title" style="font-size:13px;">${a(O.name)}</div>
                                <div class="pacom-row-sub">${$.length} 个测点 ｜ ${O.connectivity==="online"?"在线":"离线"}</div>
                              </div>
                            </div>
                            ${Q>0?`<span class="pacom-badge pacom-badge--accent">${Q}</span>`:""}
                          </button>
                          ${A?`<div style="display:flex; flex-direction:column; gap:2px; padding-left:20px; padding-bottom:4px;">
                                  ${$.map(U=>{const nt=Ke.has(U.id),ot=Ra[U.colorIdx%Ra.length];return`
                                        <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding:5px 8px; border-radius:var(--pacom-control-radius); cursor:pointer; font-size:12px; background:${nt?"var(--pacom-surface-recessed)":"transparent"};">
                                          <span style="display:inline-flex; align-items:center; gap:6px;">
                                            <input type="checkbox" name="tsPoint-${a(U.id)}" data-ts-point="${a(U.id)}" ${nt?"checked":""} />
                                            <span style="width:7px; height:7px; border-radius:50%; background:${ot};"></span>
                                            <span style="color:var(--pacom-text-primary);">${a(U.label)}</span>
                                          </span>
                                          <span class="pacom-row-sub">${a(U.unit)}</span>
                                        </label>`}).join("")}
                                </div>`:""}
                        </div>`}).join("")}
                </div>
              </aside>
              <div class="pacom-subnav-main">
                ${Ye?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${a(Ye)}</span></div>`:""}
                <div class="pacom-section-head">
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    <h2 class="pacom-section-title">多测点实时遥测对比（Time Series）</h2>
                    <span class="pacom-row-sub" style="display:inline-flex; align-items:center; gap:6px;">${Fe("clock",12)} 排程(S) ｜ ${Fe("triangle-alert",12)} 告警(!) ｜ 虚线为断流/上周同期</span>
                  </div>
                  <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                    <label style="display:inline-flex; align-items:center; gap:6px; font-size:12px; color:var(--pacom-text-secondary); cursor:pointer;">
                      <span>对比上周同期</span>
                      <button type="button" class="pacom-switch" role="switch" aria-checked="${ue}" data-ts-compare="1" aria-label="叠加对比上周同期曲线">
                        <span class="pacom-switch-thumb"></span>
                      </button>
                    </label>
                    <select class="pacom-select" name="tsInterval" data-ts-interval aria-label="采样粒度" style="height:28px; font-size:12px;">
                      <option value="15m" ${Y==="15m"?"selected":""}>15 分钟</option>
                      <option value="1h" ${Y==="1h"?"selected":""}>1 小时</option>
                      <option value="1d" ${Y==="1d"?"selected":""}>1 天</option>
                    </select>
                    <div class="pacom-tabs">
                      <button class="pacom-tab" aria-selected="${G==="grouped"}" data-ts-mode="grouped">按单位分组</button>
                      <button class="pacom-tab" aria-selected="${G==="shared"}" data-ts-mode="shared">单图叠合</button>
                    </div>
                    <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-ts-share="1">复制分享链接</button>
                  </div>
                </div>
                ${hr(N,G,ue)}
              </div>
            </div>`:B?`
              <div class="pacom-content-page">
                <div class="pacom-alert-banner">分析报表加载失败：${a(B)}</div>
              </div>`:q?`
            <div class="pacom-content-page">
              <div class="pacom-kpi-strip" role="region" aria-label="核心统计指标">
                ${q.kpis.map(O=>{const $=fr(O.value,O.unit);return`
                      <div class="pacom-kpi-cell" title="${a($.title)}">
                        <span class="pacom-kpi-label">${a(O.label)}</span>
                        <div class="pacom-kpi-value">
                          <span>${a($.value)}</span>
                          ${$.unit?`<span class="pacom-kpi-unit">${a($.unit)}</span>`:""}
                        </div>
                        <span class="pacom-kpi-delta">${a(O.delta??"")}</span>
                      </div>`}).join("")}
              </div>

              <section class="pacom-section">
                <div class="pacom-section-head">
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    <h2 class="pacom-section-title">${a(P?.label??"趋势")}趋势（${a(q.unit)}）</h2>
                    ${c?"":'<span class="pacom-badge pacom-badge--online">数据完整度 99.4%</span>'}
                    <span class="pacom-row-sub">口径：${a(we)} ｜ 更新于 ${a(q.updatedAt.slice(5,16).replace("T"," "))}</span>
                  </div>
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    ${c?"":`<label style="display:inline-flex; align-items:center; gap:6px; font-size:12px; color:var(--pacom-text-secondary); cursor:pointer;">
                      <span>叠加事件标记</span>
                      <button type="button" class="pacom-switch" role="switch" aria-checked="${F}" data-toggle-events="1" aria-label="叠加告警与指令事件标记">
                        <span class="pacom-switch-thumb"></span>
                      </button>
                    </label>`}
                    <div class="pacom-tabs">
                      <button class="pacom-tab" aria-selected="${re==="chart"}" data-chart-mode="chart">趋势图</button>
                      <button class="pacom-tab" aria-selected="${re==="table"}" data-chart-mode="table">明细原表</button>
                    </div>
                  </div>
                </div>

                <div class="pacom-card" style="gap:10px;">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap;">
                    <span class="pacom-row-sub">
                      ${b.length>0?`关注：${b.map(O=>a(O.zoneName)).join("、")} 指标偏高，建议前往场景优化启停时段。`:c?"":`${a(P?.desc??"空间运行洞察")} ｜ ${a(H.summary)}`}
                    </span>
                    <button class="pacom-btn pacom-btn--ghost" style="height:26px; padding:0 8px; font-size:12px;" data-go-strategy="1">去场景优化 →</button>
                  </div>
                  ${re==="chart"?q.series.length?vr(q,F&&!c):"<p>当前期间暂无趋势记录</p>":`
                      <div class="pacom-table-wrap">
                        <table class="pacom-table">
                          <thead>
                            <tr>
                              <th>统计时段</th>
                              <th>实测值（${a(q.unit)}）</th>
                              <th>基线参考</th>
                              <th>状态</th>
                            </tr>
                          </thead>
                          <tbody>
                            ${q.series.map(O=>{const $=typeof O.baseline=="number"&&O.value>O.baseline*1.08;return`
                                  <tr>
                                    <td><strong>${a(O.label)}</strong></td>
                                    <td>${O.value.toLocaleString("en-US")}</td>
                                    <td>${O.baseline!==void 0?O.baseline.toLocaleString("en-US"):"-"}</td>
                                    <td><span class="pacom-badge ${O.baseline===void 0?"pacom-badge--neutral":$?"pacom-badge--warning":"pacom-badge--online"}">${O.baseline===void 0?"无基线":$?"超基线":"正常"}</span></td>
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
                          ${q.zoneBreakdown.map(O=>{const $=Math.max(0,Math.round(O.value/ke*100));return`
                                <tr>
                                  <td style="font-weight:500;">${a(O.zoneName.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</td>
                                  <td style="width:140px;">
                                    <div style="height:6px; border-radius:999px; background:var(--pacom-surface-recessed); overflow:hidden;">
                                      <div style="width:${$}%; height:100%; border-radius:999px; background:${O.status==="warning"?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"};"></div>
                                    </div>
                                  </td>
                                  <td><strong>${O.value.toLocaleString("en-US")}</strong> <span class="pacom-row-sub">${a(O.unit)}</span></td>
                                  <td>
                                    <span class="pacom-badge ${O.status==="warning"?"pacom-badge--warning":"pacom-badge--online"}">
                                      ${O.status==="warning"?"偏高关注":"正常"}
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
                    <h2 class="pacom-section-title">${fe?`${a(Ie?.name??"当前范围")} 空间对照预览`:c?"报表范围":Ne==="energy"&&ae==="load"?"峰谷负荷分布（Load Profile）":H.title}</h2>
                    ${!c&&!fe&&Ne==="energy"?`
                        <div class="pacom-tabs">
                          <button class="pacom-tab" aria-selected="${ae==="breakdown"}" data-energy-right="breakdown">分项构成</button>
                          <button class="pacom-tab" aria-selected="${ae==="load"}" data-energy-right="load">峰谷负荷</button>
                        </div>`:`<span class="pacom-row-sub">${fe?"与首页状态独立":c?"":"当前周期结构占比"}</span>`}
                  </div>
                  <div class="pacom-card" style="flex:1; justify-content:center; gap:14px;">
                    ${fe?Ie?.plan?.imageUrl?`<img class="pacom-plan-img" src="${a(Ie.plan.imageUrl)}" alt="${a(Ie.name)} 平面图预览" style="max-height:240px; margin:0 auto;" />`:'<div class="pacom-empty-state"><strong>当前范围暂无平面图</strong><span>该楼层尚未上传平面图或当前选择为汇总范围。</span></div>':c?`<strong>${a(we)}</strong><span class="pacom-row-sub">已返回 ${q.series.length} 个统计时段、${q.zoneBreakdown.length} 个功能区。分项节能与舒适带数据尚未接入。</span>`:`
                        ${Ne==="environment"?`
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
                        ${(Ne==="energy"&&ae==="load"?mr:H.items).map(O=>`
                            <div style="display:flex; flex-direction:column; gap:6px;">
                              <div style="display:flex; justify-content:space-between; align-items:center; font-size:13px;">
                                <span style="font-weight:500; color:var(--pacom-text-primary);">${O.name}</span>
                                <span class="pacom-row-sub">${O.detail} ｜ <strong style="color:var(--pacom-text-primary);">${O.pct}%</strong></span>
                              </div>
                              <div style="height:7px; border-radius:999px; background:var(--pacom-surface-recessed); overflow:hidden;">
                                <div style="width:${Math.min(100,O.pct)}%; height:100%; border-radius:999px; background:${O.color};"></div>
                              </div>
                            </div>`).join("")}`}
                  </div>
                </section>
              </div>
            </div>`:`
                <div class="pacom-content-page">
                  <div class="pacom-card">
                    <div class="pacom-empty-state">
                      <strong>正在加载 ${a(we)} 的分析报表…</strong>
                      <span>数据加载完成前已暂停图表与导出操作，避免跨范围错配。</span>
                    </div>
                  </div>
                </div>`}
    `}),te.bind(e,{onToggle:()=>{pe=!pe,me(),pe&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{pe=!1},onPick:O=>{const $=L(O);ee=$.scope,Se=$.scopeId,we=$.scopeLabel,W=$.floorIds,pe=!1,Le=null,ie(!1),Be()}}),e.querySelector("[data-retry-points]")?.addEventListener("click",()=>{ie(!1)}),e.querySelectorAll("[data-cat]").forEach(O=>{O.addEventListener("click",()=>{p=O.dataset.cat??"energy",Ye="",p==="timeseries"?me():Be()})}),e.querySelector("[data-range-select]")?.addEventListener("change",O=>{u=O.currentTarget.value??"7d",Be()}),e.querySelector("[data-custom-start]")?.addEventListener("change",O=>{y=O.currentTarget.value}),e.querySelector("[data-custom-end]")?.addEventListener("change",O=>{g=O.currentTarget.value}),e.querySelectorAll("[data-chart-mode]").forEach(O=>{O.addEventListener("click",()=>{re=O.dataset.chartMode??"chart",me()})}),e.querySelector("[data-toggle-events]")?.addEventListener("click",()=>{F=!F,me()}),e.querySelectorAll("[data-energy-right]").forEach(O=>{O.addEventListener("click",()=>{ae=O.dataset.energyRight??"breakdown",me()})}),e.querySelector("[data-export-csv]")?.addEventListener("click",()=>{Oe?le&&$r(N):Ge&&q&&yr(q)}),e.querySelector("[data-toggle-canvas]")?.addEventListener("click",()=>{fe=!fe,me()}),e.querySelector("[data-go-strategy]")?.addEventListener("click",()=>{window.location.hash="#scenes"}),e.querySelectorAll("[data-ts-expand]").forEach(O=>{O.addEventListener("click",()=>{const $=O.dataset.tsExpand;$&&(J.has($)?J.delete($):J.add($),me())})}),e.querySelectorAll("[data-ts-point]").forEach(O=>{O.addEventListener("change",()=>{const $=O.dataset.tsPoint;$&&(O.checked?Ke.add($):Ke.delete($),Ye="",me())})}),e.querySelectorAll("[data-ts-mode]").forEach(O=>{O.addEventListener("click",()=>{G=O.dataset.tsMode??"grouped",me()})}),e.querySelector("[data-ts-interval]")?.addEventListener("change",O=>{Y=O.currentTarget.value??"1h",me()}),e.querySelector("[data-ts-compare]")?.addEventListener("click",()=>{ue=!ue,me()}),e.querySelector("[data-ts-share]")?.addEventListener("click",()=>{const $=`#analysis?tab=timeseries&points=${encodeURIComponent(Array.from(Ke).join(","))}&mode=${G}&interval=${Y}`,A=`${window.location.origin}${window.location.pathname}${$}`;navigator.clipboard?.writeText&&navigator.clipboard.writeText(A).catch(()=>{}),window.history.replaceState(null,"",$),Ye=`已复制分享链接（含 ${Ke.size} 个测点、${G==="grouped"?"按单位分组":"单图叠合"}、${Y} 粒度）。`,me()}),e.querySelectorAll("[data-load-fav]").forEach(O=>{O.addEventListener("click",()=>{const $=ge.find(A=>A.id===O.dataset.loadFav);$&&(Ke.clear(),$.pointIds.forEach(A=>{Ke.add(A);const Q=A.split(":")[0];Q&&J.add(Q)}),G=$.mode,Y=$.interval,Ye=`已加载收藏视图「${$.name}」。`,me())})}),e.querySelector("[data-save-fav]")?.addEventListener("click",()=>{if(Ke.size===0)return;const O=`自定义对比 #${ge.length+1}（${Ke.size} 测点）`;ge.push({id:`fav-${Date.now()}`,name:O,pointIds:Array.from(Ke),mode:G,interval:Y}),Ye=`已保存当前时序配置为「${O}」。`,me()})}await Be()}const Gi=`<svg class="logo" role="img" aria-label="PACOM" xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 220 50">
  <defs><style>.st0{fill:#202a44;}</style></defs>
  <path class="st0" d="M45,17C45,7.61,37.39,0,28,0H0l5,10h23c3.87,0,7,3.13,7,7s-3.13,7-7,7H0v26h10v-16h18c9.39,0,17-7.61,17-17Z"/>
  <polygon class="st0" points="32.25 50 43.66 50 59.75 20.75 75.84 50 87.25 50 59.75 0 32.25 50"/>
  <polygon class="st0" points="208.59 0 192.5 29.25 176.41 0 165 0 192.5 50 210 18.18 210 50 220 50 220 0 208.59 0"/>
  <path class="st0" d="M146.75,0c-13.81,0-25,11.19-25,25s11.19,25,25,25,25-11.19,25-25S160.56,0,146.75,0ZM146.75,40c-8.28,0-15-6.72-15-15s6.72-15,15-15,15,6.72,15,15-6.72,15-15,15Z"/>
  <path class="st0" d="M105.25,40c-8.28,0-15-6.72-15-15s6.72-15,15-15c6.06,0,11.44,2.36,14.81,6.01,1.16-3.28,2.94-6.26,5.19-8.82-5.15-4.45-12.21-7.19-20-7.19-13.81,0-25,11.19-25,25s11.19,25,25,25c7.79,0,14.85-2.74,20-7.19-2.25-2.56-4.03-5.54-5.19-8.82-3.37,3.65-8.75,6.01-14.81,6.01Z"/>
</svg>`,Va='<svg viewBox="0 0 24 24" aria-hidden="true"><g transform="translate(0 -1.5)"><path d="M2 8a10.6 10.6 0 0 0 20 0"/><path d="m4 15 1.7-2"/><path d="m20 15-1.7-2"/><path d="m9 18 .7-3.2"/><path d="m15 18-.7-3.2"/></g></svg>',Ha='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',Sr='<svg class="ic ws-info-icon" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true"><path d="M13 7.5a1 1 0 1 0-2 0 1 1 0 0 0 2 0Z"/><path fill-rule="evenodd" d="M21.75 12a9.75 9.75 0 1 1-19.5 0 9.75 9.75 0 0 1 19.5 0Zm-1.5 0a8.25 8.25 0 1 0-16.5 0 8.25 8.25 0 0 0 16.5 0Zm-9 4.5V11a.75.75 0 0 1 1.5 0v5.5a.75.75 0 0 1-1.5 0Z"/></svg>',Na='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',Fo='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',oo='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',xr='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',kr='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',ti='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/></svg>',ai='<svg class="au-sel-caret" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',ni='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',ro=Fe("x",16),Ki=Fe("check",14),Pa="".trim(),Ir="北京市:北京市;天津市:天津市;河北省:石家庄市,唐山市,秦皇岛市,邯郸市,邢台市,保定市,张家口市,承德市,沧州市,廊坊市,衡水市;山西省:太原市,大同市,阳泉市,长治市,晋城市,朔州市,晋中市,运城市,忻州市,临汾市,吕梁市;内蒙古自治区:呼和浩特市,包头市,乌海市,赤峰市,通辽市,鄂尔多斯市,呼伦贝尔市,巴彦淖尔市,乌兰察布市,兴安盟,锡林郭勒盟,阿拉善盟;辽宁省:沈阳市,大连市,鞍山市,抚顺市,本溪市,丹东市,锦州市,营口市,阜新市,辽阳市,盘锦市,铁岭市,朝阳市,葫芦岛市;吉林省:长春市,吉林市,四平市,辽源市,通化市,白山市,松原市,白城市,延边朝鲜族自治州;黑龙江省:哈尔滨市,齐齐哈尔市,鸡西市,鹤岗市,双鸭山市,大庆市,伊春市,佳木斯市,七台河市,牡丹江市,黑河市,绥化市,大兴安岭地区;上海市:上海市;江苏省:南京市,无锡市,徐州市,常州市,苏州市,南通市,连云港市,淮安市,盐城市,扬州市,镇江市,泰州市,宿迁市;浙江省:杭州市,宁波市,温州市,嘉兴市,湖州市,绍兴市,金华市,衢州市,舟山市,台州市,丽水市;安徽省:合肥市,芜湖市,蚌埠市,淮南市,马鞍山市,淮北市,铜陵市,安庆市,黄山市,滁州市,阜阳市,宿州市,六安市,亳州市,池州市,宣城市;福建省:福州市,厦门市,莆田市,三明市,泉州市,漳州市,南平市,龙岩市,宁德市;江西省:南昌市,景德镇市,萍乡市,九江市,新余市,鹰潭市,赣州市,吉安市,宜春市,抚州市,上饶市;山东省:济南市,青岛市,淄博市,枣庄市,东营市,烟台市,潍坊市,济宁市,泰安市,威海市,日照市,临沂市,德州市,聊城市,滨州市,菏泽市;河南省:郑州市,开封市,洛阳市,平顶山市,安阳市,鹤壁市,新乡市,焦作市,濮阳市,许昌市,漯河市,三门峡市,南阳市,商丘市,信阳市,周口市,驻马店市,济源市;湖北省:武汉市,黄石市,十堰市,宜昌市,襄阳市,鄂州市,荆门市,孝感市,荆州市,黄冈市,咸宁市,随州市,恩施土家族苗族自治州,仙桃市,潜江市,天门市,神农架林区;湖南省:长沙市,株洲市,湘潭市,衡阳市,邵阳市,岳阳市,常德市,张家界市,益阳市,郴州市,永州市,怀化市,娄底市,湘西土家族苗族自治州;广东省:广州市,韶关市,深圳市,珠海市,汕头市,佛山市,江门市,湛江市,茂名市,肇庆市,惠州市,梅州市,汕尾市,河源市,阳江市,清远市,东莞市,中山市,潮州市,揭阳市,云浮市;广西壮族自治区:南宁市,柳州市,桂林市,梧州市,北海市,防城港市,钦州市,贵港市,玉林市,百色市,贺州市,河池市,来宾市,崇左市;海南省:海口市,三亚市,三沙市,儋州市,五指山市,琼海市,文昌市,万宁市,东方市,定安县,屯昌县,澄迈县,临高县,白沙黎族自治县,昌江黎族自治县,乐东黎族自治县,陵水黎族自治县,保亭黎族苗族自治县,琼中黎族苗族自治县;重庆市:重庆市;四川省:成都市,自贡市,攀枝花市,泸州市,德阳市,绵阳市,广元市,遂宁市,内江市,乐山市,南充市,眉山市,宜宾市,广安市,达州市,雅安市,巴中市,资阳市,阿坝藏族羌族自治州,甘孜藏族自治州,凉山彝族自治州;贵州省:贵阳市,六盘水市,遵义市,安顺市,毕节市,铜仁市,黔西南布依族苗族自治州,黔东南苗族侗族自治州,黔南布依族苗族自治州;云南省:昆明市,曲靖市,玉溪市,保山市,昭通市,丽江市,普洱市,临沧市,楚雄彝族自治州,红河哈尼族彝族自治州,文山壮族苗族自治州,西双版纳傣族自治州,大理白族自治州,德宏傣族景颇族自治州,怒江傈僳族自治州,迪庆藏族自治州;西藏自治区:拉萨市,日喀则市,昌都市,林芝市,山南市,那曲市,阿里地区;陕西省:西安市,铜川市,宝鸡市,咸阳市,渭南市,延安市,汉中市,榆林市,安康市,商洛市;甘肃省:兰州市,嘉峪关市,金昌市,白银市,天水市,武威市,张掖市,平凉市,酒泉市,庆阳市,定西市,陇南市,临夏回族自治州,甘南藏族自治州;青海省:西宁市,海东市,海北藏族自治州,黄南藏族自治州,海南藏族自治州,果洛藏族自治州,玉树藏族自治州,海西蒙古族自治州;宁夏回族自治区:银川市,石嘴山市,吴忠市,固原市,中卫市;新疆维吾尔自治区:乌鲁木齐市,克拉玛依市,吐鲁番市,哈密市,昌吉回族自治州,博尔塔拉蒙古自治州,巴音郭楞蒙古自治州,阿克苏地区,克孜勒苏柯尔克孜自治州,喀什地区,和田地区,伊犁哈萨克自治州,塔城地区,阿勒泰地区,石河子市,阿拉尔市,图木舒克市,五家渠市,北屯市,铁门关市,双河市,可克达拉市,昆玉市,胡杨河市,新星市,白杨市;台湾省:台北市,新北市,桃园市,台中市,台南市,高雄市,基隆市,新竹市,嘉义市,新竹县,苗栗县,彰化县,南投县,云林县,嘉义县,屏东县,宜兰县,花莲县,台东县,澎湖县;香港特别行政区:香港特别行政区;澳门特别行政区:澳门特别行政区",Yi=Ir.split(";").map(e=>{const[t="",n=""]=e.split(":");return[t,n.split(",")]});function oi(e){return Yi.find(([t])=>t===e)?.[1]??[]}const jr=[["+852",8],["+853",8],["+65",8],["+886",9],["+44",10]];function Sa(e){return Array.from(String(e??"")).length}function Ft(e){return String(e||"").replace(/[\uFF01-\uFF5E]/g,t=>String.fromCharCode(t.charCodeAt(0)-65248)).replace(/\u3000/g," ").trim()}function Fn(e){const t=Ft(e);if(t.length>254||/\s/.test(t))return!1;const n=t.split("@");if(n.length!==2)return!1;const[o,s]=n;if(!o||!s||o.length>64||!s.includes("."))return!1;const i=/^[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+(?:\.[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+)*$/u.test(o),l=s.split(".").every(v=>/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(v));return i&&l}function Ko(e){const t=Ft(e);if(!t)return"";if(t.includes("@"))return Fn(t)?"email":"bad";const n=t.replace(/[\s\-()]/g,"");if(/^1[3-9]\d{9}$/.test(n))return"cn";if(!/^\+[1-9]\d{7,14}$/.test(n)||n.startsWith("+1")&&!/^\+1\d{10}$/.test(n)||n.startsWith("+86")&&!/^\+861[3-9]\d{9}$/.test(n))return"bad";const o=jr.find(([s])=>n.startsWith(s));return o&&n.length-o[0].length!==o[1]?"bad":"phone"}function Oa(e){const t=Ft(e);if(!t)return"请输入有效的手机号码";const n=Ko(t);if(n==="cn"||n==="phone")return"";const o=t.replace(/[\s\-()]/g,"");return/^\d{8,10}$/.test(o)?"非中国大陆号码请包含国家或地区区号，如 +852 9123 4567。":"请输入有效的手机号码"}function Do(e){const t=Ft(e);if(!t)return"请输入电子邮箱或手机号码";const n=Ko(t);if(n==="email"||n==="cn"||n==="phone")return"";if(t.includes("@"))return"请输入有效的电子邮箱";const o=t.replace(/[\s\-()]/g,"");return/^\d{8,10}$/.test(o)?"非中国大陆号码请包含国家或地区区号，如 +852 9123 4567。":"请输入有效的电子邮箱或手机号码"}function Ua(e){const t=Ft(e);if(!t)return"";if(t.includes("@"))return Fn(t)?t.replace(/^([^@])[^@]*(@.+)$/,"$1•••$2"):"••••";const n=t.replace(/[\s\-()]/g,""),o=/^(?:(\+86|0086))?(1\d{10})$/.exec(n);return o?`${o[1]?"+86 ":""}${o[2].slice(0,3)} •••• ${o[2].slice(-4)}`:Ko(t)==="phone"?`${n.slice(0,4)} •••• ${n.slice(-4)}`:"••••"}function si(e){return e.replace(/\D/g,"").slice(0,9).replace(/(\d{3})(?=\d)/g,"$1 ")}function ii(e){const t=Ft(e),n=t.replace(/[\s-]/g,"");return/^1[3-9]\d{9}$/.test(n)?`${n.slice(0,3)} ${n.slice(3,7)} ${n.slice(7)}`:t}const ks=["至少 8 个字符","至少一个字母（a-z 或 A-Z）","至少一个数字（0-9）","至少一个符号，如 ! @ # $ %"],Er="!@#$%^&*()_-+={}[]|\\:;\"'<>,.?/~`";function Is(e){if(!e)return"请设置密码";const t=Sa(e);if(t<8)return"密码至少需要 8 个字符";if(t>64)return"密码不能超过 64 个字符";const n=e.normalize("NFKC"),o=/[A-Za-z]/.test(n),s=/[0-9]/.test(n),i=Array.from(e).some(l=>Er.includes(l));return!o||!s||!i?"密码需要包含字母、数字和英文符号":""}function Xi(){return`
    <footer class="au-foot" aria-label="版权、法律与联系信息">
      <span class="au-copyright">© 2026 广州天环智能技术有限公司</span>
      <div class="au-foot-links">
        ${Pa?`<a href="${a(Pa)}" target="_blank" rel="noopener noreferrer">隐私和法律</a>`:""}
        <button type="button" data-act="open-contact">联系我们</button>
      </div>
    </footer>
  `}function Ji(e){return`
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
              <span class="au-contact-icon" aria-hidden="true">${xr}</span>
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
          <a class="au-dlg-btn au-dlg-btn--primary" href="mailto:support@pacom.cn">${kr}<span>发送邮件</span></a>
        </div>
      </section>
    </div>
  `}function An(e,t,n){const o=n.length>1?n.map(s=>`<span class="au-info-l au-info-li">${a(s)}</span>`).join(""):a(n[0]??"");return`
    <span class="au-field-info-wrap">
      <button type="button" class="au-field-info-trigger" data-info-trigger="${a(e)}" aria-label="${a(t)}" aria-expanded="false" aria-haspopup="dialog" aria-controls="${a(e)}">
        ${Sr}
      </button>
      <span id="${a(e)}" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="${a(t)}" hidden>
        <span class="ws-info-text">${o}</span>
      </span>
    </span>
  `}function Qi(){let e=null,t=null,n=null,o=null;function s(){if(!e||!t||t.hidden)return;if(!document.contains(e)){l(!1);return}const u=e.getBoundingClientRect(),y=t.getBoundingClientRect(),g=12,C=4;let m="top",k=u.top-y.height-C;k<g&&(m="bottom",k=u.bottom+C);let c=u.left+u.width/2-y.width/2;c=Math.max(g,Math.min(c,window.innerWidth-y.width-g)),t.dataset.side=m,t.style.top=`${Math.round(k)}px`,t.style.left=`${Math.round(c)}px`}function i(){t&&(n&&document.contains(n)?o&&o.parentNode===n?n.insertBefore(t,o):n.appendChild(t):t.parentNode===document.body&&t.remove(),n=null,o=null)}function l(u=!1){const y=e;e&&e.setAttribute("aria-expanded","false"),t&&(t.hidden=!0,i()),e=null,t=null,u&&y&&document.contains(y)&&y.focus({preventScroll:!0})}function v(u){const y=u.dataset.infoTrigger;if(!y)return;const g=document.getElementById(y);if(g){if(e===u&&!g.hidden){l(!1);return}l(!1),e=u,t=g,n=g.parentNode,o=g.nextSibling,g.parentNode!==document.body&&document.body.appendChild(g),u.setAttribute("aria-expanded","true"),g.hidden=!1,s()}}function h(u){if(!t||t.hidden)return;const y=u.target;y&&(t.contains(y)||e?.contains(y))||l(!1)}function f(u){u.key==="Escape"&&t&&!t.hidden&&(u.preventDefault(),u.stopPropagation(),l(!0))}function p(){s()}return document.addEventListener("pointerdown",h,!0),document.addEventListener("keydown",f,!0),window.addEventListener("resize",p),window.addEventListener("scroll",p,!0),{bind(u){u.querySelectorAll("[data-info-trigger]").forEach(y=>{y.dataset.infoBound!=="1"&&(y.dataset.infoBound="1",y.addEventListener("click",g=>{g.preventDefault(),v(y)}))})},close:l,isOpen:()=>!!(t&&!t.hidden),destroy(){l(!1),document.removeEventListener("pointerdown",h,!0),document.removeEventListener("keydown",f,!0),window.removeEventListener("resize",p),window.removeEventListener("scroll",p,!0)}}}function el(e){e.querySelectorAll("[data-space-resize]").forEach(t=>{t.dataset.resizeBound!=="1"&&(t.dataset.resizeBound="1",t.addEventListener("pointerdown",n=>{if(t.disabled)return;const o=t.dataset.spaceResize,s=o?document.getElementById(o):null;if(!(s instanceof HTMLTextAreaElement)||s.disabled)return;n.preventDefault();const i=n.clientY,l=s.getBoundingClientRect().height,v=parseFloat(getComputedStyle(s).minHeight)||72;try{t.setPointerCapture(n.pointerId)}catch{}const h=p=>{s.style.height=`${Math.max(v,Math.round(l+p.clientY-i))}px`},f=()=>{t.removeEventListener("pointermove",h),t.removeEventListener("pointerup",f),t.removeEventListener("pointercancel",f)};t.addEventListener("pointermove",h),t.addEventListener("pointerup",f),t.addEventListener("pointercancel",f)}),t.addEventListener("keydown",n=>{if(t.disabled||n.key!=="ArrowUp"&&n.key!=="ArrowDown")return;const o=t.dataset.spaceResize,s=o?document.getElementById(o):null;if(!(s instanceof HTMLTextAreaElement)||s.disabled)return;n.preventDefault();const i=parseFloat(getComputedStyle(s).minHeight)||72,l=Math.max(i,Math.round(s.getBoundingClientRect().height+(n.key==="ArrowDown"?16:-16)));s.style.height=`${l}px`}))})}function tl(e){const t=e.querySelector(".au-split"),n=e.querySelector(".au-left");if(!t||!n)return()=>{};const o=()=>{const l=n.scrollHeight-n.clientHeight-n.scrollTop;t.classList.toggle("has-scroll-more",l>6)};n.addEventListener("scroll",o,{passive:!0}),window.addEventListener("resize",o);const s=typeof ResizeObserver<"u"?new ResizeObserver(o):null;if(s){s.observe(n);const l=n.querySelector(".au-center");l&&s.observe(l)}o();const i=window.requestAnimationFrame(o);return()=>{window.cancelAnimationFrame(i),n.removeEventListener("scroll",o),window.removeEventListener("resize",o),s?.disconnect()}}function al(e,t="support@pacom.cn"){const n=e.querySelector('[data-act="copy-support"]');if(!n)return()=>{};let o=null;const s=()=>{navigator.clipboard?.writeText&&navigator.clipboard.writeText(t).catch(()=>{}),n.classList.add("is-copied"),n.innerHTML=`${Ki}<span>已复制</span>`,o!==null&&window.clearTimeout(o),o=window.setTimeout(()=>{o=null,document.contains(n)&&(n.classList.remove("is-copied"),n.innerHTML=`${oo}<span>复制</span>`)},1800)};return n.addEventListener("click",s),()=>{n.removeEventListener("click",s),o!==null&&(window.clearTimeout(o),o=null)}}function nl(e){if(!e)return()=>{};const t='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',n=o=>{if(o.key!=="Tab")return;const s=Array.from(e.querySelectorAll(t)).filter(h=>!h.closest("[hidden]")&&h.offsetParent!==null);if(s.length===0){o.preventDefault(),e.focus();return}const i=s[0],l=s[s.length-1],v=document.activeElement;o.shiftKey?(!v||v===i||!e.contains(v))&&(o.preventDefault(),l.focus()):(!v||v===l||!e.contains(v))&&(o.preventDefault(),i.focus())};return e.addEventListener("keydown",n),()=>{e.removeEventListener("keydown",n)}}const Ho={北京市:["北京市"],天津市:["天津市"],河北省:["石家庄市","唐山市","秦皇岛市","邯郸市","邢台市","保定市","张家口市","承德市","沧州市","廊坊市","衡水市"],山西省:["太原市","大同市","阳泉市","长治市","晋城市","朔州市","晋中市","运城市","忻州市","临汾市","吕梁市"],内蒙古自治区:["呼和浩特市","包头市","乌海市","赤峰市","通辽市","鄂尔多斯市","呼伦贝尔市","巴彦淖尔市","乌兰察布市","兴安盟","锡林郭勒盟","阿拉善盟"],辽宁省:["沈阳市","大连市","鞍山市","抚顺市","本溪市","丹东市","锦州市","营口市","阜新市","辽阳市","盘锦市","铁岭市","朝阳市","葫芦岛市"],吉林省:["长春市","吉林市","四平市","辽源市","通化市","白山市","松原市","白城市","延边朝鲜族自治州"],黑龙江省:["哈尔滨市","齐齐哈尔市","鸡西市","鹤岗市","双鸭山市","大庆市","伊春市","佳木斯市","七台河市","牡丹江市","黑河市","绥化市","大兴安岭地区"],上海市:["上海市"],江苏省:["南京市","无锡市","徐州市","常州市","苏州市","南通市","连云港市","淮安市","盐城市","扬州市","镇江市","泰州市","宿迁市"],浙江省:["杭州市","宁波市","温州市","嘉兴市","湖州市","绍兴市","金华市","衢州市","舟山市","台州市","丽水市"],安徽省:["合肥市","芜湖市","蚌埠市","淮南市","马鞍山市","淮北市","铜陵市","安庆市","黄山市","滁州市","阜阳市","宿州市","六安市","亳州市","池州市","宣城市"],福建省:["福州市","厦门市","莆田市","三明市","泉州市","漳州市","南平市","龙岩市","宁德市"],江西省:["南昌市","景德镇市","萍乡市","九江市","新余市","鹰潭市","赣州市","吉安市","宜春市","抚州市","上饶市"],山东省:["济南市","青岛市","淄博市","枣庄市","东营市","烟台市","潍坊市","济宁市","泰安市","威海市","日照市","临沂市","德州市","聊城市","滨州市","菏泽市"],河南省:["郑州市","开封市","洛阳市","平顶山市","安阳市","鹤壁市","新乡市","焦作市","濮阳市","许昌市","漯河市","三门峡市","南阳市","商丘市","信阳市","周口市","驻马店市","济源市"],湖北省:["武汉市","黄石市","十堰市","宜昌市","襄阳市","鄂州市","荆门市","孝感市","荆州市","黄冈市","咸宁市","随州市","恩施土家族苗族自治州","仙桃市","潜江市","天门市","神农架林区"],湖南省:["长沙市","株洲市","湘潭市","衡阳市","邵阳市","岳阳市","常德市","张家界市","益阳市","郴州市","永州市","怀化市","娄底市","湘西土家族苗族自治州"],广东省:["广州市","韶关市","深圳市","珠海市","汕头市","佛山市","江门市","湛江市","茂名市","肇庆市","惠州市","梅州市","汕尾市","河源市","阳江市","清远市","东莞市","中山市","潮州市","揭阳市","云浮市"],广西壮族自治区:["南宁市","柳州市","桂林市","梧州市","北海市","防城港市","钦州市","贵港市","玉林市","百色市","贺州市","河池市","来宾市","崇左市"],海南省:["海口市","三亚市","三沙市","儋州市","五指山市","琼海市","文昌市","万宁市","东方市","定安县","屯昌县","澄迈县","临高县","白沙黎族自治县","昌江黎族自治县","乐东黎族自治县","陵水黎族自治县","保亭黎族苗族自治县","琼中黎族苗族自治县"],重庆市:["重庆市"],四川省:["成都市","自贡市","攀枝花市","泸州市","德阳市","绵阳市","广元市","遂宁市","内江市","乐山市","南充市","眉山市","宜宾市","广安市","达州市","雅安市","巴中市","资阳市","阿坝藏族羌族自治州","甘孜藏族自治州","凉山彝族自治州"],贵州省:["贵阳市","六盘水市","遵义市","安顺市","毕节市","铜仁市","黔西南布依族苗族自治州","黔东南苗族侗族自治州","黔南布依族苗族自治州"],云南省:["昆明市","曲靖市","玉溪市","保山市","昭通市","丽江市","普洱市","临沧市","楚雄彝族自治州","红河哈尼族彝族自治州","文山壮族苗族自治州","西双版纳傣族自治州","大理白族自治州","德宏傣族景颇族自治州","怒江傈僳族自治州","迪庆藏族自治州"],西藏自治区:["拉萨市","日喀则市","昌都市","林芝市","山南市","那曲市","阿里地区"],陕西省:["西安市","铜川市","宝鸡市","咸阳市","渭南市","延安市","汉中市","榆林市","安康市","商洛市"],甘肃省:["兰州市","嘉峪关市","金昌市","白银市","天水市","武威市","张掖市","平凉市","酒泉市","庆阳市","定西市","陇南市","临夏回族自治州","甘南藏族自治州"],青海省:["西宁市","海东市","海北藏族自治州","黄南藏族自治州","海南藏族自治州","果洛藏族自治州","玉树藏族自治州","海西蒙古族自治州"],宁夏回族自治区:["银川市","石嘴山市","吴忠市","固原市","中卫市"],新疆维吾尔自治区:["乌鲁木齐市","克拉玛依市","吐鲁番市","哈密市","昌吉回族自治州","博尔塔拉蒙古自治州","巴音郭楞蒙古自治州","阿克苏地区","克孜勒苏柯尔克孜自治州","喀什地区","和田地区","伊犁哈萨克自治州","塔城地区","阿勒泰地区","石河子市","阿拉尔市","图木舒克市","五家渠市","北屯市","铁门关市","双河市","可克达拉市","昆玉市","胡杨河市","新星市","白杨市"],台湾省:["台北市","新北市","桃园市","台中市","台南市","高雄市","基隆市","新竹市","嘉义市","新竹县","苗栗县","彰化县","南投县","云林县","嘉义县","屏东县","宜兰县","花莲县","台东县","澎湖县"],香港特别行政区:["香港特别行政区"],澳门特别行政区:["澳门特别行政区"]},Lr=["办公","商业","酒店","医疗","教育","科研","文化体育","住宅","工业","数据中心","混合用途","其他"],ol={"Asia/Shanghai":"中国标准时间（UTC+08:00）","Asia/Hong_Kong":"香港时间（UTC+08:00）","Asia/Macau":"澳门时间（UTC+08:00）","Asia/Taipei":"台北时间（UTC+08:00）",UTC:"协调世界时（UTC）"},Cr=[...new Set([...Object.keys(ol),...Intl.supportedValuesOf?.("timeZone")??[]])],sl=e=>ol[e]??e;function qr(e){return{香港特别行政区:"Asia/Hong_Kong",澳门特别行政区:"Asia/Macau",台湾省:"Asia/Taipei"}[e]??"Asia/Shanghai"}const il={GCJ02:"GCJ-02",WGS84:"WGS 84",CGCS2000:"CGCS2000"};function Yo(e){return!!e&&Object.hasOwn(il,e)}function Bn(e){return Yo(e)?il[e]:e?"待核对":"未记录"}function Fs(e){return!!e&&Number.isFinite(e.lng)&&Math.abs(e.lng)<=180&&Number.isFinite(e.lat)&&Math.abs(e.lat)<=90}function js(e){return Fs(e)?`经度 ${e.lng.toFixed(6)}°，纬度 ${e.lat.toFixed(6)}°`:null}function Xo(e,t){return!e||!t?!e&&!t:e.lng===t.lng&&e.lat===t.lat&&e.crs===t.crs}function zo(e){return{lng:String(e?.lng??""),lat:String(e?.lat??""),crs:e?.crs??"",confirmed:!1,open:!1}}function Es(e,t){if(e.badInput)return{changed:!0,valid:!1,point:null};if(e.lng===String(t?.lng??"")&&e.lat===String(t?.lat??"")&&e.crs===(t?.crs??""))return{changed:!1,valid:!0,point:t??null};if(!e.lng.trim()&&!e.lat.trim())return{changed:!!t,valid:!0,point:null};if(!e.lng.trim()||!e.lat.trim()||!Yo(e.crs))return{changed:!0,valid:!1,point:null};const n={lng:Number(e.lng),lat:Number(e.lat),crs:e.crs};return{changed:!Xo(n,t),valid:Fs(n),point:n}}function Ar(){return`<div class="reg-address-control"><input id="reg-address" class="pacom-input" name="pAddr" type="text" role="combobox" aria-autocomplete="list"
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
    <div class="reg-position" hidden><span data-position-text></span><button type="button" data-map-address-only>仅保留地址</button></div>`}const fn=e=>Math.log(Math.tan(Math.PI/4+e*Math.PI/360)),Mr=e=>(2*Math.atan(Math.exp(e))-Math.PI/2)*180/Math.PI;function Kn(e,t){const n=e.bounds;return{lng:n.west+t.x*(n.east-n.west),lat:Mr(fn(n.north)+t.y*(fn(n.south)-fn(n.north))),crs:e.crs}}function vs(e,t){const n=e.bounds;return{x:(t.lng-n.west)/(n.east-n.west),y:(fn(t.lat)-fn(n.north))/(fn(n.south)-fn(n.north))}}function cn(e,t){if(!e||!Qn(t)||t.crs!==e.crs)return!1;const{west:n,east:o,south:s,north:i}=e.bounds;return t.lng>=n&&t.lng<=o&&t.lat>=s&&t.lat<=i}function Qn(e){return!!e&&Number.isFinite(e.lng)&&Math.abs(e.lng)<=180&&Number.isFinite(e.lat)&&Math.abs(e.lat)<85.1&&Yo(e.crs)}function _r(e,t,n,o,s,i,l,v){const h=ne=>e.querySelector(ne),f=h("[name=pAddr]"),p=h("#reg-places"),u=h("#reg-map"),y=h("[data-map-canvas]"),g=h("[data-map-image]"),C=h(".reg-map-pin"),m=h("[data-map-attribution]"),k=h("[data-map-toggle]"),c=h("[data-map-status]"),L=h("[data-search-status]");let _=!1;const ee=()=>v?v.preview():t.location;let te,pe=!1,Se=[],we=-1,W,re,F,ae,fe={x:.5,y:.5},ce=1,be=0,Le=0,Me=1,xe=1;const D=(ne,Be,me)=>Math.max(Be,Math.min(me,ne)),R=ne=>{L.textContent=ne,L.hidden=!ne};function B(){clearTimeout(W),re?.abort(),Se=[],we=-1,p.hidden=!0,f.setAttribute("aria-expanded","false"),f.removeAttribute("aria-activedescendant"),R("")}function X(){if(!pe||!te||!t.open||!y.clientWidth||!g.naturalWidth)return;const ne=y.clientWidth,Be=y.clientHeight,me=Math.max(ne/g.naturalWidth,Be/g.naturalHeight)*ce;Me=g.naturalWidth*me,xe=g.naturalHeight*me,be=D(ne/2-fe.x*Me,ne-Me,0),Le=D(Be/2-fe.y*xe,Be-xe,0),fe={x:(ne/2-be)/Me,y:(Be/2-Le)/xe},Object.assign(g.style,{width:Me+"px",height:xe+"px",left:be+"px",top:Le+"px"});const Oe=t.pending??ee();if(C.hidden=!cn(te,Oe),Oe&&!C.hidden){const Ne=vs(te,Oe);C.style.left=be+Ne.x*Me+"px",C.style.top=Le+Ne.y*xe+"px"}}function ve(){u.hidden=!t.open,k.setAttribute("aria-expanded",String(t.open)),h("[data-map-confirm]").disabled=!pe||!cn(te,t.pending),h("[data-map-use-address]").hidden=!t.nearby||!cn(te,t.pending),t.open&&pe&&t.pending&&!cn(te,t.pending)&&(c.textContent="落点未在当前底图内，请重新选点或仅保留地址。"),i()}async function Te(ne){F?.abort(),ae?.abort();const Be=F=new AbortController;te=void 0,pe=!1,g.hidden=!0,C.hidden=!0,m.hidden=!0,c.textContent="正在读取底图…",ve();try{if(!n)throw Error();const me=await n.frame({...o(),center:ne,zoom:t.zoom},Be.signal);if(Be.signal.aborted||l.aborted)return;const Oe=me.bounds;if(!Qn({lng:Oe.west,lat:Oe.north,crs:me.crs})||!Qn({lng:Oe.east,lat:Oe.south,crs:me.crs})||Oe.west>=Oe.east||Oe.south>=Oe.north)throw Error();const Ne=new URL(me.imageUrl,document.baseURI);if(Ne.origin!==location.origin||!/^https?:$/.test(Ne.protocol))throw Error();if(te=me,ce=1,fe=ne?.crs===me.crs?vs(me,ne):{x:.5,y:.5},g.src=Ne.href,await g.decode(),Be.signal.aborted||l.aborted)return;pe=!0,g.hidden=!1,m.replaceChildren();const ye=document.createElement("a");ye.textContent=me.attribution,/^https:\/\//.test(me.attributionUrl)&&(ye.href=me.attributionUrl,ye.target="_blank",ye.rel="noopener noreferrer"),me.extentLabel&&m.append(me.extentLabel+" · "),m.append(ye),m.hidden=!1;const Ge=ee();c.textContent=t.nearby||(t.pending?"请核对落点":Ge&&Ge.crs!==me.crs?`当前坐标为 ${Bn(Ge.crs)}，此底图为 ${Bn(me.crs)}。可重新选点。`:"点击地图选择位置"),X(),ve()}catch{if(Be.signal.aborted||l.aborted)return;c.textContent="此范围的底图暂不可用，可保留手填地址。",ve()}}function Ke(ne){t.beforeMap??={fields:s.snapshot(),needsReview:t.needsReview},B(),t.open=!0,ve(),Te(ne??t.pending??ee())}function J(ne){F?.abort(),ae?.abort(),t.open=!1,ne&&t.beforeMap&&(s.restore(t.beforeMap.fields),t.needsReview=t.beforeMap.needsReview),t.pending=void 0,t.nearby=void 0,t.beforeMap=void 0,ve(),k.focus({preventScroll:!0})}async function ge(ne,Be){t.pending=ne,t.source=Be,t.nearby=void 0,c.textContent="落点待确认",X(),ve(),ae?.abort();const me=ae=new AbortController;try{const Oe=await n?.reverse(ne,me.signal);if(me.signal.aborted||l.aborted)return;t.nearby=Oe?.address??Oe?.label,pe&&cn(te,t.pending)&&(c.textContent=t.nearby?"附近："+t.nearby:"落点待确认"),ve()}catch{!me.signal.aborted&&!l.aborted&&(c.textContent=pe&&cn(te,t.pending)?"附近地址暂不可用，可确认当前落点。":"附近地址暂不可用，可保留手填地址。")}}function he(ne){const Be=Se[ne];Be&&(B(),Qn(Be.point)&&(t.beforeMap??={fields:s.snapshot(),needsReview:t.needsReview}),s.apply(Be),t.needsReview=!!t.location,t.nearby=void 0,t.pending=void 0,Qn(Be.point)?(Ke(Be.point),ge(Be.point,"search"),y.focus({preventScroll:!0})):(v?.invalidate(),t.open&&J(!1),ve(),f.focus()))}function ie(){t.beforeMap=void 0,v?.invalidate(),B(),t.needsReview=!!t.location,t.pending=void 0,t.nearby=void 0,ae?.abort(),t.open&&(F?.abort(),t.open=!1),ve()}f.addEventListener("compositionstart",()=>{_=!0,B()}),f.addEventListener("compositionend",()=>{_=!1,G()}),f.addEventListener("input",G);function G(){ie();const ne=f.value.trim();if(_||ne.length<2||!n)return;const Be=re=new AbortController;W=setTimeout(async()=>{try{const me=await n.search(ne,o(),Be.signal);if(Be.signal.aborted||l.aborted)return;Se=me.slice(0,8),p.replaceChildren(),we=-1,Se.forEach((Oe,Ne)=>{const ye=document.createElement("div");ye.id="reg-place-"+Ne,ye.dataset.place=String(Ne),ye.setAttribute("role","option"),ye.setAttribute("aria-selected","false"),ye.textContent=Oe.label,p.append(ye)}),p.hidden=!Se.length,f.setAttribute("aria-expanded",String(!!Se.length)),R(Se.length?"":"未找到候选，可保留手填地址。")}catch{!Be.signal.aborted&&!l.aborted&&R("地址检索暂不可用，可保留手填地址。")}},250)}p.addEventListener("pointerdown",ne=>ne.preventDefault()),p.addEventListener("click",ne=>{const Be=ne.target.closest("[data-place]");Be&&he(Number(Be.dataset.place))}),f.addEventListener("blur",()=>B()),f.addEventListener("keydown",ne=>{if(_||ne.isComposing||ne.keyCode===229||!Se.length)return;if(ne.key==="Enter"&&we>=0){ne.preventDefault(),he(we);return}if(!["ArrowDown","ArrowUp"].includes(ne.key))return;ne.preventDefault(),we=D(we+(ne.key==="ArrowDown"?1:-1),0,Se.length-1),Array.from(p.children).forEach((me,Oe)=>me.setAttribute("aria-selected",String(Oe===we)));const Be=p.children[we];f.setAttribute("aria-activedescendant",Be.id),Be.scrollIntoView({block:"nearest"})}),k.onclick=()=>{t.open?J(!0):(Ke(),y.focus({preventScroll:!0}))},h("[data-map-confirm]").onclick=()=>{if(!pe||!t.pending||!cn(te,t.pending))return;const ne=t.pending,Be=t.location;(!Be?.confirmed||!Xo(Be,ne))&&(t.location={...ne,confirmed:!0,source:t.source,confirmedAt:new Date().toISOString()}),v?.reset(),t.needsReview=!1,J(!1)},h("[data-map-cancel]").onclick=()=>J(!0),h("[data-map-address-only]").onclick=()=>{t.location=void 0,v?.reset(),t.needsReview=!1,J(!1),f.focus()},h("[data-map-use-address]").onclick=()=>{t.nearby&&(f.value=t.nearby,i())};function Y(ne){!te||!pe||(te.extentLabel?(ce=D(ce*2**ne,1,8),X()):(t.zoom=D(t.zoom+ne,3,18),Te(Kn(te,fe))))}e.querySelectorAll("[data-map-zoom]").forEach(ne=>ne.onclick=()=>Y(Number(ne.dataset.mapZoom)));let ue;y.addEventListener("pointerdown",ne=>{!pe||ne.button!==0||ne.target.closest("button,a")||(y.setPointerCapture(ne.pointerId),ue={id:ne.pointerId,x:ne.clientX,y:ne.clientY,start:{...fe},moved:!1})}),y.addEventListener("pointermove",ne=>{if(!ue||ne.pointerId!==ue.id)return;const Be=ne.clientX-ue.x,me=ne.clientY-ue.y;Math.abs(Be)+Math.abs(me)>4&&(ue.moved=!0),ue.moved&&(fe={x:ue.start.x-Be/Me,y:ue.start.y-me/xe},X())}),y.addEventListener("pointercancel",()=>{ue=void 0}),y.addEventListener("pointerup",ne=>{if(!ue||ne.pointerId!==ue.id||!te||!pe)return;const Be=ue;if(ue=void 0,Be.moved){if(!te.extentLabel){const Oe={x:Be.start.x-(ne.clientX-Be.x)/Me,y:Be.start.y-(ne.clientY-Be.y)/xe};Te(Kn(te,Oe))}return}const me=y.getBoundingClientRect();ge(Kn(te,{x:D((ne.clientX-me.left-be)/Me,0,1),y:D((ne.clientY-me.top-Le)/xe,0,1)}),"map")}),y.addEventListener("keydown",ne=>{if(ne.target!==y||!te||!pe)return;if(ne.key==="Enter"||ne.key===" "){ne.preventDefault(),t.pending?h("[data-map-confirm]").focus():ge(Kn(te,fe),"map");return}const Be=+(ne.key==="ArrowRight")-+(ne.key==="ArrowLeft"),me=+(ne.key==="ArrowDown")-+(ne.key==="ArrowUp");if(Be||me){ne.preventDefault();const Oe=t.pending??ee(),Ne=Oe?.crs===te.crs?vs(te,Oe):fe,ye={x:D(Ne.x+Be*12/Me,0,1),y:D(Ne.y+me*12/xe,0,1)};fe=ye,ge(Kn(te,ye),"map")}else(ne.key==="+"||ne.key==="-")&&(ne.preventDefault(),Y(ne.key==="+"?1:-1))}),e.addEventListener("keydown",ne=>{_||ne.isComposing||ne.keyCode===229||ne.key!=="Escape"||p.hidden&&!t.open||(ne.preventDefault(),ne.stopPropagation(),p.hidden?J(!0):B())});const Ye=new ResizeObserver(X);return Ye.observe(y),l.addEventListener("abort",()=>{B(),F?.abort(),ae?.abort(),Ye.disconnect()},{once:!0}),t.open?Ke():ve(),{regionChanged:ie}}function ca(e,t){return e==="online"?{label:"在线",cls:"pacom-badge--online",dot:"pacom-dot--online"}:e==="degraded"?{label:"信号降级",cls:"pacom-badge--warning",dot:"pacom-dot--warning"}:e==="unknown"?{label:t?"状态未知":"待入网",cls:"pacom-badge--neutral",dot:"pacom-dot--offline"}:{label:"离线",cls:"pacom-badge--critical",dot:"pacom-dot--critical"}}function Fr(e){return{spatial:!!(e.createProject&&e.upsertFloor&&e.upsertZone),createBuilding:!!e.createBuildingWithFloors,createDevice:!!e.createDeploymentDevice,manageDevice:!!(e.updateDeploymentDevice&&e.deleteDeploymentDevice),lightMarkers:!!(e.addLightMarker&&e.deleteLightMarker),meshRoles:!!e.updateMeshRole,edgeSync:!!e.syncEdgeGateway,deviceParams:!!(e.getDeviceParams&&e.saveDeviceParams&&e.getFloorCurrentSignature),deviceGroups:!!(e.upsertDeviceGroup&&e.deleteDeviceGroup),floorDocs:!!e.attachFloorDoc,manageDocs:!!(e.deleteFloorDoc&&e.updateFloorDocCategory),manageConnections:!!(e.upsertConnection&&e.deleteConnection),restartEdge:!!e.restartEdgeService,stageSnapshot:!!e.saveDeliveryStageSnapshot,signOffDelivery:!!e.signOffDeliveryBatch,rejectDelivery:!!e.rejectDeliveryBatch,deferredFloors:!!e.toggleFloorDeferred}}function Xt(e){return(e instanceof Error?e.message:String(e)).replace(/^\s*(?:400|401|403|404|409|500)\s+[A-Z_]+:\s*/i,"").trim()}const Yn={project_config:{title:"项目配置",subtitle:"管理项目、楼宇、楼层图和功能区。",granularity:"project"},device_marking:{title:"设备标记",subtitle:"在楼层图上标记设备、灯点和回路，核对安装位置。",granularity:"floor"},device_list:{title:"设备清单",subtitle:"查看当前范围的设备、绑定关系和在线状态。",granularity:"floor"},device_groups:{title:"设备分组",subtitle:"维护端侧蓝牙 Mesh 自治联动组与云端业务分组，支持成员编排与群组试控。",granularity:"floor"},device_network:{title:"设备网络",subtitle:"查看无线蓝牙 Mesh 通信树与业务供能流向，执行网络体检与边缘网关同步。",granularity:"floor"},connections:{title:"系统接入",subtitle:"查看范围内的接入通道、端点和点位映射。",granularity:"floor"},acceptance:{title:"配置进度",subtitle:"核对本期楼层、待处理事项与交付记录。",granularity:"floor"}},To={pending:{label:"待测通",cls:"pacom-badge--neutral"},connected:{label:"已连通",cls:"pacom-badge--online"},degraded:{label:"通信降级",cls:"pacom-badge--warning"},disconnected:{label:"已断开",cls:"pacom-badge--critical"}},so={gateway:"网关 / 适配器",lighting:"照明回路",hvac:"暖通空调",sensor:"环境传感",meter:"智能电表"},Mn={lab:"实验区",office:"办公区",meeting:"会议室",corridor:"走廊 / 公区",utility:"机房 / 后勤",outdoor:"露台 / 活动区"},Ls=[{key:"sensor",label:"智能传感器",category:"sensor",defaultProxy:!0,defaultRelay:!1,hint:"建议每层启用 2–3 个 Proxy，空旷 20–30m 按需开 Relay"},{key:"panel_3",label:"三控开关面板",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"建议关闭 Proxy/Relay 防止广播干扰，自动生成回路灯点"},{key:"driver",label:"调光驱动器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"支持亮度调光，自动生成 1 个回路灯点"},{key:"breaker",label:"智能断路器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"用于非调光照明回路改造"},{key:"adapter",label:"蓝牙适配器",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"Mesh 网络收发中心，默认关闭 Proxy/Relay"},{key:"gateway",label:"边缘网关",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"承载云边同步与本地自治"},{key:"repeater",label:"纯中继器",category:"gateway",defaultProxy:!1,defaultRelay:!0,hint:"混凝土墙 / 拐角弱信号区专用中继，默认开启 Relay"},{key:"hvac",label:"空调内机",category:"hvac",defaultProxy:!1,defaultRelay:!1,hint:"经空调网关有线接入，不加入蓝牙 Mesh"},{key:"meter",label:"智能电表",category:"meter",defaultProxy:!1,defaultRelay:!1,hint:"经 485 / 通讯管理机有线接入"}],ll=[{key:"lab_std",label:"标准实验层",items:[{suffix:"东侧实验区",category:"lab"},{suffix:"西侧实验区",category:"lab"},{suffix:"核心走廊与管井",category:"corridor"}]},{key:"office_std",label:"标准办公层",items:[{suffix:"开放办公区",category:"office"},{suffix:"会议室",category:"meeting"},{suffix:"公共走廊与茶水区",category:"corridor"}]},{key:"lobby_1f",label:"首层大堂",items:[{suffix:"入口大堂与展厅",category:"corridor"},{suffix:"配电与后勤机房",category:"utility"}]},{key:"roof_plant",label:"屋面设备层",items:[{suffix:"空调主机区",category:"utility"},{suffix:"水泵与排风设备区",category:"utility"}]}],Cs=["bacnet_ip","modbus_tcp","modbus_rtu","knx","mqtt","dali"],Dr=new Set(["bacnet_ip","modbus_tcp","modbus_rtu","knx"]);function Ga(e){return!(e.category==="hvac"||e.category==="meter"||e.category!=="gateway"&&e.hardwareBinding&&Dr.has(e.hardwareBinding.protocol))}function rl(e){return`mesh-${e.replace(/[^a-z0-9]/gi,"").slice(-4).toLowerCase()||"01"}`}function jo(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面")||t.includes("屋顶")||t.includes("天面"))return 999;const n=t.match(/(-?\d+)/);if(!n)return 0;const o=Number(n[1]);return t.startsWith("B")||t.includes("地下")||t.includes("负")?-Math.abs(o):o}const li={一:1,二:2,三:3,四:4,五:5,六:6,七:7,八:8,九:9,十:10,十一:11,十二:12,十三:13,十四:14,十五:15,十六:16,十七:17,十八:18,十九:19,二十:20,二十一:21,二十二:22,二十三:23,二十四:24,二十五:25},qs={mesh_auto:["灯光联动组（传感-面板）","调光器群控组"],cloud_biz:["空调业务组","行政 / 标牌管控组","跨区综合管控组"]},zr=["竣工图纸","回路图纸","点位清单","设备手册","调试记录","其他资料"];function Tr(e){const t=e.toLowerCase();return t.endsWith(".xlsx")||t.endsWith(".xls")||t.endsWith(".csv")?"点位清单":t.endsWith(".doc")||t.endsWith(".docx")?"设备手册":t.endsWith(".dwg")||t.endsWith(".dxf")||t.endsWith(".png")||t.endsWith(".jpg")||t.endsWith(".jpeg")||t.endsWith(".webp")?"竣工图纸":t.endsWith(".pdf")?t.includes("手册")||t.includes("维保")?"设备手册":t.includes("回路")?"回路图纸":"竣工图纸":"其他资料"}function pn(e){const n=e.trim().replace(/\.[a-z0-9]{1,6}$/i,""),o=n.toUpperCase();if(/(?:^|[^A-Z0-9])(RF|ROOF)(?:[^A-Z0-9]|$)/.test(o)||/屋面|屋顶|天面/.test(n))return"RF";const s=o.match(/(?:^|[^A-Z0-9])B0*(\d+)F?(?:[^A-Z0-9]|$)/);if(s)return`B${Number(s[1])}`;const i=n.match(/(?:地下|负)(0*\d+|[一二三四五六七八九十]+)(?:层|楼)?/);if(i){const f=/^\d+$/.test(i[1])?Number(i[1]):li[i[1]];if(f)return`B${f}`}if(/首层|一层/.test(n))return"1F";const l=o.match(/(?:^|[^A-Z0-9])0*(\d+)F(?:[^A-Z0-9]|$)/);if(l)return`${Number(l[1])}F`;const v=o.match(/(?:^|[^A-Z0-9])F0*(\d+)(?:[^A-Z0-9]|$)/);if(v)return`${Number(v[1])}F`;const h=n.match(/(0*\d+|[一二三四五六七八九十]+)(?:层|楼)/);if(h){const f=/^\d+$/.test(h[1])?Number(h[1]):li[h[1]];if(f)return`${f}F`}return null}function cl(e){return new Promise((t,n)=>{const o=new FileReader;o.onload=()=>typeof o.result=="string"?t(o.result):n(new Error("无法读取图片内容")),o.onerror=()=>n(new Error(`读取文件「${e.name}」失败`)),o.readAsDataURL(e)})}async function Bo(e,t=1600,n=.82){if(!e.size||e.type&&!e.type.startsWith("image/"))throw new Error("请选择有效的楼层图或图片文件");const o=await cl(e);return typeof document>"u"?o:new Promise((s,i)=>{const l=new Image;l.onload=()=>{if(!l.naturalWidth||!l.naturalHeight){i(new Error("图片无法解码，请重新选择文件"));return}if(e.size<140*1024){s(o);return}try{const v=Math.min(1,t/Math.max(l.naturalWidth||1,l.naturalHeight||1)),h=Math.max(1,Math.round(l.naturalWidth*v)),f=Math.max(1,Math.round(l.naturalHeight*v)),p=document.createElement("canvas");p.width=h,p.height=f;const u=p.getContext("2d");if(!u){s(o);return}u.drawImage(l,0,0,h,f);const y=p.toDataURL("image/webp",n);s(y.length>0&&y.length<o.length?y:o)}catch{s(o)}},l.onerror=()=>i(new Error("图片无法解码，请移除后重新选择文件")),l.src=o})}function ri(e){const t=e.name.match(/\b((?:FCU|VAV|AHU|PAU|GW|AP|SW|DM)-\d+)\b/i);if(t?.[1])return t[1].toUpperCase();const n=e.name.replace(/^[A-Z]?\d+F\s*|[A-Z]?RF\s*|[A-Z]?B\d+\s*/i,"").trim()||e.name.trim();return n.length>9?`${n.slice(0,8)}…`:n}function dl(e,t,n){return e.status!=="frozen"?!1:!e.deviceCount||e.verifiedCount!==e.deviceCount||!t?!0:t.snapshotSource==="legacy_missing"||!t.configSignature||!t.fttPassedAt||!Nl(t.devices,e.deviceCount,n)}function Br(e,t){if(t.status!=="frozen")return!1;if(e.buildingDeliveries.some(i=>i.floorId===t.floorId&&i.id!==t.id&&i.status!=="draft"&&i.frozenAt>t.frozenAt)||e.planChangeAlerts[t.floorId]||e.edgeSyncByFloor[t.floorId]?.dirty)return!0;const o=e.deliverySnapshotMetaMap[t.id],s=e.floorCurrentSignatures[t.floorId];return!!(o&&o.snapshotSource!=="legacy_missing"&&s&&o.configSignature!==s)}function Ds(e,t){const n=e.floorCurrentSignatures[t];if(!n||e.floorGateReadErrors?.[t]||e.planChangeAlerts[t]||e.edgeSyncByFloor[t]?.dirty)return null;for(const o of e.buildingDeliveries){if(o.floorId!==t||o.status==="draft")continue;const s=e.deliverySnapshotMetaMap[o.id];if(s&&s.snapshotSource!=="legacy_missing"&&s.devices.length>0&&s.configSignature===n&&(o.status==="delivered"||!dl(o,s,e.isDemoMode?"demo":"live")))return{batch:o,status:o.status==="delivered"?"delivered":"frozen"}}return null}function Wa(e,t,n){const o=n??e.deliverySnapshotMetaMap[t.id]??null,s=e.floorCurrentSignatures[t.floorId],i=Br(e,t)||t.status==="frozen"&&!!(s&&o?.configSignature&&s!==o.configSignature),l=!i&&dl(t,o,e.isDemoMode?"demo":"live"),v=t.status==="draft"&&!!(o?.rejectedAt||o?.rejectReason),h=Ds(e,t.floorId),f=h?.batch.versionTag??"—";if(t.status==="delivered")return{actionLabel:"已交付",badgeLabel:"已交付",badgeCls:"pacom-badge--online",validityLabel:h?.batch.id===t.id?"当前有效（已签收交付）":"历史已交付（后续已有新变更）",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:f};if(t.status==="draft")return{actionLabel:v?"已退回整改":"阶段留档",badgeLabel:v?"已退回":"阶段留档",badgeCls:v?"pacom-badge--critical":"pacom-badge--warning",validityLabel:v?"已退回整改（不可签收）":"施工过程留档（不可签收）",superseded:!1,missingEvidence:!1,isRejected:v,canSignOff:!1,latestEffectiveVersion:f};if(i)return{actionLabel:"已冻结",badgeLabel:"已过期",badgeCls:"pacom-badge--neutral",validityLabel:"已过期（现场已变更或被新版替代）",superseded:!0,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:f};if(l)return{actionLabel:"已冻结",badgeLabel:"缺证据",badgeCls:"pacom-badge--warning",validityLabel:"缺原始证据或核验不完整（仅限查阅）",superseded:!1,missingEvidence:!0,isRejected:!1,canSignOff:!1,latestEffectiveVersion:f};const p=e.tree.floors.find(m=>m.id===t.floorId),u=e.tree.buildings.find(m=>m.id===p?.buildingId),y=e.session.scope,g=!!(s&&o?.configSignature===s&&!e.floorGateReadErrors?.[t.floorId]),C=e.deferredFloorIds.has(t.floorId);return{actionLabel:"已冻结",badgeLabel:g?C?"已暂缓":"待签收":"待核实",badgeCls:"pacom-badge--accent",validityLabel:g?C?"本层已暂缓本期交付":"当前有效（待接收方签收）":"尚未核实当前配置与交付条件，请重新读取",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!!(g&&!C&&y.canReceiveDelivery&&!y.allowedZoneIds?.length&&u?.projectId===t.projectId&&y.allowedProjectIds.includes(t.projectId)&&y.allowedBuildingIds.includes(u.id)&&y.allowedFloorIds.includes(t.floorId)),latestEffectiveVersion:f}}function pl(e,t,n){const o=n??zn(e,t);if(o.deviceLoadState==="forbidden")return{label:"无权查看",cls:"pacom-badge--warning",currentVersionTag:"",curDelivery:null};if(o.deviceLoadState==="error")return{label:"读取失败",cls:"pacom-badge--critical",currentVersionTag:"",curDelivery:null};const s=e.buildingDevicesByFloor.get(t)??(t===e.activeFloorId?e.floorDevices:[]),i=o.deferred?null:Ds(e,t),l=o.deferred?"本期不纳入":i?.status==="delivered"?"已交付":i?.status==="frozen"?"待签收":o.readyForFormalFreeze?"可正式冻结":o.planAlert?"换图待核对":s.length>0?!o.fttRecord&&!o.syncDirty&&o.placedCount===s.length&&o.boundVerifiedCount===s.length&&o.onlineCount===s.length?"待执行自检":"实施中":"待配置",v=o.deferred?"pacom-badge--neutral":i?.status==="delivered"||o.readyForFormalFreeze?"pacom-badge--online":i?.status==="frozen"?"pacom-badge--accent":s.length>0?"pacom-badge--warning":"pacom-badge--neutral";return{label:l,cls:v,currentVersionTag:i?.batch.versionTag??"",curDelivery:i}}function zn(e,t){const n=e.tree.floors.find(ee=>ee.id===t),o=e.floorDeviceLoadState?.[t],s=o?.state??"loaded",i=o?.message,l=s==="loaded"?e.buildingDevicesByFloor.get(t)??(t===e.activeFloorId?e.floorDevices:[]):[],v=e.deferredFloorIds.has(t),h=!!n?.plan,f=l.filter(ee=>!!ee.planPoint).length,p=l.filter(ee=>ee.physicalInstalled&&!!ee.hardwareBinding).length,u=l.filter(ee=>ee.connectivity==="online").length,y=e.edgeSyncByFloor[t]??(t===e.activeFloorId?e.edgeSync:void 0),g=!y||y.dirty||!y.lastSyncedAt,C=e.planChangeAlerts[t]??null,m=bn(n),k=e.floorFttRecords[t],c=k?.edgeSyncVersion!=null?k.edgeSyncVersion===y?.version:!!(k?.configSignature&&k.configSignature===e.floorCurrentSignatures?.[t]),L=!g&&!C&&!m&&c&&k?.floorId===t&&k.deviceCount===l.length&&Number.isFinite(Date.parse(k.passedAt))?k:null,_=[];return e.floorCurrentSignatures?.[t]||_.push("尚未读取楼层配置版本"),e.floorGateReadErrors?.[t]&&_.push(e.floorGateReadErrors[t]),e.session.scope.allowedZoneIds?.length&&_.push("全层验收需要完整楼层权限"),v||(s==="forbidden"?_.push(i||"无权查看本层设备（403）"):s==="error"?_.push(i||"设备列表加载失败"):(h||_.push("待上传平面底图"),l.length===0&&_.push("本层尚无登记设备"),l.length>0&&f<l.length&&_.push(`未标记 ${l.length-f} 台`),l.length>0&&p<l.length&&_.push(`待绑定或复核 ${l.length-p} 台`),l.length>0&&u<l.length&&_.push(`待入网或离线 ${l.length-u} 台`),g&&_.push("待同步边缘配置"),C&&_.push("换图后待核对点位"),m&&_.push("管理边界待复核"),n&&e.tree.zones.some(ee=>ee.floorId===t&&Tn(ee,n))&&_.push("功能区轮廓待复核"),l.length>0&&!L&&_.push("尚未通过全层自检（FTT）"))),{hasPlan:h,deviceLoadState:s,deviceLoadError:i,deviceCount:l.length,placedCount:f,boundVerifiedCount:p,onlineCount:u,syncDirty:g,planAlert:C,fttRecord:L,deferred:v,blockers:_,readyForFormalFreeze:!v&&s==="loaded"&&l.length>0&&_.length===0}}function Rr(e,t){return(e.pointMappings??[]).map(n=>{const o=t.find(l=>l.id===n.deviceId&&l.projectId===e.projectId&&(!e.floorId||l.floorId===e.floorId)),s=o?.telemetry[n.pointKey],i=!!s&&s.value!=null&&Number.isFinite(Date.parse(s.collectedAt));return{deviceId:o?.id??"",deviceName:o?.name??"设备资料不可用",pointName:s?.label??n.pointKey,value:i?`${s.value}${s.unit?" "+s.unit:""}`:"暂无采样",interval:"",lastSeen:i?s.collectedAt:"",quality:i?s.stale?"delayed":"online":"unknown"}})}function Jo(e,t){if(e.managedFloorMode==="selected")return[];const n=new Set(t.map(s=>pn(s.name)??s.name.toUpperCase())),o=[];for(let s=1;s<=e.aboveFloors;s+=1){const i=`${s}F`;n.has(i)||o.push({kind:"above",level:s,name:i})}for(let s=1;s<=e.belowFloors;s+=1){const i=`B${s}`;n.has(i)||o.push({kind:"below",level:-s,name:i})}return e.hasRoof&&!n.has("RF")&&o.push({kind:"roof",level:99,name:"RF"}),o}function gn(e,t){return`<button type="button" class="dep-info-btn" data-dep-info="${a(t)}" aria-label="${a(e)}" aria-expanded="false">${Fe("info",14)}</button>`}function Pr(e){const t=e.manual??zo(e.position.location),n=["CGCS2000","WGS84","GCJ02"];return`<details class="reg-coordinate-editor" data-manual-position ${t.open?"open":""}>
    <summary>手动输入坐标</summary>
    <div class="reg-region">
      <label><span class="reg-label">经度（°）</span><input class="pacom-input" type="number" step="any" min="-180" max="180" name="pLng" value="${a(t.lng)}"></label>
      <label><span class="reg-label">纬度（°）</span><input class="pacom-input" type="number" step="any" min="-90" max="90" name="pLat" value="${a(t.lat)}"></label>
    </div>
    <label><span class="reg-label">原始坐标系</span><select name="pCrs" class="pacom-select"><option value="">选择坐标来源</option>
      ${n.map(o=>`<option value="${o}" ${t.crs===o?"selected":""}>${Bn(o)}</option>`).join("")}</select></label>
    <p class="reg-hint" data-coordinate-error role="status" hidden></p>
    <div class="reg-manual-actions"><label data-manual-confirm hidden><input type="checkbox" name="pConfirmLocation"><span></span></label>
      <button type="button" class="reg-text-action" data-reset-coordinates hidden>撤销坐标修改</button></div>
  </details>`}function Or(e,t,n){const o=e.querySelector("[data-manual-position]"),s=m=>o.querySelector(`[name="${m}"]`),i=s("pLng"),l=s("pLat"),v=s("pConfirmLocation"),h=o.querySelector("[name=pCrs]"),f=o.querySelector("[data-manual-confirm]"),p=o.querySelector("[data-coordinate-error]"),u=o.querySelector("[data-reset-coordinates]");function y(){const m=zo(t.position.location);t.manual={...m,open:o.open},i.value=m.lng,l.value=m.lat,h.value=m.crs,v.checked=!1}function g(){o.hidden=t.position.open;const m=t.manual,k=m&&Es(m,t.position.location);u.hidden=!k?.changed,f.hidden=!(k?.changed&&k.valid),v.checked=!f.hidden&&!!m?.confirmed,f.querySelector("span").textContent=k?.point?"确认使用这组坐标":"确认清除项目坐标",p.hidden=!k?.changed||k.valid,p.textContent=!m?.crs&&m?.lng&&m.lat?"请选择这组坐标的原始坐标系。":"请成对填写有效经纬度，或同时清空两项。"}const C=m=>{t.manual||(t.manual=zo(t.position.location));const k=t.manual;(k.lng!==i.value||k.lat!==l.value||k.crs!==h.value)&&(k.confirmed=!1),Object.assign(k,{lng:i.value,lat:l.value,crs:h.value,open:o.open,badInput:i.validity.badInput||l.validity.badInput}),m.target===v&&(k.confirmed=v.checked),g()};return o.addEventListener("input",C),o.addEventListener("change",C),o.addEventListener("toggle",()=>{o.isConnected&&((t.manual??=zo(t.position.location)).open=o.open)}),u.onclick=()=>{y(),g(),n(),i.focus()},g(),{sync:g,reset:y,invalidate(){t.manual&&(t.manual.confirmed=!1)},preview(){const m=t.manual&&Es(t.manual,t.position.location);return m?.changed&&m.valid&&t.manual?.confirmed?m.point??void 0:t.position.location}}}function gs(e){return{requestId:crypto.randomUUID(),name:e?.name??"",projectType:e?.projectType??"",province:e?.province??"",city:e?.city??"",address:e?.address??"",timezone:e?e.timezone||"":"Asia/Shanghai",manualTimezone:!!e,description:e?.description??"",imageUrl:e?.imageUrl,position:{location:e?.location,needsReview:!1,open:!1,zoom:15}}}function Nr(e){const t=e.name.trim();return!t||e.position.needsReview||e.position.pending?null:{name:t,requestId:e.requestId,projectType:e.projectType||void 0,province:e.province||void 0,city:e.city||void 0,address:e.address.trim()||void 0,timezone:e.timezone,description:e.description.trim()||void 0,imageUrl:e.imageUrl||void 0,location:e.position.location}}function ul(e,t,n){const{location:o,pending:s,needsReview:i,open:l}=e.position,v=e.manual&&Es(e.manual,o),h=(p,u)=>({status:p,reason:u,next:void 0});if(s)return h("落点待确认","请确认落点，或仅保留地址");if(v?.changed){if(l)return h("已保留手工坐标草稿，请确认或取消地图选点。","请确认或取消地图选点");if(!v.valid||!e.manual?.confirmed)return h("手工坐标待确认","请核对手工坐标");const p=v.point?{...v.point,confirmed:!0,confirmedAt:n}:null;return{status:p?`待保存 · ${js(p)} · 坐标系 ${Bn(p.crs)}`:"保存后将清除项目坐标",reason:"",next:p}}if(i&&!(t?.location&&Xo(t.location,o)))return h("地址已更改，请重新核对落点","请确认落点，或仅保留地址");let f="";if(i)f="地址已更改，原落点将保留";else if(o){const p=js(o);f=p?`${o.confirmed?"已确认":"待核对"} · ${p} · 坐标系 ${Bn(o.crs)}`:"坐标无效，请核对"}else t?.location&&(f="保存后将清除项目坐标");return{status:f,reason:"",next:o}}function ci(e,t,n){const{reason:o,next:s}=ul(e,t,n);if(!e.name.trim()||o)return null;const i={};for(const l of["name","projectType","province","city","address","timezone","description"]){const v=e[l].trim();v!==(t[l]??"").trim()&&(i[l]=v)}return(e.imageUrl||"")!==(t.imageUrl||"")&&(i.imageUrl=e.imageUrl||""),(!Xo(s,t.location)||s?.confirmed&&!t.location?.confirmed)&&(i.location=s??null),i}function eo(e,t,n,o=s=>s){const s=t&&!e.includes(t)?[t,...e]:e;return(n===void 0?"":`<option value="">${a(n)}</option>`)+s.map(i=>`<option value="${a(i)}"${i===t?" selected":""}>${a(o(i))}</option>`).join("")}function di(e,t,n){const o=n?"编辑项目":"创建项目",s=n?"保存更改":"创建项目";return`<dialog class="dep-modal-scrim reg-dialog" data-modal-scrim role="dialog" aria-modal="true" aria-label="${o}">
    <form class="dep-modal-card dep-object-form reg-form" ${n?`data-save-project="${a(n.project.id)}"`:"data-create-project"} novalidate>
      <header class="dep-modal-head"><div><h3 class="dep-modal-title">${o}</h3>
        ${t?`<p class="reg-org">所属机构　${a(t)}</p>`:""}</div>
        <button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${Fe("x",16)}</button></header>
      <div class="dep-modal-body"><div class="reg-fields">
        <div class="dep-modal-error" role="alert" data-object-error>${a(e.saveError||n?.error||"")}</div>
        <div><label for="reg-name">项目名称</label><input class="pacom-input" name="pName" id="reg-name" required autofocus autocomplete="off"
          value="${a(e.name)}" aria-describedby="reg-name-error"><p id="reg-name-error" class="reg-error" hidden>请输入项目名称。</p></div>
        <div><label for="reg-type">项目类型</label><select id="reg-type" name="pType" class="pacom-select">${eo(Lr,e.projectType,"选择主要用途")}</select></div>
        <div role="group" aria-labelledby="reg-region-label"><span id="reg-region-label" class="reg-label">项目所在地</span><div class="reg-region">
          <select name="pProvince" class="pacom-select" aria-label="省级地区">${eo(Object.keys(Ho),e.province,"省级地区")}</select>
          <select name="pCity" class="pacom-select" aria-label="城市" ${e.province?"":"disabled"}>${eo(Ho[e.province]??[],e.city,"城市")}</select></div></div>
        <div><label for="reg-address">详细地址</label>${Ar()}${n?Pr(e):""}</div>
        <div><label for="reg-tz">项目时区</label><select id="reg-tz" name="pTimezone" class="pacom-select">${eo(Cr,e.timezone,n&&!e.timezone?"尚未设置":void 0,sl)}</select></div>
        <div><label for="reg-description">项目说明</label><div class="ws-textarea-shell"><textarea id="reg-description" name="pDescription" rows="2">${a(e.description)}</textarea>
          <button type="button" class="ws-resize" data-space-resize="reg-description" aria-controls="reg-description" aria-label="调整项目说明高度，使用上下方向键"></button></div></div>
        <div><span class="reg-label" id="reg-image-label">项目图片</span><div class="reg-drop" role="group" aria-labelledby="reg-image-label" data-reg-drop>
          <div data-object-preview><img alt="项目封面预览" ${e.imageUrl?`src="${a(e.imageUrl)}"`:"hidden"}></div>
          <div class="reg-drop-copy"><span data-image-caption>${a(e.filename||"支持 JPG、PNG、WebP")}</span><span role="status" data-image-status></span></div>
          <label class="pacom-btn reg-upload">${Fe("upload",16)}<span data-upload-caption>${e.imageUrl?"更换图片":"上传图片"}</span>
          <input type="file" name="${n?"projCoverUpload":"newProjCover"}" class="dep-file-input" accept="image/jpeg,image/png,image/webp" data-object-image="project" aria-label="${e.imageUrl?"更换图片":"上传图片"}"></label>
          <button type="button" class="reg-text-action" data-remove-photo ${e.imageUrl?"":"hidden"}>移除图片</button></div></div>
        ${n?.deleteSection??""}
      </div></div>
      <footer class="dep-modal-foot"><button type="button" class="pacom-btn dep-modal-cancel" data-close-modals>取消</button>
        <span class="reg-submit-wrap"><button type="submit" class="pacom-btn reg-primary" aria-disabled="true" ${n?"disabled":""} aria-describedby="reg-submit-reason">${s}</button><span role="tooltip" id="reg-submit-reason"></span></span></footer>
    </form></dialog>`}function Ur(e,t,n,o,s){const i=B=>e.querySelector(B),l=i("[name=pName]"),v=i("[name=pType]"),h=i("[name=pProvince]"),f=i("[name=pCity]"),p=i("[name=pAddr]"),u=i("[name=pTimezone]"),y=i("[name=pDescription]"),g=i("[type=submit]"),C=i(".dep-modal-body"),m=i("[data-object-error]"),k=i("[data-reg-drop]"),c=i("[data-object-image]"),L=i("[data-object-preview] img");let _=!1,ee=!1;const te=o.kind==="edit"?o.project:void 0,pe=te?Or(e,t,W):void 0,Se=i(".reg-position"),we=i("[data-position-text]");p.value=t.address;function W(){Object.assign(t,{name:l.value,projectType:v.value,province:h.value,city:f.value,address:p.value,timezone:u.value,description:y.value}),pe?.sync();const{status:B,reason:X}=ul(t,te);Se.hidden=!B,we.textContent=B;const ve=te&&ci(t,te);let Te="";_?Te=te?"正在保存项目":"正在创建项目":t.imageRead?Te="正在读取图片":t.name.trim()?X?Te=X:ve&&!Object.keys(ve).length&&(Te="尚无更改"):Te="请先填写项目名称",g.setAttribute("aria-disabled",String(!!Te)),g.disabled=te?!!Te:_,i("#reg-submit-reason").textContent=Te,g.textContent=te?_?"正在保存…":"保存更改":_?"正在创建…":"创建项目";const Ke=ee&&!t.name.trim();i("#reg-name-error").hidden=!Ke,l.setAttribute("aria-invalid",String(Ke))}function re(B,X,ve=!1){ve&&B&&!Array.from(h.options).some(Ke=>Ke.value===B)&&h.add(new Option(B,B)),h.value=B;const Te=Ho[B]??[];f.innerHTML=eo(Te,ve||Te.includes(X)?X:Te.length===1?Te[0]:"","城市"),f.disabled=!B,t.manualTimezone||(u.value=qr(B))}function F(B){B.province&&Object.hasOwn(Ho,B.province)&&re(B.province,B.city??""),B.point?p.value=B.address??B.label:p.value="",W()}const ae=_r(e,t.position,n,()=>({province:h.value,city:f.value}),{apply:F,snapshot:()=>({province:h.value,city:f.value,address:p.value,timezone:u.value}),restore:B=>{re(B.province,B.city,!0),p.value=B.address,t.manualTimezone||(u.value=B.timezone)}},W,s,pe);h.onchange=()=>{re(h.value,""),ae.regionChanged(),W()},f.onchange=()=>{ae.regionChanged(),W()},u.onchange=()=>{t.manualTimezone=!0,W()},e.addEventListener("input",W),e.addEventListener("change",W),el(e);function fe(){e.classList.toggle("reg-hidden-above",C.scrollTop>1),e.classList.toggle("reg-hidden-below",C.scrollHeight-C.clientHeight-C.scrollTop>1)}const ce=new ResizeObserver(fe);ce.observe(C),ce.observe(i(".reg-fields")),C.addEventListener("scroll",fe,{passive:!0}),s.addEventListener("abort",()=>ce.disconnect(),{once:!0});function be(){t.imageUrl?L.src=t.imageUrl:L.removeAttribute("src"),L.hidden=!t.imageUrl,i("[data-remove-photo]").hidden=!t.imageUrl,k.classList.toggle("reg-has-image",!!t.imageUrl);const B=t.imageUrl?"更换图片":"上传图片";i("[data-upload-caption]").textContent=B,c.setAttribute("aria-label",B),i("[data-image-caption]").textContent=t.filename||"支持 JPG、PNG、WebP"}const Le=i("[data-image-status]");function Me(){const B=t.imageRead;Le.textContent=B?"正在读取图片…":t.imageError||"",B&&B.then(()=>{s.aborted||t.imageRead||(be(),Le.textContent=t.imageError||"",W())})}function xe(B){if(!(!B||_)){if(t.imageRead=void 0,t.imageError="",!["image/jpeg","image/png","image/webp"].includes(B.type))t.imageError="请选择 JPG、PNG 或 WebP 图片。";else{const X=Bo(B,1400,.82).then(ve=>{t.imageRead===X&&(t.imageUrl=ve,t.filename=B.name)},ve=>{t.imageRead===X&&(t.imageError=ve instanceof Error?ve.message:"无法读取图片，请重新选择。")}).finally(()=>{t.imageRead===X&&(t.imageRead=void 0)});t.imageRead=X}Me(),W()}}c.oncancel=()=>c.focus({preventScroll:!0}),c.onchange=()=>{const B=c.files?.[0];c.value="",c.focus({preventScroll:!0}),xe(B)},i("[data-remove-photo]").onclick=()=>{t.imageRead=void 0,t.imageError="",t.imageUrl=t.filename=void 0,be(),Le.textContent="",W(),c.focus({preventScroll:!0})},k.onclick=B=>{!_&&!B.target.closest("label,button,input")&&c.click()};let D=0;const R=()=>{D=0,k.classList.remove("reg-drag-over"),Le.textContent=""};k.ondragenter=B=>{!B.dataTransfer?.types.includes("Files")||_||(B.preventDefault(),++D,k.classList.add("reg-drag-over"),Le.textContent="松开即可添加图片")},k.ondragover=B=>{B.dataTransfer?.types.includes("Files")&&(B.preventDefault(),B.dataTransfer.dropEffect=_?"none":"copy")},k.ondragleave=()=>{--D<=0&&R()},k.ondrop=B=>{B.preventDefault(),R(),_||xe(B.dataTransfer?.files[0])},e.onsubmit=async B=>{if(B.preventDefault(),_||t.imageRead)return;if(ee=!0,W(),g.getAttribute("aria-disabled")==="true"){t.name.trim()?t.position.open?i("[data-map-canvas]").focus():t.manual?i("[data-manual-position] > summary").focus():i("[data-map-toggle]").focus():l.focus();return}const X=e.ownerDocument.activeElement;_=!0,t.saveError=m.textContent="",W(),e.setAttribute("aria-busy","true"),e.inert=!0;try{if(o.kind==="edit"){const ve=ci(t,o.project,new Date().toISOString());ve&&Object.keys(ve).length&&await o.save(ve)}else{const ve=Nr(t);ve&&await o.save(ve)}}catch(ve){s.aborted||(t.saveError=m.textContent=ve instanceof Error?ve.message:"提交失败，请重试。",m.scrollIntoView({block:"nearest"}))}finally{s.aborted||(_=!1,e.removeAttribute("aria-busy"),e.inert=!1,W(),X instanceof HTMLElement&&e.contains(X)&&X.focus({preventScroll:!0}))}},be(),Me(),W()}function ml(e,t){const n=e.viewScope.level==="all-projects"&&e.tree.projects.find(o=>o.id===t.projectId);return[n&&n.name,t.name].filter(Boolean).join(" / ")}function Vr(e,t){const n=t==="device"?"新增设备":"新建分组",o=Go(e.tree,e.viewScope).map(s=>{const i=e.sortedBuildingFloors(s.id).reverse();return i.length?`<optgroup label="${a(ml(e,s))}">
      ${i.map(l=>`<option value="${a(l.id)}">${a(s.name+" / "+l.name)}</option>`).join("")}
    </optgroup>`:""}).join("");return`<dialog class="dep-modal-scrim" data-modal-scrim aria-label="${n}">
    <form class="dep-modal-card dep-modal-card--sm" data-target-floor-form>
      <div class="dep-modal-head">
        <h3 class="dep-modal-title">${n}</h3>
        <button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${Fe("x",16)}</button>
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
  </dialog>`}function Hr(e,t){const n=Go(e.tree,e.viewScope),o=e.activeNav==="device_marking"?"选择楼层，在对应图纸上标记设备。":e.activeNav==="device_groups"?"选择楼层，查看设备分组。":"选择楼层，查看设备网络和同步状态。";function s(i){const l=e.buildingDevicesByFloor.get(i.id)??[];if(e.activeNav==="device_groups"){const v=t.get(i.id);return v===void 0?"分组信息未提供":`${v} 个分组`}if(e.activeNav==="device_network"){const v=l.filter(h=>h.category==="gateway").length;return l.length?`${v} 网关 · ${l.length-v} 末端`:"暂无设备"}return i.plan?l.length?`${l.filter(v=>v.planPoint).length} / ${l.length} 台已标记`:"已传图 · 暂无设备":"待上传楼层图"}return`<section class="dep-floor-directory" aria-label="按楼宇选择楼层"><h3>选择楼层</h3><p class="pacom-row-sub">${o}</p>
    ${n.map(i=>{const l=e.sortedBuildingFloors(i.id).reverse();return`<section class="dep-directory-building"><header><h4>${a(ml(e,i))}</h4><span>${l.length} 个楼层</span></header>
        ${l.length?`<div class="dep-directory-floors">${l.map(v=>{const h=s(v);return`<button type="button" data-deploy-floor="${a(v.id)}" aria-label="${a(qa(e.tree,v.id,!0))}，${a(h)}">
            <strong>${a(v.name)}</strong><small>${a(h)}</small></button>`}).join("")}</div>`:'<p class="pacom-row-sub">尚无可用楼层</p>'}</section>`}).join("")}
    ${n.length?"":'<p class="pacom-empty-state">当前范围尚无可用楼宇</p>'}</section>`}function fl(e,t,n){const o=(s,i)=>`<button type="button" data-rail-scroll="${s}" aria-label="${i}">${Fe("chevron-down",12)}</button>`;return`<nav class="dep-floor-rail" aria-label="楼层选择器">${o("up","向上滚动楼层")}<div class="dep-rail-scroll"><div class="dep-rail-list" role="group" aria-label="选择楼层"><span class="dep-rail-slider" aria-hidden="true"></span>${e.map(s=>`<button type="button" data-${n}="${a(s.id)}" data-rail-pick aria-label="${a(s.name)}" aria-pressed="${s.id===t}" tabindex="${s.id===t?0:-1}">${a(s.name.replace(/^(\d+)F$/i,"$1"))}</button>`).join("")}</div></div>${o("down","向下滚动楼层")}</nav>`}function Wr(e,t){const n=e.location;if(!Fs(n)||!Yo(n.crs))return null;const o="".trim();if(!o)return null;const s=n.crs;if(o.includes("{lng}")||o.includes("{lat}"))return o.replaceAll("{lng}",encodeURIComponent(String(n.lng))).replaceAll("{lat}",encodeURIComponent(String(n.lat))).replaceAll("{name}",encodeURIComponent(e.name)).replaceAll("{crs}",encodeURIComponent(s));const i=o.includes("?")?"&":"?",l=new URLSearchParams({lng:String(n.lng),lat:String(n.lat),name:e.name,crs:s});return`${o}${i}${l}`}function pi(e,t,n=1){if(!e.naturalWidth||!e.naturalHeight||!t.clientHeight||!t.clientWidth)return;const o=.85*n*Math.min(t.clientWidth/e.naturalWidth,t.clientHeight/e.naturalHeight);e.style.width=`${e.naturalWidth*o}px`,e.style.height="auto",e.dataset.fitReady="true"}function Zr(e,t){const n=e.querySelector("[data-spatial-tree]"),o=n?.querySelector(".dep-tree-scene"),s=o?.querySelector("svg.dep-tree-edges"),i=e.querySelector(".dep-floor-workbench"),l=e.querySelector('[data-role="dep-stage"]'),v=e.querySelector(".dep-floor-rail"),h=v?.querySelector(".dep-rail-scroll"),f=Array.from(v?.querySelectorAll("[data-rail-pick]")??[]),p=f.find(_=>_.getAttribute("aria-pressed")==="true"),u=v?.querySelector(".dep-rail-slider");if(!o&&!i&&!l&&!v)return()=>{};u&&t.sliderY!==void 0&&(u.style.transition="none",u.style.transform=`translateY(${t.sliderY}px)`,u.getBoundingClientRect(),u.style.transition="");function y(){if(!o||!s)return;o.style.zoom=String(t.projectZoom);const _=o.querySelector(".dep-tree-root");if(!_)return;const ee=o.getBoundingClientRect(),te=_.getBoundingClientRect(),pe=t.projectZoom,Se=e.querySelector("[data-tree-zoom-label]");Se&&(Se.textContent=`${Math.round(100*pe)}%`);const we=Array.from(o.querySelectorAll(".dep-project-building-card")).map(W=>{const re=W.getBoundingClientRect(),F=te.right<re.left,ae=((F?te.right:te.left+te.width/2)-ee.left)/pe,fe=((F?te.top+te.height/2:te.bottom)-ee.top)/pe,ce=((F?re.left:re.left+re.width/2)-ee.left)/pe,be=((F?re.top+re.height/2:re.top)-ee.top)/pe;return`<path d="${F?`M${ae} ${fe} H${(ae+ce)/2} V${be} H${ce}`:`M${ae} ${fe} V${(fe+be)/2} H${ce} V${be}`}" class="${W.querySelector("[data-drill-building]")?.dataset.drillBuilding===t.activeBuilding?"is-active":""}"/>`}).join("");s.innerHTML!==we&&(s.innerHTML=we)}function g(){if(y(),p&&u&&(t.sliderY=p.offsetTop+(p.offsetHeight-32)/2,u.style.transform=`translateY(${t.sliderY}px)`),i){i.classList.toggle("is-detail-closed",!t.detail);const ee=i.querySelector(".dep-fit-area");ee&&i.querySelectorAll(".dep-zone-image img,.dep-boundary-map img").forEach(te=>pi(te,ee,t.floorZoom))}const _=l?.querySelector(".pacom-plan-img");_&&l&&pi(_,l)}function C(_){if(!h)return;const ee=h.getBoundingClientRect(),te=_.getBoundingClientRect();te.top<ee.top?h.scrollTop+=te.top-ee.top:te.bottom>ee.bottom&&(h.scrollTop+=te.bottom-ee.bottom)}v?.addEventListener("keydown",_=>{if(!(_.target instanceof HTMLButtonElement))return;const ee=f.indexOf(_.target);if(ee<0)return;const te={ArrowUp:ee-1,ArrowDown:ee+1,Home:0,End:f.length-1}[_.key];if(te===void 0)return;_.preventDefault();const pe=f[Math.max(0,Math.min(te,f.length-1))];f.forEach(Se=>{Se.tabIndex=Se===pe?0:-1}),pe.focus({preventScroll:!0}),C(pe)}),v?.querySelectorAll("[data-rail-scroll]").forEach(_=>_.onclick=()=>h?.scrollBy({top:(_.dataset.railScroll==="up"?-1:1)*Math.max(44,(h?.clientHeight??88)-44),behavior:"smooth"})),e.querySelectorAll("[data-spatial-zoom]").forEach(_=>_.onclick=()=>{const ee=o?"projectZoom":"floorZoom";t[ee]=_.dataset.spatialZoom==="reset"?1:Math.min(3,Math.max(.4,Math.round((t[ee]+Number(_.dataset.spatialZoom))*10)/10)),_.dataset.spatialZoom==="reset"&&n&&n.scrollTo(0,0),g()});const m=i?.querySelector("[data-floor-inspector]"),k=()=>{m&&(m.textContent=t.detail?"收起详情":"展开详情",m.setAttribute("aria-expanded",String(t.detail)))};m&&(m.onclick=()=>{t.detail=!t.detail,k(),g()},k());const c=new ResizeObserver(g);[o,i,i?.querySelector(".dep-fit-area"),l,h].forEach(_=>{_&&c.observe(_)});const L=new MutationObserver(()=>g());return i&&L.observe(i,{childList:!0,subtree:!0}),e.addEventListener("load",g,!0),n?.addEventListener("focusin",_=>{const ee=_.target.closest(".dep-project-building-card");ee&&(t.activeBuilding=ee.querySelector("[data-drill-building]")?.dataset.drillBuilding),y()}),g(),p&&C(p),n?.scrollTo(t.scrollLeft??0,t.scrollTop??0),()=>{n&&(t.scrollLeft=n.scrollLeft,t.scrollTop=n.scrollTop),c.disconnect(),L.disconnect(),e.removeEventListener("load",g,!0)}}function vl(){return`<div class="dep-spatial-tools" aria-label="画布工具"><button type="button" data-spatial-zoom="reset" aria-label="复位视角">${Fe("rotate-ccw",16)}</button><i aria-hidden="true"></i><button type="button" data-spatial-zoom="0.2" aria-label="放大">${Fe("plus",16)}</button><button type="button" data-spatial-zoom="-0.2" aria-label="缩小">${Fe("minus",16)}</button></div>`}function Ya(e,t,n="layers",o="deployment"){const s=o==="home"?"data-go-create-first-project":"data-open-new-proj";return`<section class="dep-first-project" aria-label="项目空状态">
    <span class="dep-first-icon" aria-hidden="true">${Fe(n,20)}</span>
    <h3>${e?"尚无项目":"暂无可访问的项目"}</h3>
    <p>${e?"创建项目后，即可添加楼宇并配置楼层。":"请联系机构管理员开通项目访问权限。"}</p>
    ${e&&t?`<button type="button" class="pacom-btn" ${s}="1">${Fe("plus",16)} 创建项目</button>`:o==="home"&&!e?'<button type="button" class="pacom-btn" data-go-account>查看账号与权限</button>':""}
  </section>`}function gl(e,t=e.floorDevices){if(!t.length)return'<p class="pacom-empty-state">当前范围没有匹配设备</p>';const n=new Map(e.floorDevices.map(i=>[i.id,i])),o=new Set(t.map(i=>i.category==="gateway"?i.id:i.hardwareBinding?.gatewayId??"")),s=i=>{const l=ca(i.connectivity,!!i.hardwareBinding),v=i.hardwareBinding,h=[e.tree.projects.find(f=>f.id===i.projectId)?.name,e.tree.buildings.find(f=>f.id===i.buildingId)?.name,e.tree.floors.find(f=>f.id===i.floorId)?.name].filter(Boolean).join(" / ");return`<button type="button" class="dep-graph-node" data-topo-jump="${a(i.id)}"><strong>${a(i.name)}</strong>${i.category==="gateway"?`<small>${a(h)}</small>`:""}<span>${a(e.getZoneLabel(i.logicalZoneId))} · ${a(l.label)}</span><small>${a(v?[v.protocol.toUpperCase(),v.networkAddress,v.portOrChannel].filter(Boolean).join(" / "):"待绑定")}</small></button>`};return`<div class="dep-binding-graph" aria-label="当前设备硬件绑定">${[...o].map(i=>{const l=n.get(i),v=t.filter(h=>h.category!=="gateway"&&(h.hardwareBinding?.gatewayId??"")===i);return`<div class="dep-graph-branch"><div class="dep-graph-root">${l?s(l):'<span class="dep-unknown-node">上游网关待登记</span>'}</div><ul class="dep-graph-targets">${v.map(h=>`<li data-binding-to="${a(h.id)}" class="${h.connectivity==="offline"?"is-offline":""}">${s(h)}</li>`).join("")}</ul></div>`}).join("")}</div>`}function Qo(e,t,n,o){return`<div class="dep-review-switch" role="group" aria-label="${a(e)}">${n.map(([s,i])=>`<button type="button" data-${t}="${a(s)}" aria-pressed="${s===o}">${a(i)}</button>`).join("")}</div>`}function ui(e,t,n){return e?t?"":`disabled title="${a(n)}"`:'disabled title="当前角色为只读权限"'}function Gr(e){const{tree:t,canEdit:n,caps:o,viewScope:s}=e;if(!t.projects.length)return Ya(n,o.spatial,"plug");const i=qn(e.connections,s,e.session.scope),l=s.level==="all-projects"?t.projects.length:1,v=l-e.unreadConnectionProjects,h=e.unreadConnectionProjects>0,f=h?`<div class="pacom-alert-banner" role="status">已读取 ${v} / ${l} 个项目的通道。${v?"下方为已读取项目的小计。":"当前无法确定通道和点位数量。"} <button type="button" class="pacom-btn" data-retry-connections>重新读取</button></div>`:"",p=W=>[t.projects.find(re=>re.id===W.projectId)?.name,t.buildings.find(re=>re.id===W.buildingId)?.name,t.floors.find(re=>re.id===W.floorId)?.name].filter(Boolean).join(" / "),u=W=>a(sr(W,s.level==="floor"?t.floors.find(re=>re.id===W.floorId)?.name:void 0)),y=e.connSearch.trim().toLowerCase(),g=i.filter(W=>(e.connStatusFilter==="all"||(e.connStatusFilter==="attention"?Vo(W):e.connStatusFilter===W.status))&&[W.name,W.protocol,W.endpoint,p(W)].some(re=>re.toLowerCase().includes(y))),C=i.filter(Vo),m=g.find(W=>W.id===e.expandedConnId),k=[...e.buildingDevicesByFloor.values()].flat(),c=ui(n,o.manageConnections,"接入服务尚未提供编辑能力"),L=ui(n,e.canDiagnose,"诊断服务尚未接通"),_=W=>{const re=Rr(W,k);return re.length?re.map(F=>`<div class="pacom-setting-row"><div><strong>${a(F.pointName)}</strong><div>${a(F.deviceName)} · ${a(F.value)} · ${a(F.lastSeen||"暂无采样时间")}${F.quality==="delayed"?" · 过期":""}</div></div>${F.deviceId?`<button class="pacom-btn" data-conn-jump-dev="${a(F.deviceId)}" data-conn-jump-floor="${a(k.find(ae=>ae.id===F.deviceId)?.floorId??"")}">定位设备</button>`:""}</div>`).join(""):'<p class="pacom-row-sub">尚无点位映射</p>'},ee=W=>`<div class="dep-conn-ops"><button type="button" class="pacom-btn" data-ping-conn="${a(W.id)}" ${L}>测通</button><button class="pacom-btn" data-toggle-conn-row-menu="${a(W.id)}" aria-label="更多通道操作" aria-expanded="${e.connMenuOpenId===W.id}">更多</button>${e.connMenuOpenId===W.id?`<div class="dep-conn-actions"><button class="pacom-btn" data-copy-endpoint="${a(W.id)}" data-endpoint-val="${a(W.endpoint)}">复制端点</button><button class="pacom-btn" data-edit-conn="${a(W.id)}" ${c}>编辑</button><button class="pacom-btn" data-del-conn="${a(W.id)}" ${c}>删除</button></div>`:""}</div>`,te=W=>`<span class="pacom-badge ${To[W.status]?.cls}">${To[W.status]?.label??"未知"}</span>`,pe=W=>i.reduce((re,F)=>re+F[W],0),Se=`<div class="pacom-table-wrap dep-conn-table-wrap"><table class="pacom-table"><thead><tr><th>通道</th><th>协议</th><th>端点</th><th>登记点数</th><th>状态</th><th>操作</th></tr></thead><tbody>${g.map(W=>`<tr><td><strong>${u(W)}</strong>${s.level!=="floor"?`<small>${a(p(W))}</small>`:""}</td><td>${a(W.protocol.toUpperCase())}</td><td>${a(W.endpoint)}</td><td>${W.collectedPoints} 采集 / ${W.calculatedPoints} 计算</td><td>${te(W)}</td><td><button class="pacom-btn" data-expand-conn="${a(W.id)}" aria-expanded="${m?.id===W.id}">点位</button>${ee(W)}</td></tr>${m?.id===W.id?`<tr class="pacom-table-detail-row"><td colspan="6">${_(W)}</td></tr>`:""}`).join("")}</tbody></table></div>`,we=`<div class="dep-review-split"><div class="dep-connection-graph">${g.map(W=>{const re=k.find(F=>F.id===W.gatewayId);return`<div class="dep-channel-path" data-channel="${a(W.id)}" data-state="${a(W.status)}"><span class="dep-graph-node ${re?"":"is-unknown"}">${a(re?.name??"网关映射待建立")}</span><i></i><button class="dep-graph-node" data-select-topo-conn="${a(W.id)}" aria-pressed="${m?.id===W.id}"><strong>${u(W)}</strong><small>${a(W.protocol.toUpperCase())} · ${a(W.endpoint)}</small>${te(W)}</button><i></i><span class="dep-graph-node ${W.pointMappings?.length?"":"is-unknown"}">${W.pointMappings?.length?`已映射 ${W.pointMappings.length} 个点位`:"点位映射待建立"}</span></div>`}).join("")}</div>${m?`<aside class="dep-review-detail"><button class="pacom-btn dep-close-detail" data-expand-conn="${a(m.id)}" aria-label="关闭通道详情">×</button><h3>${u(m)}</h3><p>${a(p(m))}</p><p>端点　${a(m.endpoint)}</p><p>最近心跳　${a(m.lastHeartbeatAt||"暂无记录")}</p>${_(m)}${ee(m)}${n?"":"<p>只读权限，可查看通道和点位。</p>"}</aside>`:""}</div>`;return`${f}<div class="dep-summary-strip"><span>通道连通 <b>${v?`${i.filter(W=>W.status==="connected").length} / ${i.length}`:"未知"}</b></span><span>登记采集点 <b>${v?pe("collectedPoints"):"未知"}</b></span><span>登记计算点 <b>${v?pe("calculatedPoints"):"未知"}</b></span></div>
    ${C.length?`<div class="dep-issue-line">${C.length} 条连接需检查 <button class="pacom-btn" data-inspect-connection="${a(C[0].id)}">查看异常连接</button></div>`:""}
    <div class="dep-review-toolbar">${Qo("接入视图","conn-view",[["list","清单"],["topology","拓扑"]],e.connViewMode)}<input class="pacom-input" type="search" data-conn-search placeholder="搜索通道或端点" aria-label="搜索通道或端点" value="${a(e.connSearch)}"><select class="pacom-select" data-conn-status-filter aria-label="通道状态">${["all","attention","connected","degraded","disconnected","pending"].map(W=>`<option value="${W}" ${e.connStatusFilter===W?"selected":""}>${W==="attention"?"异常（降级或断开）":To[W]?.label??"全部状态"}</option>`).join("")}</select></div>
    ${g.length?e.connViewMode==="list"?Se:we:`<div class="pacom-empty-state">${v?h?"已读取的结果中没有匹配通道":"当前范围没有匹配通道":"通道列表暂时不可用"}</div>`}`}function un(e){const t=e.viewScope;return Go(e.tree,t).flatMap(o=>e.sortedBuildingFloors(o.id).slice().reverse()).filter(o=>e.session.scope.allowedFloorIds.includes(o.id)&&(t.level!=="floor"||o.id===t.floorId))}function mi(e){const t=e.viewScope;return t.level==="all-projects"?"全部授权项目":[e.tree.projects.find(n=>n.id===t.projectId)?.name,t.level!=="project"&&e.tree.buildings.find(n=>n.id===t.buildingId)?.name,t.level==="floor"&&e.tree.floors.find(n=>n.id===t.floorId)?.name].filter(Boolean).join(" / ")}function Kr(e){const{tree:t,caps:n}=e,o=e.canEdit&&!e.session.scope.allowedZoneIds?.length;if(t.projects.length===0)return Ya(o,n.spatial,"clipboard-check");const s=un(e),i=D=>qa(t,D,e.viewScope.level==="all-projects"),l=e.buildingDeliveries.filter(D=>s.some(R=>R.id===D.floorId)),v=new Map(s.map(D=>[D.id,zn(e,D.id)])),h=s.filter(D=>!v.get(D.id)?.deferred),f=s.length-h.length,p=h.filter(D=>!!D.plan).length,u=h.filter(D=>v.get(D.id)?.deviceLoadState==="loaded"),y=h.length-u.length,g=u.flatMap(D=>e.buildingDevicesByFloor.get(D.id)??[]),C=g.filter(D=>!!D.planPoint).length,m=g.filter(D=>D.connectivity==="online").length,k=g.filter(D=>D.physicalInstalled&&!!D.hardwareBinding).length,c=u.filter(D=>v.get(D.id)?.deviceCount),L=c.filter(D=>e.edgeSyncByFloor[D.id]?.lastSyncedAt&&!e.edgeSyncByFloor[D.id]?.dirty).length,_=c.filter(D=>!!v.get(D.id)?.fttRecord).length,ee=u.filter(D=>!v.get(D.id)?.deviceCount),te=`${c.length} 层已有登记设备 · ${ee.length} 层待登记`,pe=y?[u.length?`已读 ${u.length} 层中，${te}`:"设备登记状态待核实",`${y} 层读取失败/无权`].join(" · "):te,Se=new Map(s.map(D=>[D.id,pl(e,D.id,v.get(D.id))])),we=h.filter(D=>Se.get(D.id)?.curDelivery?.status==="delivered").length,W=h.filter(D=>Se.get(D.id)?.curDelivery?.status==="frozen").length,re=h.filter(D=>v.get(D.id)?.readyForFormalFreeze&&!Se.get(D.id)?.curDelivery).length,F=[];re>0&&F.push(`待冻结 ${re} 层`),W>0&&F.push(`待签收 ${W} 层`),we>0&&F.push(`已交付 ${we} 层`);const ae=e.acceptanceFilter,fe=ae==="active"?c:ae==="pending"?ee:s,ce=[["底图",p,h.length,"层"],["设备标记",C,g.length,"台"],["现场核验",k,g.length,"台"],["设备在线",m,g.length,"台"],["边缘同步",L,c.length,"层"],["全层自检",_,c.length,"层"],["签收交付",we,h.length,"层"]],be=c.flatMap(D=>(e.buildingDevicesByFloor.get(D.id)??[]).flatMap(R=>{const B=R.planPoint?!R.hardwareBinding||!R.physicalInstalled?"待绑定或复核":R.connectivity!=="online"?"待恢复连接":"":"待标记";return B?[{floor:D,device:R,problem:B}]:[]})),Le=c.find(D=>!Se.get(D.id)?.curDelivery)??c.find(D=>Se.get(D.id)?.curDelivery?.status==="frozen")??h[0],Me=()=>{if(!Le)return"";const D=a(Le.id),R=(Te,Ke)=>`<div class="dep-issue-line"><span>下一步 · ${a(i(Le.id))}</span><button class="pacom-btn pacom-btn--primary" ${Ke}>${a(Te)}</button></div>`,B=v.get(Le.id),X=Se.get(Le.id)?.curDelivery;if(B.deviceLoadState!=="loaded")return B.deviceLoadState==="forbidden"?'<p class="pacom-row-sub">当前账号无权读取设备，请联系项目管理员。</p>':R("重新读取设备",'data-refresh-dep="1"');if(X?.status==="delivered")return"";if(X)return R("查看交付快照",`data-open-snapshot="${a(X.batch.id)}"`);if(!o)return"";if(!B.hasPlan||B.blockers.some(Te=>Te.includes("边界")||Te.includes("轮廓")))return R("查看楼层配置",`data-matrix-nav="project_config" data-matrix-floor="${D}"`);if(B.planAlert)return R("核对换图点位",`data-matrix-nav="device_marking" data-matrix-floor="${D}"`);const ve=be.find(Te=>Te.floor.id===Le.id);return ve?R(`处理 ${ve.device.name}`,`data-matrix-nav="device_marking" data-matrix-floor="${D}" data-matrix-device="${a(ve.device.id)}"`):B.deviceCount?B.syncDirty?R("检查边缘同步",`data-matrix-nav="device_network" data-matrix-floor="${D}"`):!B.fttRecord&&e.canDiagnose?R("执行全层自检",`data-floor-ftt="${D}"`):B.readyForFormalFreeze?R("冻结本层基线",`data-open-freeze-floor="${D}"`):"":R("登记设备",`data-matrix-nav="device_marking" data-matrix-floor="${D}"`)},xe=e.batchFttResult&&s.some(D=>D.id===e.batchFttResult?.floorId)&&!e.planChangeAlerts[e.batchFttResult.floorId]&&!e.edgeSyncByFloor[e.batchFttResult.floorId]?.dirty&&(e.batchFttResult.failed>0||e.floorFttRecords[e.batchFttResult.floorId])?e.batchFttResult:null;return`
    <div class="dep-review-toolbar"><span class="dep-range-summary">${new Set(s.map(D=>D.buildingId)).size} 栋楼宇 · ${s.length} 个楼层</span>${Qo("配置进度视图","progress-view",[["checks","配置进度"],["history","交付与签收"]],e.progressView)}</div>
    ${e.progressView==="checks"?`
    <div class="dep-progress-card"><h3>本期部署进度</h3><p class="pacom-row-sub">本期纳入 ${h.length} 层 · 暂缓 ${f} 层 · ${pe}</p>
    <div class="dep-progress-steps">${ce.map(([D,R,B,X])=>{const ve=y>0&&D!=="底图",Te=ve?u.length&&B&&D!=="签收交付"?`已读 ${R} / ${B} ${X} · 部分楼层未读取`:"数据未读全":B?`${R} / ${B} ${X}`:"不适用";return`<div><span>${D}</span><strong>${Te}</strong>${B&&!ve?`<progress aria-label="${D}" value="${R}" max="${B}"></progress>`:""}</div>`}).join("")}</div>
    </div>
    ${e.viewScope.level==="floor"?Me():""}
    ${be.length?`<section class="dep-section-card"><h3>待处理设备 <span class="pacom-row-sub">${be.length} 台</span></h3>${be.map(({floor:D,device:R,problem:B})=>`<button class="dep-blocker-row" data-matrix-nav="device_marking" data-matrix-floor="${a(D.id)}" data-matrix-device="${a(R.id)}"><strong>${a(R.name)}</strong><span>${a(i(D.id))} · ${B}</span>${Fe("chevron-right",14)}</button>`).join("")}</section>`:""}
    ${xe?`<div class="pacom-banner ${xe.failed===0?"pacom-banner--ok":"pacom-banner--critical"}">
            <div class="pacom-banner-text">
              <span class="pacom-banner-title">最近全层自检（${e.isDemoMode?"演示模拟回读":"FTT"} ｜ ${a(xe.floorName)} ｜ ${xe.ranAt}）</span>
              <span class="pacom-banner-sub">通过 ${xe.passed}/${xe.total} 台${xe.failedNames.length?` ｜ 异常：${a(xe.failedNames.join("、"))}`:e.isDemoMode?" ｜ 演示环境验证通过，允许正式冻结":" ｜ 已完成状态回读与安全复位"}</span>
            </div>
            <button type="button" class="pacom-drawer-close" data-dismiss-ftt="1" aria-label="关闭自检提示">${Fe("x",14)}</button>
          </div>`:""}

    <section class="pacom-section">
      <div class="pacom-section-head">
        <div>
          <h2 class="pacom-section-title">楼层部署明细</h2>
          <span class="pacom-row-sub">${F.length>0?`当前验收进展：${F.join(" ｜ ")} ｜ `:""}选择楼层对应工序可继续配置。</span>
        </div>
        <div class="pacom-tabs" role="tablist" aria-label="验收楼层筛选">
          ${[["all","全部楼层",s.length],["active","已登记设备",c.length],["pending","待登记设备",ee.length]].map(([D,R,B])=>{const X=D==="all"||!y?B:u.length?`已读 ${B}`:"待核实";return`<button type="button" class="pacom-tab" role="tab" aria-selected="${ae===D}" id="dep-accept-tab-${D}" aria-controls="dep-accept-floor-panel" data-acc-filter="${D}">${R} ${X}</button>`}).join("")}
        </div>
      </div>

          <div class="pacom-table-card" role="tabpanel" id="dep-accept-floor-panel" aria-labelledby="dep-accept-tab-${ae}">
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
                  ${fe.length===0?`<tr><td colspan="7"><div class="pacom-empty-state" style="padding:32px 16px;">${y&&ae!=="all"?"<strong>已读范围内暂无匹配楼层</strong><span>切换至全部楼层可查看尚未核实的记录。</span>":"<strong>当前筛选无楼层</strong><span>可切换至全部楼层，或在项目配置中添加楼宇和楼层。</span>"}</div></td></tr>`:fe.map(D=>{const R=e.buildingDevicesByFloor.get(D.id)??[],B=t.zones.filter(Y=>Y.floorId===D.id),X=v.get(D.id),ve=R.some(Y=>Y.connectivity!=="online"&&!Ga(Y)),Te=ve?"device_list":"device_network",Ke=Se.get(D.id),J=Ke.curDelivery,ge=e.buildingDeliveries.find(Y=>Y.floorId===D.id&&Y.status!=="draft"),he=Ke.label,ie=Ke.cls,G=n.deferredFloors&&!J;return`
                              <tr style="${X.deferred?"opacity:0.65;":""}">
                                <td>
                                  <div class="dep-matrix-floor-head">
                                    <strong>${a(i(D.id))}</strong>
                                    <span class="pacom-row-sub">${D.areaSqm?`${D.areaSqm} m²`:"待补面积"}</span>
                                  </div>
                                  ${Ke.currentVersionTag?`<div class="pacom-row-sub dep-nowrap">${a(Ke.currentVersionTag)}</div>`:ge?`<div class="pacom-row-sub dep-nowrap">历史 ${a(ge.versionTag)}</div>`:""}
                                </td>
                                <td>
                                  <button type="button" class="dep-matrix-btn" data-matrix-nav="project_config" data-matrix-floor="${a(D.id)}">
                                    <span class="pacom-dot ${X.planAlert?"pacom-dot--warning":X.hasPlan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                    <span>${X.planAlert?"换图待核对":X.hasPlan?`已传图 ｜ ${B.length} 区`:"待传底图"}</span>
                                  </button>
                                </td>
                                <td>
                                  ${X.deviceLoadState!=="loaded"?`<span class="pacom-row-sub" style="color:var(--pacom-status-critical);">${X.deviceLoadState==="forbidden"?"无权查看":"读取失败"}</span>`:`<button type="button" class="dep-matrix-btn" data-matrix-nav="device_marking" data-matrix-floor="${a(D.id)}">
                                        <span class="pacom-dot ${R.length>0&&X.placedCount===R.length&&!X.planAlert?"pacom-dot--online":R.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${R.length>0?`${X.placedCount}/${R.length}`:o?"登记设备":"暂无设备"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  ${X.deviceLoadState!=="loaded"?'<span class="pacom-row-sub">—</span>':`<button type="button" class="dep-matrix-btn" ${R.length?"":"disabled"} data-matrix-nav="${Te}" data-matrix-floor="${a(D.id)}" ${ve?'data-matrix-offline="1"':""}>
                                        <span class="pacom-dot ${R.length>0&&X.onlineCount===R.length?"pacom-dot--online":R.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${R.length>0?`${X.onlineCount}/${R.length}`:"—"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  ${X.deviceLoadState!=="loaded"?'<span class="pacom-row-sub">—</span>':`<button type="button" class="dep-matrix-btn" ${R.length?"":"disabled"} data-matrix-nav="device_list" data-matrix-floor="${a(D.id)}">
                                        <span class="pacom-dot ${R.length>0&&X.boundVerifiedCount===R.length?"pacom-dot--online":R.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${R.length>0?`${X.boundVerifiedCount}/${R.length}`:"—"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  <span class="pacom-badge ${ie}" title="${a(X.blockers.join("；"))}">${he}</span>
                                </td>
                                <td>
                                  <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                    ${G?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-toggle-defer-floor="${a(D.id)}" data-defer-next="${X.deferred?"0":"1"}" ${o?"":'disabled title="当前角色为只读权限"'}>${X.deferred?"恢复纳入":"暂缓本期"}</button>`:""}
                                    ${!X.deferred&&R.length>0?`
                                        <button type="button" class="pacom-btn pacom-btn--sm" data-floor-ftt="${a(D.id)}" ${!o||!e.canDiagnose||X.blockers.some(Y=>!Y.includes("FTT"))?`disabled title="${a(X.blockers.filter(Y=>!Y.includes("FTT")).join("、")||"当前无法执行自检")}"`:""}>自检</button>
                                        ${J?.status==="delivered"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${a(J.batch.id)}">查看交付</button>`:J?.status==="frozen"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${a(J.batch.id)}">${Wa(e,J.batch).canSignOff&&n.signOffDelivery?"去签收":"查看快照"}</button>`:`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-freeze-floor="${a(D.id)}" ${o?"":'disabled title="当前角色为只读权限"'}>${X.readyForFormalFreeze?"冻结":"留档"}</button>`}`:""}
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
          ${gn("冻结、留档与签收说明","存在待补项时仅可保存「阶段留档」；本期楼层完成底图、点位、绑定、连通、同步及逐台自检后可生成「已冻结」正式基线；正式基线可查看逐设备不可变快照并由接收方执行「签收交付（已交付）」。")}
        </h2>
        <span class="pacom-row-sub">当前范围 ${l.length} 条记录</span>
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
              ${l.length===0?'<tr><td colspan="6"><div class="pacom-empty-state" style="padding:28px 16px;"><strong>当前范围暂无交付冻结或阶段留档记录</strong><span>完成设备核验与全层自检后，可从配置进度冻结当前楼层。</span></div></td></tr>':l.map(D=>{const R=i(D.floorId),B=Wa(e,D),X=e.deliverySnapshotMetaMap[D.id];return`
                          <tr style="${B.superseded?"opacity:0.72;":""}">
                            <td>
                              <div style="font-weight:450;">${a(D.versionTag)}</div>

                            </td>
                            <td>${a(R)}</td>
                            <td><strong>${D.verifiedCount}</strong> / ${D.deviceCount} 台</td>
                            <td>
                              <div>${a(D.frozenBy)}${B.isRejected&&X?.rejectedBy?` → ${a(X.rejectedBy)}退回`:""}</div>
                              <div class="pacom-row-sub">${a(D.note??"—")}</div>
                            </td>
                            <td><span class="pacom-badge ${B.badgeCls}">${B.badgeLabel}</span><div class="pacom-row-sub">${B.actionLabel} · ${a(B.validityLabel)}</div>${D.status==="frozen"&&(B.missingEvidence||B.superseded)?"<strong>历史冻结 · 当前不可签收</strong>":""}</td>
                            <td>
                              <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                ${B.canSignOff&&n.signOffDelivery?`<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" data-open-snapshot="${a(D.id)}">去签收</button>`:`<button type="button" class="pacom-btn pacom-btn--sm" data-open-snapshot="${a(D.id)}">${D.status==="delivered"?"查看交付":"查看快照"}</button>`}
                              </div>
                            </td>
                          </tr>`}).join("")}
            </tbody>
          </table>
        </div>
      </div>
    </section>`}
  `}function fi(e,t){if(!(t instanceof HTMLElement)||!e.contains(t))return;const n=[...t.attributes].find(s=>s.name==="name"||s.name.startsWith("data-"))??[...t.attributes].find(s=>["id","aria-label","type"].includes(s.name));if(!n)return;const o=`${t.localName}[${CSS.escape(n.name)}="${CSS.escape(n.value)}"]`;return{selector:o,index:[...e.querySelectorAll(o)].indexOf(t)}}function bs(e,t){const n=t&&e.querySelectorAll(t.selector)[t.index];return!n||n.matches(":disabled")||!n.getClientRects().length?!1:(n.focus({preventScroll:!0}),n===document.activeElement)}function Yr(e){const t=new Map,n=()=>[...e.querySelectorAll("dialog[data-modal-scrim], dialog[data-lightbox-scrim]")],o=s=>s?.getAttribute("aria-label")??"";return function(){const i=n().filter(g=>g.open),l=i.at(-1),v=document.activeElement,h=fi(l??e,v),f=v?.closest('[role="tab"]')?.closest('[role="tablist"]')?.getAttribute("aria-label"),p=v?.closest("[popover]")?.id,u=p?e.querySelector(`[popovertarget="${CSS.escape(p)}"]`):v?.closest('[role="menu"]')?.closest(".dep-l2-more-wrap")?.querySelector("[data-toggle-l2-more]"),y=fi(e,u??null);return function(){if(!e.isConnected)return;const C=n(),m=C.at(-1),k=l&&!C.some(L=>o(L)===o(l)),c=k?t.get(o(l)):void 0;for(const L of i)C.some(_=>o(_)===o(L))||t.delete(o(L));m&&!i.some(L=>o(L)===o(m))&&t.set(o(m),y??h);for(const L of C)i.some(_=>o(_)===o(L))&&L.setAttribute("data-redrawn",""),L.showModal();if(m){if(k&&bs(m,c)||o(m)===o(l)&&bs(m,h))return;(m.querySelector('[autofocus], input:not(:disabled):not([type="hidden"]):not([type="file"]):not([type="checkbox"]):not([type="radio"]), select:not(:disabled), textarea:not(:disabled)')??m.querySelector("button:not(:disabled)"))?.focus({preventScroll:!0})}else k?bs(e,c)||(e.querySelector("[data-open-new-proj]:not(:disabled)")??e.querySelector("[data-project-config-heading]")??e.querySelector('.pacom-unified-item[aria-current="true"]'))?.focus({preventScroll:!0}):f&&e.querySelector(`[role="tablist"][aria-label="${CSS.escape(f)}"]`)?.querySelector('[role="tab"][aria-selected="true"]')?.focus({preventScroll:!0})}}}function Xr(e,t){const n=[...t.querySelectorAll("dialog:modal")].at(-1);if(!n||e.key!=="Tab")return;const o=[...n.querySelectorAll("button, input, select, textarea, a[href], summary, [tabindex]")].filter(l=>l.tabIndex>=0&&!l.matches(":disabled")&&l.getClientRects().length&&getComputedStyle(l).visibility==="visible"),s=o[0],i=o.at(-1);(!n.contains(document.activeElement)||document.activeElement===(e.shiftKey?s:i))&&(e.preventDefault(),(e.shiftKey?i:s)?.focus())}function Dn(e,t){return e==="roof"?{kind:e,level:Ot.roofLevel,name:"RF"}:e==="below"?{kind:e,level:-t,name:`B${t}`}:{kind:e,level:t,name:`${t}F`}}function vi(e){if(e==="RF")return Dn("roof",Ot.roofLevel);const t=/^(\d+)F$/.exec(e),n=/^B(\d+)$/.exec(e),o=t??n;if(!o)return null;const s=Number(o[1]),i=t?"above":"below";return!Number.isSafeInteger(s)||s<1||s>Ot[i]?null:Dn(i,s)}function Wo(e){if(e.floorMode!=="whole"&&e.floorMode!=="selected")return{ok:!1,field:"floorMode",error:"请选择整栋或指定楼层。"};const t=[];if(e.floorMode==="whole"){const n=e.above.trim(),o=e.below.trim();if(!/^\d+$/.test(n)||Number(n)>Ot.above)return{ok:!1,field:"above",error:`地上层数请填写 0–${Ot.above} 的整数；仅管理地下楼层时填 0。`};if(o&&(!/^\d+$/.test(o)||Number(o)>Ot.below))return{ok:!1,field:"below",error:`地下层数请填写 0–${Ot.below} 的整数，未填写表示无地下楼层。`};for(let s=1;s<=Number(n);s+=1)t.push(Dn("above",s));for(let s=1;s<=Number(o);s+=1)t.push(Dn("below",s));if(e.hasRoof&&t.push(Dn("roof",Ot.roofLevel)),!t.length)return{ok:!1,field:"above",error:"请至少设置一个地上、地下或屋顶楼层。"}}else{const n=e.selectedFloors.normalize("NFKC").trim().toUpperCase();if(!n)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"};if(n.length>4096)return{ok:!1,field:"selectedFloors",error:"楼层输入过长，请缩短后重试。"};const s=n.replace(/\s*[-~～—–至]\s*/g,"-").split(/[\s,，、;；]+/).filter(Boolean);if(s.length>Ot.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${Ot.total} 个楼层。`};const i=new Set;for(const l of s){const v=l.split("-"),h=vi(v[0]??""),f=v.length===2?vi(v[1]??""):null;if(!h||v.length>2||v.length===2&&(!f||h.kind!==f.kind||h.kind==="roof"))return{ok:!1,field:"selectedFloors",error:`“${l}”不是有效楼层。支持 1F–${Ot.above}F、B1–B${Ot.below}、RF；范围请使用同类楼层，如 7F-9F。`};const p=[];if(f){const u=Math.min(Math.abs(h.level),Math.abs(f.level)),y=Math.max(Math.abs(h.level),Math.abs(f.level));for(let g=u;g<=y;g+=1)p.push(Dn(h.kind,g))}else p.push(h);for(const u of p){if(i.has(u.name))return{ok:!1,field:"selectedFloors",error:`楼层 ${u.name} 重复，请删除重复项或重叠范围。`};i.add(u.name),t.push(u)}if(t.length>Ot.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${Ot.total} 个楼层。`}}if(!t.length)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"}}return t.sort((n,o)=>n.level-o.level),{ok:!0,floors:t,aboveFloors:Math.max(0,...t.filter(n=>n.kind==="above").map(n=>n.level)),belowFloors:Math.max(0,...t.filter(n=>n.kind==="below").map(n=>-n.level)),hasRoof:t.some(n=>n.kind==="roof")}}function za(e){return e?`<div class="dep-modal-error" role="alert">${a(e)}</div>`:""}function gi(e,t,n){const o="楼宇外观 / 白模图",s=e?"bldImgUpload":"newBldImg",i=e?"替换图片":t?"更换":"上传";return`<div class="dep-object-image">
    <div class="dep-object-image-preview dep-object-image-preview--building" data-object-preview>
      ${t?`<img src="${a(t)}" alt="楼宇外观预览" />`:Fe("layers",20)}
    </div>
    <div class="dep-object-image-copy"><strong>${o}${e?"":"（选填）"}</strong><div class="pacom-row-sub">支持 JPG / PNG / WebP</div></div>
    <label class="pacom-btn pacom-btn--sm"><span data-image-caption>${i}</span>
      <input name="${s}" type="file" accept="image/jpeg,image/png,image/webp" class="dep-file-input" data-object-image="building" aria-label="${i}，${o}" ${n?"":"disabled"} />
    </label>
  </div>`}function bi(e,t){const n=e==="proj"?"项目":"楼宇";return`<section class="dep-object-danger" aria-label="危险操作">
    <div><strong class="dep-field-label">危险操作</strong><p id="dep-delete-reason-${e}" class="pacom-row-sub" data-delete-reason role="status" tabindex="-1"></p></div>
    <div><button type="button" class="pacom-btn" data-retry-object-inventory hidden>重新核查</button>
    <button type="button" class="pacom-btn pacom-btn--danger" data-delete-${e}="${a(t)}" aria-describedby="dep-delete-reason-${e}" disabled>删除${n}</button></div>
  </section>`}function bl(e){if(!e.floorMode)return'<span class="pacom-row-sub">选择管理范围后，预览将创建的楼层。</span>';const t=Wo(e);return t.ok?`<span class="dep-field-label">将创建 ${t.floors.length} 个楼层</span>
    <div class="pacom-row-sub" style="overflow-wrap:anywhere; max-height:112px; overflow-y:auto;">${a(t.floors.map(n=>n.name).join("、"))}</div>`:`<span class="pacom-row-sub">${a(t.error)}</span>`}const hi=new WeakSet;function Jr(e){if(!e.matches("[data-create-bld]")||hi.has(e))return;hi.add(e);const t=s=>e.querySelector(`[name="${s}"]`)?.value??"",n=()=>{const s=e.querySelector('[name="bFloorMode"]:checked')?.value,i=s==="whole"||s==="selected"?s:"",l=e.dataset.floorPlanReadonly==="true",v={floorMode:i,above:t("bAbove"),below:t("bBelow"),hasRoof:e.querySelector('[name="bRoof"]')?.checked??!1,selectedFloors:t("bSelectedFloors")};e.querySelectorAll("[data-project-floor-panel]").forEach(u=>{const y=u.dataset.projectFloorPanel===i;u.hidden=!y,u.querySelectorAll("input").forEach(g=>{g.disabled=l||!y,g.required=y&&(g.name==="bAbove"||g.name==="bSelectedFloors"),g.removeAttribute("aria-invalid")})});const h=Wo(v);if(!h.ok&&i){const u={floorMode:"bFloorMode",above:"bAbove",below:"bBelow",selectedFloors:"bSelectedFloors"}[h.field];e.querySelector(`[name="${u}"]`)?.setAttribute("aria-invalid","true")}const f=e.querySelector("[data-project-floor-preview]"),p=bl(v);f&&f.innerHTML!==p&&(f.innerHTML=p)},o=s=>{s.target instanceof HTMLInputElement&&s.target.matches("[data-project-floor-input]")&&n()};e.addEventListener("input",o),e.addEventListener("change",o),n()}function Qr(e){const{tree:t,canEdit:n,caps:o}=e,s=[];let i="";const l=t.projects.find(f=>f.id===e.activeProjectId)??t.projects[0]??null,v=t.buildings.find(f=>f.id===e.activeBuildingId)??(l?t.buildings.find(f=>f.projectId===l.id):null)??null;if(e.showNewProjectModal&&e.registration&&s.push(di(e.registration,e.organizationName??e.session.orgName??"")),e.showEditProjectModal&&e.registration&&l&&s.push(di(e.registration,e.organizationName??e.session.orgName??"",{project:l,deleteSection:bi("proj",l.id),error:e.modalError})),e.showNewBuildingModal&&l){const f=e.bldFormDraft,p={floorMode:f?.floorMode??"",above:f?.above??"",below:f?.below??"",hasRoof:f?.hasRoof??!1,selectedFloors:f?.selectedFloors??""},u=n&&o.createBuilding,y=u?"":"disabled",g=u&&p.floorMode==="whole"?"":"disabled",C=u&&p.floorMode==="selected"?"":"disabled";s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新建楼宇">
        <form class="dep-modal-card dep-object-form" data-create-bld="${a(l.id)}" data-floor-plan-readonly="${!u}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新建楼宇（${a(l.name)}）</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Fe("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            <div class="dep-modal-error" data-object-error role="alert">${a(e.modalError)}</div>
            ${gi(!1,f?.imageUrl,u)}
            <div class="dep-param-grid">
              <label class="dep-field"><span class="dep-field-label">楼宇名称</span><input class="pacom-input" name="bName" placeholder="如：G栋" value="${a(f?.name??"")}" required ${y} /></label>
              <label class="dep-field"><span class="dep-field-label">总建筑面积（m²，选填）</span><input class="pacom-input" name="bArea" type="number" min="0.1" step="0.1" placeholder="填写实际建筑面积" value="${a(f?.area??"")}" ${y} /></label>
            </div>
            <fieldset style="border:0; margin:0; padding:0; min-width:0;">
              <legend class="dep-field-label" style="padding:0; margin-bottom:10px;">管理范围</legend>
              <div style="display:flex; align-items:center; gap:24px; flex-wrap:wrap; font-size:14px;">
                <label style="display:inline-flex; align-items:center; gap:8px; cursor:pointer;"><input type="radio" name="bFloorMode" value="whole" data-project-floor-input="1" ${p.floorMode==="whole"?"checked":""} required ${y} />整栋</label>
                <label style="display:inline-flex; align-items:center; gap:8px; cursor:pointer;"><input type="radio" name="bFloorMode" value="selected" data-project-floor-input="1" ${p.floorMode==="selected"?"checked":""} required ${y} />指定楼层</label>
              </div>
            </fieldset>
            <div data-project-floor-panel="whole" ${p.floorMode==="whole"?"":"hidden"}>
              <div class="dep-param-grid">
                <label class="dep-field"><span class="dep-field-label">地上层数</span><input class="pacom-input" name="bAbove" type="number" min="0" max="${Ot.above}" step="1" placeholder="填写实际层数" value="${a(p.above)}" data-project-floor-input="1" aria-describedby="new-building-floor-preview" ${p.floorMode==="whole"?"required":""} ${g} /></label>
                <label class="dep-field"><span class="dep-field-label">地下层数（选填）</span><input class="pacom-input" name="bBelow" type="number" min="0" max="${Ot.below}" step="1" placeholder="留空表示无地下楼层" value="${a(p.below)}" data-project-floor-input="1" aria-describedby="new-building-floor-preview" ${g} /></label>
              </div>
              <label style="display:inline-flex; align-items:center; gap:8px; margin-top:12px; font-size:14px; cursor:pointer;"><input type="checkbox" name="bRoof" data-project-floor-input="1" ${p.hasRoof?"checked":""} ${g} />包含屋顶层（RF）</label>
            </div>
            <div data-project-floor-panel="selected" ${p.floorMode==="selected"?"":"hidden"}>
              <label class="dep-field"><span class="dep-field-label">管理楼层</span><input class="pacom-input" name="bSelectedFloors" value="${a(p.selectedFloors)}" placeholder="如：7F、9F 或 B1、7F-9F、RF" maxlength="4096" data-project-floor-input="1" aria-describedby="new-building-floor-format new-building-floor-preview" ${p.floorMode==="selected"?"required":""} ${C} /></label>
              <span id="new-building-floor-format" class="pacom-row-sub">可只填一层；多个楼层用顿号或逗号分隔，连续楼层可写为 7F-9F。</span>
            </div>
            <div id="new-building-floor-preview" data-project-floor-preview="1" role="status" aria-live="polite" aria-atomic="true" style="display:grid; gap:4px;">${bl(p)}</div>
            <label class="dep-field"><span class="dep-field-label">地上标准层面积（m²，选填）</span><input class="pacom-input" name="bStdFloorArea" type="number" min="0.1" step="0.1" placeholder="仅预填本次创建的地上楼层" value="${a(f?.stdFloorArea??"")}" ${y} /></label>
          </div>
          <div class="dep-modal-foot">
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" data-project-floor-submit="1" disabled>创建楼宇</button>
            </div>
          </div>
        </form>
      </dialog>`)}const h=e.editingBuildingId?t.buildings.find(f=>f.id===e.editingBuildingId)??null:null;if(h){const f=e.bldFormDraft,p=e.sortedBuildingFloors(h.id),u=h.managedFloorMode==="selected",y=Jo(h,p);s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="编辑楼宇">
        <form class="dep-modal-card dep-object-form" data-save-building="${a(h.id)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">编辑楼宇：${a(h.name)}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Fe("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            <div class="dep-modal-error" data-object-error role="alert">${a(e.modalError)}</div>
            ${gi(!0,f?.imageUrl??h.imageUrl,n&&o.spatial)}
            <div class="dep-param-grid">
              <label class="dep-field"><span class="dep-field-label">楼宇名称</span><input class="pacom-input" name="bName" value="${a(f?.name??h.name)}" required ${n?"":"disabled"} /></label>
              <label class="dep-field"><span class="dep-field-label">总建筑面积 (m²)</span><input class="pacom-input" name="bArea" type="number" min="0" step="any" value="${a(f?.area??h.areaSqm??"")}" placeholder="选填" ${n?"":"disabled"} /></label>
              ${u?"":`
                <label class="dep-field"><span class="dep-field-label">规划地上层数</span><input class="pacom-input" name="bAbove" type="number" min="0" max="${Ot.above}" value="${a(f?.above??h.aboveFloors)}" ${n?"":"disabled"} /></label>
                <label class="dep-field"><span class="dep-field-label">规划地下层数</span><input class="pacom-input" name="bBelow" type="number" min="0" max="${Ot.below}" value="${a(f?.below??h.belowFloors)}" ${n?"":"disabled"} /></label>
              `}
            </div>
            <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap;">
              ${u?'<span class="pacom-row-sub">指定楼层由本栋楼层清单维护。</span>':`<label style="display:inline-flex; align-items:center; gap:8px; font-size:14px; cursor:pointer;"><input type="checkbox" name="bRoof" ${f?.hasRoof??h.hasRoof?"checked":""} ${n?"":"disabled"} />含屋面层 (RF)</label>`}
              ${y.length>0?`<span class="pacom-row-sub">已建 ${p.length} 个楼层，待补齐 ${y.length} 层。</span>`:`<span class="pacom-row-sub">已建 ${p.length} 个楼层</span>`}
            </div>
            ${bi("building",h.id)}
          </div>
          <div class="dep-modal-foot">
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" disabled>保存更改</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(e.showNewFloorModal&&v){const f=e.floorFormDraft;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新增楼层">
        <form class="dep-modal-card dep-modal-card--sm" data-create-floor="${a(v.id)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新增楼层（${a(v.name)}）</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Fe("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${za(e.modalError)}
            <div class="dep-param-grid">
              <label class="dep-field"><span class="dep-field-label">楼层名称</span><input class="pacom-input" name="fName" placeholder="如：23F / B1 / RF" value="${a(f?.name??"")}" required /></label>
              <label class="dep-field"><span class="dep-field-label">建筑面积 (m²)</span><input class="pacom-input" name="fArea" type="number" step="0.1" placeholder="选填" value="${a(f?.area??"")}" /></label>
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
      </dialog>`)}if(e.showBatchModal&&v){const f=e.sortedBuildingFloors(v.id),{counts:p,duplicates:u,missing:y,ready:g}=Zi(e.pendingBatchUploads,f),C=p.size,m=u.size>0,k=Array.from(p.keys()).filter(c=>!!f.find(L=>L.id===c)?.plan).length;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="批量导入平面底图">
        <div class="dep-modal-card dep-modal-card--wide">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">批量导入楼层图</h3><span class="pacom-row-sub">${a(e.tree.projects.find(c=>c.id===v.projectId)?.name??"")} / ${a(v.name)}</span>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Fe("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${za(e.modalError)}
            <div class="dep-upload-drop" data-batch-dropzone="${a(v.id)}" style="padding:22px; flex-direction:column; align-items:center; text-align:center; gap:8px; ${e.batchDropActive?"border-color:var(--pacom-accent-solid); background:var(--pacom-accent-soft);":""}">
              <strong style="font-size:14px; font-weight:450;">拖拽多张平面图到此区域，或点击选择文件</strong>
              <span class="pacom-row-sub">自动识别 01F、02F平面、首层、屋面、RF、地下室B1 等中英文文件名，支持手动调整目标楼层</span>
              <label class="pacom-btn" style="cursor:${!n||!o.spatial?"not-allowed":"pointer"}; margin-top:4px; opacity:${!n||!o.spatial?"0.45":"1"};">
                <span>选择多张图片</span>
                <input type="file" name="batchFloorPlans" accept="image/*" multiple data-batch-upload-floors="${a(v.id)}" class="dep-file-input" aria-label="选择多张楼层图" ${e.batchBusy||!n||!o.spatial?"disabled":""} />
              </label>
            </div>
            ${m?`<div class="pacom-banner pacom-banner--critical" style="padding:10px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">检测到 ${u.size} 个目标楼层被多张文件重复匹配</span>
                       <span class="pacom-banner-sub">每个楼层仅允许导入 1 张底图，请移除重复项或指定其他楼层后再导入。</span>
                     </div>
                   </div>`:k>0?`<div class="pacom-banner" style="padding:10px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">其中 ${k} 个目标楼层已有底图，导入后将升级底图版本</span>
                         <span class="pacom-banner-sub">已关联设备的楼层将保留硬件绑定并标记「换图待核对」。</span>
                       </div>
                     </div>`:""}
            ${e.pendingBatchUploads.length>0?`<div style="display:flex; flex-direction:column; gap:8px;">
                    <div class="pacom-row-sub" role="status">已匹配 ${C} 层 · 待选 ${y} 张 · 重复 ${u.size} 层</div>
                    <div style="display:grid; grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:8px;">
                      ${e.pendingBatchUploads.map(c=>{const L=!!(c.matchedFloorId&&u.has(c.matchedFloorId)),_=c.matchedFloorId?!!f.find(ee=>ee.id===c.matchedFloorId)?.plan:!1;return`
                          <div class="pacom-receipt-item" style="padding:8px 10px; gap:8px; ${L?"box-shadow:inset 0 0 0 1px var(--pacom-status-critical);":""}">
                            <div style="min-width:0; flex:1;">
                              <div style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:14px;" title="${a(c.file.name)}">${a(c.file.name)}</div>
                              ${L?'<span class="pacom-row-sub" style="color:var(--pacom-status-critical);">目标层重复，请改选或移除</span>':_?'<span class="pacom-row-sub">将覆盖已有底图</span>':c.matchedFloorId?"新底图":"待选目标楼层"}
                            </div>
                            <select class="pacom-select" name="overrideFloor_${a(c.id)}" style="width:104px; flex:none;" ${e.batchBusy?"disabled":""} data-batch-override-floor="${a(c.id)}" aria-label="指定目标楼层">
                              <option value="">未分配</option>
                              ${f.map(ee=>`<option value="${a(ee.id)}" ${c.matchedFloorId===ee.id?"selected":""}>${a(ee.name)}</option>`).join("")}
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
      </dialog>`)}if(e.copyZoneSourceFloorId&&v){const f=t.floors.find(u=>u.id===e.copyZoneSourceFloorId),p=e.sortedBuildingFloors(v.id).filter(u=>u.id!==e.copyZoneSourceFloorId);f&&p.length>0&&s.push(`
        <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="复用功能区至其他楼层">
          <div class="dep-modal-card">
            <div class="dep-modal-head">
              <h3 class="dep-modal-title">复用 ${a(f.name)} 功能区至其他楼层</h3>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Fe("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${za(e.modalError)}
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                <span class="pacom-row-sub">复用名称和类型，目标层需单独绘制轮廓。已选 ${e.copyTargetFloorIds.size} 层。</span>
                <div style="display:flex; gap:6px;">
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="empty">空白地上层</button>
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="above">全部地上层</button>
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="clear">清空</button>
                </div>
              </div>
              <div style="display:flex; flex-wrap:wrap; gap:8px;">
                ${p.map(u=>{const y=e.copyTargetFloorIds.has(u.id),g=t.zones.filter(C=>C.floorId===u.id).length;return`
                      <label class="pacom-btn pacom-btn--sm" style="cursor:pointer; ${y?"box-shadow:0 0 0 1.5px var(--pacom-accent-solid);":""}">
                        <input type="checkbox" name="copyFloor_${a(u.id)}" data-copy-target-floor="${a(u.id)}" ${y?"checked":""} style="margin:0;" />
                        <span>${a(u.name)}${g>0?` (${g}区)`:""}</span>
                      </label>`}).join("")}
              </div>
            </div>
            <div class="dep-modal-foot">
              <span></span>
              <div style="display:flex; gap:8px;">
                <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
                <button type="button" class="pacom-btn pacom-btn--primary" data-confirm-copy-zones="${a(f.id)}" ${e.copyTargetFloorIds.size===0||!n||!o.spatial?"disabled":""}>确认复制（${e.copyTargetFloorIds.size} 层）</button>
              </div>
            </div>
          </div>
        </dialog>`)}if(e.showNewDevModal){const f=t.zones.filter(p=>p.floorId===e.activeFloorId);s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新增设备">
        <form class="dep-modal-card" data-create-dev="1">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新增设备</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Fe("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${za(e.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">设备名称</span>
              <input class="pacom-input" name="devName" placeholder="如：703 会议室三控面板" required />
            </label>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">设备类型</span>
                <select class="pacom-select" name="devPreset">${Ls.map(p=>`<option value="${p.key}">${p.label}</option>`).join("")}</select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">所属功能区</span>
                <select class="pacom-select" name="devZone">
                  <option value="">暂不分配</option>
                  ${f.map(p=>`<option value="${a(p.id)}">${a(p.name)}</option>`).join("")}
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
      </dialog>`)}if(e.groupModal){const f=e.groupModal.mode==="edit"&&e.groupModal.groupId?e.groups.find(L=>L.id===e.groupModal.groupId)??null:null,p=e.groupModal.track,u=qs[p],y=u.includes(e.groupModal.draftType)?e.groupModal.draftType:u[0],g=new Set(e.groupModal.draftMemberIds),C=p==="mesh_auto"?e.floorDevices.filter(L=>L.category==="gateway"):[],m=new Set(C.map(L=>L.id));p==="mesh_auto"&&m.forEach(L=>g.add(L));const k=p==="mesh_auto"?e.floorDevices.filter(L=>Ga(L)&&L.category!=="gateway"):e.floorDevices,c=p==="mesh_auto"&&y.includes("灯")&&!k.some(L=>L.category==="lighting"&&g.has(L.id));s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${f?"编辑设备分组":"新建设备分组"}">
        <form class="dep-modal-card" data-save-group="${a(f?.id??"")}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${f?"编辑设备分组":"新建设备分组"}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Fe("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${za(e.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">分组名称</span>
              <input class="pacom-input" name="gName" data-group-draft-name="1" placeholder="如：7F 西侧办公区联动组" value="${a(e.groupModal.draftName)}" required />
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
                  ${u.map(L=>`<option value="${L}" ${y===L?"selected":""}>${L}</option>`).join("")}
                </select>
              </label>
            </div>
            ${p==="mesh_auto"?`<div class="pacom-receipt-item" style="padding:8px 12px;">
                     <span style="font-size:13px;">
                       <strong>基础设施网关</strong>
                       <span class="pacom-row-sub"> ｜ ${C.length>0?a(C.map(L=>L.name).join("、")):"本层暂未登记边缘网关"}</span>
                     </span>
                     <span class="pacom-badge pacom-badge--accent">自动同步</span>
                     ${C.map(L=>`<input type="hidden" name="gMemberIds" value="${a(L.id)}" />`).join("")}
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
                  <span>选择末端成员（可选 ${k.length} 台）</span>
                  ${gn("分组成员规则","端侧蓝牙 Mesh 自治组会自动将边缘网关纳入同步基础设施，此处只需勾选末端传感与执行设备；云端业务分组可自由混选本层所有设备。")}
                </span>
                ${p==="mesh_auto"&&k.some(L=>L.category==="lighting"||L.category==="sensor")?'<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-group-select-ls="1">一键勾选本层照明与传感</button>':""}
              </div>
              <div class="dep-check-list">
                ${k.length===0?'<div class="pacom-row-sub" style="padding:12px; text-align:center;">本层暂无可选末端设备，请先在「设备标记」或「设备列表」中新增设备。</div>':k.map(L=>{const _=g.has(L.id);return`
                            <label class="dep-check-item">
                              <span style="display:inline-flex; align-items:center; gap:8px; min-width:0;">
                                <input type="checkbox" name="gMemberIds" data-group-draft-member="1" value="${a(L.id)}" ${_?"checked":""} />
                                <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${a(L.name)}</span>
                              </span>
                              <span class="pacom-badge pacom-badge--neutral">${so[L.category]}</span>
                            </label>`}).join("")}
              </div>
            </div>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!n||!o.deviceGroups?"disabled":""}>${f?"保存分组":"创建分组"}</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(e.connModal){const f=e.connModal.mode==="edit"&&e.connModal.connectionId?e.connections.find(c=>c.id===e.connModal.connectionId)??null:null,p=e.connFormDraft,u=f?.projectId??p?.projectId??"",y=t.buildings.filter(c=>c.projectId===u),g=p?.buildingId??f?.buildingId??"",C=g?e.sortedBuildingFloors(g):[],m=p?.floorId??f?.floorId??"",k=p?.protocol??f?.protocol??"bacnet_ip";s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${f?"编辑接入通道":"新增接入通道"}">
        <form class="dep-modal-card" data-save-conn="${a(f?.id??"")}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${f?"编辑接入通道":"新增子系统接入通道"}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Fe("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${za(e.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">所属项目</span>
              ${f||e.viewScope.level!=="all-projects"?`<strong>${a(t.projects.find(c=>c.id===u)?.name??"")}</strong>`:`<select class="pacom-select" name="cProject" data-conn-project required><option value="">选择项目</option>${t.projects.map(c=>`<option value="${a(c.id)}" ${c.id===u?"selected":""}>${a(c.name)}</option>`).join("")}</select>`}
            </label>
            <label class="dep-field">
              <span class="dep-field-label">通道名称</span>
              <input class="pacom-input" name="cName" placeholder="如：E栋 8F 中央空调网关" value="${a(p?.name??f?.name??"")}" required />
            </label>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">服务楼宇</span>
                <select class="pacom-select" name="cBuilding" data-conn-bld-select="1">
                  <option value="">全项目通用</option>
                  ${y.map(c=>`<option value="${a(c.id)}" ${g===c.id?"selected":""}>${a(c.name)}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">服务楼层</span>
                <select class="pacom-select" name="cFloor" ${g?"":"disabled"}>
                  <option value="">${g?"整栋 / 不限楼层":"全项目不限楼层"}</option>
                  ${C.map(c=>`<option value="${a(c.id)}" ${m===c.id?"selected":""}>${a(c.name)}</option>`).join("")}
                </select>
              </label>
            </div>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">协议类型</span>
                <select class="pacom-select" name="cProto">
                  ${[["bacnet_ip","空调 / BACnet IP"],["modbus_tcp","电表 / Modbus TCP"],["modbus_rtu","RS485 / Modbus RTU"],["dali","照明 / DALI-2"],["mqtt","空气质量 / MQTT"],["knx","楼宇总线 / KNX"]].map(([c,L])=>`<option value="${c}" ${k===c?"selected":""}>${L}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">网关端点</span>
                <input class="pacom-input" name="cEndpoint" placeholder="如：10.7.8.20:47808" value="${a(p?.endpoint??f?.endpoint??"")}" required />
              </label>
            </div>
            <span class="pacom-row-sub">提交时将自动检测同项目局域网端点冲突并按已绑定同协议设备统计采集点位。</span>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!n||!o.manageConnections?"disabled":""}>${f?"保存通道":"校验并接入"}</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(e.showFreezeModal){const p=t.floors.find(L=>L.id===e.freezeTargetFloorId&&e.session.scope.allowedFloorIds.includes(L.id))?.id??"",u=t.floors.find(L=>L.id===p),y=p?zn(e,p):null,g=p&&!y?.deferred?Ds(e,p):null,C=!y||y.deviceCount===0,m=!!y?.deferred,k=!!g,c=!!y?.readyForFormalFreeze&&!k;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="交付冻结与阶段留档">
        <form class="dep-modal-card" data-confirm-freeze="${a(p)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${c?"正式交付冻结":"交付冻结与阶段留档"}</span>
              ${gn("正式冻结与阶段留档区别","仅当底图、点位标记、绑定复核、在线入网、边缘同步及最新全层自检（FTT）全部通过时，才允许生成「正式冻结」基线；参数或配置变更后必须重新同步并重测；存在待补项时仅支持保存「阶段留档（草稿）」。")}
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Fe("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${za(e.modalError)}
            <div class="dep-field"><span class="dep-field-label">目标楼层</span><strong>${a(qa(t,p,!0))}</strong></div>
            ${m?`<div class="pacom-banner" style="padding:12px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">${a(u?.name??"")} 当前标为「本期不纳入」</span>
                       <span class="pacom-banner-sub">暂缓楼层不参与本期交付冻结；如需纳入验收，请先在门控矩阵点击「恢复纳入」。</span>
                     </div>
                   </div>`:C?`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">本层尚无已登记设备（0 / 0）</span>
                         <span class="pacom-banner-sub">禁止为空楼层生成阶段留档或正式冻结快照，请先在「设备标记」添加并配置设备。</span>
                       </div>
                     </div>`:k&&g?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                         <div class="pacom-banner-text">
                           <span class="pacom-banner-title">${g.status==="delivered"?`当前基线已完成签收交付（${a(g.batch.versionTag)}）`:`当前基线已正式冻结待签收（${a(g.batch.versionTag)}）`}</span>
                           <span class="pacom-banner-sub">${g.status==="delivered"?"当前配置与图纸点位无新增变更，无需重复冻结；可直接点击下方「查看交付」追溯签收凭证。":"当前配置与图纸点位无新增变更，无需重复冻结；可直接点击下方「去签收」完成接收方签收。"}</span>
                         </div>
                       </div>`:c?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">${a(u?.name??"")} 已满足全部正式交付冻结门槛</span>
                             <span class="pacom-banner-sub">${y.deviceCount} 台设备均已完成底图标记、硬件绑定与物理复核、在线入网、最新边缘同步及全层自检。</span>
                           </div>
                         </div>`:`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">尚未满足正式冻结门槛（不可正式冻结）</span>
                             <span class="pacom-banner-sub">阻止项：${a(y.blockers.join(" ｜ "))}。可先保存为「阶段留档」记录当前施工进度。</span>
                           </div>
                         </div>`}
            ${C||m||k?"":`<label class="dep-field">
                     <span class="dep-field-label">基线 / 留档备注</span>
                     <input class="pacom-input" name="freezeNote" placeholder="如：首期调试验收基线冻结" value="${a(e.freezeNoteDraft??(c?"全层自检通过，正式交付冻结":"阶段性施工留档（待补齐剩余门控项后正式冻结）"))}" />
                   </label>`}
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              ${k&&g?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-snapshot="${a(g.batch.id)}">${g.status==="delivered"?"查看交付":Wa(e,g.batch).canSignOff?"去签收":"查看快照"}</button>`:`
                    ${!C&&!m&&!c&&!e.session.scope.allowedZoneIds?.length&&o.stageSnapshot?`<button type="button" class="pacom-btn pacom-btn--primary" data-submit-stage-snapshot="${a(p)}" ${!n||e.writingSnapshot?"disabled":""}>保存阶段留档</button>`:""}
                    <button type="submit" class="pacom-btn ${c?"pacom-btn--primary":""}" ${!n||e.writingSnapshot||!c?'disabled title="需满足全部交付门控与最新自检后才可正式冻结"':""}>正式交付冻结</button>`}
            </div>
          </div>
        </form>
      </dialog>`)}if(e.snapshotDetailModal&&!e.snapshotDetailModal.meta){const{batch:f,error:p}=e.snapshotDetailModal;i=`<aside class="dep-evidence-dock" aria-label="交付证据"><div class="dep-evidence-card">
      <div class="dep-modal-head"><h3 class="dep-modal-title">${a(f.versionTag)}</h3><button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${Fe("x",16)}</button></div>
      <div class="dep-modal-body" role="status">${a(p||"正在读取交付证据…")}</div>
      <div class="dep-modal-foot">${p?'<button type="button" class="pacom-btn" data-retry-snapshot>重新读取</button>':""}</div>
    </div></aside>`}if(e.snapshotDetailModal?.meta){const{batch:f,meta:p}=e.snapshotDetailModal,u=Wa(e,f,p),y=p.snapshotSource==="legacy_missing";i=`
      <aside class="dep-evidence-dock" aria-label="交付基线快照与签收"><div class="dep-evidence-card">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${a(f.versionTag)}</span>
              <span class="pacom-badge ${u.badgeCls}">${u.badgeLabel}</span>
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Fe("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${za(e.modalError)}
            <p class="pacom-row-sub">${a(u.actionLabel)} · ${a(u.validityLabel)}</p><p class="pacom-row-sub">签收账号 ${a(p.signedOffAccountName??"尚无授权账号回执")}</p>
            <div class="dep-snapshot-grid">
              <div class="dep-snapshot-kv"><span>所属楼层</span><strong>${a(p.floorName)}</strong></div>
              <div class="dep-snapshot-kv"><span>底图版本</span><strong>${p.planVersion>0?`v${p.planVersion}`:"无底图"}</strong></div>
              <div class="dep-snapshot-kv"><span>边缘基线</span><strong>${p.edgeSyncVersion?`v${p.edgeSyncVersion}`:"未记录"}</strong></div>
              <div class="dep-snapshot-kv"><span>核验设备</span><strong>${f.verifiedCount} / ${f.deviceCount} 台</strong></div>
            </div>
            <div class="pacom-row-sub">
              冻结人：${a(f.frozenBy)} ｜ 时间：${a(f.frozenAt.replace("T"," ").slice(0,19))}${p.fttPassedAt?` ｜ 自检凭证：${a(p.fttPassedAt.replace("T"," ").slice(0,19))}`:""}
            </div>
            ${y?`<div class="pacom-banner" style="padding:10px 14px;">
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
                          ${p.devices.length===0?'<tr><td colspan="5" style="text-align:center; padding:16px;" class="pacom-row-sub">无设备快照明细</td></tr>':p.devices.map(g=>{const C=ca(g.connectivity,g.bound),m=g.placed&&g.planX!==void 0&&g.planY!==void 0?`${Math.round(g.planX*100)}% / ${Math.round(g.planY*100)}%`:g.placed?"已标记":"未标记";return`
                                      <tr>
                                        <td>
                                          <strong>${a(g.name)}</strong>
                                          <div class="pacom-row-sub">${a(g.zoneLabel)}</div>
                                        </td>
                                        <td style="white-space:nowrap;"><span class="pacom-row-sub">${m}</span></td>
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
            ${f.status==="delivered"?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">已完成正式签收交付（签收人：${a(p.signedOffBy??"未记录")}）</span>
                       <span class="pacom-banner-sub">${p.signedOffAt?`签收时间：${a(p.signedOffAt.replace("T"," ").slice(0,19))} ｜ `:""}${a(p.signOffNote??"验收通过，正式移交运维")}</span>
                     </div>
                   </div>`:u.superseded?`<div class="pacom-banner" style="padding:12px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">该冻结基线已过期，禁止签收旧版本</span>
                         <span class="pacom-banner-sub">现场设备配置、图纸、功能区、回路灯点或设备坐标已发生后续变更；请完成最新版本的核验与正式冻结后再执行签收。本历史快照仍可供查阅与导出。</span>
                       </div>
                     </div>`:u.missingEvidence?y?`<div class="pacom-row-sub">当前记录核验进度 ${f.verifiedCount}/${f.deviceCount} 且缺少冻结时刻完整逐设备证据，禁止直接签收或退回；请补齐现场核验与全层自检后重新冻结新版。</div>`:`<div class="pacom-banner" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">缺少原始逐设备证据或核验不完整，禁止直接签收</span>
                             <span class="pacom-banner-sub">当前记录核验进度 ${f.verifiedCount}/${f.deviceCount}，仅支持只读查阅与导出；请完成现场复核与全层自检后重新冻结新版。</span>
                           </div>
                         </div>`:u.canSignOff&&o.signOffDelivery?`<div style="display:flex; flex-direction:column; gap:10px;">
                           <form data-sign-off-delivery="${a(f.id)}" style="display:flex; flex-direction:column; gap:10px; padding:12px 14px; border-radius:12px; background:var(--pacom-surface-primary); box-shadow:inset 0 0 0 var(--hw) var(--pacom-border-subtle);">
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
                           ${e.snapshotRejectOpen&&o.rejectDelivery?`<form data-confirm-reject-delivery="${a(f.id)}" style="display:flex; flex-direction:column; gap:10px; padding:12px 14px; border-radius:12px; background:var(--pacom-status-critical-soft); box-shadow:inset 0 0 0 var(--hw) rgba(217, 45, 32, 0.25);">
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
                         </div>`:u.isRejected?`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                             <div class="pacom-banner-text">
                               <span class="pacom-banner-title">已退回整改${p.rejectedBy?`（退回人：${a(p.rejectedBy)}）`:""}</span>
                               <span class="pacom-banner-sub">${p.rejectedAt?`时间：${a(p.rejectedAt.replace("T"," ").slice(0,19))} ｜ `:""}原因：${a(p.rejectReason??f.note??"需现场整改后重新冻结")}</span>
                             </div>
                           </div>`:`<span class="pacom-row-sub">${f.status==="frozen"?a(u.validityLabel+"。签收和退回需要完整楼层的接收权限。"):"阶段留档仅用于施工过程记录，需满足全部门控并正式冻结后才可签收交付。"}</span>`}
          </div>
          <div class="dep-modal-foot">
            <button type="button" class="pacom-btn" data-export-snapshot="${a(f.id)}">导出单批快照 CSV</button>
            <button type="button" class="pacom-btn" data-close-modals="1">关闭</button>
          </div>
        </div>
      </aside>`}if(e.planSwapReviewFloorId){const f=t.floors.find(C=>C.id===e.planSwapReviewFloorId),p=e.planChangeAlerts[e.planSwapReviewFloorId],y=(e.planSwapReviewFloorId===e.activeFloorId?e.floorDevices:e.buildingDevicesByFloor.get(e.planSwapReviewFloorId)??[]).filter(C=>!!C.planPoint),g=e.lightMarkers.filter(C=>C.floorId===e.planSwapReviewFloorId);if(f&&p){const C=bn(f),m=n&&e.session.scope.allowedFloorIds.includes(f.id)&&!e.session.scope.allowedZoneIds?.length,k=C?"先回到该层配置，复核管理边界后再确认点位。":m?"":"确认全层点位需要该楼层的完整部署权限。",c=[...y.map(L=>({name:L.name,point:L.planPoint})),...g.map(L=>({name:L.label,point:L}))];s.push(`
        <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="换图影响核对清单">
          <div class="dep-modal-card">
            <div class="dep-modal-head">
              <h3 class="dep-modal-title">换图影响核对（${a(f.name)} ｜ v${p.previousVersion} → v${p.currentVersion}）</h3>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Fe("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              <div class="pacom-banner" style="padding:10px 12px;">
                <div class="pacom-banner-text">
                  <span class="pacom-banner-title">已保留全部硬件绑定与物理安装复核，需核对图纸落点是否偏移</span>
                  <span class="pacom-banner-sub">如有位移可直接在画布上拖拽设备点位微调；确认无误后仍须重新执行全层自检（FTT）方可冻结新版本。</span>
                </div>
              </div>
              <div class="pacom-row-sub">受影响已标记设备 ${y.length} 台 ｜ 关联回路灯点 ${g.length} 个</div>
              <div class="dep-check-list" style="max-height:200px;">
                ${c.length?c.map(({name:L,point:_})=>`<div class="dep-check-item">
                  <span>${a(L)}</span>
                  <span class="pacom-row-sub">${Math.round(_.x*100)}%, ${Math.round(_.y*100)}%</span>
                </div>`).join(""):'<div class="pacom-row-sub">本层尚无已标记的设备或灯点。</div>'}
              </div>
              ${k?`<p class="pacom-row-sub">${a(k)}</p>`:""}
            </div>
            <div class="dep-modal-foot">
              <button type="button" class="pacom-btn" data-close-modals="1">返回画布拖拽微调</button>
              <button type="button" class="pacom-btn pacom-btn--primary" data-clear-plan-alert="${a(f.id)}" ${k?"disabled":""}>确认点位核对无误</button>
            </div>
          </div>
        </dialog>`)}}if(e.confirmDialog){const f=e.confirmDialog;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${a(f.title)}">
        <div class="dep-modal-card dep-modal-card--sm">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${a(f.title)}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Fe("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            <p style="margin:0; font-size:14px; line-height:22px; color:var(--pacom-text-body);">${a(f.body)}</p>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="button" class="pacom-btn ${f.danger?"pacom-btn--danger":"pacom-btn--primary"}" data-confirm-dialog-ok="1">${a(f.confirmLabel)}</button>
            </div>
          </div>
        </div>
      </dialog>`)}return e.lightboxPlan&&s.push(`
      <dialog class="dep-lightbox-scrim" data-lightbox-scrim="1" role="dialog" aria-modal="true" aria-label="${a(e.lightboxPlan.title)}">
        <div class="dep-lightbox-card">
          <div class="dep-lightbox-head">
            <strong style="font-size:16px; font-weight:500;">${a(e.lightboxPlan.title)}</strong>
            <button type="button" class="pacom-drawer-close" data-close-lightbox="1" aria-label="关闭预览">${Fe("x",16)}</button>
          </div>
          <div class="dep-lightbox-body">
            <img src="${a(e.lightboxPlan.imageUrl)}" alt="${a(e.lightboxPlan.title)}" />
          </div>
        </div>
      </dialog>`),{dialogs:s.join(""),evidenceDock:i}}const yi={pdf:["application/pdf"],jpg:["image/jpeg"],jpeg:["image/jpeg"],png:["image/png"],webp:["image/webp"],txt:["text/plain"],csv:["text/csv","text/plain","application/vnd.ms-excel"],xls:["application/vnd.ms-excel"],xlsx:["application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"],doc:["application/msword"],docx:["application/vnd.openxmlformats-officedocument.wordprocessingml.document"],dwg:["image/vnd.dwg","application/acad","application/x-acad","application/dwg","image/x-dwg"]},$i=4*1024*1024;function hl(e,t){const n=e.split(".").at(-1)?.toLowerCase()??"",o=Object.hasOwn(yi,n)?yi[n]:void 0;if(!o||t&&t!=="application/octet-stream"&&!o.includes(t.toLowerCase()))throw new Error("文件名或文件类型不受支持，请选择图片、工程图纸或文档。");return o[0]}async function yl(e,t){const n=e.getFloorDocContent?(await e.getFloorDocContent(t.id))?.fileUrl:e.mode==="demo"?t.fileUrl:"";if(!n||n.length>Math.ceil($i/3)*4+170)throw new Error("附件内容不可用或超过 4 MB。");const o=n.indexOf(","),s=/^data:([\w.+/-]*);base64$/i.exec(n.slice(0,o));if(!s||o<0)throw new Error("附件内容格式无效。");const i=hl(t.name,s[1]??""),l=atob(n.slice(o+1));if(!l.length||l.length>$i)throw new Error("请选择非空且不超过 4 MB 的附件。");return{type:i,url:`data:${i};base64,${n.slice(o+1)}`,blob:new Blob([Uint8Array.from(l,v=>v.charCodeAt(0))],{type:i})}}function $l(e,t){const n=URL.createObjectURL(t),o=document.createElement("a");o.href=n,o.download=e,document.body.append(o);try{o.click()}finally{o.remove(),setTimeout(()=>URL.revokeObjectURL(n),1e3)}}function Ro(e,t,n,o,s,i){return!o||!n.canEditDeployment||!Ba(t,n,e)?"删除需要整个楼层的管理权限。":i?.state!=="loaded"||!s||s.some(l=>l.floorId!==e)?"整层设备清单尚未核实，请重新读取。":Pi(s)}function wi(e,t,n,o,s,i,l){const v=n.buildings.filter(c=>e==="project"?c.projectId===t:c.id===t),h=new Set(v.map(c=>c.id)),f=e==="project"?t:v[0]?.projectId,p=n.floors.filter(c=>h.has(c.buildingId)),u=s&&o.canEditDeployment&&f!==void 0&&n.projects.some(c=>c.id===f)&&o.allowedProjectIds.includes(f)&&v.every(c=>o.allowedBuildingIds.includes(c.id))&&p.every(c=>o.allowedFloorIds.includes(c.id))&&!o.allowedZoneIds?.length,y=new Map;for(const c of p){const L=i.get(c.id);u&&L&&l[c.id]?.state==="loaded"&&L.every(_=>_.floorId===c.id)&&y.set(c.id,L)}const g=new Map;let C=!1;function m(){if(!u)return{state:"blocked",reason:"删除需要整个对象的管理权限。"};if(!C&&g.size)return{state:"retry",reason:[...g.values()].some(_=>_==="forbidden")?"部分楼层的设备清单无权读取，暂时无法核实删除条件。":"楼层设备清单读取失败，暂时无法核实删除条件。"};if(y.size!==p.length)return{state:"checking",reason:"正在核对该对象的楼层设备清单…"};const c=Pi([...y.values()].flat());return{state:c?"blocked":"ready",reason:c}}async function k(c,L){if(C||!u)return;const _=p.filter(ee=>!y.has(ee.id));C=!0;try{for(let ee=0;ee<_.length&&L();ee+=4)await Promise.all(_.slice(ee,ee+4).map(async te=>{try{const pe=await c(te.id);if(pe.some(Se=>Se.floorId!==te.id))throw new Error("设备清单与楼层不符");y.set(te.id,pe),g.delete(te.id)}catch(pe){g.set(te.id,ra(pe).status)}}))}finally{C=!1}}return{kind:e,id:t,status:m,readMissing:k}}function ec(){let e=null,t=null;function n(){e&&(e.hasAttribute("data-dep-info")&&e.setAttribute("aria-expanded","false"),e.removeAttribute("aria-describedby"),e=null),t&&(t.remove(),t=null)}function o(h,f){const p=h.getBoundingClientRect(),u=f.getBoundingClientRect(),y=16,g=8;let C=p.left+p.width/2-u.width/2;C=Math.max(y,Math.min(window.innerWidth-u.width-y,C));let m=p.bottom+g;m+u.height+y>window.innerHeight&&(m=p.top-u.height-g),m=Math.max(y,Math.min(window.innerHeight-u.height-y,m)),h.hasAttribute("data-dep-hint")&&window.matchMedia("(min-width: 961px)").matches&&p.right+g+u.width<=window.innerWidth-y&&(C=p.right+g,m=Math.max(y,Math.min(window.innerHeight-u.height-y,p.top+(p.height-u.height)/2))),f.style.left=`${Math.round(C)}px`,f.style.top=`${Math.round(m)}px`}function s(h){const f=h.hasAttribute("data-dep-hint"),p=(h.dataset.depHint??h.dataset.depInfo)?.trim();if(!p)return;if(e===h){f||n();return}n(),e=h,f||h.setAttribute("aria-expanded","true");const u=document.createElement("div");u.className="pacom-info-popover",f&&(u.dataset.passive=""),u.setAttribute("role","tooltip"),u.textContent=p,u.id="dep-active-info",h.setAttribute("aria-describedby",u.id),(h.closest("dialog:modal")??document.body).appendChild(u),t=u,o(h,u)}const i=h=>{const f=h.target;t&&(t.contains(f)||e?.contains(f))||n()},l=h=>{h.key==="Escape"&&t&&(h.preventDefault(),h.stopImmediatePropagation(),e?.hasAttribute("data-dep-info")&&e.focus({preventScroll:!0}),n())},v=()=>{e&&t&&(document.body.contains(e)?o(e,t):n())};return document.addEventListener("click",i),document.addEventListener("keydown",l),window.addEventListener("resize",v),window.addEventListener("scroll",v,!0),{bind(h){e&&!document.body.contains(e)&&n(),h.querySelectorAll("[data-dep-hint]").forEach(f=>{f.addEventListener("pointerenter",p=>{p.pointerType!=="touch"&&s(f)}),f.addEventListener("focus",()=>{f.matches(":focus-visible")&&s(f)}),f.addEventListener("pointerleave",()=>{e===f&&!f.matches(":focus-visible")&&n()}),f.addEventListener("blur",()=>{e===f&&n()})}),h.querySelectorAll("[data-dep-info]").forEach(f=>{f.addEventListener("click",p=>{p.preventDefault(),p.stopPropagation(),s(f)})})},close:n,destroy(){n(),document.removeEventListener("click",i),document.removeEventListener("keydown",l),window.removeEventListener("resize",v),window.removeEventListener("scroll",v,!0)}}}const wl={lighting:{title:"人感与光感自治参数",help:"保存后需重新同步边缘配置并执行全层自检。",fields:[["offDelayMin","自动关灯延时 (分)",1,180],["restoreMin","恢复自动延时 (分)",1,180],["luxOn","开灯光感门限 (lx)",10,2e3],["luxOff","关灯光感门限 (lx)",10,2e3]]},hvac:{title:"暖通温控与保护参数",help:"设定温度安全边界与无人节能回退。",fields:[["coolMinC","制冷下限 (°C)",16,30,.5],["heatMaxC","制热上限 (°C)",16,32,.5],["unoccupiedDelayMin","无人节能延时 (分)",1,240],["minCycleMin","防频繁启停 (分)",1,30]]},gateway:{title:"网关离线自治与心跳策略",help:"配置断网期间的本地联动与边缘缓存。",fields:[["heartbeatSec","心跳周期 (秒)",5,300],["offlineHoldMin","断网自治保持 (分)",5,1440],["cacheFlushSec","边缘缓存刷新间隔 (秒)",10,600]]},meter:{title:"智能电表计量采集参数",help:"配置轮询周期、互感器变比与需量统计窗口。",fields:[["pollSec","采集轮询周期 (秒)",5,300],["ctRatio","CT 变比倍率",1,1e3],["demandWindowMin","需量滑窗周期 (分)",5,60]]}},tc=new Set(Object.values(wl).flatMap(e=>e.fields.map(([t])=>t)));function ac(e){if(e===null)return!0;if(!e||typeof e!="object"||Array.isArray(e))return!1;const t=Object.entries(e);return t.length>0&&t.every(([n,o])=>tc.has(n)&&Number.isFinite(o))}function Sl(e){return wl[e==="hvac"||e==="gateway"||e==="meter"?e:"lighting"]}function nc(e,t){if(t.category==="sensor")return'<div class="dep-drawer-section"><p role="status">该类设备暂无可编辑自治参数。</p></div>';const n=e.deviceParams.get(t.id);if(!n||n.state==="error")return`<div class="dep-drawer-section"><p role="status">${a(n?.message??"尚未读取设备参数。")}</p>
      <button type="button" class="pacom-btn" data-retry-device-params>重新读取参数</button></div>`;const{title:o,help:s,fields:i}=Sl(t.category),l=e.canEdit&&e.caps.deviceParams?"":"disabled";return`<form data-save-dev-params="${a(t.id)}" class="dep-drawer-section">
    <div><div class="dep-drawer-section-title">${o}</div><div class="pacom-row-sub">${n.values?s:"本设备尚未配置自治参数。"}</div></div>
    <div class="dep-param-grid">${i.map(([v,h,f,p,u],y)=>{const g=n.values?.[v];return`<label class="dep-field"${i.length===3&&y===2?' style="grid-column:span 2;"':""}><span class="dep-field-label">${h}</span>
        <input class="pacom-input" name="${v}" type="number" min="${f}" max="${p}" step="${u??1}" value="${Number.isFinite(g)?g:""}" ${l}></label>`}).join("")}</div>
    <button class="pacom-btn pacom-btn--primary" type="submit" disabled>保存设备参数</button>
  </form>`}function Si(e,t,n){if(t.category==="sensor")return null;const o={...n};let s=!1;for(const[i]of Sl(t.category).fields){const l=e.elements.namedItem(i);if(!(!l||l.value===l.defaultValue)){if(!l.value.trim()||!l.validity.valid||!Number.isFinite(l.valueAsNumber))return null;l.valueAsNumber!==n?.[i]&&(o[i]=l.valueAsNumber,s=!0)}}return s?o:null}function As(e){return e.map(t=>`${t.x*1e3},${t.y*1e3}`).join(" ")}function zs(e,t,n={}){const o=e.managementBoundary,s=[],i=[];o?.mode==="partial"&&s.push(`<polygon class="plan-management-line${bn(e)?" needs-review":""}" points="${As(o.vertices)}"><title>${a(o.areaName)}</title></polygon>`);for(const l of t){if(l.floorId!==e.id||!l.outline||l.id===n.omitId)continue;const v=n.selectedId===l.id,h=Tn(l,e),f=n.action==="filter-zone"&&v?"all":l.id,p=n.action?` data-${n.action}="${a(f)}"`:"",u=n.detail?.(l),y=a(l.name+(h?" · 待复核":"")+(u?` · ${u}`:""));if(s.push(`<polygon class="plan-zone-shape${v?" is-selected":""}${h?" needs-review":""}" data-zone-shape="${a(l.id)}" points="${As(l.outline.vertices)}"${p}><title>${y}</title></polygon>`),n.labels===!1)continue;const g=Ul(l.outline.vertices);if(!g)continue;const C=`left:${g.x*100}%;top:${g.y*100}%`;i.push(p?`<button type="button" class="plan-zone-label" style="${C}"${p} aria-pressed="${v}">${y}</button>`:`<span class="plan-zone-label" style="${C}">${y}</span>`)}return`<svg class="plan-area-layer" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">${s.join("")}</svg>${i.join("")}`}function io(e,t,n){return e?t?"":`disabled title="${a(n)}"`:'disabled title="当前角色为只读权限"'}function xl(e,t,n){const o=a(e);return`<button type="button" class="pacom-square-icon-btn" popovertarget="${o}" data-object-actions="${o}" aria-label="${a(t)}的更多操作">${Fe("more-horizontal",16)}</button>
    <div popover="auto" id="${o}" class="dep-action-popover" role="group" aria-label="${a(t)}的操作">${n}</div>`}function kl(e,t=!1){if(!e.drawerOpen||e.activeNav!=="device_marking"&&e.activeNav!=="device_list")return"";const n=e.floorDevices.find(C=>C.id===e.selectedId)??null;if(!n)return"";const{canEdit:o,caps:s}=e,i=e.meshRoles[n.id]??{proxy:!1,relay:!1,meshUuid:rl(e.activeFloorId)},l=e.lightMarkers.filter(C=>C.deviceId===n.id),v=ca(n.connectivity,!!n.hardwareBinding),h=io(o,s.lightMarkers,"待后端回路灯点接口对接"),f=io(o,s.meshRoles,"待后端蓝牙 Mesh 接口对接"),p=io(o,s.manageDevice,"待后端设备管理接口对接"),u=e.tree.zones.filter(C=>C.floorId===e.activeFloorId),y=e.floorDevices.filter(C=>C.category==="gateway"),g=e.bindingDraft&&e.bindingDraft.deviceId===n.id?e.bindingDraft:{deviceId:n.id,gatewayId:n.hardwareBinding?.gatewayId??(n.category==="gateway"?n.id:y[0]?.id??""),protocol:n.hardwareBinding?.protocol??Cs[0],networkAddress:n.hardwareBinding?.networkAddress??"",portOrChannel:n.hardwareBinding?.portOrChannel??"",modbusUnitId:String(n.hardwareBinding?.modbusUnitId??""),physicalInstalled:n.physicalInstalled};return`
    <aside class="dep-docked-drawer ${t?"dep-docked-drawer--sticky":""}" aria-label="设备配置抽屉">
      <div class="pacom-drawer-head">
        <div style="min-width:0; flex:1;">
          <div class="dep-drawer-title-row">
            <h3 class="pacom-drawer-title">${a(n.name)}</h3>
            <span class="pacom-badge ${v.cls}">${v.label}</span>
          </div>
          <div class="pacom-row-sub" style="margin-top:3px;">
            ${a(e.getZoneLabel(n.logicalZoneId))} ｜ ${a(so[n.category])} ｜ v${n.version}
          </div>
        </div>
        <div style="display:inline-flex; align-items:center; gap:4px; flex-shrink:0;">
          <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-toggle-edit-dev-meta="1" ${p}>${e.editingDeviceMeta?"收起":"编辑"}</button>
          <button type="button" class="pacom-drawer-close" data-close-sel="1" aria-label="收起抽屉">${Fe("x",16)}</button>
        </div>
      </div>

      ${e.editingDeviceMeta?`
          <form data-save-dev-meta="${a(n.id)}" class="dep-drawer-section" style="padding:10px 12px; border-radius:10px; background:var(--pacom-surface-primary); box-shadow:inset 0 0 0 var(--hw) var(--pacom-border-subtle);">
            <label class="dep-field">
              <span class="dep-field-label">设备名称</span>
              <input class="pacom-input" name="editDevName" value="${a(n.name)}" required ${p} />
            </label>
            <label class="dep-field">
              <span class="dep-field-label">所属功能区</span>
              <select class="pacom-select" name="editDevZone" ${p}>
                <option value="">暂不分配</option>
                ${u.map(C=>`<option value="${a(C.id)}" ${n.logicalZoneId===C.id?"selected":""}>${a(C.name)}</option>`).join("")}
              </select>
            </label>
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
              <button type="button" class="pacom-btn pacom-btn--danger pacom-btn--sm" data-del-dev="${a(n.id)}" ${p}>删除设备</button>
              <div style="display:inline-flex; gap:6px;">
                <button type="button" class="pacom-btn pacom-btn--sm" data-toggle-edit-dev-meta="1">取消</button>
                <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${p}>保存</button>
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
                  <span class="dep-drawer-section-title">回路可视化灯点（${l.length}）</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-add-light-marker="${a(n.id)}" ${h}>+ 添加灯点</button>
                </div>
                ${l.length===0?'<span class="pacom-row-sub">可切至画布「回路灯点」直接点图落点，或点右上角添加</span>':l.map(C=>`
                          <div class="pacom-receipt-item" style="padding:8px 10px;">
                            <span style="font-size:14px;"><strong>${a(C.channel)}</strong> ｜ ${a(C.label)}</span>
                            <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-del-light-marker="${a(C.id)}" ${h}>删除</button>
                          </div>`).join("")}
              </div>`:""}

          ${Ga(n)?`
              <div class="dep-drawer-section">
                <div class="dep-drawer-section-head">
                  <span class="dep-drawer-section-title">
                    <span>蓝牙 Mesh 节点角色</span>
                    ${gn("蓝牙 Mesh 角色说明","Proxy 代理建议每层启用 2–3 个供现场移动端接入；Relay 中继建议控制在总节点 10% 以内，面板默认关闭以避免广播风暴。")}
                  </span>
                  <code style="font-size:12px; color:var(--pacom-text-secondary);">${a(i.meshUuid)}</code>
                </div>
                <div class="dep-drawer-switch-row">
                  <span>Proxy 代理</span>
                  <button type="button" class="pacom-switch" role="switch" aria-checked="${i.proxy}" aria-label="切换 Proxy 代理" data-toggle-mesh-role="proxy" data-mesh-dev="${a(n.id)}" ${f}><span class="pacom-switch-thumb"></span></button>
                </div>
                <div class="dep-drawer-switch-row">
                  <span>Relay 中继</span>
                  <button type="button" class="pacom-switch" role="switch" aria-checked="${i.relay}" aria-label="切换 Relay 中继" data-toggle-mesh-role="relay" data-mesh-dev="${a(n.id)}" ${f}><span class="pacom-switch-thumb"></span></button>
                </div>
              </div>`:""}

          <form data-role="binding-form" class="dep-drawer-section">
            <span class="dep-drawer-section-title">硬件绑定与物理安装复核</span>
            ${n.category!=="gateway"?`
                <label class="dep-field">
                  <span class="dep-field-label">所属上游网关</span>
                  <select class="pacom-select" name="gatewayId" data-binding-field="gatewayId" ${o?"":"disabled"}>
                    ${y.length===0?'<option value="">本层暂未登记网关（请先添加边缘网关）</option>':`<option value="">请选择上游网关</option>${y.map(C=>`<option value="${a(C.id)}" ${g.gatewayId===C.id?"selected":""}>${a(C.name)}${C.connectivity==="offline"?"（离线）":""}</option>`).join("")}`}
                  </select>
                </label>`:`<input type="hidden" name="gatewayId" value="${a(n.id)}" />`}
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">通信协议</span>
                <select class="pacom-select" name="protocol" data-binding-field="protocol" ${o?"":"disabled"}>
                  ${Cs.map(C=>`<option value="${C}" ${g.protocol===C?"selected":""}>${C.toUpperCase()}</option>`).join("")}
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
          </form>`:nc(e,n)}
      </div>
    </aside>
  `}function oc(e){const{tree:t,canEdit:n,caps:o}=e;if(t.projects.length===0)return`
      <div class="dep-work-row--canvas">
        <main class="pacom-spatial-stage" style="flex:1; min-width:0; display:flex; align-items:center; justify-content:center; padding:24px;">
          <div style="max-width:480px; width:100%;">${Ya(n,o.spatial,"map-pin")}</div>
        </main>
      </div>`;const s=e.activeBuildingId?e.sortedBuildingFloors(e.activeBuildingId):[],i=s.find(c=>c.id===e.activeFloorId)??s[0],l=e.floorDevices,v=t.zones.filter(c=>c.floorId===e.activeFloorId),h=e.drawerOpen?l.find(c=>c.id===e.selectedId)??null:null,f=e.canvasSearch.trim().toLowerCase(),p=l.filter(c=>!(e.deviceFilter==="unverified"&&c.physicalInstalled||e.deviceFilter==="unplaced"&&c.planPoint||f&&!`${c.name} ${e.getZoneLabel(c.logicalZoneId)}`.toLowerCase().includes(f))),u=l.filter(c=>!c.planPoint).length,y=e.planChangeAlerts[e.activeFloorId]??null,g=l.find(c=>c.category==="lighting")??null,C=e.canvasBrush==="light_marker"&&h?.category==="lighting"&&n&&o.lightMarkers,m=!!i?.plan,k=io(n,o.spatial,"待后端空间建档接口对接");return`
    <div class="dep-work-row--canvas">
      <main class="pacom-spatial-stage" style="flex:1; min-width:0;">
        ${m?`
            <div class="pacom-hud-search-wrap dep-marking-search" data-open="${e.hudPoolOpen}">
              <button type="button" class="pacom-btn dep-open-compact-search" data-compact-search aria-label="搜索设备与打开设备池">${Fe("search",16)}</button>
              <div class="pacom-hud-bar" style="padding:0 6px 0 12px;">
                ${Fe("search",16)}
                <input class="pacom-hud-input" name="canvasSearch" data-dep-canvas-search placeholder="搜索本层设备或功能区…" value="${a(e.canvasSearch)}" aria-label="搜索本层设备" />
                <button type="button" class="pacom-hud-pill" style="${e.hudPoolOpen?"background:var(--pacom-selected-layer); color:var(--pacom-text-primary);":""}" data-toggle-hud-pool="1">设备池 ${l.length}${u>0?` ｜ 未标记 ${u}`:""}</button>
              </div>

              ${e.hudPoolOpen?`
                  <div class="pacom-hud-sheet">
                    <div class="pacom-hud-sheet-head">
                      <strong style="font-size:14px; font-weight:500;">${a(i?.name??"当前楼层")} 设备池（${p.length}）</strong>
                      <button type="button" class="pacom-drawer-close" data-close-hud-pool="1" aria-label="收起">${Fe("x",16)}</button>
                    </div>
                    <div class="pacom-pane-toolbar" style="padding:8px 10px;">
                      <div class="pacom-tabs" role="tablist" aria-label="设备池筛选">
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.deviceFilter==="all"}" data-dev-filter="all">全部 ${l.length}</button>
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.deviceFilter==="unverified"}" data-dev-filter="unverified">待复核 ${l.filter(c=>!c.physicalInstalled).length}</button>
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.deviceFilter==="unplaced"}" data-dev-filter="unplaced">未标记 ${l.filter(c=>!c.planPoint).length}</button>
                      </div>
                    </div>
                    <div class="pacom-list" style="padding:6px;">
                      ${p.length===0?'<div class="pacom-row-sub" style="padding:20px; text-align:center;">本层暂无匹配设备</div>':p.map(c=>`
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
                 <button type="button" class="pacom-drawer-close" style="width:22px; height:22px;" data-dismiss-canvas-notice="1" aria-label="关闭提示">${Fe("x",12)}</button>
               </div>`:""}

        ${e.placingMode&&h?`<div class="dep-canvas-mode-pill" role="status">
                 <span>正在定位「${a(h.name)}」，请点击平面图落点</span>
                 <button type="button" class="dep-canvas-mode-cancel" data-toggle-place="1">取消</button>
               </div>`:C?`<div class="dep-canvas-mode-pill" role="status">
                   <span>回路灯点模式：点击平面图为「${a(h.name)}」布置灯点</span>
                   <button type="button" class="dep-canvas-mode-cancel" data-brush="device">退出</button>
                 </div>`:e.canvasBrush==="light_marker"?`<div class="dep-canvas-mode-pill" role="status">
                     <span>回路灯点模式：请先选择一台照明回路设备</span>
                     ${g?`<button type="button" class="dep-canvas-mode-cancel" data-pick-dev="${a(g.id)}">选中 ${a(ri(g))}</button>`:""}
                   </div>`:y?`<div class="dep-canvas-mode-pill" role="status">
                       <span>底图已更新至 v${y.currentVersion}，请核对本层 ${l.filter(c=>c.planPoint).length} 个点位</span>
                       <button type="button" class="dep-canvas-mode-cancel" data-open-plan-swap-review="${a(e.activeFloorId)}">核对受影响点位</button>
                     </div>`:e.canvasBrush==="zone"&&i?.plan&&!v.some(c=>c.outline)?`<div class="dep-canvas-empty-hint" role="status"><span>本层尚无已绘制的功能区。</span>
                         <button type="button" class="pacom-btn" data-jump-floor-config="${a(i.id)}">前往楼层配置</button></div>`:i?.plan&&l.length===0?`<div class="dep-canvas-empty-hint" role="status">
                         <span>本层底图已就绪，点击右上角「+ 新增设备」即可开始标记</span>
                       </div>`:""}

        <div class="pacom-canvas-stage" data-role="dep-stage" style="cursor:${e.placingMode||C?"crosshair":"grab"};">
          ${i?.plan?`
              <div class="pacom-canvas-viewport" data-role="dep-viewport" style="transform: translate(${e.panX}px, ${e.panY}px) scale(${e.zoom});">
                <div class="pacom-plan-wrap" data-role="deploy-plan">
                  <img class="pacom-plan-img" src="${a(i.plan.imageUrl)}" alt="${a(i.name)} 平面底图" />
                  ${zs(i,v,{labels:e.canvasBrush==="zone"})}
                  ${l.filter(c=>c.planPoint).map(c=>{const L=n&&e.canvasBrush==="device"&&!e.placingMode,_=c.connectivity==="online"&&!c.physicalInstalled?"pacom-dot--warning":ca(c.connectivity,!!c.hardwareBinding).dot;return`
                        <button type="button" class="pacom-pin ${c.id===e.selectedId&&e.drawerOpen?"is-selected":""} ${c.connectivity==="offline"?"pacom-pin--offline":""} ${L?"is-draggable":""}"
                          style="left:${(c.planPoint.x*100).toFixed(2)}%; top:${(c.planPoint.y*100).toFixed(2)}%;"
                          data-pick-dev="${a(c.id)}" ${L?`data-drag-pin="${a(c.id)}"`:""}
                          title="${a(c.name)}${c.physicalInstalled?" ｜ 已复核":" ｜ 待复核"}${L?"（可直接拖拽调整坐标）":""}">
                          <span class="pacom-dot ${_}"></span>
                          <span>${a(ri(c))}</span>
                        </button>`}).join("")}
                  ${e.canvasBrush==="light_marker"?e.lightMarkers.filter(c=>l.some(L=>L.id===c.deviceId)).map(c=>`
                            <span class="dep-light-dot" style="left:${(c.x*100).toFixed(1)}%; top:${(c.y*100).toFixed(1)}%;" title="${a(c.label)}（${a(c.channel)}）">
                              ${Fe("sparkles",12)}<span>${a(c.label.slice(0,6))}</span>
                            </span>`).join(""):""}
                </div>
              </div>`:`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                  <div class="dep-empty-card" data-single-floor-drop="${a(e.activeFloorId)}" style="max-width:440px; width:100%;">
                    <div class="dep-empty-icon">${Fe("upload",20)}</div>
                    <strong class="dep-empty-title">${a(i?.name??"当前楼层")} 暂未上传 2D 平面底图</strong>
                    <span class="pacom-row-sub">${n&&o.spatial?"可直接将平面底图拖拽至此，或点击下方按钮原地上传，上传后立即在此标记设备。":"当前角色为只读权限，请联系项目管理员先为本层上传平面底图。"}</span>
                    ${n&&o.spatial?`<div style="display:flex; gap:8px; flex-wrap:wrap; justify-content:center;">
                             <label class="pacom-btn pacom-btn--primary" style="cursor:pointer;">
                               <span>上传 ${a(i?.name??"本层")} 平面底图</span>
                               <input type="file" name="markingNoPlanUpload_${a(e.activeFloorId)}" accept="image/*" data-upload-floor="${a(e.activeFloorId)}" style="display:none;" ${k} />
                             </label>
                             <button type="button" class="pacom-btn" data-jump-floor-config="${a(e.activeFloorId)}">前往项目配置</button>
                           </div>`:""}
                  </div>
                </div>`}
        </div>

        ${fl(s,e.activeFloorId,"scrubber-floor")}

        ${m?`
            <div class="pacom-canvas-dock" role="toolbar" aria-label="标记图层与缩放">
              <button type="button" class="pacom-dock-btn" aria-pressed="${e.canvasBrush==="device"}" data-brush="device">设备标记</button>
              <button type="button" class="pacom-dock-btn" aria-pressed="${e.canvasBrush==="light_marker"}" data-brush="light_marker">回路灯点</button>
              <button type="button" class="pacom-dock-btn" aria-pressed="${e.canvasBrush==="zone"}" data-brush="zone">功能区</button>
              <span class="pacom-dock-sep" aria-hidden="true"></span>
              <button type="button" class="pacom-dock-icon" data-dep-zoom="out" aria-label="缩小">${Fe("minus",16)}</button>
              <button type="button" class="pacom-dock-btn" style="padding:0 8px; font-variant-numeric:tabular-nums;" data-dep-zoom="reset" data-role="dep-zoom-label">${Math.round(e.zoom*100)}%</button>
              <button type="button" class="pacom-dock-icon" data-dep-zoom="in" aria-label="放大">${Fe("plus",16)}</button>
            </div>`:""}
      </main>
      ${kl(e,!1)}
    </div>
  `}function sc(e){if(e.tree.projects.length===0)return Ya(e.canEdit,e.caps.spatial,"list");const t=e.viewScope.level!=="floor",n=e.floorDevices,o=Hi(e),s=n.filter(m=>m.connectivity==="online").length,i=n.filter(m=>m.connectivity==="offline").length,l=n.filter(_s).length,v=!!(e.listSearch.trim()||e.listStatusFilter!=="all"||e.listCategoryFilter!=="all"),h=e.floorDeviceLoadState??{},f=t?Object.entries(h).filter(([,m])=>m.state!=="loaded"):e.activeFloorId&&h[e.activeFloorId]&&h[e.activeFloorId].state!=="loaded"?[[e.activeFloorId,h[e.activeFloorId]]]:[],p=f.length>0,u=m=>p?"":`（${m}）`,y=t?Object.values(h).filter(m=>m.state==="loaded").length:p?0:1,g=p&&f.every(([,m])=>m.state==="forbidden"),C=p?y===0?g?"当前范围无权查看设备列表（403）":"当前范围设备列表读取失败，暂无法统计数量":`筛选结果 ${o.length} 台 · 已读取 ${n.length} 台（已读 ${y} 层，另有 ${f.length} 个楼层读取失败或无权查看）`:`筛选结果 ${o.length} 台 · 当前范围 ${n.length} 台（${s} 在线、${i} 离线${l?`、${l} 待入网`:""}）`;return`
    <div class="dep-work-row--list ${e.drawerOpen?"is-drawer-open":""}">
      <div class="dep-work-main">
        ${Qo("设备展示","inventory-view",[["list","清单"],["topology","拓扑"]],e.inventoryView)}
        <div class="pacom-log-toolbar">
          <div class="pacom-log-filters">
            <input class="pacom-input" name="deviceListSearch" style="width:220px;" data-list-search placeholder="搜索设备名称或功能区…" value="${a(e.listSearch)}" aria-label="搜索设备列表" />
            <select class="pacom-select" name="deviceListFilter" data-list-filter aria-label="按设备状态筛选">
              <option value="all" ${e.listStatusFilter==="all"?"selected":""}>全部状态${u(n.length)}</option>
              <option value="online" ${e.listStatusFilter==="online"?"selected":""}>仅看在线${u(s)}</option>
              <option value="offline" ${e.listStatusFilter==="offline"?"selected":""}>仅看离线${u(i)}</option>
              ${l>0||e.listStatusFilter==="waiting"?`<option value="waiting" ${e.listStatusFilter==="waiting"?"selected":""}>待入网${u(l)}</option>`:""}
              <option value="unverified" ${e.listStatusFilter==="unverified"?"selected":""}>待物理复核${u(n.filter(m=>!m.physicalInstalled).length)}</option>
            </select>
            <select class="pacom-select" name="deviceCategoryFilter" data-list-cat-filter aria-label="按设备类别筛选">
              <option value="all" ${e.listCategoryFilter==="all"?"selected":""}>全部类别</option>
              ${Object.keys(so).map(m=>`<option value="${m}" ${e.listCategoryFilter===m?"selected":""}>${so[m]}</option>`).join("")}
            </select>
            <button type="button" class="pacom-square-icon-btn" data-refresh-dep="1" title="刷新设备列表" aria-label="刷新设备列表">${Fe("refresh-cw",16)}</button>
          </div>
          <span class="pacom-row-sub">${a(C)}</span>
        </div>

        ${e.inventoryView==="topology"?gl(e,o):`<div class="pacom-table-card">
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
                ${o.length===0?n.length===0?p?`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>${g?"无权查看当前范围设备（403）":"设备列表读取失败"}</strong><span>${a(f.map(([,m])=>m.message).filter(Boolean).join("；")||"请刷新重试或联系管理员核对楼层权限。")}</span><button type="button" class="pacom-btn pacom-btn--sm" style="margin-top:6px;" data-refresh-dep="1">重新加载</button></div></td></tr>`:`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>当前范围暂无登记设备</strong><span>${t?"在设备标记中选择楼层后可登记设备。":"登记设备后可到楼层图上标记位置。"}</span>${!t&&e.canEdit&&e.caps.createDevice?'<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" style="margin-top:6px;" data-open-new-dev="1">+ 新增设备</button>':""}</div></td></tr>`:`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>暂无匹配筛选条件的设备</strong><span>可调整搜索关键词或清空状态与类别筛选条件。</span>${v?'<button type="button" class="pacom-btn pacom-btn--sm" style="margin-top:6px;" data-clear-list-filter="1">清空筛选</button>':""}</div></td></tr>`:o.map(m=>`
                          <tr style="${t?"":"cursor:pointer;"} ${m.id===e.selectedId&&e.drawerOpen?"background:var(--pacom-selected-layer);":""}" ${t?"":`data-open-dev-drawer="${a(m.id)}"`}>
                            <td>
                              <div style="font-weight:450;">${a(m.name)}</div>
                              <div class="pacom-row-sub">${t?a(qa(e.tree,m.floorId,e.viewScope.level==="all-projects"))+" · ":""}${a(e.getZoneLabel(m.logicalZoneId))} ｜ ${a(so[m.category])} ｜ v${m.version}</div>
                              <div class="dep-compact-meta">
                                <span class="pacom-badge ${m.hardwareBinding?"pacom-badge--neutral":"pacom-badge--warning"}">${m.hardwareBinding?m.hardwareBinding.protocol.toUpperCase():"未绑定"}</span>
                                <span class="pacom-badge ${m.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${m.physicalInstalled?"已复核":"待复核"}</span>
                                ${m.planPoint?"":'<span class="pacom-badge pacom-badge--warning">未标记</span>'}
                              </div>
                            </td>
                            <td class="dep-col-secondary"><span class="${m.planPoint?"dep-coordinates":"pacom-badge pacom-badge--warning"}">${m.planPoint?`${Math.round(m.planPoint.x*100)}%, ${Math.round(m.planPoint.y*100)}%`:"未标记"}</span></td>
                            <td class="dep-col-secondary">${m.hardwareBinding?`<strong>${a(m.hardwareBinding.protocol.toUpperCase())} · ${a(m.hardwareBinding.networkAddress)}</strong><div class="pacom-row-sub">${a(m.hardwareBinding.portOrChannel||"通道待登记")}</div>`:"未绑定"}</td>
                            <td class="dep-col-secondary"><span class="pacom-badge ${m.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${m.physicalInstalled?"已复核":"待复核"}</span></td>
                            <td>${(()=>{const k=ca(m.connectivity,!!m.hardwareBinding);return`<span class="pacom-badge ${k.cls}">${k.label}</span>`})()}</td>
                            <td class="dep-device-actions">
                              <div class="dep-object-actions">
                                ${t?`<button type="button" class="pacom-btn pacom-btn--sm" data-open-scoped-device="${a(m.id)}">查看设备</button>`:`<button type="button" class="pacom-btn pacom-btn--sm" data-view-binding="${a(m.id)}">查看绑定</button>
                                ${xl("dep-device-"+m.id,m.name,`
                                ${m.hardwareBinding&&!m.physicalInstalled&&e.canEdit?`<button type="button" class="pacom-btn pacom-btn--sm" data-quick-verify-dev="${a(m.id)}">一键复核</button>`:""}
                                <button type="button" class="pacom-btn pacom-btn--sm" data-ping-dev="${a(m.id)}" ${e.canEdit?"":'disabled title="需部署编辑权限"'}>定位闪灯</button>
                                <button type="button" class="pacom-btn pacom-btn--sm" data-open-dev-params="${a(m.id)}">配置</button>
                                <button type="button" class="pacom-btn pacom-btn--sm" data-ftt-dev="${a(m.id)}" ${e.canEdit?"":'disabled title="当前角色为只读权限"'}>单机自检</button>`)}`}
                              </div>
                            </td>
                          </tr>`).join("")}
              </tbody>
            </table>
          </div>

        </div>`}
      </div>
      ${kl(e,!0)}
    </div>
  `}function ic(e){if(e.tree.projects.length===0)return Ya(e.canEdit,e.caps.spatial,"folder-kanban");const t=io(e.canEdit,e.caps.deviceGroups,"待后端设备分组接口对接"),n=new Map(e.floorDevices.map(p=>[p.id,p])),o=e.groupSearch.trim().toLowerCase(),s=e.groups.filter(p=>[p.name,...p.deviceIds.map(u=>n.get(u)?.name??"")].some(u=>u.toLowerCase().includes(o))),i=s.filter(p=>p.track==="mesh_auto"),l=s.filter(p=>p.track==="cloud_biz"),v=s.find(p=>p.id===e.selectedGroupId)??s[0],h=p=>{const u=p.map(y=>n.get(y)?.name??y).slice(0,3);return u.length===0?"暂未编排成员设备":`${u.join("、")}${p.length>3?` 等 ${p.length} 台`:""}`},f=p=>{const u=p.deviceIds.map(g=>n.get(g)),y=p.track==="mesh_auto"&&p.groupType.includes("灯")&&!u.some(g=>g?.category==="lighting");return`
    <div class="pacom-setting-row dep-group-row" data-selected="${p.id===v?.id}">
      <div class="pacom-setting-meta" style="gap:4px;">
        <span class="pacom-setting-title" style="flex-wrap:wrap; row-gap:4px;">
          <button type="button" class="dep-text-button" data-select-group="${a(p.id)}" aria-expanded="${p.id===v?.id}">${a(p.name)}</button>
          <span class="pacom-badge pacom-badge--neutral" style="white-space:nowrap;">${a(p.groupType)}</span>
          ${y?'<span class="pacom-badge pacom-badge--warning" style="white-space:nowrap;">缺照明执行端</span>':""}
        </span>
        <span class="dep-group-desc">${p.deviceIds.length} 台成员 · ${u.filter(g=>!g||g.connectivity!=="online").length} 台待检查 ｜ ${a(h(p.deviceIds))}</span>
      </div>
      <div class="pacom-setting-control">
        <button type="button" class="pacom-btn pacom-btn--sm" data-test-group="${a(p.id)}" ${e.canEdit?"":'disabled title="需部署编辑权限"'}>组控测试</button>
        ${xl("dep-group-"+p.id,p.name,`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-group="${a(p.id)}" ${t}>编辑</button>
        <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-group="${a(p.id)}" ${t}>删除</button>`)}
      </div>
    </div>`};return`
    <input type="search" class="pacom-input" aria-label="搜索分组或成员" placeholder="搜索组名或成员" data-group-search value="${a(e.groupSearch)}">
    <div class="dep-group-columns">
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title" style="display:inline-flex; align-items:center; gap:6px;">
            <span>端侧蓝牙 Mesh 自治组（${i.length}）</span>
            ${gn("端侧蓝牙 Mesh 自治组说明","用于照明与人感/光感本地自治联动，断网仍可端侧执行；系统会自动纳入本层蓝牙适配器或边缘网关以防状态漏报。")}
          </h2>
        </div>
        <div class="pacom-settings-card">
          ${i.length===0?`<div class="pacom-setting-row"><span class="pacom-row-sub">${o?"没有匹配的端侧自治分组":"本层暂无端侧自治分组"}</span></div>`:i.map(f).join("")}
        </div>
      </section>

      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title" style="display:inline-flex; align-items:center; gap:6px;">
            <span>云端业务分组（${l.length}）</span>
            ${gn("云端业务分组说明","适用于空调、标牌或行政部门批控场景，无需依赖蓝牙 Mesh 配网，可供空间总览与智能策略复用。")}
          </h2>
        </div>
        <div class="pacom-settings-card">
          ${l.length===0?`<div class="pacom-setting-row"><span class="pacom-row-sub">${o?"没有匹配的云端业务分组":"本层暂无云端业务分组"}</span></div>`:l.map(f).join("")}
        </div>
      </section>
    </div>
    ${v?`<section class="dep-section-card"><h3>${a(v.name)} · 成员</h3>${v.deviceIds.map(p=>{const u=n.get(p);return u?`<div class="pacom-setting-row"><span>${a(u.name)} <small>${a(ca(u.connectivity,!!u.hardwareBinding).label)}</small></span><button class="pacom-btn" data-topo-jump="${a(p)}">定位设备</button></div>`:"<p>成员资料不可用</p>"}).join("")||"<p>尚未添加成员</p>"}</section>`:""}
  `}function lc(e){if(e.tree.projects.length===0)return Ya(e.canEdit,e.caps.spatial,"waypoints");const t=e.floorDevices,n=t.filter(s=>s.category==="gateway"),o=t.filter(s=>s.connectivity==="online");return`<div class="dep-summary-strip"><span>网关 <b>${n.length}</b></span><span>关联末端 <b>${t.filter(s=>s.category!=="gateway"&&s.hardwareBinding).length}</b></span><span>无线末端 <b>${t.filter(s=>s.category!=="gateway"&&s.hardwareBinding&&Ga(s)).length}</b> · 有线末端 <b>${t.filter(s=>s.category!=="gateway"&&s.hardwareBinding&&!Ga(s)).length}</b></span><span>在线 <b>${o.length} / ${t.length}</b></span><span>基线 ${e.edgeSync.version>0?`v${e.edgeSync.version}`:"待建立"} · ${e.edgeSync.dirty||!e.edgeSync.lastSyncedAt?"待同步":"已同步"}<small>最近同步 ${a(e.edgeSync.lastSyncedAt||"暂无记录")}</small></span></div>
    ${Qo("设备网络关系","topo-mode",[["mesh","硬件绑定"],["business","业务联动"]],e.topoMode)}
    ${e.meshFindings.length?`<div class="dep-section-card">${e.meshFindings.map(s=>`<p>${a(s.title)} ${s.deviceId?`<button class="pacom-btn" data-topo-jump="${a(s.deviceId)}">定位</button>`:""}</p>`).join("")}<button class="pacom-btn" data-clear-mesh-findings>清除结果</button></div>`:""}
    ${e.topoMode==="mesh"?gl(e):`<div class="dep-binding-graph">${e.groups.map(s=>`<div class="dep-graph-branch"><strong class="dep-graph-root">${a(s.name)}<small>${a(s.groupType)}</small></strong><ul class="dep-graph-targets">${s.deviceIds.map(i=>{const l=t.find(v=>v.id===i);return l?`<li><button class="dep-graph-node" data-topo-jump="${a(i)}">${a(l.name)}</button></li>`:"<li>成员资料不可用</li>"}).join("")}</ul></div>`).join("")||"<p>尚未登记业务分组</p>"}</div>`}`}function Il(e){return`<section class="pacom-settings-card pacom-project-directory" aria-label="可访问项目">
    <h3 class="pacom-section-title">项目 <span>${e.projects.length}</span></h3>
    ${e.projects.map(t=>{const n=e.buildings.filter(o=>o.projectId===t.id);return`<button type="button" class="pacom-project-directory-row" data-global-space-pick="project:${a(t.id)}">
        <span><strong>${a(t.name)}</strong><small>${a([...new Set([t.province,t.city].filter(Boolean))].join(""))}</small></span>
        <span>${n.length} 栋可见楼宇 ${Fe("chevron-right",16)}</span></button>`}).join("")}
  </section>`}function vn(e,t,n){return e?t?"":`disabled title="${a(n)}"`:'disabled title="当前角色为只读权限"'}function rc(e,t,n){const{tree:o,canEdit:s,caps:i}=e;if(o.projects.length===0)return Ya(s,i.spatial,"layers");const l=o.projects.find(h=>h.id===e.activeProjectId);if(e.viewScope.level==="all-projects"||!l)return Il(o);const v=o.buildings.filter(h=>h.projectId===l.id);if(e.projectDrill==="building"||e.projectDrill==="floor"){const h=v.find(f=>f.id===e.activeBuildingId)??v[0]??null;if(!h)return xi(e,l,v);if(e.projectDrill==="floor"){const f=e.sortedBuildingFloors(h.id),p=f.find(u=>u.id===e.activeFloorId)??f[0]??null;if(p)return dc(e,l,h,f,p,t,n)}return cc(e,l,v,h)}return xi(e,l,v)}function jl(e,t){return e.managedFloorMode==="selected"?t.length?`指定楼层 · ${t.length>6?`${t.length} 个已建楼层`:t.map(n=>n.name).join("、")}`:"指定楼层 · 尚未添加":e.managedFloorMode?`整栋 · 地上 ${e.aboveFloors} 层${e.belowFloors>0?` · 地下 ${e.belowFloors} 层`:""}${e.hasRoof?" · 含 RF":""}`:`已建 ${t.length} 个楼层 · 管理范围待确认`}function El(e,t,n){return`<nav class="dep-project-location" aria-label="当前位置">
    <button type="button" class="dep-project-location-link" data-proj-drill="overview">${a(e)}</button>
    <span class="dep-project-location-sep" aria-hidden="true">›</span>
    ${n?`<button type="button" class="dep-project-location-link" data-proj-drill="building">${a(t)}</button><span class="dep-project-location-sep" aria-hidden="true">›</span><span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${a(n)}</span>`:`<span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${a(t)}</span>`}
  </nav>`}function xi(e,t,n){const{canEdit:o,caps:s}=e,i=vn(o,s.spatial,"待后端空间建档接口对接"),l=vn(o,s.createBuilding,"暂不支持创建楼宇与楼层"),v=n.flatMap(m=>e.sortedBuildingFloors(m.id)),h=Wr(t),f=js(t.location),p=v.filter(m=>!!m.plan).length,y=[[...new Set([t.province,t.city].filter(Boolean))].join(""),t.address].filter(Boolean).join(" · "),g=!o||!s.createBuilding,C=t.description?.trim();return`
    <section class="dep-project-config dep-project-config--overview" aria-label="项目空间结构">
      <div class="dep-project-strip">
        <div class="dep-project-summary-row"><div class="dep-project-strip-main">
          <div class="dep-project-cover" aria-hidden="true">${t.imageUrl?`<img src="${a(t.imageUrl)}" alt="" />`:Fe("building-2",20)}</div>
          <div class="dep-project-root-copy">
            <strong class="dep-project-root-name">${a(t.name)}</strong>
            ${y||t.projectType?`<span class="pacom-row-sub">${a([t.projectType,y].filter(Boolean).join(" · "))}</span>`:""}
            <span class="pacom-row-sub">${n.length} 栋${o?"":"可见"}楼宇${v.length?` · ${v.length} 个已建楼层`:""}${t.location?.confirmed?" · 已确认项目落点":""}${v.length?` · 底图 ${p}/${v.length}`:""}</span>
          </div>
        </div>
        ${o?`<button type="button" class="pacom-btn" data-open-edit-proj="1" ${i}>编辑项目</button>`:""}
        </div>
        <details class="dep-project-record"><summary><span>项目资料</span>${Fe("chevron-down",16)}</summary>
          <dl>${C?`<dt>项目说明</dt><dd class="dep-project-description">${a(C)}</dd>`:""}
            <dt>项目时区</dt><dd>${t.timezone?a(sl(t.timezone)):"尚未设置"}</dd>
            <dt>地图坐标</dt><dd class="dep-record-coords">${f&&t.location?`<span data-project-coords>${a(f)}</span><small>坐标系 ${Bn(t.location.crs)}</small>${h?`<a href="${a(h)}" target="_blank" rel="noopener noreferrer">查看项目地图</a>`:""}`:t.location?"坐标无效，请核对":"尚未设置"}</dd>
          </dl></details>
      </div>
      ${n.length===0?`<section class="dep-first-project dep-first-building">
            <span class="dep-first-icon" aria-hidden="true">${Fe("building-2",20)}</span>
            <h3>${g?"暂无可访问的楼宇":"尚无楼宇"}</h3>
            <p>${g?"请联系机构管理员核对楼宇访问范围。":"添加项目中的第一栋楼宇。"}</p>
            ${g?"":`<button type="button" class="pacom-btn" data-open-new-bld="1">${Fe("plus",16)} 添加楼宇</button>`}
          </section>`:`<section class="dep-project-topology"><header><h2 class="pacom-section-title">空间拓扑</h2><div class="dep-topology-actions">${o?`<button type="button" class="pacom-btn" data-open-new-bld="1" ${l}>${Fe("plus",16)} 添加楼宇</button>`:""}<div class="dep-tree-zoom"><output aria-label="当前缩放" data-tree-zoom-label>100%</output>${vl()}</div></div></header><div class="dep-tree-frame"><div data-spatial-tree class="dep-spatial-children-scroll" tabindex="0" aria-label="${a(t.name)}的楼宇">
            <div class="dep-tree-scene"><svg class="dep-tree-edges" aria-hidden="true"></svg><div class="dep-tree-root" aria-current="true">${Fe("building-2",16)} ${a(t.name)}</div><ul class="dep-spatial-children">
              ${n.map(m=>{const k=e.sortedBuildingFloors(m.id),c=k.filter(_=>!!_.plan).length,L=m.managedFloorMode==="whole"?Jo(m,k):[];return`<li class="dep-spatial-branch">
                  <article class="dep-building-card dep-project-building-card">
                    <button type="button" class="dep-project-building-open" data-drill-building="${a(m.id)}" aria-label="进入 ${a(m.name)} 楼层配置">
                      <span class="dep-building-stage">
                        ${m.imageUrl?`<img src="${a(m.imageUrl)}" alt="" />`:`<span class="dep-project-building-no-image">${Fe("building-2",20)}<span>未上传楼宇图片</span></span>`}
                      </span>
                      <span class="dep-building-body">
                        <span class="dep-building-name"><span>${a(m.name)}</span></span>
                        <span class="pacom-row-sub dep-project-managed-description">${a(jl(m,k))}</span>
                        <span class="pacom-row-sub">${k.length?`底图 ${c}/${k.length}${c===k.length?" · 已齐全":` · 待上传 ${k.length-c} 层`}`:"尚未添加楼层"}</span>
                      </span>
                      <span class="dep-building-arrow" aria-hidden="true">查看楼层 ${Fe("chevron-right",14)}</span>
                    </button>
                    <div class="dep-project-building-actions">
                      ${L.length?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-fill-missing-floors="${a(m.id)}" ${i}>补齐 ${L.length} 个规划楼层</button>`:"<span></span>"}
                      <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-building="${a(m.id)}" ${i}>编辑</button>
                    </div>
                  </article>
                </li>`}).join("")}
            </ul></div>
          </div></div></section>`}
    </section>
  `}function cc(e,t,n,o){const{canEdit:s,caps:i}=e,l=vn(s,i.spatial,"待后端空间建档接口对接"),v=e.sortedBuildingFloors(o.id),h=v.filter(c=>!c.plan),f=h.length,p=f===1?h[0]:null,u=v.filter(c=>e.tree.zones.filter(L=>L.floorId===c.id).length===0).length,y=o.managedFloorMode==="whole"?Jo(o,v):[],g=v.filter(c=>!c.areaSqm),C=g.filter(c=>c.kind==="above"?!0:c.kind==="below"?e.batchAreaIncludeBelow:c.kind==="roof"?e.batchAreaIncludeRoof:!1),m=e.floorListSearch.trim().toLowerCase(),k=v.filter(c=>{if(e.floorListFilter==="missing_plan"&&c.plan||e.floorListFilter==="missing_zone"&&e.tree.zones.filter(L=>L.floorId===c.id).length>0)return!1;if(m){const L=e.tree.zones.filter(_=>_.floorId===c.id).map(_=>_.name).join(" ");if(!`${c.name} ${L}`.toLowerCase().includes(m))return!1}return!0});return`
    <div class="dep-project-config dep-project-config--building">
    <div class="dep-drill-bar">
      <div class="dep-project-heading-copy">
        ${El(t.name,o.name)}
        <div class="dep-project-heading-meta">
        ${n.length>1?`<select class="pacom-select" name="drillBuildingSelect" data-switch-drill-building aria-label="切换当前楼宇">
                 ${n.map(c=>`<option value="${a(c.id)}" ${c.id===o.id?"selected":""}>${a(c.name)}</option>`).join("")}
               </select>`:""}
        <span class="pacom-row-sub dep-project-managed-description">${a(jl(o,v))}</span>
        </div>
      </div>
      <div class="pacom-unified-head-actions">
        <div class="dep-row-menu-wrap dep-l2-more-wrap">
          <button type="button" class="pacom-square-icon-btn" data-toggle-l2-more="1" aria-haspopup="menu" aria-expanded="${e.l2MoreOpen}" aria-label="更多楼宇操作" title="更多楼宇操作">
            ${Fe("more-horizontal",16)}
          </button>
          ${e.l2MoreOpen?`<div class="dep-row-menu" role="menu" style="min-width:148px;">
                   <button type="button" class="dep-row-menu-item" role="menuitem" data-edit-building="${a(o.id)}" ${l}>楼宇参数</button>
                   ${g.length>0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-batch-fill-area="${a(o.id)}" ${l}>批量填面积</button>`:""}
                   ${v.length>0&&y.length>0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-fill-missing-floors="${a(o.id)}" ${l}>补齐缺失 ${y.length} 层</button>`:""}
                   ${v.length>0&&f===0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-open-batch-modal="1" ${l}>批量替换底图</button>`:""}
                 </div>`:""}
        </div>
        ${v.length?`<button type="button" class="pacom-btn" data-open-new-floor="1" ${l}>新增楼层</button>`:""}
        ${p?`<label class="pacom-btn pacom-btn--primary dep-project-upload" style="opacity:${!s||!i.spatial?"0.45":"1"};">
                 <span>上传 ${a(p.name)} 底图</span>
                 <input type="file" class="dep-project-file-input" name="singleMissingPlan_${a(p.id)}" accept="image/*" data-upload-floor="${a(p.id)}" ${l} />
               </label>`:f>1?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-batch-modal="1" ${l}>批量上传底图</button>`:""}
      </div>
    </div>

    ${v.length===0?`
        <div class="dep-empty-card">
          <div class="dep-empty-icon">${Fe("layers",20)}</div>
          <strong class="dep-empty-title">${a(o.name)} 暂无楼层</strong>
          <span class="pacom-row-sub">先添加需要管理的楼层，再上传对应的平面底图。</span>
          <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-floor="1" ${l}>新增楼层</button>
        </div>`:`
        <div class="pacom-log-toolbar">
          <div class="pacom-log-filters">
            <div class="pacom-tabs" role="tablist" aria-label="楼层筛选">
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorListFilter==="all"}" data-floor-list-filter="all">全部 ${v.length}</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorListFilter==="missing_plan"}" data-floor-list-filter="missing_plan">缺底图 ${f}</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorListFilter==="missing_zone"}" data-floor-list-filter="missing_zone">缺功能区 ${u}</button>
            </div>
            <input class="pacom-input" name="floorListSearch" style="width:220px;" data-floor-list-search placeholder="搜索楼层或功能区…" value="${a(e.floorListSearch)}" aria-label="搜索楼层或功能区" />
          </div>
        </div>

        ${e.batchAreaOpen?`<form data-apply-batch-area="${a(o.id)}" class="pacom-card" style="padding:14px 16px; gap:10px;">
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
                     <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${C.length===0||!s||!i.spatial?"disabled":""}>应用至 ${C.length} 个空缺层</button>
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
                ${k.length===0?'<tr><td colspan="6"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>当前筛选无匹配楼层</strong><span>可切换回「全部」查看已建楼层。</span></div></td></tr>':k.map(c=>{const L=e.tree.zones.filter(_=>_.floorId===c.id);return`
                            <tr style="cursor:pointer;" data-drill-floor="${a(c.id)}">
                              <td>
                                <div style="display:inline-flex; align-items:center; gap:8px;">
                                  <span class="pacom-dot ${c.plan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                  <strong>${a(c.name)}</strong>
                                </div>
                              </td>
                              <td><span class="pacom-row-sub">${c.areaSqm?`${c.areaSqm} m²`:"—"}</span></td>
                              <td><div class="dep-project-boundary-summary">${c.managementBoundary?.mode==="partial"?`<span>部分区域</span><span class="pacom-row-sub">${a(c.managementBoundary.areaName)}</span>${bn(c)?'<span class="pacom-badge pacom-badge--warning">边界待复核</span>':""}`:"<span>整层</span>"}</div></td>
                              <td>
                                <div style="display:inline-flex; align-items:center; gap:8px;">
                                  ${c.plan?`<button type="button" class="dep-floor-thumb" data-open-lightbox="1" data-lb-title="${a(o.name)} ${a(c.name)} 平面底图" data-lb-src="${a(c.plan.imageUrl)}" title="查看大图"><img src="${a(c.plan.imageUrl)}" alt="${a(c.name)}" /></button>
                                         <span class="pacom-badge ${e.planChangeAlerts[c.id]?"pacom-badge--warning":"pacom-badge--online"}">${e.planChangeAlerts[c.id]?"换图待核对":"已就绪"}</span>`:'<span class="pacom-badge pacom-badge--warning">待上传</span>'}
                                  <label class="pacom-btn pacom-btn--ghost pacom-btn--sm dep-project-upload" data-stop-row="1" style="opacity:${!s||!i.spatial?"0.45":"1"};">
                                    <span>${c.plan?"替换":"上传"}</span>
                                    <input type="file" class="dep-project-file-input" name="floorPlan_${a(c.id)}" accept="image/*" data-upload-floor="${a(c.id)}" ${l} />
                                  </label>
                                </div>
                              </td>
                              <td>
                                ${L.length>0?`<span>${L.length} 区</span> <span class="pacom-row-sub" style="margin-left:4px;">${a(L.slice(0,2).map(_=>_.name.replace(new RegExp(`^${c.name}\\s*`,"i"),"")).join("、"))}${L.length>2?"…":""}</span>`:'<span class="pacom-row-sub">未划分</span>'}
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
            <span>显示 ${k.length} / ${v.length} 层 ｜ 已传底图 ${v.length-f} 层</span>
          </div>
        </div>`}
    </div>
  `}function dc(e,t,n,o,s,i,l){const{canEdit:v,caps:h}=e,f=vn(v,h.spatial,"待后端空间建档接口对接"),p=vn(v,h.floorDocs,"待后端工程资料接口对接"),u=e.tree.zones.filter(L=>L.floorId===s.id),y=e.floorDocs.filter(L=>L.floorId===s.id),g=e.floorDevices.filter(L=>L.floorId===s.id),C=e.floorDeviceLoadState?.[s.id],m=Ro(s.id,e.tree,e.session.scope,h.spatial,e.buildingDevicesByFloor.get(s.id),C),k=o.filter(L=>L.id!==s.id),c=v&&h.spatial;return`
    <div class="dep-project-config dep-project-config--floor">
    <div class="dep-drill-bar">
      <div class="dep-project-heading-copy">
        ${El(t.name,n.name,s.name)}
        <div class="dep-project-heading-meta">
          <span class="pacom-row-sub">${s.plan?`底图 v${s.plan.planVersion}`:"待上传底图"} · ${u.length} 个功能区</span>
        </div>
      </div>
      ${s.plan?`<div class="pacom-unified-head-actions">
        <button type="button" class="pacom-btn" data-jump-floor-marking="${a(s.id)}">前往设备标记 →</button>
      </div>`:""}
    </div>

    <div class="dep-floor-workbench">
      <div class="dep-fit-area">${fl(o,s.id,"drill-floor-btn")}${s.plan?vl():""}</div>
      <button type="button" data-floor-inspector class="pacom-btn dep-inspector-switch" aria-expanded="true">收起详情</button>
      ${s.plan?i(s):""}
    <div class="dep-plan-preview-box" ${c?`data-single-floor-drop="${a(s.id)}"`:""}>
      ${s.plan?`<div class="dep-plan-toolbar">
        <button type="button" class="dep-plan-tool-btn" data-open-lightbox="1" data-lb-title="${a(n.name)} ${a(s.name)} 平面底图" data-lb-src="${a(s.plan.imageUrl)}">查看大图</button>
        <label class="dep-plan-tool-btn dep-project-upload" style="opacity:${c?"1":"0.45"};">
          <span>替换底图</span>
          <input type="file" class="dep-project-file-input" name="floorPlanDrop_${a(s.id)}" accept="image/*" data-upload-floor="${a(s.id)}" ${f} />
        </label>
        ${s.managementBoundary?.mode==="partial"||u.some(L=>L.outline)?"":`<button type="button" class="dep-plan-tool-btn" style="color:var(--pacom-status-critical);" data-clear-floor-plan="${a(s.id)}" ${f}>移除底图</button>`}
      </div>`:""}
      ${s.plan?l(s):`<div class="dep-plan-empty-drop">
               <div class="dep-empty-icon">${Fe("upload",20)}</div>
               <strong style="font-size:14px; font-weight:450; color:var(--pacom-text-primary);">${a(s.name)} 尚未上传平面底图</strong>
               <span class="pacom-row-sub">${c?"拖拽图片到此处，或选择文件。支持 WebP / PNG / JPG。":v?"底图上传功能暂不可用。":"可由具有编辑权限的成员上传底图。"}</span>
               ${c?`<label class="pacom-btn pacom-btn--primary dep-project-upload">
                 <span>选择平面图文件</span>
                 <input type="file" class="dep-project-file-input" name="floorPlanEmpty_${a(s.id)}" accept="image/*" data-upload-floor="${a(s.id)}" ${f} />
               </label>`:""}
             </div>`}
    </div>

    ${s.plan?"":i(s)}
    </div>

    <section class="pacom-section">
      <div class="pacom-section-head">
        <h2 class="pacom-section-title">楼层属性与空间划分</h2>
        <span class="pacom-row-sub">${C?.state==="loaded"?`已关联 ${g.length} 台设备`:"设备清单待核实"} ｜ ${u.length} 个功能区</span>
      </div>
      <div class="pacom-settings-card">
        <div class="pacom-setting-row pacom-setting-row--end">
          <form data-save-floor="${a(s.id)}" style="display:flex; align-items:flex-end; gap:12px; flex-wrap:wrap; flex:1;">
            <label class="dep-field" style="width:120px;">
              <span class="dep-field-label">楼层名称</span>
              <input class="pacom-input" name="fName" value="${a(s.name)}" required ${f} />
            </label>
            <label class="dep-field" style="width:150px;">
              <span class="dep-field-label">建筑面积 (m²)</span>
              <input class="pacom-input" name="fArea" type="number" step="0.1" value="${a(s.areaSqm??"")}" placeholder="选填" ${f} />
            </label>
            <button type="submit" class="pacom-btn" ${f}>保存属性</button>
          </form>
          <button type="button" class="pacom-btn pacom-btn--danger" data-delete-floor="${a(s.id)}" ${m?`disabled title="${a(m)}"`:""}>删除楼层</button>
        </div>

        <div class="pacom-setting-row" style="justify-content:space-between; gap:12px;">
          <div style="display:flex; align-items:center; gap:8px;">
            <div class="pacom-tabs" role="tablist" aria-label="楼层附属配置">
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorDetailTab==="zones"}" data-floor-detail-tab="zones">功能区（${u.length}）</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorDetailTab==="docs"}" data-floor-detail-tab="docs">工程资料（${y.length}）</button>
            </div>
            ${gn("功能区与工程资料说明","功能区用于按办公区、实验区、会议室等逻辑范围归类设备与策略；跨楼层复用名称和类型，轮廓在各层图纸上分别绘制。")}
          </div>
          ${e.floorDetailTab==="zones"?u.length>0&&k.length>0?`<button type="button" class="pacom-btn" data-open-copy-zones="${a(s.id)}" ${f}>复用至其他层…</button>`:"":`<label class="pacom-btn" style="cursor:${!v||!h.floorDocs?"not-allowed":"pointer"}; opacity:${!v||!h.floorDocs?"0.45":"1"};">
                   <span>+ 关联文件</span>
                   <input type="file" name="attachDoc_${a(s.id)}" accept=".pdf,.xlsx,.xls,.csv,.doc,.docx,.dwg,.png,.jpg,.jpeg,.webp,.txt" data-attach-doc="${a(s.id)}" style="display:none;" ${p} />
                 </label>`}
        </div>

        ${e.floorDetailTab==="zones"?`
              ${u.length===0?`
                  <div class="pacom-setting-row" style="flex-direction:column; align-items:flex-start; gap:10px;">
                    <span class="pacom-row-sub">可用模板批量添加功能区名称，再在图上绘制轮廓。</span>
                    <div style="display:flex; flex-wrap:wrap; gap:8px;">
                      ${ll.map(L=>`<button type="button" class="pacom-btn pacom-btn--sm" data-apply-zone-tpl="${a(L.key)}" data-tpl-floor="${a(s.id)}" ${f}>+ ${a(L.label)}</button>`).join("")}
                    </div>
                  </div>`:u.map(L=>e.editingZoneId===L.id?`
                            <form class="pacom-setting-row" style="gap:10px; justify-content:flex-start; align-items:flex-end;" data-save-edit-zone="${a(L.id)}" data-zone-floor="${a(s.id)}">
                              <label class="dep-field" style="width:220px;">
                                <span class="dep-field-label">功能区名称</span>
                                <input class="pacom-input" name="zName" maxlength="80" value="${a(L.name)}" required ${f} />
                              </label>
                              <label class="dep-field" style="width:140px;">
                                <span class="dep-field-label">空间类型</span>
                                <select class="pacom-select" name="zCat" ${f}>
                                  ${Object.keys(Mn).map(_=>`<option value="${_}" ${L.category===_?"selected":""}>${Mn[_]}</option>`).join("")}
                                </select>
                              </label>
                              <button type="submit" class="pacom-btn pacom-btn--primary" ${f}>保存</button>
                              <button type="button" class="pacom-btn" data-cancel-edit-zone="1">取消</button>
                            </form>`:`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">${a(L.name)} <span class="pacom-badge pacom-badge--neutral">${a(Mn[L.category]??L.category)}</span></span><span class="pacom-row-sub">${L.outline?Tn(L,s)?"轮廓待复核":"已绘制轮廓":"待绘制"}</span>
                              </div>
                              <div class="pacom-setting-control">
                                ${s.plan?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-zone-list-draw="${a(L.id)}" ${bn(s)?'disabled title="请先复核管理边界"':f}>${L.outline?Tn(L,s)?"复核轮廓":"编辑轮廓":"绘制轮廓"}</button>`:""}
                                <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-zone="${a(L.id)}" ${f}>编辑资料</button>
                                <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-zone="${a(L.id)}" ${f}>删除</button>
                              </div>
                            </div>`).join("")}
              <form class="pacom-setting-row" style="gap:10px; justify-content:flex-start; align-items:flex-end;" data-add-zone="${a(s.id)}">
                <label class="dep-field" style="width:240px;">
                  <span class="dep-field-label">新增功能区</span>
                  <input class="pacom-input" name="zoneName" maxlength="80" placeholder="如：${a(s.name)} 东侧实验区" required ${f} />
                </label>
                <label class="dep-field" style="width:140px;">
                  <span class="dep-field-label">空间类型</span>
                  <select class="pacom-select" name="zoneCat" ${f}>
                    ${Object.keys(Mn).map(L=>`<option value="${L}">${Mn[L]}</option>`).join("")}
                  </select>
                </label>
                <button type="submit" class="pacom-btn" ${f}>+ 添加功能区</button>
              </form>`:y.length===0?'<div class="pacom-setting-row"><span class="pacom-row-sub">本层暂无关联竣工图纸或设备手册，可点击右上角「+ 关联文件」挂载。</span></div>':y.map(L=>`
                    <div class="pacom-setting-row">
                      <div class="pacom-setting-meta">
                        <span class="pacom-setting-title">${a(L.name)}</span>
                        <span class="pacom-row-sub">${a(L.boundScope)} · ${L.planVersion?`关联底图 v${L.planVersion}`:"未记录底图版本"} ｜ ${a(L.size)} ｜ ${a(L.updatedAt)}</span>
                      </div>
                      <div class="pacom-setting-control">
                        <select class="pacom-select" name="docCat_${a(L.id)}" data-doc-category="${a(L.id)}" aria-label="资料分类" style="width:108px;" ${vn(v,h.manageDocs,"待后端资料分类接口对接")}>
                          ${zr.map(_=>`<option value="${_}" ${L.category===_?"selected":""}>${_}</option>`).join("")}
                        </select>
                        <button type="button" class="pacom-btn pacom-btn--sm" data-preview-doc="${a(L.id)}">${L.fileUrl?"打开":"查阅"}</button>
                        <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-doc="${a(L.id)}" ${vn(v,h.manageDocs,"待后端工程资料删除接口对接")}>删除</button>
                      </div>
                    </div>`).join("")}
      </div>
    </section>
    </div>
  `}function Eo(e,t,n){const o=e.projects.find(l=>l.id===t?.projectId);if(!o)return{level:"overview",projectId:(e.projects.find(v=>v.id===n)??e.projects[0])?.id??""};const s=e.buildings.find(l=>l.id===t?.buildingId&&l.projectId===o.id);if(!s||t?.level==="overview")return{level:"overview",projectId:o.id};const i=e.floors.find(l=>l.id===t?.floorId&&l.buildingId===s.id);return!i||t?.level!=="floor"?{level:"building",projectId:o.id,buildingId:s.id}:{level:"floor",projectId:o.id,buildingId:s.id,floorId:i.id}}function jn(e,t){return e.querySelector(`[name="${t}"]`)?.value??""}function pc(e,t){const n=e.querySelector('[name="bFloorMode"]:checked')?.value;return{name:jn(e,"bName"),area:jn(e,"bArea"),stdFloorArea:jn(e,"bStdFloorArea"),above:jn(e,"bAbove"),below:jn(e,"bBelow"),hasRoof:e.querySelector('[name="bRoof"]')?.checked??!1,floorMode:n==="whole"||n==="selected"?n:"",selectedFloors:jn(e,"bSelectedFloors"),imageUrl:t}}function ki(e,t){const n=e.name.trim(),o=e.area.trim()?Number(e.area):null;if(!n||o!==null&&(!Number.isFinite(o)||o<0))return null;const s={};if(n!==t.name.trim()&&(s.name=n),o!==(t.areaSqm??null)&&(s.areaSqm=o),e.imageUrl&&e.imageUrl!==t.imageUrl&&(s.imageUrl=e.imageUrl),t.managedFloorMode!=="selected"&&(e.above!==String(t.aboveFloors)||e.below!==String(t.belowFloors)||e.hasRoof!==t.hasRoof)){const i=Number(e.above),l=Number(e.below);if(!e.above.trim()||!e.below.trim()||!Number.isInteger(i)||i<0||i>Ot.above||!Number.isInteger(l)||l<0||l>Ot.below||!(i||l||e.hasRoof))return null;i!==t.aboveFloors&&(s.aboveFloors=i),l!==t.belowFloors&&(s.belowFloors=l),e.hasRoof!==t.hasRoof&&(s.hasRoof=e.hasRoof)}return s}function Xn(e,t){e.selected=t,e.insertAfter=void 0;const n=e.vertices[t];n&&(e.cursor={...n})}function uc(e,{floor:t,zones:n}){const o=n.find(s=>s.id===e.id);return(!e.id||!!o)&&e.revision===(o?.revision??0)&&e.planVersion===t.plan?.planVersion&&e.boundaryRevision===(t.managementBoundary?.revision??0)}const En=e=>Math.round(Math.max(0,Math.min(1,e))*1e4)/1e4,mc={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},Lo=e=>`left:${e.x*100}%;top:${e.y*100}%`;function fc(){const e=new Map,t=new Map;function n(i,l){if(!i.plan)return;const v=structuredClone(l?.outline?.vertices??[]);e.set(i.id,{id:l?.id,name:l?.name??"",category:l?.category??"office",revision:l?.revision??0,planVersion:i.plan.planVersion,boundaryRevision:i.managementBoundary?.revision??0,vertices:v,history:[],selected:-1,cursor:v.at(-1)??{x:.5,y:.5},saving:!1,error:""}),l&&t.set(i.id,l.id)}function o(i){const{floor:l,zones:v,devices:h,canWrite:f}=i;if(!l.plan)return"";const p=e.get(l.id),u=p&&f(p.id)?p:void 0,y=v.find(L=>L.id===t.get(l.id)),g=bn(l),C=!!(u&&(u.conflict||!uc(u,i))),m=!!u&&!C,k=v.filter(L=>L.outline).length,c=u?.saving?" disabled":"";return`<section class="dep-zone-studio" data-zone-workspace="${a(l.id)}" aria-label="楼层功能区图纸">
      <div class="dep-zone-tools">
        ${u?`<strong>${u.id?"编辑功能区":"绘制功能区"}</strong>`:`${v.length>6?'<input class="pacom-input" type="search" placeholder="搜索功能区" aria-label="搜索本层功能区" data-zone-search>':""}<label class="dep-zone-choice">功能区
          <select class="pacom-select" data-zone-choice>
            <option value="">全部功能区（${v.length}）</option>
            ${v.map(L=>`<option value="${a(L.id)}"${L.id===y?.id?" selected":""}>${a(L.name)}${L.outline?Tn(L,l)?" · 待复核":"":" · 待绘制"}</option>`).join("")}
          </select></label>
          ${y&&f(y.id)?`<button type="button" class="pacom-btn" data-zone-edit${g?" disabled":""}>${y.outline?Tn(y,l)?"复核轮廓":"编辑轮廓":"绘制轮廓"}</button>
            <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-remove>删除功能区</button>`:""}
          ${f()?`<button type="button" class="pacom-btn" data-zone-new${g?" disabled":""}>绘制功能区</button>`:""}`}
      </div>
      ${m?`<div class="dep-zone-tools">
        <label class="dep-boundary-field"><span>功能区名称</span><input class="pacom-input" maxlength="80" data-zone-name value="${a(u.name)}"${c}></label>
        <label class="dep-boundary-field"><span>空间类型</span><select class="pacom-select" data-zone-type${c}>${Object.entries(Mn).map(([L,_])=>`<option value="${L}"${u.category===L?" selected":""}>${_}</option>`).join("")}</select></label>
      </div>`:""}
      <div class="dep-zone-paper"><div class="dep-zone-image">
        <img src="${a(l.plan.imageUrl)}" alt="${a(l.name)} 平面底图" draggable="false">
        ${zs(l,v,{selectedId:y?.id,omitId:m?u.id:void 0,action:u?void 0:"pick-zone",labels:!u})}
        ${h.filter(L=>L.floorId===l.id&&L.planPoint).map(L=>`<span class="dep-zone-device" data-zone-device="${a(L.id)}" style="${Lo(L.planPoint)}" title="${a(L.name)}"></span>`).join("")}
        ${m?`<div class="dep-zone-draw" data-zone-canvas tabindex="0" aria-label="功能区图纸。方向键移动光标，回车落点。">
          <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true"><polygon class="plan-zone-shape is-selected" data-zone-line /></svg>
          <div data-zone-handles aria-hidden="true"></div><span class="dep-zone-cursor" data-zone-cursor></span>
        </div>`:""}
      </div></div>
      ${C?`<p role="status">图纸、边界或功能区已更新。请重新载入后核对轮廓。</p>
        <div class="dep-zone-tools"><button type="button" class="pacom-btn" data-zone-reload>载入最新图纸</button><button type="button" class="pacom-btn" data-zone-cancel>取消</button></div>`:""}
      ${m?`<p class="pacom-row-sub">沿边线依次点选顶点。可拖动顶点，或选中顶点后在图上点选新位置。键盘用方向键移动，回车落点。</p>
        <div class="dep-zone-tools">
          <select class="pacom-select" data-zone-vertex aria-label="选择要编辑的顶点"${c}></select>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-insert${c}>在其后加点</button>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-drop-vertex${c}>删除顶点</button>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-undo${c}>撤销</button>
          <span class="pacom-row-sub" data-zone-count aria-live="polite"></span>
        </div>
        <p class="dep-boundary-error" role="status" data-zone-error></p>
        <div class="dep-zone-tools dep-zone-commit"><button type="button" class="pacom-btn" data-zone-cancel${c}>取消</button>
          <button type="button" class="pacom-btn pacom-btn--primary" data-zone-save>${u.saving?"保存中…":"保存功能区"}</button></div>`:!C&&(g||k<v.length)?`<p class="pacom-row-sub">${g?"请先在管理边界中复核新图纸，再编辑功能区。":`本层有 ${v.length-k} 个功能区待绘制。`}</p>`:""}
    </section>`}function s(i,l,v){const{floor:h,zones:f}=l,p=i.querySelector("[data-zone-workspace]");if(!p||p.dataset.zoneWorkspace!==h.id)return;const u=R=>p.querySelector(R),y=R=>{p.isConnected&&(p.outerHTML=o(l),s(i,l,v),i.querySelector(R)?.focus())},g=R=>{t.set(h.id,R),y("[data-zone-choice]")};u("[data-zone-search]")?.addEventListener("input",R=>{const B=R.currentTarget.value.trim().toLowerCase();p.querySelectorAll("[data-zone-choice] option").forEach(X=>{X.hidden=!!X.value&&!X.text.toLowerCase().includes(B)})}),u("[data-zone-choice]")?.addEventListener("change",R=>g(R.currentTarget.value)),p.querySelectorAll("[data-pick-zone]").forEach(R=>R.addEventListener("click",()=>g(R.dataset.pickZone)));const C=f.find(R=>R.id===t.get(h.id));u("[data-zone-new]")?.addEventListener("click",()=>{n(h),y("[data-zone-name]")}),u("[data-zone-edit]")?.addEventListener("click",()=>{n(h,C),y("[data-zone-name]")}),u("[data-zone-remove]")?.addEventListener("click",()=>{C&&v.remove(C)}),u("[data-zone-cancel]")?.addEventListener("click",()=>{e.delete(h.id),y("[data-zone-choice]")}),u("[data-zone-reload]")?.addEventListener("click",async()=>{e.delete(h.id),await v.reload()});const m=e.get(h.id),k=u("[data-zone-canvas]");if(!m||!k)return;const c=m,L=u("[data-zone-vertex]"),_=u("[data-zone-save]"),ee=u("[data-zone-name]"),te=u("[data-zone-type]"),pe=u("[data-zone-drop-vertex]"),Se=u("[data-zone-insert]"),we=u("[data-zone-undo]"),W=u("[data-zone-handles]"),re=u("[data-zone-line]"),F=u("[data-zone-cursor]"),ae=u("[data-zone-error]"),fe=u("[data-zone-count]");function ce(R){re.setAttribute("points",As(R)),W.innerHTML=R.map((B,X)=>`<i class="dep-zone-handle${X===c.selected?" is-selected":""}" style="${Lo(B)}"></i>`).join(""),F.style.cssText=Lo(c.cursor)}function be(){ce(c.vertices);const R=c.insertAfter===void 0?"新增顶点":`在顶点 ${c.insertAfter+1} 后新增`;L.innerHTML=`<option value="-1">${R}</option>`+c.vertices.map((X,ve)=>`<option value="${ve}">顶点 ${ve+1}</option>`).join(""),L.value=String(c.selected),pe.disabled=c.saving||c.selected<0,Se.disabled=pe.disabled||c.vertices.length>=no,we.disabled=c.saving||!c.history.length,fe.textContent=`${c.vertices.length} 个顶点`;const B=Vl(h,f,c.vertices,c.id);ae.textContent=c.error||(c.vertices.length>=3?B:""),ae.hidden=!ae.textContent,_.disabled=c.saving||!c.name.trim()||!!B}function Le(R,B){c.history.push(c.vertices),c.vertices=R,Xn(c,B),c.error="",be()}function Me(R){if(!c.saving)if(c.cursor=R,c.selected>=0){const B=c.vertices[c.selected];(B.x!==R.x||B.y!==R.y)&&Le(c.vertices.map((X,ve)=>ve===c.selected?R:X),c.selected)}else if(c.vertices.length<no){const B=[...c.vertices];B.splice(c.insertAfter===void 0?B.length:c.insertAfter+1,0,R),Le(B,-1)}else c.error=`最多可绘制 ${no} 个顶点。`,be()}const xe=R=>{const B=k.getBoundingClientRect();return{x:En((R.clientX-B.left)/B.width),y:En((R.clientY-B.top)/B.height)}};let D;k.addEventListener("pointerdown",R=>{if(R.button!==0||c.saving||D)return;R.preventDefault(),k.focus({preventScroll:!0});const B=xe(R),X=k.getBoundingClientRect();let ve=-1,Te=R.pointerType==="touch"?13:8;c.vertices.forEach((Ke,J)=>{const ge=Math.hypot((B.x-Ke.x)*X.width,(B.y-Ke.y)*X.height);ge<Te&&(ve=J,Te=ge)}),ve>=0&&Xn(c,ve),D={id:R.pointerId,vertex:ve,x:R.clientX,y:R.clientY},k.setPointerCapture(R.pointerId),be()}),k.addEventListener("pointermove",R=>{if(D?.id!==R.pointerId||D.vertex<0)return;const B=xe(R);ce(c.vertices.map((X,ve)=>ve===D.vertex?B:X))}),k.addEventListener("pointerup",R=>{if(D?.id!==R.pointerId)return;const B=Math.hypot(R.clientX-D.x,R.clientY-D.y)>2;D.vertex<0||B?Me(xe(R)):be(),D=void 0}),k.addEventListener("pointercancel",()=>{D=void 0,be()}),k.addEventListener("keydown",R=>{if(c.saving)return;const B=mc[R.key];if(B){R.preventDefault();const X=R.shiftKey?.05:.01;c.cursor={x:En(c.cursor.x+B[0]*X),y:En(c.cursor.y+B[1]*X)},F.style.cssText=Lo(c.cursor)}else(R.key==="Enter"||R.key===" ")&&(R.preventDefault(),Me({...c.cursor}))}),L.addEventListener("change",()=>{Xn(c,Number(L.value)),be(),k.focus()}),ee.addEventListener("input",()=>{c.name=ee.value,be()}),te.addEventListener("change",()=>{c.category=te.value}),Se.addEventListener("click",()=>{const R=c.selected,B=c.vertices[R],X=c.vertices[(R+1)%c.vertices.length];Xn(c,-1),c.insertAfter=R,c.cursor={x:En((B.x+X.x)/2),y:En((B.y+X.y)/2)},be(),k.focus()}),pe.addEventListener("click",()=>{Le(c.vertices.filter((R,B)=>B!==c.selected),-1),k.focus()}),we.addEventListener("click",()=>{c.vertices=c.history.pop(),Xn(c,-1),c.error="",be(),k.focus()}),_.addEventListener("click",async()=>{if(!(_.disabled||c.saving)){c.saving=!0;for(const R of p.querySelectorAll("input,select,button"))R.disabled=!0;_.textContent="保存中…";try{const R=await v.save({id:c.id,name:c.name.trim(),category:c.category,floorId:h.id,expectedRevision:c.revision,drawing:{vertices:structuredClone(c.vertices),expectedPlanVersion:c.planVersion,expectedBoundaryRevision:c.boundaryRevision}});e.get(h.id)===c&&e.delete(h.id),t.set(h.id,R.id),v.saved(R)}catch(R){c.saving=!1,c.conflict=[404,409,412].includes(Number(R?.status))||/^(404|409|412) /.test(String(R instanceof Error?R.message:R)),c.error=(R instanceof Error?R.message:String(R)).replace(/^\d{3} [A-Z_]+: /,""),p.isConnected?y(c.conflict?"[data-zone-reload]":"[data-zone-name]"):i.querySelector("[data-zone-workspace]")?.dataset.zoneWorkspace===h.id&&await v.reload()}}}),be()}return{render:o,bind:s,open(i,l){e.has(i.id)||n(i,l)},removed(i,l){e.get(i)?.id===l&&e.delete(i),t.get(i)===l&&t.delete(i)}}}const Co=e=>Math.round(Math.max(0,Math.min(1,e))*1e4)/1e4;function Ll(e,t){const n=e.map(({x:l,y:v})=>`${l*1e3},${v*1e3}`).join(" "),o=e.length>=3?`<polygon class="dep-boundary-outline" points="${n}"/>`:`<polyline class="dep-boundary-outline" points="${n}"/>`,s=e.map(({x:l,y:v})=>`<circle class="dep-boundary-vertex" cx="${l*1e3}" cy="${v*1e3}" r="7" />`).join(""),i=t?`<circle class="dep-boundary-cursor" cx="${t.x*1e3}" cy="${t.y*1e3}" r="12" />`:"";return o+s+i}function Po(e){return!e.saving&&(e.mode==="whole"||e.areaName.trim().length>0&&e.areaName.trim().length<=80&&ws(e.vertices))}function Ii(e){const t=e.managementBoundary,n=t?.mode==="partial"?structuredClone(t.vertices):[];return{expectedPlanVersion:e.plan?.planVersion??0,expectedBoundaryRevision:t?.revision??0,mode:e.plan?"partial":"whole",areaName:t?.mode==="partial"?t.areaName:"",vertices:structuredClone(n),saving:!1,error:""}}function Cl(e,t){return t.expectedPlanVersion===(e.plan?.planVersion??0)&&t.expectedBoundaryRevision===(e.managementBoundary?.revision??0)}function vc(e,t){if(!Cl(e,t))return`<div class="dep-boundary-editor">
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
          <svg data-boundary-canvas viewBox="0 0 1000 1000" preserveAspectRatio="none" tabindex="0" aria-label="管理边界图纸。方向键移动，回车添加顶点。">${Ll(t.vertices)}</svg>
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
  </div>`}function gc(){const e=new Map;function t(o,s){const i=o.managementBoundary,l=s?e.get(o.id):void 0,v=bn(o),h=i?.mode==="partial"?`${i.areaName} · 部分区域${v?" · 待复核":""}`:"整层";return`<section class="pacom-settings-card dep-boundary-panel" data-floor-management-boundary="${a(o.id)}" data-boundary-plan-version="${o.plan?.planVersion??0}" data-boundary-revision="${i?.revision??0}" aria-label="管理边界">
      <div class="dep-boundary-heading">
        <div>
          <h3>管理边界</h3>
          <p class="pacom-row-sub">${a(h)}</p>
        </div>
        ${!l&&s&&o.plan?`<button type="button" class="pacom-btn" data-boundary-open>${v?"复核边界":"设置边界"}</button>`:""}
      </div>
      ${o.plan?"":'<p class="pacom-row-sub">上传楼层图后可设置部分区域。</p>'}
      ${v&&!l?'<p class="pacom-row-sub">图纸已更换，复核前暂停设备与灯点落图。</p>':""}
      ${l?vc(o,l):""}
    </section>`}function n(o,s,i,l){const v=o.querySelector("[data-floor-management-boundary]");if(!v||v.dataset.floorManagementBoundary!==s.id||!i)return;function h(ee){v?.isConnected&&(v.outerHTML=t(s,i),n(o,s,i,l),ee&&o.querySelector(ee)?.focus())}v.querySelector("[data-boundary-open]")?.addEventListener("click",()=>{e.set(s.id,Ii(s)),h("[data-boundary-mode]")}),v.querySelector("[data-boundary-reset]")?.addEventListener("click",()=>{e.set(s.id,Ii(s)),h("[data-boundary-mode]")}),v.querySelector("[data-boundary-cancel]")?.addEventListener("click",()=>{e.delete(s.id),h("[data-boundary-open]")});const f=e.get(s.id);if(!f||!Cl(s,f))return;const p=f,u=v.querySelector("[data-boundary-canvas]"),y=v.querySelector("[data-boundary-save]"),g=v.querySelector("[data-boundary-undo]"),C=v.querySelector("[data-boundary-count]"),m=v.querySelector("[data-boundary-error]");let k=p.vertices.at(-1)??{x:.5,y:.5},c=!1;function L(){u&&(u.innerHTML=Ll(p.vertices,c?k:void 0)),y&&(y.disabled=!Po(p)),g&&(g.disabled=!p.vertices.length||p.saving),C&&(C.textContent=`${p.vertices.length} 个顶点`),m&&(m.textContent=p.error,m.hidden=!p.error)}function _(ee){p.saving||(p.vertices.length>=no?p.error=`边界最多可添加 ${no} 个顶点。`:(p.vertices.push(ee),p.error=p.vertices.length>=3&&!ws(p.vertices)?"边线交叉、重合或无法围成有效区域。请撤销上一步或继续调整。":""),L())}v.querySelector("[data-boundary-mode]")?.addEventListener("change",ee=>{p.mode=ee.currentTarget.value==="whole"?"whole":"partial",p.error="",h("[data-boundary-mode]")}),v.querySelector("[data-boundary-name]")?.addEventListener("input",ee=>{p.areaName=ee.currentTarget.value,y&&(y.disabled=!Po(p))}),v.querySelector("[data-boundary-redraw]")?.addEventListener("click",()=>{p.vertices=[],p.error="",L(),u?.focus()}),g?.addEventListener("click",()=>{p.vertices.pop(),p.error=p.vertices.length>=3&&!ws(p.vertices)?"请继续调整边界顶点。":"",L(),g.disabled&&u?.focus()}),u?.addEventListener("click",ee=>{const te=u.getBoundingClientRect();!te.width||!te.height||(k={x:Co((ee.clientX-te.left)/te.width),y:Co((ee.clientY-te.top)/te.height)},_(k))}),u?.addEventListener("focus",()=>{c=!0,L()}),u?.addEventListener("blur",()=>{c=!1,L()}),u?.addEventListener("keydown",ee=>{if(p.saving)return;if(ee.key==="Enter"||ee.key===" "){ee.preventDefault(),_({...k});return}const pe={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[ee.key];if(!pe)return;ee.preventDefault();const Se=ee.shiftKey?.05:.01;k={x:Co(k.x+pe[0]*Se),y:Co(k.y+pe[1]*Se)},L()}),y?.addEventListener("click",async()=>{if(!Po(p))return;p.saving=!0,h();let ee;try{ee=await l({floorId:s.id,expectedPlanVersion:p.expectedPlanVersion,expectedBoundaryRevision:p.expectedBoundaryRevision,boundary:p.mode==="whole"?{mode:"whole"}:{mode:"partial",areaName:p.areaName.trim(),vertices:structuredClone(p.vertices)}}),e.get(s.id)===p&&e.delete(s.id)}catch(W){p.error=(W instanceof Error?W.message:String(W)).replace(/^\d{3} [A-Z_]+: /,""),p.saving=!1}const te=o.querySelector("[data-floor-management-boundary]");if(!te||te.dataset.floorManagementBoundary!==s.id)return;const pe=Number(te.dataset.boundaryPlanVersion),Se=Number(te.dataset.boundaryRevision);if(pe!==p.expectedPlanVersion||Se!==p.expectedBoundaryRevision&&Se!==ee?.managementBoundary?.revision)return;const we=ee??s;te.outerHTML=t(we,i),n(o,we,i,l),o.querySelector(ee?"[data-boundary-open]":"[data-boundary-save]")?.focus()})}return{render:t,bind:n}}function ji(e,t){const n=t?`${t}：`:"",{status:o,detail:s}=ra(e);return o==="forbidden"?{state:"forbidden",message:`${n}无权查看设备列表（403）`}:{state:"error",message:`${n}设备列表加载失败：${s}`}}function Ta(e,t,n){return e?t?"":`disabled title="${a(n)}"`:'disabled title="当前角色为只读权限"'}function hs(){return{imageSequence:0,readingImage:!1,saving:!1}}const bc="pacom.web.deployState.v2";function hc(e){try{if(Gt.tab){const t=Gt.tab.getItem(e);if(t)return JSON.parse(t)}}catch{}return{}}async function yc(e,t,n,o,s){let i=n;const l=Fr(t),v=ec(),h=gc(),f=fc(),p=[bc,t.mode,t.getActiveOrganizationId?.()??"",i.userId].map(encodeURIComponent).join(":"),u=hc(p),y=new URLSearchParams(window.location.hash.split("?")[1]??""),g=y.get("sec"),C=y.get("floor");let m=g?g==="floorplan"||g==="devices"?"device_marking":g==="inventory"?"device_list":g==="groups"?"device_groups":g==="network"||g==="network_topo"?"device_network":g==="connections"?"connections":g==="overview"||g==="acceptance"?"acceptance":"project_config":u.activeNav??"project_config",k=g==="floors"?"floor":g==="buildings"?"building":!g&&u.projectDrill?u.projectDrill:"overview",c=Ka();const L=Rn();let _=!1,ee=!0,te=m;const pe=[p,i.orgId??"","created-project"].map(encodeURIComponent).join(":");let Se,we=!1,W="";try{const I=JSON.parse(Gt.tab.getItem(pe)??"null");typeof I?.id=="string"&&typeof I.name=="string"&&(Se=I)}catch{}let re=Se?{projects:[],buildings:[],floors:[],zones:[]}:await t.getSpatialTree(),F=Aa(re,i.scope),ae=[];const fe=new Map;let ce={},be={};const Le=new Map;let Me=[],xe={};const D=()=>({version:0,dirty:!0,lastSyncedAt:null});let R=D(),B={};const X=new Map,ve=new Set,Te=new Set,Ke=new Set;let J=[],ge=[],he=[],ie=new Set,G=[],Y={},ue={},Ye={},ne={},Be=new Set;const me=new Map;let Oe=0,Ne=!1;const ye=y.get("scope"),Ge=Kl()?c.level==="all-projects"?c:{level:"project",projectId:c.projectId}:void 0,P=ye?Oi(ye):Ge??u.workScope,q=P&&P.level!=="all-projects"&&!F.projects.some(I=>I.id===P.projectId)?{level:"all-projects"}:P;c=Da(F,q,u.activeProjectId);const K=u.reviewScope,Ie=c.level!=="all-projects"&&K&&K.level!=="all-projects"&&K.projectId===c.projectId;let b=!ye&&Ie?Da(F,K):c;(m==="connections"||m==="acceptance")&&(c=b),!ye&&!C&&m==="project_config"&&!g&&u.projectLocation?.projectId!==(c.level==="all-projects"?"":c.projectId)&&(k="overview");const H=c.level!=="all-projects"?c.projectId:"",ke=c.level==="building"||c.level==="floor"?c.buildingId:"",N=c.level==="floor"?c.floorId:"",le=C?F.floors.find(I=>I.id===C):null,O=le?F.buildings.find(I=>I.id===le.buildingId):null,$=!!(C&&(!O||!F.projects.some(I=>I.id===O.projectId)));$&&(m="project_config",k="overview");let A=$?"":O?.projectId??H,Q=($?void 0:O?.id)??(ke&&F.buildings.some(I=>I.id===ke&&I.projectId===A)?ke:u.activeBuildingId&&F.buildings.some(I=>I.id===u.activeBuildingId&&I.projectId===A)?u.activeBuildingId:F.buildings.find(I=>I.projectId===A)?.id??""),U=($?void 0:le?.id)??(N&&F.floors.some(I=>I.id===N&&I.buildingId===Q)?N:u.activeFloorId&&F.floors.some(I=>I.id===u.activeFloorId&&I.buildingId===Q)&&k==="floor"&&m==="project_config"?u.activeFloorId:"");le&&O&&!$&&(c={level:"floor",projectId:O.projectId,buildingId:O.id,floorId:le.id},(m==="connections"||m==="acceptance")&&(b=c)),!$&&typeof history<"u"&&history.state?.deploymentScopeRoute===window.location.hash&&Za(c);let nt="all",ot="",ft=u.projectLocation;const Xe=new Map;let st,Ue=!1,xt=!1,Nt=!1,ta=!1,$a=y.get("tab")==="docs"?"docs":"zones",Jt=null,Kt="device",Ut="",Tt="",Qt="all",Et=!1,wt=!1,Vt="binding",ct=null,Ct=null;const na=new Map;let Yt=!1,Dt=!1,Ht=1,da=0,St=0,pa=y.get("tab")==="topology"?"topology":"list",Xa="",Ma=null,wa="",Z="all",se="all",w="mesh",M=[],x=y.get("tab")==="topology"?"topology":"list",j="",T="all",de=null,Ee=null,De=null,Ce=!1,ze=y.get("tab")==="history"?"history":"checks",_e="all",Je=null,Re="",je=null,mt=!Se&&y.get("new")==="project"&&i.scope.canEditDeployment&&l.spatial;if(y.has("new")){const I=new URL(window.location.href);y.delete("new");const z=y.toString();I.hash="deployment"+(z?"?"+z:""),history.replaceState(history.state,"",I)}let vt=mt?gs():void 0,ua;mt&&(m="project_config",k="overview");let kt=hs(),Pn=!1,co=!1,Ja=null,_a=null,po=!1,es=null,Qa=!1,On=!1,oa=[],en=!1,Nn=[];const Un=u.markingOrigin;if(m==="device_marking"&&(!g||C===u.activeFloorId)&&Un?.userId===i.userId&&Un.orgId===t.getActiveOrganizationId?.()&&Un.level==="floor"&&Un.projectId===A){const I=Eo(F,Un,A),z=F.floors.find(Ve=>Ve.id===I.floorId&&i.scope.allowedFloorIds.includes(Ve.id));z&&(je={nav:"project_config",label:`${z.name} 配置`,projectOrigin:I})}let Vn=null,ka=new Set,hn=null,uo=!1,Rt=null,Hn=null,yn=null,tn=!1,Wn="",ts=0,as,mo;const fo=new Set,$n=new Set;let Lt=null,wn=!1,Zn="",vo=null,Wt=null,Ia=null,bt="",Zt="",an,Fa=null;function Pt(I){Zt="",Fa=null,m==="device_marking"?(Tt=I,bt=""):(bt=I,Tt="")}function yt(I,z=null){bt="",Tt="",Zt=Xt(I),Fa=z}let Mt=!1,ns;function Al(){if(m==="project_config"&&(ft=A?Eo(F,{level:k,projectId:A,buildingId:Q,floorId:U},A):void 0),e.isConnected&&window.location.hash.split("?")[0]==="#deployment"&&typeof history<"u"){const I={project_config:k==="building"?"buildings":k==="floor"?"floors":"projects",device_marking:"floorplan",device_list:"inventory",device_groups:"groups",device_network:"network",connections:"connections",acceptance:"acceptance"},z=new URLSearchParams({sec:I[m]});c.level==="floor"?z.set("floor",c.floorId):z.set("scope",_n(c)),k==="floor"&&m==="project_config"&&$a==="docs"&&z.set("tab","docs"),(m==="device_list"&&pa==="topology"||m==="connections"&&x==="topology")&&z.set("tab","topology"),m==="acceptance"&&ze==="history"&&z.set("tab","history");const Ve="#deployment?"+z;Ve!==ns&&Ve!==window.location.hash&&(ns?history.pushState({...history.state,deploymentScopeRoute:Ve},"",Ve):history.replaceState(history.state,"",Ve)),ns=Ve}try{Gt.tab&&Gt.tab.setItem(p,JSON.stringify({activeNav:m,projectDrill:k,activeProjectId:A,activeBuildingId:Q,activeFloorId:U,projectLocation:ft,workScope:c,reviewScope:b,markingOrigin:m==="device_marking"&&je?.projectOrigin?{...je.projectOrigin,userId:i.userId,orgId:t.getActiveOrganizationId?.()}:void 0}))}catch{}}function aa(I){if(!I){Ct=null;return}const z=na.get(I.id);if(z){Ct={...z.draft};return}const Ve=ae.filter(oe=>oe.category==="gateway");Ct={deviceId:I.id,gatewayId:I.hardwareBinding?.gatewayId??(I.category==="gateway"?I.id:Ve[0]?.id??""),protocol:I.hardwareBinding?.protocol??Cs[0],networkAddress:I.hardwareBinding?.networkAddress??"",portOrChannel:I.hardwareBinding?.portOrChannel??"",modbusUnitId:String(I.hardwareBinding?.modbusUnitId??""),physicalInstalled:I.physicalInstalled}}function ma(I){return[...F.floors.filter(z=>z.buildingId===I)].sort((z,Ve)=>jo(Ve.name)-jo(z.name))}function os(I){if(!I)return"未分配功能区";const z=F.zones.find(oe=>oe.id===I);if(!z)return I;const Ve=F.floors.find(oe=>oe.id===z.floorId);return Ve?z.name.replace(new RegExp(`^${Ve.name}\\s*`,"i"),""):z.name}function Ts(){(e.querySelector("[data-open-batch-modal]")??e.querySelector("[data-toggle-l2-more], [data-project-building-more], [data-bld-more]"))?.focus()}function go(){Wt&&(Pn||_a)?Wt=null:rt()}function rt(){if(!(en||kt.saving)){if(Lt){const I=Lt.batch.id;queueMicrotask(()=>e.querySelector(`[data-open-snapshot="${CSS.escape(I)}"]`)?.focus({preventScroll:!0}))}Qa&&(oa=[],Nn=[],queueMicrotask(Ts)),Re="",mt=!1,vt=void 0,kt=hs(),Pn=!1,co=!1,Ja=null,_a=null,po=!1,es=null,Qa=!1,Vn=null,hn=null,uo=!1,Rt=null,Hn=null,yn=null,tn=!1,ts++,as=void 0,Lt=null,wn=!1,Zn="",vo=null,Wt=null}}function Ml(){return!!(mt||Pn||co||_a||po||Qa||Vn||hn||uo||Rt||Hn||tn||Lt||vo||Wt)}function Gn(){if(m==="connections"||m==="acceptance"){c=b=Da(F,b,A);return}if(m==="project_config"){if(!A){c={level:"all-projects"},k="overview";return}const I=Eo(F,{level:k,projectId:A,buildingId:Q,floorId:U},A);I.level==="floor"?c={level:"floor",projectId:I.projectId,buildingId:I.buildingId,floorId:I.floorId}:I.level==="building"?c={level:"building",projectId:I.projectId,buildingId:I.buildingId}:c=Da(F,void 0,I.projectId)}else c=Da(F,c,A)}function fa(I){const z=F.floors.find(He=>He.id===I);if(!z)return;U&&U!==z.id&&(ct?me.set(U,{selectedId:ct,drawerOpen:wt,drawerTab:Vt}):me.delete(U)),U=z.id,Q=z.buildingId;const Ve=F.buildings.find(He=>He.id===z.buildingId);Ve&&(A=Ve.projectId,c={level:"floor",projectId:Ve.projectId,buildingId:Ve.id,floorId:z.id});const oe=me.get(z.id);oe?(ct=oe.selectedId,wt=oe.drawerOpen,Vt=oe.drawerTab):(ct=null,wt=!1),Dt=!1,Jt=null,Ht=1,da=0,St=0}function Sn(){if(m!=="project_config")return;const I=k==="building"?Q:k==="overview"?A:"",z=e.querySelector("#deployment-content");I&&z&&Xe.set(I,z.scrollTop)}function Bs(I){if(!I&&c.level==="all-projects"){A=Q=U="",k="overview";return}const z=Eo(F,I,A);A=z.projectId,Q=z.buildingId??"",U=z.floorId??"",k=z.level,st=z.level==="floor"?{selector:"[data-jump-floor-marking]"}:z.level==="building"?{selector:"[data-switch-drill-building], [data-project-location-current]",scrollTop:Xe.get(Q)}:{selector:"[data-project-config-heading]",scrollTop:Xe.get(A)}}async function It(){const I=++Oe,z=U;if(!z){ae=[],Me=[],xe={},R=D(),J=[],ge=[];return}let Ve=null;const oe=[],He=(Pe,pt)=>{const{status:qt,detail:r}=ra(pt);oe.push(qt==="forbidden"?`无权查看${Pe}（403）`:`${Pe}加载失败：${r}`)},[dt,ut,We,Qe,et,lt,gt,$t]=await Promise.all([t.getFloorDevices(z).catch(Pe=>(Ve=Pe,null)),t.listLightMarkers?t.listLightMarkers(z).catch(Pe=>(He("照明灯点",Pe),[])):Promise.resolve([]),t.listMeshRoles?t.listMeshRoles(z).catch(Pe=>(He("Mesh 角色",Pe),{})):Promise.resolve({}),t.getEdgeSyncState?t.getEdgeSyncState(z).catch(Pe=>(He("边缘同步",Pe),D())):Promise.resolve(D()),t.listDeviceGroups?t.listDeviceGroups(z).catch(Pe=>(He("设备分组",Pe),[])):Promise.resolve([]),t.listFloorDocs?t.listFloorDocs(z).catch(Pe=>(He("工程资料",Pe),[])):Promise.resolve([]),t.getFloorFttRecord?t.getFloorFttRecord(z).catch(Pe=>(He("全层自检",Pe),null)):Promise.resolve(null),t.getFloorCurrentSignature?t.getFloorCurrentSignature(z).catch(Pe=>(He("配置版本",Pe),"")):Promise.resolve("")]);if(I!==Oe||z!==U)return;if(Ve!==null){const Pe=ji(Ve,qa(F,z,!0));ae=[],fe.delete(z),be[z]=Pe,yt(Pe.message??"设备列表加载失败")}else ae=ya(dt??[],z,i.scope),fe.set(z,ae),be[z]={state:"loaded"},oe.length>0&&yt(oe.join("；"));const Ze=new Set(ae.map(Pe=>Pe.id));if(Me=ut.filter(Pe=>Ze.has(Pe.deviceId)&&Pe.floorId===z),xe=Object.fromEntries(Object.entries(We).filter(([Pe])=>Ze.has(Pe))),R=Qe,B[z]=Qe,J=et.filter(Pe=>Pe.floorId===z).map(Pe=>({...Pe,deviceIds:Pe.deviceIds.filter(pt=>Ze.has(pt))})).filter(Pe=>!i.scope.allowedZoneIds?.length||Pe.deviceIds.length>0),ge=lt,$t?ue[z]=$t:delete ue[z],gt?ne[z]=gt:delete ne[z],X.clear(),t.getDeviceParams){const Pe=t.getDeviceParams.bind(t);await Promise.all(ae.map(async pt=>{try{if(!$t)throw new Error("尚未读到楼层配置版本，请重新读取。");const qt=await Pe(pt.id);if(!ac(qt))throw new Error("参数响应格式无效");I===Oe&&X.set(pt.id,{state:"loaded",values:qt,signature:$t})}catch(qt){I===Oe&&X.set(pt.id,{state:"error",message:"设备参数读取失败。"+Xt(qt)})}}))}if(I!==Oe||z!==U)return;ct&&!ae.some(Pe=>Pe.id===ct)&&(ct=null,wt=!1,Yt=!1,Ct=null);const at=ae.find(Pe=>Pe.id===ct);(!Ct||Ct.deviceId!==at?.id)&&aa(at)}let bo=0,ss=0;async function nn(){const I=++ss,z=c.level==="all-projects"?F.projects.map(oe=>oe.id):[c.projectId].filter(Boolean),Ve=await Promise.allSettled(z.map(oe=>t.listConnections(oe)));I===ss&&(he=[],ie=new Set,Ve.forEach((oe,He)=>{const dt=z[He];oe.status==="fulfilled"?he.push(...oe.value.filter(ut=>ut.projectId===dt)):ie.add(dt)}))}async function va(){const I=++bo,z=c,Ve=Go(F,z),oe=Ve.flatMap(Ze=>ma(Ze.id)).filter(Ze=>z.level!=="floor"||Ze.id===z.floorId),He=m==="acceptance"||z.level==="floor",dt=m==="device_groups"&&z.level!=="floor",ut=new Map;async function We(Ze,at,Pe){try{return await Pe}catch(pt){const qt=ut.get(Ze)??[];qt.push(at+"读取失败。"+Xt(pt)),ut.set(Ze,qt);return}}const Qe=await Promise.all(Ve.map(async Ze=>{const[at,Pe,pt]=await Promise.all([We(Ze.id,"图纸变更",t.listPlanChangeAlerts?.(Ze.id)),He?We(Ze.id,"本期范围",t.listDeferredFloorIds?.(Ze.id)):void 0,He&&!i.scope.allowedZoneIds?.length?We(Ze.id,"交付证据",t.listDeliverySnapshotMeta?.(Ze.id)):void 0]);return{alerts:at,deferred:Pe??[],evidence:pt}})),et=async Ze=>{let at=null;const[Pe,pt,qt,r,d,S]=await Promise.all([t.getFloorDevices(Ze.id).catch(E=>(at=E,null)),He?We(Ze.id,"边缘同步",t.getEdgeSyncState?.(Ze.id)):void 0,He?We(Ze.id,"全层自检",t.getFloorFttRecord?.(Ze.id)):void 0,He&&Ba(F,i.scope,Ze.id)?We(Ze.id,"交付批次",t.listDeliveryBatches(Ze.id)):void 0,He?We(Ze.id,"配置版本",t.getFloorCurrentSignature?.(Ze.id)):void 0,dt?We(Ze.id,"设备分组",t.listDeviceGroups?.(Ze.id)):void 0]);return{id:Ze.id,devices:Pe,deviceError:at,sync:pt,ftt:qt,deliveries:r??[],signature:d,floorGroups:S}},lt=[];for(let Ze=0;Ze<oe.length;Ze+=4){if(I!==bo)return;lt.push(...await Promise.all(oe.slice(Ze,Ze+4).map(et)))}if(I!==bo)return;Le.clear(),fe.clear(),be={},B={},ne={},Ye={},Be=new Set,Y={},ue={};const gt=new Map;for(const Ze of Qe){Object.assign(Ye,Ze.alerts),Object.assign(Y,Ze.evidence);for(const at of Ze.deferred)Be.add(at)}ce={};const $t=[];for(const Ze of oe){const at=[...ut.get(Ze.buildingId)??[],...ut.get(Ze.id)??[]];at.length&&(ce[Ze.id]=at.join("；"),$t.push(qa(F,Ze.id,!0)+"："+ce[Ze.id]))}for(const Ze of lt){if(Ze.deviceError!==null||Ze.devices===null){const at=ji(Ze.deviceError,qa(F,Ze.id,!0));be[Ze.id]=at,$t.push(at.message??"设备列表加载失败")}else fe.set(Ze.id,ya(Ze.devices,Ze.id,i.scope)),be[Ze.id]={state:"loaded"};Ze.floorGroups&&Le.set(Ze.id,Ze.floorGroups.length),Ze.sync&&(B[Ze.id]=Ze.sync),Ze.ftt&&(ne[Ze.id]=Ze.ftt),Ze.signature&&(ue[Ze.id]=Ze.signature);for(const at of Ze.deliveries)at.floorId===Ze.id&&gt.set(at.id,at)}$t.length>0&&yt($t.join("；")),G=[...gt.values()].sort((Ze,at)=>at.frozenAt.localeCompare(Ze.frozenAt))}async function Bt(I,z,Ve=!1,oe=!1){Zt="",Fa=null;const He=z||oe?await t.getSession():await t.getSession().catch(()=>null);if((z||oe)&&!He)throw Error("当前机构授权尚未同步");if(He&&(He.userId!==i.userId||He.orgId!==i.orgId))throw Error("当前机构或会话已切换，请重新进入项目配置");const dt=await t.getSpatialTree(),ut=Aa(dt,(He??i).scope);if(z&&!ut.projects.some(We=>We.id===z.id))throw Error("当前授权空间尚未返回新项目");if(He&&(i=He,(z||I||Ve||oe)&&s?.(He)),re=dt,F=ut,z?(m="project_config",k="overview",A=z.id,Q=U="",c=b=Za({level:"project",projectId:z.id}),bt=`已创建项目「${z.name}」。`,st={selector:"[data-open-new-bld]"}):oe&&(A=Q=U="",c=Za({level:"all-projects"}),m="project_config",k="overview",bt="",st={selector:F.projects.length?".pacom-path-trigger":"[data-open-new-proj]"}),I?.kind==="project")A=F.projects[Math.min(I.index,F.projects.length-1)]?.id??"",st={selector:A?".pacom-path-trigger":"[data-open-new-proj]"};else if(I?.kind==="building"){const We=F.buildings.filter(et=>et.projectId===A),Qe=We[Math.min(I.index,We.length-1)];st={selector:Qe?`[data-drill-building="${CSS.escape(Qe.id)}"]`:"[data-open-new-bld]"}}if(F.projects.length===0)A="",Q="",U="",k="overview";else{A&&!F.projects.some(et=>et.id===A)&&(A="",k="overview");const We=F.buildings.filter(et=>et.projectId===A);We.some(et=>et.id===Q)||(Q=We[0]?.id??"",k!=="overview"&&(k="overview"),U=""),(Q?ma(Q):[]).some(et=>et.id===U)||(U="",k==="floor"&&(k=Q?"building":"overview"))}if(Gn(),await Promise.all([nn(),va()]),await It(),I&&(an=void 0),z||oe){Se=void 0;try{Gt.tab.removeItem(pe)}catch{}}V()}async function ho(I,z=!1){if(!we){we=!0,Se={id:I.id,name:I.name},W="正在读取当前机构的授权项目…";try{Gt.tab.setItem(pe,JSON.stringify(Se))}catch{}V();try{await Bt(void 0,z?void 0:I,!1,z)}catch{if(!e.isConnected)return;W=z?"暂时无法读取可访问项目，请重试。":"尚未读到该项目的最新授权清单。"}finally{we=!1,e.isConnected&&Se&&(bt="",st={selector:"[data-reload-created]"},V())}}}async function is(I){try{await Bt(I)}catch{if(!e.isConnected)return;an=I,st={selector:"[data-reload-after-deletion]"},V()}}const ls=I=>{if(!document.body.contains(e)){document.removeEventListener("keydown",ls),document.removeEventListener("click",yo),wo?.(),v.destroy();return}if(!(I.isComposing||I.keyCode===229)){if(I.key==="Escape"){const z=e.querySelector(".dep-action-popover:popover-open");if(z){I.preventDefault(),z.hidePopover(),e.querySelector(`[popovertarget="${CSS.escape(z.id)}"]`)?.focus();return}if(e.querySelector("dialog:modal")&&I.preventDefault(),kt.saving)return;Ia?(Ia=null,V()):Ml()?(go(),V()):Ce||Ee||Ue?(Ce=!1,Ee=null,Ue=!1,V()):_?(_=!1,V(),e.querySelector(".pacom-path-trigger")?.focus()):Dt?(Dt=!1,V()):wt&&Gs();return}Xr(I,e)}},yo=I=>{if(!document.body.contains(e)){document.removeEventListener("click",yo);return}const z=I.target;Ce&&!z?.closest(".dep-more-wrap")&&(Ce=!1,V()),Ee&&!z?.closest(".dep-conn-ops")&&(Ee=null,V()),Ue&&!z?.closest(".dep-l2-more-wrap")&&(Ue=!1,V()),_&&!z?.closest('[data-role="global-space-wrap"]')&&(_=!1,V())};function $o(){const I=e.querySelector('[data-role="dep-viewport"]');I&&(I.style.transform=`translate(${da}px, ${St}px) scale(${Ht})`);const z=e.querySelector('[data-role="dep-zoom-label"]');z&&(z.textContent=`${Math.round(Ht*100)}%`)}let on,rs=!1;function sn(I){return I.kind==="connection_probe"?m==="connections"&&qn(he,c,i.scope).some(z=>z.id===I.objectId&&z.projectId===I.projectId):I.kind==="floor_test"&&m==="acceptance"?un(ga()).some(z=>z.id===I.floorId):A===I.projectId&&U===I.floorId}async function xn(I,z,Ve,oe,He=!1){if(rs||!i.scope.canEditDeployment||!t.runDeploymentDiagnostic)return;const dt=I==="connection_probe"?qn(he,c,i.scope).find(Qe=>Qe.id===z):void 0;if(I==="connection_probe"&&!dt)return;const ut=dt?.projectId??F.buildings.find(Qe=>Qe.id===F.floors.find(et=>et.id===oe)?.buildingId)?.projectId;if(!ut||!i.scope.allowedProjectIds.includes(ut)||oe&&!i.scope.allowedFloorIds.includes(oe))return;const We=He?on?.request:{requestId:crypto.randomUUID(),kind:I,objectId:z,projectId:ut,floorId:oe,deviceIds:Ve};if(!(!We||!sn(We))){rs=!0,He||(on=void 0),Zt="",bt="",V();try{if(I==="floor_test"&&(!oe||!Ba(F,i.scope,oe)))throw new Error("全层自检需要完整楼层权限。");if(I==="floor_test"&&oe&&!He&&(We.configSignature=await t.getFloorCurrentSignature?.(oe),!We.configSignature))throw new Error("尚未读取楼层配置版本，请重新读取后再自检。");if(Mt||!sn(We))return;const Qe=He&&t.getDeploymentDiagnostic?await t.getDeploymentDiagnostic(We.requestId,We):await t.runDeploymentDiagnostic(We),et=Wi(We,Qe,t.mode);if(sn(We)){on={request:We,receipt:Qe};const gt=`${t.mode==="demo"?"演示回执":"设备回执"}：${et.confirmed} 已确认、${et.waiting} 待回读、${et.failed} 失败。`;et.failed?yt(gt):Pt(gt)}if(I==="floor_test"&&oe&&et.total&&et.confirmed===et.total&&t.recordFloorFttPass){if(Mt||!sn(We))return;const lt=We.configSignature,gt=await t.getFloorCurrentSignature?.(oe);if(!gt||!lt)throw new Error("尚未读到本次自检的配置版本，请重新读取后再试。");if(Mt||!sn(We))return;if(lt!==gt)throw new Error("楼层配置已变化，请重新发起全层自检");const $t=await t.recordFloorFttPass(oe,et.total,{requestId:We.requestId,configSignature:lt});(un(ga()).some(Ze=>Ze.id===oe)||U===oe)&&(ne[oe]=$t)}}catch(Qe){sn(We)&&yt(`未取得有效设备回执。${Xt(Qe)}`)}finally{rs=!1,V()}}}function Rs(I){xn("device_test",I.id,[I.id],I.floorId)}async function Ps(I){const z=fe.get(I)??[],Ve=zn(ga(),I);if(Ve.deferred||Ve.blockers.some(oe=>!oe.includes("FTT"))||!z.length||B[I]?.dirty||z.some(oe=>!oe.planPoint||!oe.physicalInstalled||!oe.hardwareBinding||oe.connectivity!=="online")){yt("请先完成本层标记、绑定、现场复核、入网与配置同步。"),V();return}await xn("floor_test",I,z.map(oe=>oe.id),I)}function _l(){const I=ae.filter(Ga),z=[],Ve=I.filter(lt=>lt.connectivity==="offline"),oe=I.filter(_s),He=I.filter(lt=>lt.connectivity==="online"),dt=I.filter(lt=>!lt.planPoint),ut=I.filter(lt=>xe[lt.id]?.proxy).length,We=I.filter(lt=>xe[lt.id]?.relay).length,Qe=I.length?We/I.length:0;I.length===0?z.push({level:"warn",title:"本层暂无蓝牙 Mesh 无线节点",detail:"可在「设备标记」中新增网关、传感器或照明面板。"}):(Ve.length>0&&Ve.forEach(lt=>z.push({level:"fail",title:`无线节点不可达：${lt.name}`,detail:"建议核查供电及网关距离，必要时在遮挡拐角处增设中继器。",deviceId:lt.id})),oe.length>0&&z.push({level:"warn",title:`尚有 ${oe.length} 台无线节点待绑定入网`,detail:`${oe.map(lt=>lt.name).join("、")} 尚未完成硬件绑定，无法参与组网同步与心跳探测。`,deviceId:oe[0]?.id}),Ve.length===0&&oe.length===0&&He.length>0&&z.push({level:"ok",title:"蓝牙 Mesh 节点全部在线可达",detail:`${He.length} 台已绑定无线节点均正常响应心跳。`})),I.length>0&&ut<1?z.push({level:"warn",title:"缺少代理节点（Proxy）",detail:"建议每层至少开启 1–3 个传感器的 Proxy 功能，便于移动端就近入网。"}):ut>0&&z.push({level:"ok",title:`代理节点配置合理（${ut} 个）`,detail:"满足现场移动端多区域快速接入要求。"}),Qe>.25&&I.length>=4&&z.push({level:"warn",title:`中继比例偏高（${Math.round(Qe*100)}%）`,detail:"建议将 Relay 中继控制在总节点 10% 左右，避免广播风暴。"}),dt.length>0&&z.push({level:"warn",title:`尚有 ${dt.length} 台无线节点未完成设备标记`,detail:"请前往「设备标记」补齐平面坐标以便现场施工定位。"}),M=z;const et=z.filter(lt=>lt.level!=="ok").length;Pt(`已完成无线蓝牙 Mesh 网络体检（检测 ${I.length} 台节点，在线 ${He.length} 台，待处理 ${et} 项）。`),V()}function Fl(){const I=ga(),z=Qe=>qa(F,Qe,!0);if(m==="acceptance"){if(un(I).some(at=>ce[at.id])||i.scope.allowedZoneIds?.length){yt("完整交付清单需要完整楼层权限及已核实的本期范围和交付证据。"),V();return}const Qe=un(I).filter(at=>!I.deferredFloorIds.has(at.id)),et=Qe.filter(at=>be[at.id]&&be[at.id].state!=="loaded");if(et.length>0){const at=et.map(Pe=>be[Pe.id]?.message??`${z(Pe.id)}：设备读取失败`).join("；");yt(`存在未成功读取设备的楼层，完整交付清单需等全部楼层数据齐全后再导出（${at}）。`),V();return}const lt=[`[楼层部署汇总 - ${mi(I)}]`,["楼层","本期范围","底图状态","设备标记","绑定与物理复核","在线入网","边缘同步","自检FTT","当前交付状态","当前有效版本","阻止项"].join(","),...Qe.map(at=>{const Pe=zn(I,at.id),pt=pl(I,at.id,Pe);return[z(at.id),Pe.deferred?"本期不纳入（暂缓）":"纳入本期",Pe.planAlert?"换图待核对":Pe.hasPlan?`已就绪(v${at.plan?.planVersion??1})`:"待传底图",`${Pe.placedCount}/${Pe.deviceCount}`,`${Pe.boundVerifiedCount}/${Pe.deviceCount}`,`${Pe.onlineCount}/${Pe.deviceCount}`,Pe.deferred?"本期不纳入":Pe.deviceCount===0?"未部署":Pe.syncDirty?"待同步":"已同步",Pe.deferred?"不适用":Pe.deviceCount===0?"未部署":Pe.fttRecord?"已通过":"未自检",pt.label,pt.currentVersionTag||"—",Pe.blockers.join(" / ")||"无"].map(la).join(",")}),"","[本期设备部署明细]",["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),...Qe.flatMap(at=>(fe.get(at.id)??[]).map(Pe=>[z(at.id),Pe.name,Pe.category,os(Pe.logicalZoneId),Pe.planPoint?`${Math.round(Pe.planPoint.x*100)}%/${Math.round(Pe.planPoint.y*100)}%`:"未标记",Pe.hardwareBinding?`${Pe.hardwareBinding.protocol} ${Pe.hardwareBinding.networkAddress}`:"未绑定",Pe.physicalInstalled?"已复核":"待复核",ca(Pe.connectivity,!!Pe.hardwareBinding).label].map(la).join(","))),"","[交付冻结与阶段留档记录]",["版本标签","所属楼层","核验进度","原始动作状态","当前有效性","所属楼层当前有效版本","记录人","签收/退回人","时间","备注"].join(","),...G.filter(at=>Qe.some(Pe=>Pe.id===at.floorId)).map(at=>{const Pe=Wa(I,at),pt=Y[at.id],qt=pt?.signedOffBy?`签收:${pt.signedOffBy}`:pt?.rejectedBy?`退回:${pt.rejectedBy}`:"—";return[at.versionTag,z(at.floorId),`${at.verifiedCount}/${at.deviceCount}`,Pe.actionLabel,Pe.validityLabel,Pe.latestEffectiveVersion,at.frozenBy,qt,at.frozenAt,at.note??""].map(la).join(",")})],gt=new Blob([`\uFEFF${lt.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),$t=URL.createObjectURL(gt),Ze=document.createElement("a");Ze.href=$t,Ze.download=`pacom-deployment-checklist-${mi(I).replaceAll(" / ","-")}.csv`,Ze.click(),URL.revokeObjectURL($t);return}const Ve=m==="device_list"?Hi(I):ae,oe=(m==="device_list"&&c.level!=="floor"?Object.entries(be):U&&be[U]?[[U,be[U]]]:[]).filter(([,Qe])=>Qe.state!=="loaded");if(oe.length>0&&Ve.length===0){yt(`当前范围设备列表读取失败或无权查看，无法导出：${oe.map(([,Qe])=>Qe.message).filter(Boolean).join("；")}`),V();return}const He=[["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),...Ve.map(Qe=>[qa(F,Qe.floorId,!0),Qe.name,Qe.category,os(Qe.logicalZoneId),Qe.planPoint?`${Math.round(Qe.planPoint.x*100)}%/${Math.round(Qe.planPoint.y*100)}%`:"未标记",Qe.hardwareBinding?`${Qe.hardwareBinding.protocol} ${Qe.hardwareBinding.networkAddress}`:"未绑定",Qe.physicalInstalled?"已复核":"待复核",ca(Qe.connectivity,!!Qe.hardwareBinding).label].map(la).join(",")),...oe.length>0?["","[缺失楼层说明（以下楼层未能成功读取设备，当前导出文件不含其明细）]",["楼层","状态","原因"].join(","),...oe.map(([Qe,et])=>[z(Qe),et.state==="forbidden"?"无权查看（403）":"读取失败",et.message??""].map(la).join(","))]:[]],dt=new Blob([`\uFEFF${He.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),ut=URL.createObjectURL(dt),We=document.createElement("a");We.href=ut,We.download="pacom-device-list.csv",We.click(),URL.revokeObjectURL(ut),oe.length>0&&(yt(`已导出已成功读取的设备，但以下楼层缺失并已在文件末尾标注：${oe.map(([Qe])=>z(Qe)).join("、")}`),V())}async function Dl(I){const z=F.buildings.find(oe=>oe.id===I);if(!z||!t.upsertFloor)return 0;const Ve=Jo(z,ma(z.id));for(const oe of Ve)await t.upsertFloor({buildingId:z.id,kind:oe.kind,level:oe.level,name:oe.name});return Ve.length}function zl(I,z){const Ve=Wa(ga(),I,z),oe=[`[PACOM Station 单批交付快照 - ${I.versionTag}]`,["版本标签","原始动作状态","当前有效性","所属楼层当前有效版本","所属楼层","底图版本","边缘基线","核验进度","冻结人","冻结时间","签收人","签收时间","退回人","退回原因","备注"].join(","),[I.versionTag,Ve.actionLabel,Ve.validityLabel,Ve.latestEffectiveVersion,z.floorName,z.planVersion>0?`v${z.planVersion}`:"无底图",`v${z.edgeSyncVersion}`,`${I.verifiedCount}/${I.deviceCount}`,I.frozenBy,I.frozenAt,z.signedOffBy??"—",z.signedOffAt??"—",z.rejectedBy??"—",z.rejectReason??"—",z.signOffNote??I.note??""].map(la).join(","),"","[逐设备核验快照]",...z.snapshotSource==="legacy_missing"?[la("说明：历史种子基线不含冻结时刻的原始逐设备明细，不以当前实时设备冒充。")]:[["设备名称","类别","功能区","图上坐标","上游网关","硬件绑定协议与地址","端口/回路","自治参数摘要","物理复核","连通状态"].join(","),...z.devices.map(We=>[We.name,We.category,We.zoneLabel,We.placed&&We.planX!==void 0&&We.planY!==void 0?`${Math.round(We.planX*100)}%/${Math.round(We.planY*100)}%`:We.placed?"已标记":"未标记",We.gatewayName??"—",We.bound?`${(We.protocol??"").toUpperCase()} ${We.address??""}`:"未绑定",We.portOrChannel??"—",We.paramsSummary??"默认参数",We.physicalInstalled?"已复核":"待复核",ca(We.connectivity,We.bound).label].map(la).join(","))]],He=new Blob([`\uFEFF${oe.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),dt=URL.createObjectURL(He),ut=document.createElement("a");ut.href=dt,ut.download=`pacom-snapshot-${I.versionTag}.csv`,ut.click(),URL.revokeObjectURL(dt)}function Os(){return c.level==="all-projects"?ie.size:Number(ie.has(c.projectId))}function Tl(){const I=qn(he,c,i.scope).filter(Vo).length,z=Os(),oe=(I?`当前范围有 ${I} 条通信降级或断开的通道，打开可查看异常通道。`:"")+(z?`${z} 个项目的通道未能读取。`:""),He=(dt,ut,We,Qe)=>`
      <button type="button" class="pacom-unified-item" aria-current="${m===dt}" data-dep-nav="${dt}" ${Qe&&We?`data-dep-hint="${a(Qe)}"`:""}>
        ${ut?Fe(ut,16):""}
        <span>${Yn[dt].title}</span>
        ${We?`<span class="dep-nav-meta" aria-hidden="true"><span class="dep-nav-pip dep-nav-pip--${We}"></span></span>`:""}
      </button>`;return`
      <nav class="pacom-unified-rail" aria-label="系统部署菜单" ${an||Se?'inert aria-disabled="true"':""}>
        ${He("project_config","layers")}
        <div class="dep-device-menu">
          <div class="dep-device-parent">
            <button type="button" class="pacom-unified-item" data-device-entry aria-current="${m.startsWith("device_")&&!ee}"><span>设备部署</span></button>
            <button type="button" class="dep-menu-disclosure" data-device-disclosure aria-expanded="${ee}" aria-controls="dep-device-children" aria-label="${ee?"收起":"展开"}设备部署子菜单">${Fe("network",16)}${Fe("chevron-down",16)}</button>
          </div>
          <div class="dep-device-children" id="dep-device-children" ${ee?"":"hidden"}>
            ${He("device_marking")}
            ${He("device_list")}
            ${He("device_groups")}
            ${He("device_network",void 0,U&&c.level==="floor"&&R.dirty?"warn":void 0,"当前层有未同步的配置变更")}
          </div>
        </div>
        ${He("connections","plug",I?"crit":z?"warn":void 0,oe)}
        ${He("acceptance","clipboard-check")}
      </nav>
    `}function Ns(I){if(F.projects.length===0)return"";if(m==="project_config"){if(k!=="overview")return"";const z=Ta(I,l.spatial,"待后端空间建档接口对接");return I?`<button type="button" class="pacom-btn" data-open-new-proj="1" ${z}>${Fe("plus",16)} 创建项目</button>`:""}if(m.startsWith("device_")&&c.level!=="floor"){const z=m==="device_list"?'<button type="button" class="pacom-btn" data-export-inv>导出当前结果</button>':"";if(m==="device_network")return"";const Ve=m==="device_groups",oe=un(ga()).length?Ta(I,Ve?l.deviceGroups:l.createDevice,"服务暂不支持此操作"):'disabled title="请先添加楼层"';return z+'<button type="button" class="pacom-btn pacom-btn--primary" data-pick-target="'+(Ve?"group":"device")+'" '+oe+">"+(Ve?"+ 新建分组":"+ 新增设备")+"</button>"}if(m==="device_marking")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出标记表</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${Ta(I,l.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if(m==="device_list")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出当前结果</button>
        <button type="button" class="pacom-btn" data-batch-ftt="1" ${!I||ae.length===0?`disabled title="${I?be[U]?.state!=="loaded"?a(be[U]?.message??"设备数据未读取"):"本层暂无设备":"当前角色为只读权限"}"`:""}>全层自检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${Ta(I,l.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if(m==="device_groups")return`<button type="button" class="pacom-btn pacom-btn--primary" data-open-new-group="1" ${Ta(I,l.deviceGroups,"待后端设备分组接口对接")}>+ 新建分组</button>`;if(m==="device_network")return`
        <button type="button" class="pacom-btn" data-run-mesh-check="1">网络体检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-sync-edge="1" ${ve.has(U)?"disabled":Ta(I&&Ba(F,i.scope,U),l.edgeSync,"待后端边缘同步接口对接")}>${R.dirty?"同步至边缘网关 *":"同步至边缘网关"}</button>
      `;if(m==="connections"){const z=Ta(I,l.restartEdge,"待后端边缘维护接口对接");return`
        <div class="dep-more-wrap">
          <button type="button" class="pacom-square-icon-btn" data-toggle-conn-more="1" aria-haspopup="menu" aria-expanded="${Ce}" aria-label="更多操作" title="更多操作">${Fe("more-horizontal",16)}</button>
          ${Ce?`<div class="dep-more-menu" role="menu">
                   <button type="button" class="dep-more-item dep-more-item--danger" role="menuitem" data-req-restart-edge="1" ${z}>
                     ${Fe("rotate-ccw",14)}
                     <span>重启边缘服务</span>
                   </button>
                 </div>`:""}
        </div>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-conn="1" ${Ta(I,l.manageConnections,"待后端系统接入写入接口对接")}>+ 新增接入通道</button>
      `}return'<button type="button" class="pacom-btn" data-export-inv="1">导出本期清单</button>'}function cs(I){return{floor:I,zones:F.zones.filter(z=>z.floorId===I.id),devices:ae.filter(z=>z.floorId===I.id),canWrite:z=>!!t.upsertZone&&i.scope.canEditDeployment&&i.scope.allowedFloorIds.includes(I.id)&&(!i.scope.allowedZoneIds?.length||!!(z&&i.scope.allowedZoneIds.includes(z)))}}function Us(I){rt(),Wt={title:`删除功能区「${I.name}」`,body:"名称和图上轮廓将一并删除。原归属设备转为未分配，保留图上点位、硬件绑定和安装记录。",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_zone",zoneId:I.id,revision:I.revision??0}},V()}function Vs(I){return!!t.saveFloorManagementBoundary&&i.scope.canEditDeployment&&!i.scope.allowedZoneIds?.length&&i.scope.allowedFloorIds.includes(I)}function ga(){return{session:i,canDiagnose:!!t.runDeploymentDiagnostic,canEdit:i.scope.canEditDeployment,isDemoMode:t.mode==="demo",caps:l,tree:F,activeNav:m,projectDrill:k,activeProjectId:A,activeBuildingId:Q,activeFloorId:U,floorDevices:m==="device_list"&&c.level!=="floor"?[...fe.values()].flat():ae,buildingDevicesByFloor:fe,floorDeviceLoadState:be,floorGateReadErrors:ce,lightMarkers:Me,meshRoles:xe,edgeSync:R,edgeSyncByFloor:B,deviceParams:X,groups:J,floorDocs:ge,connections:he,unreadConnectionProjects:Os(),buildingDeliveries:G,deliverySnapshotMetaMap:Y,floorCurrentSignatures:ue,planChangeAlerts:Ye,floorFttRecords:ne,deferredFloorIds:Be,floorListFilter:nt,floorListSearch:ot,l2MoreOpen:Ue,batchAreaOpen:xt,batchAreaIncludeBelow:Nt,batchAreaIncludeRoof:ta,floorDetailTab:$a,editingZoneId:Jt,canvasBrush:Kt,canvasSearch:Ut,canvasNotice:Tt,deviceFilter:Qt,hudPoolOpen:Et,drawerOpen:wt,drawerTab:Vt,selectedId:ct,bindingDraft:Ct,bindingDraftVersion:ct?na.get(ct)?.version:void 0,editingDeviceMeta:Yt,placingMode:Dt,zoom:Ht,panX:da,panY:St,listSearch:wa,inventoryView:pa,groupSearch:Xa,selectedGroupId:Ma,listStatusFilter:Z,listCategoryFilter:se,topoMode:w,meshFindings:M,connViewMode:x,connSearch:j,connStatusFilter:T,expandedConnId:de,selectedTopoConnId:de,viewScope:c,connMenuOpenId:Ee,copiedEndpointId:De,connMoreOpen:Ce,acceptanceFilter:_e,progressView:ze,batchFttResult:Je,modalError:Re,returnTrail:je,showNewProjectModal:mt,registration:vt,organizationName:o,showEditProjectModal:Pn,showNewBuildingModal:co,bldFormDraft:Ja,editingBuildingId:_a,showNewFloorModal:po,floorFormDraft:es,showBatchModal:Qa,batchDropActive:On,pendingBatchUploads:oa,batchBusy:en,batchCompleted:Nn,copyZoneSourceFloorId:Vn,copyTargetFloorIds:ka,showNewDevModal:uo,groupModal:Rt,connModal:Hn,connFormDraft:yn,showFreezeModal:tn,freezeNoteDraft:as,writingSnapshot:fo.has(Wn),freezeTargetFloorId:Wn,snapshotDetailModal:Lt,snapshotRejectOpen:wn,snapshotRejectReason:Zn,planSwapReviewFloorId:vo,confirmDialog:Wt,lightboxPlan:Ia,sortedBuildingFloors:ma,getZoneLabel:os}}const Hs=new Map;let wo;const Bl=Yr(e);function Rl(I){const z=kt;if(z.deletion&&(kn(),I.querySelector("[data-retry-object-inventory]").onclick=()=>{ds()}),vt&&I.matches("[data-create-project],[data-save-project]")){ua=new AbortController;const Qe=()=>z===kt&&!Mt&&e.isConnected,et=()=>Qe()&&!z.saving&&i.scope.canEditDeployment,lt=z.project;if(I.matches("[data-save-project]")&&(!lt||I.dataset.saveProject!==lt.id))return;Ur(I,vt,t.projectMap,lt?{kind:"edit",project:lt,save:async gt=>{if(!et()||!t.updateProject||!i.scope.allowedProjectIds.includes(lt.id))throw Error("当前账号无法修改此项目。");z.saving=!0;try{await t.updateProject(lt.id,gt)}finally{z.saving=!1,Qe()&&kn()}if(Qe()){rt(),bt=`已保存项目「${gt.name??lt.name}」信息。`;try{await Bt(void 0,void 0,!0)}catch{Zt="已保存。页面加载失败，请刷新后继续。",V()}}}}:{kind:"create",save:async gt=>{if(!et()||!t.createProject)throw Error("当前账号无法创建项目。");z.saving=!0;let $t;try{$t=await t.createProject(gt)}finally{z.saving=!1}Qe()&&(rt(),await ho($t))}},ua.signal);return}const Ve=I.matches("[data-create-bld]"),oe=z.building,He=()=>i.scope.canEditDeployment&&(Ve?!!t.createBuildingWithFloors&&i.scope.allowedProjectIds.includes(I.dataset.createBld??""):!!t.updateBuilding&&!!oe&&i.scope.allowedBuildingIds.includes(oe.id));Ve&&Jr(I);const dt=()=>{const Qe=I.querySelector('button[type="submit"]'),et=pc(I,Ja?.imageUrl);Ja=et;const lt=!Ve&&oe?ki(et,oe):null,gt=Ve?!!et.name.trim()&&Wo(et).ok:!!lt&&Object.keys(lt).length>0;Qe.disabled=!He()||z.saving||z.readingImage||!gt||I.matches(":invalid")};I.addEventListener("input",dt),I.addEventListener("change",dt),dt(),z.saving&&ut();function ut(){I.setAttribute("aria-busy","true"),I.querySelectorAll("input,button,select,textarea").forEach(Qe=>{Qe.disabled=!0})}const We=I.querySelector("[data-object-image]");We.addEventListener("cancel",()=>We.focus({preventScroll:!0})),We.addEventListener("change",async()=>{const Qe=We.files?.[0];if(!Qe||!He()||z.saving)return;const et=++z.imageSequence;z.readingImage=!0,We.value="",We.focus({preventScroll:!0}),Re="",I.querySelector("[data-object-error]").textContent="",dt();try{const lt=await Bo(Qe,1200,.84);if(z!==kt||et!==z.imageSequence||!e.isConnected)return;Ja&&(Ja.imageUrl=lt)}catch(lt){if(z!==kt||et!==z.imageSequence)return;Re=Xt(lt)}finally{z===kt&&et===z.imageSequence&&e.isConnected&&(z.readingImage=!1,V())}}),I.addEventListener("submit",async Qe=>{if(Qe.preventDefault(),z!==kt||z.saving||z.readingImage||!He()||(dt(),I.querySelector('button[type="submit"]').disabled||!I.reportValidity()))return;const et=Ja;z.saving=!0,ut();let lt,gt;try{if(et&&Ve){const $t=Wo(et);if(!$t.ok||!et.floorMode)throw new Error("请检查楼层范围。");const Ze={projectId:I.dataset.createBld,name:et.name.trim(),managedFloorMode:et.floorMode,aboveFloors:$t.aboveFloors,belowFloors:$t.belowFloors,hasRoof:$t.hasRoof,areaSqm:et.area?Number(et.area):null,imageUrl:et.imageUrl,floors:$t.floors.map(qt=>({...qt,areaSqm:qt.kind==="above"&&et.stdFloorArea?Number(et.stdFloorArea):null}))},at=JSON.stringify(Ze);z.createRequest?.key!==at&&(z.createRequest={key:at,id:crypto.randomUUID()});const Pe=await t.createBuildingWithFloors({...Ze,requestId:z.createRequest.id});if(z!==kt||!e.isConnected)return;Sn(),Q=Pe.building.id;const pt=Pe.floors.length===1?Pe.floors[0]:void 0;U=pt?.id??"",k=pt?"floor":"building",$a="zones",nt="all",ot="",lt={selector:"[data-project-location-current]"},gt=pt?`已创建「${Pe.building.name}」，请上传 ${pt.name} 底图。`:`已创建「${Pe.building.name}」及 ${Pe.floors.length} 个楼层。`}else{const $t=ki(et,oe);await t.updateBuilding(oe.id,$t),gt=`已保存楼宇「${et.name.trim()}」参数。`}}catch($t){z===kt&&e.isConnected&&(z.saving=!1,Re=Xt($t),V());return}if(!(z!==kt||!e.isConnected)){z.saving=!1,rt(),bt=gt,lt&&(st=lt);try{await Bt(void 0,void 0,!0)}catch{Zt="已保存。页面加载失败，请刷新后继续。",V()}}})}function V(){if(Uo(e,V)||_&&L.deferWhileComposing(V)||Mt||kt.saving&&vt&&e.querySelector("form.reg-form"))return;mo?.(),ua?.abort();const I=Bl();wo?.(),m!==te&&m.startsWith("device_")&&(ee=!0),te=m,Al(),v.close();const z=ga(),{canEdit:Ve}=z,oe=i.scope.activeOverrides.find(pt=>pt.module==="deployment"&&pt.status==="active"),He=oe?`<div class="pacom-banner pacom-banner--ok">
          <div class="pacom-banner-text">
            <span class="pacom-banner-title">临时提权生效中（系统部署 ｜ ${oe.durationHours}h）</span>
            <span class="pacom-banner-sub">审批人：${a(oe.approvedBy)} ｜ 到期自动收回：${a(oe.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${a(oe.reason)}</span>
          </div>
        </div>`:"",dt=Yn[m],ut=!!F.projects.length&&c.level!=="floor"&&["device_marking","device_groups","device_network"].includes(m),We=m==="device_marking"&&!ut,Qe=m==="project_config"&&k!=="overview",et=F.projects.length&&!Qe?L.render({tree:F,session:i,scope:c,maxGranularity:dt.granularity,isOpen:_,placement:"content"}):"",lt=on?.request,gt=lt&&sn(lt)?on:void 0,$t=gt?.request.kind==="connection_probe"?[gt.request.objectId]:gt?.request.deviceIds??[],Ze=gt?`<details class="dep-receipts"><summary>逐对象回执（${gt.receipt.results.length} / ${$t.length}）</summary>
      ${$t.map(pt=>{const qt=gt.receipt.results.find(d=>d.targetId===pt),r=ae.find(d=>d.id===pt)?.name??he.find(d=>d.id===pt)?.name??pt;return`<p>${a(r)} · ${qt?{queued:"已排队",confirmed:"已确认",failed:"失败"}[qt.status]:"待回读"} ${qt?`<time>${a(qt.recordedAt)}</time> ${a(qt.message??"")}`:""}</p>`}).join("")}<button type="button" class="pacom-btn" data-refresh-diagnostic>刷新回执</button></details>`:"",at=(Zt?`<div class="pacom-alert-banner" style="display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">
           <span>${a(Zt)}</span>
           ${Fa?`<button type="button" class="pacom-btn pacom-btn--sm" data-dep-nav="${Fa.nav}">${a(Fa.label)}</button>`:""}
         </div>`:"")+Ze,Pe=hn?{dialogs:Vr(z,hn),evidenceDock:""}:Qr(z);if(xa(e,"deployment",{scrollContext:[m,c,k,A,Q,U,pa,x,ze],menu:Tl(),status:Ve?oe?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>',dock:Pe.evidenceDock,dialogs:Pe.dialogs,body:`
          ${Se?`<section class="pacom-unified-main"><div class="pacom-unified-inner"><h2 class="pacom-unified-title">项目配置</h2>
                <p role="status">已创建「${a(Se.name)}」，${a(W)}</p>
                <button type="button" class="pacom-btn" data-reload-created ${we?"disabled":""}>重新读取项目</button>
                <button type="button" class="pacom-btn pacom-btn--ghost" data-return-projects ${we?"disabled":""}>返回可访问项目</button></div></section>`:an?`<section class="pacom-unified-main"><div class="pacom-unified-inner">
                  <h2 class="pacom-unified-title">项目配置</h2>
                  <p role="status">${an.kind==="project"?"项目":"楼宇"}已删除。空间清单加载失败，请重新加载。</p>
                  <div><button type="button" class="pacom-btn" data-reload-after-deletion>重新加载空间清单</button></div>
                </div></section>`:We?`<div class="pacom-unified-main--canvas">
                  <div class="dep-canvas-topbar">
                    <div class="pacom-unified-head-copy">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <h2 class="pacom-unified-title">${dt.title}</h2>
                        ${je?`<button type="button" class="dep-return-pill" data-return-trail="1">${Fe("arrow-left",14)}<span>返回${a(je.label)}</span></button>`:""}
                      </div>
                      ${m==="project_config"&&!F.projects.length?"":`<p class="pacom-unified-subtitle">${dt.subtitle}</p>`}
                    </div>
                    <div class="pacom-unified-head-actions">
                      ${Ns(Ve)}
                    </div>
                  </div>
                  ${et}
                  ${He}
                  ${at}
                  ${oc(z)}
                </div>`:`
              <div class="pacom-unified-main">
                <div class="pacom-unified-inner">
                  ${Qe?"":`<div class="pacom-unified-head pacom-unified-head--split">
                          <div class="pacom-unified-head-copy">
                            <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                              <h2 class="pacom-unified-title" ${m==="project_config"?'tabindex="-1" data-project-config-heading':""}>${dt.title}</h2>
                              ${je?`<button type="button" class="dep-return-pill" data-return-trail="1">${Fe("arrow-left",14)}<span>返回${a(je.label)}</span></button>`:""}
                            </div>
                            ${m==="project_config"&&!F.projects.length?"":`<p class="pacom-unified-subtitle">${dt.subtitle}</p>`}
                          </div>
                          <div class="pacom-unified-head-actions">
                            ${Ns(Ve)}
                          </div>
                        </div>`}
                  ${Qe&&je?`<button type="button" class="dep-return-pill" data-return-trail>${Fe("arrow-left",14)} 返回${a(je.label)}</button>`:""}
                  ${et}
                  ${He}
                  ${bt?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${a(bt)}</span></div>`:""}
                  ${at}
                  ${ut?Hr(z,Le):m==="project_config"?rc(z,pt=>h.render(pt,Vs(pt.id)),pt=>f.render(cs(pt))):m==="device_list"?sc(z):m==="device_groups"?ic(z):m==="device_network"?lc(z):m==="connections"?Gr(z):Kr(z)}
                </div>
              </div>`}
      `}),Ol(),v.bind(e),I(),st){const{selector:pt,scrollTop:qt}=st;st=void 0;const r=e.querySelector("#deployment-content");r&&qt!==void 0&&(r.scrollTop=qt),(e.querySelector(pt)??e.querySelector("[data-project-location-current]"))?.focus({preventScroll:qt!==void 0})}}function Ws(I,z){const Ve=I==="project"?!!t.deleteProject:!!t.deleteBuilding;kt.deletion=wi(I,z,re,i.scope,Ve,fe,be)}function kn(){const I=e.querySelector(".dep-object-danger"),z=kt.deleteIssue??kt.deletion?.status();if(!I||!z)return;const Ve=I.querySelector("[data-delete-reason]"),oe=I.querySelector("[data-retry-object-inventory]"),He=I.querySelector("[data-delete-proj], [data-delete-building]");oe===document.activeElement&&z.state!=="retry"&&Ve.focus({preventScroll:!0}),oe.hidden=z.state!=="retry",oe.disabled=kt.saving,He.disabled=kt.saving||z.state!=="ready",Ve.textContent=z.reason||"删除后将同时移除所属空间配置，无法撤销。"}async function ds(){const I=kt;if(!I.deletion||I.saving||I.deleteIssue&&I.deleteIssue.state!=="retry")return;const z=()=>kt===I&&e.isConnected;if(I.deleteIssue){const{kind:oe,id:He}=I.deletion;I.deleteIssue={state:"checking",reason:"正在重新核对权限和楼层清单…"},kn();try{const[dt,ut]=await Promise.all([t.getSession(),t.getSpatialTree()]);if(!z())return;if(!dt)throw new Error("无权继续删除，请重新登录。");I.deletion=wi(oe,He,ut,dt.scope,!0,new Map,{}),I.deleteIssue=void 0}catch(dt){z()&&Zs(I,dt);return}}const Ve=I.deletion.readMissing(oe=>t.getFloorDevices(oe),z);kn(),await Ve,z()&&kn()}function Zs(I,z){const{status:Ve,detail:oe}=ra(z);I.deleteIssue={state:Ve==="forbidden"?"blocked":"retry",reason:oe||"删除未获确认，请重新核查。"},kn()}function So(I,z){const Ve=kt.deletion;if(!i.scope.canEditDeployment||!Ve||Ve.id!==z||Ve.kind!==I)return"无法核实该对象的删除权限。";const oe=kt.deleteIssue??Ve.status();return oe.state==="ready"?"":oe.reason}async function Pl(I){if(kt.saving)return;const z=kt,Ve=I.kind==="delete_project"||I.kind==="delete_building";if(Ve){z.saving=!0;const oe=e.querySelector("[data-confirm-dialog-ok]");oe&&(oe.disabled=!0)}try{if(I.kind==="delete_project"){const oe=F.projects.find(ut=>ut.id===I.projectId);if(!oe||!t.deleteProject)throw new Error("当前对象不可删除。");const He=So("project",oe.id);if(He)throw new Error(He);const dt=F.projects.indexOf(oe);if(await t.deleteProject(oe.id),z!==kt||!e.isConnected)return;z.saving=!1,rt(),k="overview",bt=`已删除项目「${oe?.name??I.projectId}」。`,await is({kind:"project",index:dt})}else if(I.kind==="delete_building"){const oe=F.buildings.find(ut=>ut.id===I.buildingId);if(!oe||!t.deleteBuilding)throw new Error("当前对象不可删除。");const He=So("building",oe.id);if(He)throw new Error(He);const dt=F.buildings.filter(ut=>ut.projectId===oe.projectId).indexOf(oe);if(await t.deleteBuilding(oe.id),z!==kt||!e.isConnected)return;z.saving=!1,rt(),k="overview",bt=`已删除楼宇「${oe?.name??I.buildingId}」。`,await is({kind:"building",index:dt})}else if(I.kind==="delete_floor"){const oe=F.floors.find(Qe=>Qe.id===I.floorId),He=t.deleteFloor?.bind(t),dt=Ro(I.floorId,F,i.scope,!!He,fe.get(I.floorId),be[I.floorId]);if(dt||!He)throw new Error(dt||"无法删除楼层。");const ut=await t.getFloorDevices(I.floorId),We=Ro(I.floorId,F,i.scope,!0,ut,{state:"loaded"});if(We)throw new Error(We);if(Mt||U!==I.floorId)return;await He(I.floorId),rt(),k="building",bt=`已删除楼层「${oe?.name??I.floorId}」。`,await Bt()}else if(I.kind==="clear_floor_plan"){const oe=F.floors.find(He=>He.id===I.floorId);oe&&await t.upsertFloor?.({id:oe.id,buildingId:oe.buildingId,kind:oe.kind,level:oe.level,name:oe.name,areaSqm:oe.areaSqm,expectedPlanVersion:oe.plan?.planVersion??0,planImageUrl:null}),rt(),bt=`已清空「${oe?.name??""}」平面底图。`,await Bt()}else if(I.kind==="delete_zone"){const oe=F.zones.find(He=>He.id===I.zoneId);await t.deleteZone?.(I.zoneId,I.revision),oe&&f.removed(oe.floorId,oe.id),Jt===I.zoneId&&(Jt=null),st={selector:"[data-zone-choice]"},rt(),bt=`已删除功能区「${oe?.name??""}」。`,await Bt()}else if(I.kind==="delete_doc"){const oe=ge.find(He=>He.id===I.docId);await t.deleteFloorDoc?.(I.docId),rt(),bt=`已移除工程资料「${oe?.name??""}」。`,await It(),V()}else if(I.kind==="delete_device"){const oe=ae.find(He=>He.id===I.deviceId);await t.deleteDeploymentDevice?.(I.deviceId),ct===I.deviceId&&(ct=null,wt=!1,Yt=!1,Ct=null),rt(),bt=`已删除设备「${oe?.name??""}」（关联分组与灯点已同步清理）。`,await va(),await It(),V()}else if(I.kind==="delete_group"){const oe=J.find(He=>He.id===I.groupId);await t.deleteDeviceGroup?.(I.groupId),rt(),bt=`已删除设备分组「${oe?.name??""}」。`,await It(),V()}else if(I.kind==="delete_connection"){const oe=he.find(He=>He.id===I.connectionId);await t.deleteConnection?.(I.connectionId),rt(),bt=`已删除接入通道「${oe?.name??""}」。`,await nn(),V()}else I.kind==="restart_edge"&&(await t.restartEdgeService?.(I.projectId),rt(),bt="已下发「重启边缘服务」指令，边缘网关将在 5 秒内平滑重连。",V())}catch(oe){if(Ve&&z===kt&&e.isConnected){z.saving=!1,Wt=null,Zs(z,oe),V(),(e.querySelector("[data-retry-object-inventory]:not([hidden])")??e.querySelector("[data-delete-reason]"))?.focus();return}if(Ve)return;rt(),yt(oe),V()}}let ps="binding";function Gs(){if(wt=!1,Dt=!1,Yt=!1,V(),!ct)return;const I=CSS.escape(ct);(m==="device_list"?e.querySelector(ps==="binding"?`[data-view-binding="${I}"]`:`[data-object-actions="dep-device-${I}"]`):e.querySelector(`button.pacom-pin[data-pick-dev="${I}"]`)??e.querySelector("[data-toggle-hud-pool]"))?.focus({preventScroll:!0})}function Ol(){e.querySelector("[data-reload-created]")?.addEventListener("click",()=>{Se&&ho(Se)}),e.querySelector("[data-return-projects]")?.addEventListener("click",()=>{Se&&ho(Se,!0)}),e.querySelector("[data-reload-after-deletion]")?.addEventListener("click",r=>{an&&(r.currentTarget.disabled=!0,is(an))}),e.querySelectorAll(".dep-action-popover").forEach(r=>{r.addEventListener("toggle",()=>{if(!r.matches(":popover-open"))return;const d=e.querySelector(`[popovertarget="${CSS.escape(r.id)}"]`);if(d){if(!CSS.supports("position-area","bottom span-left")){const S=d.getBoundingClientRect();r.style.left=Math.max(8,Math.min(S.right-r.offsetWidth,innerWidth-r.offsetWidth-8))+"px",r.style.top=(S.bottom+r.offsetHeight+8<innerHeight?S.bottom+4:Math.max(8,S.top-r.offsetHeight-4))+"px"}r.querySelector("button:not(:disabled)")?.focus({preventScroll:!0})}})});const I=k==="overview"&&m==="project_config"?A:Q,z=Hs.get(I)??{projectZoom:1,floorZoom:1,detail:!0};if(Hs.set(I,z),wo=Zr(e,z),e.querySelector("[data-refresh-diagnostic]")?.addEventListener("click",()=>{if(on){const r=on.request;xn(r.kind,r.objectId,r.deviceIds,r.floorId,!0)}}),m==="project_config"&&k==="floor"){const r=F.floors.find(d=>d.id===U&&d.buildingId===Q);r&&h.bind(e,r,Vs(r.id),async d=>{if(!t.saveFloorManagementBoundary||d.floorId!==U||m!=="project_config")throw new Error("请返回原楼层后再保存管理范围。");const S=await t.saveFloorManagementBoundary(d);return F={...F,floors:F.floors.map(E=>E.id===S.id?S:E)},m==="project_config"&&k==="floor"&&U===S.id&&V(),S}),r&&f.bind(e,cs(r),{save:d=>{if(!t.upsertZone||m!=="project_config"||k!=="floor"||U!==d.floorId)throw new Error("请返回原楼层后保存功能区。");return t.upsertZone(d)},saved:d=>{F={...F,zones:F.zones.some(S=>S.id===d.id)?F.zones.map(S=>S.id===d.id?d:S):[...F.zones,d]},m==="project_config"&&k==="floor"&&U===d.floorId&&(Pt(`已保存「${d.name}」的功能区轮廓。`),V(),e.querySelector("[data-zone-choice]")?.focus())},remove:Us,reload:Bt})}L.bind(e,{onToggle:()=>{_=!_,V(),e.querySelector(_?"[data-global-space-search]":".pacom-path-trigger")?.focus()},onDismiss:()=>{_=!1},onPick:async r=>{Lt&&rt();const d=Da(F,r,A);_=!1,bt="",Zt="",m==="project_config"&&Sn(),(m==="connections"||m==="acceptance"||d.level==="project"||d.level==="all-projects")&&(b=d),m==="connections"&&(T="all",j="",de=null,Ee=null),c=d,A=d.level==="all-projects"?"":d.projectId,d.level==="floor"?fa(d.floorId):(Q=d.level==="building"?d.buildingId:"",U="",ct=null,wt=!1,Dt=!1),m==="project_config"&&(k="overview",st={selector:"[data-project-config-heading]",scrollTop:Xe.get(A)}),je=null,await Promise.all([va(),nn(),It()]),V(),e.querySelector("button.pacom-path-trigger")?.focus({preventScroll:!0})}});const Ve=e.querySelector("[data-device-disclosure]");function oe(r){ee=r,e.querySelector("[data-device-entry]")?.setAttribute("aria-current",String(m.startsWith("device_")&&!r));const d=e.querySelector("#dep-device-children");d&&(d.hidden=!r),Ve?.setAttribute("aria-expanded",String(r)),Ve?.setAttribute("aria-label",r?"收起设备部署子菜单":"展开设备部署子菜单")}Ve?.addEventListener("click",()=>oe(!ee)),e.querySelector("[data-device-entry]")?.addEventListener("click",()=>{oe(!0);const r=m.startsWith("device_")?m:"device_marking",d=e.querySelector(`.pacom-unified-rail [data-dep-nav="${r}"]`);r===m?d?.focus():d?.click()}),e.querySelector("[data-pick-target]")?.addEventListener("click",r=>{rt(),hn=r.currentTarget.dataset.pickTarget==="group"?"group":"device",V()}),e.querySelector("[data-target-floor-form]")?.addEventListener("submit",async r=>{r.preventDefault();const d=hn,S=String(new FormData(r.currentTarget).get("target")??"");if(!d||!i.scope.canEditDeployment||!un(ga()).some($e=>$e.id===S))return;const E=c;rt(),fa(S),je={nav:m,label:Yn[m].title,scope:E,floorId:S},await It(),V(),e.querySelector(d==="group"?"[data-open-new-group]":"[data-open-new-dev]")?.click()}),e.querySelectorAll("[data-deploy-floor]").forEach(r=>{r.onclick=async()=>{const d=r.dataset.deployFloor,S=c;F.floors.some(E=>E.id===d)&&(fa(d),je={nav:m,label:"楼层列表",scope:S,floorId:d},await It(),V(),e.querySelector("[data-return-trail]")?.focus({preventScroll:!0}))}}),e.querySelectorAll("[data-dep-nav]").forEach(r=>{r.addEventListener("click",async()=>{const d=r.dataset.depNav??"project_config",S=!!r.closest(".pacom-unified-rail"),E=d==="connections"&&S;if(!(m===d&&S&&!E)){if(E&&(b=c,T=qn(he,c,i.scope).some(Vo)?"attention":"all",j="",de=null),d.startsWith("device_")&&(ee=!0),Sn(),Lt&&rt(),m=d,wt=!1,Dt=!1,Ce=!1,Ee=null,Ue=!1,je=null,bt="",Tt="",Zt="",Fa=null,d==="project_config"){Bs(ft),await Bt();return}if((d==="acceptance"||d==="connections")&&(c.level==="all-projects"?b=c:(b.level==="all-projects"||b.projectId!==A)&&(b=Da(F,void 0,A)),c=b),c.level==="floor"?fa(c.floorId):(U="",Q=c.level==="building"?c.buildingId:"",ct=null),Gn(),await Promise.all([va(),nn()]),await It(),V(),S){const $e=E&&T==="attention"?"[data-conn-status-filter]":`.pacom-unified-rail [data-dep-nav="${d}"]`;e.querySelector($e)?.focus({preventScroll:!0})}}})}),e.querySelector("[data-return-trail]")?.addEventListener("click",async()=>{if(!je)return;const{nav:r,projectOrigin:d,scope:S,deviceId:E,floorId:$e}=je;if(S&&(c=Da(F,S,A),(r==="connections"||r==="acceptance")&&(b=c),U=c.level==="floor"?c.floorId:"",Q=c.level==="floor"||c.level==="building"?c.buildingId:"",c.level!=="all-projects"&&(A=c.projectId),wt=!1,ct=null),je=null,m=r,bt="",Tt="",Zt="",r==="project_config"){Bs(d),await Bt();return}await va(),r==="connections"&&await nn(),await It(),V(),$e&&e.querySelector(`[data-deploy-floor="${CSS.escape($e)}"], [data-matrix-floor="${CSS.escape($e)}"]`)?.focus(),E&&e.querySelector(`[data-open-scoped-device="${CSS.escape(E)}"], [data-topo-jump="${CSS.escape(E)}"], [data-matrix-device="${CSS.escape(E)}"]`)?.focus(),ct&&e.querySelector(`[data-topo-jump="${CSS.escape(ct)}"]`)?.focus({preventScroll:!0})}),e.querySelector("[data-dismiss-canvas-notice]")?.addEventListener("click",()=>{Tt="",V()}),e.querySelector("[data-toggle-l2-more]")?.addEventListener("click",r=>{r.stopPropagation(),Ue=!Ue,V()}),e.querySelector("[data-batch-fill-area]")?.addEventListener("click",()=>{Ue=!1,xt=!xt,V()}),e.querySelectorAll("[data-batch-area-opt]").forEach(r=>{r.addEventListener("change",()=>{r.dataset.batchAreaOpt==="below"&&(Nt=r.checked),r.dataset.batchAreaOpt==="roof"&&(ta=r.checked),V()})}),e.querySelector("[data-close-batch-area]")?.addEventListener("click",()=>{xt=!1,V()}),e.querySelector("[data-apply-batch-area]")?.addEventListener("submit",async r=>{r.preventDefault();const d=r.currentTarget,S=d.dataset.applyBatchArea,E=Number(new FormData(d).get("batchStdArea")??0);if(!Number.isFinite(E)||E<=0)return;const $e=ma(S).filter(qe=>qe.areaSqm?!1:qe.kind==="above"?!0:qe.kind==="below"?Nt:qe.kind==="roof"?ta:!1);if($e.length===0){yt("当前勾选范围内没有空缺面积的楼层。"),V();return}try{for(const qe of $e)await t.upsertFloor?.({id:qe.id,buildingId:qe.buildingId,kind:qe.kind,level:qe.level,name:qe.name,areaSqm:E});xt=!1,Pt(`已为 ${$e.length} 个楼层（${$e.map(qe=>qe.name).slice(0,4).join("、")}${$e.length>4?" 等":""}）批量填入面积 ${E} m²。`),await Bt()}catch(qe){yt(qe),V()}}),e.querySelectorAll("[data-drill-building]").forEach(r=>{const d=async()=>{const S=r.dataset.drillBuilding;if(!S)return;const E=F.buildings.find($e=>$e.id===S);E&&(Sn(),A=E.projectId,Q=E.id,U="",ct=null,wt=!1,Dt=!1,Ue=!1,nt="all",ot="",k="building",st={selector:"[data-project-location-current]",scrollTop:Xe.get(E.id)},Gn(),await va(),await It(),V())};r.addEventListener("click",S=>{const E=S.target?.closest("button, label, input");E&&E!==r||d()}),r.addEventListener("keydown",S=>{!(r instanceof HTMLButtonElement)&&(S.key==="Enter"||S.key===" ")&&S.target===r&&(S.preventDefault(),d())})}),e.querySelectorAll("[data-proj-drill]").forEach(r=>{r.addEventListener("click",()=>{const d=r.dataset.projDrill??"overview";st=d==="building"?{selector:`[data-drill-floor-btn="${CSS.escape(U)}"]`,scrollTop:Xe.get(Q)}:{selector:`[data-drill-building="${CSS.escape(Q)}"]`,scrollTop:Xe.get(A)},k=d,Gn(),Jt=null,Ue=!1,bt="",Zt="",Fa=null,V()})}),e.querySelector("[data-switch-drill-building]")?.addEventListener("change",async r=>{const d=r.currentTarget.value,S=F.buildings.find(E=>E.id===d);!d||!S||(Sn(),A=S.projectId,Q=S.id,U="",ct=null,wt=!1,Dt=!1,Ue=!1,nt="all",ot="",st={selector:"[data-switch-drill-building]",scrollTop:Xe.get(S.id)},Gn(),await va(),await It(),V())});const He=async r=>{F.floors.some(d=>d.id===r&&d.buildingId===Q)&&(Sn(),fa(r),k="floor",st={selector:"[data-rail-pick][aria-pressed=true]"},await It(),V())};e.querySelectorAll("[data-drill-floor]").forEach(r=>{r.addEventListener("click",d=>{if(d.target?.closest("button, label, input, [data-stop-row]"))return;const S=r.dataset.drillFloor;S&&He(S)})}),e.querySelectorAll("[data-drill-floor-btn]").forEach(r=>{r.addEventListener("click",d=>{d.stopPropagation();const S=r.dataset.drillFloorBtn;S&&He(S).then(()=>{r.hasAttribute("data-rail-pick")&&e.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0})})})}),e.querySelectorAll("[data-floor-list-filter]").forEach(r=>{r.addEventListener("click",()=>{nt=r.dataset.floorListFilter??"all",V()})}),Ca(e.querySelector("[data-floor-list-search]"),r=>{ot=r.currentTarget.value,V();const d=e.querySelector("[data-floor-list-search]");d&&(d.focus(),d.setSelectionRange(ot.length,ot.length))}),e.querySelectorAll("[data-floor-detail-tab]").forEach(r=>{r.addEventListener("click",()=>{$a=r.dataset.floorDetailTab??"zones",V()})}),e.querySelectorAll("[data-jump-floor-marking]").forEach(r=>{r.addEventListener("click",async d=>{d.stopPropagation();const S=r.dataset.jumpFloorMarking,E=F.floors.find($e=>$e.id===S&&$e.buildingId===Q);E&&(je={nav:"project_config",label:`${E.name} 配置`,projectOrigin:{level:"floor",projectId:A,buildingId:Q,floorId:E.id}},fa(E.id),m="device_marking",await It(),V())})}),e.querySelector("[data-jump-floor-config]")?.addEventListener("click",async r=>{const d=r.currentTarget.dataset.jumpFloorConfig;d&&fa(d),m="project_config",k=d?"floor":"overview",je=null,await It(),V()}),e.querySelectorAll("dialog").forEach(r=>{r.addEventListener("cancel",d=>{d.target===r&&(d.preventDefault(),!kt.saving&&(Ia?Ia=null:go(),V()))})}),e.querySelectorAll("[data-close-modals]").forEach(r=>{r.addEventListener("click",()=>{kt.saving||(go(),V())})}),e.querySelectorAll("[data-modal-scrim]").forEach(r=>{r.addEventListener("click",d=>{d.target===r&&!kt.saving&&(go(),V())})}),e.querySelector("[data-confirm-dialog-ok]")?.addEventListener("click",()=>{Wt&&Pl(Wt.action)}),e.querySelectorAll("[data-open-new-proj]").forEach(r=>{r.addEventListener("click",()=>{rt(),mt=!0,vt=gs(),r.focus({preventScroll:!0}),V()})}),e.querySelector("[data-open-edit-proj]")?.addEventListener("click",()=>{rt();const r=F.projects.find(d=>d.id===A);!r||!t.updateProject||!i.scope.canEditDeployment||!i.scope.allowedProjectIds.includes(r.id)||(kt.project=r,vt=gs(r),Pn=!0,Ws("project",A),V(),ds())}),e.querySelectorAll("[data-open-new-bld]").forEach(r=>{r.addEventListener("click",()=>{!i.scope.canEditDeployment||!l.createBuilding||!F.projects.some(d=>d.id===A)||(rt(),co=!0,V())})}),e.querySelectorAll("[data-edit-building]").forEach(r=>{r.addEventListener("click",d=>{d.stopPropagation(),Ue=!1,rt(),_a=r.dataset.editBuilding??null,kt.building=F.buildings.find(S=>S.id===_a),_a&&Ws("building",_a),r.focus({preventScroll:!0}),V(),ds()})}),e.querySelector("[data-open-new-floor]")?.addEventListener("click",()=>{rt(),po=!0,V()}),e.querySelector("[data-open-batch-modal]")?.addEventListener("click",()=>{rt(),Ue=!1,Qa=!0,V()}),e.querySelectorAll("[data-open-new-dev]").forEach(r=>{r.addEventListener("click",()=>{rt(),uo=!0,V()})}),e.querySelector("[data-open-new-group]")?.addEventListener("click",()=>{rt(),Rt={mode:"create",track:"mesh_auto",draftName:"",draftType:qs.mesh_auto[0],draftMemberIds:[]},V()}),e.querySelectorAll("[data-edit-group]").forEach(r=>{r.addEventListener("click",()=>{const d=J.find(S=>S.id===r.dataset.editGroup);d&&(rt(),Rt={mode:"edit",groupId:d.id,track:d.track,draftName:d.name,draftType:d.groupType,draftMemberIds:[...d.deviceIds]},V())})}),e.querySelector("[data-group-draft-name]")?.addEventListener("input",r=>{Rt&&(Rt.draftName=r.currentTarget.value)}),e.querySelector("[data-group-draft-type]")?.addEventListener("change",r=>{Rt&&(Rt.draftType=r.currentTarget.value)}),e.querySelectorAll("[data-group-draft-member]").forEach(r=>{r.addEventListener("change",()=>{if(!Rt)return;const d=new Set(Rt.draftMemberIds);r.checked?d.add(r.value):d.delete(r.value),Rt.draftMemberIds=Array.from(d),Re="",V()})}),e.querySelector("[data-group-modal-track]")?.addEventListener("change",r=>{if(!Rt)return;const d=r.currentTarget.value??"mesh_auto",S=qs[d],E=S.includes(Rt.draftType)?Rt.draftType:S[0],$e=new Set((d==="mesh_auto"?ae.filter(Ga):ae).map(qe=>qe.id));Rt={...Rt,track:d,draftType:E,draftMemberIds:Rt.draftMemberIds.filter(qe=>$e.has(qe))},V()}),e.querySelector("[data-open-new-conn]")?.addEventListener("click",()=>{rt(),Ce=!1,Ee=null,Hn={mode:"create"};const r=c;yn={projectId:r.level==="all-projects"?"":r.projectId,name:"",protocol:"bacnet_ip",endpoint:"",buildingId:r.level==="building"||r.level==="floor"?r.buildingId:"",floorId:r.level==="floor"?r.floorId:""},V()}),e.querySelectorAll("[data-edit-conn]").forEach(r=>{r.addEventListener("click",()=>{const d=r.dataset.editConn;d&&(rt(),Ee=null,Hn={mode:"edit",connectionId:d},V())})}),e.querySelectorAll("[data-open-freeze-floor]").forEach(r=>{r.addEventListener("click",()=>{const d=r.dataset.openFreezeFloor??"";rt(),Wn=d||U,tn=!0,V()})});const dt=e.querySelector("form.dep-object-form");dt&&Rl(dt),e.querySelector("[data-delete-proj]")?.addEventListener("click",r=>{const d=r.currentTarget.dataset.deleteProj,S=F.projects.find(E=>E.id===d);!d||!S||So("project",d)||(Wt={title:`删除项目「${S.name}」`,body:"将同时移除该项目下的全部楼宇、楼层与功能区配置，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_project",projectId:d}},V())}),e.querySelector("[data-delete-building]")?.addEventListener("click",r=>{const d=r.currentTarget.dataset.deleteBuilding,S=F.buildings.find(E=>E.id===d);!d||!S||So("building",d)||(Wt={title:`删除楼宇「${S.name}」`,body:"将同步删除该楼宇下的全部楼层底图与功能区配置，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_building",buildingId:d}},V())}),e.querySelectorAll("[data-fill-missing-floors]").forEach(r=>{r.addEventListener("click",async d=>{d.stopPropagation(),Ue=!1;const S=r.dataset.fillMissingFloors;if(S)try{const E=await Dl(S);Pt(E>0?`已自动补齐 ${E} 个楼层。`:"当前楼宇楼层已完整。"),await Bt()}catch(E){yt(E),V()}})}),e.querySelector("[data-create-floor]")?.addEventListener("submit",async r=>{r.preventDefault();const d=r.currentTarget,S=d.dataset.createFloor,E=new FormData(d),$e=String(E.get("fName")??"").trim().toUpperCase(),qe=String(E.get("fArea")??"").trim();if(es={name:$e,area:qe},!$e)return;const tt=pn($e)??$e;if(ma(S).some(ea=>(pn(ea.name)??ea.name.toUpperCase())===tt)){Re=`楼层「${$e}」已存在，请使用其他名称。`,V(),e.querySelector('[data-create-floor] input[name="fName"]')?.focus();return}const At=jo($e),_t=At>=999?"roof":At<0?"below":"above",jt=At>=999?99:At||1;try{const ea=await t.upsertFloor?.({buildingId:S,kind:_t,level:jt,name:$e,areaSqm:qe?Number(qe):null});rt(),ea&&(U=ea.id),bt=`已新增楼层「${$e}」，可继续添加楼层或点击行内「配置」进入单层底图工作台。`,await Bt()}catch(ea){Re=Xt(ea),V()}}),e.querySelector("[data-save-floor]")?.addEventListener("submit",async r=>{r.preventDefault();const d=r.currentTarget,S=d.dataset.saveFloor,E=F.floors.find(sa=>sa.id===S);if(!E)return;const $e=new FormData(d),qe=String($e.get("fName")??"").trim()||E.name,tt=String($e.get("fArea")??"").trim(),ht=pn(qe)??qe.toUpperCase();if(ma(E.buildingId).some(sa=>sa.id!==E.id&&(pn(sa.name)??sa.name.toUpperCase())===ht)){Zt=`楼层「${qe}」已存在，请避免重复命名。`,V();return}const _t=jo(qe),jt=_t>=999?"roof":_t<0?"below":"above",ea=_t>=999?99:_t||E.level;try{await t.upsertFloor?.({id:E.id,buildingId:E.buildingId,kind:jt,level:ea,name:qe,areaSqm:tt?Number(tt):null}),bt=`已保存楼层「${qe}」属性。`,await Bt()}catch(sa){yt(sa),V()}}),e.querySelector("[data-delete-floor]")?.addEventListener("click",r=>{const d=r.currentTarget.dataset.deleteFloor,S=F.floors.find($e=>$e.id===d);if(!d||!S)return;const E=Ro(d,F,i.scope,!!t.deleteFloor,fe.get(d),be[d]);if(E){yt(E),V();return}rt(),Wt={title:`删除楼层「${S.name}」`,body:"将同时移除本层的平面底图与功能区划分，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_floor",floorId:d}},V()});async function ut(r,d){const S=F.floors.find(E=>E.id===r);if(S)try{const E=await Bo(d,1800,.84);await t.upsertFloor?.({id:S.id,buildingId:S.buildingId,kind:S.kind,level:S.level,name:S.name,areaSqm:S.areaSqm,expectedPlanVersion:S.plan?.planVersion??0,planImageUrl:E}),Je?.floorId===S.id&&(Je=null),Pt(`已更新「${S.name}」平面底图（${d.name}）。`),await Bt()}catch(E){yt(E),V()}}e.querySelectorAll("[data-upload-floor]").forEach(r=>{r.addEventListener("change",()=>{const d=r.dataset.uploadFloor,S=r.files?.[0];d&&S&&ut(d,S)})});const We=e.querySelector("[data-single-floor-drop]");We&&i.scope.canEditDeployment&&l.spatial&&(We.addEventListener("dragover",r=>{r.preventDefault(),We.classList.add("is-drop-active")}),We.addEventListener("dragleave",()=>{We.classList.remove("is-drop-active")}),We.addEventListener("drop",r=>{r.preventDefault(),We.classList.remove("is-drop-active");const d=We.dataset.singleFloorDrop,S=Array.from(r.dataTransfer?.files??[]).find(E=>E.type.startsWith("image/"));d&&S&&ut(d,S)})),e.querySelector("[data-clear-floor-plan]")?.addEventListener("click",r=>{const d=r.currentTarget.dataset.clearFloorPlan,S=F.floors.find(E=>E.id===d);!d||!S||(rt(),Wt={title:`清空「${S.name}」平面底图`,body:"清空后本层将回到无图状态（不会删除已绑定的设备物理安装记录）。确认清空吗？",confirmLabel:"确认清空",danger:!0,action:{kind:"clear_floor_plan",floorId:d}},V())}),e.querySelectorAll("[data-open-lightbox]").forEach(r=>{r.addEventListener("click",d=>{d.stopPropagation();const S=r.dataset.lbTitle??"平面底图预览",E=r.dataset.lbSrc??"";E&&(Ia={title:S,imageUrl:E},V())})}),e.querySelector("[data-close-lightbox]")?.addEventListener("click",()=>{Ia=null,V()}),e.querySelector("[data-lightbox-scrim]")?.addEventListener("click",r=>{r.target===r.currentTarget&&(Ia=null,V())});function Qe(r,d){if(!r||d.length===0)return;const S=ma(r),E=new Map;S.forEach($e=>{const qe=pn($e.name)??$e.name.toUpperCase();E.set(qe,E.has(qe)?null:$e)}),!en&&(oa.push(...d.map($e=>{const qe=pn($e.name),tt=qe?E.get(qe):void 0;return{id:crypto.randomUUID(),file:$e,matchedFloorId:tt?.id??null,error:$e.type&&!$e.type.startsWith("image/")?"文件不是图片，请移除后选择楼层图":void 0}})),Re="",Qa=!0,V())}e.querySelector("[data-batch-upload-floors]")?.addEventListener("change",r=>{const d=r.currentTarget;Qe(d.dataset.batchUploadFloors??"",Array.from(d.files??[]))});const et=e.querySelector("[data-batch-dropzone]");et&&i.scope.canEditDeployment&&l.spatial&&(et.addEventListener("dragover",r=>{r.preventDefault(),On||(On=!0,et.style.borderColor="var(--pacom-accent-solid)",et.style.background="var(--pacom-accent-soft)")}),et.addEventListener("dragleave",()=>{On=!1,et.style.borderColor="",et.style.background=""}),et.addEventListener("drop",r=>{r.preventDefault(),On=!1;const d=Array.from(r.dataTransfer?.files??[]);Qe(et.dataset.batchDropzone??"",d)})),e.querySelectorAll("[data-batch-override-floor]").forEach(r=>{r.addEventListener("change",()=>{const d=oa.find(S=>S.id===r.dataset.batchOverrideFloor);d&&(d.matchedFloorId=r.value||null,V())})}),e.querySelector("[data-cancel-batch-upload]")?.addEventListener("click",()=>{oa=[],V()}),e.querySelectorAll("[data-remove-batch-file]").forEach(r=>{r.onclick=()=>{en||(oa=oa.filter(d=>d.id!==r.dataset.removeBatchFile),V())}}),e.querySelector("[data-confirm-batch-upload]")?.addEventListener("click",async()=>{if(en||!i.scope.canEditDeployment||!t.upsertFloor)return;const r=ma(Q);if(!Zi(oa,r).ready){Re="请逐张选择不同的目标楼层，或移除不需要的文件。",V();return}const d=[...oa];en=!0,Re="",V();for(const S of d){const E=r.find($e=>$e.id===S.matchedFloorId);try{if(!i.scope.allowedFloorIds.includes(E.id))throw new Error("当前账号无法更换该楼层图纸");const $e=await Bo(S.file,1800,.84);await t.upsertFloor({id:E.id,buildingId:E.buildingId,kind:E.kind,level:E.level,name:E.name,areaSqm:E.areaSqm,expectedPlanVersion:E.plan?.planVersion??0,planImageUrl:$e}),oa=oa.filter(qe=>qe.id!==S.id),Nn.push(`${S.file.name} → ${E.name}`),Je?.floorId===E.id&&(Je=null)}catch($e){S.error=Xt($e)}}en=!1,oa.length?Re="以下文件未导入。成功文件已单独记录，重试只处理剩余文件。":(bt=`已导入 ${Nn.length} 张底图：${Nn.join("、")}。`,rt()),await Bt(),Qa||Ts()}),e.querySelectorAll("[data-apply-zone-tpl]").forEach(r=>{r.addEventListener("click",async()=>{const d=ll.find(E=>E.key===r.dataset.applyZoneTpl),S=F.floors.find(E=>E.id===r.dataset.tplFloor);if(!(!d||!S))try{for(const E of d.items)await t.upsertZone?.({floorId:S.id,name:`${S.name} ${E.suffix}`,category:E.category});bt=`已按「${d.label}」模板为 ${S.name} 创建 ${d.items.length} 个功能区。`,await Bt()}catch(E){yt(E),V()}})}),e.querySelector("[data-attach-doc]")?.addEventListener("change",async r=>{const d=r.currentTarget,S=d.dataset.attachDoc,E=d.files?.[0],$e=F.floors.find(tt=>tt.id===S);if(!S||!E||!$e||!t.attachFloorDoc)return;const qe=E.size>=1024*1024?`${(E.size/(1024*1024)).toFixed(1)} MB`:`${Math.max(1,Math.round(E.size/1024))} KB`;try{if(!E.size||E.size>4*1024*1024)throw new Error("请选择非空且不超过 4 MB 的工程资料。");hl(E.name,E.type);const tt=await cl(E);if(Mt||U!==S)return;await t.attachFloorDoc({floorId:S,name:E.name,category:Tr(E.name),boundScope:`${$e.name} ｜ 工程资料`,planVersion:$e.plan?.planVersion,updatedAt:new Date().toISOString().slice(0,10),size:qe,fileUrl:tt,mimeType:E.type||void 0}),bt=`已为 ${$e.name} 关联文档「${E.name}」。`,await It(),V()}catch(tt){yt(tt),V()}}),e.querySelectorAll("[data-doc-category]").forEach(r=>{r.addEventListener("change",async()=>{const d=r.dataset.docCategory;if(!(!d||!t.updateFloorDocCategory))try{await t.updateFloorDocCategory(d,r.value),bt=`已更新资料分类为「${r.value}」。`,await It(),V()}catch(S){yt(S),V()}})}),e.querySelectorAll("[data-del-doc]").forEach(r=>{r.addEventListener("click",()=>{const d=r.dataset.delDoc,S=ge.find(E=>E.id===d);!d||!S||(rt(),Wt={title:`移除工程资料「${S.name}」`,body:"移除后将不再在此楼层的工程资料列表中显示，确认移除吗？",confirmLabel:"确认移除",danger:!0,action:{kind:"delete_doc",docId:d}},V())})}),e.querySelectorAll("[data-preview-doc]").forEach(r=>{r.addEventListener("click",async()=>{const d=ge.find(E=>E.id===r.dataset.previewDoc);if(!d)return;const S=Oe;try{const E=await yl(t,d);if(Mt||S!==Oe||U!==d.floorId||!ge.some($e=>$e.id===d.id))return;E.type.startsWith("image/")&&!d.name.toLowerCase().endsWith(".dwg")?Ia={title:d.name,imageUrl:E.url}:($l(d.name,E.blob),bt="已下载工程附件「"+d.name+"」。")}catch(E){if(Mt||S!==Oe)return;yt(E)}V()})}),e.querySelector("[data-add-zone]")?.addEventListener("submit",async r=>{r.preventDefault();const d=r.currentTarget.dataset.addZone,S=new FormData(r.currentTarget),E=String(S.get("zoneName")??"").trim(),$e=String(S.get("zoneCat")??"office");if(E)try{await t.upsertZone?.({floorId:d,name:E,category:$e}),bt=`已添加功能区「${E}」。`,await Bt()}catch(qe){yt(qe),V()}}),e.querySelectorAll("[data-zone-list-draw]").forEach(r=>{r.addEventListener("click",()=>{const d=F.floors.find(E=>E.id===U),S=F.zones.find(E=>E.id===r.dataset.zoneListDraw&&E.floorId===U);!d||!S||!cs(d).canWrite(S.id)||(f.open(d,S),V(),e.querySelector("[data-zone-name], [data-zone-reload]")?.focus())})}),e.querySelectorAll("[data-edit-zone]").forEach(r=>{r.addEventListener("click",()=>{Jt=r.dataset.editZone??null,V()})}),e.querySelector("[data-cancel-edit-zone]")?.addEventListener("click",()=>{Jt=null,V()}),e.querySelector("[data-save-edit-zone]")?.addEventListener("submit",async r=>{r.preventDefault();const d=r.currentTarget,S=new FormData(d),E=String(S.get("zName")??"").trim(),$e=String(S.get("zCat")??"office");if(E)try{await t.upsertZone?.({id:d.dataset.saveEditZone,floorId:d.dataset.zoneFloor,name:E,category:$e,expectedRevision:F.zones.find(qe=>qe.id===d.dataset.saveEditZone)?.revision??0}),Jt=null,bt=`已更新功能区「${E}」。`,await Bt()}catch(qe){yt(qe),V()}}),e.querySelectorAll("[data-del-zone]").forEach(r=>{r.addEventListener("click",()=>{const d=r.dataset.delZone,S=F.zones.find(E=>E.id===d);S&&Us(S)})}),e.querySelectorAll("[data-open-copy-zones]").forEach(r=>{r.addEventListener("click",()=>{const d=r.dataset.openCopyZones??null;rt(),Vn=d,ka=new Set,V()})}),e.querySelectorAll("[data-copy-preset]").forEach(r=>{r.addEventListener("click",()=>{const d=r.dataset.copyPreset,S=ma(Q).filter(E=>E.id!==Vn);d==="empty"?ka=new Set(S.filter(E=>E.kind==="above"&&F.zones.filter($e=>$e.floorId===E.id).length===0).map(E=>E.id)):d==="above"?ka=new Set(S.filter(E=>E.kind==="above").map(E=>E.id)):ka.clear(),V()})}),e.querySelectorAll("[data-copy-target-floor]").forEach(r=>{r.addEventListener("change",()=>{const d=r.dataset.copyTargetFloor;d&&(r.checked?ka.add(d):ka.delete(d),V())})}),e.querySelector("[data-confirm-copy-zones]")?.addEventListener("click",async r=>{const d=r.currentTarget.dataset.confirmCopyZones,S=Array.from(ka);if(!(!d||S.length===0))try{const E=await t.copyZonesToFloors?.(d,S)??0;rt(),ka.clear(),bt=`已将当前层功能区复用至 ${S.length} 个目标楼层（共新增 ${E} 个功能区）。`,await Bt()}catch(E){yt(E),V()}}),e.querySelectorAll("[data-scrubber-floor]").forEach(r=>{r.addEventListener("click",async()=>{const d=r.dataset.scrubberFloor;d&&(fa(d),await It(),V(),e.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0}))})}),e.querySelector("[data-compact-search]")?.addEventListener("click",()=>{Et=!0,V(),e.querySelector("[data-dep-canvas-search]")?.focus()});const lt=e.querySelector("[data-dep-canvas-search]");lt?.addEventListener("focus",()=>{Et||(Et=!0,V(),e.querySelector("[data-dep-canvas-search]")?.focus())}),Ca(lt,r=>{Ut=r.currentTarget.value,Et=!0,V();const d=e.querySelector("[data-dep-canvas-search]");d&&(d.focus(),d.setSelectionRange(Ut.length,Ut.length))}),e.querySelector("[data-toggle-hud-pool]")?.addEventListener("click",()=>{Et=!Et,V()}),e.querySelector("[data-close-hud-pool]")?.addEventListener("click",()=>{Et=!1,V();const r=e.querySelector("[data-compact-search]");(r?.getClientRects().length?r:e.querySelector("[data-toggle-hud-pool]"))?.focus()}),e.querySelectorAll("[data-dev-filter]").forEach(r=>{r.addEventListener("click",()=>{Qt=r.dataset.devFilter??"all",V()})}),e.querySelectorAll("[data-brush]").forEach(r=>{r.addEventListener("click",()=>{Kt=r.dataset.brush??"device",V()})}),e.querySelectorAll("[data-dep-zoom]").forEach(r=>{r.addEventListener("click",()=>{const d=r.dataset.depZoom;d==="in"?Ht=Math.min(2.6,Number((Ht+.2).toFixed(2))):d==="out"?Ht=Math.max(.6,Number((Ht-.2).toFixed(2))):(Ht=1,da=0,St=0),$o()})});const gt=e.querySelector('[data-role="dep-stage"]');if(gt&&!Dt){let r=!1,d=0,S=0,E=0,$e=0;gt.addEventListener("pointerdown",tt=>{tt.target?.closest("button, input, select, .pacom-hud-search-wrap, .dep-canvas-mode-pill, .dep-canvas-toast")||(r=!0,d=tt.clientX,S=tt.clientY,E=da,$e=St,gt.classList.add("is-panning"),gt.setPointerCapture?.(tt.pointerId))}),gt.addEventListener("pointermove",tt=>{r&&(da=E+(tt.clientX-d),St=$e+(tt.clientY-S),$o())});const qe=()=>{r&&(r=!1,gt.classList.remove("is-panning"))};gt.addEventListener("pointerup",qe),gt.addEventListener("pointercancel",qe),gt.addEventListener("wheel",tt=>{tt.preventDefault();const ht=tt.deltaY<0?.12:-.12;Ht=Math.max(.6,Math.min(2.6,Number((Ht+ht).toFixed(2)))),$o()},{passive:!1}),gt.addEventListener("dblclick",tt=>{tt.target?.closest("button")||(Ht=1,da=0,St=0,$o())})}e.querySelectorAll("[data-drag-pin]").forEach(r=>{r.addEventListener("pointerdown",d=>{if(d.button!==0||Dt||Kt!=="device"||!i.scope.canEditDeployment)return;const S=e.querySelector('[data-role="deploy-plan"]');if(!S)return;const E=r.dataset.dragPin,$e=r.style.left,qe=r.style.top,tt=d.clientX,ht=d.clientY;let At=!1,_t=.5,jt=.5;const ea=ia=>{const ln=Math.hypot(ia.clientX-tt,ia.clientY-ht);if(!At&&ln<5)return;At=!0,r.classList.add("is-dragging");const In=S.getBoundingClientRect();_t=Math.max(.02,Math.min(.98,(ia.clientX-In.left)/In.width)),jt=Math.max(.02,Math.min(.98,(ia.clientY-In.top)/In.height)),r.style.left=`${(_t*100).toFixed(2)}%`,r.style.top=`${(jt*100).toFixed(2)}%`},sa=()=>{mo=void 0,window.removeEventListener("pointermove",ea),window.removeEventListener("pointerup",Ks),window.removeEventListener("pointercancel",ja),r.classList.remove("is-dragging")},ja=()=>{sa(),r.style.left=$e,r.style.top=qe};mo=ja;const Ks=async()=>{if(sa(),Mt||!At)return;Ne=!0,window.setTimeout(()=>{Ne=!1},120);const ia=ae.find(ln=>ln.id===E);if(ia){if(ia.planPoint&&Math.abs(ia.planPoint.x-_t)<.001&&Math.abs(ia.planPoint.y-jt)<.001){r.style.left=$e,r.style.top=qe;return}try{const ln=F.floors.find(In=>In.id===U)?.plan?.planVersion??1;await t.updateDevicePlanPoint({deviceId:ia.id,floorId:U,planVersion:ln,x:_t,y:jt,expectedVersion:ia.version}),Pt(`已拖拽微调「${ia.name}」坐标（硬件绑定与物理复核保持不变）。`),await It(),V()}catch(ln){r.style.left=$e,r.style.top=qe,yt(ln),V()}}};window.addEventListener("pointermove",ea),window.addEventListener("pointerup",Ks),window.addEventListener("pointercancel",ja)})}),Ca(e.querySelector("[data-list-search]"),r=>{wa=r.currentTarget.value,V();const d=e.querySelector("[data-list-search]");d&&(d.focus(),d.setSelectionRange(wa.length,wa.length))}),e.querySelector("[data-list-filter]")?.addEventListener("change",r=>{Z=r.currentTarget.value??"all",V()}),e.querySelector("[data-list-cat-filter]")?.addEventListener("change",r=>{se=r.currentTarget.value??"all",V()}),e.querySelector("[data-clear-list-filter]")?.addEventListener("click",()=>{wa="",Z="all",se="all",V()}),e.querySelectorAll("[data-refresh-dep]").forEach(r=>{r.addEventListener("click",async()=>{await Bt(),e.querySelector("[data-refresh-dep]")?.focus({preventScroll:!0})})}),e.querySelector("[data-create-dev]")?.addEventListener("submit",async r=>{if(r.preventDefault(),!t.createDeploymentDevice)return;const d=new FormData(r.currentTarget),S=String(d.get("devName")??"").trim(),E=String(d.get("devPreset")??"sensor"),$e=String(d.get("devZone")??"")||null,qe=Ls.find(tt=>tt.key===E)??Ls[0];if(!(!S||!U))try{const tt=await t.createDeploymentDevice({projectId:A,buildingId:Q,floorId:U,logicalZoneId:$e,name:S,category:qe.category,defaultProxy:qe.defaultProxy,defaultRelay:qe.defaultRelay});rt(),ct=tt.id,wt=!0,Vt="binding",Yt=!1;const ht=!!F.floors.find(At=>At.id===U)?.plan;Dt=m==="device_marking"&&ht,!ht&&m==="device_marking"&&(Et=!0),Pt(Dt?`已新增「${S}」（待入网 ｜ 未标记），请点击平面图落点。`:`已新增「${S}」（待入网 ｜ 未标记，${qe.hint}）。`),await It(),aa(ae.find(At=>At.id===tt.id)),V()}catch(tt){Re=Xt(tt),V()}}),e.querySelectorAll("[data-pick-dev]").forEach(r=>{r.addEventListener("click",d=>{if(d.stopPropagation(),Ne)return;ct=r.dataset.pickDev??null,wt=!0,Vt="binding",Yt=!1;const S=ae.find(E=>E.id===ct);aa(S),V()})}),e.querySelectorAll("[data-open-dev-drawer]").forEach(r=>{r.addEventListener("click",d=>{if(d.target?.closest("button"))return;ct=r.dataset.openDevDrawer??null,wt=!0,Vt="binding",Yt=!1;const S=ae.find(E=>E.id===ct);aa(S),V()})}),e.querySelectorAll("[data-open-dev-params]").forEach(r=>{r.addEventListener("click",d=>{d.stopPropagation(),ps="more",ct=r.dataset.openDevParams??null,wt=!0,Vt="params",Yt=!1;const S=ae.find(E=>E.id===ct);aa(S),V()})}),e.querySelectorAll("[data-quick-verify-dev]").forEach(r=>{r.addEventListener("click",async d=>{d.stopPropagation();const S=ae.find(E=>E.id===r.dataset.quickVerifyDev);if(!(!S||!S.hardwareBinding))try{await t.updateDeviceHardwareBinding({deviceId:S.id,gatewayId:S.hardwareBinding.gatewayId,protocol:S.hardwareBinding.protocol,networkAddress:S.hardwareBinding.networkAddress,portOrChannel:S.hardwareBinding.portOrChannel,modbusUnitId:S.hardwareBinding.modbusUnitId,physicalInstalled:!0,expectedVersion:S.version}),bt=`已完成「${S.name}」现场物理安装一键复核。`,await It(),ct===S.id&&aa(ae.find(E=>E.id===S.id)),V()}catch(E){yt(E),V()}})}),e.querySelectorAll("[data-toggle-edit-dev-meta]").forEach(r=>{r.addEventListener("click",()=>{Yt=!Yt,V()})}),e.querySelector("[data-save-dev-meta]")?.addEventListener("submit",async r=>{if(r.preventDefault(),!t.updateDeploymentDevice)return;const d=r.currentTarget,S=d.dataset.saveDevMeta,E=new FormData(d),$e=String(E.get("editDevName")??"").trim(),qe=String(E.get("editDevZone")??"")||null;if($e)try{await t.updateDeploymentDevice(S,{name:$e,logicalZoneId:qe}),Yt=!1,bt=`已更新设备基础信息「${$e}」。`,await It(),V()}catch(tt){yt(tt),V()}}),e.querySelector("[data-del-dev]")?.addEventListener("click",r=>{const d=r.currentTarget.dataset.delDev,S=ae.find(E=>E.id===d);!d||!S||(rt(),Wt={title:`删除设备「${S.name}」`,body:"将同步移除该设备的平面坐标、硬件绑定、关联灯点及分组成员引用，此操作不可撤销。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_device",deviceId:d}},V())}),e.querySelector("[data-open-plan-swap-review]")?.addEventListener("click",r=>{const d=r.currentTarget.dataset.openPlanSwapReview??U;rt(),vo=d,V()}),e.querySelector("[data-clear-plan-alert]")?.addEventListener("click",async r=>{const d=r.currentTarget.dataset.clearPlanAlert;if(!(!d||!t.clearPlanChangeAlert))try{const S=Ye[d];if(!S||d!==U)return;await t.clearPlanChangeAlert(d,{expectedPlanVersion:S.currentVersion,devices:ae.filter(E=>E.floorId===d&&E.planPoint).map(E=>({deviceId:E.id,version:E.version})),lightMarkers:Me.filter(E=>E.floorId===d).map(({id:E,x:$e,y:qe})=>({id:E,x:$e,y:qe}))}),await It(),delete Ye[d],rt(),Pt("已确认换图后的设备点位无误，请前往「交付验收」重新执行全层自检后方可冻结新版本。"),V()}catch(S){yt(S),V()}}),e.querySelectorAll("[data-drawer-tab]").forEach(r=>{r.addEventListener("click",()=>{Vt=r.dataset.drawerTab??"binding",V()})}),e.querySelector("[data-close-sel]")?.addEventListener("click",Gs),e.querySelectorAll("[data-toggle-place]").forEach(r=>{r.addEventListener("click",()=>{m!=="device_marking"?(m="device_marking",Dt=!0):Dt=!Dt,V()})}),e.querySelectorAll("[data-binding-field]").forEach(r=>{const d=()=>{const S=ae.find($e=>$e.id===ct);if(!S||((!Ct||Ct.deviceId!==S.id)&&aa(S),!Ct))return;const E=r.dataset.bindingField;if(E==="protocol"?Ct.protocol=r.value:E==="gatewayId"?Ct.gatewayId=r.value:E==="networkAddress"?Ct.networkAddress=r.value:E==="portOrChannel"?Ct.portOrChannel=r.value:E==="modbusUnitId"&&(Ct.modbusUnitId=r.value),E==="protocol"){const $e=e.querySelector("[data-modbus-unit]");$e&&($e.hidden=!r.value.startsWith("modbus_"))}na.set(S.id,{draft:{...Ct},version:na.get(S.id)?.version??S.version})};r.addEventListener("input",d),r.addEventListener("change",d)}),e.querySelector("[data-toggle-phys]")?.addEventListener("click",()=>{const r=ae.find(d=>d.id===ct);r&&((!Ct||Ct.deviceId!==r.id)&&aa(r),Ct&&(Ct.physicalInstalled=!Ct.physicalInstalled,na.set(r.id,{draft:{...Ct},version:na.get(r.id)?.version??r.version})),V())}),e.querySelectorAll("[data-ping-dev]").forEach(r=>{r.addEventListener("click",d=>{d.stopPropagation();const S=ae.find(E=>E.id===r.dataset.pingDev);S&&xn("identify",S.id,[S.id],S.floorId)})}),e.querySelector("[data-add-light-marker]")?.addEventListener("click",async r=>{if(!t.addLightMarker)return;const d=r.currentTarget.dataset.addLightMarker,S=Me.filter(E=>E.deviceId===d).length+1;try{await t.addLightMarker({deviceId:d,floorId:U,channel:`回路 ${S}`,label:`照明点位 ${S}`,x:Math.min(.86,.35+S*.1),y:.42}),Kt="light_marker",Pt(`已新增「回路 ${S}」可视化灯点。`),await It(),V()}catch(E){yt(E),V()}}),e.querySelectorAll("[data-del-light-marker]").forEach(r=>{r.addEventListener("click",async()=>{if(!t.deleteLightMarker)return;const d=r.dataset.delLightMarker;if(d)try{await t.deleteLightMarker(d),await It(),V()}catch(S){yt(S),V()}})}),e.querySelectorAll("[data-toggle-mesh-role]").forEach(r=>{r.addEventListener("click",async()=>{if(!t.updateMeshRole)return;const d=r.dataset.meshDev,S=r.dataset.toggleMeshRole,E=xe[d]??{proxy:!1,relay:!1,meshUuid:rl(U)};try{await t.updateMeshRole(d,U,{[S]:!E[S]}),Je?.floorId===U&&(Je=null),Pt(`已更新节点 ${S.toUpperCase()} 状态，请前往「设备网络」重新同步边缘。`),await It(),V()}catch($e){yt($e),V()}})}),e.querySelector('[data-role="deploy-plan"]')?.addEventListener("click",async r=>{if(Ne)return;const d=ae.find(qe=>qe.id===ct),S=r.currentTarget.getBoundingClientRect(),E=Math.max(.02,Math.min(.98,(r.clientX-S.left)/S.width)),$e=Math.max(.02,Math.min(.98,(r.clientY-S.top)/S.height));if(Dt&&d){try{const qe=F.floors.find(tt=>tt.id===U)?.plan?.planVersion??1;await t.updateDevicePlanPoint({deviceId:d.id,floorId:U,planVersion:qe,x:E,y:$e,expectedVersion:d.version}),Dt=!1,Pt(`已更新「${d.name}」图上坐标（硬件绑定与物理复核保持不变）。`),await It(),V()}catch(qe){yt(qe),V()}return}if(Kt==="light_marker"&&d?.category==="lighting"&&i.scope.canEditDeployment&&t.addLightMarker){const qe=Me.filter(tt=>tt.deviceId===d.id).length+1;try{await t.addLightMarker({deviceId:d.id,floorId:U,channel:`回路 ${qe}`,label:`灯点 ${qe}`,x:Number(E.toFixed(4)),y:Number($e.toFixed(4))}),Pt(`已为「${d.name}」布置「回路 ${qe}」可视化灯点。`),await It(),V()}catch(tt){yt(tt),V()}}}),e.querySelector("[data-discard-binding]")?.addEventListener("click",async()=>{const r=ct;r&&(na.delete(r),await It(),aa(ae.find(d=>d.id===r)),V(),e.querySelector('[data-binding-field="networkAddress"]')?.focus())}),e.querySelector('[data-role="binding-form"]')?.addEventListener("submit",async r=>{r.preventDefault();const d=ae.find(tt=>tt.id===ct);if(!d)return;const S=new FormData(r.currentTarget),E=String(S.get("gatewayId")??"").trim(),$e=String(S.get("networkAddress")??"").trim(),qe=String(S.get("portOrChannel")??"").trim();if(d.category!=="gateway"&&!E){Zt="请先为本层登记并选择所属上游网关，再保存硬件绑定。",V();return}if(!$e){Zt="请填写设备网络地址或通信主题后再保存硬件绑定。",V();return}try{await t.updateDeviceHardwareBinding({deviceId:d.id,gatewayId:d.category==="gateway"?d.id:E,protocol:String(S.get("protocol")),networkAddress:$e,portOrChannel:qe,modbusUnitId:String(S.get("protocol")).startsWith("modbus_")&&S.get("modbusUnitId")?Number(S.get("modbusUnitId")):void 0,physicalInstalled:Ct?.deviceId===d.id?Ct.physicalInstalled:d.physicalInstalled,expectedVersion:na.get(d.id)?.version??d.version}),na.delete(d.id),Zt="",Je?.floorId===U&&(Je=null),Pt(`已保存「${d.name}」硬件绑定与物理复核状态。`),await It(),ct===d.id&&aa(ae.find(tt=>tt.id===d.id)),V()}catch(tt){yt(tt),V()}}),e.querySelector("[data-retry-device-params]")?.addEventListener("click",async()=>{await It(),V()});const $t=e.querySelector("[data-save-dev-params]");if($t){const r=$t.dataset.saveDevParams,d=ae.find($e=>$e.id===r),S=X.get(r),E=$t.querySelector("[type=submit]");if(d&&S?.state==="loaded"&&i.scope.canEditDeployment&&t.saveDeviceParams){const $e=t.saveDeviceParams.bind(t);$t.addEventListener("input",()=>{E.disabled=Te.has(r)||!Si($t,d,S.values)}),$t.addEventListener("submit",async qe=>{qe.preventDefault();const tt=Si($t,d,S.values);if(!(!tt||Te.has(r)||!i.scope.canEditDeployment||U!==d.floorId||X.get(r)!==S)){E.disabled=!0,Te.add(r);try{if(await $e(r,d.floorId,tt,S.signature),Mt||U!==d.floorId)return;Je?.floorId===d.floorId&&(Je=null),Pt("已保存设备自治参数，请重新同步边缘配置并执行全层自检。"),await It()}catch(ht){!Mt&&U===d.floorId&&(X.set(r,{state:"error",message:"参数未确认保存，请重新读取。"+Xt(ht)}),yt(ht))}finally{Te.delete(r),!Mt&&U===d.floorId&&V()}}})}}e.querySelector("[data-ftt-test]")?.addEventListener("click",()=>{const r=ae.find(d=>d.id===ct);r&&Rs(r)}),e.querySelectorAll("[data-ftt-dev]").forEach(r=>{r.addEventListener("click",d=>{d.stopPropagation();const S=ae.find(E=>E.id===r.dataset.fttDev);S&&Rs(S)})}),e.querySelectorAll("[data-batch-ftt]").forEach(r=>{r.addEventListener("click",()=>void Ps(U))}),e.querySelectorAll("[data-floor-ftt]").forEach(r=>{r.addEventListener("click",()=>{const d=r.dataset.floorFtt;d&&Ps(d)})}),e.querySelector("[data-dismiss-ftt]")?.addEventListener("click",()=>{Je=null,V()}),e.querySelectorAll("[data-export-inv]").forEach(r=>{r.addEventListener("click",()=>Fl())}),e.querySelector("[data-group-select-ls]")?.addEventListener("click",()=>{if(!Rt)return;const r=ae.filter(S=>Ga(S)&&(S.category==="lighting"||S.category==="sensor")).map(S=>S.id),d=new Set([...Rt.draftMemberIds,...r]);Rt.draftMemberIds=Array.from(d),Re="",V()}),e.querySelector("[data-save-group]")?.addEventListener("submit",async r=>{if(r.preventDefault(),!t.upsertDeviceGroup)return;const d=r.currentTarget,S=d.dataset.saveGroup||void 0,E=new FormData(d),$e=String(E.get("gName")??"").trim(),qe=E.get("gTrack")??"mesh_auto",tt=String(E.get("gType")??"灯光联动组"),ht=Array.from(new Set(E.getAll("gMemberIds").map(_t=>String(_t)).filter(Boolean)));if(!$e)return;const At=ht.map(_t=>ae.find(jt=>jt.id===_t)).filter(_t=>!!(_t&&_t.category!=="gateway"));if(qe==="mesh_auto"&&tt.includes("灯")&&!At.some(_t=>_t.category==="lighting")){Re="端侧灯光联动组至少需勾选 1 台照明执行设备（驱动器 / 开关面板），不可创建仅含网关或传感器的空壳组；可点击上方「一键勾选本层照明与传感」。",V();return}if(At.length===0){Re="请至少选择 1 台受控末端或传感器设备，不可创建空壳分组。",V();return}try{await t.upsertDeviceGroup({id:S,track:qe,groupType:tt,name:$e,floorId:U,includesAdapter:qe==="mesh_auto",deviceIds:ht}),rt(),Pt(`${S?"已更新":"已新建"}${qe==="mesh_auto"?"端侧蓝牙 Mesh 自治组":"云端业务分组"}「${$e}」（${ht.length} 台成员）。`),await It(),V()}catch(_t){Re=Xt(_t),V()}}),e.querySelectorAll("[data-del-group]").forEach(r=>{r.addEventListener("click",()=>{const d=r.dataset.delGroup,S=J.find(E=>E.id===d);!d||!S||(rt(),Wt={title:`删除设备分组「${S.name}」`,body:"删除分组不会移除成员设备，但会解除该群组的批量联动配置。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_group",groupId:d}},V())})}),e.querySelectorAll("[data-test-group]").forEach(r=>{r.addEventListener("click",()=>{const d=J.find(E=>E.id===r.dataset.testGroup);if(!d)return;const S=ae.filter(E=>d.deviceIds.includes(E.id)&&E.category!=="gateway");S.length&&xn("group_test",d.id,S.map(E=>E.id),U)})}),e.querySelector("[data-run-mesh-check]")?.addEventListener("click",()=>_l()),e.querySelector("[data-clear-mesh-findings]")?.addEventListener("click",()=>{M=[],V()}),e.querySelector("[data-sync-edge]")?.addEventListener("click",async()=>{if(!t.syncEdgeGateway||!U){yt("当前未选中可同步的楼层或后端同步接口未就绪。"),V();return}const r=U;if(!i.scope.canEditDeployment||!Ba(F,i.scope,r)||ve.has(r))return;const d=B[r]??R;ve.add(r),V();try{const S=await t.syncEdgeGateway(r);if(Mt)return;B[r]=S;const E=d.dirty||S.version!==d.version;E&&(delete ne[r],Je?.floorId===r&&(Je=null)),U===r&&(R=S,m==="device_network"&&Pt(E?`已同步边缘基线 v${S.version}，请重新执行全层自检。`:`本层已是最新边缘基线 v${S.version}。`))}catch(S){!Mt&&U===r&&yt(S,{label:"前往设备标记绑定网关 →",nav:"device_marking"})}finally{ve.delete(r),!Mt&&U===r&&V()}}),e.querySelectorAll("[data-topo-mode]").forEach(r=>{r.addEventListener("click",()=>{w=r.dataset.topoMode??"mesh",V()})}),e.querySelectorAll("[data-inventory-view]").forEach(r=>{r.onclick=()=>{pa=r.dataset.inventoryView==="topology"?"topology":"list",V(),e.querySelector(`[data-inventory-view="${pa}"]`)?.focus()}});const Ze=e.querySelector("[data-group-search]");Ca(Ze,r=>{Xa=r.currentTarget.value,V(),e.querySelector("[data-group-search]")?.focus()}),e.querySelectorAll("[data-select-group]").forEach(r=>{r.onclick=()=>{Ma=r.dataset.selectGroup??null,V(),e.querySelector(`[data-select-group="${CSS.escape(Ma??"")}"]`)?.focus()}}),e.querySelectorAll("[data-view-binding]").forEach(r=>{r.onclick=()=>{ps="binding",ct=r.dataset.viewBinding??null,wt=!0,Vt="binding",aa(ae.find(d=>d.id===ct)),V()}});async function at(r,d){const S=[...fe.values()].flat().find(qe=>qe.id===r);if(!S||!i.scope.allowedFloorIds.includes(S.floorId))return;const E=c,$e=m;m=d,fa(S.floorId),await It(),!(U!==S.floorId||!ae.some(qe=>qe.id===r))&&(ct=r,wt=!0,Vt="binding",je={nav:$e,label:Yn[$e].title,scope:E,deviceId:r},aa(S),V(),e.querySelector('[data-drawer-tab="binding"]')?.focus({preventScroll:!0}))}e.querySelectorAll("[data-open-scoped-device]").forEach(r=>{r.onclick=()=>{at(r.dataset.openScopedDevice,"device_list")}}),e.querySelectorAll("[data-topo-jump]").forEach(r=>{r.addEventListener("click",()=>{if(c.level!=="floor"){at(r.dataset.topoJump,"device_marking");return}ct=r.dataset.topoJump??null,wt=!0,Vt="binding",Yt=!1,je={nav:m,label:Yn[m].title},m="device_marking";const d=ae.find(S=>S.id===ct);aa(d),V()})}),e.querySelector("[data-retry-connections]")?.addEventListener("click",async r=>{r.currentTarget.disabled=!0,await nn(),V(),(e.querySelector("[data-retry-connections]")??e.querySelector("[data-conn-status-filter]"))?.focus()}),e.querySelector("[data-inspect-connection]")?.addEventListener("click",r=>{de=r.currentTarget.dataset.inspectConnection??null,T="attention",j="",V(),de&&e.querySelector(`[data-select-topo-conn="${CSS.escape(de)}"],[data-expand-conn="${CSS.escape(de)}"]`)?.focus()}),e.querySelector("[data-toggle-conn-more]")?.addEventListener("click",r=>{r.stopPropagation(),Ce=!Ce,Ee=null,V()}),e.querySelectorAll("[data-toggle-conn-row-menu]").forEach(r=>{r.addEventListener("click",d=>{d.stopPropagation();const S=r.dataset.toggleConnRowMenu??null;Ee=Ee===S?null:S,Ce=!1,V()})}),e.querySelectorAll("[data-select-topo-conn]").forEach(r=>{r.addEventListener("click",()=>{de=r.dataset.selectTopoConn??null,V()})}),e.querySelectorAll("[data-conn-jump-dev]").forEach(r=>{r.addEventListener("click",async()=>{const d=r.dataset.connJumpDev??null,S=r.dataset.connJumpFloor??"",E=c;S&&fa(S),ct=d,wt=!0,Vt="binding",je={nav:"connections",label:"系统接入",scope:E},m="device_list",await It(),aa(ae.find($e=>$e.id===d)),V()})}),e.querySelector("[data-req-restart-edge]")?.addEventListener("click",()=>{Ce=!1,rt(),Wt={title:"确认重启边缘服务",body:"重启将导致当前项目边缘网关通信短暂中断约 5 秒，正在进行的实时采集将自动重连。确认执行重启吗？",confirmLabel:"确认重启",danger:!0,action:{kind:"restart_edge",projectId:A}},V()}),e.querySelectorAll("[data-conn-view]").forEach(r=>{r.addEventListener("click",()=>{x=r.dataset.connView??"list",V()})}),Ca(e.querySelector("[data-conn-search]"),r=>{j=r.currentTarget.value,V();const d=e.querySelector("[data-conn-search]");d&&(d.focus(),d.setSelectionRange(j.length,j.length))}),e.querySelector("[data-conn-status-filter]")?.addEventListener("change",r=>{T=r.currentTarget.value??"all",V()}),e.querySelector("[data-conn-project]")?.addEventListener("change",r=>{const d=r.currentTarget.value,S=e.querySelector("[data-save-conn]"),E=new FormData(S);yn={projectId:d,buildingId:"",floorId:"",name:String(E.get("cName")??""),protocol:String(E.get("cProto")??"bacnet_ip"),endpoint:String(E.get("cEndpoint")??"")},V(),e.querySelector("[data-conn-project]")?.focus()}),e.querySelector("[data-conn-bld-select]")?.addEventListener("change",r=>{const d=r.currentTarget.value,S=e.querySelector('[data-save-conn] select[name="cFloor"]');if(!S)return;if(!d){S.disabled=!0,S.innerHTML='<option value="">全项目不限楼层</option>';return}S.disabled=!1;const E=ma(d);S.innerHTML=`<option value="">整栋 / 不限楼层</option>${E.map($e=>`<option value="${a($e.id)}">${a($e.name)}</option>`).join("")}`}),e.querySelector("[data-save-conn]")?.addEventListener("submit",async r=>{if(r.preventDefault(),!t.upsertConnection)return;const d=r.currentTarget,S=d.dataset.saveConn||void 0,E=new FormData(d),$e=String(E.get("cName")??"").trim(),qe=String(E.get("cProto")??"bacnet_ip"),tt=String(E.get("cEndpoint")??"").trim(),ht=String(E.get("cBuilding")??"").trim(),At=String(E.get("cFloor")??"").trim(),_t=he.find(jt=>jt.id===S)?.projectId??String(E.get("cProject")??yn?.projectId??"");if(yn={projectId:_t,name:$e,buildingId:ht,floorId:At,protocol:qe,endpoint:tt},!$e||!tt||!F.projects.some(jt=>jt.id===_t)||ht&&!F.buildings.some(jt=>jt.id===ht&&jt.projectId===_t)||At&&!F.floors.some(jt=>jt.id===At&&jt.buildingId===ht)){Re="请选择有效的项目和服务范围。",V();return}try{const jt=await t.upsertConnection({id:S,projectId:_t,buildingId:ht,floorId:At,name:$e,protocol:qe,endpoint:tt});rt(),Zt="";const ea=qn([jt],c,i.scope).length>0;if(bt=`已保存通道「${$e}」。${To[jt.status]?.label??""}`,ea)j="",T="all",de=jt.id;else{const sa=[F.projects.find(ja=>ja.id===jt.projectId)?.name,F.buildings.find(ja=>ja.id===jt.buildingId)?.name,F.floors.find(ja=>ja.id===jt.floorId)?.name].filter(Boolean).join(" / ");bt+=` · 归属 ${sa}，超出当前查看范围。`}await nn(),V(),ea&&e.querySelector(`[data-expand-conn="${CSS.escape(jt.id)}"],[data-select-topo-conn="${CSS.escape(jt.id)}"]`)?.focus()}catch(jt){Re=Xt(jt),V(),e.querySelector('[data-save-conn] input[name="cEndpoint"]')?.focus()}}),e.querySelectorAll("[data-del-conn]").forEach(r=>{r.addEventListener("click",()=>{const d=r.dataset.delConn,S=he.find(E=>E.id===d);!d||!S||(rt(),Ee=null,Wt={title:`删除接入通道「${S.name}」`,body:`删除后将停止对端点 ${S.endpoint} 的数据采集与控制下发，此操作不可撤销。确认删除吗？`,confirmLabel:"确认删除",danger:!0,action:{kind:"delete_connection",connectionId:d}},V())})}),e.querySelectorAll("[data-expand-conn]").forEach(r=>{r.addEventListener("click",()=>{const d=r.dataset.expandConn??null;de=de===d?null:d,V()})}),e.querySelectorAll("[data-ping-conn]").forEach(r=>{r.addEventListener("click",()=>{const d=he.find(S=>S.id===r.dataset.pingConn);d&&xn("connection_probe",d.id,[],d.floorId||void 0)})}),e.querySelectorAll("[data-copy-endpoint]").forEach(r=>{r.addEventListener("click",async()=>{const d=r.dataset.endpointVal??"",S=r.dataset.copyEndpoint??null;Ee=null;try{await navigator.clipboard.writeText(d),De=S,bt=`已复制接入端点：${d}`,V(),window.setTimeout(()=>{De=null,V()},1600)}catch{}})}),e.querySelectorAll("[data-acc-filter]").forEach(r=>{r.addEventListener("click",()=>{_e=r.dataset.accFilter??"all",V()})}),e.querySelectorAll("[data-toggle-defer-floor]").forEach(r=>{r.addEventListener("click",async()=>{const d=r.dataset.toggleDeferFloor,S=r.dataset.deferNext==="1";if(!(!d||!t.toggleFloorDeferred||!i.scope.canEditDeployment||!Ba(F,i.scope,d)||Ke.has(d))){Ke.add(d);try{const E=await t.toggleFloorDeferred(d,S);if(Mt)return;if(E.includes(d)!==S)throw new Error("本期范围未确认，请重新读取。");if(S?Be.add(d):Be.delete(d),delete ue[d],await va(),Mt)return;const $e=F.floors.find(qe=>qe.id===d)?.name??d;bt=S?`已将「${$e}」标为本期不纳入（预留），不再计入缺项与同步分母。`:`已将「${$e}」恢复纳入本期交付范围。`,V()}catch(E){yt(E),V()}finally{Ke.delete(d)}}})});async function Pe(r){const d={batch:r,meta:null};Lt=d,V();try{if(!Ba(F,i.scope,r.floorId))throw new Error("完整交付证据需要整层查看权限。");if(!t.getDeliverySnapshotMeta)throw new Error("交付证据接口尚未接入");const S=await t.getDeliverySnapshotMeta(r.id);if(S&&(S.batchId!==r.id||S.floorId!==r.floorId))throw new Error("返回的证据与当前批次或楼层不匹配");d.meta=S??{batchId:r.id,floorId:r.floorId,floorName:F.floors.find(E=>E.id===r.floorId)?.name??r.floorId,snapshotSource:"legacy_missing",planVersion:0,edgeSyncVersion:0,configSignature:"",fttPassedAt:null,devices:[]}}catch(S){d.error="交付证据读取失败。"+Xt(S)}!Mt&&Lt===d&&V()}e.querySelectorAll("[data-open-snapshot]").forEach(r=>{r.onclick=()=>{const d=G.find(S=>S.id===r.dataset.openSnapshot&&i.scope.allowedFloorIds.includes(S.floorId));d&&(rt(),Pe(d))}}),e.querySelector("[data-retry-snapshot]")?.addEventListener("click",()=>{Lt&&Pe(Lt.batch)}),e.querySelector("[data-sign-off-delivery]")?.addEventListener("submit",async r=>{if(r.preventDefault(),!t.signOffDeliveryBatch||!i.scope.canReceiveDelivery)return;const d=r.currentTarget,S=d.dataset.signOffDelivery,E=new FormData(d),$e=String(E.get("signRecipient")??"").trim(),qe=String(E.get("signNote")??"").trim();if(!$e){Re="请填写接收方签收人姓名与部门后再确认签收。",V();return}if($n.has(S))return;const tt=Lt;$n.add(S);try{const ht=Lt?.meta;if(!ht||ht.batchId!==S||!ht.configSignature||!Lt||!Wa(ga(),Lt.batch,ht).canSignOff)throw new Error("签收证据或授权已变化，请重新核对当前基线");const At=await t.signOffDeliveryBatch(S,$e,qe,ht.configSignature);if(At.id!==S||At.floorId!==ht.floorId||At.versionTag!==tt?.batch.versionTag||At.status!=="delivered")throw new Error("尚未收到当前批次的签收确认。");if(await va(),Mt||Lt!==tt)return;Re="",Pt(`交付基线 ${At.versionTag} 已由「${$e}」正式签收交付（状态：已交付）。`),await Pe(At)}catch(ht){!Mt&&Lt===tt&&(Re=Xt(ht),V())}finally{$n.delete(S)}}),e.querySelector("[data-open-reject-form]")?.addEventListener("click",()=>{wn=!wn,Re="",V(),wn&&e.querySelector("[data-reject-reason-input]")?.focus()}),e.querySelector("[data-cancel-reject-form]")?.addEventListener("click",()=>{wn=!1,Zn="",Re="",V()}),e.querySelector("[data-reject-reason-input]")?.addEventListener("input",r=>{Zn=r.currentTarget.value}),e.querySelector("[data-confirm-reject-delivery]")?.addEventListener("submit",async r=>{if(r.preventDefault(),!t.rejectDeliveryBatch||!i.scope.canReceiveDelivery)return;const d=r.currentTarget,S=d.dataset.confirmRejectDelivery,E=String(new FormData(d).get("rejectReason")??"").trim();if(Zn=E,!E){Re="请填写具体退回整改原因后再确认退回。",V(),e.querySelector("[data-reject-reason-input]")?.focus();return}if($n.has(S))return;const $e=Lt;$n.add(S);try{if(!Lt?.meta||!Wa(ga(),Lt.batch,Lt.meta).canSignOff||Lt.batch.id!==S||Lt.batch.status!=="frozen")throw new Error("交付批次状态已变化，请重新打开快照后再退回");if(d.inert)return;d.inert=!0;const qe=Lt.batch,tt=Lt.meta?.configSignature;if(!tt)throw new Error("缺少冻结版本，请刷新交付记录。");const ht=await t.rejectDeliveryBatch(S,E,tt);if(ht.id!==qe.id||ht.floorId!==qe.floorId||ht.projectId!==qe.projectId||ht.versionTag!==qe.versionTag||ht.status!=="draft")throw new Error("未收到当前批次的退回状态。");if(await va(),Mt||Lt!==$e)return;rt(),Pt(`基线 ${ht.versionTag} 已退回整改（原因：${E}）。`),V()}catch(qe){!Mt&&Lt===$e&&(Re=Xt(qe),V())}finally{$n.delete(S)}}),e.querySelector("[data-export-snapshot]")?.addEventListener("click",()=>{Lt?.meta&&zl(Lt.batch,Lt.meta)}),e.querySelectorAll("[data-progress-view]").forEach(r=>r.onclick=()=>{ze=r.dataset.progressView==="history"?"history":"checks",V(),e.querySelector(`[data-progress-view="${ze}"]`)?.focus({preventScroll:!0})}),e.querySelectorAll("[data-matrix-nav]").forEach(r=>{r.addEventListener("click",async()=>{const d=r.dataset.matrixFloor,S=r.dataset.matrixNav??"device_marking",E=r.dataset.matrixOffline==="1",$e=c;rt(),m=S,d&&fa(d),je={nav:"acceptance",label:"配置进度",scope:$e,deviceId:r.dataset.matrixDevice,floorId:d},ct=r.dataset.matrixDevice||null,wt=!!ct,ct&&(Vt="binding"),S==="project_config"&&(k=d?"floor":"overview"),S==="device_list"&&E&&(Z="offline"),await It(),V()})});const pt=e.querySelector("[data-confirm-freeze]");pt?.querySelector("[name=freezeNote]")?.addEventListener("input",r=>{as=r.currentTarget.value});async function qt(r){const d=pt?.dataset.confirmFreeze;if(!pt||!d||!i.scope.canEditDeployment||!Ba(F,i.scope,d)||fo.has(d))return;const S=ts,E=()=>!Mt&&S===ts&&tn&&d===Wn,$e=String(new FormData(pt).get("freezeNote")??"").trim();fo.add(d),pt.querySelectorAll("[type=submit],[data-submit-stage-snapshot]").forEach(qe=>{qe.disabled=!0});try{let qe;if(r){if(!t.saveDeliveryStageSnapshot)throw new Error("阶段留档服务不可用。");qe=await t.saveDeliveryStageSnapshot(d,$e||"阶段性施工留档")}else{const tt=ue[d];if(!tt||!zn(ga(),d).readyForFormalFreeze)throw new Error("当前楼层的版本或验收条件已变化，请重新核对。");qe=await t.freezeDeliveryBatch(d,$e||"全层自检通过，正式交付冻结",tt)}if(Mt)return;E()&&(rt(),Pt(r?`已保存阶段留档 ${qe.versionTag}（已核验 ${qe.verifiedCount}/${qe.deviceCount} 台，状态：阶段留档）。`:`已生成正式交付冻结基线 ${qe.versionTag}（核验 ${qe.verifiedCount}/${qe.deviceCount}），可在下方记录中执行「去签收」。`)),m==="acceptance"&&!tn&&await va()}catch(qe){E()&&(Re=Xt(qe))}finally{fo.delete(d),!Mt&&(!tn||Wn===d)&&V()}}pt?.querySelector("[data-submit-stage-snapshot]")?.addEventListener("click",()=>{qt(!0)}),pt?.addEventListener("submit",r=>{r.preventDefault(),qt(!1)})}return Se?await ho(Se):await Bt(),document.addEventListener("keydown",ls),document.addEventListener("click",yo),$&&(Zt="该楼层不存在或当前账户无法访问。请从项目配置选择可访问的楼宇。",V()),()=>{Mt=!0,Oe+=1,bo+=1,ss+=1,document.removeEventListener("keydown",ls),document.removeEventListener("click",yo),kt=hs(),ua?.abort(),mo?.(),wo?.(),v.destroy()}}const Ei="pacom.web.home.list-width",Li=400,Ln=320,$c=12;function wc(){let e=Li;try{const n=Gt.persistent.getItem(Ei),o=Number(n);Number.isFinite(o)&&o>=Ln&&(e=o)}catch{}let t;return{disconnect(){t?.disconnect()},bind(n){t?.disconnect();const o=n.querySelector(".pacom-home-split"),s=o?.querySelector('[role="separator"]');if(!o||!s)return;let i,l=Li,v=e;const h=u=>{v=Math.max(Ln,Math.min(l,Math.round(u))),o.style.setProperty("--home-list-width",v+"px"),s.setAttribute("aria-valuenow",String(v)),s.setAttribute("aria-valuetext",v+" 像素")},f=()=>{const u=o.clientWidth;l=Math.max(Ln,Math.floor(Math.min(u*.7,u-Ln-$c))),s.setAttribute("aria-valuemin",String(Ln)),s.setAttribute("aria-valuemax",String(l)),h(i?v:e)};function p(){e=v;try{Gt.persistent.setItem(Ei,String(e))}catch{}}f(),t=new ResizeObserver(f),t.observe(o),s.addEventListener("pointerdown",u=>{u.button!==0||!u.isPrimary||(i={id:u.pointerId,initial:v,offset:u.clientX-o.getBoundingClientRect().left-v},s.setPointerCapture(u.pointerId),s.classList.add("is-dragging"))}),s.addEventListener("pointermove",u=>{u.pointerId===i?.id&&h(u.clientX-o.getBoundingClientRect().left-i.offset)}),s.addEventListener("pointerup",u=>{u.pointerId===i?.id&&(h(u.clientX-o.getBoundingClientRect().left-i.offset),v!==i.initial&&p(),i=void 0,s.classList.remove("is-dragging"))}),s.addEventListener("lostpointercapture",()=>{i=void 0,s.classList.remove("is-dragging"),h(e)}),s.addEventListener("keydown",u=>{if(u.altKey||u.ctrlKey||u.metaKey)return;const y=u.shiftKey?32:16,g={ArrowLeft:v-y,ArrowRight:v+y,Home:Ln,End:l};if(!Object.hasOwn(g,u.key))return;u.preventDefault();const C=v;h(g[u.key]),v!==C&&p()})}}}function Sc(e){const t=e.match(/\b((?:FCU|VAV|AHU|PAU|GW|AP|SW|DM)-\d+)\b/i);if(t?.[1])return t[1].toUpperCase();const n=e.replace(/^[A-Z]?\d+F\s*|[A-Z]?RF\s*|[A-Z]?B\d+\s*/i,"").trim()||e.trim();return n.length>8?`${n.slice(0,7)}…`:n}function Oo(e,t){const n=e.telemetry[t];return!n||n.stale||e.connectivity!=="online"||n.value===null||typeof n.value=="number"&&!Number.isFinite(n.value)?null:n.value}function ba(e,t){if(t==="device.restore_auto")return e.category==="lighting"||e.category==="hvac";const[n,o]=t.split(".");return e.category===n&&!!(o&&e.telemetry[o]?.writable)}function Ci(e){const t=Sc(e.name);if(e.connectivity==="offline")return`${t} 离线`;const n=e.category==="lighting"?"dimming":e.category==="hvac"?"setpoint":"temp",o=Oo(e,n);return o!==null?`${t} ${o}${e.telemetry[n]?.unit??(n==="dimming"?"%":"°C")}`:t}const qi={gateway:"网关",lighting:"照明",hvac:"暖通空调",sensor:"环境传感",meter:"计量表"},xc={queued:{text:"已排队",badge:"pacom-badge--neutral"},dispatched:{text:"已下发网关",badge:"pacom-badge--accent"},verified_success:{text:"回读已确认",badge:"pacom-badge--online"},timeout:{text:"回读超时",badge:"pacom-badge--critical"},rejected:{text:"设备拒绝",badge:"pacom-badge--warning"},failed:{text:"执行失败",badge:"pacom-badge--critical"}},kc=Fe("chevron-down",12);function Ae(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function Ai(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面"))return 999;const n=t.match(/(-?\d+)/);if(!n)return 0;const o=Number(n[1]);return t.startsWith("B")?-Math.abs(o):o}async function Ic(e,t,n){const o=Aa(await t.getSpatialTree(),n.scope),s=n.scope.canControlDevices,i=n.scope.canManageAlarms,l=n.scope.allowedZoneIds?.length?n.scope.allowedZoneIds:null,v=Z=>n.scope.allowedFloorIds.includes(Z),h=o.floors.filter(Z=>v(Z.id)),f=l||o.projects.length<=1&&o.buildings.length<=1&&h.length<=1?"floors-only":o.projects.length>1?"multi-project":o.buildings.length>1?"single-project-multi-building":"single-building",p=f!=="floors-only",u=f==="floors-only"&&h.length<=1;let y=Ka(),g="devices";const C=wc(),m=Rn();let k=!1,c="",L="all",_="all";const ee=new URLSearchParams(window.location.hash.split("?")[1]??""),te=h.find(Z=>Z.id===ee.get("floor")),pe=o.buildings.find(Z=>Z.id===(te?.buildingId??ee.get("building"))),Se=o.projects.find(Z=>Z.id===ee.get("project"));Se&&(y={level:"project",projectId:Se.id}),pe&&(y={level:"building",projectId:pe.projectId,buildingId:pe.id}),te&&pe&&(y={level:"floor",projectId:pe.projectId,buildingId:pe.id,floorId:te.id});const we=ee.get("device"),W=ee.get("zone");let re=we,F=!!we,ae,fe=we||te&&!W?"canvas":"list",ce="control",be="",Le=!1,Me="today",xe="devices";const D=t.mode==="demo",R=new Set,B=new Set;let X=[],ve=[],Te=[],Ke=[],J=null,ge=null,he=null,ie=null,G=[],Y=0,ue="",Ye=!1,ne="",Be="",me=!1,Oe=0;const Ne=new Map,ye=new Map;let Ge=[],P=[];function q(Z){const se=b(Z,X,Ge,P);ve=se.alarms,Te=se.orders}const K={devices:new Set,alarms:new Set,orders:new Set};function Ie(Z,se){const w=K[Z].size;if(!w)return String(se);const M=ft(y).length;return w>=M?"暂无数据":`${se}（已读 ${M-w}/${M} 层）`}function b(Z,se,w,M){return Ms(Z,n.scope,se,w,M)}let H=1,ke=0,N=0,le=!1,O=null,$=!1;function A(Z,se){const w=ra(Z);return w.status==="forbidden"?`当前账号无权查看${se}（403）`:`${se}加载失败：${w.detail}`}function Q(Z,se){if(se<=1)return{left:50,top:48};if(se===2)return Z===0?{left:56,top:44}:{left:34,top:60};const w=Math.min(3,Math.ceil(Math.sqrt(se))),M=Math.ceil(se/w),x=Z%w,j=Math.floor(Z/w),T=w===1?50:20+60/(w-1)*x,de=M===1?48:24+52/(M-1)*j;return{left:Math.round(T),top:Math.round(de)}}function U(){return o.zones.filter(Z=>!(y.level==="floor"&&Z.floorId!==y.floorId||l&&!l.includes(Z.id)))}function nt(Z){return[...o.floors.filter(w=>w.buildingId!==Z?!1:f==="floors-only"?n.scope.allowedFloorIds.includes(w.id):!0)].sort((w,M)=>Ai(M.name)-Ai(w.name))}function ot(Z){const se=nt(Z),w=se.filter(j=>j.kind==="above").sort((j,T)=>j.level-T.level),M=w.find(j=>!!j.plan),x=w.find(j=>j.level===1)??w[0];return M??x??se.find(j=>!!j.plan)??se[0]??null}function ft(Z){if(Z.level==="floor")return h.filter(se=>se.id===Z.floorId);if(Z.level==="building")return nt(Z.buildingId).filter(se=>v(se.id));if(Z.level==="project"){const se=new Set(o.buildings.filter(w=>w.projectId===Z.projectId).map(w=>w.id));return h.filter(w=>se.has(w.buildingId))}return h}function Xe(Z){if(Z.level==="all-projects")return"全部项目";const se=o.projects.find(x=>x.id===Z.projectId);if(Z.level==="project")return se?.name??"当前项目";const w=o.buildings.find(x=>x.id===Z.buildingId);if(Z.level==="building")return[se?.name,w?.name].filter(Boolean).join(" ")||"当前楼宇";const M=o.floors.find(x=>x.id===Z.floorId);return[se?.name,w?.name,M?.name].filter(Boolean).join(" ")||"当前楼层"}function st(Z){const se=new Set(nt(Z).map(w=>w.id));return ve.some(w=>se.has(w.floorId)&&w.status==="active")}function Ue(Z){return ve.some(se=>se.floorId===Z&&se.status==="active")}function xt(Z){const se=o.projects[0];if(!se)return{level:"all-projects"};let w=Z;if(w.level==="floor"){const M=w.floorId,x=o.floors.find(T=>T.id===M&&v(T.id)),j=x?o.buildings.find(T=>T.id===x.buildingId):null;x&&j?w={level:"floor",projectId:j.projectId,buildingId:j.id,floorId:x.id}:w={level:"all-projects"}}else if(w.level==="building"){const M=w.buildingId,x=o.buildings.find(j=>j.id===M);x?w={level:"building",projectId:x.projectId,buildingId:x.id}:w={level:"all-projects"}}else if(w.level==="project"){const M=w.projectId;o.projects.find(j=>j.id===M)||(w={level:"all-projects"})}if(Z.level!=="all-projects"&&w.level==="all-projects"&&o.projects.length===1){const M=f==="floors-only"?h[0]:void 0;return M?{level:"floor",projectId:se.id,buildingId:M.buildingId,floorId:M.id}:{level:"project",projectId:se.id}}return w}async function Nt(Z,se=!1){const w=++Y;if(o.projects.length===0){y={level:"all-projects"},Za(y),X=[],ve=[],Te=[],Ke=[],ge=null,he=null,ie=null,G=[],St();return}const M=xt(Z);if(c="",L="all",ae=void 0,ue="",me=!1,le=!1,J=null,Ne.clear(),Ge=[],P=[],ne="",Be="",Object.values(K).forEach(x=>x.clear()),X=[],ve=[],Te=[],re=se?we:null,F=!1,Ye=!0,y=M,Za(M),ge=null,he=null,ie=null,G=[],Ke=[],be="",_=se&&W?W:"all",Le=!1,k=!1,B.clear(),H=1,ke=0,N=0,O&&(O(),O=null),St(),y.level==="floor"){const x=y.floorId,[j,T,de,Ee]=await Promise.allSettled([t.getFloorDevices(x),t.listAlarms(x),t.listWorkOrders(x),t.listFloorDocs?t.listFloorDocs(x):Promise.resolve([])]);if($||w!==Y||y.level!=="floor"||y.floorId!==x)return;j.status==="fulfilled"?(X=ya(j.value,x,n.scope),ue=x):(X=[],re=null,F=!1,K.devices.add(x),ge=A(j.reason,"该楼层设备")),T.status==="fulfilled"?Ge=T.value:(ve=[],K.alarms.add(x),he=A(T.reason,"该楼层告警")),de.status==="fulfilled"?P=de.value:(Te=[],K.orders.add(x),ie=A(de.reason,"该楼层工单")),q(x),l&&j.status==="rejected"&&(K.alarms.add(x),K.orders.add(x)),Ke=Ee.status==="fulfilled"?Ee.value:[],Be=Ee.status==="rejected"?A(Ee.reason,"楼层文档"):"",ge||(X.some(_e=>_e.id===re)?se&&we&&(F=!0,fe="canvas"):(re=X[1]?.id??X[0]?.id??null,F=!1));const De=()=>!$&&w===Y,Ce={device:0,alarm:0,receipt:0,order:0},ze=async _e=>{if(!De())return;const Je=_e.type==="control.receipt.updated"?"receipt":_e.type==="alarm.changed"?"alarm":_e.type==="telemetry.updated"||_e.type==="device.connectivity"?"device":null;if(!Je)return;const Re=_e.type==="control.receipt.updated"?Ne.get(_e.batchId):void 0;if(Je==="receipt"&&(!Re||Re.complete))return;const je=Re?++Re.revision:++Ce[Je],mt=()=>De()&&(Re?Re.revision:Ce[Je])===je;try{if(_e.type==="control.receipt.updated"){const vt=await t.getControlBatch(_e.batchId);mt()&&Re&&vt.batchId===_e.batchId&&Kt(vt,Re)}else if(Je==="device"){const vt=await t.getFloorDevices(x);if(!mt())return;X=ya(vt,x,n.scope),ue=x,K.devices.delete(x),ge=null,l&&(he||K.alarms.delete(x),ie||K.orders.delete(x)),q(x)}else{const vt=await t.listAlarms(x);if(!mt())return;Ge=vt,q(x),he=null,(!l||!ge)&&K.alarms.delete(x)}}catch(vt){if(!mt())return;Je==="device"?(X=[],ue="",F=!1,l&&(ve=[],Te=[],K.alarms.add(x),K.orders.add(x)),K.devices.add(x),ge=A(vt,"该楼层设备")):Je==="alarm"?(Ge=[],q(x),K.alarms.add(x),he=A(vt,"该楼层告警")):ne=A(vt,"控制回执")}mt()&&Tt()};O=t.subscribeFloorEvents(x,ze,async()=>{if(!De())return;le=!1;const[_e,Je,Re]=[++Ce.device,++Ce.alarm,++Ce.order],je=[...Ne.keys()].map(kt=>Jt(kt,w)),[mt,vt,ua]=await Promise.allSettled([t.getFloorDevices(x),t.listAlarms(x),t.listWorkOrders(x)]);De()&&(_e===Ce.device&&(X=mt.status==="fulfilled"?ya(mt.value,x,n.scope):[],ue=mt.status==="fulfilled"?x:"",ge=mt.status==="rejected"?A(mt.reason,"该楼层设备"):null,ge?K.devices.add(x):K.devices.delete(x)),Je===Ce.alarm&&(Ge=vt.status==="fulfilled"?vt.value:[],he=vt.status==="rejected"?A(vt.reason,"该楼层告警"):null),Re===Ce.order&&(P=ua.status==="fulfilled"?ua.value:[],ie=ua.status==="rejected"?A(ua.reason,"该楼层工单"):null),he||l&&ge?K.alarms.add(x):K.alarms.delete(x),ie||l&&ge?K.orders.add(x):K.orders.delete(x),q(x),Tt(),await Promise.all(je))},()=>{De()&&(le=!0,Tt())})}else{F=!1;const x=ft(y);if(x.length===0)X=[],ve=[],Te=[];else{const j=[],T=[],de=[],Ee=[];for(let De=0;De<x.length;De+=4){const Ce=await Promise.all(x.slice(De,De+4).map(async ze=>{const[_e,Je,Re]=await Promise.allSettled([t.getFloorDevices(ze.id),t.listAlarms(ze.id),t.listWorkOrders(ze.id)]);return{fl:ze,dRes:_e,aRes:Je,wRes:Re}}));if(w!==Y)return;for(const{fl:ze,dRes:_e,aRes:Je,wRes:Re}of Ce){const mt=[o.buildings.find(ua=>ua.id===ze.buildingId)?.name??"",ze.name].filter(Boolean).join(" ")||ze.id,vt=b(ze.id,_e.status==="fulfilled"?_e.value:[],Je.status==="fulfilled"?Je.value:[],Re.status==="fulfilled"?Re.value:[]);l&&_e.status==="rejected"&&(K.alarms.add(ze.id),K.orders.add(ze.id)),_e.status==="fulfilled"?j.push(...ya(_e.value,ze.id,n.scope)):(K.devices.add(ze.id),Ee.push(`${mt} 设备：${A(_e.reason,"设备")}`)),Je.status==="fulfilled"?T.push(...vt.alarms):(K.alarms.add(ze.id),Ee.push(`${mt} 告警：${A(Je.reason,"告警")}`)),Re.status==="fulfilled"?de.push(...vt.orders):(K.orders.add(ze.id),Ee.push(`${mt} 工单：${A(Re.reason,"工单")}`))}}if(w!==Y)return;X=j,ve=T,Te=de,G=Ee}}Ye=!1,St()}function ta(Z){return Z?o.zones.find(se=>se.id===Z)?.name??Z:"未分配逻辑区"}function $a(){const Z=c.trim().toLowerCase();return X.filter(se=>_!=="all"&&se.logicalZoneId!==_||L!=="all"&&se.category!==L?!1:Z?se.name.toLowerCase().includes(Z)||se.id.toLowerCase().includes(Z)||ta(se.logicalZoneId).toLowerCase().includes(Z):!0)}async function Jt(Z,se){const w=Ne.get(Z);if(!w||w.complete)return;const M=++w.revision,x=()=>!$&&se===Y&&w.revision===M;try{const j=await t.getControlBatch(Z);if(!x())return;if(j.batchId!==Z)throw new Error("回执批次不匹配。");Kt(j,w)}catch(j){x()&&(ne=A(j,"控制回执"))}x()&&Tt()}function Kt(Z,se){if(y.level!=="floor"||Z.floorId!==y.floorId)throw new Error("回执范围不一致，请重新核对。");const w=new Set(Z.receipts.map(M=>M.deviceId));if(w.size!==Z.receipts.length||Z.receipts.some(M=>!se.ids.has(M.deviceId)||M.command!==se.command||M.targetValue!==se.value))throw new Error("控制回执与下发对象不一致。");se.complete=w.size===se.ids.size&&Z.receipts.every(M=>["verified_success","rejected","timeout","failed"].includes(M.status)),(!J||(Ne.get(J.batchId)?.sequence??0)<=se.sequence)&&(J=Z,se.sequence===Oe&&(ne=se.complete?"":"已提交，等待逐设备回执。"));for(const M of Z.receipts)M.status!=="verified_success"||!X.some(x=>x.id===M.deviceId)||(ye.get(M.deviceId)??0)>se.sequence||(ye.set(M.deviceId,se.sequence),M.command==="device.restore_auto"?R.delete(M.deviceId):R.add(M.deviceId))}async function Ut(Z,se,w){if($||me||y.level!=="floor"||ue!==y.floorId||!s||!Z.length)return;const M=[...new Set(Z)];if(M.map(de=>X.find(Ee=>Ee.floorId===ue&&Ee.id===de)).some(de=>!de||!ba(de,se))){ne="所选设备未全部开放此控制项。",Tt();return}const j=Y,T={sequence:++Oe,ids:new Set(M),command:se,value:w,revision:0,complete:!1};me=!0,ne="正在提交设备控制…",Tt();try{const de=await t.dispatchControlBatch({floorId:ue,idempotencyKey:crypto.randomUUID(),targets:M.map(Ee=>({deviceId:Ee,command:se,targetValue:w}))});if($||j!==Y)return;if(!de.batchId)throw new Error("缺少控制批次号。");Kt(de,T),Ne.set(de.batchId,T),T.complete||Jt(de.batchId,j)}catch(de){if($||j!==Y)return;ne=de instanceof Error?`控制未确认：${de.message}`:"控制未确认，请核对设备状态。"}finally{!$&&j===Y&&(me=!1,Tt())}}function Tt(){if(Uo(e,Tt))return;const Z=document.activeElement,se=Z?.dataset?.role,w=Z&&"selectionStart"in Z?Z.selectionStart:null,M=Z&&"selectionEnd"in Z?Z.selectionEnd:null,x=e.querySelector(".pacom-list")?.scrollTop??0;St();const j=e.querySelector(".pacom-list");if(j&&(j.scrollTop=x),se==="search"||se==="space-search"){const T=e.querySelector(`[data-role="${se}"]`);T&&(T.focus(),w!==null&&M!==null&&T.setSelectionRange(w,M))}}function Qt(){const Z=e.querySelector('[data-role="canvas-viewport"]');Z&&(Z.style.transform=`translate(${ke}px, ${N}px) scale(${H})`);const se=e.querySelector('[data-role="zoom-label"]');se&&(se.textContent=`${Math.round(H*100)}%`)}function Et(Z){if(Z==="all")return{level:"all-projects"};const se=Z.split(":");return se[0]==="project"&&se[1]?{level:"project",projectId:se[1]}:se[0]==="building"&&se[1]&&se[2]?{level:"building",projectId:se[1],buildingId:se[2]}:se[0]==="floor"&&se[1]&&se[2]&&se[3]?{level:"floor",projectId:se[1],buildingId:se[2],floorId:se[3]}:{level:"all-projects"}}function wt(Z,se){return`<div class="pacom-directory-empty"><span>${se?"没有匹配的":"暂无"}${Z}</span>${se?'<button type="button" class="pacom-btn" data-clear-directory>清除搜索</button>':""}</div>`}function Vt(){const Z=y;if(Z.level==="all-projects"){const M=c.trim().toLowerCase(),x=o.projects.filter(j=>!M||j.name.toLowerCase().includes(M));return`
        <div class="pacom-hud-sheet-head">
          <strong style="font-size:13px; font-weight:500;">项目（${x.length}）</strong>
        </div>
        <div class="pacom-list" style="gap:6px; padding:8px;">
          ${x.map(j=>{const T=o.buildings.filter(de=>de.projectId===j.id).length;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left;" data-nav-scope="project:${Ae(j.id)}">
                  <div>
                    <div class="pacom-row-title">${Ae(j.name)}</div>
                    <div class="pacom-row-sub">${Ae(j.city??"")} ｜ ${T} 栋楼宇</div>
                  </div>
                  <span class="pacom-badge pacom-badge--accent">进入 →</span>
                </button>`}).join("")}
          ${x.length?"":wt("项目",!!M)}
        </div>
      `}if(Z.level==="project"){const M=c.trim().toLowerCase(),x=o.buildings.filter(j=>j.projectId===Z.projectId&&(!M||j.name.toLowerCase().includes(M)));return`
        <div class="pacom-hud-sheet-head">
          <strong style="font-size:13px; font-weight:500;">楼宇（${x.length}）</strong>
        </div>
        <div class="pacom-list" style="gap:4px; padding:8px;">
          ${x.map(j=>{const T=new Set(nt(j.id).map(ze=>ze.id)),de=X.filter(ze=>T.has(ze.floorId)),Ee=de.filter(ze=>ze.connectivity==="online").length,De=st(j.id),Ce=de.length?Math.round(Ee/de.length*100):null;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left;" data-nav-scope="building:${Ae(j.projectId)}:${Ae(j.id)}">
                  <div style="display:flex; align-items:center; gap:8px; min-width:0;">
                    <span class="pacom-dot ${De?"pacom-dot--warning":Ee>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <div>
                      <div class="pacom-row-title">${Ae(j.name)}</div>
                      <div class="pacom-row-sub">地上 ${j.aboveFloors} 层 ｜ ${j.areaSqm??"-"} m²</div>
                    </div>
                  </div>
                  <span class="pacom-badge ${Ce!==null?"pacom-badge--accent":"pacom-badge--neutral"}">${Ce!==null?`在线 ${Ce}%`:"暂无设备"}</span>
                </button>`}).join("")}
          ${x.length?"":wt("楼宇",!!M)}
        </div>
      `}if(Z.level==="building"){const M=c.trim().toLowerCase(),x=nt(Z.buildingId).filter(T=>!M||T.name.toLowerCase().includes(M)),j=o.buildings.find(T=>T.id===Z.buildingId);return`
        <div class="pacom-hud-sheet-head">
          <strong style="font-size:13px; font-weight:500;">${Ae(j?.name??"楼宇")} 楼层导览（${x.length}）</strong>
        </div>
        <div class="pacom-list" style="gap:4px; padding:8px;">
          ${x.map(T=>{const de=v(T.id),Ee=ve.filter(De=>De.floorId===T.id&&De.status==="active").length;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left; ${de?"":"opacity:0.6;"}" data-nav-scope="floor:${Ae(Z.projectId)}:${Ae(Z.buildingId)}:${Ae(T.id)}">
                  <div style="display:flex; align-items:center; gap:8px;">
                    <span class="pacom-dot ${Ee>0?"pacom-dot--warning":T.plan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <div>
                      <div class="pacom-row-title">${Ae(j?.name??"")} ${Ae(T.name)}</div>
                      <div class="pacom-row-sub">${T.plan?"2D 平面控图就绪":"暂未上传平面图"}${Ee>0?` ｜ ${Ee} 告警`:""}</div>
                    </div>
                  </div>
                  <span class="pacom-badge ${de&&T.plan?"pacom-badge--online":"pacom-badge--neutral"}">${de?T.plan?"进入 →":"待部署":"未授权"}</span>
                </button>`}).join("")}
          ${x.length?"":wt("楼层",!!M)}
        </div>
      `}if(g==="devices"){const M=$a(),x=U(),j=X.filter(T=>B.has(T.id)&&ba(T,"lighting.power")).map(T=>T.id);return`
        <div class="pacom-pane-toolbar" style="padding:10px 12px; gap:8px;">
          ${l?`<div class="pacom-info-banner">我的区域视图：仅显示获授权的 ${l.length} 个功能区及设备。</div>`:""}
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
            <select class="pacom-select" style="height:28px; font-size:12px;" name="deviceCategory" data-role="category" aria-label="按设备类型筛选">
              <option value="all" ${L==="all"?"selected":""}>全部类型</option>
              <option value="lighting" ${L==="lighting"?"selected":""}>照明</option>
              <option value="hvac" ${L==="hvac"?"selected":""}>暖通空调</option>
              <option value="sensor" ${L==="sensor"?"selected":""}>环境传感</option>
              <option value="gateway" ${L==="gateway"?"selected":""}>网关</option>
            </select>
            <span style="font-size:12px; color:var(--pacom-text-secondary);">可见 ${M.length} 台${s&&j.length?` ｜ 已选 ${j.length}`:""}</span>
          </div>
          ${x.length>0&&!ge?`<div class="pacom-zone-pills" role="group" aria-label="按功能区筛选">
                  <button type="button" class="pacom-zone-pill ${_==="all"?"is-active":""}" data-filter-zone="all">全部区域</button>
                  ${x.map(T=>`<button type="button" class="pacom-zone-pill ${_===T.id?"is-active":""}" data-filter-zone="${Ae(T.id)}">${Ae(T.name.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</button>`).join("")}
                </div>`:""}
        </div>
        <div class="pacom-list" style="padding:6px;">
          ${ge?`<div class="pacom-alert-banner">${Ae(ge)}</div>`:M.length===0?wt("设备",!!c.trim()):M.map(T=>{const de=T.id===re&&F,Ee=B.has(T.id),De=ca(T.connectivity,!!T.hardwareBinding),Ce=T.connectivity!=="online"?De.label:T.category==="lighting"?`${T.telemetry.dimming?.value??"--"}%`:T.category==="hvac"?`${T.telemetry.setpoint?.value??"--"}°C`:T.category==="sensor"?`${T.telemetry.temp?.value??"--"}°C`:"在线";return`
                        <div class="pacom-row pacom-device-row ${de?"is-selected":""}">
                          ${s&&ba(T,"lighting.power")?`<input type="checkbox" name="devCheck-${Ae(T.id)}" data-check-device="${Ae(T.id)}" ${Ee?"checked":""} aria-label="勾选 ${Ae(T.name)}" />`:""}
                          <button type="button" class="pacom-device-open" data-select-device="${Ae(T.id)}">
                            <span class="pacom-device-copy">
                              <span class="pacom-row-title">${Ae(T.name)}</span>
                              <span class="pacom-row-sub">${Ae(ta(T.logicalZoneId).replace(/^(?:\d+F|B\d+|RF)\s*/i,""))} ｜ ${Ae(qi[T.category])}</span>
                            </span>
                            <span class="pacom-badge ${De.cls}">
                              <span class="pacom-dot ${De.dot}"></span>${Ae(Ce)}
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
      `}const se=c.trim().toLowerCase();if(g==="zones"){const M=U().filter(j=>j.name.toLowerCase().includes(se)),x={"zone-e7f-lab-east":{temp:"23.2°C",occ:"有人 74%"},"zone-e7f-office-west":{temp:"24.1°C",occ:"有人 52%"},"zone-e7f-meeting-702":{temp:"22.8°C",occ:"会议中"},"zone-e7f-corridor":{temp:"23.9°C",occ:"通行区"}};return`
        <div class="pacom-hud-sheet-head">
          <strong style="font-size:13px; font-weight:500;">功能区快控（${M.length}）</strong>
        </div>
        <div class="pacom-list" style="gap:8px; padding:10px;">
          ${M.map(j=>{const T=X.filter(ze=>ze.logicalZoneId===j.id),de=T.filter(ze=>ze.connectivity==="online").length,Ee=T.filter(ze=>ze.category==="lighting"||ze.category==="hvac").length,De=_===j.id,Ce=x[j.id]??{temp:"23.4°C",occ:"正常"};return`
                <div class="pacom-control-box" style="background:${De?"var(--pacom-surface-card)":"#fff"}; cursor:pointer; ${De?"box-shadow:0 0 0 1.5px var(--pacom-accent-solid);":""}" data-filter-zone="${Ae(De?"all":j.id)}">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                    <strong style="font-size:13px; font-weight:500;">${Ae(j.name.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</strong>
                    <span class="pacom-badge pacom-badge--online">在线 ${de}/${T.length}</span>
                  </div>
                  <div class="pacom-row-sub">实时 ${Ce.temp} ｜ ${Ce.occ}</div>
                  ${Ee>0?`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-zone-power="${Ae(j.id)}" data-zone-val="true" ${s?"":"disabled"}>区域全开</button>
                        <button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-zone-power="${Ae(j.id)}" data-zone-val="false" ${s?"":"disabled"}>区域全关</button>
                      </div>`:'<div class="pacom-row-sub">弱电 / 网关基础区</div>'}
                </div>`}).join("")}
          ${M.length?"":wt("功能区",!!se)}
        </div>
      `}const w=ve.filter(M=>(M.title+" "+M.message).toLowerCase().includes(se));return`
      <div class="pacom-hud-sheet-head">
        <strong style="font-size:13px; font-weight:500;">本层告警（${w.length}）</strong>
        <div style="display:flex; align-items:center; gap:4px;">
          <button type="button" class="pacom-btn pacom-btn--ghost" style="height:24px; padding:0 8px; font-size:12px;" data-go-alarms="1">告警工单 →</button>
        </div>
      </div>
      <div class="pacom-list" style="gap:8px; padding:10px;">
        ${he?`<div class="pacom-alert-banner">${Ae(he)}</div>`:w.length===0?wt("告警",!!se):w.map(M=>`
                  <div class="pacom-control-box" style="background:#fff;">
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
                      <strong style="font-size:13px;">${Ae(M.title)}</strong>
                      <span class="pacom-badge ${M.status==="active"?"pacom-badge--warning":"pacom-badge--online"}">${M.status==="active"?"待处理":"已确认"}</span>
                    </div>
                    <div class="pacom-row-sub">${Ae(M.message)}</div>
                    <div style="display:flex; gap:6px; flex-wrap:wrap;">
                      <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-locate-device="${Ae(M.deviceId)}">定位设备</button>
                      ${M.status==="active"?`<button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-ack-alarm="${Ae(M.id)}" ${i?"":'disabled title="当前角色无告警处理权限"'}>快速确认</button>`:""}
                    </div>
                  </div>`).join("")}
      </div>
    `}function ct(Z){const se=y,w=U().length,M=se.level==="floor"?{devices:"搜索设备或区域…",zones:"搜索功能区…",alarms:"搜索告警…"}[g]:se.level==="building"?"搜索楼层…":se.level==="project"?"搜索楼宇…":"搜索项目…",x=se.level==="floor"?`<div class="pacom-home-list-tabs" role="group" aria-label="楼层列表内容">
          ${[["devices","设备",Ie("devices",X.length)],["zones","区域",w],["alarms","告警",Ie("alarms",Z)]].map(([j,T,de])=>`<button type="button" class="pacom-hud-pill" aria-pressed="${g===j}" data-hud-tab="${j}">${T} ${de}</button>`).join("")}
        </div>`:(se.level==="project"||se.level==="building")&&Z>0?`<button type="button" class="pacom-hud-pill pacom-hud-pill--alert" data-go-alarms>告警 ${Ie("alarms",Z)}</button>`:"";return`
      <aside class="pacom-home-directory" id="home-directory" aria-label="空间列表">
        <div class="pacom-home-search">
          <label class="pacom-home-search-field">
            ${Fe("search",16)}
            <input class="pacom-input" name="spatialSearch" data-role="search" placeholder="${M}" value="${Ae(c)}" aria-label="${M}" />
          </label>
          ${x}
        </div>
        <div class="pacom-home-directory-body" data-role="hud-sheet">${Vt()}</div>
      </aside>
    `}function Ct(Z){if(u||y.level!=="building"&&y.level!=="floor")return"";const se=y.buildingId,w=y.projectId,M=nt(se);return!p&&M.length<=1?"":`
      <nav class="pacom-elevation-scrubber" aria-label="建筑标高楼层切换" data-role="elevation-scrubber">
        ${p?`<button type="button" class="pacom-elev-item ${y.level==="building"?"is-active":""}" data-nav-scope="building:${Ae(w)}:${Ae(se)}" title="查看整栋视图">
                <span>栋</span>
                <span class="pacom-elev-tick"></span>
              </button>`:""}
        ${M.map(x=>{const j=v(x.id),T=y.level==="floor"&&y.floorId===x.id,de=ve.filter(De=>De.floorId===x.id&&De.status==="active").length,Ee=de>0;return`
              <button type="button" class="pacom-elev-item ${T?"is-active":""} ${j?"":"is-locked"}"
                data-nav-scope="floor:${Ae(w)}:${Ae(se)}:${Ae(x.id)}"
                title="${Ae(x.name)}${j?Ee?` ｜ ${de} 条告警`:"":"（无权限）"}">
                ${Ee?'<span class="pacom-elev-dot" aria-hidden="true"></span>':""}
                <span>${Ae(x.name)}</span>
                <span class="pacom-elev-tick"></span>
              </button>`}).join("")}
      </nav>
    `}function na(Z,se){const w=y;if(w.level==="floor")return ge?"":`
        <div class="pacom-canvas-dock" role="toolbar" aria-label="平面图图层与缩放控制">
          <button type="button" class="pacom-dock-btn" aria-pressed="${xe==="devices"}" data-canvas-layer="devices">设备点位</button>
          <button type="button" class="pacom-dock-btn" aria-pressed="${xe==="temp"}" data-canvas-layer="temp">温度热力</button>
          <button type="button" class="pacom-dock-btn" aria-pressed="${xe==="occupancy"}" data-canvas-layer="occupancy">占用状态</button>
          <span class="pacom-dock-sep" aria-hidden="true"></span>
          <button type="button" class="pacom-dock-icon" data-zoom="out" title="缩小" aria-label="缩小">${Fe("minus",14)}</button>
          <button type="button" class="pacom-dock-btn" style="padding:0 8px; font-variant-numeric:tabular-nums;" data-zoom="reset" data-role="zoom-label" title="点击复位 100%">${Math.round(H*100)}%</button>
          <button type="button" class="pacom-dock-icon" data-zoom="in" title="放大" aria-label="放大">${Fe("plus",14)}</button>
        </div>
      `;const M=X.length>0?Math.round(Z/X.length*100):null,x=D?w.level==="building"?"418 kWh":"1,248 kWh":"暂无数据",j=D?"96.2%":"暂无数据",T=D?String(Math.round(96.2*.45+93.6*.35+(M??100)*.2)):M!==null?`${M}%`:"暂无数据",de=D?"健康":"在线率",Ee=w.level==="building"?ot(w.buildingId):null;return`
      <div class="pacom-canvas-dock" role="region" aria-label="空间运行态势">
        <button type="button" class="pacom-dock-metric" data-go-analysis="health">
          <span class="pacom-dot ${M!==null&&M>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
          <span>${de} <strong>${T}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-analysis="environment">
          <span>舒适度 <strong>${j}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-analysis="energy">
          <span>今日能耗 <strong>${x}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-alarms="1">
          <span class="pacom-dot ${se>0||K.alarms.size?"pacom-dot--warning":"pacom-dot--online"}"></span>
          <span>告警 <strong>${Ie("alarms",se)}</strong></span>
        </button>
        ${w.level==="building"&&Ee?`<span class="pacom-dock-sep" aria-hidden="true"></span>
               <button type="button" class="pacom-dock-btn" aria-pressed="true" data-nav-scope="floor:${Ae(w.projectId)}:${Ae(w.buildingId)}:${Ae(Ee.id)}">进入 ${Ae(Ee.name)} 平面图 →</button>`:""}
      </div>
    `}function Yt(Z,se){const w=y;if(w.level==="all-projects")return`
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
            ${o.projects.map((T,de)=>{const Ee=new Set(o.buildings.filter(je=>je.projectId===T.id).map(je=>je.id)),De=new Set(o.floors.filter(je=>Ee.has(je.buildingId)).map(je=>je.id)),Ce=X.filter(je=>De.has(je.floorId)),ze=Ce.filter(je=>je.connectivity==="online").length,_e=ve.filter(je=>De.has(je.floorId)&&je.status==="active").length,Je=[...De].some(je=>K.devices.has(je))?"设备数据不完整":Ce.length>0?`在线 ${Math.round(ze/Ce.length*100)}%${_e>0?` ｜ 告警 ${_e}`:""}`:"暂无设备",Re=Q(de,o.projects.length);return`
                <button type="button" class="pacom-pin ${de===0?"is-selected":""}" style="left:${Re.left}%; top:${Re.top}%; padding:0 12px; height:32px; font-size:12px;" data-nav-scope="project:${Ae(T.id)}">
                  <span class="pacom-dot ${_e>0||[...De].some(je=>K.alarms.has(je)||K.devices.has(je))?"pacom-dot--warning":ze>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                  <span>${Ae(T.name)} ｜ ${Je}</span>
                </button>`}).join("")}
          </div>
        </div>
      `;if(w.level==="project"){const T=o.projects.find(De=>De.id===w.projectId)??o.projects[0],de=o.buildings.filter(De=>!T||De.projectId===T.id),Ee=de.map((De,Ce)=>{const ze=new Set(nt(De.id).map(vt=>vt.id)),_e=X.filter(vt=>ze.has(vt.floorId)),Je=_e.filter(vt=>vt.connectivity==="online").length,Re=ve.filter(vt=>ze.has(vt.floorId)&&vt.status==="active").length,je=[...ze].some(vt=>K.devices.has(vt))?"设备数据不完整":_e.length>0?`在线 ${Math.round(Je/_e.length*100)}%${Re>0?` ｜ 告警 ${Re}`:""}`:"暂无设备",mt=Q(Ce,de.length);return`
            <button type="button" class="pacom-pin ${Ce===0?"is-selected":""}" style="left:${mt.left}%; top:${mt.top}%; height:30px; padding:0 11px;" data-nav-scope="building:${Ae(De.projectId)}:${Ae(De.id)}">
              <span class="pacom-dot ${Re>0||[...ze].some(vt=>K.alarms.has(vt)||K.devices.has(vt))?"pacom-dot--warning":Je>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
              <span>${Ae(De.name)} ｜ ${je}</span>
            </button>`}).join("");return T?.imageUrl?`
        <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 24px 72px; cursor:default;">
          <div style="position:relative; width:min(940px, 92%); border-radius:16px; overflow:hidden; box-shadow:0 14px 36px rgba(15,23,42,0.12); background:#fff;">
            <img src="${Ae(T.imageUrl)}" alt="${Ae(T.name)}俯瞰" style="width:100%; max-height:72vh; object-fit:cover; display:block;" />
            ${Ee}
          </div>
        </div>
      `:`
          <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 24px 72px; cursor:default;">
            <div class="dep-empty-card" style="max-width:560px; width:100%; background:#ffffff;">
              <div class="dep-empty-icon">${Fe("building-2",20)}</div>
              <strong style="font-size:16px; font-weight:500; color:var(--pacom-text-primary);">${Ae(T?.name??"当前项目")}</strong>
              <span class="pacom-row-sub">暂未上传园区俯瞰图，可直接选择下方楼宇进入实时空间视图。</span>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:6px;">
                ${de.map(De=>`<button type="button" class="pacom-btn" data-nav-scope="building:${Ae(De.projectId)}:${Ae(De.id)}">${Ae(De.name)} →</button>`).join("")}
              </div>
            </div>
          </div>
        `}if(w.level==="building"){const T=o.buildings.find(_e=>_e.id===w.buildingId),de=ot(w.buildingId),Ee=nt(w.buildingId);if(!T?.imageUrl)return`
          <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 68px 72px 24px; cursor:default;">
            <div class="dep-empty-card" style="max-width:520px; width:100%; background:#ffffff;">
              <div class="dep-empty-icon">${Fe("layers",20)}</div>
              <strong style="font-size:16px; font-weight:500; color:var(--pacom-text-primary);">${Ae(T?.name??"当前楼宇")}</strong>
              <span class="pacom-row-sub">暂未上传楼宇外观图，请通过右侧标高尺或下方入口切换楼层。</span>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:6px;">
                ${Ee.slice(0,6).map(_e=>`<button type="button" class="pacom-btn" data-nav-scope="floor:${Ae(w.projectId)}:${Ae(w.buildingId)}:${Ae(_e.id)}">${Ae(_e.name)}</button>`).join("")}
              </div>
            </div>
          </div>
        `;const De=de?X.filter(_e=>_e.floorId===de.id):[],Ce=De.filter(_e=>_e.connectivity==="online").length,ze=de&&K.devices.has(de.id)?"设备数据不完整":De.length>0?`在线 ${Ce}/${De.length}`:"暂无设备";return`
        <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 68px 72px 24px; cursor:default;">
          <div style="position:relative; display:inline-block;">
            <img class="pacom-plan-img" src="${Ae(T.imageUrl)}" alt="${Ae(T.name)} 整栋实景图" style="max-height:74vh;" />
            ${de?`<button type="button" class="pacom-pin is-selected" style="left:52%; top:38%; height:30px; padding:0 11px;" data-nav-scope="floor:${Ae(w.projectId)}:${Ae(w.buildingId)}:${Ae(de.id)}">
                    <span class="pacom-dot ${Ue(de.id)||K.devices.has(de.id)||K.alarms.has(de.id)?"pacom-dot--warning":Ce>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <span>${Ae(T.name)} ${Ae(de.name)} ｜ ${ze}</span>
                  </button>`:""}
          </div>
        </div>
      `}const M=o.floors.find(T=>T.id===w.floorId),x=o.buildings.find(T=>T.id===w.buildingId),j=U();return`
      <div class="pacom-canvas-stage" data-role="canvas-stage">
        ${ge?`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                <div class="pacom-alert-banner">${Ae(ge)}（已严格保留当前楼层上下文，不静默跳转到其他楼层）</div>
              </div>`:M?.plan?.imageUrl?`<div class="pacom-canvas-viewport" data-role="canvas-viewport" style="transform: translate(${ke}px, ${N}px) scale(${H});">
                <div class="pacom-plan-wrap">
                  <img class="pacom-plan-img" src="${Ae(M.plan.imageUrl)}" alt="${Ae(x?.name??"楼宇")} ${Ae(M.name)} 平面图" />
                  ${zs(M,j,{selectedId:_,action:"filter-zone",detail:T=>{if(xe==="devices")return"";const de=X.filter(De=>De.floorId===M.id&&De.logicalZoneId===T.id).map(De=>De.telemetry[xe]).filter(De=>De&&!De.stale);if(xe==="temp"){const De=de.flatMap(Ce=>typeof Ce.value=="number"&&Ce.unit==="°C"?[Ce.value]:[]);return De.length?`${(De.reduce((Ce,ze)=>Ce+ze,0)/De.length).toFixed(1)} °C`:"暂无温度数据"}const Ee=de.flatMap(De=>typeof De.value=="boolean"?[De.value]:[]);return Ee.length?Ee.some(Boolean)?"有人":"无人":"暂无占用数据"}})}
                  ${X.filter(T=>T.planPoint).map(T=>{const de=ve.some(_e=>_e.deviceId===T.id&&_e.status==="active"),Ee=g==="alarms",De=_!=="all"&&T.logicalZoneId!==_||Ee&&!de,Ce=Ee&&de?"background:var(--pacom-status-critical);":"",ze=T.planPoint.y*100;return`
                        <button type="button" class="pacom-pin ${T.id===re&&F?"is-selected":""} ${T.connectivity==="offline"?"pacom-pin--offline":""} ${De?"pacom-pin--dimmed":""}"
                          style="left:${(T.planPoint.x*100).toFixed(2)}%; top:${ze.toFixed(2)}%; ${Ce}"
                          data-pin-device="${Ae(T.id)}" title="${Ae(T.name)}">
                          <span class="pacom-dot ${de?"pacom-dot--critical":ca(T.connectivity,!!T.hardwareBinding).dot}"></span>
                          <span>${Ae(Ci(T))}</span>
                        </button>`}).join("")}
                </div>
              </div>`:`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                  <div class="dep-empty-card" style="max-width:440px;">
                    <div class="dep-empty-icon">${Fe("layers",20)}</div>
                    <strong style="font-size:16px; line-height:24px; font-weight:500; color:var(--pacom-text-primary);">${Ae(x?.name??"")} ${Ae(M?.name??"当前楼层")} 暂未上传 2D 平面底图</strong>
                    <span class="pacom-row-sub">完成底图上传与设备标记后，即可在此实时查看点位与控制设备。</span>
                    ${n.scope.visibleModules.includes("deployment")?`<a class="pacom-btn pacom-btn--primary" style="text-decoration:none;" href="#deployment?sec=floors&floor=${encodeURIComponent(M?.id??"")}">前往系统部署上传底图 →</a>`:""}
                  </div>
                </div>`}
      </div>
    `}function Dt(){if(y.level!=="floor"||!F)return"";const Z=X.find(je=>je.id===re);if(!Z)return"";const se=Z.category==="lighting",w=Z.category==="hvac",M=Oo(Z,"dimming"),x=typeof M=="number"?M:50,j=Oo(Z,"setpoint"),T=typeof j=="number"?j:24,de=R.has(Z.id),Ee=ve.filter(je=>je.deviceId===Z.id&&je.status==="active"),De=Te.filter(je=>je.deviceId===Z.id&&je.status!=="closed"),Ce=Z.hardwareBinding?.gatewayId,ze=Ce?X.find(je=>je.id===Ce)?.name??`已绑定网关（${Ce}，详情不可见）`:"未绑定上游网关",_e=Ke,Je=ca(Z.connectivity,!!Z.hardwareBinding),Re=D?se?[{label:"当前开关",value:x>0?"开启":"关闭"},{label:"当前亮度",value:`${x}%`},{label:"实时功率",value:x>0?`${Math.round(x*1.4)} W`:"0 W"},{label:"运行模式",value:de?"人工覆盖":"自动策略"}]:w?[{label:"室内温度",value:`${Z.telemetry.temp?.value??"23.8"}°C`},{label:"设定温度",value:`${T.toFixed(1)}°C`},{label:"运行工况",value:Z.connectivity==="online"?"制冷运行":"通信离线"},{label:"控制模式",value:de?"人工覆盖":"自动策略"}]:Z.category==="sensor"?[{label:"实时温度",value:`${Z.telemetry.temp?.value??"23.4"}°C`},{label:"相对湿度",value:`${Z.telemetry.humidity?.value??"52"}%`},{label:"CO₂ 浓度",value:`${Z.telemetry.co2?.value??"485"} ppm`},{label:"采集状态",value:Z.connectivity==="online"?"正常上报":"断流异常"}]:[{label:"通信状态",value:Z.connectivity==="online"?"已连通":"离线"},{label:"通信协议",value:Z.hardwareBinding?.protocol.toUpperCase()??"BACNET"},{label:"网络地址",value:Z.hardwareBinding?.networkAddress??"-"},{label:"心跳延迟",value:Z.connectivity==="online"?"18 ms":"--"}]:Object.values(Z.telemetry).map(je=>({label:je.label||je.key,value:Oo(Z,je.key)===null?"暂无数据":`${je.value}${je.unit??""}`}));return`
      <aside class="pacom-drawer" aria-label="设备详情与控制">
        <div class="pacom-drawer-head">
          <div style="min-width:0;">
            <h2 class="pacom-drawer-title">${Ae(Z.name)}</h2>
            <div class="pacom-row-sub">${Ae(ta(Z.logicalZoneId))} ｜ ${Ae(qi[Z.category])}</div>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <span class="pacom-badge ${Je.cls}">
              ${Je.label}
            </span>
            <button type="button" class="pacom-drawer-close" data-role="close-drawer" aria-label="关闭设备详情" title="关闭（Esc）">
              ${Fe("x",16)}
            </button>
          </div>
        </div>

        <div class="pacom-tabs" role="tablist" aria-label="设备档案分页" style="width:100%; justify-content:space-between;">
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${ce==="control"}" data-drawer-tab="control">控制与工况</button>
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${ce==="trend"}" data-drawer-tab="trend">趋势与告警${Ee.length>0?` (${Ee.length})`:""}</button>
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${ce==="profile"}" data-drawer-tab="profile">档案与图纸</button>
        </div>

        ${ce==="control"?`
            <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:6px;">
              ${Re.length?"":'<p class="pacom-row-sub">暂无遥测数据</p>'}
              ${Re.map(je=>`
                  <div class="pacom-control-box" style="padding:8px 10px; gap:2px;">
                    <span class="pacom-row-sub">${Ae(je.label)}</span>
                    <strong style="font-size:13px; font-weight:500;">${Ae(je.value)}</strong>
                  </div>`).join("")}
            </div>

            ${w&&D?`
                <div class="pacom-schematic-strip" aria-label="暖通工况简图">
                  <div style="display:flex; justify-content:space-between; align-items:center; font-size:12px;">
                    <span style="font-weight:500; color:var(--pacom-text-primary);">实时气流工况示意</span>
                    <span class="pacom-row-sub">${Z.connectivity==="online"?"制冷运转":"通信离线"}</span>
                  </div>
                  <svg viewBox="0 0 300 44" style="width:100%; height:44px; display:block;">
                    <line x1="10" y1="22" x2="290" y2="22" stroke="oklch(85.12% 0 107)" stroke-width="2" stroke-dasharray="4 3" />
                    <rect x="12" y="10" width="46" height="24" rx="6" fill="var(--pacom-surface-card)" stroke="oklch(82% 0 107)" />
                    <text x="35" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-secondary)">回风 ${Ae(Z.telemetry.temp?.value??"23.8")}°</text>
                    <rect x="80" y="8" width="54" height="28" rx="6" fill="${Z.connectivity==="online"?"oklch(95% 0.04 145)":"var(--pacom-surface-recessed)"}" stroke="${Z.connectivity==="online"?"var(--pacom-status-online)":"oklch(82% 0 107)"}" />
                    <text x="107" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">${Z.connectivity==="online"?"冷盘管 开":"盘管 离线"}</text>
                    <circle cx="172" cy="22" r="13" fill="var(--pacom-surface-card)" stroke="${Z.connectivity==="online"?"var(--pacom-accent-solid)":"oklch(75% 0 107)"}" stroke-width="1.5" />
                    <text x="172" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">风机</text>
                    <rect x="208" y="10" width="78" height="24" rx="6" fill="var(--pacom-surface-card)" stroke="var(--pacom-accent-solid)" />
                    <text x="247" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">送风 ${T.toFixed(1)}°C</text>
                  </svg>
                </div>`:""}

            ${se||w?`
                <div class="pacom-control-box">
                  <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span style="font-weight:500; font-size:13px;">实时控制（网关逐设备回读）</span>
                    ${de&&s?`<button type="button" class="pacom-btn pacom-btn--ghost" style="height:24px; padding:0 8px; font-size:12px;" data-release-override="${Ae(Z.id)}">恢复自动策略</button>`:s?"":'<span class="pacom-badge pacom-badge--neutral">只读</span>'}
                  </div>
                  ${Z.connectivity==="offline"?'<div class="pacom-row-sub" style="color:var(--pacom-status-warning);">当前设备离线，下发后将返回网关回读超时回执。</div>':""}
                  ${se?`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" data-ctrl-cmd="lighting.power" data-ctrl-val="true" ${s&&ba(Z,"lighting.power")&&!me?"":"disabled"}>开灯</button>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="lighting.power" data-ctrl-val="false" ${s&&ba(Z,"lighting.power")&&!me?"":"disabled"}>关灯</button>
                      </div>
                      <label style="font-size:12px; display:flex; flex-direction:column; gap:4px;">
                        亮度目标：<strong>${M===null&&!D?"待选择":`${x}%`}</strong>
                        <input type="range" name="ctrlDimming" min="0" max="100" step="10" value="${x}" data-ctrl-slider="lighting.dimming" ${s&&ba(Z,"lighting.dimming")&&!me?"":"disabled"} />
                      </label>`:`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.power" data-ctrl-val="true" ${s&&ba(Z,"hvac.power")&&!me?"":"disabled"}>开机</button>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.power" data-ctrl-val="false" ${s&&ba(Z,"hvac.power")&&!me?"":"disabled"}>关机</button>
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <span style="font-size:12px;">设定温度：</span>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.setpoint" data-ctrl-val="${T-.5}" ${s&&ba(Z,"hvac.setpoint")&&typeof j=="number"&&!me?"":"disabled"}>-0.5°C</button>
                        <strong>${T.toFixed(1)}°C</strong>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.setpoint" data-ctrl-val="${T+.5}" ${s&&ba(Z,"hvac.setpoint")&&typeof j=="number"&&!me?"":"disabled"}>+0.5°C</button>
                      </div>`}
                </div>`:""}

            ${J?`
                <div class="pacom-control-box">
                  <div style="font-size:12px; font-weight:500;">最近批次：<code>${Ae(J.batchId)}</code></div>
                  <div class="pacom-receipt-list">
                    ${J.receipts.map(je=>{const mt=xc[je.status]??{text:je.status,badge:"pacom-badge--neutral"};return`
                          <div class="pacom-receipt-item">
                            <div>
                              <div><strong>${Ae(je.deviceId)}</strong> ｜ ${Ae(je.command)} → ${Ae(je.targetValue)}</div>
                              ${je.errorMessage?`<div style="color:var(--pacom-status-critical);">${Ae(je.errorMessage)}</div>`:""}
                            </div>
                            <span class="pacom-badge ${mt.badge}">${mt.text}</span>
                          </div>`}).join("")}
                  </div>
                </div>`:""}`:ce==="trend"?`
              <div class="pacom-control-box" style="padding:10px 12px; gap:6px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span class="pacom-row-sub">近 24 小时趋势（${se?"亮度 %":w?"温度 °C":Z.category==="sensor"?"室内温度 °C":"链路延迟 ms"}）</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost" style="height:22px; padding:0 6px; font-size:12px;" data-go-timeseries="${Ae(Z.id)}">查看完整时序 →</button>
                </div>
                ${D?`<svg viewBox="0 0 280 48" style="width:100%; height:48px; display:block;">
                  <line x1="0" y1="24" x2="280" y2="24" stroke="oklch(82% 0 107)" stroke-dasharray="3 3" />
                  <polyline fill="none" stroke="${Z.connectivity==="online"?"var(--pacom-accent-solid)":"var(--pacom-status-offline)"}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="${se?"0,38 40,38 80,16 120,12 160,14 200,20 240,14 280,16":w?"0,28 40,30 80,25 120,20 160,18 200,22 240,24 280,20":"0,24 40,25 80,23 120,21 160,20 200,22 240,21 280,22"}" />
                </svg>`:'<span class="pacom-row-sub">暂无已接入的历史趋势</span>'}
              </div>

              <div class="pacom-control-box" style="gap:6px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span style="font-size:12px; font-weight:500;">本机活跃告警与未结工单</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost" style="height:22px; padding:0 6px; font-size:12px;" data-go-alarms="1">告警工单 →</button>
                </div>
                ${Ee.length===0&&De.length===0?`<div class="pacom-row-sub">${he||ie?"告警或工单读取不完整":"当前设备没有未处理告警或未结工单。"}</div>`:`${Ee.map(je=>`
                          <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-alarm-id="${Ae(je.id)}">
                            <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${Ae(je.title)}</span>
                            <span class="pacom-badge pacom-badge--warning">去诊断 →</span>
                          </button>`).join("")}${De.map(je=>`
                          <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-wo-id="${Ae(je.id)}">
                            <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${Ae(je.title)}</span>
                            <span class="pacom-badge pacom-badge--accent">查看工单 →</span>
                          </button>`).join("")}`}
              </div>`:`
              <div class="pacom-control-box" style="gap:6px;">
                <span style="font-size:12px; font-weight:500;">上下游拓扑关系（Twin Relationships）</span>
                <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap; font-size:12px;">
                  <span class="pacom-badge pacom-badge--neutral">${Ae(ze)}</span>
                  <span class="pacom-row-sub">→</span>
                  <span class="pacom-badge pacom-badge--accent">${Ae(Ci(Z))}</span>
                  <span class="pacom-row-sub">→</span>
                  <span class="pacom-badge pacom-badge--online">${Ae(ta(Z.logicalZoneId).replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</span>
                </div>
              </div>

              <div class="pacom-control-box" style="gap:6px;">
                <span style="font-size:12px; font-weight:500;">关联竣工图纸与设备手册</span>
                ${be?`<div class="pacom-info-banner">${Ae(be)}</div>`:""}
                ${_e.length===0?`<div class="pacom-row-sub">${Be?Ae(Be):"当前楼层尚未上传竣工图纸或设备手册。"}</div>`:_e.map(je=>`
                          <div class="pacom-receipt-item">
                            <span style="font-size:12px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${Ae(je.name)}">${Ae(je.name)}</span>
                            <button type="button" class="pacom-btn" style="height:24px; padding:0 8px; font-size:11px;" data-drawer-doc-id="${Ae(je.id)}">查阅</button>
                          </div>`).join("")}
              </div>

              <details class="pacom-tech-details" open>
                <summary><span>技术标识与硬件绑定</span>${Fe("chevron-down",12)}</summary>
                <div class="pacom-kv-grid">
                  <span class="pacom-kv-label">设备编号</span><span><code>${Ae(Z.id)}</code> ｜ v${Z.version}</span>
                  <span class="pacom-kv-label">图上点位</span><span>${Z.planPoint?`x=${Z.planPoint.x.toFixed(2)}, y=${Z.planPoint.y.toFixed(2)} (图 v${Z.planPoint.planVersion})`:"未标记"}</span>
                  <span class="pacom-kv-label">物理安装</span><span>${Z.physicalInstalled?"现场已确认":"待现场复核"}</span>
                  <span class="pacom-kv-label">硬件绑定</span><span>${Z.hardwareBinding?`${Z.hardwareBinding.protocol.toUpperCase()} ｜ ${Z.hardwareBinding.networkAddress}`:"未绑定"}</span>
                </div>
              </details>`}
      </aside>
    `}function Ht(Z,se){const w=Me==="week",M=X.flatMap(j=>{const T=j.telemetry.temp;return j.connectivity==="online"&&T&&!T.stale&&(!T.unit||["°C","℃","C"].includes(T.unit))&&typeof T.value=="number"&&Number.isFinite(T.value)?[T.value]:[]}),x=M.length?`${Number((M.reduce((j,T)=>j+T,0)/M.length).toFixed(1))}°C`:"暂无数据";return{isWeek:w,periodTitle:w?"本周运行汇总简报":"今日值班晨报",filename:w?"pacom-weekly-briefing.txt":"pacom-daily-briefing.txt",weatherLine:D?"广州 26°C 多云 ｜ 湿度 64% ｜ 舒适度达标 96.2%":"室外气象：暂无数据 ｜ 舒适度：暂无数据",energyLabel:w?"本周累计节能":"昨日能耗偏差",energyValue:D?w?"-7.1%（省 ¥342）":"-6.4%（省 ¥48）":"暂无数据",tempDisplay:x,onlineDisplay:Ie("devices",`${Z}/${X.length}`),alarmDisplay:Ie("alarms",se),offlineCount:Ie("devices",X.filter(j=>j.connectivity==="offline").length),overrideCount:X.filter(j=>R.has(j.id)).length,openWorkOrderCount:Ie("orders",Te.filter(j=>j.status!=="closed").length)}}function da(Z,se){if(!Le)return"";const w=Ht(Z,se),M=ve.filter(x=>x.status==="active").slice(0,2);return`
      <div class="pacom-briefing-pop" style="width:420px; top:48px; right:20px;" role="dialog" aria-label="运行简报" data-role="briefing-pop">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
          <div>
            <strong style="font-size:14px; font-weight:500;">${Ae(Xe(y))} ${w.periodTitle}</strong>
            <div class="pacom-row-sub">${Ae(w.weatherLine)}</div>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <div class="pacom-tabs">
              <button type="button" class="pacom-tab" style="height:24px; padding:0 8px; font-size:12px;" aria-selected="${!w.isWeek}" data-briefing-period="today">今日值班</button>
              <button type="button" class="pacom-tab" style="height:24px; padding:0 8px; font-size:12px;" aria-selected="${w.isWeek}" data-briefing-period="week">本周汇总</button>
            </div>
            <button type="button" class="pacom-drawer-close" data-toggle-briefing="1" aria-label="关闭简报">${Fe("x",16)}</button>
          </div>
        </div>
        <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:6px;">
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">${w.energyLabel}</span><strong style="color:${D?"var(--pacom-status-online)":"var(--pacom-text-secondary)"};">${Ae(w.energyValue)}</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">当前测点均温 / 在线设备</span><strong>${Ae(w.tempDisplay)} ｜ ${w.onlineDisplay}</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">待处理告警 / 离线</span><strong style="color:var(--pacom-status-warning);">${w.alarmDisplay} 告警 ｜ ${w.offlineCount} 离线</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">本次确认覆盖 / 未结工单</span><strong>${w.overrideCount} 覆盖 ｜ ${w.openWorkOrderCount} 工单</strong></div>
        </div>
        ${M.length>0?`<div style="display:flex; flex-direction:column; gap:5px;">
                <span class="pacom-row-sub">优先关注事项（点击直达）</span>
                ${M.map(x=>`
                    <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-alarm-id="${Ae(x.id)}">
                      <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${Ae(x.title)}</span>
                      <span class="pacom-badge pacom-badge--warning">去处置 →</span>
                    </button>`).join("")}
              </div>`:""}
        <div style="display:flex; justify-content:space-between; gap:8px;">
          <button type="button" class="pacom-btn" data-export-briefing="1">导出简报 (.txt)</button>
          <button type="button" class="pacom-btn pacom-btn--primary" data-go-alarms="1">进入告警工单 →</button>
        </div>
      </div>
    `}function St(){if(Uo(e,St)||k&&m.deferWhileComposing(St))return;if(C.disconnect(),Ye){xa(e,"home",{scrollContext:[y],body:`<div class="pacom-workspace-tools">${m.render({placement:"content",tree:o,session:n,scope:y,isOpen:k})}</div><p class="pacom-empty" role="status">正在读取当前空间…</p>`}),pa();return}if(o.projects.length===0){const j=n.scope.canEditDeployment&&n.scope.visibleModules.includes("deployment");xa(e,"home",{scrollContext:[y],body:Ya(j,!!t.createProject,"layers","home")}),e.querySelector("[data-go-create-first-project]")?.addEventListener("click",()=>{window.location.hash="#deployment?sec=projects&new=project"}),e.querySelector("[data-go-account]")?.addEventListener("click",()=>{window.location.hash="#account"});return}const Z=ve.filter(j=>j.status==="active").length,se=X.filter(j=>j.connectivity==="online").length,w=Ht(se,Z),M=[];he&&M.push(he),ie&&M.push(ie),G.length>0&&M.push(...G);const x=w.tempDisplay!=="暂无数据"?`${w.onlineDisplay} 在线 ｜ ${w.tempDisplay} ｜ 简报`:`${w.onlineDisplay} 在线 ｜ 简报`;xa(e,"home",{scrollContext:[y],body:`
          <div class="pacom-workspace-tools">
            ${m.render({placement:"content",tree:o,session:n,scope:y,alarmFloorIds:Array.from(new Set(ve.filter(j=>j.status==="active").map(j=>j.floorId))),isOpen:k})}
            <div class="pacom-workspace-actions">
              ${ge?'<span class="pacom-badge pacom-badge--warning"><span class="pacom-dot pacom-dot--warning"></span>设备数据异常</span>':`<button type="button" class="pacom-pulse-btn" data-toggle-briefing="1" aria-expanded="${Le}" title="点击查看运行简报">
                      <span class="pacom-dot ${M.length>0?"pacom-dot--warning":"pacom-dot--online"}"></span>
                      <span>${Ae(x)}</span>
                      <span style="display:inline-flex; color:var(--pacom-text-secondary);">${kc}</span>
                    </button>`}
            </div>
            ${da(se,Z)}
          </div>

        ${le?'<p class="pacom-info-banner" role="status">实时连接已中断，重连后将重新读取设备和回执。</p>':""}
        ${ne?`<p class="pacom-info-banner" role="status">${Ae(ne)}</p>`:""}

        <div class="pacom-home-pane-switch" role="group" aria-label="首页视图">
          <button type="button" class="pacom-tab" data-home-pane="list" aria-pressed="${fe==="list"}">列表</button>
          <button type="button" class="pacom-tab" data-home-pane="canvas" aria-pressed="${fe==="canvas"}">${y.level==="floor"?"楼层图":y.level==="building"?"楼宇图":"地图"}</button>
        </div>
        <div class="pacom-home-split" data-pane="${fe}">
          ${ct(Z)}
          <div class="pacom-splitter" role="separator" tabindex="0" aria-controls="home-directory" aria-label="调整首页列表宽度" aria-orientation="vertical"></div>
          <section class="pacom-spatial-stage">
          ${M.length>0?`<div class="pacom-alert-banner" data-role="partial-load-banner" style="position:absolute; top:12px; left:50%; transform:translateX(-50%); z-index:22; max-width:min(760px, 90%);">
                  部分数据读取受限或失败：${Ae(M.slice(0,3).join("；"))}${M.length>3?` 等 ${M.length} 项`:""}
                </div>`:""}
          ${Yt()}
          ${Ct()}
          ${na(se,Z)}
          ${Dt()}
          </section>
        </div>
    `}),Ma()}function pa(){m.bind(e,{onToggle:()=>{k=!k,k&&(Le=!1),St(),k&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{k=!1},onPick:Z=>{k=!1,Nt(Z)}})}function Xa(){F=!1,ae&&(fe=ae.pane),St();const Z=e.querySelector(".pacom-list");Z&&ae&&(Z.scrollTop=ae.scrollTop);const se=ae?.attribute??"data-pin-device",w=ae?.value??re,M=[...e.querySelectorAll("["+se+"]")].find(j=>j.getAttribute(se)===w),x=e.querySelector("button.pacom-path-trigger")??e.querySelector("#home-content");(M?.getClientRects().length?M:x)?.focus({preventScroll:!0}),ae=void 0}function Ma(){pa(),e.querySelectorAll("[data-nav-scope]").forEach(x=>{x.addEventListener("click",j=>{if(j.stopPropagation(),x.dataset.navScope){const T=Et(x.dataset.navScope);T.level==="floor"&&(fe="canvas"),Nt(T)}})}),C.bind(e),e.querySelectorAll("[data-home-pane]").forEach(x=>{x.addEventListener("click",()=>{fe=x.dataset.homePane==="canvas"?"canvas":"list",St(),e.querySelector(`[data-home-pane="${fe}"]`)?.focus({preventScroll:!0})})}),e.querySelectorAll("[data-hud-tab]").forEach(x=>{x.addEventListener("click",()=>{g=x.dataset.hudTab,c="",St(),e.querySelector(`[data-hud-tab="${g}"]`)?.focus({preventScroll:!0})})}),e.querySelector("[data-clear-directory]")?.addEventListener("click",()=>{c="",St(),e.querySelector('[data-role="search"]')?.focus()});const Z=e.querySelector('[data-role="search"]');Ca(Z,x=>{c=x.currentTarget.value,Tt()}),e.querySelector('[data-role="category"]')?.addEventListener("change",x=>{L=x.currentTarget.value,St()}),e.querySelectorAll("[data-filter-zone]").forEach(x=>{x.addEventListener("click",j=>{j.stopPropagation(),_=x.dataset.filterZone??"all",St()})});for(const x of["data-select-device","data-pin-device","data-locate-device"])e.querySelectorAll("["+x+"]").forEach(j=>{j.addEventListener("click",T=>{const de=j.getAttribute(x);!de||!X.some(Ee=>Ee.id===de)||(T.stopPropagation(),ae={attribute:x,value:de,pane:x==="data-pin-device"?"canvas":"list",scrollTop:e.querySelector(".pacom-list")?.scrollTop??0},re=de,F=!0,fe="canvas",k=!1,Le=!1,St(),e.querySelector('[data-role="close-drawer"]')?.focus({preventScroll:!0}))})});e.querySelectorAll("[data-check-device]").forEach(x=>{x.addEventListener("change",()=>{const j=x.dataset.checkDevice;j&&(x.checked&&X.some(T=>T.id===j&&ba(T,"lighting.power"))?B.add(j):B.delete(j),St(),[...e.querySelectorAll("[data-check-device]")].find(T=>T.dataset.checkDevice===j)?.focus({preventScroll:!0}))})}),e.querySelector('[data-role="close-drawer"]')?.addEventListener("click",Xa),e.querySelectorAll("[data-drawer-tab]").forEach(x=>{x.addEventListener("click",()=>{ce=x.dataset.drawerTab??"control",be="",St()})}),e.querySelectorAll("[data-drawer-doc-id]").forEach(x=>{x.addEventListener("click",async()=>{const j=x.dataset.drawerDocId??"",T=Ke.find(Ce=>Ce.id===j);if(!T)return;const de=Y,Ee=re,De=()=>!$&&de===Y&&F&&ce==="profile"&&re===Ee;try{const Ce=await yl(t,T);if(!De())return;$l(T.name,Ce.blob),be="已下载「"+T.name+"」。"}catch(Ce){if(!De())return;be="附件读取失败。"+(Ce instanceof Error?Ce.message:String(Ce))}St()})}),e.querySelectorAll("[data-briefing-period]").forEach(x=>{x.addEventListener("click",()=>{Me=x.dataset.briefingPeriod??"today",St()})}),e.querySelectorAll("[data-go-alarm-id]").forEach(x=>{x.addEventListener("click",()=>{const j=x.dataset.goAlarmId??"",T=ve.find(de=>de.id===j)?.floorId;window.location.hash=j&&T?"#alarms?"+new URLSearchParams({alarm:j,floor:T}):"#alarms"})}),e.querySelectorAll("[data-go-wo-id]").forEach(x=>{x.addEventListener("click",()=>{const j=x.dataset.goWoId??"",T=Te.find(de=>de.id===j)?.floorId;window.location.hash=j&&T?"#alarms?"+new URLSearchParams({wo:j,floor:T}):"#alarms"})}),e.querySelector("[data-release-override]")?.addEventListener("click",x=>{const j=x.currentTarget.dataset.releaseOverride;j&&Ut([j],"device.restore_auto",!0)}),e.querySelectorAll("[data-zone-power]").forEach(x=>{x.addEventListener("click",j=>{j.stopPropagation();const T=x.dataset.zonePower,de=x.dataset.zoneVal==="true";if(!T)return;const Ee=X.filter(Ce=>Ce.logicalZoneId===T&&Ce.category==="lighting").map(Ce=>Ce.id),De=X.filter(Ce=>Ce.logicalZoneId===T&&Ce.category==="hvac").map(Ce=>Ce.id);Ee.length?Ut(Ee,"lighting.power",de):De.length&&Ut(De,"hvac.power",de)})}),e.querySelectorAll("[data-go-alarms]").forEach(x=>{x.addEventListener("click",()=>{window.location.hash="#alarms"})}),e.querySelectorAll("[data-go-analysis]").forEach(x=>{x.addEventListener("click",()=>{const j=x.dataset.goAnalysis||"energy";window.location.hash=`#analysis?cat=${encodeURIComponent(j)}`})}),e.querySelectorAll("[data-go-timeseries]").forEach(x=>{x.addEventListener("click",()=>{const j=x.dataset.goTimeseries||"";window.location.hash=`#analysis?tab=timeseries&device=${encodeURIComponent(j)}`})}),e.querySelectorAll("[data-toggle-briefing]").forEach(x=>{x.addEventListener("click",j=>{j.stopPropagation(),Le=!Le,Le&&(k=!1),St()})}),e.querySelector("[data-export-briefing]")?.addEventListener("click",()=>{const x=X.filter(ze=>ze.connectivity==="online").length,j=ve.filter(ze=>ze.status==="active").length,T=Ht(x,j),de=[`PACOM Station ${T.periodTitle}（${Xe(y)}）`,`生成时间：${new Date().toLocaleString("zh-CN")}`,T.weatherLine,`${T.energyLabel}：${T.energyValue}`,`当前有效测点均温：${T.tempDisplay}`,`设备在线：${T.onlineDisplay}（离线 ${T.offlineCount} 台）`,`待处理告警：${T.alarmDisplay}`,`本次确认人工覆盖：${T.overrideCount} 台 ｜ 未结工单：${T.openWorkOrderCount} 项`].join(`
`),Ee=new Blob([de],{type:"text/plain;charset=utf-8;"}),De=URL.createObjectURL(Ee),Ce=document.createElement("a");Ce.href=De,Ce.download=T.filename,Ce.click(),URL.revokeObjectURL(De)}),e.querySelectorAll("[data-ctrl-cmd]").forEach(x=>{x.addEventListener("click",()=>{if(!re||!x.dataset.ctrlCmd)return;const j=x.dataset.ctrlVal??"",T=j==="true"?!0:j==="false"?!1:Number(j);Ut([re],x.dataset.ctrlCmd,T)})});const se=e.querySelector("[data-ctrl-slider]");er(se),se?.addEventListener("change",x=>{const j=x.currentTarget;!re||!j.dataset.ctrlSlider||Ut([re],j.dataset.ctrlSlider,Number(j.value))}),e.querySelectorAll("[data-batch-cmd]").forEach(x=>{x.addEventListener("click",()=>{const j=Array.from(B),T=x.dataset.batchVal??"",de=T==="true"?!0:T==="false"?!1:T;Ut(j,x.dataset.batchCmd,de)})}),e.querySelectorAll("[data-ack-alarm]").forEach(x=>{x.addEventListener("click",async()=>{if(!x.dataset.ackAlarm||y.level!=="floor"||!i||!ve.some(Ee=>Ee.id===x.dataset.ackAlarm)||x.disabled)return;x.disabled=!0;const j=y.floorId,T=Y;let de=!1;try{await t.acknowledgeAlarm(x.dataset.ackAlarm,"首页快速确认"),de=!0;const Ee=await t.listAlarms(j);if($||T!==Y||y.level!=="floor"||y.floorId!==j)return;Ge=Ee,q(j),ne="",K.alarms.delete(j),he=null,St()}catch(Ee){if($||T!==Y)return;de&&(he=A(Ee,"告警列表"),K.alarms.add(j)),ne=de?"已确认，告警列表刷新失败。":A(Ee,"告警确认"),St()}})}),e.querySelectorAll("[data-canvas-layer]").forEach(x=>{x.addEventListener("click",()=>{const j=x.dataset.canvasLayer;j&&(xe=j,St())})}),e.querySelectorAll("[data-zoom]").forEach(x=>{x.addEventListener("click",()=>{const j=x.dataset.zoom;j==="in"?H=Math.min(2.6,Number((H+.2).toFixed(2))):j==="out"?H=Math.max(.6,Number((H-.2).toFixed(2))):(H=1,ke=0,N=0),Qt()})}),e.querySelector('[data-role="elevation-scrubber"]')?.addEventListener("wheel",x=>{x.preventDefault();const j=y;if(j.level!=="building"&&j.level!=="floor")return;const T=nt(j.buildingId),de=[...p?[{level:"building",projectId:j.projectId,buildingId:j.buildingId}]:[],...T.map(Ce=>({level:"floor",projectId:j.projectId,buildingId:j.buildingId,floorId:Ce.id}))],Ee=de.findIndex(Ce=>Ce.level==="building"?j.level==="building":Ce.level==="floor"&&j.level==="floor"&&Ce.floorId===j.floorId);if(Ee<0)return;const De=Math.max(0,Math.min(de.length-1,Ee+(x.deltaY>0?1:-1)));De!==Ee&&de[De]&&Nt(de[De])},{passive:!1});const M=e.querySelector('[data-role="canvas-stage"]');if(M&&!ge){let x=!1,j=!1,T=0,de=0,Ee=0,De=0;M.addEventListener("pointerdown",ze=>{ze.target?.closest("button, [data-filter-zone], input, select, .pacom-drawer")||(x=!0,j=!1,T=ze.clientX,de=ze.clientY,Ee=ke,De=N,M.classList.add("is-panning"),M.setPointerCapture?.(ze.pointerId))}),M.addEventListener("pointermove",ze=>{if(!x)return;const _e=ze.clientX-T,Je=ze.clientY-de;(Math.abs(_e)>3||Math.abs(Je)>3)&&(j=!0),ke=Ee+_e,N=De+Je,Qt()});const Ce=()=>{x&&(x=!1,M.classList.remove("is-panning"),!j&&(k||Le)&&(k=!1,Le=!1,St()))};M.addEventListener("pointerup",Ce),M.addEventListener("pointercancel",Ce),M.addEventListener("wheel",ze=>{ze.preventDefault();const _e=ze.deltaY<0?.12:-.12;H=Math.max(.6,Math.min(2.6,Number((H+_e).toFixed(2)))),Qt()},{passive:!1}),M.addEventListener("dblclick",ze=>{ze.target?.closest("button")||(H=1,ke=0,N=0,Qt())})}else e.querySelector(".pacom-spatial-stage")?.addEventListener("click",x=>{x.target?.closest("button, [data-filter-zone], input, select, .pacom-space-popover, .pacom-briefing-pop")||(k||Le)&&(k=!1,Le=!1,St())})}const wa=Z=>{if(Z.key==="Escape")if(k||Le){const se=k?"button.pacom-path-trigger":"[data-toggle-briefing]";k=!1,Le=!1,St(),e.querySelector(se)?.focus({preventScroll:!0})}else F&&Xa()};return e.addEventListener("keydown",wa),await Nt(y,!0),()=>{$=!0,C.disconnect(),Y+=1,O&&(O(),O=null),e.removeEventListener("keydown",wa)}}const jc=new Set(["lighting","hvac","alarm_rules"]),Mi={lighting:"照明",hvac:"暖通",alarm_rules:"告警",cbm:"工时维保"},qo=[{id:"comfort",title:"舒适优先",badge:"100% 准点达温",desc:"所有功能区在入驻时刻前全部达到设定温度，适合重要接待与精密实验时段。",estSaving:"预计节能 4%–6%",predictedStart:"08:02（提前 28 分钟）",savedHours:"2.4 小时"},{id:"balanced",title:"均衡节能（推荐）",badge:"动态预冷/预热",desc:"结合室外气象与历史热特性智能推迟开机，兼顾实验与办公舒适度。",estSaving:"预计节能 10%–14%",predictedStart:"08:12（推迟 18 分钟）",savedHours:"6.5 小时"},{id:"savings",title:"极致节能",badge:"无人区零新风",desc:"优先保障核心有人员区域，非占用区自动切入值守温区并降低新风负荷。",estSaving:"预计节能 16%–22%",predictedStart:"08:21（推迟 27 分钟）",savedHours:"10.8 小时"}];function Ec(e){const t=new Set;for(const n of e.actions)n.command.startsWith("lighting")?t.add("照明"):n.command.startsWith("hvac")?t.add("暖通"):t.add("综合");return Array.from(t)}function Lc(e,t,n){const o=n?"var(--pacom-accent-solid)":"var(--pacom-text-muted)";return`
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
  `}function _i(e,t){return e?t.startsWith("lighting.")&&e.category!=="lighting"?{ok:!1,error:`设备「${e.name}」不支持照明指令（${t}）。`}:t.startsWith("hvac.")&&e.category!=="hvac"?{ok:!1,error:`设备「${e.name}」不支持暖通空调指令（${t}）。`}:e.category!=="lighting"&&e.category!=="hvac"?{ok:!1,error:`设备「${e.name}」为只读或基础设施类型，不支持场景控制指令。`}:{ok:!0}:{ok:!1,error:"目标设备不存在或不属于当前目标楼层。"}}function ql(e){return e?.category==="hvac"?[{value:"hvac.setpoint",label:"空调设温 (°C)",defaultVal:"24"}]:e?.category==="lighting"?[{value:"lighting.dimming",label:"照明调光 (%)",defaultVal:"60"},{value:"lighting.power",label:"照明开关 (true/false)",defaultVal:"true"}]:[{value:"lighting.dimming",label:"照明调光 (%)",defaultVal:"60"},{value:"lighting.power",label:"照明开关 (true/false)",defaultVal:"true"},{value:"hvac.setpoint",label:"空调设温 (°C)",defaultVal:"24"}]}function Ao(e){const n=ql(e)[0];return{deviceId:e?.id??"",command:n.value,targetValue:n.defaultVal}}function Cc(e){return e.receipts.length?e.receipts.some(t=>t.status==="timeout"||t.status==="failed"||t.status==="rejected")?"timeout":e.receipts.every(t=>t.status==="verified_success")?"verified":"pending":"pending"}function Fi(e,t){if(!e.batchId||e.floorId!==t.floorId)throw new Error("场景回执范围不一致。");const n=[...t.actions];for(const o of e.receipts){const s=n.findIndex(i=>i.deviceId===o.deviceId&&i.command===o.command&&i.targetValue===o.targetValue);if(s<0)throw new Error("场景回执的设备、指令或目标值不一致。");n.splice(s,1)}return n.length||e.receipts.some(o=>!["verified_success","timeout","failed","rejected"].includes(o.status))?"pending":Cc(e)}function qc(e,t){const n=t.trim();if(e==="lighting.power"){const s=n.toLowerCase();return s==="true"?{ok:!0,value:!0}:s==="false"?{ok:!0,value:!1}:{ok:!1,error:"照明开关目标值仅支持 true 或 false。"}}if(e==="lighting.dimming"){if(!n)return{ok:!1,error:"照明调光目标值不能为空，请输入 0–100 的数值。"};const s=Number(n);return Number.isFinite(s)?s<0||s>100?{ok:!1,error:`照明调光目标值 ${s} 超出允许范围（0–100%）。`}:{ok:!0,value:s}:{ok:!1,error:`无效的照明调光目标值「${n}」，请输入 0–100 的数值。`}}if(e==="hvac.setpoint"){if(!n)return{ok:!1,error:"空调设定温度不能为空，请输入 16–32°C 的数值。"};const s=Number(n);return Number.isFinite(s)?s<16||s>32?{ok:!1,error:`空调设定温度 ${s}°C 超出允许范围（16–32°C）。`}:{ok:!0,value:s}:{ok:!1,error:`无效的空调设定温度「${n}」，请输入 16–32°C 的数值。`}}if(!n)return{ok:!1,error:`指令 ${e} 的目标值不能为空。`};const o=Number(n);return Number.isFinite(o)?{ok:!0,value:o}:{ok:!1,error:`指令 ${e} 的目标值「${n}」无效。`}}function Ac(e,t){const n=e.floors.find(i=>i.id===t);if(!n)return t;const o=e.buildings.find(i=>i.id===n.buildingId);return[(o?e.projects.find(i=>i.id===o.projectId):void 0)?.name,o?.name,n.name].filter(Boolean).join(" / ")}function Mc(e,t){const n=e.floors.find(s=>s.id===t);return n?e.buildings.find(s=>s.id===n.buildingId)?.projectId??"":""}function Di(e,t){if(t.level==="floor"&&e.floors.some(o=>o.id===t.floorId)){const o=e.floors.find(l=>l.id===t.floorId),s=e.buildings.find(l=>l.id===o.buildingId);return{projectId:s?.projectId??"",scopeFloorIds:[o.id],defaultCreateFloorId:o.id,scopeLabel:[s?.name,o.name].filter(Boolean).join(" ")||o.name}}if(t.level==="building"&&e.buildings.some(o=>o.id===t.buildingId)){const o=e.buildings.find(i=>i.id===t.buildingId),s=e.floors.filter(i=>i.buildingId===o.id).map(i=>i.id);return{projectId:o.projectId,scopeFloorIds:s,defaultCreateFloorId:s[0]??"",scopeLabel:o.name}}if(t.level==="project"&&e.projects.some(o=>o.id===t.projectId)){const o=e.projects.find(l=>l.id===t.projectId),s=new Set(e.buildings.filter(l=>l.projectId===o.id).map(l=>l.id)),i=e.floors.filter(l=>s.has(l.buildingId)).map(l=>l.id);return{projectId:o.id,scopeFloorIds:i,defaultCreateFloorId:i[0]??"",scopeLabel:o.name}}return{projectId:"",scopeFloorIds:e.floors.map(o=>o.id),defaultCreateFloorId:"",scopeLabel:"全部项目"}}const Mo={projectId:"",calendar:{projectId:"",version:1,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:""},rules:[]};async function _c(e,t,n){let o=Ka();const s=Rn();let i=!1;const l=await t.getSpatialTree(),v=Aa(l,n.scope);let h=Di(v,o),f=h.projectId,p=h.scopeFloorIds,u=h.defaultCreateFloorId,y=h.scopeLabel,g=[],C=Mo,m=[];const k=new Map,c=new Set,L=new Map;function _(){c.clear(),L.forEach(Ne=>Ne()),L.clear()}let ee=0,te=!1,pe=!1,Se="",we="manual",W="balanced",re="all",F=null,ae="",fe=!1,ce="",be="",Le=!1,Me=!1,xe="all",D=null,R="",B="";const X=t.mode==="demo",ve=new Set,Te=new Map;let Ke=0,J="",ge=X?[{id:"ov-hvac-01",name:"东侧实验区 FCU-01",reason:"现场手动设为 22.5°C（剩 2h 18m 自动释放）"}]:[];const he=X?[{id:"cmd-1",at:"今日 12:15",source:"自动排程",device:"西侧办公区主照明",action:"调光 → 50%",status:"verified"},{id:"cmd-2",at:"今日 10:42",source:"条件联动",device:"东侧实验区 FCU-01",action:"节能设定 → 24.5°C",status:"overridden"},{id:"cmd-3",at:"今日 08:12",source:"自动排程",device:"当前楼层空调机组",action:"OSS 动态预冷启动",status:"verified"},{id:"cmd-4",at:"昨日 21:30",source:"自动排程",device:"西侧办公区 VAV-02",action:"夜间关停",status:"timeout"}]:[],ie=X?[{id:"cbm-fcu-01",name:"FCU 滤网清洗与风机轴承检查",equipment:"东侧实验区 FCU-01",runtimeHours:482,thresholdHours:500,enabled:!0,lastReset:"2026-09-14（CMMS 关单自动重置）"},{id:"cbm-vav-02",name:"VAV 执行器行程标定与风阀巡检",equipment:"西侧办公区 VAV-02",runtimeHours:310,thresholdHours:600,enabled:!0,lastReset:"2026-10-02（CMMS 关单自动重置）"}]:[];let G=[];function Y(){return u?k.get(u)??[]:[]}function ue(){return X?[{id:"sch-morning",name:"工作日早间预冷与公区启动",windowLabel:`周一至周五 ｜ ${C.calendar.workdayStart} – ${C.calendar.workdayEnd}（节假日跳过）`,scope:`${y} 全部空调与公区照明`,ossManaged:!0,startHour:8.5,endHour:18.5,enabled:!0},{id:"sch-noon",name:"午间办公区柔光节能（50%）",windowLabel:"周一至周五 ｜ 12:15 – 13:45",scope:`${y} 开放办公区照明`,ossManaged:!1,startHour:12.25,endHour:13.75,enabled:!0},{id:"sch-night",name:"夜间值守巡检与非必要回路关闭",windowLabel:`每日 ｜ ${C.calendar.nightGuardStart} – 次日 ${C.calendar.nightGuardEnd}`,scope:`${y} 非实验室区域`,ossManaged:!1,startHour:21.5,endHour:6.5,enabled:!0}]:[]}let Ye=[];async function ne(){const Ne=++ee,ye=[...p],Ge=f;pe=!0,_();let P=!1;const[q,K,Ie]=await Promise.all([Promise.allSettled(ye.map(le=>t.listScenes(le))),Ge?t.getRuntimeSettings(Ge).catch(()=>(P=!0,Mo)):Promise.resolve(Mo),Promise.allSettled(ye.map(le=>t.getFloorDevices(le)))]);if(te||Ne!==ee)return;ve.clear();const b=[];Ge&&(K.projectId!==Ge||K.rules.some(le=>le.projectId!==Ge))&&(P=!0),Ke=q.filter(le=>le.status==="rejected").length,P&&b.push("项目策略读取失败");const H=new Map;q.forEach((le,O)=>{const $=ye[O];le.status==="fulfilled"&&n.scope.allowedZoneIds?.length&&Ie[O]?.status==="rejected"&&Ke++,le.status==="rejected"&&b.push(`${v.floors.find(U=>U.id===$)?.name??$} 场景读取失败`);const A=Ie[O],Q=new Set(ya(A?.status==="fulfilled"?A.value:[],$,n.scope).map(U=>U.id));if(le.status==="fulfilled")for(const U of le.value)U.floorId!==$||n.scope.allowedZoneIds?.length&&!U.actions.every(nt=>Q.has(nt.deviceId))||H.has(U.id)||H.set(U.id,U)}),g=Array.from(H.values()),C=P?Mo:K,Se=P?"":Ge,k.clear();const ke=[];ye.forEach((le,O)=>{const $=Ie[O];$?.status!=="fulfilled"&&(ve.add(le),b.push(`${v.floors.find(Q=>Q.id===le)?.name??le} 设备读取失败`));const A=$?.status==="fulfilled"?ya($.value,le,n.scope):[];k.set(le,A),ke.push(...A)}),m=ke,J=b.join("；"),(!u||!ye.includes(u))&&(u=h.defaultCreateFloorId);const N=Y();G=[Ao(N[0])],Ye=ue(),pe=!1;for(const[le,O]of Te)ye.includes(O.scene.floorId)?Be(le,O.scene.floorId,Ne):Te.delete(le)}function Be(Ne,ye,Ge){const P=async q=>{const K=Te.get(q);if(te||Ge!==ee||!K||K.scene.floorId!==ye)return;const Ie=++K.revision,b=()=>!te&&Ge===ee&&Te.get(q)===K&&K.revision===Ie;try{const H=await t.getControlBatch(q);if(!b())return;if(H.batchId!==q)throw new Error("返回的回执批次不一致。");const ke=Fi(H,K.scene),N=he.find(le=>le.batchId===q);N&&(N.status=ke),F?.batchId===q&&(F=H),ke!=="pending"&&(Te.delete(q),[...Te.values()].some(le=>le.scene.floorId===ye)||(L.get(ye)?.(),L.delete(ye),c.delete(ye)))}catch(H){if(!b())return;B=H instanceof Error?H.message:"回执读取失败。"}me()};if(!L.has(ye)){const q=t.subscribeFloorEvents(ye,K=>{K.type==="control.receipt.updated"&&P(K.batchId)},()=>{c.delete(ye);for(const[K,Ie]of Te)Ie.scene.floorId===ye&&P(K)},()=>{!te&&Ge===ee&&(c.add(ye),me())});L.set(ye,q)}P(Ne)}await ne();function me(){if(Uo(e,me)||i&&s.deferWhileComposing(me))return;const Ne=ae.trim().toLowerCase(),ye=Ne?g.filter($=>`${$.name} ${$.description}`.toLowerCase().includes(Ne)):g,Ge=C.rules.filter($=>jc.has($.category)),P=re==="all"?Ge:re==="cbm"?[]:Ge.filter($=>$.category===re),q=re==="all"||re==="cbm",K=xe==="issues"?he.filter($=>$.status!=="verified"):he,Ie=qo.find($=>$.id===W)??qo[1],b=n.scope.canControlDevices,H=n.scope.canEditScenes,ke=n.scope.canEditSettings,N=n.scope.activeOverrides.find($=>$.module==="settings"&&$.status==="active");xa(e,"scenes",{scrollContext:[we,o],body:`
          <div class="pacom-workspace-tools">
            ${s.render({placement:"content",tree:v,session:n,scope:o,isOpen:i})}
            <div class="pacom-workspace-actions">
              ${we==="rules"?ke?N?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>':""}
              ${X?`<button type="button" class="pacom-badge ${ge.length>0?"pacom-badge--warning":"pacom-badge--online"}" style="border:0; cursor:pointer; height:26px; padding:0 10px;" data-toggle-overrides="1" title="安全优先级：人工覆盖 > 快捷场景 > 条件联动 > 排程与节能">
                ${ge.length>0?`人工覆盖中：${ge.length} 台 ${Fe("chevron-down",12)}`:`全部自动托管 ${Fe("check",12)}`}
              </button>`:""}
              <button type="button" class="pacom-btn ${Me?"pacom-btn--primary":""}" data-toggle-cmdlog="1">执行日志（${he.length}）</button>
              ${we==="manual"?`<button class="pacom-btn pacom-btn--primary" data-toggle-create="1" ${H?"":"disabled"}>${fe?"收起表单":"+ 新建场景"}</button>`:we==="schedule_oss"?'<button class="pacom-btn" data-go-settings="1">调整工作日历 →</button>':""}
            </div>
        ${Le?`
            <div class="pacom-briefing-pop" style="width:380px;" role="dialog" aria-label="人工覆盖设备管理">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <div>
                  <strong style="font-size:14px; font-weight:500;">人工覆盖中设备（${ge.length}）</strong>
                  <div class="pacom-row-sub">自动排程与节能策略已暂停，释放后恢复托管</div>
                </div>
                <button type="button" class="pacom-drawer-close" data-toggle-overrides="1" aria-label="关闭">${Fe("x",16)}</button>
              </div>
              ${ge.length===0?'<div class="pacom-info-banner">当前无人工覆盖设备，所有可控设备均按自动策略运行。</div>':ge.map($=>`
                        <div class="pacom-receipt-item">
                          <div>
                            <div style="font-weight:500; font-size:13px;">${a($.name)}</div>
                            <div class="pacom-row-sub">${a($.reason)}</div>
                          </div>
                          <button type="button" class="pacom-btn" data-release-one="${a($.id)}" ${b?"":"disabled"}>恢复自动</button>
                        </div>`).join("")}
              ${ge.length>0?`<button type="button" class="pacom-btn pacom-btn--primary" data-release-all-overrides="1" ${b?"":"disabled"}>一键全部恢复自动策略</button>`:""}
            </div>`:""}

          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="场景分类">
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${we==="manual"}" data-scene-tab="manual">快捷场景${Ke===0?`（${g.length}）`:Ke<p.length?`（已读 ${g.length}）`:""}</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${we==="schedule_oss"}" data-scene-tab="schedule_oss">排程与节能</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${we==="rules"}" data-scene-tab="rules">条件联动（${Ge.length+ie.length}）</button>
          </nav>

        ${Me?`
            <aside class="pacom-drawer-side" role="dialog" aria-label="策略指令执行流水">
              <div style="padding:14px 18px; border-bottom:var(--hw) solid var(--pacom-border-subtle); display:flex; justify-content:space-between; align-items:center; gap:8px;">
                <div>
                  <strong style="font-size:15px; font-weight:500;">策略执行日志（Viewing Commands）</strong>
                  <div class="pacom-row-sub">自动排程、联动与场景下发的实时回读流水</div>
                </div>
                <button type="button" class="pacom-drawer-close" data-toggle-cmdlog="1" aria-label="关闭执行日志">${Fe("x",16)}</button>
              </div>
              <div style="padding:10px 18px; border-bottom:var(--hw) solid var(--pacom-border-subtle); display:flex; justify-content:space-between; align-items:center;">
                <div class="pacom-tabs">
                  <button class="pacom-tab" aria-selected="${xe==="all"}" data-log-filter="all">全部（${he.length}）</button>
                  <button class="pacom-tab" aria-selected="${xe==="issues"}" data-log-filter="issues">异常与被覆盖</button>
                </div>
                <span class="pacom-row-sub">共 ${K.length} 条</span>
              </div>
              ${!X&&!K.length?'<p class="pacom-row-sub">本次访问尚无符合条件的执行记录。</p>':""}
              <div style="flex:1; overflow-y:auto; padding:12px 18px; display:flex; flex-direction:column; gap:8px;">
                ${K.map($=>`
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
          ${R?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${a(R)}</span></div>`:""}
          ${c.size?'<div class="pacom-alert-banner" role="status">场景回执连接已中断，重连后核对未完成的设备。</div>':""}
          ${J?`<div class="pacom-alert-banner" role="status">${a(J)} <button class="pacom-btn" data-retry-scenes>重新读取</button></div>`:""}
          ${B?`<div class="pacom-alert-banner">${a(B)}</div>`:""}

          ${we==="manual"?`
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

              ${fe?(()=>{const $=Y();return`
                  <section class="pacom-section">
                    <h2 class="pacom-section-title">新建快捷场景（多设备动作编排）</h2>
                    <form class="pacom-settings-card" data-role="new-scene-form">
                      ${p.length>1||o.level==="all-projects"&&p.length>0?`
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title">目标楼层</span>
                              <span class="pacom-setting-desc">当前为多楼层范围，请明确新场景归属的具体楼层</span>
                            </div>
                            <div class="pacom-setting-control" style="width:min(320px,100%);">
                              <select class="pacom-select" name="createFloorId" data-create-floor aria-label="目标楼层" ${pe?"disabled":""}>
                                <option value="" disabled ${u?"":"selected"}>选择目标楼层</option>
                                ${p.map(A=>`<option value="${a(A)}" ${A===u?"selected":""}>${a(Ac(v,A))}</option>`).join("")}
                              </select>
                            </div>
                          </div>`:""}
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">场景名称与说明</span>
                          <span class="pacom-setting-desc">例如「实验区午休调光」「重要来访接待模式」</span>
                        </div>
                        <div class="pacom-setting-control" style="width:min(460px,100%); gap:8px;">
                          <input class="pacom-input" name="name" value="${a(ce)}" placeholder="场景名称" required />
                          <input class="pacom-input" name="description" value="${a(be)}" placeholder="联动效果说明" required />
                        </div>
                      </div>
                      <div class="pacom-setting-row" style="flex-direction:column; align-items:stretch; gap:8px;">
                        <div style="display:flex; justify-content:space-between; align-items:center;">
                          <span class="pacom-setting-title">联动动作列表（${G.length} 条）</span>
                          <button type="button" class="pacom-btn" data-add-draft-action="1" ${pe||$.length===0?"disabled":""}>+ 添加动作行</button>
                        </div>
                        ${$.length===0?'<div class="pacom-info-banner">当前目标楼层暂无可控设备，无法添加场景动作。</div>':G.map((A,Q)=>{const U=$.find(ot=>ot.id===A.deviceId)??$[0],nt=ql(U);return`
                            <div class="pacom-scene-action-fields">
                              <select class="pacom-select" name="draftDevice-${Q}" data-draft-dev="${Q}" aria-label="目标设备" ${pe?"disabled":""}>
                                ${$.map(ot=>`<option value="${a(ot.id)}" ${ot.id===A.deviceId?"selected":""}>${a(ot.name)}</option>`).join("")}
                              </select>
                              <select class="pacom-select" name="draftCommand-${Q}" data-draft-cmd="${Q}" aria-label="执行指令" ${pe?"disabled":""}>
                                ${nt.map(ot=>`<option value="${ot.value}" ${A.command===ot.value?"selected":""}>${a(ot.label)}</option>`).join("")}
                              </select>
                              <input class="pacom-input" name="draftTargetValue-${Q}" data-draft-val="${Q}" value="${a(A.targetValue)}" placeholder="目标值" aria-label="目标值" ${pe?"disabled":""} />
                              <button type="button" class="pacom-btn pacom-btn--ghost" data-del-draft-action="${Q}" ${G.length<=1?"disabled":""}>移除</button>
                            </div>`}).join("")}
                      </div>
                      <div class="pacom-setting-row" style="justify-content:flex-end;">
                        <button class="pacom-btn" type="button" data-toggle-create="1">取消</button>
                        <button class="pacom-btn pacom-btn--primary" type="submit" ${!H||pe||!u||$.length===0?"disabled":""}>保存场景</button>
                      </div>
                    </form>
                  </section>`})():""}

              <div class="pacom-table-toolbar" style="padding:0; border:0;">
                <input class="pacom-input" name="sceneSearch" style="max-width:300px;" data-scene-search placeholder="搜索快捷场景名称或说明…" value="${a(ae)}" aria-label="搜索快捷场景" />
                <span class="pacom-row-sub">${Ke?"已读取的场景":`共 ${ye.length} 个一键场景`}</span>
              </div>

              <div class="pacom-scene-grid">
                ${ye.length===0?`<div class="pacom-card" style="grid-column:1/-1;"><div class="pacom-empty-state"><strong>${Ke?"当前范围的场景尚未读全":"暂无匹配场景"}</strong><span>可清空搜索条件或点击右上角新建快捷场景。</span></div></div>`:ye.map($=>{const A=Ec($),Q=$.actions.slice(0,3).map(U=>{const nt=m.find(ft=>ft.id===U.deviceId)?.name.replace(/^东侧实验区\s*|^西侧办公区\s*/,"")??U.deviceId,ot=U.command==="lighting.dimming"?`亮度 ${U.targetValue}%`:U.command==="hvac.setpoint"?`设温 ${U.targetValue}°C`:U.targetValue?"开启":"关闭";return`<span class="pacom-badge pacom-badge--neutral">${a(nt)} → ${a(ot)}</span>`}).join("");return`
                            <section class="pacom-card" style="gap:10px;">
                              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                                <strong style="font-size:15px; font-weight:500;">${a($.name)}</strong>
                                <div style="display:flex; gap:4px; flex-wrap:wrap;">
                                  ${A.map(U=>`<span class="pacom-badge pacom-badge--accent">${a(U)}</span>`).join("")}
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
              </div>`:we==="schedule_oss"?X?`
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
                    <span class="pacom-kpi-delta">当前人工覆盖挂起：${ge.length} 台</span>
                  </div>
                </div>

                <section class="pacom-section">
                  <div class="pacom-section-head">
                    <h2 class="pacom-section-title">智能启停节能策略（OSS）</h2>
                    <span class="pacom-row-sub">作用于下方标记为「OSS 托管」的排程</span>
                  </div>
                  <div class="pacom-mode-grid">
                    ${qo.map($=>`
                      <button type="button" class="pacom-mode-card" aria-pressed="${W===$.id}" data-oss-mode="${$.id}" ${b?"":"disabled"}>
                        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                          <strong style="font-size:15px; font-weight:500;">${$.title}</strong>
                          <span class="pacom-badge ${W===$.id?"pacom-badge--online":"pacom-badge--neutral"}">${W===$.id?"当前生效":$.badge}</span>
                        </div>
                        <span class="pacom-setting-desc">${$.desc}</span>
                        <span class="pacom-row-sub" style="margin-top:4px; color:var(--pacom-text-primary); font-weight:500;">${$.estSaving}</span>
                      </button>`).join("")}
                  </div>
                </section>

                <section class="pacom-section">
                  <div class="pacom-section-head">
                    <h2 class="pacom-section-title">${a(y)} 自动排程时间表</h2>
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
                          ${Ye.map($=>`
                              <tr>
                                <td>
                                  <div style="font-weight:500; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                    <span>${a($.name)}</span>
                                    ${$.ossManaged?'<span class="pacom-badge pacom-badge--accent">OSS 托管</span>':""}
                                  </div>
                                  <div class="pacom-row-sub">${a($.windowLabel)}</div>
                                </td>
                                <td>${Lc($.startHour,$.endHour,$.enabled)}</td>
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
                      ${["all","lighting","hvac","alarm_rules","cbm"].map($=>{const A=$==="all"?"全部":Mi[$]??$,Q=$==="all"?Ge.length+ie.length:$==="cbm"?ie.length:Ge.filter(U=>U.category===$).length;return`
                            <button type="button" class="pacom-count-pill" aria-pressed="${re===$}" data-rule-cat="${$}">
                              <span>${A}</span><span class="pacom-count-num">${Q}</span>
                            </button>`}).join("")}
                    </div>
                  </div>
                  <div class="pacom-settings-card">
                    ${P.map($=>{const A=D===$.id;return`
                          <div class="pacom-setting-row" style="flex-direction:column; align-items:stretch; gap:10px;">
                            <div style="display:flex; align-items:center; justify-content:space-between; gap:16px; flex-wrap:wrap;">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">
                                  <span class="pacom-badge pacom-badge--accent">${a(Mi[$.category]??$.category)}</span>
                                  <span>${a($.name)}</span>
                                  <span class="pacom-badge pacom-badge--neutral">v${$.version}</span>
                                </span>
                                <span class="pacom-setting-desc">${a($.summary)} ｜ 范围：${a($.scopeLabel)} ｜ 回执：${a($.receiptSummary??"暂无回执")}</span>
                              </div>
                              <div class="pacom-setting-control">
                                <button type="button" class="pacom-btn pacom-btn--ghost" data-expand-rule="${a($.id)}">${A?"收起逻辑":"查看逻辑"}</button>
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
                            ${A?`
                                <div class="pacom-control-box" style="gap:6px; font-size:12px;">
                                  ${X?`<div><strong>IF 触发条件：</strong>${$.category==="hvac"?"室外气象/室内 CO₂ 连续 10 分钟超出舒适基线":$.category==="lighting"?"功能区连续 15 分钟无人占用且照度 > 350 lx":"监测点连续 3 个心跳周期越限或断流"}</div>
                                  <div><strong>THEN 执行动作：</strong>自动下发边界内节能指令并等待网关逐设备回读（人工覆盖状态自动跳过）</div>`:`<div>${a($.summary)}</div>`}
                                  <div class="pacom-row-sub">作用范围：${a($.scopeLabel)} ｜ 当前版本：v${$.version} ｜ 最近同步：${a($.receiptSummary??"暂无回执")}</div>
                                </div>`:""}
                          </div>`}).join("")}
                    ${q?ie.map($=>{const A=Math.min(100,Math.round($.runtimeHours/$.thresholdHours*100));return`
                                <div class="pacom-setting-row">
                                  <div class="pacom-setting-meta" style="gap:6px;">
                                    <span class="pacom-setting-title">
                                      <span class="pacom-badge pacom-badge--online">工时维保 CBM</span>
                                      <span>${a($.name)}</span>
                                      <span class="pacom-badge ${A>=90?"pacom-badge--warning":"pacom-badge--neutral"}">${$.runtimeHours} / ${$.thresholdHours} h（${A}%）</span>
                                    </span>
                                    <div class="pacom-progress-track" style="max-width:340px;">
                                      <div class="pacom-progress-fill" style="width:${A}%; background:${A>=90?"var(--pacom-status-warning)":"var(--pacom-status-online)"};"></div>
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
    `}),s.bind(e,{onToggle:()=>{i=!i,me(),i&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{i=!1},onPick:$=>{o=$,i=!1,h=Di(v,$),f=h.projectId,p=h.scopeFloorIds,u=h.defaultCreateFloorId,y=h.scopeLabel,F=null,X||(he.length=0),Te.clear(),J="",R="",B="",pe=!0,me(),ne().then(()=>me())}}),e.querySelectorAll("[data-scene-tab]").forEach($=>{$.addEventListener("click",()=>{we=$.dataset.sceneTab??"manual",R="",me()})}),e.querySelectorAll("[data-toggle-overrides]").forEach($=>{$.addEventListener("click",()=>{Le=!Le,me()})}),e.querySelector("[data-release-all-overrides]")?.addEventListener("click",()=>{b&&(ge=[],R="已释放全部人工覆盖设备，自动节能策略已恢复托管。",me())}),e.querySelectorAll("[data-release-one]").forEach($=>{$.addEventListener("click",()=>{if(!b)return;const A=$.dataset.releaseOne;ge=ge.filter(Q=>Q.id!==A),R="已恢复该设备的自动策略托管。",me()})}),e.querySelectorAll("[data-toggle-cmdlog]").forEach($=>{$.addEventListener("click",()=>{Me=!Me,me()})}),e.querySelectorAll("[data-log-filter]").forEach($=>{$.addEventListener("click",()=>{xe=$.dataset.logFilter??"all",me()})}),e.querySelector("[data-close-batch]")?.addEventListener("click",()=>{F=null,me()}),e.querySelector("[data-go-settings]")?.addEventListener("click",()=>{window.location.hash="#settings"}),e.querySelectorAll("[data-oss-mode]").forEach($=>{$.addEventListener("click",()=>{if(!b)return;const A=$.dataset.ossMode;if(!A)return;W=A;const Q=qo.find(U=>U.id===A);R=`已切换至「${Q?.title??A}」模式（明日预测启动 ${Q?.predictedStart??""}）。`,me()})}),e.querySelectorAll("[data-toggle-schedule]").forEach($=>{$.addEventListener("click",()=>{if(!b)return;const A=$.dataset.toggleSchedule,Q=Ye.find(U=>U.id===A);Q&&(Q.enabled=!Q.enabled,R=`排程「${Q.name}」已${Q.enabled?"恢复启用":"临时暂停"}。`,me())})}),e.querySelectorAll("[data-rule-cat]").forEach($=>{$.addEventListener("click",()=>{re=$.dataset.ruleCat??"all",me()})}),e.querySelectorAll("[data-expand-rule]").forEach($=>{$.addEventListener("click",()=>{const A=$.dataset.expandRule??null;D=D===A?null:A,me()})}),e.querySelectorAll("[data-toggle-cbm]").forEach($=>{$.addEventListener("click",()=>{if(!ke)return;const A=ie.find(Q=>Q.id===$.dataset.toggleCbm);A&&(A.enabled=!A.enabled,R=`工时维保规则「${A.name}」已${A.enabled?"启用":"停用"}。`,me())})}),e.querySelectorAll("[data-toggle-strategy-rule]").forEach($=>{$.addEventListener("click",async()=>{const A=f,Q=ee,U=$.dataset.toggleStrategyRule,nt=C.rules.find(ot=>ot.id===U&&ot.projectId===A);if(!(!ke||!nt||pe||Se!==A||o.level==="all-projects")){B="";try{if(await t.toggleRuntimeRule(nt.id,$.dataset.ruleNext==="true",nt.version),te||Q!==ee)return;const ot=await t.getRuntimeSettings(A);if(te||Q!==ee)return;if(ot.projectId!==A||ot.rules.some(ft=>ft.projectId!==A))throw new Error("返回的规则范围与当前项目不一致。");C=ot,R="条件联动规则已更新。"}catch(ot){if(te||Q!==ee)return;B=ot instanceof Error?ot.message:String(ot)}me()}})}),e.querySelectorAll("[data-toggle-create]").forEach($=>{$.addEventListener("click",()=>{!H&&!fe||(fe=!fe,me())})}),e.querySelector("[data-create-floor]")?.addEventListener("change",$=>{const A=$.currentTarget.value;if(p.includes(A)){u=A;const Q=Y();G=[Ao(Q[0])],B="",me()}});const le=e.querySelector('[data-role="new-scene-form"]');le?.querySelector('input[name="name"]')?.addEventListener("input",$=>{ce=$.currentTarget.value}),le?.querySelector('input[name="description"]')?.addEventListener("input",$=>{be=$.currentTarget.value}),e.querySelector("[data-add-draft-action]")?.addEventListener("click",()=>{if(!H||pe)return;const $=Y();G.push(Ao($[0])),me()}),e.querySelectorAll("[data-del-draft-action]").forEach($=>{$.addEventListener("click",()=>{if(!H)return;const A=Number($.dataset.delDraftAction);G.length>1&&(G.splice(A,1),me())})}),e.querySelectorAll("[data-draft-dev]").forEach($=>{$.addEventListener("change",()=>{if(!H)return;const A=G[Number($.dataset.draftDev)];if(!A)return;A.deviceId=$.value;const Q=Y().find(U=>U.id===$.value);if(Q&&!_i(Q,A.command).ok){const U=Ao(Q);A.command=U.command,A.targetValue=U.targetValue}me()})}),e.querySelectorAll("[data-draft-cmd]").forEach($=>{$.addEventListener("change",()=>{if(!H)return;const A=G[Number($.dataset.draftCmd)];A&&(A.command=$.value)})}),e.querySelectorAll("[data-draft-val]").forEach($=>{$.addEventListener("change",()=>{if(!H)return;const A=G[Number($.dataset.draftVal)];A&&(A.targetValue=$.value)})});const O=e.querySelector("[data-scene-search]");Ca(O,$=>{const A=$.currentTarget,Q=A.selectionStart??A.value.length;ae=A.value,me();const U=e.querySelector("[data-scene-search]");U&&(U.focus(),U.setSelectionRange(Q,Q))}),e.querySelector("[data-retry-scenes]")?.addEventListener("click",()=>void ne().then(me)),e.querySelectorAll("[data-exec-scene]").forEach($=>{$.addEventListener("click",async()=>{if(!b)return;B="";const A=g.find(U=>U.id===$.dataset.execScene),Q=ee;try{if(!A||pe||ve.has(A.floorId)||$.disabled)return;$.disabled=!0;const U=await t.executeScene(A.id);if(te||Q!==ee)return;const nt=Fi(U,A);nt==="pending"&&(Te.set(U.batchId,{scene:A,revision:0}),Be(U.batchId,A.floorId,Q)),F=U,A.lastExecutedAt=U.createdAt,he.unshift({id:`cmd-${Date.now()}`,batchId:F.batchId,at:"刚刚",source:"快捷场景",device:A?.name??"快捷场景",action:`${F.receipts.length} 台设备联动下发`,status:nt}),me()}catch(U){if(te||Q!==ee)return;B=U instanceof Error?U.message:String(U),me()}})}),e.querySelector('[data-role="new-scene-form"]')?.addEventListener("submit",async $=>{if($.preventDefault(),!H||pe)return;const A=new FormData($.currentTarget);ce=String(A.get("name")??ce),be=String(A.get("description")??be),B="";const Q=u,U=Q?Mc(v,Q):"";if(!U||!Q||!p.includes(Q)){B="当前无可用的已授权项目或楼层，无法创建场景。",me();return}const nt=Y(),ot=[];for(let ft=0;ft<G.length;ft++){const Xe=G[ft];if(!Xe.deviceId){B=`第 ${ft+1} 条动作未选择有效目标设备。`,me();return}const st=nt.find(Nt=>Nt.id===Xe.deviceId);if(!st||st.floorId&&st.floorId!==Q){B=`第 ${ft+1} 条动作的目标设备不属于当前目标楼层，请重新选择。`,me();return}const Ue=_i(st,Xe.command);if(!Ue.ok){B=`第 ${ft+1} 条动作指令与设备能力不匹配：${Ue.error}`,me();return}const xt=qc(Xe.command,Xe.targetValue);if(!xt.ok){B=`第 ${ft+1} 条动作参数无效：${xt.error}`,me();return}ot.push({deviceId:Xe.deviceId,command:Xe.command,targetValue:xt.value})}try{await t.createScene({projectId:U,floorId:Q,name:ce,description:be,actions:ot}),ce="",be="",await ne(),fe=!1,R=`快捷场景已保存（共绑定 ${ot.length} 条联动动作）。`,me()}catch(ft){B=ft instanceof Error?ft.message:String(ft),me()}})}me();const Oe=()=>{te||(te=!0,window.removeEventListener("hashchange",Oe),ee+=1,_())};return window.addEventListener("hashchange",Oe,{once:!0}),Oe}const zi={calendar:{label:"工作时间",icon:"calendar",subtitle:"配置工作日作息时段、夜间值守窗口、法定节假日跳过与特殊例外日期。"},energy_weather:{label:"能耗计费",icon:"zap",subtitle:"维护室外气象数据源、计费与能效面积、电价计费模式及区域电网碳排放因子。"},guardrails:{label:"控制参数",icon:"shield-check",subtitle:"设定空调温区安全限值、人工覆盖自动释放时长、指令回读超时及默认参数模板。"},notifications:{label:"消息通知",icon:"bell",subtitle:"管理每日晨间简报、夜间静默免打扰、按工作组分流推送及超时自动派单规则。"}};function Jn(e,t){return e.length===0?'<div class="pacom-empty-state"><strong>暂无关联策略项</strong><span>当前分类下尚未绑定后台规则。</span></div>':e.map(n=>`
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
      </div>`).join("")}async function Fc(e,t,n){let o="calendar",s=Ka();const i=Rn();let l=!1;const v=Aa(await t.getSpatialTree(),n.scope);function h(xe){return xe.level!=="all-projects"&&v.projects.some(D=>D.id===xe.projectId)?xe.projectId:""}function f(xe=""){return{projectId:xe,calendar:{projectId:xe,version:1,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:""},rules:[]}}function p(xe){const D=v.projects.find(Ke=>Ke.id===xe)?.name??"当前项目",B=v.buildings.filter(Ke=>Ke.projectId===xe)[0],X=B?v.floors.find(Ke=>Ke.buildingId===B.id):void 0,ve=B?`${D} / ${B.name}`:D,Te=B&&X?`${B.name} ${X.name}`:ve;return[{id:"nr-1",groupName:"暖通运维组",scope:ve,severity:"严重与重要",channels:"短信 + 站内",enabled:!0},{id:"nr-2",groupName:"强电照明组",scope:Te,severity:"仅严重告警",channels:"站内 + 邮件",enabled:!0},{id:"nr-3",groupName:"园区物业值班组",scope:`${D}（全项目）`,severity:"全部告警",channels:"站内横幅",enabled:!0}]}let u=h(s),y="",g=0,C=!1,m="",k=f(""),c=k.calendar.workdayStart,L=k.calendar.workdayEnd,_=!0,ee=[];const te=[{id:"sd-1",date:"2026-11-28",label:"实验室周末科研加班",mode:"保持工作日工况"}];let pe="flat";const Se=t.mode!=="demo",we={weatherSource:"regional_station",billingArea:"34656.3",tariffYuan:"0.86",tariffPeak:"1.18",tariffFlat:"0.78",tariffValley:"0.36",carbonFactor:"0.5271"},W={minTemp:"20",maxTemp:"27",overrideAutoRelease:"4h",readbackTimeoutSec:"10"},re={enabled:!0,delayMin:"15",defaultGroup:"暖通运维组",deduplicate:!0},F={dailyDigest:!0,dailyDigestTime:"08:30",quietHours:!0};let ae=p(u),fe="",ce="";async function be(xe,D=!0){const R=++g;if(u=xe,y="",C=!!xe,m="",ee=[],fe="",ce="",ae=p(xe),!xe){k=f(""),c=k.calendar.workdayStart,L=k.calendar.workdayEnd,C=!1,Me();return}D&&Me();try{const B=await t.getRuntimeSettings(xe);if(R!==g||u!==xe)return;k={...B,projectId:xe,calendar:{...B.calendar,projectId:xe}},y=xe,c=k.calendar.workdayStart,L=k.calendar.workdayEnd,C=!1,Me()}catch(B){if(R!==g||u!==xe)return;const X=ra(B);y="",k=f(""),C=!1,m=X.status==="forbidden"?"当前账号无权查看该项目运行设置（403）":`运行设置加载失败：${X.detail}`,Me()}}function Le(){return`
      <nav class="pacom-unified-rail" aria-label="运行设置菜单">
          ${["calendar","energy_weather","guardrails","notifications"].map(D=>{const R=zi[D];return`
                <button type="button" class="pacom-unified-item" aria-current="${o===D}" data-stab="${D}">
                  ${Fe(R.icon,16)}
                  <span>${R.label}</span>
                </button>`}).join("")}
      </nav>
    `}function Me(){if(l&&i.deferWhileComposing(Me))return;const xe=!!u&&!C&&!m&&y===u&&k.projectId===u,D=n.scope.canEditSettings&&xe,R=n.scope.activeOverrides.find(J=>J.module==="settings"&&J.status==="active"),B=v.projects.find(J=>J.id===u)?.name??"当前项目",X=xe?k.rules.filter(J=>J.category==="weather_area"):[],ve=xe?k.rules.filter(J=>J.category==="metering_carbon"):[],Te=xe?k.rules.filter(J=>J.category==="templates"):[],Ke=zi[o];xa(e,"settings",{scrollContext:[o,u,s],menu:Le(),status:C?'<span class="pacom-badge pacom-badge--neutral">正在加载…</span>':n.scope.canEditSettings?R?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>',body:`
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head">
                <h2 class="pacom-unified-title">${Ke.label}</h2>
                <p class="pacom-unified-subtitle">${Ke.subtitle}</p>
              </div>
              ${i.render({placement:"content",tree:v,session:n,scope:s,maxGranularity:"project",isOpen:l})}
              ${R?`<div class="pacom-banner pacom-banner--ok">
                      <div class="pacom-banner-text">
                        <span class="pacom-banner-title">临时提权生效中（运行设置 ｜ ${R.durationHours}h）</span>
                        <span class="pacom-banner-sub">审批人：${a(R.approvedBy)} ｜ 到期自动收回：${a(R.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${a(R.reason)}</span>
                      </div>
                    </div>`:""}
              ${fe?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${a(fe)}</span></div>`:""}
              ${m?`<div class="pacom-alert-banner">${a(m)}</div>`:""}
              ${ce?`<div class="pacom-alert-banner">${a(ce)}</div>`:""}

              ${u?o==="calendar"?`
                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">工作时间与夜间值守基准</h2>
                      <span class="pacom-badge pacom-badge--neutral">${xe?`版本 v${k.calendar.version}`:C?"加载中…":"未就绪"}</span>
                    </div>
                    <div class="pacom-settings-card">
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">工作日上班 / 下班时间</span>
                          <span class="pacom-setting-desc">驱动「场景 → 排程与节能」早间预冷及公区照明启停；晚于 21:30 将自动提示交叠冲突</span>
                        </div>
                        <div class="pacom-setting-control">
                          <input class="pacom-input" name="calWorkdayStart" style="width:116px;" type="time" data-cal-start value="${a(c)}" aria-label="工作日上班时间" ${D?"":"disabled"} />
                          <span class="pacom-row-sub">至</span>
                          <input class="pacom-input" name="calWorkdayEnd" style="width:116px;" type="time" data-cal-end value="${a(L)}" aria-label="工作日下班时间" ${D?"":"disabled"} />
                        </div>
                      </div>
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">夜间值守巡检窗口（服务端下发）</span>
                          <span class="pacom-setting-desc">当前日历接口仅保存工作日起止时间，夜间值守窗口按服务端回读展示。</span>
                        </div>
                        <div class="pacom-setting-control">
                          <input class="pacom-input" name="calNightGuardStart" style="width:116px;" type="time" data-night-start value="${a(k.calendar.nightGuardStart)}" aria-label="夜间值守开始" disabled />
                          <span class="pacom-row-sub">至次日</span>
                          <input class="pacom-input" name="calNightGuardEnd" style="width:116px;" type="time" data-night-end value="${a(k.calendar.nightGuardEnd)}" aria-label="夜间值守结束" disabled />
                        </div>
                      </div>
${Se?'<div class="pacom-row-sub">节假日与例外日期尚未接入。</div>':`                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">自动跳过中国法定节假日</span>
                          <span class="pacom-setting-desc">节假日期间自动挂起工作日早间启动排程，避免无人空转耗能</span>
                        </div>
                        <div class="pacom-setting-control">
                          <span class="pacom-row-sub">${_?"已开启":"已关闭"}</span>
                          <button type="button" class="pacom-switch" role="switch" aria-checked="${_}" data-toggle-holiday="1" aria-label="自动跳过法定节假日" ${D?"":"disabled"}>
                            <span class="pacom-switch-thumb"></span>
                          </button>
                        </div>
                      </div>
`}
                      <div class="pacom-setting-row" style="justify-content:flex-end;">
                        <button class="pacom-btn" data-preview-impact="1" ${xe?"":"disabled"}>预览受影响规则</button>
                        <button class="pacom-btn pacom-btn--primary" data-save-cal="1" ${D?"":"disabled"}>保存并校验版本</button>
                      </div>
                    </div>
                  </section>

${Se?"":`                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">特殊例外日期（加班 / 接待覆盖默认日历）</h2>
                      <span class="pacom-row-sub">共 ${te.length} 条</span>
                    </div>
                    <div class="pacom-settings-card">
                      ${te.map(J=>`
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title"><span>${a(J.date)}</span><span class="pacom-badge pacom-badge--accent">${a(J.mode)}</span></span>
                              <span class="pacom-setting-desc">${a(J.label)}</span>
                            </div>
                            <button type="button" class="pacom-btn pacom-btn--ghost" data-del-sd="${a(J.id)}" ${D?"":"disabled"}>移除</button>
                          </div>`).join("")}
                      <form data-add-sd-form class="pacom-setting-row pacom-calendar-exception">
                        <input class="pacom-input" name="date" type="date" required ${D?"":"disabled"} />
                        <input class="pacom-input" name="label" placeholder="说明（如：重要接待日 / 实验加班）" required ${D?"":"disabled"} />
                        <select class="pacom-select" name="mode" ${D?"":"disabled"}>
                          <option value="保持工作日工况">保持工作日工况</option>
                          <option value="全天节能值守">全天节能值守</option>
                        </select>
                        <button class="pacom-btn" type="submit" ${D?"":"disabled"}>+ 添加例外</button>
                      </form>
                    </div>
                  </section>`}

                  ${ee.length>0?`
                      <section class="pacom-section">
                        <div class="pacom-section-head">
                          <h2 class="pacom-section-title">受影响的定时与夜间规则预览</h2>
                          <span class="pacom-row-sub">共 ${ee.length} 条</span>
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
                                ${ee.map(J=>`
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
                      </section>`:""}`:Se?`<section class="pacom-section"><p class="pacom-empty-state" role="status">${o==="energy_weather"?"计费、气象基准参数尚未接入。":o==="guardrails"?"控制保护参数尚未接入。":"通知路由尚未接入。"}</p>${o==="energy_weather"?Jn([...X,...ve],D):o==="guardrails"?Jn(Te,D):""}</section>`:o==="energy_weather"?`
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
                            <select class="pacom-select" name="energyWeatherSource" data-energy-field="weatherSource" aria-label="室外气象数据源" ${!D||Se?"disabled":""}>
                              <option value="regional_station" ${we.weatherSource==="regional_station"?"selected":""}>区域气象站实况</option>
                              <option value="campus_sensor" ${we.weatherSource==="campus_sensor"?"selected":""}>园区屋顶自建气象站</option>
                            </select>
                          </div>
                        </div>
                        <div class="pacom-setting-row">
                          <div class="pacom-setting-meta">
                            <span class="pacom-setting-title">${a(B)}计费与能效面积（m²）</span>
                            <span class="pacom-setting-desc">用于计算单位面积能耗（EUI，kWh/m²）</span>
                          </div>
                          <div class="pacom-setting-control">
                            <input class="pacom-input" name="energyBillingArea" style="width:150px;" type="number" step="0.1" data-energy-field="billingArea" value="${a(we.billingArea)}" aria-label="计费面积" ${D?"":"disabled"} />
                          </div>
                        </div>
                        ${Jn(X,D)}
                      </div>
                    </section>

                    <section class="pacom-section">
                      <div class="pacom-section-head">
                        <h2 class="pacom-section-title">电价与碳排口径</h2>
                        <div class="pacom-tabs">
                          <button class="pacom-tab" aria-selected="${pe==="flat"}" data-tariff-mode="flat">单一综合电价</button>
                          <button class="pacom-tab" aria-selected="${pe==="tou"}" data-tariff-mode="tou">峰平谷分时电价</button>
                        </div>
                      </div>
                      <div class="pacom-settings-card">
                        ${pe==="flat"?`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">综合电价参考（元 / kWh）</span>
                                <span class="pacom-setting-desc">用于数据分析中的月度节能金额估算</span>
                              </div>
                              <div class="pacom-setting-control">
                                <input class="pacom-input" name="energyTariffYuan" style="width:120px;" type="number" step="0.01" data-energy-field="tariffYuan" value="${a(we.tariffYuan)}" aria-label="综合电价" ${D?"":"disabled"} />
                              </div>
                            </div>`:`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">峰 / 平 / 谷分时电价（元 / kWh）</span>
                                <span class="pacom-setting-desc">峰段 10:00–12:00 / 14:00–19:00 ｜ 谷段 00:00–08:00，同步支撑峰谷负荷测算</span>
                              </div>
                              <div class="pacom-setting-control" style="gap:6px;">
                                <span class="pacom-row-sub">峰</span><input class="pacom-input" name="energyTariffPeak" style="width:74px;" type="number" step="0.01" data-energy-field="tariffPeak" value="${a(we.tariffPeak)}" aria-label="峰段电价" ${D?"":"disabled"} />
                                <span class="pacom-row-sub">平</span><input class="pacom-input" name="energyTariffFlat" style="width:74px;" type="number" step="0.01" data-energy-field="tariffFlat" value="${a(we.tariffFlat)}" aria-label="平段电价" ${D?"":"disabled"} />
                                <span class="pacom-row-sub">谷</span><input class="pacom-input" name="energyTariffValley" style="width:74px;" type="number" step="0.01" data-energy-field="tariffValley" value="${a(we.tariffValley)}" aria-label="谷段电价" ${D?"":"disabled"} />
                              </div>
                            </div>`}
                        <div class="pacom-setting-row">
                          <div class="pacom-setting-meta">
                            <span class="pacom-setting-title">区域电网碳排放因子</span>
                            <span class="pacom-setting-desc">按所选电网最新公布系数自动换算 kgCO₂e</span>
                          </div>
                          <div class="pacom-setting-control">
                            <select class="pacom-select" name="energyCarbonFactor" data-energy-field="carbonFactor" aria-label="电网碳排放因子" ${D?"":"disabled"}>
                              <option value="0.5271" ${we.carbonFactor==="0.5271"?"selected":""}>南方电网 0.5271 kgCO₂/kWh</option>
                              <option value="0.5703" ${we.carbonFactor==="0.5703"?"selected":""}>全国电网均值 0.5703 kgCO₂/kWh</option>
                            </select>
                          </div>
                        </div>
                        ${Jn(ve,D)}
                        <div class="pacom-setting-row" style="justify-content:flex-end; gap:10px;">
                          ${Se?'<span class="pacom-row-sub">口径参数待后端持久化接口对接，当前只读</span>':""}
                          <button class="pacom-btn pacom-btn--primary" data-save-energy="1" ${!D||Se?"disabled":""}>保存口径参数</button>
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
                              <input class="pacom-input" name="guardMinTemp" style="width:72px;" type="number" data-guard-field="minTemp" value="${a(W.minTemp)}" aria-label="最低设定温度" ${D?"":"disabled"} />
                              <span class="pacom-row-sub">至</span>
                              <input class="pacom-input" name="guardMaxTemp" style="width:72px;" type="number" data-guard-field="maxTemp" value="${a(W.maxTemp)}" aria-label="最高设定温度" ${D?"":"disabled"} />
                              <span class="pacom-row-sub">°C</span>
                            </div>
                          </div>
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title">人工覆盖自动释放时长</span>
                              <span class="pacom-setting-desc">手动控设备进入「人工覆盖」后，到达时长自动交回自动策略，避免整周忘关</span>
                            </div>
                            <div class="pacom-setting-control">
                              <select class="pacom-select" name="guardOverrideAutoRelease" data-guard-field="overrideAutoRelease" aria-label="人工覆盖自动释放时长" ${D?"":"disabled"}>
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
                              <input class="pacom-input" name="guardReadbackTimeoutSec" style="width:90px;" type="number" min="3" max="60" data-guard-field="readbackTimeoutSec" value="${a(W.readbackTimeoutSec)}" aria-label="回读超时阈值" ${D?"":"disabled"} />
                              <span class="pacom-row-sub">秒</span>
                            </div>
                          </div>
                          <div class="pacom-setting-row" style="justify-content:flex-end; gap:10px;">
                            ${Se?'<span class="pacom-row-sub">保护参数待后端持久化接口对接，当前只读</span>':""}
                            <button class="pacom-btn pacom-btn--primary" data-save-guard="1" ${!D||Se?"disabled":""}>保存控制参数</button>
                          </div>
                        </div>
                      </section>

                      <section class="pacom-section">
                        <div class="pacom-section-head">
                          <h2 class="pacom-section-title">标准设备参数模板</h2>
                          <span class="pacom-row-sub">新设备入网时一键套用统一控制口径</span>
                        </div>
                        <div class="pacom-settings-card">
                          ${Jn(Te,D)}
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
                              <input class="pacom-input" name="dailyDigestTime" style="width:116px;" type="time" data-digest-time value="${a(F.dailyDigestTime)}" aria-label="每日简报发送时间" ${D?"":"disabled"} />
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${F.dailyDigest}" data-notify-key="dailyDigest" aria-label="每日运行简报" ${D?"":"disabled"}>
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
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${F.quietHours}" data-notify-key="quietHours" aria-label="夜间静默免打扰" ${D?"":"disabled"}>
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
                              <input class="pacom-input" name="autoWoDelayMin" style="width:72px;" type="number" data-auto-wo="delayMin" value="${a(re.delayMin)}" aria-label="自动派单延迟分钟数" ${D?"":"disabled"} />
                              <span class="pacom-row-sub">分钟</span>
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${re.enabled}" data-toggle-autowo="enabled" aria-label="开启严重告警自动转工单" ${D?"":"disabled"}>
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
                              <select class="pacom-select" name="autoWoDefaultGroup" data-auto-wo="defaultGroup" aria-label="默认处理组" ${D?"":"disabled"}>
                                <option value="暖通运维组" ${re.defaultGroup==="暖通运维组"?"selected":""}>暖通运维组</option>
                                <option value="强电照明组" ${re.defaultGroup==="强电照明组"?"selected":""}>强电照明组</option>
                                <option value="园区物业值班组" ${re.defaultGroup==="园区物业值班组"?"selected":""}>园区物业值班组</option>
                              </select>
                              <span class="pacom-row-sub">防重</span>
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${re.deduplicate}" data-toggle-autowo="deduplicate" aria-label="已有未结工单不重复建单" ${D?"":"disabled"}>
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
                                ${ae.map(J=>`
                                    <tr>
                                      <td><strong>${a(J.groupName)}</strong></td>
                                      <td>${a(J.scope)}</td>
                                      <td><span class="pacom-badge pacom-badge--neutral">${a(J.severity)}</span></td>
                                      <td><span class="pacom-badge pacom-badge--accent">${a(J.channels)}</span></td>
                                      <td style="text-align:right;">
                                        <button type="button" class="pacom-switch" role="switch" aria-checked="${J.enabled}" data-toggle-nr="${a(J.id)}" aria-label="切换 ${a(J.groupName)} 通知规则" ${D?"":"disabled"}>
                                          <span class="pacom-switch-thumb"></span>
                                        </button>
                                      </td>
                                    </tr>`).join("")}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </section>`:v.projects.length?Il(v):'<p class="pacom-empty">暂无可访问的项目</p>'}
            </div>
          </div>`}),i.bind(e,{onToggle:()=>{l=!l,Me(),l&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{l=!1},onPick:J=>{s=J,l=!1;const ge=h(J);if(ge!==u||!xe){be(ge,!0);return}Me()}}),e.querySelectorAll("[data-stab]").forEach(J=>{J.addEventListener("click",()=>{o=J.dataset.stab??"calendar",fe="",ce="",Me()})}),e.querySelector("[data-toggle-holiday]")?.addEventListener("click",()=>{!D||Se||(_=!_,fe=`法定节假日自动跳过已${_?"开启":"关闭"}。`,Me())}),e.querySelector("[data-add-sd-form]")?.addEventListener("submit",J=>{if(J.preventDefault(),!D||Se)return;const ge=new FormData(J.currentTarget);te.push({id:`sd-${Date.now()}`,date:String(ge.get("date")??""),label:String(ge.get("label")??""),mode:String(ge.get("mode")??"保持工作日工况")}),fe="已添加特殊例外日期，当日自动覆盖默认节假日排程。",Me()}),e.querySelectorAll("[data-del-sd]").forEach(J=>{J.addEventListener("click",()=>{if(!D||Se)return;const ge=te.findIndex(he=>he.id===J.dataset.delSd);ge>=0&&te.splice(ge,1),Me()})}),e.querySelectorAll("[data-tariff-mode]").forEach(J=>{J.addEventListener("click",()=>{pe=J.dataset.tariffMode??"flat",Me()})}),e.querySelectorAll("[data-energy-field]").forEach(J=>{J.addEventListener("change",()=>{if(!D||Se)return;const ge=J.dataset.energyField;ge&&(we[ge]=J.value)})}),e.querySelector("[data-save-energy]")?.addEventListener("click",()=>{!D||Se||(fe=pe==="flat"?`能耗计费与气象口径已保存（面积 ${we.billingArea} m² ｜ 综合电价 ¥${we.tariffYuan}/kWh ｜ 因子 ${we.carbonFactor}）。`:`峰平谷分时电价已保存（峰 ¥${we.tariffPeak} / 平 ¥${we.tariffFlat} / 谷 ¥${we.tariffValley}）。`,Me())}),e.querySelectorAll("[data-guard-field]").forEach(J=>{J.addEventListener("change",()=>{if(!D||Se)return;const ge=J.dataset.guardField;ge&&(W[ge]=J.value)})}),e.querySelector("[data-save-guard]")?.addEventListener("click",()=>{!D||Se||(fe=`控制保护参数已保存（温区 ${W.minTemp}–${W.maxTemp}°C ｜ 超时 ${W.readbackTimeoutSec}s）。`,Me())}),e.querySelectorAll("[data-auto-wo]").forEach(J=>{J.addEventListener("change",()=>{if(!D)return;const ge=J.dataset.autoWo;ge&&(re[ge]=J.value),fe="超时自动派单配置已更新。",Me()})}),e.querySelectorAll("[data-toggle-autowo]").forEach(J=>{J.addEventListener("click",()=>{if(!D)return;const ge=J.dataset.toggleAutowo;ge&&(re[ge]=!re[ge],fe="自动派单保护策略已更新。",Me())})}),e.querySelector("[data-digest-time]")?.addEventListener("change",J=>{D&&(F.dailyDigestTime=J.currentTarget.value,fe=`每日晨间简报发送时刻已更新为 ${F.dailyDigestTime}。`,Me())}),e.querySelectorAll("[data-notify-key]").forEach(J=>{J.addEventListener("click",()=>{if(!D)return;const ge=J.dataset.notifyKey;ge&&(F[ge]=!F[ge],fe="消息通知偏好已更新。",Me())})}),e.querySelectorAll("[data-toggle-nr]").forEach(J=>{J.addEventListener("click",()=>{if(!D)return;const ge=ae.find(he=>he.id===J.dataset.toggleNr);ge&&(ge.enabled=!ge.enabled,fe=`工作组「${ge.groupName}」的分流推送规则已${ge.enabled?"启用":"停用"}。`,Me())})}),e.querySelector("[data-cal-start]")?.addEventListener("change",J=>{D&&(c=J.currentTarget.value)}),e.querySelector("[data-cal-end]")?.addEventListener("change",J=>{D&&(L=J.currentTarget.value)}),e.querySelector("[data-preview-impact]")?.addEventListener("click",async()=>{if(!xe||!u)return;const J=g,ge=u;ce="";try{const he=await t.previewCalendarImpact(ge,c,L);if(J!==g||u!==ge)return;ee=he,Me()}catch(he){if(J!==g||u!==ge)return;ce=he instanceof Error?he.message:String(he),Me()}}),e.querySelector("[data-save-cal]")?.addEventListener("click",async()=>{if(!D||!u||y!==u||k.projectId!==u)return;const J=g,ge=u,he=k.calendar.version;ce="";try{const ie=await t.saveWorkCalendar(ge,c,L,he);if(J!==g||u!==ge)return;k={...k,calendar:{...ie,projectId:ge}},c=ie.workdayStart,L=ie.workdayEnd,fe=`工作时间配置已保存至 v${ie.version}（工作日 ${ie.workdayStart}–${ie.workdayEnd}）`,ee=[],Me()}catch(ie){if(J!==g||u!==ge)return;ce=ie instanceof Error?ie.message:String(ie),Me()}}),e.querySelectorAll("[data-toggle-rule]").forEach(J=>{J.addEventListener("click",async()=>{if(!D||!u||y!==u||k.projectId!==u)return;const ge=J.dataset.toggleRule,he=k.rules.find(Y=>Y.id===ge);if(!he)return;const ie=g,G=u;ce="";try{if(await t.toggleRuntimeRule(ge,J.dataset.ruleNext==="true",he.version),ie!==g||u!==G)return;const Y=await t.getRuntimeSettings(G);if(ie!==g||u!==G)return;k={...Y,projectId:G,calendar:{...Y.calendar,projectId:G}},y=G,fe="策略状态与版本回执已更新。",Me()}catch(Y){if(ie!==g||u!==G)return;ce=Y instanceof Error?Y.message:String(Y),Me()}})})}await be(u,!1)}const Ti="pacom.web.sidebar.collapsed",Dc=`<svg class="pacom-logo-wordmark" role="img" aria-label="PACOM" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 50">
  <path fill="#202a44" d="M45,17C45,7.61,37.39,0,28,0H0l5,10h23c3.87,0,7,3.13,7,7s-3.13,7-7,7H0v26h10v-16h18c9.39,0,17-7.61,17-17Z"/>
  <polygon fill="#202a44" points="32.25 50 43.66 50 59.75 20.75 75.84 50 87.25 50 59.75 0 32.25 50"/>
  <polygon fill="#202a44" points="208.59 0 192.5 29.25 176.41 0 165 0 192.5 50 210 18.18 210 50 220 50 220 0 208.59 0"/>
  <path fill="#202a44" d="M146.75,0c-13.81,0-25,11.19-25,25s11.19,25,25,25,25-11.19,25-25S160.56,0,146.75,0ZM146.75,40c-8.28,0-15-6.72-15-15s6.72-15,15-15,15,6.72,15,15-6.72,15-15,15Z"/>
  <path fill="#202a44" d="M105.25,40c-8.28,0-15-6.72-15-15s6.72-15,15-15c6.06,0,11.44,2.36,14.81,6.01,1.16-3.28,2.94-6.26,5.19-8.82-5.15-4.45-12.21-7.19-20-7.19-13.81,0-25,11.19-25,25s11.19,25,25,25c7.79,0,14.85-2.74,20-7.19-2.25-2.56-4.03-5.54-5.19-8.82-3.37,3.65-8.75,6.01-14.81,6.01Z"/>
</svg>`,Bi=[{id:"home",label:ha.home,icon:"building-2"},{id:"analysis",label:ha.analysis,icon:"chart-column"},{id:"alarms",label:ha.alarms,icon:"triangle-alert"},{id:"scenes",label:ha.scenes,icon:"sparkles"},{id:"settings",label:ha.settings,icon:"settings-2"},{id:"deployment",label:ha.deployment,icon:"network"}];function ys(){const e=window.location.hash.replace(/^#\/?/,"").split("?")[0]??"";return Object.hasOwn(ha,e)?e:"home"}function zt(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}const mn=new WeakMap;function Bc(e){mn.get(e)?.()}async function Rc(e,t,n,o,s,i){mn.get(e)?.(),e.classList.remove("bare-login");const{adapter:l,clear:v}=Ql(t);let h=n,f=ys(),p=Gt.persistent.getItem(Ti)==="1";const u=/Mac|iPhone|iPad/.test(navigator.platform)?"⌘K":"Ctrl K",y=window.matchMedia("(max-width: 850px)");let g=!1,C=!1,m=!1,k="",c=!1,L=!1,_=!1;mn.set(e,()=>{_=!0,v(),mn.delete(e)});function ee(N){return h.orgId||h.orgName?[{id:h.orgId??"org-current",name:h.orgName??"当前机构",projectCount:N}]:N===0&&h.scope.allowedProjectIds.length===0?[]:[{id:"org-current",name:"当前机构",projectCount:N}]}let te=l.listOrganizations?await l.listOrganizations().catch(()=>ee(h.scope.allowedProjectIds.length)):ee(h.scope.allowedProjectIds.length);if(_)return;let pe=l.getActiveOrganizationId?.()||te[0]?.id||"",Se="",we=!1,W=null,re=0,F={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]};function ae(N){return h.scope.visibleModules.includes(N)}ae(f)||(f="home",window.location.hash="#home");function fe(){return te.find(N=>N.id===pe)??te[0]??{id:h.orgId??"",name:h.orgName??"暂无机构信息",projectCount:0}}function ce(N){if(l.mode==="demo"&&N.id==="org-gzlab")return'<span class="pacom-org-mark" aria-hidden="true"><img src="./media/gzlab-mark.svg" alt="" /></span>';const le=N.name.slice(0,1)||"机";return`<span class="pacom-pop-avatar" style="width:24px; height:24px; font-size:12px; border-radius:6px;" aria-hidden="true">${zt(le)}</span>`}async function be(N,le=Le){if(l.listOrganizations){const O=await l.listOrganizations().catch(()=>ee(N??h.scope.allowedProjectIds.length));if(le!==Le||L||_)return;te=O,pe=l.getActiveOrganizationId?.()||te[0]?.id||""}else te=ee(N??h.scope.allowedProjectIds.length),pe=te[0]?.id??""}let Le=0,Me="loading",xe=[],D=[],R=new Map;async function B(){if(L||_)return;const N=++Le;Me="loading";let le=!1;const O=$=>$.catch(()=>(le=!0,[]));xe=[],D=[],R=new Map,F={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]};try{const $=Aa(await l.getSpatialTree(),h.scope);if(N!==Le)return;const A=new Map($.projects.map(Ue=>[Ue.id,Ue.name])),Q=new Map($.buildings.map(Ue=>[Ue.id,[A.get(Ue.projectId),Ue.name].join(" / ")]));D=[...$.projects.map(Ue=>({id:Ue.id,title:Ue.name,category:"项目",hash:"#home?project="+encodeURIComponent(Ue.id)})),...$.buildings.map(Ue=>({id:Ue.id,title:Q.get(Ue.id),category:"楼宇",hash:"#home?building="+encodeURIComponent(Ue.id)})),...$.floors.map(Ue=>({id:Ue.id,title:[Q.get(Ue.buildingId),Ue.name].join(" / "),category:"楼层",hash:"#home?floor="+encodeURIComponent(Ue.id)}))],Te(),await be($.projects.length,N);const U=[],nt=[],ot=[],ft=[],Xe=new Map,st=[];for(let Ue=0;Ue<$.floors.length;Ue+=6){if(N!==Le)return;await Promise.all($.floors.slice(Ue,Ue+6).map(async xt=>{const[Nt,ta,$a,Jt]=await Promise.all([O(l.getFloorDevices(xt.id)),ae("alarms")?O(l.listAlarms(xt.id)):[],ae("alarms")?O(l.listWorkOrders(xt.id)):[],ae("scenes")?O(l.listScenes(xt.id)):[]]),Kt=$.buildings.find(Et=>Et.id===xt.buildingId),Ut=[$.projects.find(Et=>Et.id===Kt?.projectId)?.name,Kt?.name,xt.name].filter(Boolean).join(" / ");if(ae("deployment")){const Et="#deployment?sec=floors&floor="+encodeURIComponent(xt.id);xt.plan&&st.push({id:xt.id,title:Ut+" · 楼层图",category:"图纸",hash:Et});for(const wt of l.listFloorDocs?await O(l.listFloorDocs(xt.id)):[])st.push({id:wt.id,title:Ut+" · "+wt.name,category:wt.category,hash:Et+"&tab=docs"})}for(const Et of Nt)Et.floorId===xt.id&&(!h.scope.allowedZoneIds?.length||h.scope.allowedZoneIds.includes(Et.logicalZoneId??""))&&(U.push(Et),Xe.set(Et.id,Ut));const Tt=Ms(xt.id,h.scope,Nt,ta,$a);nt.push(...Tt.alarms),ot.push(...Tt.orders);const Qt=new Set(U.map(Et=>Et.id));ft.push(...Jt.filter(Et=>Et.floorId===xt.id&&(!h.scope.allowedZoneIds?.length||Et.actions.every(wt=>Qt.has(wt.deviceId)))))}))}if(N!==Le)return;xe=st.sort((Ue,xt)=>Ue.title.localeCompare(xt.title,"zh-CN",{numeric:!0})),R=Xe,F={devices:U,zones:$.zones,alarms:nt,workOrders:ot,scenes:ft},re=nt.filter(Ue=>Ue.status==="active").length,Ne()}catch{le=!0}finally{N===Le&&(Me=le?"partial":"ready",Te())}}function X(){const N=Bi.filter(O=>ae(O.id));let le=!1;return N.map(O=>`
        ${(O.id==="settings"||O.id==="deployment")&&!le?(le=!0,'<div class="pacom-nav-group-title">配置</div>'):""}
        <a class="pacom-nav-item" href="#${O.id}" data-route="${O.id}" aria-current="${f===O.id?"page":"false"}" aria-label="${O.label}" title="${O.label}">
          ${Fe(O.icon,16,"pacom-nav-icon")}
          <span class="pacom-nav-label">${O.label}</span>
          ${O.id==="alarms"&&re>0?`<span class="pacom-nav-count" title="待处理告警 ${re} 条">${re}</span>`:""}
        </a>`).join("")}function ve(){const N=Se.trim().toLowerCase(),le=Bi.filter(Xe=>ae(Xe.id)),O=N?le.filter(Xe=>Xe.label.toLowerCase().includes(N)).slice(0,4):le,$=N?F.devices.filter(Xe=>`${Xe.name} ${Xe.id} ${Xe.category} ${R.get(Xe.id)??""}`.toLowerCase().includes(N)).slice(0,5):F.devices.slice(0,3),A=N?F.zones.filter(Xe=>Xe.name.toLowerCase().includes(N)).slice(0,3):[],Q=ae("alarms")?N?F.alarms.filter(Xe=>`${Xe.title} ${Xe.message} ${Xe.id}`.toLowerCase().includes(N)).slice(0,4):F.alarms.filter(Xe=>Xe.status==="active").slice(0,2):[],U=ae("alarms")?N?F.workOrders.filter(Xe=>`${Xe.title} ${Xe.id}`.toLowerCase().includes(N)).slice(0,3):[]:[],nt=ae("scenes")?N?F.scenes.filter(Xe=>`${Xe.name} ${Xe.description}`.toLowerCase().includes(N)).slice(0,3):[]:[],ot=ae("deployment")?N?xe.filter(Xe=>`${Xe.title} ${Xe.category}`.toLowerCase().includes(N)).slice(0,4):xe.slice(0,2):[],ft=[];if(N){const Xe=N.split(/\s+/),st=D.filter(Ue=>Xe.every(xt=>Ue.title.toLowerCase().includes(xt))).slice(0,6);st.length&&ft.push('<div class="pacom-search-group">项目、楼宇与楼层</div>'+st.map(Ue=>`<button type="button" class="pacom-search-hit" data-search-hash="${zt(Ue.hash)}"><span>${zt(Ue.title)}</span><span class="pacom-badge pacom-badge--neutral">${Ue.category}</span></button>`).join(""))}return $.length&&ft.push(`<div class="pacom-search-group">${N?"设备（首页）":"常用设备直达"}</div>`+$.map(Xe=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?floor=${encodeURIComponent(Xe.floorId)}&amp;device=${encodeURIComponent(Xe.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${zt(Xe.name)}<small class="pacom-row-sub" style="display:block">${zt(R.get(Xe.id)??"")}</small></span><span class="pacom-badge ${Xe.connectivity==="online"?"pacom-badge--online":"pacom-badge--critical"}">${Xe.connectivity==="online"?"在线":"离线"}</span></button>`).join("")),A.length&&ft.push('<div class="pacom-search-group">功能区</div>'+A.map(Xe=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?floor=${encodeURIComponent(Xe.floorId)}&amp;zone=${encodeURIComponent(Xe.id)}"><span>${zt(Xe.name)}</span><span class="pacom-badge pacom-badge--neutral">区域</span></button>`).join("")),Q.length&&ft.push(`<div class="pacom-search-group">${N?"告警":"待处理告警"}</div>`+Q.map(Xe=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?alarm=${encodeURIComponent(Xe.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${zt(Xe.title)}</span><span class="pacom-badge pacom-badge--warning">${Xe.status==="active"?"待处理":"已确认"}</span></button>`).join("")),U.length&&ft.push('<div class="pacom-search-group">运维工单</div>'+U.map(Xe=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?wo=${encodeURIComponent(Xe.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${zt(Xe.title)}</span><span class="pacom-badge pacom-badge--accent">工单</span></button>`).join("")),nt.length&&ft.push('<div class="pacom-search-group">场景</div>'+nt.map(Xe=>`<button type="button" class="pacom-search-hit" data-search-hash="#scenes"><span>${zt(Xe.name)}</span><span class="pacom-badge pacom-badge--neutral">场景</span></button>`).join("")),ot.length&&ft.push('<div class="pacom-search-group">图纸与工程文档</div>'+ot.map(Xe=>`<button type="button" class="pacom-search-hit" data-search-hash="${Xe.hash}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${zt(Xe.title)}</span><span class="pacom-badge pacom-badge--neutral">${zt(Xe.category)}</span></button>`).join("")),O.length&&ft.push('<div class="pacom-search-group">工作区</div>'+O.map(Xe=>`<button type="button" class="pacom-search-hit" data-search-hash="#${Xe.id}"><span style="display:inline-flex; align-items:center; gap:8px;">${Fe(Xe.icon,14)}${zt(Xe.label)}</span><span class="pacom-badge pacom-badge--neutral">前往</span></button>`).join("")),Me!=="ready"&&ft.push(`<div class="pacom-nav-empty" role="status">${Me==="loading"?"正在读取可访问的对象…":"部分搜索数据未能读取，仅显示已取得的结果。"}</div>`),ft.length?ft.join(""):`<div class="pacom-nav-empty">未找到与「${zt(Se)}」匹配的设备、区域、告警、工单或图纸</div>`}function Te(){const N=e.querySelector('[data-role="cmd-body"]');if(!we||!N)return;const le=document.activeElement,O=le&&N.contains(le)?le.dataset.searchHash:void 0;N.innerHTML=ve(),Ke(N),O&&(N.querySelector(`[data-search-hash="${CSS.escape(O)}"]`)??e.querySelector("[data-role=cmd-input]"))?.focus({preventScroll:!0})}function Ke(N){N.querySelectorAll("[data-search-hash]").forEach(le=>{le.addEventListener("click",()=>{const O=le.dataset.searchHash||"#home";we=!1,Se="",he(),g=!1,window.location.hash===O?(f=ys(),q(!0)):window.location.hash=O})})}function J(){we=!1,he();const N=y.matches&&!g?"mobile-menu-btn":"open-cmd";(W?.isConnected?W:e.querySelector(`[data-role="${N}"]`))?.focus(),W=null}function ge(){const N=document.activeElement;W=N instanceof HTMLElement&&N!==document.body?N:null,C=!1,ye(),we=!0,he()}function he(){if(e.querySelector('[data-role="cmd-scrim"]')?.remove(),!we)return;const N=document.createElement("div");N.className="pacom-cmd-scrim",N.dataset.role="cmd-scrim",N.innerHTML=`
      <div class="pacom-cmd-modal" role="dialog" aria-modal="true" aria-label="全局快速搜索">
        <div class="pacom-cmd-head">
          ${Fe("search",16)}
          <input class="pacom-cmd-input" name="cmdSearch" data-role="cmd-input" type="search" placeholder="搜索设备、空间、告警、工单、图纸或工作区…" value="${zt(Se)}" autocomplete="off" />
          <kbd class="pacom-kbd">Esc</kbd>
        </div>
        <div class="pacom-cmd-body" data-role="cmd-body">
          ${ve()}
        </div>
      </div>
    `,e.appendChild(N),N.addEventListener("click",$=>{$.target===N&&J()});const le=N.querySelector('[data-role="cmd-input"]'),O=N.querySelector('[data-role="cmd-body"]');O&&Ke(O),N.addEventListener("keydown",$=>{if($.isComposing||$.keyCode===229)return;const A=Array.from(N.querySelectorAll("[data-search-hash]")),Q=A.indexOf(document.activeElement);if(A.length&&($.key==="ArrowDown"||$.key==="ArrowUp"))$.preventDefault(),A[$.key==="ArrowDown"?(Q+1)%A.length:Q<=0?A.length-1:Q-1]?.focus();else if($.key==="Tab"){const U=A.at(-1)??le;$.shiftKey&&document.activeElement===le?($.preventDefault(),U?.focus()):!$.shiftKey&&document.activeElement===U&&($.preventDefault(),le?.focus())}}),le?.focus(),le?.addEventListener("input",$=>{Se=$.currentTarget.value,Te()})}function ie(){if(!C)return"";const N=h.displayName.slice(0,1)||"U",le=!!(l.createOrganization&&h.role==="org_admin");return`
      <div class="pacom-org-popover ${p?"is-collapsed-anchor":""}" role="menu" aria-label="机构与账户" data-role="org-popover">
        <div class="pacom-pop-section-label">切换机构</div>
        ${k?`<div class="pacom-alert-banner" role="alert" data-role="org-action-error" style="margin:6px 8px; padding:6px 8px; font-size:12px;">${zt(k)}</div>`:""}
        ${te.length===0?'<div class="pacom-row-sub" style="padding:8px 10px;">当前会话未返回机构信息</div>':te.map(O=>{const $=O.id===pe;return`
                  <button type="button" class="pacom-pop-item pacom-pop-item--tall" role="menuitemradio" aria-checked="${$}" data-pop-org="${zt(O.id)}" ${c?"disabled":""}>
                    ${ce(O)}
                    <span class="pacom-pop-text">
                      <b>${zt(O.name)}</b>
                      <small>${O.projectCount>0?`${O.projectCount} 个项目`:"暂无项目"}</small>
                    </span>
                    ${$?Fe("check",16,"pacom-pop-check"):""}
                  </button>`}).join("")}
        ${le?m?`
                <form data-create-org-form="1" style="padding:6px 8px; display:flex; gap:6px; align-items:center;">
                  <input class="pacom-input" name="orgName" placeholder="输入机构名称" style="height:30px; font-size:13px; flex:1; min-width:0;" required />
                  <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${c?"disabled":""}>创建</button>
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
          <span class="pacom-pop-avatar" aria-hidden="true">${zt(N)}</span>
          <span class="pacom-pop-text">
            <b>${zt(h.displayName)}</b>
            <small>${zt(h.roleLabel)}</small>
          </span>
        </button>

        <hr class="pacom-pop-hr" />

        <button type="button" class="pacom-pop-item pacom-pop-item--danger" role="menuitem" data-pop-act="logout">
          <span class="pacom-pop-icon" aria-hidden="true">${Fe("log-out",16)}</span>
          <span class="pacom-pop-text">退出登录</span>
        </button>
      </div>
    `}let G=null,Y=0,ue=null;function Ye(){const N=e.querySelector(".pacom-skip-to-content");N&&(N.hidden=!ue);const le=y.matches&&ue?e.querySelector(".pacom-mobile-bar"):ue;i?.(le)}function ne(N){N.target instanceof HTMLElement&&(ue=N.target,Ye())}function Be(){Y++,ue=null,Ye(),G?.(),G=null}async function me(N){Be();const le=Y,O=new Proxy(l,{get(A,Q){const U=Reflect.get(A,Q);if(typeof U!="function")return U;const nt=()=>{if(le!==Y)throw new DOMException("工作区已关闭","AbortError")};return(...ot)=>{nt();const ft=U.apply(A,ot);return ft instanceof Promise?ft.then(Xe=>(nt(),Xe)):ft}}}),$=A=>{le===Y?G=A??null:A?.()};ae(f)||(f="home",window.location.hash="#home"),document.title=`${ha[f]} ｜ PACOM Station`;try{switch(f){case"home":$(await Ic(N,O,h));return;case"analysis":await wr(N,O,h);return;case"alarms":await dr(N,O,h);return;case"scenes":$(await _c(N,O,h));return;case"settings":await Fc(N,O,h);return;case"deployment":$(await yc(N,O,h,fe().name,A=>{le!==Y||_||L||(h=A,s?.(A),Ne(),B())}));return;case"account":await or(N,O,h,A=>{le===Y&&(h=A,s?.(A),Ne(),ye())},Oe);return}}catch(A){if(le===Y)throw A}}async function Oe(){C=!1,g=!1,we=!1,Xs(),ke();try{await l.logout()}finally{window.location.hash="#login",o()}}function Ne(){const N=e.querySelector('[data-role="nav-list"]');if(!N)return;const le=document.activeElement,O=le instanceof HTMLElement&&N.contains(le)?le.dataset.route:void 0;N.innerHTML=X(),O&&N.querySelector(`[data-route="${CSS.escape(O)}"]`)?.focus({preventScroll:!0})}function ye(){e.querySelector('[data-role="org-popover"]')?.remove();const N=e.querySelector('[data-role="org-menu-btn"]');if(N&&N.setAttribute("aria-expanded",String(C)),!C)return;const le=document.createElement("div");le.innerHTML=ie().trim();const O=le.firstElementChild;O&&(e.appendChild(O),P())}async function Ge(N){if(!l.switchOrganization||c)return;c=!0,k="";const le=Ka();let O=!1;L=!0,s?.(null),Le++,Be(),v(),C=!1,we=!1,re=0,xe=[],D=[],R.clear(),F={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]},Xs();const $=(Q,U=!1)=>{_||(e.innerHTML=`<main class="pacom-shell" aria-label="切换机构"><p role="status">${zt(Q)}</p>${U?'<button class="pacom-btn" data-retry-session>重新读取机构权限</button><button class="pacom-btn" data-exit-session>退出登录</button>':""}</main>`,e.querySelector("[data-retry-session]")?.addEventListener("click",()=>void A()),e.querySelector("[data-exit-session]")?.addEventListener("click",()=>void Oe()))},A=async()=>{$("正在确认机构和访问范围…");try{const Q=await l.getSession();if(_)return;if(!Q){ke(),window.location.hash="#login",o();return}if(O&&(Q.orgId??(l.mode==="demo"?l.getActiveOrganizationId?.():""))!==N)throw new Error("会话尚未确认目标机构，请重新读取。");const[U,nt]=await Promise.all([l.getSpatialTree(),l.listOrganizations?.()]);if(_)return;h=Q,s?.(Q),te=nt??ee(U.projects.length),pe=Q.orgId??l.getActiveOrganizationId?.()??"",Za({level:"all-projects"}),L=!1,c=!1,g=!1,m=!1,f="home",history.replaceState(null,"","#home"),await q(!0),B()}catch(Q){$(Q instanceof Error?Q.message:"机构权限加载失败。",!0)}};$("正在切换机构…");try{await l.switchOrganization(N),O=!0,_||await A()}catch(Q){if(_)return;typeof Q=="object"&&Q!==null&&"status"in Q&&Q.status===403?(L=!1,c=!1,C=!0,k=Q instanceof Error?Q.message:"无权切换机构",s?.(h),Za(le),await q(!0),B()):$(Q instanceof Error?Q.message:"未能确认机构切换结果。",!0)}}function P(){e.querySelectorAll("[data-pop-org]").forEach(N=>{N.addEventListener("click",()=>{const le=N.dataset.popOrg;if(le){if(le===pe){C=!1,k="",ye();return}Ge(le)}})}),e.querySelector('[data-pop-act="toggle-new-org"]')?.addEventListener("click",N=>{N.stopPropagation(),k="",m=!m,ye(),m&&e.querySelector('[data-create-org-form] input[name="orgName"]')?.focus()}),e.querySelector("[data-create-org-form]")?.addEventListener("submit",async N=>{if(N.preventDefault(),!l.createOrganization||c)return;const le=new FormData(N.currentTarget),O=String(le.get("orgName")??"").trim();if(!O)return;c=!0,k="",ye();let $;try{$=await l.createOrganization(O)}catch(A){c=!1,k=A instanceof Error&&A.message.trim()?A.message.trim():"新建机构失败，请稍后重试。",ye();return}c=!1,await Ge($.id)}),e.querySelectorAll('[data-pop-act="go-account"]').forEach(N=>{N.addEventListener("click",()=>{C=!1,m=!1,g=!1,f="account",window.location.hash==="#account"?q(!0):window.location.hash="#account"})}),e.querySelector('[data-pop-act="logout"]')?.addEventListener("click",()=>{Oe()})}async function q(N){if(L||_)return;const le=e.querySelector('[data-role="main-stage"]');if(!N&&le){const $=e.querySelector(".pacom-nav-rail");$&&($.classList.toggle("is-collapsed",p&&!y.matches),$.classList.toggle("is-mobile-open",g),$.inert=y.matches&&!g);const A=e.querySelector('[data-role="mobile-scrim"]');A&&A.classList.toggle("is-open",g),e.querySelector('[data-role="mobile-menu-btn"]')?.setAttribute("aria-expanded",String(g)),ye();return}e.innerHTML=`
      <div class="pacom-app-frame">
        <a class="pacom-skip-to-content" href="#${f}-content" hidden>跳至${f==="deployment"?"部署":ha[f]}正文</a>
        <header class="pacom-mobile-bar">
          <button type="button" class="pacom-mobile-menu-btn" data-role="mobile-menu-btn" aria-controls="pacom-primary-nav" aria-expanded="${g}" aria-label="打开导航菜单">
            ${Fe("menu",20)}
          </button>
          <h1 class="pacom-mobile-title">${ha[f]}</h1>
          <span class="pacom-badge pacom-badge--neutral">${zt(h.roleLabel)}</span>
        </header>

        <div class="pacom-mobile-scrim ${g?"is-open":""}" data-role="mobile-scrim"></div>

        <aside id="pacom-primary-nav" class="pacom-nav-rail ${p&&!y.matches?"is-collapsed":""} ${g?"is-mobile-open":""}" aria-label="主导航" ${y.matches&&!g?"inert":""}>
          <div class="pacom-nav-brand">
            <div class="pacom-nav-logo">${Dc}</div>
            <button type="button" class="pacom-collapse-btn" data-role="toggle-sidebar" title="${p?"展开侧栏":"收起侧栏"}" aria-label="${p?"展开侧栏":"收起侧栏"}">
              ${Fe("panel-left",16)}
            </button>
          </div>

          <button type="button" class="pacom-search-trigger" data-role="open-cmd" title="全局快速搜索（${u}）" aria-keyshortcuts="Meta+K Control+K" aria-label="打开全局快速搜索">
            ${Fe("search",16,"pacom-nav-icon")}
            <span class="pacom-search-trigger-label">搜索</span>
            <kbd class="pacom-kbd">${u}</kbd>
          </button>

          <nav class="pacom-nav-list" data-role="nav-list">
            ${X()}
          </nav>

          <div class="pacom-nav-footer">
            <button type="button" class="pacom-org-btn ${f==="account"?"is-active":""}" data-role="org-menu-btn" aria-haspopup="menu" aria-expanded="${C}" aria-label="${zt(fe().name)}，机构与账户" title="${zt(fe().name)} ｜ ${zt(h.displayName)}">
              ${ce(fe())}
              <span class="pacom-org-name">${zt(fe().name)}</span>
              ${Fe("chevrons-up-down",14,"pacom-org-arrows")}
            </button>
          </div>
        </aside>

        <div class="pacom-main-stage" data-role="main-stage"></div>
      </div>
    `,e.querySelector('[data-role="toggle-sidebar"]')?.addEventListener("click",()=>{p=!p,C=!1,Gt.persistent.setItem(Ti,p?"1":"0");const $=e.querySelector(".pacom-nav-rail"),A=e.querySelector('[data-role="toggle-sidebar"]');$&&$.classList.toggle("is-collapsed",p),A&&(A.title=p?"展开侧栏":"收起侧栏",A.setAttribute("aria-label",A.title),A.innerHTML=Fe("panel-left",16)),ye()}),e.querySelector('[data-role="open-cmd"]')?.addEventListener("click",ge),e.querySelector('[data-role="mobile-menu-btn"]')?.addEventListener("click",()=>{g=!g,q(!1)}),e.querySelector('[data-role="mobile-scrim"]')?.addEventListener("click",()=>{g=!1,C=!1,q(!1)}),e.querySelector('[data-role="org-menu-btn"]')?.addEventListener("click",$=>{$.stopPropagation(),C=!C,C||(k=""),ye()}),e.querySelector('[data-role="nav-list"]')?.addEventListener("click",$=>{if($.button!==0||$.ctrlKey||$.metaKey||$.shiftKey||$.altKey)return;const A=$.target instanceof Element?$.target.closest("a[data-route]"):null;A?.dataset.route===f&&(g&&A.hash!==window.location.hash||($.preventDefault(),g&&(g=!1,q(!1),e.querySelector('[data-role="mobile-menu-btn"]')?.focus())))}),e.querySelector(".pacom-skip-to-content")?.addEventListener("click",$=>{$.preventDefault(),g&&(g=!1,q(!1));const A=e.querySelector(".pacom-workspace-content");A&&(A.scrollTop=0,A.focus())}),ye(),he();const O=e.querySelector('[data-role="main-stage"]');O&&await me(O)}const K=N=>{const le=N.target;C&&!le?.closest('[data-role="org-popover"]')&&!le?.closest('[data-role="org-menu-btn"]')&&(C=!1,k="",ye())},Ie=N=>{if(N.isComposing||N.keyCode===229||L||_)return;const le=(N.metaKey||N.ctrlKey)&&N.key.toLowerCase()==="k";if(document.querySelector("dialog:modal")){le&&N.preventDefault();return}if(le){N.preventDefault(),we?J():ge();return}N.key==="Escape"&&(we?(N.preventDefault(),N.stopImmediatePropagation(),J()):C?(N.preventDefault(),N.stopImmediatePropagation(),C=!1,k="",ye(),e.querySelector('[data-role="org-menu-btn"]')?.focus()):g&&(N.preventDefault(),N.stopImmediatePropagation(),g=!1,q(!1),e.querySelector('[data-role="mobile-menu-btn"]')?.focus()))},b=()=>{if(L||_)return;v(),f=ys(),C=!1,g=!1,we=!1,q(!0),B()},H=()=>{g=!1,Ye(),q(!1)};function ke(){_=!0,Le++,Be(),v(),e.removeEventListener("pacom-workspace-header",ne),document.removeEventListener("click",K),document.removeEventListener("keydown",Ie,!0),y.removeEventListener("change",H),window.removeEventListener("hashchange",b),mn.get(e)===ke&&mn.delete(e)}mn.set(e,ke),e.addEventListener("pacom-workspace-header",ne),document.addEventListener("click",K),document.addEventListener("keydown",Ie,!0),y.addEventListener("change",H),window.addEventListener("hashchange",b),await q(!0),B()}const Ea=["password","sms"];function $s(e){const t=Ko(e);return t==="cn"||t==="phone"}const to=new WeakMap;function Pc(e){to.get(e)?.()}function Oc(e,t,n,o){to.get(e)?.(),e.classList.add("bare-login"),document.title="登录 ｜ PACOM Station";let s=!1,i=!1,l=(o?.prefillAccount??"").trim(),v="",h=$s(l)?l:"",f="",p=!1,u=(o?.notice??"").trim(),y={},g="",C=!1,m="",k=0,c=null,L=0,_=null,ee=1,te="",pe="",Se="",we="",W=!1,re=!1,F={},ae="",fe=0,ce=null,be=0,Le=null,Me=null,xe=null,D=null,R=!1;const B=Qi();function X(b){if(b.key==="Escape"){if(B.isOpen()){b.preventDefault(),B.close(!0);return}_&&(b.preventDefault(),Ne())}}function ve(b){const H=e.querySelector('[data-role="mode-seg"]'),ke=H?.querySelector(".au-mode-indicator"),N=H?.querySelector('.au-mode-tab[aria-selected="true"]');!ke||!N||(ke.style.transition=b?"":"none",ke.style.transform=`translateX(${N.offsetLeft}px)`,ke.style.width=`${N.offsetWidth}px`,b||(ke.offsetWidth,ke.style.transition=""))}function Te(){ve(!1)}function Ke(){k=0,c!==null&&(window.clearInterval(c),c=null)}function J(){fe=0,ce!==null&&(window.clearInterval(ce),ce=null)}function ge(){Me?.(),Me=null,xe?.(),xe=null}function he(){R=!0,D?.(),D=null,ge(),B.destroy(),Ke(),J(),document.removeEventListener("keydown",X),window.removeEventListener("resize",Te),e.classList.remove("bare-login"),to.get(e)===he&&to.delete(e)}document.addEventListener("keydown",X),window.addEventListener("resize",Te),to.set(e,he);function ie(b=60){Ke(),k=b,c=window.setInterval(()=>{k-=1,k<=0&&Ke();const H=e.querySelector('[data-act="send-sms"]');H&&(H.disabled=k>0,H.textContent=k>0?`${k} 秒后重发`:m?"重新获取":"获取验证码")},1e3)}function G(b=60){J(),fe=b,ce=window.setInterval(()=>{fe-=1,fe<=0&&J();const H=e.querySelector('[data-act="reset-resend"]');H&&(H.disabled=fe>0||re,H.textContent=fe>0?`${fe} 秒后重发`:"重新获取")},1e3)}function Y(b){u=b.trim();const H=e.querySelector('[data-role="login-notice"]');if(!u){H?.remove();return}if(H){const N=H.querySelector("span");N&&(N.textContent=u);return}const ke=e.querySelector(".au-h1");ke&&ke.insertAdjacentHTML("afterend",`<div class="au-notice-soft au-login-notice" data-role="login-notice" role="status">${Fo}<span>${a(u)}</span></div>`)}function ue(){const b=e.querySelector("#au-login-ferr");if(b)if(g){b.hidden=!1;const H=b.querySelector('[data-role="ferr-text"]');H&&(H.textContent=g)}else b.hidden=!0}function Ye(b){const H=e.querySelector(`.au-field[data-f="${b}"]`),ke=e.querySelector(`#au-${b}`),N=e.querySelector(`#au-${b}-err`),le=y[b]??"";H?.classList.toggle("bad",!!le),ke?.setAttribute("aria-invalid",le?"true":"false"),N&&(N.textContent=le)}function ne(b,H){const ke=b.querySelector(`.au-field[data-f="${H}"]`),N=b.querySelector(`#au-${H}`),le=b.querySelector(`#au-${H}-err`),O=F[H]??"";ke?.classList.toggle("bad",!!O),N?.setAttribute("aria-invalid",O?"true":"false"),le&&(le.textContent=O)}function Be(b){const H=b.querySelector("#au-rs-ferr");if(H)if(ae){H.hidden=!1;const ke=H.querySelector('[data-role="rs-ferr-text"]');ke&&(ke.textContent=ae)}else H.hidden=!0}function me(){const b=e.querySelector('form[data-form="login"] fieldset'),H=e.querySelector('form[data-form="login"] button[type="submit"]');b&&(b.disabled=C),H&&(H.disabled=C,H.innerHTML=C?'<span class="au-spinner" aria-hidden="true"></span><span>正在登录…</span>':"<span>登录</span>")}function Oe(b,H){B.close(!1),Le=H??(document.activeElement instanceof HTMLElement?document.activeElement:null),_=b,P(),b==="reset"?e.querySelector(ee===1?"#au-rs_id":"#au-rs_code")?.focus():e.querySelector('[data-role="modal-host"] .au-account-dlg')?.focus()}function Ne(b=!0){if(!_)return;B.close(!1),_=null,be+=1,re=!1,J(),ge(),P();const H=Le;Le=null,b&&H&&document.contains(H)&&H.focus({preventScroll:!0})}function ye(b){const H=b?"au-account-scrim is-no-anim":"au-account-scrim";if(ee===1){const N=te.trim().length>0&&!re;return`
        <div class="${H}" data-role="modal-scrim">
          <section class="au-account-dlg au-reset-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
            <div class="dh">
              <h2 id="au-dlg-title">重置密码</h2>
              <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${ro}</button>
            </div>
            <div class="db">
              <p class="au-dlead">输入注册时使用的电子邮箱或手机号码，验证后即可设置新密码。</p>
              <form id="au-reset-form" novalidate>
                <fieldset ${re?"disabled":""}>
                  <div class="au-field ${F.rs_id?"bad":""}" data-f="rs_id">
                    <div class="au-lab"><label for="au-rs_id">电子邮箱或手机号码</label></div>
                    <div class="au-ctl">
                      <input id="au-rs_id" name="rs_id" class="au-in" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${a(te)}" aria-invalid="${F.rs_id?"true":"false"}" />
                    </div>
                    <p class="au-err" id="au-rs_id-err" aria-live="polite">${a(F.rs_id??"")}</p>
                  </div>
                  <div class="au-ferr" id="au-rs-ferr" role="alert" ${ae?"":"hidden"}>
                    ${Na}
                    <span data-role="rs-ferr-text">${a(ae)}</span>
                  </div>
                </fieldset>
              </form>
            </div>
            <div class="df">
              <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">取消</button>
              <button type="submit" form="au-reset-form" class="au-dlg-btn au-dlg-btn--primary" data-role="reset-submit" ${N?"":"disabled"}>
                ${re?'<span class="au-spinner" aria-hidden="true"></span><span>发送中…</span>':"<span>发送验证码</span>"}
              </button>
            </div>
          </section>
        </div>
      `}return`
      <div class="${H}" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">重置密码</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${ro}</button>
          </div>
          <div class="db">
            <div class="au-notice-soft au-reset-step-notice" role="status" aria-live="polite">
              <span class="au-notice-main">${Fo}<span>如该账户已注册，验证码已发送至 ${a(pe)}</span></span>
              <button type="button" class="au-notice-action" data-act="reset-back-step1" ${re?"disabled":""}>更换账户</button>
            </div>
            <form id="au-reset-confirm-form" novalidate>
              <fieldset ${re?"disabled":""}>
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
                    <button type="button" class="au-suffix au-getcode" data-act="reset-resend" ${fe>0||re?"disabled":""}>
                      ${fe>0?`${fe} 秒后重发`:"重新获取"}
                    </button>
                  </div>
                  <p class="au-err" id="au-rs_code-err" aria-live="polite">${a(F.rs_code??"")}</p>
                </div>

                <div class="au-field ${F.rs_pwd?"bad":""}" data-f="rs_pwd">
                  <div class="au-lab">
                    <span class="au-lab-group">
                      <label for="au-rs_pwd">设置新密码</label>
                      ${An("au-rs-pwd-info","设置新密码说明",ks)}
                    </span>
                  </div>
                  <div class="au-ctl">
                    <input id="au-rs_pwd" name="rs_pwd" class="au-in has-suffix" type="${W?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${a(we)}" aria-invalid="${F.rs_pwd?"true":"false"}" />
                    <button type="button" class="au-suffix au-eye" data-act="reset-toggle-eye" aria-controls="au-rs_pwd" aria-label="${W?"隐藏密码":"显示密码"}">
                      ${W?Ha:Va}
                    </button>
                  </div>
                  <p class="au-err" id="au-rs_pwd-err" aria-live="polite">${a(F.rs_pwd??"")}</p>
                </div>

                <div class="au-ferr" id="au-rs-ferr" role="alert" ${ae?"":"hidden"}>
                  ${Na}
                  <span data-role="rs-ferr-text">${a(ae)}</span>
                </div>
              </fieldset>
            </form>
          </div>
          <div class="df">
            <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">取消</button>
            <button type="submit" form="au-reset-confirm-form" class="au-dlg-btn au-dlg-btn--primary" data-role="reset-confirm" ${re?"disabled":""}>
              ${re?'<span class="au-spinner" aria-hidden="true"></span><span>正在重置…</span>':"<span>确认重置</span>"}
            </button>
          </div>
        </section>
      </div>
    `}function Ge(b){return _?_==="reset"?ye(b):_==="contact"?Ji():"":""}function P(){const b=e.querySelector('[data-role="modal-host"]');if(!b)return;const H=b.childElementCount>0;if(ge(),B.close(!1),b.innerHTML=Ge(H),!_)return;B.bind(b),Me=nl(b.querySelector(".au-account-dlg")),xe=al(b),b.querySelectorAll('[data-act="close-modal"]').forEach($=>{$.addEventListener("click",()=>Ne())}),b.querySelector('[data-role="modal-scrim"]')?.addEventListener("click",$=>{$.target===$.currentTarget&&Ne()});const ke=b.querySelector("#au-rs_id"),N=b.querySelector('[data-role="reset-submit"]');ke?.addEventListener("input",()=>{te=ke.value,N&&(N.disabled=te.trim().length===0||re),(F.rs_id||ae)&&(delete F.rs_id,ae="",ne(b,"rs_id"),Be(b))}),b.querySelector("#au-reset-form")?.addEventListener("submit",async $=>{if($.preventDefault(),re)return;F={},ae="";const A=Ft(ke?.value??te);te=A;const Q=Do(A);if(Q){F.rs_id=Q,ne(b,"rs_id"),ke?.focus({preventScroll:!0});return}const U=++be;re=!0,P();try{const nt=await t.sendVerificationCode({target:A,purpose:"reset"});if(R||_!=="reset"||U!==be)return;re=!1,pe=nt.maskedTarget||Ua(A),Se="",we="",F={},ae="",ee=2,G(nt.cooldownSeconds||60),P(),e.querySelector("#au-rs_code")?.focus({preventScroll:!0})}catch(nt){if(R||_!=="reset"||U!==be)return;re=!1,ae=nt instanceof Error?nt.message:"暂时无法发送验证码，请稍后再试。",P(),e.querySelector("#au-rs_id")?.focus({preventScroll:!0})}}),b.querySelector('[data-act="reset-back-step1"]')?.addEventListener("click",()=>{re||(be+=1,J(),ee=1,Se="",we="",F={},ae="",P(),e.querySelector("#au-rs_id")?.focus({preventScroll:!0}))});const le=b.querySelector("#au-rs_code"),O=b.querySelector("#au-rs_pwd");le?.addEventListener("input",()=>{Se=le.value.replace(/\D/g,"").slice(0,6),le.value=Se,(F.rs_code||ae)&&(delete F.rs_code,ae="",ne(b,"rs_code"),Be(b))}),O?.addEventListener("input",()=>{we=O.value,(F.rs_pwd||ae)&&(delete F.rs_pwd,ae="",ne(b,"rs_pwd"),Be(b))}),b.querySelector('[data-act="reset-toggle-eye"]')?.addEventListener("click",$=>{W=!W;const A=$.currentTarget;if(O){const Q=O.selectionStart,U=O.selectionEnd;O.type=W?"text":"password",O.focus({preventScroll:!0}),Q!==null&&U!==null&&O.setSelectionRange(Q,U)}A.setAttribute("aria-label",W?"隐藏密码":"显示密码"),A.innerHTML=W?Ha:Va}),b.querySelector('[data-act="reset-resend"]')?.addEventListener("click",async()=>{if(fe>0||re)return;const $=Ft(te),A=++be,Q=b.querySelector('[data-act="reset-resend"]');Q&&(Q.disabled=!0,Q.textContent="发送中…"),ae="",Be(b);try{const U=await t.sendVerificationCode({target:$,purpose:"reset"});if(R||_!=="reset"||ee!==2||A!==be)return;pe=U.maskedTarget||Ua($),G(U.cooldownSeconds||60),Q&&(Q.disabled=!0,Q.textContent=`${fe} 秒后重发`),le?.focus({preventScroll:!0})}catch(U){if(R||_!=="reset"||ee!==2||A!==be)return;Q&&(Q.disabled=!1,Q.textContent="重新获取"),ae=U instanceof Error?U.message:"暂时无法发送验证码，请稍后再试。",Be(b)}}),b.querySelector("#au-reset-confirm-form")?.addEventListener("submit",async $=>{if($.preventDefault(),re)return;F={},ae="",/^\d{6}$/.test(Se.trim())||(F.rs_code="请输入 6 位验证码");const A=Is(we);if(A&&(F.rs_pwd=A),ne(b,"rs_code"),ne(b,"rs_pwd"),Be(b),Object.keys(F).length>0){const U=Object.keys(F)[0];b.querySelector(`#au-${U}`)?.focus({preventScroll:!0});return}const Q=Ft(te);re=!0,P();try{if(await t.confirmPasswordReset({account:Q,verificationCode:Se.trim(),newPassword:we}),R)return;Ne(!1),l=Q,v="",$s(Q)&&(h=Q),g="",y={},s?K("password",!1):(q(),ue()),Y("密码已重置，请使用新密码登录"),e.querySelector("#au-pwd")?.focus({preventScroll:!0})}catch(U){if(R||_!=="reset")return;re=!1,ae=U instanceof Error?U.message:"验证码不正确或已过期，请检查后重试。",P(),e.querySelector("#au-rs_code")?.focus({preventScroll:!0})}})}function q(){B.close(!1);const b=`
      <span data-role="login-novcode-wrap" ${m?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-login-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-login-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-login-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `,H=s?`
        <div class="au-field ${y.sphone?"bad":""}" data-f="sphone">
          <div class="au-lab"><label for="au-sphone">手机号码</label></div>
          <div class="au-ctl">
            <input id="au-sphone" name="sphone" class="au-in has-code-btn" type="tel" inputmode="tel" autocomplete="tel" autocapitalize="none" autocorrect="off" spellcheck="false" value="${a(h)}" aria-invalid="${y.sphone?"true":"false"}" />
            <button type="button" class="au-suffix au-getcode" data-act="send-sms" ${k>0?"disabled":""}>
              ${k>0?`${k} 秒后重发`:m?"重新获取":"获取验证码"}
            </button>
          </div>
          <p class="au-err" id="au-sphone-err" aria-live="polite">${a(y.sphone??"")}</p>
          <p class="au-hint" id="au-sphone-hint" role="status" aria-live="polite">${m?`验证码已发送至 ${a(m)}`:""}</p>
        </div>
      `:`
        <div class="au-field ${y.id?"bad":""}" data-f="id">
          <div class="au-lab"><label for="au-id">电子邮箱或手机号码</label></div>
          <div class="au-ctl">
            <input id="au-id" name="id" class="au-in" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${a(l)}" aria-invalid="${y.id?"true":"false"}" />
          </div>
          <p class="au-err" id="au-id-err" aria-live="polite">${a(y.id??"")}</p>
        </div>
      `,ke=s?`
        <div class="au-field ${y.scode?"bad":""}" data-f="scode">
          <div class="au-lab">
            <label for="au-scode">短信验证码</label>
            ${b}
          </div>
          <div class="au-ctl">
            <input id="au-scode" name="scode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${a(f)}" aria-invalid="${y.scode?"true":"false"}" />
          </div>
          <p class="au-err" id="au-scode-err" aria-live="polite">${a(y.scode??"")}</p>
        </div>
      `:`
        <div class="au-field ${y.pwd?"bad":""}" data-f="pwd">
          <div class="au-lab">
            <label for="au-pwd">密码</label>
            <button type="button" class="au-textbtn au-login-forgot" data-act="open-reset"><span>忘记密码？</span></button>
          </div>
          <div class="au-ctl">
            <input id="au-pwd" name="pwd" class="au-in has-suffix" type="${i?"text":"password"}" autocomplete="current-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${a(v)}" aria-invalid="${y.pwd?"true":"false"}" />
            <button type="button" class="au-suffix au-eye" data-act="toggle-eye" aria-controls="au-pwd" aria-label="${i?"隐藏密码":"显示密码"}">
              ${i?Ha:Va}
            </button>
          </div>
          <p class="au-err" id="au-pwd-err" aria-live="polite">${a(y.pwd??"")}</p>
        </div>
      `,N=e.querySelector('[data-role="fields-host"]');N&&(N.innerHTML=`${H}${ke}`,Ie(N))}function K(b,H=!1){const ke=b==="sms";s===ke||C||(ke&&!h.trim()&&$s(l)?h=l.trim():!ke&&!l.trim()&&h.trim()&&(l=h.trim()),s=ke,y={},g="",e.querySelectorAll('[data-act="switch-mode"]').forEach(N=>{const le=N.dataset.mode===b;N.setAttribute("aria-selected",String(le)),N.tabIndex=le?0:-1,le&&H&&N.focus({preventScroll:!0})}),ve(!0),q(),ue(),H||(s?m?e.querySelector("#au-scode")?.focus({preventScroll:!0}):h.trim()?e.querySelector('[data-act="send-sms"]')?.focus({preventScroll:!0}):e.querySelector("#au-sphone")?.focus({preventScroll:!0}):e.querySelector(l.trim()?"#au-pwd":"#au-id")?.focus({preventScroll:!0})))}function Ie(b){B.bind(b);const H=b.querySelector("#au-id"),ke=b.querySelector("#au-pwd"),N=b.querySelector("#au-sphone"),le=b.querySelector("#au-scode");H?.addEventListener("input",()=>{l=H.value,(y.id||g)&&(delete y.id,g="",Ye("id"),ue())}),ke?.addEventListener("input",()=>{v=ke.value,(y.pwd||g)&&(delete y.pwd,g="",Ye("pwd"),ue())}),N?.addEventListener("input",()=>{if(h=N.value,L+=1,m||k>0){m="",Ke();const O=b.querySelector("#au-sphone-hint");O&&(O.textContent="");const $=b.querySelector('[data-role="login-novcode-wrap"]');$&&($.hidden=!0),B.close(!1);const A=b.querySelector('[data-act="send-sms"]');A&&(A.disabled=!1,A.textContent="获取验证码")}(y.sphone||g)&&(delete y.sphone,g="",Ye("sphone"),ue())}),le?.addEventListener("input",()=>{f=le.value.replace(/\D/g,"").slice(0,6),le.value=f,(y.scode||g)&&(delete y.scode,g="",Ye("scode"),ue())}),b.querySelector('[data-act="toggle-eye"]')?.addEventListener("click",O=>{i=!i;const $=O.currentTarget,A=b.querySelector("#au-pwd");if(A){const Q=A.selectionStart,U=A.selectionEnd;A.type=i?"text":"password",A.focus({preventScroll:!0}),Q!==null&&U!==null&&A.setSelectionRange(Q,U)}$.setAttribute("aria-label",i?"隐藏密码":"显示密码"),$.innerHTML=i?Ha:Va}),b.querySelector('[data-act="send-sms"]')?.addEventListener("click",async()=>{const O=Oa(h);if(O){y={...y,sphone:O},Ye("sphone"),b.querySelector("#au-sphone")?.focus({preventScroll:!0});return}delete y.sphone,Ye("sphone");const $=Ft(h),A=++L,Q=b.querySelector('[data-act="send-sms"]');Q&&(Q.disabled=!0,Q.textContent="发送中…");try{const U=await t.sendVerificationCode({target:$,purpose:"login"});if(R||A!==L||Ft(h)!==$)return;m=U.maskedTarget||Ua($);const nt=b.querySelector("#au-sphone-hint");nt&&(nt.textContent=`验证码已发送至 ${m}`);const ot=b.querySelector('[data-role="login-novcode-wrap"]');ot&&(ot.hidden=!1),ie(U.cooldownSeconds||60),Q&&(Q.disabled=!0,Q.textContent=`${k} 秒后重发`),b.querySelector("#au-scode")?.focus({preventScroll:!0})}catch(U){if(R||A!==L||Ft(h)!==$)return;Q&&(Q.disabled=!1,Q.textContent=m?"重新获取":"获取验证码"),g=U instanceof Error?U.message:"暂时无法发送验证码，请稍后再试。",ue()}}),b.querySelector('[data-act="open-reset"]')?.addEventListener("click",O=>{ee=1,te=(s?h:l).trim(),pe="",Se="",we="",W=!1,re=!1,F={},ae="",J(),Oe("reset",O.currentTarget)})}e.innerHTML=`
    <div class="au au-split">
      <section class="au-left">
        <div class="au-center">
          <main class="au-group">
            <div class="au-logo">${Gi}</div>
            <h1 class="au-h1">登录</h1>
            ${u?`<div class="au-notice-soft au-login-notice" data-role="login-notice" role="status">${Fo}<span>${a(u)}</span></div>`:""}
            <div class="au-mode-seg" role="tablist" aria-label="登录方式" data-role="mode-seg">
              <span class="au-mode-indicator" aria-hidden="true"></span>
              <button type="button" role="tab" aria-selected="true" tabindex="0" class="au-mode-tab" data-act="switch-mode" data-mode="password">密码登录</button>
              <button type="button" role="tab" aria-selected="false" tabindex="-1" class="au-mode-tab" data-act="switch-mode" data-mode="sms">短信登录</button>
            </div>
            <form data-form="login" novalidate>
              <fieldset>
                <div data-role="fields-host"></div>
                <div class="au-ferr" id="au-login-ferr" role="alert" hidden>
                  ${Na}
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
        ${Xi()}
      </section>
      <aside class="au-art" aria-hidden="true">
        <div class="au-art-frame">
          <img src="./media/auth-hero.webp" alt="" />
        </div>
      </aside>
    </div>
    <div data-role="modal-host"></div>
  `,e.querySelector('input[name="keep"]')?.addEventListener("change",b=>{p=b.currentTarget.checked}),e.querySelector('form[data-form="login"]')?.addEventListener("submit",async b=>{if(b.preventDefault(),!C){if(y={},g="",s){const H=Oa(h);H&&(y.sphone=H),/^\d{6}$/.test(f.trim())||(y.scode="请输入 6 位验证码"),Ye("sphone"),Ye("scode")}else l.trim()||(y.id="请输入电子邮箱或手机号码"),v||(y.pwd="请输入密码"),Ye("id"),Ye("pwd");if(ue(),Object.keys(y).length>0){const H=Object.keys(y)[0];e.querySelector(`#au-${H}`)?.focus({preventScroll:!0});return}C=!0,me();try{const H=await t.login({method:s?"sms":"password",account:Ft(s?h:l),...s?{smsCode:f.trim()}:{password:v},rememberMe:p});if(R)return;he(),n(H)}catch(H){if(R)return;C=!1,g=H instanceof Error?H.message:s?"验证码不正确或已过期":"账户或密码不正确",me(),ue()}}}),e.querySelector('[data-act="open-register"]')?.addEventListener("click",()=>{o?.onOpenRegister?(he(),o.onOpenRegister()):window.location.hash="#register"}),e.querySelectorAll('[data-act="switch-mode"]').forEach(b=>{b.addEventListener("click",()=>{const H=b.dataset.mode;H&&K(H,!1)}),b.addEventListener("keydown",H=>{const ke=s?"sms":"password",N=Ea.indexOf(ke);H.key==="ArrowRight"?(H.preventDefault(),K(Ea[(N+1)%Ea.length],!0)):H.key==="ArrowLeft"?(H.preventDefault(),K(Ea[(N-1+Ea.length)%Ea.length],!0)):H.key==="Home"?(H.preventDefault(),K(Ea[0],!0)):H.key==="End"&&(H.preventDefault(),K(Ea[Ea.length-1],!0))})}),e.querySelector('[data-act="open-contact"]')?.addEventListener("click",b=>{Oe("contact",b.currentTarget)}),q(),ve(!1),D=tl(e),l.trim()&&e.querySelector("#au-pwd")?.focus({preventScroll:!0}),document.fonts?.ready.then(()=>{R||ve(!1)})}const La=["join","apply"],dn=1e3,Cn=50,_o=60,Ri=110,ao=new WeakMap;function Nc(e){ao.get(e)?.()}function Uc(e,t,n){ao.get(e)?.(),e.classList.add("bare-login");let o=!1,s=n.initialMode??"join",i=null,l=null,v=null,h=null,f=null,p=n.initialJoinReceipt??null,u=n.initialApplyReceipt??null,y="",g=!1,C=null;const m=(n.inviteToken??"").trim(),k=!!(n.isInviteRoute||m),c=n.currentSession??null;let L=!!(k&&m),_=null,ee="",te="",pe="",Se="",we="",W=0,re=null,F=0,ae="",fe=!1,ce=!1,be=si(n.prefillCode??""),Le="",Me=!1,xe=0,D="",R="",B="",X="",ve="",Te=!1,Ke=!1,J="",ge=0,he=null,ie=0,G="",Y="",ue="",Ye="",ne="",Be="",me="",Oe="",Ne="",ye=!1,Ge="",P=0,q=null,K=0,Ie=null,b={},H="",ke=!1;const N=Qi();function le(w){if(w.key==="Escape"){if(N.isOpen()){w.preventDefault(),N.close(!0);return}i&&(w.preventDefault(),ta())}}function O(w){const M=e.querySelector('[data-role="reg-seg"]'),x=M?.querySelector(".au-mode-indicator"),j=M?.querySelector('.au-mode-tab[aria-selected="true"]');!x||!j||(x.style.transition=w?"":"none",x.style.transform=`translateX(${j.offsetLeft}px)`,x.style.width=`${j.offsetWidth}px`,w||(x.offsetWidth,x.style.transition=""))}function $(){O(!1)}function A(){ge=0,he!==null&&(window.clearInterval(he),he=null)}function Q(){P=0,q!==null&&(window.clearInterval(q),q=null)}function U(){W=0,re!==null&&(window.clearInterval(re),re=null)}function nt(){h?.(),h=null,f?.(),f=null}function ot(){o=!0,C?.(),C=null,nt(),N.destroy(),A(),Q(),U(),Ie!==null&&(window.clearTimeout(Ie),Ie=null),document.removeEventListener("keydown",le),window.removeEventListener("resize",$),e.classList.remove("bare-login"),ao.get(e)===ot&&ao.delete(e)}document.addEventListener("keydown",le),window.addEventListener("resize",$),ao.set(e,ot);function ft(w){A(),ge=w,he=window.setInterval(()=>{ge-=1,ge<=0&&A();const M=e.querySelector('[data-act="jn-send-code"]');M&&(M.disabled=ge>0,M.textContent=ge>0?`${ge} 秒后重发`:J?"重新获取":"获取验证码")},1e3)}function Xe(w){Q(),P=w,q=window.setInterval(()=>{P-=1,P<=0&&Q();const M=e.querySelector('[data-act="ap-send-code"]');M&&(M.disabled=P>0,M.textContent=P>0?`${P} 秒后重发`:Ge?"重新获取":"获取验证码")},1e3)}function st(){const w=e.querySelector("#au-reg-ferr");if(w)if(H){w.hidden=!1;const M=w.querySelector('[data-role="ferr-text"]');M&&(M.textContent=H)}else w.hidden=!0}function Ue(w){const M=e.querySelector(`.au-field[data-f="${w}"]`),x=e.querySelector(`#au-${w}`),j=e.querySelector(`#au-${w}-err`),T=b[w]??"";M?.classList.toggle("bad",!!T),x?.setAttribute("aria-invalid",T?"true":"false"),j&&(j.textContent=T)}function xt(w,M){const x=e.querySelector("form[data-reg-form] fieldset"),j=e.querySelector('form[data-reg-form] button[type="submit"]');x&&(x.disabled=ke),j&&(j.disabled=ke,j.innerHTML=ke?`<span class="au-spinner" aria-hidden="true"></span><span>${a(w)}</span>`:`<span>${a(M)}</span>`)}function Nt(w,M){N.close(!1),l=M??(document.activeElement instanceof HTMLElement?document.activeElement:null),i=w,Kt(),e.querySelector('[data-role="modal-host"] .au-account-dlg')?.focus()}function ta(){if(!i)return;i=null,v=null,nt(),Kt();const w=l;l=null,w&&document.contains(w)&&w.focus({preventScroll:!0})}function $a(){return`
      <div class="au-account-scrim" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="alertdialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">请阅读并同意</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${ro}</button>
          </div>
          <div class="db">
            <p class="au-dlead" style="margin-bottom:0;">
              发送验证码前，请先阅读并同意 PACOM
              ${Pa?`<a class="au-consent-link" href="${a(Pa)}" target="_blank" rel="noopener noreferrer">隐私政策</a>和<a class="au-consent-link" href="${a(Pa)}" target="_blank" rel="noopener noreferrer">使用条款</a>`:"《隐私政策》和《使用条款》"}。
            </p>
          </div>
          <div class="df">
            <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">取消</button>
            <button type="button" class="au-dlg-btn au-dlg-btn--primary" data-act="consent-confirm">同意并发送</button>
          </div>
        </section>
      </div>
    `}function Jt(){return`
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
    `}function Kt(){const w=e.querySelector('[data-role="modal-host"]');if(w){if(nt(),!i){w.innerHTML="";return}w.innerHTML=i==="contact"?Ji():i==="withdraw_confirm"?Jt():$a(),h=nl(w.querySelector(".au-account-dlg")),f=al(w),w.querySelectorAll('[data-act="close-modal"]').forEach(M=>{M.addEventListener("click",()=>ta())}),w.querySelector('[data-role="modal-scrim"]')?.addEventListener("click",M=>{M.target===M.currentTarget&&ta()}),w.querySelector('[data-act="consent-confirm"]')?.addEventListener("click",()=>{const M=v;v=null,i=null,nt(),Kt(),M?.()}),w.querySelector('[data-act="withdraw-confirm"]')?.addEventListener("click",async()=>{if(!(!p||!t.withdrawJoinApplication||g)){i=null,nt(),Kt(),g=!0,H="",se();try{if(await t.withdrawJoinApplication(p.requestId,p.withdrawToken),o)return;g=!1,p=null,X="",J="",ie+=1,A(),y="申请已撤回，修改信息并重新验证后即可再次提交。",se()}catch(M){if(o)return;g=!1,H=M instanceof Error?M.message:"暂时无法撤回申请，请稍后再试。",se()}}})}}function Ut(w,M,x,j){return`
      <div class="au-field au-consent-field ${b[j]?"bad":""}" data-f="${j}">
        <div class="au-check au-consent-row">
          <input id="${w}" type="checkbox" name="${M}" ${x?"checked":""} aria-invalid="${b[j]?"true":"false"}" />
          <span class="au-consent-text">
            <label class="au-consent-label" for="${w}">我已阅读并同意 PACOM </label>${Pa?`<a class="au-consent-link" href="${a(Pa)}" target="_blank" rel="noopener noreferrer">隐私政策</a><label class="au-consent-label" for="${w}">和</label><a class="au-consent-link" href="${a(Pa)}" target="_blank" rel="noopener noreferrer">使用条款</a>`:`<label class="au-consent-label" for="${w}">《隐私政策》和《使用条款》</label>`}
          </span>
        </div>
        <p class="au-err" id="au-${j}-err" aria-live="polite">${a(b[j]??"")}</p>
      </div>
    `}async function Tt(w){const M=w.replace(/\D/g,"");if(M.length!==9){Le="",Me=!1,Qt();return}const x=++xe;Me=!0,Le="",Qt();try{const j=await t.resolveInviteCode(M);if(o||x!==xe)return;Me=!1,j.valid&&j.organizationName?(Le=j.organizationName,delete b.jn_code):(Le="",b.jn_code=j.message??"邀请码不正确或已失效，请向机构管理员确认。"),Ue("jn_code"),Qt()}catch(j){if(o||x!==xe)return;Me=!1,Le="",b.jn_code=j instanceof Error?j.message:"暂时无法核验邀请码，请稍后再试。",Ue("jn_code"),Qt()}}function Qt(){const w=e.querySelector('[data-role="jn-code-match"]'),M=e.querySelector('[data-role="jn-nocode-wrap"]');w&&(Le?(w.hidden=!1,w.innerHTML=`${ti}<span>目标机构：${a(Le)}</span>`):(w.hidden=!0,w.innerHTML="")),M&&(M.hidden=!!Le)}function Et(){const w=`
      <span data-role="jn-nocode-wrap" ${Le?"hidden":""}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-jn-nocode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-jn-nocode-pop"><span>没有邀请码？</span></button>
        <span id="au-jn-nocode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="没有邀请码说明" hidden>
          <span class="ws-info-text">请向所在机构的管理员获取 9 位邀请码；如需为新企业开通，请切换上方「申请开通机构」。</span>
        </span>
      </span>
    `,M=`
      <span data-role="jn-novcode-wrap" ${J?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-jn-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-jn-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-jn-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认邮箱或手机号码无误，检查垃圾邮件或短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `;return`
      <p class="au-lead">填写机构 9 位邀请码，管理员批准后即可访问。</p>
      ${y?`<div class="au-notice-soft au-form-notice" data-role="jn-form-notice" role="status">${Fo}<span>${a(y)}</span></div>`:""}
      <form class="au-reg-form" data-reg-form="join" novalidate>
        <fieldset ${ke?"disabled":""}>
          <div class="au-field ${b.jn_code?"bad":""}" data-f="jn_code">
            <div class="au-lab">
              <label for="au-jn_code">机构邀请码</label>
              ${w}
            </div>
            <div class="au-ctl">
              <input id="au-jn_code" name="jn_code" class="au-in" type="text" inputmode="numeric" autocomplete="off" maxlength="11" autocapitalize="none" autocorrect="off" spellcheck="false" value="${a(be)}" aria-invalid="${b.jn_code?"true":"false"}" />
            </div>
            <div class="au-code-match" data-role="jn-code-match" role="status" aria-live="polite" ${Le?"":"hidden"}>
              ${Le?`${ti}<span>目标机构：${a(Le)}</span>`:""}
            </div>
            <p class="au-err" id="au-jn_code-err" aria-live="polite">${a(b.jn_code??"")}</p>
          </div>

          <div class="au-field ${b.jn_name?"bad":""}" data-f="jn_name">
            <div class="au-lab"><label for="au-jn_name">姓名</label></div>
            <div class="au-ctl">
              <input id="au-jn_name" name="jn_name" class="au-in" type="text" autocomplete="name" value="${a(D)}" aria-invalid="${b.jn_name?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_name-err" aria-live="polite">${a(b.jn_name??"")}</p>
          </div>

          <div class="au-field ${b.jn_dept?"bad":""}" data-f="jn_dept">
            <div class="au-lab"><label for="au-jn_dept">部门 / 职务<span class="fld-opt">选填</span></label></div>
            <div class="au-ctl">
              <input id="au-jn_dept" name="jn_dept" class="au-in" type="text" autocomplete="organization-title" value="${a(R)}" aria-invalid="${b.jn_dept?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_dept-err" aria-live="polite">${a(b.jn_dept??"")}</p>
          </div>

          <div class="au-field ${b.jn_account?"bad":""}" data-f="jn_account">
            <div class="au-lab"><label for="au-jn_account">电子邮箱或手机号码</label></div>
            <div class="au-ctl">
              <input id="au-jn_account" name="jn_account" class="au-in has-code-btn" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${a(B)}" aria-invalid="${b.jn_account?"true":"false"}" />
              <button type="button" class="au-suffix au-getcode" data-act="jn-send-code" ${ge>0?"disabled":""}>
                ${ge>0?`${ge} 秒后重发`:J?"重新获取":"获取验证码"}
              </button>
            </div>
            <p class="au-err" id="au-jn_account-err" aria-live="polite">${a(b.jn_account??"")}</p>
            <p class="au-hint" id="au-jn_account-hint" role="status" aria-live="polite">${J?`验证码已发送至 ${a(J)}`:""}</p>
          </div>

          <div class="au-field ${b.jn_vcode?"bad":""}" data-f="jn_vcode">
            <div class="au-lab">
              <label for="au-jn_vcode">验证码</label>
              ${M}
            </div>
            <div class="au-ctl">
              <input id="au-jn_vcode" name="jn_vcode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${a(X)}" aria-invalid="${b.jn_vcode?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_vcode-err" aria-live="polite">${a(b.jn_vcode??"")}</p>
          </div>

          <div class="au-field ${b.jn_pwd?"bad":""}" data-f="jn_pwd">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-jn_pwd">设置密码</label>
                ${An("au-jn-pwd-info","设置密码说明",ks)}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-jn_pwd" name="jn_pwd" class="au-in has-suffix" type="${Te?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${a(ve)}" aria-invalid="${b.jn_pwd?"true":"false"}" />
              <button type="button" class="au-suffix au-eye" data-act="jn-toggle-eye" aria-controls="au-jn_pwd" aria-label="${Te?"隐藏密码":"显示密码"}">
                ${Te?Ha:Va}
              </button>
            </div>
            <p class="au-err" id="au-jn_pwd-err" aria-live="polite">${a(b.jn_pwd??"")}</p>
          </div>

          ${Ut("au-jn_consent","jn_consent",Ke,"jn_consent")}

          <div class="au-ferr" id="au-reg-ferr" role="alert" ${H?"":"hidden"}>
            ${Na}
            <span data-role="ferr-text">${a(H)}</span>
          </div>

          <button type="submit" class="au-primary" ${ke?"disabled":""}>
            ${ke?'<span class="au-spinner" aria-hidden="true"></span><span>正在提交…</span>':"<span>注册并申请加入</span>"}
          </button>
        </fieldset>
      </form>
    `}function wt(){const w=oi(Y),M=Sa(Ne),x=M>=dn*.8?`${M} / ${dn}`:"",j=`
      <span data-role="ap-novcode-wrap" ${Ge?"":"hidden"}>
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
                ${An("au-ap-org-info","机构名称说明",["请填写营业执照等登记证书上的完整名称。"])}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-ap_org" name="ap_org" class="au-in" type="text" autocomplete="organization" value="${a(G)}" aria-invalid="${b.ap_org?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_org-err" aria-live="polite">${a(b.ap_org??"")}</p>
          </div>

          <div class="au-field ${b.ap_region?"bad":""}" data-f="ap_region">
            <div class="au-lab"><label for="au-ap_prov">所在地区</label></div>
            <div class="au-row-eq">
              <div class="au-select-wrap">
                <select id="au-ap_prov" name="ap_prov" class="au-select ${Y?"":"is-placeholder"}" aria-label="省份" aria-invalid="${b.ap_region?"true":"false"}">
                  <option value="" ${Y?"":"selected"}>省份</option>
                  ${Yi.map(([T])=>`<option value="${a(T)}" ${Y===T?"selected":""}>${a(T)}</option>`).join("")}
                </select>
                ${ai}
              </div>
              <div class="au-select-wrap">
                <select id="au-ap_city" name="ap_city" class="au-select ${ue?"":"is-placeholder"}" aria-label="城市" ${Y?"":"disabled"} aria-invalid="${b.ap_region?"true":"false"}">
                  <option value="" ${ue?"":"selected"}>城市</option>
                  ${w.map(T=>`<option value="${a(T)}" ${ue===T?"selected":""}>${a(T)}</option>`).join("")}
                </select>
                ${ai}
              </div>
            </div>
            <p class="au-err" id="au-ap_region-err" aria-live="polite">${a(b.ap_region??"")}</p>
          </div>

          <div class="au-field ${b.ap_name?"bad":""}" data-f="ap_name">
            <div class="au-lab"><label for="au-ap_name">姓名</label></div>
            <div class="au-ctl">
              <input id="au-ap_name" name="ap_name" class="au-in" type="text" autocomplete="name" value="${a(Ye)}" aria-invalid="${b.ap_name?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_name-err" aria-live="polite">${a(b.ap_name??"")}</p>
          </div>

          <div class="au-field ${b.ap_dept?"bad":""}" data-f="ap_dept">
            <div class="au-lab"><label for="au-ap_dept">部门 / 职务<span class="fld-opt">选填</span></label></div>
            <div class="au-ctl">
              <input id="au-ap_dept" name="ap_dept" class="au-in" type="text" autocomplete="organization-title" value="${a(ne)}" aria-invalid="${b.ap_dept?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_dept-err" aria-live="polite">${a(b.ap_dept??"")}</p>
          </div>

          <div class="au-field ${b.ap_email?"bad":""}" data-f="ap_email">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-ap_email">电子邮箱</label>
                ${An("au-ap-email-info","电子邮箱说明",["审核结果与机构开通链接将发送至此邮箱，请填写常用工作邮箱。"])}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-ap_email" name="ap_email" class="au-in" type="email" inputmode="email" autocomplete="email" autocapitalize="none" autocorrect="off" spellcheck="false" value="${a(Be)}" aria-invalid="${b.ap_email?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_email-err" aria-live="polite">${a(b.ap_email??"")}</p>
          </div>

          <div class="au-field ${b.ap_phone?"bad":""}" data-f="ap_phone">
            <div class="au-lab"><label for="au-ap_phone">手机号码</label></div>
            <div class="au-ctl">
              <input id="au-ap_phone" name="ap_phone" class="au-in has-code-btn" type="tel" inputmode="tel" autocomplete="tel" autocapitalize="none" autocorrect="off" spellcheck="false" value="${a(me)}" aria-invalid="${b.ap_phone?"true":"false"}" />
              <button type="button" class="au-suffix au-getcode" data-act="ap-send-code" ${P>0?"disabled":""}>
                ${P>0?`${P} 秒后重发`:Ge?"重新获取":"获取验证码"}
              </button>
            </div>
            <p class="au-err" id="au-ap_phone-err" aria-live="polite">${a(b.ap_phone??"")}</p>
            <p class="au-hint" id="au-ap_phone-hint" role="status" aria-live="polite">${Ge?`验证码已发送至 ${a(Ge)}`:""}</p>
          </div>

          <div class="au-field ${b.ap_sms?"bad":""}" data-f="ap_sms">
            <div class="au-lab">
              <label for="au-ap_sms">短信验证码</label>
              ${j}
            </div>
            <div class="au-ctl">
              <input id="au-ap_sms" name="ap_sms" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${a(Oe)}" aria-invalid="${b.ap_sms?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_sms-err" aria-live="polite">${a(b.ap_sms??"")}</p>
          </div>

          <div class="au-field ${b.ap_overview?"bad":""}" data-f="ap_overview">
            <div class="au-lab"><label for="au-ap_overview">项目概况<span class="fld-opt">选填</span></label></div>
            <div class="ws-textarea-shell au-note-shell">
              <textarea id="au-ap_overview" name="ap_overview" class="au-in au-ta au-ta-std" rows="3" aria-invalid="${b.ap_overview?"true":"false"}">${a(Ne)}</textarea>
              <button type="button" class="ws-resize" data-space-resize="au-ap_overview" aria-label="调整项目概况输入框高度；按上下方向键调整"></button>
            </div>
            <p class="au-err" id="au-ap_overview-err" aria-live="polite">${a(b.ap_overview??"")}</p>
            <p class="au-hint au-char-count" id="au-ap_overview-count" ${x?"":"hidden"}>${a(x)}</p>
          </div>

          ${Ut("au-ap_consent","ap_consent",ye,"ap_consent")}

          <div class="au-ferr" id="au-reg-ferr" role="alert" ${H?"":"hidden"}>
            ${Na}
            <span data-role="ferr-text">${a(H)}</span>
          </div>

          <button type="submit" class="au-primary" ${ke?"disabled":""}>
            ${ke?'<span class="au-spinner" aria-hidden="true"></span><span>正在提交…</span>':"<span>提交开通申请</span>"}
          </button>
        </fieldset>
      </form>
    `}async function Vt(){const w=Do(B);if(w){b.jn_account=w,Ue("jn_account"),e.querySelector("#au-jn_account")?.focus({preventScroll:!0});return}delete b.jn_account,Ue("jn_account");const M=Ft(B),x=++ie,j=e.querySelector('[data-act="jn-send-code"]');j&&(j.disabled=!0,j.textContent="发送中…");try{const T=await t.sendVerificationCode({target:M,purpose:"register_join",consentAcceptedAt:new Date().toISOString()});if(o||x!==ie||Ft(B)!==M)return;J=T.maskedTarget||Ua(M);const de=e.querySelector("#au-jn_account-hint");de&&(de.textContent=`验证码已发送至 ${J}`);const Ee=e.querySelector('[data-role="jn-novcode-wrap"]');Ee&&(Ee.hidden=!1),ft(T.cooldownSeconds||60),j&&(j.disabled=!0,j.textContent=`${ge} 秒后重发`),e.querySelector("#au-jn_vcode")?.focus({preventScroll:!0})}catch(T){if(o||x!==ie||Ft(B)!==M)return;j&&(j.disabled=!1,j.textContent=J?"重新获取":"获取验证码"),H=T instanceof Error?T.message:"暂时无法发送验证码，请稍后再试。",st()}}async function ct(){const w=Oa(me);if(w){b.ap_phone=w,Ue("ap_phone"),e.querySelector("#au-ap_phone")?.focus({preventScroll:!0});return}delete b.ap_phone,Ue("ap_phone");const M=Ft(me),x=++K,j=e.querySelector('[data-act="ap-send-code"]');j&&(j.disabled=!0,j.textContent="发送中…");try{const T=await t.sendVerificationCode({target:M,purpose:"org_apply",consentAcceptedAt:new Date().toISOString()});if(o||x!==K||Ft(me)!==M)return;Ge=T.maskedTarget||Ua(M);const de=e.querySelector("#au-ap_phone-hint");de&&(de.textContent=`验证码已发送至 ${Ge}`);const Ee=e.querySelector('[data-role="ap-novcode-wrap"]');Ee&&(Ee.hidden=!1),Xe(T.cooldownSeconds||60),j&&(j.disabled=!0,j.textContent=`${P} 秒后重发`),e.querySelector("#au-ap_sms")?.focus({preventScroll:!0})}catch(T){if(o||x!==K||Ft(me)!==M)return;j&&(j.disabled=!1,j.textContent=Ge?"重新获取":"获取验证码"),H=T instanceof Error?T.message:"暂时无法发送验证码，请稍后再试。",st()}}function Ct(w){N.bind(w);const M=w.querySelector("#au-jn_code"),x=w.querySelector("#au-jn_name"),j=w.querySelector("#au-jn_dept"),T=w.querySelector("#au-jn_account"),de=w.querySelector("#au-jn_vcode"),Ee=w.querySelector("#au-jn_pwd"),De=w.querySelector("#au-jn_consent");M?.addEventListener("input",()=>{be=si(M.value),M.value=be,(b.jn_code||H)&&(delete b.jn_code,H="",Ue("jn_code"),st()),Tt(be)}),x?.addEventListener("input",()=>{D=x.value,(b.jn_name||H)&&(delete b.jn_name,H="",Ue("jn_name"),st())}),j?.addEventListener("input",()=>{R=j.value,b.jn_dept&&(delete b.jn_dept,Ue("jn_dept"))}),T?.addEventListener("input",()=>{if(B=T.value,ie+=1,J||ge>0){J="",A();const Ce=w.querySelector("#au-jn_account-hint");Ce&&(Ce.textContent="");const ze=w.querySelector('[data-role="jn-novcode-wrap"]');ze&&(ze.hidden=!0),N.close(!1);const _e=w.querySelector('[data-act="jn-send-code"]');_e&&(_e.disabled=!1,_e.textContent="获取验证码")}(b.jn_account||H)&&(delete b.jn_account,H="",Ue("jn_account"),st())}),de?.addEventListener("input",()=>{X=de.value.replace(/\D/g,"").slice(0,6),de.value=X,(b.jn_vcode||H)&&(delete b.jn_vcode,H="",Ue("jn_vcode"),st())}),Ee?.addEventListener("input",()=>{ve=Ee.value,(b.jn_pwd||H)&&(delete b.jn_pwd,H="",Ue("jn_pwd"),st())}),De?.addEventListener("change",()=>{Ke=De.checked,Ke&&b.jn_consent&&(delete b.jn_consent,Ue("jn_consent"))}),w.querySelector('[data-act="jn-toggle-eye"]')?.addEventListener("click",Ce=>{Te=!Te;const ze=Ce.currentTarget;if(Ee){const _e=Ee.selectionStart,Je=Ee.selectionEnd;Ee.type=Te?"text":"password",Ee.focus({preventScroll:!0}),_e!==null&&Je!==null&&Ee.setSelectionRange(_e,Je)}ze.setAttribute("aria-label",Te?"隐藏密码":"显示密码"),ze.innerHTML=Te?Ha:Va}),w.querySelector('[data-act="jn-send-code"]')?.addEventListener("click",Ce=>{const ze=Do(B);if(ze){b.jn_account=ze,Ue("jn_account"),T?.focus({preventScroll:!0});return}if(!Ke){v=()=>{Ke=!0,De&&(De.checked=!0),delete b.jn_consent,Ue("jn_consent"),Vt()},Nt("consent_ask",Ce.currentTarget);return}Vt()}),w.querySelector('form[data-reg-form="join"]')?.addEventListener("submit",async Ce=>{if(Ce.preventDefault(),ke)return;b={},H="",y&&(y="",w.querySelector('[data-role="jn-form-notice"]')?.remove());const ze=be.replace(/\D/g,"");if(ze.length!==9)b.jn_code="请输入 9 位机构邀请码";else if(!Le){const Re=++xe;Me=!0;try{const je=await t.resolveInviteCode(ze);if(o||Re!==xe)return;Me=!1,je.valid&&je.organizationName?(Le=je.organizationName,Qt()):b.jn_code=je.message??"邀请码不正确或已失效，请向机构管理员确认。"}catch(je){if(o||Re!==xe)return;Me=!1,b.jn_code=je instanceof Error?je.message:"暂时无法核验邀请码，请稍后再试。"}}D.trim()?Sa(D.trim())>Cn&&(b.jn_name=`姓名不超过 ${Cn} 个字`):b.jn_name="请输入姓名",Sa(R.trim())>_o&&(b.jn_dept=`部门 / 职务不超过 ${_o} 个字`);const _e=Do(B);_e&&(b.jn_account=_e),/^\d{6}$/.test(X.trim())||(b.jn_vcode="请输入 6 位验证码");const Je=Is(ve);Je&&(b.jn_pwd=Je),Ke||(b.jn_consent="请阅读并同意隐私政策和使用条款");for(const Re of["jn_code","jn_name","jn_dept","jn_account","jn_vcode","jn_pwd","jn_consent"])Ue(Re);if(st(),Object.keys(b).length>0){const Re=Object.keys(b)[0];w.querySelector(`#au-${Re}`)?.focus({preventScroll:!0});return}ke=!0,xt("正在提交…","注册并申请加入");try{if(p=await t.registerAndJoin({inviteCode:ze,displayName:D.trim(),departmentTitle:R.trim()||void 0,account:Ft(B),verificationCode:X.trim(),password:ve,consentAcceptedAt:new Date().toISOString()}),o)return;ke=!1,se()}catch(Re){if(o)return;ke=!1,H=Re instanceof Error?Re.message:"暂时无法提交申请，请稍后再试。",xt("正在提交…","注册并申请加入"),st()}})}function na(w){N.bind(w),el(w);const M=w.querySelector("#au-ap_org"),x=w.querySelector("#au-ap_prov"),j=w.querySelector("#au-ap_city"),T=w.querySelector("#au-ap_name"),de=w.querySelector("#au-ap_dept"),Ee=w.querySelector("#au-ap_email"),De=w.querySelector("#au-ap_phone"),Ce=w.querySelector("#au-ap_sms"),ze=w.querySelector("#au-ap_overview"),_e=w.querySelector("#au-ap_overview-count"),Je=w.querySelector("#au-ap_consent");M?.addEventListener("input",()=>{G=M.value,(b.ap_org||H)&&(delete b.ap_org,H="",Ue("ap_org"),st())}),x?.addEventListener("change",()=>{Y=x.value,x.classList.toggle("is-placeholder",!Y);const Re=oi(Y);ue=Re.length===1?Re[0]:"",j&&(j.disabled=!Y,j.innerHTML=`<option value="" ${ue?"":"selected"}>城市</option>`+Re.map(je=>`<option value="${a(je)}" ${ue===je?"selected":""}>${a(je)}</option>`).join(""),j.classList.toggle("is-placeholder",!ue)),Y&&ue&&b.ap_region&&(delete b.ap_region,Ue("ap_region"))}),j?.addEventListener("change",()=>{ue=j.value,j.classList.toggle("is-placeholder",!ue),Y&&ue&&b.ap_region&&(delete b.ap_region,Ue("ap_region"))}),T?.addEventListener("input",()=>{Ye=T.value,(b.ap_name||H)&&(delete b.ap_name,H="",Ue("ap_name"),st())}),de?.addEventListener("input",()=>{ne=de.value,b.ap_dept&&(delete b.ap_dept,Ue("ap_dept"))}),Ee?.addEventListener("input",()=>{Be=Ee.value,(b.ap_email||H)&&(delete b.ap_email,H="",Ue("ap_email"),st())}),De?.addEventListener("input",()=>{if(me=De.value,K+=1,Ge||P>0){Ge="",Q();const Re=w.querySelector("#au-ap_phone-hint");Re&&(Re.textContent="");const je=w.querySelector('[data-role="ap-novcode-wrap"]');je&&(je.hidden=!0),N.close(!1);const mt=w.querySelector('[data-act="ap-send-code"]');mt&&(mt.disabled=!1,mt.textContent="获取验证码")}(b.ap_phone||H)&&(delete b.ap_phone,H="",Ue("ap_phone"),st())}),Ce?.addEventListener("input",()=>{Oe=Ce.value.replace(/\D/g,"").slice(0,6),Ce.value=Oe,(b.ap_sms||H)&&(delete b.ap_sms,H="",Ue("ap_sms"),st())}),ze?.addEventListener("input",()=>{Ne=ze.value;const Re=Sa(Ne);_e&&(Re>=dn*.8?(_e.textContent=`${Re} / ${dn}`,_e.hidden=!1):_e.hidden=!0),b.ap_overview&&Re<=dn&&(delete b.ap_overview,Ue("ap_overview"))}),Je?.addEventListener("change",()=>{ye=Je.checked,ye&&b.ap_consent&&(delete b.ap_consent,Ue("ap_consent"))}),w.querySelector('[data-act="ap-send-code"]')?.addEventListener("click",Re=>{const je=Oa(me);if(je){b.ap_phone=je,Ue("ap_phone"),De?.focus({preventScroll:!0});return}if(!ye){v=()=>{ye=!0,Je&&(Je.checked=!0),delete b.ap_consent,Ue("ap_consent"),ct()},Nt("consent_ask",Re.currentTarget);return}ct()}),w.querySelector('form[data-reg-form="apply"]')?.addEventListener("submit",async Re=>{if(Re.preventDefault(),ke)return;b={},H="",G.trim()?Sa(G.trim())>Ri&&(b.ap_org=`机构名称不超过 ${Ri} 个字`):b.ap_org="请输入机构名称",(!Y||!ue)&&(b.ap_region="请选择所在地区"),Ye.trim()?Sa(Ye.trim())>Cn&&(b.ap_name=`姓名不超过 ${Cn} 个字`):b.ap_name="请输入姓名",Sa(ne.trim())>_o&&(b.ap_dept=`部门 / 职务不超过 ${_o} 个字`),Fn(Be)||(b.ap_email="请输入有效的电子邮箱");const je=Oa(me);je&&(b.ap_phone=je),/^\d{6}$/.test(Oe.trim())||(b.ap_sms="请输入 6 位短信验证码"),Sa(Ne)>dn&&(b.ap_overview=`项目概况不超过 ${dn} 个字`),ye||(b.ap_consent="请阅读并同意隐私政策和使用条款");for(const mt of["ap_org","ap_region","ap_name","ap_dept","ap_email","ap_phone","ap_sms","ap_overview","ap_consent"])Ue(mt);if(st(),Object.keys(b).length>0){const mt=Object.keys(b)[0],vt=mt==="ap_region"?Y?"au-ap_city":"au-ap_prov":`au-${mt}`;w.querySelector(`#${vt}`)?.focus({preventScroll:!0});return}ke=!0,xt("正在提交…","提交开通申请");try{if(u=await t.submitOrgApplication({organizationName:G.trim(),province:Y,city:ue,contactName:Ye.trim(),departmentTitle:ne.trim()||void 0,email:Ft(Be),phone:Ft(me),smsCode:Oe.trim(),projectOverview:Ne.trim()||void 0,consentAcceptedAt:new Date().toISOString()}),o)return;ke=!1,se()}catch(mt){if(o)return;ke=!1,H=mt instanceof Error?mt.message:"暂时无法提交开通申请，请稍后再试。",xt("正在提交…","提交开通申请"),st()}})}function Yt(){N.close(!1);const w=e.querySelector('[data-role="reg-body-host"]');w&&(s==="join"?(w.innerHTML=Et(),Ct(w)):(w.innerHTML=wt(),na(w)))}function Dt(w,M=!1){s===w||ke||(s=w,b={},H="",y="",e.querySelectorAll('[data-act="switch-reg-tab"]').forEach(x=>{const j=x.dataset.tab===w;x.setAttribute("aria-selected",String(j)),x.tabIndex=j?0:-1,j&&M&&x.focus({preventScroll:!0})}),O(!0),Yt(),e.querySelector(".au-left")?.scrollTo({top:0}))}function Ht(){if(u)return{title:"开通申请已提交 ｜ PACOM Station",bodyHtml:`
          <h1 class="au-h1">开通申请已提交</h1>
          <p class="au-lead">预计 1–2 个工作日完成审核，审核通过后将发送开通链接至你的邮箱。</p>
          <div class="au-summary-card">
            <div class="au-summary-row">
              <span class="au-summary-k">申请单号</span>
              <span class="au-summary-v au-summary-v-copy is-tabular">
                <span>${a(u.applicationId)}</span>
                <button type="button" class="au-summary-copy-btn" data-act="copy-receipt" data-copy-val="${a(u.applicationId)}" aria-label="复制申请单号" title="复制申请单号">${oo}</button>
              </span>
            </div>
            <div class="au-summary-row"><span class="au-summary-k">申请机构</span><span class="au-summary-v">${a(u.organizationName)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">通知邮箱</span><span class="au-summary-v is-tabular">${a(u.maskedEmail)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">当前状态</span><span class="au-status-pill au-status-pill--pending">待审核</span></div>
          </div>
          <button type="button" class="au-secondary" data-act="back-login"><span>返回登录</span></button>
        `};const w=p;return{title:"加入申请已提交 ｜ PACOM Station",bodyHtml:`
        <h1 class="au-h1">加入申请已提交</h1>
        <p class="au-lead">已提交至<b>${a(w.organizationName)}</b>，管理员批准后将发送登录通知。</p>
        <div class="au-summary-card">
          <div class="au-summary-row">
            <span class="au-summary-k">申请单号</span>
            <span class="au-summary-v au-summary-v-copy is-tabular">
              <span>${a(w.requestId)}</span>
              <button type="button" class="au-summary-copy-btn" data-act="copy-receipt" data-copy-val="${a(w.requestId)}" aria-label="复制申请单号" title="复制申请单号">${oo}</button>
            </span>
          </div>
          <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${a(w.organizationName)}</span></div>
          <div class="au-summary-row"><span class="au-summary-k">登录账户</span><span class="au-summary-v is-tabular">${a(w.maskedAccount)}</span></div>
          <div class="au-summary-row"><span class="au-summary-k">当前状态</span><span class="au-status-pill au-status-pill--pending">待管理员审批</span></div>
        </div>
        <div class="au-ferr" id="au-reg-ferr" role="alert" ${H?"":"hidden"}>
          ${Na}
          <span data-role="ferr-text">${a(H)}</span>
        </div>
        <button type="button" class="au-secondary" data-act="back-login"><span>返回登录</span></button>
        ${t.withdrawJoinApplication?`
          <div class="au-quiet-action">
            <button type="button" class="au-quiet-btn" data-act="ask-withdraw" ${g?"disabled":""}>${g?"正在撤回…":"撤回申请"}</button>
          </div>`:""}
      `}}function da(w){U(),W=w,re=window.setInterval(()=>{W-=1,W<=0&&U();const M=e.querySelector('[data-act="iv-send-sec"]');M&&(M.disabled=W>0,M.textContent=W>0?`${W} 秒后重发`:we?"重新获取":"获取验证码")},1e3)}function St(w){return w.requiredSecondaryChannel!==void 0?w.requiredSecondaryChannel:Hl(w.kind,w.role,w.targetChannel)}function pa(w){return Ft(w).toLowerCase().replace(/[\s\-()]/g,"")}function Xa(w,M){if(!w)return!1;const x=pa(M.targetValue);if(!x)return!1;const j=M.targetChannel==="email"?w.email:w.phone;return!!j&&pa(j)===x}async function Ma(w){const M=w==="phone"?Oa(pe):Fn(pe)?"":"请输入有效的电子邮箱";if(M){b.iv_sec=M,Ue("iv_sec"),e.querySelector("#au-iv_sec")?.focus({preventScroll:!0});return}delete b.iv_sec,Ue("iv_sec");const x=Ft(pe),j=++F,T=e.querySelector('[data-act="iv-send-sec"]');T&&(T.disabled=!0,T.textContent="发送中…");try{const de=await t.sendVerificationCode({target:x,purpose:"bind",consentAcceptedAt:new Date().toISOString()});if(o||j!==F||Ft(pe)!==x)return;we=de.maskedTarget||Ua(x);const Ee=e.querySelector("#au-iv_sec-hint");Ee&&(Ee.textContent=`验证码已发送至 ${we}`);const De=e.querySelector('[data-role="iv-novcode-wrap"]');De&&(De.hidden=!1),da(de.cooldownSeconds||60),T&&(T.disabled=!0,T.textContent=`${W} 秒后重发`),e.querySelector("#au-iv_seccode")?.focus({preventScroll:!0})}catch(de){if(o||j!==F||Ft(pe)!==x)return;T&&(T.disabled=!1,T.textContent=we?"重新获取":"获取验证码"),H=de instanceof Error?de.message:"暂时无法发送验证码，请稍后再试。",st()}}function wa(){if(L)return{title:"核验链接 ｜ PACOM Station",bodyHtml:`
          <div class="au-loading-state" role="status" aria-live="polite">
            <span class="au-spinner au-spinner--muted" aria-hidden="true"></span>
            <span>正在核验链接…</span>
          </div>
        `};if(_&&_.status==="accepted"){const _e=_.kind==="owner",Je=_e?"机构已完成开通":"邀请已被接受",Re=c?`该${_e?"开通":"邀请"}链接已完成激活，你可以直接进入工作区访问<b>${a(_.organizationName)}</b>。`:`该${_e?"开通":"邀请"}链接已完成激活，你可以直接登录访问<b>${a(_.organizationName)}</b>。`;return{title:`${Je} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${Je}</h1>
          <p class="au-lead">${Re}</p>
          <button type="button" class="au-secondary" data-act="${c?"iv-back-ws":"back-login"}"><span>${c?"进入工作区":"前往登录"}</span></button>
        `}}if(ee||!_||_.status!=="pending"){const _e=_?.kind==="owner",Je=_?.organizationName?a(_.organizationName):"",Re=_?.inviterName?a(_.inviterName):"机构管理员";let je="邀请链接已失效",mt="此链接无效或已过期，请联系邀请人或机构管理员重新发送。";return ee?mt=a(ee):_?.status==="expired"?(je=_e?"开通链接已过期":"邀请链接已过期",mt=_e?`开通${Je?`<b>${Je}</b>的`:""}链接已过期，请联系支持团队重新发送。`:`加入${Je?`<b>${Je}</b>的`:""}邀请链接已过期，请联系${Re}重新发送。`):_?.status==="revoked"&&(je=_e?"开通链接已撤销":"邀请已撤销",mt=_e?`开通${Je?`<b>${Je}</b>的`:""}链接已被撤销，请联系支持团队重新发送。`:`加入${Je?`<b>${Je}</b>的`:""}邀请已被撤销，如需加入请联系${Re}重新发送。`),{title:`${je} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${je}</h1>
          <p class="au-lead">${mt}</p>
          <button type="button" class="au-secondary" data-act="${c?"iv-back-ws":"back-login"}"><span>${c?"返回工作区":"返回登录"}</span></button>
        `}}const w=_,M=w.kind==="owner",x=M?"开通机构":"加入机构",j=w.targetChannel==="phone"?"受邀手机号码":"受邀电子邮箱",T=w.targetChannel==="phone"?ii(w.targetValue):w.targetValue;if(c){if(Xa(c,w)){const je=M?`<b>${a(w.organizationName)}</b>已审核通过，确认后即以机构管理员身份完成开通。<span class="au-lead-meta">有效期至 ${a(w.expiresAt)}</span>`:`${a(w.inviterName||"机构管理员")}邀请你以${a(w.roleLabel||"成员")}身份加入<b>${a(w.organizationName)}</b>。<span class="au-lead-meta">有效期至 ${a(w.expiresAt)}</span>`;return{title:`${x} ｜ PACOM Station`,bodyHtml:`
            <h1 class="au-h1">${x}</h1>
            <p class="au-lead">${je}</p>
            <div class="au-summary-card">
              <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${a(w.organizationName)}</span></div>
              <div class="au-summary-row"><span class="au-summary-k">授予角色</span><span class="au-summary-v">${a(w.roleLabel||(M?"机构管理员":"成员"))}</span></div>
              <div class="au-summary-row"><span class="au-summary-k">当前账户</span><span class="au-summary-v is-tabular">${a(c.displayName)} ｜ ${a(T)}</span></div>
            </div>
            <div class="au-ferr" id="au-reg-ferr" role="alert" ${H?"":"hidden"}>
              ${Na}
              <span data-role="ferr-text">${a(H)}</span>
            </div>
            <button type="button" class="au-primary" data-act="iv-confirm-join" ${ke?"disabled":""}>
              ${ke?'<span class="au-spinner" aria-hidden="true"></span><span>正在处理…</span>':`<span>${M?"确认开通":"确认加入"}</span>`}
            </button>
            <div class="au-quiet-action">
              <button type="button" class="au-quiet-btn" data-act="iv-back-ws">返回工作区</button>
            </div>
          `}}const _e=Ua(w.targetValue),Je=c.email||(c.phone?ii(c.phone):"");return{title:"请切换至受邀账户 ｜ PACOM Station",bodyHtml:`
          <h1 class="au-h1">请切换至受邀账户</h1>
          <p class="au-lead">${M?`该开通链接面向 <b>${a(_e)}</b> 开通${a(w.organizationName)}，与当前登录账户不一致。`:`该邀请面向 <b>${a(_e)}</b> 加入${a(w.organizationName)}，与当前登录账户不一致。`}</p>
          <div class="au-summary-card">
            <div class="au-summary-row"><span class="au-summary-k">当前账户</span><span class="au-summary-v is-tabular">${a(c.displayName)}${Je?` ｜ ${a(Je)}`:""}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">受邀账户</span><span class="au-summary-v is-tabular">${a(_e)}</span></div>
          </div>
          <button type="button" class="au-primary" data-act="iv-switch-account"><span>切换账户登录</span></button>
          <div class="au-quiet-action">
            <button type="button" class="au-quiet-btn" data-act="iv-back-ws">返回工作区</button>
          </div>
        `}}if(w.accountExists){const _e=M?`<b>${a(w.organizationName)}</b>已审核通过，请先登录已有账户完成开通。<span class="au-lead-meta">有效期至 ${a(w.expiresAt)}</span>`:`${a(w.inviterName||"机构管理员")}邀请你以${a(w.roleLabel||"成员")}身份加入<b>${a(w.organizationName)}</b>，请先登录已有账户完成确认。<span class="au-lead-meta">有效期至 ${a(w.expiresAt)}</span>`;return{title:`${x} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${x}</h1>
          <p class="au-lead">${_e}</p>
          <div class="au-summary-card">
            <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${a(w.organizationName)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">授予角色</span><span class="au-summary-v">${a(w.roleLabel||(M?"机构管理员":"成员"))}</span></div>
            <div class="au-summary-row">
              <span class="au-summary-k">受邀账户</span>
              <span class="au-summary-v au-summary-v-copy is-tabular">
                <span>${a(T)}</span>
                <span class="au-status-pill au-status-pill--neutral">已注册</span>
              </span>
            </div>
          </div>
          <button type="button" class="au-primary" data-act="iv-go-login"><span>${M?"登录并开通":"登录并加入"}</span></button>
        `}}const de=M?`<b>${a(w.organizationName)}</b>已审核通过，设置密码后即以机构管理员身份开通。<span class="au-lead-meta">有效期至 ${a(w.expiresAt)}</span>`:`${a(w.inviterName||"机构管理员")}邀请你以${a(w.roleLabel||"成员")}身份加入<b>${a(w.organizationName)}</b>。<span class="au-lead-meta">有效期至 ${a(w.expiresAt)}</span>`,Ee=M?"完成开通":"注册并加入",De=St(w),Ce=M?`
        <div class="au-field">
          <div class="au-lab">
            <span class="au-lab-t">管理员账户</span>
            <span class="au-lab-status">${ni}<span>已核验</span></span>
          </div>
          <div class="au-verified-card">
            <div class="au-verified-row">
              <span class="au-verified-k">${w.targetChannel==="phone"?"手机号码":"电子邮箱"}</span>
              <span class="au-verified-v">${a(T)}</span>
            </div>
            ${w.verifiedSecondaryMasked?`
              <div class="au-verified-row">
                <span class="au-verified-k">${w.targetChannel==="phone"?"电子邮箱":"手机号码"}</span>
                <span class="au-verified-v">${a(w.verifiedSecondaryMasked)}</span>
              </div>`:""}
          </div>
        </div>`:`
        <div class="au-field">
          <div class="au-lab">
            <span class="au-lab-t">${j}</span>
            <span class="au-lab-status">${ni}<span>已核验</span></span>
          </div>
          <div class="au-locked-card">
            <span class="au-locked-val">${a(T)}</span>
          </div>
        </div>`,ze=De?(()=>{const _e=De==="phone",Je=_e?"手机号码":"电子邮箱",Re=_e?"用于新设备登录、敏感操作与重置密码时的身份验证。":"机构管理员须绑定电子邮箱，用于接收订单、续费与安全通知。",je=_e?"短信验证码":"邮件验证码",mt=_e?"请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。":"请确认电子邮箱无误并检查垃圾邮件箱；如仍未收到，可点击页脚「联系我们」获取协助。";return`
            <div class="au-field ${b.iv_sec?"bad":""}" data-f="iv_sec">
              <div class="au-lab">
                <span class="au-lab-group">
                  <label for="au-iv_sec">${Je}</label>
                  ${An("au-iv-sec-info",`${Je}说明`,[Re])}
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_sec" name="iv_sec" class="au-in has-code-btn" type="${_e?"tel":"email"}" inputmode="${_e?"tel":"email"}" autocomplete="${_e?"tel":"email"}" autocapitalize="none" autocorrect="off" spellcheck="false" value="${a(pe)}" aria-invalid="${b.iv_sec?"true":"false"}" />
                <button type="button" class="au-suffix au-getcode" data-act="iv-send-sec" ${W>0?"disabled":""}>
                  ${W>0?`${W} 秒后重发`:we?"重新获取":"获取验证码"}
                </button>
              </div>
              <p class="au-err" id="au-iv_sec-err" aria-live="polite">${a(b.iv_sec??"")}</p>
              <p class="au-hint" id="au-iv_sec-hint" role="status" aria-live="polite">${we?`验证码已发送至 ${a(we)}`:""}</p>
            </div>

            <div class="au-field ${b.iv_seccode?"bad":""}" data-f="iv_seccode">
              <div class="au-lab">
                <label for="au-iv_seccode">${je}</label>
                <span data-role="iv-novcode-wrap" ${we?"":"hidden"}>
                  <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-iv-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-iv-novcode-pop"><span>收不到验证码？</span></button>
                  <span id="au-iv-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
                    <span class="ws-info-text">${mt}</span>
                  </span>
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_seccode" name="iv_seccode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${a(Se)}" aria-invalid="${b.iv_seccode?"true":"false"}" />
              </div>
              <p class="au-err" id="au-iv_seccode-err" aria-live="polite">${a(b.iv_seccode??"")}</p>
            </div>
          `})():"";return{title:`${x} ｜ PACOM Station`,bodyHtml:`
        <h1 class="au-h1">${x}</h1>
        <p class="au-lead">${de}</p>
        <form class="au-reg-form" data-reg-form="invite" novalidate>
          <fieldset ${ke?"disabled":""}>
            ${Ce}

            <div class="au-field ${b.iv_name?"bad":""}" data-f="iv_name">
              <div class="au-lab"><label for="au-iv_name">姓名</label></div>
              <div class="au-ctl">
                <input id="au-iv_name" name="iv_name" class="au-in" type="text" autocomplete="name" value="${a(te)}" aria-invalid="${b.iv_name?"true":"false"}" />
              </div>
              <p class="au-err" id="au-iv_name-err" aria-live="polite">${a(b.iv_name??"")}</p>
            </div>

            ${ze}

            <div class="au-field ${b.iv_pwd?"bad":""}" data-f="iv_pwd">
              <div class="au-lab">
                <span class="au-lab-group">
                  <label for="au-iv_pwd">设置密码</label>
                  ${An("au-iv-pwd-info","设置密码说明",ks)}
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_pwd" name="iv_pwd" class="au-in has-suffix" type="${fe?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${a(ae)}" aria-invalid="${b.iv_pwd?"true":"false"}" />
                <button type="button" class="au-suffix au-eye" data-act="iv-toggle-eye" aria-controls="au-iv_pwd" aria-label="${fe?"隐藏密码":"显示密码"}">
                  ${fe?Ha:Va}
                </button>
              </div>
              <p class="au-err" id="au-iv_pwd-err" aria-live="polite">${a(b.iv_pwd??"")}</p>
            </div>

            ${Ut("au-iv_consent","iv_consent",ce,"iv_consent")}

            <div class="au-ferr" id="au-reg-ferr" role="alert" ${H?"":"hidden"}>
              ${Na}
              <span data-role="ferr-text">${a(H)}</span>
            </div>

            <button type="submit" class="au-primary" ${ke?"disabled":""}>
              ${ke?`<span class="au-spinner" aria-hidden="true"></span><span>${M?"正在开通…":"正在提交…"}</span>`:`<span>${Ee}</span>`}
            </button>
          </fieldset>
        </form>
      `}}function Z(){N.bind(e),e.querySelector('[data-act="iv-back-ws"]')?.addEventListener("click",()=>{ot(),n.onBackToWorkspace?n.onBackToWorkspace():n.onBackToLogin()}),e.querySelector('[data-act="iv-go-login"]')?.addEventListener("click",()=>{if(!_)return;const ze=`#invite?token=${encodeURIComponent(_.token)}`,_e=_.kind==="owner"?`登录后即可开通${_.organizationName}`:`登录后即可加入${_.organizationName}`;ot(),n.onGoLoginForInvite?n.onGoLoginForInvite(_.targetValue,_e,ze):n.onBackToLogin()}),e.querySelector('[data-act="iv-switch-account"]')?.addEventListener("click",()=>{if(!_)return;const ze=`#invite?token=${encodeURIComponent(_.token)}`,Je=`请使用 ${Ua(_.targetValue)} 登录以${_.kind==="owner"?"开通机构":"接受邀请"}`;ot(),n.onSwitchAccountForInvite?n.onSwitchAccountForInvite(ze,Je):n.onBackToLogin()}),e.querySelector('[data-act="iv-confirm-join"]')?.addEventListener("click",async()=>{if(!(ke||!_)){ke=!0,H="",se();try{const ze=await t.acceptInvitation({token:_.token});if(o)return;ot(),n.onAuthenticated(ze)}catch(ze){if(o)return;ke=!1,H=ze instanceof Error?ze.message:"暂时无法确认加入，请稍后再试。",se()}}});const w=e.querySelector('form[data-reg-form="invite"]');if(!w||!_)return;const M=e.querySelector("#au-iv_name"),x=e.querySelector("#au-iv_sec"),j=e.querySelector("#au-iv_seccode"),T=e.querySelector("#au-iv_pwd"),de=e.querySelector("#au-iv_consent"),Ee=_.kind==="owner",De=Ee?"完成开通":"注册并加入",Ce=St(_);M?.addEventListener("input",()=>{te=M.value,(b.iv_name||H)&&(delete b.iv_name,H="",Ue("iv_name"),st())}),x?.addEventListener("input",()=>{if(pe=x.value,F+=1,we||W>0){we="",U();const ze=e.querySelector("#au-iv_sec-hint");ze&&(ze.textContent="");const _e=e.querySelector('[data-role="iv-novcode-wrap"]');_e&&(_e.hidden=!0),N.close(!1);const Je=e.querySelector('[data-act="iv-send-sec"]');Je&&(Je.disabled=!1,Je.textContent="获取验证码")}(b.iv_sec||H)&&(delete b.iv_sec,H="",Ue("iv_sec"),st())}),j?.addEventListener("input",()=>{Se=j.value.replace(/\D/g,"").slice(0,6),j.value=Se,(b.iv_seccode||H)&&(delete b.iv_seccode,H="",Ue("iv_seccode"),st())}),T?.addEventListener("input",()=>{ae=T.value,(b.iv_pwd||H)&&(delete b.iv_pwd,H="",Ue("iv_pwd"),st())}),de?.addEventListener("change",()=>{ce=de.checked,ce&&b.iv_consent&&(delete b.iv_consent,Ue("iv_consent"))}),e.querySelector('[data-act="iv-send-sec"]')?.addEventListener("click",ze=>{if(!Ce)return;const _e=Ce==="phone"?Oa(pe):Fn(pe)?"":"请输入有效的电子邮箱";if(_e){b.iv_sec=_e,Ue("iv_sec"),x?.focus({preventScroll:!0});return}if(!ce){v=()=>{ce=!0,de&&(de.checked=!0),delete b.iv_consent,Ue("iv_consent"),Ma(Ce)},Nt("consent_ask",ze.currentTarget);return}Ma(Ce)}),e.querySelector('[data-act="iv-toggle-eye"]')?.addEventListener("click",ze=>{fe=!fe;const _e=ze.currentTarget;if(T){const Je=T.selectionStart,Re=T.selectionEnd;T.type=fe?"text":"password",T.focus({preventScroll:!0}),Je!==null&&Re!==null&&T.setSelectionRange(Je,Re)}_e.setAttribute("aria-label",fe?"隐藏密码":"显示密码"),_e.innerHTML=fe?Ha:Va}),w.addEventListener("submit",async ze=>{if(ze.preventDefault(),ke||!_)return;if(b={},H="",te.trim()?Sa(te.trim())>Cn&&(b.iv_name=`姓名不超过 ${Cn} 个字`):b.iv_name="请输入姓名",Ce){const Re=Ce==="phone"?Oa(pe):Fn(pe)?"":"请输入有效的电子邮箱";Re&&(b.iv_sec=Re),/^\d{6}$/.test(Se.trim())||(b.iv_seccode=Ce==="phone"?"请输入 6 位短信验证码":"请输入 6 位邮件验证码")}const _e=Is(ae);_e&&(b.iv_pwd=_e),ce||(b.iv_consent="请阅读并同意隐私政策和使用条款");const Je=Ce?["iv_name","iv_sec","iv_seccode","iv_pwd","iv_consent"]:["iv_name","iv_pwd","iv_consent"];for(const Re of Je)Ue(Re);if(st(),Object.keys(b).length>0){const Re=Object.keys(b)[0];e.querySelector(`#au-${Re}`)?.focus({preventScroll:!0});return}ke=!0,xt(Ee?"正在开通…":"正在提交…",De);try{const Re=await t.acceptInvitation({token:_.token,displayName:te.trim(),password:ae,consentAcceptedAt:new Date().toISOString(),...Ce?{secondaryContact:Ft(pe),secondaryVerificationCode:Se.trim()}:{}});if(o)return;ot(),n.onAuthenticated(Re)}catch(Re){if(o)return;ke=!1,H=Re instanceof Error?Re.message:"暂时无法完成激活，请稍后再试。",xt(Ee?"正在开通…":"正在提交…",De),st()}})}function se(){C?.(),C=null,N.close(!1);let w="";if(p||u){const M=Ht();document.title=M.title,w=M.bodyHtml}else if(k){const M=wa();document.title=M.title,w=M.bodyHtml}else document.title="注册 ｜ PACOM Station",w=`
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
              <div class="au-logo">${Gi}</div>
              ${w}
            </main>
          </div>
          ${Xi()}
        </section>
        <aside class="au-art" aria-hidden="true">
          <div class="au-art-frame">
            <img src="./media/auth-hero.webp" alt="" />
          </div>
        </aside>
      </div>
      <div data-role="modal-host"></div>
    `,e.querySelectorAll('[data-act="back-login"]').forEach(M=>{M.addEventListener("click",()=>{ot(),n.onBackToLogin()})}),e.querySelectorAll('[data-act="open-contact"]').forEach(M=>{M.addEventListener("click",x=>{Nt("contact",x.currentTarget)})}),e.querySelector('[data-act="ask-withdraw"]')?.addEventListener("click",M=>{!p||!t.withdrawJoinApplication||g||Nt("withdraw_confirm",M.currentTarget)}),e.querySelectorAll('[data-act="copy-receipt"]').forEach(M=>{M.addEventListener("click",()=>{const x=M.dataset.copyVal??"";x&&(navigator.clipboard?.writeText&&navigator.clipboard.writeText(x).catch(()=>{}),M.classList.add("is-copied"),M.setAttribute("aria-label","已复制申请单号"),M.innerHTML=Ki,Ie!==null&&window.clearTimeout(Ie),Ie=window.setTimeout(()=>{Ie=null,M.classList.remove("is-copied"),M.setAttribute("aria-label","复制申请单号"),M.innerHTML=oo},1800))})}),!p&&!u&&!k?(e.querySelectorAll('[data-act="switch-reg-tab"]').forEach(M=>{M.addEventListener("click",()=>{const x=M.dataset.tab;x&&Dt(x,!1)}),M.addEventListener("keydown",x=>{const j=La.indexOf(s);x.key==="ArrowRight"?(x.preventDefault(),Dt(La[(j+1)%La.length],!0)):x.key==="ArrowLeft"?(x.preventDefault(),Dt(La[(j-1+La.length)%La.length],!0)):x.key==="Home"?(x.preventDefault(),Dt(La[0],!0)):x.key==="End"&&(x.preventDefault(),Dt(La[La.length-1],!0))})}),Yt(),O(!1),document.fonts?.ready.then(()=>{o||O(!1)})):k&&!L&&Z(),C=tl(e)}se(),k&&m&&!p&&!u?(async()=>{try{const w=await t.getInvitationPreview(m);if(o)return;if(_=w,te=w.prefillName??"",L=!1,se(),!c&&w.status==="pending"&&!w.accountExists){const M=St(w),x=te.trim()?M?"#au-iv_sec":"#au-iv_pwd":"#au-iv_name";e.querySelector(x)?.focus({preventScroll:!0})}}catch(w){if(o)return;L=!1,ee=w instanceof Error?w.message:"暂时无法读取邀请信息，请稍后再试。",se()}})():!k&&!p&&!u&&be.replace(/\D/g,"").length===9&&(Tt(be),e.querySelector("#au-jn_name")?.focus({preventScroll:!0}))}function Vc(e){const t=e.replace(/^#\/?/,"").split("?")[0]??"";return t==="login"||t==="register"||t==="join"||t==="apply"||t==="invite"}function Hc(e){const t=e.replace(/^#\/?/,""),[n="",o=""]=t.split("?"),s=new URLSearchParams(o);if(n==="invite")return{kind:"invite",inviteToken:(s.get("token")??"").trim()};if(n==="register"||n==="join"||n==="apply"){const i=s.get("tab");return{kind:"register",initialMode:n==="apply"||i==="apply"?"apply":"join",prefillCode:s.get("code")??void 0}}return{kind:"login"}}export{Aa as a,Bc as b,Pc as c,Nc as d,Oc as e,Rc as f,Fe as g,Ba as h,Vc as i,Xs as j,Uc as m,Hc as p,Pi as r,Za as s,Tc as u,Gt as w};
