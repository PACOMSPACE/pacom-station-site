import{j as Si,R as Bo,n as kn,e as Zn,h as Sr,B as Ht,k as xr,M as vo,z as kr,a as Rs,b as Ir,g as jr}from"./contracts-Ci8IAzUY.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const l of s)if(l.type==="childList")for(const i of l.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&o(i)}).observe(document,{childList:!0,subtree:!0});function a(s){const l={};return s.integrity&&(l.integrity=s.integrity),s.referrerPolicy&&(l.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?l.credentials="include":s.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function o(s){if(s.ep)return;s.ep=!0;const l=a(s);fetch(s.href,l)}})();let Bs;function Ed(e){Bs=e}const Yt={get persistent(){return Bs?.persistent??globalThis.localStorage},get tab(){return Bs?.tab??globalThis.sessionStorage}};function Ka(e,t,a){const o=e.floors.find(l=>l.id===a),s=o&&e.buildings.find(l=>l.id===o.buildingId);return!!s&&!t.allowedZoneIds?.length&&t.allowedFloorIds.includes(a)&&t.allowedBuildingIds.includes(s.id)&&t.allowedProjectIds.includes(s.projectId)}function fl(e){const t=e.filter(a=>a.hardwareBinding).length;return t?`仍有 ${e.length} 台登记设备，其中 ${t} 台已绑定。请先解绑，再移除登记设备。`:e.length?`仍有 ${e.length} 台登记设备，移除设备后可删除。`:""}function ga(e){const t=typeof e=="object"&&e!==null&&"status"in e?e.status:void 0,a=typeof e=="object"&&e!==null&&"code"in e?String(e.code??""):"",o=e instanceof Error?e.message:String(e),s=o.replace(/^\s*(?:400|401|403|404|409|500)\s+[A-Z_]+:\s*/i,"").trim()||o;return typeof t=="number"?{status:t===403?"forbidden":"error",detail:s}:{status:a.toUpperCase()==="FORBIDDEN"||/^403\b|\bFORBIDDEN\b|无权/i.test(o)?"forbidden":"error",detail:s}}function Ia(e,t,a){const o=a.allowedZoneIds?.length?new Set(a.allowedZoneIds):null;return e.filter(s=>!(s.floorId!==t||o&&(!s.logicalZoneId||!o.has(s.logicalZoneId))))}function Ys(e,t,a,o,s){if(!t.allowedFloorIds.includes(e))return{alarms:[],orders:[]};const l=!!t.allowedZoneIds?.length,i=new Set(Ia(a,e,t).map(f=>f.id)),p=o.filter(f=>f.floorId===e&&(!l||i.has(f.deviceId))),b=new Set(p.map(f=>f.id));return{alarms:p,orders:s.filter(f=>f.floorId===e&&(!l||(f.deviceId?i.has(f.deviceId):!!(f.alarmId&&b.has(f.alarmId)))))}}function Na(e,t){const a=e.projects.filter(f=>t.allowedProjectIds.includes(f.id)),o=new Set(a.map(f=>f.id)),s=e.buildings.filter(f=>o.has(f.projectId)&&t.allowedBuildingIds.includes(f.id)),l=new Set(s.map(f=>f.id)),i=e.floors.filter(f=>l.has(f.buildingId)&&t.allowedFloorIds.includes(f.id)),p=new Set(i.map(f=>f.id)),b=e.zones.filter(f=>p.has(f.floorId)&&(!t.allowedZoneIds?.length||t.allowedZoneIds.includes(f.id)));return{projects:a,buildings:s,floors:i,zones:b}}function n(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}const Er={"building-2":'<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>',"chart-column":'<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',"triangle-alert":'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',sparkles:'<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/>',"settings-2":'<path d="M20 7h-9"/><path d="M14 17H5"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/>',network:'<rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',"chevrons-up-down":'<path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',"chevron-left":'<path d="m15 18-6-6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',plus:'<path d="M5 12h14"/><path d="M12 5v14"/>',minus:'<path d="M5 12h14"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',"refresh-cw":'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',"arrow-left":'<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',star:'<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',check:'<path d="M20 6 9 17l-5-5"/>',menu:'<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',settings:'<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',"log-out":'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>',"panel-left":'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/>',"layout-dashboard":'<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',layers:'<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',"map-pin":'<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',list:'<path d="M3 12h.01"/><path d="M3 18h.01"/><path d="M3 6h.01"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M8 6h13"/>',"folder-kanban":'<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/><path d="M8 10v4"/><path d="M12 10v2"/><path d="M16 10v6"/>',waypoints:'<circle cx="12" cy="4.5" r="2.5"/><path d="m10.2 6.3-3.9 3.9"/><circle cx="4.5" cy="12" r="2.5"/><path d="M7 12h10"/><circle cx="19.5" cy="12" r="2.5"/><path d="m13.8 17.7 3.9-3.9"/><circle cx="12" cy="19.5" r="2.5"/>',plug:'<path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/>',calendar:'<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',zap:'<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',"shield-check":'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',"key-round":'<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',"more-horizontal":'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',pencil:'<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',"trash-2":'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>',upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',"clipboard-check":'<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>'};function Lr(e){return e>=20?"1.5":e>=16?"1.75":e>=14?"2":"2.25"}function Ce(e,t=16,a=""){const o=Lr(t);return`<svg${a?` class="${a}"`:""} width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${o}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;">${Er[e]}</svg>`}const ds="pacom.web.spaceScope.v1";function Cr(){try{if(Yt.tab){const e=Yt.tab.getItem(ds);if(e){const t=JSON.parse(e);if(t&&typeof t=="object"&&"level"in t)return t}}}catch{}return{level:"all-projects"}}let ns;function on(){return ns??=Cr()}function an(e){ns=e;try{Yt.tab&&Yt.tab.setItem(ds,JSON.stringify(e))}catch{}return ns}function qr(){try{return!!Yt.tab.getItem(ds)}catch{return!1}}function xi(){ns={level:"all-projects"};try{Yt.tab&&Yt.tab.removeItem(ds)}catch{}}function ki(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面"))return 999;const a=t.match(/(-?\d+)/);if(!a)return 0;const o=Number(a[1]);return t.startsWith("B")?-Math.abs(o):o}function vl(e){if(e==="all")return{level:"all-projects"};const t=e.split(":");return t[0]==="project"&&t[1]?{level:"project",projectId:t[1]}:t[0]==="building"&&t[1]&&t[2]?{level:"building",projectId:t[1],buildingId:t[2]}:t[0]==="floor"&&t[1]&&t[2]&&t[3]?{level:"floor",projectId:t[1],buildingId:t[2],floorId:t[3]}:{level:"all-projects"}}function oa(e){switch(e.level){case"all-projects":return"all";case"project":return"project:"+e.projectId;case"building":return["building",e.projectId,e.buildingId].join(":");case"floor":return["floor",e.projectId,e.buildingId,e.floorId].join(":")}}function Ar(e){const t=Na(e.tree,e.session.scope),a=e.maxGranularity??"floor",o=t.projects.map(g=>({key:"project:"+g.id,names:[g.name],level:"project"})),s=new Map(t.projects.map(g=>[g.id,g.name])),l=new Map(t.buildings.map(g=>[g.id,{key:["building",g.projectId,g.id].join(":"),names:[s.get(g.projectId),g.name],parent:"project:"+g.projectId,level:"building"}])),i=new Set(e.alarmFloorIds),p=a==="floor"?[...t.floors].sort((g,I)=>ki(I.name)-ki(g.name)).map(g=>{const I=l.get(g.buildingId);return{key:"floor:"+I.key.slice(9)+":"+g.id,names:[...I.names,g.name],parent:I.key,level:"floor",alarm:i.has(g.id)}}):[],b={key:"all",level:"all",names:["全部项目"]},f=[b,...o,...a==="project"?[]:l.values(),...p],c=new Map(f.map(g=>[g.key,g])),v=e.scope??on();let w=oa(v);return a==="project"&&v.level!=="all-projects"&&(w="project:"+v.projectId),a==="building"&&v.level==="floor"&&(w=["building",v.projectId,v.buildingId].join(":")),{choices:f,byKey:c,selected:c.get(w)??b,granularity:a,projectCount:o.length}}function Mr(e){const t=e.selected,a=t.parent?e.byKey.get(t.parent):void 0,o=t.level==="project"?t.key:t.level==="building"?t.parent:a?.parent,s=t.level==="building"?t.key:t.level==="floor"?t.parent:"";return{project:o||e.choices.find(l=>l.level==="project")?.key||"",building:s||e.choices.find(l=>l.level==="building"&&l.parent===(o||e.choices[1]?.key))?.key||"",column:t.level==="all"?"project":t.level,query:""}}function gl(e,t){const{choices:a,selected:o,granularity:s,byKey:l}=e;function i(g,I=!1,S=g.names.at(-1),h=""){const d=g.key===o.key&&!I,$=I&&(t.building===g.key||t.project===g.key);return`<button type="button" class="pacom-space-pop-item${d?" is-active":""}" ${I?"data-space-browse":"data-global-space-pick"}="${n(g.key)}"
      ${I?'aria-label="'+n("浏览"+S+"下级空间")+'"':'aria-current="'+d+'"'} ${$?'data-preview="true"':""}>
      <span class="pacom-space-choice-copy"><span>${n(S)}${g.alarm?'<i class="pacom-elev-dot" aria-label="有告警"></i>':""}</span>${h?"<small>"+n(h)+"</small>":""}</span>
      ${d?Ce("check",16):I?Ce("chevron-right",16):""}</button>`}const p=g=>g.normalize("NFKC").toLowerCase().trim(),b=p(t.query).split(/[\s/|｜]+/u).filter(Boolean);if(b.length){const g=a.filter(S=>b.every(h=>p(S.names.join(" ")).includes(h))),I=S=>b.includes(p(S.names.at(-1)))?0:1;return g.sort((S,h)=>I(S)-I(h)),`<div class="pacom-space-pop-col" data-search-results><span class="pacom-space-pop-label" role="status">${g.length?g.length+" 个结果":s==="project"?"未找到匹配项目":"未找到匹配空间"}</span>
      ${g.map(S=>i(S,!1,S.names.at(-1),S.names.slice(0,-1).join(" / "))).join("")}
      ${g.length?"":'<button type="button" class="pacom-btn" data-clear-space-search>清除搜索</button>'}</div>`}function f(g,I,S,h){return`<div class="pacom-space-pop-col" data-space-column="${g}" ${t.column===g?"data-shown":""}>
      ${h?`<button type="button" class="pacom-space-back" data-space-back="${h}" aria-label="返回上一级">${Ce("chevron-left",14)} 返回</button>`:""}
      <span class="pacom-space-pop-label" role="heading" aria-level="2">${n(I)}</span>${S}</div>`}const c=a[0],v=[f("project","项目",i(c)+a.filter(g=>g.level==="project").map(g=>i(g,s!=="project")).join(""))],w=l.get(t.project);if(w&&s!=="project"){const g=a.filter(S=>S.level==="building"&&S.parent===w.key);v.push(f("building",w.names[0]+" / 楼宇",i(w,!1,"选择整个项目")+g.map(S=>i(S,s==="floor")).join(""),"project"));const I=l.get(t.building);s==="floor"&&I?.parent===w.key&&v.push(f("floor",I.names.at(-1)+" / 楼层",i(I,!1,"选择整栋")+a.filter(S=>S.parent===I.key).map(S=>i(S)).join(""),"building"))}return v.join("")}function Fr(e,t,a){if(!t.projectCount)return"";const o=t.selected.names,s=o.join(" / "),l=o.map((p,b)=>b<o.length-1?`<span class="pacom-path-muted">${n(p)}</span>`:n(p)).join(" ｜ "),i=t.granularity==="project"?"搜索项目":t.granularity==="building"?"搜索项目或楼宇":"搜索项目、楼宇或楼层";return`${e.placement==="content"?"":'<span class="pacom-title-slash" aria-hidden="true">/</span>'}
    <div class="pacom-path-wrap" data-role="global-space-wrap">
      <button type="button" class="pacom-path-trigger" data-global-space-toggle="1" aria-expanded="${e.isOpen}" aria-haspopup="dialog" aria-label="查看范围，${n(s)}" title="${n(s)}">
        <span>${l}</span>${Ce("chevron-down",16)}</button>
      ${e.isOpen?`<div popover="manual" class="pacom-space-popover pacom-path-popover" role="dialog" aria-label="${t.granularity==="project"?"切换项目":"切换空间"}" data-role="global-space-pop">
        <div class="pacom-space-pop-head">${Ce("search",16)}<input name="globalSpaceSearch" autocomplete="off" data-global-space-search aria-label="${i}" placeholder="${i}" value="${n(a.query)}">
          <button type="button" class="pacom-space-close" data-close-space aria-label="关闭">${Ce("x",16)}</button></div>
        <div class="pacom-space-pop-cols">${gl(t,a)}</div></div>`:""}
    </div>`}function Kn(){let e,t,a=!1,o=!1,s=!1,l,i,p="",b;const f=new Map;let c,v=!1,w;return{deferWhileComposing(g){return!v||!i?.isConnected?!1:(w=g,!0)},render(g){c?.abort(),l=void 0,v=!1,w=void 0;const I=typeof document>"u"?null:document.activeElement,S=a&&g.isOpen?i:void 0;if(f.clear(),S?.querySelectorAll(".pacom-space-pop-col").forEach(h=>f.set(h.dataset.spaceColumn??"results",h.scrollTop)),p="",I&&S?.contains(I)){const h=["data-global-space-pick","data-space-browse","data-space-back","data-close-space","data-clear-space-search","data-global-space-search"].find(d=>I.hasAttribute(d));p=h?"["+h+'="'+CSS.escape(I.getAttribute(h)??"")+'"]':"[data-global-space-search]"}return i=void 0,b=a&&g.isOpen&&typeof HTMLInputElement<"u"&&I instanceof HTMLInputElement&&I.hasAttribute("data-global-space-search")?[I.selectionStart??0,I.selectionEnd??0]:void 0,e=Ar(g),(!a||!g.isOpen)&&(t=Mr(e)),a=g.isOpen,Fr(g,e,t)},bind(g,I){const S=g.querySelector("button.pacom-path-trigger");o&&S&&(S.focus({preventScroll:!0}),o=!1),S?.addEventListener("click",W=>{W.stopPropagation(),s=W.detail===0,I.onToggle()});function h(W){const _=W.dataset.globalSpacePick;!_||!e?.byKey.has(_)||(o=a,l?.(!0),I.onPick(an(vl(_))))}function d(W){W.querySelectorAll("[data-global-space-pick]").forEach(_=>{_.addEventListener("click",ce=>{ce.stopPropagation(),h(_)})})}if(d(g),!a||!S)return;const $=g.querySelector('[data-role="global-space-pop"]'),G=$?.querySelector("[data-global-space-search]"),Q=$?.querySelector(".pacom-space-pop-cols");if(!$||!G||!Q)return;i=$,$.toggleAttribute("data-keyboard-focus",s),c=new AbortController;const{signal:de}=c;function pe(){v=!1;const W=w;w=void 0,W&&queueMicrotask(()=>{g.isConnected&&W()})}function ue(W=!1){de.aborted||(c?.abort(),l=void 0,a=!1,i=void 0,I.onDismiss(),pe(),$.remove(),S.setAttribute("aria-expanded","false"),W&&S.focus({preventScroll:!0}))}l=ue,$.addEventListener("pointerdown",()=>{s=!1,$.removeAttribute("data-keyboard-focus")});function ie(){const W=S.getBoundingClientRect(),_=window.visualViewport,ce=_?.width??innerWidth,C=_?.height??innerHeight,q=_?.offsetLeft??0,Z=_?.offsetTop??0;if(W.bottom<=Z||W.top>=Z+C||W.right<=q||W.left>=q+ce){ue();return}const X=Math.min(ce-16,e.granularity==="floor"?640:e.granularity==="building"?480:Math.max(280,W.width)),be=Z+C-W.bottom-14,Pe=W.top-Z-14,Je=be<220&&Pe>be,J=Math.max(0,Je?Pe:be);$.toggleAttribute("data-narrow",X<520),$.style.width=X+"px",$.style.maxHeight=J+"px",$.style.left=Math.max(q+8,Math.min(W.left,q+ce-X-8))+"px",$.style.top=(Je?W.top-6-$.offsetHeight:W.bottom+6)+"px"}function T(W=!1){Q.innerHTML=gl(e,t),d(Q),ie(),W&&Q.querySelector("[data-shown] .pacom-space-pop-item")?.focus()}$.showPopover?.(),ie();const ge=Q.querySelector("[aria-current=true]"),le=ge?.closest(".pacom-space-pop-col");!f.size&&ge&&le&&ge.getClientRects().length&&(le.scrollTop+=Math.max(0,ge.getBoundingClientRect().bottom-le.getBoundingClientRect().bottom)),Q.querySelectorAll(".pacom-space-pop-col").forEach(W=>{const _=f.get(W.dataset.spaceColumn??"results");_!==void 0&&(W.scrollTop=_)}),p&&($.querySelector(p)??G).focus({preventScroll:!0}),b&&G.setSelectionRange(...b);function me(){!v&&t.query!==G.value&&(t.query=G.value,T())}G.addEventListener("compositionstart",()=>{v=!0}),G.addEventListener("compositionend",()=>{pe(),me()}),G.addEventListener("input",me),$.addEventListener("click",W=>{W.stopPropagation();const _=W.target.closest("button");if(!_)return;if(_.hasAttribute("data-close-space"))return ue(!0);if(_.hasAttribute("data-clear-space-search")){G.value=t.query="",T(),G.focus();return}const ce=_.dataset.spaceBack;if(ce==="project"||ce==="building"){t.column=ce,T(!0);return}const C=e.byKey.get(_.dataset.spaceBrowse??"");if(C?.level==="project")t.project=C.key,t.building=e.choices.find(q=>q.parent===C.key)?.key??"",t.column="building";else if(C?.level==="building")t.building=C.key,t.column="floor";else return;T(!0)}),$.addEventListener("keydown",W=>{if(["Tab","ArrowDown","ArrowUp","Home","End"].includes(W.key)&&(s=!0,$.setAttribute("data-keyboard-focus","")),W.isComposing||W.keyCode===229)return;if(W.key==="Escape"){W.preventDefault(),W.stopPropagation(),ue(!0);return}if(!["ArrowDown","ArrowUp","Home","End"].includes(W.key)||W.target===G&&["Home","End"].includes(W.key))return;const ce=[...(W.target.closest(".pacom-space-pop-col")??Q).querySelectorAll(".pacom-space-pop-item")].filter(X=>X.getClientRects().length);if(!ce.length)return;W.preventDefault();const C=ce.indexOf(document.activeElement),q=ce.length-1,Z=W.key==="Home"?0:W.key==="End"?q:W.key==="ArrowDown"?Math.min(q,C+1):C<0?q:Math.max(0,C-1);ce[Z]?.focus()});const oe=W=>{W.target instanceof Node&&!$.contains(W.target)&&!S.contains(W.target)&&ue()};document.addEventListener("focusin",oe,{signal:de}),document.addEventListener("pointerdown",oe,{capture:!0,signal:de}),window.addEventListener("resize",ie,{signal:de}),window.visualViewport?.addEventListener("resize",ie,{signal:de}),window.visualViewport?.addEventListener("scroll",ie,{signal:de}),document.addEventListener("scroll",W=>{$.contains(W.target)||ie()},{capture:!0,signal:de});const ze=new IntersectionObserver(W=>{W.some(_=>!_.isIntersecting)&&ue()});ze.observe(S);const He=new MutationObserver(()=>{$.isConnected||c?.abort()});He.observe(g.ownerDocument.body,{childList:!0,subtree:!0}),de.addEventListener("abort",()=>{He.disconnect(),ze.disconnect()},{once:!0})}}}function _r(e){const t=new Map,a=2e3,o=()=>t.clear(),s=(i,p)=>{const b=t.get(i);if(b&&b.expiresAt>Date.now())return b.promise;const f={promise:p(),expiresAt:1/0};return t.set(i,f),f.promise.then(()=>{f.expiresAt=Date.now()+a},()=>{t.get(i)===f&&t.delete(i)}),f.promise};return{adapter:new Proxy(e,{get(i,p,b){if(p==="subscribeFloorEvents")return(c,v,w,g)=>i.subscribeFloorEvents(c,I=>((I.type==="telemetry.updated"||I.type==="device.connectivity")&&t.delete(`getFloorDevices:${c}`),I.type==="alarm.changed"&&(t.delete(`listAlarms:${c}`),t.delete(`listWorkOrders:${c}`)),v(I)),()=>{t.delete(`getFloorDevices:${c}`),t.delete(`listAlarms:${c}`),t.delete(`listWorkOrders:${c}`),w?.()},g);if(p==="getSpatialTree")return()=>s("getSpatialTree",()=>i.getSpatialTree());if(p==="getFloorDevices")return c=>s(`getFloorDevices:${c}`,()=>i.getFloorDevices(c));if(p==="listAlarms")return c=>s(`listAlarms:${c}`,()=>i.listAlarms(c));if(p==="listWorkOrders")return c=>s(`listWorkOrders:${c}`,()=>i.listWorkOrders(c));const f=Reflect.get(i,p,b);if(typeof f=="function"){const c=String(p),v=c.startsWith("get")||c.startsWith("list")||c.startsWith("subscribe")||c.startsWith("preview");return(...w)=>{v||o();const g=f.apply(i,w);return!v&&g instanceof Promise?g.finally(o):g}}return f}}),clear:o}}const $o=new WeakMap;function os(e,t){const a=document.activeElement,o=a&&$o.get(a);return!o||!e.contains(a)?!1:(o.redraw=t,!0)}function bl(e){const t=$o.get(e);$o.delete(e),t?.redraw&&queueMicrotask(()=>{e.isConnected&&t.redraw?.()})}function Dr(e){if(e){e.addEventListener("pointerdown",()=>{$o.set(e,{})});for(const t of["pointerup","pointercancel","lostpointercapture","blur"])e.addEventListener(t,()=>{setTimeout(()=>bl(e),0)})}}function Pa(e,t){if(!e)return;let a=!1,o;const s=l=>{a||l.isComposing||o===e.value||(o=e.value,t(l))};e.addEventListener("compositionstart",()=>{a=!0,$o.set(e,{})}),e.addEventListener("compositionend",l=>{a=!1,bl(e),s(l)}),e.addEventListener("input",s)}const hl=".pacom-tabs, .au-mode-seg, .dep-rail-list, .pacom-dock-modes",zr=[[0,0],[40,.0859],[50,.1482],[60,.2198],[70,.3395],[80,.4408],[90,.5707],[100,.6652],[110,.7499],[120,.7996],[140,.872],[160,.9095],[180,.9364],[220,.9684],[280,.9916],[365,1]],Ii=365,Tr=':scope > button:is([aria-selected="true"],[aria-pressed="true"])';function yl(e,t){const a=e.getBoundingClientRect(),o=t.getBoundingClientRect();return{x:a.left-o.left+t.scrollLeft,y:a.top-o.top+t.scrollTop,width:a.width,height:a.height}}function ss(e){return e.id||JSON.stringify(e.dataset)}function $l(e){const t=new Map;for(const a of e.querySelectorAll(hl)){const o=a.getAttribute("aria-label"),s=a.querySelector(":scope > button > .pacom-pill-surface");if(!o||!s)continue;const l=document.activeElement;t.set(o,{surface:s,button:ss(s.parentElement),bounds:yl(s,a),focused:l instanceof HTMLButtonElement&&l.parentElement===a?ss(l):void 0,scrollLeft:a.scrollLeft})}return t}function Gn(e,t=$l(e)){for(const a of e.querySelectorAll(hl)){const o=a.querySelector(Tr);if(!o)continue;const s=t.get(a.getAttribute("aria-label")??""),l=s?.surface??document.createElement("span");if(l.className="pacom-pill-surface",l.setAttribute("aria-hidden","true"),l.parentElement!==o&&o.prepend(l),s&&a.getAttribute("role")==="group"&&(a.scrollLeft=s.scrollLeft,s.focused&&[...a.querySelectorAll(":scope > button")].find(g=>ss(g)===s.focused)?.focus({preventScroll:!0})),!s||s.button===ss(o))continue;l.getAnimations?.().forEach(w=>w.cancel());const i=s.bounds,p=yl(l,a);if(!i.width||!p.width||!l.animate||window.matchMedia("(prefers-reduced-motion: reduce)").matches)continue;const b=i.x-p.x,f=i.y-p.y,c=p.width-i.width-b,v=p.height-i.height-f;l.animate(zr.map(([w,g])=>({offset:w/Ii,left:b*(1-g)+"px",right:c*(1-g)+"px",top:f*(1-g)+"px",bottom:v*(1-g)+"px"})),{duration:Ii,composite:"add"})}}typeof customElements<"u"&&!customElements.get("pacom-workspace-body")&&customElements.define("pacom-workspace-body",class extends HTMLElement{resize;frame=0;wide=[];main;connectedCallback(){const e=this.querySelector("main");if(!e||typeof ResizeObserver>"u")return;this.main=e;const t=[...e.querySelectorAll(".pacom-table-wrap > table.pacom-table")].filter(o=>o.tHead);if(!t.length)return;const a=()=>{this.wide=[];for(const o of t){const s=o.parentElement,l=o.getBoundingClientRect().width>s.clientWidth+.5;if(s.dataset.tableWidth=l?"wide":"fit",l){const i=o.closest(".pacom-subnav-main"),p=i&&getComputedStyle(i).overflowY==="auto"?i:e;this.wide.push({table:o,pane:p})}else o.tHead.style.removeProperty("--table-head-shift")}this.positionHeads()};this.resize=new ResizeObserver(a);for(const o of t)this.resize.observe(o),this.resize.observe(o.parentElement);this.resize.observe(e),a(),e.addEventListener("scroll",this.onScroll,{capture:!0,passive:!0})}positionHeads(){const e=this.main.getBoundingClientRect().top+this.main.clientTop;for(const{table:t,pane:a}of this.wide){const o=t.getBoundingClientRect(),s=t.tHead,l=Math.max(e,a.getBoundingClientRect().top+a.clientTop),i=Math.max(0,Math.min(l-o.top,o.height-s.offsetHeight));s.style.setProperty("--table-head-shift",i+"px")}}onScroll=e=>{this.frame||!this.wide.length||e.target!==this.main&&!this.wide.some(({pane:t})=>t===e.target)||(this.frame=requestAnimationFrame(()=>{this.frame=0,this.positionHeads()}))};disconnectedCallback(){this.resize?.disconnect(),this.main?.removeEventListener("scroll",this.onScroll,!0),cancelAnimationFrame(this.frame)}});const ji=".pacom-home-directory-body, .pacom-subnav-main, .pacom-subnav-layout .pacom-left-pane > .pacom-list, .pacom-table-wrap";function Ei(e){if(e.dataset.scrollPane)return e.dataset.scrollPane;const t=e.querySelector(":scope > table > thead");return t?"table:"+t.textContent?.trim():e.className}function Rr(e,t){if(!e||e.dataset.scrollKey!==t)return;const a=e.scrollTop,o=new Map;for(const s of e.querySelectorAll(ji))(s.scrollLeft||s.scrollTop)&&o.set(Ei(s),{top:s.scrollTop,left:s.scrollLeft});return s=>{for(const l of s.querySelectorAll(ji)){const i=o.get(Ei(l));i&&l.scrollTo(i)}s.scrollTop=a}}const ka={home:"首页",analysis:"数据分析",alarms:"告警工单",scenes:"场景",settings:"运行设置",deployment:"系统部署",account:"机构与账户"};function qa(e,t,a){const o=ka[t],s=JSON.stringify(a.scrollContext??[]),l=Rr(e.querySelector(`#${t}-content`),s),i=e.querySelector(`#${t}-content`)?$l(e):new Map,p=document.activeElement,b=p?.closest('[role="tablist"]'),f=b&&e.contains(b)?{label:b.getAttribute("aria-label"),index:[...b.querySelectorAll(wl)].indexOf(p)}:void 0,c=p?.closest(".pacom-unified-rail button[aria-current]")&&e.contains(p),v=t==="deployment"?"部署正文":o+"正文";e.innerHTML=`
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
    ${a.dialogs??""}`;const w=e.querySelector(`#${t}-content`);w&&(w.dataset.scrollKey=s,l?.(w)),Br(e,f),Gn(e,i);const g=e.querySelector(".pacom-unified-rail"),I=g?.querySelector('[aria-current="true"]');g?.addEventListener("focusin",S=>{S.target instanceof HTMLElement&&is(g,S.target,!0)}),g&&I&&(c&&I.focus({preventScroll:!0}),is(g,I,!0)),e.querySelector(".pacom-header-meta")?.dispatchEvent(new Event("pacom-workspace-header",{bubbles:!0}))}function is(e,t,a=!1){const o=e.scrollWidth>e.clientWidth,s=a&&e.scrollHeight>e.clientHeight;if(!o&&!s)return;const l=e.getBoundingClientRect(),i=t.getBoundingClientRect(),p=a?parseFloat(getComputedStyle(e).paddingLeft):0,b=(f,c,v,w)=>f<v?f-v:Math.max(0,c-w);if(o){const f=l.left+e.clientLeft;e.scrollLeft+=b(i.left,i.right,f+p,f+e.clientWidth-p)}if(s){const f=l.top+e.clientTop;e.scrollTop+=b(i.top,i.bottom,f+p,f+e.clientHeight-p)}}const wl='button[role="tab"]:not(:disabled)';function Br(e,t){for(const a of e.querySelectorAll('[role="tablist"]')){const o=[...a.querySelectorAll(wl)],s=b=>o.forEach(f=>{f.tabIndex=f===b?0:-1}),l=o.find(b=>b.getAttribute("aria-selected")==="true")??o[0],i=t&&t.index>=0&&t.label===a.getAttribute("aria-label"),p=i&&o[t.index]||l;s(p),p&&(i&&p.focus({preventScroll:!0}),is(a,p)),a.addEventListener("focusout",b=>{(!(b.relatedTarget instanceof Node)||!a.contains(b.relatedTarget))&&s(o.find(f=>f.getAttribute("aria-selected")==="true")??l)}),a.addEventListener("keydown",b=>{const f=o.indexOf(b.target);if(f<0||b.altKey||b.ctrlKey||b.metaKey)return;let c;switch(b.key){case"ArrowLeft":c=(f+o.length-1)%o.length;break;case"ArrowRight":c=(f+1)%o.length;break;case"Home":c=0;break;case"End":c=o.length-1;break;default:return}b.preventDefault(),s(o[c]);const v=o[c];v&&(v.focus({preventScroll:!0}),is(a,v))})}}const qs=["org_admin","project_admin","operator","space_user"],Pr=[{module:"首页与设备控制",org_admin:{text:"机构全范围读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"授权范围读写",tone:"online"},space_user:{text:"授权空间可控",tone:"online"}},{module:"数据分析与报表导出",org_admin:{text:"查看与导出",tone:"online"},project_admin:{text:"查看与导出",tone:"online"},operator:{text:"查看与导出",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"告警工单与运维工单",org_admin:{text:"处置与派单",tone:"online"},project_admin:{text:"处置与派单",tone:"online"},operator:{text:"处置与派单",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"场景与快捷场景",org_admin:{text:"编排与执行",tone:"online"},project_admin:{text:"编排与执行",tone:"online"},operator:{text:"执行与编排",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"运行设置（日历/能耗/保护）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"系统部署（项目/设备/拓扑）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"成员管理与限时提权审批",org_admin:{text:"机构级管理与审批",tone:"accent"},project_admin:{text:"项目内管理与审批",tone:"accent"},operator:{text:"仅查看本人提权",tone:"neutral"},space_user:{text:"不可见",tone:"neutral"}},{module:"安全与操作审计日志（SR 6.1）",org_admin:{text:"只读查阅（防篡改）",tone:"accent"},project_admin:{text:"只读查阅（防篡改）",tone:"accent"},operator:{text:"无权访问",tone:"neutral"},space_user:{text:"无权访问",tone:"neutral"}}];function dt(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function As(e){return e?e.slice(0,16).replace("T"," "):"—"}function Po(e){return e==="deployment"?"系统部署":"运行设置"}async function Or(e,t,a,o,s){const l=a.scope.canManageMembers,i=a.scope.canGrantOverride,p=a.scope.canViewAuditLogs,b=i||a.role==="operator",f=a.role!=="space_user";let c="profile";const v=t.mode==="live";let w=[],g=[],I=[],S={state:"loaded"},h={state:"loaded"},d={state:"loaded"};function $(Ie,se){const{status:Y,detail:K}=ga(Ie);return Y==="forbidden"?{state:"forbidden",message:`无权查看${se}（403）`}:{state:"error",message:`${se}加载失败：${K}`}}let G="",Q="all",de="all",pe="all",ue=!1,ie=!1,T="",ge=a.displayName,le=a.role==="org_admin"?"机构负责人":a.role==="project_admin"?"项目负责人":a.role==="operator"?"运行值守工程师":"园区空间用户",me=v?"":"138-0013-8072",oe="",ze="";const He={profile:{label:"个人资料",icon:"user",subtitle:"管理个人联系信息、查看当前角色与空间授权范围，以及本人正在生效的临时提权。"},members:{label:"成员管理",icon:"users",subtitle:"严格落实唯一账号与独立认证（SR 1.1），按 4 级角色与空间范围维护机构成员。"},roles:{label:"角色权限",icon:"shield-check",subtitle:"遵循 IEC 62443-3-3 与等保 2.0 最小权限原则，写权限与读权限严格隔离。"},overrides:{label:"限时提权",icon:"key-round",subtitle:"按 IEC 62443-3-3 SR 2.1 RE 3 为运营人员授予限时修改权，必须记录审批人与事由，到期自动收回。"},audit:{label:"审计日志",icon:"file-text",subtitle:"按 SR 6.1 仅授权管理员只读访问，防篡改记录所有登录、控制、配置变更与越权拦截事件。"}};async function W(Ie){const[se,Y,K,re]=await Promise.allSettled([Ie?t.getSession():Promise.resolve(null),f?t.listOrgMembers():Promise.resolve([]),b?t.listOverrides():Promise.resolve([]),p?t.listAuditLogs():Promise.resolve([])]);Y.status==="fulfilled"?(w=Y.value,S={state:"loaded"}):(w=[],S=$(Y.reason,"成员列表")),K.status==="fulfilled"?(g=K.value,h={state:"loaded"}):(g=[],h=$(K.reason,"限时提权记录")),re.status==="fulfilled"?(I=re.value,d={state:"loaded"}):(I=[],d=$(re.reason,"审计日志")),Ie&&se.status==="fulfilled"&&se.value&&(a=se.value,o(se.value))}async function _(){await W(!0),J()}await W(!1);function ce(){const Ie=["profile"];return f&&Ie.push("members","roles"),b&&Ie.push("overrides"),p&&Ie.push("audit"),`
      <nav class="pacom-unified-rail" aria-label="机构与账户菜单">
          ${Ie.map(se=>{const Y=He[se],K=se==="overrides"?g.filter(re=>re.status==="active").length:0;return`
                <button type="button" class="pacom-unified-item" aria-current="${c===se}" data-anav="${se}">
                  ${Ce(Y.icon,16)}
                  <span>${Y.label}</span>
                  ${K>0?`<span class="pacom-badge pacom-badge--accent" style="margin-left:auto;">${K}</span>`:""}
                </button>`}).join("")}
      </nav>
    `}function C(){return c==="members"&&l?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-invite="1">+ 邀请成员</button>':c==="overrides"&&i?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-grant="1">+ 授予限时提权</button>':c==="audit"?'<span class="pacom-badge pacom-badge--neutral">只读防篡改 ｜ SR 6.1</span>':""}function q(){const Ie=a.scope.activeOverrides.filter(Y=>Y.status==="active"),se=a.scope.allowedZoneIds?.length?`授权 ${a.scope.allowedFloorIds.length} 个楼层 ｜ ${a.scope.allowedZoneIds.length} 个指定功能区`:`授权 ${a.scope.allowedProjectIds.length} 个项目 ｜ ${a.scope.allowedBuildingIds.length} 栋楼宇 ｜ ${a.scope.allowedFloorIds.length} 个楼层`;return`
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">个人资料与联系方式</h2>
          <span class="pacom-badge pacom-badge--accent">${dt(a.roleLabel)}</span>
        </div>
        ${v?`<div class="pacom-settings-card" data-role="profile-readonly">
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">唯一身份与账号编号</span>
                    <span class="pacom-setting-desc">账号编号：${dt(a.userId)}（独立实名账号，禁止共用）</span>
                  </div>
                  <div class="pacom-setting-control">
                    <span style="font-weight:500;">${dt(a.displayName)}</span>
                  </div>
                </div>
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">所属机构与资料维护</span>
                    <span class="pacom-setting-desc">个人联系信息由所属机构账号中心统一维护，此处仅作只读核对。</span>
                  </div>
                  <span class="pacom-badge pacom-badge--neutral">${dt(a.orgName??"当前机构")}</span>
                </div>
              </div>`:`<form class="pacom-settings-card" data-role="profile-form">
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">唯一身份与职务</span>
                    <span class="pacom-setting-desc">账号编号：${dt(a.userId)}（独立实名账号，禁止共用）</span>
                  </div>
                  <div class="pacom-setting-control" style="flex-wrap:wrap;">
                    <input class="pacom-input" style="width:140px;" name="displayName" value="${dt(ge)}" aria-label="显示姓名" required />
                    <input class="pacom-input" style="width:170px;" name="jobTitle" value="${dt(le)}" aria-label="岗位职务" />
                  </div>
                </div>
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">告警接收手机号</span>
                    <span class="pacom-setting-desc">用于接收重要告警短信与审批通知</span>
                  </div>
                  <div class="pacom-setting-control">
                    <input class="pacom-input" style="width:170px;" name="phone" value="${dt(me)}" placeholder="138-xxxx-xxxx" aria-label="手机号" />
                    <button type="submit" class="pacom-btn pacom-btn--primary">保存资料</button>
                  </div>
                </div>
              </form>`}
      </section>

      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">当前权限与空间范围</h2>
          <span class="pacom-row-sub">${dt(se)}</span>
        </div>
        <div class="pacom-settings-card">
          <div class="pacom-setting-row">
            <div class="pacom-setting-meta">
              <span class="pacom-setting-title">角色职责</span>
              <span class="pacom-setting-desc">${dt(Si[a.role])}</span>
            </div>
            <span class="pacom-badge pacom-badge--online">${dt(a.roleLabel)}</span>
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
          ${Ie.length>0?Ie.map(Y=>`
                    <div class="pacom-setting-row">
                      <div class="pacom-setting-meta">
                        <span class="pacom-setting-title">生效中的限时提权：${dt(Po(Y.module))}（${Y.durationHours}h）</span>
                        <span class="pacom-setting-desc">审批人：${dt(Y.approvedBy)} ｜ 到期时间：${dt(As(Y.expiresAt))} ｜ 事由：${dt(Y.reason)}</span>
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
    `}function Z(){if(S.state!=="loaded")return`<div class="pacom-alert-banner" role="alert" data-role="members-load-error">${dt(S.message??"成员列表加载失败")}</div>`;const Ie=G.trim().toLowerCase(),se=w.filter(Y=>Q!=="all"&&Y.role!==Q?!1:Ie?`${Y.displayName} ${Y.email} ${Y.roleLabel} ${Y.scopeSummary}`.toLowerCase().includes(Ie):!0);return`
      <div class="pacom-log-toolbar">
        <div class="pacom-log-filters">
          <input class="pacom-input" name="memberSearch" style="width:240px;" data-member-search placeholder="搜索成员姓名或授权范围…" value="${dt(G)}" aria-label="搜索机构成员" />
          <select class="pacom-select" name="memberRoleFilter" data-role-filter aria-label="按角色筛选">
            <option value="all" ${Q==="all"?"selected":""}>全部角色（${w.length}）</option>
            ${qs.map(Y=>`<option value="${Y}" ${Q===Y?"selected":""}>${dt(Bo[Y])}</option>`).join("")}
          </select>
        </div>
        <span class="pacom-row-sub">显示 ${se.length} / ${w.length} 人</span>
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
              ${se.length===0?'<tr><td colspan="4"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>无匹配成员</strong><span>可调整搜索关键词或角色筛选。</span></div></td></tr>':se.map(Y=>`
                        <tr>
                          <td>
                            <div style="display:flex; align-items:center; gap:10px;">
                              <span class="pacom-pop-avatar">${dt(Y.displayName.slice(0,1))}</span>
                              <div>
                                <div style="font-weight:450;">${dt(Y.displayName)}</div>
                                ${l?`<div class="pacom-row-sub">${dt(Y.email)}</div>`:""}
                              </div>
                            </div>
                          </td>
                          <td><span class="pacom-badge ${Y.role==="org_admin"||Y.role==="project_admin"?"pacom-badge--accent":"pacom-badge--neutral"}">${dt(Y.roleLabel)}</span></td>
                          <td><span class="pacom-row-sub">${dt(Y.scopeSummary)}</span></td>
                          <td>
                            <span class="pacom-badge ${Y.status==="active"?"pacom-badge--online":"pacom-badge--neutral"}">
                              ${Y.status==="active"?"正常":Y.status==="invited"?"邀请中":"已停用"}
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
          ${qs.map(Ie=>{const se=S.state==="loaded"?w.filter(Y=>Y.role===Ie).length+" 人":S.state==="forbidden"?"无权查看人数":"人数读取失败";return`
              <div class="pacom-setting-row">
                <div class="pacom-setting-meta">
                  <span class="pacom-setting-title">${dt(Bo[Ie])}</span>
                  <span class="pacom-setting-desc">${dt(Si[Ie])}</span>
                </div>
                <span class="pacom-badge pacom-badge--neutral">${se}</span>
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
                ${Pr.map(Ie=>`
                  <tr>
                    <td><strong style="font-weight:450;">${dt(Ie.module)}</strong></td>
                    <td><span class="pacom-badge pacom-badge--${Ie.org_admin.tone}">${dt(Ie.org_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${Ie.project_admin.tone}">${dt(Ie.project_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${Ie.operator.tone}">${dt(Ie.operator.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${Ie.space_user.tone}">${dt(Ie.space_user.text)}</span></td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `}function be(){return h.state!=="loaded"?`<div class="pacom-alert-banner" role="alert" data-role="overrides-load-error">${dt(h.message??"限时提权记录加载失败")}</div>`:`
      <div class="pacom-kpi-strip pacom-kpi-strip--3" role="region" aria-label="限时提权统计">
        <div class="pacom-kpi-cell">
          <span class="pacom-kpi-label">当前生效提权</span>
          <div class="pacom-kpi-value">${g.filter(se=>se.status==="active").length}<span class="pacom-kpi-unit">条</span></div>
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
                ${g.length===0?`<tr><td colspan="${i?6:5}"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>暂无限时提权记录</strong><span>${i?"点击右上角「+ 授予限时提权」为运营人员按需开启限时修改权。":"当前无需临时提权，「运行设置」与「系统部署」保持默认只读。"}</span></div></td></tr>`:g.map(se=>`
                          <tr>
                            <td><strong style="font-weight:450;">${dt(se.targetUserName)}</strong></td>
                            <td><span class="pacom-badge pacom-badge--accent">${dt(Po(se.module))}</span></td>
                            <td>
                              <div>${se.durationHours} 小时</div>
                              <div class="pacom-row-sub">至 ${dt(As(se.expiresAt))}</div>
                            </td>
                            <td>
                              <div>${dt(se.approvedBy)}</div>
                              <div class="pacom-row-sub">${dt(se.reason)}</div>
                            </td>
                            <td>
                              <span class="pacom-badge ${se.status==="active"?"pacom-badge--online":se.status==="revoked"?"pacom-badge--warning":"pacom-badge--neutral"}">
                                ${se.status==="active"?"生效中":se.status==="revoked"?"已收回":"已到期"}
                              </span>
                            </td>
                            ${i?`<td style="text-align:right;">
                                    ${se.status==="active"?`<button type="button" class="pacom-btn pacom-btn--danger pacom-btn--sm" data-revoke-override="${dt(se.id)}">提前收回</button>`:`<span class="pacom-row-sub">${se.revokedBy?`${dt(se.revokedBy)} 收回`:"已结束"}</span>`}
                                  </td>`:""}
                          </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `}function Pe(){if(d.state!=="loaded")return`<div class="pacom-alert-banner" role="alert" data-role="audit-load-error">${dt(d.message??"审计日志加载失败")}</div>`;const Ie=I.filter(se=>{if(de==="success"&&se.result!=="success"||de==="denied"&&se.result==="success")return!1;if(pe!=="all"){const Y=`${se.action} ${se.target}`.toLowerCase();if(pe==="control"&&!Y.includes("control")&&!Y.includes("scene")||pe==="alarm"&&!Y.includes("alarm")&&!Y.includes("work")||pe==="deploy"&&!Y.includes("deploy")&&!Y.includes("plan")&&!Y.includes("hardware")&&!Y.includes("project")&&!Y.includes("building")&&!Y.includes("floor")&&!Y.includes("zone")||pe==="settings"&&!Y.includes("settings")||pe==="override"&&!Y.includes("override"))return!1}return!0});return`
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
            <button type="button" class="pacom-tab" role="tab" aria-selected="${de==="all"}" data-audit-filter="all">全部（${I.length}）</button>
            <button type="button" class="pacom-tab" role="tab" aria-selected="${de==="success"}" data-audit-filter="success">成功</button>
            <button type="button" class="pacom-tab" role="tab" aria-selected="${de==="denied"}" data-audit-filter="denied">已拦截</button>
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
              ${Ie.length===0?'<tr><td colspan="5"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>无匹配审计记录</strong><span>可放宽筛选条件查看全部日志。</span></div></td></tr>':Ie.map(se=>`
                        <tr>
                          <td>
                            <div style="font-weight:450;">${dt(se.action)}</div>
                            ${se.detail?`<div class="pacom-row-sub">${dt(se.detail)}</div>`:""}
                          </td>
                          <td><code style="font-size:12px;">${dt(se.target)}</code></td>
                          <td>
                            <div>${dt(se.actor)}</div>
                            <div class="pacom-row-sub">${dt(Bo[se.role]??se.role)}</div>
                          </td>
                          <td><span class="pacom-row-sub">${dt(As(se.at))}</span></td>
                          <td style="text-align:right;">
                            <span class="pacom-badge ${se.result==="success"?"pacom-badge--online":"pacom-badge--critical"}">
                              ${se.result==="success"?"成功":"已拦截"}
                            </span>
                          </td>
                        </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `}function Je(){const Ie=[];if(ue&&l){const se=a.role==="org_admin"?qs:["project_admin","operator","space_user"];Ie.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="邀请成员">
          <form class="dep-modal-card" data-role="invite-form" style="width:min(460px, 92vw);">
            <div class="dep-modal-head">
              <strong role="heading" aria-level="2" style="font-size:15px;">邀请新成员</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ce("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${T?`<div class="pacom-alert-banner" role="alert" data-role="account-modal-error">${dt(T)}</div>`:""}
              <label class="dep-field">
                <span class="dep-field-label">成员电子邮箱（唯一登录账号）</span>
                <input class="pacom-input" name="email" type="email" placeholder="name@company.com" required />
              </label>
              <label class="dep-field">
                <span class="dep-field-label">分配角色</span>
                <select class="pacom-select" name="role">
                  ${se.map(Y=>`<option value="${Y}" ${Y==="space_user"?"selected":""}>${dt(Bo[Y])}</option>`).join("")}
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
        </div>`)}if(ie&&i){const se=w.filter(Y=>Y.role==="operator");Ie.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="授予限时提权">
          <form class="dep-modal-card" data-role="grant-override-form" style="width:min(480px, 92vw);">
            <div class="dep-modal-head">
              <strong role="heading" aria-level="2" style="font-size:15px;">授予运营人员限时提权（SR 2.1 RE 3）</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ce("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${T?`<div class="pacom-alert-banner" role="alert" data-role="account-modal-error">${dt(T)}</div>`:""}
              <label class="dep-field">
                <span class="dep-field-label">目标运营人员</span>
                <select class="pacom-select" name="targetUserId" required>
                  ${se.length===0?'<option value="">暂无运营人员</option>':se.map(Y=>`<option value="${dt(Y.userId)}">${dt(Y.displayName)}（${dt(Y.email)}）</option>`).join("")}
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
              <span class="pacom-row-sub">审批人：${dt(a.displayName)}</span>
              <div style="display:flex; gap:8px;">
                <button type="button" class="pacom-btn pacom-btn--sm" data-close-modals="1">取消</button>
                <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${se.length===0?"disabled":""}>确认授权</button>
              </div>
            </div>
          </form>
        </div>`)}return Ie.join("")}function J(){const Ie=He[c],se=C();qa(e,"account",{scrollContext:[c],menu:ce(),status:`<span class="pacom-badge pacom-badge--neutral" data-desktop-role>${dt(a.roleLabel)}</span>`,dialogs:Je(),body:`
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head ${se?"pacom-unified-head--split":""}">
                <div class="pacom-unified-head-copy">
                  <h2 class="pacom-unified-title">${Ie.label}</h2>
                  <p class="pacom-unified-subtitle">${Ie.subtitle}</p>
                </div>
                ${se?`<div class="pacom-unified-head-actions">${se}</div>`:""}
              </div>
              ${oe?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${dt(oe)}</span></div>`:""}
              ${ze?`<div class="pacom-alert-banner">${dt(ze)}</div>`:""}
              ${c==="profile"?q():c==="members"?Z():c==="roles"?X():c==="overrides"?be():Pe()}
            </div>
          </div>`}),fe()}function fe(){e.querySelectorAll("[data-anav]").forEach(se=>{se.addEventListener("click",()=>{c=se.dataset.anav??"profile",oe="",ze="",J()})}),e.querySelector('[data-role="profile-form"]')?.addEventListener("submit",se=>{se.preventDefault();const Y=new FormData(se.currentTarget);ge=String(Y.get("displayName")??"").trim()||a.displayName,le=String(Y.get("jobTitle")??"").trim()||le,me=String(Y.get("phone")??"").trim()||me,oe=`已保存个人资料：${ge}（${le}）｜ ${me}`,J()}),e.querySelector('[data-role="logout-btn"]')?.addEventListener("click",()=>{s()}),e.querySelector("[data-open-invite]")?.addEventListener("click",()=>{ue=!0,ie=!1,T="",J()}),e.querySelector("[data-open-grant]")?.addEventListener("click",()=>{ie=!0,ue=!1,T="",J()}),e.querySelectorAll("[data-close-modals]").forEach(se=>{se.addEventListener("click",()=>{ue=!1,ie=!1,T="",J()})}),e.querySelectorAll("[data-modal-scrim]").forEach(se=>{se.addEventListener("click",Y=>{Y.target===se&&(ue=!1,ie=!1,T="",J())})});const Ie=e.querySelector("[data-member-search]");Pa(Ie,se=>{const Y=se.currentTarget,K=Y.selectionStart??Y.value.length;G=Y.value,J();const re=e.querySelector("[data-member-search]");re&&(re.focus(),re.setSelectionRange(K,K))}),e.querySelector("[data-role-filter]")?.addEventListener("change",se=>{Q=se.currentTarget.value,J()}),e.querySelector('[data-role="invite-form"]')?.addEventListener("submit",async se=>{se.preventDefault(),T="",ze="";const Y=se.currentTarget;if(Y.inert)return;const K=new FormData(Y);Y.inert=!0;try{const re=await t.inviteOrgMember(String(K.get("email")??""),String(K.get("role")));ue=!1,T="",oe=`已向 ${re.email} 发送「${re.roleLabel}」邀请。`,await _()}catch(re){if(T=re instanceof Error?re.message:String(re),Y.isConnected){const Xe=Y.querySelector('[data-role="account-modal-error"]'),ne=Xe??document.createElement("div");ne.className="pacom-alert-banner",ne.setAttribute("role","alert"),ne.setAttribute("data-role","account-modal-error"),ne.textContent=T,Xe||Y.querySelector(".dep-modal-body")?.prepend(ne)}}finally{Y.inert=!1,T&&Y.isConnected&&Y.querySelector('[type="submit"]')?.focus()}}),e.querySelector('[data-role="grant-override-form"]')?.addEventListener("submit",async se=>{se.preventDefault(),T="",ze="";const Y=se.currentTarget;if(Y.inert)return;const K=new FormData(Y);Y.inert=!0;try{const re=await t.grantOverride({targetUserId:String(K.get("targetUserId")??""),module:String(K.get("module")??"deployment"),durationHours:Number(K.get("durationHours")??8),reason:String(K.get("reason")??"")});ie=!1,T="",oe=`已为「${re.targetUserName}」开启「${Po(re.module)}」${re.durationHours} 小时限时修改权，到期自动收回。`,await _()}catch(re){if(T=re instanceof Error?re.message:String(re),Y.isConnected){const Xe=Y.querySelector('[data-role="account-modal-error"]'),ne=Xe??document.createElement("div");ne.className="pacom-alert-banner",ne.setAttribute("role","alert"),ne.setAttribute("data-role","account-modal-error"),ne.textContent=T,Xe||Y.querySelector(".dep-modal-body")?.prepend(ne)}}finally{Y.inert=!1,T&&Y.isConnected&&Y.querySelector('[type="submit"]')?.focus()}}),e.querySelectorAll("[data-revoke-override]").forEach(se=>{se.addEventListener("click",async()=>{const Y=se.dataset.revokeOverride;if(Y){ze="";try{const K=await t.revokeOverride(Y);oe=`已提前收回「${K.targetUserName}」的「${Po(K.module)}」限时修改权。`,await _()}catch(K){ze=K instanceof Error?K.message:String(K),J()}}})}),e.querySelectorAll("[data-audit-filter]").forEach(se=>{se.addEventListener("click",()=>{de=se.dataset.auditFilter??"all",J()})}),e.querySelector("[data-audit-cat]")?.addEventListener("change",se=>{pe=se.currentTarget.value??"all",J()})}J()}function Xs(e){return e.connectivity==="unknown"&&!e.hardwareBinding}function Sl(e){const t=e.listSearch.trim().toLowerCase();return e.floorDevices.filter(a=>{const o=e.listStatusFilter;if((o==="online"||o==="offline")&&a.connectivity!==o||o==="waiting"&&!Xs(a)||o==="unverified"&&a.physicalInstalled||e.listCategoryFilter!=="all"&&a.category!==e.listCategoryFilter)return!1;const s=a.hardwareBinding;return[a.name,e.getZoneLabel(a.logicalZoneId),s?.protocol,s?.networkAddress,s?.portOrChannel].some(l=>l?.toLowerCase().includes(t))})}function xl(e,t,a){if(t.mode!==a||t.requestId!==e.requestId||t.kind!==e.kind||t.objectId!==e.objectId||!Array.isArray(t.results))throw new Error("回执与请求不匹配");const o=e.kind==="connection_probe"?[e.objectId]:e.deviceIds;if(new Map(t.results.map(p=>[p.targetId,p])).size!==t.results.length||t.results.some(p=>!o.includes(p.targetId)||!Number.isFinite(Date.parse(p.recordedAt))||!["queued","confirmed","failed"].includes(p.status)))throw new Error("回执目标或时间无效");const l=t.results.filter(p=>p.status==="confirmed").length,i=t.results.filter(p=>p.status==="failed").length;return{confirmed:l,failed:i,waiting:o.length-l-i,total:o.length}}function kl(e,t){const a=new Set(t.map(i=>i.id)),o=new Map;let s=0;for(const{matchedFloorId:i}of e)!i||!a.has(i)?s++:o.set(i,(o.get(i)??0)+1);const l=new Set([...o].filter(([,i])=>i>1).map(([i])=>i));return{ready:e.length>0&&!s&&!l.size&&e.every(i=>!i.file.type||i.file.type.startsWith("image/")),counts:o,duplicates:l,missing:s}}function On(e,t,a){return e.filter(o=>!a.allowedProjectIds.includes(o.projectId)||o.buildingId&&!a.allowedBuildingIds.includes(o.buildingId)||o.floorId&&!a.allowedFloorIds.includes(o.floorId)?!1:t.level==="all-projects"?!0:o.projectId!==t.projectId?!1:t.level==="project"?!0:o.buildingId===t.buildingId&&(t.level==="building"||o.floorId===t.floorId))}function ls(e){return e.status==="degraded"||e.status==="disconnected"}function Nr(e,t){if(!t)return e.name;const a=e.name.split(/\s+/),o=t.toUpperCase();return a.length>1&&(a[0]?.toUpperCase()===o||a[0]?.toUpperCase().endsWith(o)&&/^[A-Z]\d+F$/i.test(a[0]))?a.slice(1).join(" "):e.name}function Wa(e,t,a=""){if(t?.level==="all-projects")return t;const o=t?.projectId??a,s=e.projects.find(l=>l.id===o)??e.projects.find(l=>l.id===a)??e.projects[0];if(!s)return{level:"all-projects"};if(t?.level==="building"||t?.level==="floor"){const l=e.buildings.find(i=>i.id===t.buildingId&&i.projectId===t.projectId&&i.projectId===s.id);if(l)return t.level==="floor"&&e.floors.some(i=>i.id===t.floorId&&i.buildingId===l.id)?t:{level:"building",projectId:s.id,buildingId:l.id}}return{level:"project",projectId:s.id}}function ps(e,t){return e.buildings.filter(a=>t.level==="all-projects"||a.projectId===t.projectId&&(t.level==="project"||a.id===t.buildingId))}function Oa(e,t,a=!1){const o=e.floors.find(i=>i.id===t);if(!o)return"";const s=e.buildings.find(i=>i.id===o.buildingId),l=a&&e.projects.find(i=>i.id===s?.projectId);return[l&&l.name,s?.name,o.name].filter(Boolean).join(" / ")}const bn={open:"待分派",assigned:"已指派",in_progress:"处理中",resolved:"已解决",closed:"已关闭"},Ur={critical:{label:"严重",cls:"pacom-badge--critical"},major:{label:"重要",cls:"pacom-badge--warning"},minor:{label:"一般",cls:"pacom-badge--accent"},info:{label:"提示",cls:"pacom-badge--neutral"}},Vr={"zone-e7f-lab-east":"东侧实验区","zone-e7f-office-west":"西侧办公区","zone-e7f-meeting-702":"702 会议室","zone-e7f-corridor":"核心走廊与弱电井"};function Hr(e){const t=`${e.title} ${e.message}`.toLowerCase();return t.includes("离线")||t.includes("modbus")||t.includes("心跳")?"建议先运行下方「单机自检（FTT）」或在「系统部署 → 网关与数据健康」核查 RS485/Modbus 链路状态，排除通信中断后再派单现场排查。":t.includes("co₂")||t.includes("co2")||t.includes("新风")?"建议在「首页」提高该区域新风/空调风速，或前往「场景」检查 CO₂ 联动阈值。":"建议先点击右侧「定位到首页」或「查看时序对比」核查实时工况，确认后可标记已处置或一键转工单。"}function Wr(e){return e.severity==="critical"?{duration:"9.2h",trend:"↑ 24%",worsening:!0}:e.severity==="major"?{duration:"6.5h",trend:"↑ 18%",worsening:!0}:{duration:"2.1h",trend:"↓ 8%",worsening:!1}}function Ms(e){const t=`${e.title} ${e.message}`.toLowerCase();return t.includes("离线")||t.includes("vav")||e.severity==="critical"?{costYuan:840,costLabel:"¥ 840/月",comfortLabel:"舒适度 -4%"}:t.includes("co₂")||t.includes("co2")||e.severity==="major"?{costYuan:580,costLabel:"¥ 580/月",comfortLabel:"空气质量关注"}:{costYuan:210,costLabel:"¥ 210/月",comfortLabel:"能效轻度偏离"}}async function Zr(e,t,a){const o=new URLSearchParams(window.location.hash.split("?")[1]??""),s=o.get("alarm"),l=o.get("wo"),i=a.scope.canManageAlarms;let p=Na(await t.getSpatialTree(),a.scope);function b(K){return K.level==="floor"?p.floors.some(re=>re.id===K.floorId)?K:{level:"all-projects"}:K.level==="building"?p.buildings.some(re=>re.id===K.buildingId)?K:{level:"all-projects"}:K.level==="project"?p.projects.some(re=>re.id===K.projectId)?K:{level:"all-projects"}:{level:"all-projects"}}let f=b(on());const c=p.floors.find(K=>K.id===o.get("floor")),v=p.buildings.find(K=>K.id===c?.buildingId);(s||l)&&c&&v&&(f={level:"floor",projectId:v.projectId,buildingId:v.id,floorId:c.id});const w=Kn();let g=!1,I=[],S=[],h=[],d=l?"workorders":"alarms",$="all",G="all",Q="all",de=t.mode==="demo"?"impact":"time",pe=!1,ue="",ie=s,T=l,ge=null,le=null,me="resolved";const oe=new Set,ze=new Map,He=new Map,W=new Set,_=new Map,ce=new Map;let C=0,q="loaded",Z="loaded",X=[],be="",Pe="";function Je(K){if(K.level==="floor")return p.floors.some(re=>re.id===K.floorId)?[K.floorId]:[];if(K.level==="building")return p.buildings.some(re=>re.id===K.buildingId)?p.floors.filter(re=>re.buildingId===K.buildingId).map(re=>re.id):[];if(K.level==="project"){if(!p.projects.some(Xe=>Xe.id===K.projectId))return[];const re=new Set(p.buildings.filter(Xe=>Xe.projectId===K.projectId).map(Xe=>Xe.id));return p.floors.filter(Xe=>re.has(Xe.buildingId)).map(Xe=>Xe.id)}return p.floors.map(re=>re.id)}function J(K){const re=ce.get(K.id);if(re)return re;if(t.mode!=="demo")return{estCost:"",actualCost:"",cmmsNo:"",assigneeGroup:K.assigneeId??"",tasks:[],history:[]};const Xe=K.id.match(/(\d+)$/),ne=`WO-2026-${Xe?Xe[1]:K.id.replace(/[^a-zA-Z0-9]/g,"").slice(-3).toUpperCase()}`,Re={estCost:"¥ 450",actualCost:K.status==="closed"?"¥ 380":"--",cmmsNo:ne,assigneeGroup:"暖通运维组",tasks:[{id:`${K.id}-t1`,label:"核查设备供电与现场指示灯状态",done:K.status!=="open"},{id:`${K.id}-t2`,label:"实测送风/回风温度并确认执行器动作",done:K.status==="resolved"||K.status==="closed",reading:"23.6",unit:"°C"}],history:[{at:K.createdAt?K.createdAt.slice(5,16).replace("T"," "):"刚刚",text:`创建工单并同步至 CMMS（${ne}）`}]};return ce.set(K.id,Re),Re}async function fe(){const K=++C,re=Je(f);if(q="loaded",Z="loaded",X=[],re.length===0){I=[],S=[],h=[],oe.clear(),Y();return}const Xe=[],ne=[],Re=[],xe=[];let Ge=0,Ne=0,Te=0,Ee=0,z=0,U=0;for(let P=0;P<re.length;P+=4){const x=await Promise.all(re.slice(P,P+4).map(async ee=>{const[je,Ve,R]=await Promise.allSettled([t.listAlarms(ee),t.listWorkOrders(ee),t.getFloorDevices(ee)]);return{fid:ee,aRes:je,wRes:Ve,dRes:R}}));if(K!==C)return;for(const{fid:ee,aRes:je,wRes:Ve,dRes:R}of x){const we=p.floors.find(ve=>ve.id===ee),F=[(we?p.buildings.find(ve=>ve.id===we.buildingId):void 0)?.name,we?.name].filter(Boolean).join(" ")||ee,ae=Ys(ee,a.scope,R.status==="fulfilled"?R.value:[],je.status==="fulfilled"?je.value:[],Ve.status==="fulfilled"?Ve.value:[]);if(a.scope.allowedZoneIds?.length&&R.status==="rejected"){const ve=ga(R.reason);ve.status==="forbidden"?(Ne++,z++):(Te++,U++),xe.push(`${F} 无法核实功能区的设备范围：${ve.detail}`);continue}if(je.status==="fulfilled")Ge+=1,Xe.push(...ae.alarms);else{const ve=ga(je.reason);ve.status==="forbidden"?Ne+=1:Te+=1,xe.push(`${F} 告警：${ve.status==="forbidden"?"无权查看（403）":ve.detail}`)}if(Ve.status==="fulfilled")Ee+=1,ne.push(...ae.orders);else{const ve=ga(Ve.reason);ve.status==="forbidden"?z+=1:U+=1,xe.push(`${F} 工单：${ve.status==="forbidden"?"无权查看（403）":ve.detail}`)}if(R.status==="fulfilled")Re.push(...Ia(R.value,ee,a.scope));else{const ve=ga(R.reason);xe.push(`${F} 设备资料：${ve.status==="forbidden"?"无权查看（403）":ve.detail}`)}}}if(K!==C)return;I=Xe,S=ne,h=Re,X=xe,q=Ne+Te===0?"loaded":Ge>0?"partial":Te===0?"forbidden":"error",Z=z+U===0?"loaded":Ee>0?"partial":U===0?"forbidden":"error";const D=new Set(I.filter(P=>P.status==="active"&&!ze.has(P.id)).map(P=>P.id));for(const P of Array.from(oe))D.has(P)||oe.delete(P);S.forEach(P=>J(P)),Y()}function Ie(K){if(!K)return{name:"楼层通用",zone:"当前范围",dev:null};const re=h.find(Re=>Re.id===K)??null;if(!re)return{name:K,zone:"当前范围",dev:null};const Xe=re.logicalZoneId?p.zones.find(Re=>Re.id===re.logicalZoneId)?.name??Vr[re.logicalZoneId]:void 0,ne=p.floors.find(Re=>Re.id===re.floorId)?.name??"当前楼层";return{name:re.name,zone:Xe??ne,dev:re}}async function se(K){const re=Ie(K.deviceId).dev;if(!re){_.set(K.id,{verdict:"fail",summary:`无法执行单机自检：未获取到设备（${K.deviceId}）资料或资料加载失败，未向现场下发任何指令。`,steps:["1. 前置检查（Pre-check）：设备资料缺失，已中止诊断","2. 下发序列（Sequence）：未发起诊断请求"]}),ie=K.id,Y();return}if(re.connectivity==="offline"){_.set(K.id,{verdict:"fail",summary:`前置检查未通过（FAIL）：「${re.name}」当前通信离线，未向现场 BMS 下发任何覆盖指令。`,steps:["1. 前置检查（Pre-check）：设备离线，已安全中止","2. 下发序列（Sequence）：已跳过（保护现场工况）","3. 诊断建议：优先核查上游网关链路与现场供电状态"]}),ie=K.id,Y();return}if(!t.runDeploymentDiagnostic||!a.scope.canEditDeployment){_.set(K.id,{verdict:"warning",summary:"当前环境或账号权限未开放实时单机诊断接口，未下发试探指令。",steps:["1. 前置检查（Pre-check）：设备在线（资料已核对）","2. 下发序列（Sequence）：未调用真实诊断接口，不生成通过结论"]}),ie=K.id,Y();return}try{if(W.has(K.id))return;W.add(K.id);const Xe=He.get(K.id),ne=Xe??{requestId:`ftt-alm-${K.id}-${Date.now().toString(36)}`,kind:"device_test",projectId:re.projectId,floorId:re.floorId,objectId:re.id,deviceIds:[re.id]},Re=Xe&&t.getDeploymentDiagnostic?await t.getDeploymentDiagnostic(Xe.requestId,Xe):await t.runDeploymentDiagnostic(ne);if(xl(ne,Re,t.mode).waiting){He.set(K.id,ne),_.set(K.id,{verdict:"warning",summary:"诊断已受理，等待设备回读。",steps:["请求编号："+ne.requestId]}),I.some(Te=>Te.id===K.id)&&Y();return}He.delete(K.id);const Ge=Re.results.find(Te=>Te.targetId===re.id),Ne=Ge?.status==="confirmed";_.set(K.id,{verdict:Ne?"pass":"fail",summary:Ne?`自检通过（PASS）：「${re.name}」已收到网关诊断确认回执（${Re.requestId}）。`:`自检未通过（FAIL）：「${re.name}」诊断状态 ${Ge?.status??"failed"}（${Ge?.message??"未收到确认回执"}）。`,steps:[`1. 诊断请求编号：${Re.requestId}（模式：${Re.mode}）`,`2. 设备回执状态：${Ge?.status??"failed"}${Ge?.message?` ｜ ${Ge.message}`:""}`]})}catch(Xe){_.set(K.id,{verdict:"fail",summary:`单机自检请求失败：${Xe instanceof Error?Xe.message:String(Xe)}`,steps:["1. 诊断接口返回异常，未确认通过。"]})}finally{W.delete(K.id)}I.some(Xe=>Xe.id===K.id)&&(ie=K.id,Y())}function Y(){if(g&&w.deferWhileComposing(Y))return;const K=I.filter(z=>z.status==="active"&&!ze.has(z.id)),re=S.filter(z=>!J(z).cancelled&&(z.status==="open"||z.status==="assigned"||z.status==="in_progress")),Xe=new Set(I.filter(z=>z.status==="acknowledged").map(z=>z.id)).size,ne=I.filter(z=>ze.has(z.id)).length,Re=ue.trim().toLowerCase(),xe=I.filter(z=>{const U=ze.has(z.id);if($==="snoozed"){if(!U)return!1}else if($==="active"){if(z.status!=="active"||U)return!1}else if($==="acknowledged"){if(z.status!=="acknowledged")return!1}else if(U)return!1;if(Q!=="all"&&z.severity!==Q)return!1;if(!Re)return!0;const D=Ie(z.deviceId);return`${z.title} ${z.message} ${D.name} ${D.zone} ${z.deviceId}`.toLowerCase().includes(Re)}),Ge=new Map;for(const z of xe){const U=Ie(z.deviceId),D=U.dev?.hardwareBinding?.gatewayId,P=D?h.find(Ve=>Ve.id===D&&Ve.floorId===z.floorId):void 0,x=pe?D?`gw:${z.projectId}:${z.floorId}:${D}`:`dev:${z.projectId}:${z.floorId}:${z.deviceId}`:z.id,ee=D?`根因网关：${P?.name??D}`:`根因设备：${U.name}`,je=Ge.get(x)??{rootLabel:ee,items:[]};je.items.push(z),Ge.set(x,je)}const Ne=Array.from(Ge.values());de==="impact"&&Ne.sort((z,U)=>Ms(U.items[0]).costYuan-Ms(z.items[0]).costYuan);const Te=S.filter(z=>{const U=J(z);if(G==="cancelled"){if(!U.cancelled)return!1}else if(U.cancelled||G==="open"&&(z.status==="resolved"||z.status==="closed")||G==="resolved"&&z.status!=="resolved"||G==="closed"&&z.status!=="closed")return!1;if(!Re)return!0;const D=Ie(z.deviceId);return`${z.title} ${z.description} ${z.id} ${U.cmmsNo} ${D.name}`.toLowerCase().includes(Re)});qa(e,"alarms",{scrollContext:[d,f],body:`
          <div class="pacom-workspace-tools">
            ${w.render({placement:"content",tree:p,session:a,scope:f,alarmFloorIds:K.map(z=>z.floorId),isOpen:g})}
            <div class="pacom-workspace-actions">
              ${d==="alarms"?`
                  <label style="display:inline-flex; align-items:center; gap:8px; font-size:13px; color:var(--pacom-text-body); cursor:pointer;">
                    <span>根因归并</span>
                    <button type="button" class="pacom-switch" role="switch" aria-checked="${pe}" data-toggle-group="1" aria-label="按拓扑根因归并">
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
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${d==="alarms"}" data-main-tab="alarms">实时告警${q==="loaded"?`（${I.length-ne}）`:q==="partial"?`（${I.length-ne}·不完整）`:"（读取异常）"}</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${d==="workorders"}" data-main-tab="workorders">运维工单${Z==="loaded"?`（${S.length}）`:Z==="partial"?`（${S.length}·不完整）`:"（读取异常）"}</button>
          </nav>

        <div class="pacom-content-page">
          <div class="pacom-kpi-strip" role="region" aria-label="告警闭环状态筛选">
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="active"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${d==="alarms"&&$==="active"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">待处理告警</span>
              <div class="pacom-kpi-value">${q==="forbidden"?"无权查看":q==="error"?"加载失败":`${K.length}<span class="pacom-kpi-unit">条${q==="partial"?"（统计不完整）":""}</span>`}</div>
              <span class="pacom-kpi-delta">点击筛选待处理告警</span>
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="workorders"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${d==="workorders"&&G==="open"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">处理中工单</span>
              <div class="pacom-kpi-value">${Z==="forbidden"?"无权查看":Z==="error"?"加载失败":`${re.length}<span class="pacom-kpi-unit">单${Z==="partial"?"（统计不完整）":""}</span>`}</div>
              ${t.mode==="demo"?'<span class="pacom-kpi-delta">演示工单同步</span>':""}
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="acknowledged"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${d==="alarms"&&$==="acknowledged"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">已确认告警</span>
              <div class="pacom-kpi-value">${q==="loaded"||q==="partial"?`${Xe}<span class="pacom-kpi-unit">项</span>`:"--"}</div>
            </button>
            <div class="pacom-kpi-cell">
              <span class="pacom-kpi-label">关单复发待查</span>
              <div class="pacom-kpi-value">—</div>
              <span class="pacom-kpi-delta">暂无复发记录数据</span>
            </div>
          </div>

          ${be?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${n(be)}</span></div>`:""}
          ${X.length>0?`<div class="pacom-alert-banner" data-role="alarm-load-banner">${q==="partial"||Z==="partial"?"部分楼层数据读取失败，统计不完整：":"数据读取受限或失败："}${n(X.slice(0,3).join("；"))}${X.length>3?` 等 ${X.length} 项`:""}</div>`:""}
          ${Pe?`<div class="pacom-alert-banner">${n(Pe)}</div>`:""}

          ${d==="alarms"?`
              <section class="pacom-table-card">
                <div class="pacom-table-toolbar">
                  <div class="pacom-table-toolbar-group" style="flex:1; min-width:min(240px,100%);">
                    <input class="pacom-input" name="alarmSearch" style="max-width:240px;" data-alarm-search placeholder="搜索告警、设备或功能区…" value="${n(ue)}" aria-label="搜索告警" />
                    <select class="pacom-select" name="severityFilter" data-severity-filter aria-label="按告警级别筛选">
                      <option value="all" ${Q==="all"?"selected":""}>全部级别</option>
                      <option value="critical" ${Q==="critical"?"selected":""}>严重</option>
                      <option value="major" ${Q==="major"?"selected":""}>重要</option>
                      <option value="minor" ${Q==="minor"?"selected":""}>一般</option>
                    </select>
                    <select class="pacom-select" name="alarmSort" data-alarm-sort aria-label="告警排序方式">
                      ${t.mode==="demo"?`<option value="impact" ${de==="impact"?"selected":""}>按影响优先</option>`:""}
                      <option value="time" ${de==="time"?"selected":""}>按触发时间</option>
                    </select>
                    <div class="pacom-tabs" role="group" aria-label="按状态筛选">
                      <button class="pacom-tab" aria-pressed="${$==="all"}" data-status-pill="all">全部</button>
                      <button class="pacom-tab" aria-pressed="${$==="active"}" data-status-pill="active">待处理</button>
                      <button class="pacom-tab" aria-pressed="${$==="acknowledged"}" data-status-pill="acknowledged">已确认</button>
                      ${t.mode==="demo"?`<button class="pacom-tab" aria-pressed="${$==="snoozed"}" data-status-pill="snoozed">已忽略（${ne}）</button>`:""}
                    </div>
                  </div>
                  <div class="pacom-table-toolbar-group">
                    ${oe.size>0&&a.scope.canManageAlarms?`<button type="button" class="pacom-btn pacom-btn--primary" data-batch-ack="1">批量确认（${oe.size}）</button>`:""}
                    <span class="pacom-row-sub">${q==="forbidden"?"无权查看":q==="error"?"加载失败":`共 ${Ne.length} 项${q==="partial"?"（部分楼层缺失）":""}`}</span>
                  </div>
                </div>
                ${q==="forbidden"?'<div class="pacom-empty-state"><strong>无权查看告警列表（403）</strong><span>当前账号无权读取所选范围的告警记录，请联系管理员确认权限。</span></div>':q==="error"?'<div class="pacom-empty-state"><strong>告警列表加载失败</strong><span>接口返回异常，请稍后重试或检查网络与后端服务。</span></div>':Je(f).length===0?'<div class="pacom-empty-state"><strong>当前范围暂无楼层与告警数据</strong><span>该项目尚未建立楼宇或楼层，或暂未分配楼层权限。</span></div>':Ne.length===0?'<div class="pacom-empty-state"><strong>当前条件下无告警</strong><span>楼层运行平稳，可切换筛选条件查看全部记录。</span></div>':`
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
                          ${Ne.map(z=>{const U=z.items[0],D=Ur[U.severity]??{label:U.severity,cls:"pacom-badge--neutral"},P=Ie(U.deviceId),x=t.mode==="demo"?Wr(U):null,ee=(Date.now()-Date.parse(U.triggeredAt))/6e4,je=Ms(U),Ve=ie===U.id,R=ze.get(U.id),we=!!R,m=oe.has(U.id),F=_.get(U.id);return`
                                <tr>
                                  <td>
                                    <input type="checkbox" name="alarmCheck-${n(U.id)}" data-check-alarm="${n(U.id)}" ${m?"checked":""} ${!i||U.status!=="active"||we?"disabled":""} aria-label="选择 ${n(U.title)}" />
                                  </td>
                                  <td><span class="pacom-badge ${D.cls}">${n(D.label)}</span></td>
                                  <td>
                                    <div style="font-weight:500; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                      <span>${n(U.title)}</span>
                                      ${pe?`<span class="pacom-badge pacom-badge--accent">${n(z.rootLabel)}${z.items.length>1?` ｜ 影响 ${z.items.length} 项`:""}</span>`:""}
                                      ${F?`<span class="pacom-badge ${F.verdict==="pass"?"pacom-badge--online":"pacom-badge--critical"}">自检 ${n(F.verdict.toUpperCase())}</span>`:""}
                                    </div>
                                    <div class="pacom-row-sub">${n(U.message)}</div>
                                  </td>
                                  <td>
                                    <div style="font-weight:500;">${n(P.name)}</div>
                                    <div class="pacom-row-sub">${n(P.zone)}</div>
                                  </td>
                                  <td>
                                    ${t.mode==="demo"?`<div style="font-weight:500; color:var(--pacom-status-warning);">${n(je.costLabel)}</div><div class="pacom-row-sub">${n(je.comfortLabel)}</div>`:n(U.triggeredAt)}
                                  </td>
                                  <td>
                                    <div style="font-weight:500;">${x?n(x.duration):U.status!=="resolved"&&Number.isFinite(ee)&&ee>=0?`${Math.floor(ee)} 分钟`:"暂无数据"}</div>
                                    ${x?`<div class="pacom-row-sub" style="color:${x.worsening?"var(--pacom-status-warning)":"var(--pacom-status-online)"};">${n(x.trend)}</div>`:""}
                                  </td>
                                  <td>
                                    <span class="pacom-badge ${we?"pacom-badge--neutral":U.status==="active"?"pacom-badge--warning":"pacom-badge--online"}">
                                      ${we?`忽略 ${n(R?.duration)}`:U.status==="active"?"待处理":U.status==="resolved"?"已恢复":"已确认"}
                                    </span>
                                  </td>
                                  <td>
                                    <div style="display:flex; justify-content:flex-end; gap:6px; align-items:center;">
                                      ${we?`<button class="pacom-btn" data-unsnooze="${n(U.id)}" ${i?"":"disabled"}>恢复监控</button>`:`
                                            ${U.status==="active"?`<button class="pacom-btn" data-mark-actioned="${n(U.id)}" ${i?"":"disabled"}>标记已处置</button>`:""}
                                            ${U.workOrderId?'<span class="pacom-badge pacom-badge--accent">已转单</span>':`<button class="pacom-btn pacom-btn--primary" data-to-wo="${n(U.id)}" ${i?"":"disabled"}>转工单</button>`}
                                          `}
                                      <button class="pacom-btn pacom-btn--ghost" data-expand-alarm="${n(U.id)}">${Ve?"收起":"诊断"}</button>
                                    </div>
                                  </td>
                                </tr>
                                ${Ve?`
                                    <tr class="pacom-table-detail-row">
                                      <td colspan="8">
                                        <div class="pacom-wo-workbench" style="gap:14px;">
                                          <div style="display:flex; flex-direction:column; gap:10px;">
                                            <div style="font-size:13px; color:var(--pacom-text-body);">
                                              <strong style="font-weight:500; color:var(--pacom-text-primary);">诊断建议：</strong>${n(Hr(U))}
                                            </div>
                                            ${R?`<div class="pacom-info-banner">忽略周期：${n(R.duration)} ｜ 原因备注：${n(R.reason)}</div>`:""}
                                            ${F?`
                                                <div class="pacom-banner ${F.verdict==="pass"?"pacom-banner--ok":F.verdict==="fail"?"pacom-banner--critical":""}" style="flex-direction:column; align-items:flex-start; gap:6px;">
                                                  <span class="pacom-banner-title">${n(F.summary)}</span>
                                                  <div style="display:flex; flex-direction:column; gap:2px; font-size:12px; color:var(--pacom-text-body);">
                                                    ${F.steps.map(ae=>`<span>${n(ae)}</span>`).join("")}
                                                  </div>
                                                </div>`:""}
                                            <div class="pacom-row-sub">告警编号 <code>${n(U.id)}</code> ｜ 设备编号 <code>${n(U.deviceId)}</code> ｜ 关联工单 ${n(U.workOrderId??"无")}</div>
                                          </div>
                                          <div style="display:flex; flex-direction:column; gap:8px; padding:12px 14px; border-radius:12px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-xs);">
                                            <strong role="heading" aria-level="3" style="font-size:12px; color:var(--pacom-text-secondary);">快速验真与处置</strong>
                                            <div style="display:flex; gap:6px; flex-wrap:wrap;">
                                              <button class="pacom-btn pacom-btn--primary" data-run-ftt="${n(U.id)}">${He.has(U.id)?"刷新诊断回执":"单机自检（FTT）"}</button>
                                              ${t.mode==="demo"&&!we&&U.status==="active"?`<button class="pacom-btn" data-open-snooze="${n(U.id)}" ${i?"":"disabled"}>限时忽略</button>`:""}
                                              <button class="pacom-btn" data-go-ts="${n(U.deviceId)}">时序对比 →</button>
                                              <button class="pacom-btn" data-locate-home="${n(U.deviceId)}" data-device-floor="${n(U.floorId)}">定位设备 →</button>
                                            </div>
                                            ${t.mode==="demo"&&ge===U.id?`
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
              ${(()=>{const z=T?S.find(U=>U.id===T)??null:null;if(z){const U=Ie(z.deviceId),D=J(z),P=!!(!i||D.cancelled||z.status==="closed");return`
                  <section class="pacom-section" data-role="wo-workbench">
                    <div class="pacom-section-head">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <button type="button" class="pacom-btn" data-expand-wo="${n(z.id)}">← 返回运维工单列表</button>
                        <h2 class="pacom-section-title">${n(z.title)}</h2>
                        <span class="pacom-badge pacom-badge--accent">${n(t.mode==="demo"?D.cmmsNo:z.id)}</span>
                        ${D.cancelled?'<span class="pacom-badge pacom-badge--neutral">已取消</span>':""}
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <select class="pacom-select" name="woStatus-${n(z.id)}" data-wo-status="${n(z.id)}" aria-label="更新工单状态" ${P?"disabled":""}>
                          ${["open","assigned","in_progress","resolved","closed"].map(x=>`<option value="${x}" ${z.status===x?"selected":""}>${bn[x]}</option>`).join("")}
                          ${t.mode==="demo"?`<option value="cancelled" ${D.cancelled?"selected":""}>已取消</option>`:""}
                        </select>
                      </div>
                    </div>
                    ${le===z.id?`
                        <form data-close-wo-form="${n(z.id)}" class="pacom-card" style="gap:10px;">
                          <strong role="heading" aria-level="3" style="font-size:13px;">流转至「${bn[me]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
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
                    ${t.mode==="live"?`<div class="pacom-card"><p>${n(z.description)}</p><div class="pacom-kv-grid">
                      <span>关联设备</span><span>${n(U.name)}</span><span>负责人</span><span>${n(z.assigneeId||"待分派")}</span>
                      <span>创建时间</span><span>${n(z.createdAt)}</span><span>更新时间</span><span>${n(z.updatedAt)}</span></div>
                      ${z.deviceId?`<button class="pacom-btn" data-locate-home="${n(z.deviceId)}" data-device-floor="${n(z.floorId)}">定位设备</button>`:""}</div>`:`<div class="pacom-wo-workbench">
                      <div style="display:flex; flex-direction:column; gap:14px;">
                        <div class="pacom-card" style="gap:10px;">
                          <strong role="heading" aria-level="3" style="font-size:14px;">工单描述与现场检查任务清单</strong>
                          <div class="pacom-row-sub">${n(z.description)}</div>
                          <div style="display:flex; flex-direction:column; gap:6px;">
                            ${D.tasks.map(x=>`
                                <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; font-size:13px; padding:8px 12px; border-radius:10px; background:var(--pacom-surface-primary);">
                                  <span style="display:inline-flex; align-items:center; gap:8px;">
                                    <input type="checkbox" name="woTask-${n(x.id)}" data-wo-task="${n(z.id)}" data-task-id="${n(x.id)}" ${x.done?"checked":""} ${P?"disabled":""} />
                                    <span>${n(x.label)}</span>
                                  </span>
                                  ${x.unit?`<span class="pacom-row-sub">实测：${n(x.reading??"--")} ${n(x.unit)}</span>`:""}
                                </label>`).join("")}
                          </div>
                        </div>
                        <div class="pacom-card" style="gap:8px;">
                          <strong role="heading" aria-level="3" style="font-size:14px;">全生命周期操作历史</strong>
                          <div style="display:flex; flex-direction:column; gap:6px; font-size:13px; color:var(--pacom-text-body);">
                            ${D.history.map(x=>`<span>• <span class="pacom-row-sub">${n(x.at)}</span> — ${n(x.text)}</span>`).join("")}
                          </div>
                        </div>
                      </div>
                      <div class="pacom-card" style="gap:10px;">
                        <strong role="heading" aria-level="3" style="font-size:14px;">工单摘要与费用核算</strong>
                        <div class="pacom-kv-grid">
                          <span class="pacom-kv-label">内部编号</span><span><code>${n(z.id)}</code></span>
                          <span class="pacom-kv-label">CMMS 同步</span><span><code>${n(D.cmmsNo)}</code> ｜ 已同步</span>
                          <span class="pacom-kv-label">关联设备</span><span>${n(U.name)}（${n(U.zone)}）</span>
                          <span class="pacom-kv-label">处理工作组</span><span>${n(D.assigneeGroup)}</span>
                          <span class="pacom-kv-label">费用核算</span><span>预估 ${n(D.estCost)} / 实际 ${n(D.actualCost)}</span>
                          <span class="pacom-kv-label">故障根因</span><span>${n(D.cause??"待完单填写")}</span>
                          <span class="pacom-kv-label">处置方案</span><span>${n(D.solution??"待完单填写")}</span>
                        </div>
                        <div style="display:flex; gap:8px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle);">
                          <button class="pacom-btn" data-go-ts="${n(z.deviceId??"")}">查看时序 →</button>
                          <button class="pacom-btn" data-locate-home="${n(z.deviceId??"")}" data-device-floor="${n(z.floorId)}">定位设备 →</button>
                        </div>
                      </div>
                    </div>`}
                  </section>`}return`
                <section class="pacom-table-card">
                  <div class="pacom-table-toolbar">
                    <div class="pacom-table-toolbar-group" style="flex:1; min-width:min(220px,100%);">
                      <input class="pacom-input" name="woSearch" style="max-width:240px;" data-alarm-search placeholder="搜索工单标题、编号或设备…" value="${n(ue)}" aria-label="搜索工单" />
                      <div class="pacom-tabs" role="group" aria-label="工单状态筛选">
                        <button class="pacom-tab" aria-pressed="${G==="all"}" data-wo-pill="all">全部</button>
                        <button class="pacom-tab" aria-pressed="${G==="open"}" data-wo-pill="open">进行中</button>
                        <button class="pacom-tab" aria-pressed="${G==="resolved"}" data-wo-pill="resolved">已解决</button>
                        <button class="pacom-tab" aria-pressed="${G==="closed"}" data-wo-pill="closed">已关闭</button>
                        ${t.mode==="demo"?`<button class="pacom-tab" aria-pressed="${G==="cancelled"}" data-wo-pill="cancelled">已取消</button>`:""}
                      </div>
                    </div>
                    <span class="pacom-row-sub">共 ${Te.length} 条工单</span>
                  </div>
                  ${Te.length===0?'<div class="pacom-empty-state"><strong>暂无符合条件的运维工单</strong><span>可在「实时告警」中一键将告警转为运维工单。</span></div>':`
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
                            ${Te.map(U=>{const D=Ie(U.deviceId),P=J(U),x=!!(!i||P.cancelled||U.status==="closed");return`
                                  <tr>
                                    <td>
                                      <div style="font-weight:500; display:flex; align-items:center; gap:6px;">
                                        <span>${n(U.title)}</span>
                                        ${P.cancelled?'<span class="pacom-badge pacom-badge--neutral">已取消</span>':""}
                                      </div>
                                      <div class="pacom-row-sub">${n(U.description)} ｜ <code>${n(U.id)}</code></div>
                                    </td>
                                    <td>
                                      <div style="font-weight:500;">${n(D.name)}</div>
                                      <div class="pacom-row-sub">${n(D.zone)}</div>
                                    </td>
                                    <td>
                                      ${t.mode==="live"?n(U.assigneeId||"待分派"):`<div style="font-weight:500;"><code>${n(P.cmmsNo)}</code> <span class="pacom-badge pacom-badge--online">已同步</span></div>
                                      <div class="pacom-row-sub">${n(P.assigneeGroup)} ｜ 预估 ${n(P.estCost)}</div>`}
                                    </td>
                                    <td>
                                      <div style="display:flex; justify-content:flex-end; gap:6px; align-items:center;">
                                        <select class="pacom-select" name="woStatusList-${n(U.id)}" data-wo-status="${n(U.id)}" aria-label="更新工单状态" ${x?"disabled":""}>
                                          ${["open","assigned","in_progress","resolved","closed"].map(ee=>`<option value="${ee}" ${U.status===ee?"selected":""}>${bn[ee]}</option>`).join("")}
                                          ${t.mode==="demo"?`<option value="cancelled" ${P.cancelled?"selected":""}>已取消</option>`:""}
                                        </select>
                                        <button class="pacom-btn" data-expand-wo="${n(U.id)}">进入详情 →</button>
                                      </div>
                                    </td>
                                  </tr>
                                  ${le===U.id?`
                                      <tr class="pacom-table-detail-row">
                                        <td colspan="4">
                                          <form data-close-wo-form="${n(U.id)}" style="display:flex; flex-direction:column; gap:8px; padding:12px; border-radius:12px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-xs);">
                                            <strong role="heading" aria-level="3" style="font-size:13px;">流转至「${bn[me]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
                                            <div class="pacom-work-order-fields">
                                              <input class="pacom-input" name="cause" placeholder="故障根因（如：Modbus 端子松动）" value="${n(P.cause??"")}" required />
                                              <input class="pacom-input" name="solution" placeholder="处置方案（如：紧固端子并重启采集确认回读）" value="${n(P.solution??"")}" required />
                                              <input class="pacom-input" name="actualCost" placeholder="实际费用（如 ¥380）" value="${n(P.actualCost==="--"?"":P.actualCost)}" />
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
    `}),w.bind(e,{onToggle:()=>{g=!g,Y(),g&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{g=!1},onPick:z=>{f=z,g=!1,oe.clear(),ie=null,T=null,ge=null,le=null,be="",Pe="",fe()}}),e.querySelectorAll("[data-main-tab]").forEach(z=>{z.addEventListener("click",()=>{d=z.dataset.mainTab??"alarms",be="",Y()})}),e.querySelectorAll("[data-kpi-filter]").forEach(z=>{z.addEventListener("click",()=>{const U=z.dataset.kpiFilter;be="",U==="workorders"?(d="workorders",G=G==="open"?"all":"open"):(U==="active"||U==="acknowledged")&&(d="alarms",$=$===U?"all":U),Y()})}),e.querySelectorAll("[data-status-pill]").forEach(z=>{z.addEventListener("click",()=>{$=z.dataset.statusPill??"all",Y()})}),e.querySelectorAll("[data-wo-pill]").forEach(z=>{z.addEventListener("click",()=>{G=z.dataset.woPill??"all",Y()})}),e.querySelector("[data-refresh-alarms]")?.addEventListener("click",()=>{be="",fe()}),e.querySelector("[data-toggle-group]")?.addEventListener("click",()=>{pe=!pe,Y()}),e.querySelector("[data-severity-filter]")?.addEventListener("change",z=>{Q=z.currentTarget.value,Y()}),e.querySelector("[data-alarm-sort]")?.addEventListener("change",z=>{de=z.currentTarget.value??"impact",Y()});const Ee=e.querySelector("[data-alarm-search]");Pa(Ee,z=>{const U=z.currentTarget,D=U.selectionStart??U.value.length;ue=U.value,Y();const P=e.querySelector("[data-alarm-search]");P&&(P.focus(),P.setSelectionRange(D,D))}),e.querySelectorAll("[data-check-alarm]").forEach(z=>{z.addEventListener("change",()=>{if(!i)return;const U=z.dataset.checkAlarm;U&&(z.checked?oe.add(U):oe.delete(U),Y())})}),e.querySelector("[data-batch-ack]")?.addEventListener("click",async()=>{if(!i)return;Pe="";const z=new Set(I.filter(D=>D.status==="active"&&!ze.has(D.id)).map(D=>D.id)),U=Array.from(oe).filter(D=>z.has(D));if(U.length===0){oe.clear(),Y();return}try{for(const D of U)await t.acknowledgeAlarm(D,"告警中心批量确认");oe.clear(),be=`已批量确认 ${U.length} 条告警。`,await fe()}catch(D){Pe=D instanceof Error?D.message:String(D),Y()}}),e.querySelectorAll("[data-expand-alarm]").forEach(z=>{z.addEventListener("click",()=>{const U=z.dataset.expandAlarm??null;ie=ie===U?null:U,ge=null,Y(),U&&e.querySelector(`[data-expand-alarm="${CSS.escape(U)}"]`)?.focus({preventScroll:!0})})}),e.querySelectorAll("[data-expand-wo]").forEach(z=>{z.addEventListener("click",()=>{const U=z.dataset.expandWo??null;T=T===U?null:U,Y(),U&&e.querySelector(`[data-expand-wo="${CSS.escape(U)}"]`)?.focus({preventScroll:!0})})}),e.querySelectorAll("[data-run-ftt]").forEach(z=>{z.addEventListener("click",()=>{const U=I.find(D=>D.id===z.dataset.runFtt);U&&se(U)})}),e.querySelectorAll("[data-open-snooze]").forEach(z=>{z.addEventListener("click",()=>{i&&(ge=z.dataset.openSnooze??null,Y())})}),e.querySelector("[data-cancel-snooze]")?.addEventListener("click",()=>{ge=null,Y()}),e.querySelectorAll("[data-snooze-form]").forEach(z=>{z.addEventListener("submit",U=>{if(U.preventDefault(),!i)return;const D=z.dataset.snoozeForm;if(!D)return;const P=new FormData(z),x=String(P.get("duration")??"24h"),ee=String(P.get("reason")??"").trim()||"现场核查中";ze.set(D,{duration:x,reason:ee}),oe.delete(D),ge=null,be=`已限时忽略该告警（${x} ｜ ${ee}），可在「已忽略」页签中随时恢复。`,Y()})}),e.querySelectorAll("[data-unsnooze]").forEach(z=>{z.addEventListener("click",()=>{if(!i)return;const U=z.dataset.unsnooze;U&&(ze.delete(U),be="已恢复该告警的实时监控。",Y())})}),e.querySelectorAll("[data-go-ts]").forEach(z=>{z.addEventListener("click",()=>{const U=z.dataset.goTs??"";window.location.hash=`#analysis?tab=timeseries&device=${encodeURIComponent(U)}`})}),e.querySelectorAll("[data-locate-home]").forEach(z=>{z.addEventListener("click",()=>{const U=z.dataset.locateHome??"",D=z.dataset.deviceFloor;window.location.hash=U&&D?`#home?${new URLSearchParams({floor:D,device:U})}`:"#home"})}),e.querySelectorAll("[data-mark-actioned]").forEach(z=>{z.addEventListener("click",async()=>{if(!i)return;Pe="";const U=z.dataset.markActioned;try{await t.acknowledgeAlarm(U,"现场自处理完成（Mark Actioned）"),oe.delete(U),be="已确认该告警并记录现场处理说明。",await fe()}catch(D){Pe=D instanceof Error?D.message:String(D),Y()}})}),e.querySelectorAll("[data-to-wo]").forEach(z=>{z.addEventListener("click",async()=>{if(!i)return;Pe="";const U=I.find(D=>D.id===z.dataset.toWo);if(U)try{await t.createWorkOrder({floorId:U.floorId,deviceId:U.deviceId,alarmId:U.id,title:`处置告警：${U.title}`,description:U.message}),be=`已将「${U.title}」转为运维工单。`,await fe()}catch(D){Pe=D instanceof Error?D.message:String(D),Y()}})}),e.querySelectorAll("[data-wo-status]").forEach(z=>{z.addEventListener("change",async()=>{if(!i)return;const U=z.dataset.woStatus,D=z.value;if(Pe="",D==="cancelled"){if(t.mode!=="demo")return;const P=S.find(x=>x.id===U);if(P){const x=J(P);x.cancelled=!0,x.history.unshift({at:"刚刚",text:"将工单标记为「已取消」（不计入已关闭闭环率）"}),be="工单已移入「已取消」分类并锁定编辑。",Y()}return}if(t.mode==="demo"&&(D==="resolved"||D==="closed")){le=U,me=D,Y();return}try{z.disabled=!0;const P=await t.updateWorkOrderStatus(U,D);if(P?.id!==U||P.status!==D)throw new Error("尚未收到该工单的状态确认。");const x=S.find(ee=>ee.id===U);x&&J(x).history.unshift({at:"刚刚",text:`状态变更为「${bn[D]}」`}),be="工单状态已更新。",await fe()}catch(P){Pe=P instanceof Error?P.message:String(P),await fe()}})}),e.querySelector("[data-cancel-close-wo]")?.addEventListener("click",()=>{le=null,Y()}),e.querySelectorAll("[data-close-wo-form]").forEach(z=>{z.addEventListener("submit",async U=>{if(U.preventDefault(),!i||t.mode!=="demo")return;const D=z.dataset.closeWoForm,P=new FormData(z),x=String(P.get("cause")??"").trim(),ee=String(P.get("solution")??"").trim(),je=String(P.get("actualCost")??"").trim();try{await t.updateWorkOrderStatus(D,me);const Ve=S.find(R=>R.id===D);if(Ve){const R=J(Ve);R.cause=x,R.solution=ee,je&&(R.actualCost=je),R.history.unshift({at:"刚刚",text:`流转至「${bn[me]}」｜ 根因：${x}`})}le=null,T=D,be=`工单已更新为「${bn[me]}」，根因与方案已沉淀归档。`,await fe()}catch(Ve){Pe=Ve instanceof Error?Ve.message:String(Ve),Y()}})}),e.querySelectorAll("[data-wo-task]").forEach(z=>{z.addEventListener("change",()=>{if(!i)return;const U=S.find(x=>x.id===z.dataset.woTask);if(!U)return;const P=J(U).tasks.find(x=>x.id===z.dataset.taskId);P&&(P.done=z.checked),Y()})})}await fe()}function va(e){if(typeof e=="number"&&Number.isFinite(e))return String(e);const t=String(e??"");return'"'+(/^\s*[=+@-]|^[\t\r\n]/.test(t)?"'"+t:t).replaceAll('"','""')+'"'}const Gr=Ce("chevron-down",12),Oo=[{id:"energy",label:"能源",desc:"分项能耗、峰谷负荷与节能基线对比"},{id:"environment",label:"环境",desc:"ASHRAE 舒适带、室内温湿度与 CO₂ 空气质量"},{id:"occupancy",label:"占用",desc:"工位与会议室空间利用率分析"},{id:"health",label:"设备健康",desc:"在线率、通信延迟与数采断流分布"},{id:"carbon",label:"碳排放",desc:"等效碳排强度与节能减碳基线"}],Kr={energy:{title:"分项能耗构成与节能估算",summary:"已实现月度节省约 ¥ 1,420（潜在可再挖潜 ¥ 680），主要来自非占用时段暖通降载。",items:[{name:"暖通空调系统",pct:54.2,detail:"1,206 kWh",color:"var(--pacom-chart-series-1)"},{name:"智能照明回路",pct:28.6,detail:"637 kWh",color:"var(--pacom-chart-series-2)"},{name:"实验仪器与插座",pct:12.4,detail:"276 kWh",color:"var(--pacom-chart-series-3)"},{name:"网关与公共设施",pct:4.8,detail:"107 kWh",color:"var(--pacom-chart-series-4)"}]},environment:{title:"ASHRAE 舒适带与室内空气质量",summary:"全天温湿度综合达标率 96.2%，室内空间 CO₂ 全程低于 650 ppm。",items:[{name:"温度舒适区间（22–25°C）",pct:96.2,detail:"均温 23.4°C",color:"var(--pacom-chart-series-3)"},{name:"相对湿度达标（40–60%）",pct:94.5,detail:"均湿 51%",color:"var(--pacom-chart-series-1)"},{name:"室内 CO₂ 优良（<600 ppm）",pct:98.1,detail:"峰值 540 ppm",color:"var(--pacom-chart-series-2)"}]},occupancy:{title:"空间类型利用率分布",summary:"工作日 09:30–17:30 为使用高峰，午间与晚间具备进一步节能空间。",items:[{name:"东侧实验区",pct:74,detail:"高频使用",color:"var(--pacom-chart-series-1)"},{name:"702 会议室",pct:62,detail:"日均 4.8 小时",color:"var(--pacom-chart-series-2)"},{name:"西侧办公区",pct:52,detail:"弹性工位",color:"var(--pacom-chart-series-3)"}]},health:{title:"子系统在线与通信健康度",summary:"边缘网关与照明/传感链路运行稳定，1 台 VAV 离线待复核。",items:[{name:"照明与调光回路",pct:100,detail:"全部在线",color:"var(--pacom-status-online)"},{name:"环境传感网络",pct:100,detail:"延迟 18 ms",color:"var(--pacom-chart-series-1)"},{name:"暖通末端控制",pct:50,detail:"1 台离线",color:"var(--pacom-status-warning)"}]},carbon:{title:"碳排放来源拆解",summary:"按华南电网排放因子折算，本周期较基线减少碳排约 86 kgCO₂e。",items:[{name:"暖通制冷碳排",pct:54.2,detail:"634 kgCO₂e",color:"var(--pacom-chart-series-1)"},{name:"照明用电碳排",pct:28.6,detail:"335 kgCO₂e",color:"var(--pacom-chart-series-2)"},{name:"设备与基础负荷",pct:17.2,detail:"201 kgCO₂e",color:"var(--pacom-chart-series-4)"}]}},Yr=[{name:"14:00–16:00 峰值时段（主空调主机 + FCU）",pct:88,detail:"峰值 42.6 kW",color:"var(--pacom-status-warning)"},{name:"10:00–12:00 上午高峰（实验区全负荷）",pct:76,detail:"36.8 kW",color:"var(--pacom-chart-series-1)"},{name:"19:00–21:00 晚间值守（基础照明与通风）",pct:29,detail:"14.2 kW",color:"var(--pacom-chart-series-3)"}],Aa=[1,3,4,2,5,6].map(e=>`var(--pacom-chart-series-${e})`);function Il(e){return e<Aa.length?"none":`${4+Math.floor(e/Aa.length)*2} 3`}function Ps(e){return`<svg aria-hidden="true" width="20" height="8" viewBox="0 0 20 8" style="flex:none"><line x1="1" x2="19" y1="4" y2="4" stroke="${Aa[e%Aa.length]}" stroke-width="2" stroke-linecap="round" stroke-dasharray="${Il(e)}"/></svg>`}function Os(e){let t=0;for(const a of e)t=Math.imul(t,31)+a.charCodeAt(0)>>>0;return t%Aa.length}function Xr(e,t){const a=new Set(e),o=new Map([...t].filter(([l])=>a.has(l))),s=new Set(o.values());for(const l of[...a].sort()){if(o.has(l))continue;const i=Os(l);let p=0,b=i;for(;s.has(b);)p++,b=Math.floor(p/Aa.length)*Aa.length+(i+p)%Aa.length;o.set(l,b),s.add(b)}return o}function Jr(e,t){const a=Number(String(e).replaceAll(",","")),o=t??"";return Number.isFinite(a)?o==="kWh"&&Math.abs(a)>=1e4?{value:(a/1e3).toFixed(1),unit:"MWh",title:`精确值：${a.toLocaleString("en-US")} kWh`}:{value:Number.isInteger(a)?a.toLocaleString("en-US"):a.toLocaleString("en-US",{maximumFractionDigits:1}),unit:o,title:`${a.toLocaleString("en-US")} ${o}`.trim()}:{value:e,unit:o,title:`${e} ${o}`.trim()}}function Qr(e,t){const a=Math.max(...e.series.map(w=>Math.max(w.value,w.baseline??0)),1),o=46,s=34,l=36,i=Math.max(e.series.length*(o+s)+l*2,620),p=228,b=184,f=132,c=[0,.25,.5,.75,1].map(w=>{const g=Math.round(b-w*f);return`<line x1="${l-8}" y1="${g}" x2="${i-18}" y2="${g}" stroke="color-mix(in oklch, var(--pacom-stroke-light) 55%, transparent)" stroke-dasharray="${w===0?"0":"3 3"}" />`}).join(""),v=e.series.map((w,g)=>{const I=l+g*(o+s),S=Math.max(0,Math.round(w.value/a*f)),h=b-S,d=typeof w.baseline=="number"&&w.value>w.baseline*1.08,$=d?`<rect x="${I-8}" y="34" width="${o+16}" height="${b-34}" rx="8" fill="color-mix(in oklch, var(--pacom-status-critical) 9%, transparent)" />`:"",G=typeof w.baseline=="number"?`<line x1="${I-5}" y1="${Math.round(b-w.baseline/a*f)}" x2="${I+o+5}" y2="${Math.round(b-w.baseline/a*f)}" stroke="var(--pacom-chart-series-2)" stroke-width="1.5" stroke-dasharray="3 2" opacity="0.6" />`:"",Q=t&&(d||g===1)?`<g><title>${d?"事件：告警触发 / 负荷超基线":"事件：执行节能排程下发"}</title><circle cx="${I+o/2}" cy="18" r="7" fill="${d?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"}" /><text x="${I+o/2}" y="21" text-anchor="middle" font-size="8.5" font-weight="500" fill="var(--pacom-surface-card)">${d?"!":"S"}</text></g>`:"",de=w.value>=1e4?`${(w.value/1e3).toFixed(1)}k`:w.value.toLocaleString("en-US");return`
        ${$}
        ${G}
        ${Q}
        <g>
          <title>${n(w.label)}：实测 ${w.value.toLocaleString("en-US")} ${n(e.unit)}${w.baseline!==void 0?` / 基线 ${w.baseline.toLocaleString("en-US")} ${n(e.unit)}`:""}</title>
          <rect x="${I}" y="${h}" width="${o}" height="${S}" rx="7" fill="${d?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"}" opacity="0.88" />
        </g>
        <text x="${I+o/2}" y="${h-8}" text-anchor="middle" font-size="11" font-weight="500" fill="var(--pacom-text-primary)">${de}</text>
        <text x="${I+o/2}" y="${b+22}" text-anchor="middle" font-size="11" fill="var(--pacom-text-secondary)">${n(w.label)}</text>
      `}).join("");return`
    <svg viewBox="0 0 ${i} ${p}" style="width:100%; height:232px; display:block;" role="img" aria-label="${n(e.category)} 趋势图">
      ${c}
      ${v}
    </svg>
  `}function ec(e){const t=e.connectivity==="offline";if(e.category==="hvac"){const a=Number(e.telemetry.setpoint?.value??24);return[{id:`${e.id}:temp`,deviceId:e.id,deviceName:e.name,pointKey:"temp",label:"室内温度",unit:"°C",points:t?[23.8,24,24.1,null,null,null,null,null]:[a+.8,a+.6,a+.3,a,a-.2,a+.1,a+.2,a],offline:t},{id:`${e.id}:setpoint`,deviceId:e.id,deviceName:e.name,pointKey:"setpoint",label:"设定温度",unit:"°C",points:t?[24,24,24,null,null,null,null,null]:[a,a,a,a,a,a,a,a],offline:t},{id:`${e.id}:valve`,deviceId:e.id,deviceName:e.name,pointKey:"valve",label:"冷阀开度",unit:"%",points:t?[42,46,51,null,null,null,null,null]:[20,24,38,62,74,68,52,30],offline:t}]}if(e.category==="lighting"){const a=Number(e.telemetry.dimming?.value??60);return[{id:`${e.id}:dimming`,deviceId:e.id,deviceName:e.name,pointKey:"dimming",label:"回路亮度",unit:"%",points:[0,0,Math.round(a*.8),a,a,Math.round(a*.6),a,Math.round(a*.9)],offline:t},{id:`${e.id}:power`,deviceId:e.id,deviceName:e.name,pointKey:"power",label:"实时功率",unit:"W",points:[12,12,220,285,290,175,280,245],offline:t}]}if(e.category==="sensor"){const a=Number(e.telemetry.temp?.value??23.4);return[{id:`${e.id}:temp`,deviceId:e.id,deviceName:e.name,pointKey:"temp",label:"室内温度",unit:"°C",points:[a-.5,a-.3,a,a+.3,a+.5,a+.2,a+.1,a],offline:t},{id:`${e.id}:co2`,deviceId:e.id,deviceName:e.name,pointKey:"co2",label:"CO₂ 浓度",unit:"ppm",points:[410,415,440,520,580,540,495,430],offline:t},{id:`${e.id}:humidity`,deviceId:e.id,deviceName:e.name,pointKey:"humidity",label:"相对湿度",unit:"%RH",points:[49,50,51,52,53,51,50,49],offline:t}]}return[{id:`${e.id}:latency`,deviceId:e.id,deviceName:e.name,pointKey:"latency",label:"心跳延迟",unit:"ms",points:[16,18,17,19,18,17,18,18],offline:t}]}function tc(e){const t=e.points.filter(p=>typeof p=="number");if(!t.length)return{min:"-",avg:"-",max:"-",curr:"离线"};const a=Math.min(...t),o=Math.max(...t),s=t.reduce((p,b)=>p+b,0)/t.length,l=e.points[e.points.length-1],i=p=>Math.abs(p)<100&&!Number.isInteger(p)?p.toFixed(1):Math.round(p).toString();return{min:i(a),avg:s.toFixed(Math.abs(s)<100?1:0),max:i(o),curr:typeof l=="number"?i(l):"离线"}}function ac(e,t,a){const o=["00:00","03:00","06:00","09:00","12:00","15:00","18:00","21:00"];if(!e.length)return'<div class="pacom-empty-state"><strong>尚未勾选设备测点</strong><span>请在左侧展开设备并勾选 1 个或多个测点以开始多点时序对比。</span></div>';const s=(i,p)=>{const h=[];for(const T of i)for(const ge of T.points)typeof ge=="number"&&h.push(ge);const d=h.length?Math.min(...h)*.92:0,$=h.length?Math.max(...h)*1.08:100,G=Math.max($-d,1),Q=[0,.5,1].map(T=>{const ge=Math.round(26+106*(1-T)),le=(d+G*T).toFixed(G<15?1:0);return`
          <line x1="44" y1="${ge}" x2="662" y2="${ge}" stroke="color-mix(in oklch, var(--pacom-stroke-light) 50%, transparent)" stroke-dasharray="${T===0?"0":"3 3"}" />
          <text x="38" y="${ge+3}" text-anchor="end" font-size="10" fill="var(--pacom-text-secondary)">${le}</text>
        `}).join(""),de=o.map((T,ge)=>`<text x="${44+ge/(o.length-1)*618}" y="152" text-anchor="middle" font-size="10" fill="var(--pacom-text-secondary)">${T}</text>`).join(""),pe=i.map((T,ge)=>{const le=Aa[T.colorIdx%Aa.length],me=T.points,oe=[];let ze=44,He=26+106/2,W=!1;me.forEach((ce,C)=>{const q=44+C/(me.length-1)*618;if(typeof ce=="number"){const Z=26+106*(1-(ce-d)/G);oe.push(`${q.toFixed(1)},${Z.toFixed(1)}`),ze=q,He=Z}else W=!0});const _=a?me.map((ce,C)=>{if(typeof ce!="number")return null;const q=44+C/(me.length-1)*618,X=26+106*(1-(ce*.96-d)/G);return`${q.toFixed(1)},${X.toFixed(1)}`}).filter(Boolean).join(" "):"";return`
          ${_?`<polyline fill="none" stroke="${le}" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.42" points="${_}" />`:""}
          ${oe.length?`<polyline fill="none" stroke="${le}" stroke-width="2" stroke-dasharray="${Il(T.colorIdx)}" stroke-linecap="round" stroke-linejoin="round" points="${oe.join(" ")}" />`:""}
          ${W?`<line x1="${ze.toFixed(1)}" y1="${He.toFixed(1)}" x2="662" y2="${He.toFixed(1)}" stroke="var(--pacom-status-offline)" stroke-width="1.6" stroke-dasharray="4 4" /><text x="658" y="${He-6}" text-anchor="end" font-size="10" fill="var(--pacom-status-warning)">No Data（断流离线）</text>`:""}
        `}).join(""),ue=`
      <g><title>09:00 自动执行早间预冷排程</title><circle cx="${44+3/7*618}" cy="12" r="6" fill="var(--pacom-chart-series-1)" /><text x="${44+3/7*618}" y="14.8" text-anchor="middle" font-size="7.5" font-weight="500" fill="var(--pacom-surface-card)">S</text></g>
      <g><title>15:00 VAV-02 通信离线告警</title><circle cx="${44+5/7*618}" cy="12" r="6" fill="var(--pacom-status-warning)" /><text x="${44+5/7*618}" y="15" text-anchor="middle" font-size="8" fill="var(--pacom-surface-card)">!</text></g>
    `,ie=i.map((T,ge)=>{const le=tc(T);return`
          <tr>
            <td><span style="display:inline-flex; align-items:center; gap:6px;">${Ps(T.colorIdx)}${n(T.deviceName)} ｜ ${n(T.label)}</span></td>
            <td><strong>${n(le.curr)}</strong> <span class="pacom-row-sub">${n(T.unit)}</span></td>
            <td>${n(le.min)} <span class="pacom-row-sub">${n(T.unit)}</span></td>
            <td>${n(le.avg)} <span class="pacom-row-sub">${n(T.unit)}</span></td>
            <td>${n(le.max)} <span class="pacom-row-sub">${n(T.unit)}</span></td>
          </tr>`}).join("");return`
      <div class="pacom-card" style="padding:14px 16px; gap:10px;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
          <strong role="heading" aria-level="3" style="font-size:13px;">${n(p)}</strong>
          <div style="display:flex; gap:10px; flex-wrap:wrap; font-size:12px;">
            ${i.map((T,ge)=>`<span style="display:inline-flex; align-items:center; gap:5px;">${Ps(T.colorIdx)}${n(T.deviceName)}｜${n(T.label)}</span>`).join("")}
          </div>
        </div>
        <svg viewBox="0 0 680 158" style="width:100%; height:158px; display:block;">
          ${Q}
          ${de}
          ${ue}
          ${pe}
        </svg>
        <div class="pacom-table-wrap" data-scroll-pane="${n(p)}" style="border-top:var(--hw) solid var(--pacom-border-subtle); padding-top:6px;">
          <table class="pacom-table" style="font-size:12px;">
            <thead><tr><th>测点</th><th>当前值</th><th>最小值 (Min)</th><th>平均值 (Avg)</th><th>最大值 (Max)</th></tr></thead>
            <tbody>${ie}</tbody>
          </table>
        </div>
      </div>
    `};if(t==="shared")return s(e,"单图叠合对比（Shared）");const l=new Map;for(const i of e){const p=l.get(i.unit)??[];p.push(i),l.set(i.unit,p)}return Array.from(l.entries()).map(([i,p])=>s(p,`按单位分组泳道（${i}）`)).join("")}function nc(e){const t=[["时段",`数值 (${e.unit})`,`基线 (${e.unit})`].map(va).join(","),...e.series.map(l=>[l.label,l.value,l.baseline].map(va).join(","))],a=new Blob([`\uFEFF${t.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),o=URL.createObjectURL(a),s=document.createElement("a");s.href=o,s.download=`pacom-${e.category}-${e.range}.csv`,s.click(),URL.revokeObjectURL(o)}function oc(e){const t=["00:00","03:00","06:00","09:00","12:00","15:00","18:00","21:00"],a=["时间",...e.map(p=>`${p.deviceName}｜${p.label}(${p.unit})`)].map(va).join(","),o=t.map((p,b)=>[p,...e.map(f=>f.points[b]??"No Data")].map(va).join(",")),s=new Blob([`\uFEFF${[a,...o].join(`
`)}`],{type:"text/csv;charset=utf-8;"}),l=URL.createObjectURL(s),i=document.createElement("a");i.href=l,i.download="pacom-timeseries-export.csv",i.click(),URL.revokeObjectURL(l)}async function sc(e,t,a){const o=new URLSearchParams(window.location.hash.split("?")[1]??""),s=o.get("tab"),l=o.get("cat"),i=o.get("device"),p=o.get("points"),b=o.get("mode"),f=o.get("interval");let c=s==="timeseries"?"timeseries":l&&Oo.some(Ne=>Ne.id===l)?l:"energy",v="7d",w="2026-11-16",g="2026-11-23";const I=await t.getSpatialTree(),S=Na(I,a.scope),h=!!a.scope.allowedZoneIds?.length||a.role==="operator"||a.role==="space_user",d=t.mode!=="demo";function $(Ne){if(S.projects.length===0)return{scope:{level:"all-projects"},scopeId:"",scopeLabel:"暂无授权空间",floorIds:[]};if(Ne.level==="all-projects")return{scope:Ne,scopeId:"",scopeLabel:"全部项目",floorIds:S.floors.map(D=>D.id)};const Te=S.floors[0],Ee=Te?S.buildings.find(D=>D.id===Te.buildingId):S.buildings[0],z=Ee?S.projects.find(D=>D.id===Ee.projectId):S.projects[0],U=()=>Te&&Ee&&z?{scope:{level:"floor",projectId:z.id,buildingId:Ee.id,floorId:Te.id},scopeId:Te.id,scopeLabel:`${z.name} / ${Ee.name} / ${Te.name}`,floorIds:[Te.id]}:Ee&&z?{scope:{level:"building",projectId:z.id,buildingId:Ee.id},scopeId:h?"":Ee.id,scopeLabel:`${z.name} / ${Ee.name}`,floorIds:[]}:{scope:{level:"project",projectId:z.id},scopeId:h?"":z.id,scopeLabel:z.name,floorIds:[]};if(Ne.level==="floor"){const D=S.floors.find(P=>P.id===Ne.floorId);if(D){const P=S.buildings.find(ee=>ee.id===D.buildingId),x=P?S.projects.find(ee=>ee.id===P.projectId):void 0;return{scope:{level:"floor",projectId:x?.id??Ne.projectId,buildingId:P?.id??Ne.buildingId,floorId:D.id},scopeId:D.id,scopeLabel:[x?.name,P?.name,D.name].filter(Boolean).join(" / "),floorIds:[D.id]}}return U()}if(Ne.level==="building"){const D=S.buildings.find(P=>P.id===Ne.buildingId);if(D){const P=S.projects.find(x=>x.id===D.projectId);return{scope:{level:"building",projectId:P?.id??Ne.projectId,buildingId:D.id},scopeId:h?"":D.id,scopeLabel:[P?.name,D.name].filter(Boolean).join(" / "),floorIds:S.floors.filter(x=>x.buildingId===D.id).map(x=>x.id)}}return U()}if(Ne.level==="project"){const D=S.projects.find(P=>P.id===Ne.projectId);if(D){const P=new Set(S.buildings.filter(x=>x.projectId===D.id).map(x=>x.id));return{scope:{level:"project",projectId:D.id},scopeId:h?"":D.id,scopeLabel:D.name,floorIds:S.floors.filter(x=>P.has(x.buildingId)).map(x=>x.id)}}return U()}return U()}const G=$(on());let Q=G.scope;const de=Kn();let pe=!1,ue=G.scopeId,ie=G.scopeLabel,T=G.floorIds,ge="chart",le=!d,me="breakdown",oe=!1,ze=[],He=null,W=null,_=0,ce=0,C=[],q=!1,Z="",X=[];const be=new Map;let Pe=[],Je=new Map;const J=new Set,fe=new Set;let Ie=[];function se(Ne){if(be.clear(),Pe=[],d){J.clear(),fe.clear(),Ie=[];return}X.forEach(Ee=>{const z=ec(Ee).map(U=>({...U,colorIdx:Os(U.id)}));be.set(Ee.id,z),Pe.push(...z)}),J.clear(),fe.clear();const Te=[];if(Ne&&p?p.split(",").forEach(Ee=>{Pe.some(z=>z.id===Ee)&&Te.push(Ee)}):Ne&&i&&be.has(i)&&(be.get(i)??[]).slice(0,2).forEach(Ee=>Te.push(Ee.id)),!Te.length){const Ee=X.find(D=>D.category==="hvac"),z=X.find(D=>D.category==="sensor"),U=X.find(D=>D.category==="lighting");Ee&&(be.get(Ee.id)??[]).slice(0,2).forEach(D=>Te.push(D.id)),z&&(be.get(z.id)??[]).slice(0,1).forEach(D=>Te.push(D.id)),U&&(be.get(U.id)??[]).slice(0,1).forEach(D=>Te.push(D.id)),Te.length||Pe.slice(0,3).forEach(D=>Te.push(D.id))}Te.forEach(Ee=>J.add(Ee)),X.filter((Ee,z)=>z<2||(be.get(Ee.id)??[]).some(U=>J.has(U.id))).forEach(Ee=>fe.add(Ee.id)),Ie=[{id:"fav-hvac",name:"空调温控与 CO₂ 联动对照",pointIds:Pe.filter(Ee=>Ee.pointKey==="temp"||Ee.pointKey==="setpoint"||Ee.pointKey==="co2").slice(0,4).map(Ee=>Ee.id),mode:"grouped",interval:"1h"},{id:"fav-light",name:"照明回路亮度与功率对比",pointIds:Pe.filter(Ee=>Ee.pointKey==="dimming"||Ee.pointKey==="power").slice(0,4).map(Ee=>Ee.id),mode:"grouped",interval:"15m"}]}async function Y(Ne){if(d)return;const Te=++ce,Ee=[...T];Ne||(X=[],se(!1));const z=await Promise.allSettled(Ee.map(async U=>Ia(await t.getFloorDevices(U),U,a.scope)));Te===ce&&(C=Ee.filter((U,D)=>z[D]?.status==="rejected"),X=z.flatMap(U=>U.status==="fulfilled"?U.value:[]),se(Ne),!Ne&&c==="timeseries"&&Ge())}await Y(!0);let K=b==="shared"||b==="grouped"?b:"grouped",re=f==="15m"||f==="1h"||f==="1d"?f:"1h",Xe=!1,ne="";function Re(){return v==="custom"&&!d?"30d":v==="custom"?"7d":v}async function xe(){const Ne=++_,Te=ue,Ee=ie,z=c==="timeseries"?"energy":c,U=Re();if(!Te){He=null,W=null,ze=[],Z="";const D=new Set(T),P=h?S.floors.filter(ee=>D.has(ee.id)).map(ee=>{const je=S.buildings.find(R=>R.id===ee.buildingId),Ve=S.projects.find(R=>R.id===je.projectId);return{id:ee.id,label:[Ve.name,je.name,ee.name].join(" / "),key:oa({level:"floor",projectId:Ve.id,buildingId:je.id,floorId:ee.id})}}):S.projects.map(ee=>({id:ee.id,label:ee.name,key:oa({level:"project",projectId:ee.id})}));if(q=P.length>0&&c!=="timeseries",Ge(),!q)return;const x=await Promise.all(P.map(async ee=>{try{const je=await t.getAnalysisReport(z,U,ee.id);if(je.scopeId!==ee.id||je.category!==z||je.range!==U)throw Error("返回的报表范围不符");const Ve=je.kpis[0];return{...ee,value:Ve?[Ve.label,Ve.value,Ve.unit].filter(Boolean).join(" "):"暂无指标"}}catch(je){return{...ee,value:ga(je).status==="forbidden"?"无权查看报表":"报表读取失败"}}}));if(Ne!==_)return;ze=x,q=!1,Ge();return}q=!0,Z="",Ge();try{const D=await t.getAnalysisReport(z,U,Te);if(Ne!==_)return;if(D?.scopeId!==Te||D.category!==z||D.range!==U)throw new Error("报表范围、分类或期间与当前选择不一致，请重新加载。");He=D,W={scopeId:Te,scopeLabel:Ee,category:z,range:U},q=!1,Ge()}catch(D){if(Ne!==_)return;He=null,W=null,q=!1,Z=D instanceof Error?D.message:String(D),Ge()}}function Ge(){if(pe&&de.deferWhileComposing(Ge))return;if(!S.projects.length){qa(e,"analysis",{scrollContext:[c,oa(Q)],body:`
          <div class="pacom-workspace-tools">
            ${de.render({placement:"content",tree:S,session:a,scope:Q,isOpen:pe})}
          </div>

          <div class="pacom-content-page">
            <div class="pacom-card">
              <div class="pacom-empty-state">
                <strong>当前无可分析空间</strong>
                <span>您的账号暂未分配可查看的项目或楼层范围，请联系管理员授权。</span>
              </div>
            </div>
          </div>
      `});return}const Ne=c==="timeseries",Te=c==="timeseries"?"energy":c,Ee=Re(),z=!!(!q&&!Z&&He&&W&&W.scopeId===ue&&W.category===Te&&W.range===Ee),U=Oo.find(m=>m.id===Te)??Oo[0],D=z?He:null,P=Q.level==="floor"?Q.floorId:null,x=P?S.floors.find(m=>m.id===P):S.floors.find(m=>T.includes(m.id)&&!!m.plan?.imageUrl),ee=D?D.zoneBreakdown.filter(m=>m.status==="warning"):[],je=Kr[Te],Ve=D?Math.max(...D.zoneBreakdown.map(m=>m.value),1):1,R=Pe.filter(m=>J.has(m.id));Je=Xr(R.map(m=>m.id),Je);for(const m of Pe)m.colorIdx=Je.get(m.id)??Os(m.id);const we=Ne?!C.length&&!d&&!q&&R.length>0:z;qa(e,"analysis",{scrollContext:[c,oa(Q)],body:`
          <div class="pacom-workspace-tools">
            ${de.render({placement:"content",tree:S,session:a,scope:Q,isOpen:pe})}
            <div class="pacom-workspace-actions">
              <select class="pacom-select" name="analysisRange" data-range-select aria-label="选择时间范围" style="height:32px; width:108px;">
                <option value="today" ${v==="today"?"selected":""}>今日</option>
                <option value="7d" ${v==="7d"?"selected":""}>近 7 天</option>
                <option value="30d" ${v==="30d"?"selected":""}>近 30 天</option>
                ${d?"":`<option value="custom" ${v==="custom"?"selected":""}>自定义范围</option>`}
              </select>
              <button class="pacom-btn" data-export-csv="1" ${we?"":"disabled"}>导出 CSV</button>
              ${!Ne&&ue?`<button class="pacom-btn ${oe?"pacom-btn--primary":""}" data-toggle-canvas="1">${oe?"关闭对照":"空间对照"}</button>`:""}
            </div>
          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="分析维度">
            ${Oo.map(m=>`<button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${c===m.id}" data-cat="${m.id}">${m.label}</button>`).join("")}
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${c==="timeseries"}" data-cat="timeseries">多点时序</button>
          </nav>
          ${v==="custom"?`
              <div class="pacom-header-toolbar" style="justify-content:flex-end;">
                <div style="display:inline-flex; align-items:center; gap:8px; font-size:12px;">
                  <span class="pacom-row-sub">自定义统计区间（最长支持 371 天）：</span>
                  <input class="pacom-input" name="customStart" type="date" style="width:136px; height:28px;" value="${n(w)}" data-custom-start />
                  <span class="pacom-row-sub">至</span>
                  <input class="pacom-input" name="customEnd" type="date" style="width:136px; height:28px;" value="${n(g)}" data-custom-end />
                </div>
              </div>`:""}


        ${!ue&&!Ne?`<section class="pacom-settings-card pacom-project-directory" aria-label="${h?"分楼层分析":"分项目分析"}"><h3 class="pacom-section-title">${h?"授权楼层":"项目"} · ${U?.label??Te}</h3>
                ${q?'<p role="status">正在读取各范围的报表…</p>':ze.map(m=>`<button type="button" class="pacom-project-directory-row" data-global-space-pick="${n(m.key)}">
                <strong>${n(m.label)}</strong><span>${n(m.value)} ${Ce("chevron-right",16)}</span></button>`).join("")||"<p>暂无可分析的楼层</p>"}
              </section>`:Ne?d?`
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
                    <span class="pacom-row-sub">已选 ${R.length} 个测点</span>
                  </div>
                  <div style="display:flex; flex-direction:column; gap:4px;">
                    <span class="pacom-row-sub">常用收藏视图</span>
                    ${Ie.map(m=>`<button type="button" class="pacom-btn" style="height:28px; justify-content:flex-start; font-size:12px;" data-load-fav="${n(m.id)}">${Ce("star",14)}<span style="overflow:hidden;text-overflow:ellipsis;">${n(m.name)}</span></button>`).join("")}
                    <button type="button" class="pacom-btn pacom-btn--ghost" style="height:26px; font-size:12px;" data-save-fav="1">+ 保存当前为收藏</button>
                  </div>
                </div>
                <div class="pacom-list">
                  ${X.map(m=>{const F=be.get(m.id)??[],ae=fe.has(m.id),ve=F.filter(st=>J.has(st.id)).length;return`
                        <div style="display:flex; flex-direction:column; gap:2px;">
                          <button type="button" class="pacom-row" data-ts-expand="${n(m.id)}" style="cursor:pointer; justify-content:space-between;" title="${n(m.name)}">
                            <div style="display:flex; align-items:center; gap:6px; min-width:0; flex:1;">
                              <span style="display:inline-flex; transition:transform 140ms ease; transform:rotate(${ae?"0deg":"-90deg"}); opacity:0.65;">${Gr}</span>
                              <div style="min-width:0; flex:1; text-align:left;">
                                <div class="pacom-row-title" style="font-size:13px;">${n(m.name)}</div>
                                <div class="pacom-row-sub">${F.length} 个测点 ｜ ${m.connectivity==="online"?"在线":"离线"}</div>
                              </div>
                            </div>
                            ${ve>0?`<span class="pacom-badge pacom-badge--accent">${ve}</span>`:""}
                          </button>
                          ${ae?`<div style="display:flex; flex-direction:column; gap:2px; padding-left:20px; padding-bottom:4px;">
                                  ${F.map(st=>{const mt=J.has(st.id);return`
                                        <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding:5px 8px; border-radius:var(--pacom-control-radius); cursor:pointer; font-size:12px; background:${mt?"var(--pacom-surface-recessed)":"transparent"};">
                                          <span style="display:inline-flex; align-items:center; gap:6px;">
                                            <input type="checkbox" name="tsPoint-${n(st.id)}" data-ts-point="${n(st.id)}" ${mt?"checked":""} />
                                            ${Ps(st.colorIdx)}
                                            <span style="color:var(--pacom-text-primary);">${n(st.label)}</span>
                                          </span>
                                          <span class="pacom-row-sub">${n(st.unit)}</span>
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
                      <option value="15m" ${re==="15m"?"selected":""}>15 分钟</option>
                      <option value="1h" ${re==="1h"?"selected":""}>1 小时</option>
                      <option value="1d" ${re==="1d"?"selected":""}>1 天</option>
                    </select>
                    <div class="pacom-tabs" role="group" aria-label="时序单位分组">
                      <button class="pacom-tab" aria-pressed="${K==="grouped"}" data-ts-mode="grouped">按单位分组</button>
                      <button class="pacom-tab" aria-pressed="${K==="shared"}" data-ts-mode="shared">单图叠合</button>
                    </div>
                    <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-ts-share="1">复制分享链接</button>
                  </div>
                </div>
                ${ac(R,K,Xe)}
              </div>
            </div>`:Z?`
              <div class="pacom-content-page">
                <div class="pacom-alert-banner">分析报表加载失败：${n(Z)}</div>
              </div>`:D?`
            <div class="pacom-content-page">
              <div class="pacom-kpi-strip" role="region" aria-label="核心统计指标">
                ${D.kpis.map(m=>{const F=Jr(m.value,m.unit);return`
                      <div class="pacom-kpi-cell" title="${n(F.title)}">
                        <span class="pacom-kpi-label">${n(m.label)}</span>
                        <div class="pacom-kpi-value">
                          <span>${n(F.value)}</span>
                          ${F.unit?`<span class="pacom-kpi-unit">${n(F.unit)}</span>`:""}
                        </div>
                        <span class="pacom-kpi-delta">${n(m.delta??"")}</span>
                      </div>`}).join("")}
              </div>

              <section class="pacom-section">
                <div class="pacom-section-head">
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    <h2 class="pacom-section-title">${n(U?.label??"趋势")}趋势（${n(D.unit)}）</h2>
                    ${d?"":'<span class="pacom-badge pacom-badge--online">数据完整度 99.4%</span>'}
                    <span class="pacom-row-sub">口径：${n(ie)} ｜ 更新于 ${n(D.updatedAt.slice(5,16).replace("T"," "))}</span>
                  </div>
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    ${d?"":`<label style="display:inline-flex; align-items:center; gap:6px; font-size:12px; color:var(--pacom-text-secondary); cursor:pointer;">
                      <span>叠加事件标记</span>
                      <button type="button" class="pacom-switch" role="switch" aria-checked="${le}" data-toggle-events="1" aria-label="叠加告警与指令事件标记">
                        <span class="pacom-switch-thumb"></span>
                      </button>
                    </label>`}
                    <div class="pacom-tabs" role="group" aria-label="数据呈现方式">
                      <button class="pacom-tab" aria-pressed="${ge==="chart"}" data-chart-mode="chart">趋势图</button>
                      <button class="pacom-tab" aria-pressed="${ge==="table"}" data-chart-mode="table">明细原表</button>
                    </div>
                  </div>
                </div>

                <div class="pacom-card" style="gap:10px;">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap;">
                    <span class="pacom-row-sub">
                      ${ee.length>0?`关注：${ee.map(m=>n(m.zoneName)).join("、")} 指标偏高，建议前往场景优化启停时段。`:d?"":`${n(U?.desc??"空间运行洞察")} ｜ ${n(je.summary)}`}
                    </span>
                    <button class="pacom-btn pacom-btn--ghost" style="height:26px; padding:0 8px; font-size:12px;" data-go-strategy="1">去场景优化 →</button>
                  </div>
                  ${ge==="chart"?D.series.length?Qr(D,le&&!d):"<p>当前期间暂无趋势记录</p>":`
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
                            ${D.series.map(m=>{const F=typeof m.baseline=="number"&&m.value>m.baseline*1.08;return`
                                  <tr>
                                    <td><strong>${n(m.label)}</strong></td>
                                    <td>${m.value.toLocaleString("en-US")}</td>
                                    <td>${m.baseline!==void 0?m.baseline.toLocaleString("en-US"):"-"}</td>
                                    <td><span class="pacom-badge ${m.baseline===void 0?"pacom-badge--neutral":F?"pacom-badge--warning":"pacom-badge--online"}">${m.baseline===void 0?"无基线":F?"超基线":"正常"}</span></td>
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
                          ${D.zoneBreakdown.map(m=>{const F=Math.max(0,Math.round(m.value/Ve*100));return`
                                <tr>
                                  <td style="font-weight:500;">${n(m.zoneName.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</td>
                                  <td style="width:140px;">
                                    <div style="height:6px; border-radius:999px; background:var(--pacom-surface-recessed); overflow:hidden;">
                                      <div style="width:${F}%; height:100%; border-radius:999px; background:${m.status==="warning"?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"};"></div>
                                    </div>
                                  </td>
                                  <td><strong>${m.value.toLocaleString("en-US")}</strong> <span class="pacom-row-sub">${n(m.unit)}</span></td>
                                  <td>
                                    <span class="pacom-badge ${m.status==="warning"?"pacom-badge--warning":"pacom-badge--online"}">
                                      ${m.status==="warning"?"偏高关注":"正常"}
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
                    <h2 class="pacom-section-title">${oe?`${n(x?.name??"当前范围")} 空间对照预览`:d?"报表范围":Te==="energy"&&me==="load"?"峰谷负荷分布（Load Profile）":je.title}</h2>
                    ${!d&&!oe&&Te==="energy"?`
                        <div class="pacom-tabs" role="group" aria-label="能源分项与负荷">
                          <button class="pacom-tab" aria-pressed="${me==="breakdown"}" data-energy-right="breakdown">分项构成</button>
                          <button class="pacom-tab" aria-pressed="${me==="load"}" data-energy-right="load">峰谷负荷</button>
                        </div>`:`<span class="pacom-row-sub">${oe?"与首页状态独立":d?"":"当前周期结构占比"}</span>`}
                  </div>
                  <div class="pacom-card" style="flex:1; justify-content:center; gap:14px;">
                    ${oe?x?.plan?.imageUrl?`<img class="pacom-plan-img" src="${n(x.plan.imageUrl)}" alt="${n(x.name)} 平面图预览" style="max-height:240px; margin:0 auto;" />`:'<div class="pacom-empty-state"><strong>当前范围暂无平面图</strong><span>该楼层尚未上传平面图或当前选择为汇总范围。</span></div>':d?`<strong>${n(ie)}</strong><span class="pacom-row-sub">已返回 ${D.series.length} 个统计时段、${D.zoneBreakdown.length} 个功能区。分项节能与舒适带数据尚未接入。</span>`:`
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
                        ${(Te==="energy"&&me==="load"?Yr:je.items).map(m=>`
                            <div style="display:flex; flex-direction:column; gap:6px;">
                              <div style="display:flex; justify-content:space-between; align-items:center; font-size:13px;">
                                <span style="font-weight:500; color:var(--pacom-text-primary);">${m.name}</span>
                                <span class="pacom-row-sub">${m.detail} ｜ <strong style="color:var(--pacom-text-primary);">${m.pct}%</strong></span>
                              </div>
                              <div style="height:7px; border-radius:999px; background:var(--pacom-surface-recessed); overflow:hidden;">
                                <div style="width:${Math.min(100,m.pct)}%; height:100%; border-radius:999px; background:${m.color};"></div>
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
    `}),de.bind(e,{onToggle:()=>{pe=!pe,Ge(),pe&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{pe=!1},onPick:m=>{const F=$(m);Q=F.scope,ue=F.scopeId,ie=F.scopeLabel,T=F.floorIds,pe=!1,W=null,Y(!1),xe()}}),e.querySelector("[data-retry-points]")?.addEventListener("click",()=>{Y(!1)}),e.querySelectorAll("[data-cat]").forEach(m=>{m.addEventListener("click",()=>{c=m.dataset.cat??"energy",ne="",c==="timeseries"?Ge():xe()})}),e.querySelector("[data-range-select]")?.addEventListener("change",m=>{v=m.currentTarget.value??"7d",xe()}),e.querySelector("[data-custom-start]")?.addEventListener("change",m=>{w=m.currentTarget.value}),e.querySelector("[data-custom-end]")?.addEventListener("change",m=>{g=m.currentTarget.value}),e.querySelectorAll("[data-chart-mode]").forEach(m=>{m.addEventListener("click",()=>{ge=m.dataset.chartMode??"chart",Ge()})}),e.querySelector("[data-toggle-events]")?.addEventListener("click",()=>{le=!le,Ge()}),e.querySelectorAll("[data-energy-right]").forEach(m=>{m.addEventListener("click",()=>{me=m.dataset.energyRight??"breakdown",Ge()})}),e.querySelector("[data-export-csv]")?.addEventListener("click",()=>{Ne?we&&oc(R):z&&D&&nc(D)}),e.querySelector("[data-toggle-canvas]")?.addEventListener("click",()=>{oe=!oe,Ge()}),e.querySelector("[data-go-strategy]")?.addEventListener("click",()=>{window.location.hash="#scenes"}),e.querySelectorAll("[data-ts-expand]").forEach(m=>{m.addEventListener("click",()=>{const F=m.dataset.tsExpand;F&&(fe.has(F)?fe.delete(F):fe.add(F),Ge())})}),e.querySelectorAll("[data-ts-point]").forEach(m=>{m.addEventListener("change",()=>{const F=m.dataset.tsPoint;F&&(m.checked?J.add(F):J.delete(F),ne="",Ge())})}),e.querySelectorAll("[data-ts-mode]").forEach(m=>{m.addEventListener("click",()=>{K=m.dataset.tsMode??"grouped",Ge()})}),e.querySelector("[data-ts-interval]")?.addEventListener("change",m=>{re=m.currentTarget.value??"1h",Ge()}),e.querySelector("[data-ts-compare]")?.addEventListener("click",()=>{Xe=!Xe,Ge()}),e.querySelector("[data-ts-share]")?.addEventListener("click",()=>{const F=`#analysis?tab=timeseries&points=${encodeURIComponent(Array.from(J).join(","))}&mode=${K}&interval=${re}`,ae=`${window.location.origin}${window.location.pathname}${F}`;navigator.clipboard?.writeText&&navigator.clipboard.writeText(ae).catch(()=>{}),window.history.replaceState(null,"",F),ne=`已复制分享链接（含 ${J.size} 个测点、${K==="grouped"?"按单位分组":"单图叠合"}、${re} 粒度）。`,Ge()}),e.querySelectorAll("[data-load-fav]").forEach(m=>{m.addEventListener("click",()=>{const F=Ie.find(ae=>ae.id===m.dataset.loadFav);F&&(J.clear(),F.pointIds.forEach(ae=>{J.add(ae);const ve=ae.split(":")[0];ve&&fe.add(ve)}),K=F.mode,re=F.interval,ne=`已加载收藏视图「${F.name}」。`,Ge())})}),e.querySelector("[data-save-fav]")?.addEventListener("click",()=>{if(J.size===0)return;const m=`自定义对比 #${Ie.length+1}（${J.size} 测点）`;Ie.push({id:`fav-${Date.now()}`,name:m,pointIds:Array.from(J),mode:K,interval:re}),ne=`已保存当前时序配置为「${m}」。`,Ge()})}await xe()}function Ns(e,t,a,o,s=!0,l=!0){return`<div><span class="reg-label" id="reg-image-label">${e==="project"?"项目图片":"楼宇图片"}</span><div class="reg-drop${a?" reg-has-image":""}" role="group" aria-labelledby="reg-image-label" data-reg-drop>
          <div data-object-preview><img alt="${e==="project"?"项目封面预览":"楼宇外观预览"}" ${a?`src="${n(a)}"`:"hidden"}></div>
          <div class="reg-drop-copy"><span data-image-caption>${n(o||"支持 JPG、PNG、WebP")}</span><span role="status" data-image-status></span></div>
          <label class="pacom-btn reg-upload">${Ce("upload",16)}<span data-upload-caption>${a?"更换图片":"上传图片"}</span>
          <input type="file" name="${t}" class="dep-file-input" accept="image/jpeg,image/png,image/webp" data-object-image="${e}" ${s?"":"disabled"} aria-label="${a?"更换图片":"上传图片"}"></label>
          <button type="button" class="reg-text-action" data-remove-photo ${l&&a?"":"hidden"}>${e==="project"?"移除图片":"撤销选图"}</button></div></div>`}function jl(e,t,a){const o=e.querySelector("[data-object-image]"),s=e.querySelector("[data-reg-drop]"),l=e.querySelector("[data-image-status]");o.oncancel=()=>o.focus({preventScroll:!0}),o.onchange=()=>{const b=o.files?.[0];o.value="",o.focus({preventScroll:!0}),a(b)},s.onclick=b=>{!t()&&!b.target.closest("label,button,input")&&o.click()};let i=0;const p=()=>{i=0,s.classList.remove("reg-drag-over"),l.textContent=""};s.ondragenter=b=>{!b.dataTransfer?.types.includes("Files")||t()||(b.preventDefault(),++i,s.classList.add("reg-drag-over"),l.textContent="松开即可添加图片")},s.ondragover=b=>{b.dataTransfer?.types.includes("Files")&&(b.preventDefault(),b.dataTransfer.dropEffect=t()?"none":"copy")},s.ondragleave=()=>{--i<=0&&p()},s.ondrop=b=>{b.preventDefault(),p(),t()||a(b.dataTransfer?.files[0])}}function El(e,t){const a=e.querySelector(".dep-modal-body");function o(){e.classList.toggle("reg-hidden-above",a.scrollTop>1),e.classList.toggle("reg-hidden-below",a.scrollHeight-a.clientHeight-a.scrollTop>1)}const s=new ResizeObserver(o);s.observe(a),s.observe(e.querySelector(".reg-fields")),a.addEventListener("scroll",o,{passive:!0,signal:t}),o(),t.addEventListener("abort",()=>s.disconnect(),{once:!0})}const Ll={GCJ02:"GCJ-02",WGS84:"WGS 84",CGCS2000:"CGCS2000"};function Yn(e){return!!e&&Object.hasOwn(Ll,e)}function wo(e){return Yn(e)?Ll[e]:e?"待核对":"未记录"}function ko(e){return!!e&&Number.isFinite(e.lng)&&Math.abs(e.lng)<=180&&Number.isFinite(e.lat)&&Math.abs(e.lat)<=90}function Li(e){return ko(e)?`经度 ${e.lng.toFixed(6)}°，纬度 ${e.lat.toFixed(6)}°`:null}function us(e,t){return!e||!t?!e&&!t:e.lng===t.lng&&e.lat===t.lat&&e.crs===t.crs}function Yo(e){return{lng:String(e?.lng??""),lat:String(e?.lat??""),crs:e?.crs??"",confirmed:!1,open:!1}}function Us(e,t){if(e.badInput)return{changed:!0,valid:!1,point:null};if(e.lng===String(t?.lng??"")&&e.lat===String(t?.lat??"")&&e.crs===(t?.crs??""))return{changed:!1,valid:!0,point:t??null};if(!e.lng.trim()&&!e.lat.trim())return{changed:!!t,valid:!0,point:null};if(!e.lng.trim()||!e.lat.trim()||!Yn(e.crs))return{changed:!0,valid:!1,point:null};const a={lng:Number(e.lng),lat:Number(e.lat),crs:e.crs};return{changed:!us(a,t),valid:ko(a),point:a}}function ic(){return`<div class="reg-address-control"><input id="reg-address" class="pacom-input" name="pAddr" type="text" role="combobox" aria-autocomplete="list"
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
    <div class="reg-position" hidden><span data-position-text></span><button type="button" data-map-address-only>仅保留地址</button></div>`}const wn=e=>Math.log(Math.tan(Math.PI/4+e*Math.PI/360)),lc=e=>(2*Math.atan(Math.exp(e))-Math.PI/2)*180/Math.PI;function lo(e,t){const a=e.bounds;return{lng:a.west+t.x*(a.east-a.west),lat:lc(wn(a.north)+t.y*(wn(a.south)-wn(a.north))),crs:e.crs}}function go(e,t){const a=e.bounds;return{x:(t.lng-a.west)/(a.east-a.west),y:(wn(t.lat)-wn(a.north))/(wn(a.south)-wn(a.north))}}function Ba(e,t){if(!e||!So(t)||t.crs!==e.crs)return!1;const{west:a,east:o,south:s,north:l}=e.bounds;return t.lng>=a&&t.lng<=o&&t.lat>=s&&t.lat<=l}function So(e){return!!e&&Number.isFinite(e.lng)&&Math.abs(e.lng)<=180&&Number.isFinite(e.lat)&&Math.abs(e.lat)<85.1&&Yn(e.crs)}function Js(e){const t=e.bounds;if(!So({lng:t.west,lat:t.north,crs:e.crs})||!So({lng:t.east,lat:t.south,crs:e.crs})||t.west>=t.east||t.south>=t.north)throw Error("底图范围无效");const a=new URL(e.imageUrl,document.baseURI);if(a.origin!==location.origin||!/^https?:$/.test(a.protocol))throw Error("底图地址无效");return a.href}function Qs(e,t){const a=document.createElement("a");a.textContent=t.attribution,/^https:\/\//.test(t.attributionUrl)&&(a.href=t.attributionUrl,a.target="_blank",a.rel="noopener noreferrer"),e.replaceChildren(...t.extentLabel?[t.extentLabel+" · "]:[],a),e.hidden=!1}function rc(e,t,a){const o=t.location,s=e.querySelector("img"),l=e.querySelector("figure"),i=e.querySelector("[role=status]"),p=l.querySelector(".reg-map-pin");let b;const f=async()=>{if(b?.abort(),!e.open||!l.hidden||!o?.confirmed)return;const c=b=new AbortController;i.textContent="正在读取地图…";try{const v=await a.frame({city:t.city,province:t.province,center:o},c.signal);if(c.signal.aborted)return;const w=Js(v);if(!Ba(v,o)){i.textContent=o.crs!==v.crs?"此底图与已保存位置的坐标系不同，暂时无法显示落点。":"已保存的位置超出此底图覆盖范围。";return}if(s.src=w,await s.decode(),c.signal.aborted)return;const g=go(v,o);p.style.left=g.x*100+"%",p.style.top=g.y*100+"%",Qs(l.querySelector("figcaption"),v),l.hidden=!1,i.textContent=""}catch{c.signal.aborted||(i.textContent="地图暂时无法加载，重新展开可重试。")}};return e.addEventListener("toggle",f),()=>{b?.abort(),e.removeEventListener("toggle",f)}}function cc(e,t,a,o,s,l,i,p){const b=ne=>e.querySelector(ne),f=b("[name=pAddr]"),c=b("#reg-places"),v=b("#reg-map"),w=b("[data-map-canvas]"),g=b("[data-map-image]"),I=b(".reg-map-pin"),S=b("[data-map-attribution]"),h=b("[data-map-toggle]"),d=b("[data-map-status]"),$=b("[data-search-status]");let G=!1;const Q=()=>p?p.preview():t.location;let de,pe=!1,ue=[],ie=-1,T,ge,le,me,oe={x:.5,y:.5},ze=1,He=0,W=0,_=1,ce=1;const C=(ne,Re,xe)=>Math.max(Re,Math.min(xe,ne)),q=ne=>{$.textContent=ne,$.hidden=!ne};function Z(){clearTimeout(T),ge?.abort(),ue=[],ie=-1,c.hidden=!0,f.setAttribute("aria-expanded","false"),f.removeAttribute("aria-activedescendant"),q("")}function X(){if(!pe||!de||!t.open||!w.clientWidth||!g.naturalWidth)return;const ne=w.clientWidth,Re=w.clientHeight,xe=Math.max(ne/g.naturalWidth,Re/g.naturalHeight)*ze;_=g.naturalWidth*xe,ce=g.naturalHeight*xe,He=C(ne/2-oe.x*_,ne-_,0),W=C(Re/2-oe.y*ce,Re-ce,0),oe={x:(ne/2-He)/_,y:(Re/2-W)/ce},Object.assign(g.style,{width:_+"px",height:ce+"px",left:He+"px",top:W+"px"});const Ge=t.pending??Q();if(I.hidden=!Ba(de,Ge),Ge&&!I.hidden){const Ne=go(de,Ge);I.style.left=He+Ne.x*_+"px",I.style.top=W+Ne.y*ce+"px"}}function be(){v.hidden=!t.open,h.setAttribute("aria-expanded",String(t.open)),b("[data-map-confirm]").disabled=!pe||!Ba(de,t.pending),b("[data-map-use-address]").hidden=!t.nearby||!Ba(de,t.pending),t.open&&pe&&t.pending&&!Ba(de,t.pending)&&(d.textContent="落点未在当前底图内，请重新选点或仅保留地址。"),l()}async function Pe(ne){le?.abort(),me?.abort();const Re=le=new AbortController;de=void 0,pe=!1,g.hidden=!0,I.hidden=!0,S.hidden=!0,d.textContent="正在读取底图…",be();try{if(!a)throw Error();const xe=await a.frame({...o(),center:ne,zoom:t.zoom},Re.signal);if(Re.signal.aborted||i.aborted)return;const Ge=Js(xe);if(de=xe,ze=1,oe=ne?.crs===xe.crs?go(xe,ne):{x:.5,y:.5},g.src=Ge,await g.decode(),Re.signal.aborted||i.aborted)return;pe=!0,g.hidden=!1,Qs(S,xe);const Ne=Q();d.textContent=t.nearby||(t.pending?"请核对落点":Ne&&Ne.crs!==xe.crs?`当前坐标为 ${wo(Ne.crs)}，此底图为 ${wo(xe.crs)}。可重新选点。`:"点击地图选择位置"),X(),be()}catch{if(Re.signal.aborted||i.aborted)return;d.textContent="此范围的底图暂不可用，可保留手填地址。",be()}}function Je(ne){t.beforeMap??={fields:s.snapshot(),needsReview:t.needsReview},Z(),t.open=!0,be(),Pe(ne??t.pending??Q())}function J(ne){le?.abort(),me?.abort(),t.open=!1,ne&&t.beforeMap&&(s.restore(t.beforeMap.fields),t.needsReview=t.beforeMap.needsReview),t.pending=void 0,t.nearby=void 0,t.beforeMap=void 0,be(),h.focus({preventScroll:!0})}async function fe(ne,Re){t.pending=ne,t.source=Re,t.nearby=void 0,d.textContent="落点待确认",X(),be(),me?.abort();const xe=me=new AbortController;try{const Ge=await a?.reverse(ne,xe.signal);if(xe.signal.aborted||i.aborted)return;t.nearby=Ge?.address??Ge?.label,pe&&Ba(de,t.pending)&&(d.textContent=t.nearby?"附近："+t.nearby:"落点待确认"),be()}catch{!xe.signal.aborted&&!i.aborted&&(d.textContent=pe&&Ba(de,t.pending)?"附近地址暂不可用，可确认当前落点。":"附近地址暂不可用，可保留手填地址。")}}function Ie(ne){const Re=ue[ne];Re&&(Z(),So(Re.point)&&(t.beforeMap??={fields:s.snapshot(),needsReview:t.needsReview}),s.apply(Re),t.needsReview=!!t.location,t.nearby=void 0,t.pending=void 0,So(Re.point)?(Je(Re.point),fe(Re.point,"search"),w.focus({preventScroll:!0})):(p?.invalidate(),t.open&&J(!1),be(),f.focus()))}function se(){t.beforeMap=void 0,p?.invalidate(),Z(),t.needsReview=!!t.location,t.pending=void 0,t.nearby=void 0,me?.abort(),t.open&&(le?.abort(),t.open=!1),be()}f.addEventListener("compositionstart",()=>{G=!0,Z()}),f.addEventListener("compositionend",()=>{G=!1,Y()}),f.addEventListener("input",Y);function Y(){se();const ne=f.value.trim();if(G||ne.length<2||!a)return;const Re=ge=new AbortController;T=setTimeout(async()=>{try{const xe=await a.search(ne,o(),Re.signal);if(Re.signal.aborted||i.aborted)return;ue=xe.slice(0,8),c.replaceChildren(),ie=-1,ue.forEach((Ge,Ne)=>{const Te=document.createElement("div");Te.id="reg-place-"+Ne,Te.dataset.place=String(Ne),Te.setAttribute("role","option"),Te.setAttribute("aria-selected","false"),Te.textContent=Ge.label,c.append(Te)}),c.hidden=!ue.length,f.setAttribute("aria-expanded",String(!!ue.length)),q(ue.length?"":"未找到候选，可保留手填地址。")}catch{!Re.signal.aborted&&!i.aborted&&q("地址检索暂不可用，可保留手填地址。")}},250)}c.addEventListener("pointerdown",ne=>ne.preventDefault()),c.addEventListener("click",ne=>{const Re=ne.target.closest("[data-place]");Re&&Ie(Number(Re.dataset.place))}),f.addEventListener("blur",()=>Z()),f.addEventListener("keydown",ne=>{if(G||ne.isComposing||ne.keyCode===229||!ue.length)return;if(ne.key==="Enter"&&ie>=0){ne.preventDefault(),Ie(ie);return}if(!["ArrowDown","ArrowUp"].includes(ne.key))return;ne.preventDefault(),ie=C(ie+(ne.key==="ArrowDown"?1:-1),0,ue.length-1),Array.from(c.children).forEach((xe,Ge)=>xe.setAttribute("aria-selected",String(Ge===ie)));const Re=c.children[ie];f.setAttribute("aria-activedescendant",Re.id),Re.scrollIntoView({block:"nearest"})}),h.onclick=()=>{t.open?J(!0):(Je(),w.focus({preventScroll:!0}))},b("[data-map-confirm]").onclick=()=>{if(!pe||!t.pending||!Ba(de,t.pending))return;const ne=t.pending,Re=t.location;(!Re?.confirmed||!us(Re,ne))&&(t.location={...ne,confirmed:!0,source:t.source,confirmedAt:new Date().toISOString()}),p?.reset(),t.needsReview=!1,J(!1)},b("[data-map-cancel]").onclick=()=>J(!0),b("[data-map-address-only]").onclick=()=>{t.location=void 0,p?.reset(),t.needsReview=!1,J(!1),f.focus()},b("[data-map-use-address]").onclick=()=>{t.nearby&&(f.value=t.nearby,l())};function K(ne){!de||!pe||(de.extentLabel?(ze=C(ze*2**ne,1,8),X()):(t.zoom=C(t.zoom+ne,3,18),Pe(lo(de,oe))))}e.querySelectorAll("[data-map-zoom]").forEach(ne=>ne.onclick=()=>K(Number(ne.dataset.mapZoom)));let re;w.addEventListener("pointerdown",ne=>{!pe||ne.button!==0||ne.target.closest("button,a")||(w.setPointerCapture(ne.pointerId),re={id:ne.pointerId,x:ne.clientX,y:ne.clientY,start:{...oe},moved:!1})}),w.addEventListener("pointermove",ne=>{if(!re||ne.pointerId!==re.id)return;const Re=ne.clientX-re.x,xe=ne.clientY-re.y;Math.abs(Re)+Math.abs(xe)>4&&(re.moved=!0),re.moved&&(oe={x:re.start.x-Re/_,y:re.start.y-xe/ce},X())}),w.addEventListener("pointercancel",()=>{re=void 0}),w.addEventListener("pointerup",ne=>{if(!re||ne.pointerId!==re.id||!de||!pe)return;const Re=re;if(re=void 0,Re.moved){if(!de.extentLabel){const Ge={x:Re.start.x-(ne.clientX-Re.x)/_,y:Re.start.y-(ne.clientY-Re.y)/ce};Pe(lo(de,Ge))}return}const xe=w.getBoundingClientRect();fe(lo(de,{x:C((ne.clientX-xe.left-He)/_,0,1),y:C((ne.clientY-xe.top-W)/ce,0,1)}),"map")}),w.addEventListener("keydown",ne=>{if(ne.target!==w||!de||!pe)return;if(ne.key==="Enter"||ne.key===" "){ne.preventDefault(),t.pending?b("[data-map-confirm]").focus():fe(lo(de,oe),"map");return}const Re=+(ne.key==="ArrowRight")-+(ne.key==="ArrowLeft"),xe=+(ne.key==="ArrowDown")-+(ne.key==="ArrowUp");if(Re||xe){ne.preventDefault();const Ge=t.pending??Q(),Ne=Ge?.crs===de.crs?go(de,Ge):oe,Te={x:C(Ne.x+Re*12/_,0,1),y:C(Ne.y+xe*12/ce,0,1)};oe=Te,fe(lo(de,Te),"map")}else(ne.key==="+"||ne.key==="-")&&(ne.preventDefault(),K(ne.key==="+"?1:-1))}),e.addEventListener("keydown",ne=>{G||ne.isComposing||ne.keyCode===229||ne.key!=="Escape"||c.hidden&&!t.open||(ne.preventDefault(),ne.stopPropagation(),c.hidden?J(!0):Z())});const Xe=new ResizeObserver(X);return Xe.observe(w),i.addEventListener("abort",()=>{Z(),le?.abort(),me?.abort(),Xe.disconnect()},{once:!0}),t.open?Je():be(),{regionChanged:se}}const dc={cards:"卡片",list:"列表",map:"地图"};function Cl(e,t,a,o=""){const s=e==="项目",l=!s&&a==="map"?"cards":a;return`<section class="pacom-project-directory dep-project-directory" data-object-directory="${e}" aria-label="可访问${e}">
    <header><h3 class="pacom-section-title">${e} <span data-dir-count>${t.length}</span></h3>${o}</header>
    <div class="dep-directory-tools"><label class="dep-directory-search">${Ce("search",16)}
      <input class="pacom-input" name="directorySearch" type="search" aria-label="搜索${e}" placeholder="搜索${e}"></label>
      <select class="pacom-select" name="directorySort" aria-label="${e}排序"><option value="default">默认排序</option><option value="name">名称升序</option><option value="reverse">名称降序</option></select>
      <div class="pacom-tabs" role="tablist" aria-label="${e}显示方式">${(s?["cards","list","map"]:["cards","list"]).map(i=>`<button type="button" class="pacom-tab" role="tab" id="dir-${i}" aria-controls="dir-results" aria-selected="${i===l}" tabindex="${i===l?0:-1}" data-directory-mode="${i}">${dc[i]}</button>`).join("")}</div>
    </div><div id="dir-results" role="tabpanel" aria-labelledby="dir-${l}"><div data-directory-map hidden>
      <p class="pacom-row-sub" role="status"></p><figure hidden><img alt="项目位置底图"><div data-directory-pins></div><figcaption class="reg-map-attribution"></figcaption></figure><div data-colocated hidden></div></div>
      <div class="dep-project-grid">${t.map(i=>`<article data-directory-entry="${n(i.id)}" data-name="${n(i.name)}" data-search="${n(i.search)}">${i.html}</article>`).join("")}</div>
      <p class="pacom-row-sub" data-dir-empty hidden>没有匹配的${e}。</p></div></section>`}function pc(e,t,a,o,s){const l=[...e.querySelectorAll("[data-directory-mode]")],i=e.querySelector(".dep-project-grid"),p=e.querySelector("[role=tabpanel]"),b=e.querySelector("[name=directorySearch]"),f=e.querySelector("[name=directorySort]"),c=e.querySelector("[data-directory-map]"),v=c.querySelector("figure"),w=c.querySelector("[role=status]"),g=[...i.querySelectorAll("[data-directory-entry]")],I=new Map(a.map(ue=>[ue.id,ue])),S=new Intl.Collator("zh-CN",{numeric:!0}),h=c.querySelector("[data-colocated]");let d;const $=ue=>ue.dataset.directoryEntry,G=ue=>ue.querySelector("[data-global-space-pick],[data-drill-building]"),Q=ue=>!!ue?.location?.confirmed&&ko(ue.location)&&Yn(ue.location.crs);async function de(ue){if(d?.abort(),h.hidden=!0,h.replaceChildren(),v.hidden=!0,w.textContent="",t.mode!=="map"||!ue.length)return;const ie=ue.map(le=>I.get($(le))).filter(le=>Q(le));if(!ie.length||!s){w.textContent=ie.length?"地图服务暂不可用，可从下方目录进入项目。":"当前项目均无已确认的可用位置，可从下方目录进入。";return}const T=ie.find(le=>le.id===t.selectedId)??ie[0],ge=d=new AbortController;w.textContent="正在读取地图…";try{const le=await s.frame({center:T.location,city:T.city,province:T.province},ge.signal);if(ge.signal.aborted)return;const me=new Image;if(me.alt="项目位置底图",me.src=Js(le),await me.decode(),ge.signal.aborted)return;const oe=c.querySelector("[data-directory-pins]");oe.replaceChildren();const ze=new Map;for(const W of ie.filter(_=>Ba(le,_.location))){const _=[W.location.lng,W.location.lat].join(",");ze.set(_,[...ze.get(_)??[],W])}let He=0;for(const W of ze.values()){const _=W[0],ce=go(le,_.location),C=document.createElement("button");C.type="button",C.className="dep-directory-pin",C.textContent=W.length===1?_.name:`${W.length} 个项目`,C.setAttribute("aria-label",W.map(q=>q.name).join("、")),C.style.left=`${ce.x*100}%`,C.style.top=`${ce.y*100}%`,C.onclick=()=>{const q=ue.find(Z=>$(Z)===_.id);if(q)if(W.length===1)G(q).click();else{const Z=document.createElement("span");Z.setAttribute("role","heading"),Z.setAttribute("aria-level","4"),Z.textContent="同一位置的项目",h.replaceChildren(Z);for(const X of W){const be=document.createElement("button");be.type="button",be.className="pacom-btn",be.textContent=X.name,be.onclick=()=>G(ue.find(Pe=>$(Pe)===X.id)).click(),h.append(be)}h.hidden=!1,h.onkeydown=X=>{X.key==="Escape"&&(X.preventDefault(),h.hidden=!0,C.focus())},h.querySelector("button")?.focus()}},oe.append(C),He+=W.length}v.querySelector("img").replaceWith(me),Qs(v.querySelector("figcaption"),le),v.hidden=!1,w.textContent=`此图显示 ${He} / ${ue.length} 个项目。`+(He<ue.length?"其余项目可在下方查看，定位仅使用底图支持的已确认坐标。":"")}catch{ge.signal.aborted||(w.textContent="地图读取失败，可重新定位或切换视图重试。")}}function pe(){const ue=l.find(me=>me.dataset.directoryMode===t.mode)??l[0];t.mode=ue.dataset.directoryMode;for(const me of l)me.setAttribute("aria-selected",String(me===ue)),me.tabIndex=me===ue?0:-1;Gn(e),p.setAttribute("aria-labelledby",ue.id),e.dataset.mode=t.mode;const ie=t.query.trim().toLocaleLowerCase(),T=[...g];t.sort!=="default"&&T.sort((me,oe)=>S.compare(me.dataset.name,oe.dataset.name)*(t.sort==="reverse"?-1:1));const ge=T.filter(me=>me.dataset.search.toLocaleLowerCase().includes(ie)),le=new Set(ge);for(const me of T)me.hidden=!le.has(me),me.toggleAttribute("data-directory-current",$(me)===t.selectedId),i.append(me);c.hidden=t.mode!=="map",e.querySelector("[data-dir-count]").textContent=ie?`${ge.length} / ${g.length}`:String(g.length),e.querySelector("[data-dir-empty]").hidden=!!ge.length,de(ge)}b.value=t.query,f.value=t.sort,b.oninput=()=>{t.query=b.value,o(),pe()},f.onchange=()=>{t.sort=f.value,o(),pe()};for(const ue of l)ue.onclick=()=>{t.mode=ue.dataset.directoryMode,o(),pe()};for(const ue of g){const ie=$(ue);if(G(ue).addEventListener("click",()=>{t.selectedId=ie,t.scrollTop=e.closest("#deployment-content")?.scrollTop,o()},{capture:!0}),s&&Q(I.get(ie))){const T=document.createElement("button");T.type="button",T.className="pacom-btn dep-directory-locate",T.textContent="地图定位",T.setAttribute("aria-label",`定位${ue.dataset.name}`),T.onclick=()=>{t.selectedId=ie,o(),pe(),c.scrollIntoView({block:"nearest"})},ue.append(T)}}return pe(),()=>d?.abort()}const ql=`<svg class="logo" role="img" aria-label="PACOM" xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 220 50">
  <defs><style>.st0{fill:var(--pacom-brand);}</style></defs>
  <path class="st0" d="M45,17C45,7.61,37.39,0,28,0H0l5,10h23c3.87,0,7,3.13,7,7s-3.13,7-7,7H0v26h10v-16h18c9.39,0,17-7.61,17-17Z"/>
  <polygon class="st0" points="32.25 50 43.66 50 59.75 20.75 75.84 50 87.25 50 59.75 0 32.25 50"/>
  <polygon class="st0" points="208.59 0 192.5 29.25 176.41 0 165 0 192.5 50 210 18.18 210 50 220 50 220 0 208.59 0"/>
  <path class="st0" d="M146.75,0c-13.81,0-25,11.19-25,25s11.19,25,25,25,25-11.19,25-25S160.56,0,146.75,0ZM146.75,40c-8.28,0-15-6.72-15-15s6.72-15,15-15,15,6.72,15,15-6.72,15-15,15Z"/>
  <path class="st0" d="M105.25,40c-8.28,0-15-6.72-15-15s6.72-15,15-15c6.06,0,11.44,2.36,14.81,6.01,1.16-3.28,2.94-6.26,5.19-8.82-5.15-4.45-12.21-7.19-20-7.19-13.81,0-25,11.19-25,25s11.19,25,25,25c7.79,0,14.85-2.74,20-7.19-2.25-2.56-4.03-5.54-5.19-8.82-3.37,3.65-8.75,6.01-14.81,6.01Z"/>
</svg>`,Qa='<svg viewBox="0 0 24 24" aria-hidden="true"><g transform="translate(0 -1.5)"><path d="M2 8a10.6 10.6 0 0 0 20 0"/><path d="m4 15 1.7-2"/><path d="m20 15-1.7-2"/><path d="m9 18 .7-3.2"/><path d="m15 18-.7-3.2"/></g></svg>',en='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',uc='<svg class="ic ws-info-icon" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true"><path d="M13 7.5a1 1 0 1 0-2 0 1 1 0 0 0 2 0Z"/><path fill-rule="evenodd" d="M21.75 12a9.75 9.75 0 1 1-19.5 0 9.75 9.75 0 0 1 19.5 0Zm-1.5 0a8.25 8.25 0 1 0-16.5 0 8.25 8.25 0 0 0 16.5 0Zm-9 4.5V11a.75.75 0 0 1 1.5 0v5.5a.75.75 0 0 1-1.5 0Z"/></svg>',Xa='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',po='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',bo='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',mc='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',fc='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',Ci='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/></svg>',qi='<svg class="au-sel-caret" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',Ai='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',xo=Ce("x",16),Al=Ce("check",14),vc="北京市:北京市;天津市:天津市;河北省:石家庄市,唐山市,秦皇岛市,邯郸市,邢台市,保定市,张家口市,承德市,沧州市,廊坊市,衡水市;山西省:太原市,大同市,阳泉市,长治市,晋城市,朔州市,晋中市,运城市,忻州市,临汾市,吕梁市;内蒙古自治区:呼和浩特市,包头市,乌海市,赤峰市,通辽市,鄂尔多斯市,呼伦贝尔市,巴彦淖尔市,乌兰察布市,兴安盟,锡林郭勒盟,阿拉善盟;辽宁省:沈阳市,大连市,鞍山市,抚顺市,本溪市,丹东市,锦州市,营口市,阜新市,辽阳市,盘锦市,铁岭市,朝阳市,葫芦岛市;吉林省:长春市,吉林市,四平市,辽源市,通化市,白山市,松原市,白城市,延边朝鲜族自治州;黑龙江省:哈尔滨市,齐齐哈尔市,鸡西市,鹤岗市,双鸭山市,大庆市,伊春市,佳木斯市,七台河市,牡丹江市,黑河市,绥化市,大兴安岭地区;上海市:上海市;江苏省:南京市,无锡市,徐州市,常州市,苏州市,南通市,连云港市,淮安市,盐城市,扬州市,镇江市,泰州市,宿迁市;浙江省:杭州市,宁波市,温州市,嘉兴市,湖州市,绍兴市,金华市,衢州市,舟山市,台州市,丽水市;安徽省:合肥市,芜湖市,蚌埠市,淮南市,马鞍山市,淮北市,铜陵市,安庆市,黄山市,滁州市,阜阳市,宿州市,六安市,亳州市,池州市,宣城市;福建省:福州市,厦门市,莆田市,三明市,泉州市,漳州市,南平市,龙岩市,宁德市;江西省:南昌市,景德镇市,萍乡市,九江市,新余市,鹰潭市,赣州市,吉安市,宜春市,抚州市,上饶市;山东省:济南市,青岛市,淄博市,枣庄市,东营市,烟台市,潍坊市,济宁市,泰安市,威海市,日照市,临沂市,德州市,聊城市,滨州市,菏泽市;河南省:郑州市,开封市,洛阳市,平顶山市,安阳市,鹤壁市,新乡市,焦作市,濮阳市,许昌市,漯河市,三门峡市,南阳市,商丘市,信阳市,周口市,驻马店市,济源市;湖北省:武汉市,黄石市,十堰市,宜昌市,襄阳市,鄂州市,荆门市,孝感市,荆州市,黄冈市,咸宁市,随州市,恩施土家族苗族自治州,仙桃市,潜江市,天门市,神农架林区;湖南省:长沙市,株洲市,湘潭市,衡阳市,邵阳市,岳阳市,常德市,张家界市,益阳市,郴州市,永州市,怀化市,娄底市,湘西土家族苗族自治州;广东省:广州市,韶关市,深圳市,珠海市,汕头市,佛山市,江门市,湛江市,茂名市,肇庆市,惠州市,梅州市,汕尾市,河源市,阳江市,清远市,东莞市,中山市,潮州市,揭阳市,云浮市;广西壮族自治区:南宁市,柳州市,桂林市,梧州市,北海市,防城港市,钦州市,贵港市,玉林市,百色市,贺州市,河池市,来宾市,崇左市;海南省:海口市,三亚市,三沙市,儋州市,五指山市,琼海市,文昌市,万宁市,东方市,定安县,屯昌县,澄迈县,临高县,白沙黎族自治县,昌江黎族自治县,乐东黎族自治县,陵水黎族自治县,保亭黎族苗族自治县,琼中黎族苗族自治县;重庆市:重庆市;四川省:成都市,自贡市,攀枝花市,泸州市,德阳市,绵阳市,广元市,遂宁市,内江市,乐山市,南充市,眉山市,宜宾市,广安市,达州市,雅安市,巴中市,资阳市,阿坝藏族羌族自治州,甘孜藏族自治州,凉山彝族自治州;贵州省:贵阳市,六盘水市,遵义市,安顺市,毕节市,铜仁市,黔西南布依族苗族自治州,黔东南苗族侗族自治州,黔南布依族苗族自治州;云南省:昆明市,曲靖市,玉溪市,保山市,昭通市,丽江市,普洱市,临沧市,楚雄彝族自治州,红河哈尼族彝族自治州,文山壮族苗族自治州,西双版纳傣族自治州,大理白族自治州,德宏傣族景颇族自治州,怒江傈僳族自治州,迪庆藏族自治州;西藏自治区:拉萨市,日喀则市,昌都市,林芝市,山南市,那曲市,阿里地区;陕西省:西安市,铜川市,宝鸡市,咸阳市,渭南市,延安市,汉中市,榆林市,安康市,商洛市;甘肃省:兰州市,嘉峪关市,金昌市,白银市,天水市,武威市,张掖市,平凉市,酒泉市,庆阳市,定西市,陇南市,临夏回族自治州,甘南藏族自治州;青海省:西宁市,海东市,海北藏族自治州,黄南藏族自治州,海南藏族自治州,果洛藏族自治州,玉树藏族自治州,海西蒙古族自治州;宁夏回族自治区:银川市,石嘴山市,吴忠市,固原市,中卫市;新疆维吾尔自治区:乌鲁木齐市,克拉玛依市,吐鲁番市,哈密市,昌吉回族自治州,博尔塔拉蒙古自治州,巴音郭楞蒙古自治州,阿克苏地区,克孜勒苏柯尔克孜自治州,喀什地区,和田地区,伊犁哈萨克自治州,塔城地区,阿勒泰地区,石河子市,阿拉尔市,图木舒克市,五家渠市,北屯市,铁门关市,双河市,可克达拉市,昆玉市,胡杨河市,新星市,白杨市;台湾省:台北市,新北市,桃园市,台中市,台南市,高雄市,基隆市,新竹市,嘉义市,新竹县,苗栗县,彰化县,南投县,云林县,嘉义县,屏东县,宜兰县,花莲县,台东县,澎湖县;香港特别行政区:香港特别行政区;澳门特别行政区:澳门特别行政区",Ml=vc.split(";").map(e=>{const[t="",a=""]=e.split(":");return[t,a.split(",")]});function Mi(e){return Ml.find(([t])=>t===e)?.[1]??[]}const gc=[["+852",8],["+853",8],["+65",8],["+886",9],["+44",10]];function Ca(e){return Array.from(String(e??"")).length}function Dt(e){return String(e||"").replace(/[\uFF01-\uFF5E]/g,t=>String.fromCharCode(t.charCodeAt(0)-65248)).replace(/\u3000/g," ").trim()}function Vn(e){const t=Dt(e);if(t.length>254||/\s/.test(t))return!1;const a=t.split("@");if(a.length!==2)return!1;const[o,s]=a;if(!o||!s||o.length>64||!s.includes("."))return!1;const l=/^[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+(?:\.[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+)*$/u.test(o),i=s.split(".").every(p=>/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(p));return l&&i}function ms(e){const t=Dt(e);if(!t)return"";if(t.includes("@"))return Vn(t)?"email":"bad";const a=t.replace(/[\s\-()]/g,"");if(/^1[3-9]\d{9}$/.test(a))return"cn";if(!/^\+[1-9]\d{7,14}$/.test(a)||a.startsWith("+1")&&!/^\+1\d{10}$/.test(a)||a.startsWith("+86")&&!/^\+861[3-9]\d{9}$/.test(a))return"bad";const o=gc.find(([s])=>a.startsWith(s));return o&&a.length-o[0].length!==o[1]?"bad":"phone"}function Ya(e){const t=Dt(e);if(!t)return"请输入有效的手机号码";const a=ms(t);if(a==="cn"||a==="phone")return"";const o=t.replace(/[\s\-()]/g,"");return/^\d{8,10}$/.test(o)?"非中国大陆号码请包含国家或地区区号，如 +852 9123 4567。":"请输入有效的手机号码"}function Xo(e){const t=Dt(e);if(!t)return"请输入电子邮箱或手机号码";const a=ms(t);if(a==="email"||a==="cn"||a==="phone")return"";if(t.includes("@"))return"请输入有效的电子邮箱";const o=t.replace(/[\s\-()]/g,"");return/^\d{8,10}$/.test(o)?"非中国大陆号码请包含国家或地区区号，如 +852 9123 4567。":"请输入有效的电子邮箱或手机号码"}function Ja(e){const t=Dt(e);if(!t)return"";if(t.includes("@"))return Vn(t)?t.replace(/^([^@])[^@]*(@.+)$/,"$1•••$2"):"••••";const a=t.replace(/[\s\-()]/g,""),o=/^(?:(\+86|0086))?(1\d{10})$/.exec(a);return o?`${o[1]?"+86 ":""}${o[2].slice(0,3)} •••• ${o[2].slice(-4)}`:ms(t)==="phone"?`${a.slice(0,4)} •••• ${a.slice(-4)}`:"••••"}function Fi(e){return e.replace(/\D/g,"").slice(0,9).replace(/(\d{3})(?=\d)/g,"$1 ")}function _i(e){const t=Dt(e),a=t.replace(/[\s-]/g,"");return/^1[3-9]\d{9}$/.test(a)?`${a.slice(0,3)} ${a.slice(3,7)} ${a.slice(7)}`:t}const Vs=["至少 8 个字符","至少一个字母（a-z 或 A-Z）","至少一个数字（0-9）","至少一个符号，如 ! @ # $ %"],bc="!@#$%^&*()_-+={}[]|\\:;\"'<>,.?/~`";function Hs(e){if(!e)return"请设置密码";const t=Ca(e);if(t<8)return"密码至少需要 8 个字符";if(t>64)return"密码不能超过 64 个字符";const a=e.normalize("NFKC"),o=/[A-Za-z]/.test(a),s=/[0-9]/.test(a),l=Array.from(e).some(i=>bc.includes(i));return!o||!s||!l?"密码需要包含字母、数字和英文符号":""}function Fl(){return"https://docs.pacom.cn".trim()}function Di(e){const t=Fl(),a=t.replace(/\/+$/,""),o=p=>e?`<label class="au-consent-label" for="${n(e)}">${p}</label>`:p,s=(p,b)=>b?`<a class="au-consent-link" href="${n(b)}" target="_blank" rel="noopener noreferrer">${p}</a>`:o(`《${p}》`),l="".trim()||t&&`${a}/policies/cookies-notice/privacy-notice`,i="".trim()||t&&`${a}/policies/terms-of-use`;return s("隐私保护声明",l)+o("和")+s("使用条款",i)}function _l(){const e=Fl();return`
    <footer class="au-foot" aria-label="版权、法律与联系信息">
      <span class="au-copyright">© 2026 广州天环智能技术有限公司</span>
      <div class="au-foot-links">
        ${e?`<a href="${n(e)}" target="_blank" rel="noopener noreferrer">隐私和法律</a>`:""}
        <button type="button" data-act="open-contact">联系我们</button>
      </div>
    </footer>
  `}function Dl(e){return`
    <div class="au-account-scrim" data-role="modal-scrim">
      <section class="au-account-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
        <div class="dh">
          <h2 id="au-dlg-title">联系我们</h2>
          <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${xo}</button>
        </div>
        <div class="db">
          <p class="au-dlead">如需账户协助、机构开通或现场部署技术支持，请通过官方支持邮箱联系 PACOM 团队。</p>
          <div class="au-contact-card">
            <div class="au-contact-main">
              <span class="au-contact-icon" aria-hidden="true">${mc}</span>
              <div class="au-contact-meta">
                <span class="au-contact-label">支持邮箱</span>
                <span class="au-contact-value">support@pacom.cn</span>
              </div>
            </div>
            <button type="button" class="au-copy-btn " data-act="copy-support" aria-label="复制支持邮箱">
              ${`${bo}<span>复制</span>`}
            </button>
          </div>
          <p class="au-contact-note">工作日 09:00–18:00 响应</p>
        </div>
        <div class="df">
          <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">关闭</button>
          <a class="au-dlg-btn au-dlg-btn--primary" href="mailto:support@pacom.cn">${fc}<span>发送邮件</span></a>
        </div>
      </section>
    </div>
  `}function Nn(e,t,a){const o=a.length>1?a.map(s=>`<span class="au-info-l au-info-li">${n(s)}</span>`).join(""):n(a[0]??"");return`
    <span class="au-field-info-wrap">
      <button type="button" class="au-field-info-trigger" data-info-trigger="${n(e)}" aria-label="${n(t)}" aria-expanded="false" aria-haspopup="dialog" aria-controls="${n(e)}">
        ${uc}
      </button>
      <span id="${n(e)}" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="${n(t)}" hidden>
        <span class="ws-info-text">${o}</span>
      </span>
    </span>
  `}function zl(){let e=null,t=null,a=null,o=null;function s(){if(!e||!t||t.hidden)return;if(!document.contains(e)){i(!1);return}const v=e.getBoundingClientRect(),w=t.getBoundingClientRect(),g=12,I=4;let S="top",h=v.top-w.height-I;h<g&&(S="bottom",h=v.bottom+I);let d=v.left+v.width/2-w.width/2;d=Math.max(g,Math.min(d,window.innerWidth-w.width-g)),t.dataset.side=S,t.style.top=`${Math.round(h)}px`,t.style.left=`${Math.round(d)}px`}function l(){t&&(a&&document.contains(a)?o&&o.parentNode===a?a.insertBefore(t,o):a.appendChild(t):t.parentNode===document.body&&t.remove(),a=null,o=null)}function i(v=!1){const w=e;e&&e.setAttribute("aria-expanded","false"),t&&(t.hidden=!0,l()),e=null,t=null,v&&w&&document.contains(w)&&w.focus({preventScroll:!0})}function p(v){const w=v.dataset.infoTrigger;if(!w)return;const g=document.getElementById(w);if(g){if(e===v&&!g.hidden){i(!1);return}i(!1),e=v,t=g,a=g.parentNode,o=g.nextSibling,g.parentNode!==document.body&&document.body.appendChild(g),v.setAttribute("aria-expanded","true"),g.hidden=!1,s()}}function b(v){if(!t||t.hidden)return;const w=v.target;w&&(t.contains(w)||e?.contains(w))||i(!1)}function f(v){v.key==="Escape"&&t&&!t.hidden&&(v.preventDefault(),v.stopPropagation(),i(!0))}function c(){s()}return document.addEventListener("pointerdown",b,!0),document.addEventListener("keydown",f,!0),window.addEventListener("resize",c),window.addEventListener("scroll",c,!0),{bind(v){v.querySelectorAll("[data-info-trigger]").forEach(w=>{w.dataset.infoBound!=="1"&&(w.dataset.infoBound="1",w.addEventListener("click",g=>{g.preventDefault(),p(w)}))})},close:i,isOpen:()=>!!(t&&!t.hidden),destroy(){i(!1),document.removeEventListener("pointerdown",b,!0),document.removeEventListener("keydown",f,!0),window.removeEventListener("resize",c),window.removeEventListener("scroll",c,!0)}}}function Tl(e){e.querySelectorAll("[data-space-resize]").forEach(t=>{t.dataset.resizeBound!=="1"&&(t.dataset.resizeBound="1",t.addEventListener("pointerdown",a=>{if(t.disabled)return;const o=t.dataset.spaceResize,s=o?document.getElementById(o):null;if(!(s instanceof HTMLTextAreaElement)||s.disabled)return;a.preventDefault();const l=a.clientY,i=s.getBoundingClientRect().height,p=parseFloat(getComputedStyle(s).minHeight)||72;try{t.setPointerCapture(a.pointerId)}catch{}const b=c=>{s.style.height=`${Math.max(p,Math.round(i+c.clientY-l))}px`},f=()=>{t.removeEventListener("pointermove",b),t.removeEventListener("pointerup",f),t.removeEventListener("pointercancel",f)};t.addEventListener("pointermove",b),t.addEventListener("pointerup",f),t.addEventListener("pointercancel",f)}),t.addEventListener("keydown",a=>{if(t.disabled||a.key!=="ArrowUp"&&a.key!=="ArrowDown")return;const o=t.dataset.spaceResize,s=o?document.getElementById(o):null;if(!(s instanceof HTMLTextAreaElement)||s.disabled)return;a.preventDefault();const l=parseFloat(getComputedStyle(s).minHeight)||72,i=Math.max(l,Math.round(s.getBoundingClientRect().height+(a.key==="ArrowDown"?16:-16)));s.style.height=`${i}px`}))})}function Rl(e){const t=e.querySelector(".au-split"),a=e.querySelector(".au-left");if(!t||!a)return()=>{};const o=()=>{const i=a.scrollHeight-a.clientHeight-a.scrollTop;t.classList.toggle("has-scroll-more",i>6)};a.addEventListener("scroll",o,{passive:!0}),window.addEventListener("resize",o);const s=typeof ResizeObserver<"u"?new ResizeObserver(o):null;if(s){s.observe(a);const i=a.querySelector(".au-center");i&&s.observe(i)}o();const l=window.requestAnimationFrame(o);return()=>{window.cancelAnimationFrame(l),a.removeEventListener("scroll",o),window.removeEventListener("resize",o),s?.disconnect()}}function Bl(e,t="support@pacom.cn"){const a=e.querySelector('[data-act="copy-support"]');if(!a)return()=>{};let o=null;const s=()=>{navigator.clipboard?.writeText&&navigator.clipboard.writeText(t).catch(()=>{}),a.classList.add("is-copied"),a.innerHTML=`${Al}<span>已复制</span>`,o!==null&&window.clearTimeout(o),o=window.setTimeout(()=>{o=null,document.contains(a)&&(a.classList.remove("is-copied"),a.innerHTML=`${bo}<span>复制</span>`)},1800)};return a.addEventListener("click",s),()=>{a.removeEventListener("click",s),o!==null&&(window.clearTimeout(o),o=null)}}function Pl(e){if(!e)return()=>{};const t='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',a=o=>{if(o.key!=="Tab")return;const s=Array.from(e.querySelectorAll(t)).filter(b=>!b.closest("[hidden]")&&b.offsetParent!==null);if(s.length===0){o.preventDefault(),e.focus();return}const l=s[0],i=s[s.length-1],p=document.activeElement;o.shiftKey?(!p||p===l||!e.contains(p))&&(o.preventDefault(),i.focus()):(!p||p===i||!e.contains(p))&&(o.preventDefault(),l.focus())};return e.addEventListener("keydown",a),()=>{e.removeEventListener("keydown",a)}}const rs={北京市:["北京市"],天津市:["天津市"],河北省:["石家庄市","唐山市","秦皇岛市","邯郸市","邢台市","保定市","张家口市","承德市","沧州市","廊坊市","衡水市"],山西省:["太原市","大同市","阳泉市","长治市","晋城市","朔州市","晋中市","运城市","忻州市","临汾市","吕梁市"],内蒙古自治区:["呼和浩特市","包头市","乌海市","赤峰市","通辽市","鄂尔多斯市","呼伦贝尔市","巴彦淖尔市","乌兰察布市","兴安盟","锡林郭勒盟","阿拉善盟"],辽宁省:["沈阳市","大连市","鞍山市","抚顺市","本溪市","丹东市","锦州市","营口市","阜新市","辽阳市","盘锦市","铁岭市","朝阳市","葫芦岛市"],吉林省:["长春市","吉林市","四平市","辽源市","通化市","白山市","松原市","白城市","延边朝鲜族自治州"],黑龙江省:["哈尔滨市","齐齐哈尔市","鸡西市","鹤岗市","双鸭山市","大庆市","伊春市","佳木斯市","七台河市","牡丹江市","黑河市","绥化市","大兴安岭地区"],上海市:["上海市"],江苏省:["南京市","无锡市","徐州市","常州市","苏州市","南通市","连云港市","淮安市","盐城市","扬州市","镇江市","泰州市","宿迁市"],浙江省:["杭州市","宁波市","温州市","嘉兴市","湖州市","绍兴市","金华市","衢州市","舟山市","台州市","丽水市"],安徽省:["合肥市","芜湖市","蚌埠市","淮南市","马鞍山市","淮北市","铜陵市","安庆市","黄山市","滁州市","阜阳市","宿州市","六安市","亳州市","池州市","宣城市"],福建省:["福州市","厦门市","莆田市","三明市","泉州市","漳州市","南平市","龙岩市","宁德市"],江西省:["南昌市","景德镇市","萍乡市","九江市","新余市","鹰潭市","赣州市","吉安市","宜春市","抚州市","上饶市"],山东省:["济南市","青岛市","淄博市","枣庄市","东营市","烟台市","潍坊市","济宁市","泰安市","威海市","日照市","临沂市","德州市","聊城市","滨州市","菏泽市"],河南省:["郑州市","开封市","洛阳市","平顶山市","安阳市","鹤壁市","新乡市","焦作市","濮阳市","许昌市","漯河市","三门峡市","南阳市","商丘市","信阳市","周口市","驻马店市","济源市"],湖北省:["武汉市","黄石市","十堰市","宜昌市","襄阳市","鄂州市","荆门市","孝感市","荆州市","黄冈市","咸宁市","随州市","恩施土家族苗族自治州","仙桃市","潜江市","天门市","神农架林区"],湖南省:["长沙市","株洲市","湘潭市","衡阳市","邵阳市","岳阳市","常德市","张家界市","益阳市","郴州市","永州市","怀化市","娄底市","湘西土家族苗族自治州"],广东省:["广州市","韶关市","深圳市","珠海市","汕头市","佛山市","江门市","湛江市","茂名市","肇庆市","惠州市","梅州市","汕尾市","河源市","阳江市","清远市","东莞市","中山市","潮州市","揭阳市","云浮市"],广西壮族自治区:["南宁市","柳州市","桂林市","梧州市","北海市","防城港市","钦州市","贵港市","玉林市","百色市","贺州市","河池市","来宾市","崇左市"],海南省:["海口市","三亚市","三沙市","儋州市","五指山市","琼海市","文昌市","万宁市","东方市","定安县","屯昌县","澄迈县","临高县","白沙黎族自治县","昌江黎族自治县","乐东黎族自治县","陵水黎族自治县","保亭黎族苗族自治县","琼中黎族苗族自治县"],重庆市:["重庆市"],四川省:["成都市","自贡市","攀枝花市","泸州市","德阳市","绵阳市","广元市","遂宁市","内江市","乐山市","南充市","眉山市","宜宾市","广安市","达州市","雅安市","巴中市","资阳市","阿坝藏族羌族自治州","甘孜藏族自治州","凉山彝族自治州"],贵州省:["贵阳市","六盘水市","遵义市","安顺市","毕节市","铜仁市","黔西南布依族苗族自治州","黔东南苗族侗族自治州","黔南布依族苗族自治州"],云南省:["昆明市","曲靖市","玉溪市","保山市","昭通市","丽江市","普洱市","临沧市","楚雄彝族自治州","红河哈尼族彝族自治州","文山壮族苗族自治州","西双版纳傣族自治州","大理白族自治州","德宏傣族景颇族自治州","怒江傈僳族自治州","迪庆藏族自治州"],西藏自治区:["拉萨市","日喀则市","昌都市","林芝市","山南市","那曲市","阿里地区"],陕西省:["西安市","铜川市","宝鸡市","咸阳市","渭南市","延安市","汉中市","榆林市","安康市","商洛市"],甘肃省:["兰州市","嘉峪关市","金昌市","白银市","天水市","武威市","张掖市","平凉市","酒泉市","庆阳市","定西市","陇南市","临夏回族自治州","甘南藏族自治州"],青海省:["西宁市","海东市","海北藏族自治州","黄南藏族自治州","海南藏族自治州","果洛藏族自治州","玉树藏族自治州","海西蒙古族自治州"],宁夏回族自治区:["银川市","石嘴山市","吴忠市","固原市","中卫市"],新疆维吾尔自治区:["乌鲁木齐市","克拉玛依市","吐鲁番市","哈密市","昌吉回族自治州","博尔塔拉蒙古自治州","巴音郭楞蒙古自治州","阿克苏地区","克孜勒苏柯尔克孜自治州","喀什地区","和田地区","伊犁哈萨克自治州","塔城地区","阿勒泰地区","石河子市","阿拉尔市","图木舒克市","五家渠市","北屯市","铁门关市","双河市","可克达拉市","昆玉市","胡杨河市","新星市","白杨市"],台湾省:["台北市","新北市","桃园市","台中市","台南市","高雄市","基隆市","新竹市","嘉义市","新竹县","苗栗县","彰化县","南投县","云林县","嘉义县","屏东县","宜兰县","花莲县","台东县","澎湖县"],香港特别行政区:["香港特别行政区"],澳门特别行政区:["澳门特别行政区"]},hc=["办公","商业","酒店","医疗","教育","科研","文化体育","住宅","工业","数据中心","混合用途","其他"],Ol={"Asia/Shanghai":"中国标准时间（UTC+08:00）","Asia/Hong_Kong":"香港时间（UTC+08:00）","Asia/Macau":"澳门时间（UTC+08:00）","Asia/Taipei":"台北时间（UTC+08:00）",UTC:"协调世界时（UTC）"},yc=[...new Set([...Object.keys(Ol),...Intl.supportedValuesOf?.("timeZone")??[]])],Nl=e=>Ol[e]??e;function $c(e){return{香港特别行政区:"Asia/Hong_Kong",澳门特别行政区:"Asia/Macau",台湾省:"Asia/Taipei"}[e]??"Asia/Shanghai"}function ba(e,t){return e==="online"?{label:"在线",cls:"pacom-badge--online",dot:"pacom-dot--online"}:e==="degraded"?{label:"信号降级",cls:"pacom-badge--warning",dot:"pacom-dot--warning"}:e==="unknown"?{label:t?"状态未知":"待入网",cls:"pacom-badge--neutral",dot:"pacom-dot--offline"}:{label:"离线",cls:"pacom-badge--critical",dot:"pacom-dot--critical"}}function wc(e){return{spatial:!!(e.createProject&&e.upsertFloor&&e.upsertZone),createBuilding:!!e.createBuildingWithFloors,createDevice:!!e.createDeploymentDevice,manageDevice:!!(e.updateDeploymentDevice&&e.deleteDeploymentDevice),lightMarkers:!!(e.addLightMarker&&e.deleteLightMarker),meshRoles:!!e.updateMeshRole,edgeSync:!!e.syncEdgeGateway,deviceParams:!!(e.getDeviceParams&&e.saveDeviceParams&&e.getFloorCurrentSignature),deviceGroups:!!(e.upsertDeviceGroup&&e.deleteDeviceGroup),floorDocs:!!e.attachFloorDoc,manageDocs:!!(e.deleteFloorDoc&&e.updateFloorDocCategory),manageConnections:!!(e.upsertConnection&&e.deleteConnection),restartEdge:!!e.restartEdgeService,stageSnapshot:!!e.saveDeliveryStageSnapshot,signOffDelivery:!!e.signOffDeliveryBatch,rejectDelivery:!!e.rejectDeliveryBatch,deferredFloors:!!e.toggleFloorDeferred}}function ea(e){return(e instanceof Error?e.message:String(e)).replace(/^\s*(?:400|401|403|404|409|500)\s+[A-Z_]+:\s*/i,"").trim()}const Dn={project_config:{title:"项目配置",subtitle:"管理项目、楼宇、楼层图和功能区。",granularity:"floor"},device_marking:{title:"设备标记",subtitle:"在楼层图上标记设备、灯点和回路，核对安装位置。",granularity:"floor"},device_list:{title:"设备清单",subtitle:"查看当前范围的设备、绑定关系和在线状态。",granularity:"floor"},device_groups:{title:"设备分组",subtitle:"维护端侧蓝牙 Mesh 自治联动组与云端业务分组，支持成员编排与群组试控。",granularity:"floor"},device_network:{title:"设备网络",subtitle:"查看无线蓝牙 Mesh 通信树与业务供能流向，执行网络体检与边缘网关同步。",granularity:"floor"},connections:{title:"系统接入",subtitle:"查看范围内的接入通道、端点和点位映射。",granularity:"floor"},acceptance:{title:"配置进度",subtitle:"核对本期楼层、待处理事项与交付记录。",granularity:"floor"}},Jo={pending:{label:"待测通",cls:"pacom-badge--neutral"},connected:{label:"已连通",cls:"pacom-badge--online"},degraded:{label:"通信降级",cls:"pacom-badge--warning"},disconnected:{label:"已断开",cls:"pacom-badge--critical"}},ho={gateway:"网关 / 适配器",lighting:"照明回路",hvac:"暖通空调",sensor:"环境传感",meter:"智能电表"},Un={lab:"实验区",office:"办公区",meeting:"会议室",corridor:"走廊 / 公区",utility:"机房 / 后勤",outdoor:"露台 / 活动区"},Ws=[{key:"sensor",label:"智能传感器",category:"sensor",defaultProxy:!0,defaultRelay:!1,hint:"建议每层启用 2–3 个 Proxy，空旷 20–30m 按需开 Relay"},{key:"panel_3",label:"三控开关面板",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"建议关闭 Proxy/Relay 防止广播干扰，自动生成回路灯点"},{key:"driver",label:"调光驱动器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"支持亮度调光，自动生成 1 个回路灯点"},{key:"breaker",label:"智能断路器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"用于非调光照明回路改造"},{key:"adapter",label:"蓝牙适配器",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"Mesh 网络收发中心，默认关闭 Proxy/Relay"},{key:"gateway",label:"边缘网关",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"承载云边同步与本地自治"},{key:"repeater",label:"纯中继器",category:"gateway",defaultProxy:!1,defaultRelay:!0,hint:"混凝土墙 / 拐角弱信号区专用中继，默认开启 Relay"},{key:"hvac",label:"空调内机",category:"hvac",defaultProxy:!1,defaultRelay:!1,hint:"经空调网关有线接入，不加入蓝牙 Mesh"},{key:"meter",label:"智能电表",category:"meter",defaultProxy:!1,defaultRelay:!1,hint:"经 485 / 通讯管理机有线接入"}],Ul=[{key:"lab_std",label:"标准实验层",items:[{suffix:"东侧实验区",category:"lab"},{suffix:"西侧实验区",category:"lab"},{suffix:"核心走廊与管井",category:"corridor"}]},{key:"office_std",label:"标准办公层",items:[{suffix:"开放办公区",category:"office"},{suffix:"会议室",category:"meeting"},{suffix:"公共走廊与茶水区",category:"corridor"}]},{key:"lobby_1f",label:"首层大堂",items:[{suffix:"入口大堂与展厅",category:"corridor"},{suffix:"配电与后勤机房",category:"utility"}]},{key:"roof_plant",label:"屋面设备层",items:[{suffix:"空调主机区",category:"utility"},{suffix:"水泵与排风设备区",category:"utility"}]}],Zs=["bacnet_ip","modbus_tcp","modbus_rtu","knx","mqtt","dali"],Sc=new Set(["bacnet_ip","modbus_tcp","modbus_rtu","knx"]);function nn(e){return!(e.category==="hvac"||e.category==="meter"||e.category!=="gateway"&&e.hardwareBinding&&Sc.has(e.hardwareBinding.protocol))}function Vl(e){return`mesh-${e.replace(/[^a-z0-9]/gi,"").slice(-4).toLowerCase()||"01"}`}function No(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面")||t.includes("屋顶")||t.includes("天面"))return 999;const a=t.match(/(-?\d+)/);if(!a)return 0;const o=Number(a[1]);return t.startsWith("B")||t.includes("地下")||t.includes("负")?-Math.abs(o):o}const zi={一:1,二:2,三:3,四:4,五:5,六:6,七:7,八:8,九:9,十:10,十一:11,十二:12,十三:13,十四:14,十五:15,十六:16,十七:17,十八:18,十九:19,二十:20,二十一:21,二十二:22,二十三:23,二十四:24,二十五:25},Gs={mesh_auto:["灯光联动组（传感-面板）","调光器群控组"],cloud_biz:["空调业务组","行政 / 标牌管控组","跨区综合管控组"]},xc=["竣工图纸","回路图纸","点位清单","设备手册","调试记录","其他资料"];function kc(e){const t=e.toLowerCase();return t.endsWith(".xlsx")||t.endsWith(".xls")||t.endsWith(".csv")?"点位清单":t.endsWith(".doc")||t.endsWith(".docx")?"设备手册":t.endsWith(".dwg")||t.endsWith(".dxf")||t.endsWith(".png")||t.endsWith(".jpg")||t.endsWith(".jpeg")||t.endsWith(".webp")?"竣工图纸":t.endsWith(".pdf")?t.includes("手册")||t.includes("维保")?"设备手册":t.includes("回路")?"回路图纸":"竣工图纸":"其他资料"}function zn(e){const a=e.trim().replace(/\.[a-z0-9]{1,6}$/i,""),o=a.toUpperCase();if(/(?:^|[^A-Z0-9])(RF|ROOF)(?:[^A-Z0-9]|$)/.test(o)||/屋面|屋顶|天面/.test(a))return"RF";const s=o.match(/(?:^|[^A-Z0-9])B0*(\d+)F?(?:[^A-Z0-9]|$)/);if(s)return`B${Number(s[1])}`;const l=a.match(/(?:地下|负)(0*\d+|[一二三四五六七八九十]+)(?:层|楼)?/);if(l){const f=/^\d+$/.test(l[1])?Number(l[1]):zi[l[1]];if(f)return`B${f}`}if(/首层|一层/.test(a))return"1F";const i=o.match(/(?:^|[^A-Z0-9])0*(\d+)F(?:[^A-Z0-9]|$)/);if(i)return`${Number(i[1])}F`;const p=o.match(/(?:^|[^A-Z0-9])F0*(\d+)(?:[^A-Z0-9]|$)/);if(p)return`${Number(p[1])}F`;const b=a.match(/(0*\d+|[一二三四五六七八九十]+)(?:层|楼)/);if(b){const f=/^\d+$/.test(b[1])?Number(b[1]):zi[b[1]];if(f)return`${f}F`}return null}function Hl(e){return new Promise((t,a)=>{const o=new FileReader;o.onload=()=>typeof o.result=="string"?t(o.result):a(new Error("无法读取图片内容")),o.onerror=()=>a(new Error(`读取文件「${e.name}」失败`)),o.readAsDataURL(e)})}async function Qo(e,t=1600,a=.82){if(!e.size||e.type&&!e.type.startsWith("image/"))throw new Error("请选择有效的楼层图或图片文件");const o=await Hl(e);return typeof document>"u"?o:new Promise((s,l)=>{const i=new Image;i.onload=()=>{if(!i.naturalWidth||!i.naturalHeight){l(new Error("图片无法解码，请重新选择文件"));return}if(e.size<140*1024){s(o);return}try{const p=Math.min(1,t/Math.max(i.naturalWidth||1,i.naturalHeight||1)),b=Math.max(1,Math.round(i.naturalWidth*p)),f=Math.max(1,Math.round(i.naturalHeight*p)),c=document.createElement("canvas");c.width=b,c.height=f;const v=c.getContext("2d");if(!v){s(o);return}v.drawImage(i,0,0,b,f);const w=c.toDataURL("image/webp",a);s(w.length>0&&w.length<o.length?w:o)}catch{s(o)}},i.onerror=()=>l(new Error("图片无法解码，请移除后重新选择文件")),i.src=o})}function Ti(e){const t=e.name.match(/\b((?:FCU|VAV|AHU|PAU|GW|AP|SW|DM)-\d+)\b/i);if(t?.[1])return t[1].toUpperCase();const a=e.name.replace(/^[A-Z]?\d+F\s*|[A-Z]?RF\s*|[A-Z]?B\d+\s*/i,"").trim()||e.name.trim();return a.length>9?`${a.slice(0,8)}…`:a}function Wl(e,t,a){return e.status!=="frozen"?!1:!e.deviceCount||e.verifiedCount!==e.deviceCount||!t?!0:t.snapshotSource==="legacy_missing"||!t.configSignature||!t.fttPassedAt||!Sr(t.devices,e.deviceCount,a)}function Ic(e,t){if(t.status!=="frozen")return!1;if(e.buildingDeliveries.some(l=>l.floorId===t.floorId&&l.id!==t.id&&l.status!=="draft"&&l.frozenAt>t.frozenAt)||e.planChangeAlerts[t.floorId]||e.edgeSyncByFloor[t.floorId]?.dirty)return!0;const o=e.deliverySnapshotMetaMap[t.id],s=e.floorCurrentSignatures[t.floorId];return!!(o&&o.snapshotSource!=="legacy_missing"&&s&&o.configSignature!==s)}function ei(e,t){const a=e.floorCurrentSignatures[t];if(!a||e.floorGateReadErrors?.[t]||e.planChangeAlerts[t]||e.edgeSyncByFloor[t]?.dirty)return null;for(const o of e.buildingDeliveries){if(o.floorId!==t||o.status==="draft")continue;const s=e.deliverySnapshotMetaMap[o.id];if(s&&s.snapshotSource!=="legacy_missing"&&s.devices.length>0&&s.configSignature===a&&(o.status==="delivered"||!Wl(o,s,e.isDemoMode?"demo":"live")))return{batch:o,status:o.status==="delivered"?"delivered":"frozen"}}return null}function tn(e,t,a){const o=a??e.deliverySnapshotMetaMap[t.id]??null,s=e.floorCurrentSignatures[t.floorId],l=Ic(e,t)||t.status==="frozen"&&!!(s&&o?.configSignature&&s!==o.configSignature),i=!l&&Wl(t,o,e.isDemoMode?"demo":"live"),p=t.status==="draft"&&!!(o?.rejectedAt||o?.rejectReason),b=ei(e,t.floorId),f=b?.batch.versionTag??"—";if(t.status==="delivered")return{actionLabel:"已交付",badgeLabel:"已交付",badgeCls:"pacom-badge--online",validityLabel:b?.batch.id===t.id?"当前有效（已签收交付）":"历史已交付（后续已有新变更）",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:f};if(t.status==="draft")return{actionLabel:p?"已退回整改":"阶段留档",badgeLabel:p?"已退回":"阶段留档",badgeCls:p?"pacom-badge--critical":"pacom-badge--warning",validityLabel:p?"已退回整改（不可签收）":"施工过程留档（不可签收）",superseded:!1,missingEvidence:!1,isRejected:p,canSignOff:!1,latestEffectiveVersion:f};if(l)return{actionLabel:"已冻结",badgeLabel:"已过期",badgeCls:"pacom-badge--neutral",validityLabel:"已过期（现场已变更或被新版替代）",superseded:!0,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:f};if(i)return{actionLabel:"已冻结",badgeLabel:"缺证据",badgeCls:"pacom-badge--warning",validityLabel:"缺原始证据或核验不完整（仅限查阅）",superseded:!1,missingEvidence:!0,isRejected:!1,canSignOff:!1,latestEffectiveVersion:f};const c=e.tree.floors.find(S=>S.id===t.floorId),v=e.tree.buildings.find(S=>S.id===c?.buildingId),w=e.session.scope,g=!!(s&&o?.configSignature===s&&!e.floorGateReadErrors?.[t.floorId]),I=e.deferredFloorIds.has(t.floorId);return{actionLabel:"已冻结",badgeLabel:g?I?"已暂缓":"待签收":"待核实",badgeCls:"pacom-badge--accent",validityLabel:g?I?"本层已暂缓本期交付":"当前有效（待接收方签收）":"尚未核实当前配置与交付条件，请重新读取",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!!(g&&!I&&w.canReceiveDelivery&&!w.allowedZoneIds?.length&&v?.projectId===t.projectId&&w.allowedProjectIds.includes(t.projectId)&&w.allowedBuildingIds.includes(v.id)&&w.allowedFloorIds.includes(t.floorId)),latestEffectiveVersion:f}}function Zl(e,t,a){const o=a??Wn(e,t);if(o.deviceLoadState==="forbidden")return{label:"无权查看",cls:"pacom-badge--warning",currentVersionTag:"",curDelivery:null};if(o.deviceLoadState==="error")return{label:"读取失败",cls:"pacom-badge--critical",currentVersionTag:"",curDelivery:null};const s=e.buildingDevicesByFloor.get(t)??(t===e.activeFloorId?e.floorDevices:[]),l=o.deferred?null:ei(e,t),i=o.deferred?"本期不纳入":l?.status==="delivered"?"已交付":l?.status==="frozen"?"待签收":o.readyForFormalFreeze?"可正式冻结":o.planAlert?"换图待核对":s.length>0?!o.fttRecord&&!o.syncDirty&&o.placedCount===s.length&&o.boundVerifiedCount===s.length&&o.onlineCount===s.length?"待执行自检":"实施中":"待配置",p=o.deferred?"pacom-badge--neutral":l?.status==="delivered"||o.readyForFormalFreeze?"pacom-badge--online":l?.status==="frozen"?"pacom-badge--accent":s.length>0?"pacom-badge--warning":"pacom-badge--neutral";return{label:i,cls:p,currentVersionTag:l?.batch.versionTag??"",curDelivery:l}}function Wn(e,t){const a=e.tree.floors.find(Q=>Q.id===t),o=e.floorDeviceLoadState?.[t],s=o?.state??"loaded",l=o?.message,i=s==="loaded"?e.buildingDevicesByFloor.get(t)??(t===e.activeFloorId?e.floorDevices:[]):[],p=e.deferredFloorIds.has(t),b=!!a?.plan,f=i.filter(Q=>!!Q.planPoint).length,c=i.filter(Q=>Q.physicalInstalled&&!!Q.hardwareBinding).length,v=i.filter(Q=>Q.connectivity==="online").length,w=e.edgeSyncByFloor[t]??(t===e.activeFloorId?e.edgeSync:void 0),g=!w||w.dirty||!w.lastSyncedAt,I=e.planChangeAlerts[t]??null,S=kn(a),h=e.floorFttRecords[t],d=h?.edgeSyncVersion!=null?h.edgeSyncVersion===w?.version:!!(h?.configSignature&&h.configSignature===e.floorCurrentSignatures?.[t]),$=!g&&!I&&!S&&d&&h?.floorId===t&&h.deviceCount===i.length&&Number.isFinite(Date.parse(h.passedAt))?h:null,G=[];return e.floorCurrentSignatures?.[t]||G.push("尚未读取楼层配置版本"),e.floorGateReadErrors?.[t]&&G.push(e.floorGateReadErrors[t]),e.session.scope.allowedZoneIds?.length&&G.push("全层验收需要完整楼层权限"),p||(s==="forbidden"?G.push(l||"无权查看本层设备（403）"):s==="error"?G.push(l||"设备列表加载失败"):(b||G.push("待上传平面底图"),i.length===0&&G.push("本层尚无登记设备"),i.length>0&&f<i.length&&G.push(`未标记 ${i.length-f} 台`),i.length>0&&c<i.length&&G.push(`待绑定或复核 ${i.length-c} 台`),i.length>0&&v<i.length&&G.push(`待入网或离线 ${i.length-v} 台`),g&&G.push("待同步边缘配置"),I&&G.push("换图后待核对点位"),S&&G.push("管理边界待复核"),a&&e.tree.zones.some(Q=>Q.floorId===t&&Zn(Q,a))&&G.push("功能区轮廓待复核"),i.length>0&&!$&&G.push("尚未通过全层自检（FTT）"))),{hasPlan:b,deviceLoadState:s,deviceLoadError:l,deviceCount:i.length,placedCount:f,boundVerifiedCount:c,onlineCount:v,syncDirty:g,planAlert:I,fttRecord:$,deferred:p,blockers:G,readyForFormalFreeze:!p&&s==="loaded"&&i.length>0&&G.length===0}}function jc(e,t){return(e.pointMappings??[]).map(a=>{const o=t.find(i=>i.id===a.deviceId&&i.projectId===e.projectId&&(!e.floorId||i.floorId===e.floorId)),s=o?.telemetry[a.pointKey],l=!!s&&s.value!=null&&Number.isFinite(Date.parse(s.collectedAt));return{deviceId:o?.id??"",deviceName:o?.name??"设备资料不可用",pointName:s?.label??a.pointKey,value:l?`${s.value}${s.unit?" "+s.unit:""}`:"暂无采样",interval:"",lastSeen:l?s.collectedAt:"",quality:l?s.stale?"delayed":"online":"unknown"}})}function fs(e,t){if(e.managedFloorMode==="selected")return[];const a=new Set(t.map(s=>s.kind==="roof"?"RF":s.kind==="below"?`B${Math.abs(s.level)}`:`${s.level}F`)),o=[];for(let s=1;s<=e.aboveFloors;s+=1){const l=`${s}F`;a.has(l)||o.push({kind:"above",level:s,name:l})}for(let s=1;s<=e.belowFloors;s+=1){const l=`B${s}`;a.has(l)||o.push({kind:"below",level:-s,name:l})}return e.hasRoof&&!a.has("RF")&&o.push({kind:"roof",level:99,name:"RF"}),o}function xn(e,t){return`<button type="button" class="dep-info-btn" data-dep-info="${n(t)}" aria-label="${n(e)}" aria-expanded="false">${Ce("info",14)}</button>`}function Ec(e){const t=e.manual??Yo(e.position.location),a=["CGCS2000","WGS84","GCJ02"];return`<details class="reg-coordinate-editor" data-manual-position ${t.open?"open":""}>
    <summary>手动输入坐标</summary>
    <div class="reg-region">
      <label><span class="reg-label">经度（°）</span><input class="pacom-input" type="number" step="any" min="-180" max="180" name="pLng" value="${n(t.lng)}"></label>
      <label><span class="reg-label">纬度（°）</span><input class="pacom-input" type="number" step="any" min="-90" max="90" name="pLat" value="${n(t.lat)}"></label>
    </div>
    <label><span class="reg-label">原始坐标系</span><select name="pCrs" class="pacom-select"><option value="">选择坐标来源</option>
      ${a.map(o=>`<option value="${o}" ${t.crs===o?"selected":""}>${wo(o)}</option>`).join("")}</select></label>
    <p class="reg-hint" data-coordinate-error role="status" hidden></p>
    <div class="reg-manual-actions"><label data-manual-confirm hidden><input type="checkbox" name="pConfirmLocation"><span></span></label>
      <button type="button" class="reg-text-action" data-reset-coordinates hidden>撤销坐标修改</button></div>
  </details>`}function Lc(e,t,a){const o=e.querySelector("[data-manual-position]"),s=S=>o.querySelector(`[name="${S}"]`),l=s("pLng"),i=s("pLat"),p=s("pConfirmLocation"),b=o.querySelector("[name=pCrs]"),f=o.querySelector("[data-manual-confirm]"),c=o.querySelector("[data-coordinate-error]"),v=o.querySelector("[data-reset-coordinates]");function w(){const S=Yo(t.position.location);t.manual={...S,open:o.open},l.value=S.lng,i.value=S.lat,b.value=S.crs,p.checked=!1}function g(){o.hidden=t.position.open;const S=t.manual,h=S&&Us(S,t.position.location);v.hidden=!h?.changed,f.hidden=!(h?.changed&&h.valid),p.checked=!f.hidden&&!!S?.confirmed,f.querySelector("span").textContent=h?.point?"确认使用这组坐标":"确认清除项目坐标",c.hidden=!h?.changed||h.valid,c.textContent=!S?.crs&&S?.lng&&S.lat?"请选择这组坐标的原始坐标系。":"请成对填写有效经纬度，或同时清空两项。"}const I=S=>{t.manual||(t.manual=Yo(t.position.location));const h=t.manual;(h.lng!==l.value||h.lat!==i.value||h.crs!==b.value)&&(h.confirmed=!1),Object.assign(h,{lng:l.value,lat:i.value,crs:b.value,open:o.open,badInput:l.validity.badInput||i.validity.badInput}),S.target===p&&(h.confirmed=p.checked),g()};return o.addEventListener("input",I),o.addEventListener("change",I),o.addEventListener("toggle",()=>{o.isConnected&&((t.manual??=Yo(t.position.location)).open=o.open)}),v.onclick=()=>{w(),g(),a(),l.focus()},g(),{sync:g,reset:w,invalidate(){t.manual&&(t.manual.confirmed=!1)},preview(){const S=t.manual&&Us(t.manual,t.position.location);return S?.changed&&S.valid&&t.manual?.confirmed?S.point??void 0:t.position.location}}}function Fs(e){return{requestId:crypto.randomUUID(),name:e?.name??"",projectType:e?.projectType??"",province:e?.province??"",city:e?.city??"",address:e?.address??"",timezone:e?e.timezone||"":"Asia/Shanghai",manualTimezone:!!e,description:e?.description??"",imageUrl:e?.imageUrl,position:{location:e?.location,needsReview:!1,open:!1,zoom:15}}}function Cc(e){const t=e.name.trim();return!t||e.position.needsReview||e.position.pending?null:{name:t,requestId:e.requestId,projectType:e.projectType||void 0,province:e.province||void 0,city:e.city||void 0,address:e.address.trim()||void 0,timezone:e.timezone,description:e.description.trim()||void 0,imageUrl:e.imageUrl||void 0,location:e.position.location}}function Gl(e,t,a){const{location:o,pending:s,needsReview:l,open:i}=e.position,p=e.manual&&Us(e.manual,o),b=(c,v)=>({status:c,reason:v,next:void 0});if(s)return b("落点待确认","请确认落点，或仅保留地址");if(p?.changed){if(i)return b("已保留手工坐标草稿，请确认或取消地图选点。","请确认或取消地图选点");if(!p.valid||!e.manual?.confirmed)return b("手工坐标待确认","请核对手工坐标");const c=p.point?{...p.point,confirmed:!0,confirmedAt:a}:null;return{status:c?`待保存 · ${Li(c)} · 坐标系 ${wo(c.crs)}`:"保存后将清除项目坐标",reason:"",next:c}}if(l&&!(t?.location&&us(t.location,o)))return b("地址已更改，请重新核对落点","请确认落点，或仅保留地址");let f="";if(l)f="地址已更改，原落点将保留";else if(o){const c=Li(o);f=c?`${o.confirmed?"已确认":"待核对"} · ${c} · 坐标系 ${wo(o.crs)}`:"坐标无效，请核对"}else t?.location&&(f="保存后将清除项目坐标");return{status:f,reason:"",next:o}}function Ri(e,t,a){const{reason:o,next:s}=Gl(e,t,a);if(!e.name.trim()||o)return null;const l={};for(const i of["name","projectType","province","city","address","timezone","description"]){const p=e[i].trim();p!==(t[i]??"").trim()&&(l[i]=p)}return(e.imageUrl||"")!==(t.imageUrl||"")&&(l.imageUrl=e.imageUrl||""),(!us(s,t.location)||s?.confirmed&&!t.location?.confirmed)&&(l.location=s??null),l}function uo(e,t,a,o=s=>s){const s=t&&!e.includes(t)?[t,...e]:e;return(a===void 0?"":`<option value="">${n(a)}</option>`)+s.map(l=>`<option value="${n(l)}"${l===t?" selected":""}>${n(o(l))}</option>`).join("")}function Bi(e,t,a){const o=a?"编辑项目":"创建项目",s=a?"保存更改":"创建项目";return`<dialog class="dep-modal-scrim reg-dialog" data-modal-scrim role="dialog" aria-modal="true" aria-label="${o}">
    <form class="dep-modal-card dep-object-form reg-form" ${a?`data-save-project="${n(a.project.id)}"`:"data-create-project"} novalidate>
      <header class="dep-modal-head"><div><h3 class="dep-modal-title">${o}</h3>
        ${t?`<p class="reg-org">所属机构　${n(t)}</p>`:""}</div>
        <button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${Ce("x",16)}</button></header>
      <div class="dep-modal-body"><div class="reg-fields">
        <div class="dep-modal-error" role="alert" data-object-error>${n(e.saveError||a?.error||"")}</div>
        <div><label for="reg-name">项目名称</label><input class="pacom-input" name="pName" id="reg-name" required autofocus autocomplete="off"
          value="${n(e.name)}" aria-describedby="reg-name-error"><p id="reg-name-error" class="reg-error" hidden>请输入项目名称。</p></div>
        <div><label for="reg-type">项目类型</label><select id="reg-type" name="pType" class="pacom-select">${uo(hc,e.projectType,"选择主要用途")}</select></div>
        <div role="group" aria-labelledby="reg-region-label"><span id="reg-region-label" class="reg-label">项目所在地</span><div class="reg-region">
          <select name="pProvince" class="pacom-select" aria-label="省级地区">${uo(Object.keys(rs),e.province,"省级地区")}</select>
          <select name="pCity" class="pacom-select" aria-label="城市" ${e.province?"":"disabled"}>${uo(rs[e.province]??[],e.city,"城市")}</select></div></div>
        <div><label for="reg-address">详细地址</label>${ic()}${a?Ec(e):""}</div>
        <div><label for="reg-tz">项目时区</label><select id="reg-tz" name="pTimezone" class="pacom-select">${uo(yc,e.timezone,a&&!e.timezone?"尚未设置":void 0,Nl)}</select></div>
        <div><label for="reg-description">项目说明</label><div class="ws-textarea-shell"><textarea id="reg-description" name="pDescription" rows="2">${n(e.description)}</textarea>
          <button type="button" class="ws-resize" data-space-resize="reg-description" aria-controls="reg-description" aria-label="调整项目说明高度，使用上下方向键"></button></div></div>
        ${Ns("project",a?"projCoverUpload":"newProjCover",e.imageUrl,e.filename)}
        ${a?.deleteSection??""}
      </div></div>
      <footer class="dep-modal-foot"><button type="button" class="pacom-btn dep-modal-cancel" data-close-modals>取消</button>
        <span class="reg-submit-wrap"><button type="submit" class="pacom-btn reg-primary" aria-disabled="true" ${a?"disabled":""} aria-describedby="reg-submit-reason">${s}</button><span role="tooltip" id="reg-submit-reason"></span></span></footer>
    </form></dialog>`}function qc(e,t,a,o,s){const l=W=>e.querySelector(W),i=l("[name=pName]"),p=l("[name=pType]"),b=l("[name=pProvince]"),f=l("[name=pCity]"),c=l("[name=pAddr]"),v=l("[name=pTimezone]"),w=l("[name=pDescription]"),g=l("[type=submit]"),I=l("[data-object-error]"),S=l("[data-reg-drop]"),h=l("[data-object-image]"),d=l("[data-object-preview] img");let $=!1,G=!1;const Q=o.kind==="edit"?o.project:void 0,de=Q?Lc(e,t,ie):void 0,pe=l(".reg-position"),ue=l("[data-position-text]");c.value=t.address;function ie(){Object.assign(t,{name:i.value,projectType:p.value,province:b.value,city:f.value,address:c.value,timezone:v.value,description:w.value}),de?.sync();const{status:W,reason:_}=Gl(t,Q);pe.hidden=!W,ue.textContent=W;const ce=Q&&Ri(t,Q);let C="";$?C=Q?"正在保存项目":"正在创建项目":t.imageRead?C="正在读取图片":t.name.trim()?_?C=_:ce&&!Object.keys(ce).length&&(C="尚无更改"):C="请先填写项目名称",g.setAttribute("aria-disabled",String(!!C)),g.disabled=Q?!!C:$,l("#reg-submit-reason").textContent=C,g.textContent=Q?$?"正在保存…":"保存更改":$?"正在创建…":"创建项目";const q=G&&!t.name.trim();l("#reg-name-error").hidden=!q,i.setAttribute("aria-invalid",String(q))}function T(W,_,ce=!1){ce&&W&&!Array.from(b.options).some(q=>q.value===W)&&b.add(new Option(W,W)),b.value=W;const C=rs[W]??[];f.innerHTML=uo(C,ce||C.includes(_)?_:C.length===1?C[0]:"","城市"),f.disabled=!W,t.manualTimezone||(v.value=$c(W))}function ge(W){W.province&&Object.hasOwn(rs,W.province)&&T(W.province,W.city??""),W.point?c.value=W.address??W.label:c.value="",ie()}const le=cc(e,t.position,a,()=>({province:b.value,city:f.value}),{apply:ge,snapshot:()=>({province:b.value,city:f.value,address:c.value,timezone:v.value}),restore:W=>{T(W.province,W.city,!0),c.value=W.address,t.manualTimezone||(v.value=W.timezone)}},ie,s,de);b.onchange=()=>{T(b.value,""),le.regionChanged(),ie()},f.onchange=()=>{le.regionChanged(),ie()},v.onchange=()=>{t.manualTimezone=!0,ie()},e.addEventListener("input",ie),e.addEventListener("change",ie),Tl(e),El(e,s);function me(){t.imageUrl?d.src=t.imageUrl:d.removeAttribute("src"),d.hidden=!t.imageUrl,l("[data-remove-photo]").hidden=!t.imageUrl,S.classList.toggle("reg-has-image",!!t.imageUrl);const W=t.imageUrl?"更换图片":"上传图片";l("[data-upload-caption]").textContent=W,h.setAttribute("aria-label",W),l("[data-image-caption]").textContent=t.filename||"支持 JPG、PNG、WebP"}const oe=l("[data-image-status]");function ze(){const W=t.imageRead;oe.textContent=W?"正在读取图片…":t.imageError||"",W&&W.then(()=>{s.aborted||t.imageRead||(me(),oe.textContent=t.imageError||"",ie())})}function He(W){if(!(!W||$)){if(t.imageRead=void 0,t.imageError="",!["image/jpeg","image/png","image/webp"].includes(W.type))t.imageError="请选择 JPG、PNG 或 WebP 图片。";else{const _=Qo(W,1400,.82).then(ce=>{t.imageRead===_&&(t.imageUrl=ce,t.filename=W.name)},ce=>{t.imageRead===_&&(t.imageError=ce instanceof Error?ce.message:"无法读取图片，请重新选择。")}).finally(()=>{t.imageRead===_&&(t.imageRead=void 0)});t.imageRead=_}ze(),ie()}}jl(e,()=>$,He),l("[data-remove-photo]").onclick=()=>{t.imageRead=void 0,t.imageError="",t.imageUrl=t.filename=void 0,me(),oe.textContent="",ie(),h.focus({preventScroll:!0})},e.onsubmit=async W=>{if(W.preventDefault(),$||t.imageRead)return;if(G=!0,ie(),g.getAttribute("aria-disabled")==="true"){t.name.trim()?t.position.open?l("[data-map-canvas]").focus():t.manual?l("[data-manual-position] > summary").focus():l("[data-map-toggle]").focus():i.focus();return}const _=e.ownerDocument.activeElement;$=!0,t.saveError=I.textContent="",ie(),e.setAttribute("aria-busy","true"),e.inert=!0;try{if(o.kind==="edit"){const ce=Ri(t,o.project,new Date().toISOString());ce&&Object.keys(ce).length&&await o.save(ce)}else{const ce=Cc(t);ce&&await o.save(ce)}}catch(ce){s.aborted||(t.saveError=I.textContent=ce instanceof Error?ce.message:"提交失败，请重试。",I.scrollIntoView({block:"nearest"}))}finally{s.aborted||($=!1,e.removeAttribute("aria-busy"),e.inert=!1,ie(),_ instanceof HTMLElement&&e.contains(_)&&_.focus({preventScroll:!0}))}},me(),ze(),ie()}function Kl(e,t){const a=e.viewScope.level==="all-projects"&&e.tree.projects.find(o=>o.id===t.projectId);return[a&&a.name,t.name].filter(Boolean).join(" / ")}function Ac(e,t){const a=t==="device"?"新增设备":"新建分组",o=ps(e.tree,e.viewScope).map(s=>{const l=e.sortedBuildingFloors(s.id).reverse();return l.length?`<optgroup label="${n(Kl(e,s))}">
      ${l.map(i=>`<option value="${n(i.id)}">${n(s.name+" / "+i.name)}</option>`).join("")}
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
  </dialog>`}function Mc(e,t){const a=ps(e.tree,e.viewScope),o=e.activeNav==="device_marking"?"选择楼层，在对应图纸上标记设备。":e.activeNav==="device_groups"?"选择楼层，查看设备分组。":"选择楼层，查看设备网络和同步状态。";function s(l){const i=e.buildingDevicesByFloor.get(l.id)??[];if(e.activeNav==="device_groups"){const p=t.get(l.id);return p===void 0?"分组信息未提供":`${p} 个分组`}if(e.activeNav==="device_network"){const p=i.filter(b=>b.category==="gateway").length;return i.length?`${p} 网关 · ${i.length-p} 末端`:"暂无设备"}return l.plan?i.length?`${i.filter(p=>p.planPoint).length} / ${i.length} 台已标记`:"已传图 · 暂无设备":"待上传楼层图"}return`<section class="dep-floor-directory" aria-label="按楼宇选择楼层"><h3>选择楼层</h3><p class="pacom-row-sub">${o}</p>
    ${a.map(l=>{const i=e.sortedBuildingFloors(l.id).reverse();return`<section class="dep-directory-building"><header><h4>${n(Kl(e,l))}</h4><span>${i.length} 个楼层</span></header>
        ${i.length?`<div class="dep-directory-floors">${i.map(p=>{const b=s(p);return`<button type="button" data-deploy-floor="${n(p.id)}" aria-label="${n(Oa(e.tree,p.id,!0))}，${n(b)}">
            <strong>${n(p.name)}</strong><small>${n(b)}</small></button>`}).join("")}</div>`:'<p class="pacom-row-sub">尚无可用楼层</p>'}</section>`}).join("")}
    ${a.length?"":'<p class="pacom-empty-state">当前范围尚无可用楼宇</p>'}</section>`}function Yl(e,t,a){const o=(s,l)=>`<button type="button" data-rail-scroll="${s}" aria-label="${l}">${Ce("chevron-down",12)}</button>`;return`<nav class="dep-floor-rail" aria-label="楼层选择器">${o("up","向上滚动楼层")}<div class="dep-rail-scroll"><div class="dep-rail-list" role="group" aria-label="选择楼层">${e.map(s=>`<button type="button" data-${a}="${n(s.id)}" data-rail-pick aria-label="${n(s.name)}" aria-pressed="${s.id===t}" tabindex="${s.id===t?0:-1}">${n(s.name.replace(/^(\d+)F$/i,"$1"))}</button>`).join("")}</div></div>${o("down","向下滚动楼层")}</nav>`}function Fc(e,t){const a=e.location;if(!a?.confirmed||!ko(a)||!Yn(a.crs))return null;const o="".trim();if(!o)return null;const s=a.crs;if(o.includes("{lng}")||o.includes("{lat}"))return o.replaceAll("{lng}",encodeURIComponent(String(a.lng))).replaceAll("{lat}",encodeURIComponent(String(a.lat))).replaceAll("{name}",encodeURIComponent(e.name)).replaceAll("{crs}",encodeURIComponent(s));const l=o.includes("?")?"&":"?",i=new URLSearchParams({lng:String(a.lng),lat:String(a.lat),name:e.name,crs:s});return`${o}${l}${i}`}function Pi(e,t,a=1){if(!e.naturalWidth||!e.naturalHeight||!t.clientHeight||!t.clientWidth)return;const o=.85*a*Math.min(t.clientWidth/e.naturalWidth,t.clientHeight/e.naturalHeight);e.style.width=`${e.naturalWidth*o}px`,e.style.height="auto",e.dataset.fitReady="true"}function _c(e,t){const a=e.querySelector(".dep-floor-workbench"),o=e.querySelector('[data-role="dep-stage"]'),s=e.querySelector(".dep-floor-rail"),l=s?.querySelector(".dep-rail-scroll"),i=Array.from(s?.querySelectorAll("[data-rail-pick]")??[]),p=i.find(I=>I.getAttribute("aria-pressed")==="true");if(!a&&!o&&!s)return()=>{};function b(){if(a){a.classList.toggle("is-detail-closed",!t.detail);const S=a.querySelector(".dep-fit-area");S&&a.querySelectorAll(".dep-zone-image img,.dep-boundary-map img").forEach(h=>Pi(h,S,t.floorZoom))}const I=o?.querySelector(".pacom-plan-img");I&&o&&Pi(I,o)}function f(I){if(!l)return;const S=l.getBoundingClientRect(),h=I.getBoundingClientRect();h.top<S.top?l.scrollTop+=h.top-S.top:h.bottom>S.bottom&&(l.scrollTop+=h.bottom-S.bottom)}s?.addEventListener("keydown",I=>{if(!(I.target instanceof HTMLButtonElement))return;const S=i.indexOf(I.target);if(S<0)return;const h={ArrowUp:S-1,ArrowDown:S+1,Home:0,End:i.length-1}[I.key];if(h===void 0)return;I.preventDefault();const d=i[Math.max(0,Math.min(h,i.length-1))];i.forEach($=>{$.tabIndex=$===d?0:-1}),d.focus({preventScroll:!0}),f(d)}),s?.querySelectorAll("[data-rail-scroll]").forEach(I=>I.onclick=()=>l?.scrollBy({top:(I.dataset.railScroll==="up"?-1:1)*Math.max(44,(l?.clientHeight??88)-44),behavior:"smooth"})),e.querySelectorAll("[data-spatial-zoom]").forEach(I=>I.onclick=()=>{t.floorZoom=I.dataset.spatialZoom==="reset"?1:Math.min(3,Math.max(.4,Math.round((t.floorZoom+Number(I.dataset.spatialZoom))*10)/10)),b()});const c=a?.querySelector("[data-floor-inspector]"),v=()=>{c&&(c.textContent=t.detail?"收起详情":"展开详情",c.setAttribute("aria-expanded",String(t.detail)))};c&&(c.onclick=()=>{t.detail=!t.detail,v(),b()},v());const w=new ResizeObserver(b);[a,a?.querySelector(".dep-fit-area"),o,l].forEach(I=>{I&&w.observe(I)});const g=new MutationObserver(()=>b());return a&&g.observe(a,{childList:!0,subtree:!0}),e.addEventListener("load",b,!0),b(),p&&f(p),()=>{w.disconnect(),g.disconnect(),e.removeEventListener("load",b,!0)}}function Dc(){return`<div class="dep-spatial-tools" aria-label="画布工具"><button type="button" data-spatial-zoom="reset" aria-label="复位视角">${Ce("rotate-ccw",16)}</button><i aria-hidden="true"></i><button type="button" data-spatial-zoom="0.2" aria-label="放大">${Ce("plus",16)}</button><button type="button" data-spatial-zoom="-0.2" aria-label="缩小">${Ce("minus",16)}</button></div>`}function sn(e,t,a="layers",o="deployment",s=e){const l=o==="home"?"data-go-create-first-project":"data-open-new-proj";return`<section class="dep-first-project" aria-label="项目空状态">
    <span class="dep-first-icon" aria-hidden="true">${Ce(a,20)}</span>
    <h3>${s?"尚无项目":"暂无可访问的项目"}</h3>
    <p>${e?"创建项目后，即可创建楼宇并配置楼层。":"请联系机构管理员开通项目访问权限。"}</p>
    ${e&&t?`<button type="button" class="pacom-btn" ${l}="1">${Ce("plus",16)} 创建项目</button>`:o==="home"&&!e?'<button type="button" class="pacom-btn" data-go-account>查看账号与权限</button>':""}
  </section>`}function Xl(e,t=e.floorDevices){if(!t.length)return'<p class="pacom-empty-state">当前范围没有匹配设备</p>';const a=new Map(e.floorDevices.map(l=>[l.id,l])),o=new Set(t.map(l=>l.category==="gateway"?l.id:l.hardwareBinding?.gatewayId??"")),s=l=>{const i=ba(l.connectivity,!!l.hardwareBinding),p=l.hardwareBinding,b=[e.tree.projects.find(f=>f.id===l.projectId)?.name,e.tree.buildings.find(f=>f.id===l.buildingId)?.name,e.tree.floors.find(f=>f.id===l.floorId)?.name].filter(Boolean).join(" / ");return`<button type="button" class="dep-graph-node" data-topo-jump="${n(l.id)}"><strong>${n(l.name)}</strong>${l.category==="gateway"?`<small>${n(b)}</small>`:""}<span>${n(e.getZoneLabel(l.logicalZoneId))} · ${n(i.label)}</span><small>${n(p?[p.protocol.toUpperCase(),p.networkAddress,p.portOrChannel].filter(Boolean).join(" / "):"待绑定")}</small></button>`};return`<div class="dep-binding-graph" aria-label="当前设备硬件绑定">${[...o].map(l=>{const i=a.get(l),p=t.filter(b=>b.category!=="gateway"&&(b.hardwareBinding?.gatewayId??"")===l);return`<div class="dep-graph-branch"><div class="dep-graph-root">${i?s(i):'<span class="dep-unknown-node">上游网关待登记</span>'}</div><ul class="dep-graph-targets">${p.map(b=>`<li data-binding-to="${n(b.id)}" class="${b.connectivity==="offline"?"is-offline":""}">${s(b)}</li>`).join("")}</ul></div>`}).join("")}</div>`}function vs(e,t,a,o){return`<div class="dep-review-switch pacom-tabs" role="group" aria-label="${n(e)}">${a.map(([s,l])=>`<button type="button" class="pacom-tab" data-${t}="${n(s)}" aria-pressed="${s===o}">${n(l)}</button>`).join("")}</div>`}function Oi(e,t,a){return e?t?"":`disabled title="${n(a)}"`:'disabled title="当前角色为只读权限"'}function zc(e){const{tree:t,canEdit:a,caps:o,viewScope:s}=e;if(!t.projects.length)return sn(a,o.spatial,"plug");const l=On(e.connections,s,e.session.scope),i=s.level==="all-projects"?t.projects.length:1,p=i-e.unreadConnectionProjects,b=e.unreadConnectionProjects>0,f=b?`<div class="pacom-alert-banner" role="status">已读取 ${p} / ${i} 个项目的通道。${p?"下方为已读取项目的小计。":"当前无法确定通道和点位数量。"} <button type="button" class="pacom-btn" data-retry-connections>重新读取</button></div>`:"",c=T=>[t.projects.find(ge=>ge.id===T.projectId)?.name,t.buildings.find(ge=>ge.id===T.buildingId)?.name,t.floors.find(ge=>ge.id===T.floorId)?.name].filter(Boolean).join(" / "),v=T=>n(Nr(T,s.level==="floor"?t.floors.find(ge=>ge.id===T.floorId)?.name:void 0)),w=e.connSearch.trim().toLowerCase(),g=l.filter(T=>(e.connStatusFilter==="all"||(e.connStatusFilter==="attention"?ls(T):e.connStatusFilter===T.status))&&[T.name,T.protocol,T.endpoint,c(T)].some(ge=>ge.toLowerCase().includes(w))),I=l.filter(ls),S=g.find(T=>T.id===e.expandedConnId),h=[...e.buildingDevicesByFloor.values()].flat(),d=Oi(a,o.manageConnections,"接入服务尚未提供编辑能力"),$=Oi(a,e.canDiagnose,"诊断服务尚未接通"),G=T=>{const ge=jc(T,h);return ge.length?ge.map(le=>`<div class="pacom-setting-row"><div><strong>${n(le.pointName)}</strong><div>${n(le.deviceName)} · ${n(le.value)} · ${n(le.lastSeen||"暂无采样时间")}${le.quality==="delayed"?" · 过期":""}</div></div>${le.deviceId?`<button class="pacom-btn" data-conn-jump-dev="${n(le.deviceId)}" data-conn-jump-floor="${n(h.find(me=>me.id===le.deviceId)?.floorId??"")}">定位设备</button>`:""}</div>`).join(""):'<p class="pacom-row-sub">尚无点位映射</p>'},Q=T=>`<div class="dep-conn-ops"><button type="button" class="pacom-btn" data-ping-conn="${n(T.id)}" ${$}>测通</button><button class="pacom-btn" data-toggle-conn-row-menu="${n(T.id)}" aria-label="更多通道操作" aria-expanded="${e.connMenuOpenId===T.id}">更多</button>${e.connMenuOpenId===T.id?`<div class="dep-conn-actions"><button class="pacom-btn" data-copy-endpoint="${n(T.id)}" data-endpoint-val="${n(T.endpoint)}">复制端点</button><button class="pacom-btn" data-edit-conn="${n(T.id)}" ${d}>编辑</button><button class="pacom-btn" data-del-conn="${n(T.id)}" ${d}>删除</button></div>`:""}</div>`,de=T=>`<span class="pacom-badge ${Jo[T.status]?.cls}">${Jo[T.status]?.label??"未知"}</span>`,pe=T=>l.reduce((ge,le)=>ge+le[T],0),ue=`<div class="pacom-table-wrap dep-conn-table-wrap"><table class="pacom-table"><thead><tr><th>通道</th><th>协议</th><th>端点</th><th>登记点数</th><th>状态</th><th>操作</th></tr></thead><tbody>${g.map(T=>`<tr><td><strong>${v(T)}</strong>${s.level!=="floor"?`<small>${n(c(T))}</small>`:""}</td><td>${n(T.protocol.toUpperCase())}</td><td>${n(T.endpoint)}</td><td>${T.collectedPoints} 采集 / ${T.calculatedPoints} 计算</td><td>${de(T)}</td><td><button class="pacom-btn" data-expand-conn="${n(T.id)}" aria-expanded="${S?.id===T.id}">点位</button>${Q(T)}</td></tr>${S?.id===T.id?`<tr class="pacom-table-detail-row"><td colspan="6">${G(T)}</td></tr>`:""}`).join("")}</tbody></table></div>`,ie=`<div class="dep-review-split"><div class="dep-connection-graph">${g.map(T=>{const ge=h.find(le=>le.id===T.gatewayId);return`<div class="dep-channel-path" data-channel="${n(T.id)}" data-state="${n(T.status)}"><span class="dep-graph-node ${ge?"":"is-unknown"}">${n(ge?.name??"网关映射待建立")}</span><i></i><button class="dep-graph-node" data-select-topo-conn="${n(T.id)}" aria-pressed="${S?.id===T.id}"><strong>${v(T)}</strong><small>${n(T.protocol.toUpperCase())} · ${n(T.endpoint)}</small>${de(T)}</button><i></i><span class="dep-graph-node ${T.pointMappings?.length?"":"is-unknown"}">${T.pointMappings?.length?`已映射 ${T.pointMappings.length} 个点位`:"点位映射待建立"}</span></div>`}).join("")}</div>${S?`<aside class="dep-review-detail"><button class="pacom-btn dep-close-detail" data-expand-conn="${n(S.id)}" aria-label="关闭通道详情">×</button><h3>${v(S)}</h3><p>${n(c(S))}</p><p>端点　${n(S.endpoint)}</p><p>最近心跳　${n(S.lastHeartbeatAt||"暂无记录")}</p>${G(S)}${Q(S)}${a?"":"<p>只读权限，可查看通道和点位。</p>"}</aside>`:""}</div>`;return`${f}<div class="dep-summary-strip"><span>通道连通 <b>${p?`${l.filter(T=>T.status==="connected").length} / ${l.length}`:"未知"}</b></span><span>登记采集点 <b>${p?pe("collectedPoints"):"未知"}</b></span><span>登记计算点 <b>${p?pe("calculatedPoints"):"未知"}</b></span></div>
    ${I.length?`<div class="dep-issue-line">${I.length} 条连接需检查 <button class="pacom-btn" data-inspect-connection="${n(I[0].id)}">查看异常连接</button></div>`:""}
    <div class="dep-review-toolbar">${vs("接入视图","conn-view",[["list","清单"],["topology","拓扑"]],e.connViewMode)}<input class="pacom-input" type="search" data-conn-search placeholder="搜索通道或端点" aria-label="搜索通道或端点" value="${n(e.connSearch)}"><select class="pacom-select" data-conn-status-filter aria-label="通道状态">${["all","attention","connected","degraded","disconnected","pending"].map(T=>`<option value="${T}" ${e.connStatusFilter===T?"selected":""}>${T==="attention"?"异常（降级或断开）":Jo[T]?.label??"全部状态"}</option>`).join("")}</select></div>
    ${g.length?e.connViewMode==="list"?ue:ie:`<div class="pacom-empty-state">${p?b?"已读取的结果中没有匹配通道":"当前范围没有匹配通道":"通道列表暂时不可用"}</div>`}`}function yn(e){const t=e.viewScope;return ps(e.tree,t).flatMap(o=>e.sortedBuildingFloors(o.id).slice().reverse()).filter(o=>e.session.scope.allowedFloorIds.includes(o.id)&&(t.level!=="floor"||o.id===t.floorId))}function Ni(e){const t=e.viewScope;return t.level==="all-projects"?"全部授权项目":[e.tree.projects.find(a=>a.id===t.projectId)?.name,t.level!=="project"&&e.tree.buildings.find(a=>a.id===t.buildingId)?.name,t.level==="floor"&&e.tree.floors.find(a=>a.id===t.floorId)?.name].filter(Boolean).join(" / ")}function Tc(e){const{tree:t,caps:a}=e,o=e.canEdit&&!e.session.scope.allowedZoneIds?.length;if(t.projects.length===0)return sn(o,a.spatial,"clipboard-check");const s=yn(e),l=C=>Oa(t,C,e.viewScope.level==="all-projects"),i=e.buildingDeliveries.filter(C=>s.some(q=>q.id===C.floorId)),p=new Map(s.map(C=>[C.id,Wn(e,C.id)])),b=s.filter(C=>!p.get(C.id)?.deferred),f=s.length-b.length,c=b.filter(C=>!!C.plan).length,v=b.filter(C=>p.get(C.id)?.deviceLoadState==="loaded"),w=b.length-v.length,g=v.flatMap(C=>e.buildingDevicesByFloor.get(C.id)??[]),I=g.filter(C=>!!C.planPoint).length,S=g.filter(C=>C.connectivity==="online").length,h=g.filter(C=>C.physicalInstalled&&!!C.hardwareBinding).length,d=v.filter(C=>p.get(C.id)?.deviceCount),$=d.filter(C=>e.edgeSyncByFloor[C.id]?.lastSyncedAt&&!e.edgeSyncByFloor[C.id]?.dirty).length,G=d.filter(C=>!!p.get(C.id)?.fttRecord).length,Q=v.filter(C=>!p.get(C.id)?.deviceCount),de=`${d.length} 层已有登记设备 · ${Q.length} 层待登记`,pe=w?[v.length?`已读 ${v.length} 层中，${de}`:"设备登记状态待核实",`${w} 层读取失败/无权`].join(" · "):de,ue=new Map(s.map(C=>[C.id,Zl(e,C.id,p.get(C.id))])),ie=b.filter(C=>ue.get(C.id)?.curDelivery?.status==="delivered").length,T=b.filter(C=>ue.get(C.id)?.curDelivery?.status==="frozen").length,ge=b.filter(C=>p.get(C.id)?.readyForFormalFreeze&&!ue.get(C.id)?.curDelivery).length,le=[];ge>0&&le.push(`待冻结 ${ge} 层`),T>0&&le.push(`待签收 ${T} 层`),ie>0&&le.push(`已交付 ${ie} 层`);const me=e.acceptanceFilter,oe=me==="active"?d:me==="pending"?Q:s,ze=[["底图",c,b.length,"层"],["设备标记",I,g.length,"台"],["现场核验",h,g.length,"台"],["设备在线",S,g.length,"台"],["边缘同步",$,d.length,"层"],["全层自检",G,d.length,"层"],["签收交付",ie,b.length,"层"]],He=d.flatMap(C=>(e.buildingDevicesByFloor.get(C.id)??[]).flatMap(q=>{const Z=q.planPoint?!q.hardwareBinding||!q.physicalInstalled?"待绑定或复核":q.connectivity!=="online"?"待恢复连接":"":"待标记";return Z?[{floor:C,device:q,problem:Z}]:[]})),W=d.find(C=>!ue.get(C.id)?.curDelivery)??d.find(C=>ue.get(C.id)?.curDelivery?.status==="frozen")??b[0],_=()=>{if(!W)return"";const C=n(W.id),q=(Pe,Je)=>`<div class="dep-issue-line"><span>下一步 · ${n(l(W.id))}</span><button class="pacom-btn pacom-btn--primary" ${Je}>${n(Pe)}</button></div>`,Z=p.get(W.id),X=ue.get(W.id)?.curDelivery;if(Z.deviceLoadState!=="loaded")return Z.deviceLoadState==="forbidden"?'<p class="pacom-row-sub">当前账号无权读取设备，请联系项目管理员。</p>':q("重新读取设备",'data-refresh-dep="1"');if(X?.status==="delivered")return"";if(X)return q("查看交付快照",`data-open-snapshot="${n(X.batch.id)}"`);if(!o)return"";if(!Z.hasPlan||Z.blockers.some(Pe=>Pe.includes("边界")||Pe.includes("轮廓")))return q("查看楼层配置",`data-matrix-nav="project_config" data-matrix-floor="${C}"`);if(Z.planAlert)return q("核对换图点位",`data-matrix-nav="device_marking" data-matrix-floor="${C}"`);const be=He.find(Pe=>Pe.floor.id===W.id);return be?q(`处理 ${be.device.name}`,`data-matrix-nav="device_marking" data-matrix-floor="${C}" data-matrix-device="${n(be.device.id)}"`):Z.deviceCount?Z.syncDirty?q("检查边缘同步",`data-matrix-nav="device_network" data-matrix-floor="${C}"`):!Z.fttRecord&&e.canDiagnose?q("执行全层自检",`data-floor-ftt="${C}"`):Z.readyForFormalFreeze?q("冻结本层基线",`data-open-freeze-floor="${C}"`):"":q("登记设备",`data-matrix-nav="device_marking" data-matrix-floor="${C}"`)},ce=e.batchFttResult&&s.some(C=>C.id===e.batchFttResult?.floorId)&&!e.planChangeAlerts[e.batchFttResult.floorId]&&!e.edgeSyncByFloor[e.batchFttResult.floorId]?.dirty&&(e.batchFttResult.failed>0||e.floorFttRecords[e.batchFttResult.floorId])?e.batchFttResult:null;return`
    <div class="dep-review-toolbar"><span class="dep-range-summary">${new Set(s.map(C=>C.buildingId)).size} 栋楼宇 · ${s.length} 个楼层</span>${vs("配置进度视图","progress-view",[["checks","配置进度"],["history","交付与签收"]],e.progressView)}</div>
    ${e.progressView==="checks"?`
    <div class="dep-progress-card"><h3>本期部署进度</h3><p class="pacom-row-sub">本期纳入 ${b.length} 层 · 暂缓 ${f} 层 · ${pe}</p>
    <div class="dep-progress-steps">${ze.map(([C,q,Z,X])=>{const be=w>0&&C!=="底图",Pe=be?v.length&&Z&&C!=="签收交付"?`已读 ${q} / ${Z} ${X} · 部分楼层未读取`:"数据未读全":Z?`${q} / ${Z} ${X}`:"不适用";return`<div><span>${C}</span><strong>${Pe}</strong>${Z&&!be?`<progress aria-label="${C}" value="${q}" max="${Z}"></progress>`:""}</div>`}).join("")}</div>
    </div>
    ${e.viewScope.level==="floor"?_():""}
    ${He.length?`<section class="dep-section-card"><h3>待处理设备 <span class="pacom-row-sub">${He.length} 台</span></h3>${He.map(({floor:C,device:q,problem:Z})=>`<button class="dep-blocker-row" data-matrix-nav="device_marking" data-matrix-floor="${n(C.id)}" data-matrix-device="${n(q.id)}"><strong>${n(q.name)}</strong><span>${n(l(C.id))} · ${Z}</span>${Ce("chevron-right",14)}</button>`).join("")}</section>`:""}
    ${ce?`<div class="pacom-banner ${ce.failed===0?"pacom-banner--ok":"pacom-banner--critical"}">
            <div class="pacom-banner-text">
              <span class="pacom-banner-title">最近全层自检（${e.isDemoMode?"演示模拟回读":"FTT"} ｜ ${n(ce.floorName)} ｜ ${ce.ranAt}）</span>
              <span class="pacom-banner-sub">通过 ${ce.passed}/${ce.total} 台${ce.failedNames.length?` ｜ 异常：${n(ce.failedNames.join("、"))}`:e.isDemoMode?" ｜ 演示环境验证通过，允许正式冻结":" ｜ 已完成状态回读与安全复位"}</span>
            </div>
            <button type="button" class="pacom-drawer-close" data-dismiss-ftt="1" aria-label="关闭自检提示">${Ce("x",14)}</button>
          </div>`:""}

    <section class="pacom-section">
      <div class="pacom-section-head">
        <div>
          <h2 class="pacom-section-title">楼层部署明细</h2>
          <span class="pacom-row-sub">${le.length>0?`当前验收进展：${le.join(" ｜ ")} ｜ `:""}选择楼层对应工序可继续配置。</span>
        </div>
        <div class="pacom-tabs" role="tablist" aria-label="验收楼层筛选">
          ${[["all","全部楼层",s.length],["active","已登记设备",d.length],["pending","待登记设备",Q.length]].map(([C,q,Z])=>{const X=C==="all"||!w?Z:v.length?`已读 ${Z}`:"待核实";return`<button type="button" class="pacom-tab" role="tab" aria-selected="${me===C}" id="dep-accept-tab-${C}" aria-controls="dep-accept-floor-panel" data-acc-filter="${C}">${q} ${X}</button>`}).join("")}
        </div>
      </div>

          <div class="pacom-table-card" role="tabpanel" id="dep-accept-floor-panel" aria-labelledby="dep-accept-tab-${me}">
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
                  ${oe.length===0?`<tr><td colspan="7"><div class="pacom-empty-state" style="padding:32px 16px;">${w&&me!=="all"?"<strong>已读范围内暂无匹配楼层</strong><span>切换至全部楼层可查看尚未核实的记录。</span>":"<strong>当前筛选无楼层</strong><span>可切换至全部楼层，或在项目配置中创建楼宇和楼层。</span>"}</div></td></tr>`:oe.map(C=>{const q=e.buildingDevicesByFloor.get(C.id)??[],Z=t.zones.filter(K=>K.floorId===C.id),X=p.get(C.id),be=q.some(K=>K.connectivity!=="online"&&!nn(K)),Pe=be?"device_list":"device_network",Je=ue.get(C.id),J=Je.curDelivery,fe=e.buildingDeliveries.find(K=>K.floorId===C.id&&K.status!=="draft"),Ie=Je.label,se=Je.cls,Y=a.deferredFloors&&!J;return`
                              <tr style="${X.deferred?"opacity:0.65;":""}">
                                <td>
                                  <div class="dep-matrix-floor-head">
                                    <strong>${n(l(C.id))}</strong>
                                    <span class="pacom-row-sub">${C.areaSqm?`${C.areaSqm} m²`:"待补面积"}</span>
                                  </div>
                                  ${Je.currentVersionTag?`<div class="pacom-row-sub dep-nowrap">${n(Je.currentVersionTag)}</div>`:fe?`<div class="pacom-row-sub dep-nowrap">历史 ${n(fe.versionTag)}</div>`:""}
                                </td>
                                <td>
                                  <button type="button" class="dep-matrix-btn" data-matrix-nav="project_config" data-matrix-floor="${n(C.id)}">
                                    <span class="pacom-dot ${X.planAlert?"pacom-dot--warning":X.hasPlan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                    <span>${X.planAlert?"换图待核对":X.hasPlan?`已传图 ｜ ${Z.length} 区`:"待传底图"}</span>
                                  </button>
                                </td>
                                <td>
                                  ${X.deviceLoadState!=="loaded"?`<span class="pacom-row-sub" style="color:var(--pacom-status-critical);">${X.deviceLoadState==="forbidden"?"无权查看":"读取失败"}</span>`:`<button type="button" class="dep-matrix-btn" data-matrix-nav="device_marking" data-matrix-floor="${n(C.id)}">
                                        <span class="pacom-dot ${q.length>0&&X.placedCount===q.length&&!X.planAlert?"pacom-dot--online":q.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${q.length>0?`${X.placedCount}/${q.length}`:o?"登记设备":"暂无设备"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  ${X.deviceLoadState!=="loaded"?'<span class="pacom-row-sub">—</span>':`<button type="button" class="dep-matrix-btn" ${q.length?"":"disabled"} data-matrix-nav="${Pe}" data-matrix-floor="${n(C.id)}" ${be?'data-matrix-offline="1"':""}>
                                        <span class="pacom-dot ${q.length>0&&X.onlineCount===q.length?"pacom-dot--online":q.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${q.length>0?`${X.onlineCount}/${q.length}`:"—"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  ${X.deviceLoadState!=="loaded"?'<span class="pacom-row-sub">—</span>':`<button type="button" class="dep-matrix-btn" ${q.length?"":"disabled"} data-matrix-nav="device_list" data-matrix-floor="${n(C.id)}">
                                        <span class="pacom-dot ${q.length>0&&X.boundVerifiedCount===q.length?"pacom-dot--online":q.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${q.length>0?`${X.boundVerifiedCount}/${q.length}`:"—"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  <span class="pacom-badge ${se}" title="${n(X.blockers.join("；"))}">${Ie}</span>
                                </td>
                                <td>
                                  <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                    ${Y?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-toggle-defer-floor="${n(C.id)}" data-defer-next="${X.deferred?"0":"1"}" ${o?"":'disabled title="当前角色为只读权限"'}>${X.deferred?"恢复纳入":"暂缓本期"}</button>`:""}
                                    ${!X.deferred&&q.length>0?`
                                        <button type="button" class="pacom-btn pacom-btn--sm" data-floor-ftt="${n(C.id)}" ${!o||!e.canDiagnose||X.blockers.some(K=>!K.includes("FTT"))?`disabled title="${n(X.blockers.filter(K=>!K.includes("FTT")).join("、")||"当前无法执行自检")}"`:""}>自检</button>
                                        ${J?.status==="delivered"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${n(J.batch.id)}">查看交付</button>`:J?.status==="frozen"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${n(J.batch.id)}">${tn(e,J.batch).canSignOff&&a.signOffDelivery?"去签收":"查看快照"}</button>`:`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-freeze-floor="${n(C.id)}" ${o?"":'disabled title="当前角色为只读权限"'}>${X.readyForFormalFreeze?"冻结":"留档"}</button>`}`:""}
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
              ${i.length===0?'<tr><td colspan="6"><div class="pacom-empty-state" style="padding:28px 16px;"><strong>当前范围暂无交付冻结或阶段留档记录</strong><span>完成设备核验与全层自检后，可从配置进度冻结当前楼层。</span></div></td></tr>':i.map(C=>{const q=l(C.floorId),Z=tn(e,C),X=e.deliverySnapshotMetaMap[C.id];return`
                          <tr style="${Z.superseded?"opacity:0.72;":""}">
                            <td>
                              <div style="font-weight:450;">${n(C.versionTag)}</div>

                            </td>
                            <td>${n(q)}</td>
                            <td><strong>${C.verifiedCount}</strong> / ${C.deviceCount} 台</td>
                            <td>
                              <div>${n(C.frozenBy)}${Z.isRejected&&X?.rejectedBy?` → ${n(X.rejectedBy)}退回`:""}</div>
                              <div class="pacom-row-sub">${n(C.note??"—")}</div>
                            </td>
                            <td><span class="pacom-badge ${Z.badgeCls}">${Z.badgeLabel}</span><div class="pacom-row-sub">${Z.actionLabel} · ${n(Z.validityLabel)}</div>${C.status==="frozen"&&(Z.missingEvidence||Z.superseded)?"<strong>历史冻结 · 当前不可签收</strong>":""}</td>
                            <td>
                              <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                ${Z.canSignOff&&a.signOffDelivery?`<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" data-open-snapshot="${n(C.id)}">去签收</button>`:`<button type="button" class="pacom-btn pacom-btn--sm" data-open-snapshot="${n(C.id)}">${C.status==="delivered"?"查看交付":"查看快照"}</button>`}
                              </div>
                            </td>
                          </tr>`}).join("")}
            </tbody>
          </table>
        </div>
      </div>
    </section>`}
  `}function Ui(e,t){if(!(t instanceof HTMLElement)||!e.contains(t))return;const a=[...t.attributes].find(s=>s.name==="name"||s.name.startsWith("data-"))??[...t.attributes].find(s=>["id","aria-label","type"].includes(s.name));if(!a)return;const o=`${t.localName}[${CSS.escape(a.name)}="${CSS.escape(a.value)}"]`;return{selector:o,index:[...e.querySelectorAll(o)].indexOf(t)}}function _s(e,t){const a=t&&e.querySelectorAll(t.selector)[t.index];return!a||a.matches(":disabled")||!a.getClientRects().length?!1:(a.focus({preventScroll:!0}),a===document.activeElement)}function Rc(e){const t=new Map,a=()=>[...e.querySelectorAll("dialog[data-modal-scrim], dialog[data-lightbox-scrim]")],o=s=>s?.getAttribute("aria-label")??"";return function(){const l=a().filter(g=>g.open),i=l.at(-1),p=document.activeElement,b=Ui(i??e,p),f=p?.closest('[role="tab"]')?.closest('[role="tablist"]')?.getAttribute("aria-label"),c=p?.closest("[popover]")?.id,v=c?e.querySelector(`[popovertarget="${CSS.escape(c)}"]`):p?.closest('[role="menu"]')?.closest(".dep-l2-more-wrap")?.querySelector("[data-toggle-l2-more]"),w=Ui(e,v??null);return function(){if(!e.isConnected)return;const I=a(),S=I.at(-1),h=i&&!I.some($=>o($)===o(i)),d=h?t.get(o(i)):void 0;for(const $ of l)I.some(G=>o(G)===o($))||t.delete(o($));S&&!l.some($=>o($)===o(S))&&t.set(o(S),w??b);for(const $ of I)l.some(G=>o(G)===o($))&&$.setAttribute("data-redrawn",""),$.showModal();if(S){if(h&&_s(S,d)||o(S)===o(i)&&_s(S,b))return;(S.querySelector('[autofocus], input:not(:disabled):not([type="hidden"]):not([type="file"]):not([type="checkbox"]):not([type="radio"]), select:not(:disabled), textarea:not(:disabled)')??S.querySelector("button:not(:disabled)"))?.focus({preventScroll:!0})}else h?_s(e,d)||(e.querySelector("[data-open-new-proj]:not(:disabled)")??e.querySelector("[data-project-config-heading]")??e.querySelector('.pacom-unified-item[aria-current="true"]'))?.focus({preventScroll:!0}):f&&e.querySelector(`[role="tablist"][aria-label="${CSS.escape(f)}"]`)?.querySelector('[role="tab"][aria-selected="true"]')?.focus({preventScroll:!0})}}}function Bc(e,t){const a=[...t.querySelectorAll("dialog:modal")].at(-1);if(!a||e.key!=="Tab")return;const o=[...a.querySelectorAll("button, input, select, textarea, a[href], summary, [tabindex]")].filter(i=>i.tabIndex>=0&&!i.matches(":disabled")&&i.getClientRects().length&&getComputedStyle(i).visibility==="visible"),s=o[0],l=o.at(-1);(!a.contains(document.activeElement)||document.activeElement===(e.shiftKey?s:l))&&(e.preventDefault(),(e.shiftKey?l:s)?.focus())}function Hn(e,t){return e==="roof"?{kind:e,level:Ht.roofLevel,name:"RF"}:e==="below"?{kind:e,level:-t,name:`B${t}`}:{kind:e,level:t,name:`${t}F`}}function Vi(e){if(e==="RF")return Hn("roof",Ht.roofLevel);const t=/^(\d+)F$/.exec(e),a=/^B(\d+)$/.exec(e),o=t??a;if(!o)return null;const s=Number(o[1]),l=t?"above":"below";return!Number.isSafeInteger(s)||s<1||s>Ht[l]?null:Hn(l,s)}function cs(e){if(e.floorMode!=="whole"&&e.floorMode!=="selected")return{ok:!1,field:"floorMode",error:"请选择整栋或指定楼层。"};const t=[];if(e.floorMode==="whole"){const a=e.above.trim(),o=e.below.trim();if(!/^\d+$/.test(a)||Number(a)>Ht.above)return{ok:!1,field:"above",error:`地上层数请填写 0–${Ht.above} 的整数；仅管理地下楼层时填 0。`};if(o&&(!/^\d+$/.test(o)||Number(o)>Ht.below))return{ok:!1,field:"below",error:`地下层数请填写 0–${Ht.below} 的整数，未填写表示无地下楼层。`};for(let s=1;s<=Number(a);s+=1)t.push(Hn("above",s));for(let s=1;s<=Number(o);s+=1)t.push(Hn("below",s));if(e.hasRoof&&t.push(Hn("roof",Ht.roofLevel)),!t.length)return{ok:!1,field:"above",error:"请至少设置一个地上、地下或屋顶楼层。"}}else{const a=e.selectedFloors.normalize("NFKC").trim().toUpperCase();if(!a)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"};if(a.length>4096)return{ok:!1,field:"selectedFloors",error:"楼层输入过长，请缩短后重试。"};const s=a.replace(/\s*[-~～—–至]\s*/g,"-").split(/[\s,，、;；]+/).filter(Boolean);if(s.length>Ht.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${Ht.total} 个楼层。`};const l=new Set;for(const i of s){const p=i.split("-"),b=Vi(p[0]??""),f=p.length===2?Vi(p[1]??""):null;if(!b||p.length>2||p.length===2&&(!f||b.kind!==f.kind||b.kind==="roof"))return{ok:!1,field:"selectedFloors",error:`“${i}”不是有效楼层。支持 1F–${Ht.above}F、B1–B${Ht.below}、RF；范围请使用同类楼层，如 7F-9F。`};const c=[];if(f){const v=Math.min(Math.abs(b.level),Math.abs(f.level)),w=Math.max(Math.abs(b.level),Math.abs(f.level));for(let g=v;g<=w;g+=1)c.push(Hn(b.kind,g))}else c.push(b);for(const v of c){if(l.has(v.name))return{ok:!1,field:"selectedFloors",error:`楼层 ${v.name} 重复，请删除重复项或重叠范围。`};l.add(v.name),t.push(v)}if(t.length>Ht.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${Ht.total} 个楼层。`}}if(!t.length)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"}}return t.sort((a,o)=>a.level-o.level),{ok:!0,floors:t,aboveFloors:Math.max(0,...t.filter(a=>a.kind==="above").map(a=>a.level)),belowFloors:Math.max(0,...t.filter(a=>a.kind==="below").map(a=>-a.level)),hasRoof:t.some(a=>a.kind==="roof")}}function Za(e){return e?`<div class="dep-modal-error" role="alert">${n(e)}</div>`:""}function Hi(e,t){const a=e==="proj"?"项目":"楼宇";return`<section class="dep-object-danger" aria-label="危险操作">
    <div><strong class="dep-field-label">危险操作</strong><p id="dep-delete-reason-${e}" class="pacom-row-sub" data-delete-reason role="status" tabindex="-1"></p></div>
    <div><button type="button" class="pacom-btn" data-retry-object-inventory hidden>重新核查</button>
    <button type="button" class="pacom-btn pacom-btn--danger" data-delete-${e}="${n(t)}" aria-describedby="dep-delete-reason-${e}" disabled>删除${a}</button></div>
  </section>`}function Jl(e){if(!e.floorMode)return'<span class="pacom-row-sub">选择管理范围后，预览将创建的楼层。</span>';const t=cs(e);return t.ok?`<span class="dep-field-label">将创建 ${t.floors.length} 个楼层</span>
    <div class="pacom-row-sub" style="overflow-wrap:anywhere; max-height:112px; overflow-y:auto;">${n(t.floors.map(a=>a.name).join("、"))}</div>`:`<span class="pacom-row-sub">${n(t.error)}</span>`}const Wi=new WeakSet;function Pc(e){if(!e.matches("[data-create-bld]")||Wi.has(e))return;Wi.add(e);const t=s=>e.querySelector(`[name="${s}"]`)?.value??"",a=()=>{const s=e.querySelector('[name="bFloorMode"]:checked')?.value,l=s==="whole"||s==="selected"?s:"",i=e.dataset.floorPlanReadonly==="true",p={floorMode:l,above:t("bAbove"),below:t("bBelow"),hasRoof:e.querySelector('[name="bRoof"]')?.checked??!1,selectedFloors:t("bSelectedFloors")};e.querySelectorAll("[data-project-floor-panel]").forEach(v=>{const w=v.dataset.projectFloorPanel===l;v.hidden=!w,v.querySelectorAll("input").forEach(g=>{g.disabled=i||!w,g.required=w&&(g.name==="bAbove"||g.name==="bSelectedFloors"),g.removeAttribute("aria-invalid")})});const b=cs(p);if(!b.ok&&l){const v={floorMode:"bFloorMode",above:"bAbove",below:"bBelow",selectedFloors:"bSelectedFloors"}[b.field];e.querySelector(`[name="${v}"]`)?.setAttribute("aria-invalid","true")}const f=e.querySelector("[data-project-floor-preview]"),c=Jl(p);f&&f.innerHTML!==c&&(f.innerHTML=c)},o=s=>{s.target instanceof HTMLInputElement&&s.target.matches("[data-project-floor-input]")&&a()};e.addEventListener("input",o),e.addEventListener("change",o),a()}function Oc(e){const{tree:t,canEdit:a,caps:o}=e,s=[];let l="";const i=t.projects.find(f=>f.id===e.activeProjectId)??t.projects[0]??null,p=t.buildings.find(f=>f.id===e.activeBuildingId)??(i?t.buildings.find(f=>f.projectId===i.id):null)??null;if(e.showNewProjectModal&&e.registration&&s.push(Bi(e.registration,e.organizationName??e.session.orgName??"")),e.showEditProjectModal&&e.registration&&i&&s.push(Bi(e.registration,e.organizationName??e.session.orgName??"",{project:i,deleteSection:Hi("proj",i.id),error:e.modalError})),e.showNewBuildingModal&&i){const f=e.bldFormDraft,c={floorMode:f?.floorMode??"",above:f?.above??"",below:f?.below??"",hasRoof:f?.hasRoof??!1,selectedFloors:f?.selectedFloors??""},v=a&&o.createBuilding,w=v?"":"disabled",g=v&&c.floorMode==="whole"?"":"disabled",I=v&&c.floorMode==="selected"?"":"disabled";s.push(`
      <dialog class="dep-modal-scrim reg-dialog" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="创建楼宇">
        <form class="dep-modal-card dep-object-form reg-form dep-building-form" data-create-bld="${n(i.id)}" data-floor-plan-readonly="${!v}">
          <div class="dep-modal-head">
            <div><h3 class="dep-modal-title">创建楼宇</h3><p class="reg-org">所属项目　${n(i.name)}</p></div>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ce("x",16)}</button>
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
                <label class="dep-field"><span class="dep-field-label">地上层数</span><input class="pacom-input" name="bAbove" type="number" min="0" max="${Ht.above}" step="1" placeholder="填写实际层数" value="${n(c.above)}" data-project-floor-input="1" aria-describedby="new-building-floor-preview" ${c.floorMode==="whole"?"required":""} ${g} /></label>
                <label class="dep-field"><span class="dep-field-label">地下层数</span><input class="pacom-input" name="bBelow" type="number" min="0" max="${Ht.below}" step="1" placeholder="留空表示无地下楼层" value="${n(c.below)}" data-project-floor-input="1" aria-describedby="new-building-floor-preview" ${g} /></label>
              </div>
              <label style="display:inline-flex; align-items:center; gap:8px; margin-top:12px; font-size:14px; cursor:pointer;"><input type="checkbox" name="bRoof" data-project-floor-input="1" ${c.hasRoof?"checked":""} ${g} />包含屋顶层（RF）</label>
            </div>
            <div data-project-floor-panel="selected" ${c.floorMode==="selected"?"":"hidden"}>
              <label class="dep-field"><span class="dep-field-label">管理楼层</span><input class="pacom-input" name="bSelectedFloors" value="${n(c.selectedFloors)}" placeholder="如：7F、9F 或 B1、7F-9F、RF" maxlength="4096" data-project-floor-input="1" aria-describedby="new-building-floor-format new-building-floor-preview" ${c.floorMode==="selected"?"required":""} ${I} /></label>
              <span id="new-building-floor-format" class="pacom-row-sub">多个楼层用顿号或逗号分隔，连续楼层可写为 7F-9F。只管理半层时，建档后在楼层图上圈定边界。</span>
            </div>
            <div id="new-building-floor-preview" data-project-floor-preview="1" role="status" aria-live="polite" aria-atomic="true" style="display:grid; gap:4px;">${Jl(c)}</div>
<label class="dep-field"><span class="dep-field-label">总建筑面积（m²）</span><input class="pacom-input" name="bArea" type="number" min="0.1" step="0.1" placeholder="填写实际建筑面积" value="${n(f?.area??"")}" ${w} /></label>
            <label class="dep-field"><span class="dep-field-label">地上标准层面积（m²）</span><input class="pacom-input" name="bStdFloorArea" type="number" min="0.1" step="0.1" placeholder="仅预填本次创建的地上楼层" value="${n(f?.stdFloorArea??"")}" ${w} /></label>
            ${Ns("building","newBldImg",f?.imageUrl,void 0,v,!!f?.imageUrl)}
          </div></div>
          <div class="dep-modal-foot">
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn reg-primary" data-project-floor-submit="1" disabled>创建楼宇</button>
            </div>
          </div>
        </form>
      </dialog>`)}const b=e.editingBuildingId?t.buildings.find(f=>f.id===e.editingBuildingId)??null:null;if(b){const f=e.bldFormDraft,c=e.sortedBuildingFloors(b.id),v=b.managedFloorMode==="selected",w=e.hasFullSpatialInventory&&b.managedFloorMode==="whole"?fs(b,c):[];s.push(`
      <dialog class="dep-modal-scrim reg-dialog" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="编辑楼宇">
        <form class="dep-modal-card dep-object-form reg-form dep-building-form" data-save-building="${n(b.id)}">
          <div class="dep-modal-head">
            <div><h3 class="dep-modal-title">编辑楼宇</h3><p class="reg-org">所属项目　${n(t.projects.find(g=>g.id===b.projectId)?.name??"")}</p></div>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ce("x",16)}</button>
          </div>
          <div class="dep-modal-body"><div class="reg-fields">
            <div class="dep-modal-error" data-object-error role="alert">${n(e.modalError)}</div>
            <div>
              <label class="dep-field"><span class="dep-field-label">楼宇名称</span><input class="pacom-input" name="bName" value="${n(f?.name??b.name)}" required ${a?"":"disabled"} /></label>
            </div>
            <div><span class="reg-label">管理范围</span><span class="pacom-row-sub">${v?"指定楼层":b.managedFloorMode==="whole"?"整栋":"管理范围待确认"} · ${v?n(c.map(g=>g.name).join("、")||"尚无已建楼层"):`地上 ${b.aboveFloors} 层 · 地下 ${b.belowFloors} 层${b.hasRoof?" · 含 RF":""}`}</span></div>
            <div class="dep-param-grid">
              ${v?"":`
                <label class="dep-field"><span class="dep-field-label">规划地上层数</span><input class="pacom-input" name="bAbove" type="number" min="0" max="${Ht.above}" value="${n(f?.above??b.aboveFloors)}" ${a?"":"disabled"} /></label>
                <label class="dep-field"><span class="dep-field-label">规划地下层数</span><input class="pacom-input" name="bBelow" type="number" min="0" max="${Ht.below}" value="${n(f?.below??b.belowFloors)}" ${a?"":"disabled"} /></label>
              `}
            </div>
            <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap;">
              ${v?'<span class="pacom-row-sub">指定楼层由本栋楼层清单维护。</span>':`<label style="display:inline-flex; align-items:center; gap:8px; font-size:14px; cursor:pointer;"><input type="checkbox" name="bRoof" ${f?.hasRoof??b.hasRoof?"checked":""} ${a?"":"disabled"} />含屋面层 (RF)</label>`}
              ${w.length>0?`<span class="pacom-row-sub">已建 ${c.length} 个楼层，待补齐 ${w.length} 层。</span>`:`<span class="pacom-row-sub">${e.hasFullSpatialInventory?"已建":"可见"} ${c.length} 个楼层</span>`}
            </div>
            <p class="reg-error" data-plan-impact role="status" hidden></p>
            <label class="dep-field"><span class="dep-field-label">总建筑面积（m²）</span><input class="pacom-input" name="bArea" type="number" min="0" step="any" value="${n(f?.area??b.areaSqm??"")}" ${a?"":"disabled"} /></label>
            ${Ns("building","bldImgUpload",f?.imageUrl??b.imageUrl,void 0,a&&o.spatial,!!f?.imageUrl&&f.imageUrl!==b.imageUrl)}
            ${Hi("building",b.id)}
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
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ce("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Za(e.modalError)}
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
      </dialog>`)}if(e.showBatchModal&&p){const f=e.sortedBuildingFloors(p.id),{counts:c,duplicates:v,missing:w,ready:g}=kl(e.pendingBatchUploads,f),I=c.size,S=v.size>0,h=Array.from(c.keys()).filter(d=>!!f.find($=>$.id===d)?.plan).length;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="批量导入平面底图">
        <div class="dep-modal-card dep-modal-card--wide">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">批量导入楼层图</h3><span class="pacom-row-sub">${n(e.tree.projects.find(d=>d.id===p.projectId)?.name??"")} / ${n(p.name)}</span>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ce("x",16)}</button>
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
            ${S?`<div class="pacom-banner pacom-banner--critical" style="padding:10px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">检测到 ${v.size} 个目标楼层被多张文件重复匹配</span>
                       <span class="pacom-banner-sub">每个楼层仅允许导入 1 张底图，请移除重复项或指定其他楼层后再导入。</span>
                     </div>
                   </div>`:h>0?`<div class="pacom-banner" style="padding:10px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">其中 ${h} 个目标楼层已有底图，导入后将升级底图版本</span>
                         <span class="pacom-banner-sub">已关联设备的楼层将保留硬件绑定并标记「换图待核对」。</span>
                       </div>
                     </div>`:""}
            ${e.pendingBatchUploads.length>0?`<div style="display:flex; flex-direction:column; gap:8px;">
                    <div class="pacom-row-sub" role="status">已匹配 ${I} 层 · 待选 ${w} 张 · 重复 ${v.size} 层</div>
                    <div style="display:grid; grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:8px;">
                      ${e.pendingBatchUploads.map(d=>{const $=!!(d.matchedFloorId&&v.has(d.matchedFloorId)),G=d.matchedFloorId?!!f.find(Q=>Q.id===d.matchedFloorId)?.plan:!1;return`
                          <div class="pacom-receipt-item" style="padding:8px 10px; gap:8px; ${$?"box-shadow:inset 0 0 0 1px var(--pacom-status-critical);":""}">
                            <div style="min-width:0; flex:1;">
                              <div style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:14px;" title="${n(d.file.name)}">${n(d.file.name)}</div>
                              ${$?'<span class="pacom-row-sub" style="color:var(--pacom-status-critical);">目标层重复，请改选或移除</span>':G?'<span class="pacom-row-sub">将覆盖已有底图</span>':d.matchedFloorId?"新底图":"待选目标楼层"}
                            </div>
                            <select class="pacom-select" name="overrideFloor_${n(d.id)}" style="width:104px; flex:none;" ${e.batchBusy?"disabled":""} data-batch-override-floor="${n(d.id)}" aria-label="指定目标楼层">
                              <option value="">未分配</option>
                              ${f.map(Q=>`<option value="${n(Q.id)}" ${d.matchedFloorId===Q.id?"selected":""}>${n(Q.name)}</option>`).join("")}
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
              <button type="button" class="pacom-btn pacom-btn--primary" data-confirm-batch-upload="1" ${!g||e.batchBusy||!a||!o.spatial?"disabled":""}>确认导入（${I} 层）</button>
            </div>
          </div>
        </div>
      </dialog>`)}if(e.copyZoneSourceFloorId&&p){const f=t.floors.find(v=>v.id===e.copyZoneSourceFloorId),c=e.sortedBuildingFloors(p.id).filter(v=>v.id!==e.copyZoneSourceFloorId);f&&c.length>0&&s.push(`
        <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="复用功能区至其他楼层">
          <div class="dep-modal-card">
            <div class="dep-modal-head">
              <h3 class="dep-modal-title">复用 ${n(f.name)} 功能区至其他楼层</h3>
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
                ${c.map(v=>{const w=e.copyTargetFloorIds.has(v.id),g=t.zones.filter(I=>I.floorId===v.id).length;return`
                      <label class="pacom-btn pacom-btn--sm" style="cursor:pointer; ${w?"box-shadow:0 0 0 1.5px var(--pacom-accent-solid);":""}">
                        <input type="checkbox" name="copyFloor_${n(v.id)}" data-copy-target-floor="${n(v.id)}" ${w?"checked":""} style="margin:0;" />
                        <span>${n(v.name)}${g>0?` (${g}区)`:""}</span>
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
                <select class="pacom-select" name="devPreset">${Ws.map(c=>`<option value="${c.key}">${c.label}</option>`).join("")}</select>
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
      </dialog>`)}if(e.groupModal){const f=e.groupModal.mode==="edit"&&e.groupModal.groupId?e.groups.find($=>$.id===e.groupModal.groupId)??null:null,c=e.groupModal.track,v=Gs[c],w=v.includes(e.groupModal.draftType)?e.groupModal.draftType:v[0],g=new Set(e.groupModal.draftMemberIds),I=c==="mesh_auto"?e.floorDevices.filter($=>$.category==="gateway"):[],S=new Set(I.map($=>$.id));c==="mesh_auto"&&S.forEach($=>g.add($));const h=c==="mesh_auto"?e.floorDevices.filter($=>nn($)&&$.category!=="gateway"):e.floorDevices,d=c==="mesh_auto"&&w.includes("灯")&&!h.some($=>$.category==="lighting"&&g.has($.id));s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${f?"编辑设备分组":"新建设备分组"}">
        <form class="dep-modal-card" data-save-group="${n(f?.id??"")}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${f?"编辑设备分组":"新建设备分组"}</h3>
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
                  ${v.map($=>`<option value="${$}" ${w===$?"selected":""}>${$}</option>`).join("")}
                </select>
              </label>
            </div>
            ${c==="mesh_auto"?`<div class="pacom-receipt-item" style="padding:8px 12px;">
                     <span style="font-size:13px;">
                       <strong>基础设施网关</strong>
                       <span class="pacom-row-sub"> ｜ ${I.length>0?n(I.map($=>$.name).join("、")):"本层暂未登记边缘网关"}</span>
                     </span>
                     <span class="pacom-badge pacom-badge--accent">自动同步</span>
                     ${I.map($=>`<input type="hidden" name="gMemberIds" value="${n($.id)}" />`).join("")}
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
                  <span>选择末端成员（可选 ${h.length} 台）</span>
                  ${xn("分组成员规则","端侧蓝牙 Mesh 自治组会自动将边缘网关纳入同步基础设施，此处只需勾选末端传感与执行设备；云端业务分组可自由混选本层所有设备。")}
                </span>
                ${c==="mesh_auto"&&h.some($=>$.category==="lighting"||$.category==="sensor")?'<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-group-select-ls="1">一键勾选本层照明与传感</button>':""}
              </div>
              <div class="dep-check-list">
                ${h.length===0?'<div class="pacom-row-sub" style="padding:12px; text-align:center;">本层暂无可选末端设备，请先在「设备标记」或「设备列表」中新增设备。</div>':h.map($=>{const G=g.has($.id);return`
                            <label class="dep-check-item">
                              <span style="display:inline-flex; align-items:center; gap:8px; min-width:0;">
                                <input type="checkbox" name="gMemberIds" data-group-draft-member="1" value="${n($.id)}" ${G?"checked":""} />
                                <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${n($.name)}</span>
                              </span>
                              <span class="pacom-badge pacom-badge--neutral">${ho[$.category]}</span>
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
      </dialog>`)}if(e.connModal){const f=e.connModal.mode==="edit"&&e.connModal.connectionId?e.connections.find(d=>d.id===e.connModal.connectionId)??null:null,c=e.connFormDraft,v=f?.projectId??c?.projectId??"",w=t.buildings.filter(d=>d.projectId===v),g=c?.buildingId??f?.buildingId??"",I=g?e.sortedBuildingFloors(g):[],S=c?.floorId??f?.floorId??"",h=c?.protocol??f?.protocol??"bacnet_ip";s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${f?"编辑接入通道":"新增接入通道"}">
        <form class="dep-modal-card" data-save-conn="${n(f?.id??"")}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${f?"编辑接入通道":"新增子系统接入通道"}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ce("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Za(e.modalError)}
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
                  ${w.map(d=>`<option value="${n(d.id)}" ${g===d.id?"selected":""}>${n(d.name)}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">服务楼层</span>
                <select class="pacom-select" name="cFloor" ${g?"":"disabled"}>
                  <option value="">${g?"整栋 / 不限楼层":"全项目不限楼层"}</option>
                  ${I.map(d=>`<option value="${n(d.id)}" ${S===d.id?"selected":""}>${n(d.name)}</option>`).join("")}
                </select>
              </label>
            </div>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">协议类型</span>
                <select class="pacom-select" name="cProto">
                  ${[["bacnet_ip","空调 / BACnet IP"],["modbus_tcp","电表 / Modbus TCP"],["modbus_rtu","RS485 / Modbus RTU"],["dali","照明 / DALI-2"],["mqtt","空气质量 / MQTT"],["knx","楼宇总线 / KNX"]].map(([d,$])=>`<option value="${d}" ${h===d?"selected":""}>${$}</option>`).join("")}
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
      </dialog>`)}if(e.showFreezeModal){const c=t.floors.find($=>$.id===e.freezeTargetFloorId&&e.session.scope.allowedFloorIds.includes($.id))?.id??"",v=t.floors.find($=>$.id===c),w=c?Wn(e,c):null,g=c&&!w?.deferred?ei(e,c):null,I=!w||w.deviceCount===0,S=!!w?.deferred,h=!!g,d=!!w?.readyForFormalFreeze&&!h;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="交付冻结与阶段留档">
        <form class="dep-modal-card" data-confirm-freeze="${n(c)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${d?"正式交付冻结":"交付冻结与阶段留档"}</span>
              ${xn("正式冻结与阶段留档区别","仅当底图、点位标记、绑定复核、在线入网、边缘同步及最新全层自检（FTT）全部通过时，才允许生成「正式冻结」基线；参数或配置变更后必须重新同步并重测；存在待补项时仅支持保存「阶段留档（草稿）」。")}
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ce("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Za(e.modalError)}
            <div class="dep-field"><span class="dep-field-label">目标楼层</span><strong>${n(Oa(t,c,!0))}</strong></div>
            ${S?`<div class="pacom-banner" style="padding:12px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">${n(v?.name??"")} 当前标为「本期不纳入」</span>
                       <span class="pacom-banner-sub">暂缓楼层不参与本期交付冻结；如需纳入验收，请先在门控矩阵点击「恢复纳入」。</span>
                     </div>
                   </div>`:I?`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">本层尚无已登记设备（0 / 0）</span>
                         <span class="pacom-banner-sub">禁止为空楼层生成阶段留档或正式冻结快照，请先在「设备标记」添加并配置设备。</span>
                       </div>
                     </div>`:h&&g?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                         <div class="pacom-banner-text">
                           <span class="pacom-banner-title">${g.status==="delivered"?`当前基线已完成签收交付（${n(g.batch.versionTag)}）`:`当前基线已正式冻结待签收（${n(g.batch.versionTag)}）`}</span>
                           <span class="pacom-banner-sub">${g.status==="delivered"?"当前配置与图纸点位无新增变更，无需重复冻结；可直接点击下方「查看交付」追溯签收凭证。":"当前配置与图纸点位无新增变更，无需重复冻结；可直接点击下方「去签收」完成接收方签收。"}</span>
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
            ${I||S||h?"":`<label class="dep-field">
                     <span class="dep-field-label">基线 / 留档备注</span>
                     <input class="pacom-input" name="freezeNote" placeholder="如：首期调试验收基线冻结" value="${n(e.freezeNoteDraft??(d?"全层自检通过，正式交付冻结":"阶段性施工留档（待补齐剩余门控项后正式冻结）"))}" />
                   </label>`}
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              ${h&&g?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-snapshot="${n(g.batch.id)}">${g.status==="delivered"?"查看交付":tn(e,g.batch).canSignOff?"去签收":"查看快照"}</button>`:`
                    ${!I&&!S&&!d&&!e.session.scope.allowedZoneIds?.length&&o.stageSnapshot?`<button type="button" class="pacom-btn pacom-btn--primary" data-submit-stage-snapshot="${n(c)}" ${!a||e.writingSnapshot?"disabled":""}>保存阶段留档</button>`:""}
                    <button type="submit" class="pacom-btn ${d?"pacom-btn--primary":""}" ${!a||e.writingSnapshot||!d?'disabled title="需满足全部交付门控与最新自检后才可正式冻结"':""}>正式交付冻结</button>`}
            </div>
          </div>
        </form>
      </dialog>`)}if(e.snapshotDetailModal&&!e.snapshotDetailModal.meta){const{batch:f,error:c}=e.snapshotDetailModal;l=`<aside class="dep-evidence-dock" aria-label="交付证据"><div class="dep-evidence-card">
      <div class="dep-modal-head"><h3 class="dep-modal-title">${n(f.versionTag)}</h3><button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${Ce("x",16)}</button></div>
      <div class="dep-modal-body" role="status">${n(c||"正在读取交付证据…")}</div>
      <div class="dep-modal-foot">${c?'<button type="button" class="pacom-btn" data-retry-snapshot>重新读取</button>':""}</div>
    </div></aside>`}if(e.snapshotDetailModal?.meta){const{batch:f,meta:c}=e.snapshotDetailModal,v=tn(e,f,c),w=c.snapshotSource==="legacy_missing";l=`
      <aside class="dep-evidence-dock" aria-label="交付基线快照与签收"><div class="dep-evidence-card">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${n(f.versionTag)}</span>
              <span class="pacom-badge ${v.badgeCls}">${v.badgeLabel}</span>
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ce("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Za(e.modalError)}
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
                          ${c.devices.length===0?'<tr><td colspan="5" style="text-align:center; padding:16px;" class="pacom-row-sub">无设备快照明细</td></tr>':c.devices.map(g=>{const I=ba(g.connectivity,g.bound),S=g.placed&&g.planX!==void 0&&g.planY!==void 0?`${Math.round(g.planX*100)}% / ${Math.round(g.planY*100)}%`:g.placed?"已标记":"未标记";return`
                                      <tr>
                                        <td>
                                          <strong>${n(g.name)}</strong>
                                          <div class="pacom-row-sub">${n(g.zoneLabel)}</div>
                                        </td>
                                        <td style="white-space:nowrap;"><span class="pacom-row-sub">${S}</span></td>
                                        <td>
                                          <div style="font-size:13px;">${g.bound?`${n((g.protocol??"").toUpperCase())} ${n(g.address??"")}`:"未绑定"}</div>
                                          <div class="pacom-row-sub">${n(g.gatewayName??"—")}${g.portOrChannel?` ｜ ${n(g.portOrChannel)}`:""}</div>
                                        </td>
                                        <td><span class="pacom-row-sub">${n(g.paramsSummary??"未记录参数")}</span><div>${g.diagnostic?`${g.diagnostic.mode==="demo"?"演示回读":"现场回读"} · ${n(g.diagnostic.recordedAt)} · ${n(g.diagnostic.requestId)}`:"无逐设备回执记录"}</div></td>
                                        <td style="white-space:nowrap;">
                                          <span class="pacom-badge ${g.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${g.physicalInstalled?"已复核":"待复核"}</span>
                                          <span class="pacom-badge ${I.cls}" style="margin-left:4px;">${I.label}</span>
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
      </aside>`}if(e.planSwapReviewFloorId){const f=t.floors.find(I=>I.id===e.planSwapReviewFloorId),c=e.planChangeAlerts[e.planSwapReviewFloorId],w=(e.planSwapReviewFloorId===e.activeFloorId?e.floorDevices:e.buildingDevicesByFloor.get(e.planSwapReviewFloorId)??[]).filter(I=>!!I.planPoint),g=e.lightMarkers.filter(I=>I.floorId===e.planSwapReviewFloorId);if(f&&c){const I=kn(f),S=a&&e.session.scope.allowedFloorIds.includes(f.id)&&!e.session.scope.allowedZoneIds?.length,h=I?"先回到该层配置，复核管理边界后再确认点位。":S?"":"确认全层点位需要该楼层的完整部署权限。",d=[...w.map($=>({name:$.name,point:$.planPoint})),...g.map($=>({name:$.label,point:$}))];s.push(`
        <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="换图影响核对清单">
          <div class="dep-modal-card">
            <div class="dep-modal-head">
              <h3 class="dep-modal-title">换图影响核对（${n(f.name)} ｜ v${c.previousVersion} → v${c.currentVersion}）</h3>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ce("x",16)}</button>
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
                ${d.length?d.map(({name:$,point:G})=>`<div class="dep-check-item">
                  <span>${n($)}</span>
                  <span class="pacom-row-sub">${Math.round(G.x*100)}%, ${Math.round(G.y*100)}%</span>
                </div>`).join(""):'<div class="pacom-row-sub">本层尚无已标记的设备或灯点。</div>'}
              </div>
              ${h?`<p class="pacom-row-sub">${n(h)}</p>`:""}
            </div>
            <div class="dep-modal-foot">
              <button type="button" class="pacom-btn" data-close-modals="1">返回画布拖拽微调</button>
              <button type="button" class="pacom-btn pacom-btn--primary" data-clear-plan-alert="${n(f.id)}" ${h?"disabled":""}>确认点位核对无误</button>
            </div>
          </div>
        </dialog>`)}}if(e.confirmDialog){const f=e.confirmDialog;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${n(f.title)}">
        <div class="dep-modal-card dep-modal-card--sm">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${n(f.title)}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ce("x",16)}</button>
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
            <button type="button" class="pacom-drawer-close" data-close-lightbox="1" aria-label="关闭预览">${Ce("x",16)}</button>
          </div>
          <div class="dep-lightbox-body">
            <img src="${n(e.lightboxPlan.imageUrl)}" alt="${n(e.lightboxPlan.title)}" />
          </div>
        </div>
      </dialog>`),{dialogs:s.join(""),evidenceDock:l}}const Zi={pdf:["application/pdf"],jpg:["image/jpeg"],jpeg:["image/jpeg"],png:["image/png"],webp:["image/webp"],txt:["text/plain"],csv:["text/csv","text/plain","application/vnd.ms-excel"],xls:["application/vnd.ms-excel"],xlsx:["application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"],doc:["application/msword"],docx:["application/vnd.openxmlformats-officedocument.wordprocessingml.document"],dwg:["image/vnd.dwg","application/acad","application/x-acad","application/dwg","image/x-dwg"]},Gi=4*1024*1024;function Ql(e,t){const a=e.split(".").at(-1)?.toLowerCase()??"",o=Object.hasOwn(Zi,a)?Zi[a]:void 0;if(!o||t&&t!=="application/octet-stream"&&!o.includes(t.toLowerCase()))throw new Error("文件名或文件类型不受支持，请选择图片、工程图纸或文档。");return o[0]}async function er(e,t){const a=e.getFloorDocContent?(await e.getFloorDocContent(t.id))?.fileUrl:e.mode==="demo"?t.fileUrl:"";if(!a||a.length>Math.ceil(Gi/3)*4+170)throw new Error("附件内容不可用或超过 4 MB。");const o=a.indexOf(","),s=/^data:([\w.+/-]*);base64$/i.exec(a.slice(0,o));if(!s||o<0)throw new Error("附件内容格式无效。");const l=Ql(t.name,s[1]??""),i=atob(a.slice(o+1));if(!i.length||i.length>Gi)throw new Error("请选择非空且不超过 4 MB 的附件。");return{type:l,url:`data:${l};base64,${a.slice(o+1)}`,blob:new Blob([Uint8Array.from(i,p=>p.charCodeAt(0))],{type:l})}}function tr(e,t){const a=URL.createObjectURL(t),o=document.createElement("a");o.href=a,o.download=e,document.body.append(o);try{o.click()}finally{o.remove(),setTimeout(()=>URL.revokeObjectURL(a),1e3)}}function es(e,t,a,o,s,l){return!o||!a.canEditDeployment||!Ka(t,a,e)?"删除需要整个楼层的管理权限。":l?.state!=="loaded"||!s||s.some(i=>i.floorId!==e)?"整层设备清单尚未核实，请重新读取。":fl(s)}function Ki(e,t,a,o,s,l,i){const p=a.buildings.filter(d=>e==="project"?d.projectId===t:d.id===t),b=new Set(p.map(d=>d.id)),f=e==="project"?t:p[0]?.projectId,c=a.floors.filter(d=>b.has(d.buildingId)),v=s&&o.canEditDeployment&&f!==void 0&&a.projects.some(d=>d.id===f)&&o.allowedProjectIds.includes(f)&&p.every(d=>o.allowedBuildingIds.includes(d.id))&&c.every(d=>o.allowedFloorIds.includes(d.id))&&!o.allowedZoneIds?.length,w=new Map;for(const d of c){const $=l.get(d.id);v&&$&&i[d.id]?.state==="loaded"&&$.every(G=>G.floorId===d.id)&&w.set(d.id,$)}const g=new Map;let I=!1;function S(){if(!v)return{state:"blocked",reason:"删除需要整个对象的管理权限。"};if(!I&&g.size)return{state:"retry",reason:[...g.values()].some(G=>G==="forbidden")?"部分楼层的设备清单无权读取，暂时无法核实删除条件。":"楼层设备清单读取失败，暂时无法核实删除条件。"};if(w.size!==c.length)return{state:"checking",reason:"正在核对该对象的楼层设备清单…"};const d=fl([...w.values()].flat());return{state:d?"blocked":"ready",reason:d}}async function h(d,$){if(I||!v)return;const G=c.filter(Q=>!w.has(Q.id));I=!0;try{for(let Q=0;Q<G.length&&$();Q+=4)await Promise.all(G.slice(Q,Q+4).map(async de=>{try{const pe=await d(de.id);if(pe.some(ue=>ue.floorId!==de.id))throw new Error("设备清单与楼层不符");w.set(de.id,pe),g.delete(de.id)}catch(pe){g.set(de.id,ga(pe).status)}}))}finally{I=!1}}return{kind:e,id:t,status:S,readMissing:h}}function Nc(){let e=null,t=null;function a(){e&&(e.hasAttribute("data-dep-info")&&e.setAttribute("aria-expanded","false"),e.removeAttribute("aria-describedby"),e=null),t&&(t.remove(),t=null)}function o(b,f){const c=b.getBoundingClientRect(),v=f.getBoundingClientRect(),w=16,g=8;let I=c.left+c.width/2-v.width/2;I=Math.max(w,Math.min(window.innerWidth-v.width-w,I));let S=c.bottom+g;S+v.height+w>window.innerHeight&&(S=c.top-v.height-g),S=Math.max(w,Math.min(window.innerHeight-v.height-w,S)),b.hasAttribute("data-dep-hint")&&window.matchMedia("(min-width: 961px)").matches&&c.right+g+v.width<=window.innerWidth-w&&(I=c.right+g,S=Math.max(w,Math.min(window.innerHeight-v.height-w,c.top+(c.height-v.height)/2))),f.style.left=`${Math.round(I)}px`,f.style.top=`${Math.round(S)}px`}function s(b){const f=b.hasAttribute("data-dep-hint"),c=(b.dataset.depHint??b.dataset.depInfo)?.trim();if(!c)return;if(e===b){f||a();return}a(),e=b,f||b.setAttribute("aria-expanded","true");const v=document.createElement("div");v.className="pacom-info-popover",f&&(v.dataset.passive=""),v.setAttribute("role","tooltip"),v.textContent=c,v.id="dep-active-info",b.setAttribute("aria-describedby",v.id),(b.closest("dialog:modal")??document.body).appendChild(v),t=v,o(b,v)}const l=b=>{const f=b.target;t&&(t.contains(f)||e?.contains(f))||a()},i=b=>{b.key==="Escape"&&t&&(b.preventDefault(),b.stopImmediatePropagation(),e?.hasAttribute("data-dep-info")&&e.focus({preventScroll:!0}),a())},p=()=>{e&&t&&(document.body.contains(e)?o(e,t):a())};return document.addEventListener("click",l),document.addEventListener("keydown",i),window.addEventListener("resize",p),window.addEventListener("scroll",p,!0),{bind(b){e&&!document.body.contains(e)&&a(),b.querySelectorAll("[data-dep-hint]").forEach(f=>{f.addEventListener("pointerenter",c=>{c.pointerType!=="touch"&&s(f)}),f.addEventListener("focus",()=>{f.matches(":focus-visible")&&s(f)}),f.addEventListener("pointerleave",()=>{e===f&&!f.matches(":focus-visible")&&a()}),f.addEventListener("blur",()=>{e===f&&a()})}),b.querySelectorAll("[data-dep-info]").forEach(f=>{f.addEventListener("click",c=>{c.preventDefault(),c.stopPropagation(),s(f)})})},close:a,destroy(){a(),document.removeEventListener("click",l),document.removeEventListener("keydown",i),window.removeEventListener("resize",p),window.removeEventListener("scroll",p,!0)}}}const ar={lighting:{title:"人感与光感自治参数",help:"保存后需重新同步边缘配置并执行全层自检。",fields:[["offDelayMin","自动关灯延时 (分)",1,180],["restoreMin","恢复自动延时 (分)",1,180],["luxOn","开灯光感门限 (lx)",10,2e3],["luxOff","关灯光感门限 (lx)",10,2e3]]},hvac:{title:"暖通温控与保护参数",help:"设定温度安全边界与无人节能回退。",fields:[["coolMinC","制冷下限 (°C)",16,30,.5],["heatMaxC","制热上限 (°C)",16,32,.5],["unoccupiedDelayMin","无人节能延时 (分)",1,240],["minCycleMin","防频繁启停 (分)",1,30]]},gateway:{title:"网关离线自治与心跳策略",help:"配置断网期间的本地联动与边缘缓存。",fields:[["heartbeatSec","心跳周期 (秒)",5,300],["offlineHoldMin","断网自治保持 (分)",5,1440],["cacheFlushSec","边缘缓存刷新间隔 (秒)",10,600]]},meter:{title:"智能电表计量采集参数",help:"配置轮询周期、互感器变比与需量统计窗口。",fields:[["pollSec","采集轮询周期 (秒)",5,300],["ctRatio","CT 变比倍率",1,1e3],["demandWindowMin","需量滑窗周期 (分)",5,60]]}},Uc=new Set(Object.values(ar).flatMap(e=>e.fields.map(([t])=>t)));function Vc(e){if(e===null)return!0;if(!e||typeof e!="object"||Array.isArray(e))return!1;const t=Object.entries(e);return t.length>0&&t.every(([a,o])=>Uc.has(a)&&Number.isFinite(o))}function nr(e){return ar[e==="hvac"||e==="gateway"||e==="meter"?e:"lighting"]}function Hc(e,t){if(t.category==="sensor")return'<div class="dep-drawer-section"><p role="status">该类设备暂无可编辑自治参数。</p></div>';const a=e.deviceParams.get(t.id);if(!a||a.state==="error")return`<div class="dep-drawer-section"><p role="status">${n(a?.message??"尚未读取设备参数。")}</p>
      <button type="button" class="pacom-btn" data-retry-device-params>重新读取参数</button></div>`;const{title:o,help:s,fields:l}=nr(t.category),i=e.canEdit&&e.caps.deviceParams?"":"disabled";return`<form data-save-dev-params="${n(t.id)}" class="dep-drawer-section">
    <div><div class="dep-drawer-section-title">${o}</div><div class="pacom-row-sub">${a.values?s:"本设备尚未配置自治参数。"}</div></div>
    <div class="dep-param-grid">${l.map(([p,b,f,c,v],w)=>{const g=a.values?.[p];return`<label class="dep-field"${l.length===3&&w===2?' style="grid-column:span 2;"':""}><span class="dep-field-label">${b}</span>
        <input class="pacom-input" name="${p}" type="number" min="${f}" max="${c}" step="${v??1}" value="${Number.isFinite(g)?g:""}" ${i}></label>`}).join("")}</div>
    <button class="pacom-btn pacom-btn--primary" type="submit" disabled>保存设备参数</button>
  </form>`}function Yi(e,t,a){if(t.category==="sensor")return null;const o={...a};let s=!1;for(const[l]of nr(t.category).fields){const i=e.elements.namedItem(l);if(!(!i||i.value===i.defaultValue)){if(!i.value.trim()||!i.validity.valid||!Number.isFinite(i.valueAsNumber))return null;i.valueAsNumber!==a?.[l]&&(o[l]=i.valueAsNumber,s=!0)}}return s?o:null}function Ks(e){return e.map(t=>`${t.x*1e3},${t.y*1e3}`).join(" ")}function ti(e,t,a={}){const o=e.managementBoundary,s=[],l=[];o?.mode==="partial"&&s.push(`<polygon class="plan-management-line${kn(e)?" needs-review":""}" points="${Ks(o.vertices)}"><title>${n(o.areaName)}</title></polygon>`);for(const i of t){if(i.floorId!==e.id||!i.outline||i.id===a.omitId)continue;const p=a.selectedId===i.id,b=Zn(i,e),f=a.action==="filter-zone"&&p?"all":i.id,c=a.action?` data-${a.action}="${n(f)}"`:"",v=a.detail?.(i),w=n(i.name+(b?" · 待复核":"")+(v?` · ${v}`:""));if(s.push(`<polygon class="plan-zone-shape${p?" is-selected":""}${b?" needs-review":""}" data-zone-shape="${n(i.id)}" points="${Ks(i.outline.vertices)}"${c}><title>${w}</title></polygon>`),a.labels===!1)continue;const g=xr(i.outline.vertices);if(!g)continue;const I=`left:${g.x*100}%;top:${g.y*100}%`;l.push(c?`<button type="button" class="plan-zone-label" style="${I}"${c} aria-pressed="${p}">${w}</button>`:`<span class="plan-zone-label" style="${I}">${w}</span>`)}return`<svg class="plan-area-layer" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">${s.join("")}</svg>${l.join("")}`}function yo(e,t,a){return e?t?"":`disabled title="${n(a)}"`:'disabled title="当前角色为只读权限"'}function or(e,t,a){const o=n(e);return`<button type="button" class="pacom-square-icon-btn" popovertarget="${o}" data-object-actions="${o}" aria-label="${n(t)}的更多操作">${Ce("more-horizontal",16)}</button>
    <div popover="auto" id="${o}" class="dep-action-popover" role="group" aria-label="${n(t)}的操作">${a}</div>`}function sr(e,t=!1){if(!e.drawerOpen||e.activeNav!=="device_marking"&&e.activeNav!=="device_list")return"";const a=e.floorDevices.find(I=>I.id===e.selectedId)??null;if(!a)return"";const{canEdit:o,caps:s}=e,l=e.meshRoles[a.id]??{proxy:!1,relay:!1,meshUuid:Vl(e.activeFloorId)},i=e.lightMarkers.filter(I=>I.deviceId===a.id),p=ba(a.connectivity,!!a.hardwareBinding),b=yo(o,s.lightMarkers,"待后端回路灯点接口对接"),f=yo(o,s.meshRoles,"待后端蓝牙 Mesh 接口对接"),c=yo(o,s.manageDevice,"待后端设备管理接口对接"),v=e.tree.zones.filter(I=>I.floorId===e.activeFloorId),w=e.floorDevices.filter(I=>I.category==="gateway"),g=e.bindingDraft&&e.bindingDraft.deviceId===a.id?e.bindingDraft:{deviceId:a.id,gatewayId:a.hardwareBinding?.gatewayId??(a.category==="gateway"?a.id:w[0]?.id??""),protocol:a.hardwareBinding?.protocol??Zs[0],networkAddress:a.hardwareBinding?.networkAddress??"",portOrChannel:a.hardwareBinding?.portOrChannel??"",modbusUnitId:String(a.hardwareBinding?.modbusUnitId??""),physicalInstalled:a.physicalInstalled};return`
    <aside class="dep-docked-drawer ${t?"dep-docked-drawer--sticky":""}" aria-label="设备配置抽屉">
      <div class="pacom-drawer-head">
        <div style="min-width:0; flex:1;">
          <div class="dep-drawer-title-row">
            <h3 class="pacom-drawer-title">${n(a.name)}</h3>
            <span class="pacom-badge ${p.cls}">${p.label}</span>
          </div>
          <div class="pacom-row-sub" style="margin-top:3px;">
            ${n(e.getZoneLabel(a.logicalZoneId))} ｜ ${n(ho[a.category])} ｜ v${a.version}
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
                ${v.map(I=>`<option value="${n(I.id)}" ${a.logicalZoneId===I.id?"selected":""}>${n(I.name)}</option>`).join("")}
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
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-add-light-marker="${n(a.id)}" ${b}>+ 添加灯点</button>
                </div>
                ${i.length===0?'<span class="pacom-row-sub">可切至画布「回路灯点」直接点图落点，或点右上角添加</span>':i.map(I=>`
                          <div class="pacom-receipt-item" style="padding:8px 10px;">
                            <span style="font-size:14px;"><strong>${n(I.channel)}</strong> ｜ ${n(I.label)}</span>
                            <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-del-light-marker="${n(I.id)}" ${b}>删除</button>
                          </div>`).join("")}
              </div>`:""}

          ${nn(a)?`
              <div class="dep-drawer-section">
                <div class="dep-drawer-section-head">
                  <span class="dep-drawer-section-title">
                    <span>蓝牙 Mesh 节点角色</span>
                    ${xn("蓝牙 Mesh 角色说明","Proxy 代理建议每层启用 2–3 个供现场移动端接入；Relay 中继建议控制在总节点 10% 以内，面板默认关闭以避免广播风暴。")}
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
                    ${w.length===0?'<option value="">本层暂未登记网关（请先添加边缘网关）</option>':`<option value="">请选择上游网关</option>${w.map(I=>`<option value="${n(I.id)}" ${g.gatewayId===I.id?"selected":""}>${n(I.name)}${I.connectivity==="offline"?"（离线）":""}</option>`).join("")}`}
                  </select>
                </label>`:`<input type="hidden" name="gatewayId" value="${n(a.id)}" />`}
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">通信协议</span>
                <select class="pacom-select" name="protocol" data-binding-field="protocol" ${o?"":"disabled"}>
                  ${Zs.map(I=>`<option value="${I}" ${g.protocol===I?"selected":""}>${I.toUpperCase()}</option>`).join("")}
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
          </form>`:Hc(e,a)}
      </div>
    </aside>
  `}function Wc(e){const{tree:t,canEdit:a,caps:o}=e;if(t.projects.length===0)return`
      <div class="dep-work-row--canvas">
        <main class="pacom-spatial-stage" style="flex:1; min-width:0; display:flex; align-items:center; justify-content:center; padding:24px;">
          <div style="max-width:480px; width:100%;">${sn(a,o.spatial,"map-pin")}</div>
        </main>
      </div>`;const s=e.activeBuildingId?e.sortedBuildingFloors(e.activeBuildingId):[],l=s.find(d=>d.id===e.activeFloorId)??s[0],i=e.floorDevices,p=t.zones.filter(d=>d.floorId===e.activeFloorId),b=e.drawerOpen?i.find(d=>d.id===e.selectedId)??null:null,f=e.canvasSearch.trim().toLowerCase(),c=i.filter(d=>!(e.deviceFilter==="unverified"&&d.physicalInstalled||e.deviceFilter==="unplaced"&&d.planPoint||f&&!`${d.name} ${e.getZoneLabel(d.logicalZoneId)}`.toLowerCase().includes(f))),v=i.filter(d=>!d.planPoint).length,w=e.planChangeAlerts[e.activeFloorId]??null,g=i.find(d=>d.category==="lighting")??null,I=e.canvasBrush==="light_marker"&&b?.category==="lighting"&&a&&o.lightMarkers,S=!!l?.plan,h=yo(a,o.spatial,"待后端空间建档接口对接");return`
    <div class="dep-work-row--canvas">
      <main class="pacom-spatial-stage" style="flex:1; min-width:0;">
        ${S?`
            <div class="pacom-hud-search-wrap dep-marking-search" data-open="${e.hudPoolOpen}">
              <button type="button" class="pacom-btn dep-open-compact-search" data-compact-search aria-label="搜索设备与打开设备池">${Ce("search",16)}</button>
              <div class="pacom-hud-bar" style="padding:0 6px 0 12px;">
                ${Ce("search",16)}
                <input class="pacom-hud-input" name="canvasSearch" data-dep-canvas-search placeholder="搜索本层设备或功能区…" value="${n(e.canvasSearch)}" aria-label="搜索本层设备" />
                <button type="button" class="pacom-hud-pill" style="${e.hudPoolOpen?"background:var(--pacom-selected-layer); color:var(--pacom-text-primary);":""}" data-toggle-hud-pool="1">设备池 ${i.length}${v>0?` ｜ 未标记 ${v}`:""}</button>
              </div>

              ${e.hudPoolOpen?`
                  <div class="pacom-hud-sheet">
                    <div class="pacom-hud-sheet-head">
                      <strong role="heading" aria-level="3" style="font-size:14px;">${n(l?.name??"当前楼层")} 设备池<span class="pacom-heading-count">（${c.length}）</span></strong>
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

        ${e.placingMode&&b?`<div class="dep-canvas-mode-pill" role="status">
                 <span>正在定位「${n(b.name)}」，请点击平面图落点</span>
                 <button type="button" class="dep-canvas-mode-cancel" data-toggle-place="1">取消</button>
               </div>`:I?`<div class="dep-canvas-mode-pill" role="status">
                   <span>回路灯点模式：点击平面图为「${n(b.name)}」布置灯点</span>
                   <button type="button" class="dep-canvas-mode-cancel" data-brush="device">退出</button>
                 </div>`:e.canvasBrush==="light_marker"?`<div class="dep-canvas-mode-pill" role="status">
                     <span>回路灯点模式：请先选择一台照明回路设备</span>
                     ${g?`<button type="button" class="dep-canvas-mode-cancel" data-pick-dev="${n(g.id)}">选中 ${n(Ti(g))}</button>`:""}
                   </div>`:w?`<div class="dep-canvas-mode-pill" role="status">
                       <span>底图已更新至 v${w.currentVersion}，请核对本层 ${i.filter(d=>d.planPoint).length} 个点位</span>
                       <button type="button" class="dep-canvas-mode-cancel" data-open-plan-swap-review="${n(e.activeFloorId)}">核对受影响点位</button>
                     </div>`:e.canvasBrush==="zone"&&l?.plan&&!p.some(d=>d.outline)?`<div class="dep-canvas-empty-hint" role="status"><span>本层尚无已绘制的功能区。</span>
                         <button type="button" class="pacom-btn" data-jump-floor-config="${n(l.id)}">前往楼层配置</button></div>`:l?.plan&&i.length===0?`<div class="dep-canvas-empty-hint" role="status">
                         <span>本层底图已就绪，点击右上角「+ 新增设备」即可开始标记</span>
                       </div>`:""}

        <div class="pacom-canvas-stage" data-role="dep-stage" style="cursor:${e.placingMode||I?"crosshair":"grab"};">
          ${l?.plan?`
              <div class="pacom-canvas-viewport" data-role="dep-viewport" style="transform: translate(${e.panX}px, ${e.panY}px) scale(${e.zoom});">
                <div class="pacom-plan-wrap" data-role="deploy-plan">
                  <img class="pacom-plan-img" src="${n(l.plan.imageUrl)}" alt="${n(l.name)} 平面底图" />
                  ${ti(l,p,{labels:e.canvasBrush==="zone"})}
                  ${i.filter(d=>d.planPoint).map(d=>{const $=a&&e.canvasBrush==="device"&&!e.placingMode,G=d.connectivity==="online"&&!d.physicalInstalled?"pacom-dot--warning":ba(d.connectivity,!!d.hardwareBinding).dot;return`
                        <button type="button" class="pacom-pin ${d.id===e.selectedId&&e.drawerOpen?"is-selected":""} ${d.connectivity==="offline"?"pacom-pin--offline":""} ${$?"is-draggable":""}"
                          style="left:${(d.planPoint.x*100).toFixed(2)}%; top:${(d.planPoint.y*100).toFixed(2)}%;"
                          data-pick-dev="${n(d.id)}" ${$?`data-drag-pin="${n(d.id)}"`:""}
                          title="${n(d.name)}${d.physicalInstalled?" ｜ 已复核":" ｜ 待复核"}${$?"（可直接拖拽调整坐标）":""}">
                          <span class="pacom-dot ${G}"></span>
                          <span>${n(Ti(d))}</span>
                        </button>`}).join("")}
                  ${e.canvasBrush==="light_marker"?e.lightMarkers.filter(d=>i.some($=>$.id===d.deviceId)).map(d=>`
                            <span class="dep-light-dot" style="left:${(d.x*100).toFixed(1)}%; top:${(d.y*100).toFixed(1)}%;" title="${n(d.label)}（${n(d.channel)}）">
                              ${Ce("sparkles",12)}<span>${n(d.label.slice(0,6))}</span>
                            </span>`).join(""):""}
                </div>
              </div>`:`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                  <div class="dep-empty-card" data-single-floor-drop="${n(e.activeFloorId)}" style="max-width:440px; width:100%;">
                    <div class="dep-empty-icon">${Ce("upload",20)}</div>
                    <strong class="dep-empty-title">${n(l?.name??"当前楼层")} 暂未上传 2D 平面底图</strong>
                    <span class="pacom-row-sub">${a&&o.spatial?"可直接将平面底图拖拽至此，或点击下方按钮原地上传，上传后立即在此标记设备。":"当前角色为只读权限，请联系项目管理员先为本层上传平面底图。"}</span>
                    ${a&&o.spatial?`<div style="display:flex; gap:8px; flex-wrap:wrap; justify-content:center;">
                             <label class="pacom-btn pacom-btn--primary" style="cursor:pointer;">
                               <span>上传 ${n(l?.name??"本层")} 平面底图</span>
                               <input type="file" name="markingNoPlanUpload_${n(e.activeFloorId)}" accept="image/*" data-upload-floor="${n(e.activeFloorId)}" style="display:none;" ${h} />
                             </label>
                             <button type="button" class="pacom-btn" data-jump-floor-config="${n(e.activeFloorId)}">前往项目配置</button>
                           </div>`:""}
                  </div>
                </div>`}
        </div>

        ${Yl(s,e.activeFloorId,"scrubber-floor")}

        ${S?`
            <div class="pacom-canvas-dock" role="toolbar" aria-label="标记图层与缩放">
              <div class="pacom-dock-modes" role="group" aria-label="标记工具">
                <button type="button" class="pacom-dock-btn" aria-pressed="${e.canvasBrush==="device"}" data-brush="device">设备标记</button>
                <button type="button" class="pacom-dock-btn" aria-pressed="${e.canvasBrush==="light_marker"}" data-brush="light_marker">回路灯点</button>
                <button type="button" class="pacom-dock-btn" aria-pressed="${e.canvasBrush==="zone"}" data-brush="zone">功能区</button>
              </div>
              <span class="pacom-dock-sep" aria-hidden="true"></span>
              <button type="button" class="pacom-dock-icon" data-dep-zoom="out" aria-label="缩小">${Ce("minus",16)}</button>
              <button type="button" class="pacom-dock-btn" style="padding:0 8px; font-variant-numeric:tabular-nums;" data-dep-zoom="reset" data-role="dep-zoom-label">${Math.round(e.zoom*100)}%</button>
              <button type="button" class="pacom-dock-icon" data-dep-zoom="in" aria-label="放大">${Ce("plus",16)}</button>
            </div>`:""}
      </main>
      ${sr(e,!1)}
    </div>
  `}function Zc(e){if(e.tree.projects.length===0)return sn(e.canEdit,e.caps.spatial,"list");const t=e.viewScope.level!=="floor",a=e.floorDevices,o=Sl(e),s=a.filter(S=>S.connectivity==="online").length,l=a.filter(S=>S.connectivity==="offline").length,i=a.filter(Xs).length,p=!!(e.listSearch.trim()||e.listStatusFilter!=="all"||e.listCategoryFilter!=="all"),b=e.floorDeviceLoadState??{},f=t?Object.entries(b).filter(([,S])=>S.state!=="loaded"):e.activeFloorId&&b[e.activeFloorId]&&b[e.activeFloorId].state!=="loaded"?[[e.activeFloorId,b[e.activeFloorId]]]:[],c=f.length>0,v=S=>c?"":`（${S}）`,w=t?Object.values(b).filter(S=>S.state==="loaded").length:c?0:1,g=c&&f.every(([,S])=>S.state==="forbidden"),I=c?w===0?g?"当前范围无权查看设备列表（403）":"当前范围设备列表读取失败，暂无法统计数量":`筛选结果 ${o.length} 台 · 已读取 ${a.length} 台（已读 ${w} 层，另有 ${f.length} 个楼层读取失败或无权查看）`:`筛选结果 ${o.length} 台 · 当前范围 ${a.length} 台（${s} 在线、${l} 离线${i?`、${i} 待入网`:""}）`;return`
    <div class="dep-work-row--list ${e.drawerOpen?"is-drawer-open":""}">
      <div class="dep-work-main">
        ${vs("设备展示","inventory-view",[["list","清单"],["topology","拓扑"]],e.inventoryView)}
        <div class="pacom-log-toolbar">
          <div class="pacom-log-filters">
            <input class="pacom-input" name="deviceListSearch" style="width:220px;" data-list-search placeholder="搜索设备名称或功能区…" value="${n(e.listSearch)}" aria-label="搜索设备列表" />
            <select class="pacom-select" name="deviceListFilter" data-list-filter aria-label="按设备状态筛选">
              <option value="all" ${e.listStatusFilter==="all"?"selected":""}>全部状态${v(a.length)}</option>
              <option value="online" ${e.listStatusFilter==="online"?"selected":""}>仅看在线${v(s)}</option>
              <option value="offline" ${e.listStatusFilter==="offline"?"selected":""}>仅看离线${v(l)}</option>
              ${i>0||e.listStatusFilter==="waiting"?`<option value="waiting" ${e.listStatusFilter==="waiting"?"selected":""}>待入网${v(i)}</option>`:""}
              <option value="unverified" ${e.listStatusFilter==="unverified"?"selected":""}>待物理复核${v(a.filter(S=>!S.physicalInstalled).length)}</option>
            </select>
            <select class="pacom-select" name="deviceCategoryFilter" data-list-cat-filter aria-label="按设备类别筛选">
              <option value="all" ${e.listCategoryFilter==="all"?"selected":""}>全部类别</option>
              ${Object.keys(ho).map(S=>`<option value="${S}" ${e.listCategoryFilter===S?"selected":""}>${ho[S]}</option>`).join("")}
            </select>
            <button type="button" class="pacom-square-icon-btn" data-refresh-dep="1" title="刷新设备列表" aria-label="刷新设备列表">${Ce("refresh-cw",16)}</button>
          </div>
          <span class="pacom-row-sub">${n(I)}</span>
        </div>

        ${e.inventoryView==="topology"?Xl(e,o):`<div class="pacom-table-card">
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
                ${o.length===0?a.length===0?c?`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>${g?"无权查看当前范围设备（403）":"设备列表读取失败"}</strong><span>${n(f.map(([,S])=>S.message).filter(Boolean).join("；")||"请刷新重试或联系管理员核对楼层权限。")}</span><button type="button" class="pacom-btn pacom-btn--sm" style="margin-top:6px;" data-refresh-dep="1">重新加载</button></div></td></tr>`:`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>当前范围暂无登记设备</strong><span>${t?"在设备标记中选择楼层后可登记设备。":"登记设备后可到楼层图上标记位置。"}</span>${!t&&e.canEdit&&e.caps.createDevice?'<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" style="margin-top:6px;" data-open-new-dev="1">+ 新增设备</button>':""}</div></td></tr>`:`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>暂无匹配筛选条件的设备</strong><span>可调整搜索关键词或清空状态与类别筛选条件。</span>${p?'<button type="button" class="pacom-btn pacom-btn--sm" style="margin-top:6px;" data-clear-list-filter="1">清空筛选</button>':""}</div></td></tr>`:o.map(S=>`
                          <tr style="${t?"":"cursor:pointer;"} ${S.id===e.selectedId&&e.drawerOpen?"background:var(--pacom-selected-layer);":""}" ${t?"":`data-open-dev-drawer="${n(S.id)}"`}>
                            <td>
                              <div style="font-weight:450;">${n(S.name)}</div>
                              <div class="pacom-row-sub">${t?n(Oa(e.tree,S.floorId,e.viewScope.level==="all-projects"))+" · ":""}${n(e.getZoneLabel(S.logicalZoneId))} ｜ ${n(ho[S.category])} ｜ v${S.version}</div>
                              <div class="dep-compact-meta">
                                <span class="pacom-badge ${S.hardwareBinding?"pacom-badge--neutral":"pacom-badge--warning"}">${S.hardwareBinding?S.hardwareBinding.protocol.toUpperCase():"未绑定"}</span>
                                <span class="pacom-badge ${S.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${S.physicalInstalled?"已复核":"待复核"}</span>
                                ${S.planPoint?"":'<span class="pacom-badge pacom-badge--warning">未标记</span>'}
                              </div>
                            </td>
                            <td class="dep-col-secondary"><span class="${S.planPoint?"dep-coordinates":"pacom-badge pacom-badge--warning"}">${S.planPoint?`${Math.round(S.planPoint.x*100)}%, ${Math.round(S.planPoint.y*100)}%`:"未标记"}</span></td>
                            <td class="dep-col-secondary">${S.hardwareBinding?`<strong>${n(S.hardwareBinding.protocol.toUpperCase())} · ${n(S.hardwareBinding.networkAddress)}</strong><div class="pacom-row-sub">${n(S.hardwareBinding.portOrChannel||"通道待登记")}</div>`:"未绑定"}</td>
                            <td class="dep-col-secondary"><span class="pacom-badge ${S.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${S.physicalInstalled?"已复核":"待复核"}</span></td>
                            <td>${(()=>{const h=ba(S.connectivity,!!S.hardwareBinding);return`<span class="pacom-badge ${h.cls}">${h.label}</span>`})()}</td>
                            <td class="dep-device-actions">
                              <div class="dep-object-actions">
                                ${t?`<button type="button" class="pacom-btn pacom-btn--sm" data-open-scoped-device="${n(S.id)}">查看设备</button>`:`<button type="button" class="pacom-btn pacom-btn--sm" data-view-binding="${n(S.id)}">查看绑定</button>
                                ${or("dep-device-"+S.id,S.name,`
                                ${S.hardwareBinding&&!S.physicalInstalled&&e.canEdit?`<button type="button" class="pacom-btn pacom-btn--sm" data-quick-verify-dev="${n(S.id)}">一键复核</button>`:""}
                                <button type="button" class="pacom-btn pacom-btn--sm" data-ping-dev="${n(S.id)}" ${e.canEdit?"":'disabled title="需部署编辑权限"'}>定位闪灯</button>
                                <button type="button" class="pacom-btn pacom-btn--sm" data-open-dev-params="${n(S.id)}">配置</button>
                                <button type="button" class="pacom-btn pacom-btn--sm" data-ftt-dev="${n(S.id)}" ${e.canEdit?"":'disabled title="当前角色为只读权限"'}>单机自检</button>`)}`}
                              </div>
                            </td>
                          </tr>`).join("")}
              </tbody>
            </table>
          </div>

        </div>`}
      </div>
      ${sr(e,!0)}
    </div>
  `}function Gc(e){if(e.tree.projects.length===0)return sn(e.canEdit,e.caps.spatial,"folder-kanban");const t=yo(e.canEdit,e.caps.deviceGroups,"待后端设备分组接口对接"),a=new Map(e.floorDevices.map(c=>[c.id,c])),o=e.groupSearch.trim().toLowerCase(),s=e.groups.filter(c=>[c.name,...c.deviceIds.map(v=>a.get(v)?.name??"")].some(v=>v.toLowerCase().includes(o))),l=s.filter(c=>c.track==="mesh_auto"),i=s.filter(c=>c.track==="cloud_biz"),p=s.find(c=>c.id===e.selectedGroupId)??s[0],b=c=>{const v=c.map(w=>a.get(w)?.name??w).slice(0,3);return v.length===0?"暂未编排成员设备":`${v.join("、")}${c.length>3?` 等 ${c.length} 台`:""}`},f=c=>{const v=c.deviceIds.map(g=>a.get(g)),w=c.track==="mesh_auto"&&c.groupType.includes("灯")&&!v.some(g=>g?.category==="lighting");return`
    <div class="pacom-setting-row dep-group-row" data-selected="${c.id===p?.id}">
      <div class="pacom-setting-meta" style="gap:4px;">
        <span class="pacom-setting-title" style="flex-wrap:wrap; row-gap:4px;">
          <button type="button" class="dep-text-button" data-select-group="${n(c.id)}" aria-expanded="${c.id===p?.id}">${n(c.name)}</button>
          <span class="pacom-badge pacom-badge--neutral" style="white-space:nowrap;">${n(c.groupType)}</span>
          ${w?'<span class="pacom-badge pacom-badge--warning" style="white-space:nowrap;">缺照明执行端</span>':""}
        </span>
        <span class="dep-group-desc">${c.deviceIds.length} 台成员 · ${v.filter(g=>!g||g.connectivity!=="online").length} 台待检查 ｜ ${n(b(c.deviceIds))}</span>
      </div>
      <div class="pacom-setting-control">
        <button type="button" class="pacom-btn pacom-btn--sm" data-test-group="${n(c.id)}" ${e.canEdit?"":'disabled title="需部署编辑权限"'}>组控测试</button>
        ${or("dep-group-"+c.id,c.name,`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-group="${n(c.id)}" ${t}>编辑</button>
        <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-group="${n(c.id)}" ${t}>删除</button>`)}
      </div>
    </div>`};return`
    <input type="search" class="pacom-input" aria-label="搜索分组或成员" placeholder="搜索组名或成员" data-group-search value="${n(e.groupSearch)}">
    <div class="dep-group-columns">
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title" style="display:inline-flex; align-items:center; gap:6px;">
            <span>端侧蓝牙 Mesh 自治组（${l.length}）</span>
            ${xn("端侧蓝牙 Mesh 自治组说明","用于照明与人感/光感本地自治联动，断网仍可端侧执行；系统会自动纳入本层蓝牙适配器或边缘网关以防状态漏报。")}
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
            ${xn("云端业务分组说明","适用于空调、标牌或行政部门批控场景，无需依赖蓝牙 Mesh 配网，可供空间总览与智能策略复用。")}
          </h2>
        </div>
        <div class="pacom-settings-card">
          ${i.length===0?`<div class="pacom-setting-row"><span class="pacom-row-sub">${o?"没有匹配的云端业务分组":"本层暂无云端业务分组"}</span></div>`:i.map(f).join("")}
        </div>
      </section>
    </div>
    ${p?`<section class="dep-section-card"><h3>${n(p.name)} · 成员</h3>${p.deviceIds.map(c=>{const v=a.get(c);return v?`<div class="pacom-setting-row"><span>${n(v.name)} <small>${n(ba(v.connectivity,!!v.hardwareBinding).label)}</small></span><button class="pacom-btn" data-topo-jump="${n(c)}">定位设备</button></div>`:"<p>成员资料不可用</p>"}).join("")||"<p>尚未添加成员</p>"}</section>`:""}
  `}function Kc(e){if(e.tree.projects.length===0)return sn(e.canEdit,e.caps.spatial,"waypoints");const t=e.floorDevices,a=t.filter(s=>s.category==="gateway"),o=t.filter(s=>s.connectivity==="online");return`<div class="dep-summary-strip"><span>网关 <b>${a.length}</b></span><span>关联末端 <b>${t.filter(s=>s.category!=="gateway"&&s.hardwareBinding).length}</b></span><span>无线末端 <b>${t.filter(s=>s.category!=="gateway"&&s.hardwareBinding&&nn(s)).length}</b> · 有线末端 <b>${t.filter(s=>s.category!=="gateway"&&s.hardwareBinding&&!nn(s)).length}</b></span><span>在线 <b>${o.length} / ${t.length}</b></span><span>基线 ${e.edgeSync.version>0?`v${e.edgeSync.version}`:"待建立"} · ${e.edgeSync.dirty||!e.edgeSync.lastSyncedAt?"待同步":"已同步"}<small>最近同步 ${n(e.edgeSync.lastSyncedAt||"暂无记录")}</small></span></div>
    ${vs("设备网络关系","topo-mode",[["mesh","硬件绑定"],["business","业务联动"]],e.topoMode)}
    ${e.meshFindings.length?`<div class="dep-section-card">${e.meshFindings.map(s=>`<p>${n(s.title)} ${s.deviceId?`<button class="pacom-btn" data-topo-jump="${n(s.deviceId)}">定位</button>`:""}</p>`).join("")}<button class="pacom-btn" data-clear-mesh-findings>清除结果</button></div>`:""}
    ${e.topoMode==="mesh"?Xl(e):`<div class="dep-binding-graph">${e.groups.map(s=>`<div class="dep-graph-branch"><strong class="dep-graph-root">${n(s.name)}<small>${n(s.groupType)}</small></strong><ul class="dep-graph-targets">${s.deviceIds.map(l=>{const i=t.find(p=>p.id===l);return i?`<li><button class="dep-graph-node" data-topo-jump="${n(l)}">${n(i.name)}</button></li>`:"<li>成员资料不可用</li>"}).join("")}</ul></div>`).join("")||"<p>尚未登记业务分组</p>"}</div>`}`}function Sn(e,t,a){return e?t?"":`disabled title="${n(a)}"`:'disabled title="当前角色为只读权限"'}function ai(e){const t=[...new Set([e.province?.trim(),e.city?.trim()].filter(o=>!!o))];let a=e.address?.trim()??"";for(const o of t)a.startsWith(o)&&(a=a.slice(o.length).replace(/^[\s·，,]+/u,""));return[t.join(""),a].filter(Boolean).join(" · ")}function ir(e,t,a){const o=[e.projectType?.trim(),ai(e)].filter(Boolean).join(" · ");return`<span class="dep-project-cover" aria-hidden="true">${e.imageUrl?`<img src="${n(e.imageUrl)}" alt="">`:Ce("building-2",20)}</span>
    <span class="dep-project-root-copy"><strong class="dep-project-root-name">${n(e.name)}</strong>
      ${o?`<span class="pacom-row-sub dep-project-address">${n(o)}</span>`:""}
      <span class="pacom-row-sub dep-project-count">${a?"":"可见 "}${t} 栋楼宇</span></span>`}function Yc(e,t){const{projects:a,buildings:o}=e.tree,s=new Map;for(const l of o)s.set(l.projectId,(s.get(l.projectId)??0)+1);return Cl("项目",a.map(l=>({id:l.id,name:l.name,search:[l.name,l.projectType,ai(l)].filter(Boolean).join(" "),html:`<button type="button" class="dep-project-card" data-global-space-pick="project:${n(l.id)}">
      ${ir(l,s.get(l.id)??0,e.hasFullSpatialInventory)}</button>`})),t)}function Xc(e,t,a,o="cards"){const{tree:s,canEdit:l,caps:i}=e;if(s.projects.length===0)return sn(l,i.spatial,"layers","deployment",e.hasFullSpatialInventory);const p=s.projects.find(f=>f.id===e.activeProjectId);if(e.viewScope.level==="all-projects"||!p)return Yc(e,o);const b=s.buildings.filter(f=>f.projectId===p.id);if(e.projectDrill==="building"||e.projectDrill==="floor"){const f=b.find(c=>c.id===e.activeBuildingId)??b[0]??null;if(!f)return Xi(e,p,b,o);if(e.projectDrill==="floor"){const c=e.sortedBuildingFloors(f.id),v=c.find(w=>w.id===e.activeFloorId)??c[0]??null;if(v)return Qc(e,p,f,c,v,t,a)}return Jc(e,p,f)}return Xi(e,p,b,o)}function lr(e,t,a){return a?e.managedFloorMode==="selected"?t.length?`指定楼层 · ${t.length>6?`${t.length} 个已建楼层`:t.map(o=>o.name).join("、")}`:"指定楼层 · 尚未添加":e.managedFloorMode?`整栋 · 地上 ${e.aboveFloors} 层${e.belowFloors>0?` · 地下 ${e.belowFloors} 层`:""}${e.hasRoof?" · 含 RF":""}`:`已建档 ${t.length} 层${t.some(o=>o.kind==="roof")?"（含 RF）":""} · 管理范围待确认`:`可见 ${t.length} 层${t.some(o=>o.kind==="roof")?"（含 RF）":""}`}function rr(e,t,a){return`<nav class="dep-project-location" aria-label="当前位置">
    <button type="button" class="dep-project-location-link" data-proj-drill="overview">${n(e)}</button>
    <span class="dep-project-location-sep" aria-hidden="true">›</span>
    ${a?`<button type="button" class="dep-project-location-link" data-proj-drill="building">${n(t)}</button><span class="dep-project-location-sep" aria-hidden="true">›</span><span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${n(a)}</span>`:`<span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${n(t)}</span>`}
  </nav>`}function Xi(e,t,a,o){const{canEdit:s,caps:l}=e,i=Sn(s,l.spatial,"待后端空间建档接口对接"),p=Sn(s,l.createBuilding,"暂不支持创建楼宇与楼层"),b=Fc(t),f=e.hasProjectMap&&t.location?.confirmed&&ko(t.location)&&Yn(t.location.crs),c=ai(t),v=e.hasFullSpatialInventory,w=!s||!l.createBuilding,g=t.description?.trim(),I=b?`<a href="${n(b)}" target="_blank" rel="noopener noreferrer">查看地图</a>`:f?`<details data-recorded-map><summary>查看地图</summary><span role="status"></span><figure hidden>
        <img alt="${n(t.name)}项目位置"><span aria-hidden="true" class="reg-map-pin">${Ce("map-pin",20)}</span>
        <figcaption class="reg-map-attribution"></figcaption></figure></details>`:"";return`
    <section class="dep-project-config dep-project-config--overview" aria-label="项目资料与楼宇">

      <div class="dep-project-strip">
        <div class="dep-project-summary-row"><div class="dep-project-strip-main">
          ${ir(t,a.length,v)}
        </div>
        <button type="button" class="dep-project-location-link dep-directory-back" data-global-space-pick="all">${Ce("chevron-left",14)} 全部项目</button>
        ${s?`<button type="button" class="pacom-btn" data-open-edit-proj="1" ${i}>${Ce("pencil",16)} 编辑项目</button>`:""}
        </div>
        <details class="dep-project-record"><summary><span>项目资料</span>${Ce("chevron-down",16)}</summary>
          <dl>${c||I||t.location?`<dt>项目地址</dt><dd>${n(c)}${I}${t.location&&!t.location.confirmed?'<span class="pacom-row-sub">项目位置待核对</span>':""}</dd>`:""}
            <dt>项目时区</dt><dd>${t.timezone?n(Nl(t.timezone)):"尚未设置"}</dd>
            ${g?`<dt>项目说明</dt><dd class="dep-project-description">${n(g)}</dd>`:""}
          </dl></details>
      </div>
      ${a.length===0?`<section class="dep-first-project dep-first-building">
            <span class="dep-first-icon" aria-hidden="true">${Ce("building-2",20)}</span>
            <h3>${v?"尚无楼宇":"暂无可访问的楼宇"}</h3>
            <p>${w?"请联系机构管理员核对楼宇访问范围。":v?"创建项目中的第一栋楼宇。":"可创建楼宇，或联系机构管理员核对现有楼宇的访问范围。"}</p>
            ${w?"":`<button type="button" class="pacom-btn" data-open-new-bld="1">${Ce("plus",16)} 创建楼宇</button>`}
          </section>`:Cl("楼宇",a.map(S=>{const h=e.sortedBuildingFloors(S.id),d=S.managedFloorMode==="whole"&&v?fs(S,h):[],$=lr(S,h,v);return{id:S.id,name:S.name,search:[S.name,$].join(" "),html:`<button type="button" class="dep-project-card" data-drill-building="${n(S.id)}" aria-label="进入 ${n(S.name)} 楼层配置">
                <span class="dep-project-cover" aria-hidden="true">${S.imageUrl?`<img src="${n(S.imageUrl)}" alt="">`:Ce("building-2",20)}</span>
                <span class="dep-project-root-copy"><strong class="dep-project-root-name">${n(S.name)}</strong>
                <span class="pacom-row-sub dep-project-address">${n($)}</span></span></button>
                ${s?`<div class="dep-directory-actions">${d.length?`<button type="button" class="pacom-btn pacom-btn--ghost" data-fill-missing-floors="${n(S.id)}" ${i}>补齐 ${d.length} 个规划楼层</button>`:""}
                <button type="button" class="pacom-btn pacom-btn--ghost" data-edit-building="${n(S.id)}" ${i}>编辑</button></div>`:""}`}}),o,s?`<button type="button" class="pacom-btn" data-open-new-bld ${p}>${Ce("plus",16)} 创建楼宇</button>`:"")}
    </section>
  `}function Jc(e,t,a){const{canEdit:o,caps:s}=e,l=Sn(o,s.spatial,"待后端空间建档接口对接"),i=e.sortedBuildingFloors(a.id),p=i.filter(h=>!h.plan),b=p.length,f=b===1?p[0]:null,c=i.filter(h=>e.tree.zones.filter(d=>d.floorId===h.id).length===0).length,v=e.hasFullSpatialInventory&&a.managedFloorMode==="whole"?fs(a,i):[],w=i.filter(h=>!h.areaSqm),g=w.filter(h=>h.kind==="above"?!0:h.kind==="below"?e.batchAreaIncludeBelow:h.kind==="roof"?e.batchAreaIncludeRoof:!1),I=e.floorListSearch.trim().toLowerCase(),S=i.filter(h=>{if(e.floorListFilter==="missing_plan"&&h.plan||e.floorListFilter==="missing_zone"&&e.tree.zones.filter(d=>d.floorId===h.id).length>0)return!1;if(I){const d=e.tree.zones.filter($=>$.floorId===h.id).map($=>$.name).join(" ");if(!`${h.name} ${d}`.toLowerCase().includes(I))return!1}return!0});return`
    <div class="dep-project-config dep-project-config--building">
    <div class="dep-drill-bar">
      <div class="dep-project-heading-copy">
        ${rr(t.name,a.name)}
        <details class="dep-building-photo"><summary><span role="heading" aria-level="3">整栋楼宇图</span></summary>${a.imageUrl?`<img loading="lazy" src="${n(a.imageUrl)}" alt="${n(a.name)}整栋楼宇图">`:`<p class="pacom-row-sub">尚未上传楼宇图片。</p>${o&&s.spatial?`<button type="button" class="pacom-btn" data-edit-building="${n(a.id)}">上传楼宇图片</button>`:""}`}</details>
        <div class="dep-project-heading-meta">
        <span class="pacom-row-sub dep-project-managed-description">${n(lr(a,i,e.hasFullSpatialInventory))}</span>
        </div>
      </div>
      <div class="pacom-unified-head-actions">
        <div class="dep-row-menu-wrap dep-l2-more-wrap">
          <button type="button" class="pacom-square-icon-btn" data-toggle-l2-more="1" aria-haspopup="menu" aria-expanded="${e.l2MoreOpen}" aria-label="更多楼宇操作" title="更多楼宇操作">
            ${Ce("more-horizontal",16)}
          </button>
          ${e.l2MoreOpen?`<div class="dep-row-menu" role="menu" style="min-width:148px;">
                   <button type="button" class="dep-row-menu-item" role="menuitem" data-edit-building="${n(a.id)}" ${l}>楼宇参数</button>
                   ${w.length>0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-batch-fill-area="${n(a.id)}" ${l}>批量填面积</button>`:""}
                   ${i.length>0&&v.length>0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-fill-missing-floors="${n(a.id)}" ${l}>补齐缺失 ${v.length} 层</button>`:""}
                   ${i.length>0&&b===0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-open-batch-modal="1" ${l}>批量替换底图</button>`:""}
                 </div>`:""}
        </div>
        ${i.length?`<button type="button" class="pacom-btn" data-open-new-floor="1" ${l}>新增楼层</button>`:""}
        ${f?`<label class="pacom-btn pacom-btn--primary dep-project-upload" style="opacity:${!o||!s.spatial?"0.45":"1"};">
                 <span>上传 ${n(f.name)} 底图</span>
                 <input type="file" class="dep-project-file-input" name="singleMissingPlan_${n(f.id)}" accept="image/*" data-upload-floor="${n(f.id)}" ${l} />
               </label>`:b>1?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-batch-modal="1" ${l}>批量上传底图</button>`:""}
      </div>
    </div>

    ${i.length===0?`
        <div class="dep-empty-card">
          <div class="dep-empty-icon">${Ce("layers",20)}</div>
          <strong class="dep-empty-title">${n(a.name)} 暂无楼层</strong>
          <span class="pacom-row-sub">先添加需要管理的楼层，再上传对应的平面底图。</span>
          <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-floor="1" ${l}>新增楼层</button>
        </div>`:`
        <div class="pacom-log-toolbar">
          <div class="pacom-log-filters">
            <div class="pacom-tabs" role="tablist" aria-label="楼层筛选">
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorListFilter==="all"}" data-floor-list-filter="all">全部 ${i.length}</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorListFilter==="missing_plan"}" data-floor-list-filter="missing_plan">缺底图 ${b}</button>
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
                ${S.length===0?'<tr><td colspan="6"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>当前筛选无匹配楼层</strong><span>可切换回「全部」查看已建楼层。</span></div></td></tr>':S.map(h=>{const d=e.tree.zones.filter($=>$.floorId===h.id);return`
                            <tr style="cursor:pointer;" data-drill-floor="${n(h.id)}">
                              <td>
                                <div style="display:inline-flex; align-items:center; gap:8px;">
                                  <span class="pacom-dot ${h.plan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                  <strong>${n(h.name)}</strong>
                                </div>
                              </td>
                              <td><span class="pacom-row-sub">${h.areaSqm?`${h.areaSqm} m²`:"—"}</span></td>
                              <td><div class="dep-project-boundary-summary">${h.managementBoundary?.mode==="partial"?`<span>部分区域</span><span class="pacom-row-sub">${n(h.managementBoundary.areaName)}</span>${kn(h)?'<span class="pacom-badge pacom-badge--warning">边界待复核</span>':""}`:"<span>整层</span>"}</div></td>
                              <td>
                                <div style="display:inline-flex; align-items:center; gap:8px;">
                                  ${h.plan?`<button type="button" class="dep-floor-thumb" data-open-lightbox="1" data-lb-title="${n(a.name)} ${n(h.name)} 平面底图" data-lb-src="${n(h.plan.imageUrl)}" title="查看大图"><img src="${n(h.plan.imageUrl)}" alt="${n(h.name)}" /></button>
                                         <span class="pacom-badge ${e.planChangeAlerts[h.id]?"pacom-badge--warning":"pacom-badge--online"}">${e.planChangeAlerts[h.id]?"换图待核对":"已就绪"}</span>`:'<span class="pacom-badge pacom-badge--warning">待上传</span>'}
                                  <label class="pacom-btn pacom-btn--ghost pacom-btn--sm dep-project-upload" data-stop-row="1" style="opacity:${!o||!s.spatial?"0.45":"1"};">
                                    <span>${h.plan?"替换":"上传"}</span>
                                    <input type="file" class="dep-project-file-input" name="floorPlan_${n(h.id)}" accept="image/*" data-upload-floor="${n(h.id)}" ${l} />
                                  </label>
                                </div>
                              </td>
                              <td>
                                ${d.length>0?`<span>${d.length} 区</span> <span class="pacom-row-sub" style="margin-left:4px;">${n(d.slice(0,2).map($=>$.name.replace(new RegExp(`^${h.name}\\s*`,"i"),"")).join("、"))}${d.length>2?"…":""}</span>`:'<span class="pacom-row-sub">未划分</span>'}
                              </td>
                              <td>
                                <div style="display:flex; justify-content:flex-end; gap:6px;">
                                  <button type="button" class="pacom-btn pacom-btn--sm" data-drill-floor-btn="${n(h.id)}">${o?"配置楼层":"查看楼层"}</button>
                                </div>
                              </td>
                            </tr>`}).join("")}
              </tbody>
            </table>
          </div>
          <div class="pacom-table-footer">
            <span>显示 ${S.length} / ${i.length} 层 ｜ 已传底图 ${i.length-b} 层</span>
          </div>
        </div>`}
    </div>
  `}function Qc(e,t,a,o,s,l,i){const{canEdit:p,caps:b}=e,f=Sn(p,b.spatial,"待后端空间建档接口对接"),c=Sn(p,b.floorDocs,"待后端工程资料接口对接"),v=e.tree.zones.filter($=>$.floorId===s.id),w=e.floorDocs.filter($=>$.floorId===s.id),g=e.floorDevices.filter($=>$.floorId===s.id),I=e.floorDeviceLoadState?.[s.id],S=es(s.id,e.tree,e.session.scope,b.spatial,e.buildingDevicesByFloor.get(s.id),I),h=o.filter($=>$.id!==s.id),d=p&&b.spatial;return`
    <div class="dep-project-config dep-project-config--floor">
    <div class="dep-drill-bar">
      <div class="dep-project-heading-copy">
        ${rr(t.name,a.name,s.name)}
        <div class="dep-project-heading-meta">
          <span class="pacom-row-sub">${s.plan?`底图 v${s.plan.planVersion}`:"待上传底图"} · ${v.length} 个功能区</span>
        </div>
      </div>
      ${s.plan?`<div class="pacom-unified-head-actions">
        <button type="button" class="pacom-btn" data-jump-floor-marking="${n(s.id)}">前往设备标记 →</button>
      </div>`:""}
    </div>

    <div class="dep-floor-workbench">
      <div class="dep-fit-area"><button type="button" class="dep-whole-building" data-return-whole aria-label="返回整栋楼宇" title="整栋楼宇">${Ce("building-2",16)}</button>${Yl(o,s.id,"drill-floor-btn")}${s.plan?Dc():""}</div>
      <button type="button" data-floor-inspector class="pacom-btn dep-inspector-switch" aria-expanded="true">收起详情</button>
      ${s.plan?l(s):""}
    <div class="dep-plan-preview-box" ${d?`data-single-floor-drop="${n(s.id)}"`:""}>
      ${s.plan?`<div class="dep-plan-toolbar">
        <button type="button" class="dep-plan-tool-btn" data-open-lightbox="1" data-lb-title="${n(a.name)} ${n(s.name)} 平面底图" data-lb-src="${n(s.plan.imageUrl)}">查看大图</button>
        <label class="dep-plan-tool-btn dep-project-upload" style="opacity:${d?"1":"0.45"};">
          <span>替换底图</span>
          <input type="file" class="dep-project-file-input" name="floorPlanDrop_${n(s.id)}" accept="image/*" data-upload-floor="${n(s.id)}" ${f} />
        </label>
        ${s.managementBoundary?.mode==="partial"||v.some($=>$.outline)?"":`<button type="button" class="dep-plan-tool-btn" style="color:var(--pacom-status-critical);" data-clear-floor-plan="${n(s.id)}" ${f}>移除底图</button>`}
      </div>`:""}
      ${s.plan?i(s):`<div class="dep-plan-empty-drop">
               <div class="dep-empty-icon">${Ce("upload",20)}</div>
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
        <span class="pacom-row-sub">${I?.state==="loaded"?`已关联 ${g.length} 台设备`:"设备清单待核实"} ｜ ${v.length} 个功能区</span>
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
          <button type="button" class="pacom-btn pacom-btn--danger" data-delete-floor="${n(s.id)}" ${S?`disabled title="${n(S)}"`:""}>删除楼层</button>
        </div>

        <div class="pacom-setting-row" style="justify-content:space-between; gap:12px;">
          <div style="display:flex; align-items:center; gap:8px;">
            <div class="pacom-tabs" role="tablist" aria-label="楼层附属配置">
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorDetailTab==="zones"}" data-floor-detail-tab="zones">功能区（${v.length}）</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorDetailTab==="docs"}" data-floor-detail-tab="docs">工程资料（${w.length}）</button>
            </div>
            ${xn("功能区与工程资料说明","功能区用于按办公区、实验区、会议室等逻辑范围归类设备与策略；跨楼层复用名称和类型，轮廓在各层图纸上分别绘制。")}
          </div>
          ${e.floorDetailTab==="zones"?v.length>0&&h.length>0?`<button type="button" class="pacom-btn" data-open-copy-zones="${n(s.id)}" ${f}>复用至其他层…</button>`:"":`<label class="pacom-btn" style="cursor:${!p||!b.floorDocs?"not-allowed":"pointer"}; opacity:${!p||!b.floorDocs?"0.45":"1"};">
                   <span>+ 关联文件</span>
                   <input type="file" name="attachDoc_${n(s.id)}" accept=".pdf,.xlsx,.xls,.csv,.doc,.docx,.dwg,.png,.jpg,.jpeg,.webp,.txt" data-attach-doc="${n(s.id)}" style="display:none;" ${c} />
                 </label>`}
        </div>

        ${e.floorDetailTab==="zones"?`
              ${v.length===0?`
                  <div class="pacom-setting-row" style="flex-direction:column; align-items:flex-start; gap:10px;">
                    <span class="pacom-row-sub">可用模板批量添加功能区名称，再在图上绘制轮廓。</span>
                    <div style="display:flex; flex-wrap:wrap; gap:8px;">
                      ${Ul.map($=>`<button type="button" class="pacom-btn pacom-btn--sm" data-apply-zone-tpl="${n($.key)}" data-tpl-floor="${n(s.id)}" ${f}>+ ${n($.label)}</button>`).join("")}
                    </div>
                  </div>`:v.map($=>e.editingZoneId===$.id?`
                            <form class="pacom-setting-row" style="gap:10px; justify-content:flex-start; align-items:flex-end;" data-save-edit-zone="${n($.id)}" data-zone-floor="${n(s.id)}">
                              <label class="dep-field" style="width:220px;">
                                <span class="dep-field-label">功能区名称</span>
                                <input class="pacom-input" name="zName" maxlength="80" value="${n($.name)}" required ${f} />
                              </label>
                              <label class="dep-field" style="width:140px;">
                                <span class="dep-field-label">空间类型</span>
                                <select class="pacom-select" name="zCat" ${f}>
                                  ${Object.keys(Un).map(G=>`<option value="${G}" ${$.category===G?"selected":""}>${Un[G]}</option>`).join("")}
                                </select>
                              </label>
                              <button type="submit" class="pacom-btn pacom-btn--primary" ${f}>保存</button>
                              <button type="button" class="pacom-btn" data-cancel-edit-zone="1">取消</button>
                            </form>`:`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">${n($.name)} <span class="pacom-badge pacom-badge--neutral">${n(Un[$.category]??$.category)}</span></span><span class="pacom-row-sub">${$.outline?Zn($,s)?"轮廓待复核":"已绘制轮廓":"待绘制"}</span>
                              </div>
                              <div class="pacom-setting-control">
                                ${s.plan?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-zone-list-draw="${n($.id)}" ${kn(s)?'disabled title="请先复核管理边界"':f}>${$.outline?Zn($,s)?"复核轮廓":"编辑轮廓":"绘制轮廓"}</button>`:""}
                                <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-zone="${n($.id)}" ${f}>编辑资料</button>
                                <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-zone="${n($.id)}" ${f}>删除</button>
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
                    ${Object.keys(Un).map($=>`<option value="${$}">${Un[$]}</option>`).join("")}
                  </select>
                </label>
                <button type="submit" class="pacom-btn" ${f}>+ 添加功能区</button>
              </form>`:w.length===0?'<div class="pacom-setting-row"><span class="pacom-row-sub">本层暂无关联竣工图纸或设备手册，可点击右上角「+ 关联文件」挂载。</span></div>':w.map($=>`
                    <div class="pacom-setting-row">
                      <div class="pacom-setting-meta">
                        <span class="pacom-setting-title">${n($.name)}</span>
                        <span class="pacom-row-sub">${n($.boundScope)} · ${$.planVersion?`关联底图 v${$.planVersion}`:"未记录底图版本"} ｜ ${n($.size)} ｜ ${n($.updatedAt)}</span>
                      </div>
                      <div class="pacom-setting-control">
                        <select class="pacom-select" name="docCat_${n($.id)}" data-doc-category="${n($.id)}" aria-label="资料分类" style="width:108px;" ${Sn(p,b.manageDocs,"待后端资料分类接口对接")}>
                          ${xc.map(G=>`<option value="${G}" ${$.category===G?"selected":""}>${G}</option>`).join("")}
                        </select>
                        <button type="button" class="pacom-btn pacom-btn--sm" data-preview-doc="${n($.id)}">${$.fileUrl?"打开":"查阅"}</button>
                        <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-doc="${n($.id)}" ${Sn(p,b.manageDocs,"待后端工程资料删除接口对接")}>删除</button>
                      </div>
                    </div>`).join("")}
      </div>
    </section>
    </div>
  `}function Uo(e,t,a){const o=e.projects.find(i=>i.id===t?.projectId);if(!o)return{level:"overview",projectId:(e.projects.find(p=>p.id===a)??e.projects[0])?.id??""};const s=e.buildings.find(i=>i.id===t?.buildingId&&i.projectId===o.id);if(!s||t?.level==="overview")return{level:"overview",projectId:o.id};const l=e.floors.find(i=>i.id===t?.floorId&&i.buildingId===s.id);return!l||t?.level!=="floor"?{level:"building",projectId:o.id,buildingId:s.id}:{level:"floor",projectId:o.id,buildingId:s.id,floorId:l.id}}function Tn(e,t){return e.querySelector(`[name="${t}"]`)?.value??""}function ed(e,t){const a=e.querySelector('[name="bFloorMode"]:checked')?.value;return{name:Tn(e,"bName"),area:Tn(e,"bArea"),stdFloorArea:Tn(e,"bStdFloorArea"),above:Tn(e,"bAbove"),below:Tn(e,"bBelow"),hasRoof:e.querySelector('[name="bRoof"]')?.checked??!1,floorMode:a==="whole"||a==="selected"?a:"",selectedFloors:Tn(e,"bSelectedFloors"),imageUrl:t}}function Ji(e,t){const a=e.name.trim(),o=e.area.trim()?Number(e.area):null;if(!a||o!==null&&(!Number.isFinite(o)||o<0))return null;const s={};if(a!==t.name.trim()&&(s.name=a),o!==(t.areaSqm??null)&&(s.areaSqm=o),e.imageUrl&&e.imageUrl!==t.imageUrl&&(s.imageUrl=e.imageUrl),t.managedFloorMode!=="selected"&&(e.above!==String(t.aboveFloors)||e.below!==String(t.belowFloors)||e.hasRoof!==t.hasRoof)){const l=Number(e.above),i=Number(e.below);if(!e.above.trim()||!e.below.trim()||!Number.isInteger(l)||l<0||l>Ht.above||!Number.isInteger(i)||i<0||i>Ht.below||!(l||i||e.hasRoof))return null;l!==t.aboveFloors&&(s.aboveFloors=l),i!==t.belowFloors&&(s.belowFloors=i),e.hasRoof!==t.hasRoof&&(s.hasRoof=e.hasRoof)}return s}function ro(e,t){e.selected=t,e.insertAfter=void 0;const a=e.vertices[t];a&&(e.cursor={...a})}function td(e,{floor:t,zones:a}){const o=a.find(s=>s.id===e.id);return(!e.id||!!o)&&e.revision===(o?.revision??0)&&e.planVersion===t.plan?.planVersion&&e.boundaryRevision===(t.managementBoundary?.revision??0)}const Rn=e=>Math.round(Math.max(0,Math.min(1,e))*1e4)/1e4,ad={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},Vo=e=>`left:${e.x*100}%;top:${e.y*100}%`;function nd(){const e=new Map,t=new Map;function a(l,i){if(!l.plan)return;const p=structuredClone(i?.outline?.vertices??[]);e.set(l.id,{id:i?.id,name:i?.name??"",category:i?.category??"office",revision:i?.revision??0,planVersion:l.plan.planVersion,boundaryRevision:l.managementBoundary?.revision??0,vertices:p,history:[],selected:-1,cursor:p.at(-1)??{x:.5,y:.5},saving:!1,error:""}),i&&t.set(l.id,i.id)}function o(l){const{floor:i,zones:p,devices:b,canWrite:f}=l;if(!i.plan)return"";const c=e.get(i.id),v=c&&f(c.id)?c:void 0,w=p.find($=>$.id===t.get(i.id)),g=kn(i),I=!!(v&&(v.conflict||!td(v,l))),S=!!v&&!I,h=p.filter($=>$.outline).length,d=v?.saving?" disabled":"";return`<section class="dep-zone-studio" data-zone-workspace="${n(i.id)}" aria-label="楼层功能区图纸">
      <div class="dep-zone-tools">
        ${v?`<strong role="heading" aria-level="3">${v.id?"编辑功能区":"绘制功能区"}</strong>`:`${p.length>6?'<input class="pacom-input" type="search" placeholder="搜索功能区" aria-label="搜索本层功能区" data-zone-search>':""}<label class="dep-zone-choice">功能区
          <select class="pacom-select" data-zone-choice>
            <option value="">全部功能区（${p.length}）</option>
            ${p.map($=>`<option value="${n($.id)}"${$.id===w?.id?" selected":""}>${n($.name)}${$.outline?Zn($,i)?" · 待复核":"":" · 待绘制"}</option>`).join("")}
          </select></label>
          ${w&&f(w.id)?`<button type="button" class="pacom-btn" data-zone-edit${g?" disabled":""}>${w.outline?Zn(w,i)?"复核轮廓":"编辑轮廓":"绘制轮廓"}</button>
            <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-remove>删除功能区</button>`:""}
          ${f()?`<button type="button" class="pacom-btn" data-zone-new${g?" disabled":""}>绘制功能区</button>`:""}`}
      </div>
      ${S?`<div class="dep-zone-tools">
        <label class="dep-boundary-field"><span>功能区名称</span><input class="pacom-input" maxlength="80" data-zone-name value="${n(v.name)}"${d}></label>
        <label class="dep-boundary-field"><span>空间类型</span><select class="pacom-select" data-zone-type${d}>${Object.entries(Un).map(([$,G])=>`<option value="${$}"${v.category===$?" selected":""}>${G}</option>`).join("")}</select></label>
      </div>`:""}
      <div class="dep-zone-paper"><div class="dep-zone-image">
        <img src="${n(i.plan.imageUrl)}" alt="${n(i.name)} 平面底图" draggable="false">
        ${ti(i,p,{selectedId:w?.id,omitId:S?v.id:void 0,action:v?void 0:"pick-zone",labels:!v})}
        ${b.filter($=>$.floorId===i.id&&$.planPoint).map($=>`<span class="dep-zone-device" data-zone-device="${n($.id)}" style="${Vo($.planPoint)}" title="${n($.name)}"></span>`).join("")}
        ${S?`<div class="dep-zone-draw" data-zone-canvas tabindex="0" aria-label="功能区图纸。方向键移动光标，回车落点。">
          <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true"><polygon class="plan-zone-shape is-selected" data-zone-line /></svg>
          <div data-zone-handles aria-hidden="true"></div><span class="dep-zone-cursor" data-zone-cursor></span>
        </div>`:""}
      </div></div>
      ${I?`<p role="status">图纸、边界或功能区已更新。请重新载入后核对轮廓。</p>
        <div class="dep-zone-tools"><button type="button" class="pacom-btn" data-zone-reload>载入最新图纸</button><button type="button" class="pacom-btn" data-zone-cancel>取消</button></div>`:""}
      ${S?`<p class="pacom-row-sub">沿边线依次点选顶点。可拖动顶点，或选中顶点后在图上点选新位置。键盘用方向键移动，回车落点。</p>
        <div class="dep-zone-tools">
          <select class="pacom-select" data-zone-vertex aria-label="选择要编辑的顶点"${d}></select>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-insert${d}>在其后加点</button>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-drop-vertex${d}>删除顶点</button>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-undo${d}>撤销</button>
          <span class="pacom-row-sub" data-zone-count aria-live="polite"></span>
        </div>
        <p class="dep-boundary-error" role="status" data-zone-error></p>
        <div class="dep-zone-tools dep-zone-commit"><button type="button" class="pacom-btn" data-zone-cancel${d}>取消</button>
          <button type="button" class="pacom-btn pacom-btn--primary" data-zone-save>${v.saving?"保存中…":"保存功能区"}</button></div>`:!I&&(g||h<p.length)?`<p class="pacom-row-sub">${g?"请先在管理边界中复核新图纸，再编辑功能区。":`本层有 ${p.length-h} 个功能区待绘制。`}</p>`:""}
    </section>`}function s(l,i,p){const{floor:b,zones:f}=i,c=l.querySelector("[data-zone-workspace]");if(!c||c.dataset.zoneWorkspace!==b.id)return;const v=q=>c.querySelector(q),w=q=>{c.isConnected&&(c.outerHTML=o(i),s(l,i,p),l.querySelector(q)?.focus())},g=q=>{t.set(b.id,q),w("[data-zone-choice]")};v("[data-zone-search]")?.addEventListener("input",q=>{const Z=q.currentTarget.value.trim().toLowerCase();c.querySelectorAll("[data-zone-choice] option").forEach(X=>{X.hidden=!!X.value&&!X.text.toLowerCase().includes(Z)})}),v("[data-zone-choice]")?.addEventListener("change",q=>g(q.currentTarget.value)),c.querySelectorAll("[data-pick-zone]").forEach(q=>q.addEventListener("click",()=>g(q.dataset.pickZone)));const I=f.find(q=>q.id===t.get(b.id));v("[data-zone-new]")?.addEventListener("click",()=>{a(b),w("[data-zone-name]")}),v("[data-zone-edit]")?.addEventListener("click",()=>{a(b,I),w("[data-zone-name]")}),v("[data-zone-remove]")?.addEventListener("click",()=>{I&&p.remove(I)}),v("[data-zone-cancel]")?.addEventListener("click",()=>{e.delete(b.id),w("[data-zone-choice]")}),v("[data-zone-reload]")?.addEventListener("click",async()=>{e.delete(b.id),await p.reload()});const S=e.get(b.id),h=v("[data-zone-canvas]");if(!S||!h)return;const d=S,$=v("[data-zone-vertex]"),G=v("[data-zone-save]"),Q=v("[data-zone-name]"),de=v("[data-zone-type]"),pe=v("[data-zone-drop-vertex]"),ue=v("[data-zone-insert]"),ie=v("[data-zone-undo]"),T=v("[data-zone-handles]"),ge=v("[data-zone-line]"),le=v("[data-zone-cursor]"),me=v("[data-zone-error]"),oe=v("[data-zone-count]");function ze(q){ge.setAttribute("points",Ks(q)),T.innerHTML=q.map((Z,X)=>`<i class="dep-zone-handle${X===d.selected?" is-selected":""}" style="${Vo(Z)}"></i>`).join(""),le.style.cssText=Vo(d.cursor)}function He(){ze(d.vertices);const q=d.insertAfter===void 0?"新增顶点":`在顶点 ${d.insertAfter+1} 后新增`;$.innerHTML=`<option value="-1">${q}</option>`+d.vertices.map((X,be)=>`<option value="${be}">顶点 ${be+1}</option>`).join(""),$.value=String(d.selected),pe.disabled=d.saving||d.selected<0,ue.disabled=pe.disabled||d.vertices.length>=vo,ie.disabled=d.saving||!d.history.length,oe.textContent=`${d.vertices.length} 个顶点`;const Z=kr(b,f,d.vertices,d.id);me.textContent=d.error||(d.vertices.length>=3?Z:""),me.hidden=!me.textContent,G.disabled=d.saving||!d.name.trim()||!!Z}function W(q,Z){d.history.push(d.vertices),d.vertices=q,ro(d,Z),d.error="",He()}function _(q){if(!d.saving)if(d.cursor=q,d.selected>=0){const Z=d.vertices[d.selected];(Z.x!==q.x||Z.y!==q.y)&&W(d.vertices.map((X,be)=>be===d.selected?q:X),d.selected)}else if(d.vertices.length<vo){const Z=[...d.vertices];Z.splice(d.insertAfter===void 0?Z.length:d.insertAfter+1,0,q),W(Z,-1)}else d.error=`最多可绘制 ${vo} 个顶点。`,He()}const ce=q=>{const Z=h.getBoundingClientRect();return{x:Rn((q.clientX-Z.left)/Z.width),y:Rn((q.clientY-Z.top)/Z.height)}};let C;h.addEventListener("pointerdown",q=>{if(q.button!==0||d.saving||C)return;q.preventDefault(),h.focus({preventScroll:!0});const Z=ce(q),X=h.getBoundingClientRect();let be=-1,Pe=q.pointerType==="touch"?13:8;d.vertices.forEach((Je,J)=>{const fe=Math.hypot((Z.x-Je.x)*X.width,(Z.y-Je.y)*X.height);fe<Pe&&(be=J,Pe=fe)}),be>=0&&ro(d,be),C={id:q.pointerId,vertex:be,x:q.clientX,y:q.clientY},h.setPointerCapture(q.pointerId),He()}),h.addEventListener("pointermove",q=>{if(C?.id!==q.pointerId||C.vertex<0)return;const Z=ce(q);ze(d.vertices.map((X,be)=>be===C.vertex?Z:X))}),h.addEventListener("pointerup",q=>{if(C?.id!==q.pointerId)return;const Z=Math.hypot(q.clientX-C.x,q.clientY-C.y)>2;C.vertex<0||Z?_(ce(q)):He(),C=void 0}),h.addEventListener("pointercancel",()=>{C=void 0,He()}),h.addEventListener("keydown",q=>{if(d.saving)return;const Z=ad[q.key];if(Z){q.preventDefault();const X=q.shiftKey?.05:.01;d.cursor={x:Rn(d.cursor.x+Z[0]*X),y:Rn(d.cursor.y+Z[1]*X)},le.style.cssText=Vo(d.cursor)}else(q.key==="Enter"||q.key===" ")&&(q.preventDefault(),_({...d.cursor}))}),$.addEventListener("change",()=>{ro(d,Number($.value)),He(),h.focus()}),Q.addEventListener("input",()=>{d.name=Q.value,He()}),de.addEventListener("change",()=>{d.category=de.value}),ue.addEventListener("click",()=>{const q=d.selected,Z=d.vertices[q],X=d.vertices[(q+1)%d.vertices.length];ro(d,-1),d.insertAfter=q,d.cursor={x:Rn((Z.x+X.x)/2),y:Rn((Z.y+X.y)/2)},He(),h.focus()}),pe.addEventListener("click",()=>{W(d.vertices.filter((q,Z)=>Z!==d.selected),-1),h.focus()}),ie.addEventListener("click",()=>{d.vertices=d.history.pop(),ro(d,-1),d.error="",He(),h.focus()}),G.addEventListener("click",async()=>{if(!(G.disabled||d.saving)){d.saving=!0;for(const q of c.querySelectorAll("input,select,button"))q.disabled=!0;G.textContent="保存中…";try{const q=await p.save({id:d.id,name:d.name.trim(),category:d.category,floorId:b.id,expectedRevision:d.revision,drawing:{vertices:structuredClone(d.vertices),expectedPlanVersion:d.planVersion,expectedBoundaryRevision:d.boundaryRevision}});e.get(b.id)===d&&e.delete(b.id),t.set(b.id,q.id),p.saved(q)}catch(q){d.saving=!1,d.conflict=[404,409,412].includes(Number(q?.status))||/^(404|409|412) /.test(String(q instanceof Error?q.message:q)),d.error=(q instanceof Error?q.message:String(q)).replace(/^\d{3} [A-Z_]+: /,""),c.isConnected?w(d.conflict?"[data-zone-reload]":"[data-zone-name]"):l.querySelector("[data-zone-workspace]")?.dataset.zoneWorkspace===b.id&&await p.reload()}}}),He()}return{render:o,bind:s,open(l,i){e.has(l.id)||a(l,i)},removed(l,i){e.get(l)?.id===i&&e.delete(l),t.get(l)===i&&t.delete(l)}}}const Ho=e=>Math.round(Math.max(0,Math.min(1,e))*1e4)/1e4;function cr(e,t){const a=e.map(({x:i,y:p})=>`${i*1e3},${p*1e3}`).join(" "),o=e.length>=3?`<polygon class="dep-boundary-outline" points="${a}"/>`:`<polyline class="dep-boundary-outline" points="${a}"/>`,s=e.map(({x:i,y:p})=>`<circle class="dep-boundary-vertex" cx="${i*1e3}" cy="${p*1e3}" r="7" />`).join(""),l=t?`<circle class="dep-boundary-cursor" cx="${t.x*1e3}" cy="${t.y*1e3}" r="12" />`:"";return o+s+l}function ts(e){return!e.saving&&(e.mode==="whole"||e.areaName.trim().length>0&&e.areaName.trim().length<=80&&Rs(e.vertices))}function Qi(e){const t=e.managementBoundary,a=t?.mode==="partial"?structuredClone(t.vertices):[];return{expectedPlanVersion:e.plan?.planVersion??0,expectedBoundaryRevision:t?.revision??0,mode:e.plan?"partial":"whole",areaName:t?.mode==="partial"?t.areaName:"",vertices:structuredClone(a),saving:!1,error:""}}function dr(e,t){return t.expectedPlanVersion===(e.plan?.planVersion??0)&&t.expectedBoundaryRevision===(e.managementBoundary?.revision??0)}function od(e,t){if(!dr(e,t))return`<div class="dep-boundary-editor">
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
          <svg data-boundary-canvas viewBox="0 0 1000 1000" preserveAspectRatio="none" tabindex="0" aria-label="管理边界图纸。方向键移动，回车添加顶点。">${cr(t.vertices)}</svg>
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
  </div>`}function sd(){const e=new Map;function t(o,s){const l=o.managementBoundary,i=s?e.get(o.id):void 0,p=kn(o),b=l?.mode==="partial"?`${l.areaName} · 部分区域${p?" · 待复核":""}`:"整层";return`<section class="pacom-settings-card dep-boundary-panel" data-floor-management-boundary="${n(o.id)}" data-boundary-plan-version="${o.plan?.planVersion??0}" data-boundary-revision="${l?.revision??0}" aria-label="管理边界">
      <div class="dep-boundary-heading">
        <div>
          <h3>管理边界</h3>
          <p class="pacom-row-sub">${n(b)}</p>
        </div>
        ${!i&&s&&o.plan?`<button type="button" class="pacom-btn" data-boundary-open>${p?"复核边界":"设置边界"}</button>`:""}
      </div>
      ${o.plan?"":'<p class="pacom-row-sub">上传楼层图后可设置部分区域。</p>'}
      ${p&&!i?'<p class="pacom-row-sub">图纸已更换，复核前暂停设备与灯点落图。</p>':""}
      ${i?od(o,i):""}
    </section>`}function a(o,s,l,i){const p=o.querySelector("[data-floor-management-boundary]");if(!p||p.dataset.floorManagementBoundary!==s.id||!l)return;function b(Q){p?.isConnected&&(p.outerHTML=t(s,l),a(o,s,l,i),Q&&o.querySelector(Q)?.focus())}p.querySelector("[data-boundary-open]")?.addEventListener("click",()=>{e.set(s.id,Qi(s)),b("[data-boundary-mode]")}),p.querySelector("[data-boundary-reset]")?.addEventListener("click",()=>{e.set(s.id,Qi(s)),b("[data-boundary-mode]")}),p.querySelector("[data-boundary-cancel]")?.addEventListener("click",()=>{e.delete(s.id),b("[data-boundary-open]")});const f=e.get(s.id);if(!f||!dr(s,f))return;const c=f,v=p.querySelector("[data-boundary-canvas]"),w=p.querySelector("[data-boundary-save]"),g=p.querySelector("[data-boundary-undo]"),I=p.querySelector("[data-boundary-count]"),S=p.querySelector("[data-boundary-error]");let h=c.vertices.at(-1)??{x:.5,y:.5},d=!1;function $(){v&&(v.innerHTML=cr(c.vertices,d?h:void 0)),w&&(w.disabled=!ts(c)),g&&(g.disabled=!c.vertices.length||c.saving),I&&(I.textContent=`${c.vertices.length} 个顶点`),S&&(S.textContent=c.error,S.hidden=!c.error)}function G(Q){c.saving||(c.vertices.length>=vo?c.error=`边界最多可添加 ${vo} 个顶点。`:(c.vertices.push(Q),c.error=c.vertices.length>=3&&!Rs(c.vertices)?"边线交叉、重合或无法围成有效区域。请撤销上一步或继续调整。":""),$())}p.querySelector("[data-boundary-mode]")?.addEventListener("change",Q=>{c.mode=Q.currentTarget.value==="whole"?"whole":"partial",c.error="",b("[data-boundary-mode]")}),p.querySelector("[data-boundary-name]")?.addEventListener("input",Q=>{c.areaName=Q.currentTarget.value,w&&(w.disabled=!ts(c))}),p.querySelector("[data-boundary-redraw]")?.addEventListener("click",()=>{c.vertices=[],c.error="",$(),v?.focus()}),g?.addEventListener("click",()=>{c.vertices.pop(),c.error=c.vertices.length>=3&&!Rs(c.vertices)?"请继续调整边界顶点。":"",$(),g.disabled&&v?.focus()}),v?.addEventListener("click",Q=>{const de=v.getBoundingClientRect();!de.width||!de.height||(h={x:Ho((Q.clientX-de.left)/de.width),y:Ho((Q.clientY-de.top)/de.height)},G(h))}),v?.addEventListener("focus",()=>{d=!0,$()}),v?.addEventListener("blur",()=>{d=!1,$()}),v?.addEventListener("keydown",Q=>{if(c.saving)return;if(Q.key==="Enter"||Q.key===" "){Q.preventDefault(),G({...h});return}const pe={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[Q.key];if(!pe)return;Q.preventDefault();const ue=Q.shiftKey?.05:.01;h={x:Ho(h.x+pe[0]*ue),y:Ho(h.y+pe[1]*ue)},$()}),w?.addEventListener("click",async()=>{if(!ts(c))return;c.saving=!0,b();let Q;try{Q=await i({floorId:s.id,expectedPlanVersion:c.expectedPlanVersion,expectedBoundaryRevision:c.expectedBoundaryRevision,boundary:c.mode==="whole"?{mode:"whole"}:{mode:"partial",areaName:c.areaName.trim(),vertices:structuredClone(c.vertices)}}),e.get(s.id)===c&&e.delete(s.id)}catch(T){c.error=(T instanceof Error?T.message:String(T)).replace(/^\d{3} [A-Z_]+: /,""),c.saving=!1}const de=o.querySelector("[data-floor-management-boundary]");if(!de||de.dataset.floorManagementBoundary!==s.id)return;const pe=Number(de.dataset.boundaryPlanVersion),ue=Number(de.dataset.boundaryRevision);if(pe!==c.expectedPlanVersion||ue!==c.expectedBoundaryRevision&&ue!==Q?.managementBoundary?.revision)return;const ie=Q??s;de.outerHTML=t(ie,l),a(o,ie,l,i),o.querySelector(Q?"[data-boundary-open]":"[data-boundary-save]")?.focus()})}return{render:t,bind:a}}function el(e,t){const a=t?`${t}：`:"",{status:o,detail:s}=ga(e);return o==="forbidden"?{state:"forbidden",message:`${a}无权查看设备列表（403）`}:{state:"error",message:`${a}设备列表加载失败：${s}`}}function Ga(e,t,a){return e?t?"":`disabled title="${n(a)}"`:'disabled title="当前角色为只读权限"'}function Ds(){return{imageSequence:0,readingImage:!1,saving:!1}}const id="pacom.web.deployState.v2";function ld(e){try{if(Yt.tab){const t=Yt.tab.getItem(e);if(t)return JSON.parse(t)}}catch{}return{}}async function rd(e,t,a,o,s,l=new Map){let i=a;const p=wc(t),b=Nc(),f=sd(),c=nd(),v=[id,t.mode,t.getActiveOrganizationId?.()||i.orgId||"",i.userId].map(encodeURIComponent).join(":"),w=ld(v),g=new URLSearchParams(window.location.hash.split("?")[1]??""),I=g.get("sec"),S=g.get("floor");let h=I?I==="floorplan"||I==="devices"?"device_marking":I==="inventory"?"device_list":I==="groups"?"device_groups":I==="network"||I==="network_topo"?"device_network":I==="connections"?"connections":I==="overview"||I==="acceptance"?"acceptance":"project_config":w.activeNav??"project_config",d=I==="floors"?"floor":I==="buildings"?"building":!I&&w.projectDrill?w.projectDrill:"overview",$=on();const G=Kn();let Q;const de=new Map;for(const[j,E]of Object.entries(w.directories??{}))!E||!["cards","list","map"].includes(E.mode)||typeof E.query!="string"||!["default","name","reverse"].includes(E.sort)||de.set(j,{mode:E.mode,query:E.query,sort:E.sort,selectedId:typeof E.selectedId=="string"?E.selectedId:void 0,scrollTop:Number.isFinite(E.scrollTop)?E.scrollTop:0});let pe=!0,ue,ie,T=!1,ge=!0,le=h;const me=[v,i.orgId??"","created-project"].map(encodeURIComponent).join(":");let oe,ze=!1,He="";try{const j=JSON.parse(Yt.tab.getItem(me)??"null");typeof j?.id=="string"&&typeof j.name=="string"&&(oe=j)}catch{}let W=oe?{projects:[],buildings:[],floors:[],zones:[]}:await t.getSpatialTree(),_=Na(W,i.scope);function ce(j,E){const{scope:Se}=i;if(i.role!=="org_admin"||Se.allowedZoneIds?.length)return!1;const te=new Set(Se.allowedProjectIds),Oe=new Set(Se.allowedBuildingIds),rt=new Set(Se.allowedFloorIds);if(!j&&!E&&W.projects.some(Ue=>!te.has(Ue.id)))return!1;const ut=W.buildings.filter(Ue=>(!j||Ue.id===j)&&(!E||Ue.projectId===E));if(ut.some(Ue=>!te.has(Ue.projectId)||!Oe.has(Ue.id)))return!1;const Ke=new Set(ut.map(Ue=>Ue.id));return W.floors.every(Ue=>!Ke.has(Ue.buildingId)||rt.has(Ue.id))}function C(){const j=new Set(_.floors.map(E=>E.id));for(const E of l.keys())(!i.scope.canEditDeployment||!j.has(E))&&l.delete(E)}C();let q=[];const Z=new Map;let X={},be={};const Pe=new Map;let Je=[],J={};const fe=()=>({version:0,dirty:!0,lastSyncedAt:null});let Ie=fe(),se={};const Y=new Map,K=new Set,re=new Set,Xe=new Set;let ne=[],Re=[],xe=[],Ge=new Set,Ne=[],Te={},Ee={},z={},U={},D=new Set;const P=new Map;let x=0,ee=!1;const je=g.get("scope"),Ve=qr()?$.level==="all-projects"?$:{level:"project",projectId:$.projectId}:void 0,R=je?vl(je):Ve??w.workScope,we=R&&R.level!=="all-projects"&&!_.projects.some(j=>j.id===R.projectId)?{level:"all-projects"}:R;$=Wa(_,we,w.activeProjectId);const m=w.reviewScope,F=$.level!=="all-projects"&&m&&m.level!=="all-projects"&&m.projectId===$.projectId;let ae=!je&&F?Wa(_,m):$;(h==="connections"||h==="acceptance")&&($=ae),!je&&!S&&h==="project_config"&&!I&&w.projectLocation?.projectId!==($.level==="all-projects"?"":$.projectId)&&(d="overview");const ve=$.level!=="all-projects"?$.projectId:"",st=$.level==="building"||$.level==="floor"?$.buildingId:"",mt=$.level==="floor"?$.floorId:"",it=S?_.floors.find(j=>j.id===S):null,Ye=it?_.buildings.find(j=>j.id===it.buildingId):null,Ze=!!(S&&(!Ye||!_.projects.some(j=>j.id===Ye.projectId)));Ze&&(h="project_config",d="overview");let tt=Ze?"":Ye?.projectId??ve,We=(Ze?void 0:Ye?.id)??(st&&_.buildings.some(j=>j.id===st&&j.projectId===tt)?st:w.activeBuildingId&&_.buildings.some(j=>j.id===w.activeBuildingId&&j.projectId===tt)?w.activeBuildingId:_.buildings.find(j=>j.projectId===tt)?.id??""),Ae=(Ze?void 0:it?.id)??(mt&&_.floors.some(j=>j.id===mt&&j.buildingId===We)?mt:w.activeFloorId&&_.floors.some(j=>j.id===w.activeFloorId&&j.buildingId===We)&&d==="floor"&&h==="project_config"?w.activeFloorId:"");it&&Ye&&!Ze&&($={level:"floor",projectId:Ye.projectId,buildingId:Ye.id,floorId:it.id},(h==="connections"||h==="acceptance")&&(ae=$)),!Ze&&typeof history<"u"&&history.state?.deploymentScopeRoute===window.location.hash&&an($);let ta="all",Jt="",pa=w.projectLocation;const Qt=new Map;let Ut,kt,Tt=!1,ua=!1,Ct=!1,ca=!1,Ma=g.get("tab")==="docs"?"docs":"zones",sa=null,da="device",Ua="",ha="",ja="all",ia=!1,vt=!1,Wt="binding",ft=null,At=null;const Rt=new Map;let y=!1,M=!1,O=1,N=0,L=0,B=g.get("tab")==="topology"?"topology":"list",H="",ke=null,De="",ye="all",he="all",Me="mesh",_e=[],at=g.get("tab")==="topology"?"topology":"list",lt="",Qe="all",It=null,gt=null,Ea=null,aa=!1,Xn=g.get("tab")==="history"?"history":"checks",ni="all",la=null,_t="",Ot=null,In=!oe&&g.get("new")==="project"&&i.scope.canEditDeployment&&p.spatial;if(g.has("new")){const j=new URL(window.location.href);g.delete("new");const E=g.toString();j.hash="deployment"+(E?"?"+E:""),history.replaceState(history.state,"",j)}let ln=In?Fs():void 0,jn;In&&(h="project_config",d="overview");let Lt=Ds(),Jn=!1,Io=!1,Fa=null,Va=null,jo=!1,gs=null,rn=!1,Qn=!1,ma=[],cn=!1,eo=[];const to=w.markingOrigin;if(h==="device_marking"&&(!I||S===w.activeFloorId)&&to?.userId===i.userId&&to.orgId===t.getActiveOrganizationId?.()&&to.level==="floor"&&to.projectId===tt){const j=Uo(_,to,tt),E=_.floors.find(Se=>Se.id===j.floorId&&i.scope.allowedFloorIds.includes(Se.id));E&&(Ot={nav:"project_config",label:`${E.name} 配置`,projectOrigin:j})}let ao=null,_a=new Set,En=null,Eo=!1,Nt=null,no=null,Ln=null,dn=!1,oo="",bs=0,hs,Lo;const Co=new Set,Cn=new Set;let qt=null,qn=!1,so="",qo=null,Gt=null,Da=null,ht="",Kt="",pn,Ha=null;function Vt(j){Kt="",Ha=null,h==="device_marking"?(ha=j,ht=""):(ht=j,ha="")}function $t(j,E=null){ht="",ha="",Kt=ea(j),Ha=E}let Mt=!1,ys;function oi(){if(h==="project_config"&&(pa=tt?Uo(_,{level:d,projectId:tt,buildingId:We,floorId:Ae},tt):void 0),e.isConnected&&window.location.hash.split("?")[0]==="#deployment"&&typeof history<"u"){const j={project_config:d==="building"?"buildings":d==="floor"?"floors":"projects",device_marking:"floorplan",device_list:"inventory",device_groups:"groups",device_network:"network",connections:"connections",acceptance:"acceptance"},E=new URLSearchParams({sec:j[h]});$.level==="floor"?E.set("floor",$.floorId):E.set("scope",oa($)),d==="floor"&&h==="project_config"&&Ma==="docs"&&E.set("tab","docs"),(h==="device_list"&&B==="topology"||h==="connections"&&at==="topology")&&E.set("tab","topology"),h==="acceptance"&&Xn==="history"&&E.set("tab","history");const Se="#deployment?"+E;Se!==ys&&Se!==window.location.hash&&(ys?history.pushState({...history.state,deploymentScopeRoute:Se},"",Se):history.replaceState(history.state,"",Se)),ys=Se}try{Yt.tab&&Yt.tab.setItem(v,JSON.stringify({directories:Object.fromEntries(de),activeNav:h,projectDrill:d,activeProjectId:tt,activeBuildingId:We,activeFloorId:Ae,projectLocation:pa,workScope:$,reviewScope:ae,markingOrigin:h==="device_marking"&&Ot?.projectOrigin?{...Ot.projectOrigin,userId:i.userId,orgId:t.getActiveOrganizationId?.()}:void 0}))}catch{}}function ra(j){if(!j){At=null;return}const E=Rt.get(j.id);if(E){At={...E.draft};return}const Se=q.filter(te=>te.category==="gateway");At={deviceId:j.id,gatewayId:j.hardwareBinding?.gatewayId??(j.category==="gateway"?j.id:Se[0]?.id??""),protocol:j.hardwareBinding?.protocol??Zs[0],networkAddress:j.hardwareBinding?.networkAddress??"",portOrChannel:j.hardwareBinding?.portOrChannel??"",modbusUnitId:String(j.hardwareBinding?.modbusUnitId??""),physicalInstalled:j.physicalInstalled}}function ya(j){return[..._.floors.filter(E=>E.buildingId===j)].sort((E,Se)=>No(Se.name)-No(E.name))}function $s(j){if(!j)return"未分配功能区";const E=_.zones.find(te=>te.id===j);if(!E)return j;const Se=_.floors.find(te=>te.id===E.floorId);return Se?E.name.replace(new RegExp(`^${Se.name}\\s*`,"i"),""):E.name}function si(){(e.querySelector("[data-open-batch-modal]")??e.querySelector("[data-toggle-l2-more], [data-project-building-more], [data-bld-more]"))?.focus()}function Ao(){Gt&&(Jn||Va)?Gt=null:pt()}function pt(){if(!(cn||Lt.saving)){if(qt){const j=qt.batch.id;queueMicrotask(()=>e.querySelector(`[data-open-snapshot="${CSS.escape(j)}"]`)?.focus({preventScroll:!0}))}rn&&(ma=[],eo=[],queueMicrotask(si)),_t="",In=!1,ln=void 0,Lt=Ds(),Jn=!1,Io=!1,Fa=null,Va=null,jo=!1,gs=null,rn=!1,ao=null,En=null,Eo=!1,Nt=null,no=null,Ln=null,dn=!1,bs++,hs=void 0,qt=null,qn=!1,so="",qo=null,Gt=null}}function ur(){return!!(In||Jn||Io||Va||jo||rn||ao||En||Eo||Nt||no||dn||qt||qo||Gt)}function Mo(){if(h==="connections"||h==="acceptance"){$=ae=Wa(_,ae,tt);return}if(h==="project_config"){if(!tt){$={level:"all-projects"},d="overview";return}const j=Uo(_,{level:d,projectId:tt,buildingId:We,floorId:Ae},tt);j.level==="floor"?$={level:"floor",projectId:j.projectId,buildingId:j.buildingId,floorId:j.floorId}:j.level==="building"?$={level:"building",projectId:j.projectId,buildingId:j.buildingId}:$=Wa(_,void 0,j.projectId)}else $=Wa(_,$,tt)}function $a(j){const E=_.floors.find(Oe=>Oe.id===j);if(!E)return;Ae&&Ae!==E.id&&(ft?P.set(Ae,{selectedId:ft,drawerOpen:vt,drawerTab:Wt}):P.delete(Ae)),Ae=E.id,We=E.buildingId;const Se=_.buildings.find(Oe=>Oe.id===E.buildingId);Se&&(tt=Se.projectId,$={level:"floor",projectId:Se.projectId,buildingId:Se.id,floorId:E.id});const te=P.get(E.id);te?(ft=te.selectedId,vt=te.drawerOpen,Wt=te.drawerTab):(ft=null,vt=!1),M=!1,sa=null,O=1,N=0,L=0}function io(){if(h!=="project_config")return;const j=d==="building"?We:d==="overview"?tt||"all":"",E=e.querySelector("#deployment-content");if(j&&E){Qt.set(j,E.scrollTop);const Se=de.get(oa($));Se&&(Se.scrollTop=E.scrollTop)}}function ii(j){if(!j&&$.level==="all-projects"){tt=We=Ae="",d="overview";return}const E=Uo(_,j,tt);tt=E.projectId,We=E.buildingId??"",Ae=E.floorId??"",d=E.level,kt=E.level==="floor"?{selector:"[data-jump-floor-marking]"}:E.level==="building"?{selector:"[data-project-location-current]",scrollTop:Qt.get(We)}:{selector:"[data-project-config-heading]",scrollTop:Qt.get(tt)}}async function jt(){const j=++x,E=Ae;if(!E){q=[],Je=[],J={},Ie=fe(),ne=[],Re=[];return}let Se=null;const te=[],Oe=(Fe,bt)=>{const{status:xt,detail:Sa}=ga(bt);te.push(xt==="forbidden"?`无权查看${Fe}（403）`:`${Fe}加载失败：${Sa}`)},[rt,ut,Ke,Ue,nt,ct,St,wt]=await Promise.all([t.getFloorDevices(E).catch(Fe=>(Se=Fe,null)),t.listLightMarkers?t.listLightMarkers(E).catch(Fe=>(Oe("照明灯点",Fe),[])):Promise.resolve([]),t.listMeshRoles?t.listMeshRoles(E).catch(Fe=>(Oe("Mesh 角色",Fe),{})):Promise.resolve({}),t.getEdgeSyncState?t.getEdgeSyncState(E).catch(Fe=>(Oe("边缘同步",Fe),fe())):Promise.resolve(fe()),t.listDeviceGroups?t.listDeviceGroups(E).catch(Fe=>(Oe("设备分组",Fe),[])):Promise.resolve([]),t.listFloorDocs?t.listFloorDocs(E).catch(Fe=>(Oe("工程资料",Fe),[])):Promise.resolve([]),t.getFloorFttRecord?t.getFloorFttRecord(E).catch(Fe=>(Oe("全层自检",Fe),null)):Promise.resolve(null),t.getFloorCurrentSignature?t.getFloorCurrentSignature(E).catch(Fe=>(Oe("配置版本",Fe),"")):Promise.resolve("")]);if(j!==x||E!==Ae)return;if(Se!==null){const Fe=el(Se,Oa(_,E,!0));q=[],Z.delete(E),be[E]=Fe,$t(Fe.message??"设备列表加载失败")}else q=Ia(rt??[],E,i.scope),Z.set(E,q),be[E]={state:"loaded"},te.length>0&&$t(te.join("；"));const Be=new Set(q.map(Fe=>Fe.id));if(Je=ut.filter(Fe=>Be.has(Fe.deviceId)&&Fe.floorId===E),J=Object.fromEntries(Object.entries(Ke).filter(([Fe])=>Be.has(Fe))),Ie=Ue,se[E]=Ue,ne=nt.filter(Fe=>Fe.floorId===E).map(Fe=>({...Fe,deviceIds:Fe.deviceIds.filter(bt=>Be.has(bt))})).filter(Fe=>!i.scope.allowedZoneIds?.length||Fe.deviceIds.length>0),Re=ct,wt?Ee[E]=wt:delete Ee[E],St?U[E]=St:delete U[E],Y.clear(),t.getDeviceParams){const Fe=t.getDeviceParams.bind(t);await Promise.all(q.map(async bt=>{try{if(!wt)throw new Error("尚未读到楼层配置版本，请重新读取。");const xt=await Fe(bt.id);if(!Vc(xt))throw new Error("参数响应格式无效");j===x&&Y.set(bt.id,{state:"loaded",values:xt,signature:wt})}catch(xt){j===x&&Y.set(bt.id,{state:"error",message:"设备参数读取失败。"+ea(xt)})}}))}if(j!==x||E!==Ae)return;ft&&!q.some(Fe=>Fe.id===ft)&&(ft=null,vt=!1,y=!1,At=null);const ot=q.find(Fe=>Fe.id===ft);(!At||At.deviceId!==ot?.id)&&ra(ot)}let Fo=0,ws=0;async function un(){const j=++ws,E=$.level==="all-projects"?_.projects.map(te=>te.id):[$.projectId].filter(Boolean),Se=await Promise.allSettled(E.map(te=>t.listConnections(te)));j===ws&&(xe=[],Ge=new Set,Se.forEach((te,Oe)=>{const rt=E[Oe];te.status==="fulfilled"?xe.push(...te.value.filter(ut=>ut.projectId===rt)):Ge.add(rt)}))}async function La(){const j=++Fo,E=$,Se=ps(_,E),te=Se.flatMap(Be=>ya(Be.id)).filter(Be=>E.level!=="floor"||Be.id===E.floorId),Oe=h==="acceptance"||E.level==="floor",rt=h==="device_groups"&&E.level!=="floor",ut=new Map;async function Ke(Be,ot,Fe){try{return await Fe}catch(bt){const xt=ut.get(Be)??[];xt.push(ot+"读取失败。"+ea(bt)),ut.set(Be,xt);return}}const Ue=await Promise.all(Se.map(async Be=>{const[ot,Fe,bt]=await Promise.all([Ke(Be.id,"图纸变更",t.listPlanChangeAlerts?.(Be.id)),Oe?Ke(Be.id,"本期范围",t.listDeferredFloorIds?.(Be.id)):void 0,Oe&&!i.scope.allowedZoneIds?.length?Ke(Be.id,"交付证据",t.listDeliverySnapshotMeta?.(Be.id)):void 0]);return{alerts:ot,deferred:Fe??[],evidence:bt}})),nt=async Be=>{let ot=null;const[Fe,bt,xt,Sa,Zt,za]=await Promise.all([t.getFloorDevices(Be.id).catch(Ls=>(ot=Ls,null)),Oe?Ke(Be.id,"边缘同步",t.getEdgeSyncState?.(Be.id)):void 0,Oe?Ke(Be.id,"全层自检",t.getFloorFttRecord?.(Be.id)):void 0,Oe&&Ka(_,i.scope,Be.id)?Ke(Be.id,"交付批次",t.listDeliveryBatches(Be.id)):void 0,Oe?Ke(Be.id,"配置版本",t.getFloorCurrentSignature?.(Be.id)):void 0,rt?Ke(Be.id,"设备分组",t.listDeviceGroups?.(Be.id)):void 0]);return{id:Be.id,devices:Fe,deviceError:ot,sync:bt,ftt:xt,deliveries:Sa??[],signature:Zt,floorGroups:za}},ct=[];for(let Be=0;Be<te.length;Be+=4){if(j!==Fo)return;ct.push(...await Promise.all(te.slice(Be,Be+4).map(nt)))}if(j!==Fo)return;Pe.clear(),Z.clear(),be={},se={},U={},z={},D=new Set,Te={},Ee={};const St=new Map;for(const Be of Ue){Object.assign(z,Be.alerts),Object.assign(Te,Be.evidence);for(const ot of Be.deferred)D.add(ot)}X={};const wt=[];for(const Be of te){const ot=[...ut.get(Be.buildingId)??[],...ut.get(Be.id)??[]];ot.length&&(X[Be.id]=ot.join("；"),wt.push(Oa(_,Be.id,!0)+"："+X[Be.id]))}for(const Be of ct){if(Be.deviceError!==null||Be.devices===null){const ot=el(Be.deviceError,Oa(_,Be.id,!0));be[Be.id]=ot,wt.push(ot.message??"设备列表加载失败")}else Z.set(Be.id,Ia(Be.devices,Be.id,i.scope)),be[Be.id]={state:"loaded"};Be.floorGroups&&Pe.set(Be.id,Be.floorGroups.length),Be.sync&&(se[Be.id]=Be.sync),Be.ftt&&(U[Be.id]=Be.ftt),Be.signature&&(Ee[Be.id]=Be.signature);for(const ot of Be.deliveries)ot.floorId===Be.id&&St.set(ot.id,ot)}wt.length>0&&$t(wt.join("；")),Ne=[...St.values()].sort((Be,ot)=>ot.frozenAt.localeCompare(Be.frozenAt))}async function Pt(j,E,Se=!1,te=!1){Kt="",Ha=null;const Oe=E||te?await t.getSession():await t.getSession().catch(()=>null);if((E||te)&&!Oe)throw Error("当前机构授权尚未同步");if(Oe&&(Oe.userId!==i.userId||Oe.orgId!==i.orgId))throw Error("当前机构或会话已切换，请重新进入项目配置");const rt=await t.getSpatialTree(),ut=Na(rt,(Oe??i).scope);if(E&&!ut.projects.some(Ke=>Ke.id===E.id))throw Error("当前授权空间尚未返回新项目");if(Oe&&(i=Oe,(E||j||Se||te)&&s?.(Oe)),W=rt,_=ut,C(),E?(h="project_config",d="overview",tt=E.id,We=Ae="",$=ae=an({level:"project",projectId:E.id}),ht=`已创建项目「${E.name}」。`,kt={selector:"[data-open-new-bld]"}):te&&(tt=We=Ae="",$=an({level:"all-projects"}),h="project_config",d="overview",ht="",kt={selector:_.projects.length?".pacom-path-trigger":"[data-open-new-proj]"}),j?.kind==="project")tt=_.projects[Math.min(j.index,_.projects.length-1)]?.id??"",kt={selector:tt?".pacom-path-trigger":"[data-open-new-proj]"};else if(j?.kind==="building"){const Ke=_.buildings.filter(nt=>nt.projectId===tt),Ue=Ke[Math.min(j.index,Ke.length-1)];kt={selector:Ue?`[data-drill-building="${CSS.escape(Ue.id)}"]`:"[data-open-new-bld]"}}if(_.projects.length===0)tt="",We="",Ae="",d="overview";else{tt&&!_.projects.some(nt=>nt.id===tt)&&(tt="",d="overview");const Ke=_.buildings.filter(nt=>nt.projectId===tt);Ke.some(nt=>nt.id===We)||(We=Ke[0]?.id??"",d!=="overview"&&(d="overview"),Ae=""),(We?ya(We):[]).some(nt=>nt.id===Ae)||(Ae="",d==="floor"&&(d=We?"building":"overview"))}if(Mo(),await Promise.all([un(),La()]),await jt(),j&&(pn=void 0),E||te){oe=void 0;try{Yt.tab.removeItem(me)}catch{}}V()}async function _o(j,E=!1){if(!ze){ze=!0,oe={id:j.id,name:j.name},He="正在读取当前机构的授权项目…";try{Yt.tab.setItem(me,JSON.stringify(oe))}catch{}V();try{await Pt(void 0,E?void 0:j,!1,E)}catch{if(!e.isConnected)return;He=E?"暂时无法读取可访问项目，请重试。":"尚未读到该项目的最新授权清单。"}finally{ze=!1,e.isConnected&&oe&&(ht="",kt={selector:"[data-reload-created]"},V())}}}async function Ss(j){try{await Pt(j)}catch{if(!e.isConnected)return;pn=j,kt={selector:"[data-reload-after-deletion]"},V()}}const xs=j=>{if(!document.body.contains(e)){document.removeEventListener("keydown",xs),document.removeEventListener("click",Do),To?.(),b.destroy();return}if(!(j.isComposing||j.keyCode===229)){if(j.key==="Escape"){const E=e.querySelector(".dep-action-popover:popover-open");if(E){j.preventDefault(),E.hidePopover(),e.querySelector(`[popovertarget="${CSS.escape(E.id)}"]`)?.focus();return}if(e.querySelector("dialog:modal")&&j.preventDefault(),Lt.saving)return;Da?(Da=null,V()):ur()?(Ao(),V()):aa||gt||Tt?(aa=!1,gt=null,Tt=!1,V()):T?(T=!1,V(),e.querySelector(".pacom-path-trigger")?.focus()):M?(M=!1,V()):vt&&gi();return}Bc(j,e)}},Do=j=>{if(!document.body.contains(e)){document.removeEventListener("click",Do);return}const E=j.target;aa&&!E?.closest(".dep-more-wrap")&&(aa=!1,V()),gt&&!E?.closest(".dep-conn-ops")&&(gt=null,V()),Tt&&!E?.closest(".dep-l2-more-wrap")&&(Tt=!1,V()),T&&!E?.closest('[data-role="global-space-wrap"]')&&(T=!1,V())};function zo(){const j=e.querySelector('[data-role="dep-viewport"]');j&&(j.style.transform=`translate(${N}px, ${L}px) scale(${O})`);const E=e.querySelector('[data-role="dep-zoom-label"]');E&&(E.textContent=`${Math.round(O*100)}%`)}let mn,ks=!1;function fn(j){return j.kind==="connection_probe"?h==="connections"&&On(xe,$,i.scope).some(E=>E.id===j.objectId&&E.projectId===j.projectId):j.kind==="floor_test"&&h==="acceptance"?yn(wa()).some(E=>E.id===j.floorId):tt===j.projectId&&Ae===j.floorId}async function An(j,E,Se,te,Oe=!1){if(ks||!i.scope.canEditDeployment||!t.runDeploymentDiagnostic)return;const rt=j==="connection_probe"?On(xe,$,i.scope).find(Ue=>Ue.id===E):void 0;if(j==="connection_probe"&&!rt)return;const ut=rt?.projectId??_.buildings.find(Ue=>Ue.id===_.floors.find(nt=>nt.id===te)?.buildingId)?.projectId;if(!ut||!i.scope.allowedProjectIds.includes(ut)||te&&!i.scope.allowedFloorIds.includes(te))return;const Ke=Oe?mn?.request:{requestId:crypto.randomUUID(),kind:j,objectId:E,projectId:ut,floorId:te,deviceIds:Se};if(!(!Ke||!fn(Ke))){ks=!0,Oe||(mn=void 0),Kt="",ht="",V();try{if(j==="floor_test"&&(!te||!Ka(_,i.scope,te)))throw new Error("全层自检需要完整楼层权限。");if(j==="floor_test"&&te&&!Oe&&(Ke.configSignature=await t.getFloorCurrentSignature?.(te),!Ke.configSignature))throw new Error("尚未读取楼层配置版本，请重新读取后再自检。");if(Mt||!fn(Ke))return;const Ue=Oe&&t.getDeploymentDiagnostic?await t.getDeploymentDiagnostic(Ke.requestId,Ke):await t.runDeploymentDiagnostic(Ke),nt=xl(Ke,Ue,t.mode);if(fn(Ke)){mn={request:Ke,receipt:Ue};const St=`${t.mode==="demo"?"演示回执":"设备回执"}：${nt.confirmed} 已确认、${nt.waiting} 待回读、${nt.failed} 失败。`;nt.failed?$t(St):Vt(St)}if(j==="floor_test"&&te&&nt.total&&nt.confirmed===nt.total&&t.recordFloorFttPass){if(Mt||!fn(Ke))return;const ct=Ke.configSignature,St=await t.getFloorCurrentSignature?.(te);if(!St||!ct)throw new Error("尚未读到本次自检的配置版本，请重新读取后再试。");if(Mt||!fn(Ke))return;if(ct!==St)throw new Error("楼层配置已变化，请重新发起全层自检");const wt=await t.recordFloorFttPass(te,nt.total,{requestId:Ke.requestId,configSignature:ct});(yn(wa()).some(Be=>Be.id===te)||Ae===te)&&(U[te]=wt)}}catch(Ue){fn(Ke)&&$t(`未取得有效设备回执。${ea(Ue)}`)}finally{ks=!1,V()}}}function li(j){An("device_test",j.id,[j.id],j.floorId)}async function ri(j){const E=Z.get(j)??[],Se=Wn(wa(),j);if(Se.deferred||Se.blockers.some(te=>!te.includes("FTT"))||!E.length||se[j]?.dirty||E.some(te=>!te.planPoint||!te.physicalInstalled||!te.hardwareBinding||te.connectivity!=="online")){$t("请先完成本层标记、绑定、现场复核、入网与配置同步。"),V();return}await An("floor_test",j,E.map(te=>te.id),j)}function mr(){const j=q.filter(nn),E=[],Se=j.filter(ct=>ct.connectivity==="offline"),te=j.filter(Xs),Oe=j.filter(ct=>ct.connectivity==="online"),rt=j.filter(ct=>!ct.planPoint),ut=j.filter(ct=>J[ct.id]?.proxy).length,Ke=j.filter(ct=>J[ct.id]?.relay).length,Ue=j.length?Ke/j.length:0;j.length===0?E.push({level:"warn",title:"本层暂无蓝牙 Mesh 无线节点",detail:"可在「设备标记」中新增网关、传感器或照明面板。"}):(Se.length>0&&Se.forEach(ct=>E.push({level:"fail",title:`无线节点不可达：${ct.name}`,detail:"建议核查供电及网关距离，必要时在遮挡拐角处增设中继器。",deviceId:ct.id})),te.length>0&&E.push({level:"warn",title:`尚有 ${te.length} 台无线节点待绑定入网`,detail:`${te.map(ct=>ct.name).join("、")} 尚未完成硬件绑定，无法参与组网同步与心跳探测。`,deviceId:te[0]?.id}),Se.length===0&&te.length===0&&Oe.length>0&&E.push({level:"ok",title:"蓝牙 Mesh 节点全部在线可达",detail:`${Oe.length} 台已绑定无线节点均正常响应心跳。`})),j.length>0&&ut<1?E.push({level:"warn",title:"缺少代理节点（Proxy）",detail:"建议每层至少开启 1–3 个传感器的 Proxy 功能，便于移动端就近入网。"}):ut>0&&E.push({level:"ok",title:`代理节点配置合理（${ut} 个）`,detail:"满足现场移动端多区域快速接入要求。"}),Ue>.25&&j.length>=4&&E.push({level:"warn",title:`中继比例偏高（${Math.round(Ue*100)}%）`,detail:"建议将 Relay 中继控制在总节点 10% 左右，避免广播风暴。"}),rt.length>0&&E.push({level:"warn",title:`尚有 ${rt.length} 台无线节点未完成设备标记`,detail:"请前往「设备标记」补齐平面坐标以便现场施工定位。"}),_e=E;const nt=E.filter(ct=>ct.level!=="ok").length;Vt(`已完成无线蓝牙 Mesh 网络体检（检测 ${j.length} 台节点，在线 ${Oe.length} 台，待处理 ${nt} 项）。`),V()}function fr(){const j=wa(),E=Ue=>Oa(_,Ue,!0);if(h==="acceptance"){if(yn(j).some(ot=>X[ot.id])||i.scope.allowedZoneIds?.length){$t("完整交付清单需要完整楼层权限及已核实的本期范围和交付证据。"),V();return}const Ue=yn(j).filter(ot=>!j.deferredFloorIds.has(ot.id)),nt=Ue.filter(ot=>be[ot.id]&&be[ot.id].state!=="loaded");if(nt.length>0){const ot=nt.map(Fe=>be[Fe.id]?.message??`${E(Fe.id)}：设备读取失败`).join("；");$t(`存在未成功读取设备的楼层，完整交付清单需等全部楼层数据齐全后再导出（${ot}）。`),V();return}const ct=[`[楼层部署汇总 - ${Ni(j)}]`,["楼层","本期范围","底图状态","设备标记","绑定与物理复核","在线入网","边缘同步","自检FTT","当前交付状态","当前有效版本","阻止项"].join(","),...Ue.map(ot=>{const Fe=Wn(j,ot.id),bt=Zl(j,ot.id,Fe);return[E(ot.id),Fe.deferred?"本期不纳入（暂缓）":"纳入本期",Fe.planAlert?"换图待核对":Fe.hasPlan?`已就绪(v${ot.plan?.planVersion??1})`:"待传底图",`${Fe.placedCount}/${Fe.deviceCount}`,`${Fe.boundVerifiedCount}/${Fe.deviceCount}`,`${Fe.onlineCount}/${Fe.deviceCount}`,Fe.deferred?"本期不纳入":Fe.deviceCount===0?"未部署":Fe.syncDirty?"待同步":"已同步",Fe.deferred?"不适用":Fe.deviceCount===0?"未部署":Fe.fttRecord?"已通过":"未自检",bt.label,bt.currentVersionTag||"—",Fe.blockers.join(" / ")||"无"].map(va).join(",")}),"","[本期设备部署明细]",["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),...Ue.flatMap(ot=>(Z.get(ot.id)??[]).map(Fe=>[E(ot.id),Fe.name,Fe.category,$s(Fe.logicalZoneId),Fe.planPoint?`${Math.round(Fe.planPoint.x*100)}%/${Math.round(Fe.planPoint.y*100)}%`:"未标记",Fe.hardwareBinding?`${Fe.hardwareBinding.protocol} ${Fe.hardwareBinding.networkAddress}`:"未绑定",Fe.physicalInstalled?"已复核":"待复核",ba(Fe.connectivity,!!Fe.hardwareBinding).label].map(va).join(","))),"","[交付冻结与阶段留档记录]",["版本标签","所属楼层","核验进度","原始动作状态","当前有效性","所属楼层当前有效版本","记录人","签收/退回人","时间","备注"].join(","),...Ne.filter(ot=>Ue.some(Fe=>Fe.id===ot.floorId)).map(ot=>{const Fe=tn(j,ot),bt=Te[ot.id],xt=bt?.signedOffBy?`签收:${bt.signedOffBy}`:bt?.rejectedBy?`退回:${bt.rejectedBy}`:"—";return[ot.versionTag,E(ot.floorId),`${ot.verifiedCount}/${ot.deviceCount}`,Fe.actionLabel,Fe.validityLabel,Fe.latestEffectiveVersion,ot.frozenBy,xt,ot.frozenAt,ot.note??""].map(va).join(",")})],St=new Blob([`\uFEFF${ct.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),wt=URL.createObjectURL(St),Be=document.createElement("a");Be.href=wt,Be.download=`pacom-deployment-checklist-${Ni(j).replaceAll(" / ","-")}.csv`,Be.click(),URL.revokeObjectURL(wt);return}const Se=h==="device_list"?Sl(j):q,te=(h==="device_list"&&$.level!=="floor"?Object.entries(be):Ae&&be[Ae]?[[Ae,be[Ae]]]:[]).filter(([,Ue])=>Ue.state!=="loaded");if(te.length>0&&Se.length===0){$t(`当前范围设备列表读取失败或无权查看，无法导出：${te.map(([,Ue])=>Ue.message).filter(Boolean).join("；")}`),V();return}const Oe=[["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),...Se.map(Ue=>[Oa(_,Ue.floorId,!0),Ue.name,Ue.category,$s(Ue.logicalZoneId),Ue.planPoint?`${Math.round(Ue.planPoint.x*100)}%/${Math.round(Ue.planPoint.y*100)}%`:"未标记",Ue.hardwareBinding?`${Ue.hardwareBinding.protocol} ${Ue.hardwareBinding.networkAddress}`:"未绑定",Ue.physicalInstalled?"已复核":"待复核",ba(Ue.connectivity,!!Ue.hardwareBinding).label].map(va).join(",")),...te.length>0?["","[缺失楼层说明（以下楼层未能成功读取设备，当前导出文件不含其明细）]",["楼层","状态","原因"].join(","),...te.map(([Ue,nt])=>[E(Ue),nt.state==="forbidden"?"无权查看（403）":"读取失败",nt.message??""].map(va).join(","))]:[]],rt=new Blob([`\uFEFF${Oe.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),ut=URL.createObjectURL(rt),Ke=document.createElement("a");Ke.href=ut,Ke.download="pacom-device-list.csv",Ke.click(),URL.revokeObjectURL(ut),te.length>0&&($t(`已导出已成功读取的设备，但以下楼层缺失并已在文件末尾标注：${te.map(([Ue])=>E(Ue)).join("、")}`),V())}async function vr(j){const E=_.buildings.find(te=>te.id===j);if(!E||!t.upsertFloor)return 0;if(!i.scope.canEditDeployment||!ce(E.id)||E.managedFloorMode!=="whole")throw Error("需拥有完整的楼层清单后才能补齐规划楼层。");const Se=fs(E,ya(E.id));for(const te of Se)await t.upsertFloor({buildingId:E.id,kind:te.kind,level:te.level,name:te.name,expectedBuildingPlan:{aboveFloors:E.aboveFloors,belowFloors:E.belowFloors,hasRoof:E.hasRoof}});return Se.length}function gr(j,E){const Se=tn(wa(),j,E),te=[`[PACOM Station 单批交付快照 - ${j.versionTag}]`,["版本标签","原始动作状态","当前有效性","所属楼层当前有效版本","所属楼层","底图版本","边缘基线","核验进度","冻结人","冻结时间","签收人","签收时间","退回人","退回原因","备注"].join(","),[j.versionTag,Se.actionLabel,Se.validityLabel,Se.latestEffectiveVersion,E.floorName,E.planVersion>0?`v${E.planVersion}`:"无底图",`v${E.edgeSyncVersion}`,`${j.verifiedCount}/${j.deviceCount}`,j.frozenBy,j.frozenAt,E.signedOffBy??"—",E.signedOffAt??"—",E.rejectedBy??"—",E.rejectReason??"—",E.signOffNote??j.note??""].map(va).join(","),"","[逐设备核验快照]",...E.snapshotSource==="legacy_missing"?[va("说明：历史种子基线不含冻结时刻的原始逐设备明细，不以当前实时设备冒充。")]:[["设备名称","类别","功能区","图上坐标","上游网关","硬件绑定协议与地址","端口/回路","自治参数摘要","物理复核","连通状态"].join(","),...E.devices.map(Ke=>[Ke.name,Ke.category,Ke.zoneLabel,Ke.placed&&Ke.planX!==void 0&&Ke.planY!==void 0?`${Math.round(Ke.planX*100)}%/${Math.round(Ke.planY*100)}%`:Ke.placed?"已标记":"未标记",Ke.gatewayName??"—",Ke.bound?`${(Ke.protocol??"").toUpperCase()} ${Ke.address??""}`:"未绑定",Ke.portOrChannel??"—",Ke.paramsSummary??"默认参数",Ke.physicalInstalled?"已复核":"待复核",ba(Ke.connectivity,Ke.bound).label].map(va).join(","))]],Oe=new Blob([`\uFEFF${te.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),rt=URL.createObjectURL(Oe),ut=document.createElement("a");ut.href=rt,ut.download=`pacom-snapshot-${j.versionTag}.csv`,ut.click(),URL.revokeObjectURL(rt)}function ci(){return $.level==="all-projects"?Ge.size:Number(Ge.has($.projectId))}function br(){const j=On(xe,$,i.scope).filter(ls).length,E=ci(),te=(j?`当前范围有 ${j} 条通信降级或断开的通道，打开可查看异常通道。`:"")+(E?`${E} 个项目的通道未能读取。`:""),Oe=(rt,ut,Ke,Ue)=>`
      <button type="button" class="pacom-unified-item" aria-current="${h===rt}" data-dep-nav="${rt}" ${Ue&&Ke?`data-dep-hint="${n(Ue)}"`:""}>
        ${ut?Ce(ut,16):""}
        <span>${Dn[rt].title}</span>
        ${Ke?`<span class="dep-nav-meta" aria-hidden="true"><span class="dep-nav-pip dep-nav-pip--${Ke}"></span></span>`:""}
      </button>`;return`
      <nav class="pacom-unified-rail" aria-label="系统部署菜单" ${pn||oe?'inert aria-disabled="true"':""}>
        ${Oe("project_config","layers")}
        <div class="dep-device-menu">
          <div class="dep-device-parent">
            <button type="button" class="pacom-unified-item" data-device-entry aria-current="${h.startsWith("device_")&&!ge}"><span>设备部署</span></button>
            <button type="button" class="dep-menu-disclosure" data-device-disclosure aria-expanded="${ge}" aria-controls="dep-device-children" aria-label="${ge?"收起":"展开"}设备部署子菜单">${Ce("network",16)}${Ce("chevron-down",16)}</button>
          </div>
          <div class="dep-device-children" id="dep-device-children" ${ge?"":"hidden"}>
            ${Oe("device_marking")}
            ${Oe("device_list")}
            ${Oe("device_groups")}
            ${Oe("device_network",void 0,Ae&&$.level==="floor"&&Ie.dirty?"warn":void 0,"当前层有未同步的配置变更")}
          </div>
        </div>
        ${Oe("connections","plug",j?"crit":E?"warn":void 0,te)}
        ${Oe("acceptance","clipboard-check")}
      </nav>
    `}function di(j){if(_.projects.length===0)return"";if(h==="project_config"){if(d!=="overview")return"";const E=Ga(j,p.spatial,"待后端空间建档接口对接");return j?`<button type="button" class="pacom-btn" data-open-new-proj="1" ${E}>${Ce("plus",16)} 创建项目</button>`:""}if(h.startsWith("device_")&&$.level!=="floor"){const E=h==="device_list"?'<button type="button" class="pacom-btn" data-export-inv>导出当前结果</button>':"";if(h==="device_network")return"";const Se=h==="device_groups",te=yn(wa()).length?Ga(j,Se?p.deviceGroups:p.createDevice,"服务暂不支持此操作"):'disabled title="请先添加楼层"';return E+'<button type="button" class="pacom-btn pacom-btn--primary" data-pick-target="'+(Se?"group":"device")+'" '+te+">"+(Se?"+ 新建分组":"+ 新增设备")+"</button>"}if(h==="device_marking")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出标记表</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${Ga(j,p.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if(h==="device_list")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出当前结果</button>
        <button type="button" class="pacom-btn" data-batch-ftt="1" ${!j||q.length===0?`disabled title="${j?be[Ae]?.state!=="loaded"?n(be[Ae]?.message??"设备数据未读取"):"本层暂无设备":"当前角色为只读权限"}"`:""}>全层自检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${Ga(j,p.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if(h==="device_groups")return`<button type="button" class="pacom-btn pacom-btn--primary" data-open-new-group="1" ${Ga(j,p.deviceGroups,"待后端设备分组接口对接")}>+ 新建分组</button>`;if(h==="device_network")return`
        <button type="button" class="pacom-btn" data-run-mesh-check="1">网络体检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-sync-edge="1" ${K.has(Ae)?"disabled":Ga(j&&Ka(_,i.scope,Ae),p.edgeSync,"待后端边缘同步接口对接")}>${Ie.dirty?"同步至边缘网关 *":"同步至边缘网关"}</button>
      `;if(h==="connections"){const E=Ga(j,p.restartEdge,"待后端边缘维护接口对接");return`
        <div class="dep-more-wrap">
          <button type="button" class="pacom-square-icon-btn" data-toggle-conn-more="1" aria-haspopup="menu" aria-expanded="${aa}" aria-label="更多操作" title="更多操作">${Ce("more-horizontal",16)}</button>
          ${aa?`<div class="dep-more-menu" role="menu">
                   <button type="button" class="dep-more-item dep-more-item--danger" role="menuitem" data-req-restart-edge="1" ${E}>
                     ${Ce("rotate-ccw",14)}
                     <span>重启边缘服务</span>
                   </button>
                 </div>`:""}
        </div>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-conn="1" ${Ga(j,p.manageConnections,"待后端系统接入写入接口对接")}>+ 新增接入通道</button>
      `}return'<button type="button" class="pacom-btn" data-export-inv="1">导出本期清单</button>'}function Is(j){return{floor:j,zones:_.zones.filter(E=>E.floorId===j.id),devices:q.filter(E=>E.floorId===j.id),canWrite:E=>!!t.upsertZone&&i.scope.canEditDeployment&&i.scope.allowedFloorIds.includes(j.id)&&(!i.scope.allowedZoneIds?.length||!!(E&&i.scope.allowedZoneIds.includes(E)))}}function pi(j){pt(),Gt={title:`删除功能区「${j.name}」`,body:"名称和图上轮廓将一并删除。原归属设备转为未分配，保留图上点位、硬件绑定和安装记录。",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_zone",zoneId:j.id,revision:j.revision??0}},V()}function ui(j){return!!t.saveFloorManagementBoundary&&i.scope.canEditDeployment&&!i.scope.allowedZoneIds?.length&&i.scope.allowedFloorIds.includes(j)}function wa(){return{session:i,hasFullSpatialInventory:ce(d==="building"||d==="floor"?We:void 0,$.level==="all-projects"?void 0:tt),hasProjectMap:!!t.projectMap,canDiagnose:!!t.runDeploymentDiagnostic,canEdit:i.scope.canEditDeployment,isDemoMode:t.mode==="demo",caps:p,tree:_,activeNav:h,projectDrill:d,activeProjectId:tt,activeBuildingId:We,activeFloorId:Ae,floorDevices:h==="device_list"&&$.level!=="floor"?[...Z.values()].flat():q,buildingDevicesByFloor:Z,floorDeviceLoadState:be,floorGateReadErrors:X,lightMarkers:Je,meshRoles:J,edgeSync:Ie,edgeSyncByFloor:se,deviceParams:Y,groups:ne,floorDocs:Re,connections:xe,unreadConnectionProjects:ci(),buildingDeliveries:Ne,deliverySnapshotMetaMap:Te,floorCurrentSignatures:Ee,planChangeAlerts:z,floorFttRecords:U,deferredFloorIds:D,floorListFilter:ta,floorListSearch:Jt,l2MoreOpen:Tt,batchAreaOpen:ua,batchAreaIncludeBelow:Ct,batchAreaIncludeRoof:ca,floorDetailTab:Ma,editingZoneId:sa,canvasBrush:da,canvasSearch:Ua,canvasNotice:ha,deviceFilter:ja,hudPoolOpen:ia,drawerOpen:vt,drawerTab:Wt,selectedId:ft,bindingDraft:At,bindingDraftVersion:ft?Rt.get(ft)?.version:void 0,editingDeviceMeta:y,placingMode:M,zoom:O,panX:N,panY:L,listSearch:De,inventoryView:B,groupSearch:H,selectedGroupId:ke,listStatusFilter:ye,listCategoryFilter:he,topoMode:Me,meshFindings:_e,connViewMode:at,connSearch:lt,connStatusFilter:Qe,expandedConnId:It,selectedTopoConnId:It,viewScope:$,connMenuOpenId:gt,copiedEndpointId:Ea,connMoreOpen:aa,acceptanceFilter:ni,progressView:Xn,batchFttResult:la,modalError:_t,returnTrail:Ot,showNewProjectModal:In,registration:ln,organizationName:o,showEditProjectModal:Jn,showNewBuildingModal:Io,bldFormDraft:Fa,editingBuildingId:Va,showNewFloorModal:jo,floorFormDraft:gs,showBatchModal:rn,batchDropActive:Qn,pendingBatchUploads:ma,batchBusy:cn,batchCompleted:eo,copyZoneSourceFloorId:ao,copyTargetFloorIds:_a,showNewDevModal:Eo,groupModal:Nt,connModal:no,connFormDraft:Ln,showFreezeModal:dn,freezeNoteDraft:hs,writingSnapshot:Co.has(oo),freezeTargetFloorId:oo,snapshotDetailModal:qt,snapshotRejectOpen:qn,snapshotRejectReason:so,planSwapReviewFloorId:qo,confirmDialog:Gt,lightboxPlan:Da,sortedBuildingFloors:ya,getZoneLabel:$s}}const mi=new Map;let To;const hr=Rc(e);function yr(j){const E=Lt;if(E.deletion&&(Mn(),j.querySelector("[data-retry-object-inventory]").onclick=()=>{js()}),ln&&j.matches("[data-create-project],[data-save-project]")){jn=new AbortController;const Ue=()=>E===Lt&&!Mt&&e.isConnected,nt=()=>Ue()&&!E.saving&&i.scope.canEditDeployment,ct=E.project;if(j.matches("[data-save-project]")&&(!ct||j.dataset.saveProject!==ct.id))return;qc(j,ln,t.projectMap,ct?{kind:"edit",project:ct,save:async St=>{if(!nt()||!t.updateProject||!i.scope.allowedProjectIds.includes(ct.id))throw Error("当前账号无法修改此项目。");E.saving=!0;try{await t.updateProject(ct.id,St)}finally{E.saving=!1,Ue()&&Mn()}if(Ue()){pt(),ht=`已保存项目「${St.name??ct.name}」信息。`;try{await Pt(void 0,void 0,!0)}catch{Kt="已保存。页面加载失败，请刷新后继续。",V()}}}}:{kind:"create",save:async St=>{if(!nt()||!t.createProject)throw Error("当前账号无法创建项目。");E.saving=!0;let wt;try{wt=await t.createProject(St)}finally{E.saving=!1}Ue()&&(pt(),await _o(wt))}},jn.signal);return}const Se=j.matches("[data-create-bld]"),te=E.building,Oe=()=>i.scope.canEditDeployment&&(Se?!!t.createBuildingWithFloors&&i.scope.allowedProjectIds.includes(j.dataset.createBld??""):!!t.updateBuilding&&!!te&&i.scope.allowedBuildingIds.includes(te.id));jn=new AbortController,El(j,jn.signal),Se&&Pc(j);const rt=()=>{const Ue=j.querySelector('button[type="submit"]'),nt=ed(j,Fa?.imageUrl);Fa=nt;const ct=!Se&&te?Ji(nt,te):null,St=Se?!!nt.name.trim()&&cs(nt).ok:!!ct&&Object.keys(ct).length>0,wt=j.querySelector("[data-plan-impact]"),Be=ct&&te?Ir(te,ct,_.floors,ce(te.id)):"";wt&&(wt.textContent=Be,wt.hidden=!Be),Ue.disabled=!Oe()||E.saving||E.readingImage||!St||!!Be||j.matches(":invalid")};j.addEventListener("input",rt),j.addEventListener("change",rt),rt(),E.saving&&ut();function ut(){j.setAttribute("aria-busy","true"),j.querySelectorAll("input,button,select,textarea").forEach(Ue=>{Ue.disabled=!0})}const Ke=j.querySelector("[data-object-image]");j.querySelector("[data-remove-photo]").onclick=()=>{!Oe()||E.saving||(E.imageSequence++,E.readingImage=!1,Fa&&(Fa.imageUrl=void 0),V(),e.querySelector('[data-object-image="building"]')?.focus({preventScroll:!0}))},jl(j,()=>!Oe()||E.saving,async Ue=>{if(!Ue||!Oe()||E.saving)return;const nt=++E.imageSequence;E.readingImage=!0,Ke.value="",Ke.focus({preventScroll:!0}),_t="",j.querySelector("[data-object-error]").textContent="",rt();try{if(!["image/jpeg","image/png","image/webp"].includes(Ue.type))throw Error("请选择 JPG、PNG 或 WebP 图片。");const ct=await Qo(Ue,1200,.84);if(E!==Lt||nt!==E.imageSequence||!e.isConnected)return;Fa&&(Fa.imageUrl=ct)}catch(ct){if(E!==Lt||nt!==E.imageSequence)return;_t=ea(ct)}finally{E===Lt&&nt===E.imageSequence&&e.isConnected&&(E.readingImage=!1,V())}}),j.addEventListener("submit",async Ue=>{if(Ue.preventDefault(),E!==Lt||E.saving||E.readingImage||!Oe()||(rt(),j.querySelector('button[type="submit"]').disabled||!j.reportValidity()))return;const nt=Fa;E.saving=!0,ut();let ct,St;try{if(nt&&Se){const wt=cs(nt);if(!wt.ok||!nt.floorMode)throw new Error("请检查楼层范围。");const Be={projectId:j.dataset.createBld,name:nt.name.trim(),managedFloorMode:nt.floorMode,aboveFloors:wt.aboveFloors,belowFloors:wt.belowFloors,hasRoof:wt.hasRoof,areaSqm:nt.area?Number(nt.area):null,imageUrl:nt.imageUrl,floors:wt.floors.map(xt=>({...xt,areaSqm:xt.kind==="above"&&nt.stdFloorArea?Number(nt.stdFloorArea):null}))},ot=JSON.stringify(Be);E.createRequest?.key!==ot&&(E.createRequest={key:ot,id:crypto.randomUUID()});const Fe=await t.createBuildingWithFloors({...Be,requestId:E.createRequest.id});if(E!==Lt||!e.isConnected)return;io(),We=Fe.building.id;const bt=Fe.floors.length===1?Fe.floors[0]:void 0;Ae=bt?.id??"",d=bt?"floor":"building",Ma="zones",ta="all",Jt="",ct={selector:"[data-project-location-current]"},St=bt?`已创建「${Fe.building.name}」，请上传 ${bt.name} 底图。`:`已创建「${Fe.building.name}」及 ${Fe.floors.length} 个楼层。`}else{const wt=Ji(nt,te);await t.updateBuilding(te.id,wt),St=`已保存楼宇「${nt.name.trim()}」参数。`}}catch(wt){E===Lt&&e.isConnected&&(E.saving=!1,_t=ea(wt),V());return}if(!(E!==Lt||!e.isConnected)){E.saving=!1,pt(),ht=St,ct&&(kt=ct);try{await Pt(void 0,void 0,!0)}catch{Kt="已保存。页面加载失败，请刷新后继续。",V()}}})}function V(){if(os(e,V)||T&&G.deferWhileComposing(V)||Mt||Lt.saving&&ln&&e.querySelector("form.reg-form"))return;ue?.(),ue=void 0,ie?.(),ie=void 0,Lo?.(),jn?.abort();const j=hr();To?.(),h!==le&&h.startsWith("device_")&&(ge=!0),le=h,oi(),b.close();const E=wa(),{canEdit:Se}=E,te=i.scope.activeOverrides.find(bt=>bt.module==="deployment"&&bt.status==="active"),Oe=te?`<div class="pacom-banner pacom-banner--ok">
          <div class="pacom-banner-text">
            <span class="pacom-banner-title">临时提权生效中（系统部署 ｜ ${te.durationHours}h）</span>
            <span class="pacom-banner-sub">审批人：${n(te.approvedBy)} ｜ 到期自动收回：${n(te.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${n(te.reason)}</span>
          </div>
        </div>`:"",rt=Dn[h],ut=!!_.projects.length&&$.level!=="floor"&&["device_marking","device_groups","device_network"].includes(h),Ke=h==="device_marking"&&!ut,Ue=_.projects.length?bi():"",nt=Q?.nav===h&&Q.key===oa($),ct=mn?.request,St=ct&&fn(ct)?mn:void 0,wt=St?.request.kind==="connection_probe"?[St.request.objectId]:St?.request.deviceIds??[],Be=St?`<details class="dep-receipts"><summary><span role="heading" aria-level="3">逐对象回执</span>（${St.receipt.results.length} / ${wt.length}）</summary>
      ${wt.map(bt=>{const xt=St.receipt.results.find(Zt=>Zt.targetId===bt),Sa=q.find(Zt=>Zt.id===bt)?.name??xe.find(Zt=>Zt.id===bt)?.name??bt;return`<p>${n(Sa)} · ${xt?{queued:"已排队",confirmed:"已确认",failed:"失败"}[xt.status]:"待回读"} ${xt?`<time>${n(xt.recordedAt)}</time> ${n(xt.message??"")}`:""}</p>`}).join("")}<button type="button" class="pacom-btn" data-refresh-diagnostic>刷新回执</button></details>`:"",ot=(Kt?`<div class="pacom-alert-banner" style="display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">
           <span>${n(Kt)}</span>
           ${Ha?`<button type="button" class="pacom-btn pacom-btn--sm" data-dep-nav="${Ha.nav}">${n(Ha.label)}</button>`:""}
         </div>`:"")+Be,Fe=En?{dialogs:Ac(E,En),evidenceDock:""}:Oc(E);if(qa(e,"deployment",{scrollContext:[h,$,d,tt,We,Ae,B,at,Xn],menu:br(),status:Se?te?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>',dock:Fe.evidenceDock,dialogs:Fe.dialogs,body:`
          ${oe?`<section class="pacom-unified-main"><div class="pacom-unified-inner"><h2 class="pacom-unified-title dep-project-title">项目配置</h2>
                <p role="status">已创建「${n(oe.name)}」，${n(He)}</p>
                <button type="button" class="pacom-btn" data-reload-created ${ze?"disabled":""}>重新读取项目</button>
                <button type="button" class="pacom-btn pacom-btn--ghost" data-return-projects ${ze?"disabled":""}>返回可访问项目</button></div></section>`:pn?`<section class="pacom-unified-main"><div class="pacom-unified-inner">
                  <h2 class="pacom-unified-title dep-project-title">项目配置</h2>
                  <p role="status">${pn.kind==="project"?"项目":"楼宇"}已删除。空间清单加载失败，请重新加载。</p>
                  <div><button type="button" class="pacom-btn" data-reload-after-deletion>重新加载空间清单</button></div>
                </div></section>`:nt?`<section class="pacom-unified-main"><div class="pacom-unified-inner"><h2 class="pacom-unified-title${h==="project_config"?" dep-project-title":""}">${rt.title}</h2>
                  ${Ue}<p role="status">正在读取所选范围…</p></div></section>`:Ke?`<div class="pacom-unified-main--canvas">
                  <div class="dep-canvas-topbar">
                    <div class="pacom-unified-head-copy">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <h2 class="pacom-unified-title">${rt.title}</h2>
                        ${Ot?`<button type="button" class="dep-return-pill" data-return-trail="1">${Ce("arrow-left",14)}<span>返回${n(Ot.label)}</span></button>`:""}
                      </div>
                      ${h==="project_config"&&!_.projects.length?"":`<p class="pacom-unified-subtitle">${rt.subtitle}</p>`}
                    </div>
                    <div class="pacom-unified-head-actions">
                      ${di(Se)}
                    </div>
                  </div>
                  ${Ue}
                  ${Oe}
                  ${ot}
                  ${Wc(E)}
                </div>`:`
              <div class="pacom-unified-main">
                <div class="pacom-unified-inner">
                  <div class="pacom-unified-head pacom-unified-head--split">
                          <div class="pacom-unified-head-copy">
                            <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                              <h2 class="pacom-unified-title${h==="project_config"?" dep-project-title":""}" ${h==="project_config"?'tabindex="-1" data-project-config-heading':""}>${rt.title}</h2>
                              ${Ot?`<button type="button" class="dep-return-pill" data-return-trail="1">${Ce("arrow-left",14)}<span>返回${n(Ot.label)}</span></button>`:""}
                            </div>
                            ${h==="project_config"&&!_.projects.length?"":`<p class="pacom-unified-subtitle">${rt.subtitle}</p>`}
                          </div>
                          <div class="pacom-unified-head-actions">
                            ${di(Se)}
                          </div>
                        </div>
                  ${Ue}
                  ${Oe}
                  ${ht?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${n(ht)}</span></div>`:""}
                  ${ot}
                  ${ut?Mc(E,Pe):h==="project_config"?Xc(E,bt=>f.render(bt,ui(bt.id)),bt=>c.render(Is(bt)),de.get(oa($))?.mode):h==="device_list"?Zc(E):h==="device_groups"?Gc(E):h==="device_network"?Kc(E):h==="connections"?zc(E):Tc(E)}
                </div>
              </div>`}
      `}),wr(),b.bind(e),j(),kt){const{selector:bt,scrollTop:xt}=kt;kt=void 0;const Sa=e.querySelector("#deployment-content");Sa&&xt!==void 0&&(Sa.scrollTop=xt),(e.querySelector(bt)??e.querySelector("[data-project-location-current]"))?.focus({preventScroll:xt!==void 0})}}function fi(j,E){const Se=j==="project"?!!t.deleteProject:!!t.deleteBuilding;Lt.deletion=Ki(j,E,W,i.scope,Se,Z,be)}function Mn(){const j=e.querySelector(".dep-object-danger"),E=Lt.deleteIssue??Lt.deletion?.status();if(!j||!E)return;const Se=j.querySelector("[data-delete-reason]"),te=j.querySelector("[data-retry-object-inventory]"),Oe=j.querySelector("[data-delete-proj], [data-delete-building]");te===document.activeElement&&E.state!=="retry"&&Se.focus({preventScroll:!0}),te.hidden=E.state!=="retry",te.disabled=Lt.saving,Oe.disabled=Lt.saving||E.state!=="ready",Se.textContent=E.reason||"删除后将同时移除所属空间配置，无法撤销。"}async function js(){const j=Lt;if(!j.deletion||j.saving||j.deleteIssue&&j.deleteIssue.state!=="retry")return;const E=()=>Lt===j&&e.isConnected;if(j.deleteIssue){const{kind:te,id:Oe}=j.deletion;j.deleteIssue={state:"checking",reason:"正在重新核对权限和楼层清单…"},Mn();try{const[rt,ut]=await Promise.all([t.getSession(),t.getSpatialTree()]);if(!E())return;if(!rt)throw new Error("无权继续删除，请重新登录。");j.deletion=Ki(te,Oe,ut,rt.scope,!0,new Map,{}),j.deleteIssue=void 0}catch(rt){E()&&vi(j,rt);return}}const Se=j.deletion.readMissing(te=>t.getFloorDevices(te),E);Mn(),await Se,E()&&Mn()}function vi(j,E){const{status:Se,detail:te}=ga(E);j.deleteIssue={state:Se==="forbidden"?"blocked":"retry",reason:te||"删除未获确认，请重新核查。"},Mn()}function Ro(j,E){const Se=Lt.deletion;if(!i.scope.canEditDeployment||!Se||Se.id!==E||Se.kind!==j)return"无法核实该对象的删除权限。";const te=Lt.deleteIssue??Se.status();return te.state==="ready"?"":te.reason}async function $r(j){if(Lt.saving)return;const E=Lt,Se=j.kind==="delete_project"||j.kind==="delete_building";if(Se){E.saving=!0;const te=e.querySelector("[data-confirm-dialog-ok]");te&&(te.disabled=!0)}try{if(j.kind==="delete_project"){const te=_.projects.find(ut=>ut.id===j.projectId);if(!te||!t.deleteProject)throw new Error("当前对象不可删除。");const Oe=Ro("project",te.id);if(Oe)throw new Error(Oe);const rt=_.projects.indexOf(te);if(await t.deleteProject(te.id),E!==Lt||!e.isConnected)return;E.saving=!1,pt(),d="overview",ht=`已删除项目「${te?.name??j.projectId}」。`,await Ss({kind:"project",index:rt})}else if(j.kind==="delete_building"){const te=_.buildings.find(ut=>ut.id===j.buildingId);if(!te||!t.deleteBuilding)throw new Error("当前对象不可删除。");const Oe=Ro("building",te.id);if(Oe)throw new Error(Oe);const rt=_.buildings.filter(ut=>ut.projectId===te.projectId).indexOf(te);if(await t.deleteBuilding(te.id),E!==Lt||!e.isConnected)return;E.saving=!1,pt(),d="overview",ht=`已删除楼宇「${te?.name??j.buildingId}」。`,await Ss({kind:"building",index:rt})}else if(j.kind==="delete_floor"){const te=_.floors.find(Ue=>Ue.id===j.floorId),Oe=t.deleteFloor?.bind(t),rt=es(j.floorId,_,i.scope,!!Oe,Z.get(j.floorId),be[j.floorId]);if(rt||!Oe)throw new Error(rt||"无法删除楼层。");const ut=await t.getFloorDevices(j.floorId),Ke=es(j.floorId,_,i.scope,!0,ut,{state:"loaded"});if(Ke)throw new Error(Ke);if(Mt||Ae!==j.floorId)return;await Oe(j.floorId),pt(),d="building",ht=`已删除楼层「${te?.name??j.floorId}」。`,await Pt()}else if(j.kind==="clear_floor_plan"){const te=_.floors.find(Oe=>Oe.id===j.floorId);te&&await t.upsertFloor?.({id:te.id,buildingId:te.buildingId,kind:te.kind,level:te.level,name:te.name,areaSqm:te.areaSqm,expectedPlanVersion:te.plan?.planVersion??0,planImageUrl:null}),pt(),ht=`已清空「${te?.name??""}」平面底图。`,await Pt()}else if(j.kind==="delete_zone"){const te=_.zones.find(Oe=>Oe.id===j.zoneId);await t.deleteZone?.(j.zoneId,j.revision),te&&c.removed(te.floorId,te.id),sa===j.zoneId&&(sa=null),kt={selector:"[data-zone-choice]"},pt(),ht=`已删除功能区「${te?.name??""}」。`,await Pt()}else if(j.kind==="delete_doc"){const te=Re.find(Oe=>Oe.id===j.docId);await t.deleteFloorDoc?.(j.docId),pt(),ht=`已移除工程资料「${te?.name??""}」。`,await jt(),V()}else if(j.kind==="delete_device"){const te=q.find(Oe=>Oe.id===j.deviceId);await t.deleteDeploymentDevice?.(j.deviceId),ft===j.deviceId&&(ft=null,vt=!1,y=!1,At=null),pt(),ht=`已删除设备「${te?.name??""}」（关联分组与灯点已同步清理）。`,await La(),await jt(),V()}else if(j.kind==="delete_group"){const te=ne.find(Oe=>Oe.id===j.groupId);await t.deleteDeviceGroup?.(j.groupId),pt(),ht=`已删除设备分组「${te?.name??""}」。`,await jt(),V()}else if(j.kind==="delete_connection"){const te=xe.find(Oe=>Oe.id===j.connectionId);await t.deleteConnection?.(j.connectionId),pt(),ht=`已删除接入通道「${te?.name??""}」。`,await un(),V()}else j.kind==="restart_edge"&&(await t.restartEdgeService?.(j.projectId),pt(),ht="已下发「重启边缘服务」指令，边缘网关将在 5 秒内平滑重连。",V())}catch(te){if(Se&&E===Lt&&e.isConnected){E.saving=!1,Gt=null,vi(E,te),V(),(e.querySelector("[data-retry-object-inventory]:not([hidden])")??e.querySelector("[data-delete-reason]"))?.focus();return}if(Se)return;pt(),$t(te),V()}}let Es="binding";function gi(){if(vt=!1,M=!1,y=!1,V(),!ft)return;const j=CSS.escape(ft);(h==="device_list"?e.querySelector(Es==="binding"?`[data-view-binding="${j}"]`:`[data-object-actions="dep-device-${j}"]`):e.querySelector(`button.pacom-pin[data-pick-dev="${j}"]`)??e.querySelector("[data-toggle-hud-pool]"))?.focus({preventScroll:!0})}function bi(){return G.render({tree:_,session:i,scope:$,maxGranularity:Dn[h].granularity,isOpen:T,placement:"content"})}function hi(j){G.bind(j,{onToggle:()=>{const E=e.querySelector('[data-role="global-space-wrap"]');if(!E)return;T=!T;const Se=document.createRange().createContextualFragment(bi()),te=Se.firstElementChild;E.replaceWith(Se),hi(te),te.querySelector(T?"[data-global-space-search]":".pacom-path-trigger")?.focus({preventScroll:!0})},onDismiss:()=>{T=!1},onPick:async E=>{qt&&pt();const Se=Wa(_,E,tt);if(T=!1,h==="project_config"&&oa($)===oa(Se))return;ht="",Kt="",h==="project_config"&&(io(),Tt=!1,(Se.level!=="floor"||Se.floorId!==Ae)&&(sa=null),(Se.level!=="building"&&Se.level!=="floor"||Se.buildingId!==We)&&(ta="all",Jt="")),(h==="connections"||h==="acceptance"||Se.level==="project"||Se.level==="all-projects")&&(ae=Se),h==="connections"&&(Qe="all",lt="",It=null,gt=null),h==="project_config"&&Se.level==="all-projects"&&tt&&(kt={selector:`[data-global-space-pick="project:${CSS.escape(tt)}"].dep-project-card`,scrollTop:Qt.get("all")}),$=Se,tt=Se.level==="all-projects"?"":Se.projectId,Se.level==="floor"?$a(Se.floorId):(We=Se.level==="building"?Se.buildingId:"",Ae="",ft=null,vt=!1,M=!1),h==="project_config"&&(d=Se.level==="floor"||Se.level==="building"?Se.level:"overview",Ma="zones"),Ot=null;const te=Q={nav:h,key:oa(Se)};V();try{await Promise.all([La(),un(),jt()])}catch(rt){!Mt&&Q===te&&h===te.nav&&oa($)===te.key&&$t(rt)}if(Q!==te||(Q=void 0,Mt||h!==te.nav||oa($)!==te.key))return;const Oe=document.activeElement?.matches("button.pacom-path-trigger")&&e.contains(document.activeElement);V(),Oe&&e.querySelector("button.pacom-path-trigger")?.focus({preventScroll:!0})}})}function wr(){const j=e.querySelector("[data-object-directory]");if(j){const r=oa($),u=de.get(r)??{mode:"cards",query:"",sort:"default"};de.set(r,u),ue=pc(j,u,_.projects,oi,t.projectMap),pe&&u.selectedId&&!kt&&(kt={selector:`[data-directory-entry="${CSS.escape(u.selectedId)}"]:not([hidden]) .dep-project-card`,scrollTop:u.scrollTop}),pe=!1}const E=e.querySelector("[data-return-whole]");E&&(E.onclick=()=>nt("building",!0));const Se=e.querySelector(".dep-building-photo");Se&&(Se.open=Ut===We,Se.ontoggle=()=>{Se.isConnected&&(Ut=Se.open?We:void 0)});const te=e.querySelector("[data-recorded-map]"),Oe=te&&_.projects.find(r=>r.id===tt);te&&Oe&&t.projectMap&&(ie=rc(te,Oe,t.projectMap)),e.querySelector("[data-reload-created]")?.addEventListener("click",()=>{oe&&_o(oe)}),e.querySelector("[data-return-projects]")?.addEventListener("click",()=>{oe&&_o(oe,!0)}),e.querySelector("[data-reload-after-deletion]")?.addEventListener("click",r=>{pn&&(r.currentTarget.disabled=!0,Ss(pn))}),e.querySelectorAll(".dep-action-popover").forEach(r=>{r.addEventListener("toggle",()=>{if(!r.matches(":popover-open"))return;const u=e.querySelector(`[popovertarget="${CSS.escape(r.id)}"]`);if(u){if(!CSS.supports("position-area","bottom span-left")){const k=u.getBoundingClientRect();r.style.left=Math.max(8,Math.min(k.right-r.offsetWidth,innerWidth-r.offsetWidth-8))+"px",r.style.top=(k.bottom+r.offsetHeight+8<innerHeight?k.bottom+4:Math.max(8,k.top-r.offsetHeight-4))+"px"}r.querySelector("button:not(:disabled)")?.focus({preventScroll:!0})}})});const rt=We,ut=mi.get(rt)??{floorZoom:1,detail:!0};if(mi.set(rt,ut),To=_c(e,ut),e.querySelector("[data-refresh-diagnostic]")?.addEventListener("click",()=>{if(mn){const r=mn.request;An(r.kind,r.objectId,r.deviceIds,r.floorId,!0)}}),h==="project_config"&&d==="floor"){const r=_.floors.find(u=>u.id===Ae&&u.buildingId===We);r&&f.bind(e,r,ui(r.id),async u=>{if(!t.saveFloorManagementBoundary||u.floorId!==Ae||h!=="project_config")throw new Error("请返回原楼层后再保存管理范围。");const k=await t.saveFloorManagementBoundary(u);return _={..._,floors:_.floors.map(A=>A.id===k.id?k:A)},h==="project_config"&&d==="floor"&&Ae===k.id&&V(),k}),r&&c.bind(e,Is(r),{save:u=>{if(!t.upsertZone||h!=="project_config"||d!=="floor"||Ae!==u.floorId)throw new Error("请返回原楼层后保存功能区。");return t.upsertZone(u)},saved:u=>{_={..._,zones:_.zones.some(k=>k.id===u.id)?_.zones.map(k=>k.id===u.id?u:k):[..._.zones,u]},h==="project_config"&&d==="floor"&&Ae===u.floorId&&(Vt(`已保存「${u.name}」的功能区轮廓。`),V(),e.querySelector("[data-zone-choice]")?.focus())},remove:pi,reload:Pt})}hi(e);const Ke=e.querySelector("[data-device-disclosure]");function Ue(r){ge=r,e.querySelector("[data-device-entry]")?.setAttribute("aria-current",String(h.startsWith("device_")&&!r));const u=e.querySelector("#dep-device-children");u&&(u.hidden=!r),Ke?.setAttribute("aria-expanded",String(r)),Ke?.setAttribute("aria-label",r?"收起设备部署子菜单":"展开设备部署子菜单")}Ke?.addEventListener("click",()=>Ue(!ge)),e.querySelector("[data-device-entry]")?.addEventListener("click",()=>{Ue(!0);const r=h.startsWith("device_")?h:"device_marking",u=e.querySelector(`.pacom-unified-rail [data-dep-nav="${r}"]`);r===h?u?.focus():u?.click()}),e.querySelector("[data-pick-target]")?.addEventListener("click",r=>{pt(),En=r.currentTarget.dataset.pickTarget==="group"?"group":"device",V()}),e.querySelector("[data-target-floor-form]")?.addEventListener("submit",async r=>{r.preventDefault();const u=En,k=String(new FormData(r.currentTarget).get("target")??"");if(!u||!i.scope.canEditDeployment||!yn(wa()).some($e=>$e.id===k))return;const A=$;pt(),$a(k),Ot={nav:h,label:Dn[h].title,scope:A,floorId:k},await jt(),V(),e.querySelector(u==="group"?"[data-open-new-group]":"[data-open-new-dev]")?.click()}),e.querySelectorAll("[data-deploy-floor]").forEach(r=>{r.onclick=async()=>{const u=r.dataset.deployFloor,k=$;_.floors.some(A=>A.id===u)&&($a(u),Ot={nav:h,label:"楼层列表",scope:k,floorId:u},await jt(),V(),e.querySelector("[data-return-trail]")?.focus({preventScroll:!0}))}}),e.querySelectorAll("[data-dep-nav]").forEach(r=>{r.addEventListener("click",async()=>{const u=r.dataset.depNav??"project_config",k=!!r.closest(".pacom-unified-rail"),A=u==="connections"&&k;if(!(h===u&&k&&!A)){if(A&&(ae=$,Qe=On(xe,$,i.scope).some(ls)?"attention":"all",lt="",It=null),u.startsWith("device_")&&(ge=!0),io(),qt&&pt(),h=u,vt=!1,M=!1,aa=!1,gt=null,Tt=!1,Ot=null,ht="",ha="",Kt="",Ha=null,u==="project_config"){ii(pa),await Pt();return}if((u==="acceptance"||u==="connections")&&($.level==="all-projects"?ae=$:(ae.level==="all-projects"||ae.projectId!==tt)&&(ae=Wa(_,void 0,tt)),$=ae),$.level==="floor"?$a($.floorId):(Ae="",We=$.level==="building"?$.buildingId:"",ft=null),Mo(),await Promise.all([La(),un()]),await jt(),V(),k){const $e=A&&Qe==="attention"?"[data-conn-status-filter]":`.pacom-unified-rail [data-dep-nav="${u}"]`;e.querySelector($e)?.focus({preventScroll:!0})}}})}),e.querySelector("[data-return-trail]")?.addEventListener("click",async()=>{if(!Ot)return;const{nav:r,projectOrigin:u,scope:k,deviceId:A,floorId:$e}=Ot;if(k&&($=Wa(_,k,tt),(r==="connections"||r==="acceptance")&&(ae=$),Ae=$.level==="floor"?$.floorId:"",We=$.level==="floor"||$.level==="building"?$.buildingId:"",$.level!=="all-projects"&&(tt=$.projectId),vt=!1,ft=null),Ot=null,h=r,ht="",ha="",Kt="",r==="project_config"){ii(u),await Pt();return}await La(),r==="connections"&&await un(),await jt(),V(),$e&&e.querySelector(`[data-deploy-floor="${CSS.escape($e)}"], [data-matrix-floor="${CSS.escape($e)}"]`)?.focus(),A&&e.querySelector(`[data-open-scoped-device="${CSS.escape(A)}"], [data-topo-jump="${CSS.escape(A)}"], [data-matrix-device="${CSS.escape(A)}"]`)?.focus(),ft&&e.querySelector(`[data-topo-jump="${CSS.escape(ft)}"]`)?.focus({preventScroll:!0})}),e.querySelector("[data-dismiss-canvas-notice]")?.addEventListener("click",()=>{ha="",V()}),e.querySelector("[data-toggle-l2-more]")?.addEventListener("click",r=>{r.stopPropagation(),Tt=!Tt,V()}),e.querySelector("[data-batch-fill-area]")?.addEventListener("click",()=>{Tt=!1,ua=!ua,V()}),e.querySelectorAll("[data-batch-area-opt]").forEach(r=>{r.addEventListener("change",()=>{r.dataset.batchAreaOpt==="below"&&(Ct=r.checked),r.dataset.batchAreaOpt==="roof"&&(ca=r.checked),V()})}),e.querySelector("[data-close-batch-area]")?.addEventListener("click",()=>{ua=!1,V()}),e.querySelector("[data-apply-batch-area]")?.addEventListener("submit",async r=>{r.preventDefault();const u=r.currentTarget,k=u.dataset.applyBatchArea,A=Number(new FormData(u).get("batchStdArea")??0);if(!Number.isFinite(A)||A<=0)return;const $e=ya(k).filter(qe=>qe.areaSqm?!1:qe.kind==="above"?!0:qe.kind==="below"?Ct:qe.kind==="roof"?ca:!1);if($e.length===0){$t("当前勾选范围内没有空缺面积的楼层。"),V();return}try{for(const qe of $e)await t.upsertFloor?.({id:qe.id,buildingId:qe.buildingId,kind:qe.kind,level:qe.level,name:qe.name,areaSqm:A});ua=!1,Vt(`已为 ${$e.length} 个楼层（${$e.map(qe=>qe.name).slice(0,4).join("、")}${$e.length>4?" 等":""}）批量填入面积 ${A} m²。`),await Pt()}catch(qe){$t(qe),V()}}),e.querySelectorAll("[data-drill-building]").forEach(r=>{const u=async()=>{const k=r.dataset.drillBuilding;if(!k)return;const A=_.buildings.find($e=>$e.id===k);A&&(io(),tt=A.projectId,We=A.id,Ae="",ft=null,vt=!1,M=!1,Tt=!1,ta="all",Jt="",d="building",kt={selector:"[data-project-location-current]",scrollTop:Qt.get(A.id)},Mo(),await La(),await jt(),V())};r.addEventListener("click",k=>{const A=k.target?.closest("button, label, input");A&&A!==r||u()}),r.addEventListener("keydown",k=>{!(r instanceof HTMLButtonElement)&&(k.key==="Enter"||k.key===" ")&&k.target===r&&(k.preventDefault(),u())})});function nt(r,u=!1){u?(Ut=We,kt={selector:".dep-building-photo summary",scrollTop:0}):(Ut=void 0,kt=r==="building"?{selector:`[data-drill-floor-btn="${CSS.escape(Ae)}"]`,scrollTop:Qt.get(We)}:{selector:`[data-drill-building="${CSS.escape(We)}"]`,scrollTop:Qt.get(tt)}),d=r,Mo(),sa=null,Tt=!1,ht="",Kt="",Ha=null,V()}e.querySelectorAll("[data-proj-drill]").forEach(r=>{r.onclick=()=>nt(r.dataset.projDrill??"overview")});const ct=async r=>{_.floors.some(u=>u.id===r&&u.buildingId===We)&&(io(),$a(r),d="floor",kt={selector:"[data-rail-pick][aria-pressed=true]"},await jt(),V())};e.querySelectorAll("[data-drill-floor]").forEach(r=>{r.addEventListener("click",u=>{if(u.target?.closest("button, label, input, [data-stop-row]"))return;const k=r.dataset.drillFloor;k&&ct(k)})}),e.querySelectorAll("[data-drill-floor-btn]").forEach(r=>{r.addEventListener("click",u=>{u.stopPropagation();const k=r.dataset.drillFloorBtn;k&&ct(k).then(()=>{r.hasAttribute("data-rail-pick")&&e.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0})})})}),e.querySelectorAll("[data-floor-list-filter]").forEach(r=>{r.addEventListener("click",()=>{ta=r.dataset.floorListFilter??"all",V()})}),Pa(e.querySelector("[data-floor-list-search]"),r=>{Jt=r.currentTarget.value,V();const u=e.querySelector("[data-floor-list-search]");u&&(u.focus(),u.setSelectionRange(Jt.length,Jt.length))}),e.querySelectorAll("[data-floor-detail-tab]").forEach(r=>{r.addEventListener("click",()=>{Ma=r.dataset.floorDetailTab??"zones",V()})}),e.querySelectorAll("[data-jump-floor-marking]").forEach(r=>{r.addEventListener("click",async u=>{u.stopPropagation();const k=r.dataset.jumpFloorMarking,A=_.floors.find($e=>$e.id===k&&$e.buildingId===We);A&&(Ot={nav:"project_config",label:`${A.name} 配置`,projectOrigin:{level:"floor",projectId:tt,buildingId:We,floorId:A.id}},$a(A.id),h="device_marking",await jt(),V())})}),e.querySelector("[data-jump-floor-config]")?.addEventListener("click",async r=>{const u=r.currentTarget.dataset.jumpFloorConfig;u&&$a(u),h="project_config",d=u?"floor":"overview",Ot=null,await jt(),V()}),e.querySelectorAll("dialog").forEach(r=>{r.addEventListener("cancel",u=>{u.target===r&&(u.preventDefault(),!Lt.saving&&(Da?Da=null:Ao(),V()))})}),e.querySelectorAll("[data-close-modals]").forEach(r=>{r.addEventListener("click",()=>{Lt.saving||(Ao(),V())})}),e.querySelectorAll("[data-modal-scrim]").forEach(r=>{r.addEventListener("click",u=>{u.target===r&&!Lt.saving&&(Ao(),V())})}),e.querySelector("[data-confirm-dialog-ok]")?.addEventListener("click",()=>{Gt&&$r(Gt.action)}),e.querySelectorAll("[data-open-new-proj]").forEach(r=>{r.addEventListener("click",()=>{pt(),In=!0,ln=Fs(),r.focus({preventScroll:!0}),V()})});const St=tt;e.querySelector("[data-open-edit-proj]")?.addEventListener("click",()=>{if(tt!==St)return;pt();const r=_.projects.find(u=>u.id===St);!r||!t.updateProject||!i.scope.canEditDeployment||!i.scope.allowedProjectIds.includes(r.id)||(Lt.project=r,ln=Fs(r),Jn=!0,fi("project",tt),V(),js())}),e.querySelectorAll("[data-open-new-bld]").forEach(r=>{r.addEventListener("click",()=>{tt!==St||!i.scope.canEditDeployment||!p.createBuilding||!_.projects.some(u=>u.id===St)||(pt(),Io=!0,V())})}),e.querySelectorAll("[data-edit-building]").forEach(r=>{r.addEventListener("click",u=>{u.stopPropagation(),Tt=!1,pt(),Va=r.dataset.editBuilding??null,Lt.building=_.buildings.find(k=>k.id===Va),Va&&fi("building",Va),r.focus({preventScroll:!0}),V(),js()})}),e.querySelector("[data-open-new-floor]")?.addEventListener("click",()=>{pt(),jo=!0,V()}),e.querySelector("[data-open-batch-modal]")?.addEventListener("click",()=>{pt(),Tt=!1,rn=!0,V()}),e.querySelectorAll("[data-open-new-dev]").forEach(r=>{r.addEventListener("click",()=>{pt(),Eo=!0,V()})}),e.querySelector("[data-open-new-group]")?.addEventListener("click",()=>{pt(),Nt={mode:"create",track:"mesh_auto",draftName:"",draftType:Gs.mesh_auto[0],draftMemberIds:[]},V()}),e.querySelectorAll("[data-edit-group]").forEach(r=>{r.addEventListener("click",()=>{const u=ne.find(k=>k.id===r.dataset.editGroup);u&&(pt(),Nt={mode:"edit",groupId:u.id,track:u.track,draftName:u.name,draftType:u.groupType,draftMemberIds:[...u.deviceIds]},V())})}),e.querySelector("[data-group-draft-name]")?.addEventListener("input",r=>{Nt&&(Nt.draftName=r.currentTarget.value)}),e.querySelector("[data-group-draft-type]")?.addEventListener("change",r=>{Nt&&(Nt.draftType=r.currentTarget.value)}),e.querySelectorAll("[data-group-draft-member]").forEach(r=>{r.addEventListener("change",()=>{if(!Nt)return;const u=new Set(Nt.draftMemberIds);r.checked?u.add(r.value):u.delete(r.value),Nt.draftMemberIds=Array.from(u),_t="",V()})}),e.querySelector("[data-group-modal-track]")?.addEventListener("change",r=>{if(!Nt)return;const u=r.currentTarget.value??"mesh_auto",k=Gs[u],A=k.includes(Nt.draftType)?Nt.draftType:k[0],$e=new Set((u==="mesh_auto"?q.filter(nn):q).map(qe=>qe.id));Nt={...Nt,track:u,draftType:A,draftMemberIds:Nt.draftMemberIds.filter(qe=>$e.has(qe))},V()}),e.querySelector("[data-open-new-conn]")?.addEventListener("click",()=>{pt(),aa=!1,gt=null,no={mode:"create"};const r=$;Ln={projectId:r.level==="all-projects"?"":r.projectId,name:"",protocol:"bacnet_ip",endpoint:"",buildingId:r.level==="building"||r.level==="floor"?r.buildingId:"",floorId:r.level==="floor"?r.floorId:""},V()}),e.querySelectorAll("[data-edit-conn]").forEach(r=>{r.addEventListener("click",()=>{const u=r.dataset.editConn;u&&(pt(),gt=null,no={mode:"edit",connectionId:u},V())})}),e.querySelectorAll("[data-open-freeze-floor]").forEach(r=>{r.addEventListener("click",()=>{const u=r.dataset.openFreezeFloor??"";pt(),oo=u||Ae,dn=!0,V()})});const wt=e.querySelector("form.dep-object-form");wt&&yr(wt),e.querySelector("[data-delete-proj]")?.addEventListener("click",r=>{const u=r.currentTarget.dataset.deleteProj,k=_.projects.find(A=>A.id===u);!u||!k||Ro("project",u)||(Gt={title:`删除项目「${k.name}」`,body:"将同时移除该项目下的全部楼宇、楼层与功能区配置，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_project",projectId:u}},V())}),e.querySelector("[data-delete-building]")?.addEventListener("click",r=>{const u=r.currentTarget.dataset.deleteBuilding,k=_.buildings.find(A=>A.id===u);!u||!k||Ro("building",u)||(Gt={title:`删除楼宇「${k.name}」`,body:"将同步删除该楼宇下的全部楼层底图与功能区配置，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_building",buildingId:u}},V())}),e.querySelectorAll("[data-fill-missing-floors]").forEach(r=>{r.addEventListener("click",async u=>{u.stopPropagation(),Tt=!1;const k=r.dataset.fillMissingFloors;if(k)try{const A=await vr(k);Vt(A>0?"已核对并补齐规划楼层。":"当前楼宇楼层已完整。"),await Pt()}catch(A){$t(A),V()}})}),e.querySelector("[data-create-floor]")?.addEventListener("submit",async r=>{r.preventDefault();const u=r.currentTarget,k=u.dataset.createFloor,A=new FormData(u),$e=String(A.get("fName")??"").trim().toUpperCase(),qe=String(A.get("fArea")??"").trim();if(gs={name:$e,area:qe},!$e)return;const et=zn($e)??$e;if(ya(k).some(na=>(zn(na.name)??na.name.toUpperCase())===et)){_t=`楼层「${$e}」已存在，请使用其他名称。`,V(),e.querySelector('[data-create-floor] input[name="fName"]')?.focus();return}const Ft=No($e),Bt=Ft>=999?"roof":Ft<0?"below":"above",Et=Ft>=999?99:Ft||1;try{const na=await t.upsertFloor?.({buildingId:k,kind:Bt,level:Et,name:$e,areaSqm:qe?Number(qe):null});pt(),na&&(Ae=na.id),ht=`已新增楼层「${$e}」，可继续添加楼层或点击行内「配置」进入单层底图工作台。`,await Pt()}catch(na){_t=ea(na),V()}});const Be=e.querySelector("[data-save-floor]");if(Be&&p.spatial&&i.scope.canEditDeployment){const r=Be.dataset.saveFloor,u=Be.elements.namedItem("fName"),k=Be.elements.namedItem("fArea"),A=l.get(r);A&&(u.value=A.name,k.value=A.area),Be.addEventListener("input",()=>{l.set(r,{name:u.value,area:k.value})})}Be?.addEventListener("submit",async r=>{r.preventDefault();const u=r.currentTarget,k=u.dataset.saveFloor,A=_.floors.find(Xt=>Xt.id===k);if(!A||!i.scope.canEditDeployment||!t.upsertFloor||!i.scope.allowedFloorIds.includes(k))return;const $e=l.get(k),qe=new FormData(u),et=String(qe.get("fName")??"").trim()||A.name,yt=String(qe.get("fArea")??"").trim(),Ft=zn(et)??et.toUpperCase();if(ya(A.buildingId).some(Xt=>Xt.id!==A.id&&(zn(Xt.name)??Xt.name.toUpperCase())===Ft)){Kt=`楼层「${et}」已存在，请避免重复命名。`,V();return}const Et=No(et),na=Et>=999?"roof":Et<0?"below":"above",Fn=Et>=999?99:Et||A.level;try{await t.upsertFloor({id:A.id,buildingId:A.buildingId,kind:na,level:Fn,name:et,areaSqm:yt?Number(yt):null}),l.get(k)===$e&&l.delete(k),ht=`已保存楼层「${et}」属性。`,await Pt()}catch(Xt){$t(Xt),V()}}),e.querySelector("[data-delete-floor]")?.addEventListener("click",r=>{const u=r.currentTarget.dataset.deleteFloor,k=_.floors.find($e=>$e.id===u);if(!u||!k)return;const A=es(u,_,i.scope,!!t.deleteFloor,Z.get(u),be[u]);if(A){$t(A),V();return}pt(),Gt={title:`删除楼层「${k.name}」`,body:"将同时移除本层的平面底图与功能区划分，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_floor",floorId:u}},V()});async function ot(r,u){const k=_.floors.find(A=>A.id===r);if(k)try{const A=await Qo(u,1800,.84);await t.upsertFloor?.({id:k.id,buildingId:k.buildingId,kind:k.kind,level:k.level,name:k.name,areaSqm:k.areaSqm,expectedPlanVersion:k.plan?.planVersion??0,planImageUrl:A}),la?.floorId===k.id&&(la=null),Vt(`已更新「${k.name}」平面底图（${u.name}）。`),await Pt()}catch(A){$t(A),V()}}e.querySelectorAll("[data-upload-floor]").forEach(r=>{r.addEventListener("change",()=>{const u=r.dataset.uploadFloor,k=r.files?.[0];u&&k&&ot(u,k)})});const Fe=e.querySelector("[data-single-floor-drop]");Fe&&i.scope.canEditDeployment&&p.spatial&&(Fe.addEventListener("dragover",r=>{r.preventDefault(),Fe.classList.add("is-drop-active")}),Fe.addEventListener("dragleave",()=>{Fe.classList.remove("is-drop-active")}),Fe.addEventListener("drop",r=>{r.preventDefault(),Fe.classList.remove("is-drop-active");const u=Fe.dataset.singleFloorDrop,k=Array.from(r.dataTransfer?.files??[]).find(A=>A.type.startsWith("image/"));u&&k&&ot(u,k)})),e.querySelector("[data-clear-floor-plan]")?.addEventListener("click",r=>{const u=r.currentTarget.dataset.clearFloorPlan,k=_.floors.find(A=>A.id===u);!u||!k||(pt(),Gt={title:`清空「${k.name}」平面底图`,body:"清空后本层将回到无图状态（不会删除已绑定的设备物理安装记录）。确认清空吗？",confirmLabel:"确认清空",danger:!0,action:{kind:"clear_floor_plan",floorId:u}},V())}),e.querySelectorAll("[data-open-lightbox]").forEach(r=>{r.addEventListener("click",u=>{u.stopPropagation();const k=r.dataset.lbTitle??"平面底图预览",A=r.dataset.lbSrc??"";A&&(Da={title:k,imageUrl:A},V())})}),e.querySelector("[data-close-lightbox]")?.addEventListener("click",()=>{Da=null,V()}),e.querySelector("[data-lightbox-scrim]")?.addEventListener("click",r=>{r.target===r.currentTarget&&(Da=null,V())});function bt(r,u){if(!r||u.length===0)return;const k=ya(r),A=new Map;k.forEach($e=>{const qe=zn($e.name)??$e.name.toUpperCase();A.set(qe,A.has(qe)?null:$e)}),!cn&&(ma.push(...u.map($e=>{const qe=zn($e.name),et=qe?A.get(qe):void 0;return{id:crypto.randomUUID(),file:$e,matchedFloorId:et?.id??null,error:$e.type&&!$e.type.startsWith("image/")?"文件不是图片，请移除后选择楼层图":void 0}})),_t="",rn=!0,V())}e.querySelector("[data-batch-upload-floors]")?.addEventListener("change",r=>{const u=r.currentTarget;bt(u.dataset.batchUploadFloors??"",Array.from(u.files??[]))});const xt=e.querySelector("[data-batch-dropzone]");xt&&i.scope.canEditDeployment&&p.spatial&&(xt.addEventListener("dragover",r=>{r.preventDefault(),Qn||(Qn=!0,xt.style.borderColor="var(--pacom-accent-solid)",xt.style.background="var(--pacom-accent-soft)")}),xt.addEventListener("dragleave",()=>{Qn=!1,xt.style.borderColor="",xt.style.background=""}),xt.addEventListener("drop",r=>{r.preventDefault(),Qn=!1;const u=Array.from(r.dataTransfer?.files??[]);bt(xt.dataset.batchDropzone??"",u)})),e.querySelectorAll("[data-batch-override-floor]").forEach(r=>{r.addEventListener("change",()=>{const u=ma.find(k=>k.id===r.dataset.batchOverrideFloor);u&&(u.matchedFloorId=r.value||null,V())})}),e.querySelector("[data-cancel-batch-upload]")?.addEventListener("click",()=>{ma=[],V()}),e.querySelectorAll("[data-remove-batch-file]").forEach(r=>{r.onclick=()=>{cn||(ma=ma.filter(u=>u.id!==r.dataset.removeBatchFile),V())}}),e.querySelector("[data-confirm-batch-upload]")?.addEventListener("click",async()=>{if(cn||!i.scope.canEditDeployment||!t.upsertFloor)return;const r=ya(We);if(!kl(ma,r).ready){_t="请逐张选择不同的目标楼层，或移除不需要的文件。",V();return}const u=[...ma];cn=!0,_t="",V();for(const k of u){const A=r.find($e=>$e.id===k.matchedFloorId);try{if(!i.scope.allowedFloorIds.includes(A.id))throw new Error("当前账号无法更换该楼层图纸");const $e=await Qo(k.file,1800,.84);await t.upsertFloor({id:A.id,buildingId:A.buildingId,kind:A.kind,level:A.level,name:A.name,areaSqm:A.areaSqm,expectedPlanVersion:A.plan?.planVersion??0,planImageUrl:$e}),ma=ma.filter(qe=>qe.id!==k.id),eo.push(`${k.file.name} → ${A.name}`),la?.floorId===A.id&&(la=null)}catch($e){k.error=ea($e)}}cn=!1,ma.length?_t="以下文件未导入。成功文件已单独记录，重试只处理剩余文件。":(ht=`已导入 ${eo.length} 张底图：${eo.join("、")}。`,pt()),await Pt(),rn||si()}),e.querySelectorAll("[data-apply-zone-tpl]").forEach(r=>{r.addEventListener("click",async()=>{const u=Ul.find(A=>A.key===r.dataset.applyZoneTpl),k=_.floors.find(A=>A.id===r.dataset.tplFloor);if(!(!u||!k))try{for(const A of u.items)await t.upsertZone?.({floorId:k.id,name:`${k.name} ${A.suffix}`,category:A.category});ht=`已按「${u.label}」模板为 ${k.name} 创建 ${u.items.length} 个功能区。`,await Pt()}catch(A){$t(A),V()}})}),e.querySelector("[data-attach-doc]")?.addEventListener("change",async r=>{const u=r.currentTarget,k=u.dataset.attachDoc,A=u.files?.[0],$e=_.floors.find(et=>et.id===k);if(!k||!A||!$e||!t.attachFloorDoc)return;const qe=A.size>=1024*1024?`${(A.size/(1024*1024)).toFixed(1)} MB`:`${Math.max(1,Math.round(A.size/1024))} KB`;try{if(!A.size||A.size>4*1024*1024)throw new Error("请选择非空且不超过 4 MB 的工程资料。");Ql(A.name,A.type);const et=await Hl(A);if(Mt||Ae!==k)return;await t.attachFloorDoc({floorId:k,name:A.name,category:kc(A.name),boundScope:`${$e.name} ｜ 工程资料`,planVersion:$e.plan?.planVersion,updatedAt:new Date().toISOString().slice(0,10),size:qe,fileUrl:et,mimeType:A.type||void 0}),ht=`已为 ${$e.name} 关联文档「${A.name}」。`,await jt(),V()}catch(et){$t(et),V()}}),e.querySelectorAll("[data-doc-category]").forEach(r=>{r.addEventListener("change",async()=>{const u=r.dataset.docCategory;if(!(!u||!t.updateFloorDocCategory))try{await t.updateFloorDocCategory(u,r.value),ht=`已更新资料分类为「${r.value}」。`,await jt(),V()}catch(k){$t(k),V()}})}),e.querySelectorAll("[data-del-doc]").forEach(r=>{r.addEventListener("click",()=>{const u=r.dataset.delDoc,k=Re.find(A=>A.id===u);!u||!k||(pt(),Gt={title:`移除工程资料「${k.name}」`,body:"移除后将不再在此楼层的工程资料列表中显示，确认移除吗？",confirmLabel:"确认移除",danger:!0,action:{kind:"delete_doc",docId:u}},V())})}),e.querySelectorAll("[data-preview-doc]").forEach(r=>{r.addEventListener("click",async()=>{const u=Re.find(A=>A.id===r.dataset.previewDoc);if(!u)return;const k=x;try{const A=await er(t,u);if(Mt||k!==x||Ae!==u.floorId||!Re.some($e=>$e.id===u.id))return;A.type.startsWith("image/")&&!u.name.toLowerCase().endsWith(".dwg")?Da={title:u.name,imageUrl:A.url}:(tr(u.name,A.blob),ht="已下载工程附件「"+u.name+"」。")}catch(A){if(Mt||k!==x)return;$t(A)}V()})}),e.querySelector("[data-add-zone]")?.addEventListener("submit",async r=>{r.preventDefault();const u=r.currentTarget.dataset.addZone,k=new FormData(r.currentTarget),A=String(k.get("zoneName")??"").trim(),$e=String(k.get("zoneCat")??"office");if(A)try{await t.upsertZone?.({floorId:u,name:A,category:$e}),ht=`已添加功能区「${A}」。`,await Pt()}catch(qe){$t(qe),V()}}),e.querySelectorAll("[data-zone-list-draw]").forEach(r=>{r.addEventListener("click",()=>{const u=_.floors.find(A=>A.id===Ae),k=_.zones.find(A=>A.id===r.dataset.zoneListDraw&&A.floorId===Ae);!u||!k||!Is(u).canWrite(k.id)||(c.open(u,k),V(),e.querySelector("[data-zone-name], [data-zone-reload]")?.focus())})}),e.querySelectorAll("[data-edit-zone]").forEach(r=>{r.addEventListener("click",()=>{sa=r.dataset.editZone??null,V()})}),e.querySelector("[data-cancel-edit-zone]")?.addEventListener("click",()=>{sa=null,V()}),e.querySelector("[data-save-edit-zone]")?.addEventListener("submit",async r=>{r.preventDefault();const u=r.currentTarget,k=new FormData(u),A=String(k.get("zName")??"").trim(),$e=String(k.get("zCat")??"office");if(A)try{await t.upsertZone?.({id:u.dataset.saveEditZone,floorId:u.dataset.zoneFloor,name:A,category:$e,expectedRevision:_.zones.find(qe=>qe.id===u.dataset.saveEditZone)?.revision??0}),sa=null,ht=`已更新功能区「${A}」。`,await Pt()}catch(qe){$t(qe),V()}}),e.querySelectorAll("[data-del-zone]").forEach(r=>{r.addEventListener("click",()=>{const u=r.dataset.delZone,k=_.zones.find(A=>A.id===u);k&&pi(k)})}),e.querySelectorAll("[data-open-copy-zones]").forEach(r=>{r.addEventListener("click",()=>{const u=r.dataset.openCopyZones??null;pt(),ao=u,_a=new Set,V()})}),e.querySelectorAll("[data-copy-preset]").forEach(r=>{r.addEventListener("click",()=>{const u=r.dataset.copyPreset,k=ya(We).filter(A=>A.id!==ao);u==="empty"?_a=new Set(k.filter(A=>A.kind==="above"&&_.zones.filter($e=>$e.floorId===A.id).length===0).map(A=>A.id)):u==="above"?_a=new Set(k.filter(A=>A.kind==="above").map(A=>A.id)):_a.clear(),V()})}),e.querySelectorAll("[data-copy-target-floor]").forEach(r=>{r.addEventListener("change",()=>{const u=r.dataset.copyTargetFloor;u&&(r.checked?_a.add(u):_a.delete(u),V())})}),e.querySelector("[data-confirm-copy-zones]")?.addEventListener("click",async r=>{const u=r.currentTarget.dataset.confirmCopyZones,k=Array.from(_a);if(!(!u||k.length===0))try{const A=await t.copyZonesToFloors?.(u,k)??0;pt(),_a.clear(),ht=`已将当前层功能区复用至 ${k.length} 个目标楼层（共新增 ${A} 个功能区）。`,await Pt()}catch(A){$t(A),V()}}),e.querySelectorAll("[data-scrubber-floor]").forEach(r=>{r.addEventListener("click",async()=>{const u=r.dataset.scrubberFloor;u&&($a(u),await jt(),V(),e.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0}))})}),e.querySelector("[data-compact-search]")?.addEventListener("click",()=>{ia=!0,V(),e.querySelector("[data-dep-canvas-search]")?.focus()});const Sa=e.querySelector("[data-dep-canvas-search]");Sa?.addEventListener("focus",()=>{ia||(ia=!0,V(),e.querySelector("[data-dep-canvas-search]")?.focus())}),Pa(Sa,r=>{Ua=r.currentTarget.value,ia=!0,V();const u=e.querySelector("[data-dep-canvas-search]");u&&(u.focus(),u.setSelectionRange(Ua.length,Ua.length))}),e.querySelector("[data-toggle-hud-pool]")?.addEventListener("click",()=>{ia=!ia,V()}),e.querySelector("[data-close-hud-pool]")?.addEventListener("click",()=>{ia=!1,V();const r=e.querySelector("[data-compact-search]");(r?.getClientRects().length?r:e.querySelector("[data-toggle-hud-pool]"))?.focus()}),e.querySelectorAll("[data-dev-filter]").forEach(r=>{r.addEventListener("click",()=>{ja=r.dataset.devFilter??"all",V()})}),e.querySelectorAll("[data-brush]").forEach(r=>{r.addEventListener("click",()=>{da=r.dataset.brush??"device",V()})}),e.querySelectorAll("[data-dep-zoom]").forEach(r=>{r.addEventListener("click",()=>{const u=r.dataset.depZoom;u==="in"?O=Math.min(2.6,Number((O+.2).toFixed(2))):u==="out"?O=Math.max(.6,Number((O-.2).toFixed(2))):(O=1,N=0,L=0),zo()})});const Zt=e.querySelector('[data-role="dep-stage"]');if(Zt&&!M){let r=!1,u=0,k=0,A=0,$e=0;Zt.addEventListener("pointerdown",et=>{et.target?.closest("button, input, select, .pacom-hud-search-wrap, .dep-canvas-mode-pill, .dep-canvas-toast")||(r=!0,u=et.clientX,k=et.clientY,A=N,$e=L,Zt.classList.add("is-panning"),Zt.setPointerCapture?.(et.pointerId))}),Zt.addEventListener("pointermove",et=>{r&&(N=A+(et.clientX-u),L=$e+(et.clientY-k),zo())});const qe=()=>{r&&(r=!1,Zt.classList.remove("is-panning"))};Zt.addEventListener("pointerup",qe),Zt.addEventListener("pointercancel",qe),Zt.addEventListener("wheel",et=>{et.preventDefault();const yt=et.deltaY<0?.12:-.12;O=Math.max(.6,Math.min(2.6,Number((O+yt).toFixed(2)))),zo()},{passive:!1}),Zt.addEventListener("dblclick",et=>{et.target?.closest("button")||(O=1,N=0,L=0,zo())})}e.querySelectorAll("[data-drag-pin]").forEach(r=>{r.addEventListener("pointerdown",u=>{if(u.button!==0||M||da!=="device"||!i.scope.canEditDeployment)return;const k=e.querySelector('[data-role="deploy-plan"]');if(!k)return;const A=r.dataset.dragPin,$e=r.style.left,qe=r.style.top,et=u.clientX,yt=u.clientY;let Ft=!1,Bt=.5,Et=.5;const na=fa=>{const gn=Math.hypot(fa.clientX-et,fa.clientY-yt);if(!Ft&&gn<5)return;Ft=!0,r.classList.add("is-dragging");const _n=k.getBoundingClientRect();Bt=Math.max(.02,Math.min(.98,(fa.clientX-_n.left)/_n.width)),Et=Math.max(.02,Math.min(.98,(fa.clientY-_n.top)/_n.height)),r.style.left=`${(Bt*100).toFixed(2)}%`,r.style.top=`${(Et*100).toFixed(2)}%`},Fn=()=>{Lo=void 0,window.removeEventListener("pointermove",na),window.removeEventListener("pointerup",wi),window.removeEventListener("pointercancel",Xt),r.classList.remove("is-dragging")},Xt=()=>{Fn(),r.style.left=$e,r.style.top=qe};Lo=Xt;const wi=async()=>{if(Fn(),Mt||!Ft)return;ee=!0,window.setTimeout(()=>{ee=!1},120);const fa=q.find(gn=>gn.id===A);if(fa){if(fa.planPoint&&Math.abs(fa.planPoint.x-Bt)<.001&&Math.abs(fa.planPoint.y-Et)<.001){r.style.left=$e,r.style.top=qe;return}try{const gn=_.floors.find(_n=>_n.id===Ae)?.plan?.planVersion??1;await t.updateDevicePlanPoint({deviceId:fa.id,floorId:Ae,planVersion:gn,x:Bt,y:Et,expectedVersion:fa.version}),Vt(`已拖拽微调「${fa.name}」坐标（硬件绑定与物理复核保持不变）。`),await jt(),V()}catch(gn){r.style.left=$e,r.style.top=qe,$t(gn),V()}}};window.addEventListener("pointermove",na),window.addEventListener("pointerup",wi),window.addEventListener("pointercancel",Xt)})}),Pa(e.querySelector("[data-list-search]"),r=>{De=r.currentTarget.value,V();const u=e.querySelector("[data-list-search]");u&&(u.focus(),u.setSelectionRange(De.length,De.length))}),e.querySelector("[data-list-filter]")?.addEventListener("change",r=>{ye=r.currentTarget.value??"all",V()}),e.querySelector("[data-list-cat-filter]")?.addEventListener("change",r=>{he=r.currentTarget.value??"all",V()}),e.querySelector("[data-clear-list-filter]")?.addEventListener("click",()=>{De="",ye="all",he="all",V()}),e.querySelectorAll("[data-refresh-dep]").forEach(r=>{r.addEventListener("click",async()=>{await Pt(),e.querySelector("[data-refresh-dep]")?.focus({preventScroll:!0})})}),e.querySelector("[data-create-dev]")?.addEventListener("submit",async r=>{if(r.preventDefault(),!t.createDeploymentDevice)return;const u=new FormData(r.currentTarget),k=String(u.get("devName")??"").trim(),A=String(u.get("devPreset")??"sensor"),$e=String(u.get("devZone")??"")||null,qe=Ws.find(et=>et.key===A)??Ws[0];if(!(!k||!Ae))try{const et=await t.createDeploymentDevice({projectId:tt,buildingId:We,floorId:Ae,logicalZoneId:$e,name:k,category:qe.category,defaultProxy:qe.defaultProxy,defaultRelay:qe.defaultRelay});pt(),ft=et.id,vt=!0,Wt="binding",y=!1;const yt=!!_.floors.find(Ft=>Ft.id===Ae)?.plan;M=h==="device_marking"&&yt,!yt&&h==="device_marking"&&(ia=!0),Vt(M?`已新增「${k}」（待入网 ｜ 未标记），请点击平面图落点。`:`已新增「${k}」（待入网 ｜ 未标记，${qe.hint}）。`),await jt(),ra(q.find(Ft=>Ft.id===et.id)),V()}catch(et){_t=ea(et),V()}}),e.querySelectorAll("[data-pick-dev]").forEach(r=>{r.addEventListener("click",u=>{if(u.stopPropagation(),ee)return;ft=r.dataset.pickDev??null,vt=!0,Wt="binding",y=!1;const k=q.find(A=>A.id===ft);ra(k),V()})}),e.querySelectorAll("[data-open-dev-drawer]").forEach(r=>{r.addEventListener("click",u=>{if(u.target?.closest("button"))return;ft=r.dataset.openDevDrawer??null,vt=!0,Wt="binding",y=!1;const k=q.find(A=>A.id===ft);ra(k),V()})}),e.querySelectorAll("[data-open-dev-params]").forEach(r=>{r.addEventListener("click",u=>{u.stopPropagation(),Es="more",ft=r.dataset.openDevParams??null,vt=!0,Wt="params",y=!1;const k=q.find(A=>A.id===ft);ra(k),V()})}),e.querySelectorAll("[data-quick-verify-dev]").forEach(r=>{r.addEventListener("click",async u=>{u.stopPropagation();const k=q.find(A=>A.id===r.dataset.quickVerifyDev);if(!(!k||!k.hardwareBinding))try{await t.updateDeviceHardwareBinding({deviceId:k.id,gatewayId:k.hardwareBinding.gatewayId,protocol:k.hardwareBinding.protocol,networkAddress:k.hardwareBinding.networkAddress,portOrChannel:k.hardwareBinding.portOrChannel,modbusUnitId:k.hardwareBinding.modbusUnitId,physicalInstalled:!0,expectedVersion:k.version}),ht=`已完成「${k.name}」现场物理安装一键复核。`,await jt(),ft===k.id&&ra(q.find(A=>A.id===k.id)),V()}catch(A){$t(A),V()}})}),e.querySelectorAll("[data-toggle-edit-dev-meta]").forEach(r=>{r.addEventListener("click",()=>{y=!y,V()})}),e.querySelector("[data-save-dev-meta]")?.addEventListener("submit",async r=>{if(r.preventDefault(),!t.updateDeploymentDevice)return;const u=r.currentTarget,k=u.dataset.saveDevMeta,A=new FormData(u),$e=String(A.get("editDevName")??"").trim(),qe=String(A.get("editDevZone")??"")||null;if($e)try{await t.updateDeploymentDevice(k,{name:$e,logicalZoneId:qe}),y=!1,ht=`已更新设备基础信息「${$e}」。`,await jt(),V()}catch(et){$t(et),V()}}),e.querySelector("[data-del-dev]")?.addEventListener("click",r=>{const u=r.currentTarget.dataset.delDev,k=q.find(A=>A.id===u);!u||!k||(pt(),Gt={title:`删除设备「${k.name}」`,body:"将同步移除该设备的平面坐标、硬件绑定、关联灯点及分组成员引用，此操作不可撤销。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_device",deviceId:u}},V())}),e.querySelector("[data-open-plan-swap-review]")?.addEventListener("click",r=>{const u=r.currentTarget.dataset.openPlanSwapReview??Ae;pt(),qo=u,V()}),e.querySelector("[data-clear-plan-alert]")?.addEventListener("click",async r=>{const u=r.currentTarget.dataset.clearPlanAlert;if(!(!u||!t.clearPlanChangeAlert))try{const k=z[u];if(!k||u!==Ae)return;await t.clearPlanChangeAlert(u,{expectedPlanVersion:k.currentVersion,devices:q.filter(A=>A.floorId===u&&A.planPoint).map(A=>({deviceId:A.id,version:A.version})),lightMarkers:Je.filter(A=>A.floorId===u).map(({id:A,x:$e,y:qe})=>({id:A,x:$e,y:qe}))}),await jt(),delete z[u],pt(),Vt("已确认换图后的设备点位无误，请前往「交付验收」重新执行全层自检后方可冻结新版本。"),V()}catch(k){$t(k),V()}}),e.querySelectorAll("[data-drawer-tab]").forEach(r=>{r.addEventListener("click",()=>{Wt=r.dataset.drawerTab??"binding",V()})}),e.querySelector("[data-close-sel]")?.addEventListener("click",gi),e.querySelectorAll("[data-toggle-place]").forEach(r=>{r.addEventListener("click",()=>{h!=="device_marking"?(h="device_marking",M=!0):M=!M,V()})}),e.querySelectorAll("[data-binding-field]").forEach(r=>{const u=()=>{const k=q.find($e=>$e.id===ft);if(!k||((!At||At.deviceId!==k.id)&&ra(k),!At))return;const A=r.dataset.bindingField;if(A==="protocol"?At.protocol=r.value:A==="gatewayId"?At.gatewayId=r.value:A==="networkAddress"?At.networkAddress=r.value:A==="portOrChannel"?At.portOrChannel=r.value:A==="modbusUnitId"&&(At.modbusUnitId=r.value),A==="protocol"){const $e=e.querySelector("[data-modbus-unit]");$e&&($e.hidden=!r.value.startsWith("modbus_"))}Rt.set(k.id,{draft:{...At},version:Rt.get(k.id)?.version??k.version})};r.addEventListener("input",u),r.addEventListener("change",u)}),e.querySelector("[data-toggle-phys]")?.addEventListener("click",()=>{const r=q.find(u=>u.id===ft);r&&((!At||At.deviceId!==r.id)&&ra(r),At&&(At.physicalInstalled=!At.physicalInstalled,Rt.set(r.id,{draft:{...At},version:Rt.get(r.id)?.version??r.version})),V())}),e.querySelectorAll("[data-ping-dev]").forEach(r=>{r.addEventListener("click",u=>{u.stopPropagation();const k=q.find(A=>A.id===r.dataset.pingDev);k&&An("identify",k.id,[k.id],k.floorId)})}),e.querySelector("[data-add-light-marker]")?.addEventListener("click",async r=>{if(!t.addLightMarker)return;const u=r.currentTarget.dataset.addLightMarker,k=Je.filter(A=>A.deviceId===u).length+1;try{await t.addLightMarker({deviceId:u,floorId:Ae,channel:`回路 ${k}`,label:`照明点位 ${k}`,x:Math.min(.86,.35+k*.1),y:.42}),da="light_marker",Vt(`已新增「回路 ${k}」可视化灯点。`),await jt(),V()}catch(A){$t(A),V()}}),e.querySelectorAll("[data-del-light-marker]").forEach(r=>{r.addEventListener("click",async()=>{if(!t.deleteLightMarker)return;const u=r.dataset.delLightMarker;if(u)try{await t.deleteLightMarker(u),await jt(),V()}catch(k){$t(k),V()}})}),e.querySelectorAll("[data-toggle-mesh-role]").forEach(r=>{r.addEventListener("click",async()=>{if(!t.updateMeshRole)return;const u=r.dataset.meshDev,k=r.dataset.toggleMeshRole,A=J[u]??{proxy:!1,relay:!1,meshUuid:Vl(Ae)};try{await t.updateMeshRole(u,Ae,{[k]:!A[k]}),la?.floorId===Ae&&(la=null),Vt(`已更新节点 ${k.toUpperCase()} 状态，请前往「设备网络」重新同步边缘。`),await jt(),V()}catch($e){$t($e),V()}})}),e.querySelector('[data-role="deploy-plan"]')?.addEventListener("click",async r=>{if(ee)return;const u=q.find(qe=>qe.id===ft),k=r.currentTarget.getBoundingClientRect(),A=Math.max(.02,Math.min(.98,(r.clientX-k.left)/k.width)),$e=Math.max(.02,Math.min(.98,(r.clientY-k.top)/k.height));if(M&&u){try{const qe=_.floors.find(et=>et.id===Ae)?.plan?.planVersion??1;await t.updateDevicePlanPoint({deviceId:u.id,floorId:Ae,planVersion:qe,x:A,y:$e,expectedVersion:u.version}),M=!1,Vt(`已更新「${u.name}」图上坐标（硬件绑定与物理复核保持不变）。`),await jt(),V()}catch(qe){$t(qe),V()}return}if(da==="light_marker"&&u?.category==="lighting"&&i.scope.canEditDeployment&&t.addLightMarker){const qe=Je.filter(et=>et.deviceId===u.id).length+1;try{await t.addLightMarker({deviceId:u.id,floorId:Ae,channel:`回路 ${qe}`,label:`灯点 ${qe}`,x:Number(A.toFixed(4)),y:Number($e.toFixed(4))}),Vt(`已为「${u.name}」布置「回路 ${qe}」可视化灯点。`),await jt(),V()}catch(et){$t(et),V()}}}),e.querySelector("[data-discard-binding]")?.addEventListener("click",async()=>{const r=ft;r&&(Rt.delete(r),await jt(),ra(q.find(u=>u.id===r)),V(),e.querySelector('[data-binding-field="networkAddress"]')?.focus())}),e.querySelector('[data-role="binding-form"]')?.addEventListener("submit",async r=>{r.preventDefault();const u=q.find(et=>et.id===ft);if(!u)return;const k=new FormData(r.currentTarget),A=String(k.get("gatewayId")??"").trim(),$e=String(k.get("networkAddress")??"").trim(),qe=String(k.get("portOrChannel")??"").trim();if(u.category!=="gateway"&&!A){Kt="请先为本层登记并选择所属上游网关，再保存硬件绑定。",V();return}if(!$e){Kt="请填写设备网络地址或通信主题后再保存硬件绑定。",V();return}try{await t.updateDeviceHardwareBinding({deviceId:u.id,gatewayId:u.category==="gateway"?u.id:A,protocol:String(k.get("protocol")),networkAddress:$e,portOrChannel:qe,modbusUnitId:String(k.get("protocol")).startsWith("modbus_")&&k.get("modbusUnitId")?Number(k.get("modbusUnitId")):void 0,physicalInstalled:At?.deviceId===u.id?At.physicalInstalled:u.physicalInstalled,expectedVersion:Rt.get(u.id)?.version??u.version}),Rt.delete(u.id),Kt="",la?.floorId===Ae&&(la=null),Vt(`已保存「${u.name}」硬件绑定与物理复核状态。`),await jt(),ft===u.id&&ra(q.find(et=>et.id===u.id)),V()}catch(et){$t(et),V()}}),e.querySelector("[data-retry-device-params]")?.addEventListener("click",async()=>{await jt(),V()});const za=e.querySelector("[data-save-dev-params]");if(za){const r=za.dataset.saveDevParams,u=q.find($e=>$e.id===r),k=Y.get(r),A=za.querySelector("[type=submit]");if(u&&k?.state==="loaded"&&i.scope.canEditDeployment&&t.saveDeviceParams){const $e=t.saveDeviceParams.bind(t);za.addEventListener("input",()=>{A.disabled=re.has(r)||!Yi(za,u,k.values)}),za.addEventListener("submit",async qe=>{qe.preventDefault();const et=Yi(za,u,k.values);if(!(!et||re.has(r)||!i.scope.canEditDeployment||Ae!==u.floorId||Y.get(r)!==k)){A.disabled=!0,re.add(r);try{if(await $e(r,u.floorId,et,k.signature),Mt||Ae!==u.floorId)return;la?.floorId===u.floorId&&(la=null),Vt("已保存设备自治参数，请重新同步边缘配置并执行全层自检。"),await jt()}catch(yt){!Mt&&Ae===u.floorId&&(Y.set(r,{state:"error",message:"参数未确认保存，请重新读取。"+ea(yt)}),$t(yt))}finally{re.delete(r),!Mt&&Ae===u.floorId&&V()}}})}}e.querySelector("[data-ftt-test]")?.addEventListener("click",()=>{const r=q.find(u=>u.id===ft);r&&li(r)}),e.querySelectorAll("[data-ftt-dev]").forEach(r=>{r.addEventListener("click",u=>{u.stopPropagation();const k=q.find(A=>A.id===r.dataset.fttDev);k&&li(k)})}),e.querySelectorAll("[data-batch-ftt]").forEach(r=>{r.addEventListener("click",()=>void ri(Ae))}),e.querySelectorAll("[data-floor-ftt]").forEach(r=>{r.addEventListener("click",()=>{const u=r.dataset.floorFtt;u&&ri(u)})}),e.querySelector("[data-dismiss-ftt]")?.addEventListener("click",()=>{la=null,V()}),e.querySelectorAll("[data-export-inv]").forEach(r=>{r.addEventListener("click",()=>fr())}),e.querySelector("[data-group-select-ls]")?.addEventListener("click",()=>{if(!Nt)return;const r=q.filter(k=>nn(k)&&(k.category==="lighting"||k.category==="sensor")).map(k=>k.id),u=new Set([...Nt.draftMemberIds,...r]);Nt.draftMemberIds=Array.from(u),_t="",V()}),e.querySelector("[data-save-group]")?.addEventListener("submit",async r=>{if(r.preventDefault(),!t.upsertDeviceGroup)return;const u=r.currentTarget,k=u.dataset.saveGroup||void 0,A=new FormData(u),$e=String(A.get("gName")??"").trim(),qe=A.get("gTrack")??"mesh_auto",et=String(A.get("gType")??"灯光联动组"),yt=Array.from(new Set(A.getAll("gMemberIds").map(Bt=>String(Bt)).filter(Boolean)));if(!$e)return;const Ft=yt.map(Bt=>q.find(Et=>Et.id===Bt)).filter(Bt=>!!(Bt&&Bt.category!=="gateway"));if(qe==="mesh_auto"&&et.includes("灯")&&!Ft.some(Bt=>Bt.category==="lighting")){_t="端侧灯光联动组至少需勾选 1 台照明执行设备（驱动器 / 开关面板），不可创建仅含网关或传感器的空壳组；可点击上方「一键勾选本层照明与传感」。",V();return}if(Ft.length===0){_t="请至少选择 1 台受控末端或传感器设备，不可创建空壳分组。",V();return}try{await t.upsertDeviceGroup({id:k,track:qe,groupType:et,name:$e,floorId:Ae,includesAdapter:qe==="mesh_auto",deviceIds:yt}),pt(),Vt(`${k?"已更新":"已新建"}${qe==="mesh_auto"?"端侧蓝牙 Mesh 自治组":"云端业务分组"}「${$e}」（${yt.length} 台成员）。`),await jt(),V()}catch(Bt){_t=ea(Bt),V()}}),e.querySelectorAll("[data-del-group]").forEach(r=>{r.addEventListener("click",()=>{const u=r.dataset.delGroup,k=ne.find(A=>A.id===u);!u||!k||(pt(),Gt={title:`删除设备分组「${k.name}」`,body:"删除分组不会移除成员设备，但会解除该群组的批量联动配置。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_group",groupId:u}},V())})}),e.querySelectorAll("[data-test-group]").forEach(r=>{r.addEventListener("click",()=>{const u=ne.find(A=>A.id===r.dataset.testGroup);if(!u)return;const k=q.filter(A=>u.deviceIds.includes(A.id)&&A.category!=="gateway");k.length&&An("group_test",u.id,k.map(A=>A.id),Ae)})}),e.querySelector("[data-run-mesh-check]")?.addEventListener("click",()=>mr()),e.querySelector("[data-clear-mesh-findings]")?.addEventListener("click",()=>{_e=[],V()}),e.querySelector("[data-sync-edge]")?.addEventListener("click",async()=>{if(!t.syncEdgeGateway||!Ae){$t("当前未选中可同步的楼层或后端同步接口未就绪。"),V();return}const r=Ae;if(!i.scope.canEditDeployment||!Ka(_,i.scope,r)||K.has(r))return;const u=se[r]??Ie;K.add(r),V();try{const k=await t.syncEdgeGateway(r);if(Mt)return;se[r]=k;const A=u.dirty||k.version!==u.version;A&&(delete U[r],la?.floorId===r&&(la=null)),Ae===r&&(Ie=k,h==="device_network"&&Vt(A?`已同步边缘基线 v${k.version}，请重新执行全层自检。`:`本层已是最新边缘基线 v${k.version}。`))}catch(k){!Mt&&Ae===r&&$t(k,{label:"前往设备标记绑定网关 →",nav:"device_marking"})}finally{K.delete(r),!Mt&&Ae===r&&V()}}),e.querySelectorAll("[data-topo-mode]").forEach(r=>{r.addEventListener("click",()=>{Me=r.dataset.topoMode??"mesh",V()})}),e.querySelectorAll("[data-inventory-view]").forEach(r=>{r.onclick=()=>{B=r.dataset.inventoryView==="topology"?"topology":"list",V(),e.querySelector(`[data-inventory-view="${B}"]`)?.focus()}});const Ls=e.querySelector("[data-group-search]");Pa(Ls,r=>{H=r.currentTarget.value,V(),e.querySelector("[data-group-search]")?.focus()}),e.querySelectorAll("[data-select-group]").forEach(r=>{r.onclick=()=>{ke=r.dataset.selectGroup??null,V(),e.querySelector(`[data-select-group="${CSS.escape(ke??"")}"]`)?.focus()}}),e.querySelectorAll("[data-view-binding]").forEach(r=>{r.onclick=()=>{Es="binding",ft=r.dataset.viewBinding??null,vt=!0,Wt="binding",ra(q.find(u=>u.id===ft)),V()}});async function yi(r,u){const k=[...Z.values()].flat().find(qe=>qe.id===r);if(!k||!i.scope.allowedFloorIds.includes(k.floorId))return;const A=$,$e=h;h=u,$a(k.floorId),await jt(),!(Ae!==k.floorId||!q.some(qe=>qe.id===r))&&(ft=r,vt=!0,Wt="binding",Ot={nav:$e,label:Dn[$e].title,scope:A,deviceId:r},ra(k),V(),e.querySelector('[data-drawer-tab="binding"]')?.focus({preventScroll:!0}))}e.querySelectorAll("[data-open-scoped-device]").forEach(r=>{r.onclick=()=>{yi(r.dataset.openScopedDevice,"device_list")}}),e.querySelectorAll("[data-topo-jump]").forEach(r=>{r.addEventListener("click",()=>{if($.level!=="floor"){yi(r.dataset.topoJump,"device_marking");return}ft=r.dataset.topoJump??null,vt=!0,Wt="binding",y=!1,Ot={nav:h,label:Dn[h].title},h="device_marking";const u=q.find(k=>k.id===ft);ra(u),V()})}),e.querySelector("[data-retry-connections]")?.addEventListener("click",async r=>{r.currentTarget.disabled=!0,await un(),V(),(e.querySelector("[data-retry-connections]")??e.querySelector("[data-conn-status-filter]"))?.focus()}),e.querySelector("[data-inspect-connection]")?.addEventListener("click",r=>{It=r.currentTarget.dataset.inspectConnection??null,Qe="attention",lt="",V(),It&&e.querySelector(`[data-select-topo-conn="${CSS.escape(It)}"],[data-expand-conn="${CSS.escape(It)}"]`)?.focus()}),e.querySelector("[data-toggle-conn-more]")?.addEventListener("click",r=>{r.stopPropagation(),aa=!aa,gt=null,V()}),e.querySelectorAll("[data-toggle-conn-row-menu]").forEach(r=>{r.addEventListener("click",u=>{u.stopPropagation();const k=r.dataset.toggleConnRowMenu??null;gt=gt===k?null:k,aa=!1,V()})}),e.querySelectorAll("[data-select-topo-conn]").forEach(r=>{r.addEventListener("click",()=>{It=r.dataset.selectTopoConn??null,V()})}),e.querySelectorAll("[data-conn-jump-dev]").forEach(r=>{r.addEventListener("click",async()=>{const u=r.dataset.connJumpDev??null,k=r.dataset.connJumpFloor??"",A=$;k&&$a(k),ft=u,vt=!0,Wt="binding",Ot={nav:"connections",label:"系统接入",scope:A},h="device_list",await jt(),ra(q.find($e=>$e.id===u)),V()})}),e.querySelector("[data-req-restart-edge]")?.addEventListener("click",()=>{aa=!1,pt(),Gt={title:"确认重启边缘服务",body:"重启将导致当前项目边缘网关通信短暂中断约 5 秒，正在进行的实时采集将自动重连。确认执行重启吗？",confirmLabel:"确认重启",danger:!0,action:{kind:"restart_edge",projectId:tt}},V()}),e.querySelectorAll("[data-conn-view]").forEach(r=>{r.addEventListener("click",()=>{at=r.dataset.connView??"list",V()})}),Pa(e.querySelector("[data-conn-search]"),r=>{lt=r.currentTarget.value,V();const u=e.querySelector("[data-conn-search]");u&&(u.focus(),u.setSelectionRange(lt.length,lt.length))}),e.querySelector("[data-conn-status-filter]")?.addEventListener("change",r=>{Qe=r.currentTarget.value??"all",V()}),e.querySelector("[data-conn-project]")?.addEventListener("change",r=>{const u=r.currentTarget.value,k=e.querySelector("[data-save-conn]"),A=new FormData(k);Ln={projectId:u,buildingId:"",floorId:"",name:String(A.get("cName")??""),protocol:String(A.get("cProto")??"bacnet_ip"),endpoint:String(A.get("cEndpoint")??"")},V(),e.querySelector("[data-conn-project]")?.focus()}),e.querySelector("[data-conn-bld-select]")?.addEventListener("change",r=>{const u=r.currentTarget.value,k=e.querySelector('[data-save-conn] select[name="cFloor"]');if(!k)return;if(!u){k.disabled=!0,k.innerHTML='<option value="">全项目不限楼层</option>';return}k.disabled=!1;const A=ya(u);k.innerHTML=`<option value="">整栋 / 不限楼层</option>${A.map($e=>`<option value="${n($e.id)}">${n($e.name)}</option>`).join("")}`}),e.querySelector("[data-save-conn]")?.addEventListener("submit",async r=>{if(r.preventDefault(),!t.upsertConnection)return;const u=r.currentTarget,k=u.dataset.saveConn||void 0,A=new FormData(u),$e=String(A.get("cName")??"").trim(),qe=String(A.get("cProto")??"bacnet_ip"),et=String(A.get("cEndpoint")??"").trim(),yt=String(A.get("cBuilding")??"").trim(),Ft=String(A.get("cFloor")??"").trim(),Bt=xe.find(Et=>Et.id===k)?.projectId??String(A.get("cProject")??Ln?.projectId??"");if(Ln={projectId:Bt,name:$e,buildingId:yt,floorId:Ft,protocol:qe,endpoint:et},!$e||!et||!_.projects.some(Et=>Et.id===Bt)||yt&&!_.buildings.some(Et=>Et.id===yt&&Et.projectId===Bt)||Ft&&!_.floors.some(Et=>Et.id===Ft&&Et.buildingId===yt)){_t="请选择有效的项目和服务范围。",V();return}try{const Et=await t.upsertConnection({id:k,projectId:Bt,buildingId:yt,floorId:Ft,name:$e,protocol:qe,endpoint:et});pt(),Kt="";const na=On([Et],$,i.scope).length>0;if(ht=`已保存通道「${$e}」。${Jo[Et.status]?.label??""}`,na)lt="",Qe="all",It=Et.id;else{const Fn=[_.projects.find(Xt=>Xt.id===Et.projectId)?.name,_.buildings.find(Xt=>Xt.id===Et.buildingId)?.name,_.floors.find(Xt=>Xt.id===Et.floorId)?.name].filter(Boolean).join(" / ");ht+=` · 归属 ${Fn}，超出当前查看范围。`}await un(),V(),na&&e.querySelector(`[data-expand-conn="${CSS.escape(Et.id)}"],[data-select-topo-conn="${CSS.escape(Et.id)}"]`)?.focus()}catch(Et){_t=ea(Et),V(),e.querySelector('[data-save-conn] input[name="cEndpoint"]')?.focus()}}),e.querySelectorAll("[data-del-conn]").forEach(r=>{r.addEventListener("click",()=>{const u=r.dataset.delConn,k=xe.find(A=>A.id===u);!u||!k||(pt(),gt=null,Gt={title:`删除接入通道「${k.name}」`,body:`删除后将停止对端点 ${k.endpoint} 的数据采集与控制下发，此操作不可撤销。确认删除吗？`,confirmLabel:"确认删除",danger:!0,action:{kind:"delete_connection",connectionId:u}},V())})}),e.querySelectorAll("[data-expand-conn]").forEach(r=>{r.addEventListener("click",()=>{const u=r.dataset.expandConn??null;It=It===u?null:u,V()})}),e.querySelectorAll("[data-ping-conn]").forEach(r=>{r.addEventListener("click",()=>{const u=xe.find(k=>k.id===r.dataset.pingConn);u&&An("connection_probe",u.id,[],u.floorId||void 0)})}),e.querySelectorAll("[data-copy-endpoint]").forEach(r=>{r.addEventListener("click",async()=>{const u=r.dataset.endpointVal??"",k=r.dataset.copyEndpoint??null;gt=null;try{await navigator.clipboard.writeText(u),Ea=k,ht=`已复制接入端点：${u}`,V(),window.setTimeout(()=>{Ea=null,V()},1600)}catch{}})}),e.querySelectorAll("[data-acc-filter]").forEach(r=>{r.addEventListener("click",()=>{ni=r.dataset.accFilter??"all",V()})}),e.querySelectorAll("[data-toggle-defer-floor]").forEach(r=>{r.addEventListener("click",async()=>{const u=r.dataset.toggleDeferFloor,k=r.dataset.deferNext==="1";if(!(!u||!t.toggleFloorDeferred||!i.scope.canEditDeployment||!Ka(_,i.scope,u)||Xe.has(u))){Xe.add(u);try{const A=await t.toggleFloorDeferred(u,k);if(Mt)return;if(A.includes(u)!==k)throw new Error("本期范围未确认，请重新读取。");if(k?D.add(u):D.delete(u),delete Ee[u],await La(),Mt)return;const $e=_.floors.find(qe=>qe.id===u)?.name??u;ht=k?`已将「${$e}」标为本期不纳入（预留），不再计入缺项与同步分母。`:`已将「${$e}」恢复纳入本期交付范围。`,V()}catch(A){$t(A),V()}finally{Xe.delete(u)}}})});async function Cs(r){const u={batch:r,meta:null};qt=u,V();try{if(!Ka(_,i.scope,r.floorId))throw new Error("完整交付证据需要整层查看权限。");if(!t.getDeliverySnapshotMeta)throw new Error("交付证据接口尚未接入");const k=await t.getDeliverySnapshotMeta(r.id);if(k&&(k.batchId!==r.id||k.floorId!==r.floorId))throw new Error("返回的证据与当前批次或楼层不匹配");u.meta=k??{batchId:r.id,floorId:r.floorId,floorName:_.floors.find(A=>A.id===r.floorId)?.name??r.floorId,snapshotSource:"legacy_missing",planVersion:0,edgeSyncVersion:0,configSignature:"",fttPassedAt:null,devices:[]}}catch(k){u.error="交付证据读取失败。"+ea(k)}!Mt&&qt===u&&V()}e.querySelectorAll("[data-open-snapshot]").forEach(r=>{r.onclick=()=>{const u=Ne.find(k=>k.id===r.dataset.openSnapshot&&i.scope.allowedFloorIds.includes(k.floorId));u&&(pt(),Cs(u))}}),e.querySelector("[data-retry-snapshot]")?.addEventListener("click",()=>{qt&&Cs(qt.batch)}),e.querySelector("[data-sign-off-delivery]")?.addEventListener("submit",async r=>{if(r.preventDefault(),!t.signOffDeliveryBatch||!i.scope.canReceiveDelivery)return;const u=r.currentTarget,k=u.dataset.signOffDelivery,A=new FormData(u),$e=String(A.get("signRecipient")??"").trim(),qe=String(A.get("signNote")??"").trim();if(!$e){_t="请填写接收方签收人姓名与部门后再确认签收。",V();return}if(Cn.has(k))return;const et=qt;Cn.add(k);try{const yt=qt?.meta;if(!yt||yt.batchId!==k||!yt.configSignature||!qt||!tn(wa(),qt.batch,yt).canSignOff)throw new Error("签收证据或授权已变化，请重新核对当前基线");const Ft=await t.signOffDeliveryBatch(k,$e,qe,yt.configSignature);if(Ft.id!==k||Ft.floorId!==yt.floorId||Ft.versionTag!==et?.batch.versionTag||Ft.status!=="delivered")throw new Error("尚未收到当前批次的签收确认。");if(await La(),Mt||qt!==et)return;_t="",Vt(`交付基线 ${Ft.versionTag} 已由「${$e}」正式签收交付（状态：已交付）。`),await Cs(Ft)}catch(yt){!Mt&&qt===et&&(_t=ea(yt),V())}finally{Cn.delete(k)}}),e.querySelector("[data-open-reject-form]")?.addEventListener("click",()=>{qn=!qn,_t="",V(),qn&&e.querySelector("[data-reject-reason-input]")?.focus()}),e.querySelector("[data-cancel-reject-form]")?.addEventListener("click",()=>{qn=!1,so="",_t="",V()}),e.querySelector("[data-reject-reason-input]")?.addEventListener("input",r=>{so=r.currentTarget.value}),e.querySelector("[data-confirm-reject-delivery]")?.addEventListener("submit",async r=>{if(r.preventDefault(),!t.rejectDeliveryBatch||!i.scope.canReceiveDelivery)return;const u=r.currentTarget,k=u.dataset.confirmRejectDelivery,A=String(new FormData(u).get("rejectReason")??"").trim();if(so=A,!A){_t="请填写具体退回整改原因后再确认退回。",V(),e.querySelector("[data-reject-reason-input]")?.focus();return}if(Cn.has(k))return;const $e=qt;Cn.add(k);try{if(!qt?.meta||!tn(wa(),qt.batch,qt.meta).canSignOff||qt.batch.id!==k||qt.batch.status!=="frozen")throw new Error("交付批次状态已变化，请重新打开快照后再退回");if(u.inert)return;u.inert=!0;const qe=qt.batch,et=qt.meta?.configSignature;if(!et)throw new Error("缺少冻结版本，请刷新交付记录。");const yt=await t.rejectDeliveryBatch(k,A,et);if(yt.id!==qe.id||yt.floorId!==qe.floorId||yt.projectId!==qe.projectId||yt.versionTag!==qe.versionTag||yt.status!=="draft")throw new Error("未收到当前批次的退回状态。");if(await La(),Mt||qt!==$e)return;pt(),Vt(`基线 ${yt.versionTag} 已退回整改（原因：${A}）。`),V()}catch(qe){!Mt&&qt===$e&&(_t=ea(qe),V())}finally{Cn.delete(k)}}),e.querySelector("[data-export-snapshot]")?.addEventListener("click",()=>{qt?.meta&&gr(qt.batch,qt.meta)}),e.querySelectorAll("[data-progress-view]").forEach(r=>r.onclick=()=>{Xn=r.dataset.progressView==="history"?"history":"checks",V(),e.querySelector(`[data-progress-view="${Xn}"]`)?.focus({preventScroll:!0})}),e.querySelectorAll("[data-matrix-nav]").forEach(r=>{r.addEventListener("click",async()=>{const u=r.dataset.matrixFloor,k=r.dataset.matrixNav??"device_marking",A=r.dataset.matrixOffline==="1",$e=$;pt(),h=k,u&&$a(u),Ot={nav:"acceptance",label:"配置进度",scope:$e,deviceId:r.dataset.matrixDevice,floorId:u},ft=r.dataset.matrixDevice||null,vt=!!ft,ft&&(Wt="binding"),k==="project_config"&&(d=u?"floor":"overview"),k==="device_list"&&A&&(ye="offline"),await jt(),V()})});const vn=e.querySelector("[data-confirm-freeze]");vn?.querySelector("[name=freezeNote]")?.addEventListener("input",r=>{hs=r.currentTarget.value});async function $i(r){const u=vn?.dataset.confirmFreeze;if(!vn||!u||!i.scope.canEditDeployment||!Ka(_,i.scope,u)||Co.has(u))return;const k=bs,A=()=>!Mt&&k===bs&&dn&&u===oo,$e=String(new FormData(vn).get("freezeNote")??"").trim();Co.add(u),vn.querySelectorAll("[type=submit],[data-submit-stage-snapshot]").forEach(qe=>{qe.disabled=!0});try{let qe;if(r){if(!t.saveDeliveryStageSnapshot)throw new Error("阶段留档服务不可用。");qe=await t.saveDeliveryStageSnapshot(u,$e||"阶段性施工留档")}else{const et=Ee[u];if(!et||!Wn(wa(),u).readyForFormalFreeze)throw new Error("当前楼层的版本或验收条件已变化，请重新核对。");qe=await t.freezeDeliveryBatch(u,$e||"全层自检通过，正式交付冻结",et)}if(Mt)return;A()&&(pt(),Vt(r?`已保存阶段留档 ${qe.versionTag}（已核验 ${qe.verifiedCount}/${qe.deviceCount} 台，状态：阶段留档）。`:`已生成正式交付冻结基线 ${qe.versionTag}（核验 ${qe.verifiedCount}/${qe.deviceCount}），可在下方记录中执行「去签收」。`)),h==="acceptance"&&!dn&&await La()}catch(qe){A()&&(_t=ea(qe))}finally{Co.delete(u),!Mt&&(!dn||oo===u)&&V()}}vn?.querySelector("[data-submit-stage-snapshot]")?.addEventListener("click",()=>{$i(!0)}),vn?.addEventListener("submit",r=>{r.preventDefault(),$i(!1)})}return oe?await _o(oe):await Pt(),document.addEventListener("keydown",xs),document.addEventListener("click",Do),Ze&&(Kt="该楼层不存在或当前账户无法访问。请从项目配置选择可访问的楼宇。",V()),()=>{Mt=!0,ue?.(),ue=void 0,ie?.(),x+=1,Fo+=1,ws+=1,document.removeEventListener("keydown",xs),document.removeEventListener("click",Do),Lt=Ds(),jn?.abort(),Lo?.(),To?.(),b.destroy()}}const tl="pacom.web.home.list-width",al=400,Bn=320,cd=12;function dd(){let e=al;try{const a=Yt.persistent.getItem(tl),o=Number(a);Number.isFinite(o)&&o>=Bn&&(e=o)}catch{}let t;return{disconnect(){t?.disconnect()},bind(a){t?.disconnect();const o=a.querySelector(".pacom-home-split"),s=o?.querySelector('[role="separator"]');if(!o||!s)return;let l,i=al,p=e;const b=v=>{p=Math.max(Bn,Math.min(i,Math.round(v))),o.style.setProperty("--home-list-width",p+"px"),s.setAttribute("aria-valuenow",String(p)),s.setAttribute("aria-valuetext",p+" 像素")},f=()=>{const v=o.clientWidth;i=Math.max(Bn,Math.floor(Math.min(v*.7,v-Bn-cd))),s.setAttribute("aria-valuemin",String(Bn)),s.setAttribute("aria-valuemax",String(i)),b(l?p:e)};function c(){e=p;try{Yt.persistent.setItem(tl,String(e))}catch{}}f(),t=new ResizeObserver(f),t.observe(o),s.addEventListener("pointerdown",v=>{v.button!==0||!v.isPrimary||(l={id:v.pointerId,initial:p,offset:v.clientX-o.getBoundingClientRect().left-p},s.setPointerCapture(v.pointerId),s.classList.add("is-dragging"))}),s.addEventListener("pointermove",v=>{v.pointerId===l?.id&&b(v.clientX-o.getBoundingClientRect().left-l.offset)}),s.addEventListener("pointerup",v=>{v.pointerId===l?.id&&(b(v.clientX-o.getBoundingClientRect().left-l.offset),p!==l.initial&&c(),l=void 0,s.classList.remove("is-dragging"))}),s.addEventListener("lostpointercapture",()=>{l=void 0,s.classList.remove("is-dragging"),b(e)}),s.addEventListener("keydown",v=>{if(v.altKey||v.ctrlKey||v.metaKey)return;const w=v.shiftKey?32:16,g={ArrowLeft:p-w,ArrowRight:p+w,Home:Bn,End:i};if(!Object.hasOwn(g,v.key))return;v.preventDefault();const I=p;b(g[v.key]),p!==I&&c()})}}}function pd(e){const t=e.match(/\b((?:FCU|VAV|AHU|PAU|GW|AP|SW|DM)-\d+)\b/i);if(t?.[1])return t[1].toUpperCase();const a=e.replace(/^[A-Z]?\d+F\s*|[A-Z]?RF\s*|[A-Z]?B\d+\s*/i,"").trim()||e.trim();return a.length>8?`${a.slice(0,7)}…`:a}function as(e,t){const a=e.telemetry[t];return!a||a.stale||e.connectivity!=="online"||a.value===null||typeof a.value=="number"&&!Number.isFinite(a.value)?null:a.value}function xa(e,t){if(t==="device.restore_auto")return e.category==="lighting"||e.category==="hvac";const[a,o]=t.split(".");return e.category===a&&!!(o&&e.telemetry[o]?.writable)}function nl(e){const t=pd(e.name);if(e.connectivity==="offline")return`${t} 离线`;const a=e.category==="lighting"?"dimming":e.category==="hvac"?"setpoint":"temp",o=as(e,a);return o!==null?`${t} ${o}${e.telemetry[a]?.unit??(a==="dimming"?"%":"°C")}`:t}const ol={gateway:"网关",lighting:"照明",hvac:"暖通空调",sensor:"环境传感",meter:"计量表"},ud={queued:{text:"已排队",badge:"pacom-badge--neutral"},dispatched:{text:"已下发网关",badge:"pacom-badge--accent"},verified_success:{text:"回读已确认",badge:"pacom-badge--online"},timeout:{text:"回读超时",badge:"pacom-badge--critical"},rejected:{text:"设备拒绝",badge:"pacom-badge--warning"},failed:{text:"执行失败",badge:"pacom-badge--critical"}},md=Ce("chevron-down",12);function Le(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function sl(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面"))return 999;const a=t.match(/(-?\d+)/);if(!a)return 0;const o=Number(a[1]);return t.startsWith("B")?-Math.abs(o):o}async function fd(e,t,a){const o=Na(await t.getSpatialTree(),a.scope),s=a.scope.canControlDevices,l=a.scope.canManageAlarms,i=a.scope.allowedZoneIds?.length?a.scope.allowedZoneIds:null,p=y=>a.scope.allowedFloorIds.includes(y),b=o.floors.filter(y=>p(y.id)),f=i||o.projects.length<=1&&o.buildings.length<=1&&b.length<=1?"floors-only":o.projects.length>1?"multi-project":o.buildings.length>1?"single-project-multi-building":"single-building",c=f!=="floors-only",v=f==="floors-only"&&b.length<=1;let w=on(),g="devices";const I=dd(),S=Kn();let h=!1,d="",$="all",G="all";const Q=new URLSearchParams(window.location.hash.split("?")[1]??""),de=b.find(y=>y.id===Q.get("floor")),pe=o.buildings.find(y=>y.id===(de?.buildingId??Q.get("building"))),ue=o.projects.find(y=>y.id===Q.get("project"));ue&&(w={level:"project",projectId:ue.id}),pe&&(w={level:"building",projectId:pe.projectId,buildingId:pe.id}),de&&pe&&(w={level:"floor",projectId:pe.projectId,buildingId:pe.id,floorId:de.id});const ie=Q.get("device"),T=Q.get("zone");let ge=ie,le=!!ie,me,oe=ie||de&&!T?"canvas":"list",ze="control",He="",W=!1,_="today",ce="devices";const C=t.mode==="demo",q=new Set,Z=new Set;let X=[],be=[],Pe=[],Je=[],J=null,fe=null,Ie=null,se=null,Y=[],K=0,re="",Xe=!1,ne="",Re="",xe=!1,Ge=0;const Ne=new Map,Te=new Map;let Ee=[],z=[];function U(y){const M=x(y,X,Ee,z);be=M.alarms,Pe=M.orders}const D={devices:new Set,alarms:new Set,orders:new Set};function P(y,M){const O=D[y].size;if(!O)return String(M);const N=it(w).length;return O>=N?"暂无数据":`${M}（已读 ${N-O}/${N} 层）`}function x(y,M,O,N){return Ys(y,a.scope,M,O,N)}let ee=1,je=0,Ve=0,R=!1,we=null,m=!1;function F(y,M){const O=ga(y);return O.status==="forbidden"?`当前账号无权查看${M}（403）`:`${M}加载失败：${O.detail}`}function ae(y,M){if(M<=1)return{left:50,top:48};if(M===2)return y===0?{left:56,top:44}:{left:34,top:60};const O=Math.min(3,Math.ceil(Math.sqrt(M))),N=Math.ceil(M/O),L=y%O,B=Math.floor(y/O),H=O===1?50:20+60/(O-1)*L,ke=N===1?48:24+52/(N-1)*B;return{left:Math.round(H),top:Math.round(ke)}}function ve(){return o.zones.filter(y=>!(w.level==="floor"&&y.floorId!==w.floorId||i&&!i.includes(y.id)))}function st(y){return[...o.floors.filter(O=>O.buildingId!==y?!1:f==="floors-only"?a.scope.allowedFloorIds.includes(O.id):!0)].sort((O,N)=>sl(N.name)-sl(O.name))}function mt(y){const M=st(y),O=M.filter(B=>B.kind==="above").sort((B,H)=>B.level-H.level),N=O.find(B=>!!B.plan),L=O.find(B=>B.level===1)??O[0];return N??L??M.find(B=>!!B.plan)??M[0]??null}function it(y){if(y.level==="floor")return b.filter(M=>M.id===y.floorId);if(y.level==="building")return st(y.buildingId).filter(M=>p(M.id));if(y.level==="project"){const M=new Set(o.buildings.filter(O=>O.projectId===y.projectId).map(O=>O.id));return b.filter(O=>M.has(O.buildingId))}return b}function Ye(y){if(y.level==="all-projects")return"全部项目";const M=o.projects.find(L=>L.id===y.projectId);if(y.level==="project")return M?.name??"当前项目";const O=o.buildings.find(L=>L.id===y.buildingId);if(y.level==="building")return[M?.name,O?.name].filter(Boolean).join(" ")||"当前楼宇";const N=o.floors.find(L=>L.id===y.floorId);return[M?.name,O?.name,N?.name].filter(Boolean).join(" ")||"当前楼层"}function Ze(y){const M=new Set(st(y).map(O=>O.id));return be.some(O=>M.has(O.floorId)&&O.status==="active")}function tt(y){return be.some(M=>M.floorId===y&&M.status==="active")}function We(y){const M=o.projects[0];if(!M)return{level:"all-projects"};let O=y;if(O.level==="floor"){const N=O.floorId,L=o.floors.find(H=>H.id===N&&p(H.id)),B=L?o.buildings.find(H=>H.id===L.buildingId):null;L&&B?O={level:"floor",projectId:B.projectId,buildingId:B.id,floorId:L.id}:O={level:"all-projects"}}else if(O.level==="building"){const N=O.buildingId,L=o.buildings.find(B=>B.id===N);L?O={level:"building",projectId:L.projectId,buildingId:L.id}:O={level:"all-projects"}}else if(O.level==="project"){const N=O.projectId;o.projects.find(B=>B.id===N)||(O={level:"all-projects"})}if(y.level!=="all-projects"&&O.level==="all-projects"&&o.projects.length===1){const N=f==="floors-only"?b[0]:void 0;return N?{level:"floor",projectId:M.id,buildingId:N.buildingId,floorId:N.id}:{level:"project",projectId:M.id}}return O}async function Ae(y,M=!1){const O=++K;if(o.projects.length===0){w={level:"all-projects"},an(w),X=[],be=[],Pe=[],Je=[],fe=null,Ie=null,se=null,Y=[],vt();return}const N=We(y);if(d="",$="all",me=void 0,re="",xe=!1,R=!1,J=null,Ne.clear(),Ee=[],z=[],ne="",Re="",Object.values(D).forEach(L=>L.clear()),X=[],be=[],Pe=[],ge=M?ie:null,le=!1,Xe=!0,w=N,an(N),fe=null,Ie=null,se=null,Y=[],Je=[],He="",G=M&&T?T:"all",W=!1,h=!1,Z.clear(),ee=1,je=0,Ve=0,we&&(we(),we=null),vt(),w.level==="floor"){const L=w.floorId,[B,H,ke,De]=await Promise.allSettled([t.getFloorDevices(L),t.listAlarms(L),t.listWorkOrders(L),t.listFloorDocs?t.listFloorDocs(L):Promise.resolve([])]);if(m||O!==K||w.level!=="floor"||w.floorId!==L)return;B.status==="fulfilled"?(X=Ia(B.value,L,a.scope),re=L):(X=[],ge=null,le=!1,D.devices.add(L),fe=F(B.reason,"该楼层设备")),H.status==="fulfilled"?Ee=H.value:(be=[],D.alarms.add(L),Ie=F(H.reason,"该楼层告警")),ke.status==="fulfilled"?z=ke.value:(Pe=[],D.orders.add(L),se=F(ke.reason,"该楼层工单")),U(L),i&&B.status==="rejected"&&(D.alarms.add(L),D.orders.add(L)),Je=De.status==="fulfilled"?De.value:[],Re=De.status==="rejected"?F(De.reason,"楼层文档"):"",fe||(X.some(_e=>_e.id===ge)?M&&ie&&(le=!0,oe="canvas"):(ge=X[1]?.id??X[0]?.id??null,le=!1));const ye=()=>!m&&O===K,he={device:0,alarm:0,receipt:0,order:0},Me=async _e=>{if(!ye())return;const at=_e.type==="control.receipt.updated"?"receipt":_e.type==="alarm.changed"?"alarm":_e.type==="telemetry.updated"||_e.type==="device.connectivity"?"device":null;if(!at)return;const lt=_e.type==="control.receipt.updated"?Ne.get(_e.batchId):void 0;if(at==="receipt"&&(!lt||lt.complete))return;const Qe=lt?++lt.revision:++he[at],It=()=>ye()&&(lt?lt.revision:he[at])===Qe;try{if(_e.type==="control.receipt.updated"){const gt=await t.getControlBatch(_e.batchId);It()&&lt&&gt.batchId===_e.batchId&&Qt(gt,lt)}else if(at==="device"){const gt=await t.getFloorDevices(L);if(!It())return;X=Ia(gt,L,a.scope),re=L,D.devices.delete(L),fe=null,i&&(Ie||D.alarms.delete(L),se||D.orders.delete(L)),U(L)}else{const gt=await t.listAlarms(L);if(!It())return;Ee=gt,U(L),Ie=null,(!i||!fe)&&D.alarms.delete(L)}}catch(gt){if(!It())return;at==="device"?(X=[],re="",le=!1,i&&(be=[],Pe=[],D.alarms.add(L),D.orders.add(L)),D.devices.add(L),fe=F(gt,"该楼层设备")):at==="alarm"?(Ee=[],U(L),D.alarms.add(L),Ie=F(gt,"该楼层告警")):ne=F(gt,"控制回执")}It()&&kt()};we=t.subscribeFloorEvents(L,Me,async()=>{if(!ye())return;R=!1;const[_e,at,lt]=[++he.device,++he.alarm,++he.order],Qe=[...Ne.keys()].map(aa=>pa(aa,O)),[It,gt,Ea]=await Promise.allSettled([t.getFloorDevices(L),t.listAlarms(L),t.listWorkOrders(L)]);ye()&&(_e===he.device&&(X=It.status==="fulfilled"?Ia(It.value,L,a.scope):[],re=It.status==="fulfilled"?L:"",fe=It.status==="rejected"?F(It.reason,"该楼层设备"):null,fe?D.devices.add(L):D.devices.delete(L)),at===he.alarm&&(Ee=gt.status==="fulfilled"?gt.value:[],Ie=gt.status==="rejected"?F(gt.reason,"该楼层告警"):null),lt===he.order&&(z=Ea.status==="fulfilled"?Ea.value:[],se=Ea.status==="rejected"?F(Ea.reason,"该楼层工单"):null),Ie||i&&fe?D.alarms.add(L):D.alarms.delete(L),se||i&&fe?D.orders.add(L):D.orders.delete(L),U(L),kt(),await Promise.all(Qe))},()=>{ye()&&(R=!0,kt())})}else{le=!1;const L=it(w);if(L.length===0)X=[],be=[],Pe=[];else{const B=[],H=[],ke=[],De=[];for(let ye=0;ye<L.length;ye+=4){const he=await Promise.all(L.slice(ye,ye+4).map(async Me=>{const[_e,at,lt]=await Promise.allSettled([t.getFloorDevices(Me.id),t.listAlarms(Me.id),t.listWorkOrders(Me.id)]);return{fl:Me,dRes:_e,aRes:at,wRes:lt}}));if(O!==K)return;for(const{fl:Me,dRes:_e,aRes:at,wRes:lt}of he){const It=[o.buildings.find(Ea=>Ea.id===Me.buildingId)?.name??"",Me.name].filter(Boolean).join(" ")||Me.id,gt=x(Me.id,_e.status==="fulfilled"?_e.value:[],at.status==="fulfilled"?at.value:[],lt.status==="fulfilled"?lt.value:[]);i&&_e.status==="rejected"&&(D.alarms.add(Me.id),D.orders.add(Me.id)),_e.status==="fulfilled"?B.push(...Ia(_e.value,Me.id,a.scope)):(D.devices.add(Me.id),De.push(`${It} 设备：${F(_e.reason,"设备")}`)),at.status==="fulfilled"?H.push(...gt.alarms):(D.alarms.add(Me.id),De.push(`${It} 告警：${F(at.reason,"告警")}`)),lt.status==="fulfilled"?ke.push(...gt.orders):(D.orders.add(Me.id),De.push(`${It} 工单：${F(lt.reason,"工单")}`))}}if(O!==K)return;X=B,be=H,Pe=ke,Y=De}}Xe=!1,vt()}function ta(y){return y?o.zones.find(M=>M.id===y)?.name??y:"未分配逻辑区"}function Jt(){const y=d.trim().toLowerCase();return X.filter(M=>G!=="all"&&M.logicalZoneId!==G||$!=="all"&&M.category!==$?!1:y?M.name.toLowerCase().includes(y)||M.id.toLowerCase().includes(y)||ta(M.logicalZoneId).toLowerCase().includes(y):!0)}async function pa(y,M){const O=Ne.get(y);if(!O||O.complete)return;const N=++O.revision,L=()=>!m&&M===K&&O.revision===N;try{const B=await t.getControlBatch(y);if(!L())return;if(B.batchId!==y)throw new Error("回执批次不匹配。");Qt(B,O)}catch(B){L()&&(ne=F(B,"控制回执"))}L()&&kt()}function Qt(y,M){if(w.level!=="floor"||y.floorId!==w.floorId)throw new Error("回执范围不一致，请重新核对。");const O=new Set(y.receipts.map(N=>N.deviceId));if(O.size!==y.receipts.length||y.receipts.some(N=>!M.ids.has(N.deviceId)||N.command!==M.command||N.targetValue!==M.value))throw new Error("控制回执与下发对象不一致。");M.complete=O.size===M.ids.size&&y.receipts.every(N=>["verified_success","rejected","timeout","failed"].includes(N.status)),(!J||(Ne.get(J.batchId)?.sequence??0)<=M.sequence)&&(J=y,M.sequence===Ge&&(ne=M.complete?"":"已提交，等待逐设备回执。"));for(const N of y.receipts)N.status!=="verified_success"||!X.some(L=>L.id===N.deviceId)||(Te.get(N.deviceId)??0)>M.sequence||(Te.set(N.deviceId,M.sequence),N.command==="device.restore_auto"?q.delete(N.deviceId):q.add(N.deviceId))}async function Ut(y,M,O){if(m||xe||w.level!=="floor"||re!==w.floorId||!s||!y.length)return;const N=[...new Set(y)];if(N.map(ke=>X.find(De=>De.floorId===re&&De.id===ke)).some(ke=>!ke||!xa(ke,M))){ne="所选设备未全部开放此控制项。",kt();return}const B=K,H={sequence:++Ge,ids:new Set(N),command:M,value:O,revision:0,complete:!1};xe=!0,ne="正在提交设备控制…",kt();try{const ke=await t.dispatchControlBatch({floorId:re,idempotencyKey:crypto.randomUUID(),targets:N.map(De=>({deviceId:De,command:M,targetValue:O}))});if(m||B!==K)return;if(!ke.batchId)throw new Error("缺少控制批次号。");Qt(ke,H),Ne.set(ke.batchId,H),H.complete||pa(ke.batchId,B)}catch(ke){if(m||B!==K)return;ne=ke instanceof Error?`控制未确认：${ke.message}`:"控制未确认，请核对设备状态。"}finally{!m&&B===K&&(xe=!1,kt())}}function kt(){if(os(e,kt))return;const y=document.activeElement,M=y?.dataset?.role,O=y&&"selectionStart"in y?y.selectionStart:null,N=y&&"selectionEnd"in y?y.selectionEnd:null,L=e.querySelector(".pacom-list")?.scrollTop??0;vt();const B=e.querySelector(".pacom-list");if(B&&(B.scrollTop=L),M==="search"||M==="space-search"){const H=e.querySelector(`[data-role="${M}"]`);H&&(H.focus(),O!==null&&N!==null&&H.setSelectionRange(O,N))}}function Tt(){const y=e.querySelector('[data-role="canvas-viewport"]');y&&(y.style.transform=`translate(${je}px, ${Ve}px) scale(${ee})`);const M=e.querySelector('[data-role="zoom-label"]');M&&(M.textContent=`${Math.round(ee*100)}%`)}function ua(y){if(y==="all")return{level:"all-projects"};const M=y.split(":");return M[0]==="project"&&M[1]?{level:"project",projectId:M[1]}:M[0]==="building"&&M[1]&&M[2]?{level:"building",projectId:M[1],buildingId:M[2]}:M[0]==="floor"&&M[1]&&M[2]&&M[3]?{level:"floor",projectId:M[1],buildingId:M[2],floorId:M[3]}:{level:"all-projects"}}function Ct(y,M){return`<div class="pacom-directory-empty"><span>${M?"没有匹配的":"暂无"}${y}</span>${M?'<button type="button" class="pacom-btn" data-clear-directory>清除搜索</button>':""}</div>`}function ca(){const y=w;if(y.level==="all-projects"){const N=d.trim().toLowerCase(),L=o.projects.filter(B=>!N||B.name.toLowerCase().includes(N));return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">项目<span class="pacom-heading-count">（${L.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:6px; padding:8px;">
          ${L.map(B=>{const H=o.buildings.filter(ke=>ke.projectId===B.id).length;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left;" data-nav-scope="project:${Le(B.id)}">
                  <div>
                    <div class="pacom-row-title">${Le(B.name)}</div>
                    <div class="pacom-row-sub">${Le(B.city??"")} ｜ ${H} 栋楼宇</div>
                  </div>
                  <span class="pacom-badge pacom-badge--accent">进入 →</span>
                </button>`}).join("")}
          ${L.length?"":Ct("项目",!!N)}
        </div>
      `}if(y.level==="project"){const N=d.trim().toLowerCase(),L=o.buildings.filter(B=>B.projectId===y.projectId&&(!N||B.name.toLowerCase().includes(N)));return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">楼宇<span class="pacom-heading-count">（${L.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:4px; padding:8px;">
          ${L.map(B=>{const H=new Set(st(B.id).map(Me=>Me.id)),ke=X.filter(Me=>H.has(Me.floorId)),De=ke.filter(Me=>Me.connectivity==="online").length,ye=Ze(B.id),he=ke.length?Math.round(De/ke.length*100):null;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left;" data-nav-scope="building:${Le(B.projectId)}:${Le(B.id)}">
                  <div style="display:flex; align-items:center; gap:8px; min-width:0;">
                    <span class="pacom-dot ${ye?"pacom-dot--warning":De>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <div>
                      <div class="pacom-row-title">${Le(B.name)}</div>
                      <div class="pacom-row-sub">地上 ${B.aboveFloors} 层 ｜ ${B.areaSqm??"-"} m²</div>
                    </div>
                  </div>
                  <span class="pacom-badge ${he!==null?"pacom-badge--accent":"pacom-badge--neutral"}">${he!==null?`在线 ${he}%`:"暂无设备"}</span>
                </button>`}).join("")}
          ${L.length?"":Ct("楼宇",!!N)}
        </div>
      `}if(y.level==="building"){const N=d.trim().toLowerCase(),L=st(y.buildingId).filter(H=>!N||H.name.toLowerCase().includes(N)),B=o.buildings.find(H=>H.id===y.buildingId);return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">${Le(B?.name??"楼宇")} 楼层导览<span class="pacom-heading-count">（${L.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:4px; padding:8px;">
          ${L.map(H=>{const ke=p(H.id),De=be.filter(ye=>ye.floorId===H.id&&ye.status==="active").length;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left; ${ke?"":"opacity:0.6;"}" data-nav-scope="floor:${Le(y.projectId)}:${Le(y.buildingId)}:${Le(H.id)}">
                  <div style="display:flex; align-items:center; gap:8px;">
                    <span class="pacom-dot ${De>0?"pacom-dot--warning":H.plan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <div>
                      <div class="pacom-row-title">${Le(B?.name??"")} ${Le(H.name)}</div>
                      <div class="pacom-row-sub">${H.plan?"2D 平面控图就绪":"暂未上传平面图"}${De>0?` ｜ ${De} 告警`:""}</div>
                    </div>
                  </div>
                  <span class="pacom-badge ${ke&&H.plan?"pacom-badge--online":"pacom-badge--neutral"}">${ke?H.plan?"进入 →":"待部署":"未授权"}</span>
                </button>`}).join("")}
          ${L.length?"":Ct("楼层",!!N)}
        </div>
      `}if(g==="devices"){const N=Jt(),L=ve(),B=X.filter(H=>Z.has(H.id)&&xa(H,"lighting.power")).map(H=>H.id);return`
        <div class="pacom-pane-toolbar" style="padding:10px 12px; gap:8px;">
          ${i?`<div class="pacom-info-banner">我的区域视图：仅显示获授权的 ${i.length} 个功能区及设备。</div>`:""}
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
            <select class="pacom-select" style="height:28px; font-size:12px;" name="deviceCategory" data-role="category" aria-label="按设备类型筛选">
              <option value="all" ${$==="all"?"selected":""}>全部类型</option>
              <option value="lighting" ${$==="lighting"?"selected":""}>照明</option>
              <option value="hvac" ${$==="hvac"?"selected":""}>暖通空调</option>
              <option value="sensor" ${$==="sensor"?"selected":""}>环境传感</option>
              <option value="gateway" ${$==="gateway"?"selected":""}>网关</option>
            </select>
            <span style="font-size:12px; color:var(--pacom-text-secondary);">可见 ${N.length} 台${s&&B.length?` ｜ 已选 ${B.length}`:""}</span>
          </div>
          ${L.length>0&&!fe?`<div class="pacom-zone-pills" role="group" aria-label="按功能区筛选">
                  <button type="button" class="pacom-zone-pill ${G==="all"?"is-active":""}" data-filter-zone="all">全部区域</button>
                  ${L.map(H=>`<button type="button" class="pacom-zone-pill ${G===H.id?"is-active":""}" data-filter-zone="${Le(H.id)}">${Le(H.name.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</button>`).join("")}
                </div>`:""}
        </div>
        <div class="pacom-list" style="padding:6px;">
          ${fe?`<div class="pacom-alert-banner">${Le(fe)}</div>`:N.length===0?Ct("设备",!!d.trim()):N.map(H=>{const ke=H.id===ge&&le,De=Z.has(H.id),ye=ba(H.connectivity,!!H.hardwareBinding),he=H.connectivity!=="online"?ye.label:H.category==="lighting"?`${H.telemetry.dimming?.value??"--"}%`:H.category==="hvac"?`${H.telemetry.setpoint?.value??"--"}°C`:H.category==="sensor"?`${H.telemetry.temp?.value??"--"}°C`:"在线";return`
                        <div class="pacom-row pacom-device-row ${ke?"is-selected":""}">
                          ${s&&xa(H,"lighting.power")?`<input type="checkbox" name="devCheck-${Le(H.id)}" data-check-device="${Le(H.id)}" ${De?"checked":""} aria-label="勾选 ${Le(H.name)}" />`:""}
                          <button type="button" class="pacom-device-open" data-select-device="${Le(H.id)}">
                            <span class="pacom-device-copy">
                              <span class="pacom-row-title">${Le(H.name)}</span>
                              <span class="pacom-row-sub">${Le(ta(H.logicalZoneId).replace(/^(?:\d+F|B\d+|RF)\s*/i,""))} ｜ ${Le(ol[H.category])}</span>
                            </span>
                            <span class="pacom-badge ${ye.cls}">
                              <span class="pacom-dot ${ye.dot}"></span>${Le(he)}
                            </span>
                          </button>
                        </div>`}).join("")}
        </div>
        ${s&&B.length>0?`
            <div class="pacom-batch-bar" style="padding:8px 12px;">
              <span style="font-size:12px;">已选 <strong>${B.length} 台</strong></span>
              <div style="display:flex; gap:6px;">
                <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-batch-cmd="lighting.power" data-batch-val="true">批量开启</button>
                <button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-batch-cmd="lighting.power" data-batch-val="false">批量关闭</button>
              </div>
            </div>`:""}
      `}const M=d.trim().toLowerCase();if(g==="zones"){const N=ve().filter(B=>B.name.toLowerCase().includes(M)),L={"zone-e7f-lab-east":{temp:"23.2°C",occ:"有人 74%"},"zone-e7f-office-west":{temp:"24.1°C",occ:"有人 52%"},"zone-e7f-meeting-702":{temp:"22.8°C",occ:"会议中"},"zone-e7f-corridor":{temp:"23.9°C",occ:"通行区"}};return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">功能区快控<span class="pacom-heading-count">（${N.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:8px; padding:10px;">
          ${N.map(B=>{const H=X.filter(Me=>Me.logicalZoneId===B.id),ke=H.filter(Me=>Me.connectivity==="online").length,De=H.filter(Me=>Me.category==="lighting"||Me.category==="hvac").length,ye=G===B.id,he=L[B.id]??{temp:"23.4°C",occ:"正常"};return`
                <div class="pacom-control-box" style="background:var(--pacom-surface-card); cursor:pointer; ${ye?"box-shadow:0 0 0 1.5px var(--pacom-accent-solid);":""}" data-filter-zone="${Le(ye?"all":B.id)}">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                    <strong role="heading" aria-level="3" style="font-size:13px;">${Le(B.name.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</strong>
                    <span class="pacom-badge pacom-badge--online">在线 ${ke}/${H.length}</span>
                  </div>
                  <div class="pacom-row-sub">实时 ${he.temp} ｜ ${he.occ}</div>
                  ${De>0?`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-zone-power="${Le(B.id)}" data-zone-val="true" ${s?"":"disabled"}>区域全开</button>
                        <button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-zone-power="${Le(B.id)}" data-zone-val="false" ${s?"":"disabled"}>区域全关</button>
                      </div>`:'<div class="pacom-row-sub">弱电 / 网关基础区</div>'}
                </div>`}).join("")}
          ${N.length?"":Ct("功能区",!!M)}
        </div>
      `}const O=be.filter(N=>(N.title+" "+N.message).toLowerCase().includes(M));return`
      <div class="pacom-hud-sheet-head">
        <strong role="heading" aria-level="2" style="font-size:13px;">本层告警<span class="pacom-heading-count">（${O.length}）</span></strong>
        <div style="display:flex; align-items:center; gap:4px;">
          <button type="button" class="pacom-btn pacom-btn--ghost" style="height:24px; padding:0 8px; font-size:12px;" data-go-alarms="1">告警工单 →</button>
        </div>
      </div>
      <div class="pacom-list" style="gap:8px; padding:10px;">
        ${Ie?`<div class="pacom-alert-banner">${Le(Ie)}</div>`:O.length===0?Ct("告警",!!M):O.map(N=>`
                  <div class="pacom-control-box" style="background:var(--pacom-surface-card);">
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
                      <strong role="heading" aria-level="3" style="font-size:13px;">${Le(N.title)}</strong>
                      <span class="pacom-badge ${N.status==="active"?"pacom-badge--warning":"pacom-badge--online"}">${N.status==="active"?"待处理":"已确认"}</span>
                    </div>
                    <div class="pacom-row-sub">${Le(N.message)}</div>
                    <div style="display:flex; gap:6px; flex-wrap:wrap;">
                      <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-locate-device="${Le(N.deviceId)}">定位设备</button>
                      ${N.status==="active"?`<button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-ack-alarm="${Le(N.id)}" ${l?"":'disabled title="当前角色无告警处理权限"'}>快速确认</button>`:""}
                    </div>
                  </div>`).join("")}
      </div>
    `}function Ma(y){const M=w,O=ve().length,N=M.level==="floor"?{devices:"搜索设备或区域…",zones:"搜索功能区…",alarms:"搜索告警…"}[g]:M.level==="building"?"搜索楼层…":M.level==="project"?"搜索楼宇…":"搜索项目…",L=M.level==="floor"?`<div class="pacom-home-list-tabs pacom-tabs" role="group" aria-label="楼层列表内容">
          ${[["devices","设备",P("devices",X.length)],["zones","区域",O],["alarms","告警",P("alarms",y)]].map(([B,H,ke])=>`<button type="button" class="pacom-tab" aria-pressed="${g===B}" data-hud-tab="${B}">${H} ${ke}</button>`).join("")}
        </div>`:(M.level==="project"||M.level==="building")&&y>0?`<button type="button" class="pacom-hud-pill pacom-hud-pill--alert" data-go-alarms>告警 ${P("alarms",y)}</button>`:"";return`
      <aside class="pacom-home-directory" id="home-directory" aria-label="空间列表">
        <div class="pacom-home-search">
          <label class="pacom-home-search-field">
            ${Ce("search",16)}
            <input class="pacom-input" name="spatialSearch" data-role="search" placeholder="${N}" value="${Le(d)}" aria-label="${N}" />
          </label>
          ${L}
        </div>
        <div class="pacom-home-directory-body" data-role="hud-sheet">${ca()}</div>
      </aside>
    `}function sa(y){if(v||w.level!=="building"&&w.level!=="floor")return"";const M=w.buildingId,O=w.projectId,N=st(M);return!c&&N.length<=1?"":`
      <nav class="pacom-elevation-scrubber" aria-label="建筑标高楼层切换" data-role="elevation-scrubber">
        ${c?`<button type="button" class="pacom-elev-item ${w.level==="building"?"is-active":""}" data-nav-scope="building:${Le(O)}:${Le(M)}" title="查看整栋视图">
                <span>栋</span>
                <span class="pacom-elev-tick"></span>
              </button>`:""}
        ${N.map(L=>{const B=p(L.id),H=w.level==="floor"&&w.floorId===L.id,ke=be.filter(ye=>ye.floorId===L.id&&ye.status==="active").length,De=ke>0;return`
              <button type="button" class="pacom-elev-item ${H?"is-active":""} ${B?"":"is-locked"}"
                data-nav-scope="floor:${Le(O)}:${Le(M)}:${Le(L.id)}"
                title="${Le(L.name)}${B?De?` ｜ ${ke} 条告警`:"":"（无权限）"}">
                ${De?'<span class="pacom-elev-dot" aria-hidden="true"></span>':""}
                <span>${Le(L.name)}</span>
                <span class="pacom-elev-tick"></span>
              </button>`}).join("")}
      </nav>
    `}function da(y,M){const O=w;if(O.level==="floor")return fe?"":`
        <div class="pacom-canvas-dock" role="toolbar" aria-label="平面图图层与缩放控制">
          <div class="pacom-dock-modes" role="group" aria-label="楼层图层">
            <button type="button" class="pacom-dock-btn" aria-pressed="${ce==="devices"}" data-canvas-layer="devices">设备点位</button>
            <button type="button" class="pacom-dock-btn" aria-pressed="${ce==="temp"}" data-canvas-layer="temp">温度热力</button>
            <button type="button" class="pacom-dock-btn" aria-pressed="${ce==="occupancy"}" data-canvas-layer="occupancy">占用状态</button>
          </div>
          <span class="pacom-dock-sep" aria-hidden="true"></span>
          <button type="button" class="pacom-dock-icon" data-zoom="out" title="缩小" aria-label="缩小">${Ce("minus",14)}</button>
          <button type="button" class="pacom-dock-btn" style="padding:0 8px; font-variant-numeric:tabular-nums;" data-zoom="reset" data-role="zoom-label" title="点击复位 100%">${Math.round(ee*100)}%</button>
          <button type="button" class="pacom-dock-icon" data-zoom="in" title="放大" aria-label="放大">${Ce("plus",14)}</button>
        </div>
      `;const N=X.length>0?Math.round(y/X.length*100):null,L=C?O.level==="building"?"418 kWh":"1,248 kWh":"暂无数据",B=C?"96.2%":"暂无数据",H=C?String(Math.round(96.2*.45+93.6*.35+(N??100)*.2)):N!==null?`${N}%`:"暂无数据",ke=C?"健康":"在线率",De=O.level==="building"?mt(O.buildingId):null;return`
      <div class="pacom-canvas-dock" role="region" aria-label="空间运行态势">
        <button type="button" class="pacom-dock-metric" data-go-analysis="health">
          <span class="pacom-dot ${N!==null&&N>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
          <span>${ke} <strong>${H}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-analysis="environment">
          <span>舒适度 <strong>${B}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-analysis="energy">
          <span>今日能耗 <strong>${L}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-alarms="1">
          <span class="pacom-dot ${M>0||D.alarms.size?"pacom-dot--warning":"pacom-dot--online"}"></span>
          <span>告警 <strong>${P("alarms",M)}</strong></span>
        </button>
        ${O.level==="building"&&De?`<span class="pacom-dock-sep" aria-hidden="true"></span>
               <button type="button" class="pacom-dock-btn" aria-pressed="true" data-nav-scope="floor:${Le(O.projectId)}:${Le(O.buildingId)}:${Le(De.id)}">进入 ${Le(De.name)} 平面图 →</button>`:""}
      </div>
    `}function Ua(y,M){const O=w;if(O.level==="all-projects")return`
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
            ${o.projects.map((H,ke)=>{const De=new Set(o.buildings.filter(Qe=>Qe.projectId===H.id).map(Qe=>Qe.id)),ye=new Set(o.floors.filter(Qe=>De.has(Qe.buildingId)).map(Qe=>Qe.id)),he=X.filter(Qe=>ye.has(Qe.floorId)),Me=he.filter(Qe=>Qe.connectivity==="online").length,_e=be.filter(Qe=>ye.has(Qe.floorId)&&Qe.status==="active").length,at=[...ye].some(Qe=>D.devices.has(Qe))?"设备数据不完整":he.length>0?`在线 ${Math.round(Me/he.length*100)}%${_e>0?` ｜ 告警 ${_e}`:""}`:"暂无设备",lt=ae(ke,o.projects.length);return`
                <button type="button" class="pacom-pin ${ke===0?"is-selected":""}" style="left:${lt.left}%; top:${lt.top}%; padding:0 12px; height:32px; font-size:12px;" data-nav-scope="project:${Le(H.id)}">
                  <span class="pacom-dot ${_e>0||[...ye].some(Qe=>D.alarms.has(Qe)||D.devices.has(Qe))?"pacom-dot--warning":Me>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                  <span>${Le(H.name)} ｜ ${at}</span>
                </button>`}).join("")}
          </div>
        </div>
      `;if(O.level==="project"){const H=o.projects.find(ye=>ye.id===O.projectId)??o.projects[0],ke=o.buildings.filter(ye=>!H||ye.projectId===H.id),De=ke.map((ye,he)=>{const Me=new Set(st(ye.id).map(gt=>gt.id)),_e=X.filter(gt=>Me.has(gt.floorId)),at=_e.filter(gt=>gt.connectivity==="online").length,lt=be.filter(gt=>Me.has(gt.floorId)&&gt.status==="active").length,Qe=[...Me].some(gt=>D.devices.has(gt))?"设备数据不完整":_e.length>0?`在线 ${Math.round(at/_e.length*100)}%${lt>0?` ｜ 告警 ${lt}`:""}`:"暂无设备",It=ae(he,ke.length);return`
            <button type="button" class="pacom-pin ${he===0?"is-selected":""}" style="left:${It.left}%; top:${It.top}%; height:30px; padding:0 11px;" data-nav-scope="building:${Le(ye.projectId)}:${Le(ye.id)}">
              <span class="pacom-dot ${lt>0||[...Me].some(gt=>D.alarms.has(gt)||D.devices.has(gt))?"pacom-dot--warning":at>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
              <span>${Le(ye.name)} ｜ ${Qe}</span>
            </button>`}).join("");return H?.imageUrl?`
        <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 24px 72px; cursor:default;">
          <div style="position:relative; width:min(940px, 92%); border-radius:16px; overflow:hidden; box-shadow:0 14px 36px color-mix(in oklch, var(--pacom-brand) 12%, transparent); background:var(--pacom-surface-card);">
            <img src="${Le(H.imageUrl)}" alt="${Le(H.name)}俯瞰" style="width:100%; max-height:72vh; object-fit:cover; display:block;" />
            ${De}
          </div>
        </div>
      `:`
          <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 24px 72px; cursor:default;">
            <div class="dep-empty-card" style="max-width:560px; width:100%; background:var(--pacom-surface-card);">
              <div class="dep-empty-icon">${Ce("building-2",20)}</div>
              <strong role="heading" aria-level="2" style="font-size:16px; color:var(--pacom-text-primary);">${Le(H?.name??"当前项目")}</strong>
              <span class="pacom-row-sub">暂未上传园区俯瞰图，可直接选择下方楼宇进入实时空间视图。</span>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:6px;">
                ${ke.map(ye=>`<button type="button" class="pacom-btn" data-nav-scope="building:${Le(ye.projectId)}:${Le(ye.id)}">${Le(ye.name)} →</button>`).join("")}
              </div>
            </div>
          </div>
        `}if(O.level==="building"){const H=o.buildings.find(_e=>_e.id===O.buildingId),ke=mt(O.buildingId),De=st(O.buildingId);if(!H?.imageUrl)return`
          <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 68px 72px 24px; cursor:default;">
            <div class="dep-empty-card" style="max-width:520px; width:100%; background:var(--pacom-surface-card);">
              <div class="dep-empty-icon">${Ce("layers",20)}</div>
              <strong role="heading" aria-level="2" style="font-size:16px; color:var(--pacom-text-primary);">${Le(H?.name??"当前楼宇")}</strong>
              <span class="pacom-row-sub">暂未上传楼宇外观图，请通过右侧标高尺或下方入口切换楼层。</span>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:6px;">
                ${De.slice(0,6).map(_e=>`<button type="button" class="pacom-btn" data-nav-scope="floor:${Le(O.projectId)}:${Le(O.buildingId)}:${Le(_e.id)}">${Le(_e.name)}</button>`).join("")}
              </div>
            </div>
          </div>
        `;const ye=ke?X.filter(_e=>_e.floorId===ke.id):[],he=ye.filter(_e=>_e.connectivity==="online").length,Me=ke&&D.devices.has(ke.id)?"设备数据不完整":ye.length>0?`在线 ${he}/${ye.length}`:"暂无设备";return`
        <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 68px 72px 24px; cursor:default;">
          <div style="position:relative; display:inline-block;">
            <img class="pacom-plan-img" src="${Le(H.imageUrl)}" alt="${Le(H.name)} 整栋实景图" style="max-height:74vh;" />
            ${ke?`<button type="button" class="pacom-pin is-selected" style="left:52%; top:38%; height:30px; padding:0 11px;" data-nav-scope="floor:${Le(O.projectId)}:${Le(O.buildingId)}:${Le(ke.id)}">
                    <span class="pacom-dot ${tt(ke.id)||D.devices.has(ke.id)||D.alarms.has(ke.id)?"pacom-dot--warning":he>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <span>${Le(H.name)} ${Le(ke.name)} ｜ ${Me}</span>
                  </button>`:""}
          </div>
        </div>
      `}const N=o.floors.find(H=>H.id===O.floorId),L=o.buildings.find(H=>H.id===O.buildingId),B=ve();return`
      <div class="pacom-canvas-stage" data-role="canvas-stage">
        ${fe?`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                <div class="pacom-alert-banner">${Le(fe)}（已严格保留当前楼层上下文，不静默跳转到其他楼层）</div>
              </div>`:N?.plan?.imageUrl?`<div class="pacom-canvas-viewport" data-role="canvas-viewport" style="transform: translate(${je}px, ${Ve}px) scale(${ee});">
                <div class="pacom-plan-wrap">
                  <img class="pacom-plan-img" src="${Le(N.plan.imageUrl)}" alt="${Le(L?.name??"楼宇")} ${Le(N.name)} 平面图" />
                  ${ti(N,B,{selectedId:G,action:"filter-zone",detail:H=>{if(ce==="devices")return"";const ke=X.filter(ye=>ye.floorId===N.id&&ye.logicalZoneId===H.id).map(ye=>ye.telemetry[ce]).filter(ye=>ye&&!ye.stale);if(ce==="temp"){const ye=ke.flatMap(he=>typeof he.value=="number"&&he.unit==="°C"?[he.value]:[]);return ye.length?`${(ye.reduce((he,Me)=>he+Me,0)/ye.length).toFixed(1)} °C`:"暂无温度数据"}const De=ke.flatMap(ye=>typeof ye.value=="boolean"?[ye.value]:[]);return De.length?De.some(Boolean)?"有人":"无人":"暂无占用数据"}})}
                  ${X.filter(H=>H.planPoint).map(H=>{const ke=be.some(_e=>_e.deviceId===H.id&&_e.status==="active"),De=g==="alarms",ye=G!=="all"&&H.logicalZoneId!==G||De&&!ke,he=De&&ke?"background:var(--pacom-status-critical);":"",Me=H.planPoint.y*100;return`
                        <button type="button" class="pacom-pin ${H.id===ge&&le?"is-selected":""} ${H.connectivity==="offline"?"pacom-pin--offline":""} ${ye?"pacom-pin--dimmed":""}"
                          style="left:${(H.planPoint.x*100).toFixed(2)}%; top:${Me.toFixed(2)}%; ${he}"
                          data-pin-device="${Le(H.id)}" title="${Le(H.name)}">
                          <span class="pacom-dot ${ke?"pacom-dot--critical":ba(H.connectivity,!!H.hardwareBinding).dot}"></span>
                          <span>${Le(nl(H))}</span>
                        </button>`}).join("")}
                </div>
              </div>`:`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                  <div class="dep-empty-card" style="max-width:440px;">
                    <div class="dep-empty-icon">${Ce("layers",20)}</div>
                    <strong role="heading" aria-level="2" style="font-size:16px; line-height:24px; color:var(--pacom-text-primary);">${Le(L?.name??"")} ${Le(N?.name??"当前楼层")} 暂未上传 2D 平面底图</strong>
                    <span class="pacom-row-sub">完成底图上传与设备标记后，即可在此实时查看点位与控制设备。</span>
                    ${a.scope.visibleModules.includes("deployment")?`<a class="pacom-btn pacom-btn--primary" style="text-decoration:none;" href="#deployment?sec=floors&floor=${encodeURIComponent(N?.id??"")}">前往系统部署上传底图 →</a>`:""}
                  </div>
                </div>`}
      </div>
    `}function ha(){if(w.level!=="floor"||!le)return"";const y=X.find(Qe=>Qe.id===ge);if(!y)return"";const M=y.category==="lighting",O=y.category==="hvac",N=as(y,"dimming"),L=typeof N=="number"?N:50,B=as(y,"setpoint"),H=typeof B=="number"?B:24,ke=q.has(y.id),De=be.filter(Qe=>Qe.deviceId===y.id&&Qe.status==="active"),ye=Pe.filter(Qe=>Qe.deviceId===y.id&&Qe.status!=="closed"),he=y.hardwareBinding?.gatewayId,Me=he?X.find(Qe=>Qe.id===he)?.name??`已绑定网关（${he}，详情不可见）`:"未绑定上游网关",_e=Je,at=ba(y.connectivity,!!y.hardwareBinding),lt=C?M?[{label:"当前开关",value:L>0?"开启":"关闭"},{label:"当前亮度",value:`${L}%`},{label:"实时功率",value:L>0?`${Math.round(L*1.4)} W`:"0 W"},{label:"运行模式",value:ke?"人工覆盖":"自动策略"}]:O?[{label:"室内温度",value:`${y.telemetry.temp?.value??"23.8"}°C`},{label:"设定温度",value:`${H.toFixed(1)}°C`},{label:"运行工况",value:y.connectivity==="online"?"制冷运行":"通信离线"},{label:"控制模式",value:ke?"人工覆盖":"自动策略"}]:y.category==="sensor"?[{label:"实时温度",value:`${y.telemetry.temp?.value??"23.4"}°C`},{label:"相对湿度",value:`${y.telemetry.humidity?.value??"52"}%`},{label:"CO₂ 浓度",value:`${y.telemetry.co2?.value??"485"} ppm`},{label:"采集状态",value:y.connectivity==="online"?"正常上报":"断流异常"}]:[{label:"通信状态",value:y.connectivity==="online"?"已连通":"离线"},{label:"通信协议",value:y.hardwareBinding?.protocol.toUpperCase()??"BACNET"},{label:"网络地址",value:y.hardwareBinding?.networkAddress??"-"},{label:"心跳延迟",value:y.connectivity==="online"?"18 ms":"--"}]:Object.values(y.telemetry).map(Qe=>({label:Qe.label||Qe.key,value:as(y,Qe.key)===null?"暂无数据":`${Qe.value}${Qe.unit??""}`}));return`
      <aside class="pacom-drawer" aria-label="设备详情与控制">
        <div class="pacom-drawer-head">
          <div style="min-width:0;">
            <h2 class="pacom-drawer-title">${Le(y.name)}</h2>
            <div class="pacom-row-sub">${Le(ta(y.logicalZoneId))} ｜ ${Le(ol[y.category])}</div>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <span class="pacom-badge ${at.cls}">
              ${at.label}
            </span>
            <button type="button" class="pacom-drawer-close" data-role="close-drawer" aria-label="关闭设备详情" title="关闭（Esc）">
              ${Ce("x",16)}
            </button>
          </div>
        </div>

        <div class="pacom-tabs" role="tablist" aria-label="设备档案分页" style="width:100%; justify-content:space-between;">
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${ze==="control"}" data-drawer-tab="control">控制与工况</button>
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${ze==="trend"}" data-drawer-tab="trend">趋势与告警${De.length>0?` (${De.length})`:""}</button>
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${ze==="profile"}" data-drawer-tab="profile">档案与图纸</button>
        </div>

        ${ze==="control"?`
            <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:6px;">
              ${lt.length?"":'<p class="pacom-row-sub">暂无遥测数据</p>'}
              ${lt.map(Qe=>`
                  <div class="pacom-control-box" style="padding:8px 10px; gap:2px;">
                    <span class="pacom-row-sub">${Le(Qe.label)}</span>
                    <strong style="font-size:13px; font-weight:500;">${Le(Qe.value)}</strong>
                  </div>`).join("")}
            </div>

            ${O&&C?`
                <div class="pacom-schematic-strip" aria-label="暖通工况简图">
                  <div style="display:flex; justify-content:space-between; align-items:center; font-size:12px;">
                    <span role="heading" aria-level="3" style="color:var(--pacom-text-primary);">实时气流工况示意</span>
                    <span class="pacom-row-sub">${y.connectivity==="online"?"制冷运转":"通信离线"}</span>
                  </div>
                  <svg viewBox="0 0 300 44" style="width:100%; height:44px; display:block;">
                    <line x1="10" y1="22" x2="290" y2="22" stroke="var(--pacom-stroke-light)" stroke-width="2" stroke-dasharray="4 3" />
                    <rect x="12" y="10" width="46" height="24" rx="6" fill="var(--pacom-surface-card)" stroke="var(--pacom-stroke-light)" />
                    <text x="35" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-secondary)">回风 ${Le(y.telemetry.temp?.value??"23.8")}°</text>
                    <rect x="80" y="8" width="54" height="28" rx="6" fill="${y.connectivity==="online"?"var(--pacom-surface-primary)":"var(--pacom-surface-recessed)"}" stroke="${y.connectivity==="online"?"var(--pacom-status-online)":"var(--pacom-stroke-light)"}" />
                    <text x="107" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">${y.connectivity==="online"?"冷盘管 开":"盘管 离线"}</text>
                    <circle cx="172" cy="22" r="13" fill="var(--pacom-surface-card)" stroke="${y.connectivity==="online"?"var(--pacom-accent-solid)":"var(--pacom-stroke-light)"}" stroke-width="1.5" />
                    <text x="172" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">风机</text>
                    <rect x="208" y="10" width="78" height="24" rx="6" fill="var(--pacom-surface-card)" stroke="var(--pacom-accent-solid)" />
                    <text x="247" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">送风 ${H.toFixed(1)}°C</text>
                  </svg>
                </div>`:""}

            ${M||O?`
                <div class="pacom-control-box">
                  <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span role="heading" aria-level="3" style="font-size:13px;">实时控制（网关逐设备回读）</span>
                    ${ke&&s?`<button type="button" class="pacom-btn pacom-btn--ghost" style="height:24px; padding:0 8px; font-size:12px;" data-release-override="${Le(y.id)}">恢复自动策略</button>`:s?"":'<span class="pacom-badge pacom-badge--neutral">只读</span>'}
                  </div>
                  ${y.connectivity==="offline"?'<div class="pacom-row-sub" style="color:var(--pacom-status-warning);">当前设备离线，下发后将返回网关回读超时回执。</div>':""}
                  ${M?`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" data-ctrl-cmd="lighting.power" data-ctrl-val="true" ${s&&xa(y,"lighting.power")&&!xe?"":"disabled"}>开灯</button>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="lighting.power" data-ctrl-val="false" ${s&&xa(y,"lighting.power")&&!xe?"":"disabled"}>关灯</button>
                      </div>
                      <label style="font-size:12px; display:flex; flex-direction:column; gap:4px;">
                        亮度目标：<strong>${N===null&&!C?"待选择":`${L}%`}</strong>
                        <input type="range" name="ctrlDimming" min="0" max="100" step="10" value="${L}" data-ctrl-slider="lighting.dimming" ${s&&xa(y,"lighting.dimming")&&!xe?"":"disabled"} />
                      </label>`:`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.power" data-ctrl-val="true" ${s&&xa(y,"hvac.power")&&!xe?"":"disabled"}>开机</button>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.power" data-ctrl-val="false" ${s&&xa(y,"hvac.power")&&!xe?"":"disabled"}>关机</button>
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <span style="font-size:12px;">设定温度：</span>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.setpoint" data-ctrl-val="${H-.5}" ${s&&xa(y,"hvac.setpoint")&&typeof B=="number"&&!xe?"":"disabled"}>-0.5°C</button>
                        <strong>${H.toFixed(1)}°C</strong>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.setpoint" data-ctrl-val="${H+.5}" ${s&&xa(y,"hvac.setpoint")&&typeof B=="number"&&!xe?"":"disabled"}>+0.5°C</button>
                      </div>`}
                </div>`:""}

            ${J?`
                <div class="pacom-control-box">
                  <div style="font-size:12px; font-weight:500;">最近批次：<code>${Le(J.batchId)}</code></div>
                  <div class="pacom-receipt-list">
                    ${J.receipts.map(Qe=>{const It=ud[Qe.status]??{text:Qe.status,badge:"pacom-badge--neutral"};return`
                          <div class="pacom-receipt-item">
                            <div>
                              <div><strong>${Le(Qe.deviceId)}</strong> ｜ ${Le(Qe.command)} → ${Le(Qe.targetValue)}</div>
                              ${Qe.errorMessage?`<div style="color:var(--pacom-status-critical);">${Le(Qe.errorMessage)}</div>`:""}
                            </div>
                            <span class="pacom-badge ${It.badge}">${It.text}</span>
                          </div>`}).join("")}
                  </div>
                </div>`:""}`:ze==="trend"?`
              <div class="pacom-control-box" style="padding:10px 12px; gap:6px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span class="pacom-row-sub">近 24 小时趋势（${M?"亮度 %":O?"温度 °C":y.category==="sensor"?"室内温度 °C":"链路延迟 ms"}）</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost" style="height:22px; padding:0 6px; font-size:12px;" data-go-timeseries="${Le(y.id)}">查看完整时序 →</button>
                </div>
                ${C?`<svg viewBox="0 0 280 48" style="width:100%; height:48px; display:block;">
                  <line x1="0" y1="24" x2="280" y2="24" stroke="var(--pacom-stroke-light)" stroke-dasharray="3 3" />
                  <polyline fill="none" stroke="${y.connectivity==="online"?"var(--pacom-accent-solid)":"var(--pacom-status-offline)"}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="${M?"0,38 40,38 80,16 120,12 160,14 200,20 240,14 280,16":O?"0,28 40,30 80,25 120,20 160,18 200,22 240,24 280,20":"0,24 40,25 80,23 120,21 160,20 200,22 240,21 280,22"}" />
                </svg>`:'<span class="pacom-row-sub">暂无已接入的历史趋势</span>'}
              </div>

              <div class="pacom-control-box" style="gap:6px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span role="heading" aria-level="3" style="font-size:12px;">本机活跃告警与未结工单</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost" style="height:22px; padding:0 6px; font-size:12px;" data-go-alarms="1">告警工单 →</button>
                </div>
                ${De.length===0&&ye.length===0?`<div class="pacom-row-sub">${Ie||se?"告警或工单读取不完整":"当前设备没有未处理告警或未结工单。"}</div>`:`${De.map(Qe=>`
                          <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-alarm-id="${Le(Qe.id)}">
                            <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${Le(Qe.title)}</span>
                            <span class="pacom-badge pacom-badge--warning">去诊断 →</span>
                          </button>`).join("")}${ye.map(Qe=>`
                          <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-wo-id="${Le(Qe.id)}">
                            <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${Le(Qe.title)}</span>
                            <span class="pacom-badge pacom-badge--accent">查看工单 →</span>
                          </button>`).join("")}`}
              </div>`:`
              <div class="pacom-control-box" style="gap:6px;">
                <span role="heading" aria-level="3" style="font-size:12px;">上下游拓扑关系（Twin Relationships）</span>
                <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap; font-size:12px;">
                  <span class="pacom-badge pacom-badge--neutral">${Le(Me)}</span>
                  <span class="pacom-row-sub">→</span>
                  <span class="pacom-badge pacom-badge--accent">${Le(nl(y))}</span>
                  <span class="pacom-row-sub">→</span>
                  <span class="pacom-badge pacom-badge--online">${Le(ta(y.logicalZoneId).replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</span>
                </div>
              </div>

              <div class="pacom-control-box" style="gap:6px;">
                <span role="heading" aria-level="3" style="font-size:12px;">关联竣工图纸与设备手册</span>
                ${He?`<div class="pacom-info-banner">${Le(He)}</div>`:""}
                ${_e.length===0?`<div class="pacom-row-sub">${Re?Le(Re):"当前楼层尚未上传竣工图纸或设备手册。"}</div>`:_e.map(Qe=>`
                          <div class="pacom-receipt-item">
                            <span style="font-size:12px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${Le(Qe.name)}">${Le(Qe.name)}</span>
                            <button type="button" class="pacom-btn" style="height:24px; padding:0 8px; font-size:11px;" data-drawer-doc-id="${Le(Qe.id)}">查阅</button>
                          </div>`).join("")}
              </div>

              <details class="pacom-tech-details" open>
                <summary><span>技术标识与硬件绑定</span>${Ce("chevron-down",12)}</summary>
                <div class="pacom-kv-grid">
                  <span class="pacom-kv-label">设备编号</span><span><code>${Le(y.id)}</code> ｜ v${y.version}</span>
                  <span class="pacom-kv-label">图上点位</span><span>${y.planPoint?`x=${y.planPoint.x.toFixed(2)}, y=${y.planPoint.y.toFixed(2)} (图 v${y.planPoint.planVersion})`:"未标记"}</span>
                  <span class="pacom-kv-label">物理安装</span><span>${y.physicalInstalled?"现场已确认":"待现场复核"}</span>
                  <span class="pacom-kv-label">硬件绑定</span><span>${y.hardwareBinding?`${y.hardwareBinding.protocol.toUpperCase()} ｜ ${y.hardwareBinding.networkAddress}`:"未绑定"}</span>
                </div>
              </details>`}
      </aside>
    `}function ja(y,M){const O=_==="week",N=X.flatMap(B=>{const H=B.telemetry.temp;return B.connectivity==="online"&&H&&!H.stale&&(!H.unit||["°C","℃","C"].includes(H.unit))&&typeof H.value=="number"&&Number.isFinite(H.value)?[H.value]:[]}),L=N.length?`${Number((N.reduce((B,H)=>B+H,0)/N.length).toFixed(1))}°C`:"暂无数据";return{isWeek:O,periodTitle:O?"本周运行汇总简报":"今日值班晨报",filename:O?"pacom-weekly-briefing.txt":"pacom-daily-briefing.txt",weatherLine:C?"广州 26°C 多云 ｜ 湿度 64% ｜ 舒适度达标 96.2%":"室外气象：暂无数据 ｜ 舒适度：暂无数据",energyLabel:O?"本周累计节能":"昨日能耗偏差",energyValue:C?O?"-7.1%（省 ¥342）":"-6.4%（省 ¥48）":"暂无数据",tempDisplay:L,onlineDisplay:P("devices",`${y}/${X.length}`),alarmDisplay:P("alarms",M),offlineCount:P("devices",X.filter(B=>B.connectivity==="offline").length),overrideCount:X.filter(B=>q.has(B.id)).length,openWorkOrderCount:P("orders",Pe.filter(B=>B.status!=="closed").length)}}function ia(y,M){if(!W)return"";const O=ja(y,M),N=be.filter(L=>L.status==="active").slice(0,2);return`
      <div class="pacom-briefing-pop" style="width:420px; top:48px; right:20px;" role="dialog" aria-label="运行简报" data-role="briefing-pop">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
          <div>
            <strong role="heading" aria-level="2" style="font-size:14px;">${Le(Ye(w))} ${O.periodTitle}</strong>
            <div class="pacom-row-sub">${Le(O.weatherLine)}</div>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <div class="pacom-tabs" role="group" aria-label="值班简报期间">
              <button type="button" class="pacom-tab" style="height:24px; padding:0 8px; font-size:12px;" aria-pressed="${!O.isWeek}" data-briefing-period="today">今日值班</button>
              <button type="button" class="pacom-tab" style="height:24px; padding:0 8px; font-size:12px;" aria-pressed="${O.isWeek}" data-briefing-period="week">本周汇总</button>
            </div>
            <button type="button" class="pacom-drawer-close" data-toggle-briefing="1" aria-label="关闭简报">${Ce("x",16)}</button>
          </div>
        </div>
        <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:6px;">
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">${O.energyLabel}</span><strong style="color:${C?"var(--pacom-status-online)":"var(--pacom-text-secondary)"};">${Le(O.energyValue)}</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">当前测点均温 / 在线设备</span><strong>${Le(O.tempDisplay)} ｜ ${O.onlineDisplay}</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">待处理告警 / 离线</span><strong style="color:var(--pacom-status-warning);">${O.alarmDisplay} 告警 ｜ ${O.offlineCount} 离线</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">本次确认覆盖 / 未结工单</span><strong>${O.overrideCount} 覆盖 ｜ ${O.openWorkOrderCount} 工单</strong></div>
        </div>
        ${N.length>0?`<div style="display:flex; flex-direction:column; gap:5px;">
                <span class="pacom-row-sub" role="heading" aria-level="3">优先关注事项（点击直达）</span>
                ${N.map(L=>`
                    <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-alarm-id="${Le(L.id)}">
                      <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${Le(L.title)}</span>
                      <span class="pacom-badge pacom-badge--warning">去处置 →</span>
                    </button>`).join("")}
              </div>`:""}
        <div style="display:flex; justify-content:space-between; gap:8px;">
          <button type="button" class="pacom-btn" data-export-briefing="1">导出简报 (.txt)</button>
          <button type="button" class="pacom-btn pacom-btn--primary" data-go-alarms="1">进入告警工单 →</button>
        </div>
      </div>
    `}function vt(){if(os(e,vt)||h&&S.deferWhileComposing(vt))return;if(I.disconnect(),Xe){qa(e,"home",{scrollContext:[w],body:`<div class="pacom-workspace-tools">${S.render({placement:"content",tree:o,session:a,scope:w,isOpen:h})}</div><p class="pacom-empty" role="status">正在读取当前空间…</p>`}),Wt();return}if(o.projects.length===0){const B=a.scope.canEditDeployment&&a.scope.visibleModules.includes("deployment");qa(e,"home",{scrollContext:[w],body:sn(B,!!t.createProject,"layers","home")}),e.querySelector("[data-go-create-first-project]")?.addEventListener("click",()=>{window.location.hash="#deployment?sec=projects&new=project"}),e.querySelector("[data-go-account]")?.addEventListener("click",()=>{window.location.hash="#account"});return}const y=be.filter(B=>B.status==="active").length,M=X.filter(B=>B.connectivity==="online").length,O=ja(M,y),N=[];Ie&&N.push(Ie),se&&N.push(se),Y.length>0&&N.push(...Y);const L=O.tempDisplay!=="暂无数据"?`${O.onlineDisplay} 在线 ｜ ${O.tempDisplay} ｜ 简报`:`${O.onlineDisplay} 在线 ｜ 简报`;qa(e,"home",{scrollContext:[w],body:`
          <div class="pacom-workspace-tools">
            ${S.render({placement:"content",tree:o,session:a,scope:w,alarmFloorIds:Array.from(new Set(be.filter(B=>B.status==="active").map(B=>B.floorId))),isOpen:h})}
            <div class="pacom-workspace-actions">
              ${fe?'<span class="pacom-badge pacom-badge--warning"><span class="pacom-dot pacom-dot--warning"></span>设备数据异常</span>':`<button type="button" class="pacom-pulse-btn" data-toggle-briefing="1" aria-expanded="${W}" title="点击查看运行简报">
                      <span class="pacom-dot ${N.length>0?"pacom-dot--warning":"pacom-dot--online"}"></span>
                      <span>${Le(L)}</span>
                      <span style="display:inline-flex; color:var(--pacom-text-secondary);">${md}</span>
                    </button>`}
            </div>
            ${ia(M,y)}
          </div>

        ${R?'<p class="pacom-info-banner" role="status">实时连接已中断，重连后将重新读取设备和回执。</p>':""}
        ${ne?`<p class="pacom-info-banner" role="status">${Le(ne)}</p>`:""}

        <div class="pacom-home-pane-switch pacom-tabs" role="group" aria-label="首页视图">
          <button type="button" class="pacom-tab" data-home-pane="list" aria-pressed="${oe==="list"}">列表</button>
          <button type="button" class="pacom-tab" data-home-pane="canvas" aria-pressed="${oe==="canvas"}">${w.level==="floor"?"楼层图":w.level==="building"?"楼宇图":"地图"}</button>
        </div>
        <div class="pacom-home-split" data-pane="${oe}">
          ${Ma(y)}
          <div class="pacom-splitter" role="separator" tabindex="0" aria-controls="home-directory" aria-label="调整首页列表宽度" aria-orientation="vertical"></div>
          <section class="pacom-spatial-stage">
          ${N.length>0?`<div class="pacom-alert-banner" data-role="partial-load-banner" style="position:absolute; top:12px; left:50%; transform:translateX(-50%); z-index:22; max-width:min(760px, 90%);">
                  部分数据读取受限或失败：${Le(N.slice(0,3).join("；"))}${N.length>3?` 等 ${N.length} 项`:""}
                </div>`:""}
          ${Ua()}
          ${sa()}
          ${da(M,y)}
          ${ha()}
          </section>
        </div>
    `}),At()}function Wt(){S.bind(e,{onToggle:()=>{h=!h,h&&(W=!1),vt(),h&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{h=!1},onPick:y=>{h=!1,Ae(y)}})}function ft(){le=!1,me&&(oe=me.pane),vt();const y=e.querySelector(".pacom-list");y&&me&&(y.scrollTop=me.scrollTop);const M=me?.attribute??"data-pin-device",O=me?.value??ge,N=[...e.querySelectorAll("["+M+"]")].find(B=>B.getAttribute(M)===O),L=e.querySelector("button.pacom-path-trigger")??e.querySelector("#home-content");(N?.getClientRects().length?N:L)?.focus({preventScroll:!0}),me=void 0}function At(){Wt(),e.querySelectorAll("[data-nav-scope]").forEach(L=>{L.addEventListener("click",B=>{if(B.stopPropagation(),L.dataset.navScope){const H=ua(L.dataset.navScope);H.level==="floor"&&(oe="canvas"),Ae(H)}})}),I.bind(e),e.querySelectorAll("[data-home-pane]").forEach(L=>{L.addEventListener("click",()=>{oe=L.dataset.homePane==="canvas"?"canvas":"list",vt(),e.querySelector(`[data-home-pane="${oe}"]`)?.focus({preventScroll:!0})})}),e.querySelectorAll("[data-hud-tab]").forEach(L=>{L.addEventListener("click",()=>{g=L.dataset.hudTab,d="",vt(),e.querySelector(`[data-hud-tab="${g}"]`)?.focus({preventScroll:!0})})}),e.querySelector("[data-clear-directory]")?.addEventListener("click",()=>{d="",vt(),e.querySelector('[data-role="search"]')?.focus()});const y=e.querySelector('[data-role="search"]');Pa(y,L=>{d=L.currentTarget.value,kt()}),e.querySelector('[data-role="category"]')?.addEventListener("change",L=>{$=L.currentTarget.value,vt()}),e.querySelectorAll("[data-filter-zone]").forEach(L=>{L.addEventListener("click",B=>{B.stopPropagation(),G=L.dataset.filterZone??"all",vt()})});for(const L of["data-select-device","data-pin-device","data-locate-device"])e.querySelectorAll("["+L+"]").forEach(B=>{B.addEventListener("click",H=>{const ke=B.getAttribute(L);!ke||!X.some(De=>De.id===ke)||(H.stopPropagation(),me={attribute:L,value:ke,pane:L==="data-pin-device"?"canvas":"list",scrollTop:e.querySelector(".pacom-list")?.scrollTop??0},ge=ke,le=!0,oe="canvas",h=!1,W=!1,vt(),e.querySelector('[data-role="close-drawer"]')?.focus({preventScroll:!0}))})});e.querySelectorAll("[data-check-device]").forEach(L=>{L.addEventListener("change",()=>{const B=L.dataset.checkDevice;B&&(L.checked&&X.some(H=>H.id===B&&xa(H,"lighting.power"))?Z.add(B):Z.delete(B),vt(),[...e.querySelectorAll("[data-check-device]")].find(H=>H.dataset.checkDevice===B)?.focus({preventScroll:!0}))})}),e.querySelector('[data-role="close-drawer"]')?.addEventListener("click",ft),e.querySelectorAll("[data-drawer-tab]").forEach(L=>{L.addEventListener("click",()=>{ze=L.dataset.drawerTab??"control",He="",vt()})}),e.querySelectorAll("[data-drawer-doc-id]").forEach(L=>{L.addEventListener("click",async()=>{const B=L.dataset.drawerDocId??"",H=Je.find(he=>he.id===B);if(!H)return;const ke=K,De=ge,ye=()=>!m&&ke===K&&le&&ze==="profile"&&ge===De;try{const he=await er(t,H);if(!ye())return;tr(H.name,he.blob),He="已下载「"+H.name+"」。"}catch(he){if(!ye())return;He="附件读取失败。"+(he instanceof Error?he.message:String(he))}vt()})}),e.querySelectorAll("[data-briefing-period]").forEach(L=>{L.addEventListener("click",()=>{_=L.dataset.briefingPeriod??"today",vt()})}),e.querySelectorAll("[data-go-alarm-id]").forEach(L=>{L.addEventListener("click",()=>{const B=L.dataset.goAlarmId??"",H=be.find(ke=>ke.id===B)?.floorId;window.location.hash=B&&H?"#alarms?"+new URLSearchParams({alarm:B,floor:H}):"#alarms"})}),e.querySelectorAll("[data-go-wo-id]").forEach(L=>{L.addEventListener("click",()=>{const B=L.dataset.goWoId??"",H=Pe.find(ke=>ke.id===B)?.floorId;window.location.hash=B&&H?"#alarms?"+new URLSearchParams({wo:B,floor:H}):"#alarms"})}),e.querySelector("[data-release-override]")?.addEventListener("click",L=>{const B=L.currentTarget.dataset.releaseOverride;B&&Ut([B],"device.restore_auto",!0)}),e.querySelectorAll("[data-zone-power]").forEach(L=>{L.addEventListener("click",B=>{B.stopPropagation();const H=L.dataset.zonePower,ke=L.dataset.zoneVal==="true";if(!H)return;const De=X.filter(he=>he.logicalZoneId===H&&he.category==="lighting").map(he=>he.id),ye=X.filter(he=>he.logicalZoneId===H&&he.category==="hvac").map(he=>he.id);De.length?Ut(De,"lighting.power",ke):ye.length&&Ut(ye,"hvac.power",ke)})}),e.querySelectorAll("[data-go-alarms]").forEach(L=>{L.addEventListener("click",()=>{window.location.hash="#alarms"})}),e.querySelectorAll("[data-go-analysis]").forEach(L=>{L.addEventListener("click",()=>{const B=L.dataset.goAnalysis||"energy";window.location.hash=`#analysis?cat=${encodeURIComponent(B)}`})}),e.querySelectorAll("[data-go-timeseries]").forEach(L=>{L.addEventListener("click",()=>{const B=L.dataset.goTimeseries||"";window.location.hash=`#analysis?tab=timeseries&device=${encodeURIComponent(B)}`})}),e.querySelectorAll("[data-toggle-briefing]").forEach(L=>{L.addEventListener("click",B=>{B.stopPropagation(),W=!W,W&&(h=!1),vt()})}),e.querySelector("[data-export-briefing]")?.addEventListener("click",()=>{const L=X.filter(Me=>Me.connectivity==="online").length,B=be.filter(Me=>Me.status==="active").length,H=ja(L,B),ke=[`PACOM Station ${H.periodTitle}（${Ye(w)}）`,`生成时间：${new Date().toLocaleString("zh-CN")}`,H.weatherLine,`${H.energyLabel}：${H.energyValue}`,`当前有效测点均温：${H.tempDisplay}`,`设备在线：${H.onlineDisplay}（离线 ${H.offlineCount} 台）`,`待处理告警：${H.alarmDisplay}`,`本次确认人工覆盖：${H.overrideCount} 台 ｜ 未结工单：${H.openWorkOrderCount} 项`].join(`
`),De=new Blob([ke],{type:"text/plain;charset=utf-8;"}),ye=URL.createObjectURL(De),he=document.createElement("a");he.href=ye,he.download=H.filename,he.click(),URL.revokeObjectURL(ye)}),e.querySelectorAll("[data-ctrl-cmd]").forEach(L=>{L.addEventListener("click",()=>{if(!ge||!L.dataset.ctrlCmd)return;const B=L.dataset.ctrlVal??"",H=B==="true"?!0:B==="false"?!1:Number(B);Ut([ge],L.dataset.ctrlCmd,H)})});const M=e.querySelector("[data-ctrl-slider]");Dr(M),M?.addEventListener("change",L=>{const B=L.currentTarget;!ge||!B.dataset.ctrlSlider||Ut([ge],B.dataset.ctrlSlider,Number(B.value))}),e.querySelectorAll("[data-batch-cmd]").forEach(L=>{L.addEventListener("click",()=>{const B=Array.from(Z),H=L.dataset.batchVal??"",ke=H==="true"?!0:H==="false"?!1:H;Ut(B,L.dataset.batchCmd,ke)})}),e.querySelectorAll("[data-ack-alarm]").forEach(L=>{L.addEventListener("click",async()=>{if(!L.dataset.ackAlarm||w.level!=="floor"||!l||!be.some(De=>De.id===L.dataset.ackAlarm)||L.disabled)return;L.disabled=!0;const B=w.floorId,H=K;let ke=!1;try{await t.acknowledgeAlarm(L.dataset.ackAlarm,"首页快速确认"),ke=!0;const De=await t.listAlarms(B);if(m||H!==K||w.level!=="floor"||w.floorId!==B)return;Ee=De,U(B),ne="",D.alarms.delete(B),Ie=null,vt()}catch(De){if(m||H!==K)return;ke&&(Ie=F(De,"告警列表"),D.alarms.add(B)),ne=ke?"已确认，告警列表刷新失败。":F(De,"告警确认"),vt()}})}),e.querySelectorAll("[data-canvas-layer]").forEach(L=>{L.addEventListener("click",()=>{const B=L.dataset.canvasLayer;B&&(ce=B,vt())})}),e.querySelectorAll("[data-zoom]").forEach(L=>{L.addEventListener("click",()=>{const B=L.dataset.zoom;B==="in"?ee=Math.min(2.6,Number((ee+.2).toFixed(2))):B==="out"?ee=Math.max(.6,Number((ee-.2).toFixed(2))):(ee=1,je=0,Ve=0),Tt()})}),e.querySelector('[data-role="elevation-scrubber"]')?.addEventListener("wheel",L=>{L.preventDefault();const B=w;if(B.level!=="building"&&B.level!=="floor")return;const H=st(B.buildingId),ke=[...c?[{level:"building",projectId:B.projectId,buildingId:B.buildingId}]:[],...H.map(he=>({level:"floor",projectId:B.projectId,buildingId:B.buildingId,floorId:he.id}))],De=ke.findIndex(he=>he.level==="building"?B.level==="building":he.level==="floor"&&B.level==="floor"&&he.floorId===B.floorId);if(De<0)return;const ye=Math.max(0,Math.min(ke.length-1,De+(L.deltaY>0?1:-1)));ye!==De&&ke[ye]&&Ae(ke[ye])},{passive:!1});const N=e.querySelector('[data-role="canvas-stage"]');if(N&&!fe){let L=!1,B=!1,H=0,ke=0,De=0,ye=0;N.addEventListener("pointerdown",Me=>{Me.target?.closest("button, [data-filter-zone], input, select, .pacom-drawer")||(L=!0,B=!1,H=Me.clientX,ke=Me.clientY,De=je,ye=Ve,N.classList.add("is-panning"),N.setPointerCapture?.(Me.pointerId))}),N.addEventListener("pointermove",Me=>{if(!L)return;const _e=Me.clientX-H,at=Me.clientY-ke;(Math.abs(_e)>3||Math.abs(at)>3)&&(B=!0),je=De+_e,Ve=ye+at,Tt()});const he=()=>{L&&(L=!1,N.classList.remove("is-panning"),!B&&(h||W)&&(h=!1,W=!1,vt()))};N.addEventListener("pointerup",he),N.addEventListener("pointercancel",he),N.addEventListener("wheel",Me=>{Me.preventDefault();const _e=Me.deltaY<0?.12:-.12;ee=Math.max(.6,Math.min(2.6,Number((ee+_e).toFixed(2)))),Tt()},{passive:!1}),N.addEventListener("dblclick",Me=>{Me.target?.closest("button")||(ee=1,je=0,Ve=0,Tt())})}else e.querySelector(".pacom-spatial-stage")?.addEventListener("click",L=>{L.target?.closest("button, [data-filter-zone], input, select, .pacom-space-popover, .pacom-briefing-pop")||(h||W)&&(h=!1,W=!1,vt())})}const Rt=y=>{if(y.key==="Escape")if(h||W){const M=h?"button.pacom-path-trigger":"[data-toggle-briefing]";h=!1,W=!1,vt(),e.querySelector(M)?.focus({preventScroll:!0})}else le&&ft()};return e.addEventListener("keydown",Rt),await Ae(w,!0),()=>{m=!0,I.disconnect(),K+=1,we&&(we(),we=null),e.removeEventListener("keydown",Rt)}}const vd=new Set(["lighting","hvac","alarm_rules"]),il={lighting:"照明",hvac:"暖通",alarm_rules:"告警",cbm:"工时维保"},Wo=[{id:"comfort",title:"舒适优先",badge:"100% 准点达温",desc:"所有功能区在入驻时刻前全部达到设定温度，适合重要接待与精密实验时段。",estSaving:"预计节能 4%–6%",predictedStart:"08:02（提前 28 分钟）",savedHours:"2.4 小时"},{id:"balanced",title:"均衡节能（推荐）",badge:"动态预冷/预热",desc:"结合室外气象与历史热特性智能推迟开机，兼顾实验与办公舒适度。",estSaving:"预计节能 10%–14%",predictedStart:"08:12（推迟 18 分钟）",savedHours:"6.5 小时"},{id:"savings",title:"极致节能",badge:"无人区零新风",desc:"优先保障核心有人员区域，非占用区自动切入值守温区并降低新风负荷。",estSaving:"预计节能 16%–22%",predictedStart:"08:21（推迟 27 分钟）",savedHours:"10.8 小时"}];function gd(e){const t=new Set;for(const a of e.actions)a.command.startsWith("lighting")?t.add("照明"):a.command.startsWith("hvac")?t.add("暖通"):t.add("综合");return Array.from(t)}function bd(e,t,a){const o=a?"var(--pacom-accent-solid)":"var(--pacom-text-muted)";return`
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
  `}function ll(e,t){return e?t.startsWith("lighting.")&&e.category!=="lighting"?{ok:!1,error:`设备「${e.name}」不支持照明指令（${t}）。`}:t.startsWith("hvac.")&&e.category!=="hvac"?{ok:!1,error:`设备「${e.name}」不支持暖通空调指令（${t}）。`}:e.category!=="lighting"&&e.category!=="hvac"?{ok:!1,error:`设备「${e.name}」为只读或基础设施类型，不支持场景控制指令。`}:{ok:!0}:{ok:!1,error:"目标设备不存在或不属于当前目标楼层。"}}function pr(e){return e?.category==="hvac"?[{value:"hvac.setpoint",label:"空调设温 (°C)",defaultVal:"24"}]:e?.category==="lighting"?[{value:"lighting.dimming",label:"照明调光 (%)",defaultVal:"60"},{value:"lighting.power",label:"照明开关 (true/false)",defaultVal:"true"}]:[{value:"lighting.dimming",label:"照明调光 (%)",defaultVal:"60"},{value:"lighting.power",label:"照明开关 (true/false)",defaultVal:"true"},{value:"hvac.setpoint",label:"空调设温 (°C)",defaultVal:"24"}]}function Zo(e){const a=pr(e)[0];return{deviceId:e?.id??"",command:a.value,targetValue:a.defaultVal}}function hd(e){return e.receipts.length?e.receipts.some(t=>t.status==="timeout"||t.status==="failed"||t.status==="rejected")?"timeout":e.receipts.every(t=>t.status==="verified_success")?"verified":"pending":"pending"}function rl(e,t){if(!e.batchId||e.floorId!==t.floorId)throw new Error("场景回执范围不一致。");const a=[...t.actions];for(const o of e.receipts){const s=a.findIndex(l=>l.deviceId===o.deviceId&&l.command===o.command&&l.targetValue===o.targetValue);if(s<0)throw new Error("场景回执的设备、指令或目标值不一致。");a.splice(s,1)}return a.length||e.receipts.some(o=>!["verified_success","timeout","failed","rejected"].includes(o.status))?"pending":hd(e)}function yd(e,t){const a=t.trim();if(e==="lighting.power"){const s=a.toLowerCase();return s==="true"?{ok:!0,value:!0}:s==="false"?{ok:!0,value:!1}:{ok:!1,error:"照明开关目标值仅支持 true 或 false。"}}if(e==="lighting.dimming"){if(!a)return{ok:!1,error:"照明调光目标值不能为空，请输入 0–100 的数值。"};const s=Number(a);return Number.isFinite(s)?s<0||s>100?{ok:!1,error:`照明调光目标值 ${s} 超出允许范围（0–100%）。`}:{ok:!0,value:s}:{ok:!1,error:`无效的照明调光目标值「${a}」，请输入 0–100 的数值。`}}if(e==="hvac.setpoint"){if(!a)return{ok:!1,error:"空调设定温度不能为空，请输入 16–32°C 的数值。"};const s=Number(a);return Number.isFinite(s)?s<16||s>32?{ok:!1,error:`空调设定温度 ${s}°C 超出允许范围（16–32°C）。`}:{ok:!0,value:s}:{ok:!1,error:`无效的空调设定温度「${a}」，请输入 16–32°C 的数值。`}}if(!a)return{ok:!1,error:`指令 ${e} 的目标值不能为空。`};const o=Number(a);return Number.isFinite(o)?{ok:!0,value:o}:{ok:!1,error:`指令 ${e} 的目标值「${a}」无效。`}}function $d(e,t){const a=e.floors.find(l=>l.id===t);if(!a)return t;const o=e.buildings.find(l=>l.id===a.buildingId);return[(o?e.projects.find(l=>l.id===o.projectId):void 0)?.name,o?.name,a.name].filter(Boolean).join(" / ")}function wd(e,t){const a=e.floors.find(s=>s.id===t);return a?e.buildings.find(s=>s.id===a.buildingId)?.projectId??"":""}function cl(e,t){if(t.level==="floor"&&e.floors.some(o=>o.id===t.floorId)){const o=e.floors.find(i=>i.id===t.floorId),s=e.buildings.find(i=>i.id===o.buildingId);return{projectId:s?.projectId??"",scopeFloorIds:[o.id],defaultCreateFloorId:o.id,scopeLabel:[s?.name,o.name].filter(Boolean).join(" ")||o.name}}if(t.level==="building"&&e.buildings.some(o=>o.id===t.buildingId)){const o=e.buildings.find(l=>l.id===t.buildingId),s=e.floors.filter(l=>l.buildingId===o.id).map(l=>l.id);return{projectId:o.projectId,scopeFloorIds:s,defaultCreateFloorId:s[0]??"",scopeLabel:o.name}}if(t.level==="project"&&e.projects.some(o=>o.id===t.projectId)){const o=e.projects.find(i=>i.id===t.projectId),s=new Set(e.buildings.filter(i=>i.projectId===o.id).map(i=>i.id)),l=e.floors.filter(i=>s.has(i.buildingId)).map(i=>i.id);return{projectId:o.id,scopeFloorIds:l,defaultCreateFloorId:l[0]??"",scopeLabel:o.name}}return{projectId:"",scopeFloorIds:e.floors.map(o=>o.id),defaultCreateFloorId:"",scopeLabel:"全部项目"}}const Go={projectId:"",calendar:{projectId:"",version:1,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:""},rules:[]};async function Sd(e,t,a){let o=on();const s=Kn();let l=!1;const i=await t.getSpatialTree(),p=Na(i,a.scope);let b=cl(p,o),f=b.projectId,c=b.scopeFloorIds,v=b.defaultCreateFloorId,w=b.scopeLabel,g=[],I=Go,S=[];const h=new Map,d=new Set,$=new Map;function G(){d.clear(),$.forEach(Ne=>Ne()),$.clear()}let Q=0,de=!1,pe=!1,ue="",ie="manual",T="balanced",ge="all",le=null,me="",oe=!1,ze="",He="",W=!1,_=!1,ce="all",C=null,q="",Z="";const X=t.mode==="demo",be=new Set,Pe=new Map;let Je=0,J="",fe=X?[{id:"ov-hvac-01",name:"东侧实验区 FCU-01",reason:"现场手动设为 22.5°C（剩 2h 18m 自动释放）"}]:[];const Ie=X?[{id:"cmd-1",at:"今日 12:15",source:"自动排程",device:"西侧办公区主照明",action:"调光 → 50%",status:"verified"},{id:"cmd-2",at:"今日 10:42",source:"条件联动",device:"东侧实验区 FCU-01",action:"节能设定 → 24.5°C",status:"overridden"},{id:"cmd-3",at:"今日 08:12",source:"自动排程",device:"当前楼层空调机组",action:"OSS 动态预冷启动",status:"verified"},{id:"cmd-4",at:"昨日 21:30",source:"自动排程",device:"西侧办公区 VAV-02",action:"夜间关停",status:"timeout"}]:[],se=X?[{id:"cbm-fcu-01",name:"FCU 滤网清洗与风机轴承检查",equipment:"东侧实验区 FCU-01",runtimeHours:482,thresholdHours:500,enabled:!0,lastReset:"2026-09-14（CMMS 关单自动重置）"},{id:"cbm-vav-02",name:"VAV 执行器行程标定与风阀巡检",equipment:"西侧办公区 VAV-02",runtimeHours:310,thresholdHours:600,enabled:!0,lastReset:"2026-10-02（CMMS 关单自动重置）"}]:[];let Y=[];function K(){return v?h.get(v)??[]:[]}function re(){return X?[{id:"sch-morning",name:"工作日早间预冷与公区启动",windowLabel:`周一至周五 ｜ ${I.calendar.workdayStart} – ${I.calendar.workdayEnd}（节假日跳过）`,scope:`${w} 全部空调与公区照明`,ossManaged:!0,startHour:8.5,endHour:18.5,enabled:!0},{id:"sch-noon",name:"午间办公区柔光节能（50%）",windowLabel:"周一至周五 ｜ 12:15 – 13:45",scope:`${w} 开放办公区照明`,ossManaged:!1,startHour:12.25,endHour:13.75,enabled:!0},{id:"sch-night",name:"夜间值守巡检与非必要回路关闭",windowLabel:`每日 ｜ ${I.calendar.nightGuardStart} – 次日 ${I.calendar.nightGuardEnd}`,scope:`${w} 非实验室区域`,ossManaged:!1,startHour:21.5,endHour:6.5,enabled:!0}]:[]}let Xe=[];async function ne(){const Ne=++Q,Te=[...c],Ee=f;pe=!0,G();let z=!1;const[U,D,P]=await Promise.all([Promise.allSettled(Te.map(R=>t.listScenes(R))),Ee?t.getRuntimeSettings(Ee).catch(()=>(z=!0,Go)):Promise.resolve(Go),Promise.allSettled(Te.map(R=>t.getFloorDevices(R)))]);if(de||Ne!==Q)return;be.clear();const x=[];Ee&&(D.projectId!==Ee||D.rules.some(R=>R.projectId!==Ee))&&(z=!0),Je=U.filter(R=>R.status==="rejected").length,z&&x.push("项目策略读取失败");const ee=new Map;U.forEach((R,we)=>{const m=Te[we];R.status==="fulfilled"&&a.scope.allowedZoneIds?.length&&P[we]?.status==="rejected"&&Je++,R.status==="rejected"&&x.push(`${p.floors.find(ve=>ve.id===m)?.name??m} 场景读取失败`);const F=P[we],ae=new Set(Ia(F?.status==="fulfilled"?F.value:[],m,a.scope).map(ve=>ve.id));if(R.status==="fulfilled")for(const ve of R.value)ve.floorId!==m||a.scope.allowedZoneIds?.length&&!ve.actions.every(st=>ae.has(st.deviceId))||ee.has(ve.id)||ee.set(ve.id,ve)}),g=Array.from(ee.values()),I=z?Go:D,ue=z?"":Ee,h.clear();const je=[];Te.forEach((R,we)=>{const m=P[we];m?.status!=="fulfilled"&&(be.add(R),x.push(`${p.floors.find(ae=>ae.id===R)?.name??R} 设备读取失败`));const F=m?.status==="fulfilled"?Ia(m.value,R,a.scope):[];h.set(R,F),je.push(...F)}),S=je,J=x.join("；"),(!v||!Te.includes(v))&&(v=b.defaultCreateFloorId);const Ve=K();Y=[Zo(Ve[0])],Xe=re(),pe=!1;for(const[R,we]of Pe)Te.includes(we.scene.floorId)?Re(R,we.scene.floorId,Ne):Pe.delete(R)}function Re(Ne,Te,Ee){const z=async U=>{const D=Pe.get(U);if(de||Ee!==Q||!D||D.scene.floorId!==Te)return;const P=++D.revision,x=()=>!de&&Ee===Q&&Pe.get(U)===D&&D.revision===P;try{const ee=await t.getControlBatch(U);if(!x())return;if(ee.batchId!==U)throw new Error("返回的回执批次不一致。");const je=rl(ee,D.scene),Ve=Ie.find(R=>R.batchId===U);Ve&&(Ve.status=je),le?.batchId===U&&(le=ee),je!=="pending"&&(Pe.delete(U),[...Pe.values()].some(R=>R.scene.floorId===Te)||($.get(Te)?.(),$.delete(Te),d.delete(Te)))}catch(ee){if(!x())return;Z=ee instanceof Error?ee.message:"回执读取失败。"}xe()};if(!$.has(Te)){const U=t.subscribeFloorEvents(Te,D=>{D.type==="control.receipt.updated"&&z(D.batchId)},()=>{d.delete(Te);for(const[D,P]of Pe)P.scene.floorId===Te&&z(D)},()=>{!de&&Ee===Q&&(d.add(Te),xe())});$.set(Te,U)}z(Ne)}await ne();function xe(){if(os(e,xe)||l&&s.deferWhileComposing(xe))return;const Ne=me.trim().toLowerCase(),Te=Ne?g.filter(m=>`${m.name} ${m.description}`.toLowerCase().includes(Ne)):g,Ee=I.rules.filter(m=>vd.has(m.category)),z=ge==="all"?Ee:ge==="cbm"?[]:Ee.filter(m=>m.category===ge),U=ge==="all"||ge==="cbm",D=ce==="issues"?Ie.filter(m=>m.status!=="verified"):Ie,P=Wo.find(m=>m.id===T)??Wo[1],x=a.scope.canControlDevices,ee=a.scope.canEditScenes,je=a.scope.canEditSettings,Ve=a.scope.activeOverrides.find(m=>m.module==="settings"&&m.status==="active");qa(e,"scenes",{scrollContext:[ie,o],body:`
          <div class="pacom-workspace-tools">
            ${s.render({placement:"content",tree:p,session:a,scope:o,isOpen:l})}
            <div class="pacom-workspace-actions">
              ${ie==="rules"?je?Ve?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>':""}
              ${X?`<button type="button" class="pacom-badge ${fe.length>0?"pacom-badge--warning":"pacom-badge--online"}" style="border:0; cursor:pointer; height:26px; padding:0 10px;" data-toggle-overrides="1" title="安全优先级：人工覆盖 > 快捷场景 > 条件联动 > 排程与节能">
                ${fe.length>0?`人工覆盖中：${fe.length} 台 ${Ce("chevron-down",12)}`:`全部自动托管 ${Ce("check",12)}`}
              </button>`:""}
              <button type="button" class="pacom-btn ${_?"pacom-btn--primary":""}" data-toggle-cmdlog="1">执行日志（${Ie.length}）</button>
              ${ie==="manual"?`<button class="pacom-btn pacom-btn--primary" data-toggle-create="1" ${ee?"":"disabled"}>${oe?"收起表单":"+ 新建场景"}</button>`:ie==="schedule_oss"?'<button class="pacom-btn" data-go-settings="1">调整工作日历 →</button>':""}
            </div>
        ${W?`
            <div class="pacom-briefing-pop" style="width:380px;" role="dialog" aria-label="人工覆盖设备管理">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <div>
                  <strong role="heading" aria-level="2" style="font-size:14px;">人工覆盖中设备<span class="pacom-heading-count">（${fe.length}）</span></strong>
                  <div class="pacom-row-sub">自动排程与节能策略已暂停，释放后恢复托管</div>
                </div>
                <button type="button" class="pacom-drawer-close" data-toggle-overrides="1" aria-label="关闭">${Ce("x",16)}</button>
              </div>
              ${fe.length===0?'<div class="pacom-info-banner">当前无人工覆盖设备，所有可控设备均按自动策略运行。</div>':fe.map(m=>`
                        <div class="pacom-receipt-item">
                          <div>
                            <div style="font-weight:500; font-size:13px;">${n(m.name)}</div>
                            <div class="pacom-row-sub">${n(m.reason)}</div>
                          </div>
                          <button type="button" class="pacom-btn" data-release-one="${n(m.id)}" ${x?"":"disabled"}>恢复自动</button>
                        </div>`).join("")}
              ${fe.length>0?`<button type="button" class="pacom-btn pacom-btn--primary" data-release-all-overrides="1" ${x?"":"disabled"}>一键全部恢复自动策略</button>`:""}
            </div>`:""}

          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="场景分类">
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${ie==="manual"}" data-scene-tab="manual">快捷场景${Je===0?`（${g.length}）`:Je<c.length?`（已读 ${g.length}）`:""}</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${ie==="schedule_oss"}" data-scene-tab="schedule_oss">排程与节能</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${ie==="rules"}" data-scene-tab="rules">条件联动（${Ee.length+se.length}）</button>
          </nav>

        ${_?`
            <aside class="pacom-drawer-side" role="dialog" aria-label="策略指令执行流水">
              <div style="padding:14px 18px; border-bottom:var(--hw) solid var(--pacom-border-subtle); display:flex; justify-content:space-between; align-items:center; gap:8px;">
                <div>
                  <strong role="heading" aria-level="2" style="font-size:15px;">策略执行日志（Viewing Commands）</strong>
                  <div class="pacom-row-sub">自动排程、联动与场景下发的实时回读流水</div>
                </div>
                <button type="button" class="pacom-drawer-close" data-toggle-cmdlog="1" aria-label="关闭执行日志">${Ce("x",16)}</button>
              </div>
              <div style="padding:10px 18px; border-bottom:var(--hw) solid var(--pacom-border-subtle); display:flex; justify-content:space-between; align-items:center;">
                <div class="pacom-tabs" role="group" aria-label="场景日志筛选">
                  <button class="pacom-tab" aria-pressed="${ce==="all"}" data-log-filter="all">全部（${Ie.length}）</button>
                  <button class="pacom-tab" aria-pressed="${ce==="issues"}" data-log-filter="issues">异常与被覆盖</button>
                </div>
                <span class="pacom-row-sub">共 ${D.length} 条</span>
              </div>
              ${!X&&!D.length?'<p class="pacom-row-sub">本次访问尚无符合条件的执行记录。</p>':""}
              <div style="flex:1; overflow-y:auto; padding:12px 18px; display:flex; flex-direction:column; gap:8px;">
                ${D.map(m=>`
                    <div class="pacom-receipt-item" style="align-items:flex-start;">
                      <div style="display:flex; flex-direction:column; gap:2px;">
                        <div style="display:flex; align-items:center; gap:6px;">
                          <strong style="font-size:13px;">${n(m.device)}</strong>
                          <span class="pacom-badge pacom-badge--neutral">${n(m.source)}</span>
                        </div>
                        <span class="pacom-row-sub">${n(m.action)} ｜ ${n(m.at)}</span>
                      </div>
                      <span class="pacom-badge ${m.status==="verified"?"pacom-badge--online":m.status==="pending"?"pacom-badge--accent":m.status==="overridden"?"pacom-badge--warning":"pacom-badge--critical"}">
                        ${m.status==="verified"?"回读确认":m.status==="pending"?"等待回读":m.status==="overridden"?"覆盖跳过":"执行异常/超时"}
                      </span>
                    </div>`).join("")}
              </div>
            </aside>`:""}

        <div class="pacom-content-page">
          ${q?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${n(q)}</span></div>`:""}
          ${d.size?'<div class="pacom-alert-banner" role="status">场景回执连接已中断，重连后核对未完成的设备。</div>':""}
          ${J?`<div class="pacom-alert-banner" role="status">${n(J)} <button class="pacom-btn" data-retry-scenes>重新读取</button></div>`:""}
          ${Z?`<div class="pacom-alert-banner">${n(Z)}</div>`:""}

          ${ie==="manual"?`
              ${le?`
                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <div style="display:flex; align-items:center; gap:8px;">
                        <h2 class="pacom-section-title">最近执行逐设备回执</h2>
                        <span class="pacom-badge pacom-badge--accent">批次 ${n(le.batchId)}</span>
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
                            ${le.receipts.map(m=>`
                                <tr>
                                  <td><code style="font-size:12px;">${n(m.deviceId)}</code></td>
                                  <td>${n(m.command)}</td>
                                  <td>${n(String(m.targetValue))}${m.errorMessage?`<div class="pacom-row-sub" style="color:var(--pacom-status-critical);">${n(m.errorMessage)}</div>`:""}</td>
                                  <td>
                                    <span class="pacom-badge ${m.status==="verified_success"?"pacom-badge--online":m.status==="timeout"?"pacom-badge--critical":"pacom-badge--accent"}">${n(m.status)}</span>
                                  </td>
                                </tr>`).join("")}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </section>`:""}

              ${oe?(()=>{const m=K();return`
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
                              <select class="pacom-select" name="createFloorId" data-create-floor aria-label="目标楼层" ${pe?"disabled":""}>
                                <option value="" disabled ${v?"":"selected"}>选择目标楼层</option>
                                ${c.map(F=>`<option value="${n(F)}" ${F===v?"selected":""}>${n($d(p,F))}</option>`).join("")}
                              </select>
                            </div>
                          </div>`:""}
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">场景名称与说明</span>
                          <span class="pacom-setting-desc">例如「实验区午休调光」「重要来访接待模式」</span>
                        </div>
                        <div class="pacom-setting-control" style="width:min(460px,100%); gap:8px;">
                          <input class="pacom-input" name="name" value="${n(ze)}" placeholder="场景名称" required />
                          <input class="pacom-input" name="description" value="${n(He)}" placeholder="联动效果说明" required />
                        </div>
                      </div>
                      <div class="pacom-setting-row" style="flex-direction:column; align-items:stretch; gap:8px;">
                        <div style="display:flex; justify-content:space-between; align-items:center;">
                          <span class="pacom-setting-title">联动动作列表（${Y.length} 条）</span>
                          <button type="button" class="pacom-btn" data-add-draft-action="1" ${pe||m.length===0?"disabled":""}>+ 添加动作行</button>
                        </div>
                        ${m.length===0?'<div class="pacom-info-banner">当前目标楼层暂无可控设备，无法添加场景动作。</div>':Y.map((F,ae)=>{const ve=m.find(mt=>mt.id===F.deviceId)??m[0],st=pr(ve);return`
                            <div class="pacom-scene-action-fields">
                              <select class="pacom-select" name="draftDevice-${ae}" data-draft-dev="${ae}" aria-label="目标设备" ${pe?"disabled":""}>
                                ${m.map(mt=>`<option value="${n(mt.id)}" ${mt.id===F.deviceId?"selected":""}>${n(mt.name)}</option>`).join("")}
                              </select>
                              <select class="pacom-select" name="draftCommand-${ae}" data-draft-cmd="${ae}" aria-label="执行指令" ${pe?"disabled":""}>
                                ${st.map(mt=>`<option value="${mt.value}" ${F.command===mt.value?"selected":""}>${n(mt.label)}</option>`).join("")}
                              </select>
                              <input class="pacom-input" name="draftTargetValue-${ae}" data-draft-val="${ae}" value="${n(F.targetValue)}" placeholder="目标值" aria-label="目标值" ${pe?"disabled":""} />
                              <button type="button" class="pacom-btn pacom-btn--ghost" data-del-draft-action="${ae}" ${Y.length<=1?"disabled":""}>移除</button>
                            </div>`}).join("")}
                      </div>
                      <div class="pacom-setting-row" style="justify-content:flex-end;">
                        <button class="pacom-btn" type="button" data-toggle-create="1">取消</button>
                        <button class="pacom-btn pacom-btn--primary" type="submit" ${!ee||pe||!v||m.length===0?"disabled":""}>保存场景</button>
                      </div>
                    </form>
                  </section>`})():""}

              <div class="pacom-table-toolbar" style="padding:0; border:0;">
                <input class="pacom-input" name="sceneSearch" style="max-width:300px;" data-scene-search placeholder="搜索快捷场景名称或说明…" value="${n(me)}" aria-label="搜索快捷场景" />
                <span class="pacom-row-sub">${Je?"已读取的场景":`共 ${Te.length} 个一键场景`}</span>
              </div>

              <div class="pacom-scene-grid">
                ${Te.length===0?`<div class="pacom-card" style="grid-column:1/-1;"><div class="pacom-empty-state"><strong>${Je?"当前范围的场景尚未读全":"暂无匹配场景"}</strong><span>可清空搜索条件或点击右上角新建快捷场景。</span></div></div>`:Te.map(m=>{const F=gd(m),ae=m.actions.slice(0,3).map(ve=>{const st=S.find(it=>it.id===ve.deviceId)?.name.replace(/^东侧实验区\s*|^西侧办公区\s*/,"")??ve.deviceId,mt=ve.command==="lighting.dimming"?`亮度 ${ve.targetValue}%`:ve.command==="hvac.setpoint"?`设温 ${ve.targetValue}°C`:ve.targetValue?"开启":"关闭";return`<span class="pacom-badge pacom-badge--neutral">${n(st)} → ${n(mt)}</span>`}).join("");return`
                            <section class="pacom-card" style="gap:10px;">
                              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                                <strong role="heading" aria-level="2" style="font-size:15px;">${n(m.name)}</strong>
                                <div style="display:flex; gap:4px; flex-wrap:wrap;">
                                  ${F.map(ve=>`<span class="pacom-badge pacom-badge--accent">${n(ve)}</span>`).join("")}
                                  <span class="pacom-badge pacom-badge--neutral">${m.actions.length} 动作</span>
                                </div>
                              </div>
                              <p style="margin:0; font-size:13px; color:var(--pacom-text-secondary); line-height:20px;">${n(m.description)}</p>
                              <div style="display:flex; gap:6px; flex-wrap:wrap;">${ae}</div>
                              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle); margin-top:auto;">
                                <div class="pacom-row-sub">
                                  最近执行：${n(m.lastExecutedAt?m.lastExecutedAt.slice(5,16).replace("T"," "):"尚未执行")}
                                </div>
                                <button class="pacom-btn pacom-btn--primary" data-exec-scene="${n(m.id)}" ${x?"":"disabled"}>一键执行</button>
                              </div>
                            </section>`}).join("")}
              </div>`:ie==="schedule_oss"?X?`
                <div class="pacom-kpi-strip pacom-kpi-strip--3" role="region" aria-label="优化启停运行状态">
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">当前优化启停模式</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${P.title}</div>
                    <span class="pacom-kpi-delta">${P.estSaving}</span>
                  </div>
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">明日预测预启动时刻</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${P.predictedStart}</div>
                    <span class="pacom-kpi-delta">结合室外气象与热惯性动态计算</span>
                  </div>
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">本周累计节省运行工时</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${P.savedHours}</div>
                    <span class="pacom-kpi-delta">当前人工覆盖挂起：${fe.length} 台</span>
                  </div>
                </div>

                <section class="pacom-section">
                  <div class="pacom-section-head">
                    <h2 class="pacom-section-title">智能启停节能策略（OSS）</h2>
                    <span class="pacom-row-sub">作用于下方标记为「OSS 托管」的排程</span>
                  </div>
                  <div class="pacom-mode-grid">
                    ${Wo.map(m=>`
                      <button type="button" class="pacom-mode-card" aria-pressed="${T===m.id}" data-oss-mode="${m.id}" ${x?"":"disabled"}>
                        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                          <strong role="heading" aria-level="3" style="font-size:15px;">${m.title}</strong>
                          <span class="pacom-badge ${T===m.id?"pacom-badge--online":"pacom-badge--neutral"}">${T===m.id?"当前生效":m.badge}</span>
                        </div>
                        <span class="pacom-setting-desc">${m.desc}</span>
                        <span class="pacom-row-sub" style="margin-top:4px; color:var(--pacom-text-primary); font-weight:500;">${m.estSaving}</span>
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
                          ${Xe.map(m=>`
                              <tr>
                                <td>
                                  <div style="font-weight:500; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                    <span>${n(m.name)}</span>
                                    ${m.ossManaged?'<span class="pacom-badge pacom-badge--accent">OSS 托管</span>':""}
                                  </div>
                                  <div class="pacom-row-sub">${n(m.windowLabel)}</div>
                                </td>
                                <td>${bd(m.startHour,m.endHour,m.enabled)}</td>
                                <td><span class="pacom-row-sub">${n(m.scope)}</span></td>
                                <td>
                                  <div style="display:flex; justify-content:flex-end; align-items:center; gap:8px;">
                                    <span class="pacom-row-sub">${m.enabled?"已启用":"已暂停"}</span>
                                    <button
                                      type="button"
                                      class="pacom-switch"
                                      role="switch"
                                      aria-checked="${m.enabled}"
                                      aria-label="切换排程 ${n(m.name)}"
                                      data-toggle-schedule="${n(m.id)}"
                                      ${x?"":"disabled"}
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
                      ${["all","lighting","hvac","alarm_rules","cbm"].map(m=>{const F=m==="all"?"全部":il[m]??m,ae=m==="all"?Ee.length+se.length:m==="cbm"?se.length:Ee.filter(ve=>ve.category===m).length;return`
                            <button type="button" class="pacom-tab" aria-pressed="${ge===m}" data-rule-cat="${m}">
                              <span>${F}</span><span class="pacom-count-num">${ae}</span>
                            </button>`}).join("")}
                    </div>
                  </div>
                  <div class="pacom-settings-card">
                    ${z.map(m=>{const F=C===m.id;return`
                          <div class="pacom-setting-row" style="flex-direction:column; align-items:stretch; gap:10px;">
                            <div style="display:flex; align-items:center; justify-content:space-between; gap:16px; flex-wrap:wrap;">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">
                                  <span class="pacom-badge pacom-badge--accent">${n(il[m.category]??m.category)}</span>
                                  <span>${n(m.name)}</span>
                                  <span class="pacom-badge pacom-badge--neutral">v${m.version}</span>
                                </span>
                                <span class="pacom-setting-desc">${n(m.summary)} ｜ 范围：${n(m.scopeLabel)} ｜ 回执：${n(m.receiptSummary??"暂无回执")}</span>
                              </div>
                              <div class="pacom-setting-control">
                                <button type="button" class="pacom-btn pacom-btn--ghost" data-expand-rule="${n(m.id)}">${F?"收起逻辑":"查看逻辑"}</button>
                                <span class="pacom-row-sub">${m.enabled?"已启用":"已停用"}</span>
                                <button
                                  type="button"
                                  class="pacom-switch"
                                  role="switch"
                                  aria-checked="${m.enabled?"true":"false"}"
                                  aria-label="切换 ${n(m.name)}"
                                  data-toggle-strategy-rule="${n(m.id)}"
                                  data-rule-ver="${m.version}"
                                  data-rule-next="${!m.enabled}"
                                  ${je?"":"disabled"}
                                >
                                  <span class="pacom-switch-thumb"></span>
                                </button>
                              </div>
                            </div>
                            ${F?`
                                <div class="pacom-control-box" style="gap:6px; font-size:12px;">
                                  ${X?`<div><strong>IF 触发条件：</strong>${m.category==="hvac"?"室外气象/室内 CO₂ 连续 10 分钟超出舒适基线":m.category==="lighting"?"功能区连续 15 分钟无人占用且照度 > 350 lx":"监测点连续 3 个心跳周期越限或断流"}</div>
                                  <div><strong>THEN 执行动作：</strong>自动下发边界内节能指令并等待网关逐设备回读（人工覆盖状态自动跳过）</div>`:`<div>${n(m.summary)}</div>`}
                                  <div class="pacom-row-sub">作用范围：${n(m.scopeLabel)} ｜ 当前版本：v${m.version} ｜ 最近同步：${n(m.receiptSummary??"暂无回执")}</div>
                                </div>`:""}
                          </div>`}).join("")}
                    ${U?se.map(m=>{const F=Math.min(100,Math.round(m.runtimeHours/m.thresholdHours*100));return`
                                <div class="pacom-setting-row">
                                  <div class="pacom-setting-meta" style="gap:6px;">
                                    <span class="pacom-setting-title">
                                      <span class="pacom-badge pacom-badge--online">工时维保 CBM</span>
                                      <span>${n(m.name)}</span>
                                      <span class="pacom-badge ${F>=90?"pacom-badge--warning":"pacom-badge--neutral"}">${m.runtimeHours} / ${m.thresholdHours} h（${F}%）</span>
                                    </span>
                                    <div class="pacom-progress-track" style="max-width:340px;">
                                      <div class="pacom-progress-fill" style="width:${F}%; background:${F>=90?"var(--pacom-status-warning)":"var(--pacom-status-online)"};"></div>
                                    </div>
                                    <span class="pacom-setting-desc">绑定设备：${n(m.equipment)} ｜ 上次重置：${n(m.lastReset)}</span>
                                  </div>
                                  <div class="pacom-setting-control">
                                    <span class="pacom-row-sub">${m.enabled?"监测中":"已停用"}</span>
                                    <button type="button" class="pacom-switch" role="switch" aria-checked="${m.enabled}" data-toggle-cbm="${n(m.id)}" aria-label="切换 ${n(m.name)}" ${je?"":"disabled"}>
                                      <span class="pacom-switch-thumb"></span>
                                    </button>
                                  </div>
                                </div>`}).join(""):""}
                  </div>
                </section>`}
        </div>
    `}),s.bind(e,{onToggle:()=>{l=!l,xe(),l&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{l=!1},onPick:m=>{o=m,l=!1,b=cl(p,m),f=b.projectId,c=b.scopeFloorIds,v=b.defaultCreateFloorId,w=b.scopeLabel,le=null,X||(Ie.length=0),Pe.clear(),J="",q="",Z="",pe=!0,xe(),ne().then(()=>xe())}}),e.querySelectorAll("[data-scene-tab]").forEach(m=>{m.addEventListener("click",()=>{ie=m.dataset.sceneTab??"manual",q="",xe()})}),e.querySelectorAll("[data-toggle-overrides]").forEach(m=>{m.addEventListener("click",()=>{W=!W,xe()})}),e.querySelector("[data-release-all-overrides]")?.addEventListener("click",()=>{x&&(fe=[],q="已释放全部人工覆盖设备，自动节能策略已恢复托管。",xe())}),e.querySelectorAll("[data-release-one]").forEach(m=>{m.addEventListener("click",()=>{if(!x)return;const F=m.dataset.releaseOne;fe=fe.filter(ae=>ae.id!==F),q="已恢复该设备的自动策略托管。",xe()})}),e.querySelectorAll("[data-toggle-cmdlog]").forEach(m=>{m.addEventListener("click",()=>{_=!_,xe()})}),e.querySelectorAll("[data-log-filter]").forEach(m=>{m.addEventListener("click",()=>{ce=m.dataset.logFilter??"all",xe()})}),e.querySelector("[data-close-batch]")?.addEventListener("click",()=>{le=null,xe()}),e.querySelector("[data-go-settings]")?.addEventListener("click",()=>{window.location.hash="#settings"}),e.querySelectorAll("[data-oss-mode]").forEach(m=>{m.addEventListener("click",()=>{if(!x)return;const F=m.dataset.ossMode;if(!F)return;T=F;const ae=Wo.find(ve=>ve.id===F);q=`已切换至「${ae?.title??F}」模式（明日预测启动 ${ae?.predictedStart??""}）。`,xe()})}),e.querySelectorAll("[data-toggle-schedule]").forEach(m=>{m.addEventListener("click",()=>{if(!x)return;const F=m.dataset.toggleSchedule,ae=Xe.find(ve=>ve.id===F);ae&&(ae.enabled=!ae.enabled,q=`排程「${ae.name}」已${ae.enabled?"恢复启用":"临时暂停"}。`,xe())})}),e.querySelectorAll("[data-rule-cat]").forEach(m=>{m.addEventListener("click",()=>{ge=m.dataset.ruleCat??"all",xe()})}),e.querySelectorAll("[data-expand-rule]").forEach(m=>{m.addEventListener("click",()=>{const F=m.dataset.expandRule??null;C=C===F?null:F,xe()})}),e.querySelectorAll("[data-toggle-cbm]").forEach(m=>{m.addEventListener("click",()=>{if(!je)return;const F=se.find(ae=>ae.id===m.dataset.toggleCbm);F&&(F.enabled=!F.enabled,q=`工时维保规则「${F.name}」已${F.enabled?"启用":"停用"}。`,xe())})}),e.querySelectorAll("[data-toggle-strategy-rule]").forEach(m=>{m.addEventListener("click",async()=>{const F=f,ae=Q,ve=m.dataset.toggleStrategyRule,st=I.rules.find(mt=>mt.id===ve&&mt.projectId===F);if(!(!je||!st||pe||ue!==F||o.level==="all-projects")){Z="";try{if(await t.toggleRuntimeRule(st.id,m.dataset.ruleNext==="true",st.version),de||ae!==Q)return;const mt=await t.getRuntimeSettings(F);if(de||ae!==Q)return;if(mt.projectId!==F||mt.rules.some(it=>it.projectId!==F))throw new Error("返回的规则范围与当前项目不一致。");I=mt,q="条件联动规则已更新。"}catch(mt){if(de||ae!==Q)return;Z=mt instanceof Error?mt.message:String(mt)}xe()}})}),e.querySelectorAll("[data-toggle-create]").forEach(m=>{m.addEventListener("click",()=>{!ee&&!oe||(oe=!oe,xe())})}),e.querySelector("[data-create-floor]")?.addEventListener("change",m=>{const F=m.currentTarget.value;if(c.includes(F)){v=F;const ae=K();Y=[Zo(ae[0])],Z="",xe()}});const R=e.querySelector('[data-role="new-scene-form"]');R?.querySelector('input[name="name"]')?.addEventListener("input",m=>{ze=m.currentTarget.value}),R?.querySelector('input[name="description"]')?.addEventListener("input",m=>{He=m.currentTarget.value}),e.querySelector("[data-add-draft-action]")?.addEventListener("click",()=>{if(!ee||pe)return;const m=K();Y.push(Zo(m[0])),xe()}),e.querySelectorAll("[data-del-draft-action]").forEach(m=>{m.addEventListener("click",()=>{if(!ee)return;const F=Number(m.dataset.delDraftAction);Y.length>1&&(Y.splice(F,1),xe())})}),e.querySelectorAll("[data-draft-dev]").forEach(m=>{m.addEventListener("change",()=>{if(!ee)return;const F=Y[Number(m.dataset.draftDev)];if(!F)return;F.deviceId=m.value;const ae=K().find(ve=>ve.id===m.value);if(ae&&!ll(ae,F.command).ok){const ve=Zo(ae);F.command=ve.command,F.targetValue=ve.targetValue}xe()})}),e.querySelectorAll("[data-draft-cmd]").forEach(m=>{m.addEventListener("change",()=>{if(!ee)return;const F=Y[Number(m.dataset.draftCmd)];F&&(F.command=m.value)})}),e.querySelectorAll("[data-draft-val]").forEach(m=>{m.addEventListener("change",()=>{if(!ee)return;const F=Y[Number(m.dataset.draftVal)];F&&(F.targetValue=m.value)})});const we=e.querySelector("[data-scene-search]");Pa(we,m=>{const F=m.currentTarget,ae=F.selectionStart??F.value.length;me=F.value,xe();const ve=e.querySelector("[data-scene-search]");ve&&(ve.focus(),ve.setSelectionRange(ae,ae))}),e.querySelector("[data-retry-scenes]")?.addEventListener("click",()=>void ne().then(xe)),e.querySelectorAll("[data-exec-scene]").forEach(m=>{m.addEventListener("click",async()=>{if(!x)return;Z="";const F=g.find(ve=>ve.id===m.dataset.execScene),ae=Q;try{if(!F||pe||be.has(F.floorId)||m.disabled)return;m.disabled=!0;const ve=await t.executeScene(F.id);if(de||ae!==Q)return;const st=rl(ve,F);st==="pending"&&(Pe.set(ve.batchId,{scene:F,revision:0}),Re(ve.batchId,F.floorId,ae)),le=ve,F.lastExecutedAt=ve.createdAt,Ie.unshift({id:`cmd-${Date.now()}`,batchId:le.batchId,at:"刚刚",source:"快捷场景",device:F?.name??"快捷场景",action:`${le.receipts.length} 台设备联动下发`,status:st}),xe()}catch(ve){if(de||ae!==Q)return;Z=ve instanceof Error?ve.message:String(ve),xe()}})}),e.querySelector('[data-role="new-scene-form"]')?.addEventListener("submit",async m=>{if(m.preventDefault(),!ee||pe)return;const F=new FormData(m.currentTarget);ze=String(F.get("name")??ze),He=String(F.get("description")??He),Z="";const ae=v,ve=ae?wd(p,ae):"";if(!ve||!ae||!c.includes(ae)){Z="当前无可用的已授权项目或楼层，无法创建场景。",xe();return}const st=K(),mt=[];for(let it=0;it<Y.length;it++){const Ye=Y[it];if(!Ye.deviceId){Z=`第 ${it+1} 条动作未选择有效目标设备。`,xe();return}const Ze=st.find(Ae=>Ae.id===Ye.deviceId);if(!Ze||Ze.floorId&&Ze.floorId!==ae){Z=`第 ${it+1} 条动作的目标设备不属于当前目标楼层，请重新选择。`,xe();return}const tt=ll(Ze,Ye.command);if(!tt.ok){Z=`第 ${it+1} 条动作指令与设备能力不匹配：${tt.error}`,xe();return}const We=yd(Ye.command,Ye.targetValue);if(!We.ok){Z=`第 ${it+1} 条动作参数无效：${We.error}`,xe();return}mt.push({deviceId:Ye.deviceId,command:Ye.command,targetValue:We.value})}try{await t.createScene({projectId:ve,floorId:ae,name:ze,description:He,actions:mt}),ze="",He="",await ne(),oe=!1,q=`快捷场景已保存（共绑定 ${mt.length} 条联动动作）。`,xe()}catch(it){Z=it instanceof Error?it.message:String(it),xe()}})}xe();const Ge=()=>{de||(de=!0,window.removeEventListener("hashchange",Ge),Q+=1,G())};return window.addEventListener("hashchange",Ge,{once:!0}),Ge}function xd(e){return`<section class="pacom-settings-card pacom-project-directory" aria-label="可访问项目">
    <h3 class="pacom-section-title">项目 <span>${e.projects.length}</span></h3>
    ${e.projects.map(t=>{const a=e.buildings.filter(o=>o.projectId===t.id);return`<button type="button" class="pacom-project-directory-row" data-global-space-pick="project:${n(t.id)}">
        <span><strong>${n(t.name)}</strong><small>${n([...new Set([t.province,t.city].filter(Boolean))].join(""))}</small></span>
        <span>${a.length} 栋可见楼宇 ${Ce("chevron-right",16)}</span></button>`}).join("")}
  </section>`}const dl={calendar:{label:"工作时间",icon:"calendar",subtitle:"配置工作日作息时段、夜间值守窗口、法定节假日跳过与特殊例外日期。"},energy_weather:{label:"能耗计费",icon:"zap",subtitle:"维护室外气象数据源、计费与能效面积、电价计费模式及区域电网碳排放因子。"},guardrails:{label:"控制参数",icon:"shield-check",subtitle:"设定空调温区安全限值、人工覆盖自动释放时长、指令回读超时及默认参数模板。"},notifications:{label:"消息通知",icon:"bell",subtitle:"管理每日晨间简报、夜间静默免打扰、按工作组分流推送及超时自动派单规则。"}};function co(e,t){return e.length===0?'<div class="pacom-empty-state"><strong>暂无关联策略项</strong><span>当前分类下尚未绑定后台规则。</span></div>':e.map(a=>`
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
      </div>`).join("")}async function kd(e,t,a){let o="calendar",s=on();const l=Kn();let i=!1;const p=Na(await t.getSpatialTree(),a.scope);function b(ce){return ce.level!=="all-projects"&&p.projects.some(C=>C.id===ce.projectId)?ce.projectId:""}function f(ce=""){return{projectId:ce,calendar:{projectId:ce,version:1,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:""},rules:[]}}function c(ce){const C=p.projects.find(Je=>Je.id===ce)?.name??"当前项目",Z=p.buildings.filter(Je=>Je.projectId===ce)[0],X=Z?p.floors.find(Je=>Je.buildingId===Z.id):void 0,be=Z?`${C} / ${Z.name}`:C,Pe=Z&&X?`${Z.name} ${X.name}`:be;return[{id:"nr-1",groupName:"暖通运维组",scope:be,severity:"严重与重要",channels:"短信 + 站内",enabled:!0},{id:"nr-2",groupName:"强电照明组",scope:Pe,severity:"仅严重告警",channels:"站内 + 邮件",enabled:!0},{id:"nr-3",groupName:"园区物业值班组",scope:`${C}（全项目）`,severity:"全部告警",channels:"站内横幅",enabled:!0}]}let v=b(s),w="",g=0,I=!1,S="",h=f(""),d=h.calendar.workdayStart,$=h.calendar.workdayEnd,G=!0,Q=[];const de=[{id:"sd-1",date:"2026-11-28",label:"实验室周末科研加班",mode:"保持工作日工况"}];let pe="flat";const ue=t.mode!=="demo",ie={weatherSource:"regional_station",billingArea:"34656.3",tariffYuan:"0.86",tariffPeak:"1.18",tariffFlat:"0.78",tariffValley:"0.36",carbonFactor:"0.5271"},T={minTemp:"20",maxTemp:"27",overrideAutoRelease:"4h",readbackTimeoutSec:"10"},ge={enabled:!0,delayMin:"15",defaultGroup:"暖通运维组",deduplicate:!0},le={dailyDigest:!0,dailyDigestTime:"08:30",quietHours:!0};let me=c(v),oe="",ze="";async function He(ce,C=!0){const q=++g;if(v=ce,w="",I=!!ce,S="",Q=[],oe="",ze="",me=c(ce),!ce){h=f(""),d=h.calendar.workdayStart,$=h.calendar.workdayEnd,I=!1,_();return}C&&_();try{const Z=await t.getRuntimeSettings(ce);if(q!==g||v!==ce)return;h={...Z,projectId:ce,calendar:{...Z.calendar,projectId:ce}},w=ce,d=h.calendar.workdayStart,$=h.calendar.workdayEnd,I=!1,_()}catch(Z){if(q!==g||v!==ce)return;const X=ga(Z);w="",h=f(""),I=!1,S=X.status==="forbidden"?"当前账号无权查看该项目运行设置（403）":`运行设置加载失败：${X.detail}`,_()}}function W(){return`
      <nav class="pacom-unified-rail" aria-label="运行设置菜单">
          ${["calendar","energy_weather","guardrails","notifications"].map(C=>{const q=dl[C];return`
                <button type="button" class="pacom-unified-item" aria-current="${o===C}" data-stab="${C}">
                  ${Ce(q.icon,16)}
                  <span>${q.label}</span>
                </button>`}).join("")}
      </nav>
    `}function _(){if(i&&l.deferWhileComposing(_))return;const ce=!!v&&!I&&!S&&w===v&&h.projectId===v,C=a.scope.canEditSettings&&ce,q=a.scope.activeOverrides.find(J=>J.module==="settings"&&J.status==="active"),Z=p.projects.find(J=>J.id===v)?.name??"当前项目",X=ce?h.rules.filter(J=>J.category==="weather_area"):[],be=ce?h.rules.filter(J=>J.category==="metering_carbon"):[],Pe=ce?h.rules.filter(J=>J.category==="templates"):[],Je=dl[o];qa(e,"settings",{scrollContext:[o,v,s],menu:W(),status:I?'<span class="pacom-badge pacom-badge--neutral">正在加载…</span>':a.scope.canEditSettings?q?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>',body:`
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head">
                <h2 class="pacom-unified-title">${Je.label}</h2>
                <p class="pacom-unified-subtitle">${Je.subtitle}</p>
              </div>
              ${l.render({placement:"content",tree:p,session:a,scope:s,maxGranularity:"project",isOpen:i})}
              ${q?`<div class="pacom-banner pacom-banner--ok">
                      <div class="pacom-banner-text">
                        <span class="pacom-banner-title">临时提权生效中（运行设置 ｜ ${q.durationHours}h）</span>
                        <span class="pacom-banner-sub">审批人：${n(q.approvedBy)} ｜ 到期自动收回：${n(q.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${n(q.reason)}</span>
                      </div>
                    </div>`:""}
              ${oe?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${n(oe)}</span></div>`:""}
              ${S?`<div class="pacom-alert-banner">${n(S)}</div>`:""}
              ${ze?`<div class="pacom-alert-banner">${n(ze)}</div>`:""}

              ${v?o==="calendar"?`
                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">工作时间与夜间值守基准</h2>
                      <span class="pacom-badge pacom-badge--neutral">${ce?`版本 v${h.calendar.version}`:I?"加载中…":"未就绪"}</span>
                    </div>
                    <div class="pacom-settings-card">
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">工作日上班 / 下班时间</span>
                          <span class="pacom-setting-desc">驱动「场景 → 排程与节能」早间预冷及公区照明启停；晚于 21:30 将自动提示交叠冲突</span>
                        </div>
                        <div class="pacom-setting-control">
                          <input class="pacom-input" name="calWorkdayStart" style="width:116px;" type="time" data-cal-start value="${n(d)}" aria-label="工作日上班时间" ${C?"":"disabled"} />
                          <span class="pacom-row-sub">至</span>
                          <input class="pacom-input" name="calWorkdayEnd" style="width:116px;" type="time" data-cal-end value="${n($)}" aria-label="工作日下班时间" ${C?"":"disabled"} />
                        </div>
                      </div>
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">夜间值守巡检窗口（服务端下发）</span>
                          <span class="pacom-setting-desc">当前日历接口仅保存工作日起止时间，夜间值守窗口按服务端回读展示。</span>
                        </div>
                        <div class="pacom-setting-control">
                          <input class="pacom-input" name="calNightGuardStart" style="width:116px;" type="time" data-night-start value="${n(h.calendar.nightGuardStart)}" aria-label="夜间值守开始" disabled />
                          <span class="pacom-row-sub">至次日</span>
                          <input class="pacom-input" name="calNightGuardEnd" style="width:116px;" type="time" data-night-end value="${n(h.calendar.nightGuardEnd)}" aria-label="夜间值守结束" disabled />
                        </div>
                      </div>
${ue?'<div class="pacom-row-sub">节假日与例外日期尚未接入。</div>':`                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">自动跳过中国法定节假日</span>
                          <span class="pacom-setting-desc">节假日期间自动挂起工作日早间启动排程，避免无人空转耗能</span>
                        </div>
                        <div class="pacom-setting-control">
                          <span class="pacom-row-sub">${G?"已开启":"已关闭"}</span>
                          <button type="button" class="pacom-switch" role="switch" aria-checked="${G}" data-toggle-holiday="1" aria-label="自动跳过法定节假日" ${C?"":"disabled"}>
                            <span class="pacom-switch-thumb"></span>
                          </button>
                        </div>
                      </div>
`}
                      <div class="pacom-setting-row" style="justify-content:flex-end;">
                        <button class="pacom-btn" data-preview-impact="1" ${ce?"":"disabled"}>预览受影响规则</button>
                        <button class="pacom-btn pacom-btn--primary" data-save-cal="1" ${C?"":"disabled"}>保存并校验版本</button>
                      </div>
                    </div>
                  </section>

${ue?"":`                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">特殊例外日期（加班 / 接待覆盖默认日历）</h2>
                      <span class="pacom-row-sub">共 ${de.length} 条</span>
                    </div>
                    <div class="pacom-settings-card">
                      ${de.map(J=>`
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title"><span>${n(J.date)}</span><span class="pacom-badge pacom-badge--accent">${n(J.mode)}</span></span>
                              <span class="pacom-setting-desc">${n(J.label)}</span>
                            </div>
                            <button type="button" class="pacom-btn pacom-btn--ghost" data-del-sd="${n(J.id)}" ${C?"":"disabled"}>移除</button>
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

                  ${Q.length>0?`
                      <section class="pacom-section">
                        <div class="pacom-section-head">
                          <h2 class="pacom-section-title">受影响的定时与夜间规则预览</h2>
                          <span class="pacom-row-sub">共 ${Q.length} 条</span>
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
                                ${Q.map(J=>`
                                    <tr>
                                      <td>
                                        <div style="font-weight:450;">${n(J.ruleName)}</div>
                                        ${J.conflictWarning?`<div class="pacom-row-sub" style="color:var(--pacom-status-critical);">${n(J.conflictWarning)}</div>`:""}
                                      </td>
                                      <td>${n(J.beforeWindow)}</td>
                                      <td><strong>${n(J.afterWindow)}</strong></td>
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
                      </section>`:""}`:ue?`<section class="pacom-section"><p class="pacom-empty-state" role="status">${o==="energy_weather"?"计费、气象基准参数尚未接入。":o==="guardrails"?"控制保护参数尚未接入。":"通知路由尚未接入。"}</p>${o==="energy_weather"?co([...X,...be],C):o==="guardrails"?co(Pe,C):""}</section>`:o==="energy_weather"?`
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
                            <select class="pacom-select" name="energyWeatherSource" data-energy-field="weatherSource" aria-label="室外气象数据源" ${!C||ue?"disabled":""}>
                              <option value="regional_station" ${ie.weatherSource==="regional_station"?"selected":""}>区域气象站实况</option>
                              <option value="campus_sensor" ${ie.weatherSource==="campus_sensor"?"selected":""}>园区屋顶自建气象站</option>
                            </select>
                          </div>
                        </div>
                        <div class="pacom-setting-row">
                          <div class="pacom-setting-meta">
                            <span class="pacom-setting-title">${n(Z)}计费与能效面积（m²）</span>
                            <span class="pacom-setting-desc">用于计算单位面积能耗（EUI，kWh/m²）</span>
                          </div>
                          <div class="pacom-setting-control">
                            <input class="pacom-input" name="energyBillingArea" style="width:150px;" type="number" step="0.1" data-energy-field="billingArea" value="${n(ie.billingArea)}" aria-label="计费面积" ${C?"":"disabled"} />
                          </div>
                        </div>
                        ${co(X,C)}
                      </div>
                    </section>

                    <section class="pacom-section">
                      <div class="pacom-section-head">
                        <h2 class="pacom-section-title">电价与碳排口径</h2>
                        <div class="pacom-tabs" role="group" aria-label="电价方式">
                          <button class="pacom-tab" aria-pressed="${pe==="flat"}" data-tariff-mode="flat">单一综合电价</button>
                          <button class="pacom-tab" aria-pressed="${pe==="tou"}" data-tariff-mode="tou">峰平谷分时电价</button>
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
                                <input class="pacom-input" name="energyTariffYuan" style="width:120px;" type="number" step="0.01" data-energy-field="tariffYuan" value="${n(ie.tariffYuan)}" aria-label="综合电价" ${C?"":"disabled"} />
                              </div>
                            </div>`:`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">峰 / 平 / 谷分时电价（元 / kWh）</span>
                                <span class="pacom-setting-desc">峰段 10:00–12:00 / 14:00–19:00 ｜ 谷段 00:00–08:00，同步支撑峰谷负荷测算</span>
                              </div>
                              <div class="pacom-setting-control" style="gap:6px;">
                                <span class="pacom-row-sub">峰</span><input class="pacom-input" name="energyTariffPeak" style="width:74px;" type="number" step="0.01" data-energy-field="tariffPeak" value="${n(ie.tariffPeak)}" aria-label="峰段电价" ${C?"":"disabled"} />
                                <span class="pacom-row-sub">平</span><input class="pacom-input" name="energyTariffFlat" style="width:74px;" type="number" step="0.01" data-energy-field="tariffFlat" value="${n(ie.tariffFlat)}" aria-label="平段电价" ${C?"":"disabled"} />
                                <span class="pacom-row-sub">谷</span><input class="pacom-input" name="energyTariffValley" style="width:74px;" type="number" step="0.01" data-energy-field="tariffValley" value="${n(ie.tariffValley)}" aria-label="谷段电价" ${C?"":"disabled"} />
                              </div>
                            </div>`}
                        <div class="pacom-setting-row">
                          <div class="pacom-setting-meta">
                            <span class="pacom-setting-title">区域电网碳排放因子</span>
                            <span class="pacom-setting-desc">按所选电网最新公布系数自动换算 kgCO₂e</span>
                          </div>
                          <div class="pacom-setting-control">
                            <select class="pacom-select" name="energyCarbonFactor" data-energy-field="carbonFactor" aria-label="电网碳排放因子" ${C?"":"disabled"}>
                              <option value="0.5271" ${ie.carbonFactor==="0.5271"?"selected":""}>南方电网 0.5271 kgCO₂/kWh</option>
                              <option value="0.5703" ${ie.carbonFactor==="0.5703"?"selected":""}>全国电网均值 0.5703 kgCO₂/kWh</option>
                            </select>
                          </div>
                        </div>
                        ${co(be,C)}
                        <div class="pacom-setting-row" style="justify-content:flex-end; gap:10px;">
                          ${ue?'<span class="pacom-row-sub">口径参数待后端持久化接口对接，当前只读</span>':""}
                          <button class="pacom-btn pacom-btn--primary" data-save-energy="1" ${!C||ue?"disabled":""}>保存口径参数</button>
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
                              <input class="pacom-input" name="guardMinTemp" style="width:72px;" type="number" data-guard-field="minTemp" value="${n(T.minTemp)}" aria-label="最低设定温度" ${C?"":"disabled"} />
                              <span class="pacom-row-sub">至</span>
                              <input class="pacom-input" name="guardMaxTemp" style="width:72px;" type="number" data-guard-field="maxTemp" value="${n(T.maxTemp)}" aria-label="最高设定温度" ${C?"":"disabled"} />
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
                                <option value="2h" ${T.overrideAutoRelease==="2h"?"selected":""}>2 小时后自动释放</option>
                                <option value="4h" ${T.overrideAutoRelease==="4h"?"selected":""}>4 小时后自动释放（推荐）</option>
                                <option value="eod" ${T.overrideAutoRelease==="eod"?"selected":""}>当日下班自动释放</option>
                                <option value="permanent" ${T.overrideAutoRelease==="permanent"?"selected":""}>仅手动释放（永久覆盖）</option>
                              </select>
                            </div>
                          </div>
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title">控制指令回读超时阈值（秒）</span>
                              <span class="pacom-setting-desc">边缘网关在规定时间内未收到硬件状态确认即标记超时并告警</span>
                            </div>
                            <div class="pacom-setting-control">
                              <input class="pacom-input" name="guardReadbackTimeoutSec" style="width:90px;" type="number" min="3" max="60" data-guard-field="readbackTimeoutSec" value="${n(T.readbackTimeoutSec)}" aria-label="回读超时阈值" ${C?"":"disabled"} />
                              <span class="pacom-row-sub">秒</span>
                            </div>
                          </div>
                          <div class="pacom-setting-row" style="justify-content:flex-end; gap:10px;">
                            ${ue?'<span class="pacom-row-sub">保护参数待后端持久化接口对接，当前只读</span>':""}
                            <button class="pacom-btn pacom-btn--primary" data-save-guard="1" ${!C||ue?"disabled":""}>保存控制参数</button>
                          </div>
                        </div>
                      </section>

                      <section class="pacom-section">
                        <div class="pacom-section-head">
                          <h2 class="pacom-section-title">标准设备参数模板</h2>
                          <span class="pacom-row-sub">新设备入网时一键套用统一控制口径</span>
                        </div>
                        <div class="pacom-settings-card">
                          ${co(Pe,C)}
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
                              <input class="pacom-input" name="dailyDigestTime" style="width:116px;" type="time" data-digest-time value="${n(le.dailyDigestTime)}" aria-label="每日简报发送时间" ${C?"":"disabled"} />
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${le.dailyDigest}" data-notify-key="dailyDigest" aria-label="每日运行简报" ${C?"":"disabled"}>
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
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${le.quietHours}" data-notify-key="quietHours" aria-label="夜间静默免打扰" ${C?"":"disabled"}>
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
                              <input class="pacom-input" name="autoWoDelayMin" style="width:72px;" type="number" data-auto-wo="delayMin" value="${n(ge.delayMin)}" aria-label="自动派单延迟分钟数" ${C?"":"disabled"} />
                              <span class="pacom-row-sub">分钟</span>
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${ge.enabled}" data-toggle-autowo="enabled" aria-label="开启严重告警自动转工单" ${C?"":"disabled"}>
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
                                <option value="暖通运维组" ${ge.defaultGroup==="暖通运维组"?"selected":""}>暖通运维组</option>
                                <option value="强电照明组" ${ge.defaultGroup==="强电照明组"?"selected":""}>强电照明组</option>
                                <option value="园区物业值班组" ${ge.defaultGroup==="园区物业值班组"?"selected":""}>园区物业值班组</option>
                              </select>
                              <span class="pacom-row-sub">防重</span>
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${ge.deduplicate}" data-toggle-autowo="deduplicate" aria-label="已有未结工单不重复建单" ${C?"":"disabled"}>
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
                                ${me.map(J=>`
                                    <tr>
                                      <td><strong>${n(J.groupName)}</strong></td>
                                      <td>${n(J.scope)}</td>
                                      <td><span class="pacom-badge pacom-badge--neutral">${n(J.severity)}</span></td>
                                      <td><span class="pacom-badge pacom-badge--accent">${n(J.channels)}</span></td>
                                      <td style="text-align:right;">
                                        <button type="button" class="pacom-switch" role="switch" aria-checked="${J.enabled}" data-toggle-nr="${n(J.id)}" aria-label="切换 ${n(J.groupName)} 通知规则" ${C?"":"disabled"}>
                                          <span class="pacom-switch-thumb"></span>
                                        </button>
                                      </td>
                                    </tr>`).join("")}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </section>`:p.projects.length?xd(p):'<p class="pacom-empty">暂无可访问的项目</p>'}
            </div>
          </div>`}),l.bind(e,{onToggle:()=>{i=!i,_(),i&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{i=!1},onPick:J=>{s=J,i=!1;const fe=b(J);if(fe!==v||!ce){He(fe,!0);return}_()}}),e.querySelectorAll("[data-stab]").forEach(J=>{J.addEventListener("click",()=>{o=J.dataset.stab??"calendar",oe="",ze="",_()})}),e.querySelector("[data-toggle-holiday]")?.addEventListener("click",()=>{!C||ue||(G=!G,oe=`法定节假日自动跳过已${G?"开启":"关闭"}。`,_())}),e.querySelector("[data-add-sd-form]")?.addEventListener("submit",J=>{if(J.preventDefault(),!C||ue)return;const fe=new FormData(J.currentTarget);de.push({id:`sd-${Date.now()}`,date:String(fe.get("date")??""),label:String(fe.get("label")??""),mode:String(fe.get("mode")??"保持工作日工况")}),oe="已添加特殊例外日期，当日自动覆盖默认节假日排程。",_()}),e.querySelectorAll("[data-del-sd]").forEach(J=>{J.addEventListener("click",()=>{if(!C||ue)return;const fe=de.findIndex(Ie=>Ie.id===J.dataset.delSd);fe>=0&&de.splice(fe,1),_()})}),e.querySelectorAll("[data-tariff-mode]").forEach(J=>{J.addEventListener("click",()=>{pe=J.dataset.tariffMode??"flat",_()})}),e.querySelectorAll("[data-energy-field]").forEach(J=>{J.addEventListener("change",()=>{if(!C||ue)return;const fe=J.dataset.energyField;fe&&(ie[fe]=J.value)})}),e.querySelector("[data-save-energy]")?.addEventListener("click",()=>{!C||ue||(oe=pe==="flat"?`能耗计费与气象口径已保存（面积 ${ie.billingArea} m² ｜ 综合电价 ¥${ie.tariffYuan}/kWh ｜ 因子 ${ie.carbonFactor}）。`:`峰平谷分时电价已保存（峰 ¥${ie.tariffPeak} / 平 ¥${ie.tariffFlat} / 谷 ¥${ie.tariffValley}）。`,_())}),e.querySelectorAll("[data-guard-field]").forEach(J=>{J.addEventListener("change",()=>{if(!C||ue)return;const fe=J.dataset.guardField;fe&&(T[fe]=J.value)})}),e.querySelector("[data-save-guard]")?.addEventListener("click",()=>{!C||ue||(oe=`控制保护参数已保存（温区 ${T.minTemp}–${T.maxTemp}°C ｜ 超时 ${T.readbackTimeoutSec}s）。`,_())}),e.querySelectorAll("[data-auto-wo]").forEach(J=>{J.addEventListener("change",()=>{if(!C)return;const fe=J.dataset.autoWo;fe&&(ge[fe]=J.value),oe="超时自动派单配置已更新。",_()})}),e.querySelectorAll("[data-toggle-autowo]").forEach(J=>{J.addEventListener("click",()=>{if(!C)return;const fe=J.dataset.toggleAutowo;fe&&(ge[fe]=!ge[fe],oe="自动派单保护策略已更新。",_())})}),e.querySelector("[data-digest-time]")?.addEventListener("change",J=>{C&&(le.dailyDigestTime=J.currentTarget.value,oe=`每日晨间简报发送时刻已更新为 ${le.dailyDigestTime}。`,_())}),e.querySelectorAll("[data-notify-key]").forEach(J=>{J.addEventListener("click",()=>{if(!C)return;const fe=J.dataset.notifyKey;fe&&(le[fe]=!le[fe],oe="消息通知偏好已更新。",_())})}),e.querySelectorAll("[data-toggle-nr]").forEach(J=>{J.addEventListener("click",()=>{if(!C)return;const fe=me.find(Ie=>Ie.id===J.dataset.toggleNr);fe&&(fe.enabled=!fe.enabled,oe=`工作组「${fe.groupName}」的分流推送规则已${fe.enabled?"启用":"停用"}。`,_())})}),e.querySelector("[data-cal-start]")?.addEventListener("change",J=>{C&&(d=J.currentTarget.value)}),e.querySelector("[data-cal-end]")?.addEventListener("change",J=>{C&&($=J.currentTarget.value)}),e.querySelector("[data-preview-impact]")?.addEventListener("click",async()=>{if(!ce||!v)return;const J=g,fe=v;ze="";try{const Ie=await t.previewCalendarImpact(fe,d,$);if(J!==g||v!==fe)return;Q=Ie,_()}catch(Ie){if(J!==g||v!==fe)return;ze=Ie instanceof Error?Ie.message:String(Ie),_()}}),e.querySelector("[data-save-cal]")?.addEventListener("click",async()=>{if(!C||!v||w!==v||h.projectId!==v)return;const J=g,fe=v,Ie=h.calendar.version;ze="";try{const se=await t.saveWorkCalendar(fe,d,$,Ie);if(J!==g||v!==fe)return;h={...h,calendar:{...se,projectId:fe}},d=se.workdayStart,$=se.workdayEnd,oe=`工作时间配置已保存至 v${se.version}（工作日 ${se.workdayStart}–${se.workdayEnd}）`,Q=[],_()}catch(se){if(J!==g||v!==fe)return;ze=se instanceof Error?se.message:String(se),_()}}),e.querySelectorAll("[data-toggle-rule]").forEach(J=>{J.addEventListener("click",async()=>{if(!C||!v||w!==v||h.projectId!==v)return;const fe=J.dataset.toggleRule,Ie=h.rules.find(K=>K.id===fe);if(!Ie)return;const se=g,Y=v;ze="";try{if(await t.toggleRuntimeRule(fe,J.dataset.ruleNext==="true",Ie.version),se!==g||v!==Y)return;const K=await t.getRuntimeSettings(Y);if(se!==g||v!==Y)return;h={...K,projectId:Y,calendar:{...K.calendar,projectId:Y}},w=Y,oe="策略状态与版本回执已更新。",_()}catch(K){if(se!==g||v!==Y)return;ze=K instanceof Error?K.message:String(K),_()}})})}await He(v,!1)}const pl="pacom.web.sidebar.collapsed",Id=`<svg class="pacom-logo-wordmark" role="img" aria-label="PACOM" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 50">
  <path fill="var(--pacom-brand)" d="M45,17C45,7.61,37.39,0,28,0H0l5,10h23c3.87,0,7,3.13,7,7s-3.13,7-7,7H0v26h10v-16h18c9.39,0,17-7.61,17-17Z"/>
  <polygon fill="var(--pacom-brand)" points="32.25 50 43.66 50 59.75 20.75 75.84 50 87.25 50 59.75 0 32.25 50"/>
  <polygon fill="var(--pacom-brand)" points="208.59 0 192.5 29.25 176.41 0 165 0 192.5 50 210 18.18 210 50 220 50 220 0 208.59 0"/>
  <path fill="var(--pacom-brand)" d="M146.75,0c-13.81,0-25,11.19-25,25s11.19,25,25,25,25-11.19,25-25S160.56,0,146.75,0ZM146.75,40c-8.28,0-15-6.72-15-15s6.72-15,15-15,15,6.72,15,15-6.72,15-15,15Z"/>
  <path fill="var(--pacom-brand)" d="M105.25,40c-8.28,0-15-6.72-15-15s6.72-15,15-15c6.06,0,11.44,2.36,14.81,6.01,1.16-3.28,2.94-6.26,5.19-8.82-5.15-4.45-12.21-7.19-20-7.19-13.81,0-25,11.19-25,25s11.19,25,25,25c7.79,0,14.85-2.74,20-7.19-2.25-2.56-4.03-5.54-5.19-8.82-3.37,3.65-8.75,6.01-14.81,6.01Z"/>
</svg>`,ul=[{id:"home",label:ka.home,icon:"building-2"},{id:"analysis",label:ka.analysis,icon:"chart-column"},{id:"alarms",label:ka.alarms,icon:"triangle-alert"},{id:"scenes",label:ka.scenes,icon:"sparkles"},{id:"settings",label:ka.settings,icon:"settings-2"},{id:"deployment",label:ka.deployment,icon:"network"}];function zs(){const e=window.location.hash.replace(/^#\/?/,"").split("?")[0]??"";return Object.hasOwn(ka,e)?e:"home"}function zt(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}const $n=new WeakMap;function Ld(e){$n.get(e)?.()}async function Cd(e,t,a,o,s,l){$n.get(e)?.(),e.classList.remove("bare-login");const{adapter:i,clear:p}=_r(t);let b=a;const f=new Map;let c=zs(),v=Yt.persistent.getItem(pl)==="1";const w=/Mac|iPhone|iPad/.test(navigator.platform)?"⌘K":"Ctrl K",g=window.matchMedia("(max-width: 850px)");let I=!1,S=!1,h=!1,d="",$=!1,G=!1,Q=!1;$n.set(e,()=>{Q=!0,p(),$n.delete(e)});function de(R){return b.orgId||b.orgName?[{id:b.orgId??"org-current",name:b.orgName??"当前机构",projectCount:R}]:R===0&&b.scope.allowedProjectIds.length===0?[]:[{id:"org-current",name:"当前机构",projectCount:R}]}let pe=i.listOrganizations?await i.listOrganizations().catch(()=>de(b.scope.allowedProjectIds.length)):de(b.scope.allowedProjectIds.length);if(Q)return;let ue=i.getActiveOrganizationId?.()||pe[0]?.id||"",ie="",T=!1,ge=null,le=0,me={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]};function oe(R){return b.scope.visibleModules.includes(R)}oe(c)||(c="home",window.location.hash="#home");function ze(){return pe.find(R=>R.id===ue)??pe[0]??{id:b.orgId??"",name:b.orgName??"暂无机构信息",projectCount:0}}function He(R){if(i.mode==="demo"&&R.id==="org-gzlab")return'<span class="pacom-org-mark" aria-hidden="true"><img src="./media/gzlab-mark.svg" alt="" /></span>';const we=R.name.slice(0,1)||"机";return`<span class="pacom-pop-avatar" style="width:24px; height:24px; font-size:12px; border-radius:6px;" aria-hidden="true">${zt(we)}</span>`}async function W(R,we=_){if(i.listOrganizations){const m=await i.listOrganizations().catch(()=>de(R??b.scope.allowedProjectIds.length));if(we!==_||G||Q)return;pe=m,ue=i.getActiveOrganizationId?.()||pe[0]?.id||""}else pe=de(R??b.scope.allowedProjectIds.length),ue=pe[0]?.id??""}let _=0,ce="loading",C=[],q=[],Z=new Map;async function X(){if(G||Q)return;const R=++_;ce="loading";let we=!1;const m=F=>F.catch(()=>(we=!0,[]));C=[],q=[],Z=new Map,me={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]};try{const F=Na(await i.getSpatialTree(),b.scope);if(R!==_)return;const ae=new Map(F.projects.map(We=>[We.id,We.name])),ve=new Map(F.buildings.map(We=>[We.id,[ae.get(We.projectId),We.name].join(" / ")]));q=[...F.projects.map(We=>({id:We.id,title:We.name,category:"项目",hash:"#home?project="+encodeURIComponent(We.id)})),...F.buildings.map(We=>({id:We.id,title:ve.get(We.id),category:"楼宇",hash:"#home?building="+encodeURIComponent(We.id)})),...F.floors.map(We=>({id:We.id,title:[ve.get(We.buildingId),We.name].join(" / "),category:"楼层",hash:"#home?floor="+encodeURIComponent(We.id)}))],Je(),await W(F.projects.length,R);const st=[],mt=[],it=[],Ye=[],Ze=new Map,tt=[];for(let We=0;We<F.floors.length;We+=6){if(R!==_)return;await Promise.all(F.floors.slice(We,We+6).map(async Ae=>{const[ta,Jt,pa,Qt]=await Promise.all([m(i.getFloorDevices(Ae.id)),oe("alarms")?m(i.listAlarms(Ae.id)):[],oe("alarms")?m(i.listWorkOrders(Ae.id)):[],oe("scenes")?m(i.listScenes(Ae.id)):[]]),Ut=F.buildings.find(Ct=>Ct.id===Ae.buildingId),kt=[F.projects.find(Ct=>Ct.id===Ut?.projectId)?.name,Ut?.name,Ae.name].filter(Boolean).join(" / ");if(oe("deployment")){const Ct="#deployment?sec=floors&floor="+encodeURIComponent(Ae.id);Ae.plan&&tt.push({id:Ae.id,title:kt+" · 楼层图",category:"图纸",hash:Ct});for(const ca of i.listFloorDocs?await m(i.listFloorDocs(Ae.id)):[])tt.push({id:ca.id,title:kt+" · "+ca.name,category:ca.category,hash:Ct+"&tab=docs"})}for(const Ct of ta)Ct.floorId===Ae.id&&(!b.scope.allowedZoneIds?.length||b.scope.allowedZoneIds.includes(Ct.logicalZoneId??""))&&(st.push(Ct),Ze.set(Ct.id,kt));const Tt=Ys(Ae.id,b.scope,ta,Jt,pa);mt.push(...Tt.alarms),it.push(...Tt.orders);const ua=new Set(st.map(Ct=>Ct.id));Ye.push(...Qt.filter(Ct=>Ct.floorId===Ae.id&&(!b.scope.allowedZoneIds?.length||Ct.actions.every(ca=>ua.has(ca.deviceId)))))}))}if(R!==_)return;C=tt.sort((We,Ae)=>We.title.localeCompare(Ae.title,"zh-CN",{numeric:!0})),Z=Ze,me={devices:st,zones:F.zones,alarms:mt,workOrders:it,scenes:Ye},le=mt.filter(We=>We.status==="active").length,Te()}catch{we=!0}finally{R===_&&(ce=we?"partial":"ready",Je())}}function be(){const R=ul.filter(m=>oe(m.id));let we=!1;return R.map(m=>`
        ${(m.id==="settings"||m.id==="deployment")&&!we?(we=!0,'<div class="pacom-nav-group-title">配置</div>'):""}
        <a class="pacom-nav-item" href="#${m.id}" data-route="${m.id}" aria-current="${c===m.id?"page":"false"}" aria-label="${m.label}" title="${m.label}">
          ${Ce(m.icon,16,"pacom-nav-icon")}
          <span class="pacom-nav-label">${m.label}</span>
          ${m.id==="alarms"&&le>0?`<span class="pacom-nav-count" title="待处理告警 ${le} 条">${le}</span>`:""}
        </a>`).join("")}function Pe(){const R=ie.trim().toLowerCase(),we=ul.filter(Ze=>oe(Ze.id)),m=R?we.filter(Ze=>Ze.label.toLowerCase().includes(R)).slice(0,4):we,F=R?me.devices.filter(Ze=>`${Ze.name} ${Ze.id} ${Ze.category} ${Z.get(Ze.id)??""}`.toLowerCase().includes(R)).slice(0,5):me.devices.slice(0,3),ae=R?me.zones.filter(Ze=>Ze.name.toLowerCase().includes(R)).slice(0,3):[],ve=oe("alarms")?R?me.alarms.filter(Ze=>`${Ze.title} ${Ze.message} ${Ze.id}`.toLowerCase().includes(R)).slice(0,4):me.alarms.filter(Ze=>Ze.status==="active").slice(0,2):[],st=oe("alarms")?R?me.workOrders.filter(Ze=>`${Ze.title} ${Ze.id}`.toLowerCase().includes(R)).slice(0,3):[]:[],mt=oe("scenes")?R?me.scenes.filter(Ze=>`${Ze.name} ${Ze.description}`.toLowerCase().includes(R)).slice(0,3):[]:[],it=oe("deployment")?R?C.filter(Ze=>`${Ze.title} ${Ze.category}`.toLowerCase().includes(R)).slice(0,4):C.slice(0,2):[],Ye=[];if(R){const Ze=R.split(/\s+/),tt=q.filter(We=>Ze.every(Ae=>We.title.toLowerCase().includes(Ae))).slice(0,6);tt.length&&Ye.push('<div class="pacom-search-group">项目、楼宇与楼层</div>'+tt.map(We=>`<button type="button" class="pacom-search-hit" data-search-hash="${zt(We.hash)}"><span>${zt(We.title)}</span><span class="pacom-badge pacom-badge--neutral">${We.category}</span></button>`).join(""))}return F.length&&Ye.push(`<div class="pacom-search-group">${R?"设备（首页）":"常用设备直达"}</div>`+F.map(Ze=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?floor=${encodeURIComponent(Ze.floorId)}&amp;device=${encodeURIComponent(Ze.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${zt(Ze.name)}<small class="pacom-row-sub" style="display:block">${zt(Z.get(Ze.id)??"")}</small></span><span class="pacom-badge ${Ze.connectivity==="online"?"pacom-badge--online":"pacom-badge--critical"}">${Ze.connectivity==="online"?"在线":"离线"}</span></button>`).join("")),ae.length&&Ye.push('<div class="pacom-search-group">功能区</div>'+ae.map(Ze=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?floor=${encodeURIComponent(Ze.floorId)}&amp;zone=${encodeURIComponent(Ze.id)}"><span>${zt(Ze.name)}</span><span class="pacom-badge pacom-badge--neutral">区域</span></button>`).join("")),ve.length&&Ye.push(`<div class="pacom-search-group">${R?"告警":"待处理告警"}</div>`+ve.map(Ze=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?alarm=${encodeURIComponent(Ze.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${zt(Ze.title)}</span><span class="pacom-badge pacom-badge--warning">${Ze.status==="active"?"待处理":"已确认"}</span></button>`).join("")),st.length&&Ye.push('<div class="pacom-search-group">运维工单</div>'+st.map(Ze=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?wo=${encodeURIComponent(Ze.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${zt(Ze.title)}</span><span class="pacom-badge pacom-badge--accent">工单</span></button>`).join("")),mt.length&&Ye.push('<div class="pacom-search-group">场景</div>'+mt.map(Ze=>`<button type="button" class="pacom-search-hit" data-search-hash="#scenes"><span>${zt(Ze.name)}</span><span class="pacom-badge pacom-badge--neutral">场景</span></button>`).join("")),it.length&&Ye.push('<div class="pacom-search-group">图纸与工程文档</div>'+it.map(Ze=>`<button type="button" class="pacom-search-hit" data-search-hash="${Ze.hash}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${zt(Ze.title)}</span><span class="pacom-badge pacom-badge--neutral">${zt(Ze.category)}</span></button>`).join("")),m.length&&Ye.push('<div class="pacom-search-group">工作区</div>'+m.map(Ze=>`<button type="button" class="pacom-search-hit" data-search-hash="#${Ze.id}"><span style="display:inline-flex; align-items:center; gap:8px;">${Ce(Ze.icon,14)}${zt(Ze.label)}</span><span class="pacom-badge pacom-badge--neutral">前往</span></button>`).join("")),ce!=="ready"&&Ye.push(`<div class="pacom-nav-empty" role="status">${ce==="loading"?"正在读取可访问的对象…":"部分搜索数据未能读取，仅显示已取得的结果。"}</div>`),Ye.length?Ye.join(""):`<div class="pacom-nav-empty">未找到与「${zt(ie)}」匹配的设备、区域、告警、工单或图纸</div>`}function Je(){const R=e.querySelector('[data-role="cmd-body"]');if(!T||!R)return;const we=document.activeElement,m=we&&R.contains(we)?we.dataset.searchHash:void 0;R.innerHTML=Pe(),J(R),m&&(R.querySelector(`[data-search-hash="${CSS.escape(m)}"]`)??e.querySelector("[data-role=cmd-input]"))?.focus({preventScroll:!0})}function J(R){R.querySelectorAll("[data-search-hash]").forEach(we=>{we.addEventListener("click",()=>{const m=we.dataset.searchHash||"#home";T=!1,ie="",se(),I=!1,window.location.hash===m?(c=zs(),D(!0)):window.location.hash=m})})}function fe(){T=!1,se();const R=g.matches&&!I?"mobile-menu-btn":"open-cmd";(ge?.isConnected?ge:e.querySelector(`[data-role="${R}"]`))?.focus(),ge=null}function Ie(){const R=document.activeElement;ge=R instanceof HTMLElement&&R!==document.body?R:null,S=!1,Ee(),T=!0,se()}function se(){if(e.querySelector('[data-role="cmd-scrim"]')?.remove(),!T)return;const R=document.createElement("div");R.className="pacom-cmd-scrim",R.dataset.role="cmd-scrim",R.innerHTML=`
      <div class="pacom-cmd-modal" role="dialog" aria-modal="true" aria-label="全局快速搜索">
        <div class="pacom-cmd-head">
          ${Ce("search",16)}
          <input class="pacom-cmd-input" name="cmdSearch" data-role="cmd-input" type="search" placeholder="搜索设备、空间、告警、工单、图纸或工作区…" value="${zt(ie)}" autocomplete="off" />
          <kbd class="pacom-kbd">Esc</kbd>
        </div>
        <div class="pacom-cmd-body" data-role="cmd-body">
          ${Pe()}
        </div>
      </div>
    `,e.appendChild(R),R.addEventListener("click",F=>{F.target===R&&fe()});const we=R.querySelector('[data-role="cmd-input"]'),m=R.querySelector('[data-role="cmd-body"]');m&&J(m),R.addEventListener("keydown",F=>{if(F.isComposing||F.keyCode===229)return;const ae=Array.from(R.querySelectorAll("[data-search-hash]")),ve=ae.indexOf(document.activeElement);if(ae.length&&(F.key==="ArrowDown"||F.key==="ArrowUp"))F.preventDefault(),ae[F.key==="ArrowDown"?(ve+1)%ae.length:ve<=0?ae.length-1:ve-1]?.focus();else if(F.key==="Tab"){const st=ae.at(-1)??we;F.shiftKey&&document.activeElement===we?(F.preventDefault(),st?.focus()):!F.shiftKey&&document.activeElement===st&&(F.preventDefault(),we?.focus())}}),we?.focus(),we?.addEventListener("input",F=>{ie=F.currentTarget.value,Je()})}function Y(){if(!S)return"";const R=b.displayName.slice(0,1)||"U",we=!!(i.createOrganization&&b.role==="org_admin");return`
      <div class="pacom-org-popover ${v?"is-collapsed-anchor":""}" role="menu" aria-label="机构与账户" data-role="org-popover">
        <div class="pacom-pop-section-label">切换机构</div>
        ${d?`<div class="pacom-alert-banner" role="alert" data-role="org-action-error" style="margin:6px 8px; padding:6px 8px; font-size:12px;">${zt(d)}</div>`:""}
        ${pe.length===0?'<div class="pacom-row-sub" style="padding:8px 10px;">当前会话未返回机构信息</div>':pe.map(m=>{const F=m.id===ue;return`
                  <button type="button" class="pacom-pop-item pacom-pop-item--tall" role="menuitemradio" aria-checked="${F}" data-pop-org="${zt(m.id)}" ${$?"disabled":""}>
                    ${He(m)}
                    <span class="pacom-pop-text">
                      <b>${zt(m.name)}</b>
                      <small>${m.projectCount>0?`${m.projectCount} 个项目`:"暂无项目"}</small>
                    </span>
                    ${F?Ce("check",16,"pacom-pop-check"):""}
                  </button>`}).join("")}
        ${we?h?`
                <form data-create-org-form="1" style="padding:6px 8px; display:flex; gap:6px; align-items:center;">
                  <input class="pacom-input" name="orgName" placeholder="输入机构名称" style="height:30px; font-size:13px; flex:1; min-width:0;" required />
                  <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${$?"disabled":""}>创建</button>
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
          <span class="pacom-pop-avatar" aria-hidden="true">${zt(R)}</span>
          <span class="pacom-pop-text">
            <b>${zt(b.displayName)}</b>
            <small>${zt(b.roleLabel)}</small>
          </span>
        </button>

        <hr class="pacom-pop-hr" />

        <button type="button" class="pacom-pop-item pacom-pop-item--danger" role="menuitem" data-pop-act="logout">
          <span class="pacom-pop-icon" aria-hidden="true">${Ce("log-out",16)}</span>
          <span class="pacom-pop-text">退出登录</span>
        </button>
      </div>
    `}let K=null,re=0,Xe=null;function ne(){const R=e.querySelector(".pacom-skip-to-content");R&&(R.hidden=!Xe);const we=g.matches&&Xe?e.querySelector(".pacom-mobile-bar"):Xe;l?.(we)}function Re(R){R.target instanceof HTMLElement&&(Xe=R.target,ne())}function xe(){re++,Xe=null,ne(),K?.(),K=null}async function Ge(R){xe(),c!=="deployment"&&f.clear();const we=re,m=new Proxy(i,{get(ae,ve){const st=Reflect.get(ae,ve);if(typeof st!="function")return st;const mt=()=>{if(we!==re)throw new DOMException("工作区已关闭","AbortError")};return(...it)=>{mt();const Ye=st.apply(ae,it);return Ye instanceof Promise?Ye.then(Ze=>(mt(),Ze)):Ye}}}),F=ae=>{we===re?K=ae??null:ae?.()};oe(c)||(c="home",window.location.hash="#home"),document.title=`${ka[c]} ｜ PACOM Station`;try{switch(c){case"home":F(await fd(R,m,b));return;case"analysis":await sc(R,m,b);return;case"alarms":await Zr(R,m,b);return;case"scenes":F(await Sd(R,m,b));return;case"settings":await kd(R,m,b);return;case"deployment":F(await rd(R,m,b,ze().name,ae=>{we!==re||Q||G||(b=ae,s?.(ae),Te(),X())},f));return;case"account":await Or(R,m,b,ae=>{we===re&&(b=ae,s?.(ae),Te(),Ee())},Ne);return}}catch(ae){if(we===re)throw ae}}async function Ne(){S=!1,I=!1,T=!1,xi(),Ve();try{await i.logout()}finally{window.location.hash="#login",o()}}function Te(){const R=e.querySelector('[data-role="nav-list"]');if(!R)return;const we=document.activeElement,m=we instanceof HTMLElement&&R.contains(we)?we.dataset.route:void 0;R.innerHTML=be(),m&&R.querySelector(`[data-route="${CSS.escape(m)}"]`)?.focus({preventScroll:!0})}function Ee(){e.querySelector('[data-role="org-popover"]')?.remove();const R=e.querySelector('[data-role="org-menu-btn"]');if(R&&R.setAttribute("aria-expanded",String(S)),!S)return;const we=document.createElement("div");we.innerHTML=Y().trim();const m=we.firstElementChild;m&&(e.appendChild(m),U())}async function z(R){if(!i.switchOrganization||$)return;$=!0,d="";const we=on();let m=!1;G=!0,f.clear(),s?.(null),_++,xe(),p(),S=!1,T=!1,le=0,C=[],q=[],Z.clear(),me={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]},xi();const F=(ve,st=!1)=>{Q||(e.innerHTML=`<main class="pacom-shell" aria-label="切换机构"><p role="status">${zt(ve)}</p>${st?'<button class="pacom-btn" data-retry-session>重新读取机构权限</button><button class="pacom-btn" data-exit-session>退出登录</button>':""}</main>`,e.querySelector("[data-retry-session]")?.addEventListener("click",()=>void ae()),e.querySelector("[data-exit-session]")?.addEventListener("click",()=>void Ne()))},ae=async()=>{F("正在确认机构和访问范围…");try{const ve=await i.getSession();if(Q)return;if(!ve){Ve(),window.location.hash="#login",o();return}if(m&&(ve.orgId??(i.mode==="demo"?i.getActiveOrganizationId?.():""))!==R)throw new Error("会话尚未确认目标机构，请重新读取。");const[st,mt]=await Promise.all([i.getSpatialTree(),i.listOrganizations?.()]);if(Q)return;b=ve,s?.(ve),pe=mt??de(st.projects.length),ue=ve.orgId??i.getActiveOrganizationId?.()??"",an({level:"all-projects"}),G=!1,$=!1,I=!1,h=!1,c="home",history.replaceState(null,"","#home"),await D(!0),X()}catch(ve){F(ve instanceof Error?ve.message:"机构权限加载失败。",!0)}};F("正在切换机构…");try{await i.switchOrganization(R),m=!0,Q||await ae()}catch(ve){if(Q)return;typeof ve=="object"&&ve!==null&&"status"in ve&&ve.status===403?(G=!1,$=!1,S=!0,d=ve instanceof Error?ve.message:"无权切换机构",s?.(b),an(we),await D(!0),X()):F(ve instanceof Error?ve.message:"未能确认机构切换结果。",!0)}}function U(){e.querySelectorAll("[data-pop-org]").forEach(R=>{R.addEventListener("click",()=>{const we=R.dataset.popOrg;if(we){if(we===ue){S=!1,d="",Ee();return}z(we)}})}),e.querySelector('[data-pop-act="toggle-new-org"]')?.addEventListener("click",R=>{R.stopPropagation(),d="",h=!h,Ee(),h&&e.querySelector('[data-create-org-form] input[name="orgName"]')?.focus()}),e.querySelector("[data-create-org-form]")?.addEventListener("submit",async R=>{if(R.preventDefault(),!i.createOrganization||$)return;const we=new FormData(R.currentTarget),m=String(we.get("orgName")??"").trim();if(!m)return;$=!0,d="",Ee();let F;try{F=await i.createOrganization(m)}catch(ae){$=!1,d=ae instanceof Error&&ae.message.trim()?ae.message.trim():"新建机构失败，请稍后重试。",Ee();return}$=!1,await z(F.id)}),e.querySelectorAll('[data-pop-act="go-account"]').forEach(R=>{R.addEventListener("click",()=>{S=!1,h=!1,I=!1,c="account",window.location.hash==="#account"?D(!0):window.location.hash="#account"})}),e.querySelector('[data-pop-act="logout"]')?.addEventListener("click",()=>{Ne()})}async function D(R){if(G||Q)return;const we=e.querySelector('[data-role="main-stage"]');if(!R&&we){const F=e.querySelector(".pacom-nav-rail");F&&(F.classList.toggle("is-collapsed",v&&!g.matches),F.classList.toggle("is-mobile-open",I),F.inert=g.matches&&!I);const ae=e.querySelector('[data-role="mobile-scrim"]');ae&&ae.classList.toggle("is-open",I),e.querySelector('[data-role="mobile-menu-btn"]')?.setAttribute("aria-expanded",String(I)),Ee();return}e.innerHTML=`
      <div class="pacom-app-frame">
        <a class="pacom-skip-to-content" href="#${c}-content" hidden>跳至${c==="deployment"?"部署":ka[c]}正文</a>
        <header class="pacom-mobile-bar">
          <button type="button" class="pacom-mobile-menu-btn" data-role="mobile-menu-btn" aria-controls="pacom-primary-nav" aria-expanded="${I}" aria-label="打开导航菜单">
            ${Ce("menu",20)}
          </button>
          <h1 class="pacom-mobile-title">${ka[c]}</h1>
          <span class="pacom-badge pacom-badge--neutral">${zt(b.roleLabel)}</span>
        </header>

        <div class="pacom-mobile-scrim ${I?"is-open":""}" data-role="mobile-scrim"></div>

        <aside id="pacom-primary-nav" class="pacom-nav-rail ${v&&!g.matches?"is-collapsed":""} ${I?"is-mobile-open":""}" aria-label="主导航" ${g.matches&&!I?"inert":""}>
          <div class="pacom-nav-brand">
            <div class="pacom-nav-logo">${Id}</div>
            <button type="button" class="pacom-collapse-btn" data-role="toggle-sidebar" title="${v?"展开侧栏":"收起侧栏"}" aria-label="${v?"展开侧栏":"收起侧栏"}">
              ${Ce("panel-left",16)}
            </button>
          </div>

          <button type="button" class="pacom-search-trigger" data-role="open-cmd" title="全局快速搜索（${w}）" aria-keyshortcuts="Meta+K Control+K" aria-label="打开全局快速搜索">
            ${Ce("search",16,"pacom-nav-icon")}
            <span class="pacom-search-trigger-label">搜索</span>
            <kbd class="pacom-kbd">${w}</kbd>
          </button>

          <nav class="pacom-nav-list" data-role="nav-list">
            ${be()}
          </nav>

          <div class="pacom-nav-footer">
            <button type="button" class="pacom-org-btn ${c==="account"?"is-active":""}" data-role="org-menu-btn" aria-haspopup="menu" aria-expanded="${S}" aria-label="${zt(ze().name)}，机构与账户" title="${zt(ze().name)} ｜ ${zt(b.displayName)}">
              ${He(ze())}
              <span class="pacom-org-name">${zt(ze().name)}</span>
              ${Ce("chevrons-up-down",14,"pacom-org-arrows")}
            </button>
          </div>
        </aside>

        <div class="pacom-main-stage" data-role="main-stage"></div>
      </div>
    `,e.querySelector('[data-role="toggle-sidebar"]')?.addEventListener("click",()=>{v=!v,S=!1,Yt.persistent.setItem(pl,v?"1":"0");const F=e.querySelector(".pacom-nav-rail"),ae=e.querySelector('[data-role="toggle-sidebar"]');F&&F.classList.toggle("is-collapsed",v),ae&&(ae.title=v?"展开侧栏":"收起侧栏",ae.setAttribute("aria-label",ae.title),ae.innerHTML=Ce("panel-left",16)),Ee()}),e.querySelector('[data-role="open-cmd"]')?.addEventListener("click",Ie),e.querySelector('[data-role="mobile-menu-btn"]')?.addEventListener("click",()=>{I=!I,D(!1)}),e.querySelector('[data-role="mobile-scrim"]')?.addEventListener("click",()=>{I=!1,S=!1,D(!1)}),e.querySelector('[data-role="org-menu-btn"]')?.addEventListener("click",F=>{F.stopPropagation(),S=!S,S||(d=""),Ee()}),e.querySelector('[data-role="nav-list"]')?.addEventListener("click",F=>{if(F.button!==0||F.ctrlKey||F.metaKey||F.shiftKey||F.altKey)return;const ae=F.target instanceof Element?F.target.closest("a[data-route]"):null;ae?.dataset.route===c&&(I&&ae.hash!==window.location.hash||(F.preventDefault(),I&&(I=!1,D(!1),e.querySelector('[data-role="mobile-menu-btn"]')?.focus())))}),e.querySelector(".pacom-skip-to-content")?.addEventListener("click",F=>{F.preventDefault(),I&&(I=!1,D(!1));const ae=e.querySelector(".pacom-workspace-content");ae&&(ae.scrollTop=0,ae.focus())}),Ee(),se();const m=e.querySelector('[data-role="main-stage"]');m&&await Ge(m)}const P=R=>{const we=R.target;S&&!we?.closest('[data-role="org-popover"]')&&!we?.closest('[data-role="org-menu-btn"]')&&(S=!1,d="",Ee())},x=R=>{if(R.isComposing||R.keyCode===229||G||Q)return;const we=(R.metaKey||R.ctrlKey)&&R.key.toLowerCase()==="k";if(document.querySelector("dialog:modal")){we&&R.preventDefault();return}if(we){R.preventDefault(),T?fe():Ie();return}R.key==="Escape"&&(T?(R.preventDefault(),R.stopImmediatePropagation(),fe()):S?(R.preventDefault(),R.stopImmediatePropagation(),S=!1,d="",Ee(),e.querySelector('[data-role="org-menu-btn"]')?.focus()):I&&(R.preventDefault(),R.stopImmediatePropagation(),I=!1,D(!1),e.querySelector('[data-role="mobile-menu-btn"]')?.focus()))},ee=()=>{if(G||Q)return;p(),c=zs(),S=!1,I=!1,T=!1,D(!0),X()},je=()=>{I=!1,ne(),D(!1)};function Ve(){Q=!0,f.clear(),_++,xe(),p(),e.removeEventListener("pacom-workspace-header",Re),document.removeEventListener("click",P),document.removeEventListener("keydown",x,!0),g.removeEventListener("change",je),window.removeEventListener("hashchange",ee),$n.get(e)===Ve&&$n.delete(e)}$n.set(e,Ve),e.addEventListener("pacom-workspace-header",Re),document.addEventListener("click",P),document.addEventListener("keydown",x,!0),g.addEventListener("change",je),window.addEventListener("hashchange",ee),await D(!0),X()}const Ta=["password","sms"];function Ts(e){const t=ms(e);return t==="cn"||t==="phone"}const mo=new WeakMap;function qd(e){mo.get(e)?.()}function Ad(e,t,a,o){mo.get(e)?.(),e.classList.add("bare-login"),document.title="登录 ｜ PACOM Station";const s=typeof a=="function"?void 0:a.reconnect;let l=!1,i=!1,p=(o?.prefillAccount??"").trim(),b="",f=Ts(p)?p:"",c="",v=!1,w=(o?.notice??"").trim(),g={},I="",S=!1,h="",d=0,$=null,G=0,Q=null,de=1,pe="",ue="",ie="",T="",ge=!1,le=!1,me={},oe="",ze=0,He=null,W=0,_=null,ce=null,C=null,q=null,Z=!1;const X=zl();function be(P){if(P.key==="Escape"){if(X.isOpen()){P.preventDefault(),X.close(!0);return}Q&&(P.preventDefault(),Ge())}}function Pe(){d=0,$!==null&&(window.clearInterval($),$=null)}function Je(){ze=0,He!==null&&(window.clearInterval(He),He=null)}function J(){ce?.(),ce=null,C?.(),C=null}function fe(){Z=!0,q?.(),q=null,J(),X.destroy(),Pe(),Je(),document.removeEventListener("keydown",be),e.classList.remove("bare-login"),mo.get(e)===fe&&mo.delete(e)}document.addEventListener("keydown",be),mo.set(e,fe);function Ie(P=60){Pe(),d=P,$=window.setInterval(()=>{d-=1,d<=0&&Pe();const x=e.querySelector('[data-act="send-sms"]');x&&(x.disabled=d>0,x.textContent=d>0?`${d} 秒后重发`:h?"重新获取":"获取验证码")},1e3)}function se(P=60){Je(),ze=P,He=window.setInterval(()=>{ze-=1,ze<=0&&Je();const x=e.querySelector('[data-act="reset-resend"]');x&&(x.disabled=ze>0||le,x.textContent=ze>0?`${ze} 秒后重发`:"重新获取")},1e3)}function Y(P){w=P.trim();const x=e.querySelector('[data-role="login-notice"]');if(!w){x?.remove();return}if(x){const je=x.querySelector("span");je&&(je.textContent=w);return}const ee=e.querySelector(".au-h1");ee&&ee.insertAdjacentHTML("afterend",`<div class="au-notice-soft au-login-notice" data-role="login-notice" role="status">${po}<span>${n(w)}</span></div>`)}function K(){const P=e.querySelector("#au-login-ferr");if(P)if(I){P.hidden=!1;const x=P.querySelector('[data-role="ferr-text"]');x&&(x.textContent=I)}else P.hidden=!0}function re(P){const x=e.querySelector(`.au-field[data-f="${P}"]`),ee=e.querySelector(`#au-${P}`),je=e.querySelector(`#au-${P}-err`),Ve=g[P]??"";x?.classList.toggle("bad",!!Ve),ee?.setAttribute("aria-invalid",Ve?"true":"false"),je&&(je.textContent=Ve)}function Xe(P,x){const ee=P.querySelector(`.au-field[data-f="${x}"]`),je=P.querySelector(`#au-${x}`),Ve=P.querySelector(`#au-${x}-err`),R=me[x]??"";ee?.classList.toggle("bad",!!R),je?.setAttribute("aria-invalid",R?"true":"false"),Ve&&(Ve.textContent=R)}function ne(P){const x=P.querySelector("#au-rs-ferr");if(x)if(oe){x.hidden=!1;const ee=x.querySelector('[data-role="rs-ferr-text"]');ee&&(ee.textContent=oe)}else x.hidden=!0}function Re(){const P=e.querySelector('form[data-form="login"] fieldset'),x=e.querySelector('form[data-form="login"] button[type="submit"]');P&&(P.disabled=S),x&&(x.disabled=S,x.innerHTML=S?'<span class="au-spinner" aria-hidden="true"></span><span>正在登录…</span>':"<span>登录</span>")}function xe(P,x){X.close(!1),_=x??(document.activeElement instanceof HTMLElement?document.activeElement:null),Q=P,Ee(),P==="reset"?e.querySelector(de===1?"#au-rs_id":"#au-rs_code")?.focus():e.querySelector('[data-role="modal-host"] .au-account-dlg')?.focus()}function Ge(P=!0){if(!Q)return;X.close(!1),Q=null,W+=1,le=!1,Je(),J(),Ee();const x=_;_=null,P&&x&&document.contains(x)&&x.focus({preventScroll:!0})}function Ne(P){const x=P?"au-account-scrim is-no-anim":"au-account-scrim";if(de===1){const je=pe.trim().length>0&&!le;return`
        <div class="${x}" data-role="modal-scrim">
          <section class="au-account-dlg au-reset-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
            <div class="dh">
              <h2 id="au-dlg-title">重置密码</h2>
              <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${xo}</button>
            </div>
            <div class="db">
              <p class="au-dlead">输入注册时使用的电子邮箱或手机号码，验证后即可设置新密码。</p>
              <form id="au-reset-form" novalidate>
                <fieldset ${le?"disabled":""}>
                  <div class="au-field ${me.rs_id?"bad":""}" data-f="rs_id">
                    <div class="au-lab"><label for="au-rs_id">电子邮箱或手机号码</label></div>
                    <div class="au-ctl">
                      <input id="au-rs_id" name="rs_id" class="au-in" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(pe)}" aria-invalid="${me.rs_id?"true":"false"}" />
                    </div>
                    <p class="au-err" id="au-rs_id-err" aria-live="polite">${n(me.rs_id??"")}</p>
                  </div>
                  <div class="au-ferr" id="au-rs-ferr" role="alert" ${oe?"":"hidden"}>
                    ${Xa}
                    <span data-role="rs-ferr-text">${n(oe)}</span>
                  </div>
                </fieldset>
              </form>
            </div>
            <div class="df">
              <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">取消</button>
              <button type="submit" form="au-reset-form" class="au-dlg-btn au-dlg-btn--primary" data-role="reset-submit" ${je?"":"disabled"}>
                ${le?'<span class="au-spinner" aria-hidden="true"></span><span>发送中…</span>':"<span>发送验证码</span>"}
              </button>
            </div>
          </section>
        </div>
      `}return`
      <div class="${x}" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">重置密码</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${xo}</button>
          </div>
          <div class="db">
            <div class="au-notice-soft au-reset-step-notice" role="status" aria-live="polite">
              <span class="au-notice-main">${po}<span>如该账户已注册，验证码已发送至 ${n(ue)}</span></span>
              <button type="button" class="au-notice-action" data-act="reset-back-step1" ${le?"disabled":""}>更换账户</button>
            </div>
            <form id="au-reset-confirm-form" novalidate>
              <fieldset ${le?"disabled":""}>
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
                    <input id="au-rs_code" name="rs_code" class="au-in has-code-btn" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(ie)}" aria-invalid="${me.rs_code?"true":"false"}" />
                    <button type="button" class="au-suffix au-getcode" data-act="reset-resend" ${ze>0||le?"disabled":""}>
                      ${ze>0?`${ze} 秒后重发`:"重新获取"}
                    </button>
                  </div>
                  <p class="au-err" id="au-rs_code-err" aria-live="polite">${n(me.rs_code??"")}</p>
                </div>

                <div class="au-field ${me.rs_pwd?"bad":""}" data-f="rs_pwd">
                  <div class="au-lab">
                    <span class="au-lab-group">
                      <label for="au-rs_pwd">设置新密码</label>
                      ${Nn("au-rs-pwd-info","设置新密码说明",Vs)}
                    </span>
                  </div>
                  <div class="au-ctl">
                    <input id="au-rs_pwd" name="rs_pwd" class="au-in has-suffix" type="${ge?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(T)}" aria-invalid="${me.rs_pwd?"true":"false"}" />
                    <button type="button" class="au-suffix au-eye" data-act="reset-toggle-eye" aria-controls="au-rs_pwd" aria-label="${ge?"隐藏密码":"显示密码"}">
                      ${ge?en:Qa}
                    </button>
                  </div>
                  <p class="au-err" id="au-rs_pwd-err" aria-live="polite">${n(me.rs_pwd??"")}</p>
                </div>

                <div class="au-ferr" id="au-rs-ferr" role="alert" ${oe?"":"hidden"}>
                  ${Xa}
                  <span data-role="rs-ferr-text">${n(oe)}</span>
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
    `}function Te(P){return Q?Q==="reset"?Ne(P):Q==="contact"?Dl():"":""}function Ee(){const P=e.querySelector('[data-role="modal-host"]');if(!P)return;const x=P.childElementCount>0;if(J(),X.close(!1),P.innerHTML=Te(x),!Q)return;X.bind(P),ce=Pl(P.querySelector(".au-account-dlg")),C=Bl(P),P.querySelectorAll('[data-act="close-modal"]').forEach(we=>{we.addEventListener("click",()=>Ge())}),P.querySelector('[data-role="modal-scrim"]')?.addEventListener("click",we=>{we.target===we.currentTarget&&Ge()});const ee=P.querySelector("#au-rs_id"),je=P.querySelector('[data-role="reset-submit"]');ee?.addEventListener("input",()=>{pe=ee.value,je&&(je.disabled=pe.trim().length===0||le),(me.rs_id||oe)&&(delete me.rs_id,oe="",Xe(P,"rs_id"),ne(P))}),P.querySelector("#au-reset-form")?.addEventListener("submit",async we=>{if(we.preventDefault(),le)return;me={},oe="";const m=Dt(ee?.value??pe);pe=m;const F=Xo(m);if(F){me.rs_id=F,Xe(P,"rs_id"),ee?.focus({preventScroll:!0});return}const ae=++W;le=!0,Ee();try{const ve=await t.sendVerificationCode({target:m,purpose:"reset"});if(Z||Q!=="reset"||ae!==W)return;le=!1,ue=ve.maskedTarget||Ja(m),ie="",T="",me={},oe="",de=2,se(ve.cooldownSeconds||60),Ee(),e.querySelector("#au-rs_code")?.focus({preventScroll:!0})}catch(ve){if(Z||Q!=="reset"||ae!==W)return;le=!1,oe=ve instanceof Error?ve.message:"暂时无法发送验证码，请稍后再试。",Ee(),e.querySelector("#au-rs_id")?.focus({preventScroll:!0})}}),P.querySelector('[data-act="reset-back-step1"]')?.addEventListener("click",()=>{le||(W+=1,Je(),de=1,ie="",T="",me={},oe="",Ee(),e.querySelector("#au-rs_id")?.focus({preventScroll:!0}))});const Ve=P.querySelector("#au-rs_code"),R=P.querySelector("#au-rs_pwd");Ve?.addEventListener("input",()=>{ie=Ve.value.replace(/\D/g,"").slice(0,6),Ve.value=ie,(me.rs_code||oe)&&(delete me.rs_code,oe="",Xe(P,"rs_code"),ne(P))}),R?.addEventListener("input",()=>{T=R.value,(me.rs_pwd||oe)&&(delete me.rs_pwd,oe="",Xe(P,"rs_pwd"),ne(P))}),P.querySelector('[data-act="reset-toggle-eye"]')?.addEventListener("click",we=>{ge=!ge;const m=we.currentTarget;if(R){const F=R.selectionStart,ae=R.selectionEnd;R.type=ge?"text":"password",R.focus({preventScroll:!0}),F!==null&&ae!==null&&R.setSelectionRange(F,ae)}m.setAttribute("aria-label",ge?"隐藏密码":"显示密码"),m.innerHTML=ge?en:Qa}),P.querySelector('[data-act="reset-resend"]')?.addEventListener("click",async()=>{if(ze>0||le)return;const we=Dt(pe),m=++W,F=P.querySelector('[data-act="reset-resend"]');F&&(F.disabled=!0,F.textContent="发送中…"),oe="",ne(P);try{const ae=await t.sendVerificationCode({target:we,purpose:"reset"});if(Z||Q!=="reset"||de!==2||m!==W)return;ue=ae.maskedTarget||Ja(we),se(ae.cooldownSeconds||60),F&&(F.disabled=!0,F.textContent=`${ze} 秒后重发`),Ve?.focus({preventScroll:!0})}catch(ae){if(Z||Q!=="reset"||de!==2||m!==W)return;F&&(F.disabled=!1,F.textContent="重新获取"),oe=ae instanceof Error?ae.message:"暂时无法发送验证码，请稍后再试。",ne(P)}}),P.querySelector("#au-reset-confirm-form")?.addEventListener("submit",async we=>{if(we.preventDefault(),le)return;me={},oe="",/^\d{6}$/.test(ie.trim())||(me.rs_code="请输入 6 位验证码");const m=Hs(T);if(m&&(me.rs_pwd=m),Xe(P,"rs_code"),Xe(P,"rs_pwd"),ne(P),Object.keys(me).length>0){const ae=Object.keys(me)[0];P.querySelector(`#au-${ae}`)?.focus({preventScroll:!0});return}const F=Dt(pe);le=!0,Ee();try{if(await t.confirmPasswordReset({account:F,verificationCode:ie.trim(),newPassword:T}),Z)return;Ge(!1),p=F,b="",Ts(F)&&(f=F),I="",g={},l?U("password",!1):(z(),K()),Y("密码已重置，请使用新密码登录"),e.querySelector("#au-pwd")?.focus({preventScroll:!0})}catch(ae){if(Z||Q!=="reset")return;le=!1,oe=ae instanceof Error?ae.message:"验证码不正确或已过期，请检查后重试。",Ee(),e.querySelector("#au-rs_code")?.focus({preventScroll:!0})}})}function z(){X.close(!1);const P=`
      <span data-role="login-novcode-wrap" ${h?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-login-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-login-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-login-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `,x=l?`
        <div class="au-field ${g.sphone?"bad":""}" data-f="sphone">
          <div class="au-lab"><label for="au-sphone">手机号码</label></div>
          <div class="au-ctl">
            <input id="au-sphone" name="sphone" class="au-in has-code-btn" type="tel" inputmode="tel" autocomplete="tel" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(f)}" aria-invalid="${g.sphone?"true":"false"}" />
            <button type="button" class="au-suffix au-getcode" data-act="send-sms" ${d>0?"disabled":""}>
              ${d>0?`${d} 秒后重发`:h?"重新获取":"获取验证码"}
            </button>
          </div>
          <p class="au-err" id="au-sphone-err" aria-live="polite">${n(g.sphone??"")}</p>
          <p class="au-hint" id="au-sphone-hint" role="status" aria-live="polite">${h?`验证码已发送至 ${n(h)}`:""}</p>
        </div>
      `:`
        <div class="au-field ${g.id?"bad":""}" data-f="id">
          <div class="au-lab"><label for="au-id">电子邮箱或手机号码</label></div>
          <div class="au-ctl">
            <input id="au-id" name="id" class="au-in" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(p)}" aria-invalid="${g.id?"true":"false"}" />
          </div>
          <p class="au-err" id="au-id-err" aria-live="polite">${n(g.id??"")}</p>
        </div>
      `,ee=l?`
        <div class="au-field ${g.scode?"bad":""}" data-f="scode">
          <div class="au-lab">
            <label for="au-scode">短信验证码</label>
            ${P}
          </div>
          <div class="au-ctl">
            <input id="au-scode" name="scode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(c)}" aria-invalid="${g.scode?"true":"false"}" />
          </div>
          <p class="au-err" id="au-scode-err" aria-live="polite">${n(g.scode??"")}</p>
        </div>
      `:`
        <div class="au-field ${g.pwd?"bad":""}" data-f="pwd">
          <div class="au-lab">
            <label for="au-pwd">密码</label>
            <button type="button" class="au-textbtn au-login-forgot" data-act="open-reset"><span>忘记密码？</span></button>
          </div>
          <div class="au-ctl">
            <input id="au-pwd" name="pwd" class="au-in has-suffix" type="${i?"text":"password"}" autocomplete="current-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(b)}" aria-invalid="${g.pwd?"true":"false"}" />
            <button type="button" class="au-suffix au-eye" data-act="toggle-eye" aria-controls="au-pwd" aria-label="${i?"隐藏密码":"显示密码"}">
              ${i?en:Qa}
            </button>
          </div>
          <p class="au-err" id="au-pwd-err" aria-live="polite">${n(g.pwd??"")}</p>
        </div>
      `,je=e.querySelector('[data-role="fields-host"]');if(je){if(je.setAttribute("aria-labelledby",l?"au-tab-sms":"au-tab-password"),je.innerHTML=`${x}${ee}`,s){je.querySelectorAll("input").forEach(Ve=>{Ve.readOnly=!0}),je.querySelectorAll("button").forEach(Ve=>{Ve.disabled=!0});return}D(je)}}function U(P,x=!1){const ee=P==="sms";l===ee||S||(ee&&!f.trim()&&Ts(p)?f=p.trim():!ee&&!p.trim()&&f.trim()&&(p=f.trim()),l=ee,g={},I="",e.querySelectorAll('[data-act="switch-mode"]').forEach(je=>{const Ve=je.dataset.mode===P;je.setAttribute("aria-selected",String(Ve)),je.tabIndex=Ve?0:-1,Ve&&x&&je.focus({preventScroll:!0})}),Gn(e),z(),K(),x||(l?h?e.querySelector("#au-scode")?.focus({preventScroll:!0}):f.trim()?e.querySelector('[data-act="send-sms"]')?.focus({preventScroll:!0}):e.querySelector("#au-sphone")?.focus({preventScroll:!0}):e.querySelector(p.trim()?"#au-pwd":"#au-id")?.focus({preventScroll:!0})))}function D(P){X.bind(P);const x=P.querySelector("#au-id"),ee=P.querySelector("#au-pwd"),je=P.querySelector("#au-sphone"),Ve=P.querySelector("#au-scode");x?.addEventListener("input",()=>{p=x.value,(g.id||I)&&(delete g.id,I="",re("id"),K())}),ee?.addEventListener("input",()=>{b=ee.value,(g.pwd||I)&&(delete g.pwd,I="",re("pwd"),K())}),je?.addEventListener("input",()=>{if(f=je.value,G+=1,h||d>0){h="",Pe();const R=P.querySelector("#au-sphone-hint");R&&(R.textContent="");const we=P.querySelector('[data-role="login-novcode-wrap"]');we&&(we.hidden=!0),X.close(!1);const m=P.querySelector('[data-act="send-sms"]');m&&(m.disabled=!1,m.textContent="获取验证码")}(g.sphone||I)&&(delete g.sphone,I="",re("sphone"),K())}),Ve?.addEventListener("input",()=>{c=Ve.value.replace(/\D/g,"").slice(0,6),Ve.value=c,(g.scode||I)&&(delete g.scode,I="",re("scode"),K())}),P.querySelector('[data-act="toggle-eye"]')?.addEventListener("click",R=>{i=!i;const we=R.currentTarget,m=P.querySelector("#au-pwd");if(m){const F=m.selectionStart,ae=m.selectionEnd;m.type=i?"text":"password",m.focus({preventScroll:!0}),F!==null&&ae!==null&&m.setSelectionRange(F,ae)}we.setAttribute("aria-label",i?"隐藏密码":"显示密码"),we.innerHTML=i?en:Qa}),P.querySelector('[data-act="send-sms"]')?.addEventListener("click",async()=>{const R=Ya(f);if(R){g={...g,sphone:R},re("sphone"),P.querySelector("#au-sphone")?.focus({preventScroll:!0});return}delete g.sphone,re("sphone");const we=Dt(f),m=++G,F=P.querySelector('[data-act="send-sms"]');F&&(F.disabled=!0,F.textContent="发送中…");try{const ae=await t.sendVerificationCode({target:we,purpose:"login"});if(Z||m!==G||Dt(f)!==we)return;h=ae.maskedTarget||Ja(we);const ve=P.querySelector("#au-sphone-hint");ve&&(ve.textContent=`验证码已发送至 ${h}`);const st=P.querySelector('[data-role="login-novcode-wrap"]');st&&(st.hidden=!1),Ie(ae.cooldownSeconds||60),F&&(F.disabled=!0,F.textContent=`${d} 秒后重发`),P.querySelector("#au-scode")?.focus({preventScroll:!0})}catch(ae){if(Z||m!==G||Dt(f)!==we)return;F&&(F.disabled=!1,F.textContent=h?"重新获取":"获取验证码"),I=ae instanceof Error?ae.message:"暂时无法发送验证码，请稍后再试。",K()}}),P.querySelector('[data-act="open-reset"]')?.addEventListener("click",R=>{de=1,pe=(l?f:p).trim(),ue="",ie="",T="",ge=!1,le=!1,me={},oe="",Je(),xe("reset",R.currentTarget)})}e.innerHTML=`
    <div class="au au-split">
      <section class="au-left">
        <div class="au-center">
          <main class="au-group">
            <div class="au-logo">${ql}</div>
            <h1 class="au-h1">登录</h1>
            ${s?`<div class="au-notice-soft au-reset-step-notice" data-role="auth-unavailable">
              <span class="au-notice-main" role="status">${po}<span>认证服务暂不可用，请重新连接后登录。</span></span>
              <button type="button" class="au-notice-action" data-act="reconnect-auth">重新连接</button>
            </div>`:""}
            ${w?`<div class="au-notice-soft au-login-notice" data-role="login-notice" role="status">${po}<span>${n(w)}</span></div>`:""}
            <div class="au-mode-seg" role="tablist" aria-label="登录方式" data-role="mode-seg">
              <button type="button" role="tab" aria-selected="true" tabindex="0" class="au-mode-tab" data-act="switch-mode" data-mode="password" id="au-tab-password" aria-controls="au-login-panel">密码登录</button>
              <button type="button" role="tab" aria-selected="false" tabindex="-1" class="au-mode-tab" data-act="switch-mode" data-mode="sms" id="au-tab-sms" aria-controls="au-login-panel">短信登录</button>
            </div>
            <form data-form="login" novalidate>
              <fieldset>
                <div data-role="fields-host" role="tabpanel" id="au-login-panel" aria-labelledby="au-tab-password"></div>
                <div class="au-ferr" id="au-login-ferr" role="alert" hidden>
                  ${Xa}
                  <span data-role="ferr-text"></span>
                </div>
                <label class="au-check au-keep-login" data-f="keep">
                  <input type="checkbox" name="keep" ${s?"disabled":""} />
                  <span>30 天内保持登录</span>
                </label>
                <button type="submit" class="au-primary" ${s?"disabled":""}>
                  <span>登录</span>
                </button>
              </fieldset>
            </form>
            <div class="au-login-actions">
              <div class="au-login-divider" aria-hidden="true"></div>
              <p class="au-noacct">
                没有账户？<button type="button" class="au-inline" data-act="open-register" ${s?"disabled":""}>注册</button>
              </p>
            </div>
          </main>
        </div>
        ${_l()}
      </section>
      <aside class="au-art" aria-hidden="true">
        <div class="au-art-frame">
          <img src="./media/auth-hero.webp" alt="" />
        </div>
      </aside>
    </div>
    <div data-role="modal-host"></div>
  `,s&&e.querySelector('[data-act="reconnect-auth"]')?.addEventListener("click",s,{once:!0}),e.querySelector('input[name="keep"]')?.addEventListener("change",P=>{v=P.currentTarget.checked}),e.querySelector('form[data-form="login"]')?.addEventListener("submit",async P=>{if(P.preventDefault(),!(S||typeof a!="function")){if(g={},I="",l){const x=Ya(f);x&&(g.sphone=x),/^\d{6}$/.test(c.trim())||(g.scode="请输入 6 位验证码"),re("sphone"),re("scode")}else p.trim()||(g.id="请输入电子邮箱或手机号码"),b||(g.pwd="请输入密码"),re("id"),re("pwd");if(K(),Object.keys(g).length>0){const x=Object.keys(g)[0];e.querySelector(`#au-${x}`)?.focus({preventScroll:!0});return}S=!0,Re();try{const x=await t.login({method:l?"sms":"password",account:Dt(l?f:p),...l?{smsCode:c.trim()}:{password:b},rememberMe:v});if(Z)return;fe(),a(x)}catch(x){if(Z)return;S=!1,I=x instanceof Error?x.message:l?"验证码不正确或已过期":"账户或密码不正确",Re(),K()}}}),e.querySelector('[data-act="open-register"]')?.addEventListener("click",()=>{s||(o?.onOpenRegister?(fe(),o.onOpenRegister()):window.location.hash="#register")}),e.querySelectorAll('[data-act="switch-mode"]').forEach(P=>{P.addEventListener("click",()=>{const x=P.dataset.mode;x&&U(x,!1)}),P.addEventListener("keydown",x=>{const ee=l?"sms":"password",je=Ta.indexOf(ee);x.key==="ArrowRight"?(x.preventDefault(),U(Ta[(je+1)%Ta.length],!0)):x.key==="ArrowLeft"?(x.preventDefault(),U(Ta[(je-1+Ta.length)%Ta.length],!0)):x.key==="Home"?(x.preventDefault(),U(Ta[0],!0)):x.key==="End"&&(x.preventDefault(),U(Ta[Ta.length-1],!0))})}),e.querySelector('[data-act="open-contact"]')?.addEventListener("click",P=>{xe("contact",P.currentTarget)}),z(),Gn(e),q=Rl(e),p.trim()&&e.querySelector("#au-pwd")?.focus({preventScroll:!0})}const Ra=["join","apply"],hn=1e3,Pn=50,Ko=60,ml=110,fo=new WeakMap;function Md(e){fo.get(e)?.()}function Fd(e,t,a){fo.get(e)?.(),e.classList.add("bare-login");let o=!1,s=a.initialMode??"join",l=null,i=null,p=null,b=null,f=null,c=a.initialJoinReceipt??null,v=a.initialApplyReceipt??null,w="",g=!1,I=null;const S=(a.inviteToken??"").trim(),h=!!(a.isInviteRoute||S),d=a.currentSession??null;let $=!!(h&&S),G=null,Q="",de="",pe="",ue="",ie="",T=0,ge=null,le=0,me="",oe=!1,ze=!1,He=Fi(a.prefillCode??""),W="",_=!1,ce=0,C="",q="",Z="",X="",be="",Pe=!1,Je=!1,J="",fe=0,Ie=null,se=0,Y="",K="",re="",Xe="",ne="",Re="",xe="",Ge="",Ne="",Te=!1,Ee="",z=0,U=null,D=0,P=null,x={},ee="",je=!1;const Ve=zl();function R(y){if(y.key==="Escape"){if(Ve.isOpen()){y.preventDefault(),Ve.close(!0);return}l&&(y.preventDefault(),We())}}function we(){fe=0,Ie!==null&&(window.clearInterval(Ie),Ie=null)}function m(){z=0,U!==null&&(window.clearInterval(U),U=null)}function F(){T=0,ge!==null&&(window.clearInterval(ge),ge=null)}function ae(){b?.(),b=null,f?.(),f=null}function ve(){o=!0,I?.(),I=null,ae(),Ve.destroy(),we(),m(),F(),P!==null&&(window.clearTimeout(P),P=null),document.removeEventListener("keydown",R),e.classList.remove("bare-login"),fo.get(e)===ve&&fo.delete(e)}document.addEventListener("keydown",R),fo.set(e,ve);function st(y){we(),fe=y,Ie=window.setInterval(()=>{fe-=1,fe<=0&&we();const M=e.querySelector('[data-act="jn-send-code"]');M&&(M.disabled=fe>0,M.textContent=fe>0?`${fe} 秒后重发`:J?"重新获取":"获取验证码")},1e3)}function mt(y){m(),z=y,U=window.setInterval(()=>{z-=1,z<=0&&m();const M=e.querySelector('[data-act="ap-send-code"]');M&&(M.disabled=z>0,M.textContent=z>0?`${z} 秒后重发`:Ee?"重新获取":"获取验证码")},1e3)}function it(){const y=e.querySelector("#au-reg-ferr");if(y)if(ee){y.hidden=!1;const M=y.querySelector('[data-role="ferr-text"]');M&&(M.textContent=ee)}else y.hidden=!0}function Ye(y){const M=e.querySelector(`.au-field[data-f="${y}"]`),O=e.querySelector(`#au-${y}`),N=e.querySelector(`#au-${y}-err`),L=x[y]??"";M?.classList.toggle("bad",!!L),O?.setAttribute("aria-invalid",L?"true":"false"),N&&(N.textContent=L)}function Ze(y,M){const O=e.querySelector("form[data-reg-form] fieldset"),N=e.querySelector('form[data-reg-form] button[type="submit"]');O&&(O.disabled=je),N&&(N.disabled=je,N.innerHTML=je?`<span class="au-spinner" aria-hidden="true"></span><span>${n(y)}</span>`:`<span>${n(M)}</span>`)}function tt(y,M){Ve.close(!1),i=M??(document.activeElement instanceof HTMLElement?document.activeElement:null),l=y,Jt(),e.querySelector('[data-role="modal-host"] .au-account-dlg')?.focus()}function We(){if(!l)return;l=null,p=null,ae(),Jt();const y=i;i=null,y&&document.contains(y)&&y.focus({preventScroll:!0})}function Ae(){return`
      <div class="au-account-scrim" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="alertdialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">请阅读并同意</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${xo}</button>
          </div>
          <div class="db">
            <p class="au-dlead" style="margin-bottom:0;">
              发送验证码前，请先阅读并同意 PACOM
              ${Di()}。
            </p>
          </div>
          <div class="df">
            <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">取消</button>
            <button type="button" class="au-dlg-btn au-dlg-btn--primary" data-act="consent-confirm">同意并发送</button>
          </div>
        </section>
      </div>
    `}function ta(){return`
      <div class="au-account-scrim" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="alertdialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">撤回加入申请</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${xo}</button>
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
    `}function Jt(){const y=e.querySelector('[data-role="modal-host"]');if(y){if(ae(),!l){y.innerHTML="";return}y.innerHTML=l==="contact"?Dl():l==="withdraw_confirm"?ta():Ae(),b=Pl(y.querySelector(".au-account-dlg")),f=Bl(y),y.querySelectorAll('[data-act="close-modal"]').forEach(M=>{M.addEventListener("click",()=>We())}),y.querySelector('[data-role="modal-scrim"]')?.addEventListener("click",M=>{M.target===M.currentTarget&&We()}),y.querySelector('[data-act="consent-confirm"]')?.addEventListener("click",()=>{const M=p;p=null,l=null,ae(),Jt(),M?.()}),y.querySelector('[data-act="withdraw-confirm"]')?.addEventListener("click",async()=>{if(!(!c||!t.withdrawJoinApplication||g)){l=null,ae(),Jt(),g=!0,ee="",Rt();try{if(await t.withdrawJoinApplication(c.requestId,c.withdrawToken),o)return;g=!1,c=null,X="",J="",se+=1,we(),w="申请已撤回，修改信息并重新验证后即可再次提交。",Rt()}catch(M){if(o)return;g=!1,ee=M instanceof Error?M.message:"暂时无法撤回申请，请稍后再试。",Rt()}}})}}function pa(y,M,O,N){return`
      <div class="au-field au-consent-field ${x[N]?"bad":""}" data-f="${N}">
        <div class="au-check au-consent-row">
          <input id="${y}" type="checkbox" name="${M}" aria-labelledby="${y}-text" ${O?"checked":""} aria-invalid="${x[N]?"true":"false"}" />
          <span class="au-consent-text" id="${y}-text">
            <label class="au-consent-label" for="${y}">我已阅读并同意 PACOM </label>${Di(y)}
          </span>
        </div>
        <p class="au-err" id="au-${N}-err" aria-live="polite">${n(x[N]??"")}</p>
      </div>
    `}async function Qt(y){const M=y.replace(/\D/g,"");if(M.length!==9){W="",_=!1,Ut();return}const O=++ce;_=!0,W="",Ut();try{const N=await t.resolveInviteCode(M);if(o||O!==ce)return;_=!1,N.valid&&N.organizationName?(W=N.organizationName,delete x.jn_code):(W="",x.jn_code=N.message??"邀请码不正确或已失效，请向机构管理员确认。"),Ye("jn_code"),Ut()}catch(N){if(o||O!==ce)return;_=!1,W="",x.jn_code=N instanceof Error?N.message:"暂时无法核验邀请码，请稍后再试。",Ye("jn_code"),Ut()}}function Ut(){const y=e.querySelector('[data-role="jn-code-match"]'),M=e.querySelector('[data-role="jn-nocode-wrap"]');y&&(W?(y.hidden=!1,y.innerHTML=`${Ci}<span>目标机构：${n(W)}</span>`):(y.hidden=!0,y.innerHTML="")),M&&(M.hidden=!!W)}function kt(){const y=`
      <span data-role="jn-nocode-wrap" ${W?"hidden":""}>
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
      ${w?`<div class="au-notice-soft au-form-notice" data-role="jn-form-notice" role="status">${po}<span>${n(w)}</span></div>`:""}
      <form class="au-reg-form" data-reg-form="join" novalidate>
        <fieldset ${je?"disabled":""}>
          <div class="au-field ${x.jn_code?"bad":""}" data-f="jn_code">
            <div class="au-lab">
              <label for="au-jn_code">机构邀请码</label>
              ${y}
            </div>
            <div class="au-ctl">
              <input id="au-jn_code" name="jn_code" class="au-in" type="text" inputmode="numeric" autocomplete="off" maxlength="11" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(He)}" aria-invalid="${x.jn_code?"true":"false"}" />
            </div>
            <div class="au-code-match" data-role="jn-code-match" role="status" aria-live="polite" ${W?"":"hidden"}>
              ${W?`${Ci}<span>目标机构：${n(W)}</span>`:""}
            </div>
            <p class="au-err" id="au-jn_code-err" aria-live="polite">${n(x.jn_code??"")}</p>
          </div>

          <div class="au-field ${x.jn_name?"bad":""}" data-f="jn_name">
            <div class="au-lab"><label for="au-jn_name">姓名</label></div>
            <div class="au-ctl">
              <input id="au-jn_name" name="jn_name" class="au-in" type="text" autocomplete="name" value="${n(C)}" aria-invalid="${x.jn_name?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_name-err" aria-live="polite">${n(x.jn_name??"")}</p>
          </div>

          <div class="au-field ${x.jn_dept?"bad":""}" data-f="jn_dept">
            <div class="au-lab"><label for="au-jn_dept">部门 / 职务<span class="fld-opt">选填</span></label></div>
            <div class="au-ctl">
              <input id="au-jn_dept" name="jn_dept" class="au-in" type="text" autocomplete="organization-title" value="${n(q)}" aria-invalid="${x.jn_dept?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_dept-err" aria-live="polite">${n(x.jn_dept??"")}</p>
          </div>

          <div class="au-field ${x.jn_account?"bad":""}" data-f="jn_account">
            <div class="au-lab"><label for="au-jn_account">电子邮箱或手机号码</label></div>
            <div class="au-ctl">
              <input id="au-jn_account" name="jn_account" class="au-in has-code-btn" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(Z)}" aria-invalid="${x.jn_account?"true":"false"}" />
              <button type="button" class="au-suffix au-getcode" data-act="jn-send-code" ${fe>0?"disabled":""}>
                ${fe>0?`${fe} 秒后重发`:J?"重新获取":"获取验证码"}
              </button>
            </div>
            <p class="au-err" id="au-jn_account-err" aria-live="polite">${n(x.jn_account??"")}</p>
            <p class="au-hint" id="au-jn_account-hint" role="status" aria-live="polite">${J?`验证码已发送至 ${n(J)}`:""}</p>
          </div>

          <div class="au-field ${x.jn_vcode?"bad":""}" data-f="jn_vcode">
            <div class="au-lab">
              <label for="au-jn_vcode">验证码</label>
              ${M}
            </div>
            <div class="au-ctl">
              <input id="au-jn_vcode" name="jn_vcode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(X)}" aria-invalid="${x.jn_vcode?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_vcode-err" aria-live="polite">${n(x.jn_vcode??"")}</p>
          </div>

          <div class="au-field ${x.jn_pwd?"bad":""}" data-f="jn_pwd">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-jn_pwd">设置密码</label>
                ${Nn("au-jn-pwd-info","设置密码说明",Vs)}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-jn_pwd" name="jn_pwd" class="au-in has-suffix" type="${Pe?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(be)}" aria-invalid="${x.jn_pwd?"true":"false"}" />
              <button type="button" class="au-suffix au-eye" data-act="jn-toggle-eye" aria-controls="au-jn_pwd" aria-label="${Pe?"隐藏密码":"显示密码"}">
                ${Pe?en:Qa}
              </button>
            </div>
            <p class="au-err" id="au-jn_pwd-err" aria-live="polite">${n(x.jn_pwd??"")}</p>
          </div>

          ${pa("au-jn_consent","jn_consent",Je,"jn_consent")}

          <div class="au-ferr" id="au-reg-ferr" role="alert" ${ee?"":"hidden"}>
            ${Xa}
            <span data-role="ferr-text">${n(ee)}</span>
          </div>

          <button type="submit" class="au-primary" ${je?"disabled":""}>
            ${je?'<span class="au-spinner" aria-hidden="true"></span><span>正在提交…</span>':"<span>注册并申请加入</span>"}
          </button>
        </fieldset>
      </form>
    `}function Tt(){const y=Mi(K),M=Ca(Ne),O=M>=hn*.8?`${M} / ${hn}`:"",N=`
      <span data-role="ap-novcode-wrap" ${Ee?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-ap-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-ap-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-ap-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `;return`
      <p class="au-lead">提交企业信息，经 PACOM 审核通过后开通机构。</p>
      <form class="au-reg-form" data-reg-form="apply" novalidate>
        <fieldset ${je?"disabled":""}>
          <div class="au-field ${x.ap_org?"bad":""}" data-f="ap_org">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-ap_org">机构名称</label>
                ${Nn("au-ap-org-info","机构名称说明",["请填写营业执照等登记证书上的完整名称。"])}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-ap_org" name="ap_org" class="au-in" type="text" autocomplete="organization" value="${n(Y)}" aria-invalid="${x.ap_org?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_org-err" aria-live="polite">${n(x.ap_org??"")}</p>
          </div>

          <div class="au-field ${x.ap_region?"bad":""}" data-f="ap_region">
            <div class="au-lab"><label for="au-ap_prov">所在地区</label></div>
            <div class="au-row-eq">
              <div class="au-select-wrap">
                <select id="au-ap_prov" name="ap_prov" class="au-select ${K?"":"is-placeholder"}" aria-label="省份" aria-invalid="${x.ap_region?"true":"false"}">
                  <option value="" ${K?"":"selected"}>省份</option>
                  ${Ml.map(([L])=>`<option value="${n(L)}" ${K===L?"selected":""}>${n(L)}</option>`).join("")}
                </select>
                ${qi}
              </div>
              <div class="au-select-wrap">
                <select id="au-ap_city" name="ap_city" class="au-select ${re?"":"is-placeholder"}" aria-label="城市" ${K?"":"disabled"} aria-invalid="${x.ap_region?"true":"false"}">
                  <option value="" ${re?"":"selected"}>城市</option>
                  ${y.map(L=>`<option value="${n(L)}" ${re===L?"selected":""}>${n(L)}</option>`).join("")}
                </select>
                ${qi}
              </div>
            </div>
            <p class="au-err" id="au-ap_region-err" aria-live="polite">${n(x.ap_region??"")}</p>
          </div>

          <div class="au-field ${x.ap_name?"bad":""}" data-f="ap_name">
            <div class="au-lab"><label for="au-ap_name">姓名</label></div>
            <div class="au-ctl">
              <input id="au-ap_name" name="ap_name" class="au-in" type="text" autocomplete="name" value="${n(Xe)}" aria-invalid="${x.ap_name?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_name-err" aria-live="polite">${n(x.ap_name??"")}</p>
          </div>

          <div class="au-field ${x.ap_dept?"bad":""}" data-f="ap_dept">
            <div class="au-lab"><label for="au-ap_dept">部门 / 职务<span class="fld-opt">选填</span></label></div>
            <div class="au-ctl">
              <input id="au-ap_dept" name="ap_dept" class="au-in" type="text" autocomplete="organization-title" value="${n(ne)}" aria-invalid="${x.ap_dept?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_dept-err" aria-live="polite">${n(x.ap_dept??"")}</p>
          </div>

          <div class="au-field ${x.ap_email?"bad":""}" data-f="ap_email">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-ap_email">电子邮箱</label>
                ${Nn("au-ap-email-info","电子邮箱说明",["审核结果与机构开通链接将发送至此邮箱，请填写常用工作邮箱。"])}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-ap_email" name="ap_email" class="au-in" type="email" inputmode="email" autocomplete="email" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(Re)}" aria-invalid="${x.ap_email?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_email-err" aria-live="polite">${n(x.ap_email??"")}</p>
          </div>

          <div class="au-field ${x.ap_phone?"bad":""}" data-f="ap_phone">
            <div class="au-lab"><label for="au-ap_phone">手机号码</label></div>
            <div class="au-ctl">
              <input id="au-ap_phone" name="ap_phone" class="au-in has-code-btn" type="tel" inputmode="tel" autocomplete="tel" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(xe)}" aria-invalid="${x.ap_phone?"true":"false"}" />
              <button type="button" class="au-suffix au-getcode" data-act="ap-send-code" ${z>0?"disabled":""}>
                ${z>0?`${z} 秒后重发`:Ee?"重新获取":"获取验证码"}
              </button>
            </div>
            <p class="au-err" id="au-ap_phone-err" aria-live="polite">${n(x.ap_phone??"")}</p>
            <p class="au-hint" id="au-ap_phone-hint" role="status" aria-live="polite">${Ee?`验证码已发送至 ${n(Ee)}`:""}</p>
          </div>

          <div class="au-field ${x.ap_sms?"bad":""}" data-f="ap_sms">
            <div class="au-lab">
              <label for="au-ap_sms">短信验证码</label>
              ${N}
            </div>
            <div class="au-ctl">
              <input id="au-ap_sms" name="ap_sms" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(Ge)}" aria-invalid="${x.ap_sms?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_sms-err" aria-live="polite">${n(x.ap_sms??"")}</p>
          </div>

          <div class="au-field ${x.ap_overview?"bad":""}" data-f="ap_overview">
            <div class="au-lab"><label for="au-ap_overview">项目概况<span class="fld-opt">选填</span></label></div>
            <div class="ws-textarea-shell au-note-shell">
              <textarea id="au-ap_overview" name="ap_overview" class="au-in au-ta au-ta-std" rows="3" aria-invalid="${x.ap_overview?"true":"false"}">${n(Ne)}</textarea>
              <button type="button" class="ws-resize" data-space-resize="au-ap_overview" aria-label="调整项目概况输入框高度；按上下方向键调整"></button>
            </div>
            <p class="au-err" id="au-ap_overview-err" aria-live="polite">${n(x.ap_overview??"")}</p>
            <p class="au-hint au-char-count" id="au-ap_overview-count" ${O?"":"hidden"}>${n(O)}</p>
          </div>

          ${pa("au-ap_consent","ap_consent",Te,"ap_consent")}

          <div class="au-ferr" id="au-reg-ferr" role="alert" ${ee?"":"hidden"}>
            ${Xa}
            <span data-role="ferr-text">${n(ee)}</span>
          </div>

          <button type="submit" class="au-primary" ${je?"disabled":""}>
            ${je?'<span class="au-spinner" aria-hidden="true"></span><span>正在提交…</span>':"<span>提交开通申请</span>"}
          </button>
        </fieldset>
      </form>
    `}async function ua(){const y=Xo(Z);if(y){x.jn_account=y,Ye("jn_account"),e.querySelector("#au-jn_account")?.focus({preventScroll:!0});return}delete x.jn_account,Ye("jn_account");const M=Dt(Z),O=++se,N=e.querySelector('[data-act="jn-send-code"]');N&&(N.disabled=!0,N.textContent="发送中…");try{const L=await t.sendVerificationCode({target:M,purpose:"register_join",consentAcceptedAt:new Date().toISOString()});if(o||O!==se||Dt(Z)!==M)return;J=L.maskedTarget||Ja(M);const B=e.querySelector("#au-jn_account-hint");B&&(B.textContent=`验证码已发送至 ${J}`);const H=e.querySelector('[data-role="jn-novcode-wrap"]');H&&(H.hidden=!1),st(L.cooldownSeconds||60),N&&(N.disabled=!0,N.textContent=`${fe} 秒后重发`),e.querySelector("#au-jn_vcode")?.focus({preventScroll:!0})}catch(L){if(o||O!==se||Dt(Z)!==M)return;N&&(N.disabled=!1,N.textContent=J?"重新获取":"获取验证码"),ee=L instanceof Error?L.message:"暂时无法发送验证码，请稍后再试。",it()}}async function Ct(){const y=Ya(xe);if(y){x.ap_phone=y,Ye("ap_phone"),e.querySelector("#au-ap_phone")?.focus({preventScroll:!0});return}delete x.ap_phone,Ye("ap_phone");const M=Dt(xe),O=++D,N=e.querySelector('[data-act="ap-send-code"]');N&&(N.disabled=!0,N.textContent="发送中…");try{const L=await t.sendVerificationCode({target:M,purpose:"org_apply",consentAcceptedAt:new Date().toISOString()});if(o||O!==D||Dt(xe)!==M)return;Ee=L.maskedTarget||Ja(M);const B=e.querySelector("#au-ap_phone-hint");B&&(B.textContent=`验证码已发送至 ${Ee}`);const H=e.querySelector('[data-role="ap-novcode-wrap"]');H&&(H.hidden=!1),mt(L.cooldownSeconds||60),N&&(N.disabled=!0,N.textContent=`${z} 秒后重发`),e.querySelector("#au-ap_sms")?.focus({preventScroll:!0})}catch(L){if(o||O!==D||Dt(xe)!==M)return;N&&(N.disabled=!1,N.textContent=Ee?"重新获取":"获取验证码"),ee=L instanceof Error?L.message:"暂时无法发送验证码，请稍后再试。",it()}}function ca(y){Ve.bind(y);const M=y.querySelector("#au-jn_code"),O=y.querySelector("#au-jn_name"),N=y.querySelector("#au-jn_dept"),L=y.querySelector("#au-jn_account"),B=y.querySelector("#au-jn_vcode"),H=y.querySelector("#au-jn_pwd"),ke=y.querySelector("#au-jn_consent");M?.addEventListener("input",()=>{He=Fi(M.value),M.value=He,(x.jn_code||ee)&&(delete x.jn_code,ee="",Ye("jn_code"),it()),Qt(He)}),O?.addEventListener("input",()=>{C=O.value,(x.jn_name||ee)&&(delete x.jn_name,ee="",Ye("jn_name"),it())}),N?.addEventListener("input",()=>{q=N.value,x.jn_dept&&(delete x.jn_dept,Ye("jn_dept"))}),L?.addEventListener("input",()=>{if(Z=L.value,se+=1,J||fe>0){J="",we();const De=y.querySelector("#au-jn_account-hint");De&&(De.textContent="");const ye=y.querySelector('[data-role="jn-novcode-wrap"]');ye&&(ye.hidden=!0),Ve.close(!1);const he=y.querySelector('[data-act="jn-send-code"]');he&&(he.disabled=!1,he.textContent="获取验证码")}(x.jn_account||ee)&&(delete x.jn_account,ee="",Ye("jn_account"),it())}),B?.addEventListener("input",()=>{X=B.value.replace(/\D/g,"").slice(0,6),B.value=X,(x.jn_vcode||ee)&&(delete x.jn_vcode,ee="",Ye("jn_vcode"),it())}),H?.addEventListener("input",()=>{be=H.value,(x.jn_pwd||ee)&&(delete x.jn_pwd,ee="",Ye("jn_pwd"),it())}),ke?.addEventListener("change",()=>{Je=ke.checked,Je&&x.jn_consent&&(delete x.jn_consent,Ye("jn_consent"))}),y.querySelector('[data-act="jn-toggle-eye"]')?.addEventListener("click",De=>{Pe=!Pe;const ye=De.currentTarget;if(H){const he=H.selectionStart,Me=H.selectionEnd;H.type=Pe?"text":"password",H.focus({preventScroll:!0}),he!==null&&Me!==null&&H.setSelectionRange(he,Me)}ye.setAttribute("aria-label",Pe?"隐藏密码":"显示密码"),ye.innerHTML=Pe?en:Qa}),y.querySelector('[data-act="jn-send-code"]')?.addEventListener("click",De=>{const ye=Xo(Z);if(ye){x.jn_account=ye,Ye("jn_account"),L?.focus({preventScroll:!0});return}if(!Je){p=()=>{Je=!0,ke&&(ke.checked=!0),delete x.jn_consent,Ye("jn_consent"),ua()},tt("consent_ask",De.currentTarget);return}ua()}),y.querySelector('form[data-reg-form="join"]')?.addEventListener("submit",async De=>{if(De.preventDefault(),je)return;x={},ee="",w&&(w="",y.querySelector('[data-role="jn-form-notice"]')?.remove());const ye=He.replace(/\D/g,"");if(ye.length!==9)x.jn_code="请输入 9 位机构邀请码";else if(!W){const _e=++ce;_=!0;try{const at=await t.resolveInviteCode(ye);if(o||_e!==ce)return;_=!1,at.valid&&at.organizationName?(W=at.organizationName,Ut()):x.jn_code=at.message??"邀请码不正确或已失效，请向机构管理员确认。"}catch(at){if(o||_e!==ce)return;_=!1,x.jn_code=at instanceof Error?at.message:"暂时无法核验邀请码，请稍后再试。"}}C.trim()?Ca(C.trim())>Pn&&(x.jn_name=`姓名不超过 ${Pn} 个字`):x.jn_name="请输入姓名",Ca(q.trim())>Ko&&(x.jn_dept=`部门 / 职务不超过 ${Ko} 个字`);const he=Xo(Z);he&&(x.jn_account=he),/^\d{6}$/.test(X.trim())||(x.jn_vcode="请输入 6 位验证码");const Me=Hs(be);Me&&(x.jn_pwd=Me),Je||(x.jn_consent="请阅读并同意隐私政策和使用条款");for(const _e of["jn_code","jn_name","jn_dept","jn_account","jn_vcode","jn_pwd","jn_consent"])Ye(_e);if(it(),Object.keys(x).length>0){const _e=Object.keys(x)[0];y.querySelector(`#au-${_e}`)?.focus({preventScroll:!0});return}je=!0,Ze("正在提交…","注册并申请加入");try{if(c=await t.registerAndJoin({inviteCode:ye,displayName:C.trim(),departmentTitle:q.trim()||void 0,account:Dt(Z),verificationCode:X.trim(),password:be,consentAcceptedAt:new Date().toISOString()}),o)return;je=!1,Rt()}catch(_e){if(o)return;je=!1,ee=_e instanceof Error?_e.message:"暂时无法提交申请，请稍后再试。",Ze("正在提交…","注册并申请加入"),it()}})}function Ma(y){Ve.bind(y),Tl(y);const M=y.querySelector("#au-ap_org"),O=y.querySelector("#au-ap_prov"),N=y.querySelector("#au-ap_city"),L=y.querySelector("#au-ap_name"),B=y.querySelector("#au-ap_dept"),H=y.querySelector("#au-ap_email"),ke=y.querySelector("#au-ap_phone"),De=y.querySelector("#au-ap_sms"),ye=y.querySelector("#au-ap_overview"),he=y.querySelector("#au-ap_overview-count"),Me=y.querySelector("#au-ap_consent");M?.addEventListener("input",()=>{Y=M.value,(x.ap_org||ee)&&(delete x.ap_org,ee="",Ye("ap_org"),it())}),O?.addEventListener("change",()=>{K=O.value,O.classList.toggle("is-placeholder",!K);const _e=Mi(K);re=_e.length===1?_e[0]:"",N&&(N.disabled=!K,N.innerHTML=`<option value="" ${re?"":"selected"}>城市</option>`+_e.map(at=>`<option value="${n(at)}" ${re===at?"selected":""}>${n(at)}</option>`).join(""),N.classList.toggle("is-placeholder",!re)),K&&re&&x.ap_region&&(delete x.ap_region,Ye("ap_region"))}),N?.addEventListener("change",()=>{re=N.value,N.classList.toggle("is-placeholder",!re),K&&re&&x.ap_region&&(delete x.ap_region,Ye("ap_region"))}),L?.addEventListener("input",()=>{Xe=L.value,(x.ap_name||ee)&&(delete x.ap_name,ee="",Ye("ap_name"),it())}),B?.addEventListener("input",()=>{ne=B.value,x.ap_dept&&(delete x.ap_dept,Ye("ap_dept"))}),H?.addEventListener("input",()=>{Re=H.value,(x.ap_email||ee)&&(delete x.ap_email,ee="",Ye("ap_email"),it())}),ke?.addEventListener("input",()=>{if(xe=ke.value,D+=1,Ee||z>0){Ee="",m();const _e=y.querySelector("#au-ap_phone-hint");_e&&(_e.textContent="");const at=y.querySelector('[data-role="ap-novcode-wrap"]');at&&(at.hidden=!0),Ve.close(!1);const lt=y.querySelector('[data-act="ap-send-code"]');lt&&(lt.disabled=!1,lt.textContent="获取验证码")}(x.ap_phone||ee)&&(delete x.ap_phone,ee="",Ye("ap_phone"),it())}),De?.addEventListener("input",()=>{Ge=De.value.replace(/\D/g,"").slice(0,6),De.value=Ge,(x.ap_sms||ee)&&(delete x.ap_sms,ee="",Ye("ap_sms"),it())}),ye?.addEventListener("input",()=>{Ne=ye.value;const _e=Ca(Ne);he&&(_e>=hn*.8?(he.textContent=`${_e} / ${hn}`,he.hidden=!1):he.hidden=!0),x.ap_overview&&_e<=hn&&(delete x.ap_overview,Ye("ap_overview"))}),Me?.addEventListener("change",()=>{Te=Me.checked,Te&&x.ap_consent&&(delete x.ap_consent,Ye("ap_consent"))}),y.querySelector('[data-act="ap-send-code"]')?.addEventListener("click",_e=>{const at=Ya(xe);if(at){x.ap_phone=at,Ye("ap_phone"),ke?.focus({preventScroll:!0});return}if(!Te){p=()=>{Te=!0,Me&&(Me.checked=!0),delete x.ap_consent,Ye("ap_consent"),Ct()},tt("consent_ask",_e.currentTarget);return}Ct()}),y.querySelector('form[data-reg-form="apply"]')?.addEventListener("submit",async _e=>{if(_e.preventDefault(),je)return;x={},ee="",Y.trim()?Ca(Y.trim())>ml&&(x.ap_org=`机构名称不超过 ${ml} 个字`):x.ap_org="请输入机构名称",(!K||!re)&&(x.ap_region="请选择所在地区"),Xe.trim()?Ca(Xe.trim())>Pn&&(x.ap_name=`姓名不超过 ${Pn} 个字`):x.ap_name="请输入姓名",Ca(ne.trim())>Ko&&(x.ap_dept=`部门 / 职务不超过 ${Ko} 个字`),Vn(Re)||(x.ap_email="请输入有效的电子邮箱");const at=Ya(xe);at&&(x.ap_phone=at),/^\d{6}$/.test(Ge.trim())||(x.ap_sms="请输入 6 位短信验证码"),Ca(Ne)>hn&&(x.ap_overview=`项目概况不超过 ${hn} 个字`),Te||(x.ap_consent="请阅读并同意隐私政策和使用条款");for(const lt of["ap_org","ap_region","ap_name","ap_dept","ap_email","ap_phone","ap_sms","ap_overview","ap_consent"])Ye(lt);if(it(),Object.keys(x).length>0){const lt=Object.keys(x)[0],Qe=lt==="ap_region"?K?"au-ap_city":"au-ap_prov":`au-${lt}`;y.querySelector(`#${Qe}`)?.focus({preventScroll:!0});return}je=!0,Ze("正在提交…","提交开通申请");try{if(v=await t.submitOrgApplication({organizationName:Y.trim(),province:K,city:re,contactName:Xe.trim(),departmentTitle:ne.trim()||void 0,email:Dt(Re),phone:Dt(xe),smsCode:Ge.trim(),projectOverview:Ne.trim()||void 0,consentAcceptedAt:new Date().toISOString()}),o)return;je=!1,Rt()}catch(lt){if(o)return;je=!1,ee=lt instanceof Error?lt.message:"暂时无法提交开通申请，请稍后再试。",Ze("正在提交…","提交开通申请"),it()}})}function sa(){Ve.close(!1);const y=e.querySelector('[data-role="reg-body-host"]');y&&(y.setAttribute("aria-labelledby","au-tab-"+s),s==="join"?(y.innerHTML=kt(),ca(y)):(y.innerHTML=Tt(),Ma(y)))}function da(y,M=!1){s===y||je||(s=y,x={},ee="",w="",e.querySelectorAll('[data-act="switch-reg-tab"]').forEach(O=>{const N=O.dataset.tab===y;O.setAttribute("aria-selected",String(N)),O.tabIndex=N?0:-1,N&&M&&O.focus({preventScroll:!0})}),Gn(e),sa(),e.querySelector(".au-left")?.scrollTo({top:0}))}function Ua(){if(v)return{title:"开通申请已提交 ｜ PACOM Station",bodyHtml:`
          <h1 class="au-h1">开通申请已提交</h1>
          <p class="au-lead">预计 1–2 个工作日完成审核，审核通过后将发送开通链接至你的邮箱。</p>
          <div class="au-summary-card">
            <div class="au-summary-row">
              <span class="au-summary-k">申请单号</span>
              <span class="au-summary-v au-summary-v-copy is-tabular">
                <span>${n(v.applicationId)}</span>
                <button type="button" class="au-summary-copy-btn" data-act="copy-receipt" data-copy-val="${n(v.applicationId)}" aria-label="复制申请单号" title="复制申请单号">${bo}</button>
              </span>
            </div>
            <div class="au-summary-row"><span class="au-summary-k">申请机构</span><span class="au-summary-v">${n(v.organizationName)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">通知邮箱</span><span class="au-summary-v is-tabular">${n(v.maskedEmail)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">当前状态</span><span class="au-status-pill au-status-pill--pending">待审核</span></div>
          </div>
          <button type="button" class="au-secondary" data-act="back-login"><span>返回登录</span></button>
        `};const y=c;return{title:"加入申请已提交 ｜ PACOM Station",bodyHtml:`
        <h1 class="au-h1">加入申请已提交</h1>
        <p class="au-lead">已提交至<b>${n(y.organizationName)}</b>，管理员批准后将发送登录通知。</p>
        <div class="au-summary-card">
          <div class="au-summary-row">
            <span class="au-summary-k">申请单号</span>
            <span class="au-summary-v au-summary-v-copy is-tabular">
              <span>${n(y.requestId)}</span>
              <button type="button" class="au-summary-copy-btn" data-act="copy-receipt" data-copy-val="${n(y.requestId)}" aria-label="复制申请单号" title="复制申请单号">${bo}</button>
            </span>
          </div>
          <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${n(y.organizationName)}</span></div>
          <div class="au-summary-row"><span class="au-summary-k">登录账户</span><span class="au-summary-v is-tabular">${n(y.maskedAccount)}</span></div>
          <div class="au-summary-row"><span class="au-summary-k">当前状态</span><span class="au-status-pill au-status-pill--pending">待管理员审批</span></div>
        </div>
        <div class="au-ferr" id="au-reg-ferr" role="alert" ${ee?"":"hidden"}>
          ${Xa}
          <span data-role="ferr-text">${n(ee)}</span>
        </div>
        <button type="button" class="au-secondary" data-act="back-login"><span>返回登录</span></button>
        ${t.withdrawJoinApplication?`
          <div class="au-quiet-action">
            <button type="button" class="au-quiet-btn" data-act="ask-withdraw" ${g?"disabled":""}>${g?"正在撤回…":"撤回申请"}</button>
          </div>`:""}
      `}}function ha(y){F(),T=y,ge=window.setInterval(()=>{T-=1,T<=0&&F();const M=e.querySelector('[data-act="iv-send-sec"]');M&&(M.disabled=T>0,M.textContent=T>0?`${T} 秒后重发`:ie?"重新获取":"获取验证码")},1e3)}function ja(y){return y.requiredSecondaryChannel!==void 0?y.requiredSecondaryChannel:jr(y.kind,y.role,y.targetChannel)}function ia(y){return Dt(y).toLowerCase().replace(/[\s\-()]/g,"")}function vt(y,M){if(!y)return!1;const O=ia(M.targetValue);if(!O)return!1;const N=M.targetChannel==="email"?y.email:y.phone;return!!N&&ia(N)===O}async function Wt(y){const M=y==="phone"?Ya(pe):Vn(pe)?"":"请输入有效的电子邮箱";if(M){x.iv_sec=M,Ye("iv_sec"),e.querySelector("#au-iv_sec")?.focus({preventScroll:!0});return}delete x.iv_sec,Ye("iv_sec");const O=Dt(pe),N=++le,L=e.querySelector('[data-act="iv-send-sec"]');L&&(L.disabled=!0,L.textContent="发送中…");try{const B=await t.sendVerificationCode({target:O,purpose:"bind",consentAcceptedAt:new Date().toISOString()});if(o||N!==le||Dt(pe)!==O)return;ie=B.maskedTarget||Ja(O);const H=e.querySelector("#au-iv_sec-hint");H&&(H.textContent=`验证码已发送至 ${ie}`);const ke=e.querySelector('[data-role="iv-novcode-wrap"]');ke&&(ke.hidden=!1),ha(B.cooldownSeconds||60),L&&(L.disabled=!0,L.textContent=`${T} 秒后重发`),e.querySelector("#au-iv_seccode")?.focus({preventScroll:!0})}catch(B){if(o||N!==le||Dt(pe)!==O)return;L&&(L.disabled=!1,L.textContent=ie?"重新获取":"获取验证码"),ee=B instanceof Error?B.message:"暂时无法发送验证码，请稍后再试。",it()}}function ft(){if($)return{title:"核验链接 ｜ PACOM Station",bodyHtml:`
          <div class="au-loading-state" role="status" aria-live="polite">
            <span class="au-spinner au-spinner--muted" aria-hidden="true"></span>
            <span>正在核验链接…</span>
          </div>
        `};if(G&&G.status==="accepted"){const he=G.kind==="owner",Me=he?"机构已完成开通":"邀请已被接受",_e=d?`该${he?"开通":"邀请"}链接已完成激活，你可以直接进入工作区访问<b>${n(G.organizationName)}</b>。`:`该${he?"开通":"邀请"}链接已完成激活，你可以直接登录访问<b>${n(G.organizationName)}</b>。`;return{title:`${Me} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${Me}</h1>
          <p class="au-lead">${_e}</p>
          <button type="button" class="au-secondary" data-act="${d?"iv-back-ws":"back-login"}"><span>${d?"进入工作区":"前往登录"}</span></button>
        `}}if(Q||!G||G.status!=="pending"){const he=G?.kind==="owner",Me=G?.organizationName?n(G.organizationName):"",_e=G?.inviterName?n(G.inviterName):"机构管理员";let at="邀请链接已失效",lt="此链接无效或已过期，请联系邀请人或机构管理员重新发送。";return Q?lt=n(Q):G?.status==="expired"?(at=he?"开通链接已过期":"邀请链接已过期",lt=he?`开通${Me?`<b>${Me}</b>的`:""}链接已过期，请联系支持团队重新发送。`:`加入${Me?`<b>${Me}</b>的`:""}邀请链接已过期，请联系${_e}重新发送。`):G?.status==="revoked"&&(at=he?"开通链接已撤销":"邀请已撤销",lt=he?`开通${Me?`<b>${Me}</b>的`:""}链接已被撤销，请联系支持团队重新发送。`:`加入${Me?`<b>${Me}</b>的`:""}邀请已被撤销，如需加入请联系${_e}重新发送。`),{title:`${at} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${at}</h1>
          <p class="au-lead">${lt}</p>
          <button type="button" class="au-secondary" data-act="${d?"iv-back-ws":"back-login"}"><span>${d?"返回工作区":"返回登录"}</span></button>
        `}}const y=G,M=y.kind==="owner",O=M?"开通机构":"加入机构",N=y.targetChannel==="phone"?"受邀手机号码":"受邀电子邮箱",L=y.targetChannel==="phone"?_i(y.targetValue):y.targetValue;if(d){if(vt(d,y)){const at=M?`<b>${n(y.organizationName)}</b>已审核通过，确认后即以机构管理员身份完成开通。<span class="au-lead-meta">有效期至 ${n(y.expiresAt)}</span>`:`${n(y.inviterName||"机构管理员")}邀请你以${n(y.roleLabel||"成员")}身份加入<b>${n(y.organizationName)}</b>。<span class="au-lead-meta">有效期至 ${n(y.expiresAt)}</span>`;return{title:`${O} ｜ PACOM Station`,bodyHtml:`
            <h1 class="au-h1">${O}</h1>
            <p class="au-lead">${at}</p>
            <div class="au-summary-card">
              <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${n(y.organizationName)}</span></div>
              <div class="au-summary-row"><span class="au-summary-k">授予角色</span><span class="au-summary-v">${n(y.roleLabel||(M?"机构管理员":"成员"))}</span></div>
              <div class="au-summary-row"><span class="au-summary-k">当前账户</span><span class="au-summary-v is-tabular">${n(d.displayName)} ｜ ${n(L)}</span></div>
            </div>
            <div class="au-ferr" id="au-reg-ferr" role="alert" ${ee?"":"hidden"}>
              ${Xa}
              <span data-role="ferr-text">${n(ee)}</span>
            </div>
            <button type="button" class="au-primary" data-act="iv-confirm-join" ${je?"disabled":""}>
              ${je?'<span class="au-spinner" aria-hidden="true"></span><span>正在处理…</span>':`<span>${M?"确认开通":"确认加入"}</span>`}
            </button>
            <div class="au-quiet-action">
              <button type="button" class="au-quiet-btn" data-act="iv-back-ws">返回工作区</button>
            </div>
          `}}const he=Ja(y.targetValue),Me=d.email||(d.phone?_i(d.phone):"");return{title:"请切换至受邀账户 ｜ PACOM Station",bodyHtml:`
          <h1 class="au-h1">请切换至受邀账户</h1>
          <p class="au-lead">${M?`该开通链接面向 <b>${n(he)}</b> 开通${n(y.organizationName)}，与当前登录账户不一致。`:`该邀请面向 <b>${n(he)}</b> 加入${n(y.organizationName)}，与当前登录账户不一致。`}</p>
          <div class="au-summary-card">
            <div class="au-summary-row"><span class="au-summary-k">当前账户</span><span class="au-summary-v is-tabular">${n(d.displayName)}${Me?` ｜ ${n(Me)}`:""}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">受邀账户</span><span class="au-summary-v is-tabular">${n(he)}</span></div>
          </div>
          <button type="button" class="au-primary" data-act="iv-switch-account"><span>切换账户登录</span></button>
          <div class="au-quiet-action">
            <button type="button" class="au-quiet-btn" data-act="iv-back-ws">返回工作区</button>
          </div>
        `}}if(y.accountExists){const he=M?`<b>${n(y.organizationName)}</b>已审核通过，请先登录已有账户完成开通。<span class="au-lead-meta">有效期至 ${n(y.expiresAt)}</span>`:`${n(y.inviterName||"机构管理员")}邀请你以${n(y.roleLabel||"成员")}身份加入<b>${n(y.organizationName)}</b>，请先登录已有账户完成确认。<span class="au-lead-meta">有效期至 ${n(y.expiresAt)}</span>`;return{title:`${O} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${O}</h1>
          <p class="au-lead">${he}</p>
          <div class="au-summary-card">
            <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${n(y.organizationName)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">授予角色</span><span class="au-summary-v">${n(y.roleLabel||(M?"机构管理员":"成员"))}</span></div>
            <div class="au-summary-row">
              <span class="au-summary-k">受邀账户</span>
              <span class="au-summary-v au-summary-v-copy is-tabular">
                <span>${n(L)}</span>
                <span class="au-status-pill au-status-pill--neutral">已注册</span>
              </span>
            </div>
          </div>
          <button type="button" class="au-primary" data-act="iv-go-login"><span>${M?"登录并开通":"登录并加入"}</span></button>
        `}}const B=M?`<b>${n(y.organizationName)}</b>已审核通过，设置密码后即以机构管理员身份开通。<span class="au-lead-meta">有效期至 ${n(y.expiresAt)}</span>`:`${n(y.inviterName||"机构管理员")}邀请你以${n(y.roleLabel||"成员")}身份加入<b>${n(y.organizationName)}</b>。<span class="au-lead-meta">有效期至 ${n(y.expiresAt)}</span>`,H=M?"完成开通":"注册并加入",ke=ja(y),De=M?`
        <div class="au-field">
          <div class="au-lab">
            <span class="au-lab-t">管理员账户</span>
            <span class="au-lab-status">${Ai}<span>已核验</span></span>
          </div>
          <div class="au-verified-card">
            <div class="au-verified-row">
              <span class="au-verified-k">${y.targetChannel==="phone"?"手机号码":"电子邮箱"}</span>
              <span class="au-verified-v">${n(L)}</span>
            </div>
            ${y.verifiedSecondaryMasked?`
              <div class="au-verified-row">
                <span class="au-verified-k">${y.targetChannel==="phone"?"电子邮箱":"手机号码"}</span>
                <span class="au-verified-v">${n(y.verifiedSecondaryMasked)}</span>
              </div>`:""}
          </div>
        </div>`:`
        <div class="au-field">
          <div class="au-lab">
            <span class="au-lab-t">${N}</span>
            <span class="au-lab-status">${Ai}<span>已核验</span></span>
          </div>
          <div class="au-locked-card">
            <span class="au-locked-val">${n(L)}</span>
          </div>
        </div>`,ye=ke?(()=>{const he=ke==="phone",Me=he?"手机号码":"电子邮箱",_e=he?"用于新设备登录、敏感操作与重置密码时的身份验证。":"机构管理员须绑定电子邮箱，用于接收订单、续费与安全通知。",at=he?"短信验证码":"邮件验证码",lt=he?"请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。":"请确认电子邮箱无误并检查垃圾邮件箱；如仍未收到，可点击页脚「联系我们」获取协助。";return`
            <div class="au-field ${x.iv_sec?"bad":""}" data-f="iv_sec">
              <div class="au-lab">
                <span class="au-lab-group">
                  <label for="au-iv_sec">${Me}</label>
                  ${Nn("au-iv-sec-info",`${Me}说明`,[_e])}
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_sec" name="iv_sec" class="au-in has-code-btn" type="${he?"tel":"email"}" inputmode="${he?"tel":"email"}" autocomplete="${he?"tel":"email"}" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(pe)}" aria-invalid="${x.iv_sec?"true":"false"}" />
                <button type="button" class="au-suffix au-getcode" data-act="iv-send-sec" ${T>0?"disabled":""}>
                  ${T>0?`${T} 秒后重发`:ie?"重新获取":"获取验证码"}
                </button>
              </div>
              <p class="au-err" id="au-iv_sec-err" aria-live="polite">${n(x.iv_sec??"")}</p>
              <p class="au-hint" id="au-iv_sec-hint" role="status" aria-live="polite">${ie?`验证码已发送至 ${n(ie)}`:""}</p>
            </div>

            <div class="au-field ${x.iv_seccode?"bad":""}" data-f="iv_seccode">
              <div class="au-lab">
                <label for="au-iv_seccode">${at}</label>
                <span data-role="iv-novcode-wrap" ${ie?"":"hidden"}>
                  <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-iv-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-iv-novcode-pop"><span>收不到验证码？</span></button>
                  <span id="au-iv-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
                    <span class="ws-info-text">${lt}</span>
                  </span>
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_seccode" name="iv_seccode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(ue)}" aria-invalid="${x.iv_seccode?"true":"false"}" />
              </div>
              <p class="au-err" id="au-iv_seccode-err" aria-live="polite">${n(x.iv_seccode??"")}</p>
            </div>
          `})():"";return{title:`${O} ｜ PACOM Station`,bodyHtml:`
        <h1 class="au-h1">${O}</h1>
        <p class="au-lead">${B}</p>
        <form class="au-reg-form" data-reg-form="invite" novalidate>
          <fieldset ${je?"disabled":""}>
            ${De}

            <div class="au-field ${x.iv_name?"bad":""}" data-f="iv_name">
              <div class="au-lab"><label for="au-iv_name">姓名</label></div>
              <div class="au-ctl">
                <input id="au-iv_name" name="iv_name" class="au-in" type="text" autocomplete="name" value="${n(de)}" aria-invalid="${x.iv_name?"true":"false"}" />
              </div>
              <p class="au-err" id="au-iv_name-err" aria-live="polite">${n(x.iv_name??"")}</p>
            </div>

            ${ye}

            <div class="au-field ${x.iv_pwd?"bad":""}" data-f="iv_pwd">
              <div class="au-lab">
                <span class="au-lab-group">
                  <label for="au-iv_pwd">设置密码</label>
                  ${Nn("au-iv-pwd-info","设置密码说明",Vs)}
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_pwd" name="iv_pwd" class="au-in has-suffix" type="${oe?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(me)}" aria-invalid="${x.iv_pwd?"true":"false"}" />
                <button type="button" class="au-suffix au-eye" data-act="iv-toggle-eye" aria-controls="au-iv_pwd" aria-label="${oe?"隐藏密码":"显示密码"}">
                  ${oe?en:Qa}
                </button>
              </div>
              <p class="au-err" id="au-iv_pwd-err" aria-live="polite">${n(x.iv_pwd??"")}</p>
            </div>

            ${pa("au-iv_consent","iv_consent",ze,"iv_consent")}

            <div class="au-ferr" id="au-reg-ferr" role="alert" ${ee?"":"hidden"}>
              ${Xa}
              <span data-role="ferr-text">${n(ee)}</span>
            </div>

            <button type="submit" class="au-primary" ${je?"disabled":""}>
              ${je?`<span class="au-spinner" aria-hidden="true"></span><span>${M?"正在开通…":"正在提交…"}</span>`:`<span>${H}</span>`}
            </button>
          </fieldset>
        </form>
      `}}function At(){Ve.bind(e),e.querySelector('[data-act="iv-back-ws"]')?.addEventListener("click",()=>{ve(),a.onBackToWorkspace?a.onBackToWorkspace():a.onBackToLogin()}),e.querySelector('[data-act="iv-go-login"]')?.addEventListener("click",()=>{if(!G)return;const ye=`#invite?token=${encodeURIComponent(G.token)}`,he=G.kind==="owner"?`登录后即可开通${G.organizationName}`:`登录后即可加入${G.organizationName}`;ve(),a.onGoLoginForInvite?a.onGoLoginForInvite(G.targetValue,he,ye):a.onBackToLogin()}),e.querySelector('[data-act="iv-switch-account"]')?.addEventListener("click",()=>{if(!G)return;const ye=`#invite?token=${encodeURIComponent(G.token)}`,Me=`请使用 ${Ja(G.targetValue)} 登录以${G.kind==="owner"?"开通机构":"接受邀请"}`;ve(),a.onSwitchAccountForInvite?a.onSwitchAccountForInvite(ye,Me):a.onBackToLogin()}),e.querySelector('[data-act="iv-confirm-join"]')?.addEventListener("click",async()=>{if(!(je||!G)){je=!0,ee="",Rt();try{const ye=await t.acceptInvitation({token:G.token});if(o)return;ve(),a.onAuthenticated(ye)}catch(ye){if(o)return;je=!1,ee=ye instanceof Error?ye.message:"暂时无法确认加入，请稍后再试。",Rt()}}});const y=e.querySelector('form[data-reg-form="invite"]');if(!y||!G)return;const M=e.querySelector("#au-iv_name"),O=e.querySelector("#au-iv_sec"),N=e.querySelector("#au-iv_seccode"),L=e.querySelector("#au-iv_pwd"),B=e.querySelector("#au-iv_consent"),H=G.kind==="owner",ke=H?"完成开通":"注册并加入",De=ja(G);M?.addEventListener("input",()=>{de=M.value,(x.iv_name||ee)&&(delete x.iv_name,ee="",Ye("iv_name"),it())}),O?.addEventListener("input",()=>{if(pe=O.value,le+=1,ie||T>0){ie="",F();const ye=e.querySelector("#au-iv_sec-hint");ye&&(ye.textContent="");const he=e.querySelector('[data-role="iv-novcode-wrap"]');he&&(he.hidden=!0),Ve.close(!1);const Me=e.querySelector('[data-act="iv-send-sec"]');Me&&(Me.disabled=!1,Me.textContent="获取验证码")}(x.iv_sec||ee)&&(delete x.iv_sec,ee="",Ye("iv_sec"),it())}),N?.addEventListener("input",()=>{ue=N.value.replace(/\D/g,"").slice(0,6),N.value=ue,(x.iv_seccode||ee)&&(delete x.iv_seccode,ee="",Ye("iv_seccode"),it())}),L?.addEventListener("input",()=>{me=L.value,(x.iv_pwd||ee)&&(delete x.iv_pwd,ee="",Ye("iv_pwd"),it())}),B?.addEventListener("change",()=>{ze=B.checked,ze&&x.iv_consent&&(delete x.iv_consent,Ye("iv_consent"))}),e.querySelector('[data-act="iv-send-sec"]')?.addEventListener("click",ye=>{if(!De)return;const he=De==="phone"?Ya(pe):Vn(pe)?"":"请输入有效的电子邮箱";if(he){x.iv_sec=he,Ye("iv_sec"),O?.focus({preventScroll:!0});return}if(!ze){p=()=>{ze=!0,B&&(B.checked=!0),delete x.iv_consent,Ye("iv_consent"),Wt(De)},tt("consent_ask",ye.currentTarget);return}Wt(De)}),e.querySelector('[data-act="iv-toggle-eye"]')?.addEventListener("click",ye=>{oe=!oe;const he=ye.currentTarget;if(L){const Me=L.selectionStart,_e=L.selectionEnd;L.type=oe?"text":"password",L.focus({preventScroll:!0}),Me!==null&&_e!==null&&L.setSelectionRange(Me,_e)}he.setAttribute("aria-label",oe?"隐藏密码":"显示密码"),he.innerHTML=oe?en:Qa}),y.addEventListener("submit",async ye=>{if(ye.preventDefault(),je||!G)return;if(x={},ee="",de.trim()?Ca(de.trim())>Pn&&(x.iv_name=`姓名不超过 ${Pn} 个字`):x.iv_name="请输入姓名",De){const _e=De==="phone"?Ya(pe):Vn(pe)?"":"请输入有效的电子邮箱";_e&&(x.iv_sec=_e),/^\d{6}$/.test(ue.trim())||(x.iv_seccode=De==="phone"?"请输入 6 位短信验证码":"请输入 6 位邮件验证码")}const he=Hs(me);he&&(x.iv_pwd=he),ze||(x.iv_consent="请阅读并同意隐私政策和使用条款");const Me=De?["iv_name","iv_sec","iv_seccode","iv_pwd","iv_consent"]:["iv_name","iv_pwd","iv_consent"];for(const _e of Me)Ye(_e);if(it(),Object.keys(x).length>0){const _e=Object.keys(x)[0];e.querySelector(`#au-${_e}`)?.focus({preventScroll:!0});return}je=!0,Ze(H?"正在开通…":"正在提交…",ke);try{const _e=await t.acceptInvitation({token:G.token,displayName:de.trim(),password:me,consentAcceptedAt:new Date().toISOString(),...De?{secondaryContact:Dt(pe),secondaryVerificationCode:ue.trim()}:{}});if(o)return;ve(),a.onAuthenticated(_e)}catch(_e){if(o)return;je=!1,ee=_e instanceof Error?_e.message:"暂时无法完成激活，请稍后再试。",Ze(H?"正在开通…":"正在提交…",ke),it()}})}function Rt(){I?.(),I=null,Ve.close(!1);let y="";if(c||v){const M=Ua();document.title=M.title,y=M.bodyHtml}else if(h){const M=ft();document.title=M.title,y=M.bodyHtml}else document.title="注册 ｜ PACOM Station",y=`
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
              <div class="au-logo">${ql}</div>
              ${y}
            </main>
          </div>
          ${_l()}
        </section>
        <aside class="au-art" aria-hidden="true">
          <div class="au-art-frame">
            <img src="./media/auth-hero.webp" alt="" />
          </div>
        </aside>
      </div>
      <div data-role="modal-host"></div>
    `,e.querySelectorAll('[data-act="back-login"]').forEach(M=>{M.addEventListener("click",()=>{ve(),a.onBackToLogin()})}),e.querySelectorAll('[data-act="open-contact"]').forEach(M=>{M.addEventListener("click",O=>{tt("contact",O.currentTarget)})}),e.querySelector('[data-act="ask-withdraw"]')?.addEventListener("click",M=>{!c||!t.withdrawJoinApplication||g||tt("withdraw_confirm",M.currentTarget)}),e.querySelectorAll('[data-act="copy-receipt"]').forEach(M=>{M.addEventListener("click",()=>{const O=M.dataset.copyVal??"";O&&(navigator.clipboard?.writeText&&navigator.clipboard.writeText(O).catch(()=>{}),M.classList.add("is-copied"),M.setAttribute("aria-label","已复制申请单号"),M.innerHTML=Al,P!==null&&window.clearTimeout(P),P=window.setTimeout(()=>{P=null,M.classList.remove("is-copied"),M.setAttribute("aria-label","复制申请单号"),M.innerHTML=bo},1800))})}),!c&&!v&&!h?(e.querySelectorAll('[data-act="switch-reg-tab"]').forEach(M=>{M.addEventListener("click",()=>{const O=M.dataset.tab;O&&da(O,!1)}),M.addEventListener("keydown",O=>{const N=Ra.indexOf(s);O.key==="ArrowRight"?(O.preventDefault(),da(Ra[(N+1)%Ra.length],!0)):O.key==="ArrowLeft"?(O.preventDefault(),da(Ra[(N-1+Ra.length)%Ra.length],!0)):O.key==="Home"?(O.preventDefault(),da(Ra[0],!0)):O.key==="End"&&(O.preventDefault(),da(Ra[Ra.length-1],!0))})}),sa(),Gn(e)):h&&!$&&At(),I=Rl(e)}Rt(),h&&S&&!c&&!v?(async()=>{try{const y=await t.getInvitationPreview(S);if(o)return;if(G=y,de=y.prefillName??"",$=!1,Rt(),!d&&y.status==="pending"&&!y.accountExists){const M=ja(y),O=de.trim()?M?"#au-iv_sec":"#au-iv_pwd":"#au-iv_name";e.querySelector(O)?.focus({preventScroll:!0})}}catch(y){if(o)return;$=!1,Q=y instanceof Error?y.message:"暂时无法读取邀请信息，请稍后再试。",Rt()}})():!h&&!c&&!v&&He.replace(/\D/g,"").length===9&&(Qt(He),e.querySelector("#au-jn_name")?.focus({preventScroll:!0}))}function _d(e){const t=e.replace(/^#\/?/,"").split("?")[0]??"";return t==="login"||t==="register"||t==="join"||t==="apply"||t==="invite"}function Dd(e){const t=e.replace(/^#\/?/,""),[a="",o=""]=t.split("?"),s=new URLSearchParams(o);if(a==="invite")return{kind:"invite",inviteToken:(s.get("token")??"").trim()};if(a==="register"||a==="join"||a==="apply"){const l=s.get("tab");return{kind:"register",initialMode:a==="apply"||l==="apply"?"apply":"join",prefillCode:s.get("code")??void 0}}return{kind:"login"}}export{Na as a,Ld as b,qd as c,Md as d,Ad as e,Cd as f,Ce as g,Ka as h,_d as i,xi as j,Fd as m,Dd as p,fl as r,an as s,Ed as u,Yt as w};
