import{n as Kt,d as Gt,f as Yt}from"./contracts-C5-AyxBQ.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))a(l);new MutationObserver(l=>{for(const h of l)if(h.type==="childList")for(const m of h.addedNodes)m.tagName==="LINK"&&m.rel==="modulepreload"&&a(m)}).observe(document,{childList:!0,subtree:!0});function n(l){const h={};return l.integrity&&(h.integrity=l.integrity),l.referrerPolicy&&(h.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?h.credentials="include":l.crossOrigin==="anonymous"?h.credentials="omit":h.credentials="same-origin",h}function a(l){if(l.ep)return;l.ep=!0;const h=n(l);fetch(l.href,h)}})();let st;function Ra(e){st=e}const Oe={get persistent(){return st?.persistent??globalThis.localStorage},get tab(){return st?.tab??globalThis.sessionStorage}};function Oa(e){const t=e.filter(n=>n.hardwareBinding).length;return t?`仍有 ${e.length} 台登记设备，其中 ${t} 台已绑定。请先解绑，再移除登记设备。`:e.length?`仍有 ${e.length} 台登记设备，移除设备后可删除。`:""}function Lt(e){const t=typeof e=="object"&&e!==null&&"status"in e?e.status:void 0,n=typeof e=="object"&&e!==null&&"code"in e?String(e.code??""):"",a=e instanceof Error?e.message:String(e),l=a.replace(/^\s*(?:400|401|403|404|409|500)\s+[A-Z_]+:\s*/i,"").trim()||a;return typeof t=="number"?{status:t===403?"forbidden":"error",detail:l}:{status:n.toUpperCase()==="FORBIDDEN"||/^403\b|\bFORBIDDEN\b|无权/i.test(a)?"forbidden":"error",detail:l}}function Ke(e,t,n){const a=n.allowedZoneIds?.length?new Set(n.allowedZoneIds):null;return e.filter(l=>!(l.floorId!==t||a&&(!l.logicalZoneId||!a.has(l.logicalZoneId))))}function Xt(e,t,n,a,l){if(!t.allowedFloorIds.includes(e))return{alarms:[],orders:[]};const h=!!t.allowedZoneIds?.length,m=new Set(Ke(n,e,t).map(w=>w.id)),$=a.filter(w=>w.floorId===e&&(!h||m.has(w.deviceId))),I=new Set($.map(w=>w.id));return{alarms:$,orders:l.filter(w=>w.floorId===e&&(!h||(w.deviceId?m.has(w.deviceId):!!(w.alarmId&&I.has(w.alarmId)))))}}function rt(e,t){const n=e.projects.filter(w=>t.allowedProjectIds.includes(w.id)),a=new Set(n.map(w=>w.id)),l=e.buildings.filter(w=>a.has(w.projectId)&&t.allowedBuildingIds.includes(w.id)),h=new Set(l.map(w=>w.id)),m=e.floors.filter(w=>h.has(w.buildingId)&&t.allowedFloorIds.includes(w.id)),$=new Set(m.map(w=>w.id)),I=e.zones.filter(w=>$.has(w.floorId)&&(!t.allowedZoneIds?.length||t.allowedZoneIds.includes(w.id)));return{projects:n,buildings:l,floors:m,zones:I}}function k(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}const Jt={"building-2":'<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>',"chart-column":'<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',"triangle-alert":'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',sparkles:'<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/>',"settings-2":'<path d="M20 7h-9"/><path d="M14 17H5"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/>',network:'<rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',"chevrons-up-down":'<path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',"chevron-left":'<path d="m15 18-6-6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',plus:'<path d="M5 12h14"/><path d="M12 5v14"/>',minus:'<path d="M5 12h14"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',"refresh-cw":'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',"arrow-left":'<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',star:'<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',check:'<path d="M20 6 9 17l-5-5"/>',menu:'<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',settings:'<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',"log-out":'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>',"panel-left":'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/>',"layout-dashboard":'<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',layers:'<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',"map-pin":'<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',list:'<path d="M3 12h.01"/><path d="M3 18h.01"/><path d="M3 6h.01"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M8 6h13"/>',"folder-kanban":'<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/><path d="M8 10v4"/><path d="M12 10v2"/><path d="M16 10v6"/>',waypoints:'<circle cx="12" cy="4.5" r="2.5"/><path d="m10.2 6.3-3.9 3.9"/><circle cx="4.5" cy="12" r="2.5"/><path d="M7 12h10"/><circle cx="19.5" cy="12" r="2.5"/><path d="m13.8 17.7 3.9-3.9"/><circle cx="12" cy="19.5" r="2.5"/>',plug:'<path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/>',calendar:'<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',zap:'<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',"shield-check":'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',"key-round":'<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',"more-horizontal":'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',pencil:'<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',"trash-2":'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>',upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',"clipboard-check":'<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>'};function Qt(e){return e>=20?"1.5":e>=16?"1.75":e>=14?"2":"2.25"}function re(e,t=16,n=""){const a=Qt(t);return`<svg${n?` class="${n}"`:""} width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${a}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;">${Jt[e]}</svg>`}const nt="pacom.web.spaceScope.v1";function ea(){try{if(Oe.tab){const e=Oe.tab.getItem(nt);if(e){const t=JSON.parse(e);if(t&&typeof t=="object"&&"level"in t)return t}}}catch{}return{level:"all-projects"}}let at;function ct(){return at??=ea()}function it(e){at=e;try{Oe.tab&&Oe.tab.setItem(nt,JSON.stringify(e))}catch{}return at}function Ta(){try{return!!Oe.tab.getItem(nt)}catch{return!1}}function Pa(){at={level:"all-projects"};try{Oe.tab&&Oe.tab.removeItem(nt)}catch{}}function ht(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面"))return 999;const n=t.match(/(-?\d+)/);if(!n)return 0;const a=Number(n[1]);return t.startsWith("B")?-Math.abs(a):a}function ta(e){if(e==="all")return{level:"all-projects"};const t=e.split(":");return t[0]==="project"&&t[1]?{level:"project",projectId:t[1]}:t[0]==="building"&&t[1]&&t[2]?{level:"building",projectId:t[1],buildingId:t[2]}:t[0]==="floor"&&t[1]&&t[2]&&t[3]?{level:"floor",projectId:t[1],buildingId:t[2],floorId:t[3]}:{level:"all-projects"}}function Ze(e){switch(e.level){case"all-projects":return"all";case"project":return"project:"+e.projectId;case"building":return["building",e.projectId,e.buildingId].join(":");case"floor":return["floor",e.projectId,e.buildingId,e.floorId].join(":")}}function aa(e){const t=rt(e.tree,e.session.scope),n=e.maxGranularity??"floor",a=t.projects.map(v=>({key:"project:"+v.id,names:[v.name],level:"project"})),l=new Map(t.projects.map(v=>[v.id,v.name])),h=new Map(t.buildings.map(v=>[v.id,{key:["building",v.projectId,v.id].join(":"),names:[l.get(v.projectId),v.name],parent:"project:"+v.projectId,level:"building"}])),m=new Set(e.alarmFloorIds),$=n==="floor"?[...t.floors].sort((v,q)=>ht(q.name)-ht(v.name)).map(v=>{const q=h.get(v.buildingId);return{key:"floor:"+q.key.slice(9)+":"+v.id,names:[...q.names,v.name],parent:q.key,level:"floor",alarm:m.has(v.id)}}):[],I={key:"all",level:"all",names:["全部项目"]},w=[I,...a,...n==="project"?[]:h.values(),...$],B=new Map(w.map(v=>[v.key,v])),y=e.scope??ct();let u=Ze(y);return n==="project"&&y.level!=="all-projects"&&(u="project:"+y.projectId),n==="building"&&y.level==="floor"&&(u=["building",y.projectId,y.buildingId].join(":")),{choices:w,byKey:B,selected:B.get(u)??I,granularity:n,projectCount:a.length}}function na(e){const t=e.selected,n=t.parent?e.byKey.get(t.parent):void 0,a=t.level==="project"?t.key:t.level==="building"?t.parent:n?.parent,l=t.level==="building"?t.key:t.level==="floor"?t.parent:"";return{project:a||e.choices.find(h=>h.level==="project")?.key||"",building:l||e.choices.find(h=>h.level==="building"&&h.parent===(a||e.choices[1]?.key))?.key||"",column:t.level==="all"?"project":t.level,query:""}}function Et(e,t){const{choices:n,selected:a,granularity:l,byKey:h}=e;function m(v,q=!1,L=v.names.at(-1),j=""){const A=v.key===a.key&&!q,se=q&&(t.building===v.key||t.project===v.key);return`<button type="button" class="pacom-space-pop-item${A?" is-active":""}" ${q?"data-space-browse":"data-global-space-pick"}="${k(v.key)}"
      ${q?'aria-label="'+k("浏览"+L+"下级空间")+'"':'aria-current="'+A+'"'} ${se?'data-preview="true"':""}>
      <span class="pacom-space-choice-copy"><span>${k(L)}${v.alarm?'<i class="pacom-elev-dot" aria-label="有告警"></i>':""}</span>${j?"<small>"+k(j)+"</small>":""}</span>
      ${A?re("check",16):q?re("chevron-right",16):""}</button>`}const $=v=>v.normalize("NFKC").toLowerCase().trim(),I=$(t.query).split(/[\s/|｜]+/u).filter(Boolean);if(I.length){const v=n.filter(L=>I.every(j=>$(L.names.join(" ")).includes(j))),q=L=>I.includes($(L.names.at(-1)))?0:1;return v.sort((L,j)=>q(L)-q(j)),`<div class="pacom-space-pop-col" data-search-results><span class="pacom-space-pop-label" role="status">${v.length?v.length+" 个结果":l==="project"?"未找到匹配项目":"未找到匹配空间"}</span>
      ${v.map(L=>m(L,!1,L.names.at(-1),L.names.slice(0,-1).join(" / "))).join("")}
      ${v.length?"":'<button type="button" class="pacom-btn" data-clear-space-search>清除搜索</button>'}</div>`}function w(v,q,L,j){return`<div class="pacom-space-pop-col" data-space-column="${v}" ${t.column===v?"data-shown":""}>
      ${j?`<button type="button" class="pacom-space-back" data-space-back="${j}" aria-label="返回上一级">${re("chevron-left",14)} 返回</button>`:""}
      <span class="pacom-space-pop-label">${k(q)}</span>${L}</div>`}const B=n[0],y=[w("project","项目",m(B)+n.filter(v=>v.level==="project").map(v=>m(v,l!=="project")).join(""))],u=h.get(t.project);if(u&&l!=="project"){const v=n.filter(L=>L.level==="building"&&L.parent===u.key);y.push(w("building",u.names[0]+" / 楼宇",m(u,!1,"选择整个项目")+v.map(L=>m(L,l==="floor")).join(""),"project"));const q=h.get(t.building);l==="floor"&&q?.parent===u.key&&y.push(w("floor",q.names.at(-1)+" / 楼层",m(q,!1,"选择整栋")+n.filter(L=>L.parent===q.key).map(L=>m(L)).join(""),"building"))}return y.join("")}function oa(e,t,n){if(!t.projectCount)return"";const a=t.selected.names,l=a.join(" / "),h=a.map(($,I)=>I<a.length-1?`<span class="pacom-path-muted">${k($)}</span>`:k($)).join(" ｜ "),m=t.granularity==="project"?"搜索项目":t.granularity==="building"?"搜索项目或楼宇":"搜索项目、楼宇或楼层";return`${e.placement==="content"?"":'<span class="pacom-title-slash" aria-hidden="true">/</span>'}
    <div class="pacom-path-wrap" data-role="global-space-wrap">
      <button type="button" class="pacom-path-trigger" data-global-space-toggle="1" aria-expanded="${e.isOpen}" aria-haspopup="dialog" aria-label="查看范围，${k(l)}" title="${k(l)}">
        <span>${h}</span>${re("chevron-down",16)}</button>
      ${e.isOpen?`<div popover="manual" class="pacom-space-popover pacom-path-popover" role="dialog" aria-label="${t.granularity==="project"?"切换项目":"切换空间"}" data-role="global-space-pop">
        <div class="pacom-space-pop-head">${re("search",16)}<input name="globalSpaceSearch" autocomplete="off" data-global-space-search aria-label="${m}" placeholder="${m}" value="${k(n.query)}">
          <button type="button" class="pacom-space-close" data-close-space aria-label="关闭">${re("x",16)}</button></div>
        <div class="pacom-space-pop-cols">${Et(t,n)}</div></div>`:""}
    </div>`}function Mt(){let e,t,n=!1,a=!1,l,h="",m;const $=new Map;let I,w=!1,B;return{deferWhileComposing(y){return!w||!l?.isConnected?!1:(B=y,!0)},render(y){I?.abort(),w=!1,B=void 0;const u=typeof document>"u"?null:document.activeElement,v=n&&y.isOpen?l:void 0;if($.clear(),v?.querySelectorAll(".pacom-space-pop-col").forEach(q=>$.set(q.dataset.spaceColumn??"results",q.scrollTop)),h="",u&&v?.contains(u)){const q=["data-global-space-pick","data-space-browse","data-space-back","data-close-space","data-clear-space-search","data-global-space-search"].find(L=>u.hasAttribute(L));h=q?"["+q+'="'+CSS.escape(u.getAttribute(q)??"")+'"]':"[data-global-space-search]"}return l=void 0,m=n&&y.isOpen&&typeof HTMLInputElement<"u"&&u instanceof HTMLInputElement&&u.hasAttribute("data-global-space-search")?[u.selectionStart??0,u.selectionEnd??0]:void 0,e=aa(y),(!n||!y.isOpen)&&(t=na(e)),n=y.isOpen,oa(y,e,t)},bind(y,u){const v=y.querySelector("button.pacom-path-trigger");a&&v&&(v.focus({preventScroll:!0}),a=!1),v?.addEventListener("click",E=>{E.stopPropagation(),u.onToggle()});function q(E){const D=E.dataset.globalSpacePick;!D||!e?.byKey.has(D)||(a=n,n=!1,u.onPick(it(ta(D))))}function L(E){E.querySelectorAll("[data-global-space-pick]").forEach(D=>{D.addEventListener("click",V=>{V.stopPropagation(),q(D)})})}if(L(y),!n||!v)return;const j=y.querySelector('[data-role="global-space-pop"]'),A=j?.querySelector("[data-global-space-search]"),se=j?.querySelector(".pacom-space-pop-cols");if(!j||!A||!se)return;l=j,I=new AbortController;const{signal:X}=I;function he(){w=!1;const E=B;B=void 0,E&&queueMicrotask(()=>{y.isConnected&&E()})}function be(E=!1){X.aborted||(I?.abort(),n=!1,l=void 0,u.onDismiss(),he(),j.remove(),v.setAttribute("aria-expanded","false"),E&&v.focus({preventScroll:!0}))}function ce(){const E=v.getBoundingClientRect(),D=window.visualViewport,V=D?.width??innerWidth,pe=D?.height??innerHeight,ne=D?.offsetLeft??0,Z=D?.offsetTop??0;if(E.bottom<=Z||E.top>=Z+pe||E.right<=ne||E.left>=ne+V){be();return}const fe=Math.min(V-16,e.granularity==="floor"?640:e.granularity==="building"?480:Math.max(280,E.width)),ue=Z+pe-E.bottom-14,O=E.top-Z-14,G=ue<220&&O>ue,ae=Math.max(0,G?O:ue);j.toggleAttribute("data-narrow",fe<520),j.style.width=fe+"px",j.style.maxHeight=ae+"px",j.style.left=Math.max(ne+8,Math.min(E.left,ne+V-fe-8))+"px",j.style.top=(G?E.top-6-j.offsetHeight:E.bottom+6)+"px"}function Ee(E=!1){se.innerHTML=Et(e,t),L(se),ce(),E&&se.querySelector("[data-shown] .pacom-space-pop-item")?.focus()}j.showPopover?.(),ce();const ye=se.querySelector("[aria-current=true]"),U=ye?.closest(".pacom-space-pop-col");!$.size&&ye&&U&&ye.getClientRects().length&&(U.scrollTop+=Math.max(0,ye.getBoundingClientRect().bottom-U.getBoundingClientRect().bottom)),se.querySelectorAll(".pacom-space-pop-col").forEach(E=>{const D=$.get(E.dataset.spaceColumn??"results");D!==void 0&&(E.scrollTop=D)}),h&&(j.querySelector(h)??A).focus({preventScroll:!0}),m&&A.setSelectionRange(...m);function W(){!w&&t.query!==A.value&&(t.query=A.value,Ee())}A.addEventListener("compositionstart",()=>{w=!0}),A.addEventListener("compositionend",()=>{he(),W()}),A.addEventListener("input",W),j.addEventListener("click",E=>{E.stopPropagation();const D=E.target.closest("button");if(!D)return;if(D.hasAttribute("data-close-space"))return be(!0);if(D.hasAttribute("data-clear-space-search")){A.value=t.query="",Ee(),A.focus();return}const V=D.dataset.spaceBack;if(V==="project"||V==="building"){t.column=V,Ee(!0);return}const pe=e.byKey.get(D.dataset.spaceBrowse??"");if(pe?.level==="project")t.project=pe.key,t.building=e.choices.find(ne=>ne.parent===pe.key)?.key??"",t.column="building";else if(pe?.level==="building")t.building=pe.key,t.column="floor";else return;Ee(!0)}),j.addEventListener("keydown",E=>{if(E.isComposing||E.keyCode===229)return;if(E.key==="Escape"){E.preventDefault(),E.stopPropagation(),be(!0);return}if(!["ArrowDown","ArrowUp","Home","End"].includes(E.key)||E.target===A&&["Home","End"].includes(E.key))return;const V=[...(E.target.closest(".pacom-space-pop-col")??se).querySelectorAll(".pacom-space-pop-item")].filter(fe=>fe.getClientRects().length);if(!V.length)return;E.preventDefault();const pe=V.indexOf(document.activeElement),ne=V.length-1,Z=E.key==="Home"?0:E.key==="End"?ne:E.key==="ArrowDown"?Math.min(ne,pe+1):pe<0?ne:Math.max(0,pe-1);V[Z]?.focus()});const ee=E=>{E.target instanceof Node&&!j.contains(E.target)&&!v.contains(E.target)&&be()};document.addEventListener("focusin",ee,{signal:X}),document.addEventListener("pointerdown",ee,{capture:!0,signal:X}),window.addEventListener("resize",ce,{signal:X}),window.visualViewport?.addEventListener("resize",ce,{signal:X}),window.visualViewport?.addEventListener("scroll",ce,{signal:X}),document.addEventListener("scroll",E=>{j.contains(E.target)||ce()},{capture:!0,signal:X});const te=new IntersectionObserver(E=>{E.some(D=>!D.isIntersecting)&&be()});te.observe(v);const le=new MutationObserver(()=>{j.isConnected||I?.abort()});le.observe(y.ownerDocument.body,{childList:!0,subtree:!0}),X.addEventListener("abort",()=>{le.disconnect(),te.disconnect()},{once:!0})}}}typeof customElements<"u"&&!customElements.get("pacom-workspace-body")&&customElements.define("pacom-workspace-body",class extends HTMLElement{resize;frame=0;wide=[];main;connectedCallback(){const e=this.querySelector("main");if(!e||typeof ResizeObserver>"u")return;this.main=e;const t=[...e.querySelectorAll(".pacom-table-wrap > table.pacom-table")].filter(a=>a.tHead);if(!t.length)return;const n=()=>{this.wide=[];for(const a of t){const l=a.parentElement,h=a.getBoundingClientRect().width>l.clientWidth+.5;if(l.dataset.tableWidth=h?"wide":"fit",h){const m=a.closest(".pacom-subnav-main"),$=m&&getComputedStyle(m).overflowY==="auto"?m:e;this.wide.push({table:a,pane:$})}else a.tHead.style.removeProperty("--table-head-shift")}this.positionHeads()};this.resize=new ResizeObserver(n);for(const a of t)this.resize.observe(a),this.resize.observe(a.parentElement);this.resize.observe(e),n(),e.addEventListener("scroll",this.onScroll,{capture:!0,passive:!0})}positionHeads(){const e=this.main.getBoundingClientRect().top+this.main.clientTop;for(const{table:t,pane:n}of this.wide){const a=t.getBoundingClientRect(),l=t.tHead,h=Math.max(e,n.getBoundingClientRect().top+n.clientTop),m=Math.max(0,Math.min(h-a.top,a.height-l.offsetHeight));l.style.setProperty("--table-head-shift",m+"px")}}onScroll=e=>{this.frame||!this.wide.length||e.target!==this.main&&!this.wide.some(({pane:t})=>t===e.target)||(this.frame=requestAnimationFrame(()=>{this.frame=0,this.positionHeads()}))};disconnectedCallback(){this.resize?.disconnect(),this.main?.removeEventListener("scroll",this.onScroll,!0),cancelAnimationFrame(this.frame)}});const bt=".pacom-home-directory-body, .pacom-subnav-main, .pacom-subnav-layout .pacom-left-pane > .pacom-list, .pacom-table-wrap";function yt(e){if(e.dataset.scrollPane)return e.dataset.scrollPane;const t=e.querySelector(":scope > table > thead");return t?"table:"+t.textContent?.trim():e.className}function sa(e,t){if(!e||e.dataset.scrollKey!==t)return;const n=e.scrollTop,a=new Map;for(const l of e.querySelectorAll(bt))(l.scrollLeft||l.scrollTop)&&a.set(yt(l),{top:l.scrollTop,left:l.scrollLeft});return l=>{for(const h of l.querySelectorAll(bt)){const m=a.get(yt(h));m&&h.scrollTo(m)}l.scrollTop=n}}const ia={home:"首页",analysis:"数据分析",alarms:"告警工单",scenes:"场景",settings:"运行设置",deployment:"系统部署",account:"机构与账户"};function Ge(e,t,n){const a=ia[t],l=JSON.stringify(n.scrollContext??[]),h=sa(e.querySelector(`#${t}-content`),l),m=document.activeElement,$=m?.closest('[role="tablist"]'),I=$&&e.contains($)?{label:$.getAttribute("aria-label"),index:[...$.querySelectorAll(Ct)].indexOf(m)}:void 0,w=m?.closest(".pacom-unified-rail button[aria-current]")&&e.contains(m),B=t==="deployment"?"部署正文":a+"正文";e.innerHTML=`
    <div class="pacom-shell pacom-workspace${t==="deployment"?" dep-workspace-shell":""}">
      <div class="pacom-unified-sheet ${n.menu?"pacom-sheet-with-menu":"pacom-sheet-page"}">
        <header class="pacom-header">
          <div class="pacom-header-top">
            <h1 class="pacom-title">${a}</h1>
            <div class="pacom-header-meta">${n.status??""}</div>
          </div>
        </header>
        ${n.menu??""}
        <pacom-workspace-body class="pacom-workspace-bounds">
          <main id="${t}-content" class="pacom-workspace-content" tabindex="-1" aria-label="${B}">
            ${n.menu?n.body:`<div class="pacom-page-layout">${n.body}</div>`}
          </main>
        </pacom-workspace-body>
        ${n.dock??""}
      </div>
    </div>
    ${n.dialogs??""}`;const y=e.querySelector(`#${t}-content`);y&&(y.dataset.scrollKey=l,h?.(y)),la(e,I);const u=e.querySelector(".pacom-unified-rail"),v=u?.querySelector('[aria-current="true"]');u&&v&&(w&&v.focus({preventScroll:!0}),lt(u,v)),e.querySelector(".pacom-header-meta")?.dispatchEvent(new Event("pacom-workspace-header",{bubbles:!0}))}function lt(e,t){if(e.scrollWidth<=e.clientWidth)return;const n=e.getBoundingClientRect(),a=t.getBoundingClientRect();a.left<n.left?e.scrollLeft+=a.left-n.left:a.right>n.right&&(e.scrollLeft+=a.right-n.right)}const Ct='button[role="tab"]:not(:disabled)';function la(e,t){for(const n of e.querySelectorAll('[role="tablist"]')){const a=[...n.querySelectorAll(Ct)],l=I=>a.forEach(w=>{w.tabIndex=w===I?0:-1}),h=a.find(I=>I.getAttribute("aria-selected")==="true")??a[0],m=t&&t.index>=0&&t.label===n.getAttribute("aria-label"),$=m&&a[t.index]||h;l($),$&&(m&&$.focus({preventScroll:!0}),lt(n,$)),n.addEventListener("focusout",I=>{(!(I.relatedTarget instanceof Node)||!n.contains(I.relatedTarget))&&l(h)}),n.addEventListener("keydown",I=>{const w=a.indexOf(I.target);if(w<0||I.altKey||I.ctrlKey||I.metaKey)return;let B;switch(I.key){case"ArrowLeft":B=(w+a.length-1)%a.length;break;case"ArrowRight":B=(w+1)%a.length;break;case"Home":B=0;break;case"End":B=a.length-1;break;default:return}I.preventDefault(),l(a[B]);const y=a[B];y&&(y.focus({preventScroll:!0}),lt(n,y))})}}const ra=re("chevron-down",12),et=[{id:"energy",label:"能源",desc:"分项能耗、峰谷负荷与节能基线对比"},{id:"environment",label:"环境",desc:"ASHRAE 舒适带、室内温湿度与 CO₂ 空气质量"},{id:"occupancy",label:"占用",desc:"工位与会议室空间利用率分析"},{id:"health",label:"设备健康",desc:"在线率、通信延迟与数采断流分布"},{id:"carbon",label:"碳排放",desc:"等效碳排强度与节能减碳基线"}],ca={energy:{title:"分项能耗构成与节能估算",summary:"已实现月度节省约 ¥ 1,420（潜在可再挖潜 ¥ 680），主要来自非占用时段暖通降载。",items:[{name:"暖通空调系统",pct:54.2,detail:"1,206 kWh",color:"var(--pacom-accent-solid)"},{name:"智能照明回路",pct:28.6,detail:"637 kWh",color:"var(--pacom-brand)"},{name:"实验仪器与插座",pct:12.4,detail:"276 kWh",color:"var(--pacom-status-online)"},{name:"网关与公共设施",pct:4.8,detail:"107 kWh",color:"var(--pacom-text-muted)"}]},environment:{title:"ASHRAE 舒适带与室内空气质量",summary:"全天温湿度综合达标率 96.2%，室内空间 CO₂ 全程低于 650 ppm。",items:[{name:"温度舒适区间（22–25°C）",pct:96.2,detail:"均温 23.4°C",color:"var(--pacom-status-online)"},{name:"相对湿度达标（40–60%）",pct:94.5,detail:"均湿 51%",color:"var(--pacom-accent-solid)"},{name:"室内 CO₂ 优良（<600 ppm）",pct:98.1,detail:"峰值 540 ppm",color:"var(--pacom-brand)"}]},occupancy:{title:"空间类型利用率分布",summary:"工作日 09:30–17:30 为使用高峰，午间与晚间具备进一步节能空间。",items:[{name:"东侧实验区",pct:74,detail:"高频使用",color:"var(--pacom-accent-solid)"},{name:"702 会议室",pct:62,detail:"日均 4.8 小时",color:"var(--pacom-brand)"},{name:"西侧办公区",pct:52,detail:"弹性工位",color:"var(--pacom-status-online)"}]},health:{title:"子系统在线与通信健康度",summary:"边缘网关与照明/传感链路运行稳定，1 台 VAV 离线待复核。",items:[{name:"照明与调光回路",pct:100,detail:"全部在线",color:"var(--pacom-status-online)"},{name:"环境传感网络",pct:100,detail:"延迟 18 ms",color:"var(--pacom-accent-solid)"},{name:"暖通末端控制",pct:50,detail:"1 台离线",color:"var(--pacom-status-warning)"}]},carbon:{title:"碳排放来源拆解",summary:"按华南电网排放因子折算，本周期较基线减少碳排约 86 kgCO₂e。",items:[{name:"暖通制冷碳排",pct:54.2,detail:"634 kgCO₂e",color:"var(--pacom-accent-solid)"},{name:"照明用电碳排",pct:28.6,detail:"335 kgCO₂e",color:"var(--pacom-brand)"},{name:"设备与基础负荷",pct:17.2,detail:"201 kgCO₂e",color:"var(--pacom-text-muted)"}]}},da=[{name:"14:00–16:00 峰值时段（主空调主机 + FCU）",pct:88,detail:"峰值 42.6 kW",color:"var(--pacom-status-warning)"},{name:"10:00–12:00 上午高峰（实验区全负荷）",pct:76,detail:"36.8 kW",color:"var(--pacom-accent-solid)"},{name:"19:00–21:00 晚间值守（基础照明与通风）",pct:29,detail:"14.2 kW",color:"var(--pacom-status-online)"}],De=["#0088cc","#2e9461","#d97706","#6d4aff","#c2410c","#202a44"];function pa(e,t){const n=Number(String(e).replaceAll(",","")),a=t??"";return Number.isFinite(n)?a==="kWh"&&Math.abs(n)>=1e4?{value:(n/1e3).toFixed(1),unit:"MWh",title:`精确值：${n.toLocaleString("en-US")} kWh`}:{value:Number.isInteger(n)?n.toLocaleString("en-US"):n.toLocaleString("en-US",{maximumFractionDigits:1}),unit:a,title:`${n.toLocaleString("en-US")} ${a}`.trim()}:{value:e,unit:a,title:`${e} ${a}`.trim()}}function ua(e,t){const n=Math.max(...e.series.map(u=>Math.max(u.value,u.baseline??0)),1),a=46,l=34,h=36,m=Math.max(e.series.length*(a+l)+h*2,620),$=228,I=184,w=132,B=[0,.25,.5,.75,1].map(u=>{const v=Math.round(I-u*w);return`<line x1="${h-8}" y1="${v}" x2="${m-18}" y2="${v}" stroke="oklch(85.12% 0 107 / 0.55)" stroke-dasharray="${u===0?"0":"3 3"}" />`}).join(""),y=e.series.map((u,v)=>{const q=h+v*(a+l),L=Math.max(0,Math.round(u.value/n*w)),j=I-L,A=typeof u.baseline=="number"&&u.value>u.baseline*1.08,se=A?`<rect x="${q-8}" y="34" width="${a+16}" height="${I-34}" rx="8" fill="oklch(58.53% 0.2203 26.56 / 0.09)" />`:"",X=typeof u.baseline=="number"?`<line x1="${q-5}" y1="${Math.round(I-u.baseline/n*w)}" x2="${q+a+5}" y2="${Math.round(I-u.baseline/n*w)}" stroke="var(--pacom-brand)" stroke-width="1.5" stroke-dasharray="3 2" opacity="0.6" />`:"",he=t&&(A||v===1)?`<g><title>${A?"事件：告警触发 / 负荷超基线":"事件：执行节能排程下发"}</title><circle cx="${q+a/2}" cy="18" r="7" fill="${A?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"}" /><text x="${q+a/2}" y="21" text-anchor="middle" font-size="8.5" font-weight="500" fill="#fff">${A?"!":"S"}</text></g>`:"",be=u.value>=1e4?`${(u.value/1e3).toFixed(1)}k`:u.value.toLocaleString("en-US");return`
        ${se}
        ${X}
        ${he}
        <g>
          <title>${k(u.label)}：实测 ${u.value.toLocaleString("en-US")} ${k(e.unit)}${u.baseline!==void 0?` / 基线 ${u.baseline.toLocaleString("en-US")} ${k(e.unit)}`:""}</title>
          <rect x="${q}" y="${j}" width="${a}" height="${L}" rx="7" fill="${A?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"}" opacity="0.88" />
        </g>
        <text x="${q+a/2}" y="${j-8}" text-anchor="middle" font-size="11" font-weight="500" fill="var(--pacom-text-primary)">${be}</text>
        <text x="${q+a/2}" y="${I+22}" text-anchor="middle" font-size="11" fill="var(--pacom-text-secondary)">${k(u.label)}</text>
      `}).join("");return`
    <svg viewBox="0 0 ${m} ${$}" style="width:100%; height:232px; display:block;" role="img" aria-label="${k(e.category)} 趋势图">
      ${B}
      ${y}
    </svg>
  `}function ma(e,t){const n=e.connectivity==="offline";if(e.category==="hvac"){const a=Number(e.telemetry.setpoint?.value??24);return[{id:`${e.id}:temp`,deviceId:e.id,deviceName:e.name,pointKey:"temp",label:"室内温度",unit:"°C",points:n?[23.8,24,24.1,null,null,null,null,null]:[a+.8,a+.6,a+.3,a,a-.2,a+.1,a+.2,a],offline:n,colorIdx:t},{id:`${e.id}:setpoint`,deviceId:e.id,deviceName:e.name,pointKey:"setpoint",label:"设定温度",unit:"°C",points:n?[24,24,24,null,null,null,null,null]:[a,a,a,a,a,a,a,a],offline:n,colorIdx:t+1},{id:`${e.id}:valve`,deviceId:e.id,deviceName:e.name,pointKey:"valve",label:"冷阀开度",unit:"%",points:n?[42,46,51,null,null,null,null,null]:[20,24,38,62,74,68,52,30],offline:n,colorIdx:t+2}]}if(e.category==="lighting"){const a=Number(e.telemetry.dimming?.value??60);return[{id:`${e.id}:dimming`,deviceId:e.id,deviceName:e.name,pointKey:"dimming",label:"回路亮度",unit:"%",points:[0,0,Math.round(a*.8),a,a,Math.round(a*.6),a,Math.round(a*.9)],offline:n,colorIdx:t},{id:`${e.id}:power`,deviceId:e.id,deviceName:e.name,pointKey:"power",label:"实时功率",unit:"W",points:[12,12,220,285,290,175,280,245],offline:n,colorIdx:t+1}]}if(e.category==="sensor"){const a=Number(e.telemetry.temp?.value??23.4);return[{id:`${e.id}:temp`,deviceId:e.id,deviceName:e.name,pointKey:"temp",label:"室内温度",unit:"°C",points:[a-.5,a-.3,a,a+.3,a+.5,a+.2,a+.1,a],offline:n,colorIdx:t},{id:`${e.id}:co2`,deviceId:e.id,deviceName:e.name,pointKey:"co2",label:"CO₂ 浓度",unit:"ppm",points:[410,415,440,520,580,540,495,430],offline:n,colorIdx:t+1},{id:`${e.id}:humidity`,deviceId:e.id,deviceName:e.name,pointKey:"humidity",label:"相对湿度",unit:"%RH",points:[49,50,51,52,53,51,50,49],offline:n,colorIdx:t+2}]}return[{id:`${e.id}:latency`,deviceId:e.id,deviceName:e.name,pointKey:"latency",label:"心跳延迟",unit:"ms",points:[16,18,17,19,18,17,18,18],offline:n,colorIdx:t}]}function fa(e){const t=e.points.filter($=>typeof $=="number");if(!t.length)return{min:"-",avg:"-",max:"-",curr:"离线"};const n=Math.min(...t),a=Math.max(...t),l=t.reduce(($,I)=>$+I,0)/t.length,h=e.points[e.points.length-1],m=$=>Math.abs($)<100&&!Number.isInteger($)?$.toFixed(1):Math.round($).toString();return{min:m(n),avg:l.toFixed(Math.abs(l)<100?1:0),max:m(a),curr:typeof h=="number"?m(h):"离线"}}function ga(e,t,n){const a=["00:00","03:00","06:00","09:00","12:00","15:00","18:00","21:00"];if(!e.length)return'<div class="pacom-empty-state"><strong>尚未勾选设备测点</strong><span>请在左侧展开设备并勾选 1 个或多个测点以开始多点时序对比。</span></div>';const l=(m,$)=>{const j=[];for(const U of m)for(const W of U.points)typeof W=="number"&&j.push(W);const A=j.length?Math.min(...j)*.92:0,se=j.length?Math.max(...j)*1.08:100,X=Math.max(se-A,1),he=[0,.5,1].map(U=>{const W=Math.round(26+106*(1-U)),ee=(A+X*U).toFixed(X<15?1:0);return`
          <line x1="44" y1="${W}" x2="662" y2="${W}" stroke="oklch(85.12% 0 107 / 0.5)" stroke-dasharray="${U===0?"0":"3 3"}" />
          <text x="38" y="${W+3}" text-anchor="end" font-size="10" fill="var(--pacom-text-secondary)">${ee}</text>
        `}).join(""),be=a.map((U,W)=>`<text x="${44+W/(a.length-1)*618}" y="152" text-anchor="middle" font-size="10" fill="var(--pacom-text-secondary)">${U}</text>`).join(""),ce=m.map((U,W)=>{const ee=De[(U.colorIdx+W)%De.length],te=U.points,le=[];let E=44,D=26+106/2,V=!1;te.forEach((ne,Z)=>{const fe=44+Z/(te.length-1)*618;if(typeof ne=="number"){const ue=26+106*(1-(ne-A)/X);le.push(`${fe.toFixed(1)},${ue.toFixed(1)}`),E=fe,D=ue}else V=!0});const pe=n?te.map((ne,Z)=>{if(typeof ne!="number")return null;const fe=44+Z/(te.length-1)*618,O=26+106*(1-(ne*.96-A)/X);return`${fe.toFixed(1)},${O.toFixed(1)}`}).filter(Boolean).join(" "):"";return`
          ${pe?`<polyline fill="none" stroke="${ee}" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.42" points="${pe}" />`:""}
          ${le.length?`<polyline fill="none" stroke="${ee}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="${le.join(" ")}" />`:""}
          ${V?`<line x1="${E.toFixed(1)}" y1="${D.toFixed(1)}" x2="662" y2="${D.toFixed(1)}" stroke="var(--pacom-status-offline)" stroke-width="1.6" stroke-dasharray="4 4" /><text x="658" y="${D-6}" text-anchor="end" font-size="10" fill="var(--pacom-status-warning)">No Data（断流离线）</text>`:""}
        `}).join(""),Ee=`
      <g><title>09:00 自动执行早间预冷排程</title><circle cx="${44+3/7*618}" cy="12" r="6" fill="var(--pacom-accent-solid)" /><text x="${44+3/7*618}" y="14.8" text-anchor="middle" font-size="7.5" font-weight="500" fill="#fff">S</text></g>
      <g><title>15:00 VAV-02 通信离线告警</title><circle cx="${44+5/7*618}" cy="12" r="6" fill="var(--pacom-status-warning)" /><text x="${44+5/7*618}" y="15" text-anchor="middle" font-size="8" fill="#fff">!</text></g>
    `,ye=m.map((U,W)=>{const ee=De[(U.colorIdx+W)%De.length],te=fa(U);return`
          <tr>
            <td><span style="display:inline-flex; align-items:center; gap:6px;"><span style="width:7px; height:7px; border-radius:50%; background:${ee};"></span>${k(U.deviceName)} ｜ ${k(U.label)}</span></td>
            <td><strong>${k(te.curr)}</strong> <span class="pacom-row-sub">${k(U.unit)}</span></td>
            <td>${k(te.min)} <span class="pacom-row-sub">${k(U.unit)}</span></td>
            <td>${k(te.avg)} <span class="pacom-row-sub">${k(U.unit)}</span></td>
            <td>${k(te.max)} <span class="pacom-row-sub">${k(U.unit)}</span></td>
          </tr>`}).join("");return`
      <div class="pacom-card" style="padding:14px 16px; gap:10px;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
          <strong style="font-size:13px; font-weight:500;">${k($)}</strong>
          <div style="display:flex; gap:10px; flex-wrap:wrap; font-size:12px;">
            ${m.map((U,W)=>`<span style="display:inline-flex; align-items:center; gap:5px;"><span style="width:8px; height:8px; border-radius:50%; background:${De[(U.colorIdx+W)%De.length]};"></span>${k(U.deviceName)}｜${k(U.label)}</span>`).join("")}
          </div>
        </div>
        <svg viewBox="0 0 680 158" style="width:100%; height:158px; display:block;">
          ${he}
          ${be}
          ${Ee}
          ${ce}
        </svg>
        <div class="pacom-table-wrap" data-scroll-pane="${k($)}" style="border-top:var(--hw) solid var(--pacom-border-subtle); padding-top:6px;">
          <table class="pacom-table" style="font-size:12px;">
            <thead><tr><th>测点</th><th>当前值</th><th>最小值 (Min)</th><th>平均值 (Avg)</th><th>最大值 (Max)</th></tr></thead>
            <tbody>${ye}</tbody>
          </table>
        </div>
      </div>
    `};if(t==="shared")return l(e,"单图叠合对比（Shared）");const h=new Map;for(const m of e){const $=h.get(m.unit)??[];$.push(m),h.set(m.unit,$)}return Array.from(h.entries()).map(([m,$])=>l($,`按单位分组泳道（${m}）`)).join("")}function va(e){const t=[["时段",`数值 (${e.unit})`,`基线 (${e.unit})`].join(","),...e.series.map(h=>[h.label,String(h.value),h.baseline!==void 0?String(h.baseline):""].join(","))],n=new Blob([`\uFEFF${t.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),a=URL.createObjectURL(n),l=document.createElement("a");l.href=a,l.download=`pacom-${e.category}-${e.range}.csv`,l.click(),URL.revokeObjectURL(a)}function ha(e){const t=["00:00","03:00","06:00","09:00","12:00","15:00","18:00","21:00"],n=["时间",...e.map($=>`${$.deviceName}｜${$.label}(${$.unit})`)].join(","),a=t.map(($,I)=>[$,...e.map(w=>String(w.points[I]??"No Data"))].join(",")),l=new Blob([`\uFEFF${[n,...a].join(`
`)}`],{type:"text/csv;charset=utf-8;"}),h=URL.createObjectURL(l),m=document.createElement("a");m.href=h,m.download="pacom-timeseries-export.csv",m.click(),URL.revokeObjectURL(h)}async function Da(e,t,n){const a=new URLSearchParams(window.location.hash.split("?")[1]??""),l=a.get("tab"),h=a.get("cat"),m=a.get("device"),$=a.get("points"),I=a.get("mode"),w=a.get("interval");let B=l==="timeseries"?"timeseries":h&&et.some(H=>H.id===h)?h:"energy",y="7d",u="2026-11-16",v="2026-11-23";const q=await t.getSpatialTree(),L=rt(q,n.scope),j=!!n.scope.allowedZoneIds?.length||n.role==="operator"||n.role==="space_user",A=t.mode!=="demo";function se(H){if(L.projects.length===0)return{scope:{level:"all-projects"},scopeId:"",scopeLabel:"暂无授权空间",floorIds:[]};if(H.level==="all-projects")return{scope:H,scopeId:"",scopeLabel:"全部项目",floorIds:L.floors.map(S=>S.id)};const _=L.floors[0],T=_?L.buildings.find(S=>S.id===_.buildingId):L.buildings[0],K=T?L.projects.find(S=>S.id===T.projectId):L.projects[0],Y=()=>_&&T&&K?{scope:{level:"floor",projectId:K.id,buildingId:T.id,floorId:_.id},scopeId:_.id,scopeLabel:`${K.name} / ${T.name} / ${_.name}`,floorIds:[_.id]}:T&&K?{scope:{level:"building",projectId:K.id,buildingId:T.id},scopeId:j?"":T.id,scopeLabel:`${K.name} / ${T.name}`,floorIds:[]}:{scope:{level:"project",projectId:K.id},scopeId:j?"":K.id,scopeLabel:K.name,floorIds:[]};if(H.level==="floor"){const S=L.floors.find(oe=>oe.id===H.floorId);if(S){const oe=L.buildings.find(J=>J.id===S.buildingId),z=oe?L.projects.find(J=>J.id===oe.projectId):void 0;return{scope:{level:"floor",projectId:z?.id??H.projectId,buildingId:oe?.id??H.buildingId,floorId:S.id},scopeId:S.id,scopeLabel:[z?.name,oe?.name,S.name].filter(Boolean).join(" / "),floorIds:[S.id]}}return Y()}if(H.level==="building"){const S=L.buildings.find(oe=>oe.id===H.buildingId);if(S){const oe=L.projects.find(z=>z.id===S.projectId);return{scope:{level:"building",projectId:oe?.id??H.projectId,buildingId:S.id},scopeId:j?"":S.id,scopeLabel:[oe?.name,S.name].filter(Boolean).join(" / "),floorIds:L.floors.filter(z=>z.buildingId===S.id).map(z=>z.id)}}return Y()}if(H.level==="project"){const S=L.projects.find(oe=>oe.id===H.projectId);if(S){const oe=new Set(L.buildings.filter(z=>z.projectId===S.id).map(z=>z.id));return{scope:{level:"project",projectId:S.id},scopeId:j?"":S.id,scopeLabel:S.name,floorIds:L.floors.filter(z=>oe.has(z.buildingId)).map(z=>z.id)}}return Y()}return Y()}const X=se(ct());let he=X.scope;const be=Mt();let ce=!1,Ee=X.scopeId,ye=X.scopeLabel,U=X.floorIds,W="chart",ee=!A,te="breakdown",le=!1,E=[],D=null,V=null,pe=0,ne=0,Z=!1,fe="",ue=[];const O=new Map;let G=[];const ae=new Set,qe=new Set;let Ae=[];function xe(H){if(O.clear(),G=[],A){ae.clear(),qe.clear(),Ae=[];return}ue.forEach((T,K)=>{const Y=ma(T,K);O.set(T.id,Y),G.push(...Y)}),ae.clear(),qe.clear();const _=[];if(H&&$?$.split(",").forEach(T=>{G.some(K=>K.id===T)&&_.push(T)}):H&&m&&O.has(m)&&(O.get(m)??[]).slice(0,2).forEach(T=>_.push(T.id)),!_.length){const T=ue.find(S=>S.category==="hvac"),K=ue.find(S=>S.category==="sensor"),Y=ue.find(S=>S.category==="lighting");T&&(O.get(T.id)??[]).slice(0,2).forEach(S=>_.push(S.id)),K&&(O.get(K.id)??[]).slice(0,1).forEach(S=>_.push(S.id)),Y&&(O.get(Y.id)??[]).slice(0,1).forEach(S=>_.push(S.id)),_.length||G.slice(0,3).forEach(S=>_.push(S.id))}_.forEach(T=>ae.add(T)),ue.filter((T,K)=>K<2||(O.get(T.id)??[]).some(Y=>ae.has(Y.id))).forEach(T=>qe.add(T.id)),Ae=[{id:"fav-hvac",name:"空调温控与 CO₂ 联动对照",pointIds:G.filter(T=>T.pointKey==="temp"||T.pointKey==="setpoint"||T.pointKey==="co2").slice(0,4).map(T=>T.id),mode:"grouped",interval:"1h"},{id:"fav-light",name:"照明回路亮度与功率对比",pointIds:G.filter(T=>T.pointKey==="dimming"||T.pointKey==="power").slice(0,4).map(T=>T.id),mode:"grouped",interval:"15m"}]}async function Se(H){const _=++ne,T=[...U];H||(ue=[],xe(!1));const K=await Promise.all(T.map(Y=>t.getFloorDevices(Y).then(S=>Ke(S,Y,n.scope)).catch(()=>[])));_===ne&&(ue=K.flat(),xe(H),!H&&B==="timeseries"&&ie())}await Se(!0);let je=I==="shared"||I==="grouped"?I:"grouped",ze=w==="15m"||w==="1h"||w==="1d"?w:"1h",$e=!1,Me="";function He(){return y==="custom"&&!A?"30d":y==="custom"?"7d":y}async function Ce(){const H=++pe,_=Ee,T=ye,K=B==="timeseries"?"energy":B,Y=He();if(!_){D=null,V=null,E=[],fe="";const S=new Set(U),oe=j?L.floors.filter(J=>S.has(J.id)).map(J=>{const we=L.buildings.find(ke=>ke.id===J.buildingId),me=L.projects.find(ke=>ke.id===we.projectId);return{id:J.id,label:[me.name,we.name,J.name].join(" / "),key:Ze({level:"floor",projectId:me.id,buildingId:we.id,floorId:J.id})}}):L.projects.map(J=>({id:J.id,label:J.name,key:Ze({level:"project",projectId:J.id})}));if(Z=oe.length>0&&B!=="timeseries",ie(),!Z)return;const z=await Promise.all(oe.map(async J=>{try{const we=await t.getAnalysisReport(K,Y,J.id);if(we.scopeId!==J.id||we.category!==K||we.range!==Y)throw Error("返回的报表范围不符");const me=we.kpis[0];return{...J,value:me?[me.label,me.value,me.unit].filter(Boolean).join(" "):"暂无指标"}}catch(we){return{...J,value:Lt(we).status==="forbidden"?"无权查看报表":"报表读取失败"}}}));if(H!==pe)return;E=z,Z=!1,ie();return}Z=!0,fe="",ie();try{const S=await t.getAnalysisReport(K,Y,_);if(H!==pe)return;if(S?.scopeId!==_||S.category!==K||S.range!==Y)throw new Error("报表范围、分类或期间与当前选择不一致，请重新加载。");D=S,V={scopeId:_,scopeLabel:T,category:K,range:Y},Z=!1,ie()}catch(S){if(H!==pe)return;D=null,V=null,Z=!1,fe=S instanceof Error?S.message:String(S),ie()}}function ie(){if(ce&&be.deferWhileComposing(ie))return;if(!L.projects.length){Ge(e,"analysis",{scrollContext:[B,Ze(he)],body:`
          <div class="pacom-workspace-tools">
            ${be.render({placement:"content",tree:L,session:n,scope:he,isOpen:ce})}
          </div>

          <div class="pacom-content-page">
            <div class="pacom-card">
              <div class="pacom-empty-state">
                <strong>当前无可分析空间</strong>
                <span>您的账号暂未分配可查看的项目或楼层范围，请联系管理员授权。</span>
              </div>
            </div>
          </div>
      `});return}const H=B==="timeseries",_=B==="timeseries"?"energy":B,T=He(),K=!!(!Z&&!fe&&D&&V&&V.scopeId===Ee&&V.category===_&&V.range===T),Y=et.find(g=>g.id===_)??et[0],S=K?D:null,oe=he.level==="floor"?he.floorId:null,z=oe?L.floors.find(g=>g.id===oe):L.floors.find(g=>U.includes(g.id)&&!!g.plan?.imageUrl),J=S?S.zoneBreakdown.filter(g=>g.status==="warning"):[],we=ca[_],me=S?Math.max(...S.zoneBreakdown.map(g=>g.value),1):1,ke=G.filter(g=>ae.has(g.id)),Re=H?!A&&!Z&&ke.length>0:K;Ge(e,"analysis",{scrollContext:[B,Ze(he)],body:`
          <div class="pacom-workspace-tools">
            ${be.render({placement:"content",tree:L,session:n,scope:he,isOpen:ce})}
            <div class="pacom-workspace-actions">
              <select class="pacom-select" name="analysisRange" data-range-select aria-label="选择时间范围" style="height:32px; width:108px;">
                <option value="today" ${y==="today"?"selected":""}>今日</option>
                <option value="7d" ${y==="7d"?"selected":""}>近 7 天</option>
                <option value="30d" ${y==="30d"?"selected":""}>近 30 天</option>
                ${A?"":`<option value="custom" ${y==="custom"?"selected":""}>自定义范围</option>`}
              </select>
              <button class="pacom-btn" data-export-csv="1" ${Re?"":"disabled"}>导出 CSV</button>
              ${!H&&Ee?`<button class="pacom-btn ${le?"pacom-btn--primary":""}" data-toggle-canvas="1">${le?"关闭对照":"空间对照"}</button>`:""}
            </div>
          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="分析维度">
            ${et.map(g=>`<button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${B===g.id}" data-cat="${g.id}">${g.label}</button>`).join("")}
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${B==="timeseries"}" data-cat="timeseries">多点时序</button>
          </nav>
          ${y==="custom"?`
              <div class="pacom-header-toolbar" style="justify-content:flex-end;">
                <div style="display:inline-flex; align-items:center; gap:8px; font-size:12px;">
                  <span class="pacom-row-sub">自定义统计区间（最长支持 371 天）：</span>
                  <input class="pacom-input" name="customStart" type="date" style="width:136px; height:28px;" value="${k(u)}" data-custom-start />
                  <span class="pacom-row-sub">至</span>
                  <input class="pacom-input" name="customEnd" type="date" style="width:136px; height:28px;" value="${k(v)}" data-custom-end />
                </div>
              </div>`:""}


        ${!Ee&&!H?`<section class="pacom-settings-card pacom-project-directory" aria-label="${j?"分楼层分析":"分项目分析"}"><h3 class="pacom-section-title">${j?"授权楼层":"项目"} · ${Y?.label??_}</h3>
                ${Z?'<p role="status">正在读取各范围的报表…</p>':E.map(g=>`<button type="button" class="pacom-project-directory-row" data-global-space-pick="${k(g.key)}">
                <strong>${k(g.label)}</strong><span>${k(g.value)} ${re("chevron-right",16)}</span></button>`).join("")||"<p>暂无可分析的楼层</p>"}
              </section>`:H?A?`
              <div class="pacom-content-page">
                <div class="pacom-card">
                  <div class="pacom-empty-state">
                    <strong>暂未接入实时历史时序接口</strong>
                    <span>当前正式环境不生成合成历史曲线，待后端开放多点历史遥测接口后启用对比与导出。</span>
                  </div>
                </div>
              </div>`:`
            <div class="pacom-subnav-layout">
              <aside class="pacom-left-pane" style="--pacom-sidebar-width:296px;">
                <div class="pacom-pane-toolbar">
                  <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span style="font-weight:500;">设备 → 测点树</span>
                    <span class="pacom-row-sub">已选 ${ke.length} 个测点</span>
                  </div>
                  <div style="display:flex; flex-direction:column; gap:4px;">
                    <span class="pacom-row-sub">常用收藏视图</span>
                    ${Ae.map(g=>`<button type="button" class="pacom-btn" style="height:28px; justify-content:flex-start; font-size:12px;" data-load-fav="${k(g.id)}">${re("star",14)}<span style="overflow:hidden;text-overflow:ellipsis;">${k(g.name)}</span></button>`).join("")}
                    <button type="button" class="pacom-btn pacom-btn--ghost" style="height:26px; font-size:12px;" data-save-fav="1">+ 保存当前为收藏</button>
                  </div>
                </div>
                <div class="pacom-list">
                  ${ue.map(g=>{const P=O.get(g.id)??[],ge=qe.has(g.id),Te=P.filter(Fe=>ae.has(Fe.id)).length;return`
                        <div style="display:flex; flex-direction:column; gap:2px;">
                          <button type="button" class="pacom-row" data-ts-expand="${k(g.id)}" style="cursor:pointer; justify-content:space-between;" title="${k(g.name)}">
                            <div style="display:flex; align-items:center; gap:6px; min-width:0; flex:1;">
                              <span style="display:inline-flex; transition:transform 140ms ease; transform:rotate(${ge?"0deg":"-90deg"}); opacity:0.65;">${ra}</span>
                              <div style="min-width:0; flex:1; text-align:left;">
                                <div class="pacom-row-title" style="font-size:13px;">${k(g.name)}</div>
                                <div class="pacom-row-sub">${P.length} 个测点 ｜ ${g.connectivity==="online"?"在线":"离线"}</div>
                              </div>
                            </div>
                            ${Te>0?`<span class="pacom-badge pacom-badge--accent">${Te}</span>`:""}
                          </button>
                          ${ge?`<div style="display:flex; flex-direction:column; gap:2px; padding-left:20px; padding-bottom:4px;">
                                  ${P.map(Fe=>{const Be=ae.has(Fe.id),Ye=De[Fe.colorIdx%De.length];return`
                                        <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding:5px 8px; border-radius:var(--pacom-radius-sm); cursor:pointer; font-size:12px; background:${Be?"var(--pacom-surface-recessed)":"transparent"};">
                                          <span style="display:inline-flex; align-items:center; gap:6px;">
                                            <input type="checkbox" name="tsPoint-${k(Fe.id)}" data-ts-point="${k(Fe.id)}" ${Be?"checked":""} />
                                            <span style="width:7px; height:7px; border-radius:50%; background:${Ye};"></span>
                                            <span style="color:var(--pacom-text-primary);">${k(Fe.label)}</span>
                                          </span>
                                          <span class="pacom-row-sub">${k(Fe.unit)}</span>
                                        </label>`}).join("")}
                                </div>`:""}
                        </div>`}).join("")}
                </div>
              </aside>
              <div class="pacom-subnav-main">
                ${Me?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${k(Me)}</span></div>`:""}
                <div class="pacom-section-head">
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    <h2 class="pacom-section-title">多测点实时遥测对比（Time Series）</h2>
                    <span class="pacom-row-sub" style="display:inline-flex; align-items:center; gap:6px;">${re("clock",12)} 排程(S) ｜ ${re("triangle-alert",12)} 告警(!) ｜ 虚线为断流/上周同期</span>
                  </div>
                  <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                    <label style="display:inline-flex; align-items:center; gap:6px; font-size:12px; color:var(--pacom-text-secondary); cursor:pointer;">
                      <span>对比上周同期</span>
                      <button type="button" class="pacom-switch" role="switch" aria-checked="${$e}" data-ts-compare="1" aria-label="叠加对比上周同期曲线">
                        <span class="pacom-switch-thumb"></span>
                      </button>
                    </label>
                    <select class="pacom-select" name="tsInterval" data-ts-interval aria-label="采样粒度" style="height:28px; font-size:12px;">
                      <option value="15m" ${ze==="15m"?"selected":""}>15 分钟</option>
                      <option value="1h" ${ze==="1h"?"selected":""}>1 小时</option>
                      <option value="1d" ${ze==="1d"?"selected":""}>1 天</option>
                    </select>
                    <div class="pacom-tabs">
                      <button class="pacom-tab" aria-selected="${je==="grouped"}" data-ts-mode="grouped">按单位分组</button>
                      <button class="pacom-tab" aria-selected="${je==="shared"}" data-ts-mode="shared">单图叠合</button>
                    </div>
                    <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-ts-share="1">复制分享链接</button>
                  </div>
                </div>
                ${ga(ke,je,$e)}
              </div>
            </div>`:fe?`
              <div class="pacom-content-page">
                <div class="pacom-alert-banner">分析报表加载失败：${k(fe)}</div>
              </div>`:S?`
            <div class="pacom-content-page">
              <div class="pacom-kpi-strip" role="region" aria-label="核心统计指标">
                ${S.kpis.map(g=>{const P=pa(g.value,g.unit);return`
                      <div class="pacom-kpi-cell" title="${k(P.title)}">
                        <span class="pacom-kpi-label">${k(g.label)}</span>
                        <div class="pacom-kpi-value">
                          <span>${k(P.value)}</span>
                          ${P.unit?`<span class="pacom-kpi-unit">${k(P.unit)}</span>`:""}
                        </div>
                        <span class="pacom-kpi-delta">${k(g.delta??"")}</span>
                      </div>`}).join("")}
              </div>

              <section class="pacom-section">
                <div class="pacom-section-head">
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    <h2 class="pacom-section-title">${k(Y?.label??"趋势")}趋势（${k(S.unit)}）</h2>
                    ${A?"":'<span class="pacom-badge pacom-badge--online">数据完整度 99.4%</span>'}
                    <span class="pacom-row-sub">口径：${k(ye)} ｜ 更新于 ${k(S.updatedAt.slice(5,16).replace("T"," "))}</span>
                  </div>
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    ${A?"":`<label style="display:inline-flex; align-items:center; gap:6px; font-size:12px; color:var(--pacom-text-secondary); cursor:pointer;">
                      <span>叠加事件标记</span>
                      <button type="button" class="pacom-switch" role="switch" aria-checked="${ee}" data-toggle-events="1" aria-label="叠加告警与指令事件标记">
                        <span class="pacom-switch-thumb"></span>
                      </button>
                    </label>`}
                    <div class="pacom-tabs">
                      <button class="pacom-tab" aria-selected="${W==="chart"}" data-chart-mode="chart">趋势图</button>
                      <button class="pacom-tab" aria-selected="${W==="table"}" data-chart-mode="table">明细原表</button>
                    </div>
                  </div>
                </div>

                <div class="pacom-card" style="gap:10px;">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap;">
                    <span class="pacom-row-sub">
                      ${J.length>0?`关注：${J.map(g=>k(g.zoneName)).join("、")} 指标偏高，建议前往场景优化启停时段。`:A?"":`${k(Y?.desc??"空间运行洞察")} ｜ ${k(we.summary)}`}
                    </span>
                    <button class="pacom-btn pacom-btn--ghost" style="height:26px; padding:0 8px; font-size:12px;" data-go-strategy="1">去场景优化 →</button>
                  </div>
                  ${W==="chart"?S.series.length?ua(S,ee&&!A):"<p>当前期间暂无趋势记录</p>":`
                      <div class="pacom-table-wrap">
                        <table class="pacom-table">
                          <thead>
                            <tr>
                              <th>统计时段</th>
                              <th>实测值（${k(S.unit)}）</th>
                              <th>基线参考</th>
                              <th>状态</th>
                            </tr>
                          </thead>
                          <tbody>
                            ${S.series.map(g=>{const P=typeof g.baseline=="number"&&g.value>g.baseline*1.08;return`
                                  <tr>
                                    <td><strong>${k(g.label)}</strong></td>
                                    <td>${g.value.toLocaleString("en-US")}</td>
                                    <td>${g.baseline!==void 0?g.baseline.toLocaleString("en-US"):"-"}</td>
                                    <td><span class="pacom-badge ${g.baseline===void 0?"pacom-badge--neutral":P?"pacom-badge--warning":"pacom-badge--online"}">${g.baseline===void 0?"无基线":P?"超基线":"正常"}</span></td>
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
                    <span class="pacom-row-sub">${S.zoneBreakdown.length} 个功能区</span>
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
                          ${S.zoneBreakdown.map(g=>{const P=Math.max(0,Math.round(g.value/me*100));return`
                                <tr>
                                  <td style="font-weight:500;">${k(g.zoneName.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</td>
                                  <td style="width:140px;">
                                    <div style="height:6px; border-radius:999px; background:var(--pacom-surface-recessed); overflow:hidden;">
                                      <div style="width:${P}%; height:100%; border-radius:999px; background:${g.status==="warning"?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"};"></div>
                                    </div>
                                  </td>
                                  <td><strong>${g.value.toLocaleString("en-US")}</strong> <span class="pacom-row-sub">${k(g.unit)}</span></td>
                                  <td>
                                    <span class="pacom-badge ${g.status==="warning"?"pacom-badge--warning":"pacom-badge--online"}">
                                      ${g.status==="warning"?"偏高关注":"正常"}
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
                    <h2 class="pacom-section-title">${le?`${k(z?.name??"当前范围")} 空间对照预览`:A?"报表范围":_==="energy"&&te==="load"?"峰谷负荷分布（Load Profile）":we.title}</h2>
                    ${!A&&!le&&_==="energy"?`
                        <div class="pacom-tabs">
                          <button class="pacom-tab" aria-selected="${te==="breakdown"}" data-energy-right="breakdown">分项构成</button>
                          <button class="pacom-tab" aria-selected="${te==="load"}" data-energy-right="load">峰谷负荷</button>
                        </div>`:`<span class="pacom-row-sub">${le?"与首页状态独立":A?"":"当前周期结构占比"}</span>`}
                  </div>
                  <div class="pacom-card" style="flex:1; justify-content:center; gap:14px;">
                    ${le?z?.plan?.imageUrl?`<img class="pacom-plan-img" src="${k(z.plan.imageUrl)}" alt="${k(z.name)} 平面图预览" style="max-height:240px; margin:0 auto;" />`:'<div class="pacom-empty-state"><strong>当前范围暂无平面图</strong><span>该楼层尚未上传平面图或当前选择为汇总范围。</span></div>':A?`<strong>${k(ye)}</strong><span class="pacom-row-sub">已返回 ${S.series.length} 个统计时段、${S.zoneBreakdown.length} 个功能区。分项节能与舒适带数据尚未接入。</span>`:`
                        ${_==="environment"?`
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
                        ${(_==="energy"&&te==="load"?da:we.items).map(g=>`
                            <div style="display:flex; flex-direction:column; gap:6px;">
                              <div style="display:flex; justify-content:space-between; align-items:center; font-size:13px;">
                                <span style="font-weight:500; color:var(--pacom-text-primary);">${g.name}</span>
                                <span class="pacom-row-sub">${g.detail} ｜ <strong style="color:var(--pacom-text-primary);">${g.pct}%</strong></span>
                              </div>
                              <div style="height:7px; border-radius:999px; background:var(--pacom-surface-recessed); overflow:hidden;">
                                <div style="width:${Math.min(100,g.pct)}%; height:100%; border-radius:999px; background:${g.color};"></div>
                              </div>
                            </div>`).join("")}`}
                  </div>
                </section>
              </div>
            </div>`:`
                <div class="pacom-content-page">
                  <div class="pacom-card">
                    <div class="pacom-empty-state">
                      <strong>正在加载 ${k(ye)} 的分析报表…</strong>
                      <span>数据加载完成前已暂停图表与导出操作，避免跨范围错配。</span>
                    </div>
                  </div>
                </div>`}
    `}),be.bind(e,{onToggle:()=>{ce=!ce,ie(),ce&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{ce=!1},onPick:g=>{const P=se(g);he=P.scope,Ee=P.scopeId,ye=P.scopeLabel,U=P.floorIds,ce=!1,V=null,Se(!1),Ce()}}),e.querySelectorAll("[data-cat]").forEach(g=>{g.addEventListener("click",()=>{B=g.dataset.cat??"energy",Me="",B==="timeseries"?ie():Ce()})}),e.querySelector("[data-range-select]")?.addEventListener("change",g=>{y=g.currentTarget.value??"7d",Ce()}),e.querySelector("[data-custom-start]")?.addEventListener("change",g=>{u=g.currentTarget.value}),e.querySelector("[data-custom-end]")?.addEventListener("change",g=>{v=g.currentTarget.value}),e.querySelectorAll("[data-chart-mode]").forEach(g=>{g.addEventListener("click",()=>{W=g.dataset.chartMode??"chart",ie()})}),e.querySelector("[data-toggle-events]")?.addEventListener("click",()=>{ee=!ee,ie()}),e.querySelectorAll("[data-energy-right]").forEach(g=>{g.addEventListener("click",()=>{te=g.dataset.energyRight??"breakdown",ie()})}),e.querySelector("[data-export-csv]")?.addEventListener("click",()=>{H?!A&&!Z&&ke.length>0&&ha(ke):K&&S&&va(S)}),e.querySelector("[data-toggle-canvas]")?.addEventListener("click",()=>{le=!le,ie()}),e.querySelector("[data-go-strategy]")?.addEventListener("click",()=>{window.location.hash="#scenes"}),e.querySelectorAll("[data-ts-expand]").forEach(g=>{g.addEventListener("click",()=>{const P=g.dataset.tsExpand;P&&(qe.has(P)?qe.delete(P):qe.add(P),ie())})}),e.querySelectorAll("[data-ts-point]").forEach(g=>{g.addEventListener("change",()=>{const P=g.dataset.tsPoint;P&&(g.checked?ae.add(P):ae.delete(P),Me="",ie())})}),e.querySelectorAll("[data-ts-mode]").forEach(g=>{g.addEventListener("click",()=>{je=g.dataset.tsMode??"grouped",ie()})}),e.querySelector("[data-ts-interval]")?.addEventListener("change",g=>{ze=g.currentTarget.value??"1h",ie()}),e.querySelector("[data-ts-compare]")?.addEventListener("click",()=>{$e=!$e,ie()}),e.querySelector("[data-ts-share]")?.addEventListener("click",()=>{const P=`#analysis?tab=timeseries&points=${encodeURIComponent(Array.from(ae).join(","))}&mode=${je}&interval=${ze}`,ge=`${window.location.origin}${window.location.pathname}${P}`;navigator.clipboard?.writeText&&navigator.clipboard.writeText(ge).catch(()=>{}),window.history.replaceState(null,"",P),Me=`已复制分享链接（含 ${ae.size} 个测点、${je==="grouped"?"按单位分组":"单图叠合"}、${ze} 粒度）。`,ie()}),e.querySelectorAll("[data-load-fav]").forEach(g=>{g.addEventListener("click",()=>{const P=Ae.find(ge=>ge.id===g.dataset.loadFav);P&&(ae.clear(),P.pointIds.forEach(ge=>{ae.add(ge);const Te=ge.split(":")[0];Te&&qe.add(Te)}),je=P.mode,ze=P.interval,Me=`已加载收藏视图「${P.name}」。`,ie())})}),e.querySelector("[data-save-fav]")?.addEventListener("click",()=>{if(ae.size===0)return;const g=`自定义对比 #${Ae.length+1}（${ae.size} 测点）`;Ae.push({id:`fav-${Date.now()}`,name:g,pointIds:Array.from(ae),mode:je,interval:ze}),Me=`已保存当前时序配置为「${g}」。`,ie()})}await Ce()}const Ha={北京市:["北京市"],天津市:["天津市"],河北省:["石家庄市","唐山市","秦皇岛市","邯郸市","邢台市","保定市","张家口市","承德市","沧州市","廊坊市","衡水市"],山西省:["太原市","大同市","阳泉市","长治市","晋城市","朔州市","晋中市","运城市","忻州市","临汾市","吕梁市"],内蒙古自治区:["呼和浩特市","包头市","乌海市","赤峰市","通辽市","鄂尔多斯市","呼伦贝尔市","巴彦淖尔市","乌兰察布市","兴安盟","锡林郭勒盟","阿拉善盟"],辽宁省:["沈阳市","大连市","鞍山市","抚顺市","本溪市","丹东市","锦州市","营口市","阜新市","辽阳市","盘锦市","铁岭市","朝阳市","葫芦岛市"],吉林省:["长春市","吉林市","四平市","辽源市","通化市","白山市","松原市","白城市","延边朝鲜族自治州"],黑龙江省:["哈尔滨市","齐齐哈尔市","鸡西市","鹤岗市","双鸭山市","大庆市","伊春市","佳木斯市","七台河市","牡丹江市","黑河市","绥化市","大兴安岭地区"],上海市:["上海市"],江苏省:["南京市","无锡市","徐州市","常州市","苏州市","南通市","连云港市","淮安市","盐城市","扬州市","镇江市","泰州市","宿迁市"],浙江省:["杭州市","宁波市","温州市","嘉兴市","湖州市","绍兴市","金华市","衢州市","舟山市","台州市","丽水市"],安徽省:["合肥市","芜湖市","蚌埠市","淮南市","马鞍山市","淮北市","铜陵市","安庆市","黄山市","滁州市","阜阳市","宿州市","六安市","亳州市","池州市","宣城市"],福建省:["福州市","厦门市","莆田市","三明市","泉州市","漳州市","南平市","龙岩市","宁德市"],江西省:["南昌市","景德镇市","萍乡市","九江市","新余市","鹰潭市","赣州市","吉安市","宜春市","抚州市","上饶市"],山东省:["济南市","青岛市","淄博市","枣庄市","东营市","烟台市","潍坊市","济宁市","泰安市","威海市","日照市","临沂市","德州市","聊城市","滨州市","菏泽市"],河南省:["郑州市","开封市","洛阳市","平顶山市","安阳市","鹤壁市","新乡市","焦作市","濮阳市","许昌市","漯河市","三门峡市","南阳市","商丘市","信阳市","周口市","驻马店市","济源市"],湖北省:["武汉市","黄石市","十堰市","宜昌市","襄阳市","鄂州市","荆门市","孝感市","荆州市","黄冈市","咸宁市","随州市","恩施土家族苗族自治州","仙桃市","潜江市","天门市","神农架林区"],湖南省:["长沙市","株洲市","湘潭市","衡阳市","邵阳市","岳阳市","常德市","张家界市","益阳市","郴州市","永州市","怀化市","娄底市","湘西土家族苗族自治州"],广东省:["广州市","韶关市","深圳市","珠海市","汕头市","佛山市","江门市","湛江市","茂名市","肇庆市","惠州市","梅州市","汕尾市","河源市","阳江市","清远市","东莞市","中山市","潮州市","揭阳市","云浮市"],广西壮族自治区:["南宁市","柳州市","桂林市","梧州市","北海市","防城港市","钦州市","贵港市","玉林市","百色市","贺州市","河池市","来宾市","崇左市"],海南省:["海口市","三亚市","三沙市","儋州市","五指山市","琼海市","文昌市","万宁市","东方市","定安县","屯昌县","澄迈县","临高县","白沙黎族自治县","昌江黎族自治县","乐东黎族自治县","陵水黎族自治县","保亭黎族苗族自治县","琼中黎族苗族自治县"],重庆市:["重庆市"],四川省:["成都市","自贡市","攀枝花市","泸州市","德阳市","绵阳市","广元市","遂宁市","内江市","乐山市","南充市","眉山市","宜宾市","广安市","达州市","雅安市","巴中市","资阳市","阿坝藏族羌族自治州","甘孜藏族自治州","凉山彝族自治州"],贵州省:["贵阳市","六盘水市","遵义市","安顺市","毕节市","铜仁市","黔西南布依族苗族自治州","黔东南苗族侗族自治州","黔南布依族苗族自治州"],云南省:["昆明市","曲靖市","玉溪市","保山市","昭通市","丽江市","普洱市","临沧市","楚雄彝族自治州","红河哈尼族彝族自治州","文山壮族苗族自治州","西双版纳傣族自治州","大理白族自治州","德宏傣族景颇族自治州","怒江傈僳族自治州","迪庆藏族自治州"],西藏自治区:["拉萨市","日喀则市","昌都市","林芝市","山南市","那曲市","阿里地区"],陕西省:["西安市","铜川市","宝鸡市","咸阳市","渭南市","延安市","汉中市","榆林市","安康市","商洛市"],甘肃省:["兰州市","嘉峪关市","金昌市","白银市","天水市","武威市","张掖市","平凉市","酒泉市","庆阳市","定西市","陇南市","临夏回族自治州","甘南藏族自治州"],青海省:["西宁市","海东市","海北藏族自治州","黄南藏族自治州","海南藏族自治州","果洛藏族自治州","玉树藏族自治州","海西蒙古族自治州"],宁夏回族自治区:["银川市","石嘴山市","吴忠市","固原市","中卫市"],新疆维吾尔自治区:["乌鲁木齐市","克拉玛依市","吐鲁番市","哈密市","昌吉回族自治州","博尔塔拉蒙古自治州","巴音郭楞蒙古自治州","阿克苏地区","克孜勒苏柯尔克孜自治州","喀什地区","和田地区","伊犁哈萨克自治州","塔城地区","阿勒泰地区","石河子市","阿拉尔市","图木舒克市","五家渠市","北屯市","铁门关市","双河市","可克达拉市","昆玉市","胡杨河市","新星市","白杨市"],台湾省:["台北市","新北市","桃园市","台中市","台南市","高雄市","基隆市","新竹市","嘉义市","新竹县","苗栗县","彰化县","南投县","云林县","嘉义县","屏东县","宜兰县","花莲县","台东县","澎湖县"],香港特别行政区:["香港特别行政区"],澳门特别行政区:["澳门特别行政区"]},Na=["办公","商业","酒店","医疗","教育","科研","文化体育","住宅","工业","数据中心","混合用途","其他"],At={"Asia/Shanghai":"北京时间（UTC+08:00）","Asia/Hong_Kong":"香港时间（UTC+08:00）","Asia/Macau":"澳门时间（UTC+08:00）","Asia/Taipei":"台北时间（UTC+08:00）",UTC:"协调世界时（UTC）"},Va=[...new Set([...Object.keys(At),...Intl.supportedValuesOf?.("timeZone")??[]])],Ua=e=>At[e]??e;function Wa(e){return{香港特别行政区:"Asia/Hong_Kong",澳门特别行政区:"Asia/Macau",台湾省:"Asia/Taipei"}[e]??"Asia/Shanghai"}const _a=`<svg class="logo" role="img" aria-label="PACOM" xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 220 50">
  <defs><style>.st0{fill:#202a44;}</style></defs>
  <path class="st0" d="M45,17C45,7.61,37.39,0,28,0H0l5,10h23c3.87,0,7,3.13,7,7s-3.13,7-7,7H0v26h10v-16h18c9.39,0,17-7.61,17-17Z"/>
  <polygon class="st0" points="32.25 50 43.66 50 59.75 20.75 75.84 50 87.25 50 59.75 0 32.25 50"/>
  <polygon class="st0" points="208.59 0 192.5 29.25 176.41 0 165 0 192.5 50 210 18.18 210 50 220 50 220 0 208.59 0"/>
  <path class="st0" d="M146.75,0c-13.81,0-25,11.19-25,25s11.19,25,25,25,25-11.19,25-25S160.56,0,146.75,0ZM146.75,40c-8.28,0-15-6.72-15-15s6.72-15,15-15,15,6.72,15,15-6.72,15-15,15Z"/>
  <path class="st0" d="M105.25,40c-8.28,0-15-6.72-15-15s6.72-15,15-15c6.06,0,11.44,2.36,14.81,6.01,1.16-3.28,2.94-6.26,5.19-8.82-5.15-4.45-12.21-7.19-20-7.19-13.81,0-25,11.19-25,25s11.19,25,25,25c7.79,0,14.85-2.74,20-7.19-2.25-2.56-4.03-5.54-5.19-8.82-3.37,3.65-8.75,6.01-14.81,6.01Z"/>
</svg>`,Za='<svg viewBox="0 0 24 24" aria-hidden="true"><g transform="translate(0 -1.5)"><path d="M2 8a10.6 10.6 0 0 0 20 0"/><path d="m4 15 1.7-2"/><path d="m20 15-1.7-2"/><path d="m9 18 .7-3.2"/><path d="m15 18-.7-3.2"/></g></svg>',Ka='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',ba='<svg class="ic ws-info-icon" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true"><path d="M13 7.5a1 1 0 1 0-2 0 1 1 0 0 0 2 0Z"/><path fill-rule="evenodd" d="M21.75 12a9.75 9.75 0 1 1-19.5 0 9.75 9.75 0 0 1 19.5 0Zm-1.5 0a8.25 8.25 0 1 0-16.5 0 8.25 8.25 0 0 0 16.5 0Zm-9 4.5V11a.75.75 0 0 1 1.5 0v5.5a.75.75 0 0 1-1.5 0Z"/></svg>',Ga='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',Ya='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',zt='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',ya='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',$a='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',Xa='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/></svg>',Ja='<svg class="au-sel-caret" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',Qa='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',xa=re("x",16),wa=re("check",14),$t="".trim(),ka="北京市:北京市;天津市:天津市;河北省:石家庄市,唐山市,秦皇岛市,邯郸市,邢台市,保定市,张家口市,承德市,沧州市,廊坊市,衡水市;山西省:太原市,大同市,阳泉市,长治市,晋城市,朔州市,晋中市,运城市,忻州市,临汾市,吕梁市;内蒙古自治区:呼和浩特市,包头市,乌海市,赤峰市,通辽市,鄂尔多斯市,呼伦贝尔市,巴彦淖尔市,乌兰察布市,兴安盟,锡林郭勒盟,阿拉善盟;辽宁省:沈阳市,大连市,鞍山市,抚顺市,本溪市,丹东市,锦州市,营口市,阜新市,辽阳市,盘锦市,铁岭市,朝阳市,葫芦岛市;吉林省:长春市,吉林市,四平市,辽源市,通化市,白山市,松原市,白城市,延边朝鲜族自治州;黑龙江省:哈尔滨市,齐齐哈尔市,鸡西市,鹤岗市,双鸭山市,大庆市,伊春市,佳木斯市,七台河市,牡丹江市,黑河市,绥化市,大兴安岭地区;上海市:上海市;江苏省:南京市,无锡市,徐州市,常州市,苏州市,南通市,连云港市,淮安市,盐城市,扬州市,镇江市,泰州市,宿迁市;浙江省:杭州市,宁波市,温州市,嘉兴市,湖州市,绍兴市,金华市,衢州市,舟山市,台州市,丽水市;安徽省:合肥市,芜湖市,蚌埠市,淮南市,马鞍山市,淮北市,铜陵市,安庆市,黄山市,滁州市,阜阳市,宿州市,六安市,亳州市,池州市,宣城市;福建省:福州市,厦门市,莆田市,三明市,泉州市,漳州市,南平市,龙岩市,宁德市;江西省:南昌市,景德镇市,萍乡市,九江市,新余市,鹰潭市,赣州市,吉安市,宜春市,抚州市,上饶市;山东省:济南市,青岛市,淄博市,枣庄市,东营市,烟台市,潍坊市,济宁市,泰安市,威海市,日照市,临沂市,德州市,聊城市,滨州市,菏泽市;河南省:郑州市,开封市,洛阳市,平顶山市,安阳市,鹤壁市,新乡市,焦作市,濮阳市,许昌市,漯河市,三门峡市,南阳市,商丘市,信阳市,周口市,驻马店市,济源市;湖北省:武汉市,黄石市,十堰市,宜昌市,襄阳市,鄂州市,荆门市,孝感市,荆州市,黄冈市,咸宁市,随州市,恩施土家族苗族自治州,仙桃市,潜江市,天门市,神农架林区;湖南省:长沙市,株洲市,湘潭市,衡阳市,邵阳市,岳阳市,常德市,张家界市,益阳市,郴州市,永州市,怀化市,娄底市,湘西土家族苗族自治州;广东省:广州市,韶关市,深圳市,珠海市,汕头市,佛山市,江门市,湛江市,茂名市,肇庆市,惠州市,梅州市,汕尾市,河源市,阳江市,清远市,东莞市,中山市,潮州市,揭阳市,云浮市;广西壮族自治区:南宁市,柳州市,桂林市,梧州市,北海市,防城港市,钦州市,贵港市,玉林市,百色市,贺州市,河池市,来宾市,崇左市;海南省:海口市,三亚市,三沙市,儋州市,五指山市,琼海市,文昌市,万宁市,东方市,定安县,屯昌县,澄迈县,临高县,白沙黎族自治县,昌江黎族自治县,乐东黎族自治县,陵水黎族自治县,保亭黎族苗族自治县,琼中黎族苗族自治县;重庆市:重庆市;四川省:成都市,自贡市,攀枝花市,泸州市,德阳市,绵阳市,广元市,遂宁市,内江市,乐山市,南充市,眉山市,宜宾市,广安市,达州市,雅安市,巴中市,资阳市,阿坝藏族羌族自治州,甘孜藏族自治州,凉山彝族自治州;贵州省:贵阳市,六盘水市,遵义市,安顺市,毕节市,铜仁市,黔西南布依族苗族自治州,黔东南苗族侗族自治州,黔南布依族苗族自治州;云南省:昆明市,曲靖市,玉溪市,保山市,昭通市,丽江市,普洱市,临沧市,楚雄彝族自治州,红河哈尼族彝族自治州,文山壮族苗族自治州,西双版纳傣族自治州,大理白族自治州,德宏傣族景颇族自治州,怒江傈僳族自治州,迪庆藏族自治州;西藏自治区:拉萨市,日喀则市,昌都市,林芝市,山南市,那曲市,阿里地区;陕西省:西安市,铜川市,宝鸡市,咸阳市,渭南市,延安市,汉中市,榆林市,安康市,商洛市;甘肃省:兰州市,嘉峪关市,金昌市,白银市,天水市,武威市,张掖市,平凉市,酒泉市,庆阳市,定西市,陇南市,临夏回族自治州,甘南藏族自治州;青海省:西宁市,海东市,海北藏族自治州,黄南藏族自治州,海南藏族自治州,果洛藏族自治州,玉树藏族自治州,海西蒙古族自治州;宁夏回族自治区:银川市,石嘴山市,吴忠市,固原市,中卫市;新疆维吾尔自治区:乌鲁木齐市,克拉玛依市,吐鲁番市,哈密市,昌吉回族自治州,博尔塔拉蒙古自治州,巴音郭楞蒙古自治州,阿克苏地区,克孜勒苏柯尔克孜自治州,喀什地区,和田地区,伊犁哈萨克自治州,塔城地区,阿勒泰地区,石河子市,阿拉尔市,图木舒克市,五家渠市,北屯市,铁门关市,双河市,可克达拉市,昆玉市,胡杨河市,新星市,白杨市;台湾省:台北市,新北市,桃园市,台中市,台南市,高雄市,基隆市,新竹市,嘉义市,新竹县,苗栗县,彰化县,南投县,云林县,嘉义县,屏东县,宜兰县,花莲县,台东县,澎湖县;香港特别行政区:香港特别行政区;澳门特别行政区:澳门特别行政区",Ia=ka.split(";").map(e=>{const[t="",n=""]=e.split(":");return[t,n.split(",")]});function en(e){return Ia.find(([t])=>t===e)?.[1]??[]}const Sa=[["+852",8],["+853",8],["+65",8],["+886",9],["+44",10]];function ja(e){return Array.from(String(e??"")).length}function We(e){return String(e||"").replace(/[\uFF01-\uFF5E]/g,t=>String.fromCharCode(t.charCodeAt(0)-65248)).replace(/\u3000/g," ").trim()}function qt(e){const t=We(e);if(t.length>254||/\s/.test(t))return!1;const n=t.split("@");if(n.length!==2)return!1;const[a,l]=n;if(!a||!l||a.length>64||!l.includes("."))return!1;const h=/^[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+(?:\.[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+)*$/u.test(a),m=l.split(".").every($=>/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test($));return h&&m}function dt(e){const t=We(e);if(!t)return"";if(t.includes("@"))return qt(t)?"email":"bad";const n=t.replace(/[\s\-()]/g,"");if(/^1[3-9]\d{9}$/.test(n))return"cn";if(!/^\+[1-9]\d{7,14}$/.test(n)||n.startsWith("+1")&&!/^\+1\d{10}$/.test(n)||n.startsWith("+86")&&!/^\+861[3-9]\d{9}$/.test(n))return"bad";const a=Sa.find(([l])=>n.startsWith(l));return a&&n.length-a[0].length!==a[1]?"bad":"phone"}function tn(e){const t=We(e);if(!t)return"请输入有效的手机号码";const n=dt(t);if(n==="cn"||n==="phone")return"";const a=t.replace(/[\s\-()]/g,"");return/^\d{8,10}$/.test(a)?"非中国大陆号码请包含国家或地区区号，如 +852 9123 4567。":"请输入有效的手机号码"}function an(e){const t=We(e);if(!t)return"请输入电子邮箱或手机号码";const n=dt(t);if(n==="email"||n==="cn"||n==="phone")return"";if(t.includes("@"))return"请输入有效的电子邮箱";const a=t.replace(/[\s\-()]/g,"");return/^\d{8,10}$/.test(a)?"非中国大陆号码请包含国家或地区区号，如 +852 9123 4567。":"请输入有效的电子邮箱或手机号码"}function nn(e){const t=We(e);if(!t)return"";if(t.includes("@"))return qt(t)?t.replace(/^([^@])[^@]*(@.+)$/,"$1•••$2"):"••••";const n=t.replace(/[\s\-()]/g,""),a=/^(?:(\+86|0086))?(1\d{10})$/.exec(n);return a?`${a[1]?"+86 ":""}${a[2].slice(0,3)} •••• ${a[2].slice(-4)}`:dt(t)==="phone"?`${n.slice(0,4)} •••• ${n.slice(-4)}`:"••••"}function on(e){return e.replace(/\D/g,"").slice(0,9).replace(/(\d{3})(?=\d)/g,"$1 ")}function sn(e){const t=We(e),n=t.replace(/[\s-]/g,"");return/^1[3-9]\d{9}$/.test(n)?`${n.slice(0,3)} ${n.slice(3,7)} ${n.slice(7)}`:t}const ln=["至少 8 个字符","至少一个字母（a-z 或 A-Z）","至少一个数字（0-9）","至少一个符号，如 ! @ # $ %"],La="!@#$%^&*()_-+={}[]|\\:;\"'<>,.?/~`";function rn(e){if(!e)return"请设置密码";const t=ja(e);if(t<8)return"密码至少需要 8 个字符";if(t>64)return"密码不能超过 64 个字符";const n=e.normalize("NFKC"),a=/[A-Za-z]/.test(n),l=/[0-9]/.test(n),h=Array.from(e).some(m=>La.includes(m));return!a||!l||!h?"密码需要包含字母、数字和英文符号":""}function cn(){return`
    <footer class="au-foot" aria-label="版权、法律与联系信息">
      <span class="au-copyright">© 2026 广州天环智能技术有限公司</span>
      <div class="au-foot-links">
        ${$t?`<a href="${k($t)}" target="_blank" rel="noopener noreferrer">隐私和法律</a>`:""}
        <button type="button" data-act="open-contact">联系我们</button>
      </div>
    </footer>
  `}function dn(e){return`
    <div class="au-account-scrim" data-role="modal-scrim">
      <section class="au-account-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
        <div class="dh">
          <h2 id="au-dlg-title">联系我们</h2>
          <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${xa}</button>
        </div>
        <div class="db">
          <p class="au-dlead">如需账户协助、机构开通或现场部署技术支持，请通过官方支持邮箱联系 PACOM 团队。</p>
          <div class="au-contact-card">
            <div class="au-contact-main">
              <span class="au-contact-icon" aria-hidden="true">${ya}</span>
              <div class="au-contact-meta">
                <span class="au-contact-label">支持邮箱</span>
                <span class="au-contact-value">support@pacom.cn</span>
              </div>
            </div>
            <button type="button" class="au-copy-btn " data-act="copy-support" aria-label="复制支持邮箱">
              ${`${zt}<span>复制</span>`}
            </button>
          </div>
          <p class="au-contact-note">工作日 09:00–18:00 响应</p>
        </div>
        <div class="df">
          <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">关闭</button>
          <a class="au-dlg-btn au-dlg-btn--primary" href="mailto:support@pacom.cn">${$a}<span>发送邮件</span></a>
        </div>
      </section>
    </div>
  `}function pn(e,t,n){const a=n.length>1?n.map(l=>`<span class="au-info-l au-info-li">${k(l)}</span>`).join(""):k(n[0]??"");return`
    <span class="au-field-info-wrap">
      <button type="button" class="au-field-info-trigger" data-info-trigger="${k(e)}" aria-label="${k(t)}" aria-expanded="false" aria-haspopup="dialog" aria-controls="${k(e)}">
        ${ba}
      </button>
      <span id="${k(e)}" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="${k(t)}" hidden>
        <span class="ws-info-text">${a}</span>
      </span>
    </span>
  `}function un(){let e=null,t=null,n=null,a=null;function l(){if(!e||!t||t.hidden)return;if(!document.contains(e)){m(!1);return}const y=e.getBoundingClientRect(),u=t.getBoundingClientRect(),v=12,q=4;let L="top",j=y.top-u.height-q;j<v&&(L="bottom",j=y.bottom+q);let A=y.left+y.width/2-u.width/2;A=Math.max(v,Math.min(A,window.innerWidth-u.width-v)),t.dataset.side=L,t.style.top=`${Math.round(j)}px`,t.style.left=`${Math.round(A)}px`}function h(){t&&(n&&document.contains(n)?a&&a.parentNode===n?n.insertBefore(t,a):n.appendChild(t):t.parentNode===document.body&&t.remove(),n=null,a=null)}function m(y=!1){const u=e;e&&e.setAttribute("aria-expanded","false"),t&&(t.hidden=!0,h()),e=null,t=null,y&&u&&document.contains(u)&&u.focus({preventScroll:!0})}function $(y){const u=y.dataset.infoTrigger;if(!u)return;const v=document.getElementById(u);if(v){if(e===y&&!v.hidden){m(!1);return}m(!1),e=y,t=v,n=v.parentNode,a=v.nextSibling,v.parentNode!==document.body&&document.body.appendChild(v),y.setAttribute("aria-expanded","true"),v.hidden=!1,l()}}function I(y){if(!t||t.hidden)return;const u=y.target;u&&(t.contains(u)||e?.contains(u))||m(!1)}function w(y){y.key==="Escape"&&t&&!t.hidden&&(y.preventDefault(),y.stopPropagation(),m(!0))}function B(){l()}return document.addEventListener("pointerdown",I,!0),document.addEventListener("keydown",w,!0),window.addEventListener("resize",B),window.addEventListener("scroll",B,!0),{bind(y){y.querySelectorAll("[data-info-trigger]").forEach(u=>{u.dataset.infoBound!=="1"&&(u.dataset.infoBound="1",u.addEventListener("click",v=>{v.preventDefault(),$(u)}))})},close:m,isOpen:()=>!!(t&&!t.hidden),destroy(){m(!1),document.removeEventListener("pointerdown",I,!0),document.removeEventListener("keydown",w,!0),window.removeEventListener("resize",B),window.removeEventListener("scroll",B,!0)}}}function mn(e){e.querySelectorAll("[data-space-resize]").forEach(t=>{t.dataset.resizeBound!=="1"&&(t.dataset.resizeBound="1",t.addEventListener("pointerdown",n=>{if(t.disabled)return;const a=t.dataset.spaceResize,l=a?document.getElementById(a):null;if(!(l instanceof HTMLTextAreaElement)||l.disabled)return;n.preventDefault();const h=n.clientY,m=l.getBoundingClientRect().height,$=parseFloat(getComputedStyle(l).minHeight)||72;try{t.setPointerCapture(n.pointerId)}catch{}const I=B=>{l.style.height=`${Math.max($,Math.round(m+B.clientY-h))}px`},w=()=>{t.removeEventListener("pointermove",I),t.removeEventListener("pointerup",w),t.removeEventListener("pointercancel",w)};t.addEventListener("pointermove",I),t.addEventListener("pointerup",w),t.addEventListener("pointercancel",w)}),t.addEventListener("keydown",n=>{if(t.disabled||n.key!=="ArrowUp"&&n.key!=="ArrowDown")return;const a=t.dataset.spaceResize,l=a?document.getElementById(a):null;if(!(l instanceof HTMLTextAreaElement)||l.disabled)return;n.preventDefault();const h=parseFloat(getComputedStyle(l).minHeight)||72,m=Math.max(h,Math.round(l.getBoundingClientRect().height+(n.key==="ArrowDown"?16:-16)));l.style.height=`${m}px`}))})}function fn(e){const t=e.querySelector(".au-split"),n=e.querySelector(".au-left");if(!t||!n)return()=>{};const a=()=>{const m=n.scrollHeight-n.clientHeight-n.scrollTop;t.classList.toggle("has-scroll-more",m>6)};n.addEventListener("scroll",a,{passive:!0}),window.addEventListener("resize",a);const l=typeof ResizeObserver<"u"?new ResizeObserver(a):null;if(l){l.observe(n);const m=n.querySelector(".au-center");m&&l.observe(m)}a();const h=window.requestAnimationFrame(a);return()=>{window.cancelAnimationFrame(h),n.removeEventListener("scroll",a),window.removeEventListener("resize",a),l?.disconnect()}}function gn(e,t="support@pacom.cn"){const n=e.querySelector('[data-act="copy-support"]');if(!n)return()=>{};let a=null;const l=()=>{navigator.clipboard?.writeText&&navigator.clipboard.writeText(t).catch(()=>{}),n.classList.add("is-copied"),n.innerHTML=`${wa}<span>已复制</span>`,a!==null&&window.clearTimeout(a),a=window.setTimeout(()=>{a=null,document.contains(n)&&(n.classList.remove("is-copied"),n.innerHTML=`${zt}<span>复制</span>`)},1800)};return n.addEventListener("click",l),()=>{n.removeEventListener("click",l),a!==null&&(window.clearTimeout(a),a=null)}}function vn(e){if(!e)return()=>{};const t='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',n=a=>{if(a.key!=="Tab")return;const l=Array.from(e.querySelectorAll(t)).filter(I=>!I.closest("[hidden]")&&I.offsetParent!==null);if(l.length===0){a.preventDefault(),e.focus();return}const h=l[0],m=l[l.length-1],$=document.activeElement;a.shiftKey?(!$||$===h||!e.contains($))&&(a.preventDefault(),m.focus()):(!$||$===m||!e.contains($))&&(a.preventDefault(),h.focus())};return e.addEventListener("keydown",n),()=>{e.removeEventListener("keydown",n)}}function Ea(e,t,n="layers",a="deployment"){const l=a==="home"?"data-go-create-first-project":"data-open-new-proj";return`<section class="dep-first-project" aria-label="项目空状态">
    <span class="dep-first-icon" aria-hidden="true">${re(n,20)}</span>
    <h3>${e?"尚无项目":"暂无可访问的项目"}</h3>
    <p>${e?"创建项目后，即可添加楼宇并配置楼层。":"请联系机构管理员开通项目访问权限。"}</p>
    ${e&&t?`<button type="button" class="pacom-btn" ${l}="1">${re("plus",16)} 创建项目</button>`:a==="home"&&!e?'<button type="button" class="pacom-btn" data-go-account>查看账号与权限</button>':""}
  </section>`}function xt(e){return e.map(t=>`${t.x*1e3},${t.y*1e3}`).join(" ")}function Ma(e,t,n={}){const a=e.managementBoundary,l=[],h=[];a?.mode==="partial"&&l.push(`<polygon class="plan-management-line${Kt(e)?" needs-review":""}" points="${xt(a.vertices)}"><title>${k(a.areaName)}</title></polygon>`);for(const m of t){if(m.floorId!==e.id||!m.outline||m.id===n.omitId)continue;const $=n.selectedId===m.id,I=Gt(m,e),w=n.action==="filter-zone"&&$?"all":m.id,B=n.action?` data-${n.action}="${k(w)}"`:"",y=n.detail?.(m),u=k(m.name+(I?" · 待复核":"")+(y?` · ${y}`:""));if(l.push(`<polygon class="plan-zone-shape${$?" is-selected":""}${I?" needs-review":""}" data-zone-shape="${k(m.id)}" points="${xt(m.outline.vertices)}"${B}><title>${u}</title></polygon>`),n.labels===!1)continue;const v=Yt(m.outline.vertices);if(!v)continue;const q=`left:${v.x*100}%;top:${v.y*100}%`;h.push(B?`<button type="button" class="plan-zone-label" style="${q}"${B} aria-pressed="${$}">${u}</button>`:`<span class="plan-zone-label" style="${q}">${u}</span>`)}return`<svg class="plan-area-layer" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">${l.join("")}</svg>${h.join("")}`}const wt="pacom.web.home.list-width",kt=400,Ue=320,Ca=12;function Aa(){let e=kt;try{const n=Oe.persistent.getItem(wt),a=Number(n);Number.isFinite(a)&&a>=Ue&&(e=a)}catch{}let t;return{disconnect(){t?.disconnect()},bind(n){t?.disconnect();const a=n.querySelector(".pacom-home-split"),l=a?.querySelector('[role="separator"]');if(!a||!l)return;let h,m=kt,$=e;const I=y=>{$=Math.max(Ue,Math.min(m,Math.round(y))),a.style.setProperty("--home-list-width",$+"px"),l.setAttribute("aria-valuenow",String($)),l.setAttribute("aria-valuetext",$+" 像素")},w=()=>{const y=a.clientWidth;m=Math.max(Ue,Math.floor(Math.min(y*.7,y-Ue-Ca))),l.setAttribute("aria-valuemin",String(Ue)),l.setAttribute("aria-valuemax",String(m)),I(h?$:e)};function B(){e=$;try{Oe.persistent.setItem(wt,String(e))}catch{}}w(),t=new ResizeObserver(w),t.observe(a),l.addEventListener("pointerdown",y=>{y.button!==0||!y.isPrimary||(h={id:y.pointerId,initial:$,offset:y.clientX-a.getBoundingClientRect().left-$},l.setPointerCapture(y.pointerId),l.classList.add("is-dragging"))}),l.addEventListener("pointermove",y=>{y.pointerId===h?.id&&I(y.clientX-a.getBoundingClientRect().left-h.offset)}),l.addEventListener("pointerup",y=>{y.pointerId===h?.id&&(I(y.clientX-a.getBoundingClientRect().left-h.offset),$!==h.initial&&B(),h=void 0,l.classList.remove("is-dragging"))}),l.addEventListener("lostpointercapture",()=>{h=void 0,l.classList.remove("is-dragging"),I(e)}),l.addEventListener("keydown",y=>{if(y.altKey||y.ctrlKey||y.metaKey)return;const u=y.shiftKey?32:16,v={ArrowLeft:$-u,ArrowRight:$+u,Home:Ue,End:m};if(!Object.hasOwn(v,y.key))return;y.preventDefault();const q=$;I(v[y.key]),$!==q&&B()})}}}function za(e){const t=e.match(/\b((?:FCU|VAV|AHU|PAU|GW|AP|SW|DM)-\d+)\b/i);if(t?.[1])return t[1].toUpperCase();const n=e.replace(/^[A-Z]?\d+F\s*|[A-Z]?RF\s*|[A-Z]?B\d+\s*/i,"").trim()||e.trim();return n.length>8?`${n.slice(0,7)}…`:n}function tt(e,t){const n=e.telemetry[t];return!n||n.stale||e.connectivity!=="online"||n.value===null||typeof n.value=="number"&&!Number.isFinite(n.value)?null:n.value}function Pe(e,t){if(t==="device.restore_auto")return e.category==="lighting"||e.category==="hvac";const[n,a]=t.split(".");return e.category===n&&!!(a&&e.telemetry[a]?.writable)}function It(e){const t=za(e.name);if(e.connectivity==="offline")return`${t} 离线`;const n=e.category==="lighting"?"dimming":e.category==="hvac"?"setpoint":"temp",a=tt(e,n);return a!==null?`${t} ${a}${e.telemetry[n]?.unit??(n==="dimming"?"%":"°C")}`:t}const St={gateway:"网关",lighting:"照明",hvac:"暖通空调",sensor:"环境传感",meter:"计量表"},qa={queued:{text:"已排队",badge:"pacom-badge--neutral"},dispatched:{text:"已下发网关",badge:"pacom-badge--accent"},verified_success:{text:"回读已确认",badge:"pacom-badge--online"},timeout:{text:"回读超时",badge:"pacom-badge--critical"},rejected:{text:"设备拒绝",badge:"pacom-badge--warning"},failed:{text:"执行失败",badge:"pacom-badge--critical"}},Fa=re("chevron-down",12);function f(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function jt(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面"))return 999;const n=t.match(/(-?\d+)/);if(!n)return 0;const a=Number(n[1]);return t.startsWith("B")?-Math.abs(a):a}async function hn(e,t,n){const a=rt(await t.getSpatialTree(),n.scope),l=n.scope.canControlDevices,h=n.scope.canManageAlarms,m=n.scope.allowedZoneIds?.length?n.scope.allowedZoneIds:null,$=i=>n.scope.allowedFloorIds.includes(i),I=a.floors.filter(i=>$(i.id)),w=m||a.projects.length<=1&&a.buildings.length<=1&&I.length<=1?"floors-only":a.projects.length>1?"multi-project":a.buildings.length>1?"single-project-multi-building":"single-building",B=w!=="floors-only",y=w==="floors-only"&&I.length<=1;let u=ct(),v="devices";const q=Aa(),L=Mt();let j=!1,A="",se="all",X="all";const he=new URLSearchParams(window.location.hash.split("?")[1]??""),be=I.find(i=>i.id===he.get("floor")),ce=a.buildings.find(i=>i.id===(be?.buildingId??he.get("building"))),Ee=a.projects.find(i=>i.id===he.get("project"));Ee&&(u={level:"project",projectId:Ee.id}),ce&&(u={level:"building",projectId:ce.projectId,buildingId:ce.id}),be&&ce&&(u={level:"floor",projectId:ce.projectId,buildingId:ce.id,floorId:be.id});const ye=he.get("device"),U=he.get("zone");let W=ye,ee=!!ye,te,le=ye||be&&!U?"canvas":"list",E="control",D="",V=!1,pe="today",ne="devices";const Z=t.mode==="demo",fe=new Set,ue=new Set;let O=[],G=[],ae=[],qe=[],Ae=null,xe=null,Se=null,je=null,ze=[],$e=0,Me="",He=!1,Ce="",ie="",H=!1,_=0;const T=new Map,K=new Map;let Y=[],S=[];function oe(i){const p=we(i,O,Y,S);G=p.alarms,ae=p.orders}const z={devices:new Set,alarms:new Set,orders:new Set};function J(i,p){const d=z[i].size;if(!d)return String(p);const o=pt(u).length;return d>=o?"暂无数据":`${p}（已读 ${o-d}/${o} 层）`}function we(i,p,d,o){return Xt(i,n.scope,p,d,o)}let me=1,ke=0,Re=0,g=null,P=!1;function ge(i,p){const d=Lt(i);return d.status==="forbidden"?`当前账号无权查看${p}（403）`:`${p}加载失败：${d.detail}`}function Te(i,p){if(p<=1)return{left:50,top:48};if(p===2)return i===0?{left:56,top:44}:{left:34,top:60};const d=Math.min(3,Math.ceil(Math.sqrt(p))),o=Math.ceil(p/d),s=i%d,c=Math.floor(i/d),r=d===1?50:20+60/(d-1)*s,b=o===1?48:24+52/(o-1)*c;return{left:Math.round(r),top:Math.round(b)}}function Fe(){return a.zones.filter(i=>!(u.level==="floor"&&i.floorId!==u.floorId||m&&!m.includes(i.id)))}function Be(i){return[...a.floors.filter(d=>d.buildingId!==i?!1:w==="floors-only"?n.scope.allowedFloorIds.includes(d.id):!0)].sort((d,o)=>jt(o.name)-jt(d.name))}function Ye(i){const p=Be(i),d=p.filter(c=>c.kind==="above").sort((c,r)=>c.level-r.level),o=d.find(c=>!!c.plan),s=d.find(c=>c.level===1)??d[0];return o??s??p.find(c=>!!c.plan)??p[0]??null}function pt(i){if(i.level==="floor")return I.filter(p=>p.id===i.floorId);if(i.level==="building")return Be(i.buildingId).filter(p=>$(p.id));if(i.level==="project"){const p=new Set(a.buildings.filter(d=>d.projectId===i.projectId).map(d=>d.id));return I.filter(d=>p.has(d.buildingId))}return I}function ut(i){if(i.level==="all-projects")return"全部项目";const p=a.projects.find(s=>s.id===i.projectId);if(i.level==="project")return p?.name??"当前项目";const d=a.buildings.find(s=>s.id===i.buildingId);if(i.level==="building")return[p?.name,d?.name].filter(Boolean).join(" ")||"当前楼宇";const o=a.floors.find(s=>s.id===i.floorId);return[p?.name,d?.name,o?.name].filter(Boolean).join(" ")||"当前楼层"}function Ft(i){const p=new Set(Be(i).map(d=>d.id));return G.some(d=>p.has(d.floorId)&&d.status==="active")}function Bt(i){return G.some(p=>p.floorId===i&&p.status==="active")}function Rt(i){const p=a.projects[0];if(!p)return{level:"all-projects"};let d=i;if(d.level==="floor"){const o=d.floorId,s=a.floors.find(r=>r.id===o&&$(r.id)),c=s?a.buildings.find(r=>r.id===s.buildingId):null;s&&c?d={level:"floor",projectId:c.projectId,buildingId:c.id,floorId:s.id}:d={level:"all-projects"}}else if(d.level==="building"){const o=d.buildingId,s=a.buildings.find(c=>c.id===o);s?d={level:"building",projectId:s.projectId,buildingId:s.id}:d={level:"all-projects"}}else if(d.level==="project"){const o=d.projectId;a.projects.find(c=>c.id===o)||(d={level:"all-projects"})}if(i.level!=="all-projects"&&d.level==="all-projects"&&a.projects.length===1){const o=w==="floors-only"?I[0]:void 0;return o?{level:"floor",projectId:p.id,buildingId:o.buildingId,floorId:o.id}:{level:"project",projectId:p.id}}return d}async function Xe(i,p=!1){const d=++$e;if(a.projects.length===0){u={level:"all-projects"},it(u),O=[],G=[],ae=[],qe=[],xe=null,Se=null,je=null,ze=[],de();return}const o=Rt(i);if(A="",se="all",te=void 0,Me="",H=!1,Ae=null,T.clear(),Y=[],S=[],Ce="",ie="",Object.values(z).forEach(s=>s.clear()),O=[],G=[],ae=[],W=p?ye:null,ee=!1,He=!0,u=o,it(o),xe=null,Se=null,je=null,ze=[],qe=[],D="",X=p&&U?U:"all",V=!1,j=!1,ue.clear(),me=1,ke=0,Re=0,g&&(g(),g=null),de(),u.level==="floor"){const s=u.floorId,[c,r,b,C]=await Promise.allSettled([t.getFloorDevices(s),t.listAlarms(s),t.listWorkOrders(s),t.listFloorDocs?t.listFloorDocs(s):Promise.resolve([])]);if(P||d!==$e||u.level!=="floor"||u.floorId!==s)return;c.status==="fulfilled"?(O=Ke(c.value,s,n.scope),Me=s):(O=[],W=null,ee=!1,z.devices.add(s),xe=ge(c.reason,"该楼层设备")),r.status==="fulfilled"?Y=r.value:(G=[],z.alarms.add(s),Se=ge(r.reason,"该楼层告警")),b.status==="fulfilled"?S=b.value:(ae=[],z.orders.add(s),je=ge(b.reason,"该楼层工单")),oe(s),m&&c.status==="rejected"&&(z.alarms.add(s),z.orders.add(s)),qe=C.status==="fulfilled"?C.value:[],ie=C.status==="rejected"?ge(C.reason,"楼层文档"):"",xe||(O.some(M=>M.id===W)?p&&ye&&(ee=!0,le="canvas"):(W=O[1]?.id??O[0]?.id??null,ee=!1));const x=()=>!P&&d===$e,R={device:0,alarm:0,receipt:0};g=t.subscribeFloorEvents(s,async M=>{if(!x())return;const N=M.type==="control.receipt.updated"?"receipt":M.type==="alarm.changed"?"alarm":M.type==="telemetry.updated"||M.type==="device.connectivity"?"device":null;if(!N)return;const ve=M.type==="control.receipt.updated"?T.get(M.batchId):void 0;if(N==="receipt"&&!ve)return;const F=ve?++ve.revision:++R[N],Q=()=>x()&&(ve?ve.revision:R[N])===F;try{if(M.type==="control.receipt.updated"){const Ie=await t.getControlBatch(M.batchId);Q()&&ve&&Ie.batchId===M.batchId&&mt(Ie,ve)}else if(N==="device"){const Ie=await t.getFloorDevices(s);if(!Q())return;O=Ke(Ie,s,n.scope),Me=s,z.devices.delete(s),xe=null,m&&(Se||z.alarms.delete(s),je||z.orders.delete(s)),oe(s)}else{const Ie=await t.listAlarms(s);if(!Q())return;Y=Ie,oe(s),z.alarms.delete(s),Se=null}}catch(Ie){if(!Q())return;N==="device"?(O=[],Me="",ee=!1,m&&(G=[],ae=[],z.alarms.add(s),z.orders.add(s)),z.devices.add(s),xe=ge(Ie,"该楼层设备")):N==="alarm"?(Y=[],oe(s),z.alarms.add(s),Se=ge(Ie,"该楼层告警")):Ce=ge(Ie,"控制回执")}Q()&&_e()})}else{ee=!1;const s=pt(u);if(s.length===0)O=[],G=[],ae=[];else{const c=[],r=[],b=[],C=[];for(let x=0;x<s.length;x+=4){const R=await Promise.all(s.slice(x,x+4).map(async M=>{const[N,ve,F]=await Promise.allSettled([t.getFloorDevices(M.id),t.listAlarms(M.id),t.listWorkOrders(M.id)]);return{fl:M,dRes:N,aRes:ve,wRes:F}}));if(d!==$e)return;for(const{fl:M,dRes:N,aRes:ve,wRes:F}of R){const Ie=[a.buildings.find(Zt=>Zt.id===M.buildingId)?.name??"",M.name].filter(Boolean).join(" ")||M.id,Le=we(M.id,N.status==="fulfilled"?N.value:[],ve.status==="fulfilled"?ve.value:[],F.status==="fulfilled"?F.value:[]);m&&N.status==="rejected"&&(z.alarms.add(M.id),z.orders.add(M.id)),N.status==="fulfilled"?c.push(...Ke(N.value,M.id,n.scope)):(z.devices.add(M.id),C.push(`${Ie} 设备：${ge(N.reason,"设备")}`)),ve.status==="fulfilled"?r.push(...Le.alarms):(z.alarms.add(M.id),C.push(`${Ie} 告警：${ge(ve.reason,"告警")}`)),F.status==="fulfilled"?b.push(...Le.orders):(z.orders.add(M.id),C.push(`${Ie} 工单：${ge(F.reason,"工单")}`))}}if(d!==$e)return;O=c,G=r,ae=b,ze=C}}He=!1,de()}function Je(i){return i?a.zones.find(p=>p.id===i)?.name??i:"未分配逻辑区"}function Ot(){const i=A.trim().toLowerCase();return O.filter(p=>X!=="all"&&p.logicalZoneId!==X||se!=="all"&&p.category!==se?!1:i?p.name.toLowerCase().includes(i)||p.id.toLowerCase().includes(i)||Je(p.logicalZoneId).toLowerCase().includes(i):!0)}function mt(i,p){if(u.level!=="floor"||i.floorId!==u.floorId)throw new Error("回执范围不一致，请重新核对。");if(new Set(i.receipts.map(o=>o.deviceId)).size!==i.receipts.length||i.receipts.some(o=>!p.ids.has(o.deviceId)||o.command!==p.command||o.targetValue!==p.value))throw new Error("控制回执与下发对象不一致。");(!Ae||(T.get(Ae.batchId)?.sequence??0)<=p.sequence)&&(Ae=i);for(const o of i.receipts)o.status!=="verified_success"||!O.some(s=>s.id===o.deviceId)||(K.get(o.deviceId)??0)>p.sequence||(K.set(o.deviceId,p.sequence),o.command==="device.restore_auto"?fe.delete(o.deviceId):fe.add(o.deviceId))}async function Ne(i,p,d){if(P||H||u.level!=="floor"||Me!==u.floorId||!l||!i.length)return;const o=[...new Set(i)];if(o.map(b=>O.find(C=>C.floorId===Me&&C.id===b)).some(b=>!b||!Pe(b,p))){Ce="所选设备未全部开放此控制项。",_e();return}const c=$e,r={sequence:++_,ids:new Set(o),command:p,value:d,revision:0};H=!0,Ce="正在提交设备控制…",_e();try{const b=await t.dispatchControlBatch({floorId:Me,idempotencyKey:crypto.randomUUID(),targets:o.map(C=>({deviceId:C,command:p,targetValue:d}))});if(P||c!==$e)return;if(!b.batchId)throw new Error("缺少控制批次号。");mt(b,r),T.set(b.batchId,r),Ce=b.receipts.length?"":"已提交，等待逐设备回执。"}catch(b){if(P||c!==$e)return;Ce=b instanceof Error?`控制未确认：${b.message}`:"控制未确认，请核对设备状态。"}finally{!P&&c===$e&&(H=!1,_e())}}function _e(){const i=document.activeElement,p=i?.dataset?.role,d=i&&"selectionStart"in i?i.selectionStart:null,o=i&&"selectionEnd"in i?i.selectionEnd:null,s=e.querySelector(".pacom-list")?.scrollTop??0;de();const c=e.querySelector(".pacom-list");if(c&&(c.scrollTop=s),p==="search"||p==="space-search"){const r=e.querySelector(`[data-role="${p}"]`);r&&(r.focus(),d!==null&&o!==null&&r.setSelectionRange(d,o))}}function Qe(){const i=e.querySelector('[data-role="canvas-viewport"]');i&&(i.style.transform=`translate(${ke}px, ${Re}px) scale(${me})`);const p=e.querySelector('[data-role="zoom-label"]');p&&(p.textContent=`${Math.round(me*100)}%`)}function Tt(i){if(i==="all")return{level:"all-projects"};const p=i.split(":");return p[0]==="project"&&p[1]?{level:"project",projectId:p[1]}:p[0]==="building"&&p[1]&&p[2]?{level:"building",projectId:p[1],buildingId:p[2]}:p[0]==="floor"&&p[1]&&p[2]&&p[3]?{level:"floor",projectId:p[1],buildingId:p[2],floorId:p[3]}:{level:"all-projects"}}function Ve(i,p){return`<div class="pacom-directory-empty"><span>${p?"没有匹配的":"暂无"}${i}</span>${p?'<button type="button" class="pacom-btn" data-clear-directory>清除搜索</button>':""}</div>`}function Pt(){const i=u;if(i.level==="all-projects"){const o=A.trim().toLowerCase(),s=a.projects.filter(c=>!o||c.name.toLowerCase().includes(o));return`
        <div class="pacom-hud-sheet-head">
          <strong style="font-size:13px; font-weight:500;">项目（${s.length}）</strong>
        </div>
        <div class="pacom-list" style="gap:6px; padding:8px;">
          ${s.map(c=>{const r=a.buildings.filter(b=>b.projectId===c.id).length;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left;" data-nav-scope="project:${f(c.id)}">
                  <div>
                    <div class="pacom-row-title">${f(c.name)}</div>
                    <div class="pacom-row-sub">${f(c.city??"")} ｜ ${r} 栋楼宇</div>
                  </div>
                  <span class="pacom-badge pacom-badge--accent">进入 →</span>
                </button>`}).join("")}
          ${s.length?"":Ve("项目",!!o)}
        </div>
      `}if(i.level==="project"){const o=A.trim().toLowerCase(),s=a.buildings.filter(c=>c.projectId===i.projectId&&(!o||c.name.toLowerCase().includes(o)));return`
        <div class="pacom-hud-sheet-head">
          <strong style="font-size:13px; font-weight:500;">楼宇（${s.length}）</strong>
        </div>
        <div class="pacom-list" style="gap:4px; padding:8px;">
          ${s.map(c=>{const r=new Set(Be(c.id).map(M=>M.id)),b=O.filter(M=>r.has(M.floorId)),C=b.filter(M=>M.connectivity==="online").length,x=Ft(c.id),R=b.length?Math.round(C/b.length*100):null;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left;" data-nav-scope="building:${f(c.projectId)}:${f(c.id)}">
                  <div style="display:flex; align-items:center; gap:8px; min-width:0;">
                    <span class="pacom-dot ${x?"pacom-dot--warning":C>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <div>
                      <div class="pacom-row-title">${f(c.name)}</div>
                      <div class="pacom-row-sub">地上 ${c.aboveFloors} 层 ｜ ${c.areaSqm??"-"} m²</div>
                    </div>
                  </div>
                  <span class="pacom-badge ${R!==null?"pacom-badge--accent":"pacom-badge--neutral"}">${R!==null?`在线 ${R}%`:"暂无设备"}</span>
                </button>`}).join("")}
          ${s.length?"":Ve("楼宇",!!o)}
        </div>
      `}if(i.level==="building"){const o=A.trim().toLowerCase(),s=Be(i.buildingId).filter(r=>!o||r.name.toLowerCase().includes(o)),c=a.buildings.find(r=>r.id===i.buildingId);return`
        <div class="pacom-hud-sheet-head">
          <strong style="font-size:13px; font-weight:500;">${f(c?.name??"楼宇")} 楼层导览（${s.length}）</strong>
        </div>
        <div class="pacom-list" style="gap:4px; padding:8px;">
          ${s.map(r=>{const b=$(r.id),C=G.filter(x=>x.floorId===r.id&&x.status==="active").length;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left; ${b?"":"opacity:0.6;"}" data-nav-scope="floor:${f(i.projectId)}:${f(i.buildingId)}:${f(r.id)}">
                  <div style="display:flex; align-items:center; gap:8px;">
                    <span class="pacom-dot ${C>0?"pacom-dot--warning":r.plan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <div>
                      <div class="pacom-row-title">${f(c?.name??"")} ${f(r.name)}</div>
                      <div class="pacom-row-sub">${r.plan?"2D 平面控图就绪":"暂未上传平面图"}${C>0?` ｜ ${C} 告警`:""}</div>
                    </div>
                  </div>
                  <span class="pacom-badge ${b&&r.plan?"pacom-badge--online":"pacom-badge--neutral"}">${b?r.plan?"进入 →":"待部署":"未授权"}</span>
                </button>`}).join("")}
          ${s.length?"":Ve("楼层",!!o)}
        </div>
      `}if(v==="devices"){const o=Ot(),s=Fe(),c=Array.from(ue);return`
        <div class="pacom-pane-toolbar" style="padding:10px 12px; gap:8px;">
          ${m?`<div class="pacom-info-banner">我的区域视图：仅显示获授权的 ${m.length} 个功能区及设备。</div>`:""}
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
            <select class="pacom-select" style="height:28px; font-size:12px;" name="deviceCategory" data-role="category" aria-label="按设备类型筛选">
              <option value="all" ${se==="all"?"selected":""}>全部类型</option>
              <option value="lighting" ${se==="lighting"?"selected":""}>照明</option>
              <option value="hvac" ${se==="hvac"?"selected":""}>暖通空调</option>
              <option value="sensor" ${se==="sensor"?"selected":""}>环境传感</option>
              <option value="gateway" ${se==="gateway"?"selected":""}>网关</option>
            </select>
            <span style="font-size:12px; color:var(--pacom-text-secondary);">可见 ${o.length} 台${l&&c.length?` ｜ 已选 ${c.length}`:""}</span>
          </div>
          ${s.length>0&&!xe?`<div class="pacom-zone-pills" role="group" aria-label="按功能区筛选">
                  <button type="button" class="pacom-zone-pill ${X==="all"?"is-active":""}" data-filter-zone="all">全部区域</button>
                  ${s.map(r=>`<button type="button" class="pacom-zone-pill ${X===r.id?"is-active":""}" data-filter-zone="${f(r.id)}">${f(r.name.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</button>`).join("")}
                </div>`:""}
        </div>
        <div class="pacom-list" style="padding:6px;">
          ${xe?`<div class="pacom-alert-banner">${f(xe)}</div>`:o.length===0?Ve("设备",!!A.trim()):o.map(r=>{const b=r.id===W&&ee,C=ue.has(r.id),x=r.connectivity==="offline",R=x?"pacom-dot--critical":"pacom-dot--online",M=x?"离线":r.category==="lighting"?`${r.telemetry.dimming?.value??"--"}%`:r.category==="hvac"?`${r.telemetry.setpoint?.value??"--"}°C`:r.category==="sensor"?`${r.telemetry.temp?.value??"--"}°C`:"在线";return`
                        <div class="pacom-row pacom-device-row ${b?"is-selected":""}">
                          ${l?`<input type="checkbox" name="devCheck-${f(r.id)}" data-check-device="${f(r.id)}" ${C?"checked":""} aria-label="勾选 ${f(r.name)}" />`:""}
                          <button type="button" class="pacom-device-open" data-select-device="${f(r.id)}">
                            <span class="pacom-device-copy">
                              <span class="pacom-row-title">${f(r.name)}</span>
                              <span class="pacom-row-sub">${f(Je(r.logicalZoneId).replace(/^(?:\d+F|B\d+|RF)\s*/i,""))} ｜ ${f(St[r.category])}</span>
                            </span>
                            <span class="pacom-badge ${x?"pacom-badge--critical":"pacom-badge--online"}">
                              <span class="pacom-dot ${R}"></span>${f(M)}
                            </span>
                          </button>
                        </div>`}).join("")}
        </div>
        ${l&&c.length>0?`
            <div class="pacom-batch-bar" style="padding:8px 12px;">
              <span style="font-size:12px;">已选 <strong>${c.length} 台</strong></span>
              <div style="display:flex; gap:6px;">
                <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-batch-cmd="lighting.power" data-batch-val="true">批量开启</button>
                <button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-batch-cmd="lighting.power" data-batch-val="false">批量关闭</button>
              </div>
            </div>`:""}
      `}const p=A.trim().toLowerCase();if(v==="zones"){const o=Fe().filter(c=>c.name.toLowerCase().includes(p)),s={"zone-e7f-lab-east":{temp:"23.2°C",occ:"有人 74%"},"zone-e7f-office-west":{temp:"24.1°C",occ:"有人 52%"},"zone-e7f-meeting-702":{temp:"22.8°C",occ:"会议中"},"zone-e7f-corridor":{temp:"23.9°C",occ:"通行区"}};return`
        <div class="pacom-hud-sheet-head">
          <strong style="font-size:13px; font-weight:500;">功能区快控（${o.length}）</strong>
        </div>
        <div class="pacom-list" style="gap:8px; padding:10px;">
          ${o.map(c=>{const r=O.filter(M=>M.logicalZoneId===c.id),b=r.filter(M=>M.connectivity==="online").length,C=r.filter(M=>M.category==="lighting"||M.category==="hvac").length,x=X===c.id,R=s[c.id]??{temp:"23.4°C",occ:"正常"};return`
                <div class="pacom-control-box" style="background:${x?"var(--pacom-surface-card)":"#fff"}; cursor:pointer; ${x?"box-shadow:0 0 0 1.5px var(--pacom-accent-solid);":""}" data-filter-zone="${f(x?"all":c.id)}">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                    <strong style="font-size:13px; font-weight:500;">${f(c.name.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</strong>
                    <span class="pacom-badge pacom-badge--online">在线 ${b}/${r.length}</span>
                  </div>
                  <div class="pacom-row-sub">实时 ${R.temp} ｜ ${R.occ}</div>
                  ${C>0?`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-zone-power="${f(c.id)}" data-zone-val="true" ${l?"":"disabled"}>区域全开</button>
                        <button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-zone-power="${f(c.id)}" data-zone-val="false" ${l?"":"disabled"}>区域全关</button>
                      </div>`:'<div class="pacom-row-sub">弱电 / 网关基础区</div>'}
                </div>`}).join("")}
          ${o.length?"":Ve("功能区",!!p)}
        </div>
      `}const d=G.filter(o=>(o.title+" "+o.message).toLowerCase().includes(p));return`
      <div class="pacom-hud-sheet-head">
        <strong style="font-size:13px; font-weight:500;">本层告警（${d.length}）</strong>
        <div style="display:flex; align-items:center; gap:4px;">
          <button type="button" class="pacom-btn pacom-btn--ghost" style="height:24px; padding:0 8px; font-size:12px;" data-go-alarms="1">告警工单 →</button>
        </div>
      </div>
      <div class="pacom-list" style="gap:8px; padding:10px;">
        ${Se?`<div class="pacom-alert-banner">${f(Se)}</div>`:d.length===0?Ve("告警",!!p):d.map(o=>`
                  <div class="pacom-control-box" style="background:#fff;">
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
                      <strong style="font-size:13px;">${f(o.title)}</strong>
                      <span class="pacom-badge ${o.status==="active"?"pacom-badge--warning":"pacom-badge--online"}">${o.status==="active"?"待处理":"已确认"}</span>
                    </div>
                    <div class="pacom-row-sub">${f(o.message)}</div>
                    <div style="display:flex; gap:6px; flex-wrap:wrap;">
                      <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-locate-device="${f(o.deviceId)}">定位设备</button>
                      ${o.status==="active"?`<button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-ack-alarm="${f(o.id)}" ${h?"":'disabled title="当前角色无告警处理权限"'}>快速确认</button>`:""}
                    </div>
                  </div>`).join("")}
      </div>
    `}function Dt(i){const p=u,d=Fe().length,o=p.level==="floor"?{devices:"搜索设备或区域…",zones:"搜索功能区…",alarms:"搜索告警…"}[v]:p.level==="building"?"搜索楼层…":p.level==="project"?"搜索楼宇…":"搜索项目…",s=p.level==="floor"?`<div class="pacom-home-list-tabs" role="group" aria-label="楼层列表内容">
          ${[["devices","设备",J("devices",O.length)],["zones","区域",d],["alarms","告警",J("alarms",i)]].map(([c,r,b])=>`<button type="button" class="pacom-hud-pill" aria-pressed="${v===c}" data-hud-tab="${c}">${r} ${b}</button>`).join("")}
        </div>`:(p.level==="project"||p.level==="building")&&i>0?`<button type="button" class="pacom-hud-pill pacom-hud-pill--alert" data-go-alarms>告警 ${J("alarms",i)}</button>`:"";return`
      <aside class="pacom-home-directory" id="home-directory" aria-label="空间列表">
        <div class="pacom-home-search">
          <label class="pacom-home-search-field">
            ${re("search",16)}
            <input class="pacom-input" name="spatialSearch" data-role="search" placeholder="${o}" value="${f(A)}" aria-label="${o}" />
          </label>
          ${s}
        </div>
        <div class="pacom-home-directory-body" data-role="hud-sheet">${Pt()}</div>
      </aside>
    `}function Ht(i){if(y||u.level!=="building"&&u.level!=="floor")return"";const p=u.buildingId,d=u.projectId,o=Be(p);return!B&&o.length<=1?"":`
      <nav class="pacom-elevation-scrubber" aria-label="建筑标高楼层切换" data-role="elevation-scrubber">
        ${B?`<button type="button" class="pacom-elev-item ${u.level==="building"?"is-active":""}" data-nav-scope="building:${f(d)}:${f(p)}" title="查看整栋视图">
                <span>栋</span>
                <span class="pacom-elev-tick"></span>
              </button>`:""}
        ${o.map(s=>{const c=$(s.id),r=u.level==="floor"&&u.floorId===s.id,b=G.filter(x=>x.floorId===s.id&&x.status==="active").length,C=b>0;return`
              <button type="button" class="pacom-elev-item ${r?"is-active":""} ${c?"":"is-locked"}"
                data-nav-scope="floor:${f(d)}:${f(p)}:${f(s.id)}"
                title="${f(s.name)}${c?C?` ｜ ${b} 条告警`:"":"（无权限）"}">
                ${C?'<span class="pacom-elev-dot" aria-hidden="true"></span>':""}
                <span>${f(s.name)}</span>
                <span class="pacom-elev-tick"></span>
              </button>`}).join("")}
      </nav>
    `}function Nt(i,p){const d=u;if(d.level==="floor")return xe?"":`
        <div class="pacom-canvas-dock" role="toolbar" aria-label="平面图图层与缩放控制">
          <button type="button" class="pacom-dock-btn" aria-pressed="${ne==="devices"}" data-canvas-layer="devices">设备点位</button>
          <button type="button" class="pacom-dock-btn" aria-pressed="${ne==="temp"}" data-canvas-layer="temp">温度热力</button>
          <button type="button" class="pacom-dock-btn" aria-pressed="${ne==="occupancy"}" data-canvas-layer="occupancy">占用状态</button>
          <span class="pacom-dock-sep" aria-hidden="true"></span>
          <button type="button" class="pacom-dock-icon" data-zoom="out" title="缩小" aria-label="缩小">${re("minus",14)}</button>
          <button type="button" class="pacom-dock-btn" style="padding:0 8px; font-variant-numeric:tabular-nums;" data-zoom="reset" data-role="zoom-label" title="点击复位 100%">${Math.round(me*100)}%</button>
          <button type="button" class="pacom-dock-icon" data-zoom="in" title="放大" aria-label="放大">${re("plus",14)}</button>
        </div>
      `;const o=O.length>0?Math.round(i/O.length*100):null,s=Z?d.level==="building"?"418 kWh":"1,248 kWh":"暂无数据",c=Z?"96.2%":"暂无数据",r=Z?String(Math.round(96.2*.45+93.6*.35+(o??100)*.2)):o!==null?`${o}%`:"暂无数据",b=Z?"健康":"在线率",C=d.level==="building"?Ye(d.buildingId):null;return`
      <div class="pacom-canvas-dock" role="region" aria-label="空间运行态势">
        <button type="button" class="pacom-dock-metric" data-go-analysis="health">
          <span class="pacom-dot ${o!==null&&o>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
          <span>${b} <strong>${r}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-analysis="environment">
          <span>舒适度 <strong>${c}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-analysis="energy">
          <span>今日能耗 <strong>${s}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-alarms="1">
          <span class="pacom-dot ${p>0||z.alarms.size?"pacom-dot--warning":"pacom-dot--online"}"></span>
          <span>告警 <strong>${J("alarms",p)}</strong></span>
        </button>
        ${d.level==="building"&&C?`<span class="pacom-dock-sep" aria-hidden="true"></span>
               <button type="button" class="pacom-dock-btn" aria-pressed="true" data-nav-scope="floor:${f(d.projectId)}:${f(d.buildingId)}:${f(C.id)}">进入 ${f(C.name)} 平面图 →</button>`:""}
      </div>
    `}function Vt(i,p){const d=u;if(d.level==="all-projects")return`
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
            ${a.projects.map((r,b)=>{const C=new Set(a.buildings.filter(Q=>Q.projectId===r.id).map(Q=>Q.id)),x=new Set(a.floors.filter(Q=>C.has(Q.buildingId)).map(Q=>Q.id)),R=O.filter(Q=>x.has(Q.floorId)),M=R.filter(Q=>Q.connectivity==="online").length,N=G.filter(Q=>x.has(Q.floorId)&&Q.status==="active").length,ve=[...x].some(Q=>z.devices.has(Q))?"设备数据不完整":R.length>0?`在线 ${Math.round(M/R.length*100)}%${N>0?` ｜ 告警 ${N}`:""}`:"暂无设备",F=Te(b,a.projects.length);return`
                <button type="button" class="pacom-pin ${b===0?"is-selected":""}" style="left:${F.left}%; top:${F.top}%; padding:0 12px; height:32px; font-size:12px;" data-nav-scope="project:${f(r.id)}">
                  <span class="pacom-dot ${N>0||[...x].some(Q=>z.alarms.has(Q)||z.devices.has(Q))?"pacom-dot--warning":M>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                  <span>${f(r.name)} ｜ ${ve}</span>
                </button>`}).join("")}
          </div>
        </div>
      `;if(d.level==="project"){const r=a.projects.find(x=>x.id===d.projectId)??a.projects[0],b=a.buildings.filter(x=>!r||x.projectId===r.id),C=b.map((x,R)=>{const M=new Set(Be(x.id).map(Le=>Le.id)),N=O.filter(Le=>M.has(Le.floorId)),ve=N.filter(Le=>Le.connectivity==="online").length,F=G.filter(Le=>M.has(Le.floorId)&&Le.status==="active").length,Q=[...M].some(Le=>z.devices.has(Le))?"设备数据不完整":N.length>0?`在线 ${Math.round(ve/N.length*100)}%${F>0?` ｜ 告警 ${F}`:""}`:"暂无设备",Ie=Te(R,b.length);return`
            <button type="button" class="pacom-pin ${R===0?"is-selected":""}" style="left:${Ie.left}%; top:${Ie.top}%; height:30px; padding:0 11px;" data-nav-scope="building:${f(x.projectId)}:${f(x.id)}">
              <span class="pacom-dot ${F>0||[...M].some(Le=>z.alarms.has(Le)||z.devices.has(Le))?"pacom-dot--warning":ve>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
              <span>${f(x.name)} ｜ ${Q}</span>
            </button>`}).join("");return r?.imageUrl?`
        <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 24px 72px; cursor:default;">
          <div style="position:relative; width:min(940px, 92%); border-radius:16px; overflow:hidden; box-shadow:0 14px 36px rgba(15,23,42,0.12); background:#fff;">
            <img src="${f(r.imageUrl)}" alt="${f(r.name)}俯瞰" style="width:100%; max-height:72vh; object-fit:cover; display:block;" />
            ${C}
          </div>
        </div>
      `:`
          <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 24px 72px; cursor:default;">
            <div class="dep-empty-card" style="max-width:560px; width:100%; background:#ffffff;">
              <div class="dep-empty-icon">${re("building-2",20)}</div>
              <strong style="font-size:16px; font-weight:500; color:var(--pacom-text-primary);">${f(r?.name??"当前项目")}</strong>
              <span class="pacom-row-sub">暂未上传园区俯瞰图，可直接选择下方楼宇进入实时空间视图。</span>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:6px;">
                ${b.map(x=>`<button type="button" class="pacom-btn" data-nav-scope="building:${f(x.projectId)}:${f(x.id)}">${f(x.name)} →</button>`).join("")}
              </div>
            </div>
          </div>
        `}if(d.level==="building"){const r=a.buildings.find(N=>N.id===d.buildingId),b=Ye(d.buildingId),C=Be(d.buildingId);if(!r?.imageUrl)return`
          <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 68px 72px 24px; cursor:default;">
            <div class="dep-empty-card" style="max-width:520px; width:100%; background:#ffffff;">
              <div class="dep-empty-icon">${re("layers",20)}</div>
              <strong style="font-size:16px; font-weight:500; color:var(--pacom-text-primary);">${f(r?.name??"当前楼宇")}</strong>
              <span class="pacom-row-sub">暂未上传楼宇外观图，请通过右侧标高尺或下方入口切换楼层。</span>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:6px;">
                ${C.slice(0,6).map(N=>`<button type="button" class="pacom-btn" data-nav-scope="floor:${f(d.projectId)}:${f(d.buildingId)}:${f(N.id)}">${f(N.name)}</button>`).join("")}
              </div>
            </div>
          </div>
        `;const x=b?O.filter(N=>N.floorId===b.id):[],R=x.filter(N=>N.connectivity==="online").length,M=b&&z.devices.has(b.id)?"设备数据不完整":x.length>0?`在线 ${R}/${x.length}`:"暂无设备";return`
        <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 68px 72px 24px; cursor:default;">
          <div style="position:relative; display:inline-block;">
            <img class="pacom-plan-img" src="${f(r.imageUrl)}" alt="${f(r.name)} 整栋实景图" style="max-height:74vh;" />
            ${b?`<button type="button" class="pacom-pin is-selected" style="left:52%; top:38%; height:30px; padding:0 11px;" data-nav-scope="floor:${f(d.projectId)}:${f(d.buildingId)}:${f(b.id)}">
                    <span class="pacom-dot ${Bt(b.id)||z.devices.has(b.id)||z.alarms.has(b.id)?"pacom-dot--warning":R>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <span>${f(r.name)} ${f(b.name)} ｜ ${M}</span>
                  </button>`:""}
          </div>
        </div>
      `}const o=a.floors.find(r=>r.id===d.floorId),s=a.buildings.find(r=>r.id===d.buildingId),c=Fe();return`
      <div class="pacom-canvas-stage" data-role="canvas-stage">
        ${xe?`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                <div class="pacom-alert-banner">${f(xe)}（已严格保留当前楼层上下文，不静默跳转到其他楼层）</div>
              </div>`:o?.plan?.imageUrl?`<div class="pacom-canvas-viewport" data-role="canvas-viewport" style="transform: translate(${ke}px, ${Re}px) scale(${me});">
                <div class="pacom-plan-wrap">
                  <img class="pacom-plan-img" src="${f(o.plan.imageUrl)}" alt="${f(s?.name??"楼宇")} ${f(o.name)} 平面图" />
                  ${Ma(o,c,{selectedId:X,action:"filter-zone",detail:r=>{if(ne==="devices")return"";const b=O.filter(x=>x.floorId===o.id&&x.logicalZoneId===r.id).map(x=>x.telemetry[ne]).filter(x=>x&&!x.stale);if(ne==="temp"){const x=b.flatMap(R=>typeof R.value=="number"&&R.unit==="°C"?[R.value]:[]);return x.length?`${(x.reduce((R,M)=>R+M,0)/x.length).toFixed(1)} °C`:"暂无温度数据"}const C=b.flatMap(x=>typeof x.value=="boolean"?[x.value]:[]);return C.length?C.some(Boolean)?"有人":"无人":"暂无占用数据"}})}
                  ${O.filter(r=>r.planPoint).map(r=>{const b=G.some(N=>N.deviceId===r.id&&N.status==="active"),C=v==="alarms",x=X!=="all"&&r.logicalZoneId!==X||C&&!b,R=C&&b?"background:var(--pacom-status-critical);":"",M=r.planPoint.y*100;return`
                        <button type="button" class="pacom-pin ${r.id===W&&ee?"is-selected":""} ${r.connectivity==="offline"?"pacom-pin--offline":""} ${x?"pacom-pin--dimmed":""}"
                          style="left:${(r.planPoint.x*100).toFixed(2)}%; top:${M.toFixed(2)}%; ${R}"
                          data-pin-device="${f(r.id)}" title="${f(r.name)}">
                          <span class="pacom-dot ${b?"pacom-dot--critical":r.connectivity==="online"?"pacom-dot--online":"pacom-dot--offline"}"></span>
                          <span>${f(It(r))}</span>
                        </button>`}).join("")}
                </div>
              </div>`:`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                  <div class="dep-empty-card" style="max-width:440px;">
                    <div class="dep-empty-icon">${re("layers",20)}</div>
                    <strong style="font-size:16px; line-height:24px; font-weight:500; color:var(--pacom-text-primary);">${f(s?.name??"")} ${f(o?.name??"当前楼层")} 暂未上传 2D 平面底图</strong>
                    <span class="pacom-row-sub">完成底图上传与设备标记后，即可在此实时查看点位与控制设备。</span>
                    ${n.scope.visibleModules.includes("deployment")?`<a class="pacom-btn pacom-btn--primary" style="text-decoration:none;" href="#deployment?sec=floors&floor=${encodeURIComponent(o?.id??"")}">前往系统部署上传底图 →</a>`:""}
                  </div>
                </div>`}
      </div>
    `}function Ut(){if(u.level!=="floor"||!ee)return"";const i=O.find(F=>F.id===W);if(!i)return"";const p=i.category==="lighting",d=i.category==="hvac",o=tt(i,"dimming"),s=typeof o=="number"?o:50,c=tt(i,"setpoint"),r=typeof c=="number"?c:24,b=fe.has(i.id),C=G.filter(F=>F.deviceId===i.id&&F.status==="active"),x=ae.filter(F=>F.deviceId===i.id&&F.status!=="closed"),R=i.hardwareBinding?.gatewayId,M=R?O.find(F=>F.id===R)?.name??`已绑定网关（${R}，详情不可见）`:"未绑定上游网关",N=qe,ve=Z?p?[{label:"当前开关",value:s>0?"开启":"关闭"},{label:"当前亮度",value:`${s}%`},{label:"实时功率",value:s>0?`${Math.round(s*1.4)} W`:"0 W"},{label:"运行模式",value:b?"人工覆盖":"自动策略"}]:d?[{label:"室内温度",value:`${i.telemetry.temp?.value??"23.8"}°C`},{label:"设定温度",value:`${r.toFixed(1)}°C`},{label:"运行工况",value:i.connectivity==="online"?"制冷运行":"通信离线"},{label:"控制模式",value:b?"人工覆盖":"自动策略"}]:i.category==="sensor"?[{label:"实时温度",value:`${i.telemetry.temp?.value??"23.4"}°C`},{label:"相对湿度",value:`${i.telemetry.humidity?.value??"52"}%`},{label:"CO₂ 浓度",value:`${i.telemetry.co2?.value??"485"} ppm`},{label:"采集状态",value:i.connectivity==="online"?"正常上报":"断流异常"}]:[{label:"通信状态",value:i.connectivity==="online"?"已连通":"离线"},{label:"通信协议",value:i.hardwareBinding?.protocol.toUpperCase()??"BACNET"},{label:"网络地址",value:i.hardwareBinding?.networkAddress??"-"},{label:"心跳延迟",value:i.connectivity==="online"?"18 ms":"--"}]:Object.values(i.telemetry).map(F=>({label:F.label||F.key,value:tt(i,F.key)===null?"暂无数据":`${F.value}${F.unit??""}`}));return`
      <aside class="pacom-drawer" aria-label="设备详情与控制">
        <div class="pacom-drawer-head">
          <div style="min-width:0;">
            <h2 class="pacom-drawer-title">${f(i.name)}</h2>
            <div class="pacom-row-sub">${f(Je(i.logicalZoneId))} ｜ ${f(St[i.category])}</div>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <span class="pacom-badge ${i.connectivity==="online"?"pacom-badge--online":"pacom-badge--critical"}">
              ${i.connectivity==="online"?"在线":"离线"}
            </span>
            <button type="button" class="pacom-drawer-close" data-role="close-drawer" aria-label="关闭设备详情" title="关闭（Esc）">
              ${re("x",16)}
            </button>
          </div>
        </div>

        <div class="pacom-tabs" role="tablist" aria-label="设备档案分页" style="width:100%; justify-content:space-between;">
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${E==="control"}" data-drawer-tab="control">控制与工况</button>
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${E==="trend"}" data-drawer-tab="trend">趋势与告警${C.length>0?` (${C.length})`:""}</button>
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${E==="profile"}" data-drawer-tab="profile">档案与图纸</button>
        </div>

        ${E==="control"?`
            <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:6px;">
              ${ve.length?"":'<p class="pacom-row-sub">暂无遥测数据</p>'}
              ${ve.map(F=>`
                  <div class="pacom-control-box" style="padding:8px 10px; gap:2px;">
                    <span class="pacom-row-sub">${f(F.label)}</span>
                    <strong style="font-size:13px; font-weight:500;">${f(F.value)}</strong>
                  </div>`).join("")}
            </div>

            ${d&&Z?`
                <div class="pacom-schematic-strip" aria-label="暖通工况简图">
                  <div style="display:flex; justify-content:space-between; align-items:center; font-size:12px;">
                    <span style="font-weight:500; color:var(--pacom-text-primary);">实时气流工况示意</span>
                    <span class="pacom-row-sub">${i.connectivity==="online"?"制冷运转":"通信离线"}</span>
                  </div>
                  <svg viewBox="0 0 300 44" style="width:100%; height:44px; display:block;">
                    <line x1="10" y1="22" x2="290" y2="22" stroke="oklch(85.12% 0 107)" stroke-width="2" stroke-dasharray="4 3" />
                    <rect x="12" y="10" width="46" height="24" rx="6" fill="var(--pacom-surface-card)" stroke="oklch(82% 0 107)" />
                    <text x="35" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-secondary)">回风 ${f(i.telemetry.temp?.value??"23.8")}°</text>
                    <rect x="80" y="8" width="54" height="28" rx="6" fill="${i.connectivity==="online"?"oklch(95% 0.04 145)":"var(--pacom-surface-recessed)"}" stroke="${i.connectivity==="online"?"var(--pacom-status-online)":"oklch(82% 0 107)"}" />
                    <text x="107" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">${i.connectivity==="online"?"冷盘管 开":"盘管 离线"}</text>
                    <circle cx="172" cy="22" r="13" fill="var(--pacom-surface-card)" stroke="${i.connectivity==="online"?"var(--pacom-accent-solid)":"oklch(75% 0 107)"}" stroke-width="1.5" />
                    <text x="172" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">风机</text>
                    <rect x="208" y="10" width="78" height="24" rx="6" fill="var(--pacom-surface-card)" stroke="var(--pacom-accent-solid)" />
                    <text x="247" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">送风 ${r.toFixed(1)}°C</text>
                  </svg>
                </div>`:""}

            ${p||d?`
                <div class="pacom-control-box">
                  <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span style="font-weight:500; font-size:13px;">实时控制（网关逐设备回读）</span>
                    ${b&&l?`<button type="button" class="pacom-btn pacom-btn--ghost" style="height:24px; padding:0 8px; font-size:12px;" data-release-override="${f(i.id)}">恢复自动策略</button>`:l?"":'<span class="pacom-badge pacom-badge--neutral">只读</span>'}
                  </div>
                  ${i.connectivity==="offline"?'<div class="pacom-row-sub" style="color:var(--pacom-status-warning);">当前设备离线，下发后将返回网关回读超时回执。</div>':""}
                  ${p?`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" data-ctrl-cmd="lighting.power" data-ctrl-val="true" ${l&&Pe(i,"lighting.power")&&!H?"":"disabled"}>开灯</button>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="lighting.power" data-ctrl-val="false" ${l&&Pe(i,"lighting.power")&&!H?"":"disabled"}>关灯</button>
                      </div>
                      <label style="font-size:12px; display:flex; flex-direction:column; gap:4px;">
                        亮度目标：<strong>${o===null&&!Z?"待选择":`${s}%`}</strong>
                        <input type="range" name="ctrlDimming" min="0" max="100" step="10" value="${s}" data-ctrl-slider="lighting.dimming" ${l&&Pe(i,"lighting.dimming")&&!H?"":"disabled"} />
                      </label>`:`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.power" data-ctrl-val="true" ${l&&Pe(i,"hvac.power")&&!H?"":"disabled"}>开机</button>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.power" data-ctrl-val="false" ${l&&Pe(i,"hvac.power")&&!H?"":"disabled"}>关机</button>
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <span style="font-size:12px;">设定温度：</span>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.setpoint" data-ctrl-val="${r-.5}" ${l&&Pe(i,"hvac.setpoint")&&typeof c=="number"&&!H?"":"disabled"}>-0.5°C</button>
                        <strong>${r.toFixed(1)}°C</strong>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.setpoint" data-ctrl-val="${r+.5}" ${l&&Pe(i,"hvac.setpoint")&&typeof c=="number"&&!H?"":"disabled"}>+0.5°C</button>
                      </div>`}
                </div>`:""}

            ${Ae?`
                <div class="pacom-control-box">
                  <div style="font-size:12px; font-weight:500;">最近批次：<code>${f(Ae.batchId)}</code></div>
                  <div class="pacom-receipt-list">
                    ${Ae.receipts.map(F=>{const Q=qa[F.status]??{text:F.status,badge:"pacom-badge--neutral"};return`
                          <div class="pacom-receipt-item">
                            <div>
                              <div><strong>${f(F.deviceId)}</strong> ｜ ${f(F.command)} → ${f(F.targetValue)}</div>
                              ${F.errorMessage?`<div style="color:var(--pacom-status-critical);">${f(F.errorMessage)}</div>`:""}
                            </div>
                            <span class="pacom-badge ${Q.badge}">${Q.text}</span>
                          </div>`}).join("")}
                  </div>
                </div>`:""}`:E==="trend"?`
              <div class="pacom-control-box" style="padding:10px 12px; gap:6px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span class="pacom-row-sub">近 24 小时趋势（${p?"亮度 %":d?"温度 °C":i.category==="sensor"?"室内温度 °C":"链路延迟 ms"}）</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost" style="height:22px; padding:0 6px; font-size:12px;" data-go-timeseries="${f(i.id)}">查看完整时序 →</button>
                </div>
                ${Z?`<svg viewBox="0 0 280 48" style="width:100%; height:48px; display:block;">
                  <line x1="0" y1="24" x2="280" y2="24" stroke="oklch(82% 0 107)" stroke-dasharray="3 3" />
                  <polyline fill="none" stroke="${i.connectivity==="online"?"var(--pacom-accent-solid)":"var(--pacom-status-offline)"}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="${p?"0,38 40,38 80,16 120,12 160,14 200,20 240,14 280,16":d?"0,28 40,30 80,25 120,20 160,18 200,22 240,24 280,20":"0,24 40,25 80,23 120,21 160,20 200,22 240,21 280,22"}" />
                </svg>`:'<span class="pacom-row-sub">暂无已接入的历史趋势</span>'}
              </div>

              <div class="pacom-control-box" style="gap:6px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span style="font-size:12px; font-weight:500;">本机活跃告警与未结工单</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost" style="height:22px; padding:0 6px; font-size:12px;" data-go-alarms="1">告警工单 →</button>
                </div>
                ${C.length===0&&x.length===0?`<div class="pacom-row-sub">${Se||je?"告警或工单读取不完整":"当前设备没有未处理告警或未结工单。"}</div>`:`${C.map(F=>`
                          <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-alarm-id="${f(F.id)}">
                            <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${f(F.title)}</span>
                            <span class="pacom-badge pacom-badge--warning">去诊断 →</span>
                          </button>`).join("")}${x.map(F=>`
                          <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-wo-id="${f(F.id)}">
                            <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${f(F.title)}</span>
                            <span class="pacom-badge pacom-badge--accent">查看工单 →</span>
                          </button>`).join("")}`}
              </div>`:`
              <div class="pacom-control-box" style="gap:6px;">
                <span style="font-size:12px; font-weight:500;">上下游拓扑关系（Twin Relationships）</span>
                <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap; font-size:12px;">
                  <span class="pacom-badge pacom-badge--neutral">${f(M)}</span>
                  <span class="pacom-row-sub">→</span>
                  <span class="pacom-badge pacom-badge--accent">${f(It(i))}</span>
                  <span class="pacom-row-sub">→</span>
                  <span class="pacom-badge pacom-badge--online">${f(Je(i.logicalZoneId).replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</span>
                </div>
              </div>

              <div class="pacom-control-box" style="gap:6px;">
                <span style="font-size:12px; font-weight:500;">关联竣工图纸与设备手册</span>
                ${D?`<div class="pacom-info-banner">${f(D)}</div>`:""}
                ${N.length===0?`<div class="pacom-row-sub">${ie?f(ie):"当前楼层尚未上传竣工图纸或设备手册。"}</div>`:N.map(F=>`
                          <div class="pacom-receipt-item">
                            <span style="font-size:12px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${f(F.name)}">${f(F.name)}</span>
                            <button type="button" class="pacom-btn" style="height:24px; padding:0 8px; font-size:11px;" data-drawer-doc-id="${f(F.id)}" data-drawer-doc-name="${f(F.name)}" data-drawer-doc-url="${f(F.fileUrl??"")}">查阅</button>
                          </div>`).join("")}
              </div>

              <details class="pacom-tech-details" open>
                <summary><span>技术标识与硬件绑定</span>${re("chevron-down",12)}</summary>
                <div class="pacom-kv-grid">
                  <span class="pacom-kv-label">设备编号</span><span><code>${f(i.id)}</code> ｜ v${i.version}</span>
                  <span class="pacom-kv-label">图上点位</span><span>${i.planPoint?`x=${i.planPoint.x.toFixed(2)}, y=${i.planPoint.y.toFixed(2)} (图 v${i.planPoint.planVersion})`:"未标记"}</span>
                  <span class="pacom-kv-label">物理安装</span><span>${i.physicalInstalled?"现场已确认":"待现场复核"}</span>
                  <span class="pacom-kv-label">硬件绑定</span><span>${i.hardwareBinding?`${i.hardwareBinding.protocol.toUpperCase()} ｜ ${i.hardwareBinding.networkAddress}`:"未绑定"}</span>
                </div>
              </details>`}
      </aside>
    `}function ot(i,p){const d=pe==="week",o=O.flatMap(c=>{const r=c.telemetry.temp;return c.connectivity==="online"&&r&&!r.stale&&(!r.unit||["°C","℃","C"].includes(r.unit))&&typeof r.value=="number"&&Number.isFinite(r.value)?[r.value]:[]}),s=o.length?`${Number((o.reduce((c,r)=>c+r,0)/o.length).toFixed(1))}°C`:"暂无数据";return{isWeek:d,periodTitle:d?"本周运行汇总简报":"今日值班晨报",filename:d?"pacom-weekly-briefing.txt":"pacom-daily-briefing.txt",weatherLine:Z?"广州 26°C 多云 ｜ 湿度 64% ｜ 舒适度达标 96.2%":"室外气象：暂无数据 ｜ 舒适度：暂无数据",energyLabel:d?"本周累计节能":"昨日能耗偏差",energyValue:Z?d?"-7.1%（省 ¥342）":"-6.4%（省 ¥48）":"暂无数据",tempDisplay:s,onlineDisplay:J("devices",`${i}/${O.length}`),alarmDisplay:J("alarms",p),offlineCount:J("devices",O.filter(c=>c.connectivity==="offline").length),overrideCount:O.filter(c=>fe.has(c.id)).length,openWorkOrderCount:J("orders",ae.filter(c=>c.status!=="closed").length)}}function Wt(i,p){if(!V)return"";const d=ot(i,p),o=G.filter(s=>s.status==="active").slice(0,2);return`
      <div class="pacom-briefing-pop" style="width:420px; top:48px; right:20px;" role="dialog" aria-label="运行简报" data-role="briefing-pop">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
          <div>
            <strong style="font-size:14px; font-weight:500;">${f(ut(u))} ${d.periodTitle}</strong>
            <div class="pacom-row-sub">${f(d.weatherLine)}</div>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <div class="pacom-tabs">
              <button type="button" class="pacom-tab" style="height:24px; padding:0 8px; font-size:12px;" aria-selected="${!d.isWeek}" data-briefing-period="today">今日值班</button>
              <button type="button" class="pacom-tab" style="height:24px; padding:0 8px; font-size:12px;" aria-selected="${d.isWeek}" data-briefing-period="week">本周汇总</button>
            </div>
            <button type="button" class="pacom-drawer-close" data-toggle-briefing="1" aria-label="关闭简报">${re("x",16)}</button>
          </div>
        </div>
        <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:6px;">
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">${d.energyLabel}</span><strong style="color:${Z?"var(--pacom-status-online)":"var(--pacom-text-secondary)"};">${f(d.energyValue)}</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">当前测点均温 / 在线设备</span><strong>${f(d.tempDisplay)} ｜ ${d.onlineDisplay}</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">待处理告警 / 离线</span><strong style="color:var(--pacom-status-warning);">${d.alarmDisplay} 告警 ｜ ${d.offlineCount} 离线</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">本次确认覆盖 / 未结工单</span><strong>${d.overrideCount} 覆盖 ｜ ${d.openWorkOrderCount} 工单</strong></div>
        </div>
        ${o.length>0?`<div style="display:flex; flex-direction:column; gap:5px;">
                <span class="pacom-row-sub">优先关注事项（点击直达）</span>
                ${o.map(s=>`
                    <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-alarm-id="${f(s.id)}">
                      <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${f(s.title)}</span>
                      <span class="pacom-badge pacom-badge--warning">去处置 →</span>
                    </button>`).join("")}
              </div>`:""}
        <div style="display:flex; justify-content:space-between; gap:8px;">
          <button type="button" class="pacom-btn" data-export-briefing="1">导出简报 (.txt)</button>
          <button type="button" class="pacom-btn pacom-btn--primary" data-go-alarms="1">进入告警工单 →</button>
        </div>
      </div>
    `}function de(){if(j&&L.deferWhileComposing(de))return;if(q.disconnect(),He){Ge(e,"home",{scrollContext:[u],body:`<div class="pacom-workspace-tools">${L.render({placement:"content",tree:a,session:n,scope:u,isOpen:j})}</div><p class="pacom-empty" role="status">正在读取当前空间…</p>`}),ft();return}if(a.projects.length===0){const c=n.scope.canEditDeployment&&n.scope.visibleModules.includes("deployment");Ge(e,"home",{scrollContext:[u],body:Ea(c,!!t.createProject,"layers","home")}),e.querySelector("[data-go-create-first-project]")?.addEventListener("click",()=>{window.location.hash="#deployment?sec=projects&new=project"}),e.querySelector("[data-go-account]")?.addEventListener("click",()=>{window.location.hash="#account"});return}const i=G.filter(c=>c.status==="active").length,p=O.filter(c=>c.connectivity==="online").length,d=ot(p,i),o=[];Se&&o.push(Se),je&&o.push(je),ze.length>0&&o.push(...ze);const s=d.tempDisplay!=="暂无数据"?`${d.onlineDisplay} 在线 ｜ ${d.tempDisplay} ｜ 简报`:`${d.onlineDisplay} 在线 ｜ 简报`;Ge(e,"home",{scrollContext:[u],body:`
          <div class="pacom-workspace-tools">
            ${L.render({placement:"content",tree:a,session:n,scope:u,alarmFloorIds:Array.from(new Set(G.filter(c=>c.status==="active").map(c=>c.floorId))),isOpen:j})}
            <div class="pacom-workspace-actions">
              ${xe?'<span class="pacom-badge pacom-badge--warning"><span class="pacom-dot pacom-dot--warning"></span>设备数据异常</span>':`<button type="button" class="pacom-pulse-btn" data-toggle-briefing="1" aria-expanded="${V}" title="点击查看运行简报">
                      <span class="pacom-dot ${o.length>0?"pacom-dot--warning":"pacom-dot--online"}"></span>
                      <span>${f(s)}</span>
                      <span style="display:inline-flex; color:var(--pacom-text-secondary);">${Fa}</span>
                    </button>`}
            </div>
            ${Wt(p,i)}
          </div>

        ${Ce?`<p class="pacom-info-banner" role="status">${f(Ce)}</p>`:""}

        <div class="pacom-home-pane-switch" role="group" aria-label="首页视图">
          <button type="button" class="pacom-tab" data-home-pane="list" aria-pressed="${le==="list"}">列表</button>
          <button type="button" class="pacom-tab" data-home-pane="canvas" aria-pressed="${le==="canvas"}">${u.level==="floor"?"楼层图":u.level==="building"?"楼宇图":"地图"}</button>
        </div>
        <div class="pacom-home-split" data-pane="${le}">
          ${Dt(i)}
          <div class="pacom-splitter" role="separator" tabindex="0" aria-controls="home-directory" aria-label="调整首页列表宽度" aria-orientation="vertical"></div>
          <section class="pacom-spatial-stage">
          ${o.length>0?`<div class="pacom-alert-banner" data-role="partial-load-banner" style="position:absolute; top:12px; left:50%; transform:translateX(-50%); z-index:22; max-width:min(760px, 90%);">
                  部分数据读取受限或失败：${f(o.slice(0,3).join("；"))}${o.length>3?` 等 ${o.length} 项`:""}
                </div>`:""}
          ${Vt()}
          ${Ht()}
          ${Nt(p,i)}
          ${Ut()}
          </section>
        </div>
    `}),_t()}function ft(){L.bind(e,{onToggle:()=>{j=!j,j&&(V=!1),de(),j&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{j=!1},onPick:i=>{j=!1,Xe(i)}})}function gt(){ee=!1,te&&(le=te.pane),de();const i=e.querySelector(".pacom-list");i&&te&&(i.scrollTop=te.scrollTop);const p=te?.attribute??"data-pin-device",d=te?.value??W,o=[...e.querySelectorAll("["+p+"]")].find(c=>c.getAttribute(p)===d),s=e.querySelector("button.pacom-path-trigger")??e.querySelector("#home-content");(o?.getClientRects().length?o:s)?.focus({preventScroll:!0}),te=void 0}function _t(){ft(),e.querySelectorAll("[data-nav-scope]").forEach(o=>{o.addEventListener("click",s=>{if(s.stopPropagation(),o.dataset.navScope){const c=Tt(o.dataset.navScope);c.level==="floor"&&(le="canvas"),Xe(c)}})}),q.bind(e),e.querySelectorAll("[data-home-pane]").forEach(o=>{o.addEventListener("click",()=>{le=o.dataset.homePane==="canvas"?"canvas":"list",de(),e.querySelector(`[data-home-pane="${le}"]`)?.focus({preventScroll:!0})})}),e.querySelectorAll("[data-hud-tab]").forEach(o=>{o.addEventListener("click",()=>{v=o.dataset.hudTab,A="",de(),e.querySelector(`[data-hud-tab="${v}"]`)?.focus({preventScroll:!0})})}),e.querySelector("[data-clear-directory]")?.addEventListener("click",()=>{A="",de(),e.querySelector('[data-role="search"]')?.focus()}),e.querySelector('[data-role="search"]')?.addEventListener("input",o=>{A=o.currentTarget.value,_e()}),e.querySelector('[data-role="category"]')?.addEventListener("change",o=>{se=o.currentTarget.value,de()}),e.querySelectorAll("[data-filter-zone]").forEach(o=>{o.addEventListener("click",s=>{s.stopPropagation(),X=o.dataset.filterZone??"all",de()})});for(const o of["data-select-device","data-pin-device","data-locate-device"])e.querySelectorAll("["+o+"]").forEach(s=>{s.addEventListener("click",c=>{const r=s.getAttribute(o);!r||!O.some(b=>b.id===r)||(c.stopPropagation(),te={attribute:o,value:r,pane:o==="data-pin-device"?"canvas":"list",scrollTop:e.querySelector(".pacom-list")?.scrollTop??0},W=r,ee=!0,le="canvas",j=!1,V=!1,de(),e.querySelector('[data-role="close-drawer"]')?.focus({preventScroll:!0}))})});e.querySelectorAll("[data-check-device]").forEach(o=>{o.addEventListener("change",()=>{const s=o.dataset.checkDevice;s&&(o.checked?ue.add(s):ue.delete(s),de(),[...e.querySelectorAll("[data-check-device]")].find(c=>c.dataset.checkDevice===s)?.focus({preventScroll:!0}))})}),e.querySelector('[data-role="close-drawer"]')?.addEventListener("click",gt),e.querySelectorAll("[data-drawer-tab]").forEach(o=>{o.addEventListener("click",()=>{E=o.dataset.drawerTab??"control",D="",de()})}),e.querySelectorAll("[data-drawer-doc-id]").forEach(o=>{o.addEventListener("click",async()=>{const s=o.dataset.drawerDocId??"",c=o.dataset.drawerDocName??"未命名文档";let r=o.dataset.drawerDocUrl??"";try{if(s&&t.getFloorDocContent){const b=await t.getFloorDocContent(s);b?.fileUrl&&(r=b.fileUrl)}r?(typeof window.open=="function"&&window.open(r,"_blank","noopener,noreferrer"),D=`已打开「${c}」。`):D=`文档「${c}」暂未关联可访问文件。`}catch(b){D=`文档「${c}」读取失败：${b instanceof Error?b.message:String(b)}`}de()})}),e.querySelectorAll("[data-briefing-period]").forEach(o=>{o.addEventListener("click",()=>{pe=o.dataset.briefingPeriod??"today",de()})}),e.querySelectorAll("[data-go-alarm-id]").forEach(o=>{o.addEventListener("click",()=>{const s=o.dataset.goAlarmId??"";window.location.hash=s?`#alarms?alarm=${encodeURIComponent(s)}`:"#alarms"})}),e.querySelectorAll("[data-go-wo-id]").forEach(o=>{o.addEventListener("click",()=>{const s=o.dataset.goWoId??"";window.location.hash=s?`#alarms?wo=${encodeURIComponent(s)}`:"#alarms"})}),e.querySelector("[data-release-override]")?.addEventListener("click",o=>{const s=o.currentTarget.dataset.releaseOverride;s&&Ne([s],"device.restore_auto",!0)}),e.querySelectorAll("[data-zone-power]").forEach(o=>{o.addEventListener("click",s=>{s.stopPropagation();const c=o.dataset.zonePower,r=o.dataset.zoneVal==="true";if(!c)return;const b=O.filter(x=>x.logicalZoneId===c&&x.category==="lighting").map(x=>x.id),C=O.filter(x=>x.logicalZoneId===c&&x.category==="hvac").map(x=>x.id);b.length?Ne(b,"lighting.power",r):C.length&&Ne(C,"hvac.power",r)})}),e.querySelectorAll("[data-go-alarms]").forEach(o=>{o.addEventListener("click",()=>{window.location.hash="#alarms"})}),e.querySelectorAll("[data-go-analysis]").forEach(o=>{o.addEventListener("click",()=>{const s=o.dataset.goAnalysis||"energy";window.location.hash=`#analysis?cat=${encodeURIComponent(s)}`})}),e.querySelectorAll("[data-go-timeseries]").forEach(o=>{o.addEventListener("click",()=>{const s=o.dataset.goTimeseries||"";window.location.hash=`#analysis?tab=timeseries&device=${encodeURIComponent(s)}`})}),e.querySelectorAll("[data-toggle-briefing]").forEach(o=>{o.addEventListener("click",s=>{s.stopPropagation(),V=!V,V&&(j=!1),de()})}),e.querySelector("[data-export-briefing]")?.addEventListener("click",()=>{const o=O.filter(R=>R.connectivity==="online").length,s=G.filter(R=>R.status==="active").length,c=ot(o,s),r=[`PACOM Station ${c.periodTitle}（${ut(u)}）`,`生成时间：${new Date().toLocaleString("zh-CN")}`,c.weatherLine,`${c.energyLabel}：${c.energyValue}`,`当前有效测点均温：${c.tempDisplay}`,`设备在线：${c.onlineDisplay}（离线 ${c.offlineCount} 台）`,`待处理告警：${c.alarmDisplay}`,`本次确认人工覆盖：${c.overrideCount} 台 ｜ 未结工单：${c.openWorkOrderCount} 项`].join(`
`),b=new Blob([r],{type:"text/plain;charset=utf-8;"}),C=URL.createObjectURL(b),x=document.createElement("a");x.href=C,x.download=c.filename,x.click(),URL.revokeObjectURL(C)}),e.querySelectorAll("[data-ctrl-cmd]").forEach(o=>{o.addEventListener("click",()=>{if(!W||!o.dataset.ctrlCmd)return;const s=o.dataset.ctrlVal??"",c=s==="true"?!0:s==="false"?!1:Number(s);Ne([W],o.dataset.ctrlCmd,c)})}),e.querySelector("[data-ctrl-slider]")?.addEventListener("change",o=>{const s=o.currentTarget;!W||!s.dataset.ctrlSlider||Ne([W],s.dataset.ctrlSlider,Number(s.value))}),e.querySelectorAll("[data-batch-cmd]").forEach(o=>{o.addEventListener("click",()=>{const s=Array.from(ue),c=o.dataset.batchVal??"",r=c==="true"?!0:c==="false"?!1:c;Ne(s,o.dataset.batchCmd,r)})}),e.querySelectorAll("[data-ack-alarm]").forEach(o=>{o.addEventListener("click",async()=>{if(!o.dataset.ackAlarm||u.level!=="floor"||!h||!G.some(b=>b.id===o.dataset.ackAlarm)||o.disabled)return;o.disabled=!0;const s=u.floorId,c=$e;let r=!1;try{await t.acknowledgeAlarm(o.dataset.ackAlarm,"首页快速确认"),r=!0;const b=await t.listAlarms(s);if(P||c!==$e||u.level!=="floor"||u.floorId!==s)return;Y=b,oe(s),Ce="",z.alarms.delete(s),Se=null,de()}catch(b){if(P||c!==$e)return;r&&(Se=ge(b,"告警列表"),z.alarms.add(s)),Ce=r?"已确认，告警列表刷新失败。":ge(b,"告警确认"),de()}})}),e.querySelectorAll("[data-canvas-layer]").forEach(o=>{o.addEventListener("click",()=>{const s=o.dataset.canvasLayer;s&&(ne=s,de())})}),e.querySelectorAll("[data-zoom]").forEach(o=>{o.addEventListener("click",()=>{const s=o.dataset.zoom;s==="in"?me=Math.min(2.6,Number((me+.2).toFixed(2))):s==="out"?me=Math.max(.6,Number((me-.2).toFixed(2))):(me=1,ke=0,Re=0),Qe()})}),e.querySelector('[data-role="elevation-scrubber"]')?.addEventListener("wheel",o=>{o.preventDefault();const s=u;if(s.level!=="building"&&s.level!=="floor")return;const c=Be(s.buildingId),r=[...B?[{level:"building",projectId:s.projectId,buildingId:s.buildingId}]:[],...c.map(x=>({level:"floor",projectId:s.projectId,buildingId:s.buildingId,floorId:x.id}))],b=r.findIndex(x=>x.level==="building"?s.level==="building":x.level==="floor"&&s.level==="floor"&&x.floorId===s.floorId);if(b<0)return;const C=Math.max(0,Math.min(r.length-1,b+(o.deltaY>0?1:-1)));C!==b&&r[C]&&Xe(r[C])},{passive:!1});const d=e.querySelector('[data-role="canvas-stage"]');if(d&&!xe){let o=!1,s=!1,c=0,r=0,b=0,C=0;d.addEventListener("pointerdown",R=>{R.target?.closest("button, [data-filter-zone], input, select, .pacom-drawer")||(o=!0,s=!1,c=R.clientX,r=R.clientY,b=ke,C=Re,d.classList.add("is-panning"),d.setPointerCapture?.(R.pointerId))}),d.addEventListener("pointermove",R=>{if(!o)return;const M=R.clientX-c,N=R.clientY-r;(Math.abs(M)>3||Math.abs(N)>3)&&(s=!0),ke=b+M,Re=C+N,Qe()});const x=()=>{o&&(o=!1,d.classList.remove("is-panning"),!s&&(j||V)&&(j=!1,V=!1,de()))};d.addEventListener("pointerup",x),d.addEventListener("pointercancel",x),d.addEventListener("wheel",R=>{R.preventDefault();const M=R.deltaY<0?.12:-.12;me=Math.max(.6,Math.min(2.6,Number((me+M).toFixed(2)))),Qe()},{passive:!1}),d.addEventListener("dblclick",R=>{R.target?.closest("button")||(me=1,ke=0,Re=0,Qe())})}else e.querySelector(".pacom-spatial-stage")?.addEventListener("click",o=>{o.target?.closest("button, [data-filter-zone], input, select, .pacom-space-popover, .pacom-briefing-pop")||(j||V)&&(j=!1,V=!1,de())})}const vt=i=>{if(i.key==="Escape")if(j||V){const p=j?"button.pacom-path-trigger":"[data-toggle-briefing]";j=!1,V=!1,de(),e.querySelector(p)?.focus({preventScroll:!0})}else ee&&gt()};return e.addEventListener("keydown",vt),await Xe(u,!0),()=>{P=!0,q.disconnect(),$e+=1,g&&(g(),g=null),e.removeEventListener("keydown",vt)}}export{qt as $,Pa as A,un as B,Ga as C,cn as D,We as E,fn as F,dt as G,Za as H,Ya as I,vn as J,gn as K,an as L,nn as M,Ka as N,rn as O,_a as P,tn as Q,dn as R,xa as S,pn as T,ln as U,on as V,ia as W,wa as X,zt as Y,sn as Z,Qa as _,rt as a,ja as a0,Xa as a1,$t as a2,en as a3,Ja as a4,Ia as a5,Ra as a6,Ge as b,Lt as c,re as d,Xt as e,Ke as f,ct as g,k as h,Mt as i,Ha as j,Va as k,mn as l,Wa as m,Ea as n,Ma as o,Na as p,Ta as q,Oa as r,xt as s,Ua as t,ta as u,it as v,Oe as w,Ze as x,Da as y,hn as z};
