import{j as wi,R as Ro,n as In,e as Gn,h as vr,B as Ut,k as gr,M as fo,z as br,a as Ts,b as hr,g as yr}from"./contracts-Ci8IAzUY.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const i of r.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&o(i)}).observe(document,{childList:!0,subtree:!0});function a(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function o(s){if(s.ep)return;s.ep=!0;const r=a(s);fetch(s.href,r)}})();let Rs;function hd(e){Rs=e}const Yt={get persistent(){return Rs?.persistent??globalThis.localStorage},get tab(){return Rs?.tab??globalThis.sessionStorage}};function Ka(e,t,a){const o=e.floors.find(r=>r.id===a),s=o&&e.buildings.find(r=>r.id===o.buildingId);return!!s&&!t.allowedZoneIds?.length&&t.allowedFloorIds.includes(a)&&t.allowedBuildingIds.includes(s.id)&&t.allowedProjectIds.includes(s.projectId)}function pl(e){const t=e.filter(a=>a.hardwareBinding).length;return t?`仍有 ${e.length} 台登记设备，其中 ${t} 台已绑定。请先解绑，再移除登记设备。`:e.length?`仍有 ${e.length} 台登记设备，移除设备后可删除。`:""}function fa(e){const t=typeof e=="object"&&e!==null&&"status"in e?e.status:void 0,a=typeof e=="object"&&e!==null&&"code"in e?String(e.code??""):"",o=e instanceof Error?e.message:String(e),s=o.replace(/^\s*(?:400|401|403|404|409|500)\s+[A-Z_]+:\s*/i,"").trim()||o;return typeof t=="number"?{status:t===403?"forbidden":"error",detail:s}:{status:a.toUpperCase()==="FORBIDDEN"||/^403\b|\bFORBIDDEN\b|无权/i.test(o)?"forbidden":"error",detail:s}}function xa(e,t,a){const o=a.allowedZoneIds?.length?new Set(a.allowedZoneIds):null;return e.filter(s=>!(s.floorId!==t||o&&(!s.logicalZoneId||!o.has(s.logicalZoneId))))}function Ks(e,t,a,o,s){if(!t.allowedFloorIds.includes(e))return{alarms:[],orders:[]};const r=!!t.allowedZoneIds?.length,i=new Set(xa(a,e,t).map(v=>v.id)),m=o.filter(v=>v.floorId===e&&(!r||i.has(v.deviceId))),g=new Set(m.map(v=>v.id));return{alarms:m,orders:s.filter(v=>v.floorId===e&&(!r||(v.deviceId?i.has(v.deviceId):!!(v.alarmId&&g.has(v.alarmId)))))}}function Na(e,t){const a=e.projects.filter(v=>t.allowedProjectIds.includes(v.id)),o=new Set(a.map(v=>v.id)),s=e.buildings.filter(v=>o.has(v.projectId)&&t.allowedBuildingIds.includes(v.id)),r=new Set(s.map(v=>v.id)),i=e.floors.filter(v=>r.has(v.buildingId)&&t.allowedFloorIds.includes(v.id)),m=new Set(i.map(v=>v.id)),g=e.zones.filter(v=>m.has(v.floorId)&&(!t.allowedZoneIds?.length||t.allowedZoneIds.includes(v.id)));return{projects:a,buildings:s,floors:i,zones:g}}function n(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}const $r={"building-2":'<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>',"chart-column":'<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',"triangle-alert":'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',sparkles:'<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/>',"settings-2":'<path d="M20 7h-9"/><path d="M14 17H5"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/>',network:'<rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',"chevrons-up-down":'<path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',"chevron-left":'<path d="m15 18-6-6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',plus:'<path d="M5 12h14"/><path d="M12 5v14"/>',minus:'<path d="M5 12h14"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',"refresh-cw":'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',"arrow-left":'<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',star:'<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',check:'<path d="M20 6 9 17l-5-5"/>',menu:'<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',settings:'<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',"log-out":'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>',"panel-left":'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/>',"layout-dashboard":'<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',layers:'<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',"map-pin":'<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',list:'<path d="M3 12h.01"/><path d="M3 18h.01"/><path d="M3 6h.01"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M8 6h13"/>',"folder-kanban":'<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/><path d="M8 10v4"/><path d="M12 10v2"/><path d="M16 10v6"/>',waypoints:'<circle cx="12" cy="4.5" r="2.5"/><path d="m10.2 6.3-3.9 3.9"/><circle cx="4.5" cy="12" r="2.5"/><path d="M7 12h10"/><circle cx="19.5" cy="12" r="2.5"/><path d="m13.8 17.7 3.9-3.9"/><circle cx="12" cy="19.5" r="2.5"/>',plug:'<path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/>',calendar:'<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',zap:'<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',"shield-check":'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',"key-round":'<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',"more-horizontal":'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',pencil:'<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',"trash-2":'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>',upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',"clipboard-check":'<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>'};function wr(e){return e>=20?"1.5":e>=16?"1.75":e>=14?"2":"2.25"}function Ce(e,t=16,a=""){const o=wr(t);return`<svg${a?` class="${a}"`:""} width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${o}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;">${$r[e]}</svg>`}const cs="pacom.web.spaceScope.v1";function Sr(){try{if(Yt.tab){const e=Yt.tab.getItem(cs);if(e){const t=JSON.parse(e);if(t&&typeof t=="object"&&"level"in t)return t}}}catch{}return{level:"all-projects"}}let ns;function sn(){return ns??=Sr()}function nn(e){ns=e;try{Yt.tab&&Yt.tab.setItem(cs,JSON.stringify(e))}catch{}return ns}function xr(){try{return!!Yt.tab.getItem(cs)}catch{return!1}}function Si(){ns={level:"all-projects"};try{Yt.tab&&Yt.tab.removeItem(cs)}catch{}}function xi(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面"))return 999;const a=t.match(/(-?\d+)/);if(!a)return 0;const o=Number(a[1]);return t.startsWith("B")?-Math.abs(o):o}function ul(e){if(e==="all")return{level:"all-projects"};const t=e.split(":");return t[0]==="project"&&t[1]?{level:"project",projectId:t[1]}:t[0]==="building"&&t[1]&&t[2]?{level:"building",projectId:t[1],buildingId:t[2]}:t[0]==="floor"&&t[1]&&t[2]&&t[3]?{level:"floor",projectId:t[1],buildingId:t[2],floorId:t[3]}:{level:"all-projects"}}function la(e){switch(e.level){case"all-projects":return"all";case"project":return"project:"+e.projectId;case"building":return["building",e.projectId,e.buildingId].join(":");case"floor":return["floor",e.projectId,e.buildingId,e.floorId].join(":")}}function kr(e){const t=Na(e.tree,e.session.scope),a=e.maxGranularity??"floor",o=t.projects.map(h=>({key:"project:"+h.id,names:[h.name],level:"project"})),s=new Map(t.projects.map(h=>[h.id,h.name])),r=new Map(t.buildings.map(h=>[h.id,{key:["building",h.projectId,h.id].join(":"),names:[s.get(h.projectId),h.name],parent:"project:"+h.projectId,level:"building"}])),i=new Set(e.alarmFloorIds),m=a==="floor"?[...t.floors].sort((h,E)=>xi(E.name)-xi(h.name)).map(h=>{const E=r.get(h.buildingId);return{key:"floor:"+E.key.slice(9)+":"+h.id,names:[...E.names,h.name],parent:E.key,level:"floor",alarm:i.has(h.id)}}):[],g={key:"all",level:"all",names:["全部项目"]},v=[g,...o,...a==="project"?[]:r.values(),...m],c=new Map(v.map(h=>[h.key,h])),f=e.scope??sn();let $=la(f);return a==="project"&&f.level!=="all-projects"&&($="project:"+f.projectId),a==="building"&&f.level==="floor"&&($=["building",f.projectId,f.buildingId].join(":")),{choices:v,byKey:c,selected:c.get($)??g,granularity:a,projectCount:o.length}}function Ir(e){const t=e.selected,a=t.parent?e.byKey.get(t.parent):void 0,o=t.level==="project"?t.key:t.level==="building"?t.parent:a?.parent,s=t.level==="building"?t.key:t.level==="floor"?t.parent:"";return{project:o||e.choices.find(r=>r.level==="project")?.key||"",building:s||e.choices.find(r=>r.level==="building"&&r.parent===(o||e.choices[1]?.key))?.key||"",column:t.level==="all"?"project":t.level,query:""}}function ml(e,t){const{choices:a,selected:o,granularity:s,byKey:r}=e;function i(h,E=!1,x=h.names.at(-1),b=""){const d=h.key===o.key&&!E,y=E&&(t.building===h.key||t.project===h.key);return`<button type="button" class="pacom-space-pop-item${d?" is-active":""}" ${E?"data-space-browse":"data-global-space-pick"}="${n(h.key)}"
      ${E?'aria-label="'+n("浏览"+x+"下级空间")+'"':'aria-current="'+d+'"'} ${y?'data-preview="true"':""}>
      <span class="pacom-space-choice-copy"><span>${n(x)}${h.alarm?'<i class="pacom-elev-dot" aria-label="有告警"></i>':""}</span>${b?"<small>"+n(b)+"</small>":""}</span>
      ${d?Ce("check",16):E?Ce("chevron-right",16):""}</button>`}const m=h=>h.normalize("NFKC").toLowerCase().trim(),g=m(t.query).split(/[\s/|｜]+/u).filter(Boolean);if(g.length){const h=a.filter(x=>g.every(b=>m(x.names.join(" ")).includes(b))),E=x=>g.includes(m(x.names.at(-1)))?0:1;return h.sort((x,b)=>E(x)-E(b)),`<div class="pacom-space-pop-col" data-search-results><span class="pacom-space-pop-label" role="status">${h.length?h.length+" 个结果":s==="project"?"未找到匹配项目":"未找到匹配空间"}</span>
      ${h.map(x=>i(x,!1,x.names.at(-1),x.names.slice(0,-1).join(" / "))).join("")}
      ${h.length?"":'<button type="button" class="pacom-btn" data-clear-space-search>清除搜索</button>'}</div>`}function v(h,E,x,b){return`<div class="pacom-space-pop-col" data-space-column="${h}" ${t.column===h?"data-shown":""}>
      ${b?`<button type="button" class="pacom-space-back" data-space-back="${b}" aria-label="返回上一级">${Ce("chevron-left",14)} 返回</button>`:""}
      <span class="pacom-space-pop-label" role="heading" aria-level="2">${n(E)}</span>${x}</div>`}const c=a[0],f=[v("project","项目",i(c)+a.filter(h=>h.level==="project").map(h=>i(h,s!=="project")).join(""))],$=r.get(t.project);if($&&s!=="project"){const h=a.filter(x=>x.level==="building"&&x.parent===$.key);f.push(v("building",$.names[0]+" / 楼宇",i($,!1,"选择整个项目")+h.map(x=>i(x,s==="floor")).join(""),"project"));const E=r.get(t.building);s==="floor"&&E?.parent===$.key&&f.push(v("floor",E.names.at(-1)+" / 楼层",i(E,!1,"选择整栋")+a.filter(x=>x.parent===E.key).map(x=>i(x)).join(""),"building"))}return f.join("")}function jr(e,t,a){if(!t.projectCount)return"";const o=t.selected.names,s=o.join(" / "),r=o.map((m,g)=>g<o.length-1?`<span class="pacom-path-muted">${n(m)}</span>`:n(m)).join(" ｜ "),i=t.granularity==="project"?"搜索项目":t.granularity==="building"?"搜索项目或楼宇":"搜索项目、楼宇或楼层";return`${e.placement==="content"?"":'<span class="pacom-title-slash" aria-hidden="true">/</span>'}
    <div class="pacom-path-wrap" data-role="global-space-wrap">
      <button type="button" class="pacom-path-trigger" data-global-space-toggle="1" aria-expanded="${e.isOpen}" aria-haspopup="dialog" aria-label="查看范围，${n(s)}" title="${n(s)}">
        <span>${r}</span>${Ce("chevron-down",16)}</button>
      ${e.isOpen?`<div popover="manual" class="pacom-space-popover pacom-path-popover" role="dialog" aria-label="${t.granularity==="project"?"切换项目":"切换空间"}" data-role="global-space-pop">
        <div class="pacom-space-pop-head">${Ce("search",16)}<input name="globalSpaceSearch" autocomplete="off" data-global-space-search aria-label="${i}" placeholder="${i}" value="${n(a.query)}">
          <button type="button" class="pacom-space-close" data-close-space aria-label="关闭">${Ce("x",16)}</button></div>
        <div class="pacom-space-pop-cols">${ml(t,a)}</div></div>`:""}
    </div>`}function Kn(){let e,t,a=!1,o=!1,s=!1,r,i,m="",g;const v=new Map;let c,f=!1,$;return{deferWhileComposing(h){return!f||!i?.isConnected?!1:($=h,!0)},render(h){c?.abort(),r=void 0,f=!1,$=void 0;const E=typeof document>"u"?null:document.activeElement,x=a&&h.isOpen?i:void 0;if(v.clear(),x?.querySelectorAll(".pacom-space-pop-col").forEach(b=>v.set(b.dataset.spaceColumn??"results",b.scrollTop)),m="",E&&x?.contains(E)){const b=["data-global-space-pick","data-space-browse","data-space-back","data-close-space","data-clear-space-search","data-global-space-search"].find(d=>E.hasAttribute(d));m=b?"["+b+'="'+CSS.escape(E.getAttribute(b)??"")+'"]':"[data-global-space-search]"}return i=void 0,g=a&&h.isOpen&&typeof HTMLInputElement<"u"&&E instanceof HTMLInputElement&&E.hasAttribute("data-global-space-search")?[E.selectionStart??0,E.selectionEnd??0]:void 0,e=kr(h),(!a||!h.isOpen)&&(t=Ir(e)),a=h.isOpen,jr(h,e,t)},bind(h,E){const x=h.querySelector("button.pacom-path-trigger");o&&x&&(x.focus({preventScroll:!0}),o=!1),x?.addEventListener("click",Z=>{Z.stopPropagation(),s=Z.detail===0,E.onToggle()});function b(Z){const D=Z.dataset.globalSpacePick;!D||!e?.byKey.has(D)||(o=a,r?.(!0),E.onPick(nn(ul(D))))}function d(Z){Z.querySelectorAll("[data-global-space-pick]").forEach(D=>{D.addEventListener("click",ue=>{ue.stopPropagation(),b(D)})})}if(d(h),!a||!x)return;const y=h.querySelector('[data-role="global-space-pop"]'),V=y?.querySelector("[data-global-space-search]"),ee=y?.querySelector(".pacom-space-pop-cols");if(!y||!V||!ee)return;i=y,y.toggleAttribute("data-keyboard-focus",s),c=new AbortController;const{signal:de}=c;function fe(){f=!1;const Z=$;$=void 0,Z&&queueMicrotask(()=>{h.isConnected&&Z()})}function pe(Z=!1){de.aborted||(c?.abort(),r=void 0,a=!1,i=void 0,E.onDismiss(),fe(),y.remove(),x.setAttribute("aria-expanded","false"),Z&&x.focus({preventScroll:!0}))}r=pe,y.addEventListener("pointerdown",()=>{s=!1,y.removeAttribute("data-keyboard-focus")});function re(){const Z=x.getBoundingClientRect(),D=window.visualViewport,ue=D?.width??innerWidth,q=D?.height??innerHeight,C=D?.offsetLeft??0,W=D?.offsetTop??0;if(Z.bottom<=W||Z.top>=W+q||Z.right<=C||Z.left>=C+ue){pe();return}const J=Math.min(ue-16,e.granularity==="floor"?640:e.granularity==="building"?480:Math.max(280,Z.width)),ve=W+q-Z.bottom-14,We=Z.top-W-14,at=ve<220&&We>ve,K=Math.max(0,at?We:ve);y.toggleAttribute("data-narrow",J<520),y.style.width=J+"px",y.style.maxHeight=K+"px",y.style.left=Math.max(C+8,Math.min(Z.left,C+ue-J-8))+"px",y.style.top=(at?Z.top-6-y.offsetHeight:Z.bottom+6)+"px"}function B(Z=!1){ee.innerHTML=ml(e,t),d(ee),re(),Z&&ee.querySelector("[data-shown] .pacom-space-pop-item")?.focus()}y.showPopover?.(),re();const le=ee.querySelector("[aria-current=true]"),oe=le?.closest(".pacom-space-pop-col");!v.size&&le&&oe&&le.getClientRects().length&&(oe.scrollTop+=Math.max(0,le.getBoundingClientRect().bottom-oe.getBoundingClientRect().bottom)),ee.querySelectorAll(".pacom-space-pop-col").forEach(Z=>{const D=v.get(Z.dataset.spaceColumn??"results");D!==void 0&&(Z.scrollTop=D)}),m&&(y.querySelector(m)??V).focus({preventScroll:!0}),g&&V.setSelectionRange(...g);function be(){!f&&t.query!==V.value&&(t.query=V.value,B())}V.addEventListener("compositionstart",()=>{f=!0}),V.addEventListener("compositionend",()=>{fe(),be()}),V.addEventListener("input",be),y.addEventListener("click",Z=>{Z.stopPropagation();const D=Z.target.closest("button");if(!D)return;if(D.hasAttribute("data-close-space"))return pe(!0);if(D.hasAttribute("data-clear-space-search")){V.value=t.query="",B(),V.focus();return}const ue=D.dataset.spaceBack;if(ue==="project"||ue==="building"){t.column=ue,B(!0);return}const q=e.byKey.get(D.dataset.spaceBrowse??"");if(q?.level==="project")t.project=q.key,t.building=e.choices.find(C=>C.parent===q.key)?.key??"",t.column="building";else if(q?.level==="building")t.building=q.key,t.column="floor";else return;B(!0)}),y.addEventListener("keydown",Z=>{if(["Tab","ArrowDown","ArrowUp","Home","End"].includes(Z.key)&&(s=!0,y.setAttribute("data-keyboard-focus","")),Z.isComposing||Z.keyCode===229)return;if(Z.key==="Escape"){Z.preventDefault(),Z.stopPropagation(),pe(!0);return}if(!["ArrowDown","ArrowUp","Home","End"].includes(Z.key)||Z.target===V&&["Home","End"].includes(Z.key))return;const ue=[...(Z.target.closest(".pacom-space-pop-col")??ee).querySelectorAll(".pacom-space-pop-item")].filter(J=>J.getClientRects().length);if(!ue.length)return;Z.preventDefault();const q=ue.indexOf(document.activeElement),C=ue.length-1,W=Z.key==="Home"?0:Z.key==="End"?C:Z.key==="ArrowDown"?Math.min(C,q+1):q<0?C:Math.max(0,q-1);ue[W]?.focus()});const se=Z=>{Z.target instanceof Node&&!y.contains(Z.target)&&!x.contains(Z.target)&&pe()};document.addEventListener("focusin",se,{signal:de}),document.addEventListener("pointerdown",se,{capture:!0,signal:de}),window.addEventListener("resize",re,{signal:de}),window.visualViewport?.addEventListener("resize",re,{signal:de}),window.visualViewport?.addEventListener("scroll",re,{signal:de}),document.addEventListener("scroll",Z=>{y.contains(Z.target)||re()},{capture:!0,signal:de});const Ue=new IntersectionObserver(Z=>{Z.some(D=>!D.isIntersecting)&&pe()});Ue.observe(x);const Ze=new MutationObserver(()=>{y.isConnected||c?.abort()});Ze.observe(h.ownerDocument.body,{childList:!0,subtree:!0}),de.addEventListener("abort",()=>{Ze.disconnect(),Ue.disconnect()},{once:!0})}}}function Er(e){const t=new Map,a=2e3,o=()=>t.clear(),s=(i,m)=>{const g=t.get(i);if(g&&g.expiresAt>Date.now())return g.promise;const v={promise:m(),expiresAt:1/0};return t.set(i,v),v.promise.then(()=>{v.expiresAt=Date.now()+a},()=>{t.get(i)===v&&t.delete(i)}),v.promise};return{adapter:new Proxy(e,{get(i,m,g){if(m==="subscribeFloorEvents")return(c,f,$,h)=>i.subscribeFloorEvents(c,E=>((E.type==="telemetry.updated"||E.type==="device.connectivity")&&t.delete(`getFloorDevices:${c}`),E.type==="alarm.changed"&&(t.delete(`listAlarms:${c}`),t.delete(`listWorkOrders:${c}`)),f(E)),()=>{t.delete(`getFloorDevices:${c}`),t.delete(`listAlarms:${c}`),t.delete(`listWorkOrders:${c}`),$?.()},h);if(m==="getSpatialTree")return()=>s("getSpatialTree",()=>i.getSpatialTree());if(m==="getFloorDevices")return c=>s(`getFloorDevices:${c}`,()=>i.getFloorDevices(c));if(m==="listAlarms")return c=>s(`listAlarms:${c}`,()=>i.listAlarms(c));if(m==="listWorkOrders")return c=>s(`listWorkOrders:${c}`,()=>i.listWorkOrders(c));const v=Reflect.get(i,m,g);if(typeof v=="function"){const c=String(m),f=c.startsWith("get")||c.startsWith("list")||c.startsWith("subscribe")||c.startsWith("preview");return(...$)=>{f||o();const h=v.apply(i,$);return!f&&h instanceof Promise?h.finally(o):h}}return v}}),clear:o}}const yo=new WeakMap;function os(e,t){const a=document.activeElement,o=a&&yo.get(a);return!o||!e.contains(a)?!1:(o.redraw=t,!0)}function fl(e){const t=yo.get(e);yo.delete(e),t?.redraw&&queueMicrotask(()=>{e.isConnected&&t.redraw?.()})}function Lr(e){if(e){e.addEventListener("pointerdown",()=>{yo.set(e,{})});for(const t of["pointerup","pointercancel","lostpointercapture","blur"])e.addEventListener(t,()=>{setTimeout(()=>fl(e),0)})}}function Pa(e,t){if(!e)return;let a=!1,o;const s=r=>{a||r.isComposing||o===e.value||(o=e.value,t(r))};e.addEventListener("compositionstart",()=>{a=!0,yo.set(e,{})}),e.addEventListener("compositionend",r=>{a=!1,fl(e),s(r)}),e.addEventListener("input",s)}typeof customElements<"u"&&!customElements.get("pacom-workspace-body")&&customElements.define("pacom-workspace-body",class extends HTMLElement{resize;frame=0;wide=[];main;connectedCallback(){const e=this.querySelector("main");if(!e||typeof ResizeObserver>"u")return;this.main=e;const t=[...e.querySelectorAll(".pacom-table-wrap > table.pacom-table")].filter(o=>o.tHead);if(!t.length)return;const a=()=>{this.wide=[];for(const o of t){const s=o.parentElement,r=o.getBoundingClientRect().width>s.clientWidth+.5;if(s.dataset.tableWidth=r?"wide":"fit",r){const i=o.closest(".pacom-subnav-main"),m=i&&getComputedStyle(i).overflowY==="auto"?i:e;this.wide.push({table:o,pane:m})}else o.tHead.style.removeProperty("--table-head-shift")}this.positionHeads()};this.resize=new ResizeObserver(a);for(const o of t)this.resize.observe(o),this.resize.observe(o.parentElement);this.resize.observe(e),a(),e.addEventListener("scroll",this.onScroll,{capture:!0,passive:!0})}positionHeads(){const e=this.main.getBoundingClientRect().top+this.main.clientTop;for(const{table:t,pane:a}of this.wide){const o=t.getBoundingClientRect(),s=t.tHead,r=Math.max(e,a.getBoundingClientRect().top+a.clientTop),i=Math.max(0,Math.min(r-o.top,o.height-s.offsetHeight));s.style.setProperty("--table-head-shift",i+"px")}}onScroll=e=>{this.frame||!this.wide.length||e.target!==this.main&&!this.wide.some(({pane:t})=>t===e.target)||(this.frame=requestAnimationFrame(()=>{this.frame=0,this.positionHeads()}))};disconnectedCallback(){this.resize?.disconnect(),this.main?.removeEventListener("scroll",this.onScroll,!0),cancelAnimationFrame(this.frame)}});const ki=".pacom-home-directory-body, .pacom-subnav-main, .pacom-subnav-layout .pacom-left-pane > .pacom-list, .pacom-table-wrap";function Ii(e){if(e.dataset.scrollPane)return e.dataset.scrollPane;const t=e.querySelector(":scope > table > thead");return t?"table:"+t.textContent?.trim():e.className}function Cr(e,t){if(!e||e.dataset.scrollKey!==t)return;const a=e.scrollTop,o=new Map;for(const s of e.querySelectorAll(ki))(s.scrollLeft||s.scrollTop)&&o.set(Ii(s),{top:s.scrollTop,left:s.scrollLeft});return s=>{for(const r of s.querySelectorAll(ki)){const i=o.get(Ii(r));i&&r.scrollTo(i)}s.scrollTop=a}}const Sa={home:"首页",analysis:"数据分析",alarms:"告警工单",scenes:"场景",settings:"运行设置",deployment:"系统部署",account:"机构与账户"};function Ca(e,t,a){const o=Sa[t],s=JSON.stringify(a.scrollContext??[]),r=Cr(e.querySelector(`#${t}-content`),s),i=document.activeElement,m=i?.closest('[role="tablist"]'),g=m&&e.contains(m)?{label:m.getAttribute("aria-label"),index:[...m.querySelectorAll(vl)].indexOf(i)}:void 0,v=i?.closest(".pacom-unified-rail button[aria-current]")&&e.contains(i),c=t==="deployment"?"部署正文":o+"正文";e.innerHTML=`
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
          <main id="${t}-content" class="pacom-workspace-content" tabindex="-1" aria-label="${c}">
            ${a.menu?a.body:`<div class="pacom-page-layout">${a.body}</div>`}
          </main>
        </pacom-workspace-body>
        ${a.dock??""}
      </div>
    </div>
    ${a.dialogs??""}`;const f=e.querySelector(`#${t}-content`);f&&(f.dataset.scrollKey=s,r?.(f)),qr(e,g);const $=e.querySelector(".pacom-unified-rail"),h=$?.querySelector('[aria-current="true"]');$?.addEventListener("focusin",E=>{E.target instanceof HTMLElement&&ss($,E.target,!0)}),$&&h&&(v&&h.focus({preventScroll:!0}),ss($,h,!0)),e.querySelector(".pacom-header-meta")?.dispatchEvent(new Event("pacom-workspace-header",{bubbles:!0}))}function ss(e,t,a=!1){const o=e.scrollWidth>e.clientWidth,s=a&&e.scrollHeight>e.clientHeight;if(!o&&!s)return;const r=e.getBoundingClientRect(),i=t.getBoundingClientRect(),m=a?parseFloat(getComputedStyle(e).paddingLeft):0,g=(v,c,f,$)=>v<f?v-f:Math.max(0,c-$);if(o){const v=r.left+e.clientLeft;e.scrollLeft+=g(i.left,i.right,v+m,v+e.clientWidth-m)}if(s){const v=r.top+e.clientTop;e.scrollTop+=g(i.top,i.bottom,v+m,v+e.clientHeight-m)}}const vl='button[role="tab"]:not(:disabled)';function qr(e,t){for(const a of e.querySelectorAll('[role="tablist"]')){const o=[...a.querySelectorAll(vl)],s=g=>o.forEach(v=>{v.tabIndex=v===g?0:-1}),r=o.find(g=>g.getAttribute("aria-selected")==="true")??o[0],i=t&&t.index>=0&&t.label===a.getAttribute("aria-label"),m=i&&o[t.index]||r;s(m),m&&(i&&m.focus({preventScroll:!0}),ss(a,m)),a.addEventListener("focusout",g=>{(!(g.relatedTarget instanceof Node)||!a.contains(g.relatedTarget))&&s(o.find(v=>v.getAttribute("aria-selected")==="true")??r)}),a.addEventListener("keydown",g=>{const v=o.indexOf(g.target);if(v<0||g.altKey||g.ctrlKey||g.metaKey)return;let c;switch(g.key){case"ArrowLeft":c=(v+o.length-1)%o.length;break;case"ArrowRight":c=(v+1)%o.length;break;case"Home":c=0;break;case"End":c=o.length-1;break;default:return}g.preventDefault(),s(o[c]);const f=o[c];f&&(f.focus({preventScroll:!0}),ss(a,f))})}}const Cs=["org_admin","project_admin","operator","space_user"],Ar=[{module:"首页与设备控制",org_admin:{text:"机构全范围读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"授权范围读写",tone:"online"},space_user:{text:"授权空间可控",tone:"online"}},{module:"数据分析与报表导出",org_admin:{text:"查看与导出",tone:"online"},project_admin:{text:"查看与导出",tone:"online"},operator:{text:"查看与导出",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"告警工单与运维工单",org_admin:{text:"处置与派单",tone:"online"},project_admin:{text:"处置与派单",tone:"online"},operator:{text:"处置与派单",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"场景与快捷场景",org_admin:{text:"编排与执行",tone:"online"},project_admin:{text:"编排与执行",tone:"online"},operator:{text:"执行与编排",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"运行设置（日历/能耗/保护）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"系统部署（项目/设备/拓扑）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"成员管理与限时提权审批",org_admin:{text:"机构级管理与审批",tone:"accent"},project_admin:{text:"项目内管理与审批",tone:"accent"},operator:{text:"仅查看本人提权",tone:"neutral"},space_user:{text:"不可见",tone:"neutral"}},{module:"安全与操作审计日志（SR 6.1）",org_admin:{text:"只读查阅（防篡改）",tone:"accent"},project_admin:{text:"只读查阅（防篡改）",tone:"accent"},operator:{text:"无权访问",tone:"neutral"},space_user:{text:"无权访问",tone:"neutral"}}];function ct(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function qs(e){return e?e.slice(0,16).replace("T"," "):"—"}function Bo(e){return e==="deployment"?"系统部署":"运行设置"}async function Mr(e,t,a,o,s){const r=a.scope.canManageMembers,i=a.scope.canGrantOverride,m=a.scope.canViewAuditLogs,g=i||a.role==="operator",v=a.role!=="space_user";let c="profile";const f=t.mode==="live";let $=[],h=[],E=[],x={state:"loaded"},b={state:"loaded"},d={state:"loaded"};function y($e,ne){const{status:G,detail:Y}=fa($e);return G==="forbidden"?{state:"forbidden",message:`无权查看${ne}（403）`}:{state:"error",message:`${ne}加载失败：${Y}`}}let V="",ee="all",de="all",fe="all",pe=!1,re=!1,B="",le=a.displayName,oe=a.role==="org_admin"?"机构负责人":a.role==="project_admin"?"项目负责人":a.role==="operator"?"运行值守工程师":"园区空间用户",be=f?"":"138-0013-8072",se="",Ue="";const Ze={profile:{label:"个人资料",icon:"user",subtitle:"管理个人联系信息、查看当前角色与空间授权范围，以及本人正在生效的临时提权。"},members:{label:"成员管理",icon:"users",subtitle:"严格落实唯一账号与独立认证（SR 1.1），按 4 级角色与空间范围维护机构成员。"},roles:{label:"角色权限",icon:"shield-check",subtitle:"遵循 IEC 62443-3-3 与等保 2.0 最小权限原则，写权限与读权限严格隔离。"},overrides:{label:"限时提权",icon:"key-round",subtitle:"按 IEC 62443-3-3 SR 2.1 RE 3 为运营人员授予限时修改权，必须记录审批人与事由，到期自动收回。"},audit:{label:"审计日志",icon:"file-text",subtitle:"按 SR 6.1 仅授权管理员只读访问，防篡改记录所有登录、控制、配置变更与越权拦截事件。"}};async function Z($e){const[ne,G,Y,ce]=await Promise.allSettled([$e?t.getSession():Promise.resolve(null),v?t.listOrgMembers():Promise.resolve([]),g?t.listOverrides():Promise.resolve([]),m?t.listAuditLogs():Promise.resolve([])]);G.status==="fulfilled"?($=G.value,x={state:"loaded"}):($=[],x=y(G.reason,"成员列表")),Y.status==="fulfilled"?(h=Y.value,b={state:"loaded"}):(h=[],b=y(Y.reason,"限时提权记录")),ce.status==="fulfilled"?(E=ce.value,d={state:"loaded"}):(E=[],d=y(ce.reason,"审计日志")),$e&&ne.status==="fulfilled"&&ne.value&&(a=ne.value,o(ne.value))}async function D(){await Z(!0),K()}await Z(!1);function ue(){const $e=["profile"];return v&&$e.push("members","roles"),g&&$e.push("overrides"),m&&$e.push("audit"),`
      <nav class="pacom-unified-rail" aria-label="机构与账户菜单">
          ${$e.map(ne=>{const G=Ze[ne],Y=ne==="overrides"?h.filter(ce=>ce.status==="active").length:0;return`
                <button type="button" class="pacom-unified-item" aria-current="${c===ne}" data-anav="${ne}">
                  ${Ce(G.icon,16)}
                  <span>${G.label}</span>
                  ${Y>0?`<span class="pacom-badge pacom-badge--accent" style="margin-left:auto;">${Y}</span>`:""}
                </button>`}).join("")}
      </nav>
    `}function q(){return c==="members"&&r?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-invite="1">+ 邀请成员</button>':c==="overrides"&&i?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-grant="1">+ 授予限时提权</button>':c==="audit"?'<span class="pacom-badge pacom-badge--neutral">只读防篡改 ｜ SR 6.1</span>':""}function C(){const $e=a.scope.activeOverrides.filter(G=>G.status==="active"),ne=a.scope.allowedZoneIds?.length?`授权 ${a.scope.allowedFloorIds.length} 个楼层 ｜ ${a.scope.allowedZoneIds.length} 个指定功能区`:`授权 ${a.scope.allowedProjectIds.length} 个项目 ｜ ${a.scope.allowedBuildingIds.length} 栋楼宇 ｜ ${a.scope.allowedFloorIds.length} 个楼层`;return`
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">个人资料与联系方式</h2>
          <span class="pacom-badge pacom-badge--accent">${ct(a.roleLabel)}</span>
        </div>
        ${f?`<div class="pacom-settings-card" data-role="profile-readonly">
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
                  <span class="pacom-badge pacom-badge--neutral">${ct(a.orgName??"当前机构")}</span>
                </div>
              </div>`:`<form class="pacom-settings-card" data-role="profile-form">
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">唯一身份与职务</span>
                    <span class="pacom-setting-desc">账号编号：${ct(a.userId)}（独立实名账号，禁止共用）</span>
                  </div>
                  <div class="pacom-setting-control" style="flex-wrap:wrap;">
                    <input class="pacom-input" style="width:140px;" name="displayName" value="${ct(le)}" aria-label="显示姓名" required />
                    <input class="pacom-input" style="width:170px;" name="jobTitle" value="${ct(oe)}" aria-label="岗位职务" />
                  </div>
                </div>
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">告警接收手机号</span>
                    <span class="pacom-setting-desc">用于接收重要告警短信与审批通知</span>
                  </div>
                  <div class="pacom-setting-control">
                    <input class="pacom-input" style="width:170px;" name="phone" value="${ct(be)}" placeholder="138-xxxx-xxxx" aria-label="手机号" />
                    <button type="submit" class="pacom-btn pacom-btn--primary">保存资料</button>
                  </div>
                </div>
              </form>`}
      </section>

      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">当前权限与空间范围</h2>
          <span class="pacom-row-sub">${ct(ne)}</span>
        </div>
        <div class="pacom-settings-card">
          <div class="pacom-setting-row">
            <div class="pacom-setting-meta">
              <span class="pacom-setting-title">角色职责</span>
              <span class="pacom-setting-desc">${ct(wi[a.role])}</span>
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
              ${a.role==="space_user"?'<span class="pacom-badge pacom-badge--neutral">配置与管理模块：不可见</span>':`<span class="pacom-badge ${a.scope.canEditSettings?"pacom-badge--online":"pacom-badge--warning"}">运行设置：${a.scope.canEditSettings?"可改":"只读"}</span>
                     <span class="pacom-badge ${a.scope.canEditDeployment?"pacom-badge--online":"pacom-badge--warning"}">系统部署：${a.scope.canEditDeployment?"可改":"只读"}</span>`}
            </div>
          </div>
          ${$e.length>0?$e.map(G=>`
                    <div class="pacom-setting-row">
                      <div class="pacom-setting-meta">
                        <span class="pacom-setting-title">生效中的限时提权：${ct(Bo(G.module))}（${G.durationHours}h）</span>
                        <span class="pacom-setting-desc">审批人：${ct(G.approvedBy)} ｜ 到期时间：${ct(qs(G.expiresAt))} ｜ 事由：${ct(G.reason)}</span>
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
    `}function W(){if(x.state!=="loaded")return`<div class="pacom-alert-banner" role="alert" data-role="members-load-error">${ct(x.message??"成员列表加载失败")}</div>`;const $e=V.trim().toLowerCase(),ne=$.filter(G=>ee!=="all"&&G.role!==ee?!1:$e?`${G.displayName} ${G.email} ${G.roleLabel} ${G.scopeSummary}`.toLowerCase().includes($e):!0);return`
      <div class="pacom-log-toolbar">
        <div class="pacom-log-filters">
          <input class="pacom-input" name="memberSearch" style="width:240px;" data-member-search placeholder="搜索成员姓名或授权范围…" value="${ct(V)}" aria-label="搜索机构成员" />
          <select class="pacom-select" name="memberRoleFilter" data-role-filter aria-label="按角色筛选">
            <option value="all" ${ee==="all"?"selected":""}>全部角色（${$.length}）</option>
            ${Cs.map(G=>`<option value="${G}" ${ee===G?"selected":""}>${ct(Ro[G])}</option>`).join("")}
          </select>
        </div>
        <span class="pacom-row-sub">显示 ${ne.length} / ${$.length} 人</span>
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
              ${ne.length===0?'<tr><td colspan="4"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>无匹配成员</strong><span>可调整搜索关键词或角色筛选。</span></div></td></tr>':ne.map(G=>`
                        <tr>
                          <td>
                            <div style="display:flex; align-items:center; gap:10px;">
                              <span class="pacom-pop-avatar">${ct(G.displayName.slice(0,1))}</span>
                              <div>
                                <div style="font-weight:450;">${ct(G.displayName)}</div>
                                ${r?`<div class="pacom-row-sub">${ct(G.email)}</div>`:""}
                              </div>
                            </div>
                          </td>
                          <td><span class="pacom-badge ${G.role==="org_admin"||G.role==="project_admin"?"pacom-badge--accent":"pacom-badge--neutral"}">${ct(G.roleLabel)}</span></td>
                          <td><span class="pacom-row-sub">${ct(G.scopeSummary)}</span></td>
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
    `}function J(){return`
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">四级标准角色说明</h2>
          <span class="pacom-row-sub">IEC 62443-3-3 SR 2.1 RE 2 ｜ 最小权限与职责分离</span>
        </div>
        <div class="pacom-settings-card">
          ${Cs.map($e=>{const ne=x.state==="loaded"?$.filter(G=>G.role===$e).length+" 人":x.state==="forbidden"?"无权查看人数":"人数读取失败";return`
              <div class="pacom-setting-row">
                <div class="pacom-setting-meta">
                  <span class="pacom-setting-title">${ct(Ro[$e])}</span>
                  <span class="pacom-setting-desc">${ct(wi[$e])}</span>
                </div>
                <span class="pacom-badge pacom-badge--neutral">${ne}</span>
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
                ${Ar.map($e=>`
                  <tr>
                    <td><strong style="font-weight:450;">${ct($e.module)}</strong></td>
                    <td><span class="pacom-badge pacom-badge--${$e.org_admin.tone}">${ct($e.org_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${$e.project_admin.tone}">${ct($e.project_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${$e.operator.tone}">${ct($e.operator.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${$e.space_user.tone}">${ct($e.space_user.text)}</span></td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `}function ve(){return b.state!=="loaded"?`<div class="pacom-alert-banner" role="alert" data-role="overrides-load-error">${ct(b.message??"限时提权记录加载失败")}</div>`:`
      <div class="pacom-kpi-strip pacom-kpi-strip--3" role="region" aria-label="限时提权统计">
        <div class="pacom-kpi-cell">
          <span class="pacom-kpi-label">当前生效提权</span>
          <div class="pacom-kpi-value">${h.filter(ne=>ne.status==="active").length}<span class="pacom-kpi-unit">条</span></div>
          <span class="pacom-kpi-delta">到期自动收回，无需人工盯守</span>
        </div>
        <div class="pacom-kpi-cell">
          <span class="pacom-kpi-label">可选有效期窗口</span>
          <div class="pacom-kpi-value">2 / 8 / 24<span class="pacom-kpi-unit">小时</span></div>
          <span class="pacom-kpi-delta">严格遵循 IEC 62443-3-3 SR 2.1 RE 3</span>
        </div>
        <div class="pacom-kpi-cell">
          <span class="pacom-kpi-label">累计审批记录</span>
          <div class="pacom-kpi-value">${h.length}<span class="pacom-kpi-unit">条</span></div>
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
                ${h.length===0?`<tr><td colspan="${i?6:5}"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>暂无限时提权记录</strong><span>${i?"点击右上角「+ 授予限时提权」为运营人员按需开启限时修改权。":"当前无需临时提权，「运行设置」与「系统部署」保持默认只读。"}</span></div></td></tr>`:h.map(ne=>`
                          <tr>
                            <td><strong style="font-weight:450;">${ct(ne.targetUserName)}</strong></td>
                            <td><span class="pacom-badge pacom-badge--accent">${ct(Bo(ne.module))}</span></td>
                            <td>
                              <div>${ne.durationHours} 小时</div>
                              <div class="pacom-row-sub">至 ${ct(qs(ne.expiresAt))}</div>
                            </td>
                            <td>
                              <div>${ct(ne.approvedBy)}</div>
                              <div class="pacom-row-sub">${ct(ne.reason)}</div>
                            </td>
                            <td>
                              <span class="pacom-badge ${ne.status==="active"?"pacom-badge--online":ne.status==="revoked"?"pacom-badge--warning":"pacom-badge--neutral"}">
                                ${ne.status==="active"?"生效中":ne.status==="revoked"?"已收回":"已到期"}
                              </span>
                            </td>
                            ${i?`<td style="text-align:right;">
                                    ${ne.status==="active"?`<button type="button" class="pacom-btn pacom-btn--danger pacom-btn--sm" data-revoke-override="${ct(ne.id)}">提前收回</button>`:`<span class="pacom-row-sub">${ne.revokedBy?`${ct(ne.revokedBy)} 收回`:"已结束"}</span>`}
                                  </td>`:""}
                          </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `}function We(){if(d.state!=="loaded")return`<div class="pacom-alert-banner" role="alert" data-role="audit-load-error">${ct(d.message??"审计日志加载失败")}</div>`;const $e=E.filter(ne=>{if(de==="success"&&ne.result!=="success"||de==="denied"&&ne.result==="success")return!1;if(fe!=="all"){const G=`${ne.action} ${ne.target}`.toLowerCase();if(fe==="control"&&!G.includes("control")&&!G.includes("scene")||fe==="alarm"&&!G.includes("alarm")&&!G.includes("work")||fe==="deploy"&&!G.includes("deploy")&&!G.includes("plan")&&!G.includes("hardware")&&!G.includes("project")&&!G.includes("building")&&!G.includes("floor")&&!G.includes("zone")||fe==="settings"&&!G.includes("settings")||fe==="override"&&!G.includes("override"))return!1}return!0});return`
      <div class="pacom-log-toolbar">
        <div class="pacom-log-filters">
          <select class="pacom-select" name="auditActionCat" data-audit-cat aria-label="按行为类别筛选">
            <option value="all" ${fe==="all"?"selected":""}>全部操作类别</option>
            <option value="override" ${fe==="override"?"selected":""}>限时提权审批</option>
            <option value="control" ${fe==="control"?"selected":""}>设备控制与场景</option>
            <option value="alarm" ${fe==="alarm"?"selected":""}>告警与工单处置</option>
            <option value="deploy" ${fe==="deploy"?"selected":""}>系统部署与空间</option>
            <option value="settings" ${fe==="settings"?"selected":""}>运行设置变更</option>
          </select>
          <div class="pacom-tabs" role="tablist" aria-label="按执行结果筛选">
            <button type="button" class="pacom-tab" role="tab" aria-selected="${de==="all"}" data-audit-filter="all">全部（${E.length}）</button>
            <button type="button" class="pacom-tab" role="tab" aria-selected="${de==="success"}" data-audit-filter="success">成功</button>
            <button type="button" class="pacom-tab" role="tab" aria-selected="${de==="denied"}" data-audit-filter="denied">已拦截</button>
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
              ${$e.length===0?'<tr><td colspan="5"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>无匹配审计记录</strong><span>可放宽筛选条件查看全部日志。</span></div></td></tr>':$e.map(ne=>`
                        <tr>
                          <td>
                            <div style="font-weight:450;">${ct(ne.action)}</div>
                            ${ne.detail?`<div class="pacom-row-sub">${ct(ne.detail)}</div>`:""}
                          </td>
                          <td><code style="font-size:12px;">${ct(ne.target)}</code></td>
                          <td>
                            <div>${ct(ne.actor)}</div>
                            <div class="pacom-row-sub">${ct(Ro[ne.role]??ne.role)}</div>
                          </td>
                          <td><span class="pacom-row-sub">${ct(qs(ne.at))}</span></td>
                          <td style="text-align:right;">
                            <span class="pacom-badge ${ne.result==="success"?"pacom-badge--online":"pacom-badge--critical"}">
                              ${ne.result==="success"?"成功":"已拦截"}
                            </span>
                          </td>
                        </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `}function at(){const $e=[];if(pe&&r){const ne=a.role==="org_admin"?Cs:["project_admin","operator","space_user"];$e.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="邀请成员">
          <form class="dep-modal-card" data-role="invite-form" style="width:min(460px, 92vw);">
            <div class="dep-modal-head">
              <strong role="heading" aria-level="2" style="font-size:15px;">邀请新成员</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ce("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${B?`<div class="pacom-alert-banner" role="alert" data-role="account-modal-error">${ct(B)}</div>`:""}
              <label class="dep-field">
                <span class="dep-field-label">成员电子邮箱（唯一登录账号）</span>
                <input class="pacom-input" name="email" type="email" placeholder="name@company.com" required />
              </label>
              <label class="dep-field">
                <span class="dep-field-label">分配角色</span>
                <select class="pacom-select" name="role">
                  ${ne.map(G=>`<option value="${G}" ${G==="space_user"?"selected":""}>${ct(Ro[G])}</option>`).join("")}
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
        </div>`)}if(re&&i){const ne=$.filter(G=>G.role==="operator");$e.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="授予限时提权">
          <form class="dep-modal-card" data-role="grant-override-form" style="width:min(480px, 92vw);">
            <div class="dep-modal-head">
              <strong role="heading" aria-level="2" style="font-size:15px;">授予运营人员限时提权（SR 2.1 RE 3）</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ce("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${B?`<div class="pacom-alert-banner" role="alert" data-role="account-modal-error">${ct(B)}</div>`:""}
              <label class="dep-field">
                <span class="dep-field-label">目标运营人员</span>
                <select class="pacom-select" name="targetUserId" required>
                  ${ne.length===0?'<option value="">暂无运营人员</option>':ne.map(G=>`<option value="${ct(G.userId)}">${ct(G.displayName)}（${ct(G.email)}）</option>`).join("")}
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
                <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${ne.length===0?"disabled":""}>确认授权</button>
              </div>
            </div>
          </form>
        </div>`)}return $e.join("")}function K(){const $e=Ze[c],ne=q();Ca(e,"account",{scrollContext:[c],menu:ue(),status:`<span class="pacom-badge pacom-badge--neutral" data-desktop-role>${ct(a.roleLabel)}</span>`,dialogs:at(),body:`
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head ${ne?"pacom-unified-head--split":""}">
                <div class="pacom-unified-head-copy">
                  <h2 class="pacom-unified-title">${$e.label}</h2>
                  <p class="pacom-unified-subtitle">${$e.subtitle}</p>
                </div>
                ${ne?`<div class="pacom-unified-head-actions">${ne}</div>`:""}
              </div>
              ${se?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${ct(se)}</span></div>`:""}
              ${Ue?`<div class="pacom-alert-banner">${ct(Ue)}</div>`:""}
              ${c==="profile"?C():c==="members"?W():c==="roles"?J():c==="overrides"?ve():We()}
            </div>
          </div>`}),me()}function me(){e.querySelectorAll("[data-anav]").forEach(ne=>{ne.addEventListener("click",()=>{c=ne.dataset.anav??"profile",se="",Ue="",K()})}),e.querySelector('[data-role="profile-form"]')?.addEventListener("submit",ne=>{ne.preventDefault();const G=new FormData(ne.currentTarget);le=String(G.get("displayName")??"").trim()||a.displayName,oe=String(G.get("jobTitle")??"").trim()||oe,be=String(G.get("phone")??"").trim()||be,se=`已保存个人资料：${le}（${oe}）｜ ${be}`,K()}),e.querySelector('[data-role="logout-btn"]')?.addEventListener("click",()=>{s()}),e.querySelector("[data-open-invite]")?.addEventListener("click",()=>{pe=!0,re=!1,B="",K()}),e.querySelector("[data-open-grant]")?.addEventListener("click",()=>{re=!0,pe=!1,B="",K()}),e.querySelectorAll("[data-close-modals]").forEach(ne=>{ne.addEventListener("click",()=>{pe=!1,re=!1,B="",K()})}),e.querySelectorAll("[data-modal-scrim]").forEach(ne=>{ne.addEventListener("click",G=>{G.target===ne&&(pe=!1,re=!1,B="",K())})});const $e=e.querySelector("[data-member-search]");Pa($e,ne=>{const G=ne.currentTarget,Y=G.selectionStart??G.value.length;V=G.value,K();const ce=e.querySelector("[data-member-search]");ce&&(ce.focus(),ce.setSelectionRange(Y,Y))}),e.querySelector("[data-role-filter]")?.addEventListener("change",ne=>{ee=ne.currentTarget.value,K()}),e.querySelector('[data-role="invite-form"]')?.addEventListener("submit",async ne=>{ne.preventDefault(),B="",Ue="";const G=ne.currentTarget;if(G.inert)return;const Y=new FormData(G);G.inert=!0;try{const ce=await t.inviteOrgMember(String(Y.get("email")??""),String(Y.get("role")));pe=!1,B="",se=`已向 ${ce.email} 发送「${ce.roleLabel}」邀请。`,await D()}catch(ce){if(B=ce instanceof Error?ce.message:String(ce),G.isConnected){const Xe=G.querySelector('[data-role="account-modal-error"]'),ae=Xe??document.createElement("div");ae.className="pacom-alert-banner",ae.setAttribute("role","alert"),ae.setAttribute("data-role","account-modal-error"),ae.textContent=B,Xe||G.querySelector(".dep-modal-body")?.prepend(ae)}}finally{G.inert=!1,B&&G.isConnected&&G.querySelector('[type="submit"]')?.focus()}}),e.querySelector('[data-role="grant-override-form"]')?.addEventListener("submit",async ne=>{ne.preventDefault(),B="",Ue="";const G=ne.currentTarget;if(G.inert)return;const Y=new FormData(G);G.inert=!0;try{const ce=await t.grantOverride({targetUserId:String(Y.get("targetUserId")??""),module:String(Y.get("module")??"deployment"),durationHours:Number(Y.get("durationHours")??8),reason:String(Y.get("reason")??"")});re=!1,B="",se=`已为「${ce.targetUserName}」开启「${Bo(ce.module)}」${ce.durationHours} 小时限时修改权，到期自动收回。`,await D()}catch(ce){if(B=ce instanceof Error?ce.message:String(ce),G.isConnected){const Xe=G.querySelector('[data-role="account-modal-error"]'),ae=Xe??document.createElement("div");ae.className="pacom-alert-banner",ae.setAttribute("role","alert"),ae.setAttribute("data-role","account-modal-error"),ae.textContent=B,Xe||G.querySelector(".dep-modal-body")?.prepend(ae)}}finally{G.inert=!1,B&&G.isConnected&&G.querySelector('[type="submit"]')?.focus()}}),e.querySelectorAll("[data-revoke-override]").forEach(ne=>{ne.addEventListener("click",async()=>{const G=ne.dataset.revokeOverride;if(G){Ue="";try{const Y=await t.revokeOverride(G);se=`已提前收回「${Y.targetUserName}」的「${Bo(Y.module)}」限时修改权。`,await D()}catch(Y){Ue=Y instanceof Error?Y.message:String(Y),K()}}})}),e.querySelectorAll("[data-audit-filter]").forEach(ne=>{ne.addEventListener("click",()=>{de=ne.dataset.auditFilter??"all",K()})}),e.querySelector("[data-audit-cat]")?.addEventListener("change",ne=>{fe=ne.currentTarget.value??"all",K()})}K()}function Ys(e){return e.connectivity==="unknown"&&!e.hardwareBinding}function gl(e){const t=e.listSearch.trim().toLowerCase();return e.floorDevices.filter(a=>{const o=e.listStatusFilter;if((o==="online"||o==="offline")&&a.connectivity!==o||o==="waiting"&&!Ys(a)||o==="unverified"&&a.physicalInstalled||e.listCategoryFilter!=="all"&&a.category!==e.listCategoryFilter)return!1;const s=a.hardwareBinding;return[a.name,e.getZoneLabel(a.logicalZoneId),s?.protocol,s?.networkAddress,s?.portOrChannel].some(r=>r?.toLowerCase().includes(t))})}function bl(e,t,a){if(t.mode!==a||t.requestId!==e.requestId||t.kind!==e.kind||t.objectId!==e.objectId||!Array.isArray(t.results))throw new Error("回执与请求不匹配");const o=e.kind==="connection_probe"?[e.objectId]:e.deviceIds;if(new Map(t.results.map(m=>[m.targetId,m])).size!==t.results.length||t.results.some(m=>!o.includes(m.targetId)||!Number.isFinite(Date.parse(m.recordedAt))||!["queued","confirmed","failed"].includes(m.status)))throw new Error("回执目标或时间无效");const r=t.results.filter(m=>m.status==="confirmed").length,i=t.results.filter(m=>m.status==="failed").length;return{confirmed:r,failed:i,waiting:o.length-r-i,total:o.length}}function hl(e,t){const a=new Set(t.map(i=>i.id)),o=new Map;let s=0;for(const{matchedFloorId:i}of e)!i||!a.has(i)?s++:o.set(i,(o.get(i)??0)+1);const r=new Set([...o].filter(([,i])=>i>1).map(([i])=>i));return{ready:e.length>0&&!s&&!r.size&&e.every(i=>!i.file.type||i.file.type.startsWith("image/")),counts:o,duplicates:r,missing:s}}function Nn(e,t,a){return e.filter(o=>!a.allowedProjectIds.includes(o.projectId)||o.buildingId&&!a.allowedBuildingIds.includes(o.buildingId)||o.floorId&&!a.allowedFloorIds.includes(o.floorId)?!1:t.level==="all-projects"?!0:o.projectId!==t.projectId?!1:t.level==="project"?!0:o.buildingId===t.buildingId&&(t.level==="building"||o.floorId===t.floorId))}function is(e){return e.status==="degraded"||e.status==="disconnected"}function Fr(e,t){if(!t)return e.name;const a=e.name.split(/\s+/),o=t.toUpperCase();return a.length>1&&(a[0]?.toUpperCase()===o||a[0]?.toUpperCase().endsWith(o)&&/^[A-Z]\d+F$/i.test(a[0]))?a.slice(1).join(" "):e.name}function Wa(e,t,a=""){if(t?.level==="all-projects")return t;const o=t?.projectId??a,s=e.projects.find(r=>r.id===o)??e.projects.find(r=>r.id===a)??e.projects[0];if(!s)return{level:"all-projects"};if(t?.level==="building"||t?.level==="floor"){const r=e.buildings.find(i=>i.id===t.buildingId&&i.projectId===t.projectId&&i.projectId===s.id);if(r)return t.level==="floor"&&e.floors.some(i=>i.id===t.floorId&&i.buildingId===r.id)?t:{level:"building",projectId:s.id,buildingId:r.id}}return{level:"project",projectId:s.id}}function ds(e,t){return e.buildings.filter(a=>t.level==="all-projects"||a.projectId===t.projectId&&(t.level==="project"||a.id===t.buildingId))}function Oa(e,t,a=!1){const o=e.floors.find(i=>i.id===t);if(!o)return"";const s=e.buildings.find(i=>i.id===o.buildingId),r=a&&e.projects.find(i=>i.id===s?.projectId);return[r&&r.name,s?.name,o.name].filter(Boolean).join(" / ")}const hn={open:"待分派",assigned:"已指派",in_progress:"处理中",resolved:"已解决",closed:"已关闭"},_r={critical:{label:"严重",cls:"pacom-badge--critical"},major:{label:"重要",cls:"pacom-badge--warning"},minor:{label:"一般",cls:"pacom-badge--accent"},info:{label:"提示",cls:"pacom-badge--neutral"}},Dr={"zone-e7f-lab-east":"东侧实验区","zone-e7f-office-west":"西侧办公区","zone-e7f-meeting-702":"702 会议室","zone-e7f-corridor":"核心走廊与弱电井"};function zr(e){const t=`${e.title} ${e.message}`.toLowerCase();return t.includes("离线")||t.includes("modbus")||t.includes("心跳")?"建议先运行下方「单机自检（FTT）」或在「系统部署 → 网关与数据健康」核查 RS485/Modbus 链路状态，排除通信中断后再派单现场排查。":t.includes("co₂")||t.includes("co2")||t.includes("新风")?"建议在「首页」提高该区域新风/空调风速，或前往「场景」检查 CO₂ 联动阈值。":"建议先点击右侧「定位到首页」或「查看时序对比」核查实时工况，确认后可标记已处置或一键转工单。"}function Tr(e){return e.severity==="critical"?{duration:"9.2h",trend:"↑ 24%",worsening:!0}:e.severity==="major"?{duration:"6.5h",trend:"↑ 18%",worsening:!0}:{duration:"2.1h",trend:"↓ 8%",worsening:!1}}function As(e){const t=`${e.title} ${e.message}`.toLowerCase();return t.includes("离线")||t.includes("vav")||e.severity==="critical"?{costYuan:840,costLabel:"¥ 840/月",comfortLabel:"舒适度 -4%"}:t.includes("co₂")||t.includes("co2")||e.severity==="major"?{costYuan:580,costLabel:"¥ 580/月",comfortLabel:"空气质量关注"}:{costYuan:210,costLabel:"¥ 210/月",comfortLabel:"能效轻度偏离"}}async function Rr(e,t,a){const o=new URLSearchParams(window.location.hash.split("?")[1]??""),s=o.get("alarm"),r=o.get("wo"),i=a.scope.canManageAlarms;let m=Na(await t.getSpatialTree(),a.scope);function g(Y){return Y.level==="floor"?m.floors.some(ce=>ce.id===Y.floorId)?Y:{level:"all-projects"}:Y.level==="building"?m.buildings.some(ce=>ce.id===Y.buildingId)?Y:{level:"all-projects"}:Y.level==="project"?m.projects.some(ce=>ce.id===Y.projectId)?Y:{level:"all-projects"}:{level:"all-projects"}}let v=g(sn());const c=m.floors.find(Y=>Y.id===o.get("floor")),f=m.buildings.find(Y=>Y.id===c?.buildingId);(s||r)&&c&&f&&(v={level:"floor",projectId:f.projectId,buildingId:f.id,floorId:c.id});const $=Kn();let h=!1,E=[],x=[],b=[],d=r?"workorders":"alarms",y="all",V="all",ee="all",de=t.mode==="demo"?"impact":"time",fe=!1,pe="",re=s,B=r,le=null,oe=null,be="resolved";const se=new Set,Ue=new Map,Ze=new Map,Z=new Set,D=new Map,ue=new Map;let q=0,C="loaded",W="loaded",J=[],ve="",We="";function at(Y){if(Y.level==="floor")return m.floors.some(ce=>ce.id===Y.floorId)?[Y.floorId]:[];if(Y.level==="building")return m.buildings.some(ce=>ce.id===Y.buildingId)?m.floors.filter(ce=>ce.buildingId===Y.buildingId).map(ce=>ce.id):[];if(Y.level==="project"){if(!m.projects.some(Xe=>Xe.id===Y.projectId))return[];const ce=new Set(m.buildings.filter(Xe=>Xe.projectId===Y.projectId).map(Xe=>Xe.id));return m.floors.filter(Xe=>ce.has(Xe.buildingId)).map(Xe=>Xe.id)}return m.floors.map(ce=>ce.id)}function K(Y){const ce=ue.get(Y.id);if(ce)return ce;if(t.mode!=="demo")return{estCost:"",actualCost:"",cmmsNo:"",assigneeGroup:Y.assigneeId??"",tasks:[],history:[]};const Xe=Y.id.match(/(\d+)$/),ae=`WO-2026-${Xe?Xe[1]:Y.id.replace(/[^a-zA-Z0-9]/g,"").slice(-3).toUpperCase()}`,De={estCost:"¥ 450",actualCost:Y.status==="closed"?"¥ 380":"--",cmmsNo:ae,assigneeGroup:"暖通运维组",tasks:[{id:`${Y.id}-t1`,label:"核查设备供电与现场指示灯状态",done:Y.status!=="open"},{id:`${Y.id}-t2`,label:"实测送风/回风温度并确认执行器动作",done:Y.status==="resolved"||Y.status==="closed",reading:"23.6",unit:"°C"}],history:[{at:Y.createdAt?Y.createdAt.slice(5,16).replace("T"," "):"刚刚",text:`创建工单并同步至 CMMS（${ae}）`}]};return ue.set(Y.id,De),De}async function me(){const Y=++q,ce=at(v);if(C="loaded",W="loaded",J=[],ce.length===0){E=[],x=[],b=[],se.clear(),G();return}const Xe=[],ae=[],De=[],we=[];let Qe=0,Ve=0,Be=0,Le=0,R=0,U=0;for(let ke=0;ke<ce.length;ke+=4){const w=await Promise.all(ce.slice(ke,ke+4).map(async P=>{const[Se,Oe,O]=await Promise.allSettled([t.listAlarms(P),t.listWorkOrders(P),t.getFloorDevices(P)]);return{fid:P,aRes:Se,wRes:Oe,dRes:O}}));if(Y!==q)return;for(const{fid:P,aRes:Se,wRes:Oe,dRes:O}of w){const xe=m.floors.find(ie=>ie.id===P),_=[(xe?m.buildings.find(ie=>ie.id===xe.buildingId):void 0)?.name,xe?.name].filter(Boolean).join(" ")||P,X=Ks(P,a.scope,O.status==="fulfilled"?O.value:[],Se.status==="fulfilled"?Se.value:[],Oe.status==="fulfilled"?Oe.value:[]);if(a.scope.allowedZoneIds?.length&&O.status==="rejected"){const ie=fa(O.reason);ie.status==="forbidden"?(Ve++,R++):(Be++,U++),we.push(`${_} 无法核实功能区的设备范围：${ie.detail}`);continue}if(Se.status==="fulfilled")Qe+=1,Xe.push(...X.alarms);else{const ie=fa(Se.reason);ie.status==="forbidden"?Ve+=1:Be+=1,we.push(`${_} 告警：${ie.status==="forbidden"?"无权查看（403）":ie.detail}`)}if(Oe.status==="fulfilled")Le+=1,ae.push(...X.orders);else{const ie=fa(Oe.reason);ie.status==="forbidden"?R+=1:U+=1,we.push(`${_} 工单：${ie.status==="forbidden"?"无权查看（403）":ie.detail}`)}if(O.status==="fulfilled")De.push(...xa(O.value,P,a.scope));else{const ie=fa(O.reason);we.push(`${_} 设备资料：${ie.status==="forbidden"?"无权查看（403）":ie.detail}`)}}}if(Y!==q)return;E=Xe,x=ae,b=De,J=we,C=Ve+Be===0?"loaded":Qe>0?"partial":Be===0?"forbidden":"error",W=R+U===0?"loaded":Le>0?"partial":U===0?"forbidden":"error";const z=new Set(E.filter(ke=>ke.status==="active"&&!Ue.has(ke.id)).map(ke=>ke.id));for(const ke of Array.from(se))z.has(ke)||se.delete(ke);x.forEach(ke=>K(ke)),G()}function $e(Y){if(!Y)return{name:"楼层通用",zone:"当前范围",dev:null};const ce=b.find(De=>De.id===Y)??null;if(!ce)return{name:Y,zone:"当前范围",dev:null};const Xe=ce.logicalZoneId?m.zones.find(De=>De.id===ce.logicalZoneId)?.name??Dr[ce.logicalZoneId]:void 0,ae=m.floors.find(De=>De.id===ce.floorId)?.name??"当前楼层";return{name:ce.name,zone:Xe??ae,dev:ce}}async function ne(Y){const ce=$e(Y.deviceId).dev;if(!ce){D.set(Y.id,{verdict:"fail",summary:`无法执行单机自检：未获取到设备（${Y.deviceId}）资料或资料加载失败，未向现场下发任何指令。`,steps:["1. 前置检查（Pre-check）：设备资料缺失，已中止诊断","2. 下发序列（Sequence）：未发起诊断请求"]}),re=Y.id,G();return}if(ce.connectivity==="offline"){D.set(Y.id,{verdict:"fail",summary:`前置检查未通过（FAIL）：「${ce.name}」当前通信离线，未向现场 BMS 下发任何覆盖指令。`,steps:["1. 前置检查（Pre-check）：设备离线，已安全中止","2. 下发序列（Sequence）：已跳过（保护现场工况）","3. 诊断建议：优先核查上游网关链路与现场供电状态"]}),re=Y.id,G();return}if(!t.runDeploymentDiagnostic||!a.scope.canEditDeployment){D.set(Y.id,{verdict:"warning",summary:"当前环境或账号权限未开放实时单机诊断接口，未下发试探指令。",steps:["1. 前置检查（Pre-check）：设备在线（资料已核对）","2. 下发序列（Sequence）：未调用真实诊断接口，不生成通过结论"]}),re=Y.id,G();return}try{if(Z.has(Y.id))return;Z.add(Y.id);const Xe=Ze.get(Y.id),ae=Xe??{requestId:`ftt-alm-${Y.id}-${Date.now().toString(36)}`,kind:"device_test",projectId:ce.projectId,floorId:ce.floorId,objectId:ce.id,deviceIds:[ce.id]},De=Xe&&t.getDeploymentDiagnostic?await t.getDeploymentDiagnostic(Xe.requestId,Xe):await t.runDeploymentDiagnostic(ae);if(bl(ae,De,t.mode).waiting){Ze.set(Y.id,ae),D.set(Y.id,{verdict:"warning",summary:"诊断已受理，等待设备回读。",steps:["请求编号："+ae.requestId]}),E.some(Be=>Be.id===Y.id)&&G();return}Ze.delete(Y.id);const Qe=De.results.find(Be=>Be.targetId===ce.id),Ve=Qe?.status==="confirmed";D.set(Y.id,{verdict:Ve?"pass":"fail",summary:Ve?`自检通过（PASS）：「${ce.name}」已收到网关诊断确认回执（${De.requestId}）。`:`自检未通过（FAIL）：「${ce.name}」诊断状态 ${Qe?.status??"failed"}（${Qe?.message??"未收到确认回执"}）。`,steps:[`1. 诊断请求编号：${De.requestId}（模式：${De.mode}）`,`2. 设备回执状态：${Qe?.status??"failed"}${Qe?.message?` ｜ ${Qe.message}`:""}`]})}catch(Xe){D.set(Y.id,{verdict:"fail",summary:`单机自检请求失败：${Xe instanceof Error?Xe.message:String(Xe)}`,steps:["1. 诊断接口返回异常，未确认通过。"]})}finally{Z.delete(Y.id)}E.some(Xe=>Xe.id===Y.id)&&(re=Y.id,G())}function G(){if(h&&$.deferWhileComposing(G))return;const Y=E.filter(R=>R.status==="active"&&!Ue.has(R.id)),ce=x.filter(R=>!K(R).cancelled&&(R.status==="open"||R.status==="assigned"||R.status==="in_progress")),Xe=new Set(E.filter(R=>R.status==="acknowledged").map(R=>R.id)).size,ae=E.filter(R=>Ue.has(R.id)).length,De=pe.trim().toLowerCase(),we=E.filter(R=>{const U=Ue.has(R.id);if(y==="snoozed"){if(!U)return!1}else if(y==="active"){if(R.status!=="active"||U)return!1}else if(y==="acknowledged"){if(R.status!=="acknowledged")return!1}else if(U)return!1;if(ee!=="all"&&R.severity!==ee)return!1;if(!De)return!0;const z=$e(R.deviceId);return`${R.title} ${R.message} ${z.name} ${z.zone} ${R.deviceId}`.toLowerCase().includes(De)}),Qe=new Map;for(const R of we){const U=$e(R.deviceId),z=U.dev?.hardwareBinding?.gatewayId,ke=z?b.find(Oe=>Oe.id===z&&Oe.floorId===R.floorId):void 0,w=fe?z?`gw:${R.projectId}:${R.floorId}:${z}`:`dev:${R.projectId}:${R.floorId}:${R.deviceId}`:R.id,P=z?`根因网关：${ke?.name??z}`:`根因设备：${U.name}`,Se=Qe.get(w)??{rootLabel:P,items:[]};Se.items.push(R),Qe.set(w,Se)}const Ve=Array.from(Qe.values());de==="impact"&&Ve.sort((R,U)=>As(U.items[0]).costYuan-As(R.items[0]).costYuan);const Be=x.filter(R=>{const U=K(R);if(V==="cancelled"){if(!U.cancelled)return!1}else if(U.cancelled||V==="open"&&(R.status==="resolved"||R.status==="closed")||V==="resolved"&&R.status!=="resolved"||V==="closed"&&R.status!=="closed")return!1;if(!De)return!0;const z=$e(R.deviceId);return`${R.title} ${R.description} ${R.id} ${U.cmmsNo} ${z.name}`.toLowerCase().includes(De)});Ca(e,"alarms",{scrollContext:[d,v],body:`
          <div class="pacom-workspace-tools">
            ${$.render({placement:"content",tree:m,session:a,scope:v,alarmFloorIds:Y.map(R=>R.floorId),isOpen:h})}
            <div class="pacom-workspace-actions">
              ${d==="alarms"?`
                  <label style="display:inline-flex; align-items:center; gap:8px; font-size:13px; color:var(--pacom-text-body); cursor:pointer;">
                    <span>根因归并</span>
                    <button type="button" class="pacom-switch" role="switch" aria-checked="${fe}" data-toggle-group="1" aria-label="按拓扑根因归并">
                      <span class="pacom-switch-thumb"></span>
                    </button>
                  </label>`:""}
              <span class="pacom-badge ${a.scope.canManageAlarms?"pacom-badge--online":"pacom-badge--warning"}">
                ${a.scope.canManageAlarms?"可处置与转单":"只读权限"}
              </span>
              <button class="pacom-icon-btn" data-refresh-alarms="1" title="刷新告警与工单" aria-label="刷新告警与工单">${Ce("refresh-cw",14)}</button>
            </div>
          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="告警工单视图">
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${d==="alarms"}" data-main-tab="alarms">实时告警${C==="loaded"?`（${E.length-ae}）`:C==="partial"?`（${E.length-ae}·不完整）`:"（读取异常）"}</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${d==="workorders"}" data-main-tab="workorders">运维工单${W==="loaded"?`（${x.length}）`:W==="partial"?`（${x.length}·不完整）`:"（读取异常）"}</button>
          </nav>

        <div class="pacom-content-page">
          <div class="pacom-kpi-strip" role="region" aria-label="告警闭环状态筛选">
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="active"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${d==="alarms"&&y==="active"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">待处理告警</span>
              <div class="pacom-kpi-value">${C==="forbidden"?"无权查看":C==="error"?"加载失败":`${Y.length}<span class="pacom-kpi-unit">条${C==="partial"?"（统计不完整）":""}</span>`}</div>
              <span class="pacom-kpi-delta">点击筛选待处理告警</span>
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="workorders"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${d==="workorders"&&V==="open"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">处理中工单</span>
              <div class="pacom-kpi-value">${W==="forbidden"?"无权查看":W==="error"?"加载失败":`${ce.length}<span class="pacom-kpi-unit">单${W==="partial"?"（统计不完整）":""}</span>`}</div>
              ${t.mode==="demo"?'<span class="pacom-kpi-delta">演示工单同步</span>':""}
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="acknowledged"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${d==="alarms"&&y==="acknowledged"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">已确认告警</span>
              <div class="pacom-kpi-value">${C==="loaded"||C==="partial"?`${Xe}<span class="pacom-kpi-unit">项</span>`:"--"}</div>
            </button>
            <div class="pacom-kpi-cell">
              <span class="pacom-kpi-label">关单复发待查</span>
              <div class="pacom-kpi-value">—</div>
              <span class="pacom-kpi-delta">暂无复发记录数据</span>
            </div>
          </div>

          ${ve?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${n(ve)}</span></div>`:""}
          ${J.length>0?`<div class="pacom-alert-banner" data-role="alarm-load-banner">${C==="partial"||W==="partial"?"部分楼层数据读取失败，统计不完整：":"数据读取受限或失败："}${n(J.slice(0,3).join("；"))}${J.length>3?` 等 ${J.length} 项`:""}</div>`:""}
          ${We?`<div class="pacom-alert-banner">${n(We)}</div>`:""}

          ${d==="alarms"?`
              <section class="pacom-table-card">
                <div class="pacom-table-toolbar">
                  <div class="pacom-table-toolbar-group" style="flex:1; min-width:min(240px,100%);">
                    <input class="pacom-input" name="alarmSearch" style="max-width:240px;" data-alarm-search placeholder="搜索告警、设备或功能区…" value="${n(pe)}" aria-label="搜索告警" />
                    <select class="pacom-select" name="severityFilter" data-severity-filter aria-label="按告警级别筛选">
                      <option value="all" ${ee==="all"?"selected":""}>全部级别</option>
                      <option value="critical" ${ee==="critical"?"selected":""}>严重</option>
                      <option value="major" ${ee==="major"?"selected":""}>重要</option>
                      <option value="minor" ${ee==="minor"?"selected":""}>一般</option>
                    </select>
                    <select class="pacom-select" name="alarmSort" data-alarm-sort aria-label="告警排序方式">
                      ${t.mode==="demo"?`<option value="impact" ${de==="impact"?"selected":""}>按影响优先</option>`:""}
                      <option value="time" ${de==="time"?"selected":""}>按触发时间</option>
                    </select>
                    <div class="pacom-tabs" role="group" aria-label="按状态筛选">
                      <button class="pacom-tab" aria-selected="${y==="all"}" data-status-pill="all">全部</button>
                      <button class="pacom-tab" aria-selected="${y==="active"}" data-status-pill="active">待处理</button>
                      <button class="pacom-tab" aria-selected="${y==="acknowledged"}" data-status-pill="acknowledged">已确认</button>
                      ${t.mode==="demo"?`<button class="pacom-tab" aria-selected="${y==="snoozed"}" data-status-pill="snoozed">已忽略（${ae}）</button>`:""}
                    </div>
                  </div>
                  <div class="pacom-table-toolbar-group">
                    ${se.size>0&&a.scope.canManageAlarms?`<button type="button" class="pacom-btn pacom-btn--primary" data-batch-ack="1">批量确认（${se.size}）</button>`:""}
                    <span class="pacom-row-sub">${C==="forbidden"?"无权查看":C==="error"?"加载失败":`共 ${Ve.length} 项${C==="partial"?"（部分楼层缺失）":""}`}</span>
                  </div>
                </div>
                ${C==="forbidden"?'<div class="pacom-empty-state"><strong>无权查看告警列表（403）</strong><span>当前账号无权读取所选范围的告警记录，请联系管理员确认权限。</span></div>':C==="error"?'<div class="pacom-empty-state"><strong>告警列表加载失败</strong><span>接口返回异常，请稍后重试或检查网络与后端服务。</span></div>':at(v).length===0?'<div class="pacom-empty-state"><strong>当前范围暂无楼层与告警数据</strong><span>该项目尚未建立楼宇或楼层，或暂未分配楼层权限。</span></div>':Ve.length===0?'<div class="pacom-empty-state"><strong>当前条件下无告警</strong><span>楼层运行平稳，可切换筛选条件查看全部记录。</span></div>':`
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
                          ${Ve.map(R=>{const U=R.items[0],z=_r[U.severity]??{label:U.severity,cls:"pacom-badge--neutral"},ke=$e(U.deviceId),w=t.mode==="demo"?Tr(U):null,P=(Date.now()-Date.parse(U.triggeredAt))/6e4,Se=As(U),Oe=re===U.id,O=Ue.get(U.id),xe=!!O,u=se.has(U.id),_=D.get(U.id);return`
                                <tr>
                                  <td>
                                    <input type="checkbox" name="alarmCheck-${n(U.id)}" data-check-alarm="${n(U.id)}" ${u?"checked":""} ${!i||U.status!=="active"||xe?"disabled":""} aria-label="选择 ${n(U.title)}" />
                                  </td>
                                  <td><span class="pacom-badge ${z.cls}">${n(z.label)}</span></td>
                                  <td>
                                    <div style="font-weight:500; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                      <span>${n(U.title)}</span>
                                      ${fe?`<span class="pacom-badge pacom-badge--accent">${n(R.rootLabel)}${R.items.length>1?` ｜ 影响 ${R.items.length} 项`:""}</span>`:""}
                                      ${_?`<span class="pacom-badge ${_.verdict==="pass"?"pacom-badge--online":"pacom-badge--critical"}">自检 ${n(_.verdict.toUpperCase())}</span>`:""}
                                    </div>
                                    <div class="pacom-row-sub">${n(U.message)}</div>
                                  </td>
                                  <td>
                                    <div style="font-weight:500;">${n(ke.name)}</div>
                                    <div class="pacom-row-sub">${n(ke.zone)}</div>
                                  </td>
                                  <td>
                                    ${t.mode==="demo"?`<div style="font-weight:500; color:var(--pacom-status-warning);">${n(Se.costLabel)}</div><div class="pacom-row-sub">${n(Se.comfortLabel)}</div>`:n(U.triggeredAt)}
                                  </td>
                                  <td>
                                    <div style="font-weight:500;">${w?n(w.duration):U.status!=="resolved"&&Number.isFinite(P)&&P>=0?`${Math.floor(P)} 分钟`:"暂无数据"}</div>
                                    ${w?`<div class="pacom-row-sub" style="color:${w.worsening?"var(--pacom-status-warning)":"var(--pacom-status-online)"};">${n(w.trend)}</div>`:""}
                                  </td>
                                  <td>
                                    <span class="pacom-badge ${xe?"pacom-badge--neutral":U.status==="active"?"pacom-badge--warning":"pacom-badge--online"}">
                                      ${xe?`忽略 ${n(O?.duration)}`:U.status==="active"?"待处理":U.status==="resolved"?"已恢复":"已确认"}
                                    </span>
                                  </td>
                                  <td>
                                    <div style="display:flex; justify-content:flex-end; gap:6px; align-items:center;">
                                      ${xe?`<button class="pacom-btn" data-unsnooze="${n(U.id)}" ${i?"":"disabled"}>恢复监控</button>`:`
                                            ${U.status==="active"?`<button class="pacom-btn" data-mark-actioned="${n(U.id)}" ${i?"":"disabled"}>标记已处置</button>`:""}
                                            ${U.workOrderId?'<span class="pacom-badge pacom-badge--accent">已转单</span>':`<button class="pacom-btn pacom-btn--primary" data-to-wo="${n(U.id)}" ${i?"":"disabled"}>转工单</button>`}
                                          `}
                                      <button class="pacom-btn pacom-btn--ghost" data-expand-alarm="${n(U.id)}">${Oe?"收起":"诊断"}</button>
                                    </div>
                                  </td>
                                </tr>
                                ${Oe?`
                                    <tr class="pacom-table-detail-row">
                                      <td colspan="8">
                                        <div class="pacom-wo-workbench" style="gap:14px;">
                                          <div style="display:flex; flex-direction:column; gap:10px;">
                                            <div style="font-size:13px; color:var(--pacom-text-body);">
                                              <strong style="font-weight:500; color:var(--pacom-text-primary);">诊断建议：</strong>${n(zr(U))}
                                            </div>
                                            ${O?`<div class="pacom-info-banner">忽略周期：${n(O.duration)} ｜ 原因备注：${n(O.reason)}</div>`:""}
                                            ${_?`
                                                <div class="pacom-banner ${_.verdict==="pass"?"pacom-banner--ok":_.verdict==="fail"?"pacom-banner--critical":""}" style="flex-direction:column; align-items:flex-start; gap:6px;">
                                                  <span class="pacom-banner-title">${n(_.summary)}</span>
                                                  <div style="display:flex; flex-direction:column; gap:2px; font-size:12px; color:var(--pacom-text-body);">
                                                    ${_.steps.map(X=>`<span>${n(X)}</span>`).join("")}
                                                  </div>
                                                </div>`:""}
                                            <div class="pacom-row-sub">告警编号 <code>${n(U.id)}</code> ｜ 设备编号 <code>${n(U.deviceId)}</code> ｜ 关联工单 ${n(U.workOrderId??"无")}</div>
                                          </div>
                                          <div style="display:flex; flex-direction:column; gap:8px; padding:12px 14px; border-radius:12px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-xs);">
                                            <strong role="heading" aria-level="3" style="font-size:12px; color:var(--pacom-text-secondary);">快速验真与处置</strong>
                                            <div style="display:flex; gap:6px; flex-wrap:wrap;">
                                              <button class="pacom-btn pacom-btn--primary" data-run-ftt="${n(U.id)}">${Ze.has(U.id)?"刷新诊断回执":"单机自检（FTT）"}</button>
                                              ${t.mode==="demo"&&!xe&&U.status==="active"?`<button class="pacom-btn" data-open-snooze="${n(U.id)}" ${i?"":"disabled"}>限时忽略</button>`:""}
                                              <button class="pacom-btn" data-go-ts="${n(U.deviceId)}">时序对比 →</button>
                                              <button class="pacom-btn" data-locate-home="${n(U.deviceId)}" data-device-floor="${n(U.floorId)}">定位设备 →</button>
                                            </div>
                                            ${t.mode==="demo"&&le===U.id?`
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
              ${(()=>{const R=B?x.find(U=>U.id===B)??null:null;if(R){const U=$e(R.deviceId),z=K(R),ke=!!(!i||z.cancelled||R.status==="closed");return`
                  <section class="pacom-section" data-role="wo-workbench">
                    <div class="pacom-section-head">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <button type="button" class="pacom-btn" data-expand-wo="${n(R.id)}">← 返回运维工单列表</button>
                        <h2 class="pacom-section-title">${n(R.title)}</h2>
                        <span class="pacom-badge pacom-badge--accent">${n(t.mode==="demo"?z.cmmsNo:R.id)}</span>
                        ${z.cancelled?'<span class="pacom-badge pacom-badge--neutral">已取消</span>':""}
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <select class="pacom-select" name="woStatus-${n(R.id)}" data-wo-status="${n(R.id)}" aria-label="更新工单状态" ${ke?"disabled":""}>
                          ${["open","assigned","in_progress","resolved","closed"].map(w=>`<option value="${w}" ${R.status===w?"selected":""}>${hn[w]}</option>`).join("")}
                          ${t.mode==="demo"?`<option value="cancelled" ${z.cancelled?"selected":""}>已取消</option>`:""}
                        </select>
                      </div>
                    </div>
                    ${oe===R.id?`
                        <form data-close-wo-form="${n(R.id)}" class="pacom-card" style="gap:10px;">
                          <strong role="heading" aria-level="3" style="font-size:13px;">流转至「${hn[be]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
                          <div class="pacom-work-order-fields">
                            <input class="pacom-input" name="cause" placeholder="故障根因（如：Modbus 端子松动）" value="${n(z.cause??"")}" required />
                            <input class="pacom-input" name="solution" placeholder="处置方案（如：紧固端子并重启采集确认回读）" value="${n(z.solution??"")}" required />
                            <input class="pacom-input" name="actualCost" placeholder="实际费用（如 ¥380）" value="${n(z.actualCost==="--"?"":z.actualCost)}" />
                          </div>
                          <div style="display:flex; justify-content:flex-end; gap:8px;">
                            <button class="pacom-btn" type="button" data-cancel-close-wo="1">取消</button>
                            <button class="pacom-btn pacom-btn--primary" type="submit" ${i?"":"disabled"}>保存并更新状态</button>
                          </div>
                        </form>`:""}
                    ${t.mode==="live"?`<div class="pacom-card"><p>${n(R.description)}</p><div class="pacom-kv-grid">
                      <span>关联设备</span><span>${n(U.name)}</span><span>负责人</span><span>${n(R.assigneeId||"待分派")}</span>
                      <span>创建时间</span><span>${n(R.createdAt)}</span><span>更新时间</span><span>${n(R.updatedAt)}</span></div>
                      ${R.deviceId?`<button class="pacom-btn" data-locate-home="${n(R.deviceId)}" data-device-floor="${n(R.floorId)}">定位设备</button>`:""}</div>`:`<div class="pacom-wo-workbench">
                      <div style="display:flex; flex-direction:column; gap:14px;">
                        <div class="pacom-card" style="gap:10px;">
                          <strong role="heading" aria-level="3" style="font-size:14px;">工单描述与现场检查任务清单</strong>
                          <div class="pacom-row-sub">${n(R.description)}</div>
                          <div style="display:flex; flex-direction:column; gap:6px;">
                            ${z.tasks.map(w=>`
                                <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; font-size:13px; padding:8px 12px; border-radius:10px; background:var(--pacom-surface-primary);">
                                  <span style="display:inline-flex; align-items:center; gap:8px;">
                                    <input type="checkbox" name="woTask-${n(w.id)}" data-wo-task="${n(R.id)}" data-task-id="${n(w.id)}" ${w.done?"checked":""} ${ke?"disabled":""} />
                                    <span>${n(w.label)}</span>
                                  </span>
                                  ${w.unit?`<span class="pacom-row-sub">实测：${n(w.reading??"--")} ${n(w.unit)}</span>`:""}
                                </label>`).join("")}
                          </div>
                        </div>
                        <div class="pacom-card" style="gap:8px;">
                          <strong role="heading" aria-level="3" style="font-size:14px;">全生命周期操作历史</strong>
                          <div style="display:flex; flex-direction:column; gap:6px; font-size:13px; color:var(--pacom-text-body);">
                            ${z.history.map(w=>`<span>• <span class="pacom-row-sub">${n(w.at)}</span> — ${n(w.text)}</span>`).join("")}
                          </div>
                        </div>
                      </div>
                      <div class="pacom-card" style="gap:10px;">
                        <strong role="heading" aria-level="3" style="font-size:14px;">工单摘要与费用核算</strong>
                        <div class="pacom-kv-grid">
                          <span class="pacom-kv-label">内部编号</span><span><code>${n(R.id)}</code></span>
                          <span class="pacom-kv-label">CMMS 同步</span><span><code>${n(z.cmmsNo)}</code> ｜ 已同步</span>
                          <span class="pacom-kv-label">关联设备</span><span>${n(U.name)}（${n(U.zone)}）</span>
                          <span class="pacom-kv-label">处理工作组</span><span>${n(z.assigneeGroup)}</span>
                          <span class="pacom-kv-label">费用核算</span><span>预估 ${n(z.estCost)} / 实际 ${n(z.actualCost)}</span>
                          <span class="pacom-kv-label">故障根因</span><span>${n(z.cause??"待完单填写")}</span>
                          <span class="pacom-kv-label">处置方案</span><span>${n(z.solution??"待完单填写")}</span>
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
                      <input class="pacom-input" name="woSearch" style="max-width:240px;" data-alarm-search placeholder="搜索工单标题、编号或设备…" value="${n(pe)}" aria-label="搜索工单" />
                      <div class="pacom-tabs" role="group" aria-label="工单状态筛选">
                        <button class="pacom-tab" aria-selected="${V==="all"}" data-wo-pill="all">全部</button>
                        <button class="pacom-tab" aria-selected="${V==="open"}" data-wo-pill="open">进行中</button>
                        <button class="pacom-tab" aria-selected="${V==="resolved"}" data-wo-pill="resolved">已解决</button>
                        <button class="pacom-tab" aria-selected="${V==="closed"}" data-wo-pill="closed">已关闭</button>
                        ${t.mode==="demo"?`<button class="pacom-tab" aria-selected="${V==="cancelled"}" data-wo-pill="cancelled">已取消</button>`:""}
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
                            ${Be.map(U=>{const z=$e(U.deviceId),ke=K(U),w=!!(!i||ke.cancelled||U.status==="closed");return`
                                  <tr>
                                    <td>
                                      <div style="font-weight:500; display:flex; align-items:center; gap:6px;">
                                        <span>${n(U.title)}</span>
                                        ${ke.cancelled?'<span class="pacom-badge pacom-badge--neutral">已取消</span>':""}
                                      </div>
                                      <div class="pacom-row-sub">${n(U.description)} ｜ <code>${n(U.id)}</code></div>
                                    </td>
                                    <td>
                                      <div style="font-weight:500;">${n(z.name)}</div>
                                      <div class="pacom-row-sub">${n(z.zone)}</div>
                                    </td>
                                    <td>
                                      ${t.mode==="live"?n(U.assigneeId||"待分派"):`<div style="font-weight:500;"><code>${n(ke.cmmsNo)}</code> <span class="pacom-badge pacom-badge--online">已同步</span></div>
                                      <div class="pacom-row-sub">${n(ke.assigneeGroup)} ｜ 预估 ${n(ke.estCost)}</div>`}
                                    </td>
                                    <td>
                                      <div style="display:flex; justify-content:flex-end; gap:6px; align-items:center;">
                                        <select class="pacom-select" name="woStatusList-${n(U.id)}" data-wo-status="${n(U.id)}" aria-label="更新工单状态" ${w?"disabled":""}>
                                          ${["open","assigned","in_progress","resolved","closed"].map(P=>`<option value="${P}" ${U.status===P?"selected":""}>${hn[P]}</option>`).join("")}
                                          ${t.mode==="demo"?`<option value="cancelled" ${ke.cancelled?"selected":""}>已取消</option>`:""}
                                        </select>
                                        <button class="pacom-btn" data-expand-wo="${n(U.id)}">进入详情 →</button>
                                      </div>
                                    </td>
                                  </tr>
                                  ${oe===U.id?`
                                      <tr class="pacom-table-detail-row">
                                        <td colspan="4">
                                          <form data-close-wo-form="${n(U.id)}" style="display:flex; flex-direction:column; gap:8px; padding:12px; border-radius:12px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-xs);">
                                            <strong role="heading" aria-level="3" style="font-size:13px;">流转至「${hn[be]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
                                            <div class="pacom-work-order-fields">
                                              <input class="pacom-input" name="cause" placeholder="故障根因（如：Modbus 端子松动）" value="${n(ke.cause??"")}" required />
                                              <input class="pacom-input" name="solution" placeholder="处置方案（如：紧固端子并重启采集确认回读）" value="${n(ke.solution??"")}" required />
                                              <input class="pacom-input" name="actualCost" placeholder="实际费用（如 ¥380）" value="${n(ke.actualCost==="--"?"":ke.actualCost)}" />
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
    `}),$.bind(e,{onToggle:()=>{h=!h,G(),h&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{h=!1},onPick:R=>{v=R,h=!1,se.clear(),re=null,B=null,le=null,oe=null,ve="",We="",me()}}),e.querySelectorAll("[data-main-tab]").forEach(R=>{R.addEventListener("click",()=>{d=R.dataset.mainTab??"alarms",ve="",G()})}),e.querySelectorAll("[data-kpi-filter]").forEach(R=>{R.addEventListener("click",()=>{const U=R.dataset.kpiFilter;ve="",U==="workorders"?(d="workorders",V=V==="open"?"all":"open"):(U==="active"||U==="acknowledged")&&(d="alarms",y=y===U?"all":U),G()})}),e.querySelectorAll("[data-status-pill]").forEach(R=>{R.addEventListener("click",()=>{y=R.dataset.statusPill??"all",G()})}),e.querySelectorAll("[data-wo-pill]").forEach(R=>{R.addEventListener("click",()=>{V=R.dataset.woPill??"all",G()})}),e.querySelector("[data-refresh-alarms]")?.addEventListener("click",()=>{ve="",me()}),e.querySelector("[data-toggle-group]")?.addEventListener("click",()=>{fe=!fe,G()}),e.querySelector("[data-severity-filter]")?.addEventListener("change",R=>{ee=R.currentTarget.value,G()}),e.querySelector("[data-alarm-sort]")?.addEventListener("change",R=>{de=R.currentTarget.value??"impact",G()});const Le=e.querySelector("[data-alarm-search]");Pa(Le,R=>{const U=R.currentTarget,z=U.selectionStart??U.value.length;pe=U.value,G();const ke=e.querySelector("[data-alarm-search]");ke&&(ke.focus(),ke.setSelectionRange(z,z))}),e.querySelectorAll("[data-check-alarm]").forEach(R=>{R.addEventListener("change",()=>{if(!i)return;const U=R.dataset.checkAlarm;U&&(R.checked?se.add(U):se.delete(U),G())})}),e.querySelector("[data-batch-ack]")?.addEventListener("click",async()=>{if(!i)return;We="";const R=new Set(E.filter(z=>z.status==="active"&&!Ue.has(z.id)).map(z=>z.id)),U=Array.from(se).filter(z=>R.has(z));if(U.length===0){se.clear(),G();return}try{for(const z of U)await t.acknowledgeAlarm(z,"告警中心批量确认");se.clear(),ve=`已批量确认 ${U.length} 条告警。`,await me()}catch(z){We=z instanceof Error?z.message:String(z),G()}}),e.querySelectorAll("[data-expand-alarm]").forEach(R=>{R.addEventListener("click",()=>{const U=R.dataset.expandAlarm??null;re=re===U?null:U,le=null,G(),U&&e.querySelector(`[data-expand-alarm="${CSS.escape(U)}"]`)?.focus({preventScroll:!0})})}),e.querySelectorAll("[data-expand-wo]").forEach(R=>{R.addEventListener("click",()=>{const U=R.dataset.expandWo??null;B=B===U?null:U,G(),U&&e.querySelector(`[data-expand-wo="${CSS.escape(U)}"]`)?.focus({preventScroll:!0})})}),e.querySelectorAll("[data-run-ftt]").forEach(R=>{R.addEventListener("click",()=>{const U=E.find(z=>z.id===R.dataset.runFtt);U&&ne(U)})}),e.querySelectorAll("[data-open-snooze]").forEach(R=>{R.addEventListener("click",()=>{i&&(le=R.dataset.openSnooze??null,G())})}),e.querySelector("[data-cancel-snooze]")?.addEventListener("click",()=>{le=null,G()}),e.querySelectorAll("[data-snooze-form]").forEach(R=>{R.addEventListener("submit",U=>{if(U.preventDefault(),!i)return;const z=R.dataset.snoozeForm;if(!z)return;const ke=new FormData(R),w=String(ke.get("duration")??"24h"),P=String(ke.get("reason")??"").trim()||"现场核查中";Ue.set(z,{duration:w,reason:P}),se.delete(z),le=null,ve=`已限时忽略该告警（${w} ｜ ${P}），可在「已忽略」页签中随时恢复。`,G()})}),e.querySelectorAll("[data-unsnooze]").forEach(R=>{R.addEventListener("click",()=>{if(!i)return;const U=R.dataset.unsnooze;U&&(Ue.delete(U),ve="已恢复该告警的实时监控。",G())})}),e.querySelectorAll("[data-go-ts]").forEach(R=>{R.addEventListener("click",()=>{const U=R.dataset.goTs??"";window.location.hash=`#analysis?tab=timeseries&device=${encodeURIComponent(U)}`})}),e.querySelectorAll("[data-locate-home]").forEach(R=>{R.addEventListener("click",()=>{const U=R.dataset.locateHome??"",z=R.dataset.deviceFloor;window.location.hash=U&&z?`#home?${new URLSearchParams({floor:z,device:U})}`:"#home"})}),e.querySelectorAll("[data-mark-actioned]").forEach(R=>{R.addEventListener("click",async()=>{if(!i)return;We="";const U=R.dataset.markActioned;try{await t.acknowledgeAlarm(U,"现场自处理完成（Mark Actioned）"),se.delete(U),ve="已确认该告警并记录现场处理说明。",await me()}catch(z){We=z instanceof Error?z.message:String(z),G()}})}),e.querySelectorAll("[data-to-wo]").forEach(R=>{R.addEventListener("click",async()=>{if(!i)return;We="";const U=E.find(z=>z.id===R.dataset.toWo);if(U)try{await t.createWorkOrder({floorId:U.floorId,deviceId:U.deviceId,alarmId:U.id,title:`处置告警：${U.title}`,description:U.message}),ve=`已将「${U.title}」转为运维工单。`,await me()}catch(z){We=z instanceof Error?z.message:String(z),G()}})}),e.querySelectorAll("[data-wo-status]").forEach(R=>{R.addEventListener("change",async()=>{if(!i)return;const U=R.dataset.woStatus,z=R.value;if(We="",z==="cancelled"){if(t.mode!=="demo")return;const ke=x.find(w=>w.id===U);if(ke){const w=K(ke);w.cancelled=!0,w.history.unshift({at:"刚刚",text:"将工单标记为「已取消」（不计入已关闭闭环率）"}),ve="工单已移入「已取消」分类并锁定编辑。",G()}return}if(t.mode==="demo"&&(z==="resolved"||z==="closed")){oe=U,be=z,G();return}try{R.disabled=!0;const ke=await t.updateWorkOrderStatus(U,z);if(ke?.id!==U||ke.status!==z)throw new Error("尚未收到该工单的状态确认。");const w=x.find(P=>P.id===U);w&&K(w).history.unshift({at:"刚刚",text:`状态变更为「${hn[z]}」`}),ve="工单状态已更新。",await me()}catch(ke){We=ke instanceof Error?ke.message:String(ke),await me()}})}),e.querySelector("[data-cancel-close-wo]")?.addEventListener("click",()=>{oe=null,G()}),e.querySelectorAll("[data-close-wo-form]").forEach(R=>{R.addEventListener("submit",async U=>{if(U.preventDefault(),!i||t.mode!=="demo")return;const z=R.dataset.closeWoForm,ke=new FormData(R),w=String(ke.get("cause")??"").trim(),P=String(ke.get("solution")??"").trim(),Se=String(ke.get("actualCost")??"").trim();try{await t.updateWorkOrderStatus(z,be);const Oe=x.find(O=>O.id===z);if(Oe){const O=K(Oe);O.cause=w,O.solution=P,Se&&(O.actualCost=Se),O.history.unshift({at:"刚刚",text:`流转至「${hn[be]}」｜ 根因：${w}`})}oe=null,B=z,ve=`工单已更新为「${hn[be]}」，根因与方案已沉淀归档。`,await me()}catch(Oe){We=Oe instanceof Error?Oe.message:String(Oe),G()}})}),e.querySelectorAll("[data-wo-task]").forEach(R=>{R.addEventListener("change",()=>{if(!i)return;const U=x.find(w=>w.id===R.dataset.woTask);if(!U)return;const ke=K(U).tasks.find(w=>w.id===R.dataset.taskId);ke&&(ke.done=R.checked),G()})})}await me()}function ma(e){if(typeof e=="number"&&Number.isFinite(e))return String(e);const t=String(e??"");return'"'+(/^\s*[=+@-]|^[\t\r\n]/.test(t)?"'"+t:t).replaceAll('"','""')+'"'}const Br=Ce("chevron-down",12),Po=[{id:"energy",label:"能源",desc:"分项能耗、峰谷负荷与节能基线对比"},{id:"environment",label:"环境",desc:"ASHRAE 舒适带、室内温湿度与 CO₂ 空气质量"},{id:"occupancy",label:"占用",desc:"工位与会议室空间利用率分析"},{id:"health",label:"设备健康",desc:"在线率、通信延迟与数采断流分布"},{id:"carbon",label:"碳排放",desc:"等效碳排强度与节能减碳基线"}],Pr={energy:{title:"分项能耗构成与节能估算",summary:"已实现月度节省约 ¥ 1,420（潜在可再挖潜 ¥ 680），主要来自非占用时段暖通降载。",items:[{name:"暖通空调系统",pct:54.2,detail:"1,206 kWh",color:"var(--pacom-chart-series-1)"},{name:"智能照明回路",pct:28.6,detail:"637 kWh",color:"var(--pacom-chart-series-2)"},{name:"实验仪器与插座",pct:12.4,detail:"276 kWh",color:"var(--pacom-chart-series-3)"},{name:"网关与公共设施",pct:4.8,detail:"107 kWh",color:"var(--pacom-chart-series-4)"}]},environment:{title:"ASHRAE 舒适带与室内空气质量",summary:"全天温湿度综合达标率 96.2%，室内空间 CO₂ 全程低于 650 ppm。",items:[{name:"温度舒适区间（22–25°C）",pct:96.2,detail:"均温 23.4°C",color:"var(--pacom-chart-series-3)"},{name:"相对湿度达标（40–60%）",pct:94.5,detail:"均湿 51%",color:"var(--pacom-chart-series-1)"},{name:"室内 CO₂ 优良（<600 ppm）",pct:98.1,detail:"峰值 540 ppm",color:"var(--pacom-chart-series-2)"}]},occupancy:{title:"空间类型利用率分布",summary:"工作日 09:30–17:30 为使用高峰，午间与晚间具备进一步节能空间。",items:[{name:"东侧实验区",pct:74,detail:"高频使用",color:"var(--pacom-chart-series-1)"},{name:"702 会议室",pct:62,detail:"日均 4.8 小时",color:"var(--pacom-chart-series-2)"},{name:"西侧办公区",pct:52,detail:"弹性工位",color:"var(--pacom-chart-series-3)"}]},health:{title:"子系统在线与通信健康度",summary:"边缘网关与照明/传感链路运行稳定，1 台 VAV 离线待复核。",items:[{name:"照明与调光回路",pct:100,detail:"全部在线",color:"var(--pacom-status-online)"},{name:"环境传感网络",pct:100,detail:"延迟 18 ms",color:"var(--pacom-chart-series-1)"},{name:"暖通末端控制",pct:50,detail:"1 台离线",color:"var(--pacom-status-warning)"}]},carbon:{title:"碳排放来源拆解",summary:"按华南电网排放因子折算，本周期较基线减少碳排约 86 kgCO₂e。",items:[{name:"暖通制冷碳排",pct:54.2,detail:"634 kgCO₂e",color:"var(--pacom-chart-series-1)"},{name:"照明用电碳排",pct:28.6,detail:"335 kgCO₂e",color:"var(--pacom-chart-series-2)"},{name:"设备与基础负荷",pct:17.2,detail:"201 kgCO₂e",color:"var(--pacom-chart-series-4)"}]}},Or=[{name:"14:00–16:00 峰值时段（主空调主机 + FCU）",pct:88,detail:"峰值 42.6 kW",color:"var(--pacom-status-warning)"},{name:"10:00–12:00 上午高峰（实验区全负荷）",pct:76,detail:"36.8 kW",color:"var(--pacom-chart-series-1)"},{name:"19:00–21:00 晚间值守（基础照明与通风）",pct:29,detail:"14.2 kW",color:"var(--pacom-chart-series-3)"}],qa=[1,3,4,2,5,6].map(e=>`var(--pacom-chart-series-${e})`);function yl(e){return e<qa.length?"none":`${4+Math.floor(e/qa.length)*2} 3`}function Bs(e){return`<svg aria-hidden="true" width="20" height="8" viewBox="0 0 20 8" style="flex:none"><line x1="1" x2="19" y1="4" y2="4" stroke="${qa[e%qa.length]}" stroke-width="2" stroke-linecap="round" stroke-dasharray="${yl(e)}"/></svg>`}function Ps(e){let t=0;for(const a of e)t=Math.imul(t,31)+a.charCodeAt(0)>>>0;return t%qa.length}function Nr(e,t){const a=new Set(e),o=new Map([...t].filter(([r])=>a.has(r))),s=new Set(o.values());for(const r of[...a].sort()){if(o.has(r))continue;const i=Ps(r);let m=0,g=i;for(;s.has(g);)m++,g=Math.floor(m/qa.length)*qa.length+(i+m)%qa.length;o.set(r,g),s.add(g)}return o}function Ur(e,t){const a=Number(String(e).replaceAll(",","")),o=t??"";return Number.isFinite(a)?o==="kWh"&&Math.abs(a)>=1e4?{value:(a/1e3).toFixed(1),unit:"MWh",title:`精确值：${a.toLocaleString("en-US")} kWh`}:{value:Number.isInteger(a)?a.toLocaleString("en-US"):a.toLocaleString("en-US",{maximumFractionDigits:1}),unit:o,title:`${a.toLocaleString("en-US")} ${o}`.trim()}:{value:e,unit:o,title:`${e} ${o}`.trim()}}function Vr(e,t){const a=Math.max(...e.series.map($=>Math.max($.value,$.baseline??0)),1),o=46,s=34,r=36,i=Math.max(e.series.length*(o+s)+r*2,620),m=228,g=184,v=132,c=[0,.25,.5,.75,1].map($=>{const h=Math.round(g-$*v);return`<line x1="${r-8}" y1="${h}" x2="${i-18}" y2="${h}" stroke="color-mix(in oklch, var(--pacom-stroke-light) 55%, transparent)" stroke-dasharray="${$===0?"0":"3 3"}" />`}).join(""),f=e.series.map(($,h)=>{const E=r+h*(o+s),x=Math.max(0,Math.round($.value/a*v)),b=g-x,d=typeof $.baseline=="number"&&$.value>$.baseline*1.08,y=d?`<rect x="${E-8}" y="34" width="${o+16}" height="${g-34}" rx="8" fill="color-mix(in oklch, var(--pacom-status-critical) 9%, transparent)" />`:"",V=typeof $.baseline=="number"?`<line x1="${E-5}" y1="${Math.round(g-$.baseline/a*v)}" x2="${E+o+5}" y2="${Math.round(g-$.baseline/a*v)}" stroke="var(--pacom-chart-series-2)" stroke-width="1.5" stroke-dasharray="3 2" opacity="0.6" />`:"",ee=t&&(d||h===1)?`<g><title>${d?"事件：告警触发 / 负荷超基线":"事件：执行节能排程下发"}</title><circle cx="${E+o/2}" cy="18" r="7" fill="${d?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"}" /><text x="${E+o/2}" y="21" text-anchor="middle" font-size="8.5" font-weight="500" fill="var(--pacom-surface-card)">${d?"!":"S"}</text></g>`:"",de=$.value>=1e4?`${($.value/1e3).toFixed(1)}k`:$.value.toLocaleString("en-US");return`
        ${y}
        ${V}
        ${ee}
        <g>
          <title>${n($.label)}：实测 ${$.value.toLocaleString("en-US")} ${n(e.unit)}${$.baseline!==void 0?` / 基线 ${$.baseline.toLocaleString("en-US")} ${n(e.unit)}`:""}</title>
          <rect x="${E}" y="${b}" width="${o}" height="${x}" rx="7" fill="${d?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"}" opacity="0.88" />
        </g>
        <text x="${E+o/2}" y="${b-8}" text-anchor="middle" font-size="11" font-weight="500" fill="var(--pacom-text-primary)">${de}</text>
        <text x="${E+o/2}" y="${g+22}" text-anchor="middle" font-size="11" fill="var(--pacom-text-secondary)">${n($.label)}</text>
      `}).join("");return`
    <svg viewBox="0 0 ${i} ${m}" style="width:100%; height:232px; display:block;" role="img" aria-label="${n(e.category)} 趋势图">
      ${c}
      ${f}
    </svg>
  `}function Hr(e){const t=e.connectivity==="offline";if(e.category==="hvac"){const a=Number(e.telemetry.setpoint?.value??24);return[{id:`${e.id}:temp`,deviceId:e.id,deviceName:e.name,pointKey:"temp",label:"室内温度",unit:"°C",points:t?[23.8,24,24.1,null,null,null,null,null]:[a+.8,a+.6,a+.3,a,a-.2,a+.1,a+.2,a],offline:t},{id:`${e.id}:setpoint`,deviceId:e.id,deviceName:e.name,pointKey:"setpoint",label:"设定温度",unit:"°C",points:t?[24,24,24,null,null,null,null,null]:[a,a,a,a,a,a,a,a],offline:t},{id:`${e.id}:valve`,deviceId:e.id,deviceName:e.name,pointKey:"valve",label:"冷阀开度",unit:"%",points:t?[42,46,51,null,null,null,null,null]:[20,24,38,62,74,68,52,30],offline:t}]}if(e.category==="lighting"){const a=Number(e.telemetry.dimming?.value??60);return[{id:`${e.id}:dimming`,deviceId:e.id,deviceName:e.name,pointKey:"dimming",label:"回路亮度",unit:"%",points:[0,0,Math.round(a*.8),a,a,Math.round(a*.6),a,Math.round(a*.9)],offline:t},{id:`${e.id}:power`,deviceId:e.id,deviceName:e.name,pointKey:"power",label:"实时功率",unit:"W",points:[12,12,220,285,290,175,280,245],offline:t}]}if(e.category==="sensor"){const a=Number(e.telemetry.temp?.value??23.4);return[{id:`${e.id}:temp`,deviceId:e.id,deviceName:e.name,pointKey:"temp",label:"室内温度",unit:"°C",points:[a-.5,a-.3,a,a+.3,a+.5,a+.2,a+.1,a],offline:t},{id:`${e.id}:co2`,deviceId:e.id,deviceName:e.name,pointKey:"co2",label:"CO₂ 浓度",unit:"ppm",points:[410,415,440,520,580,540,495,430],offline:t},{id:`${e.id}:humidity`,deviceId:e.id,deviceName:e.name,pointKey:"humidity",label:"相对湿度",unit:"%RH",points:[49,50,51,52,53,51,50,49],offline:t}]}return[{id:`${e.id}:latency`,deviceId:e.id,deviceName:e.name,pointKey:"latency",label:"心跳延迟",unit:"ms",points:[16,18,17,19,18,17,18,18],offline:t}]}function Wr(e){const t=e.points.filter(m=>typeof m=="number");if(!t.length)return{min:"-",avg:"-",max:"-",curr:"离线"};const a=Math.min(...t),o=Math.max(...t),s=t.reduce((m,g)=>m+g,0)/t.length,r=e.points[e.points.length-1],i=m=>Math.abs(m)<100&&!Number.isInteger(m)?m.toFixed(1):Math.round(m).toString();return{min:i(a),avg:s.toFixed(Math.abs(s)<100?1:0),max:i(o),curr:typeof r=="number"?i(r):"离线"}}function Zr(e,t,a){const o=["00:00","03:00","06:00","09:00","12:00","15:00","18:00","21:00"];if(!e.length)return'<div class="pacom-empty-state"><strong>尚未勾选设备测点</strong><span>请在左侧展开设备并勾选 1 个或多个测点以开始多点时序对比。</span></div>';const s=(i,m)=>{const b=[];for(const B of i)for(const le of B.points)typeof le=="number"&&b.push(le);const d=b.length?Math.min(...b)*.92:0,y=b.length?Math.max(...b)*1.08:100,V=Math.max(y-d,1),ee=[0,.5,1].map(B=>{const le=Math.round(26+106*(1-B)),oe=(d+V*B).toFixed(V<15?1:0);return`
          <line x1="44" y1="${le}" x2="662" y2="${le}" stroke="color-mix(in oklch, var(--pacom-stroke-light) 50%, transparent)" stroke-dasharray="${B===0?"0":"3 3"}" />
          <text x="38" y="${le+3}" text-anchor="end" font-size="10" fill="var(--pacom-text-secondary)">${oe}</text>
        `}).join(""),de=o.map((B,le)=>`<text x="${44+le/(o.length-1)*618}" y="152" text-anchor="middle" font-size="10" fill="var(--pacom-text-secondary)">${B}</text>`).join(""),fe=i.map((B,le)=>{const oe=qa[B.colorIdx%qa.length],be=B.points,se=[];let Ue=44,Ze=26+106/2,Z=!1;be.forEach((ue,q)=>{const C=44+q/(be.length-1)*618;if(typeof ue=="number"){const W=26+106*(1-(ue-d)/V);se.push(`${C.toFixed(1)},${W.toFixed(1)}`),Ue=C,Ze=W}else Z=!0});const D=a?be.map((ue,q)=>{if(typeof ue!="number")return null;const C=44+q/(be.length-1)*618,J=26+106*(1-(ue*.96-d)/V);return`${C.toFixed(1)},${J.toFixed(1)}`}).filter(Boolean).join(" "):"";return`
          ${D?`<polyline fill="none" stroke="${oe}" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.42" points="${D}" />`:""}
          ${se.length?`<polyline fill="none" stroke="${oe}" stroke-width="2" stroke-dasharray="${yl(B.colorIdx)}" stroke-linecap="round" stroke-linejoin="round" points="${se.join(" ")}" />`:""}
          ${Z?`<line x1="${Ue.toFixed(1)}" y1="${Ze.toFixed(1)}" x2="662" y2="${Ze.toFixed(1)}" stroke="var(--pacom-status-offline)" stroke-width="1.6" stroke-dasharray="4 4" /><text x="658" y="${Ze-6}" text-anchor="end" font-size="10" fill="var(--pacom-status-warning)">No Data（断流离线）</text>`:""}
        `}).join(""),pe=`
      <g><title>09:00 自动执行早间预冷排程</title><circle cx="${44+3/7*618}" cy="12" r="6" fill="var(--pacom-chart-series-1)" /><text x="${44+3/7*618}" y="14.8" text-anchor="middle" font-size="7.5" font-weight="500" fill="var(--pacom-surface-card)">S</text></g>
      <g><title>15:00 VAV-02 通信离线告警</title><circle cx="${44+5/7*618}" cy="12" r="6" fill="var(--pacom-status-warning)" /><text x="${44+5/7*618}" y="15" text-anchor="middle" font-size="8" fill="var(--pacom-surface-card)">!</text></g>
    `,re=i.map((B,le)=>{const oe=Wr(B);return`
          <tr>
            <td><span style="display:inline-flex; align-items:center; gap:6px;">${Bs(B.colorIdx)}${n(B.deviceName)} ｜ ${n(B.label)}</span></td>
            <td><strong>${n(oe.curr)}</strong> <span class="pacom-row-sub">${n(B.unit)}</span></td>
            <td>${n(oe.min)} <span class="pacom-row-sub">${n(B.unit)}</span></td>
            <td>${n(oe.avg)} <span class="pacom-row-sub">${n(B.unit)}</span></td>
            <td>${n(oe.max)} <span class="pacom-row-sub">${n(B.unit)}</span></td>
          </tr>`}).join("");return`
      <div class="pacom-card" style="padding:14px 16px; gap:10px;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
          <strong role="heading" aria-level="3" style="font-size:13px;">${n(m)}</strong>
          <div style="display:flex; gap:10px; flex-wrap:wrap; font-size:12px;">
            ${i.map((B,le)=>`<span style="display:inline-flex; align-items:center; gap:5px;">${Bs(B.colorIdx)}${n(B.deviceName)}｜${n(B.label)}</span>`).join("")}
          </div>
        </div>
        <svg viewBox="0 0 680 158" style="width:100%; height:158px; display:block;">
          ${ee}
          ${de}
          ${pe}
          ${fe}
        </svg>
        <div class="pacom-table-wrap" data-scroll-pane="${n(m)}" style="border-top:var(--hw) solid var(--pacom-border-subtle); padding-top:6px;">
          <table class="pacom-table" style="font-size:12px;">
            <thead><tr><th>测点</th><th>当前值</th><th>最小值 (Min)</th><th>平均值 (Avg)</th><th>最大值 (Max)</th></tr></thead>
            <tbody>${re}</tbody>
          </table>
        </div>
      </div>
    `};if(t==="shared")return s(e,"单图叠合对比（Shared）");const r=new Map;for(const i of e){const m=r.get(i.unit)??[];m.push(i),r.set(i.unit,m)}return Array.from(r.entries()).map(([i,m])=>s(m,`按单位分组泳道（${i}）`)).join("")}function Gr(e){const t=[["时段",`数值 (${e.unit})`,`基线 (${e.unit})`].map(ma).join(","),...e.series.map(r=>[r.label,r.value,r.baseline].map(ma).join(","))],a=new Blob([`\uFEFF${t.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),o=URL.createObjectURL(a),s=document.createElement("a");s.href=o,s.download=`pacom-${e.category}-${e.range}.csv`,s.click(),URL.revokeObjectURL(o)}function Kr(e){const t=["00:00","03:00","06:00","09:00","12:00","15:00","18:00","21:00"],a=["时间",...e.map(m=>`${m.deviceName}｜${m.label}(${m.unit})`)].map(ma).join(","),o=t.map((m,g)=>[m,...e.map(v=>v.points[g]??"No Data")].map(ma).join(",")),s=new Blob([`\uFEFF${[a,...o].join(`
`)}`],{type:"text/csv;charset=utf-8;"}),r=URL.createObjectURL(s),i=document.createElement("a");i.href=r,i.download="pacom-timeseries-export.csv",i.click(),URL.revokeObjectURL(r)}async function Yr(e,t,a){const o=new URLSearchParams(window.location.hash.split("?")[1]??""),s=o.get("tab"),r=o.get("cat"),i=o.get("device"),m=o.get("points"),g=o.get("mode"),v=o.get("interval");let c=s==="timeseries"?"timeseries":r&&Po.some(Ve=>Ve.id===r)?r:"energy",f="7d",$="2026-11-16",h="2026-11-23";const E=await t.getSpatialTree(),x=Na(E,a.scope),b=!!a.scope.allowedZoneIds?.length||a.role==="operator"||a.role==="space_user",d=t.mode!=="demo";function y(Ve){if(x.projects.length===0)return{scope:{level:"all-projects"},scopeId:"",scopeLabel:"暂无授权空间",floorIds:[]};if(Ve.level==="all-projects")return{scope:Ve,scopeId:"",scopeLabel:"全部项目",floorIds:x.floors.map(z=>z.id)};const Be=x.floors[0],Le=Be?x.buildings.find(z=>z.id===Be.buildingId):x.buildings[0],R=Le?x.projects.find(z=>z.id===Le.projectId):x.projects[0],U=()=>Be&&Le&&R?{scope:{level:"floor",projectId:R.id,buildingId:Le.id,floorId:Be.id},scopeId:Be.id,scopeLabel:`${R.name} / ${Le.name} / ${Be.name}`,floorIds:[Be.id]}:Le&&R?{scope:{level:"building",projectId:R.id,buildingId:Le.id},scopeId:b?"":Le.id,scopeLabel:`${R.name} / ${Le.name}`,floorIds:[]}:{scope:{level:"project",projectId:R.id},scopeId:b?"":R.id,scopeLabel:R.name,floorIds:[]};if(Ve.level==="floor"){const z=x.floors.find(ke=>ke.id===Ve.floorId);if(z){const ke=x.buildings.find(P=>P.id===z.buildingId),w=ke?x.projects.find(P=>P.id===ke.projectId):void 0;return{scope:{level:"floor",projectId:w?.id??Ve.projectId,buildingId:ke?.id??Ve.buildingId,floorId:z.id},scopeId:z.id,scopeLabel:[w?.name,ke?.name,z.name].filter(Boolean).join(" / "),floorIds:[z.id]}}return U()}if(Ve.level==="building"){const z=x.buildings.find(ke=>ke.id===Ve.buildingId);if(z){const ke=x.projects.find(w=>w.id===z.projectId);return{scope:{level:"building",projectId:ke?.id??Ve.projectId,buildingId:z.id},scopeId:b?"":z.id,scopeLabel:[ke?.name,z.name].filter(Boolean).join(" / "),floorIds:x.floors.filter(w=>w.buildingId===z.id).map(w=>w.id)}}return U()}if(Ve.level==="project"){const z=x.projects.find(ke=>ke.id===Ve.projectId);if(z){const ke=new Set(x.buildings.filter(w=>w.projectId===z.id).map(w=>w.id));return{scope:{level:"project",projectId:z.id},scopeId:b?"":z.id,scopeLabel:z.name,floorIds:x.floors.filter(w=>ke.has(w.buildingId)).map(w=>w.id)}}return U()}return U()}const V=y(sn());let ee=V.scope;const de=Kn();let fe=!1,pe=V.scopeId,re=V.scopeLabel,B=V.floorIds,le="chart",oe=!d,be="breakdown",se=!1,Ue=[],Ze=null,Z=null,D=0,ue=0,q=[],C=!1,W="",J=[];const ve=new Map;let We=[],at=new Map;const K=new Set,me=new Set;let $e=[];function ne(Ve){if(ve.clear(),We=[],d){K.clear(),me.clear(),$e=[];return}J.forEach(Le=>{const R=Hr(Le).map(U=>({...U,colorIdx:Ps(U.id)}));ve.set(Le.id,R),We.push(...R)}),K.clear(),me.clear();const Be=[];if(Ve&&m?m.split(",").forEach(Le=>{We.some(R=>R.id===Le)&&Be.push(Le)}):Ve&&i&&ve.has(i)&&(ve.get(i)??[]).slice(0,2).forEach(Le=>Be.push(Le.id)),!Be.length){const Le=J.find(z=>z.category==="hvac"),R=J.find(z=>z.category==="sensor"),U=J.find(z=>z.category==="lighting");Le&&(ve.get(Le.id)??[]).slice(0,2).forEach(z=>Be.push(z.id)),R&&(ve.get(R.id)??[]).slice(0,1).forEach(z=>Be.push(z.id)),U&&(ve.get(U.id)??[]).slice(0,1).forEach(z=>Be.push(z.id)),Be.length||We.slice(0,3).forEach(z=>Be.push(z.id))}Be.forEach(Le=>K.add(Le)),J.filter((Le,R)=>R<2||(ve.get(Le.id)??[]).some(U=>K.has(U.id))).forEach(Le=>me.add(Le.id)),$e=[{id:"fav-hvac",name:"空调温控与 CO₂ 联动对照",pointIds:We.filter(Le=>Le.pointKey==="temp"||Le.pointKey==="setpoint"||Le.pointKey==="co2").slice(0,4).map(Le=>Le.id),mode:"grouped",interval:"1h"},{id:"fav-light",name:"照明回路亮度与功率对比",pointIds:We.filter(Le=>Le.pointKey==="dimming"||Le.pointKey==="power").slice(0,4).map(Le=>Le.id),mode:"grouped",interval:"15m"}]}async function G(Ve){if(d)return;const Be=++ue,Le=[...B];Ve||(J=[],ne(!1));const R=await Promise.allSettled(Le.map(async U=>xa(await t.getFloorDevices(U),U,a.scope)));Be===ue&&(q=Le.filter((U,z)=>R[z]?.status==="rejected"),J=R.flatMap(U=>U.status==="fulfilled"?U.value:[]),ne(Ve),!Ve&&c==="timeseries"&&Qe())}await G(!0);let Y=g==="shared"||g==="grouped"?g:"grouped",ce=v==="15m"||v==="1h"||v==="1d"?v:"1h",Xe=!1,ae="";function De(){return f==="custom"&&!d?"30d":f==="custom"?"7d":f}async function we(){const Ve=++D,Be=pe,Le=re,R=c==="timeseries"?"energy":c,U=De();if(!Be){Ze=null,Z=null,Ue=[],W="";const z=new Set(B),ke=b?x.floors.filter(P=>z.has(P.id)).map(P=>{const Se=x.buildings.find(O=>O.id===P.buildingId),Oe=x.projects.find(O=>O.id===Se.projectId);return{id:P.id,label:[Oe.name,Se.name,P.name].join(" / "),key:la({level:"floor",projectId:Oe.id,buildingId:Se.id,floorId:P.id})}}):x.projects.map(P=>({id:P.id,label:P.name,key:la({level:"project",projectId:P.id})}));if(C=ke.length>0&&c!=="timeseries",Qe(),!C)return;const w=await Promise.all(ke.map(async P=>{try{const Se=await t.getAnalysisReport(R,U,P.id);if(Se.scopeId!==P.id||Se.category!==R||Se.range!==U)throw Error("返回的报表范围不符");const Oe=Se.kpis[0];return{...P,value:Oe?[Oe.label,Oe.value,Oe.unit].filter(Boolean).join(" "):"暂无指标"}}catch(Se){return{...P,value:fa(Se).status==="forbidden"?"无权查看报表":"报表读取失败"}}}));if(Ve!==D)return;Ue=w,C=!1,Qe();return}C=!0,W="",Qe();try{const z=await t.getAnalysisReport(R,U,Be);if(Ve!==D)return;if(z?.scopeId!==Be||z.category!==R||z.range!==U)throw new Error("报表范围、分类或期间与当前选择不一致，请重新加载。");Ze=z,Z={scopeId:Be,scopeLabel:Le,category:R,range:U},C=!1,Qe()}catch(z){if(Ve!==D)return;Ze=null,Z=null,C=!1,W=z instanceof Error?z.message:String(z),Qe()}}function Qe(){if(fe&&de.deferWhileComposing(Qe))return;if(!x.projects.length){Ca(e,"analysis",{scrollContext:[c,la(ee)],body:`
          <div class="pacom-workspace-tools">
            ${de.render({placement:"content",tree:x,session:a,scope:ee,isOpen:fe})}
          </div>

          <div class="pacom-content-page">
            <div class="pacom-card">
              <div class="pacom-empty-state">
                <strong>当前无可分析空间</strong>
                <span>您的账号暂未分配可查看的项目或楼层范围，请联系管理员授权。</span>
              </div>
            </div>
          </div>
      `});return}const Ve=c==="timeseries",Be=c==="timeseries"?"energy":c,Le=De(),R=!!(!C&&!W&&Ze&&Z&&Z.scopeId===pe&&Z.category===Be&&Z.range===Le),U=Po.find(u=>u.id===Be)??Po[0],z=R?Ze:null,ke=ee.level==="floor"?ee.floorId:null,w=ke?x.floors.find(u=>u.id===ke):x.floors.find(u=>B.includes(u.id)&&!!u.plan?.imageUrl),P=z?z.zoneBreakdown.filter(u=>u.status==="warning"):[],Se=Pr[Be],Oe=z?Math.max(...z.zoneBreakdown.map(u=>u.value),1):1,O=We.filter(u=>K.has(u.id));at=Nr(O.map(u=>u.id),at);for(const u of We)u.colorIdx=at.get(u.id)??Ps(u.id);const xe=Ve?!q.length&&!d&&!C&&O.length>0:R;Ca(e,"analysis",{scrollContext:[c,la(ee)],body:`
          <div class="pacom-workspace-tools">
            ${de.render({placement:"content",tree:x,session:a,scope:ee,isOpen:fe})}
            <div class="pacom-workspace-actions">
              <select class="pacom-select" name="analysisRange" data-range-select aria-label="选择时间范围" style="height:32px; width:108px;">
                <option value="today" ${f==="today"?"selected":""}>今日</option>
                <option value="7d" ${f==="7d"?"selected":""}>近 7 天</option>
                <option value="30d" ${f==="30d"?"selected":""}>近 30 天</option>
                ${d?"":`<option value="custom" ${f==="custom"?"selected":""}>自定义范围</option>`}
              </select>
              <button class="pacom-btn" data-export-csv="1" ${xe?"":"disabled"}>导出 CSV</button>
              ${!Ve&&pe?`<button class="pacom-btn ${se?"pacom-btn--primary":""}" data-toggle-canvas="1">${se?"关闭对照":"空间对照"}</button>`:""}
            </div>
          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="分析维度">
            ${Po.map(u=>`<button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${c===u.id}" data-cat="${u.id}">${u.label}</button>`).join("")}
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${c==="timeseries"}" data-cat="timeseries">多点时序</button>
          </nav>
          ${f==="custom"?`
              <div class="pacom-header-toolbar" style="justify-content:flex-end;">
                <div style="display:inline-flex; align-items:center; gap:8px; font-size:12px;">
                  <span class="pacom-row-sub">自定义统计区间（最长支持 371 天）：</span>
                  <input class="pacom-input" name="customStart" type="date" style="width:136px; height:28px;" value="${n($)}" data-custom-start />
                  <span class="pacom-row-sub">至</span>
                  <input class="pacom-input" name="customEnd" type="date" style="width:136px; height:28px;" value="${n(h)}" data-custom-end />
                </div>
              </div>`:""}


        ${!pe&&!Ve?`<section class="pacom-settings-card pacom-project-directory" aria-label="${b?"分楼层分析":"分项目分析"}"><h3 class="pacom-section-title">${b?"授权楼层":"项目"} · ${U?.label??Be}</h3>
                ${C?'<p role="status">正在读取各范围的报表…</p>':Ue.map(u=>`<button type="button" class="pacom-project-directory-row" data-global-space-pick="${n(u.key)}">
                <strong>${n(u.label)}</strong><span>${n(u.value)} ${Ce("chevron-right",16)}</span></button>`).join("")||"<p>暂无可分析的楼层</p>"}
              </section>`:Ve?d?`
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
                    <span class="pacom-row-sub">已选 ${O.length} 个测点</span>
                  </div>
                  <div style="display:flex; flex-direction:column; gap:4px;">
                    <span class="pacom-row-sub">常用收藏视图</span>
                    ${$e.map(u=>`<button type="button" class="pacom-btn" style="height:28px; justify-content:flex-start; font-size:12px;" data-load-fav="${n(u.id)}">${Ce("star",14)}<span style="overflow:hidden;text-overflow:ellipsis;">${n(u.name)}</span></button>`).join("")}
                    <button type="button" class="pacom-btn pacom-btn--ghost" style="height:26px; font-size:12px;" data-save-fav="1">+ 保存当前为收藏</button>
                  </div>
                </div>
                <div class="pacom-list">
                  ${J.map(u=>{const _=ve.get(u.id)??[],X=me.has(u.id),ie=_.filter(nt=>K.has(nt.id)).length;return`
                        <div style="display:flex; flex-direction:column; gap:2px;">
                          <button type="button" class="pacom-row" data-ts-expand="${n(u.id)}" style="cursor:pointer; justify-content:space-between;" title="${n(u.name)}">
                            <div style="display:flex; align-items:center; gap:6px; min-width:0; flex:1;">
                              <span style="display:inline-flex; transition:transform 140ms ease; transform:rotate(${X?"0deg":"-90deg"}); opacity:0.65;">${Br}</span>
                              <div style="min-width:0; flex:1; text-align:left;">
                                <div class="pacom-row-title" style="font-size:13px;">${n(u.name)}</div>
                                <div class="pacom-row-sub">${_.length} 个测点 ｜ ${u.connectivity==="online"?"在线":"离线"}</div>
                              </div>
                            </div>
                            ${ie>0?`<span class="pacom-badge pacom-badge--accent">${ie}</span>`:""}
                          </button>
                          ${X?`<div style="display:flex; flex-direction:column; gap:2px; padding-left:20px; padding-bottom:4px;">
                                  ${_.map(nt=>{const it=K.has(nt.id);return`
                                        <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding:5px 8px; border-radius:var(--pacom-control-radius); cursor:pointer; font-size:12px; background:${it?"var(--pacom-surface-recessed)":"transparent"};">
                                          <span style="display:inline-flex; align-items:center; gap:6px;">
                                            <input type="checkbox" name="tsPoint-${n(nt.id)}" data-ts-point="${n(nt.id)}" ${it?"checked":""} />
                                            ${Bs(nt.colorIdx)}
                                            <span style="color:var(--pacom-text-primary);">${n(nt.label)}</span>
                                          </span>
                                          <span class="pacom-row-sub">${n(nt.unit)}</span>
                                        </label>`}).join("")}
                                </div>`:""}
                        </div>`}).join("")}
                </div>
              </aside>
              <div class="pacom-subnav-main">
                ${ae?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${n(ae)}</span></div>`:""}
                <div class="pacom-section-head">
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    <h2 class="pacom-section-title">多测点实时遥测对比（Time Series）</h2>
                    <span class="pacom-row-sub" style="display:inline-flex; align-items:center; gap:6px;">${Ce("clock",12)} 排程(S) ｜ ${Ce("triangle-alert",12)} 告警(!) ｜ 虚线为断流/上周同期</span>
                  </div>
                  <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                    <label style="display:inline-flex; align-items:center; gap:6px; font-size:12px; color:var(--pacom-text-secondary); cursor:pointer;">
                      <span>对比上周同期</span>
                      <button type="button" class="pacom-switch" role="switch" aria-checked="${Xe}" data-ts-compare="1" aria-label="叠加对比上周同期曲线">
                        <span class="pacom-switch-thumb"></span>
                      </button>
                    </label>
                    <select class="pacom-select" name="tsInterval" data-ts-interval aria-label="采样粒度" style="height:28px; font-size:12px;">
                      <option value="15m" ${ce==="15m"?"selected":""}>15 分钟</option>
                      <option value="1h" ${ce==="1h"?"selected":""}>1 小时</option>
                      <option value="1d" ${ce==="1d"?"selected":""}>1 天</option>
                    </select>
                    <div class="pacom-tabs">
                      <button class="pacom-tab" aria-selected="${Y==="grouped"}" data-ts-mode="grouped">按单位分组</button>
                      <button class="pacom-tab" aria-selected="${Y==="shared"}" data-ts-mode="shared">单图叠合</button>
                    </div>
                    <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-ts-share="1">复制分享链接</button>
                  </div>
                </div>
                ${Zr(O,Y,Xe)}
              </div>
            </div>`:W?`
              <div class="pacom-content-page">
                <div class="pacom-alert-banner">分析报表加载失败：${n(W)}</div>
              </div>`:z?`
            <div class="pacom-content-page">
              <div class="pacom-kpi-strip" role="region" aria-label="核心统计指标">
                ${z.kpis.map(u=>{const _=Ur(u.value,u.unit);return`
                      <div class="pacom-kpi-cell" title="${n(_.title)}">
                        <span class="pacom-kpi-label">${n(u.label)}</span>
                        <div class="pacom-kpi-value">
                          <span>${n(_.value)}</span>
                          ${_.unit?`<span class="pacom-kpi-unit">${n(_.unit)}</span>`:""}
                        </div>
                        <span class="pacom-kpi-delta">${n(u.delta??"")}</span>
                      </div>`}).join("")}
              </div>

              <section class="pacom-section">
                <div class="pacom-section-head">
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    <h2 class="pacom-section-title">${n(U?.label??"趋势")}趋势（${n(z.unit)}）</h2>
                    ${d?"":'<span class="pacom-badge pacom-badge--online">数据完整度 99.4%</span>'}
                    <span class="pacom-row-sub">口径：${n(re)} ｜ 更新于 ${n(z.updatedAt.slice(5,16).replace("T"," "))}</span>
                  </div>
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    ${d?"":`<label style="display:inline-flex; align-items:center; gap:6px; font-size:12px; color:var(--pacom-text-secondary); cursor:pointer;">
                      <span>叠加事件标记</span>
                      <button type="button" class="pacom-switch" role="switch" aria-checked="${oe}" data-toggle-events="1" aria-label="叠加告警与指令事件标记">
                        <span class="pacom-switch-thumb"></span>
                      </button>
                    </label>`}
                    <div class="pacom-tabs">
                      <button class="pacom-tab" aria-selected="${le==="chart"}" data-chart-mode="chart">趋势图</button>
                      <button class="pacom-tab" aria-selected="${le==="table"}" data-chart-mode="table">明细原表</button>
                    </div>
                  </div>
                </div>

                <div class="pacom-card" style="gap:10px;">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap;">
                    <span class="pacom-row-sub">
                      ${P.length>0?`关注：${P.map(u=>n(u.zoneName)).join("、")} 指标偏高，建议前往场景优化启停时段。`:d?"":`${n(U?.desc??"空间运行洞察")} ｜ ${n(Se.summary)}`}
                    </span>
                    <button class="pacom-btn pacom-btn--ghost" style="height:26px; padding:0 8px; font-size:12px;" data-go-strategy="1">去场景优化 →</button>
                  </div>
                  ${le==="chart"?z.series.length?Vr(z,oe&&!d):"<p>当前期间暂无趋势记录</p>":`
                      <div class="pacom-table-wrap">
                        <table class="pacom-table">
                          <thead>
                            <tr>
                              <th>统计时段</th>
                              <th>实测值（${n(z.unit)}）</th>
                              <th>基线参考</th>
                              <th>状态</th>
                            </tr>
                          </thead>
                          <tbody>
                            ${z.series.map(u=>{const _=typeof u.baseline=="number"&&u.value>u.baseline*1.08;return`
                                  <tr>
                                    <td><strong>${n(u.label)}</strong></td>
                                    <td>${u.value.toLocaleString("en-US")}</td>
                                    <td>${u.baseline!==void 0?u.baseline.toLocaleString("en-US"):"-"}</td>
                                    <td><span class="pacom-badge ${u.baseline===void 0?"pacom-badge--neutral":_?"pacom-badge--warning":"pacom-badge--online"}">${u.baseline===void 0?"无基线":_?"超基线":"正常"}</span></td>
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
                    <span class="pacom-row-sub">${z.zoneBreakdown.length} 个功能区</span>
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
                          ${z.zoneBreakdown.map(u=>{const _=Math.max(0,Math.round(u.value/Oe*100));return`
                                <tr>
                                  <td style="font-weight:500;">${n(u.zoneName.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</td>
                                  <td style="width:140px;">
                                    <div style="height:6px; border-radius:999px; background:var(--pacom-surface-recessed); overflow:hidden;">
                                      <div style="width:${_}%; height:100%; border-radius:999px; background:${u.status==="warning"?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"};"></div>
                                    </div>
                                  </td>
                                  <td><strong>${u.value.toLocaleString("en-US")}</strong> <span class="pacom-row-sub">${n(u.unit)}</span></td>
                                  <td>
                                    <span class="pacom-badge ${u.status==="warning"?"pacom-badge--warning":"pacom-badge--online"}">
                                      ${u.status==="warning"?"偏高关注":"正常"}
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
                    <h2 class="pacom-section-title">${se?`${n(w?.name??"当前范围")} 空间对照预览`:d?"报表范围":Be==="energy"&&be==="load"?"峰谷负荷分布（Load Profile）":Se.title}</h2>
                    ${!d&&!se&&Be==="energy"?`
                        <div class="pacom-tabs">
                          <button class="pacom-tab" aria-selected="${be==="breakdown"}" data-energy-right="breakdown">分项构成</button>
                          <button class="pacom-tab" aria-selected="${be==="load"}" data-energy-right="load">峰谷负荷</button>
                        </div>`:`<span class="pacom-row-sub">${se?"与首页状态独立":d?"":"当前周期结构占比"}</span>`}
                  </div>
                  <div class="pacom-card" style="flex:1; justify-content:center; gap:14px;">
                    ${se?w?.plan?.imageUrl?`<img class="pacom-plan-img" src="${n(w.plan.imageUrl)}" alt="${n(w.name)} 平面图预览" style="max-height:240px; margin:0 auto;" />`:'<div class="pacom-empty-state"><strong>当前范围暂无平面图</strong><span>该楼层尚未上传平面图或当前选择为汇总范围。</span></div>':d?`<strong>${n(re)}</strong><span class="pacom-row-sub">已返回 ${z.series.length} 个统计时段、${z.zoneBreakdown.length} 个功能区。分项节能与舒适带数据尚未接入。</span>`:`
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
                        ${(Be==="energy"&&be==="load"?Or:Se.items).map(u=>`
                            <div style="display:flex; flex-direction:column; gap:6px;">
                              <div style="display:flex; justify-content:space-between; align-items:center; font-size:13px;">
                                <span style="font-weight:500; color:var(--pacom-text-primary);">${u.name}</span>
                                <span class="pacom-row-sub">${u.detail} ｜ <strong style="color:var(--pacom-text-primary);">${u.pct}%</strong></span>
                              </div>
                              <div style="height:7px; border-radius:999px; background:var(--pacom-surface-recessed); overflow:hidden;">
                                <div style="width:${Math.min(100,u.pct)}%; height:100%; border-radius:999px; background:${u.color};"></div>
                              </div>
                            </div>`).join("")}`}
                  </div>
                </section>
              </div>
            </div>`:`
                <div class="pacom-content-page">
                  <div class="pacom-card">
                    <div class="pacom-empty-state">
                      <strong>正在加载 ${n(re)} 的分析报表…</strong>
                      <span>数据加载完成前已暂停图表与导出操作，避免跨范围错配。</span>
                    </div>
                  </div>
                </div>`}
    `}),de.bind(e,{onToggle:()=>{fe=!fe,Qe(),fe&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{fe=!1},onPick:u=>{const _=y(u);ee=_.scope,pe=_.scopeId,re=_.scopeLabel,B=_.floorIds,fe=!1,Z=null,G(!1),we()}}),e.querySelector("[data-retry-points]")?.addEventListener("click",()=>{G(!1)}),e.querySelectorAll("[data-cat]").forEach(u=>{u.addEventListener("click",()=>{c=u.dataset.cat??"energy",ae="",c==="timeseries"?Qe():we()})}),e.querySelector("[data-range-select]")?.addEventListener("change",u=>{f=u.currentTarget.value??"7d",we()}),e.querySelector("[data-custom-start]")?.addEventListener("change",u=>{$=u.currentTarget.value}),e.querySelector("[data-custom-end]")?.addEventListener("change",u=>{h=u.currentTarget.value}),e.querySelectorAll("[data-chart-mode]").forEach(u=>{u.addEventListener("click",()=>{le=u.dataset.chartMode??"chart",Qe()})}),e.querySelector("[data-toggle-events]")?.addEventListener("click",()=>{oe=!oe,Qe()}),e.querySelectorAll("[data-energy-right]").forEach(u=>{u.addEventListener("click",()=>{be=u.dataset.energyRight??"breakdown",Qe()})}),e.querySelector("[data-export-csv]")?.addEventListener("click",()=>{Ve?xe&&Kr(O):R&&z&&Gr(z)}),e.querySelector("[data-toggle-canvas]")?.addEventListener("click",()=>{se=!se,Qe()}),e.querySelector("[data-go-strategy]")?.addEventListener("click",()=>{window.location.hash="#scenes"}),e.querySelectorAll("[data-ts-expand]").forEach(u=>{u.addEventListener("click",()=>{const _=u.dataset.tsExpand;_&&(me.has(_)?me.delete(_):me.add(_),Qe())})}),e.querySelectorAll("[data-ts-point]").forEach(u=>{u.addEventListener("change",()=>{const _=u.dataset.tsPoint;_&&(u.checked?K.add(_):K.delete(_),ae="",Qe())})}),e.querySelectorAll("[data-ts-mode]").forEach(u=>{u.addEventListener("click",()=>{Y=u.dataset.tsMode??"grouped",Qe()})}),e.querySelector("[data-ts-interval]")?.addEventListener("change",u=>{ce=u.currentTarget.value??"1h",Qe()}),e.querySelector("[data-ts-compare]")?.addEventListener("click",()=>{Xe=!Xe,Qe()}),e.querySelector("[data-ts-share]")?.addEventListener("click",()=>{const _=`#analysis?tab=timeseries&points=${encodeURIComponent(Array.from(K).join(","))}&mode=${Y}&interval=${ce}`,X=`${window.location.origin}${window.location.pathname}${_}`;navigator.clipboard?.writeText&&navigator.clipboard.writeText(X).catch(()=>{}),window.history.replaceState(null,"",_),ae=`已复制分享链接（含 ${K.size} 个测点、${Y==="grouped"?"按单位分组":"单图叠合"}、${ce} 粒度）。`,Qe()}),e.querySelectorAll("[data-load-fav]").forEach(u=>{u.addEventListener("click",()=>{const _=$e.find(X=>X.id===u.dataset.loadFav);_&&(K.clear(),_.pointIds.forEach(X=>{K.add(X);const ie=X.split(":")[0];ie&&me.add(ie)}),Y=_.mode,ce=_.interval,ae=`已加载收藏视图「${_.name}」。`,Qe())})}),e.querySelector("[data-save-fav]")?.addEventListener("click",()=>{if(K.size===0)return;const u=`自定义对比 #${$e.length+1}（${K.size} 测点）`;$e.push({id:`fav-${Date.now()}`,name:u,pointIds:Array.from(K),mode:Y,interval:ce}),ae=`已保存当前时序配置为「${u}」。`,Qe()})}await we()}function Os(e,t,a,o,s=!0,r=!0){return`<div><span class="reg-label" id="reg-image-label">${e==="project"?"项目图片":"楼宇图片"}</span><div class="reg-drop${a?" reg-has-image":""}" role="group" aria-labelledby="reg-image-label" data-reg-drop>
          <div data-object-preview><img alt="${e==="project"?"项目封面预览":"楼宇外观预览"}" ${a?`src="${n(a)}"`:"hidden"}></div>
          <div class="reg-drop-copy"><span data-image-caption>${n(o||"支持 JPG、PNG、WebP")}</span><span role="status" data-image-status></span></div>
          <label class="pacom-btn reg-upload">${Ce("upload",16)}<span data-upload-caption>${a?"更换图片":"上传图片"}</span>
          <input type="file" name="${t}" class="dep-file-input" accept="image/jpeg,image/png,image/webp" data-object-image="${e}" ${s?"":"disabled"} aria-label="${a?"更换图片":"上传图片"}"></label>
          <button type="button" class="reg-text-action" data-remove-photo ${r&&a?"":"hidden"}>${e==="project"?"移除图片":"撤销选图"}</button></div></div>`}function $l(e,t,a){const o=e.querySelector("[data-object-image]"),s=e.querySelector("[data-reg-drop]"),r=e.querySelector("[data-image-status]");o.oncancel=()=>o.focus({preventScroll:!0}),o.onchange=()=>{const g=o.files?.[0];o.value="",o.focus({preventScroll:!0}),a(g)},s.onclick=g=>{!t()&&!g.target.closest("label,button,input")&&o.click()};let i=0;const m=()=>{i=0,s.classList.remove("reg-drag-over"),r.textContent=""};s.ondragenter=g=>{!g.dataTransfer?.types.includes("Files")||t()||(g.preventDefault(),++i,s.classList.add("reg-drag-over"),r.textContent="松开即可添加图片")},s.ondragover=g=>{g.dataTransfer?.types.includes("Files")&&(g.preventDefault(),g.dataTransfer.dropEffect=t()?"none":"copy")},s.ondragleave=()=>{--i<=0&&m()},s.ondrop=g=>{g.preventDefault(),m(),t()||a(g.dataTransfer?.files[0])}}function wl(e,t){const a=e.querySelector(".dep-modal-body");function o(){e.classList.toggle("reg-hidden-above",a.scrollTop>1),e.classList.toggle("reg-hidden-below",a.scrollHeight-a.clientHeight-a.scrollTop>1)}const s=new ResizeObserver(o);s.observe(a),s.observe(e.querySelector(".reg-fields")),a.addEventListener("scroll",o,{passive:!0,signal:t}),o(),t.addEventListener("abort",()=>s.disconnect(),{once:!0})}const Sl={GCJ02:"GCJ-02",WGS84:"WGS 84",CGCS2000:"CGCS2000"};function Yn(e){return!!e&&Object.hasOwn(Sl,e)}function $o(e){return Yn(e)?Sl[e]:e?"待核对":"未记录"}function xo(e){return!!e&&Number.isFinite(e.lng)&&Math.abs(e.lng)<=180&&Number.isFinite(e.lat)&&Math.abs(e.lat)<=90}function ji(e){return xo(e)?`经度 ${e.lng.toFixed(6)}°，纬度 ${e.lat.toFixed(6)}°`:null}function ps(e,t){return!e||!t?!e&&!t:e.lng===t.lng&&e.lat===t.lat&&e.crs===t.crs}function Ko(e){return{lng:String(e?.lng??""),lat:String(e?.lat??""),crs:e?.crs??"",confirmed:!1,open:!1}}function Ns(e,t){if(e.badInput)return{changed:!0,valid:!1,point:null};if(e.lng===String(t?.lng??"")&&e.lat===String(t?.lat??"")&&e.crs===(t?.crs??""))return{changed:!1,valid:!0,point:t??null};if(!e.lng.trim()&&!e.lat.trim())return{changed:!!t,valid:!0,point:null};if(!e.lng.trim()||!e.lat.trim()||!Yn(e.crs))return{changed:!0,valid:!1,point:null};const a={lng:Number(e.lng),lat:Number(e.lat),crs:e.crs};return{changed:!ps(a,t),valid:xo(a),point:a}}function Xr(){return`<div class="reg-address-control"><input id="reg-address" class="pacom-input" name="pAddr" type="text" role="combobox" aria-autocomplete="list"
    aria-controls="reg-places" aria-expanded="false" autocomplete="off" placeholder="区县、街道门牌或地点名称">
    <button type="button" class="reg-map-toggle" data-map-toggle aria-label="地图选点" title="地图选点" aria-expanded="false" aria-controls="reg-map">${Ce("map-pin",16)}</button>
    <div id="reg-places" class="reg-places" role="listbox" aria-label="地点候选" hidden></div></div>
    <p class="reg-hint" data-search-status role="status" hidden></p>
    <section id="reg-map" class="reg-map" aria-label="核对项目位置" hidden>
      <div class="reg-map-view" tabindex="0" role="group" aria-label="地图选点，方向键移动，回车选择中心位置" data-map-canvas>
        <img data-map-image alt="" draggable="false" hidden><span class="reg-map-pin" hidden>${Ce("map-pin",20)}</span>
        <div class="reg-map-zoom"><button type="button" aria-label="放大地图" data-map-zoom="1">${Ce("plus",14)}</button><button type="button" aria-label="缩小地图" data-map-zoom="-1">${Ce("minus",14)}</button></div>
        <span class="reg-map-attribution" data-map-attribution hidden></span></div>
      <div class="reg-map-actions"><span role="status" data-map-status></span><button type="button" data-map-use-address hidden>填入详细地址</button>
        <button type="button" data-map-confirm>确认落点</button><button type="button" data-map-cancel>取消选点</button></div></section>
    <div class="reg-position" hidden><span data-position-text></span><button type="button" data-map-address-only>仅保留地址</button></div>`}const Sn=e=>Math.log(Math.tan(Math.PI/4+e*Math.PI/360)),Jr=e=>(2*Math.atan(Math.exp(e))-Math.PI/2)*180/Math.PI;function lo(e,t){const a=e.bounds;return{lng:a.west+t.x*(a.east-a.west),lat:Jr(Sn(a.north)+t.y*(Sn(a.south)-Sn(a.north))),crs:e.crs}}function vo(e,t){const a=e.bounds;return{x:(t.lng-a.west)/(a.east-a.west),y:(Sn(t.lat)-Sn(a.north))/(Sn(a.south)-Sn(a.north))}}function Ba(e,t){if(!e||!wo(t)||t.crs!==e.crs)return!1;const{west:a,east:o,south:s,north:r}=e.bounds;return t.lng>=a&&t.lng<=o&&t.lat>=s&&t.lat<=r}function wo(e){return!!e&&Number.isFinite(e.lng)&&Math.abs(e.lng)<=180&&Number.isFinite(e.lat)&&Math.abs(e.lat)<85.1&&Yn(e.crs)}function Xs(e){const t=e.bounds;if(!wo({lng:t.west,lat:t.north,crs:e.crs})||!wo({lng:t.east,lat:t.south,crs:e.crs})||t.west>=t.east||t.south>=t.north)throw Error("底图范围无效");const a=new URL(e.imageUrl,document.baseURI);if(a.origin!==location.origin||!/^https?:$/.test(a.protocol))throw Error("底图地址无效");return a.href}function Js(e,t){const a=document.createElement("a");a.textContent=t.attribution,/^https:\/\//.test(t.attributionUrl)&&(a.href=t.attributionUrl,a.target="_blank",a.rel="noopener noreferrer"),e.replaceChildren(...t.extentLabel?[t.extentLabel+" · "]:[],a),e.hidden=!1}function Qr(e,t,a){const o=t.location,s=e.querySelector("img"),r=e.querySelector("figure"),i=e.querySelector("[role=status]"),m=r.querySelector(".reg-map-pin");let g;const v=async()=>{if(g?.abort(),!e.open||!r.hidden||!o?.confirmed)return;const c=g=new AbortController;i.textContent="正在读取地图…";try{const f=await a.frame({city:t.city,province:t.province,center:o},c.signal);if(c.signal.aborted)return;const $=Xs(f);if(!Ba(f,o)){i.textContent=o.crs!==f.crs?"此底图与已保存位置的坐标系不同，暂时无法显示落点。":"已保存的位置超出此底图覆盖范围。";return}if(s.src=$,await s.decode(),c.signal.aborted)return;const h=vo(f,o);m.style.left=h.x*100+"%",m.style.top=h.y*100+"%",Js(r.querySelector("figcaption"),f),r.hidden=!1,i.textContent=""}catch{c.signal.aborted||(i.textContent="地图暂时无法加载，重新展开可重试。")}};return e.addEventListener("toggle",v),()=>{g?.abort(),e.removeEventListener("toggle",v)}}function ec(e,t,a,o,s,r,i,m){const g=ae=>e.querySelector(ae),v=g("[name=pAddr]"),c=g("#reg-places"),f=g("#reg-map"),$=g("[data-map-canvas]"),h=g("[data-map-image]"),E=g(".reg-map-pin"),x=g("[data-map-attribution]"),b=g("[data-map-toggle]"),d=g("[data-map-status]"),y=g("[data-search-status]");let V=!1;const ee=()=>m?m.preview():t.location;let de,fe=!1,pe=[],re=-1,B,le,oe,be,se={x:.5,y:.5},Ue=1,Ze=0,Z=0,D=1,ue=1;const q=(ae,De,we)=>Math.max(De,Math.min(we,ae)),C=ae=>{y.textContent=ae,y.hidden=!ae};function W(){clearTimeout(B),le?.abort(),pe=[],re=-1,c.hidden=!0,v.setAttribute("aria-expanded","false"),v.removeAttribute("aria-activedescendant"),C("")}function J(){if(!fe||!de||!t.open||!$.clientWidth||!h.naturalWidth)return;const ae=$.clientWidth,De=$.clientHeight,we=Math.max(ae/h.naturalWidth,De/h.naturalHeight)*Ue;D=h.naturalWidth*we,ue=h.naturalHeight*we,Ze=q(ae/2-se.x*D,ae-D,0),Z=q(De/2-se.y*ue,De-ue,0),se={x:(ae/2-Ze)/D,y:(De/2-Z)/ue},Object.assign(h.style,{width:D+"px",height:ue+"px",left:Ze+"px",top:Z+"px"});const Qe=t.pending??ee();if(E.hidden=!Ba(de,Qe),Qe&&!E.hidden){const Ve=vo(de,Qe);E.style.left=Ze+Ve.x*D+"px",E.style.top=Z+Ve.y*ue+"px"}}function ve(){f.hidden=!t.open,b.setAttribute("aria-expanded",String(t.open)),g("[data-map-confirm]").disabled=!fe||!Ba(de,t.pending),g("[data-map-use-address]").hidden=!t.nearby||!Ba(de,t.pending),t.open&&fe&&t.pending&&!Ba(de,t.pending)&&(d.textContent="落点未在当前底图内，请重新选点或仅保留地址。"),r()}async function We(ae){oe?.abort(),be?.abort();const De=oe=new AbortController;de=void 0,fe=!1,h.hidden=!0,E.hidden=!0,x.hidden=!0,d.textContent="正在读取底图…",ve();try{if(!a)throw Error();const we=await a.frame({...o(),center:ae,zoom:t.zoom},De.signal);if(De.signal.aborted||i.aborted)return;const Qe=Xs(we);if(de=we,Ue=1,se=ae?.crs===we.crs?vo(we,ae):{x:.5,y:.5},h.src=Qe,await h.decode(),De.signal.aborted||i.aborted)return;fe=!0,h.hidden=!1,Js(x,we);const Ve=ee();d.textContent=t.nearby||(t.pending?"请核对落点":Ve&&Ve.crs!==we.crs?`当前坐标为 ${$o(Ve.crs)}，此底图为 ${$o(we.crs)}。可重新选点。`:"点击地图选择位置"),J(),ve()}catch{if(De.signal.aborted||i.aborted)return;d.textContent="此范围的底图暂不可用，可保留手填地址。",ve()}}function at(ae){t.beforeMap??={fields:s.snapshot(),needsReview:t.needsReview},W(),t.open=!0,ve(),We(ae??t.pending??ee())}function K(ae){oe?.abort(),be?.abort(),t.open=!1,ae&&t.beforeMap&&(s.restore(t.beforeMap.fields),t.needsReview=t.beforeMap.needsReview),t.pending=void 0,t.nearby=void 0,t.beforeMap=void 0,ve(),b.focus({preventScroll:!0})}async function me(ae,De){t.pending=ae,t.source=De,t.nearby=void 0,d.textContent="落点待确认",J(),ve(),be?.abort();const we=be=new AbortController;try{const Qe=await a?.reverse(ae,we.signal);if(we.signal.aborted||i.aborted)return;t.nearby=Qe?.address??Qe?.label,fe&&Ba(de,t.pending)&&(d.textContent=t.nearby?"附近："+t.nearby:"落点待确认"),ve()}catch{!we.signal.aborted&&!i.aborted&&(d.textContent=fe&&Ba(de,t.pending)?"附近地址暂不可用，可确认当前落点。":"附近地址暂不可用，可保留手填地址。")}}function $e(ae){const De=pe[ae];De&&(W(),wo(De.point)&&(t.beforeMap??={fields:s.snapshot(),needsReview:t.needsReview}),s.apply(De),t.needsReview=!!t.location,t.nearby=void 0,t.pending=void 0,wo(De.point)?(at(De.point),me(De.point,"search"),$.focus({preventScroll:!0})):(m?.invalidate(),t.open&&K(!1),ve(),v.focus()))}function ne(){t.beforeMap=void 0,m?.invalidate(),W(),t.needsReview=!!t.location,t.pending=void 0,t.nearby=void 0,be?.abort(),t.open&&(oe?.abort(),t.open=!1),ve()}v.addEventListener("compositionstart",()=>{V=!0,W()}),v.addEventListener("compositionend",()=>{V=!1,G()}),v.addEventListener("input",G);function G(){ne();const ae=v.value.trim();if(V||ae.length<2||!a)return;const De=le=new AbortController;B=setTimeout(async()=>{try{const we=await a.search(ae,o(),De.signal);if(De.signal.aborted||i.aborted)return;pe=we.slice(0,8),c.replaceChildren(),re=-1,pe.forEach((Qe,Ve)=>{const Be=document.createElement("div");Be.id="reg-place-"+Ve,Be.dataset.place=String(Ve),Be.setAttribute("role","option"),Be.setAttribute("aria-selected","false"),Be.textContent=Qe.label,c.append(Be)}),c.hidden=!pe.length,v.setAttribute("aria-expanded",String(!!pe.length)),C(pe.length?"":"未找到候选，可保留手填地址。")}catch{!De.signal.aborted&&!i.aborted&&C("地址检索暂不可用，可保留手填地址。")}},250)}c.addEventListener("pointerdown",ae=>ae.preventDefault()),c.addEventListener("click",ae=>{const De=ae.target.closest("[data-place]");De&&$e(Number(De.dataset.place))}),v.addEventListener("blur",()=>W()),v.addEventListener("keydown",ae=>{if(V||ae.isComposing||ae.keyCode===229||!pe.length)return;if(ae.key==="Enter"&&re>=0){ae.preventDefault(),$e(re);return}if(!["ArrowDown","ArrowUp"].includes(ae.key))return;ae.preventDefault(),re=q(re+(ae.key==="ArrowDown"?1:-1),0,pe.length-1),Array.from(c.children).forEach((we,Qe)=>we.setAttribute("aria-selected",String(Qe===re)));const De=c.children[re];v.setAttribute("aria-activedescendant",De.id),De.scrollIntoView({block:"nearest"})}),b.onclick=()=>{t.open?K(!0):(at(),$.focus({preventScroll:!0}))},g("[data-map-confirm]").onclick=()=>{if(!fe||!t.pending||!Ba(de,t.pending))return;const ae=t.pending,De=t.location;(!De?.confirmed||!ps(De,ae))&&(t.location={...ae,confirmed:!0,source:t.source,confirmedAt:new Date().toISOString()}),m?.reset(),t.needsReview=!1,K(!1)},g("[data-map-cancel]").onclick=()=>K(!0),g("[data-map-address-only]").onclick=()=>{t.location=void 0,m?.reset(),t.needsReview=!1,K(!1),v.focus()},g("[data-map-use-address]").onclick=()=>{t.nearby&&(v.value=t.nearby,r())};function Y(ae){!de||!fe||(de.extentLabel?(Ue=q(Ue*2**ae,1,8),J()):(t.zoom=q(t.zoom+ae,3,18),We(lo(de,se))))}e.querySelectorAll("[data-map-zoom]").forEach(ae=>ae.onclick=()=>Y(Number(ae.dataset.mapZoom)));let ce;$.addEventListener("pointerdown",ae=>{!fe||ae.button!==0||ae.target.closest("button,a")||($.setPointerCapture(ae.pointerId),ce={id:ae.pointerId,x:ae.clientX,y:ae.clientY,start:{...se},moved:!1})}),$.addEventListener("pointermove",ae=>{if(!ce||ae.pointerId!==ce.id)return;const De=ae.clientX-ce.x,we=ae.clientY-ce.y;Math.abs(De)+Math.abs(we)>4&&(ce.moved=!0),ce.moved&&(se={x:ce.start.x-De/D,y:ce.start.y-we/ue},J())}),$.addEventListener("pointercancel",()=>{ce=void 0}),$.addEventListener("pointerup",ae=>{if(!ce||ae.pointerId!==ce.id||!de||!fe)return;const De=ce;if(ce=void 0,De.moved){if(!de.extentLabel){const Qe={x:De.start.x-(ae.clientX-De.x)/D,y:De.start.y-(ae.clientY-De.y)/ue};We(lo(de,Qe))}return}const we=$.getBoundingClientRect();me(lo(de,{x:q((ae.clientX-we.left-Ze)/D,0,1),y:q((ae.clientY-we.top-Z)/ue,0,1)}),"map")}),$.addEventListener("keydown",ae=>{if(ae.target!==$||!de||!fe)return;if(ae.key==="Enter"||ae.key===" "){ae.preventDefault(),t.pending?g("[data-map-confirm]").focus():me(lo(de,se),"map");return}const De=+(ae.key==="ArrowRight")-+(ae.key==="ArrowLeft"),we=+(ae.key==="ArrowDown")-+(ae.key==="ArrowUp");if(De||we){ae.preventDefault();const Qe=t.pending??ee(),Ve=Qe?.crs===de.crs?vo(de,Qe):se,Be={x:q(Ve.x+De*12/D,0,1),y:q(Ve.y+we*12/ue,0,1)};se=Be,me(lo(de,Be),"map")}else(ae.key==="+"||ae.key==="-")&&(ae.preventDefault(),Y(ae.key==="+"?1:-1))}),e.addEventListener("keydown",ae=>{V||ae.isComposing||ae.keyCode===229||ae.key!=="Escape"||c.hidden&&!t.open||(ae.preventDefault(),ae.stopPropagation(),c.hidden?K(!0):W())});const Xe=new ResizeObserver(J);return Xe.observe($),i.addEventListener("abort",()=>{W(),oe?.abort(),be?.abort(),Xe.disconnect()},{once:!0}),t.open?at():ve(),{regionChanged:ne}}const tc={cards:"卡片",list:"列表",map:"地图"};function xl(e,t,a=""){const o=e==="项目";return`<section class="pacom-project-directory dep-project-directory" data-object-directory="${e}" aria-label="可访问${e}">
    <header><h3 class="pacom-section-title">${e} <span data-dir-count>${t.length}</span></h3>${a}</header>
    <div class="dep-directory-tools"><label class="dep-directory-search">${Ce("search",16)}
      <input class="pacom-input" name="directorySearch" type="search" aria-label="搜索${e}" placeholder="搜索${e}"></label>
      <select class="pacom-select" name="directorySort" aria-label="${e}排序"><option value="default">默认排序</option><option value="name">名称升序</option><option value="reverse">名称降序</option></select>
      <div class="pacom-tabs" role="tablist" aria-label="${e}显示方式">${(o?["cards","list","map"]:["cards","list"]).map((s,r)=>`<button type="button" class="pacom-tab" role="tab" id="dir-${s}" aria-controls="dir-results" aria-selected="${!r}" tabindex="${r?-1:0}" data-directory-mode="${s}">${tc[s]}</button>`).join("")}</div>
    </div><div id="dir-results" role="tabpanel" aria-labelledby="dir-cards"><div data-directory-map hidden>
      <p class="pacom-row-sub" role="status"></p><figure hidden><img alt="项目位置底图"><div data-directory-pins></div><figcaption class="reg-map-attribution"></figcaption></figure><div data-colocated hidden></div></div>
      <div class="dep-project-grid">${t.map(s=>`<article data-directory-entry="${n(s.id)}" data-name="${n(s.name)}" data-search="${n(s.search)}">${s.html}</article>`).join("")}</div>
      <p class="pacom-row-sub" data-dir-empty hidden>没有匹配的${e}。</p></div></section>`}function ac(e,t,a,o,s){const r=[...e.querySelectorAll("[data-directory-mode]")],i=e.querySelector(".dep-project-grid"),m=e.querySelector("[role=tabpanel]"),g=e.querySelector("[name=directorySearch]"),v=e.querySelector("[name=directorySort]"),c=e.querySelector("[data-directory-map]"),f=c.querySelector("figure"),$=c.querySelector("[role=status]"),h=[...i.querySelectorAll("[data-directory-entry]")],E=new Map(a.map(pe=>[pe.id,pe])),x=new Intl.Collator("zh-CN",{numeric:!0}),b=c.querySelector("[data-colocated]");let d;const y=pe=>pe.dataset.directoryEntry,V=pe=>pe.querySelector("[data-global-space-pick],[data-drill-building]"),ee=pe=>!!pe?.location?.confirmed&&xo(pe.location)&&Yn(pe.location.crs);async function de(pe){if(d?.abort(),b.hidden=!0,b.replaceChildren(),f.hidden=!0,$.textContent="",t.mode!=="map"||!pe.length)return;const re=pe.map(oe=>E.get(y(oe))).filter(oe=>ee(oe));if(!re.length||!s){$.textContent=re.length?"地图服务暂不可用，可从下方目录进入项目。":"当前项目均无已确认的可用位置，可从下方目录进入。";return}const B=re.find(oe=>oe.id===t.selectedId)??re[0],le=d=new AbortController;$.textContent="正在读取地图…";try{const oe=await s.frame({center:B.location,city:B.city,province:B.province},le.signal);if(le.signal.aborted)return;const be=new Image;if(be.alt="项目位置底图",be.src=Xs(oe),await be.decode(),le.signal.aborted)return;const se=c.querySelector("[data-directory-pins]");se.replaceChildren();const Ue=new Map;for(const Z of re.filter(D=>Ba(oe,D.location))){const D=[Z.location.lng,Z.location.lat].join(",");Ue.set(D,[...Ue.get(D)??[],Z])}let Ze=0;for(const Z of Ue.values()){const D=Z[0],ue=vo(oe,D.location),q=document.createElement("button");q.type="button",q.className="dep-directory-pin",q.textContent=Z.length===1?D.name:`${Z.length} 个项目`,q.setAttribute("aria-label",Z.map(C=>C.name).join("、")),q.style.left=`${ue.x*100}%`,q.style.top=`${ue.y*100}%`,q.onclick=()=>{const C=pe.find(W=>y(W)===D.id);if(C)if(Z.length===1)V(C).click();else{const W=document.createElement("span");W.setAttribute("role","heading"),W.setAttribute("aria-level","4"),W.textContent="同一位置的项目",b.replaceChildren(W);for(const J of Z){const ve=document.createElement("button");ve.type="button",ve.className="pacom-btn",ve.textContent=J.name,ve.onclick=()=>V(pe.find(We=>y(We)===J.id)).click(),b.append(ve)}b.hidden=!1,b.onkeydown=J=>{J.key==="Escape"&&(J.preventDefault(),b.hidden=!0,q.focus())},b.querySelector("button")?.focus()}},se.append(q),Ze+=Z.length}f.querySelector("img").replaceWith(be),Js(f.querySelector("figcaption"),oe),f.hidden=!1,$.textContent=`此图显示 ${Ze} / ${pe.length} 个项目。`+(Ze<pe.length?"其余项目可在下方查看，定位仅使用底图支持的已确认坐标。":"")}catch{le.signal.aborted||($.textContent="地图读取失败，可重新定位或切换视图重试。")}}function fe(){const pe=r.find(be=>be.dataset.directoryMode===t.mode)??r[0];t.mode=pe.dataset.directoryMode;for(const be of r)be.setAttribute("aria-selected",String(be===pe)),be.tabIndex=be===pe?0:-1;m.setAttribute("aria-labelledby",pe.id),e.dataset.mode=t.mode;const re=t.query.trim().toLocaleLowerCase(),B=[...h];t.sort!=="default"&&B.sort((be,se)=>x.compare(be.dataset.name,se.dataset.name)*(t.sort==="reverse"?-1:1));const le=B.filter(be=>be.dataset.search.toLocaleLowerCase().includes(re)),oe=new Set(le);for(const be of B)be.hidden=!oe.has(be),be.toggleAttribute("data-directory-current",y(be)===t.selectedId),i.append(be);c.hidden=t.mode!=="map",e.querySelector("[data-dir-count]").textContent=re?`${le.length} / ${h.length}`:String(h.length),e.querySelector("[data-dir-empty]").hidden=!!le.length,de(le)}g.value=t.query,v.value=t.sort,g.oninput=()=>{t.query=g.value,o(),fe()},v.onchange=()=>{t.sort=v.value,o(),fe()};for(const pe of r)pe.onclick=()=>{t.mode=pe.dataset.directoryMode,o(),fe()};for(const pe of h){const re=y(pe);if(V(pe).addEventListener("click",()=>{t.selectedId=re,t.scrollTop=e.closest("#deployment-content")?.scrollTop,o()},{capture:!0}),s&&ee(E.get(re))){const B=document.createElement("button");B.type="button",B.className="pacom-btn dep-directory-locate",B.textContent="地图定位",B.setAttribute("aria-label",`定位${pe.dataset.name}`),B.onclick=()=>{t.selectedId=re,o(),fe(),c.scrollIntoView({block:"nearest"})},pe.append(B)}}return fe(),()=>d?.abort()}const kl=`<svg class="logo" role="img" aria-label="PACOM" xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 220 50">
  <defs><style>.st0{fill:var(--pacom-brand);}</style></defs>
  <path class="st0" d="M45,17C45,7.61,37.39,0,28,0H0l5,10h23c3.87,0,7,3.13,7,7s-3.13,7-7,7H0v26h10v-16h18c9.39,0,17-7.61,17-17Z"/>
  <polygon class="st0" points="32.25 50 43.66 50 59.75 20.75 75.84 50 87.25 50 59.75 0 32.25 50"/>
  <polygon class="st0" points="208.59 0 192.5 29.25 176.41 0 165 0 192.5 50 210 18.18 210 50 220 50 220 0 208.59 0"/>
  <path class="st0" d="M146.75,0c-13.81,0-25,11.19-25,25s11.19,25,25,25,25-11.19,25-25S160.56,0,146.75,0ZM146.75,40c-8.28,0-15-6.72-15-15s6.72-15,15-15,15,6.72,15,15-6.72,15-15,15Z"/>
  <path class="st0" d="M105.25,40c-8.28,0-15-6.72-15-15s6.72-15,15-15c6.06,0,11.44,2.36,14.81,6.01,1.16-3.28,2.94-6.26,5.19-8.82-5.15-4.45-12.21-7.19-20-7.19-13.81,0-25,11.19-25,25s11.19,25,25,25c7.79,0,14.85-2.74,20-7.19-2.25-2.56-4.03-5.54-5.19-8.82-3.37,3.65-8.75,6.01-14.81,6.01Z"/>
</svg>`,en='<svg viewBox="0 0 24 24" aria-hidden="true"><g transform="translate(0 -1.5)"><path d="M2 8a10.6 10.6 0 0 0 20 0"/><path d="m4 15 1.7-2"/><path d="m20 15-1.7-2"/><path d="m9 18 .7-3.2"/><path d="m15 18-.7-3.2"/></g></svg>',tn='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',nc='<svg class="ic ws-info-icon" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true"><path d="M13 7.5a1 1 0 1 0-2 0 1 1 0 0 0 2 0Z"/><path fill-rule="evenodd" d="M21.75 12a9.75 9.75 0 1 1-19.5 0 9.75 9.75 0 0 1 19.5 0Zm-1.5 0a8.25 8.25 0 1 0-16.5 0 8.25 8.25 0 0 0 16.5 0Zm-9 4.5V11a.75.75 0 0 1 1.5 0v5.5a.75.75 0 0 1-1.5 0Z"/></svg>',Ja='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',Yo='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',go='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',oc='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',sc='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',Ei='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/></svg>',Li='<svg class="au-sel-caret" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',Ci='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',So=Ce("x",16),Il=Ce("check",14),Ya="".trim(),ic="北京市:北京市;天津市:天津市;河北省:石家庄市,唐山市,秦皇岛市,邯郸市,邢台市,保定市,张家口市,承德市,沧州市,廊坊市,衡水市;山西省:太原市,大同市,阳泉市,长治市,晋城市,朔州市,晋中市,运城市,忻州市,临汾市,吕梁市;内蒙古自治区:呼和浩特市,包头市,乌海市,赤峰市,通辽市,鄂尔多斯市,呼伦贝尔市,巴彦淖尔市,乌兰察布市,兴安盟,锡林郭勒盟,阿拉善盟;辽宁省:沈阳市,大连市,鞍山市,抚顺市,本溪市,丹东市,锦州市,营口市,阜新市,辽阳市,盘锦市,铁岭市,朝阳市,葫芦岛市;吉林省:长春市,吉林市,四平市,辽源市,通化市,白山市,松原市,白城市,延边朝鲜族自治州;黑龙江省:哈尔滨市,齐齐哈尔市,鸡西市,鹤岗市,双鸭山市,大庆市,伊春市,佳木斯市,七台河市,牡丹江市,黑河市,绥化市,大兴安岭地区;上海市:上海市;江苏省:南京市,无锡市,徐州市,常州市,苏州市,南通市,连云港市,淮安市,盐城市,扬州市,镇江市,泰州市,宿迁市;浙江省:杭州市,宁波市,温州市,嘉兴市,湖州市,绍兴市,金华市,衢州市,舟山市,台州市,丽水市;安徽省:合肥市,芜湖市,蚌埠市,淮南市,马鞍山市,淮北市,铜陵市,安庆市,黄山市,滁州市,阜阳市,宿州市,六安市,亳州市,池州市,宣城市;福建省:福州市,厦门市,莆田市,三明市,泉州市,漳州市,南平市,龙岩市,宁德市;江西省:南昌市,景德镇市,萍乡市,九江市,新余市,鹰潭市,赣州市,吉安市,宜春市,抚州市,上饶市;山东省:济南市,青岛市,淄博市,枣庄市,东营市,烟台市,潍坊市,济宁市,泰安市,威海市,日照市,临沂市,德州市,聊城市,滨州市,菏泽市;河南省:郑州市,开封市,洛阳市,平顶山市,安阳市,鹤壁市,新乡市,焦作市,濮阳市,许昌市,漯河市,三门峡市,南阳市,商丘市,信阳市,周口市,驻马店市,济源市;湖北省:武汉市,黄石市,十堰市,宜昌市,襄阳市,鄂州市,荆门市,孝感市,荆州市,黄冈市,咸宁市,随州市,恩施土家族苗族自治州,仙桃市,潜江市,天门市,神农架林区;湖南省:长沙市,株洲市,湘潭市,衡阳市,邵阳市,岳阳市,常德市,张家界市,益阳市,郴州市,永州市,怀化市,娄底市,湘西土家族苗族自治州;广东省:广州市,韶关市,深圳市,珠海市,汕头市,佛山市,江门市,湛江市,茂名市,肇庆市,惠州市,梅州市,汕尾市,河源市,阳江市,清远市,东莞市,中山市,潮州市,揭阳市,云浮市;广西壮族自治区:南宁市,柳州市,桂林市,梧州市,北海市,防城港市,钦州市,贵港市,玉林市,百色市,贺州市,河池市,来宾市,崇左市;海南省:海口市,三亚市,三沙市,儋州市,五指山市,琼海市,文昌市,万宁市,东方市,定安县,屯昌县,澄迈县,临高县,白沙黎族自治县,昌江黎族自治县,乐东黎族自治县,陵水黎族自治县,保亭黎族苗族自治县,琼中黎族苗族自治县;重庆市:重庆市;四川省:成都市,自贡市,攀枝花市,泸州市,德阳市,绵阳市,广元市,遂宁市,内江市,乐山市,南充市,眉山市,宜宾市,广安市,达州市,雅安市,巴中市,资阳市,阿坝藏族羌族自治州,甘孜藏族自治州,凉山彝族自治州;贵州省:贵阳市,六盘水市,遵义市,安顺市,毕节市,铜仁市,黔西南布依族苗族自治州,黔东南苗族侗族自治州,黔南布依族苗族自治州;云南省:昆明市,曲靖市,玉溪市,保山市,昭通市,丽江市,普洱市,临沧市,楚雄彝族自治州,红河哈尼族彝族自治州,文山壮族苗族自治州,西双版纳傣族自治州,大理白族自治州,德宏傣族景颇族自治州,怒江傈僳族自治州,迪庆藏族自治州;西藏自治区:拉萨市,日喀则市,昌都市,林芝市,山南市,那曲市,阿里地区;陕西省:西安市,铜川市,宝鸡市,咸阳市,渭南市,延安市,汉中市,榆林市,安康市,商洛市;甘肃省:兰州市,嘉峪关市,金昌市,白银市,天水市,武威市,张掖市,平凉市,酒泉市,庆阳市,定西市,陇南市,临夏回族自治州,甘南藏族自治州;青海省:西宁市,海东市,海北藏族自治州,黄南藏族自治州,海南藏族自治州,果洛藏族自治州,玉树藏族自治州,海西蒙古族自治州;宁夏回族自治区:银川市,石嘴山市,吴忠市,固原市,中卫市;新疆维吾尔自治区:乌鲁木齐市,克拉玛依市,吐鲁番市,哈密市,昌吉回族自治州,博尔塔拉蒙古自治州,巴音郭楞蒙古自治州,阿克苏地区,克孜勒苏柯尔克孜自治州,喀什地区,和田地区,伊犁哈萨克自治州,塔城地区,阿勒泰地区,石河子市,阿拉尔市,图木舒克市,五家渠市,北屯市,铁门关市,双河市,可克达拉市,昆玉市,胡杨河市,新星市,白杨市;台湾省:台北市,新北市,桃园市,台中市,台南市,高雄市,基隆市,新竹市,嘉义市,新竹县,苗栗县,彰化县,南投县,云林县,嘉义县,屏东县,宜兰县,花莲县,台东县,澎湖县;香港特别行政区:香港特别行政区;澳门特别行政区:澳门特别行政区",jl=ic.split(";").map(e=>{const[t="",a=""]=e.split(":");return[t,a.split(",")]});function qi(e){return jl.find(([t])=>t===e)?.[1]??[]}const lc=[["+852",8],["+853",8],["+65",8],["+886",9],["+44",10]];function La(e){return Array.from(String(e??"")).length}function zt(e){return String(e||"").replace(/[\uFF01-\uFF5E]/g,t=>String.fromCharCode(t.charCodeAt(0)-65248)).replace(/\u3000/g," ").trim()}function Hn(e){const t=zt(e);if(t.length>254||/\s/.test(t))return!1;const a=t.split("@");if(a.length!==2)return!1;const[o,s]=a;if(!o||!s||o.length>64||!s.includes("."))return!1;const r=/^[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+(?:\.[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+)*$/u.test(o),i=s.split(".").every(m=>/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(m));return r&&i}function us(e){const t=zt(e);if(!t)return"";if(t.includes("@"))return Hn(t)?"email":"bad";const a=t.replace(/[\s\-()]/g,"");if(/^1[3-9]\d{9}$/.test(a))return"cn";if(!/^\+[1-9]\d{7,14}$/.test(a)||a.startsWith("+1")&&!/^\+1\d{10}$/.test(a)||a.startsWith("+86")&&!/^\+861[3-9]\d{9}$/.test(a))return"bad";const o=lc.find(([s])=>a.startsWith(s));return o&&a.length-o[0].length!==o[1]?"bad":"phone"}function Xa(e){const t=zt(e);if(!t)return"请输入有效的手机号码";const a=us(t);if(a==="cn"||a==="phone")return"";const o=t.replace(/[\s\-()]/g,"");return/^\d{8,10}$/.test(o)?"非中国大陆号码请包含国家或地区区号，如 +852 9123 4567。":"请输入有效的手机号码"}function Xo(e){const t=zt(e);if(!t)return"请输入电子邮箱或手机号码";const a=us(t);if(a==="email"||a==="cn"||a==="phone")return"";if(t.includes("@"))return"请输入有效的电子邮箱";const o=t.replace(/[\s\-()]/g,"");return/^\d{8,10}$/.test(o)?"非中国大陆号码请包含国家或地区区号，如 +852 9123 4567。":"请输入有效的电子邮箱或手机号码"}function Qa(e){const t=zt(e);if(!t)return"";if(t.includes("@"))return Hn(t)?t.replace(/^([^@])[^@]*(@.+)$/,"$1•••$2"):"••••";const a=t.replace(/[\s\-()]/g,""),o=/^(?:(\+86|0086))?(1\d{10})$/.exec(a);return o?`${o[1]?"+86 ":""}${o[2].slice(0,3)} •••• ${o[2].slice(-4)}`:us(t)==="phone"?`${a.slice(0,4)} •••• ${a.slice(-4)}`:"••••"}function Ai(e){return e.replace(/\D/g,"").slice(0,9).replace(/(\d{3})(?=\d)/g,"$1 ")}function Mi(e){const t=zt(e),a=t.replace(/[\s-]/g,"");return/^1[3-9]\d{9}$/.test(a)?`${a.slice(0,3)} ${a.slice(3,7)} ${a.slice(7)}`:t}const Us=["至少 8 个字符","至少一个字母（a-z 或 A-Z）","至少一个数字（0-9）","至少一个符号，如 ! @ # $ %"],rc="!@#$%^&*()_-+={}[]|\\:;\"'<>,.?/~`";function Vs(e){if(!e)return"请设置密码";const t=La(e);if(t<8)return"密码至少需要 8 个字符";if(t>64)return"密码不能超过 64 个字符";const a=e.normalize("NFKC"),o=/[A-Za-z]/.test(a),s=/[0-9]/.test(a),r=Array.from(e).some(i=>rc.includes(i));return!o||!s||!r?"密码需要包含字母、数字和英文符号":""}function El(){return`
    <footer class="au-foot" aria-label="版权、法律与联系信息">
      <span class="au-copyright">© 2026 广州天环智能技术有限公司</span>
      <div class="au-foot-links">
        ${Ya?`<a href="${n(Ya)}" target="_blank" rel="noopener noreferrer">隐私和法律</a>`:""}
        <button type="button" data-act="open-contact">联系我们</button>
      </div>
    </footer>
  `}function Ll(e){return`
    <div class="au-account-scrim" data-role="modal-scrim">
      <section class="au-account-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
        <div class="dh">
          <h2 id="au-dlg-title">联系我们</h2>
          <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${So}</button>
        </div>
        <div class="db">
          <p class="au-dlead">如需账户协助、机构开通或现场部署技术支持，请通过官方支持邮箱联系 PACOM 团队。</p>
          <div class="au-contact-card">
            <div class="au-contact-main">
              <span class="au-contact-icon" aria-hidden="true">${oc}</span>
              <div class="au-contact-meta">
                <span class="au-contact-label">支持邮箱</span>
                <span class="au-contact-value">support@pacom.cn</span>
              </div>
            </div>
            <button type="button" class="au-copy-btn " data-act="copy-support" aria-label="复制支持邮箱">
              ${`${go}<span>复制</span>`}
            </button>
          </div>
          <p class="au-contact-note">工作日 09:00–18:00 响应</p>
        </div>
        <div class="df">
          <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">关闭</button>
          <a class="au-dlg-btn au-dlg-btn--primary" href="mailto:support@pacom.cn">${sc}<span>发送邮件</span></a>
        </div>
      </section>
    </div>
  `}function Un(e,t,a){const o=a.length>1?a.map(s=>`<span class="au-info-l au-info-li">${n(s)}</span>`).join(""):n(a[0]??"");return`
    <span class="au-field-info-wrap">
      <button type="button" class="au-field-info-trigger" data-info-trigger="${n(e)}" aria-label="${n(t)}" aria-expanded="false" aria-haspopup="dialog" aria-controls="${n(e)}">
        ${nc}
      </button>
      <span id="${n(e)}" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="${n(t)}" hidden>
        <span class="ws-info-text">${o}</span>
      </span>
    </span>
  `}function Cl(){let e=null,t=null,a=null,o=null;function s(){if(!e||!t||t.hidden)return;if(!document.contains(e)){i(!1);return}const f=e.getBoundingClientRect(),$=t.getBoundingClientRect(),h=12,E=4;let x="top",b=f.top-$.height-E;b<h&&(x="bottom",b=f.bottom+E);let d=f.left+f.width/2-$.width/2;d=Math.max(h,Math.min(d,window.innerWidth-$.width-h)),t.dataset.side=x,t.style.top=`${Math.round(b)}px`,t.style.left=`${Math.round(d)}px`}function r(){t&&(a&&document.contains(a)?o&&o.parentNode===a?a.insertBefore(t,o):a.appendChild(t):t.parentNode===document.body&&t.remove(),a=null,o=null)}function i(f=!1){const $=e;e&&e.setAttribute("aria-expanded","false"),t&&(t.hidden=!0,r()),e=null,t=null,f&&$&&document.contains($)&&$.focus({preventScroll:!0})}function m(f){const $=f.dataset.infoTrigger;if(!$)return;const h=document.getElementById($);if(h){if(e===f&&!h.hidden){i(!1);return}i(!1),e=f,t=h,a=h.parentNode,o=h.nextSibling,h.parentNode!==document.body&&document.body.appendChild(h),f.setAttribute("aria-expanded","true"),h.hidden=!1,s()}}function g(f){if(!t||t.hidden)return;const $=f.target;$&&(t.contains($)||e?.contains($))||i(!1)}function v(f){f.key==="Escape"&&t&&!t.hidden&&(f.preventDefault(),f.stopPropagation(),i(!0))}function c(){s()}return document.addEventListener("pointerdown",g,!0),document.addEventListener("keydown",v,!0),window.addEventListener("resize",c),window.addEventListener("scroll",c,!0),{bind(f){f.querySelectorAll("[data-info-trigger]").forEach($=>{$.dataset.infoBound!=="1"&&($.dataset.infoBound="1",$.addEventListener("click",h=>{h.preventDefault(),m($)}))})},close:i,isOpen:()=>!!(t&&!t.hidden),destroy(){i(!1),document.removeEventListener("pointerdown",g,!0),document.removeEventListener("keydown",v,!0),window.removeEventListener("resize",c),window.removeEventListener("scroll",c,!0)}}}function ql(e){e.querySelectorAll("[data-space-resize]").forEach(t=>{t.dataset.resizeBound!=="1"&&(t.dataset.resizeBound="1",t.addEventListener("pointerdown",a=>{if(t.disabled)return;const o=t.dataset.spaceResize,s=o?document.getElementById(o):null;if(!(s instanceof HTMLTextAreaElement)||s.disabled)return;a.preventDefault();const r=a.clientY,i=s.getBoundingClientRect().height,m=parseFloat(getComputedStyle(s).minHeight)||72;try{t.setPointerCapture(a.pointerId)}catch{}const g=c=>{s.style.height=`${Math.max(m,Math.round(i+c.clientY-r))}px`},v=()=>{t.removeEventListener("pointermove",g),t.removeEventListener("pointerup",v),t.removeEventListener("pointercancel",v)};t.addEventListener("pointermove",g),t.addEventListener("pointerup",v),t.addEventListener("pointercancel",v)}),t.addEventListener("keydown",a=>{if(t.disabled||a.key!=="ArrowUp"&&a.key!=="ArrowDown")return;const o=t.dataset.spaceResize,s=o?document.getElementById(o):null;if(!(s instanceof HTMLTextAreaElement)||s.disabled)return;a.preventDefault();const r=parseFloat(getComputedStyle(s).minHeight)||72,i=Math.max(r,Math.round(s.getBoundingClientRect().height+(a.key==="ArrowDown"?16:-16)));s.style.height=`${i}px`}))})}function Al(e){const t=e.querySelector(".au-split"),a=e.querySelector(".au-left");if(!t||!a)return()=>{};const o=()=>{const i=a.scrollHeight-a.clientHeight-a.scrollTop;t.classList.toggle("has-scroll-more",i>6)};a.addEventListener("scroll",o,{passive:!0}),window.addEventListener("resize",o);const s=typeof ResizeObserver<"u"?new ResizeObserver(o):null;if(s){s.observe(a);const i=a.querySelector(".au-center");i&&s.observe(i)}o();const r=window.requestAnimationFrame(o);return()=>{window.cancelAnimationFrame(r),a.removeEventListener("scroll",o),window.removeEventListener("resize",o),s?.disconnect()}}function Ml(e,t="support@pacom.cn"){const a=e.querySelector('[data-act="copy-support"]');if(!a)return()=>{};let o=null;const s=()=>{navigator.clipboard?.writeText&&navigator.clipboard.writeText(t).catch(()=>{}),a.classList.add("is-copied"),a.innerHTML=`${Il}<span>已复制</span>`,o!==null&&window.clearTimeout(o),o=window.setTimeout(()=>{o=null,document.contains(a)&&(a.classList.remove("is-copied"),a.innerHTML=`${go}<span>复制</span>`)},1800)};return a.addEventListener("click",s),()=>{a.removeEventListener("click",s),o!==null&&(window.clearTimeout(o),o=null)}}function Fl(e){if(!e)return()=>{};const t='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',a=o=>{if(o.key!=="Tab")return;const s=Array.from(e.querySelectorAll(t)).filter(g=>!g.closest("[hidden]")&&g.offsetParent!==null);if(s.length===0){o.preventDefault(),e.focus();return}const r=s[0],i=s[s.length-1],m=document.activeElement;o.shiftKey?(!m||m===r||!e.contains(m))&&(o.preventDefault(),i.focus()):(!m||m===i||!e.contains(m))&&(o.preventDefault(),r.focus())};return e.addEventListener("keydown",a),()=>{e.removeEventListener("keydown",a)}}const ls={北京市:["北京市"],天津市:["天津市"],河北省:["石家庄市","唐山市","秦皇岛市","邯郸市","邢台市","保定市","张家口市","承德市","沧州市","廊坊市","衡水市"],山西省:["太原市","大同市","阳泉市","长治市","晋城市","朔州市","晋中市","运城市","忻州市","临汾市","吕梁市"],内蒙古自治区:["呼和浩特市","包头市","乌海市","赤峰市","通辽市","鄂尔多斯市","呼伦贝尔市","巴彦淖尔市","乌兰察布市","兴安盟","锡林郭勒盟","阿拉善盟"],辽宁省:["沈阳市","大连市","鞍山市","抚顺市","本溪市","丹东市","锦州市","营口市","阜新市","辽阳市","盘锦市","铁岭市","朝阳市","葫芦岛市"],吉林省:["长春市","吉林市","四平市","辽源市","通化市","白山市","松原市","白城市","延边朝鲜族自治州"],黑龙江省:["哈尔滨市","齐齐哈尔市","鸡西市","鹤岗市","双鸭山市","大庆市","伊春市","佳木斯市","七台河市","牡丹江市","黑河市","绥化市","大兴安岭地区"],上海市:["上海市"],江苏省:["南京市","无锡市","徐州市","常州市","苏州市","南通市","连云港市","淮安市","盐城市","扬州市","镇江市","泰州市","宿迁市"],浙江省:["杭州市","宁波市","温州市","嘉兴市","湖州市","绍兴市","金华市","衢州市","舟山市","台州市","丽水市"],安徽省:["合肥市","芜湖市","蚌埠市","淮南市","马鞍山市","淮北市","铜陵市","安庆市","黄山市","滁州市","阜阳市","宿州市","六安市","亳州市","池州市","宣城市"],福建省:["福州市","厦门市","莆田市","三明市","泉州市","漳州市","南平市","龙岩市","宁德市"],江西省:["南昌市","景德镇市","萍乡市","九江市","新余市","鹰潭市","赣州市","吉安市","宜春市","抚州市","上饶市"],山东省:["济南市","青岛市","淄博市","枣庄市","东营市","烟台市","潍坊市","济宁市","泰安市","威海市","日照市","临沂市","德州市","聊城市","滨州市","菏泽市"],河南省:["郑州市","开封市","洛阳市","平顶山市","安阳市","鹤壁市","新乡市","焦作市","濮阳市","许昌市","漯河市","三门峡市","南阳市","商丘市","信阳市","周口市","驻马店市","济源市"],湖北省:["武汉市","黄石市","十堰市","宜昌市","襄阳市","鄂州市","荆门市","孝感市","荆州市","黄冈市","咸宁市","随州市","恩施土家族苗族自治州","仙桃市","潜江市","天门市","神农架林区"],湖南省:["长沙市","株洲市","湘潭市","衡阳市","邵阳市","岳阳市","常德市","张家界市","益阳市","郴州市","永州市","怀化市","娄底市","湘西土家族苗族自治州"],广东省:["广州市","韶关市","深圳市","珠海市","汕头市","佛山市","江门市","湛江市","茂名市","肇庆市","惠州市","梅州市","汕尾市","河源市","阳江市","清远市","东莞市","中山市","潮州市","揭阳市","云浮市"],广西壮族自治区:["南宁市","柳州市","桂林市","梧州市","北海市","防城港市","钦州市","贵港市","玉林市","百色市","贺州市","河池市","来宾市","崇左市"],海南省:["海口市","三亚市","三沙市","儋州市","五指山市","琼海市","文昌市","万宁市","东方市","定安县","屯昌县","澄迈县","临高县","白沙黎族自治县","昌江黎族自治县","乐东黎族自治县","陵水黎族自治县","保亭黎族苗族自治县","琼中黎族苗族自治县"],重庆市:["重庆市"],四川省:["成都市","自贡市","攀枝花市","泸州市","德阳市","绵阳市","广元市","遂宁市","内江市","乐山市","南充市","眉山市","宜宾市","广安市","达州市","雅安市","巴中市","资阳市","阿坝藏族羌族自治州","甘孜藏族自治州","凉山彝族自治州"],贵州省:["贵阳市","六盘水市","遵义市","安顺市","毕节市","铜仁市","黔西南布依族苗族自治州","黔东南苗族侗族自治州","黔南布依族苗族自治州"],云南省:["昆明市","曲靖市","玉溪市","保山市","昭通市","丽江市","普洱市","临沧市","楚雄彝族自治州","红河哈尼族彝族自治州","文山壮族苗族自治州","西双版纳傣族自治州","大理白族自治州","德宏傣族景颇族自治州","怒江傈僳族自治州","迪庆藏族自治州"],西藏自治区:["拉萨市","日喀则市","昌都市","林芝市","山南市","那曲市","阿里地区"],陕西省:["西安市","铜川市","宝鸡市","咸阳市","渭南市","延安市","汉中市","榆林市","安康市","商洛市"],甘肃省:["兰州市","嘉峪关市","金昌市","白银市","天水市","武威市","张掖市","平凉市","酒泉市","庆阳市","定西市","陇南市","临夏回族自治州","甘南藏族自治州"],青海省:["西宁市","海东市","海北藏族自治州","黄南藏族自治州","海南藏族自治州","果洛藏族自治州","玉树藏族自治州","海西蒙古族自治州"],宁夏回族自治区:["银川市","石嘴山市","吴忠市","固原市","中卫市"],新疆维吾尔自治区:["乌鲁木齐市","克拉玛依市","吐鲁番市","哈密市","昌吉回族自治州","博尔塔拉蒙古自治州","巴音郭楞蒙古自治州","阿克苏地区","克孜勒苏柯尔克孜自治州","喀什地区","和田地区","伊犁哈萨克自治州","塔城地区","阿勒泰地区","石河子市","阿拉尔市","图木舒克市","五家渠市","北屯市","铁门关市","双河市","可克达拉市","昆玉市","胡杨河市","新星市","白杨市"],台湾省:["台北市","新北市","桃园市","台中市","台南市","高雄市","基隆市","新竹市","嘉义市","新竹县","苗栗县","彰化县","南投县","云林县","嘉义县","屏东县","宜兰县","花莲县","台东县","澎湖县"],香港特别行政区:["香港特别行政区"],澳门特别行政区:["澳门特别行政区"]},cc=["办公","商业","酒店","医疗","教育","科研","文化体育","住宅","工业","数据中心","混合用途","其他"],_l={"Asia/Shanghai":"中国标准时间（UTC+08:00）","Asia/Hong_Kong":"香港时间（UTC+08:00）","Asia/Macau":"澳门时间（UTC+08:00）","Asia/Taipei":"台北时间（UTC+08:00）",UTC:"协调世界时（UTC）"},dc=[...new Set([...Object.keys(_l),...Intl.supportedValuesOf?.("timeZone")??[]])],Dl=e=>_l[e]??e;function pc(e){return{香港特别行政区:"Asia/Hong_Kong",澳门特别行政区:"Asia/Macau",台湾省:"Asia/Taipei"}[e]??"Asia/Shanghai"}function va(e,t){return e==="online"?{label:"在线",cls:"pacom-badge--online",dot:"pacom-dot--online"}:e==="degraded"?{label:"信号降级",cls:"pacom-badge--warning",dot:"pacom-dot--warning"}:e==="unknown"?{label:t?"状态未知":"待入网",cls:"pacom-badge--neutral",dot:"pacom-dot--offline"}:{label:"离线",cls:"pacom-badge--critical",dot:"pacom-dot--critical"}}function uc(e){return{spatial:!!(e.createProject&&e.upsertFloor&&e.upsertZone),createBuilding:!!e.createBuildingWithFloors,createDevice:!!e.createDeploymentDevice,manageDevice:!!(e.updateDeploymentDevice&&e.deleteDeploymentDevice),lightMarkers:!!(e.addLightMarker&&e.deleteLightMarker),meshRoles:!!e.updateMeshRole,edgeSync:!!e.syncEdgeGateway,deviceParams:!!(e.getDeviceParams&&e.saveDeviceParams&&e.getFloorCurrentSignature),deviceGroups:!!(e.upsertDeviceGroup&&e.deleteDeviceGroup),floorDocs:!!e.attachFloorDoc,manageDocs:!!(e.deleteFloorDoc&&e.updateFloorDocCategory),manageConnections:!!(e.upsertConnection&&e.deleteConnection),restartEdge:!!e.restartEdgeService,stageSnapshot:!!e.saveDeliveryStageSnapshot,signOffDelivery:!!e.signOffDeliveryBatch,rejectDelivery:!!e.rejectDeliveryBatch,deferredFloors:!!e.toggleFloorDeferred}}function Qt(e){return(e instanceof Error?e.message:String(e)).replace(/^\s*(?:400|401|403|404|409|500)\s+[A-Z_]+:\s*/i,"").trim()}const zn={project_config:{title:"项目配置",subtitle:"管理项目、楼宇、楼层图和功能区。",granularity:"floor"},device_marking:{title:"设备标记",subtitle:"在楼层图上标记设备、灯点和回路，核对安装位置。",granularity:"floor"},device_list:{title:"设备清单",subtitle:"查看当前范围的设备、绑定关系和在线状态。",granularity:"floor"},device_groups:{title:"设备分组",subtitle:"维护端侧蓝牙 Mesh 自治联动组与云端业务分组，支持成员编排与群组试控。",granularity:"floor"},device_network:{title:"设备网络",subtitle:"查看无线蓝牙 Mesh 通信树与业务供能流向，执行网络体检与边缘网关同步。",granularity:"floor"},connections:{title:"系统接入",subtitle:"查看范围内的接入通道、端点和点位映射。",granularity:"floor"},acceptance:{title:"配置进度",subtitle:"核对本期楼层、待处理事项与交付记录。",granularity:"floor"}},Jo={pending:{label:"待测通",cls:"pacom-badge--neutral"},connected:{label:"已连通",cls:"pacom-badge--online"},degraded:{label:"通信降级",cls:"pacom-badge--warning"},disconnected:{label:"已断开",cls:"pacom-badge--critical"}},bo={gateway:"网关 / 适配器",lighting:"照明回路",hvac:"暖通空调",sensor:"环境传感",meter:"智能电表"},Vn={lab:"实验区",office:"办公区",meeting:"会议室",corridor:"走廊 / 公区",utility:"机房 / 后勤",outdoor:"露台 / 活动区"},Hs=[{key:"sensor",label:"智能传感器",category:"sensor",defaultProxy:!0,defaultRelay:!1,hint:"建议每层启用 2–3 个 Proxy，空旷 20–30m 按需开 Relay"},{key:"panel_3",label:"三控开关面板",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"建议关闭 Proxy/Relay 防止广播干扰，自动生成回路灯点"},{key:"driver",label:"调光驱动器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"支持亮度调光，自动生成 1 个回路灯点"},{key:"breaker",label:"智能断路器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"用于非调光照明回路改造"},{key:"adapter",label:"蓝牙适配器",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"Mesh 网络收发中心，默认关闭 Proxy/Relay"},{key:"gateway",label:"边缘网关",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"承载云边同步与本地自治"},{key:"repeater",label:"纯中继器",category:"gateway",defaultProxy:!1,defaultRelay:!0,hint:"混凝土墙 / 拐角弱信号区专用中继，默认开启 Relay"},{key:"hvac",label:"空调内机",category:"hvac",defaultProxy:!1,defaultRelay:!1,hint:"经空调网关有线接入，不加入蓝牙 Mesh"},{key:"meter",label:"智能电表",category:"meter",defaultProxy:!1,defaultRelay:!1,hint:"经 485 / 通讯管理机有线接入"}],zl=[{key:"lab_std",label:"标准实验层",items:[{suffix:"东侧实验区",category:"lab"},{suffix:"西侧实验区",category:"lab"},{suffix:"核心走廊与管井",category:"corridor"}]},{key:"office_std",label:"标准办公层",items:[{suffix:"开放办公区",category:"office"},{suffix:"会议室",category:"meeting"},{suffix:"公共走廊与茶水区",category:"corridor"}]},{key:"lobby_1f",label:"首层大堂",items:[{suffix:"入口大堂与展厅",category:"corridor"},{suffix:"配电与后勤机房",category:"utility"}]},{key:"roof_plant",label:"屋面设备层",items:[{suffix:"空调主机区",category:"utility"},{suffix:"水泵与排风设备区",category:"utility"}]}],Ws=["bacnet_ip","modbus_tcp","modbus_rtu","knx","mqtt","dali"],mc=new Set(["bacnet_ip","modbus_tcp","modbus_rtu","knx"]);function on(e){return!(e.category==="hvac"||e.category==="meter"||e.category!=="gateway"&&e.hardwareBinding&&mc.has(e.hardwareBinding.protocol))}function Tl(e){return`mesh-${e.replace(/[^a-z0-9]/gi,"").slice(-4).toLowerCase()||"01"}`}function Oo(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面")||t.includes("屋顶")||t.includes("天面"))return 999;const a=t.match(/(-?\d+)/);if(!a)return 0;const o=Number(a[1]);return t.startsWith("B")||t.includes("地下")||t.includes("负")?-Math.abs(o):o}const Fi={一:1,二:2,三:3,四:4,五:5,六:6,七:7,八:8,九:9,十:10,十一:11,十二:12,十三:13,十四:14,十五:15,十六:16,十七:17,十八:18,十九:19,二十:20,二十一:21,二十二:22,二十三:23,二十四:24,二十五:25},Zs={mesh_auto:["灯光联动组（传感-面板）","调光器群控组"],cloud_biz:["空调业务组","行政 / 标牌管控组","跨区综合管控组"]},fc=["竣工图纸","回路图纸","点位清单","设备手册","调试记录","其他资料"];function vc(e){const t=e.toLowerCase();return t.endsWith(".xlsx")||t.endsWith(".xls")||t.endsWith(".csv")?"点位清单":t.endsWith(".doc")||t.endsWith(".docx")?"设备手册":t.endsWith(".dwg")||t.endsWith(".dxf")||t.endsWith(".png")||t.endsWith(".jpg")||t.endsWith(".jpeg")||t.endsWith(".webp")?"竣工图纸":t.endsWith(".pdf")?t.includes("手册")||t.includes("维保")?"设备手册":t.includes("回路")?"回路图纸":"竣工图纸":"其他资料"}function Tn(e){const a=e.trim().replace(/\.[a-z0-9]{1,6}$/i,""),o=a.toUpperCase();if(/(?:^|[^A-Z0-9])(RF|ROOF)(?:[^A-Z0-9]|$)/.test(o)||/屋面|屋顶|天面/.test(a))return"RF";const s=o.match(/(?:^|[^A-Z0-9])B0*(\d+)F?(?:[^A-Z0-9]|$)/);if(s)return`B${Number(s[1])}`;const r=a.match(/(?:地下|负)(0*\d+|[一二三四五六七八九十]+)(?:层|楼)?/);if(r){const v=/^\d+$/.test(r[1])?Number(r[1]):Fi[r[1]];if(v)return`B${v}`}if(/首层|一层/.test(a))return"1F";const i=o.match(/(?:^|[^A-Z0-9])0*(\d+)F(?:[^A-Z0-9]|$)/);if(i)return`${Number(i[1])}F`;const m=o.match(/(?:^|[^A-Z0-9])F0*(\d+)(?:[^A-Z0-9]|$)/);if(m)return`${Number(m[1])}F`;const g=a.match(/(0*\d+|[一二三四五六七八九十]+)(?:层|楼)/);if(g){const v=/^\d+$/.test(g[1])?Number(g[1]):Fi[g[1]];if(v)return`${v}F`}return null}function Rl(e){return new Promise((t,a)=>{const o=new FileReader;o.onload=()=>typeof o.result=="string"?t(o.result):a(new Error("无法读取图片内容")),o.onerror=()=>a(new Error(`读取文件「${e.name}」失败`)),o.readAsDataURL(e)})}async function Qo(e,t=1600,a=.82){if(!e.size||e.type&&!e.type.startsWith("image/"))throw new Error("请选择有效的楼层图或图片文件");const o=await Rl(e);return typeof document>"u"?o:new Promise((s,r)=>{const i=new Image;i.onload=()=>{if(!i.naturalWidth||!i.naturalHeight){r(new Error("图片无法解码，请重新选择文件"));return}if(e.size<140*1024){s(o);return}try{const m=Math.min(1,t/Math.max(i.naturalWidth||1,i.naturalHeight||1)),g=Math.max(1,Math.round(i.naturalWidth*m)),v=Math.max(1,Math.round(i.naturalHeight*m)),c=document.createElement("canvas");c.width=g,c.height=v;const f=c.getContext("2d");if(!f){s(o);return}f.drawImage(i,0,0,g,v);const $=c.toDataURL("image/webp",a);s($.length>0&&$.length<o.length?$:o)}catch{s(o)}},i.onerror=()=>r(new Error("图片无法解码，请移除后重新选择文件")),i.src=o})}function _i(e){const t=e.name.match(/\b((?:FCU|VAV|AHU|PAU|GW|AP|SW|DM)-\d+)\b/i);if(t?.[1])return t[1].toUpperCase();const a=e.name.replace(/^[A-Z]?\d+F\s*|[A-Z]?RF\s*|[A-Z]?B\d+\s*/i,"").trim()||e.name.trim();return a.length>9?`${a.slice(0,8)}…`:a}function Bl(e,t,a){return e.status!=="frozen"?!1:!e.deviceCount||e.verifiedCount!==e.deviceCount||!t?!0:t.snapshotSource==="legacy_missing"||!t.configSignature||!t.fttPassedAt||!vr(t.devices,e.deviceCount,a)}function gc(e,t){if(t.status!=="frozen")return!1;if(e.buildingDeliveries.some(r=>r.floorId===t.floorId&&r.id!==t.id&&r.status!=="draft"&&r.frozenAt>t.frozenAt)||e.planChangeAlerts[t.floorId]||e.edgeSyncByFloor[t.floorId]?.dirty)return!0;const o=e.deliverySnapshotMetaMap[t.id],s=e.floorCurrentSignatures[t.floorId];return!!(o&&o.snapshotSource!=="legacy_missing"&&s&&o.configSignature!==s)}function Qs(e,t){const a=e.floorCurrentSignatures[t];if(!a||e.floorGateReadErrors?.[t]||e.planChangeAlerts[t]||e.edgeSyncByFloor[t]?.dirty)return null;for(const o of e.buildingDeliveries){if(o.floorId!==t||o.status==="draft")continue;const s=e.deliverySnapshotMetaMap[o.id];if(s&&s.snapshotSource!=="legacy_missing"&&s.devices.length>0&&s.configSignature===a&&(o.status==="delivered"||!Bl(o,s,e.isDemoMode?"demo":"live")))return{batch:o,status:o.status==="delivered"?"delivered":"frozen"}}return null}function an(e,t,a){const o=a??e.deliverySnapshotMetaMap[t.id]??null,s=e.floorCurrentSignatures[t.floorId],r=gc(e,t)||t.status==="frozen"&&!!(s&&o?.configSignature&&s!==o.configSignature),i=!r&&Bl(t,o,e.isDemoMode?"demo":"live"),m=t.status==="draft"&&!!(o?.rejectedAt||o?.rejectReason),g=Qs(e,t.floorId),v=g?.batch.versionTag??"—";if(t.status==="delivered")return{actionLabel:"已交付",badgeLabel:"已交付",badgeCls:"pacom-badge--online",validityLabel:g?.batch.id===t.id?"当前有效（已签收交付）":"历史已交付（后续已有新变更）",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:v};if(t.status==="draft")return{actionLabel:m?"已退回整改":"阶段留档",badgeLabel:m?"已退回":"阶段留档",badgeCls:m?"pacom-badge--critical":"pacom-badge--warning",validityLabel:m?"已退回整改（不可签收）":"施工过程留档（不可签收）",superseded:!1,missingEvidence:!1,isRejected:m,canSignOff:!1,latestEffectiveVersion:v};if(r)return{actionLabel:"已冻结",badgeLabel:"已过期",badgeCls:"pacom-badge--neutral",validityLabel:"已过期（现场已变更或被新版替代）",superseded:!0,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:v};if(i)return{actionLabel:"已冻结",badgeLabel:"缺证据",badgeCls:"pacom-badge--warning",validityLabel:"缺原始证据或核验不完整（仅限查阅）",superseded:!1,missingEvidence:!0,isRejected:!1,canSignOff:!1,latestEffectiveVersion:v};const c=e.tree.floors.find(x=>x.id===t.floorId),f=e.tree.buildings.find(x=>x.id===c?.buildingId),$=e.session.scope,h=!!(s&&o?.configSignature===s&&!e.floorGateReadErrors?.[t.floorId]),E=e.deferredFloorIds.has(t.floorId);return{actionLabel:"已冻结",badgeLabel:h?E?"已暂缓":"待签收":"待核实",badgeCls:"pacom-badge--accent",validityLabel:h?E?"本层已暂缓本期交付":"当前有效（待接收方签收）":"尚未核实当前配置与交付条件，请重新读取",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!!(h&&!E&&$.canReceiveDelivery&&!$.allowedZoneIds?.length&&f?.projectId===t.projectId&&$.allowedProjectIds.includes(t.projectId)&&$.allowedBuildingIds.includes(f.id)&&$.allowedFloorIds.includes(t.floorId)),latestEffectiveVersion:v}}function Pl(e,t,a){const o=a??Zn(e,t);if(o.deviceLoadState==="forbidden")return{label:"无权查看",cls:"pacom-badge--warning",currentVersionTag:"",curDelivery:null};if(o.deviceLoadState==="error")return{label:"读取失败",cls:"pacom-badge--critical",currentVersionTag:"",curDelivery:null};const s=e.buildingDevicesByFloor.get(t)??(t===e.activeFloorId?e.floorDevices:[]),r=o.deferred?null:Qs(e,t),i=o.deferred?"本期不纳入":r?.status==="delivered"?"已交付":r?.status==="frozen"?"待签收":o.readyForFormalFreeze?"可正式冻结":o.planAlert?"换图待核对":s.length>0?!o.fttRecord&&!o.syncDirty&&o.placedCount===s.length&&o.boundVerifiedCount===s.length&&o.onlineCount===s.length?"待执行自检":"实施中":"待配置",m=o.deferred?"pacom-badge--neutral":r?.status==="delivered"||o.readyForFormalFreeze?"pacom-badge--online":r?.status==="frozen"?"pacom-badge--accent":s.length>0?"pacom-badge--warning":"pacom-badge--neutral";return{label:i,cls:m,currentVersionTag:r?.batch.versionTag??"",curDelivery:r}}function Zn(e,t){const a=e.tree.floors.find(ee=>ee.id===t),o=e.floorDeviceLoadState?.[t],s=o?.state??"loaded",r=o?.message,i=s==="loaded"?e.buildingDevicesByFloor.get(t)??(t===e.activeFloorId?e.floorDevices:[]):[],m=e.deferredFloorIds.has(t),g=!!a?.plan,v=i.filter(ee=>!!ee.planPoint).length,c=i.filter(ee=>ee.physicalInstalled&&!!ee.hardwareBinding).length,f=i.filter(ee=>ee.connectivity==="online").length,$=e.edgeSyncByFloor[t]??(t===e.activeFloorId?e.edgeSync:void 0),h=!$||$.dirty||!$.lastSyncedAt,E=e.planChangeAlerts[t]??null,x=In(a),b=e.floorFttRecords[t],d=b?.edgeSyncVersion!=null?b.edgeSyncVersion===$?.version:!!(b?.configSignature&&b.configSignature===e.floorCurrentSignatures?.[t]),y=!h&&!E&&!x&&d&&b?.floorId===t&&b.deviceCount===i.length&&Number.isFinite(Date.parse(b.passedAt))?b:null,V=[];return e.floorCurrentSignatures?.[t]||V.push("尚未读取楼层配置版本"),e.floorGateReadErrors?.[t]&&V.push(e.floorGateReadErrors[t]),e.session.scope.allowedZoneIds?.length&&V.push("全层验收需要完整楼层权限"),m||(s==="forbidden"?V.push(r||"无权查看本层设备（403）"):s==="error"?V.push(r||"设备列表加载失败"):(g||V.push("待上传平面底图"),i.length===0&&V.push("本层尚无登记设备"),i.length>0&&v<i.length&&V.push(`未标记 ${i.length-v} 台`),i.length>0&&c<i.length&&V.push(`待绑定或复核 ${i.length-c} 台`),i.length>0&&f<i.length&&V.push(`待入网或离线 ${i.length-f} 台`),h&&V.push("待同步边缘配置"),E&&V.push("换图后待核对点位"),x&&V.push("管理边界待复核"),a&&e.tree.zones.some(ee=>ee.floorId===t&&Gn(ee,a))&&V.push("功能区轮廓待复核"),i.length>0&&!y&&V.push("尚未通过全层自检（FTT）"))),{hasPlan:g,deviceLoadState:s,deviceLoadError:r,deviceCount:i.length,placedCount:v,boundVerifiedCount:c,onlineCount:f,syncDirty:h,planAlert:E,fttRecord:y,deferred:m,blockers:V,readyForFormalFreeze:!m&&s==="loaded"&&i.length>0&&V.length===0}}function bc(e,t){return(e.pointMappings??[]).map(a=>{const o=t.find(i=>i.id===a.deviceId&&i.projectId===e.projectId&&(!e.floorId||i.floorId===e.floorId)),s=o?.telemetry[a.pointKey],r=!!s&&s.value!=null&&Number.isFinite(Date.parse(s.collectedAt));return{deviceId:o?.id??"",deviceName:o?.name??"设备资料不可用",pointName:s?.label??a.pointKey,value:r?`${s.value}${s.unit?" "+s.unit:""}`:"暂无采样",interval:"",lastSeen:r?s.collectedAt:"",quality:r?s.stale?"delayed":"online":"unknown"}})}function ms(e,t){if(e.managedFloorMode==="selected")return[];const a=new Set(t.map(s=>s.kind==="roof"?"RF":s.kind==="below"?`B${Math.abs(s.level)}`:`${s.level}F`)),o=[];for(let s=1;s<=e.aboveFloors;s+=1){const r=`${s}F`;a.has(r)||o.push({kind:"above",level:s,name:r})}for(let s=1;s<=e.belowFloors;s+=1){const r=`B${s}`;a.has(r)||o.push({kind:"below",level:-s,name:r})}return e.hasRoof&&!a.has("RF")&&o.push({kind:"roof",level:99,name:"RF"}),o}function kn(e,t){return`<button type="button" class="dep-info-btn" data-dep-info="${n(t)}" aria-label="${n(e)}" aria-expanded="false">${Ce("info",14)}</button>`}function hc(e){const t=e.manual??Ko(e.position.location),a=["CGCS2000","WGS84","GCJ02"];return`<details class="reg-coordinate-editor" data-manual-position ${t.open?"open":""}>
    <summary>手动输入坐标</summary>
    <div class="reg-region">
      <label><span class="reg-label">经度（°）</span><input class="pacom-input" type="number" step="any" min="-180" max="180" name="pLng" value="${n(t.lng)}"></label>
      <label><span class="reg-label">纬度（°）</span><input class="pacom-input" type="number" step="any" min="-90" max="90" name="pLat" value="${n(t.lat)}"></label>
    </div>
    <label><span class="reg-label">原始坐标系</span><select name="pCrs" class="pacom-select"><option value="">选择坐标来源</option>
      ${a.map(o=>`<option value="${o}" ${t.crs===o?"selected":""}>${$o(o)}</option>`).join("")}</select></label>
    <p class="reg-hint" data-coordinate-error role="status" hidden></p>
    <div class="reg-manual-actions"><label data-manual-confirm hidden><input type="checkbox" name="pConfirmLocation"><span></span></label>
      <button type="button" class="reg-text-action" data-reset-coordinates hidden>撤销坐标修改</button></div>
  </details>`}function yc(e,t,a){const o=e.querySelector("[data-manual-position]"),s=x=>o.querySelector(`[name="${x}"]`),r=s("pLng"),i=s("pLat"),m=s("pConfirmLocation"),g=o.querySelector("[name=pCrs]"),v=o.querySelector("[data-manual-confirm]"),c=o.querySelector("[data-coordinate-error]"),f=o.querySelector("[data-reset-coordinates]");function $(){const x=Ko(t.position.location);t.manual={...x,open:o.open},r.value=x.lng,i.value=x.lat,g.value=x.crs,m.checked=!1}function h(){o.hidden=t.position.open;const x=t.manual,b=x&&Ns(x,t.position.location);f.hidden=!b?.changed,v.hidden=!(b?.changed&&b.valid),m.checked=!v.hidden&&!!x?.confirmed,v.querySelector("span").textContent=b?.point?"确认使用这组坐标":"确认清除项目坐标",c.hidden=!b?.changed||b.valid,c.textContent=!x?.crs&&x?.lng&&x.lat?"请选择这组坐标的原始坐标系。":"请成对填写有效经纬度，或同时清空两项。"}const E=x=>{t.manual||(t.manual=Ko(t.position.location));const b=t.manual;(b.lng!==r.value||b.lat!==i.value||b.crs!==g.value)&&(b.confirmed=!1),Object.assign(b,{lng:r.value,lat:i.value,crs:g.value,open:o.open,badInput:r.validity.badInput||i.validity.badInput}),x.target===m&&(b.confirmed=m.checked),h()};return o.addEventListener("input",E),o.addEventListener("change",E),o.addEventListener("toggle",()=>{o.isConnected&&((t.manual??=Ko(t.position.location)).open=o.open)}),f.onclick=()=>{$(),h(),a(),r.focus()},h(),{sync:h,reset:$,invalidate(){t.manual&&(t.manual.confirmed=!1)},preview(){const x=t.manual&&Ns(t.manual,t.position.location);return x?.changed&&x.valid&&t.manual?.confirmed?x.point??void 0:t.position.location}}}function Ms(e){return{requestId:crypto.randomUUID(),name:e?.name??"",projectType:e?.projectType??"",province:e?.province??"",city:e?.city??"",address:e?.address??"",timezone:e?e.timezone||"":"Asia/Shanghai",manualTimezone:!!e,description:e?.description??"",imageUrl:e?.imageUrl,position:{location:e?.location,needsReview:!1,open:!1,zoom:15}}}function $c(e){const t=e.name.trim();return!t||e.position.needsReview||e.position.pending?null:{name:t,requestId:e.requestId,projectType:e.projectType||void 0,province:e.province||void 0,city:e.city||void 0,address:e.address.trim()||void 0,timezone:e.timezone,description:e.description.trim()||void 0,imageUrl:e.imageUrl||void 0,location:e.position.location}}function Ol(e,t,a){const{location:o,pending:s,needsReview:r,open:i}=e.position,m=e.manual&&Ns(e.manual,o),g=(c,f)=>({status:c,reason:f,next:void 0});if(s)return g("落点待确认","请确认落点，或仅保留地址");if(m?.changed){if(i)return g("已保留手工坐标草稿，请确认或取消地图选点。","请确认或取消地图选点");if(!m.valid||!e.manual?.confirmed)return g("手工坐标待确认","请核对手工坐标");const c=m.point?{...m.point,confirmed:!0,confirmedAt:a}:null;return{status:c?`待保存 · ${ji(c)} · 坐标系 ${$o(c.crs)}`:"保存后将清除项目坐标",reason:"",next:c}}if(r&&!(t?.location&&ps(t.location,o)))return g("地址已更改，请重新核对落点","请确认落点，或仅保留地址");let v="";if(r)v="地址已更改，原落点将保留";else if(o){const c=ji(o);v=c?`${o.confirmed?"已确认":"待核对"} · ${c} · 坐标系 ${$o(o.crs)}`:"坐标无效，请核对"}else t?.location&&(v="保存后将清除项目坐标");return{status:v,reason:"",next:o}}function Di(e,t,a){const{reason:o,next:s}=Ol(e,t,a);if(!e.name.trim()||o)return null;const r={};for(const i of["name","projectType","province","city","address","timezone","description"]){const m=e[i].trim();m!==(t[i]??"").trim()&&(r[i]=m)}return(e.imageUrl||"")!==(t.imageUrl||"")&&(r.imageUrl=e.imageUrl||""),(!ps(s,t.location)||s?.confirmed&&!t.location?.confirmed)&&(r.location=s??null),r}function po(e,t,a,o=s=>s){const s=t&&!e.includes(t)?[t,...e]:e;return(a===void 0?"":`<option value="">${n(a)}</option>`)+s.map(r=>`<option value="${n(r)}"${r===t?" selected":""}>${n(o(r))}</option>`).join("")}function zi(e,t,a){const o=a?"编辑项目":"创建项目",s=a?"保存更改":"创建项目";return`<dialog class="dep-modal-scrim reg-dialog" data-modal-scrim role="dialog" aria-modal="true" aria-label="${o}">
    <form class="dep-modal-card dep-object-form reg-form" ${a?`data-save-project="${n(a.project.id)}"`:"data-create-project"} novalidate>
      <header class="dep-modal-head"><div><h3 class="dep-modal-title">${o}</h3>
        ${t?`<p class="reg-org">所属机构　${n(t)}</p>`:""}</div>
        <button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${Ce("x",16)}</button></header>
      <div class="dep-modal-body"><div class="reg-fields">
        <div class="dep-modal-error" role="alert" data-object-error>${n(e.saveError||a?.error||"")}</div>
        <div><label for="reg-name">项目名称</label><input class="pacom-input" name="pName" id="reg-name" required autofocus autocomplete="off"
          value="${n(e.name)}" aria-describedby="reg-name-error"><p id="reg-name-error" class="reg-error" hidden>请输入项目名称。</p></div>
        <div><label for="reg-type">项目类型</label><select id="reg-type" name="pType" class="pacom-select">${po(cc,e.projectType,"选择主要用途")}</select></div>
        <div role="group" aria-labelledby="reg-region-label"><span id="reg-region-label" class="reg-label">项目所在地</span><div class="reg-region">
          <select name="pProvince" class="pacom-select" aria-label="省级地区">${po(Object.keys(ls),e.province,"省级地区")}</select>
          <select name="pCity" class="pacom-select" aria-label="城市" ${e.province?"":"disabled"}>${po(ls[e.province]??[],e.city,"城市")}</select></div></div>
        <div><label for="reg-address">详细地址</label>${Xr()}${a?hc(e):""}</div>
        <div><label for="reg-tz">项目时区</label><select id="reg-tz" name="pTimezone" class="pacom-select">${po(dc,e.timezone,a&&!e.timezone?"尚未设置":void 0,Dl)}</select></div>
        <div><label for="reg-description">项目说明</label><div class="ws-textarea-shell"><textarea id="reg-description" name="pDescription" rows="2">${n(e.description)}</textarea>
          <button type="button" class="ws-resize" data-space-resize="reg-description" aria-controls="reg-description" aria-label="调整项目说明高度，使用上下方向键"></button></div></div>
        ${Os("project",a?"projCoverUpload":"newProjCover",e.imageUrl,e.filename)}
        ${a?.deleteSection??""}
      </div></div>
      <footer class="dep-modal-foot"><button type="button" class="pacom-btn dep-modal-cancel" data-close-modals>取消</button>
        <span class="reg-submit-wrap"><button type="submit" class="pacom-btn reg-primary" aria-disabled="true" ${a?"disabled":""} aria-describedby="reg-submit-reason">${s}</button><span role="tooltip" id="reg-submit-reason"></span></span></footer>
    </form></dialog>`}function wc(e,t,a,o,s){const r=Z=>e.querySelector(Z),i=r("[name=pName]"),m=r("[name=pType]"),g=r("[name=pProvince]"),v=r("[name=pCity]"),c=r("[name=pAddr]"),f=r("[name=pTimezone]"),$=r("[name=pDescription]"),h=r("[type=submit]"),E=r("[data-object-error]"),x=r("[data-reg-drop]"),b=r("[data-object-image]"),d=r("[data-object-preview] img");let y=!1,V=!1;const ee=o.kind==="edit"?o.project:void 0,de=ee?yc(e,t,re):void 0,fe=r(".reg-position"),pe=r("[data-position-text]");c.value=t.address;function re(){Object.assign(t,{name:i.value,projectType:m.value,province:g.value,city:v.value,address:c.value,timezone:f.value,description:$.value}),de?.sync();const{status:Z,reason:D}=Ol(t,ee);fe.hidden=!Z,pe.textContent=Z;const ue=ee&&Di(t,ee);let q="";y?q=ee?"正在保存项目":"正在创建项目":t.imageRead?q="正在读取图片":t.name.trim()?D?q=D:ue&&!Object.keys(ue).length&&(q="尚无更改"):q="请先填写项目名称",h.setAttribute("aria-disabled",String(!!q)),h.disabled=ee?!!q:y,r("#reg-submit-reason").textContent=q,h.textContent=ee?y?"正在保存…":"保存更改":y?"正在创建…":"创建项目";const C=V&&!t.name.trim();r("#reg-name-error").hidden=!C,i.setAttribute("aria-invalid",String(C))}function B(Z,D,ue=!1){ue&&Z&&!Array.from(g.options).some(C=>C.value===Z)&&g.add(new Option(Z,Z)),g.value=Z;const q=ls[Z]??[];v.innerHTML=po(q,ue||q.includes(D)?D:q.length===1?q[0]:"","城市"),v.disabled=!Z,t.manualTimezone||(f.value=pc(Z))}function le(Z){Z.province&&Object.hasOwn(ls,Z.province)&&B(Z.province,Z.city??""),Z.point?c.value=Z.address??Z.label:c.value="",re()}const oe=ec(e,t.position,a,()=>({province:g.value,city:v.value}),{apply:le,snapshot:()=>({province:g.value,city:v.value,address:c.value,timezone:f.value}),restore:Z=>{B(Z.province,Z.city,!0),c.value=Z.address,t.manualTimezone||(f.value=Z.timezone)}},re,s,de);g.onchange=()=>{B(g.value,""),oe.regionChanged(),re()},v.onchange=()=>{oe.regionChanged(),re()},f.onchange=()=>{t.manualTimezone=!0,re()},e.addEventListener("input",re),e.addEventListener("change",re),ql(e),wl(e,s);function be(){t.imageUrl?d.src=t.imageUrl:d.removeAttribute("src"),d.hidden=!t.imageUrl,r("[data-remove-photo]").hidden=!t.imageUrl,x.classList.toggle("reg-has-image",!!t.imageUrl);const Z=t.imageUrl?"更换图片":"上传图片";r("[data-upload-caption]").textContent=Z,b.setAttribute("aria-label",Z),r("[data-image-caption]").textContent=t.filename||"支持 JPG、PNG、WebP"}const se=r("[data-image-status]");function Ue(){const Z=t.imageRead;se.textContent=Z?"正在读取图片…":t.imageError||"",Z&&Z.then(()=>{s.aborted||t.imageRead||(be(),se.textContent=t.imageError||"",re())})}function Ze(Z){if(!(!Z||y)){if(t.imageRead=void 0,t.imageError="",!["image/jpeg","image/png","image/webp"].includes(Z.type))t.imageError="请选择 JPG、PNG 或 WebP 图片。";else{const D=Qo(Z,1400,.82).then(ue=>{t.imageRead===D&&(t.imageUrl=ue,t.filename=Z.name)},ue=>{t.imageRead===D&&(t.imageError=ue instanceof Error?ue.message:"无法读取图片，请重新选择。")}).finally(()=>{t.imageRead===D&&(t.imageRead=void 0)});t.imageRead=D}Ue(),re()}}$l(e,()=>y,Ze),r("[data-remove-photo]").onclick=()=>{t.imageRead=void 0,t.imageError="",t.imageUrl=t.filename=void 0,be(),se.textContent="",re(),b.focus({preventScroll:!0})},e.onsubmit=async Z=>{if(Z.preventDefault(),y||t.imageRead)return;if(V=!0,re(),h.getAttribute("aria-disabled")==="true"){t.name.trim()?t.position.open?r("[data-map-canvas]").focus():t.manual?r("[data-manual-position] > summary").focus():r("[data-map-toggle]").focus():i.focus();return}const D=e.ownerDocument.activeElement;y=!0,t.saveError=E.textContent="",re(),e.setAttribute("aria-busy","true"),e.inert=!0;try{if(o.kind==="edit"){const ue=Di(t,o.project,new Date().toISOString());ue&&Object.keys(ue).length&&await o.save(ue)}else{const ue=$c(t);ue&&await o.save(ue)}}catch(ue){s.aborted||(t.saveError=E.textContent=ue instanceof Error?ue.message:"提交失败，请重试。",E.scrollIntoView({block:"nearest"}))}finally{s.aborted||(y=!1,e.removeAttribute("aria-busy"),e.inert=!1,re(),D instanceof HTMLElement&&e.contains(D)&&D.focus({preventScroll:!0}))}},be(),Ue(),re()}function Nl(e,t){const a=e.viewScope.level==="all-projects"&&e.tree.projects.find(o=>o.id===t.projectId);return[a&&a.name,t.name].filter(Boolean).join(" / ")}function Sc(e,t){const a=t==="device"?"新增设备":"新建分组",o=ds(e.tree,e.viewScope).map(s=>{const r=e.sortedBuildingFloors(s.id).reverse();return r.length?`<optgroup label="${n(Nl(e,s))}">
      ${r.map(i=>`<option value="${n(i.id)}">${n(s.name+" / "+i.name)}</option>`).join("")}
    </optgroup>`:""}).join("");return`<dialog class="dep-modal-scrim" data-modal-scrim aria-label="${a}">
    <form class="dep-modal-card dep-modal-card--sm" data-target-floor-form>
      <div class="dep-modal-head">
        <h3 class="dep-modal-title">${a}</h3>
        <button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${Ce("x",16)}</button>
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
  </dialog>`}function xc(e,t){const a=ds(e.tree,e.viewScope),o=e.activeNav==="device_marking"?"选择楼层，在对应图纸上标记设备。":e.activeNav==="device_groups"?"选择楼层，查看设备分组。":"选择楼层，查看设备网络和同步状态。";function s(r){const i=e.buildingDevicesByFloor.get(r.id)??[];if(e.activeNav==="device_groups"){const m=t.get(r.id);return m===void 0?"分组信息未提供":`${m} 个分组`}if(e.activeNav==="device_network"){const m=i.filter(g=>g.category==="gateway").length;return i.length?`${m} 网关 · ${i.length-m} 末端`:"暂无设备"}return r.plan?i.length?`${i.filter(m=>m.planPoint).length} / ${i.length} 台已标记`:"已传图 · 暂无设备":"待上传楼层图"}return`<section class="dep-floor-directory" aria-label="按楼宇选择楼层"><h3>选择楼层</h3><p class="pacom-row-sub">${o}</p>
    ${a.map(r=>{const i=e.sortedBuildingFloors(r.id).reverse();return`<section class="dep-directory-building"><header><h4>${n(Nl(e,r))}</h4><span>${i.length} 个楼层</span></header>
        ${i.length?`<div class="dep-directory-floors">${i.map(m=>{const g=s(m);return`<button type="button" data-deploy-floor="${n(m.id)}" aria-label="${n(Oa(e.tree,m.id,!0))}，${n(g)}">
            <strong>${n(m.name)}</strong><small>${n(g)}</small></button>`}).join("")}</div>`:'<p class="pacom-row-sub">尚无可用楼层</p>'}</section>`}).join("")}
    ${a.length?"":'<p class="pacom-empty-state">当前范围尚无可用楼宇</p>'}</section>`}function Ul(e,t,a){const o=(s,r)=>`<button type="button" data-rail-scroll="${s}" aria-label="${r}">${Ce("chevron-down",12)}</button>`;return`<nav class="dep-floor-rail" aria-label="楼层选择器">${o("up","向上滚动楼层")}<div class="dep-rail-scroll"><div class="dep-rail-list" role="group" aria-label="选择楼层"><span class="dep-rail-slider" aria-hidden="true"></span>${e.map(s=>`<button type="button" data-${a}="${n(s.id)}" data-rail-pick aria-label="${n(s.name)}" aria-pressed="${s.id===t}" tabindex="${s.id===t?0:-1}">${n(s.name.replace(/^(\d+)F$/i,"$1"))}</button>`).join("")}</div></div>${o("down","向下滚动楼层")}</nav>`}function kc(e,t){const a=e.location;if(!a?.confirmed||!xo(a)||!Yn(a.crs))return null;const o="".trim();if(!o)return null;const s=a.crs;if(o.includes("{lng}")||o.includes("{lat}"))return o.replaceAll("{lng}",encodeURIComponent(String(a.lng))).replaceAll("{lat}",encodeURIComponent(String(a.lat))).replaceAll("{name}",encodeURIComponent(e.name)).replaceAll("{crs}",encodeURIComponent(s));const r=o.includes("?")?"&":"?",i=new URLSearchParams({lng:String(a.lng),lat:String(a.lat),name:e.name,crs:s});return`${o}${r}${i}`}function Ti(e,t,a=1){if(!e.naturalWidth||!e.naturalHeight||!t.clientHeight||!t.clientWidth)return;const o=.85*a*Math.min(t.clientWidth/e.naturalWidth,t.clientHeight/e.naturalHeight);e.style.width=`${e.naturalWidth*o}px`,e.style.height="auto",e.dataset.fitReady="true"}function Ic(e,t){const a=e.querySelector(".dep-floor-workbench"),o=e.querySelector('[data-role="dep-stage"]'),s=e.querySelector(".dep-floor-rail"),r=s?.querySelector(".dep-rail-scroll"),i=Array.from(s?.querySelectorAll("[data-rail-pick]")??[]),m=i.find(x=>x.getAttribute("aria-pressed")==="true"),g=s?.querySelector(".dep-rail-slider");if(!a&&!o&&!s)return()=>{};g&&t.sliderY!==void 0&&(g.style.transition="none",g.style.transform=`translateY(${t.sliderY}px)`,g.getBoundingClientRect(),g.style.transition="");function v(){if(m&&g&&(t.sliderY=m.offsetTop+(m.offsetHeight-32)/2,g.style.transform=`translateY(${t.sliderY}px)`),a){a.classList.toggle("is-detail-closed",!t.detail);const b=a.querySelector(".dep-fit-area");b&&a.querySelectorAll(".dep-zone-image img,.dep-boundary-map img").forEach(d=>Ti(d,b,t.floorZoom))}const x=o?.querySelector(".pacom-plan-img");x&&o&&Ti(x,o)}function c(x){if(!r)return;const b=r.getBoundingClientRect(),d=x.getBoundingClientRect();d.top<b.top?r.scrollTop+=d.top-b.top:d.bottom>b.bottom&&(r.scrollTop+=d.bottom-b.bottom)}s?.addEventListener("keydown",x=>{if(!(x.target instanceof HTMLButtonElement))return;const b=i.indexOf(x.target);if(b<0)return;const d={ArrowUp:b-1,ArrowDown:b+1,Home:0,End:i.length-1}[x.key];if(d===void 0)return;x.preventDefault();const y=i[Math.max(0,Math.min(d,i.length-1))];i.forEach(V=>{V.tabIndex=V===y?0:-1}),y.focus({preventScroll:!0}),c(y)}),s?.querySelectorAll("[data-rail-scroll]").forEach(x=>x.onclick=()=>r?.scrollBy({top:(x.dataset.railScroll==="up"?-1:1)*Math.max(44,(r?.clientHeight??88)-44),behavior:"smooth"})),e.querySelectorAll("[data-spatial-zoom]").forEach(x=>x.onclick=()=>{t.floorZoom=x.dataset.spatialZoom==="reset"?1:Math.min(3,Math.max(.4,Math.round((t.floorZoom+Number(x.dataset.spatialZoom))*10)/10)),v()});const f=a?.querySelector("[data-floor-inspector]"),$=()=>{f&&(f.textContent=t.detail?"收起详情":"展开详情",f.setAttribute("aria-expanded",String(t.detail)))};f&&(f.onclick=()=>{t.detail=!t.detail,$(),v()},$());const h=new ResizeObserver(v);[a,a?.querySelector(".dep-fit-area"),o,r].forEach(x=>{x&&h.observe(x)});const E=new MutationObserver(()=>v());return a&&E.observe(a,{childList:!0,subtree:!0}),e.addEventListener("load",v,!0),v(),m&&c(m),()=>{h.disconnect(),E.disconnect(),e.removeEventListener("load",v,!0)}}function jc(){return`<div class="dep-spatial-tools" aria-label="画布工具"><button type="button" data-spatial-zoom="reset" aria-label="复位视角">${Ce("rotate-ccw",16)}</button><i aria-hidden="true"></i><button type="button" data-spatial-zoom="0.2" aria-label="放大">${Ce("plus",16)}</button><button type="button" data-spatial-zoom="-0.2" aria-label="缩小">${Ce("minus",16)}</button></div>`}function ln(e,t,a="layers",o="deployment",s=e){const r=o==="home"?"data-go-create-first-project":"data-open-new-proj";return`<section class="dep-first-project" aria-label="项目空状态">
    <span class="dep-first-icon" aria-hidden="true">${Ce(a,20)}</span>
    <h3>${s?"尚无项目":"暂无可访问的项目"}</h3>
    <p>${e?"创建项目后，即可创建楼宇并配置楼层。":"请联系机构管理员开通项目访问权限。"}</p>
    ${e&&t?`<button type="button" class="pacom-btn" ${r}="1">${Ce("plus",16)} 创建项目</button>`:o==="home"&&!e?'<button type="button" class="pacom-btn" data-go-account>查看账号与权限</button>':""}
  </section>`}function Vl(e,t=e.floorDevices){if(!t.length)return'<p class="pacom-empty-state">当前范围没有匹配设备</p>';const a=new Map(e.floorDevices.map(r=>[r.id,r])),o=new Set(t.map(r=>r.category==="gateway"?r.id:r.hardwareBinding?.gatewayId??"")),s=r=>{const i=va(r.connectivity,!!r.hardwareBinding),m=r.hardwareBinding,g=[e.tree.projects.find(v=>v.id===r.projectId)?.name,e.tree.buildings.find(v=>v.id===r.buildingId)?.name,e.tree.floors.find(v=>v.id===r.floorId)?.name].filter(Boolean).join(" / ");return`<button type="button" class="dep-graph-node" data-topo-jump="${n(r.id)}"><strong>${n(r.name)}</strong>${r.category==="gateway"?`<small>${n(g)}</small>`:""}<span>${n(e.getZoneLabel(r.logicalZoneId))} · ${n(i.label)}</span><small>${n(m?[m.protocol.toUpperCase(),m.networkAddress,m.portOrChannel].filter(Boolean).join(" / "):"待绑定")}</small></button>`};return`<div class="dep-binding-graph" aria-label="当前设备硬件绑定">${[...o].map(r=>{const i=a.get(r),m=t.filter(g=>g.category!=="gateway"&&(g.hardwareBinding?.gatewayId??"")===r);return`<div class="dep-graph-branch"><div class="dep-graph-root">${i?s(i):'<span class="dep-unknown-node">上游网关待登记</span>'}</div><ul class="dep-graph-targets">${m.map(g=>`<li data-binding-to="${n(g.id)}" class="${g.connectivity==="offline"?"is-offline":""}">${s(g)}</li>`).join("")}</ul></div>`}).join("")}</div>`}function fs(e,t,a,o){return`<div class="dep-review-switch" role="group" aria-label="${n(e)}">${a.map(([s,r])=>`<button type="button" data-${t}="${n(s)}" aria-pressed="${s===o}">${n(r)}</button>`).join("")}</div>`}function Ri(e,t,a){return e?t?"":`disabled title="${n(a)}"`:'disabled title="当前角色为只读权限"'}function Ec(e){const{tree:t,canEdit:a,caps:o,viewScope:s}=e;if(!t.projects.length)return ln(a,o.spatial,"plug");const r=Nn(e.connections,s,e.session.scope),i=s.level==="all-projects"?t.projects.length:1,m=i-e.unreadConnectionProjects,g=e.unreadConnectionProjects>0,v=g?`<div class="pacom-alert-banner" role="status">已读取 ${m} / ${i} 个项目的通道。${m?"下方为已读取项目的小计。":"当前无法确定通道和点位数量。"} <button type="button" class="pacom-btn" data-retry-connections>重新读取</button></div>`:"",c=B=>[t.projects.find(le=>le.id===B.projectId)?.name,t.buildings.find(le=>le.id===B.buildingId)?.name,t.floors.find(le=>le.id===B.floorId)?.name].filter(Boolean).join(" / "),f=B=>n(Fr(B,s.level==="floor"?t.floors.find(le=>le.id===B.floorId)?.name:void 0)),$=e.connSearch.trim().toLowerCase(),h=r.filter(B=>(e.connStatusFilter==="all"||(e.connStatusFilter==="attention"?is(B):e.connStatusFilter===B.status))&&[B.name,B.protocol,B.endpoint,c(B)].some(le=>le.toLowerCase().includes($))),E=r.filter(is),x=h.find(B=>B.id===e.expandedConnId),b=[...e.buildingDevicesByFloor.values()].flat(),d=Ri(a,o.manageConnections,"接入服务尚未提供编辑能力"),y=Ri(a,e.canDiagnose,"诊断服务尚未接通"),V=B=>{const le=bc(B,b);return le.length?le.map(oe=>`<div class="pacom-setting-row"><div><strong>${n(oe.pointName)}</strong><div>${n(oe.deviceName)} · ${n(oe.value)} · ${n(oe.lastSeen||"暂无采样时间")}${oe.quality==="delayed"?" · 过期":""}</div></div>${oe.deviceId?`<button class="pacom-btn" data-conn-jump-dev="${n(oe.deviceId)}" data-conn-jump-floor="${n(b.find(be=>be.id===oe.deviceId)?.floorId??"")}">定位设备</button>`:""}</div>`).join(""):'<p class="pacom-row-sub">尚无点位映射</p>'},ee=B=>`<div class="dep-conn-ops"><button type="button" class="pacom-btn" data-ping-conn="${n(B.id)}" ${y}>测通</button><button class="pacom-btn" data-toggle-conn-row-menu="${n(B.id)}" aria-label="更多通道操作" aria-expanded="${e.connMenuOpenId===B.id}">更多</button>${e.connMenuOpenId===B.id?`<div class="dep-conn-actions"><button class="pacom-btn" data-copy-endpoint="${n(B.id)}" data-endpoint-val="${n(B.endpoint)}">复制端点</button><button class="pacom-btn" data-edit-conn="${n(B.id)}" ${d}>编辑</button><button class="pacom-btn" data-del-conn="${n(B.id)}" ${d}>删除</button></div>`:""}</div>`,de=B=>`<span class="pacom-badge ${Jo[B.status]?.cls}">${Jo[B.status]?.label??"未知"}</span>`,fe=B=>r.reduce((le,oe)=>le+oe[B],0),pe=`<div class="pacom-table-wrap dep-conn-table-wrap"><table class="pacom-table"><thead><tr><th>通道</th><th>协议</th><th>端点</th><th>登记点数</th><th>状态</th><th>操作</th></tr></thead><tbody>${h.map(B=>`<tr><td><strong>${f(B)}</strong>${s.level!=="floor"?`<small>${n(c(B))}</small>`:""}</td><td>${n(B.protocol.toUpperCase())}</td><td>${n(B.endpoint)}</td><td>${B.collectedPoints} 采集 / ${B.calculatedPoints} 计算</td><td>${de(B)}</td><td><button class="pacom-btn" data-expand-conn="${n(B.id)}" aria-expanded="${x?.id===B.id}">点位</button>${ee(B)}</td></tr>${x?.id===B.id?`<tr class="pacom-table-detail-row"><td colspan="6">${V(B)}</td></tr>`:""}`).join("")}</tbody></table></div>`,re=`<div class="dep-review-split"><div class="dep-connection-graph">${h.map(B=>{const le=b.find(oe=>oe.id===B.gatewayId);return`<div class="dep-channel-path" data-channel="${n(B.id)}" data-state="${n(B.status)}"><span class="dep-graph-node ${le?"":"is-unknown"}">${n(le?.name??"网关映射待建立")}</span><i></i><button class="dep-graph-node" data-select-topo-conn="${n(B.id)}" aria-pressed="${x?.id===B.id}"><strong>${f(B)}</strong><small>${n(B.protocol.toUpperCase())} · ${n(B.endpoint)}</small>${de(B)}</button><i></i><span class="dep-graph-node ${B.pointMappings?.length?"":"is-unknown"}">${B.pointMappings?.length?`已映射 ${B.pointMappings.length} 个点位`:"点位映射待建立"}</span></div>`}).join("")}</div>${x?`<aside class="dep-review-detail"><button class="pacom-btn dep-close-detail" data-expand-conn="${n(x.id)}" aria-label="关闭通道详情">×</button><h3>${f(x)}</h3><p>${n(c(x))}</p><p>端点　${n(x.endpoint)}</p><p>最近心跳　${n(x.lastHeartbeatAt||"暂无记录")}</p>${V(x)}${ee(x)}${a?"":"<p>只读权限，可查看通道和点位。</p>"}</aside>`:""}</div>`;return`${v}<div class="dep-summary-strip"><span>通道连通 <b>${m?`${r.filter(B=>B.status==="connected").length} / ${r.length}`:"未知"}</b></span><span>登记采集点 <b>${m?fe("collectedPoints"):"未知"}</b></span><span>登记计算点 <b>${m?fe("calculatedPoints"):"未知"}</b></span></div>
    ${E.length?`<div class="dep-issue-line">${E.length} 条连接需检查 <button class="pacom-btn" data-inspect-connection="${n(E[0].id)}">查看异常连接</button></div>`:""}
    <div class="dep-review-toolbar">${fs("接入视图","conn-view",[["list","清单"],["topology","拓扑"]],e.connViewMode)}<input class="pacom-input" type="search" data-conn-search placeholder="搜索通道或端点" aria-label="搜索通道或端点" value="${n(e.connSearch)}"><select class="pacom-select" data-conn-status-filter aria-label="通道状态">${["all","attention","connected","degraded","disconnected","pending"].map(B=>`<option value="${B}" ${e.connStatusFilter===B?"selected":""}>${B==="attention"?"异常（降级或断开）":Jo[B]?.label??"全部状态"}</option>`).join("")}</select></div>
    ${h.length?e.connViewMode==="list"?pe:re:`<div class="pacom-empty-state">${m?g?"已读取的结果中没有匹配通道":"当前范围没有匹配通道":"通道列表暂时不可用"}</div>`}`}function $n(e){const t=e.viewScope;return ds(e.tree,t).flatMap(o=>e.sortedBuildingFloors(o.id).slice().reverse()).filter(o=>e.session.scope.allowedFloorIds.includes(o.id)&&(t.level!=="floor"||o.id===t.floorId))}function Bi(e){const t=e.viewScope;return t.level==="all-projects"?"全部授权项目":[e.tree.projects.find(a=>a.id===t.projectId)?.name,t.level!=="project"&&e.tree.buildings.find(a=>a.id===t.buildingId)?.name,t.level==="floor"&&e.tree.floors.find(a=>a.id===t.floorId)?.name].filter(Boolean).join(" / ")}function Lc(e){const{tree:t,caps:a}=e,o=e.canEdit&&!e.session.scope.allowedZoneIds?.length;if(t.projects.length===0)return ln(o,a.spatial,"clipboard-check");const s=$n(e),r=q=>Oa(t,q,e.viewScope.level==="all-projects"),i=e.buildingDeliveries.filter(q=>s.some(C=>C.id===q.floorId)),m=new Map(s.map(q=>[q.id,Zn(e,q.id)])),g=s.filter(q=>!m.get(q.id)?.deferred),v=s.length-g.length,c=g.filter(q=>!!q.plan).length,f=g.filter(q=>m.get(q.id)?.deviceLoadState==="loaded"),$=g.length-f.length,h=f.flatMap(q=>e.buildingDevicesByFloor.get(q.id)??[]),E=h.filter(q=>!!q.planPoint).length,x=h.filter(q=>q.connectivity==="online").length,b=h.filter(q=>q.physicalInstalled&&!!q.hardwareBinding).length,d=f.filter(q=>m.get(q.id)?.deviceCount),y=d.filter(q=>e.edgeSyncByFloor[q.id]?.lastSyncedAt&&!e.edgeSyncByFloor[q.id]?.dirty).length,V=d.filter(q=>!!m.get(q.id)?.fttRecord).length,ee=f.filter(q=>!m.get(q.id)?.deviceCount),de=`${d.length} 层已有登记设备 · ${ee.length} 层待登记`,fe=$?[f.length?`已读 ${f.length} 层中，${de}`:"设备登记状态待核实",`${$} 层读取失败/无权`].join(" · "):de,pe=new Map(s.map(q=>[q.id,Pl(e,q.id,m.get(q.id))])),re=g.filter(q=>pe.get(q.id)?.curDelivery?.status==="delivered").length,B=g.filter(q=>pe.get(q.id)?.curDelivery?.status==="frozen").length,le=g.filter(q=>m.get(q.id)?.readyForFormalFreeze&&!pe.get(q.id)?.curDelivery).length,oe=[];le>0&&oe.push(`待冻结 ${le} 层`),B>0&&oe.push(`待签收 ${B} 层`),re>0&&oe.push(`已交付 ${re} 层`);const be=e.acceptanceFilter,se=be==="active"?d:be==="pending"?ee:s,Ue=[["底图",c,g.length,"层"],["设备标记",E,h.length,"台"],["现场核验",b,h.length,"台"],["设备在线",x,h.length,"台"],["边缘同步",y,d.length,"层"],["全层自检",V,d.length,"层"],["签收交付",re,g.length,"层"]],Ze=d.flatMap(q=>(e.buildingDevicesByFloor.get(q.id)??[]).flatMap(C=>{const W=C.planPoint?!C.hardwareBinding||!C.physicalInstalled?"待绑定或复核":C.connectivity!=="online"?"待恢复连接":"":"待标记";return W?[{floor:q,device:C,problem:W}]:[]})),Z=d.find(q=>!pe.get(q.id)?.curDelivery)??d.find(q=>pe.get(q.id)?.curDelivery?.status==="frozen")??g[0],D=()=>{if(!Z)return"";const q=n(Z.id),C=(We,at)=>`<div class="dep-issue-line"><span>下一步 · ${n(r(Z.id))}</span><button class="pacom-btn pacom-btn--primary" ${at}>${n(We)}</button></div>`,W=m.get(Z.id),J=pe.get(Z.id)?.curDelivery;if(W.deviceLoadState!=="loaded")return W.deviceLoadState==="forbidden"?'<p class="pacom-row-sub">当前账号无权读取设备，请联系项目管理员。</p>':C("重新读取设备",'data-refresh-dep="1"');if(J?.status==="delivered")return"";if(J)return C("查看交付快照",`data-open-snapshot="${n(J.batch.id)}"`);if(!o)return"";if(!W.hasPlan||W.blockers.some(We=>We.includes("边界")||We.includes("轮廓")))return C("查看楼层配置",`data-matrix-nav="project_config" data-matrix-floor="${q}"`);if(W.planAlert)return C("核对换图点位",`data-matrix-nav="device_marking" data-matrix-floor="${q}"`);const ve=Ze.find(We=>We.floor.id===Z.id);return ve?C(`处理 ${ve.device.name}`,`data-matrix-nav="device_marking" data-matrix-floor="${q}" data-matrix-device="${n(ve.device.id)}"`):W.deviceCount?W.syncDirty?C("检查边缘同步",`data-matrix-nav="device_network" data-matrix-floor="${q}"`):!W.fttRecord&&e.canDiagnose?C("执行全层自检",`data-floor-ftt="${q}"`):W.readyForFormalFreeze?C("冻结本层基线",`data-open-freeze-floor="${q}"`):"":C("登记设备",`data-matrix-nav="device_marking" data-matrix-floor="${q}"`)},ue=e.batchFttResult&&s.some(q=>q.id===e.batchFttResult?.floorId)&&!e.planChangeAlerts[e.batchFttResult.floorId]&&!e.edgeSyncByFloor[e.batchFttResult.floorId]?.dirty&&(e.batchFttResult.failed>0||e.floorFttRecords[e.batchFttResult.floorId])?e.batchFttResult:null;return`
    <div class="dep-review-toolbar"><span class="dep-range-summary">${new Set(s.map(q=>q.buildingId)).size} 栋楼宇 · ${s.length} 个楼层</span>${fs("配置进度视图","progress-view",[["checks","配置进度"],["history","交付与签收"]],e.progressView)}</div>
    ${e.progressView==="checks"?`
    <div class="dep-progress-card"><h3>本期部署进度</h3><p class="pacom-row-sub">本期纳入 ${g.length} 层 · 暂缓 ${v} 层 · ${fe}</p>
    <div class="dep-progress-steps">${Ue.map(([q,C,W,J])=>{const ve=$>0&&q!=="底图",We=ve?f.length&&W&&q!=="签收交付"?`已读 ${C} / ${W} ${J} · 部分楼层未读取`:"数据未读全":W?`${C} / ${W} ${J}`:"不适用";return`<div><span>${q}</span><strong>${We}</strong>${W&&!ve?`<progress aria-label="${q}" value="${C}" max="${W}"></progress>`:""}</div>`}).join("")}</div>
    </div>
    ${e.viewScope.level==="floor"?D():""}
    ${Ze.length?`<section class="dep-section-card"><h3>待处理设备 <span class="pacom-row-sub">${Ze.length} 台</span></h3>${Ze.map(({floor:q,device:C,problem:W})=>`<button class="dep-blocker-row" data-matrix-nav="device_marking" data-matrix-floor="${n(q.id)}" data-matrix-device="${n(C.id)}"><strong>${n(C.name)}</strong><span>${n(r(q.id))} · ${W}</span>${Ce("chevron-right",14)}</button>`).join("")}</section>`:""}
    ${ue?`<div class="pacom-banner ${ue.failed===0?"pacom-banner--ok":"pacom-banner--critical"}">
            <div class="pacom-banner-text">
              <span class="pacom-banner-title">最近全层自检（${e.isDemoMode?"演示模拟回读":"FTT"} ｜ ${n(ue.floorName)} ｜ ${ue.ranAt}）</span>
              <span class="pacom-banner-sub">通过 ${ue.passed}/${ue.total} 台${ue.failedNames.length?` ｜ 异常：${n(ue.failedNames.join("、"))}`:e.isDemoMode?" ｜ 演示环境验证通过，允许正式冻结":" ｜ 已完成状态回读与安全复位"}</span>
            </div>
            <button type="button" class="pacom-drawer-close" data-dismiss-ftt="1" aria-label="关闭自检提示">${Ce("x",14)}</button>
          </div>`:""}

    <section class="pacom-section">
      <div class="pacom-section-head">
        <div>
          <h2 class="pacom-section-title">楼层部署明细</h2>
          <span class="pacom-row-sub">${oe.length>0?`当前验收进展：${oe.join(" ｜ ")} ｜ `:""}选择楼层对应工序可继续配置。</span>
        </div>
        <div class="pacom-tabs" role="tablist" aria-label="验收楼层筛选">
          ${[["all","全部楼层",s.length],["active","已登记设备",d.length],["pending","待登记设备",ee.length]].map(([q,C,W])=>{const J=q==="all"||!$?W:f.length?`已读 ${W}`:"待核实";return`<button type="button" class="pacom-tab" role="tab" aria-selected="${be===q}" id="dep-accept-tab-${q}" aria-controls="dep-accept-floor-panel" data-acc-filter="${q}">${C} ${J}</button>`}).join("")}
        </div>
      </div>

          <div class="pacom-table-card" role="tabpanel" id="dep-accept-floor-panel" aria-labelledby="dep-accept-tab-${be}">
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
                  ${se.length===0?`<tr><td colspan="7"><div class="pacom-empty-state" style="padding:32px 16px;">${$&&be!=="all"?"<strong>已读范围内暂无匹配楼层</strong><span>切换至全部楼层可查看尚未核实的记录。</span>":"<strong>当前筛选无楼层</strong><span>可切换至全部楼层，或在项目配置中创建楼宇和楼层。</span>"}</div></td></tr>`:se.map(q=>{const C=e.buildingDevicesByFloor.get(q.id)??[],W=t.zones.filter(Y=>Y.floorId===q.id),J=m.get(q.id),ve=C.some(Y=>Y.connectivity!=="online"&&!on(Y)),We=ve?"device_list":"device_network",at=pe.get(q.id),K=at.curDelivery,me=e.buildingDeliveries.find(Y=>Y.floorId===q.id&&Y.status!=="draft"),$e=at.label,ne=at.cls,G=a.deferredFloors&&!K;return`
                              <tr style="${J.deferred?"opacity:0.65;":""}">
                                <td>
                                  <div class="dep-matrix-floor-head">
                                    <strong>${n(r(q.id))}</strong>
                                    <span class="pacom-row-sub">${q.areaSqm?`${q.areaSqm} m²`:"待补面积"}</span>
                                  </div>
                                  ${at.currentVersionTag?`<div class="pacom-row-sub dep-nowrap">${n(at.currentVersionTag)}</div>`:me?`<div class="pacom-row-sub dep-nowrap">历史 ${n(me.versionTag)}</div>`:""}
                                </td>
                                <td>
                                  <button type="button" class="dep-matrix-btn" data-matrix-nav="project_config" data-matrix-floor="${n(q.id)}">
                                    <span class="pacom-dot ${J.planAlert?"pacom-dot--warning":J.hasPlan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                    <span>${J.planAlert?"换图待核对":J.hasPlan?`已传图 ｜ ${W.length} 区`:"待传底图"}</span>
                                  </button>
                                </td>
                                <td>
                                  ${J.deviceLoadState!=="loaded"?`<span class="pacom-row-sub" style="color:var(--pacom-status-critical);">${J.deviceLoadState==="forbidden"?"无权查看":"读取失败"}</span>`:`<button type="button" class="dep-matrix-btn" data-matrix-nav="device_marking" data-matrix-floor="${n(q.id)}">
                                        <span class="pacom-dot ${C.length>0&&J.placedCount===C.length&&!J.planAlert?"pacom-dot--online":C.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${C.length>0?`${J.placedCount}/${C.length}`:o?"登记设备":"暂无设备"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  ${J.deviceLoadState!=="loaded"?'<span class="pacom-row-sub">—</span>':`<button type="button" class="dep-matrix-btn" ${C.length?"":"disabled"} data-matrix-nav="${We}" data-matrix-floor="${n(q.id)}" ${ve?'data-matrix-offline="1"':""}>
                                        <span class="pacom-dot ${C.length>0&&J.onlineCount===C.length?"pacom-dot--online":C.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${C.length>0?`${J.onlineCount}/${C.length}`:"—"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  ${J.deviceLoadState!=="loaded"?'<span class="pacom-row-sub">—</span>':`<button type="button" class="dep-matrix-btn" ${C.length?"":"disabled"} data-matrix-nav="device_list" data-matrix-floor="${n(q.id)}">
                                        <span class="pacom-dot ${C.length>0&&J.boundVerifiedCount===C.length?"pacom-dot--online":C.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${C.length>0?`${J.boundVerifiedCount}/${C.length}`:"—"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  <span class="pacom-badge ${ne}" title="${n(J.blockers.join("；"))}">${$e}</span>
                                </td>
                                <td>
                                  <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                    ${G?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-toggle-defer-floor="${n(q.id)}" data-defer-next="${J.deferred?"0":"1"}" ${o?"":'disabled title="当前角色为只读权限"'}>${J.deferred?"恢复纳入":"暂缓本期"}</button>`:""}
                                    ${!J.deferred&&C.length>0?`
                                        <button type="button" class="pacom-btn pacom-btn--sm" data-floor-ftt="${n(q.id)}" ${!o||!e.canDiagnose||J.blockers.some(Y=>!Y.includes("FTT"))?`disabled title="${n(J.blockers.filter(Y=>!Y.includes("FTT")).join("、")||"当前无法执行自检")}"`:""}>自检</button>
                                        ${K?.status==="delivered"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${n(K.batch.id)}">查看交付</button>`:K?.status==="frozen"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${n(K.batch.id)}">${an(e,K.batch).canSignOff&&a.signOffDelivery?"去签收":"查看快照"}</button>`:`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-freeze-floor="${n(q.id)}" ${o?"":'disabled title="当前角色为只读权限"'}>${J.readyForFormalFreeze?"冻结":"留档"}</button>`}`:""}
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
              ${i.length===0?'<tr><td colspan="6"><div class="pacom-empty-state" style="padding:28px 16px;"><strong>当前范围暂无交付冻结或阶段留档记录</strong><span>完成设备核验与全层自检后，可从配置进度冻结当前楼层。</span></div></td></tr>':i.map(q=>{const C=r(q.floorId),W=an(e,q),J=e.deliverySnapshotMetaMap[q.id];return`
                          <tr style="${W.superseded?"opacity:0.72;":""}">
                            <td>
                              <div style="font-weight:450;">${n(q.versionTag)}</div>

                            </td>
                            <td>${n(C)}</td>
                            <td><strong>${q.verifiedCount}</strong> / ${q.deviceCount} 台</td>
                            <td>
                              <div>${n(q.frozenBy)}${W.isRejected&&J?.rejectedBy?` → ${n(J.rejectedBy)}退回`:""}</div>
                              <div class="pacom-row-sub">${n(q.note??"—")}</div>
                            </td>
                            <td><span class="pacom-badge ${W.badgeCls}">${W.badgeLabel}</span><div class="pacom-row-sub">${W.actionLabel} · ${n(W.validityLabel)}</div>${q.status==="frozen"&&(W.missingEvidence||W.superseded)?"<strong>历史冻结 · 当前不可签收</strong>":""}</td>
                            <td>
                              <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                ${W.canSignOff&&a.signOffDelivery?`<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" data-open-snapshot="${n(q.id)}">去签收</button>`:`<button type="button" class="pacom-btn pacom-btn--sm" data-open-snapshot="${n(q.id)}">${q.status==="delivered"?"查看交付":"查看快照"}</button>`}
                              </div>
                            </td>
                          </tr>`}).join("")}
            </tbody>
          </table>
        </div>
      </div>
    </section>`}
  `}function Pi(e,t){if(!(t instanceof HTMLElement)||!e.contains(t))return;const a=[...t.attributes].find(s=>s.name==="name"||s.name.startsWith("data-"))??[...t.attributes].find(s=>["id","aria-label","type"].includes(s.name));if(!a)return;const o=`${t.localName}[${CSS.escape(a.name)}="${CSS.escape(a.value)}"]`;return{selector:o,index:[...e.querySelectorAll(o)].indexOf(t)}}function Fs(e,t){const a=t&&e.querySelectorAll(t.selector)[t.index];return!a||a.matches(":disabled")||!a.getClientRects().length?!1:(a.focus({preventScroll:!0}),a===document.activeElement)}function Cc(e){const t=new Map,a=()=>[...e.querySelectorAll("dialog[data-modal-scrim], dialog[data-lightbox-scrim]")],o=s=>s?.getAttribute("aria-label")??"";return function(){const r=a().filter(h=>h.open),i=r.at(-1),m=document.activeElement,g=Pi(i??e,m),v=m?.closest('[role="tab"]')?.closest('[role="tablist"]')?.getAttribute("aria-label"),c=m?.closest("[popover]")?.id,f=c?e.querySelector(`[popovertarget="${CSS.escape(c)}"]`):m?.closest('[role="menu"]')?.closest(".dep-l2-more-wrap")?.querySelector("[data-toggle-l2-more]"),$=Pi(e,f??null);return function(){if(!e.isConnected)return;const E=a(),x=E.at(-1),b=i&&!E.some(y=>o(y)===o(i)),d=b?t.get(o(i)):void 0;for(const y of r)E.some(V=>o(V)===o(y))||t.delete(o(y));x&&!r.some(y=>o(y)===o(x))&&t.set(o(x),$??g);for(const y of E)r.some(V=>o(V)===o(y))&&y.setAttribute("data-redrawn",""),y.showModal();if(x){if(b&&Fs(x,d)||o(x)===o(i)&&Fs(x,g))return;(x.querySelector('[autofocus], input:not(:disabled):not([type="hidden"]):not([type="file"]):not([type="checkbox"]):not([type="radio"]), select:not(:disabled), textarea:not(:disabled)')??x.querySelector("button:not(:disabled)"))?.focus({preventScroll:!0})}else b?Fs(e,d)||(e.querySelector("[data-open-new-proj]:not(:disabled)")??e.querySelector("[data-project-config-heading]")??e.querySelector('.pacom-unified-item[aria-current="true"]'))?.focus({preventScroll:!0}):v&&e.querySelector(`[role="tablist"][aria-label="${CSS.escape(v)}"]`)?.querySelector('[role="tab"][aria-selected="true"]')?.focus({preventScroll:!0})}}}function qc(e,t){const a=[...t.querySelectorAll("dialog:modal")].at(-1);if(!a||e.key!=="Tab")return;const o=[...a.querySelectorAll("button, input, select, textarea, a[href], summary, [tabindex]")].filter(i=>i.tabIndex>=0&&!i.matches(":disabled")&&i.getClientRects().length&&getComputedStyle(i).visibility==="visible"),s=o[0],r=o.at(-1);(!a.contains(document.activeElement)||document.activeElement===(e.shiftKey?s:r))&&(e.preventDefault(),(e.shiftKey?r:s)?.focus())}function Wn(e,t){return e==="roof"?{kind:e,level:Ut.roofLevel,name:"RF"}:e==="below"?{kind:e,level:-t,name:`B${t}`}:{kind:e,level:t,name:`${t}F`}}function Oi(e){if(e==="RF")return Wn("roof",Ut.roofLevel);const t=/^(\d+)F$/.exec(e),a=/^B(\d+)$/.exec(e),o=t??a;if(!o)return null;const s=Number(o[1]),r=t?"above":"below";return!Number.isSafeInteger(s)||s<1||s>Ut[r]?null:Wn(r,s)}function rs(e){if(e.floorMode!=="whole"&&e.floorMode!=="selected")return{ok:!1,field:"floorMode",error:"请选择整栋或指定楼层。"};const t=[];if(e.floorMode==="whole"){const a=e.above.trim(),o=e.below.trim();if(!/^\d+$/.test(a)||Number(a)>Ut.above)return{ok:!1,field:"above",error:`地上层数请填写 0–${Ut.above} 的整数；仅管理地下楼层时填 0。`};if(o&&(!/^\d+$/.test(o)||Number(o)>Ut.below))return{ok:!1,field:"below",error:`地下层数请填写 0–${Ut.below} 的整数，未填写表示无地下楼层。`};for(let s=1;s<=Number(a);s+=1)t.push(Wn("above",s));for(let s=1;s<=Number(o);s+=1)t.push(Wn("below",s));if(e.hasRoof&&t.push(Wn("roof",Ut.roofLevel)),!t.length)return{ok:!1,field:"above",error:"请至少设置一个地上、地下或屋顶楼层。"}}else{const a=e.selectedFloors.normalize("NFKC").trim().toUpperCase();if(!a)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"};if(a.length>4096)return{ok:!1,field:"selectedFloors",error:"楼层输入过长，请缩短后重试。"};const s=a.replace(/\s*[-~～—–至]\s*/g,"-").split(/[\s,，、;；]+/).filter(Boolean);if(s.length>Ut.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${Ut.total} 个楼层。`};const r=new Set;for(const i of s){const m=i.split("-"),g=Oi(m[0]??""),v=m.length===2?Oi(m[1]??""):null;if(!g||m.length>2||m.length===2&&(!v||g.kind!==v.kind||g.kind==="roof"))return{ok:!1,field:"selectedFloors",error:`“${i}”不是有效楼层。支持 1F–${Ut.above}F、B1–B${Ut.below}、RF；范围请使用同类楼层，如 7F-9F。`};const c=[];if(v){const f=Math.min(Math.abs(g.level),Math.abs(v.level)),$=Math.max(Math.abs(g.level),Math.abs(v.level));for(let h=f;h<=$;h+=1)c.push(Wn(g.kind,h))}else c.push(g);for(const f of c){if(r.has(f.name))return{ok:!1,field:"selectedFloors",error:`楼层 ${f.name} 重复，请删除重复项或重叠范围。`};r.add(f.name),t.push(f)}if(t.length>Ut.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${Ut.total} 个楼层。`}}if(!t.length)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"}}return t.sort((a,o)=>a.level-o.level),{ok:!0,floors:t,aboveFloors:Math.max(0,...t.filter(a=>a.kind==="above").map(a=>a.level)),belowFloors:Math.max(0,...t.filter(a=>a.kind==="below").map(a=>-a.level)),hasRoof:t.some(a=>a.kind==="roof")}}function Za(e){return e?`<div class="dep-modal-error" role="alert">${n(e)}</div>`:""}function Ni(e,t){const a=e==="proj"?"项目":"楼宇";return`<section class="dep-object-danger" aria-label="危险操作">
    <div><strong class="dep-field-label">危险操作</strong><p id="dep-delete-reason-${e}" class="pacom-row-sub" data-delete-reason role="status" tabindex="-1"></p></div>
    <div><button type="button" class="pacom-btn" data-retry-object-inventory hidden>重新核查</button>
    <button type="button" class="pacom-btn pacom-btn--danger" data-delete-${e}="${n(t)}" aria-describedby="dep-delete-reason-${e}" disabled>删除${a}</button></div>
  </section>`}function Hl(e){if(!e.floorMode)return'<span class="pacom-row-sub">选择管理范围后，预览将创建的楼层。</span>';const t=rs(e);return t.ok?`<span class="dep-field-label">将创建 ${t.floors.length} 个楼层</span>
    <div class="pacom-row-sub" style="overflow-wrap:anywhere; max-height:112px; overflow-y:auto;">${n(t.floors.map(a=>a.name).join("、"))}</div>`:`<span class="pacom-row-sub">${n(t.error)}</span>`}const Ui=new WeakSet;function Ac(e){if(!e.matches("[data-create-bld]")||Ui.has(e))return;Ui.add(e);const t=s=>e.querySelector(`[name="${s}"]`)?.value??"",a=()=>{const s=e.querySelector('[name="bFloorMode"]:checked')?.value,r=s==="whole"||s==="selected"?s:"",i=e.dataset.floorPlanReadonly==="true",m={floorMode:r,above:t("bAbove"),below:t("bBelow"),hasRoof:e.querySelector('[name="bRoof"]')?.checked??!1,selectedFloors:t("bSelectedFloors")};e.querySelectorAll("[data-project-floor-panel]").forEach(f=>{const $=f.dataset.projectFloorPanel===r;f.hidden=!$,f.querySelectorAll("input").forEach(h=>{h.disabled=i||!$,h.required=$&&(h.name==="bAbove"||h.name==="bSelectedFloors"),h.removeAttribute("aria-invalid")})});const g=rs(m);if(!g.ok&&r){const f={floorMode:"bFloorMode",above:"bAbove",below:"bBelow",selectedFloors:"bSelectedFloors"}[g.field];e.querySelector(`[name="${f}"]`)?.setAttribute("aria-invalid","true")}const v=e.querySelector("[data-project-floor-preview]"),c=Hl(m);v&&v.innerHTML!==c&&(v.innerHTML=c)},o=s=>{s.target instanceof HTMLInputElement&&s.target.matches("[data-project-floor-input]")&&a()};e.addEventListener("input",o),e.addEventListener("change",o),a()}function Mc(e){const{tree:t,canEdit:a,caps:o}=e,s=[];let r="";const i=t.projects.find(v=>v.id===e.activeProjectId)??t.projects[0]??null,m=t.buildings.find(v=>v.id===e.activeBuildingId)??(i?t.buildings.find(v=>v.projectId===i.id):null)??null;if(e.showNewProjectModal&&e.registration&&s.push(zi(e.registration,e.organizationName??e.session.orgName??"")),e.showEditProjectModal&&e.registration&&i&&s.push(zi(e.registration,e.organizationName??e.session.orgName??"",{project:i,deleteSection:Ni("proj",i.id),error:e.modalError})),e.showNewBuildingModal&&i){const v=e.bldFormDraft,c={floorMode:v?.floorMode??"",above:v?.above??"",below:v?.below??"",hasRoof:v?.hasRoof??!1,selectedFloors:v?.selectedFloors??""},f=a&&o.createBuilding,$=f?"":"disabled",h=f&&c.floorMode==="whole"?"":"disabled",E=f&&c.floorMode==="selected"?"":"disabled";s.push(`
      <dialog class="dep-modal-scrim reg-dialog" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="创建楼宇">
        <form class="dep-modal-card dep-object-form reg-form dep-building-form" data-create-bld="${n(i.id)}" data-floor-plan-readonly="${!f}">
          <div class="dep-modal-head">
            <div><h3 class="dep-modal-title">创建楼宇</h3><p class="reg-org">所属项目　${n(i.name)}</p></div>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ce("x",16)}</button>
          </div>
          <div class="dep-modal-body"><div class="reg-fields">
            <div class="dep-modal-error" data-object-error role="alert">${n(e.modalError)}</div>
            <div>
              <label class="dep-field"><span class="dep-field-label">楼宇名称</span><input class="pacom-input" name="bName" value="${n(v?.name??"")}" required ${$} /></label>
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
                <label class="dep-field"><span class="dep-field-label">地上层数</span><input class="pacom-input" name="bAbove" type="number" min="0" max="${Ut.above}" step="1" placeholder="填写实际层数" value="${n(c.above)}" data-project-floor-input="1" aria-describedby="new-building-floor-preview" ${c.floorMode==="whole"?"required":""} ${h} /></label>
                <label class="dep-field"><span class="dep-field-label">地下层数</span><input class="pacom-input" name="bBelow" type="number" min="0" max="${Ut.below}" step="1" placeholder="留空表示无地下楼层" value="${n(c.below)}" data-project-floor-input="1" aria-describedby="new-building-floor-preview" ${h} /></label>
              </div>
              <label style="display:inline-flex; align-items:center; gap:8px; margin-top:12px; font-size:14px; cursor:pointer;"><input type="checkbox" name="bRoof" data-project-floor-input="1" ${c.hasRoof?"checked":""} ${h} />包含屋顶层（RF）</label>
            </div>
            <div data-project-floor-panel="selected" ${c.floorMode==="selected"?"":"hidden"}>
              <label class="dep-field"><span class="dep-field-label">管理楼层</span><input class="pacom-input" name="bSelectedFloors" value="${n(c.selectedFloors)}" placeholder="如：7F、9F 或 B1、7F-9F、RF" maxlength="4096" data-project-floor-input="1" aria-describedby="new-building-floor-format new-building-floor-preview" ${c.floorMode==="selected"?"required":""} ${E} /></label>
              <span id="new-building-floor-format" class="pacom-row-sub">多个楼层用顿号或逗号分隔，连续楼层可写为 7F-9F。只管理半层时，建档后在楼层图上圈定边界。</span>
            </div>
            <div id="new-building-floor-preview" data-project-floor-preview="1" role="status" aria-live="polite" aria-atomic="true" style="display:grid; gap:4px;">${Hl(c)}</div>
<label class="dep-field"><span class="dep-field-label">总建筑面积（m²）</span><input class="pacom-input" name="bArea" type="number" min="0.1" step="0.1" placeholder="填写实际建筑面积" value="${n(v?.area??"")}" ${$} /></label>
            <label class="dep-field"><span class="dep-field-label">地上标准层面积（m²）</span><input class="pacom-input" name="bStdFloorArea" type="number" min="0.1" step="0.1" placeholder="仅预填本次创建的地上楼层" value="${n(v?.stdFloorArea??"")}" ${$} /></label>
            ${Os("building","newBldImg",v?.imageUrl,void 0,f,!!v?.imageUrl)}
          </div></div>
          <div class="dep-modal-foot">
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn reg-primary" data-project-floor-submit="1" disabled>创建楼宇</button>
            </div>
          </div>
        </form>
      </dialog>`)}const g=e.editingBuildingId?t.buildings.find(v=>v.id===e.editingBuildingId)??null:null;if(g){const v=e.bldFormDraft,c=e.sortedBuildingFloors(g.id),f=g.managedFloorMode==="selected",$=e.hasFullSpatialInventory&&g.managedFloorMode==="whole"?ms(g,c):[];s.push(`
      <dialog class="dep-modal-scrim reg-dialog" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="编辑楼宇">
        <form class="dep-modal-card dep-object-form reg-form dep-building-form" data-save-building="${n(g.id)}">
          <div class="dep-modal-head">
            <div><h3 class="dep-modal-title">编辑楼宇</h3><p class="reg-org">所属项目　${n(t.projects.find(h=>h.id===g.projectId)?.name??"")}</p></div>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ce("x",16)}</button>
          </div>
          <div class="dep-modal-body"><div class="reg-fields">
            <div class="dep-modal-error" data-object-error role="alert">${n(e.modalError)}</div>
            <div>
              <label class="dep-field"><span class="dep-field-label">楼宇名称</span><input class="pacom-input" name="bName" value="${n(v?.name??g.name)}" required ${a?"":"disabled"} /></label>
            </div>
            <div><span class="reg-label">管理范围</span><span class="pacom-row-sub">${f?"指定楼层":g.managedFloorMode==="whole"?"整栋":"管理范围待确认"} · ${f?n(c.map(h=>h.name).join("、")||"尚无已建楼层"):`地上 ${g.aboveFloors} 层 · 地下 ${g.belowFloors} 层${g.hasRoof?" · 含 RF":""}`}</span></div>
            <div class="dep-param-grid">
              ${f?"":`
                <label class="dep-field"><span class="dep-field-label">规划地上层数</span><input class="pacom-input" name="bAbove" type="number" min="0" max="${Ut.above}" value="${n(v?.above??g.aboveFloors)}" ${a?"":"disabled"} /></label>
                <label class="dep-field"><span class="dep-field-label">规划地下层数</span><input class="pacom-input" name="bBelow" type="number" min="0" max="${Ut.below}" value="${n(v?.below??g.belowFloors)}" ${a?"":"disabled"} /></label>
              `}
            </div>
            <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap;">
              ${f?'<span class="pacom-row-sub">指定楼层由本栋楼层清单维护。</span>':`<label style="display:inline-flex; align-items:center; gap:8px; font-size:14px; cursor:pointer;"><input type="checkbox" name="bRoof" ${v?.hasRoof??g.hasRoof?"checked":""} ${a?"":"disabled"} />含屋面层 (RF)</label>`}
              ${$.length>0?`<span class="pacom-row-sub">已建 ${c.length} 个楼层，待补齐 ${$.length} 层。</span>`:`<span class="pacom-row-sub">${e.hasFullSpatialInventory?"已建":"可见"} ${c.length} 个楼层</span>`}
            </div>
            <p class="reg-error" data-plan-impact role="status" hidden></p>
            <label class="dep-field"><span class="dep-field-label">总建筑面积（m²）</span><input class="pacom-input" name="bArea" type="number" min="0" step="any" value="${n(v?.area??g.areaSqm??"")}" ${a?"":"disabled"} /></label>
            ${Os("building","bldImgUpload",v?.imageUrl??g.imageUrl,void 0,a&&o.spatial,!!v?.imageUrl&&v.imageUrl!==g.imageUrl)}
            ${Ni("building",g.id)}
          </div></div>
          <div class="dep-modal-foot">
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn reg-primary" disabled>保存更改</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(e.showNewFloorModal&&m){const v=e.floorFormDraft;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新增楼层">
        <form class="dep-modal-card dep-modal-card--sm" data-create-floor="${n(m.id)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新增楼层（${n(m.name)}）</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ce("x",16)}</button>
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
      </dialog>`)}if(e.showBatchModal&&m){const v=e.sortedBuildingFloors(m.id),{counts:c,duplicates:f,missing:$,ready:h}=hl(e.pendingBatchUploads,v),E=c.size,x=f.size>0,b=Array.from(c.keys()).filter(d=>!!v.find(y=>y.id===d)?.plan).length;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="批量导入平面底图">
        <div class="dep-modal-card dep-modal-card--wide">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">批量导入楼层图</h3><span class="pacom-row-sub">${n(e.tree.projects.find(d=>d.id===m.projectId)?.name??"")} / ${n(m.name)}</span>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ce("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Za(e.modalError)}
            <div class="dep-upload-drop" data-batch-dropzone="${n(m.id)}" style="padding:22px; flex-direction:column; align-items:center; text-align:center; gap:8px; ${e.batchDropActive?"border-color:var(--pacom-accent-solid); background:var(--pacom-accent-soft);":""}">
              <strong style="font-size:14px; font-weight:450;">拖拽多张平面图到此区域，或点击选择文件</strong>
              <span class="pacom-row-sub">自动识别 01F、02F平面、首层、屋面、RF、地下室B1 等中英文文件名，支持手动调整目标楼层</span>
              <label class="pacom-btn" style="cursor:${!a||!o.spatial?"not-allowed":"pointer"}; margin-top:4px; opacity:${!a||!o.spatial?"0.45":"1"};">
                <span>选择多张图片</span>
                <input type="file" name="batchFloorPlans" accept="image/*" multiple data-batch-upload-floors="${n(m.id)}" class="dep-file-input" aria-label="选择多张楼层图" ${e.batchBusy||!a||!o.spatial?"disabled":""} />
              </label>
            </div>
            ${x?`<div class="pacom-banner pacom-banner--critical" style="padding:10px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">检测到 ${f.size} 个目标楼层被多张文件重复匹配</span>
                       <span class="pacom-banner-sub">每个楼层仅允许导入 1 张底图，请移除重复项或指定其他楼层后再导入。</span>
                     </div>
                   </div>`:b>0?`<div class="pacom-banner" style="padding:10px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">其中 ${b} 个目标楼层已有底图，导入后将升级底图版本</span>
                         <span class="pacom-banner-sub">已关联设备的楼层将保留硬件绑定并标记「换图待核对」。</span>
                       </div>
                     </div>`:""}
            ${e.pendingBatchUploads.length>0?`<div style="display:flex; flex-direction:column; gap:8px;">
                    <div class="pacom-row-sub" role="status">已匹配 ${E} 层 · 待选 ${$} 张 · 重复 ${f.size} 层</div>
                    <div style="display:grid; grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:8px;">
                      ${e.pendingBatchUploads.map(d=>{const y=!!(d.matchedFloorId&&f.has(d.matchedFloorId)),V=d.matchedFloorId?!!v.find(ee=>ee.id===d.matchedFloorId)?.plan:!1;return`
                          <div class="pacom-receipt-item" style="padding:8px 10px; gap:8px; ${y?"box-shadow:inset 0 0 0 1px var(--pacom-status-critical);":""}">
                            <div style="min-width:0; flex:1;">
                              <div style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:14px;" title="${n(d.file.name)}">${n(d.file.name)}</div>
                              ${y?'<span class="pacom-row-sub" style="color:var(--pacom-status-critical);">目标层重复，请改选或移除</span>':V?'<span class="pacom-row-sub">将覆盖已有底图</span>':d.matchedFloorId?"新底图":"待选目标楼层"}
                            </div>
                            <select class="pacom-select" name="overrideFloor_${n(d.id)}" style="width:104px; flex:none;" ${e.batchBusy?"disabled":""} data-batch-override-floor="${n(d.id)}" aria-label="指定目标楼层">
                              <option value="">未分配</option>
                              ${v.map(ee=>`<option value="${n(ee.id)}" ${d.matchedFloorId===ee.id?"selected":""}>${n(ee.name)}</option>`).join("")}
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
              <button type="button" class="pacom-btn pacom-btn--primary" data-confirm-batch-upload="1" ${!h||e.batchBusy||!a||!o.spatial?"disabled":""}>确认导入（${E} 层）</button>
            </div>
          </div>
        </div>
      </dialog>`)}if(e.copyZoneSourceFloorId&&m){const v=t.floors.find(f=>f.id===e.copyZoneSourceFloorId),c=e.sortedBuildingFloors(m.id).filter(f=>f.id!==e.copyZoneSourceFloorId);v&&c.length>0&&s.push(`
        <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="复用功能区至其他楼层">
          <div class="dep-modal-card">
            <div class="dep-modal-head">
              <h3 class="dep-modal-title">复用 ${n(v.name)} 功能区至其他楼层</h3>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ce("x",16)}</button>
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
                ${c.map(f=>{const $=e.copyTargetFloorIds.has(f.id),h=t.zones.filter(E=>E.floorId===f.id).length;return`
                      <label class="pacom-btn pacom-btn--sm" style="cursor:pointer; ${$?"box-shadow:0 0 0 1.5px var(--pacom-accent-solid);":""}">
                        <input type="checkbox" name="copyFloor_${n(f.id)}" data-copy-target-floor="${n(f.id)}" ${$?"checked":""} style="margin:0;" />
                        <span>${n(f.name)}${h>0?` (${h}区)`:""}</span>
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
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ce("x",16)}</button>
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
                <select class="pacom-select" name="devPreset">${Hs.map(c=>`<option value="${c.key}">${c.label}</option>`).join("")}</select>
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
      </dialog>`)}if(e.groupModal){const v=e.groupModal.mode==="edit"&&e.groupModal.groupId?e.groups.find(y=>y.id===e.groupModal.groupId)??null:null,c=e.groupModal.track,f=Zs[c],$=f.includes(e.groupModal.draftType)?e.groupModal.draftType:f[0],h=new Set(e.groupModal.draftMemberIds),E=c==="mesh_auto"?e.floorDevices.filter(y=>y.category==="gateway"):[],x=new Set(E.map(y=>y.id));c==="mesh_auto"&&x.forEach(y=>h.add(y));const b=c==="mesh_auto"?e.floorDevices.filter(y=>on(y)&&y.category!=="gateway"):e.floorDevices,d=c==="mesh_auto"&&$.includes("灯")&&!b.some(y=>y.category==="lighting"&&h.has(y.id));s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${v?"编辑设备分组":"新建设备分组"}">
        <form class="dep-modal-card" data-save-group="${n(v?.id??"")}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${v?"编辑设备分组":"新建设备分组"}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ce("x",16)}</button>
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
                  ${f.map(y=>`<option value="${y}" ${$===y?"selected":""}>${y}</option>`).join("")}
                </select>
              </label>
            </div>
            ${c==="mesh_auto"?`<div class="pacom-receipt-item" style="padding:8px 12px;">
                     <span style="font-size:13px;">
                       <strong>基础设施网关</strong>
                       <span class="pacom-row-sub"> ｜ ${E.length>0?n(E.map(y=>y.name).join("、")):"本层暂未登记边缘网关"}</span>
                     </span>
                     <span class="pacom-badge pacom-badge--accent">自动同步</span>
                     ${E.map(y=>`<input type="hidden" name="gMemberIds" value="${n(y.id)}" />`).join("")}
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
                  <span>选择末端成员（可选 ${b.length} 台）</span>
                  ${kn("分组成员规则","端侧蓝牙 Mesh 自治组会自动将边缘网关纳入同步基础设施，此处只需勾选末端传感与执行设备；云端业务分组可自由混选本层所有设备。")}
                </span>
                ${c==="mesh_auto"&&b.some(y=>y.category==="lighting"||y.category==="sensor")?'<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-group-select-ls="1">一键勾选本层照明与传感</button>':""}
              </div>
              <div class="dep-check-list">
                ${b.length===0?'<div class="pacom-row-sub" style="padding:12px; text-align:center;">本层暂无可选末端设备，请先在「设备标记」或「设备列表」中新增设备。</div>':b.map(y=>{const V=h.has(y.id);return`
                            <label class="dep-check-item">
                              <span style="display:inline-flex; align-items:center; gap:8px; min-width:0;">
                                <input type="checkbox" name="gMemberIds" data-group-draft-member="1" value="${n(y.id)}" ${V?"checked":""} />
                                <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${n(y.name)}</span>
                              </span>
                              <span class="pacom-badge pacom-badge--neutral">${bo[y.category]}</span>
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
      </dialog>`)}if(e.connModal){const v=e.connModal.mode==="edit"&&e.connModal.connectionId?e.connections.find(d=>d.id===e.connModal.connectionId)??null:null,c=e.connFormDraft,f=v?.projectId??c?.projectId??"",$=t.buildings.filter(d=>d.projectId===f),h=c?.buildingId??v?.buildingId??"",E=h?e.sortedBuildingFloors(h):[],x=c?.floorId??v?.floorId??"",b=c?.protocol??v?.protocol??"bacnet_ip";s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${v?"编辑接入通道":"新增接入通道"}">
        <form class="dep-modal-card" data-save-conn="${n(v?.id??"")}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${v?"编辑接入通道":"新增子系统接入通道"}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ce("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Za(e.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">所属项目</span>
              ${v||e.viewScope.level!=="all-projects"?`<strong>${n(t.projects.find(d=>d.id===f)?.name??"")}</strong>`:`<select class="pacom-select" name="cProject" data-conn-project required><option value="">选择项目</option>${t.projects.map(d=>`<option value="${n(d.id)}" ${d.id===f?"selected":""}>${n(d.name)}</option>`).join("")}</select>`}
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
                  ${$.map(d=>`<option value="${n(d.id)}" ${h===d.id?"selected":""}>${n(d.name)}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">服务楼层</span>
                <select class="pacom-select" name="cFloor" ${h?"":"disabled"}>
                  <option value="">${h?"整栋 / 不限楼层":"全项目不限楼层"}</option>
                  ${E.map(d=>`<option value="${n(d.id)}" ${x===d.id?"selected":""}>${n(d.name)}</option>`).join("")}
                </select>
              </label>
            </div>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">协议类型</span>
                <select class="pacom-select" name="cProto">
                  ${[["bacnet_ip","空调 / BACnet IP"],["modbus_tcp","电表 / Modbus TCP"],["modbus_rtu","RS485 / Modbus RTU"],["dali","照明 / DALI-2"],["mqtt","空气质量 / MQTT"],["knx","楼宇总线 / KNX"]].map(([d,y])=>`<option value="${d}" ${b===d?"selected":""}>${y}</option>`).join("")}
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
      </dialog>`)}if(e.showFreezeModal){const c=t.floors.find(y=>y.id===e.freezeTargetFloorId&&e.session.scope.allowedFloorIds.includes(y.id))?.id??"",f=t.floors.find(y=>y.id===c),$=c?Zn(e,c):null,h=c&&!$?.deferred?Qs(e,c):null,E=!$||$.deviceCount===0,x=!!$?.deferred,b=!!h,d=!!$?.readyForFormalFreeze&&!b;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="交付冻结与阶段留档">
        <form class="dep-modal-card" data-confirm-freeze="${n(c)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${d?"正式交付冻结":"交付冻结与阶段留档"}</span>
              ${kn("正式冻结与阶段留档区别","仅当底图、点位标记、绑定复核、在线入网、边缘同步及最新全层自检（FTT）全部通过时，才允许生成「正式冻结」基线；参数或配置变更后必须重新同步并重测；存在待补项时仅支持保存「阶段留档（草稿）」。")}
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ce("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Za(e.modalError)}
            <div class="dep-field"><span class="dep-field-label">目标楼层</span><strong>${n(Oa(t,c,!0))}</strong></div>
            ${x?`<div class="pacom-banner" style="padding:12px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">${n(f?.name??"")} 当前标为「本期不纳入」</span>
                       <span class="pacom-banner-sub">暂缓楼层不参与本期交付冻结；如需纳入验收，请先在门控矩阵点击「恢复纳入」。</span>
                     </div>
                   </div>`:E?`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">本层尚无已登记设备（0 / 0）</span>
                         <span class="pacom-banner-sub">禁止为空楼层生成阶段留档或正式冻结快照，请先在「设备标记」添加并配置设备。</span>
                       </div>
                     </div>`:b&&h?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                         <div class="pacom-banner-text">
                           <span class="pacom-banner-title">${h.status==="delivered"?`当前基线已完成签收交付（${n(h.batch.versionTag)}）`:`当前基线已正式冻结待签收（${n(h.batch.versionTag)}）`}</span>
                           <span class="pacom-banner-sub">${h.status==="delivered"?"当前配置与图纸点位无新增变更，无需重复冻结；可直接点击下方「查看交付」追溯签收凭证。":"当前配置与图纸点位无新增变更，无需重复冻结；可直接点击下方「去签收」完成接收方签收。"}</span>
                         </div>
                       </div>`:d?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">${n(f?.name??"")} 已满足全部正式交付冻结门槛</span>
                             <span class="pacom-banner-sub">${$.deviceCount} 台设备均已完成底图标记、硬件绑定与物理复核、在线入网、最新边缘同步及全层自检。</span>
                           </div>
                         </div>`:`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">尚未满足正式冻结门槛（不可正式冻结）</span>
                             <span class="pacom-banner-sub">阻止项：${n($.blockers.join(" ｜ "))}。可先保存为「阶段留档」记录当前施工进度。</span>
                           </div>
                         </div>`}
            ${E||x||b?"":`<label class="dep-field">
                     <span class="dep-field-label">基线 / 留档备注</span>
                     <input class="pacom-input" name="freezeNote" placeholder="如：首期调试验收基线冻结" value="${n(e.freezeNoteDraft??(d?"全层自检通过，正式交付冻结":"阶段性施工留档（待补齐剩余门控项后正式冻结）"))}" />
                   </label>`}
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              ${b&&h?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-snapshot="${n(h.batch.id)}">${h.status==="delivered"?"查看交付":an(e,h.batch).canSignOff?"去签收":"查看快照"}</button>`:`
                    ${!E&&!x&&!d&&!e.session.scope.allowedZoneIds?.length&&o.stageSnapshot?`<button type="button" class="pacom-btn pacom-btn--primary" data-submit-stage-snapshot="${n(c)}" ${!a||e.writingSnapshot?"disabled":""}>保存阶段留档</button>`:""}
                    <button type="submit" class="pacom-btn ${d?"pacom-btn--primary":""}" ${!a||e.writingSnapshot||!d?'disabled title="需满足全部交付门控与最新自检后才可正式冻结"':""}>正式交付冻结</button>`}
            </div>
          </div>
        </form>
      </dialog>`)}if(e.snapshotDetailModal&&!e.snapshotDetailModal.meta){const{batch:v,error:c}=e.snapshotDetailModal;r=`<aside class="dep-evidence-dock" aria-label="交付证据"><div class="dep-evidence-card">
      <div class="dep-modal-head"><h3 class="dep-modal-title">${n(v.versionTag)}</h3><button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${Ce("x",16)}</button></div>
      <div class="dep-modal-body" role="status">${n(c||"正在读取交付证据…")}</div>
      <div class="dep-modal-foot">${c?'<button type="button" class="pacom-btn" data-retry-snapshot>重新读取</button>':""}</div>
    </div></aside>`}if(e.snapshotDetailModal?.meta){const{batch:v,meta:c}=e.snapshotDetailModal,f=an(e,v,c),$=c.snapshotSource==="legacy_missing";r=`
      <aside class="dep-evidence-dock" aria-label="交付基线快照与签收"><div class="dep-evidence-card">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${n(v.versionTag)}</span>
              <span class="pacom-badge ${f.badgeCls}">${f.badgeLabel}</span>
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ce("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Za(e.modalError)}
            <p class="pacom-row-sub">${n(f.actionLabel)} · ${n(f.validityLabel)}</p><p class="pacom-row-sub">签收账号 ${n(c.signedOffAccountName??"尚无授权账号回执")}</p>
            <div class="dep-snapshot-grid">
              <div class="dep-snapshot-kv"><span>所属楼层</span><strong>${n(c.floorName)}</strong></div>
              <div class="dep-snapshot-kv"><span>底图版本</span><strong>${c.planVersion>0?`v${c.planVersion}`:"无底图"}</strong></div>
              <div class="dep-snapshot-kv"><span>边缘基线</span><strong>${c.edgeSyncVersion?`v${c.edgeSyncVersion}`:"未记录"}</strong></div>
              <div class="dep-snapshot-kv"><span>核验设备</span><strong>${v.verifiedCount} / ${v.deviceCount} 台</strong></div>
            </div>
            <div class="pacom-row-sub">
              冻结人：${n(v.frozenBy)} ｜ 时间：${n(v.frozenAt.replace("T"," ").slice(0,19))}${c.fttPassedAt?` ｜ 自检凭证：${n(c.fttPassedAt.replace("T"," ").slice(0,19))}`:""}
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
                          ${c.devices.length===0?'<tr><td colspan="5" style="text-align:center; padding:16px;" class="pacom-row-sub">无设备快照明细</td></tr>':c.devices.map(h=>{const E=va(h.connectivity,h.bound),x=h.placed&&h.planX!==void 0&&h.planY!==void 0?`${Math.round(h.planX*100)}% / ${Math.round(h.planY*100)}%`:h.placed?"已标记":"未标记";return`
                                      <tr>
                                        <td>
                                          <strong>${n(h.name)}</strong>
                                          <div class="pacom-row-sub">${n(h.zoneLabel)}</div>
                                        </td>
                                        <td style="white-space:nowrap;"><span class="pacom-row-sub">${x}</span></td>
                                        <td>
                                          <div style="font-size:13px;">${h.bound?`${n((h.protocol??"").toUpperCase())} ${n(h.address??"")}`:"未绑定"}</div>
                                          <div class="pacom-row-sub">${n(h.gatewayName??"—")}${h.portOrChannel?` ｜ ${n(h.portOrChannel)}`:""}</div>
                                        </td>
                                        <td><span class="pacom-row-sub">${n(h.paramsSummary??"未记录参数")}</span><div>${h.diagnostic?`${h.diagnostic.mode==="demo"?"演示回读":"现场回读"} · ${n(h.diagnostic.recordedAt)} · ${n(h.diagnostic.requestId)}`:"无逐设备回执记录"}</div></td>
                                        <td style="white-space:nowrap;">
                                          <span class="pacom-badge ${h.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${h.physicalInstalled?"已复核":"待复核"}</span>
                                          <span class="pacom-badge ${E.cls}" style="margin-left:4px;">${E.label}</span>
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
                   </div>`:f.superseded?`<div class="pacom-banner" style="padding:12px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">该冻结基线已过期，禁止签收旧版本</span>
                         <span class="pacom-banner-sub">现场设备配置、图纸、功能区、回路灯点或设备坐标已发生后续变更；请完成最新版本的核验与正式冻结后再执行签收。本历史快照仍可供查阅与导出。</span>
                       </div>
                     </div>`:f.missingEvidence?$?`<div class="pacom-row-sub">当前记录核验进度 ${v.verifiedCount}/${v.deviceCount} 且缺少冻结时刻完整逐设备证据，禁止直接签收或退回；请补齐现场核验与全层自检后重新冻结新版。</div>`:`<div class="pacom-banner" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">缺少原始逐设备证据或核验不完整，禁止直接签收</span>
                             <span class="pacom-banner-sub">当前记录核验进度 ${v.verifiedCount}/${v.deviceCount}，仅支持只读查阅与导出；请完成现场复核与全层自检后重新冻结新版。</span>
                           </div>
                         </div>`:f.canSignOff&&o.signOffDelivery?`<div style="display:flex; flex-direction:column; gap:10px;">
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
                         </div>`:f.isRejected?`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                             <div class="pacom-banner-text">
                               <span class="pacom-banner-title">已退回整改${c.rejectedBy?`（退回人：${n(c.rejectedBy)}）`:""}</span>
                               <span class="pacom-banner-sub">${c.rejectedAt?`时间：${n(c.rejectedAt.replace("T"," ").slice(0,19))} ｜ `:""}原因：${n(c.rejectReason??v.note??"需现场整改后重新冻结")}</span>
                             </div>
                           </div>`:`<span class="pacom-row-sub">${v.status==="frozen"?n(f.validityLabel+"。签收和退回需要完整楼层的接收权限。"):"阶段留档仅用于施工过程记录，需满足全部门控并正式冻结后才可签收交付。"}</span>`}
          </div>
          <div class="dep-modal-foot">
            <button type="button" class="pacom-btn" data-export-snapshot="${n(v.id)}">导出单批快照 CSV</button>
            <button type="button" class="pacom-btn" data-close-modals="1">关闭</button>
          </div>
        </div>
      </aside>`}if(e.planSwapReviewFloorId){const v=t.floors.find(E=>E.id===e.planSwapReviewFloorId),c=e.planChangeAlerts[e.planSwapReviewFloorId],$=(e.planSwapReviewFloorId===e.activeFloorId?e.floorDevices:e.buildingDevicesByFloor.get(e.planSwapReviewFloorId)??[]).filter(E=>!!E.planPoint),h=e.lightMarkers.filter(E=>E.floorId===e.planSwapReviewFloorId);if(v&&c){const E=In(v),x=a&&e.session.scope.allowedFloorIds.includes(v.id)&&!e.session.scope.allowedZoneIds?.length,b=E?"先回到该层配置，复核管理边界后再确认点位。":x?"":"确认全层点位需要该楼层的完整部署权限。",d=[...$.map(y=>({name:y.name,point:y.planPoint})),...h.map(y=>({name:y.label,point:y}))];s.push(`
        <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="换图影响核对清单">
          <div class="dep-modal-card">
            <div class="dep-modal-head">
              <h3 class="dep-modal-title">换图影响核对（${n(v.name)} ｜ v${c.previousVersion} → v${c.currentVersion}）</h3>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ce("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              <div class="pacom-banner" style="padding:10px 12px;">
                <div class="pacom-banner-text">
                  <span class="pacom-banner-title">已保留全部硬件绑定与物理安装复核，需核对图纸落点是否偏移</span>
                  <span class="pacom-banner-sub">如有位移可直接在画布上拖拽设备点位微调；确认无误后仍须重新执行全层自检（FTT）方可冻结新版本。</span>
                </div>
              </div>
              <div class="pacom-row-sub">受影响已标记设备 ${$.length} 台 ｜ 关联回路灯点 ${h.length} 个</div>
              <div class="dep-check-list" style="max-height:200px;">
                ${d.length?d.map(({name:y,point:V})=>`<div class="dep-check-item">
                  <span>${n(y)}</span>
                  <span class="pacom-row-sub">${Math.round(V.x*100)}%, ${Math.round(V.y*100)}%</span>
                </div>`).join(""):'<div class="pacom-row-sub">本层尚无已标记的设备或灯点。</div>'}
              </div>
              ${b?`<p class="pacom-row-sub">${n(b)}</p>`:""}
            </div>
            <div class="dep-modal-foot">
              <button type="button" class="pacom-btn" data-close-modals="1">返回画布拖拽微调</button>
              <button type="button" class="pacom-btn pacom-btn--primary" data-clear-plan-alert="${n(v.id)}" ${b?"disabled":""}>确认点位核对无误</button>
            </div>
          </div>
        </dialog>`)}}if(e.confirmDialog){const v=e.confirmDialog;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${n(v.title)}">
        <div class="dep-modal-card dep-modal-card--sm">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${n(v.title)}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ce("x",16)}</button>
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
            <button type="button" class="pacom-drawer-close" data-close-lightbox="1" aria-label="关闭预览">${Ce("x",16)}</button>
          </div>
          <div class="dep-lightbox-body">
            <img src="${n(e.lightboxPlan.imageUrl)}" alt="${n(e.lightboxPlan.title)}" />
          </div>
        </div>
      </dialog>`),{dialogs:s.join(""),evidenceDock:r}}const Vi={pdf:["application/pdf"],jpg:["image/jpeg"],jpeg:["image/jpeg"],png:["image/png"],webp:["image/webp"],txt:["text/plain"],csv:["text/csv","text/plain","application/vnd.ms-excel"],xls:["application/vnd.ms-excel"],xlsx:["application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"],doc:["application/msword"],docx:["application/vnd.openxmlformats-officedocument.wordprocessingml.document"],dwg:["image/vnd.dwg","application/acad","application/x-acad","application/dwg","image/x-dwg"]},Hi=4*1024*1024;function Wl(e,t){const a=e.split(".").at(-1)?.toLowerCase()??"",o=Object.hasOwn(Vi,a)?Vi[a]:void 0;if(!o||t&&t!=="application/octet-stream"&&!o.includes(t.toLowerCase()))throw new Error("文件名或文件类型不受支持，请选择图片、工程图纸或文档。");return o[0]}async function Zl(e,t){const a=e.getFloorDocContent?(await e.getFloorDocContent(t.id))?.fileUrl:e.mode==="demo"?t.fileUrl:"";if(!a||a.length>Math.ceil(Hi/3)*4+170)throw new Error("附件内容不可用或超过 4 MB。");const o=a.indexOf(","),s=/^data:([\w.+/-]*);base64$/i.exec(a.slice(0,o));if(!s||o<0)throw new Error("附件内容格式无效。");const r=Wl(t.name,s[1]??""),i=atob(a.slice(o+1));if(!i.length||i.length>Hi)throw new Error("请选择非空且不超过 4 MB 的附件。");return{type:r,url:`data:${r};base64,${a.slice(o+1)}`,blob:new Blob([Uint8Array.from(i,m=>m.charCodeAt(0))],{type:r})}}function Gl(e,t){const a=URL.createObjectURL(t),o=document.createElement("a");o.href=a,o.download=e,document.body.append(o);try{o.click()}finally{o.remove(),setTimeout(()=>URL.revokeObjectURL(a),1e3)}}function es(e,t,a,o,s,r){return!o||!a.canEditDeployment||!Ka(t,a,e)?"删除需要整个楼层的管理权限。":r?.state!=="loaded"||!s||s.some(i=>i.floorId!==e)?"整层设备清单尚未核实，请重新读取。":pl(s)}function Wi(e,t,a,o,s,r,i){const m=a.buildings.filter(d=>e==="project"?d.projectId===t:d.id===t),g=new Set(m.map(d=>d.id)),v=e==="project"?t:m[0]?.projectId,c=a.floors.filter(d=>g.has(d.buildingId)),f=s&&o.canEditDeployment&&v!==void 0&&a.projects.some(d=>d.id===v)&&o.allowedProjectIds.includes(v)&&m.every(d=>o.allowedBuildingIds.includes(d.id))&&c.every(d=>o.allowedFloorIds.includes(d.id))&&!o.allowedZoneIds?.length,$=new Map;for(const d of c){const y=r.get(d.id);f&&y&&i[d.id]?.state==="loaded"&&y.every(V=>V.floorId===d.id)&&$.set(d.id,y)}const h=new Map;let E=!1;function x(){if(!f)return{state:"blocked",reason:"删除需要整个对象的管理权限。"};if(!E&&h.size)return{state:"retry",reason:[...h.values()].some(V=>V==="forbidden")?"部分楼层的设备清单无权读取，暂时无法核实删除条件。":"楼层设备清单读取失败，暂时无法核实删除条件。"};if($.size!==c.length)return{state:"checking",reason:"正在核对该对象的楼层设备清单…"};const d=pl([...$.values()].flat());return{state:d?"blocked":"ready",reason:d}}async function b(d,y){if(E||!f)return;const V=c.filter(ee=>!$.has(ee.id));E=!0;try{for(let ee=0;ee<V.length&&y();ee+=4)await Promise.all(V.slice(ee,ee+4).map(async de=>{try{const fe=await d(de.id);if(fe.some(pe=>pe.floorId!==de.id))throw new Error("设备清单与楼层不符");$.set(de.id,fe),h.delete(de.id)}catch(fe){h.set(de.id,fa(fe).status)}}))}finally{E=!1}}return{kind:e,id:t,status:x,readMissing:b}}function Fc(){let e=null,t=null;function a(){e&&(e.hasAttribute("data-dep-info")&&e.setAttribute("aria-expanded","false"),e.removeAttribute("aria-describedby"),e=null),t&&(t.remove(),t=null)}function o(g,v){const c=g.getBoundingClientRect(),f=v.getBoundingClientRect(),$=16,h=8;let E=c.left+c.width/2-f.width/2;E=Math.max($,Math.min(window.innerWidth-f.width-$,E));let x=c.bottom+h;x+f.height+$>window.innerHeight&&(x=c.top-f.height-h),x=Math.max($,Math.min(window.innerHeight-f.height-$,x)),g.hasAttribute("data-dep-hint")&&window.matchMedia("(min-width: 961px)").matches&&c.right+h+f.width<=window.innerWidth-$&&(E=c.right+h,x=Math.max($,Math.min(window.innerHeight-f.height-$,c.top+(c.height-f.height)/2))),v.style.left=`${Math.round(E)}px`,v.style.top=`${Math.round(x)}px`}function s(g){const v=g.hasAttribute("data-dep-hint"),c=(g.dataset.depHint??g.dataset.depInfo)?.trim();if(!c)return;if(e===g){v||a();return}a(),e=g,v||g.setAttribute("aria-expanded","true");const f=document.createElement("div");f.className="pacom-info-popover",v&&(f.dataset.passive=""),f.setAttribute("role","tooltip"),f.textContent=c,f.id="dep-active-info",g.setAttribute("aria-describedby",f.id),(g.closest("dialog:modal")??document.body).appendChild(f),t=f,o(g,f)}const r=g=>{const v=g.target;t&&(t.contains(v)||e?.contains(v))||a()},i=g=>{g.key==="Escape"&&t&&(g.preventDefault(),g.stopImmediatePropagation(),e?.hasAttribute("data-dep-info")&&e.focus({preventScroll:!0}),a())},m=()=>{e&&t&&(document.body.contains(e)?o(e,t):a())};return document.addEventListener("click",r),document.addEventListener("keydown",i),window.addEventListener("resize",m),window.addEventListener("scroll",m,!0),{bind(g){e&&!document.body.contains(e)&&a(),g.querySelectorAll("[data-dep-hint]").forEach(v=>{v.addEventListener("pointerenter",c=>{c.pointerType!=="touch"&&s(v)}),v.addEventListener("focus",()=>{v.matches(":focus-visible")&&s(v)}),v.addEventListener("pointerleave",()=>{e===v&&!v.matches(":focus-visible")&&a()}),v.addEventListener("blur",()=>{e===v&&a()})}),g.querySelectorAll("[data-dep-info]").forEach(v=>{v.addEventListener("click",c=>{c.preventDefault(),c.stopPropagation(),s(v)})})},close:a,destroy(){a(),document.removeEventListener("click",r),document.removeEventListener("keydown",i),window.removeEventListener("resize",m),window.removeEventListener("scroll",m,!0)}}}const Kl={lighting:{title:"人感与光感自治参数",help:"保存后需重新同步边缘配置并执行全层自检。",fields:[["offDelayMin","自动关灯延时 (分)",1,180],["restoreMin","恢复自动延时 (分)",1,180],["luxOn","开灯光感门限 (lx)",10,2e3],["luxOff","关灯光感门限 (lx)",10,2e3]]},hvac:{title:"暖通温控与保护参数",help:"设定温度安全边界与无人节能回退。",fields:[["coolMinC","制冷下限 (°C)",16,30,.5],["heatMaxC","制热上限 (°C)",16,32,.5],["unoccupiedDelayMin","无人节能延时 (分)",1,240],["minCycleMin","防频繁启停 (分)",1,30]]},gateway:{title:"网关离线自治与心跳策略",help:"配置断网期间的本地联动与边缘缓存。",fields:[["heartbeatSec","心跳周期 (秒)",5,300],["offlineHoldMin","断网自治保持 (分)",5,1440],["cacheFlushSec","边缘缓存刷新间隔 (秒)",10,600]]},meter:{title:"智能电表计量采集参数",help:"配置轮询周期、互感器变比与需量统计窗口。",fields:[["pollSec","采集轮询周期 (秒)",5,300],["ctRatio","CT 变比倍率",1,1e3],["demandWindowMin","需量滑窗周期 (分)",5,60]]}},_c=new Set(Object.values(Kl).flatMap(e=>e.fields.map(([t])=>t)));function Dc(e){if(e===null)return!0;if(!e||typeof e!="object"||Array.isArray(e))return!1;const t=Object.entries(e);return t.length>0&&t.every(([a,o])=>_c.has(a)&&Number.isFinite(o))}function Yl(e){return Kl[e==="hvac"||e==="gateway"||e==="meter"?e:"lighting"]}function zc(e,t){if(t.category==="sensor")return'<div class="dep-drawer-section"><p role="status">该类设备暂无可编辑自治参数。</p></div>';const a=e.deviceParams.get(t.id);if(!a||a.state==="error")return`<div class="dep-drawer-section"><p role="status">${n(a?.message??"尚未读取设备参数。")}</p>
      <button type="button" class="pacom-btn" data-retry-device-params>重新读取参数</button></div>`;const{title:o,help:s,fields:r}=Yl(t.category),i=e.canEdit&&e.caps.deviceParams?"":"disabled";return`<form data-save-dev-params="${n(t.id)}" class="dep-drawer-section">
    <div><div class="dep-drawer-section-title">${o}</div><div class="pacom-row-sub">${a.values?s:"本设备尚未配置自治参数。"}</div></div>
    <div class="dep-param-grid">${r.map(([m,g,v,c,f],$)=>{const h=a.values?.[m];return`<label class="dep-field"${r.length===3&&$===2?' style="grid-column:span 2;"':""}><span class="dep-field-label">${g}</span>
        <input class="pacom-input" name="${m}" type="number" min="${v}" max="${c}" step="${f??1}" value="${Number.isFinite(h)?h:""}" ${i}></label>`}).join("")}</div>
    <button class="pacom-btn pacom-btn--primary" type="submit" disabled>保存设备参数</button>
  </form>`}function Zi(e,t,a){if(t.category==="sensor")return null;const o={...a};let s=!1;for(const[r]of Yl(t.category).fields){const i=e.elements.namedItem(r);if(!(!i||i.value===i.defaultValue)){if(!i.value.trim()||!i.validity.valid||!Number.isFinite(i.valueAsNumber))return null;i.valueAsNumber!==a?.[r]&&(o[r]=i.valueAsNumber,s=!0)}}return s?o:null}function Gs(e){return e.map(t=>`${t.x*1e3},${t.y*1e3}`).join(" ")}function ei(e,t,a={}){const o=e.managementBoundary,s=[],r=[];o?.mode==="partial"&&s.push(`<polygon class="plan-management-line${In(e)?" needs-review":""}" points="${Gs(o.vertices)}"><title>${n(o.areaName)}</title></polygon>`);for(const i of t){if(i.floorId!==e.id||!i.outline||i.id===a.omitId)continue;const m=a.selectedId===i.id,g=Gn(i,e),v=a.action==="filter-zone"&&m?"all":i.id,c=a.action?` data-${a.action}="${n(v)}"`:"",f=a.detail?.(i),$=n(i.name+(g?" · 待复核":"")+(f?` · ${f}`:""));if(s.push(`<polygon class="plan-zone-shape${m?" is-selected":""}${g?" needs-review":""}" data-zone-shape="${n(i.id)}" points="${Gs(i.outline.vertices)}"${c}><title>${$}</title></polygon>`),a.labels===!1)continue;const h=gr(i.outline.vertices);if(!h)continue;const E=`left:${h.x*100}%;top:${h.y*100}%`;r.push(c?`<button type="button" class="plan-zone-label" style="${E}"${c} aria-pressed="${m}">${$}</button>`:`<span class="plan-zone-label" style="${E}">${$}</span>`)}return`<svg class="plan-area-layer" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">${s.join("")}</svg>${r.join("")}`}function ho(e,t,a){return e?t?"":`disabled title="${n(a)}"`:'disabled title="当前角色为只读权限"'}function Xl(e,t,a){const o=n(e);return`<button type="button" class="pacom-square-icon-btn" popovertarget="${o}" data-object-actions="${o}" aria-label="${n(t)}的更多操作">${Ce("more-horizontal",16)}</button>
    <div popover="auto" id="${o}" class="dep-action-popover" role="group" aria-label="${n(t)}的操作">${a}</div>`}function Jl(e,t=!1){if(!e.drawerOpen||e.activeNav!=="device_marking"&&e.activeNav!=="device_list")return"";const a=e.floorDevices.find(E=>E.id===e.selectedId)??null;if(!a)return"";const{canEdit:o,caps:s}=e,r=e.meshRoles[a.id]??{proxy:!1,relay:!1,meshUuid:Tl(e.activeFloorId)},i=e.lightMarkers.filter(E=>E.deviceId===a.id),m=va(a.connectivity,!!a.hardwareBinding),g=ho(o,s.lightMarkers,"待后端回路灯点接口对接"),v=ho(o,s.meshRoles,"待后端蓝牙 Mesh 接口对接"),c=ho(o,s.manageDevice,"待后端设备管理接口对接"),f=e.tree.zones.filter(E=>E.floorId===e.activeFloorId),$=e.floorDevices.filter(E=>E.category==="gateway"),h=e.bindingDraft&&e.bindingDraft.deviceId===a.id?e.bindingDraft:{deviceId:a.id,gatewayId:a.hardwareBinding?.gatewayId??(a.category==="gateway"?a.id:$[0]?.id??""),protocol:a.hardwareBinding?.protocol??Ws[0],networkAddress:a.hardwareBinding?.networkAddress??"",portOrChannel:a.hardwareBinding?.portOrChannel??"",modbusUnitId:String(a.hardwareBinding?.modbusUnitId??""),physicalInstalled:a.physicalInstalled};return`
    <aside class="dep-docked-drawer ${t?"dep-docked-drawer--sticky":""}" aria-label="设备配置抽屉">
      <div class="pacom-drawer-head">
        <div style="min-width:0; flex:1;">
          <div class="dep-drawer-title-row">
            <h3 class="pacom-drawer-title">${n(a.name)}</h3>
            <span class="pacom-badge ${m.cls}">${m.label}</span>
          </div>
          <div class="pacom-row-sub" style="margin-top:3px;">
            ${n(e.getZoneLabel(a.logicalZoneId))} ｜ ${n(bo[a.category])} ｜ v${a.version}
          </div>
        </div>
        <div style="display:inline-flex; align-items:center; gap:4px; flex-shrink:0;">
          <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-toggle-edit-dev-meta="1" ${c}>${e.editingDeviceMeta?"收起":"编辑"}</button>
          <button type="button" class="pacom-drawer-close" data-close-sel="1" aria-label="收起抽屉">${Ce("x",16)}</button>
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
                ${f.map(E=>`<option value="${n(E.id)}" ${a.logicalZoneId===E.id?"selected":""}>${n(E.name)}</option>`).join("")}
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
                ${i.length===0?'<span class="pacom-row-sub">可切至画布「回路灯点」直接点图落点，或点右上角添加</span>':i.map(E=>`
                          <div class="pacom-receipt-item" style="padding:8px 10px;">
                            <span style="font-size:14px;"><strong>${n(E.channel)}</strong> ｜ ${n(E.label)}</span>
                            <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-del-light-marker="${n(E.id)}" ${g}>删除</button>
                          </div>`).join("")}
              </div>`:""}

          ${on(a)?`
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
                    ${$.length===0?'<option value="">本层暂未登记网关（请先添加边缘网关）</option>':`<option value="">请选择上游网关</option>${$.map(E=>`<option value="${n(E.id)}" ${h.gatewayId===E.id?"selected":""}>${n(E.name)}${E.connectivity==="offline"?"（离线）":""}</option>`).join("")}`}
                  </select>
                </label>`:`<input type="hidden" name="gatewayId" value="${n(a.id)}" />`}
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">通信协议</span>
                <select class="pacom-select" name="protocol" data-binding-field="protocol" ${o?"":"disabled"}>
                  ${Ws.map(E=>`<option value="${E}" ${h.protocol===E?"selected":""}>${E.toUpperCase()}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">网络地址 / 主题</span>
                <input class="pacom-input" name="networkAddress" data-binding-field="networkAddress" placeholder="地址或主题" value="${n(h.networkAddress)}" ${o?"":"disabled"} />
              </label>
            </div>
            <label class="dep-field">
              <span class="dep-field-label">端口 / 回路</span>
              <input class="pacom-input" name="portOrChannel" data-binding-field="portOrChannel" placeholder="端口或回路" value="${n(h.portOrChannel)}" ${o?"":"disabled"} />
            </label>
            <label class="dep-field" data-modbus-unit ${h.protocol.startsWith("modbus_")?"":"hidden"}><span class="dep-field-label">Modbus 单元地址</span><input class="pacom-input" type="number" min="0" max="255" step="1" name="modbusUnitId" data-binding-field="modbusUnitId" placeholder="未登记" value="${n(h.modbusUnitId)}" ${o?"":"disabled"}></label>
            <div class="dep-drawer-switch-row">
              <span>现场物理安装已复核</span>
              <button type="button" class="pacom-switch" role="switch" aria-checked="${h.physicalInstalled}" aria-label="切换现场物理安装复核状态" data-toggle-phys="1" ${o?"":"disabled"}><span class="pacom-switch-thumb"></span></button>
            </div>
            <button class="pacom-btn pacom-btn--primary" type="submit" ${o?"":'disabled title="当前角色为只读权限"'}>保存绑定与复核（v${e.bindingDraftVersion??a.version}）</button>
            ${e.bindingDraftVersion!==void 0?'<button class="pacom-btn" type="button" data-discard-binding>舍弃草稿并载入当前绑定</button>':""}
          </form>`:zc(e,a)}
      </div>
    </aside>
  `}function Tc(e){const{tree:t,canEdit:a,caps:o}=e;if(t.projects.length===0)return`
      <div class="dep-work-row--canvas">
        <main class="pacom-spatial-stage" style="flex:1; min-width:0; display:flex; align-items:center; justify-content:center; padding:24px;">
          <div style="max-width:480px; width:100%;">${ln(a,o.spatial,"map-pin")}</div>
        </main>
      </div>`;const s=e.activeBuildingId?e.sortedBuildingFloors(e.activeBuildingId):[],r=s.find(d=>d.id===e.activeFloorId)??s[0],i=e.floorDevices,m=t.zones.filter(d=>d.floorId===e.activeFloorId),g=e.drawerOpen?i.find(d=>d.id===e.selectedId)??null:null,v=e.canvasSearch.trim().toLowerCase(),c=i.filter(d=>!(e.deviceFilter==="unverified"&&d.physicalInstalled||e.deviceFilter==="unplaced"&&d.planPoint||v&&!`${d.name} ${e.getZoneLabel(d.logicalZoneId)}`.toLowerCase().includes(v))),f=i.filter(d=>!d.planPoint).length,$=e.planChangeAlerts[e.activeFloorId]??null,h=i.find(d=>d.category==="lighting")??null,E=e.canvasBrush==="light_marker"&&g?.category==="lighting"&&a&&o.lightMarkers,x=!!r?.plan,b=ho(a,o.spatial,"待后端空间建档接口对接");return`
    <div class="dep-work-row--canvas">
      <main class="pacom-spatial-stage" style="flex:1; min-width:0;">
        ${x?`
            <div class="pacom-hud-search-wrap dep-marking-search" data-open="${e.hudPoolOpen}">
              <button type="button" class="pacom-btn dep-open-compact-search" data-compact-search aria-label="搜索设备与打开设备池">${Ce("search",16)}</button>
              <div class="pacom-hud-bar" style="padding:0 6px 0 12px;">
                ${Ce("search",16)}
                <input class="pacom-hud-input" name="canvasSearch" data-dep-canvas-search placeholder="搜索本层设备或功能区…" value="${n(e.canvasSearch)}" aria-label="搜索本层设备" />
                <button type="button" class="pacom-hud-pill" style="${e.hudPoolOpen?"background:var(--pacom-selected-layer); color:var(--pacom-text-primary);":""}" data-toggle-hud-pool="1">设备池 ${i.length}${f>0?` ｜ 未标记 ${f}`:""}</button>
              </div>

              ${e.hudPoolOpen?`
                  <div class="pacom-hud-sheet">
                    <div class="pacom-hud-sheet-head">
                      <strong role="heading" aria-level="3" style="font-size:14px;">${n(r?.name??"当前楼层")} 设备池<span class="pacom-heading-count">（${c.length}）</span></strong>
                      <button type="button" class="pacom-drawer-close" data-close-hud-pool="1" aria-label="收起">${Ce("x",16)}</button>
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
                 <button type="button" class="pacom-drawer-close" style="width:22px; height:22px;" data-dismiss-canvas-notice="1" aria-label="关闭提示">${Ce("x",12)}</button>
               </div>`:""}

        ${e.placingMode&&g?`<div class="dep-canvas-mode-pill" role="status">
                 <span>正在定位「${n(g.name)}」，请点击平面图落点</span>
                 <button type="button" class="dep-canvas-mode-cancel" data-toggle-place="1">取消</button>
               </div>`:E?`<div class="dep-canvas-mode-pill" role="status">
                   <span>回路灯点模式：点击平面图为「${n(g.name)}」布置灯点</span>
                   <button type="button" class="dep-canvas-mode-cancel" data-brush="device">退出</button>
                 </div>`:e.canvasBrush==="light_marker"?`<div class="dep-canvas-mode-pill" role="status">
                     <span>回路灯点模式：请先选择一台照明回路设备</span>
                     ${h?`<button type="button" class="dep-canvas-mode-cancel" data-pick-dev="${n(h.id)}">选中 ${n(_i(h))}</button>`:""}
                   </div>`:$?`<div class="dep-canvas-mode-pill" role="status">
                       <span>底图已更新至 v${$.currentVersion}，请核对本层 ${i.filter(d=>d.planPoint).length} 个点位</span>
                       <button type="button" class="dep-canvas-mode-cancel" data-open-plan-swap-review="${n(e.activeFloorId)}">核对受影响点位</button>
                     </div>`:e.canvasBrush==="zone"&&r?.plan&&!m.some(d=>d.outline)?`<div class="dep-canvas-empty-hint" role="status"><span>本层尚无已绘制的功能区。</span>
                         <button type="button" class="pacom-btn" data-jump-floor-config="${n(r.id)}">前往楼层配置</button></div>`:r?.plan&&i.length===0?`<div class="dep-canvas-empty-hint" role="status">
                         <span>本层底图已就绪，点击右上角「+ 新增设备」即可开始标记</span>
                       </div>`:""}

        <div class="pacom-canvas-stage" data-role="dep-stage" style="cursor:${e.placingMode||E?"crosshair":"grab"};">
          ${r?.plan?`
              <div class="pacom-canvas-viewport" data-role="dep-viewport" style="transform: translate(${e.panX}px, ${e.panY}px) scale(${e.zoom});">
                <div class="pacom-plan-wrap" data-role="deploy-plan">
                  <img class="pacom-plan-img" src="${n(r.plan.imageUrl)}" alt="${n(r.name)} 平面底图" />
                  ${ei(r,m,{labels:e.canvasBrush==="zone"})}
                  ${i.filter(d=>d.planPoint).map(d=>{const y=a&&e.canvasBrush==="device"&&!e.placingMode,V=d.connectivity==="online"&&!d.physicalInstalled?"pacom-dot--warning":va(d.connectivity,!!d.hardwareBinding).dot;return`
                        <button type="button" class="pacom-pin ${d.id===e.selectedId&&e.drawerOpen?"is-selected":""} ${d.connectivity==="offline"?"pacom-pin--offline":""} ${y?"is-draggable":""}"
                          style="left:${(d.planPoint.x*100).toFixed(2)}%; top:${(d.planPoint.y*100).toFixed(2)}%;"
                          data-pick-dev="${n(d.id)}" ${y?`data-drag-pin="${n(d.id)}"`:""}
                          title="${n(d.name)}${d.physicalInstalled?" ｜ 已复核":" ｜ 待复核"}${y?"（可直接拖拽调整坐标）":""}">
                          <span class="pacom-dot ${V}"></span>
                          <span>${n(_i(d))}</span>
                        </button>`}).join("")}
                  ${e.canvasBrush==="light_marker"?e.lightMarkers.filter(d=>i.some(y=>y.id===d.deviceId)).map(d=>`
                            <span class="dep-light-dot" style="left:${(d.x*100).toFixed(1)}%; top:${(d.y*100).toFixed(1)}%;" title="${n(d.label)}（${n(d.channel)}）">
                              ${Ce("sparkles",12)}<span>${n(d.label.slice(0,6))}</span>
                            </span>`).join(""):""}
                </div>
              </div>`:`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                  <div class="dep-empty-card" data-single-floor-drop="${n(e.activeFloorId)}" style="max-width:440px; width:100%;">
                    <div class="dep-empty-icon">${Ce("upload",20)}</div>
                    <strong class="dep-empty-title">${n(r?.name??"当前楼层")} 暂未上传 2D 平面底图</strong>
                    <span class="pacom-row-sub">${a&&o.spatial?"可直接将平面底图拖拽至此，或点击下方按钮原地上传，上传后立即在此标记设备。":"当前角色为只读权限，请联系项目管理员先为本层上传平面底图。"}</span>
                    ${a&&o.spatial?`<div style="display:flex; gap:8px; flex-wrap:wrap; justify-content:center;">
                             <label class="pacom-btn pacom-btn--primary" style="cursor:pointer;">
                               <span>上传 ${n(r?.name??"本层")} 平面底图</span>
                               <input type="file" name="markingNoPlanUpload_${n(e.activeFloorId)}" accept="image/*" data-upload-floor="${n(e.activeFloorId)}" style="display:none;" ${b} />
                             </label>
                             <button type="button" class="pacom-btn" data-jump-floor-config="${n(e.activeFloorId)}">前往项目配置</button>
                           </div>`:""}
                  </div>
                </div>`}
        </div>

        ${Ul(s,e.activeFloorId,"scrubber-floor")}

        ${x?`
            <div class="pacom-canvas-dock" role="toolbar" aria-label="标记图层与缩放">
              <button type="button" class="pacom-dock-btn" aria-pressed="${e.canvasBrush==="device"}" data-brush="device">设备标记</button>
              <button type="button" class="pacom-dock-btn" aria-pressed="${e.canvasBrush==="light_marker"}" data-brush="light_marker">回路灯点</button>
              <button type="button" class="pacom-dock-btn" aria-pressed="${e.canvasBrush==="zone"}" data-brush="zone">功能区</button>
              <span class="pacom-dock-sep" aria-hidden="true"></span>
              <button type="button" class="pacom-dock-icon" data-dep-zoom="out" aria-label="缩小">${Ce("minus",16)}</button>
              <button type="button" class="pacom-dock-btn" style="padding:0 8px; font-variant-numeric:tabular-nums;" data-dep-zoom="reset" data-role="dep-zoom-label">${Math.round(e.zoom*100)}%</button>
              <button type="button" class="pacom-dock-icon" data-dep-zoom="in" aria-label="放大">${Ce("plus",16)}</button>
            </div>`:""}
      </main>
      ${Jl(e,!1)}
    </div>
  `}function Rc(e){if(e.tree.projects.length===0)return ln(e.canEdit,e.caps.spatial,"list");const t=e.viewScope.level!=="floor",a=e.floorDevices,o=gl(e),s=a.filter(x=>x.connectivity==="online").length,r=a.filter(x=>x.connectivity==="offline").length,i=a.filter(Ys).length,m=!!(e.listSearch.trim()||e.listStatusFilter!=="all"||e.listCategoryFilter!=="all"),g=e.floorDeviceLoadState??{},v=t?Object.entries(g).filter(([,x])=>x.state!=="loaded"):e.activeFloorId&&g[e.activeFloorId]&&g[e.activeFloorId].state!=="loaded"?[[e.activeFloorId,g[e.activeFloorId]]]:[],c=v.length>0,f=x=>c?"":`（${x}）`,$=t?Object.values(g).filter(x=>x.state==="loaded").length:c?0:1,h=c&&v.every(([,x])=>x.state==="forbidden"),E=c?$===0?h?"当前范围无权查看设备列表（403）":"当前范围设备列表读取失败，暂无法统计数量":`筛选结果 ${o.length} 台 · 已读取 ${a.length} 台（已读 ${$} 层，另有 ${v.length} 个楼层读取失败或无权查看）`:`筛选结果 ${o.length} 台 · 当前范围 ${a.length} 台（${s} 在线、${r} 离线${i?`、${i} 待入网`:""}）`;return`
    <div class="dep-work-row--list ${e.drawerOpen?"is-drawer-open":""}">
      <div class="dep-work-main">
        ${fs("设备展示","inventory-view",[["list","清单"],["topology","拓扑"]],e.inventoryView)}
        <div class="pacom-log-toolbar">
          <div class="pacom-log-filters">
            <input class="pacom-input" name="deviceListSearch" style="width:220px;" data-list-search placeholder="搜索设备名称或功能区…" value="${n(e.listSearch)}" aria-label="搜索设备列表" />
            <select class="pacom-select" name="deviceListFilter" data-list-filter aria-label="按设备状态筛选">
              <option value="all" ${e.listStatusFilter==="all"?"selected":""}>全部状态${f(a.length)}</option>
              <option value="online" ${e.listStatusFilter==="online"?"selected":""}>仅看在线${f(s)}</option>
              <option value="offline" ${e.listStatusFilter==="offline"?"selected":""}>仅看离线${f(r)}</option>
              ${i>0||e.listStatusFilter==="waiting"?`<option value="waiting" ${e.listStatusFilter==="waiting"?"selected":""}>待入网${f(i)}</option>`:""}
              <option value="unverified" ${e.listStatusFilter==="unverified"?"selected":""}>待物理复核${f(a.filter(x=>!x.physicalInstalled).length)}</option>
            </select>
            <select class="pacom-select" name="deviceCategoryFilter" data-list-cat-filter aria-label="按设备类别筛选">
              <option value="all" ${e.listCategoryFilter==="all"?"selected":""}>全部类别</option>
              ${Object.keys(bo).map(x=>`<option value="${x}" ${e.listCategoryFilter===x?"selected":""}>${bo[x]}</option>`).join("")}
            </select>
            <button type="button" class="pacom-square-icon-btn" data-refresh-dep="1" title="刷新设备列表" aria-label="刷新设备列表">${Ce("refresh-cw",16)}</button>
          </div>
          <span class="pacom-row-sub">${n(E)}</span>
        </div>

        ${e.inventoryView==="topology"?Vl(e,o):`<div class="pacom-table-card">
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
                ${o.length===0?a.length===0?c?`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>${h?"无权查看当前范围设备（403）":"设备列表读取失败"}</strong><span>${n(v.map(([,x])=>x.message).filter(Boolean).join("；")||"请刷新重试或联系管理员核对楼层权限。")}</span><button type="button" class="pacom-btn pacom-btn--sm" style="margin-top:6px;" data-refresh-dep="1">重新加载</button></div></td></tr>`:`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>当前范围暂无登记设备</strong><span>${t?"在设备标记中选择楼层后可登记设备。":"登记设备后可到楼层图上标记位置。"}</span>${!t&&e.canEdit&&e.caps.createDevice?'<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" style="margin-top:6px;" data-open-new-dev="1">+ 新增设备</button>':""}</div></td></tr>`:`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>暂无匹配筛选条件的设备</strong><span>可调整搜索关键词或清空状态与类别筛选条件。</span>${m?'<button type="button" class="pacom-btn pacom-btn--sm" style="margin-top:6px;" data-clear-list-filter="1">清空筛选</button>':""}</div></td></tr>`:o.map(x=>`
                          <tr style="${t?"":"cursor:pointer;"} ${x.id===e.selectedId&&e.drawerOpen?"background:var(--pacom-selected-layer);":""}" ${t?"":`data-open-dev-drawer="${n(x.id)}"`}>
                            <td>
                              <div style="font-weight:450;">${n(x.name)}</div>
                              <div class="pacom-row-sub">${t?n(Oa(e.tree,x.floorId,e.viewScope.level==="all-projects"))+" · ":""}${n(e.getZoneLabel(x.logicalZoneId))} ｜ ${n(bo[x.category])} ｜ v${x.version}</div>
                              <div class="dep-compact-meta">
                                <span class="pacom-badge ${x.hardwareBinding?"pacom-badge--neutral":"pacom-badge--warning"}">${x.hardwareBinding?x.hardwareBinding.protocol.toUpperCase():"未绑定"}</span>
                                <span class="pacom-badge ${x.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${x.physicalInstalled?"已复核":"待复核"}</span>
                                ${x.planPoint?"":'<span class="pacom-badge pacom-badge--warning">未标记</span>'}
                              </div>
                            </td>
                            <td class="dep-col-secondary"><span class="${x.planPoint?"dep-coordinates":"pacom-badge pacom-badge--warning"}">${x.planPoint?`${Math.round(x.planPoint.x*100)}%, ${Math.round(x.planPoint.y*100)}%`:"未标记"}</span></td>
                            <td class="dep-col-secondary">${x.hardwareBinding?`<strong>${n(x.hardwareBinding.protocol.toUpperCase())} · ${n(x.hardwareBinding.networkAddress)}</strong><div class="pacom-row-sub">${n(x.hardwareBinding.portOrChannel||"通道待登记")}</div>`:"未绑定"}</td>
                            <td class="dep-col-secondary"><span class="pacom-badge ${x.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${x.physicalInstalled?"已复核":"待复核"}</span></td>
                            <td>${(()=>{const b=va(x.connectivity,!!x.hardwareBinding);return`<span class="pacom-badge ${b.cls}">${b.label}</span>`})()}</td>
                            <td class="dep-device-actions">
                              <div class="dep-object-actions">
                                ${t?`<button type="button" class="pacom-btn pacom-btn--sm" data-open-scoped-device="${n(x.id)}">查看设备</button>`:`<button type="button" class="pacom-btn pacom-btn--sm" data-view-binding="${n(x.id)}">查看绑定</button>
                                ${Xl("dep-device-"+x.id,x.name,`
                                ${x.hardwareBinding&&!x.physicalInstalled&&e.canEdit?`<button type="button" class="pacom-btn pacom-btn--sm" data-quick-verify-dev="${n(x.id)}">一键复核</button>`:""}
                                <button type="button" class="pacom-btn pacom-btn--sm" data-ping-dev="${n(x.id)}" ${e.canEdit?"":'disabled title="需部署编辑权限"'}>定位闪灯</button>
                                <button type="button" class="pacom-btn pacom-btn--sm" data-open-dev-params="${n(x.id)}">配置</button>
                                <button type="button" class="pacom-btn pacom-btn--sm" data-ftt-dev="${n(x.id)}" ${e.canEdit?"":'disabled title="当前角色为只读权限"'}>单机自检</button>`)}`}
                              </div>
                            </td>
                          </tr>`).join("")}
              </tbody>
            </table>
          </div>

        </div>`}
      </div>
      ${Jl(e,!0)}
    </div>
  `}function Bc(e){if(e.tree.projects.length===0)return ln(e.canEdit,e.caps.spatial,"folder-kanban");const t=ho(e.canEdit,e.caps.deviceGroups,"待后端设备分组接口对接"),a=new Map(e.floorDevices.map(c=>[c.id,c])),o=e.groupSearch.trim().toLowerCase(),s=e.groups.filter(c=>[c.name,...c.deviceIds.map(f=>a.get(f)?.name??"")].some(f=>f.toLowerCase().includes(o))),r=s.filter(c=>c.track==="mesh_auto"),i=s.filter(c=>c.track==="cloud_biz"),m=s.find(c=>c.id===e.selectedGroupId)??s[0],g=c=>{const f=c.map($=>a.get($)?.name??$).slice(0,3);return f.length===0?"暂未编排成员设备":`${f.join("、")}${c.length>3?` 等 ${c.length} 台`:""}`},v=c=>{const f=c.deviceIds.map(h=>a.get(h)),$=c.track==="mesh_auto"&&c.groupType.includes("灯")&&!f.some(h=>h?.category==="lighting");return`
    <div class="pacom-setting-row dep-group-row" data-selected="${c.id===m?.id}">
      <div class="pacom-setting-meta" style="gap:4px;">
        <span class="pacom-setting-title" style="flex-wrap:wrap; row-gap:4px;">
          <button type="button" class="dep-text-button" data-select-group="${n(c.id)}" aria-expanded="${c.id===m?.id}">${n(c.name)}</button>
          <span class="pacom-badge pacom-badge--neutral" style="white-space:nowrap;">${n(c.groupType)}</span>
          ${$?'<span class="pacom-badge pacom-badge--warning" style="white-space:nowrap;">缺照明执行端</span>':""}
        </span>
        <span class="dep-group-desc">${c.deviceIds.length} 台成员 · ${f.filter(h=>!h||h.connectivity!=="online").length} 台待检查 ｜ ${n(g(c.deviceIds))}</span>
      </div>
      <div class="pacom-setting-control">
        <button type="button" class="pacom-btn pacom-btn--sm" data-test-group="${n(c.id)}" ${e.canEdit?"":'disabled title="需部署编辑权限"'}>组控测试</button>
        ${Xl("dep-group-"+c.id,c.name,`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-group="${n(c.id)}" ${t}>编辑</button>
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
    ${m?`<section class="dep-section-card"><h3>${n(m.name)} · 成员</h3>${m.deviceIds.map(c=>{const f=a.get(c);return f?`<div class="pacom-setting-row"><span>${n(f.name)} <small>${n(va(f.connectivity,!!f.hardwareBinding).label)}</small></span><button class="pacom-btn" data-topo-jump="${n(c)}">定位设备</button></div>`:"<p>成员资料不可用</p>"}).join("")||"<p>尚未添加成员</p>"}</section>`:""}
  `}function Pc(e){if(e.tree.projects.length===0)return ln(e.canEdit,e.caps.spatial,"waypoints");const t=e.floorDevices,a=t.filter(s=>s.category==="gateway"),o=t.filter(s=>s.connectivity==="online");return`<div class="dep-summary-strip"><span>网关 <b>${a.length}</b></span><span>关联末端 <b>${t.filter(s=>s.category!=="gateway"&&s.hardwareBinding).length}</b></span><span>无线末端 <b>${t.filter(s=>s.category!=="gateway"&&s.hardwareBinding&&on(s)).length}</b> · 有线末端 <b>${t.filter(s=>s.category!=="gateway"&&s.hardwareBinding&&!on(s)).length}</b></span><span>在线 <b>${o.length} / ${t.length}</b></span><span>基线 ${e.edgeSync.version>0?`v${e.edgeSync.version}`:"待建立"} · ${e.edgeSync.dirty||!e.edgeSync.lastSyncedAt?"待同步":"已同步"}<small>最近同步 ${n(e.edgeSync.lastSyncedAt||"暂无记录")}</small></span></div>
    ${fs("设备网络关系","topo-mode",[["mesh","硬件绑定"],["business","业务联动"]],e.topoMode)}
    ${e.meshFindings.length?`<div class="dep-section-card">${e.meshFindings.map(s=>`<p>${n(s.title)} ${s.deviceId?`<button class="pacom-btn" data-topo-jump="${n(s.deviceId)}">定位</button>`:""}</p>`).join("")}<button class="pacom-btn" data-clear-mesh-findings>清除结果</button></div>`:""}
    ${e.topoMode==="mesh"?Vl(e):`<div class="dep-binding-graph">${e.groups.map(s=>`<div class="dep-graph-branch"><strong class="dep-graph-root">${n(s.name)}<small>${n(s.groupType)}</small></strong><ul class="dep-graph-targets">${s.deviceIds.map(r=>{const i=t.find(m=>m.id===r);return i?`<li><button class="dep-graph-node" data-topo-jump="${n(r)}">${n(i.name)}</button></li>`:"<li>成员资料不可用</li>"}).join("")}</ul></div>`).join("")||"<p>尚未登记业务分组</p>"}</div>`}`}function xn(e,t,a){return e?t?"":`disabled title="${n(a)}"`:'disabled title="当前角色为只读权限"'}function ti(e){const t=[...new Set([e.province?.trim(),e.city?.trim()].filter(o=>!!o))];let a=e.address?.trim()??"";for(const o of t)a.startsWith(o)&&(a=a.slice(o.length).replace(/^[\s·，,]+/u,""));return[t.join(""),a].filter(Boolean).join(" · ")}function Ql(e,t,a){const o=[e.projectType?.trim(),ti(e)].filter(Boolean).join(" · ");return`<span class="dep-project-cover" aria-hidden="true">${e.imageUrl?`<img src="${n(e.imageUrl)}" alt="">`:Ce("building-2",20)}</span>
    <span class="dep-project-root-copy"><strong class="dep-project-root-name">${n(e.name)}</strong>
      ${o?`<span class="pacom-row-sub dep-project-address">${n(o)}</span>`:""}
      <span class="pacom-row-sub dep-project-count">${a?"":"可见 "}${t} 栋楼宇</span></span>`}function Oc(e){const{projects:t,buildings:a}=e.tree,o=new Map;for(const s of a)o.set(s.projectId,(o.get(s.projectId)??0)+1);return xl("项目",t.map(s=>({id:s.id,name:s.name,search:[s.name,s.projectType,ti(s)].filter(Boolean).join(" "),html:`<button type="button" class="dep-project-card" data-global-space-pick="project:${n(s.id)}">
      ${Ql(s,o.get(s.id)??0,e.hasFullSpatialInventory)}</button>`})))}function Nc(e,t,a){const{tree:o,canEdit:s,caps:r}=e;if(o.projects.length===0)return ln(s,r.spatial,"layers","deployment",e.hasFullSpatialInventory);const i=o.projects.find(g=>g.id===e.activeProjectId);if(e.viewScope.level==="all-projects"||!i)return Oc(e);const m=o.buildings.filter(g=>g.projectId===i.id);if(e.projectDrill==="building"||e.projectDrill==="floor"){const g=m.find(v=>v.id===e.activeBuildingId)??m[0]??null;if(!g)return Gi(e,i,m);if(e.projectDrill==="floor"){const v=e.sortedBuildingFloors(g.id),c=v.find(f=>f.id===e.activeFloorId)??v[0]??null;if(c)return Vc(e,i,g,v,c,t,a)}return Uc(e,i,g)}return Gi(e,i,m)}function er(e,t,a){return a?e.managedFloorMode==="selected"?t.length?`指定楼层 · ${t.length>6?`${t.length} 个已建楼层`:t.map(o=>o.name).join("、")}`:"指定楼层 · 尚未添加":e.managedFloorMode?`整栋 · 地上 ${e.aboveFloors} 层${e.belowFloors>0?` · 地下 ${e.belowFloors} 层`:""}${e.hasRoof?" · 含 RF":""}`:`已建档 ${t.length} 层${t.some(o=>o.kind==="roof")?"（含 RF）":""} · 管理范围待确认`:`可见 ${t.length} 层${t.some(o=>o.kind==="roof")?"（含 RF）":""}`}function tr(e,t,a){return`<nav class="dep-project-location" aria-label="当前位置">
    <button type="button" class="dep-project-location-link" data-proj-drill="overview">${n(e)}</button>
    <span class="dep-project-location-sep" aria-hidden="true">›</span>
    ${a?`<button type="button" class="dep-project-location-link" data-proj-drill="building">${n(t)}</button><span class="dep-project-location-sep" aria-hidden="true">›</span><span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${n(a)}</span>`:`<span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${n(t)}</span>`}
  </nav>`}function Gi(e,t,a){const{canEdit:o,caps:s}=e,r=xn(o,s.spatial,"待后端空间建档接口对接"),i=xn(o,s.createBuilding,"暂不支持创建楼宇与楼层"),m=kc(t),g=e.hasProjectMap&&t.location?.confirmed&&xo(t.location)&&Yn(t.location.crs),v=ti(t),c=e.hasFullSpatialInventory,f=!o||!s.createBuilding,$=t.description?.trim(),h=m?`<a href="${n(m)}" target="_blank" rel="noopener noreferrer">查看地图</a>`:g?`<details data-recorded-map><summary>查看地图</summary><span role="status"></span><figure hidden>
        <img alt="${n(t.name)}项目位置"><span aria-hidden="true" class="reg-map-pin">${Ce("map-pin",20)}</span>
        <figcaption class="reg-map-attribution"></figcaption></figure></details>`:"";return`
    <section class="dep-project-config dep-project-config--overview" aria-label="项目资料与楼宇">

      <div class="dep-project-strip">
        <div class="dep-project-summary-row"><div class="dep-project-strip-main">
          ${Ql(t,a.length,c)}
        </div>
        <button type="button" class="dep-project-location-link dep-directory-back" data-global-space-pick="all">${Ce("chevron-left",14)} 全部项目</button>
        ${o?`<button type="button" class="pacom-btn" data-open-edit-proj="1" ${r}>${Ce("pencil",16)} 编辑项目</button>`:""}
        </div>
        <details class="dep-project-record"><summary><span>项目资料</span>${Ce("chevron-down",16)}</summary>
          <dl>${v||h||t.location?`<dt>项目地址</dt><dd>${n(v)}${h}${t.location&&!t.location.confirmed?'<span class="pacom-row-sub">项目位置待核对</span>':""}</dd>`:""}
            <dt>项目时区</dt><dd>${t.timezone?n(Dl(t.timezone)):"尚未设置"}</dd>
            ${$?`<dt>项目说明</dt><dd class="dep-project-description">${n($)}</dd>`:""}
          </dl></details>
      </div>
      ${a.length===0?`<section class="dep-first-project dep-first-building">
            <span class="dep-first-icon" aria-hidden="true">${Ce("building-2",20)}</span>
            <h3>${c?"尚无楼宇":"暂无可访问的楼宇"}</h3>
            <p>${f?"请联系机构管理员核对楼宇访问范围。":c?"创建项目中的第一栋楼宇。":"可创建楼宇，或联系机构管理员核对现有楼宇的访问范围。"}</p>
            ${f?"":`<button type="button" class="pacom-btn" data-open-new-bld="1">${Ce("plus",16)} 创建楼宇</button>`}
          </section>`:xl("楼宇",a.map(E=>{const x=e.sortedBuildingFloors(E.id),b=E.managedFloorMode==="whole"&&c?ms(E,x):[],d=er(E,x,c);return{id:E.id,name:E.name,search:[E.name,d].join(" "),html:`<button type="button" class="dep-project-card" data-drill-building="${n(E.id)}" aria-label="进入 ${n(E.name)} 楼层配置">
                <span class="dep-project-cover" aria-hidden="true">${E.imageUrl?`<img src="${n(E.imageUrl)}" alt="">`:Ce("building-2",20)}</span>
                <span class="dep-project-root-copy"><strong class="dep-project-root-name">${n(E.name)}</strong>
                <span class="pacom-row-sub dep-project-address">${n(d)}</span></span></button>
                ${o?`<div class="dep-directory-actions">${b.length?`<button type="button" class="pacom-btn pacom-btn--ghost" data-fill-missing-floors="${n(E.id)}" ${r}>补齐 ${b.length} 个规划楼层</button>`:""}
                <button type="button" class="pacom-btn pacom-btn--ghost" data-edit-building="${n(E.id)}" ${r}>编辑</button></div>`:""}`}}),o?`<button type="button" class="pacom-btn" data-open-new-bld ${i}>${Ce("plus",16)} 创建楼宇</button>`:"")}
    </section>
  `}function Uc(e,t,a){const{canEdit:o,caps:s}=e,r=xn(o,s.spatial,"待后端空间建档接口对接"),i=e.sortedBuildingFloors(a.id),m=i.filter(b=>!b.plan),g=m.length,v=g===1?m[0]:null,c=i.filter(b=>e.tree.zones.filter(d=>d.floorId===b.id).length===0).length,f=e.hasFullSpatialInventory&&a.managedFloorMode==="whole"?ms(a,i):[],$=i.filter(b=>!b.areaSqm),h=$.filter(b=>b.kind==="above"?!0:b.kind==="below"?e.batchAreaIncludeBelow:b.kind==="roof"?e.batchAreaIncludeRoof:!1),E=e.floorListSearch.trim().toLowerCase(),x=i.filter(b=>{if(e.floorListFilter==="missing_plan"&&b.plan||e.floorListFilter==="missing_zone"&&e.tree.zones.filter(d=>d.floorId===b.id).length>0)return!1;if(E){const d=e.tree.zones.filter(y=>y.floorId===b.id).map(y=>y.name).join(" ");if(!`${b.name} ${d}`.toLowerCase().includes(E))return!1}return!0});return`
    <div class="dep-project-config dep-project-config--building">
    <div class="dep-drill-bar">
      <div class="dep-project-heading-copy">
        ${tr(t.name,a.name)}
        <details class="dep-building-photo"><summary><span role="heading" aria-level="3">整栋楼宇图</span></summary>${a.imageUrl?`<img loading="lazy" src="${n(a.imageUrl)}" alt="${n(a.name)}整栋楼宇图">`:`<p class="pacom-row-sub">尚未上传楼宇图片。</p>${o&&s.spatial?`<button type="button" class="pacom-btn" data-edit-building="${n(a.id)}">上传楼宇图片</button>`:""}`}</details>
        <div class="dep-project-heading-meta">
        <span class="pacom-row-sub dep-project-managed-description">${n(er(a,i,e.hasFullSpatialInventory))}</span>
        </div>
      </div>
      <div class="pacom-unified-head-actions">
        <div class="dep-row-menu-wrap dep-l2-more-wrap">
          <button type="button" class="pacom-square-icon-btn" data-toggle-l2-more="1" aria-haspopup="menu" aria-expanded="${e.l2MoreOpen}" aria-label="更多楼宇操作" title="更多楼宇操作">
            ${Ce("more-horizontal",16)}
          </button>
          ${e.l2MoreOpen?`<div class="dep-row-menu" role="menu" style="min-width:148px;">
                   <button type="button" class="dep-row-menu-item" role="menuitem" data-edit-building="${n(a.id)}" ${r}>楼宇参数</button>
                   ${$.length>0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-batch-fill-area="${n(a.id)}" ${r}>批量填面积</button>`:""}
                   ${i.length>0&&f.length>0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-fill-missing-floors="${n(a.id)}" ${r}>补齐缺失 ${f.length} 层</button>`:""}
                   ${i.length>0&&g===0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-open-batch-modal="1" ${r}>批量替换底图</button>`:""}
                 </div>`:""}
        </div>
        ${i.length?`<button type="button" class="pacom-btn" data-open-new-floor="1" ${r}>新增楼层</button>`:""}
        ${v?`<label class="pacom-btn pacom-btn--primary dep-project-upload" style="opacity:${!o||!s.spatial?"0.45":"1"};">
                 <span>上传 ${n(v.name)} 底图</span>
                 <input type="file" class="dep-project-file-input" name="singleMissingPlan_${n(v.id)}" accept="image/*" data-upload-floor="${n(v.id)}" ${r} />
               </label>`:g>1?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-batch-modal="1" ${r}>批量上传底图</button>`:""}
      </div>
    </div>

    ${i.length===0?`
        <div class="dep-empty-card">
          <div class="dep-empty-icon">${Ce("layers",20)}</div>
          <strong class="dep-empty-title">${n(a.name)} 暂无楼层</strong>
          <span class="pacom-row-sub">先添加需要管理的楼层，再上传对应的平面底图。</span>
          <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-floor="1" ${r}>新增楼层</button>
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
                       <input class="pacom-input" name="batchStdArea" type="number" step="0.1" min="1" placeholder="填写实际标准层面积" required ${r} />
                     </label>
                     <div style="display:flex; align-items:center; gap:14px; padding-bottom:6px; font-size:13px; color:var(--pacom-text-secondary); flex-wrap:wrap;">
                       <label style="display:inline-flex; align-items:center; gap:6px; cursor:pointer;"><input type="checkbox" name="incBelow" data-batch-area-opt="below" ${e.batchAreaIncludeBelow?"checked":""} />包含地下层</label>
                       <label style="display:inline-flex; align-items:center; gap:6px; cursor:pointer;"><input type="checkbox" name="incRoof" data-batch-area-opt="roof" ${e.batchAreaIncludeRoof?"checked":""} />包含屋面层 (RF)</label>
                     </div>
                   </div>
                   <div style="display:inline-flex; gap:8px;">
                     <button type="button" class="pacom-btn pacom-btn--sm" data-close-batch-area="1">取消</button>
                     <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${h.length===0||!o||!s.spatial?"disabled":""}>应用至 ${h.length} 个空缺层</button>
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
                ${x.length===0?'<tr><td colspan="6"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>当前筛选无匹配楼层</strong><span>可切换回「全部」查看已建楼层。</span></div></td></tr>':x.map(b=>{const d=e.tree.zones.filter(y=>y.floorId===b.id);return`
                            <tr style="cursor:pointer;" data-drill-floor="${n(b.id)}">
                              <td>
                                <div style="display:inline-flex; align-items:center; gap:8px;">
                                  <span class="pacom-dot ${b.plan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                  <strong>${n(b.name)}</strong>
                                </div>
                              </td>
                              <td><span class="pacom-row-sub">${b.areaSqm?`${b.areaSqm} m²`:"—"}</span></td>
                              <td><div class="dep-project-boundary-summary">${b.managementBoundary?.mode==="partial"?`<span>部分区域</span><span class="pacom-row-sub">${n(b.managementBoundary.areaName)}</span>${In(b)?'<span class="pacom-badge pacom-badge--warning">边界待复核</span>':""}`:"<span>整层</span>"}</div></td>
                              <td>
                                <div style="display:inline-flex; align-items:center; gap:8px;">
                                  ${b.plan?`<button type="button" class="dep-floor-thumb" data-open-lightbox="1" data-lb-title="${n(a.name)} ${n(b.name)} 平面底图" data-lb-src="${n(b.plan.imageUrl)}" title="查看大图"><img src="${n(b.plan.imageUrl)}" alt="${n(b.name)}" /></button>
                                         <span class="pacom-badge ${e.planChangeAlerts[b.id]?"pacom-badge--warning":"pacom-badge--online"}">${e.planChangeAlerts[b.id]?"换图待核对":"已就绪"}</span>`:'<span class="pacom-badge pacom-badge--warning">待上传</span>'}
                                  <label class="pacom-btn pacom-btn--ghost pacom-btn--sm dep-project-upload" data-stop-row="1" style="opacity:${!o||!s.spatial?"0.45":"1"};">
                                    <span>${b.plan?"替换":"上传"}</span>
                                    <input type="file" class="dep-project-file-input" name="floorPlan_${n(b.id)}" accept="image/*" data-upload-floor="${n(b.id)}" ${r} />
                                  </label>
                                </div>
                              </td>
                              <td>
                                ${d.length>0?`<span>${d.length} 区</span> <span class="pacom-row-sub" style="margin-left:4px;">${n(d.slice(0,2).map(y=>y.name.replace(new RegExp(`^${b.name}\\s*`,"i"),"")).join("、"))}${d.length>2?"…":""}</span>`:'<span class="pacom-row-sub">未划分</span>'}
                              </td>
                              <td>
                                <div style="display:flex; justify-content:flex-end; gap:6px;">
                                  <button type="button" class="pacom-btn pacom-btn--sm" data-drill-floor-btn="${n(b.id)}">${o?"配置楼层":"查看楼层"}</button>
                                </div>
                              </td>
                            </tr>`}).join("")}
              </tbody>
            </table>
          </div>
          <div class="pacom-table-footer">
            <span>显示 ${x.length} / ${i.length} 层 ｜ 已传底图 ${i.length-g} 层</span>
          </div>
        </div>`}
    </div>
  `}function Vc(e,t,a,o,s,r,i){const{canEdit:m,caps:g}=e,v=xn(m,g.spatial,"待后端空间建档接口对接"),c=xn(m,g.floorDocs,"待后端工程资料接口对接"),f=e.tree.zones.filter(y=>y.floorId===s.id),$=e.floorDocs.filter(y=>y.floorId===s.id),h=e.floorDevices.filter(y=>y.floorId===s.id),E=e.floorDeviceLoadState?.[s.id],x=es(s.id,e.tree,e.session.scope,g.spatial,e.buildingDevicesByFloor.get(s.id),E),b=o.filter(y=>y.id!==s.id),d=m&&g.spatial;return`
    <div class="dep-project-config dep-project-config--floor">
    <div class="dep-drill-bar">
      <div class="dep-project-heading-copy">
        ${tr(t.name,a.name,s.name)}
        <div class="dep-project-heading-meta">
          <span class="pacom-row-sub">${s.plan?`底图 v${s.plan.planVersion}`:"待上传底图"} · ${f.length} 个功能区</span>
        </div>
      </div>
      ${s.plan?`<div class="pacom-unified-head-actions">
        <button type="button" class="pacom-btn" data-jump-floor-marking="${n(s.id)}">前往设备标记 →</button>
      </div>`:""}
    </div>

    <div class="dep-floor-workbench">
      <div class="dep-fit-area"><button type="button" class="dep-whole-building" data-return-whole aria-label="返回整栋楼宇" title="整栋楼宇">${Ce("building-2",16)}</button>${Ul(o,s.id,"drill-floor-btn")}${s.plan?jc():""}</div>
      <button type="button" data-floor-inspector class="pacom-btn dep-inspector-switch" aria-expanded="true">收起详情</button>
      ${s.plan?r(s):""}
    <div class="dep-plan-preview-box" ${d?`data-single-floor-drop="${n(s.id)}"`:""}>
      ${s.plan?`<div class="dep-plan-toolbar">
        <button type="button" class="dep-plan-tool-btn" data-open-lightbox="1" data-lb-title="${n(a.name)} ${n(s.name)} 平面底图" data-lb-src="${n(s.plan.imageUrl)}">查看大图</button>
        <label class="dep-plan-tool-btn dep-project-upload" style="opacity:${d?"1":"0.45"};">
          <span>替换底图</span>
          <input type="file" class="dep-project-file-input" name="floorPlanDrop_${n(s.id)}" accept="image/*" data-upload-floor="${n(s.id)}" ${v} />
        </label>
        ${s.managementBoundary?.mode==="partial"||f.some(y=>y.outline)?"":`<button type="button" class="dep-plan-tool-btn" style="color:var(--pacom-status-critical);" data-clear-floor-plan="${n(s.id)}" ${v}>移除底图</button>`}
      </div>`:""}
      ${s.plan?i(s):`<div class="dep-plan-empty-drop">
               <div class="dep-empty-icon">${Ce("upload",20)}</div>
               <strong role="heading" aria-level="3" style="font-size:14px; color:var(--pacom-text-primary);">${n(s.name)} 尚未上传平面底图</strong>
               <span class="pacom-row-sub">${d?"拖拽图片到此处，或选择文件。支持 WebP / PNG / JPG。":m?"底图上传功能暂不可用。":"可由具有编辑权限的成员上传底图。"}</span>
               ${d?`<label class="pacom-btn pacom-btn--primary dep-project-upload">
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
        <span class="pacom-row-sub">${E?.state==="loaded"?`已关联 ${h.length} 台设备`:"设备清单待核实"} ｜ ${f.length} 个功能区</span>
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
          <button type="button" class="pacom-btn pacom-btn--danger" data-delete-floor="${n(s.id)}" ${x?`disabled title="${n(x)}"`:""}>删除楼层</button>
        </div>

        <div class="pacom-setting-row" style="justify-content:space-between; gap:12px;">
          <div style="display:flex; align-items:center; gap:8px;">
            <div class="pacom-tabs" role="tablist" aria-label="楼层附属配置">
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorDetailTab==="zones"}" data-floor-detail-tab="zones">功能区（${f.length}）</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorDetailTab==="docs"}" data-floor-detail-tab="docs">工程资料（${$.length}）</button>
            </div>
            ${kn("功能区与工程资料说明","功能区用于按办公区、实验区、会议室等逻辑范围归类设备与策略；跨楼层复用名称和类型，轮廓在各层图纸上分别绘制。")}
          </div>
          ${e.floorDetailTab==="zones"?f.length>0&&b.length>0?`<button type="button" class="pacom-btn" data-open-copy-zones="${n(s.id)}" ${v}>复用至其他层…</button>`:"":`<label class="pacom-btn" style="cursor:${!m||!g.floorDocs?"not-allowed":"pointer"}; opacity:${!m||!g.floorDocs?"0.45":"1"};">
                   <span>+ 关联文件</span>
                   <input type="file" name="attachDoc_${n(s.id)}" accept=".pdf,.xlsx,.xls,.csv,.doc,.docx,.dwg,.png,.jpg,.jpeg,.webp,.txt" data-attach-doc="${n(s.id)}" style="display:none;" ${c} />
                 </label>`}
        </div>

        ${e.floorDetailTab==="zones"?`
              ${f.length===0?`
                  <div class="pacom-setting-row" style="flex-direction:column; align-items:flex-start; gap:10px;">
                    <span class="pacom-row-sub">可用模板批量添加功能区名称，再在图上绘制轮廓。</span>
                    <div style="display:flex; flex-wrap:wrap; gap:8px;">
                      ${zl.map(y=>`<button type="button" class="pacom-btn pacom-btn--sm" data-apply-zone-tpl="${n(y.key)}" data-tpl-floor="${n(s.id)}" ${v}>+ ${n(y.label)}</button>`).join("")}
                    </div>
                  </div>`:f.map(y=>e.editingZoneId===y.id?`
                            <form class="pacom-setting-row" style="gap:10px; justify-content:flex-start; align-items:flex-end;" data-save-edit-zone="${n(y.id)}" data-zone-floor="${n(s.id)}">
                              <label class="dep-field" style="width:220px;">
                                <span class="dep-field-label">功能区名称</span>
                                <input class="pacom-input" name="zName" maxlength="80" value="${n(y.name)}" required ${v} />
                              </label>
                              <label class="dep-field" style="width:140px;">
                                <span class="dep-field-label">空间类型</span>
                                <select class="pacom-select" name="zCat" ${v}>
                                  ${Object.keys(Vn).map(V=>`<option value="${V}" ${y.category===V?"selected":""}>${Vn[V]}</option>`).join("")}
                                </select>
                              </label>
                              <button type="submit" class="pacom-btn pacom-btn--primary" ${v}>保存</button>
                              <button type="button" class="pacom-btn" data-cancel-edit-zone="1">取消</button>
                            </form>`:`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">${n(y.name)} <span class="pacom-badge pacom-badge--neutral">${n(Vn[y.category]??y.category)}</span></span><span class="pacom-row-sub">${y.outline?Gn(y,s)?"轮廓待复核":"已绘制轮廓":"待绘制"}</span>
                              </div>
                              <div class="pacom-setting-control">
                                ${s.plan?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-zone-list-draw="${n(y.id)}" ${In(s)?'disabled title="请先复核管理边界"':v}>${y.outline?Gn(y,s)?"复核轮廓":"编辑轮廓":"绘制轮廓"}</button>`:""}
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
              </form>`:$.length===0?'<div class="pacom-setting-row"><span class="pacom-row-sub">本层暂无关联竣工图纸或设备手册，可点击右上角「+ 关联文件」挂载。</span></div>':$.map(y=>`
                    <div class="pacom-setting-row">
                      <div class="pacom-setting-meta">
                        <span class="pacom-setting-title">${n(y.name)}</span>
                        <span class="pacom-row-sub">${n(y.boundScope)} · ${y.planVersion?`关联底图 v${y.planVersion}`:"未记录底图版本"} ｜ ${n(y.size)} ｜ ${n(y.updatedAt)}</span>
                      </div>
                      <div class="pacom-setting-control">
                        <select class="pacom-select" name="docCat_${n(y.id)}" data-doc-category="${n(y.id)}" aria-label="资料分类" style="width:108px;" ${xn(m,g.manageDocs,"待后端资料分类接口对接")}>
                          ${fc.map(V=>`<option value="${V}" ${y.category===V?"selected":""}>${V}</option>`).join("")}
                        </select>
                        <button type="button" class="pacom-btn pacom-btn--sm" data-preview-doc="${n(y.id)}">${y.fileUrl?"打开":"查阅"}</button>
                        <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-doc="${n(y.id)}" ${xn(m,g.manageDocs,"待后端工程资料删除接口对接")}>删除</button>
                      </div>
                    </div>`).join("")}
      </div>
    </section>
    </div>
  `}function No(e,t,a){const o=e.projects.find(i=>i.id===t?.projectId);if(!o)return{level:"overview",projectId:(e.projects.find(m=>m.id===a)??e.projects[0])?.id??""};const s=e.buildings.find(i=>i.id===t?.buildingId&&i.projectId===o.id);if(!s||t?.level==="overview")return{level:"overview",projectId:o.id};const r=e.floors.find(i=>i.id===t?.floorId&&i.buildingId===s.id);return!r||t?.level!=="floor"?{level:"building",projectId:o.id,buildingId:s.id}:{level:"floor",projectId:o.id,buildingId:s.id,floorId:r.id}}function Rn(e,t){return e.querySelector(`[name="${t}"]`)?.value??""}function Hc(e,t){const a=e.querySelector('[name="bFloorMode"]:checked')?.value;return{name:Rn(e,"bName"),area:Rn(e,"bArea"),stdFloorArea:Rn(e,"bStdFloorArea"),above:Rn(e,"bAbove"),below:Rn(e,"bBelow"),hasRoof:e.querySelector('[name="bRoof"]')?.checked??!1,floorMode:a==="whole"||a==="selected"?a:"",selectedFloors:Rn(e,"bSelectedFloors"),imageUrl:t}}function Ki(e,t){const a=e.name.trim(),o=e.area.trim()?Number(e.area):null;if(!a||o!==null&&(!Number.isFinite(o)||o<0))return null;const s={};if(a!==t.name.trim()&&(s.name=a),o!==(t.areaSqm??null)&&(s.areaSqm=o),e.imageUrl&&e.imageUrl!==t.imageUrl&&(s.imageUrl=e.imageUrl),t.managedFloorMode!=="selected"&&(e.above!==String(t.aboveFloors)||e.below!==String(t.belowFloors)||e.hasRoof!==t.hasRoof)){const r=Number(e.above),i=Number(e.below);if(!e.above.trim()||!e.below.trim()||!Number.isInteger(r)||r<0||r>Ut.above||!Number.isInteger(i)||i<0||i>Ut.below||!(r||i||e.hasRoof))return null;r!==t.aboveFloors&&(s.aboveFloors=r),i!==t.belowFloors&&(s.belowFloors=i),e.hasRoof!==t.hasRoof&&(s.hasRoof=e.hasRoof)}return s}function ro(e,t){e.selected=t,e.insertAfter=void 0;const a=e.vertices[t];a&&(e.cursor={...a})}function Wc(e,{floor:t,zones:a}){const o=a.find(s=>s.id===e.id);return(!e.id||!!o)&&e.revision===(o?.revision??0)&&e.planVersion===t.plan?.planVersion&&e.boundaryRevision===(t.managementBoundary?.revision??0)}const Bn=e=>Math.round(Math.max(0,Math.min(1,e))*1e4)/1e4,Zc={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},Uo=e=>`left:${e.x*100}%;top:${e.y*100}%`;function Gc(){const e=new Map,t=new Map;function a(r,i){if(!r.plan)return;const m=structuredClone(i?.outline?.vertices??[]);e.set(r.id,{id:i?.id,name:i?.name??"",category:i?.category??"office",revision:i?.revision??0,planVersion:r.plan.planVersion,boundaryRevision:r.managementBoundary?.revision??0,vertices:m,history:[],selected:-1,cursor:m.at(-1)??{x:.5,y:.5},saving:!1,error:""}),i&&t.set(r.id,i.id)}function o(r){const{floor:i,zones:m,devices:g,canWrite:v}=r;if(!i.plan)return"";const c=e.get(i.id),f=c&&v(c.id)?c:void 0,$=m.find(y=>y.id===t.get(i.id)),h=In(i),E=!!(f&&(f.conflict||!Wc(f,r))),x=!!f&&!E,b=m.filter(y=>y.outline).length,d=f?.saving?" disabled":"";return`<section class="dep-zone-studio" data-zone-workspace="${n(i.id)}" aria-label="楼层功能区图纸">
      <div class="dep-zone-tools">
        ${f?`<strong role="heading" aria-level="3">${f.id?"编辑功能区":"绘制功能区"}</strong>`:`${m.length>6?'<input class="pacom-input" type="search" placeholder="搜索功能区" aria-label="搜索本层功能区" data-zone-search>':""}<label class="dep-zone-choice">功能区
          <select class="pacom-select" data-zone-choice>
            <option value="">全部功能区（${m.length}）</option>
            ${m.map(y=>`<option value="${n(y.id)}"${y.id===$?.id?" selected":""}>${n(y.name)}${y.outline?Gn(y,i)?" · 待复核":"":" · 待绘制"}</option>`).join("")}
          </select></label>
          ${$&&v($.id)?`<button type="button" class="pacom-btn" data-zone-edit${h?" disabled":""}>${$.outline?Gn($,i)?"复核轮廓":"编辑轮廓":"绘制轮廓"}</button>
            <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-remove>删除功能区</button>`:""}
          ${v()?`<button type="button" class="pacom-btn" data-zone-new${h?" disabled":""}>绘制功能区</button>`:""}`}
      </div>
      ${x?`<div class="dep-zone-tools">
        <label class="dep-boundary-field"><span>功能区名称</span><input class="pacom-input" maxlength="80" data-zone-name value="${n(f.name)}"${d}></label>
        <label class="dep-boundary-field"><span>空间类型</span><select class="pacom-select" data-zone-type${d}>${Object.entries(Vn).map(([y,V])=>`<option value="${y}"${f.category===y?" selected":""}>${V}</option>`).join("")}</select></label>
      </div>`:""}
      <div class="dep-zone-paper"><div class="dep-zone-image">
        <img src="${n(i.plan.imageUrl)}" alt="${n(i.name)} 平面底图" draggable="false">
        ${ei(i,m,{selectedId:$?.id,omitId:x?f.id:void 0,action:f?void 0:"pick-zone",labels:!f})}
        ${g.filter(y=>y.floorId===i.id&&y.planPoint).map(y=>`<span class="dep-zone-device" data-zone-device="${n(y.id)}" style="${Uo(y.planPoint)}" title="${n(y.name)}"></span>`).join("")}
        ${x?`<div class="dep-zone-draw" data-zone-canvas tabindex="0" aria-label="功能区图纸。方向键移动光标，回车落点。">
          <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true"><polygon class="plan-zone-shape is-selected" data-zone-line /></svg>
          <div data-zone-handles aria-hidden="true"></div><span class="dep-zone-cursor" data-zone-cursor></span>
        </div>`:""}
      </div></div>
      ${E?`<p role="status">图纸、边界或功能区已更新。请重新载入后核对轮廓。</p>
        <div class="dep-zone-tools"><button type="button" class="pacom-btn" data-zone-reload>载入最新图纸</button><button type="button" class="pacom-btn" data-zone-cancel>取消</button></div>`:""}
      ${x?`<p class="pacom-row-sub">沿边线依次点选顶点。可拖动顶点，或选中顶点后在图上点选新位置。键盘用方向键移动，回车落点。</p>
        <div class="dep-zone-tools">
          <select class="pacom-select" data-zone-vertex aria-label="选择要编辑的顶点"${d}></select>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-insert${d}>在其后加点</button>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-drop-vertex${d}>删除顶点</button>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-undo${d}>撤销</button>
          <span class="pacom-row-sub" data-zone-count aria-live="polite"></span>
        </div>
        <p class="dep-boundary-error" role="status" data-zone-error></p>
        <div class="dep-zone-tools dep-zone-commit"><button type="button" class="pacom-btn" data-zone-cancel${d}>取消</button>
          <button type="button" class="pacom-btn pacom-btn--primary" data-zone-save>${f.saving?"保存中…":"保存功能区"}</button></div>`:!E&&(h||b<m.length)?`<p class="pacom-row-sub">${h?"请先在管理边界中复核新图纸，再编辑功能区。":`本层有 ${m.length-b} 个功能区待绘制。`}</p>`:""}
    </section>`}function s(r,i,m){const{floor:g,zones:v}=i,c=r.querySelector("[data-zone-workspace]");if(!c||c.dataset.zoneWorkspace!==g.id)return;const f=C=>c.querySelector(C),$=C=>{c.isConnected&&(c.outerHTML=o(i),s(r,i,m),r.querySelector(C)?.focus())},h=C=>{t.set(g.id,C),$("[data-zone-choice]")};f("[data-zone-search]")?.addEventListener("input",C=>{const W=C.currentTarget.value.trim().toLowerCase();c.querySelectorAll("[data-zone-choice] option").forEach(J=>{J.hidden=!!J.value&&!J.text.toLowerCase().includes(W)})}),f("[data-zone-choice]")?.addEventListener("change",C=>h(C.currentTarget.value)),c.querySelectorAll("[data-pick-zone]").forEach(C=>C.addEventListener("click",()=>h(C.dataset.pickZone)));const E=v.find(C=>C.id===t.get(g.id));f("[data-zone-new]")?.addEventListener("click",()=>{a(g),$("[data-zone-name]")}),f("[data-zone-edit]")?.addEventListener("click",()=>{a(g,E),$("[data-zone-name]")}),f("[data-zone-remove]")?.addEventListener("click",()=>{E&&m.remove(E)}),f("[data-zone-cancel]")?.addEventListener("click",()=>{e.delete(g.id),$("[data-zone-choice]")}),f("[data-zone-reload]")?.addEventListener("click",async()=>{e.delete(g.id),await m.reload()});const x=e.get(g.id),b=f("[data-zone-canvas]");if(!x||!b)return;const d=x,y=f("[data-zone-vertex]"),V=f("[data-zone-save]"),ee=f("[data-zone-name]"),de=f("[data-zone-type]"),fe=f("[data-zone-drop-vertex]"),pe=f("[data-zone-insert]"),re=f("[data-zone-undo]"),B=f("[data-zone-handles]"),le=f("[data-zone-line]"),oe=f("[data-zone-cursor]"),be=f("[data-zone-error]"),se=f("[data-zone-count]");function Ue(C){le.setAttribute("points",Gs(C)),B.innerHTML=C.map((W,J)=>`<i class="dep-zone-handle${J===d.selected?" is-selected":""}" style="${Uo(W)}"></i>`).join(""),oe.style.cssText=Uo(d.cursor)}function Ze(){Ue(d.vertices);const C=d.insertAfter===void 0?"新增顶点":`在顶点 ${d.insertAfter+1} 后新增`;y.innerHTML=`<option value="-1">${C}</option>`+d.vertices.map((J,ve)=>`<option value="${ve}">顶点 ${ve+1}</option>`).join(""),y.value=String(d.selected),fe.disabled=d.saving||d.selected<0,pe.disabled=fe.disabled||d.vertices.length>=fo,re.disabled=d.saving||!d.history.length,se.textContent=`${d.vertices.length} 个顶点`;const W=br(g,v,d.vertices,d.id);be.textContent=d.error||(d.vertices.length>=3?W:""),be.hidden=!be.textContent,V.disabled=d.saving||!d.name.trim()||!!W}function Z(C,W){d.history.push(d.vertices),d.vertices=C,ro(d,W),d.error="",Ze()}function D(C){if(!d.saving)if(d.cursor=C,d.selected>=0){const W=d.vertices[d.selected];(W.x!==C.x||W.y!==C.y)&&Z(d.vertices.map((J,ve)=>ve===d.selected?C:J),d.selected)}else if(d.vertices.length<fo){const W=[...d.vertices];W.splice(d.insertAfter===void 0?W.length:d.insertAfter+1,0,C),Z(W,-1)}else d.error=`最多可绘制 ${fo} 个顶点。`,Ze()}const ue=C=>{const W=b.getBoundingClientRect();return{x:Bn((C.clientX-W.left)/W.width),y:Bn((C.clientY-W.top)/W.height)}};let q;b.addEventListener("pointerdown",C=>{if(C.button!==0||d.saving||q)return;C.preventDefault(),b.focus({preventScroll:!0});const W=ue(C),J=b.getBoundingClientRect();let ve=-1,We=C.pointerType==="touch"?13:8;d.vertices.forEach((at,K)=>{const me=Math.hypot((W.x-at.x)*J.width,(W.y-at.y)*J.height);me<We&&(ve=K,We=me)}),ve>=0&&ro(d,ve),q={id:C.pointerId,vertex:ve,x:C.clientX,y:C.clientY},b.setPointerCapture(C.pointerId),Ze()}),b.addEventListener("pointermove",C=>{if(q?.id!==C.pointerId||q.vertex<0)return;const W=ue(C);Ue(d.vertices.map((J,ve)=>ve===q.vertex?W:J))}),b.addEventListener("pointerup",C=>{if(q?.id!==C.pointerId)return;const W=Math.hypot(C.clientX-q.x,C.clientY-q.y)>2;q.vertex<0||W?D(ue(C)):Ze(),q=void 0}),b.addEventListener("pointercancel",()=>{q=void 0,Ze()}),b.addEventListener("keydown",C=>{if(d.saving)return;const W=Zc[C.key];if(W){C.preventDefault();const J=C.shiftKey?.05:.01;d.cursor={x:Bn(d.cursor.x+W[0]*J),y:Bn(d.cursor.y+W[1]*J)},oe.style.cssText=Uo(d.cursor)}else(C.key==="Enter"||C.key===" ")&&(C.preventDefault(),D({...d.cursor}))}),y.addEventListener("change",()=>{ro(d,Number(y.value)),Ze(),b.focus()}),ee.addEventListener("input",()=>{d.name=ee.value,Ze()}),de.addEventListener("change",()=>{d.category=de.value}),pe.addEventListener("click",()=>{const C=d.selected,W=d.vertices[C],J=d.vertices[(C+1)%d.vertices.length];ro(d,-1),d.insertAfter=C,d.cursor={x:Bn((W.x+J.x)/2),y:Bn((W.y+J.y)/2)},Ze(),b.focus()}),fe.addEventListener("click",()=>{Z(d.vertices.filter((C,W)=>W!==d.selected),-1),b.focus()}),re.addEventListener("click",()=>{d.vertices=d.history.pop(),ro(d,-1),d.error="",Ze(),b.focus()}),V.addEventListener("click",async()=>{if(!(V.disabled||d.saving)){d.saving=!0;for(const C of c.querySelectorAll("input,select,button"))C.disabled=!0;V.textContent="保存中…";try{const C=await m.save({id:d.id,name:d.name.trim(),category:d.category,floorId:g.id,expectedRevision:d.revision,drawing:{vertices:structuredClone(d.vertices),expectedPlanVersion:d.planVersion,expectedBoundaryRevision:d.boundaryRevision}});e.get(g.id)===d&&e.delete(g.id),t.set(g.id,C.id),m.saved(C)}catch(C){d.saving=!1,d.conflict=[404,409,412].includes(Number(C?.status))||/^(404|409|412) /.test(String(C instanceof Error?C.message:C)),d.error=(C instanceof Error?C.message:String(C)).replace(/^\d{3} [A-Z_]+: /,""),c.isConnected?$(d.conflict?"[data-zone-reload]":"[data-zone-name]"):r.querySelector("[data-zone-workspace]")?.dataset.zoneWorkspace===g.id&&await m.reload()}}}),Ze()}return{render:o,bind:s,open(r,i){e.has(r.id)||a(r,i)},removed(r,i){e.get(r)?.id===i&&e.delete(r),t.get(r)===i&&t.delete(r)}}}const Vo=e=>Math.round(Math.max(0,Math.min(1,e))*1e4)/1e4;function ar(e,t){const a=e.map(({x:i,y:m})=>`${i*1e3},${m*1e3}`).join(" "),o=e.length>=3?`<polygon class="dep-boundary-outline" points="${a}"/>`:`<polyline class="dep-boundary-outline" points="${a}"/>`,s=e.map(({x:i,y:m})=>`<circle class="dep-boundary-vertex" cx="${i*1e3}" cy="${m*1e3}" r="7" />`).join(""),r=t?`<circle class="dep-boundary-cursor" cx="${t.x*1e3}" cy="${t.y*1e3}" r="12" />`:"";return o+s+r}function ts(e){return!e.saving&&(e.mode==="whole"||e.areaName.trim().length>0&&e.areaName.trim().length<=80&&Ts(e.vertices))}function Yi(e){const t=e.managementBoundary,a=t?.mode==="partial"?structuredClone(t.vertices):[];return{expectedPlanVersion:e.plan?.planVersion??0,expectedBoundaryRevision:t?.revision??0,mode:e.plan?"partial":"whole",areaName:t?.mode==="partial"?t.areaName:"",vertices:structuredClone(a),saving:!1,error:""}}function nr(e,t){return t.expectedPlanVersion===(e.plan?.planVersion??0)&&t.expectedBoundaryRevision===(e.managementBoundary?.revision??0)}function Kc(e,t){if(!nr(e,t))return`<div class="dep-boundary-editor">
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
          <svg data-boundary-canvas viewBox="0 0 1000 1000" preserveAspectRatio="none" tabindex="0" aria-label="管理边界图纸。方向键移动，回车添加顶点。">${ar(t.vertices)}</svg>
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
      <button type="button" class="pacom-btn pacom-btn--primary" data-boundary-save${ts(t)?"":" disabled"}>${t.saving?"保存中…":"保存管理边界"}</button>
    </div>
  </div>`}function Yc(){const e=new Map;function t(o,s){const r=o.managementBoundary,i=s?e.get(o.id):void 0,m=In(o),g=r?.mode==="partial"?`${r.areaName} · 部分区域${m?" · 待复核":""}`:"整层";return`<section class="pacom-settings-card dep-boundary-panel" data-floor-management-boundary="${n(o.id)}" data-boundary-plan-version="${o.plan?.planVersion??0}" data-boundary-revision="${r?.revision??0}" aria-label="管理边界">
      <div class="dep-boundary-heading">
        <div>
          <h3>管理边界</h3>
          <p class="pacom-row-sub">${n(g)}</p>
        </div>
        ${!i&&s&&o.plan?`<button type="button" class="pacom-btn" data-boundary-open>${m?"复核边界":"设置边界"}</button>`:""}
      </div>
      ${o.plan?"":'<p class="pacom-row-sub">上传楼层图后可设置部分区域。</p>'}
      ${m&&!i?'<p class="pacom-row-sub">图纸已更换，复核前暂停设备与灯点落图。</p>':""}
      ${i?Kc(o,i):""}
    </section>`}function a(o,s,r,i){const m=o.querySelector("[data-floor-management-boundary]");if(!m||m.dataset.floorManagementBoundary!==s.id||!r)return;function g(ee){m?.isConnected&&(m.outerHTML=t(s,r),a(o,s,r,i),ee&&o.querySelector(ee)?.focus())}m.querySelector("[data-boundary-open]")?.addEventListener("click",()=>{e.set(s.id,Yi(s)),g("[data-boundary-mode]")}),m.querySelector("[data-boundary-reset]")?.addEventListener("click",()=>{e.set(s.id,Yi(s)),g("[data-boundary-mode]")}),m.querySelector("[data-boundary-cancel]")?.addEventListener("click",()=>{e.delete(s.id),g("[data-boundary-open]")});const v=e.get(s.id);if(!v||!nr(s,v))return;const c=v,f=m.querySelector("[data-boundary-canvas]"),$=m.querySelector("[data-boundary-save]"),h=m.querySelector("[data-boundary-undo]"),E=m.querySelector("[data-boundary-count]"),x=m.querySelector("[data-boundary-error]");let b=c.vertices.at(-1)??{x:.5,y:.5},d=!1;function y(){f&&(f.innerHTML=ar(c.vertices,d?b:void 0)),$&&($.disabled=!ts(c)),h&&(h.disabled=!c.vertices.length||c.saving),E&&(E.textContent=`${c.vertices.length} 个顶点`),x&&(x.textContent=c.error,x.hidden=!c.error)}function V(ee){c.saving||(c.vertices.length>=fo?c.error=`边界最多可添加 ${fo} 个顶点。`:(c.vertices.push(ee),c.error=c.vertices.length>=3&&!Ts(c.vertices)?"边线交叉、重合或无法围成有效区域。请撤销上一步或继续调整。":""),y())}m.querySelector("[data-boundary-mode]")?.addEventListener("change",ee=>{c.mode=ee.currentTarget.value==="whole"?"whole":"partial",c.error="",g("[data-boundary-mode]")}),m.querySelector("[data-boundary-name]")?.addEventListener("input",ee=>{c.areaName=ee.currentTarget.value,$&&($.disabled=!ts(c))}),m.querySelector("[data-boundary-redraw]")?.addEventListener("click",()=>{c.vertices=[],c.error="",y(),f?.focus()}),h?.addEventListener("click",()=>{c.vertices.pop(),c.error=c.vertices.length>=3&&!Ts(c.vertices)?"请继续调整边界顶点。":"",y(),h.disabled&&f?.focus()}),f?.addEventListener("click",ee=>{const de=f.getBoundingClientRect();!de.width||!de.height||(b={x:Vo((ee.clientX-de.left)/de.width),y:Vo((ee.clientY-de.top)/de.height)},V(b))}),f?.addEventListener("focus",()=>{d=!0,y()}),f?.addEventListener("blur",()=>{d=!1,y()}),f?.addEventListener("keydown",ee=>{if(c.saving)return;if(ee.key==="Enter"||ee.key===" "){ee.preventDefault(),V({...b});return}const fe={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[ee.key];if(!fe)return;ee.preventDefault();const pe=ee.shiftKey?.05:.01;b={x:Vo(b.x+fe[0]*pe),y:Vo(b.y+fe[1]*pe)},y()}),$?.addEventListener("click",async()=>{if(!ts(c))return;c.saving=!0,g();let ee;try{ee=await i({floorId:s.id,expectedPlanVersion:c.expectedPlanVersion,expectedBoundaryRevision:c.expectedBoundaryRevision,boundary:c.mode==="whole"?{mode:"whole"}:{mode:"partial",areaName:c.areaName.trim(),vertices:structuredClone(c.vertices)}}),e.get(s.id)===c&&e.delete(s.id)}catch(B){c.error=(B instanceof Error?B.message:String(B)).replace(/^\d{3} [A-Z_]+: /,""),c.saving=!1}const de=o.querySelector("[data-floor-management-boundary]");if(!de||de.dataset.floorManagementBoundary!==s.id)return;const fe=Number(de.dataset.boundaryPlanVersion),pe=Number(de.dataset.boundaryRevision);if(fe!==c.expectedPlanVersion||pe!==c.expectedBoundaryRevision&&pe!==ee?.managementBoundary?.revision)return;const re=ee??s;de.outerHTML=t(re,r),a(o,re,r,i),o.querySelector(ee?"[data-boundary-open]":"[data-boundary-save]")?.focus()})}return{render:t,bind:a}}function Xi(e,t){const a=t?`${t}：`:"",{status:o,detail:s}=fa(e);return o==="forbidden"?{state:"forbidden",message:`${a}无权查看设备列表（403）`}:{state:"error",message:`${a}设备列表加载失败：${s}`}}function Ga(e,t,a){return e?t?"":`disabled title="${n(a)}"`:'disabled title="当前角色为只读权限"'}function _s(){return{imageSequence:0,readingImage:!1,saving:!1}}const Xc="pacom.web.deployState.v2";function Jc(e){try{if(Yt.tab){const t=Yt.tab.getItem(e);if(t)return JSON.parse(t)}}catch{}return{}}async function Qc(e,t,a,o,s,r=new Map){let i=a;const m=uc(t),g=Fc(),v=Yc(),c=Gc(),f=[Xc,t.mode,t.getActiveOrganizationId?.()||i.orgId||"",i.userId].map(encodeURIComponent).join(":"),$=Jc(f),h=new URLSearchParams(window.location.hash.split("?")[1]??""),E=h.get("sec"),x=h.get("floor");let b=E?E==="floorplan"||E==="devices"?"device_marking":E==="inventory"?"device_list":E==="groups"?"device_groups":E==="network"||E==="network_topo"?"device_network":E==="connections"?"connections":E==="overview"||E==="acceptance"?"acceptance":"project_config":$.activeNav??"project_config",d=E==="floors"?"floor":E==="buildings"?"building":!E&&$.projectDrill?$.projectDrill:"overview",y=sn();const V=Kn();let ee;const de=new Map;for(const[I,L]of Object.entries($.directories??{}))!L||!["cards","list","map"].includes(L.mode)||typeof L.query!="string"||!["default","name","reverse"].includes(L.sort)||de.set(I,{mode:L.mode,query:L.query,sort:L.sort,selectedId:typeof L.selectedId=="string"?L.selectedId:void 0,scrollTop:Number.isFinite(L.scrollTop)?L.scrollTop:0});let fe=!0,pe,re,B=!1,le=!0,oe=b;const be=[f,i.orgId??"","created-project"].map(encodeURIComponent).join(":");let se,Ue=!1,Ze="";try{const I=JSON.parse(Yt.tab.getItem(be)??"null");typeof I?.id=="string"&&typeof I.name=="string"&&(se=I)}catch{}let Z=se?{projects:[],buildings:[],floors:[],zones:[]}:await t.getSpatialTree(),D=Na(Z,i.scope);function ue(I,L){const{scope:ye}=i;if(i.role!=="org_admin"||ye.allowedZoneIds?.length)return!1;const Q=new Set(ye.allowedProjectIds),He=new Set(ye.allowedBuildingIds),lt=new Set(ye.allowedFloorIds);if(!I&&!L&&Z.projects.some(Ge=>!Q.has(Ge.id)))return!1;const mt=Z.buildings.filter(Ge=>(!I||Ge.id===I)&&(!L||Ge.projectId===L));if(mt.some(Ge=>!Q.has(Ge.projectId)||!He.has(Ge.id)))return!1;const Je=new Set(mt.map(Ge=>Ge.id));return Z.floors.every(Ge=>!Je.has(Ge.buildingId)||lt.has(Ge.id))}function q(){const I=new Set(D.floors.map(L=>L.id));for(const L of r.keys())(!i.scope.canEditDeployment||!I.has(L))&&r.delete(L)}q();let C=[];const W=new Map;let J={},ve={};const We=new Map;let at=[],K={};const me=()=>({version:0,dirty:!0,lastSyncedAt:null});let $e=me(),ne={};const G=new Map,Y=new Set,ce=new Set,Xe=new Set;let ae=[],De=[],we=[],Qe=new Set,Ve=[],Be={},Le={},R={},U={},z=new Set;const ke=new Map;let w=0,P=!1;const Se=h.get("scope"),Oe=xr()?y.level==="all-projects"?y:{level:"project",projectId:y.projectId}:void 0,O=Se?ul(Se):Oe??$.workScope,xe=O&&O.level!=="all-projects"&&!D.projects.some(I=>I.id===O.projectId)?{level:"all-projects"}:O;y=Wa(D,xe,$.activeProjectId);const u=$.reviewScope,_=y.level!=="all-projects"&&u&&u.level!=="all-projects"&&u.projectId===y.projectId;let X=!Se&&_?Wa(D,u):y;(b==="connections"||b==="acceptance")&&(y=X),!Se&&!x&&b==="project_config"&&!E&&$.projectLocation?.projectId!==(y.level==="all-projects"?"":y.projectId)&&(d="overview");const ie=y.level!=="all-projects"?y.projectId:"",nt=y.level==="building"||y.level==="floor"?y.buildingId:"",it=y.level==="floor"?y.floorId:"",It=x?D.floors.find(I=>I.id===x):null,yt=It?D.buildings.find(I=>I.id===It.buildingId):null,Pe=!!(x&&(!yt||!D.projects.some(I=>I.id===yt.projectId)));Pe&&(b="project_config",d="overview");let _e=Pe?"":yt?.projectId??ie,Ke=(Pe?void 0:yt?.id)??(nt&&D.buildings.some(I=>I.id===nt&&I.projectId===_e)?nt:$.activeBuildingId&&D.buildings.some(I=>I.id===$.activeBuildingId&&I.projectId===_e)?$.activeBuildingId:D.buildings.find(I=>I.projectId===_e)?.id??""),je=(Pe?void 0:It?.id)??(it&&D.floors.some(I=>I.id===it&&I.buildingId===Ke)?it:$.activeFloorId&&D.floors.some(I=>I.id===$.activeFloorId&&I.buildingId===Ke)&&d==="floor"&&b==="project_config"?$.activeFloorId:"");It&&yt&&!Pe&&(y={level:"floor",projectId:yt.projectId,buildingId:yt.id,floorId:It.id},(b==="connections"||b==="acceptance")&&(X=y)),!Pe&&typeof history<"u"&&history.state?.deploymentScopeRoute===window.location.hash&&nn(y);let Xt="all",ra="",ka=$.projectLocation;const Wt=new Map;let Zt,St,At=!1,ga=!1,Mt=!1,na=!1,Ia=h.get("tab")==="docs"?"docs":"zones",ca=null,Aa="device",Ma="",ea="",Ua="all",da=!1,ut=!1,Vt="binding",ft=null,Ct=null;const oa=new Map;let H=!1,te=!1,S=1,F=0,j=0,A=h.get("tab")==="topology"?"topology":"list",T="",ge=null,Fe="",qe="all",Te="all",ze="mesh",Ee=[],et=h.get("tab")==="topology"?"topology":"list",Ye="",Re="all",dt=null,vt=null,ja=null,ta=!1,Xn=h.get("tab")==="history"?"history":"checks",ai="all",sa=null,Dt="",Pt=null,jn=!se&&h.get("new")==="project"&&i.scope.canEditDeployment&&m.spatial;if(h.has("new")){const I=new URL(window.location.href);h.delete("new");const L=h.toString();I.hash="deployment"+(L?"?"+L:""),history.replaceState(history.state,"",I)}let rn=jn?Ms():void 0,En;jn&&(b="project_config",d="overview");let Lt=_s(),Jn=!1,ko=!1,Fa=null,Va=null,Io=!1,vs=null,cn=!1,Qn=!1,pa=[],dn=!1,eo=[];const to=$.markingOrigin;if(b==="device_marking"&&(!E||x===$.activeFloorId)&&to?.userId===i.userId&&to.orgId===t.getActiveOrganizationId?.()&&to.level==="floor"&&to.projectId===_e){const I=No(D,to,_e),L=D.floors.find(ye=>ye.id===I.floorId&&i.scope.allowedFloorIds.includes(ye.id));L&&(Pt={nav:"project_config",label:`${L.name} 配置`,projectOrigin:I})}let ao=null,_a=new Set,Ln=null,jo=!1,Ot=null,no=null,Cn=null,pn=!1,oo="",gs=0,bs,Eo;const Lo=new Set,qn=new Set;let qt=null,An=!1,so="",Co=null,Gt=null,Da=null,bt="",Kt="",un,Ha=null;function Nt(I){Kt="",Ha=null,b==="device_marking"?(ea=I,bt=""):(bt=I,ea="")}function $t(I,L=null){bt="",ea="",Kt=Qt(I),Ha=L}let Ft=!1,hs;function ni(){if(b==="project_config"&&(ka=_e?No(D,{level:d,projectId:_e,buildingId:Ke,floorId:je},_e):void 0),e.isConnected&&window.location.hash.split("?")[0]==="#deployment"&&typeof history<"u"){const I={project_config:d==="building"?"buildings":d==="floor"?"floors":"projects",device_marking:"floorplan",device_list:"inventory",device_groups:"groups",device_network:"network",connections:"connections",acceptance:"acceptance"},L=new URLSearchParams({sec:I[b]});y.level==="floor"?L.set("floor",y.floorId):L.set("scope",la(y)),d==="floor"&&b==="project_config"&&Ia==="docs"&&L.set("tab","docs"),(b==="device_list"&&A==="topology"||b==="connections"&&et==="topology")&&L.set("tab","topology"),b==="acceptance"&&Xn==="history"&&L.set("tab","history");const ye="#deployment?"+L;ye!==hs&&ye!==window.location.hash&&(hs?history.pushState({...history.state,deploymentScopeRoute:ye},"",ye):history.replaceState(history.state,"",ye)),hs=ye}try{Yt.tab&&Yt.tab.setItem(f,JSON.stringify({directories:Object.fromEntries(de),activeNav:b,projectDrill:d,activeProjectId:_e,activeBuildingId:Ke,activeFloorId:je,projectLocation:ka,workScope:y,reviewScope:X,markingOrigin:b==="device_marking"&&Pt?.projectOrigin?{...Pt.projectOrigin,userId:i.userId,orgId:t.getActiveOrganizationId?.()}:void 0}))}catch{}}function ia(I){if(!I){Ct=null;return}const L=oa.get(I.id);if(L){Ct={...L.draft};return}const ye=C.filter(Q=>Q.category==="gateway");Ct={deviceId:I.id,gatewayId:I.hardwareBinding?.gatewayId??(I.category==="gateway"?I.id:ye[0]?.id??""),protocol:I.hardwareBinding?.protocol??Ws[0],networkAddress:I.hardwareBinding?.networkAddress??"",portOrChannel:I.hardwareBinding?.portOrChannel??"",modbusUnitId:String(I.hardwareBinding?.modbusUnitId??""),physicalInstalled:I.physicalInstalled}}function ba(I){return[...D.floors.filter(L=>L.buildingId===I)].sort((L,ye)=>Oo(ye.name)-Oo(L.name))}function ys(I){if(!I)return"未分配功能区";const L=D.zones.find(Q=>Q.id===I);if(!L)return I;const ye=D.floors.find(Q=>Q.id===L.floorId);return ye?L.name.replace(new RegExp(`^${ye.name}\\s*`,"i"),""):L.name}function oi(){(e.querySelector("[data-open-batch-modal]")??e.querySelector("[data-toggle-l2-more], [data-project-building-more], [data-bld-more]"))?.focus()}function qo(){Gt&&(Jn||Va)?Gt=null:pt()}function pt(){if(!(dn||Lt.saving)){if(qt){const I=qt.batch.id;queueMicrotask(()=>e.querySelector(`[data-open-snapshot="${CSS.escape(I)}"]`)?.focus({preventScroll:!0}))}cn&&(pa=[],eo=[],queueMicrotask(oi)),Dt="",jn=!1,rn=void 0,Lt=_s(),Jn=!1,ko=!1,Fa=null,Va=null,Io=!1,vs=null,cn=!1,ao=null,Ln=null,jo=!1,Ot=null,no=null,Cn=null,pn=!1,gs++,bs=void 0,qt=null,An=!1,so="",Co=null,Gt=null}}function sr(){return!!(jn||Jn||ko||Va||Io||cn||ao||Ln||jo||Ot||no||pn||qt||Co||Gt)}function Ao(){if(b==="connections"||b==="acceptance"){y=X=Wa(D,X,_e);return}if(b==="project_config"){if(!_e){y={level:"all-projects"},d="overview";return}const I=No(D,{level:d,projectId:_e,buildingId:Ke,floorId:je},_e);I.level==="floor"?y={level:"floor",projectId:I.projectId,buildingId:I.buildingId,floorId:I.floorId}:I.level==="building"?y={level:"building",projectId:I.projectId,buildingId:I.buildingId}:y=Wa(D,void 0,I.projectId)}else y=Wa(D,y,_e)}function ha(I){const L=D.floors.find(He=>He.id===I);if(!L)return;je&&je!==L.id&&(ft?ke.set(je,{selectedId:ft,drawerOpen:ut,drawerTab:Vt}):ke.delete(je)),je=L.id,Ke=L.buildingId;const ye=D.buildings.find(He=>He.id===L.buildingId);ye&&(_e=ye.projectId,y={level:"floor",projectId:ye.projectId,buildingId:ye.id,floorId:L.id});const Q=ke.get(L.id);Q?(ft=Q.selectedId,ut=Q.drawerOpen,Vt=Q.drawerTab):(ft=null,ut=!1),te=!1,ca=null,S=1,F=0,j=0}function io(){if(b!=="project_config")return;const I=d==="building"?Ke:d==="overview"?_e||"all":"",L=e.querySelector("#deployment-content");if(I&&L){Wt.set(I,L.scrollTop);const ye=de.get(la(y));ye&&(ye.scrollTop=L.scrollTop)}}function si(I){if(!I&&y.level==="all-projects"){_e=Ke=je="",d="overview";return}const L=No(D,I,_e);_e=L.projectId,Ke=L.buildingId??"",je=L.floorId??"",d=L.level,St=L.level==="floor"?{selector:"[data-jump-floor-marking]"}:L.level==="building"?{selector:"[data-project-location-current]",scrollTop:Wt.get(Ke)}:{selector:"[data-project-config-heading]",scrollTop:Wt.get(_e)}}async function jt(){const I=++w,L=je;if(!L){C=[],at=[],K={},$e=me(),ae=[],De=[];return}let ye=null;const Q=[],He=(Me,gt)=>{const{status:kt,detail:$a}=fa(gt);Q.push(kt==="forbidden"?`无权查看${Me}（403）`:`${Me}加载失败：${$a}`)},[lt,mt,Je,Ge,ot,rt,xt,wt]=await Promise.all([t.getFloorDevices(L).catch(Me=>(ye=Me,null)),t.listLightMarkers?t.listLightMarkers(L).catch(Me=>(He("照明灯点",Me),[])):Promise.resolve([]),t.listMeshRoles?t.listMeshRoles(L).catch(Me=>(He("Mesh 角色",Me),{})):Promise.resolve({}),t.getEdgeSyncState?t.getEdgeSyncState(L).catch(Me=>(He("边缘同步",Me),me())):Promise.resolve(me()),t.listDeviceGroups?t.listDeviceGroups(L).catch(Me=>(He("设备分组",Me),[])):Promise.resolve([]),t.listFloorDocs?t.listFloorDocs(L).catch(Me=>(He("工程资料",Me),[])):Promise.resolve([]),t.getFloorFttRecord?t.getFloorFttRecord(L).catch(Me=>(He("全层自检",Me),null)):Promise.resolve(null),t.getFloorCurrentSignature?t.getFloorCurrentSignature(L).catch(Me=>(He("配置版本",Me),"")):Promise.resolve("")]);if(I!==w||L!==je)return;if(ye!==null){const Me=Xi(ye,Oa(D,L,!0));C=[],W.delete(L),ve[L]=Me,$t(Me.message??"设备列表加载失败")}else C=xa(lt??[],L,i.scope),W.set(L,C),ve[L]={state:"loaded"},Q.length>0&&$t(Q.join("；"));const Ne=new Set(C.map(Me=>Me.id));if(at=mt.filter(Me=>Ne.has(Me.deviceId)&&Me.floorId===L),K=Object.fromEntries(Object.entries(Je).filter(([Me])=>Ne.has(Me))),$e=Ge,ne[L]=Ge,ae=ot.filter(Me=>Me.floorId===L).map(Me=>({...Me,deviceIds:Me.deviceIds.filter(gt=>Ne.has(gt))})).filter(Me=>!i.scope.allowedZoneIds?.length||Me.deviceIds.length>0),De=rt,wt?Le[L]=wt:delete Le[L],xt?U[L]=xt:delete U[L],G.clear(),t.getDeviceParams){const Me=t.getDeviceParams.bind(t);await Promise.all(C.map(async gt=>{try{if(!wt)throw new Error("尚未读到楼层配置版本，请重新读取。");const kt=await Me(gt.id);if(!Dc(kt))throw new Error("参数响应格式无效");I===w&&G.set(gt.id,{state:"loaded",values:kt,signature:wt})}catch(kt){I===w&&G.set(gt.id,{state:"error",message:"设备参数读取失败。"+Qt(kt)})}}))}if(I!==w||L!==je)return;ft&&!C.some(Me=>Me.id===ft)&&(ft=null,ut=!1,H=!1,Ct=null);const st=C.find(Me=>Me.id===ft);(!Ct||Ct.deviceId!==st?.id)&&ia(st)}let Mo=0,$s=0;async function mn(){const I=++$s,L=y.level==="all-projects"?D.projects.map(Q=>Q.id):[y.projectId].filter(Boolean),ye=await Promise.allSettled(L.map(Q=>t.listConnections(Q)));I===$s&&(we=[],Qe=new Set,ye.forEach((Q,He)=>{const lt=L[He];Q.status==="fulfilled"?we.push(...Q.value.filter(mt=>mt.projectId===lt)):Qe.add(lt)}))}async function Ea(){const I=++Mo,L=y,ye=ds(D,L),Q=ye.flatMap(Ne=>ba(Ne.id)).filter(Ne=>L.level!=="floor"||Ne.id===L.floorId),He=b==="acceptance"||L.level==="floor",lt=b==="device_groups"&&L.level!=="floor",mt=new Map;async function Je(Ne,st,Me){try{return await Me}catch(gt){const kt=mt.get(Ne)??[];kt.push(st+"读取失败。"+Qt(gt)),mt.set(Ne,kt);return}}const Ge=await Promise.all(ye.map(async Ne=>{const[st,Me,gt]=await Promise.all([Je(Ne.id,"图纸变更",t.listPlanChangeAlerts?.(Ne.id)),He?Je(Ne.id,"本期范围",t.listDeferredFloorIds?.(Ne.id)):void 0,He&&!i.scope.allowedZoneIds?.length?Je(Ne.id,"交付证据",t.listDeliverySnapshotMeta?.(Ne.id)):void 0]);return{alerts:st,deferred:Me??[],evidence:gt}})),ot=async Ne=>{let st=null;const[Me,gt,kt,$a,Ht,za]=await Promise.all([t.getFloorDevices(Ne.id).catch(Es=>(st=Es,null)),He?Je(Ne.id,"边缘同步",t.getEdgeSyncState?.(Ne.id)):void 0,He?Je(Ne.id,"全层自检",t.getFloorFttRecord?.(Ne.id)):void 0,He&&Ka(D,i.scope,Ne.id)?Je(Ne.id,"交付批次",t.listDeliveryBatches(Ne.id)):void 0,He?Je(Ne.id,"配置版本",t.getFloorCurrentSignature?.(Ne.id)):void 0,lt?Je(Ne.id,"设备分组",t.listDeviceGroups?.(Ne.id)):void 0]);return{id:Ne.id,devices:Me,deviceError:st,sync:gt,ftt:kt,deliveries:$a??[],signature:Ht,floorGroups:za}},rt=[];for(let Ne=0;Ne<Q.length;Ne+=4){if(I!==Mo)return;rt.push(...await Promise.all(Q.slice(Ne,Ne+4).map(ot)))}if(I!==Mo)return;We.clear(),W.clear(),ve={},ne={},U={},R={},z=new Set,Be={},Le={};const xt=new Map;for(const Ne of Ge){Object.assign(R,Ne.alerts),Object.assign(Be,Ne.evidence);for(const st of Ne.deferred)z.add(st)}J={};const wt=[];for(const Ne of Q){const st=[...mt.get(Ne.buildingId)??[],...mt.get(Ne.id)??[]];st.length&&(J[Ne.id]=st.join("；"),wt.push(Oa(D,Ne.id,!0)+"："+J[Ne.id]))}for(const Ne of rt){if(Ne.deviceError!==null||Ne.devices===null){const st=Xi(Ne.deviceError,Oa(D,Ne.id,!0));ve[Ne.id]=st,wt.push(st.message??"设备列表加载失败")}else W.set(Ne.id,xa(Ne.devices,Ne.id,i.scope)),ve[Ne.id]={state:"loaded"};Ne.floorGroups&&We.set(Ne.id,Ne.floorGroups.length),Ne.sync&&(ne[Ne.id]=Ne.sync),Ne.ftt&&(U[Ne.id]=Ne.ftt),Ne.signature&&(Le[Ne.id]=Ne.signature);for(const st of Ne.deliveries)st.floorId===Ne.id&&xt.set(st.id,st)}wt.length>0&&$t(wt.join("；")),Ve=[...xt.values()].sort((Ne,st)=>st.frozenAt.localeCompare(Ne.frozenAt))}async function Bt(I,L,ye=!1,Q=!1){Kt="",Ha=null;const He=L||Q?await t.getSession():await t.getSession().catch(()=>null);if((L||Q)&&!He)throw Error("当前机构授权尚未同步");if(He&&(He.userId!==i.userId||He.orgId!==i.orgId))throw Error("当前机构或会话已切换，请重新进入项目配置");const lt=await t.getSpatialTree(),mt=Na(lt,(He??i).scope);if(L&&!mt.projects.some(Je=>Je.id===L.id))throw Error("当前授权空间尚未返回新项目");if(He&&(i=He,(L||I||ye||Q)&&s?.(He)),Z=lt,D=mt,q(),L?(b="project_config",d="overview",_e=L.id,Ke=je="",y=X=nn({level:"project",projectId:L.id}),bt=`已创建项目「${L.name}」。`,St={selector:"[data-open-new-bld]"}):Q&&(_e=Ke=je="",y=nn({level:"all-projects"}),b="project_config",d="overview",bt="",St={selector:D.projects.length?".pacom-path-trigger":"[data-open-new-proj]"}),I?.kind==="project")_e=D.projects[Math.min(I.index,D.projects.length-1)]?.id??"",St={selector:_e?".pacom-path-trigger":"[data-open-new-proj]"};else if(I?.kind==="building"){const Je=D.buildings.filter(ot=>ot.projectId===_e),Ge=Je[Math.min(I.index,Je.length-1)];St={selector:Ge?`[data-drill-building="${CSS.escape(Ge.id)}"]`:"[data-open-new-bld]"}}if(D.projects.length===0)_e="",Ke="",je="",d="overview";else{_e&&!D.projects.some(ot=>ot.id===_e)&&(_e="",d="overview");const Je=D.buildings.filter(ot=>ot.projectId===_e);Je.some(ot=>ot.id===Ke)||(Ke=Je[0]?.id??"",d!=="overview"&&(d="overview"),je=""),(Ke?ba(Ke):[]).some(ot=>ot.id===je)||(je="",d==="floor"&&(d=Ke?"building":"overview"))}if(Ao(),await Promise.all([mn(),Ea()]),await jt(),I&&(un=void 0),L||Q){se=void 0;try{Yt.tab.removeItem(be)}catch{}}N()}async function Fo(I,L=!1){if(!Ue){Ue=!0,se={id:I.id,name:I.name},Ze="正在读取当前机构的授权项目…";try{Yt.tab.setItem(be,JSON.stringify(se))}catch{}N();try{await Bt(void 0,L?void 0:I,!1,L)}catch{if(!e.isConnected)return;Ze=L?"暂时无法读取可访问项目，请重试。":"尚未读到该项目的最新授权清单。"}finally{Ue=!1,e.isConnected&&se&&(bt="",St={selector:"[data-reload-created]"},N())}}}async function ws(I){try{await Bt(I)}catch{if(!e.isConnected)return;un=I,St={selector:"[data-reload-after-deletion]"},N()}}const Ss=I=>{if(!document.body.contains(e)){document.removeEventListener("keydown",Ss),document.removeEventListener("click",_o),zo?.(),g.destroy();return}if(!(I.isComposing||I.keyCode===229)){if(I.key==="Escape"){const L=e.querySelector(".dep-action-popover:popover-open");if(L){I.preventDefault(),L.hidePopover(),e.querySelector(`[popovertarget="${CSS.escape(L.id)}"]`)?.focus();return}if(e.querySelector("dialog:modal")&&I.preventDefault(),Lt.saving)return;Da?(Da=null,N()):sr()?(qo(),N()):ta||vt||At?(ta=!1,vt=null,At=!1,N()):B?(B=!1,N(),e.querySelector(".pacom-path-trigger")?.focus()):te?(te=!1,N()):ut&&vi();return}qc(I,e)}},_o=I=>{if(!document.body.contains(e)){document.removeEventListener("click",_o);return}const L=I.target;ta&&!L?.closest(".dep-more-wrap")&&(ta=!1,N()),vt&&!L?.closest(".dep-conn-ops")&&(vt=null,N()),At&&!L?.closest(".dep-l2-more-wrap")&&(At=!1,N()),B&&!L?.closest('[data-role="global-space-wrap"]')&&(B=!1,N())};function Do(){const I=e.querySelector('[data-role="dep-viewport"]');I&&(I.style.transform=`translate(${F}px, ${j}px) scale(${S})`);const L=e.querySelector('[data-role="dep-zoom-label"]');L&&(L.textContent=`${Math.round(S*100)}%`)}let fn,xs=!1;function vn(I){return I.kind==="connection_probe"?b==="connections"&&Nn(we,y,i.scope).some(L=>L.id===I.objectId&&L.projectId===I.projectId):I.kind==="floor_test"&&b==="acceptance"?$n(ya()).some(L=>L.id===I.floorId):_e===I.projectId&&je===I.floorId}async function Mn(I,L,ye,Q,He=!1){if(xs||!i.scope.canEditDeployment||!t.runDeploymentDiagnostic)return;const lt=I==="connection_probe"?Nn(we,y,i.scope).find(Ge=>Ge.id===L):void 0;if(I==="connection_probe"&&!lt)return;const mt=lt?.projectId??D.buildings.find(Ge=>Ge.id===D.floors.find(ot=>ot.id===Q)?.buildingId)?.projectId;if(!mt||!i.scope.allowedProjectIds.includes(mt)||Q&&!i.scope.allowedFloorIds.includes(Q))return;const Je=He?fn?.request:{requestId:crypto.randomUUID(),kind:I,objectId:L,projectId:mt,floorId:Q,deviceIds:ye};if(!(!Je||!vn(Je))){xs=!0,He||(fn=void 0),Kt="",bt="",N();try{if(I==="floor_test"&&(!Q||!Ka(D,i.scope,Q)))throw new Error("全层自检需要完整楼层权限。");if(I==="floor_test"&&Q&&!He&&(Je.configSignature=await t.getFloorCurrentSignature?.(Q),!Je.configSignature))throw new Error("尚未读取楼层配置版本，请重新读取后再自检。");if(Ft||!vn(Je))return;const Ge=He&&t.getDeploymentDiagnostic?await t.getDeploymentDiagnostic(Je.requestId,Je):await t.runDeploymentDiagnostic(Je),ot=bl(Je,Ge,t.mode);if(vn(Je)){fn={request:Je,receipt:Ge};const xt=`${t.mode==="demo"?"演示回执":"设备回执"}：${ot.confirmed} 已确认、${ot.waiting} 待回读、${ot.failed} 失败。`;ot.failed?$t(xt):Nt(xt)}if(I==="floor_test"&&Q&&ot.total&&ot.confirmed===ot.total&&t.recordFloorFttPass){if(Ft||!vn(Je))return;const rt=Je.configSignature,xt=await t.getFloorCurrentSignature?.(Q);if(!xt||!rt)throw new Error("尚未读到本次自检的配置版本，请重新读取后再试。");if(Ft||!vn(Je))return;if(rt!==xt)throw new Error("楼层配置已变化，请重新发起全层自检");const wt=await t.recordFloorFttPass(Q,ot.total,{requestId:Je.requestId,configSignature:rt});($n(ya()).some(Ne=>Ne.id===Q)||je===Q)&&(U[Q]=wt)}}catch(Ge){vn(Je)&&$t(`未取得有效设备回执。${Qt(Ge)}`)}finally{xs=!1,N()}}}function ii(I){Mn("device_test",I.id,[I.id],I.floorId)}async function li(I){const L=W.get(I)??[],ye=Zn(ya(),I);if(ye.deferred||ye.blockers.some(Q=>!Q.includes("FTT"))||!L.length||ne[I]?.dirty||L.some(Q=>!Q.planPoint||!Q.physicalInstalled||!Q.hardwareBinding||Q.connectivity!=="online")){$t("请先完成本层标记、绑定、现场复核、入网与配置同步。"),N();return}await Mn("floor_test",I,L.map(Q=>Q.id),I)}function ir(){const I=C.filter(on),L=[],ye=I.filter(rt=>rt.connectivity==="offline"),Q=I.filter(Ys),He=I.filter(rt=>rt.connectivity==="online"),lt=I.filter(rt=>!rt.planPoint),mt=I.filter(rt=>K[rt.id]?.proxy).length,Je=I.filter(rt=>K[rt.id]?.relay).length,Ge=I.length?Je/I.length:0;I.length===0?L.push({level:"warn",title:"本层暂无蓝牙 Mesh 无线节点",detail:"可在「设备标记」中新增网关、传感器或照明面板。"}):(ye.length>0&&ye.forEach(rt=>L.push({level:"fail",title:`无线节点不可达：${rt.name}`,detail:"建议核查供电及网关距离，必要时在遮挡拐角处增设中继器。",deviceId:rt.id})),Q.length>0&&L.push({level:"warn",title:`尚有 ${Q.length} 台无线节点待绑定入网`,detail:`${Q.map(rt=>rt.name).join("、")} 尚未完成硬件绑定，无法参与组网同步与心跳探测。`,deviceId:Q[0]?.id}),ye.length===0&&Q.length===0&&He.length>0&&L.push({level:"ok",title:"蓝牙 Mesh 节点全部在线可达",detail:`${He.length} 台已绑定无线节点均正常响应心跳。`})),I.length>0&&mt<1?L.push({level:"warn",title:"缺少代理节点（Proxy）",detail:"建议每层至少开启 1–3 个传感器的 Proxy 功能，便于移动端就近入网。"}):mt>0&&L.push({level:"ok",title:`代理节点配置合理（${mt} 个）`,detail:"满足现场移动端多区域快速接入要求。"}),Ge>.25&&I.length>=4&&L.push({level:"warn",title:`中继比例偏高（${Math.round(Ge*100)}%）`,detail:"建议将 Relay 中继控制在总节点 10% 左右，避免广播风暴。"}),lt.length>0&&L.push({level:"warn",title:`尚有 ${lt.length} 台无线节点未完成设备标记`,detail:"请前往「设备标记」补齐平面坐标以便现场施工定位。"}),Ee=L;const ot=L.filter(rt=>rt.level!=="ok").length;Nt(`已完成无线蓝牙 Mesh 网络体检（检测 ${I.length} 台节点，在线 ${He.length} 台，待处理 ${ot} 项）。`),N()}function lr(){const I=ya(),L=Ge=>Oa(D,Ge,!0);if(b==="acceptance"){if($n(I).some(st=>J[st.id])||i.scope.allowedZoneIds?.length){$t("完整交付清单需要完整楼层权限及已核实的本期范围和交付证据。"),N();return}const Ge=$n(I).filter(st=>!I.deferredFloorIds.has(st.id)),ot=Ge.filter(st=>ve[st.id]&&ve[st.id].state!=="loaded");if(ot.length>0){const st=ot.map(Me=>ve[Me.id]?.message??`${L(Me.id)}：设备读取失败`).join("；");$t(`存在未成功读取设备的楼层，完整交付清单需等全部楼层数据齐全后再导出（${st}）。`),N();return}const rt=[`[楼层部署汇总 - ${Bi(I)}]`,["楼层","本期范围","底图状态","设备标记","绑定与物理复核","在线入网","边缘同步","自检FTT","当前交付状态","当前有效版本","阻止项"].join(","),...Ge.map(st=>{const Me=Zn(I,st.id),gt=Pl(I,st.id,Me);return[L(st.id),Me.deferred?"本期不纳入（暂缓）":"纳入本期",Me.planAlert?"换图待核对":Me.hasPlan?`已就绪(v${st.plan?.planVersion??1})`:"待传底图",`${Me.placedCount}/${Me.deviceCount}`,`${Me.boundVerifiedCount}/${Me.deviceCount}`,`${Me.onlineCount}/${Me.deviceCount}`,Me.deferred?"本期不纳入":Me.deviceCount===0?"未部署":Me.syncDirty?"待同步":"已同步",Me.deferred?"不适用":Me.deviceCount===0?"未部署":Me.fttRecord?"已通过":"未自检",gt.label,gt.currentVersionTag||"—",Me.blockers.join(" / ")||"无"].map(ma).join(",")}),"","[本期设备部署明细]",["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),...Ge.flatMap(st=>(W.get(st.id)??[]).map(Me=>[L(st.id),Me.name,Me.category,ys(Me.logicalZoneId),Me.planPoint?`${Math.round(Me.planPoint.x*100)}%/${Math.round(Me.planPoint.y*100)}%`:"未标记",Me.hardwareBinding?`${Me.hardwareBinding.protocol} ${Me.hardwareBinding.networkAddress}`:"未绑定",Me.physicalInstalled?"已复核":"待复核",va(Me.connectivity,!!Me.hardwareBinding).label].map(ma).join(","))),"","[交付冻结与阶段留档记录]",["版本标签","所属楼层","核验进度","原始动作状态","当前有效性","所属楼层当前有效版本","记录人","签收/退回人","时间","备注"].join(","),...Ve.filter(st=>Ge.some(Me=>Me.id===st.floorId)).map(st=>{const Me=an(I,st),gt=Be[st.id],kt=gt?.signedOffBy?`签收:${gt.signedOffBy}`:gt?.rejectedBy?`退回:${gt.rejectedBy}`:"—";return[st.versionTag,L(st.floorId),`${st.verifiedCount}/${st.deviceCount}`,Me.actionLabel,Me.validityLabel,Me.latestEffectiveVersion,st.frozenBy,kt,st.frozenAt,st.note??""].map(ma).join(",")})],xt=new Blob([`\uFEFF${rt.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),wt=URL.createObjectURL(xt),Ne=document.createElement("a");Ne.href=wt,Ne.download=`pacom-deployment-checklist-${Bi(I).replaceAll(" / ","-")}.csv`,Ne.click(),URL.revokeObjectURL(wt);return}const ye=b==="device_list"?gl(I):C,Q=(b==="device_list"&&y.level!=="floor"?Object.entries(ve):je&&ve[je]?[[je,ve[je]]]:[]).filter(([,Ge])=>Ge.state!=="loaded");if(Q.length>0&&ye.length===0){$t(`当前范围设备列表读取失败或无权查看，无法导出：${Q.map(([,Ge])=>Ge.message).filter(Boolean).join("；")}`),N();return}const He=[["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),...ye.map(Ge=>[Oa(D,Ge.floorId,!0),Ge.name,Ge.category,ys(Ge.logicalZoneId),Ge.planPoint?`${Math.round(Ge.planPoint.x*100)}%/${Math.round(Ge.planPoint.y*100)}%`:"未标记",Ge.hardwareBinding?`${Ge.hardwareBinding.protocol} ${Ge.hardwareBinding.networkAddress}`:"未绑定",Ge.physicalInstalled?"已复核":"待复核",va(Ge.connectivity,!!Ge.hardwareBinding).label].map(ma).join(",")),...Q.length>0?["","[缺失楼层说明（以下楼层未能成功读取设备，当前导出文件不含其明细）]",["楼层","状态","原因"].join(","),...Q.map(([Ge,ot])=>[L(Ge),ot.state==="forbidden"?"无权查看（403）":"读取失败",ot.message??""].map(ma).join(","))]:[]],lt=new Blob([`\uFEFF${He.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),mt=URL.createObjectURL(lt),Je=document.createElement("a");Je.href=mt,Je.download="pacom-device-list.csv",Je.click(),URL.revokeObjectURL(mt),Q.length>0&&($t(`已导出已成功读取的设备，但以下楼层缺失并已在文件末尾标注：${Q.map(([Ge])=>L(Ge)).join("、")}`),N())}async function rr(I){const L=D.buildings.find(Q=>Q.id===I);if(!L||!t.upsertFloor)return 0;if(!i.scope.canEditDeployment||!ue(L.id)||L.managedFloorMode!=="whole")throw Error("需拥有完整的楼层清单后才能补齐规划楼层。");const ye=ms(L,ba(L.id));for(const Q of ye)await t.upsertFloor({buildingId:L.id,kind:Q.kind,level:Q.level,name:Q.name,expectedBuildingPlan:{aboveFloors:L.aboveFloors,belowFloors:L.belowFloors,hasRoof:L.hasRoof}});return ye.length}function cr(I,L){const ye=an(ya(),I,L),Q=[`[PACOM Station 单批交付快照 - ${I.versionTag}]`,["版本标签","原始动作状态","当前有效性","所属楼层当前有效版本","所属楼层","底图版本","边缘基线","核验进度","冻结人","冻结时间","签收人","签收时间","退回人","退回原因","备注"].join(","),[I.versionTag,ye.actionLabel,ye.validityLabel,ye.latestEffectiveVersion,L.floorName,L.planVersion>0?`v${L.planVersion}`:"无底图",`v${L.edgeSyncVersion}`,`${I.verifiedCount}/${I.deviceCount}`,I.frozenBy,I.frozenAt,L.signedOffBy??"—",L.signedOffAt??"—",L.rejectedBy??"—",L.rejectReason??"—",L.signOffNote??I.note??""].map(ma).join(","),"","[逐设备核验快照]",...L.snapshotSource==="legacy_missing"?[ma("说明：历史种子基线不含冻结时刻的原始逐设备明细，不以当前实时设备冒充。")]:[["设备名称","类别","功能区","图上坐标","上游网关","硬件绑定协议与地址","端口/回路","自治参数摘要","物理复核","连通状态"].join(","),...L.devices.map(Je=>[Je.name,Je.category,Je.zoneLabel,Je.placed&&Je.planX!==void 0&&Je.planY!==void 0?`${Math.round(Je.planX*100)}%/${Math.round(Je.planY*100)}%`:Je.placed?"已标记":"未标记",Je.gatewayName??"—",Je.bound?`${(Je.protocol??"").toUpperCase()} ${Je.address??""}`:"未绑定",Je.portOrChannel??"—",Je.paramsSummary??"默认参数",Je.physicalInstalled?"已复核":"待复核",va(Je.connectivity,Je.bound).label].map(ma).join(","))]],He=new Blob([`\uFEFF${Q.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),lt=URL.createObjectURL(He),mt=document.createElement("a");mt.href=lt,mt.download=`pacom-snapshot-${I.versionTag}.csv`,mt.click(),URL.revokeObjectURL(lt)}function ri(){return y.level==="all-projects"?Qe.size:Number(Qe.has(y.projectId))}function dr(){const I=Nn(we,y,i.scope).filter(is).length,L=ri(),Q=(I?`当前范围有 ${I} 条通信降级或断开的通道，打开可查看异常通道。`:"")+(L?`${L} 个项目的通道未能读取。`:""),He=(lt,mt,Je,Ge)=>`
      <button type="button" class="pacom-unified-item" aria-current="${b===lt}" data-dep-nav="${lt}" ${Ge&&Je?`data-dep-hint="${n(Ge)}"`:""}>
        ${mt?Ce(mt,16):""}
        <span>${zn[lt].title}</span>
        ${Je?`<span class="dep-nav-meta" aria-hidden="true"><span class="dep-nav-pip dep-nav-pip--${Je}"></span></span>`:""}
      </button>`;return`
      <nav class="pacom-unified-rail" aria-label="系统部署菜单" ${un||se?'inert aria-disabled="true"':""}>
        ${He("project_config","layers")}
        <div class="dep-device-menu">
          <div class="dep-device-parent">
            <button type="button" class="pacom-unified-item" data-device-entry aria-current="${b.startsWith("device_")&&!le}"><span>设备部署</span></button>
            <button type="button" class="dep-menu-disclosure" data-device-disclosure aria-expanded="${le}" aria-controls="dep-device-children" aria-label="${le?"收起":"展开"}设备部署子菜单">${Ce("network",16)}${Ce("chevron-down",16)}</button>
          </div>
          <div class="dep-device-children" id="dep-device-children" ${le?"":"hidden"}>
            ${He("device_marking")}
            ${He("device_list")}
            ${He("device_groups")}
            ${He("device_network",void 0,je&&y.level==="floor"&&$e.dirty?"warn":void 0,"当前层有未同步的配置变更")}
          </div>
        </div>
        ${He("connections","plug",I?"crit":L?"warn":void 0,Q)}
        ${He("acceptance","clipboard-check")}
      </nav>
    `}function ci(I){if(D.projects.length===0)return"";if(b==="project_config"){if(d!=="overview")return"";const L=Ga(I,m.spatial,"待后端空间建档接口对接");return I?`<button type="button" class="pacom-btn" data-open-new-proj="1" ${L}>${Ce("plus",16)} 创建项目</button>`:""}if(b.startsWith("device_")&&y.level!=="floor"){const L=b==="device_list"?'<button type="button" class="pacom-btn" data-export-inv>导出当前结果</button>':"";if(b==="device_network")return"";const ye=b==="device_groups",Q=$n(ya()).length?Ga(I,ye?m.deviceGroups:m.createDevice,"服务暂不支持此操作"):'disabled title="请先添加楼层"';return L+'<button type="button" class="pacom-btn pacom-btn--primary" data-pick-target="'+(ye?"group":"device")+'" '+Q+">"+(ye?"+ 新建分组":"+ 新增设备")+"</button>"}if(b==="device_marking")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出标记表</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${Ga(I,m.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if(b==="device_list")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出当前结果</button>
        <button type="button" class="pacom-btn" data-batch-ftt="1" ${!I||C.length===0?`disabled title="${I?ve[je]?.state!=="loaded"?n(ve[je]?.message??"设备数据未读取"):"本层暂无设备":"当前角色为只读权限"}"`:""}>全层自检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${Ga(I,m.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if(b==="device_groups")return`<button type="button" class="pacom-btn pacom-btn--primary" data-open-new-group="1" ${Ga(I,m.deviceGroups,"待后端设备分组接口对接")}>+ 新建分组</button>`;if(b==="device_network")return`
        <button type="button" class="pacom-btn" data-run-mesh-check="1">网络体检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-sync-edge="1" ${Y.has(je)?"disabled":Ga(I&&Ka(D,i.scope,je),m.edgeSync,"待后端边缘同步接口对接")}>${$e.dirty?"同步至边缘网关 *":"同步至边缘网关"}</button>
      `;if(b==="connections"){const L=Ga(I,m.restartEdge,"待后端边缘维护接口对接");return`
        <div class="dep-more-wrap">
          <button type="button" class="pacom-square-icon-btn" data-toggle-conn-more="1" aria-haspopup="menu" aria-expanded="${ta}" aria-label="更多操作" title="更多操作">${Ce("more-horizontal",16)}</button>
          ${ta?`<div class="dep-more-menu" role="menu">
                   <button type="button" class="dep-more-item dep-more-item--danger" role="menuitem" data-req-restart-edge="1" ${L}>
                     ${Ce("rotate-ccw",14)}
                     <span>重启边缘服务</span>
                   </button>
                 </div>`:""}
        </div>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-conn="1" ${Ga(I,m.manageConnections,"待后端系统接入写入接口对接")}>+ 新增接入通道</button>
      `}return'<button type="button" class="pacom-btn" data-export-inv="1">导出本期清单</button>'}function ks(I){return{floor:I,zones:D.zones.filter(L=>L.floorId===I.id),devices:C.filter(L=>L.floorId===I.id),canWrite:L=>!!t.upsertZone&&i.scope.canEditDeployment&&i.scope.allowedFloorIds.includes(I.id)&&(!i.scope.allowedZoneIds?.length||!!(L&&i.scope.allowedZoneIds.includes(L)))}}function di(I){pt(),Gt={title:`删除功能区「${I.name}」`,body:"名称和图上轮廓将一并删除。原归属设备转为未分配，保留图上点位、硬件绑定和安装记录。",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_zone",zoneId:I.id,revision:I.revision??0}},N()}function pi(I){return!!t.saveFloorManagementBoundary&&i.scope.canEditDeployment&&!i.scope.allowedZoneIds?.length&&i.scope.allowedFloorIds.includes(I)}function ya(){return{session:i,hasFullSpatialInventory:ue(d==="building"||d==="floor"?Ke:void 0,y.level==="all-projects"?void 0:_e),hasProjectMap:!!t.projectMap,canDiagnose:!!t.runDeploymentDiagnostic,canEdit:i.scope.canEditDeployment,isDemoMode:t.mode==="demo",caps:m,tree:D,activeNav:b,projectDrill:d,activeProjectId:_e,activeBuildingId:Ke,activeFloorId:je,floorDevices:b==="device_list"&&y.level!=="floor"?[...W.values()].flat():C,buildingDevicesByFloor:W,floorDeviceLoadState:ve,floorGateReadErrors:J,lightMarkers:at,meshRoles:K,edgeSync:$e,edgeSyncByFloor:ne,deviceParams:G,groups:ae,floorDocs:De,connections:we,unreadConnectionProjects:ri(),buildingDeliveries:Ve,deliverySnapshotMetaMap:Be,floorCurrentSignatures:Le,planChangeAlerts:R,floorFttRecords:U,deferredFloorIds:z,floorListFilter:Xt,floorListSearch:ra,l2MoreOpen:At,batchAreaOpen:ga,batchAreaIncludeBelow:Mt,batchAreaIncludeRoof:na,floorDetailTab:Ia,editingZoneId:ca,canvasBrush:Aa,canvasSearch:Ma,canvasNotice:ea,deviceFilter:Ua,hudPoolOpen:da,drawerOpen:ut,drawerTab:Vt,selectedId:ft,bindingDraft:Ct,bindingDraftVersion:ft?oa.get(ft)?.version:void 0,editingDeviceMeta:H,placingMode:te,zoom:S,panX:F,panY:j,listSearch:Fe,inventoryView:A,groupSearch:T,selectedGroupId:ge,listStatusFilter:qe,listCategoryFilter:Te,topoMode:ze,meshFindings:Ee,connViewMode:et,connSearch:Ye,connStatusFilter:Re,expandedConnId:dt,selectedTopoConnId:dt,viewScope:y,connMenuOpenId:vt,copiedEndpointId:ja,connMoreOpen:ta,acceptanceFilter:ai,progressView:Xn,batchFttResult:sa,modalError:Dt,returnTrail:Pt,showNewProjectModal:jn,registration:rn,organizationName:o,showEditProjectModal:Jn,showNewBuildingModal:ko,bldFormDraft:Fa,editingBuildingId:Va,showNewFloorModal:Io,floorFormDraft:vs,showBatchModal:cn,batchDropActive:Qn,pendingBatchUploads:pa,batchBusy:dn,batchCompleted:eo,copyZoneSourceFloorId:ao,copyTargetFloorIds:_a,showNewDevModal:jo,groupModal:Ot,connModal:no,connFormDraft:Cn,showFreezeModal:pn,freezeNoteDraft:bs,writingSnapshot:Lo.has(oo),freezeTargetFloorId:oo,snapshotDetailModal:qt,snapshotRejectOpen:An,snapshotRejectReason:so,planSwapReviewFloorId:Co,confirmDialog:Gt,lightboxPlan:Da,sortedBuildingFloors:ba,getZoneLabel:ys}}const ui=new Map;let zo;const pr=Cc(e);function ur(I){const L=Lt;if(L.deletion&&(Fn(),I.querySelector("[data-retry-object-inventory]").onclick=()=>{Is()}),rn&&I.matches("[data-create-project],[data-save-project]")){En=new AbortController;const Ge=()=>L===Lt&&!Ft&&e.isConnected,ot=()=>Ge()&&!L.saving&&i.scope.canEditDeployment,rt=L.project;if(I.matches("[data-save-project]")&&(!rt||I.dataset.saveProject!==rt.id))return;wc(I,rn,t.projectMap,rt?{kind:"edit",project:rt,save:async xt=>{if(!ot()||!t.updateProject||!i.scope.allowedProjectIds.includes(rt.id))throw Error("当前账号无法修改此项目。");L.saving=!0;try{await t.updateProject(rt.id,xt)}finally{L.saving=!1,Ge()&&Fn()}if(Ge()){pt(),bt=`已保存项目「${xt.name??rt.name}」信息。`;try{await Bt(void 0,void 0,!0)}catch{Kt="已保存。页面加载失败，请刷新后继续。",N()}}}}:{kind:"create",save:async xt=>{if(!ot()||!t.createProject)throw Error("当前账号无法创建项目。");L.saving=!0;let wt;try{wt=await t.createProject(xt)}finally{L.saving=!1}Ge()&&(pt(),await Fo(wt))}},En.signal);return}const ye=I.matches("[data-create-bld]"),Q=L.building,He=()=>i.scope.canEditDeployment&&(ye?!!t.createBuildingWithFloors&&i.scope.allowedProjectIds.includes(I.dataset.createBld??""):!!t.updateBuilding&&!!Q&&i.scope.allowedBuildingIds.includes(Q.id));En=new AbortController,wl(I,En.signal),ye&&Ac(I);const lt=()=>{const Ge=I.querySelector('button[type="submit"]'),ot=Hc(I,Fa?.imageUrl);Fa=ot;const rt=!ye&&Q?Ki(ot,Q):null,xt=ye?!!ot.name.trim()&&rs(ot).ok:!!rt&&Object.keys(rt).length>0,wt=I.querySelector("[data-plan-impact]"),Ne=rt&&Q?hr(Q,rt,D.floors,ue(Q.id)):"";wt&&(wt.textContent=Ne,wt.hidden=!Ne),Ge.disabled=!He()||L.saving||L.readingImage||!xt||!!Ne||I.matches(":invalid")};I.addEventListener("input",lt),I.addEventListener("change",lt),lt(),L.saving&&mt();function mt(){I.setAttribute("aria-busy","true"),I.querySelectorAll("input,button,select,textarea").forEach(Ge=>{Ge.disabled=!0})}const Je=I.querySelector("[data-object-image]");I.querySelector("[data-remove-photo]").onclick=()=>{!He()||L.saving||(L.imageSequence++,L.readingImage=!1,Fa&&(Fa.imageUrl=void 0),N(),e.querySelector('[data-object-image="building"]')?.focus({preventScroll:!0}))},$l(I,()=>!He()||L.saving,async Ge=>{if(!Ge||!He()||L.saving)return;const ot=++L.imageSequence;L.readingImage=!0,Je.value="",Je.focus({preventScroll:!0}),Dt="",I.querySelector("[data-object-error]").textContent="",lt();try{if(!["image/jpeg","image/png","image/webp"].includes(Ge.type))throw Error("请选择 JPG、PNG 或 WebP 图片。");const rt=await Qo(Ge,1200,.84);if(L!==Lt||ot!==L.imageSequence||!e.isConnected)return;Fa&&(Fa.imageUrl=rt)}catch(rt){if(L!==Lt||ot!==L.imageSequence)return;Dt=Qt(rt)}finally{L===Lt&&ot===L.imageSequence&&e.isConnected&&(L.readingImage=!1,N())}}),I.addEventListener("submit",async Ge=>{if(Ge.preventDefault(),L!==Lt||L.saving||L.readingImage||!He()||(lt(),I.querySelector('button[type="submit"]').disabled||!I.reportValidity()))return;const ot=Fa;L.saving=!0,mt();let rt,xt;try{if(ot&&ye){const wt=rs(ot);if(!wt.ok||!ot.floorMode)throw new Error("请检查楼层范围。");const Ne={projectId:I.dataset.createBld,name:ot.name.trim(),managedFloorMode:ot.floorMode,aboveFloors:wt.aboveFloors,belowFloors:wt.belowFloors,hasRoof:wt.hasRoof,areaSqm:ot.area?Number(ot.area):null,imageUrl:ot.imageUrl,floors:wt.floors.map(kt=>({...kt,areaSqm:kt.kind==="above"&&ot.stdFloorArea?Number(ot.stdFloorArea):null}))},st=JSON.stringify(Ne);L.createRequest?.key!==st&&(L.createRequest={key:st,id:crypto.randomUUID()});const Me=await t.createBuildingWithFloors({...Ne,requestId:L.createRequest.id});if(L!==Lt||!e.isConnected)return;io(),Ke=Me.building.id;const gt=Me.floors.length===1?Me.floors[0]:void 0;je=gt?.id??"",d=gt?"floor":"building",Ia="zones",Xt="all",ra="",rt={selector:"[data-project-location-current]"},xt=gt?`已创建「${Me.building.name}」，请上传 ${gt.name} 底图。`:`已创建「${Me.building.name}」及 ${Me.floors.length} 个楼层。`}else{const wt=Ki(ot,Q);await t.updateBuilding(Q.id,wt),xt=`已保存楼宇「${ot.name.trim()}」参数。`}}catch(wt){L===Lt&&e.isConnected&&(L.saving=!1,Dt=Qt(wt),N());return}if(!(L!==Lt||!e.isConnected)){L.saving=!1,pt(),bt=xt,rt&&(St=rt);try{await Bt(void 0,void 0,!0)}catch{Kt="已保存。页面加载失败，请刷新后继续。",N()}}})}function N(){if(os(e,N)||B&&V.deferWhileComposing(N)||Ft||Lt.saving&&rn&&e.querySelector("form.reg-form"))return;pe?.(),pe=void 0,re?.(),re=void 0,Eo?.(),En?.abort();const I=pr();zo?.(),b!==oe&&b.startsWith("device_")&&(le=!0),oe=b,ni(),g.close();const L=ya(),{canEdit:ye}=L,Q=i.scope.activeOverrides.find(gt=>gt.module==="deployment"&&gt.status==="active"),He=Q?`<div class="pacom-banner pacom-banner--ok">
          <div class="pacom-banner-text">
            <span class="pacom-banner-title">临时提权生效中（系统部署 ｜ ${Q.durationHours}h）</span>
            <span class="pacom-banner-sub">审批人：${n(Q.approvedBy)} ｜ 到期自动收回：${n(Q.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${n(Q.reason)}</span>
          </div>
        </div>`:"",lt=zn[b],mt=!!D.projects.length&&y.level!=="floor"&&["device_marking","device_groups","device_network"].includes(b),Je=b==="device_marking"&&!mt,Ge=D.projects.length?gi():"",ot=ee?.nav===b&&ee.key===la(y),rt=fn?.request,xt=rt&&vn(rt)?fn:void 0,wt=xt?.request.kind==="connection_probe"?[xt.request.objectId]:xt?.request.deviceIds??[],Ne=xt?`<details class="dep-receipts"><summary><span role="heading" aria-level="3">逐对象回执</span>（${xt.receipt.results.length} / ${wt.length}）</summary>
      ${wt.map(gt=>{const kt=xt.receipt.results.find(Ht=>Ht.targetId===gt),$a=C.find(Ht=>Ht.id===gt)?.name??we.find(Ht=>Ht.id===gt)?.name??gt;return`<p>${n($a)} · ${kt?{queued:"已排队",confirmed:"已确认",failed:"失败"}[kt.status]:"待回读"} ${kt?`<time>${n(kt.recordedAt)}</time> ${n(kt.message??"")}`:""}</p>`}).join("")}<button type="button" class="pacom-btn" data-refresh-diagnostic>刷新回执</button></details>`:"",st=(Kt?`<div class="pacom-alert-banner" style="display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">
           <span>${n(Kt)}</span>
           ${Ha?`<button type="button" class="pacom-btn pacom-btn--sm" data-dep-nav="${Ha.nav}">${n(Ha.label)}</button>`:""}
         </div>`:"")+Ne,Me=Ln?{dialogs:Sc(L,Ln),evidenceDock:""}:Mc(L);if(Ca(e,"deployment",{scrollContext:[b,y,d,_e,Ke,je,A,et,Xn],menu:dr(),status:ye?Q?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>',dock:Me.evidenceDock,dialogs:Me.dialogs,body:`
          ${se?`<section class="pacom-unified-main"><div class="pacom-unified-inner"><h2 class="pacom-unified-title dep-project-title">项目配置</h2>
                <p role="status">已创建「${n(se.name)}」，${n(Ze)}</p>
                <button type="button" class="pacom-btn" data-reload-created ${Ue?"disabled":""}>重新读取项目</button>
                <button type="button" class="pacom-btn pacom-btn--ghost" data-return-projects ${Ue?"disabled":""}>返回可访问项目</button></div></section>`:un?`<section class="pacom-unified-main"><div class="pacom-unified-inner">
                  <h2 class="pacom-unified-title dep-project-title">项目配置</h2>
                  <p role="status">${un.kind==="project"?"项目":"楼宇"}已删除。空间清单加载失败，请重新加载。</p>
                  <div><button type="button" class="pacom-btn" data-reload-after-deletion>重新加载空间清单</button></div>
                </div></section>`:ot?`<section class="pacom-unified-main"><div class="pacom-unified-inner"><h2 class="pacom-unified-title${b==="project_config"?" dep-project-title":""}">${lt.title}</h2>
                  ${Ge}<p role="status">正在读取所选范围…</p></div></section>`:Je?`<div class="pacom-unified-main--canvas">
                  <div class="dep-canvas-topbar">
                    <div class="pacom-unified-head-copy">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <h2 class="pacom-unified-title">${lt.title}</h2>
                        ${Pt?`<button type="button" class="dep-return-pill" data-return-trail="1">${Ce("arrow-left",14)}<span>返回${n(Pt.label)}</span></button>`:""}
                      </div>
                      ${b==="project_config"&&!D.projects.length?"":`<p class="pacom-unified-subtitle">${lt.subtitle}</p>`}
                    </div>
                    <div class="pacom-unified-head-actions">
                      ${ci(ye)}
                    </div>
                  </div>
                  ${Ge}
                  ${He}
                  ${st}
                  ${Tc(L)}
                </div>`:`
              <div class="pacom-unified-main">
                <div class="pacom-unified-inner">
                  <div class="pacom-unified-head pacom-unified-head--split">
                          <div class="pacom-unified-head-copy">
                            <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                              <h2 class="pacom-unified-title${b==="project_config"?" dep-project-title":""}" ${b==="project_config"?'tabindex="-1" data-project-config-heading':""}>${lt.title}</h2>
                              ${Pt?`<button type="button" class="dep-return-pill" data-return-trail="1">${Ce("arrow-left",14)}<span>返回${n(Pt.label)}</span></button>`:""}
                            </div>
                            ${b==="project_config"&&!D.projects.length?"":`<p class="pacom-unified-subtitle">${lt.subtitle}</p>`}
                          </div>
                          <div class="pacom-unified-head-actions">
                            ${ci(ye)}
                          </div>
                        </div>
                  ${Ge}
                  ${He}
                  ${bt?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${n(bt)}</span></div>`:""}
                  ${st}
                  ${mt?xc(L,We):b==="project_config"?Nc(L,gt=>v.render(gt,pi(gt.id)),gt=>c.render(ks(gt))):b==="device_list"?Rc(L):b==="device_groups"?Bc(L):b==="device_network"?Pc(L):b==="connections"?Ec(L):Lc(L)}
                </div>
              </div>`}
      `}),fr(),g.bind(e),I(),St){const{selector:gt,scrollTop:kt}=St;St=void 0;const $a=e.querySelector("#deployment-content");$a&&kt!==void 0&&($a.scrollTop=kt),(e.querySelector(gt)??e.querySelector("[data-project-location-current]"))?.focus({preventScroll:kt!==void 0})}}function mi(I,L){const ye=I==="project"?!!t.deleteProject:!!t.deleteBuilding;Lt.deletion=Wi(I,L,Z,i.scope,ye,W,ve)}function Fn(){const I=e.querySelector(".dep-object-danger"),L=Lt.deleteIssue??Lt.deletion?.status();if(!I||!L)return;const ye=I.querySelector("[data-delete-reason]"),Q=I.querySelector("[data-retry-object-inventory]"),He=I.querySelector("[data-delete-proj], [data-delete-building]");Q===document.activeElement&&L.state!=="retry"&&ye.focus({preventScroll:!0}),Q.hidden=L.state!=="retry",Q.disabled=Lt.saving,He.disabled=Lt.saving||L.state!=="ready",ye.textContent=L.reason||"删除后将同时移除所属空间配置，无法撤销。"}async function Is(){const I=Lt;if(!I.deletion||I.saving||I.deleteIssue&&I.deleteIssue.state!=="retry")return;const L=()=>Lt===I&&e.isConnected;if(I.deleteIssue){const{kind:Q,id:He}=I.deletion;I.deleteIssue={state:"checking",reason:"正在重新核对权限和楼层清单…"},Fn();try{const[lt,mt]=await Promise.all([t.getSession(),t.getSpatialTree()]);if(!L())return;if(!lt)throw new Error("无权继续删除，请重新登录。");I.deletion=Wi(Q,He,mt,lt.scope,!0,new Map,{}),I.deleteIssue=void 0}catch(lt){L()&&fi(I,lt);return}}const ye=I.deletion.readMissing(Q=>t.getFloorDevices(Q),L);Fn(),await ye,L()&&Fn()}function fi(I,L){const{status:ye,detail:Q}=fa(L);I.deleteIssue={state:ye==="forbidden"?"blocked":"retry",reason:Q||"删除未获确认，请重新核查。"},Fn()}function To(I,L){const ye=Lt.deletion;if(!i.scope.canEditDeployment||!ye||ye.id!==L||ye.kind!==I)return"无法核实该对象的删除权限。";const Q=Lt.deleteIssue??ye.status();return Q.state==="ready"?"":Q.reason}async function mr(I){if(Lt.saving)return;const L=Lt,ye=I.kind==="delete_project"||I.kind==="delete_building";if(ye){L.saving=!0;const Q=e.querySelector("[data-confirm-dialog-ok]");Q&&(Q.disabled=!0)}try{if(I.kind==="delete_project"){const Q=D.projects.find(mt=>mt.id===I.projectId);if(!Q||!t.deleteProject)throw new Error("当前对象不可删除。");const He=To("project",Q.id);if(He)throw new Error(He);const lt=D.projects.indexOf(Q);if(await t.deleteProject(Q.id),L!==Lt||!e.isConnected)return;L.saving=!1,pt(),d="overview",bt=`已删除项目「${Q?.name??I.projectId}」。`,await ws({kind:"project",index:lt})}else if(I.kind==="delete_building"){const Q=D.buildings.find(mt=>mt.id===I.buildingId);if(!Q||!t.deleteBuilding)throw new Error("当前对象不可删除。");const He=To("building",Q.id);if(He)throw new Error(He);const lt=D.buildings.filter(mt=>mt.projectId===Q.projectId).indexOf(Q);if(await t.deleteBuilding(Q.id),L!==Lt||!e.isConnected)return;L.saving=!1,pt(),d="overview",bt=`已删除楼宇「${Q?.name??I.buildingId}」。`,await ws({kind:"building",index:lt})}else if(I.kind==="delete_floor"){const Q=D.floors.find(Ge=>Ge.id===I.floorId),He=t.deleteFloor?.bind(t),lt=es(I.floorId,D,i.scope,!!He,W.get(I.floorId),ve[I.floorId]);if(lt||!He)throw new Error(lt||"无法删除楼层。");const mt=await t.getFloorDevices(I.floorId),Je=es(I.floorId,D,i.scope,!0,mt,{state:"loaded"});if(Je)throw new Error(Je);if(Ft||je!==I.floorId)return;await He(I.floorId),pt(),d="building",bt=`已删除楼层「${Q?.name??I.floorId}」。`,await Bt()}else if(I.kind==="clear_floor_plan"){const Q=D.floors.find(He=>He.id===I.floorId);Q&&await t.upsertFloor?.({id:Q.id,buildingId:Q.buildingId,kind:Q.kind,level:Q.level,name:Q.name,areaSqm:Q.areaSqm,expectedPlanVersion:Q.plan?.planVersion??0,planImageUrl:null}),pt(),bt=`已清空「${Q?.name??""}」平面底图。`,await Bt()}else if(I.kind==="delete_zone"){const Q=D.zones.find(He=>He.id===I.zoneId);await t.deleteZone?.(I.zoneId,I.revision),Q&&c.removed(Q.floorId,Q.id),ca===I.zoneId&&(ca=null),St={selector:"[data-zone-choice]"},pt(),bt=`已删除功能区「${Q?.name??""}」。`,await Bt()}else if(I.kind==="delete_doc"){const Q=De.find(He=>He.id===I.docId);await t.deleteFloorDoc?.(I.docId),pt(),bt=`已移除工程资料「${Q?.name??""}」。`,await jt(),N()}else if(I.kind==="delete_device"){const Q=C.find(He=>He.id===I.deviceId);await t.deleteDeploymentDevice?.(I.deviceId),ft===I.deviceId&&(ft=null,ut=!1,H=!1,Ct=null),pt(),bt=`已删除设备「${Q?.name??""}」（关联分组与灯点已同步清理）。`,await Ea(),await jt(),N()}else if(I.kind==="delete_group"){const Q=ae.find(He=>He.id===I.groupId);await t.deleteDeviceGroup?.(I.groupId),pt(),bt=`已删除设备分组「${Q?.name??""}」。`,await jt(),N()}else if(I.kind==="delete_connection"){const Q=we.find(He=>He.id===I.connectionId);await t.deleteConnection?.(I.connectionId),pt(),bt=`已删除接入通道「${Q?.name??""}」。`,await mn(),N()}else I.kind==="restart_edge"&&(await t.restartEdgeService?.(I.projectId),pt(),bt="已下发「重启边缘服务」指令，边缘网关将在 5 秒内平滑重连。",N())}catch(Q){if(ye&&L===Lt&&e.isConnected){L.saving=!1,Gt=null,fi(L,Q),N(),(e.querySelector("[data-retry-object-inventory]:not([hidden])")??e.querySelector("[data-delete-reason]"))?.focus();return}if(ye)return;pt(),$t(Q),N()}}let js="binding";function vi(){if(ut=!1,te=!1,H=!1,N(),!ft)return;const I=CSS.escape(ft);(b==="device_list"?e.querySelector(js==="binding"?`[data-view-binding="${I}"]`:`[data-object-actions="dep-device-${I}"]`):e.querySelector(`button.pacom-pin[data-pick-dev="${I}"]`)??e.querySelector("[data-toggle-hud-pool]"))?.focus({preventScroll:!0})}function gi(){return V.render({tree:D,session:i,scope:y,maxGranularity:zn[b].granularity,isOpen:B,placement:"content"})}function bi(I){V.bind(I,{onToggle:()=>{const L=e.querySelector('[data-role="global-space-wrap"]');if(!L)return;B=!B;const ye=document.createRange().createContextualFragment(gi()),Q=ye.firstElementChild;L.replaceWith(ye),bi(Q),Q.querySelector(B?"[data-global-space-search]":".pacom-path-trigger")?.focus({preventScroll:!0})},onDismiss:()=>{B=!1},onPick:async L=>{qt&&pt();const ye=Wa(D,L,_e);if(B=!1,b==="project_config"&&la(y)===la(ye))return;bt="",Kt="",b==="project_config"&&(io(),At=!1,(ye.level!=="floor"||ye.floorId!==je)&&(ca=null),(ye.level!=="building"&&ye.level!=="floor"||ye.buildingId!==Ke)&&(Xt="all",ra="")),(b==="connections"||b==="acceptance"||ye.level==="project"||ye.level==="all-projects")&&(X=ye),b==="connections"&&(Re="all",Ye="",dt=null,vt=null),b==="project_config"&&ye.level==="all-projects"&&_e&&(St={selector:`[data-global-space-pick="project:${CSS.escape(_e)}"].dep-project-card`,scrollTop:Wt.get("all")}),y=ye,_e=ye.level==="all-projects"?"":ye.projectId,ye.level==="floor"?ha(ye.floorId):(Ke=ye.level==="building"?ye.buildingId:"",je="",ft=null,ut=!1,te=!1),b==="project_config"&&(d=ye.level==="floor"||ye.level==="building"?ye.level:"overview",Ia="zones"),Pt=null;const Q=ee={nav:b,key:la(ye)};N();try{await Promise.all([Ea(),mn(),jt()])}catch(lt){!Ft&&ee===Q&&b===Q.nav&&la(y)===Q.key&&$t(lt)}if(ee!==Q||(ee=void 0,Ft||b!==Q.nav||la(y)!==Q.key))return;const He=document.activeElement?.matches("button.pacom-path-trigger")&&e.contains(document.activeElement);N(),He&&e.querySelector("button.pacom-path-trigger")?.focus({preventScroll:!0})}})}function fr(){const I=e.querySelector("[data-object-directory]");if(I){const l=la(y),p=de.get(l)??{mode:"cards",query:"",sort:"default"};de.set(l,p),pe=ac(I,p,D.projects,ni,t.projectMap),fe&&p.selectedId&&!St&&(St={selector:`[data-directory-entry="${CSS.escape(p.selectedId)}"]:not([hidden]) .dep-project-card`,scrollTop:p.scrollTop}),fe=!1}const L=e.querySelector("[data-return-whole]");L&&(L.onclick=()=>ot("building",!0));const ye=e.querySelector(".dep-building-photo");ye&&(ye.open=Zt===Ke,ye.ontoggle=()=>{ye.isConnected&&(Zt=ye.open?Ke:void 0)});const Q=e.querySelector("[data-recorded-map]"),He=Q&&D.projects.find(l=>l.id===_e);Q&&He&&t.projectMap&&(re=Qr(Q,He,t.projectMap)),e.querySelector("[data-reload-created]")?.addEventListener("click",()=>{se&&Fo(se)}),e.querySelector("[data-return-projects]")?.addEventListener("click",()=>{se&&Fo(se,!0)}),e.querySelector("[data-reload-after-deletion]")?.addEventListener("click",l=>{un&&(l.currentTarget.disabled=!0,ws(un))}),e.querySelectorAll(".dep-action-popover").forEach(l=>{l.addEventListener("toggle",()=>{if(!l.matches(":popover-open"))return;const p=e.querySelector(`[popovertarget="${CSS.escape(l.id)}"]`);if(p){if(!CSS.supports("position-area","bottom span-left")){const k=p.getBoundingClientRect();l.style.left=Math.max(8,Math.min(k.right-l.offsetWidth,innerWidth-l.offsetWidth-8))+"px",l.style.top=(k.bottom+l.offsetHeight+8<innerHeight?k.bottom+4:Math.max(8,k.top-l.offsetHeight-4))+"px"}l.querySelector("button:not(:disabled)")?.focus({preventScroll:!0})}})});const lt=Ke,mt=ui.get(lt)??{floorZoom:1,detail:!0};if(ui.set(lt,mt),zo=Ic(e,mt),e.querySelector("[data-refresh-diagnostic]")?.addEventListener("click",()=>{if(fn){const l=fn.request;Mn(l.kind,l.objectId,l.deviceIds,l.floorId,!0)}}),b==="project_config"&&d==="floor"){const l=D.floors.find(p=>p.id===je&&p.buildingId===Ke);l&&v.bind(e,l,pi(l.id),async p=>{if(!t.saveFloorManagementBoundary||p.floorId!==je||b!=="project_config")throw new Error("请返回原楼层后再保存管理范围。");const k=await t.saveFloorManagementBoundary(p);return D={...D,floors:D.floors.map(M=>M.id===k.id?k:M)},b==="project_config"&&d==="floor"&&je===k.id&&N(),k}),l&&c.bind(e,ks(l),{save:p=>{if(!t.upsertZone||b!=="project_config"||d!=="floor"||je!==p.floorId)throw new Error("请返回原楼层后保存功能区。");return t.upsertZone(p)},saved:p=>{D={...D,zones:D.zones.some(k=>k.id===p.id)?D.zones.map(k=>k.id===p.id?p:k):[...D.zones,p]},b==="project_config"&&d==="floor"&&je===p.floorId&&(Nt(`已保存「${p.name}」的功能区轮廓。`),N(),e.querySelector("[data-zone-choice]")?.focus())},remove:di,reload:Bt})}bi(e);const Je=e.querySelector("[data-device-disclosure]");function Ge(l){le=l,e.querySelector("[data-device-entry]")?.setAttribute("aria-current",String(b.startsWith("device_")&&!l));const p=e.querySelector("#dep-device-children");p&&(p.hidden=!l),Je?.setAttribute("aria-expanded",String(l)),Je?.setAttribute("aria-label",l?"收起设备部署子菜单":"展开设备部署子菜单")}Je?.addEventListener("click",()=>Ge(!le)),e.querySelector("[data-device-entry]")?.addEventListener("click",()=>{Ge(!0);const l=b.startsWith("device_")?b:"device_marking",p=e.querySelector(`.pacom-unified-rail [data-dep-nav="${l}"]`);l===b?p?.focus():p?.click()}),e.querySelector("[data-pick-target]")?.addEventListener("click",l=>{pt(),Ln=l.currentTarget.dataset.pickTarget==="group"?"group":"device",N()}),e.querySelector("[data-target-floor-form]")?.addEventListener("submit",async l=>{l.preventDefault();const p=Ln,k=String(new FormData(l.currentTarget).get("target")??"");if(!p||!i.scope.canEditDeployment||!$n(ya()).some(he=>he.id===k))return;const M=y;pt(),ha(k),Pt={nav:b,label:zn[b].title,scope:M,floorId:k},await jt(),N(),e.querySelector(p==="group"?"[data-open-new-group]":"[data-open-new-dev]")?.click()}),e.querySelectorAll("[data-deploy-floor]").forEach(l=>{l.onclick=async()=>{const p=l.dataset.deployFloor,k=y;D.floors.some(M=>M.id===p)&&(ha(p),Pt={nav:b,label:"楼层列表",scope:k,floorId:p},await jt(),N(),e.querySelector("[data-return-trail]")?.focus({preventScroll:!0}))}}),e.querySelectorAll("[data-dep-nav]").forEach(l=>{l.addEventListener("click",async()=>{const p=l.dataset.depNav??"project_config",k=!!l.closest(".pacom-unified-rail"),M=p==="connections"&&k;if(!(b===p&&k&&!M)){if(M&&(X=y,Re=Nn(we,y,i.scope).some(is)?"attention":"all",Ye="",dt=null),p.startsWith("device_")&&(le=!0),io(),qt&&pt(),b=p,ut=!1,te=!1,ta=!1,vt=null,At=!1,Pt=null,bt="",ea="",Kt="",Ha=null,p==="project_config"){si(ka),await Bt();return}if((p==="acceptance"||p==="connections")&&(y.level==="all-projects"?X=y:(X.level==="all-projects"||X.projectId!==_e)&&(X=Wa(D,void 0,_e)),y=X),y.level==="floor"?ha(y.floorId):(je="",Ke=y.level==="building"?y.buildingId:"",ft=null),Ao(),await Promise.all([Ea(),mn()]),await jt(),N(),k){const he=M&&Re==="attention"?"[data-conn-status-filter]":`.pacom-unified-rail [data-dep-nav="${p}"]`;e.querySelector(he)?.focus({preventScroll:!0})}}})}),e.querySelector("[data-return-trail]")?.addEventListener("click",async()=>{if(!Pt)return;const{nav:l,projectOrigin:p,scope:k,deviceId:M,floorId:he}=Pt;if(k&&(y=Wa(D,k,_e),(l==="connections"||l==="acceptance")&&(X=y),je=y.level==="floor"?y.floorId:"",Ke=y.level==="floor"||y.level==="building"?y.buildingId:"",y.level!=="all-projects"&&(_e=y.projectId),ut=!1,ft=null),Pt=null,b=l,bt="",ea="",Kt="",l==="project_config"){si(p),await Bt();return}await Ea(),l==="connections"&&await mn(),await jt(),N(),he&&e.querySelector(`[data-deploy-floor="${CSS.escape(he)}"], [data-matrix-floor="${CSS.escape(he)}"]`)?.focus(),M&&e.querySelector(`[data-open-scoped-device="${CSS.escape(M)}"], [data-topo-jump="${CSS.escape(M)}"], [data-matrix-device="${CSS.escape(M)}"]`)?.focus(),ft&&e.querySelector(`[data-topo-jump="${CSS.escape(ft)}"]`)?.focus({preventScroll:!0})}),e.querySelector("[data-dismiss-canvas-notice]")?.addEventListener("click",()=>{ea="",N()}),e.querySelector("[data-toggle-l2-more]")?.addEventListener("click",l=>{l.stopPropagation(),At=!At,N()}),e.querySelector("[data-batch-fill-area]")?.addEventListener("click",()=>{At=!1,ga=!ga,N()}),e.querySelectorAll("[data-batch-area-opt]").forEach(l=>{l.addEventListener("change",()=>{l.dataset.batchAreaOpt==="below"&&(Mt=l.checked),l.dataset.batchAreaOpt==="roof"&&(na=l.checked),N()})}),e.querySelector("[data-close-batch-area]")?.addEventListener("click",()=>{ga=!1,N()}),e.querySelector("[data-apply-batch-area]")?.addEventListener("submit",async l=>{l.preventDefault();const p=l.currentTarget,k=p.dataset.applyBatchArea,M=Number(new FormData(p).get("batchStdArea")??0);if(!Number.isFinite(M)||M<=0)return;const he=ba(k).filter(Ae=>Ae.areaSqm?!1:Ae.kind==="above"?!0:Ae.kind==="below"?Mt:Ae.kind==="roof"?na:!1);if(he.length===0){$t("当前勾选范围内没有空缺面积的楼层。"),N();return}try{for(const Ae of he)await t.upsertFloor?.({id:Ae.id,buildingId:Ae.buildingId,kind:Ae.kind,level:Ae.level,name:Ae.name,areaSqm:M});ga=!1,Nt(`已为 ${he.length} 个楼层（${he.map(Ae=>Ae.name).slice(0,4).join("、")}${he.length>4?" 等":""}）批量填入面积 ${M} m²。`),await Bt()}catch(Ae){$t(Ae),N()}}),e.querySelectorAll("[data-drill-building]").forEach(l=>{const p=async()=>{const k=l.dataset.drillBuilding;if(!k)return;const M=D.buildings.find(he=>he.id===k);M&&(io(),_e=M.projectId,Ke=M.id,je="",ft=null,ut=!1,te=!1,At=!1,Xt="all",ra="",d="building",St={selector:"[data-project-location-current]",scrollTop:Wt.get(M.id)},Ao(),await Ea(),await jt(),N())};l.addEventListener("click",k=>{const M=k.target?.closest("button, label, input");M&&M!==l||p()}),l.addEventListener("keydown",k=>{!(l instanceof HTMLButtonElement)&&(k.key==="Enter"||k.key===" ")&&k.target===l&&(k.preventDefault(),p())})});function ot(l,p=!1){p?(Zt=Ke,St={selector:".dep-building-photo summary",scrollTop:0}):(Zt=void 0,St=l==="building"?{selector:`[data-drill-floor-btn="${CSS.escape(je)}"]`,scrollTop:Wt.get(Ke)}:{selector:`[data-drill-building="${CSS.escape(Ke)}"]`,scrollTop:Wt.get(_e)}),d=l,Ao(),ca=null,At=!1,bt="",Kt="",Ha=null,N()}e.querySelectorAll("[data-proj-drill]").forEach(l=>{l.onclick=()=>ot(l.dataset.projDrill??"overview")});const rt=async l=>{D.floors.some(p=>p.id===l&&p.buildingId===Ke)&&(io(),ha(l),d="floor",St={selector:"[data-rail-pick][aria-pressed=true]"},await jt(),N())};e.querySelectorAll("[data-drill-floor]").forEach(l=>{l.addEventListener("click",p=>{if(p.target?.closest("button, label, input, [data-stop-row]"))return;const k=l.dataset.drillFloor;k&&rt(k)})}),e.querySelectorAll("[data-drill-floor-btn]").forEach(l=>{l.addEventListener("click",p=>{p.stopPropagation();const k=l.dataset.drillFloorBtn;k&&rt(k).then(()=>{l.hasAttribute("data-rail-pick")&&e.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0})})})}),e.querySelectorAll("[data-floor-list-filter]").forEach(l=>{l.addEventListener("click",()=>{Xt=l.dataset.floorListFilter??"all",N()})}),Pa(e.querySelector("[data-floor-list-search]"),l=>{ra=l.currentTarget.value,N();const p=e.querySelector("[data-floor-list-search]");p&&(p.focus(),p.setSelectionRange(ra.length,ra.length))}),e.querySelectorAll("[data-floor-detail-tab]").forEach(l=>{l.addEventListener("click",()=>{Ia=l.dataset.floorDetailTab??"zones",N()})}),e.querySelectorAll("[data-jump-floor-marking]").forEach(l=>{l.addEventListener("click",async p=>{p.stopPropagation();const k=l.dataset.jumpFloorMarking,M=D.floors.find(he=>he.id===k&&he.buildingId===Ke);M&&(Pt={nav:"project_config",label:`${M.name} 配置`,projectOrigin:{level:"floor",projectId:_e,buildingId:Ke,floorId:M.id}},ha(M.id),b="device_marking",await jt(),N())})}),e.querySelector("[data-jump-floor-config]")?.addEventListener("click",async l=>{const p=l.currentTarget.dataset.jumpFloorConfig;p&&ha(p),b="project_config",d=p?"floor":"overview",Pt=null,await jt(),N()}),e.querySelectorAll("dialog").forEach(l=>{l.addEventListener("cancel",p=>{p.target===l&&(p.preventDefault(),!Lt.saving&&(Da?Da=null:qo(),N()))})}),e.querySelectorAll("[data-close-modals]").forEach(l=>{l.addEventListener("click",()=>{Lt.saving||(qo(),N())})}),e.querySelectorAll("[data-modal-scrim]").forEach(l=>{l.addEventListener("click",p=>{p.target===l&&!Lt.saving&&(qo(),N())})}),e.querySelector("[data-confirm-dialog-ok]")?.addEventListener("click",()=>{Gt&&mr(Gt.action)}),e.querySelectorAll("[data-open-new-proj]").forEach(l=>{l.addEventListener("click",()=>{pt(),jn=!0,rn=Ms(),l.focus({preventScroll:!0}),N()})});const xt=_e;e.querySelector("[data-open-edit-proj]")?.addEventListener("click",()=>{if(_e!==xt)return;pt();const l=D.projects.find(p=>p.id===xt);!l||!t.updateProject||!i.scope.canEditDeployment||!i.scope.allowedProjectIds.includes(l.id)||(Lt.project=l,rn=Ms(l),Jn=!0,mi("project",_e),N(),Is())}),e.querySelectorAll("[data-open-new-bld]").forEach(l=>{l.addEventListener("click",()=>{_e!==xt||!i.scope.canEditDeployment||!m.createBuilding||!D.projects.some(p=>p.id===xt)||(pt(),ko=!0,N())})}),e.querySelectorAll("[data-edit-building]").forEach(l=>{l.addEventListener("click",p=>{p.stopPropagation(),At=!1,pt(),Va=l.dataset.editBuilding??null,Lt.building=D.buildings.find(k=>k.id===Va),Va&&mi("building",Va),l.focus({preventScroll:!0}),N(),Is()})}),e.querySelector("[data-open-new-floor]")?.addEventListener("click",()=>{pt(),Io=!0,N()}),e.querySelector("[data-open-batch-modal]")?.addEventListener("click",()=>{pt(),At=!1,cn=!0,N()}),e.querySelectorAll("[data-open-new-dev]").forEach(l=>{l.addEventListener("click",()=>{pt(),jo=!0,N()})}),e.querySelector("[data-open-new-group]")?.addEventListener("click",()=>{pt(),Ot={mode:"create",track:"mesh_auto",draftName:"",draftType:Zs.mesh_auto[0],draftMemberIds:[]},N()}),e.querySelectorAll("[data-edit-group]").forEach(l=>{l.addEventListener("click",()=>{const p=ae.find(k=>k.id===l.dataset.editGroup);p&&(pt(),Ot={mode:"edit",groupId:p.id,track:p.track,draftName:p.name,draftType:p.groupType,draftMemberIds:[...p.deviceIds]},N())})}),e.querySelector("[data-group-draft-name]")?.addEventListener("input",l=>{Ot&&(Ot.draftName=l.currentTarget.value)}),e.querySelector("[data-group-draft-type]")?.addEventListener("change",l=>{Ot&&(Ot.draftType=l.currentTarget.value)}),e.querySelectorAll("[data-group-draft-member]").forEach(l=>{l.addEventListener("change",()=>{if(!Ot)return;const p=new Set(Ot.draftMemberIds);l.checked?p.add(l.value):p.delete(l.value),Ot.draftMemberIds=Array.from(p),Dt="",N()})}),e.querySelector("[data-group-modal-track]")?.addEventListener("change",l=>{if(!Ot)return;const p=l.currentTarget.value??"mesh_auto",k=Zs[p],M=k.includes(Ot.draftType)?Ot.draftType:k[0],he=new Set((p==="mesh_auto"?C.filter(on):C).map(Ae=>Ae.id));Ot={...Ot,track:p,draftType:M,draftMemberIds:Ot.draftMemberIds.filter(Ae=>he.has(Ae))},N()}),e.querySelector("[data-open-new-conn]")?.addEventListener("click",()=>{pt(),ta=!1,vt=null,no={mode:"create"};const l=y;Cn={projectId:l.level==="all-projects"?"":l.projectId,name:"",protocol:"bacnet_ip",endpoint:"",buildingId:l.level==="building"||l.level==="floor"?l.buildingId:"",floorId:l.level==="floor"?l.floorId:""},N()}),e.querySelectorAll("[data-edit-conn]").forEach(l=>{l.addEventListener("click",()=>{const p=l.dataset.editConn;p&&(pt(),vt=null,no={mode:"edit",connectionId:p},N())})}),e.querySelectorAll("[data-open-freeze-floor]").forEach(l=>{l.addEventListener("click",()=>{const p=l.dataset.openFreezeFloor??"";pt(),oo=p||je,pn=!0,N()})});const wt=e.querySelector("form.dep-object-form");wt&&ur(wt),e.querySelector("[data-delete-proj]")?.addEventListener("click",l=>{const p=l.currentTarget.dataset.deleteProj,k=D.projects.find(M=>M.id===p);!p||!k||To("project",p)||(Gt={title:`删除项目「${k.name}」`,body:"将同时移除该项目下的全部楼宇、楼层与功能区配置，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_project",projectId:p}},N())}),e.querySelector("[data-delete-building]")?.addEventListener("click",l=>{const p=l.currentTarget.dataset.deleteBuilding,k=D.buildings.find(M=>M.id===p);!p||!k||To("building",p)||(Gt={title:`删除楼宇「${k.name}」`,body:"将同步删除该楼宇下的全部楼层底图与功能区配置，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_building",buildingId:p}},N())}),e.querySelectorAll("[data-fill-missing-floors]").forEach(l=>{l.addEventListener("click",async p=>{p.stopPropagation(),At=!1;const k=l.dataset.fillMissingFloors;if(k)try{const M=await rr(k);Nt(M>0?"已核对并补齐规划楼层。":"当前楼宇楼层已完整。"),await Bt()}catch(M){$t(M),N()}})}),e.querySelector("[data-create-floor]")?.addEventListener("submit",async l=>{l.preventDefault();const p=l.currentTarget,k=p.dataset.createFloor,M=new FormData(p),he=String(M.get("fName")??"").trim().toUpperCase(),Ae=String(M.get("fArea")??"").trim();if(vs={name:he,area:Ae},!he)return;const tt=Tn(he)??he;if(ba(k).some(aa=>(Tn(aa.name)??aa.name.toUpperCase())===tt)){Dt=`楼层「${he}」已存在，请使用其他名称。`,N(),e.querySelector('[data-create-floor] input[name="fName"]')?.focus();return}const _t=Oo(he),Rt=_t>=999?"roof":_t<0?"below":"above",Et=_t>=999?99:_t||1;try{const aa=await t.upsertFloor?.({buildingId:k,kind:Rt,level:Et,name:he,areaSqm:Ae?Number(Ae):null});pt(),aa&&(je=aa.id),bt=`已新增楼层「${he}」，可继续添加楼层或点击行内「配置」进入单层底图工作台。`,await Bt()}catch(aa){Dt=Qt(aa),N()}});const Ne=e.querySelector("[data-save-floor]");if(Ne&&m.spatial&&i.scope.canEditDeployment){const l=Ne.dataset.saveFloor,p=Ne.elements.namedItem("fName"),k=Ne.elements.namedItem("fArea"),M=r.get(l);M&&(p.value=M.name,k.value=M.area),Ne.addEventListener("input",()=>{r.set(l,{name:p.value,area:k.value})})}Ne?.addEventListener("submit",async l=>{l.preventDefault();const p=l.currentTarget,k=p.dataset.saveFloor,M=D.floors.find(Jt=>Jt.id===k);if(!M||!i.scope.canEditDeployment||!t.upsertFloor||!i.scope.allowedFloorIds.includes(k))return;const he=r.get(k),Ae=new FormData(p),tt=String(Ae.get("fName")??"").trim()||M.name,ht=String(Ae.get("fArea")??"").trim(),_t=Tn(tt)??tt.toUpperCase();if(ba(M.buildingId).some(Jt=>Jt.id!==M.id&&(Tn(Jt.name)??Jt.name.toUpperCase())===_t)){Kt=`楼层「${tt}」已存在，请避免重复命名。`,N();return}const Et=Oo(tt),aa=Et>=999?"roof":Et<0?"below":"above",_n=Et>=999?99:Et||M.level;try{await t.upsertFloor({id:M.id,buildingId:M.buildingId,kind:aa,level:_n,name:tt,areaSqm:ht?Number(ht):null}),r.get(k)===he&&r.delete(k),bt=`已保存楼层「${tt}」属性。`,await Bt()}catch(Jt){$t(Jt),N()}}),e.querySelector("[data-delete-floor]")?.addEventListener("click",l=>{const p=l.currentTarget.dataset.deleteFloor,k=D.floors.find(he=>he.id===p);if(!p||!k)return;const M=es(p,D,i.scope,!!t.deleteFloor,W.get(p),ve[p]);if(M){$t(M),N();return}pt(),Gt={title:`删除楼层「${k.name}」`,body:"将同时移除本层的平面底图与功能区划分，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_floor",floorId:p}},N()});async function st(l,p){const k=D.floors.find(M=>M.id===l);if(k)try{const M=await Qo(p,1800,.84);await t.upsertFloor?.({id:k.id,buildingId:k.buildingId,kind:k.kind,level:k.level,name:k.name,areaSqm:k.areaSqm,expectedPlanVersion:k.plan?.planVersion??0,planImageUrl:M}),sa?.floorId===k.id&&(sa=null),Nt(`已更新「${k.name}」平面底图（${p.name}）。`),await Bt()}catch(M){$t(M),N()}}e.querySelectorAll("[data-upload-floor]").forEach(l=>{l.addEventListener("change",()=>{const p=l.dataset.uploadFloor,k=l.files?.[0];p&&k&&st(p,k)})});const Me=e.querySelector("[data-single-floor-drop]");Me&&i.scope.canEditDeployment&&m.spatial&&(Me.addEventListener("dragover",l=>{l.preventDefault(),Me.classList.add("is-drop-active")}),Me.addEventListener("dragleave",()=>{Me.classList.remove("is-drop-active")}),Me.addEventListener("drop",l=>{l.preventDefault(),Me.classList.remove("is-drop-active");const p=Me.dataset.singleFloorDrop,k=Array.from(l.dataTransfer?.files??[]).find(M=>M.type.startsWith("image/"));p&&k&&st(p,k)})),e.querySelector("[data-clear-floor-plan]")?.addEventListener("click",l=>{const p=l.currentTarget.dataset.clearFloorPlan,k=D.floors.find(M=>M.id===p);!p||!k||(pt(),Gt={title:`清空「${k.name}」平面底图`,body:"清空后本层将回到无图状态（不会删除已绑定的设备物理安装记录）。确认清空吗？",confirmLabel:"确认清空",danger:!0,action:{kind:"clear_floor_plan",floorId:p}},N())}),e.querySelectorAll("[data-open-lightbox]").forEach(l=>{l.addEventListener("click",p=>{p.stopPropagation();const k=l.dataset.lbTitle??"平面底图预览",M=l.dataset.lbSrc??"";M&&(Da={title:k,imageUrl:M},N())})}),e.querySelector("[data-close-lightbox]")?.addEventListener("click",()=>{Da=null,N()}),e.querySelector("[data-lightbox-scrim]")?.addEventListener("click",l=>{l.target===l.currentTarget&&(Da=null,N())});function gt(l,p){if(!l||p.length===0)return;const k=ba(l),M=new Map;k.forEach(he=>{const Ae=Tn(he.name)??he.name.toUpperCase();M.set(Ae,M.has(Ae)?null:he)}),!dn&&(pa.push(...p.map(he=>{const Ae=Tn(he.name),tt=Ae?M.get(Ae):void 0;return{id:crypto.randomUUID(),file:he,matchedFloorId:tt?.id??null,error:he.type&&!he.type.startsWith("image/")?"文件不是图片，请移除后选择楼层图":void 0}})),Dt="",cn=!0,N())}e.querySelector("[data-batch-upload-floors]")?.addEventListener("change",l=>{const p=l.currentTarget;gt(p.dataset.batchUploadFloors??"",Array.from(p.files??[]))});const kt=e.querySelector("[data-batch-dropzone]");kt&&i.scope.canEditDeployment&&m.spatial&&(kt.addEventListener("dragover",l=>{l.preventDefault(),Qn||(Qn=!0,kt.style.borderColor="var(--pacom-accent-solid)",kt.style.background="var(--pacom-accent-soft)")}),kt.addEventListener("dragleave",()=>{Qn=!1,kt.style.borderColor="",kt.style.background=""}),kt.addEventListener("drop",l=>{l.preventDefault(),Qn=!1;const p=Array.from(l.dataTransfer?.files??[]);gt(kt.dataset.batchDropzone??"",p)})),e.querySelectorAll("[data-batch-override-floor]").forEach(l=>{l.addEventListener("change",()=>{const p=pa.find(k=>k.id===l.dataset.batchOverrideFloor);p&&(p.matchedFloorId=l.value||null,N())})}),e.querySelector("[data-cancel-batch-upload]")?.addEventListener("click",()=>{pa=[],N()}),e.querySelectorAll("[data-remove-batch-file]").forEach(l=>{l.onclick=()=>{dn||(pa=pa.filter(p=>p.id!==l.dataset.removeBatchFile),N())}}),e.querySelector("[data-confirm-batch-upload]")?.addEventListener("click",async()=>{if(dn||!i.scope.canEditDeployment||!t.upsertFloor)return;const l=ba(Ke);if(!hl(pa,l).ready){Dt="请逐张选择不同的目标楼层，或移除不需要的文件。",N();return}const p=[...pa];dn=!0,Dt="",N();for(const k of p){const M=l.find(he=>he.id===k.matchedFloorId);try{if(!i.scope.allowedFloorIds.includes(M.id))throw new Error("当前账号无法更换该楼层图纸");const he=await Qo(k.file,1800,.84);await t.upsertFloor({id:M.id,buildingId:M.buildingId,kind:M.kind,level:M.level,name:M.name,areaSqm:M.areaSqm,expectedPlanVersion:M.plan?.planVersion??0,planImageUrl:he}),pa=pa.filter(Ae=>Ae.id!==k.id),eo.push(`${k.file.name} → ${M.name}`),sa?.floorId===M.id&&(sa=null)}catch(he){k.error=Qt(he)}}dn=!1,pa.length?Dt="以下文件未导入。成功文件已单独记录，重试只处理剩余文件。":(bt=`已导入 ${eo.length} 张底图：${eo.join("、")}。`,pt()),await Bt(),cn||oi()}),e.querySelectorAll("[data-apply-zone-tpl]").forEach(l=>{l.addEventListener("click",async()=>{const p=zl.find(M=>M.key===l.dataset.applyZoneTpl),k=D.floors.find(M=>M.id===l.dataset.tplFloor);if(!(!p||!k))try{for(const M of p.items)await t.upsertZone?.({floorId:k.id,name:`${k.name} ${M.suffix}`,category:M.category});bt=`已按「${p.label}」模板为 ${k.name} 创建 ${p.items.length} 个功能区。`,await Bt()}catch(M){$t(M),N()}})}),e.querySelector("[data-attach-doc]")?.addEventListener("change",async l=>{const p=l.currentTarget,k=p.dataset.attachDoc,M=p.files?.[0],he=D.floors.find(tt=>tt.id===k);if(!k||!M||!he||!t.attachFloorDoc)return;const Ae=M.size>=1024*1024?`${(M.size/(1024*1024)).toFixed(1)} MB`:`${Math.max(1,Math.round(M.size/1024))} KB`;try{if(!M.size||M.size>4*1024*1024)throw new Error("请选择非空且不超过 4 MB 的工程资料。");Wl(M.name,M.type);const tt=await Rl(M);if(Ft||je!==k)return;await t.attachFloorDoc({floorId:k,name:M.name,category:vc(M.name),boundScope:`${he.name} ｜ 工程资料`,planVersion:he.plan?.planVersion,updatedAt:new Date().toISOString().slice(0,10),size:Ae,fileUrl:tt,mimeType:M.type||void 0}),bt=`已为 ${he.name} 关联文档「${M.name}」。`,await jt(),N()}catch(tt){$t(tt),N()}}),e.querySelectorAll("[data-doc-category]").forEach(l=>{l.addEventListener("change",async()=>{const p=l.dataset.docCategory;if(!(!p||!t.updateFloorDocCategory))try{await t.updateFloorDocCategory(p,l.value),bt=`已更新资料分类为「${l.value}」。`,await jt(),N()}catch(k){$t(k),N()}})}),e.querySelectorAll("[data-del-doc]").forEach(l=>{l.addEventListener("click",()=>{const p=l.dataset.delDoc,k=De.find(M=>M.id===p);!p||!k||(pt(),Gt={title:`移除工程资料「${k.name}」`,body:"移除后将不再在此楼层的工程资料列表中显示，确认移除吗？",confirmLabel:"确认移除",danger:!0,action:{kind:"delete_doc",docId:p}},N())})}),e.querySelectorAll("[data-preview-doc]").forEach(l=>{l.addEventListener("click",async()=>{const p=De.find(M=>M.id===l.dataset.previewDoc);if(!p)return;const k=w;try{const M=await Zl(t,p);if(Ft||k!==w||je!==p.floorId||!De.some(he=>he.id===p.id))return;M.type.startsWith("image/")&&!p.name.toLowerCase().endsWith(".dwg")?Da={title:p.name,imageUrl:M.url}:(Gl(p.name,M.blob),bt="已下载工程附件「"+p.name+"」。")}catch(M){if(Ft||k!==w)return;$t(M)}N()})}),e.querySelector("[data-add-zone]")?.addEventListener("submit",async l=>{l.preventDefault();const p=l.currentTarget.dataset.addZone,k=new FormData(l.currentTarget),M=String(k.get("zoneName")??"").trim(),he=String(k.get("zoneCat")??"office");if(M)try{await t.upsertZone?.({floorId:p,name:M,category:he}),bt=`已添加功能区「${M}」。`,await Bt()}catch(Ae){$t(Ae),N()}}),e.querySelectorAll("[data-zone-list-draw]").forEach(l=>{l.addEventListener("click",()=>{const p=D.floors.find(M=>M.id===je),k=D.zones.find(M=>M.id===l.dataset.zoneListDraw&&M.floorId===je);!p||!k||!ks(p).canWrite(k.id)||(c.open(p,k),N(),e.querySelector("[data-zone-name], [data-zone-reload]")?.focus())})}),e.querySelectorAll("[data-edit-zone]").forEach(l=>{l.addEventListener("click",()=>{ca=l.dataset.editZone??null,N()})}),e.querySelector("[data-cancel-edit-zone]")?.addEventListener("click",()=>{ca=null,N()}),e.querySelector("[data-save-edit-zone]")?.addEventListener("submit",async l=>{l.preventDefault();const p=l.currentTarget,k=new FormData(p),M=String(k.get("zName")??"").trim(),he=String(k.get("zCat")??"office");if(M)try{await t.upsertZone?.({id:p.dataset.saveEditZone,floorId:p.dataset.zoneFloor,name:M,category:he,expectedRevision:D.zones.find(Ae=>Ae.id===p.dataset.saveEditZone)?.revision??0}),ca=null,bt=`已更新功能区「${M}」。`,await Bt()}catch(Ae){$t(Ae),N()}}),e.querySelectorAll("[data-del-zone]").forEach(l=>{l.addEventListener("click",()=>{const p=l.dataset.delZone,k=D.zones.find(M=>M.id===p);k&&di(k)})}),e.querySelectorAll("[data-open-copy-zones]").forEach(l=>{l.addEventListener("click",()=>{const p=l.dataset.openCopyZones??null;pt(),ao=p,_a=new Set,N()})}),e.querySelectorAll("[data-copy-preset]").forEach(l=>{l.addEventListener("click",()=>{const p=l.dataset.copyPreset,k=ba(Ke).filter(M=>M.id!==ao);p==="empty"?_a=new Set(k.filter(M=>M.kind==="above"&&D.zones.filter(he=>he.floorId===M.id).length===0).map(M=>M.id)):p==="above"?_a=new Set(k.filter(M=>M.kind==="above").map(M=>M.id)):_a.clear(),N()})}),e.querySelectorAll("[data-copy-target-floor]").forEach(l=>{l.addEventListener("change",()=>{const p=l.dataset.copyTargetFloor;p&&(l.checked?_a.add(p):_a.delete(p),N())})}),e.querySelector("[data-confirm-copy-zones]")?.addEventListener("click",async l=>{const p=l.currentTarget.dataset.confirmCopyZones,k=Array.from(_a);if(!(!p||k.length===0))try{const M=await t.copyZonesToFloors?.(p,k)??0;pt(),_a.clear(),bt=`已将当前层功能区复用至 ${k.length} 个目标楼层（共新增 ${M} 个功能区）。`,await Bt()}catch(M){$t(M),N()}}),e.querySelectorAll("[data-scrubber-floor]").forEach(l=>{l.addEventListener("click",async()=>{const p=l.dataset.scrubberFloor;p&&(ha(p),await jt(),N(),e.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0}))})}),e.querySelector("[data-compact-search]")?.addEventListener("click",()=>{da=!0,N(),e.querySelector("[data-dep-canvas-search]")?.focus()});const $a=e.querySelector("[data-dep-canvas-search]");$a?.addEventListener("focus",()=>{da||(da=!0,N(),e.querySelector("[data-dep-canvas-search]")?.focus())}),Pa($a,l=>{Ma=l.currentTarget.value,da=!0,N();const p=e.querySelector("[data-dep-canvas-search]");p&&(p.focus(),p.setSelectionRange(Ma.length,Ma.length))}),e.querySelector("[data-toggle-hud-pool]")?.addEventListener("click",()=>{da=!da,N()}),e.querySelector("[data-close-hud-pool]")?.addEventListener("click",()=>{da=!1,N();const l=e.querySelector("[data-compact-search]");(l?.getClientRects().length?l:e.querySelector("[data-toggle-hud-pool]"))?.focus()}),e.querySelectorAll("[data-dev-filter]").forEach(l=>{l.addEventListener("click",()=>{Ua=l.dataset.devFilter??"all",N()})}),e.querySelectorAll("[data-brush]").forEach(l=>{l.addEventListener("click",()=>{Aa=l.dataset.brush??"device",N()})}),e.querySelectorAll("[data-dep-zoom]").forEach(l=>{l.addEventListener("click",()=>{const p=l.dataset.depZoom;p==="in"?S=Math.min(2.6,Number((S+.2).toFixed(2))):p==="out"?S=Math.max(.6,Number((S-.2).toFixed(2))):(S=1,F=0,j=0),Do()})});const Ht=e.querySelector('[data-role="dep-stage"]');if(Ht&&!te){let l=!1,p=0,k=0,M=0,he=0;Ht.addEventListener("pointerdown",tt=>{tt.target?.closest("button, input, select, .pacom-hud-search-wrap, .dep-canvas-mode-pill, .dep-canvas-toast")||(l=!0,p=tt.clientX,k=tt.clientY,M=F,he=j,Ht.classList.add("is-panning"),Ht.setPointerCapture?.(tt.pointerId))}),Ht.addEventListener("pointermove",tt=>{l&&(F=M+(tt.clientX-p),j=he+(tt.clientY-k),Do())});const Ae=()=>{l&&(l=!1,Ht.classList.remove("is-panning"))};Ht.addEventListener("pointerup",Ae),Ht.addEventListener("pointercancel",Ae),Ht.addEventListener("wheel",tt=>{tt.preventDefault();const ht=tt.deltaY<0?.12:-.12;S=Math.max(.6,Math.min(2.6,Number((S+ht).toFixed(2)))),Do()},{passive:!1}),Ht.addEventListener("dblclick",tt=>{tt.target?.closest("button")||(S=1,F=0,j=0,Do())})}e.querySelectorAll("[data-drag-pin]").forEach(l=>{l.addEventListener("pointerdown",p=>{if(p.button!==0||te||Aa!=="device"||!i.scope.canEditDeployment)return;const k=e.querySelector('[data-role="deploy-plan"]');if(!k)return;const M=l.dataset.dragPin,he=l.style.left,Ae=l.style.top,tt=p.clientX,ht=p.clientY;let _t=!1,Rt=.5,Et=.5;const aa=ua=>{const bn=Math.hypot(ua.clientX-tt,ua.clientY-ht);if(!_t&&bn<5)return;_t=!0,l.classList.add("is-dragging");const Dn=k.getBoundingClientRect();Rt=Math.max(.02,Math.min(.98,(ua.clientX-Dn.left)/Dn.width)),Et=Math.max(.02,Math.min(.98,(ua.clientY-Dn.top)/Dn.height)),l.style.left=`${(Rt*100).toFixed(2)}%`,l.style.top=`${(Et*100).toFixed(2)}%`},_n=()=>{Eo=void 0,window.removeEventListener("pointermove",aa),window.removeEventListener("pointerup",$i),window.removeEventListener("pointercancel",Jt),l.classList.remove("is-dragging")},Jt=()=>{_n(),l.style.left=he,l.style.top=Ae};Eo=Jt;const $i=async()=>{if(_n(),Ft||!_t)return;P=!0,window.setTimeout(()=>{P=!1},120);const ua=C.find(bn=>bn.id===M);if(ua){if(ua.planPoint&&Math.abs(ua.planPoint.x-Rt)<.001&&Math.abs(ua.planPoint.y-Et)<.001){l.style.left=he,l.style.top=Ae;return}try{const bn=D.floors.find(Dn=>Dn.id===je)?.plan?.planVersion??1;await t.updateDevicePlanPoint({deviceId:ua.id,floorId:je,planVersion:bn,x:Rt,y:Et,expectedVersion:ua.version}),Nt(`已拖拽微调「${ua.name}」坐标（硬件绑定与物理复核保持不变）。`),await jt(),N()}catch(bn){l.style.left=he,l.style.top=Ae,$t(bn),N()}}};window.addEventListener("pointermove",aa),window.addEventListener("pointerup",$i),window.addEventListener("pointercancel",Jt)})}),Pa(e.querySelector("[data-list-search]"),l=>{Fe=l.currentTarget.value,N();const p=e.querySelector("[data-list-search]");p&&(p.focus(),p.setSelectionRange(Fe.length,Fe.length))}),e.querySelector("[data-list-filter]")?.addEventListener("change",l=>{qe=l.currentTarget.value??"all",N()}),e.querySelector("[data-list-cat-filter]")?.addEventListener("change",l=>{Te=l.currentTarget.value??"all",N()}),e.querySelector("[data-clear-list-filter]")?.addEventListener("click",()=>{Fe="",qe="all",Te="all",N()}),e.querySelectorAll("[data-refresh-dep]").forEach(l=>{l.addEventListener("click",async()=>{await Bt(),e.querySelector("[data-refresh-dep]")?.focus({preventScroll:!0})})}),e.querySelector("[data-create-dev]")?.addEventListener("submit",async l=>{if(l.preventDefault(),!t.createDeploymentDevice)return;const p=new FormData(l.currentTarget),k=String(p.get("devName")??"").trim(),M=String(p.get("devPreset")??"sensor"),he=String(p.get("devZone")??"")||null,Ae=Hs.find(tt=>tt.key===M)??Hs[0];if(!(!k||!je))try{const tt=await t.createDeploymentDevice({projectId:_e,buildingId:Ke,floorId:je,logicalZoneId:he,name:k,category:Ae.category,defaultProxy:Ae.defaultProxy,defaultRelay:Ae.defaultRelay});pt(),ft=tt.id,ut=!0,Vt="binding",H=!1;const ht=!!D.floors.find(_t=>_t.id===je)?.plan;te=b==="device_marking"&&ht,!ht&&b==="device_marking"&&(da=!0),Nt(te?`已新增「${k}」（待入网 ｜ 未标记），请点击平面图落点。`:`已新增「${k}」（待入网 ｜ 未标记，${Ae.hint}）。`),await jt(),ia(C.find(_t=>_t.id===tt.id)),N()}catch(tt){Dt=Qt(tt),N()}}),e.querySelectorAll("[data-pick-dev]").forEach(l=>{l.addEventListener("click",p=>{if(p.stopPropagation(),P)return;ft=l.dataset.pickDev??null,ut=!0,Vt="binding",H=!1;const k=C.find(M=>M.id===ft);ia(k),N()})}),e.querySelectorAll("[data-open-dev-drawer]").forEach(l=>{l.addEventListener("click",p=>{if(p.target?.closest("button"))return;ft=l.dataset.openDevDrawer??null,ut=!0,Vt="binding",H=!1;const k=C.find(M=>M.id===ft);ia(k),N()})}),e.querySelectorAll("[data-open-dev-params]").forEach(l=>{l.addEventListener("click",p=>{p.stopPropagation(),js="more",ft=l.dataset.openDevParams??null,ut=!0,Vt="params",H=!1;const k=C.find(M=>M.id===ft);ia(k),N()})}),e.querySelectorAll("[data-quick-verify-dev]").forEach(l=>{l.addEventListener("click",async p=>{p.stopPropagation();const k=C.find(M=>M.id===l.dataset.quickVerifyDev);if(!(!k||!k.hardwareBinding))try{await t.updateDeviceHardwareBinding({deviceId:k.id,gatewayId:k.hardwareBinding.gatewayId,protocol:k.hardwareBinding.protocol,networkAddress:k.hardwareBinding.networkAddress,portOrChannel:k.hardwareBinding.portOrChannel,modbusUnitId:k.hardwareBinding.modbusUnitId,physicalInstalled:!0,expectedVersion:k.version}),bt=`已完成「${k.name}」现场物理安装一键复核。`,await jt(),ft===k.id&&ia(C.find(M=>M.id===k.id)),N()}catch(M){$t(M),N()}})}),e.querySelectorAll("[data-toggle-edit-dev-meta]").forEach(l=>{l.addEventListener("click",()=>{H=!H,N()})}),e.querySelector("[data-save-dev-meta]")?.addEventListener("submit",async l=>{if(l.preventDefault(),!t.updateDeploymentDevice)return;const p=l.currentTarget,k=p.dataset.saveDevMeta,M=new FormData(p),he=String(M.get("editDevName")??"").trim(),Ae=String(M.get("editDevZone")??"")||null;if(he)try{await t.updateDeploymentDevice(k,{name:he,logicalZoneId:Ae}),H=!1,bt=`已更新设备基础信息「${he}」。`,await jt(),N()}catch(tt){$t(tt),N()}}),e.querySelector("[data-del-dev]")?.addEventListener("click",l=>{const p=l.currentTarget.dataset.delDev,k=C.find(M=>M.id===p);!p||!k||(pt(),Gt={title:`删除设备「${k.name}」`,body:"将同步移除该设备的平面坐标、硬件绑定、关联灯点及分组成员引用，此操作不可撤销。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_device",deviceId:p}},N())}),e.querySelector("[data-open-plan-swap-review]")?.addEventListener("click",l=>{const p=l.currentTarget.dataset.openPlanSwapReview??je;pt(),Co=p,N()}),e.querySelector("[data-clear-plan-alert]")?.addEventListener("click",async l=>{const p=l.currentTarget.dataset.clearPlanAlert;if(!(!p||!t.clearPlanChangeAlert))try{const k=R[p];if(!k||p!==je)return;await t.clearPlanChangeAlert(p,{expectedPlanVersion:k.currentVersion,devices:C.filter(M=>M.floorId===p&&M.planPoint).map(M=>({deviceId:M.id,version:M.version})),lightMarkers:at.filter(M=>M.floorId===p).map(({id:M,x:he,y:Ae})=>({id:M,x:he,y:Ae}))}),await jt(),delete R[p],pt(),Nt("已确认换图后的设备点位无误，请前往「交付验收」重新执行全层自检后方可冻结新版本。"),N()}catch(k){$t(k),N()}}),e.querySelectorAll("[data-drawer-tab]").forEach(l=>{l.addEventListener("click",()=>{Vt=l.dataset.drawerTab??"binding",N()})}),e.querySelector("[data-close-sel]")?.addEventListener("click",vi),e.querySelectorAll("[data-toggle-place]").forEach(l=>{l.addEventListener("click",()=>{b!=="device_marking"?(b="device_marking",te=!0):te=!te,N()})}),e.querySelectorAll("[data-binding-field]").forEach(l=>{const p=()=>{const k=C.find(he=>he.id===ft);if(!k||((!Ct||Ct.deviceId!==k.id)&&ia(k),!Ct))return;const M=l.dataset.bindingField;if(M==="protocol"?Ct.protocol=l.value:M==="gatewayId"?Ct.gatewayId=l.value:M==="networkAddress"?Ct.networkAddress=l.value:M==="portOrChannel"?Ct.portOrChannel=l.value:M==="modbusUnitId"&&(Ct.modbusUnitId=l.value),M==="protocol"){const he=e.querySelector("[data-modbus-unit]");he&&(he.hidden=!l.value.startsWith("modbus_"))}oa.set(k.id,{draft:{...Ct},version:oa.get(k.id)?.version??k.version})};l.addEventListener("input",p),l.addEventListener("change",p)}),e.querySelector("[data-toggle-phys]")?.addEventListener("click",()=>{const l=C.find(p=>p.id===ft);l&&((!Ct||Ct.deviceId!==l.id)&&ia(l),Ct&&(Ct.physicalInstalled=!Ct.physicalInstalled,oa.set(l.id,{draft:{...Ct},version:oa.get(l.id)?.version??l.version})),N())}),e.querySelectorAll("[data-ping-dev]").forEach(l=>{l.addEventListener("click",p=>{p.stopPropagation();const k=C.find(M=>M.id===l.dataset.pingDev);k&&Mn("identify",k.id,[k.id],k.floorId)})}),e.querySelector("[data-add-light-marker]")?.addEventListener("click",async l=>{if(!t.addLightMarker)return;const p=l.currentTarget.dataset.addLightMarker,k=at.filter(M=>M.deviceId===p).length+1;try{await t.addLightMarker({deviceId:p,floorId:je,channel:`回路 ${k}`,label:`照明点位 ${k}`,x:Math.min(.86,.35+k*.1),y:.42}),Aa="light_marker",Nt(`已新增「回路 ${k}」可视化灯点。`),await jt(),N()}catch(M){$t(M),N()}}),e.querySelectorAll("[data-del-light-marker]").forEach(l=>{l.addEventListener("click",async()=>{if(!t.deleteLightMarker)return;const p=l.dataset.delLightMarker;if(p)try{await t.deleteLightMarker(p),await jt(),N()}catch(k){$t(k),N()}})}),e.querySelectorAll("[data-toggle-mesh-role]").forEach(l=>{l.addEventListener("click",async()=>{if(!t.updateMeshRole)return;const p=l.dataset.meshDev,k=l.dataset.toggleMeshRole,M=K[p]??{proxy:!1,relay:!1,meshUuid:Tl(je)};try{await t.updateMeshRole(p,je,{[k]:!M[k]}),sa?.floorId===je&&(sa=null),Nt(`已更新节点 ${k.toUpperCase()} 状态，请前往「设备网络」重新同步边缘。`),await jt(),N()}catch(he){$t(he),N()}})}),e.querySelector('[data-role="deploy-plan"]')?.addEventListener("click",async l=>{if(P)return;const p=C.find(Ae=>Ae.id===ft),k=l.currentTarget.getBoundingClientRect(),M=Math.max(.02,Math.min(.98,(l.clientX-k.left)/k.width)),he=Math.max(.02,Math.min(.98,(l.clientY-k.top)/k.height));if(te&&p){try{const Ae=D.floors.find(tt=>tt.id===je)?.plan?.planVersion??1;await t.updateDevicePlanPoint({deviceId:p.id,floorId:je,planVersion:Ae,x:M,y:he,expectedVersion:p.version}),te=!1,Nt(`已更新「${p.name}」图上坐标（硬件绑定与物理复核保持不变）。`),await jt(),N()}catch(Ae){$t(Ae),N()}return}if(Aa==="light_marker"&&p?.category==="lighting"&&i.scope.canEditDeployment&&t.addLightMarker){const Ae=at.filter(tt=>tt.deviceId===p.id).length+1;try{await t.addLightMarker({deviceId:p.id,floorId:je,channel:`回路 ${Ae}`,label:`灯点 ${Ae}`,x:Number(M.toFixed(4)),y:Number(he.toFixed(4))}),Nt(`已为「${p.name}」布置「回路 ${Ae}」可视化灯点。`),await jt(),N()}catch(tt){$t(tt),N()}}}),e.querySelector("[data-discard-binding]")?.addEventListener("click",async()=>{const l=ft;l&&(oa.delete(l),await jt(),ia(C.find(p=>p.id===l)),N(),e.querySelector('[data-binding-field="networkAddress"]')?.focus())}),e.querySelector('[data-role="binding-form"]')?.addEventListener("submit",async l=>{l.preventDefault();const p=C.find(tt=>tt.id===ft);if(!p)return;const k=new FormData(l.currentTarget),M=String(k.get("gatewayId")??"").trim(),he=String(k.get("networkAddress")??"").trim(),Ae=String(k.get("portOrChannel")??"").trim();if(p.category!=="gateway"&&!M){Kt="请先为本层登记并选择所属上游网关，再保存硬件绑定。",N();return}if(!he){Kt="请填写设备网络地址或通信主题后再保存硬件绑定。",N();return}try{await t.updateDeviceHardwareBinding({deviceId:p.id,gatewayId:p.category==="gateway"?p.id:M,protocol:String(k.get("protocol")),networkAddress:he,portOrChannel:Ae,modbusUnitId:String(k.get("protocol")).startsWith("modbus_")&&k.get("modbusUnitId")?Number(k.get("modbusUnitId")):void 0,physicalInstalled:Ct?.deviceId===p.id?Ct.physicalInstalled:p.physicalInstalled,expectedVersion:oa.get(p.id)?.version??p.version}),oa.delete(p.id),Kt="",sa?.floorId===je&&(sa=null),Nt(`已保存「${p.name}」硬件绑定与物理复核状态。`),await jt(),ft===p.id&&ia(C.find(tt=>tt.id===p.id)),N()}catch(tt){$t(tt),N()}}),e.querySelector("[data-retry-device-params]")?.addEventListener("click",async()=>{await jt(),N()});const za=e.querySelector("[data-save-dev-params]");if(za){const l=za.dataset.saveDevParams,p=C.find(he=>he.id===l),k=G.get(l),M=za.querySelector("[type=submit]");if(p&&k?.state==="loaded"&&i.scope.canEditDeployment&&t.saveDeviceParams){const he=t.saveDeviceParams.bind(t);za.addEventListener("input",()=>{M.disabled=ce.has(l)||!Zi(za,p,k.values)}),za.addEventListener("submit",async Ae=>{Ae.preventDefault();const tt=Zi(za,p,k.values);if(!(!tt||ce.has(l)||!i.scope.canEditDeployment||je!==p.floorId||G.get(l)!==k)){M.disabled=!0,ce.add(l);try{if(await he(l,p.floorId,tt,k.signature),Ft||je!==p.floorId)return;sa?.floorId===p.floorId&&(sa=null),Nt("已保存设备自治参数，请重新同步边缘配置并执行全层自检。"),await jt()}catch(ht){!Ft&&je===p.floorId&&(G.set(l,{state:"error",message:"参数未确认保存，请重新读取。"+Qt(ht)}),$t(ht))}finally{ce.delete(l),!Ft&&je===p.floorId&&N()}}})}}e.querySelector("[data-ftt-test]")?.addEventListener("click",()=>{const l=C.find(p=>p.id===ft);l&&ii(l)}),e.querySelectorAll("[data-ftt-dev]").forEach(l=>{l.addEventListener("click",p=>{p.stopPropagation();const k=C.find(M=>M.id===l.dataset.fttDev);k&&ii(k)})}),e.querySelectorAll("[data-batch-ftt]").forEach(l=>{l.addEventListener("click",()=>void li(je))}),e.querySelectorAll("[data-floor-ftt]").forEach(l=>{l.addEventListener("click",()=>{const p=l.dataset.floorFtt;p&&li(p)})}),e.querySelector("[data-dismiss-ftt]")?.addEventListener("click",()=>{sa=null,N()}),e.querySelectorAll("[data-export-inv]").forEach(l=>{l.addEventListener("click",()=>lr())}),e.querySelector("[data-group-select-ls]")?.addEventListener("click",()=>{if(!Ot)return;const l=C.filter(k=>on(k)&&(k.category==="lighting"||k.category==="sensor")).map(k=>k.id),p=new Set([...Ot.draftMemberIds,...l]);Ot.draftMemberIds=Array.from(p),Dt="",N()}),e.querySelector("[data-save-group]")?.addEventListener("submit",async l=>{if(l.preventDefault(),!t.upsertDeviceGroup)return;const p=l.currentTarget,k=p.dataset.saveGroup||void 0,M=new FormData(p),he=String(M.get("gName")??"").trim(),Ae=M.get("gTrack")??"mesh_auto",tt=String(M.get("gType")??"灯光联动组"),ht=Array.from(new Set(M.getAll("gMemberIds").map(Rt=>String(Rt)).filter(Boolean)));if(!he)return;const _t=ht.map(Rt=>C.find(Et=>Et.id===Rt)).filter(Rt=>!!(Rt&&Rt.category!=="gateway"));if(Ae==="mesh_auto"&&tt.includes("灯")&&!_t.some(Rt=>Rt.category==="lighting")){Dt="端侧灯光联动组至少需勾选 1 台照明执行设备（驱动器 / 开关面板），不可创建仅含网关或传感器的空壳组；可点击上方「一键勾选本层照明与传感」。",N();return}if(_t.length===0){Dt="请至少选择 1 台受控末端或传感器设备，不可创建空壳分组。",N();return}try{await t.upsertDeviceGroup({id:k,track:Ae,groupType:tt,name:he,floorId:je,includesAdapter:Ae==="mesh_auto",deviceIds:ht}),pt(),Nt(`${k?"已更新":"已新建"}${Ae==="mesh_auto"?"端侧蓝牙 Mesh 自治组":"云端业务分组"}「${he}」（${ht.length} 台成员）。`),await jt(),N()}catch(Rt){Dt=Qt(Rt),N()}}),e.querySelectorAll("[data-del-group]").forEach(l=>{l.addEventListener("click",()=>{const p=l.dataset.delGroup,k=ae.find(M=>M.id===p);!p||!k||(pt(),Gt={title:`删除设备分组「${k.name}」`,body:"删除分组不会移除成员设备，但会解除该群组的批量联动配置。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_group",groupId:p}},N())})}),e.querySelectorAll("[data-test-group]").forEach(l=>{l.addEventListener("click",()=>{const p=ae.find(M=>M.id===l.dataset.testGroup);if(!p)return;const k=C.filter(M=>p.deviceIds.includes(M.id)&&M.category!=="gateway");k.length&&Mn("group_test",p.id,k.map(M=>M.id),je)})}),e.querySelector("[data-run-mesh-check]")?.addEventListener("click",()=>ir()),e.querySelector("[data-clear-mesh-findings]")?.addEventListener("click",()=>{Ee=[],N()}),e.querySelector("[data-sync-edge]")?.addEventListener("click",async()=>{if(!t.syncEdgeGateway||!je){$t("当前未选中可同步的楼层或后端同步接口未就绪。"),N();return}const l=je;if(!i.scope.canEditDeployment||!Ka(D,i.scope,l)||Y.has(l))return;const p=ne[l]??$e;Y.add(l),N();try{const k=await t.syncEdgeGateway(l);if(Ft)return;ne[l]=k;const M=p.dirty||k.version!==p.version;M&&(delete U[l],sa?.floorId===l&&(sa=null)),je===l&&($e=k,b==="device_network"&&Nt(M?`已同步边缘基线 v${k.version}，请重新执行全层自检。`:`本层已是最新边缘基线 v${k.version}。`))}catch(k){!Ft&&je===l&&$t(k,{label:"前往设备标记绑定网关 →",nav:"device_marking"})}finally{Y.delete(l),!Ft&&je===l&&N()}}),e.querySelectorAll("[data-topo-mode]").forEach(l=>{l.addEventListener("click",()=>{ze=l.dataset.topoMode??"mesh",N()})}),e.querySelectorAll("[data-inventory-view]").forEach(l=>{l.onclick=()=>{A=l.dataset.inventoryView==="topology"?"topology":"list",N(),e.querySelector(`[data-inventory-view="${A}"]`)?.focus()}});const Es=e.querySelector("[data-group-search]");Pa(Es,l=>{T=l.currentTarget.value,N(),e.querySelector("[data-group-search]")?.focus()}),e.querySelectorAll("[data-select-group]").forEach(l=>{l.onclick=()=>{ge=l.dataset.selectGroup??null,N(),e.querySelector(`[data-select-group="${CSS.escape(ge??"")}"]`)?.focus()}}),e.querySelectorAll("[data-view-binding]").forEach(l=>{l.onclick=()=>{js="binding",ft=l.dataset.viewBinding??null,ut=!0,Vt="binding",ia(C.find(p=>p.id===ft)),N()}});async function hi(l,p){const k=[...W.values()].flat().find(Ae=>Ae.id===l);if(!k||!i.scope.allowedFloorIds.includes(k.floorId))return;const M=y,he=b;b=p,ha(k.floorId),await jt(),!(je!==k.floorId||!C.some(Ae=>Ae.id===l))&&(ft=l,ut=!0,Vt="binding",Pt={nav:he,label:zn[he].title,scope:M,deviceId:l},ia(k),N(),e.querySelector('[data-drawer-tab="binding"]')?.focus({preventScroll:!0}))}e.querySelectorAll("[data-open-scoped-device]").forEach(l=>{l.onclick=()=>{hi(l.dataset.openScopedDevice,"device_list")}}),e.querySelectorAll("[data-topo-jump]").forEach(l=>{l.addEventListener("click",()=>{if(y.level!=="floor"){hi(l.dataset.topoJump,"device_marking");return}ft=l.dataset.topoJump??null,ut=!0,Vt="binding",H=!1,Pt={nav:b,label:zn[b].title},b="device_marking";const p=C.find(k=>k.id===ft);ia(p),N()})}),e.querySelector("[data-retry-connections]")?.addEventListener("click",async l=>{l.currentTarget.disabled=!0,await mn(),N(),(e.querySelector("[data-retry-connections]")??e.querySelector("[data-conn-status-filter]"))?.focus()}),e.querySelector("[data-inspect-connection]")?.addEventListener("click",l=>{dt=l.currentTarget.dataset.inspectConnection??null,Re="attention",Ye="",N(),dt&&e.querySelector(`[data-select-topo-conn="${CSS.escape(dt)}"],[data-expand-conn="${CSS.escape(dt)}"]`)?.focus()}),e.querySelector("[data-toggle-conn-more]")?.addEventListener("click",l=>{l.stopPropagation(),ta=!ta,vt=null,N()}),e.querySelectorAll("[data-toggle-conn-row-menu]").forEach(l=>{l.addEventListener("click",p=>{p.stopPropagation();const k=l.dataset.toggleConnRowMenu??null;vt=vt===k?null:k,ta=!1,N()})}),e.querySelectorAll("[data-select-topo-conn]").forEach(l=>{l.addEventListener("click",()=>{dt=l.dataset.selectTopoConn??null,N()})}),e.querySelectorAll("[data-conn-jump-dev]").forEach(l=>{l.addEventListener("click",async()=>{const p=l.dataset.connJumpDev??null,k=l.dataset.connJumpFloor??"",M=y;k&&ha(k),ft=p,ut=!0,Vt="binding",Pt={nav:"connections",label:"系统接入",scope:M},b="device_list",await jt(),ia(C.find(he=>he.id===p)),N()})}),e.querySelector("[data-req-restart-edge]")?.addEventListener("click",()=>{ta=!1,pt(),Gt={title:"确认重启边缘服务",body:"重启将导致当前项目边缘网关通信短暂中断约 5 秒，正在进行的实时采集将自动重连。确认执行重启吗？",confirmLabel:"确认重启",danger:!0,action:{kind:"restart_edge",projectId:_e}},N()}),e.querySelectorAll("[data-conn-view]").forEach(l=>{l.addEventListener("click",()=>{et=l.dataset.connView??"list",N()})}),Pa(e.querySelector("[data-conn-search]"),l=>{Ye=l.currentTarget.value,N();const p=e.querySelector("[data-conn-search]");p&&(p.focus(),p.setSelectionRange(Ye.length,Ye.length))}),e.querySelector("[data-conn-status-filter]")?.addEventListener("change",l=>{Re=l.currentTarget.value??"all",N()}),e.querySelector("[data-conn-project]")?.addEventListener("change",l=>{const p=l.currentTarget.value,k=e.querySelector("[data-save-conn]"),M=new FormData(k);Cn={projectId:p,buildingId:"",floorId:"",name:String(M.get("cName")??""),protocol:String(M.get("cProto")??"bacnet_ip"),endpoint:String(M.get("cEndpoint")??"")},N(),e.querySelector("[data-conn-project]")?.focus()}),e.querySelector("[data-conn-bld-select]")?.addEventListener("change",l=>{const p=l.currentTarget.value,k=e.querySelector('[data-save-conn] select[name="cFloor"]');if(!k)return;if(!p){k.disabled=!0,k.innerHTML='<option value="">全项目不限楼层</option>';return}k.disabled=!1;const M=ba(p);k.innerHTML=`<option value="">整栋 / 不限楼层</option>${M.map(he=>`<option value="${n(he.id)}">${n(he.name)}</option>`).join("")}`}),e.querySelector("[data-save-conn]")?.addEventListener("submit",async l=>{if(l.preventDefault(),!t.upsertConnection)return;const p=l.currentTarget,k=p.dataset.saveConn||void 0,M=new FormData(p),he=String(M.get("cName")??"").trim(),Ae=String(M.get("cProto")??"bacnet_ip"),tt=String(M.get("cEndpoint")??"").trim(),ht=String(M.get("cBuilding")??"").trim(),_t=String(M.get("cFloor")??"").trim(),Rt=we.find(Et=>Et.id===k)?.projectId??String(M.get("cProject")??Cn?.projectId??"");if(Cn={projectId:Rt,name:he,buildingId:ht,floorId:_t,protocol:Ae,endpoint:tt},!he||!tt||!D.projects.some(Et=>Et.id===Rt)||ht&&!D.buildings.some(Et=>Et.id===ht&&Et.projectId===Rt)||_t&&!D.floors.some(Et=>Et.id===_t&&Et.buildingId===ht)){Dt="请选择有效的项目和服务范围。",N();return}try{const Et=await t.upsertConnection({id:k,projectId:Rt,buildingId:ht,floorId:_t,name:he,protocol:Ae,endpoint:tt});pt(),Kt="";const aa=Nn([Et],y,i.scope).length>0;if(bt=`已保存通道「${he}」。${Jo[Et.status]?.label??""}`,aa)Ye="",Re="all",dt=Et.id;else{const _n=[D.projects.find(Jt=>Jt.id===Et.projectId)?.name,D.buildings.find(Jt=>Jt.id===Et.buildingId)?.name,D.floors.find(Jt=>Jt.id===Et.floorId)?.name].filter(Boolean).join(" / ");bt+=` · 归属 ${_n}，超出当前查看范围。`}await mn(),N(),aa&&e.querySelector(`[data-expand-conn="${CSS.escape(Et.id)}"],[data-select-topo-conn="${CSS.escape(Et.id)}"]`)?.focus()}catch(Et){Dt=Qt(Et),N(),e.querySelector('[data-save-conn] input[name="cEndpoint"]')?.focus()}}),e.querySelectorAll("[data-del-conn]").forEach(l=>{l.addEventListener("click",()=>{const p=l.dataset.delConn,k=we.find(M=>M.id===p);!p||!k||(pt(),vt=null,Gt={title:`删除接入通道「${k.name}」`,body:`删除后将停止对端点 ${k.endpoint} 的数据采集与控制下发，此操作不可撤销。确认删除吗？`,confirmLabel:"确认删除",danger:!0,action:{kind:"delete_connection",connectionId:p}},N())})}),e.querySelectorAll("[data-expand-conn]").forEach(l=>{l.addEventListener("click",()=>{const p=l.dataset.expandConn??null;dt=dt===p?null:p,N()})}),e.querySelectorAll("[data-ping-conn]").forEach(l=>{l.addEventListener("click",()=>{const p=we.find(k=>k.id===l.dataset.pingConn);p&&Mn("connection_probe",p.id,[],p.floorId||void 0)})}),e.querySelectorAll("[data-copy-endpoint]").forEach(l=>{l.addEventListener("click",async()=>{const p=l.dataset.endpointVal??"",k=l.dataset.copyEndpoint??null;vt=null;try{await navigator.clipboard.writeText(p),ja=k,bt=`已复制接入端点：${p}`,N(),window.setTimeout(()=>{ja=null,N()},1600)}catch{}})}),e.querySelectorAll("[data-acc-filter]").forEach(l=>{l.addEventListener("click",()=>{ai=l.dataset.accFilter??"all",N()})}),e.querySelectorAll("[data-toggle-defer-floor]").forEach(l=>{l.addEventListener("click",async()=>{const p=l.dataset.toggleDeferFloor,k=l.dataset.deferNext==="1";if(!(!p||!t.toggleFloorDeferred||!i.scope.canEditDeployment||!Ka(D,i.scope,p)||Xe.has(p))){Xe.add(p);try{const M=await t.toggleFloorDeferred(p,k);if(Ft)return;if(M.includes(p)!==k)throw new Error("本期范围未确认，请重新读取。");if(k?z.add(p):z.delete(p),delete Le[p],await Ea(),Ft)return;const he=D.floors.find(Ae=>Ae.id===p)?.name??p;bt=k?`已将「${he}」标为本期不纳入（预留），不再计入缺项与同步分母。`:`已将「${he}」恢复纳入本期交付范围。`,N()}catch(M){$t(M),N()}finally{Xe.delete(p)}}})});async function Ls(l){const p={batch:l,meta:null};qt=p,N();try{if(!Ka(D,i.scope,l.floorId))throw new Error("完整交付证据需要整层查看权限。");if(!t.getDeliverySnapshotMeta)throw new Error("交付证据接口尚未接入");const k=await t.getDeliverySnapshotMeta(l.id);if(k&&(k.batchId!==l.id||k.floorId!==l.floorId))throw new Error("返回的证据与当前批次或楼层不匹配");p.meta=k??{batchId:l.id,floorId:l.floorId,floorName:D.floors.find(M=>M.id===l.floorId)?.name??l.floorId,snapshotSource:"legacy_missing",planVersion:0,edgeSyncVersion:0,configSignature:"",fttPassedAt:null,devices:[]}}catch(k){p.error="交付证据读取失败。"+Qt(k)}!Ft&&qt===p&&N()}e.querySelectorAll("[data-open-snapshot]").forEach(l=>{l.onclick=()=>{const p=Ve.find(k=>k.id===l.dataset.openSnapshot&&i.scope.allowedFloorIds.includes(k.floorId));p&&(pt(),Ls(p))}}),e.querySelector("[data-retry-snapshot]")?.addEventListener("click",()=>{qt&&Ls(qt.batch)}),e.querySelector("[data-sign-off-delivery]")?.addEventListener("submit",async l=>{if(l.preventDefault(),!t.signOffDeliveryBatch||!i.scope.canReceiveDelivery)return;const p=l.currentTarget,k=p.dataset.signOffDelivery,M=new FormData(p),he=String(M.get("signRecipient")??"").trim(),Ae=String(M.get("signNote")??"").trim();if(!he){Dt="请填写接收方签收人姓名与部门后再确认签收。",N();return}if(qn.has(k))return;const tt=qt;qn.add(k);try{const ht=qt?.meta;if(!ht||ht.batchId!==k||!ht.configSignature||!qt||!an(ya(),qt.batch,ht).canSignOff)throw new Error("签收证据或授权已变化，请重新核对当前基线");const _t=await t.signOffDeliveryBatch(k,he,Ae,ht.configSignature);if(_t.id!==k||_t.floorId!==ht.floorId||_t.versionTag!==tt?.batch.versionTag||_t.status!=="delivered")throw new Error("尚未收到当前批次的签收确认。");if(await Ea(),Ft||qt!==tt)return;Dt="",Nt(`交付基线 ${_t.versionTag} 已由「${he}」正式签收交付（状态：已交付）。`),await Ls(_t)}catch(ht){!Ft&&qt===tt&&(Dt=Qt(ht),N())}finally{qn.delete(k)}}),e.querySelector("[data-open-reject-form]")?.addEventListener("click",()=>{An=!An,Dt="",N(),An&&e.querySelector("[data-reject-reason-input]")?.focus()}),e.querySelector("[data-cancel-reject-form]")?.addEventListener("click",()=>{An=!1,so="",Dt="",N()}),e.querySelector("[data-reject-reason-input]")?.addEventListener("input",l=>{so=l.currentTarget.value}),e.querySelector("[data-confirm-reject-delivery]")?.addEventListener("submit",async l=>{if(l.preventDefault(),!t.rejectDeliveryBatch||!i.scope.canReceiveDelivery)return;const p=l.currentTarget,k=p.dataset.confirmRejectDelivery,M=String(new FormData(p).get("rejectReason")??"").trim();if(so=M,!M){Dt="请填写具体退回整改原因后再确认退回。",N(),e.querySelector("[data-reject-reason-input]")?.focus();return}if(qn.has(k))return;const he=qt;qn.add(k);try{if(!qt?.meta||!an(ya(),qt.batch,qt.meta).canSignOff||qt.batch.id!==k||qt.batch.status!=="frozen")throw new Error("交付批次状态已变化，请重新打开快照后再退回");if(p.inert)return;p.inert=!0;const Ae=qt.batch,tt=qt.meta?.configSignature;if(!tt)throw new Error("缺少冻结版本，请刷新交付记录。");const ht=await t.rejectDeliveryBatch(k,M,tt);if(ht.id!==Ae.id||ht.floorId!==Ae.floorId||ht.projectId!==Ae.projectId||ht.versionTag!==Ae.versionTag||ht.status!=="draft")throw new Error("未收到当前批次的退回状态。");if(await Ea(),Ft||qt!==he)return;pt(),Nt(`基线 ${ht.versionTag} 已退回整改（原因：${M}）。`),N()}catch(Ae){!Ft&&qt===he&&(Dt=Qt(Ae),N())}finally{qn.delete(k)}}),e.querySelector("[data-export-snapshot]")?.addEventListener("click",()=>{qt?.meta&&cr(qt.batch,qt.meta)}),e.querySelectorAll("[data-progress-view]").forEach(l=>l.onclick=()=>{Xn=l.dataset.progressView==="history"?"history":"checks",N(),e.querySelector(`[data-progress-view="${Xn}"]`)?.focus({preventScroll:!0})}),e.querySelectorAll("[data-matrix-nav]").forEach(l=>{l.addEventListener("click",async()=>{const p=l.dataset.matrixFloor,k=l.dataset.matrixNav??"device_marking",M=l.dataset.matrixOffline==="1",he=y;pt(),b=k,p&&ha(p),Pt={nav:"acceptance",label:"配置进度",scope:he,deviceId:l.dataset.matrixDevice,floorId:p},ft=l.dataset.matrixDevice||null,ut=!!ft,ft&&(Vt="binding"),k==="project_config"&&(d=p?"floor":"overview"),k==="device_list"&&M&&(qe="offline"),await jt(),N()})});const gn=e.querySelector("[data-confirm-freeze]");gn?.querySelector("[name=freezeNote]")?.addEventListener("input",l=>{bs=l.currentTarget.value});async function yi(l){const p=gn?.dataset.confirmFreeze;if(!gn||!p||!i.scope.canEditDeployment||!Ka(D,i.scope,p)||Lo.has(p))return;const k=gs,M=()=>!Ft&&k===gs&&pn&&p===oo,he=String(new FormData(gn).get("freezeNote")??"").trim();Lo.add(p),gn.querySelectorAll("[type=submit],[data-submit-stage-snapshot]").forEach(Ae=>{Ae.disabled=!0});try{let Ae;if(l){if(!t.saveDeliveryStageSnapshot)throw new Error("阶段留档服务不可用。");Ae=await t.saveDeliveryStageSnapshot(p,he||"阶段性施工留档")}else{const tt=Le[p];if(!tt||!Zn(ya(),p).readyForFormalFreeze)throw new Error("当前楼层的版本或验收条件已变化，请重新核对。");Ae=await t.freezeDeliveryBatch(p,he||"全层自检通过，正式交付冻结",tt)}if(Ft)return;M()&&(pt(),Nt(l?`已保存阶段留档 ${Ae.versionTag}（已核验 ${Ae.verifiedCount}/${Ae.deviceCount} 台，状态：阶段留档）。`:`已生成正式交付冻结基线 ${Ae.versionTag}（核验 ${Ae.verifiedCount}/${Ae.deviceCount}），可在下方记录中执行「去签收」。`)),b==="acceptance"&&!pn&&await Ea()}catch(Ae){M()&&(Dt=Qt(Ae))}finally{Lo.delete(p),!Ft&&(!pn||oo===p)&&N()}}gn?.querySelector("[data-submit-stage-snapshot]")?.addEventListener("click",()=>{yi(!0)}),gn?.addEventListener("submit",l=>{l.preventDefault(),yi(!1)})}return se?await Fo(se):await Bt(),document.addEventListener("keydown",Ss),document.addEventListener("click",_o),Pe&&(Kt="该楼层不存在或当前账户无法访问。请从项目配置选择可访问的楼宇。",N()),()=>{Ft=!0,pe?.(),pe=void 0,re?.(),w+=1,Mo+=1,$s+=1,document.removeEventListener("keydown",Ss),document.removeEventListener("click",_o),Lt=_s(),En?.abort(),Eo?.(),zo?.(),g.destroy()}}const Ji="pacom.web.home.list-width",Qi=400,Pn=320,ed=12;function td(){let e=Qi;try{const a=Yt.persistent.getItem(Ji),o=Number(a);Number.isFinite(o)&&o>=Pn&&(e=o)}catch{}let t;return{disconnect(){t?.disconnect()},bind(a){t?.disconnect();const o=a.querySelector(".pacom-home-split"),s=o?.querySelector('[role="separator"]');if(!o||!s)return;let r,i=Qi,m=e;const g=f=>{m=Math.max(Pn,Math.min(i,Math.round(f))),o.style.setProperty("--home-list-width",m+"px"),s.setAttribute("aria-valuenow",String(m)),s.setAttribute("aria-valuetext",m+" 像素")},v=()=>{const f=o.clientWidth;i=Math.max(Pn,Math.floor(Math.min(f*.7,f-Pn-ed))),s.setAttribute("aria-valuemin",String(Pn)),s.setAttribute("aria-valuemax",String(i)),g(r?m:e)};function c(){e=m;try{Yt.persistent.setItem(Ji,String(e))}catch{}}v(),t=new ResizeObserver(v),t.observe(o),s.addEventListener("pointerdown",f=>{f.button!==0||!f.isPrimary||(r={id:f.pointerId,initial:m,offset:f.clientX-o.getBoundingClientRect().left-m},s.setPointerCapture(f.pointerId),s.classList.add("is-dragging"))}),s.addEventListener("pointermove",f=>{f.pointerId===r?.id&&g(f.clientX-o.getBoundingClientRect().left-r.offset)}),s.addEventListener("pointerup",f=>{f.pointerId===r?.id&&(g(f.clientX-o.getBoundingClientRect().left-r.offset),m!==r.initial&&c(),r=void 0,s.classList.remove("is-dragging"))}),s.addEventListener("lostpointercapture",()=>{r=void 0,s.classList.remove("is-dragging"),g(e)}),s.addEventListener("keydown",f=>{if(f.altKey||f.ctrlKey||f.metaKey)return;const $=f.shiftKey?32:16,h={ArrowLeft:m-$,ArrowRight:m+$,Home:Pn,End:i};if(!Object.hasOwn(h,f.key))return;f.preventDefault();const E=m;g(h[f.key]),m!==E&&c()})}}}function ad(e){const t=e.match(/\b((?:FCU|VAV|AHU|PAU|GW|AP|SW|DM)-\d+)\b/i);if(t?.[1])return t[1].toUpperCase();const a=e.replace(/^[A-Z]?\d+F\s*|[A-Z]?RF\s*|[A-Z]?B\d+\s*/i,"").trim()||e.trim();return a.length>8?`${a.slice(0,7)}…`:a}function as(e,t){const a=e.telemetry[t];return!a||a.stale||e.connectivity!=="online"||a.value===null||typeof a.value=="number"&&!Number.isFinite(a.value)?null:a.value}function wa(e,t){if(t==="device.restore_auto")return e.category==="lighting"||e.category==="hvac";const[a,o]=t.split(".");return e.category===a&&!!(o&&e.telemetry[o]?.writable)}function el(e){const t=ad(e.name);if(e.connectivity==="offline")return`${t} 离线`;const a=e.category==="lighting"?"dimming":e.category==="hvac"?"setpoint":"temp",o=as(e,a);return o!==null?`${t} ${o}${e.telemetry[a]?.unit??(a==="dimming"?"%":"°C")}`:t}const tl={gateway:"网关",lighting:"照明",hvac:"暖通空调",sensor:"环境传感",meter:"计量表"},nd={queued:{text:"已排队",badge:"pacom-badge--neutral"},dispatched:{text:"已下发网关",badge:"pacom-badge--accent"},verified_success:{text:"回读已确认",badge:"pacom-badge--online"},timeout:{text:"回读超时",badge:"pacom-badge--critical"},rejected:{text:"设备拒绝",badge:"pacom-badge--warning"},failed:{text:"执行失败",badge:"pacom-badge--critical"}},od=Ce("chevron-down",12);function Ie(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function al(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面"))return 999;const a=t.match(/(-?\d+)/);if(!a)return 0;const o=Number(a[1]);return t.startsWith("B")?-Math.abs(o):o}async function sd(e,t,a){const o=Na(await t.getSpatialTree(),a.scope),s=a.scope.canControlDevices,r=a.scope.canManageAlarms,i=a.scope.allowedZoneIds?.length?a.scope.allowedZoneIds:null,m=H=>a.scope.allowedFloorIds.includes(H),g=o.floors.filter(H=>m(H.id)),v=i||o.projects.length<=1&&o.buildings.length<=1&&g.length<=1?"floors-only":o.projects.length>1?"multi-project":o.buildings.length>1?"single-project-multi-building":"single-building",c=v!=="floors-only",f=v==="floors-only"&&g.length<=1;let $=sn(),h="devices";const E=td(),x=Kn();let b=!1,d="",y="all",V="all";const ee=new URLSearchParams(window.location.hash.split("?")[1]??""),de=g.find(H=>H.id===ee.get("floor")),fe=o.buildings.find(H=>H.id===(de?.buildingId??ee.get("building"))),pe=o.projects.find(H=>H.id===ee.get("project"));pe&&($={level:"project",projectId:pe.id}),fe&&($={level:"building",projectId:fe.projectId,buildingId:fe.id}),de&&fe&&($={level:"floor",projectId:fe.projectId,buildingId:fe.id,floorId:de.id});const re=ee.get("device"),B=ee.get("zone");let le=re,oe=!!re,be,se=re||de&&!B?"canvas":"list",Ue="control",Ze="",Z=!1,D="today",ue="devices";const q=t.mode==="demo",C=new Set,W=new Set;let J=[],ve=[],We=[],at=[],K=null,me=null,$e=null,ne=null,G=[],Y=0,ce="",Xe=!1,ae="",De="",we=!1,Qe=0;const Ve=new Map,Be=new Map;let Le=[],R=[];function U(H){const te=w(H,J,Le,R);ve=te.alarms,We=te.orders}const z={devices:new Set,alarms:new Set,orders:new Set};function ke(H,te){const S=z[H].size;if(!S)return String(te);const F=It($).length;return S>=F?"暂无数据":`${te}（已读 ${F-S}/${F} 层）`}function w(H,te,S,F){return Ks(H,a.scope,te,S,F)}let P=1,Se=0,Oe=0,O=!1,xe=null,u=!1;function _(H,te){const S=fa(H);return S.status==="forbidden"?`当前账号无权查看${te}（403）`:`${te}加载失败：${S.detail}`}function X(H,te){if(te<=1)return{left:50,top:48};if(te===2)return H===0?{left:56,top:44}:{left:34,top:60};const S=Math.min(3,Math.ceil(Math.sqrt(te))),F=Math.ceil(te/S),j=H%S,A=Math.floor(H/S),T=S===1?50:20+60/(S-1)*j,ge=F===1?48:24+52/(F-1)*A;return{left:Math.round(T),top:Math.round(ge)}}function ie(){return o.zones.filter(H=>!($.level==="floor"&&H.floorId!==$.floorId||i&&!i.includes(H.id)))}function nt(H){return[...o.floors.filter(S=>S.buildingId!==H?!1:v==="floors-only"?a.scope.allowedFloorIds.includes(S.id):!0)].sort((S,F)=>al(F.name)-al(S.name))}function it(H){const te=nt(H),S=te.filter(A=>A.kind==="above").sort((A,T)=>A.level-T.level),F=S.find(A=>!!A.plan),j=S.find(A=>A.level===1)??S[0];return F??j??te.find(A=>!!A.plan)??te[0]??null}function It(H){if(H.level==="floor")return g.filter(te=>te.id===H.floorId);if(H.level==="building")return nt(H.buildingId).filter(te=>m(te.id));if(H.level==="project"){const te=new Set(o.buildings.filter(S=>S.projectId===H.projectId).map(S=>S.id));return g.filter(S=>te.has(S.buildingId))}return g}function yt(H){if(H.level==="all-projects")return"全部项目";const te=o.projects.find(j=>j.id===H.projectId);if(H.level==="project")return te?.name??"当前项目";const S=o.buildings.find(j=>j.id===H.buildingId);if(H.level==="building")return[te?.name,S?.name].filter(Boolean).join(" ")||"当前楼宇";const F=o.floors.find(j=>j.id===H.floorId);return[te?.name,S?.name,F?.name].filter(Boolean).join(" ")||"当前楼层"}function Pe(H){const te=new Set(nt(H).map(S=>S.id));return ve.some(S=>te.has(S.floorId)&&S.status==="active")}function _e(H){return ve.some(te=>te.floorId===H&&te.status==="active")}function Ke(H){const te=o.projects[0];if(!te)return{level:"all-projects"};let S=H;if(S.level==="floor"){const F=S.floorId,j=o.floors.find(T=>T.id===F&&m(T.id)),A=j?o.buildings.find(T=>T.id===j.buildingId):null;j&&A?S={level:"floor",projectId:A.projectId,buildingId:A.id,floorId:j.id}:S={level:"all-projects"}}else if(S.level==="building"){const F=S.buildingId,j=o.buildings.find(A=>A.id===F);j?S={level:"building",projectId:j.projectId,buildingId:j.id}:S={level:"all-projects"}}else if(S.level==="project"){const F=S.projectId;o.projects.find(A=>A.id===F)||(S={level:"all-projects"})}if(H.level!=="all-projects"&&S.level==="all-projects"&&o.projects.length===1){const F=v==="floors-only"?g[0]:void 0;return F?{level:"floor",projectId:te.id,buildingId:F.buildingId,floorId:F.id}:{level:"project",projectId:te.id}}return S}async function je(H,te=!1){const S=++Y;if(o.projects.length===0){$={level:"all-projects"},nn($),J=[],ve=[],We=[],at=[],me=null,$e=null,ne=null,G=[],ut();return}const F=Ke(H);if(d="",y="all",be=void 0,ce="",we=!1,O=!1,K=null,Ve.clear(),Le=[],R=[],ae="",De="",Object.values(z).forEach(j=>j.clear()),J=[],ve=[],We=[],le=te?re:null,oe=!1,Xe=!0,$=F,nn(F),me=null,$e=null,ne=null,G=[],at=[],Ze="",V=te&&B?B:"all",Z=!1,b=!1,W.clear(),P=1,Se=0,Oe=0,xe&&(xe(),xe=null),ut(),$.level==="floor"){const j=$.floorId,[A,T,ge,Fe]=await Promise.allSettled([t.getFloorDevices(j),t.listAlarms(j),t.listWorkOrders(j),t.listFloorDocs?t.listFloorDocs(j):Promise.resolve([])]);if(u||S!==Y||$.level!=="floor"||$.floorId!==j)return;A.status==="fulfilled"?(J=xa(A.value,j,a.scope),ce=j):(J=[],le=null,oe=!1,z.devices.add(j),me=_(A.reason,"该楼层设备")),T.status==="fulfilled"?Le=T.value:(ve=[],z.alarms.add(j),$e=_(T.reason,"该楼层告警")),ge.status==="fulfilled"?R=ge.value:(We=[],z.orders.add(j),ne=_(ge.reason,"该楼层工单")),U(j),i&&A.status==="rejected"&&(z.alarms.add(j),z.orders.add(j)),at=Fe.status==="fulfilled"?Fe.value:[],De=Fe.status==="rejected"?_(Fe.reason,"楼层文档"):"",me||(J.some(Ee=>Ee.id===le)?te&&re&&(oe=!0,se="canvas"):(le=J[1]?.id??J[0]?.id??null,oe=!1));const qe=()=>!u&&S===Y,Te={device:0,alarm:0,receipt:0,order:0},ze=async Ee=>{if(!qe())return;const et=Ee.type==="control.receipt.updated"?"receipt":Ee.type==="alarm.changed"?"alarm":Ee.type==="telemetry.updated"||Ee.type==="device.connectivity"?"device":null;if(!et)return;const Ye=Ee.type==="control.receipt.updated"?Ve.get(Ee.batchId):void 0;if(et==="receipt"&&(!Ye||Ye.complete))return;const Re=Ye?++Ye.revision:++Te[et],dt=()=>qe()&&(Ye?Ye.revision:Te[et])===Re;try{if(Ee.type==="control.receipt.updated"){const vt=await t.getControlBatch(Ee.batchId);dt()&&Ye&&vt.batchId===Ee.batchId&&Wt(vt,Ye)}else if(et==="device"){const vt=await t.getFloorDevices(j);if(!dt())return;J=xa(vt,j,a.scope),ce=j,z.devices.delete(j),me=null,i&&($e||z.alarms.delete(j),ne||z.orders.delete(j)),U(j)}else{const vt=await t.listAlarms(j);if(!dt())return;Le=vt,U(j),$e=null,(!i||!me)&&z.alarms.delete(j)}}catch(vt){if(!dt())return;et==="device"?(J=[],ce="",oe=!1,i&&(ve=[],We=[],z.alarms.add(j),z.orders.add(j)),z.devices.add(j),me=_(vt,"该楼层设备")):et==="alarm"?(Le=[],U(j),z.alarms.add(j),$e=_(vt,"该楼层告警")):ae=_(vt,"控制回执")}dt()&&St()};xe=t.subscribeFloorEvents(j,ze,async()=>{if(!qe())return;O=!1;const[Ee,et,Ye]=[++Te.device,++Te.alarm,++Te.order],Re=[...Ve.keys()].map(ta=>ka(ta,S)),[dt,vt,ja]=await Promise.allSettled([t.getFloorDevices(j),t.listAlarms(j),t.listWorkOrders(j)]);qe()&&(Ee===Te.device&&(J=dt.status==="fulfilled"?xa(dt.value,j,a.scope):[],ce=dt.status==="fulfilled"?j:"",me=dt.status==="rejected"?_(dt.reason,"该楼层设备"):null,me?z.devices.add(j):z.devices.delete(j)),et===Te.alarm&&(Le=vt.status==="fulfilled"?vt.value:[],$e=vt.status==="rejected"?_(vt.reason,"该楼层告警"):null),Ye===Te.order&&(R=ja.status==="fulfilled"?ja.value:[],ne=ja.status==="rejected"?_(ja.reason,"该楼层工单"):null),$e||i&&me?z.alarms.add(j):z.alarms.delete(j),ne||i&&me?z.orders.add(j):z.orders.delete(j),U(j),St(),await Promise.all(Re))},()=>{qe()&&(O=!0,St())})}else{oe=!1;const j=It($);if(j.length===0)J=[],ve=[],We=[];else{const A=[],T=[],ge=[],Fe=[];for(let qe=0;qe<j.length;qe+=4){const Te=await Promise.all(j.slice(qe,qe+4).map(async ze=>{const[Ee,et,Ye]=await Promise.allSettled([t.getFloorDevices(ze.id),t.listAlarms(ze.id),t.listWorkOrders(ze.id)]);return{fl:ze,dRes:Ee,aRes:et,wRes:Ye}}));if(S!==Y)return;for(const{fl:ze,dRes:Ee,aRes:et,wRes:Ye}of Te){const dt=[o.buildings.find(ja=>ja.id===ze.buildingId)?.name??"",ze.name].filter(Boolean).join(" ")||ze.id,vt=w(ze.id,Ee.status==="fulfilled"?Ee.value:[],et.status==="fulfilled"?et.value:[],Ye.status==="fulfilled"?Ye.value:[]);i&&Ee.status==="rejected"&&(z.alarms.add(ze.id),z.orders.add(ze.id)),Ee.status==="fulfilled"?A.push(...xa(Ee.value,ze.id,a.scope)):(z.devices.add(ze.id),Fe.push(`${dt} 设备：${_(Ee.reason,"设备")}`)),et.status==="fulfilled"?T.push(...vt.alarms):(z.alarms.add(ze.id),Fe.push(`${dt} 告警：${_(et.reason,"告警")}`)),Ye.status==="fulfilled"?ge.push(...vt.orders):(z.orders.add(ze.id),Fe.push(`${dt} 工单：${_(Ye.reason,"工单")}`))}}if(S!==Y)return;J=A,ve=T,We=ge,G=Fe}}Xe=!1,ut()}function Xt(H){return H?o.zones.find(te=>te.id===H)?.name??H:"未分配逻辑区"}function ra(){const H=d.trim().toLowerCase();return J.filter(te=>V!=="all"&&te.logicalZoneId!==V||y!=="all"&&te.category!==y?!1:H?te.name.toLowerCase().includes(H)||te.id.toLowerCase().includes(H)||Xt(te.logicalZoneId).toLowerCase().includes(H):!0)}async function ka(H,te){const S=Ve.get(H);if(!S||S.complete)return;const F=++S.revision,j=()=>!u&&te===Y&&S.revision===F;try{const A=await t.getControlBatch(H);if(!j())return;if(A.batchId!==H)throw new Error("回执批次不匹配。");Wt(A,S)}catch(A){j()&&(ae=_(A,"控制回执"))}j()&&St()}function Wt(H,te){if($.level!=="floor"||H.floorId!==$.floorId)throw new Error("回执范围不一致，请重新核对。");const S=new Set(H.receipts.map(F=>F.deviceId));if(S.size!==H.receipts.length||H.receipts.some(F=>!te.ids.has(F.deviceId)||F.command!==te.command||F.targetValue!==te.value))throw new Error("控制回执与下发对象不一致。");te.complete=S.size===te.ids.size&&H.receipts.every(F=>["verified_success","rejected","timeout","failed"].includes(F.status)),(!K||(Ve.get(K.batchId)?.sequence??0)<=te.sequence)&&(K=H,te.sequence===Qe&&(ae=te.complete?"":"已提交，等待逐设备回执。"));for(const F of H.receipts)F.status!=="verified_success"||!J.some(j=>j.id===F.deviceId)||(Be.get(F.deviceId)??0)>te.sequence||(Be.set(F.deviceId,te.sequence),F.command==="device.restore_auto"?C.delete(F.deviceId):C.add(F.deviceId))}async function Zt(H,te,S){if(u||we||$.level!=="floor"||ce!==$.floorId||!s||!H.length)return;const F=[...new Set(H)];if(F.map(ge=>J.find(Fe=>Fe.floorId===ce&&Fe.id===ge)).some(ge=>!ge||!wa(ge,te))){ae="所选设备未全部开放此控制项。",St();return}const A=Y,T={sequence:++Qe,ids:new Set(F),command:te,value:S,revision:0,complete:!1};we=!0,ae="正在提交设备控制…",St();try{const ge=await t.dispatchControlBatch({floorId:ce,idempotencyKey:crypto.randomUUID(),targets:F.map(Fe=>({deviceId:Fe,command:te,targetValue:S}))});if(u||A!==Y)return;if(!ge.batchId)throw new Error("缺少控制批次号。");Wt(ge,T),Ve.set(ge.batchId,T),T.complete||ka(ge.batchId,A)}catch(ge){if(u||A!==Y)return;ae=ge instanceof Error?`控制未确认：${ge.message}`:"控制未确认，请核对设备状态。"}finally{!u&&A===Y&&(we=!1,St())}}function St(){if(os(e,St))return;const H=document.activeElement,te=H?.dataset?.role,S=H&&"selectionStart"in H?H.selectionStart:null,F=H&&"selectionEnd"in H?H.selectionEnd:null,j=e.querySelector(".pacom-list")?.scrollTop??0;ut();const A=e.querySelector(".pacom-list");if(A&&(A.scrollTop=j),te==="search"||te==="space-search"){const T=e.querySelector(`[data-role="${te}"]`);T&&(T.focus(),S!==null&&F!==null&&T.setSelectionRange(S,F))}}function At(){const H=e.querySelector('[data-role="canvas-viewport"]');H&&(H.style.transform=`translate(${Se}px, ${Oe}px) scale(${P})`);const te=e.querySelector('[data-role="zoom-label"]');te&&(te.textContent=`${Math.round(P*100)}%`)}function ga(H){if(H==="all")return{level:"all-projects"};const te=H.split(":");return te[0]==="project"&&te[1]?{level:"project",projectId:te[1]}:te[0]==="building"&&te[1]&&te[2]?{level:"building",projectId:te[1],buildingId:te[2]}:te[0]==="floor"&&te[1]&&te[2]&&te[3]?{level:"floor",projectId:te[1],buildingId:te[2],floorId:te[3]}:{level:"all-projects"}}function Mt(H,te){return`<div class="pacom-directory-empty"><span>${te?"没有匹配的":"暂无"}${H}</span>${te?'<button type="button" class="pacom-btn" data-clear-directory>清除搜索</button>':""}</div>`}function na(){const H=$;if(H.level==="all-projects"){const F=d.trim().toLowerCase(),j=o.projects.filter(A=>!F||A.name.toLowerCase().includes(F));return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">项目<span class="pacom-heading-count">（${j.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:6px; padding:8px;">
          ${j.map(A=>{const T=o.buildings.filter(ge=>ge.projectId===A.id).length;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left;" data-nav-scope="project:${Ie(A.id)}">
                  <div>
                    <div class="pacom-row-title">${Ie(A.name)}</div>
                    <div class="pacom-row-sub">${Ie(A.city??"")} ｜ ${T} 栋楼宇</div>
                  </div>
                  <span class="pacom-badge pacom-badge--accent">进入 →</span>
                </button>`}).join("")}
          ${j.length?"":Mt("项目",!!F)}
        </div>
      `}if(H.level==="project"){const F=d.trim().toLowerCase(),j=o.buildings.filter(A=>A.projectId===H.projectId&&(!F||A.name.toLowerCase().includes(F)));return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">楼宇<span class="pacom-heading-count">（${j.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:4px; padding:8px;">
          ${j.map(A=>{const T=new Set(nt(A.id).map(ze=>ze.id)),ge=J.filter(ze=>T.has(ze.floorId)),Fe=ge.filter(ze=>ze.connectivity==="online").length,qe=Pe(A.id),Te=ge.length?Math.round(Fe/ge.length*100):null;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left;" data-nav-scope="building:${Ie(A.projectId)}:${Ie(A.id)}">
                  <div style="display:flex; align-items:center; gap:8px; min-width:0;">
                    <span class="pacom-dot ${qe?"pacom-dot--warning":Fe>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <div>
                      <div class="pacom-row-title">${Ie(A.name)}</div>
                      <div class="pacom-row-sub">地上 ${A.aboveFloors} 层 ｜ ${A.areaSqm??"-"} m²</div>
                    </div>
                  </div>
                  <span class="pacom-badge ${Te!==null?"pacom-badge--accent":"pacom-badge--neutral"}">${Te!==null?`在线 ${Te}%`:"暂无设备"}</span>
                </button>`}).join("")}
          ${j.length?"":Mt("楼宇",!!F)}
        </div>
      `}if(H.level==="building"){const F=d.trim().toLowerCase(),j=nt(H.buildingId).filter(T=>!F||T.name.toLowerCase().includes(F)),A=o.buildings.find(T=>T.id===H.buildingId);return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">${Ie(A?.name??"楼宇")} 楼层导览<span class="pacom-heading-count">（${j.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:4px; padding:8px;">
          ${j.map(T=>{const ge=m(T.id),Fe=ve.filter(qe=>qe.floorId===T.id&&qe.status==="active").length;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left; ${ge?"":"opacity:0.6;"}" data-nav-scope="floor:${Ie(H.projectId)}:${Ie(H.buildingId)}:${Ie(T.id)}">
                  <div style="display:flex; align-items:center; gap:8px;">
                    <span class="pacom-dot ${Fe>0?"pacom-dot--warning":T.plan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <div>
                      <div class="pacom-row-title">${Ie(A?.name??"")} ${Ie(T.name)}</div>
                      <div class="pacom-row-sub">${T.plan?"2D 平面控图就绪":"暂未上传平面图"}${Fe>0?` ｜ ${Fe} 告警`:""}</div>
                    </div>
                  </div>
                  <span class="pacom-badge ${ge&&T.plan?"pacom-badge--online":"pacom-badge--neutral"}">${ge?T.plan?"进入 →":"待部署":"未授权"}</span>
                </button>`}).join("")}
          ${j.length?"":Mt("楼层",!!F)}
        </div>
      `}if(h==="devices"){const F=ra(),j=ie(),A=J.filter(T=>W.has(T.id)&&wa(T,"lighting.power")).map(T=>T.id);return`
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
            <span style="font-size:12px; color:var(--pacom-text-secondary);">可见 ${F.length} 台${s&&A.length?` ｜ 已选 ${A.length}`:""}</span>
          </div>
          ${j.length>0&&!me?`<div class="pacom-zone-pills" role="group" aria-label="按功能区筛选">
                  <button type="button" class="pacom-zone-pill ${V==="all"?"is-active":""}" data-filter-zone="all">全部区域</button>
                  ${j.map(T=>`<button type="button" class="pacom-zone-pill ${V===T.id?"is-active":""}" data-filter-zone="${Ie(T.id)}">${Ie(T.name.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</button>`).join("")}
                </div>`:""}
        </div>
        <div class="pacom-list" style="padding:6px;">
          ${me?`<div class="pacom-alert-banner">${Ie(me)}</div>`:F.length===0?Mt("设备",!!d.trim()):F.map(T=>{const ge=T.id===le&&oe,Fe=W.has(T.id),qe=va(T.connectivity,!!T.hardwareBinding),Te=T.connectivity!=="online"?qe.label:T.category==="lighting"?`${T.telemetry.dimming?.value??"--"}%`:T.category==="hvac"?`${T.telemetry.setpoint?.value??"--"}°C`:T.category==="sensor"?`${T.telemetry.temp?.value??"--"}°C`:"在线";return`
                        <div class="pacom-row pacom-device-row ${ge?"is-selected":""}">
                          ${s&&wa(T,"lighting.power")?`<input type="checkbox" name="devCheck-${Ie(T.id)}" data-check-device="${Ie(T.id)}" ${Fe?"checked":""} aria-label="勾选 ${Ie(T.name)}" />`:""}
                          <button type="button" class="pacom-device-open" data-select-device="${Ie(T.id)}">
                            <span class="pacom-device-copy">
                              <span class="pacom-row-title">${Ie(T.name)}</span>
                              <span class="pacom-row-sub">${Ie(Xt(T.logicalZoneId).replace(/^(?:\d+F|B\d+|RF)\s*/i,""))} ｜ ${Ie(tl[T.category])}</span>
                            </span>
                            <span class="pacom-badge ${qe.cls}">
                              <span class="pacom-dot ${qe.dot}"></span>${Ie(Te)}
                            </span>
                          </button>
                        </div>`}).join("")}
        </div>
        ${s&&A.length>0?`
            <div class="pacom-batch-bar" style="padding:8px 12px;">
              <span style="font-size:12px;">已选 <strong>${A.length} 台</strong></span>
              <div style="display:flex; gap:6px;">
                <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-batch-cmd="lighting.power" data-batch-val="true">批量开启</button>
                <button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-batch-cmd="lighting.power" data-batch-val="false">批量关闭</button>
              </div>
            </div>`:""}
      `}const te=d.trim().toLowerCase();if(h==="zones"){const F=ie().filter(A=>A.name.toLowerCase().includes(te)),j={"zone-e7f-lab-east":{temp:"23.2°C",occ:"有人 74%"},"zone-e7f-office-west":{temp:"24.1°C",occ:"有人 52%"},"zone-e7f-meeting-702":{temp:"22.8°C",occ:"会议中"},"zone-e7f-corridor":{temp:"23.9°C",occ:"通行区"}};return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">功能区快控<span class="pacom-heading-count">（${F.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:8px; padding:10px;">
          ${F.map(A=>{const T=J.filter(ze=>ze.logicalZoneId===A.id),ge=T.filter(ze=>ze.connectivity==="online").length,Fe=T.filter(ze=>ze.category==="lighting"||ze.category==="hvac").length,qe=V===A.id,Te=j[A.id]??{temp:"23.4°C",occ:"正常"};return`
                <div class="pacom-control-box" style="background:var(--pacom-surface-card); cursor:pointer; ${qe?"box-shadow:0 0 0 1.5px var(--pacom-accent-solid);":""}" data-filter-zone="${Ie(qe?"all":A.id)}">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                    <strong role="heading" aria-level="3" style="font-size:13px;">${Ie(A.name.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</strong>
                    <span class="pacom-badge pacom-badge--online">在线 ${ge}/${T.length}</span>
                  </div>
                  <div class="pacom-row-sub">实时 ${Te.temp} ｜ ${Te.occ}</div>
                  ${Fe>0?`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-zone-power="${Ie(A.id)}" data-zone-val="true" ${s?"":"disabled"}>区域全开</button>
                        <button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-zone-power="${Ie(A.id)}" data-zone-val="false" ${s?"":"disabled"}>区域全关</button>
                      </div>`:'<div class="pacom-row-sub">弱电 / 网关基础区</div>'}
                </div>`}).join("")}
          ${F.length?"":Mt("功能区",!!te)}
        </div>
      `}const S=ve.filter(F=>(F.title+" "+F.message).toLowerCase().includes(te));return`
      <div class="pacom-hud-sheet-head">
        <strong role="heading" aria-level="2" style="font-size:13px;">本层告警<span class="pacom-heading-count">（${S.length}）</span></strong>
        <div style="display:flex; align-items:center; gap:4px;">
          <button type="button" class="pacom-btn pacom-btn--ghost" style="height:24px; padding:0 8px; font-size:12px;" data-go-alarms="1">告警工单 →</button>
        </div>
      </div>
      <div class="pacom-list" style="gap:8px; padding:10px;">
        ${$e?`<div class="pacom-alert-banner">${Ie($e)}</div>`:S.length===0?Mt("告警",!!te):S.map(F=>`
                  <div class="pacom-control-box" style="background:var(--pacom-surface-card);">
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
                      <strong role="heading" aria-level="3" style="font-size:13px;">${Ie(F.title)}</strong>
                      <span class="pacom-badge ${F.status==="active"?"pacom-badge--warning":"pacom-badge--online"}">${F.status==="active"?"待处理":"已确认"}</span>
                    </div>
                    <div class="pacom-row-sub">${Ie(F.message)}</div>
                    <div style="display:flex; gap:6px; flex-wrap:wrap;">
                      <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-locate-device="${Ie(F.deviceId)}">定位设备</button>
                      ${F.status==="active"?`<button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-ack-alarm="${Ie(F.id)}" ${r?"":'disabled title="当前角色无告警处理权限"'}>快速确认</button>`:""}
                    </div>
                  </div>`).join("")}
      </div>
    `}function Ia(H){const te=$,S=ie().length,F=te.level==="floor"?{devices:"搜索设备或区域…",zones:"搜索功能区…",alarms:"搜索告警…"}[h]:te.level==="building"?"搜索楼层…":te.level==="project"?"搜索楼宇…":"搜索项目…",j=te.level==="floor"?`<div class="pacom-home-list-tabs" role="group" aria-label="楼层列表内容">
          ${[["devices","设备",ke("devices",J.length)],["zones","区域",S],["alarms","告警",ke("alarms",H)]].map(([A,T,ge])=>`<button type="button" class="pacom-hud-pill" aria-pressed="${h===A}" data-hud-tab="${A}">${T} ${ge}</button>`).join("")}
        </div>`:(te.level==="project"||te.level==="building")&&H>0?`<button type="button" class="pacom-hud-pill pacom-hud-pill--alert" data-go-alarms>告警 ${ke("alarms",H)}</button>`:"";return`
      <aside class="pacom-home-directory" id="home-directory" aria-label="空间列表">
        <div class="pacom-home-search">
          <label class="pacom-home-search-field">
            ${Ce("search",16)}
            <input class="pacom-input" name="spatialSearch" data-role="search" placeholder="${F}" value="${Ie(d)}" aria-label="${F}" />
          </label>
          ${j}
        </div>
        <div class="pacom-home-directory-body" data-role="hud-sheet">${na()}</div>
      </aside>
    `}function ca(H){if(f||$.level!=="building"&&$.level!=="floor")return"";const te=$.buildingId,S=$.projectId,F=nt(te);return!c&&F.length<=1?"":`
      <nav class="pacom-elevation-scrubber" aria-label="建筑标高楼层切换" data-role="elevation-scrubber">
        ${c?`<button type="button" class="pacom-elev-item ${$.level==="building"?"is-active":""}" data-nav-scope="building:${Ie(S)}:${Ie(te)}" title="查看整栋视图">
                <span>栋</span>
                <span class="pacom-elev-tick"></span>
              </button>`:""}
        ${F.map(j=>{const A=m(j.id),T=$.level==="floor"&&$.floorId===j.id,ge=ve.filter(qe=>qe.floorId===j.id&&qe.status==="active").length,Fe=ge>0;return`
              <button type="button" class="pacom-elev-item ${T?"is-active":""} ${A?"":"is-locked"}"
                data-nav-scope="floor:${Ie(S)}:${Ie(te)}:${Ie(j.id)}"
                title="${Ie(j.name)}${A?Fe?` ｜ ${ge} 条告警`:"":"（无权限）"}">
                ${Fe?'<span class="pacom-elev-dot" aria-hidden="true"></span>':""}
                <span>${Ie(j.name)}</span>
                <span class="pacom-elev-tick"></span>
              </button>`}).join("")}
      </nav>
    `}function Aa(H,te){const S=$;if(S.level==="floor")return me?"":`
        <div class="pacom-canvas-dock" role="toolbar" aria-label="平面图图层与缩放控制">
          <button type="button" class="pacom-dock-btn" aria-pressed="${ue==="devices"}" data-canvas-layer="devices">设备点位</button>
          <button type="button" class="pacom-dock-btn" aria-pressed="${ue==="temp"}" data-canvas-layer="temp">温度热力</button>
          <button type="button" class="pacom-dock-btn" aria-pressed="${ue==="occupancy"}" data-canvas-layer="occupancy">占用状态</button>
          <span class="pacom-dock-sep" aria-hidden="true"></span>
          <button type="button" class="pacom-dock-icon" data-zoom="out" title="缩小" aria-label="缩小">${Ce("minus",14)}</button>
          <button type="button" class="pacom-dock-btn" style="padding:0 8px; font-variant-numeric:tabular-nums;" data-zoom="reset" data-role="zoom-label" title="点击复位 100%">${Math.round(P*100)}%</button>
          <button type="button" class="pacom-dock-icon" data-zoom="in" title="放大" aria-label="放大">${Ce("plus",14)}</button>
        </div>
      `;const F=J.length>0?Math.round(H/J.length*100):null,j=q?S.level==="building"?"418 kWh":"1,248 kWh":"暂无数据",A=q?"96.2%":"暂无数据",T=q?String(Math.round(96.2*.45+93.6*.35+(F??100)*.2)):F!==null?`${F}%`:"暂无数据",ge=q?"健康":"在线率",Fe=S.level==="building"?it(S.buildingId):null;return`
      <div class="pacom-canvas-dock" role="region" aria-label="空间运行态势">
        <button type="button" class="pacom-dock-metric" data-go-analysis="health">
          <span class="pacom-dot ${F!==null&&F>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
          <span>${ge} <strong>${T}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-analysis="environment">
          <span>舒适度 <strong>${A}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-analysis="energy">
          <span>今日能耗 <strong>${j}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-alarms="1">
          <span class="pacom-dot ${te>0||z.alarms.size?"pacom-dot--warning":"pacom-dot--online"}"></span>
          <span>告警 <strong>${ke("alarms",te)}</strong></span>
        </button>
        ${S.level==="building"&&Fe?`<span class="pacom-dock-sep" aria-hidden="true"></span>
               <button type="button" class="pacom-dock-btn" aria-pressed="true" data-nav-scope="floor:${Ie(S.projectId)}:${Ie(S.buildingId)}:${Ie(Fe.id)}">进入 ${Ie(Fe.name)} 平面图 →</button>`:""}
      </div>
    `}function Ma(H,te){const S=$;if(S.level==="all-projects")return`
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
            ${o.projects.map((T,ge)=>{const Fe=new Set(o.buildings.filter(Re=>Re.projectId===T.id).map(Re=>Re.id)),qe=new Set(o.floors.filter(Re=>Fe.has(Re.buildingId)).map(Re=>Re.id)),Te=J.filter(Re=>qe.has(Re.floorId)),ze=Te.filter(Re=>Re.connectivity==="online").length,Ee=ve.filter(Re=>qe.has(Re.floorId)&&Re.status==="active").length,et=[...qe].some(Re=>z.devices.has(Re))?"设备数据不完整":Te.length>0?`在线 ${Math.round(ze/Te.length*100)}%${Ee>0?` ｜ 告警 ${Ee}`:""}`:"暂无设备",Ye=X(ge,o.projects.length);return`
                <button type="button" class="pacom-pin ${ge===0?"is-selected":""}" style="left:${Ye.left}%; top:${Ye.top}%; padding:0 12px; height:32px; font-size:12px;" data-nav-scope="project:${Ie(T.id)}">
                  <span class="pacom-dot ${Ee>0||[...qe].some(Re=>z.alarms.has(Re)||z.devices.has(Re))?"pacom-dot--warning":ze>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                  <span>${Ie(T.name)} ｜ ${et}</span>
                </button>`}).join("")}
          </div>
        </div>
      `;if(S.level==="project"){const T=o.projects.find(qe=>qe.id===S.projectId)??o.projects[0],ge=o.buildings.filter(qe=>!T||qe.projectId===T.id),Fe=ge.map((qe,Te)=>{const ze=new Set(nt(qe.id).map(vt=>vt.id)),Ee=J.filter(vt=>ze.has(vt.floorId)),et=Ee.filter(vt=>vt.connectivity==="online").length,Ye=ve.filter(vt=>ze.has(vt.floorId)&&vt.status==="active").length,Re=[...ze].some(vt=>z.devices.has(vt))?"设备数据不完整":Ee.length>0?`在线 ${Math.round(et/Ee.length*100)}%${Ye>0?` ｜ 告警 ${Ye}`:""}`:"暂无设备",dt=X(Te,ge.length);return`
            <button type="button" class="pacom-pin ${Te===0?"is-selected":""}" style="left:${dt.left}%; top:${dt.top}%; height:30px; padding:0 11px;" data-nav-scope="building:${Ie(qe.projectId)}:${Ie(qe.id)}">
              <span class="pacom-dot ${Ye>0||[...ze].some(vt=>z.alarms.has(vt)||z.devices.has(vt))?"pacom-dot--warning":et>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
              <span>${Ie(qe.name)} ｜ ${Re}</span>
            </button>`}).join("");return T?.imageUrl?`
        <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 24px 72px; cursor:default;">
          <div style="position:relative; width:min(940px, 92%); border-radius:16px; overflow:hidden; box-shadow:0 14px 36px color-mix(in oklch, var(--pacom-brand) 12%, transparent); background:var(--pacom-surface-card);">
            <img src="${Ie(T.imageUrl)}" alt="${Ie(T.name)}俯瞰" style="width:100%; max-height:72vh; object-fit:cover; display:block;" />
            ${Fe}
          </div>
        </div>
      `:`
          <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 24px 72px; cursor:default;">
            <div class="dep-empty-card" style="max-width:560px; width:100%; background:var(--pacom-surface-card);">
              <div class="dep-empty-icon">${Ce("building-2",20)}</div>
              <strong role="heading" aria-level="2" style="font-size:16px; color:var(--pacom-text-primary);">${Ie(T?.name??"当前项目")}</strong>
              <span class="pacom-row-sub">暂未上传园区俯瞰图，可直接选择下方楼宇进入实时空间视图。</span>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:6px;">
                ${ge.map(qe=>`<button type="button" class="pacom-btn" data-nav-scope="building:${Ie(qe.projectId)}:${Ie(qe.id)}">${Ie(qe.name)} →</button>`).join("")}
              </div>
            </div>
          </div>
        `}if(S.level==="building"){const T=o.buildings.find(Ee=>Ee.id===S.buildingId),ge=it(S.buildingId),Fe=nt(S.buildingId);if(!T?.imageUrl)return`
          <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 68px 72px 24px; cursor:default;">
            <div class="dep-empty-card" style="max-width:520px; width:100%; background:var(--pacom-surface-card);">
              <div class="dep-empty-icon">${Ce("layers",20)}</div>
              <strong role="heading" aria-level="2" style="font-size:16px; color:var(--pacom-text-primary);">${Ie(T?.name??"当前楼宇")}</strong>
              <span class="pacom-row-sub">暂未上传楼宇外观图，请通过右侧标高尺或下方入口切换楼层。</span>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:6px;">
                ${Fe.slice(0,6).map(Ee=>`<button type="button" class="pacom-btn" data-nav-scope="floor:${Ie(S.projectId)}:${Ie(S.buildingId)}:${Ie(Ee.id)}">${Ie(Ee.name)}</button>`).join("")}
              </div>
            </div>
          </div>
        `;const qe=ge?J.filter(Ee=>Ee.floorId===ge.id):[],Te=qe.filter(Ee=>Ee.connectivity==="online").length,ze=ge&&z.devices.has(ge.id)?"设备数据不完整":qe.length>0?`在线 ${Te}/${qe.length}`:"暂无设备";return`
        <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 68px 72px 24px; cursor:default;">
          <div style="position:relative; display:inline-block;">
            <img class="pacom-plan-img" src="${Ie(T.imageUrl)}" alt="${Ie(T.name)} 整栋实景图" style="max-height:74vh;" />
            ${ge?`<button type="button" class="pacom-pin is-selected" style="left:52%; top:38%; height:30px; padding:0 11px;" data-nav-scope="floor:${Ie(S.projectId)}:${Ie(S.buildingId)}:${Ie(ge.id)}">
                    <span class="pacom-dot ${_e(ge.id)||z.devices.has(ge.id)||z.alarms.has(ge.id)?"pacom-dot--warning":Te>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <span>${Ie(T.name)} ${Ie(ge.name)} ｜ ${ze}</span>
                  </button>`:""}
          </div>
        </div>
      `}const F=o.floors.find(T=>T.id===S.floorId),j=o.buildings.find(T=>T.id===S.buildingId),A=ie();return`
      <div class="pacom-canvas-stage" data-role="canvas-stage">
        ${me?`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                <div class="pacom-alert-banner">${Ie(me)}（已严格保留当前楼层上下文，不静默跳转到其他楼层）</div>
              </div>`:F?.plan?.imageUrl?`<div class="pacom-canvas-viewport" data-role="canvas-viewport" style="transform: translate(${Se}px, ${Oe}px) scale(${P});">
                <div class="pacom-plan-wrap">
                  <img class="pacom-plan-img" src="${Ie(F.plan.imageUrl)}" alt="${Ie(j?.name??"楼宇")} ${Ie(F.name)} 平面图" />
                  ${ei(F,A,{selectedId:V,action:"filter-zone",detail:T=>{if(ue==="devices")return"";const ge=J.filter(qe=>qe.floorId===F.id&&qe.logicalZoneId===T.id).map(qe=>qe.telemetry[ue]).filter(qe=>qe&&!qe.stale);if(ue==="temp"){const qe=ge.flatMap(Te=>typeof Te.value=="number"&&Te.unit==="°C"?[Te.value]:[]);return qe.length?`${(qe.reduce((Te,ze)=>Te+ze,0)/qe.length).toFixed(1)} °C`:"暂无温度数据"}const Fe=ge.flatMap(qe=>typeof qe.value=="boolean"?[qe.value]:[]);return Fe.length?Fe.some(Boolean)?"有人":"无人":"暂无占用数据"}})}
                  ${J.filter(T=>T.planPoint).map(T=>{const ge=ve.some(Ee=>Ee.deviceId===T.id&&Ee.status==="active"),Fe=h==="alarms",qe=V!=="all"&&T.logicalZoneId!==V||Fe&&!ge,Te=Fe&&ge?"background:var(--pacom-status-critical);":"",ze=T.planPoint.y*100;return`
                        <button type="button" class="pacom-pin ${T.id===le&&oe?"is-selected":""} ${T.connectivity==="offline"?"pacom-pin--offline":""} ${qe?"pacom-pin--dimmed":""}"
                          style="left:${(T.planPoint.x*100).toFixed(2)}%; top:${ze.toFixed(2)}%; ${Te}"
                          data-pin-device="${Ie(T.id)}" title="${Ie(T.name)}">
                          <span class="pacom-dot ${ge?"pacom-dot--critical":va(T.connectivity,!!T.hardwareBinding).dot}"></span>
                          <span>${Ie(el(T))}</span>
                        </button>`}).join("")}
                </div>
              </div>`:`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                  <div class="dep-empty-card" style="max-width:440px;">
                    <div class="dep-empty-icon">${Ce("layers",20)}</div>
                    <strong role="heading" aria-level="2" style="font-size:16px; line-height:24px; color:var(--pacom-text-primary);">${Ie(j?.name??"")} ${Ie(F?.name??"当前楼层")} 暂未上传 2D 平面底图</strong>
                    <span class="pacom-row-sub">完成底图上传与设备标记后，即可在此实时查看点位与控制设备。</span>
                    ${a.scope.visibleModules.includes("deployment")?`<a class="pacom-btn pacom-btn--primary" style="text-decoration:none;" href="#deployment?sec=floors&floor=${encodeURIComponent(F?.id??"")}">前往系统部署上传底图 →</a>`:""}
                  </div>
                </div>`}
      </div>
    `}function ea(){if($.level!=="floor"||!oe)return"";const H=J.find(Re=>Re.id===le);if(!H)return"";const te=H.category==="lighting",S=H.category==="hvac",F=as(H,"dimming"),j=typeof F=="number"?F:50,A=as(H,"setpoint"),T=typeof A=="number"?A:24,ge=C.has(H.id),Fe=ve.filter(Re=>Re.deviceId===H.id&&Re.status==="active"),qe=We.filter(Re=>Re.deviceId===H.id&&Re.status!=="closed"),Te=H.hardwareBinding?.gatewayId,ze=Te?J.find(Re=>Re.id===Te)?.name??`已绑定网关（${Te}，详情不可见）`:"未绑定上游网关",Ee=at,et=va(H.connectivity,!!H.hardwareBinding),Ye=q?te?[{label:"当前开关",value:j>0?"开启":"关闭"},{label:"当前亮度",value:`${j}%`},{label:"实时功率",value:j>0?`${Math.round(j*1.4)} W`:"0 W"},{label:"运行模式",value:ge?"人工覆盖":"自动策略"}]:S?[{label:"室内温度",value:`${H.telemetry.temp?.value??"23.8"}°C`},{label:"设定温度",value:`${T.toFixed(1)}°C`},{label:"运行工况",value:H.connectivity==="online"?"制冷运行":"通信离线"},{label:"控制模式",value:ge?"人工覆盖":"自动策略"}]:H.category==="sensor"?[{label:"实时温度",value:`${H.telemetry.temp?.value??"23.4"}°C`},{label:"相对湿度",value:`${H.telemetry.humidity?.value??"52"}%`},{label:"CO₂ 浓度",value:`${H.telemetry.co2?.value??"485"} ppm`},{label:"采集状态",value:H.connectivity==="online"?"正常上报":"断流异常"}]:[{label:"通信状态",value:H.connectivity==="online"?"已连通":"离线"},{label:"通信协议",value:H.hardwareBinding?.protocol.toUpperCase()??"BACNET"},{label:"网络地址",value:H.hardwareBinding?.networkAddress??"-"},{label:"心跳延迟",value:H.connectivity==="online"?"18 ms":"--"}]:Object.values(H.telemetry).map(Re=>({label:Re.label||Re.key,value:as(H,Re.key)===null?"暂无数据":`${Re.value}${Re.unit??""}`}));return`
      <aside class="pacom-drawer" aria-label="设备详情与控制">
        <div class="pacom-drawer-head">
          <div style="min-width:0;">
            <h2 class="pacom-drawer-title">${Ie(H.name)}</h2>
            <div class="pacom-row-sub">${Ie(Xt(H.logicalZoneId))} ｜ ${Ie(tl[H.category])}</div>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <span class="pacom-badge ${et.cls}">
              ${et.label}
            </span>
            <button type="button" class="pacom-drawer-close" data-role="close-drawer" aria-label="关闭设备详情" title="关闭（Esc）">
              ${Ce("x",16)}
            </button>
          </div>
        </div>

        <div class="pacom-tabs" role="tablist" aria-label="设备档案分页" style="width:100%; justify-content:space-between;">
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${Ue==="control"}" data-drawer-tab="control">控制与工况</button>
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${Ue==="trend"}" data-drawer-tab="trend">趋势与告警${Fe.length>0?` (${Fe.length})`:""}</button>
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${Ue==="profile"}" data-drawer-tab="profile">档案与图纸</button>
        </div>

        ${Ue==="control"?`
            <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:6px;">
              ${Ye.length?"":'<p class="pacom-row-sub">暂无遥测数据</p>'}
              ${Ye.map(Re=>`
                  <div class="pacom-control-box" style="padding:8px 10px; gap:2px;">
                    <span class="pacom-row-sub">${Ie(Re.label)}</span>
                    <strong style="font-size:13px; font-weight:500;">${Ie(Re.value)}</strong>
                  </div>`).join("")}
            </div>

            ${S&&q?`
                <div class="pacom-schematic-strip" aria-label="暖通工况简图">
                  <div style="display:flex; justify-content:space-between; align-items:center; font-size:12px;">
                    <span role="heading" aria-level="3" style="color:var(--pacom-text-primary);">实时气流工况示意</span>
                    <span class="pacom-row-sub">${H.connectivity==="online"?"制冷运转":"通信离线"}</span>
                  </div>
                  <svg viewBox="0 0 300 44" style="width:100%; height:44px; display:block;">
                    <line x1="10" y1="22" x2="290" y2="22" stroke="var(--pacom-stroke-light)" stroke-width="2" stroke-dasharray="4 3" />
                    <rect x="12" y="10" width="46" height="24" rx="6" fill="var(--pacom-surface-card)" stroke="var(--pacom-stroke-light)" />
                    <text x="35" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-secondary)">回风 ${Ie(H.telemetry.temp?.value??"23.8")}°</text>
                    <rect x="80" y="8" width="54" height="28" rx="6" fill="${H.connectivity==="online"?"var(--pacom-surface-primary)":"var(--pacom-surface-recessed)"}" stroke="${H.connectivity==="online"?"var(--pacom-status-online)":"var(--pacom-stroke-light)"}" />
                    <text x="107" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">${H.connectivity==="online"?"冷盘管 开":"盘管 离线"}</text>
                    <circle cx="172" cy="22" r="13" fill="var(--pacom-surface-card)" stroke="${H.connectivity==="online"?"var(--pacom-accent-solid)":"var(--pacom-stroke-light)"}" stroke-width="1.5" />
                    <text x="172" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">风机</text>
                    <rect x="208" y="10" width="78" height="24" rx="6" fill="var(--pacom-surface-card)" stroke="var(--pacom-accent-solid)" />
                    <text x="247" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">送风 ${T.toFixed(1)}°C</text>
                  </svg>
                </div>`:""}

            ${te||S?`
                <div class="pacom-control-box">
                  <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span role="heading" aria-level="3" style="font-size:13px;">实时控制（网关逐设备回读）</span>
                    ${ge&&s?`<button type="button" class="pacom-btn pacom-btn--ghost" style="height:24px; padding:0 8px; font-size:12px;" data-release-override="${Ie(H.id)}">恢复自动策略</button>`:s?"":'<span class="pacom-badge pacom-badge--neutral">只读</span>'}
                  </div>
                  ${H.connectivity==="offline"?'<div class="pacom-row-sub" style="color:var(--pacom-status-warning);">当前设备离线，下发后将返回网关回读超时回执。</div>':""}
                  ${te?`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" data-ctrl-cmd="lighting.power" data-ctrl-val="true" ${s&&wa(H,"lighting.power")&&!we?"":"disabled"}>开灯</button>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="lighting.power" data-ctrl-val="false" ${s&&wa(H,"lighting.power")&&!we?"":"disabled"}>关灯</button>
                      </div>
                      <label style="font-size:12px; display:flex; flex-direction:column; gap:4px;">
                        亮度目标：<strong>${F===null&&!q?"待选择":`${j}%`}</strong>
                        <input type="range" name="ctrlDimming" min="0" max="100" step="10" value="${j}" data-ctrl-slider="lighting.dimming" ${s&&wa(H,"lighting.dimming")&&!we?"":"disabled"} />
                      </label>`:`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.power" data-ctrl-val="true" ${s&&wa(H,"hvac.power")&&!we?"":"disabled"}>开机</button>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.power" data-ctrl-val="false" ${s&&wa(H,"hvac.power")&&!we?"":"disabled"}>关机</button>
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <span style="font-size:12px;">设定温度：</span>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.setpoint" data-ctrl-val="${T-.5}" ${s&&wa(H,"hvac.setpoint")&&typeof A=="number"&&!we?"":"disabled"}>-0.5°C</button>
                        <strong>${T.toFixed(1)}°C</strong>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.setpoint" data-ctrl-val="${T+.5}" ${s&&wa(H,"hvac.setpoint")&&typeof A=="number"&&!we?"":"disabled"}>+0.5°C</button>
                      </div>`}
                </div>`:""}

            ${K?`
                <div class="pacom-control-box">
                  <div style="font-size:12px; font-weight:500;">最近批次：<code>${Ie(K.batchId)}</code></div>
                  <div class="pacom-receipt-list">
                    ${K.receipts.map(Re=>{const dt=nd[Re.status]??{text:Re.status,badge:"pacom-badge--neutral"};return`
                          <div class="pacom-receipt-item">
                            <div>
                              <div><strong>${Ie(Re.deviceId)}</strong> ｜ ${Ie(Re.command)} → ${Ie(Re.targetValue)}</div>
                              ${Re.errorMessage?`<div style="color:var(--pacom-status-critical);">${Ie(Re.errorMessage)}</div>`:""}
                            </div>
                            <span class="pacom-badge ${dt.badge}">${dt.text}</span>
                          </div>`}).join("")}
                  </div>
                </div>`:""}`:Ue==="trend"?`
              <div class="pacom-control-box" style="padding:10px 12px; gap:6px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span class="pacom-row-sub">近 24 小时趋势（${te?"亮度 %":S?"温度 °C":H.category==="sensor"?"室内温度 °C":"链路延迟 ms"}）</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost" style="height:22px; padding:0 6px; font-size:12px;" data-go-timeseries="${Ie(H.id)}">查看完整时序 →</button>
                </div>
                ${q?`<svg viewBox="0 0 280 48" style="width:100%; height:48px; display:block;">
                  <line x1="0" y1="24" x2="280" y2="24" stroke="var(--pacom-stroke-light)" stroke-dasharray="3 3" />
                  <polyline fill="none" stroke="${H.connectivity==="online"?"var(--pacom-accent-solid)":"var(--pacom-status-offline)"}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="${te?"0,38 40,38 80,16 120,12 160,14 200,20 240,14 280,16":S?"0,28 40,30 80,25 120,20 160,18 200,22 240,24 280,20":"0,24 40,25 80,23 120,21 160,20 200,22 240,21 280,22"}" />
                </svg>`:'<span class="pacom-row-sub">暂无已接入的历史趋势</span>'}
              </div>

              <div class="pacom-control-box" style="gap:6px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span role="heading" aria-level="3" style="font-size:12px;">本机活跃告警与未结工单</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost" style="height:22px; padding:0 6px; font-size:12px;" data-go-alarms="1">告警工单 →</button>
                </div>
                ${Fe.length===0&&qe.length===0?`<div class="pacom-row-sub">${$e||ne?"告警或工单读取不完整":"当前设备没有未处理告警或未结工单。"}</div>`:`${Fe.map(Re=>`
                          <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-alarm-id="${Ie(Re.id)}">
                            <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${Ie(Re.title)}</span>
                            <span class="pacom-badge pacom-badge--warning">去诊断 →</span>
                          </button>`).join("")}${qe.map(Re=>`
                          <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-wo-id="${Ie(Re.id)}">
                            <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${Ie(Re.title)}</span>
                            <span class="pacom-badge pacom-badge--accent">查看工单 →</span>
                          </button>`).join("")}`}
              </div>`:`
              <div class="pacom-control-box" style="gap:6px;">
                <span role="heading" aria-level="3" style="font-size:12px;">上下游拓扑关系（Twin Relationships）</span>
                <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap; font-size:12px;">
                  <span class="pacom-badge pacom-badge--neutral">${Ie(ze)}</span>
                  <span class="pacom-row-sub">→</span>
                  <span class="pacom-badge pacom-badge--accent">${Ie(el(H))}</span>
                  <span class="pacom-row-sub">→</span>
                  <span class="pacom-badge pacom-badge--online">${Ie(Xt(H.logicalZoneId).replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</span>
                </div>
              </div>

              <div class="pacom-control-box" style="gap:6px;">
                <span role="heading" aria-level="3" style="font-size:12px;">关联竣工图纸与设备手册</span>
                ${Ze?`<div class="pacom-info-banner">${Ie(Ze)}</div>`:""}
                ${Ee.length===0?`<div class="pacom-row-sub">${De?Ie(De):"当前楼层尚未上传竣工图纸或设备手册。"}</div>`:Ee.map(Re=>`
                          <div class="pacom-receipt-item">
                            <span style="font-size:12px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${Ie(Re.name)}">${Ie(Re.name)}</span>
                            <button type="button" class="pacom-btn" style="height:24px; padding:0 8px; font-size:11px;" data-drawer-doc-id="${Ie(Re.id)}">查阅</button>
                          </div>`).join("")}
              </div>

              <details class="pacom-tech-details" open>
                <summary><span>技术标识与硬件绑定</span>${Ce("chevron-down",12)}</summary>
                <div class="pacom-kv-grid">
                  <span class="pacom-kv-label">设备编号</span><span><code>${Ie(H.id)}</code> ｜ v${H.version}</span>
                  <span class="pacom-kv-label">图上点位</span><span>${H.planPoint?`x=${H.planPoint.x.toFixed(2)}, y=${H.planPoint.y.toFixed(2)} (图 v${H.planPoint.planVersion})`:"未标记"}</span>
                  <span class="pacom-kv-label">物理安装</span><span>${H.physicalInstalled?"现场已确认":"待现场复核"}</span>
                  <span class="pacom-kv-label">硬件绑定</span><span>${H.hardwareBinding?`${H.hardwareBinding.protocol.toUpperCase()} ｜ ${H.hardwareBinding.networkAddress}`:"未绑定"}</span>
                </div>
              </details>`}
      </aside>
    `}function Ua(H,te){const S=D==="week",F=J.flatMap(A=>{const T=A.telemetry.temp;return A.connectivity==="online"&&T&&!T.stale&&(!T.unit||["°C","℃","C"].includes(T.unit))&&typeof T.value=="number"&&Number.isFinite(T.value)?[T.value]:[]}),j=F.length?`${Number((F.reduce((A,T)=>A+T,0)/F.length).toFixed(1))}°C`:"暂无数据";return{isWeek:S,periodTitle:S?"本周运行汇总简报":"今日值班晨报",filename:S?"pacom-weekly-briefing.txt":"pacom-daily-briefing.txt",weatherLine:q?"广州 26°C 多云 ｜ 湿度 64% ｜ 舒适度达标 96.2%":"室外气象：暂无数据 ｜ 舒适度：暂无数据",energyLabel:S?"本周累计节能":"昨日能耗偏差",energyValue:q?S?"-7.1%（省 ¥342）":"-6.4%（省 ¥48）":"暂无数据",tempDisplay:j,onlineDisplay:ke("devices",`${H}/${J.length}`),alarmDisplay:ke("alarms",te),offlineCount:ke("devices",J.filter(A=>A.connectivity==="offline").length),overrideCount:J.filter(A=>C.has(A.id)).length,openWorkOrderCount:ke("orders",We.filter(A=>A.status!=="closed").length)}}function da(H,te){if(!Z)return"";const S=Ua(H,te),F=ve.filter(j=>j.status==="active").slice(0,2);return`
      <div class="pacom-briefing-pop" style="width:420px; top:48px; right:20px;" role="dialog" aria-label="运行简报" data-role="briefing-pop">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
          <div>
            <strong role="heading" aria-level="2" style="font-size:14px;">${Ie(yt($))} ${S.periodTitle}</strong>
            <div class="pacom-row-sub">${Ie(S.weatherLine)}</div>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <div class="pacom-tabs">
              <button type="button" class="pacom-tab" style="height:24px; padding:0 8px; font-size:12px;" aria-selected="${!S.isWeek}" data-briefing-period="today">今日值班</button>
              <button type="button" class="pacom-tab" style="height:24px; padding:0 8px; font-size:12px;" aria-selected="${S.isWeek}" data-briefing-period="week">本周汇总</button>
            </div>
            <button type="button" class="pacom-drawer-close" data-toggle-briefing="1" aria-label="关闭简报">${Ce("x",16)}</button>
          </div>
        </div>
        <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:6px;">
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">${S.energyLabel}</span><strong style="color:${q?"var(--pacom-status-online)":"var(--pacom-text-secondary)"};">${Ie(S.energyValue)}</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">当前测点均温 / 在线设备</span><strong>${Ie(S.tempDisplay)} ｜ ${S.onlineDisplay}</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">待处理告警 / 离线</span><strong style="color:var(--pacom-status-warning);">${S.alarmDisplay} 告警 ｜ ${S.offlineCount} 离线</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">本次确认覆盖 / 未结工单</span><strong>${S.overrideCount} 覆盖 ｜ ${S.openWorkOrderCount} 工单</strong></div>
        </div>
        ${F.length>0?`<div style="display:flex; flex-direction:column; gap:5px;">
                <span class="pacom-row-sub" role="heading" aria-level="3">优先关注事项（点击直达）</span>
                ${F.map(j=>`
                    <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-alarm-id="${Ie(j.id)}">
                      <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${Ie(j.title)}</span>
                      <span class="pacom-badge pacom-badge--warning">去处置 →</span>
                    </button>`).join("")}
              </div>`:""}
        <div style="display:flex; justify-content:space-between; gap:8px;">
          <button type="button" class="pacom-btn" data-export-briefing="1">导出简报 (.txt)</button>
          <button type="button" class="pacom-btn pacom-btn--primary" data-go-alarms="1">进入告警工单 →</button>
        </div>
      </div>
    `}function ut(){if(os(e,ut)||b&&x.deferWhileComposing(ut))return;if(E.disconnect(),Xe){Ca(e,"home",{scrollContext:[$],body:`<div class="pacom-workspace-tools">${x.render({placement:"content",tree:o,session:a,scope:$,isOpen:b})}</div><p class="pacom-empty" role="status">正在读取当前空间…</p>`}),Vt();return}if(o.projects.length===0){const A=a.scope.canEditDeployment&&a.scope.visibleModules.includes("deployment");Ca(e,"home",{scrollContext:[$],body:ln(A,!!t.createProject,"layers","home")}),e.querySelector("[data-go-create-first-project]")?.addEventListener("click",()=>{window.location.hash="#deployment?sec=projects&new=project"}),e.querySelector("[data-go-account]")?.addEventListener("click",()=>{window.location.hash="#account"});return}const H=ve.filter(A=>A.status==="active").length,te=J.filter(A=>A.connectivity==="online").length,S=Ua(te,H),F=[];$e&&F.push($e),ne&&F.push(ne),G.length>0&&F.push(...G);const j=S.tempDisplay!=="暂无数据"?`${S.onlineDisplay} 在线 ｜ ${S.tempDisplay} ｜ 简报`:`${S.onlineDisplay} 在线 ｜ 简报`;Ca(e,"home",{scrollContext:[$],body:`
          <div class="pacom-workspace-tools">
            ${x.render({placement:"content",tree:o,session:a,scope:$,alarmFloorIds:Array.from(new Set(ve.filter(A=>A.status==="active").map(A=>A.floorId))),isOpen:b})}
            <div class="pacom-workspace-actions">
              ${me?'<span class="pacom-badge pacom-badge--warning"><span class="pacom-dot pacom-dot--warning"></span>设备数据异常</span>':`<button type="button" class="pacom-pulse-btn" data-toggle-briefing="1" aria-expanded="${Z}" title="点击查看运行简报">
                      <span class="pacom-dot ${F.length>0?"pacom-dot--warning":"pacom-dot--online"}"></span>
                      <span>${Ie(j)}</span>
                      <span style="display:inline-flex; color:var(--pacom-text-secondary);">${od}</span>
                    </button>`}
            </div>
            ${da(te,H)}
          </div>

        ${O?'<p class="pacom-info-banner" role="status">实时连接已中断，重连后将重新读取设备和回执。</p>':""}
        ${ae?`<p class="pacom-info-banner" role="status">${Ie(ae)}</p>`:""}

        <div class="pacom-home-pane-switch" role="group" aria-label="首页视图">
          <button type="button" class="pacom-tab" data-home-pane="list" aria-pressed="${se==="list"}">列表</button>
          <button type="button" class="pacom-tab" data-home-pane="canvas" aria-pressed="${se==="canvas"}">${$.level==="floor"?"楼层图":$.level==="building"?"楼宇图":"地图"}</button>
        </div>
        <div class="pacom-home-split" data-pane="${se}">
          ${Ia(H)}
          <div class="pacom-splitter" role="separator" tabindex="0" aria-controls="home-directory" aria-label="调整首页列表宽度" aria-orientation="vertical"></div>
          <section class="pacom-spatial-stage">
          ${F.length>0?`<div class="pacom-alert-banner" data-role="partial-load-banner" style="position:absolute; top:12px; left:50%; transform:translateX(-50%); z-index:22; max-width:min(760px, 90%);">
                  部分数据读取受限或失败：${Ie(F.slice(0,3).join("；"))}${F.length>3?` 等 ${F.length} 项`:""}
                </div>`:""}
          ${Ma()}
          ${ca()}
          ${Aa(te,H)}
          ${ea()}
          </section>
        </div>
    `}),Ct()}function Vt(){x.bind(e,{onToggle:()=>{b=!b,b&&(Z=!1),ut(),b&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{b=!1},onPick:H=>{b=!1,je(H)}})}function ft(){oe=!1,be&&(se=be.pane),ut();const H=e.querySelector(".pacom-list");H&&be&&(H.scrollTop=be.scrollTop);const te=be?.attribute??"data-pin-device",S=be?.value??le,F=[...e.querySelectorAll("["+te+"]")].find(A=>A.getAttribute(te)===S),j=e.querySelector("button.pacom-path-trigger")??e.querySelector("#home-content");(F?.getClientRects().length?F:j)?.focus({preventScroll:!0}),be=void 0}function Ct(){Vt(),e.querySelectorAll("[data-nav-scope]").forEach(j=>{j.addEventListener("click",A=>{if(A.stopPropagation(),j.dataset.navScope){const T=ga(j.dataset.navScope);T.level==="floor"&&(se="canvas"),je(T)}})}),E.bind(e),e.querySelectorAll("[data-home-pane]").forEach(j=>{j.addEventListener("click",()=>{se=j.dataset.homePane==="canvas"?"canvas":"list",ut(),e.querySelector(`[data-home-pane="${se}"]`)?.focus({preventScroll:!0})})}),e.querySelectorAll("[data-hud-tab]").forEach(j=>{j.addEventListener("click",()=>{h=j.dataset.hudTab,d="",ut(),e.querySelector(`[data-hud-tab="${h}"]`)?.focus({preventScroll:!0})})}),e.querySelector("[data-clear-directory]")?.addEventListener("click",()=>{d="",ut(),e.querySelector('[data-role="search"]')?.focus()});const H=e.querySelector('[data-role="search"]');Pa(H,j=>{d=j.currentTarget.value,St()}),e.querySelector('[data-role="category"]')?.addEventListener("change",j=>{y=j.currentTarget.value,ut()}),e.querySelectorAll("[data-filter-zone]").forEach(j=>{j.addEventListener("click",A=>{A.stopPropagation(),V=j.dataset.filterZone??"all",ut()})});for(const j of["data-select-device","data-pin-device","data-locate-device"])e.querySelectorAll("["+j+"]").forEach(A=>{A.addEventListener("click",T=>{const ge=A.getAttribute(j);!ge||!J.some(Fe=>Fe.id===ge)||(T.stopPropagation(),be={attribute:j,value:ge,pane:j==="data-pin-device"?"canvas":"list",scrollTop:e.querySelector(".pacom-list")?.scrollTop??0},le=ge,oe=!0,se="canvas",b=!1,Z=!1,ut(),e.querySelector('[data-role="close-drawer"]')?.focus({preventScroll:!0}))})});e.querySelectorAll("[data-check-device]").forEach(j=>{j.addEventListener("change",()=>{const A=j.dataset.checkDevice;A&&(j.checked&&J.some(T=>T.id===A&&wa(T,"lighting.power"))?W.add(A):W.delete(A),ut(),[...e.querySelectorAll("[data-check-device]")].find(T=>T.dataset.checkDevice===A)?.focus({preventScroll:!0}))})}),e.querySelector('[data-role="close-drawer"]')?.addEventListener("click",ft),e.querySelectorAll("[data-drawer-tab]").forEach(j=>{j.addEventListener("click",()=>{Ue=j.dataset.drawerTab??"control",Ze="",ut()})}),e.querySelectorAll("[data-drawer-doc-id]").forEach(j=>{j.addEventListener("click",async()=>{const A=j.dataset.drawerDocId??"",T=at.find(Te=>Te.id===A);if(!T)return;const ge=Y,Fe=le,qe=()=>!u&&ge===Y&&oe&&Ue==="profile"&&le===Fe;try{const Te=await Zl(t,T);if(!qe())return;Gl(T.name,Te.blob),Ze="已下载「"+T.name+"」。"}catch(Te){if(!qe())return;Ze="附件读取失败。"+(Te instanceof Error?Te.message:String(Te))}ut()})}),e.querySelectorAll("[data-briefing-period]").forEach(j=>{j.addEventListener("click",()=>{D=j.dataset.briefingPeriod??"today",ut()})}),e.querySelectorAll("[data-go-alarm-id]").forEach(j=>{j.addEventListener("click",()=>{const A=j.dataset.goAlarmId??"",T=ve.find(ge=>ge.id===A)?.floorId;window.location.hash=A&&T?"#alarms?"+new URLSearchParams({alarm:A,floor:T}):"#alarms"})}),e.querySelectorAll("[data-go-wo-id]").forEach(j=>{j.addEventListener("click",()=>{const A=j.dataset.goWoId??"",T=We.find(ge=>ge.id===A)?.floorId;window.location.hash=A&&T?"#alarms?"+new URLSearchParams({wo:A,floor:T}):"#alarms"})}),e.querySelector("[data-release-override]")?.addEventListener("click",j=>{const A=j.currentTarget.dataset.releaseOverride;A&&Zt([A],"device.restore_auto",!0)}),e.querySelectorAll("[data-zone-power]").forEach(j=>{j.addEventListener("click",A=>{A.stopPropagation();const T=j.dataset.zonePower,ge=j.dataset.zoneVal==="true";if(!T)return;const Fe=J.filter(Te=>Te.logicalZoneId===T&&Te.category==="lighting").map(Te=>Te.id),qe=J.filter(Te=>Te.logicalZoneId===T&&Te.category==="hvac").map(Te=>Te.id);Fe.length?Zt(Fe,"lighting.power",ge):qe.length&&Zt(qe,"hvac.power",ge)})}),e.querySelectorAll("[data-go-alarms]").forEach(j=>{j.addEventListener("click",()=>{window.location.hash="#alarms"})}),e.querySelectorAll("[data-go-analysis]").forEach(j=>{j.addEventListener("click",()=>{const A=j.dataset.goAnalysis||"energy";window.location.hash=`#analysis?cat=${encodeURIComponent(A)}`})}),e.querySelectorAll("[data-go-timeseries]").forEach(j=>{j.addEventListener("click",()=>{const A=j.dataset.goTimeseries||"";window.location.hash=`#analysis?tab=timeseries&device=${encodeURIComponent(A)}`})}),e.querySelectorAll("[data-toggle-briefing]").forEach(j=>{j.addEventListener("click",A=>{A.stopPropagation(),Z=!Z,Z&&(b=!1),ut()})}),e.querySelector("[data-export-briefing]")?.addEventListener("click",()=>{const j=J.filter(ze=>ze.connectivity==="online").length,A=ve.filter(ze=>ze.status==="active").length,T=Ua(j,A),ge=[`PACOM Station ${T.periodTitle}（${yt($)}）`,`生成时间：${new Date().toLocaleString("zh-CN")}`,T.weatherLine,`${T.energyLabel}：${T.energyValue}`,`当前有效测点均温：${T.tempDisplay}`,`设备在线：${T.onlineDisplay}（离线 ${T.offlineCount} 台）`,`待处理告警：${T.alarmDisplay}`,`本次确认人工覆盖：${T.overrideCount} 台 ｜ 未结工单：${T.openWorkOrderCount} 项`].join(`
`),Fe=new Blob([ge],{type:"text/plain;charset=utf-8;"}),qe=URL.createObjectURL(Fe),Te=document.createElement("a");Te.href=qe,Te.download=T.filename,Te.click(),URL.revokeObjectURL(qe)}),e.querySelectorAll("[data-ctrl-cmd]").forEach(j=>{j.addEventListener("click",()=>{if(!le||!j.dataset.ctrlCmd)return;const A=j.dataset.ctrlVal??"",T=A==="true"?!0:A==="false"?!1:Number(A);Zt([le],j.dataset.ctrlCmd,T)})});const te=e.querySelector("[data-ctrl-slider]");Lr(te),te?.addEventListener("change",j=>{const A=j.currentTarget;!le||!A.dataset.ctrlSlider||Zt([le],A.dataset.ctrlSlider,Number(A.value))}),e.querySelectorAll("[data-batch-cmd]").forEach(j=>{j.addEventListener("click",()=>{const A=Array.from(W),T=j.dataset.batchVal??"",ge=T==="true"?!0:T==="false"?!1:T;Zt(A,j.dataset.batchCmd,ge)})}),e.querySelectorAll("[data-ack-alarm]").forEach(j=>{j.addEventListener("click",async()=>{if(!j.dataset.ackAlarm||$.level!=="floor"||!r||!ve.some(Fe=>Fe.id===j.dataset.ackAlarm)||j.disabled)return;j.disabled=!0;const A=$.floorId,T=Y;let ge=!1;try{await t.acknowledgeAlarm(j.dataset.ackAlarm,"首页快速确认"),ge=!0;const Fe=await t.listAlarms(A);if(u||T!==Y||$.level!=="floor"||$.floorId!==A)return;Le=Fe,U(A),ae="",z.alarms.delete(A),$e=null,ut()}catch(Fe){if(u||T!==Y)return;ge&&($e=_(Fe,"告警列表"),z.alarms.add(A)),ae=ge?"已确认，告警列表刷新失败。":_(Fe,"告警确认"),ut()}})}),e.querySelectorAll("[data-canvas-layer]").forEach(j=>{j.addEventListener("click",()=>{const A=j.dataset.canvasLayer;A&&(ue=A,ut())})}),e.querySelectorAll("[data-zoom]").forEach(j=>{j.addEventListener("click",()=>{const A=j.dataset.zoom;A==="in"?P=Math.min(2.6,Number((P+.2).toFixed(2))):A==="out"?P=Math.max(.6,Number((P-.2).toFixed(2))):(P=1,Se=0,Oe=0),At()})}),e.querySelector('[data-role="elevation-scrubber"]')?.addEventListener("wheel",j=>{j.preventDefault();const A=$;if(A.level!=="building"&&A.level!=="floor")return;const T=nt(A.buildingId),ge=[...c?[{level:"building",projectId:A.projectId,buildingId:A.buildingId}]:[],...T.map(Te=>({level:"floor",projectId:A.projectId,buildingId:A.buildingId,floorId:Te.id}))],Fe=ge.findIndex(Te=>Te.level==="building"?A.level==="building":Te.level==="floor"&&A.level==="floor"&&Te.floorId===A.floorId);if(Fe<0)return;const qe=Math.max(0,Math.min(ge.length-1,Fe+(j.deltaY>0?1:-1)));qe!==Fe&&ge[qe]&&je(ge[qe])},{passive:!1});const F=e.querySelector('[data-role="canvas-stage"]');if(F&&!me){let j=!1,A=!1,T=0,ge=0,Fe=0,qe=0;F.addEventListener("pointerdown",ze=>{ze.target?.closest("button, [data-filter-zone], input, select, .pacom-drawer")||(j=!0,A=!1,T=ze.clientX,ge=ze.clientY,Fe=Se,qe=Oe,F.classList.add("is-panning"),F.setPointerCapture?.(ze.pointerId))}),F.addEventListener("pointermove",ze=>{if(!j)return;const Ee=ze.clientX-T,et=ze.clientY-ge;(Math.abs(Ee)>3||Math.abs(et)>3)&&(A=!0),Se=Fe+Ee,Oe=qe+et,At()});const Te=()=>{j&&(j=!1,F.classList.remove("is-panning"),!A&&(b||Z)&&(b=!1,Z=!1,ut()))};F.addEventListener("pointerup",Te),F.addEventListener("pointercancel",Te),F.addEventListener("wheel",ze=>{ze.preventDefault();const Ee=ze.deltaY<0?.12:-.12;P=Math.max(.6,Math.min(2.6,Number((P+Ee).toFixed(2)))),At()},{passive:!1}),F.addEventListener("dblclick",ze=>{ze.target?.closest("button")||(P=1,Se=0,Oe=0,At())})}else e.querySelector(".pacom-spatial-stage")?.addEventListener("click",j=>{j.target?.closest("button, [data-filter-zone], input, select, .pacom-space-popover, .pacom-briefing-pop")||(b||Z)&&(b=!1,Z=!1,ut())})}const oa=H=>{if(H.key==="Escape")if(b||Z){const te=b?"button.pacom-path-trigger":"[data-toggle-briefing]";b=!1,Z=!1,ut(),e.querySelector(te)?.focus({preventScroll:!0})}else oe&&ft()};return e.addEventListener("keydown",oa),await je($,!0),()=>{u=!0,E.disconnect(),Y+=1,xe&&(xe(),xe=null),e.removeEventListener("keydown",oa)}}const id=new Set(["lighting","hvac","alarm_rules"]),nl={lighting:"照明",hvac:"暖通",alarm_rules:"告警",cbm:"工时维保"},Ho=[{id:"comfort",title:"舒适优先",badge:"100% 准点达温",desc:"所有功能区在入驻时刻前全部达到设定温度，适合重要接待与精密实验时段。",estSaving:"预计节能 4%–6%",predictedStart:"08:02（提前 28 分钟）",savedHours:"2.4 小时"},{id:"balanced",title:"均衡节能（推荐）",badge:"动态预冷/预热",desc:"结合室外气象与历史热特性智能推迟开机，兼顾实验与办公舒适度。",estSaving:"预计节能 10%–14%",predictedStart:"08:12（推迟 18 分钟）",savedHours:"6.5 小时"},{id:"savings",title:"极致节能",badge:"无人区零新风",desc:"优先保障核心有人员区域，非占用区自动切入值守温区并降低新风负荷。",estSaving:"预计节能 16%–22%",predictedStart:"08:21（推迟 27 分钟）",savedHours:"10.8 小时"}];function ld(e){const t=new Set;for(const a of e.actions)a.command.startsWith("lighting")?t.add("照明"):a.command.startsWith("hvac")?t.add("暖通"):t.add("综合");return Array.from(t)}function rd(e,t,a){const o=a?"var(--pacom-accent-solid)":"var(--pacom-text-muted)";return`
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
  `}function ol(e,t){return e?t.startsWith("lighting.")&&e.category!=="lighting"?{ok:!1,error:`设备「${e.name}」不支持照明指令（${t}）。`}:t.startsWith("hvac.")&&e.category!=="hvac"?{ok:!1,error:`设备「${e.name}」不支持暖通空调指令（${t}）。`}:e.category!=="lighting"&&e.category!=="hvac"?{ok:!1,error:`设备「${e.name}」为只读或基础设施类型，不支持场景控制指令。`}:{ok:!0}:{ok:!1,error:"目标设备不存在或不属于当前目标楼层。"}}function or(e){return e?.category==="hvac"?[{value:"hvac.setpoint",label:"空调设温 (°C)",defaultVal:"24"}]:e?.category==="lighting"?[{value:"lighting.dimming",label:"照明调光 (%)",defaultVal:"60"},{value:"lighting.power",label:"照明开关 (true/false)",defaultVal:"true"}]:[{value:"lighting.dimming",label:"照明调光 (%)",defaultVal:"60"},{value:"lighting.power",label:"照明开关 (true/false)",defaultVal:"true"},{value:"hvac.setpoint",label:"空调设温 (°C)",defaultVal:"24"}]}function Wo(e){const a=or(e)[0];return{deviceId:e?.id??"",command:a.value,targetValue:a.defaultVal}}function cd(e){return e.receipts.length?e.receipts.some(t=>t.status==="timeout"||t.status==="failed"||t.status==="rejected")?"timeout":e.receipts.every(t=>t.status==="verified_success")?"verified":"pending":"pending"}function sl(e,t){if(!e.batchId||e.floorId!==t.floorId)throw new Error("场景回执范围不一致。");const a=[...t.actions];for(const o of e.receipts){const s=a.findIndex(r=>r.deviceId===o.deviceId&&r.command===o.command&&r.targetValue===o.targetValue);if(s<0)throw new Error("场景回执的设备、指令或目标值不一致。");a.splice(s,1)}return a.length||e.receipts.some(o=>!["verified_success","timeout","failed","rejected"].includes(o.status))?"pending":cd(e)}function dd(e,t){const a=t.trim();if(e==="lighting.power"){const s=a.toLowerCase();return s==="true"?{ok:!0,value:!0}:s==="false"?{ok:!0,value:!1}:{ok:!1,error:"照明开关目标值仅支持 true 或 false。"}}if(e==="lighting.dimming"){if(!a)return{ok:!1,error:"照明调光目标值不能为空，请输入 0–100 的数值。"};const s=Number(a);return Number.isFinite(s)?s<0||s>100?{ok:!1,error:`照明调光目标值 ${s} 超出允许范围（0–100%）。`}:{ok:!0,value:s}:{ok:!1,error:`无效的照明调光目标值「${a}」，请输入 0–100 的数值。`}}if(e==="hvac.setpoint"){if(!a)return{ok:!1,error:"空调设定温度不能为空，请输入 16–32°C 的数值。"};const s=Number(a);return Number.isFinite(s)?s<16||s>32?{ok:!1,error:`空调设定温度 ${s}°C 超出允许范围（16–32°C）。`}:{ok:!0,value:s}:{ok:!1,error:`无效的空调设定温度「${a}」，请输入 16–32°C 的数值。`}}if(!a)return{ok:!1,error:`指令 ${e} 的目标值不能为空。`};const o=Number(a);return Number.isFinite(o)?{ok:!0,value:o}:{ok:!1,error:`指令 ${e} 的目标值「${a}」无效。`}}function pd(e,t){const a=e.floors.find(r=>r.id===t);if(!a)return t;const o=e.buildings.find(r=>r.id===a.buildingId);return[(o?e.projects.find(r=>r.id===o.projectId):void 0)?.name,o?.name,a.name].filter(Boolean).join(" / ")}function ud(e,t){const a=e.floors.find(s=>s.id===t);return a?e.buildings.find(s=>s.id===a.buildingId)?.projectId??"":""}function il(e,t){if(t.level==="floor"&&e.floors.some(o=>o.id===t.floorId)){const o=e.floors.find(i=>i.id===t.floorId),s=e.buildings.find(i=>i.id===o.buildingId);return{projectId:s?.projectId??"",scopeFloorIds:[o.id],defaultCreateFloorId:o.id,scopeLabel:[s?.name,o.name].filter(Boolean).join(" ")||o.name}}if(t.level==="building"&&e.buildings.some(o=>o.id===t.buildingId)){const o=e.buildings.find(r=>r.id===t.buildingId),s=e.floors.filter(r=>r.buildingId===o.id).map(r=>r.id);return{projectId:o.projectId,scopeFloorIds:s,defaultCreateFloorId:s[0]??"",scopeLabel:o.name}}if(t.level==="project"&&e.projects.some(o=>o.id===t.projectId)){const o=e.projects.find(i=>i.id===t.projectId),s=new Set(e.buildings.filter(i=>i.projectId===o.id).map(i=>i.id)),r=e.floors.filter(i=>s.has(i.buildingId)).map(i=>i.id);return{projectId:o.id,scopeFloorIds:r,defaultCreateFloorId:r[0]??"",scopeLabel:o.name}}return{projectId:"",scopeFloorIds:e.floors.map(o=>o.id),defaultCreateFloorId:"",scopeLabel:"全部项目"}}const Zo={projectId:"",calendar:{projectId:"",version:1,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:""},rules:[]};async function md(e,t,a){let o=sn();const s=Kn();let r=!1;const i=await t.getSpatialTree(),m=Na(i,a.scope);let g=il(m,o),v=g.projectId,c=g.scopeFloorIds,f=g.defaultCreateFloorId,$=g.scopeLabel,h=[],E=Zo,x=[];const b=new Map,d=new Set,y=new Map;function V(){d.clear(),y.forEach(Ve=>Ve()),y.clear()}let ee=0,de=!1,fe=!1,pe="",re="manual",B="balanced",le="all",oe=null,be="",se=!1,Ue="",Ze="",Z=!1,D=!1,ue="all",q=null,C="",W="";const J=t.mode==="demo",ve=new Set,We=new Map;let at=0,K="",me=J?[{id:"ov-hvac-01",name:"东侧实验区 FCU-01",reason:"现场手动设为 22.5°C（剩 2h 18m 自动释放）"}]:[];const $e=J?[{id:"cmd-1",at:"今日 12:15",source:"自动排程",device:"西侧办公区主照明",action:"调光 → 50%",status:"verified"},{id:"cmd-2",at:"今日 10:42",source:"条件联动",device:"东侧实验区 FCU-01",action:"节能设定 → 24.5°C",status:"overridden"},{id:"cmd-3",at:"今日 08:12",source:"自动排程",device:"当前楼层空调机组",action:"OSS 动态预冷启动",status:"verified"},{id:"cmd-4",at:"昨日 21:30",source:"自动排程",device:"西侧办公区 VAV-02",action:"夜间关停",status:"timeout"}]:[],ne=J?[{id:"cbm-fcu-01",name:"FCU 滤网清洗与风机轴承检查",equipment:"东侧实验区 FCU-01",runtimeHours:482,thresholdHours:500,enabled:!0,lastReset:"2026-09-14（CMMS 关单自动重置）"},{id:"cbm-vav-02",name:"VAV 执行器行程标定与风阀巡检",equipment:"西侧办公区 VAV-02",runtimeHours:310,thresholdHours:600,enabled:!0,lastReset:"2026-10-02（CMMS 关单自动重置）"}]:[];let G=[];function Y(){return f?b.get(f)??[]:[]}function ce(){return J?[{id:"sch-morning",name:"工作日早间预冷与公区启动",windowLabel:`周一至周五 ｜ ${E.calendar.workdayStart} – ${E.calendar.workdayEnd}（节假日跳过）`,scope:`${$} 全部空调与公区照明`,ossManaged:!0,startHour:8.5,endHour:18.5,enabled:!0},{id:"sch-noon",name:"午间办公区柔光节能（50%）",windowLabel:"周一至周五 ｜ 12:15 – 13:45",scope:`${$} 开放办公区照明`,ossManaged:!1,startHour:12.25,endHour:13.75,enabled:!0},{id:"sch-night",name:"夜间值守巡检与非必要回路关闭",windowLabel:`每日 ｜ ${E.calendar.nightGuardStart} – 次日 ${E.calendar.nightGuardEnd}`,scope:`${$} 非实验室区域`,ossManaged:!1,startHour:21.5,endHour:6.5,enabled:!0}]:[]}let Xe=[];async function ae(){const Ve=++ee,Be=[...c],Le=v;fe=!0,V();let R=!1;const[U,z,ke]=await Promise.all([Promise.allSettled(Be.map(O=>t.listScenes(O))),Le?t.getRuntimeSettings(Le).catch(()=>(R=!0,Zo)):Promise.resolve(Zo),Promise.allSettled(Be.map(O=>t.getFloorDevices(O)))]);if(de||Ve!==ee)return;ve.clear();const w=[];Le&&(z.projectId!==Le||z.rules.some(O=>O.projectId!==Le))&&(R=!0),at=U.filter(O=>O.status==="rejected").length,R&&w.push("项目策略读取失败");const P=new Map;U.forEach((O,xe)=>{const u=Be[xe];O.status==="fulfilled"&&a.scope.allowedZoneIds?.length&&ke[xe]?.status==="rejected"&&at++,O.status==="rejected"&&w.push(`${m.floors.find(ie=>ie.id===u)?.name??u} 场景读取失败`);const _=ke[xe],X=new Set(xa(_?.status==="fulfilled"?_.value:[],u,a.scope).map(ie=>ie.id));if(O.status==="fulfilled")for(const ie of O.value)ie.floorId!==u||a.scope.allowedZoneIds?.length&&!ie.actions.every(nt=>X.has(nt.deviceId))||P.has(ie.id)||P.set(ie.id,ie)}),h=Array.from(P.values()),E=R?Zo:z,pe=R?"":Le,b.clear();const Se=[];Be.forEach((O,xe)=>{const u=ke[xe];u?.status!=="fulfilled"&&(ve.add(O),w.push(`${m.floors.find(X=>X.id===O)?.name??O} 设备读取失败`));const _=u?.status==="fulfilled"?xa(u.value,O,a.scope):[];b.set(O,_),Se.push(..._)}),x=Se,K=w.join("；"),(!f||!Be.includes(f))&&(f=g.defaultCreateFloorId);const Oe=Y();G=[Wo(Oe[0])],Xe=ce(),fe=!1;for(const[O,xe]of We)Be.includes(xe.scene.floorId)?De(O,xe.scene.floorId,Ve):We.delete(O)}function De(Ve,Be,Le){const R=async U=>{const z=We.get(U);if(de||Le!==ee||!z||z.scene.floorId!==Be)return;const ke=++z.revision,w=()=>!de&&Le===ee&&We.get(U)===z&&z.revision===ke;try{const P=await t.getControlBatch(U);if(!w())return;if(P.batchId!==U)throw new Error("返回的回执批次不一致。");const Se=sl(P,z.scene),Oe=$e.find(O=>O.batchId===U);Oe&&(Oe.status=Se),oe?.batchId===U&&(oe=P),Se!=="pending"&&(We.delete(U),[...We.values()].some(O=>O.scene.floorId===Be)||(y.get(Be)?.(),y.delete(Be),d.delete(Be)))}catch(P){if(!w())return;W=P instanceof Error?P.message:"回执读取失败。"}we()};if(!y.has(Be)){const U=t.subscribeFloorEvents(Be,z=>{z.type==="control.receipt.updated"&&R(z.batchId)},()=>{d.delete(Be);for(const[z,ke]of We)ke.scene.floorId===Be&&R(z)},()=>{!de&&Le===ee&&(d.add(Be),we())});y.set(Be,U)}R(Ve)}await ae();function we(){if(os(e,we)||r&&s.deferWhileComposing(we))return;const Ve=be.trim().toLowerCase(),Be=Ve?h.filter(u=>`${u.name} ${u.description}`.toLowerCase().includes(Ve)):h,Le=E.rules.filter(u=>id.has(u.category)),R=le==="all"?Le:le==="cbm"?[]:Le.filter(u=>u.category===le),U=le==="all"||le==="cbm",z=ue==="issues"?$e.filter(u=>u.status!=="verified"):$e,ke=Ho.find(u=>u.id===B)??Ho[1],w=a.scope.canControlDevices,P=a.scope.canEditScenes,Se=a.scope.canEditSettings,Oe=a.scope.activeOverrides.find(u=>u.module==="settings"&&u.status==="active");Ca(e,"scenes",{scrollContext:[re,o],body:`
          <div class="pacom-workspace-tools">
            ${s.render({placement:"content",tree:m,session:a,scope:o,isOpen:r})}
            <div class="pacom-workspace-actions">
              ${re==="rules"?Se?Oe?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>':""}
              ${J?`<button type="button" class="pacom-badge ${me.length>0?"pacom-badge--warning":"pacom-badge--online"}" style="border:0; cursor:pointer; height:26px; padding:0 10px;" data-toggle-overrides="1" title="安全优先级：人工覆盖 > 快捷场景 > 条件联动 > 排程与节能">
                ${me.length>0?`人工覆盖中：${me.length} 台 ${Ce("chevron-down",12)}`:`全部自动托管 ${Ce("check",12)}`}
              </button>`:""}
              <button type="button" class="pacom-btn ${D?"pacom-btn--primary":""}" data-toggle-cmdlog="1">执行日志（${$e.length}）</button>
              ${re==="manual"?`<button class="pacom-btn pacom-btn--primary" data-toggle-create="1" ${P?"":"disabled"}>${se?"收起表单":"+ 新建场景"}</button>`:re==="schedule_oss"?'<button class="pacom-btn" data-go-settings="1">调整工作日历 →</button>':""}
            </div>
        ${Z?`
            <div class="pacom-briefing-pop" style="width:380px;" role="dialog" aria-label="人工覆盖设备管理">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <div>
                  <strong role="heading" aria-level="2" style="font-size:14px;">人工覆盖中设备<span class="pacom-heading-count">（${me.length}）</span></strong>
                  <div class="pacom-row-sub">自动排程与节能策略已暂停，释放后恢复托管</div>
                </div>
                <button type="button" class="pacom-drawer-close" data-toggle-overrides="1" aria-label="关闭">${Ce("x",16)}</button>
              </div>
              ${me.length===0?'<div class="pacom-info-banner">当前无人工覆盖设备，所有可控设备均按自动策略运行。</div>':me.map(u=>`
                        <div class="pacom-receipt-item">
                          <div>
                            <div style="font-weight:500; font-size:13px;">${n(u.name)}</div>
                            <div class="pacom-row-sub">${n(u.reason)}</div>
                          </div>
                          <button type="button" class="pacom-btn" data-release-one="${n(u.id)}" ${w?"":"disabled"}>恢复自动</button>
                        </div>`).join("")}
              ${me.length>0?`<button type="button" class="pacom-btn pacom-btn--primary" data-release-all-overrides="1" ${w?"":"disabled"}>一键全部恢复自动策略</button>`:""}
            </div>`:""}

          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="场景分类">
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${re==="manual"}" data-scene-tab="manual">快捷场景${at===0?`（${h.length}）`:at<c.length?`（已读 ${h.length}）`:""}</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${re==="schedule_oss"}" data-scene-tab="schedule_oss">排程与节能</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${re==="rules"}" data-scene-tab="rules">条件联动（${Le.length+ne.length}）</button>
          </nav>

        ${D?`
            <aside class="pacom-drawer-side" role="dialog" aria-label="策略指令执行流水">
              <div style="padding:14px 18px; border-bottom:var(--hw) solid var(--pacom-border-subtle); display:flex; justify-content:space-between; align-items:center; gap:8px;">
                <div>
                  <strong role="heading" aria-level="2" style="font-size:15px;">策略执行日志（Viewing Commands）</strong>
                  <div class="pacom-row-sub">自动排程、联动与场景下发的实时回读流水</div>
                </div>
                <button type="button" class="pacom-drawer-close" data-toggle-cmdlog="1" aria-label="关闭执行日志">${Ce("x",16)}</button>
              </div>
              <div style="padding:10px 18px; border-bottom:var(--hw) solid var(--pacom-border-subtle); display:flex; justify-content:space-between; align-items:center;">
                <div class="pacom-tabs">
                  <button class="pacom-tab" aria-selected="${ue==="all"}" data-log-filter="all">全部（${$e.length}）</button>
                  <button class="pacom-tab" aria-selected="${ue==="issues"}" data-log-filter="issues">异常与被覆盖</button>
                </div>
                <span class="pacom-row-sub">共 ${z.length} 条</span>
              </div>
              ${!J&&!z.length?'<p class="pacom-row-sub">本次访问尚无符合条件的执行记录。</p>':""}
              <div style="flex:1; overflow-y:auto; padding:12px 18px; display:flex; flex-direction:column; gap:8px;">
                ${z.map(u=>`
                    <div class="pacom-receipt-item" style="align-items:flex-start;">
                      <div style="display:flex; flex-direction:column; gap:2px;">
                        <div style="display:flex; align-items:center; gap:6px;">
                          <strong style="font-size:13px;">${n(u.device)}</strong>
                          <span class="pacom-badge pacom-badge--neutral">${n(u.source)}</span>
                        </div>
                        <span class="pacom-row-sub">${n(u.action)} ｜ ${n(u.at)}</span>
                      </div>
                      <span class="pacom-badge ${u.status==="verified"?"pacom-badge--online":u.status==="pending"?"pacom-badge--accent":u.status==="overridden"?"pacom-badge--warning":"pacom-badge--critical"}">
                        ${u.status==="verified"?"回读确认":u.status==="pending"?"等待回读":u.status==="overridden"?"覆盖跳过":"执行异常/超时"}
                      </span>
                    </div>`).join("")}
              </div>
            </aside>`:""}

        <div class="pacom-content-page">
          ${C?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${n(C)}</span></div>`:""}
          ${d.size?'<div class="pacom-alert-banner" role="status">场景回执连接已中断，重连后核对未完成的设备。</div>':""}
          ${K?`<div class="pacom-alert-banner" role="status">${n(K)} <button class="pacom-btn" data-retry-scenes>重新读取</button></div>`:""}
          ${W?`<div class="pacom-alert-banner">${n(W)}</div>`:""}

          ${re==="manual"?`
              ${oe?`
                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <div style="display:flex; align-items:center; gap:8px;">
                        <h2 class="pacom-section-title">最近执行逐设备回执</h2>
                        <span class="pacom-badge pacom-badge--accent">批次 ${n(oe.batchId)}</span>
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
                            ${oe.receipts.map(u=>`
                                <tr>
                                  <td><code style="font-size:12px;">${n(u.deviceId)}</code></td>
                                  <td>${n(u.command)}</td>
                                  <td>${n(String(u.targetValue))}${u.errorMessage?`<div class="pacom-row-sub" style="color:var(--pacom-status-critical);">${n(u.errorMessage)}</div>`:""}</td>
                                  <td>
                                    <span class="pacom-badge ${u.status==="verified_success"?"pacom-badge--online":u.status==="timeout"?"pacom-badge--critical":"pacom-badge--accent"}">${n(u.status)}</span>
                                  </td>
                                </tr>`).join("")}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </section>`:""}

              ${se?(()=>{const u=Y();return`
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
                                <option value="" disabled ${f?"":"selected"}>选择目标楼层</option>
                                ${c.map(_=>`<option value="${n(_)}" ${_===f?"selected":""}>${n(pd(m,_))}</option>`).join("")}
                              </select>
                            </div>
                          </div>`:""}
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">场景名称与说明</span>
                          <span class="pacom-setting-desc">例如「实验区午休调光」「重要来访接待模式」</span>
                        </div>
                        <div class="pacom-setting-control" style="width:min(460px,100%); gap:8px;">
                          <input class="pacom-input" name="name" value="${n(Ue)}" placeholder="场景名称" required />
                          <input class="pacom-input" name="description" value="${n(Ze)}" placeholder="联动效果说明" required />
                        </div>
                      </div>
                      <div class="pacom-setting-row" style="flex-direction:column; align-items:stretch; gap:8px;">
                        <div style="display:flex; justify-content:space-between; align-items:center;">
                          <span class="pacom-setting-title">联动动作列表（${G.length} 条）</span>
                          <button type="button" class="pacom-btn" data-add-draft-action="1" ${fe||u.length===0?"disabled":""}>+ 添加动作行</button>
                        </div>
                        ${u.length===0?'<div class="pacom-info-banner">当前目标楼层暂无可控设备，无法添加场景动作。</div>':G.map((_,X)=>{const ie=u.find(it=>it.id===_.deviceId)??u[0],nt=or(ie);return`
                            <div class="pacom-scene-action-fields">
                              <select class="pacom-select" name="draftDevice-${X}" data-draft-dev="${X}" aria-label="目标设备" ${fe?"disabled":""}>
                                ${u.map(it=>`<option value="${n(it.id)}" ${it.id===_.deviceId?"selected":""}>${n(it.name)}</option>`).join("")}
                              </select>
                              <select class="pacom-select" name="draftCommand-${X}" data-draft-cmd="${X}" aria-label="执行指令" ${fe?"disabled":""}>
                                ${nt.map(it=>`<option value="${it.value}" ${_.command===it.value?"selected":""}>${n(it.label)}</option>`).join("")}
                              </select>
                              <input class="pacom-input" name="draftTargetValue-${X}" data-draft-val="${X}" value="${n(_.targetValue)}" placeholder="目标值" aria-label="目标值" ${fe?"disabled":""} />
                              <button type="button" class="pacom-btn pacom-btn--ghost" data-del-draft-action="${X}" ${G.length<=1?"disabled":""}>移除</button>
                            </div>`}).join("")}
                      </div>
                      <div class="pacom-setting-row" style="justify-content:flex-end;">
                        <button class="pacom-btn" type="button" data-toggle-create="1">取消</button>
                        <button class="pacom-btn pacom-btn--primary" type="submit" ${!P||fe||!f||u.length===0?"disabled":""}>保存场景</button>
                      </div>
                    </form>
                  </section>`})():""}

              <div class="pacom-table-toolbar" style="padding:0; border:0;">
                <input class="pacom-input" name="sceneSearch" style="max-width:300px;" data-scene-search placeholder="搜索快捷场景名称或说明…" value="${n(be)}" aria-label="搜索快捷场景" />
                <span class="pacom-row-sub">${at?"已读取的场景":`共 ${Be.length} 个一键场景`}</span>
              </div>

              <div class="pacom-scene-grid">
                ${Be.length===0?`<div class="pacom-card" style="grid-column:1/-1;"><div class="pacom-empty-state"><strong>${at?"当前范围的场景尚未读全":"暂无匹配场景"}</strong><span>可清空搜索条件或点击右上角新建快捷场景。</span></div></div>`:Be.map(u=>{const _=ld(u),X=u.actions.slice(0,3).map(ie=>{const nt=x.find(It=>It.id===ie.deviceId)?.name.replace(/^东侧实验区\s*|^西侧办公区\s*/,"")??ie.deviceId,it=ie.command==="lighting.dimming"?`亮度 ${ie.targetValue}%`:ie.command==="hvac.setpoint"?`设温 ${ie.targetValue}°C`:ie.targetValue?"开启":"关闭";return`<span class="pacom-badge pacom-badge--neutral">${n(nt)} → ${n(it)}</span>`}).join("");return`
                            <section class="pacom-card" style="gap:10px;">
                              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                                <strong role="heading" aria-level="2" style="font-size:15px;">${n(u.name)}</strong>
                                <div style="display:flex; gap:4px; flex-wrap:wrap;">
                                  ${_.map(ie=>`<span class="pacom-badge pacom-badge--accent">${n(ie)}</span>`).join("")}
                                  <span class="pacom-badge pacom-badge--neutral">${u.actions.length} 动作</span>
                                </div>
                              </div>
                              <p style="margin:0; font-size:13px; color:var(--pacom-text-secondary); line-height:20px;">${n(u.description)}</p>
                              <div style="display:flex; gap:6px; flex-wrap:wrap;">${X}</div>
                              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle); margin-top:auto;">
                                <div class="pacom-row-sub">
                                  最近执行：${n(u.lastExecutedAt?u.lastExecutedAt.slice(5,16).replace("T"," "):"尚未执行")}
                                </div>
                                <button class="pacom-btn pacom-btn--primary" data-exec-scene="${n(u.id)}" ${w?"":"disabled"}>一键执行</button>
                              </div>
                            </section>`}).join("")}
              </div>`:re==="schedule_oss"?J?`
                <div class="pacom-kpi-strip pacom-kpi-strip--3" role="region" aria-label="优化启停运行状态">
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">当前优化启停模式</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${ke.title}</div>
                    <span class="pacom-kpi-delta">${ke.estSaving}</span>
                  </div>
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">明日预测预启动时刻</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${ke.predictedStart}</div>
                    <span class="pacom-kpi-delta">结合室外气象与热惯性动态计算</span>
                  </div>
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">本周累计节省运行工时</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${ke.savedHours}</div>
                    <span class="pacom-kpi-delta">当前人工覆盖挂起：${me.length} 台</span>
                  </div>
                </div>

                <section class="pacom-section">
                  <div class="pacom-section-head">
                    <h2 class="pacom-section-title">智能启停节能策略（OSS）</h2>
                    <span class="pacom-row-sub">作用于下方标记为「OSS 托管」的排程</span>
                  </div>
                  <div class="pacom-mode-grid">
                    ${Ho.map(u=>`
                      <button type="button" class="pacom-mode-card" aria-pressed="${B===u.id}" data-oss-mode="${u.id}" ${w?"":"disabled"}>
                        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                          <strong role="heading" aria-level="3" style="font-size:15px;">${u.title}</strong>
                          <span class="pacom-badge ${B===u.id?"pacom-badge--online":"pacom-badge--neutral"}">${B===u.id?"当前生效":u.badge}</span>
                        </div>
                        <span class="pacom-setting-desc">${u.desc}</span>
                        <span class="pacom-row-sub" style="margin-top:4px; color:var(--pacom-text-primary); font-weight:500;">${u.estSaving}</span>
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
                          ${Xe.map(u=>`
                              <tr>
                                <td>
                                  <div style="font-weight:500; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                    <span>${n(u.name)}</span>
                                    ${u.ossManaged?'<span class="pacom-badge pacom-badge--accent">OSS 托管</span>':""}
                                  </div>
                                  <div class="pacom-row-sub">${n(u.windowLabel)}</div>
                                </td>
                                <td>${rd(u.startHour,u.endHour,u.enabled)}</td>
                                <td><span class="pacom-row-sub">${n(u.scope)}</span></td>
                                <td>
                                  <div style="display:flex; justify-content:flex-end; align-items:center; gap:8px;">
                                    <span class="pacom-row-sub">${u.enabled?"已启用":"已暂停"}</span>
                                    <button
                                      type="button"
                                      class="pacom-switch"
                                      role="switch"
                                      aria-checked="${u.enabled}"
                                      aria-label="切换排程 ${n(u.name)}"
                                      data-toggle-schedule="${n(u.id)}"
                                      ${w?"":"disabled"}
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
                      ${["all","lighting","hvac","alarm_rules","cbm"].map(u=>{const _=u==="all"?"全部":nl[u]??u,X=u==="all"?Le.length+ne.length:u==="cbm"?ne.length:Le.filter(ie=>ie.category===u).length;return`
                            <button type="button" class="pacom-count-pill" aria-pressed="${le===u}" data-rule-cat="${u}">
                              <span>${_}</span><span class="pacom-count-num">${X}</span>
                            </button>`}).join("")}
                    </div>
                  </div>
                  <div class="pacom-settings-card">
                    ${R.map(u=>{const _=q===u.id;return`
                          <div class="pacom-setting-row" style="flex-direction:column; align-items:stretch; gap:10px;">
                            <div style="display:flex; align-items:center; justify-content:space-between; gap:16px; flex-wrap:wrap;">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">
                                  <span class="pacom-badge pacom-badge--accent">${n(nl[u.category]??u.category)}</span>
                                  <span>${n(u.name)}</span>
                                  <span class="pacom-badge pacom-badge--neutral">v${u.version}</span>
                                </span>
                                <span class="pacom-setting-desc">${n(u.summary)} ｜ 范围：${n(u.scopeLabel)} ｜ 回执：${n(u.receiptSummary??"暂无回执")}</span>
                              </div>
                              <div class="pacom-setting-control">
                                <button type="button" class="pacom-btn pacom-btn--ghost" data-expand-rule="${n(u.id)}">${_?"收起逻辑":"查看逻辑"}</button>
                                <span class="pacom-row-sub">${u.enabled?"已启用":"已停用"}</span>
                                <button
                                  type="button"
                                  class="pacom-switch"
                                  role="switch"
                                  aria-checked="${u.enabled?"true":"false"}"
                                  aria-label="切换 ${n(u.name)}"
                                  data-toggle-strategy-rule="${n(u.id)}"
                                  data-rule-ver="${u.version}"
                                  data-rule-next="${!u.enabled}"
                                  ${Se?"":"disabled"}
                                >
                                  <span class="pacom-switch-thumb"></span>
                                </button>
                              </div>
                            </div>
                            ${_?`
                                <div class="pacom-control-box" style="gap:6px; font-size:12px;">
                                  ${J?`<div><strong>IF 触发条件：</strong>${u.category==="hvac"?"室外气象/室内 CO₂ 连续 10 分钟超出舒适基线":u.category==="lighting"?"功能区连续 15 分钟无人占用且照度 > 350 lx":"监测点连续 3 个心跳周期越限或断流"}</div>
                                  <div><strong>THEN 执行动作：</strong>自动下发边界内节能指令并等待网关逐设备回读（人工覆盖状态自动跳过）</div>`:`<div>${n(u.summary)}</div>`}
                                  <div class="pacom-row-sub">作用范围：${n(u.scopeLabel)} ｜ 当前版本：v${u.version} ｜ 最近同步：${n(u.receiptSummary??"暂无回执")}</div>
                                </div>`:""}
                          </div>`}).join("")}
                    ${U?ne.map(u=>{const _=Math.min(100,Math.round(u.runtimeHours/u.thresholdHours*100));return`
                                <div class="pacom-setting-row">
                                  <div class="pacom-setting-meta" style="gap:6px;">
                                    <span class="pacom-setting-title">
                                      <span class="pacom-badge pacom-badge--online">工时维保 CBM</span>
                                      <span>${n(u.name)}</span>
                                      <span class="pacom-badge ${_>=90?"pacom-badge--warning":"pacom-badge--neutral"}">${u.runtimeHours} / ${u.thresholdHours} h（${_}%）</span>
                                    </span>
                                    <div class="pacom-progress-track" style="max-width:340px;">
                                      <div class="pacom-progress-fill" style="width:${_}%; background:${_>=90?"var(--pacom-status-warning)":"var(--pacom-status-online)"};"></div>
                                    </div>
                                    <span class="pacom-setting-desc">绑定设备：${n(u.equipment)} ｜ 上次重置：${n(u.lastReset)}</span>
                                  </div>
                                  <div class="pacom-setting-control">
                                    <span class="pacom-row-sub">${u.enabled?"监测中":"已停用"}</span>
                                    <button type="button" class="pacom-switch" role="switch" aria-checked="${u.enabled}" data-toggle-cbm="${n(u.id)}" aria-label="切换 ${n(u.name)}" ${Se?"":"disabled"}>
                                      <span class="pacom-switch-thumb"></span>
                                    </button>
                                  </div>
                                </div>`}).join(""):""}
                  </div>
                </section>`}
        </div>
    `}),s.bind(e,{onToggle:()=>{r=!r,we(),r&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{r=!1},onPick:u=>{o=u,r=!1,g=il(m,u),v=g.projectId,c=g.scopeFloorIds,f=g.defaultCreateFloorId,$=g.scopeLabel,oe=null,J||($e.length=0),We.clear(),K="",C="",W="",fe=!0,we(),ae().then(()=>we())}}),e.querySelectorAll("[data-scene-tab]").forEach(u=>{u.addEventListener("click",()=>{re=u.dataset.sceneTab??"manual",C="",we()})}),e.querySelectorAll("[data-toggle-overrides]").forEach(u=>{u.addEventListener("click",()=>{Z=!Z,we()})}),e.querySelector("[data-release-all-overrides]")?.addEventListener("click",()=>{w&&(me=[],C="已释放全部人工覆盖设备，自动节能策略已恢复托管。",we())}),e.querySelectorAll("[data-release-one]").forEach(u=>{u.addEventListener("click",()=>{if(!w)return;const _=u.dataset.releaseOne;me=me.filter(X=>X.id!==_),C="已恢复该设备的自动策略托管。",we()})}),e.querySelectorAll("[data-toggle-cmdlog]").forEach(u=>{u.addEventListener("click",()=>{D=!D,we()})}),e.querySelectorAll("[data-log-filter]").forEach(u=>{u.addEventListener("click",()=>{ue=u.dataset.logFilter??"all",we()})}),e.querySelector("[data-close-batch]")?.addEventListener("click",()=>{oe=null,we()}),e.querySelector("[data-go-settings]")?.addEventListener("click",()=>{window.location.hash="#settings"}),e.querySelectorAll("[data-oss-mode]").forEach(u=>{u.addEventListener("click",()=>{if(!w)return;const _=u.dataset.ossMode;if(!_)return;B=_;const X=Ho.find(ie=>ie.id===_);C=`已切换至「${X?.title??_}」模式（明日预测启动 ${X?.predictedStart??""}）。`,we()})}),e.querySelectorAll("[data-toggle-schedule]").forEach(u=>{u.addEventListener("click",()=>{if(!w)return;const _=u.dataset.toggleSchedule,X=Xe.find(ie=>ie.id===_);X&&(X.enabled=!X.enabled,C=`排程「${X.name}」已${X.enabled?"恢复启用":"临时暂停"}。`,we())})}),e.querySelectorAll("[data-rule-cat]").forEach(u=>{u.addEventListener("click",()=>{le=u.dataset.ruleCat??"all",we()})}),e.querySelectorAll("[data-expand-rule]").forEach(u=>{u.addEventListener("click",()=>{const _=u.dataset.expandRule??null;q=q===_?null:_,we()})}),e.querySelectorAll("[data-toggle-cbm]").forEach(u=>{u.addEventListener("click",()=>{if(!Se)return;const _=ne.find(X=>X.id===u.dataset.toggleCbm);_&&(_.enabled=!_.enabled,C=`工时维保规则「${_.name}」已${_.enabled?"启用":"停用"}。`,we())})}),e.querySelectorAll("[data-toggle-strategy-rule]").forEach(u=>{u.addEventListener("click",async()=>{const _=v,X=ee,ie=u.dataset.toggleStrategyRule,nt=E.rules.find(it=>it.id===ie&&it.projectId===_);if(!(!Se||!nt||fe||pe!==_||o.level==="all-projects")){W="";try{if(await t.toggleRuntimeRule(nt.id,u.dataset.ruleNext==="true",nt.version),de||X!==ee)return;const it=await t.getRuntimeSettings(_);if(de||X!==ee)return;if(it.projectId!==_||it.rules.some(It=>It.projectId!==_))throw new Error("返回的规则范围与当前项目不一致。");E=it,C="条件联动规则已更新。"}catch(it){if(de||X!==ee)return;W=it instanceof Error?it.message:String(it)}we()}})}),e.querySelectorAll("[data-toggle-create]").forEach(u=>{u.addEventListener("click",()=>{!P&&!se||(se=!se,we())})}),e.querySelector("[data-create-floor]")?.addEventListener("change",u=>{const _=u.currentTarget.value;if(c.includes(_)){f=_;const X=Y();G=[Wo(X[0])],W="",we()}});const O=e.querySelector('[data-role="new-scene-form"]');O?.querySelector('input[name="name"]')?.addEventListener("input",u=>{Ue=u.currentTarget.value}),O?.querySelector('input[name="description"]')?.addEventListener("input",u=>{Ze=u.currentTarget.value}),e.querySelector("[data-add-draft-action]")?.addEventListener("click",()=>{if(!P||fe)return;const u=Y();G.push(Wo(u[0])),we()}),e.querySelectorAll("[data-del-draft-action]").forEach(u=>{u.addEventListener("click",()=>{if(!P)return;const _=Number(u.dataset.delDraftAction);G.length>1&&(G.splice(_,1),we())})}),e.querySelectorAll("[data-draft-dev]").forEach(u=>{u.addEventListener("change",()=>{if(!P)return;const _=G[Number(u.dataset.draftDev)];if(!_)return;_.deviceId=u.value;const X=Y().find(ie=>ie.id===u.value);if(X&&!ol(X,_.command).ok){const ie=Wo(X);_.command=ie.command,_.targetValue=ie.targetValue}we()})}),e.querySelectorAll("[data-draft-cmd]").forEach(u=>{u.addEventListener("change",()=>{if(!P)return;const _=G[Number(u.dataset.draftCmd)];_&&(_.command=u.value)})}),e.querySelectorAll("[data-draft-val]").forEach(u=>{u.addEventListener("change",()=>{if(!P)return;const _=G[Number(u.dataset.draftVal)];_&&(_.targetValue=u.value)})});const xe=e.querySelector("[data-scene-search]");Pa(xe,u=>{const _=u.currentTarget,X=_.selectionStart??_.value.length;be=_.value,we();const ie=e.querySelector("[data-scene-search]");ie&&(ie.focus(),ie.setSelectionRange(X,X))}),e.querySelector("[data-retry-scenes]")?.addEventListener("click",()=>void ae().then(we)),e.querySelectorAll("[data-exec-scene]").forEach(u=>{u.addEventListener("click",async()=>{if(!w)return;W="";const _=h.find(ie=>ie.id===u.dataset.execScene),X=ee;try{if(!_||fe||ve.has(_.floorId)||u.disabled)return;u.disabled=!0;const ie=await t.executeScene(_.id);if(de||X!==ee)return;const nt=sl(ie,_);nt==="pending"&&(We.set(ie.batchId,{scene:_,revision:0}),De(ie.batchId,_.floorId,X)),oe=ie,_.lastExecutedAt=ie.createdAt,$e.unshift({id:`cmd-${Date.now()}`,batchId:oe.batchId,at:"刚刚",source:"快捷场景",device:_?.name??"快捷场景",action:`${oe.receipts.length} 台设备联动下发`,status:nt}),we()}catch(ie){if(de||X!==ee)return;W=ie instanceof Error?ie.message:String(ie),we()}})}),e.querySelector('[data-role="new-scene-form"]')?.addEventListener("submit",async u=>{if(u.preventDefault(),!P||fe)return;const _=new FormData(u.currentTarget);Ue=String(_.get("name")??Ue),Ze=String(_.get("description")??Ze),W="";const X=f,ie=X?ud(m,X):"";if(!ie||!X||!c.includes(X)){W="当前无可用的已授权项目或楼层，无法创建场景。",we();return}const nt=Y(),it=[];for(let It=0;It<G.length;It++){const yt=G[It];if(!yt.deviceId){W=`第 ${It+1} 条动作未选择有效目标设备。`,we();return}const Pe=nt.find(je=>je.id===yt.deviceId);if(!Pe||Pe.floorId&&Pe.floorId!==X){W=`第 ${It+1} 条动作的目标设备不属于当前目标楼层，请重新选择。`,we();return}const _e=ol(Pe,yt.command);if(!_e.ok){W=`第 ${It+1} 条动作指令与设备能力不匹配：${_e.error}`,we();return}const Ke=dd(yt.command,yt.targetValue);if(!Ke.ok){W=`第 ${It+1} 条动作参数无效：${Ke.error}`,we();return}it.push({deviceId:yt.deviceId,command:yt.command,targetValue:Ke.value})}try{await t.createScene({projectId:ie,floorId:X,name:Ue,description:Ze,actions:it}),Ue="",Ze="",await ae(),se=!1,C=`快捷场景已保存（共绑定 ${it.length} 条联动动作）。`,we()}catch(It){W=It instanceof Error?It.message:String(It),we()}})}we();const Qe=()=>{de||(de=!0,window.removeEventListener("hashchange",Qe),ee+=1,V())};return window.addEventListener("hashchange",Qe,{once:!0}),Qe}function fd(e){return`<section class="pacom-settings-card pacom-project-directory" aria-label="可访问项目">
    <h3 class="pacom-section-title">项目 <span>${e.projects.length}</span></h3>
    ${e.projects.map(t=>{const a=e.buildings.filter(o=>o.projectId===t.id);return`<button type="button" class="pacom-project-directory-row" data-global-space-pick="project:${n(t.id)}">
        <span><strong>${n(t.name)}</strong><small>${n([...new Set([t.province,t.city].filter(Boolean))].join(""))}</small></span>
        <span>${a.length} 栋可见楼宇 ${Ce("chevron-right",16)}</span></button>`}).join("")}
  </section>`}const ll={calendar:{label:"工作时间",icon:"calendar",subtitle:"配置工作日作息时段、夜间值守窗口、法定节假日跳过与特殊例外日期。"},energy_weather:{label:"能耗计费",icon:"zap",subtitle:"维护室外气象数据源、计费与能效面积、电价计费模式及区域电网碳排放因子。"},guardrails:{label:"控制参数",icon:"shield-check",subtitle:"设定空调温区安全限值、人工覆盖自动释放时长、指令回读超时及默认参数模板。"},notifications:{label:"消息通知",icon:"bell",subtitle:"管理每日晨间简报、夜间静默免打扰、按工作组分流推送及超时自动派单规则。"}};function co(e,t){return e.length===0?'<div class="pacom-empty-state"><strong>暂无关联策略项</strong><span>当前分类下尚未绑定后台规则。</span></div>':e.map(a=>`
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
      </div>`).join("")}async function vd(e,t,a){let o="calendar",s=sn();const r=Kn();let i=!1;const m=Na(await t.getSpatialTree(),a.scope);function g(ue){return ue.level!=="all-projects"&&m.projects.some(q=>q.id===ue.projectId)?ue.projectId:""}function v(ue=""){return{projectId:ue,calendar:{projectId:ue,version:1,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:""},rules:[]}}function c(ue){const q=m.projects.find(at=>at.id===ue)?.name??"当前项目",W=m.buildings.filter(at=>at.projectId===ue)[0],J=W?m.floors.find(at=>at.buildingId===W.id):void 0,ve=W?`${q} / ${W.name}`:q,We=W&&J?`${W.name} ${J.name}`:ve;return[{id:"nr-1",groupName:"暖通运维组",scope:ve,severity:"严重与重要",channels:"短信 + 站内",enabled:!0},{id:"nr-2",groupName:"强电照明组",scope:We,severity:"仅严重告警",channels:"站内 + 邮件",enabled:!0},{id:"nr-3",groupName:"园区物业值班组",scope:`${q}（全项目）`,severity:"全部告警",channels:"站内横幅",enabled:!0}]}let f=g(s),$="",h=0,E=!1,x="",b=v(""),d=b.calendar.workdayStart,y=b.calendar.workdayEnd,V=!0,ee=[];const de=[{id:"sd-1",date:"2026-11-28",label:"实验室周末科研加班",mode:"保持工作日工况"}];let fe="flat";const pe=t.mode!=="demo",re={weatherSource:"regional_station",billingArea:"34656.3",tariffYuan:"0.86",tariffPeak:"1.18",tariffFlat:"0.78",tariffValley:"0.36",carbonFactor:"0.5271"},B={minTemp:"20",maxTemp:"27",overrideAutoRelease:"4h",readbackTimeoutSec:"10"},le={enabled:!0,delayMin:"15",defaultGroup:"暖通运维组",deduplicate:!0},oe={dailyDigest:!0,dailyDigestTime:"08:30",quietHours:!0};let be=c(f),se="",Ue="";async function Ze(ue,q=!0){const C=++h;if(f=ue,$="",E=!!ue,x="",ee=[],se="",Ue="",be=c(ue),!ue){b=v(""),d=b.calendar.workdayStart,y=b.calendar.workdayEnd,E=!1,D();return}q&&D();try{const W=await t.getRuntimeSettings(ue);if(C!==h||f!==ue)return;b={...W,projectId:ue,calendar:{...W.calendar,projectId:ue}},$=ue,d=b.calendar.workdayStart,y=b.calendar.workdayEnd,E=!1,D()}catch(W){if(C!==h||f!==ue)return;const J=fa(W);$="",b=v(""),E=!1,x=J.status==="forbidden"?"当前账号无权查看该项目运行设置（403）":`运行设置加载失败：${J.detail}`,D()}}function Z(){return`
      <nav class="pacom-unified-rail" aria-label="运行设置菜单">
          ${["calendar","energy_weather","guardrails","notifications"].map(q=>{const C=ll[q];return`
                <button type="button" class="pacom-unified-item" aria-current="${o===q}" data-stab="${q}">
                  ${Ce(C.icon,16)}
                  <span>${C.label}</span>
                </button>`}).join("")}
      </nav>
    `}function D(){if(i&&r.deferWhileComposing(D))return;const ue=!!f&&!E&&!x&&$===f&&b.projectId===f,q=a.scope.canEditSettings&&ue,C=a.scope.activeOverrides.find(K=>K.module==="settings"&&K.status==="active"),W=m.projects.find(K=>K.id===f)?.name??"当前项目",J=ue?b.rules.filter(K=>K.category==="weather_area"):[],ve=ue?b.rules.filter(K=>K.category==="metering_carbon"):[],We=ue?b.rules.filter(K=>K.category==="templates"):[],at=ll[o];Ca(e,"settings",{scrollContext:[o,f,s],menu:Z(),status:E?'<span class="pacom-badge pacom-badge--neutral">正在加载…</span>':a.scope.canEditSettings?C?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>',body:`
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head">
                <h2 class="pacom-unified-title">${at.label}</h2>
                <p class="pacom-unified-subtitle">${at.subtitle}</p>
              </div>
              ${r.render({placement:"content",tree:m,session:a,scope:s,maxGranularity:"project",isOpen:i})}
              ${C?`<div class="pacom-banner pacom-banner--ok">
                      <div class="pacom-banner-text">
                        <span class="pacom-banner-title">临时提权生效中（运行设置 ｜ ${C.durationHours}h）</span>
                        <span class="pacom-banner-sub">审批人：${n(C.approvedBy)} ｜ 到期自动收回：${n(C.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${n(C.reason)}</span>
                      </div>
                    </div>`:""}
              ${se?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${n(se)}</span></div>`:""}
              ${x?`<div class="pacom-alert-banner">${n(x)}</div>`:""}
              ${Ue?`<div class="pacom-alert-banner">${n(Ue)}</div>`:""}

              ${f?o==="calendar"?`
                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">工作时间与夜间值守基准</h2>
                      <span class="pacom-badge pacom-badge--neutral">${ue?`版本 v${b.calendar.version}`:E?"加载中…":"未就绪"}</span>
                    </div>
                    <div class="pacom-settings-card">
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">工作日上班 / 下班时间</span>
                          <span class="pacom-setting-desc">驱动「场景 → 排程与节能」早间预冷及公区照明启停；晚于 21:30 将自动提示交叠冲突</span>
                        </div>
                        <div class="pacom-setting-control">
                          <input class="pacom-input" name="calWorkdayStart" style="width:116px;" type="time" data-cal-start value="${n(d)}" aria-label="工作日上班时间" ${q?"":"disabled"} />
                          <span class="pacom-row-sub">至</span>
                          <input class="pacom-input" name="calWorkdayEnd" style="width:116px;" type="time" data-cal-end value="${n(y)}" aria-label="工作日下班时间" ${q?"":"disabled"} />
                        </div>
                      </div>
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">夜间值守巡检窗口（服务端下发）</span>
                          <span class="pacom-setting-desc">当前日历接口仅保存工作日起止时间，夜间值守窗口按服务端回读展示。</span>
                        </div>
                        <div class="pacom-setting-control">
                          <input class="pacom-input" name="calNightGuardStart" style="width:116px;" type="time" data-night-start value="${n(b.calendar.nightGuardStart)}" aria-label="夜间值守开始" disabled />
                          <span class="pacom-row-sub">至次日</span>
                          <input class="pacom-input" name="calNightGuardEnd" style="width:116px;" type="time" data-night-end value="${n(b.calendar.nightGuardEnd)}" aria-label="夜间值守结束" disabled />
                        </div>
                      </div>
${pe?'<div class="pacom-row-sub">节假日与例外日期尚未接入。</div>':`                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">自动跳过中国法定节假日</span>
                          <span class="pacom-setting-desc">节假日期间自动挂起工作日早间启动排程，避免无人空转耗能</span>
                        </div>
                        <div class="pacom-setting-control">
                          <span class="pacom-row-sub">${V?"已开启":"已关闭"}</span>
                          <button type="button" class="pacom-switch" role="switch" aria-checked="${V}" data-toggle-holiday="1" aria-label="自动跳过法定节假日" ${q?"":"disabled"}>
                            <span class="pacom-switch-thumb"></span>
                          </button>
                        </div>
                      </div>
`}
                      <div class="pacom-setting-row" style="justify-content:flex-end;">
                        <button class="pacom-btn" data-preview-impact="1" ${ue?"":"disabled"}>预览受影响规则</button>
                        <button class="pacom-btn pacom-btn--primary" data-save-cal="1" ${q?"":"disabled"}>保存并校验版本</button>
                      </div>
                    </div>
                  </section>

${pe?"":`                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">特殊例外日期（加班 / 接待覆盖默认日历）</h2>
                      <span class="pacom-row-sub">共 ${de.length} 条</span>
                    </div>
                    <div class="pacom-settings-card">
                      ${de.map(K=>`
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title"><span>${n(K.date)}</span><span class="pacom-badge pacom-badge--accent">${n(K.mode)}</span></span>
                              <span class="pacom-setting-desc">${n(K.label)}</span>
                            </div>
                            <button type="button" class="pacom-btn pacom-btn--ghost" data-del-sd="${n(K.id)}" ${q?"":"disabled"}>移除</button>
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
                                ${ee.map(K=>`
                                    <tr>
                                      <td>
                                        <div style="font-weight:450;">${n(K.ruleName)}</div>
                                        ${K.conflictWarning?`<div class="pacom-row-sub" style="color:var(--pacom-status-critical);">${n(K.conflictWarning)}</div>`:""}
                                      </td>
                                      <td>${n(K.beforeWindow)}</td>
                                      <td><strong>${n(K.afterWindow)}</strong></td>
                                      <td>
                                        <span class="pacom-badge ${K.conflictWarning?"pacom-badge--critical":"pacom-badge--accent"}">
                                          ${K.conflictWarning?"交叠警告":"自动跟随"}
                                        </span>
                                      </td>
                                    </tr>`).join("")}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </section>`:""}`:pe?`<section class="pacom-section"><p class="pacom-empty-state" role="status">${o==="energy_weather"?"计费、气象基准参数尚未接入。":o==="guardrails"?"控制保护参数尚未接入。":"通知路由尚未接入。"}</p>${o==="energy_weather"?co([...J,...ve],q):o==="guardrails"?co(We,q):""}</section>`:o==="energy_weather"?`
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
                            <select class="pacom-select" name="energyWeatherSource" data-energy-field="weatherSource" aria-label="室外气象数据源" ${!q||pe?"disabled":""}>
                              <option value="regional_station" ${re.weatherSource==="regional_station"?"selected":""}>区域气象站实况</option>
                              <option value="campus_sensor" ${re.weatherSource==="campus_sensor"?"selected":""}>园区屋顶自建气象站</option>
                            </select>
                          </div>
                        </div>
                        <div class="pacom-setting-row">
                          <div class="pacom-setting-meta">
                            <span class="pacom-setting-title">${n(W)}计费与能效面积（m²）</span>
                            <span class="pacom-setting-desc">用于计算单位面积能耗（EUI，kWh/m²）</span>
                          </div>
                          <div class="pacom-setting-control">
                            <input class="pacom-input" name="energyBillingArea" style="width:150px;" type="number" step="0.1" data-energy-field="billingArea" value="${n(re.billingArea)}" aria-label="计费面积" ${q?"":"disabled"} />
                          </div>
                        </div>
                        ${co(J,q)}
                      </div>
                    </section>

                    <section class="pacom-section">
                      <div class="pacom-section-head">
                        <h2 class="pacom-section-title">电价与碳排口径</h2>
                        <div class="pacom-tabs">
                          <button class="pacom-tab" aria-selected="${fe==="flat"}" data-tariff-mode="flat">单一综合电价</button>
                          <button class="pacom-tab" aria-selected="${fe==="tou"}" data-tariff-mode="tou">峰平谷分时电价</button>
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
                                <input class="pacom-input" name="energyTariffYuan" style="width:120px;" type="number" step="0.01" data-energy-field="tariffYuan" value="${n(re.tariffYuan)}" aria-label="综合电价" ${q?"":"disabled"} />
                              </div>
                            </div>`:`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">峰 / 平 / 谷分时电价（元 / kWh）</span>
                                <span class="pacom-setting-desc">峰段 10:00–12:00 / 14:00–19:00 ｜ 谷段 00:00–08:00，同步支撑峰谷负荷测算</span>
                              </div>
                              <div class="pacom-setting-control" style="gap:6px;">
                                <span class="pacom-row-sub">峰</span><input class="pacom-input" name="energyTariffPeak" style="width:74px;" type="number" step="0.01" data-energy-field="tariffPeak" value="${n(re.tariffPeak)}" aria-label="峰段电价" ${q?"":"disabled"} />
                                <span class="pacom-row-sub">平</span><input class="pacom-input" name="energyTariffFlat" style="width:74px;" type="number" step="0.01" data-energy-field="tariffFlat" value="${n(re.tariffFlat)}" aria-label="平段电价" ${q?"":"disabled"} />
                                <span class="pacom-row-sub">谷</span><input class="pacom-input" name="energyTariffValley" style="width:74px;" type="number" step="0.01" data-energy-field="tariffValley" value="${n(re.tariffValley)}" aria-label="谷段电价" ${q?"":"disabled"} />
                              </div>
                            </div>`}
                        <div class="pacom-setting-row">
                          <div class="pacom-setting-meta">
                            <span class="pacom-setting-title">区域电网碳排放因子</span>
                            <span class="pacom-setting-desc">按所选电网最新公布系数自动换算 kgCO₂e</span>
                          </div>
                          <div class="pacom-setting-control">
                            <select class="pacom-select" name="energyCarbonFactor" data-energy-field="carbonFactor" aria-label="电网碳排放因子" ${q?"":"disabled"}>
                              <option value="0.5271" ${re.carbonFactor==="0.5271"?"selected":""}>南方电网 0.5271 kgCO₂/kWh</option>
                              <option value="0.5703" ${re.carbonFactor==="0.5703"?"selected":""}>全国电网均值 0.5703 kgCO₂/kWh</option>
                            </select>
                          </div>
                        </div>
                        ${co(ve,q)}
                        <div class="pacom-setting-row" style="justify-content:flex-end; gap:10px;">
                          ${pe?'<span class="pacom-row-sub">口径参数待后端持久化接口对接，当前只读</span>':""}
                          <button class="pacom-btn pacom-btn--primary" data-save-energy="1" ${!q||pe?"disabled":""}>保存口径参数</button>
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
                              <input class="pacom-input" name="guardMinTemp" style="width:72px;" type="number" data-guard-field="minTemp" value="${n(B.minTemp)}" aria-label="最低设定温度" ${q?"":"disabled"} />
                              <span class="pacom-row-sub">至</span>
                              <input class="pacom-input" name="guardMaxTemp" style="width:72px;" type="number" data-guard-field="maxTemp" value="${n(B.maxTemp)}" aria-label="最高设定温度" ${q?"":"disabled"} />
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
                              <input class="pacom-input" name="guardReadbackTimeoutSec" style="width:90px;" type="number" min="3" max="60" data-guard-field="readbackTimeoutSec" value="${n(B.readbackTimeoutSec)}" aria-label="回读超时阈值" ${q?"":"disabled"} />
                              <span class="pacom-row-sub">秒</span>
                            </div>
                          </div>
                          <div class="pacom-setting-row" style="justify-content:flex-end; gap:10px;">
                            ${pe?'<span class="pacom-row-sub">保护参数待后端持久化接口对接，当前只读</span>':""}
                            <button class="pacom-btn pacom-btn--primary" data-save-guard="1" ${!q||pe?"disabled":""}>保存控制参数</button>
                          </div>
                        </div>
                      </section>

                      <section class="pacom-section">
                        <div class="pacom-section-head">
                          <h2 class="pacom-section-title">标准设备参数模板</h2>
                          <span class="pacom-row-sub">新设备入网时一键套用统一控制口径</span>
                        </div>
                        <div class="pacom-settings-card">
                          ${co(We,q)}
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
                              <input class="pacom-input" name="dailyDigestTime" style="width:116px;" type="time" data-digest-time value="${n(oe.dailyDigestTime)}" aria-label="每日简报发送时间" ${q?"":"disabled"} />
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${oe.dailyDigest}" data-notify-key="dailyDigest" aria-label="每日运行简报" ${q?"":"disabled"}>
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
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${oe.quietHours}" data-notify-key="quietHours" aria-label="夜间静默免打扰" ${q?"":"disabled"}>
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
                              <input class="pacom-input" name="autoWoDelayMin" style="width:72px;" type="number" data-auto-wo="delayMin" value="${n(le.delayMin)}" aria-label="自动派单延迟分钟数" ${q?"":"disabled"} />
                              <span class="pacom-row-sub">分钟</span>
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${le.enabled}" data-toggle-autowo="enabled" aria-label="开启严重告警自动转工单" ${q?"":"disabled"}>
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
                                <option value="暖通运维组" ${le.defaultGroup==="暖通运维组"?"selected":""}>暖通运维组</option>
                                <option value="强电照明组" ${le.defaultGroup==="强电照明组"?"selected":""}>强电照明组</option>
                                <option value="园区物业值班组" ${le.defaultGroup==="园区物业值班组"?"selected":""}>园区物业值班组</option>
                              </select>
                              <span class="pacom-row-sub">防重</span>
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${le.deduplicate}" data-toggle-autowo="deduplicate" aria-label="已有未结工单不重复建单" ${q?"":"disabled"}>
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
                                ${be.map(K=>`
                                    <tr>
                                      <td><strong>${n(K.groupName)}</strong></td>
                                      <td>${n(K.scope)}</td>
                                      <td><span class="pacom-badge pacom-badge--neutral">${n(K.severity)}</span></td>
                                      <td><span class="pacom-badge pacom-badge--accent">${n(K.channels)}</span></td>
                                      <td style="text-align:right;">
                                        <button type="button" class="pacom-switch" role="switch" aria-checked="${K.enabled}" data-toggle-nr="${n(K.id)}" aria-label="切换 ${n(K.groupName)} 通知规则" ${q?"":"disabled"}>
                                          <span class="pacom-switch-thumb"></span>
                                        </button>
                                      </td>
                                    </tr>`).join("")}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </section>`:m.projects.length?fd(m):'<p class="pacom-empty">暂无可访问的项目</p>'}
            </div>
          </div>`}),r.bind(e,{onToggle:()=>{i=!i,D(),i&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{i=!1},onPick:K=>{s=K,i=!1;const me=g(K);if(me!==f||!ue){Ze(me,!0);return}D()}}),e.querySelectorAll("[data-stab]").forEach(K=>{K.addEventListener("click",()=>{o=K.dataset.stab??"calendar",se="",Ue="",D()})}),e.querySelector("[data-toggle-holiday]")?.addEventListener("click",()=>{!q||pe||(V=!V,se=`法定节假日自动跳过已${V?"开启":"关闭"}。`,D())}),e.querySelector("[data-add-sd-form]")?.addEventListener("submit",K=>{if(K.preventDefault(),!q||pe)return;const me=new FormData(K.currentTarget);de.push({id:`sd-${Date.now()}`,date:String(me.get("date")??""),label:String(me.get("label")??""),mode:String(me.get("mode")??"保持工作日工况")}),se="已添加特殊例外日期，当日自动覆盖默认节假日排程。",D()}),e.querySelectorAll("[data-del-sd]").forEach(K=>{K.addEventListener("click",()=>{if(!q||pe)return;const me=de.findIndex($e=>$e.id===K.dataset.delSd);me>=0&&de.splice(me,1),D()})}),e.querySelectorAll("[data-tariff-mode]").forEach(K=>{K.addEventListener("click",()=>{fe=K.dataset.tariffMode??"flat",D()})}),e.querySelectorAll("[data-energy-field]").forEach(K=>{K.addEventListener("change",()=>{if(!q||pe)return;const me=K.dataset.energyField;me&&(re[me]=K.value)})}),e.querySelector("[data-save-energy]")?.addEventListener("click",()=>{!q||pe||(se=fe==="flat"?`能耗计费与气象口径已保存（面积 ${re.billingArea} m² ｜ 综合电价 ¥${re.tariffYuan}/kWh ｜ 因子 ${re.carbonFactor}）。`:`峰平谷分时电价已保存（峰 ¥${re.tariffPeak} / 平 ¥${re.tariffFlat} / 谷 ¥${re.tariffValley}）。`,D())}),e.querySelectorAll("[data-guard-field]").forEach(K=>{K.addEventListener("change",()=>{if(!q||pe)return;const me=K.dataset.guardField;me&&(B[me]=K.value)})}),e.querySelector("[data-save-guard]")?.addEventListener("click",()=>{!q||pe||(se=`控制保护参数已保存（温区 ${B.minTemp}–${B.maxTemp}°C ｜ 超时 ${B.readbackTimeoutSec}s）。`,D())}),e.querySelectorAll("[data-auto-wo]").forEach(K=>{K.addEventListener("change",()=>{if(!q)return;const me=K.dataset.autoWo;me&&(le[me]=K.value),se="超时自动派单配置已更新。",D()})}),e.querySelectorAll("[data-toggle-autowo]").forEach(K=>{K.addEventListener("click",()=>{if(!q)return;const me=K.dataset.toggleAutowo;me&&(le[me]=!le[me],se="自动派单保护策略已更新。",D())})}),e.querySelector("[data-digest-time]")?.addEventListener("change",K=>{q&&(oe.dailyDigestTime=K.currentTarget.value,se=`每日晨间简报发送时刻已更新为 ${oe.dailyDigestTime}。`,D())}),e.querySelectorAll("[data-notify-key]").forEach(K=>{K.addEventListener("click",()=>{if(!q)return;const me=K.dataset.notifyKey;me&&(oe[me]=!oe[me],se="消息通知偏好已更新。",D())})}),e.querySelectorAll("[data-toggle-nr]").forEach(K=>{K.addEventListener("click",()=>{if(!q)return;const me=be.find($e=>$e.id===K.dataset.toggleNr);me&&(me.enabled=!me.enabled,se=`工作组「${me.groupName}」的分流推送规则已${me.enabled?"启用":"停用"}。`,D())})}),e.querySelector("[data-cal-start]")?.addEventListener("change",K=>{q&&(d=K.currentTarget.value)}),e.querySelector("[data-cal-end]")?.addEventListener("change",K=>{q&&(y=K.currentTarget.value)}),e.querySelector("[data-preview-impact]")?.addEventListener("click",async()=>{if(!ue||!f)return;const K=h,me=f;Ue="";try{const $e=await t.previewCalendarImpact(me,d,y);if(K!==h||f!==me)return;ee=$e,D()}catch($e){if(K!==h||f!==me)return;Ue=$e instanceof Error?$e.message:String($e),D()}}),e.querySelector("[data-save-cal]")?.addEventListener("click",async()=>{if(!q||!f||$!==f||b.projectId!==f)return;const K=h,me=f,$e=b.calendar.version;Ue="";try{const ne=await t.saveWorkCalendar(me,d,y,$e);if(K!==h||f!==me)return;b={...b,calendar:{...ne,projectId:me}},d=ne.workdayStart,y=ne.workdayEnd,se=`工作时间配置已保存至 v${ne.version}（工作日 ${ne.workdayStart}–${ne.workdayEnd}）`,ee=[],D()}catch(ne){if(K!==h||f!==me)return;Ue=ne instanceof Error?ne.message:String(ne),D()}}),e.querySelectorAll("[data-toggle-rule]").forEach(K=>{K.addEventListener("click",async()=>{if(!q||!f||$!==f||b.projectId!==f)return;const me=K.dataset.toggleRule,$e=b.rules.find(Y=>Y.id===me);if(!$e)return;const ne=h,G=f;Ue="";try{if(await t.toggleRuntimeRule(me,K.dataset.ruleNext==="true",$e.version),ne!==h||f!==G)return;const Y=await t.getRuntimeSettings(G);if(ne!==h||f!==G)return;b={...Y,projectId:G,calendar:{...Y.calendar,projectId:G}},$=G,se="策略状态与版本回执已更新。",D()}catch(Y){if(ne!==h||f!==G)return;Ue=Y instanceof Error?Y.message:String(Y),D()}})})}await Ze(f,!1)}const rl="pacom.web.sidebar.collapsed",gd=`<svg class="pacom-logo-wordmark" role="img" aria-label="PACOM" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 50">
  <path fill="var(--pacom-brand)" d="M45,17C45,7.61,37.39,0,28,0H0l5,10h23c3.87,0,7,3.13,7,7s-3.13,7-7,7H0v26h10v-16h18c9.39,0,17-7.61,17-17Z"/>
  <polygon fill="var(--pacom-brand)" points="32.25 50 43.66 50 59.75 20.75 75.84 50 87.25 50 59.75 0 32.25 50"/>
  <polygon fill="var(--pacom-brand)" points="208.59 0 192.5 29.25 176.41 0 165 0 192.5 50 210 18.18 210 50 220 50 220 0 208.59 0"/>
  <path fill="var(--pacom-brand)" d="M146.75,0c-13.81,0-25,11.19-25,25s11.19,25,25,25,25-11.19,25-25S160.56,0,146.75,0ZM146.75,40c-8.28,0-15-6.72-15-15s6.72-15,15-15,15,6.72,15,15-6.72,15-15,15Z"/>
  <path fill="var(--pacom-brand)" d="M105.25,40c-8.28,0-15-6.72-15-15s6.72-15,15-15c6.06,0,11.44,2.36,14.81,6.01,1.16-3.28,2.94-6.26,5.19-8.82-5.15-4.45-12.21-7.19-20-7.19-13.81,0-25,11.19-25,25s11.19,25,25,25c7.79,0,14.85-2.74,20-7.19-2.25-2.56-4.03-5.54-5.19-8.82-3.37,3.65-8.75,6.01-14.81,6.01Z"/>
</svg>`,cl=[{id:"home",label:Sa.home,icon:"building-2"},{id:"analysis",label:Sa.analysis,icon:"chart-column"},{id:"alarms",label:Sa.alarms,icon:"triangle-alert"},{id:"scenes",label:Sa.scenes,icon:"sparkles"},{id:"settings",label:Sa.settings,icon:"settings-2"},{id:"deployment",label:Sa.deployment,icon:"network"}];function Ds(){const e=window.location.hash.replace(/^#\/?/,"").split("?")[0]??"";return Object.hasOwn(Sa,e)?e:"home"}function Tt(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}const wn=new WeakMap;function yd(e){wn.get(e)?.()}async function $d(e,t,a,o,s,r){wn.get(e)?.(),e.classList.remove("bare-login");const{adapter:i,clear:m}=Er(t);let g=a;const v=new Map;let c=Ds(),f=Yt.persistent.getItem(rl)==="1";const $=/Mac|iPhone|iPad/.test(navigator.platform)?"⌘K":"Ctrl K",h=window.matchMedia("(max-width: 850px)");let E=!1,x=!1,b=!1,d="",y=!1,V=!1,ee=!1;wn.set(e,()=>{ee=!0,m(),wn.delete(e)});function de(O){return g.orgId||g.orgName?[{id:g.orgId??"org-current",name:g.orgName??"当前机构",projectCount:O}]:O===0&&g.scope.allowedProjectIds.length===0?[]:[{id:"org-current",name:"当前机构",projectCount:O}]}let fe=i.listOrganizations?await i.listOrganizations().catch(()=>de(g.scope.allowedProjectIds.length)):de(g.scope.allowedProjectIds.length);if(ee)return;let pe=i.getActiveOrganizationId?.()||fe[0]?.id||"",re="",B=!1,le=null,oe=0,be={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]};function se(O){return g.scope.visibleModules.includes(O)}se(c)||(c="home",window.location.hash="#home");function Ue(){return fe.find(O=>O.id===pe)??fe[0]??{id:g.orgId??"",name:g.orgName??"暂无机构信息",projectCount:0}}function Ze(O){if(i.mode==="demo"&&O.id==="org-gzlab")return'<span class="pacom-org-mark" aria-hidden="true"><img src="./media/gzlab-mark.svg" alt="" /></span>';const xe=O.name.slice(0,1)||"机";return`<span class="pacom-pop-avatar" style="width:24px; height:24px; font-size:12px; border-radius:6px;" aria-hidden="true">${Tt(xe)}</span>`}async function Z(O,xe=D){if(i.listOrganizations){const u=await i.listOrganizations().catch(()=>de(O??g.scope.allowedProjectIds.length));if(xe!==D||V||ee)return;fe=u,pe=i.getActiveOrganizationId?.()||fe[0]?.id||""}else fe=de(O??g.scope.allowedProjectIds.length),pe=fe[0]?.id??""}let D=0,ue="loading",q=[],C=[],W=new Map;async function J(){if(V||ee)return;const O=++D;ue="loading";let xe=!1;const u=_=>_.catch(()=>(xe=!0,[]));q=[],C=[],W=new Map,be={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]};try{const _=Na(await i.getSpatialTree(),g.scope);if(O!==D)return;const X=new Map(_.projects.map(Ke=>[Ke.id,Ke.name])),ie=new Map(_.buildings.map(Ke=>[Ke.id,[X.get(Ke.projectId),Ke.name].join(" / ")]));C=[..._.projects.map(Ke=>({id:Ke.id,title:Ke.name,category:"项目",hash:"#home?project="+encodeURIComponent(Ke.id)})),..._.buildings.map(Ke=>({id:Ke.id,title:ie.get(Ke.id),category:"楼宇",hash:"#home?building="+encodeURIComponent(Ke.id)})),..._.floors.map(Ke=>({id:Ke.id,title:[ie.get(Ke.buildingId),Ke.name].join(" / "),category:"楼层",hash:"#home?floor="+encodeURIComponent(Ke.id)}))],at(),await Z(_.projects.length,O);const nt=[],it=[],It=[],yt=[],Pe=new Map,_e=[];for(let Ke=0;Ke<_.floors.length;Ke+=6){if(O!==D)return;await Promise.all(_.floors.slice(Ke,Ke+6).map(async je=>{const[Xt,ra,ka,Wt]=await Promise.all([u(i.getFloorDevices(je.id)),se("alarms")?u(i.listAlarms(je.id)):[],se("alarms")?u(i.listWorkOrders(je.id)):[],se("scenes")?u(i.listScenes(je.id)):[]]),Zt=_.buildings.find(Mt=>Mt.id===je.buildingId),St=[_.projects.find(Mt=>Mt.id===Zt?.projectId)?.name,Zt?.name,je.name].filter(Boolean).join(" / ");if(se("deployment")){const Mt="#deployment?sec=floors&floor="+encodeURIComponent(je.id);je.plan&&_e.push({id:je.id,title:St+" · 楼层图",category:"图纸",hash:Mt});for(const na of i.listFloorDocs?await u(i.listFloorDocs(je.id)):[])_e.push({id:na.id,title:St+" · "+na.name,category:na.category,hash:Mt+"&tab=docs"})}for(const Mt of Xt)Mt.floorId===je.id&&(!g.scope.allowedZoneIds?.length||g.scope.allowedZoneIds.includes(Mt.logicalZoneId??""))&&(nt.push(Mt),Pe.set(Mt.id,St));const At=Ks(je.id,g.scope,Xt,ra,ka);it.push(...At.alarms),It.push(...At.orders);const ga=new Set(nt.map(Mt=>Mt.id));yt.push(...Wt.filter(Mt=>Mt.floorId===je.id&&(!g.scope.allowedZoneIds?.length||Mt.actions.every(na=>ga.has(na.deviceId)))))}))}if(O!==D)return;q=_e.sort((Ke,je)=>Ke.title.localeCompare(je.title,"zh-CN",{numeric:!0})),W=Pe,be={devices:nt,zones:_.zones,alarms:it,workOrders:It,scenes:yt},oe=it.filter(Ke=>Ke.status==="active").length,Be()}catch{xe=!0}finally{O===D&&(ue=xe?"partial":"ready",at())}}function ve(){const O=cl.filter(u=>se(u.id));let xe=!1;return O.map(u=>`
        ${(u.id==="settings"||u.id==="deployment")&&!xe?(xe=!0,'<div class="pacom-nav-group-title">配置</div>'):""}
        <a class="pacom-nav-item" href="#${u.id}" data-route="${u.id}" aria-current="${c===u.id?"page":"false"}" aria-label="${u.label}" title="${u.label}">
          ${Ce(u.icon,16,"pacom-nav-icon")}
          <span class="pacom-nav-label">${u.label}</span>
          ${u.id==="alarms"&&oe>0?`<span class="pacom-nav-count" title="待处理告警 ${oe} 条">${oe}</span>`:""}
        </a>`).join("")}function We(){const O=re.trim().toLowerCase(),xe=cl.filter(Pe=>se(Pe.id)),u=O?xe.filter(Pe=>Pe.label.toLowerCase().includes(O)).slice(0,4):xe,_=O?be.devices.filter(Pe=>`${Pe.name} ${Pe.id} ${Pe.category} ${W.get(Pe.id)??""}`.toLowerCase().includes(O)).slice(0,5):be.devices.slice(0,3),X=O?be.zones.filter(Pe=>Pe.name.toLowerCase().includes(O)).slice(0,3):[],ie=se("alarms")?O?be.alarms.filter(Pe=>`${Pe.title} ${Pe.message} ${Pe.id}`.toLowerCase().includes(O)).slice(0,4):be.alarms.filter(Pe=>Pe.status==="active").slice(0,2):[],nt=se("alarms")?O?be.workOrders.filter(Pe=>`${Pe.title} ${Pe.id}`.toLowerCase().includes(O)).slice(0,3):[]:[],it=se("scenes")?O?be.scenes.filter(Pe=>`${Pe.name} ${Pe.description}`.toLowerCase().includes(O)).slice(0,3):[]:[],It=se("deployment")?O?q.filter(Pe=>`${Pe.title} ${Pe.category}`.toLowerCase().includes(O)).slice(0,4):q.slice(0,2):[],yt=[];if(O){const Pe=O.split(/\s+/),_e=C.filter(Ke=>Pe.every(je=>Ke.title.toLowerCase().includes(je))).slice(0,6);_e.length&&yt.push('<div class="pacom-search-group">项目、楼宇与楼层</div>'+_e.map(Ke=>`<button type="button" class="pacom-search-hit" data-search-hash="${Tt(Ke.hash)}"><span>${Tt(Ke.title)}</span><span class="pacom-badge pacom-badge--neutral">${Ke.category}</span></button>`).join(""))}return _.length&&yt.push(`<div class="pacom-search-group">${O?"设备（首页）":"常用设备直达"}</div>`+_.map(Pe=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?floor=${encodeURIComponent(Pe.floorId)}&amp;device=${encodeURIComponent(Pe.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Tt(Pe.name)}<small class="pacom-row-sub" style="display:block">${Tt(W.get(Pe.id)??"")}</small></span><span class="pacom-badge ${Pe.connectivity==="online"?"pacom-badge--online":"pacom-badge--critical"}">${Pe.connectivity==="online"?"在线":"离线"}</span></button>`).join("")),X.length&&yt.push('<div class="pacom-search-group">功能区</div>'+X.map(Pe=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?floor=${encodeURIComponent(Pe.floorId)}&amp;zone=${encodeURIComponent(Pe.id)}"><span>${Tt(Pe.name)}</span><span class="pacom-badge pacom-badge--neutral">区域</span></button>`).join("")),ie.length&&yt.push(`<div class="pacom-search-group">${O?"告警":"待处理告警"}</div>`+ie.map(Pe=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?alarm=${encodeURIComponent(Pe.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Tt(Pe.title)}</span><span class="pacom-badge pacom-badge--warning">${Pe.status==="active"?"待处理":"已确认"}</span></button>`).join("")),nt.length&&yt.push('<div class="pacom-search-group">运维工单</div>'+nt.map(Pe=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?wo=${encodeURIComponent(Pe.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Tt(Pe.title)}</span><span class="pacom-badge pacom-badge--accent">工单</span></button>`).join("")),it.length&&yt.push('<div class="pacom-search-group">场景</div>'+it.map(Pe=>`<button type="button" class="pacom-search-hit" data-search-hash="#scenes"><span>${Tt(Pe.name)}</span><span class="pacom-badge pacom-badge--neutral">场景</span></button>`).join("")),It.length&&yt.push('<div class="pacom-search-group">图纸与工程文档</div>'+It.map(Pe=>`<button type="button" class="pacom-search-hit" data-search-hash="${Pe.hash}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Tt(Pe.title)}</span><span class="pacom-badge pacom-badge--neutral">${Tt(Pe.category)}</span></button>`).join("")),u.length&&yt.push('<div class="pacom-search-group">工作区</div>'+u.map(Pe=>`<button type="button" class="pacom-search-hit" data-search-hash="#${Pe.id}"><span style="display:inline-flex; align-items:center; gap:8px;">${Ce(Pe.icon,14)}${Tt(Pe.label)}</span><span class="pacom-badge pacom-badge--neutral">前往</span></button>`).join("")),ue!=="ready"&&yt.push(`<div class="pacom-nav-empty" role="status">${ue==="loading"?"正在读取可访问的对象…":"部分搜索数据未能读取，仅显示已取得的结果。"}</div>`),yt.length?yt.join(""):`<div class="pacom-nav-empty">未找到与「${Tt(re)}」匹配的设备、区域、告警、工单或图纸</div>`}function at(){const O=e.querySelector('[data-role="cmd-body"]');if(!B||!O)return;const xe=document.activeElement,u=xe&&O.contains(xe)?xe.dataset.searchHash:void 0;O.innerHTML=We(),K(O),u&&(O.querySelector(`[data-search-hash="${CSS.escape(u)}"]`)??e.querySelector("[data-role=cmd-input]"))?.focus({preventScroll:!0})}function K(O){O.querySelectorAll("[data-search-hash]").forEach(xe=>{xe.addEventListener("click",()=>{const u=xe.dataset.searchHash||"#home";B=!1,re="",ne(),E=!1,window.location.hash===u?(c=Ds(),z(!0)):window.location.hash=u})})}function me(){B=!1,ne();const O=h.matches&&!E?"mobile-menu-btn":"open-cmd";(le?.isConnected?le:e.querySelector(`[data-role="${O}"]`))?.focus(),le=null}function $e(){const O=document.activeElement;le=O instanceof HTMLElement&&O!==document.body?O:null,x=!1,Le(),B=!0,ne()}function ne(){if(e.querySelector('[data-role="cmd-scrim"]')?.remove(),!B)return;const O=document.createElement("div");O.className="pacom-cmd-scrim",O.dataset.role="cmd-scrim",O.innerHTML=`
      <div class="pacom-cmd-modal" role="dialog" aria-modal="true" aria-label="全局快速搜索">
        <div class="pacom-cmd-head">
          ${Ce("search",16)}
          <input class="pacom-cmd-input" name="cmdSearch" data-role="cmd-input" type="search" placeholder="搜索设备、空间、告警、工单、图纸或工作区…" value="${Tt(re)}" autocomplete="off" />
          <kbd class="pacom-kbd">Esc</kbd>
        </div>
        <div class="pacom-cmd-body" data-role="cmd-body">
          ${We()}
        </div>
      </div>
    `,e.appendChild(O),O.addEventListener("click",_=>{_.target===O&&me()});const xe=O.querySelector('[data-role="cmd-input"]'),u=O.querySelector('[data-role="cmd-body"]');u&&K(u),O.addEventListener("keydown",_=>{if(_.isComposing||_.keyCode===229)return;const X=Array.from(O.querySelectorAll("[data-search-hash]")),ie=X.indexOf(document.activeElement);if(X.length&&(_.key==="ArrowDown"||_.key==="ArrowUp"))_.preventDefault(),X[_.key==="ArrowDown"?(ie+1)%X.length:ie<=0?X.length-1:ie-1]?.focus();else if(_.key==="Tab"){const nt=X.at(-1)??xe;_.shiftKey&&document.activeElement===xe?(_.preventDefault(),nt?.focus()):!_.shiftKey&&document.activeElement===nt&&(_.preventDefault(),xe?.focus())}}),xe?.focus(),xe?.addEventListener("input",_=>{re=_.currentTarget.value,at()})}function G(){if(!x)return"";const O=g.displayName.slice(0,1)||"U",xe=!!(i.createOrganization&&g.role==="org_admin");return`
      <div class="pacom-org-popover ${f?"is-collapsed-anchor":""}" role="menu" aria-label="机构与账户" data-role="org-popover">
        <div class="pacom-pop-section-label">切换机构</div>
        ${d?`<div class="pacom-alert-banner" role="alert" data-role="org-action-error" style="margin:6px 8px; padding:6px 8px; font-size:12px;">${Tt(d)}</div>`:""}
        ${fe.length===0?'<div class="pacom-row-sub" style="padding:8px 10px;">当前会话未返回机构信息</div>':fe.map(u=>{const _=u.id===pe;return`
                  <button type="button" class="pacom-pop-item pacom-pop-item--tall" role="menuitemradio" aria-checked="${_}" data-pop-org="${Tt(u.id)}" ${y?"disabled":""}>
                    ${Ze(u)}
                    <span class="pacom-pop-text">
                      <b>${Tt(u.name)}</b>
                      <small>${u.projectCount>0?`${u.projectCount} 个项目`:"暂无项目"}</small>
                    </span>
                    ${_?Ce("check",16,"pacom-pop-check"):""}
                  </button>`}).join("")}
        ${xe?b?`
                <form data-create-org-form="1" style="padding:6px 8px; display:flex; gap:6px; align-items:center;">
                  <input class="pacom-input" name="orgName" placeholder="输入机构名称" style="height:30px; font-size:13px; flex:1; min-width:0;" required />
                  <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${y?"disabled":""}>创建</button>
                </form>`:`
                <button type="button" class="pacom-pop-item" role="menuitem" data-pop-act="toggle-new-org">
                  <span class="pacom-pop-icon" aria-hidden="true">${Ce("plus",16)}</span>
                  <span class="pacom-pop-text">新建机构</span>
                </button>`:""}

        <button type="button" class="pacom-pop-item" role="menuitem" data-pop-act="go-account">
          <span class="pacom-pop-icon" aria-hidden="true">${Ce("settings",16)}</span>
          <span class="pacom-pop-text">机构与权限</span>
        </button>

        <hr class="pacom-pop-hr" />

        <button type="button" class="pacom-pop-item pacom-pop-item--tall" role="menuitem" data-pop-act="go-account">
          <span class="pacom-pop-avatar" aria-hidden="true">${Tt(O)}</span>
          <span class="pacom-pop-text">
            <b>${Tt(g.displayName)}</b>
            <small>${Tt(g.roleLabel)}</small>
          </span>
        </button>

        <hr class="pacom-pop-hr" />

        <button type="button" class="pacom-pop-item pacom-pop-item--danger" role="menuitem" data-pop-act="logout">
          <span class="pacom-pop-icon" aria-hidden="true">${Ce("log-out",16)}</span>
          <span class="pacom-pop-text">退出登录</span>
        </button>
      </div>
    `}let Y=null,ce=0,Xe=null;function ae(){const O=e.querySelector(".pacom-skip-to-content");O&&(O.hidden=!Xe);const xe=h.matches&&Xe?e.querySelector(".pacom-mobile-bar"):Xe;r?.(xe)}function De(O){O.target instanceof HTMLElement&&(Xe=O.target,ae())}function we(){ce++,Xe=null,ae(),Y?.(),Y=null}async function Qe(O){we(),c!=="deployment"&&v.clear();const xe=ce,u=new Proxy(i,{get(X,ie){const nt=Reflect.get(X,ie);if(typeof nt!="function")return nt;const it=()=>{if(xe!==ce)throw new DOMException("工作区已关闭","AbortError")};return(...It)=>{it();const yt=nt.apply(X,It);return yt instanceof Promise?yt.then(Pe=>(it(),Pe)):yt}}}),_=X=>{xe===ce?Y=X??null:X?.()};se(c)||(c="home",window.location.hash="#home"),document.title=`${Sa[c]} ｜ PACOM Station`;try{switch(c){case"home":_(await sd(O,u,g));return;case"analysis":await Yr(O,u,g);return;case"alarms":await Rr(O,u,g);return;case"scenes":_(await md(O,u,g));return;case"settings":await vd(O,u,g);return;case"deployment":_(await Qc(O,u,g,Ue().name,X=>{xe!==ce||ee||V||(g=X,s?.(X),Be(),J())},v));return;case"account":await Mr(O,u,g,X=>{xe===ce&&(g=X,s?.(X),Be(),Le())},Ve);return}}catch(X){if(xe===ce)throw X}}async function Ve(){x=!1,E=!1,B=!1,Si(),Oe();try{await i.logout()}finally{window.location.hash="#login",o()}}function Be(){const O=e.querySelector('[data-role="nav-list"]');if(!O)return;const xe=document.activeElement,u=xe instanceof HTMLElement&&O.contains(xe)?xe.dataset.route:void 0;O.innerHTML=ve(),u&&O.querySelector(`[data-route="${CSS.escape(u)}"]`)?.focus({preventScroll:!0})}function Le(){e.querySelector('[data-role="org-popover"]')?.remove();const O=e.querySelector('[data-role="org-menu-btn"]');if(O&&O.setAttribute("aria-expanded",String(x)),!x)return;const xe=document.createElement("div");xe.innerHTML=G().trim();const u=xe.firstElementChild;u&&(e.appendChild(u),U())}async function R(O){if(!i.switchOrganization||y)return;y=!0,d="";const xe=sn();let u=!1;V=!0,v.clear(),s?.(null),D++,we(),m(),x=!1,B=!1,oe=0,q=[],C=[],W.clear(),be={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]},Si();const _=(ie,nt=!1)=>{ee||(e.innerHTML=`<main class="pacom-shell" aria-label="切换机构"><p role="status">${Tt(ie)}</p>${nt?'<button class="pacom-btn" data-retry-session>重新读取机构权限</button><button class="pacom-btn" data-exit-session>退出登录</button>':""}</main>`,e.querySelector("[data-retry-session]")?.addEventListener("click",()=>void X()),e.querySelector("[data-exit-session]")?.addEventListener("click",()=>void Ve()))},X=async()=>{_("正在确认机构和访问范围…");try{const ie=await i.getSession();if(ee)return;if(!ie){Oe(),window.location.hash="#login",o();return}if(u&&(ie.orgId??(i.mode==="demo"?i.getActiveOrganizationId?.():""))!==O)throw new Error("会话尚未确认目标机构，请重新读取。");const[nt,it]=await Promise.all([i.getSpatialTree(),i.listOrganizations?.()]);if(ee)return;g=ie,s?.(ie),fe=it??de(nt.projects.length),pe=ie.orgId??i.getActiveOrganizationId?.()??"",nn({level:"all-projects"}),V=!1,y=!1,E=!1,b=!1,c="home",history.replaceState(null,"","#home"),await z(!0),J()}catch(ie){_(ie instanceof Error?ie.message:"机构权限加载失败。",!0)}};_("正在切换机构…");try{await i.switchOrganization(O),u=!0,ee||await X()}catch(ie){if(ee)return;typeof ie=="object"&&ie!==null&&"status"in ie&&ie.status===403?(V=!1,y=!1,x=!0,d=ie instanceof Error?ie.message:"无权切换机构",s?.(g),nn(xe),await z(!0),J()):_(ie instanceof Error?ie.message:"未能确认机构切换结果。",!0)}}function U(){e.querySelectorAll("[data-pop-org]").forEach(O=>{O.addEventListener("click",()=>{const xe=O.dataset.popOrg;if(xe){if(xe===pe){x=!1,d="",Le();return}R(xe)}})}),e.querySelector('[data-pop-act="toggle-new-org"]')?.addEventListener("click",O=>{O.stopPropagation(),d="",b=!b,Le(),b&&e.querySelector('[data-create-org-form] input[name="orgName"]')?.focus()}),e.querySelector("[data-create-org-form]")?.addEventListener("submit",async O=>{if(O.preventDefault(),!i.createOrganization||y)return;const xe=new FormData(O.currentTarget),u=String(xe.get("orgName")??"").trim();if(!u)return;y=!0,d="",Le();let _;try{_=await i.createOrganization(u)}catch(X){y=!1,d=X instanceof Error&&X.message.trim()?X.message.trim():"新建机构失败，请稍后重试。",Le();return}y=!1,await R(_.id)}),e.querySelectorAll('[data-pop-act="go-account"]').forEach(O=>{O.addEventListener("click",()=>{x=!1,b=!1,E=!1,c="account",window.location.hash==="#account"?z(!0):window.location.hash="#account"})}),e.querySelector('[data-pop-act="logout"]')?.addEventListener("click",()=>{Ve()})}async function z(O){if(V||ee)return;const xe=e.querySelector('[data-role="main-stage"]');if(!O&&xe){const _=e.querySelector(".pacom-nav-rail");_&&(_.classList.toggle("is-collapsed",f&&!h.matches),_.classList.toggle("is-mobile-open",E),_.inert=h.matches&&!E);const X=e.querySelector('[data-role="mobile-scrim"]');X&&X.classList.toggle("is-open",E),e.querySelector('[data-role="mobile-menu-btn"]')?.setAttribute("aria-expanded",String(E)),Le();return}e.innerHTML=`
      <div class="pacom-app-frame">
        <a class="pacom-skip-to-content" href="#${c}-content" hidden>跳至${c==="deployment"?"部署":Sa[c]}正文</a>
        <header class="pacom-mobile-bar">
          <button type="button" class="pacom-mobile-menu-btn" data-role="mobile-menu-btn" aria-controls="pacom-primary-nav" aria-expanded="${E}" aria-label="打开导航菜单">
            ${Ce("menu",20)}
          </button>
          <h1 class="pacom-mobile-title">${Sa[c]}</h1>
          <span class="pacom-badge pacom-badge--neutral">${Tt(g.roleLabel)}</span>
        </header>

        <div class="pacom-mobile-scrim ${E?"is-open":""}" data-role="mobile-scrim"></div>

        <aside id="pacom-primary-nav" class="pacom-nav-rail ${f&&!h.matches?"is-collapsed":""} ${E?"is-mobile-open":""}" aria-label="主导航" ${h.matches&&!E?"inert":""}>
          <div class="pacom-nav-brand">
            <div class="pacom-nav-logo">${gd}</div>
            <button type="button" class="pacom-collapse-btn" data-role="toggle-sidebar" title="${f?"展开侧栏":"收起侧栏"}" aria-label="${f?"展开侧栏":"收起侧栏"}">
              ${Ce("panel-left",16)}
            </button>
          </div>

          <button type="button" class="pacom-search-trigger" data-role="open-cmd" title="全局快速搜索（${$}）" aria-keyshortcuts="Meta+K Control+K" aria-label="打开全局快速搜索">
            ${Ce("search",16,"pacom-nav-icon")}
            <span class="pacom-search-trigger-label">搜索</span>
            <kbd class="pacom-kbd">${$}</kbd>
          </button>

          <nav class="pacom-nav-list" data-role="nav-list">
            ${ve()}
          </nav>

          <div class="pacom-nav-footer">
            <button type="button" class="pacom-org-btn ${c==="account"?"is-active":""}" data-role="org-menu-btn" aria-haspopup="menu" aria-expanded="${x}" aria-label="${Tt(Ue().name)}，机构与账户" title="${Tt(Ue().name)} ｜ ${Tt(g.displayName)}">
              ${Ze(Ue())}
              <span class="pacom-org-name">${Tt(Ue().name)}</span>
              ${Ce("chevrons-up-down",14,"pacom-org-arrows")}
            </button>
          </div>
        </aside>

        <div class="pacom-main-stage" data-role="main-stage"></div>
      </div>
    `,e.querySelector('[data-role="toggle-sidebar"]')?.addEventListener("click",()=>{f=!f,x=!1,Yt.persistent.setItem(rl,f?"1":"0");const _=e.querySelector(".pacom-nav-rail"),X=e.querySelector('[data-role="toggle-sidebar"]');_&&_.classList.toggle("is-collapsed",f),X&&(X.title=f?"展开侧栏":"收起侧栏",X.setAttribute("aria-label",X.title),X.innerHTML=Ce("panel-left",16)),Le()}),e.querySelector('[data-role="open-cmd"]')?.addEventListener("click",$e),e.querySelector('[data-role="mobile-menu-btn"]')?.addEventListener("click",()=>{E=!E,z(!1)}),e.querySelector('[data-role="mobile-scrim"]')?.addEventListener("click",()=>{E=!1,x=!1,z(!1)}),e.querySelector('[data-role="org-menu-btn"]')?.addEventListener("click",_=>{_.stopPropagation(),x=!x,x||(d=""),Le()}),e.querySelector('[data-role="nav-list"]')?.addEventListener("click",_=>{if(_.button!==0||_.ctrlKey||_.metaKey||_.shiftKey||_.altKey)return;const X=_.target instanceof Element?_.target.closest("a[data-route]"):null;X?.dataset.route===c&&(E&&X.hash!==window.location.hash||(_.preventDefault(),E&&(E=!1,z(!1),e.querySelector('[data-role="mobile-menu-btn"]')?.focus())))}),e.querySelector(".pacom-skip-to-content")?.addEventListener("click",_=>{_.preventDefault(),E&&(E=!1,z(!1));const X=e.querySelector(".pacom-workspace-content");X&&(X.scrollTop=0,X.focus())}),Le(),ne();const u=e.querySelector('[data-role="main-stage"]');u&&await Qe(u)}const ke=O=>{const xe=O.target;x&&!xe?.closest('[data-role="org-popover"]')&&!xe?.closest('[data-role="org-menu-btn"]')&&(x=!1,d="",Le())},w=O=>{if(O.isComposing||O.keyCode===229||V||ee)return;const xe=(O.metaKey||O.ctrlKey)&&O.key.toLowerCase()==="k";if(document.querySelector("dialog:modal")){xe&&O.preventDefault();return}if(xe){O.preventDefault(),B?me():$e();return}O.key==="Escape"&&(B?(O.preventDefault(),O.stopImmediatePropagation(),me()):x?(O.preventDefault(),O.stopImmediatePropagation(),x=!1,d="",Le(),e.querySelector('[data-role="org-menu-btn"]')?.focus()):E&&(O.preventDefault(),O.stopImmediatePropagation(),E=!1,z(!1),e.querySelector('[data-role="mobile-menu-btn"]')?.focus()))},P=()=>{if(V||ee)return;m(),c=Ds(),x=!1,E=!1,B=!1,z(!0),J()},Se=()=>{E=!1,ae(),z(!1)};function Oe(){ee=!0,v.clear(),D++,we(),m(),e.removeEventListener("pacom-workspace-header",De),document.removeEventListener("click",ke),document.removeEventListener("keydown",w,!0),h.removeEventListener("change",Se),window.removeEventListener("hashchange",P),wn.get(e)===Oe&&wn.delete(e)}wn.set(e,Oe),e.addEventListener("pacom-workspace-header",De),document.addEventListener("click",ke),document.addEventListener("keydown",w,!0),h.addEventListener("change",Se),window.addEventListener("hashchange",P),await z(!0),J()}const Ta=["password","sms"];function zs(e){const t=us(e);return t==="cn"||t==="phone"}const uo=new WeakMap;function wd(e){uo.get(e)?.()}function Sd(e,t,a,o){uo.get(e)?.(),e.classList.add("bare-login"),document.title="登录 ｜ PACOM Station";let s=!1,r=!1,i=(o?.prefillAccount??"").trim(),m="",g=zs(i)?i:"",v="",c=!1,f=(o?.notice??"").trim(),$={},h="",E=!1,x="",b=0,d=null,y=0,V=null,ee=1,de="",fe="",pe="",re="",B=!1,le=!1,oe={},be="",se=0,Ue=null,Ze=0,Z=null,D=null,ue=null,q=null,C=!1;const W=Cl();function J(w){if(w.key==="Escape"){if(W.isOpen()){w.preventDefault(),W.close(!0);return}V&&(w.preventDefault(),Ve())}}function ve(w){const P=e.querySelector('[data-role="mode-seg"]'),Se=P?.querySelector(".au-mode-indicator"),Oe=P?.querySelector('.au-mode-tab[aria-selected="true"]');!Se||!Oe||(Se.style.transition=w?"":"none",Se.style.transform=`translateX(${Oe.offsetLeft}px)`,Se.style.width=`${Oe.offsetWidth}px`,w||(Se.offsetWidth,Se.style.transition=""))}function We(){ve(!1)}function at(){b=0,d!==null&&(window.clearInterval(d),d=null)}function K(){se=0,Ue!==null&&(window.clearInterval(Ue),Ue=null)}function me(){D?.(),D=null,ue?.(),ue=null}function $e(){C=!0,q?.(),q=null,me(),W.destroy(),at(),K(),document.removeEventListener("keydown",J),window.removeEventListener("resize",We),e.classList.remove("bare-login"),uo.get(e)===$e&&uo.delete(e)}document.addEventListener("keydown",J),window.addEventListener("resize",We),uo.set(e,$e);function ne(w=60){at(),b=w,d=window.setInterval(()=>{b-=1,b<=0&&at();const P=e.querySelector('[data-act="send-sms"]');P&&(P.disabled=b>0,P.textContent=b>0?`${b} 秒后重发`:x?"重新获取":"获取验证码")},1e3)}function G(w=60){K(),se=w,Ue=window.setInterval(()=>{se-=1,se<=0&&K();const P=e.querySelector('[data-act="reset-resend"]');P&&(P.disabled=se>0||le,P.textContent=se>0?`${se} 秒后重发`:"重新获取")},1e3)}function Y(w){f=w.trim();const P=e.querySelector('[data-role="login-notice"]');if(!f){P?.remove();return}if(P){const Oe=P.querySelector("span");Oe&&(Oe.textContent=f);return}const Se=e.querySelector(".au-h1");Se&&Se.insertAdjacentHTML("afterend",`<div class="au-notice-soft au-login-notice" data-role="login-notice" role="status">${Yo}<span>${n(f)}</span></div>`)}function ce(){const w=e.querySelector("#au-login-ferr");if(w)if(h){w.hidden=!1;const P=w.querySelector('[data-role="ferr-text"]');P&&(P.textContent=h)}else w.hidden=!0}function Xe(w){const P=e.querySelector(`.au-field[data-f="${w}"]`),Se=e.querySelector(`#au-${w}`),Oe=e.querySelector(`#au-${w}-err`),O=$[w]??"";P?.classList.toggle("bad",!!O),Se?.setAttribute("aria-invalid",O?"true":"false"),Oe&&(Oe.textContent=O)}function ae(w,P){const Se=w.querySelector(`.au-field[data-f="${P}"]`),Oe=w.querySelector(`#au-${P}`),O=w.querySelector(`#au-${P}-err`),xe=oe[P]??"";Se?.classList.toggle("bad",!!xe),Oe?.setAttribute("aria-invalid",xe?"true":"false"),O&&(O.textContent=xe)}function De(w){const P=w.querySelector("#au-rs-ferr");if(P)if(be){P.hidden=!1;const Se=P.querySelector('[data-role="rs-ferr-text"]');Se&&(Se.textContent=be)}else P.hidden=!0}function we(){const w=e.querySelector('form[data-form="login"] fieldset'),P=e.querySelector('form[data-form="login"] button[type="submit"]');w&&(w.disabled=E),P&&(P.disabled=E,P.innerHTML=E?'<span class="au-spinner" aria-hidden="true"></span><span>正在登录…</span>':"<span>登录</span>")}function Qe(w,P){W.close(!1),Z=P??(document.activeElement instanceof HTMLElement?document.activeElement:null),V=w,R(),w==="reset"?e.querySelector(ee===1?"#au-rs_id":"#au-rs_code")?.focus():e.querySelector('[data-role="modal-host"] .au-account-dlg')?.focus()}function Ve(w=!0){if(!V)return;W.close(!1),V=null,Ze+=1,le=!1,K(),me(),R();const P=Z;Z=null,w&&P&&document.contains(P)&&P.focus({preventScroll:!0})}function Be(w){const P=w?"au-account-scrim is-no-anim":"au-account-scrim";if(ee===1){const Oe=de.trim().length>0&&!le;return`
        <div class="${P}" data-role="modal-scrim">
          <section class="au-account-dlg au-reset-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
            <div class="dh">
              <h2 id="au-dlg-title">重置密码</h2>
              <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${So}</button>
            </div>
            <div class="db">
              <p class="au-dlead">输入注册时使用的电子邮箱或手机号码，验证后即可设置新密码。</p>
              <form id="au-reset-form" novalidate>
                <fieldset ${le?"disabled":""}>
                  <div class="au-field ${oe.rs_id?"bad":""}" data-f="rs_id">
                    <div class="au-lab"><label for="au-rs_id">电子邮箱或手机号码</label></div>
                    <div class="au-ctl">
                      <input id="au-rs_id" name="rs_id" class="au-in" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(de)}" aria-invalid="${oe.rs_id?"true":"false"}" />
                    </div>
                    <p class="au-err" id="au-rs_id-err" aria-live="polite">${n(oe.rs_id??"")}</p>
                  </div>
                  <div class="au-ferr" id="au-rs-ferr" role="alert" ${be?"":"hidden"}>
                    ${Ja}
                    <span data-role="rs-ferr-text">${n(be)}</span>
                  </div>
                </fieldset>
              </form>
            </div>
            <div class="df">
              <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">取消</button>
              <button type="submit" form="au-reset-form" class="au-dlg-btn au-dlg-btn--primary" data-role="reset-submit" ${Oe?"":"disabled"}>
                ${le?'<span class="au-spinner" aria-hidden="true"></span><span>发送中…</span>':"<span>发送验证码</span>"}
              </button>
            </div>
          </section>
        </div>
      `}return`
      <div class="${P}" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">重置密码</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${So}</button>
          </div>
          <div class="db">
            <div class="au-notice-soft au-reset-step-notice" role="status" aria-live="polite">
              <span class="au-notice-main">${Yo}<span>如该账户已注册，验证码已发送至 ${n(fe)}</span></span>
              <button type="button" class="au-notice-action" data-act="reset-back-step1" ${le?"disabled":""}>更换账户</button>
            </div>
            <form id="au-reset-confirm-form" novalidate>
              <fieldset ${le?"disabled":""}>
                <div class="au-field ${oe.rs_code?"bad":""}" data-f="rs_code">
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
                    <input id="au-rs_code" name="rs_code" class="au-in has-code-btn" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(pe)}" aria-invalid="${oe.rs_code?"true":"false"}" />
                    <button type="button" class="au-suffix au-getcode" data-act="reset-resend" ${se>0||le?"disabled":""}>
                      ${se>0?`${se} 秒后重发`:"重新获取"}
                    </button>
                  </div>
                  <p class="au-err" id="au-rs_code-err" aria-live="polite">${n(oe.rs_code??"")}</p>
                </div>

                <div class="au-field ${oe.rs_pwd?"bad":""}" data-f="rs_pwd">
                  <div class="au-lab">
                    <span class="au-lab-group">
                      <label for="au-rs_pwd">设置新密码</label>
                      ${Un("au-rs-pwd-info","设置新密码说明",Us)}
                    </span>
                  </div>
                  <div class="au-ctl">
                    <input id="au-rs_pwd" name="rs_pwd" class="au-in has-suffix" type="${B?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(re)}" aria-invalid="${oe.rs_pwd?"true":"false"}" />
                    <button type="button" class="au-suffix au-eye" data-act="reset-toggle-eye" aria-controls="au-rs_pwd" aria-label="${B?"隐藏密码":"显示密码"}">
                      ${B?tn:en}
                    </button>
                  </div>
                  <p class="au-err" id="au-rs_pwd-err" aria-live="polite">${n(oe.rs_pwd??"")}</p>
                </div>

                <div class="au-ferr" id="au-rs-ferr" role="alert" ${be?"":"hidden"}>
                  ${Ja}
                  <span data-role="rs-ferr-text">${n(be)}</span>
                </div>
              </fieldset>
            </form>
          </div>
          <div class="df">
            <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">取消</button>
            <button type="submit" form="au-reset-confirm-form" class="au-dlg-btn au-dlg-btn--primary" data-role="reset-confirm" ${le?"disabled":""}>
              ${le?'<span class="au-spinner" aria-hidden="true"></span><span>正在重置…</span>':"<span>确认重置</span>"}
            </button>
          </div>
        </section>
      </div>
    `}function Le(w){return V?V==="reset"?Be(w):V==="contact"?Ll():"":""}function R(){const w=e.querySelector('[data-role="modal-host"]');if(!w)return;const P=w.childElementCount>0;if(me(),W.close(!1),w.innerHTML=Le(P),!V)return;W.bind(w),D=Fl(w.querySelector(".au-account-dlg")),ue=Ml(w),w.querySelectorAll('[data-act="close-modal"]').forEach(u=>{u.addEventListener("click",()=>Ve())}),w.querySelector('[data-role="modal-scrim"]')?.addEventListener("click",u=>{u.target===u.currentTarget&&Ve()});const Se=w.querySelector("#au-rs_id"),Oe=w.querySelector('[data-role="reset-submit"]');Se?.addEventListener("input",()=>{de=Se.value,Oe&&(Oe.disabled=de.trim().length===0||le),(oe.rs_id||be)&&(delete oe.rs_id,be="",ae(w,"rs_id"),De(w))}),w.querySelector("#au-reset-form")?.addEventListener("submit",async u=>{if(u.preventDefault(),le)return;oe={},be="";const _=zt(Se?.value??de);de=_;const X=Xo(_);if(X){oe.rs_id=X,ae(w,"rs_id"),Se?.focus({preventScroll:!0});return}const ie=++Ze;le=!0,R();try{const nt=await t.sendVerificationCode({target:_,purpose:"reset"});if(C||V!=="reset"||ie!==Ze)return;le=!1,fe=nt.maskedTarget||Qa(_),pe="",re="",oe={},be="",ee=2,G(nt.cooldownSeconds||60),R(),e.querySelector("#au-rs_code")?.focus({preventScroll:!0})}catch(nt){if(C||V!=="reset"||ie!==Ze)return;le=!1,be=nt instanceof Error?nt.message:"暂时无法发送验证码，请稍后再试。",R(),e.querySelector("#au-rs_id")?.focus({preventScroll:!0})}}),w.querySelector('[data-act="reset-back-step1"]')?.addEventListener("click",()=>{le||(Ze+=1,K(),ee=1,pe="",re="",oe={},be="",R(),e.querySelector("#au-rs_id")?.focus({preventScroll:!0}))});const O=w.querySelector("#au-rs_code"),xe=w.querySelector("#au-rs_pwd");O?.addEventListener("input",()=>{pe=O.value.replace(/\D/g,"").slice(0,6),O.value=pe,(oe.rs_code||be)&&(delete oe.rs_code,be="",ae(w,"rs_code"),De(w))}),xe?.addEventListener("input",()=>{re=xe.value,(oe.rs_pwd||be)&&(delete oe.rs_pwd,be="",ae(w,"rs_pwd"),De(w))}),w.querySelector('[data-act="reset-toggle-eye"]')?.addEventListener("click",u=>{B=!B;const _=u.currentTarget;if(xe){const X=xe.selectionStart,ie=xe.selectionEnd;xe.type=B?"text":"password",xe.focus({preventScroll:!0}),X!==null&&ie!==null&&xe.setSelectionRange(X,ie)}_.setAttribute("aria-label",B?"隐藏密码":"显示密码"),_.innerHTML=B?tn:en}),w.querySelector('[data-act="reset-resend"]')?.addEventListener("click",async()=>{if(se>0||le)return;const u=zt(de),_=++Ze,X=w.querySelector('[data-act="reset-resend"]');X&&(X.disabled=!0,X.textContent="发送中…"),be="",De(w);try{const ie=await t.sendVerificationCode({target:u,purpose:"reset"});if(C||V!=="reset"||ee!==2||_!==Ze)return;fe=ie.maskedTarget||Qa(u),G(ie.cooldownSeconds||60),X&&(X.disabled=!0,X.textContent=`${se} 秒后重发`),O?.focus({preventScroll:!0})}catch(ie){if(C||V!=="reset"||ee!==2||_!==Ze)return;X&&(X.disabled=!1,X.textContent="重新获取"),be=ie instanceof Error?ie.message:"暂时无法发送验证码，请稍后再试。",De(w)}}),w.querySelector("#au-reset-confirm-form")?.addEventListener("submit",async u=>{if(u.preventDefault(),le)return;oe={},be="",/^\d{6}$/.test(pe.trim())||(oe.rs_code="请输入 6 位验证码");const _=Vs(re);if(_&&(oe.rs_pwd=_),ae(w,"rs_code"),ae(w,"rs_pwd"),De(w),Object.keys(oe).length>0){const ie=Object.keys(oe)[0];w.querySelector(`#au-${ie}`)?.focus({preventScroll:!0});return}const X=zt(de);le=!0,R();try{if(await t.confirmPasswordReset({account:X,verificationCode:pe.trim(),newPassword:re}),C)return;Ve(!1),i=X,m="",zs(X)&&(g=X),h="",$={},s?z("password",!1):(U(),ce()),Y("密码已重置，请使用新密码登录"),e.querySelector("#au-pwd")?.focus({preventScroll:!0})}catch(ie){if(C||V!=="reset")return;le=!1,be=ie instanceof Error?ie.message:"验证码不正确或已过期，请检查后重试。",R(),e.querySelector("#au-rs_code")?.focus({preventScroll:!0})}})}function U(){W.close(!1);const w=`
      <span data-role="login-novcode-wrap" ${x?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-login-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-login-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-login-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `,P=s?`
        <div class="au-field ${$.sphone?"bad":""}" data-f="sphone">
          <div class="au-lab"><label for="au-sphone">手机号码</label></div>
          <div class="au-ctl">
            <input id="au-sphone" name="sphone" class="au-in has-code-btn" type="tel" inputmode="tel" autocomplete="tel" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(g)}" aria-invalid="${$.sphone?"true":"false"}" />
            <button type="button" class="au-suffix au-getcode" data-act="send-sms" ${b>0?"disabled":""}>
              ${b>0?`${b} 秒后重发`:x?"重新获取":"获取验证码"}
            </button>
          </div>
          <p class="au-err" id="au-sphone-err" aria-live="polite">${n($.sphone??"")}</p>
          <p class="au-hint" id="au-sphone-hint" role="status" aria-live="polite">${x?`验证码已发送至 ${n(x)}`:""}</p>
        </div>
      `:`
        <div class="au-field ${$.id?"bad":""}" data-f="id">
          <div class="au-lab"><label for="au-id">电子邮箱或手机号码</label></div>
          <div class="au-ctl">
            <input id="au-id" name="id" class="au-in" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(i)}" aria-invalid="${$.id?"true":"false"}" />
          </div>
          <p class="au-err" id="au-id-err" aria-live="polite">${n($.id??"")}</p>
        </div>
      `,Se=s?`
        <div class="au-field ${$.scode?"bad":""}" data-f="scode">
          <div class="au-lab">
            <label for="au-scode">短信验证码</label>
            ${w}
          </div>
          <div class="au-ctl">
            <input id="au-scode" name="scode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(v)}" aria-invalid="${$.scode?"true":"false"}" />
          </div>
          <p class="au-err" id="au-scode-err" aria-live="polite">${n($.scode??"")}</p>
        </div>
      `:`
        <div class="au-field ${$.pwd?"bad":""}" data-f="pwd">
          <div class="au-lab">
            <label for="au-pwd">密码</label>
            <button type="button" class="au-textbtn au-login-forgot" data-act="open-reset"><span>忘记密码？</span></button>
          </div>
          <div class="au-ctl">
            <input id="au-pwd" name="pwd" class="au-in has-suffix" type="${r?"text":"password"}" autocomplete="current-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(m)}" aria-invalid="${$.pwd?"true":"false"}" />
            <button type="button" class="au-suffix au-eye" data-act="toggle-eye" aria-controls="au-pwd" aria-label="${r?"隐藏密码":"显示密码"}">
              ${r?tn:en}
            </button>
          </div>
          <p class="au-err" id="au-pwd-err" aria-live="polite">${n($.pwd??"")}</p>
        </div>
      `,Oe=e.querySelector('[data-role="fields-host"]');Oe&&(Oe.innerHTML=`${P}${Se}`,ke(Oe))}function z(w,P=!1){const Se=w==="sms";s===Se||E||(Se&&!g.trim()&&zs(i)?g=i.trim():!Se&&!i.trim()&&g.trim()&&(i=g.trim()),s=Se,$={},h="",e.querySelectorAll('[data-act="switch-mode"]').forEach(Oe=>{const O=Oe.dataset.mode===w;Oe.setAttribute("aria-selected",String(O)),Oe.tabIndex=O?0:-1,O&&P&&Oe.focus({preventScroll:!0})}),ve(!0),U(),ce(),P||(s?x?e.querySelector("#au-scode")?.focus({preventScroll:!0}):g.trim()?e.querySelector('[data-act="send-sms"]')?.focus({preventScroll:!0}):e.querySelector("#au-sphone")?.focus({preventScroll:!0}):e.querySelector(i.trim()?"#au-pwd":"#au-id")?.focus({preventScroll:!0})))}function ke(w){W.bind(w);const P=w.querySelector("#au-id"),Se=w.querySelector("#au-pwd"),Oe=w.querySelector("#au-sphone"),O=w.querySelector("#au-scode");P?.addEventListener("input",()=>{i=P.value,($.id||h)&&(delete $.id,h="",Xe("id"),ce())}),Se?.addEventListener("input",()=>{m=Se.value,($.pwd||h)&&(delete $.pwd,h="",Xe("pwd"),ce())}),Oe?.addEventListener("input",()=>{if(g=Oe.value,y+=1,x||b>0){x="",at();const xe=w.querySelector("#au-sphone-hint");xe&&(xe.textContent="");const u=w.querySelector('[data-role="login-novcode-wrap"]');u&&(u.hidden=!0),W.close(!1);const _=w.querySelector('[data-act="send-sms"]');_&&(_.disabled=!1,_.textContent="获取验证码")}($.sphone||h)&&(delete $.sphone,h="",Xe("sphone"),ce())}),O?.addEventListener("input",()=>{v=O.value.replace(/\D/g,"").slice(0,6),O.value=v,($.scode||h)&&(delete $.scode,h="",Xe("scode"),ce())}),w.querySelector('[data-act="toggle-eye"]')?.addEventListener("click",xe=>{r=!r;const u=xe.currentTarget,_=w.querySelector("#au-pwd");if(_){const X=_.selectionStart,ie=_.selectionEnd;_.type=r?"text":"password",_.focus({preventScroll:!0}),X!==null&&ie!==null&&_.setSelectionRange(X,ie)}u.setAttribute("aria-label",r?"隐藏密码":"显示密码"),u.innerHTML=r?tn:en}),w.querySelector('[data-act="send-sms"]')?.addEventListener("click",async()=>{const xe=Xa(g);if(xe){$={...$,sphone:xe},Xe("sphone"),w.querySelector("#au-sphone")?.focus({preventScroll:!0});return}delete $.sphone,Xe("sphone");const u=zt(g),_=++y,X=w.querySelector('[data-act="send-sms"]');X&&(X.disabled=!0,X.textContent="发送中…");try{const ie=await t.sendVerificationCode({target:u,purpose:"login"});if(C||_!==y||zt(g)!==u)return;x=ie.maskedTarget||Qa(u);const nt=w.querySelector("#au-sphone-hint");nt&&(nt.textContent=`验证码已发送至 ${x}`);const it=w.querySelector('[data-role="login-novcode-wrap"]');it&&(it.hidden=!1),ne(ie.cooldownSeconds||60),X&&(X.disabled=!0,X.textContent=`${b} 秒后重发`),w.querySelector("#au-scode")?.focus({preventScroll:!0})}catch(ie){if(C||_!==y||zt(g)!==u)return;X&&(X.disabled=!1,X.textContent=x?"重新获取":"获取验证码"),h=ie instanceof Error?ie.message:"暂时无法发送验证码，请稍后再试。",ce()}}),w.querySelector('[data-act="open-reset"]')?.addEventListener("click",xe=>{ee=1,de=(s?g:i).trim(),fe="",pe="",re="",B=!1,le=!1,oe={},be="",K(),Qe("reset",xe.currentTarget)})}e.innerHTML=`
    <div class="au au-split">
      <section class="au-left">
        <div class="au-center">
          <main class="au-group">
            <div class="au-logo">${kl}</div>
            <h1 class="au-h1">登录</h1>
            ${f?`<div class="au-notice-soft au-login-notice" data-role="login-notice" role="status">${Yo}<span>${n(f)}</span></div>`:""}
            <div class="au-mode-seg" role="tablist" aria-label="登录方式" data-role="mode-seg">
              <span class="au-mode-indicator" aria-hidden="true"></span>
              <button type="button" role="tab" aria-selected="true" tabindex="0" class="au-mode-tab" data-act="switch-mode" data-mode="password">密码登录</button>
              <button type="button" role="tab" aria-selected="false" tabindex="-1" class="au-mode-tab" data-act="switch-mode" data-mode="sms">短信登录</button>
            </div>
            <form data-form="login" novalidate>
              <fieldset>
                <div data-role="fields-host"></div>
                <div class="au-ferr" id="au-login-ferr" role="alert" hidden>
                  ${Ja}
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
        ${El()}
      </section>
      <aside class="au-art" aria-hidden="true">
        <div class="au-art-frame">
          <img src="./media/auth-hero.webp" alt="" />
        </div>
      </aside>
    </div>
    <div data-role="modal-host"></div>
  `,e.querySelector('input[name="keep"]')?.addEventListener("change",w=>{c=w.currentTarget.checked}),e.querySelector('form[data-form="login"]')?.addEventListener("submit",async w=>{if(w.preventDefault(),!E){if($={},h="",s){const P=Xa(g);P&&($.sphone=P),/^\d{6}$/.test(v.trim())||($.scode="请输入 6 位验证码"),Xe("sphone"),Xe("scode")}else i.trim()||($.id="请输入电子邮箱或手机号码"),m||($.pwd="请输入密码"),Xe("id"),Xe("pwd");if(ce(),Object.keys($).length>0){const P=Object.keys($)[0];e.querySelector(`#au-${P}`)?.focus({preventScroll:!0});return}E=!0,we();try{const P=await t.login({method:s?"sms":"password",account:zt(s?g:i),...s?{smsCode:v.trim()}:{password:m},rememberMe:c});if(C)return;$e(),a(P)}catch(P){if(C)return;E=!1,h=P instanceof Error?P.message:s?"验证码不正确或已过期":"账户或密码不正确",we(),ce()}}}),e.querySelector('[data-act="open-register"]')?.addEventListener("click",()=>{o?.onOpenRegister?($e(),o.onOpenRegister()):window.location.hash="#register"}),e.querySelectorAll('[data-act="switch-mode"]').forEach(w=>{w.addEventListener("click",()=>{const P=w.dataset.mode;P&&z(P,!1)}),w.addEventListener("keydown",P=>{const Se=s?"sms":"password",Oe=Ta.indexOf(Se);P.key==="ArrowRight"?(P.preventDefault(),z(Ta[(Oe+1)%Ta.length],!0)):P.key==="ArrowLeft"?(P.preventDefault(),z(Ta[(Oe-1+Ta.length)%Ta.length],!0)):P.key==="Home"?(P.preventDefault(),z(Ta[0],!0)):P.key==="End"&&(P.preventDefault(),z(Ta[Ta.length-1],!0))})}),e.querySelector('[data-act="open-contact"]')?.addEventListener("click",w=>{Qe("contact",w.currentTarget)}),U(),ve(!1),q=Al(e),i.trim()&&e.querySelector("#au-pwd")?.focus({preventScroll:!0}),document.fonts?.ready.then(()=>{C||ve(!1)})}const Ra=["join","apply"],yn=1e3,On=50,Go=60,dl=110,mo=new WeakMap;function xd(e){mo.get(e)?.()}function kd(e,t,a){mo.get(e)?.(),e.classList.add("bare-login");let o=!1,s=a.initialMode??"join",r=null,i=null,m=null,g=null,v=null,c=a.initialJoinReceipt??null,f=a.initialApplyReceipt??null,$="",h=!1,E=null;const x=(a.inviteToken??"").trim(),b=!!(a.isInviteRoute||x),d=a.currentSession??null;let y=!!(b&&x),V=null,ee="",de="",fe="",pe="",re="",B=0,le=null,oe=0,be="",se=!1,Ue=!1,Ze=Ai(a.prefillCode??""),Z="",D=!1,ue=0,q="",C="",W="",J="",ve="",We=!1,at=!1,K="",me=0,$e=null,ne=0,G="",Y="",ce="",Xe="",ae="",De="",we="",Qe="",Ve="",Be=!1,Le="",R=0,U=null,z=0,ke=null,w={},P="",Se=!1;const Oe=Cl();function O(S){if(S.key==="Escape"){if(Oe.isOpen()){S.preventDefault(),Oe.close(!0);return}r&&(S.preventDefault(),Xt())}}function xe(S){const F=e.querySelector('[data-role="reg-seg"]'),j=F?.querySelector(".au-mode-indicator"),A=F?.querySelector('.au-mode-tab[aria-selected="true"]');!j||!A||(j.style.transition=S?"":"none",j.style.transform=`translateX(${A.offsetLeft}px)`,j.style.width=`${A.offsetWidth}px`,S||(j.offsetWidth,j.style.transition=""))}function u(){xe(!1)}function _(){me=0,$e!==null&&(window.clearInterval($e),$e=null)}function X(){R=0,U!==null&&(window.clearInterval(U),U=null)}function ie(){B=0,le!==null&&(window.clearInterval(le),le=null)}function nt(){g?.(),g=null,v?.(),v=null}function it(){o=!0,E?.(),E=null,nt(),Oe.destroy(),_(),X(),ie(),ke!==null&&(window.clearTimeout(ke),ke=null),document.removeEventListener("keydown",O),window.removeEventListener("resize",u),e.classList.remove("bare-login"),mo.get(e)===it&&mo.delete(e)}document.addEventListener("keydown",O),window.addEventListener("resize",u),mo.set(e,it);function It(S){_(),me=S,$e=window.setInterval(()=>{me-=1,me<=0&&_();const F=e.querySelector('[data-act="jn-send-code"]');F&&(F.disabled=me>0,F.textContent=me>0?`${me} 秒后重发`:K?"重新获取":"获取验证码")},1e3)}function yt(S){X(),R=S,U=window.setInterval(()=>{R-=1,R<=0&&X();const F=e.querySelector('[data-act="ap-send-code"]');F&&(F.disabled=R>0,F.textContent=R>0?`${R} 秒后重发`:Le?"重新获取":"获取验证码")},1e3)}function Pe(){const S=e.querySelector("#au-reg-ferr");if(S)if(P){S.hidden=!1;const F=S.querySelector('[data-role="ferr-text"]');F&&(F.textContent=P)}else S.hidden=!0}function _e(S){const F=e.querySelector(`.au-field[data-f="${S}"]`),j=e.querySelector(`#au-${S}`),A=e.querySelector(`#au-${S}-err`),T=w[S]??"";F?.classList.toggle("bad",!!T),j?.setAttribute("aria-invalid",T?"true":"false"),A&&(A.textContent=T)}function Ke(S,F){const j=e.querySelector("form[data-reg-form] fieldset"),A=e.querySelector('form[data-reg-form] button[type="submit"]');j&&(j.disabled=Se),A&&(A.disabled=Se,A.innerHTML=Se?`<span class="au-spinner" aria-hidden="true"></span><span>${n(S)}</span>`:`<span>${n(F)}</span>`)}function je(S,F){Oe.close(!1),i=F??(document.activeElement instanceof HTMLElement?document.activeElement:null),r=S,Wt(),e.querySelector('[data-role="modal-host"] .au-account-dlg')?.focus()}function Xt(){if(!r)return;r=null,m=null,nt(),Wt();const S=i;i=null,S&&document.contains(S)&&S.focus({preventScroll:!0})}function ra(){return`
      <div class="au-account-scrim" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="alertdialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">请阅读并同意</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${So}</button>
          </div>
          <div class="db">
            <p class="au-dlead" style="margin-bottom:0;">
              发送验证码前，请先阅读并同意 PACOM
              ${Ya?`<a class="au-consent-link" href="${n(Ya)}" target="_blank" rel="noopener noreferrer">隐私政策</a>和<a class="au-consent-link" href="${n(Ya)}" target="_blank" rel="noopener noreferrer">使用条款</a>`:"《隐私政策》和《使用条款》"}。
            </p>
          </div>
          <div class="df">
            <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">取消</button>
            <button type="button" class="au-dlg-btn au-dlg-btn--primary" data-act="consent-confirm">同意并发送</button>
          </div>
        </section>
      </div>
    `}function ka(){return`
      <div class="au-account-scrim" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="alertdialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">撤回加入申请</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${So}</button>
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
    `}function Wt(){const S=e.querySelector('[data-role="modal-host"]');if(S){if(nt(),!r){S.innerHTML="";return}S.innerHTML=r==="contact"?Ll():r==="withdraw_confirm"?ka():ra(),g=Fl(S.querySelector(".au-account-dlg")),v=Ml(S),S.querySelectorAll('[data-act="close-modal"]').forEach(F=>{F.addEventListener("click",()=>Xt())}),S.querySelector('[data-role="modal-scrim"]')?.addEventListener("click",F=>{F.target===F.currentTarget&&Xt()}),S.querySelector('[data-act="consent-confirm"]')?.addEventListener("click",()=>{const F=m;m=null,r=null,nt(),Wt(),F?.()}),S.querySelector('[data-act="withdraw-confirm"]')?.addEventListener("click",async()=>{if(!(!c||!t.withdrawJoinApplication||h)){r=null,nt(),Wt(),h=!0,P="",te();try{if(await t.withdrawJoinApplication(c.requestId,c.withdrawToken),o)return;h=!1,c=null,J="",K="",ne+=1,_(),$="申请已撤回，修改信息并重新验证后即可再次提交。",te()}catch(F){if(o)return;h=!1,P=F instanceof Error?F.message:"暂时无法撤回申请，请稍后再试。",te()}}})}}function Zt(S,F,j,A){return`
      <div class="au-field au-consent-field ${w[A]?"bad":""}" data-f="${A}">
        <div class="au-check au-consent-row">
          <input id="${S}" type="checkbox" name="${F}" ${j?"checked":""} aria-invalid="${w[A]?"true":"false"}" />
          <span class="au-consent-text">
            <label class="au-consent-label" for="${S}">我已阅读并同意 PACOM </label>${Ya?`<a class="au-consent-link" href="${n(Ya)}" target="_blank" rel="noopener noreferrer">隐私政策</a><label class="au-consent-label" for="${S}">和</label><a class="au-consent-link" href="${n(Ya)}" target="_blank" rel="noopener noreferrer">使用条款</a>`:`<label class="au-consent-label" for="${S}">《隐私政策》和《使用条款》</label>`}
          </span>
        </div>
        <p class="au-err" id="au-${A}-err" aria-live="polite">${n(w[A]??"")}</p>
      </div>
    `}async function St(S){const F=S.replace(/\D/g,"");if(F.length!==9){Z="",D=!1,At();return}const j=++ue;D=!0,Z="",At();try{const A=await t.resolveInviteCode(F);if(o||j!==ue)return;D=!1,A.valid&&A.organizationName?(Z=A.organizationName,delete w.jn_code):(Z="",w.jn_code=A.message??"邀请码不正确或已失效，请向机构管理员确认。"),_e("jn_code"),At()}catch(A){if(o||j!==ue)return;D=!1,Z="",w.jn_code=A instanceof Error?A.message:"暂时无法核验邀请码，请稍后再试。",_e("jn_code"),At()}}function At(){const S=e.querySelector('[data-role="jn-code-match"]'),F=e.querySelector('[data-role="jn-nocode-wrap"]');S&&(Z?(S.hidden=!1,S.innerHTML=`${Ei}<span>目标机构：${n(Z)}</span>`):(S.hidden=!0,S.innerHTML="")),F&&(F.hidden=!!Z)}function ga(){const S=`
      <span data-role="jn-nocode-wrap" ${Z?"hidden":""}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-jn-nocode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-jn-nocode-pop"><span>没有邀请码？</span></button>
        <span id="au-jn-nocode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="没有邀请码说明" hidden>
          <span class="ws-info-text">请向所在机构的管理员获取 9 位邀请码；如需为新企业开通，请切换上方「申请开通机构」。</span>
        </span>
      </span>
    `,F=`
      <span data-role="jn-novcode-wrap" ${K?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-jn-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-jn-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-jn-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认邮箱或手机号码无误，检查垃圾邮件或短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `;return`
      <p class="au-lead">填写机构 9 位邀请码，管理员批准后即可访问。</p>
      ${$?`<div class="au-notice-soft au-form-notice" data-role="jn-form-notice" role="status">${Yo}<span>${n($)}</span></div>`:""}
      <form class="au-reg-form" data-reg-form="join" novalidate>
        <fieldset ${Se?"disabled":""}>
          <div class="au-field ${w.jn_code?"bad":""}" data-f="jn_code">
            <div class="au-lab">
              <label for="au-jn_code">机构邀请码</label>
              ${S}
            </div>
            <div class="au-ctl">
              <input id="au-jn_code" name="jn_code" class="au-in" type="text" inputmode="numeric" autocomplete="off" maxlength="11" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(Ze)}" aria-invalid="${w.jn_code?"true":"false"}" />
            </div>
            <div class="au-code-match" data-role="jn-code-match" role="status" aria-live="polite" ${Z?"":"hidden"}>
              ${Z?`${Ei}<span>目标机构：${n(Z)}</span>`:""}
            </div>
            <p class="au-err" id="au-jn_code-err" aria-live="polite">${n(w.jn_code??"")}</p>
          </div>

          <div class="au-field ${w.jn_name?"bad":""}" data-f="jn_name">
            <div class="au-lab"><label for="au-jn_name">姓名</label></div>
            <div class="au-ctl">
              <input id="au-jn_name" name="jn_name" class="au-in" type="text" autocomplete="name" value="${n(q)}" aria-invalid="${w.jn_name?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_name-err" aria-live="polite">${n(w.jn_name??"")}</p>
          </div>

          <div class="au-field ${w.jn_dept?"bad":""}" data-f="jn_dept">
            <div class="au-lab"><label for="au-jn_dept">部门 / 职务<span class="fld-opt">选填</span></label></div>
            <div class="au-ctl">
              <input id="au-jn_dept" name="jn_dept" class="au-in" type="text" autocomplete="organization-title" value="${n(C)}" aria-invalid="${w.jn_dept?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_dept-err" aria-live="polite">${n(w.jn_dept??"")}</p>
          </div>

          <div class="au-field ${w.jn_account?"bad":""}" data-f="jn_account">
            <div class="au-lab"><label for="au-jn_account">电子邮箱或手机号码</label></div>
            <div class="au-ctl">
              <input id="au-jn_account" name="jn_account" class="au-in has-code-btn" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(W)}" aria-invalid="${w.jn_account?"true":"false"}" />
              <button type="button" class="au-suffix au-getcode" data-act="jn-send-code" ${me>0?"disabled":""}>
                ${me>0?`${me} 秒后重发`:K?"重新获取":"获取验证码"}
              </button>
            </div>
            <p class="au-err" id="au-jn_account-err" aria-live="polite">${n(w.jn_account??"")}</p>
            <p class="au-hint" id="au-jn_account-hint" role="status" aria-live="polite">${K?`验证码已发送至 ${n(K)}`:""}</p>
          </div>

          <div class="au-field ${w.jn_vcode?"bad":""}" data-f="jn_vcode">
            <div class="au-lab">
              <label for="au-jn_vcode">验证码</label>
              ${F}
            </div>
            <div class="au-ctl">
              <input id="au-jn_vcode" name="jn_vcode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(J)}" aria-invalid="${w.jn_vcode?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_vcode-err" aria-live="polite">${n(w.jn_vcode??"")}</p>
          </div>

          <div class="au-field ${w.jn_pwd?"bad":""}" data-f="jn_pwd">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-jn_pwd">设置密码</label>
                ${Un("au-jn-pwd-info","设置密码说明",Us)}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-jn_pwd" name="jn_pwd" class="au-in has-suffix" type="${We?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(ve)}" aria-invalid="${w.jn_pwd?"true":"false"}" />
              <button type="button" class="au-suffix au-eye" data-act="jn-toggle-eye" aria-controls="au-jn_pwd" aria-label="${We?"隐藏密码":"显示密码"}">
                ${We?tn:en}
              </button>
            </div>
            <p class="au-err" id="au-jn_pwd-err" aria-live="polite">${n(w.jn_pwd??"")}</p>
          </div>

          ${Zt("au-jn_consent","jn_consent",at,"jn_consent")}

          <div class="au-ferr" id="au-reg-ferr" role="alert" ${P?"":"hidden"}>
            ${Ja}
            <span data-role="ferr-text">${n(P)}</span>
          </div>

          <button type="submit" class="au-primary" ${Se?"disabled":""}>
            ${Se?'<span class="au-spinner" aria-hidden="true"></span><span>正在提交…</span>':"<span>注册并申请加入</span>"}
          </button>
        </fieldset>
      </form>
    `}function Mt(){const S=qi(Y),F=La(Ve),j=F>=yn*.8?`${F} / ${yn}`:"",A=`
      <span data-role="ap-novcode-wrap" ${Le?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-ap-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-ap-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-ap-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `;return`
      <p class="au-lead">提交企业信息，经 PACOM 审核通过后开通机构。</p>
      <form class="au-reg-form" data-reg-form="apply" novalidate>
        <fieldset ${Se?"disabled":""}>
          <div class="au-field ${w.ap_org?"bad":""}" data-f="ap_org">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-ap_org">机构名称</label>
                ${Un("au-ap-org-info","机构名称说明",["请填写营业执照等登记证书上的完整名称。"])}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-ap_org" name="ap_org" class="au-in" type="text" autocomplete="organization" value="${n(G)}" aria-invalid="${w.ap_org?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_org-err" aria-live="polite">${n(w.ap_org??"")}</p>
          </div>

          <div class="au-field ${w.ap_region?"bad":""}" data-f="ap_region">
            <div class="au-lab"><label for="au-ap_prov">所在地区</label></div>
            <div class="au-row-eq">
              <div class="au-select-wrap">
                <select id="au-ap_prov" name="ap_prov" class="au-select ${Y?"":"is-placeholder"}" aria-label="省份" aria-invalid="${w.ap_region?"true":"false"}">
                  <option value="" ${Y?"":"selected"}>省份</option>
                  ${jl.map(([T])=>`<option value="${n(T)}" ${Y===T?"selected":""}>${n(T)}</option>`).join("")}
                </select>
                ${Li}
              </div>
              <div class="au-select-wrap">
                <select id="au-ap_city" name="ap_city" class="au-select ${ce?"":"is-placeholder"}" aria-label="城市" ${Y?"":"disabled"} aria-invalid="${w.ap_region?"true":"false"}">
                  <option value="" ${ce?"":"selected"}>城市</option>
                  ${S.map(T=>`<option value="${n(T)}" ${ce===T?"selected":""}>${n(T)}</option>`).join("")}
                </select>
                ${Li}
              </div>
            </div>
            <p class="au-err" id="au-ap_region-err" aria-live="polite">${n(w.ap_region??"")}</p>
          </div>

          <div class="au-field ${w.ap_name?"bad":""}" data-f="ap_name">
            <div class="au-lab"><label for="au-ap_name">姓名</label></div>
            <div class="au-ctl">
              <input id="au-ap_name" name="ap_name" class="au-in" type="text" autocomplete="name" value="${n(Xe)}" aria-invalid="${w.ap_name?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_name-err" aria-live="polite">${n(w.ap_name??"")}</p>
          </div>

          <div class="au-field ${w.ap_dept?"bad":""}" data-f="ap_dept">
            <div class="au-lab"><label for="au-ap_dept">部门 / 职务<span class="fld-opt">选填</span></label></div>
            <div class="au-ctl">
              <input id="au-ap_dept" name="ap_dept" class="au-in" type="text" autocomplete="organization-title" value="${n(ae)}" aria-invalid="${w.ap_dept?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_dept-err" aria-live="polite">${n(w.ap_dept??"")}</p>
          </div>

          <div class="au-field ${w.ap_email?"bad":""}" data-f="ap_email">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-ap_email">电子邮箱</label>
                ${Un("au-ap-email-info","电子邮箱说明",["审核结果与机构开通链接将发送至此邮箱，请填写常用工作邮箱。"])}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-ap_email" name="ap_email" class="au-in" type="email" inputmode="email" autocomplete="email" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(De)}" aria-invalid="${w.ap_email?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_email-err" aria-live="polite">${n(w.ap_email??"")}</p>
          </div>

          <div class="au-field ${w.ap_phone?"bad":""}" data-f="ap_phone">
            <div class="au-lab"><label for="au-ap_phone">手机号码</label></div>
            <div class="au-ctl">
              <input id="au-ap_phone" name="ap_phone" class="au-in has-code-btn" type="tel" inputmode="tel" autocomplete="tel" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(we)}" aria-invalid="${w.ap_phone?"true":"false"}" />
              <button type="button" class="au-suffix au-getcode" data-act="ap-send-code" ${R>0?"disabled":""}>
                ${R>0?`${R} 秒后重发`:Le?"重新获取":"获取验证码"}
              </button>
            </div>
            <p class="au-err" id="au-ap_phone-err" aria-live="polite">${n(w.ap_phone??"")}</p>
            <p class="au-hint" id="au-ap_phone-hint" role="status" aria-live="polite">${Le?`验证码已发送至 ${n(Le)}`:""}</p>
          </div>

          <div class="au-field ${w.ap_sms?"bad":""}" data-f="ap_sms">
            <div class="au-lab">
              <label for="au-ap_sms">短信验证码</label>
              ${A}
            </div>
            <div class="au-ctl">
              <input id="au-ap_sms" name="ap_sms" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(Qe)}" aria-invalid="${w.ap_sms?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_sms-err" aria-live="polite">${n(w.ap_sms??"")}</p>
          </div>

          <div class="au-field ${w.ap_overview?"bad":""}" data-f="ap_overview">
            <div class="au-lab"><label for="au-ap_overview">项目概况<span class="fld-opt">选填</span></label></div>
            <div class="ws-textarea-shell au-note-shell">
              <textarea id="au-ap_overview" name="ap_overview" class="au-in au-ta au-ta-std" rows="3" aria-invalid="${w.ap_overview?"true":"false"}">${n(Ve)}</textarea>
              <button type="button" class="ws-resize" data-space-resize="au-ap_overview" aria-label="调整项目概况输入框高度；按上下方向键调整"></button>
            </div>
            <p class="au-err" id="au-ap_overview-err" aria-live="polite">${n(w.ap_overview??"")}</p>
            <p class="au-hint au-char-count" id="au-ap_overview-count" ${j?"":"hidden"}>${n(j)}</p>
          </div>

          ${Zt("au-ap_consent","ap_consent",Be,"ap_consent")}

          <div class="au-ferr" id="au-reg-ferr" role="alert" ${P?"":"hidden"}>
            ${Ja}
            <span data-role="ferr-text">${n(P)}</span>
          </div>

          <button type="submit" class="au-primary" ${Se?"disabled":""}>
            ${Se?'<span class="au-spinner" aria-hidden="true"></span><span>正在提交…</span>':"<span>提交开通申请</span>"}
          </button>
        </fieldset>
      </form>
    `}async function na(){const S=Xo(W);if(S){w.jn_account=S,_e("jn_account"),e.querySelector("#au-jn_account")?.focus({preventScroll:!0});return}delete w.jn_account,_e("jn_account");const F=zt(W),j=++ne,A=e.querySelector('[data-act="jn-send-code"]');A&&(A.disabled=!0,A.textContent="发送中…");try{const T=await t.sendVerificationCode({target:F,purpose:"register_join",consentAcceptedAt:new Date().toISOString()});if(o||j!==ne||zt(W)!==F)return;K=T.maskedTarget||Qa(F);const ge=e.querySelector("#au-jn_account-hint");ge&&(ge.textContent=`验证码已发送至 ${K}`);const Fe=e.querySelector('[data-role="jn-novcode-wrap"]');Fe&&(Fe.hidden=!1),It(T.cooldownSeconds||60),A&&(A.disabled=!0,A.textContent=`${me} 秒后重发`),e.querySelector("#au-jn_vcode")?.focus({preventScroll:!0})}catch(T){if(o||j!==ne||zt(W)!==F)return;A&&(A.disabled=!1,A.textContent=K?"重新获取":"获取验证码"),P=T instanceof Error?T.message:"暂时无法发送验证码，请稍后再试。",Pe()}}async function Ia(){const S=Xa(we);if(S){w.ap_phone=S,_e("ap_phone"),e.querySelector("#au-ap_phone")?.focus({preventScroll:!0});return}delete w.ap_phone,_e("ap_phone");const F=zt(we),j=++z,A=e.querySelector('[data-act="ap-send-code"]');A&&(A.disabled=!0,A.textContent="发送中…");try{const T=await t.sendVerificationCode({target:F,purpose:"org_apply",consentAcceptedAt:new Date().toISOString()});if(o||j!==z||zt(we)!==F)return;Le=T.maskedTarget||Qa(F);const ge=e.querySelector("#au-ap_phone-hint");ge&&(ge.textContent=`验证码已发送至 ${Le}`);const Fe=e.querySelector('[data-role="ap-novcode-wrap"]');Fe&&(Fe.hidden=!1),yt(T.cooldownSeconds||60),A&&(A.disabled=!0,A.textContent=`${R} 秒后重发`),e.querySelector("#au-ap_sms")?.focus({preventScroll:!0})}catch(T){if(o||j!==z||zt(we)!==F)return;A&&(A.disabled=!1,A.textContent=Le?"重新获取":"获取验证码"),P=T instanceof Error?T.message:"暂时无法发送验证码，请稍后再试。",Pe()}}function ca(S){Oe.bind(S);const F=S.querySelector("#au-jn_code"),j=S.querySelector("#au-jn_name"),A=S.querySelector("#au-jn_dept"),T=S.querySelector("#au-jn_account"),ge=S.querySelector("#au-jn_vcode"),Fe=S.querySelector("#au-jn_pwd"),qe=S.querySelector("#au-jn_consent");F?.addEventListener("input",()=>{Ze=Ai(F.value),F.value=Ze,(w.jn_code||P)&&(delete w.jn_code,P="",_e("jn_code"),Pe()),St(Ze)}),j?.addEventListener("input",()=>{q=j.value,(w.jn_name||P)&&(delete w.jn_name,P="",_e("jn_name"),Pe())}),A?.addEventListener("input",()=>{C=A.value,w.jn_dept&&(delete w.jn_dept,_e("jn_dept"))}),T?.addEventListener("input",()=>{if(W=T.value,ne+=1,K||me>0){K="",_();const Te=S.querySelector("#au-jn_account-hint");Te&&(Te.textContent="");const ze=S.querySelector('[data-role="jn-novcode-wrap"]');ze&&(ze.hidden=!0),Oe.close(!1);const Ee=S.querySelector('[data-act="jn-send-code"]');Ee&&(Ee.disabled=!1,Ee.textContent="获取验证码")}(w.jn_account||P)&&(delete w.jn_account,P="",_e("jn_account"),Pe())}),ge?.addEventListener("input",()=>{J=ge.value.replace(/\D/g,"").slice(0,6),ge.value=J,(w.jn_vcode||P)&&(delete w.jn_vcode,P="",_e("jn_vcode"),Pe())}),Fe?.addEventListener("input",()=>{ve=Fe.value,(w.jn_pwd||P)&&(delete w.jn_pwd,P="",_e("jn_pwd"),Pe())}),qe?.addEventListener("change",()=>{at=qe.checked,at&&w.jn_consent&&(delete w.jn_consent,_e("jn_consent"))}),S.querySelector('[data-act="jn-toggle-eye"]')?.addEventListener("click",Te=>{We=!We;const ze=Te.currentTarget;if(Fe){const Ee=Fe.selectionStart,et=Fe.selectionEnd;Fe.type=We?"text":"password",Fe.focus({preventScroll:!0}),Ee!==null&&et!==null&&Fe.setSelectionRange(Ee,et)}ze.setAttribute("aria-label",We?"隐藏密码":"显示密码"),ze.innerHTML=We?tn:en}),S.querySelector('[data-act="jn-send-code"]')?.addEventListener("click",Te=>{const ze=Xo(W);if(ze){w.jn_account=ze,_e("jn_account"),T?.focus({preventScroll:!0});return}if(!at){m=()=>{at=!0,qe&&(qe.checked=!0),delete w.jn_consent,_e("jn_consent"),na()},je("consent_ask",Te.currentTarget);return}na()}),S.querySelector('form[data-reg-form="join"]')?.addEventListener("submit",async Te=>{if(Te.preventDefault(),Se)return;w={},P="",$&&($="",S.querySelector('[data-role="jn-form-notice"]')?.remove());const ze=Ze.replace(/\D/g,"");if(ze.length!==9)w.jn_code="请输入 9 位机构邀请码";else if(!Z){const Ye=++ue;D=!0;try{const Re=await t.resolveInviteCode(ze);if(o||Ye!==ue)return;D=!1,Re.valid&&Re.organizationName?(Z=Re.organizationName,At()):w.jn_code=Re.message??"邀请码不正确或已失效，请向机构管理员确认。"}catch(Re){if(o||Ye!==ue)return;D=!1,w.jn_code=Re instanceof Error?Re.message:"暂时无法核验邀请码，请稍后再试。"}}q.trim()?La(q.trim())>On&&(w.jn_name=`姓名不超过 ${On} 个字`):w.jn_name="请输入姓名",La(C.trim())>Go&&(w.jn_dept=`部门 / 职务不超过 ${Go} 个字`);const Ee=Xo(W);Ee&&(w.jn_account=Ee),/^\d{6}$/.test(J.trim())||(w.jn_vcode="请输入 6 位验证码");const et=Vs(ve);et&&(w.jn_pwd=et),at||(w.jn_consent="请阅读并同意隐私政策和使用条款");for(const Ye of["jn_code","jn_name","jn_dept","jn_account","jn_vcode","jn_pwd","jn_consent"])_e(Ye);if(Pe(),Object.keys(w).length>0){const Ye=Object.keys(w)[0];S.querySelector(`#au-${Ye}`)?.focus({preventScroll:!0});return}Se=!0,Ke("正在提交…","注册并申请加入");try{if(c=await t.registerAndJoin({inviteCode:ze,displayName:q.trim(),departmentTitle:C.trim()||void 0,account:zt(W),verificationCode:J.trim(),password:ve,consentAcceptedAt:new Date().toISOString()}),o)return;Se=!1,te()}catch(Ye){if(o)return;Se=!1,P=Ye instanceof Error?Ye.message:"暂时无法提交申请，请稍后再试。",Ke("正在提交…","注册并申请加入"),Pe()}})}function Aa(S){Oe.bind(S),ql(S);const F=S.querySelector("#au-ap_org"),j=S.querySelector("#au-ap_prov"),A=S.querySelector("#au-ap_city"),T=S.querySelector("#au-ap_name"),ge=S.querySelector("#au-ap_dept"),Fe=S.querySelector("#au-ap_email"),qe=S.querySelector("#au-ap_phone"),Te=S.querySelector("#au-ap_sms"),ze=S.querySelector("#au-ap_overview"),Ee=S.querySelector("#au-ap_overview-count"),et=S.querySelector("#au-ap_consent");F?.addEventListener("input",()=>{G=F.value,(w.ap_org||P)&&(delete w.ap_org,P="",_e("ap_org"),Pe())}),j?.addEventListener("change",()=>{Y=j.value,j.classList.toggle("is-placeholder",!Y);const Ye=qi(Y);ce=Ye.length===1?Ye[0]:"",A&&(A.disabled=!Y,A.innerHTML=`<option value="" ${ce?"":"selected"}>城市</option>`+Ye.map(Re=>`<option value="${n(Re)}" ${ce===Re?"selected":""}>${n(Re)}</option>`).join(""),A.classList.toggle("is-placeholder",!ce)),Y&&ce&&w.ap_region&&(delete w.ap_region,_e("ap_region"))}),A?.addEventListener("change",()=>{ce=A.value,A.classList.toggle("is-placeholder",!ce),Y&&ce&&w.ap_region&&(delete w.ap_region,_e("ap_region"))}),T?.addEventListener("input",()=>{Xe=T.value,(w.ap_name||P)&&(delete w.ap_name,P="",_e("ap_name"),Pe())}),ge?.addEventListener("input",()=>{ae=ge.value,w.ap_dept&&(delete w.ap_dept,_e("ap_dept"))}),Fe?.addEventListener("input",()=>{De=Fe.value,(w.ap_email||P)&&(delete w.ap_email,P="",_e("ap_email"),Pe())}),qe?.addEventListener("input",()=>{if(we=qe.value,z+=1,Le||R>0){Le="",X();const Ye=S.querySelector("#au-ap_phone-hint");Ye&&(Ye.textContent="");const Re=S.querySelector('[data-role="ap-novcode-wrap"]');Re&&(Re.hidden=!0),Oe.close(!1);const dt=S.querySelector('[data-act="ap-send-code"]');dt&&(dt.disabled=!1,dt.textContent="获取验证码")}(w.ap_phone||P)&&(delete w.ap_phone,P="",_e("ap_phone"),Pe())}),Te?.addEventListener("input",()=>{Qe=Te.value.replace(/\D/g,"").slice(0,6),Te.value=Qe,(w.ap_sms||P)&&(delete w.ap_sms,P="",_e("ap_sms"),Pe())}),ze?.addEventListener("input",()=>{Ve=ze.value;const Ye=La(Ve);Ee&&(Ye>=yn*.8?(Ee.textContent=`${Ye} / ${yn}`,Ee.hidden=!1):Ee.hidden=!0),w.ap_overview&&Ye<=yn&&(delete w.ap_overview,_e("ap_overview"))}),et?.addEventListener("change",()=>{Be=et.checked,Be&&w.ap_consent&&(delete w.ap_consent,_e("ap_consent"))}),S.querySelector('[data-act="ap-send-code"]')?.addEventListener("click",Ye=>{const Re=Xa(we);if(Re){w.ap_phone=Re,_e("ap_phone"),qe?.focus({preventScroll:!0});return}if(!Be){m=()=>{Be=!0,et&&(et.checked=!0),delete w.ap_consent,_e("ap_consent"),Ia()},je("consent_ask",Ye.currentTarget);return}Ia()}),S.querySelector('form[data-reg-form="apply"]')?.addEventListener("submit",async Ye=>{if(Ye.preventDefault(),Se)return;w={},P="",G.trim()?La(G.trim())>dl&&(w.ap_org=`机构名称不超过 ${dl} 个字`):w.ap_org="请输入机构名称",(!Y||!ce)&&(w.ap_region="请选择所在地区"),Xe.trim()?La(Xe.trim())>On&&(w.ap_name=`姓名不超过 ${On} 个字`):w.ap_name="请输入姓名",La(ae.trim())>Go&&(w.ap_dept=`部门 / 职务不超过 ${Go} 个字`),Hn(De)||(w.ap_email="请输入有效的电子邮箱");const Re=Xa(we);Re&&(w.ap_phone=Re),/^\d{6}$/.test(Qe.trim())||(w.ap_sms="请输入 6 位短信验证码"),La(Ve)>yn&&(w.ap_overview=`项目概况不超过 ${yn} 个字`),Be||(w.ap_consent="请阅读并同意隐私政策和使用条款");for(const dt of["ap_org","ap_region","ap_name","ap_dept","ap_email","ap_phone","ap_sms","ap_overview","ap_consent"])_e(dt);if(Pe(),Object.keys(w).length>0){const dt=Object.keys(w)[0],vt=dt==="ap_region"?Y?"au-ap_city":"au-ap_prov":`au-${dt}`;S.querySelector(`#${vt}`)?.focus({preventScroll:!0});return}Se=!0,Ke("正在提交…","提交开通申请");try{if(f=await t.submitOrgApplication({organizationName:G.trim(),province:Y,city:ce,contactName:Xe.trim(),departmentTitle:ae.trim()||void 0,email:zt(De),phone:zt(we),smsCode:Qe.trim(),projectOverview:Ve.trim()||void 0,consentAcceptedAt:new Date().toISOString()}),o)return;Se=!1,te()}catch(dt){if(o)return;Se=!1,P=dt instanceof Error?dt.message:"暂时无法提交开通申请，请稍后再试。",Ke("正在提交…","提交开通申请"),Pe()}})}function Ma(){Oe.close(!1);const S=e.querySelector('[data-role="reg-body-host"]');S&&(s==="join"?(S.innerHTML=ga(),ca(S)):(S.innerHTML=Mt(),Aa(S)))}function ea(S,F=!1){s===S||Se||(s=S,w={},P="",$="",e.querySelectorAll('[data-act="switch-reg-tab"]').forEach(j=>{const A=j.dataset.tab===S;j.setAttribute("aria-selected",String(A)),j.tabIndex=A?0:-1,A&&F&&j.focus({preventScroll:!0})}),xe(!0),Ma(),e.querySelector(".au-left")?.scrollTo({top:0}))}function Ua(){if(f)return{title:"开通申请已提交 ｜ PACOM Station",bodyHtml:`
          <h1 class="au-h1">开通申请已提交</h1>
          <p class="au-lead">预计 1–2 个工作日完成审核，审核通过后将发送开通链接至你的邮箱。</p>
          <div class="au-summary-card">
            <div class="au-summary-row">
              <span class="au-summary-k">申请单号</span>
              <span class="au-summary-v au-summary-v-copy is-tabular">
                <span>${n(f.applicationId)}</span>
                <button type="button" class="au-summary-copy-btn" data-act="copy-receipt" data-copy-val="${n(f.applicationId)}" aria-label="复制申请单号" title="复制申请单号">${go}</button>
              </span>
            </div>
            <div class="au-summary-row"><span class="au-summary-k">申请机构</span><span class="au-summary-v">${n(f.organizationName)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">通知邮箱</span><span class="au-summary-v is-tabular">${n(f.maskedEmail)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">当前状态</span><span class="au-status-pill au-status-pill--pending">待审核</span></div>
          </div>
          <button type="button" class="au-secondary" data-act="back-login"><span>返回登录</span></button>
        `};const S=c;return{title:"加入申请已提交 ｜ PACOM Station",bodyHtml:`
        <h1 class="au-h1">加入申请已提交</h1>
        <p class="au-lead">已提交至<b>${n(S.organizationName)}</b>，管理员批准后将发送登录通知。</p>
        <div class="au-summary-card">
          <div class="au-summary-row">
            <span class="au-summary-k">申请单号</span>
            <span class="au-summary-v au-summary-v-copy is-tabular">
              <span>${n(S.requestId)}</span>
              <button type="button" class="au-summary-copy-btn" data-act="copy-receipt" data-copy-val="${n(S.requestId)}" aria-label="复制申请单号" title="复制申请单号">${go}</button>
            </span>
          </div>
          <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${n(S.organizationName)}</span></div>
          <div class="au-summary-row"><span class="au-summary-k">登录账户</span><span class="au-summary-v is-tabular">${n(S.maskedAccount)}</span></div>
          <div class="au-summary-row"><span class="au-summary-k">当前状态</span><span class="au-status-pill au-status-pill--pending">待管理员审批</span></div>
        </div>
        <div class="au-ferr" id="au-reg-ferr" role="alert" ${P?"":"hidden"}>
          ${Ja}
          <span data-role="ferr-text">${n(P)}</span>
        </div>
        <button type="button" class="au-secondary" data-act="back-login"><span>返回登录</span></button>
        ${t.withdrawJoinApplication?`
          <div class="au-quiet-action">
            <button type="button" class="au-quiet-btn" data-act="ask-withdraw" ${h?"disabled":""}>${h?"正在撤回…":"撤回申请"}</button>
          </div>`:""}
      `}}function da(S){ie(),B=S,le=window.setInterval(()=>{B-=1,B<=0&&ie();const F=e.querySelector('[data-act="iv-send-sec"]');F&&(F.disabled=B>0,F.textContent=B>0?`${B} 秒后重发`:re?"重新获取":"获取验证码")},1e3)}function ut(S){return S.requiredSecondaryChannel!==void 0?S.requiredSecondaryChannel:yr(S.kind,S.role,S.targetChannel)}function Vt(S){return zt(S).toLowerCase().replace(/[\s\-()]/g,"")}function ft(S,F){if(!S)return!1;const j=Vt(F.targetValue);if(!j)return!1;const A=F.targetChannel==="email"?S.email:S.phone;return!!A&&Vt(A)===j}async function Ct(S){const F=S==="phone"?Xa(fe):Hn(fe)?"":"请输入有效的电子邮箱";if(F){w.iv_sec=F,_e("iv_sec"),e.querySelector("#au-iv_sec")?.focus({preventScroll:!0});return}delete w.iv_sec,_e("iv_sec");const j=zt(fe),A=++oe,T=e.querySelector('[data-act="iv-send-sec"]');T&&(T.disabled=!0,T.textContent="发送中…");try{const ge=await t.sendVerificationCode({target:j,purpose:"bind",consentAcceptedAt:new Date().toISOString()});if(o||A!==oe||zt(fe)!==j)return;re=ge.maskedTarget||Qa(j);const Fe=e.querySelector("#au-iv_sec-hint");Fe&&(Fe.textContent=`验证码已发送至 ${re}`);const qe=e.querySelector('[data-role="iv-novcode-wrap"]');qe&&(qe.hidden=!1),da(ge.cooldownSeconds||60),T&&(T.disabled=!0,T.textContent=`${B} 秒后重发`),e.querySelector("#au-iv_seccode")?.focus({preventScroll:!0})}catch(ge){if(o||A!==oe||zt(fe)!==j)return;T&&(T.disabled=!1,T.textContent=re?"重新获取":"获取验证码"),P=ge instanceof Error?ge.message:"暂时无法发送验证码，请稍后再试。",Pe()}}function oa(){if(y)return{title:"核验链接 ｜ PACOM Station",bodyHtml:`
          <div class="au-loading-state" role="status" aria-live="polite">
            <span class="au-spinner au-spinner--muted" aria-hidden="true"></span>
            <span>正在核验链接…</span>
          </div>
        `};if(V&&V.status==="accepted"){const Ee=V.kind==="owner",et=Ee?"机构已完成开通":"邀请已被接受",Ye=d?`该${Ee?"开通":"邀请"}链接已完成激活，你可以直接进入工作区访问<b>${n(V.organizationName)}</b>。`:`该${Ee?"开通":"邀请"}链接已完成激活，你可以直接登录访问<b>${n(V.organizationName)}</b>。`;return{title:`${et} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${et}</h1>
          <p class="au-lead">${Ye}</p>
          <button type="button" class="au-secondary" data-act="${d?"iv-back-ws":"back-login"}"><span>${d?"进入工作区":"前往登录"}</span></button>
        `}}if(ee||!V||V.status!=="pending"){const Ee=V?.kind==="owner",et=V?.organizationName?n(V.organizationName):"",Ye=V?.inviterName?n(V.inviterName):"机构管理员";let Re="邀请链接已失效",dt="此链接无效或已过期，请联系邀请人或机构管理员重新发送。";return ee?dt=n(ee):V?.status==="expired"?(Re=Ee?"开通链接已过期":"邀请链接已过期",dt=Ee?`开通${et?`<b>${et}</b>的`:""}链接已过期，请联系支持团队重新发送。`:`加入${et?`<b>${et}</b>的`:""}邀请链接已过期，请联系${Ye}重新发送。`):V?.status==="revoked"&&(Re=Ee?"开通链接已撤销":"邀请已撤销",dt=Ee?`开通${et?`<b>${et}</b>的`:""}链接已被撤销，请联系支持团队重新发送。`:`加入${et?`<b>${et}</b>的`:""}邀请已被撤销，如需加入请联系${Ye}重新发送。`),{title:`${Re} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${Re}</h1>
          <p class="au-lead">${dt}</p>
          <button type="button" class="au-secondary" data-act="${d?"iv-back-ws":"back-login"}"><span>${d?"返回工作区":"返回登录"}</span></button>
        `}}const S=V,F=S.kind==="owner",j=F?"开通机构":"加入机构",A=S.targetChannel==="phone"?"受邀手机号码":"受邀电子邮箱",T=S.targetChannel==="phone"?Mi(S.targetValue):S.targetValue;if(d){if(ft(d,S)){const Re=F?`<b>${n(S.organizationName)}</b>已审核通过，确认后即以机构管理员身份完成开通。<span class="au-lead-meta">有效期至 ${n(S.expiresAt)}</span>`:`${n(S.inviterName||"机构管理员")}邀请你以${n(S.roleLabel||"成员")}身份加入<b>${n(S.organizationName)}</b>。<span class="au-lead-meta">有效期至 ${n(S.expiresAt)}</span>`;return{title:`${j} ｜ PACOM Station`,bodyHtml:`
            <h1 class="au-h1">${j}</h1>
            <p class="au-lead">${Re}</p>
            <div class="au-summary-card">
              <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${n(S.organizationName)}</span></div>
              <div class="au-summary-row"><span class="au-summary-k">授予角色</span><span class="au-summary-v">${n(S.roleLabel||(F?"机构管理员":"成员"))}</span></div>
              <div class="au-summary-row"><span class="au-summary-k">当前账户</span><span class="au-summary-v is-tabular">${n(d.displayName)} ｜ ${n(T)}</span></div>
            </div>
            <div class="au-ferr" id="au-reg-ferr" role="alert" ${P?"":"hidden"}>
              ${Ja}
              <span data-role="ferr-text">${n(P)}</span>
            </div>
            <button type="button" class="au-primary" data-act="iv-confirm-join" ${Se?"disabled":""}>
              ${Se?'<span class="au-spinner" aria-hidden="true"></span><span>正在处理…</span>':`<span>${F?"确认开通":"确认加入"}</span>`}
            </button>
            <div class="au-quiet-action">
              <button type="button" class="au-quiet-btn" data-act="iv-back-ws">返回工作区</button>
            </div>
          `}}const Ee=Qa(S.targetValue),et=d.email||(d.phone?Mi(d.phone):"");return{title:"请切换至受邀账户 ｜ PACOM Station",bodyHtml:`
          <h1 class="au-h1">请切换至受邀账户</h1>
          <p class="au-lead">${F?`该开通链接面向 <b>${n(Ee)}</b> 开通${n(S.organizationName)}，与当前登录账户不一致。`:`该邀请面向 <b>${n(Ee)}</b> 加入${n(S.organizationName)}，与当前登录账户不一致。`}</p>
          <div class="au-summary-card">
            <div class="au-summary-row"><span class="au-summary-k">当前账户</span><span class="au-summary-v is-tabular">${n(d.displayName)}${et?` ｜ ${n(et)}`:""}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">受邀账户</span><span class="au-summary-v is-tabular">${n(Ee)}</span></div>
          </div>
          <button type="button" class="au-primary" data-act="iv-switch-account"><span>切换账户登录</span></button>
          <div class="au-quiet-action">
            <button type="button" class="au-quiet-btn" data-act="iv-back-ws">返回工作区</button>
          </div>
        `}}if(S.accountExists){const Ee=F?`<b>${n(S.organizationName)}</b>已审核通过，请先登录已有账户完成开通。<span class="au-lead-meta">有效期至 ${n(S.expiresAt)}</span>`:`${n(S.inviterName||"机构管理员")}邀请你以${n(S.roleLabel||"成员")}身份加入<b>${n(S.organizationName)}</b>，请先登录已有账户完成确认。<span class="au-lead-meta">有效期至 ${n(S.expiresAt)}</span>`;return{title:`${j} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${j}</h1>
          <p class="au-lead">${Ee}</p>
          <div class="au-summary-card">
            <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${n(S.organizationName)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">授予角色</span><span class="au-summary-v">${n(S.roleLabel||(F?"机构管理员":"成员"))}</span></div>
            <div class="au-summary-row">
              <span class="au-summary-k">受邀账户</span>
              <span class="au-summary-v au-summary-v-copy is-tabular">
                <span>${n(T)}</span>
                <span class="au-status-pill au-status-pill--neutral">已注册</span>
              </span>
            </div>
          </div>
          <button type="button" class="au-primary" data-act="iv-go-login"><span>${F?"登录并开通":"登录并加入"}</span></button>
        `}}const ge=F?`<b>${n(S.organizationName)}</b>已审核通过，设置密码后即以机构管理员身份开通。<span class="au-lead-meta">有效期至 ${n(S.expiresAt)}</span>`:`${n(S.inviterName||"机构管理员")}邀请你以${n(S.roleLabel||"成员")}身份加入<b>${n(S.organizationName)}</b>。<span class="au-lead-meta">有效期至 ${n(S.expiresAt)}</span>`,Fe=F?"完成开通":"注册并加入",qe=ut(S),Te=F?`
        <div class="au-field">
          <div class="au-lab">
            <span class="au-lab-t">管理员账户</span>
            <span class="au-lab-status">${Ci}<span>已核验</span></span>
          </div>
          <div class="au-verified-card">
            <div class="au-verified-row">
              <span class="au-verified-k">${S.targetChannel==="phone"?"手机号码":"电子邮箱"}</span>
              <span class="au-verified-v">${n(T)}</span>
            </div>
            ${S.verifiedSecondaryMasked?`
              <div class="au-verified-row">
                <span class="au-verified-k">${S.targetChannel==="phone"?"电子邮箱":"手机号码"}</span>
                <span class="au-verified-v">${n(S.verifiedSecondaryMasked)}</span>
              </div>`:""}
          </div>
        </div>`:`
        <div class="au-field">
          <div class="au-lab">
            <span class="au-lab-t">${A}</span>
            <span class="au-lab-status">${Ci}<span>已核验</span></span>
          </div>
          <div class="au-locked-card">
            <span class="au-locked-val">${n(T)}</span>
          </div>
        </div>`,ze=qe?(()=>{const Ee=qe==="phone",et=Ee?"手机号码":"电子邮箱",Ye=Ee?"用于新设备登录、敏感操作与重置密码时的身份验证。":"机构管理员须绑定电子邮箱，用于接收订单、续费与安全通知。",Re=Ee?"短信验证码":"邮件验证码",dt=Ee?"请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。":"请确认电子邮箱无误并检查垃圾邮件箱；如仍未收到，可点击页脚「联系我们」获取协助。";return`
            <div class="au-field ${w.iv_sec?"bad":""}" data-f="iv_sec">
              <div class="au-lab">
                <span class="au-lab-group">
                  <label for="au-iv_sec">${et}</label>
                  ${Un("au-iv-sec-info",`${et}说明`,[Ye])}
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_sec" name="iv_sec" class="au-in has-code-btn" type="${Ee?"tel":"email"}" inputmode="${Ee?"tel":"email"}" autocomplete="${Ee?"tel":"email"}" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(fe)}" aria-invalid="${w.iv_sec?"true":"false"}" />
                <button type="button" class="au-suffix au-getcode" data-act="iv-send-sec" ${B>0?"disabled":""}>
                  ${B>0?`${B} 秒后重发`:re?"重新获取":"获取验证码"}
                </button>
              </div>
              <p class="au-err" id="au-iv_sec-err" aria-live="polite">${n(w.iv_sec??"")}</p>
              <p class="au-hint" id="au-iv_sec-hint" role="status" aria-live="polite">${re?`验证码已发送至 ${n(re)}`:""}</p>
            </div>

            <div class="au-field ${w.iv_seccode?"bad":""}" data-f="iv_seccode">
              <div class="au-lab">
                <label for="au-iv_seccode">${Re}</label>
                <span data-role="iv-novcode-wrap" ${re?"":"hidden"}>
                  <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-iv-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-iv-novcode-pop"><span>收不到验证码？</span></button>
                  <span id="au-iv-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
                    <span class="ws-info-text">${dt}</span>
                  </span>
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_seccode" name="iv_seccode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(pe)}" aria-invalid="${w.iv_seccode?"true":"false"}" />
              </div>
              <p class="au-err" id="au-iv_seccode-err" aria-live="polite">${n(w.iv_seccode??"")}</p>
            </div>
          `})():"";return{title:`${j} ｜ PACOM Station`,bodyHtml:`
        <h1 class="au-h1">${j}</h1>
        <p class="au-lead">${ge}</p>
        <form class="au-reg-form" data-reg-form="invite" novalidate>
          <fieldset ${Se?"disabled":""}>
            ${Te}

            <div class="au-field ${w.iv_name?"bad":""}" data-f="iv_name">
              <div class="au-lab"><label for="au-iv_name">姓名</label></div>
              <div class="au-ctl">
                <input id="au-iv_name" name="iv_name" class="au-in" type="text" autocomplete="name" value="${n(de)}" aria-invalid="${w.iv_name?"true":"false"}" />
              </div>
              <p class="au-err" id="au-iv_name-err" aria-live="polite">${n(w.iv_name??"")}</p>
            </div>

            ${ze}

            <div class="au-field ${w.iv_pwd?"bad":""}" data-f="iv_pwd">
              <div class="au-lab">
                <span class="au-lab-group">
                  <label for="au-iv_pwd">设置密码</label>
                  ${Un("au-iv-pwd-info","设置密码说明",Us)}
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_pwd" name="iv_pwd" class="au-in has-suffix" type="${se?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(be)}" aria-invalid="${w.iv_pwd?"true":"false"}" />
                <button type="button" class="au-suffix au-eye" data-act="iv-toggle-eye" aria-controls="au-iv_pwd" aria-label="${se?"隐藏密码":"显示密码"}">
                  ${se?tn:en}
                </button>
              </div>
              <p class="au-err" id="au-iv_pwd-err" aria-live="polite">${n(w.iv_pwd??"")}</p>
            </div>

            ${Zt("au-iv_consent","iv_consent",Ue,"iv_consent")}

            <div class="au-ferr" id="au-reg-ferr" role="alert" ${P?"":"hidden"}>
              ${Ja}
              <span data-role="ferr-text">${n(P)}</span>
            </div>

            <button type="submit" class="au-primary" ${Se?"disabled":""}>
              ${Se?`<span class="au-spinner" aria-hidden="true"></span><span>${F?"正在开通…":"正在提交…"}</span>`:`<span>${Fe}</span>`}
            </button>
          </fieldset>
        </form>
      `}}function H(){Oe.bind(e),e.querySelector('[data-act="iv-back-ws"]')?.addEventListener("click",()=>{it(),a.onBackToWorkspace?a.onBackToWorkspace():a.onBackToLogin()}),e.querySelector('[data-act="iv-go-login"]')?.addEventListener("click",()=>{if(!V)return;const ze=`#invite?token=${encodeURIComponent(V.token)}`,Ee=V.kind==="owner"?`登录后即可开通${V.organizationName}`:`登录后即可加入${V.organizationName}`;it(),a.onGoLoginForInvite?a.onGoLoginForInvite(V.targetValue,Ee,ze):a.onBackToLogin()}),e.querySelector('[data-act="iv-switch-account"]')?.addEventListener("click",()=>{if(!V)return;const ze=`#invite?token=${encodeURIComponent(V.token)}`,et=`请使用 ${Qa(V.targetValue)} 登录以${V.kind==="owner"?"开通机构":"接受邀请"}`;it(),a.onSwitchAccountForInvite?a.onSwitchAccountForInvite(ze,et):a.onBackToLogin()}),e.querySelector('[data-act="iv-confirm-join"]')?.addEventListener("click",async()=>{if(!(Se||!V)){Se=!0,P="",te();try{const ze=await t.acceptInvitation({token:V.token});if(o)return;it(),a.onAuthenticated(ze)}catch(ze){if(o)return;Se=!1,P=ze instanceof Error?ze.message:"暂时无法确认加入，请稍后再试。",te()}}});const S=e.querySelector('form[data-reg-form="invite"]');if(!S||!V)return;const F=e.querySelector("#au-iv_name"),j=e.querySelector("#au-iv_sec"),A=e.querySelector("#au-iv_seccode"),T=e.querySelector("#au-iv_pwd"),ge=e.querySelector("#au-iv_consent"),Fe=V.kind==="owner",qe=Fe?"完成开通":"注册并加入",Te=ut(V);F?.addEventListener("input",()=>{de=F.value,(w.iv_name||P)&&(delete w.iv_name,P="",_e("iv_name"),Pe())}),j?.addEventListener("input",()=>{if(fe=j.value,oe+=1,re||B>0){re="",ie();const ze=e.querySelector("#au-iv_sec-hint");ze&&(ze.textContent="");const Ee=e.querySelector('[data-role="iv-novcode-wrap"]');Ee&&(Ee.hidden=!0),Oe.close(!1);const et=e.querySelector('[data-act="iv-send-sec"]');et&&(et.disabled=!1,et.textContent="获取验证码")}(w.iv_sec||P)&&(delete w.iv_sec,P="",_e("iv_sec"),Pe())}),A?.addEventListener("input",()=>{pe=A.value.replace(/\D/g,"").slice(0,6),A.value=pe,(w.iv_seccode||P)&&(delete w.iv_seccode,P="",_e("iv_seccode"),Pe())}),T?.addEventListener("input",()=>{be=T.value,(w.iv_pwd||P)&&(delete w.iv_pwd,P="",_e("iv_pwd"),Pe())}),ge?.addEventListener("change",()=>{Ue=ge.checked,Ue&&w.iv_consent&&(delete w.iv_consent,_e("iv_consent"))}),e.querySelector('[data-act="iv-send-sec"]')?.addEventListener("click",ze=>{if(!Te)return;const Ee=Te==="phone"?Xa(fe):Hn(fe)?"":"请输入有效的电子邮箱";if(Ee){w.iv_sec=Ee,_e("iv_sec"),j?.focus({preventScroll:!0});return}if(!Ue){m=()=>{Ue=!0,ge&&(ge.checked=!0),delete w.iv_consent,_e("iv_consent"),Ct(Te)},je("consent_ask",ze.currentTarget);return}Ct(Te)}),e.querySelector('[data-act="iv-toggle-eye"]')?.addEventListener("click",ze=>{se=!se;const Ee=ze.currentTarget;if(T){const et=T.selectionStart,Ye=T.selectionEnd;T.type=se?"text":"password",T.focus({preventScroll:!0}),et!==null&&Ye!==null&&T.setSelectionRange(et,Ye)}Ee.setAttribute("aria-label",se?"隐藏密码":"显示密码"),Ee.innerHTML=se?tn:en}),S.addEventListener("submit",async ze=>{if(ze.preventDefault(),Se||!V)return;if(w={},P="",de.trim()?La(de.trim())>On&&(w.iv_name=`姓名不超过 ${On} 个字`):w.iv_name="请输入姓名",Te){const Ye=Te==="phone"?Xa(fe):Hn(fe)?"":"请输入有效的电子邮箱";Ye&&(w.iv_sec=Ye),/^\d{6}$/.test(pe.trim())||(w.iv_seccode=Te==="phone"?"请输入 6 位短信验证码":"请输入 6 位邮件验证码")}const Ee=Vs(be);Ee&&(w.iv_pwd=Ee),Ue||(w.iv_consent="请阅读并同意隐私政策和使用条款");const et=Te?["iv_name","iv_sec","iv_seccode","iv_pwd","iv_consent"]:["iv_name","iv_pwd","iv_consent"];for(const Ye of et)_e(Ye);if(Pe(),Object.keys(w).length>0){const Ye=Object.keys(w)[0];e.querySelector(`#au-${Ye}`)?.focus({preventScroll:!0});return}Se=!0,Ke(Fe?"正在开通…":"正在提交…",qe);try{const Ye=await t.acceptInvitation({token:V.token,displayName:de.trim(),password:be,consentAcceptedAt:new Date().toISOString(),...Te?{secondaryContact:zt(fe),secondaryVerificationCode:pe.trim()}:{}});if(o)return;it(),a.onAuthenticated(Ye)}catch(Ye){if(o)return;Se=!1,P=Ye instanceof Error?Ye.message:"暂时无法完成激活，请稍后再试。",Ke(Fe?"正在开通…":"正在提交…",qe),Pe()}})}function te(){E?.(),E=null,Oe.close(!1);let S="";if(c||f){const F=Ua();document.title=F.title,S=F.bodyHtml}else if(b){const F=oa();document.title=F.title,S=F.bodyHtml}else document.title="注册 ｜ PACOM Station",S=`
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
              <div class="au-logo">${kl}</div>
              ${S}
            </main>
          </div>
          ${El()}
        </section>
        <aside class="au-art" aria-hidden="true">
          <div class="au-art-frame">
            <img src="./media/auth-hero.webp" alt="" />
          </div>
        </aside>
      </div>
      <div data-role="modal-host"></div>
    `,e.querySelectorAll('[data-act="back-login"]').forEach(F=>{F.addEventListener("click",()=>{it(),a.onBackToLogin()})}),e.querySelectorAll('[data-act="open-contact"]').forEach(F=>{F.addEventListener("click",j=>{je("contact",j.currentTarget)})}),e.querySelector('[data-act="ask-withdraw"]')?.addEventListener("click",F=>{!c||!t.withdrawJoinApplication||h||je("withdraw_confirm",F.currentTarget)}),e.querySelectorAll('[data-act="copy-receipt"]').forEach(F=>{F.addEventListener("click",()=>{const j=F.dataset.copyVal??"";j&&(navigator.clipboard?.writeText&&navigator.clipboard.writeText(j).catch(()=>{}),F.classList.add("is-copied"),F.setAttribute("aria-label","已复制申请单号"),F.innerHTML=Il,ke!==null&&window.clearTimeout(ke),ke=window.setTimeout(()=>{ke=null,F.classList.remove("is-copied"),F.setAttribute("aria-label","复制申请单号"),F.innerHTML=go},1800))})}),!c&&!f&&!b?(e.querySelectorAll('[data-act="switch-reg-tab"]').forEach(F=>{F.addEventListener("click",()=>{const j=F.dataset.tab;j&&ea(j,!1)}),F.addEventListener("keydown",j=>{const A=Ra.indexOf(s);j.key==="ArrowRight"?(j.preventDefault(),ea(Ra[(A+1)%Ra.length],!0)):j.key==="ArrowLeft"?(j.preventDefault(),ea(Ra[(A-1+Ra.length)%Ra.length],!0)):j.key==="Home"?(j.preventDefault(),ea(Ra[0],!0)):j.key==="End"&&(j.preventDefault(),ea(Ra[Ra.length-1],!0))})}),Ma(),xe(!1),document.fonts?.ready.then(()=>{o||xe(!1)})):b&&!y&&H(),E=Al(e)}te(),b&&x&&!c&&!f?(async()=>{try{const S=await t.getInvitationPreview(x);if(o)return;if(V=S,de=S.prefillName??"",y=!1,te(),!d&&S.status==="pending"&&!S.accountExists){const F=ut(S),j=de.trim()?F?"#au-iv_sec":"#au-iv_pwd":"#au-iv_name";e.querySelector(j)?.focus({preventScroll:!0})}}catch(S){if(o)return;y=!1,ee=S instanceof Error?S.message:"暂时无法读取邀请信息，请稍后再试。",te()}})():!b&&!c&&!f&&Ze.replace(/\D/g,"").length===9&&(St(Ze),e.querySelector("#au-jn_name")?.focus({preventScroll:!0}))}function Id(e){const t=e.replace(/^#\/?/,"").split("?")[0]??"";return t==="login"||t==="register"||t==="join"||t==="apply"||t==="invite"}function jd(e){const t=e.replace(/^#\/?/,""),[a="",o=""]=t.split("?"),s=new URLSearchParams(o);if(a==="invite")return{kind:"invite",inviteToken:(s.get("token")??"").trim()};if(a==="register"||a==="join"||a==="apply"){const r=s.get("tab");return{kind:"register",initialMode:a==="apply"||r==="apply"?"apply":"join",prefillCode:s.get("code")??void 0}}return{kind:"login"}}export{Na as a,yd as b,wd as c,xd as d,Sd as e,$d as f,Ce as g,Ka as h,Id as i,Si as j,kd as m,jd as p,pl as r,nn as s,hd as u,Yt as w};
