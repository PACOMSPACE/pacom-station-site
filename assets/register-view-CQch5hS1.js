import{j as Ii,R as Po,n as kn,e as Zn,h as xr,B as Xt,k as kr,M as go,z as Ir,a as Ps,b as jr,g as Er}from"./contracts-Ci8IAzUY.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const i of r.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&o(i)}).observe(document,{childList:!0,subtree:!0});function a(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function o(s){if(s.ep)return;s.ep=!0;const r=a(s);fetch(s.href,r)}})();let Os;function Ld(e){Os=e}const oa={get persistent(){return Os?.persistent??globalThis.localStorage},get tab(){return Os?.tab??globalThis.sessionStorage}};function Ga(e,t,a){const o=e.floors.find(r=>r.id===a),s=o&&e.buildings.find(r=>r.id===o.buildingId);return!!s&&!t.allowedZoneIds?.length&&t.allowedFloorIds.includes(a)&&t.allowedBuildingIds.includes(s.id)&&t.allowedProjectIds.includes(s.projectId)}function gl(e){const t=e.filter(a=>a.hardwareBinding).length;return t?`仍有 ${e.length} 台登记设备，其中 ${t} 台已绑定。请先解绑，再移除登记设备。`:e.length?`仍有 ${e.length} 台登记设备，移除设备后可删除。`:""}function ga(e){const t=typeof e=="object"&&e!==null&&"status"in e?e.status:void 0,a=typeof e=="object"&&e!==null&&"code"in e?String(e.code??""):"",o=e instanceof Error?e.message:String(e),s=o.replace(/^\s*(?:400|401|403|404|409|500)\s+[A-Z_]+:\s*/i,"").trim()||o;return typeof t=="number"?{status:t===403?"forbidden":"error",detail:s}:{status:a.toUpperCase()==="FORBIDDEN"||/^403\b|\bFORBIDDEN\b|无权/i.test(o)?"forbidden":"error",detail:s}}function ka(e,t,a){const o=a.allowedZoneIds?.length?new Set(a.allowedZoneIds):null;return e.filter(s=>!(s.floorId!==t||o&&(!s.logicalZoneId||!o.has(s.logicalZoneId))))}function Js(e,t,a,o,s){if(!t.allowedFloorIds.includes(e))return{alarms:[],orders:[]};const r=!!t.allowedZoneIds?.length,i=new Set(ka(a,e,t).map(m=>m.id)),d=o.filter(m=>m.floorId===e&&(!r||i.has(m.deviceId))),v=new Set(d.map(m=>m.id));return{alarms:d,orders:s.filter(m=>m.floorId===e&&(!r||(m.deviceId?i.has(m.deviceId):!!(m.alarmId&&v.has(m.alarmId)))))}}function Oa(e,t){const a=e.projects.filter(m=>t.allowedProjectIds.includes(m.id)),o=new Set(a.map(m=>m.id)),s=e.buildings.filter(m=>o.has(m.projectId)&&t.allowedBuildingIds.includes(m.id)),r=new Set(s.map(m=>m.id)),i=e.floors.filter(m=>r.has(m.buildingId)&&t.allowedFloorIds.includes(m.id)),d=new Set(i.map(m=>m.id)),v=e.zones.filter(m=>d.has(m.floorId)&&(!t.allowedZoneIds?.length||t.allowedZoneIds.includes(m.id)));return{projects:a,buildings:s,floors:i,zones:v}}function n(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}const Lr={"building-2":'<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>',"chart-column":'<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',"triangle-alert":'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',sparkles:'<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/>',"settings-2":'<path d="M20 7h-9"/><path d="M14 17H5"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/>',network:'<rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',"chevrons-up-down":'<path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',"chevron-left":'<path d="m15 18-6-6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',plus:'<path d="M5 12h14"/><path d="M12 5v14"/>',minus:'<path d="M5 12h14"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',"refresh-cw":'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',"arrow-left":'<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',star:'<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',check:'<path d="M20 6 9 17l-5-5"/>',menu:'<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',settings:'<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',"log-out":'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>',"panel-left":'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/>',"layout-dashboard":'<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',layers:'<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',"map-pin":'<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',list:'<path d="M3 12h.01"/><path d="M3 18h.01"/><path d="M3 6h.01"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M8 6h13"/>',"folder-kanban":'<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/><path d="M8 10v4"/><path d="M12 10v2"/><path d="M16 10v6"/>',waypoints:'<circle cx="12" cy="4.5" r="2.5"/><path d="m10.2 6.3-3.9 3.9"/><circle cx="4.5" cy="12" r="2.5"/><path d="M7 12h10"/><circle cx="19.5" cy="12" r="2.5"/><path d="m13.8 17.7 3.9-3.9"/><circle cx="12" cy="19.5" r="2.5"/>',plug:'<path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/>',calendar:'<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',zap:'<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',"shield-check":'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',"key-round":'<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',"more-horizontal":'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',pencil:'<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',"trash-2":'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>',upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',"clipboard-check":'<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>'};function Cr(e){return e>=20?"1.5":e>=16?"1.75":e>=14?"2":"2.25"}function Ae(e,t=16,a=""){const o=Cr(t);return`<svg${a?` class="${a}"`:""} width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${o}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;">${Lr[e]}</svg>`}const ps="pacom.web.spaceScope.v1";function qr(){try{if(oa.tab){const e=oa.tab.getItem(ps);if(e){const t=JSON.parse(e);if(t&&typeof t=="object"&&"level"in t)return t}}}catch{}return{level:"all-projects"}}let os;function on(){return os??=qr()}function an(e){os=e;try{oa.tab&&oa.tab.setItem(ps,JSON.stringify(e))}catch{}return os}function Ar(){try{return!!oa.tab.getItem(ps)}catch{return!1}}function ji(){os={level:"all-projects"};try{oa.tab&&oa.tab.removeItem(ps)}catch{}}function Ei(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面"))return 999;const a=t.match(/(-?\d+)/);if(!a)return 0;const o=Number(a[1]);return t.startsWith("B")?-Math.abs(o):o}function bl(e){if(e==="all")return{level:"all-projects"};const t=e.split(":");return t[0]==="project"&&t[1]?{level:"project",projectId:t[1]}:t[0]==="building"&&t[1]&&t[2]?{level:"building",projectId:t[1],buildingId:t[2]}:t[0]==="floor"&&t[1]&&t[2]&&t[3]?{level:"floor",projectId:t[1],buildingId:t[2],floorId:t[3]}:{level:"all-projects"}}function ca(e){switch(e.level){case"all-projects":return"all";case"project":return"project:"+e.projectId;case"building":return["building",e.projectId,e.buildingId].join(":");case"floor":return["floor",e.projectId,e.buildingId,e.floorId].join(":")}}function Mr(e){const t=Oa(e.tree,e.session.scope),a=e.maxGranularity??"floor",o=t.projects.map(b=>({key:"project:"+b.id,names:[b.name],level:"project"})),s=new Map(t.projects.map(b=>[b.id,b.name])),r=new Map(t.buildings.map(b=>[b.id,{key:["building",b.projectId,b.id].join(":"),names:[s.get(b.projectId),b.name],parent:"project:"+b.projectId,level:"building"}])),i=new Set(e.alarmFloorIds),d=a==="floor"?[...t.floors].sort((b,k)=>Ei(k.name)-Ei(b.name)).map(b=>{const k=r.get(b.buildingId);return{key:"floor:"+k.key.slice(9)+":"+b.id,names:[...k.names,b.name],parent:k.key,level:"floor",alarm:i.has(b.id)}}):[],v={key:"all",level:"all",names:["全部项目"]},m=[v,...o,...a==="project"?[]:r.values(),...d],c=new Map(m.map(b=>[b.key,b])),p=e.scope??on();let w=ca(p);return a==="project"&&p.level!=="all-projects"&&(w="project:"+p.projectId),a==="building"&&p.level==="floor"&&(w=["building",p.projectId,p.buildingId].join(":")),{choices:m,byKey:c,selected:c.get(w)??v,granularity:a,projectCount:o.length}}function Fr(e){const t=e.selected,a=t.parent?e.byKey.get(t.parent):void 0,o=t.level==="project"?t.key:t.level==="building"?t.parent:a?.parent,s=t.level==="building"?t.key:t.level==="floor"?t.parent:"";return{project:o||e.choices.find(r=>r.level==="project")?.key||"",building:s||e.choices.find(r=>r.level==="building"&&r.parent===(o||e.choices[1]?.key))?.key||"",column:t.level==="all"?"project":t.level,query:""}}function hl(e,t){const{choices:a,selected:o,granularity:s,byKey:r}=e;function i(b,k=!1,$=b.names.at(-1),g=""){const f=b.key===o.key&&!k,S=k&&(t.building===b.key||t.project===b.key);return`<button type="button" class="pacom-space-pop-item${f?" is-active":""}" ${k?"data-space-browse":"data-global-space-pick"}="${n(b.key)}"
      ${k?'aria-label="'+n("浏览"+$+"下级空间")+'"':'aria-current="'+f+'"'} ${S?'data-preview="true"':""}>
      <span class="pacom-space-choice-copy"><span>${n($)}${b.alarm?'<i class="pacom-elev-dot" aria-label="有告警"></i>':""}</span>${g?"<small>"+n(g)+"</small>":""}</span>
      ${f?Ae("check",16):k?Ae("chevron-right",16):""}</button>`}const d=b=>b.normalize("NFKC").toLowerCase().trim(),v=d(t.query).split(/[\s/|｜]+/u).filter(Boolean);if(v.length){const b=a.filter($=>v.every(g=>d($.names.join(" ")).includes(g))),k=$=>v.includes(d($.names.at(-1)))?0:1;return b.sort(($,g)=>k($)-k(g)),`<div class="pacom-space-pop-col" data-search-results><span class="pacom-space-pop-label" role="status">${b.length?b.length+" 个结果":s==="project"?"未找到匹配项目":"未找到匹配空间"}</span>
      ${b.map($=>i($,!1,$.names.at(-1),$.names.slice(0,-1).join(" / "))).join("")}
      ${b.length?"":'<button type="button" class="pacom-btn" data-clear-space-search>清除搜索</button>'}</div>`}function m(b,k,$,g){return`<div class="pacom-space-pop-col" data-space-column="${b}" ${t.column===b?"data-shown":""}>
      ${g?`<button type="button" class="pacom-space-back" data-space-back="${g}" aria-label="返回上一级">${Ae("chevron-left",14)} 返回</button>`:""}
      <span class="pacom-space-pop-label" role="heading" aria-level="2">${n(k)}</span>${$}</div>`}const c=a[0],p=[m("project","项目",i(c)+a.filter(b=>b.level==="project").map(b=>i(b,s!=="project")).join(""))],w=r.get(t.project);if(w&&s!=="project"){const b=a.filter($=>$.level==="building"&&$.parent===w.key);p.push(m("building",w.names[0]+" / 楼宇",i(w,!1,"选择整个项目")+b.map($=>i($,s==="floor")).join(""),"project"));const k=r.get(t.building);s==="floor"&&k?.parent===w.key&&p.push(m("floor",k.names.at(-1)+" / 楼层",i(k,!1,"选择整栋")+a.filter($=>$.parent===k.key).map($=>i($)).join(""),"building"))}return p.join("")}function _r(e,t,a){if(!t.projectCount)return"";const o=t.selected.names,s=o.join(" / "),r=o.map((d,v)=>v<o.length-1?`<span class="pacom-path-muted">${n(d)}</span>`:n(d)).join(" ｜ "),i=t.granularity==="project"?"搜索项目":t.granularity==="building"?"搜索项目或楼宇":"搜索项目、楼宇或楼层";return`${e.placement==="content"?"":'<span class="pacom-title-slash" aria-hidden="true">/</span>'}
    <div class="pacom-path-wrap" data-role="global-space-wrap">
      <button type="button" class="pacom-path-trigger" data-global-space-toggle="1" aria-expanded="${e.isOpen}" aria-haspopup="dialog" aria-label="查看范围，${n(s)}" title="${n(s)}">
        <span>${r}</span>${Ae("chevron-down",16)}</button>
      ${e.isOpen?`<div popover="manual" class="pacom-space-popover pacom-path-popover" role="dialog" aria-label="${t.granularity==="project"?"切换项目":"切换空间"}" data-role="global-space-pop">
        <div class="pacom-space-pop-head">${Ae("search",16)}<input name="globalSpaceSearch" autocomplete="off" data-global-space-search aria-label="${i}" placeholder="${i}" value="${n(a.query)}">
          <button type="button" class="pacom-space-close" data-close-space aria-label="关闭">${Ae("x",16)}</button></div>
        <div class="pacom-space-pop-cols">${hl(t,a)}</div></div>`:""}
    </div>`}function Kn(){let e,t,a=!1,o=!1,s=!1,r,i,d="",v;const m=new Map;let c,p=!1,w;return{deferWhileComposing(b){return!p||!i?.isConnected?!1:(w=b,!0)},render(b){c?.abort(),r=void 0,p=!1,w=void 0;const k=typeof document>"u"?null:document.activeElement,$=a&&b.isOpen?i:void 0;if(m.clear(),$?.querySelectorAll(".pacom-space-pop-col").forEach(g=>m.set(g.dataset.spaceColumn??"results",g.scrollTop)),d="",k&&$?.contains(k)){const g=["data-global-space-pick","data-space-browse","data-space-back","data-close-space","data-clear-space-search","data-global-space-search"].find(f=>k.hasAttribute(f));d=g?"["+g+'="'+CSS.escape(k.getAttribute(g)??"")+'"]':"[data-global-space-search]"}return i=void 0,v=a&&b.isOpen&&typeof HTMLInputElement<"u"&&k instanceof HTMLInputElement&&k.hasAttribute("data-global-space-search")?[k.selectionStart??0,k.selectionEnd??0]:void 0,e=Mr(b),(!a||!b.isOpen)&&(t=Fr(e)),a=b.isOpen,_r(b,e,t)},bind(b,k){const $=b.querySelector("button.pacom-path-trigger");o&&$&&($.focus({preventScroll:!0}),o=!1),$?.addEventListener("click",G=>{G.stopPropagation(),s=G.detail===0,k.onToggle()});function g(G){const re=G.dataset.globalSpacePick;!re||!e?.byKey.has(re)||(o=a,r?.(!0),k.onPick(an(bl(re))))}function f(G){G.querySelectorAll("[data-global-space-pick]").forEach(re=>{re.addEventListener("click",_=>{_.stopPropagation(),g(re)})})}if(f(b),!a||!$)return;const S=b.querySelector('[data-role="global-space-pop"]'),L=S?.querySelector("[data-global-space-search]"),te=S?.querySelector(".pacom-space-pop-cols");if(!S||!L||!te)return;i=S,S.toggleAttribute("data-keyboard-focus",s),c=new AbortController;const{signal:pe}=c;function fe(){p=!1;const G=w;w=void 0,G&&queueMicrotask(()=>{b.isConnected&&G()})}function le(G=!1){pe.aborted||(c?.abort(),r=void 0,a=!1,i=void 0,k.onDismiss(),fe(),S.remove(),$.setAttribute("aria-expanded","false"),G&&$.focus({preventScroll:!0}))}r=le,S.addEventListener("pointerdown",()=>{s=!1,S.removeAttribute("data-keyboard-focus")});function ie(){const G=$.getBoundingClientRect(),re=window.visualViewport,_=re?.width??innerWidth,q=re?.height??innerHeight,B=re?.offsetLeft??0,U=re?.offsetTop??0;if(G.bottom<=U||G.top>=U+q||G.right<=B||G.left>=B+_){le();return}const Y=Math.min(_-16,e.granularity==="floor"?640:e.granularity==="building"?480:Math.max(280,G.width)),ve=U+q-G.bottom-14,Ie=G.top-U-14,nt=ve<220&&Ie>ve,Q=Math.max(0,nt?Ie:ve);S.toggleAttribute("data-narrow",Y<520),S.style.width=Y+"px",S.style.maxHeight=Q+"px",S.style.left=Math.max(B+8,Math.min(G.left,B+_-Y-8))+"px",S.style.top=(nt?G.top-6-S.offsetHeight:G.bottom+6)+"px"}function K(G=!1){te.innerHTML=hl(e,t),f(te),ie(),G&&te.querySelector("[data-shown] .pacom-space-pop-item")?.focus()}S.showPopover?.(),ie();const oe=te.querySelector("[aria-current=true]"),ue=oe?.closest(".pacom-space-pop-col");!m.size&&oe&&ue&&oe.getClientRects().length&&(ue.scrollTop+=Math.max(0,oe.getBoundingClientRect().bottom-ue.getBoundingClientRect().bottom)),te.querySelectorAll(".pacom-space-pop-col").forEach(G=>{const re=m.get(G.dataset.spaceColumn??"results");re!==void 0&&(G.scrollTop=re)}),d&&(S.querySelector(d)??L).focus({preventScroll:!0}),v&&L.setSelectionRange(...v);function je(){!p&&t.query!==L.value&&(t.query=L.value,K())}L.addEventListener("compositionstart",()=>{p=!0}),L.addEventListener("compositionend",()=>{fe(),je()}),L.addEventListener("input",je),S.addEventListener("click",G=>{G.stopPropagation();const re=G.target.closest("button");if(!re)return;if(re.hasAttribute("data-close-space"))return le(!0);if(re.hasAttribute("data-clear-space-search")){L.value=t.query="",K(),L.focus();return}const _=re.dataset.spaceBack;if(_==="project"||_==="building"){t.column=_,K(!0);return}const q=e.byKey.get(re.dataset.spaceBrowse??"");if(q?.level==="project")t.project=q.key,t.building=e.choices.find(B=>B.parent===q.key)?.key??"",t.column="building";else if(q?.level==="building")t.building=q.key,t.column="floor";else return;K(!0)}),S.addEventListener("keydown",G=>{if(["Tab","ArrowDown","ArrowUp","Home","End"].includes(G.key)&&(s=!0,S.setAttribute("data-keyboard-focus","")),G.isComposing||G.keyCode===229)return;if(G.key==="Escape"){G.preventDefault(),G.stopPropagation(),le(!0);return}if(!["ArrowDown","ArrowUp","Home","End"].includes(G.key)||G.target===L&&["Home","End"].includes(G.key))return;const _=[...(G.target.closest(".pacom-space-pop-col")??te).querySelectorAll(".pacom-space-pop-item")].filter(Y=>Y.getClientRects().length);if(!_.length)return;G.preventDefault();const q=_.indexOf(document.activeElement),B=_.length-1,U=G.key==="Home"?0:G.key==="End"?B:G.key==="ArrowDown"?Math.min(B,q+1):q<0?B:Math.max(0,q-1);_[U]?.focus()});const ce=G=>{G.target instanceof Node&&!S.contains(G.target)&&!$.contains(G.target)&&le()};document.addEventListener("focusin",ce,{signal:pe}),document.addEventListener("pointerdown",ce,{capture:!0,signal:pe}),window.addEventListener("resize",ie,{signal:pe}),window.visualViewport?.addEventListener("resize",ie,{signal:pe}),window.visualViewport?.addEventListener("scroll",ie,{signal:pe}),document.addEventListener("scroll",G=>{S.contains(G.target)||ie()},{capture:!0,signal:pe});const me=new IntersectionObserver(G=>{G.some(re=>!re.isIntersecting)&&le()});me.observe($);const Le=new MutationObserver(()=>{S.isConnected||c?.abort()});Le.observe(b.ownerDocument.body,{childList:!0,subtree:!0}),pe.addEventListener("abort",()=>{Le.disconnect(),me.disconnect()},{once:!0})}}}function Dr(e){const t=new Map,a=2e3,o=()=>t.clear(),s=(i,d)=>{const v=t.get(i);if(v&&v.expiresAt>Date.now())return v.promise;const m={promise:d(),expiresAt:1/0};return t.set(i,m),m.promise.then(()=>{m.expiresAt=Date.now()+a},()=>{t.get(i)===m&&t.delete(i)}),m.promise};return{adapter:new Proxy(e,{get(i,d,v){if(d==="subscribeFloorEvents")return(c,p,w,b)=>i.subscribeFloorEvents(c,k=>((k.type==="telemetry.updated"||k.type==="device.connectivity")&&t.delete(`getFloorDevices:${c}`),k.type==="alarm.changed"&&(t.delete(`listAlarms:${c}`),t.delete(`listWorkOrders:${c}`)),p(k)),()=>{t.delete(`getFloorDevices:${c}`),t.delete(`listAlarms:${c}`),t.delete(`listWorkOrders:${c}`),w?.()},b);if(d==="getSpatialTree")return()=>s("getSpatialTree",()=>i.getSpatialTree());if(d==="getFloorDevices")return c=>s(`getFloorDevices:${c}`,()=>i.getFloorDevices(c));if(d==="listAlarms")return c=>s(`listAlarms:${c}`,()=>i.listAlarms(c));if(d==="listWorkOrders")return c=>s(`listWorkOrders:${c}`,()=>i.listWorkOrders(c));const m=Reflect.get(i,d,v);if(typeof m=="function"){const c=String(d),p=c.startsWith("get")||c.startsWith("list")||c.startsWith("subscribe")||c.startsWith("preview");return(...w)=>{p||o();const b=m.apply(i,w);return!p&&b instanceof Promise?b.finally(o):b}}return m}}),clear:o}}const wo=new WeakMap;function ss(e,t){const a=document.activeElement,o=a&&wo.get(a);return!o||!e.contains(a)?!1:(o.redraw=t,!0)}function yl(e){const t=wo.get(e);wo.delete(e),t?.redraw&&queueMicrotask(()=>{e.isConnected&&t.redraw?.()})}function zr(e){if(e){e.addEventListener("pointerdown",()=>{wo.set(e,{})});for(const t of["pointerup","pointercancel","lostpointercapture","blur"])e.addEventListener(t,()=>{setTimeout(()=>yl(e),0)})}}function Ba(e,t){if(!e)return;let a=!1,o;const s=r=>{a||r.isComposing||o===e.value||(o=e.value,t(r))};e.addEventListener("compositionstart",()=>{a=!0,wo.set(e,{})}),e.addEventListener("compositionend",r=>{a=!1,yl(e),s(r)}),e.addEventListener("input",s)}const $l=".pacom-tabs, .au-mode-seg, .dep-rail-list, .pacom-dock-modes",Tr=[[0,0],[40,.0859],[50,.1482],[60,.2198],[70,.3395],[80,.4408],[90,.5707],[100,.6652],[110,.7499],[120,.7996],[140,.872],[160,.9095],[180,.9364],[220,.9684],[280,.9916],[365,1]],Li=365,Rr=':scope > button:is([aria-selected="true"],[aria-pressed="true"])';function wl(e,t){const a=e.getBoundingClientRect(),o=t.getBoundingClientRect();return{x:a.left-o.left+t.scrollLeft,y:a.top-o.top+t.scrollTop,width:a.width,height:a.height}}function is(e){return e.id||JSON.stringify(e.dataset)}function Sl(e){const t=new Map;for(const a of e.querySelectorAll($l)){const o=a.getAttribute("aria-label"),s=a.querySelector(":scope > button > .pacom-pill-surface");if(!o||!s)continue;const r=document.activeElement;t.set(o,{surface:s,button:is(s.parentElement),bounds:wl(s,a),focused:r instanceof HTMLButtonElement&&r.parentElement===a?is(r):void 0,scrollLeft:a.scrollLeft})}return t}function Gn(e,t=Sl(e)){for(const a of e.querySelectorAll($l)){const o=a.querySelector(Rr);if(!o)continue;const s=t.get(a.getAttribute("aria-label")??""),r=s?.surface??document.createElement("span");if(r.className="pacom-pill-surface",r.setAttribute("aria-hidden","true"),r.parentElement!==o&&o.prepend(r),s&&a.getAttribute("role")==="group"&&(a.scrollLeft=s.scrollLeft,s.focused&&[...a.querySelectorAll(":scope > button")].find(b=>is(b)===s.focused)?.focus({preventScroll:!0})),!s||s.button===is(o))continue;r.getAnimations?.().forEach(w=>w.cancel());const i=s.bounds,d=wl(r,a);if(!i.width||!d.width||!r.animate||window.matchMedia("(prefers-reduced-motion: reduce)").matches)continue;const v=i.x-d.x,m=i.y-d.y,c=d.width-i.width-v,p=d.height-i.height-m;r.animate(Tr.map(([w,b])=>({offset:w/Li,left:v*(1-b)+"px",right:c*(1-b)+"px",top:m*(1-b)+"px",bottom:p*(1-b)+"px"})),{duration:Li,composite:"add"})}}typeof customElements<"u"&&!customElements.get("pacom-workspace-body")&&customElements.define("pacom-workspace-body",class extends HTMLElement{resize;frame=0;wide=[];main;connectedCallback(){const e=this.querySelector("main");if(!e||typeof ResizeObserver>"u")return;this.main=e;const t=[...e.querySelectorAll(".pacom-table-wrap > table.pacom-table")].filter(o=>o.tHead);if(!t.length)return;const a=()=>{this.wide=[];for(const o of t){const s=o.parentElement,r=o.getBoundingClientRect().width>s.clientWidth+.5;if(s.dataset.tableWidth=r?"wide":"fit",r){const i=o.closest(".pacom-subnav-main"),d=i&&getComputedStyle(i).overflowY==="auto"?i:e;this.wide.push({table:o,pane:d})}else o.tHead.style.removeProperty("--table-head-shift")}this.positionHeads()};this.resize=new ResizeObserver(a);for(const o of t)this.resize.observe(o),this.resize.observe(o.parentElement);this.resize.observe(e),a(),e.addEventListener("scroll",this.onScroll,{capture:!0,passive:!0})}positionHeads(){const e=this.main.getBoundingClientRect().top+this.main.clientTop;for(const{table:t,pane:a}of this.wide){const o=t.getBoundingClientRect(),s=t.tHead,r=Math.max(e,a.getBoundingClientRect().top+a.clientTop),i=Math.max(0,Math.min(r-o.top,o.height-s.offsetHeight));s.style.setProperty("--table-head-shift",i+"px")}}onScroll=e=>{this.frame||!this.wide.length||e.target!==this.main&&!this.wide.some(({pane:t})=>t===e.target)||(this.frame=requestAnimationFrame(()=>{this.frame=0,this.positionHeads()}))};disconnectedCallback(){this.resize?.disconnect(),this.main?.removeEventListener("scroll",this.onScroll,!0),cancelAnimationFrame(this.frame)}});const Ci=".pacom-home-directory-body, .pacom-subnav-main, .pacom-subnav-layout .pacom-left-pane > .pacom-list, .pacom-table-wrap";function qi(e){if(e.dataset.scrollPane)return e.dataset.scrollPane;const t=e.querySelector(":scope > table > thead");return t?"table:"+t.textContent?.trim():e.className}function Br(e,t){if(!e||e.dataset.scrollKey!==t)return;const a=e.scrollTop,o=new Map;for(const s of e.querySelectorAll(Ci))(s.scrollLeft||s.scrollTop)&&o.set(qi(s),{top:s.scrollTop,left:s.scrollLeft});return s=>{for(const r of s.querySelectorAll(Ci)){const i=o.get(qi(r));i&&r.scrollTo(i)}s.scrollTop=a}}const xa={home:"首页",analysis:"数据分析",alarms:"告警工单",scenes:"场景",settings:"运行设置",deployment:"系统部署",account:"机构与账户"};function La(e,t,a){const o=xa[t],s=JSON.stringify(a.scrollContext??[]),r=Br(e.querySelector(`#${t}-content`),s),i=e.querySelector(`#${t}-content`)?Sl(e):new Map,d=document.activeElement,v=d?.closest('[role="tablist"]'),m=v&&e.contains(v)?{label:v.getAttribute("aria-label"),index:[...v.querySelectorAll(xl)].indexOf(d)}:void 0,c=d?.closest(".pacom-unified-rail button[aria-current]")&&e.contains(d),p=t==="deployment"?"部署正文":o+"正文";e.innerHTML=`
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
          <main id="${t}-content" class="pacom-workspace-content" tabindex="-1" aria-label="${p}">
            ${a.menu?a.body:`<div class="pacom-page-layout">${a.body}</div>`}
          </main>
        </pacom-workspace-body>
        ${a.dock??""}
      </div>
    </div>
    ${a.dialogs??""}`;const w=e.querySelector(`#${t}-content`);w&&(w.dataset.scrollKey=s,r?.(w)),Pr(e,m),Gn(e,i);const b=e.querySelector(".pacom-unified-rail"),k=b?.querySelector('[aria-current="true"]');b?.addEventListener("focusin",$=>{$.target instanceof HTMLElement&&ls(b,$.target,!0)}),b&&k&&(c&&k.focus({preventScroll:!0}),ls(b,k,!0)),e.querySelector(".pacom-header-meta")?.dispatchEvent(new Event("pacom-workspace-header",{bubbles:!0}))}function ls(e,t,a=!1){const o=e.scrollWidth>e.clientWidth,s=a&&e.scrollHeight>e.clientHeight;if(!o&&!s)return;const r=e.getBoundingClientRect(),i=t.getBoundingClientRect(),d=a?parseFloat(getComputedStyle(e).paddingLeft):0,v=(m,c,p,w)=>m<p?m-p:Math.max(0,c-w);if(o){const m=r.left+e.clientLeft;e.scrollLeft+=v(i.left,i.right,m+d,m+e.clientWidth-d)}if(s){const m=r.top+e.clientTop;e.scrollTop+=v(i.top,i.bottom,m+d,m+e.clientHeight-d)}}const xl='button[role="tab"]:not(:disabled)';function Pr(e,t){for(const a of e.querySelectorAll('[role="tablist"]')){const o=[...a.querySelectorAll(xl)],s=v=>o.forEach(m=>{m.tabIndex=m===v?0:-1}),r=o.find(v=>v.getAttribute("aria-selected")==="true")??o[0],i=t&&t.index>=0&&t.label===a.getAttribute("aria-label"),d=i&&o[t.index]||r;s(d),d&&(i&&d.focus({preventScroll:!0}),ls(a,d)),a.addEventListener("focusout",v=>{(!(v.relatedTarget instanceof Node)||!a.contains(v.relatedTarget))&&s(o.find(m=>m.getAttribute("aria-selected")==="true")??r)}),a.addEventListener("keydown",v=>{const m=o.indexOf(v.target);if(m<0||v.altKey||v.ctrlKey||v.metaKey)return;let c;switch(v.key){case"ArrowLeft":c=(m+o.length-1)%o.length;break;case"ArrowRight":c=(m+1)%o.length;break;case"Home":c=0;break;case"End":c=o.length-1;break;default:return}v.preventDefault(),s(o[c]);const p=o[c];p&&(p.focus({preventScroll:!0}),ls(a,p))})}}const As=["org_admin","project_admin","operator","space_user"],Or=[{module:"首页与设备控制",org_admin:{text:"机构全范围读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"授权范围读写",tone:"online"},space_user:{text:"授权空间可控",tone:"online"}},{module:"数据分析与报表导出",org_admin:{text:"查看与导出",tone:"online"},project_admin:{text:"查看与导出",tone:"online"},operator:{text:"查看与导出",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"告警工单与运维工单",org_admin:{text:"处置与派单",tone:"online"},project_admin:{text:"处置与派单",tone:"online"},operator:{text:"处置与派单",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"场景与快捷场景",org_admin:{text:"编排与执行",tone:"online"},project_admin:{text:"编排与执行",tone:"online"},operator:{text:"执行与编排",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"运行设置（日历/能耗/保护）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"系统部署（项目/设备/拓扑）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"成员管理与限时提权审批",org_admin:{text:"机构级管理与审批",tone:"accent"},project_admin:{text:"项目内管理与审批",tone:"accent"},operator:{text:"仅查看本人提权",tone:"neutral"},space_user:{text:"不可见",tone:"neutral"}},{module:"安全与操作审计日志（SR 6.1）",org_admin:{text:"只读查阅（防篡改）",tone:"accent"},project_admin:{text:"只读查阅（防篡改）",tone:"accent"},operator:{text:"无权访问",tone:"neutral"},space_user:{text:"无权访问",tone:"neutral"}}];function ct(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function Ms(e){return e?e.slice(0,16).replace("T"," "):"—"}function Oo(e){return e==="deployment"?"系统部署":"运行设置"}async function Nr(e,t,a,o,s){const r=a.scope.canManageMembers,i=a.scope.canGrantOverride,d=a.scope.canViewAuditLogs,v=i||a.role==="operator",m=a.scope.deploymentAccess==="project-directory",c=!m&&a.role!=="space_user";let p="profile";const w=t.mode==="live";let b=[],k=[],$=[],g={state:"loaded"},f={state:"loaded"},S={state:"loaded"};function L(Me,X){const{status:z,detail:ge}=ga(Me);return z==="forbidden"?{state:"forbidden",message:`无权查看${X}（403）`}:{state:"error",message:`${X}加载失败：${ge}`}}let te="",pe="all",fe="all",le="all",ie=!1,K=!1,oe="",ue=a.displayName,je=a.role==="org_admin"?"机构负责人":a.role==="project_admin"?"项目负责人":a.role==="operator"?"运行值守工程师":"园区空间用户",ce=w?"":"138-0013-8072",me="",Le="";const G={profile:{label:"个人资料",icon:"user",subtitle:"管理个人联系信息、查看当前角色与空间授权范围，以及本人正在生效的临时提权。"},members:{label:"成员管理",icon:"users",subtitle:"严格落实唯一账号与独立认证（SR 1.1），按 4 级角色与空间范围维护机构成员。"},roles:{label:"角色权限",icon:"shield-check",subtitle:"遵循 IEC 62443-3-3 与等保 2.0 最小权限原则，写权限与读权限严格隔离。"},overrides:{label:"限时提权",icon:"key-round",subtitle:"按 IEC 62443-3-3 SR 2.1 RE 3 为运营人员授予限时修改权，必须记录审批人与事由，到期自动收回。"},audit:{label:"审计日志",icon:"file-text",subtitle:"按 SR 6.1 仅授权管理员只读访问，防篡改记录所有登录、控制、配置变更与越权拦截事件。"}};async function re(Me){const[X,z,ge,Pe]=await Promise.allSettled([Me?t.getSession():Promise.resolve(null),c?t.listOrgMembers():Promise.resolve([]),v?t.listOverrides():Promise.resolve([]),d?t.listAuditLogs():Promise.resolve([])]);z.status==="fulfilled"?(b=z.value,g={state:"loaded"}):(b=[],g=L(z.reason,"成员列表")),ge.status==="fulfilled"?(k=ge.value,f={state:"loaded"}):(k=[],f=L(ge.reason,"限时提权记录")),Pe.status==="fulfilled"?($=Pe.value,S={state:"loaded"}):($=[],S=L(Pe.reason,"审计日志")),Me&&X.status==="fulfilled"&&X.value&&(a=X.value,o(X.value))}async function _(){await re(!0),se()}await re(!1);function q(){const Me=["profile"];return c&&Me.push("members","roles"),v&&Me.push("overrides"),d&&Me.push("audit"),`
      <nav class="pacom-unified-rail" aria-label="机构与账户菜单">
          ${Me.map(X=>{const z=G[X],ge=X==="overrides"?k.filter(Pe=>Pe.status==="active").length:0;return`
                <button type="button" class="pacom-unified-item" aria-current="${p===X}" data-anav="${X}">
                  ${Ae(z.icon,16)}
                  <span>${z.label}</span>
                  ${ge>0?`<span class="pacom-badge pacom-badge--accent" style="margin-left:auto;">${ge}</span>`:""}
                </button>`}).join("")}
      </nav>
    `}function B(){return p==="members"&&r?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-invite="1">+ 邀请成员</button>':p==="overrides"&&i?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-grant="1">+ 授予限时提权</button>':p==="audit"?'<span class="pacom-badge pacom-badge--neutral">只读防篡改 ｜ SR 6.1</span>':""}function U(){const Me=a.scope.activeOverrides.filter(z=>z.status==="active"),X=a.scope.allowedZoneIds?.length?`授权 ${a.scope.allowedFloorIds.length} 个楼层 ｜ ${a.scope.allowedZoneIds.length} 个指定功能区`:`授权 ${a.scope.allowedProjectIds.length} 个项目 ｜ ${a.scope.allowedBuildingIds.length} 栋楼宇 ｜ ${a.scope.allowedFloorIds.length} 个楼层`;return`
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">个人资料与联系方式</h2>
          <span class="pacom-badge pacom-badge--accent">${ct(a.roleLabel)}</span>
        </div>
        ${w?`<div class="pacom-settings-card" data-role="profile-readonly">
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">唯一身份与账号编号</span>
                    <span class="pacom-setting-desc">账号编号：${ct(a.userId)}（独立实名账号，禁止共用）</span>
                  </div>
                  <div class="pacom-setting-control">
                    <span style="font-weight:500;">${ct(a.displayName)}</span>
                  </div>
                </div>
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">所属机构与资料维护</span>
                    <span class="pacom-setting-desc">个人联系信息由所属机构账号中心统一维护，此处仅作只读核对。</span>
                  </div>
                  <span class="pacom-badge pacom-badge--neutral">${ct(a.orgName??"暂无机构信息")}</span>
                </div>
              </div>`:`<form class="pacom-settings-card" data-role="profile-form">
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">唯一身份与职务</span>
                    <span class="pacom-setting-desc">账号编号：${ct(a.userId)}（独立实名账号，禁止共用）</span>
                  </div>
                  <div class="pacom-setting-control" style="flex-wrap:wrap;">
                    <input class="pacom-input" style="width:140px;" name="displayName" value="${ct(ue)}" aria-label="显示姓名" required />
                    <input class="pacom-input" style="width:170px;" name="jobTitle" value="${ct(je)}" aria-label="岗位职务" />
                  </div>
                </div>
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">告警接收手机号</span>
                    <span class="pacom-setting-desc">用于接收重要告警短信与审批通知</span>
                  </div>
                  <div class="pacom-setting-control">
                    <input class="pacom-input" style="width:170px;" name="phone" value="${ct(ce)}" placeholder="138-xxxx-xxxx" aria-label="手机号" />
                    <button type="submit" class="pacom-btn pacom-btn--primary">保存资料</button>
                  </div>
                </div>
              </form>`}
      </section>

      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">当前权限与空间范围</h2>
          <span class="pacom-row-sub">${ct(X)}</span>
        </div>
        <div class="pacom-settings-card">
          <div class="pacom-setting-row">
            <div class="pacom-setting-meta">
              <span class="pacom-setting-title">角色职责</span>
              <span class="pacom-setting-desc">${ct(m?"按云平台授权查看项目和空间目录。":Ii[a.role])}</span>
            </div>
            <span class="pacom-badge pacom-badge--online">${ct(a.roleLabel)}</span>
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
          ${Me.length>0?Me.map(z=>`
                    <div class="pacom-setting-row">
                      <div class="pacom-setting-meta">
                        <span class="pacom-setting-title">生效中的限时提权：${ct(Oo(z.module))}（${z.durationHours}h）</span>
                        <span class="pacom-setting-desc">审批人：${ct(z.approvedBy)} ｜ 到期时间：${ct(Ms(z.expiresAt))} ｜ 事由：${ct(z.reason)}</span>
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
    `}function Y(){if(g.state!=="loaded")return`<div class="pacom-alert-banner" role="alert" data-role="members-load-error">${ct(g.message??"成员列表加载失败")}</div>`;const Me=te.trim().toLowerCase(),X=b.filter(z=>pe!=="all"&&z.role!==pe?!1:Me?`${z.displayName} ${z.email} ${z.roleLabel} ${z.scopeSummary}`.toLowerCase().includes(Me):!0);return`
      <div class="pacom-log-toolbar">
        <div class="pacom-log-filters">
          <input class="pacom-input" name="memberSearch" style="width:240px;" data-member-search placeholder="搜索成员姓名或授权范围…" value="${ct(te)}" aria-label="搜索机构成员" />
          <select class="pacom-select" name="memberRoleFilter" data-role-filter aria-label="按角色筛选">
            <option value="all" ${pe==="all"?"selected":""}>全部角色（${b.length}）</option>
            ${As.map(z=>`<option value="${z}" ${pe===z?"selected":""}>${ct(Po[z])}</option>`).join("")}
          </select>
        </div>
        <span class="pacom-row-sub">显示 ${X.length} / ${b.length} 人</span>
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
              ${X.length===0?'<tr><td colspan="4"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>无匹配成员</strong><span>可调整搜索关键词或角色筛选。</span></div></td></tr>':X.map(z=>`
                        <tr>
                          <td>
                            <div style="display:flex; align-items:center; gap:10px;">
                              <span class="pacom-pop-avatar">${ct(z.displayName.slice(0,1))}</span>
                              <div>
                                <div style="font-weight:450;">${ct(z.displayName)}</div>
                                ${r?`<div class="pacom-row-sub">${ct(z.email)}</div>`:""}
                              </div>
                            </div>
                          </td>
                          <td><span class="pacom-badge ${z.role==="org_admin"||z.role==="project_admin"?"pacom-badge--accent":"pacom-badge--neutral"}">${ct(z.roleLabel)}</span></td>
                          <td><span class="pacom-row-sub">${ct(z.scopeSummary)}</span></td>
                          <td>
                            <span class="pacom-badge ${z.status==="active"?"pacom-badge--online":"pacom-badge--neutral"}">
                              ${z.status==="active"?"正常":z.status==="invited"?"邀请中":"已停用"}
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
          ${As.map(Me=>{const X=g.state==="loaded"?b.filter(z=>z.role===Me).length+" 人":g.state==="forbidden"?"无权查看人数":"人数读取失败";return`
              <div class="pacom-setting-row">
                <div class="pacom-setting-meta">
                  <span class="pacom-setting-title">${ct(Po[Me])}</span>
                  <span class="pacom-setting-desc">${ct(Ii[Me])}</span>
                </div>
                <span class="pacom-badge pacom-badge--neutral">${X}</span>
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
                ${Or.map(Me=>`
                  <tr>
                    <td><strong style="font-weight:450;">${ct(Me.module)}</strong></td>
                    <td><span class="pacom-badge pacom-badge--${Me.org_admin.tone}">${ct(Me.org_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${Me.project_admin.tone}">${ct(Me.project_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${Me.operator.tone}">${ct(Me.operator.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${Me.space_user.tone}">${ct(Me.space_user.text)}</span></td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `}function Ie(){return f.state!=="loaded"?`<div class="pacom-alert-banner" role="alert" data-role="overrides-load-error">${ct(f.message??"限时提权记录加载失败")}</div>`:`
      <div class="pacom-kpi-strip pacom-kpi-strip--3" role="region" aria-label="限时提权统计">
        <div class="pacom-kpi-cell">
          <span class="pacom-kpi-label">当前生效提权</span>
          <div class="pacom-kpi-value">${k.filter(X=>X.status==="active").length}<span class="pacom-kpi-unit">条</span></div>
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
                ${k.length===0?`<tr><td colspan="${i?6:5}"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>暂无限时提权记录</strong><span>${i?"点击右上角「+ 授予限时提权」为运营人员按需开启限时修改权。":"当前无需临时提权，「运行设置」与「系统部署」保持默认只读。"}</span></div></td></tr>`:k.map(X=>`
                          <tr>
                            <td><strong style="font-weight:450;">${ct(X.targetUserName)}</strong></td>
                            <td><span class="pacom-badge pacom-badge--accent">${ct(Oo(X.module))}</span></td>
                            <td>
                              <div>${X.durationHours} 小时</div>
                              <div class="pacom-row-sub">至 ${ct(Ms(X.expiresAt))}</div>
                            </td>
                            <td>
                              <div>${ct(X.approvedBy)}</div>
                              <div class="pacom-row-sub">${ct(X.reason)}</div>
                            </td>
                            <td>
                              <span class="pacom-badge ${X.status==="active"?"pacom-badge--online":X.status==="revoked"?"pacom-badge--warning":"pacom-badge--neutral"}">
                                ${X.status==="active"?"生效中":X.status==="revoked"?"已收回":"已到期"}
                              </span>
                            </td>
                            ${i?`<td style="text-align:right;">
                                    ${X.status==="active"?`<button type="button" class="pacom-btn pacom-btn--danger pacom-btn--sm" data-revoke-override="${ct(X.id)}">提前收回</button>`:`<span class="pacom-row-sub">${X.revokedBy?`${ct(X.revokedBy)} 收回`:"已结束"}</span>`}
                                  </td>`:""}
                          </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `}function nt(){if(S.state!=="loaded")return`<div class="pacom-alert-banner" role="alert" data-role="audit-load-error">${ct(S.message??"审计日志加载失败")}</div>`;const Me=$.filter(X=>{if(fe==="success"&&X.result!=="success"||fe==="denied"&&X.result==="success")return!1;if(le!=="all"){const z=`${X.action} ${X.target}`.toLowerCase();if(le==="control"&&!z.includes("control")&&!z.includes("scene")||le==="alarm"&&!z.includes("alarm")&&!z.includes("work")||le==="deploy"&&!z.includes("deploy")&&!z.includes("plan")&&!z.includes("hardware")&&!z.includes("project")&&!z.includes("building")&&!z.includes("floor")&&!z.includes("zone")||le==="settings"&&!z.includes("settings")||le==="override"&&!z.includes("override"))return!1}return!0});return`
      <div class="pacom-log-toolbar">
        <div class="pacom-log-filters">
          <select class="pacom-select" name="auditActionCat" data-audit-cat aria-label="按行为类别筛选">
            <option value="all" ${le==="all"?"selected":""}>全部操作类别</option>
            <option value="override" ${le==="override"?"selected":""}>限时提权审批</option>
            <option value="control" ${le==="control"?"selected":""}>设备控制与场景</option>
            <option value="alarm" ${le==="alarm"?"selected":""}>告警与工单处置</option>
            <option value="deploy" ${le==="deploy"?"selected":""}>系统部署与空间</option>
            <option value="settings" ${le==="settings"?"selected":""}>运行设置变更</option>
          </select>
          <div class="pacom-tabs" role="tablist" aria-label="按执行结果筛选">
            <button type="button" class="pacom-tab" role="tab" aria-selected="${fe==="all"}" data-audit-filter="all">全部（${$.length}）</button>
            <button type="button" class="pacom-tab" role="tab" aria-selected="${fe==="success"}" data-audit-filter="success">成功</button>
            <button type="button" class="pacom-tab" role="tab" aria-selected="${fe==="denied"}" data-audit-filter="denied">已拦截</button>
          </div>
        </div>
        <span class="pacom-row-sub">共 ${Me.length} 条只读记录</span>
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
              ${Me.length===0?'<tr><td colspan="5"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>无匹配审计记录</strong><span>可放宽筛选条件查看全部日志。</span></div></td></tr>':Me.map(X=>`
                        <tr>
                          <td>
                            <div style="font-weight:450;">${ct(X.action)}</div>
                            ${X.detail?`<div class="pacom-row-sub">${ct(X.detail)}</div>`:""}
                          </td>
                          <td><code style="font-size:12px;">${ct(X.target)}</code></td>
                          <td>
                            <div>${ct(X.actor)}</div>
                            <div class="pacom-row-sub">${ct(Po[X.role]??X.role)}</div>
                          </td>
                          <td><span class="pacom-row-sub">${ct(Ms(X.at))}</span></td>
                          <td style="text-align:right;">
                            <span class="pacom-badge ${X.result==="success"?"pacom-badge--online":"pacom-badge--critical"}">
                              ${X.result==="success"?"成功":"已拦截"}
                            </span>
                          </td>
                        </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `}function Q(){const Me=[];if(ie&&r){const X=a.role==="org_admin"?As:["project_admin","operator","space_user"];Me.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="邀请成员">
          <form class="dep-modal-card" data-role="invite-form" style="width:min(460px, 92vw);">
            <div class="dep-modal-head">
              <strong role="heading" aria-level="2" style="font-size:15px;">邀请新成员</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ae("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${oe?`<div class="pacom-alert-banner" role="alert" data-role="account-modal-error">${ct(oe)}</div>`:""}
              <label class="dep-field">
                <span class="dep-field-label">成员电子邮箱（唯一登录账号）</span>
                <input class="pacom-input" name="email" type="email" placeholder="name@company.com" required />
              </label>
              <label class="dep-field">
                <span class="dep-field-label">分配角色</span>
                <select class="pacom-select" name="role">
                  ${X.map(z=>`<option value="${z}" ${z==="space_user"?"selected":""}>${ct(Po[z])}</option>`).join("")}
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
        </div>`)}if(K&&i){const X=b.filter(z=>z.role==="operator");Me.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="授予限时提权">
          <form class="dep-modal-card" data-role="grant-override-form" style="width:min(480px, 92vw);">
            <div class="dep-modal-head">
              <strong role="heading" aria-level="2" style="font-size:15px;">授予运营人员限时提权（SR 2.1 RE 3）</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ae("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${oe?`<div class="pacom-alert-banner" role="alert" data-role="account-modal-error">${ct(oe)}</div>`:""}
              <label class="dep-field">
                <span class="dep-field-label">目标运营人员</span>
                <select class="pacom-select" name="targetUserId" required>
                  ${X.length===0?'<option value="">暂无运营人员</option>':X.map(z=>`<option value="${ct(z.userId)}">${ct(z.displayName)}（${ct(z.email)}）</option>`).join("")}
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
              <span class="pacom-row-sub">审批人：${ct(a.displayName)}</span>
              <div style="display:flex; gap:8px;">
                <button type="button" class="pacom-btn pacom-btn--sm" data-close-modals="1">取消</button>
                <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${X.length===0?"disabled":""}>确认授权</button>
              </div>
            </div>
          </form>
        </div>`)}return Me.join("")}function se(){const Me=G[p],X=B();La(e,"account",{scrollContext:[p],menu:q(),status:`<span class="pacom-badge pacom-badge--neutral" data-desktop-role>${ct(a.roleLabel)}</span>`,dialogs:Q(),body:`
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head ${X?"pacom-unified-head--split":""}">
                <div class="pacom-unified-head-copy">
                  <h2 class="pacom-unified-title">${Me.label}</h2>
                  <p class="pacom-unified-subtitle">${Me.subtitle}</p>
                </div>
                ${X?`<div class="pacom-unified-head-actions">${X}</div>`:""}
              </div>
              ${me?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${ct(me)}</span></div>`:""}
              ${Le?`<div class="pacom-alert-banner">${ct(Le)}</div>`:""}
              ${p==="profile"?U():p==="members"?Y():p==="roles"?ve():p==="overrides"?Ie():nt()}
            </div>
          </div>`}),Je()}function Je(){e.querySelectorAll("[data-anav]").forEach(X=>{X.addEventListener("click",()=>{p=X.dataset.anav??"profile",me="",Le="",se()})}),e.querySelector('[data-role="profile-form"]')?.addEventListener("submit",X=>{X.preventDefault();const z=new FormData(X.currentTarget);ue=String(z.get("displayName")??"").trim()||a.displayName,je=String(z.get("jobTitle")??"").trim()||je,ce=String(z.get("phone")??"").trim()||ce,me=`已保存个人资料：${ue}（${je}）｜ ${ce}`,se()}),e.querySelector('[data-role="logout-btn"]')?.addEventListener("click",()=>{s()}),e.querySelector("[data-open-invite]")?.addEventListener("click",()=>{ie=!0,K=!1,oe="",se()}),e.querySelector("[data-open-grant]")?.addEventListener("click",()=>{K=!0,ie=!1,oe="",se()}),e.querySelectorAll("[data-close-modals]").forEach(X=>{X.addEventListener("click",()=>{ie=!1,K=!1,oe="",se()})}),e.querySelectorAll("[data-modal-scrim]").forEach(X=>{X.addEventListener("click",z=>{z.target===X&&(ie=!1,K=!1,oe="",se())})});const Me=e.querySelector("[data-member-search]");Ba(Me,X=>{const z=X.currentTarget,ge=z.selectionStart??z.value.length;te=z.value,se();const Pe=e.querySelector("[data-member-search]");Pe&&(Pe.focus(),Pe.setSelectionRange(ge,ge))}),e.querySelector("[data-role-filter]")?.addEventListener("change",X=>{pe=X.currentTarget.value,se()}),e.querySelector('[data-role="invite-form"]')?.addEventListener("submit",async X=>{X.preventDefault(),oe="",Le="";const z=X.currentTarget;if(z.inert)return;const ge=new FormData(z);z.inert=!0;try{const Pe=await t.inviteOrgMember(String(ge.get("email")??""),String(ge.get("role")));ie=!1,oe="",me=`已向 ${Pe.email} 发送「${Pe.roleLabel}」邀请。`,await _()}catch(Pe){if(oe=Pe instanceof Error?Pe.message:String(Pe),z.isConnected){const ne=z.querySelector('[data-role="account-modal-error"]'),ke=ne??document.createElement("div");ke.className="pacom-alert-banner",ke.setAttribute("role","alert"),ke.setAttribute("data-role","account-modal-error"),ke.textContent=oe,ne||z.querySelector(".dep-modal-body")?.prepend(ke)}}finally{z.inert=!1,oe&&z.isConnected&&z.querySelector('[type="submit"]')?.focus()}}),e.querySelector('[data-role="grant-override-form"]')?.addEventListener("submit",async X=>{X.preventDefault(),oe="",Le="";const z=X.currentTarget;if(z.inert)return;const ge=new FormData(z);z.inert=!0;try{const Pe=await t.grantOverride({targetUserId:String(ge.get("targetUserId")??""),module:String(ge.get("module")??"deployment"),durationHours:Number(ge.get("durationHours")??8),reason:String(ge.get("reason")??"")});K=!1,oe="",me=`已为「${Pe.targetUserName}」开启「${Oo(Pe.module)}」${Pe.durationHours} 小时限时修改权，到期自动收回。`,await _()}catch(Pe){if(oe=Pe instanceof Error?Pe.message:String(Pe),z.isConnected){const ne=z.querySelector('[data-role="account-modal-error"]'),ke=ne??document.createElement("div");ke.className="pacom-alert-banner",ke.setAttribute("role","alert"),ke.setAttribute("data-role","account-modal-error"),ke.textContent=oe,ne||z.querySelector(".dep-modal-body")?.prepend(ke)}}finally{z.inert=!1,oe&&z.isConnected&&z.querySelector('[type="submit"]')?.focus()}}),e.querySelectorAll("[data-revoke-override]").forEach(X=>{X.addEventListener("click",async()=>{const z=X.dataset.revokeOverride;if(z){Le="";try{const ge=await t.revokeOverride(z);me=`已提前收回「${ge.targetUserName}」的「${Oo(ge.module)}」限时修改权。`,await _()}catch(ge){Le=ge instanceof Error?ge.message:String(ge),se()}}})}),e.querySelectorAll("[data-audit-filter]").forEach(X=>{X.addEventListener("click",()=>{fe=X.dataset.auditFilter??"all",se()})}),e.querySelector("[data-audit-cat]")?.addEventListener("change",X=>{le=X.currentTarget.value??"all",se()})}se()}function Qs(e){return e.connectivity==="unknown"&&!e.hardwareBinding}function kl(e){const t=e.listSearch.trim().toLowerCase();return e.floorDevices.filter(a=>{const o=e.listStatusFilter;if((o==="online"||o==="offline")&&a.connectivity!==o||o==="waiting"&&!Qs(a)||o==="unverified"&&a.physicalInstalled||e.listCategoryFilter!=="all"&&a.category!==e.listCategoryFilter)return!1;const s=a.hardwareBinding;return[a.name,e.getZoneLabel(a.logicalZoneId),s?.protocol,s?.networkAddress,s?.portOrChannel].some(r=>r?.toLowerCase().includes(t))})}function Il(e,t,a){if(t.mode!==a||t.requestId!==e.requestId||t.kind!==e.kind||t.objectId!==e.objectId||!Array.isArray(t.results))throw new Error("回执与请求不匹配");const o=e.kind==="connection_probe"?[e.objectId]:e.deviceIds;if(new Map(t.results.map(d=>[d.targetId,d])).size!==t.results.length||t.results.some(d=>!o.includes(d.targetId)||!Number.isFinite(Date.parse(d.recordedAt))||!["queued","confirmed","failed"].includes(d.status)))throw new Error("回执目标或时间无效");const r=t.results.filter(d=>d.status==="confirmed").length,i=t.results.filter(d=>d.status==="failed").length;return{confirmed:r,failed:i,waiting:o.length-r-i,total:o.length}}function jl(e,t){const a=new Set(t.map(i=>i.id)),o=new Map;let s=0;for(const{matchedFloorId:i}of e)!i||!a.has(i)?s++:o.set(i,(o.get(i)??0)+1);const r=new Set([...o].filter(([,i])=>i>1).map(([i])=>i));return{ready:e.length>0&&!s&&!r.size&&e.every(i=>!i.file.type||i.file.type.startsWith("image/")),counts:o,duplicates:r,missing:s}}function On(e,t,a){return e.filter(o=>!a.allowedProjectIds.includes(o.projectId)||o.buildingId&&!a.allowedBuildingIds.includes(o.buildingId)||o.floorId&&!a.allowedFloorIds.includes(o.floorId)?!1:t.level==="all-projects"?!0:o.projectId!==t.projectId?!1:t.level==="project"?!0:o.buildingId===t.buildingId&&(t.level==="building"||o.floorId===t.floorId))}function rs(e){return e.status==="degraded"||e.status==="disconnected"}function Ur(e,t){if(!t)return e.name;const a=e.name.split(/\s+/),o=t.toUpperCase();return a.length>1&&(a[0]?.toUpperCase()===o||a[0]?.toUpperCase().endsWith(o)&&/^[A-Z]\d+F$/i.test(a[0]))?a.slice(1).join(" "):e.name}function Ha(e,t,a=""){if(t?.level==="all-projects")return t;const o=t?.projectId??a,s=e.projects.find(r=>r.id===o)??e.projects.find(r=>r.id===a)??e.projects[0];if(!s)return{level:"all-projects"};if(t?.level==="building"||t?.level==="floor"){const r=e.buildings.find(i=>i.id===t.buildingId&&i.projectId===t.projectId&&i.projectId===s.id);if(r)return t.level==="floor"&&e.floors.some(i=>i.id===t.floorId&&i.buildingId===r.id)?t:{level:"building",projectId:s.id,buildingId:r.id}}return{level:"project",projectId:s.id}}function us(e,t){return e.buildings.filter(a=>t.level==="all-projects"||a.projectId===t.projectId&&(t.level==="project"||a.id===t.buildingId))}function Pa(e,t,a=!1){const o=e.floors.find(i=>i.id===t);if(!o)return"";const s=e.buildings.find(i=>i.id===o.buildingId),r=a&&e.projects.find(i=>i.id===s?.projectId);return[r&&r.name,s?.name,o.name].filter(Boolean).join(" / ")}const hn={open:"待分派",assigned:"已指派",in_progress:"处理中",resolved:"已解决",closed:"已关闭"},Vr={critical:{label:"严重",cls:"pacom-badge--critical"},major:{label:"重要",cls:"pacom-badge--warning"},minor:{label:"一般",cls:"pacom-badge--accent"},info:{label:"提示",cls:"pacom-badge--neutral"}},Hr={"zone-e7f-lab-east":"东侧实验区","zone-e7f-office-west":"西侧办公区","zone-e7f-meeting-702":"702 会议室","zone-e7f-corridor":"核心走廊与弱电井"};function Wr(e){const t=`${e.title} ${e.message}`.toLowerCase();return t.includes("离线")||t.includes("modbus")||t.includes("心跳")?"建议先运行下方「单机自检（FTT）」或在「系统部署 → 网关与数据健康」核查 RS485/Modbus 链路状态，排除通信中断后再派单现场排查。":t.includes("co₂")||t.includes("co2")||t.includes("新风")?"建议在「首页」提高该区域新风/空调风速，或前往「场景」检查 CO₂ 联动阈值。":"建议先点击右侧「定位到首页」或「查看时序对比」核查实时工况，确认后可标记已处置或一键转工单。"}function Zr(e){return e.severity==="critical"?{duration:"9.2h",trend:"↑ 24%",worsening:!0}:e.severity==="major"?{duration:"6.5h",trend:"↑ 18%",worsening:!0}:{duration:"2.1h",trend:"↓ 8%",worsening:!1}}function Fs(e){const t=`${e.title} ${e.message}`.toLowerCase();return t.includes("离线")||t.includes("vav")||e.severity==="critical"?{costYuan:840,costLabel:"¥ 840/月",comfortLabel:"舒适度 -4%"}:t.includes("co₂")||t.includes("co2")||e.severity==="major"?{costYuan:580,costLabel:"¥ 580/月",comfortLabel:"空气质量关注"}:{costYuan:210,costLabel:"¥ 210/月",comfortLabel:"能效轻度偏离"}}async function Gr(e,t,a){const o=new URLSearchParams(window.location.hash.split("?")[1]??""),s=o.get("alarm"),r=o.get("wo"),i=a.scope.canManageAlarms;let d=Oa(await t.getSpatialTree(),a.scope);function v(z){return z.level==="floor"?d.floors.some(ge=>ge.id===z.floorId)?z:{level:"all-projects"}:z.level==="building"?d.buildings.some(ge=>ge.id===z.buildingId)?z:{level:"all-projects"}:z.level==="project"?d.projects.some(ge=>ge.id===z.projectId)?z:{level:"all-projects"}:{level:"all-projects"}}let m=v(on());const c=d.floors.find(z=>z.id===o.get("floor")),p=d.buildings.find(z=>z.id===c?.buildingId);(s||r)&&c&&p&&(m={level:"floor",projectId:p.projectId,buildingId:p.id,floorId:c.id});const w=Kn();let b=!1,k=[],$=[],g=[],f=r?"workorders":"alarms",S="all",L="all",te="all",pe=t.mode==="demo"?"impact":"time",fe=!1,le="",ie=s,K=r,oe=null,ue=null,je="resolved";const ce=new Set,me=new Map,Le=new Map,G=new Set,re=new Map,_=new Map;let q=0,B="loaded",U="loaded",Y=[],ve="",Ie="";function nt(z){if(z.level==="floor")return d.floors.some(ge=>ge.id===z.floorId)?[z.floorId]:[];if(z.level==="building")return d.buildings.some(ge=>ge.id===z.buildingId)?d.floors.filter(ge=>ge.buildingId===z.buildingId).map(ge=>ge.id):[];if(z.level==="project"){if(!d.projects.some(Pe=>Pe.id===z.projectId))return[];const ge=new Set(d.buildings.filter(Pe=>Pe.projectId===z.projectId).map(Pe=>Pe.id));return d.floors.filter(Pe=>ge.has(Pe.buildingId)).map(Pe=>Pe.id)}return d.floors.map(ge=>ge.id)}function Q(z){const ge=_.get(z.id);if(ge)return ge;if(t.mode!=="demo")return{estCost:"",actualCost:"",cmmsNo:"",assigneeGroup:z.assigneeId??"",tasks:[],history:[]};const Pe=z.id.match(/(\d+)$/),ne=`WO-2026-${Pe?Pe[1]:z.id.replace(/[^a-zA-Z0-9]/g,"").slice(-3).toUpperCase()}`,ke={estCost:"¥ 450",actualCost:z.status==="closed"?"¥ 380":"--",cmmsNo:ne,assigneeGroup:"暖通运维组",tasks:[{id:`${z.id}-t1`,label:"核查设备供电与现场指示灯状态",done:z.status!=="open"},{id:`${z.id}-t2`,label:"实测送风/回风温度并确认执行器动作",done:z.status==="resolved"||z.status==="closed",reading:"23.6",unit:"°C"}],history:[{at:z.createdAt?z.createdAt.slice(5,16).replace("T"," "):"刚刚",text:`创建工单并同步至 CMMS（${ne}）`}]};return _.set(z.id,ke),ke}async function se(){const z=++q,ge=nt(m);if(B="loaded",U="loaded",Y=[],ge.length===0){k=[],$=[],g=[],ce.clear(),X();return}const Pe=[],ne=[],ke=[],we=[];let Ge=0,We=0,ze=0,Oe=0,R=0,V=0;for(let ye=0;ye<ge.length;ye+=4){const D=await Promise.all(ge.slice(ye,ye+4).map(async M=>{const[ae,Ue,qe]=await Promise.allSettled([t.listAlarms(M),t.listWorkOrders(M),t.getFloorDevices(M)]);return{fid:M,aRes:ae,wRes:Ue,dRes:qe}}));if(z!==q)return;for(const{fid:M,aRes:ae,wRes:Ue,dRes:qe}of D){const at=d.floors.find(Z=>Z.id===M),I=[(at?d.buildings.find(Z=>Z.id===at.buildingId):void 0)?.name,at?.name].filter(Boolean).join(" ")||M,ee=Js(M,a.scope,qe.status==="fulfilled"?qe.value:[],ae.status==="fulfilled"?ae.value:[],Ue.status==="fulfilled"?Ue.value:[]);if(a.scope.allowedZoneIds?.length&&qe.status==="rejected"){const Z=ga(qe.reason);Z.status==="forbidden"?(We++,R++):(ze++,V++),we.push(`${I} 无法核实功能区的设备范围：${Z.detail}`);continue}if(ae.status==="fulfilled")Ge+=1,Pe.push(...ee.alarms);else{const Z=ga(ae.reason);Z.status==="forbidden"?We+=1:ze+=1,we.push(`${I} 告警：${Z.status==="forbidden"?"无权查看（403）":Z.detail}`)}if(Ue.status==="fulfilled")Oe+=1,ne.push(...ee.orders);else{const Z=ga(Ue.reason);Z.status==="forbidden"?R+=1:V+=1,we.push(`${I} 工单：${Z.status==="forbidden"?"无权查看（403）":Z.detail}`)}if(qe.status==="fulfilled")ke.push(...ka(qe.value,M,a.scope));else{const Z=ga(qe.reason);we.push(`${I} 设备资料：${Z.status==="forbidden"?"无权查看（403）":Z.detail}`)}}}if(z!==q)return;k=Pe,$=ne,g=ke,Y=we,B=We+ze===0?"loaded":Ge>0?"partial":ze===0?"forbidden":"error",U=R+V===0?"loaded":Oe>0?"partial":V===0?"forbidden":"error";const T=new Set(k.filter(ye=>ye.status==="active"&&!me.has(ye.id)).map(ye=>ye.id));for(const ye of Array.from(ce))T.has(ye)||ce.delete(ye);$.forEach(ye=>Q(ye)),X()}function Je(z){if(!z)return{name:"楼层通用",zone:"当前范围",dev:null};const ge=g.find(ke=>ke.id===z)??null;if(!ge)return{name:z,zone:"当前范围",dev:null};const Pe=ge.logicalZoneId?d.zones.find(ke=>ke.id===ge.logicalZoneId)?.name??Hr[ge.logicalZoneId]:void 0,ne=d.floors.find(ke=>ke.id===ge.floorId)?.name??"当前楼层";return{name:ge.name,zone:Pe??ne,dev:ge}}async function Me(z){const ge=Je(z.deviceId).dev;if(!ge){re.set(z.id,{verdict:"fail",summary:`无法执行单机自检：未获取到设备（${z.deviceId}）资料或资料加载失败，未向现场下发任何指令。`,steps:["1. 前置检查（Pre-check）：设备资料缺失，已中止诊断","2. 下发序列（Sequence）：未发起诊断请求"]}),ie=z.id,X();return}if(ge.connectivity==="offline"){re.set(z.id,{verdict:"fail",summary:`前置检查未通过（FAIL）：「${ge.name}」当前通信离线，未向现场 BMS 下发任何覆盖指令。`,steps:["1. 前置检查（Pre-check）：设备离线，已安全中止","2. 下发序列（Sequence）：已跳过（保护现场工况）","3. 诊断建议：优先核查上游网关链路与现场供电状态"]}),ie=z.id,X();return}if(!t.runDeploymentDiagnostic||!a.scope.canEditDeployment){re.set(z.id,{verdict:"warning",summary:"当前环境或账号权限未开放实时单机诊断接口，未下发试探指令。",steps:["1. 前置检查（Pre-check）：设备在线（资料已核对）","2. 下发序列（Sequence）：未调用真实诊断接口，不生成通过结论"]}),ie=z.id,X();return}try{if(G.has(z.id))return;G.add(z.id);const Pe=Le.get(z.id),ne=Pe??{requestId:`ftt-alm-${z.id}-${Date.now().toString(36)}`,kind:"device_test",projectId:ge.projectId,floorId:ge.floorId,objectId:ge.id,deviceIds:[ge.id]},ke=Pe&&t.getDeploymentDiagnostic?await t.getDeploymentDiagnostic(Pe.requestId,Pe):await t.runDeploymentDiagnostic(ne);if(Il(ne,ke,t.mode).waiting){Le.set(z.id,ne),re.set(z.id,{verdict:"warning",summary:"诊断已受理，等待设备回读。",steps:["请求编号："+ne.requestId]}),k.some(ze=>ze.id===z.id)&&X();return}Le.delete(z.id);const Ge=ke.results.find(ze=>ze.targetId===ge.id),We=Ge?.status==="confirmed";re.set(z.id,{verdict:We?"pass":"fail",summary:We?`自检通过（PASS）：「${ge.name}」已收到网关诊断确认回执（${ke.requestId}）。`:`自检未通过（FAIL）：「${ge.name}」诊断状态 ${Ge?.status??"failed"}（${Ge?.message??"未收到确认回执"}）。`,steps:[`1. 诊断请求编号：${ke.requestId}（模式：${ke.mode}）`,`2. 设备回执状态：${Ge?.status??"failed"}${Ge?.message?` ｜ ${Ge.message}`:""}`]})}catch(Pe){re.set(z.id,{verdict:"fail",summary:`单机自检请求失败：${Pe instanceof Error?Pe.message:String(Pe)}`,steps:["1. 诊断接口返回异常，未确认通过。"]})}finally{G.delete(z.id)}k.some(Pe=>Pe.id===z.id)&&(ie=z.id,X())}function X(){if(b&&w.deferWhileComposing(X))return;const z=k.filter(R=>R.status==="active"&&!me.has(R.id)),ge=$.filter(R=>!Q(R).cancelled&&(R.status==="open"||R.status==="assigned"||R.status==="in_progress")),Pe=new Set(k.filter(R=>R.status==="acknowledged").map(R=>R.id)).size,ne=k.filter(R=>me.has(R.id)).length,ke=le.trim().toLowerCase(),we=k.filter(R=>{const V=me.has(R.id);if(S==="snoozed"){if(!V)return!1}else if(S==="active"){if(R.status!=="active"||V)return!1}else if(S==="acknowledged"){if(R.status!=="acknowledged")return!1}else if(V)return!1;if(te!=="all"&&R.severity!==te)return!1;if(!ke)return!0;const T=Je(R.deviceId);return`${R.title} ${R.message} ${T.name} ${T.zone} ${R.deviceId}`.toLowerCase().includes(ke)}),Ge=new Map;for(const R of we){const V=Je(R.deviceId),T=V.dev?.hardwareBinding?.gatewayId,ye=T?g.find(Ue=>Ue.id===T&&Ue.floorId===R.floorId):void 0,D=fe?T?`gw:${R.projectId}:${R.floorId}:${T}`:`dev:${R.projectId}:${R.floorId}:${R.deviceId}`:R.id,M=T?`根因网关：${ye?.name??T}`:`根因设备：${V.name}`,ae=Ge.get(D)??{rootLabel:M,items:[]};ae.items.push(R),Ge.set(D,ae)}const We=Array.from(Ge.values());pe==="impact"&&We.sort((R,V)=>Fs(V.items[0]).costYuan-Fs(R.items[0]).costYuan);const ze=$.filter(R=>{const V=Q(R);if(L==="cancelled"){if(!V.cancelled)return!1}else if(V.cancelled||L==="open"&&(R.status==="resolved"||R.status==="closed")||L==="resolved"&&R.status!=="resolved"||L==="closed"&&R.status!=="closed")return!1;if(!ke)return!0;const T=Je(R.deviceId);return`${R.title} ${R.description} ${R.id} ${V.cmmsNo} ${T.name}`.toLowerCase().includes(ke)});La(e,"alarms",{scrollContext:[f,m],body:`
          <div class="pacom-workspace-tools">
            ${w.render({placement:"content",tree:d,session:a,scope:m,alarmFloorIds:z.map(R=>R.floorId),isOpen:b})}
            <div class="pacom-workspace-actions">
              ${f==="alarms"?`
                  <label style="display:inline-flex; align-items:center; gap:8px; font-size:13px; color:var(--pacom-text-body); cursor:pointer;">
                    <span>根因归并</span>
                    <button type="button" class="pacom-switch" role="switch" aria-checked="${fe}" data-toggle-group="1" aria-label="按拓扑根因归并">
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
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${f==="alarms"}" data-main-tab="alarms">实时告警${B==="loaded"?`（${k.length-ne}）`:B==="partial"?`（${k.length-ne}·不完整）`:"（读取异常）"}</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${f==="workorders"}" data-main-tab="workorders">运维工单${U==="loaded"?`（${$.length}）`:U==="partial"?`（${$.length}·不完整）`:"（读取异常）"}</button>
          </nav>

        <div class="pacom-content-page">
          <div class="pacom-kpi-strip" role="region" aria-label="告警闭环状态筛选">
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="active"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${f==="alarms"&&S==="active"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">待处理告警</span>
              <div class="pacom-kpi-value">${B==="forbidden"?"无权查看":B==="error"?"加载失败":`${z.length}<span class="pacom-kpi-unit">条${B==="partial"?"（统计不完整）":""}</span>`}</div>
              <span class="pacom-kpi-delta">点击筛选待处理告警</span>
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="workorders"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${f==="workorders"&&L==="open"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">处理中工单</span>
              <div class="pacom-kpi-value">${U==="forbidden"?"无权查看":U==="error"?"加载失败":`${ge.length}<span class="pacom-kpi-unit">单${U==="partial"?"（统计不完整）":""}</span>`}</div>
              ${t.mode==="demo"?'<span class="pacom-kpi-delta">演示工单同步</span>':""}
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="acknowledged"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${f==="alarms"&&S==="acknowledged"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">已确认告警</span>
              <div class="pacom-kpi-value">${B==="loaded"||B==="partial"?`${Pe}<span class="pacom-kpi-unit">项</span>`:"--"}</div>
            </button>
            <div class="pacom-kpi-cell">
              <span class="pacom-kpi-label">关单复发待查</span>
              <div class="pacom-kpi-value">—</div>
              <span class="pacom-kpi-delta">暂无复发记录数据</span>
            </div>
          </div>

          ${ve?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${n(ve)}</span></div>`:""}
          ${Y.length>0?`<div class="pacom-alert-banner" data-role="alarm-load-banner">${B==="partial"||U==="partial"?"部分楼层数据读取失败，统计不完整：":"数据读取受限或失败："}${n(Y.slice(0,3).join("；"))}${Y.length>3?` 等 ${Y.length} 项`:""}</div>`:""}
          ${Ie?`<div class="pacom-alert-banner">${n(Ie)}</div>`:""}

          ${f==="alarms"?`
              <section class="pacom-table-card">
                <div class="pacom-table-toolbar">
                  <div class="pacom-table-toolbar-group" style="flex:1; min-width:min(240px,100%);">
                    <input class="pacom-input" name="alarmSearch" style="max-width:240px;" data-alarm-search placeholder="搜索告警、设备或功能区…" value="${n(le)}" aria-label="搜索告警" />
                    <select class="pacom-select" name="severityFilter" data-severity-filter aria-label="按告警级别筛选">
                      <option value="all" ${te==="all"?"selected":""}>全部级别</option>
                      <option value="critical" ${te==="critical"?"selected":""}>严重</option>
                      <option value="major" ${te==="major"?"selected":""}>重要</option>
                      <option value="minor" ${te==="minor"?"selected":""}>一般</option>
                    </select>
                    <select class="pacom-select" name="alarmSort" data-alarm-sort aria-label="告警排序方式">
                      ${t.mode==="demo"?`<option value="impact" ${pe==="impact"?"selected":""}>按影响优先</option>`:""}
                      <option value="time" ${pe==="time"?"selected":""}>按触发时间</option>
                    </select>
                    <div class="pacom-tabs" role="group" aria-label="按状态筛选">
                      <button class="pacom-tab" aria-pressed="${S==="all"}" data-status-pill="all">全部</button>
                      <button class="pacom-tab" aria-pressed="${S==="active"}" data-status-pill="active">待处理</button>
                      <button class="pacom-tab" aria-pressed="${S==="acknowledged"}" data-status-pill="acknowledged">已确认</button>
                      ${t.mode==="demo"?`<button class="pacom-tab" aria-pressed="${S==="snoozed"}" data-status-pill="snoozed">已忽略（${ne}）</button>`:""}
                    </div>
                  </div>
                  <div class="pacom-table-toolbar-group">
                    ${ce.size>0&&a.scope.canManageAlarms?`<button type="button" class="pacom-btn pacom-btn--primary" data-batch-ack="1">批量确认（${ce.size}）</button>`:""}
                    <span class="pacom-row-sub">${B==="forbidden"?"无权查看":B==="error"?"加载失败":`共 ${We.length} 项${B==="partial"?"（部分楼层缺失）":""}`}</span>
                  </div>
                </div>
                ${B==="forbidden"?'<div class="pacom-empty-state"><strong>无权查看告警列表（403）</strong><span>当前账号无权读取所选范围的告警记录，请联系管理员确认权限。</span></div>':B==="error"?'<div class="pacom-empty-state"><strong>告警列表加载失败</strong><span>接口返回异常，请稍后重试或检查网络与后端服务。</span></div>':nt(m).length===0?'<div class="pacom-empty-state"><strong>当前范围暂无楼层与告警数据</strong><span>该项目尚未建立楼宇或楼层，或暂未分配楼层权限。</span></div>':We.length===0?'<div class="pacom-empty-state"><strong>当前条件下无告警</strong><span>楼层运行平稳，可切换筛选条件查看全部记录。</span></div>':`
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
                          ${We.map(R=>{const V=R.items[0],T=Vr[V.severity]??{label:V.severity,cls:"pacom-badge--neutral"},ye=Je(V.deviceId),D=t.mode==="demo"?Zr(V):null,M=(Date.now()-Date.parse(V.triggeredAt))/6e4,ae=Fs(V),Ue=ie===V.id,qe=me.get(V.id),at=!!qe,y=ce.has(V.id),I=re.get(V.id);return`
                                <tr>
                                  <td>
                                    <input type="checkbox" name="alarmCheck-${n(V.id)}" data-check-alarm="${n(V.id)}" ${y?"checked":""} ${!i||V.status!=="active"||at?"disabled":""} aria-label="选择 ${n(V.title)}" />
                                  </td>
                                  <td><span class="pacom-badge ${T.cls}">${n(T.label)}</span></td>
                                  <td>
                                    <div style="font-weight:500; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                      <span>${n(V.title)}</span>
                                      ${fe?`<span class="pacom-badge pacom-badge--accent">${n(R.rootLabel)}${R.items.length>1?` ｜ 影响 ${R.items.length} 项`:""}</span>`:""}
                                      ${I?`<span class="pacom-badge ${I.verdict==="pass"?"pacom-badge--online":"pacom-badge--critical"}">自检 ${n(I.verdict.toUpperCase())}</span>`:""}
                                    </div>
                                    <div class="pacom-row-sub">${n(V.message)}</div>
                                  </td>
                                  <td>
                                    <div style="font-weight:500;">${n(ye.name)}</div>
                                    <div class="pacom-row-sub">${n(ye.zone)}</div>
                                  </td>
                                  <td>
                                    ${t.mode==="demo"?`<div style="font-weight:500; color:var(--pacom-status-warning);">${n(ae.costLabel)}</div><div class="pacom-row-sub">${n(ae.comfortLabel)}</div>`:n(V.triggeredAt)}
                                  </td>
                                  <td>
                                    <div style="font-weight:500;">${D?n(D.duration):V.status!=="resolved"&&Number.isFinite(M)&&M>=0?`${Math.floor(M)} 分钟`:"暂无数据"}</div>
                                    ${D?`<div class="pacom-row-sub" style="color:${D.worsening?"var(--pacom-status-warning)":"var(--pacom-status-online)"};">${n(D.trend)}</div>`:""}
                                  </td>
                                  <td>
                                    <span class="pacom-badge ${at?"pacom-badge--neutral":V.status==="active"?"pacom-badge--warning":"pacom-badge--online"}">
                                      ${at?`忽略 ${n(qe?.duration)}`:V.status==="active"?"待处理":V.status==="resolved"?"已恢复":"已确认"}
                                    </span>
                                  </td>
                                  <td>
                                    <div style="display:flex; justify-content:flex-end; gap:6px; align-items:center;">
                                      ${at?`<button class="pacom-btn" data-unsnooze="${n(V.id)}" ${i?"":"disabled"}>恢复监控</button>`:`
                                            ${V.status==="active"?`<button class="pacom-btn" data-mark-actioned="${n(V.id)}" ${i?"":"disabled"}>标记已处置</button>`:""}
                                            ${V.workOrderId?'<span class="pacom-badge pacom-badge--accent">已转单</span>':`<button class="pacom-btn pacom-btn--primary" data-to-wo="${n(V.id)}" ${i?"":"disabled"}>转工单</button>`}
                                          `}
                                      <button class="pacom-btn pacom-btn--ghost" data-expand-alarm="${n(V.id)}">${Ue?"收起":"诊断"}</button>
                                    </div>
                                  </td>
                                </tr>
                                ${Ue?`
                                    <tr class="pacom-table-detail-row">
                                      <td colspan="8">
                                        <div class="pacom-wo-workbench" style="gap:14px;">
                                          <div style="display:flex; flex-direction:column; gap:10px;">
                                            <div style="font-size:13px; color:var(--pacom-text-body);">
                                              <strong style="font-weight:500; color:var(--pacom-text-primary);">诊断建议：</strong>${n(Wr(V))}
                                            </div>
                                            ${qe?`<div class="pacom-info-banner">忽略周期：${n(qe.duration)} ｜ 原因备注：${n(qe.reason)}</div>`:""}
                                            ${I?`
                                                <div class="pacom-banner ${I.verdict==="pass"?"pacom-banner--ok":I.verdict==="fail"?"pacom-banner--critical":""}" style="flex-direction:column; align-items:flex-start; gap:6px;">
                                                  <span class="pacom-banner-title">${n(I.summary)}</span>
                                                  <div style="display:flex; flex-direction:column; gap:2px; font-size:12px; color:var(--pacom-text-body);">
                                                    ${I.steps.map(ee=>`<span>${n(ee)}</span>`).join("")}
                                                  </div>
                                                </div>`:""}
                                            <div class="pacom-row-sub">告警编号 <code>${n(V.id)}</code> ｜ 设备编号 <code>${n(V.deviceId)}</code> ｜ 关联工单 ${n(V.workOrderId??"无")}</div>
                                          </div>
                                          <div style="display:flex; flex-direction:column; gap:8px; padding:12px 14px; border-radius:12px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-xs);">
                                            <strong role="heading" aria-level="3" style="font-size:12px; color:var(--pacom-text-secondary);">快速验真与处置</strong>
                                            <div style="display:flex; gap:6px; flex-wrap:wrap;">
                                              <button class="pacom-btn pacom-btn--primary" data-run-ftt="${n(V.id)}">${Le.has(V.id)?"刷新诊断回执":"单机自检（FTT）"}</button>
                                              ${t.mode==="demo"&&!at&&V.status==="active"?`<button class="pacom-btn" data-open-snooze="${n(V.id)}" ${i?"":"disabled"}>限时忽略</button>`:""}
                                              <button class="pacom-btn" data-go-ts="${n(V.deviceId)}">时序对比 →</button>
                                              <button class="pacom-btn" data-locate-home="${n(V.deviceId)}" data-device-floor="${n(V.floorId)}">定位设备 →</button>
                                            </div>
                                            ${t.mode==="demo"&&oe===V.id?`
                                                <form data-snooze-form="${n(V.id)}" style="display:flex; flex-direction:column; gap:6px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle);">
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
              ${(()=>{const R=K?$.find(V=>V.id===K)??null:null;if(R){const V=Je(R.deviceId),T=Q(R),ye=!!(!i||T.cancelled||R.status==="closed");return`
                  <section class="pacom-section" data-role="wo-workbench">
                    <div class="pacom-section-head">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <button type="button" class="pacom-btn" data-expand-wo="${n(R.id)}">← 返回运维工单列表</button>
                        <h2 class="pacom-section-title">${n(R.title)}</h2>
                        <span class="pacom-badge pacom-badge--accent">${n(t.mode==="demo"?T.cmmsNo:R.id)}</span>
                        ${T.cancelled?'<span class="pacom-badge pacom-badge--neutral">已取消</span>':""}
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <select class="pacom-select" name="woStatus-${n(R.id)}" data-wo-status="${n(R.id)}" aria-label="更新工单状态" ${ye?"disabled":""}>
                          ${["open","assigned","in_progress","resolved","closed"].map(D=>`<option value="${D}" ${R.status===D?"selected":""}>${hn[D]}</option>`).join("")}
                          ${t.mode==="demo"?`<option value="cancelled" ${T.cancelled?"selected":""}>已取消</option>`:""}
                        </select>
                      </div>
                    </div>
                    ${ue===R.id?`
                        <form data-close-wo-form="${n(R.id)}" class="pacom-card" style="gap:10px;">
                          <strong role="heading" aria-level="3" style="font-size:13px;">流转至「${hn[je]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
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
                    ${t.mode==="live"?`<div class="pacom-card"><p>${n(R.description)}</p><div class="pacom-kv-grid">
                      <span>关联设备</span><span>${n(V.name)}</span><span>负责人</span><span>${n(R.assigneeId||"待分派")}</span>
                      <span>创建时间</span><span>${n(R.createdAt)}</span><span>更新时间</span><span>${n(R.updatedAt)}</span></div>
                      ${R.deviceId?`<button class="pacom-btn" data-locate-home="${n(R.deviceId)}" data-device-floor="${n(R.floorId)}">定位设备</button>`:""}</div>`:`<div class="pacom-wo-workbench">
                      <div style="display:flex; flex-direction:column; gap:14px;">
                        <div class="pacom-card" style="gap:10px;">
                          <strong role="heading" aria-level="3" style="font-size:14px;">工单描述与现场检查任务清单</strong>
                          <div class="pacom-row-sub">${n(R.description)}</div>
                          <div style="display:flex; flex-direction:column; gap:6px;">
                            ${T.tasks.map(D=>`
                                <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; font-size:13px; padding:8px 12px; border-radius:10px; background:var(--pacom-surface-primary);">
                                  <span style="display:inline-flex; align-items:center; gap:8px;">
                                    <input type="checkbox" name="woTask-${n(D.id)}" data-wo-task="${n(R.id)}" data-task-id="${n(D.id)}" ${D.done?"checked":""} ${ye?"disabled":""} />
                                    <span>${n(D.label)}</span>
                                  </span>
                                  ${D.unit?`<span class="pacom-row-sub">实测：${n(D.reading??"--")} ${n(D.unit)}</span>`:""}
                                </label>`).join("")}
                          </div>
                        </div>
                        <div class="pacom-card" style="gap:8px;">
                          <strong role="heading" aria-level="3" style="font-size:14px;">全生命周期操作历史</strong>
                          <div style="display:flex; flex-direction:column; gap:6px; font-size:13px; color:var(--pacom-text-body);">
                            ${T.history.map(D=>`<span>• <span class="pacom-row-sub">${n(D.at)}</span> — ${n(D.text)}</span>`).join("")}
                          </div>
                        </div>
                      </div>
                      <div class="pacom-card" style="gap:10px;">
                        <strong role="heading" aria-level="3" style="font-size:14px;">工单摘要与费用核算</strong>
                        <div class="pacom-kv-grid">
                          <span class="pacom-kv-label">内部编号</span><span><code>${n(R.id)}</code></span>
                          <span class="pacom-kv-label">CMMS 同步</span><span><code>${n(T.cmmsNo)}</code> ｜ 已同步</span>
                          <span class="pacom-kv-label">关联设备</span><span>${n(V.name)}（${n(V.zone)}）</span>
                          <span class="pacom-kv-label">处理工作组</span><span>${n(T.assigneeGroup)}</span>
                          <span class="pacom-kv-label">费用核算</span><span>预估 ${n(T.estCost)} / 实际 ${n(T.actualCost)}</span>
                          <span class="pacom-kv-label">故障根因</span><span>${n(T.cause??"待完单填写")}</span>
                          <span class="pacom-kv-label">处置方案</span><span>${n(T.solution??"待完单填写")}</span>
                        </div>
                        <div style="display:flex; gap:8px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle);">
                          <button class="pacom-btn" data-go-ts="${n(R.deviceId??"")}">查看时序 →</button>
                          <button class="pacom-btn" data-locate-home="${n(R.deviceId??"")}" data-device-floor="${n(R.floorId)}">定位设备 →</button>
                        </div>
                      </div>
                    </div>`}
                  </section>`}return`
                <section class="pacom-table-card">
                  <div class="pacom-table-toolbar">
                    <div class="pacom-table-toolbar-group" style="flex:1; min-width:min(220px,100%);">
                      <input class="pacom-input" name="woSearch" style="max-width:240px;" data-alarm-search placeholder="搜索工单标题、编号或设备…" value="${n(le)}" aria-label="搜索工单" />
                      <div class="pacom-tabs" role="group" aria-label="工单状态筛选">
                        <button class="pacom-tab" aria-pressed="${L==="all"}" data-wo-pill="all">全部</button>
                        <button class="pacom-tab" aria-pressed="${L==="open"}" data-wo-pill="open">进行中</button>
                        <button class="pacom-tab" aria-pressed="${L==="resolved"}" data-wo-pill="resolved">已解决</button>
                        <button class="pacom-tab" aria-pressed="${L==="closed"}" data-wo-pill="closed">已关闭</button>
                        ${t.mode==="demo"?`<button class="pacom-tab" aria-pressed="${L==="cancelled"}" data-wo-pill="cancelled">已取消</button>`:""}
                      </div>
                    </div>
                    <span class="pacom-row-sub">共 ${ze.length} 条工单</span>
                  </div>
                  ${ze.length===0?'<div class="pacom-empty-state"><strong>暂无符合条件的运维工单</strong><span>可在「实时告警」中一键将告警转为运维工单。</span></div>':`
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
                            ${ze.map(V=>{const T=Je(V.deviceId),ye=Q(V),D=!!(!i||ye.cancelled||V.status==="closed");return`
                                  <tr>
                                    <td>
                                      <div style="font-weight:500; display:flex; align-items:center; gap:6px;">
                                        <span>${n(V.title)}</span>
                                        ${ye.cancelled?'<span class="pacom-badge pacom-badge--neutral">已取消</span>':""}
                                      </div>
                                      <div class="pacom-row-sub">${n(V.description)} ｜ <code>${n(V.id)}</code></div>
                                    </td>
                                    <td>
                                      <div style="font-weight:500;">${n(T.name)}</div>
                                      <div class="pacom-row-sub">${n(T.zone)}</div>
                                    </td>
                                    <td>
                                      ${t.mode==="live"?n(V.assigneeId||"待分派"):`<div style="font-weight:500;"><code>${n(ye.cmmsNo)}</code> <span class="pacom-badge pacom-badge--online">已同步</span></div>
                                      <div class="pacom-row-sub">${n(ye.assigneeGroup)} ｜ 预估 ${n(ye.estCost)}</div>`}
                                    </td>
                                    <td>
                                      <div style="display:flex; justify-content:flex-end; gap:6px; align-items:center;">
                                        <select class="pacom-select" name="woStatusList-${n(V.id)}" data-wo-status="${n(V.id)}" aria-label="更新工单状态" ${D?"disabled":""}>
                                          ${["open","assigned","in_progress","resolved","closed"].map(M=>`<option value="${M}" ${V.status===M?"selected":""}>${hn[M]}</option>`).join("")}
                                          ${t.mode==="demo"?`<option value="cancelled" ${ye.cancelled?"selected":""}>已取消</option>`:""}
                                        </select>
                                        <button class="pacom-btn" data-expand-wo="${n(V.id)}">进入详情 →</button>
                                      </div>
                                    </td>
                                  </tr>
                                  ${ue===V.id?`
                                      <tr class="pacom-table-detail-row">
                                        <td colspan="4">
                                          <form data-close-wo-form="${n(V.id)}" style="display:flex; flex-direction:column; gap:8px; padding:12px; border-radius:12px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-xs);">
                                            <strong role="heading" aria-level="3" style="font-size:13px;">流转至「${hn[je]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
                                            <div class="pacom-work-order-fields">
                                              <input class="pacom-input" name="cause" placeholder="故障根因（如：Modbus 端子松动）" value="${n(ye.cause??"")}" required />
                                              <input class="pacom-input" name="solution" placeholder="处置方案（如：紧固端子并重启采集确认回读）" value="${n(ye.solution??"")}" required />
                                              <input class="pacom-input" name="actualCost" placeholder="实际费用（如 ¥380）" value="${n(ye.actualCost==="--"?"":ye.actualCost)}" />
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
    `}),w.bind(e,{onToggle:()=>{b=!b,X(),b&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{b=!1},onPick:R=>{m=R,b=!1,ce.clear(),ie=null,K=null,oe=null,ue=null,ve="",Ie="",se()}}),e.querySelectorAll("[data-main-tab]").forEach(R=>{R.addEventListener("click",()=>{f=R.dataset.mainTab??"alarms",ve="",X()})}),e.querySelectorAll("[data-kpi-filter]").forEach(R=>{R.addEventListener("click",()=>{const V=R.dataset.kpiFilter;ve="",V==="workorders"?(f="workorders",L=L==="open"?"all":"open"):(V==="active"||V==="acknowledged")&&(f="alarms",S=S===V?"all":V),X()})}),e.querySelectorAll("[data-status-pill]").forEach(R=>{R.addEventListener("click",()=>{S=R.dataset.statusPill??"all",X()})}),e.querySelectorAll("[data-wo-pill]").forEach(R=>{R.addEventListener("click",()=>{L=R.dataset.woPill??"all",X()})}),e.querySelector("[data-refresh-alarms]")?.addEventListener("click",()=>{ve="",se()}),e.querySelector("[data-toggle-group]")?.addEventListener("click",()=>{fe=!fe,X()}),e.querySelector("[data-severity-filter]")?.addEventListener("change",R=>{te=R.currentTarget.value,X()}),e.querySelector("[data-alarm-sort]")?.addEventListener("change",R=>{pe=R.currentTarget.value??"impact",X()});const Oe=e.querySelector("[data-alarm-search]");Ba(Oe,R=>{const V=R.currentTarget,T=V.selectionStart??V.value.length;le=V.value,X();const ye=e.querySelector("[data-alarm-search]");ye&&(ye.focus(),ye.setSelectionRange(T,T))}),e.querySelectorAll("[data-check-alarm]").forEach(R=>{R.addEventListener("change",()=>{if(!i)return;const V=R.dataset.checkAlarm;V&&(R.checked?ce.add(V):ce.delete(V),X())})}),e.querySelector("[data-batch-ack]")?.addEventListener("click",async()=>{if(!i)return;Ie="";const R=new Set(k.filter(T=>T.status==="active"&&!me.has(T.id)).map(T=>T.id)),V=Array.from(ce).filter(T=>R.has(T));if(V.length===0){ce.clear(),X();return}try{for(const T of V)await t.acknowledgeAlarm(T,"告警中心批量确认");ce.clear(),ve=`已批量确认 ${V.length} 条告警。`,await se()}catch(T){Ie=T instanceof Error?T.message:String(T),X()}}),e.querySelectorAll("[data-expand-alarm]").forEach(R=>{R.addEventListener("click",()=>{const V=R.dataset.expandAlarm??null;ie=ie===V?null:V,oe=null,X(),V&&e.querySelector(`[data-expand-alarm="${CSS.escape(V)}"]`)?.focus({preventScroll:!0})})}),e.querySelectorAll("[data-expand-wo]").forEach(R=>{R.addEventListener("click",()=>{const V=R.dataset.expandWo??null;K=K===V?null:V,X(),V&&e.querySelector(`[data-expand-wo="${CSS.escape(V)}"]`)?.focus({preventScroll:!0})})}),e.querySelectorAll("[data-run-ftt]").forEach(R=>{R.addEventListener("click",()=>{const V=k.find(T=>T.id===R.dataset.runFtt);V&&Me(V)})}),e.querySelectorAll("[data-open-snooze]").forEach(R=>{R.addEventListener("click",()=>{i&&(oe=R.dataset.openSnooze??null,X())})}),e.querySelector("[data-cancel-snooze]")?.addEventListener("click",()=>{oe=null,X()}),e.querySelectorAll("[data-snooze-form]").forEach(R=>{R.addEventListener("submit",V=>{if(V.preventDefault(),!i)return;const T=R.dataset.snoozeForm;if(!T)return;const ye=new FormData(R),D=String(ye.get("duration")??"24h"),M=String(ye.get("reason")??"").trim()||"现场核查中";me.set(T,{duration:D,reason:M}),ce.delete(T),oe=null,ve=`已限时忽略该告警（${D} ｜ ${M}），可在「已忽略」页签中随时恢复。`,X()})}),e.querySelectorAll("[data-unsnooze]").forEach(R=>{R.addEventListener("click",()=>{if(!i)return;const V=R.dataset.unsnooze;V&&(me.delete(V),ve="已恢复该告警的实时监控。",X())})}),e.querySelectorAll("[data-go-ts]").forEach(R=>{R.addEventListener("click",()=>{const V=R.dataset.goTs??"";window.location.hash=`#analysis?tab=timeseries&device=${encodeURIComponent(V)}`})}),e.querySelectorAll("[data-locate-home]").forEach(R=>{R.addEventListener("click",()=>{const V=R.dataset.locateHome??"",T=R.dataset.deviceFloor;window.location.hash=V&&T?`#home?${new URLSearchParams({floor:T,device:V})}`:"#home"})}),e.querySelectorAll("[data-mark-actioned]").forEach(R=>{R.addEventListener("click",async()=>{if(!i)return;Ie="";const V=R.dataset.markActioned;try{await t.acknowledgeAlarm(V,"现场自处理完成（Mark Actioned）"),ce.delete(V),ve="已确认该告警并记录现场处理说明。",await se()}catch(T){Ie=T instanceof Error?T.message:String(T),X()}})}),e.querySelectorAll("[data-to-wo]").forEach(R=>{R.addEventListener("click",async()=>{if(!i)return;Ie="";const V=k.find(T=>T.id===R.dataset.toWo);if(V)try{await t.createWorkOrder({floorId:V.floorId,deviceId:V.deviceId,alarmId:V.id,title:`处置告警：${V.title}`,description:V.message}),ve=`已将「${V.title}」转为运维工单。`,await se()}catch(T){Ie=T instanceof Error?T.message:String(T),X()}})}),e.querySelectorAll("[data-wo-status]").forEach(R=>{R.addEventListener("change",async()=>{if(!i)return;const V=R.dataset.woStatus,T=R.value;if(Ie="",T==="cancelled"){if(t.mode!=="demo")return;const ye=$.find(D=>D.id===V);if(ye){const D=Q(ye);D.cancelled=!0,D.history.unshift({at:"刚刚",text:"将工单标记为「已取消」（不计入已关闭闭环率）"}),ve="工单已移入「已取消」分类并锁定编辑。",X()}return}if(t.mode==="demo"&&(T==="resolved"||T==="closed")){ue=V,je=T,X();return}try{R.disabled=!0;const ye=await t.updateWorkOrderStatus(V,T);if(ye?.id!==V||ye.status!==T)throw new Error("尚未收到该工单的状态确认。");const D=$.find(M=>M.id===V);D&&Q(D).history.unshift({at:"刚刚",text:`状态变更为「${hn[T]}」`}),ve="工单状态已更新。",await se()}catch(ye){Ie=ye instanceof Error?ye.message:String(ye),await se()}})}),e.querySelector("[data-cancel-close-wo]")?.addEventListener("click",()=>{ue=null,X()}),e.querySelectorAll("[data-close-wo-form]").forEach(R=>{R.addEventListener("submit",async V=>{if(V.preventDefault(),!i||t.mode!=="demo")return;const T=R.dataset.closeWoForm,ye=new FormData(R),D=String(ye.get("cause")??"").trim(),M=String(ye.get("solution")??"").trim(),ae=String(ye.get("actualCost")??"").trim();try{await t.updateWorkOrderStatus(T,je);const Ue=$.find(qe=>qe.id===T);if(Ue){const qe=Q(Ue);qe.cause=D,qe.solution=M,ae&&(qe.actualCost=ae),qe.history.unshift({at:"刚刚",text:`流转至「${hn[je]}」｜ 根因：${D}`})}ue=null,K=T,ve=`工单已更新为「${hn[je]}」，根因与方案已沉淀归档。`,await se()}catch(Ue){Ie=Ue instanceof Error?Ue.message:String(Ue),X()}})}),e.querySelectorAll("[data-wo-task]").forEach(R=>{R.addEventListener("change",()=>{if(!i)return;const V=$.find(D=>D.id===R.dataset.woTask);if(!V)return;const ye=Q(V).tasks.find(D=>D.id===R.dataset.taskId);ye&&(ye.done=R.checked),X()})})}await se()}function va(e){if(typeof e=="number"&&Number.isFinite(e))return String(e);const t=String(e??"");return'"'+(/^\s*[=+@-]|^[\t\r\n]/.test(t)?"'"+t:t).replaceAll('"','""')+'"'}const Kr=Ae("chevron-down",12),No=[{id:"energy",label:"能源",desc:"分项能耗、峰谷负荷与节能基线对比"},{id:"environment",label:"环境",desc:"ASHRAE 舒适带、室内温湿度与 CO₂ 空气质量"},{id:"occupancy",label:"占用",desc:"工位与会议室空间利用率分析"},{id:"health",label:"设备健康",desc:"在线率、通信延迟与数采断流分布"},{id:"carbon",label:"碳排放",desc:"等效碳排强度与节能减碳基线"}],Yr={energy:{title:"分项能耗构成与节能估算",summary:"已实现月度节省约 ¥ 1,420（潜在可再挖潜 ¥ 680），主要来自非占用时段暖通降载。",items:[{name:"暖通空调系统",pct:54.2,detail:"1,206 kWh",color:"var(--pacom-chart-series-1)"},{name:"智能照明回路",pct:28.6,detail:"637 kWh",color:"var(--pacom-chart-series-2)"},{name:"实验仪器与插座",pct:12.4,detail:"276 kWh",color:"var(--pacom-chart-series-3)"},{name:"网关与公共设施",pct:4.8,detail:"107 kWh",color:"var(--pacom-chart-series-4)"}]},environment:{title:"ASHRAE 舒适带与室内空气质量",summary:"全天温湿度综合达标率 96.2%，室内空间 CO₂ 全程低于 650 ppm。",items:[{name:"温度舒适区间（22–25°C）",pct:96.2,detail:"均温 23.4°C",color:"var(--pacom-chart-series-3)"},{name:"相对湿度达标（40–60%）",pct:94.5,detail:"均湿 51%",color:"var(--pacom-chart-series-1)"},{name:"室内 CO₂ 优良（<600 ppm）",pct:98.1,detail:"峰值 540 ppm",color:"var(--pacom-chart-series-2)"}]},occupancy:{title:"空间类型利用率分布",summary:"工作日 09:30–17:30 为使用高峰，午间与晚间具备进一步节能空间。",items:[{name:"东侧实验区",pct:74,detail:"高频使用",color:"var(--pacom-chart-series-1)"},{name:"702 会议室",pct:62,detail:"日均 4.8 小时",color:"var(--pacom-chart-series-2)"},{name:"西侧办公区",pct:52,detail:"弹性工位",color:"var(--pacom-chart-series-3)"}]},health:{title:"子系统在线与通信健康度",summary:"边缘网关与照明/传感链路运行稳定，1 台 VAV 离线待复核。",items:[{name:"照明与调光回路",pct:100,detail:"全部在线",color:"var(--pacom-status-online)"},{name:"环境传感网络",pct:100,detail:"延迟 18 ms",color:"var(--pacom-chart-series-1)"},{name:"暖通末端控制",pct:50,detail:"1 台离线",color:"var(--pacom-status-warning)"}]},carbon:{title:"碳排放来源拆解",summary:"按华南电网排放因子折算，本周期较基线减少碳排约 86 kgCO₂e。",items:[{name:"暖通制冷碳排",pct:54.2,detail:"634 kgCO₂e",color:"var(--pacom-chart-series-1)"},{name:"照明用电碳排",pct:28.6,detail:"335 kgCO₂e",color:"var(--pacom-chart-series-2)"},{name:"设备与基础负荷",pct:17.2,detail:"201 kgCO₂e",color:"var(--pacom-chart-series-4)"}]}},Xr=[{name:"14:00–16:00 峰值时段（主空调主机 + FCU）",pct:88,detail:"峰值 42.6 kW",color:"var(--pacom-status-warning)"},{name:"10:00–12:00 上午高峰（实验区全负荷）",pct:76,detail:"36.8 kW",color:"var(--pacom-chart-series-1)"},{name:"19:00–21:00 晚间值守（基础照明与通风）",pct:29,detail:"14.2 kW",color:"var(--pacom-chart-series-3)"}],Ca=[1,3,4,2,5,6].map(e=>`var(--pacom-chart-series-${e})`);function El(e){return e<Ca.length?"none":`${4+Math.floor(e/Ca.length)*2} 3`}function Ns(e){return`<svg aria-hidden="true" width="20" height="8" viewBox="0 0 20 8" style="flex:none"><line x1="1" x2="19" y1="4" y2="4" stroke="${Ca[e%Ca.length]}" stroke-width="2" stroke-linecap="round" stroke-dasharray="${El(e)}"/></svg>`}function Us(e){let t=0;for(const a of e)t=Math.imul(t,31)+a.charCodeAt(0)>>>0;return t%Ca.length}function Jr(e,t){const a=new Set(e),o=new Map([...t].filter(([r])=>a.has(r))),s=new Set(o.values());for(const r of[...a].sort()){if(o.has(r))continue;const i=Us(r);let d=0,v=i;for(;s.has(v);)d++,v=Math.floor(d/Ca.length)*Ca.length+(i+d)%Ca.length;o.set(r,v),s.add(v)}return o}function Qr(e,t){const a=Number(String(e).replaceAll(",","")),o=t??"";return Number.isFinite(a)?o==="kWh"&&Math.abs(a)>=1e4?{value:(a/1e3).toFixed(1),unit:"MWh",title:`精确值：${a.toLocaleString("en-US")} kWh`}:{value:Number.isInteger(a)?a.toLocaleString("en-US"):a.toLocaleString("en-US",{maximumFractionDigits:1}),unit:o,title:`${a.toLocaleString("en-US")} ${o}`.trim()}:{value:e,unit:o,title:`${e} ${o}`.trim()}}function ec(e,t){const a=Math.max(...e.series.map(w=>Math.max(w.value,w.baseline??0)),1),o=46,s=34,r=36,i=Math.max(e.series.length*(o+s)+r*2,620),d=228,v=184,m=132,c=[0,.25,.5,.75,1].map(w=>{const b=Math.round(v-w*m);return`<line x1="${r-8}" y1="${b}" x2="${i-18}" y2="${b}" stroke="color-mix(in oklch, var(--pacom-stroke-light) 55%, transparent)" stroke-dasharray="${w===0?"0":"3 3"}" />`}).join(""),p=e.series.map((w,b)=>{const k=r+b*(o+s),$=Math.max(0,Math.round(w.value/a*m)),g=v-$,f=typeof w.baseline=="number"&&w.value>w.baseline*1.08,S=f?`<rect x="${k-8}" y="34" width="${o+16}" height="${v-34}" rx="8" fill="color-mix(in oklch, var(--pacom-status-critical) 9%, transparent)" />`:"",L=typeof w.baseline=="number"?`<line x1="${k-5}" y1="${Math.round(v-w.baseline/a*m)}" x2="${k+o+5}" y2="${Math.round(v-w.baseline/a*m)}" stroke="var(--pacom-chart-series-2)" stroke-width="1.5" stroke-dasharray="3 2" opacity="0.6" />`:"",te=t&&(f||b===1)?`<g><title>${f?"事件：告警触发 / 负荷超基线":"事件：执行节能排程下发"}</title><circle cx="${k+o/2}" cy="18" r="7" fill="${f?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"}" /><text x="${k+o/2}" y="21" text-anchor="middle" font-size="8.5" font-weight="500" fill="var(--pacom-surface-card)">${f?"!":"S"}</text></g>`:"",pe=w.value>=1e4?`${(w.value/1e3).toFixed(1)}k`:w.value.toLocaleString("en-US");return`
        ${S}
        ${L}
        ${te}
        <g>
          <title>${n(w.label)}：实测 ${w.value.toLocaleString("en-US")} ${n(e.unit)}${w.baseline!==void 0?` / 基线 ${w.baseline.toLocaleString("en-US")} ${n(e.unit)}`:""}</title>
          <rect x="${k}" y="${g}" width="${o}" height="${$}" rx="7" fill="${f?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"}" opacity="0.88" />
        </g>
        <text x="${k+o/2}" y="${g-8}" text-anchor="middle" font-size="11" font-weight="500" fill="var(--pacom-text-primary)">${pe}</text>
        <text x="${k+o/2}" y="${v+22}" text-anchor="middle" font-size="11" fill="var(--pacom-text-secondary)">${n(w.label)}</text>
      `}).join("");return`
    <svg viewBox="0 0 ${i} ${d}" style="width:100%; height:232px; display:block;" role="img" aria-label="${n(e.category)} 趋势图">
      ${c}
      ${p}
    </svg>
  `}function tc(e){const t=e.connectivity==="offline";if(e.category==="hvac"){const a=Number(e.telemetry.setpoint?.value??24);return[{id:`${e.id}:temp`,deviceId:e.id,deviceName:e.name,pointKey:"temp",label:"室内温度",unit:"°C",points:t?[23.8,24,24.1,null,null,null,null,null]:[a+.8,a+.6,a+.3,a,a-.2,a+.1,a+.2,a],offline:t},{id:`${e.id}:setpoint`,deviceId:e.id,deviceName:e.name,pointKey:"setpoint",label:"设定温度",unit:"°C",points:t?[24,24,24,null,null,null,null,null]:[a,a,a,a,a,a,a,a],offline:t},{id:`${e.id}:valve`,deviceId:e.id,deviceName:e.name,pointKey:"valve",label:"冷阀开度",unit:"%",points:t?[42,46,51,null,null,null,null,null]:[20,24,38,62,74,68,52,30],offline:t}]}if(e.category==="lighting"){const a=Number(e.telemetry.dimming?.value??60);return[{id:`${e.id}:dimming`,deviceId:e.id,deviceName:e.name,pointKey:"dimming",label:"回路亮度",unit:"%",points:[0,0,Math.round(a*.8),a,a,Math.round(a*.6),a,Math.round(a*.9)],offline:t},{id:`${e.id}:power`,deviceId:e.id,deviceName:e.name,pointKey:"power",label:"实时功率",unit:"W",points:[12,12,220,285,290,175,280,245],offline:t}]}if(e.category==="sensor"){const a=Number(e.telemetry.temp?.value??23.4);return[{id:`${e.id}:temp`,deviceId:e.id,deviceName:e.name,pointKey:"temp",label:"室内温度",unit:"°C",points:[a-.5,a-.3,a,a+.3,a+.5,a+.2,a+.1,a],offline:t},{id:`${e.id}:co2`,deviceId:e.id,deviceName:e.name,pointKey:"co2",label:"CO₂ 浓度",unit:"ppm",points:[410,415,440,520,580,540,495,430],offline:t},{id:`${e.id}:humidity`,deviceId:e.id,deviceName:e.name,pointKey:"humidity",label:"相对湿度",unit:"%RH",points:[49,50,51,52,53,51,50,49],offline:t}]}return[{id:`${e.id}:latency`,deviceId:e.id,deviceName:e.name,pointKey:"latency",label:"心跳延迟",unit:"ms",points:[16,18,17,19,18,17,18,18],offline:t}]}function ac(e){const t=e.points.filter(d=>typeof d=="number");if(!t.length)return{min:"-",avg:"-",max:"-",curr:"离线"};const a=Math.min(...t),o=Math.max(...t),s=t.reduce((d,v)=>d+v,0)/t.length,r=e.points[e.points.length-1],i=d=>Math.abs(d)<100&&!Number.isInteger(d)?d.toFixed(1):Math.round(d).toString();return{min:i(a),avg:s.toFixed(Math.abs(s)<100?1:0),max:i(o),curr:typeof r=="number"?i(r):"离线"}}function nc(e,t,a){const o=["00:00","03:00","06:00","09:00","12:00","15:00","18:00","21:00"];if(!e.length)return'<div class="pacom-empty-state"><strong>尚未勾选设备测点</strong><span>请在左侧展开设备并勾选 1 个或多个测点以开始多点时序对比。</span></div>';const s=(i,d)=>{const g=[];for(const K of i)for(const oe of K.points)typeof oe=="number"&&g.push(oe);const f=g.length?Math.min(...g)*.92:0,S=g.length?Math.max(...g)*1.08:100,L=Math.max(S-f,1),te=[0,.5,1].map(K=>{const oe=Math.round(26+106*(1-K)),ue=(f+L*K).toFixed(L<15?1:0);return`
          <line x1="44" y1="${oe}" x2="662" y2="${oe}" stroke="color-mix(in oklch, var(--pacom-stroke-light) 50%, transparent)" stroke-dasharray="${K===0?"0":"3 3"}" />
          <text x="38" y="${oe+3}" text-anchor="end" font-size="10" fill="var(--pacom-text-secondary)">${ue}</text>
        `}).join(""),pe=o.map((K,oe)=>`<text x="${44+oe/(o.length-1)*618}" y="152" text-anchor="middle" font-size="10" fill="var(--pacom-text-secondary)">${K}</text>`).join(""),fe=i.map((K,oe)=>{const ue=Ca[K.colorIdx%Ca.length],je=K.points,ce=[];let me=44,Le=26+106/2,G=!1;je.forEach((_,q)=>{const B=44+q/(je.length-1)*618;if(typeof _=="number"){const U=26+106*(1-(_-f)/L);ce.push(`${B.toFixed(1)},${U.toFixed(1)}`),me=B,Le=U}else G=!0});const re=a?je.map((_,q)=>{if(typeof _!="number")return null;const B=44+q/(je.length-1)*618,Y=26+106*(1-(_*.96-f)/L);return`${B.toFixed(1)},${Y.toFixed(1)}`}).filter(Boolean).join(" "):"";return`
          ${re?`<polyline fill="none" stroke="${ue}" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.42" points="${re}" />`:""}
          ${ce.length?`<polyline fill="none" stroke="${ue}" stroke-width="2" stroke-dasharray="${El(K.colorIdx)}" stroke-linecap="round" stroke-linejoin="round" points="${ce.join(" ")}" />`:""}
          ${G?`<line x1="${me.toFixed(1)}" y1="${Le.toFixed(1)}" x2="662" y2="${Le.toFixed(1)}" stroke="var(--pacom-status-offline)" stroke-width="1.6" stroke-dasharray="4 4" /><text x="658" y="${Le-6}" text-anchor="end" font-size="10" fill="var(--pacom-status-warning)">No Data（断流离线）</text>`:""}
        `}).join(""),le=`
      <g><title>09:00 自动执行早间预冷排程</title><circle cx="${44+3/7*618}" cy="12" r="6" fill="var(--pacom-chart-series-1)" /><text x="${44+3/7*618}" y="14.8" text-anchor="middle" font-size="7.5" font-weight="500" fill="var(--pacom-surface-card)">S</text></g>
      <g><title>15:00 VAV-02 通信离线告警</title><circle cx="${44+5/7*618}" cy="12" r="6" fill="var(--pacom-status-warning)" /><text x="${44+5/7*618}" y="15" text-anchor="middle" font-size="8" fill="var(--pacom-surface-card)">!</text></g>
    `,ie=i.map((K,oe)=>{const ue=ac(K);return`
          <tr>
            <td><span style="display:inline-flex; align-items:center; gap:6px;">${Ns(K.colorIdx)}${n(K.deviceName)} ｜ ${n(K.label)}</span></td>
            <td><strong>${n(ue.curr)}</strong> <span class="pacom-row-sub">${n(K.unit)}</span></td>
            <td>${n(ue.min)} <span class="pacom-row-sub">${n(K.unit)}</span></td>
            <td>${n(ue.avg)} <span class="pacom-row-sub">${n(K.unit)}</span></td>
            <td>${n(ue.max)} <span class="pacom-row-sub">${n(K.unit)}</span></td>
          </tr>`}).join("");return`
      <div class="pacom-card" style="padding:14px 16px; gap:10px;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
          <strong role="heading" aria-level="3" style="font-size:13px;">${n(d)}</strong>
          <div style="display:flex; gap:10px; flex-wrap:wrap; font-size:12px;">
            ${i.map((K,oe)=>`<span style="display:inline-flex; align-items:center; gap:5px;">${Ns(K.colorIdx)}${n(K.deviceName)}｜${n(K.label)}</span>`).join("")}
          </div>
        </div>
        <svg viewBox="0 0 680 158" style="width:100%; height:158px; display:block;">
          ${te}
          ${pe}
          ${le}
          ${fe}
        </svg>
        <div class="pacom-table-wrap" data-scroll-pane="${n(d)}" style="border-top:var(--hw) solid var(--pacom-border-subtle); padding-top:6px;">
          <table class="pacom-table" style="font-size:12px;">
            <thead><tr><th>测点</th><th>当前值</th><th>最小值 (Min)</th><th>平均值 (Avg)</th><th>最大值 (Max)</th></tr></thead>
            <tbody>${ie}</tbody>
          </table>
        </div>
      </div>
    `};if(t==="shared")return s(e,"单图叠合对比（Shared）");const r=new Map;for(const i of e){const d=r.get(i.unit)??[];d.push(i),r.set(i.unit,d)}return Array.from(r.entries()).map(([i,d])=>s(d,`按单位分组泳道（${i}）`)).join("")}function oc(e){const t=[["时段",`数值 (${e.unit})`,`基线 (${e.unit})`].map(va).join(","),...e.series.map(r=>[r.label,r.value,r.baseline].map(va).join(","))],a=new Blob([`\uFEFF${t.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),o=URL.createObjectURL(a),s=document.createElement("a");s.href=o,s.download=`pacom-${e.category}-${e.range}.csv`,s.click(),URL.revokeObjectURL(o)}function sc(e){const t=["00:00","03:00","06:00","09:00","12:00","15:00","18:00","21:00"],a=["时间",...e.map(d=>`${d.deviceName}｜${d.label}(${d.unit})`)].map(va).join(","),o=t.map((d,v)=>[d,...e.map(m=>m.points[v]??"No Data")].map(va).join(",")),s=new Blob([`\uFEFF${[a,...o].join(`
`)}`],{type:"text/csv;charset=utf-8;"}),r=URL.createObjectURL(s),i=document.createElement("a");i.href=r,i.download="pacom-timeseries-export.csv",i.click(),URL.revokeObjectURL(r)}async function ic(e,t,a){const o=new URLSearchParams(window.location.hash.split("?")[1]??""),s=o.get("tab"),r=o.get("cat"),i=o.get("device"),d=o.get("points"),v=o.get("mode"),m=o.get("interval");let c=s==="timeseries"?"timeseries":r&&No.some(We=>We.id===r)?r:"energy",p="7d",w="2026-11-16",b="2026-11-23";const k=await t.getSpatialTree(),$=Oa(k,a.scope),g=!!a.scope.allowedZoneIds?.length||a.role==="operator"||a.role==="space_user",f=t.mode!=="demo";function S(We){if($.projects.length===0)return{scope:{level:"all-projects"},scopeId:"",scopeLabel:"暂无授权空间",floorIds:[]};if(We.level==="all-projects")return{scope:We,scopeId:"",scopeLabel:"全部项目",floorIds:$.floors.map(T=>T.id)};const ze=$.floors[0],Oe=ze?$.buildings.find(T=>T.id===ze.buildingId):$.buildings[0],R=Oe?$.projects.find(T=>T.id===Oe.projectId):$.projects[0],V=()=>ze&&Oe&&R?{scope:{level:"floor",projectId:R.id,buildingId:Oe.id,floorId:ze.id},scopeId:ze.id,scopeLabel:`${R.name} / ${Oe.name} / ${ze.name}`,floorIds:[ze.id]}:Oe&&R?{scope:{level:"building",projectId:R.id,buildingId:Oe.id},scopeId:g?"":Oe.id,scopeLabel:`${R.name} / ${Oe.name}`,floorIds:[]}:{scope:{level:"project",projectId:R.id},scopeId:g?"":R.id,scopeLabel:R.name,floorIds:[]};if(We.level==="floor"){const T=$.floors.find(ye=>ye.id===We.floorId);if(T){const ye=$.buildings.find(M=>M.id===T.buildingId),D=ye?$.projects.find(M=>M.id===ye.projectId):void 0;return{scope:{level:"floor",projectId:D?.id??We.projectId,buildingId:ye?.id??We.buildingId,floorId:T.id},scopeId:T.id,scopeLabel:[D?.name,ye?.name,T.name].filter(Boolean).join(" / "),floorIds:[T.id]}}return V()}if(We.level==="building"){const T=$.buildings.find(ye=>ye.id===We.buildingId);if(T){const ye=$.projects.find(D=>D.id===T.projectId);return{scope:{level:"building",projectId:ye?.id??We.projectId,buildingId:T.id},scopeId:g?"":T.id,scopeLabel:[ye?.name,T.name].filter(Boolean).join(" / "),floorIds:$.floors.filter(D=>D.buildingId===T.id).map(D=>D.id)}}return V()}if(We.level==="project"){const T=$.projects.find(ye=>ye.id===We.projectId);if(T){const ye=new Set($.buildings.filter(D=>D.projectId===T.id).map(D=>D.id));return{scope:{level:"project",projectId:T.id},scopeId:g?"":T.id,scopeLabel:T.name,floorIds:$.floors.filter(D=>ye.has(D.buildingId)).map(D=>D.id)}}return V()}return V()}const L=S(on());let te=L.scope;const pe=Kn();let fe=!1,le=L.scopeId,ie=L.scopeLabel,K=L.floorIds,oe="chart",ue=!f,je="breakdown",ce=!1,me=[],Le=null,G=null,re=0,_=0,q=[],B=!1,U="",Y=[];const ve=new Map;let Ie=[],nt=new Map;const Q=new Set,se=new Set;let Je=[];function Me(We){if(ve.clear(),Ie=[],f){Q.clear(),se.clear(),Je=[];return}Y.forEach(Oe=>{const R=tc(Oe).map(V=>({...V,colorIdx:Us(V.id)}));ve.set(Oe.id,R),Ie.push(...R)}),Q.clear(),se.clear();const ze=[];if(We&&d?d.split(",").forEach(Oe=>{Ie.some(R=>R.id===Oe)&&ze.push(Oe)}):We&&i&&ve.has(i)&&(ve.get(i)??[]).slice(0,2).forEach(Oe=>ze.push(Oe.id)),!ze.length){const Oe=Y.find(T=>T.category==="hvac"),R=Y.find(T=>T.category==="sensor"),V=Y.find(T=>T.category==="lighting");Oe&&(ve.get(Oe.id)??[]).slice(0,2).forEach(T=>ze.push(T.id)),R&&(ve.get(R.id)??[]).slice(0,1).forEach(T=>ze.push(T.id)),V&&(ve.get(V.id)??[]).slice(0,1).forEach(T=>ze.push(T.id)),ze.length||Ie.slice(0,3).forEach(T=>ze.push(T.id))}ze.forEach(Oe=>Q.add(Oe)),Y.filter((Oe,R)=>R<2||(ve.get(Oe.id)??[]).some(V=>Q.has(V.id))).forEach(Oe=>se.add(Oe.id)),Je=[{id:"fav-hvac",name:"空调温控与 CO₂ 联动对照",pointIds:Ie.filter(Oe=>Oe.pointKey==="temp"||Oe.pointKey==="setpoint"||Oe.pointKey==="co2").slice(0,4).map(Oe=>Oe.id),mode:"grouped",interval:"1h"},{id:"fav-light",name:"照明回路亮度与功率对比",pointIds:Ie.filter(Oe=>Oe.pointKey==="dimming"||Oe.pointKey==="power").slice(0,4).map(Oe=>Oe.id),mode:"grouped",interval:"15m"}]}async function X(We){if(f)return;const ze=++_,Oe=[...K];We||(Y=[],Me(!1));const R=await Promise.allSettled(Oe.map(async V=>ka(await t.getFloorDevices(V),V,a.scope)));ze===_&&(q=Oe.filter((V,T)=>R[T]?.status==="rejected"),Y=R.flatMap(V=>V.status==="fulfilled"?V.value:[]),Me(We),!We&&c==="timeseries"&&Ge())}await X(!0);let z=v==="shared"||v==="grouped"?v:"grouped",ge=m==="15m"||m==="1h"||m==="1d"?m:"1h",Pe=!1,ne="";function ke(){return p==="custom"&&!f?"30d":p==="custom"?"7d":p}async function we(){const We=++re,ze=le,Oe=ie,R=c==="timeseries"?"energy":c,V=ke();if(!ze){Le=null,G=null,me=[],U="";const T=new Set(K),ye=g?$.floors.filter(M=>T.has(M.id)).map(M=>{const ae=$.buildings.find(qe=>qe.id===M.buildingId),Ue=$.projects.find(qe=>qe.id===ae.projectId);return{id:M.id,label:[Ue.name,ae.name,M.name].join(" / "),key:ca({level:"floor",projectId:Ue.id,buildingId:ae.id,floorId:M.id})}}):$.projects.map(M=>({id:M.id,label:M.name,key:ca({level:"project",projectId:M.id})}));if(B=ye.length>0&&c!=="timeseries",Ge(),!B)return;const D=await Promise.all(ye.map(async M=>{try{const ae=await t.getAnalysisReport(R,V,M.id);if(ae.scopeId!==M.id||ae.category!==R||ae.range!==V)throw Error("返回的报表范围不符");const Ue=ae.kpis[0];return{...M,value:Ue?[Ue.label,Ue.value,Ue.unit].filter(Boolean).join(" "):"暂无指标"}}catch(ae){return{...M,value:ga(ae).status==="forbidden"?"无权查看报表":"报表读取失败"}}}));if(We!==re)return;me=D,B=!1,Ge();return}B=!0,U="",Ge();try{const T=await t.getAnalysisReport(R,V,ze);if(We!==re)return;if(T?.scopeId!==ze||T.category!==R||T.range!==V)throw new Error("报表范围、分类或期间与当前选择不一致，请重新加载。");Le=T,G={scopeId:ze,scopeLabel:Oe,category:R,range:V},B=!1,Ge()}catch(T){if(We!==re)return;Le=null,G=null,B=!1,U=T instanceof Error?T.message:String(T),Ge()}}function Ge(){if(fe&&pe.deferWhileComposing(Ge))return;if(!$.projects.length){La(e,"analysis",{scrollContext:[c,ca(te)],body:`
          <div class="pacom-workspace-tools">
            ${pe.render({placement:"content",tree:$,session:a,scope:te,isOpen:fe})}
          </div>

          <div class="pacom-content-page">
            <div class="pacom-card">
              <div class="pacom-empty-state">
                <strong>当前无可分析空间</strong>
                <span>您的账号暂未分配可查看的项目或楼层范围，请联系管理员授权。</span>
              </div>
            </div>
          </div>
      `});return}const We=c==="timeseries",ze=c==="timeseries"?"energy":c,Oe=ke(),R=!!(!B&&!U&&Le&&G&&G.scopeId===le&&G.category===ze&&G.range===Oe),V=No.find(y=>y.id===ze)??No[0],T=R?Le:null,ye=te.level==="floor"?te.floorId:null,D=ye?$.floors.find(y=>y.id===ye):$.floors.find(y=>K.includes(y.id)&&!!y.plan?.imageUrl),M=T?T.zoneBreakdown.filter(y=>y.status==="warning"):[],ae=Yr[ze],Ue=T?Math.max(...T.zoneBreakdown.map(y=>y.value),1):1,qe=Ie.filter(y=>Q.has(y.id));nt=Jr(qe.map(y=>y.id),nt);for(const y of Ie)y.colorIdx=nt.get(y.id)??Us(y.id);const at=We?!q.length&&!f&&!B&&qe.length>0:R;La(e,"analysis",{scrollContext:[c,ca(te)],body:`
          <div class="pacom-workspace-tools">
            ${pe.render({placement:"content",tree:$,session:a,scope:te,isOpen:fe})}
            <div class="pacom-workspace-actions">
              <select class="pacom-select" name="analysisRange" data-range-select aria-label="选择时间范围" style="height:32px; width:108px;">
                <option value="today" ${p==="today"?"selected":""}>今日</option>
                <option value="7d" ${p==="7d"?"selected":""}>近 7 天</option>
                <option value="30d" ${p==="30d"?"selected":""}>近 30 天</option>
                ${f?"":`<option value="custom" ${p==="custom"?"selected":""}>自定义范围</option>`}
              </select>
              <button class="pacom-btn" data-export-csv="1" ${at?"":"disabled"}>导出 CSV</button>
              ${!We&&le?`<button class="pacom-btn ${ce?"pacom-btn--primary":""}" data-toggle-canvas="1">${ce?"关闭对照":"空间对照"}</button>`:""}
            </div>
          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="分析维度">
            ${No.map(y=>`<button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${c===y.id}" data-cat="${y.id}">${y.label}</button>`).join("")}
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${c==="timeseries"}" data-cat="timeseries">多点时序</button>
          </nav>
          ${p==="custom"?`
              <div class="pacom-header-toolbar" style="justify-content:flex-end;">
                <div style="display:inline-flex; align-items:center; gap:8px; font-size:12px;">
                  <span class="pacom-row-sub">自定义统计区间（最长支持 371 天）：</span>
                  <input class="pacom-input" name="customStart" type="date" style="width:136px; height:28px;" value="${n(w)}" data-custom-start />
                  <span class="pacom-row-sub">至</span>
                  <input class="pacom-input" name="customEnd" type="date" style="width:136px; height:28px;" value="${n(b)}" data-custom-end />
                </div>
              </div>`:""}


        ${!le&&!We?`<section class="pacom-settings-card pacom-project-directory" aria-label="${g?"分楼层分析":"分项目分析"}"><h3 class="pacom-section-title">${g?"授权楼层":"项目"} · ${V?.label??ze}</h3>
                ${B?'<p role="status">正在读取各范围的报表…</p>':me.map(y=>`<button type="button" class="pacom-project-directory-row" data-global-space-pick="${n(y.key)}">
                <strong>${n(y.label)}</strong><span>${n(y.value)} ${Ae("chevron-right",16)}</span></button>`).join("")||"<p>暂无可分析的楼层</p>"}
              </section>`:We?f?`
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
                    <span class="pacom-row-sub">已选 ${qe.length} 个测点</span>
                  </div>
                  <div style="display:flex; flex-direction:column; gap:4px;">
                    <span class="pacom-row-sub">常用收藏视图</span>
                    ${Je.map(y=>`<button type="button" class="pacom-btn" style="height:28px; justify-content:flex-start; font-size:12px;" data-load-fav="${n(y.id)}">${Ae("star",14)}<span style="overflow:hidden;text-overflow:ellipsis;">${n(y.name)}</span></button>`).join("")}
                    <button type="button" class="pacom-btn pacom-btn--ghost" style="height:26px; font-size:12px;" data-save-fav="1">+ 保存当前为收藏</button>
                  </div>
                </div>
                <div class="pacom-list">
                  ${Y.map(y=>{const I=ve.get(y.id)??[],ee=se.has(y.id),Z=I.filter(de=>Q.has(de.id)).length;return`
                        <div style="display:flex; flex-direction:column; gap:2px;">
                          <button type="button" class="pacom-row" data-ts-expand="${n(y.id)}" style="cursor:pointer; justify-content:space-between;" title="${n(y.name)}">
                            <div style="display:flex; align-items:center; gap:6px; min-width:0; flex:1;">
                              <span style="display:inline-flex; transition:transform 140ms ease; transform:rotate(${ee?"0deg":"-90deg"}); opacity:0.65;">${Kr}</span>
                              <div style="min-width:0; flex:1; text-align:left;">
                                <div class="pacom-row-title" style="font-size:13px;">${n(y.name)}</div>
                                <div class="pacom-row-sub">${I.length} 个测点 ｜ ${y.connectivity==="online"?"在线":"离线"}</div>
                              </div>
                            </div>
                            ${Z>0?`<span class="pacom-badge pacom-badge--accent">${Z}</span>`:""}
                          </button>
                          ${ee?`<div style="display:flex; flex-direction:column; gap:2px; padding-left:20px; padding-bottom:4px;">
                                  ${I.map(de=>{const Be=Q.has(de.id);return`
                                        <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding:5px 8px; border-radius:var(--pacom-control-radius); cursor:pointer; font-size:12px; background:${Be?"var(--pacom-surface-recessed)":"transparent"};">
                                          <span style="display:inline-flex; align-items:center; gap:6px;">
                                            <input type="checkbox" name="tsPoint-${n(de.id)}" data-ts-point="${n(de.id)}" ${Be?"checked":""} />
                                            ${Ns(de.colorIdx)}
                                            <span style="color:var(--pacom-text-primary);">${n(de.label)}</span>
                                          </span>
                                          <span class="pacom-row-sub">${n(de.unit)}</span>
                                        </label>`}).join("")}
                                </div>`:""}
                        </div>`}).join("")}
                </div>
              </aside>
              <div class="pacom-subnav-main">
                ${ne?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${n(ne)}</span></div>`:""}
                <div class="pacom-section-head">
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    <h2 class="pacom-section-title">多测点实时遥测对比（Time Series）</h2>
                    <span class="pacom-row-sub" style="display:inline-flex; align-items:center; gap:6px;">${Ae("clock",12)} 排程(S) ｜ ${Ae("triangle-alert",12)} 告警(!) ｜ 虚线为断流/上周同期</span>
                  </div>
                  <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                    <label style="display:inline-flex; align-items:center; gap:6px; font-size:12px; color:var(--pacom-text-secondary); cursor:pointer;">
                      <span>对比上周同期</span>
                      <button type="button" class="pacom-switch" role="switch" aria-checked="${Pe}" data-ts-compare="1" aria-label="叠加对比上周同期曲线">
                        <span class="pacom-switch-thumb"></span>
                      </button>
                    </label>
                    <select class="pacom-select" name="tsInterval" data-ts-interval aria-label="采样粒度" style="height:28px; font-size:12px;">
                      <option value="15m" ${ge==="15m"?"selected":""}>15 分钟</option>
                      <option value="1h" ${ge==="1h"?"selected":""}>1 小时</option>
                      <option value="1d" ${ge==="1d"?"selected":""}>1 天</option>
                    </select>
                    <div class="pacom-tabs" role="group" aria-label="时序单位分组">
                      <button class="pacom-tab" aria-pressed="${z==="grouped"}" data-ts-mode="grouped">按单位分组</button>
                      <button class="pacom-tab" aria-pressed="${z==="shared"}" data-ts-mode="shared">单图叠合</button>
                    </div>
                    <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-ts-share="1">复制分享链接</button>
                  </div>
                </div>
                ${nc(qe,z,Pe)}
              </div>
            </div>`:U?`
              <div class="pacom-content-page">
                <div class="pacom-alert-banner">分析报表加载失败：${n(U)}</div>
              </div>`:T?`
            <div class="pacom-content-page">
              <div class="pacom-kpi-strip" role="region" aria-label="核心统计指标">
                ${T.kpis.map(y=>{const I=Qr(y.value,y.unit);return`
                      <div class="pacom-kpi-cell" title="${n(I.title)}">
                        <span class="pacom-kpi-label">${n(y.label)}</span>
                        <div class="pacom-kpi-value">
                          <span>${n(I.value)}</span>
                          ${I.unit?`<span class="pacom-kpi-unit">${n(I.unit)}</span>`:""}
                        </div>
                        <span class="pacom-kpi-delta">${n(y.delta??"")}</span>
                      </div>`}).join("")}
              </div>

              <section class="pacom-section">
                <div class="pacom-section-head">
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    <h2 class="pacom-section-title">${n(V?.label??"趋势")}趋势（${n(T.unit)}）</h2>
                    ${f?"":'<span class="pacom-badge pacom-badge--online">数据完整度 99.4%</span>'}
                    <span class="pacom-row-sub">口径：${n(ie)} ｜ 更新于 ${n(T.updatedAt.slice(5,16).replace("T"," "))}</span>
                  </div>
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    ${f?"":`<label style="display:inline-flex; align-items:center; gap:6px; font-size:12px; color:var(--pacom-text-secondary); cursor:pointer;">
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
                      ${M.length>0?`关注：${M.map(y=>n(y.zoneName)).join("、")} 指标偏高，建议前往场景优化启停时段。`:f?"":`${n(V?.desc??"空间运行洞察")} ｜ ${n(ae.summary)}`}
                    </span>
                    <button class="pacom-btn pacom-btn--ghost" style="height:26px; padding:0 8px; font-size:12px;" data-go-strategy="1">去场景优化 →</button>
                  </div>
                  ${oe==="chart"?T.series.length?ec(T,ue&&!f):"<p>当前期间暂无趋势记录</p>":`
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
                            ${T.series.map(y=>{const I=typeof y.baseline=="number"&&y.value>y.baseline*1.08;return`
                                  <tr>
                                    <td><strong>${n(y.label)}</strong></td>
                                    <td>${y.value.toLocaleString("en-US")}</td>
                                    <td>${y.baseline!==void 0?y.baseline.toLocaleString("en-US"):"-"}</td>
                                    <td><span class="pacom-badge ${y.baseline===void 0?"pacom-badge--neutral":I?"pacom-badge--warning":"pacom-badge--online"}">${y.baseline===void 0?"无基线":I?"超基线":"正常"}</span></td>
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
                          ${T.zoneBreakdown.map(y=>{const I=Math.max(0,Math.round(y.value/Ue*100));return`
                                <tr>
                                  <td style="font-weight:500;">${n(y.zoneName.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</td>
                                  <td style="width:140px;">
                                    <div style="height:6px; border-radius:999px; background:var(--pacom-surface-recessed); overflow:hidden;">
                                      <div style="width:${I}%; height:100%; border-radius:999px; background:${y.status==="warning"?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"};"></div>
                                    </div>
                                  </td>
                                  <td><strong>${y.value.toLocaleString("en-US")}</strong> <span class="pacom-row-sub">${n(y.unit)}</span></td>
                                  <td>
                                    <span class="pacom-badge ${y.status==="warning"?"pacom-badge--warning":"pacom-badge--online"}">
                                      ${y.status==="warning"?"偏高关注":"正常"}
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
                    <h2 class="pacom-section-title">${ce?`${n(D?.name??"当前范围")} 空间对照预览`:f?"报表范围":ze==="energy"&&je==="load"?"峰谷负荷分布（Load Profile）":ae.title}</h2>
                    ${!f&&!ce&&ze==="energy"?`
                        <div class="pacom-tabs" role="group" aria-label="能源分项与负荷">
                          <button class="pacom-tab" aria-pressed="${je==="breakdown"}" data-energy-right="breakdown">分项构成</button>
                          <button class="pacom-tab" aria-pressed="${je==="load"}" data-energy-right="load">峰谷负荷</button>
                        </div>`:`<span class="pacom-row-sub">${ce?"与首页状态独立":f?"":"当前周期结构占比"}</span>`}
                  </div>
                  <div class="pacom-card" style="flex:1; justify-content:center; gap:14px;">
                    ${ce?D?.plan?.imageUrl?`<img class="pacom-plan-img" src="${n(D.plan.imageUrl)}" alt="${n(D.name)} 平面图预览" style="max-height:240px; margin:0 auto;" />`:'<div class="pacom-empty-state"><strong>当前范围暂无平面图</strong><span>该楼层尚未上传平面图或当前选择为汇总范围。</span></div>':f?`<strong>${n(ie)}</strong><span class="pacom-row-sub">已返回 ${T.series.length} 个统计时段、${T.zoneBreakdown.length} 个功能区。分项节能与舒适带数据尚未接入。</span>`:`
                        ${ze==="environment"?`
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
                        ${(ze==="energy"&&je==="load"?Xr:ae.items).map(y=>`
                            <div style="display:flex; flex-direction:column; gap:6px;">
                              <div style="display:flex; justify-content:space-between; align-items:center; font-size:13px;">
                                <span style="font-weight:500; color:var(--pacom-text-primary);">${y.name}</span>
                                <span class="pacom-row-sub">${y.detail} ｜ <strong style="color:var(--pacom-text-primary);">${y.pct}%</strong></span>
                              </div>
                              <div style="height:7px; border-radius:999px; background:var(--pacom-surface-recessed); overflow:hidden;">
                                <div style="width:${Math.min(100,y.pct)}%; height:100%; border-radius:999px; background:${y.color};"></div>
                              </div>
                            </div>`).join("")}`}
                  </div>
                </section>
              </div>
            </div>`:`
                <div class="pacom-content-page">
                  <div class="pacom-card">
                    <div class="pacom-empty-state">
                      <strong>正在加载 ${n(ie)} 的分析报表…</strong>
                      <span>数据加载完成前已暂停图表与导出操作，避免跨范围错配。</span>
                    </div>
                  </div>
                </div>`}
    `}),pe.bind(e,{onToggle:()=>{fe=!fe,Ge(),fe&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{fe=!1},onPick:y=>{const I=S(y);te=I.scope,le=I.scopeId,ie=I.scopeLabel,K=I.floorIds,fe=!1,G=null,X(!1),we()}}),e.querySelector("[data-retry-points]")?.addEventListener("click",()=>{X(!1)}),e.querySelectorAll("[data-cat]").forEach(y=>{y.addEventListener("click",()=>{c=y.dataset.cat??"energy",ne="",c==="timeseries"?Ge():we()})}),e.querySelector("[data-range-select]")?.addEventListener("change",y=>{p=y.currentTarget.value??"7d",we()}),e.querySelector("[data-custom-start]")?.addEventListener("change",y=>{w=y.currentTarget.value}),e.querySelector("[data-custom-end]")?.addEventListener("change",y=>{b=y.currentTarget.value}),e.querySelectorAll("[data-chart-mode]").forEach(y=>{y.addEventListener("click",()=>{oe=y.dataset.chartMode??"chart",Ge()})}),e.querySelector("[data-toggle-events]")?.addEventListener("click",()=>{ue=!ue,Ge()}),e.querySelectorAll("[data-energy-right]").forEach(y=>{y.addEventListener("click",()=>{je=y.dataset.energyRight??"breakdown",Ge()})}),e.querySelector("[data-export-csv]")?.addEventListener("click",()=>{We?at&&sc(qe):R&&T&&oc(T)}),e.querySelector("[data-toggle-canvas]")?.addEventListener("click",()=>{ce=!ce,Ge()}),e.querySelector("[data-go-strategy]")?.addEventListener("click",()=>{window.location.hash="#scenes"}),e.querySelectorAll("[data-ts-expand]").forEach(y=>{y.addEventListener("click",()=>{const I=y.dataset.tsExpand;I&&(se.has(I)?se.delete(I):se.add(I),Ge())})}),e.querySelectorAll("[data-ts-point]").forEach(y=>{y.addEventListener("change",()=>{const I=y.dataset.tsPoint;I&&(y.checked?Q.add(I):Q.delete(I),ne="",Ge())})}),e.querySelectorAll("[data-ts-mode]").forEach(y=>{y.addEventListener("click",()=>{z=y.dataset.tsMode??"grouped",Ge()})}),e.querySelector("[data-ts-interval]")?.addEventListener("change",y=>{ge=y.currentTarget.value??"1h",Ge()}),e.querySelector("[data-ts-compare]")?.addEventListener("click",()=>{Pe=!Pe,Ge()}),e.querySelector("[data-ts-share]")?.addEventListener("click",()=>{const I=`#analysis?tab=timeseries&points=${encodeURIComponent(Array.from(Q).join(","))}&mode=${z}&interval=${ge}`,ee=`${window.location.origin}${window.location.pathname}${I}`;navigator.clipboard?.writeText&&navigator.clipboard.writeText(ee).catch(()=>{}),window.history.replaceState(null,"",I),ne=`已复制分享链接（含 ${Q.size} 个测点、${z==="grouped"?"按单位分组":"单图叠合"}、${ge} 粒度）。`,Ge()}),e.querySelectorAll("[data-load-fav]").forEach(y=>{y.addEventListener("click",()=>{const I=Je.find(ee=>ee.id===y.dataset.loadFav);I&&(Q.clear(),I.pointIds.forEach(ee=>{Q.add(ee);const Z=ee.split(":")[0];Z&&se.add(Z)}),z=I.mode,ge=I.interval,ne=`已加载收藏视图「${I.name}」。`,Ge())})}),e.querySelector("[data-save-fav]")?.addEventListener("click",()=>{if(Q.size===0)return;const y=`自定义对比 #${Je.length+1}（${Q.size} 测点）`;Je.push({id:`fav-${Date.now()}`,name:y,pointIds:Array.from(Q),mode:z,interval:ge}),ne=`已保存当前时序配置为「${y}」。`,Ge()})}await we()}function Vs(e,t,a,o,s=!0,r=!0){return`<div><span class="reg-label" id="reg-image-label">${e==="project"?"项目图片":"楼宇图片"}</span><div class="reg-drop${a?" reg-has-image":""}" role="group" aria-labelledby="reg-image-label" data-reg-drop>
          <div data-object-preview><img alt="${e==="project"?"项目封面预览":"楼宇外观预览"}" ${a?`src="${n(a)}"`:"hidden"}></div>
          <div class="reg-drop-copy"><span data-image-caption>${n(o||"支持 JPG、PNG、WebP")}</span><span role="status" data-image-status></span></div>
          <label class="pacom-btn reg-upload">${Ae("upload",16)}<span data-upload-caption>${a?"更换图片":"上传图片"}</span>
          <input type="file" name="${t}" class="dep-file-input" accept="image/jpeg,image/png,image/webp" data-object-image="${e}" ${s?"":"disabled"} aria-label="${a?"更换图片":"上传图片"}"></label>
          <button type="button" class="reg-text-action" data-remove-photo ${r&&a?"":"hidden"}>${e==="project"?"移除图片":"撤销选图"}</button></div></div>`}function Ll(e,t,a){const o=e.querySelector("[data-object-image]"),s=e.querySelector("[data-reg-drop]"),r=e.querySelector("[data-image-status]");o.oncancel=()=>o.focus({preventScroll:!0}),o.onchange=()=>{const v=o.files?.[0];o.value="",o.focus({preventScroll:!0}),a(v)},s.onclick=v=>{!t()&&!v.target.closest("label,button,input")&&o.click()};let i=0;const d=()=>{i=0,s.classList.remove("reg-drag-over"),r.textContent=""};s.ondragenter=v=>{!v.dataTransfer?.types.includes("Files")||t()||(v.preventDefault(),++i,s.classList.add("reg-drag-over"),r.textContent="松开即可添加图片")},s.ondragover=v=>{v.dataTransfer?.types.includes("Files")&&(v.preventDefault(),v.dataTransfer.dropEffect=t()?"none":"copy")},s.ondragleave=()=>{--i<=0&&d()},s.ondrop=v=>{v.preventDefault(),d(),t()||a(v.dataTransfer?.files[0])}}function Cl(e,t){const a=e.querySelector(".dep-modal-body");function o(){e.classList.toggle("reg-hidden-above",a.scrollTop>1),e.classList.toggle("reg-hidden-below",a.scrollHeight-a.clientHeight-a.scrollTop>1)}const s=new ResizeObserver(o);s.observe(a),s.observe(e.querySelector(".reg-fields")),a.addEventListener("scroll",o,{passive:!0,signal:t}),o(),t.addEventListener("abort",()=>s.disconnect(),{once:!0})}const ql={GCJ02:"GCJ-02",WGS84:"WGS 84",CGCS2000:"CGCS2000"};function Yn(e){return!!e&&Object.hasOwn(ql,e)}function So(e){return Yn(e)?ql[e]:e?"待核对":"未记录"}function Io(e){return!!e&&Number.isFinite(e.lng)&&Math.abs(e.lng)<=180&&Number.isFinite(e.lat)&&Math.abs(e.lat)<=90}function Ai(e){return Io(e)?`经度 ${e.lng.toFixed(6)}°，纬度 ${e.lat.toFixed(6)}°`:null}function ms(e,t){return!e||!t?!e&&!t:e.lng===t.lng&&e.lat===t.lat&&e.crs===t.crs}function Xo(e){return{lng:String(e?.lng??""),lat:String(e?.lat??""),crs:e?.crs??"",confirmed:!1,open:!1}}function Hs(e,t){if(e.badInput)return{changed:!0,valid:!1,point:null};if(e.lng===String(t?.lng??"")&&e.lat===String(t?.lat??"")&&e.crs===(t?.crs??""))return{changed:!1,valid:!0,point:t??null};if(!e.lng.trim()&&!e.lat.trim())return{changed:!!t,valid:!0,point:null};if(!e.lng.trim()||!e.lat.trim()||!Yn(e.crs))return{changed:!0,valid:!1,point:null};const a={lng:Number(e.lng),lat:Number(e.lat),crs:e.crs};return{changed:!ms(a,t),valid:Io(a),point:a}}function lc(){return`<div class="reg-address-control"><input id="reg-address" class="pacom-input" name="pAddr" type="text" role="combobox" aria-autocomplete="list"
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
    <div class="reg-position" hidden><span data-position-text></span><button type="button" data-map-address-only>仅保留地址</button></div>`}const Sn=e=>Math.log(Math.tan(Math.PI/4+e*Math.PI/360)),rc=e=>(2*Math.atan(Math.exp(e))-Math.PI/2)*180/Math.PI;function ro(e,t){const a=e.bounds;return{lng:a.west+t.x*(a.east-a.west),lat:rc(Sn(a.north)+t.y*(Sn(a.south)-Sn(a.north))),crs:e.crs}}function bo(e,t){const a=e.bounds;return{x:(t.lng-a.west)/(a.east-a.west),y:(Sn(t.lat)-Sn(a.north))/(Sn(a.south)-Sn(a.north))}}function Ra(e,t){if(!e||!xo(t)||t.crs!==e.crs)return!1;const{west:a,east:o,south:s,north:r}=e.bounds;return t.lng>=a&&t.lng<=o&&t.lat>=s&&t.lat<=r}function xo(e){return!!e&&Number.isFinite(e.lng)&&Math.abs(e.lng)<=180&&Number.isFinite(e.lat)&&Math.abs(e.lat)<85.1&&Yn(e.crs)}function ei(e){const t=e.bounds;if(!xo({lng:t.west,lat:t.north,crs:e.crs})||!xo({lng:t.east,lat:t.south,crs:e.crs})||t.west>=t.east||t.south>=t.north)throw Error("底图范围无效");const a=new URL(e.imageUrl,document.baseURI);if(a.origin!==location.origin||!/^https?:$/.test(a.protocol))throw Error("底图地址无效");return a.href}function ti(e,t){const a=document.createElement("a");a.textContent=t.attribution,/^https:\/\//.test(t.attributionUrl)&&(a.href=t.attributionUrl,a.target="_blank",a.rel="noopener noreferrer"),e.replaceChildren(...t.extentLabel?[t.extentLabel+" · "]:[],a),e.hidden=!1}function cc(e,t,a){const o=t.location,s=e.querySelector("img"),r=e.querySelector("figure"),i=e.querySelector("[role=status]"),d=r.querySelector(".reg-map-pin");let v;const m=async()=>{if(v?.abort(),!e.open||!r.hidden||!o?.confirmed)return;const c=v=new AbortController;i.textContent="正在读取地图…";try{const p=await a.frame({city:t.city,province:t.province,center:o},c.signal);if(c.signal.aborted)return;const w=ei(p);if(!Ra(p,o)){i.textContent=o.crs!==p.crs?"此底图与已保存位置的坐标系不同，暂时无法显示落点。":"已保存的位置超出此底图覆盖范围。";return}if(s.src=w,await s.decode(),c.signal.aborted)return;const b=bo(p,o);d.style.left=b.x*100+"%",d.style.top=b.y*100+"%",ti(r.querySelector("figcaption"),p),r.hidden=!1,i.textContent=""}catch{c.signal.aborted||(i.textContent="地图暂时无法加载，重新展开可重试。")}};return e.addEventListener("toggle",m),()=>{v?.abort(),e.removeEventListener("toggle",m)}}function dc(e,t,a,o,s,r,i,d){const v=ne=>e.querySelector(ne),m=v("[name=pAddr]"),c=v("#reg-places"),p=v("#reg-map"),w=v("[data-map-canvas]"),b=v("[data-map-image]"),k=v(".reg-map-pin"),$=v("[data-map-attribution]"),g=v("[data-map-toggle]"),f=v("[data-map-status]"),S=v("[data-search-status]");let L=!1;const te=()=>d?d.preview():t.location;let pe,fe=!1,le=[],ie=-1,K,oe,ue,je,ce={x:.5,y:.5},me=1,Le=0,G=0,re=1,_=1;const q=(ne,ke,we)=>Math.max(ke,Math.min(we,ne)),B=ne=>{S.textContent=ne,S.hidden=!ne};function U(){clearTimeout(K),oe?.abort(),le=[],ie=-1,c.hidden=!0,m.setAttribute("aria-expanded","false"),m.removeAttribute("aria-activedescendant"),B("")}function Y(){if(!fe||!pe||!t.open||!w.clientWidth||!b.naturalWidth)return;const ne=w.clientWidth,ke=w.clientHeight,we=Math.max(ne/b.naturalWidth,ke/b.naturalHeight)*me;re=b.naturalWidth*we,_=b.naturalHeight*we,Le=q(ne/2-ce.x*re,ne-re,0),G=q(ke/2-ce.y*_,ke-_,0),ce={x:(ne/2-Le)/re,y:(ke/2-G)/_},Object.assign(b.style,{width:re+"px",height:_+"px",left:Le+"px",top:G+"px"});const Ge=t.pending??te();if(k.hidden=!Ra(pe,Ge),Ge&&!k.hidden){const We=bo(pe,Ge);k.style.left=Le+We.x*re+"px",k.style.top=G+We.y*_+"px"}}function ve(){p.hidden=!t.open,g.setAttribute("aria-expanded",String(t.open)),v("[data-map-confirm]").disabled=!fe||!Ra(pe,t.pending),v("[data-map-use-address]").hidden=!t.nearby||!Ra(pe,t.pending),t.open&&fe&&t.pending&&!Ra(pe,t.pending)&&(f.textContent="落点未在当前底图内，请重新选点或仅保留地址。"),r()}async function Ie(ne){ue?.abort(),je?.abort();const ke=ue=new AbortController;pe=void 0,fe=!1,b.hidden=!0,k.hidden=!0,$.hidden=!0,f.textContent="正在读取底图…",ve();try{if(!a)throw Error();const we=await a.frame({...o(),center:ne,zoom:t.zoom},ke.signal);if(ke.signal.aborted||i.aborted)return;const Ge=ei(we);if(pe=we,me=1,ce=ne?.crs===we.crs?bo(we,ne):{x:.5,y:.5},b.src=Ge,await b.decode(),ke.signal.aborted||i.aborted)return;fe=!0,b.hidden=!1,ti($,we);const We=te();f.textContent=t.nearby||(t.pending?"请核对落点":We&&We.crs!==we.crs?`当前坐标为 ${So(We.crs)}，此底图为 ${So(we.crs)}。可重新选点。`:"点击地图选择位置"),Y(),ve()}catch{if(ke.signal.aborted||i.aborted)return;f.textContent="此范围的底图暂不可用，可保留手填地址。",ve()}}function nt(ne){t.beforeMap??={fields:s.snapshot(),needsReview:t.needsReview},U(),t.open=!0,ve(),Ie(ne??t.pending??te())}function Q(ne){ue?.abort(),je?.abort(),t.open=!1,ne&&t.beforeMap&&(s.restore(t.beforeMap.fields),t.needsReview=t.beforeMap.needsReview),t.pending=void 0,t.nearby=void 0,t.beforeMap=void 0,ve(),g.focus({preventScroll:!0})}async function se(ne,ke){t.pending=ne,t.source=ke,t.nearby=void 0,f.textContent="落点待确认",Y(),ve(),je?.abort();const we=je=new AbortController;try{const Ge=await a?.reverse(ne,we.signal);if(we.signal.aborted||i.aborted)return;t.nearby=Ge?.address??Ge?.label,fe&&Ra(pe,t.pending)&&(f.textContent=t.nearby?"附近："+t.nearby:"落点待确认"),ve()}catch{!we.signal.aborted&&!i.aborted&&(f.textContent=fe&&Ra(pe,t.pending)?"附近地址暂不可用，可确认当前落点。":"附近地址暂不可用，可保留手填地址。")}}function Je(ne){const ke=le[ne];ke&&(U(),xo(ke.point)&&(t.beforeMap??={fields:s.snapshot(),needsReview:t.needsReview}),s.apply(ke),t.needsReview=!!t.location,t.nearby=void 0,t.pending=void 0,xo(ke.point)?(nt(ke.point),se(ke.point,"search"),w.focus({preventScroll:!0})):(d?.invalidate(),t.open&&Q(!1),ve(),m.focus()))}function Me(){t.beforeMap=void 0,d?.invalidate(),U(),t.needsReview=!!t.location,t.pending=void 0,t.nearby=void 0,je?.abort(),t.open&&(ue?.abort(),t.open=!1),ve()}m.addEventListener("compositionstart",()=>{L=!0,U()}),m.addEventListener("compositionend",()=>{L=!1,X()}),m.addEventListener("input",X);function X(){Me();const ne=m.value.trim();if(L||ne.length<2||!a)return;const ke=oe=new AbortController;K=setTimeout(async()=>{try{const we=await a.search(ne,o(),ke.signal);if(ke.signal.aborted||i.aborted)return;le=we.slice(0,8),c.replaceChildren(),ie=-1,le.forEach((Ge,We)=>{const ze=document.createElement("div");ze.id="reg-place-"+We,ze.dataset.place=String(We),ze.setAttribute("role","option"),ze.setAttribute("aria-selected","false"),ze.textContent=Ge.label,c.append(ze)}),c.hidden=!le.length,m.setAttribute("aria-expanded",String(!!le.length)),B(le.length?"":"未找到候选，可保留手填地址。")}catch{!ke.signal.aborted&&!i.aborted&&B("地址检索暂不可用，可保留手填地址。")}},250)}c.addEventListener("pointerdown",ne=>ne.preventDefault()),c.addEventListener("click",ne=>{const ke=ne.target.closest("[data-place]");ke&&Je(Number(ke.dataset.place))}),m.addEventListener("blur",()=>U()),m.addEventListener("keydown",ne=>{if(L||ne.isComposing||ne.keyCode===229||!le.length)return;if(ne.key==="Enter"&&ie>=0){ne.preventDefault(),Je(ie);return}if(!["ArrowDown","ArrowUp"].includes(ne.key))return;ne.preventDefault(),ie=q(ie+(ne.key==="ArrowDown"?1:-1),0,le.length-1),Array.from(c.children).forEach((we,Ge)=>we.setAttribute("aria-selected",String(Ge===ie)));const ke=c.children[ie];m.setAttribute("aria-activedescendant",ke.id),ke.scrollIntoView({block:"nearest"})}),g.onclick=()=>{t.open?Q(!0):(nt(),w.focus({preventScroll:!0}))},v("[data-map-confirm]").onclick=()=>{if(!fe||!t.pending||!Ra(pe,t.pending))return;const ne=t.pending,ke=t.location;(!ke?.confirmed||!ms(ke,ne))&&(t.location={...ne,confirmed:!0,source:t.source,confirmedAt:new Date().toISOString()}),d?.reset(),t.needsReview=!1,Q(!1)},v("[data-map-cancel]").onclick=()=>Q(!0),v("[data-map-address-only]").onclick=()=>{t.location=void 0,d?.reset(),t.needsReview=!1,Q(!1),m.focus()},v("[data-map-use-address]").onclick=()=>{t.nearby&&(m.value=t.nearby,r())};function z(ne){!pe||!fe||(pe.extentLabel?(me=q(me*2**ne,1,8),Y()):(t.zoom=q(t.zoom+ne,3,18),Ie(ro(pe,ce))))}e.querySelectorAll("[data-map-zoom]").forEach(ne=>ne.onclick=()=>z(Number(ne.dataset.mapZoom)));let ge;w.addEventListener("pointerdown",ne=>{!fe||ne.button!==0||ne.target.closest("button,a")||(w.setPointerCapture(ne.pointerId),ge={id:ne.pointerId,x:ne.clientX,y:ne.clientY,start:{...ce},moved:!1})}),w.addEventListener("pointermove",ne=>{if(!ge||ne.pointerId!==ge.id)return;const ke=ne.clientX-ge.x,we=ne.clientY-ge.y;Math.abs(ke)+Math.abs(we)>4&&(ge.moved=!0),ge.moved&&(ce={x:ge.start.x-ke/re,y:ge.start.y-we/_},Y())}),w.addEventListener("pointercancel",()=>{ge=void 0}),w.addEventListener("pointerup",ne=>{if(!ge||ne.pointerId!==ge.id||!pe||!fe)return;const ke=ge;if(ge=void 0,ke.moved){if(!pe.extentLabel){const Ge={x:ke.start.x-(ne.clientX-ke.x)/re,y:ke.start.y-(ne.clientY-ke.y)/_};Ie(ro(pe,Ge))}return}const we=w.getBoundingClientRect();se(ro(pe,{x:q((ne.clientX-we.left-Le)/re,0,1),y:q((ne.clientY-we.top-G)/_,0,1)}),"map")}),w.addEventListener("keydown",ne=>{if(ne.target!==w||!pe||!fe)return;if(ne.key==="Enter"||ne.key===" "){ne.preventDefault(),t.pending?v("[data-map-confirm]").focus():se(ro(pe,ce),"map");return}const ke=+(ne.key==="ArrowRight")-+(ne.key==="ArrowLeft"),we=+(ne.key==="ArrowDown")-+(ne.key==="ArrowUp");if(ke||we){ne.preventDefault();const Ge=t.pending??te(),We=Ge?.crs===pe.crs?bo(pe,Ge):ce,ze={x:q(We.x+ke*12/re,0,1),y:q(We.y+we*12/_,0,1)};ce=ze,se(ro(pe,ze),"map")}else(ne.key==="+"||ne.key==="-")&&(ne.preventDefault(),z(ne.key==="+"?1:-1))}),e.addEventListener("keydown",ne=>{L||ne.isComposing||ne.keyCode===229||ne.key!=="Escape"||c.hidden&&!t.open||(ne.preventDefault(),ne.stopPropagation(),c.hidden?Q(!0):U())});const Pe=new ResizeObserver(Y);return Pe.observe(w),i.addEventListener("abort",()=>{U(),ue?.abort(),je?.abort(),Pe.disconnect()},{once:!0}),t.open?nt():ve(),{regionChanged:Me}}const pc={cards:"卡片",list:"列表",map:"地图"};function Al(e,t,a,o=""){const s=e==="项目",r=!s&&a==="map"?"cards":a;return`<section class="pacom-project-directory dep-project-directory" data-object-directory="${e}" aria-label="可访问${e}">
    <header><h3 class="pacom-section-title">${e} <span data-dir-count>${t.length}</span></h3>${o}</header>
    <div class="dep-directory-tools"><label class="dep-directory-search">${Ae("search",16)}
      <input class="pacom-input" name="directorySearch" type="search" aria-label="搜索${e}" placeholder="搜索${e}"></label>
      <select class="pacom-select" name="directorySort" aria-label="${e}排序"><option value="default">默认排序</option><option value="name">名称升序</option><option value="reverse">名称降序</option></select>
      <div class="pacom-tabs" role="tablist" aria-label="${e}显示方式">${(s?["cards","list","map"]:["cards","list"]).map(i=>`<button type="button" class="pacom-tab" role="tab" id="dir-${i}" aria-controls="dir-results" aria-selected="${i===r}" tabindex="${i===r?0:-1}" data-directory-mode="${i}">${pc[i]}</button>`).join("")}</div>
    </div><div id="dir-results" role="tabpanel" aria-labelledby="dir-${r}"><div data-directory-map hidden>
      <p class="pacom-row-sub" role="status"></p><figure hidden><img alt="项目位置底图"><div data-directory-pins></div><figcaption class="reg-map-attribution"></figcaption></figure><div data-colocated hidden></div></div>
      <div class="dep-project-grid">${t.map(i=>`<article data-directory-entry="${n(i.id)}" data-name="${n(i.name)}" data-search="${n(i.search)}">${i.html}</article>`).join("")}</div>
      <p class="pacom-row-sub" data-dir-empty hidden>没有匹配的${e}。</p></div></section>`}function uc(e,t,a,o,s){const r=[...e.querySelectorAll("[data-directory-mode]")],i=e.querySelector(".dep-project-grid"),d=e.querySelector("[role=tabpanel]"),v=e.querySelector("[name=directorySearch]"),m=e.querySelector("[name=directorySort]"),c=e.querySelector("[data-directory-map]"),p=c.querySelector("figure"),w=c.querySelector("[role=status]"),b=[...i.querySelectorAll("[data-directory-entry]")],k=new Map(a.map(le=>[le.id,le])),$=new Intl.Collator("zh-CN",{numeric:!0}),g=c.querySelector("[data-colocated]");let f;const S=le=>le.dataset.directoryEntry,L=le=>le.querySelector("[data-global-space-pick],[data-drill-building]"),te=le=>!!le?.location?.confirmed&&Io(le.location)&&Yn(le.location.crs);async function pe(le){if(f?.abort(),g.hidden=!0,g.replaceChildren(),p.hidden=!0,w.textContent="",t.mode!=="map"||!le.length)return;const ie=le.map(ue=>k.get(S(ue))).filter(ue=>te(ue));if(!ie.length||!s){w.textContent=ie.length?"地图服务暂不可用，可从下方目录进入项目。":"当前项目均无已确认的可用位置，可从下方目录进入。";return}const K=ie.find(ue=>ue.id===t.selectedId)??ie[0],oe=f=new AbortController;w.textContent="正在读取地图…";try{const ue=await s.frame({center:K.location,city:K.city,province:K.province},oe.signal);if(oe.signal.aborted)return;const je=new Image;if(je.alt="项目位置底图",je.src=ei(ue),await je.decode(),oe.signal.aborted)return;const ce=c.querySelector("[data-directory-pins]");ce.replaceChildren();const me=new Map;for(const G of ie.filter(re=>Ra(ue,re.location))){const re=[G.location.lng,G.location.lat].join(",");me.set(re,[...me.get(re)??[],G])}let Le=0;for(const G of me.values()){const re=G[0],_=bo(ue,re.location),q=document.createElement("button");q.type="button",q.className="dep-directory-pin",q.textContent=G.length===1?re.name:`${G.length} 个项目`,q.setAttribute("aria-label",G.map(B=>B.name).join("、")),q.style.left=`${_.x*100}%`,q.style.top=`${_.y*100}%`,q.onclick=()=>{const B=le.find(U=>S(U)===re.id);if(B)if(G.length===1)L(B).click();else{const U=document.createElement("span");U.setAttribute("role","heading"),U.setAttribute("aria-level","4"),U.textContent="同一位置的项目",g.replaceChildren(U);for(const Y of G){const ve=document.createElement("button");ve.type="button",ve.className="pacom-btn",ve.textContent=Y.name,ve.onclick=()=>L(le.find(Ie=>S(Ie)===Y.id)).click(),g.append(ve)}g.hidden=!1,g.onkeydown=Y=>{Y.key==="Escape"&&(Y.preventDefault(),g.hidden=!0,q.focus())},g.querySelector("button")?.focus()}},ce.append(q),Le+=G.length}p.querySelector("img").replaceWith(je),ti(p.querySelector("figcaption"),ue),p.hidden=!1,w.textContent=`此图显示 ${Le} / ${le.length} 个项目。`+(Le<le.length?"其余项目可在下方查看，定位仅使用底图支持的已确认坐标。":"")}catch{oe.signal.aborted||(w.textContent="地图读取失败，可重新定位或切换视图重试。")}}function fe(){const le=r.find(je=>je.dataset.directoryMode===t.mode)??r[0];t.mode=le.dataset.directoryMode;for(const je of r)je.setAttribute("aria-selected",String(je===le)),je.tabIndex=je===le?0:-1;Gn(e),d.setAttribute("aria-labelledby",le.id),e.dataset.mode=t.mode;const ie=t.query.trim().toLocaleLowerCase(),K=[...b];t.sort!=="default"&&K.sort((je,ce)=>$.compare(je.dataset.name,ce.dataset.name)*(t.sort==="reverse"?-1:1));const oe=K.filter(je=>je.dataset.search.toLocaleLowerCase().includes(ie)),ue=new Set(oe);for(const je of K)je.hidden=!ue.has(je),je.toggleAttribute("data-directory-current",S(je)===t.selectedId),i.append(je);c.hidden=t.mode!=="map",e.querySelector("[data-dir-count]").textContent=ie?`${oe.length} / ${b.length}`:String(b.length),e.querySelector("[data-dir-empty]").hidden=!!oe.length,pe(oe)}v.value=t.query,m.value=t.sort,v.oninput=()=>{t.query=v.value,o(),fe()},m.onchange=()=>{t.sort=m.value,o(),fe()};for(const le of r)le.onclick=()=>{t.mode=le.dataset.directoryMode,o(),fe()};for(const le of b){const ie=S(le);if(L(le).addEventListener("click",()=>{t.selectedId=ie,t.scrollTop=e.closest("#deployment-content")?.scrollTop,o()},{capture:!0}),s&&te(k.get(ie))){const K=document.createElement("button");K.type="button",K.className="pacom-btn dep-directory-locate",K.textContent="地图定位",K.setAttribute("aria-label",`定位${le.dataset.name}`),K.onclick=()=>{t.selectedId=ie,o(),fe(),c.scrollIntoView({block:"nearest"})},le.append(K)}}return fe(),()=>f?.abort()}const Ml=`<svg class="logo" role="img" aria-label="PACOM" xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 220 50">
  <defs><style>.st0{fill:var(--pacom-brand);}</style></defs>
  <path class="st0" d="M45,17C45,7.61,37.39,0,28,0H0l5,10h23c3.87,0,7,3.13,7,7s-3.13,7-7,7H0v26h10v-16h18c9.39,0,17-7.61,17-17Z"/>
  <polygon class="st0" points="32.25 50 43.66 50 59.75 20.75 75.84 50 87.25 50 59.75 0 32.25 50"/>
  <polygon class="st0" points="208.59 0 192.5 29.25 176.41 0 165 0 192.5 50 210 18.18 210 50 220 50 220 0 208.59 0"/>
  <path class="st0" d="M146.75,0c-13.81,0-25,11.19-25,25s11.19,25,25,25,25-11.19,25-25S160.56,0,146.75,0ZM146.75,40c-8.28,0-15-6.72-15-15s6.72-15,15-15,15,6.72,15,15-6.72,15-15,15Z"/>
  <path class="st0" d="M105.25,40c-8.28,0-15-6.72-15-15s6.72-15,15-15c6.06,0,11.44,2.36,14.81,6.01,1.16-3.28,2.94-6.26,5.19-8.82-5.15-4.45-12.21-7.19-20-7.19-13.81,0-25,11.19-25,25s11.19,25,25,25c7.79,0,14.85-2.74,20-7.19-2.25-2.56-4.03-5.54-5.19-8.82-3.37,3.65-8.75,6.01-14.81,6.01Z"/>
</svg>`,Ja='<svg viewBox="0 0 24 24" aria-hidden="true"><g transform="translate(0 -1.5)"><path d="M2 8a10.6 10.6 0 0 0 20 0"/><path d="m4 15 1.7-2"/><path d="m20 15-1.7-2"/><path d="m9 18 .7-3.2"/><path d="m15 18-.7-3.2"/></g></svg>',Qa='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',mc='<svg class="ic ws-info-icon" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true"><path d="M13 7.5a1 1 0 1 0-2 0 1 1 0 0 0 2 0Z"/><path fill-rule="evenodd" d="M21.75 12a9.75 9.75 0 1 1-19.5 0 9.75 9.75 0 0 1 19.5 0Zm-1.5 0a8.25 8.25 0 1 0-16.5 0 8.25 8.25 0 0 0 16.5 0Zm-9 4.5V11a.75.75 0 0 1 1.5 0v5.5a.75.75 0 0 1-1.5 0Z"/></svg>',Ya='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',uo='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',ho='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',fc='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',vc='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',Mi='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/></svg>',Fi='<svg class="au-sel-caret" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',_i='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',ko=Ae("x",16),Fl=Ae("check",14),gc="北京市:北京市;天津市:天津市;河北省:石家庄市,唐山市,秦皇岛市,邯郸市,邢台市,保定市,张家口市,承德市,沧州市,廊坊市,衡水市;山西省:太原市,大同市,阳泉市,长治市,晋城市,朔州市,晋中市,运城市,忻州市,临汾市,吕梁市;内蒙古自治区:呼和浩特市,包头市,乌海市,赤峰市,通辽市,鄂尔多斯市,呼伦贝尔市,巴彦淖尔市,乌兰察布市,兴安盟,锡林郭勒盟,阿拉善盟;辽宁省:沈阳市,大连市,鞍山市,抚顺市,本溪市,丹东市,锦州市,营口市,阜新市,辽阳市,盘锦市,铁岭市,朝阳市,葫芦岛市;吉林省:长春市,吉林市,四平市,辽源市,通化市,白山市,松原市,白城市,延边朝鲜族自治州;黑龙江省:哈尔滨市,齐齐哈尔市,鸡西市,鹤岗市,双鸭山市,大庆市,伊春市,佳木斯市,七台河市,牡丹江市,黑河市,绥化市,大兴安岭地区;上海市:上海市;江苏省:南京市,无锡市,徐州市,常州市,苏州市,南通市,连云港市,淮安市,盐城市,扬州市,镇江市,泰州市,宿迁市;浙江省:杭州市,宁波市,温州市,嘉兴市,湖州市,绍兴市,金华市,衢州市,舟山市,台州市,丽水市;安徽省:合肥市,芜湖市,蚌埠市,淮南市,马鞍山市,淮北市,铜陵市,安庆市,黄山市,滁州市,阜阳市,宿州市,六安市,亳州市,池州市,宣城市;福建省:福州市,厦门市,莆田市,三明市,泉州市,漳州市,南平市,龙岩市,宁德市;江西省:南昌市,景德镇市,萍乡市,九江市,新余市,鹰潭市,赣州市,吉安市,宜春市,抚州市,上饶市;山东省:济南市,青岛市,淄博市,枣庄市,东营市,烟台市,潍坊市,济宁市,泰安市,威海市,日照市,临沂市,德州市,聊城市,滨州市,菏泽市;河南省:郑州市,开封市,洛阳市,平顶山市,安阳市,鹤壁市,新乡市,焦作市,濮阳市,许昌市,漯河市,三门峡市,南阳市,商丘市,信阳市,周口市,驻马店市,济源市;湖北省:武汉市,黄石市,十堰市,宜昌市,襄阳市,鄂州市,荆门市,孝感市,荆州市,黄冈市,咸宁市,随州市,恩施土家族苗族自治州,仙桃市,潜江市,天门市,神农架林区;湖南省:长沙市,株洲市,湘潭市,衡阳市,邵阳市,岳阳市,常德市,张家界市,益阳市,郴州市,永州市,怀化市,娄底市,湘西土家族苗族自治州;广东省:广州市,韶关市,深圳市,珠海市,汕头市,佛山市,江门市,湛江市,茂名市,肇庆市,惠州市,梅州市,汕尾市,河源市,阳江市,清远市,东莞市,中山市,潮州市,揭阳市,云浮市;广西壮族自治区:南宁市,柳州市,桂林市,梧州市,北海市,防城港市,钦州市,贵港市,玉林市,百色市,贺州市,河池市,来宾市,崇左市;海南省:海口市,三亚市,三沙市,儋州市,五指山市,琼海市,文昌市,万宁市,东方市,定安县,屯昌县,澄迈县,临高县,白沙黎族自治县,昌江黎族自治县,乐东黎族自治县,陵水黎族自治县,保亭黎族苗族自治县,琼中黎族苗族自治县;重庆市:重庆市;四川省:成都市,自贡市,攀枝花市,泸州市,德阳市,绵阳市,广元市,遂宁市,内江市,乐山市,南充市,眉山市,宜宾市,广安市,达州市,雅安市,巴中市,资阳市,阿坝藏族羌族自治州,甘孜藏族自治州,凉山彝族自治州;贵州省:贵阳市,六盘水市,遵义市,安顺市,毕节市,铜仁市,黔西南布依族苗族自治州,黔东南苗族侗族自治州,黔南布依族苗族自治州;云南省:昆明市,曲靖市,玉溪市,保山市,昭通市,丽江市,普洱市,临沧市,楚雄彝族自治州,红河哈尼族彝族自治州,文山壮族苗族自治州,西双版纳傣族自治州,大理白族自治州,德宏傣族景颇族自治州,怒江傈僳族自治州,迪庆藏族自治州;西藏自治区:拉萨市,日喀则市,昌都市,林芝市,山南市,那曲市,阿里地区;陕西省:西安市,铜川市,宝鸡市,咸阳市,渭南市,延安市,汉中市,榆林市,安康市,商洛市;甘肃省:兰州市,嘉峪关市,金昌市,白银市,天水市,武威市,张掖市,平凉市,酒泉市,庆阳市,定西市,陇南市,临夏回族自治州,甘南藏族自治州;青海省:西宁市,海东市,海北藏族自治州,黄南藏族自治州,海南藏族自治州,果洛藏族自治州,玉树藏族自治州,海西蒙古族自治州;宁夏回族自治区:银川市,石嘴山市,吴忠市,固原市,中卫市;新疆维吾尔自治区:乌鲁木齐市,克拉玛依市,吐鲁番市,哈密市,昌吉回族自治州,博尔塔拉蒙古自治州,巴音郭楞蒙古自治州,阿克苏地区,克孜勒苏柯尔克孜自治州,喀什地区,和田地区,伊犁哈萨克自治州,塔城地区,阿勒泰地区,石河子市,阿拉尔市,图木舒克市,五家渠市,北屯市,铁门关市,双河市,可克达拉市,昆玉市,胡杨河市,新星市,白杨市;台湾省:台北市,新北市,桃园市,台中市,台南市,高雄市,基隆市,新竹市,嘉义市,新竹县,苗栗县,彰化县,南投县,云林县,嘉义县,屏东县,宜兰县,花莲县,台东县,澎湖县;香港特别行政区:香港特别行政区;澳门特别行政区:澳门特别行政区",_l=gc.split(";").map(e=>{const[t="",a=""]=e.split(":");return[t,a.split(",")]});function Di(e){return _l.find(([t])=>t===e)?.[1]??[]}const bc=[["+852",8],["+853",8],["+65",8],["+886",9],["+44",10]];function Ea(e){return Array.from(String(e??"")).length}function Rt(e){return String(e||"").replace(/[\uFF01-\uFF5E]/g,t=>String.fromCharCode(t.charCodeAt(0)-65248)).replace(/\u3000/g," ").trim()}function Vn(e){const t=Rt(e);if(t.length>254||/\s/.test(t))return!1;const a=t.split("@");if(a.length!==2)return!1;const[o,s]=a;if(!o||!s||o.length>64||!s.includes("."))return!1;const r=/^[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+(?:\.[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+)*$/u.test(o),i=s.split(".").every(d=>/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(d));return r&&i}function fs(e){const t=Rt(e);if(!t)return"";if(t.includes("@"))return Vn(t)?"email":"bad";const a=t.replace(/[\s\-()]/g,"");if(/^1[3-9]\d{9}$/.test(a))return"cn";if(!/^\+[1-9]\d{7,14}$/.test(a)||a.startsWith("+1")&&!/^\+1\d{10}$/.test(a)||a.startsWith("+86")&&!/^\+861[3-9]\d{9}$/.test(a))return"bad";const o=bc.find(([s])=>a.startsWith(s));return o&&a.length-o[0].length!==o[1]?"bad":"phone"}function Ka(e){const t=Rt(e);if(!t)return"请输入有效的手机号码";const a=fs(t);if(a==="cn"||a==="phone")return"";const o=t.replace(/[\s\-()]/g,"");return/^\d{8,10}$/.test(o)?"非中国大陆号码请包含国家或地区区号，如 +852 9123 4567。":"请输入有效的手机号码"}function Jo(e){const t=Rt(e);if(!t)return"请输入电子邮箱或手机号码";const a=fs(t);if(a==="email"||a==="cn"||a==="phone")return"";if(t.includes("@"))return"请输入有效的电子邮箱";const o=t.replace(/[\s\-()]/g,"");return/^\d{8,10}$/.test(o)?"非中国大陆号码请包含国家或地区区号，如 +852 9123 4567。":"请输入有效的电子邮箱或手机号码"}function Xa(e){const t=Rt(e);if(!t)return"";if(t.includes("@"))return Vn(t)?t.replace(/^([^@])[^@]*(@.+)$/,"$1•••$2"):"••••";const a=t.replace(/[\s\-()]/g,""),o=/^(?:(\+86|0086))?(1\d{10})$/.exec(a);return o?`${o[1]?"+86 ":""}${o[2].slice(0,3)} •••• ${o[2].slice(-4)}`:fs(t)==="phone"?`${a.slice(0,4)} •••• ${a.slice(-4)}`:"••••"}function zi(e){return e.replace(/\D/g,"").slice(0,9).replace(/(\d{3})(?=\d)/g,"$1 ")}function Ti(e){const t=Rt(e),a=t.replace(/[\s-]/g,"");return/^1[3-9]\d{9}$/.test(a)?`${a.slice(0,3)} ${a.slice(3,7)} ${a.slice(7)}`:t}const Ws=["至少 8 个字符","至少一个字母（a-z 或 A-Z）","至少一个数字（0-9）","至少一个符号，如 ! @ # $ %"],hc="!@#$%^&*()_-+={}[]|\\:;\"'<>,.?/~`";function Zs(e){if(!e)return"请设置密码";const t=Ea(e);if(t<8)return"密码至少需要 8 个字符";if(t>64)return"密码不能超过 64 个字符";const a=e.normalize("NFKC"),o=/[A-Za-z]/.test(a),s=/[0-9]/.test(a),r=Array.from(e).some(i=>hc.includes(i));return!o||!s||!r?"密码需要包含字母、数字和英文符号":""}function Dl(){return"https://docs.pacom.cn".trim()}function Ri(e){const t=Dl(),a=t.replace(/\/+$/,""),o=d=>e?`<label class="au-consent-label" for="${n(e)}">${d}</label>`:d,s=(d,v)=>v?`<a class="au-consent-link" href="${n(v)}" target="_blank" rel="noopener noreferrer">${d}</a>`:o(`《${d}》`),r="".trim()||t&&`${a}/policies/cookies-notice/privacy-notice`,i="".trim()||t&&`${a}/policies/terms-of-use`;return s("隐私保护声明",r)+o("和")+s("使用条款",i)}function zl(){const e=Dl();return`
    <footer class="au-foot" aria-label="版权、法律与联系信息">
      <span class="au-copyright">© 2026 广州天环智能技术有限公司</span>
      <div class="au-foot-links">
        ${e?`<a href="${n(e)}" target="_blank" rel="noopener noreferrer">隐私和法律</a>`:""}
        <button type="button" data-act="open-contact">联系我们</button>
      </div>
    </footer>
  `}function Tl(e){return`
    <div class="au-account-scrim" data-role="modal-scrim">
      <section class="au-account-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
        <div class="dh">
          <h2 id="au-dlg-title">联系我们</h2>
          <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${ko}</button>
        </div>
        <div class="db">
          <p class="au-dlead">如需账户协助、机构开通或现场部署技术支持，请通过官方支持邮箱联系 PACOM 团队。</p>
          <div class="au-contact-card">
            <div class="au-contact-main">
              <span class="au-contact-icon" aria-hidden="true">${fc}</span>
              <div class="au-contact-meta">
                <span class="au-contact-label">支持邮箱</span>
                <span class="au-contact-value">support@pacom.cn</span>
              </div>
            </div>
            <button type="button" class="au-copy-btn " data-act="copy-support" aria-label="复制支持邮箱">
              ${`${ho}<span>复制</span>`}
            </button>
          </div>
          <p class="au-contact-note">工作日 09:00–18:00 响应</p>
        </div>
        <div class="df">
          <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">关闭</button>
          <a class="au-dlg-btn au-dlg-btn--primary" href="mailto:support@pacom.cn">${vc}<span>发送邮件</span></a>
        </div>
      </section>
    </div>
  `}function Nn(e,t,a){const o=a.length>1?a.map(s=>`<span class="au-info-l au-info-li">${n(s)}</span>`).join(""):n(a[0]??"");return`
    <span class="au-field-info-wrap">
      <button type="button" class="au-field-info-trigger" data-info-trigger="${n(e)}" aria-label="${n(t)}" aria-expanded="false" aria-haspopup="dialog" aria-controls="${n(e)}">
        ${mc}
      </button>
      <span id="${n(e)}" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="${n(t)}" hidden>
        <span class="ws-info-text">${o}</span>
      </span>
    </span>
  `}function Rl(){let e=null,t=null,a=null,o=null;function s(){if(!e||!t||t.hidden)return;if(!document.contains(e)){i(!1);return}const p=e.getBoundingClientRect(),w=t.getBoundingClientRect(),b=12,k=4;let $="top",g=p.top-w.height-k;g<b&&($="bottom",g=p.bottom+k);let f=p.left+p.width/2-w.width/2;f=Math.max(b,Math.min(f,window.innerWidth-w.width-b)),t.dataset.side=$,t.style.top=`${Math.round(g)}px`,t.style.left=`${Math.round(f)}px`}function r(){t&&(a&&document.contains(a)?o&&o.parentNode===a?a.insertBefore(t,o):a.appendChild(t):t.parentNode===document.body&&t.remove(),a=null,o=null)}function i(p=!1){const w=e;e&&e.setAttribute("aria-expanded","false"),t&&(t.hidden=!0,r()),e=null,t=null,p&&w&&document.contains(w)&&w.focus({preventScroll:!0})}function d(p){const w=p.dataset.infoTrigger;if(!w)return;const b=document.getElementById(w);if(b){if(e===p&&!b.hidden){i(!1);return}i(!1),e=p,t=b,a=b.parentNode,o=b.nextSibling,b.parentNode!==document.body&&document.body.appendChild(b),p.setAttribute("aria-expanded","true"),b.hidden=!1,s()}}function v(p){if(!t||t.hidden)return;const w=p.target;w&&(t.contains(w)||e?.contains(w))||i(!1)}function m(p){p.key==="Escape"&&t&&!t.hidden&&(p.preventDefault(),p.stopPropagation(),i(!0))}function c(){s()}return document.addEventListener("pointerdown",v,!0),document.addEventListener("keydown",m,!0),window.addEventListener("resize",c),window.addEventListener("scroll",c,!0),{bind(p){p.querySelectorAll("[data-info-trigger]").forEach(w=>{w.dataset.infoBound!=="1"&&(w.dataset.infoBound="1",w.addEventListener("click",b=>{b.preventDefault(),d(w)}))})},close:i,isOpen:()=>!!(t&&!t.hidden),destroy(){i(!1),document.removeEventListener("pointerdown",v,!0),document.removeEventListener("keydown",m,!0),window.removeEventListener("resize",c),window.removeEventListener("scroll",c,!0)}}}function Bl(e){e.querySelectorAll("[data-space-resize]").forEach(t=>{t.dataset.resizeBound!=="1"&&(t.dataset.resizeBound="1",t.addEventListener("pointerdown",a=>{if(t.disabled)return;const o=t.dataset.spaceResize,s=o?document.getElementById(o):null;if(!(s instanceof HTMLTextAreaElement)||s.disabled)return;a.preventDefault();const r=a.clientY,i=s.getBoundingClientRect().height,d=parseFloat(getComputedStyle(s).minHeight)||72;try{t.setPointerCapture(a.pointerId)}catch{}const v=c=>{s.style.height=`${Math.max(d,Math.round(i+c.clientY-r))}px`},m=()=>{t.removeEventListener("pointermove",v),t.removeEventListener("pointerup",m),t.removeEventListener("pointercancel",m)};t.addEventListener("pointermove",v),t.addEventListener("pointerup",m),t.addEventListener("pointercancel",m)}),t.addEventListener("keydown",a=>{if(t.disabled||a.key!=="ArrowUp"&&a.key!=="ArrowDown")return;const o=t.dataset.spaceResize,s=o?document.getElementById(o):null;if(!(s instanceof HTMLTextAreaElement)||s.disabled)return;a.preventDefault();const r=parseFloat(getComputedStyle(s).minHeight)||72,i=Math.max(r,Math.round(s.getBoundingClientRect().height+(a.key==="ArrowDown"?16:-16)));s.style.height=`${i}px`}))})}function Pl(e){const t=e.querySelector(".au-split"),a=e.querySelector(".au-left");if(!t||!a)return()=>{};const o=()=>{const i=a.scrollHeight-a.clientHeight-a.scrollTop;t.classList.toggle("has-scroll-more",i>6)};a.addEventListener("scroll",o,{passive:!0}),window.addEventListener("resize",o);const s=typeof ResizeObserver<"u"?new ResizeObserver(o):null;if(s){s.observe(a);const i=a.querySelector(".au-center");i&&s.observe(i)}o();const r=window.requestAnimationFrame(o);return()=>{window.cancelAnimationFrame(r),a.removeEventListener("scroll",o),window.removeEventListener("resize",o),s?.disconnect()}}function Ol(e,t="support@pacom.cn"){const a=e.querySelector('[data-act="copy-support"]');if(!a)return()=>{};let o=null;const s=()=>{navigator.clipboard?.writeText&&navigator.clipboard.writeText(t).catch(()=>{}),a.classList.add("is-copied"),a.innerHTML=`${Fl}<span>已复制</span>`,o!==null&&window.clearTimeout(o),o=window.setTimeout(()=>{o=null,document.contains(a)&&(a.classList.remove("is-copied"),a.innerHTML=`${ho}<span>复制</span>`)},1800)};return a.addEventListener("click",s),()=>{a.removeEventListener("click",s),o!==null&&(window.clearTimeout(o),o=null)}}function Nl(e){if(!e)return()=>{};const t='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',a=o=>{if(o.key!=="Tab")return;const s=Array.from(e.querySelectorAll(t)).filter(v=>!v.closest("[hidden]")&&v.offsetParent!==null);if(s.length===0){o.preventDefault(),e.focus();return}const r=s[0],i=s[s.length-1],d=document.activeElement;o.shiftKey?(!d||d===r||!e.contains(d))&&(o.preventDefault(),i.focus()):(!d||d===i||!e.contains(d))&&(o.preventDefault(),r.focus())};return e.addEventListener("keydown",a),()=>{e.removeEventListener("keydown",a)}}const cs={北京市:["北京市"],天津市:["天津市"],河北省:["石家庄市","唐山市","秦皇岛市","邯郸市","邢台市","保定市","张家口市","承德市","沧州市","廊坊市","衡水市"],山西省:["太原市","大同市","阳泉市","长治市","晋城市","朔州市","晋中市","运城市","忻州市","临汾市","吕梁市"],内蒙古自治区:["呼和浩特市","包头市","乌海市","赤峰市","通辽市","鄂尔多斯市","呼伦贝尔市","巴彦淖尔市","乌兰察布市","兴安盟","锡林郭勒盟","阿拉善盟"],辽宁省:["沈阳市","大连市","鞍山市","抚顺市","本溪市","丹东市","锦州市","营口市","阜新市","辽阳市","盘锦市","铁岭市","朝阳市","葫芦岛市"],吉林省:["长春市","吉林市","四平市","辽源市","通化市","白山市","松原市","白城市","延边朝鲜族自治州"],黑龙江省:["哈尔滨市","齐齐哈尔市","鸡西市","鹤岗市","双鸭山市","大庆市","伊春市","佳木斯市","七台河市","牡丹江市","黑河市","绥化市","大兴安岭地区"],上海市:["上海市"],江苏省:["南京市","无锡市","徐州市","常州市","苏州市","南通市","连云港市","淮安市","盐城市","扬州市","镇江市","泰州市","宿迁市"],浙江省:["杭州市","宁波市","温州市","嘉兴市","湖州市","绍兴市","金华市","衢州市","舟山市","台州市","丽水市"],安徽省:["合肥市","芜湖市","蚌埠市","淮南市","马鞍山市","淮北市","铜陵市","安庆市","黄山市","滁州市","阜阳市","宿州市","六安市","亳州市","池州市","宣城市"],福建省:["福州市","厦门市","莆田市","三明市","泉州市","漳州市","南平市","龙岩市","宁德市"],江西省:["南昌市","景德镇市","萍乡市","九江市","新余市","鹰潭市","赣州市","吉安市","宜春市","抚州市","上饶市"],山东省:["济南市","青岛市","淄博市","枣庄市","东营市","烟台市","潍坊市","济宁市","泰安市","威海市","日照市","临沂市","德州市","聊城市","滨州市","菏泽市"],河南省:["郑州市","开封市","洛阳市","平顶山市","安阳市","鹤壁市","新乡市","焦作市","濮阳市","许昌市","漯河市","三门峡市","南阳市","商丘市","信阳市","周口市","驻马店市","济源市"],湖北省:["武汉市","黄石市","十堰市","宜昌市","襄阳市","鄂州市","荆门市","孝感市","荆州市","黄冈市","咸宁市","随州市","恩施土家族苗族自治州","仙桃市","潜江市","天门市","神农架林区"],湖南省:["长沙市","株洲市","湘潭市","衡阳市","邵阳市","岳阳市","常德市","张家界市","益阳市","郴州市","永州市","怀化市","娄底市","湘西土家族苗族自治州"],广东省:["广州市","韶关市","深圳市","珠海市","汕头市","佛山市","江门市","湛江市","茂名市","肇庆市","惠州市","梅州市","汕尾市","河源市","阳江市","清远市","东莞市","中山市","潮州市","揭阳市","云浮市"],广西壮族自治区:["南宁市","柳州市","桂林市","梧州市","北海市","防城港市","钦州市","贵港市","玉林市","百色市","贺州市","河池市","来宾市","崇左市"],海南省:["海口市","三亚市","三沙市","儋州市","五指山市","琼海市","文昌市","万宁市","东方市","定安县","屯昌县","澄迈县","临高县","白沙黎族自治县","昌江黎族自治县","乐东黎族自治县","陵水黎族自治县","保亭黎族苗族自治县","琼中黎族苗族自治县"],重庆市:["重庆市"],四川省:["成都市","自贡市","攀枝花市","泸州市","德阳市","绵阳市","广元市","遂宁市","内江市","乐山市","南充市","眉山市","宜宾市","广安市","达州市","雅安市","巴中市","资阳市","阿坝藏族羌族自治州","甘孜藏族自治州","凉山彝族自治州"],贵州省:["贵阳市","六盘水市","遵义市","安顺市","毕节市","铜仁市","黔西南布依族苗族自治州","黔东南苗族侗族自治州","黔南布依族苗族自治州"],云南省:["昆明市","曲靖市","玉溪市","保山市","昭通市","丽江市","普洱市","临沧市","楚雄彝族自治州","红河哈尼族彝族自治州","文山壮族苗族自治州","西双版纳傣族自治州","大理白族自治州","德宏傣族景颇族自治州","怒江傈僳族自治州","迪庆藏族自治州"],西藏自治区:["拉萨市","日喀则市","昌都市","林芝市","山南市","那曲市","阿里地区"],陕西省:["西安市","铜川市","宝鸡市","咸阳市","渭南市","延安市","汉中市","榆林市","安康市","商洛市"],甘肃省:["兰州市","嘉峪关市","金昌市","白银市","天水市","武威市","张掖市","平凉市","酒泉市","庆阳市","定西市","陇南市","临夏回族自治州","甘南藏族自治州"],青海省:["西宁市","海东市","海北藏族自治州","黄南藏族自治州","海南藏族自治州","果洛藏族自治州","玉树藏族自治州","海西蒙古族自治州"],宁夏回族自治区:["银川市","石嘴山市","吴忠市","固原市","中卫市"],新疆维吾尔自治区:["乌鲁木齐市","克拉玛依市","吐鲁番市","哈密市","昌吉回族自治州","博尔塔拉蒙古自治州","巴音郭楞蒙古自治州","阿克苏地区","克孜勒苏柯尔克孜自治州","喀什地区","和田地区","伊犁哈萨克自治州","塔城地区","阿勒泰地区","石河子市","阿拉尔市","图木舒克市","五家渠市","北屯市","铁门关市","双河市","可克达拉市","昆玉市","胡杨河市","新星市","白杨市"],台湾省:["台北市","新北市","桃园市","台中市","台南市","高雄市","基隆市","新竹市","嘉义市","新竹县","苗栗县","彰化县","南投县","云林县","嘉义县","屏东县","宜兰县","花莲县","台东县","澎湖县"],香港特别行政区:["香港特别行政区"],澳门特别行政区:["澳门特别行政区"]},yc=["办公","商业","酒店","医疗","教育","科研","文化体育","住宅","工业","数据中心","混合用途","其他"],Ul={"Asia/Shanghai":"中国标准时间（UTC+08:00）","Asia/Hong_Kong":"香港时间（UTC+08:00）","Asia/Macau":"澳门时间（UTC+08:00）","Asia/Taipei":"台北时间（UTC+08:00）",UTC:"协调世界时（UTC）"},$c=[...new Set([...Object.keys(Ul),...Intl.supportedValuesOf?.("timeZone")??[]])],Vl=e=>Ul[e]??e;function wc(e){return{香港特别行政区:"Asia/Hong_Kong",澳门特别行政区:"Asia/Macau",台湾省:"Asia/Taipei"}[e]??"Asia/Shanghai"}function ba(e,t){return e==="online"?{label:"在线",cls:"pacom-badge--online",dot:"pacom-dot--online"}:e==="degraded"?{label:"信号降级",cls:"pacom-badge--warning",dot:"pacom-dot--warning"}:e==="unknown"?{label:t?"状态未知":"待入网",cls:"pacom-badge--neutral",dot:"pacom-dot--offline"}:{label:"离线",cls:"pacom-badge--critical",dot:"pacom-dot--critical"}}function Sc(e){return{updateProject:!!e.updateProject,spatial:!!(e.createProject&&e.upsertFloor&&e.upsertZone),createBuilding:!!e.createBuildingWithFloors,createDevice:!!e.createDeploymentDevice,manageDevice:!!(e.updateDeploymentDevice&&e.deleteDeploymentDevice),lightMarkers:!!(e.addLightMarker&&e.deleteLightMarker),meshRoles:!!e.updateMeshRole,edgeSync:!!e.syncEdgeGateway,deviceParams:!!(e.getDeviceParams&&e.saveDeviceParams&&e.getFloorCurrentSignature),deviceGroups:!!(e.upsertDeviceGroup&&e.deleteDeviceGroup),floorDocs:!!e.attachFloorDoc,manageDocs:!!(e.deleteFloorDoc&&e.updateFloorDocCategory),manageConnections:!!(e.upsertConnection&&e.deleteConnection),restartEdge:!!e.restartEdgeService,stageSnapshot:!!e.saveDeliveryStageSnapshot,signOffDelivery:!!e.signOffDeliveryBatch,rejectDelivery:!!e.rejectDeliveryBatch,deferredFloors:!!e.toggleFloorDeferred}}function ia(e){return(e instanceof Error?e.message:String(e)).replace(/^\s*(?:400|401|403|404|409|500)\s+[A-Z_]+:\s*/i,"").trim()}const Dn={project_config:{title:"项目配置",subtitle:"管理项目、楼宇、楼层图和功能区。",granularity:"floor"},device_marking:{title:"设备标记",subtitle:"在楼层图上标记设备、灯点和回路，核对安装位置。",granularity:"floor"},device_list:{title:"设备清单",subtitle:"查看当前范围的设备、绑定关系和在线状态。",granularity:"floor"},device_groups:{title:"设备分组",subtitle:"维护端侧蓝牙 Mesh 自治联动组与云端业务分组，支持成员编排与群组试控。",granularity:"floor"},device_network:{title:"设备网络",subtitle:"查看无线蓝牙 Mesh 通信树与业务供能流向，执行网络体检与边缘网关同步。",granularity:"floor"},connections:{title:"系统接入",subtitle:"查看范围内的接入通道、端点和点位映射。",granularity:"floor"},acceptance:{title:"配置进度",subtitle:"核对本期楼层、待处理事项与交付记录。",granularity:"floor"}},Qo={pending:{label:"待测通",cls:"pacom-badge--neutral"},connected:{label:"已连通",cls:"pacom-badge--online"},degraded:{label:"通信降级",cls:"pacom-badge--warning"},disconnected:{label:"已断开",cls:"pacom-badge--critical"}},yo={gateway:"网关 / 适配器",lighting:"照明回路",hvac:"暖通空调",sensor:"环境传感",meter:"智能电表"},Un={lab:"实验区",office:"办公区",meeting:"会议室",corridor:"走廊 / 公区",utility:"机房 / 后勤",outdoor:"露台 / 活动区",unclassified:"未分类"},Gs=[{key:"sensor",label:"智能传感器",category:"sensor",defaultProxy:!0,defaultRelay:!1,hint:"建议每层启用 2–3 个 Proxy，空旷 20–30m 按需开 Relay"},{key:"panel_3",label:"三控开关面板",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"建议关闭 Proxy/Relay 防止广播干扰，自动生成回路灯点"},{key:"driver",label:"调光驱动器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"支持亮度调光，自动生成 1 个回路灯点"},{key:"breaker",label:"智能断路器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"用于非调光照明回路改造"},{key:"adapter",label:"蓝牙适配器",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"Mesh 网络收发中心，默认关闭 Proxy/Relay"},{key:"gateway",label:"边缘网关",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"承载云边同步与本地自治"},{key:"repeater",label:"纯中继器",category:"gateway",defaultProxy:!1,defaultRelay:!0,hint:"混凝土墙 / 拐角弱信号区专用中继，默认开启 Relay"},{key:"hvac",label:"空调内机",category:"hvac",defaultProxy:!1,defaultRelay:!1,hint:"经空调网关有线接入，不加入蓝牙 Mesh"},{key:"meter",label:"智能电表",category:"meter",defaultProxy:!1,defaultRelay:!1,hint:"经 485 / 通讯管理机有线接入"}],Hl=[{key:"lab_std",label:"标准实验层",items:[{suffix:"东侧实验区",category:"lab"},{suffix:"西侧实验区",category:"lab"},{suffix:"核心走廊与管井",category:"corridor"}]},{key:"office_std",label:"标准办公层",items:[{suffix:"开放办公区",category:"office"},{suffix:"会议室",category:"meeting"},{suffix:"公共走廊与茶水区",category:"corridor"}]},{key:"lobby_1f",label:"首层大堂",items:[{suffix:"入口大堂与展厅",category:"corridor"},{suffix:"配电与后勤机房",category:"utility"}]},{key:"roof_plant",label:"屋面设备层",items:[{suffix:"空调主机区",category:"utility"},{suffix:"水泵与排风设备区",category:"utility"}]}],Ks=["bacnet_ip","modbus_tcp","modbus_rtu","knx","mqtt","dali"],xc=new Set(["bacnet_ip","modbus_tcp","modbus_rtu","knx"]);function nn(e){return!(e.category==="hvac"||e.category==="meter"||e.category!=="gateway"&&e.hardwareBinding&&xc.has(e.hardwareBinding.protocol))}function Wl(e){return`mesh-${e.replace(/[^a-z0-9]/gi,"").slice(-4).toLowerCase()||"01"}`}function Uo(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面")||t.includes("屋顶")||t.includes("天面"))return 999;const a=t.match(/(-?\d+)/);if(!a)return 0;const o=Number(a[1]);return t.startsWith("B")||t.includes("地下")||t.includes("负")?-Math.abs(o):o}const Bi={一:1,二:2,三:3,四:4,五:5,六:6,七:7,八:8,九:9,十:10,十一:11,十二:12,十三:13,十四:14,十五:15,十六:16,十七:17,十八:18,十九:19,二十:20,二十一:21,二十二:22,二十三:23,二十四:24,二十五:25},Ys={mesh_auto:["灯光联动组（传感-面板）","调光器群控组"],cloud_biz:["空调业务组","行政 / 标牌管控组","跨区综合管控组"]},kc=["竣工图纸","回路图纸","点位清单","设备手册","调试记录","其他资料"];function Ic(e){const t=e.toLowerCase();return t.endsWith(".xlsx")||t.endsWith(".xls")||t.endsWith(".csv")?"点位清单":t.endsWith(".doc")||t.endsWith(".docx")?"设备手册":t.endsWith(".dwg")||t.endsWith(".dxf")||t.endsWith(".png")||t.endsWith(".jpg")||t.endsWith(".jpeg")||t.endsWith(".webp")?"竣工图纸":t.endsWith(".pdf")?t.includes("手册")||t.includes("维保")?"设备手册":t.includes("回路")?"回路图纸":"竣工图纸":"其他资料"}function zn(e){const a=e.trim().replace(/\.[a-z0-9]{1,6}$/i,""),o=a.toUpperCase();if(/(?:^|[^A-Z0-9])(RF|ROOF)(?:[^A-Z0-9]|$)/.test(o)||/屋面|屋顶|天面/.test(a))return"RF";const s=o.match(/(?:^|[^A-Z0-9])B0*(\d+)F?(?:[^A-Z0-9]|$)/);if(s)return`B${Number(s[1])}`;const r=a.match(/(?:地下|负)(0*\d+|[一二三四五六七八九十]+)(?:层|楼)?/);if(r){const m=/^\d+$/.test(r[1])?Number(r[1]):Bi[r[1]];if(m)return`B${m}`}if(/首层|一层/.test(a))return"1F";const i=o.match(/(?:^|[^A-Z0-9])0*(\d+)F(?:[^A-Z0-9]|$)/);if(i)return`${Number(i[1])}F`;const d=o.match(/(?:^|[^A-Z0-9])F0*(\d+)(?:[^A-Z0-9]|$)/);if(d)return`${Number(d[1])}F`;const v=a.match(/(0*\d+|[一二三四五六七八九十]+)(?:层|楼)/);if(v){const m=/^\d+$/.test(v[1])?Number(v[1]):Bi[v[1]];if(m)return`${m}F`}return null}function Zl(e){return new Promise((t,a)=>{const o=new FileReader;o.onload=()=>typeof o.result=="string"?t(o.result):a(new Error("无法读取图片内容")),o.onerror=()=>a(new Error(`读取文件「${e.name}」失败`)),o.readAsDataURL(e)})}async function es(e,t=1600,a=.82){if(!e.size||e.type&&!e.type.startsWith("image/"))throw new Error("请选择有效的楼层图或图片文件");const o=await Zl(e);return typeof document>"u"?o:new Promise((s,r)=>{const i=new Image;i.onload=()=>{if(!i.naturalWidth||!i.naturalHeight){r(new Error("图片无法解码，请重新选择文件"));return}if(e.size<140*1024){s(o);return}try{const d=Math.min(1,t/Math.max(i.naturalWidth||1,i.naturalHeight||1)),v=Math.max(1,Math.round(i.naturalWidth*d)),m=Math.max(1,Math.round(i.naturalHeight*d)),c=document.createElement("canvas");c.width=v,c.height=m;const p=c.getContext("2d");if(!p){s(o);return}p.drawImage(i,0,0,v,m);const w=c.toDataURL("image/webp",a);s(w.length>0&&w.length<o.length?w:o)}catch{s(o)}},i.onerror=()=>r(new Error("图片无法解码，请移除后重新选择文件")),i.src=o})}function Pi(e){const t=e.name.match(/\b((?:FCU|VAV|AHU|PAU|GW|AP|SW|DM)-\d+)\b/i);if(t?.[1])return t[1].toUpperCase();const a=e.name.replace(/^[A-Z]?\d+F\s*|[A-Z]?RF\s*|[A-Z]?B\d+\s*/i,"").trim()||e.name.trim();return a.length>9?`${a.slice(0,8)}…`:a}function Gl(e,t,a){return e.status!=="frozen"?!1:!e.deviceCount||e.verifiedCount!==e.deviceCount||!t?!0:t.snapshotSource==="legacy_missing"||!t.configSignature||!t.fttPassedAt||!xr(t.devices,e.deviceCount,a)}function jc(e,t){if(t.status!=="frozen")return!1;if(e.buildingDeliveries.some(r=>r.floorId===t.floorId&&r.id!==t.id&&r.status!=="draft"&&r.frozenAt>t.frozenAt)||e.planChangeAlerts[t.floorId]||e.edgeSyncByFloor[t.floorId]?.dirty)return!0;const o=e.deliverySnapshotMetaMap[t.id],s=e.floorCurrentSignatures[t.floorId];return!!(o&&o.snapshotSource!=="legacy_missing"&&s&&o.configSignature!==s)}function ai(e,t){const a=e.floorCurrentSignatures[t];if(!a||e.floorGateReadErrors?.[t]||e.planChangeAlerts[t]||e.edgeSyncByFloor[t]?.dirty)return null;for(const o of e.buildingDeliveries){if(o.floorId!==t||o.status==="draft")continue;const s=e.deliverySnapshotMetaMap[o.id];if(s&&s.snapshotSource!=="legacy_missing"&&s.devices.length>0&&s.configSignature===a&&(o.status==="delivered"||!Gl(o,s,e.isDemoMode?"demo":"live")))return{batch:o,status:o.status==="delivered"?"delivered":"frozen"}}return null}function en(e,t,a){const o=a??e.deliverySnapshotMetaMap[t.id]??null,s=e.floorCurrentSignatures[t.floorId],r=jc(e,t)||t.status==="frozen"&&!!(s&&o?.configSignature&&s!==o.configSignature),i=!r&&Gl(t,o,e.isDemoMode?"demo":"live"),d=t.status==="draft"&&!!(o?.rejectedAt||o?.rejectReason),v=ai(e,t.floorId),m=v?.batch.versionTag??"—";if(t.status==="delivered")return{actionLabel:"已交付",badgeLabel:"已交付",badgeCls:"pacom-badge--online",validityLabel:v?.batch.id===t.id?"当前有效（已签收交付）":"历史已交付（后续已有新变更）",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:m};if(t.status==="draft")return{actionLabel:d?"已退回整改":"阶段留档",badgeLabel:d?"已退回":"阶段留档",badgeCls:d?"pacom-badge--critical":"pacom-badge--warning",validityLabel:d?"已退回整改（不可签收）":"施工过程留档（不可签收）",superseded:!1,missingEvidence:!1,isRejected:d,canSignOff:!1,latestEffectiveVersion:m};if(r)return{actionLabel:"已冻结",badgeLabel:"已过期",badgeCls:"pacom-badge--neutral",validityLabel:"已过期（现场已变更或被新版替代）",superseded:!0,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:m};if(i)return{actionLabel:"已冻结",badgeLabel:"缺证据",badgeCls:"pacom-badge--warning",validityLabel:"缺原始证据或核验不完整（仅限查阅）",superseded:!1,missingEvidence:!0,isRejected:!1,canSignOff:!1,latestEffectiveVersion:m};const c=e.tree.floors.find($=>$.id===t.floorId),p=e.tree.buildings.find($=>$.id===c?.buildingId),w=e.session.scope,b=!!(s&&o?.configSignature===s&&!e.floorGateReadErrors?.[t.floorId]),k=e.deferredFloorIds.has(t.floorId);return{actionLabel:"已冻结",badgeLabel:b?k?"已暂缓":"待签收":"待核实",badgeCls:"pacom-badge--accent",validityLabel:b?k?"本层已暂缓本期交付":"当前有效（待接收方签收）":"尚未核实当前配置与交付条件，请重新读取",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!!(b&&!k&&w.canReceiveDelivery&&!w.allowedZoneIds?.length&&p?.projectId===t.projectId&&w.allowedProjectIds.includes(t.projectId)&&w.allowedBuildingIds.includes(p.id)&&w.allowedFloorIds.includes(t.floorId)),latestEffectiveVersion:m}}function Kl(e,t,a){const o=a??Wn(e,t);if(o.deviceLoadState==="forbidden")return{label:"无权查看",cls:"pacom-badge--warning",currentVersionTag:"",curDelivery:null};if(o.deviceLoadState==="error")return{label:"读取失败",cls:"pacom-badge--critical",currentVersionTag:"",curDelivery:null};const s=e.buildingDevicesByFloor.get(t)??(t===e.activeFloorId?e.floorDevices:[]),r=o.deferred?null:ai(e,t),i=o.deferred?"本期不纳入":r?.status==="delivered"?"已交付":r?.status==="frozen"?"待签收":o.readyForFormalFreeze?"可正式冻结":o.planAlert?"换图待核对":s.length>0?!o.fttRecord&&!o.syncDirty&&o.placedCount===s.length&&o.boundVerifiedCount===s.length&&o.onlineCount===s.length?"待执行自检":"实施中":"待配置",d=o.deferred?"pacom-badge--neutral":r?.status==="delivered"||o.readyForFormalFreeze?"pacom-badge--online":r?.status==="frozen"?"pacom-badge--accent":s.length>0?"pacom-badge--warning":"pacom-badge--neutral";return{label:i,cls:d,currentVersionTag:r?.batch.versionTag??"",curDelivery:r}}function Wn(e,t){const a=e.tree.floors.find(te=>te.id===t),o=e.floorDeviceLoadState?.[t],s=o?.state??"loaded",r=o?.message,i=s==="loaded"?e.buildingDevicesByFloor.get(t)??(t===e.activeFloorId?e.floorDevices:[]):[],d=e.deferredFloorIds.has(t),v=!!a?.plan,m=i.filter(te=>!!te.planPoint).length,c=i.filter(te=>te.physicalInstalled&&!!te.hardwareBinding).length,p=i.filter(te=>te.connectivity==="online").length,w=e.edgeSyncByFloor[t]??(t===e.activeFloorId?e.edgeSync:void 0),b=!w||w.dirty||!w.lastSyncedAt,k=e.planChangeAlerts[t]??null,$=kn(a),g=e.floorFttRecords[t],f=g?.edgeSyncVersion!=null?g.edgeSyncVersion===w?.version:!!(g?.configSignature&&g.configSignature===e.floorCurrentSignatures?.[t]),S=!b&&!k&&!$&&f&&g?.floorId===t&&g.deviceCount===i.length&&Number.isFinite(Date.parse(g.passedAt))?g:null,L=[];return e.floorCurrentSignatures?.[t]||L.push("尚未读取楼层配置版本"),e.floorGateReadErrors?.[t]&&L.push(e.floorGateReadErrors[t]),e.session.scope.allowedZoneIds?.length&&L.push("全层验收需要完整楼层权限"),d||(s==="forbidden"?L.push(r||"无权查看本层设备（403）"):s==="error"?L.push(r||"设备列表加载失败"):(v||L.push("待上传平面底图"),i.length===0&&L.push("本层尚无登记设备"),i.length>0&&m<i.length&&L.push(`未标记 ${i.length-m} 台`),i.length>0&&c<i.length&&L.push(`待绑定或复核 ${i.length-c} 台`),i.length>0&&p<i.length&&L.push(`待入网或离线 ${i.length-p} 台`),b&&L.push("待同步边缘配置"),k&&L.push("换图后待核对点位"),$&&L.push("管理边界待复核"),a&&e.tree.zones.some(te=>te.floorId===t&&Zn(te,a))&&L.push("功能区轮廓待复核"),i.length>0&&!S&&L.push("尚未通过全层自检（FTT）"))),{hasPlan:v,deviceLoadState:s,deviceLoadError:r,deviceCount:i.length,placedCount:m,boundVerifiedCount:c,onlineCount:p,syncDirty:b,planAlert:k,fttRecord:S,deferred:d,blockers:L,readyForFormalFreeze:!d&&s==="loaded"&&i.length>0&&L.length===0}}function Ec(e,t){return(e.pointMappings??[]).map(a=>{const o=t.find(i=>i.id===a.deviceId&&i.projectId===e.projectId&&(!e.floorId||i.floorId===e.floorId)),s=o?.telemetry[a.pointKey],r=!!s&&s.value!=null&&Number.isFinite(Date.parse(s.collectedAt));return{deviceId:o?.id??"",deviceName:o?.name??"设备资料不可用",pointName:s?.label??a.pointKey,value:r?`${s.value}${s.unit?" "+s.unit:""}`:"暂无采样",interval:"",lastSeen:r?s.collectedAt:"",quality:r?s.stale?"delayed":"online":"unknown"}})}function vs(e,t){if(e.managedFloorMode==="selected")return[];const a=new Set(t.map(s=>s.kind==="roof"?"RF":s.kind==="below"?`B${Math.abs(s.level)}`:`${s.level}F`)),o=[];for(let s=1;s<=e.aboveFloors;s+=1){const r=`${s}F`;a.has(r)||o.push({kind:"above",level:s,name:r})}for(let s=1;s<=e.belowFloors;s+=1){const r=`B${s}`;a.has(r)||o.push({kind:"below",level:-s,name:r})}return e.hasRoof&&!a.has("RF")&&o.push({kind:"roof",level:99,name:"RF"}),o}function xn(e,t){return`<button type="button" class="dep-info-btn" data-dep-info="${n(t)}" aria-label="${n(e)}" aria-expanded="false">${Ae("info",14)}</button>`}function Lc(e){const t=e.manual??Xo(e.position.location),a=["CGCS2000","WGS84","GCJ02"];return`<details class="reg-coordinate-editor" data-manual-position ${t.open?"open":""}>
    <summary>手动输入坐标</summary>
    <div class="reg-region">
      <label><span class="reg-label">经度（°）</span><input class="pacom-input" type="number" step="any" min="-180" max="180" name="pLng" value="${n(t.lng)}"></label>
      <label><span class="reg-label">纬度（°）</span><input class="pacom-input" type="number" step="any" min="-90" max="90" name="pLat" value="${n(t.lat)}"></label>
    </div>
    <label><span class="reg-label">原始坐标系</span><select name="pCrs" class="pacom-select"><option value="">选择坐标来源</option>
      ${a.map(o=>`<option value="${o}" ${t.crs===o?"selected":""}>${So(o)}</option>`).join("")}</select></label>
    <p class="reg-hint" data-coordinate-error role="status" hidden></p>
    <div class="reg-manual-actions"><label data-manual-confirm hidden><input type="checkbox" name="pConfirmLocation"><span></span></label>
      <button type="button" class="reg-text-action" data-reset-coordinates hidden>撤销坐标修改</button></div>
  </details>`}function Cc(e,t,a){const o=e.querySelector("[data-manual-position]"),s=$=>o.querySelector(`[name="${$}"]`),r=s("pLng"),i=s("pLat"),d=s("pConfirmLocation"),v=o.querySelector("[name=pCrs]"),m=o.querySelector("[data-manual-confirm]"),c=o.querySelector("[data-coordinate-error]"),p=o.querySelector("[data-reset-coordinates]");function w(){const $=Xo(t.position.location);t.manual={...$,open:o.open},r.value=$.lng,i.value=$.lat,v.value=$.crs,d.checked=!1}function b(){o.hidden=t.position.open;const $=t.manual,g=$&&Hs($,t.position.location);p.hidden=!g?.changed,m.hidden=!(g?.changed&&g.valid),d.checked=!m.hidden&&!!$?.confirmed,m.querySelector("span").textContent=g?.point?"确认使用这组坐标":"确认清除项目坐标",c.hidden=!g?.changed||g.valid,c.textContent=!$?.crs&&$?.lng&&$.lat?"请选择这组坐标的原始坐标系。":"请成对填写有效经纬度，或同时清空两项。"}const k=$=>{t.manual||(t.manual=Xo(t.position.location));const g=t.manual;(g.lng!==r.value||g.lat!==i.value||g.crs!==v.value)&&(g.confirmed=!1),Object.assign(g,{lng:r.value,lat:i.value,crs:v.value,open:o.open,badInput:r.validity.badInput||i.validity.badInput}),$.target===d&&(g.confirmed=d.checked),b()};return o.addEventListener("input",k),o.addEventListener("change",k),o.addEventListener("toggle",()=>{o.isConnected&&((t.manual??=Xo(t.position.location)).open=o.open)}),p.onclick=()=>{w(),b(),a(),r.focus()},b(),{sync:b,reset:w,invalidate(){t.manual&&(t.manual.confirmed=!1)},preview(){const $=t.manual&&Hs(t.manual,t.position.location);return $?.changed&&$.valid&&t.manual?.confirmed?$.point??void 0:t.position.location}}}function _s(e){return{requestId:crypto.randomUUID(),name:e?.name??"",projectType:e?.projectType??"",province:e?.province??"",city:e?.city??"",address:e?.address??"",timezone:e?e.timezone||"":"Asia/Shanghai",manualTimezone:!!e,description:e?.description??"",imageUrl:e?.imageUrl,position:{location:e?.location,needsReview:!1,open:!1,zoom:15}}}function qc(e){const t=e.name.trim();return!t||e.position.needsReview||e.position.pending?null:{name:t,requestId:e.requestId,projectType:e.projectType||void 0,province:e.province||void 0,city:e.city||void 0,address:e.address.trim()||void 0,timezone:e.timezone,description:e.description.trim()||void 0,imageUrl:e.imageUrl||void 0,location:e.position.location}}function Yl(e,t,a){const{location:o,pending:s,needsReview:r,open:i}=e.position,d=e.manual&&Hs(e.manual,o),v=(c,p)=>({status:c,reason:p,next:void 0});if(s)return v("落点待确认","请确认落点，或仅保留地址");if(d?.changed){if(i)return v("已保留手工坐标草稿，请确认或取消地图选点。","请确认或取消地图选点");if(!d.valid||!e.manual?.confirmed)return v("手工坐标待确认","请核对手工坐标");const c=d.point?{...d.point,confirmed:!0,confirmedAt:a}:null;return{status:c?`待保存 · ${Ai(c)} · 坐标系 ${So(c.crs)}`:"保存后将清除项目坐标",reason:"",next:c}}if(r&&!(t?.location&&ms(t.location,o)))return v("地址已更改，请重新核对落点","请确认落点，或仅保留地址");let m="";if(r)m="地址已更改，原落点将保留";else if(o){const c=Ai(o);m=c?`${o.confirmed?"已确认":"待核对"} · ${c} · 坐标系 ${So(o.crs)}`:"坐标无效，请核对"}else t?.location&&(m="保存后将清除项目坐标");return{status:m,reason:"",next:o}}function Oi(e,t,a){const{reason:o,next:s}=Yl(e,t,a);if(!e.name.trim()||o)return null;const r={};for(const i of["name","projectType","province","city","address","timezone","description"]){const d=e[i].trim();d!==(t[i]??"").trim()&&(r[i]=d)}return(e.imageUrl||"")!==(t.imageUrl||"")&&(r.imageUrl=e.imageUrl||""),(!ms(s,t.location)||s?.confirmed&&!t.location?.confirmed)&&(r.location=s??null),r}function mo(e,t,a,o=s=>s){const s=t&&!e.includes(t)?[t,...e]:e;return(a===void 0?"":`<option value="">${n(a)}</option>`)+s.map(r=>`<option value="${n(r)}"${r===t?" selected":""}>${n(o(r))}</option>`).join("")}function Ni(e,t,a){const o=a?"编辑项目":"创建项目",s=a?"保存更改":"创建项目";return`<dialog class="dep-modal-scrim reg-dialog" data-modal-scrim role="dialog" aria-modal="true" aria-label="${o}">
    <form class="dep-modal-card dep-object-form reg-form" ${a?`data-save-project="${n(a.project.id)}"`:"data-create-project"} novalidate>
      <header class="dep-modal-head"><div><h3 class="dep-modal-title">${o}</h3>
        ${t?`<p class="reg-org">所属机构　${n(t)}</p>`:""}</div>
        <button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${Ae("x",16)}</button></header>
      <div class="dep-modal-body"><div class="reg-fields">
        <div class="dep-modal-error" role="alert" data-object-error>${n(e.saveError||a?.error||"")}</div>
        <div><label for="reg-name">项目名称</label><input class="pacom-input" name="pName" id="reg-name" required autofocus autocomplete="off"
          value="${n(e.name)}" aria-describedby="reg-name-error"><p id="reg-name-error" class="reg-error" hidden>请输入项目名称。</p></div>
        ${a?.profileOnly?"<fieldset hidden disabled>":""}
        <div><label for="reg-type">项目类型</label><select id="reg-type" name="pType" class="pacom-select">${mo(yc,e.projectType,"选择主要用途")}</select></div>
        <div role="group" aria-labelledby="reg-region-label"><span id="reg-region-label" class="reg-label">项目所在地</span><div class="reg-region">
          <select name="pProvince" class="pacom-select" aria-label="省级地区">${mo(Object.keys(cs),e.province,"省级地区")}</select>
          <select name="pCity" class="pacom-select" aria-label="城市" ${e.province?"":"disabled"}>${mo(cs[e.province]??[],e.city,"城市")}</select></div></div>
        <div><label for="reg-address">详细地址</label>${lc()}${a?Lc(e):""}</div>
        <div><label for="reg-tz">项目时区</label><select id="reg-tz" name="pTimezone" class="pacom-select">${mo($c,e.timezone,a&&!e.timezone?"尚未设置":void 0,Vl)}</select></div>
        ${a?.profileOnly?"</fieldset>":""}
        <div><label for="reg-description">项目说明</label><div class="ws-textarea-shell"><textarea id="reg-description" name="pDescription" rows="2">${n(e.description)}</textarea>
          <button type="button" class="ws-resize" data-space-resize="reg-description" aria-controls="reg-description" aria-label="调整项目说明高度，使用上下方向键"></button></div></div>
        ${a?.profileOnly?"<fieldset hidden disabled>":""}
        ${Vs("project",a?"projCoverUpload":"newProjCover",e.imageUrl,e.filename)}
        ${a?.profileOnly?"</fieldset>":""}
        ${a?.deleteSection??""}
      </div></div>
      <footer class="dep-modal-foot"><button type="button" class="pacom-btn dep-modal-cancel" data-close-modals>取消</button>
        <span class="reg-submit-wrap"><button type="submit" class="pacom-btn reg-primary" aria-disabled="true" ${a?"disabled":""} aria-describedby="reg-submit-reason">${s}</button><span role="tooltip" id="reg-submit-reason"></span></span></footer>
    </form></dialog>`}function Ac(e,t,a,o,s){const r=G=>e.querySelector(G),i=r("[name=pName]"),d=r("[name=pType]"),v=r("[name=pProvince]"),m=r("[name=pCity]"),c=r("[name=pAddr]"),p=r("[name=pTimezone]"),w=r("[name=pDescription]"),b=r("[type=submit]"),k=r("[data-object-error]"),$=r("[data-reg-drop]"),g=r("[data-object-image]"),f=r("[data-object-preview] img");let S=!1,L=!1;const te=o.kind==="edit"?o.project:void 0,pe=te?Cc(e,t,ie):void 0,fe=r(".reg-position"),le=r("[data-position-text]");c.value=t.address;function ie(){Object.assign(t,{name:i.value,projectType:d.value,province:v.value,city:m.value,address:c.value,timezone:p.value,description:w.value}),pe?.sync();const{status:G,reason:re}=Yl(t,te);fe.hidden=!G,le.textContent=G;const _=te&&Oi(t,te);let q="";S?q=te?"正在保存项目":"正在创建项目":t.imageRead?q="正在读取图片":t.name.trim()?re?q=re:_&&!Object.keys(_).length&&(q="尚无更改"):q="请先填写项目名称",b.setAttribute("aria-disabled",String(!!q)),b.disabled=te?!!q:S,r("#reg-submit-reason").textContent=q,b.textContent=te?S?"正在保存…":"保存更改":S?"正在创建…":"创建项目";const B=L&&!t.name.trim();r("#reg-name-error").hidden=!B,i.setAttribute("aria-invalid",String(B))}function K(G,re,_=!1){_&&G&&!Array.from(v.options).some(B=>B.value===G)&&v.add(new Option(G,G)),v.value=G;const q=cs[G]??[];m.innerHTML=mo(q,_||q.includes(re)?re:q.length===1?q[0]:"","城市"),m.disabled=!G,t.manualTimezone||(p.value=wc(G))}function oe(G){G.province&&Object.hasOwn(cs,G.province)&&K(G.province,G.city??""),G.point?c.value=G.address??G.label:c.value="",ie()}const ue=dc(e,t.position,a,()=>({province:v.value,city:m.value}),{apply:oe,snapshot:()=>({province:v.value,city:m.value,address:c.value,timezone:p.value}),restore:G=>{K(G.province,G.city,!0),c.value=G.address,t.manualTimezone||(p.value=G.timezone)}},ie,s,pe);v.onchange=()=>{K(v.value,""),ue.regionChanged(),ie()},m.onchange=()=>{ue.regionChanged(),ie()},p.onchange=()=>{t.manualTimezone=!0,ie()},e.addEventListener("input",ie),e.addEventListener("change",ie),Bl(e),Cl(e,s);function je(){t.imageUrl?f.src=t.imageUrl:f.removeAttribute("src"),f.hidden=!t.imageUrl,r("[data-remove-photo]").hidden=!t.imageUrl,$.classList.toggle("reg-has-image",!!t.imageUrl);const G=t.imageUrl?"更换图片":"上传图片";r("[data-upload-caption]").textContent=G,g.setAttribute("aria-label",G),r("[data-image-caption]").textContent=t.filename||"支持 JPG、PNG、WebP"}const ce=r("[data-image-status]");function me(){const G=t.imageRead;ce.textContent=G?"正在读取图片…":t.imageError||"",G&&G.then(()=>{s.aborted||t.imageRead||(je(),ce.textContent=t.imageError||"",ie())})}function Le(G){if(!(!G||S)){if(t.imageRead=void 0,t.imageError="",!["image/jpeg","image/png","image/webp"].includes(G.type))t.imageError="请选择 JPG、PNG 或 WebP 图片。";else{const re=es(G,1400,.82).then(_=>{t.imageRead===re&&(t.imageUrl=_,t.filename=G.name)},_=>{t.imageRead===re&&(t.imageError=_ instanceof Error?_.message:"无法读取图片，请重新选择。")}).finally(()=>{t.imageRead===re&&(t.imageRead=void 0)});t.imageRead=re}me(),ie()}}Ll(e,()=>S,Le),r("[data-remove-photo]").onclick=()=>{t.imageRead=void 0,t.imageError="",t.imageUrl=t.filename=void 0,je(),ce.textContent="",ie(),g.focus({preventScroll:!0})},e.onsubmit=async G=>{if(G.preventDefault(),S||t.imageRead)return;if(L=!0,ie(),b.getAttribute("aria-disabled")==="true"){t.name.trim()?t.position.open?r("[data-map-canvas]").focus():t.manual?r("[data-manual-position] > summary").focus():r("[data-map-toggle]").focus():i.focus();return}const re=e.ownerDocument.activeElement;S=!0,t.saveError=k.textContent="",ie(),e.setAttribute("aria-busy","true"),e.inert=!0;try{if(o.kind==="edit"){const _=Oi(t,o.project,new Date().toISOString());_&&Object.keys(_).length&&await o.save(_)}else{const _=qc(t);_&&await o.save(_)}}catch(_){s.aborted||(t.saveError=k.textContent=_ instanceof Error?_.message:"提交失败，请重试。",k.scrollIntoView({block:"nearest"}))}finally{s.aborted||(S=!1,e.removeAttribute("aria-busy"),e.inert=!1,ie(),re instanceof HTMLElement&&e.contains(re)&&re.focus({preventScroll:!0}))}},je(),me(),ie()}function Xl(e,t){const a=e.viewScope.level==="all-projects"&&e.tree.projects.find(o=>o.id===t.projectId);return[a&&a.name,t.name].filter(Boolean).join(" / ")}function Mc(e,t){const a=t==="device"?"新增设备":"新建分组",o=us(e.tree,e.viewScope).map(s=>{const r=e.sortedBuildingFloors(s.id).reverse();return r.length?`<optgroup label="${n(Xl(e,s))}">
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
  </dialog>`}function Fc(e,t){const a=us(e.tree,e.viewScope),o=e.activeNav==="device_marking"?"选择楼层，在对应图纸上标记设备。":e.activeNav==="device_groups"?"选择楼层，查看设备分组。":"选择楼层，查看设备网络和同步状态。";function s(r){const i=e.buildingDevicesByFloor.get(r.id)??[];if(e.activeNav==="device_groups"){const d=t.get(r.id);return d===void 0?"分组信息未提供":`${d} 个分组`}if(e.activeNav==="device_network"){const d=i.filter(v=>v.category==="gateway").length;return i.length?`${d} 网关 · ${i.length-d} 末端`:"暂无设备"}return r.plan?i.length?`${i.filter(d=>d.planPoint).length} / ${i.length} 台已标记`:"已传图 · 暂无设备":"待上传楼层图"}return`<section class="dep-floor-directory" aria-label="按楼宇选择楼层"><h3>选择楼层</h3><p class="pacom-row-sub">${o}</p>
    ${a.map(r=>{const i=e.sortedBuildingFloors(r.id).reverse();return`<section class="dep-directory-building"><header><h4>${n(Xl(e,r))}</h4><span>${i.length} 个楼层</span></header>
        ${i.length?`<div class="dep-directory-floors">${i.map(d=>{const v=s(d);return`<button type="button" data-deploy-floor="${n(d.id)}" aria-label="${n(Pa(e.tree,d.id,!0))}，${n(v)}">
            <strong>${n(d.name)}</strong><small>${n(v)}</small></button>`}).join("")}</div>`:'<p class="pacom-row-sub">尚无可用楼层</p>'}</section>`}).join("")}
    ${a.length?"":'<p class="pacom-empty-state">当前范围尚无可用楼宇</p>'}</section>`}function Jl(e,t,a){const o=(s,r)=>`<button type="button" data-rail-scroll="${s}" aria-label="${r}">${Ae("chevron-down",12)}</button>`;return`<nav class="dep-floor-rail" aria-label="楼层选择器">${o("up","向上滚动楼层")}<div class="dep-rail-scroll"><div class="dep-rail-list" role="group" aria-label="选择楼层">${e.map(s=>`<button type="button" data-${a}="${n(s.id)}" data-rail-pick aria-label="${n(s.name)}" aria-pressed="${s.id===t}" tabindex="${s.id===t?0:-1}">${n(s.name.replace(/^(\d+)F$/i,"$1"))}</button>`).join("")}</div></div>${o("down","向下滚动楼层")}</nav>`}function _c(e,t){const a=e.location;if(!a?.confirmed||!Io(a)||!Yn(a.crs))return null;const o="".trim();if(!o)return null;const s=a.crs;if(o.includes("{lng}")||o.includes("{lat}"))return o.replaceAll("{lng}",encodeURIComponent(String(a.lng))).replaceAll("{lat}",encodeURIComponent(String(a.lat))).replaceAll("{name}",encodeURIComponent(e.name)).replaceAll("{crs}",encodeURIComponent(s));const r=o.includes("?")?"&":"?",i=new URLSearchParams({lng:String(a.lng),lat:String(a.lat),name:e.name,crs:s});return`${o}${r}${i}`}function Ui(e,t,a=1){if(!e.naturalWidth||!e.naturalHeight||!t.clientHeight||!t.clientWidth)return;const o=.85*a*Math.min(t.clientWidth/e.naturalWidth,t.clientHeight/e.naturalHeight);e.style.width=`${e.naturalWidth*o}px`,e.style.height="auto",e.dataset.fitReady="true"}function Dc(e,t){const a=e.querySelector(".dep-floor-workbench"),o=e.querySelector('[data-role="dep-stage"]'),s=e.querySelector(".dep-floor-rail"),r=s?.querySelector(".dep-rail-scroll"),i=Array.from(s?.querySelectorAll("[data-rail-pick]")??[]),d=i.find(k=>k.getAttribute("aria-pressed")==="true");if(!a&&!o&&!s)return()=>{};function v(){if(a){a.classList.toggle("is-detail-closed",!t.detail);const $=a.querySelector(".dep-fit-area");$&&a.querySelectorAll(".dep-zone-image img,.dep-boundary-map img").forEach(g=>Ui(g,$,t.floorZoom))}const k=o?.querySelector(".pacom-plan-img");k&&o&&Ui(k,o)}function m(k){if(!r)return;const $=r.getBoundingClientRect(),g=k.getBoundingClientRect();g.top<$.top?r.scrollTop+=g.top-$.top:g.bottom>$.bottom&&(r.scrollTop+=g.bottom-$.bottom)}s?.addEventListener("keydown",k=>{if(!(k.target instanceof HTMLButtonElement))return;const $=i.indexOf(k.target);if($<0)return;const g={ArrowUp:$-1,ArrowDown:$+1,Home:0,End:i.length-1}[k.key];if(g===void 0)return;k.preventDefault();const f=i[Math.max(0,Math.min(g,i.length-1))];i.forEach(S=>{S.tabIndex=S===f?0:-1}),f.focus({preventScroll:!0}),m(f)}),s?.querySelectorAll("[data-rail-scroll]").forEach(k=>k.onclick=()=>r?.scrollBy({top:(k.dataset.railScroll==="up"?-1:1)*Math.max(44,(r?.clientHeight??88)-44),behavior:"smooth"})),e.querySelectorAll("[data-spatial-zoom]").forEach(k=>k.onclick=()=>{t.floorZoom=k.dataset.spatialZoom==="reset"?1:Math.min(3,Math.max(.4,Math.round((t.floorZoom+Number(k.dataset.spatialZoom))*10)/10)),v()});const c=a?.querySelector("[data-floor-inspector]"),p=()=>{c&&(c.textContent=t.detail?"收起详情":"展开详情",c.setAttribute("aria-expanded",String(t.detail)))};c&&(c.onclick=()=>{t.detail=!t.detail,p(),v()},p());const w=new ResizeObserver(v);[a,a?.querySelector(".dep-fit-area"),o,r].forEach(k=>{k&&w.observe(k)});const b=new MutationObserver(()=>v());return a&&b.observe(a,{childList:!0,subtree:!0}),e.addEventListener("load",v,!0),v(),d&&m(d),()=>{w.disconnect(),b.disconnect(),e.removeEventListener("load",v,!0)}}function zc(){return`<div class="dep-spatial-tools" aria-label="画布工具"><button type="button" data-spatial-zoom="reset" aria-label="复位视角">${Ae("rotate-ccw",16)}</button><i aria-hidden="true"></i><button type="button" data-spatial-zoom="0.2" aria-label="放大">${Ae("plus",16)}</button><button type="button" data-spatial-zoom="-0.2" aria-label="缩小">${Ae("minus",16)}</button></div>`}function sn(e,t,a="layers",o="deployment",s=e){const r=o==="home"?"data-go-create-first-project":"data-open-new-proj";return`<section class="dep-first-project" aria-label="项目空状态">
    <span class="dep-first-icon" aria-hidden="true">${Ae(a,20)}</span>
    <h3>${s?"尚无项目":"暂无可访问的项目"}</h3>
    <p>${e?"创建项目后，即可创建楼宇并配置楼层。":"请联系机构管理员开通项目访问权限。"}</p>
    ${e&&t?`<button type="button" class="pacom-btn" ${r}="1">${Ae("plus",16)} 创建项目</button>`:o==="home"&&!e?'<button type="button" class="pacom-btn" data-go-account>查看账号与权限</button>':""}
  </section>`}function Ql(e,t=e.floorDevices){if(!t.length)return'<p class="pacom-empty-state">当前范围没有匹配设备</p>';const a=new Map(e.floorDevices.map(r=>[r.id,r])),o=new Set(t.map(r=>r.category==="gateway"?r.id:r.hardwareBinding?.gatewayId??"")),s=r=>{const i=ba(r.connectivity,!!r.hardwareBinding),d=r.hardwareBinding,v=[e.tree.projects.find(m=>m.id===r.projectId)?.name,e.tree.buildings.find(m=>m.id===r.buildingId)?.name,e.tree.floors.find(m=>m.id===r.floorId)?.name].filter(Boolean).join(" / ");return`<button type="button" class="dep-graph-node" data-topo-jump="${n(r.id)}"><strong>${n(r.name)}</strong>${r.category==="gateway"?`<small>${n(v)}</small>`:""}<span>${n(e.getZoneLabel(r.logicalZoneId))} · ${n(i.label)}</span><small>${n(d?[d.protocol.toUpperCase(),d.networkAddress,d.portOrChannel].filter(Boolean).join(" / "):"待绑定")}</small></button>`};return`<div class="dep-binding-graph" aria-label="当前设备硬件绑定">${[...o].map(r=>{const i=a.get(r),d=t.filter(v=>v.category!=="gateway"&&(v.hardwareBinding?.gatewayId??"")===r);return`<div class="dep-graph-branch"><div class="dep-graph-root">${i?s(i):'<span class="dep-unknown-node">上游网关待登记</span>'}</div><ul class="dep-graph-targets">${d.map(v=>`<li data-binding-to="${n(v.id)}" class="${v.connectivity==="offline"?"is-offline":""}">${s(v)}</li>`).join("")}</ul></div>`}).join("")}</div>`}function gs(e,t,a,o){return`<div class="dep-review-switch pacom-tabs" role="group" aria-label="${n(e)}">${a.map(([s,r])=>`<button type="button" class="pacom-tab" data-${t}="${n(s)}" aria-pressed="${s===o}">${n(r)}</button>`).join("")}</div>`}function Vi(e,t,a){return e?t?"":`disabled title="${n(a)}"`:'disabled title="当前角色为只读权限"'}function Tc(e){const{tree:t,canEdit:a,caps:o,viewScope:s}=e;if(!t.projects.length)return sn(a,o.spatial,"plug");const r=On(e.connections,s,e.session.scope),i=s.level==="all-projects"?t.projects.length:1,d=i-e.unreadConnectionProjects,v=e.unreadConnectionProjects>0,m=v?`<div class="pacom-alert-banner" role="status">已读取 ${d} / ${i} 个项目的通道。${d?"下方为已读取项目的小计。":"当前无法确定通道和点位数量。"} <button type="button" class="pacom-btn" data-retry-connections>重新读取</button></div>`:"",c=K=>[t.projects.find(oe=>oe.id===K.projectId)?.name,t.buildings.find(oe=>oe.id===K.buildingId)?.name,t.floors.find(oe=>oe.id===K.floorId)?.name].filter(Boolean).join(" / "),p=K=>n(Ur(K,s.level==="floor"?t.floors.find(oe=>oe.id===K.floorId)?.name:void 0)),w=e.connSearch.trim().toLowerCase(),b=r.filter(K=>(e.connStatusFilter==="all"||(e.connStatusFilter==="attention"?rs(K):e.connStatusFilter===K.status))&&[K.name,K.protocol,K.endpoint,c(K)].some(oe=>oe.toLowerCase().includes(w))),k=r.filter(rs),$=b.find(K=>K.id===e.expandedConnId),g=[...e.buildingDevicesByFloor.values()].flat(),f=Vi(a,o.manageConnections,"接入服务尚未提供编辑能力"),S=Vi(a,e.canDiagnose,"诊断服务尚未接通"),L=K=>{const oe=Ec(K,g);return oe.length?oe.map(ue=>`<div class="pacom-setting-row"><div><strong>${n(ue.pointName)}</strong><div>${n(ue.deviceName)} · ${n(ue.value)} · ${n(ue.lastSeen||"暂无采样时间")}${ue.quality==="delayed"?" · 过期":""}</div></div>${ue.deviceId?`<button class="pacom-btn" data-conn-jump-dev="${n(ue.deviceId)}" data-conn-jump-floor="${n(g.find(je=>je.id===ue.deviceId)?.floorId??"")}">定位设备</button>`:""}</div>`).join(""):'<p class="pacom-row-sub">尚无点位映射</p>'},te=K=>`<div class="dep-conn-ops"><button type="button" class="pacom-btn" data-ping-conn="${n(K.id)}" ${S}>测通</button><button class="pacom-btn" data-toggle-conn-row-menu="${n(K.id)}" aria-label="更多通道操作" aria-expanded="${e.connMenuOpenId===K.id}">更多</button>${e.connMenuOpenId===K.id?`<div class="dep-conn-actions"><button class="pacom-btn" data-copy-endpoint="${n(K.id)}" data-endpoint-val="${n(K.endpoint)}">复制端点</button><button class="pacom-btn" data-edit-conn="${n(K.id)}" ${f}>编辑</button><button class="pacom-btn" data-del-conn="${n(K.id)}" ${f}>删除</button></div>`:""}</div>`,pe=K=>`<span class="pacom-badge ${Qo[K.status]?.cls}">${Qo[K.status]?.label??"未知"}</span>`,fe=K=>r.reduce((oe,ue)=>oe+ue[K],0),le=`<div class="pacom-table-wrap dep-conn-table-wrap"><table class="pacom-table"><thead><tr><th>通道</th><th>协议</th><th>端点</th><th>登记点数</th><th>状态</th><th>操作</th></tr></thead><tbody>${b.map(K=>`<tr><td><strong>${p(K)}</strong>${s.level!=="floor"?`<small>${n(c(K))}</small>`:""}</td><td>${n(K.protocol.toUpperCase())}</td><td>${n(K.endpoint)}</td><td>${K.collectedPoints} 采集 / ${K.calculatedPoints} 计算</td><td>${pe(K)}</td><td><button class="pacom-btn" data-expand-conn="${n(K.id)}" aria-expanded="${$?.id===K.id}">点位</button>${te(K)}</td></tr>${$?.id===K.id?`<tr class="pacom-table-detail-row"><td colspan="6">${L(K)}</td></tr>`:""}`).join("")}</tbody></table></div>`,ie=`<div class="dep-review-split"><div class="dep-connection-graph">${b.map(K=>{const oe=g.find(ue=>ue.id===K.gatewayId);return`<div class="dep-channel-path" data-channel="${n(K.id)}" data-state="${n(K.status)}"><span class="dep-graph-node ${oe?"":"is-unknown"}">${n(oe?.name??"网关映射待建立")}</span><i></i><button class="dep-graph-node" data-select-topo-conn="${n(K.id)}" aria-pressed="${$?.id===K.id}"><strong>${p(K)}</strong><small>${n(K.protocol.toUpperCase())} · ${n(K.endpoint)}</small>${pe(K)}</button><i></i><span class="dep-graph-node ${K.pointMappings?.length?"":"is-unknown"}">${K.pointMappings?.length?`已映射 ${K.pointMappings.length} 个点位`:"点位映射待建立"}</span></div>`}).join("")}</div>${$?`<aside class="dep-review-detail"><button class="pacom-btn dep-close-detail" data-expand-conn="${n($.id)}" aria-label="关闭通道详情">×</button><h3>${p($)}</h3><p>${n(c($))}</p><p>端点　${n($.endpoint)}</p><p>最近心跳　${n($.lastHeartbeatAt||"暂无记录")}</p>${L($)}${te($)}${a?"":"<p>只读权限，可查看通道和点位。</p>"}</aside>`:""}</div>`;return`${m}<div class="dep-summary-strip"><span>通道连通 <b>${d?`${r.filter(K=>K.status==="connected").length} / ${r.length}`:"未知"}</b></span><span>登记采集点 <b>${d?fe("collectedPoints"):"未知"}</b></span><span>登记计算点 <b>${d?fe("calculatedPoints"):"未知"}</b></span></div>
    ${k.length?`<div class="dep-issue-line">${k.length} 条连接需检查 <button class="pacom-btn" data-inspect-connection="${n(k[0].id)}">查看异常连接</button></div>`:""}
    <div class="dep-review-toolbar">${gs("接入视图","conn-view",[["list","清单"],["topology","拓扑"]],e.connViewMode)}<input class="pacom-input" type="search" data-conn-search placeholder="搜索通道或端点" aria-label="搜索通道或端点" value="${n(e.connSearch)}"><select class="pacom-select" data-conn-status-filter aria-label="通道状态">${["all","attention","connected","degraded","disconnected","pending"].map(K=>`<option value="${K}" ${e.connStatusFilter===K?"selected":""}>${K==="attention"?"异常（降级或断开）":Qo[K]?.label??"全部状态"}</option>`).join("")}</select></div>
    ${b.length?e.connViewMode==="list"?le:ie:`<div class="pacom-empty-state">${d?v?"已读取的结果中没有匹配通道":"当前范围没有匹配通道":"通道列表暂时不可用"}</div>`}`}function $n(e){const t=e.viewScope;return us(e.tree,t).flatMap(o=>e.sortedBuildingFloors(o.id).slice().reverse()).filter(o=>e.session.scope.allowedFloorIds.includes(o.id)&&(t.level!=="floor"||o.id===t.floorId))}function Hi(e){const t=e.viewScope;return t.level==="all-projects"?"全部授权项目":[e.tree.projects.find(a=>a.id===t.projectId)?.name,t.level!=="project"&&e.tree.buildings.find(a=>a.id===t.buildingId)?.name,t.level==="floor"&&e.tree.floors.find(a=>a.id===t.floorId)?.name].filter(Boolean).join(" / ")}function Rc(e){const{tree:t,caps:a}=e,o=e.canEdit&&!e.session.scope.allowedZoneIds?.length;if(t.projects.length===0)return sn(o,a.spatial,"clipboard-check");const s=$n(e),r=q=>Pa(t,q,e.viewScope.level==="all-projects"),i=e.buildingDeliveries.filter(q=>s.some(B=>B.id===q.floorId)),d=new Map(s.map(q=>[q.id,Wn(e,q.id)])),v=s.filter(q=>!d.get(q.id)?.deferred),m=s.length-v.length,c=v.filter(q=>!!q.plan).length,p=v.filter(q=>d.get(q.id)?.deviceLoadState==="loaded"),w=v.length-p.length,b=p.flatMap(q=>e.buildingDevicesByFloor.get(q.id)??[]),k=b.filter(q=>!!q.planPoint).length,$=b.filter(q=>q.connectivity==="online").length,g=b.filter(q=>q.physicalInstalled&&!!q.hardwareBinding).length,f=p.filter(q=>d.get(q.id)?.deviceCount),S=f.filter(q=>e.edgeSyncByFloor[q.id]?.lastSyncedAt&&!e.edgeSyncByFloor[q.id]?.dirty).length,L=f.filter(q=>!!d.get(q.id)?.fttRecord).length,te=p.filter(q=>!d.get(q.id)?.deviceCount),pe=`${f.length} 层已有登记设备 · ${te.length} 层待登记`,fe=w?[p.length?`已读 ${p.length} 层中，${pe}`:"设备登记状态待核实",`${w} 层读取失败/无权`].join(" · "):pe,le=new Map(s.map(q=>[q.id,Kl(e,q.id,d.get(q.id))])),ie=v.filter(q=>le.get(q.id)?.curDelivery?.status==="delivered").length,K=v.filter(q=>le.get(q.id)?.curDelivery?.status==="frozen").length,oe=v.filter(q=>d.get(q.id)?.readyForFormalFreeze&&!le.get(q.id)?.curDelivery).length,ue=[];oe>0&&ue.push(`待冻结 ${oe} 层`),K>0&&ue.push(`待签收 ${K} 层`),ie>0&&ue.push(`已交付 ${ie} 层`);const je=e.acceptanceFilter,ce=je==="active"?f:je==="pending"?te:s,me=[["底图",c,v.length,"层"],["设备标记",k,b.length,"台"],["现场核验",g,b.length,"台"],["设备在线",$,b.length,"台"],["边缘同步",S,f.length,"层"],["全层自检",L,f.length,"层"],["签收交付",ie,v.length,"层"]],Le=f.flatMap(q=>(e.buildingDevicesByFloor.get(q.id)??[]).flatMap(B=>{const U=B.planPoint?!B.hardwareBinding||!B.physicalInstalled?"待绑定或复核":B.connectivity!=="online"?"待恢复连接":"":"待标记";return U?[{floor:q,device:B,problem:U}]:[]})),G=f.find(q=>!le.get(q.id)?.curDelivery)??f.find(q=>le.get(q.id)?.curDelivery?.status==="frozen")??v[0],re=()=>{if(!G)return"";const q=n(G.id),B=(Ie,nt)=>`<div class="dep-issue-line"><span>下一步 · ${n(r(G.id))}</span><button class="pacom-btn pacom-btn--primary" ${nt}>${n(Ie)}</button></div>`,U=d.get(G.id),Y=le.get(G.id)?.curDelivery;if(U.deviceLoadState!=="loaded")return U.deviceLoadState==="forbidden"?'<p class="pacom-row-sub">当前账号无权读取设备，请联系项目管理员。</p>':B("重新读取设备",'data-refresh-dep="1"');if(Y?.status==="delivered")return"";if(Y)return B("查看交付快照",`data-open-snapshot="${n(Y.batch.id)}"`);if(!o)return"";if(!U.hasPlan||U.blockers.some(Ie=>Ie.includes("边界")||Ie.includes("轮廓")))return B("查看楼层配置",`data-matrix-nav="project_config" data-matrix-floor="${q}"`);if(U.planAlert)return B("核对换图点位",`data-matrix-nav="device_marking" data-matrix-floor="${q}"`);const ve=Le.find(Ie=>Ie.floor.id===G.id);return ve?B(`处理 ${ve.device.name}`,`data-matrix-nav="device_marking" data-matrix-floor="${q}" data-matrix-device="${n(ve.device.id)}"`):U.deviceCount?U.syncDirty?B("检查边缘同步",`data-matrix-nav="device_network" data-matrix-floor="${q}"`):!U.fttRecord&&e.canDiagnose?B("执行全层自检",`data-floor-ftt="${q}"`):U.readyForFormalFreeze?B("冻结本层基线",`data-open-freeze-floor="${q}"`):"":B("登记设备",`data-matrix-nav="device_marking" data-matrix-floor="${q}"`)},_=e.batchFttResult&&s.some(q=>q.id===e.batchFttResult?.floorId)&&!e.planChangeAlerts[e.batchFttResult.floorId]&&!e.edgeSyncByFloor[e.batchFttResult.floorId]?.dirty&&(e.batchFttResult.failed>0||e.floorFttRecords[e.batchFttResult.floorId])?e.batchFttResult:null;return`
    <div class="dep-review-toolbar"><span class="dep-range-summary">${new Set(s.map(q=>q.buildingId)).size} 栋楼宇 · ${s.length} 个楼层</span>${gs("配置进度视图","progress-view",[["checks","配置进度"],["history","交付与签收"]],e.progressView)}</div>
    ${e.progressView==="checks"?`
    <div class="dep-progress-card"><h3>本期部署进度</h3><p class="pacom-row-sub">本期纳入 ${v.length} 层 · 暂缓 ${m} 层 · ${fe}</p>
    <div class="dep-progress-steps">${me.map(([q,B,U,Y])=>{const ve=w>0&&q!=="底图",Ie=ve?p.length&&U&&q!=="签收交付"?`已读 ${B} / ${U} ${Y} · 部分楼层未读取`:"数据未读全":U?`${B} / ${U} ${Y}`:"不适用";return`<div><span>${q}</span><strong>${Ie}</strong>${U&&!ve?`<progress aria-label="${q}" value="${B}" max="${U}"></progress>`:""}</div>`}).join("")}</div>
    </div>
    ${e.viewScope.level==="floor"?re():""}
    ${Le.length?`<section class="dep-section-card"><h3>待处理设备 <span class="pacom-row-sub">${Le.length} 台</span></h3>${Le.map(({floor:q,device:B,problem:U})=>`<button class="dep-blocker-row" data-matrix-nav="device_marking" data-matrix-floor="${n(q.id)}" data-matrix-device="${n(B.id)}"><strong>${n(B.name)}</strong><span>${n(r(q.id))} · ${U}</span>${Ae("chevron-right",14)}</button>`).join("")}</section>`:""}
    ${_?`<div class="pacom-banner ${_.failed===0?"pacom-banner--ok":"pacom-banner--critical"}">
            <div class="pacom-banner-text">
              <span class="pacom-banner-title">最近全层自检（${e.isDemoMode?"演示模拟回读":"FTT"} ｜ ${n(_.floorName)} ｜ ${_.ranAt}）</span>
              <span class="pacom-banner-sub">通过 ${_.passed}/${_.total} 台${_.failedNames.length?` ｜ 异常：${n(_.failedNames.join("、"))}`:e.isDemoMode?" ｜ 演示环境验证通过，允许正式冻结":" ｜ 已完成状态回读与安全复位"}</span>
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
          ${[["all","全部楼层",s.length],["active","已登记设备",f.length],["pending","待登记设备",te.length]].map(([q,B,U])=>{const Y=q==="all"||!w?U:p.length?`已读 ${U}`:"待核实";return`<button type="button" class="pacom-tab" role="tab" aria-selected="${je===q}" id="dep-accept-tab-${q}" aria-controls="dep-accept-floor-panel" data-acc-filter="${q}">${B} ${Y}</button>`}).join("")}
        </div>
      </div>

          <div class="pacom-table-card" role="tabpanel" id="dep-accept-floor-panel" aria-labelledby="dep-accept-tab-${je}">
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
                  ${ce.length===0?`<tr><td colspan="7"><div class="pacom-empty-state" style="padding:32px 16px;">${w&&je!=="all"?"<strong>已读范围内暂无匹配楼层</strong><span>切换至全部楼层可查看尚未核实的记录。</span>":"<strong>当前筛选无楼层</strong><span>可切换至全部楼层，或在项目配置中创建楼宇和楼层。</span>"}</div></td></tr>`:ce.map(q=>{const B=e.buildingDevicesByFloor.get(q.id)??[],U=t.zones.filter(z=>z.floorId===q.id),Y=d.get(q.id),ve=B.some(z=>z.connectivity!=="online"&&!nn(z)),Ie=ve?"device_list":"device_network",nt=le.get(q.id),Q=nt.curDelivery,se=e.buildingDeliveries.find(z=>z.floorId===q.id&&z.status!=="draft"),Je=nt.label,Me=nt.cls,X=a.deferredFloors&&!Q;return`
                              <tr style="${Y.deferred?"opacity:0.65;":""}">
                                <td>
                                  <div class="dep-matrix-floor-head">
                                    <strong>${n(r(q.id))}</strong>
                                    <span class="pacom-row-sub">${q.areaSqm?`${q.areaSqm} m²`:"待补面积"}</span>
                                  </div>
                                  ${nt.currentVersionTag?`<div class="pacom-row-sub dep-nowrap">${n(nt.currentVersionTag)}</div>`:se?`<div class="pacom-row-sub dep-nowrap">历史 ${n(se.versionTag)}</div>`:""}
                                </td>
                                <td>
                                  <button type="button" class="dep-matrix-btn" data-matrix-nav="project_config" data-matrix-floor="${n(q.id)}">
                                    <span class="pacom-dot ${Y.planAlert?"pacom-dot--warning":Y.hasPlan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                    <span>${Y.planAlert?"换图待核对":Y.hasPlan?`已传图 ｜ ${U.length} 区`:"待传底图"}</span>
                                  </button>
                                </td>
                                <td>
                                  ${Y.deviceLoadState!=="loaded"?`<span class="pacom-row-sub" style="color:var(--pacom-status-critical);">${Y.deviceLoadState==="forbidden"?"无权查看":"读取失败"}</span>`:`<button type="button" class="dep-matrix-btn" data-matrix-nav="device_marking" data-matrix-floor="${n(q.id)}">
                                        <span class="pacom-dot ${B.length>0&&Y.placedCount===B.length&&!Y.planAlert?"pacom-dot--online":B.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${B.length>0?`${Y.placedCount}/${B.length}`:o?"登记设备":"暂无设备"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  ${Y.deviceLoadState!=="loaded"?'<span class="pacom-row-sub">—</span>':`<button type="button" class="dep-matrix-btn" ${B.length?"":"disabled"} data-matrix-nav="${Ie}" data-matrix-floor="${n(q.id)}" ${ve?'data-matrix-offline="1"':""}>
                                        <span class="pacom-dot ${B.length>0&&Y.onlineCount===B.length?"pacom-dot--online":B.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${B.length>0?`${Y.onlineCount}/${B.length}`:"—"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  ${Y.deviceLoadState!=="loaded"?'<span class="pacom-row-sub">—</span>':`<button type="button" class="dep-matrix-btn" ${B.length?"":"disabled"} data-matrix-nav="device_list" data-matrix-floor="${n(q.id)}">
                                        <span class="pacom-dot ${B.length>0&&Y.boundVerifiedCount===B.length?"pacom-dot--online":B.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${B.length>0?`${Y.boundVerifiedCount}/${B.length}`:"—"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  <span class="pacom-badge ${Me}" title="${n(Y.blockers.join("；"))}">${Je}</span>
                                </td>
                                <td>
                                  <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                    ${X?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-toggle-defer-floor="${n(q.id)}" data-defer-next="${Y.deferred?"0":"1"}" ${o?"":'disabled title="当前角色为只读权限"'}>${Y.deferred?"恢复纳入":"暂缓本期"}</button>`:""}
                                    ${!Y.deferred&&B.length>0?`
                                        <button type="button" class="pacom-btn pacom-btn--sm" data-floor-ftt="${n(q.id)}" ${!o||!e.canDiagnose||Y.blockers.some(z=>!z.includes("FTT"))?`disabled title="${n(Y.blockers.filter(z=>!z.includes("FTT")).join("、")||"当前无法执行自检")}"`:""}>自检</button>
                                        ${Q?.status==="delivered"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${n(Q.batch.id)}">查看交付</button>`:Q?.status==="frozen"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${n(Q.batch.id)}">${en(e,Q.batch).canSignOff&&a.signOffDelivery?"去签收":"查看快照"}</button>`:`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-freeze-floor="${n(q.id)}" ${o?"":'disabled title="当前角色为只读权限"'}>${Y.readyForFormalFreeze?"冻结":"留档"}</button>`}`:""}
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
          ${xn("冻结、留档与签收说明","存在待补项时仅可保存「阶段留档」；本期楼层完成底图、点位、绑定、连通、同步及逐台自检后可生成「已冻结」正式基线；正式基线可查看逐设备不可变快照并由接收方执行「签收交付（已交付）」。")}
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
              ${i.length===0?'<tr><td colspan="6"><div class="pacom-empty-state" style="padding:28px 16px;"><strong>当前范围暂无交付冻结或阶段留档记录</strong><span>完成设备核验与全层自检后，可从配置进度冻结当前楼层。</span></div></td></tr>':i.map(q=>{const B=r(q.floorId),U=en(e,q),Y=e.deliverySnapshotMetaMap[q.id];return`
                          <tr style="${U.superseded?"opacity:0.72;":""}">
                            <td>
                              <div style="font-weight:450;">${n(q.versionTag)}</div>

                            </td>
                            <td>${n(B)}</td>
                            <td><strong>${q.verifiedCount}</strong> / ${q.deviceCount} 台</td>
                            <td>
                              <div>${n(q.frozenBy)}${U.isRejected&&Y?.rejectedBy?` → ${n(Y.rejectedBy)}退回`:""}</div>
                              <div class="pacom-row-sub">${n(q.note??"—")}</div>
                            </td>
                            <td><span class="pacom-badge ${U.badgeCls}">${U.badgeLabel}</span><div class="pacom-row-sub">${U.actionLabel} · ${n(U.validityLabel)}</div>${q.status==="frozen"&&(U.missingEvidence||U.superseded)?"<strong>历史冻结 · 当前不可签收</strong>":""}</td>
                            <td>
                              <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                ${U.canSignOff&&a.signOffDelivery?`<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" data-open-snapshot="${n(q.id)}">去签收</button>`:`<button type="button" class="pacom-btn pacom-btn--sm" data-open-snapshot="${n(q.id)}">${q.status==="delivered"?"查看交付":"查看快照"}</button>`}
                              </div>
                            </td>
                          </tr>`}).join("")}
            </tbody>
          </table>
        </div>
      </div>
    </section>`}
  `}function Wi(e,t){if(!(t instanceof HTMLElement)||!e.contains(t))return;const a=[...t.attributes].find(s=>s.name==="name"||s.name.startsWith("data-"))??[...t.attributes].find(s=>["id","aria-label","type"].includes(s.name));if(!a)return;const o=`${t.localName}[${CSS.escape(a.name)}="${CSS.escape(a.value)}"]`;return{selector:o,index:[...e.querySelectorAll(o)].indexOf(t)}}function Ds(e,t){const a=t&&e.querySelectorAll(t.selector)[t.index];return!a||a.matches(":disabled")||!a.getClientRects().length?!1:(a.focus({preventScroll:!0}),a===document.activeElement)}function Bc(e){const t=new Map,a=()=>[...e.querySelectorAll("dialog[data-modal-scrim], dialog[data-lightbox-scrim]")],o=s=>s?.getAttribute("aria-label")??"";return function(){const r=a().filter(b=>b.open),i=r.at(-1),d=document.activeElement,v=Wi(i??e,d),m=d?.closest('[role="tab"]')?.closest('[role="tablist"]')?.getAttribute("aria-label"),c=d?.closest("[popover]")?.id,p=c?e.querySelector(`[popovertarget="${CSS.escape(c)}"]`):d?.closest('[role="menu"]')?.closest(".dep-l2-more-wrap")?.querySelector("[data-toggle-l2-more]"),w=Wi(e,p??null);return function(){if(!e.isConnected)return;const k=a(),$=k.at(-1),g=i&&!k.some(S=>o(S)===o(i)),f=g?t.get(o(i)):void 0;for(const S of r)k.some(L=>o(L)===o(S))||t.delete(o(S));$&&!r.some(S=>o(S)===o($))&&t.set(o($),w??v);for(const S of k)r.some(L=>o(L)===o(S))&&S.setAttribute("data-redrawn",""),S.showModal();if($){if(g&&Ds($,f)||o($)===o(i)&&Ds($,v))return;($.querySelector('[autofocus], input:not(:disabled):not([type="hidden"]):not([type="file"]):not([type="checkbox"]):not([type="radio"]), select:not(:disabled), textarea:not(:disabled)')??$.querySelector("button:not(:disabled)"))?.focus({preventScroll:!0})}else g?Ds(e,f)||(e.querySelector("[data-open-new-proj]:not(:disabled)")??e.querySelector("[data-project-config-heading]")??e.querySelector('.pacom-unified-item[aria-current="true"]'))?.focus({preventScroll:!0}):m&&e.querySelector(`[role="tablist"][aria-label="${CSS.escape(m)}"]`)?.querySelector('[role="tab"][aria-selected="true"]')?.focus({preventScroll:!0})}}}function Pc(e,t){const a=[...t.querySelectorAll("dialog:modal")].at(-1);if(!a||e.key!=="Tab")return;const o=[...a.querySelectorAll("button, input, select, textarea, a[href], summary, [tabindex]")].filter(i=>i.tabIndex>=0&&!i.matches(":disabled")&&i.getClientRects().length&&getComputedStyle(i).visibility==="visible"),s=o[0],r=o.at(-1);(!a.contains(document.activeElement)||document.activeElement===(e.shiftKey?s:r))&&(e.preventDefault(),(e.shiftKey?r:s)?.focus())}function Hn(e,t){return e==="roof"?{kind:e,level:Xt.roofLevel,name:"RF"}:e==="below"?{kind:e,level:-t,name:`B${t}`}:{kind:e,level:t,name:`${t}F`}}function Zi(e){if(e==="RF")return Hn("roof",Xt.roofLevel);const t=/^(\d+)F$/.exec(e),a=/^B(\d+)$/.exec(e),o=t??a;if(!o)return null;const s=Number(o[1]),r=t?"above":"below";return!Number.isSafeInteger(s)||s<1||s>Xt[r]?null:Hn(r,s)}function ds(e){if(e.floorMode!=="whole"&&e.floorMode!=="selected")return{ok:!1,field:"floorMode",error:"请选择整栋或指定楼层。"};const t=[];if(e.floorMode==="whole"){const a=e.above.trim(),o=e.below.trim();if(!/^\d+$/.test(a)||Number(a)>Xt.above)return{ok:!1,field:"above",error:`地上层数请填写 0–${Xt.above} 的整数；仅管理地下楼层时填 0。`};if(o&&(!/^\d+$/.test(o)||Number(o)>Xt.below))return{ok:!1,field:"below",error:`地下层数请填写 0–${Xt.below} 的整数，未填写表示无地下楼层。`};for(let s=1;s<=Number(a);s+=1)t.push(Hn("above",s));for(let s=1;s<=Number(o);s+=1)t.push(Hn("below",s));if(e.hasRoof&&t.push(Hn("roof",Xt.roofLevel)),!t.length)return{ok:!1,field:"above",error:"请至少设置一个地上、地下或屋顶楼层。"}}else{const a=e.selectedFloors.normalize("NFKC").trim().toUpperCase();if(!a)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"};if(a.length>4096)return{ok:!1,field:"selectedFloors",error:"楼层输入过长，请缩短后重试。"};const s=a.replace(/\s*[-~～—–至]\s*/g,"-").split(/[\s,，、;；]+/).filter(Boolean);if(s.length>Xt.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${Xt.total} 个楼层。`};const r=new Set;for(const i of s){const d=i.split("-"),v=Zi(d[0]??""),m=d.length===2?Zi(d[1]??""):null;if(!v||d.length>2||d.length===2&&(!m||v.kind!==m.kind||v.kind==="roof"))return{ok:!1,field:"selectedFloors",error:`“${i}”不是有效楼层。支持 1F–${Xt.above}F、B1–B${Xt.below}、RF；范围请使用同类楼层，如 7F-9F。`};const c=[];if(m){const p=Math.min(Math.abs(v.level),Math.abs(m.level)),w=Math.max(Math.abs(v.level),Math.abs(m.level));for(let b=p;b<=w;b+=1)c.push(Hn(v.kind,b))}else c.push(v);for(const p of c){if(r.has(p.name))return{ok:!1,field:"selectedFloors",error:`楼层 ${p.name} 重复，请删除重复项或重叠范围。`};r.add(p.name),t.push(p)}if(t.length>Xt.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${Xt.total} 个楼层。`}}if(!t.length)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"}}return t.sort((a,o)=>a.level-o.level),{ok:!0,floors:t,aboveFloors:Math.max(0,...t.filter(a=>a.kind==="above").map(a=>a.level)),belowFloors:Math.max(0,...t.filter(a=>a.kind==="below").map(a=>-a.level)),hasRoof:t.some(a=>a.kind==="roof")}}function Wa(e){return e?`<div class="dep-modal-error" role="alert">${n(e)}</div>`:""}function Gi(e,t){const a=e==="proj"?"项目":"楼宇";return`<section class="dep-object-danger" aria-label="危险操作">
    <div><strong class="dep-field-label">危险操作</strong><p id="dep-delete-reason-${e}" class="pacom-row-sub" data-delete-reason role="status" tabindex="-1"></p></div>
    <div><button type="button" class="pacom-btn" data-retry-object-inventory hidden>重新核查</button>
    <button type="button" class="pacom-btn pacom-btn--danger" data-delete-${e}="${n(t)}" aria-describedby="dep-delete-reason-${e}" disabled>删除${a}</button></div>
  </section>`}function er(e){if(!e.floorMode)return'<span class="pacom-row-sub">选择管理范围后，预览将创建的楼层。</span>';const t=ds(e);return t.ok?`<span class="dep-field-label">将创建 ${t.floors.length} 个楼层</span>
    <div class="pacom-row-sub" style="overflow-wrap:anywhere; max-height:112px; overflow-y:auto;">${n(t.floors.map(a=>a.name).join("、"))}</div>`:`<span class="pacom-row-sub">${n(t.error)}</span>`}const Ki=new WeakSet;function Oc(e){if(!e.matches("[data-create-bld]")||Ki.has(e))return;Ki.add(e);const t=s=>e.querySelector(`[name="${s}"]`)?.value??"",a=()=>{const s=e.querySelector('[name="bFloorMode"]:checked')?.value,r=s==="whole"||s==="selected"?s:"",i=e.dataset.floorPlanReadonly==="true",d={floorMode:r,above:t("bAbove"),below:t("bBelow"),hasRoof:e.querySelector('[name="bRoof"]')?.checked??!1,selectedFloors:t("bSelectedFloors")};e.querySelectorAll("[data-project-floor-panel]").forEach(p=>{const w=p.dataset.projectFloorPanel===r;p.hidden=!w,p.querySelectorAll("input").forEach(b=>{b.disabled=i||!w,b.required=w&&(b.name==="bAbove"||b.name==="bSelectedFloors"),b.removeAttribute("aria-invalid")})});const v=ds(d);if(!v.ok&&r){const p={floorMode:"bFloorMode",above:"bAbove",below:"bBelow",selectedFloors:"bSelectedFloors"}[v.field];e.querySelector(`[name="${p}"]`)?.setAttribute("aria-invalid","true")}const m=e.querySelector("[data-project-floor-preview]"),c=er(d);m&&m.innerHTML!==c&&(m.innerHTML=c)},o=s=>{s.target instanceof HTMLInputElement&&s.target.matches("[data-project-floor-input]")&&a()};e.addEventListener("input",o),e.addEventListener("change",o),a()}function Nc(e){const{tree:t,canEdit:a,caps:o}=e,s=[];let r="";const i=t.projects.find(m=>m.id===e.activeProjectId)??t.projects[0]??null,d=t.buildings.find(m=>m.id===e.activeBuildingId)??(i?t.buildings.find(m=>m.projectId===i.id):null)??null;if(e.showNewProjectModal&&e.registration&&s.push(Ni(e.registration,e.organizationName??e.session.orgName??"")),e.showEditProjectModal&&e.registration&&i&&s.push(Ni(e.registration,e.organizationName??e.session.orgName??"",{project:i,profileOnly:!e.session.scope.canEditDeployment&&e.session.scope.projectProfileWriteIds?.includes(i.id),deleteSection:e.session.scope.canEditDeployment?Gi("proj",i.id):"",error:e.modalError})),e.showNewBuildingModal&&i){const m=e.bldFormDraft,c={floorMode:m?.floorMode??"",above:m?.above??"",below:m?.below??"",hasRoof:m?.hasRoof??!1,selectedFloors:m?.selectedFloors??""},p=a&&o.createBuilding,w=p?"":"disabled",b=p&&c.floorMode==="whole"?"":"disabled",k=p&&c.floorMode==="selected"?"":"disabled";s.push(`
      <dialog class="dep-modal-scrim reg-dialog" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="创建楼宇">
        <form class="dep-modal-card dep-object-form reg-form dep-building-form" data-create-bld="${n(i.id)}" data-floor-plan-readonly="${!p}">
          <div class="dep-modal-head">
            <div><h3 class="dep-modal-title">创建楼宇</h3><p class="reg-org">所属项目　${n(i.name)}</p></div>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ae("x",16)}</button>
          </div>
          <div class="dep-modal-body"><div class="reg-fields">
            <div class="dep-modal-error" data-object-error role="alert">${n(e.modalError)}</div>
            <div>
              <label class="dep-field"><span class="dep-field-label">楼宇名称</span><input class="pacom-input" name="bName" value="${n(m?.name??"")}" required ${w} /></label>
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
                <label class="dep-field"><span class="dep-field-label">地上层数</span><input class="pacom-input" name="bAbove" type="number" min="0" max="${Xt.above}" step="1" placeholder="填写实际层数" value="${n(c.above)}" data-project-floor-input="1" aria-describedby="new-building-floor-preview" ${c.floorMode==="whole"?"required":""} ${b} /></label>
                <label class="dep-field"><span class="dep-field-label">地下层数</span><input class="pacom-input" name="bBelow" type="number" min="0" max="${Xt.below}" step="1" placeholder="留空表示无地下楼层" value="${n(c.below)}" data-project-floor-input="1" aria-describedby="new-building-floor-preview" ${b} /></label>
              </div>
              <label style="display:inline-flex; align-items:center; gap:8px; margin-top:12px; font-size:14px; cursor:pointer;"><input type="checkbox" name="bRoof" data-project-floor-input="1" ${c.hasRoof?"checked":""} ${b} />包含屋顶层（RF）</label>
            </div>
            <div data-project-floor-panel="selected" ${c.floorMode==="selected"?"":"hidden"}>
              <label class="dep-field"><span class="dep-field-label">管理楼层</span><input class="pacom-input" name="bSelectedFloors" value="${n(c.selectedFloors)}" placeholder="如：7F、9F 或 B1、7F-9F、RF" maxlength="4096" data-project-floor-input="1" aria-describedby="new-building-floor-format new-building-floor-preview" ${c.floorMode==="selected"?"required":""} ${k} /></label>
              <span id="new-building-floor-format" class="pacom-row-sub">多个楼层用顿号或逗号分隔，连续楼层可写为 7F-9F。只管理半层时，建档后在楼层图上圈定边界。</span>
            </div>
            <div id="new-building-floor-preview" data-project-floor-preview="1" role="status" aria-live="polite" aria-atomic="true" style="display:grid; gap:4px;">${er(c)}</div>
<label class="dep-field"><span class="dep-field-label">总建筑面积（m²）</span><input class="pacom-input" name="bArea" type="number" min="0.1" step="0.1" placeholder="填写实际建筑面积" value="${n(m?.area??"")}" ${w} /></label>
            <label class="dep-field"><span class="dep-field-label">地上标准层面积（m²）</span><input class="pacom-input" name="bStdFloorArea" type="number" min="0.1" step="0.1" placeholder="仅预填本次创建的地上楼层" value="${n(m?.stdFloorArea??"")}" ${w} /></label>
            ${Vs("building","newBldImg",m?.imageUrl,void 0,p,!!m?.imageUrl)}
          </div></div>
          <div class="dep-modal-foot">
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn reg-primary" data-project-floor-submit="1" disabled>创建楼宇</button>
            </div>
          </div>
        </form>
      </dialog>`)}const v=e.editingBuildingId?t.buildings.find(m=>m.id===e.editingBuildingId)??null:null;if(v){const m=e.bldFormDraft,c=e.sortedBuildingFloors(v.id),p=v.managedFloorMode==="selected",w=e.hasFullSpatialInventory&&v.managedFloorMode==="whole"?vs(v,c):[];s.push(`
      <dialog class="dep-modal-scrim reg-dialog" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="编辑楼宇">
        <form class="dep-modal-card dep-object-form reg-form dep-building-form" data-save-building="${n(v.id)}">
          <div class="dep-modal-head">
            <div><h3 class="dep-modal-title">编辑楼宇</h3><p class="reg-org">所属项目　${n(t.projects.find(b=>b.id===v.projectId)?.name??"")}</p></div>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ae("x",16)}</button>
          </div>
          <div class="dep-modal-body"><div class="reg-fields">
            <div class="dep-modal-error" data-object-error role="alert">${n(e.modalError)}</div>
            <div>
              <label class="dep-field"><span class="dep-field-label">楼宇名称</span><input class="pacom-input" name="bName" value="${n(m?.name??v.name)}" required ${a?"":"disabled"} /></label>
            </div>
            <div><span class="reg-label">管理范围</span><span class="pacom-row-sub">${p?"指定楼层":v.managedFloorMode==="whole"?"整栋":"管理范围待确认"} · ${p?n(c.map(b=>b.name).join("、")||"尚无已建楼层"):`地上 ${v.aboveFloors} 层 · 地下 ${v.belowFloors} 层${v.hasRoof?" · 含 RF":""}`}</span></div>
            <div class="dep-param-grid">
              ${p?"":`
                <label class="dep-field"><span class="dep-field-label">规划地上层数</span><input class="pacom-input" name="bAbove" type="number" min="0" max="${Xt.above}" value="${n(m?.above??v.aboveFloors)}" ${a?"":"disabled"} /></label>
                <label class="dep-field"><span class="dep-field-label">规划地下层数</span><input class="pacom-input" name="bBelow" type="number" min="0" max="${Xt.below}" value="${n(m?.below??v.belowFloors)}" ${a?"":"disabled"} /></label>
              `}
            </div>
            <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap;">
              ${p?'<span class="pacom-row-sub">指定楼层由本栋楼层清单维护。</span>':`<label style="display:inline-flex; align-items:center; gap:8px; font-size:14px; cursor:pointer;"><input type="checkbox" name="bRoof" ${m?.hasRoof??v.hasRoof?"checked":""} ${a?"":"disabled"} />含屋面层 (RF)</label>`}
              ${w.length>0?`<span class="pacom-row-sub">已建 ${c.length} 个楼层，待补齐 ${w.length} 层。</span>`:`<span class="pacom-row-sub">${e.hasFullSpatialInventory?"已建":"可见"} ${c.length} 个楼层</span>`}
            </div>
            <p class="reg-error" data-plan-impact role="status" hidden></p>
            <label class="dep-field"><span class="dep-field-label">总建筑面积（m²）</span><input class="pacom-input" name="bArea" type="number" min="0" step="any" value="${n(m?.area??v.areaSqm??"")}" ${a?"":"disabled"} /></label>
            ${Vs("building","bldImgUpload",m?.imageUrl??v.imageUrl,void 0,a&&o.spatial,!!m?.imageUrl&&m.imageUrl!==v.imageUrl)}
            ${Gi("building",v.id)}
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
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ae("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Wa(e.modalError)}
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
      </dialog>`)}if(e.showBatchModal&&d){const m=e.sortedBuildingFloors(d.id),{counts:c,duplicates:p,missing:w,ready:b}=jl(e.pendingBatchUploads,m),k=c.size,$=p.size>0,g=Array.from(c.keys()).filter(f=>!!m.find(S=>S.id===f)?.plan).length;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="批量导入平面底图">
        <div class="dep-modal-card dep-modal-card--wide">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">批量导入楼层图</h3><span class="pacom-row-sub">${n(e.tree.projects.find(f=>f.id===d.projectId)?.name??"")} / ${n(d.name)}</span>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ae("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Wa(e.modalError)}
            <div class="dep-upload-drop" data-batch-dropzone="${n(d.id)}" style="padding:22px; flex-direction:column; align-items:center; text-align:center; gap:8px; ${e.batchDropActive?"border-color:var(--pacom-accent-solid); background:var(--pacom-accent-soft);":""}">
              <strong style="font-size:14px; font-weight:450;">拖拽多张平面图到此区域，或点击选择文件</strong>
              <span class="pacom-row-sub">自动识别 01F、02F平面、首层、屋面、RF、地下室B1 等中英文文件名，支持手动调整目标楼层</span>
              <label class="pacom-btn" style="cursor:${!a||!o.spatial?"not-allowed":"pointer"}; margin-top:4px; opacity:${!a||!o.spatial?"0.45":"1"};">
                <span>选择多张图片</span>
                <input type="file" name="batchFloorPlans" accept="image/*" multiple data-batch-upload-floors="${n(d.id)}" class="dep-file-input" aria-label="选择多张楼层图" ${e.batchBusy||!a||!o.spatial?"disabled":""} />
              </label>
            </div>
            ${$?`<div class="pacom-banner pacom-banner--critical" style="padding:10px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">检测到 ${p.size} 个目标楼层被多张文件重复匹配</span>
                       <span class="pacom-banner-sub">每个楼层仅允许导入 1 张底图，请移除重复项或指定其他楼层后再导入。</span>
                     </div>
                   </div>`:g>0?`<div class="pacom-banner" style="padding:10px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">其中 ${g} 个目标楼层已有底图，导入后将升级底图版本</span>
                         <span class="pacom-banner-sub">已关联设备的楼层将保留硬件绑定并标记「换图待核对」。</span>
                       </div>
                     </div>`:""}
            ${e.pendingBatchUploads.length>0?`<div style="display:flex; flex-direction:column; gap:8px;">
                    <div class="pacom-row-sub" role="status">已匹配 ${k} 层 · 待选 ${w} 张 · 重复 ${p.size} 层</div>
                    <div style="display:grid; grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:8px;">
                      ${e.pendingBatchUploads.map(f=>{const S=!!(f.matchedFloorId&&p.has(f.matchedFloorId)),L=f.matchedFloorId?!!m.find(te=>te.id===f.matchedFloorId)?.plan:!1;return`
                          <div class="pacom-receipt-item" style="padding:8px 10px; gap:8px; ${S?"box-shadow:inset 0 0 0 1px var(--pacom-status-critical);":""}">
                            <div style="min-width:0; flex:1;">
                              <div style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:14px;" title="${n(f.file.name)}">${n(f.file.name)}</div>
                              ${S?'<span class="pacom-row-sub" style="color:var(--pacom-status-critical);">目标层重复，请改选或移除</span>':L?'<span class="pacom-row-sub">将覆盖已有底图</span>':f.matchedFloorId?"新底图":"待选目标楼层"}
                            </div>
                            <select class="pacom-select" name="overrideFloor_${n(f.id)}" style="width:104px; flex:none;" ${e.batchBusy?"disabled":""} data-batch-override-floor="${n(f.id)}" aria-label="指定目标楼层">
                              <option value="">未分配</option>
                              ${m.map(te=>`<option value="${n(te.id)}" ${f.matchedFloorId===te.id?"selected":""}>${n(te.name)}</option>`).join("")}
                            </select>
                            <button type="button" class="pacom-btn pacom-btn--ghost" data-remove-batch-file="${n(f.id)}" ${e.batchBusy?"disabled":""}>移除</button>
                            ${f.error?`<span role="alert">${n(f.error)}</span>`:""}
                          </div>`}).join("")}
                    </div>
                  </div>`:""}
          </div>
          <div class="dep-modal-foot">
            <span aria-live="polite">${e.batchBusy?"正在导入…":e.batchCompleted.map(n).join("、")}</span><button type="button" class="pacom-btn pacom-btn--ghost" data-cancel-batch-upload="1" ${e.batchBusy||e.pendingBatchUploads.length===0?"disabled":""}>清空已选</button>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="button" class="pacom-btn pacom-btn--primary" data-confirm-batch-upload="1" ${!b||e.batchBusy||!a||!o.spatial?"disabled":""}>确认导入（${k} 层）</button>
            </div>
          </div>
        </div>
      </dialog>`)}if(e.copyZoneSourceFloorId&&d){const m=t.floors.find(p=>p.id===e.copyZoneSourceFloorId),c=e.sortedBuildingFloors(d.id).filter(p=>p.id!==e.copyZoneSourceFloorId);m&&c.length>0&&s.push(`
        <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="复用功能区至其他楼层">
          <div class="dep-modal-card">
            <div class="dep-modal-head">
              <h3 class="dep-modal-title">复用 ${n(m.name)} 功能区至其他楼层</h3>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ae("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${Wa(e.modalError)}
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                <span class="pacom-row-sub">复用名称和类型，目标层需单独绘制轮廓。已选 ${e.copyTargetFloorIds.size} 层。</span>
                <div style="display:flex; gap:6px;">
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="empty">空白地上层</button>
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="above">全部地上层</button>
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="clear">清空</button>
                </div>
              </div>
              <div style="display:flex; flex-wrap:wrap; gap:8px;">
                ${c.map(p=>{const w=e.copyTargetFloorIds.has(p.id),b=t.zones.filter(k=>k.floorId===p.id).length;return`
                      <label class="pacom-btn pacom-btn--sm" style="cursor:pointer; ${w?"box-shadow:0 0 0 1.5px var(--pacom-accent-solid);":""}">
                        <input type="checkbox" name="copyFloor_${n(p.id)}" data-copy-target-floor="${n(p.id)}" ${w?"checked":""} style="margin:0;" />
                        <span>${n(p.name)}${b>0?` (${b}区)`:""}</span>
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
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ae("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Wa(e.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">设备名称</span>
              <input class="pacom-input" name="devName" placeholder="如：703 会议室三控面板" required />
            </label>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">设备类型</span>
                <select class="pacom-select" name="devPreset">${Gs.map(c=>`<option value="${c.key}">${c.label}</option>`).join("")}</select>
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
      </dialog>`)}if(e.groupModal){const m=e.groupModal.mode==="edit"&&e.groupModal.groupId?e.groups.find(S=>S.id===e.groupModal.groupId)??null:null,c=e.groupModal.track,p=Ys[c],w=p.includes(e.groupModal.draftType)?e.groupModal.draftType:p[0],b=new Set(e.groupModal.draftMemberIds),k=c==="mesh_auto"?e.floorDevices.filter(S=>S.category==="gateway"):[],$=new Set(k.map(S=>S.id));c==="mesh_auto"&&$.forEach(S=>b.add(S));const g=c==="mesh_auto"?e.floorDevices.filter(S=>nn(S)&&S.category!=="gateway"):e.floorDevices,f=c==="mesh_auto"&&w.includes("灯")&&!g.some(S=>S.category==="lighting"&&b.has(S.id));s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${m?"编辑设备分组":"新建设备分组"}">
        <form class="dep-modal-card" data-save-group="${n(m?.id??"")}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${m?"编辑设备分组":"新建设备分组"}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ae("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Wa(e.modalError)}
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
                  ${p.map(S=>`<option value="${S}" ${w===S?"selected":""}>${S}</option>`).join("")}
                </select>
              </label>
            </div>
            ${c==="mesh_auto"?`<div class="pacom-receipt-item" style="padding:8px 12px;">
                     <span style="font-size:13px;">
                       <strong>基础设施网关</strong>
                       <span class="pacom-row-sub"> ｜ ${k.length>0?n(k.map(S=>S.name).join("、")):"本层暂未登记边缘网关"}</span>
                     </span>
                     <span class="pacom-badge pacom-badge--accent">自动同步</span>
                     ${k.map(S=>`<input type="hidden" name="gMemberIds" value="${n(S.id)}" />`).join("")}
                   </div>`:""}
            ${f?`<div class="pacom-banner" style="padding:9px 12px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title" style="font-size:13px;">当前未勾选照明执行设备（驱动器 / 开关面板）</span>
                       <span class="pacom-banner-sub">灯光联动组至少需勾选 1 台照明执行端才可创建；可点击下方「一键勾选本层照明与传感」。</span>
                     </div>
                   </div>`:""}
            <div class="dep-field">
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                <span class="dep-field-label">
                  <span>选择末端成员（可选 ${g.length} 台）</span>
                  ${xn("分组成员规则","端侧蓝牙 Mesh 自治组会自动将边缘网关纳入同步基础设施，此处只需勾选末端传感与执行设备；云端业务分组可自由混选本层所有设备。")}
                </span>
                ${c==="mesh_auto"&&g.some(S=>S.category==="lighting"||S.category==="sensor")?'<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-group-select-ls="1">一键勾选本层照明与传感</button>':""}
              </div>
              <div class="dep-check-list">
                ${g.length===0?'<div class="pacom-row-sub" style="padding:12px; text-align:center;">本层暂无可选末端设备，请先在「设备标记」或「设备列表」中新增设备。</div>':g.map(S=>{const L=b.has(S.id);return`
                            <label class="dep-check-item">
                              <span style="display:inline-flex; align-items:center; gap:8px; min-width:0;">
                                <input type="checkbox" name="gMemberIds" data-group-draft-member="1" value="${n(S.id)}" ${L?"checked":""} />
                                <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${n(S.name)}</span>
                              </span>
                              <span class="pacom-badge pacom-badge--neutral">${yo[S.category]}</span>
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
      </dialog>`)}if(e.connModal){const m=e.connModal.mode==="edit"&&e.connModal.connectionId?e.connections.find(f=>f.id===e.connModal.connectionId)??null:null,c=e.connFormDraft,p=m?.projectId??c?.projectId??"",w=t.buildings.filter(f=>f.projectId===p),b=c?.buildingId??m?.buildingId??"",k=b?e.sortedBuildingFloors(b):[],$=c?.floorId??m?.floorId??"",g=c?.protocol??m?.protocol??"bacnet_ip";s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${m?"编辑接入通道":"新增接入通道"}">
        <form class="dep-modal-card" data-save-conn="${n(m?.id??"")}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${m?"编辑接入通道":"新增子系统接入通道"}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ae("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Wa(e.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">所属项目</span>
              ${m||e.viewScope.level!=="all-projects"?`<strong>${n(t.projects.find(f=>f.id===p)?.name??"")}</strong>`:`<select class="pacom-select" name="cProject" data-conn-project required><option value="">选择项目</option>${t.projects.map(f=>`<option value="${n(f.id)}" ${f.id===p?"selected":""}>${n(f.name)}</option>`).join("")}</select>`}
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
                  ${w.map(f=>`<option value="${n(f.id)}" ${b===f.id?"selected":""}>${n(f.name)}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">服务楼层</span>
                <select class="pacom-select" name="cFloor" ${b?"":"disabled"}>
                  <option value="">${b?"整栋 / 不限楼层":"全项目不限楼层"}</option>
                  ${k.map(f=>`<option value="${n(f.id)}" ${$===f.id?"selected":""}>${n(f.name)}</option>`).join("")}
                </select>
              </label>
            </div>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">协议类型</span>
                <select class="pacom-select" name="cProto">
                  ${[["bacnet_ip","空调 / BACnet IP"],["modbus_tcp","电表 / Modbus TCP"],["modbus_rtu","RS485 / Modbus RTU"],["dali","照明 / DALI-2"],["mqtt","空气质量 / MQTT"],["knx","楼宇总线 / KNX"]].map(([f,S])=>`<option value="${f}" ${g===f?"selected":""}>${S}</option>`).join("")}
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
      </dialog>`)}if(e.showFreezeModal){const c=t.floors.find(S=>S.id===e.freezeTargetFloorId&&e.session.scope.allowedFloorIds.includes(S.id))?.id??"",p=t.floors.find(S=>S.id===c),w=c?Wn(e,c):null,b=c&&!w?.deferred?ai(e,c):null,k=!w||w.deviceCount===0,$=!!w?.deferred,g=!!b,f=!!w?.readyForFormalFreeze&&!g;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="交付冻结与阶段留档">
        <form class="dep-modal-card" data-confirm-freeze="${n(c)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${f?"正式交付冻结":"交付冻结与阶段留档"}</span>
              ${xn("正式冻结与阶段留档区别","仅当底图、点位标记、绑定复核、在线入网、边缘同步及最新全层自检（FTT）全部通过时，才允许生成「正式冻结」基线；参数或配置变更后必须重新同步并重测；存在待补项时仅支持保存「阶段留档（草稿）」。")}
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ae("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Wa(e.modalError)}
            <div class="dep-field"><span class="dep-field-label">目标楼层</span><strong>${n(Pa(t,c,!0))}</strong></div>
            ${$?`<div class="pacom-banner" style="padding:12px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">${n(p?.name??"")} 当前标为「本期不纳入」</span>
                       <span class="pacom-banner-sub">暂缓楼层不参与本期交付冻结；如需纳入验收，请先在门控矩阵点击「恢复纳入」。</span>
                     </div>
                   </div>`:k?`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">本层尚无已登记设备（0 / 0）</span>
                         <span class="pacom-banner-sub">禁止为空楼层生成阶段留档或正式冻结快照，请先在「设备标记」添加并配置设备。</span>
                       </div>
                     </div>`:g&&b?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                         <div class="pacom-banner-text">
                           <span class="pacom-banner-title">${b.status==="delivered"?`当前基线已完成签收交付（${n(b.batch.versionTag)}）`:`当前基线已正式冻结待签收（${n(b.batch.versionTag)}）`}</span>
                           <span class="pacom-banner-sub">${b.status==="delivered"?"当前配置与图纸点位无新增变更，无需重复冻结；可直接点击下方「查看交付」追溯签收凭证。":"当前配置与图纸点位无新增变更，无需重复冻结；可直接点击下方「去签收」完成接收方签收。"}</span>
                         </div>
                       </div>`:f?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">${n(p?.name??"")} 已满足全部正式交付冻结门槛</span>
                             <span class="pacom-banner-sub">${w.deviceCount} 台设备均已完成底图标记、硬件绑定与物理复核、在线入网、最新边缘同步及全层自检。</span>
                           </div>
                         </div>`:`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">尚未满足正式冻结门槛（不可正式冻结）</span>
                             <span class="pacom-banner-sub">阻止项：${n(w.blockers.join(" ｜ "))}。可先保存为「阶段留档」记录当前施工进度。</span>
                           </div>
                         </div>`}
            ${k||$||g?"":`<label class="dep-field">
                     <span class="dep-field-label">基线 / 留档备注</span>
                     <input class="pacom-input" name="freezeNote" placeholder="如：首期调试验收基线冻结" value="${n(e.freezeNoteDraft??(f?"全层自检通过，正式交付冻结":"阶段性施工留档（待补齐剩余门控项后正式冻结）"))}" />
                   </label>`}
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              ${g&&b?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-snapshot="${n(b.batch.id)}">${b.status==="delivered"?"查看交付":en(e,b.batch).canSignOff?"去签收":"查看快照"}</button>`:`
                    ${!k&&!$&&!f&&!e.session.scope.allowedZoneIds?.length&&o.stageSnapshot?`<button type="button" class="pacom-btn pacom-btn--primary" data-submit-stage-snapshot="${n(c)}" ${!a||e.writingSnapshot?"disabled":""}>保存阶段留档</button>`:""}
                    <button type="submit" class="pacom-btn ${f?"pacom-btn--primary":""}" ${!a||e.writingSnapshot||!f?'disabled title="需满足全部交付门控与最新自检后才可正式冻结"':""}>正式交付冻结</button>`}
            </div>
          </div>
        </form>
      </dialog>`)}if(e.snapshotDetailModal&&!e.snapshotDetailModal.meta){const{batch:m,error:c}=e.snapshotDetailModal;r=`<aside class="dep-evidence-dock" aria-label="交付证据"><div class="dep-evidence-card">
      <div class="dep-modal-head"><h3 class="dep-modal-title">${n(m.versionTag)}</h3><button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${Ae("x",16)}</button></div>
      <div class="dep-modal-body" role="status">${n(c||"正在读取交付证据…")}</div>
      <div class="dep-modal-foot">${c?'<button type="button" class="pacom-btn" data-retry-snapshot>重新读取</button>':""}</div>
    </div></aside>`}if(e.snapshotDetailModal?.meta){const{batch:m,meta:c}=e.snapshotDetailModal,p=en(e,m,c),w=c.snapshotSource==="legacy_missing";r=`
      <aside class="dep-evidence-dock" aria-label="交付基线快照与签收"><div class="dep-evidence-card">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${n(m.versionTag)}</span>
              <span class="pacom-badge ${p.badgeCls}">${p.badgeLabel}</span>
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ae("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Wa(e.modalError)}
            <p class="pacom-row-sub">${n(p.actionLabel)} · ${n(p.validityLabel)}</p><p class="pacom-row-sub">签收账号 ${n(c.signedOffAccountName??"尚无授权账号回执")}</p>
            <div class="dep-snapshot-grid">
              <div class="dep-snapshot-kv"><span>所属楼层</span><strong>${n(c.floorName)}</strong></div>
              <div class="dep-snapshot-kv"><span>底图版本</span><strong>${c.planVersion>0?`v${c.planVersion}`:"无底图"}</strong></div>
              <div class="dep-snapshot-kv"><span>边缘基线</span><strong>${c.edgeSyncVersion?`v${c.edgeSyncVersion}`:"未记录"}</strong></div>
              <div class="dep-snapshot-kv"><span>核验设备</span><strong>${m.verifiedCount} / ${m.deviceCount} 台</strong></div>
            </div>
            <div class="pacom-row-sub">
              冻结人：${n(m.frozenBy)} ｜ 时间：${n(m.frozenAt.replace("T"," ").slice(0,19))}${c.fttPassedAt?` ｜ 自检凭证：${n(c.fttPassedAt.replace("T"," ").slice(0,19))}`:""}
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
                          ${c.devices.length===0?'<tr><td colspan="5" style="text-align:center; padding:16px;" class="pacom-row-sub">无设备快照明细</td></tr>':c.devices.map(b=>{const k=ba(b.connectivity,b.bound),$=b.placed&&b.planX!==void 0&&b.planY!==void 0?`${Math.round(b.planX*100)}% / ${Math.round(b.planY*100)}%`:b.placed?"已标记":"未标记";return`
                                      <tr>
                                        <td>
                                          <strong>${n(b.name)}</strong>
                                          <div class="pacom-row-sub">${n(b.zoneLabel)}</div>
                                        </td>
                                        <td style="white-space:nowrap;"><span class="pacom-row-sub">${$}</span></td>
                                        <td>
                                          <div style="font-size:13px;">${b.bound?`${n((b.protocol??"").toUpperCase())} ${n(b.address??"")}`:"未绑定"}</div>
                                          <div class="pacom-row-sub">${n(b.gatewayName??"—")}${b.portOrChannel?` ｜ ${n(b.portOrChannel)}`:""}</div>
                                        </td>
                                        <td><span class="pacom-row-sub">${n(b.paramsSummary??"未记录参数")}</span><div>${b.diagnostic?`${b.diagnostic.mode==="demo"?"演示回读":"现场回读"} · ${n(b.diagnostic.recordedAt)} · ${n(b.diagnostic.requestId)}`:"无逐设备回执记录"}</div></td>
                                        <td style="white-space:nowrap;">
                                          <span class="pacom-badge ${b.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${b.physicalInstalled?"已复核":"待复核"}</span>
                                          <span class="pacom-badge ${k.cls}" style="margin-left:4px;">${k.label}</span>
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
                   </div>`:p.superseded?`<div class="pacom-banner" style="padding:12px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">该冻结基线已过期，禁止签收旧版本</span>
                         <span class="pacom-banner-sub">现场设备配置、图纸、功能区、回路灯点或设备坐标已发生后续变更；请完成最新版本的核验与正式冻结后再执行签收。本历史快照仍可供查阅与导出。</span>
                       </div>
                     </div>`:p.missingEvidence?w?`<div class="pacom-row-sub">当前记录核验进度 ${m.verifiedCount}/${m.deviceCount} 且缺少冻结时刻完整逐设备证据，禁止直接签收或退回；请补齐现场核验与全层自检后重新冻结新版。</div>`:`<div class="pacom-banner" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">缺少原始逐设备证据或核验不完整，禁止直接签收</span>
                             <span class="pacom-banner-sub">当前记录核验进度 ${m.verifiedCount}/${m.deviceCount}，仅支持只读查阅与导出；请完成现场复核与全层自检后重新冻结新版。</span>
                           </div>
                         </div>`:p.canSignOff&&o.signOffDelivery?`<div style="display:flex; flex-direction:column; gap:10px;">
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
                         </div>`:p.isRejected?`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                             <div class="pacom-banner-text">
                               <span class="pacom-banner-title">已退回整改${c.rejectedBy?`（退回人：${n(c.rejectedBy)}）`:""}</span>
                               <span class="pacom-banner-sub">${c.rejectedAt?`时间：${n(c.rejectedAt.replace("T"," ").slice(0,19))} ｜ `:""}原因：${n(c.rejectReason??m.note??"需现场整改后重新冻结")}</span>
                             </div>
                           </div>`:`<span class="pacom-row-sub">${m.status==="frozen"?n(p.validityLabel+"。签收和退回需要完整楼层的接收权限。"):"阶段留档仅用于施工过程记录，需满足全部门控并正式冻结后才可签收交付。"}</span>`}
          </div>
          <div class="dep-modal-foot">
            <button type="button" class="pacom-btn" data-export-snapshot="${n(m.id)}">导出单批快照 CSV</button>
            <button type="button" class="pacom-btn" data-close-modals="1">关闭</button>
          </div>
        </div>
      </aside>`}if(e.planSwapReviewFloorId){const m=t.floors.find(k=>k.id===e.planSwapReviewFloorId),c=e.planChangeAlerts[e.planSwapReviewFloorId],w=(e.planSwapReviewFloorId===e.activeFloorId?e.floorDevices:e.buildingDevicesByFloor.get(e.planSwapReviewFloorId)??[]).filter(k=>!!k.planPoint),b=e.lightMarkers.filter(k=>k.floorId===e.planSwapReviewFloorId);if(m&&c){const k=kn(m),$=a&&e.session.scope.allowedFloorIds.includes(m.id)&&!e.session.scope.allowedZoneIds?.length,g=k?"先回到该层配置，复核管理边界后再确认点位。":$?"":"确认全层点位需要该楼层的完整部署权限。",f=[...w.map(S=>({name:S.name,point:S.planPoint})),...b.map(S=>({name:S.label,point:S}))];s.push(`
        <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="换图影响核对清单">
          <div class="dep-modal-card">
            <div class="dep-modal-head">
              <h3 class="dep-modal-title">换图影响核对（${n(m.name)} ｜ v${c.previousVersion} → v${c.currentVersion}）</h3>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ae("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              <div class="pacom-banner" style="padding:10px 12px;">
                <div class="pacom-banner-text">
                  <span class="pacom-banner-title">已保留全部硬件绑定与物理安装复核，需核对图纸落点是否偏移</span>
                  <span class="pacom-banner-sub">如有位移可直接在画布上拖拽设备点位微调；确认无误后仍须重新执行全层自检（FTT）方可冻结新版本。</span>
                </div>
              </div>
              <div class="pacom-row-sub">受影响已标记设备 ${w.length} 台 ｜ 关联回路灯点 ${b.length} 个</div>
              <div class="dep-check-list" style="max-height:200px;">
                ${f.length?f.map(({name:S,point:L})=>`<div class="dep-check-item">
                  <span>${n(S)}</span>
                  <span class="pacom-row-sub">${Math.round(L.x*100)}%, ${Math.round(L.y*100)}%</span>
                </div>`).join(""):'<div class="pacom-row-sub">本层尚无已标记的设备或灯点。</div>'}
              </div>
              ${g?`<p class="pacom-row-sub">${n(g)}</p>`:""}
            </div>
            <div class="dep-modal-foot">
              <button type="button" class="pacom-btn" data-close-modals="1">返回画布拖拽微调</button>
              <button type="button" class="pacom-btn pacom-btn--primary" data-clear-plan-alert="${n(m.id)}" ${g?"disabled":""}>确认点位核对无误</button>
            </div>
          </div>
        </dialog>`)}}if(e.confirmDialog){const m=e.confirmDialog;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${n(m.title)}">
        <div class="dep-modal-card dep-modal-card--sm">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${n(m.title)}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ae("x",16)}</button>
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
            <button type="button" class="pacom-drawer-close" data-close-lightbox="1" aria-label="关闭预览">${Ae("x",16)}</button>
          </div>
          <div class="dep-lightbox-body">
            <img src="${n(e.lightboxPlan.imageUrl)}" alt="${n(e.lightboxPlan.title)}" />
          </div>
        </div>
      </dialog>`),{dialogs:s.join(""),evidenceDock:r}}const Yi={pdf:["application/pdf"],jpg:["image/jpeg"],jpeg:["image/jpeg"],png:["image/png"],webp:["image/webp"],txt:["text/plain"],csv:["text/csv","text/plain","application/vnd.ms-excel"],xls:["application/vnd.ms-excel"],xlsx:["application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"],doc:["application/msword"],docx:["application/vnd.openxmlformats-officedocument.wordprocessingml.document"],dwg:["image/vnd.dwg","application/acad","application/x-acad","application/dwg","image/x-dwg"]},Xi=4*1024*1024;function tr(e,t){const a=e.split(".").at(-1)?.toLowerCase()??"",o=Object.hasOwn(Yi,a)?Yi[a]:void 0;if(!o||t&&t!=="application/octet-stream"&&!o.includes(t.toLowerCase()))throw new Error("文件名或文件类型不受支持，请选择图片、工程图纸或文档。");return o[0]}async function ar(e,t){const a=e.getFloorDocContent?(await e.getFloorDocContent(t.id))?.fileUrl:e.mode==="demo"?t.fileUrl:"";if(!a||a.length>Math.ceil(Xi/3)*4+170)throw new Error("附件内容不可用或超过 4 MB。");const o=a.indexOf(","),s=/^data:([\w.+/-]*);base64$/i.exec(a.slice(0,o));if(!s||o<0)throw new Error("附件内容格式无效。");const r=tr(t.name,s[1]??""),i=atob(a.slice(o+1));if(!i.length||i.length>Xi)throw new Error("请选择非空且不超过 4 MB 的附件。");return{type:r,url:`data:${r};base64,${a.slice(o+1)}`,blob:new Blob([Uint8Array.from(i,d=>d.charCodeAt(0))],{type:r})}}function nr(e,t){const a=URL.createObjectURL(t),o=document.createElement("a");o.href=a,o.download=e,document.body.append(o);try{o.click()}finally{o.remove(),setTimeout(()=>URL.revokeObjectURL(a),1e3)}}function ts(e,t,a,o,s,r){return!o||!a.canEditDeployment||!Ga(t,a,e)?"删除需要整个楼层的管理权限。":r?.state!=="loaded"||!s||s.some(i=>i.floorId!==e)?"整层设备清单尚未核实，请重新读取。":gl(s)}function Ji(e,t,a,o,s,r,i){const d=a.buildings.filter(f=>e==="project"?f.projectId===t:f.id===t),v=new Set(d.map(f=>f.id)),m=e==="project"?t:d[0]?.projectId,c=a.floors.filter(f=>v.has(f.buildingId)),p=s&&o.canEditDeployment&&m!==void 0&&a.projects.some(f=>f.id===m)&&o.allowedProjectIds.includes(m)&&d.every(f=>o.allowedBuildingIds.includes(f.id))&&c.every(f=>o.allowedFloorIds.includes(f.id))&&!o.allowedZoneIds?.length,w=new Map;for(const f of c){const S=r.get(f.id);p&&S&&i[f.id]?.state==="loaded"&&S.every(L=>L.floorId===f.id)&&w.set(f.id,S)}const b=new Map;let k=!1;function $(){if(!p)return{state:"blocked",reason:"删除需要整个对象的管理权限。"};if(!k&&b.size)return{state:"retry",reason:[...b.values()].some(L=>L==="forbidden")?"部分楼层的设备清单无权读取，暂时无法核实删除条件。":"楼层设备清单读取失败，暂时无法核实删除条件。"};if(w.size!==c.length)return{state:"checking",reason:"正在核对该对象的楼层设备清单…"};const f=gl([...w.values()].flat());return{state:f?"blocked":"ready",reason:f}}async function g(f,S){if(k||!p)return;const L=c.filter(te=>!w.has(te.id));k=!0;try{for(let te=0;te<L.length&&S();te+=4)await Promise.all(L.slice(te,te+4).map(async pe=>{try{const fe=await f(pe.id);if(fe.some(le=>le.floorId!==pe.id))throw new Error("设备清单与楼层不符");w.set(pe.id,fe),b.delete(pe.id)}catch(fe){b.set(pe.id,ga(fe).status)}}))}finally{k=!1}}return{kind:e,id:t,status:$,readMissing:g}}function Uc(){let e=null,t=null;function a(){e&&(e.hasAttribute("data-dep-info")&&e.setAttribute("aria-expanded","false"),e.removeAttribute("aria-describedby"),e=null),t&&(t.remove(),t=null)}function o(v,m){const c=v.getBoundingClientRect(),p=m.getBoundingClientRect(),w=16,b=8;let k=c.left+c.width/2-p.width/2;k=Math.max(w,Math.min(window.innerWidth-p.width-w,k));let $=c.bottom+b;$+p.height+w>window.innerHeight&&($=c.top-p.height-b),$=Math.max(w,Math.min(window.innerHeight-p.height-w,$)),v.hasAttribute("data-dep-hint")&&window.matchMedia("(min-width: 961px)").matches&&c.right+b+p.width<=window.innerWidth-w&&(k=c.right+b,$=Math.max(w,Math.min(window.innerHeight-p.height-w,c.top+(c.height-p.height)/2))),m.style.left=`${Math.round(k)}px`,m.style.top=`${Math.round($)}px`}function s(v){const m=v.hasAttribute("data-dep-hint"),c=(v.dataset.depHint??v.dataset.depInfo)?.trim();if(!c)return;if(e===v){m||a();return}a(),e=v,m||v.setAttribute("aria-expanded","true");const p=document.createElement("div");p.className="pacom-info-popover",m&&(p.dataset.passive=""),p.setAttribute("role","tooltip"),p.textContent=c,p.id="dep-active-info",v.setAttribute("aria-describedby",p.id),(v.closest("dialog:modal")??document.body).appendChild(p),t=p,o(v,p)}const r=v=>{const m=v.target;t&&(t.contains(m)||e?.contains(m))||a()},i=v=>{v.key==="Escape"&&t&&(v.preventDefault(),v.stopImmediatePropagation(),e?.hasAttribute("data-dep-info")&&e.focus({preventScroll:!0}),a())},d=()=>{e&&t&&(document.body.contains(e)?o(e,t):a())};return document.addEventListener("click",r),document.addEventListener("keydown",i),window.addEventListener("resize",d),window.addEventListener("scroll",d,!0),{bind(v){e&&!document.body.contains(e)&&a(),v.querySelectorAll("[data-dep-hint]").forEach(m=>{m.addEventListener("pointerenter",c=>{c.pointerType!=="touch"&&s(m)}),m.addEventListener("focus",()=>{m.matches(":focus-visible")&&s(m)}),m.addEventListener("pointerleave",()=>{e===m&&!m.matches(":focus-visible")&&a()}),m.addEventListener("blur",()=>{e===m&&a()})}),v.querySelectorAll("[data-dep-info]").forEach(m=>{m.addEventListener("click",c=>{c.preventDefault(),c.stopPropagation(),s(m)})})},close:a,destroy(){a(),document.removeEventListener("click",r),document.removeEventListener("keydown",i),window.removeEventListener("resize",d),window.removeEventListener("scroll",d,!0)}}}const or={lighting:{title:"人感与光感自治参数",help:"保存后需重新同步边缘配置并执行全层自检。",fields:[["offDelayMin","自动关灯延时 (分)",1,180],["restoreMin","恢复自动延时 (分)",1,180],["luxOn","开灯光感门限 (lx)",10,2e3],["luxOff","关灯光感门限 (lx)",10,2e3]]},hvac:{title:"暖通温控与保护参数",help:"设定温度安全边界与无人节能回退。",fields:[["coolMinC","制冷下限 (°C)",16,30,.5],["heatMaxC","制热上限 (°C)",16,32,.5],["unoccupiedDelayMin","无人节能延时 (分)",1,240],["minCycleMin","防频繁启停 (分)",1,30]]},gateway:{title:"网关离线自治与心跳策略",help:"配置断网期间的本地联动与边缘缓存。",fields:[["heartbeatSec","心跳周期 (秒)",5,300],["offlineHoldMin","断网自治保持 (分)",5,1440],["cacheFlushSec","边缘缓存刷新间隔 (秒)",10,600]]},meter:{title:"智能电表计量采集参数",help:"配置轮询周期、互感器变比与需量统计窗口。",fields:[["pollSec","采集轮询周期 (秒)",5,300],["ctRatio","CT 变比倍率",1,1e3],["demandWindowMin","需量滑窗周期 (分)",5,60]]}},Vc=new Set(Object.values(or).flatMap(e=>e.fields.map(([t])=>t)));function Hc(e){if(e===null)return!0;if(!e||typeof e!="object"||Array.isArray(e))return!1;const t=Object.entries(e);return t.length>0&&t.every(([a,o])=>Vc.has(a)&&Number.isFinite(o))}function sr(e){return or[e==="hvac"||e==="gateway"||e==="meter"?e:"lighting"]}function Wc(e,t){if(t.category==="sensor")return'<div class="dep-drawer-section"><p role="status">该类设备暂无可编辑自治参数。</p></div>';const a=e.deviceParams.get(t.id);if(!a||a.state==="error")return`<div class="dep-drawer-section"><p role="status">${n(a?.message??"尚未读取设备参数。")}</p>
      <button type="button" class="pacom-btn" data-retry-device-params>重新读取参数</button></div>`;const{title:o,help:s,fields:r}=sr(t.category),i=e.canEdit&&e.caps.deviceParams?"":"disabled";return`<form data-save-dev-params="${n(t.id)}" class="dep-drawer-section">
    <div><div class="dep-drawer-section-title">${o}</div><div class="pacom-row-sub">${a.values?s:"本设备尚未配置自治参数。"}</div></div>
    <div class="dep-param-grid">${r.map(([d,v,m,c,p],w)=>{const b=a.values?.[d];return`<label class="dep-field"${r.length===3&&w===2?' style="grid-column:span 2;"':""}><span class="dep-field-label">${v}</span>
        <input class="pacom-input" name="${d}" type="number" min="${m}" max="${c}" step="${p??1}" value="${Number.isFinite(b)?b:""}" ${i}></label>`}).join("")}</div>
    <button class="pacom-btn pacom-btn--primary" type="submit" disabled>保存设备参数</button>
  </form>`}function Qi(e,t,a){if(t.category==="sensor")return null;const o={...a};let s=!1;for(const[r]of sr(t.category).fields){const i=e.elements.namedItem(r);if(!(!i||i.value===i.defaultValue)){if(!i.value.trim()||!i.validity.valid||!Number.isFinite(i.valueAsNumber))return null;i.valueAsNumber!==a?.[r]&&(o[r]=i.valueAsNumber,s=!0)}}return s?o:null}function Xs(e){return e.map(t=>`${t.x*1e3},${t.y*1e3}`).join(" ")}function ni(e,t,a={}){const o=e.managementBoundary,s=[],r=[];o?.mode==="partial"&&s.push(`<polygon class="plan-management-line${kn(e)?" needs-review":""}" points="${Xs(o.vertices)}"><title>${n(o.areaName)}</title></polygon>`);for(const i of t){if(i.floorId!==e.id||!i.outline||i.id===a.omitId)continue;const d=a.selectedId===i.id,v=Zn(i,e),m=a.action==="filter-zone"&&d?"all":i.id,c=a.action?` data-${a.action}="${n(m)}"`:"",p=a.detail?.(i),w=n(i.name+(v?" · 待复核":"")+(p?` · ${p}`:""));if(s.push(`<polygon class="plan-zone-shape${d?" is-selected":""}${v?" needs-review":""}" data-zone-shape="${n(i.id)}" points="${Xs(i.outline.vertices)}"${c}><title>${w}</title></polygon>`),a.labels===!1)continue;const b=kr(i.outline.vertices);if(!b)continue;const k=`left:${b.x*100}%;top:${b.y*100}%`;r.push(c?`<button type="button" class="plan-zone-label" style="${k}"${c} aria-pressed="${d}">${w}</button>`:`<span class="plan-zone-label" style="${k}">${w}</span>`)}return`<svg class="plan-area-layer" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">${s.join("")}</svg>${r.join("")}`}function $o(e,t,a){return e?t?"":`disabled title="${n(a)}"`:'disabled title="当前角色为只读权限"'}function ir(e,t,a){const o=n(e);return`<button type="button" class="pacom-square-icon-btn" popovertarget="${o}" data-object-actions="${o}" aria-label="${n(t)}的更多操作">${Ae("more-horizontal",16)}</button>
    <div popover="auto" id="${o}" class="dep-action-popover" role="group" aria-label="${n(t)}的操作">${a}</div>`}function lr(e,t=!1){if(!e.drawerOpen||e.activeNav!=="device_marking"&&e.activeNav!=="device_list")return"";const a=e.floorDevices.find(k=>k.id===e.selectedId)??null;if(!a)return"";const{canEdit:o,caps:s}=e,r=e.meshRoles[a.id]??{proxy:!1,relay:!1,meshUuid:Wl(e.activeFloorId)},i=e.lightMarkers.filter(k=>k.deviceId===a.id),d=ba(a.connectivity,!!a.hardwareBinding),v=$o(o,s.lightMarkers,"待后端回路灯点接口对接"),m=$o(o,s.meshRoles,"待后端蓝牙 Mesh 接口对接"),c=$o(o,s.manageDevice,"待后端设备管理接口对接"),p=e.tree.zones.filter(k=>k.floorId===e.activeFloorId),w=e.floorDevices.filter(k=>k.category==="gateway"),b=e.bindingDraft&&e.bindingDraft.deviceId===a.id?e.bindingDraft:{deviceId:a.id,gatewayId:a.hardwareBinding?.gatewayId??(a.category==="gateway"?a.id:w[0]?.id??""),protocol:a.hardwareBinding?.protocol??Ks[0],networkAddress:a.hardwareBinding?.networkAddress??"",portOrChannel:a.hardwareBinding?.portOrChannel??"",modbusUnitId:String(a.hardwareBinding?.modbusUnitId??""),physicalInstalled:a.physicalInstalled};return`
    <aside class="dep-docked-drawer ${t?"dep-docked-drawer--sticky":""}" aria-label="设备配置抽屉">
      <div class="pacom-drawer-head">
        <div style="min-width:0; flex:1;">
          <div class="dep-drawer-title-row">
            <h3 class="pacom-drawer-title">${n(a.name)}</h3>
            <span class="pacom-badge ${d.cls}">${d.label}</span>
          </div>
          <div class="pacom-row-sub" style="margin-top:3px;">
            ${n(e.getZoneLabel(a.logicalZoneId))} ｜ ${n(yo[a.category])} ｜ v${a.version}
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
                ${p.map(k=>`<option value="${n(k.id)}" ${a.logicalZoneId===k.id?"selected":""}>${n(k.name)}</option>`).join("")}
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
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-add-light-marker="${n(a.id)}" ${v}>+ 添加灯点</button>
                </div>
                ${i.length===0?'<span class="pacom-row-sub">可切至画布「回路灯点」直接点图落点，或点右上角添加</span>':i.map(k=>`
                          <div class="pacom-receipt-item" style="padding:8px 10px;">
                            <span style="font-size:14px;"><strong>${n(k.channel)}</strong> ｜ ${n(k.label)}</span>
                            <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-del-light-marker="${n(k.id)}" ${v}>删除</button>
                          </div>`).join("")}
              </div>`:""}

          ${nn(a)?`
              <div class="dep-drawer-section">
                <div class="dep-drawer-section-head">
                  <span class="dep-drawer-section-title">
                    <span>蓝牙 Mesh 节点角色</span>
                    ${xn("蓝牙 Mesh 角色说明","Proxy 代理建议每层启用 2–3 个供现场移动端接入；Relay 中继建议控制在总节点 10% 以内，面板默认关闭以避免广播风暴。")}
                  </span>
                  <code style="font-size:12px; color:var(--pacom-text-secondary);">${n(r.meshUuid)}</code>
                </div>
                <div class="dep-drawer-switch-row">
                  <span>Proxy 代理</span>
                  <button type="button" class="pacom-switch" role="switch" aria-checked="${r.proxy}" aria-label="切换 Proxy 代理" data-toggle-mesh-role="proxy" data-mesh-dev="${n(a.id)}" ${m}><span class="pacom-switch-thumb"></span></button>
                </div>
                <div class="dep-drawer-switch-row">
                  <span>Relay 中继</span>
                  <button type="button" class="pacom-switch" role="switch" aria-checked="${r.relay}" aria-label="切换 Relay 中继" data-toggle-mesh-role="relay" data-mesh-dev="${n(a.id)}" ${m}><span class="pacom-switch-thumb"></span></button>
                </div>
              </div>`:""}

          <form data-role="binding-form" class="dep-drawer-section">
            <span class="dep-drawer-section-title">硬件绑定与物理安装复核</span>
            ${a.category!=="gateway"?`
                <label class="dep-field">
                  <span class="dep-field-label">所属上游网关</span>
                  <select class="pacom-select" name="gatewayId" data-binding-field="gatewayId" ${o?"":"disabled"}>
                    ${w.length===0?'<option value="">本层暂未登记网关（请先添加边缘网关）</option>':`<option value="">请选择上游网关</option>${w.map(k=>`<option value="${n(k.id)}" ${b.gatewayId===k.id?"selected":""}>${n(k.name)}${k.connectivity==="offline"?"（离线）":""}</option>`).join("")}`}
                  </select>
                </label>`:`<input type="hidden" name="gatewayId" value="${n(a.id)}" />`}
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">通信协议</span>
                <select class="pacom-select" name="protocol" data-binding-field="protocol" ${o?"":"disabled"}>
                  ${Ks.map(k=>`<option value="${k}" ${b.protocol===k?"selected":""}>${k.toUpperCase()}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">网络地址 / 主题</span>
                <input class="pacom-input" name="networkAddress" data-binding-field="networkAddress" placeholder="地址或主题" value="${n(b.networkAddress)}" ${o?"":"disabled"} />
              </label>
            </div>
            <label class="dep-field">
              <span class="dep-field-label">端口 / 回路</span>
              <input class="pacom-input" name="portOrChannel" data-binding-field="portOrChannel" placeholder="端口或回路" value="${n(b.portOrChannel)}" ${o?"":"disabled"} />
            </label>
            <label class="dep-field" data-modbus-unit ${b.protocol.startsWith("modbus_")?"":"hidden"}><span class="dep-field-label">Modbus 单元地址</span><input class="pacom-input" type="number" min="0" max="255" step="1" name="modbusUnitId" data-binding-field="modbusUnitId" placeholder="未登记" value="${n(b.modbusUnitId)}" ${o?"":"disabled"}></label>
            <div class="dep-drawer-switch-row">
              <span>现场物理安装已复核</span>
              <button type="button" class="pacom-switch" role="switch" aria-checked="${b.physicalInstalled}" aria-label="切换现场物理安装复核状态" data-toggle-phys="1" ${o?"":"disabled"}><span class="pacom-switch-thumb"></span></button>
            </div>
            <button class="pacom-btn pacom-btn--primary" type="submit" ${o?"":'disabled title="当前角色为只读权限"'}>保存绑定与复核（v${e.bindingDraftVersion??a.version}）</button>
            ${e.bindingDraftVersion!==void 0?'<button class="pacom-btn" type="button" data-discard-binding>舍弃草稿并载入当前绑定</button>':""}
          </form>`:Wc(e,a)}
      </div>
    </aside>
  `}function Zc(e){const{tree:t,canEdit:a,caps:o}=e;if(t.projects.length===0)return`
      <div class="dep-work-row--canvas">
        <main class="pacom-spatial-stage" style="flex:1; min-width:0; display:flex; align-items:center; justify-content:center; padding:24px;">
          <div style="max-width:480px; width:100%;">${sn(a,o.spatial,"map-pin")}</div>
        </main>
      </div>`;const s=e.activeBuildingId?e.sortedBuildingFloors(e.activeBuildingId):[],r=s.find(f=>f.id===e.activeFloorId)??s[0],i=e.floorDevices,d=t.zones.filter(f=>f.floorId===e.activeFloorId),v=e.drawerOpen?i.find(f=>f.id===e.selectedId)??null:null,m=e.canvasSearch.trim().toLowerCase(),c=i.filter(f=>!(e.deviceFilter==="unverified"&&f.physicalInstalled||e.deviceFilter==="unplaced"&&f.planPoint||m&&!`${f.name} ${e.getZoneLabel(f.logicalZoneId)}`.toLowerCase().includes(m))),p=i.filter(f=>!f.planPoint).length,w=e.planChangeAlerts[e.activeFloorId]??null,b=i.find(f=>f.category==="lighting")??null,k=e.canvasBrush==="light_marker"&&v?.category==="lighting"&&a&&o.lightMarkers,$=!!r?.plan,g=$o(a,o.spatial,"待后端空间建档接口对接");return`
    <div class="dep-work-row--canvas">
      <main class="pacom-spatial-stage" style="flex:1; min-width:0;">
        ${$?`
            <div class="pacom-hud-search-wrap dep-marking-search" data-open="${e.hudPoolOpen}">
              <button type="button" class="pacom-btn dep-open-compact-search" data-compact-search aria-label="搜索设备与打开设备池">${Ae("search",16)}</button>
              <div class="pacom-hud-bar" style="padding:0 6px 0 12px;">
                ${Ae("search",16)}
                <input class="pacom-hud-input" name="canvasSearch" data-dep-canvas-search placeholder="搜索本层设备或功能区…" value="${n(e.canvasSearch)}" aria-label="搜索本层设备" />
                <button type="button" class="pacom-hud-pill" style="${e.hudPoolOpen?"background:var(--pacom-selected-layer); color:var(--pacom-text-primary);":""}" data-toggle-hud-pool="1">设备池 ${i.length}${p>0?` ｜ 未标记 ${p}`:""}</button>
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
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.deviceFilter==="unverified"}" data-dev-filter="unverified">待复核 ${i.filter(f=>!f.physicalInstalled).length}</button>
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.deviceFilter==="unplaced"}" data-dev-filter="unplaced">未标记 ${i.filter(f=>!f.planPoint).length}</button>
                      </div>
                    </div>
                    <div class="pacom-list" style="padding:6px;">
                      ${c.length===0?'<div class="pacom-row-sub" style="padding:20px; text-align:center;">本层暂无匹配设备</div>':c.map(f=>`
                                <div class="pacom-row ${f.id===e.selectedId&&e.drawerOpen?"is-selected":""}" data-pick-dev="${n(f.id)}" style="padding:8px 10px;">
                                  <div style="min-width:0;">
                                    <div class="pacom-row-title" style="font-size:14px;">${n(f.name)}</div>
                                    <div class="pacom-row-sub">${n(e.getZoneLabel(f.logicalZoneId))} ｜ ${f.physicalInstalled?"已复核":"待复核"}</div>
                                  </div>
                                  <span class="pacom-badge ${f.planPoint?"pacom-badge--online":"pacom-badge--warning"}">${f.planPoint?"已标记":"未标记"}</span>
                                </div>`).join("")}
                    </div>
                  </div>`:""}
            </div>`:""}

        ${e.canvasNotice?`<div class="dep-canvas-toast" role="status">
                 <span class="pacom-dot pacom-dot--online"></span>
                 <span>${n(e.canvasNotice)}</span>
                 <button type="button" class="pacom-drawer-close" style="width:22px; height:22px;" data-dismiss-canvas-notice="1" aria-label="关闭提示">${Ae("x",12)}</button>
               </div>`:""}

        ${e.placingMode&&v?`<div class="dep-canvas-mode-pill" role="status">
                 <span>正在定位「${n(v.name)}」，请点击平面图落点</span>
                 <button type="button" class="dep-canvas-mode-cancel" data-toggle-place="1">取消</button>
               </div>`:k?`<div class="dep-canvas-mode-pill" role="status">
                   <span>回路灯点模式：点击平面图为「${n(v.name)}」布置灯点</span>
                   <button type="button" class="dep-canvas-mode-cancel" data-brush="device">退出</button>
                 </div>`:e.canvasBrush==="light_marker"?`<div class="dep-canvas-mode-pill" role="status">
                     <span>回路灯点模式：请先选择一台照明回路设备</span>
                     ${b?`<button type="button" class="dep-canvas-mode-cancel" data-pick-dev="${n(b.id)}">选中 ${n(Pi(b))}</button>`:""}
                   </div>`:w?`<div class="dep-canvas-mode-pill" role="status">
                       <span>底图已更新至 v${w.currentVersion}，请核对本层 ${i.filter(f=>f.planPoint).length} 个点位</span>
                       <button type="button" class="dep-canvas-mode-cancel" data-open-plan-swap-review="${n(e.activeFloorId)}">核对受影响点位</button>
                     </div>`:e.canvasBrush==="zone"&&r?.plan&&!d.some(f=>f.outline)?`<div class="dep-canvas-empty-hint" role="status"><span>本层尚无已绘制的功能区。</span>
                         <button type="button" class="pacom-btn" data-jump-floor-config="${n(r.id)}">前往楼层配置</button></div>`:r?.plan&&i.length===0?`<div class="dep-canvas-empty-hint" role="status">
                         <span>本层底图已就绪，点击右上角「+ 新增设备」即可开始标记</span>
                       </div>`:""}

        <div class="pacom-canvas-stage" data-role="dep-stage" style="cursor:${e.placingMode||k?"crosshair":"grab"};">
          ${r?.plan?`
              <div class="pacom-canvas-viewport" data-role="dep-viewport" style="transform: translate(${e.panX}px, ${e.panY}px) scale(${e.zoom});">
                <div class="pacom-plan-wrap" data-role="deploy-plan">
                  <img class="pacom-plan-img" src="${n(r.plan.imageUrl)}" alt="${n(r.name)} 平面底图" />
                  ${ni(r,d,{labels:e.canvasBrush==="zone"})}
                  ${i.filter(f=>f.planPoint).map(f=>{const S=a&&e.canvasBrush==="device"&&!e.placingMode,L=f.connectivity==="online"&&!f.physicalInstalled?"pacom-dot--warning":ba(f.connectivity,!!f.hardwareBinding).dot;return`
                        <button type="button" class="pacom-pin ${f.id===e.selectedId&&e.drawerOpen?"is-selected":""} ${f.connectivity==="offline"?"pacom-pin--offline":""} ${S?"is-draggable":""}"
                          style="left:${(f.planPoint.x*100).toFixed(2)}%; top:${(f.planPoint.y*100).toFixed(2)}%;"
                          data-pick-dev="${n(f.id)}" ${S?`data-drag-pin="${n(f.id)}"`:""}
                          title="${n(f.name)}${f.physicalInstalled?" ｜ 已复核":" ｜ 待复核"}${S?"（可直接拖拽调整坐标）":""}">
                          <span class="pacom-dot ${L}"></span>
                          <span>${n(Pi(f))}</span>
                        </button>`}).join("")}
                  ${e.canvasBrush==="light_marker"?e.lightMarkers.filter(f=>i.some(S=>S.id===f.deviceId)).map(f=>`
                            <span class="dep-light-dot" style="left:${(f.x*100).toFixed(1)}%; top:${(f.y*100).toFixed(1)}%;" title="${n(f.label)}（${n(f.channel)}）">
                              ${Ae("sparkles",12)}<span>${n(f.label.slice(0,6))}</span>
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
                               <input type="file" name="markingNoPlanUpload_${n(e.activeFloorId)}" accept="image/*" data-upload-floor="${n(e.activeFloorId)}" style="display:none;" ${g} />
                             </label>
                             <button type="button" class="pacom-btn" data-jump-floor-config="${n(e.activeFloorId)}">前往项目配置</button>
                           </div>`:""}
                  </div>
                </div>`}
        </div>

        ${Jl(s,e.activeFloorId,"scrubber-floor")}

        ${$?`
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
      ${lr(e,!1)}
    </div>
  `}function Gc(e){if(e.tree.projects.length===0)return sn(e.canEdit,e.caps.spatial,"list");const t=e.viewScope.level!=="floor",a=e.floorDevices,o=kl(e),s=a.filter($=>$.connectivity==="online").length,r=a.filter($=>$.connectivity==="offline").length,i=a.filter(Qs).length,d=!!(e.listSearch.trim()||e.listStatusFilter!=="all"||e.listCategoryFilter!=="all"),v=e.floorDeviceLoadState??{},m=t?Object.entries(v).filter(([,$])=>$.state!=="loaded"):e.activeFloorId&&v[e.activeFloorId]&&v[e.activeFloorId].state!=="loaded"?[[e.activeFloorId,v[e.activeFloorId]]]:[],c=m.length>0,p=$=>c?"":`（${$}）`,w=t?Object.values(v).filter($=>$.state==="loaded").length:c?0:1,b=c&&m.every(([,$])=>$.state==="forbidden"),k=c?w===0?b?"当前范围无权查看设备列表（403）":"当前范围设备列表读取失败，暂无法统计数量":`筛选结果 ${o.length} 台 · 已读取 ${a.length} 台（已读 ${w} 层，另有 ${m.length} 个楼层读取失败或无权查看）`:`筛选结果 ${o.length} 台 · 当前范围 ${a.length} 台（${s} 在线、${r} 离线${i?`、${i} 待入网`:""}）`;return`
    <div class="dep-work-row--list ${e.drawerOpen?"is-drawer-open":""}">
      <div class="dep-work-main">
        ${gs("设备展示","inventory-view",[["list","清单"],["topology","拓扑"]],e.inventoryView)}
        <div class="pacom-log-toolbar">
          <div class="pacom-log-filters">
            <input class="pacom-input" name="deviceListSearch" style="width:220px;" data-list-search placeholder="搜索设备名称或功能区…" value="${n(e.listSearch)}" aria-label="搜索设备列表" />
            <select class="pacom-select" name="deviceListFilter" data-list-filter aria-label="按设备状态筛选">
              <option value="all" ${e.listStatusFilter==="all"?"selected":""}>全部状态${p(a.length)}</option>
              <option value="online" ${e.listStatusFilter==="online"?"selected":""}>仅看在线${p(s)}</option>
              <option value="offline" ${e.listStatusFilter==="offline"?"selected":""}>仅看离线${p(r)}</option>
              ${i>0||e.listStatusFilter==="waiting"?`<option value="waiting" ${e.listStatusFilter==="waiting"?"selected":""}>待入网${p(i)}</option>`:""}
              <option value="unverified" ${e.listStatusFilter==="unverified"?"selected":""}>待物理复核${p(a.filter($=>!$.physicalInstalled).length)}</option>
            </select>
            <select class="pacom-select" name="deviceCategoryFilter" data-list-cat-filter aria-label="按设备类别筛选">
              <option value="all" ${e.listCategoryFilter==="all"?"selected":""}>全部类别</option>
              ${Object.keys(yo).map($=>`<option value="${$}" ${e.listCategoryFilter===$?"selected":""}>${yo[$]}</option>`).join("")}
            </select>
            <button type="button" class="pacom-square-icon-btn" data-refresh-dep="1" title="刷新设备列表" aria-label="刷新设备列表">${Ae("refresh-cw",16)}</button>
          </div>
          <span class="pacom-row-sub">${n(k)}</span>
        </div>

        ${e.inventoryView==="topology"?Ql(e,o):`<div class="pacom-table-card">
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
                ${o.length===0?a.length===0?c?`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>${b?"无权查看当前范围设备（403）":"设备列表读取失败"}</strong><span>${n(m.map(([,$])=>$.message).filter(Boolean).join("；")||"请刷新重试或联系管理员核对楼层权限。")}</span><button type="button" class="pacom-btn pacom-btn--sm" style="margin-top:6px;" data-refresh-dep="1">重新加载</button></div></td></tr>`:`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>当前范围暂无登记设备</strong><span>${t?"在设备标记中选择楼层后可登记设备。":"登记设备后可到楼层图上标记位置。"}</span>${!t&&e.canEdit&&e.caps.createDevice?'<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" style="margin-top:6px;" data-open-new-dev="1">+ 新增设备</button>':""}</div></td></tr>`:`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>暂无匹配筛选条件的设备</strong><span>可调整搜索关键词或清空状态与类别筛选条件。</span>${d?'<button type="button" class="pacom-btn pacom-btn--sm" style="margin-top:6px;" data-clear-list-filter="1">清空筛选</button>':""}</div></td></tr>`:o.map($=>`
                          <tr style="${t?"":"cursor:pointer;"} ${$.id===e.selectedId&&e.drawerOpen?"background:var(--pacom-selected-layer);":""}" ${t?"":`data-open-dev-drawer="${n($.id)}"`}>
                            <td>
                              <div style="font-weight:450;">${n($.name)}</div>
                              <div class="pacom-row-sub">${t?n(Pa(e.tree,$.floorId,e.viewScope.level==="all-projects"))+" · ":""}${n(e.getZoneLabel($.logicalZoneId))} ｜ ${n(yo[$.category])} ｜ v${$.version}</div>
                              <div class="dep-compact-meta">
                                <span class="pacom-badge ${$.hardwareBinding?"pacom-badge--neutral":"pacom-badge--warning"}">${$.hardwareBinding?$.hardwareBinding.protocol.toUpperCase():"未绑定"}</span>
                                <span class="pacom-badge ${$.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${$.physicalInstalled?"已复核":"待复核"}</span>
                                ${$.planPoint?"":'<span class="pacom-badge pacom-badge--warning">未标记</span>'}
                              </div>
                            </td>
                            <td class="dep-col-secondary"><span class="${$.planPoint?"dep-coordinates":"pacom-badge pacom-badge--warning"}">${$.planPoint?`${Math.round($.planPoint.x*100)}%, ${Math.round($.planPoint.y*100)}%`:"未标记"}</span></td>
                            <td class="dep-col-secondary">${$.hardwareBinding?`<strong>${n($.hardwareBinding.protocol.toUpperCase())} · ${n($.hardwareBinding.networkAddress)}</strong><div class="pacom-row-sub">${n($.hardwareBinding.portOrChannel||"通道待登记")}</div>`:"未绑定"}</td>
                            <td class="dep-col-secondary"><span class="pacom-badge ${$.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${$.physicalInstalled?"已复核":"待复核"}</span></td>
                            <td>${(()=>{const g=ba($.connectivity,!!$.hardwareBinding);return`<span class="pacom-badge ${g.cls}">${g.label}</span>`})()}</td>
                            <td class="dep-device-actions">
                              <div class="dep-object-actions">
                                ${t?`<button type="button" class="pacom-btn pacom-btn--sm" data-open-scoped-device="${n($.id)}">查看设备</button>`:`<button type="button" class="pacom-btn pacom-btn--sm" data-view-binding="${n($.id)}">查看绑定</button>
                                ${ir("dep-device-"+$.id,$.name,`
                                ${$.hardwareBinding&&!$.physicalInstalled&&e.canEdit?`<button type="button" class="pacom-btn pacom-btn--sm" data-quick-verify-dev="${n($.id)}">一键复核</button>`:""}
                                <button type="button" class="pacom-btn pacom-btn--sm" data-ping-dev="${n($.id)}" ${e.canEdit?"":'disabled title="需部署编辑权限"'}>定位闪灯</button>
                                <button type="button" class="pacom-btn pacom-btn--sm" data-open-dev-params="${n($.id)}">配置</button>
                                <button type="button" class="pacom-btn pacom-btn--sm" data-ftt-dev="${n($.id)}" ${e.canEdit?"":'disabled title="当前角色为只读权限"'}>单机自检</button>`)}`}
                              </div>
                            </td>
                          </tr>`).join("")}
              </tbody>
            </table>
          </div>

        </div>`}
      </div>
      ${lr(e,!0)}
    </div>
  `}function Kc(e){if(e.tree.projects.length===0)return sn(e.canEdit,e.caps.spatial,"folder-kanban");const t=$o(e.canEdit,e.caps.deviceGroups,"待后端设备分组接口对接"),a=new Map(e.floorDevices.map(c=>[c.id,c])),o=e.groupSearch.trim().toLowerCase(),s=e.groups.filter(c=>[c.name,...c.deviceIds.map(p=>a.get(p)?.name??"")].some(p=>p.toLowerCase().includes(o))),r=s.filter(c=>c.track==="mesh_auto"),i=s.filter(c=>c.track==="cloud_biz"),d=s.find(c=>c.id===e.selectedGroupId)??s[0],v=c=>{const p=c.map(w=>a.get(w)?.name??w).slice(0,3);return p.length===0?"暂未编排成员设备":`${p.join("、")}${c.length>3?` 等 ${c.length} 台`:""}`},m=c=>{const p=c.deviceIds.map(b=>a.get(b)),w=c.track==="mesh_auto"&&c.groupType.includes("灯")&&!p.some(b=>b?.category==="lighting");return`
    <div class="pacom-setting-row dep-group-row" data-selected="${c.id===d?.id}">
      <div class="pacom-setting-meta" style="gap:4px;">
        <span class="pacom-setting-title" style="flex-wrap:wrap; row-gap:4px;">
          <button type="button" class="dep-text-button" data-select-group="${n(c.id)}" aria-expanded="${c.id===d?.id}">${n(c.name)}</button>
          <span class="pacom-badge pacom-badge--neutral" style="white-space:nowrap;">${n(c.groupType)}</span>
          ${w?'<span class="pacom-badge pacom-badge--warning" style="white-space:nowrap;">缺照明执行端</span>':""}
        </span>
        <span class="dep-group-desc">${c.deviceIds.length} 台成员 · ${p.filter(b=>!b||b.connectivity!=="online").length} 台待检查 ｜ ${n(v(c.deviceIds))}</span>
      </div>
      <div class="pacom-setting-control">
        <button type="button" class="pacom-btn pacom-btn--sm" data-test-group="${n(c.id)}" ${e.canEdit?"":'disabled title="需部署编辑权限"'}>组控测试</button>
        ${ir("dep-group-"+c.id,c.name,`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-group="${n(c.id)}" ${t}>编辑</button>
        <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-group="${n(c.id)}" ${t}>删除</button>`)}
      </div>
    </div>`};return`
    <input type="search" class="pacom-input" aria-label="搜索分组或成员" placeholder="搜索组名或成员" data-group-search value="${n(e.groupSearch)}">
    <div class="dep-group-columns">
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title" style="display:inline-flex; align-items:center; gap:6px;">
            <span>端侧蓝牙 Mesh 自治组（${r.length}）</span>
            ${xn("端侧蓝牙 Mesh 自治组说明","用于照明与人感/光感本地自治联动，断网仍可端侧执行；系统会自动纳入本层蓝牙适配器或边缘网关以防状态漏报。")}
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
            ${xn("云端业务分组说明","适用于空调、标牌或行政部门批控场景，无需依赖蓝牙 Mesh 配网，可供空间总览与智能策略复用。")}
          </h2>
        </div>
        <div class="pacom-settings-card">
          ${i.length===0?`<div class="pacom-setting-row"><span class="pacom-row-sub">${o?"没有匹配的云端业务分组":"本层暂无云端业务分组"}</span></div>`:i.map(m).join("")}
        </div>
      </section>
    </div>
    ${d?`<section class="dep-section-card"><h3>${n(d.name)} · 成员</h3>${d.deviceIds.map(c=>{const p=a.get(c);return p?`<div class="pacom-setting-row"><span>${n(p.name)} <small>${n(ba(p.connectivity,!!p.hardwareBinding).label)}</small></span><button class="pacom-btn" data-topo-jump="${n(c)}">定位设备</button></div>`:"<p>成员资料不可用</p>"}).join("")||"<p>尚未添加成员</p>"}</section>`:""}
  `}function Yc(e){if(e.tree.projects.length===0)return sn(e.canEdit,e.caps.spatial,"waypoints");const t=e.floorDevices,a=t.filter(s=>s.category==="gateway"),o=t.filter(s=>s.connectivity==="online");return`<div class="dep-summary-strip"><span>网关 <b>${a.length}</b></span><span>关联末端 <b>${t.filter(s=>s.category!=="gateway"&&s.hardwareBinding).length}</b></span><span>无线末端 <b>${t.filter(s=>s.category!=="gateway"&&s.hardwareBinding&&nn(s)).length}</b> · 有线末端 <b>${t.filter(s=>s.category!=="gateway"&&s.hardwareBinding&&!nn(s)).length}</b></span><span>在线 <b>${o.length} / ${t.length}</b></span><span>基线 ${e.edgeSync.version>0?`v${e.edgeSync.version}`:"待建立"} · ${e.edgeSync.dirty||!e.edgeSync.lastSyncedAt?"待同步":"已同步"}<small>最近同步 ${n(e.edgeSync.lastSyncedAt||"暂无记录")}</small></span></div>
    ${gs("设备网络关系","topo-mode",[["mesh","硬件绑定"],["business","业务联动"]],e.topoMode)}
    ${e.meshFindings.length?`<div class="dep-section-card">${e.meshFindings.map(s=>`<p>${n(s.title)} ${s.deviceId?`<button class="pacom-btn" data-topo-jump="${n(s.deviceId)}">定位</button>`:""}</p>`).join("")}<button class="pacom-btn" data-clear-mesh-findings>清除结果</button></div>`:""}
    ${e.topoMode==="mesh"?Ql(e):`<div class="dep-binding-graph">${e.groups.map(s=>`<div class="dep-graph-branch"><strong class="dep-graph-root">${n(s.name)}<small>${n(s.groupType)}</small></strong><ul class="dep-graph-targets">${s.deviceIds.map(r=>{const i=t.find(d=>d.id===r);return i?`<li><button class="dep-graph-node" data-topo-jump="${n(r)}">${n(i.name)}</button></li>`:"<li>成员资料不可用</li>"}).join("")}</ul></div>`).join("")||"<p>尚未登记业务分组</p>"}</div>`}`}function tn(e,t,a){return e?t?"":`disabled title="${n(a)}"`:'disabled title="当前角色为只读权限"'}function oi(e){const t=[...new Set([e.province?.trim(),e.city?.trim()].filter(o=>!!o))];let a=e.address?.trim()??"";for(const o of t)a.startsWith(o)&&(a=a.slice(o.length).replace(/^[\s·，,]+/u,""));return[t.join(""),a].filter(Boolean).join(" · ")}function rr(e,t,a){const o=[e.projectType?.trim(),oi(e)].filter(Boolean).join(" · ");return`<span class="dep-project-cover" aria-hidden="true">${e.imageUrl?`<img src="${n(e.imageUrl)}" alt="">`:Ae("building-2",20)}</span>
    <span class="dep-project-root-copy"><strong class="dep-project-root-name">${n(e.name)}</strong>
      ${o?`<span class="pacom-row-sub dep-project-address">${n(o)}</span>`:""}
      <span class="pacom-row-sub dep-project-count">${a?"":"可见 "}${t} 栋楼宇</span></span>`}function Xc(e,t){const{projects:a,buildings:o}=e.tree,s=new Map;for(const r of o)s.set(r.projectId,(s.get(r.projectId)??0)+1);return Al("项目",a.map(r=>({id:r.id,name:r.name,search:[r.name,r.projectType,oi(r)].filter(Boolean).join(" "),html:`<button type="button" class="dep-project-card" data-global-space-pick="project:${n(r.id)}">
      ${rr(r,s.get(r.id)??0,e.hasFullSpatialInventory)}</button>`})),t)}function Jc(e,t,a,o="cards"){const{tree:s,canEdit:r,caps:i}=e;if(s.projects.length===0)return sn(r,i.spatial,"layers","deployment",e.hasFullSpatialInventory);const d=s.projects.find(m=>m.id===e.activeProjectId);if(e.viewScope.level==="all-projects"||!d)return Xc(e,o);const v=s.buildings.filter(m=>m.projectId===d.id);if(e.projectDrill==="building"||e.projectDrill==="floor"){const m=v.find(c=>c.id===e.activeBuildingId)??v[0]??null;if(!m)return el(e,d,v,o);if(e.session.scope.deploymentAccess==="project-directory"){const c=e.sortedBuildingFloors(m.id),p=e.projectDrill==="floor"&&c.find(b=>b.id===e.activeFloorId),w=si(d.name,m.name,p?p.name:void 0);if(p){const b=s.zones.filter(k=>k.floorId===p.id);return w+'<h3 class="dep-project-root-name">功能区</h3>'+(b.length?'<ul class="pacom-list">'+b.map(k=>"<li>"+n(k.name)+"</li>").join("")+"</ul>":'<p class="pacom-row-sub">暂无可访问的功能区。</p>')}return w+'<h3 class="dep-project-root-name">楼层</h3>'+(c.length?c.map(b=>'<button type="button" class="dep-project-card" data-drill-floor-btn="'+n(b.id)+'">'+n(b.name)+"</button>").join(""):'<p class="pacom-row-sub">暂无可访问的楼层。</p>')}if(e.projectDrill==="floor"){const c=e.sortedBuildingFloors(m.id),p=c.find(w=>w.id===e.activeFloorId)??c[0]??null;if(p)return ed(e,d,m,c,p,t,a)}return Qc(e,d,m)}return el(e,d,v,o)}function cr(e,t,a){return a?e.managedFloorMode==="selected"?t.length?`指定楼层 · ${t.length>6?`${t.length} 个已建楼层`:t.map(o=>o.name).join("、")}`:"指定楼层 · 尚未添加":e.managedFloorMode?`整栋 · 地上 ${e.aboveFloors} 层${e.belowFloors>0?` · 地下 ${e.belowFloors} 层`:""}${e.hasRoof?" · 含 RF":""}`:`已建档 ${t.length} 层${t.some(o=>o.kind==="roof")?"（含 RF）":""} · 管理范围待确认`:`可见 ${t.length} 层${t.some(o=>o.kind==="roof")?"（含 RF）":""}`}function si(e,t,a){return`<nav class="dep-project-location" aria-label="当前位置">
    <button type="button" class="dep-project-location-link" data-proj-drill="overview">${n(e)}</button>
    <span class="dep-project-location-sep" aria-hidden="true">›</span>
    ${a?`<button type="button" class="dep-project-location-link" data-proj-drill="building">${n(t)}</button><span class="dep-project-location-sep" aria-hidden="true">›</span><span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${n(a)}</span>`:`<span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${n(t)}</span>`}
  </nav>`}function el(e,t,a,o){const{canEdit:s,caps:r}=e,i=s||!!e.session.scope.projectProfileWriteIds?.includes(t.id),d=tn(i,r.updateProject,"待项目编辑接口对接"),v=tn(s,r.spatial,"待后端空间建档接口对接"),m=tn(s,r.createBuilding,"暂不支持创建楼宇与楼层"),c=_c(t),p=e.hasProjectMap&&t.location?.confirmed&&Io(t.location)&&Yn(t.location.crs),w=oi(t),b=e.hasFullSpatialInventory,k=!s||!r.createBuilding,$=t.description?.trim(),g=c?`<a href="${n(c)}" target="_blank" rel="noopener noreferrer">查看地图</a>`:p?`<details data-recorded-map><summary>查看地图</summary><span role="status"></span><figure hidden>
        <img alt="${n(t.name)}项目位置"><span aria-hidden="true" class="reg-map-pin">${Ae("map-pin",20)}</span>
        <figcaption class="reg-map-attribution"></figcaption></figure></details>`:"";return`
    <section class="dep-project-config dep-project-config--overview" aria-label="项目资料与楼宇">

      <div class="dep-project-strip">
        <div class="dep-project-summary-row"><div class="dep-project-strip-main">
          ${rr(t,a.length,b)}
        </div>
        <button type="button" class="dep-project-location-link dep-directory-back" data-global-space-pick="all">${Ae("chevron-left",14)} 全部项目</button>
        ${i?`<button type="button" class="pacom-btn" data-open-edit-proj="1" ${d}>${Ae("pencil",16)} 编辑项目</button>`:""}
        </div>
        <details class="dep-project-record"><summary><span>项目资料</span>${Ae("chevron-down",16)}</summary>
          <dl>${w||g||t.location?`<dt>项目地址</dt><dd>${n(w)}${g}${t.location&&!t.location.confirmed?'<span class="pacom-row-sub">项目位置待核对</span>':""}</dd>`:""}
            <dt>项目时区</dt><dd>${t.timezone?n(Vl(t.timezone)):"尚未设置"}</dd>
            ${$?`<dt>项目说明</dt><dd class="dep-project-description">${n($)}</dd>`:""}
          </dl></details>
      </div>
      ${a.length===0?`<section class="dep-first-project dep-first-building">
            <span class="dep-first-icon" aria-hidden="true">${Ae("building-2",20)}</span>
            <h3>${b?"尚无楼宇":"暂无可访问的楼宇"}</h3>
            <p>${k?"请联系机构管理员核对楼宇访问范围。":b?"创建项目中的第一栋楼宇。":"可创建楼宇，或联系机构管理员核对现有楼宇的访问范围。"}</p>
            ${k?"":`<button type="button" class="pacom-btn" data-open-new-bld="1">${Ae("plus",16)} 创建楼宇</button>`}
          </section>`:Al("楼宇",a.map(f=>{const S=e.sortedBuildingFloors(f.id),L=f.managedFloorMode==="whole"&&b?vs(f,S):[],te=cr(f,S,b);return{id:f.id,name:f.name,search:[f.name,te].join(" "),html:`<button type="button" class="dep-project-card" data-drill-building="${n(f.id)}" aria-label="进入 ${n(f.name)} 楼层配置">
                <span class="dep-project-cover" aria-hidden="true">${f.imageUrl?`<img src="${n(f.imageUrl)}" alt="">`:Ae("building-2",20)}</span>
                <span class="dep-project-root-copy"><strong class="dep-project-root-name">${n(f.name)}</strong>
                <span class="pacom-row-sub dep-project-address">${n(te)}</span></span></button>
                ${s?`<div class="dep-directory-actions">${L.length?`<button type="button" class="pacom-btn pacom-btn--ghost" data-fill-missing-floors="${n(f.id)}" ${v}>补齐 ${L.length} 个规划楼层</button>`:""}
                <button type="button" class="pacom-btn pacom-btn--ghost" data-edit-building="${n(f.id)}" ${v}>编辑</button></div>`:""}`}}),o,s?`<button type="button" class="pacom-btn" data-open-new-bld ${m}>${Ae("plus",16)} 创建楼宇</button>`:"")}
    </section>
  `}function Qc(e,t,a){const{canEdit:o,caps:s}=e,r=tn(o,s.spatial,"待后端空间建档接口对接"),i=e.sortedBuildingFloors(a.id),d=i.filter(g=>!g.plan),v=d.length,m=v===1?d[0]:null,c=i.filter(g=>e.tree.zones.filter(f=>f.floorId===g.id).length===0).length,p=e.hasFullSpatialInventory&&a.managedFloorMode==="whole"?vs(a,i):[],w=i.filter(g=>!g.areaSqm),b=w.filter(g=>g.kind==="above"?!0:g.kind==="below"?e.batchAreaIncludeBelow:g.kind==="roof"?e.batchAreaIncludeRoof:!1),k=e.floorListSearch.trim().toLowerCase(),$=i.filter(g=>{if(e.floorListFilter==="missing_plan"&&g.plan||e.floorListFilter==="missing_zone"&&e.tree.zones.filter(f=>f.floorId===g.id).length>0)return!1;if(k){const f=e.tree.zones.filter(S=>S.floorId===g.id).map(S=>S.name).join(" ");if(!`${g.name} ${f}`.toLowerCase().includes(k))return!1}return!0});return`
    <div class="dep-project-config dep-project-config--building">
    <div class="dep-drill-bar">
      <div class="dep-project-heading-copy">
        ${si(t.name,a.name)}
        <details class="dep-building-photo"><summary><span role="heading" aria-level="3">整栋楼宇图</span></summary>${a.imageUrl?`<img loading="lazy" src="${n(a.imageUrl)}" alt="${n(a.name)}整栋楼宇图">`:`<p class="pacom-row-sub">尚未上传楼宇图片。</p>${o&&s.spatial?`<button type="button" class="pacom-btn" data-edit-building="${n(a.id)}">上传楼宇图片</button>`:""}`}</details>
        <div class="dep-project-heading-meta">
        <span class="pacom-row-sub dep-project-managed-description">${n(cr(a,i,e.hasFullSpatialInventory))}</span>
        </div>
      </div>
      <div class="pacom-unified-head-actions">
        <div class="dep-row-menu-wrap dep-l2-more-wrap">
          <button type="button" class="pacom-square-icon-btn" data-toggle-l2-more="1" aria-haspopup="menu" aria-expanded="${e.l2MoreOpen}" aria-label="更多楼宇操作" title="更多楼宇操作">
            ${Ae("more-horizontal",16)}
          </button>
          ${e.l2MoreOpen?`<div class="dep-row-menu" role="menu" style="min-width:148px;">
                   <button type="button" class="dep-row-menu-item" role="menuitem" data-edit-building="${n(a.id)}" ${r}>楼宇参数</button>
                   ${w.length>0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-batch-fill-area="${n(a.id)}" ${r}>批量填面积</button>`:""}
                   ${i.length>0&&p.length>0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-fill-missing-floors="${n(a.id)}" ${r}>补齐缺失 ${p.length} 层</button>`:""}
                   ${i.length>0&&v===0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-open-batch-modal="1" ${r}>批量替换底图</button>`:""}
                 </div>`:""}
        </div>
        ${i.length?`<button type="button" class="pacom-btn" data-open-new-floor="1" ${r}>新增楼层</button>`:""}
        ${m?`<label class="pacom-btn pacom-btn--primary dep-project-upload" style="opacity:${!o||!s.spatial?"0.45":"1"};">
                 <span>上传 ${n(m.name)} 底图</span>
                 <input type="file" class="dep-project-file-input" name="singleMissingPlan_${n(m.id)}" accept="image/*" data-upload-floor="${n(m.id)}" ${r} />
               </label>`:v>1?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-batch-modal="1" ${r}>批量上传底图</button>`:""}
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
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorListFilter==="missing_plan"}" data-floor-list-filter="missing_plan">缺底图 ${v}</button>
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
                     <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${b.length===0||!o||!s.spatial?"disabled":""}>应用至 ${b.length} 个空缺层</button>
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
                ${$.length===0?'<tr><td colspan="6"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>当前筛选无匹配楼层</strong><span>可切换回「全部」查看已建楼层。</span></div></td></tr>':$.map(g=>{const f=e.tree.zones.filter(S=>S.floorId===g.id);return`
                            <tr style="cursor:pointer;" data-drill-floor="${n(g.id)}">
                              <td>
                                <div style="display:inline-flex; align-items:center; gap:8px;">
                                  <span class="pacom-dot ${g.plan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                  <strong>${n(g.name)}</strong>
                                </div>
                              </td>
                              <td><span class="pacom-row-sub">${g.areaSqm?`${g.areaSqm} m²`:"—"}</span></td>
                              <td><div class="dep-project-boundary-summary">${g.managementBoundary?.mode==="partial"?`<span>部分区域</span><span class="pacom-row-sub">${n(g.managementBoundary.areaName)}</span>${kn(g)?'<span class="pacom-badge pacom-badge--warning">边界待复核</span>':""}`:"<span>整层</span>"}</div></td>
                              <td>
                                <div style="display:inline-flex; align-items:center; gap:8px;">
                                  ${g.plan?`<button type="button" class="dep-floor-thumb" data-open-lightbox="1" data-lb-title="${n(a.name)} ${n(g.name)} 平面底图" data-lb-src="${n(g.plan.imageUrl)}" title="查看大图"><img src="${n(g.plan.imageUrl)}" alt="${n(g.name)}" /></button>
                                         <span class="pacom-badge ${e.planChangeAlerts[g.id]?"pacom-badge--warning":"pacom-badge--online"}">${e.planChangeAlerts[g.id]?"换图待核对":"已就绪"}</span>`:'<span class="pacom-badge pacom-badge--warning">待上传</span>'}
                                  <label class="pacom-btn pacom-btn--ghost pacom-btn--sm dep-project-upload" data-stop-row="1" style="opacity:${!o||!s.spatial?"0.45":"1"};">
                                    <span>${g.plan?"替换":"上传"}</span>
                                    <input type="file" class="dep-project-file-input" name="floorPlan_${n(g.id)}" accept="image/*" data-upload-floor="${n(g.id)}" ${r} />
                                  </label>
                                </div>
                              </td>
                              <td>
                                ${f.length>0?`<span>${f.length} 区</span> <span class="pacom-row-sub" style="margin-left:4px;">${n(f.slice(0,2).map(S=>S.name.replace(new RegExp(`^${g.name}\\s*`,"i"),"")).join("、"))}${f.length>2?"…":""}</span>`:'<span class="pacom-row-sub">未划分</span>'}
                              </td>
                              <td>
                                <div style="display:flex; justify-content:flex-end; gap:6px;">
                                  <button type="button" class="pacom-btn pacom-btn--sm" data-drill-floor-btn="${n(g.id)}">${o?"配置楼层":"查看楼层"}</button>
                                </div>
                              </td>
                            </tr>`}).join("")}
              </tbody>
            </table>
          </div>
          <div class="pacom-table-footer">
            <span>显示 ${$.length} / ${i.length} 层 ｜ 已传底图 ${i.length-v} 层</span>
          </div>
        </div>`}
    </div>
  `}function ed(e,t,a,o,s,r,i){const{canEdit:d,caps:v}=e,m=tn(d,v.spatial,"待后端空间建档接口对接"),c=tn(d,v.floorDocs,"待后端工程资料接口对接"),p=e.tree.zones.filter(S=>S.floorId===s.id),w=e.floorDocs.filter(S=>S.floorId===s.id),b=e.floorDevices.filter(S=>S.floorId===s.id),k=e.floorDeviceLoadState?.[s.id],$=ts(s.id,e.tree,e.session.scope,v.spatial,e.buildingDevicesByFloor.get(s.id),k),g=o.filter(S=>S.id!==s.id),f=d&&v.spatial;return`
    <div class="dep-project-config dep-project-config--floor">
    <div class="dep-drill-bar">
      <div class="dep-project-heading-copy">
        ${si(t.name,a.name,s.name)}
        <div class="dep-project-heading-meta">
          <span class="pacom-row-sub">${s.plan?`底图 v${s.plan.planVersion}`:"待上传底图"} · ${p.length} 个功能区</span>
        </div>
      </div>
      ${s.plan?`<div class="pacom-unified-head-actions">
        <button type="button" class="pacom-btn" data-jump-floor-marking="${n(s.id)}">前往设备标记 →</button>
      </div>`:""}
    </div>

    <div class="dep-floor-workbench">
      <div class="dep-fit-area"><button type="button" class="dep-whole-building" data-return-whole aria-label="返回整栋楼宇" title="整栋楼宇">${Ae("building-2",16)}</button>${Jl(o,s.id,"drill-floor-btn")}${s.plan?zc():""}</div>
      <button type="button" data-floor-inspector class="pacom-btn dep-inspector-switch" aria-expanded="true">收起详情</button>
      ${s.plan?r(s):""}
    <div class="dep-plan-preview-box" ${f?`data-single-floor-drop="${n(s.id)}"`:""}>
      ${s.plan?`<div class="dep-plan-toolbar">
        <button type="button" class="dep-plan-tool-btn" data-open-lightbox="1" data-lb-title="${n(a.name)} ${n(s.name)} 平面底图" data-lb-src="${n(s.plan.imageUrl)}">查看大图</button>
        <label class="dep-plan-tool-btn dep-project-upload" style="opacity:${f?"1":"0.45"};">
          <span>替换底图</span>
          <input type="file" class="dep-project-file-input" name="floorPlanDrop_${n(s.id)}" accept="image/*" data-upload-floor="${n(s.id)}" ${m} />
        </label>
        ${s.managementBoundary?.mode==="partial"||p.some(S=>S.outline)?"":`<button type="button" class="dep-plan-tool-btn" style="color:var(--pacom-status-critical);" data-clear-floor-plan="${n(s.id)}" ${m}>移除底图</button>`}
      </div>`:""}
      ${s.plan?i(s):`<div class="dep-plan-empty-drop">
               <div class="dep-empty-icon">${Ae("upload",20)}</div>
               <strong role="heading" aria-level="3" style="font-size:14px; color:var(--pacom-text-primary);">${n(s.name)} 尚未上传平面底图</strong>
               <span class="pacom-row-sub">${f?"拖拽图片到此处，或选择文件。支持 WebP / PNG / JPG。":d?"底图上传功能暂不可用。":"可由具有编辑权限的成员上传底图。"}</span>
               ${f?`<label class="pacom-btn pacom-btn--primary dep-project-upload">
                 <span>选择平面图文件</span>
                 <input type="file" class="dep-project-file-input" name="floorPlanEmpty_${n(s.id)}" accept="image/*" data-upload-floor="${n(s.id)}" ${m} />
               </label>`:""}
             </div>`}
    </div>

    ${s.plan?"":r(s)}
    </div>

    <section class="pacom-section">
      <div class="pacom-section-head">
        <h2 class="pacom-section-title">楼层属性与空间划分</h2>
        <span class="pacom-row-sub">${k?.state==="loaded"?`已关联 ${b.length} 台设备`:"设备清单待核实"} ｜ ${p.length} 个功能区</span>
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
          <button type="button" class="pacom-btn pacom-btn--danger" data-delete-floor="${n(s.id)}" ${$?`disabled title="${n($)}"`:""}>删除楼层</button>
        </div>

        <div class="pacom-setting-row" style="justify-content:space-between; gap:12px;">
          <div style="display:flex; align-items:center; gap:8px;">
            <div class="pacom-tabs" role="tablist" aria-label="楼层附属配置">
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorDetailTab==="zones"}" data-floor-detail-tab="zones">功能区（${p.length}）</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorDetailTab==="docs"}" data-floor-detail-tab="docs">工程资料（${w.length}）</button>
            </div>
            ${xn("功能区与工程资料说明","功能区用于按办公区、实验区、会议室等逻辑范围归类设备与策略；跨楼层复用名称和类型，轮廓在各层图纸上分别绘制。")}
          </div>
          ${e.floorDetailTab==="zones"?p.length>0&&g.length>0?`<button type="button" class="pacom-btn" data-open-copy-zones="${n(s.id)}" ${m}>复用至其他层…</button>`:"":`<label class="pacom-btn" style="cursor:${!d||!v.floorDocs?"not-allowed":"pointer"}; opacity:${!d||!v.floorDocs?"0.45":"1"};">
                   <span>+ 关联文件</span>
                   <input type="file" name="attachDoc_${n(s.id)}" accept=".pdf,.xlsx,.xls,.csv,.doc,.docx,.dwg,.png,.jpg,.jpeg,.webp,.txt" data-attach-doc="${n(s.id)}" style="display:none;" ${c} />
                 </label>`}
        </div>

        ${e.floorDetailTab==="zones"?`
              ${p.length===0?`
                  <div class="pacom-setting-row" style="flex-direction:column; align-items:flex-start; gap:10px;">
                    <span class="pacom-row-sub">可用模板批量添加功能区名称，再在图上绘制轮廓。</span>
                    <div style="display:flex; flex-wrap:wrap; gap:8px;">
                      ${Hl.map(S=>`<button type="button" class="pacom-btn pacom-btn--sm" data-apply-zone-tpl="${n(S.key)}" data-tpl-floor="${n(s.id)}" ${m}>+ ${n(S.label)}</button>`).join("")}
                    </div>
                  </div>`:p.map(S=>e.editingZoneId===S.id?`
                            <form class="pacom-setting-row" style="gap:10px; justify-content:flex-start; align-items:flex-end;" data-save-edit-zone="${n(S.id)}" data-zone-floor="${n(s.id)}">
                              <label class="dep-field" style="width:220px;">
                                <span class="dep-field-label">功能区名称</span>
                                <input class="pacom-input" name="zName" maxlength="80" value="${n(S.name)}" required ${m} />
                              </label>
                              <label class="dep-field" style="width:140px;">
                                <span class="dep-field-label">空间类型</span>
                                <select class="pacom-select" name="zCat" ${m}>
                                  ${Object.keys(Un).map(L=>`<option value="${L}" ${S.category===L?"selected":""}>${Un[L]}</option>`).join("")}
                                </select>
                              </label>
                              <button type="submit" class="pacom-btn pacom-btn--primary" ${m}>保存</button>
                              <button type="button" class="pacom-btn" data-cancel-edit-zone="1">取消</button>
                            </form>`:`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">${n(S.name)} <span class="pacom-badge pacom-badge--neutral">${n(Un[S.category]??S.category)}</span></span><span class="pacom-row-sub">${S.outline?Zn(S,s)?"轮廓待复核":"已绘制轮廓":"待绘制"}</span>
                              </div>
                              <div class="pacom-setting-control">
                                ${s.plan?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-zone-list-draw="${n(S.id)}" ${kn(s)?'disabled title="请先复核管理边界"':m}>${S.outline?Zn(S,s)?"复核轮廓":"编辑轮廓":"绘制轮廓"}</button>`:""}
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
                    ${Object.keys(Un).map(S=>`<option value="${S}">${Un[S]}</option>`).join("")}
                  </select>
                </label>
                <button type="submit" class="pacom-btn" ${m}>+ 添加功能区</button>
              </form>`:w.length===0?'<div class="pacom-setting-row"><span class="pacom-row-sub">本层暂无关联竣工图纸或设备手册，可点击右上角「+ 关联文件」挂载。</span></div>':w.map(S=>`
                    <div class="pacom-setting-row">
                      <div class="pacom-setting-meta">
                        <span class="pacom-setting-title">${n(S.name)}</span>
                        <span class="pacom-row-sub">${n(S.boundScope)} · ${S.planVersion?`关联底图 v${S.planVersion}`:"未记录底图版本"} ｜ ${n(S.size)} ｜ ${n(S.updatedAt)}</span>
                      </div>
                      <div class="pacom-setting-control">
                        <select class="pacom-select" name="docCat_${n(S.id)}" data-doc-category="${n(S.id)}" aria-label="资料分类" style="width:108px;" ${tn(d,v.manageDocs,"待后端资料分类接口对接")}>
                          ${kc.map(L=>`<option value="${L}" ${S.category===L?"selected":""}>${L}</option>`).join("")}
                        </select>
                        <button type="button" class="pacom-btn pacom-btn--sm" data-preview-doc="${n(S.id)}">${S.fileUrl?"打开":"查阅"}</button>
                        <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-doc="${n(S.id)}" ${tn(d,v.manageDocs,"待后端工程资料删除接口对接")}>删除</button>
                      </div>
                    </div>`).join("")}
      </div>
    </section>
    </div>
  `}function Vo(e,t,a){const o=e.projects.find(i=>i.id===t?.projectId);if(!o)return{level:"overview",projectId:(e.projects.find(d=>d.id===a)??e.projects[0])?.id??""};const s=e.buildings.find(i=>i.id===t?.buildingId&&i.projectId===o.id);if(!s||t?.level==="overview")return{level:"overview",projectId:o.id};const r=e.floors.find(i=>i.id===t?.floorId&&i.buildingId===s.id);return!r||t?.level!=="floor"?{level:"building",projectId:o.id,buildingId:s.id}:{level:"floor",projectId:o.id,buildingId:s.id,floorId:r.id}}function Tn(e,t){return e.querySelector(`[name="${t}"]`)?.value??""}function td(e,t){const a=e.querySelector('[name="bFloorMode"]:checked')?.value;return{name:Tn(e,"bName"),area:Tn(e,"bArea"),stdFloorArea:Tn(e,"bStdFloorArea"),above:Tn(e,"bAbove"),below:Tn(e,"bBelow"),hasRoof:e.querySelector('[name="bRoof"]')?.checked??!1,floorMode:a==="whole"||a==="selected"?a:"",selectedFloors:Tn(e,"bSelectedFloors"),imageUrl:t}}function tl(e,t){const a=e.name.trim(),o=e.area.trim()?Number(e.area):null;if(!a||o!==null&&(!Number.isFinite(o)||o<0))return null;const s={};if(a!==t.name.trim()&&(s.name=a),o!==(t.areaSqm??null)&&(s.areaSqm=o),e.imageUrl&&e.imageUrl!==t.imageUrl&&(s.imageUrl=e.imageUrl),t.managedFloorMode!=="selected"&&(e.above!==String(t.aboveFloors)||e.below!==String(t.belowFloors)||e.hasRoof!==t.hasRoof)){const r=Number(e.above),i=Number(e.below);if(!e.above.trim()||!e.below.trim()||!Number.isInteger(r)||r<0||r>Xt.above||!Number.isInteger(i)||i<0||i>Xt.below||!(r||i||e.hasRoof))return null;r!==t.aboveFloors&&(s.aboveFloors=r),i!==t.belowFloors&&(s.belowFloors=i),e.hasRoof!==t.hasRoof&&(s.hasRoof=e.hasRoof)}return s}function co(e,t){e.selected=t,e.insertAfter=void 0;const a=e.vertices[t];a&&(e.cursor={...a})}function ad(e,{floor:t,zones:a}){const o=a.find(s=>s.id===e.id);return(!e.id||!!o)&&e.revision===(o?.revision??0)&&e.planVersion===t.plan?.planVersion&&e.boundaryRevision===(t.managementBoundary?.revision??0)}const Rn=e=>Math.round(Math.max(0,Math.min(1,e))*1e4)/1e4,nd={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},Ho=e=>`left:${e.x*100}%;top:${e.y*100}%`;function od(){const e=new Map,t=new Map;function a(r,i){if(!r.plan)return;const d=structuredClone(i?.outline?.vertices??[]);e.set(r.id,{id:i?.id,name:i?.name??"",category:i?.category??"office",revision:i?.revision??0,planVersion:r.plan.planVersion,boundaryRevision:r.managementBoundary?.revision??0,vertices:d,history:[],selected:-1,cursor:d.at(-1)??{x:.5,y:.5},saving:!1,error:""}),i&&t.set(r.id,i.id)}function o(r){const{floor:i,zones:d,devices:v,canWrite:m}=r;if(!i.plan)return"";const c=e.get(i.id),p=c&&m(c.id)?c:void 0,w=d.find(S=>S.id===t.get(i.id)),b=kn(i),k=!!(p&&(p.conflict||!ad(p,r))),$=!!p&&!k,g=d.filter(S=>S.outline).length,f=p?.saving?" disabled":"";return`<section class="dep-zone-studio" data-zone-workspace="${n(i.id)}" aria-label="楼层功能区图纸">
      <div class="dep-zone-tools">
        ${p?`<strong role="heading" aria-level="3">${p.id?"编辑功能区":"绘制功能区"}</strong>`:`${d.length>6?'<input class="pacom-input" type="search" placeholder="搜索功能区" aria-label="搜索本层功能区" data-zone-search>':""}<label class="dep-zone-choice">功能区
          <select class="pacom-select" data-zone-choice>
            <option value="">全部功能区（${d.length}）</option>
            ${d.map(S=>`<option value="${n(S.id)}"${S.id===w?.id?" selected":""}>${n(S.name)}${S.outline?Zn(S,i)?" · 待复核":"":" · 待绘制"}</option>`).join("")}
          </select></label>
          ${w&&m(w.id)?`<button type="button" class="pacom-btn" data-zone-edit${b?" disabled":""}>${w.outline?Zn(w,i)?"复核轮廓":"编辑轮廓":"绘制轮廓"}</button>
            <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-remove>删除功能区</button>`:""}
          ${m()?`<button type="button" class="pacom-btn" data-zone-new${b?" disabled":""}>绘制功能区</button>`:""}`}
      </div>
      ${$?`<div class="dep-zone-tools">
        <label class="dep-boundary-field"><span>功能区名称</span><input class="pacom-input" maxlength="80" data-zone-name value="${n(p.name)}"${f}></label>
        <label class="dep-boundary-field"><span>空间类型</span><select class="pacom-select" data-zone-type${f}>${Object.entries(Un).map(([S,L])=>`<option value="${S}"${p.category===S?" selected":""}>${L}</option>`).join("")}</select></label>
      </div>`:""}
      <div class="dep-zone-paper"><div class="dep-zone-image">
        <img src="${n(i.plan.imageUrl)}" alt="${n(i.name)} 平面底图" draggable="false">
        ${ni(i,d,{selectedId:w?.id,omitId:$?p.id:void 0,action:p?void 0:"pick-zone",labels:!p})}
        ${v.filter(S=>S.floorId===i.id&&S.planPoint).map(S=>`<span class="dep-zone-device" data-zone-device="${n(S.id)}" style="${Ho(S.planPoint)}" title="${n(S.name)}"></span>`).join("")}
        ${$?`<div class="dep-zone-draw" data-zone-canvas tabindex="0" aria-label="功能区图纸。方向键移动光标，回车落点。">
          <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true"><polygon class="plan-zone-shape is-selected" data-zone-line /></svg>
          <div data-zone-handles aria-hidden="true"></div><span class="dep-zone-cursor" data-zone-cursor></span>
        </div>`:""}
      </div></div>
      ${k?`<p role="status">图纸、边界或功能区已更新。请重新载入后核对轮廓。</p>
        <div class="dep-zone-tools"><button type="button" class="pacom-btn" data-zone-reload>载入最新图纸</button><button type="button" class="pacom-btn" data-zone-cancel>取消</button></div>`:""}
      ${$?`<p class="pacom-row-sub">沿边线依次点选顶点。可拖动顶点，或选中顶点后在图上点选新位置。键盘用方向键移动，回车落点。</p>
        <div class="dep-zone-tools">
          <select class="pacom-select" data-zone-vertex aria-label="选择要编辑的顶点"${f}></select>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-insert${f}>在其后加点</button>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-drop-vertex${f}>删除顶点</button>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-undo${f}>撤销</button>
          <span class="pacom-row-sub" data-zone-count aria-live="polite"></span>
        </div>
        <p class="dep-boundary-error" role="status" data-zone-error></p>
        <div class="dep-zone-tools dep-zone-commit"><button type="button" class="pacom-btn" data-zone-cancel${f}>取消</button>
          <button type="button" class="pacom-btn pacom-btn--primary" data-zone-save>${p.saving?"保存中…":"保存功能区"}</button></div>`:!k&&(b||g<d.length)?`<p class="pacom-row-sub">${b?"请先在管理边界中复核新图纸，再编辑功能区。":`本层有 ${d.length-g} 个功能区待绘制。`}</p>`:""}
    </section>`}function s(r,i,d){const{floor:v,zones:m}=i,c=r.querySelector("[data-zone-workspace]");if(!c||c.dataset.zoneWorkspace!==v.id)return;const p=B=>c.querySelector(B),w=B=>{c.isConnected&&(c.outerHTML=o(i),s(r,i,d),r.querySelector(B)?.focus())},b=B=>{t.set(v.id,B),w("[data-zone-choice]")};p("[data-zone-search]")?.addEventListener("input",B=>{const U=B.currentTarget.value.trim().toLowerCase();c.querySelectorAll("[data-zone-choice] option").forEach(Y=>{Y.hidden=!!Y.value&&!Y.text.toLowerCase().includes(U)})}),p("[data-zone-choice]")?.addEventListener("change",B=>b(B.currentTarget.value)),c.querySelectorAll("[data-pick-zone]").forEach(B=>B.addEventListener("click",()=>b(B.dataset.pickZone)));const k=m.find(B=>B.id===t.get(v.id));p("[data-zone-new]")?.addEventListener("click",()=>{a(v),w("[data-zone-name]")}),p("[data-zone-edit]")?.addEventListener("click",()=>{a(v,k),w("[data-zone-name]")}),p("[data-zone-remove]")?.addEventListener("click",()=>{k&&d.remove(k)}),p("[data-zone-cancel]")?.addEventListener("click",()=>{e.delete(v.id),w("[data-zone-choice]")}),p("[data-zone-reload]")?.addEventListener("click",async()=>{e.delete(v.id),await d.reload()});const $=e.get(v.id),g=p("[data-zone-canvas]");if(!$||!g)return;const f=$,S=p("[data-zone-vertex]"),L=p("[data-zone-save]"),te=p("[data-zone-name]"),pe=p("[data-zone-type]"),fe=p("[data-zone-drop-vertex]"),le=p("[data-zone-insert]"),ie=p("[data-zone-undo]"),K=p("[data-zone-handles]"),oe=p("[data-zone-line]"),ue=p("[data-zone-cursor]"),je=p("[data-zone-error]"),ce=p("[data-zone-count]");function me(B){oe.setAttribute("points",Xs(B)),K.innerHTML=B.map((U,Y)=>`<i class="dep-zone-handle${Y===f.selected?" is-selected":""}" style="${Ho(U)}"></i>`).join(""),ue.style.cssText=Ho(f.cursor)}function Le(){me(f.vertices);const B=f.insertAfter===void 0?"新增顶点":`在顶点 ${f.insertAfter+1} 后新增`;S.innerHTML=`<option value="-1">${B}</option>`+f.vertices.map((Y,ve)=>`<option value="${ve}">顶点 ${ve+1}</option>`).join(""),S.value=String(f.selected),fe.disabled=f.saving||f.selected<0,le.disabled=fe.disabled||f.vertices.length>=go,ie.disabled=f.saving||!f.history.length,ce.textContent=`${f.vertices.length} 个顶点`;const U=Ir(v,m,f.vertices,f.id);je.textContent=f.error||(f.vertices.length>=3?U:""),je.hidden=!je.textContent,L.disabled=f.saving||!f.name.trim()||!!U}function G(B,U){f.history.push(f.vertices),f.vertices=B,co(f,U),f.error="",Le()}function re(B){if(!f.saving)if(f.cursor=B,f.selected>=0){const U=f.vertices[f.selected];(U.x!==B.x||U.y!==B.y)&&G(f.vertices.map((Y,ve)=>ve===f.selected?B:Y),f.selected)}else if(f.vertices.length<go){const U=[...f.vertices];U.splice(f.insertAfter===void 0?U.length:f.insertAfter+1,0,B),G(U,-1)}else f.error=`最多可绘制 ${go} 个顶点。`,Le()}const _=B=>{const U=g.getBoundingClientRect();return{x:Rn((B.clientX-U.left)/U.width),y:Rn((B.clientY-U.top)/U.height)}};let q;g.addEventListener("pointerdown",B=>{if(B.button!==0||f.saving||q)return;B.preventDefault(),g.focus({preventScroll:!0});const U=_(B),Y=g.getBoundingClientRect();let ve=-1,Ie=B.pointerType==="touch"?13:8;f.vertices.forEach((nt,Q)=>{const se=Math.hypot((U.x-nt.x)*Y.width,(U.y-nt.y)*Y.height);se<Ie&&(ve=Q,Ie=se)}),ve>=0&&co(f,ve),q={id:B.pointerId,vertex:ve,x:B.clientX,y:B.clientY},g.setPointerCapture(B.pointerId),Le()}),g.addEventListener("pointermove",B=>{if(q?.id!==B.pointerId||q.vertex<0)return;const U=_(B);me(f.vertices.map((Y,ve)=>ve===q.vertex?U:Y))}),g.addEventListener("pointerup",B=>{if(q?.id!==B.pointerId)return;const U=Math.hypot(B.clientX-q.x,B.clientY-q.y)>2;q.vertex<0||U?re(_(B)):Le(),q=void 0}),g.addEventListener("pointercancel",()=>{q=void 0,Le()}),g.addEventListener("keydown",B=>{if(f.saving)return;const U=nd[B.key];if(U){B.preventDefault();const Y=B.shiftKey?.05:.01;f.cursor={x:Rn(f.cursor.x+U[0]*Y),y:Rn(f.cursor.y+U[1]*Y)},ue.style.cssText=Ho(f.cursor)}else(B.key==="Enter"||B.key===" ")&&(B.preventDefault(),re({...f.cursor}))}),S.addEventListener("change",()=>{co(f,Number(S.value)),Le(),g.focus()}),te.addEventListener("input",()=>{f.name=te.value,Le()}),pe.addEventListener("change",()=>{f.category=pe.value}),le.addEventListener("click",()=>{const B=f.selected,U=f.vertices[B],Y=f.vertices[(B+1)%f.vertices.length];co(f,-1),f.insertAfter=B,f.cursor={x:Rn((U.x+Y.x)/2),y:Rn((U.y+Y.y)/2)},Le(),g.focus()}),fe.addEventListener("click",()=>{G(f.vertices.filter((B,U)=>U!==f.selected),-1),g.focus()}),ie.addEventListener("click",()=>{f.vertices=f.history.pop(),co(f,-1),f.error="",Le(),g.focus()}),L.addEventListener("click",async()=>{if(!(L.disabled||f.saving)){f.saving=!0;for(const B of c.querySelectorAll("input,select,button"))B.disabled=!0;L.textContent="保存中…";try{const B=await d.save({id:f.id,name:f.name.trim(),category:f.category,floorId:v.id,expectedRevision:f.revision,drawing:{vertices:structuredClone(f.vertices),expectedPlanVersion:f.planVersion,expectedBoundaryRevision:f.boundaryRevision}});e.get(v.id)===f&&e.delete(v.id),t.set(v.id,B.id),d.saved(B)}catch(B){f.saving=!1,f.conflict=[404,409,412].includes(Number(B?.status))||/^(404|409|412) /.test(String(B instanceof Error?B.message:B)),f.error=(B instanceof Error?B.message:String(B)).replace(/^\d{3} [A-Z_]+: /,""),c.isConnected?w(f.conflict?"[data-zone-reload]":"[data-zone-name]"):r.querySelector("[data-zone-workspace]")?.dataset.zoneWorkspace===v.id&&await d.reload()}}}),Le()}return{render:o,bind:s,open(r,i){e.has(r.id)||a(r,i)},removed(r,i){e.get(r)?.id===i&&e.delete(r),t.get(r)===i&&t.delete(r)}}}const Wo=e=>Math.round(Math.max(0,Math.min(1,e))*1e4)/1e4;function dr(e,t){const a=e.map(({x:i,y:d})=>`${i*1e3},${d*1e3}`).join(" "),o=e.length>=3?`<polygon class="dep-boundary-outline" points="${a}"/>`:`<polyline class="dep-boundary-outline" points="${a}"/>`,s=e.map(({x:i,y:d})=>`<circle class="dep-boundary-vertex" cx="${i*1e3}" cy="${d*1e3}" r="7" />`).join(""),r=t?`<circle class="dep-boundary-cursor" cx="${t.x*1e3}" cy="${t.y*1e3}" r="12" />`:"";return o+s+r}function as(e){return!e.saving&&(e.mode==="whole"||e.areaName.trim().length>0&&e.areaName.trim().length<=80&&Ps(e.vertices))}function al(e){const t=e.managementBoundary,a=t?.mode==="partial"?structuredClone(t.vertices):[];return{expectedPlanVersion:e.plan?.planVersion??0,expectedBoundaryRevision:t?.revision??0,mode:e.plan?"partial":"whole",areaName:t?.mode==="partial"?t.areaName:"",vertices:structuredClone(a),saving:!1,error:""}}function pr(e,t){return t.expectedPlanVersion===(e.plan?.planVersion??0)&&t.expectedBoundaryRevision===(e.managementBoundary?.revision??0)}function sd(e,t){if(!pr(e,t))return`<div class="dep-boundary-editor">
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
          <svg data-boundary-canvas viewBox="0 0 1000 1000" preserveAspectRatio="none" tabindex="0" aria-label="管理边界图纸。方向键移动，回车添加顶点。">${dr(t.vertices)}</svg>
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
  </div>`}function id(){const e=new Map;function t(o,s){const r=o.managementBoundary,i=s?e.get(o.id):void 0,d=kn(o),v=r?.mode==="partial"?`${r.areaName} · 部分区域${d?" · 待复核":""}`:"整层";return`<section class="pacom-settings-card dep-boundary-panel" data-floor-management-boundary="${n(o.id)}" data-boundary-plan-version="${o.plan?.planVersion??0}" data-boundary-revision="${r?.revision??0}" aria-label="管理边界">
      <div class="dep-boundary-heading">
        <div>
          <h3>管理边界</h3>
          <p class="pacom-row-sub">${n(v)}</p>
        </div>
        ${!i&&s&&o.plan?`<button type="button" class="pacom-btn" data-boundary-open>${d?"复核边界":"设置边界"}</button>`:""}
      </div>
      ${o.plan?"":'<p class="pacom-row-sub">上传楼层图后可设置部分区域。</p>'}
      ${d&&!i?'<p class="pacom-row-sub">图纸已更换，复核前暂停设备与灯点落图。</p>':""}
      ${i?sd(o,i):""}
    </section>`}function a(o,s,r,i){const d=o.querySelector("[data-floor-management-boundary]");if(!d||d.dataset.floorManagementBoundary!==s.id||!r)return;function v(te){d?.isConnected&&(d.outerHTML=t(s,r),a(o,s,r,i),te&&o.querySelector(te)?.focus())}d.querySelector("[data-boundary-open]")?.addEventListener("click",()=>{e.set(s.id,al(s)),v("[data-boundary-mode]")}),d.querySelector("[data-boundary-reset]")?.addEventListener("click",()=>{e.set(s.id,al(s)),v("[data-boundary-mode]")}),d.querySelector("[data-boundary-cancel]")?.addEventListener("click",()=>{e.delete(s.id),v("[data-boundary-open]")});const m=e.get(s.id);if(!m||!pr(s,m))return;const c=m,p=d.querySelector("[data-boundary-canvas]"),w=d.querySelector("[data-boundary-save]"),b=d.querySelector("[data-boundary-undo]"),k=d.querySelector("[data-boundary-count]"),$=d.querySelector("[data-boundary-error]");let g=c.vertices.at(-1)??{x:.5,y:.5},f=!1;function S(){p&&(p.innerHTML=dr(c.vertices,f?g:void 0)),w&&(w.disabled=!as(c)),b&&(b.disabled=!c.vertices.length||c.saving),k&&(k.textContent=`${c.vertices.length} 个顶点`),$&&($.textContent=c.error,$.hidden=!c.error)}function L(te){c.saving||(c.vertices.length>=go?c.error=`边界最多可添加 ${go} 个顶点。`:(c.vertices.push(te),c.error=c.vertices.length>=3&&!Ps(c.vertices)?"边线交叉、重合或无法围成有效区域。请撤销上一步或继续调整。":""),S())}d.querySelector("[data-boundary-mode]")?.addEventListener("change",te=>{c.mode=te.currentTarget.value==="whole"?"whole":"partial",c.error="",v("[data-boundary-mode]")}),d.querySelector("[data-boundary-name]")?.addEventListener("input",te=>{c.areaName=te.currentTarget.value,w&&(w.disabled=!as(c))}),d.querySelector("[data-boundary-redraw]")?.addEventListener("click",()=>{c.vertices=[],c.error="",S(),p?.focus()}),b?.addEventListener("click",()=>{c.vertices.pop(),c.error=c.vertices.length>=3&&!Ps(c.vertices)?"请继续调整边界顶点。":"",S(),b.disabled&&p?.focus()}),p?.addEventListener("click",te=>{const pe=p.getBoundingClientRect();!pe.width||!pe.height||(g={x:Wo((te.clientX-pe.left)/pe.width),y:Wo((te.clientY-pe.top)/pe.height)},L(g))}),p?.addEventListener("focus",()=>{f=!0,S()}),p?.addEventListener("blur",()=>{f=!1,S()}),p?.addEventListener("keydown",te=>{if(c.saving)return;if(te.key==="Enter"||te.key===" "){te.preventDefault(),L({...g});return}const fe={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[te.key];if(!fe)return;te.preventDefault();const le=te.shiftKey?.05:.01;g={x:Wo(g.x+fe[0]*le),y:Wo(g.y+fe[1]*le)},S()}),w?.addEventListener("click",async()=>{if(!as(c))return;c.saving=!0,v();let te;try{te=await i({floorId:s.id,expectedPlanVersion:c.expectedPlanVersion,expectedBoundaryRevision:c.expectedBoundaryRevision,boundary:c.mode==="whole"?{mode:"whole"}:{mode:"partial",areaName:c.areaName.trim(),vertices:structuredClone(c.vertices)}}),e.get(s.id)===c&&e.delete(s.id)}catch(K){c.error=(K instanceof Error?K.message:String(K)).replace(/^\d{3} [A-Z_]+: /,""),c.saving=!1}const pe=o.querySelector("[data-floor-management-boundary]");if(!pe||pe.dataset.floorManagementBoundary!==s.id)return;const fe=Number(pe.dataset.boundaryPlanVersion),le=Number(pe.dataset.boundaryRevision);if(fe!==c.expectedPlanVersion||le!==c.expectedBoundaryRevision&&le!==te?.managementBoundary?.revision)return;const ie=te??s;pe.outerHTML=t(ie,r),a(o,ie,r,i),o.querySelector(te?"[data-boundary-open]":"[data-boundary-save]")?.focus()})}return{render:t,bind:a}}function nl(e,t){const a=t?`${t}：`:"",{status:o,detail:s}=ga(e);return o==="forbidden"?{state:"forbidden",message:`${a}无权查看设备列表（403）`}:{state:"error",message:`${a}设备列表加载失败：${s}`}}function Za(e,t,a){return e?t?"":`disabled title="${n(a)}"`:'disabled title="当前角色为只读权限"'}function zs(){return{imageSequence:0,readingImage:!1,saving:!1}}const ld="pacom.web.deployState.v2";function rd(e){try{if(oa.tab){const t=oa.tab.getItem(e);if(t)return JSON.parse(t)}}catch{}return{}}async function cd(e,t,a,o,s,r=new Map){let i=a;const d=Sc(t),v=Uc(),m=id(),c=od(),p=[ld,t.mode,t.getActiveOrganizationId?.()||i.orgId||"",i.userId].map(encodeURIComponent).join(":"),w=rd(p),b=new URLSearchParams(window.location.hash.split("?")[1]??""),k=b.get("sec"),$=b.get("floor");let g=k?k==="floorplan"||k==="devices"?"device_marking":k==="inventory"?"device_list":k==="groups"?"device_groups":k==="network"||k==="network_topo"?"device_network":k==="connections"?"connections":k==="overview"||k==="acceptance"?"acceptance":"project_config":w.activeNav??"project_config";const f=i.scope.deploymentAccess==="project-directory";f&&(g="project_config");let S=k==="floors"?"floor":k==="buildings"?"building":!k&&w.projectDrill?w.projectDrill:"overview",L=on();const te=Kn();let pe;const fe=new Map;for(const[j,E]of Object.entries(w.directories??{}))!E||!["cards","list","map"].includes(E.mode)||typeof E.query!="string"||!["default","name","reverse"].includes(E.sort)||fe.set(j,{mode:E.mode,query:E.query,sort:E.sort,selectedId:typeof E.selectedId=="string"?E.selectedId:void 0,scrollTop:Number.isFinite(E.scrollTop)?E.scrollTop:0});let le=!0,ie,K,oe=!1,ue=!0,je=g;const ce=[p,i.orgId??"","created-project"].map(encodeURIComponent).join(":");let me,Le=!1,G="";try{const j=JSON.parse(oa.tab.getItem(ce)??"null");typeof j?.id=="string"&&typeof j.name=="string"&&(me=j)}catch{}let re=me?{projects:[],buildings:[],floors:[],zones:[]}:await t.getSpatialTree(),_=Oa(re,i.scope);function q(j,E){const{scope:Se}=i;if(f||i.role!=="org_admin"||Se.allowedZoneIds?.length)return!1;const J=new Set(Se.allowedProjectIds),He=new Set(Se.allowedBuildingIds),rt=new Set(Se.allowedFloorIds);if(!j&&!E&&re.projects.some(Ze=>!J.has(Ze.id)))return!1;const mt=re.buildings.filter(Ze=>(!j||Ze.id===j)&&(!E||Ze.projectId===E));if(mt.some(Ze=>!J.has(Ze.projectId)||!He.has(Ze.id)))return!1;const Xe=new Set(mt.map(Ze=>Ze.id));return re.floors.every(Ze=>!Xe.has(Ze.buildingId)||rt.has(Ze.id))}function B(){const j=new Set(_.floors.map(E=>E.id));for(const E of r.keys())(!i.scope.canEditDeployment||!j.has(E))&&r.delete(E)}B();let U=[];const Y=new Map;let ve={},Ie={};const nt=new Map;let Q=[],se={};const Je=()=>({version:0,dirty:!0,lastSyncedAt:null});let Me=Je(),X={};const z=new Map,ge=new Set,Pe=new Set,ne=new Set;let ke=[],we=[],Ge=[],We=new Set,ze=[],Oe={},R={},V={},T={},ye=new Set;const D=new Map;let M=0,ae=!1;const Ue=b.get("scope"),qe=Ar()?L.level==="all-projects"?L:{level:"project",projectId:L.projectId}:void 0,at=Ue?bl(Ue):qe??w.workScope,y=at&&at.level!=="all-projects"&&!_.projects.some(j=>j.id===at.projectId)?{level:"all-projects"}:at;L=Ha(_,y,w.activeProjectId);const I=w.reviewScope,ee=L.level!=="all-projects"&&I&&I.level!=="all-projects"&&I.projectId===L.projectId;let Z=!Ue&&ee?Ha(_,I):L;(g==="connections"||g==="acceptance")&&(L=Z),!Ue&&!$&&g==="project_config"&&!k&&w.projectLocation?.projectId!==(L.level==="all-projects"?"":L.projectId)&&(S="overview");const de=L.level!=="all-projects"?L.projectId:"",Be=L.level==="building"||L.level==="floor"?L.buildingId:"",Ke=L.level==="floor"?L.floorId:"",Qe=$?_.floors.find(j=>j.id===$):null,Ct=Qe?_.buildings.find(j=>j.id===Qe.buildingId):null,Bt=!!($&&(!Ct||!_.projects.some(j=>j.id===Ct.projectId)));Bt&&(g="project_config",S="overview");let Ye=Bt?"":Ct?.projectId??de,Ce=(Bt?void 0:Ct?.id)??(Be&&_.buildings.some(j=>j.id===Be&&j.projectId===Ye)?Be:w.activeBuildingId&&_.buildings.some(j=>j.id===w.activeBuildingId&&j.projectId===Ye)?w.activeBuildingId:_.buildings.find(j=>j.projectId===Ye)?.id??""),Ve=(Bt?void 0:Qe?.id)??(Ke&&_.floors.some(j=>j.id===Ke&&j.buildingId===Ce)?Ke:w.activeFloorId&&_.floors.some(j=>j.id===w.activeFloorId&&j.buildingId===Ce)&&S==="floor"&&g==="project_config"?w.activeFloorId:"");Qe&&Ct&&!Bt&&(L={level:"floor",projectId:Ct.projectId,buildingId:Ct.id,floorId:Qe.id},(g==="connections"||g==="acceptance")&&(Z=L)),!Bt&&typeof history<"u"&&history.state?.deploymentScopeRoute===window.location.hash&&an(L);let pt="all",vt="",Jt=w.projectLocation;const Pt=new Map;let Kt,qt,Nt=!1,Qt=!1,Ia=!1,qa=!1,Dt=b.get("tab")==="docs"?"docs":"zones",Ut=null,Aa="device",Na="",la="",ln="all",St=!1,zt=!1,ta="binding",ft=null,$t=null;const h=new Map;let F=!1,P=!1,O=1,C=0,N=0,H=b.get("tab")==="topology"?"topology":"list",xe="",Re=null,he="",be="all",Fe="all",Te="mesh",st=[],ut=b.get("tab")==="topology"?"topology":"list",et="",Mt="all",gt=null,Wt=null,Xn=null,ua=!1,Jn=b.get("tab")==="history"?"history":"checks",ii="all",da=null,Tt="",Zt=null,In=!me&&b.get("new")==="project"&&i.scope.canEditDeployment&&d.spatial;if(b.has("new")){const j=new URL(window.location.href);b.delete("new");const E=b.toString();j.hash="deployment"+(E?"?"+E:""),history.replaceState(history.state,"",j)}let rn=In?_s():void 0,jn;In&&(g="project_config",S="overview");let jt=zs(),Qn=!1,jo=!1,Ma=null,Ua=null,Eo=!1,bs=null,cn=!1,eo=!1,ma=[],dn=!1,to=[];const ao=w.markingOrigin;if(g==="device_marking"&&(!k||$===w.activeFloorId)&&ao?.userId===i.userId&&ao.orgId===t.getActiveOrganizationId?.()&&ao.level==="floor"&&ao.projectId===Ye){const j=Vo(_,ao,Ye),E=_.floors.find(Se=>Se.id===j.floorId&&i.scope.allowedFloorIds.includes(Se.id));E&&(Zt={nav:"project_config",label:`${E.name} 配置`,projectOrigin:j})}let no=null,Fa=new Set,En=null,Lo=!1,Gt=null,oo=null,Ln=null,pn=!1,so="",hs=0,ys,Co;const qo=new Set,Cn=new Set;let At=null,qn=!1,io="",Ao=null,aa=null,_a=null,ht="",na="",un,Va=null;function Yt(j){na="",Va=null,g==="device_marking"?(la=j,ht=""):(ht=j,la="")}function wt(j,E=null){ht="",la="",na=ia(j),Va=E}let Ft=!1,$s;function li(){if(g==="project_config"&&(Jt=Ye?Vo(_,{level:S,projectId:Ye,buildingId:Ce,floorId:Ve},Ye):void 0),e.isConnected&&window.location.hash.split("?")[0]==="#deployment"&&typeof history<"u"){const j={project_config:S==="building"?"buildings":S==="floor"?"floors":"projects",device_marking:"floorplan",device_list:"inventory",device_groups:"groups",device_network:"network",connections:"connections",acceptance:"acceptance"},E=new URLSearchParams({sec:j[g]});L.level==="floor"?E.set("floor",L.floorId):E.set("scope",ca(L)),S==="floor"&&g==="project_config"&&Dt==="docs"&&E.set("tab","docs"),(g==="device_list"&&H==="topology"||g==="connections"&&ut==="topology")&&E.set("tab","topology"),g==="acceptance"&&Jn==="history"&&E.set("tab","history");const Se="#deployment?"+E;Se!==$s&&Se!==window.location.hash&&($s?history.pushState({...history.state,deploymentScopeRoute:Se},"",Se):history.replaceState(history.state,"",Se)),$s=Se}try{oa.tab&&oa.tab.setItem(p,JSON.stringify({directories:Object.fromEntries(fe),activeNav:g,projectDrill:S,activeProjectId:Ye,activeBuildingId:Ce,activeFloorId:Ve,projectLocation:Jt,workScope:L,reviewScope:Z,markingOrigin:g==="device_marking"&&Zt?.projectOrigin?{...Zt.projectOrigin,userId:i.userId,orgId:t.getActiveOrganizationId?.()}:void 0}))}catch{}}function pa(j){if(!j){$t=null;return}const E=h.get(j.id);if(E){$t={...E.draft};return}const Se=U.filter(J=>J.category==="gateway");$t={deviceId:j.id,gatewayId:j.hardwareBinding?.gatewayId??(j.category==="gateway"?j.id:Se[0]?.id??""),protocol:j.hardwareBinding?.protocol??Ks[0],networkAddress:j.hardwareBinding?.networkAddress??"",portOrChannel:j.hardwareBinding?.portOrChannel??"",modbusUnitId:String(j.hardwareBinding?.modbusUnitId??""),physicalInstalled:j.physicalInstalled}}function ha(j){return[..._.floors.filter(E=>E.buildingId===j)].sort((E,Se)=>Uo(Se.name)-Uo(E.name))}function ws(j){if(!j)return"未分配功能区";const E=_.zones.find(J=>J.id===j);if(!E)return j;const Se=_.floors.find(J=>J.id===E.floorId);return Se?E.name.replace(new RegExp(`^${Se.name}\\s*`,"i"),""):E.name}function ri(){(e.querySelector("[data-open-batch-modal]")??e.querySelector("[data-toggle-l2-more], [data-project-building-more], [data-bld-more]"))?.focus()}function Mo(){aa&&(Qn||Ua)?aa=null:dt()}function dt(){if(!(dn||jt.saving)){if(At){const j=At.batch.id;queueMicrotask(()=>e.querySelector(`[data-open-snapshot="${CSS.escape(j)}"]`)?.focus({preventScroll:!0}))}cn&&(ma=[],to=[],queueMicrotask(ri)),Tt="",In=!1,rn=void 0,jt=zs(),Qn=!1,jo=!1,Ma=null,Ua=null,Eo=!1,bs=null,cn=!1,no=null,En=null,Lo=!1,Gt=null,oo=null,Ln=null,pn=!1,hs++,ys=void 0,At=null,qn=!1,io="",Ao=null,aa=null}}function mr(){return!!(In||Qn||jo||Ua||Eo||cn||no||En||Lo||Gt||oo||pn||At||Ao||aa)}function Fo(){if(g==="connections"||g==="acceptance"){L=Z=Ha(_,Z,Ye);return}if(g==="project_config"){if(!Ye){L={level:"all-projects"},S="overview";return}const j=Vo(_,{level:S,projectId:Ye,buildingId:Ce,floorId:Ve},Ye);j.level==="floor"?L={level:"floor",projectId:j.projectId,buildingId:j.buildingId,floorId:j.floorId}:j.level==="building"?L={level:"building",projectId:j.projectId,buildingId:j.buildingId}:L=Ha(_,void 0,j.projectId)}else L=Ha(_,L,Ye)}function ya(j){const E=_.floors.find(He=>He.id===j);if(!E)return;Ve&&Ve!==E.id&&(ft?D.set(Ve,{selectedId:ft,drawerOpen:zt,drawerTab:ta}):D.delete(Ve)),Ve=E.id,Ce=E.buildingId;const Se=_.buildings.find(He=>He.id===E.buildingId);Se&&(Ye=Se.projectId,L={level:"floor",projectId:Se.projectId,buildingId:Se.id,floorId:E.id});const J=D.get(E.id);J?(ft=J.selectedId,zt=J.drawerOpen,ta=J.drawerTab):(ft=null,zt=!1),P=!1,Ut=null,O=1,C=0,N=0}function lo(){if(g!=="project_config")return;const j=S==="building"?Ce:S==="overview"?Ye||"all":"",E=e.querySelector("#deployment-content");if(j&&E){Pt.set(j,E.scrollTop);const Se=fe.get(ca(L));Se&&(Se.scrollTop=E.scrollTop)}}function ci(j){if(!j&&L.level==="all-projects"){Ye=Ce=Ve="",S="overview";return}const E=Vo(_,j,Ye);Ye=E.projectId,Ce=E.buildingId??"",Ve=E.floorId??"",S=E.level,qt=E.level==="floor"?{selector:"[data-jump-floor-marking]"}:E.level==="building"?{selector:"[data-project-location-current]",scrollTop:Pt.get(Ce)}:{selector:"[data-project-config-heading]",scrollTop:Pt.get(Ye)}}async function Et(){if(f)return;const j=++M,E=Ve;if(!E){U=[],Q=[],se={},Me=Je(),ke=[],we=[];return}let Se=null;const J=[],He=(De,bt)=>{const{status:It,detail:wa}=ga(bt);J.push(It==="forbidden"?`无权查看${De}（403）`:`${De}加载失败：${wa}`)},[rt,mt,Xe,Ze,ot,lt,kt,xt]=await Promise.all([t.getFloorDevices(E).catch(De=>(Se=De,null)),t.listLightMarkers?t.listLightMarkers(E).catch(De=>(He("照明灯点",De),[])):Promise.resolve([]),t.listMeshRoles?t.listMeshRoles(E).catch(De=>(He("Mesh 角色",De),{})):Promise.resolve({}),t.getEdgeSyncState?t.getEdgeSyncState(E).catch(De=>(He("边缘同步",De),Je())):Promise.resolve(Je()),t.listDeviceGroups?t.listDeviceGroups(E).catch(De=>(He("设备分组",De),[])):Promise.resolve([]),t.listFloorDocs?t.listFloorDocs(E).catch(De=>(He("工程资料",De),[])):Promise.resolve([]),t.getFloorFttRecord?t.getFloorFttRecord(E).catch(De=>(He("全层自检",De),null)):Promise.resolve(null),t.getFloorCurrentSignature?t.getFloorCurrentSignature(E).catch(De=>(He("配置版本",De),"")):Promise.resolve("")]);if(j!==M||E!==Ve)return;if(Se!==null){const De=nl(Se,Pa(_,E,!0));U=[],Y.delete(E),Ie[E]=De,wt(De.message??"设备列表加载失败")}else U=ka(rt??[],E,i.scope),Y.set(E,U),Ie[E]={state:"loaded"},J.length>0&&wt(J.join("；"));const Ne=new Set(U.map(De=>De.id));if(Q=mt.filter(De=>Ne.has(De.deviceId)&&De.floorId===E),se=Object.fromEntries(Object.entries(Xe).filter(([De])=>Ne.has(De))),Me=Ze,X[E]=Ze,ke=ot.filter(De=>De.floorId===E).map(De=>({...De,deviceIds:De.deviceIds.filter(bt=>Ne.has(bt))})).filter(De=>!i.scope.allowedZoneIds?.length||De.deviceIds.length>0),we=lt,xt?R[E]=xt:delete R[E],kt?T[E]=kt:delete T[E],z.clear(),t.getDeviceParams){const De=t.getDeviceParams.bind(t);await Promise.all(U.map(async bt=>{try{if(!xt)throw new Error("尚未读到楼层配置版本，请重新读取。");const It=await De(bt.id);if(!Hc(It))throw new Error("参数响应格式无效");j===M&&z.set(bt.id,{state:"loaded",values:It,signature:xt})}catch(It){j===M&&z.set(bt.id,{state:"error",message:"设备参数读取失败。"+ia(It)})}}))}if(j!==M||E!==Ve)return;ft&&!U.some(De=>De.id===ft)&&(ft=null,zt=!1,F=!1,$t=null);const it=U.find(De=>De.id===ft);(!$t||$t.deviceId!==it?.id)&&pa(it)}let _o=0,Ss=0;async function mn(){if(f)return;const j=++Ss,E=L.level==="all-projects"?_.projects.map(J=>J.id):[L.projectId].filter(Boolean),Se=await Promise.allSettled(E.map(J=>t.listConnections(J)));j===Ss&&(Ge=[],We=new Set,Se.forEach((J,He)=>{const rt=E[He];J.status==="fulfilled"?Ge.push(...J.value.filter(mt=>mt.projectId===rt)):We.add(rt)}))}async function ja(){if(f)return;const j=++_o,E=L,Se=us(_,E),J=Se.flatMap(Ne=>ha(Ne.id)).filter(Ne=>E.level!=="floor"||Ne.id===E.floorId),He=g==="acceptance"||E.level==="floor",rt=g==="device_groups"&&E.level!=="floor",mt=new Map;async function Xe(Ne,it,De){try{return await De}catch(bt){const It=mt.get(Ne)??[];It.push(it+"读取失败。"+ia(bt)),mt.set(Ne,It);return}}const Ze=await Promise.all(Se.map(async Ne=>{const[it,De,bt]=await Promise.all([Xe(Ne.id,"图纸变更",t.listPlanChangeAlerts?.(Ne.id)),He?Xe(Ne.id,"本期范围",t.listDeferredFloorIds?.(Ne.id)):void 0,He&&!i.scope.allowedZoneIds?.length?Xe(Ne.id,"交付证据",t.listDeliverySnapshotMeta?.(Ne.id)):void 0]);return{alerts:it,deferred:De??[],evidence:bt}})),ot=async Ne=>{let it=null;const[De,bt,It,wa,ea,Da]=await Promise.all([t.getFloorDevices(Ne.id).catch(Cs=>(it=Cs,null)),He?Xe(Ne.id,"边缘同步",t.getEdgeSyncState?.(Ne.id)):void 0,He?Xe(Ne.id,"全层自检",t.getFloorFttRecord?.(Ne.id)):void 0,He&&Ga(_,i.scope,Ne.id)?Xe(Ne.id,"交付批次",t.listDeliveryBatches(Ne.id)):void 0,He?Xe(Ne.id,"配置版本",t.getFloorCurrentSignature?.(Ne.id)):void 0,rt?Xe(Ne.id,"设备分组",t.listDeviceGroups?.(Ne.id)):void 0]);return{id:Ne.id,devices:De,deviceError:it,sync:bt,ftt:It,deliveries:wa??[],signature:ea,floorGroups:Da}},lt=[];for(let Ne=0;Ne<J.length;Ne+=4){if(j!==_o)return;lt.push(...await Promise.all(J.slice(Ne,Ne+4).map(ot)))}if(j!==_o)return;nt.clear(),Y.clear(),Ie={},X={},T={},V={},ye=new Set,Oe={},R={};const kt=new Map;for(const Ne of Ze){Object.assign(V,Ne.alerts),Object.assign(Oe,Ne.evidence);for(const it of Ne.deferred)ye.add(it)}ve={};const xt=[];for(const Ne of J){const it=[...mt.get(Ne.buildingId)??[],...mt.get(Ne.id)??[]];it.length&&(ve[Ne.id]=it.join("；"),xt.push(Pa(_,Ne.id,!0)+"："+ve[Ne.id]))}for(const Ne of lt){if(Ne.deviceError!==null||Ne.devices===null){const it=nl(Ne.deviceError,Pa(_,Ne.id,!0));Ie[Ne.id]=it,xt.push(it.message??"设备列表加载失败")}else Y.set(Ne.id,ka(Ne.devices,Ne.id,i.scope)),Ie[Ne.id]={state:"loaded"};Ne.floorGroups&&nt.set(Ne.id,Ne.floorGroups.length),Ne.sync&&(X[Ne.id]=Ne.sync),Ne.ftt&&(T[Ne.id]=Ne.ftt),Ne.signature&&(R[Ne.id]=Ne.signature);for(const it of Ne.deliveries)it.floorId===Ne.id&&kt.set(it.id,it)}xt.length>0&&wt(xt.join("；")),ze=[...kt.values()].sort((Ne,it)=>it.frozenAt.localeCompare(Ne.frozenAt))}async function Ht(j,E,Se=!1,J=!1){na="",Va=null;const He=E||J?await t.getSession():await t.getSession().catch(()=>null);if((E||J)&&!He)throw Error("当前机构授权尚未同步");if(He&&(He.userId!==i.userId||He.orgId!==i.orgId))throw Error("当前机构或会话已切换，请重新进入项目配置");const rt=await t.getSpatialTree(),mt=Oa(rt,(He??i).scope);if(E&&!mt.projects.some(Xe=>Xe.id===E.id))throw Error("当前授权空间尚未返回新项目");if(He&&(i=He,(E||j||Se||J)&&s?.(He)),re=rt,_=mt,B(),E?(g="project_config",S="overview",Ye=E.id,Ce=Ve="",L=Z=an({level:"project",projectId:E.id}),ht=`已创建项目「${E.name}」。`,qt={selector:"[data-open-new-bld]"}):J&&(Ye=Ce=Ve="",L=an({level:"all-projects"}),g="project_config",S="overview",ht="",qt={selector:_.projects.length?".pacom-path-trigger":"[data-open-new-proj]"}),j?.kind==="project")Ye=_.projects[Math.min(j.index,_.projects.length-1)]?.id??"",qt={selector:Ye?".pacom-path-trigger":"[data-open-new-proj]"};else if(j?.kind==="building"){const Xe=_.buildings.filter(ot=>ot.projectId===Ye),Ze=Xe[Math.min(j.index,Xe.length-1)];qt={selector:Ze?`[data-drill-building="${CSS.escape(Ze.id)}"]`:"[data-open-new-bld]"}}if(_.projects.length===0)Ye="",Ce="",Ve="",S="overview";else{Ye&&!_.projects.some(ot=>ot.id===Ye)&&(Ye="",S="overview");const Xe=_.buildings.filter(ot=>ot.projectId===Ye);Xe.some(ot=>ot.id===Ce)||(Ce=Xe[0]?.id??"",S!=="overview"&&(S="overview"),Ve=""),(Ce?ha(Ce):[]).some(ot=>ot.id===Ve)||(Ve="",S==="floor"&&(S=Ce?"building":"overview"))}if(Fo(),await Promise.all([mn(),ja()]),await Et(),j&&(un=void 0),E||J){me=void 0;try{oa.tab.removeItem(ce)}catch{}}W()}async function Do(j,E=!1){if(!Le){Le=!0,me={id:j.id,name:j.name},G="正在读取当前机构的授权项目…";try{oa.tab.setItem(ce,JSON.stringify(me))}catch{}W();try{await Ht(void 0,E?void 0:j,!1,E)}catch{if(!e.isConnected)return;G=E?"暂时无法读取可访问项目，请重试。":"尚未读到该项目的最新授权清单。"}finally{Le=!1,e.isConnected&&me&&(ht="",qt={selector:"[data-reload-created]"},W())}}}async function xs(j){try{await Ht(j)}catch{if(!e.isConnected)return;un=j,qt={selector:"[data-reload-after-deletion]"},W()}}const ks=j=>{if(!document.body.contains(e)){document.removeEventListener("keydown",ks),document.removeEventListener("click",zo),Ro?.(),v.destroy();return}if(!(j.isComposing||j.keyCode===229)){if(j.key==="Escape"){const E=e.querySelector(".dep-action-popover:popover-open");if(E){j.preventDefault(),E.hidePopover(),e.querySelector(`[popovertarget="${CSS.escape(E.id)}"]`)?.focus();return}if(e.querySelector("dialog:modal")&&j.preventDefault(),jt.saving)return;_a?(_a=null,W()):mr()?(Mo(),W()):ua||Wt||Nt?(ua=!1,Wt=null,Nt=!1,W()):oe?(oe=!1,W(),e.querySelector(".pacom-path-trigger")?.focus()):P?(P=!1,W()):zt&&yi();return}Pc(j,e)}},zo=j=>{if(!document.body.contains(e)){document.removeEventListener("click",zo);return}const E=j.target;ua&&!E?.closest(".dep-more-wrap")&&(ua=!1,W()),Wt&&!E?.closest(".dep-conn-ops")&&(Wt=null,W()),Nt&&!E?.closest(".dep-l2-more-wrap")&&(Nt=!1,W()),oe&&!E?.closest('[data-role="global-space-wrap"]')&&(oe=!1,W())};function To(){const j=e.querySelector('[data-role="dep-viewport"]');j&&(j.style.transform=`translate(${C}px, ${N}px) scale(${O})`);const E=e.querySelector('[data-role="dep-zoom-label"]');E&&(E.textContent=`${Math.round(O*100)}%`)}let fn,Is=!1;function vn(j){return j.kind==="connection_probe"?g==="connections"&&On(Ge,L,i.scope).some(E=>E.id===j.objectId&&E.projectId===j.projectId):j.kind==="floor_test"&&g==="acceptance"?$n($a()).some(E=>E.id===j.floorId):Ye===j.projectId&&Ve===j.floorId}async function An(j,E,Se,J,He=!1){if(Is||!i.scope.canEditDeployment||!t.runDeploymentDiagnostic)return;const rt=j==="connection_probe"?On(Ge,L,i.scope).find(Ze=>Ze.id===E):void 0;if(j==="connection_probe"&&!rt)return;const mt=rt?.projectId??_.buildings.find(Ze=>Ze.id===_.floors.find(ot=>ot.id===J)?.buildingId)?.projectId;if(!mt||!i.scope.allowedProjectIds.includes(mt)||J&&!i.scope.allowedFloorIds.includes(J))return;const Xe=He?fn?.request:{requestId:crypto.randomUUID(),kind:j,objectId:E,projectId:mt,floorId:J,deviceIds:Se};if(!(!Xe||!vn(Xe))){Is=!0,He||(fn=void 0),na="",ht="",W();try{if(j==="floor_test"&&(!J||!Ga(_,i.scope,J)))throw new Error("全层自检需要完整楼层权限。");if(j==="floor_test"&&J&&!He&&(Xe.configSignature=await t.getFloorCurrentSignature?.(J),!Xe.configSignature))throw new Error("尚未读取楼层配置版本，请重新读取后再自检。");if(Ft||!vn(Xe))return;const Ze=He&&t.getDeploymentDiagnostic?await t.getDeploymentDiagnostic(Xe.requestId,Xe):await t.runDeploymentDiagnostic(Xe),ot=Il(Xe,Ze,t.mode);if(vn(Xe)){fn={request:Xe,receipt:Ze};const kt=`${t.mode==="demo"?"演示回执":"设备回执"}：${ot.confirmed} 已确认、${ot.waiting} 待回读、${ot.failed} 失败。`;ot.failed?wt(kt):Yt(kt)}if(j==="floor_test"&&J&&ot.total&&ot.confirmed===ot.total&&t.recordFloorFttPass){if(Ft||!vn(Xe))return;const lt=Xe.configSignature,kt=await t.getFloorCurrentSignature?.(J);if(!kt||!lt)throw new Error("尚未读到本次自检的配置版本，请重新读取后再试。");if(Ft||!vn(Xe))return;if(lt!==kt)throw new Error("楼层配置已变化，请重新发起全层自检");const xt=await t.recordFloorFttPass(J,ot.total,{requestId:Xe.requestId,configSignature:lt});($n($a()).some(Ne=>Ne.id===J)||Ve===J)&&(T[J]=xt)}}catch(Ze){vn(Xe)&&wt(`未取得有效设备回执。${ia(Ze)}`)}finally{Is=!1,W()}}}function di(j){An("device_test",j.id,[j.id],j.floorId)}async function pi(j){const E=Y.get(j)??[],Se=Wn($a(),j);if(Se.deferred||Se.blockers.some(J=>!J.includes("FTT"))||!E.length||X[j]?.dirty||E.some(J=>!J.planPoint||!J.physicalInstalled||!J.hardwareBinding||J.connectivity!=="online")){wt("请先完成本层标记、绑定、现场复核、入网与配置同步。"),W();return}await An("floor_test",j,E.map(J=>J.id),j)}function fr(){const j=U.filter(nn),E=[],Se=j.filter(lt=>lt.connectivity==="offline"),J=j.filter(Qs),He=j.filter(lt=>lt.connectivity==="online"),rt=j.filter(lt=>!lt.planPoint),mt=j.filter(lt=>se[lt.id]?.proxy).length,Xe=j.filter(lt=>se[lt.id]?.relay).length,Ze=j.length?Xe/j.length:0;j.length===0?E.push({level:"warn",title:"本层暂无蓝牙 Mesh 无线节点",detail:"可在「设备标记」中新增网关、传感器或照明面板。"}):(Se.length>0&&Se.forEach(lt=>E.push({level:"fail",title:`无线节点不可达：${lt.name}`,detail:"建议核查供电及网关距离，必要时在遮挡拐角处增设中继器。",deviceId:lt.id})),J.length>0&&E.push({level:"warn",title:`尚有 ${J.length} 台无线节点待绑定入网`,detail:`${J.map(lt=>lt.name).join("、")} 尚未完成硬件绑定，无法参与组网同步与心跳探测。`,deviceId:J[0]?.id}),Se.length===0&&J.length===0&&He.length>0&&E.push({level:"ok",title:"蓝牙 Mesh 节点全部在线可达",detail:`${He.length} 台已绑定无线节点均正常响应心跳。`})),j.length>0&&mt<1?E.push({level:"warn",title:"缺少代理节点（Proxy）",detail:"建议每层至少开启 1–3 个传感器的 Proxy 功能，便于移动端就近入网。"}):mt>0&&E.push({level:"ok",title:`代理节点配置合理（${mt} 个）`,detail:"满足现场移动端多区域快速接入要求。"}),Ze>.25&&j.length>=4&&E.push({level:"warn",title:`中继比例偏高（${Math.round(Ze*100)}%）`,detail:"建议将 Relay 中继控制在总节点 10% 左右，避免广播风暴。"}),rt.length>0&&E.push({level:"warn",title:`尚有 ${rt.length} 台无线节点未完成设备标记`,detail:"请前往「设备标记」补齐平面坐标以便现场施工定位。"}),st=E;const ot=E.filter(lt=>lt.level!=="ok").length;Yt(`已完成无线蓝牙 Mesh 网络体检（检测 ${j.length} 台节点，在线 ${He.length} 台，待处理 ${ot} 项）。`),W()}function vr(){const j=$a(),E=Ze=>Pa(_,Ze,!0);if(g==="acceptance"){if($n(j).some(it=>ve[it.id])||i.scope.allowedZoneIds?.length){wt("完整交付清单需要完整楼层权限及已核实的本期范围和交付证据。"),W();return}const Ze=$n(j).filter(it=>!j.deferredFloorIds.has(it.id)),ot=Ze.filter(it=>Ie[it.id]&&Ie[it.id].state!=="loaded");if(ot.length>0){const it=ot.map(De=>Ie[De.id]?.message??`${E(De.id)}：设备读取失败`).join("；");wt(`存在未成功读取设备的楼层，完整交付清单需等全部楼层数据齐全后再导出（${it}）。`),W();return}const lt=[`[楼层部署汇总 - ${Hi(j)}]`,["楼层","本期范围","底图状态","设备标记","绑定与物理复核","在线入网","边缘同步","自检FTT","当前交付状态","当前有效版本","阻止项"].join(","),...Ze.map(it=>{const De=Wn(j,it.id),bt=Kl(j,it.id,De);return[E(it.id),De.deferred?"本期不纳入（暂缓）":"纳入本期",De.planAlert?"换图待核对":De.hasPlan?`已就绪(v${it.plan?.planVersion??1})`:"待传底图",`${De.placedCount}/${De.deviceCount}`,`${De.boundVerifiedCount}/${De.deviceCount}`,`${De.onlineCount}/${De.deviceCount}`,De.deferred?"本期不纳入":De.deviceCount===0?"未部署":De.syncDirty?"待同步":"已同步",De.deferred?"不适用":De.deviceCount===0?"未部署":De.fttRecord?"已通过":"未自检",bt.label,bt.currentVersionTag||"—",De.blockers.join(" / ")||"无"].map(va).join(",")}),"","[本期设备部署明细]",["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),...Ze.flatMap(it=>(Y.get(it.id)??[]).map(De=>[E(it.id),De.name,De.category,ws(De.logicalZoneId),De.planPoint?`${Math.round(De.planPoint.x*100)}%/${Math.round(De.planPoint.y*100)}%`:"未标记",De.hardwareBinding?`${De.hardwareBinding.protocol} ${De.hardwareBinding.networkAddress}`:"未绑定",De.physicalInstalled?"已复核":"待复核",ba(De.connectivity,!!De.hardwareBinding).label].map(va).join(","))),"","[交付冻结与阶段留档记录]",["版本标签","所属楼层","核验进度","原始动作状态","当前有效性","所属楼层当前有效版本","记录人","签收/退回人","时间","备注"].join(","),...ze.filter(it=>Ze.some(De=>De.id===it.floorId)).map(it=>{const De=en(j,it),bt=Oe[it.id],It=bt?.signedOffBy?`签收:${bt.signedOffBy}`:bt?.rejectedBy?`退回:${bt.rejectedBy}`:"—";return[it.versionTag,E(it.floorId),`${it.verifiedCount}/${it.deviceCount}`,De.actionLabel,De.validityLabel,De.latestEffectiveVersion,it.frozenBy,It,it.frozenAt,it.note??""].map(va).join(",")})],kt=new Blob([`\uFEFF${lt.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),xt=URL.createObjectURL(kt),Ne=document.createElement("a");Ne.href=xt,Ne.download=`pacom-deployment-checklist-${Hi(j).replaceAll(" / ","-")}.csv`,Ne.click(),URL.revokeObjectURL(xt);return}const Se=g==="device_list"?kl(j):U,J=(g==="device_list"&&L.level!=="floor"?Object.entries(Ie):Ve&&Ie[Ve]?[[Ve,Ie[Ve]]]:[]).filter(([,Ze])=>Ze.state!=="loaded");if(J.length>0&&Se.length===0){wt(`当前范围设备列表读取失败或无权查看，无法导出：${J.map(([,Ze])=>Ze.message).filter(Boolean).join("；")}`),W();return}const He=[["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),...Se.map(Ze=>[Pa(_,Ze.floorId,!0),Ze.name,Ze.category,ws(Ze.logicalZoneId),Ze.planPoint?`${Math.round(Ze.planPoint.x*100)}%/${Math.round(Ze.planPoint.y*100)}%`:"未标记",Ze.hardwareBinding?`${Ze.hardwareBinding.protocol} ${Ze.hardwareBinding.networkAddress}`:"未绑定",Ze.physicalInstalled?"已复核":"待复核",ba(Ze.connectivity,!!Ze.hardwareBinding).label].map(va).join(",")),...J.length>0?["","[缺失楼层说明（以下楼层未能成功读取设备，当前导出文件不含其明细）]",["楼层","状态","原因"].join(","),...J.map(([Ze,ot])=>[E(Ze),ot.state==="forbidden"?"无权查看（403）":"读取失败",ot.message??""].map(va).join(","))]:[]],rt=new Blob([`\uFEFF${He.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),mt=URL.createObjectURL(rt),Xe=document.createElement("a");Xe.href=mt,Xe.download="pacom-device-list.csv",Xe.click(),URL.revokeObjectURL(mt),J.length>0&&(wt(`已导出已成功读取的设备，但以下楼层缺失并已在文件末尾标注：${J.map(([Ze])=>E(Ze)).join("、")}`),W())}async function gr(j){const E=_.buildings.find(J=>J.id===j);if(!E||!t.upsertFloor)return 0;if(!i.scope.canEditDeployment||!q(E.id)||E.managedFloorMode!=="whole")throw Error("需拥有完整的楼层清单后才能补齐规划楼层。");const Se=vs(E,ha(E.id));for(const J of Se)await t.upsertFloor({buildingId:E.id,kind:J.kind,level:J.level,name:J.name,expectedBuildingPlan:{aboveFloors:E.aboveFloors,belowFloors:E.belowFloors,hasRoof:E.hasRoof}});return Se.length}function br(j,E){const Se=en($a(),j,E),J=[`[PACOM Station 单批交付快照 - ${j.versionTag}]`,["版本标签","原始动作状态","当前有效性","所属楼层当前有效版本","所属楼层","底图版本","边缘基线","核验进度","冻结人","冻结时间","签收人","签收时间","退回人","退回原因","备注"].join(","),[j.versionTag,Se.actionLabel,Se.validityLabel,Se.latestEffectiveVersion,E.floorName,E.planVersion>0?`v${E.planVersion}`:"无底图",`v${E.edgeSyncVersion}`,`${j.verifiedCount}/${j.deviceCount}`,j.frozenBy,j.frozenAt,E.signedOffBy??"—",E.signedOffAt??"—",E.rejectedBy??"—",E.rejectReason??"—",E.signOffNote??j.note??""].map(va).join(","),"","[逐设备核验快照]",...E.snapshotSource==="legacy_missing"?[va("说明：历史种子基线不含冻结时刻的原始逐设备明细，不以当前实时设备冒充。")]:[["设备名称","类别","功能区","图上坐标","上游网关","硬件绑定协议与地址","端口/回路","自治参数摘要","物理复核","连通状态"].join(","),...E.devices.map(Xe=>[Xe.name,Xe.category,Xe.zoneLabel,Xe.placed&&Xe.planX!==void 0&&Xe.planY!==void 0?`${Math.round(Xe.planX*100)}%/${Math.round(Xe.planY*100)}%`:Xe.placed?"已标记":"未标记",Xe.gatewayName??"—",Xe.bound?`${(Xe.protocol??"").toUpperCase()} ${Xe.address??""}`:"未绑定",Xe.portOrChannel??"—",Xe.paramsSummary??"默认参数",Xe.physicalInstalled?"已复核":"待复核",ba(Xe.connectivity,Xe.bound).label].map(va).join(","))]],He=new Blob([`\uFEFF${J.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),rt=URL.createObjectURL(He),mt=document.createElement("a");mt.href=rt,mt.download=`pacom-snapshot-${j.versionTag}.csv`,mt.click(),URL.revokeObjectURL(rt)}function ui(){return L.level==="all-projects"?We.size:Number(We.has(L.projectId))}function hr(){const j=On(Ge,L,i.scope).filter(rs).length,E=ui(),J=(j?`当前范围有 ${j} 条通信降级或断开的通道，打开可查看异常通道。`:"")+(E?`${E} 个项目的通道未能读取。`:""),He=(rt,mt,Xe,Ze)=>`
      <button type="button" class="pacom-unified-item" aria-current="${g===rt}" data-dep-nav="${rt}" ${Ze&&Xe?`data-dep-hint="${n(Ze)}"`:""}>
        ${mt?Ae(mt,16):""}
        <span>${Dn[rt].title}</span>
        ${Xe?`<span class="dep-nav-meta" aria-hidden="true"><span class="dep-nav-pip dep-nav-pip--${Xe}"></span></span>`:""}
      </button>`;return`
      <nav class="pacom-unified-rail" aria-label="系统部署菜单" ${un||me?'inert aria-disabled="true"':""}>
        ${He("project_config","layers")}
        ${f?"":`<div class="dep-device-menu">
          <div class="dep-device-parent">
            <button type="button" class="pacom-unified-item" data-device-entry aria-current="${g.startsWith("device_")&&!ue}"><span>设备部署</span></button>
            <button type="button" class="dep-menu-disclosure" data-device-disclosure aria-expanded="${ue}" aria-controls="dep-device-children" aria-label="${ue?"收起":"展开"}设备部署子菜单">${Ae("network",16)}${Ae("chevron-down",16)}</button>
          </div>
          <div class="dep-device-children" id="dep-device-children" ${ue?"":"hidden"}>
            ${He("device_marking")}
            ${He("device_list")}
            ${He("device_groups")}
            ${He("device_network",void 0,Ve&&L.level==="floor"&&Me.dirty?"warn":void 0,"当前层有未同步的配置变更")}
          </div>
        </div>
        ${He("connections","plug",j?"crit":E?"warn":void 0,J)}
        ${He("acceptance","clipboard-check")}`}
      </nav>
    `}function mi(j){if(_.projects.length===0)return"";if(g==="project_config"){if(S!=="overview")return"";const E=Za(j,d.spatial,"待后端空间建档接口对接");return j?`<button type="button" class="pacom-btn" data-open-new-proj="1" ${E}>${Ae("plus",16)} 创建项目</button>`:""}if(g.startsWith("device_")&&L.level!=="floor"){const E=g==="device_list"?'<button type="button" class="pacom-btn" data-export-inv>导出当前结果</button>':"";if(g==="device_network")return"";const Se=g==="device_groups",J=$n($a()).length?Za(j,Se?d.deviceGroups:d.createDevice,"服务暂不支持此操作"):'disabled title="请先添加楼层"';return E+'<button type="button" class="pacom-btn pacom-btn--primary" data-pick-target="'+(Se?"group":"device")+'" '+J+">"+(Se?"+ 新建分组":"+ 新增设备")+"</button>"}if(g==="device_marking")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出标记表</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${Za(j,d.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if(g==="device_list")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出当前结果</button>
        <button type="button" class="pacom-btn" data-batch-ftt="1" ${!j||U.length===0?`disabled title="${j?Ie[Ve]?.state!=="loaded"?n(Ie[Ve]?.message??"设备数据未读取"):"本层暂无设备":"当前角色为只读权限"}"`:""}>全层自检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${Za(j,d.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if(g==="device_groups")return`<button type="button" class="pacom-btn pacom-btn--primary" data-open-new-group="1" ${Za(j,d.deviceGroups,"待后端设备分组接口对接")}>+ 新建分组</button>`;if(g==="device_network")return`
        <button type="button" class="pacom-btn" data-run-mesh-check="1">网络体检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-sync-edge="1" ${ge.has(Ve)?"disabled":Za(j&&Ga(_,i.scope,Ve),d.edgeSync,"待后端边缘同步接口对接")}>${Me.dirty?"同步至边缘网关 *":"同步至边缘网关"}</button>
      `;if(g==="connections"){const E=Za(j,d.restartEdge,"待后端边缘维护接口对接");return`
        <div class="dep-more-wrap">
          <button type="button" class="pacom-square-icon-btn" data-toggle-conn-more="1" aria-haspopup="menu" aria-expanded="${ua}" aria-label="更多操作" title="更多操作">${Ae("more-horizontal",16)}</button>
          ${ua?`<div class="dep-more-menu" role="menu">
                   <button type="button" class="dep-more-item dep-more-item--danger" role="menuitem" data-req-restart-edge="1" ${E}>
                     ${Ae("rotate-ccw",14)}
                     <span>重启边缘服务</span>
                   </button>
                 </div>`:""}
        </div>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-conn="1" ${Za(j,d.manageConnections,"待后端系统接入写入接口对接")}>+ 新增接入通道</button>
      `}return'<button type="button" class="pacom-btn" data-export-inv="1">导出本期清单</button>'}function js(j){return{floor:j,zones:_.zones.filter(E=>E.floorId===j.id),devices:U.filter(E=>E.floorId===j.id),canWrite:E=>!!t.upsertZone&&i.scope.canEditDeployment&&i.scope.allowedFloorIds.includes(j.id)&&(!i.scope.allowedZoneIds?.length||!!(E&&i.scope.allowedZoneIds.includes(E)))}}function fi(j){dt(),aa={title:`删除功能区「${j.name}」`,body:"名称和图上轮廓将一并删除。原归属设备转为未分配，保留图上点位、硬件绑定和安装记录。",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_zone",zoneId:j.id,revision:j.revision??0}},W()}function vi(j){return!!t.saveFloorManagementBoundary&&i.scope.canEditDeployment&&!i.scope.allowedZoneIds?.length&&i.scope.allowedFloorIds.includes(j)}function $a(){return{session:i,hasFullSpatialInventory:q(S==="building"||S==="floor"?Ce:void 0,L.level==="all-projects"?void 0:Ye),hasProjectMap:!!t.projectMap,canDiagnose:!!t.runDeploymentDiagnostic,canEdit:i.scope.canEditDeployment,isDemoMode:t.mode==="demo",caps:d,tree:_,activeNav:g,projectDrill:S,activeProjectId:Ye,activeBuildingId:Ce,activeFloorId:Ve,floorDevices:g==="device_list"&&L.level!=="floor"?[...Y.values()].flat():U,buildingDevicesByFloor:Y,floorDeviceLoadState:Ie,floorGateReadErrors:ve,lightMarkers:Q,meshRoles:se,edgeSync:Me,edgeSyncByFloor:X,deviceParams:z,groups:ke,floorDocs:we,connections:Ge,unreadConnectionProjects:ui(),buildingDeliveries:ze,deliverySnapshotMetaMap:Oe,floorCurrentSignatures:R,planChangeAlerts:V,floorFttRecords:T,deferredFloorIds:ye,floorListFilter:pt,floorListSearch:vt,l2MoreOpen:Nt,batchAreaOpen:Qt,batchAreaIncludeBelow:Ia,batchAreaIncludeRoof:qa,floorDetailTab:Dt,editingZoneId:Ut,canvasBrush:Aa,canvasSearch:Na,canvasNotice:la,deviceFilter:ln,hudPoolOpen:St,drawerOpen:zt,drawerTab:ta,selectedId:ft,bindingDraft:$t,bindingDraftVersion:ft?h.get(ft)?.version:void 0,editingDeviceMeta:F,placingMode:P,zoom:O,panX:C,panY:N,listSearch:he,inventoryView:H,groupSearch:xe,selectedGroupId:Re,listStatusFilter:be,listCategoryFilter:Fe,topoMode:Te,meshFindings:st,connViewMode:ut,connSearch:et,connStatusFilter:Mt,expandedConnId:gt,selectedTopoConnId:gt,viewScope:L,connMenuOpenId:Wt,copiedEndpointId:Xn,connMoreOpen:ua,acceptanceFilter:ii,progressView:Jn,batchFttResult:da,modalError:Tt,returnTrail:Zt,showNewProjectModal:In,registration:rn,organizationName:o,showEditProjectModal:Qn,showNewBuildingModal:jo,bldFormDraft:Ma,editingBuildingId:Ua,showNewFloorModal:Eo,floorFormDraft:bs,showBatchModal:cn,batchDropActive:eo,pendingBatchUploads:ma,batchBusy:dn,batchCompleted:to,copyZoneSourceFloorId:no,copyTargetFloorIds:Fa,showNewDevModal:Lo,groupModal:Gt,connModal:oo,connFormDraft:Ln,showFreezeModal:pn,freezeNoteDraft:ys,writingSnapshot:qo.has(so),freezeTargetFloorId:so,snapshotDetailModal:At,snapshotRejectOpen:qn,snapshotRejectReason:io,planSwapReviewFloorId:Ao,confirmDialog:aa,lightboxPlan:_a,sortedBuildingFloors:ha,getZoneLabel:ws}}const gi=new Map;let Ro;const yr=Bc(e);function $r(j){const E=jt;if(E.deletion&&(Mn(),j.querySelector("[data-retry-object-inventory]").onclick=()=>{Es()}),rn&&j.matches("[data-create-project],[data-save-project]")){jn=new AbortController;const Ze=()=>E===jt&&!Ft&&e.isConnected,ot=()=>Ze()&&!E.saving&&(i.scope.canEditDeployment||!!E.project&&!!i.scope.projectProfileWriteIds?.includes(E.project.id)),lt=E.project;if(j.matches("[data-save-project]")&&(!lt||j.dataset.saveProject!==lt.id))return;Ac(j,rn,!i.scope.canEditDeployment&&lt&&i.scope.projectProfileWriteIds?.includes(lt.id)?void 0:t.projectMap,lt?{kind:"edit",project:lt,save:async kt=>{if(!ot()||!t.updateProject||!i.scope.allowedProjectIds.includes(lt.id))throw Error("当前账号无法修改此项目。");E.saving=!0;try{await t.updateProject(lt.id,kt)}finally{E.saving=!1,Ze()&&Mn()}if(Ze()){dt(),ht=`已保存项目「${kt.name??lt.name}」信息。`;try{await Ht(void 0,void 0,!0)}catch{na="已保存。页面加载失败，请刷新后继续。",W()}}}}:{kind:"create",save:async kt=>{if(!ot()||!t.createProject)throw Error("当前账号无法创建项目。");E.saving=!0;let xt;try{xt=await t.createProject(kt)}finally{E.saving=!1}Ze()&&(dt(),await Do(xt))}},jn.signal);return}const Se=j.matches("[data-create-bld]"),J=E.building,He=()=>i.scope.canEditDeployment&&(Se?!!t.createBuildingWithFloors&&i.scope.allowedProjectIds.includes(j.dataset.createBld??""):!!t.updateBuilding&&!!J&&i.scope.allowedBuildingIds.includes(J.id));jn=new AbortController,Cl(j,jn.signal),Se&&Oc(j);const rt=()=>{const Ze=j.querySelector('button[type="submit"]'),ot=td(j,Ma?.imageUrl);Ma=ot;const lt=!Se&&J?tl(ot,J):null,kt=Se?!!ot.name.trim()&&ds(ot).ok:!!lt&&Object.keys(lt).length>0,xt=j.querySelector("[data-plan-impact]"),Ne=lt&&J?jr(J,lt,_.floors,q(J.id)):"";xt&&(xt.textContent=Ne,xt.hidden=!Ne),Ze.disabled=!He()||E.saving||E.readingImage||!kt||!!Ne||j.matches(":invalid")};j.addEventListener("input",rt),j.addEventListener("change",rt),rt(),E.saving&&mt();function mt(){j.setAttribute("aria-busy","true"),j.querySelectorAll("input,button,select,textarea").forEach(Ze=>{Ze.disabled=!0})}const Xe=j.querySelector("[data-object-image]");j.querySelector("[data-remove-photo]").onclick=()=>{!He()||E.saving||(E.imageSequence++,E.readingImage=!1,Ma&&(Ma.imageUrl=void 0),W(),e.querySelector('[data-object-image="building"]')?.focus({preventScroll:!0}))},Ll(j,()=>!He()||E.saving,async Ze=>{if(!Ze||!He()||E.saving)return;const ot=++E.imageSequence;E.readingImage=!0,Xe.value="",Xe.focus({preventScroll:!0}),Tt="",j.querySelector("[data-object-error]").textContent="",rt();try{if(!["image/jpeg","image/png","image/webp"].includes(Ze.type))throw Error("请选择 JPG、PNG 或 WebP 图片。");const lt=await es(Ze,1200,.84);if(E!==jt||ot!==E.imageSequence||!e.isConnected)return;Ma&&(Ma.imageUrl=lt)}catch(lt){if(E!==jt||ot!==E.imageSequence)return;Tt=ia(lt)}finally{E===jt&&ot===E.imageSequence&&e.isConnected&&(E.readingImage=!1,W())}}),j.addEventListener("submit",async Ze=>{if(Ze.preventDefault(),E!==jt||E.saving||E.readingImage||!He()||(rt(),j.querySelector('button[type="submit"]').disabled||!j.reportValidity()))return;const ot=Ma;E.saving=!0,mt();let lt,kt;try{if(ot&&Se){const xt=ds(ot);if(!xt.ok||!ot.floorMode)throw new Error("请检查楼层范围。");const Ne={projectId:j.dataset.createBld,name:ot.name.trim(),managedFloorMode:ot.floorMode,aboveFloors:xt.aboveFloors,belowFloors:xt.belowFloors,hasRoof:xt.hasRoof,areaSqm:ot.area?Number(ot.area):null,imageUrl:ot.imageUrl,floors:xt.floors.map(It=>({...It,areaSqm:It.kind==="above"&&ot.stdFloorArea?Number(ot.stdFloorArea):null}))},it=JSON.stringify(Ne);E.createRequest?.key!==it&&(E.createRequest={key:it,id:crypto.randomUUID()});const De=await t.createBuildingWithFloors({...Ne,requestId:E.createRequest.id});if(E!==jt||!e.isConnected)return;lo(),Ce=De.building.id;const bt=De.floors.length===1?De.floors[0]:void 0;Ve=bt?.id??"",S=bt?"floor":"building",Dt="zones",pt="all",vt="",lt={selector:"[data-project-location-current]"},kt=bt?`已创建「${De.building.name}」，请上传 ${bt.name} 底图。`:`已创建「${De.building.name}」及 ${De.floors.length} 个楼层。`}else{const xt=tl(ot,J);await t.updateBuilding(J.id,xt),kt=`已保存楼宇「${ot.name.trim()}」参数。`}}catch(xt){E===jt&&e.isConnected&&(E.saving=!1,Tt=ia(xt),W());return}if(!(E!==jt||!e.isConnected)){E.saving=!1,dt(),ht=kt,lt&&(qt=lt);try{await Ht(void 0,void 0,!0)}catch{na="已保存。页面加载失败，请刷新后继续。",W()}}})}function W(){if(ss(e,W)||oe&&te.deferWhileComposing(W)||Ft||jt.saving&&rn&&e.querySelector("form.reg-form"))return;ie?.(),ie=void 0,K?.(),K=void 0,Co?.(),jn?.abort();const j=yr();Ro?.(),g!==je&&g.startsWith("device_")&&(ue=!0),je=g,li(),v.close();const E=$a(),{canEdit:Se}=E,J=i.scope.activeOverrides.find(bt=>bt.module==="deployment"&&bt.status==="active"),He=J?`<div class="pacom-banner pacom-banner--ok">
          <div class="pacom-banner-text">
            <span class="pacom-banner-title">临时提权生效中（系统部署 ｜ ${J.durationHours}h）</span>
            <span class="pacom-banner-sub">审批人：${n(J.approvedBy)} ｜ 到期自动收回：${n(J.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${n(J.reason)}</span>
          </div>
        </div>`:"",rt=Dn[g],mt=!!_.projects.length&&L.level!=="floor"&&["device_marking","device_groups","device_network"].includes(g),Xe=g==="device_marking"&&!mt,Ze=_.projects.length?$i():"",ot=pe?.nav===g&&pe.key===ca(L),lt=fn?.request,kt=lt&&vn(lt)?fn:void 0,xt=kt?.request.kind==="connection_probe"?[kt.request.objectId]:kt?.request.deviceIds??[],Ne=kt?`<details class="dep-receipts"><summary><span role="heading" aria-level="3">逐对象回执</span>（${kt.receipt.results.length} / ${xt.length}）</summary>
      ${xt.map(bt=>{const It=kt.receipt.results.find(ea=>ea.targetId===bt),wa=U.find(ea=>ea.id===bt)?.name??Ge.find(ea=>ea.id===bt)?.name??bt;return`<p>${n(wa)} · ${It?{queued:"已排队",confirmed:"已确认",failed:"失败"}[It.status]:"待回读"} ${It?`<time>${n(It.recordedAt)}</time> ${n(It.message??"")}`:""}</p>`}).join("")}<button type="button" class="pacom-btn" data-refresh-diagnostic>刷新回执</button></details>`:"",it=(na?`<div class="pacom-alert-banner" style="display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">
           <span>${n(na)}</span>
           ${Va?`<button type="button" class="pacom-btn pacom-btn--sm" data-dep-nav="${Va.nav}">${n(Va.label)}</button>`:""}
         </div>`:"")+Ne,De=En?{dialogs:Mc(E,En),evidenceDock:""}:Nc(E);if(La(e,"deployment",{scrollContext:[g,L,S,Ye,Ce,Ve,H,ut,Jn],menu:hr(),status:!Se&&!i.scope.projectProfileWriteIds?.includes(Ye)?'<span class="pacom-badge pacom-badge--warning">只读</span>':J?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"",dock:De.evidenceDock,dialogs:De.dialogs,body:`
          ${me?`<section class="pacom-unified-main"><div class="pacom-unified-inner"><h2 class="pacom-unified-title dep-project-title">项目配置</h2>
                <p role="status">已创建「${n(me.name)}」，${n(G)}</p>
                <button type="button" class="pacom-btn" data-reload-created ${Le?"disabled":""}>重新读取项目</button>
                <button type="button" class="pacom-btn pacom-btn--ghost" data-return-projects ${Le?"disabled":""}>返回可访问项目</button></div></section>`:un?`<section class="pacom-unified-main"><div class="pacom-unified-inner">
                  <h2 class="pacom-unified-title dep-project-title">项目配置</h2>
                  <p role="status">${un.kind==="project"?"项目":"楼宇"}已删除。空间清单加载失败，请重新加载。</p>
                  <div><button type="button" class="pacom-btn" data-reload-after-deletion>重新加载空间清单</button></div>
                </div></section>`:ot?`<section class="pacom-unified-main"><div class="pacom-unified-inner"><h2 class="pacom-unified-title${g==="project_config"?" dep-project-title":""}">${rt.title}</h2>
                  ${Ze}<p role="status">正在读取所选范围…</p></div></section>`:Xe?`<div class="pacom-unified-main--canvas">
                  <div class="dep-canvas-topbar">
                    <div class="pacom-unified-head-copy">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <h2 class="pacom-unified-title">${rt.title}</h2>
                        ${Zt?`<button type="button" class="dep-return-pill" data-return-trail="1">${Ae("arrow-left",14)}<span>返回${n(Zt.label)}</span></button>`:""}
                      </div>
                      ${g==="project_config"&&!_.projects.length?"":`<p class="pacom-unified-subtitle">${rt.subtitle}</p>`}
                    </div>
                    <div class="pacom-unified-head-actions">
                      ${mi(Se)}
                    </div>
                  </div>
                  ${Ze}
                  ${He}
                  ${it}
                  ${Zc(E)}
                </div>`:`
              <div class="pacom-unified-main">
                <div class="pacom-unified-inner">
                  <div class="pacom-unified-head pacom-unified-head--split">
                          <div class="pacom-unified-head-copy">
                            <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                              <h2 class="pacom-unified-title${g==="project_config"?" dep-project-title":""}" ${g==="project_config"?'tabindex="-1" data-project-config-heading':""}>${rt.title}</h2>
                              ${Zt?`<button type="button" class="dep-return-pill" data-return-trail="1">${Ae("arrow-left",14)}<span>返回${n(Zt.label)}</span></button>`:""}
                            </div>
                            ${g==="project_config"&&!_.projects.length?"":`<p class="pacom-unified-subtitle">${rt.subtitle}</p>`}
                          </div>
                          <div class="pacom-unified-head-actions">
                            ${mi(Se)}
                          </div>
                        </div>
                  ${Ze}
                  ${He}
                  ${ht?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${n(ht)}</span></div>`:""}
                  ${it}
                  ${mt?Fc(E,nt):g==="project_config"?Jc(E,bt=>m.render(bt,vi(bt.id)),bt=>c.render(js(bt)),fe.get(ca(L))?.mode):g==="device_list"?Gc(E):g==="device_groups"?Kc(E):g==="device_network"?Yc(E):g==="connections"?Tc(E):Rc(E)}
                </div>
              </div>`}
      `}),Sr(),v.bind(e),j(),qt){const{selector:bt,scrollTop:It}=qt;qt=void 0;const wa=e.querySelector("#deployment-content");wa&&It!==void 0&&(wa.scrollTop=It),(e.querySelector(bt)??e.querySelector("[data-project-location-current]"))?.focus({preventScroll:It!==void 0})}}function bi(j,E){const Se=j==="project"?!!t.deleteProject:!!t.deleteBuilding;jt.deletion=Ji(j,E,re,i.scope,Se,Y,Ie)}function Mn(){const j=e.querySelector(".dep-object-danger"),E=jt.deleteIssue??jt.deletion?.status();if(!j||!E)return;const Se=j.querySelector("[data-delete-reason]"),J=j.querySelector("[data-retry-object-inventory]"),He=j.querySelector("[data-delete-proj], [data-delete-building]");J===document.activeElement&&E.state!=="retry"&&Se.focus({preventScroll:!0}),J.hidden=E.state!=="retry",J.disabled=jt.saving,He.disabled=jt.saving||E.state!=="ready",Se.textContent=E.reason||"删除后将同时移除所属空间配置，无法撤销。"}async function Es(){const j=jt;if(!j.deletion||j.saving||j.deleteIssue&&j.deleteIssue.state!=="retry")return;const E=()=>jt===j&&e.isConnected;if(j.deleteIssue){const{kind:J,id:He}=j.deletion;j.deleteIssue={state:"checking",reason:"正在重新核对权限和楼层清单…"},Mn();try{const[rt,mt]=await Promise.all([t.getSession(),t.getSpatialTree()]);if(!E())return;if(!rt)throw new Error("无权继续删除，请重新登录。");j.deletion=Ji(J,He,mt,rt.scope,!0,new Map,{}),j.deleteIssue=void 0}catch(rt){E()&&hi(j,rt);return}}const Se=j.deletion.readMissing(J=>t.getFloorDevices(J),E);Mn(),await Se,E()&&Mn()}function hi(j,E){const{status:Se,detail:J}=ga(E);j.deleteIssue={state:Se==="forbidden"?"blocked":"retry",reason:J||"删除未获确认，请重新核查。"},Mn()}function Bo(j,E){const Se=jt.deletion;if(!i.scope.canEditDeployment||!Se||Se.id!==E||Se.kind!==j)return"无法核实该对象的删除权限。";const J=jt.deleteIssue??Se.status();return J.state==="ready"?"":J.reason}async function wr(j){if(jt.saving)return;const E=jt,Se=j.kind==="delete_project"||j.kind==="delete_building";if(Se){E.saving=!0;const J=e.querySelector("[data-confirm-dialog-ok]");J&&(J.disabled=!0)}try{if(j.kind==="delete_project"){const J=_.projects.find(mt=>mt.id===j.projectId);if(!J||!t.deleteProject)throw new Error("当前对象不可删除。");const He=Bo("project",J.id);if(He)throw new Error(He);const rt=_.projects.indexOf(J);if(await t.deleteProject(J.id),E!==jt||!e.isConnected)return;E.saving=!1,dt(),S="overview",ht=`已删除项目「${J?.name??j.projectId}」。`,await xs({kind:"project",index:rt})}else if(j.kind==="delete_building"){const J=_.buildings.find(mt=>mt.id===j.buildingId);if(!J||!t.deleteBuilding)throw new Error("当前对象不可删除。");const He=Bo("building",J.id);if(He)throw new Error(He);const rt=_.buildings.filter(mt=>mt.projectId===J.projectId).indexOf(J);if(await t.deleteBuilding(J.id),E!==jt||!e.isConnected)return;E.saving=!1,dt(),S="overview",ht=`已删除楼宇「${J?.name??j.buildingId}」。`,await xs({kind:"building",index:rt})}else if(j.kind==="delete_floor"){const J=_.floors.find(Ze=>Ze.id===j.floorId),He=t.deleteFloor?.bind(t),rt=ts(j.floorId,_,i.scope,!!He,Y.get(j.floorId),Ie[j.floorId]);if(rt||!He)throw new Error(rt||"无法删除楼层。");const mt=await t.getFloorDevices(j.floorId),Xe=ts(j.floorId,_,i.scope,!0,mt,{state:"loaded"});if(Xe)throw new Error(Xe);if(Ft||Ve!==j.floorId)return;await He(j.floorId),dt(),S="building",ht=`已删除楼层「${J?.name??j.floorId}」。`,await Ht()}else if(j.kind==="clear_floor_plan"){const J=_.floors.find(He=>He.id===j.floorId);J&&await t.upsertFloor?.({id:J.id,buildingId:J.buildingId,kind:J.kind,level:J.level,name:J.name,areaSqm:J.areaSqm,expectedPlanVersion:J.plan?.planVersion??0,planImageUrl:null}),dt(),ht=`已清空「${J?.name??""}」平面底图。`,await Ht()}else if(j.kind==="delete_zone"){const J=_.zones.find(He=>He.id===j.zoneId);await t.deleteZone?.(j.zoneId,j.revision),J&&c.removed(J.floorId,J.id),Ut===j.zoneId&&(Ut=null),qt={selector:"[data-zone-choice]"},dt(),ht=`已删除功能区「${J?.name??""}」。`,await Ht()}else if(j.kind==="delete_doc"){const J=we.find(He=>He.id===j.docId);await t.deleteFloorDoc?.(j.docId),dt(),ht=`已移除工程资料「${J?.name??""}」。`,await Et(),W()}else if(j.kind==="delete_device"){const J=U.find(He=>He.id===j.deviceId);await t.deleteDeploymentDevice?.(j.deviceId),ft===j.deviceId&&(ft=null,zt=!1,F=!1,$t=null),dt(),ht=`已删除设备「${J?.name??""}」（关联分组与灯点已同步清理）。`,await ja(),await Et(),W()}else if(j.kind==="delete_group"){const J=ke.find(He=>He.id===j.groupId);await t.deleteDeviceGroup?.(j.groupId),dt(),ht=`已删除设备分组「${J?.name??""}」。`,await Et(),W()}else if(j.kind==="delete_connection"){const J=Ge.find(He=>He.id===j.connectionId);await t.deleteConnection?.(j.connectionId),dt(),ht=`已删除接入通道「${J?.name??""}」。`,await mn(),W()}else j.kind==="restart_edge"&&(await t.restartEdgeService?.(j.projectId),dt(),ht="已下发「重启边缘服务」指令，边缘网关将在 5 秒内平滑重连。",W())}catch(J){if(Se&&E===jt&&e.isConnected){E.saving=!1,aa=null,hi(E,J),W(),(e.querySelector("[data-retry-object-inventory]:not([hidden])")??e.querySelector("[data-delete-reason]"))?.focus();return}if(Se)return;dt(),wt(J),W()}}let Ls="binding";function yi(){if(zt=!1,P=!1,F=!1,W(),!ft)return;const j=CSS.escape(ft);(g==="device_list"?e.querySelector(Ls==="binding"?`[data-view-binding="${j}"]`:`[data-object-actions="dep-device-${j}"]`):e.querySelector(`button.pacom-pin[data-pick-dev="${j}"]`)??e.querySelector("[data-toggle-hud-pool]"))?.focus({preventScroll:!0})}function $i(){return te.render({tree:_,session:i,scope:L,maxGranularity:Dn[g].granularity,isOpen:oe,placement:"content"})}function wi(j){te.bind(j,{onToggle:()=>{const E=e.querySelector('[data-role="global-space-wrap"]');if(!E)return;oe=!oe;const Se=document.createRange().createContextualFragment($i()),J=Se.firstElementChild;E.replaceWith(Se),wi(J),J.querySelector(oe?"[data-global-space-search]":".pacom-path-trigger")?.focus({preventScroll:!0})},onDismiss:()=>{oe=!1},onPick:async E=>{At&&dt();const Se=Ha(_,E,Ye);if(oe=!1,g==="project_config"&&ca(L)===ca(Se))return;ht="",na="",g==="project_config"&&(lo(),Nt=!1,(Se.level!=="floor"||Se.floorId!==Ve)&&(Ut=null),(Se.level!=="building"&&Se.level!=="floor"||Se.buildingId!==Ce)&&(pt="all",vt="")),(g==="connections"||g==="acceptance"||Se.level==="project"||Se.level==="all-projects")&&(Z=Se),g==="connections"&&(Mt="all",et="",gt=null,Wt=null),g==="project_config"&&Se.level==="all-projects"&&Ye&&(qt={selector:`[data-global-space-pick="project:${CSS.escape(Ye)}"].dep-project-card`,scrollTop:Pt.get("all")}),L=Se,Ye=Se.level==="all-projects"?"":Se.projectId,Se.level==="floor"?ya(Se.floorId):(Ce=Se.level==="building"?Se.buildingId:"",Ve="",ft=null,zt=!1,P=!1),g==="project_config"&&(S=Se.level==="floor"||Se.level==="building"?Se.level:"overview",Dt="zones"),Zt=null;const J=pe={nav:g,key:ca(Se)};W();try{await Promise.all([ja(),mn(),Et()])}catch(rt){!Ft&&pe===J&&g===J.nav&&ca(L)===J.key&&wt(rt)}if(pe!==J||(pe=void 0,Ft||g!==J.nav||ca(L)!==J.key))return;const He=document.activeElement?.matches("button.pacom-path-trigger")&&e.contains(document.activeElement);W(),He&&e.querySelector("button.pacom-path-trigger")?.focus({preventScroll:!0})}})}function Sr(){const j=e.querySelector("[data-object-directory]");if(j){const l=ca(L),u=fe.get(l)??{mode:"cards",query:"",sort:"default"};fe.set(l,u),ie=uc(j,u,_.projects,li,t.projectMap),le&&u.selectedId&&!qt&&(qt={selector:`[data-directory-entry="${CSS.escape(u.selectedId)}"]:not([hidden]) .dep-project-card`,scrollTop:u.scrollTop}),le=!1}const E=e.querySelector("[data-return-whole]");E&&(E.onclick=()=>ot("building",!0));const Se=e.querySelector(".dep-building-photo");Se&&(Se.open=Kt===Ce,Se.ontoggle=()=>{Se.isConnected&&(Kt=Se.open?Ce:void 0)});const J=e.querySelector("[data-recorded-map]"),He=J&&_.projects.find(l=>l.id===Ye);J&&He&&t.projectMap&&(K=cc(J,He,t.projectMap)),e.querySelector("[data-reload-created]")?.addEventListener("click",()=>{me&&Do(me)}),e.querySelector("[data-return-projects]")?.addEventListener("click",()=>{me&&Do(me,!0)}),e.querySelector("[data-reload-after-deletion]")?.addEventListener("click",l=>{un&&(l.currentTarget.disabled=!0,xs(un))}),e.querySelectorAll(".dep-action-popover").forEach(l=>{l.addEventListener("toggle",()=>{if(!l.matches(":popover-open"))return;const u=e.querySelector(`[popovertarget="${CSS.escape(l.id)}"]`);if(u){if(!CSS.supports("position-area","bottom span-left")){const x=u.getBoundingClientRect();l.style.left=Math.max(8,Math.min(x.right-l.offsetWidth,innerWidth-l.offsetWidth-8))+"px",l.style.top=(x.bottom+l.offsetHeight+8<innerHeight?x.bottom+4:Math.max(8,x.top-l.offsetHeight-4))+"px"}l.querySelector("button:not(:disabled)")?.focus({preventScroll:!0})}})});const rt=Ce,mt=gi.get(rt)??{floorZoom:1,detail:!0};if(gi.set(rt,mt),Ro=Dc(e,mt),e.querySelector("[data-refresh-diagnostic]")?.addEventListener("click",()=>{if(fn){const l=fn.request;An(l.kind,l.objectId,l.deviceIds,l.floorId,!0)}}),g==="project_config"&&S==="floor"){const l=_.floors.find(u=>u.id===Ve&&u.buildingId===Ce);l&&m.bind(e,l,vi(l.id),async u=>{if(!t.saveFloorManagementBoundary||u.floorId!==Ve||g!=="project_config")throw new Error("请返回原楼层后再保存管理范围。");const x=await t.saveFloorManagementBoundary(u);return _={..._,floors:_.floors.map(A=>A.id===x.id?x:A)},g==="project_config"&&S==="floor"&&Ve===x.id&&W(),x}),l&&c.bind(e,js(l),{save:u=>{if(!t.upsertZone||g!=="project_config"||S!=="floor"||Ve!==u.floorId)throw new Error("请返回原楼层后保存功能区。");return t.upsertZone(u)},saved:u=>{_={..._,zones:_.zones.some(x=>x.id===u.id)?_.zones.map(x=>x.id===u.id?u:x):[..._.zones,u]},g==="project_config"&&S==="floor"&&Ve===u.floorId&&(Yt(`已保存「${u.name}」的功能区轮廓。`),W(),e.querySelector("[data-zone-choice]")?.focus())},remove:fi,reload:Ht})}wi(e);const Xe=e.querySelector("[data-device-disclosure]");function Ze(l){ue=l,e.querySelector("[data-device-entry]")?.setAttribute("aria-current",String(g.startsWith("device_")&&!l));const u=e.querySelector("#dep-device-children");u&&(u.hidden=!l),Xe?.setAttribute("aria-expanded",String(l)),Xe?.setAttribute("aria-label",l?"收起设备部署子菜单":"展开设备部署子菜单")}Xe?.addEventListener("click",()=>Ze(!ue)),e.querySelector("[data-device-entry]")?.addEventListener("click",()=>{Ze(!0);const l=g.startsWith("device_")?g:"device_marking",u=e.querySelector(`.pacom-unified-rail [data-dep-nav="${l}"]`);l===g?u?.focus():u?.click()}),e.querySelector("[data-pick-target]")?.addEventListener("click",l=>{dt(),En=l.currentTarget.dataset.pickTarget==="group"?"group":"device",W()}),e.querySelector("[data-target-floor-form]")?.addEventListener("submit",async l=>{l.preventDefault();const u=En,x=String(new FormData(l.currentTarget).get("target")??"");if(!u||!i.scope.canEditDeployment||!$n($a()).some($e=>$e.id===x))return;const A=L;dt(),ya(x),Zt={nav:g,label:Dn[g].title,scope:A,floorId:x},await Et(),W(),e.querySelector(u==="group"?"[data-open-new-group]":"[data-open-new-dev]")?.click()}),e.querySelectorAll("[data-deploy-floor]").forEach(l=>{l.onclick=async()=>{const u=l.dataset.deployFloor,x=L;_.floors.some(A=>A.id===u)&&(ya(u),Zt={nav:g,label:"楼层列表",scope:x,floorId:u},await Et(),W(),e.querySelector("[data-return-trail]")?.focus({preventScroll:!0}))}}),e.querySelectorAll("[data-dep-nav]").forEach(l=>{l.addEventListener("click",async()=>{const u=l.dataset.depNav??"project_config",x=!!l.closest(".pacom-unified-rail"),A=u==="connections"&&x;if(!(g===u&&x&&!A)){if(A&&(Z=L,Mt=On(Ge,L,i.scope).some(rs)?"attention":"all",et="",gt=null),u.startsWith("device_")&&(ue=!0),lo(),At&&dt(),g=u,zt=!1,P=!1,ua=!1,Wt=null,Nt=!1,Zt=null,ht="",la="",na="",Va=null,u==="project_config"){ci(Jt),await Ht();return}if((u==="acceptance"||u==="connections")&&(L.level==="all-projects"?Z=L:(Z.level==="all-projects"||Z.projectId!==Ye)&&(Z=Ha(_,void 0,Ye)),L=Z),L.level==="floor"?ya(L.floorId):(Ve="",Ce=L.level==="building"?L.buildingId:"",ft=null),Fo(),await Promise.all([ja(),mn()]),await Et(),W(),x){const $e=A&&Mt==="attention"?"[data-conn-status-filter]":`.pacom-unified-rail [data-dep-nav="${u}"]`;e.querySelector($e)?.focus({preventScroll:!0})}}})}),e.querySelector("[data-return-trail]")?.addEventListener("click",async()=>{if(!Zt)return;const{nav:l,projectOrigin:u,scope:x,deviceId:A,floorId:$e}=Zt;if(x&&(L=Ha(_,x,Ye),(l==="connections"||l==="acceptance")&&(Z=L),Ve=L.level==="floor"?L.floorId:"",Ce=L.level==="floor"||L.level==="building"?L.buildingId:"",L.level!=="all-projects"&&(Ye=L.projectId),zt=!1,ft=null),Zt=null,g=l,ht="",la="",na="",l==="project_config"){ci(u),await Ht();return}await ja(),l==="connections"&&await mn(),await Et(),W(),$e&&e.querySelector(`[data-deploy-floor="${CSS.escape($e)}"], [data-matrix-floor="${CSS.escape($e)}"]`)?.focus(),A&&e.querySelector(`[data-open-scoped-device="${CSS.escape(A)}"], [data-topo-jump="${CSS.escape(A)}"], [data-matrix-device="${CSS.escape(A)}"]`)?.focus(),ft&&e.querySelector(`[data-topo-jump="${CSS.escape(ft)}"]`)?.focus({preventScroll:!0})}),e.querySelector("[data-dismiss-canvas-notice]")?.addEventListener("click",()=>{la="",W()}),e.querySelector("[data-toggle-l2-more]")?.addEventListener("click",l=>{l.stopPropagation(),Nt=!Nt,W()}),e.querySelector("[data-batch-fill-area]")?.addEventListener("click",()=>{Nt=!1,Qt=!Qt,W()}),e.querySelectorAll("[data-batch-area-opt]").forEach(l=>{l.addEventListener("change",()=>{l.dataset.batchAreaOpt==="below"&&(Ia=l.checked),l.dataset.batchAreaOpt==="roof"&&(qa=l.checked),W()})}),e.querySelector("[data-close-batch-area]")?.addEventListener("click",()=>{Qt=!1,W()}),e.querySelector("[data-apply-batch-area]")?.addEventListener("submit",async l=>{l.preventDefault();const u=l.currentTarget,x=u.dataset.applyBatchArea,A=Number(new FormData(u).get("batchStdArea")??0);if(!Number.isFinite(A)||A<=0)return;const $e=ha(x).filter(_e=>_e.areaSqm?!1:_e.kind==="above"?!0:_e.kind==="below"?Ia:_e.kind==="roof"?qa:!1);if($e.length===0){wt("当前勾选范围内没有空缺面积的楼层。"),W();return}try{for(const _e of $e)await t.upsertFloor?.({id:_e.id,buildingId:_e.buildingId,kind:_e.kind,level:_e.level,name:_e.name,areaSqm:A});Qt=!1,Yt(`已为 ${$e.length} 个楼层（${$e.map(_e=>_e.name).slice(0,4).join("、")}${$e.length>4?" 等":""}）批量填入面积 ${A} m²。`),await Ht()}catch(_e){wt(_e),W()}}),e.querySelectorAll("[data-drill-building]").forEach(l=>{const u=async()=>{const x=l.dataset.drillBuilding;if(!x)return;const A=_.buildings.find($e=>$e.id===x);A&&(lo(),Ye=A.projectId,Ce=A.id,Ve="",ft=null,zt=!1,P=!1,Nt=!1,pt="all",vt="",S="building",qt={selector:"[data-project-location-current]",scrollTop:Pt.get(A.id)},Fo(),await ja(),await Et(),W())};l.addEventListener("click",x=>{const A=x.target?.closest("button, label, input");A&&A!==l||u()}),l.addEventListener("keydown",x=>{!(l instanceof HTMLButtonElement)&&(x.key==="Enter"||x.key===" ")&&x.target===l&&(x.preventDefault(),u())})});function ot(l,u=!1){u?(Kt=Ce,qt={selector:".dep-building-photo summary",scrollTop:0}):(Kt=void 0,qt=l==="building"?{selector:`[data-drill-floor-btn="${CSS.escape(Ve)}"]`,scrollTop:Pt.get(Ce)}:{selector:`[data-drill-building="${CSS.escape(Ce)}"]`,scrollTop:Pt.get(Ye)}),S=l,Fo(),Ut=null,Nt=!1,ht="",na="",Va=null,W()}e.querySelectorAll("[data-proj-drill]").forEach(l=>{l.onclick=()=>ot(l.dataset.projDrill??"overview")});const lt=async l=>{_.floors.some(u=>u.id===l&&u.buildingId===Ce)&&(lo(),ya(l),S="floor",qt={selector:"[data-rail-pick][aria-pressed=true]"},await Et(),W())};e.querySelectorAll("[data-drill-floor]").forEach(l=>{l.addEventListener("click",u=>{if(u.target?.closest("button, label, input, [data-stop-row]"))return;const x=l.dataset.drillFloor;x&&lt(x)})}),e.querySelectorAll("[data-drill-floor-btn]").forEach(l=>{l.addEventListener("click",u=>{u.stopPropagation();const x=l.dataset.drillFloorBtn;x&&lt(x).then(()=>{l.hasAttribute("data-rail-pick")&&e.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0})})})}),e.querySelectorAll("[data-floor-list-filter]").forEach(l=>{l.addEventListener("click",()=>{pt=l.dataset.floorListFilter??"all",W()})}),Ba(e.querySelector("[data-floor-list-search]"),l=>{vt=l.currentTarget.value,W();const u=e.querySelector("[data-floor-list-search]");u&&(u.focus(),u.setSelectionRange(vt.length,vt.length))}),e.querySelectorAll("[data-floor-detail-tab]").forEach(l=>{l.addEventListener("click",()=>{Dt=l.dataset.floorDetailTab??"zones",W()})}),e.querySelectorAll("[data-jump-floor-marking]").forEach(l=>{l.addEventListener("click",async u=>{u.stopPropagation();const x=l.dataset.jumpFloorMarking,A=_.floors.find($e=>$e.id===x&&$e.buildingId===Ce);A&&(Zt={nav:"project_config",label:`${A.name} 配置`,projectOrigin:{level:"floor",projectId:Ye,buildingId:Ce,floorId:A.id}},ya(A.id),g="device_marking",await Et(),W())})}),e.querySelector("[data-jump-floor-config]")?.addEventListener("click",async l=>{const u=l.currentTarget.dataset.jumpFloorConfig;u&&ya(u),g="project_config",S=u?"floor":"overview",Zt=null,await Et(),W()}),e.querySelectorAll("dialog").forEach(l=>{l.addEventListener("cancel",u=>{u.target===l&&(u.preventDefault(),!jt.saving&&(_a?_a=null:Mo(),W()))})}),e.querySelectorAll("[data-close-modals]").forEach(l=>{l.addEventListener("click",()=>{jt.saving||(Mo(),W())})}),e.querySelectorAll("[data-modal-scrim]").forEach(l=>{l.addEventListener("click",u=>{u.target===l&&!jt.saving&&(Mo(),W())})}),e.querySelector("[data-confirm-dialog-ok]")?.addEventListener("click",()=>{aa&&wr(aa.action)}),e.querySelectorAll("[data-open-new-proj]").forEach(l=>{l.addEventListener("click",()=>{dt(),In=!0,rn=_s(),l.focus({preventScroll:!0}),W()})});const kt=Ye;e.querySelector("[data-open-edit-proj]")?.addEventListener("click",()=>{if(Ye!==kt)return;dt();const l=_.projects.find(u=>u.id===kt);!l||!t.updateProject||!i.scope.allowedProjectIds.includes(l.id)||!i.scope.canEditDeployment&&!i.scope.projectProfileWriteIds?.includes(l.id)||(jt.project=l,rn=_s(l),Qn=!0,i.scope.canEditDeployment&&bi("project",Ye),W(),jt.deletion&&Es())}),e.querySelectorAll("[data-open-new-bld]").forEach(l=>{l.addEventListener("click",()=>{Ye!==kt||!i.scope.canEditDeployment||!d.createBuilding||!_.projects.some(u=>u.id===kt)||(dt(),jo=!0,W())})}),e.querySelectorAll("[data-edit-building]").forEach(l=>{l.addEventListener("click",u=>{u.stopPropagation(),Nt=!1,dt(),Ua=l.dataset.editBuilding??null,jt.building=_.buildings.find(x=>x.id===Ua),Ua&&bi("building",Ua),l.focus({preventScroll:!0}),W(),Es()})}),e.querySelector("[data-open-new-floor]")?.addEventListener("click",()=>{dt(),Eo=!0,W()}),e.querySelector("[data-open-batch-modal]")?.addEventListener("click",()=>{dt(),Nt=!1,cn=!0,W()}),e.querySelectorAll("[data-open-new-dev]").forEach(l=>{l.addEventListener("click",()=>{dt(),Lo=!0,W()})}),e.querySelector("[data-open-new-group]")?.addEventListener("click",()=>{dt(),Gt={mode:"create",track:"mesh_auto",draftName:"",draftType:Ys.mesh_auto[0],draftMemberIds:[]},W()}),e.querySelectorAll("[data-edit-group]").forEach(l=>{l.addEventListener("click",()=>{const u=ke.find(x=>x.id===l.dataset.editGroup);u&&(dt(),Gt={mode:"edit",groupId:u.id,track:u.track,draftName:u.name,draftType:u.groupType,draftMemberIds:[...u.deviceIds]},W())})}),e.querySelector("[data-group-draft-name]")?.addEventListener("input",l=>{Gt&&(Gt.draftName=l.currentTarget.value)}),e.querySelector("[data-group-draft-type]")?.addEventListener("change",l=>{Gt&&(Gt.draftType=l.currentTarget.value)}),e.querySelectorAll("[data-group-draft-member]").forEach(l=>{l.addEventListener("change",()=>{if(!Gt)return;const u=new Set(Gt.draftMemberIds);l.checked?u.add(l.value):u.delete(l.value),Gt.draftMemberIds=Array.from(u),Tt="",W()})}),e.querySelector("[data-group-modal-track]")?.addEventListener("change",l=>{if(!Gt)return;const u=l.currentTarget.value??"mesh_auto",x=Ys[u],A=x.includes(Gt.draftType)?Gt.draftType:x[0],$e=new Set((u==="mesh_auto"?U.filter(nn):U).map(_e=>_e.id));Gt={...Gt,track:u,draftType:A,draftMemberIds:Gt.draftMemberIds.filter(_e=>$e.has(_e))},W()}),e.querySelector("[data-open-new-conn]")?.addEventListener("click",()=>{dt(),ua=!1,Wt=null,oo={mode:"create"};const l=L;Ln={projectId:l.level==="all-projects"?"":l.projectId,name:"",protocol:"bacnet_ip",endpoint:"",buildingId:l.level==="building"||l.level==="floor"?l.buildingId:"",floorId:l.level==="floor"?l.floorId:""},W()}),e.querySelectorAll("[data-edit-conn]").forEach(l=>{l.addEventListener("click",()=>{const u=l.dataset.editConn;u&&(dt(),Wt=null,oo={mode:"edit",connectionId:u},W())})}),e.querySelectorAll("[data-open-freeze-floor]").forEach(l=>{l.addEventListener("click",()=>{const u=l.dataset.openFreezeFloor??"";dt(),so=u||Ve,pn=!0,W()})});const xt=e.querySelector("form.dep-object-form");xt&&$r(xt),e.querySelector("[data-delete-proj]")?.addEventListener("click",l=>{const u=l.currentTarget.dataset.deleteProj,x=_.projects.find(A=>A.id===u);!u||!x||Bo("project",u)||(aa={title:`删除项目「${x.name}」`,body:"将同时移除该项目下的全部楼宇、楼层与功能区配置，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_project",projectId:u}},W())}),e.querySelector("[data-delete-building]")?.addEventListener("click",l=>{const u=l.currentTarget.dataset.deleteBuilding,x=_.buildings.find(A=>A.id===u);!u||!x||Bo("building",u)||(aa={title:`删除楼宇「${x.name}」`,body:"将同步删除该楼宇下的全部楼层底图与功能区配置，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_building",buildingId:u}},W())}),e.querySelectorAll("[data-fill-missing-floors]").forEach(l=>{l.addEventListener("click",async u=>{u.stopPropagation(),Nt=!1;const x=l.dataset.fillMissingFloors;if(x)try{const A=await gr(x);Yt(A>0?"已核对并补齐规划楼层。":"当前楼宇楼层已完整。"),await Ht()}catch(A){wt(A),W()}})}),e.querySelector("[data-create-floor]")?.addEventListener("submit",async l=>{l.preventDefault();const u=l.currentTarget,x=u.dataset.createFloor,A=new FormData(u),$e=String(A.get("fName")??"").trim().toUpperCase(),_e=String(A.get("fArea")??"").trim();if(bs={name:$e,area:_e},!$e)return;const tt=zn($e)??$e;if(ha(x).some(ra=>(zn(ra.name)??ra.name.toUpperCase())===tt)){Tt=`楼层「${$e}」已存在，请使用其他名称。`,W(),e.querySelector('[data-create-floor] input[name="fName"]')?.focus();return}const _t=Uo($e),Vt=_t>=999?"roof":_t<0?"below":"above",Lt=_t>=999?99:_t||1;try{const ra=await t.upsertFloor?.({buildingId:x,kind:Vt,level:Lt,name:$e,areaSqm:_e?Number(_e):null});dt(),ra&&(Ve=ra.id),ht=`已新增楼层「${$e}」，可继续添加楼层或点击行内「配置」进入单层底图工作台。`,await Ht()}catch(ra){Tt=ia(ra),W()}});const Ne=e.querySelector("[data-save-floor]");if(Ne&&d.spatial&&i.scope.canEditDeployment){const l=Ne.dataset.saveFloor,u=Ne.elements.namedItem("fName"),x=Ne.elements.namedItem("fArea"),A=r.get(l);A&&(u.value=A.name,x.value=A.area),Ne.addEventListener("input",()=>{r.set(l,{name:u.value,area:x.value})})}Ne?.addEventListener("submit",async l=>{l.preventDefault();const u=l.currentTarget,x=u.dataset.saveFloor,A=_.floors.find(sa=>sa.id===x);if(!A||!i.scope.canEditDeployment||!t.upsertFloor||!i.scope.allowedFloorIds.includes(x))return;const $e=r.get(x),_e=new FormData(u),tt=String(_e.get("fName")??"").trim()||A.name,yt=String(_e.get("fArea")??"").trim(),_t=zn(tt)??tt.toUpperCase();if(ha(A.buildingId).some(sa=>sa.id!==A.id&&(zn(sa.name)??sa.name.toUpperCase())===_t)){na=`楼层「${tt}」已存在，请避免重复命名。`,W();return}const Lt=Uo(tt),ra=Lt>=999?"roof":Lt<0?"below":"above",Fn=Lt>=999?99:Lt||A.level;try{await t.upsertFloor({id:A.id,buildingId:A.buildingId,kind:ra,level:Fn,name:tt,areaSqm:yt?Number(yt):null}),r.get(x)===$e&&r.delete(x),ht=`已保存楼层「${tt}」属性。`,await Ht()}catch(sa){wt(sa),W()}}),e.querySelector("[data-delete-floor]")?.addEventListener("click",l=>{const u=l.currentTarget.dataset.deleteFloor,x=_.floors.find($e=>$e.id===u);if(!u||!x)return;const A=ts(u,_,i.scope,!!t.deleteFloor,Y.get(u),Ie[u]);if(A){wt(A),W();return}dt(),aa={title:`删除楼层「${x.name}」`,body:"将同时移除本层的平面底图与功能区划分，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_floor",floorId:u}},W()});async function it(l,u){const x=_.floors.find(A=>A.id===l);if(x)try{const A=await es(u,1800,.84);await t.upsertFloor?.({id:x.id,buildingId:x.buildingId,kind:x.kind,level:x.level,name:x.name,areaSqm:x.areaSqm,expectedPlanVersion:x.plan?.planVersion??0,planImageUrl:A}),da?.floorId===x.id&&(da=null),Yt(`已更新「${x.name}」平面底图（${u.name}）。`),await Ht()}catch(A){wt(A),W()}}e.querySelectorAll("[data-upload-floor]").forEach(l=>{l.addEventListener("change",()=>{const u=l.dataset.uploadFloor,x=l.files?.[0];u&&x&&it(u,x)})});const De=e.querySelector("[data-single-floor-drop]");De&&i.scope.canEditDeployment&&d.spatial&&(De.addEventListener("dragover",l=>{l.preventDefault(),De.classList.add("is-drop-active")}),De.addEventListener("dragleave",()=>{De.classList.remove("is-drop-active")}),De.addEventListener("drop",l=>{l.preventDefault(),De.classList.remove("is-drop-active");const u=De.dataset.singleFloorDrop,x=Array.from(l.dataTransfer?.files??[]).find(A=>A.type.startsWith("image/"));u&&x&&it(u,x)})),e.querySelector("[data-clear-floor-plan]")?.addEventListener("click",l=>{const u=l.currentTarget.dataset.clearFloorPlan,x=_.floors.find(A=>A.id===u);!u||!x||(dt(),aa={title:`清空「${x.name}」平面底图`,body:"清空后本层将回到无图状态（不会删除已绑定的设备物理安装记录）。确认清空吗？",confirmLabel:"确认清空",danger:!0,action:{kind:"clear_floor_plan",floorId:u}},W())}),e.querySelectorAll("[data-open-lightbox]").forEach(l=>{l.addEventListener("click",u=>{u.stopPropagation();const x=l.dataset.lbTitle??"平面底图预览",A=l.dataset.lbSrc??"";A&&(_a={title:x,imageUrl:A},W())})}),e.querySelector("[data-close-lightbox]")?.addEventListener("click",()=>{_a=null,W()}),e.querySelector("[data-lightbox-scrim]")?.addEventListener("click",l=>{l.target===l.currentTarget&&(_a=null,W())});function bt(l,u){if(!l||u.length===0)return;const x=ha(l),A=new Map;x.forEach($e=>{const _e=zn($e.name)??$e.name.toUpperCase();A.set(_e,A.has(_e)?null:$e)}),!dn&&(ma.push(...u.map($e=>{const _e=zn($e.name),tt=_e?A.get(_e):void 0;return{id:crypto.randomUUID(),file:$e,matchedFloorId:tt?.id??null,error:$e.type&&!$e.type.startsWith("image/")?"文件不是图片，请移除后选择楼层图":void 0}})),Tt="",cn=!0,W())}e.querySelector("[data-batch-upload-floors]")?.addEventListener("change",l=>{const u=l.currentTarget;bt(u.dataset.batchUploadFloors??"",Array.from(u.files??[]))});const It=e.querySelector("[data-batch-dropzone]");It&&i.scope.canEditDeployment&&d.spatial&&(It.addEventListener("dragover",l=>{l.preventDefault(),eo||(eo=!0,It.style.borderColor="var(--pacom-accent-solid)",It.style.background="var(--pacom-accent-soft)")}),It.addEventListener("dragleave",()=>{eo=!1,It.style.borderColor="",It.style.background=""}),It.addEventListener("drop",l=>{l.preventDefault(),eo=!1;const u=Array.from(l.dataTransfer?.files??[]);bt(It.dataset.batchDropzone??"",u)})),e.querySelectorAll("[data-batch-override-floor]").forEach(l=>{l.addEventListener("change",()=>{const u=ma.find(x=>x.id===l.dataset.batchOverrideFloor);u&&(u.matchedFloorId=l.value||null,W())})}),e.querySelector("[data-cancel-batch-upload]")?.addEventListener("click",()=>{ma=[],W()}),e.querySelectorAll("[data-remove-batch-file]").forEach(l=>{l.onclick=()=>{dn||(ma=ma.filter(u=>u.id!==l.dataset.removeBatchFile),W())}}),e.querySelector("[data-confirm-batch-upload]")?.addEventListener("click",async()=>{if(dn||!i.scope.canEditDeployment||!t.upsertFloor)return;const l=ha(Ce);if(!jl(ma,l).ready){Tt="请逐张选择不同的目标楼层，或移除不需要的文件。",W();return}const u=[...ma];dn=!0,Tt="",W();for(const x of u){const A=l.find($e=>$e.id===x.matchedFloorId);try{if(!i.scope.allowedFloorIds.includes(A.id))throw new Error("当前账号无法更换该楼层图纸");const $e=await es(x.file,1800,.84);await t.upsertFloor({id:A.id,buildingId:A.buildingId,kind:A.kind,level:A.level,name:A.name,areaSqm:A.areaSqm,expectedPlanVersion:A.plan?.planVersion??0,planImageUrl:$e}),ma=ma.filter(_e=>_e.id!==x.id),to.push(`${x.file.name} → ${A.name}`),da?.floorId===A.id&&(da=null)}catch($e){x.error=ia($e)}}dn=!1,ma.length?Tt="以下文件未导入。成功文件已单独记录，重试只处理剩余文件。":(ht=`已导入 ${to.length} 张底图：${to.join("、")}。`,dt()),await Ht(),cn||ri()}),e.querySelectorAll("[data-apply-zone-tpl]").forEach(l=>{l.addEventListener("click",async()=>{const u=Hl.find(A=>A.key===l.dataset.applyZoneTpl),x=_.floors.find(A=>A.id===l.dataset.tplFloor);if(!(!u||!x))try{for(const A of u.items)await t.upsertZone?.({floorId:x.id,name:`${x.name} ${A.suffix}`,category:A.category});ht=`已按「${u.label}」模板为 ${x.name} 创建 ${u.items.length} 个功能区。`,await Ht()}catch(A){wt(A),W()}})}),e.querySelector("[data-attach-doc]")?.addEventListener("change",async l=>{const u=l.currentTarget,x=u.dataset.attachDoc,A=u.files?.[0],$e=_.floors.find(tt=>tt.id===x);if(!x||!A||!$e||!t.attachFloorDoc)return;const _e=A.size>=1024*1024?`${(A.size/(1024*1024)).toFixed(1)} MB`:`${Math.max(1,Math.round(A.size/1024))} KB`;try{if(!A.size||A.size>4*1024*1024)throw new Error("请选择非空且不超过 4 MB 的工程资料。");tr(A.name,A.type);const tt=await Zl(A);if(Ft||Ve!==x)return;await t.attachFloorDoc({floorId:x,name:A.name,category:Ic(A.name),boundScope:`${$e.name} ｜ 工程资料`,planVersion:$e.plan?.planVersion,updatedAt:new Date().toISOString().slice(0,10),size:_e,fileUrl:tt,mimeType:A.type||void 0}),ht=`已为 ${$e.name} 关联文档「${A.name}」。`,await Et(),W()}catch(tt){wt(tt),W()}}),e.querySelectorAll("[data-doc-category]").forEach(l=>{l.addEventListener("change",async()=>{const u=l.dataset.docCategory;if(!(!u||!t.updateFloorDocCategory))try{await t.updateFloorDocCategory(u,l.value),ht=`已更新资料分类为「${l.value}」。`,await Et(),W()}catch(x){wt(x),W()}})}),e.querySelectorAll("[data-del-doc]").forEach(l=>{l.addEventListener("click",()=>{const u=l.dataset.delDoc,x=we.find(A=>A.id===u);!u||!x||(dt(),aa={title:`移除工程资料「${x.name}」`,body:"移除后将不再在此楼层的工程资料列表中显示，确认移除吗？",confirmLabel:"确认移除",danger:!0,action:{kind:"delete_doc",docId:u}},W())})}),e.querySelectorAll("[data-preview-doc]").forEach(l=>{l.addEventListener("click",async()=>{const u=we.find(A=>A.id===l.dataset.previewDoc);if(!u)return;const x=M;try{const A=await ar(t,u);if(Ft||x!==M||Ve!==u.floorId||!we.some($e=>$e.id===u.id))return;A.type.startsWith("image/")&&!u.name.toLowerCase().endsWith(".dwg")?_a={title:u.name,imageUrl:A.url}:(nr(u.name,A.blob),ht="已下载工程附件「"+u.name+"」。")}catch(A){if(Ft||x!==M)return;wt(A)}W()})}),e.querySelector("[data-add-zone]")?.addEventListener("submit",async l=>{l.preventDefault();const u=l.currentTarget.dataset.addZone,x=new FormData(l.currentTarget),A=String(x.get("zoneName")??"").trim(),$e=String(x.get("zoneCat")??"office");if(A)try{await t.upsertZone?.({floorId:u,name:A,category:$e}),ht=`已添加功能区「${A}」。`,await Ht()}catch(_e){wt(_e),W()}}),e.querySelectorAll("[data-zone-list-draw]").forEach(l=>{l.addEventListener("click",()=>{const u=_.floors.find(A=>A.id===Ve),x=_.zones.find(A=>A.id===l.dataset.zoneListDraw&&A.floorId===Ve);!u||!x||!js(u).canWrite(x.id)||(c.open(u,x),W(),e.querySelector("[data-zone-name], [data-zone-reload]")?.focus())})}),e.querySelectorAll("[data-edit-zone]").forEach(l=>{l.addEventListener("click",()=>{Ut=l.dataset.editZone??null,W()})}),e.querySelector("[data-cancel-edit-zone]")?.addEventListener("click",()=>{Ut=null,W()}),e.querySelector("[data-save-edit-zone]")?.addEventListener("submit",async l=>{l.preventDefault();const u=l.currentTarget,x=new FormData(u),A=String(x.get("zName")??"").trim(),$e=String(x.get("zCat")??"office");if(A)try{await t.upsertZone?.({id:u.dataset.saveEditZone,floorId:u.dataset.zoneFloor,name:A,category:$e,expectedRevision:_.zones.find(_e=>_e.id===u.dataset.saveEditZone)?.revision??0}),Ut=null,ht=`已更新功能区「${A}」。`,await Ht()}catch(_e){wt(_e),W()}}),e.querySelectorAll("[data-del-zone]").forEach(l=>{l.addEventListener("click",()=>{const u=l.dataset.delZone,x=_.zones.find(A=>A.id===u);x&&fi(x)})}),e.querySelectorAll("[data-open-copy-zones]").forEach(l=>{l.addEventListener("click",()=>{const u=l.dataset.openCopyZones??null;dt(),no=u,Fa=new Set,W()})}),e.querySelectorAll("[data-copy-preset]").forEach(l=>{l.addEventListener("click",()=>{const u=l.dataset.copyPreset,x=ha(Ce).filter(A=>A.id!==no);u==="empty"?Fa=new Set(x.filter(A=>A.kind==="above"&&_.zones.filter($e=>$e.floorId===A.id).length===0).map(A=>A.id)):u==="above"?Fa=new Set(x.filter(A=>A.kind==="above").map(A=>A.id)):Fa.clear(),W()})}),e.querySelectorAll("[data-copy-target-floor]").forEach(l=>{l.addEventListener("change",()=>{const u=l.dataset.copyTargetFloor;u&&(l.checked?Fa.add(u):Fa.delete(u),W())})}),e.querySelector("[data-confirm-copy-zones]")?.addEventListener("click",async l=>{const u=l.currentTarget.dataset.confirmCopyZones,x=Array.from(Fa);if(!(!u||x.length===0))try{const A=await t.copyZonesToFloors?.(u,x)??0;dt(),Fa.clear(),ht=`已将当前层功能区复用至 ${x.length} 个目标楼层（共新增 ${A} 个功能区）。`,await Ht()}catch(A){wt(A),W()}}),e.querySelectorAll("[data-scrubber-floor]").forEach(l=>{l.addEventListener("click",async()=>{const u=l.dataset.scrubberFloor;u&&(ya(u),await Et(),W(),e.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0}))})}),e.querySelector("[data-compact-search]")?.addEventListener("click",()=>{St=!0,W(),e.querySelector("[data-dep-canvas-search]")?.focus()});const wa=e.querySelector("[data-dep-canvas-search]");wa?.addEventListener("focus",()=>{St||(St=!0,W(),e.querySelector("[data-dep-canvas-search]")?.focus())}),Ba(wa,l=>{Na=l.currentTarget.value,St=!0,W();const u=e.querySelector("[data-dep-canvas-search]");u&&(u.focus(),u.setSelectionRange(Na.length,Na.length))}),e.querySelector("[data-toggle-hud-pool]")?.addEventListener("click",()=>{St=!St,W()}),e.querySelector("[data-close-hud-pool]")?.addEventListener("click",()=>{St=!1,W();const l=e.querySelector("[data-compact-search]");(l?.getClientRects().length?l:e.querySelector("[data-toggle-hud-pool]"))?.focus()}),e.querySelectorAll("[data-dev-filter]").forEach(l=>{l.addEventListener("click",()=>{ln=l.dataset.devFilter??"all",W()})}),e.querySelectorAll("[data-brush]").forEach(l=>{l.addEventListener("click",()=>{Aa=l.dataset.brush??"device",W()})}),e.querySelectorAll("[data-dep-zoom]").forEach(l=>{l.addEventListener("click",()=>{const u=l.dataset.depZoom;u==="in"?O=Math.min(2.6,Number((O+.2).toFixed(2))):u==="out"?O=Math.max(.6,Number((O-.2).toFixed(2))):(O=1,C=0,N=0),To()})});const ea=e.querySelector('[data-role="dep-stage"]');if(ea&&!P){let l=!1,u=0,x=0,A=0,$e=0;ea.addEventListener("pointerdown",tt=>{tt.target?.closest("button, input, select, .pacom-hud-search-wrap, .dep-canvas-mode-pill, .dep-canvas-toast")||(l=!0,u=tt.clientX,x=tt.clientY,A=C,$e=N,ea.classList.add("is-panning"),ea.setPointerCapture?.(tt.pointerId))}),ea.addEventListener("pointermove",tt=>{l&&(C=A+(tt.clientX-u),N=$e+(tt.clientY-x),To())});const _e=()=>{l&&(l=!1,ea.classList.remove("is-panning"))};ea.addEventListener("pointerup",_e),ea.addEventListener("pointercancel",_e),ea.addEventListener("wheel",tt=>{tt.preventDefault();const yt=tt.deltaY<0?.12:-.12;O=Math.max(.6,Math.min(2.6,Number((O+yt).toFixed(2)))),To()},{passive:!1}),ea.addEventListener("dblclick",tt=>{tt.target?.closest("button")||(O=1,C=0,N=0,To())})}e.querySelectorAll("[data-drag-pin]").forEach(l=>{l.addEventListener("pointerdown",u=>{if(u.button!==0||P||Aa!=="device"||!i.scope.canEditDeployment)return;const x=e.querySelector('[data-role="deploy-plan"]');if(!x)return;const A=l.dataset.dragPin,$e=l.style.left,_e=l.style.top,tt=u.clientX,yt=u.clientY;let _t=!1,Vt=.5,Lt=.5;const ra=fa=>{const bn=Math.hypot(fa.clientX-tt,fa.clientY-yt);if(!_t&&bn<5)return;_t=!0,l.classList.add("is-dragging");const _n=x.getBoundingClientRect();Vt=Math.max(.02,Math.min(.98,(fa.clientX-_n.left)/_n.width)),Lt=Math.max(.02,Math.min(.98,(fa.clientY-_n.top)/_n.height)),l.style.left=`${(Vt*100).toFixed(2)}%`,l.style.top=`${(Lt*100).toFixed(2)}%`},Fn=()=>{Co=void 0,window.removeEventListener("pointermove",ra),window.removeEventListener("pointerup",ki),window.removeEventListener("pointercancel",sa),l.classList.remove("is-dragging")},sa=()=>{Fn(),l.style.left=$e,l.style.top=_e};Co=sa;const ki=async()=>{if(Fn(),Ft||!_t)return;ae=!0,window.setTimeout(()=>{ae=!1},120);const fa=U.find(bn=>bn.id===A);if(fa){if(fa.planPoint&&Math.abs(fa.planPoint.x-Vt)<.001&&Math.abs(fa.planPoint.y-Lt)<.001){l.style.left=$e,l.style.top=_e;return}try{const bn=_.floors.find(_n=>_n.id===Ve)?.plan?.planVersion??1;await t.updateDevicePlanPoint({deviceId:fa.id,floorId:Ve,planVersion:bn,x:Vt,y:Lt,expectedVersion:fa.version}),Yt(`已拖拽微调「${fa.name}」坐标（硬件绑定与物理复核保持不变）。`),await Et(),W()}catch(bn){l.style.left=$e,l.style.top=_e,wt(bn),W()}}};window.addEventListener("pointermove",ra),window.addEventListener("pointerup",ki),window.addEventListener("pointercancel",sa)})}),Ba(e.querySelector("[data-list-search]"),l=>{he=l.currentTarget.value,W();const u=e.querySelector("[data-list-search]");u&&(u.focus(),u.setSelectionRange(he.length,he.length))}),e.querySelector("[data-list-filter]")?.addEventListener("change",l=>{be=l.currentTarget.value??"all",W()}),e.querySelector("[data-list-cat-filter]")?.addEventListener("change",l=>{Fe=l.currentTarget.value??"all",W()}),e.querySelector("[data-clear-list-filter]")?.addEventListener("click",()=>{he="",be="all",Fe="all",W()}),e.querySelectorAll("[data-refresh-dep]").forEach(l=>{l.addEventListener("click",async()=>{await Ht(),e.querySelector("[data-refresh-dep]")?.focus({preventScroll:!0})})}),e.querySelector("[data-create-dev]")?.addEventListener("submit",async l=>{if(l.preventDefault(),!t.createDeploymentDevice)return;const u=new FormData(l.currentTarget),x=String(u.get("devName")??"").trim(),A=String(u.get("devPreset")??"sensor"),$e=String(u.get("devZone")??"")||null,_e=Gs.find(tt=>tt.key===A)??Gs[0];if(!(!x||!Ve))try{const tt=await t.createDeploymentDevice({projectId:Ye,buildingId:Ce,floorId:Ve,logicalZoneId:$e,name:x,category:_e.category,defaultProxy:_e.defaultProxy,defaultRelay:_e.defaultRelay});dt(),ft=tt.id,zt=!0,ta="binding",F=!1;const yt=!!_.floors.find(_t=>_t.id===Ve)?.plan;P=g==="device_marking"&&yt,!yt&&g==="device_marking"&&(St=!0),Yt(P?`已新增「${x}」（待入网 ｜ 未标记），请点击平面图落点。`:`已新增「${x}」（待入网 ｜ 未标记，${_e.hint}）。`),await Et(),pa(U.find(_t=>_t.id===tt.id)),W()}catch(tt){Tt=ia(tt),W()}}),e.querySelectorAll("[data-pick-dev]").forEach(l=>{l.addEventListener("click",u=>{if(u.stopPropagation(),ae)return;ft=l.dataset.pickDev??null,zt=!0,ta="binding",F=!1;const x=U.find(A=>A.id===ft);pa(x),W()})}),e.querySelectorAll("[data-open-dev-drawer]").forEach(l=>{l.addEventListener("click",u=>{if(u.target?.closest("button"))return;ft=l.dataset.openDevDrawer??null,zt=!0,ta="binding",F=!1;const x=U.find(A=>A.id===ft);pa(x),W()})}),e.querySelectorAll("[data-open-dev-params]").forEach(l=>{l.addEventListener("click",u=>{u.stopPropagation(),Ls="more",ft=l.dataset.openDevParams??null,zt=!0,ta="params",F=!1;const x=U.find(A=>A.id===ft);pa(x),W()})}),e.querySelectorAll("[data-quick-verify-dev]").forEach(l=>{l.addEventListener("click",async u=>{u.stopPropagation();const x=U.find(A=>A.id===l.dataset.quickVerifyDev);if(!(!x||!x.hardwareBinding))try{await t.updateDeviceHardwareBinding({deviceId:x.id,gatewayId:x.hardwareBinding.gatewayId,protocol:x.hardwareBinding.protocol,networkAddress:x.hardwareBinding.networkAddress,portOrChannel:x.hardwareBinding.portOrChannel,modbusUnitId:x.hardwareBinding.modbusUnitId,physicalInstalled:!0,expectedVersion:x.version}),ht=`已完成「${x.name}」现场物理安装一键复核。`,await Et(),ft===x.id&&pa(U.find(A=>A.id===x.id)),W()}catch(A){wt(A),W()}})}),e.querySelectorAll("[data-toggle-edit-dev-meta]").forEach(l=>{l.addEventListener("click",()=>{F=!F,W()})}),e.querySelector("[data-save-dev-meta]")?.addEventListener("submit",async l=>{if(l.preventDefault(),!t.updateDeploymentDevice)return;const u=l.currentTarget,x=u.dataset.saveDevMeta,A=new FormData(u),$e=String(A.get("editDevName")??"").trim(),_e=String(A.get("editDevZone")??"")||null;if($e)try{await t.updateDeploymentDevice(x,{name:$e,logicalZoneId:_e}),F=!1,ht=`已更新设备基础信息「${$e}」。`,await Et(),W()}catch(tt){wt(tt),W()}}),e.querySelector("[data-del-dev]")?.addEventListener("click",l=>{const u=l.currentTarget.dataset.delDev,x=U.find(A=>A.id===u);!u||!x||(dt(),aa={title:`删除设备「${x.name}」`,body:"将同步移除该设备的平面坐标、硬件绑定、关联灯点及分组成员引用，此操作不可撤销。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_device",deviceId:u}},W())}),e.querySelector("[data-open-plan-swap-review]")?.addEventListener("click",l=>{const u=l.currentTarget.dataset.openPlanSwapReview??Ve;dt(),Ao=u,W()}),e.querySelector("[data-clear-plan-alert]")?.addEventListener("click",async l=>{const u=l.currentTarget.dataset.clearPlanAlert;if(!(!u||!t.clearPlanChangeAlert))try{const x=V[u];if(!x||u!==Ve)return;await t.clearPlanChangeAlert(u,{expectedPlanVersion:x.currentVersion,devices:U.filter(A=>A.floorId===u&&A.planPoint).map(A=>({deviceId:A.id,version:A.version})),lightMarkers:Q.filter(A=>A.floorId===u).map(({id:A,x:$e,y:_e})=>({id:A,x:$e,y:_e}))}),await Et(),delete V[u],dt(),Yt("已确认换图后的设备点位无误，请前往「交付验收」重新执行全层自检后方可冻结新版本。"),W()}catch(x){wt(x),W()}}),e.querySelectorAll("[data-drawer-tab]").forEach(l=>{l.addEventListener("click",()=>{ta=l.dataset.drawerTab??"binding",W()})}),e.querySelector("[data-close-sel]")?.addEventListener("click",yi),e.querySelectorAll("[data-toggle-place]").forEach(l=>{l.addEventListener("click",()=>{g!=="device_marking"?(g="device_marking",P=!0):P=!P,W()})}),e.querySelectorAll("[data-binding-field]").forEach(l=>{const u=()=>{const x=U.find($e=>$e.id===ft);if(!x||((!$t||$t.deviceId!==x.id)&&pa(x),!$t))return;const A=l.dataset.bindingField;if(A==="protocol"?$t.protocol=l.value:A==="gatewayId"?$t.gatewayId=l.value:A==="networkAddress"?$t.networkAddress=l.value:A==="portOrChannel"?$t.portOrChannel=l.value:A==="modbusUnitId"&&($t.modbusUnitId=l.value),A==="protocol"){const $e=e.querySelector("[data-modbus-unit]");$e&&($e.hidden=!l.value.startsWith("modbus_"))}h.set(x.id,{draft:{...$t},version:h.get(x.id)?.version??x.version})};l.addEventListener("input",u),l.addEventListener("change",u)}),e.querySelector("[data-toggle-phys]")?.addEventListener("click",()=>{const l=U.find(u=>u.id===ft);l&&((!$t||$t.deviceId!==l.id)&&pa(l),$t&&($t.physicalInstalled=!$t.physicalInstalled,h.set(l.id,{draft:{...$t},version:h.get(l.id)?.version??l.version})),W())}),e.querySelectorAll("[data-ping-dev]").forEach(l=>{l.addEventListener("click",u=>{u.stopPropagation();const x=U.find(A=>A.id===l.dataset.pingDev);x&&An("identify",x.id,[x.id],x.floorId)})}),e.querySelector("[data-add-light-marker]")?.addEventListener("click",async l=>{if(!t.addLightMarker)return;const u=l.currentTarget.dataset.addLightMarker,x=Q.filter(A=>A.deviceId===u).length+1;try{await t.addLightMarker({deviceId:u,floorId:Ve,channel:`回路 ${x}`,label:`照明点位 ${x}`,x:Math.min(.86,.35+x*.1),y:.42}),Aa="light_marker",Yt(`已新增「回路 ${x}」可视化灯点。`),await Et(),W()}catch(A){wt(A),W()}}),e.querySelectorAll("[data-del-light-marker]").forEach(l=>{l.addEventListener("click",async()=>{if(!t.deleteLightMarker)return;const u=l.dataset.delLightMarker;if(u)try{await t.deleteLightMarker(u),await Et(),W()}catch(x){wt(x),W()}})}),e.querySelectorAll("[data-toggle-mesh-role]").forEach(l=>{l.addEventListener("click",async()=>{if(!t.updateMeshRole)return;const u=l.dataset.meshDev,x=l.dataset.toggleMeshRole,A=se[u]??{proxy:!1,relay:!1,meshUuid:Wl(Ve)};try{await t.updateMeshRole(u,Ve,{[x]:!A[x]}),da?.floorId===Ve&&(da=null),Yt(`已更新节点 ${x.toUpperCase()} 状态，请前往「设备网络」重新同步边缘。`),await Et(),W()}catch($e){wt($e),W()}})}),e.querySelector('[data-role="deploy-plan"]')?.addEventListener("click",async l=>{if(ae)return;const u=U.find(_e=>_e.id===ft),x=l.currentTarget.getBoundingClientRect(),A=Math.max(.02,Math.min(.98,(l.clientX-x.left)/x.width)),$e=Math.max(.02,Math.min(.98,(l.clientY-x.top)/x.height));if(P&&u){try{const _e=_.floors.find(tt=>tt.id===Ve)?.plan?.planVersion??1;await t.updateDevicePlanPoint({deviceId:u.id,floorId:Ve,planVersion:_e,x:A,y:$e,expectedVersion:u.version}),P=!1,Yt(`已更新「${u.name}」图上坐标（硬件绑定与物理复核保持不变）。`),await Et(),W()}catch(_e){wt(_e),W()}return}if(Aa==="light_marker"&&u?.category==="lighting"&&i.scope.canEditDeployment&&t.addLightMarker){const _e=Q.filter(tt=>tt.deviceId===u.id).length+1;try{await t.addLightMarker({deviceId:u.id,floorId:Ve,channel:`回路 ${_e}`,label:`灯点 ${_e}`,x:Number(A.toFixed(4)),y:Number($e.toFixed(4))}),Yt(`已为「${u.name}」布置「回路 ${_e}」可视化灯点。`),await Et(),W()}catch(tt){wt(tt),W()}}}),e.querySelector("[data-discard-binding]")?.addEventListener("click",async()=>{const l=ft;l&&(h.delete(l),await Et(),pa(U.find(u=>u.id===l)),W(),e.querySelector('[data-binding-field="networkAddress"]')?.focus())}),e.querySelector('[data-role="binding-form"]')?.addEventListener("submit",async l=>{l.preventDefault();const u=U.find(tt=>tt.id===ft);if(!u)return;const x=new FormData(l.currentTarget),A=String(x.get("gatewayId")??"").trim(),$e=String(x.get("networkAddress")??"").trim(),_e=String(x.get("portOrChannel")??"").trim();if(u.category!=="gateway"&&!A){na="请先为本层登记并选择所属上游网关，再保存硬件绑定。",W();return}if(!$e){na="请填写设备网络地址或通信主题后再保存硬件绑定。",W();return}try{await t.updateDeviceHardwareBinding({deviceId:u.id,gatewayId:u.category==="gateway"?u.id:A,protocol:String(x.get("protocol")),networkAddress:$e,portOrChannel:_e,modbusUnitId:String(x.get("protocol")).startsWith("modbus_")&&x.get("modbusUnitId")?Number(x.get("modbusUnitId")):void 0,physicalInstalled:$t?.deviceId===u.id?$t.physicalInstalled:u.physicalInstalled,expectedVersion:h.get(u.id)?.version??u.version}),h.delete(u.id),na="",da?.floorId===Ve&&(da=null),Yt(`已保存「${u.name}」硬件绑定与物理复核状态。`),await Et(),ft===u.id&&pa(U.find(tt=>tt.id===u.id)),W()}catch(tt){wt(tt),W()}}),e.querySelector("[data-retry-device-params]")?.addEventListener("click",async()=>{await Et(),W()});const Da=e.querySelector("[data-save-dev-params]");if(Da){const l=Da.dataset.saveDevParams,u=U.find($e=>$e.id===l),x=z.get(l),A=Da.querySelector("[type=submit]");if(u&&x?.state==="loaded"&&i.scope.canEditDeployment&&t.saveDeviceParams){const $e=t.saveDeviceParams.bind(t);Da.addEventListener("input",()=>{A.disabled=Pe.has(l)||!Qi(Da,u,x.values)}),Da.addEventListener("submit",async _e=>{_e.preventDefault();const tt=Qi(Da,u,x.values);if(!(!tt||Pe.has(l)||!i.scope.canEditDeployment||Ve!==u.floorId||z.get(l)!==x)){A.disabled=!0,Pe.add(l);try{if(await $e(l,u.floorId,tt,x.signature),Ft||Ve!==u.floorId)return;da?.floorId===u.floorId&&(da=null),Yt("已保存设备自治参数，请重新同步边缘配置并执行全层自检。"),await Et()}catch(yt){!Ft&&Ve===u.floorId&&(z.set(l,{state:"error",message:"参数未确认保存，请重新读取。"+ia(yt)}),wt(yt))}finally{Pe.delete(l),!Ft&&Ve===u.floorId&&W()}}})}}e.querySelector("[data-ftt-test]")?.addEventListener("click",()=>{const l=U.find(u=>u.id===ft);l&&di(l)}),e.querySelectorAll("[data-ftt-dev]").forEach(l=>{l.addEventListener("click",u=>{u.stopPropagation();const x=U.find(A=>A.id===l.dataset.fttDev);x&&di(x)})}),e.querySelectorAll("[data-batch-ftt]").forEach(l=>{l.addEventListener("click",()=>void pi(Ve))}),e.querySelectorAll("[data-floor-ftt]").forEach(l=>{l.addEventListener("click",()=>{const u=l.dataset.floorFtt;u&&pi(u)})}),e.querySelector("[data-dismiss-ftt]")?.addEventListener("click",()=>{da=null,W()}),e.querySelectorAll("[data-export-inv]").forEach(l=>{l.addEventListener("click",()=>vr())}),e.querySelector("[data-group-select-ls]")?.addEventListener("click",()=>{if(!Gt)return;const l=U.filter(x=>nn(x)&&(x.category==="lighting"||x.category==="sensor")).map(x=>x.id),u=new Set([...Gt.draftMemberIds,...l]);Gt.draftMemberIds=Array.from(u),Tt="",W()}),e.querySelector("[data-save-group]")?.addEventListener("submit",async l=>{if(l.preventDefault(),!t.upsertDeviceGroup)return;const u=l.currentTarget,x=u.dataset.saveGroup||void 0,A=new FormData(u),$e=String(A.get("gName")??"").trim(),_e=A.get("gTrack")??"mesh_auto",tt=String(A.get("gType")??"灯光联动组"),yt=Array.from(new Set(A.getAll("gMemberIds").map(Vt=>String(Vt)).filter(Boolean)));if(!$e)return;const _t=yt.map(Vt=>U.find(Lt=>Lt.id===Vt)).filter(Vt=>!!(Vt&&Vt.category!=="gateway"));if(_e==="mesh_auto"&&tt.includes("灯")&&!_t.some(Vt=>Vt.category==="lighting")){Tt="端侧灯光联动组至少需勾选 1 台照明执行设备（驱动器 / 开关面板），不可创建仅含网关或传感器的空壳组；可点击上方「一键勾选本层照明与传感」。",W();return}if(_t.length===0){Tt="请至少选择 1 台受控末端或传感器设备，不可创建空壳分组。",W();return}try{await t.upsertDeviceGroup({id:x,track:_e,groupType:tt,name:$e,floorId:Ve,includesAdapter:_e==="mesh_auto",deviceIds:yt}),dt(),Yt(`${x?"已更新":"已新建"}${_e==="mesh_auto"?"端侧蓝牙 Mesh 自治组":"云端业务分组"}「${$e}」（${yt.length} 台成员）。`),await Et(),W()}catch(Vt){Tt=ia(Vt),W()}}),e.querySelectorAll("[data-del-group]").forEach(l=>{l.addEventListener("click",()=>{const u=l.dataset.delGroup,x=ke.find(A=>A.id===u);!u||!x||(dt(),aa={title:`删除设备分组「${x.name}」`,body:"删除分组不会移除成员设备，但会解除该群组的批量联动配置。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_group",groupId:u}},W())})}),e.querySelectorAll("[data-test-group]").forEach(l=>{l.addEventListener("click",()=>{const u=ke.find(A=>A.id===l.dataset.testGroup);if(!u)return;const x=U.filter(A=>u.deviceIds.includes(A.id)&&A.category!=="gateway");x.length&&An("group_test",u.id,x.map(A=>A.id),Ve)})}),e.querySelector("[data-run-mesh-check]")?.addEventListener("click",()=>fr()),e.querySelector("[data-clear-mesh-findings]")?.addEventListener("click",()=>{st=[],W()}),e.querySelector("[data-sync-edge]")?.addEventListener("click",async()=>{if(!t.syncEdgeGateway||!Ve){wt("当前未选中可同步的楼层或后端同步接口未就绪。"),W();return}const l=Ve;if(!i.scope.canEditDeployment||!Ga(_,i.scope,l)||ge.has(l))return;const u=X[l]??Me;ge.add(l),W();try{const x=await t.syncEdgeGateway(l);if(Ft)return;X[l]=x;const A=u.dirty||x.version!==u.version;A&&(delete T[l],da?.floorId===l&&(da=null)),Ve===l&&(Me=x,g==="device_network"&&Yt(A?`已同步边缘基线 v${x.version}，请重新执行全层自检。`:`本层已是最新边缘基线 v${x.version}。`))}catch(x){!Ft&&Ve===l&&wt(x,{label:"前往设备标记绑定网关 →",nav:"device_marking"})}finally{ge.delete(l),!Ft&&Ve===l&&W()}}),e.querySelectorAll("[data-topo-mode]").forEach(l=>{l.addEventListener("click",()=>{Te=l.dataset.topoMode??"mesh",W()})}),e.querySelectorAll("[data-inventory-view]").forEach(l=>{l.onclick=()=>{H=l.dataset.inventoryView==="topology"?"topology":"list",W(),e.querySelector(`[data-inventory-view="${H}"]`)?.focus()}});const Cs=e.querySelector("[data-group-search]");Ba(Cs,l=>{xe=l.currentTarget.value,W(),e.querySelector("[data-group-search]")?.focus()}),e.querySelectorAll("[data-select-group]").forEach(l=>{l.onclick=()=>{Re=l.dataset.selectGroup??null,W(),e.querySelector(`[data-select-group="${CSS.escape(Re??"")}"]`)?.focus()}}),e.querySelectorAll("[data-view-binding]").forEach(l=>{l.onclick=()=>{Ls="binding",ft=l.dataset.viewBinding??null,zt=!0,ta="binding",pa(U.find(u=>u.id===ft)),W()}});async function Si(l,u){const x=[...Y.values()].flat().find(_e=>_e.id===l);if(!x||!i.scope.allowedFloorIds.includes(x.floorId))return;const A=L,$e=g;g=u,ya(x.floorId),await Et(),!(Ve!==x.floorId||!U.some(_e=>_e.id===l))&&(ft=l,zt=!0,ta="binding",Zt={nav:$e,label:Dn[$e].title,scope:A,deviceId:l},pa(x),W(),e.querySelector('[data-drawer-tab="binding"]')?.focus({preventScroll:!0}))}e.querySelectorAll("[data-open-scoped-device]").forEach(l=>{l.onclick=()=>{Si(l.dataset.openScopedDevice,"device_list")}}),e.querySelectorAll("[data-topo-jump]").forEach(l=>{l.addEventListener("click",()=>{if(L.level!=="floor"){Si(l.dataset.topoJump,"device_marking");return}ft=l.dataset.topoJump??null,zt=!0,ta="binding",F=!1,Zt={nav:g,label:Dn[g].title},g="device_marking";const u=U.find(x=>x.id===ft);pa(u),W()})}),e.querySelector("[data-retry-connections]")?.addEventListener("click",async l=>{l.currentTarget.disabled=!0,await mn(),W(),(e.querySelector("[data-retry-connections]")??e.querySelector("[data-conn-status-filter]"))?.focus()}),e.querySelector("[data-inspect-connection]")?.addEventListener("click",l=>{gt=l.currentTarget.dataset.inspectConnection??null,Mt="attention",et="",W(),gt&&e.querySelector(`[data-select-topo-conn="${CSS.escape(gt)}"],[data-expand-conn="${CSS.escape(gt)}"]`)?.focus()}),e.querySelector("[data-toggle-conn-more]")?.addEventListener("click",l=>{l.stopPropagation(),ua=!ua,Wt=null,W()}),e.querySelectorAll("[data-toggle-conn-row-menu]").forEach(l=>{l.addEventListener("click",u=>{u.stopPropagation();const x=l.dataset.toggleConnRowMenu??null;Wt=Wt===x?null:x,ua=!1,W()})}),e.querySelectorAll("[data-select-topo-conn]").forEach(l=>{l.addEventListener("click",()=>{gt=l.dataset.selectTopoConn??null,W()})}),e.querySelectorAll("[data-conn-jump-dev]").forEach(l=>{l.addEventListener("click",async()=>{const u=l.dataset.connJumpDev??null,x=l.dataset.connJumpFloor??"",A=L;x&&ya(x),ft=u,zt=!0,ta="binding",Zt={nav:"connections",label:"系统接入",scope:A},g="device_list",await Et(),pa(U.find($e=>$e.id===u)),W()})}),e.querySelector("[data-req-restart-edge]")?.addEventListener("click",()=>{ua=!1,dt(),aa={title:"确认重启边缘服务",body:"重启将导致当前项目边缘网关通信短暂中断约 5 秒，正在进行的实时采集将自动重连。确认执行重启吗？",confirmLabel:"确认重启",danger:!0,action:{kind:"restart_edge",projectId:Ye}},W()}),e.querySelectorAll("[data-conn-view]").forEach(l=>{l.addEventListener("click",()=>{ut=l.dataset.connView??"list",W()})}),Ba(e.querySelector("[data-conn-search]"),l=>{et=l.currentTarget.value,W();const u=e.querySelector("[data-conn-search]");u&&(u.focus(),u.setSelectionRange(et.length,et.length))}),e.querySelector("[data-conn-status-filter]")?.addEventListener("change",l=>{Mt=l.currentTarget.value??"all",W()}),e.querySelector("[data-conn-project]")?.addEventListener("change",l=>{const u=l.currentTarget.value,x=e.querySelector("[data-save-conn]"),A=new FormData(x);Ln={projectId:u,buildingId:"",floorId:"",name:String(A.get("cName")??""),protocol:String(A.get("cProto")??"bacnet_ip"),endpoint:String(A.get("cEndpoint")??"")},W(),e.querySelector("[data-conn-project]")?.focus()}),e.querySelector("[data-conn-bld-select]")?.addEventListener("change",l=>{const u=l.currentTarget.value,x=e.querySelector('[data-save-conn] select[name="cFloor"]');if(!x)return;if(!u){x.disabled=!0,x.innerHTML='<option value="">全项目不限楼层</option>';return}x.disabled=!1;const A=ha(u);x.innerHTML=`<option value="">整栋 / 不限楼层</option>${A.map($e=>`<option value="${n($e.id)}">${n($e.name)}</option>`).join("")}`}),e.querySelector("[data-save-conn]")?.addEventListener("submit",async l=>{if(l.preventDefault(),!t.upsertConnection)return;const u=l.currentTarget,x=u.dataset.saveConn||void 0,A=new FormData(u),$e=String(A.get("cName")??"").trim(),_e=String(A.get("cProto")??"bacnet_ip"),tt=String(A.get("cEndpoint")??"").trim(),yt=String(A.get("cBuilding")??"").trim(),_t=String(A.get("cFloor")??"").trim(),Vt=Ge.find(Lt=>Lt.id===x)?.projectId??String(A.get("cProject")??Ln?.projectId??"");if(Ln={projectId:Vt,name:$e,buildingId:yt,floorId:_t,protocol:_e,endpoint:tt},!$e||!tt||!_.projects.some(Lt=>Lt.id===Vt)||yt&&!_.buildings.some(Lt=>Lt.id===yt&&Lt.projectId===Vt)||_t&&!_.floors.some(Lt=>Lt.id===_t&&Lt.buildingId===yt)){Tt="请选择有效的项目和服务范围。",W();return}try{const Lt=await t.upsertConnection({id:x,projectId:Vt,buildingId:yt,floorId:_t,name:$e,protocol:_e,endpoint:tt});dt(),na="";const ra=On([Lt],L,i.scope).length>0;if(ht=`已保存通道「${$e}」。${Qo[Lt.status]?.label??""}`,ra)et="",Mt="all",gt=Lt.id;else{const Fn=[_.projects.find(sa=>sa.id===Lt.projectId)?.name,_.buildings.find(sa=>sa.id===Lt.buildingId)?.name,_.floors.find(sa=>sa.id===Lt.floorId)?.name].filter(Boolean).join(" / ");ht+=` · 归属 ${Fn}，超出当前查看范围。`}await mn(),W(),ra&&e.querySelector(`[data-expand-conn="${CSS.escape(Lt.id)}"],[data-select-topo-conn="${CSS.escape(Lt.id)}"]`)?.focus()}catch(Lt){Tt=ia(Lt),W(),e.querySelector('[data-save-conn] input[name="cEndpoint"]')?.focus()}}),e.querySelectorAll("[data-del-conn]").forEach(l=>{l.addEventListener("click",()=>{const u=l.dataset.delConn,x=Ge.find(A=>A.id===u);!u||!x||(dt(),Wt=null,aa={title:`删除接入通道「${x.name}」`,body:`删除后将停止对端点 ${x.endpoint} 的数据采集与控制下发，此操作不可撤销。确认删除吗？`,confirmLabel:"确认删除",danger:!0,action:{kind:"delete_connection",connectionId:u}},W())})}),e.querySelectorAll("[data-expand-conn]").forEach(l=>{l.addEventListener("click",()=>{const u=l.dataset.expandConn??null;gt=gt===u?null:u,W()})}),e.querySelectorAll("[data-ping-conn]").forEach(l=>{l.addEventListener("click",()=>{const u=Ge.find(x=>x.id===l.dataset.pingConn);u&&An("connection_probe",u.id,[],u.floorId||void 0)})}),e.querySelectorAll("[data-copy-endpoint]").forEach(l=>{l.addEventListener("click",async()=>{const u=l.dataset.endpointVal??"",x=l.dataset.copyEndpoint??null;Wt=null;try{await navigator.clipboard.writeText(u),Xn=x,ht=`已复制接入端点：${u}`,W(),window.setTimeout(()=>{Xn=null,W()},1600)}catch{}})}),e.querySelectorAll("[data-acc-filter]").forEach(l=>{l.addEventListener("click",()=>{ii=l.dataset.accFilter??"all",W()})}),e.querySelectorAll("[data-toggle-defer-floor]").forEach(l=>{l.addEventListener("click",async()=>{const u=l.dataset.toggleDeferFloor,x=l.dataset.deferNext==="1";if(!(!u||!t.toggleFloorDeferred||!i.scope.canEditDeployment||!Ga(_,i.scope,u)||ne.has(u))){ne.add(u);try{const A=await t.toggleFloorDeferred(u,x);if(Ft)return;if(A.includes(u)!==x)throw new Error("本期范围未确认，请重新读取。");if(x?ye.add(u):ye.delete(u),delete R[u],await ja(),Ft)return;const $e=_.floors.find(_e=>_e.id===u)?.name??u;ht=x?`已将「${$e}」标为本期不纳入（预留），不再计入缺项与同步分母。`:`已将「${$e}」恢复纳入本期交付范围。`,W()}catch(A){wt(A),W()}finally{ne.delete(u)}}})});async function qs(l){const u={batch:l,meta:null};At=u,W();try{if(!Ga(_,i.scope,l.floorId))throw new Error("完整交付证据需要整层查看权限。");if(!t.getDeliverySnapshotMeta)throw new Error("交付证据接口尚未接入");const x=await t.getDeliverySnapshotMeta(l.id);if(x&&(x.batchId!==l.id||x.floorId!==l.floorId))throw new Error("返回的证据与当前批次或楼层不匹配");u.meta=x??{batchId:l.id,floorId:l.floorId,floorName:_.floors.find(A=>A.id===l.floorId)?.name??l.floorId,snapshotSource:"legacy_missing",planVersion:0,edgeSyncVersion:0,configSignature:"",fttPassedAt:null,devices:[]}}catch(x){u.error="交付证据读取失败。"+ia(x)}!Ft&&At===u&&W()}e.querySelectorAll("[data-open-snapshot]").forEach(l=>{l.onclick=()=>{const u=ze.find(x=>x.id===l.dataset.openSnapshot&&i.scope.allowedFloorIds.includes(x.floorId));u&&(dt(),qs(u))}}),e.querySelector("[data-retry-snapshot]")?.addEventListener("click",()=>{At&&qs(At.batch)}),e.querySelector("[data-sign-off-delivery]")?.addEventListener("submit",async l=>{if(l.preventDefault(),!t.signOffDeliveryBatch||!i.scope.canReceiveDelivery)return;const u=l.currentTarget,x=u.dataset.signOffDelivery,A=new FormData(u),$e=String(A.get("signRecipient")??"").trim(),_e=String(A.get("signNote")??"").trim();if(!$e){Tt="请填写接收方签收人姓名与部门后再确认签收。",W();return}if(Cn.has(x))return;const tt=At;Cn.add(x);try{const yt=At?.meta;if(!yt||yt.batchId!==x||!yt.configSignature||!At||!en($a(),At.batch,yt).canSignOff)throw new Error("签收证据或授权已变化，请重新核对当前基线");const _t=await t.signOffDeliveryBatch(x,$e,_e,yt.configSignature);if(_t.id!==x||_t.floorId!==yt.floorId||_t.versionTag!==tt?.batch.versionTag||_t.status!=="delivered")throw new Error("尚未收到当前批次的签收确认。");if(await ja(),Ft||At!==tt)return;Tt="",Yt(`交付基线 ${_t.versionTag} 已由「${$e}」正式签收交付（状态：已交付）。`),await qs(_t)}catch(yt){!Ft&&At===tt&&(Tt=ia(yt),W())}finally{Cn.delete(x)}}),e.querySelector("[data-open-reject-form]")?.addEventListener("click",()=>{qn=!qn,Tt="",W(),qn&&e.querySelector("[data-reject-reason-input]")?.focus()}),e.querySelector("[data-cancel-reject-form]")?.addEventListener("click",()=>{qn=!1,io="",Tt="",W()}),e.querySelector("[data-reject-reason-input]")?.addEventListener("input",l=>{io=l.currentTarget.value}),e.querySelector("[data-confirm-reject-delivery]")?.addEventListener("submit",async l=>{if(l.preventDefault(),!t.rejectDeliveryBatch||!i.scope.canReceiveDelivery)return;const u=l.currentTarget,x=u.dataset.confirmRejectDelivery,A=String(new FormData(u).get("rejectReason")??"").trim();if(io=A,!A){Tt="请填写具体退回整改原因后再确认退回。",W(),e.querySelector("[data-reject-reason-input]")?.focus();return}if(Cn.has(x))return;const $e=At;Cn.add(x);try{if(!At?.meta||!en($a(),At.batch,At.meta).canSignOff||At.batch.id!==x||At.batch.status!=="frozen")throw new Error("交付批次状态已变化，请重新打开快照后再退回");if(u.inert)return;u.inert=!0;const _e=At.batch,tt=At.meta?.configSignature;if(!tt)throw new Error("缺少冻结版本，请刷新交付记录。");const yt=await t.rejectDeliveryBatch(x,A,tt);if(yt.id!==_e.id||yt.floorId!==_e.floorId||yt.projectId!==_e.projectId||yt.versionTag!==_e.versionTag||yt.status!=="draft")throw new Error("未收到当前批次的退回状态。");if(await ja(),Ft||At!==$e)return;dt(),Yt(`基线 ${yt.versionTag} 已退回整改（原因：${A}）。`),W()}catch(_e){!Ft&&At===$e&&(Tt=ia(_e),W())}finally{Cn.delete(x)}}),e.querySelector("[data-export-snapshot]")?.addEventListener("click",()=>{At?.meta&&br(At.batch,At.meta)}),e.querySelectorAll("[data-progress-view]").forEach(l=>l.onclick=()=>{Jn=l.dataset.progressView==="history"?"history":"checks",W(),e.querySelector(`[data-progress-view="${Jn}"]`)?.focus({preventScroll:!0})}),e.querySelectorAll("[data-matrix-nav]").forEach(l=>{l.addEventListener("click",async()=>{const u=l.dataset.matrixFloor,x=l.dataset.matrixNav??"device_marking",A=l.dataset.matrixOffline==="1",$e=L;dt(),g=x,u&&ya(u),Zt={nav:"acceptance",label:"配置进度",scope:$e,deviceId:l.dataset.matrixDevice,floorId:u},ft=l.dataset.matrixDevice||null,zt=!!ft,ft&&(ta="binding"),x==="project_config"&&(S=u?"floor":"overview"),x==="device_list"&&A&&(be="offline"),await Et(),W()})});const gn=e.querySelector("[data-confirm-freeze]");gn?.querySelector("[name=freezeNote]")?.addEventListener("input",l=>{ys=l.currentTarget.value});async function xi(l){const u=gn?.dataset.confirmFreeze;if(!gn||!u||!i.scope.canEditDeployment||!Ga(_,i.scope,u)||qo.has(u))return;const x=hs,A=()=>!Ft&&x===hs&&pn&&u===so,$e=String(new FormData(gn).get("freezeNote")??"").trim();qo.add(u),gn.querySelectorAll("[type=submit],[data-submit-stage-snapshot]").forEach(_e=>{_e.disabled=!0});try{let _e;if(l){if(!t.saveDeliveryStageSnapshot)throw new Error("阶段留档服务不可用。");_e=await t.saveDeliveryStageSnapshot(u,$e||"阶段性施工留档")}else{const tt=R[u];if(!tt||!Wn($a(),u).readyForFormalFreeze)throw new Error("当前楼层的版本或验收条件已变化，请重新核对。");_e=await t.freezeDeliveryBatch(u,$e||"全层自检通过，正式交付冻结",tt)}if(Ft)return;A()&&(dt(),Yt(l?`已保存阶段留档 ${_e.versionTag}（已核验 ${_e.verifiedCount}/${_e.deviceCount} 台，状态：阶段留档）。`:`已生成正式交付冻结基线 ${_e.versionTag}（核验 ${_e.verifiedCount}/${_e.deviceCount}），可在下方记录中执行「去签收」。`)),g==="acceptance"&&!pn&&await ja()}catch(_e){A()&&(Tt=ia(_e))}finally{qo.delete(u),!Ft&&(!pn||so===u)&&W()}}gn?.querySelector("[data-submit-stage-snapshot]")?.addEventListener("click",()=>{xi(!0)}),gn?.addEventListener("submit",l=>{l.preventDefault(),xi(!1)})}return me?await Do(me):await Ht(),document.addEventListener("keydown",ks),document.addEventListener("click",zo),Bt&&(na="该楼层不存在或当前账户无法访问。请从项目配置选择可访问的楼宇。",W()),()=>{Ft=!0,ie?.(),ie=void 0,K?.(),M+=1,_o+=1,Ss+=1,document.removeEventListener("keydown",ks),document.removeEventListener("click",zo),jt=zs(),jn?.abort(),Co?.(),Ro?.(),v.destroy()}}const ol="pacom.web.home.list-width",sl=400,Bn=320,dd=12;function pd(){let e=sl;try{const a=oa.persistent.getItem(ol),o=Number(a);Number.isFinite(o)&&o>=Bn&&(e=o)}catch{}let t;return{disconnect(){t?.disconnect()},bind(a){t?.disconnect();const o=a.querySelector(".pacom-home-split"),s=o?.querySelector('[role="separator"]');if(!o||!s)return;let r,i=sl,d=e;const v=p=>{d=Math.max(Bn,Math.min(i,Math.round(p))),o.style.setProperty("--home-list-width",d+"px"),s.setAttribute("aria-valuenow",String(d)),s.setAttribute("aria-valuetext",d+" 像素")},m=()=>{const p=o.clientWidth;i=Math.max(Bn,Math.floor(Math.min(p*.7,p-Bn-dd))),s.setAttribute("aria-valuemin",String(Bn)),s.setAttribute("aria-valuemax",String(i)),v(r?d:e)};function c(){e=d;try{oa.persistent.setItem(ol,String(e))}catch{}}m(),t=new ResizeObserver(m),t.observe(o),s.addEventListener("pointerdown",p=>{p.button!==0||!p.isPrimary||(r={id:p.pointerId,initial:d,offset:p.clientX-o.getBoundingClientRect().left-d},s.setPointerCapture(p.pointerId),s.classList.add("is-dragging"))}),s.addEventListener("pointermove",p=>{p.pointerId===r?.id&&v(p.clientX-o.getBoundingClientRect().left-r.offset)}),s.addEventListener("pointerup",p=>{p.pointerId===r?.id&&(v(p.clientX-o.getBoundingClientRect().left-r.offset),d!==r.initial&&c(),r=void 0,s.classList.remove("is-dragging"))}),s.addEventListener("lostpointercapture",()=>{r=void 0,s.classList.remove("is-dragging"),v(e)}),s.addEventListener("keydown",p=>{if(p.altKey||p.ctrlKey||p.metaKey)return;const w=p.shiftKey?32:16,b={ArrowLeft:d-w,ArrowRight:d+w,Home:Bn,End:i};if(!Object.hasOwn(b,p.key))return;p.preventDefault();const k=d;v(b[p.key]),d!==k&&c()})}}}function ud(e){const t=e.match(/\b((?:FCU|VAV|AHU|PAU|GW|AP|SW|DM)-\d+)\b/i);if(t?.[1])return t[1].toUpperCase();const a=e.replace(/^[A-Z]?\d+F\s*|[A-Z]?RF\s*|[A-Z]?B\d+\s*/i,"").trim()||e.trim();return a.length>8?`${a.slice(0,7)}…`:a}function ns(e,t){const a=e.telemetry[t];return!a||a.stale||e.connectivity!=="online"||a.value===null||typeof a.value=="number"&&!Number.isFinite(a.value)?null:a.value}function Sa(e,t){if(t==="device.restore_auto")return e.category==="lighting"||e.category==="hvac";const[a,o]=t.split(".");return e.category===a&&!!(o&&e.telemetry[o]?.writable)}function il(e){const t=ud(e.name);if(e.connectivity==="offline")return`${t} 离线`;const a=e.category==="lighting"?"dimming":e.category==="hvac"?"setpoint":"temp",o=ns(e,a);return o!==null?`${t} ${o}${e.telemetry[a]?.unit??(a==="dimming"?"%":"°C")}`:t}const ll={gateway:"网关",lighting:"照明",hvac:"暖通空调",sensor:"环境传感",meter:"计量表"},md={queued:{text:"已排队",badge:"pacom-badge--neutral"},dispatched:{text:"已下发网关",badge:"pacom-badge--accent"},verified_success:{text:"回读已确认",badge:"pacom-badge--online"},timeout:{text:"回读超时",badge:"pacom-badge--critical"},rejected:{text:"设备拒绝",badge:"pacom-badge--warning"},failed:{text:"执行失败",badge:"pacom-badge--critical"}},fd=Ae("chevron-down",12);function Ee(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function rl(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面"))return 999;const a=t.match(/(-?\d+)/);if(!a)return 0;const o=Number(a[1]);return t.startsWith("B")?-Math.abs(o):o}async function vd(e,t,a){const o=Oa(await t.getSpatialTree(),a.scope),s=a.scope.canControlDevices,r=a.scope.canManageAlarms,i=a.scope.allowedZoneIds?.length?a.scope.allowedZoneIds:null,d=h=>a.scope.allowedFloorIds.includes(h),v=o.floors.filter(h=>d(h.id)),m=i||o.projects.length<=1&&o.buildings.length<=1&&v.length<=1?"floors-only":o.projects.length>1?"multi-project":o.buildings.length>1?"single-project-multi-building":"single-building",c=m!=="floors-only",p=m==="floors-only"&&v.length<=1;let w=on(),b="devices";const k=pd(),$=Kn();let g=!1,f="",S="all",L="all";const te=new URLSearchParams(window.location.hash.split("?")[1]??""),pe=v.find(h=>h.id===te.get("floor")),fe=o.buildings.find(h=>h.id===(pe?.buildingId??te.get("building"))),le=o.projects.find(h=>h.id===te.get("project"));le&&(w={level:"project",projectId:le.id}),fe&&(w={level:"building",projectId:fe.projectId,buildingId:fe.id}),pe&&fe&&(w={level:"floor",projectId:fe.projectId,buildingId:fe.id,floorId:pe.id});const ie=te.get("device"),K=te.get("zone");let oe=ie,ue=!!ie,je,ce=ie||pe&&!K?"canvas":"list",me="control",Le="",G=!1,re="today",_="devices";const q=t.mode==="demo",B=new Set,U=new Set;let Y=[],ve=[],Ie=[],nt=[],Q=null,se=null,Je=null,Me=null,X=[],z=0,ge="",Pe=!1,ne="",ke="",we=!1,Ge=0;const We=new Map,ze=new Map;let Oe=[],R=[];function V(h){const F=D(h,Y,Oe,R);ve=F.alarms,Ie=F.orders}const T={devices:new Set,alarms:new Set,orders:new Set};function ye(h,F){const P=T[h].size;if(!P)return String(F);const O=Ke(w).length;return P>=O?"暂无数据":`${F}（已读 ${O-P}/${O} 层）`}function D(h,F,P,O){return Js(h,a.scope,F,P,O)}let M=1,ae=0,Ue=0,qe=!1,at=null,y=!1;function I(h,F){const P=ga(h);return P.status==="forbidden"?`当前账号无权查看${F}（403）`:`${F}加载失败：${P.detail}`}function ee(h,F){if(F<=1)return{left:50,top:48};if(F===2)return h===0?{left:56,top:44}:{left:34,top:60};const P=Math.min(3,Math.ceil(Math.sqrt(F))),O=Math.ceil(F/P),C=h%P,N=Math.floor(h/P),H=P===1?50:20+60/(P-1)*C,xe=O===1?48:24+52/(O-1)*N;return{left:Math.round(H),top:Math.round(xe)}}function Z(){return o.zones.filter(h=>!(w.level==="floor"&&h.floorId!==w.floorId||i&&!i.includes(h.id)))}function de(h){return[...o.floors.filter(P=>P.buildingId!==h?!1:m==="floors-only"?a.scope.allowedFloorIds.includes(P.id):!0)].sort((P,O)=>rl(O.name)-rl(P.name))}function Be(h){const F=de(h),P=F.filter(N=>N.kind==="above").sort((N,H)=>N.level-H.level),O=P.find(N=>!!N.plan),C=P.find(N=>N.level===1)??P[0];return O??C??F.find(N=>!!N.plan)??F[0]??null}function Ke(h){if(h.level==="floor")return v.filter(F=>F.id===h.floorId);if(h.level==="building")return de(h.buildingId).filter(F=>d(F.id));if(h.level==="project"){const F=new Set(o.buildings.filter(P=>P.projectId===h.projectId).map(P=>P.id));return v.filter(P=>F.has(P.buildingId))}return v}function Qe(h){if(h.level==="all-projects")return"全部项目";const F=o.projects.find(C=>C.id===h.projectId);if(h.level==="project")return F?.name??"当前项目";const P=o.buildings.find(C=>C.id===h.buildingId);if(h.level==="building")return[F?.name,P?.name].filter(Boolean).join(" ")||"当前楼宇";const O=o.floors.find(C=>C.id===h.floorId);return[F?.name,P?.name,O?.name].filter(Boolean).join(" ")||"当前楼层"}function Ct(h){const F=new Set(de(h).map(P=>P.id));return ve.some(P=>F.has(P.floorId)&&P.status==="active")}function Bt(h){return ve.some(F=>F.floorId===h&&F.status==="active")}function Ye(h){const F=o.projects[0];if(!F)return{level:"all-projects"};let P=h;if(P.level==="floor"){const O=P.floorId,C=o.floors.find(H=>H.id===O&&d(H.id)),N=C?o.buildings.find(H=>H.id===C.buildingId):null;C&&N?P={level:"floor",projectId:N.projectId,buildingId:N.id,floorId:C.id}:P={level:"all-projects"}}else if(P.level==="building"){const O=P.buildingId,C=o.buildings.find(N=>N.id===O);C?P={level:"building",projectId:C.projectId,buildingId:C.id}:P={level:"all-projects"}}else if(P.level==="project"){const O=P.projectId;o.projects.find(N=>N.id===O)||(P={level:"all-projects"})}if(h.level!=="all-projects"&&P.level==="all-projects"&&o.projects.length===1){const O=m==="floors-only"?v[0]:void 0;return O?{level:"floor",projectId:F.id,buildingId:O.buildingId,floorId:O.id}:{level:"project",projectId:F.id}}return P}async function Ce(h,F=!1){const P=++z;if(o.projects.length===0){w={level:"all-projects"},an(w),Y=[],ve=[],Ie=[],nt=[],se=null,Je=null,Me=null,X=[],St();return}const O=Ye(h);if(f="",S="all",je=void 0,ge="",we=!1,qe=!1,Q=null,We.clear(),Oe=[],R=[],ne="",ke="",Object.values(T).forEach(C=>C.clear()),Y=[],ve=[],Ie=[],oe=F?ie:null,ue=!1,Pe=!0,w=O,an(O),se=null,Je=null,Me=null,X=[],nt=[],Le="",L=F&&K?K:"all",G=!1,g=!1,U.clear(),M=1,ae=0,Ue=0,at&&(at(),at=null),St(),w.level==="floor"){const C=w.floorId,[N,H,xe,Re]=await Promise.allSettled([t.getFloorDevices(C),t.listAlarms(C),t.listWorkOrders(C),t.listFloorDocs?t.listFloorDocs(C):Promise.resolve([])]);if(y||P!==z||w.level!=="floor"||w.floorId!==C)return;N.status==="fulfilled"?(Y=ka(N.value,C,a.scope),ge=C):(Y=[],oe=null,ue=!1,T.devices.add(C),se=I(N.reason,"该楼层设备")),H.status==="fulfilled"?Oe=H.value:(ve=[],T.alarms.add(C),Je=I(H.reason,"该楼层告警")),xe.status==="fulfilled"?R=xe.value:(Ie=[],T.orders.add(C),Me=I(xe.reason,"该楼层工单")),V(C),i&&N.status==="rejected"&&(T.alarms.add(C),T.orders.add(C)),nt=Re.status==="fulfilled"?Re.value:[],ke=Re.status==="rejected"?I(Re.reason,"楼层文档"):"",se||(Y.some(Te=>Te.id===oe)?F&&ie&&(ue=!0,ce="canvas"):(oe=Y[1]?.id??Y[0]?.id??null,ue=!1));const he=()=>!y&&P===z,be={device:0,alarm:0,receipt:0,order:0},Fe=async Te=>{if(!he())return;const st=Te.type==="control.receipt.updated"?"receipt":Te.type==="alarm.changed"?"alarm":Te.type==="telemetry.updated"||Te.type==="device.connectivity"?"device":null;if(!st)return;const ut=Te.type==="control.receipt.updated"?We.get(Te.batchId):void 0;if(st==="receipt"&&(!ut||ut.complete))return;const et=ut?++ut.revision:++be[st],Mt=()=>he()&&(ut?ut.revision:be[st])===et;try{if(Te.type==="control.receipt.updated"){const gt=await t.getControlBatch(Te.batchId);Mt()&&ut&&gt.batchId===Te.batchId&&Jt(gt,ut)}else if(st==="device"){const gt=await t.getFloorDevices(C);if(!Mt())return;Y=ka(gt,C,a.scope),ge=C,T.devices.delete(C),se=null,i&&(Je||T.alarms.delete(C),Me||T.orders.delete(C)),V(C)}else{const gt=await t.listAlarms(C);if(!Mt())return;Oe=gt,V(C),Je=null,(!i||!se)&&T.alarms.delete(C)}}catch(gt){if(!Mt())return;st==="device"?(Y=[],ge="",ue=!1,i&&(ve=[],Ie=[],T.alarms.add(C),T.orders.add(C)),T.devices.add(C),se=I(gt,"该楼层设备")):st==="alarm"?(Oe=[],V(C),T.alarms.add(C),Je=I(gt,"该楼层告警")):ne=I(gt,"控制回执")}Mt()&&Kt()};at=t.subscribeFloorEvents(C,Fe,async()=>{if(!he())return;qe=!1;const[Te,st,ut]=[++be.device,++be.alarm,++be.order],et=[...We.keys()].map(Xn=>vt(Xn,P)),[Mt,gt,Wt]=await Promise.allSettled([t.getFloorDevices(C),t.listAlarms(C),t.listWorkOrders(C)]);he()&&(Te===be.device&&(Y=Mt.status==="fulfilled"?ka(Mt.value,C,a.scope):[],ge=Mt.status==="fulfilled"?C:"",se=Mt.status==="rejected"?I(Mt.reason,"该楼层设备"):null,se?T.devices.add(C):T.devices.delete(C)),st===be.alarm&&(Oe=gt.status==="fulfilled"?gt.value:[],Je=gt.status==="rejected"?I(gt.reason,"该楼层告警"):null),ut===be.order&&(R=Wt.status==="fulfilled"?Wt.value:[],Me=Wt.status==="rejected"?I(Wt.reason,"该楼层工单"):null),Je||i&&se?T.alarms.add(C):T.alarms.delete(C),Me||i&&se?T.orders.add(C):T.orders.delete(C),V(C),Kt(),await Promise.all(et))},()=>{he()&&(qe=!0,Kt())})}else{ue=!1;const C=Ke(w);if(C.length===0)Y=[],ve=[],Ie=[];else{const N=[],H=[],xe=[],Re=[];for(let he=0;he<C.length;he+=4){const be=await Promise.all(C.slice(he,he+4).map(async Fe=>{const[Te,st,ut]=await Promise.allSettled([t.getFloorDevices(Fe.id),t.listAlarms(Fe.id),t.listWorkOrders(Fe.id)]);return{fl:Fe,dRes:Te,aRes:st,wRes:ut}}));if(P!==z)return;for(const{fl:Fe,dRes:Te,aRes:st,wRes:ut}of be){const Mt=[o.buildings.find(Wt=>Wt.id===Fe.buildingId)?.name??"",Fe.name].filter(Boolean).join(" ")||Fe.id,gt=D(Fe.id,Te.status==="fulfilled"?Te.value:[],st.status==="fulfilled"?st.value:[],ut.status==="fulfilled"?ut.value:[]);i&&Te.status==="rejected"&&(T.alarms.add(Fe.id),T.orders.add(Fe.id)),Te.status==="fulfilled"?N.push(...ka(Te.value,Fe.id,a.scope)):(T.devices.add(Fe.id),Re.push(`${Mt} 设备：${I(Te.reason,"设备")}`)),st.status==="fulfilled"?H.push(...gt.alarms):(T.alarms.add(Fe.id),Re.push(`${Mt} 告警：${I(st.reason,"告警")}`)),ut.status==="fulfilled"?xe.push(...gt.orders):(T.orders.add(Fe.id),Re.push(`${Mt} 工单：${I(ut.reason,"工单")}`))}}if(P!==z)return;Y=N,ve=H,Ie=xe,X=Re}}Pe=!1,St()}function Ve(h){return h?o.zones.find(F=>F.id===h)?.name??h:"未分配逻辑区"}function pt(){const h=f.trim().toLowerCase();return Y.filter(F=>L!=="all"&&F.logicalZoneId!==L||S!=="all"&&F.category!==S?!1:h?F.name.toLowerCase().includes(h)||F.id.toLowerCase().includes(h)||Ve(F.logicalZoneId).toLowerCase().includes(h):!0)}async function vt(h,F){const P=We.get(h);if(!P||P.complete)return;const O=++P.revision,C=()=>!y&&F===z&&P.revision===O;try{const N=await t.getControlBatch(h);if(!C())return;if(N.batchId!==h)throw new Error("回执批次不匹配。");Jt(N,P)}catch(N){C()&&(ne=I(N,"控制回执"))}C()&&Kt()}function Jt(h,F){if(w.level!=="floor"||h.floorId!==w.floorId)throw new Error("回执范围不一致，请重新核对。");const P=new Set(h.receipts.map(O=>O.deviceId));if(P.size!==h.receipts.length||h.receipts.some(O=>!F.ids.has(O.deviceId)||O.command!==F.command||O.targetValue!==F.value))throw new Error("控制回执与下发对象不一致。");F.complete=P.size===F.ids.size&&h.receipts.every(O=>["verified_success","rejected","timeout","failed"].includes(O.status)),(!Q||(We.get(Q.batchId)?.sequence??0)<=F.sequence)&&(Q=h,F.sequence===Ge&&(ne=F.complete?"":"已提交，等待逐设备回执。"));for(const O of h.receipts)O.status!=="verified_success"||!Y.some(C=>C.id===O.deviceId)||(ze.get(O.deviceId)??0)>F.sequence||(ze.set(O.deviceId,F.sequence),O.command==="device.restore_auto"?B.delete(O.deviceId):B.add(O.deviceId))}async function Pt(h,F,P){if(y||we||w.level!=="floor"||ge!==w.floorId||!s||!h.length)return;const O=[...new Set(h)];if(O.map(xe=>Y.find(Re=>Re.floorId===ge&&Re.id===xe)).some(xe=>!xe||!Sa(xe,F))){ne="所选设备未全部开放此控制项。",Kt();return}const N=z,H={sequence:++Ge,ids:new Set(O),command:F,value:P,revision:0,complete:!1};we=!0,ne="正在提交设备控制…",Kt();try{const xe=await t.dispatchControlBatch({floorId:ge,idempotencyKey:crypto.randomUUID(),targets:O.map(Re=>({deviceId:Re,command:F,targetValue:P}))});if(y||N!==z)return;if(!xe.batchId)throw new Error("缺少控制批次号。");Jt(xe,H),We.set(xe.batchId,H),H.complete||vt(xe.batchId,N)}catch(xe){if(y||N!==z)return;ne=xe instanceof Error?`控制未确认：${xe.message}`:"控制未确认，请核对设备状态。"}finally{!y&&N===z&&(we=!1,Kt())}}function Kt(){if(ss(e,Kt))return;const h=document.activeElement,F=h?.dataset?.role,P=h&&"selectionStart"in h?h.selectionStart:null,O=h&&"selectionEnd"in h?h.selectionEnd:null,C=e.querySelector(".pacom-list")?.scrollTop??0;St();const N=e.querySelector(".pacom-list");if(N&&(N.scrollTop=C),F==="search"||F==="space-search"){const H=e.querySelector(`[data-role="${F}"]`);H&&(H.focus(),P!==null&&O!==null&&H.setSelectionRange(P,O))}}function qt(){const h=e.querySelector('[data-role="canvas-viewport"]');h&&(h.style.transform=`translate(${ae}px, ${Ue}px) scale(${M})`);const F=e.querySelector('[data-role="zoom-label"]');F&&(F.textContent=`${Math.round(M*100)}%`)}function Nt(h){if(h==="all")return{level:"all-projects"};const F=h.split(":");return F[0]==="project"&&F[1]?{level:"project",projectId:F[1]}:F[0]==="building"&&F[1]&&F[2]?{level:"building",projectId:F[1],buildingId:F[2]}:F[0]==="floor"&&F[1]&&F[2]&&F[3]?{level:"floor",projectId:F[1],buildingId:F[2],floorId:F[3]}:{level:"all-projects"}}function Qt(h,F){return`<div class="pacom-directory-empty"><span>${F?"没有匹配的":"暂无"}${h}</span>${F?'<button type="button" class="pacom-btn" data-clear-directory>清除搜索</button>':""}</div>`}function Ia(){const h=w;if(h.level==="all-projects"){const O=f.trim().toLowerCase(),C=o.projects.filter(N=>!O||N.name.toLowerCase().includes(O));return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">项目<span class="pacom-heading-count">（${C.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:6px; padding:8px;">
          ${C.map(N=>{const H=o.buildings.filter(xe=>xe.projectId===N.id).length;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left;" data-nav-scope="project:${Ee(N.id)}">
                  <div>
                    <div class="pacom-row-title">${Ee(N.name)}</div>
                    <div class="pacom-row-sub">${Ee(N.city??"")} ｜ ${H} 栋楼宇</div>
                  </div>
                  <span class="pacom-badge pacom-badge--accent">进入 →</span>
                </button>`}).join("")}
          ${C.length?"":Qt("项目",!!O)}
        </div>
      `}if(h.level==="project"){const O=f.trim().toLowerCase(),C=o.buildings.filter(N=>N.projectId===h.projectId&&(!O||N.name.toLowerCase().includes(O)));return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">楼宇<span class="pacom-heading-count">（${C.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:4px; padding:8px;">
          ${C.map(N=>{const H=new Set(de(N.id).map(Fe=>Fe.id)),xe=Y.filter(Fe=>H.has(Fe.floorId)),Re=xe.filter(Fe=>Fe.connectivity==="online").length,he=Ct(N.id),be=xe.length?Math.round(Re/xe.length*100):null;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left;" data-nav-scope="building:${Ee(N.projectId)}:${Ee(N.id)}">
                  <div style="display:flex; align-items:center; gap:8px; min-width:0;">
                    <span class="pacom-dot ${he?"pacom-dot--warning":Re>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <div>
                      <div class="pacom-row-title">${Ee(N.name)}</div>
                      <div class="pacom-row-sub">地上 ${N.aboveFloors} 层 ｜ ${N.areaSqm??"-"} m²</div>
                    </div>
                  </div>
                  <span class="pacom-badge ${be!==null?"pacom-badge--accent":"pacom-badge--neutral"}">${be!==null?`在线 ${be}%`:"暂无设备"}</span>
                </button>`}).join("")}
          ${C.length?"":Qt("楼宇",!!O)}
        </div>
      `}if(h.level==="building"){const O=f.trim().toLowerCase(),C=de(h.buildingId).filter(H=>!O||H.name.toLowerCase().includes(O)),N=o.buildings.find(H=>H.id===h.buildingId);return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">${Ee(N?.name??"楼宇")} 楼层导览<span class="pacom-heading-count">（${C.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:4px; padding:8px;">
          ${C.map(H=>{const xe=d(H.id),Re=ve.filter(he=>he.floorId===H.id&&he.status==="active").length;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left; ${xe?"":"opacity:0.6;"}" data-nav-scope="floor:${Ee(h.projectId)}:${Ee(h.buildingId)}:${Ee(H.id)}">
                  <div style="display:flex; align-items:center; gap:8px;">
                    <span class="pacom-dot ${Re>0?"pacom-dot--warning":H.plan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <div>
                      <div class="pacom-row-title">${Ee(N?.name??"")} ${Ee(H.name)}</div>
                      <div class="pacom-row-sub">${H.plan?"2D 平面控图就绪":"暂未上传平面图"}${Re>0?` ｜ ${Re} 告警`:""}</div>
                    </div>
                  </div>
                  <span class="pacom-badge ${xe&&H.plan?"pacom-badge--online":"pacom-badge--neutral"}">${xe?H.plan?"进入 →":"待部署":"未授权"}</span>
                </button>`}).join("")}
          ${C.length?"":Qt("楼层",!!O)}
        </div>
      `}if(b==="devices"){const O=pt(),C=Z(),N=Y.filter(H=>U.has(H.id)&&Sa(H,"lighting.power")).map(H=>H.id);return`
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
            <span style="font-size:12px; color:var(--pacom-text-secondary);">可见 ${O.length} 台${s&&N.length?` ｜ 已选 ${N.length}`:""}</span>
          </div>
          ${C.length>0&&!se?`<div class="pacom-zone-pills" role="group" aria-label="按功能区筛选">
                  <button type="button" class="pacom-zone-pill ${L==="all"?"is-active":""}" data-filter-zone="all">全部区域</button>
                  ${C.map(H=>`<button type="button" class="pacom-zone-pill ${L===H.id?"is-active":""}" data-filter-zone="${Ee(H.id)}">${Ee(H.name.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</button>`).join("")}
                </div>`:""}
        </div>
        <div class="pacom-list" style="padding:6px;">
          ${se?`<div class="pacom-alert-banner">${Ee(se)}</div>`:O.length===0?Qt("设备",!!f.trim()):O.map(H=>{const xe=H.id===oe&&ue,Re=U.has(H.id),he=ba(H.connectivity,!!H.hardwareBinding),be=H.connectivity!=="online"?he.label:H.category==="lighting"?`${H.telemetry.dimming?.value??"--"}%`:H.category==="hvac"?`${H.telemetry.setpoint?.value??"--"}°C`:H.category==="sensor"?`${H.telemetry.temp?.value??"--"}°C`:"在线";return`
                        <div class="pacom-row pacom-device-row ${xe?"is-selected":""}">
                          ${s&&Sa(H,"lighting.power")?`<input type="checkbox" name="devCheck-${Ee(H.id)}" data-check-device="${Ee(H.id)}" ${Re?"checked":""} aria-label="勾选 ${Ee(H.name)}" />`:""}
                          <button type="button" class="pacom-device-open" data-select-device="${Ee(H.id)}">
                            <span class="pacom-device-copy">
                              <span class="pacom-row-title">${Ee(H.name)}</span>
                              <span class="pacom-row-sub">${Ee(Ve(H.logicalZoneId).replace(/^(?:\d+F|B\d+|RF)\s*/i,""))} ｜ ${Ee(ll[H.category])}</span>
                            </span>
                            <span class="pacom-badge ${he.cls}">
                              <span class="pacom-dot ${he.dot}"></span>${Ee(be)}
                            </span>
                          </button>
                        </div>`}).join("")}
        </div>
        ${s&&N.length>0?`
            <div class="pacom-batch-bar" style="padding:8px 12px;">
              <span style="font-size:12px;">已选 <strong>${N.length} 台</strong></span>
              <div style="display:flex; gap:6px;">
                <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-batch-cmd="lighting.power" data-batch-val="true">批量开启</button>
                <button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-batch-cmd="lighting.power" data-batch-val="false">批量关闭</button>
              </div>
            </div>`:""}
      `}const F=f.trim().toLowerCase();if(b==="zones"){const O=Z().filter(N=>N.name.toLowerCase().includes(F)),C={"zone-e7f-lab-east":{temp:"23.2°C",occ:"有人 74%"},"zone-e7f-office-west":{temp:"24.1°C",occ:"有人 52%"},"zone-e7f-meeting-702":{temp:"22.8°C",occ:"会议中"},"zone-e7f-corridor":{temp:"23.9°C",occ:"通行区"}};return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">功能区快控<span class="pacom-heading-count">（${O.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:8px; padding:10px;">
          ${O.map(N=>{const H=Y.filter(Fe=>Fe.logicalZoneId===N.id),xe=H.filter(Fe=>Fe.connectivity==="online").length,Re=H.filter(Fe=>Fe.category==="lighting"||Fe.category==="hvac").length,he=L===N.id,be=C[N.id]??{temp:"23.4°C",occ:"正常"};return`
                <div class="pacom-control-box" style="background:var(--pacom-surface-card); cursor:pointer; ${he?"box-shadow:0 0 0 1.5px var(--pacom-accent-solid);":""}" data-filter-zone="${Ee(he?"all":N.id)}">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                    <strong role="heading" aria-level="3" style="font-size:13px;">${Ee(N.name.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</strong>
                    <span class="pacom-badge pacom-badge--online">在线 ${xe}/${H.length}</span>
                  </div>
                  <div class="pacom-row-sub">实时 ${be.temp} ｜ ${be.occ}</div>
                  ${Re>0?`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-zone-power="${Ee(N.id)}" data-zone-val="true" ${s?"":"disabled"}>区域全开</button>
                        <button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-zone-power="${Ee(N.id)}" data-zone-val="false" ${s?"":"disabled"}>区域全关</button>
                      </div>`:'<div class="pacom-row-sub">弱电 / 网关基础区</div>'}
                </div>`}).join("")}
          ${O.length?"":Qt("功能区",!!F)}
        </div>
      `}const P=ve.filter(O=>(O.title+" "+O.message).toLowerCase().includes(F));return`
      <div class="pacom-hud-sheet-head">
        <strong role="heading" aria-level="2" style="font-size:13px;">本层告警<span class="pacom-heading-count">（${P.length}）</span></strong>
        <div style="display:flex; align-items:center; gap:4px;">
          <button type="button" class="pacom-btn pacom-btn--ghost" style="height:24px; padding:0 8px; font-size:12px;" data-go-alarms="1">告警工单 →</button>
        </div>
      </div>
      <div class="pacom-list" style="gap:8px; padding:10px;">
        ${Je?`<div class="pacom-alert-banner">${Ee(Je)}</div>`:P.length===0?Qt("告警",!!F):P.map(O=>`
                  <div class="pacom-control-box" style="background:var(--pacom-surface-card);">
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
                      <strong role="heading" aria-level="3" style="font-size:13px;">${Ee(O.title)}</strong>
                      <span class="pacom-badge ${O.status==="active"?"pacom-badge--warning":"pacom-badge--online"}">${O.status==="active"?"待处理":"已确认"}</span>
                    </div>
                    <div class="pacom-row-sub">${Ee(O.message)}</div>
                    <div style="display:flex; gap:6px; flex-wrap:wrap;">
                      <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-locate-device="${Ee(O.deviceId)}">定位设备</button>
                      ${O.status==="active"?`<button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-ack-alarm="${Ee(O.id)}" ${r?"":'disabled title="当前角色无告警处理权限"'}>快速确认</button>`:""}
                    </div>
                  </div>`).join("")}
      </div>
    `}function qa(h){const F=w,P=Z().length,O=F.level==="floor"?{devices:"搜索设备或区域…",zones:"搜索功能区…",alarms:"搜索告警…"}[b]:F.level==="building"?"搜索楼层…":F.level==="project"?"搜索楼宇…":"搜索项目…",C=F.level==="floor"?`<div class="pacom-home-list-tabs pacom-tabs" role="group" aria-label="楼层列表内容">
          ${[["devices","设备",ye("devices",Y.length)],["zones","区域",P],["alarms","告警",ye("alarms",h)]].map(([N,H,xe])=>`<button type="button" class="pacom-tab" aria-pressed="${b===N}" data-hud-tab="${N}">${H} ${xe}</button>`).join("")}
        </div>`:(F.level==="project"||F.level==="building")&&h>0?`<button type="button" class="pacom-hud-pill pacom-hud-pill--alert" data-go-alarms>告警 ${ye("alarms",h)}</button>`:"";return`
      <aside class="pacom-home-directory" id="home-directory" aria-label="空间列表">
        <div class="pacom-home-search">
          <label class="pacom-home-search-field">
            ${Ae("search",16)}
            <input class="pacom-input" name="spatialSearch" data-role="search" placeholder="${O}" value="${Ee(f)}" aria-label="${O}" />
          </label>
          ${C}
        </div>
        <div class="pacom-home-directory-body" data-role="hud-sheet">${Ia()}</div>
      </aside>
    `}function Dt(h){if(p||w.level!=="building"&&w.level!=="floor")return"";const F=w.buildingId,P=w.projectId,O=de(F);return!c&&O.length<=1?"":`
      <nav class="pacom-elevation-scrubber" aria-label="建筑标高楼层切换" data-role="elevation-scrubber">
        ${c?`<button type="button" class="pacom-elev-item ${w.level==="building"?"is-active":""}" data-nav-scope="building:${Ee(P)}:${Ee(F)}" title="查看整栋视图">
                <span>栋</span>
                <span class="pacom-elev-tick"></span>
              </button>`:""}
        ${O.map(C=>{const N=d(C.id),H=w.level==="floor"&&w.floorId===C.id,xe=ve.filter(he=>he.floorId===C.id&&he.status==="active").length,Re=xe>0;return`
              <button type="button" class="pacom-elev-item ${H?"is-active":""} ${N?"":"is-locked"}"
                data-nav-scope="floor:${Ee(P)}:${Ee(F)}:${Ee(C.id)}"
                title="${Ee(C.name)}${N?Re?` ｜ ${xe} 条告警`:"":"（无权限）"}">
                ${Re?'<span class="pacom-elev-dot" aria-hidden="true"></span>':""}
                <span>${Ee(C.name)}</span>
                <span class="pacom-elev-tick"></span>
              </button>`}).join("")}
      </nav>
    `}function Ut(h,F){const P=w;if(P.level==="floor")return se?"":`
        <div class="pacom-canvas-dock" role="toolbar" aria-label="平面图图层与缩放控制">
          <div class="pacom-dock-modes" role="group" aria-label="楼层图层">
            <button type="button" class="pacom-dock-btn" aria-pressed="${_==="devices"}" data-canvas-layer="devices">设备点位</button>
            <button type="button" class="pacom-dock-btn" aria-pressed="${_==="temp"}" data-canvas-layer="temp">温度热力</button>
            <button type="button" class="pacom-dock-btn" aria-pressed="${_==="occupancy"}" data-canvas-layer="occupancy">占用状态</button>
          </div>
          <span class="pacom-dock-sep" aria-hidden="true"></span>
          <button type="button" class="pacom-dock-icon" data-zoom="out" title="缩小" aria-label="缩小">${Ae("minus",14)}</button>
          <button type="button" class="pacom-dock-btn" style="padding:0 8px; font-variant-numeric:tabular-nums;" data-zoom="reset" data-role="zoom-label" title="点击复位 100%">${Math.round(M*100)}%</button>
          <button type="button" class="pacom-dock-icon" data-zoom="in" title="放大" aria-label="放大">${Ae("plus",14)}</button>
        </div>
      `;const O=Y.length>0?Math.round(h/Y.length*100):null,C=q?P.level==="building"?"418 kWh":"1,248 kWh":"暂无数据",N=q?"96.2%":"暂无数据",H=q?String(Math.round(96.2*.45+93.6*.35+(O??100)*.2)):O!==null?`${O}%`:"暂无数据",xe=q?"健康":"在线率",Re=P.level==="building"?Be(P.buildingId):null;return`
      <div class="pacom-canvas-dock" role="region" aria-label="空间运行态势">
        <button type="button" class="pacom-dock-metric" data-go-analysis="health">
          <span class="pacom-dot ${O!==null&&O>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
          <span>${xe} <strong>${H}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-analysis="environment">
          <span>舒适度 <strong>${N}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-analysis="energy">
          <span>今日能耗 <strong>${C}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-alarms="1">
          <span class="pacom-dot ${F>0||T.alarms.size?"pacom-dot--warning":"pacom-dot--online"}"></span>
          <span>告警 <strong>${ye("alarms",F)}</strong></span>
        </button>
        ${P.level==="building"&&Re?`<span class="pacom-dock-sep" aria-hidden="true"></span>
               <button type="button" class="pacom-dock-btn" aria-pressed="true" data-nav-scope="floor:${Ee(P.projectId)}:${Ee(P.buildingId)}:${Ee(Re.id)}">进入 ${Ee(Re.name)} 平面图 →</button>`:""}
      </div>
    `}function Aa(h,F){const P=w;if(P.level==="all-projects")return`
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
            ${o.projects.map((H,xe)=>{const Re=new Set(o.buildings.filter(et=>et.projectId===H.id).map(et=>et.id)),he=new Set(o.floors.filter(et=>Re.has(et.buildingId)).map(et=>et.id)),be=Y.filter(et=>he.has(et.floorId)),Fe=be.filter(et=>et.connectivity==="online").length,Te=ve.filter(et=>he.has(et.floorId)&&et.status==="active").length,st=[...he].some(et=>T.devices.has(et))?"设备数据不完整":be.length>0?`在线 ${Math.round(Fe/be.length*100)}%${Te>0?` ｜ 告警 ${Te}`:""}`:"暂无设备",ut=ee(xe,o.projects.length);return`
                <button type="button" class="pacom-pin ${xe===0?"is-selected":""}" style="left:${ut.left}%; top:${ut.top}%; padding:0 12px; height:32px; font-size:12px;" data-nav-scope="project:${Ee(H.id)}">
                  <span class="pacom-dot ${Te>0||[...he].some(et=>T.alarms.has(et)||T.devices.has(et))?"pacom-dot--warning":Fe>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                  <span>${Ee(H.name)} ｜ ${st}</span>
                </button>`}).join("")}
          </div>
        </div>
      `;if(P.level==="project"){const H=o.projects.find(he=>he.id===P.projectId)??o.projects[0],xe=o.buildings.filter(he=>!H||he.projectId===H.id),Re=xe.map((he,be)=>{const Fe=new Set(de(he.id).map(gt=>gt.id)),Te=Y.filter(gt=>Fe.has(gt.floorId)),st=Te.filter(gt=>gt.connectivity==="online").length,ut=ve.filter(gt=>Fe.has(gt.floorId)&&gt.status==="active").length,et=[...Fe].some(gt=>T.devices.has(gt))?"设备数据不完整":Te.length>0?`在线 ${Math.round(st/Te.length*100)}%${ut>0?` ｜ 告警 ${ut}`:""}`:"暂无设备",Mt=ee(be,xe.length);return`
            <button type="button" class="pacom-pin ${be===0?"is-selected":""}" style="left:${Mt.left}%; top:${Mt.top}%; height:30px; padding:0 11px;" data-nav-scope="building:${Ee(he.projectId)}:${Ee(he.id)}">
              <span class="pacom-dot ${ut>0||[...Fe].some(gt=>T.alarms.has(gt)||T.devices.has(gt))?"pacom-dot--warning":st>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
              <span>${Ee(he.name)} ｜ ${et}</span>
            </button>`}).join("");return H?.imageUrl?`
        <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 24px 72px; cursor:default;">
          <div style="position:relative; width:min(940px, 92%); border-radius:16px; overflow:hidden; box-shadow:0 14px 36px color-mix(in oklch, var(--pacom-brand) 12%, transparent); background:var(--pacom-surface-card);">
            <img src="${Ee(H.imageUrl)}" alt="${Ee(H.name)}俯瞰" style="width:100%; max-height:72vh; object-fit:cover; display:block;" />
            ${Re}
          </div>
        </div>
      `:`
          <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 24px 72px; cursor:default;">
            <div class="dep-empty-card" style="max-width:560px; width:100%; background:var(--pacom-surface-card);">
              <div class="dep-empty-icon">${Ae("building-2",20)}</div>
              <strong role="heading" aria-level="2" style="font-size:16px; color:var(--pacom-text-primary);">${Ee(H?.name??"当前项目")}</strong>
              <span class="pacom-row-sub">暂未上传园区俯瞰图，可直接选择下方楼宇进入实时空间视图。</span>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:6px;">
                ${xe.map(he=>`<button type="button" class="pacom-btn" data-nav-scope="building:${Ee(he.projectId)}:${Ee(he.id)}">${Ee(he.name)} →</button>`).join("")}
              </div>
            </div>
          </div>
        `}if(P.level==="building"){const H=o.buildings.find(Te=>Te.id===P.buildingId),xe=Be(P.buildingId),Re=de(P.buildingId);if(!H?.imageUrl)return`
          <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 68px 72px 24px; cursor:default;">
            <div class="dep-empty-card" style="max-width:520px; width:100%; background:var(--pacom-surface-card);">
              <div class="dep-empty-icon">${Ae("layers",20)}</div>
              <strong role="heading" aria-level="2" style="font-size:16px; color:var(--pacom-text-primary);">${Ee(H?.name??"当前楼宇")}</strong>
              <span class="pacom-row-sub">暂未上传楼宇外观图，请通过右侧标高尺或下方入口切换楼层。</span>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:6px;">
                ${Re.slice(0,6).map(Te=>`<button type="button" class="pacom-btn" data-nav-scope="floor:${Ee(P.projectId)}:${Ee(P.buildingId)}:${Ee(Te.id)}">${Ee(Te.name)}</button>`).join("")}
              </div>
            </div>
          </div>
        `;const he=xe?Y.filter(Te=>Te.floorId===xe.id):[],be=he.filter(Te=>Te.connectivity==="online").length,Fe=xe&&T.devices.has(xe.id)?"设备数据不完整":he.length>0?`在线 ${be}/${he.length}`:"暂无设备";return`
        <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 68px 72px 24px; cursor:default;">
          <div style="position:relative; display:inline-block;">
            <img class="pacom-plan-img" src="${Ee(H.imageUrl)}" alt="${Ee(H.name)} 整栋实景图" style="max-height:74vh;" />
            ${xe?`<button type="button" class="pacom-pin is-selected" style="left:52%; top:38%; height:30px; padding:0 11px;" data-nav-scope="floor:${Ee(P.projectId)}:${Ee(P.buildingId)}:${Ee(xe.id)}">
                    <span class="pacom-dot ${Bt(xe.id)||T.devices.has(xe.id)||T.alarms.has(xe.id)?"pacom-dot--warning":be>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <span>${Ee(H.name)} ${Ee(xe.name)} ｜ ${Fe}</span>
                  </button>`:""}
          </div>
        </div>
      `}const O=o.floors.find(H=>H.id===P.floorId),C=o.buildings.find(H=>H.id===P.buildingId),N=Z();return`
      <div class="pacom-canvas-stage" data-role="canvas-stage">
        ${se?`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                <div class="pacom-alert-banner">${Ee(se)}（已严格保留当前楼层上下文，不静默跳转到其他楼层）</div>
              </div>`:O?.plan?.imageUrl?`<div class="pacom-canvas-viewport" data-role="canvas-viewport" style="transform: translate(${ae}px, ${Ue}px) scale(${M});">
                <div class="pacom-plan-wrap">
                  <img class="pacom-plan-img" src="${Ee(O.plan.imageUrl)}" alt="${Ee(C?.name??"楼宇")} ${Ee(O.name)} 平面图" />
                  ${ni(O,N,{selectedId:L,action:"filter-zone",detail:H=>{if(_==="devices")return"";const xe=Y.filter(he=>he.floorId===O.id&&he.logicalZoneId===H.id).map(he=>he.telemetry[_]).filter(he=>he&&!he.stale);if(_==="temp"){const he=xe.flatMap(be=>typeof be.value=="number"&&be.unit==="°C"?[be.value]:[]);return he.length?`${(he.reduce((be,Fe)=>be+Fe,0)/he.length).toFixed(1)} °C`:"暂无温度数据"}const Re=xe.flatMap(he=>typeof he.value=="boolean"?[he.value]:[]);return Re.length?Re.some(Boolean)?"有人":"无人":"暂无占用数据"}})}
                  ${Y.filter(H=>H.planPoint).map(H=>{const xe=ve.some(Te=>Te.deviceId===H.id&&Te.status==="active"),Re=b==="alarms",he=L!=="all"&&H.logicalZoneId!==L||Re&&!xe,be=Re&&xe?"background:var(--pacom-status-critical);":"",Fe=H.planPoint.y*100;return`
                        <button type="button" class="pacom-pin ${H.id===oe&&ue?"is-selected":""} ${H.connectivity==="offline"?"pacom-pin--offline":""} ${he?"pacom-pin--dimmed":""}"
                          style="left:${(H.planPoint.x*100).toFixed(2)}%; top:${Fe.toFixed(2)}%; ${be}"
                          data-pin-device="${Ee(H.id)}" title="${Ee(H.name)}">
                          <span class="pacom-dot ${xe?"pacom-dot--critical":ba(H.connectivity,!!H.hardwareBinding).dot}"></span>
                          <span>${Ee(il(H))}</span>
                        </button>`}).join("")}
                </div>
              </div>`:`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                  <div class="dep-empty-card" style="max-width:440px;">
                    <div class="dep-empty-icon">${Ae("layers",20)}</div>
                    <strong role="heading" aria-level="2" style="font-size:16px; line-height:24px; color:var(--pacom-text-primary);">${Ee(C?.name??"")} ${Ee(O?.name??"当前楼层")} 暂未上传 2D 平面底图</strong>
                    <span class="pacom-row-sub">完成底图上传与设备标记后，即可在此实时查看点位与控制设备。</span>
                    ${a.scope.visibleModules.includes("deployment")?`<a class="pacom-btn pacom-btn--primary" style="text-decoration:none;" href="#deployment?sec=floors&floor=${encodeURIComponent(O?.id??"")}">前往系统部署上传底图 →</a>`:""}
                  </div>
                </div>`}
      </div>
    `}function Na(){if(w.level!=="floor"||!ue)return"";const h=Y.find(et=>et.id===oe);if(!h)return"";const F=h.category==="lighting",P=h.category==="hvac",O=ns(h,"dimming"),C=typeof O=="number"?O:50,N=ns(h,"setpoint"),H=typeof N=="number"?N:24,xe=B.has(h.id),Re=ve.filter(et=>et.deviceId===h.id&&et.status==="active"),he=Ie.filter(et=>et.deviceId===h.id&&et.status!=="closed"),be=h.hardwareBinding?.gatewayId,Fe=be?Y.find(et=>et.id===be)?.name??`已绑定网关（${be}，详情不可见）`:"未绑定上游网关",Te=nt,st=ba(h.connectivity,!!h.hardwareBinding),ut=q?F?[{label:"当前开关",value:C>0?"开启":"关闭"},{label:"当前亮度",value:`${C}%`},{label:"实时功率",value:C>0?`${Math.round(C*1.4)} W`:"0 W"},{label:"运行模式",value:xe?"人工覆盖":"自动策略"}]:P?[{label:"室内温度",value:`${h.telemetry.temp?.value??"23.8"}°C`},{label:"设定温度",value:`${H.toFixed(1)}°C`},{label:"运行工况",value:h.connectivity==="online"?"制冷运行":"通信离线"},{label:"控制模式",value:xe?"人工覆盖":"自动策略"}]:h.category==="sensor"?[{label:"实时温度",value:`${h.telemetry.temp?.value??"23.4"}°C`},{label:"相对湿度",value:`${h.telemetry.humidity?.value??"52"}%`},{label:"CO₂ 浓度",value:`${h.telemetry.co2?.value??"485"} ppm`},{label:"采集状态",value:h.connectivity==="online"?"正常上报":"断流异常"}]:[{label:"通信状态",value:h.connectivity==="online"?"已连通":"离线"},{label:"通信协议",value:h.hardwareBinding?.protocol.toUpperCase()??"BACNET"},{label:"网络地址",value:h.hardwareBinding?.networkAddress??"-"},{label:"心跳延迟",value:h.connectivity==="online"?"18 ms":"--"}]:Object.values(h.telemetry).map(et=>({label:et.label||et.key,value:ns(h,et.key)===null?"暂无数据":`${et.value}${et.unit??""}`}));return`
      <aside class="pacom-drawer" aria-label="设备详情与控制">
        <div class="pacom-drawer-head">
          <div style="min-width:0;">
            <h2 class="pacom-drawer-title">${Ee(h.name)}</h2>
            <div class="pacom-row-sub">${Ee(Ve(h.logicalZoneId))} ｜ ${Ee(ll[h.category])}</div>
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
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${me==="control"}" data-drawer-tab="control">控制与工况</button>
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${me==="trend"}" data-drawer-tab="trend">趋势与告警${Re.length>0?` (${Re.length})`:""}</button>
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${me==="profile"}" data-drawer-tab="profile">档案与图纸</button>
        </div>

        ${me==="control"?`
            <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:6px;">
              ${ut.length?"":'<p class="pacom-row-sub">暂无遥测数据</p>'}
              ${ut.map(et=>`
                  <div class="pacom-control-box" style="padding:8px 10px; gap:2px;">
                    <span class="pacom-row-sub">${Ee(et.label)}</span>
                    <strong style="font-size:13px; font-weight:500;">${Ee(et.value)}</strong>
                  </div>`).join("")}
            </div>

            ${P&&q?`
                <div class="pacom-schematic-strip" aria-label="暖通工况简图">
                  <div style="display:flex; justify-content:space-between; align-items:center; font-size:12px;">
                    <span role="heading" aria-level="3" style="color:var(--pacom-text-primary);">实时气流工况示意</span>
                    <span class="pacom-row-sub">${h.connectivity==="online"?"制冷运转":"通信离线"}</span>
                  </div>
                  <svg viewBox="0 0 300 44" style="width:100%; height:44px; display:block;">
                    <line x1="10" y1="22" x2="290" y2="22" stroke="var(--pacom-stroke-light)" stroke-width="2" stroke-dasharray="4 3" />
                    <rect x="12" y="10" width="46" height="24" rx="6" fill="var(--pacom-surface-card)" stroke="var(--pacom-stroke-light)" />
                    <text x="35" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-secondary)">回风 ${Ee(h.telemetry.temp?.value??"23.8")}°</text>
                    <rect x="80" y="8" width="54" height="28" rx="6" fill="${h.connectivity==="online"?"var(--pacom-surface-primary)":"var(--pacom-surface-recessed)"}" stroke="${h.connectivity==="online"?"var(--pacom-status-online)":"var(--pacom-stroke-light)"}" />
                    <text x="107" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">${h.connectivity==="online"?"冷盘管 开":"盘管 离线"}</text>
                    <circle cx="172" cy="22" r="13" fill="var(--pacom-surface-card)" stroke="${h.connectivity==="online"?"var(--pacom-accent-solid)":"var(--pacom-stroke-light)"}" stroke-width="1.5" />
                    <text x="172" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">风机</text>
                    <rect x="208" y="10" width="78" height="24" rx="6" fill="var(--pacom-surface-card)" stroke="var(--pacom-accent-solid)" />
                    <text x="247" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">送风 ${H.toFixed(1)}°C</text>
                  </svg>
                </div>`:""}

            ${F||P?`
                <div class="pacom-control-box">
                  <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span role="heading" aria-level="3" style="font-size:13px;">实时控制（网关逐设备回读）</span>
                    ${xe&&s?`<button type="button" class="pacom-btn pacom-btn--ghost" style="height:24px; padding:0 8px; font-size:12px;" data-release-override="${Ee(h.id)}">恢复自动策略</button>`:s?"":'<span class="pacom-badge pacom-badge--neutral">只读</span>'}
                  </div>
                  ${h.connectivity==="offline"?'<div class="pacom-row-sub" style="color:var(--pacom-status-warning);">当前设备离线，下发后将返回网关回读超时回执。</div>':""}
                  ${F?`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" data-ctrl-cmd="lighting.power" data-ctrl-val="true" ${s&&Sa(h,"lighting.power")&&!we?"":"disabled"}>开灯</button>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="lighting.power" data-ctrl-val="false" ${s&&Sa(h,"lighting.power")&&!we?"":"disabled"}>关灯</button>
                      </div>
                      <label style="font-size:12px; display:flex; flex-direction:column; gap:4px;">
                        亮度目标：<strong>${O===null&&!q?"待选择":`${C}%`}</strong>
                        <input type="range" name="ctrlDimming" min="0" max="100" step="10" value="${C}" data-ctrl-slider="lighting.dimming" ${s&&Sa(h,"lighting.dimming")&&!we?"":"disabled"} />
                      </label>`:`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.power" data-ctrl-val="true" ${s&&Sa(h,"hvac.power")&&!we?"":"disabled"}>开机</button>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.power" data-ctrl-val="false" ${s&&Sa(h,"hvac.power")&&!we?"":"disabled"}>关机</button>
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <span style="font-size:12px;">设定温度：</span>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.setpoint" data-ctrl-val="${H-.5}" ${s&&Sa(h,"hvac.setpoint")&&typeof N=="number"&&!we?"":"disabled"}>-0.5°C</button>
                        <strong>${H.toFixed(1)}°C</strong>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.setpoint" data-ctrl-val="${H+.5}" ${s&&Sa(h,"hvac.setpoint")&&typeof N=="number"&&!we?"":"disabled"}>+0.5°C</button>
                      </div>`}
                </div>`:""}

            ${Q?`
                <div class="pacom-control-box">
                  <div style="font-size:12px; font-weight:500;">最近批次：<code>${Ee(Q.batchId)}</code></div>
                  <div class="pacom-receipt-list">
                    ${Q.receipts.map(et=>{const Mt=md[et.status]??{text:et.status,badge:"pacom-badge--neutral"};return`
                          <div class="pacom-receipt-item">
                            <div>
                              <div><strong>${Ee(et.deviceId)}</strong> ｜ ${Ee(et.command)} → ${Ee(et.targetValue)}</div>
                              ${et.errorMessage?`<div style="color:var(--pacom-status-critical);">${Ee(et.errorMessage)}</div>`:""}
                            </div>
                            <span class="pacom-badge ${Mt.badge}">${Mt.text}</span>
                          </div>`}).join("")}
                  </div>
                </div>`:""}`:me==="trend"?`
              <div class="pacom-control-box" style="padding:10px 12px; gap:6px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span class="pacom-row-sub">近 24 小时趋势（${F?"亮度 %":P?"温度 °C":h.category==="sensor"?"室内温度 °C":"链路延迟 ms"}）</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost" style="height:22px; padding:0 6px; font-size:12px;" data-go-timeseries="${Ee(h.id)}">查看完整时序 →</button>
                </div>
                ${q?`<svg viewBox="0 0 280 48" style="width:100%; height:48px; display:block;">
                  <line x1="0" y1="24" x2="280" y2="24" stroke="var(--pacom-stroke-light)" stroke-dasharray="3 3" />
                  <polyline fill="none" stroke="${h.connectivity==="online"?"var(--pacom-accent-solid)":"var(--pacom-status-offline)"}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="${F?"0,38 40,38 80,16 120,12 160,14 200,20 240,14 280,16":P?"0,28 40,30 80,25 120,20 160,18 200,22 240,24 280,20":"0,24 40,25 80,23 120,21 160,20 200,22 240,21 280,22"}" />
                </svg>`:'<span class="pacom-row-sub">暂无已接入的历史趋势</span>'}
              </div>

              <div class="pacom-control-box" style="gap:6px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span role="heading" aria-level="3" style="font-size:12px;">本机活跃告警与未结工单</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost" style="height:22px; padding:0 6px; font-size:12px;" data-go-alarms="1">告警工单 →</button>
                </div>
                ${Re.length===0&&he.length===0?`<div class="pacom-row-sub">${Je||Me?"告警或工单读取不完整":"当前设备没有未处理告警或未结工单。"}</div>`:`${Re.map(et=>`
                          <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-alarm-id="${Ee(et.id)}">
                            <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${Ee(et.title)}</span>
                            <span class="pacom-badge pacom-badge--warning">去诊断 →</span>
                          </button>`).join("")}${he.map(et=>`
                          <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-wo-id="${Ee(et.id)}">
                            <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${Ee(et.title)}</span>
                            <span class="pacom-badge pacom-badge--accent">查看工单 →</span>
                          </button>`).join("")}`}
              </div>`:`
              <div class="pacom-control-box" style="gap:6px;">
                <span role="heading" aria-level="3" style="font-size:12px;">上下游拓扑关系（Twin Relationships）</span>
                <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap; font-size:12px;">
                  <span class="pacom-badge pacom-badge--neutral">${Ee(Fe)}</span>
                  <span class="pacom-row-sub">→</span>
                  <span class="pacom-badge pacom-badge--accent">${Ee(il(h))}</span>
                  <span class="pacom-row-sub">→</span>
                  <span class="pacom-badge pacom-badge--online">${Ee(Ve(h.logicalZoneId).replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</span>
                </div>
              </div>

              <div class="pacom-control-box" style="gap:6px;">
                <span role="heading" aria-level="3" style="font-size:12px;">关联竣工图纸与设备手册</span>
                ${Le?`<div class="pacom-info-banner">${Ee(Le)}</div>`:""}
                ${Te.length===0?`<div class="pacom-row-sub">${ke?Ee(ke):"当前楼层尚未上传竣工图纸或设备手册。"}</div>`:Te.map(et=>`
                          <div class="pacom-receipt-item">
                            <span style="font-size:12px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${Ee(et.name)}">${Ee(et.name)}</span>
                            <button type="button" class="pacom-btn" style="height:24px; padding:0 8px; font-size:11px;" data-drawer-doc-id="${Ee(et.id)}">查阅</button>
                          </div>`).join("")}
              </div>

              <details class="pacom-tech-details" open>
                <summary><span>技术标识与硬件绑定</span>${Ae("chevron-down",12)}</summary>
                <div class="pacom-kv-grid">
                  <span class="pacom-kv-label">设备编号</span><span><code>${Ee(h.id)}</code> ｜ v${h.version}</span>
                  <span class="pacom-kv-label">图上点位</span><span>${h.planPoint?`x=${h.planPoint.x.toFixed(2)}, y=${h.planPoint.y.toFixed(2)} (图 v${h.planPoint.planVersion})`:"未标记"}</span>
                  <span class="pacom-kv-label">物理安装</span><span>${h.physicalInstalled?"现场已确认":"待现场复核"}</span>
                  <span class="pacom-kv-label">硬件绑定</span><span>${h.hardwareBinding?`${h.hardwareBinding.protocol.toUpperCase()} ｜ ${h.hardwareBinding.networkAddress}`:"未绑定"}</span>
                </div>
              </details>`}
      </aside>
    `}function la(h,F){const P=re==="week",O=Y.flatMap(N=>{const H=N.telemetry.temp;return N.connectivity==="online"&&H&&!H.stale&&(!H.unit||["°C","℃","C"].includes(H.unit))&&typeof H.value=="number"&&Number.isFinite(H.value)?[H.value]:[]}),C=O.length?`${Number((O.reduce((N,H)=>N+H,0)/O.length).toFixed(1))}°C`:"暂无数据";return{isWeek:P,periodTitle:P?"本周运行汇总简报":"今日值班晨报",filename:P?"pacom-weekly-briefing.txt":"pacom-daily-briefing.txt",weatherLine:q?"广州 26°C 多云 ｜ 湿度 64% ｜ 舒适度达标 96.2%":"室外气象：暂无数据 ｜ 舒适度：暂无数据",energyLabel:P?"本周累计节能":"昨日能耗偏差",energyValue:q?P?"-7.1%（省 ¥342）":"-6.4%（省 ¥48）":"暂无数据",tempDisplay:C,onlineDisplay:ye("devices",`${h}/${Y.length}`),alarmDisplay:ye("alarms",F),offlineCount:ye("devices",Y.filter(N=>N.connectivity==="offline").length),overrideCount:Y.filter(N=>B.has(N.id)).length,openWorkOrderCount:ye("orders",Ie.filter(N=>N.status!=="closed").length)}}function ln(h,F){if(!G)return"";const P=la(h,F),O=ve.filter(C=>C.status==="active").slice(0,2);return`
      <div class="pacom-briefing-pop" style="width:420px; top:48px; right:20px;" role="dialog" aria-label="运行简报" data-role="briefing-pop">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
          <div>
            <strong role="heading" aria-level="2" style="font-size:14px;">${Ee(Qe(w))} ${P.periodTitle}</strong>
            <div class="pacom-row-sub">${Ee(P.weatherLine)}</div>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <div class="pacom-tabs" role="group" aria-label="值班简报期间">
              <button type="button" class="pacom-tab" style="height:24px; padding:0 8px; font-size:12px;" aria-pressed="${!P.isWeek}" data-briefing-period="today">今日值班</button>
              <button type="button" class="pacom-tab" style="height:24px; padding:0 8px; font-size:12px;" aria-pressed="${P.isWeek}" data-briefing-period="week">本周汇总</button>
            </div>
            <button type="button" class="pacom-drawer-close" data-toggle-briefing="1" aria-label="关闭简报">${Ae("x",16)}</button>
          </div>
        </div>
        <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:6px;">
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">${P.energyLabel}</span><strong style="color:${q?"var(--pacom-status-online)":"var(--pacom-text-secondary)"};">${Ee(P.energyValue)}</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">当前测点均温 / 在线设备</span><strong>${Ee(P.tempDisplay)} ｜ ${P.onlineDisplay}</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">待处理告警 / 离线</span><strong style="color:var(--pacom-status-warning);">${P.alarmDisplay} 告警 ｜ ${P.offlineCount} 离线</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">本次确认覆盖 / 未结工单</span><strong>${P.overrideCount} 覆盖 ｜ ${P.openWorkOrderCount} 工单</strong></div>
        </div>
        ${O.length>0?`<div style="display:flex; flex-direction:column; gap:5px;">
                <span class="pacom-row-sub" role="heading" aria-level="3">优先关注事项（点击直达）</span>
                ${O.map(C=>`
                    <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-alarm-id="${Ee(C.id)}">
                      <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${Ee(C.title)}</span>
                      <span class="pacom-badge pacom-badge--warning">去处置 →</span>
                    </button>`).join("")}
              </div>`:""}
        <div style="display:flex; justify-content:space-between; gap:8px;">
          <button type="button" class="pacom-btn" data-export-briefing="1">导出简报 (.txt)</button>
          <button type="button" class="pacom-btn pacom-btn--primary" data-go-alarms="1">进入告警工单 →</button>
        </div>
      </div>
    `}function St(){if(ss(e,St)||g&&$.deferWhileComposing(St))return;if(k.disconnect(),Pe){La(e,"home",{scrollContext:[w],body:`<div class="pacom-workspace-tools">${$.render({placement:"content",tree:o,session:a,scope:w,isOpen:g})}</div><p class="pacom-empty" role="status">正在读取当前空间…</p>`}),zt();return}if(o.projects.length===0){const N=a.scope.canEditDeployment&&a.scope.visibleModules.includes("deployment");La(e,"home",{scrollContext:[w],body:sn(N,!!t.createProject,"layers","home")}),e.querySelector("[data-go-create-first-project]")?.addEventListener("click",()=>{window.location.hash="#deployment?sec=projects&new=project"}),e.querySelector("[data-go-account]")?.addEventListener("click",()=>{window.location.hash="#account"});return}const h=ve.filter(N=>N.status==="active").length,F=Y.filter(N=>N.connectivity==="online").length,P=la(F,h),O=[];Je&&O.push(Je),Me&&O.push(Me),X.length>0&&O.push(...X);const C=P.tempDisplay!=="暂无数据"?`${P.onlineDisplay} 在线 ｜ ${P.tempDisplay} ｜ 简报`:`${P.onlineDisplay} 在线 ｜ 简报`;La(e,"home",{scrollContext:[w],body:`
          <div class="pacom-workspace-tools">
            ${$.render({placement:"content",tree:o,session:a,scope:w,alarmFloorIds:Array.from(new Set(ve.filter(N=>N.status==="active").map(N=>N.floorId))),isOpen:g})}
            <div class="pacom-workspace-actions">
              ${se?'<span class="pacom-badge pacom-badge--warning"><span class="pacom-dot pacom-dot--warning"></span>设备数据异常</span>':`<button type="button" class="pacom-pulse-btn" data-toggle-briefing="1" aria-expanded="${G}" title="点击查看运行简报">
                      <span class="pacom-dot ${O.length>0?"pacom-dot--warning":"pacom-dot--online"}"></span>
                      <span>${Ee(C)}</span>
                      <span style="display:inline-flex; color:var(--pacom-text-secondary);">${fd}</span>
                    </button>`}
            </div>
            ${ln(F,h)}
          </div>

        ${qe?'<p class="pacom-info-banner" role="status">实时连接已中断，重连后将重新读取设备和回执。</p>':""}
        ${ne?`<p class="pacom-info-banner" role="status">${Ee(ne)}</p>`:""}

        <div class="pacom-home-pane-switch pacom-tabs" role="group" aria-label="首页视图">
          <button type="button" class="pacom-tab" data-home-pane="list" aria-pressed="${ce==="list"}">列表</button>
          <button type="button" class="pacom-tab" data-home-pane="canvas" aria-pressed="${ce==="canvas"}">${w.level==="floor"?"楼层图":w.level==="building"?"楼宇图":"地图"}</button>
        </div>
        <div class="pacom-home-split" data-pane="${ce}">
          ${qa(h)}
          <div class="pacom-splitter" role="separator" tabindex="0" aria-controls="home-directory" aria-label="调整首页列表宽度" aria-orientation="vertical"></div>
          <section class="pacom-spatial-stage">
          ${O.length>0?`<div class="pacom-alert-banner" data-role="partial-load-banner" style="position:absolute; top:12px; left:50%; transform:translateX(-50%); z-index:22; max-width:min(760px, 90%);">
                  部分数据读取受限或失败：${Ee(O.slice(0,3).join("；"))}${O.length>3?` 等 ${O.length} 项`:""}
                </div>`:""}
          ${Aa()}
          ${Dt()}
          ${Ut(F,h)}
          ${Na()}
          </section>
        </div>
    `}),ft()}function zt(){$.bind(e,{onToggle:()=>{g=!g,g&&(G=!1),St(),g&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{g=!1},onPick:h=>{g=!1,Ce(h)}})}function ta(){ue=!1,je&&(ce=je.pane),St();const h=e.querySelector(".pacom-list");h&&je&&(h.scrollTop=je.scrollTop);const F=je?.attribute??"data-pin-device",P=je?.value??oe,O=[...e.querySelectorAll("["+F+"]")].find(N=>N.getAttribute(F)===P),C=e.querySelector("button.pacom-path-trigger")??e.querySelector("#home-content");(O?.getClientRects().length?O:C)?.focus({preventScroll:!0}),je=void 0}function ft(){zt(),e.querySelectorAll("[data-nav-scope]").forEach(C=>{C.addEventListener("click",N=>{if(N.stopPropagation(),C.dataset.navScope){const H=Nt(C.dataset.navScope);H.level==="floor"&&(ce="canvas"),Ce(H)}})}),k.bind(e),e.querySelectorAll("[data-home-pane]").forEach(C=>{C.addEventListener("click",()=>{ce=C.dataset.homePane==="canvas"?"canvas":"list",St(),e.querySelector(`[data-home-pane="${ce}"]`)?.focus({preventScroll:!0})})}),e.querySelectorAll("[data-hud-tab]").forEach(C=>{C.addEventListener("click",()=>{b=C.dataset.hudTab,f="",St(),e.querySelector(`[data-hud-tab="${b}"]`)?.focus({preventScroll:!0})})}),e.querySelector("[data-clear-directory]")?.addEventListener("click",()=>{f="",St(),e.querySelector('[data-role="search"]')?.focus()});const h=e.querySelector('[data-role="search"]');Ba(h,C=>{f=C.currentTarget.value,Kt()}),e.querySelector('[data-role="category"]')?.addEventListener("change",C=>{S=C.currentTarget.value,St()}),e.querySelectorAll("[data-filter-zone]").forEach(C=>{C.addEventListener("click",N=>{N.stopPropagation(),L=C.dataset.filterZone??"all",St()})});for(const C of["data-select-device","data-pin-device","data-locate-device"])e.querySelectorAll("["+C+"]").forEach(N=>{N.addEventListener("click",H=>{const xe=N.getAttribute(C);!xe||!Y.some(Re=>Re.id===xe)||(H.stopPropagation(),je={attribute:C,value:xe,pane:C==="data-pin-device"?"canvas":"list",scrollTop:e.querySelector(".pacom-list")?.scrollTop??0},oe=xe,ue=!0,ce="canvas",g=!1,G=!1,St(),e.querySelector('[data-role="close-drawer"]')?.focus({preventScroll:!0}))})});e.querySelectorAll("[data-check-device]").forEach(C=>{C.addEventListener("change",()=>{const N=C.dataset.checkDevice;N&&(C.checked&&Y.some(H=>H.id===N&&Sa(H,"lighting.power"))?U.add(N):U.delete(N),St(),[...e.querySelectorAll("[data-check-device]")].find(H=>H.dataset.checkDevice===N)?.focus({preventScroll:!0}))})}),e.querySelector('[data-role="close-drawer"]')?.addEventListener("click",ta),e.querySelectorAll("[data-drawer-tab]").forEach(C=>{C.addEventListener("click",()=>{me=C.dataset.drawerTab??"control",Le="",St()})}),e.querySelectorAll("[data-drawer-doc-id]").forEach(C=>{C.addEventListener("click",async()=>{const N=C.dataset.drawerDocId??"",H=nt.find(be=>be.id===N);if(!H)return;const xe=z,Re=oe,he=()=>!y&&xe===z&&ue&&me==="profile"&&oe===Re;try{const be=await ar(t,H);if(!he())return;nr(H.name,be.blob),Le="已下载「"+H.name+"」。"}catch(be){if(!he())return;Le="附件读取失败。"+(be instanceof Error?be.message:String(be))}St()})}),e.querySelectorAll("[data-briefing-period]").forEach(C=>{C.addEventListener("click",()=>{re=C.dataset.briefingPeriod??"today",St()})}),e.querySelectorAll("[data-go-alarm-id]").forEach(C=>{C.addEventListener("click",()=>{const N=C.dataset.goAlarmId??"",H=ve.find(xe=>xe.id===N)?.floorId;window.location.hash=N&&H?"#alarms?"+new URLSearchParams({alarm:N,floor:H}):"#alarms"})}),e.querySelectorAll("[data-go-wo-id]").forEach(C=>{C.addEventListener("click",()=>{const N=C.dataset.goWoId??"",H=Ie.find(xe=>xe.id===N)?.floorId;window.location.hash=N&&H?"#alarms?"+new URLSearchParams({wo:N,floor:H}):"#alarms"})}),e.querySelector("[data-release-override]")?.addEventListener("click",C=>{const N=C.currentTarget.dataset.releaseOverride;N&&Pt([N],"device.restore_auto",!0)}),e.querySelectorAll("[data-zone-power]").forEach(C=>{C.addEventListener("click",N=>{N.stopPropagation();const H=C.dataset.zonePower,xe=C.dataset.zoneVal==="true";if(!H)return;const Re=Y.filter(be=>be.logicalZoneId===H&&be.category==="lighting").map(be=>be.id),he=Y.filter(be=>be.logicalZoneId===H&&be.category==="hvac").map(be=>be.id);Re.length?Pt(Re,"lighting.power",xe):he.length&&Pt(he,"hvac.power",xe)})}),e.querySelectorAll("[data-go-alarms]").forEach(C=>{C.addEventListener("click",()=>{window.location.hash="#alarms"})}),e.querySelectorAll("[data-go-analysis]").forEach(C=>{C.addEventListener("click",()=>{const N=C.dataset.goAnalysis||"energy";window.location.hash=`#analysis?cat=${encodeURIComponent(N)}`})}),e.querySelectorAll("[data-go-timeseries]").forEach(C=>{C.addEventListener("click",()=>{const N=C.dataset.goTimeseries||"";window.location.hash=`#analysis?tab=timeseries&device=${encodeURIComponent(N)}`})}),e.querySelectorAll("[data-toggle-briefing]").forEach(C=>{C.addEventListener("click",N=>{N.stopPropagation(),G=!G,G&&(g=!1),St()})}),e.querySelector("[data-export-briefing]")?.addEventListener("click",()=>{const C=Y.filter(Fe=>Fe.connectivity==="online").length,N=ve.filter(Fe=>Fe.status==="active").length,H=la(C,N),xe=[`PACOM Station ${H.periodTitle}（${Qe(w)}）`,`生成时间：${new Date().toLocaleString("zh-CN")}`,H.weatherLine,`${H.energyLabel}：${H.energyValue}`,`当前有效测点均温：${H.tempDisplay}`,`设备在线：${H.onlineDisplay}（离线 ${H.offlineCount} 台）`,`待处理告警：${H.alarmDisplay}`,`本次确认人工覆盖：${H.overrideCount} 台 ｜ 未结工单：${H.openWorkOrderCount} 项`].join(`
`),Re=new Blob([xe],{type:"text/plain;charset=utf-8;"}),he=URL.createObjectURL(Re),be=document.createElement("a");be.href=he,be.download=H.filename,be.click(),URL.revokeObjectURL(he)}),e.querySelectorAll("[data-ctrl-cmd]").forEach(C=>{C.addEventListener("click",()=>{if(!oe||!C.dataset.ctrlCmd)return;const N=C.dataset.ctrlVal??"",H=N==="true"?!0:N==="false"?!1:Number(N);Pt([oe],C.dataset.ctrlCmd,H)})});const F=e.querySelector("[data-ctrl-slider]");zr(F),F?.addEventListener("change",C=>{const N=C.currentTarget;!oe||!N.dataset.ctrlSlider||Pt([oe],N.dataset.ctrlSlider,Number(N.value))}),e.querySelectorAll("[data-batch-cmd]").forEach(C=>{C.addEventListener("click",()=>{const N=Array.from(U),H=C.dataset.batchVal??"",xe=H==="true"?!0:H==="false"?!1:H;Pt(N,C.dataset.batchCmd,xe)})}),e.querySelectorAll("[data-ack-alarm]").forEach(C=>{C.addEventListener("click",async()=>{if(!C.dataset.ackAlarm||w.level!=="floor"||!r||!ve.some(Re=>Re.id===C.dataset.ackAlarm)||C.disabled)return;C.disabled=!0;const N=w.floorId,H=z;let xe=!1;try{await t.acknowledgeAlarm(C.dataset.ackAlarm,"首页快速确认"),xe=!0;const Re=await t.listAlarms(N);if(y||H!==z||w.level!=="floor"||w.floorId!==N)return;Oe=Re,V(N),ne="",T.alarms.delete(N),Je=null,St()}catch(Re){if(y||H!==z)return;xe&&(Je=I(Re,"告警列表"),T.alarms.add(N)),ne=xe?"已确认，告警列表刷新失败。":I(Re,"告警确认"),St()}})}),e.querySelectorAll("[data-canvas-layer]").forEach(C=>{C.addEventListener("click",()=>{const N=C.dataset.canvasLayer;N&&(_=N,St())})}),e.querySelectorAll("[data-zoom]").forEach(C=>{C.addEventListener("click",()=>{const N=C.dataset.zoom;N==="in"?M=Math.min(2.6,Number((M+.2).toFixed(2))):N==="out"?M=Math.max(.6,Number((M-.2).toFixed(2))):(M=1,ae=0,Ue=0),qt()})}),e.querySelector('[data-role="elevation-scrubber"]')?.addEventListener("wheel",C=>{C.preventDefault();const N=w;if(N.level!=="building"&&N.level!=="floor")return;const H=de(N.buildingId),xe=[...c?[{level:"building",projectId:N.projectId,buildingId:N.buildingId}]:[],...H.map(be=>({level:"floor",projectId:N.projectId,buildingId:N.buildingId,floorId:be.id}))],Re=xe.findIndex(be=>be.level==="building"?N.level==="building":be.level==="floor"&&N.level==="floor"&&be.floorId===N.floorId);if(Re<0)return;const he=Math.max(0,Math.min(xe.length-1,Re+(C.deltaY>0?1:-1)));he!==Re&&xe[he]&&Ce(xe[he])},{passive:!1});const O=e.querySelector('[data-role="canvas-stage"]');if(O&&!se){let C=!1,N=!1,H=0,xe=0,Re=0,he=0;O.addEventListener("pointerdown",Fe=>{Fe.target?.closest("button, [data-filter-zone], input, select, .pacom-drawer")||(C=!0,N=!1,H=Fe.clientX,xe=Fe.clientY,Re=ae,he=Ue,O.classList.add("is-panning"),O.setPointerCapture?.(Fe.pointerId))}),O.addEventListener("pointermove",Fe=>{if(!C)return;const Te=Fe.clientX-H,st=Fe.clientY-xe;(Math.abs(Te)>3||Math.abs(st)>3)&&(N=!0),ae=Re+Te,Ue=he+st,qt()});const be=()=>{C&&(C=!1,O.classList.remove("is-panning"),!N&&(g||G)&&(g=!1,G=!1,St()))};O.addEventListener("pointerup",be),O.addEventListener("pointercancel",be),O.addEventListener("wheel",Fe=>{Fe.preventDefault();const Te=Fe.deltaY<0?.12:-.12;M=Math.max(.6,Math.min(2.6,Number((M+Te).toFixed(2)))),qt()},{passive:!1}),O.addEventListener("dblclick",Fe=>{Fe.target?.closest("button")||(M=1,ae=0,Ue=0,qt())})}else e.querySelector(".pacom-spatial-stage")?.addEventListener("click",C=>{C.target?.closest("button, [data-filter-zone], input, select, .pacom-space-popover, .pacom-briefing-pop")||(g||G)&&(g=!1,G=!1,St())})}const $t=h=>{if(h.key==="Escape")if(g||G){const F=g?"button.pacom-path-trigger":"[data-toggle-briefing]";g=!1,G=!1,St(),e.querySelector(F)?.focus({preventScroll:!0})}else ue&&ta()};return e.addEventListener("keydown",$t),await Ce(w,!0),()=>{y=!0,k.disconnect(),z+=1,at&&(at(),at=null),e.removeEventListener("keydown",$t)}}const gd=new Set(["lighting","hvac","alarm_rules"]),cl={lighting:"照明",hvac:"暖通",alarm_rules:"告警",cbm:"工时维保"},Zo=[{id:"comfort",title:"舒适优先",badge:"100% 准点达温",desc:"所有功能区在入驻时刻前全部达到设定温度，适合重要接待与精密实验时段。",estSaving:"预计节能 4%–6%",predictedStart:"08:02（提前 28 分钟）",savedHours:"2.4 小时"},{id:"balanced",title:"均衡节能（推荐）",badge:"动态预冷/预热",desc:"结合室外气象与历史热特性智能推迟开机，兼顾实验与办公舒适度。",estSaving:"预计节能 10%–14%",predictedStart:"08:12（推迟 18 分钟）",savedHours:"6.5 小时"},{id:"savings",title:"极致节能",badge:"无人区零新风",desc:"优先保障核心有人员区域，非占用区自动切入值守温区并降低新风负荷。",estSaving:"预计节能 16%–22%",predictedStart:"08:21（推迟 27 分钟）",savedHours:"10.8 小时"}];function bd(e){const t=new Set;for(const a of e.actions)a.command.startsWith("lighting")?t.add("照明"):a.command.startsWith("hvac")?t.add("暖通"):t.add("综合");return Array.from(t)}function hd(e,t,a){const o=a?"var(--pacom-accent-solid)":"var(--pacom-text-muted)";return`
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
  `}function dl(e,t){return e?t.startsWith("lighting.")&&e.category!=="lighting"?{ok:!1,error:`设备「${e.name}」不支持照明指令（${t}）。`}:t.startsWith("hvac.")&&e.category!=="hvac"?{ok:!1,error:`设备「${e.name}」不支持暖通空调指令（${t}）。`}:e.category!=="lighting"&&e.category!=="hvac"?{ok:!1,error:`设备「${e.name}」为只读或基础设施类型，不支持场景控制指令。`}:{ok:!0}:{ok:!1,error:"目标设备不存在或不属于当前目标楼层。"}}function ur(e){return e?.category==="hvac"?[{value:"hvac.setpoint",label:"空调设温 (°C)",defaultVal:"24"}]:e?.category==="lighting"?[{value:"lighting.dimming",label:"照明调光 (%)",defaultVal:"60"},{value:"lighting.power",label:"照明开关 (true/false)",defaultVal:"true"}]:[{value:"lighting.dimming",label:"照明调光 (%)",defaultVal:"60"},{value:"lighting.power",label:"照明开关 (true/false)",defaultVal:"true"},{value:"hvac.setpoint",label:"空调设温 (°C)",defaultVal:"24"}]}function Go(e){const a=ur(e)[0];return{deviceId:e?.id??"",command:a.value,targetValue:a.defaultVal}}function yd(e){return e.receipts.length?e.receipts.some(t=>t.status==="timeout"||t.status==="failed"||t.status==="rejected")?"timeout":e.receipts.every(t=>t.status==="verified_success")?"verified":"pending":"pending"}function pl(e,t){if(!e.batchId||e.floorId!==t.floorId)throw new Error("场景回执范围不一致。");const a=[...t.actions];for(const o of e.receipts){const s=a.findIndex(r=>r.deviceId===o.deviceId&&r.command===o.command&&r.targetValue===o.targetValue);if(s<0)throw new Error("场景回执的设备、指令或目标值不一致。");a.splice(s,1)}return a.length||e.receipts.some(o=>!["verified_success","timeout","failed","rejected"].includes(o.status))?"pending":yd(e)}function $d(e,t){const a=t.trim();if(e==="lighting.power"){const s=a.toLowerCase();return s==="true"?{ok:!0,value:!0}:s==="false"?{ok:!0,value:!1}:{ok:!1,error:"照明开关目标值仅支持 true 或 false。"}}if(e==="lighting.dimming"){if(!a)return{ok:!1,error:"照明调光目标值不能为空，请输入 0–100 的数值。"};const s=Number(a);return Number.isFinite(s)?s<0||s>100?{ok:!1,error:`照明调光目标值 ${s} 超出允许范围（0–100%）。`}:{ok:!0,value:s}:{ok:!1,error:`无效的照明调光目标值「${a}」，请输入 0–100 的数值。`}}if(e==="hvac.setpoint"){if(!a)return{ok:!1,error:"空调设定温度不能为空，请输入 16–32°C 的数值。"};const s=Number(a);return Number.isFinite(s)?s<16||s>32?{ok:!1,error:`空调设定温度 ${s}°C 超出允许范围（16–32°C）。`}:{ok:!0,value:s}:{ok:!1,error:`无效的空调设定温度「${a}」，请输入 16–32°C 的数值。`}}if(!a)return{ok:!1,error:`指令 ${e} 的目标值不能为空。`};const o=Number(a);return Number.isFinite(o)?{ok:!0,value:o}:{ok:!1,error:`指令 ${e} 的目标值「${a}」无效。`}}function wd(e,t){const a=e.floors.find(r=>r.id===t);if(!a)return t;const o=e.buildings.find(r=>r.id===a.buildingId);return[(o?e.projects.find(r=>r.id===o.projectId):void 0)?.name,o?.name,a.name].filter(Boolean).join(" / ")}function Sd(e,t){const a=e.floors.find(s=>s.id===t);return a?e.buildings.find(s=>s.id===a.buildingId)?.projectId??"":""}function ul(e,t){if(t.level==="floor"&&e.floors.some(o=>o.id===t.floorId)){const o=e.floors.find(i=>i.id===t.floorId),s=e.buildings.find(i=>i.id===o.buildingId);return{projectId:s?.projectId??"",scopeFloorIds:[o.id],defaultCreateFloorId:o.id,scopeLabel:[s?.name,o.name].filter(Boolean).join(" ")||o.name}}if(t.level==="building"&&e.buildings.some(o=>o.id===t.buildingId)){const o=e.buildings.find(r=>r.id===t.buildingId),s=e.floors.filter(r=>r.buildingId===o.id).map(r=>r.id);return{projectId:o.projectId,scopeFloorIds:s,defaultCreateFloorId:s[0]??"",scopeLabel:o.name}}if(t.level==="project"&&e.projects.some(o=>o.id===t.projectId)){const o=e.projects.find(i=>i.id===t.projectId),s=new Set(e.buildings.filter(i=>i.projectId===o.id).map(i=>i.id)),r=e.floors.filter(i=>s.has(i.buildingId)).map(i=>i.id);return{projectId:o.id,scopeFloorIds:r,defaultCreateFloorId:r[0]??"",scopeLabel:o.name}}return{projectId:"",scopeFloorIds:e.floors.map(o=>o.id),defaultCreateFloorId:"",scopeLabel:"全部项目"}}const Ko={projectId:"",calendar:{projectId:"",version:1,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:""},rules:[]};async function xd(e,t,a){let o=on();const s=Kn();let r=!1;const i=await t.getSpatialTree(),d=Oa(i,a.scope);let v=ul(d,o),m=v.projectId,c=v.scopeFloorIds,p=v.defaultCreateFloorId,w=v.scopeLabel,b=[],k=Ko,$=[];const g=new Map,f=new Set,S=new Map;function L(){f.clear(),S.forEach(We=>We()),S.clear()}let te=0,pe=!1,fe=!1,le="",ie="manual",K="balanced",oe="all",ue=null,je="",ce=!1,me="",Le="",G=!1,re=!1,_="all",q=null,B="",U="";const Y=t.mode==="demo",ve=new Set,Ie=new Map;let nt=0,Q="",se=Y?[{id:"ov-hvac-01",name:"东侧实验区 FCU-01",reason:"现场手动设为 22.5°C（剩 2h 18m 自动释放）"}]:[];const Je=Y?[{id:"cmd-1",at:"今日 12:15",source:"自动排程",device:"西侧办公区主照明",action:"调光 → 50%",status:"verified"},{id:"cmd-2",at:"今日 10:42",source:"条件联动",device:"东侧实验区 FCU-01",action:"节能设定 → 24.5°C",status:"overridden"},{id:"cmd-3",at:"今日 08:12",source:"自动排程",device:"当前楼层空调机组",action:"OSS 动态预冷启动",status:"verified"},{id:"cmd-4",at:"昨日 21:30",source:"自动排程",device:"西侧办公区 VAV-02",action:"夜间关停",status:"timeout"}]:[],Me=Y?[{id:"cbm-fcu-01",name:"FCU 滤网清洗与风机轴承检查",equipment:"东侧实验区 FCU-01",runtimeHours:482,thresholdHours:500,enabled:!0,lastReset:"2026-09-14（CMMS 关单自动重置）"},{id:"cbm-vav-02",name:"VAV 执行器行程标定与风阀巡检",equipment:"西侧办公区 VAV-02",runtimeHours:310,thresholdHours:600,enabled:!0,lastReset:"2026-10-02（CMMS 关单自动重置）"}]:[];let X=[];function z(){return p?g.get(p)??[]:[]}function ge(){return Y?[{id:"sch-morning",name:"工作日早间预冷与公区启动",windowLabel:`周一至周五 ｜ ${k.calendar.workdayStart} – ${k.calendar.workdayEnd}（节假日跳过）`,scope:`${w} 全部空调与公区照明`,ossManaged:!0,startHour:8.5,endHour:18.5,enabled:!0},{id:"sch-noon",name:"午间办公区柔光节能（50%）",windowLabel:"周一至周五 ｜ 12:15 – 13:45",scope:`${w} 开放办公区照明`,ossManaged:!1,startHour:12.25,endHour:13.75,enabled:!0},{id:"sch-night",name:"夜间值守巡检与非必要回路关闭",windowLabel:`每日 ｜ ${k.calendar.nightGuardStart} – 次日 ${k.calendar.nightGuardEnd}`,scope:`${w} 非实验室区域`,ossManaged:!1,startHour:21.5,endHour:6.5,enabled:!0}]:[]}let Pe=[];async function ne(){const We=++te,ze=[...c],Oe=m;fe=!0,L();let R=!1;const[V,T,ye]=await Promise.all([Promise.allSettled(ze.map(qe=>t.listScenes(qe))),Oe?t.getRuntimeSettings(Oe).catch(()=>(R=!0,Ko)):Promise.resolve(Ko),Promise.allSettled(ze.map(qe=>t.getFloorDevices(qe)))]);if(pe||We!==te)return;ve.clear();const D=[];Oe&&(T.projectId!==Oe||T.rules.some(qe=>qe.projectId!==Oe))&&(R=!0),nt=V.filter(qe=>qe.status==="rejected").length,R&&D.push("项目策略读取失败");const M=new Map;V.forEach((qe,at)=>{const y=ze[at];qe.status==="fulfilled"&&a.scope.allowedZoneIds?.length&&ye[at]?.status==="rejected"&&nt++,qe.status==="rejected"&&D.push(`${d.floors.find(Z=>Z.id===y)?.name??y} 场景读取失败`);const I=ye[at],ee=new Set(ka(I?.status==="fulfilled"?I.value:[],y,a.scope).map(Z=>Z.id));if(qe.status==="fulfilled")for(const Z of qe.value)Z.floorId!==y||a.scope.allowedZoneIds?.length&&!Z.actions.every(de=>ee.has(de.deviceId))||M.has(Z.id)||M.set(Z.id,Z)}),b=Array.from(M.values()),k=R?Ko:T,le=R?"":Oe,g.clear();const ae=[];ze.forEach((qe,at)=>{const y=ye[at];y?.status!=="fulfilled"&&(ve.add(qe),D.push(`${d.floors.find(ee=>ee.id===qe)?.name??qe} 设备读取失败`));const I=y?.status==="fulfilled"?ka(y.value,qe,a.scope):[];g.set(qe,I),ae.push(...I)}),$=ae,Q=D.join("；"),(!p||!ze.includes(p))&&(p=v.defaultCreateFloorId);const Ue=z();X=[Go(Ue[0])],Pe=ge(),fe=!1;for(const[qe,at]of Ie)ze.includes(at.scene.floorId)?ke(qe,at.scene.floorId,We):Ie.delete(qe)}function ke(We,ze,Oe){const R=async V=>{const T=Ie.get(V);if(pe||Oe!==te||!T||T.scene.floorId!==ze)return;const ye=++T.revision,D=()=>!pe&&Oe===te&&Ie.get(V)===T&&T.revision===ye;try{const M=await t.getControlBatch(V);if(!D())return;if(M.batchId!==V)throw new Error("返回的回执批次不一致。");const ae=pl(M,T.scene),Ue=Je.find(qe=>qe.batchId===V);Ue&&(Ue.status=ae),ue?.batchId===V&&(ue=M),ae!=="pending"&&(Ie.delete(V),[...Ie.values()].some(qe=>qe.scene.floorId===ze)||(S.get(ze)?.(),S.delete(ze),f.delete(ze)))}catch(M){if(!D())return;U=M instanceof Error?M.message:"回执读取失败。"}we()};if(!S.has(ze)){const V=t.subscribeFloorEvents(ze,T=>{T.type==="control.receipt.updated"&&R(T.batchId)},()=>{f.delete(ze);for(const[T,ye]of Ie)ye.scene.floorId===ze&&R(T)},()=>{!pe&&Oe===te&&(f.add(ze),we())});S.set(ze,V)}R(We)}await ne();function we(){if(ss(e,we)||r&&s.deferWhileComposing(we))return;const We=je.trim().toLowerCase(),ze=We?b.filter(y=>`${y.name} ${y.description}`.toLowerCase().includes(We)):b,Oe=k.rules.filter(y=>gd.has(y.category)),R=oe==="all"?Oe:oe==="cbm"?[]:Oe.filter(y=>y.category===oe),V=oe==="all"||oe==="cbm",T=_==="issues"?Je.filter(y=>y.status!=="verified"):Je,ye=Zo.find(y=>y.id===K)??Zo[1],D=a.scope.canControlDevices,M=a.scope.canEditScenes,ae=a.scope.canEditSettings,Ue=a.scope.activeOverrides.find(y=>y.module==="settings"&&y.status==="active");La(e,"scenes",{scrollContext:[ie,o],body:`
          <div class="pacom-workspace-tools">
            ${s.render({placement:"content",tree:d,session:a,scope:o,isOpen:r})}
            <div class="pacom-workspace-actions">
              ${ie==="rules"?ae?Ue?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>':""}
              ${Y?`<button type="button" class="pacom-badge ${se.length>0?"pacom-badge--warning":"pacom-badge--online"}" style="border:0; cursor:pointer; height:26px; padding:0 10px;" data-toggle-overrides="1" title="安全优先级：人工覆盖 > 快捷场景 > 条件联动 > 排程与节能">
                ${se.length>0?`人工覆盖中：${se.length} 台 ${Ae("chevron-down",12)}`:`全部自动托管 ${Ae("check",12)}`}
              </button>`:""}
              <button type="button" class="pacom-btn ${re?"pacom-btn--primary":""}" data-toggle-cmdlog="1">执行日志（${Je.length}）</button>
              ${ie==="manual"?`<button class="pacom-btn pacom-btn--primary" data-toggle-create="1" ${M?"":"disabled"}>${ce?"收起表单":"+ 新建场景"}</button>`:ie==="schedule_oss"?'<button class="pacom-btn" data-go-settings="1">调整工作日历 →</button>':""}
            </div>
        ${G?`
            <div class="pacom-briefing-pop" style="width:380px;" role="dialog" aria-label="人工覆盖设备管理">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <div>
                  <strong role="heading" aria-level="2" style="font-size:14px;">人工覆盖中设备<span class="pacom-heading-count">（${se.length}）</span></strong>
                  <div class="pacom-row-sub">自动排程与节能策略已暂停，释放后恢复托管</div>
                </div>
                <button type="button" class="pacom-drawer-close" data-toggle-overrides="1" aria-label="关闭">${Ae("x",16)}</button>
              </div>
              ${se.length===0?'<div class="pacom-info-banner">当前无人工覆盖设备，所有可控设备均按自动策略运行。</div>':se.map(y=>`
                        <div class="pacom-receipt-item">
                          <div>
                            <div style="font-weight:500; font-size:13px;">${n(y.name)}</div>
                            <div class="pacom-row-sub">${n(y.reason)}</div>
                          </div>
                          <button type="button" class="pacom-btn" data-release-one="${n(y.id)}" ${D?"":"disabled"}>恢复自动</button>
                        </div>`).join("")}
              ${se.length>0?`<button type="button" class="pacom-btn pacom-btn--primary" data-release-all-overrides="1" ${D?"":"disabled"}>一键全部恢复自动策略</button>`:""}
            </div>`:""}

          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="场景分类">
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${ie==="manual"}" data-scene-tab="manual">快捷场景${nt===0?`（${b.length}）`:nt<c.length?`（已读 ${b.length}）`:""}</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${ie==="schedule_oss"}" data-scene-tab="schedule_oss">排程与节能</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${ie==="rules"}" data-scene-tab="rules">条件联动（${Oe.length+Me.length}）</button>
          </nav>

        ${re?`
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
                  <button class="pacom-tab" aria-pressed="${_==="all"}" data-log-filter="all">全部（${Je.length}）</button>
                  <button class="pacom-tab" aria-pressed="${_==="issues"}" data-log-filter="issues">异常与被覆盖</button>
                </div>
                <span class="pacom-row-sub">共 ${T.length} 条</span>
              </div>
              ${!Y&&!T.length?'<p class="pacom-row-sub">本次访问尚无符合条件的执行记录。</p>':""}
              <div style="flex:1; overflow-y:auto; padding:12px 18px; display:flex; flex-direction:column; gap:8px;">
                ${T.map(y=>`
                    <div class="pacom-receipt-item" style="align-items:flex-start;">
                      <div style="display:flex; flex-direction:column; gap:2px;">
                        <div style="display:flex; align-items:center; gap:6px;">
                          <strong style="font-size:13px;">${n(y.device)}</strong>
                          <span class="pacom-badge pacom-badge--neutral">${n(y.source)}</span>
                        </div>
                        <span class="pacom-row-sub">${n(y.action)} ｜ ${n(y.at)}</span>
                      </div>
                      <span class="pacom-badge ${y.status==="verified"?"pacom-badge--online":y.status==="pending"?"pacom-badge--accent":y.status==="overridden"?"pacom-badge--warning":"pacom-badge--critical"}">
                        ${y.status==="verified"?"回读确认":y.status==="pending"?"等待回读":y.status==="overridden"?"覆盖跳过":"执行异常/超时"}
                      </span>
                    </div>`).join("")}
              </div>
            </aside>`:""}

        <div class="pacom-content-page">
          ${B?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${n(B)}</span></div>`:""}
          ${f.size?'<div class="pacom-alert-banner" role="status">场景回执连接已中断，重连后核对未完成的设备。</div>':""}
          ${Q?`<div class="pacom-alert-banner" role="status">${n(Q)} <button class="pacom-btn" data-retry-scenes>重新读取</button></div>`:""}
          ${U?`<div class="pacom-alert-banner">${n(U)}</div>`:""}

          ${ie==="manual"?`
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
                            ${ue.receipts.map(y=>`
                                <tr>
                                  <td><code style="font-size:12px;">${n(y.deviceId)}</code></td>
                                  <td>${n(y.command)}</td>
                                  <td>${n(String(y.targetValue))}${y.errorMessage?`<div class="pacom-row-sub" style="color:var(--pacom-status-critical);">${n(y.errorMessage)}</div>`:""}</td>
                                  <td>
                                    <span class="pacom-badge ${y.status==="verified_success"?"pacom-badge--online":y.status==="timeout"?"pacom-badge--critical":"pacom-badge--accent"}">${n(y.status)}</span>
                                  </td>
                                </tr>`).join("")}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </section>`:""}

              ${ce?(()=>{const y=z();return`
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
                              <select class="pacom-select" name="createFloorId" data-create-floor aria-label="目标楼层" ${fe?"disabled":""}>
                                <option value="" disabled ${p?"":"selected"}>选择目标楼层</option>
                                ${c.map(I=>`<option value="${n(I)}" ${I===p?"selected":""}>${n(wd(d,I))}</option>`).join("")}
                              </select>
                            </div>
                          </div>`:""}
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">场景名称与说明</span>
                          <span class="pacom-setting-desc">例如「实验区午休调光」「重要来访接待模式」</span>
                        </div>
                        <div class="pacom-setting-control" style="width:min(460px,100%); gap:8px;">
                          <input class="pacom-input" name="name" value="${n(me)}" placeholder="场景名称" required />
                          <input class="pacom-input" name="description" value="${n(Le)}" placeholder="联动效果说明" required />
                        </div>
                      </div>
                      <div class="pacom-setting-row" style="flex-direction:column; align-items:stretch; gap:8px;">
                        <div style="display:flex; justify-content:space-between; align-items:center;">
                          <span class="pacom-setting-title">联动动作列表（${X.length} 条）</span>
                          <button type="button" class="pacom-btn" data-add-draft-action="1" ${fe||y.length===0?"disabled":""}>+ 添加动作行</button>
                        </div>
                        ${y.length===0?'<div class="pacom-info-banner">当前目标楼层暂无可控设备，无法添加场景动作。</div>':X.map((I,ee)=>{const Z=y.find(Be=>Be.id===I.deviceId)??y[0],de=ur(Z);return`
                            <div class="pacom-scene-action-fields">
                              <select class="pacom-select" name="draftDevice-${ee}" data-draft-dev="${ee}" aria-label="目标设备" ${fe?"disabled":""}>
                                ${y.map(Be=>`<option value="${n(Be.id)}" ${Be.id===I.deviceId?"selected":""}>${n(Be.name)}</option>`).join("")}
                              </select>
                              <select class="pacom-select" name="draftCommand-${ee}" data-draft-cmd="${ee}" aria-label="执行指令" ${fe?"disabled":""}>
                                ${de.map(Be=>`<option value="${Be.value}" ${I.command===Be.value?"selected":""}>${n(Be.label)}</option>`).join("")}
                              </select>
                              <input class="pacom-input" name="draftTargetValue-${ee}" data-draft-val="${ee}" value="${n(I.targetValue)}" placeholder="目标值" aria-label="目标值" ${fe?"disabled":""} />
                              <button type="button" class="pacom-btn pacom-btn--ghost" data-del-draft-action="${ee}" ${X.length<=1?"disabled":""}>移除</button>
                            </div>`}).join("")}
                      </div>
                      <div class="pacom-setting-row" style="justify-content:flex-end;">
                        <button class="pacom-btn" type="button" data-toggle-create="1">取消</button>
                        <button class="pacom-btn pacom-btn--primary" type="submit" ${!M||fe||!p||y.length===0?"disabled":""}>保存场景</button>
                      </div>
                    </form>
                  </section>`})():""}

              <div class="pacom-table-toolbar" style="padding:0; border:0;">
                <input class="pacom-input" name="sceneSearch" style="max-width:300px;" data-scene-search placeholder="搜索快捷场景名称或说明…" value="${n(je)}" aria-label="搜索快捷场景" />
                <span class="pacom-row-sub">${nt?"已读取的场景":`共 ${ze.length} 个一键场景`}</span>
              </div>

              <div class="pacom-scene-grid">
                ${ze.length===0?`<div class="pacom-card" style="grid-column:1/-1;"><div class="pacom-empty-state"><strong>${nt?"当前范围的场景尚未读全":"暂无匹配场景"}</strong><span>可清空搜索条件或点击右上角新建快捷场景。</span></div></div>`:ze.map(y=>{const I=bd(y),ee=y.actions.slice(0,3).map(Z=>{const de=$.find(Ke=>Ke.id===Z.deviceId)?.name.replace(/^东侧实验区\s*|^西侧办公区\s*/,"")??Z.deviceId,Be=Z.command==="lighting.dimming"?`亮度 ${Z.targetValue}%`:Z.command==="hvac.setpoint"?`设温 ${Z.targetValue}°C`:Z.targetValue?"开启":"关闭";return`<span class="pacom-badge pacom-badge--neutral">${n(de)} → ${n(Be)}</span>`}).join("");return`
                            <section class="pacom-card" style="gap:10px;">
                              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                                <strong role="heading" aria-level="2" style="font-size:15px;">${n(y.name)}</strong>
                                <div style="display:flex; gap:4px; flex-wrap:wrap;">
                                  ${I.map(Z=>`<span class="pacom-badge pacom-badge--accent">${n(Z)}</span>`).join("")}
                                  <span class="pacom-badge pacom-badge--neutral">${y.actions.length} 动作</span>
                                </div>
                              </div>
                              <p style="margin:0; font-size:13px; color:var(--pacom-text-secondary); line-height:20px;">${n(y.description)}</p>
                              <div style="display:flex; gap:6px; flex-wrap:wrap;">${ee}</div>
                              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle); margin-top:auto;">
                                <div class="pacom-row-sub">
                                  最近执行：${n(y.lastExecutedAt?y.lastExecutedAt.slice(5,16).replace("T"," "):"尚未执行")}
                                </div>
                                <button class="pacom-btn pacom-btn--primary" data-exec-scene="${n(y.id)}" ${D?"":"disabled"}>一键执行</button>
                              </div>
                            </section>`}).join("")}
              </div>`:ie==="schedule_oss"?Y?`
                <div class="pacom-kpi-strip pacom-kpi-strip--3" role="region" aria-label="优化启停运行状态">
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">当前优化启停模式</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${ye.title}</div>
                    <span class="pacom-kpi-delta">${ye.estSaving}</span>
                  </div>
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">明日预测预启动时刻</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${ye.predictedStart}</div>
                    <span class="pacom-kpi-delta">结合室外气象与热惯性动态计算</span>
                  </div>
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">本周累计节省运行工时</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${ye.savedHours}</div>
                    <span class="pacom-kpi-delta">当前人工覆盖挂起：${se.length} 台</span>
                  </div>
                </div>

                <section class="pacom-section">
                  <div class="pacom-section-head">
                    <h2 class="pacom-section-title">智能启停节能策略（OSS）</h2>
                    <span class="pacom-row-sub">作用于下方标记为「OSS 托管」的排程</span>
                  </div>
                  <div class="pacom-mode-grid">
                    ${Zo.map(y=>`
                      <button type="button" class="pacom-mode-card" aria-pressed="${K===y.id}" data-oss-mode="${y.id}" ${D?"":"disabled"}>
                        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                          <strong role="heading" aria-level="3" style="font-size:15px;">${y.title}</strong>
                          <span class="pacom-badge ${K===y.id?"pacom-badge--online":"pacom-badge--neutral"}">${K===y.id?"当前生效":y.badge}</span>
                        </div>
                        <span class="pacom-setting-desc">${y.desc}</span>
                        <span class="pacom-row-sub" style="margin-top:4px; color:var(--pacom-text-primary); font-weight:500;">${y.estSaving}</span>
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
                          ${Pe.map(y=>`
                              <tr>
                                <td>
                                  <div style="font-weight:500; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                    <span>${n(y.name)}</span>
                                    ${y.ossManaged?'<span class="pacom-badge pacom-badge--accent">OSS 托管</span>':""}
                                  </div>
                                  <div class="pacom-row-sub">${n(y.windowLabel)}</div>
                                </td>
                                <td>${hd(y.startHour,y.endHour,y.enabled)}</td>
                                <td><span class="pacom-row-sub">${n(y.scope)}</span></td>
                                <td>
                                  <div style="display:flex; justify-content:flex-end; align-items:center; gap:8px;">
                                    <span class="pacom-row-sub">${y.enabled?"已启用":"已暂停"}</span>
                                    <button
                                      type="button"
                                      class="pacom-switch"
                                      role="switch"
                                      aria-checked="${y.enabled}"
                                      aria-label="切换排程 ${n(y.name)}"
                                      data-toggle-schedule="${n(y.id)}"
                                      ${D?"":"disabled"}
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
                      ${["all","lighting","hvac","alarm_rules","cbm"].map(y=>{const I=y==="all"?"全部":cl[y]??y,ee=y==="all"?Oe.length+Me.length:y==="cbm"?Me.length:Oe.filter(Z=>Z.category===y).length;return`
                            <button type="button" class="pacom-tab" aria-pressed="${oe===y}" data-rule-cat="${y}">
                              <span>${I}</span><span class="pacom-count-num">${ee}</span>
                            </button>`}).join("")}
                    </div>
                  </div>
                  <div class="pacom-settings-card">
                    ${R.map(y=>{const I=q===y.id;return`
                          <div class="pacom-setting-row" style="flex-direction:column; align-items:stretch; gap:10px;">
                            <div style="display:flex; align-items:center; justify-content:space-between; gap:16px; flex-wrap:wrap;">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">
                                  <span class="pacom-badge pacom-badge--accent">${n(cl[y.category]??y.category)}</span>
                                  <span>${n(y.name)}</span>
                                  <span class="pacom-badge pacom-badge--neutral">v${y.version}</span>
                                </span>
                                <span class="pacom-setting-desc">${n(y.summary)} ｜ 范围：${n(y.scopeLabel)} ｜ 回执：${n(y.receiptSummary??"暂无回执")}</span>
                              </div>
                              <div class="pacom-setting-control">
                                <button type="button" class="pacom-btn pacom-btn--ghost" data-expand-rule="${n(y.id)}">${I?"收起逻辑":"查看逻辑"}</button>
                                <span class="pacom-row-sub">${y.enabled?"已启用":"已停用"}</span>
                                <button
                                  type="button"
                                  class="pacom-switch"
                                  role="switch"
                                  aria-checked="${y.enabled?"true":"false"}"
                                  aria-label="切换 ${n(y.name)}"
                                  data-toggle-strategy-rule="${n(y.id)}"
                                  data-rule-ver="${y.version}"
                                  data-rule-next="${!y.enabled}"
                                  ${ae?"":"disabled"}
                                >
                                  <span class="pacom-switch-thumb"></span>
                                </button>
                              </div>
                            </div>
                            ${I?`
                                <div class="pacom-control-box" style="gap:6px; font-size:12px;">
                                  ${Y?`<div><strong>IF 触发条件：</strong>${y.category==="hvac"?"室外气象/室内 CO₂ 连续 10 分钟超出舒适基线":y.category==="lighting"?"功能区连续 15 分钟无人占用且照度 > 350 lx":"监测点连续 3 个心跳周期越限或断流"}</div>
                                  <div><strong>THEN 执行动作：</strong>自动下发边界内节能指令并等待网关逐设备回读（人工覆盖状态自动跳过）</div>`:`<div>${n(y.summary)}</div>`}
                                  <div class="pacom-row-sub">作用范围：${n(y.scopeLabel)} ｜ 当前版本：v${y.version} ｜ 最近同步：${n(y.receiptSummary??"暂无回执")}</div>
                                </div>`:""}
                          </div>`}).join("")}
                    ${V?Me.map(y=>{const I=Math.min(100,Math.round(y.runtimeHours/y.thresholdHours*100));return`
                                <div class="pacom-setting-row">
                                  <div class="pacom-setting-meta" style="gap:6px;">
                                    <span class="pacom-setting-title">
                                      <span class="pacom-badge pacom-badge--online">工时维保 CBM</span>
                                      <span>${n(y.name)}</span>
                                      <span class="pacom-badge ${I>=90?"pacom-badge--warning":"pacom-badge--neutral"}">${y.runtimeHours} / ${y.thresholdHours} h（${I}%）</span>
                                    </span>
                                    <div class="pacom-progress-track" style="max-width:340px;">
                                      <div class="pacom-progress-fill" style="width:${I}%; background:${I>=90?"var(--pacom-status-warning)":"var(--pacom-status-online)"};"></div>
                                    </div>
                                    <span class="pacom-setting-desc">绑定设备：${n(y.equipment)} ｜ 上次重置：${n(y.lastReset)}</span>
                                  </div>
                                  <div class="pacom-setting-control">
                                    <span class="pacom-row-sub">${y.enabled?"监测中":"已停用"}</span>
                                    <button type="button" class="pacom-switch" role="switch" aria-checked="${y.enabled}" data-toggle-cbm="${n(y.id)}" aria-label="切换 ${n(y.name)}" ${ae?"":"disabled"}>
                                      <span class="pacom-switch-thumb"></span>
                                    </button>
                                  </div>
                                </div>`}).join(""):""}
                  </div>
                </section>`}
        </div>
    `}),s.bind(e,{onToggle:()=>{r=!r,we(),r&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{r=!1},onPick:y=>{o=y,r=!1,v=ul(d,y),m=v.projectId,c=v.scopeFloorIds,p=v.defaultCreateFloorId,w=v.scopeLabel,ue=null,Y||(Je.length=0),Ie.clear(),Q="",B="",U="",fe=!0,we(),ne().then(()=>we())}}),e.querySelectorAll("[data-scene-tab]").forEach(y=>{y.addEventListener("click",()=>{ie=y.dataset.sceneTab??"manual",B="",we()})}),e.querySelectorAll("[data-toggle-overrides]").forEach(y=>{y.addEventListener("click",()=>{G=!G,we()})}),e.querySelector("[data-release-all-overrides]")?.addEventListener("click",()=>{D&&(se=[],B="已释放全部人工覆盖设备，自动节能策略已恢复托管。",we())}),e.querySelectorAll("[data-release-one]").forEach(y=>{y.addEventListener("click",()=>{if(!D)return;const I=y.dataset.releaseOne;se=se.filter(ee=>ee.id!==I),B="已恢复该设备的自动策略托管。",we()})}),e.querySelectorAll("[data-toggle-cmdlog]").forEach(y=>{y.addEventListener("click",()=>{re=!re,we()})}),e.querySelectorAll("[data-log-filter]").forEach(y=>{y.addEventListener("click",()=>{_=y.dataset.logFilter??"all",we()})}),e.querySelector("[data-close-batch]")?.addEventListener("click",()=>{ue=null,we()}),e.querySelector("[data-go-settings]")?.addEventListener("click",()=>{window.location.hash="#settings"}),e.querySelectorAll("[data-oss-mode]").forEach(y=>{y.addEventListener("click",()=>{if(!D)return;const I=y.dataset.ossMode;if(!I)return;K=I;const ee=Zo.find(Z=>Z.id===I);B=`已切换至「${ee?.title??I}」模式（明日预测启动 ${ee?.predictedStart??""}）。`,we()})}),e.querySelectorAll("[data-toggle-schedule]").forEach(y=>{y.addEventListener("click",()=>{if(!D)return;const I=y.dataset.toggleSchedule,ee=Pe.find(Z=>Z.id===I);ee&&(ee.enabled=!ee.enabled,B=`排程「${ee.name}」已${ee.enabled?"恢复启用":"临时暂停"}。`,we())})}),e.querySelectorAll("[data-rule-cat]").forEach(y=>{y.addEventListener("click",()=>{oe=y.dataset.ruleCat??"all",we()})}),e.querySelectorAll("[data-expand-rule]").forEach(y=>{y.addEventListener("click",()=>{const I=y.dataset.expandRule??null;q=q===I?null:I,we()})}),e.querySelectorAll("[data-toggle-cbm]").forEach(y=>{y.addEventListener("click",()=>{if(!ae)return;const I=Me.find(ee=>ee.id===y.dataset.toggleCbm);I&&(I.enabled=!I.enabled,B=`工时维保规则「${I.name}」已${I.enabled?"启用":"停用"}。`,we())})}),e.querySelectorAll("[data-toggle-strategy-rule]").forEach(y=>{y.addEventListener("click",async()=>{const I=m,ee=te,Z=y.dataset.toggleStrategyRule,de=k.rules.find(Be=>Be.id===Z&&Be.projectId===I);if(!(!ae||!de||fe||le!==I||o.level==="all-projects")){U="";try{if(await t.toggleRuntimeRule(de.id,y.dataset.ruleNext==="true",de.version),pe||ee!==te)return;const Be=await t.getRuntimeSettings(I);if(pe||ee!==te)return;if(Be.projectId!==I||Be.rules.some(Ke=>Ke.projectId!==I))throw new Error("返回的规则范围与当前项目不一致。");k=Be,B="条件联动规则已更新。"}catch(Be){if(pe||ee!==te)return;U=Be instanceof Error?Be.message:String(Be)}we()}})}),e.querySelectorAll("[data-toggle-create]").forEach(y=>{y.addEventListener("click",()=>{!M&&!ce||(ce=!ce,we())})}),e.querySelector("[data-create-floor]")?.addEventListener("change",y=>{const I=y.currentTarget.value;if(c.includes(I)){p=I;const ee=z();X=[Go(ee[0])],U="",we()}});const qe=e.querySelector('[data-role="new-scene-form"]');qe?.querySelector('input[name="name"]')?.addEventListener("input",y=>{me=y.currentTarget.value}),qe?.querySelector('input[name="description"]')?.addEventListener("input",y=>{Le=y.currentTarget.value}),e.querySelector("[data-add-draft-action]")?.addEventListener("click",()=>{if(!M||fe)return;const y=z();X.push(Go(y[0])),we()}),e.querySelectorAll("[data-del-draft-action]").forEach(y=>{y.addEventListener("click",()=>{if(!M)return;const I=Number(y.dataset.delDraftAction);X.length>1&&(X.splice(I,1),we())})}),e.querySelectorAll("[data-draft-dev]").forEach(y=>{y.addEventListener("change",()=>{if(!M)return;const I=X[Number(y.dataset.draftDev)];if(!I)return;I.deviceId=y.value;const ee=z().find(Z=>Z.id===y.value);if(ee&&!dl(ee,I.command).ok){const Z=Go(ee);I.command=Z.command,I.targetValue=Z.targetValue}we()})}),e.querySelectorAll("[data-draft-cmd]").forEach(y=>{y.addEventListener("change",()=>{if(!M)return;const I=X[Number(y.dataset.draftCmd)];I&&(I.command=y.value)})}),e.querySelectorAll("[data-draft-val]").forEach(y=>{y.addEventListener("change",()=>{if(!M)return;const I=X[Number(y.dataset.draftVal)];I&&(I.targetValue=y.value)})});const at=e.querySelector("[data-scene-search]");Ba(at,y=>{const I=y.currentTarget,ee=I.selectionStart??I.value.length;je=I.value,we();const Z=e.querySelector("[data-scene-search]");Z&&(Z.focus(),Z.setSelectionRange(ee,ee))}),e.querySelector("[data-retry-scenes]")?.addEventListener("click",()=>void ne().then(we)),e.querySelectorAll("[data-exec-scene]").forEach(y=>{y.addEventListener("click",async()=>{if(!D)return;U="";const I=b.find(Z=>Z.id===y.dataset.execScene),ee=te;try{if(!I||fe||ve.has(I.floorId)||y.disabled)return;y.disabled=!0;const Z=await t.executeScene(I.id);if(pe||ee!==te)return;const de=pl(Z,I);de==="pending"&&(Ie.set(Z.batchId,{scene:I,revision:0}),ke(Z.batchId,I.floorId,ee)),ue=Z,I.lastExecutedAt=Z.createdAt,Je.unshift({id:`cmd-${Date.now()}`,batchId:ue.batchId,at:"刚刚",source:"快捷场景",device:I?.name??"快捷场景",action:`${ue.receipts.length} 台设备联动下发`,status:de}),we()}catch(Z){if(pe||ee!==te)return;U=Z instanceof Error?Z.message:String(Z),we()}})}),e.querySelector('[data-role="new-scene-form"]')?.addEventListener("submit",async y=>{if(y.preventDefault(),!M||fe)return;const I=new FormData(y.currentTarget);me=String(I.get("name")??me),Le=String(I.get("description")??Le),U="";const ee=p,Z=ee?Sd(d,ee):"";if(!Z||!ee||!c.includes(ee)){U="当前无可用的已授权项目或楼层，无法创建场景。",we();return}const de=z(),Be=[];for(let Ke=0;Ke<X.length;Ke++){const Qe=X[Ke];if(!Qe.deviceId){U=`第 ${Ke+1} 条动作未选择有效目标设备。`,we();return}const Ct=de.find(Ce=>Ce.id===Qe.deviceId);if(!Ct||Ct.floorId&&Ct.floorId!==ee){U=`第 ${Ke+1} 条动作的目标设备不属于当前目标楼层，请重新选择。`,we();return}const Bt=dl(Ct,Qe.command);if(!Bt.ok){U=`第 ${Ke+1} 条动作指令与设备能力不匹配：${Bt.error}`,we();return}const Ye=$d(Qe.command,Qe.targetValue);if(!Ye.ok){U=`第 ${Ke+1} 条动作参数无效：${Ye.error}`,we();return}Be.push({deviceId:Qe.deviceId,command:Qe.command,targetValue:Ye.value})}try{await t.createScene({projectId:Z,floorId:ee,name:me,description:Le,actions:Be}),me="",Le="",await ne(),ce=!1,B=`快捷场景已保存（共绑定 ${Be.length} 条联动动作）。`,we()}catch(Ke){U=Ke instanceof Error?Ke.message:String(Ke),we()}})}we();const Ge=()=>{pe||(pe=!0,window.removeEventListener("hashchange",Ge),te+=1,L())};return window.addEventListener("hashchange",Ge,{once:!0}),Ge}function kd(e){return`<section class="pacom-settings-card pacom-project-directory" aria-label="可访问项目">
    <h3 class="pacom-section-title">项目 <span>${e.projects.length}</span></h3>
    ${e.projects.map(t=>{const a=e.buildings.filter(o=>o.projectId===t.id);return`<button type="button" class="pacom-project-directory-row" data-global-space-pick="project:${n(t.id)}">
        <span><strong>${n(t.name)}</strong><small>${n([...new Set([t.province,t.city].filter(Boolean))].join(""))}</small></span>
        <span>${a.length} 栋可见楼宇 ${Ae("chevron-right",16)}</span></button>`}).join("")}
  </section>`}const ml={calendar:{label:"工作时间",icon:"calendar",subtitle:"配置工作日作息时段、夜间值守窗口、法定节假日跳过与特殊例外日期。"},energy_weather:{label:"能耗计费",icon:"zap",subtitle:"维护室外气象数据源、计费与能效面积、电价计费模式及区域电网碳排放因子。"},guardrails:{label:"控制参数",icon:"shield-check",subtitle:"设定空调温区安全限值、人工覆盖自动释放时长、指令回读超时及默认参数模板。"},notifications:{label:"消息通知",icon:"bell",subtitle:"管理每日晨间简报、夜间静默免打扰、按工作组分流推送及超时自动派单规则。"}};function po(e,t){return e.length===0?'<div class="pacom-empty-state"><strong>暂无关联策略项</strong><span>当前分类下尚未绑定后台规则。</span></div>':e.map(a=>`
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
      </div>`).join("")}async function Id(e,t,a){let o="calendar",s=on();const r=Kn();let i=!1;const d=Oa(await t.getSpatialTree(),a.scope);function v(_){return _.level!=="all-projects"&&d.projects.some(q=>q.id===_.projectId)?_.projectId:""}function m(_=""){return{projectId:_,calendar:{projectId:_,version:1,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:""},rules:[]}}function c(_){const q=d.projects.find(nt=>nt.id===_)?.name??"当前项目",U=d.buildings.filter(nt=>nt.projectId===_)[0],Y=U?d.floors.find(nt=>nt.buildingId===U.id):void 0,ve=U?`${q} / ${U.name}`:q,Ie=U&&Y?`${U.name} ${Y.name}`:ve;return[{id:"nr-1",groupName:"暖通运维组",scope:ve,severity:"严重与重要",channels:"短信 + 站内",enabled:!0},{id:"nr-2",groupName:"强电照明组",scope:Ie,severity:"仅严重告警",channels:"站内 + 邮件",enabled:!0},{id:"nr-3",groupName:"园区物业值班组",scope:`${q}（全项目）`,severity:"全部告警",channels:"站内横幅",enabled:!0}]}let p=v(s),w="",b=0,k=!1,$="",g=m(""),f=g.calendar.workdayStart,S=g.calendar.workdayEnd,L=!0,te=[];const pe=[{id:"sd-1",date:"2026-11-28",label:"实验室周末科研加班",mode:"保持工作日工况"}];let fe="flat";const le=t.mode!=="demo",ie={weatherSource:"regional_station",billingArea:"34656.3",tariffYuan:"0.86",tariffPeak:"1.18",tariffFlat:"0.78",tariffValley:"0.36",carbonFactor:"0.5271"},K={minTemp:"20",maxTemp:"27",overrideAutoRelease:"4h",readbackTimeoutSec:"10"},oe={enabled:!0,delayMin:"15",defaultGroup:"暖通运维组",deduplicate:!0},ue={dailyDigest:!0,dailyDigestTime:"08:30",quietHours:!0};let je=c(p),ce="",me="";async function Le(_,q=!0){const B=++b;if(p=_,w="",k=!!_,$="",te=[],ce="",me="",je=c(_),!_){g=m(""),f=g.calendar.workdayStart,S=g.calendar.workdayEnd,k=!1,re();return}q&&re();try{const U=await t.getRuntimeSettings(_);if(B!==b||p!==_)return;g={...U,projectId:_,calendar:{...U.calendar,projectId:_}},w=_,f=g.calendar.workdayStart,S=g.calendar.workdayEnd,k=!1,re()}catch(U){if(B!==b||p!==_)return;const Y=ga(U);w="",g=m(""),k=!1,$=Y.status==="forbidden"?"当前账号无权查看该项目运行设置（403）":`运行设置加载失败：${Y.detail}`,re()}}function G(){return`
      <nav class="pacom-unified-rail" aria-label="运行设置菜单">
          ${["calendar","energy_weather","guardrails","notifications"].map(q=>{const B=ml[q];return`
                <button type="button" class="pacom-unified-item" aria-current="${o===q}" data-stab="${q}">
                  ${Ae(B.icon,16)}
                  <span>${B.label}</span>
                </button>`}).join("")}
      </nav>
    `}function re(){if(i&&r.deferWhileComposing(re))return;const _=!!p&&!k&&!$&&w===p&&g.projectId===p,q=a.scope.canEditSettings&&_,B=a.scope.activeOverrides.find(Q=>Q.module==="settings"&&Q.status==="active"),U=d.projects.find(Q=>Q.id===p)?.name??"当前项目",Y=_?g.rules.filter(Q=>Q.category==="weather_area"):[],ve=_?g.rules.filter(Q=>Q.category==="metering_carbon"):[],Ie=_?g.rules.filter(Q=>Q.category==="templates"):[],nt=ml[o];La(e,"settings",{scrollContext:[o,p,s],menu:G(),status:k?'<span class="pacom-badge pacom-badge--neutral">正在加载…</span>':a.scope.canEditSettings?B?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>',body:`
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head">
                <h2 class="pacom-unified-title">${nt.label}</h2>
                <p class="pacom-unified-subtitle">${nt.subtitle}</p>
              </div>
              ${r.render({placement:"content",tree:d,session:a,scope:s,maxGranularity:"project",isOpen:i})}
              ${B?`<div class="pacom-banner pacom-banner--ok">
                      <div class="pacom-banner-text">
                        <span class="pacom-banner-title">临时提权生效中（运行设置 ｜ ${B.durationHours}h）</span>
                        <span class="pacom-banner-sub">审批人：${n(B.approvedBy)} ｜ 到期自动收回：${n(B.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${n(B.reason)}</span>
                      </div>
                    </div>`:""}
              ${ce?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${n(ce)}</span></div>`:""}
              ${$?`<div class="pacom-alert-banner">${n($)}</div>`:""}
              ${me?`<div class="pacom-alert-banner">${n(me)}</div>`:""}

              ${p?o==="calendar"?`
                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">工作时间与夜间值守基准</h2>
                      <span class="pacom-badge pacom-badge--neutral">${_?`版本 v${g.calendar.version}`:k?"加载中…":"未就绪"}</span>
                    </div>
                    <div class="pacom-settings-card">
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">工作日上班 / 下班时间</span>
                          <span class="pacom-setting-desc">驱动「场景 → 排程与节能」早间预冷及公区照明启停；晚于 21:30 将自动提示交叠冲突</span>
                        </div>
                        <div class="pacom-setting-control">
                          <input class="pacom-input" name="calWorkdayStart" style="width:116px;" type="time" data-cal-start value="${n(f)}" aria-label="工作日上班时间" ${q?"":"disabled"} />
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
                          <input class="pacom-input" name="calNightGuardStart" style="width:116px;" type="time" data-night-start value="${n(g.calendar.nightGuardStart)}" aria-label="夜间值守开始" disabled />
                          <span class="pacom-row-sub">至次日</span>
                          <input class="pacom-input" name="calNightGuardEnd" style="width:116px;" type="time" data-night-end value="${n(g.calendar.nightGuardEnd)}" aria-label="夜间值守结束" disabled />
                        </div>
                      </div>
${le?'<div class="pacom-row-sub">节假日与例外日期尚未接入。</div>':`                      <div class="pacom-setting-row">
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
                        <button class="pacom-btn" data-preview-impact="1" ${_?"":"disabled"}>预览受影响规则</button>
                        <button class="pacom-btn pacom-btn--primary" data-save-cal="1" ${q?"":"disabled"}>保存并校验版本</button>
                      </div>
                    </div>
                  </section>

${le?"":`                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">特殊例外日期（加班 / 接待覆盖默认日历）</h2>
                      <span class="pacom-row-sub">共 ${pe.length} 条</span>
                    </div>
                    <div class="pacom-settings-card">
                      ${pe.map(Q=>`
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title"><span>${n(Q.date)}</span><span class="pacom-badge pacom-badge--accent">${n(Q.mode)}</span></span>
                              <span class="pacom-setting-desc">${n(Q.label)}</span>
                            </div>
                            <button type="button" class="pacom-btn pacom-btn--ghost" data-del-sd="${n(Q.id)}" ${q?"":"disabled"}>移除</button>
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

                  ${te.length>0?`
                      <section class="pacom-section">
                        <div class="pacom-section-head">
                          <h2 class="pacom-section-title">受影响的定时与夜间规则预览</h2>
                          <span class="pacom-row-sub">共 ${te.length} 条</span>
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
                                ${te.map(Q=>`
                                    <tr>
                                      <td>
                                        <div style="font-weight:450;">${n(Q.ruleName)}</div>
                                        ${Q.conflictWarning?`<div class="pacom-row-sub" style="color:var(--pacom-status-critical);">${n(Q.conflictWarning)}</div>`:""}
                                      </td>
                                      <td>${n(Q.beforeWindow)}</td>
                                      <td><strong>${n(Q.afterWindow)}</strong></td>
                                      <td>
                                        <span class="pacom-badge ${Q.conflictWarning?"pacom-badge--critical":"pacom-badge--accent"}">
                                          ${Q.conflictWarning?"交叠警告":"自动跟随"}
                                        </span>
                                      </td>
                                    </tr>`).join("")}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </section>`:""}`:le?`<section class="pacom-section"><p class="pacom-empty-state" role="status">${o==="energy_weather"?"计费、气象基准参数尚未接入。":o==="guardrails"?"控制保护参数尚未接入。":"通知路由尚未接入。"}</p>${o==="energy_weather"?po([...Y,...ve],q):o==="guardrails"?po(Ie,q):""}</section>`:o==="energy_weather"?`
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
                            <select class="pacom-select" name="energyWeatherSource" data-energy-field="weatherSource" aria-label="室外气象数据源" ${!q||le?"disabled":""}>
                              <option value="regional_station" ${ie.weatherSource==="regional_station"?"selected":""}>区域气象站实况</option>
                              <option value="campus_sensor" ${ie.weatherSource==="campus_sensor"?"selected":""}>园区屋顶自建气象站</option>
                            </select>
                          </div>
                        </div>
                        <div class="pacom-setting-row">
                          <div class="pacom-setting-meta">
                            <span class="pacom-setting-title">${n(U)}计费与能效面积（m²）</span>
                            <span class="pacom-setting-desc">用于计算单位面积能耗（EUI，kWh/m²）</span>
                          </div>
                          <div class="pacom-setting-control">
                            <input class="pacom-input" name="energyBillingArea" style="width:150px;" type="number" step="0.1" data-energy-field="billingArea" value="${n(ie.billingArea)}" aria-label="计费面积" ${q?"":"disabled"} />
                          </div>
                        </div>
                        ${po(Y,q)}
                      </div>
                    </section>

                    <section class="pacom-section">
                      <div class="pacom-section-head">
                        <h2 class="pacom-section-title">电价与碳排口径</h2>
                        <div class="pacom-tabs" role="group" aria-label="电价方式">
                          <button class="pacom-tab" aria-pressed="${fe==="flat"}" data-tariff-mode="flat">单一综合电价</button>
                          <button class="pacom-tab" aria-pressed="${fe==="tou"}" data-tariff-mode="tou">峰平谷分时电价</button>
                        </div>
                      </div>
                      <div class="pacom-settings-card">
                        ${fe==="flat"?`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">综合电价参考（元 / kWh）</span>
                                <span class="pacom-setting-desc">用于数据分析中的月度节能金额估算</span>
                              </div>
                              <div class="pacom-setting-control">
                                <input class="pacom-input" name="energyTariffYuan" style="width:120px;" type="number" step="0.01" data-energy-field="tariffYuan" value="${n(ie.tariffYuan)}" aria-label="综合电价" ${q?"":"disabled"} />
                              </div>
                            </div>`:`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">峰 / 平 / 谷分时电价（元 / kWh）</span>
                                <span class="pacom-setting-desc">峰段 10:00–12:00 / 14:00–19:00 ｜ 谷段 00:00–08:00，同步支撑峰谷负荷测算</span>
                              </div>
                              <div class="pacom-setting-control" style="gap:6px;">
                                <span class="pacom-row-sub">峰</span><input class="pacom-input" name="energyTariffPeak" style="width:74px;" type="number" step="0.01" data-energy-field="tariffPeak" value="${n(ie.tariffPeak)}" aria-label="峰段电价" ${q?"":"disabled"} />
                                <span class="pacom-row-sub">平</span><input class="pacom-input" name="energyTariffFlat" style="width:74px;" type="number" step="0.01" data-energy-field="tariffFlat" value="${n(ie.tariffFlat)}" aria-label="平段电价" ${q?"":"disabled"} />
                                <span class="pacom-row-sub">谷</span><input class="pacom-input" name="energyTariffValley" style="width:74px;" type="number" step="0.01" data-energy-field="tariffValley" value="${n(ie.tariffValley)}" aria-label="谷段电价" ${q?"":"disabled"} />
                              </div>
                            </div>`}
                        <div class="pacom-setting-row">
                          <div class="pacom-setting-meta">
                            <span class="pacom-setting-title">区域电网碳排放因子</span>
                            <span class="pacom-setting-desc">按所选电网最新公布系数自动换算 kgCO₂e</span>
                          </div>
                          <div class="pacom-setting-control">
                            <select class="pacom-select" name="energyCarbonFactor" data-energy-field="carbonFactor" aria-label="电网碳排放因子" ${q?"":"disabled"}>
                              <option value="0.5271" ${ie.carbonFactor==="0.5271"?"selected":""}>南方电网 0.5271 kgCO₂/kWh</option>
                              <option value="0.5703" ${ie.carbonFactor==="0.5703"?"selected":""}>全国电网均值 0.5703 kgCO₂/kWh</option>
                            </select>
                          </div>
                        </div>
                        ${po(ve,q)}
                        <div class="pacom-setting-row" style="justify-content:flex-end; gap:10px;">
                          ${le?'<span class="pacom-row-sub">口径参数待后端持久化接口对接，当前只读</span>':""}
                          <button class="pacom-btn pacom-btn--primary" data-save-energy="1" ${!q||le?"disabled":""}>保存口径参数</button>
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
                              <input class="pacom-input" name="guardMinTemp" style="width:72px;" type="number" data-guard-field="minTemp" value="${n(K.minTemp)}" aria-label="最低设定温度" ${q?"":"disabled"} />
                              <span class="pacom-row-sub">至</span>
                              <input class="pacom-input" name="guardMaxTemp" style="width:72px;" type="number" data-guard-field="maxTemp" value="${n(K.maxTemp)}" aria-label="最高设定温度" ${q?"":"disabled"} />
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
                                <option value="2h" ${K.overrideAutoRelease==="2h"?"selected":""}>2 小时后自动释放</option>
                                <option value="4h" ${K.overrideAutoRelease==="4h"?"selected":""}>4 小时后自动释放（推荐）</option>
                                <option value="eod" ${K.overrideAutoRelease==="eod"?"selected":""}>当日下班自动释放</option>
                                <option value="permanent" ${K.overrideAutoRelease==="permanent"?"selected":""}>仅手动释放（永久覆盖）</option>
                              </select>
                            </div>
                          </div>
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title">控制指令回读超时阈值（秒）</span>
                              <span class="pacom-setting-desc">边缘网关在规定时间内未收到硬件状态确认即标记超时并告警</span>
                            </div>
                            <div class="pacom-setting-control">
                              <input class="pacom-input" name="guardReadbackTimeoutSec" style="width:90px;" type="number" min="3" max="60" data-guard-field="readbackTimeoutSec" value="${n(K.readbackTimeoutSec)}" aria-label="回读超时阈值" ${q?"":"disabled"} />
                              <span class="pacom-row-sub">秒</span>
                            </div>
                          </div>
                          <div class="pacom-setting-row" style="justify-content:flex-end; gap:10px;">
                            ${le?'<span class="pacom-row-sub">保护参数待后端持久化接口对接，当前只读</span>':""}
                            <button class="pacom-btn pacom-btn--primary" data-save-guard="1" ${!q||le?"disabled":""}>保存控制参数</button>
                          </div>
                        </div>
                      </section>

                      <section class="pacom-section">
                        <div class="pacom-section-head">
                          <h2 class="pacom-section-title">标准设备参数模板</h2>
                          <span class="pacom-row-sub">新设备入网时一键套用统一控制口径</span>
                        </div>
                        <div class="pacom-settings-card">
                          ${po(Ie,q)}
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
                              <input class="pacom-input" name="dailyDigestTime" style="width:116px;" type="time" data-digest-time value="${n(ue.dailyDigestTime)}" aria-label="每日简报发送时间" ${q?"":"disabled"} />
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${ue.dailyDigest}" data-notify-key="dailyDigest" aria-label="每日运行简报" ${q?"":"disabled"}>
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
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${ue.quietHours}" data-notify-key="quietHours" aria-label="夜间静默免打扰" ${q?"":"disabled"}>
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
                              <input class="pacom-input" name="autoWoDelayMin" style="width:72px;" type="number" data-auto-wo="delayMin" value="${n(oe.delayMin)}" aria-label="自动派单延迟分钟数" ${q?"":"disabled"} />
                              <span class="pacom-row-sub">分钟</span>
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${oe.enabled}" data-toggle-autowo="enabled" aria-label="开启严重告警自动转工单" ${q?"":"disabled"}>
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
                                <option value="暖通运维组" ${oe.defaultGroup==="暖通运维组"?"selected":""}>暖通运维组</option>
                                <option value="强电照明组" ${oe.defaultGroup==="强电照明组"?"selected":""}>强电照明组</option>
                                <option value="园区物业值班组" ${oe.defaultGroup==="园区物业值班组"?"selected":""}>园区物业值班组</option>
                              </select>
                              <span class="pacom-row-sub">防重</span>
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${oe.deduplicate}" data-toggle-autowo="deduplicate" aria-label="已有未结工单不重复建单" ${q?"":"disabled"}>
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
                                ${je.map(Q=>`
                                    <tr>
                                      <td><strong>${n(Q.groupName)}</strong></td>
                                      <td>${n(Q.scope)}</td>
                                      <td><span class="pacom-badge pacom-badge--neutral">${n(Q.severity)}</span></td>
                                      <td><span class="pacom-badge pacom-badge--accent">${n(Q.channels)}</span></td>
                                      <td style="text-align:right;">
                                        <button type="button" class="pacom-switch" role="switch" aria-checked="${Q.enabled}" data-toggle-nr="${n(Q.id)}" aria-label="切换 ${n(Q.groupName)} 通知规则" ${q?"":"disabled"}>
                                          <span class="pacom-switch-thumb"></span>
                                        </button>
                                      </td>
                                    </tr>`).join("")}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </section>`:d.projects.length?kd(d):'<p class="pacom-empty">暂无可访问的项目</p>'}
            </div>
          </div>`}),r.bind(e,{onToggle:()=>{i=!i,re(),i&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{i=!1},onPick:Q=>{s=Q,i=!1;const se=v(Q);if(se!==p||!_){Le(se,!0);return}re()}}),e.querySelectorAll("[data-stab]").forEach(Q=>{Q.addEventListener("click",()=>{o=Q.dataset.stab??"calendar",ce="",me="",re()})}),e.querySelector("[data-toggle-holiday]")?.addEventListener("click",()=>{!q||le||(L=!L,ce=`法定节假日自动跳过已${L?"开启":"关闭"}。`,re())}),e.querySelector("[data-add-sd-form]")?.addEventListener("submit",Q=>{if(Q.preventDefault(),!q||le)return;const se=new FormData(Q.currentTarget);pe.push({id:`sd-${Date.now()}`,date:String(se.get("date")??""),label:String(se.get("label")??""),mode:String(se.get("mode")??"保持工作日工况")}),ce="已添加特殊例外日期，当日自动覆盖默认节假日排程。",re()}),e.querySelectorAll("[data-del-sd]").forEach(Q=>{Q.addEventListener("click",()=>{if(!q||le)return;const se=pe.findIndex(Je=>Je.id===Q.dataset.delSd);se>=0&&pe.splice(se,1),re()})}),e.querySelectorAll("[data-tariff-mode]").forEach(Q=>{Q.addEventListener("click",()=>{fe=Q.dataset.tariffMode??"flat",re()})}),e.querySelectorAll("[data-energy-field]").forEach(Q=>{Q.addEventListener("change",()=>{if(!q||le)return;const se=Q.dataset.energyField;se&&(ie[se]=Q.value)})}),e.querySelector("[data-save-energy]")?.addEventListener("click",()=>{!q||le||(ce=fe==="flat"?`能耗计费与气象口径已保存（面积 ${ie.billingArea} m² ｜ 综合电价 ¥${ie.tariffYuan}/kWh ｜ 因子 ${ie.carbonFactor}）。`:`峰平谷分时电价已保存（峰 ¥${ie.tariffPeak} / 平 ¥${ie.tariffFlat} / 谷 ¥${ie.tariffValley}）。`,re())}),e.querySelectorAll("[data-guard-field]").forEach(Q=>{Q.addEventListener("change",()=>{if(!q||le)return;const se=Q.dataset.guardField;se&&(K[se]=Q.value)})}),e.querySelector("[data-save-guard]")?.addEventListener("click",()=>{!q||le||(ce=`控制保护参数已保存（温区 ${K.minTemp}–${K.maxTemp}°C ｜ 超时 ${K.readbackTimeoutSec}s）。`,re())}),e.querySelectorAll("[data-auto-wo]").forEach(Q=>{Q.addEventListener("change",()=>{if(!q)return;const se=Q.dataset.autoWo;se&&(oe[se]=Q.value),ce="超时自动派单配置已更新。",re()})}),e.querySelectorAll("[data-toggle-autowo]").forEach(Q=>{Q.addEventListener("click",()=>{if(!q)return;const se=Q.dataset.toggleAutowo;se&&(oe[se]=!oe[se],ce="自动派单保护策略已更新。",re())})}),e.querySelector("[data-digest-time]")?.addEventListener("change",Q=>{q&&(ue.dailyDigestTime=Q.currentTarget.value,ce=`每日晨间简报发送时刻已更新为 ${ue.dailyDigestTime}。`,re())}),e.querySelectorAll("[data-notify-key]").forEach(Q=>{Q.addEventListener("click",()=>{if(!q)return;const se=Q.dataset.notifyKey;se&&(ue[se]=!ue[se],ce="消息通知偏好已更新。",re())})}),e.querySelectorAll("[data-toggle-nr]").forEach(Q=>{Q.addEventListener("click",()=>{if(!q)return;const se=je.find(Je=>Je.id===Q.dataset.toggleNr);se&&(se.enabled=!se.enabled,ce=`工作组「${se.groupName}」的分流推送规则已${se.enabled?"启用":"停用"}。`,re())})}),e.querySelector("[data-cal-start]")?.addEventListener("change",Q=>{q&&(f=Q.currentTarget.value)}),e.querySelector("[data-cal-end]")?.addEventListener("change",Q=>{q&&(S=Q.currentTarget.value)}),e.querySelector("[data-preview-impact]")?.addEventListener("click",async()=>{if(!_||!p)return;const Q=b,se=p;me="";try{const Je=await t.previewCalendarImpact(se,f,S);if(Q!==b||p!==se)return;te=Je,re()}catch(Je){if(Q!==b||p!==se)return;me=Je instanceof Error?Je.message:String(Je),re()}}),e.querySelector("[data-save-cal]")?.addEventListener("click",async()=>{if(!q||!p||w!==p||g.projectId!==p)return;const Q=b,se=p,Je=g.calendar.version;me="";try{const Me=await t.saveWorkCalendar(se,f,S,Je);if(Q!==b||p!==se)return;g={...g,calendar:{...Me,projectId:se}},f=Me.workdayStart,S=Me.workdayEnd,ce=`工作时间配置已保存至 v${Me.version}（工作日 ${Me.workdayStart}–${Me.workdayEnd}）`,te=[],re()}catch(Me){if(Q!==b||p!==se)return;me=Me instanceof Error?Me.message:String(Me),re()}}),e.querySelectorAll("[data-toggle-rule]").forEach(Q=>{Q.addEventListener("click",async()=>{if(!q||!p||w!==p||g.projectId!==p)return;const se=Q.dataset.toggleRule,Je=g.rules.find(z=>z.id===se);if(!Je)return;const Me=b,X=p;me="";try{if(await t.toggleRuntimeRule(se,Q.dataset.ruleNext==="true",Je.version),Me!==b||p!==X)return;const z=await t.getRuntimeSettings(X);if(Me!==b||p!==X)return;g={...z,projectId:X,calendar:{...z.calendar,projectId:X}},w=X,ce="策略状态与版本回执已更新。",re()}catch(z){if(Me!==b||p!==X)return;me=z instanceof Error?z.message:String(z),re()}})})}await Le(p,!1)}const fl="pacom.web.sidebar.collapsed",jd=`<svg class="pacom-logo-wordmark" role="img" aria-label="PACOM" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 50">
  <path fill="var(--pacom-brand)" d="M45,17C45,7.61,37.39,0,28,0H0l5,10h23c3.87,0,7,3.13,7,7s-3.13,7-7,7H0v26h10v-16h18c9.39,0,17-7.61,17-17Z"/>
  <polygon fill="var(--pacom-brand)" points="32.25 50 43.66 50 59.75 20.75 75.84 50 87.25 50 59.75 0 32.25 50"/>
  <polygon fill="var(--pacom-brand)" points="208.59 0 192.5 29.25 176.41 0 165 0 192.5 50 210 18.18 210 50 220 50 220 0 208.59 0"/>
  <path fill="var(--pacom-brand)" d="M146.75,0c-13.81,0-25,11.19-25,25s11.19,25,25,25,25-11.19,25-25S160.56,0,146.75,0ZM146.75,40c-8.28,0-15-6.72-15-15s6.72-15,15-15,15,6.72,15,15-6.72,15-15,15Z"/>
  <path fill="var(--pacom-brand)" d="M105.25,40c-8.28,0-15-6.72-15-15s6.72-15,15-15c6.06,0,11.44,2.36,14.81,6.01,1.16-3.28,2.94-6.26,5.19-8.82-5.15-4.45-12.21-7.19-20-7.19-13.81,0-25,11.19-25,25s11.19,25,25,25c7.79,0,14.85-2.74,20-7.19-2.25-2.56-4.03-5.54-5.19-8.82-3.37,3.65-8.75,6.01-14.81,6.01Z"/>
</svg>`,Ts=[{id:"home",label:xa.home,icon:"building-2"},{id:"analysis",label:xa.analysis,icon:"chart-column"},{id:"alarms",label:xa.alarms,icon:"triangle-alert"},{id:"scenes",label:xa.scenes,icon:"sparkles"},{id:"settings",label:xa.settings,icon:"settings-2"},{id:"deployment",label:xa.deployment,icon:"network"}];function Rs(){const e=window.location.hash.replace(/^#\/?/,"").split("?")[0]??"";return Object.hasOwn(xa,e)?e:"home"}function Ot(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}const wn=new WeakMap;function Cd(e){wn.get(e)?.()}async function qd(e,t,a,o,s,r){wn.get(e)?.(),e.classList.remove("bare-login");const{adapter:i,clear:d}=Dr(t);let v=a;const m=new Map;let c=Rs(),p=oa.persistent.getItem(fl)==="1";const w=/Mac|iPhone|iPad/.test(navigator.platform)?"⌘K":"Ctrl K",b=window.matchMedia("(max-width: 850px)");let k=!1,$=!1,g=!1,f="",S=!1,L=!1,te=!1;wn.set(e,()=>{te=!0,d(),wn.delete(e)});function pe(I){return v.orgId||v.orgName?[{id:v.orgId??"org-current",name:v.orgName??"当前机构",projectCount:I}]:v.scope.deploymentAccess==="project-directory"||I===0&&v.scope.allowedProjectIds.length===0?[]:[{id:"org-current",name:"当前机构",projectCount:I}]}const fe=()=>v.scope.deploymentAccess==="project-directory";let le=!fe()&&i.listOrganizations?await i.listOrganizations().catch(()=>pe(v.scope.allowedProjectIds.length)):pe(v.scope.allowedProjectIds.length);if(te)return;let ie=i.getActiveOrganizationId?.()||le[0]?.id||"",K="",oe=!1,ue=null,je=0,ce={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]};function me(I){return v.scope.visibleModules.includes(I)}function Le(){if(me(c))return;const I=Ts.find(ee=>me(ee.id));if(!I&&!me("account"))throw new Error("当前账号没有可访问的工作区。");c=I?.id??"account",history.replaceState(null,"","#"+c)}Le();function G(){return le.find(I=>I.id===ie)??le[0]??{id:v.orgId??"",name:v.orgName??"暂无机构信息",projectCount:0}}function re(I){if(i.mode==="demo"&&I.id==="org-gzlab")return'<span class="pacom-org-mark" aria-hidden="true"><img src="./media/gzlab-mark.svg" alt="" /></span>';const ee=I.name.slice(0,1)||"机";return`<span class="pacom-pop-avatar" style="width:24px; height:24px; font-size:12px; border-radius:6px;" aria-hidden="true">${Ot(ee)}</span>`}async function _(I,ee=q){if(!fe()&&i.listOrganizations){const Z=await i.listOrganizations().catch(()=>pe(I??v.scope.allowedProjectIds.length));if(ee!==q||L||te)return;le=Z,ie=i.getActiveOrganizationId?.()||le[0]?.id||""}else le=pe(I??v.scope.allowedProjectIds.length),ie=le[0]?.id??""}let q=0,B="loading",U=[],Y=[],ve=new Map;async function Ie(){if(L||te)return;const I=++q;B="loading";let ee=!1;const Z=de=>de.catch(()=>(ee=!0,[]));U=[],Y=[],ve=new Map,ce={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]};try{const de=Oa(await i.getSpatialTree(),v.scope);if(I!==q)return;const Be=new Map(de.projects.map(pt=>[pt.id,pt.name])),Ke=new Map(de.buildings.map(pt=>[pt.id,[Be.get(pt.projectId),pt.name].join(" / ")]));if(fe()){const pt=(vt,Jt,Pt,Kt,qt)=>({id:vt,title:Jt,category:Pt,hash:"#deployment?sec="+Kt+"&scope="+encodeURIComponent(qt)});Y=[...de.projects.map(vt=>pt(vt.id,vt.name,"项目","projects","project:"+vt.id)),...de.buildings.map(vt=>pt(vt.id,Ke.get(vt.id),"楼宇","buildings","building:"+vt.projectId+":"+vt.id)),...de.floors.map(vt=>{const Jt=de.buildings.find(Pt=>Pt.id===vt.buildingId);return pt(vt.id,Ke.get(Jt.id)+" / "+vt.name,"楼层","floors","floor:"+Jt.projectId+":"+Jt.id+":"+vt.id)})];return}Y=[...de.projects.map(pt=>({id:pt.id,title:pt.name,category:"项目",hash:"#home?project="+encodeURIComponent(pt.id)})),...de.buildings.map(pt=>({id:pt.id,title:Ke.get(pt.id),category:"楼宇",hash:"#home?building="+encodeURIComponent(pt.id)})),...de.floors.map(pt=>({id:pt.id,title:[Ke.get(pt.buildingId),pt.name].join(" / "),category:"楼层",hash:"#home?floor="+encodeURIComponent(pt.id)}))],se(),await _(de.projects.length,I);const Qe=[],Ct=[],Bt=[],Ye=[],Ce=new Map,Ve=[];for(let pt=0;pt<de.floors.length;pt+=6){if(I!==q)return;await Promise.all(de.floors.slice(pt,pt+6).map(async vt=>{const[Jt,Pt,Kt,qt]=await Promise.all([Z(i.getFloorDevices(vt.id)),me("alarms")?Z(i.listAlarms(vt.id)):[],me("alarms")?Z(i.listWorkOrders(vt.id)):[],me("scenes")?Z(i.listScenes(vt.id)):[]]),Nt=de.buildings.find(Dt=>Dt.id===vt.buildingId),Qt=[de.projects.find(Dt=>Dt.id===Nt?.projectId)?.name,Nt?.name,vt.name].filter(Boolean).join(" / ");if(me("deployment")){const Dt="#deployment?sec=floors&floor="+encodeURIComponent(vt.id);vt.plan&&Ve.push({id:vt.id,title:Qt+" · 楼层图",category:"图纸",hash:Dt});for(const Ut of i.listFloorDocs?await Z(i.listFloorDocs(vt.id)):[])Ve.push({id:Ut.id,title:Qt+" · "+Ut.name,category:Ut.category,hash:Dt+"&tab=docs"})}for(const Dt of Jt)Dt.floorId===vt.id&&(!v.scope.allowedZoneIds?.length||v.scope.allowedZoneIds.includes(Dt.logicalZoneId??""))&&(Qe.push(Dt),Ce.set(Dt.id,Qt));const Ia=Js(vt.id,v.scope,Jt,Pt,Kt);Ct.push(...Ia.alarms),Bt.push(...Ia.orders);const qa=new Set(Qe.map(Dt=>Dt.id));Ye.push(...qt.filter(Dt=>Dt.floorId===vt.id&&(!v.scope.allowedZoneIds?.length||Dt.actions.every(Ut=>qa.has(Ut.deviceId)))))}))}if(I!==q)return;U=Ve.sort((pt,vt)=>pt.title.localeCompare(vt.title,"zh-CN",{numeric:!0})),ve=Ce,ce={devices:Qe,zones:de.zones,alarms:Ct,workOrders:Bt,scenes:Ye},je=Ct.filter(pt=>pt.status==="active").length,V()}catch{ee=!0}finally{I===q&&(B=ee?"partial":"ready",se())}}function nt(){const I=Ts.filter(Z=>me(Z.id));let ee=!1;return I.map(Z=>`
        ${(Z.id==="settings"||Z.id==="deployment")&&!ee?(ee=!0,'<div class="pacom-nav-group-title">配置</div>'):""}
        <a class="pacom-nav-item" href="#${Z.id}" data-route="${Z.id}" aria-current="${c===Z.id?"page":"false"}" aria-label="${Z.label}" title="${Z.label}">
          ${Ae(Z.icon,16,"pacom-nav-icon")}
          <span class="pacom-nav-label">${Z.label}</span>
          ${Z.id==="alarms"&&je>0?`<span class="pacom-nav-count" title="待处理告警 ${je} 条">${je}</span>`:""}
        </a>`).join("")}function Q(){const I=K.trim().toLowerCase(),ee=Ts.filter(Ce=>me(Ce.id)),Z=I?ee.filter(Ce=>Ce.label.toLowerCase().includes(I)).slice(0,4):ee,de=I?ce.devices.filter(Ce=>`${Ce.name} ${Ce.id} ${Ce.category} ${ve.get(Ce.id)??""}`.toLowerCase().includes(I)).slice(0,5):ce.devices.slice(0,3),Be=I?ce.zones.filter(Ce=>Ce.name.toLowerCase().includes(I)).slice(0,3):[],Ke=me("alarms")?I?ce.alarms.filter(Ce=>`${Ce.title} ${Ce.message} ${Ce.id}`.toLowerCase().includes(I)).slice(0,4):ce.alarms.filter(Ce=>Ce.status==="active").slice(0,2):[],Qe=me("alarms")?I?ce.workOrders.filter(Ce=>`${Ce.title} ${Ce.id}`.toLowerCase().includes(I)).slice(0,3):[]:[],Ct=me("scenes")?I?ce.scenes.filter(Ce=>`${Ce.name} ${Ce.description}`.toLowerCase().includes(I)).slice(0,3):[]:[],Bt=me("deployment")?I?U.filter(Ce=>`${Ce.title} ${Ce.category}`.toLowerCase().includes(I)).slice(0,4):U.slice(0,2):[],Ye=[];if(I){const Ce=I.split(/\s+/),Ve=Y.filter(pt=>Ce.every(vt=>pt.title.toLowerCase().includes(vt))).slice(0,6);Ve.length&&Ye.push('<div class="pacom-search-group">项目、楼宇与楼层</div>'+Ve.map(pt=>`<button type="button" class="pacom-search-hit" data-search-hash="${Ot(pt.hash)}"><span>${Ot(pt.title)}</span><span class="pacom-badge pacom-badge--neutral">${pt.category}</span></button>`).join(""))}return de.length&&Ye.push(`<div class="pacom-search-group">${I?"设备（首页）":"常用设备直达"}</div>`+de.map(Ce=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?floor=${encodeURIComponent(Ce.floorId)}&amp;device=${encodeURIComponent(Ce.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Ot(Ce.name)}<small class="pacom-row-sub" style="display:block">${Ot(ve.get(Ce.id)??"")}</small></span><span class="pacom-badge ${Ce.connectivity==="online"?"pacom-badge--online":"pacom-badge--critical"}">${Ce.connectivity==="online"?"在线":"离线"}</span></button>`).join("")),Be.length&&Ye.push('<div class="pacom-search-group">功能区</div>'+Be.map(Ce=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?floor=${encodeURIComponent(Ce.floorId)}&amp;zone=${encodeURIComponent(Ce.id)}"><span>${Ot(Ce.name)}</span><span class="pacom-badge pacom-badge--neutral">区域</span></button>`).join("")),Ke.length&&Ye.push(`<div class="pacom-search-group">${I?"告警":"待处理告警"}</div>`+Ke.map(Ce=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?alarm=${encodeURIComponent(Ce.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Ot(Ce.title)}</span><span class="pacom-badge pacom-badge--warning">${Ce.status==="active"?"待处理":"已确认"}</span></button>`).join("")),Qe.length&&Ye.push('<div class="pacom-search-group">运维工单</div>'+Qe.map(Ce=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?wo=${encodeURIComponent(Ce.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Ot(Ce.title)}</span><span class="pacom-badge pacom-badge--accent">工单</span></button>`).join("")),Ct.length&&Ye.push('<div class="pacom-search-group">场景</div>'+Ct.map(Ce=>`<button type="button" class="pacom-search-hit" data-search-hash="#scenes"><span>${Ot(Ce.name)}</span><span class="pacom-badge pacom-badge--neutral">场景</span></button>`).join("")),Bt.length&&Ye.push('<div class="pacom-search-group">图纸与工程文档</div>'+Bt.map(Ce=>`<button type="button" class="pacom-search-hit" data-search-hash="${Ce.hash}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Ot(Ce.title)}</span><span class="pacom-badge pacom-badge--neutral">${Ot(Ce.category)}</span></button>`).join("")),Z.length&&Ye.push('<div class="pacom-search-group">工作区</div>'+Z.map(Ce=>`<button type="button" class="pacom-search-hit" data-search-hash="#${Ce.id}"><span style="display:inline-flex; align-items:center; gap:8px;">${Ae(Ce.icon,14)}${Ot(Ce.label)}</span><span class="pacom-badge pacom-badge--neutral">前往</span></button>`).join("")),B!=="ready"&&Ye.push(`<div class="pacom-nav-empty" role="status">${B==="loading"?"正在读取可访问的对象…":"部分搜索数据未能读取，仅显示已取得的结果。"}</div>`),Ye.length?Ye.join(""):`<div class="pacom-nav-empty">未找到与「${Ot(K)}」匹配的设备、区域、告警、工单或图纸</div>`}function se(){const I=e.querySelector('[data-role="cmd-body"]');if(!oe||!I)return;const ee=document.activeElement,Z=ee&&I.contains(ee)?ee.dataset.searchHash:void 0;I.innerHTML=Q(),Je(I),Z&&(I.querySelector(`[data-search-hash="${CSS.escape(Z)}"]`)??e.querySelector("[data-role=cmd-input]"))?.focus({preventScroll:!0})}function Je(I){I.querySelectorAll("[data-search-hash]").forEach(ee=>{ee.addEventListener("click",()=>{const Z=ee.dataset.searchHash||"#home";oe=!1,K="",z(),k=!1,window.location.hash===Z?(c=Rs(),M(!0)):window.location.hash=Z})})}function Me(){oe=!1,z();const I=b.matches&&!k?"mobile-menu-btn":"open-cmd";(ue?.isConnected?ue:e.querySelector(`[data-role="${I}"]`))?.focus(),ue=null}function X(){const I=document.activeElement;ue=I instanceof HTMLElement&&I!==document.body?I:null,$=!1,T(),oe=!0,z()}function z(){if(e.querySelector('[data-role="cmd-scrim"]')?.remove(),!oe)return;const I=document.createElement("div");I.className="pacom-cmd-scrim",I.dataset.role="cmd-scrim",I.innerHTML=`
      <div class="pacom-cmd-modal" role="dialog" aria-modal="true" aria-label="全局快速搜索">
        <div class="pacom-cmd-head">
          ${Ae("search",16)}
          <input class="pacom-cmd-input" name="cmdSearch" data-role="cmd-input" type="search" placeholder="搜索设备、空间、告警、工单、图纸或工作区…" value="${Ot(K)}" autocomplete="off" />
          <kbd class="pacom-kbd">Esc</kbd>
        </div>
        <div class="pacom-cmd-body" data-role="cmd-body">
          ${Q()}
        </div>
      </div>
    `,e.appendChild(I),I.addEventListener("click",de=>{de.target===I&&Me()});const ee=I.querySelector('[data-role="cmd-input"]'),Z=I.querySelector('[data-role="cmd-body"]');Z&&Je(Z),I.addEventListener("keydown",de=>{if(de.isComposing||de.keyCode===229)return;const Be=Array.from(I.querySelectorAll("[data-search-hash]")),Ke=Be.indexOf(document.activeElement);if(Be.length&&(de.key==="ArrowDown"||de.key==="ArrowUp"))de.preventDefault(),Be[de.key==="ArrowDown"?(Ke+1)%Be.length:Ke<=0?Be.length-1:Ke-1]?.focus();else if(de.key==="Tab"){const Qe=Be.at(-1)??ee;de.shiftKey&&document.activeElement===ee?(de.preventDefault(),Qe?.focus()):!de.shiftKey&&document.activeElement===Qe&&(de.preventDefault(),ee?.focus())}}),ee?.focus(),ee?.addEventListener("input",de=>{K=de.currentTarget.value,se()})}function ge(){return!fe()&&v.role==="org_admin"&&!!i.createOrganization}function Pe(){if(!$)return"";const I=v.displayName.slice(0,1)||"U",ee=ge();return`
      <div class="pacom-org-popover ${p?"is-collapsed-anchor":""}" role="menu" aria-label="机构与账户" data-role="org-popover">
        <div class="pacom-pop-section-label">切换机构</div>
        ${f?`<div class="pacom-alert-banner" role="alert" data-role="org-action-error" style="margin:6px 8px; padding:6px 8px; font-size:12px;">${Ot(f)}</div>`:""}
        ${le.length===0?'<div class="pacom-row-sub" style="padding:8px 10px;">当前会话未返回机构信息</div>':le.map(Z=>{const de=Z.id===ie;return`
                  <button type="button" class="pacom-pop-item pacom-pop-item--tall" role="menuitemradio" aria-checked="${de}" data-pop-org="${Ot(Z.id)}" ${S?"disabled":""}>
                    ${re(Z)}
                    <span class="pacom-pop-text">
                      <b>${Ot(Z.name)}</b>
                      <small>${Z.projectCount>0?`${Z.projectCount} 个项目`:"暂无项目"}</small>
                    </span>
                    ${de?Ae("check",16,"pacom-pop-check"):""}
                  </button>`}).join("")}
        ${ee?g?`
                <form data-create-org-form="1" style="padding:6px 8px; display:flex; gap:6px; align-items:center;">
                  <input class="pacom-input" name="orgName" placeholder="输入机构名称" style="height:30px; font-size:13px; flex:1; min-width:0;" required />
                  <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${S?"disabled":""}>创建</button>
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
          <span class="pacom-pop-avatar" aria-hidden="true">${Ot(I)}</span>
          <span class="pacom-pop-text">
            <b>${Ot(v.displayName)}</b>
            <small>${Ot(v.roleLabel)}</small>
          </span>
        </button>

        <hr class="pacom-pop-hr" />

        <button type="button" class="pacom-pop-item pacom-pop-item--danger" role="menuitem" data-pop-act="logout">
          <span class="pacom-pop-icon" aria-hidden="true">${Ae("log-out",16)}</span>
          <span class="pacom-pop-text">退出登录</span>
        </button>
      </div>
    `}let ne=null,ke=0,we=null;function Ge(){const I=e.querySelector(".pacom-skip-to-content");I&&(I.hidden=!we);const ee=b.matches&&we?e.querySelector(".pacom-mobile-bar"):we;r?.(ee)}function We(I){I.target instanceof HTMLElement&&(we=I.target,Ge())}function ze(){ke++,we=null,Ge(),ne?.(),ne=null}async function Oe(I){ze(),c!=="deployment"&&m.clear();const ee=ke,Z=new Proxy(i,{get(Be,Ke){const Qe=Reflect.get(Be,Ke);if(typeof Qe!="function")return Qe;const Ct=()=>{if(ee!==ke)throw new DOMException("工作区已关闭","AbortError")};return(...Bt)=>{Ct();const Ye=Qe.apply(Be,Bt);return Ye instanceof Promise?Ye.then(Ce=>(Ct(),Ce)):Ye}}}),de=Be=>{ee===ke?ne=Be??null:Be?.()};Le(),document.title=`${xa[c]} ｜ PACOM Station`;try{switch(c){case"home":de(await vd(I,Z,v));return;case"analysis":await ic(I,Z,v);return;case"alarms":await Gr(I,Z,v);return;case"scenes":de(await xd(I,Z,v));return;case"settings":await Id(I,Z,v);return;case"deployment":de(await cd(I,Z,v,G().name,Be=>{ee!==ke||te||L||(v=Be,s?.(Be),V(),Ie())},m));return;case"account":await Nr(I,Z,v,Be=>{ee===ke&&(v=Be,s?.(Be),V(),T())},R);return}}catch(Be){if(ee===ke)throw Be}}async function R(){$=!1,k=!1,oe=!1,ji(),y();try{await i.logout()}finally{window.location.hash="#login",o()}}function V(){const I=e.querySelector('[data-role="nav-list"]');if(!I)return;const ee=document.activeElement,Z=ee instanceof HTMLElement&&I.contains(ee)?ee.dataset.route:void 0;I.innerHTML=nt(),Z&&I.querySelector(`[data-route="${CSS.escape(Z)}"]`)?.focus({preventScroll:!0})}function T(){e.querySelector('[data-role="org-popover"]')?.remove();const I=e.querySelector('[data-role="org-menu-btn"]');if(I&&I.setAttribute("aria-expanded",String($)),!$)return;const ee=document.createElement("div");ee.innerHTML=Pe().trim();const Z=ee.firstElementChild;Z&&(e.appendChild(Z),D())}async function ye(I){if(!i.switchOrganization||S)return;S=!0,f="";const ee=on();let Z=!1;L=!0,m.clear(),s?.(null),q++,ze(),d(),$=!1,oe=!1,je=0,U=[],Y=[],ve.clear(),ce={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]},ji();const de=(Ke,Qe=!1)=>{te||(e.innerHTML=`<main class="pacom-shell" aria-label="切换机构"><p role="status">${Ot(Ke)}</p>${Qe?'<button class="pacom-btn" data-retry-session>重新读取机构权限</button><button class="pacom-btn" data-exit-session>退出登录</button>':""}</main>`,e.querySelector("[data-retry-session]")?.addEventListener("click",()=>void Be()),e.querySelector("[data-exit-session]")?.addEventListener("click",()=>void R()))},Be=async()=>{de("正在确认机构和访问范围…");try{const Ke=await i.getSession();if(te)return;if(!Ke){y(),window.location.hash="#login",o();return}if(Z&&(Ke.orgId??(i.mode==="demo"?i.getActiveOrganizationId?.():""))!==I)throw new Error("会话尚未确认目标机构，请重新读取。");const[Qe,Ct]=await Promise.all([i.getSpatialTree(),i.listOrganizations?.()]);if(te)return;v=Ke,s?.(Ke),le=Ct??pe(Qe.projects.length),ie=Ke.orgId??i.getActiveOrganizationId?.()??"",an({level:"all-projects"}),L=!1,S=!1,k=!1,g=!1,c="home",history.replaceState(null,"","#home"),await M(!0),Ie()}catch(Ke){de(Ke instanceof Error?Ke.message:"机构权限加载失败。",!0)}};de("正在切换机构…");try{await i.switchOrganization(I),Z=!0,te||await Be()}catch(Ke){if(te)return;typeof Ke=="object"&&Ke!==null&&"status"in Ke&&Ke.status===403?(L=!1,S=!1,$=!0,f=Ke instanceof Error?Ke.message:"无权切换机构",s?.(v),an(ee),await M(!0),Ie()):de(Ke instanceof Error?Ke.message:"未能确认机构切换结果。",!0)}}function D(){e.querySelectorAll("[data-pop-org]").forEach(I=>{I.addEventListener("click",()=>{const ee=I.dataset.popOrg;if(ee){if(ee===ie){$=!1,f="",T();return}ye(ee)}})}),e.querySelector('[data-pop-act="toggle-new-org"]')?.addEventListener("click",I=>{I.stopPropagation(),f="",g=!g,T(),g&&e.querySelector('[data-create-org-form] input[name="orgName"]')?.focus()}),e.querySelector("[data-create-org-form]")?.addEventListener("submit",async I=>{if(I.preventDefault(),!ge()||!i.createOrganization||S)return;const ee=new FormData(I.currentTarget),Z=String(ee.get("orgName")??"").trim();if(!Z)return;S=!0,f="",T();let de;try{de=await i.createOrganization(Z)}catch(Be){S=!1,f=Be instanceof Error&&Be.message.trim()?Be.message.trim():"新建机构失败，请稍后重试。",T();return}S=!1,await ye(de.id)}),e.querySelectorAll('[data-pop-act="go-account"]').forEach(I=>{I.addEventListener("click",()=>{$=!1,g=!1,k=!1,c="account",window.location.hash==="#account"?M(!0):window.location.hash="#account"})}),e.querySelector('[data-pop-act="logout"]')?.addEventListener("click",()=>{R()})}async function M(I){if(L||te)return;const ee=e.querySelector('[data-role="main-stage"]');if(!I&&ee){const de=e.querySelector(".pacom-nav-rail");de&&(de.classList.toggle("is-collapsed",p&&!b.matches),de.classList.toggle("is-mobile-open",k),de.inert=b.matches&&!k);const Be=e.querySelector('[data-role="mobile-scrim"]');Be&&Be.classList.toggle("is-open",k),e.querySelector('[data-role="mobile-menu-btn"]')?.setAttribute("aria-expanded",String(k)),T();return}e.innerHTML=`
      <div class="pacom-app-frame">
        <a class="pacom-skip-to-content" href="#${c}-content" hidden>跳至${c==="deployment"?"部署":xa[c]}正文</a>
        <header class="pacom-mobile-bar">
          <button type="button" class="pacom-mobile-menu-btn" data-role="mobile-menu-btn" aria-controls="pacom-primary-nav" aria-expanded="${k}" aria-label="打开导航菜单">
            ${Ae("menu",20)}
          </button>
          <h1 class="pacom-mobile-title">${xa[c]}</h1>
          <span class="pacom-badge pacom-badge--neutral">${Ot(v.roleLabel)}</span>
        </header>

        <div class="pacom-mobile-scrim ${k?"is-open":""}" data-role="mobile-scrim"></div>

        <aside id="pacom-primary-nav" class="pacom-nav-rail ${p&&!b.matches?"is-collapsed":""} ${k?"is-mobile-open":""}" aria-label="主导航" ${b.matches&&!k?"inert":""}>
          <div class="pacom-nav-brand">
            <div class="pacom-nav-logo">${jd}</div>
            <button type="button" class="pacom-collapse-btn" data-role="toggle-sidebar" title="${p?"展开侧栏":"收起侧栏"}" aria-label="${p?"展开侧栏":"收起侧栏"}">
              ${Ae("panel-left",16)}
            </button>
          </div>

          <button type="button" class="pacom-search-trigger" data-role="open-cmd" title="全局快速搜索（${w}）" aria-keyshortcuts="Meta+K Control+K" aria-label="打开全局快速搜索">
            ${Ae("search",16,"pacom-nav-icon")}
            <span class="pacom-search-trigger-label">搜索</span>
            <kbd class="pacom-kbd">${w}</kbd>
          </button>

          <nav class="pacom-nav-list" data-role="nav-list">
            ${nt()}
          </nav>

          <div class="pacom-nav-footer">
            <button type="button" class="pacom-org-btn ${c==="account"?"is-active":""}" data-role="org-menu-btn" aria-haspopup="menu" aria-expanded="${$}" aria-label="${Ot(G().name)}，机构与账户" title="${Ot(G().name)} ｜ ${Ot(v.displayName)}">
              ${re(G())}
              <span class="pacom-org-name">${Ot(G().name)}</span>
              ${Ae("chevrons-up-down",14,"pacom-org-arrows")}
            </button>
          </div>
        </aside>

        <div class="pacom-main-stage" data-role="main-stage"></div>
      </div>
    `,e.querySelector('[data-role="toggle-sidebar"]')?.addEventListener("click",()=>{p=!p,$=!1,oa.persistent.setItem(fl,p?"1":"0");const de=e.querySelector(".pacom-nav-rail"),Be=e.querySelector('[data-role="toggle-sidebar"]');de&&de.classList.toggle("is-collapsed",p),Be&&(Be.title=p?"展开侧栏":"收起侧栏",Be.setAttribute("aria-label",Be.title),Be.innerHTML=Ae("panel-left",16)),T()}),e.querySelector('[data-role="open-cmd"]')?.addEventListener("click",X),e.querySelector('[data-role="mobile-menu-btn"]')?.addEventListener("click",()=>{k=!k,M(!1)}),e.querySelector('[data-role="mobile-scrim"]')?.addEventListener("click",()=>{k=!1,$=!1,M(!1)}),e.querySelector('[data-role="org-menu-btn"]')?.addEventListener("click",de=>{de.stopPropagation(),$=!$,$||(f=""),T()}),e.querySelector('[data-role="nav-list"]')?.addEventListener("click",de=>{if(de.button!==0||de.ctrlKey||de.metaKey||de.shiftKey||de.altKey)return;const Be=de.target instanceof Element?de.target.closest("a[data-route]"):null;Be?.dataset.route===c&&(k&&Be.hash!==window.location.hash||(de.preventDefault(),k&&(k=!1,M(!1),e.querySelector('[data-role="mobile-menu-btn"]')?.focus())))}),e.querySelector(".pacom-skip-to-content")?.addEventListener("click",de=>{de.preventDefault(),k&&(k=!1,M(!1));const Be=e.querySelector(".pacom-workspace-content");Be&&(Be.scrollTop=0,Be.focus())}),T(),z();const Z=e.querySelector('[data-role="main-stage"]');Z&&await Oe(Z)}const ae=I=>{const ee=I.target;$&&!ee?.closest('[data-role="org-popover"]')&&!ee?.closest('[data-role="org-menu-btn"]')&&($=!1,f="",T())},Ue=I=>{if(I.isComposing||I.keyCode===229||L||te)return;const ee=(I.metaKey||I.ctrlKey)&&I.key.toLowerCase()==="k";if(document.querySelector("dialog:modal")){ee&&I.preventDefault();return}if(ee){I.preventDefault(),oe?Me():X();return}I.key==="Escape"&&(oe?(I.preventDefault(),I.stopImmediatePropagation(),Me()):$?(I.preventDefault(),I.stopImmediatePropagation(),$=!1,f="",T(),e.querySelector('[data-role="org-menu-btn"]')?.focus()):k&&(I.preventDefault(),I.stopImmediatePropagation(),k=!1,M(!1),e.querySelector('[data-role="mobile-menu-btn"]')?.focus()))},qe=()=>{if(L||te)return;d(),c=Rs(),$=!1,k=!1,oe=!1,M(!0),Ie()},at=()=>{k=!1,Ge(),M(!1)};function y(){te=!0,m.clear(),q++,ze(),d(),e.removeEventListener("pacom-workspace-header",We),document.removeEventListener("click",ae),document.removeEventListener("keydown",Ue,!0),b.removeEventListener("change",at),window.removeEventListener("hashchange",qe),wn.get(e)===y&&wn.delete(e)}wn.set(e,y),e.addEventListener("pacom-workspace-header",We),document.addEventListener("click",ae),document.addEventListener("keydown",Ue,!0),b.addEventListener("change",at),window.addEventListener("hashchange",qe),await M(!0),Ie()}const za=["password","sms"];function Bs(e){const t=fs(e);return t==="cn"||t==="phone"}const fo=new WeakMap;function Ad(e){fo.get(e)?.()}function Md(e,t,a,o){fo.get(e)?.(),e.classList.add("bare-login"),document.title="登录 ｜ PACOM Station";const s=t.passwordLoginOnly===!0,r=s?"平台账号":"电子邮箱或手机号码",i=typeof a=="function"?void 0:a.reconnect;let d=!1,v=!1,m=(o?.prefillAccount??"").trim(),c="",p=Bs(m)?m:"",w="",b=!1,k=(o?.notice??"").trim(),$={},g="",f=!1,S="",L=0,te=null,pe=0,fe=null,le=1,ie="",K="",oe="",ue="",je=!1,ce=!1,me={},Le="",G=0,re=null,_=0,q=null,B=null,U=null,Y=null,ve=!1;const Ie=Rl();function nt(M){if(M.key==="Escape"){if(Ie.isOpen()){M.preventDefault(),Ie.close(!0);return}fe&&(M.preventDefault(),ze())}}function Q(){L=0,te!==null&&(window.clearInterval(te),te=null)}function se(){G=0,re!==null&&(window.clearInterval(re),re=null)}function Je(){B?.(),B=null,U?.(),U=null}function Me(){ve=!0,Y?.(),Y=null,Je(),Ie.destroy(),Q(),se(),document.removeEventListener("keydown",nt),e.classList.remove("bare-login"),fo.get(e)===Me&&fo.delete(e)}document.addEventListener("keydown",nt),fo.set(e,Me);function X(M=60){Q(),L=M,te=window.setInterval(()=>{L-=1,L<=0&&Q();const ae=e.querySelector('[data-act="send-sms"]');ae&&(ae.disabled=L>0,ae.textContent=L>0?`${L} 秒后重发`:S?"重新获取":"获取验证码")},1e3)}function z(M=60){se(),G=M,re=window.setInterval(()=>{G-=1,G<=0&&se();const ae=e.querySelector('[data-act="reset-resend"]');ae&&(ae.disabled=G>0||ce,ae.textContent=G>0?`${G} 秒后重发`:"重新获取")},1e3)}function ge(M){k=M.trim();const ae=e.querySelector('[data-role="login-notice"]');if(!k){ae?.remove();return}if(ae){const qe=ae.querySelector("span");qe&&(qe.textContent=k);return}const Ue=e.querySelector(".au-h1");Ue&&Ue.insertAdjacentHTML("afterend",`<div class="au-notice-soft au-login-notice" data-role="login-notice" role="status">${uo}<span>${n(k)}</span></div>`)}function Pe(){const M=e.querySelector("#au-login-ferr");if(M)if(g){M.hidden=!1;const ae=M.querySelector('[data-role="ferr-text"]');ae&&(ae.textContent=g)}else M.hidden=!0}function ne(M){const ae=e.querySelector(`.au-field[data-f="${M}"]`),Ue=e.querySelector(`#au-${M}`),qe=e.querySelector(`#au-${M}-err`),at=$[M]??"";ae?.classList.toggle("bad",!!at),Ue?.setAttribute("aria-invalid",at?"true":"false"),qe&&(qe.textContent=at)}function ke(M,ae){const Ue=M.querySelector(`.au-field[data-f="${ae}"]`),qe=M.querySelector(`#au-${ae}`),at=M.querySelector(`#au-${ae}-err`),y=me[ae]??"";Ue?.classList.toggle("bad",!!y),qe?.setAttribute("aria-invalid",y?"true":"false"),at&&(at.textContent=y)}function we(M){const ae=M.querySelector("#au-rs-ferr");if(ae)if(Le){ae.hidden=!1;const Ue=ae.querySelector('[data-role="rs-ferr-text"]');Ue&&(Ue.textContent=Le)}else ae.hidden=!0}function Ge(){const M=e.querySelector('form[data-form="login"] fieldset'),ae=e.querySelector('form[data-form="login"] button[type="submit"]');M&&(M.disabled=f),ae&&(ae.disabled=f,ae.innerHTML=f?'<span class="au-spinner" aria-hidden="true"></span><span>正在登录…</span>':"<span>登录</span>")}function We(M,ae){Ie.close(!1),q=ae??(document.activeElement instanceof HTMLElement?document.activeElement:null),fe=M,V(),M==="reset"?e.querySelector(le===1?"#au-rs_id":"#au-rs_code")?.focus():e.querySelector('[data-role="modal-host"] .au-account-dlg')?.focus()}function ze(M=!0){if(!fe)return;Ie.close(!1),fe=null,_+=1,ce=!1,se(),Je(),V();const ae=q;q=null,M&&ae&&document.contains(ae)&&ae.focus({preventScroll:!0})}function Oe(M){const ae=M?"au-account-scrim is-no-anim":"au-account-scrim";if(le===1){const qe=ie.trim().length>0&&!ce;return`
        <div class="${ae}" data-role="modal-scrim">
          <section class="au-account-dlg au-reset-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
            <div class="dh">
              <h2 id="au-dlg-title">重置密码</h2>
              <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${ko}</button>
            </div>
            <div class="db">
              <p class="au-dlead">输入注册时使用的电子邮箱或手机号码，验证后即可设置新密码。</p>
              <form id="au-reset-form" novalidate>
                <fieldset ${ce?"disabled":""}>
                  <div class="au-field ${me.rs_id?"bad":""}" data-f="rs_id">
                    <div class="au-lab"><label for="au-rs_id">电子邮箱或手机号码</label></div>
                    <div class="au-ctl">
                      <input id="au-rs_id" name="rs_id" class="au-in" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(ie)}" aria-invalid="${me.rs_id?"true":"false"}" />
                    </div>
                    <p class="au-err" id="au-rs_id-err" aria-live="polite">${n(me.rs_id??"")}</p>
                  </div>
                  <div class="au-ferr" id="au-rs-ferr" role="alert" ${Le?"":"hidden"}>
                    ${Ya}
                    <span data-role="rs-ferr-text">${n(Le)}</span>
                  </div>
                </fieldset>
              </form>
            </div>
            <div class="df">
              <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">取消</button>
              <button type="submit" form="au-reset-form" class="au-dlg-btn au-dlg-btn--primary" data-role="reset-submit" ${qe?"":"disabled"}>
                ${ce?'<span class="au-spinner" aria-hidden="true"></span><span>发送中…</span>':"<span>发送验证码</span>"}
              </button>
            </div>
          </section>
        </div>
      `}return`
      <div class="${ae}" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">重置密码</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${ko}</button>
          </div>
          <div class="db">
            <div class="au-notice-soft au-reset-step-notice" role="status" aria-live="polite">
              <span class="au-notice-main">${uo}<span>如该账户已注册，验证码已发送至 ${n(K)}</span></span>
              <button type="button" class="au-notice-action" data-act="reset-back-step1" ${ce?"disabled":""}>更换账户</button>
            </div>
            <form id="au-reset-confirm-form" novalidate>
              <fieldset ${ce?"disabled":""}>
                <div class="au-field ${me.rs_code?"bad":""}" data-f="rs_code">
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
                    <input id="au-rs_code" name="rs_code" class="au-in has-code-btn" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(oe)}" aria-invalid="${me.rs_code?"true":"false"}" />
                    <button type="button" class="au-suffix au-getcode" data-act="reset-resend" ${G>0||ce?"disabled":""}>
                      ${G>0?`${G} 秒后重发`:"重新获取"}
                    </button>
                  </div>
                  <p class="au-err" id="au-rs_code-err" aria-live="polite">${n(me.rs_code??"")}</p>
                </div>

                <div class="au-field ${me.rs_pwd?"bad":""}" data-f="rs_pwd">
                  <div class="au-lab">
                    <span class="au-lab-group">
                      <label for="au-rs_pwd">设置新密码</label>
                      ${Nn("au-rs-pwd-info","设置新密码说明",Ws)}
                    </span>
                  </div>
                  <div class="au-ctl">
                    <input id="au-rs_pwd" name="rs_pwd" class="au-in has-suffix" type="${je?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(ue)}" aria-invalid="${me.rs_pwd?"true":"false"}" />
                    <button type="button" class="au-suffix au-eye" data-act="reset-toggle-eye" aria-controls="au-rs_pwd" aria-label="${je?"隐藏密码":"显示密码"}">
                      ${je?Qa:Ja}
                    </button>
                  </div>
                  <p class="au-err" id="au-rs_pwd-err" aria-live="polite">${n(me.rs_pwd??"")}</p>
                </div>

                <div class="au-ferr" id="au-rs-ferr" role="alert" ${Le?"":"hidden"}>
                  ${Ya}
                  <span data-role="rs-ferr-text">${n(Le)}</span>
                </div>
              </fieldset>
            </form>
          </div>
          <div class="df">
            <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">取消</button>
            <button type="submit" form="au-reset-confirm-form" class="au-dlg-btn au-dlg-btn--primary" data-role="reset-confirm" ${ce?"disabled":""}>
              ${ce?'<span class="au-spinner" aria-hidden="true"></span><span>正在重置…</span>':"<span>确认重置</span>"}
            </button>
          </div>
        </section>
      </div>
    `}function R(M){return fe?fe==="reset"?Oe(M):fe==="contact"?Tl():"":""}function V(){const M=e.querySelector('[data-role="modal-host"]');if(!M)return;const ae=M.childElementCount>0;if(Je(),Ie.close(!1),M.innerHTML=R(ae),!fe)return;Ie.bind(M),B=Nl(M.querySelector(".au-account-dlg")),U=Ol(M),M.querySelectorAll('[data-act="close-modal"]').forEach(I=>{I.addEventListener("click",()=>ze())}),M.querySelector('[data-role="modal-scrim"]')?.addEventListener("click",I=>{I.target===I.currentTarget&&ze()});const Ue=M.querySelector("#au-rs_id"),qe=M.querySelector('[data-role="reset-submit"]');Ue?.addEventListener("input",()=>{ie=Ue.value,qe&&(qe.disabled=ie.trim().length===0||ce),(me.rs_id||Le)&&(delete me.rs_id,Le="",ke(M,"rs_id"),we(M))}),M.querySelector("#au-reset-form")?.addEventListener("submit",async I=>{if(I.preventDefault(),ce)return;me={},Le="";const ee=Rt(Ue?.value??ie);ie=ee;const Z=Jo(ee);if(Z){me.rs_id=Z,ke(M,"rs_id"),Ue?.focus({preventScroll:!0});return}const de=++_;ce=!0,V();try{const Be=await t.sendVerificationCode({target:ee,purpose:"reset"});if(ve||fe!=="reset"||de!==_)return;ce=!1,K=Be.maskedTarget||Xa(ee),oe="",ue="",me={},Le="",le=2,z(Be.cooldownSeconds||60),V(),e.querySelector("#au-rs_code")?.focus({preventScroll:!0})}catch(Be){if(ve||fe!=="reset"||de!==_)return;ce=!1,Le=Be instanceof Error?Be.message:"暂时无法发送验证码，请稍后再试。",V(),e.querySelector("#au-rs_id")?.focus({preventScroll:!0})}}),M.querySelector('[data-act="reset-back-step1"]')?.addEventListener("click",()=>{ce||(_+=1,se(),le=1,oe="",ue="",me={},Le="",V(),e.querySelector("#au-rs_id")?.focus({preventScroll:!0}))});const at=M.querySelector("#au-rs_code"),y=M.querySelector("#au-rs_pwd");at?.addEventListener("input",()=>{oe=at.value.replace(/\D/g,"").slice(0,6),at.value=oe,(me.rs_code||Le)&&(delete me.rs_code,Le="",ke(M,"rs_code"),we(M))}),y?.addEventListener("input",()=>{ue=y.value,(me.rs_pwd||Le)&&(delete me.rs_pwd,Le="",ke(M,"rs_pwd"),we(M))}),M.querySelector('[data-act="reset-toggle-eye"]')?.addEventListener("click",I=>{je=!je;const ee=I.currentTarget;if(y){const Z=y.selectionStart,de=y.selectionEnd;y.type=je?"text":"password",y.focus({preventScroll:!0}),Z!==null&&de!==null&&y.setSelectionRange(Z,de)}ee.setAttribute("aria-label",je?"隐藏密码":"显示密码"),ee.innerHTML=je?Qa:Ja}),M.querySelector('[data-act="reset-resend"]')?.addEventListener("click",async()=>{if(G>0||ce)return;const I=Rt(ie),ee=++_,Z=M.querySelector('[data-act="reset-resend"]');Z&&(Z.disabled=!0,Z.textContent="发送中…"),Le="",we(M);try{const de=await t.sendVerificationCode({target:I,purpose:"reset"});if(ve||fe!=="reset"||le!==2||ee!==_)return;K=de.maskedTarget||Xa(I),z(de.cooldownSeconds||60),Z&&(Z.disabled=!0,Z.textContent=`${G} 秒后重发`),at?.focus({preventScroll:!0})}catch(de){if(ve||fe!=="reset"||le!==2||ee!==_)return;Z&&(Z.disabled=!1,Z.textContent="重新获取"),Le=de instanceof Error?de.message:"暂时无法发送验证码，请稍后再试。",we(M)}}),M.querySelector("#au-reset-confirm-form")?.addEventListener("submit",async I=>{if(I.preventDefault(),ce)return;me={},Le="",/^\d{6}$/.test(oe.trim())||(me.rs_code="请输入 6 位验证码");const ee=Zs(ue);if(ee&&(me.rs_pwd=ee),ke(M,"rs_code"),ke(M,"rs_pwd"),we(M),Object.keys(me).length>0){const de=Object.keys(me)[0];M.querySelector(`#au-${de}`)?.focus({preventScroll:!0});return}const Z=Rt(ie);ce=!0,V();try{if(await t.confirmPasswordReset({account:Z,verificationCode:oe.trim(),newPassword:ue}),ve)return;ze(!1),m=Z,c="",Bs(Z)&&(p=Z),g="",$={},d?ye("password",!1):(T(),Pe()),ge("密码已重置，请使用新密码登录"),e.querySelector("#au-pwd")?.focus({preventScroll:!0})}catch(de){if(ve||fe!=="reset")return;ce=!1,Le=de instanceof Error?de.message:"验证码不正确或已过期，请检查后重试。",V(),e.querySelector("#au-rs_code")?.focus({preventScroll:!0})}})}function T(){Ie.close(!1);const M=`
      <span data-role="login-novcode-wrap" ${S?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-login-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-login-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-login-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `,ae=d?`
        <div class="au-field ${$.sphone?"bad":""}" data-f="sphone">
          <div class="au-lab"><label for="au-sphone">手机号码</label></div>
          <div class="au-ctl">
            <input id="au-sphone" name="sphone" class="au-in has-code-btn" type="tel" inputmode="tel" autocomplete="tel" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(p)}" aria-invalid="${$.sphone?"true":"false"}" />
            <button type="button" class="au-suffix au-getcode" data-act="send-sms" ${L>0?"disabled":""}>
              ${L>0?`${L} 秒后重发`:S?"重新获取":"获取验证码"}
            </button>
          </div>
          <p class="au-err" id="au-sphone-err" aria-live="polite">${n($.sphone??"")}</p>
          <p class="au-hint" id="au-sphone-hint" role="status" aria-live="polite">${S?`验证码已发送至 ${n(S)}`:""}</p>
        </div>
      `:`
        <div class="au-field ${$.id?"bad":""}" data-f="id">
          <div class="au-lab"><label for="au-id">${r}</label></div>
          <div class="au-ctl">
            <input id="au-id" name="id" class="au-in" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(m)}" aria-invalid="${$.id?"true":"false"}" />
          </div>
          <p class="au-err" id="au-id-err" aria-live="polite">${n($.id??"")}</p>
        </div>
      `,Ue=d?`
        <div class="au-field ${$.scode?"bad":""}" data-f="scode">
          <div class="au-lab">
            <label for="au-scode">短信验证码</label>
            ${M}
          </div>
          <div class="au-ctl">
            <input id="au-scode" name="scode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(w)}" aria-invalid="${$.scode?"true":"false"}" />
          </div>
          <p class="au-err" id="au-scode-err" aria-live="polite">${n($.scode??"")}</p>
        </div>
      `:`
        <div class="au-field ${$.pwd?"bad":""}" data-f="pwd">
          <div class="au-lab">
            <label for="au-pwd">密码</label>
            ${s?"":'<button type="button" class="au-textbtn au-login-forgot" data-act="open-reset"><span>忘记密码？</span></button>'}
          </div>
          <div class="au-ctl">
            <input id="au-pwd" name="pwd" class="au-in has-suffix" type="${v?"text":"password"}" autocomplete="current-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(c)}" aria-invalid="${$.pwd?"true":"false"}" />
            <button type="button" class="au-suffix au-eye" data-act="toggle-eye" aria-controls="au-pwd" aria-label="${v?"隐藏密码":"显示密码"}">
              ${v?Qa:Ja}
            </button>
          </div>
          <p class="au-err" id="au-pwd-err" aria-live="polite">${n($.pwd??"")}</p>
        </div>
      `,qe=e.querySelector('[data-role="fields-host"]');if(qe){if(s?(qe.removeAttribute("role"),qe.removeAttribute("aria-labelledby")):qe.setAttribute("aria-labelledby",d?"au-tab-sms":"au-tab-password"),qe.innerHTML=`${ae}${Ue}`,i){qe.querySelectorAll("input").forEach(at=>{at.readOnly=!0}),qe.querySelectorAll("button").forEach(at=>{at.disabled=!0});return}D(qe)}}function ye(M,ae=!1){const Ue=M==="sms";d===Ue||f||(Ue&&!p.trim()&&Bs(m)?p=m.trim():!Ue&&!m.trim()&&p.trim()&&(m=p.trim()),d=Ue,$={},g="",e.querySelectorAll('[data-act="switch-mode"]').forEach(qe=>{const at=qe.dataset.mode===M;qe.setAttribute("aria-selected",String(at)),qe.tabIndex=at?0:-1,at&&ae&&qe.focus({preventScroll:!0})}),Gn(e),T(),Pe(),ae||(d?S?e.querySelector("#au-scode")?.focus({preventScroll:!0}):p.trim()?e.querySelector('[data-act="send-sms"]')?.focus({preventScroll:!0}):e.querySelector("#au-sphone")?.focus({preventScroll:!0}):e.querySelector(m.trim()?"#au-pwd":"#au-id")?.focus({preventScroll:!0})))}function D(M){Ie.bind(M);const ae=M.querySelector("#au-id"),Ue=M.querySelector("#au-pwd"),qe=M.querySelector("#au-sphone"),at=M.querySelector("#au-scode");ae?.addEventListener("input",()=>{m=ae.value,($.id||g)&&(delete $.id,g="",ne("id"),Pe())}),Ue?.addEventListener("input",()=>{c=Ue.value,($.pwd||g)&&(delete $.pwd,g="",ne("pwd"),Pe())}),qe?.addEventListener("input",()=>{if(p=qe.value,pe+=1,S||L>0){S="",Q();const y=M.querySelector("#au-sphone-hint");y&&(y.textContent="");const I=M.querySelector('[data-role="login-novcode-wrap"]');I&&(I.hidden=!0),Ie.close(!1);const ee=M.querySelector('[data-act="send-sms"]');ee&&(ee.disabled=!1,ee.textContent="获取验证码")}($.sphone||g)&&(delete $.sphone,g="",ne("sphone"),Pe())}),at?.addEventListener("input",()=>{w=at.value.replace(/\D/g,"").slice(0,6),at.value=w,($.scode||g)&&(delete $.scode,g="",ne("scode"),Pe())}),M.querySelector('[data-act="toggle-eye"]')?.addEventListener("click",y=>{v=!v;const I=y.currentTarget,ee=M.querySelector("#au-pwd");if(ee){const Z=ee.selectionStart,de=ee.selectionEnd;ee.type=v?"text":"password",ee.focus({preventScroll:!0}),Z!==null&&de!==null&&ee.setSelectionRange(Z,de)}I.setAttribute("aria-label",v?"隐藏密码":"显示密码"),I.innerHTML=v?Qa:Ja}),M.querySelector('[data-act="send-sms"]')?.addEventListener("click",async()=>{const y=Ka(p);if(y){$={...$,sphone:y},ne("sphone"),M.querySelector("#au-sphone")?.focus({preventScroll:!0});return}delete $.sphone,ne("sphone");const I=Rt(p),ee=++pe,Z=M.querySelector('[data-act="send-sms"]');Z&&(Z.disabled=!0,Z.textContent="发送中…");try{const de=await t.sendVerificationCode({target:I,purpose:"login"});if(ve||ee!==pe||Rt(p)!==I)return;S=de.maskedTarget||Xa(I);const Be=M.querySelector("#au-sphone-hint");Be&&(Be.textContent=`验证码已发送至 ${S}`);const Ke=M.querySelector('[data-role="login-novcode-wrap"]');Ke&&(Ke.hidden=!1),X(de.cooldownSeconds||60),Z&&(Z.disabled=!0,Z.textContent=`${L} 秒后重发`),M.querySelector("#au-scode")?.focus({preventScroll:!0})}catch(de){if(ve||ee!==pe||Rt(p)!==I)return;Z&&(Z.disabled=!1,Z.textContent=S?"重新获取":"获取验证码"),g=de instanceof Error?de.message:"暂时无法发送验证码，请稍后再试。",Pe()}}),M.querySelector('[data-act="open-reset"]')?.addEventListener("click",y=>{le=1,ie=(d?p:m).trim(),K="",oe="",ue="",je=!1,ce=!1,me={},Le="",se(),We("reset",y.currentTarget)})}e.innerHTML=`
    <div class="au au-split">
      <section class="au-left">
        <div class="au-center">
          <main class="au-group">
            <div class="au-logo">${Ml}</div>
            <h1 class="au-h1">登录</h1>
            ${i?`<div class="au-notice-soft au-reset-step-notice" data-role="auth-unavailable">
              <span class="au-notice-main" role="status">${uo}<span>认证服务暂不可用，请重新连接后登录。</span></span>
              <button type="button" class="au-notice-action" data-act="reconnect-auth">重新连接</button>
            </div>`:""}
            ${k?`<div class="au-notice-soft au-login-notice" data-role="login-notice" role="status">${uo}<span>${n(k)}</span></div>`:""}
            ${s?"":`<div class="au-mode-seg" role="tablist" aria-label="登录方式" data-role="mode-seg">
              <button type="button" role="tab" aria-selected="true" tabindex="0" class="au-mode-tab" data-act="switch-mode" data-mode="password" id="au-tab-password" aria-controls="au-login-panel">密码登录</button>
              <button type="button" role="tab" aria-selected="false" tabindex="-1" class="au-mode-tab" data-act="switch-mode" data-mode="sms" id="au-tab-sms" aria-controls="au-login-panel">短信登录</button>
            </div>`}
            <form data-form="login" novalidate>
              <fieldset>
                <div data-role="fields-host" role="tabpanel" id="au-login-panel" aria-labelledby="au-tab-password"></div>
                <div class="au-ferr" id="au-login-ferr" role="alert" hidden>
                  ${Ya}
                  <span data-role="ferr-text"></span>
                </div>
                <label class="au-check au-keep-login" data-f="keep">
                  <input type="checkbox" name="keep" ${i?"disabled":""} />
                  <span>30 天内保持登录</span>
                </label>
                <button type="submit" class="au-primary" ${i?"disabled":""}>
                  <span>登录</span>
                </button>
              </fieldset>
            </form>
            ${s?"":`<div class="au-login-actions">
              <div class="au-login-divider" aria-hidden="true"></div>
              <p class="au-noacct">
                没有账户？<button type="button" class="au-inline" data-act="open-register" ${i?"disabled":""}>注册</button>
              </p>
            </div>`}
          </main>
        </div>
        ${zl()}
      </section>
      <aside class="au-art" aria-hidden="true">
        <div class="au-art-frame">
          <img src="./media/auth-hero.webp" alt="" />
        </div>
      </aside>
    </div>
    <div data-role="modal-host"></div>
  `,i&&e.querySelector('[data-act="reconnect-auth"]')?.addEventListener("click",i,{once:!0}),e.querySelector('input[name="keep"]')?.addEventListener("change",M=>{b=M.currentTarget.checked}),e.querySelector('form[data-form="login"]')?.addEventListener("submit",async M=>{if(M.preventDefault(),!(f||typeof a!="function")){if($={},g="",d){const ae=Ka(p);ae&&($.sphone=ae),/^\d{6}$/.test(w.trim())||($.scode="请输入 6 位验证码"),ne("sphone"),ne("scode")}else m.trim()||($.id="请输入"+r),c||($.pwd="请输入密码"),ne("id"),ne("pwd");if(Pe(),Object.keys($).length>0){const ae=Object.keys($)[0];e.querySelector(`#au-${ae}`)?.focus({preventScroll:!0});return}f=!0,Ge();try{const ae=await t.login({method:d?"sms":"password",account:Rt(d?p:m),...d?{smsCode:w.trim()}:{password:c},rememberMe:b});if(ve)return;Me(),a(ae)}catch(ae){if(ve)return;f=!1,g=ae instanceof Error?ae.message:d?"验证码不正确或已过期":"账户或密码不正确",Ge(),Pe()}}}),e.querySelector('[data-act="open-register"]')?.addEventListener("click",()=>{i||(o?.onOpenRegister?(Me(),o.onOpenRegister()):window.location.hash="#register")}),e.querySelectorAll('[data-act="switch-mode"]').forEach(M=>{M.addEventListener("click",()=>{const ae=M.dataset.mode;ae&&ye(ae,!1)}),M.addEventListener("keydown",ae=>{const Ue=d?"sms":"password",qe=za.indexOf(Ue);ae.key==="ArrowRight"?(ae.preventDefault(),ye(za[(qe+1)%za.length],!0)):ae.key==="ArrowLeft"?(ae.preventDefault(),ye(za[(qe-1+za.length)%za.length],!0)):ae.key==="Home"?(ae.preventDefault(),ye(za[0],!0)):ae.key==="End"&&(ae.preventDefault(),ye(za[za.length-1],!0))})}),e.querySelector('[data-act="open-contact"]')?.addEventListener("click",M=>{We("contact",M.currentTarget)}),T(),Gn(e),Y=Pl(e),m.trim()&&e.querySelector("#au-pwd")?.focus({preventScroll:!0})}const Ta=["join","apply"],yn=1e3,Pn=50,Yo=60,vl=110,vo=new WeakMap;function Fd(e){vo.get(e)?.()}function _d(e,t,a){vo.get(e)?.(),e.classList.add("bare-login");let o=!1,s=a.initialMode??"join",r=null,i=null,d=null,v=null,m=null,c=a.initialJoinReceipt??null,p=a.initialApplyReceipt??null,w="",b=!1,k=null;const $=(a.inviteToken??"").trim(),g=!!(a.isInviteRoute||$),f=a.currentSession??null;let S=!!(g&&$),L=null,te="",pe="",fe="",le="",ie="",K=0,oe=null,ue=0,je="",ce=!1,me=!1,Le=zi(a.prefillCode??""),G="",re=!1,_=0,q="",B="",U="",Y="",ve="",Ie=!1,nt=!1,Q="",se=0,Je=null,Me=0,X="",z="",ge="",Pe="",ne="",ke="",we="",Ge="",We="",ze=!1,Oe="",R=0,V=null,T=0,ye=null,D={},M="",ae=!1;const Ue=Rl();function qe(h){if(h.key==="Escape"){if(Ue.isOpen()){h.preventDefault(),Ue.close(!0);return}r&&(h.preventDefault(),Ye())}}function at(){se=0,Je!==null&&(window.clearInterval(Je),Je=null)}function y(){R=0,V!==null&&(window.clearInterval(V),V=null)}function I(){K=0,oe!==null&&(window.clearInterval(oe),oe=null)}function ee(){v?.(),v=null,m?.(),m=null}function Z(){o=!0,k?.(),k=null,ee(),Ue.destroy(),at(),y(),I(),ye!==null&&(window.clearTimeout(ye),ye=null),document.removeEventListener("keydown",qe),e.classList.remove("bare-login"),vo.get(e)===Z&&vo.delete(e)}document.addEventListener("keydown",qe),vo.set(e,Z);function de(h){at(),se=h,Je=window.setInterval(()=>{se-=1,se<=0&&at();const F=e.querySelector('[data-act="jn-send-code"]');F&&(F.disabled=se>0,F.textContent=se>0?`${se} 秒后重发`:Q?"重新获取":"获取验证码")},1e3)}function Be(h){y(),R=h,V=window.setInterval(()=>{R-=1,R<=0&&y();const F=e.querySelector('[data-act="ap-send-code"]');F&&(F.disabled=R>0,F.textContent=R>0?`${R} 秒后重发`:Oe?"重新获取":"获取验证码")},1e3)}function Ke(){const h=e.querySelector("#au-reg-ferr");if(h)if(M){h.hidden=!1;const F=h.querySelector('[data-role="ferr-text"]');F&&(F.textContent=M)}else h.hidden=!0}function Qe(h){const F=e.querySelector(`.au-field[data-f="${h}"]`),P=e.querySelector(`#au-${h}`),O=e.querySelector(`#au-${h}-err`),C=D[h]??"";F?.classList.toggle("bad",!!C),P?.setAttribute("aria-invalid",C?"true":"false"),O&&(O.textContent=C)}function Ct(h,F){const P=e.querySelector("form[data-reg-form] fieldset"),O=e.querySelector('form[data-reg-form] button[type="submit"]');P&&(P.disabled=ae),O&&(O.disabled=ae,O.innerHTML=ae?`<span class="au-spinner" aria-hidden="true"></span><span>${n(h)}</span>`:`<span>${n(F)}</span>`)}function Bt(h,F){Ue.close(!1),i=F??(document.activeElement instanceof HTMLElement?document.activeElement:null),r=h,pt(),e.querySelector('[data-role="modal-host"] .au-account-dlg')?.focus()}function Ye(){if(!r)return;r=null,d=null,ee(),pt();const h=i;i=null,h&&document.contains(h)&&h.focus({preventScroll:!0})}function Ce(){return`
      <div class="au-account-scrim" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="alertdialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">请阅读并同意</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${ko}</button>
          </div>
          <div class="db">
            <p class="au-dlead" style="margin-bottom:0;">
              发送验证码前，请先阅读并同意 PACOM
              ${Ri()}。
            </p>
          </div>
          <div class="df">
            <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">取消</button>
            <button type="button" class="au-dlg-btn au-dlg-btn--primary" data-act="consent-confirm">同意并发送</button>
          </div>
        </section>
      </div>
    `}function Ve(){return`
      <div class="au-account-scrim" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="alertdialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">撤回加入申请</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${ko}</button>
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
    `}function pt(){const h=e.querySelector('[data-role="modal-host"]');if(h){if(ee(),!r){h.innerHTML="";return}h.innerHTML=r==="contact"?Tl():r==="withdraw_confirm"?Ve():Ce(),v=Nl(h.querySelector(".au-account-dlg")),m=Ol(h),h.querySelectorAll('[data-act="close-modal"]').forEach(F=>{F.addEventListener("click",()=>Ye())}),h.querySelector('[data-role="modal-scrim"]')?.addEventListener("click",F=>{F.target===F.currentTarget&&Ye()}),h.querySelector('[data-act="consent-confirm"]')?.addEventListener("click",()=>{const F=d;d=null,r=null,ee(),pt(),F?.()}),h.querySelector('[data-act="withdraw-confirm"]')?.addEventListener("click",async()=>{if(!(!c||!t.withdrawJoinApplication||b)){r=null,ee(),pt(),b=!0,M="",$t();try{if(await t.withdrawJoinApplication(c.requestId,c.withdrawToken),o)return;b=!1,c=null,Y="",Q="",Me+=1,at(),w="申请已撤回，修改信息并重新验证后即可再次提交。",$t()}catch(F){if(o)return;b=!1,M=F instanceof Error?F.message:"暂时无法撤回申请，请稍后再试。",$t()}}})}}function vt(h,F,P,O){return`
      <div class="au-field au-consent-field ${D[O]?"bad":""}" data-f="${O}">
        <div class="au-check au-consent-row">
          <input id="${h}" type="checkbox" name="${F}" aria-labelledby="${h}-text" ${P?"checked":""} aria-invalid="${D[O]?"true":"false"}" />
          <span class="au-consent-text" id="${h}-text">
            <label class="au-consent-label" for="${h}">我已阅读并同意 PACOM </label>${Ri(h)}
          </span>
        </div>
        <p class="au-err" id="au-${O}-err" aria-live="polite">${n(D[O]??"")}</p>
      </div>
    `}async function Jt(h){const F=h.replace(/\D/g,"");if(F.length!==9){G="",re=!1,Pt();return}const P=++_;re=!0,G="",Pt();try{const O=await t.resolveInviteCode(F);if(o||P!==_)return;re=!1,O.valid&&O.organizationName?(G=O.organizationName,delete D.jn_code):(G="",D.jn_code=O.message??"邀请码不正确或已失效，请向机构管理员确认。"),Qe("jn_code"),Pt()}catch(O){if(o||P!==_)return;re=!1,G="",D.jn_code=O instanceof Error?O.message:"暂时无法核验邀请码，请稍后再试。",Qe("jn_code"),Pt()}}function Pt(){const h=e.querySelector('[data-role="jn-code-match"]'),F=e.querySelector('[data-role="jn-nocode-wrap"]');h&&(G?(h.hidden=!1,h.innerHTML=`${Mi}<span>目标机构：${n(G)}</span>`):(h.hidden=!0,h.innerHTML="")),F&&(F.hidden=!!G)}function Kt(){const h=`
      <span data-role="jn-nocode-wrap" ${G?"hidden":""}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-jn-nocode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-jn-nocode-pop"><span>没有邀请码？</span></button>
        <span id="au-jn-nocode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="没有邀请码说明" hidden>
          <span class="ws-info-text">请向所在机构的管理员获取 9 位邀请码；如需为新企业开通，请切换上方「申请开通机构」。</span>
        </span>
      </span>
    `,F=`
      <span data-role="jn-novcode-wrap" ${Q?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-jn-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-jn-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-jn-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认邮箱或手机号码无误，检查垃圾邮件或短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `;return`
      <p class="au-lead">填写机构 9 位邀请码，管理员批准后即可访问。</p>
      ${w?`<div class="au-notice-soft au-form-notice" data-role="jn-form-notice" role="status">${uo}<span>${n(w)}</span></div>`:""}
      <form class="au-reg-form" data-reg-form="join" novalidate>
        <fieldset ${ae?"disabled":""}>
          <div class="au-field ${D.jn_code?"bad":""}" data-f="jn_code">
            <div class="au-lab">
              <label for="au-jn_code">机构邀请码</label>
              ${h}
            </div>
            <div class="au-ctl">
              <input id="au-jn_code" name="jn_code" class="au-in" type="text" inputmode="numeric" autocomplete="off" maxlength="11" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(Le)}" aria-invalid="${D.jn_code?"true":"false"}" />
            </div>
            <div class="au-code-match" data-role="jn-code-match" role="status" aria-live="polite" ${G?"":"hidden"}>
              ${G?`${Mi}<span>目标机构：${n(G)}</span>`:""}
            </div>
            <p class="au-err" id="au-jn_code-err" aria-live="polite">${n(D.jn_code??"")}</p>
          </div>

          <div class="au-field ${D.jn_name?"bad":""}" data-f="jn_name">
            <div class="au-lab"><label for="au-jn_name">姓名</label></div>
            <div class="au-ctl">
              <input id="au-jn_name" name="jn_name" class="au-in" type="text" autocomplete="name" value="${n(q)}" aria-invalid="${D.jn_name?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_name-err" aria-live="polite">${n(D.jn_name??"")}</p>
          </div>

          <div class="au-field ${D.jn_dept?"bad":""}" data-f="jn_dept">
            <div class="au-lab"><label for="au-jn_dept">部门 / 职务<span class="fld-opt">选填</span></label></div>
            <div class="au-ctl">
              <input id="au-jn_dept" name="jn_dept" class="au-in" type="text" autocomplete="organization-title" value="${n(B)}" aria-invalid="${D.jn_dept?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_dept-err" aria-live="polite">${n(D.jn_dept??"")}</p>
          </div>

          <div class="au-field ${D.jn_account?"bad":""}" data-f="jn_account">
            <div class="au-lab"><label for="au-jn_account">电子邮箱或手机号码</label></div>
            <div class="au-ctl">
              <input id="au-jn_account" name="jn_account" class="au-in has-code-btn" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(U)}" aria-invalid="${D.jn_account?"true":"false"}" />
              <button type="button" class="au-suffix au-getcode" data-act="jn-send-code" ${se>0?"disabled":""}>
                ${se>0?`${se} 秒后重发`:Q?"重新获取":"获取验证码"}
              </button>
            </div>
            <p class="au-err" id="au-jn_account-err" aria-live="polite">${n(D.jn_account??"")}</p>
            <p class="au-hint" id="au-jn_account-hint" role="status" aria-live="polite">${Q?`验证码已发送至 ${n(Q)}`:""}</p>
          </div>

          <div class="au-field ${D.jn_vcode?"bad":""}" data-f="jn_vcode">
            <div class="au-lab">
              <label for="au-jn_vcode">验证码</label>
              ${F}
            </div>
            <div class="au-ctl">
              <input id="au-jn_vcode" name="jn_vcode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(Y)}" aria-invalid="${D.jn_vcode?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_vcode-err" aria-live="polite">${n(D.jn_vcode??"")}</p>
          </div>

          <div class="au-field ${D.jn_pwd?"bad":""}" data-f="jn_pwd">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-jn_pwd">设置密码</label>
                ${Nn("au-jn-pwd-info","设置密码说明",Ws)}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-jn_pwd" name="jn_pwd" class="au-in has-suffix" type="${Ie?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(ve)}" aria-invalid="${D.jn_pwd?"true":"false"}" />
              <button type="button" class="au-suffix au-eye" data-act="jn-toggle-eye" aria-controls="au-jn_pwd" aria-label="${Ie?"隐藏密码":"显示密码"}">
                ${Ie?Qa:Ja}
              </button>
            </div>
            <p class="au-err" id="au-jn_pwd-err" aria-live="polite">${n(D.jn_pwd??"")}</p>
          </div>

          ${vt("au-jn_consent","jn_consent",nt,"jn_consent")}

          <div class="au-ferr" id="au-reg-ferr" role="alert" ${M?"":"hidden"}>
            ${Ya}
            <span data-role="ferr-text">${n(M)}</span>
          </div>

          <button type="submit" class="au-primary" ${ae?"disabled":""}>
            ${ae?'<span class="au-spinner" aria-hidden="true"></span><span>正在提交…</span>':"<span>注册并申请加入</span>"}
          </button>
        </fieldset>
      </form>
    `}function qt(){const h=Di(z),F=Ea(We),P=F>=yn*.8?`${F} / ${yn}`:"",O=`
      <span data-role="ap-novcode-wrap" ${Oe?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-ap-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-ap-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-ap-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `;return`
      <p class="au-lead">提交企业信息，经 PACOM 审核通过后开通机构。</p>
      <form class="au-reg-form" data-reg-form="apply" novalidate>
        <fieldset ${ae?"disabled":""}>
          <div class="au-field ${D.ap_org?"bad":""}" data-f="ap_org">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-ap_org">机构名称</label>
                ${Nn("au-ap-org-info","机构名称说明",["请填写营业执照等登记证书上的完整名称。"])}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-ap_org" name="ap_org" class="au-in" type="text" autocomplete="organization" value="${n(X)}" aria-invalid="${D.ap_org?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_org-err" aria-live="polite">${n(D.ap_org??"")}</p>
          </div>

          <div class="au-field ${D.ap_region?"bad":""}" data-f="ap_region">
            <div class="au-lab"><label for="au-ap_prov">所在地区</label></div>
            <div class="au-row-eq">
              <div class="au-select-wrap">
                <select id="au-ap_prov" name="ap_prov" class="au-select ${z?"":"is-placeholder"}" aria-label="省份" aria-invalid="${D.ap_region?"true":"false"}">
                  <option value="" ${z?"":"selected"}>省份</option>
                  ${_l.map(([C])=>`<option value="${n(C)}" ${z===C?"selected":""}>${n(C)}</option>`).join("")}
                </select>
                ${Fi}
              </div>
              <div class="au-select-wrap">
                <select id="au-ap_city" name="ap_city" class="au-select ${ge?"":"is-placeholder"}" aria-label="城市" ${z?"":"disabled"} aria-invalid="${D.ap_region?"true":"false"}">
                  <option value="" ${ge?"":"selected"}>城市</option>
                  ${h.map(C=>`<option value="${n(C)}" ${ge===C?"selected":""}>${n(C)}</option>`).join("")}
                </select>
                ${Fi}
              </div>
            </div>
            <p class="au-err" id="au-ap_region-err" aria-live="polite">${n(D.ap_region??"")}</p>
          </div>

          <div class="au-field ${D.ap_name?"bad":""}" data-f="ap_name">
            <div class="au-lab"><label for="au-ap_name">姓名</label></div>
            <div class="au-ctl">
              <input id="au-ap_name" name="ap_name" class="au-in" type="text" autocomplete="name" value="${n(Pe)}" aria-invalid="${D.ap_name?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_name-err" aria-live="polite">${n(D.ap_name??"")}</p>
          </div>

          <div class="au-field ${D.ap_dept?"bad":""}" data-f="ap_dept">
            <div class="au-lab"><label for="au-ap_dept">部门 / 职务<span class="fld-opt">选填</span></label></div>
            <div class="au-ctl">
              <input id="au-ap_dept" name="ap_dept" class="au-in" type="text" autocomplete="organization-title" value="${n(ne)}" aria-invalid="${D.ap_dept?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_dept-err" aria-live="polite">${n(D.ap_dept??"")}</p>
          </div>

          <div class="au-field ${D.ap_email?"bad":""}" data-f="ap_email">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-ap_email">电子邮箱</label>
                ${Nn("au-ap-email-info","电子邮箱说明",["审核结果与机构开通链接将发送至此邮箱，请填写常用工作邮箱。"])}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-ap_email" name="ap_email" class="au-in" type="email" inputmode="email" autocomplete="email" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(ke)}" aria-invalid="${D.ap_email?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_email-err" aria-live="polite">${n(D.ap_email??"")}</p>
          </div>

          <div class="au-field ${D.ap_phone?"bad":""}" data-f="ap_phone">
            <div class="au-lab"><label for="au-ap_phone">手机号码</label></div>
            <div class="au-ctl">
              <input id="au-ap_phone" name="ap_phone" class="au-in has-code-btn" type="tel" inputmode="tel" autocomplete="tel" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(we)}" aria-invalid="${D.ap_phone?"true":"false"}" />
              <button type="button" class="au-suffix au-getcode" data-act="ap-send-code" ${R>0?"disabled":""}>
                ${R>0?`${R} 秒后重发`:Oe?"重新获取":"获取验证码"}
              </button>
            </div>
            <p class="au-err" id="au-ap_phone-err" aria-live="polite">${n(D.ap_phone??"")}</p>
            <p class="au-hint" id="au-ap_phone-hint" role="status" aria-live="polite">${Oe?`验证码已发送至 ${n(Oe)}`:""}</p>
          </div>

          <div class="au-field ${D.ap_sms?"bad":""}" data-f="ap_sms">
            <div class="au-lab">
              <label for="au-ap_sms">短信验证码</label>
              ${O}
            </div>
            <div class="au-ctl">
              <input id="au-ap_sms" name="ap_sms" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(Ge)}" aria-invalid="${D.ap_sms?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_sms-err" aria-live="polite">${n(D.ap_sms??"")}</p>
          </div>

          <div class="au-field ${D.ap_overview?"bad":""}" data-f="ap_overview">
            <div class="au-lab"><label for="au-ap_overview">项目概况<span class="fld-opt">选填</span></label></div>
            <div class="ws-textarea-shell au-note-shell">
              <textarea id="au-ap_overview" name="ap_overview" class="au-in au-ta au-ta-std" rows="3" aria-invalid="${D.ap_overview?"true":"false"}">${n(We)}</textarea>
              <button type="button" class="ws-resize" data-space-resize="au-ap_overview" aria-label="调整项目概况输入框高度；按上下方向键调整"></button>
            </div>
            <p class="au-err" id="au-ap_overview-err" aria-live="polite">${n(D.ap_overview??"")}</p>
            <p class="au-hint au-char-count" id="au-ap_overview-count" ${P?"":"hidden"}>${n(P)}</p>
          </div>

          ${vt("au-ap_consent","ap_consent",ze,"ap_consent")}

          <div class="au-ferr" id="au-reg-ferr" role="alert" ${M?"":"hidden"}>
            ${Ya}
            <span data-role="ferr-text">${n(M)}</span>
          </div>

          <button type="submit" class="au-primary" ${ae?"disabled":""}>
            ${ae?'<span class="au-spinner" aria-hidden="true"></span><span>正在提交…</span>':"<span>提交开通申请</span>"}
          </button>
        </fieldset>
      </form>
    `}async function Nt(){const h=Jo(U);if(h){D.jn_account=h,Qe("jn_account"),e.querySelector("#au-jn_account")?.focus({preventScroll:!0});return}delete D.jn_account,Qe("jn_account");const F=Rt(U),P=++Me,O=e.querySelector('[data-act="jn-send-code"]');O&&(O.disabled=!0,O.textContent="发送中…");try{const C=await t.sendVerificationCode({target:F,purpose:"register_join",consentAcceptedAt:new Date().toISOString()});if(o||P!==Me||Rt(U)!==F)return;Q=C.maskedTarget||Xa(F);const N=e.querySelector("#au-jn_account-hint");N&&(N.textContent=`验证码已发送至 ${Q}`);const H=e.querySelector('[data-role="jn-novcode-wrap"]');H&&(H.hidden=!1),de(C.cooldownSeconds||60),O&&(O.disabled=!0,O.textContent=`${se} 秒后重发`),e.querySelector("#au-jn_vcode")?.focus({preventScroll:!0})}catch(C){if(o||P!==Me||Rt(U)!==F)return;O&&(O.disabled=!1,O.textContent=Q?"重新获取":"获取验证码"),M=C instanceof Error?C.message:"暂时无法发送验证码，请稍后再试。",Ke()}}async function Qt(){const h=Ka(we);if(h){D.ap_phone=h,Qe("ap_phone"),e.querySelector("#au-ap_phone")?.focus({preventScroll:!0});return}delete D.ap_phone,Qe("ap_phone");const F=Rt(we),P=++T,O=e.querySelector('[data-act="ap-send-code"]');O&&(O.disabled=!0,O.textContent="发送中…");try{const C=await t.sendVerificationCode({target:F,purpose:"org_apply",consentAcceptedAt:new Date().toISOString()});if(o||P!==T||Rt(we)!==F)return;Oe=C.maskedTarget||Xa(F);const N=e.querySelector("#au-ap_phone-hint");N&&(N.textContent=`验证码已发送至 ${Oe}`);const H=e.querySelector('[data-role="ap-novcode-wrap"]');H&&(H.hidden=!1),Be(C.cooldownSeconds||60),O&&(O.disabled=!0,O.textContent=`${R} 秒后重发`),e.querySelector("#au-ap_sms")?.focus({preventScroll:!0})}catch(C){if(o||P!==T||Rt(we)!==F)return;O&&(O.disabled=!1,O.textContent=Oe?"重新获取":"获取验证码"),M=C instanceof Error?C.message:"暂时无法发送验证码，请稍后再试。",Ke()}}function Ia(h){Ue.bind(h);const F=h.querySelector("#au-jn_code"),P=h.querySelector("#au-jn_name"),O=h.querySelector("#au-jn_dept"),C=h.querySelector("#au-jn_account"),N=h.querySelector("#au-jn_vcode"),H=h.querySelector("#au-jn_pwd"),xe=h.querySelector("#au-jn_consent");F?.addEventListener("input",()=>{Le=zi(F.value),F.value=Le,(D.jn_code||M)&&(delete D.jn_code,M="",Qe("jn_code"),Ke()),Jt(Le)}),P?.addEventListener("input",()=>{q=P.value,(D.jn_name||M)&&(delete D.jn_name,M="",Qe("jn_name"),Ke())}),O?.addEventListener("input",()=>{B=O.value,D.jn_dept&&(delete D.jn_dept,Qe("jn_dept"))}),C?.addEventListener("input",()=>{if(U=C.value,Me+=1,Q||se>0){Q="",at();const Re=h.querySelector("#au-jn_account-hint");Re&&(Re.textContent="");const he=h.querySelector('[data-role="jn-novcode-wrap"]');he&&(he.hidden=!0),Ue.close(!1);const be=h.querySelector('[data-act="jn-send-code"]');be&&(be.disabled=!1,be.textContent="获取验证码")}(D.jn_account||M)&&(delete D.jn_account,M="",Qe("jn_account"),Ke())}),N?.addEventListener("input",()=>{Y=N.value.replace(/\D/g,"").slice(0,6),N.value=Y,(D.jn_vcode||M)&&(delete D.jn_vcode,M="",Qe("jn_vcode"),Ke())}),H?.addEventListener("input",()=>{ve=H.value,(D.jn_pwd||M)&&(delete D.jn_pwd,M="",Qe("jn_pwd"),Ke())}),xe?.addEventListener("change",()=>{nt=xe.checked,nt&&D.jn_consent&&(delete D.jn_consent,Qe("jn_consent"))}),h.querySelector('[data-act="jn-toggle-eye"]')?.addEventListener("click",Re=>{Ie=!Ie;const he=Re.currentTarget;if(H){const be=H.selectionStart,Fe=H.selectionEnd;H.type=Ie?"text":"password",H.focus({preventScroll:!0}),be!==null&&Fe!==null&&H.setSelectionRange(be,Fe)}he.setAttribute("aria-label",Ie?"隐藏密码":"显示密码"),he.innerHTML=Ie?Qa:Ja}),h.querySelector('[data-act="jn-send-code"]')?.addEventListener("click",Re=>{const he=Jo(U);if(he){D.jn_account=he,Qe("jn_account"),C?.focus({preventScroll:!0});return}if(!nt){d=()=>{nt=!0,xe&&(xe.checked=!0),delete D.jn_consent,Qe("jn_consent"),Nt()},Bt("consent_ask",Re.currentTarget);return}Nt()}),h.querySelector('form[data-reg-form="join"]')?.addEventListener("submit",async Re=>{if(Re.preventDefault(),ae)return;D={},M="",w&&(w="",h.querySelector('[data-role="jn-form-notice"]')?.remove());const he=Le.replace(/\D/g,"");if(he.length!==9)D.jn_code="请输入 9 位机构邀请码";else if(!G){const Te=++_;re=!0;try{const st=await t.resolveInviteCode(he);if(o||Te!==_)return;re=!1,st.valid&&st.organizationName?(G=st.organizationName,Pt()):D.jn_code=st.message??"邀请码不正确或已失效，请向机构管理员确认。"}catch(st){if(o||Te!==_)return;re=!1,D.jn_code=st instanceof Error?st.message:"暂时无法核验邀请码，请稍后再试。"}}q.trim()?Ea(q.trim())>Pn&&(D.jn_name=`姓名不超过 ${Pn} 个字`):D.jn_name="请输入姓名",Ea(B.trim())>Yo&&(D.jn_dept=`部门 / 职务不超过 ${Yo} 个字`);const be=Jo(U);be&&(D.jn_account=be),/^\d{6}$/.test(Y.trim())||(D.jn_vcode="请输入 6 位验证码");const Fe=Zs(ve);Fe&&(D.jn_pwd=Fe),nt||(D.jn_consent="请阅读并同意隐私政策和使用条款");for(const Te of["jn_code","jn_name","jn_dept","jn_account","jn_vcode","jn_pwd","jn_consent"])Qe(Te);if(Ke(),Object.keys(D).length>0){const Te=Object.keys(D)[0];h.querySelector(`#au-${Te}`)?.focus({preventScroll:!0});return}ae=!0,Ct("正在提交…","注册并申请加入");try{if(c=await t.registerAndJoin({inviteCode:he,displayName:q.trim(),departmentTitle:B.trim()||void 0,account:Rt(U),verificationCode:Y.trim(),password:ve,consentAcceptedAt:new Date().toISOString()}),o)return;ae=!1,$t()}catch(Te){if(o)return;ae=!1,M=Te instanceof Error?Te.message:"暂时无法提交申请，请稍后再试。",Ct("正在提交…","注册并申请加入"),Ke()}})}function qa(h){Ue.bind(h),Bl(h);const F=h.querySelector("#au-ap_org"),P=h.querySelector("#au-ap_prov"),O=h.querySelector("#au-ap_city"),C=h.querySelector("#au-ap_name"),N=h.querySelector("#au-ap_dept"),H=h.querySelector("#au-ap_email"),xe=h.querySelector("#au-ap_phone"),Re=h.querySelector("#au-ap_sms"),he=h.querySelector("#au-ap_overview"),be=h.querySelector("#au-ap_overview-count"),Fe=h.querySelector("#au-ap_consent");F?.addEventListener("input",()=>{X=F.value,(D.ap_org||M)&&(delete D.ap_org,M="",Qe("ap_org"),Ke())}),P?.addEventListener("change",()=>{z=P.value,P.classList.toggle("is-placeholder",!z);const Te=Di(z);ge=Te.length===1?Te[0]:"",O&&(O.disabled=!z,O.innerHTML=`<option value="" ${ge?"":"selected"}>城市</option>`+Te.map(st=>`<option value="${n(st)}" ${ge===st?"selected":""}>${n(st)}</option>`).join(""),O.classList.toggle("is-placeholder",!ge)),z&&ge&&D.ap_region&&(delete D.ap_region,Qe("ap_region"))}),O?.addEventListener("change",()=>{ge=O.value,O.classList.toggle("is-placeholder",!ge),z&&ge&&D.ap_region&&(delete D.ap_region,Qe("ap_region"))}),C?.addEventListener("input",()=>{Pe=C.value,(D.ap_name||M)&&(delete D.ap_name,M="",Qe("ap_name"),Ke())}),N?.addEventListener("input",()=>{ne=N.value,D.ap_dept&&(delete D.ap_dept,Qe("ap_dept"))}),H?.addEventListener("input",()=>{ke=H.value,(D.ap_email||M)&&(delete D.ap_email,M="",Qe("ap_email"),Ke())}),xe?.addEventListener("input",()=>{if(we=xe.value,T+=1,Oe||R>0){Oe="",y();const Te=h.querySelector("#au-ap_phone-hint");Te&&(Te.textContent="");const st=h.querySelector('[data-role="ap-novcode-wrap"]');st&&(st.hidden=!0),Ue.close(!1);const ut=h.querySelector('[data-act="ap-send-code"]');ut&&(ut.disabled=!1,ut.textContent="获取验证码")}(D.ap_phone||M)&&(delete D.ap_phone,M="",Qe("ap_phone"),Ke())}),Re?.addEventListener("input",()=>{Ge=Re.value.replace(/\D/g,"").slice(0,6),Re.value=Ge,(D.ap_sms||M)&&(delete D.ap_sms,M="",Qe("ap_sms"),Ke())}),he?.addEventListener("input",()=>{We=he.value;const Te=Ea(We);be&&(Te>=yn*.8?(be.textContent=`${Te} / ${yn}`,be.hidden=!1):be.hidden=!0),D.ap_overview&&Te<=yn&&(delete D.ap_overview,Qe("ap_overview"))}),Fe?.addEventListener("change",()=>{ze=Fe.checked,ze&&D.ap_consent&&(delete D.ap_consent,Qe("ap_consent"))}),h.querySelector('[data-act="ap-send-code"]')?.addEventListener("click",Te=>{const st=Ka(we);if(st){D.ap_phone=st,Qe("ap_phone"),xe?.focus({preventScroll:!0});return}if(!ze){d=()=>{ze=!0,Fe&&(Fe.checked=!0),delete D.ap_consent,Qe("ap_consent"),Qt()},Bt("consent_ask",Te.currentTarget);return}Qt()}),h.querySelector('form[data-reg-form="apply"]')?.addEventListener("submit",async Te=>{if(Te.preventDefault(),ae)return;D={},M="",X.trim()?Ea(X.trim())>vl&&(D.ap_org=`机构名称不超过 ${vl} 个字`):D.ap_org="请输入机构名称",(!z||!ge)&&(D.ap_region="请选择所在地区"),Pe.trim()?Ea(Pe.trim())>Pn&&(D.ap_name=`姓名不超过 ${Pn} 个字`):D.ap_name="请输入姓名",Ea(ne.trim())>Yo&&(D.ap_dept=`部门 / 职务不超过 ${Yo} 个字`),Vn(ke)||(D.ap_email="请输入有效的电子邮箱");const st=Ka(we);st&&(D.ap_phone=st),/^\d{6}$/.test(Ge.trim())||(D.ap_sms="请输入 6 位短信验证码"),Ea(We)>yn&&(D.ap_overview=`项目概况不超过 ${yn} 个字`),ze||(D.ap_consent="请阅读并同意隐私政策和使用条款");for(const ut of["ap_org","ap_region","ap_name","ap_dept","ap_email","ap_phone","ap_sms","ap_overview","ap_consent"])Qe(ut);if(Ke(),Object.keys(D).length>0){const ut=Object.keys(D)[0],et=ut==="ap_region"?z?"au-ap_city":"au-ap_prov":`au-${ut}`;h.querySelector(`#${et}`)?.focus({preventScroll:!0});return}ae=!0,Ct("正在提交…","提交开通申请");try{if(p=await t.submitOrgApplication({organizationName:X.trim(),province:z,city:ge,contactName:Pe.trim(),departmentTitle:ne.trim()||void 0,email:Rt(ke),phone:Rt(we),smsCode:Ge.trim(),projectOverview:We.trim()||void 0,consentAcceptedAt:new Date().toISOString()}),o)return;ae=!1,$t()}catch(ut){if(o)return;ae=!1,M=ut instanceof Error?ut.message:"暂时无法提交开通申请，请稍后再试。",Ct("正在提交…","提交开通申请"),Ke()}})}function Dt(){Ue.close(!1);const h=e.querySelector('[data-role="reg-body-host"]');h&&(h.setAttribute("aria-labelledby","au-tab-"+s),s==="join"?(h.innerHTML=Kt(),Ia(h)):(h.innerHTML=qt(),qa(h)))}function Ut(h,F=!1){s===h||ae||(s=h,D={},M="",w="",e.querySelectorAll('[data-act="switch-reg-tab"]').forEach(P=>{const O=P.dataset.tab===h;P.setAttribute("aria-selected",String(O)),P.tabIndex=O?0:-1,O&&F&&P.focus({preventScroll:!0})}),Gn(e),Dt(),e.querySelector(".au-left")?.scrollTo({top:0}))}function Aa(){if(p)return{title:"开通申请已提交 ｜ PACOM Station",bodyHtml:`
          <h1 class="au-h1">开通申请已提交</h1>
          <p class="au-lead">预计 1–2 个工作日完成审核，审核通过后将发送开通链接至你的邮箱。</p>
          <div class="au-summary-card">
            <div class="au-summary-row">
              <span class="au-summary-k">申请单号</span>
              <span class="au-summary-v au-summary-v-copy is-tabular">
                <span>${n(p.applicationId)}</span>
                <button type="button" class="au-summary-copy-btn" data-act="copy-receipt" data-copy-val="${n(p.applicationId)}" aria-label="复制申请单号" title="复制申请单号">${ho}</button>
              </span>
            </div>
            <div class="au-summary-row"><span class="au-summary-k">申请机构</span><span class="au-summary-v">${n(p.organizationName)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">通知邮箱</span><span class="au-summary-v is-tabular">${n(p.maskedEmail)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">当前状态</span><span class="au-status-pill au-status-pill--pending">待审核</span></div>
          </div>
          <button type="button" class="au-secondary" data-act="back-login"><span>返回登录</span></button>
        `};const h=c;return{title:"加入申请已提交 ｜ PACOM Station",bodyHtml:`
        <h1 class="au-h1">加入申请已提交</h1>
        <p class="au-lead">已提交至<b>${n(h.organizationName)}</b>，管理员批准后将发送登录通知。</p>
        <div class="au-summary-card">
          <div class="au-summary-row">
            <span class="au-summary-k">申请单号</span>
            <span class="au-summary-v au-summary-v-copy is-tabular">
              <span>${n(h.requestId)}</span>
              <button type="button" class="au-summary-copy-btn" data-act="copy-receipt" data-copy-val="${n(h.requestId)}" aria-label="复制申请单号" title="复制申请单号">${ho}</button>
            </span>
          </div>
          <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${n(h.organizationName)}</span></div>
          <div class="au-summary-row"><span class="au-summary-k">登录账户</span><span class="au-summary-v is-tabular">${n(h.maskedAccount)}</span></div>
          <div class="au-summary-row"><span class="au-summary-k">当前状态</span><span class="au-status-pill au-status-pill--pending">待管理员审批</span></div>
        </div>
        <div class="au-ferr" id="au-reg-ferr" role="alert" ${M?"":"hidden"}>
          ${Ya}
          <span data-role="ferr-text">${n(M)}</span>
        </div>
        <button type="button" class="au-secondary" data-act="back-login"><span>返回登录</span></button>
        ${t.withdrawJoinApplication?`
          <div class="au-quiet-action">
            <button type="button" class="au-quiet-btn" data-act="ask-withdraw" ${b?"disabled":""}>${b?"正在撤回…":"撤回申请"}</button>
          </div>`:""}
      `}}function Na(h){I(),K=h,oe=window.setInterval(()=>{K-=1,K<=0&&I();const F=e.querySelector('[data-act="iv-send-sec"]');F&&(F.disabled=K>0,F.textContent=K>0?`${K} 秒后重发`:ie?"重新获取":"获取验证码")},1e3)}function la(h){return h.requiredSecondaryChannel!==void 0?h.requiredSecondaryChannel:Er(h.kind,h.role,h.targetChannel)}function ln(h){return Rt(h).toLowerCase().replace(/[\s\-()]/g,"")}function St(h,F){if(!h)return!1;const P=ln(F.targetValue);if(!P)return!1;const O=F.targetChannel==="email"?h.email:h.phone;return!!O&&ln(O)===P}async function zt(h){const F=h==="phone"?Ka(fe):Vn(fe)?"":"请输入有效的电子邮箱";if(F){D.iv_sec=F,Qe("iv_sec"),e.querySelector("#au-iv_sec")?.focus({preventScroll:!0});return}delete D.iv_sec,Qe("iv_sec");const P=Rt(fe),O=++ue,C=e.querySelector('[data-act="iv-send-sec"]');C&&(C.disabled=!0,C.textContent="发送中…");try{const N=await t.sendVerificationCode({target:P,purpose:"bind",consentAcceptedAt:new Date().toISOString()});if(o||O!==ue||Rt(fe)!==P)return;ie=N.maskedTarget||Xa(P);const H=e.querySelector("#au-iv_sec-hint");H&&(H.textContent=`验证码已发送至 ${ie}`);const xe=e.querySelector('[data-role="iv-novcode-wrap"]');xe&&(xe.hidden=!1),Na(N.cooldownSeconds||60),C&&(C.disabled=!0,C.textContent=`${K} 秒后重发`),e.querySelector("#au-iv_seccode")?.focus({preventScroll:!0})}catch(N){if(o||O!==ue||Rt(fe)!==P)return;C&&(C.disabled=!1,C.textContent=ie?"重新获取":"获取验证码"),M=N instanceof Error?N.message:"暂时无法发送验证码，请稍后再试。",Ke()}}function ta(){if(S)return{title:"核验链接 ｜ PACOM Station",bodyHtml:`
          <div class="au-loading-state" role="status" aria-live="polite">
            <span class="au-spinner au-spinner--muted" aria-hidden="true"></span>
            <span>正在核验链接…</span>
          </div>
        `};if(L&&L.status==="accepted"){const be=L.kind==="owner",Fe=be?"机构已完成开通":"邀请已被接受",Te=f?`该${be?"开通":"邀请"}链接已完成激活，你可以直接进入工作区访问<b>${n(L.organizationName)}</b>。`:`该${be?"开通":"邀请"}链接已完成激活，你可以直接登录访问<b>${n(L.organizationName)}</b>。`;return{title:`${Fe} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${Fe}</h1>
          <p class="au-lead">${Te}</p>
          <button type="button" class="au-secondary" data-act="${f?"iv-back-ws":"back-login"}"><span>${f?"进入工作区":"前往登录"}</span></button>
        `}}if(te||!L||L.status!=="pending"){const be=L?.kind==="owner",Fe=L?.organizationName?n(L.organizationName):"",Te=L?.inviterName?n(L.inviterName):"机构管理员";let st="邀请链接已失效",ut="此链接无效或已过期，请联系邀请人或机构管理员重新发送。";return te?ut=n(te):L?.status==="expired"?(st=be?"开通链接已过期":"邀请链接已过期",ut=be?`开通${Fe?`<b>${Fe}</b>的`:""}链接已过期，请联系支持团队重新发送。`:`加入${Fe?`<b>${Fe}</b>的`:""}邀请链接已过期，请联系${Te}重新发送。`):L?.status==="revoked"&&(st=be?"开通链接已撤销":"邀请已撤销",ut=be?`开通${Fe?`<b>${Fe}</b>的`:""}链接已被撤销，请联系支持团队重新发送。`:`加入${Fe?`<b>${Fe}</b>的`:""}邀请已被撤销，如需加入请联系${Te}重新发送。`),{title:`${st} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${st}</h1>
          <p class="au-lead">${ut}</p>
          <button type="button" class="au-secondary" data-act="${f?"iv-back-ws":"back-login"}"><span>${f?"返回工作区":"返回登录"}</span></button>
        `}}const h=L,F=h.kind==="owner",P=F?"开通机构":"加入机构",O=h.targetChannel==="phone"?"受邀手机号码":"受邀电子邮箱",C=h.targetChannel==="phone"?Ti(h.targetValue):h.targetValue;if(f){if(St(f,h)){const st=F?`<b>${n(h.organizationName)}</b>已审核通过，确认后即以机构管理员身份完成开通。<span class="au-lead-meta">有效期至 ${n(h.expiresAt)}</span>`:`${n(h.inviterName||"机构管理员")}邀请你以${n(h.roleLabel||"成员")}身份加入<b>${n(h.organizationName)}</b>。<span class="au-lead-meta">有效期至 ${n(h.expiresAt)}</span>`;return{title:`${P} ｜ PACOM Station`,bodyHtml:`
            <h1 class="au-h1">${P}</h1>
            <p class="au-lead">${st}</p>
            <div class="au-summary-card">
              <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${n(h.organizationName)}</span></div>
              <div class="au-summary-row"><span class="au-summary-k">授予角色</span><span class="au-summary-v">${n(h.roleLabel||(F?"机构管理员":"成员"))}</span></div>
              <div class="au-summary-row"><span class="au-summary-k">当前账户</span><span class="au-summary-v is-tabular">${n(f.displayName)} ｜ ${n(C)}</span></div>
            </div>
            <div class="au-ferr" id="au-reg-ferr" role="alert" ${M?"":"hidden"}>
              ${Ya}
              <span data-role="ferr-text">${n(M)}</span>
            </div>
            <button type="button" class="au-primary" data-act="iv-confirm-join" ${ae?"disabled":""}>
              ${ae?'<span class="au-spinner" aria-hidden="true"></span><span>正在处理…</span>':`<span>${F?"确认开通":"确认加入"}</span>`}
            </button>
            <div class="au-quiet-action">
              <button type="button" class="au-quiet-btn" data-act="iv-back-ws">返回工作区</button>
            </div>
          `}}const be=Xa(h.targetValue),Fe=f.email||(f.phone?Ti(f.phone):"");return{title:"请切换至受邀账户 ｜ PACOM Station",bodyHtml:`
          <h1 class="au-h1">请切换至受邀账户</h1>
          <p class="au-lead">${F?`该开通链接面向 <b>${n(be)}</b> 开通${n(h.organizationName)}，与当前登录账户不一致。`:`该邀请面向 <b>${n(be)}</b> 加入${n(h.organizationName)}，与当前登录账户不一致。`}</p>
          <div class="au-summary-card">
            <div class="au-summary-row"><span class="au-summary-k">当前账户</span><span class="au-summary-v is-tabular">${n(f.displayName)}${Fe?` ｜ ${n(Fe)}`:""}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">受邀账户</span><span class="au-summary-v is-tabular">${n(be)}</span></div>
          </div>
          <button type="button" class="au-primary" data-act="iv-switch-account"><span>切换账户登录</span></button>
          <div class="au-quiet-action">
            <button type="button" class="au-quiet-btn" data-act="iv-back-ws">返回工作区</button>
          </div>
        `}}if(h.accountExists){const be=F?`<b>${n(h.organizationName)}</b>已审核通过，请先登录已有账户完成开通。<span class="au-lead-meta">有效期至 ${n(h.expiresAt)}</span>`:`${n(h.inviterName||"机构管理员")}邀请你以${n(h.roleLabel||"成员")}身份加入<b>${n(h.organizationName)}</b>，请先登录已有账户完成确认。<span class="au-lead-meta">有效期至 ${n(h.expiresAt)}</span>`;return{title:`${P} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${P}</h1>
          <p class="au-lead">${be}</p>
          <div class="au-summary-card">
            <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${n(h.organizationName)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">授予角色</span><span class="au-summary-v">${n(h.roleLabel||(F?"机构管理员":"成员"))}</span></div>
            <div class="au-summary-row">
              <span class="au-summary-k">受邀账户</span>
              <span class="au-summary-v au-summary-v-copy is-tabular">
                <span>${n(C)}</span>
                <span class="au-status-pill au-status-pill--neutral">已注册</span>
              </span>
            </div>
          </div>
          <button type="button" class="au-primary" data-act="iv-go-login"><span>${F?"登录并开通":"登录并加入"}</span></button>
        `}}const N=F?`<b>${n(h.organizationName)}</b>已审核通过，设置密码后即以机构管理员身份开通。<span class="au-lead-meta">有效期至 ${n(h.expiresAt)}</span>`:`${n(h.inviterName||"机构管理员")}邀请你以${n(h.roleLabel||"成员")}身份加入<b>${n(h.organizationName)}</b>。<span class="au-lead-meta">有效期至 ${n(h.expiresAt)}</span>`,H=F?"完成开通":"注册并加入",xe=la(h),Re=F?`
        <div class="au-field">
          <div class="au-lab">
            <span class="au-lab-t">管理员账户</span>
            <span class="au-lab-status">${_i}<span>已核验</span></span>
          </div>
          <div class="au-verified-card">
            <div class="au-verified-row">
              <span class="au-verified-k">${h.targetChannel==="phone"?"手机号码":"电子邮箱"}</span>
              <span class="au-verified-v">${n(C)}</span>
            </div>
            ${h.verifiedSecondaryMasked?`
              <div class="au-verified-row">
                <span class="au-verified-k">${h.targetChannel==="phone"?"电子邮箱":"手机号码"}</span>
                <span class="au-verified-v">${n(h.verifiedSecondaryMasked)}</span>
              </div>`:""}
          </div>
        </div>`:`
        <div class="au-field">
          <div class="au-lab">
            <span class="au-lab-t">${O}</span>
            <span class="au-lab-status">${_i}<span>已核验</span></span>
          </div>
          <div class="au-locked-card">
            <span class="au-locked-val">${n(C)}</span>
          </div>
        </div>`,he=xe?(()=>{const be=xe==="phone",Fe=be?"手机号码":"电子邮箱",Te=be?"用于新设备登录、敏感操作与重置密码时的身份验证。":"机构管理员须绑定电子邮箱，用于接收订单、续费与安全通知。",st=be?"短信验证码":"邮件验证码",ut=be?"请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。":"请确认电子邮箱无误并检查垃圾邮件箱；如仍未收到，可点击页脚「联系我们」获取协助。";return`
            <div class="au-field ${D.iv_sec?"bad":""}" data-f="iv_sec">
              <div class="au-lab">
                <span class="au-lab-group">
                  <label for="au-iv_sec">${Fe}</label>
                  ${Nn("au-iv-sec-info",`${Fe}说明`,[Te])}
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_sec" name="iv_sec" class="au-in has-code-btn" type="${be?"tel":"email"}" inputmode="${be?"tel":"email"}" autocomplete="${be?"tel":"email"}" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(fe)}" aria-invalid="${D.iv_sec?"true":"false"}" />
                <button type="button" class="au-suffix au-getcode" data-act="iv-send-sec" ${K>0?"disabled":""}>
                  ${K>0?`${K} 秒后重发`:ie?"重新获取":"获取验证码"}
                </button>
              </div>
              <p class="au-err" id="au-iv_sec-err" aria-live="polite">${n(D.iv_sec??"")}</p>
              <p class="au-hint" id="au-iv_sec-hint" role="status" aria-live="polite">${ie?`验证码已发送至 ${n(ie)}`:""}</p>
            </div>

            <div class="au-field ${D.iv_seccode?"bad":""}" data-f="iv_seccode">
              <div class="au-lab">
                <label for="au-iv_seccode">${st}</label>
                <span data-role="iv-novcode-wrap" ${ie?"":"hidden"}>
                  <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-iv-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-iv-novcode-pop"><span>收不到验证码？</span></button>
                  <span id="au-iv-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
                    <span class="ws-info-text">${ut}</span>
                  </span>
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_seccode" name="iv_seccode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(le)}" aria-invalid="${D.iv_seccode?"true":"false"}" />
              </div>
              <p class="au-err" id="au-iv_seccode-err" aria-live="polite">${n(D.iv_seccode??"")}</p>
            </div>
          `})():"";return{title:`${P} ｜ PACOM Station`,bodyHtml:`
        <h1 class="au-h1">${P}</h1>
        <p class="au-lead">${N}</p>
        <form class="au-reg-form" data-reg-form="invite" novalidate>
          <fieldset ${ae?"disabled":""}>
            ${Re}

            <div class="au-field ${D.iv_name?"bad":""}" data-f="iv_name">
              <div class="au-lab"><label for="au-iv_name">姓名</label></div>
              <div class="au-ctl">
                <input id="au-iv_name" name="iv_name" class="au-in" type="text" autocomplete="name" value="${n(pe)}" aria-invalid="${D.iv_name?"true":"false"}" />
              </div>
              <p class="au-err" id="au-iv_name-err" aria-live="polite">${n(D.iv_name??"")}</p>
            </div>

            ${he}

            <div class="au-field ${D.iv_pwd?"bad":""}" data-f="iv_pwd">
              <div class="au-lab">
                <span class="au-lab-group">
                  <label for="au-iv_pwd">设置密码</label>
                  ${Nn("au-iv-pwd-info","设置密码说明",Ws)}
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_pwd" name="iv_pwd" class="au-in has-suffix" type="${ce?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(je)}" aria-invalid="${D.iv_pwd?"true":"false"}" />
                <button type="button" class="au-suffix au-eye" data-act="iv-toggle-eye" aria-controls="au-iv_pwd" aria-label="${ce?"隐藏密码":"显示密码"}">
                  ${ce?Qa:Ja}
                </button>
              </div>
              <p class="au-err" id="au-iv_pwd-err" aria-live="polite">${n(D.iv_pwd??"")}</p>
            </div>

            ${vt("au-iv_consent","iv_consent",me,"iv_consent")}

            <div class="au-ferr" id="au-reg-ferr" role="alert" ${M?"":"hidden"}>
              ${Ya}
              <span data-role="ferr-text">${n(M)}</span>
            </div>

            <button type="submit" class="au-primary" ${ae?"disabled":""}>
              ${ae?`<span class="au-spinner" aria-hidden="true"></span><span>${F?"正在开通…":"正在提交…"}</span>`:`<span>${H}</span>`}
            </button>
          </fieldset>
        </form>
      `}}function ft(){Ue.bind(e),e.querySelector('[data-act="iv-back-ws"]')?.addEventListener("click",()=>{Z(),a.onBackToWorkspace?a.onBackToWorkspace():a.onBackToLogin()}),e.querySelector('[data-act="iv-go-login"]')?.addEventListener("click",()=>{if(!L)return;const he=`#invite?token=${encodeURIComponent(L.token)}`,be=L.kind==="owner"?`登录后即可开通${L.organizationName}`:`登录后即可加入${L.organizationName}`;Z(),a.onGoLoginForInvite?a.onGoLoginForInvite(L.targetValue,be,he):a.onBackToLogin()}),e.querySelector('[data-act="iv-switch-account"]')?.addEventListener("click",()=>{if(!L)return;const he=`#invite?token=${encodeURIComponent(L.token)}`,Fe=`请使用 ${Xa(L.targetValue)} 登录以${L.kind==="owner"?"开通机构":"接受邀请"}`;Z(),a.onSwitchAccountForInvite?a.onSwitchAccountForInvite(he,Fe):a.onBackToLogin()}),e.querySelector('[data-act="iv-confirm-join"]')?.addEventListener("click",async()=>{if(!(ae||!L)){ae=!0,M="",$t();try{const he=await t.acceptInvitation({token:L.token});if(o)return;Z(),a.onAuthenticated(he)}catch(he){if(o)return;ae=!1,M=he instanceof Error?he.message:"暂时无法确认加入，请稍后再试。",$t()}}});const h=e.querySelector('form[data-reg-form="invite"]');if(!h||!L)return;const F=e.querySelector("#au-iv_name"),P=e.querySelector("#au-iv_sec"),O=e.querySelector("#au-iv_seccode"),C=e.querySelector("#au-iv_pwd"),N=e.querySelector("#au-iv_consent"),H=L.kind==="owner",xe=H?"完成开通":"注册并加入",Re=la(L);F?.addEventListener("input",()=>{pe=F.value,(D.iv_name||M)&&(delete D.iv_name,M="",Qe("iv_name"),Ke())}),P?.addEventListener("input",()=>{if(fe=P.value,ue+=1,ie||K>0){ie="",I();const he=e.querySelector("#au-iv_sec-hint");he&&(he.textContent="");const be=e.querySelector('[data-role="iv-novcode-wrap"]');be&&(be.hidden=!0),Ue.close(!1);const Fe=e.querySelector('[data-act="iv-send-sec"]');Fe&&(Fe.disabled=!1,Fe.textContent="获取验证码")}(D.iv_sec||M)&&(delete D.iv_sec,M="",Qe("iv_sec"),Ke())}),O?.addEventListener("input",()=>{le=O.value.replace(/\D/g,"").slice(0,6),O.value=le,(D.iv_seccode||M)&&(delete D.iv_seccode,M="",Qe("iv_seccode"),Ke())}),C?.addEventListener("input",()=>{je=C.value,(D.iv_pwd||M)&&(delete D.iv_pwd,M="",Qe("iv_pwd"),Ke())}),N?.addEventListener("change",()=>{me=N.checked,me&&D.iv_consent&&(delete D.iv_consent,Qe("iv_consent"))}),e.querySelector('[data-act="iv-send-sec"]')?.addEventListener("click",he=>{if(!Re)return;const be=Re==="phone"?Ka(fe):Vn(fe)?"":"请输入有效的电子邮箱";if(be){D.iv_sec=be,Qe("iv_sec"),P?.focus({preventScroll:!0});return}if(!me){d=()=>{me=!0,N&&(N.checked=!0),delete D.iv_consent,Qe("iv_consent"),zt(Re)},Bt("consent_ask",he.currentTarget);return}zt(Re)}),e.querySelector('[data-act="iv-toggle-eye"]')?.addEventListener("click",he=>{ce=!ce;const be=he.currentTarget;if(C){const Fe=C.selectionStart,Te=C.selectionEnd;C.type=ce?"text":"password",C.focus({preventScroll:!0}),Fe!==null&&Te!==null&&C.setSelectionRange(Fe,Te)}be.setAttribute("aria-label",ce?"隐藏密码":"显示密码"),be.innerHTML=ce?Qa:Ja}),h.addEventListener("submit",async he=>{if(he.preventDefault(),ae||!L)return;if(D={},M="",pe.trim()?Ea(pe.trim())>Pn&&(D.iv_name=`姓名不超过 ${Pn} 个字`):D.iv_name="请输入姓名",Re){const Te=Re==="phone"?Ka(fe):Vn(fe)?"":"请输入有效的电子邮箱";Te&&(D.iv_sec=Te),/^\d{6}$/.test(le.trim())||(D.iv_seccode=Re==="phone"?"请输入 6 位短信验证码":"请输入 6 位邮件验证码")}const be=Zs(je);be&&(D.iv_pwd=be),me||(D.iv_consent="请阅读并同意隐私政策和使用条款");const Fe=Re?["iv_name","iv_sec","iv_seccode","iv_pwd","iv_consent"]:["iv_name","iv_pwd","iv_consent"];for(const Te of Fe)Qe(Te);if(Ke(),Object.keys(D).length>0){const Te=Object.keys(D)[0];e.querySelector(`#au-${Te}`)?.focus({preventScroll:!0});return}ae=!0,Ct(H?"正在开通…":"正在提交…",xe);try{const Te=await t.acceptInvitation({token:L.token,displayName:pe.trim(),password:je,consentAcceptedAt:new Date().toISOString(),...Re?{secondaryContact:Rt(fe),secondaryVerificationCode:le.trim()}:{}});if(o)return;Z(),a.onAuthenticated(Te)}catch(Te){if(o)return;ae=!1,M=Te instanceof Error?Te.message:"暂时无法完成激活，请稍后再试。",Ct(H?"正在开通…":"正在提交…",xe),Ke()}})}function $t(){k?.(),k=null,Ue.close(!1);let h="";if(c||p){const F=Aa();document.title=F.title,h=F.bodyHtml}else if(g){const F=ta();document.title=F.title,h=F.bodyHtml}else document.title="注册 ｜ PACOM Station",h=`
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
            <main class="au-group">
              <div class="au-logo">${Ml}</div>
              ${h}
            </main>
          </div>
          ${zl()}
        </section>
        <aside class="au-art" aria-hidden="true">
          <div class="au-art-frame">
            <img src="./media/auth-hero.webp" alt="" />
          </div>
        </aside>
      </div>
      <div data-role="modal-host"></div>
    `,e.querySelectorAll('[data-act="back-login"]').forEach(F=>{F.addEventListener("click",()=>{Z(),a.onBackToLogin()})}),e.querySelectorAll('[data-act="open-contact"]').forEach(F=>{F.addEventListener("click",P=>{Bt("contact",P.currentTarget)})}),e.querySelector('[data-act="ask-withdraw"]')?.addEventListener("click",F=>{!c||!t.withdrawJoinApplication||b||Bt("withdraw_confirm",F.currentTarget)}),e.querySelectorAll('[data-act="copy-receipt"]').forEach(F=>{F.addEventListener("click",()=>{const P=F.dataset.copyVal??"";P&&(navigator.clipboard?.writeText&&navigator.clipboard.writeText(P).catch(()=>{}),F.classList.add("is-copied"),F.setAttribute("aria-label","已复制申请单号"),F.innerHTML=Fl,ye!==null&&window.clearTimeout(ye),ye=window.setTimeout(()=>{ye=null,F.classList.remove("is-copied"),F.setAttribute("aria-label","复制申请单号"),F.innerHTML=ho},1800))})}),!c&&!p&&!g?(e.querySelectorAll('[data-act="switch-reg-tab"]').forEach(F=>{F.addEventListener("click",()=>{const P=F.dataset.tab;P&&Ut(P,!1)}),F.addEventListener("keydown",P=>{const O=Ta.indexOf(s);P.key==="ArrowRight"?(P.preventDefault(),Ut(Ta[(O+1)%Ta.length],!0)):P.key==="ArrowLeft"?(P.preventDefault(),Ut(Ta[(O-1+Ta.length)%Ta.length],!0)):P.key==="Home"?(P.preventDefault(),Ut(Ta[0],!0)):P.key==="End"&&(P.preventDefault(),Ut(Ta[Ta.length-1],!0))})}),Dt(),Gn(e)):g&&!S&&ft(),k=Pl(e)}$t(),g&&$&&!c&&!p?(async()=>{try{const h=await t.getInvitationPreview($);if(o)return;if(L=h,pe=h.prefillName??"",S=!1,$t(),!f&&h.status==="pending"&&!h.accountExists){const F=la(h),P=pe.trim()?F?"#au-iv_sec":"#au-iv_pwd":"#au-iv_name";e.querySelector(P)?.focus({preventScroll:!0})}}catch(h){if(o)return;S=!1,te=h instanceof Error?h.message:"暂时无法读取邀请信息，请稍后再试。",$t()}})():!g&&!c&&!p&&Le.replace(/\D/g,"").length===9&&(Jt(Le),e.querySelector("#au-jn_name")?.focus({preventScroll:!0}))}function Dd(e){const t=e.replace(/^#\/?/,"").split("?")[0]??"";return t==="login"||t==="register"||t==="join"||t==="apply"||t==="invite"}function zd(e){const t=e.replace(/^#\/?/,""),[a="",o=""]=t.split("?"),s=new URLSearchParams(o);if(a==="invite")return{kind:"invite",inviteToken:(s.get("token")??"").trim()};if(a==="register"||a==="join"||a==="apply"){const r=s.get("tab");return{kind:"register",initialMode:a==="apply"||r==="apply"?"apply":"join",prefillCode:s.get("code")??void 0}}return{kind:"login"}}export{Oa as a,Cd as b,Ad as c,Fd as d,Md as e,qd as f,Ae as g,Ga as h,Dd as i,ji as j,_d as m,zd as p,gl as r,an as s,Ld as u,oa as w};
