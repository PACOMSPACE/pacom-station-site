import{P as hl,j as Ei,R as Po,n as kn,e as Gn,h as jr,B as Xt,k as Er,M as go,z as Lr,a as Os,b as Cr,g as qr}from"./contracts-BmByTsdO.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const i of r.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&o(i)}).observe(document,{childList:!0,subtree:!0});function a(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function o(s){if(s.ep)return;s.ep=!0;const r=a(s);fetch(s.href,r)}})();const Ns={"sms-login":"短信登录尚未接通，请使用密码登录。","password-reset":"找回密码尚未接通。","register-join":"申请加入机构尚未接通。","org-application":"申请开通机构尚未接通。",invitation:"邀请加入尚未接通。"},Ar="密码登录尚未接通。",Mr=[["password-email","电子邮箱"],["password-phone","手机号码"],["password-username","用户名"]];function Fr(e){const t=Mr.filter(([a])=>e.has(a)).map(([,a])=>a);return t.length<=1?t[0]:t.slice(0,-1).join("、")+"或"+t.at(-1)}const _r=new Set(hl.filter(e=>e!=="password-username"));function Dd(e){const t=e.get("X-PACOM-Auth-Capabilities");if(t===null)return e.get("X-PACOM-Auth-Profile")==="cloud-password"?new Set(["password-email","password-username"]):_r;const a=new Set(t.split(",").map(o=>o.trim()));return new Set(hl.filter(o=>a.has(o)))}let Us;function zd(e){Us=e}const oa={get persistent(){return Us?.persistent??globalThis.localStorage},get tab(){return Us?.tab??globalThis.sessionStorage}};function Ka(e,t,a){const o=e.floors.find(r=>r.id===a),s=o&&e.buildings.find(r=>r.id===o.buildingId);return!!s&&!t.allowedZoneIds?.length&&t.allowedFloorIds.includes(a)&&t.allowedBuildingIds.includes(s.id)&&t.allowedProjectIds.includes(s.projectId)}function yl(e){const t=e.filter(a=>a.hardwareBinding).length;return t?`仍有 ${e.length} 台登记设备，其中 ${t} 台已绑定。请先解绑，再移除登记设备。`:e.length?`仍有 ${e.length} 台登记设备，移除设备后可删除。`:""}function ga(e){const t=typeof e=="object"&&e!==null&&"status"in e?e.status:void 0,a=typeof e=="object"&&e!==null&&"code"in e?String(e.code??""):"",o=e instanceof Error?e.message:String(e),s=o.replace(/^\s*(?:400|401|403|404|409|500)\s+[A-Z_]+:\s*/i,"").trim()||o;return typeof t=="number"?{status:t===403?"forbidden":"error",detail:s}:{status:a.toUpperCase()==="FORBIDDEN"||/^403\b|\bFORBIDDEN\b|无权/i.test(o)?"forbidden":"error",detail:s}}function ka(e,t,a){const o=a.allowedZoneIds?.length?new Set(a.allowedZoneIds):null;return e.filter(s=>!(s.floorId!==t||o&&(!s.logicalZoneId||!o.has(s.logicalZoneId))))}function ei(e,t,a,o,s){if(!t.allowedFloorIds.includes(e))return{alarms:[],orders:[]};const r=!!t.allowedZoneIds?.length,i=new Set(ka(a,e,t).map(f=>f.id)),p=o.filter(f=>f.floorId===e&&(!r||i.has(f.deviceId))),v=new Set(p.map(f=>f.id));return{alarms:p,orders:s.filter(f=>f.floorId===e&&(!r||(f.deviceId?i.has(f.deviceId):!!(f.alarmId&&v.has(f.alarmId)))))}}function Na(e,t){const a=e.projects.filter(f=>t.allowedProjectIds.includes(f.id)),o=new Set(a.map(f=>f.id)),s=e.buildings.filter(f=>o.has(f.projectId)&&t.allowedBuildingIds.includes(f.id)),r=new Set(s.map(f=>f.id)),i=e.floors.filter(f=>r.has(f.buildingId)&&t.allowedFloorIds.includes(f.id)),p=new Set(i.map(f=>f.id)),v=e.zones.filter(f=>p.has(f.floorId)&&(!t.allowedZoneIds?.length||t.allowedZoneIds.includes(f.id)));return{projects:a,buildings:s,floors:i,zones:v}}function n(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}const Dr={"building-2":'<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>',"chart-column":'<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',"triangle-alert":'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',sparkles:'<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/>',"settings-2":'<path d="M20 7h-9"/><path d="M14 17H5"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/>',network:'<rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',"chevrons-up-down":'<path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',"chevron-left":'<path d="m15 18-6-6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',plus:'<path d="M5 12h14"/><path d="M12 5v14"/>',minus:'<path d="M5 12h14"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',"refresh-cw":'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',"arrow-left":'<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',star:'<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',check:'<path d="M20 6 9 17l-5-5"/>',menu:'<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',settings:'<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',"log-out":'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>',"panel-left":'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/>',"layout-dashboard":'<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',layers:'<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',"map-pin":'<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',list:'<path d="M3 12h.01"/><path d="M3 18h.01"/><path d="M3 6h.01"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M8 6h13"/>',"folder-kanban":'<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/><path d="M8 10v4"/><path d="M12 10v2"/><path d="M16 10v6"/>',waypoints:'<circle cx="12" cy="4.5" r="2.5"/><path d="m10.2 6.3-3.9 3.9"/><circle cx="4.5" cy="12" r="2.5"/><path d="M7 12h10"/><circle cx="19.5" cy="12" r="2.5"/><path d="m13.8 17.7 3.9-3.9"/><circle cx="12" cy="19.5" r="2.5"/>',plug:'<path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/>',calendar:'<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',zap:'<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',"shield-check":'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',"key-round":'<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',"more-horizontal":'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',pencil:'<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',"trash-2":'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>',upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',"clipboard-check":'<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>'};function zr(e){return e>=20?"1.5":e>=16?"1.75":e>=14?"2":"2.25"}function Ce(e,t=16,a=""){const o=zr(t);return`<svg${a?` class="${a}"`:""} width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${o}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;">${Dr[e]}</svg>`}const ps="pacom.web.spaceScope.v1";function Tr(){try{if(oa.tab){const e=oa.tab.getItem(ps);if(e){const t=JSON.parse(e);if(t&&typeof t=="object"&&"level"in t)return t}}}catch{}return{level:"all-projects"}}let os;function on(){return os??=Tr()}function an(e){os=e;try{oa.tab&&oa.tab.setItem(ps,JSON.stringify(e))}catch{}return os}function Rr(){try{return!!oa.tab.getItem(ps)}catch{return!1}}function Li(){os={level:"all-projects"};try{oa.tab&&oa.tab.removeItem(ps)}catch{}}function Ci(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面"))return 999;const a=t.match(/(-?\d+)/);if(!a)return 0;const o=Number(a[1]);return t.startsWith("B")?-Math.abs(o):o}function $l(e){if(e==="all")return{level:"all-projects"};const t=e.split(":");return t[0]==="project"&&t[1]?{level:"project",projectId:t[1]}:t[0]==="building"&&t[1]&&t[2]?{level:"building",projectId:t[1],buildingId:t[2]}:t[0]==="floor"&&t[1]&&t[2]&&t[3]?{level:"floor",projectId:t[1],buildingId:t[2],floorId:t[3]}:{level:"all-projects"}}function ca(e){switch(e.level){case"all-projects":return"all";case"project":return"project:"+e.projectId;case"building":return["building",e.projectId,e.buildingId].join(":");case"floor":return["floor",e.projectId,e.buildingId,e.floorId].join(":")}}function Br(e){const t=Na(e.tree,e.session.scope),a=e.maxGranularity??"floor",o=t.projects.map(g=>({key:"project:"+g.id,names:[g.name],level:"project"})),s=new Map(t.projects.map(g=>[g.id,g.name])),r=new Map(t.buildings.map(g=>[g.id,{key:["building",g.projectId,g.id].join(":"),names:[s.get(g.projectId),g.name],parent:"project:"+g.projectId,level:"building"}])),i=new Set(e.alarmFloorIds),p=a==="floor"?[...t.floors].sort((g,k)=>Ci(k.name)-Ci(g.name)).map(g=>{const k=r.get(g.buildingId);return{key:"floor:"+k.key.slice(9)+":"+g.id,names:[...k.names,g.name],parent:k.key,level:"floor",alarm:i.has(g.id)}}):[],v={key:"all",level:"all",names:["全部项目"]},f=[v,...o,...a==="project"?[]:r.values(),...p],c=new Map(f.map(g=>[g.key,g])),u=e.scope??on();let y=ca(u);return a==="project"&&u.level!=="all-projects"&&(y="project:"+u.projectId),a==="building"&&u.level==="floor"&&(y=["building",u.projectId,u.buildingId].join(":")),{choices:f,byKey:c,selected:c.get(y)??v,granularity:a,projectCount:o.length}}function Pr(e){const t=e.selected,a=t.parent?e.byKey.get(t.parent):void 0,o=t.level==="project"?t.key:t.level==="building"?t.parent:a?.parent,s=t.level==="building"?t.key:t.level==="floor"?t.parent:"";return{project:o||e.choices.find(r=>r.level==="project")?.key||"",building:s||e.choices.find(r=>r.level==="building"&&r.parent===(o||e.choices[1]?.key))?.key||"",column:t.level==="all"?"project":t.level,query:""}}function wl(e,t){const{choices:a,selected:o,granularity:s,byKey:r}=e;function i(g,k=!1,x=g.names.at(-1),b=""){const m=g.key===o.key&&!k,$=k&&(t.building===g.key||t.project===g.key);return`<button type="button" class="pacom-space-pop-item${m?" is-active":""}" ${k?"data-space-browse":"data-global-space-pick"}="${n(g.key)}"
      ${k?'aria-label="'+n("浏览"+x+"下级空间")+'"':'aria-current="'+m+'"'} ${$?'data-preview="true"':""}>
      <span class="pacom-space-choice-copy"><span>${n(x)}${g.alarm?'<i class="pacom-elev-dot" aria-label="有告警"></i>':""}</span>${b?"<small>"+n(b)+"</small>":""}</span>
      ${m?Ce("check",16):k?Ce("chevron-right",16):""}</button>`}const p=g=>g.normalize("NFKC").toLowerCase().trim(),v=p(t.query).split(/[\s/|｜]+/u).filter(Boolean);if(v.length){const g=a.filter(x=>v.every(b=>p(x.names.join(" ")).includes(b))),k=x=>v.includes(p(x.names.at(-1)))?0:1;return g.sort((x,b)=>k(x)-k(b)),`<div class="pacom-space-pop-col" data-search-results><span class="pacom-space-pop-label" role="status">${g.length?g.length+" 个结果":s==="project"?"未找到匹配项目":"未找到匹配空间"}</span>
      ${g.map(x=>i(x,!1,x.names.at(-1),x.names.slice(0,-1).join(" / "))).join("")}
      ${g.length?"":'<button type="button" class="pacom-btn" data-clear-space-search>清除搜索</button>'}</div>`}function f(g,k,x,b){return`<div class="pacom-space-pop-col" data-space-column="${g}" ${t.column===g?"data-shown":""}>
      ${b?`<button type="button" class="pacom-space-back" data-space-back="${b}" aria-label="返回上一级">${Ce("chevron-left",14)} 返回</button>`:""}
      <span class="pacom-space-pop-label" role="heading" aria-level="2">${n(k)}</span>${x}</div>`}const c=a[0],u=[f("project","项目",i(c)+a.filter(g=>g.level==="project").map(g=>i(g,s!=="project")).join(""))],y=r.get(t.project);if(y&&s!=="project"){const g=a.filter(x=>x.level==="building"&&x.parent===y.key);u.push(f("building",y.names[0]+" / 楼宇",i(y,!1,"选择整个项目")+g.map(x=>i(x,s==="floor")).join(""),"project"));const k=r.get(t.building);s==="floor"&&k?.parent===y.key&&u.push(f("floor",k.names.at(-1)+" / 楼层",i(k,!1,"选择整栋")+a.filter(x=>x.parent===k.key).map(x=>i(x)).join(""),"building"))}return u.join("")}function Or(e,t,a){if(!t.projectCount)return"";const o=t.selected.names,s=o.join(" / "),r=o.map((p,v)=>v<o.length-1?`<span class="pacom-path-muted">${n(p)}</span>`:n(p)).join(" ｜ "),i=t.granularity==="project"?"搜索项目":t.granularity==="building"?"搜索项目或楼宇":"搜索项目、楼宇或楼层";return`${e.placement==="content"?"":'<span class="pacom-title-slash" aria-hidden="true">/</span>'}
    <div class="pacom-path-wrap" data-role="global-space-wrap">
      <button type="button" class="pacom-path-trigger" data-global-space-toggle="1" aria-expanded="${e.isOpen}" aria-haspopup="dialog" aria-label="查看范围，${n(s)}" title="${n(s)}">
        <span>${r}</span>${Ce("chevron-down",16)}</button>
      ${e.isOpen?`<div popover="manual" class="pacom-space-popover pacom-path-popover" role="dialog" aria-label="${t.granularity==="project"?"切换项目":"切换空间"}" data-role="global-space-pop">
        <div class="pacom-space-pop-head">${Ce("search",16)}<input name="globalSpaceSearch" autocomplete="off" data-global-space-search aria-label="${i}" placeholder="${i}" value="${n(a.query)}">
          <button type="button" class="pacom-space-close" data-close-space aria-label="关闭">${Ce("x",16)}</button></div>
        <div class="pacom-space-pop-cols">${wl(t,a)}</div></div>`:""}
    </div>`}function Yn(){let e,t,a=!1,o=!1,s=!1,r,i,p="",v;const f=new Map;let c,u=!1,y;return{deferWhileComposing(g){return!u||!i?.isConnected?!1:(y=g,!0)},render(g){c?.abort(),r=void 0,u=!1,y=void 0;const k=typeof document>"u"?null:document.activeElement,x=a&&g.isOpen?i:void 0;if(f.clear(),x?.querySelectorAll(".pacom-space-pop-col").forEach(b=>f.set(b.dataset.spaceColumn??"results",b.scrollTop)),p="",k&&x?.contains(k)){const b=["data-global-space-pick","data-space-browse","data-space-back","data-close-space","data-clear-space-search","data-global-space-search"].find(m=>k.hasAttribute(m));p=b?"["+b+'="'+CSS.escape(k.getAttribute(b)??"")+'"]':"[data-global-space-search]"}return i=void 0,v=a&&g.isOpen&&typeof HTMLInputElement<"u"&&k instanceof HTMLInputElement&&k.hasAttribute("data-global-space-search")?[k.selectionStart??0,k.selectionEnd??0]:void 0,e=Br(g),(!a||!g.isOpen)&&(t=Pr(e)),a=g.isOpen,Or(g,e,t)},bind(g,k){const x=g.querySelector("button.pacom-path-trigger");o&&x&&(x.focus({preventScroll:!0}),o=!1),x?.addEventListener("click",Y=>{Y.stopPropagation(),s=Y.detail===0,k.onToggle()});function b(Y){const re=Y.dataset.globalSpacePick;!re||!e?.byKey.has(re)||(o=a,r?.(!0),k.onPick(an($l(re))))}function m(Y){Y.querySelectorAll("[data-global-space-pick]").forEach(re=>{re.addEventListener("click",D=>{D.stopPropagation(),b(re)})})}if(m(g),!a||!x)return;const $=g.querySelector('[data-role="global-space-pop"]'),q=$?.querySelector("[data-global-space-search]"),te=$?.querySelector(".pacom-space-pop-cols");if(!$||!q||!te)return;i=$,$.toggleAttribute("data-keyboard-focus",s),c=new AbortController;const{signal:de}=c;function ne(){u=!1;const Y=y;y=void 0,Y&&queueMicrotask(()=>{g.isConnected&&Y()})}function oe(Y=!1){de.aborted||(c?.abort(),r=void 0,a=!1,i=void 0,k.onDismiss(),ne(),$.remove(),x.setAttribute("aria-expanded","false"),Y&&x.focus({preventScroll:!0}))}r=oe,$.addEventListener("pointerdown",()=>{s=!1,$.removeAttribute("data-keyboard-focus")});function le(){const Y=x.getBoundingClientRect(),re=window.visualViewport,D=re?.width??innerWidth,E=re?.height??innerHeight,T=re?.offsetLeft??0,B=re?.offsetTop??0;if(Y.bottom<=B||Y.top>=B+E||Y.right<=T||Y.left>=T+D){oe();return}const K=Math.min(D-16,e.granularity==="floor"?640:e.granularity==="building"?480:Math.max(280,Y.width)),ue=B+E-Y.bottom-14,Le=Y.top-B-14,tt=ue<220&&Le>ue,Q=Math.max(0,tt?Le:ue);$.toggleAttribute("data-narrow",K<520),$.style.width=K+"px",$.style.maxHeight=Q+"px",$.style.left=Math.max(T+8,Math.min(Y.left,T+D-K-8))+"px",$.style.top=(tt?Y.top-6-$.offsetHeight:Y.bottom+6)+"px"}function G(Y=!1){te.innerHTML=wl(e,t),m(te),le(),Y&&te.querySelector("[data-shown] .pacom-space-pop-item")?.focus()}$.showPopover?.(),le();const ae=te.querySelector("[aria-current=true]"),fe=ae?.closest(".pacom-space-pop-col");!f.size&&ae&&fe&&ae.getClientRects().length&&(fe.scrollTop+=Math.max(0,ae.getBoundingClientRect().bottom-fe.getBoundingClientRect().bottom)),te.querySelectorAll(".pacom-space-pop-col").forEach(Y=>{const re=f.get(Y.dataset.spaceColumn??"results");re!==void 0&&(Y.scrollTop=re)}),p&&($.querySelector(p)??q).focus({preventScroll:!0}),v&&q.setSelectionRange(...v);function qe(){!u&&t.query!==q.value&&(t.query=q.value,G())}q.addEventListener("compositionstart",()=>{u=!0}),q.addEventListener("compositionend",()=>{ne(),qe()}),q.addEventListener("input",qe),$.addEventListener("click",Y=>{Y.stopPropagation();const re=Y.target.closest("button");if(!re)return;if(re.hasAttribute("data-close-space"))return oe(!0);if(re.hasAttribute("data-clear-space-search")){q.value=t.query="",G(),q.focus();return}const D=re.dataset.spaceBack;if(D==="project"||D==="building"){t.column=D,G(!0);return}const E=e.byKey.get(re.dataset.spaceBrowse??"");if(E?.level==="project")t.project=E.key,t.building=e.choices.find(T=>T.parent===E.key)?.key??"",t.column="building";else if(E?.level==="building")t.building=E.key,t.column="floor";else return;G(!0)}),$.addEventListener("keydown",Y=>{if(["Tab","ArrowDown","ArrowUp","Home","End"].includes(Y.key)&&(s=!0,$.setAttribute("data-keyboard-focus","")),Y.isComposing||Y.keyCode===229)return;if(Y.key==="Escape"){Y.preventDefault(),Y.stopPropagation(),oe(!0);return}if(!["ArrowDown","ArrowUp","Home","End"].includes(Y.key)||Y.target===q&&["Home","End"].includes(Y.key))return;const D=[...(Y.target.closest(".pacom-space-pop-col")??te).querySelectorAll(".pacom-space-pop-item")].filter(K=>K.getClientRects().length);if(!D.length)return;Y.preventDefault();const E=D.indexOf(document.activeElement),T=D.length-1,B=Y.key==="Home"?0:Y.key==="End"?T:Y.key==="ArrowDown"?Math.min(T,E+1):E<0?T:Math.max(0,E-1);D[B]?.focus()});const ve=Y=>{Y.target instanceof Node&&!$.contains(Y.target)&&!x.contains(Y.target)&&oe()};document.addEventListener("focusin",ve,{signal:de}),document.addEventListener("pointerdown",ve,{capture:!0,signal:de}),window.addEventListener("resize",le,{signal:de}),window.visualViewport?.addEventListener("resize",le,{signal:de}),window.visualViewport?.addEventListener("scroll",le,{signal:de}),document.addEventListener("scroll",Y=>{$.contains(Y.target)||le()},{capture:!0,signal:de});const je=new IntersectionObserver(Y=>{Y.some(re=>!re.isIntersecting)&&oe()});je.observe(x);const Oe=new MutationObserver(()=>{$.isConnected||c?.abort()});Oe.observe(g.ownerDocument.body,{childList:!0,subtree:!0}),de.addEventListener("abort",()=>{Oe.disconnect(),je.disconnect()},{once:!0})}}}function Nr(e){const t=new Map,a=2e3,o=()=>t.clear(),s=(i,p)=>{const v=t.get(i);if(v&&v.expiresAt>Date.now())return v.promise;const f={promise:p(),expiresAt:1/0};return t.set(i,f),f.promise.then(()=>{f.expiresAt=Date.now()+a},()=>{t.get(i)===f&&t.delete(i)}),f.promise};return{adapter:new Proxy(e,{get(i,p,v){if(p==="subscribeFloorEvents")return(c,u,y,g)=>i.subscribeFloorEvents(c,k=>((k.type==="telemetry.updated"||k.type==="device.connectivity")&&t.delete(`getFloorDevices:${c}`),k.type==="alarm.changed"&&(t.delete(`listAlarms:${c}`),t.delete(`listWorkOrders:${c}`)),u(k)),()=>{t.delete(`getFloorDevices:${c}`),t.delete(`listAlarms:${c}`),t.delete(`listWorkOrders:${c}`),y?.()},g);if(p==="getSpatialTree")return()=>s("getSpatialTree",()=>i.getSpatialTree());if(p==="getFloorDevices")return c=>s(`getFloorDevices:${c}`,()=>i.getFloorDevices(c));if(p==="listAlarms")return c=>s(`listAlarms:${c}`,()=>i.listAlarms(c));if(p==="listWorkOrders")return c=>s(`listWorkOrders:${c}`,()=>i.listWorkOrders(c));const f=Reflect.get(i,p,v);if(typeof f=="function"){const c=String(p),u=c.startsWith("get")||c.startsWith("list")||c.startsWith("subscribe")||c.startsWith("preview");return(...y)=>{u||o();const g=f.apply(i,y);return!u&&g instanceof Promise?g.finally(o):g}}return f}}),clear:o}}const wo=new WeakMap;function ss(e,t){const a=document.activeElement,o=a&&wo.get(a);return!o||!e.contains(a)?!1:(o.redraw=t,!0)}function Sl(e){const t=wo.get(e);wo.delete(e),t?.redraw&&queueMicrotask(()=>{e.isConnected&&t.redraw?.()})}function Ur(e){if(e){e.addEventListener("pointerdown",()=>{wo.set(e,{})});for(const t of["pointerup","pointercancel","lostpointercapture","blur"])e.addEventListener(t,()=>{setTimeout(()=>Sl(e),0)})}}function Pa(e,t){if(!e)return;let a=!1,o;const s=r=>{a||r.isComposing||o===e.value||(o=e.value,t(r))};e.addEventListener("compositionstart",()=>{a=!0,wo.set(e,{})}),e.addEventListener("compositionend",r=>{a=!1,Sl(e),s(r)}),e.addEventListener("input",s)}const xl=".pacom-tabs, .au-mode-seg, .dep-rail-list, .pacom-dock-modes",Vr=[[0,0],[40,.0859],[50,.1482],[60,.2198],[70,.3395],[80,.4408],[90,.5707],[100,.6652],[110,.7499],[120,.7996],[140,.872],[160,.9095],[180,.9364],[220,.9684],[280,.9916],[365,1]],qi=365,Hr=':scope > button:is([aria-selected="true"],[aria-pressed="true"])';function kl(e,t){const a=e.getBoundingClientRect(),o=t.getBoundingClientRect();return{x:a.left-o.left+t.scrollLeft,y:a.top-o.top+t.scrollTop,width:a.width,height:a.height}}function is(e){return e.id||JSON.stringify(e.dataset)}function Il(e){const t=new Map;for(const a of e.querySelectorAll(xl)){const o=a.getAttribute("aria-label"),s=a.querySelector(":scope > button > .pacom-pill-surface");if(!o||!s)continue;const r=document.activeElement;t.set(o,{surface:s,button:is(s.parentElement),bounds:kl(s,a),focused:r instanceof HTMLButtonElement&&r.parentElement===a?is(r):void 0,scrollLeft:a.scrollLeft})}return t}function Kn(e,t=Il(e)){for(const a of e.querySelectorAll(xl)){const o=a.querySelector(Hr);if(!o)continue;const s=t.get(a.getAttribute("aria-label")??""),r=s?.surface??document.createElement("span");if(r.className="pacom-pill-surface",r.setAttribute("aria-hidden","true"),r.parentElement!==o&&o.prepend(r),s&&a.getAttribute("role")==="group"&&(a.scrollLeft=s.scrollLeft,s.focused&&[...a.querySelectorAll(":scope > button")].find(g=>is(g)===s.focused)?.focus({preventScroll:!0})),!s||s.button===is(o))continue;r.getAnimations?.().forEach(y=>y.cancel());const i=s.bounds,p=kl(r,a);if(!i.width||!p.width||!r.animate||window.matchMedia("(prefers-reduced-motion: reduce)").matches)continue;const v=i.x-p.x,f=i.y-p.y,c=p.width-i.width-v,u=p.height-i.height-f;r.animate(Vr.map(([y,g])=>({offset:y/qi,left:v*(1-g)+"px",right:c*(1-g)+"px",top:f*(1-g)+"px",bottom:u*(1-g)+"px"})),{duration:qi,composite:"add"})}}typeof customElements<"u"&&!customElements.get("pacom-workspace-body")&&customElements.define("pacom-workspace-body",class extends HTMLElement{resize;frame=0;wide=[];main;connectedCallback(){const e=this.querySelector("main");if(!e||typeof ResizeObserver>"u")return;this.main=e;const t=[...e.querySelectorAll(".pacom-table-wrap > table.pacom-table")].filter(o=>o.tHead);if(!t.length)return;const a=()=>{this.wide=[];for(const o of t){const s=o.parentElement,r=o.getBoundingClientRect().width>s.clientWidth+.5;if(s.dataset.tableWidth=r?"wide":"fit",r){const i=o.closest(".pacom-subnav-main"),p=i&&getComputedStyle(i).overflowY==="auto"?i:e;this.wide.push({table:o,pane:p})}else o.tHead.style.removeProperty("--table-head-shift")}this.positionHeads()};this.resize=new ResizeObserver(a);for(const o of t)this.resize.observe(o),this.resize.observe(o.parentElement);this.resize.observe(e),a(),e.addEventListener("scroll",this.onScroll,{capture:!0,passive:!0})}positionHeads(){const e=this.main.getBoundingClientRect().top+this.main.clientTop;for(const{table:t,pane:a}of this.wide){const o=t.getBoundingClientRect(),s=t.tHead,r=Math.max(e,a.getBoundingClientRect().top+a.clientTop),i=Math.max(0,Math.min(r-o.top,o.height-s.offsetHeight));s.style.setProperty("--table-head-shift",i+"px")}}onScroll=e=>{this.frame||!this.wide.length||e.target!==this.main&&!this.wide.some(({pane:t})=>t===e.target)||(this.frame=requestAnimationFrame(()=>{this.frame=0,this.positionHeads()}))};disconnectedCallback(){this.resize?.disconnect(),this.main?.removeEventListener("scroll",this.onScroll,!0),cancelAnimationFrame(this.frame)}});const Ai=".pacom-home-directory-body, .pacom-subnav-main, .pacom-subnav-layout .pacom-left-pane > .pacom-list, .pacom-table-wrap";function Mi(e){if(e.dataset.scrollPane)return e.dataset.scrollPane;const t=e.querySelector(":scope > table > thead");return t?"table:"+t.textContent?.trim():e.className}function Wr(e,t){if(!e||e.dataset.scrollKey!==t)return;const a=e.scrollTop,o=new Map;for(const s of e.querySelectorAll(Ai))(s.scrollLeft||s.scrollTop)&&o.set(Mi(s),{top:s.scrollTop,left:s.scrollLeft});return s=>{for(const r of s.querySelectorAll(Ai)){const i=o.get(Mi(r));i&&r.scrollTo(i)}s.scrollTop=a}}const xa={home:"首页",analysis:"数据分析",alarms:"告警工单",scenes:"场景",settings:"运行设置",deployment:"系统部署",account:"机构与账户"};function La(e,t,a){const o=xa[t],s=JSON.stringify(a.scrollContext??[]),r=Wr(e.querySelector(`#${t}-content`),s),i=e.querySelector(`#${t}-content`)?Il(e):new Map,p=document.activeElement,v=p?.closest('[role="tablist"]'),f=v&&e.contains(v)?{label:v.getAttribute("aria-label"),index:[...v.querySelectorAll(jl)].indexOf(p)}:void 0,c=p?.closest(".pacom-unified-rail button[aria-current]")&&e.contains(p),u=t==="deployment"?"部署正文":o+"正文";e.innerHTML=`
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
          <main id="${t}-content" class="pacom-workspace-content" tabindex="-1" aria-label="${u}">
            ${a.menu?a.body:`<div class="pacom-page-layout">${a.body}</div>`}
          </main>
        </pacom-workspace-body>
        ${a.dock??""}
      </div>
    </div>
    ${a.dialogs??""}`;const y=e.querySelector(`#${t}-content`);y&&(y.dataset.scrollKey=s,r?.(y)),Zr(e,f),Kn(e,i);const g=e.querySelector(".pacom-unified-rail"),k=g?.querySelector('[aria-current="true"]');g?.addEventListener("focusin",x=>{x.target instanceof HTMLElement&&ls(g,x.target,!0)}),g&&k&&(c&&k.focus({preventScroll:!0}),ls(g,k,!0)),e.querySelector(".pacom-header-meta")?.dispatchEvent(new Event("pacom-workspace-header",{bubbles:!0}))}function ls(e,t,a=!1){const o=e.scrollWidth>e.clientWidth,s=a&&e.scrollHeight>e.clientHeight;if(!o&&!s)return;const r=e.getBoundingClientRect(),i=t.getBoundingClientRect(),p=a?parseFloat(getComputedStyle(e).paddingLeft):0,v=(f,c,u,y)=>f<u?f-u:Math.max(0,c-y);if(o){const f=r.left+e.clientLeft;e.scrollLeft+=v(i.left,i.right,f+p,f+e.clientWidth-p)}if(s){const f=r.top+e.clientTop;e.scrollTop+=v(i.top,i.bottom,f+p,f+e.clientHeight-p)}}const jl='button[role="tab"]:not(:disabled)';function Zr(e,t){for(const a of e.querySelectorAll('[role="tablist"]')){const o=[...a.querySelectorAll(jl)],s=v=>o.forEach(f=>{f.tabIndex=f===v?0:-1}),r=o.find(v=>v.getAttribute("aria-selected")==="true")??o[0],i=t&&t.index>=0&&t.label===a.getAttribute("aria-label"),p=i&&o[t.index]||r;s(p),p&&(i&&p.focus({preventScroll:!0}),ls(a,p)),a.addEventListener("focusout",v=>{(!(v.relatedTarget instanceof Node)||!a.contains(v.relatedTarget))&&s(o.find(f=>f.getAttribute("aria-selected")==="true")??r)}),a.addEventListener("keydown",v=>{const f=o.indexOf(v.target);if(f<0||v.altKey||v.ctrlKey||v.metaKey)return;let c;switch(v.key){case"ArrowLeft":c=(f+o.length-1)%o.length;break;case"ArrowRight":c=(f+1)%o.length;break;case"Home":c=0;break;case"End":c=o.length-1;break;default:return}v.preventDefault(),s(o[c]);const u=o[c];u&&(u.focus({preventScroll:!0}),ls(a,u))})}}const As=["org_admin","project_admin","operator","space_user"],Gr=[{module:"首页与设备控制",org_admin:{text:"机构全范围读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"授权范围读写",tone:"online"},space_user:{text:"授权空间可控",tone:"online"}},{module:"数据分析与报表导出",org_admin:{text:"查看与导出",tone:"online"},project_admin:{text:"查看与导出",tone:"online"},operator:{text:"查看与导出",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"告警工单与运维工单",org_admin:{text:"处置与派单",tone:"online"},project_admin:{text:"处置与派单",tone:"online"},operator:{text:"处置与派单",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"场景与快捷场景",org_admin:{text:"编排与执行",tone:"online"},project_admin:{text:"编排与执行",tone:"online"},operator:{text:"执行与编排",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"运行设置（日历/能耗/保护）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"系统部署（项目/设备/拓扑）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"成员管理与限时提权审批",org_admin:{text:"机构级管理与审批",tone:"accent"},project_admin:{text:"项目内管理与审批",tone:"accent"},operator:{text:"仅查看本人提权",tone:"neutral"},space_user:{text:"不可见",tone:"neutral"}},{module:"安全与操作审计日志（SR 6.1）",org_admin:{text:"只读查阅（防篡改）",tone:"accent"},project_admin:{text:"只读查阅（防篡改）",tone:"accent"},operator:{text:"无权访问",tone:"neutral"},space_user:{text:"无权访问",tone:"neutral"}}];function ct(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function Ms(e){return e?e.slice(0,16).replace("T"," "):"—"}function Oo(e){return e==="deployment"?"系统部署":"运行设置"}async function Kr(e,t,a,o,s){const r=a.scope.canManageMembers,i=a.scope.canGrantOverride,p=a.scope.canViewAuditLogs,v=i||a.role==="operator",f=a.scope.deploymentAccess==="project-directory",c=!f&&a.role!=="space_user";let u="profile";const y=t.mode==="live";let g=[],k=[],x=[],b={state:"loaded"},m={state:"loaded"},$={state:"loaded"};function q(Fe,X){const{status:F,detail:me}=ga(Fe);return F==="forbidden"?{state:"forbidden",message:`无权查看${X}（403）`}:{state:"error",message:`${X}加载失败：${me}`}}let te="",de="all",ne="all",oe="all",le=!1,G=!1,ae="",fe=a.displayName,qe=a.role==="org_admin"?"机构负责人":a.role==="project_admin"?"项目负责人":a.role==="operator"?"运行值守工程师":"园区空间用户",ve=y?"":"138-0013-8072",je="",Oe="";const Y={profile:{label:"个人资料",icon:"user",subtitle:"管理个人联系信息、查看当前角色与空间授权范围，以及本人正在生效的临时提权。"},members:{label:"成员管理",icon:"users",subtitle:"严格落实唯一账号与独立认证（SR 1.1），按 4 级角色与空间范围维护机构成员。"},roles:{label:"角色权限",icon:"shield-check",subtitle:"遵循 IEC 62443-3-3 与等保 2.0 最小权限原则，写权限与读权限严格隔离。"},overrides:{label:"限时提权",icon:"key-round",subtitle:"按 IEC 62443-3-3 SR 2.1 RE 3 为运营人员授予限时修改权，必须记录审批人与事由，到期自动收回。"},audit:{label:"审计日志",icon:"file-text",subtitle:"按 SR 6.1 仅授权管理员只读访问，防篡改记录所有登录、控制、配置变更与越权拦截事件。"}};async function re(Fe){const[X,F,me,Ze]=await Promise.allSettled([Fe?t.getSession():Promise.resolve(null),c?t.listOrgMembers():Promise.resolve([]),v?t.listOverrides():Promise.resolve([]),p?t.listAuditLogs():Promise.resolve([])]);F.status==="fulfilled"?(g=F.value,b={state:"loaded"}):(g=[],b=q(F.reason,"成员列表")),me.status==="fulfilled"?(k=me.value,m={state:"loaded"}):(k=[],m=q(me.reason,"限时提权记录")),Ze.status==="fulfilled"?(x=Ze.value,$={state:"loaded"}):(x=[],$=q(Ze.reason,"审计日志")),Fe&&X.status==="fulfilled"&&X.value&&(a=X.value,o(X.value))}async function D(){await re(!0),ie()}await re(!1);function E(){const Fe=["profile"];return c&&Fe.push("members","roles"),v&&Fe.push("overrides"),p&&Fe.push("audit"),`
      <nav class="pacom-unified-rail" aria-label="机构与账户菜单">
          ${Fe.map(X=>{const F=Y[X],me=X==="overrides"?k.filter(Ze=>Ze.status==="active").length:0;return`
                <button type="button" class="pacom-unified-item" aria-current="${u===X}" data-anav="${X}">
                  ${Ce(F.icon,16)}
                  <span>${F.label}</span>
                  ${me>0?`<span class="pacom-badge pacom-badge--accent" style="margin-left:auto;">${me}</span>`:""}
                </button>`}).join("")}
      </nav>
    `}function T(){return u==="members"&&r?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-invite="1">+ 邀请成员</button>':u==="overrides"&&i?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-grant="1">+ 授予限时提权</button>':u==="audit"?'<span class="pacom-badge pacom-badge--neutral">只读防篡改 ｜ SR 6.1</span>':""}function B(){const Fe=a.scope.activeOverrides.filter(F=>F.status==="active"),X=a.scope.allowedZoneIds?.length?`授权 ${a.scope.allowedFloorIds.length} 个楼层 ｜ ${a.scope.allowedZoneIds.length} 个指定功能区`:`授权 ${a.scope.allowedProjectIds.length} 个项目 ｜ ${a.scope.allowedBuildingIds.length} 栋楼宇 ｜ ${a.scope.allowedFloorIds.length} 个楼层`;return`
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">个人资料与联系方式</h2>
          <span class="pacom-badge pacom-badge--accent">${ct(a.roleLabel)}</span>
        </div>
        ${y?`<div class="pacom-settings-card" data-role="profile-readonly">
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
                    <input class="pacom-input" style="width:140px;" name="displayName" value="${ct(fe)}" aria-label="显示姓名" required />
                    <input class="pacom-input" style="width:170px;" name="jobTitle" value="${ct(qe)}" aria-label="岗位职务" />
                  </div>
                </div>
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">告警接收手机号</span>
                    <span class="pacom-setting-desc">用于接收重要告警短信与审批通知</span>
                  </div>
                  <div class="pacom-setting-control">
                    <input class="pacom-input" style="width:170px;" name="phone" value="${ct(ve)}" placeholder="138-xxxx-xxxx" aria-label="手机号" />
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
              <span class="pacom-setting-desc">${ct(f?"按云平台授权查看项目和空间目录。":Ei[a.role])}</span>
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
              ${f?`<span class="pacom-badge pacom-badge--neutral">项目资料：${a.scope.projectProfileWriteIds?.length?"可编辑 "+a.scope.projectProfileWriteIds.length+" 个项目的名称与说明":"只读"}</span>`:a.role==="space_user"?'<span class="pacom-badge pacom-badge--neutral">配置与管理模块：不可见</span>':`<span class="pacom-badge ${a.scope.canEditSettings?"pacom-badge--online":"pacom-badge--warning"}">运行设置：${a.scope.canEditSettings?"可改":"只读"}</span>
                     <span class="pacom-badge ${a.scope.canEditDeployment?"pacom-badge--online":"pacom-badge--warning"}">系统部署：${a.scope.canEditDeployment?"可改":"只读"}</span>`}
            </div>
          </div>
          ${Fe.length>0?Fe.map(F=>`
                    <div class="pacom-setting-row">
                      <div class="pacom-setting-meta">
                        <span class="pacom-setting-title">生效中的限时提权：${ct(Oo(F.module))}（${F.durationHours}h）</span>
                        <span class="pacom-setting-desc">审批人：${ct(F.approvedBy)} ｜ 到期时间：${ct(Ms(F.expiresAt))} ｜ 事由：${ct(F.reason)}</span>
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
    `}function K(){if(b.state!=="loaded")return`<div class="pacom-alert-banner" role="alert" data-role="members-load-error">${ct(b.message??"成员列表加载失败")}</div>`;const Fe=te.trim().toLowerCase(),X=g.filter(F=>de!=="all"&&F.role!==de?!1:Fe?`${F.displayName} ${F.email} ${F.roleLabel} ${F.scopeSummary}`.toLowerCase().includes(Fe):!0);return`
      <div class="pacom-log-toolbar">
        <div class="pacom-log-filters">
          <input class="pacom-input" name="memberSearch" style="width:240px;" data-member-search placeholder="搜索成员姓名或授权范围…" value="${ct(te)}" aria-label="搜索机构成员" />
          <select class="pacom-select" name="memberRoleFilter" data-role-filter aria-label="按角色筛选">
            <option value="all" ${de==="all"?"selected":""}>全部角色（${g.length}）</option>
            ${As.map(F=>`<option value="${F}" ${de===F?"selected":""}>${ct(Po[F])}</option>`).join("")}
          </select>
        </div>
        <span class="pacom-row-sub">显示 ${X.length} / ${g.length} 人</span>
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
              ${X.length===0?'<tr><td colspan="4"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>无匹配成员</strong><span>可调整搜索关键词或角色筛选。</span></div></td></tr>':X.map(F=>`
                        <tr>
                          <td>
                            <div style="display:flex; align-items:center; gap:10px;">
                              <span class="pacom-pop-avatar">${ct(F.displayName.slice(0,1))}</span>
                              <div>
                                <div style="font-weight:450;">${ct(F.displayName)}</div>
                                ${r?`<div class="pacom-row-sub">${ct(F.email)}</div>`:""}
                              </div>
                            </div>
                          </td>
                          <td><span class="pacom-badge ${F.role==="org_admin"||F.role==="project_admin"?"pacom-badge--accent":"pacom-badge--neutral"}">${ct(F.roleLabel)}</span></td>
                          <td><span class="pacom-row-sub">${ct(F.scopeSummary)}</span></td>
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
    `}function ue(){return`
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">四级标准角色说明</h2>
          <span class="pacom-row-sub">IEC 62443-3-3 SR 2.1 RE 2 ｜ 最小权限与职责分离</span>
        </div>
        <div class="pacom-settings-card">
          ${As.map(Fe=>{const X=b.state==="loaded"?g.filter(F=>F.role===Fe).length+" 人":b.state==="forbidden"?"无权查看人数":"人数读取失败";return`
              <div class="pacom-setting-row">
                <div class="pacom-setting-meta">
                  <span class="pacom-setting-title">${ct(Po[Fe])}</span>
                  <span class="pacom-setting-desc">${ct(Ei[Fe])}</span>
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
                ${Gr.map(Fe=>`
                  <tr>
                    <td><strong style="font-weight:450;">${ct(Fe.module)}</strong></td>
                    <td><span class="pacom-badge pacom-badge--${Fe.org_admin.tone}">${ct(Fe.org_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${Fe.project_admin.tone}">${ct(Fe.project_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${Fe.operator.tone}">${ct(Fe.operator.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${Fe.space_user.tone}">${ct(Fe.space_user.text)}</span></td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `}function Le(){return m.state!=="loaded"?`<div class="pacom-alert-banner" role="alert" data-role="overrides-load-error">${ct(m.message??"限时提权记录加载失败")}</div>`:`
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
    `}function tt(){if($.state!=="loaded")return`<div class="pacom-alert-banner" role="alert" data-role="audit-load-error">${ct($.message??"审计日志加载失败")}</div>`;const Fe=x.filter(X=>{if(ne==="success"&&X.result!=="success"||ne==="denied"&&X.result==="success")return!1;if(oe!=="all"){const F=`${X.action} ${X.target}`.toLowerCase();if(oe==="control"&&!F.includes("control")&&!F.includes("scene")||oe==="alarm"&&!F.includes("alarm")&&!F.includes("work")||oe==="deploy"&&!F.includes("deploy")&&!F.includes("plan")&&!F.includes("hardware")&&!F.includes("project")&&!F.includes("building")&&!F.includes("floor")&&!F.includes("zone")||oe==="settings"&&!F.includes("settings")||oe==="override"&&!F.includes("override"))return!1}return!0});return`
      <div class="pacom-log-toolbar">
        <div class="pacom-log-filters">
          <select class="pacom-select" name="auditActionCat" data-audit-cat aria-label="按行为类别筛选">
            <option value="all" ${oe==="all"?"selected":""}>全部操作类别</option>
            <option value="override" ${oe==="override"?"selected":""}>限时提权审批</option>
            <option value="control" ${oe==="control"?"selected":""}>设备控制与场景</option>
            <option value="alarm" ${oe==="alarm"?"selected":""}>告警与工单处置</option>
            <option value="deploy" ${oe==="deploy"?"selected":""}>系统部署与空间</option>
            <option value="settings" ${oe==="settings"?"selected":""}>运行设置变更</option>
          </select>
          <div class="pacom-tabs" role="tablist" aria-label="按执行结果筛选">
            <button type="button" class="pacom-tab" role="tab" aria-selected="${ne==="all"}" data-audit-filter="all">全部（${x.length}）</button>
            <button type="button" class="pacom-tab" role="tab" aria-selected="${ne==="success"}" data-audit-filter="success">成功</button>
            <button type="button" class="pacom-tab" role="tab" aria-selected="${ne==="denied"}" data-audit-filter="denied">已拦截</button>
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
              ${Fe.length===0?'<tr><td colspan="5"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>无匹配审计记录</strong><span>可放宽筛选条件查看全部日志。</span></div></td></tr>':Fe.map(X=>`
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
    `}function Q(){const Fe=[];if(le&&r){const X=a.role==="org_admin"?As:["project_admin","operator","space_user"];Fe.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="邀请成员">
          <form class="dep-modal-card" data-role="invite-form" style="width:min(460px, 92vw);">
            <div class="dep-modal-head">
              <strong role="heading" aria-level="2" style="font-size:15px;">邀请新成员</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ce("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${ae?`<div class="pacom-alert-banner" role="alert" data-role="account-modal-error">${ct(ae)}</div>`:""}
              <label class="dep-field">
                <span class="dep-field-label">成员电子邮箱（唯一登录账号）</span>
                <input class="pacom-input" name="email" type="email" placeholder="name@company.com" required />
              </label>
              <label class="dep-field">
                <span class="dep-field-label">分配角色</span>
                <select class="pacom-select" name="role">
                  ${X.map(F=>`<option value="${F}" ${F==="space_user"?"selected":""}>${ct(Po[F])}</option>`).join("")}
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
        </div>`)}if(G&&i){const X=g.filter(F=>F.role==="operator");Fe.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="授予限时提权">
          <form class="dep-modal-card" data-role="grant-override-form" style="width:min(480px, 92vw);">
            <div class="dep-modal-head">
              <strong role="heading" aria-level="2" style="font-size:15px;">授予运营人员限时提权（SR 2.1 RE 3）</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ce("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${ae?`<div class="pacom-alert-banner" role="alert" data-role="account-modal-error">${ct(ae)}</div>`:""}
              <label class="dep-field">
                <span class="dep-field-label">目标运营人员</span>
                <select class="pacom-select" name="targetUserId" required>
                  ${X.length===0?'<option value="">暂无运营人员</option>':X.map(F=>`<option value="${ct(F.userId)}">${ct(F.displayName)}（${ct(F.email)}）</option>`).join("")}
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
        </div>`)}return Fe.join("")}function ie(){const Fe=Y[u],X=T();La(e,"account",{scrollContext:[u],menu:E(),status:`<span class="pacom-badge pacom-badge--neutral" data-desktop-role>${ct(a.roleLabel)}</span>`,dialogs:Q(),body:`
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head ${X?"pacom-unified-head--split":""}">
                <div class="pacom-unified-head-copy">
                  <h2 class="pacom-unified-title">${Fe.label}</h2>
                  <p class="pacom-unified-subtitle">${Fe.subtitle}</p>
                </div>
                ${X?`<div class="pacom-unified-head-actions">${X}</div>`:""}
              </div>
              ${je?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${ct(je)}</span></div>`:""}
              ${Oe?`<div class="pacom-alert-banner">${ct(Oe)}</div>`:""}
              ${u==="profile"?B():u==="members"?K():u==="roles"?ue():u==="overrides"?Le():tt()}
            </div>
          </div>`}),Je()}function Je(){e.querySelectorAll("[data-anav]").forEach(X=>{X.addEventListener("click",()=>{u=X.dataset.anav??"profile",je="",Oe="",ie()})}),e.querySelector('[data-role="profile-form"]')?.addEventListener("submit",X=>{X.preventDefault();const F=new FormData(X.currentTarget);fe=String(F.get("displayName")??"").trim()||a.displayName,qe=String(F.get("jobTitle")??"").trim()||qe,ve=String(F.get("phone")??"").trim()||ve,je=`已保存个人资料：${fe}（${qe}）｜ ${ve}`,ie()}),e.querySelector('[data-role="logout-btn"]')?.addEventListener("click",()=>{s()}),e.querySelector("[data-open-invite]")?.addEventListener("click",()=>{le=!0,G=!1,ae="",ie()}),e.querySelector("[data-open-grant]")?.addEventListener("click",()=>{G=!0,le=!1,ae="",ie()}),e.querySelectorAll("[data-close-modals]").forEach(X=>{X.addEventListener("click",()=>{le=!1,G=!1,ae="",ie()})}),e.querySelectorAll("[data-modal-scrim]").forEach(X=>{X.addEventListener("click",F=>{F.target===X&&(le=!1,G=!1,ae="",ie())})});const Fe=e.querySelector("[data-member-search]");Pa(Fe,X=>{const F=X.currentTarget,me=F.selectionStart??F.value.length;te=F.value,ie();const Ze=e.querySelector("[data-member-search]");Ze&&(Ze.focus(),Ze.setSelectionRange(me,me))}),e.querySelector("[data-role-filter]")?.addEventListener("change",X=>{de=X.currentTarget.value,ie()}),e.querySelector('[data-role="invite-form"]')?.addEventListener("submit",async X=>{X.preventDefault(),ae="",Oe="";const F=X.currentTarget;if(F.inert)return;const me=new FormData(F);F.inert=!0;try{const Ze=await t.inviteOrgMember(String(me.get("email")??""),String(me.get("role")));le=!1,ae="",je=`已向 ${Ze.email} 发送「${Ze.roleLabel}」邀请。`,await D()}catch(Ze){if(ae=Ze instanceof Error?Ze.message:String(Ze),F.isConnected){const se=F.querySelector('[data-role="account-modal-error"]'),Ie=se??document.createElement("div");Ie.className="pacom-alert-banner",Ie.setAttribute("role","alert"),Ie.setAttribute("data-role","account-modal-error"),Ie.textContent=ae,se||F.querySelector(".dep-modal-body")?.prepend(Ie)}}finally{F.inert=!1,ae&&F.isConnected&&F.querySelector('[type="submit"]')?.focus()}}),e.querySelector('[data-role="grant-override-form"]')?.addEventListener("submit",async X=>{X.preventDefault(),ae="",Oe="";const F=X.currentTarget;if(F.inert)return;const me=new FormData(F);F.inert=!0;try{const Ze=await t.grantOverride({targetUserId:String(me.get("targetUserId")??""),module:String(me.get("module")??"deployment"),durationHours:Number(me.get("durationHours")??8),reason:String(me.get("reason")??"")});G=!1,ae="",je=`已为「${Ze.targetUserName}」开启「${Oo(Ze.module)}」${Ze.durationHours} 小时限时修改权，到期自动收回。`,await D()}catch(Ze){if(ae=Ze instanceof Error?Ze.message:String(Ze),F.isConnected){const se=F.querySelector('[data-role="account-modal-error"]'),Ie=se??document.createElement("div");Ie.className="pacom-alert-banner",Ie.setAttribute("role","alert"),Ie.setAttribute("data-role","account-modal-error"),Ie.textContent=ae,se||F.querySelector(".dep-modal-body")?.prepend(Ie)}}finally{F.inert=!1,ae&&F.isConnected&&F.querySelector('[type="submit"]')?.focus()}}),e.querySelectorAll("[data-revoke-override]").forEach(X=>{X.addEventListener("click",async()=>{const F=X.dataset.revokeOverride;if(F){Oe="";try{const me=await t.revokeOverride(F);je=`已提前收回「${me.targetUserName}」的「${Oo(me.module)}」限时修改权。`,await D()}catch(me){Oe=me instanceof Error?me.message:String(me),ie()}}})}),e.querySelectorAll("[data-audit-filter]").forEach(X=>{X.addEventListener("click",()=>{ne=X.dataset.auditFilter??"all",ie()})}),e.querySelector("[data-audit-cat]")?.addEventListener("change",X=>{oe=X.currentTarget.value??"all",ie()})}ie()}function ti(e){return e.connectivity==="unknown"&&!e.hardwareBinding}function El(e){const t=e.listSearch.trim().toLowerCase();return e.floorDevices.filter(a=>{const o=e.listStatusFilter;if((o==="online"||o==="offline")&&a.connectivity!==o||o==="waiting"&&!ti(a)||o==="unverified"&&a.physicalInstalled||e.listCategoryFilter!=="all"&&a.category!==e.listCategoryFilter)return!1;const s=a.hardwareBinding;return[a.name,e.getZoneLabel(a.logicalZoneId),s?.protocol,s?.networkAddress,s?.portOrChannel].some(r=>r?.toLowerCase().includes(t))})}function Ll(e,t,a){if(t.mode!==a||t.requestId!==e.requestId||t.kind!==e.kind||t.objectId!==e.objectId||!Array.isArray(t.results))throw new Error("回执与请求不匹配");const o=e.kind==="connection_probe"?[e.objectId]:e.deviceIds;if(new Map(t.results.map(p=>[p.targetId,p])).size!==t.results.length||t.results.some(p=>!o.includes(p.targetId)||!Number.isFinite(Date.parse(p.recordedAt))||!["queued","confirmed","failed"].includes(p.status)))throw new Error("回执目标或时间无效");const r=t.results.filter(p=>p.status==="confirmed").length,i=t.results.filter(p=>p.status==="failed").length;return{confirmed:r,failed:i,waiting:o.length-r-i,total:o.length}}function Cl(e,t){const a=new Set(t.map(i=>i.id)),o=new Map;let s=0;for(const{matchedFloorId:i}of e)!i||!a.has(i)?s++:o.set(i,(o.get(i)??0)+1);const r=new Set([...o].filter(([,i])=>i>1).map(([i])=>i));return{ready:e.length>0&&!s&&!r.size&&e.every(i=>!i.file.type||i.file.type.startsWith("image/")),counts:o,duplicates:r,missing:s}}function On(e,t,a){return e.filter(o=>!a.allowedProjectIds.includes(o.projectId)||o.buildingId&&!a.allowedBuildingIds.includes(o.buildingId)||o.floorId&&!a.allowedFloorIds.includes(o.floorId)?!1:t.level==="all-projects"?!0:o.projectId!==t.projectId?!1:t.level==="project"?!0:o.buildingId===t.buildingId&&(t.level==="building"||o.floorId===t.floorId))}function rs(e){return e.status==="degraded"||e.status==="disconnected"}function Yr(e,t){if(!t)return e.name;const a=e.name.split(/\s+/),o=t.toUpperCase();return a.length>1&&(a[0]?.toUpperCase()===o||a[0]?.toUpperCase().endsWith(o)&&/^[A-Z]\d+F$/i.test(a[0]))?a.slice(1).join(" "):e.name}function Wa(e,t,a=""){if(t?.level==="all-projects")return t;const o=t?.projectId??a,s=e.projects.find(r=>r.id===o)??e.projects.find(r=>r.id===a)??e.projects[0];if(!s)return{level:"all-projects"};if(t?.level==="building"||t?.level==="floor"){const r=e.buildings.find(i=>i.id===t.buildingId&&i.projectId===t.projectId&&i.projectId===s.id);if(r)return t.level==="floor"&&e.floors.some(i=>i.id===t.floorId&&i.buildingId===r.id)?t:{level:"building",projectId:s.id,buildingId:r.id}}return{level:"project",projectId:s.id}}function us(e,t){return e.buildings.filter(a=>t.level==="all-projects"||a.projectId===t.projectId&&(t.level==="project"||a.id===t.buildingId))}function Oa(e,t,a=!1){const o=e.floors.find(i=>i.id===t);if(!o)return"";const s=e.buildings.find(i=>i.id===o.buildingId),r=a&&e.projects.find(i=>i.id===s?.projectId);return[r&&r.name,s?.name,o.name].filter(Boolean).join(" / ")}const hn={open:"待分派",assigned:"已指派",in_progress:"处理中",resolved:"已解决",closed:"已关闭"},Xr={critical:{label:"严重",cls:"pacom-badge--critical"},major:{label:"重要",cls:"pacom-badge--warning"},minor:{label:"一般",cls:"pacom-badge--accent"},info:{label:"提示",cls:"pacom-badge--neutral"}},Jr={"zone-e7f-lab-east":"东侧实验区","zone-e7f-office-west":"西侧办公区","zone-e7f-meeting-702":"702 会议室","zone-e7f-corridor":"核心走廊与弱电井"};function Qr(e){const t=`${e.title} ${e.message}`.toLowerCase();return t.includes("离线")||t.includes("modbus")||t.includes("心跳")?"建议先运行下方「单机自检（FTT）」或在「系统部署 → 网关与数据健康」核查 RS485/Modbus 链路状态，排除通信中断后再派单现场排查。":t.includes("co₂")||t.includes("co2")||t.includes("新风")?"建议在「首页」提高该区域新风/空调风速，或前往「场景」检查 CO₂ 联动阈值。":"建议先点击右侧「定位到首页」或「查看时序对比」核查实时工况，确认后可标记已处置或一键转工单。"}function ec(e){return e.severity==="critical"?{duration:"9.2h",trend:"↑ 24%",worsening:!0}:e.severity==="major"?{duration:"6.5h",trend:"↑ 18%",worsening:!0}:{duration:"2.1h",trend:"↓ 8%",worsening:!1}}function Fs(e){const t=`${e.title} ${e.message}`.toLowerCase();return t.includes("离线")||t.includes("vav")||e.severity==="critical"?{costYuan:840,costLabel:"¥ 840/月",comfortLabel:"舒适度 -4%"}:t.includes("co₂")||t.includes("co2")||e.severity==="major"?{costYuan:580,costLabel:"¥ 580/月",comfortLabel:"空气质量关注"}:{costYuan:210,costLabel:"¥ 210/月",comfortLabel:"能效轻度偏离"}}async function tc(e,t,a){const o=new URLSearchParams(window.location.hash.split("?")[1]??""),s=o.get("alarm"),r=o.get("wo"),i=a.scope.canManageAlarms;let p=Na(await t.getSpatialTree(),a.scope);function v(F){return F.level==="floor"?p.floors.some(me=>me.id===F.floorId)?F:{level:"all-projects"}:F.level==="building"?p.buildings.some(me=>me.id===F.buildingId)?F:{level:"all-projects"}:F.level==="project"?p.projects.some(me=>me.id===F.projectId)?F:{level:"all-projects"}:{level:"all-projects"}}let f=v(on());const c=p.floors.find(F=>F.id===o.get("floor")),u=p.buildings.find(F=>F.id===c?.buildingId);(s||r)&&c&&u&&(f={level:"floor",projectId:u.projectId,buildingId:u.id,floorId:c.id});const y=Yn();let g=!1,k=[],x=[],b=[],m=r?"workorders":"alarms",$="all",q="all",te="all",de=t.mode==="demo"?"impact":"time",ne=!1,oe="",le=s,G=r,ae=null,fe=null,qe="resolved";const ve=new Set,je=new Map,Oe=new Map,Y=new Set,re=new Map,D=new Map;let E=0,T="loaded",B="loaded",K=[],ue="",Le="";function tt(F){if(F.level==="floor")return p.floors.some(me=>me.id===F.floorId)?[F.floorId]:[];if(F.level==="building")return p.buildings.some(me=>me.id===F.buildingId)?p.floors.filter(me=>me.buildingId===F.buildingId).map(me=>me.id):[];if(F.level==="project"){if(!p.projects.some(Ze=>Ze.id===F.projectId))return[];const me=new Set(p.buildings.filter(Ze=>Ze.projectId===F.projectId).map(Ze=>Ze.id));return p.floors.filter(Ze=>me.has(Ze.buildingId)).map(Ze=>Ze.id)}return p.floors.map(me=>me.id)}function Q(F){const me=D.get(F.id);if(me)return me;if(t.mode!=="demo")return{estCost:"",actualCost:"",cmmsNo:"",assigneeGroup:F.assigneeId??"",tasks:[],history:[]};const Ze=F.id.match(/(\d+)$/),se=`WO-2026-${Ze?Ze[1]:F.id.replace(/[^a-zA-Z0-9]/g,"").slice(-3).toUpperCase()}`,Ie={estCost:"¥ 450",actualCost:F.status==="closed"?"¥ 380":"--",cmmsNo:se,assigneeGroup:"暖通运维组",tasks:[{id:`${F.id}-t1`,label:"核查设备供电与现场指示灯状态",done:F.status!=="open"},{id:`${F.id}-t2`,label:"实测送风/回风温度并确认执行器动作",done:F.status==="resolved"||F.status==="closed",reading:"23.6",unit:"°C"}],history:[{at:F.createdAt?F.createdAt.slice(5,16).replace("T"," "):"刚刚",text:`创建工单并同步至 CMMS（${se}）`}]};return D.set(F.id,Ie),Ie}async function ie(){const F=++E,me=tt(f);if(T="loaded",B="loaded",K=[],me.length===0){k=[],x=[],b=[],ve.clear(),X();return}const Ze=[],se=[],Ie=[],$e=[];let Ke=0,He=0,Pe=0,Te=0,O=0,H=0;for(let Se=0;Se<me.length;Se+=4){const _=await Promise.all(me.slice(Se,Se+4).map(async ee=>{const[We,at,Ye]=await Promise.allSettled([t.listAlarms(ee),t.listWorkOrders(ee),t.getFloorDevices(ee)]);return{fid:ee,aRes:We,wRes:at,dRes:Ye}}));if(F!==E)return;for(const{fid:ee,aRes:We,wRes:at,dRes:Ye}of _){const vt=p.floors.find(R=>R.id===ee),j=[(vt?p.buildings.find(R=>R.id===vt.buildingId):void 0)?.name,vt?.name].filter(Boolean).join(" ")||ee,P=ei(ee,a.scope,Ye.status==="fulfilled"?Ye.value:[],We.status==="fulfilled"?We.value:[],at.status==="fulfilled"?at.value:[]);if(a.scope.allowedZoneIds?.length&&Ye.status==="rejected"){const R=ga(Ye.reason);R.status==="forbidden"?(He++,O++):(Pe++,H++),$e.push(`${j} 无法核实功能区的设备范围：${R.detail}`);continue}if(We.status==="fulfilled")Ke+=1,Ze.push(...P.alarms);else{const R=ga(We.reason);R.status==="forbidden"?He+=1:Pe+=1,$e.push(`${j} 告警：${R.status==="forbidden"?"无权查看（403）":R.detail}`)}if(at.status==="fulfilled")Te+=1,se.push(...P.orders);else{const R=ga(at.reason);R.status==="forbidden"?O+=1:H+=1,$e.push(`${j} 工单：${R.status==="forbidden"?"无权查看（403）":R.detail}`)}if(Ye.status==="fulfilled")Ie.push(...ka(Ye.value,ee,a.scope));else{const R=ga(Ye.reason);$e.push(`${j} 设备资料：${R.status==="forbidden"?"无权查看（403）":R.detail}`)}}}if(F!==E)return;k=Ze,x=se,b=Ie,K=$e,T=He+Pe===0?"loaded":Ke>0?"partial":Pe===0?"forbidden":"error",B=O+H===0?"loaded":Te>0?"partial":H===0?"forbidden":"error";const z=new Set(k.filter(Se=>Se.status==="active"&&!je.has(Se.id)).map(Se=>Se.id));for(const Se of Array.from(ve))z.has(Se)||ve.delete(Se);x.forEach(Se=>Q(Se)),X()}function Je(F){if(!F)return{name:"楼层通用",zone:"当前范围",dev:null};const me=b.find(Ie=>Ie.id===F)??null;if(!me)return{name:F,zone:"当前范围",dev:null};const Ze=me.logicalZoneId?p.zones.find(Ie=>Ie.id===me.logicalZoneId)?.name??Jr[me.logicalZoneId]:void 0,se=p.floors.find(Ie=>Ie.id===me.floorId)?.name??"当前楼层";return{name:me.name,zone:Ze??se,dev:me}}async function Fe(F){const me=Je(F.deviceId).dev;if(!me){re.set(F.id,{verdict:"fail",summary:`无法执行单机自检：未获取到设备（${F.deviceId}）资料或资料加载失败，未向现场下发任何指令。`,steps:["1. 前置检查（Pre-check）：设备资料缺失，已中止诊断","2. 下发序列（Sequence）：未发起诊断请求"]}),le=F.id,X();return}if(me.connectivity==="offline"){re.set(F.id,{verdict:"fail",summary:`前置检查未通过（FAIL）：「${me.name}」当前通信离线，未向现场 BMS 下发任何覆盖指令。`,steps:["1. 前置检查（Pre-check）：设备离线，已安全中止","2. 下发序列（Sequence）：已跳过（保护现场工况）","3. 诊断建议：优先核查上游网关链路与现场供电状态"]}),le=F.id,X();return}if(!t.runDeploymentDiagnostic||!a.scope.canEditDeployment){re.set(F.id,{verdict:"warning",summary:"当前环境或账号权限未开放实时单机诊断接口，未下发试探指令。",steps:["1. 前置检查（Pre-check）：设备在线（资料已核对）","2. 下发序列（Sequence）：未调用真实诊断接口，不生成通过结论"]}),le=F.id,X();return}try{if(Y.has(F.id))return;Y.add(F.id);const Ze=Oe.get(F.id),se=Ze??{requestId:`ftt-alm-${F.id}-${Date.now().toString(36)}`,kind:"device_test",projectId:me.projectId,floorId:me.floorId,objectId:me.id,deviceIds:[me.id]},Ie=Ze&&t.getDeploymentDiagnostic?await t.getDeploymentDiagnostic(Ze.requestId,Ze):await t.runDeploymentDiagnostic(se);if(Ll(se,Ie,t.mode).waiting){Oe.set(F.id,se),re.set(F.id,{verdict:"warning",summary:"诊断已受理，等待设备回读。",steps:["请求编号："+se.requestId]}),k.some(Pe=>Pe.id===F.id)&&X();return}Oe.delete(F.id);const Ke=Ie.results.find(Pe=>Pe.targetId===me.id),He=Ke?.status==="confirmed";re.set(F.id,{verdict:He?"pass":"fail",summary:He?`自检通过（PASS）：「${me.name}」已收到网关诊断确认回执（${Ie.requestId}）。`:`自检未通过（FAIL）：「${me.name}」诊断状态 ${Ke?.status??"failed"}（${Ke?.message??"未收到确认回执"}）。`,steps:[`1. 诊断请求编号：${Ie.requestId}（模式：${Ie.mode}）`,`2. 设备回执状态：${Ke?.status??"failed"}${Ke?.message?` ｜ ${Ke.message}`:""}`]})}catch(Ze){re.set(F.id,{verdict:"fail",summary:`单机自检请求失败：${Ze instanceof Error?Ze.message:String(Ze)}`,steps:["1. 诊断接口返回异常，未确认通过。"]})}finally{Y.delete(F.id)}k.some(Ze=>Ze.id===F.id)&&(le=F.id,X())}function X(){if(g&&y.deferWhileComposing(X))return;const F=k.filter(O=>O.status==="active"&&!je.has(O.id)),me=x.filter(O=>!Q(O).cancelled&&(O.status==="open"||O.status==="assigned"||O.status==="in_progress")),Ze=new Set(k.filter(O=>O.status==="acknowledged").map(O=>O.id)).size,se=k.filter(O=>je.has(O.id)).length,Ie=oe.trim().toLowerCase(),$e=k.filter(O=>{const H=je.has(O.id);if($==="snoozed"){if(!H)return!1}else if($==="active"){if(O.status!=="active"||H)return!1}else if($==="acknowledged"){if(O.status!=="acknowledged")return!1}else if(H)return!1;if(te!=="all"&&O.severity!==te)return!1;if(!Ie)return!0;const z=Je(O.deviceId);return`${O.title} ${O.message} ${z.name} ${z.zone} ${O.deviceId}`.toLowerCase().includes(Ie)}),Ke=new Map;for(const O of $e){const H=Je(O.deviceId),z=H.dev?.hardwareBinding?.gatewayId,Se=z?b.find(at=>at.id===z&&at.floorId===O.floorId):void 0,_=ne?z?`gw:${O.projectId}:${O.floorId}:${z}`:`dev:${O.projectId}:${O.floorId}:${O.deviceId}`:O.id,ee=z?`根因网关：${Se?.name??z}`:`根因设备：${H.name}`,We=Ke.get(_)??{rootLabel:ee,items:[]};We.items.push(O),Ke.set(_,We)}const He=Array.from(Ke.values());de==="impact"&&He.sort((O,H)=>Fs(H.items[0]).costYuan-Fs(O.items[0]).costYuan);const Pe=x.filter(O=>{const H=Q(O);if(q==="cancelled"){if(!H.cancelled)return!1}else if(H.cancelled||q==="open"&&(O.status==="resolved"||O.status==="closed")||q==="resolved"&&O.status!=="resolved"||q==="closed"&&O.status!=="closed")return!1;if(!Ie)return!0;const z=Je(O.deviceId);return`${O.title} ${O.description} ${O.id} ${H.cmmsNo} ${z.name}`.toLowerCase().includes(Ie)});La(e,"alarms",{scrollContext:[m,f],body:`
          <div class="pacom-workspace-tools">
            ${y.render({placement:"content",tree:p,session:a,scope:f,alarmFloorIds:F.map(O=>O.floorId),isOpen:g})}
            <div class="pacom-workspace-actions">
              ${m==="alarms"?`
                  <label style="display:inline-flex; align-items:center; gap:8px; font-size:13px; color:var(--pacom-text-body); cursor:pointer;">
                    <span>根因归并</span>
                    <button type="button" class="pacom-switch" role="switch" aria-checked="${ne}" data-toggle-group="1" aria-label="按拓扑根因归并">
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
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${m==="alarms"}" data-main-tab="alarms">实时告警${T==="loaded"?`（${k.length-se}）`:T==="partial"?`（${k.length-se}·不完整）`:"（读取异常）"}</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${m==="workorders"}" data-main-tab="workorders">运维工单${B==="loaded"?`（${x.length}）`:B==="partial"?`（${x.length}·不完整）`:"（读取异常）"}</button>
          </nav>

        <div class="pacom-content-page">
          <div class="pacom-kpi-strip" role="region" aria-label="告警闭环状态筛选">
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="active"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${m==="alarms"&&$==="active"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">待处理告警</span>
              <div class="pacom-kpi-value">${T==="forbidden"?"无权查看":T==="error"?"加载失败":`${F.length}<span class="pacom-kpi-unit">条${T==="partial"?"（统计不完整）":""}</span>`}</div>
              <span class="pacom-kpi-delta">点击筛选待处理告警</span>
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="workorders"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${m==="workorders"&&q==="open"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">处理中工单</span>
              <div class="pacom-kpi-value">${B==="forbidden"?"无权查看":B==="error"?"加载失败":`${me.length}<span class="pacom-kpi-unit">单${B==="partial"?"（统计不完整）":""}</span>`}</div>
              ${t.mode==="demo"?'<span class="pacom-kpi-delta">演示工单同步</span>':""}
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="acknowledged"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${m==="alarms"&&$==="acknowledged"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">已确认告警</span>
              <div class="pacom-kpi-value">${T==="loaded"||T==="partial"?`${Ze}<span class="pacom-kpi-unit">项</span>`:"--"}</div>
            </button>
            <div class="pacom-kpi-cell">
              <span class="pacom-kpi-label">关单复发待查</span>
              <div class="pacom-kpi-value">—</div>
              <span class="pacom-kpi-delta">暂无复发记录数据</span>
            </div>
          </div>

          ${ue?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${n(ue)}</span></div>`:""}
          ${K.length>0?`<div class="pacom-alert-banner" data-role="alarm-load-banner">${T==="partial"||B==="partial"?"部分楼层数据读取失败，统计不完整：":"数据读取受限或失败："}${n(K.slice(0,3).join("；"))}${K.length>3?` 等 ${K.length} 项`:""}</div>`:""}
          ${Le?`<div class="pacom-alert-banner">${n(Le)}</div>`:""}

          ${m==="alarms"?`
              <section class="pacom-table-card">
                <div class="pacom-table-toolbar">
                  <div class="pacom-table-toolbar-group" style="flex:1; min-width:min(240px,100%);">
                    <input class="pacom-input" name="alarmSearch" style="max-width:240px;" data-alarm-search placeholder="搜索告警、设备或功能区…" value="${n(oe)}" aria-label="搜索告警" />
                    <select class="pacom-select" name="severityFilter" data-severity-filter aria-label="按告警级别筛选">
                      <option value="all" ${te==="all"?"selected":""}>全部级别</option>
                      <option value="critical" ${te==="critical"?"selected":""}>严重</option>
                      <option value="major" ${te==="major"?"selected":""}>重要</option>
                      <option value="minor" ${te==="minor"?"selected":""}>一般</option>
                    </select>
                    <select class="pacom-select" name="alarmSort" data-alarm-sort aria-label="告警排序方式">
                      ${t.mode==="demo"?`<option value="impact" ${de==="impact"?"selected":""}>按影响优先</option>`:""}
                      <option value="time" ${de==="time"?"selected":""}>按触发时间</option>
                    </select>
                    <div class="pacom-tabs" role="group" aria-label="按状态筛选">
                      <button class="pacom-tab" aria-pressed="${$==="all"}" data-status-pill="all">全部</button>
                      <button class="pacom-tab" aria-pressed="${$==="active"}" data-status-pill="active">待处理</button>
                      <button class="pacom-tab" aria-pressed="${$==="acknowledged"}" data-status-pill="acknowledged">已确认</button>
                      ${t.mode==="demo"?`<button class="pacom-tab" aria-pressed="${$==="snoozed"}" data-status-pill="snoozed">已忽略（${se}）</button>`:""}
                    </div>
                  </div>
                  <div class="pacom-table-toolbar-group">
                    ${ve.size>0&&a.scope.canManageAlarms?`<button type="button" class="pacom-btn pacom-btn--primary" data-batch-ack="1">批量确认（${ve.size}）</button>`:""}
                    <span class="pacom-row-sub">${T==="forbidden"?"无权查看":T==="error"?"加载失败":`共 ${He.length} 项${T==="partial"?"（部分楼层缺失）":""}`}</span>
                  </div>
                </div>
                ${T==="forbidden"?'<div class="pacom-empty-state"><strong>无权查看告警列表（403）</strong><span>当前账号无权读取所选范围的告警记录，请联系管理员确认权限。</span></div>':T==="error"?'<div class="pacom-empty-state"><strong>告警列表加载失败</strong><span>接口返回异常，请稍后重试或检查网络与后端服务。</span></div>':tt(f).length===0?'<div class="pacom-empty-state"><strong>当前范围暂无楼层与告警数据</strong><span>该项目尚未建立楼宇或楼层，或暂未分配楼层权限。</span></div>':He.length===0?'<div class="pacom-empty-state"><strong>当前条件下无告警</strong><span>楼层运行平稳，可切换筛选条件查看全部记录。</span></div>':`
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
                          ${He.map(O=>{const H=O.items[0],z=Xr[H.severity]??{label:H.severity,cls:"pacom-badge--neutral"},Se=Je(H.deviceId),_=t.mode==="demo"?ec(H):null,ee=(Date.now()-Date.parse(H.triggeredAt))/6e4,We=Fs(H),at=le===H.id,Ye=je.get(H.id),vt=!!Ye,w=ve.has(H.id),j=re.get(H.id);return`
                                <tr>
                                  <td>
                                    <input type="checkbox" name="alarmCheck-${n(H.id)}" data-check-alarm="${n(H.id)}" ${w?"checked":""} ${!i||H.status!=="active"||vt?"disabled":""} aria-label="选择 ${n(H.title)}" />
                                  </td>
                                  <td><span class="pacom-badge ${z.cls}">${n(z.label)}</span></td>
                                  <td>
                                    <div style="font-weight:500; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                      <span>${n(H.title)}</span>
                                      ${ne?`<span class="pacom-badge pacom-badge--accent">${n(O.rootLabel)}${O.items.length>1?` ｜ 影响 ${O.items.length} 项`:""}</span>`:""}
                                      ${j?`<span class="pacom-badge ${j.verdict==="pass"?"pacom-badge--online":"pacom-badge--critical"}">自检 ${n(j.verdict.toUpperCase())}</span>`:""}
                                    </div>
                                    <div class="pacom-row-sub">${n(H.message)}</div>
                                  </td>
                                  <td>
                                    <div style="font-weight:500;">${n(Se.name)}</div>
                                    <div class="pacom-row-sub">${n(Se.zone)}</div>
                                  </td>
                                  <td>
                                    ${t.mode==="demo"?`<div style="font-weight:500; color:var(--pacom-status-warning);">${n(We.costLabel)}</div><div class="pacom-row-sub">${n(We.comfortLabel)}</div>`:n(H.triggeredAt)}
                                  </td>
                                  <td>
                                    <div style="font-weight:500;">${_?n(_.duration):H.status!=="resolved"&&Number.isFinite(ee)&&ee>=0?`${Math.floor(ee)} 分钟`:"暂无数据"}</div>
                                    ${_?`<div class="pacom-row-sub" style="color:${_.worsening?"var(--pacom-status-warning)":"var(--pacom-status-online)"};">${n(_.trend)}</div>`:""}
                                  </td>
                                  <td>
                                    <span class="pacom-badge ${vt?"pacom-badge--neutral":H.status==="active"?"pacom-badge--warning":"pacom-badge--online"}">
                                      ${vt?`忽略 ${n(Ye?.duration)}`:H.status==="active"?"待处理":H.status==="resolved"?"已恢复":"已确认"}
                                    </span>
                                  </td>
                                  <td>
                                    <div style="display:flex; justify-content:flex-end; gap:6px; align-items:center;">
                                      ${vt?`<button class="pacom-btn" data-unsnooze="${n(H.id)}" ${i?"":"disabled"}>恢复监控</button>`:`
                                            ${H.status==="active"?`<button class="pacom-btn" data-mark-actioned="${n(H.id)}" ${i?"":"disabled"}>标记已处置</button>`:""}
                                            ${H.workOrderId?'<span class="pacom-badge pacom-badge--accent">已转单</span>':`<button class="pacom-btn pacom-btn--primary" data-to-wo="${n(H.id)}" ${i?"":"disabled"}>转工单</button>`}
                                          `}
                                      <button class="pacom-btn pacom-btn--ghost" data-expand-alarm="${n(H.id)}">${at?"收起":"诊断"}</button>
                                    </div>
                                  </td>
                                </tr>
                                ${at?`
                                    <tr class="pacom-table-detail-row">
                                      <td colspan="8">
                                        <div class="pacom-wo-workbench" style="gap:14px;">
                                          <div style="display:flex; flex-direction:column; gap:10px;">
                                            <div style="font-size:13px; color:var(--pacom-text-body);">
                                              <strong style="font-weight:500; color:var(--pacom-text-primary);">诊断建议：</strong>${n(Qr(H))}
                                            </div>
                                            ${Ye?`<div class="pacom-info-banner">忽略周期：${n(Ye.duration)} ｜ 原因备注：${n(Ye.reason)}</div>`:""}
                                            ${j?`
                                                <div class="pacom-banner ${j.verdict==="pass"?"pacom-banner--ok":j.verdict==="fail"?"pacom-banner--critical":""}" style="flex-direction:column; align-items:flex-start; gap:6px;">
                                                  <span class="pacom-banner-title">${n(j.summary)}</span>
                                                  <div style="display:flex; flex-direction:column; gap:2px; font-size:12px; color:var(--pacom-text-body);">
                                                    ${j.steps.map(P=>`<span>${n(P)}</span>`).join("")}
                                                  </div>
                                                </div>`:""}
                                            <div class="pacom-row-sub">告警编号 <code>${n(H.id)}</code> ｜ 设备编号 <code>${n(H.deviceId)}</code> ｜ 关联工单 ${n(H.workOrderId??"无")}</div>
                                          </div>
                                          <div style="display:flex; flex-direction:column; gap:8px; padding:12px 14px; border-radius:12px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-xs);">
                                            <strong role="heading" aria-level="3" style="font-size:12px; color:var(--pacom-text-secondary);">快速验真与处置</strong>
                                            <div style="display:flex; gap:6px; flex-wrap:wrap;">
                                              <button class="pacom-btn pacom-btn--primary" data-run-ftt="${n(H.id)}">${Oe.has(H.id)?"刷新诊断回执":"单机自检（FTT）"}</button>
                                              ${t.mode==="demo"&&!vt&&H.status==="active"?`<button class="pacom-btn" data-open-snooze="${n(H.id)}" ${i?"":"disabled"}>限时忽略</button>`:""}
                                              <button class="pacom-btn" data-go-ts="${n(H.deviceId)}">时序对比 →</button>
                                              <button class="pacom-btn" data-locate-home="${n(H.deviceId)}" data-device-floor="${n(H.floorId)}">定位设备 →</button>
                                            </div>
                                            ${t.mode==="demo"&&ae===H.id?`
                                                <form data-snooze-form="${n(H.id)}" style="display:flex; flex-direction:column; gap:6px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle);">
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
              ${(()=>{const O=G?x.find(H=>H.id===G)??null:null;if(O){const H=Je(O.deviceId),z=Q(O),Se=!!(!i||z.cancelled||O.status==="closed");return`
                  <section class="pacom-section" data-role="wo-workbench">
                    <div class="pacom-section-head">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <button type="button" class="pacom-btn" data-expand-wo="${n(O.id)}">← 返回运维工单列表</button>
                        <h2 class="pacom-section-title">${n(O.title)}</h2>
                        <span class="pacom-badge pacom-badge--accent">${n(t.mode==="demo"?z.cmmsNo:O.id)}</span>
                        ${z.cancelled?'<span class="pacom-badge pacom-badge--neutral">已取消</span>':""}
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <select class="pacom-select" name="woStatus-${n(O.id)}" data-wo-status="${n(O.id)}" aria-label="更新工单状态" ${Se?"disabled":""}>
                          ${["open","assigned","in_progress","resolved","closed"].map(_=>`<option value="${_}" ${O.status===_?"selected":""}>${hn[_]}</option>`).join("")}
                          ${t.mode==="demo"?`<option value="cancelled" ${z.cancelled?"selected":""}>已取消</option>`:""}
                        </select>
                      </div>
                    </div>
                    ${fe===O.id?`
                        <form data-close-wo-form="${n(O.id)}" class="pacom-card" style="gap:10px;">
                          <strong role="heading" aria-level="3" style="font-size:13px;">流转至「${hn[qe]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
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
                    ${t.mode==="live"?`<div class="pacom-card"><p>${n(O.description)}</p><div class="pacom-kv-grid">
                      <span>关联设备</span><span>${n(H.name)}</span><span>负责人</span><span>${n(O.assigneeId||"待分派")}</span>
                      <span>创建时间</span><span>${n(O.createdAt)}</span><span>更新时间</span><span>${n(O.updatedAt)}</span></div>
                      ${O.deviceId?`<button class="pacom-btn" data-locate-home="${n(O.deviceId)}" data-device-floor="${n(O.floorId)}">定位设备</button>`:""}</div>`:`<div class="pacom-wo-workbench">
                      <div style="display:flex; flex-direction:column; gap:14px;">
                        <div class="pacom-card" style="gap:10px;">
                          <strong role="heading" aria-level="3" style="font-size:14px;">工单描述与现场检查任务清单</strong>
                          <div class="pacom-row-sub">${n(O.description)}</div>
                          <div style="display:flex; flex-direction:column; gap:6px;">
                            ${z.tasks.map(_=>`
                                <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; font-size:13px; padding:8px 12px; border-radius:10px; background:var(--pacom-surface-primary);">
                                  <span style="display:inline-flex; align-items:center; gap:8px;">
                                    <input type="checkbox" name="woTask-${n(_.id)}" data-wo-task="${n(O.id)}" data-task-id="${n(_.id)}" ${_.done?"checked":""} ${Se?"disabled":""} />
                                    <span>${n(_.label)}</span>
                                  </span>
                                  ${_.unit?`<span class="pacom-row-sub">实测：${n(_.reading??"--")} ${n(_.unit)}</span>`:""}
                                </label>`).join("")}
                          </div>
                        </div>
                        <div class="pacom-card" style="gap:8px;">
                          <strong role="heading" aria-level="3" style="font-size:14px;">全生命周期操作历史</strong>
                          <div style="display:flex; flex-direction:column; gap:6px; font-size:13px; color:var(--pacom-text-body);">
                            ${z.history.map(_=>`<span>• <span class="pacom-row-sub">${n(_.at)}</span> — ${n(_.text)}</span>`).join("")}
                          </div>
                        </div>
                      </div>
                      <div class="pacom-card" style="gap:10px;">
                        <strong role="heading" aria-level="3" style="font-size:14px;">工单摘要与费用核算</strong>
                        <div class="pacom-kv-grid">
                          <span class="pacom-kv-label">内部编号</span><span><code>${n(O.id)}</code></span>
                          <span class="pacom-kv-label">CMMS 同步</span><span><code>${n(z.cmmsNo)}</code> ｜ 已同步</span>
                          <span class="pacom-kv-label">关联设备</span><span>${n(H.name)}（${n(H.zone)}）</span>
                          <span class="pacom-kv-label">处理工作组</span><span>${n(z.assigneeGroup)}</span>
                          <span class="pacom-kv-label">费用核算</span><span>预估 ${n(z.estCost)} / 实际 ${n(z.actualCost)}</span>
                          <span class="pacom-kv-label">故障根因</span><span>${n(z.cause??"待完单填写")}</span>
                          <span class="pacom-kv-label">处置方案</span><span>${n(z.solution??"待完单填写")}</span>
                        </div>
                        <div style="display:flex; gap:8px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle);">
                          <button class="pacom-btn" data-go-ts="${n(O.deviceId??"")}">查看时序 →</button>
                          <button class="pacom-btn" data-locate-home="${n(O.deviceId??"")}" data-device-floor="${n(O.floorId)}">定位设备 →</button>
                        </div>
                      </div>
                    </div>`}
                  </section>`}return`
                <section class="pacom-table-card">
                  <div class="pacom-table-toolbar">
                    <div class="pacom-table-toolbar-group" style="flex:1; min-width:min(220px,100%);">
                      <input class="pacom-input" name="woSearch" style="max-width:240px;" data-alarm-search placeholder="搜索工单标题、编号或设备…" value="${n(oe)}" aria-label="搜索工单" />
                      <div class="pacom-tabs" role="group" aria-label="工单状态筛选">
                        <button class="pacom-tab" aria-pressed="${q==="all"}" data-wo-pill="all">全部</button>
                        <button class="pacom-tab" aria-pressed="${q==="open"}" data-wo-pill="open">进行中</button>
                        <button class="pacom-tab" aria-pressed="${q==="resolved"}" data-wo-pill="resolved">已解决</button>
                        <button class="pacom-tab" aria-pressed="${q==="closed"}" data-wo-pill="closed">已关闭</button>
                        ${t.mode==="demo"?`<button class="pacom-tab" aria-pressed="${q==="cancelled"}" data-wo-pill="cancelled">已取消</button>`:""}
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
                            ${Pe.map(H=>{const z=Je(H.deviceId),Se=Q(H),_=!!(!i||Se.cancelled||H.status==="closed");return`
                                  <tr>
                                    <td>
                                      <div style="font-weight:500; display:flex; align-items:center; gap:6px;">
                                        <span>${n(H.title)}</span>
                                        ${Se.cancelled?'<span class="pacom-badge pacom-badge--neutral">已取消</span>':""}
                                      </div>
                                      <div class="pacom-row-sub">${n(H.description)} ｜ <code>${n(H.id)}</code></div>
                                    </td>
                                    <td>
                                      <div style="font-weight:500;">${n(z.name)}</div>
                                      <div class="pacom-row-sub">${n(z.zone)}</div>
                                    </td>
                                    <td>
                                      ${t.mode==="live"?n(H.assigneeId||"待分派"):`<div style="font-weight:500;"><code>${n(Se.cmmsNo)}</code> <span class="pacom-badge pacom-badge--online">已同步</span></div>
                                      <div class="pacom-row-sub">${n(Se.assigneeGroup)} ｜ 预估 ${n(Se.estCost)}</div>`}
                                    </td>
                                    <td>
                                      <div style="display:flex; justify-content:flex-end; gap:6px; align-items:center;">
                                        <select class="pacom-select" name="woStatusList-${n(H.id)}" data-wo-status="${n(H.id)}" aria-label="更新工单状态" ${_?"disabled":""}>
                                          ${["open","assigned","in_progress","resolved","closed"].map(ee=>`<option value="${ee}" ${H.status===ee?"selected":""}>${hn[ee]}</option>`).join("")}
                                          ${t.mode==="demo"?`<option value="cancelled" ${Se.cancelled?"selected":""}>已取消</option>`:""}
                                        </select>
                                        <button class="pacom-btn" data-expand-wo="${n(H.id)}">进入详情 →</button>
                                      </div>
                                    </td>
                                  </tr>
                                  ${fe===H.id?`
                                      <tr class="pacom-table-detail-row">
                                        <td colspan="4">
                                          <form data-close-wo-form="${n(H.id)}" style="display:flex; flex-direction:column; gap:8px; padding:12px; border-radius:12px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-xs);">
                                            <strong role="heading" aria-level="3" style="font-size:13px;">流转至「${hn[qe]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
                                            <div class="pacom-work-order-fields">
                                              <input class="pacom-input" name="cause" placeholder="故障根因（如：Modbus 端子松动）" value="${n(Se.cause??"")}" required />
                                              <input class="pacom-input" name="solution" placeholder="处置方案（如：紧固端子并重启采集确认回读）" value="${n(Se.solution??"")}" required />
                                              <input class="pacom-input" name="actualCost" placeholder="实际费用（如 ¥380）" value="${n(Se.actualCost==="--"?"":Se.actualCost)}" />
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
    `}),y.bind(e,{onToggle:()=>{g=!g,X(),g&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{g=!1},onPick:O=>{f=O,g=!1,ve.clear(),le=null,G=null,ae=null,fe=null,ue="",Le="",ie()}}),e.querySelectorAll("[data-main-tab]").forEach(O=>{O.addEventListener("click",()=>{m=O.dataset.mainTab??"alarms",ue="",X()})}),e.querySelectorAll("[data-kpi-filter]").forEach(O=>{O.addEventListener("click",()=>{const H=O.dataset.kpiFilter;ue="",H==="workorders"?(m="workorders",q=q==="open"?"all":"open"):(H==="active"||H==="acknowledged")&&(m="alarms",$=$===H?"all":H),X()})}),e.querySelectorAll("[data-status-pill]").forEach(O=>{O.addEventListener("click",()=>{$=O.dataset.statusPill??"all",X()})}),e.querySelectorAll("[data-wo-pill]").forEach(O=>{O.addEventListener("click",()=>{q=O.dataset.woPill??"all",X()})}),e.querySelector("[data-refresh-alarms]")?.addEventListener("click",()=>{ue="",ie()}),e.querySelector("[data-toggle-group]")?.addEventListener("click",()=>{ne=!ne,X()}),e.querySelector("[data-severity-filter]")?.addEventListener("change",O=>{te=O.currentTarget.value,X()}),e.querySelector("[data-alarm-sort]")?.addEventListener("change",O=>{de=O.currentTarget.value??"impact",X()});const Te=e.querySelector("[data-alarm-search]");Pa(Te,O=>{const H=O.currentTarget,z=H.selectionStart??H.value.length;oe=H.value,X();const Se=e.querySelector("[data-alarm-search]");Se&&(Se.focus(),Se.setSelectionRange(z,z))}),e.querySelectorAll("[data-check-alarm]").forEach(O=>{O.addEventListener("change",()=>{if(!i)return;const H=O.dataset.checkAlarm;H&&(O.checked?ve.add(H):ve.delete(H),X())})}),e.querySelector("[data-batch-ack]")?.addEventListener("click",async()=>{if(!i)return;Le="";const O=new Set(k.filter(z=>z.status==="active"&&!je.has(z.id)).map(z=>z.id)),H=Array.from(ve).filter(z=>O.has(z));if(H.length===0){ve.clear(),X();return}try{for(const z of H)await t.acknowledgeAlarm(z,"告警中心批量确认");ve.clear(),ue=`已批量确认 ${H.length} 条告警。`,await ie()}catch(z){Le=z instanceof Error?z.message:String(z),X()}}),e.querySelectorAll("[data-expand-alarm]").forEach(O=>{O.addEventListener("click",()=>{const H=O.dataset.expandAlarm??null;le=le===H?null:H,ae=null,X(),H&&e.querySelector(`[data-expand-alarm="${CSS.escape(H)}"]`)?.focus({preventScroll:!0})})}),e.querySelectorAll("[data-expand-wo]").forEach(O=>{O.addEventListener("click",()=>{const H=O.dataset.expandWo??null;G=G===H?null:H,X(),H&&e.querySelector(`[data-expand-wo="${CSS.escape(H)}"]`)?.focus({preventScroll:!0})})}),e.querySelectorAll("[data-run-ftt]").forEach(O=>{O.addEventListener("click",()=>{const H=k.find(z=>z.id===O.dataset.runFtt);H&&Fe(H)})}),e.querySelectorAll("[data-open-snooze]").forEach(O=>{O.addEventListener("click",()=>{i&&(ae=O.dataset.openSnooze??null,X())})}),e.querySelector("[data-cancel-snooze]")?.addEventListener("click",()=>{ae=null,X()}),e.querySelectorAll("[data-snooze-form]").forEach(O=>{O.addEventListener("submit",H=>{if(H.preventDefault(),!i)return;const z=O.dataset.snoozeForm;if(!z)return;const Se=new FormData(O),_=String(Se.get("duration")??"24h"),ee=String(Se.get("reason")??"").trim()||"现场核查中";je.set(z,{duration:_,reason:ee}),ve.delete(z),ae=null,ue=`已限时忽略该告警（${_} ｜ ${ee}），可在「已忽略」页签中随时恢复。`,X()})}),e.querySelectorAll("[data-unsnooze]").forEach(O=>{O.addEventListener("click",()=>{if(!i)return;const H=O.dataset.unsnooze;H&&(je.delete(H),ue="已恢复该告警的实时监控。",X())})}),e.querySelectorAll("[data-go-ts]").forEach(O=>{O.addEventListener("click",()=>{const H=O.dataset.goTs??"";window.location.hash=`#analysis?tab=timeseries&device=${encodeURIComponent(H)}`})}),e.querySelectorAll("[data-locate-home]").forEach(O=>{O.addEventListener("click",()=>{const H=O.dataset.locateHome??"",z=O.dataset.deviceFloor;window.location.hash=H&&z?`#home?${new URLSearchParams({floor:z,device:H})}`:"#home"})}),e.querySelectorAll("[data-mark-actioned]").forEach(O=>{O.addEventListener("click",async()=>{if(!i)return;Le="";const H=O.dataset.markActioned;try{await t.acknowledgeAlarm(H,"现场自处理完成（Mark Actioned）"),ve.delete(H),ue="已确认该告警并记录现场处理说明。",await ie()}catch(z){Le=z instanceof Error?z.message:String(z),X()}})}),e.querySelectorAll("[data-to-wo]").forEach(O=>{O.addEventListener("click",async()=>{if(!i)return;Le="";const H=k.find(z=>z.id===O.dataset.toWo);if(H)try{await t.createWorkOrder({floorId:H.floorId,deviceId:H.deviceId,alarmId:H.id,title:`处置告警：${H.title}`,description:H.message}),ue=`已将「${H.title}」转为运维工单。`,await ie()}catch(z){Le=z instanceof Error?z.message:String(z),X()}})}),e.querySelectorAll("[data-wo-status]").forEach(O=>{O.addEventListener("change",async()=>{if(!i)return;const H=O.dataset.woStatus,z=O.value;if(Le="",z==="cancelled"){if(t.mode!=="demo")return;const Se=x.find(_=>_.id===H);if(Se){const _=Q(Se);_.cancelled=!0,_.history.unshift({at:"刚刚",text:"将工单标记为「已取消」（不计入已关闭闭环率）"}),ue="工单已移入「已取消」分类并锁定编辑。",X()}return}if(t.mode==="demo"&&(z==="resolved"||z==="closed")){fe=H,qe=z,X();return}try{O.disabled=!0;const Se=await t.updateWorkOrderStatus(H,z);if(Se?.id!==H||Se.status!==z)throw new Error("尚未收到该工单的状态确认。");const _=x.find(ee=>ee.id===H);_&&Q(_).history.unshift({at:"刚刚",text:`状态变更为「${hn[z]}」`}),ue="工单状态已更新。",await ie()}catch(Se){Le=Se instanceof Error?Se.message:String(Se),await ie()}})}),e.querySelector("[data-cancel-close-wo]")?.addEventListener("click",()=>{fe=null,X()}),e.querySelectorAll("[data-close-wo-form]").forEach(O=>{O.addEventListener("submit",async H=>{if(H.preventDefault(),!i||t.mode!=="demo")return;const z=O.dataset.closeWoForm,Se=new FormData(O),_=String(Se.get("cause")??"").trim(),ee=String(Se.get("solution")??"").trim(),We=String(Se.get("actualCost")??"").trim();try{await t.updateWorkOrderStatus(z,qe);const at=x.find(Ye=>Ye.id===z);if(at){const Ye=Q(at);Ye.cause=_,Ye.solution=ee,We&&(Ye.actualCost=We),Ye.history.unshift({at:"刚刚",text:`流转至「${hn[qe]}」｜ 根因：${_}`})}fe=null,G=z,ue=`工单已更新为「${hn[qe]}」，根因与方案已沉淀归档。`,await ie()}catch(at){Le=at instanceof Error?at.message:String(at),X()}})}),e.querySelectorAll("[data-wo-task]").forEach(O=>{O.addEventListener("change",()=>{if(!i)return;const H=x.find(_=>_.id===O.dataset.woTask);if(!H)return;const Se=Q(H).tasks.find(_=>_.id===O.dataset.taskId);Se&&(Se.done=O.checked),X()})})}await ie()}function va(e){if(typeof e=="number"&&Number.isFinite(e))return String(e);const t=String(e??"");return'"'+(/^\s*[=+@-]|^[\t\r\n]/.test(t)?"'"+t:t).replaceAll('"','""')+'"'}const ac=Ce("chevron-down",12),No=[{id:"energy",label:"能源",desc:"分项能耗、峰谷负荷与节能基线对比"},{id:"environment",label:"环境",desc:"ASHRAE 舒适带、室内温湿度与 CO₂ 空气质量"},{id:"occupancy",label:"占用",desc:"工位与会议室空间利用率分析"},{id:"health",label:"设备健康",desc:"在线率、通信延迟与数采断流分布"},{id:"carbon",label:"碳排放",desc:"等效碳排强度与节能减碳基线"}],nc={energy:{title:"分项能耗构成与节能估算",summary:"已实现月度节省约 ¥ 1,420（潜在可再挖潜 ¥ 680），主要来自非占用时段暖通降载。",items:[{name:"暖通空调系统",pct:54.2,detail:"1,206 kWh",color:"var(--pacom-chart-series-1)"},{name:"智能照明回路",pct:28.6,detail:"637 kWh",color:"var(--pacom-chart-series-2)"},{name:"实验仪器与插座",pct:12.4,detail:"276 kWh",color:"var(--pacom-chart-series-3)"},{name:"网关与公共设施",pct:4.8,detail:"107 kWh",color:"var(--pacom-chart-series-4)"}]},environment:{title:"ASHRAE 舒适带与室内空气质量",summary:"全天温湿度综合达标率 96.2%，室内空间 CO₂ 全程低于 650 ppm。",items:[{name:"温度舒适区间（22–25°C）",pct:96.2,detail:"均温 23.4°C",color:"var(--pacom-chart-series-3)"},{name:"相对湿度达标（40–60%）",pct:94.5,detail:"均湿 51%",color:"var(--pacom-chart-series-1)"},{name:"室内 CO₂ 优良（<600 ppm）",pct:98.1,detail:"峰值 540 ppm",color:"var(--pacom-chart-series-2)"}]},occupancy:{title:"空间类型利用率分布",summary:"工作日 09:30–17:30 为使用高峰，午间与晚间具备进一步节能空间。",items:[{name:"东侧实验区",pct:74,detail:"高频使用",color:"var(--pacom-chart-series-1)"},{name:"702 会议室",pct:62,detail:"日均 4.8 小时",color:"var(--pacom-chart-series-2)"},{name:"西侧办公区",pct:52,detail:"弹性工位",color:"var(--pacom-chart-series-3)"}]},health:{title:"子系统在线与通信健康度",summary:"边缘网关与照明/传感链路运行稳定，1 台 VAV 离线待复核。",items:[{name:"照明与调光回路",pct:100,detail:"全部在线",color:"var(--pacom-status-online)"},{name:"环境传感网络",pct:100,detail:"延迟 18 ms",color:"var(--pacom-chart-series-1)"},{name:"暖通末端控制",pct:50,detail:"1 台离线",color:"var(--pacom-status-warning)"}]},carbon:{title:"碳排放来源拆解",summary:"按华南电网排放因子折算，本周期较基线减少碳排约 86 kgCO₂e。",items:[{name:"暖通制冷碳排",pct:54.2,detail:"634 kgCO₂e",color:"var(--pacom-chart-series-1)"},{name:"照明用电碳排",pct:28.6,detail:"335 kgCO₂e",color:"var(--pacom-chart-series-2)"},{name:"设备与基础负荷",pct:17.2,detail:"201 kgCO₂e",color:"var(--pacom-chart-series-4)"}]}},oc=[{name:"14:00–16:00 峰值时段（主空调主机 + FCU）",pct:88,detail:"峰值 42.6 kW",color:"var(--pacom-status-warning)"},{name:"10:00–12:00 上午高峰（实验区全负荷）",pct:76,detail:"36.8 kW",color:"var(--pacom-chart-series-1)"},{name:"19:00–21:00 晚间值守（基础照明与通风）",pct:29,detail:"14.2 kW",color:"var(--pacom-chart-series-3)"}],Ca=[1,3,4,2,5,6].map(e=>`var(--pacom-chart-series-${e})`);function ql(e){return e<Ca.length?"none":`${4+Math.floor(e/Ca.length)*2} 3`}function Vs(e){return`<svg aria-hidden="true" width="20" height="8" viewBox="0 0 20 8" style="flex:none"><line x1="1" x2="19" y1="4" y2="4" stroke="${Ca[e%Ca.length]}" stroke-width="2" stroke-linecap="round" stroke-dasharray="${ql(e)}"/></svg>`}function Hs(e){let t=0;for(const a of e)t=Math.imul(t,31)+a.charCodeAt(0)>>>0;return t%Ca.length}function sc(e,t){const a=new Set(e),o=new Map([...t].filter(([r])=>a.has(r))),s=new Set(o.values());for(const r of[...a].sort()){if(o.has(r))continue;const i=Hs(r);let p=0,v=i;for(;s.has(v);)p++,v=Math.floor(p/Ca.length)*Ca.length+(i+p)%Ca.length;o.set(r,v),s.add(v)}return o}function ic(e,t){const a=Number(String(e).replaceAll(",","")),o=t??"";return Number.isFinite(a)?o==="kWh"&&Math.abs(a)>=1e4?{value:(a/1e3).toFixed(1),unit:"MWh",title:`精确值：${a.toLocaleString("en-US")} kWh`}:{value:Number.isInteger(a)?a.toLocaleString("en-US"):a.toLocaleString("en-US",{maximumFractionDigits:1}),unit:o,title:`${a.toLocaleString("en-US")} ${o}`.trim()}:{value:e,unit:o,title:`${e} ${o}`.trim()}}function lc(e,t){const a=Math.max(...e.series.map(y=>Math.max(y.value,y.baseline??0)),1),o=46,s=34,r=36,i=Math.max(e.series.length*(o+s)+r*2,620),p=228,v=184,f=132,c=[0,.25,.5,.75,1].map(y=>{const g=Math.round(v-y*f);return`<line x1="${r-8}" y1="${g}" x2="${i-18}" y2="${g}" stroke="color-mix(in oklch, var(--pacom-stroke-light) 55%, transparent)" stroke-dasharray="${y===0?"0":"3 3"}" />`}).join(""),u=e.series.map((y,g)=>{const k=r+g*(o+s),x=Math.max(0,Math.round(y.value/a*f)),b=v-x,m=typeof y.baseline=="number"&&y.value>y.baseline*1.08,$=m?`<rect x="${k-8}" y="34" width="${o+16}" height="${v-34}" rx="8" fill="color-mix(in oklch, var(--pacom-status-critical) 9%, transparent)" />`:"",q=typeof y.baseline=="number"?`<line x1="${k-5}" y1="${Math.round(v-y.baseline/a*f)}" x2="${k+o+5}" y2="${Math.round(v-y.baseline/a*f)}" stroke="var(--pacom-chart-series-2)" stroke-width="1.5" stroke-dasharray="3 2" opacity="0.6" />`:"",te=t&&(m||g===1)?`<g><title>${m?"事件：告警触发 / 负荷超基线":"事件：执行节能排程下发"}</title><circle cx="${k+o/2}" cy="18" r="7" fill="${m?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"}" /><text x="${k+o/2}" y="21" text-anchor="middle" font-size="8.5" font-weight="500" fill="var(--pacom-surface-card)">${m?"!":"S"}</text></g>`:"",de=y.value>=1e4?`${(y.value/1e3).toFixed(1)}k`:y.value.toLocaleString("en-US");return`
        ${$}
        ${q}
        ${te}
        <g>
          <title>${n(y.label)}：实测 ${y.value.toLocaleString("en-US")} ${n(e.unit)}${y.baseline!==void 0?` / 基线 ${y.baseline.toLocaleString("en-US")} ${n(e.unit)}`:""}</title>
          <rect x="${k}" y="${b}" width="${o}" height="${x}" rx="7" fill="${m?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"}" opacity="0.88" />
        </g>
        <text x="${k+o/2}" y="${b-8}" text-anchor="middle" font-size="11" font-weight="500" fill="var(--pacom-text-primary)">${de}</text>
        <text x="${k+o/2}" y="${v+22}" text-anchor="middle" font-size="11" fill="var(--pacom-text-secondary)">${n(y.label)}</text>
      `}).join("");return`
    <svg viewBox="0 0 ${i} ${p}" style="width:100%; height:232px; display:block;" role="img" aria-label="${n(e.category)} 趋势图">
      ${c}
      ${u}
    </svg>
  `}function rc(e){const t=e.connectivity==="offline";if(e.category==="hvac"){const a=Number(e.telemetry.setpoint?.value??24);return[{id:`${e.id}:temp`,deviceId:e.id,deviceName:e.name,pointKey:"temp",label:"室内温度",unit:"°C",points:t?[23.8,24,24.1,null,null,null,null,null]:[a+.8,a+.6,a+.3,a,a-.2,a+.1,a+.2,a],offline:t},{id:`${e.id}:setpoint`,deviceId:e.id,deviceName:e.name,pointKey:"setpoint",label:"设定温度",unit:"°C",points:t?[24,24,24,null,null,null,null,null]:[a,a,a,a,a,a,a,a],offline:t},{id:`${e.id}:valve`,deviceId:e.id,deviceName:e.name,pointKey:"valve",label:"冷阀开度",unit:"%",points:t?[42,46,51,null,null,null,null,null]:[20,24,38,62,74,68,52,30],offline:t}]}if(e.category==="lighting"){const a=Number(e.telemetry.dimming?.value??60);return[{id:`${e.id}:dimming`,deviceId:e.id,deviceName:e.name,pointKey:"dimming",label:"回路亮度",unit:"%",points:[0,0,Math.round(a*.8),a,a,Math.round(a*.6),a,Math.round(a*.9)],offline:t},{id:`${e.id}:power`,deviceId:e.id,deviceName:e.name,pointKey:"power",label:"实时功率",unit:"W",points:[12,12,220,285,290,175,280,245],offline:t}]}if(e.category==="sensor"){const a=Number(e.telemetry.temp?.value??23.4);return[{id:`${e.id}:temp`,deviceId:e.id,deviceName:e.name,pointKey:"temp",label:"室内温度",unit:"°C",points:[a-.5,a-.3,a,a+.3,a+.5,a+.2,a+.1,a],offline:t},{id:`${e.id}:co2`,deviceId:e.id,deviceName:e.name,pointKey:"co2",label:"CO₂ 浓度",unit:"ppm",points:[410,415,440,520,580,540,495,430],offline:t},{id:`${e.id}:humidity`,deviceId:e.id,deviceName:e.name,pointKey:"humidity",label:"相对湿度",unit:"%RH",points:[49,50,51,52,53,51,50,49],offline:t}]}return[{id:`${e.id}:latency`,deviceId:e.id,deviceName:e.name,pointKey:"latency",label:"心跳延迟",unit:"ms",points:[16,18,17,19,18,17,18,18],offline:t}]}function cc(e){const t=e.points.filter(p=>typeof p=="number");if(!t.length)return{min:"-",avg:"-",max:"-",curr:"离线"};const a=Math.min(...t),o=Math.max(...t),s=t.reduce((p,v)=>p+v,0)/t.length,r=e.points[e.points.length-1],i=p=>Math.abs(p)<100&&!Number.isInteger(p)?p.toFixed(1):Math.round(p).toString();return{min:i(a),avg:s.toFixed(Math.abs(s)<100?1:0),max:i(o),curr:typeof r=="number"?i(r):"离线"}}function dc(e,t,a){const o=["00:00","03:00","06:00","09:00","12:00","15:00","18:00","21:00"];if(!e.length)return'<div class="pacom-empty-state"><strong>尚未勾选设备测点</strong><span>请在左侧展开设备并勾选 1 个或多个测点以开始多点时序对比。</span></div>';const s=(i,p)=>{const b=[];for(const G of i)for(const ae of G.points)typeof ae=="number"&&b.push(ae);const m=b.length?Math.min(...b)*.92:0,$=b.length?Math.max(...b)*1.08:100,q=Math.max($-m,1),te=[0,.5,1].map(G=>{const ae=Math.round(26+106*(1-G)),fe=(m+q*G).toFixed(q<15?1:0);return`
          <line x1="44" y1="${ae}" x2="662" y2="${ae}" stroke="color-mix(in oklch, var(--pacom-stroke-light) 50%, transparent)" stroke-dasharray="${G===0?"0":"3 3"}" />
          <text x="38" y="${ae+3}" text-anchor="end" font-size="10" fill="var(--pacom-text-secondary)">${fe}</text>
        `}).join(""),de=o.map((G,ae)=>`<text x="${44+ae/(o.length-1)*618}" y="152" text-anchor="middle" font-size="10" fill="var(--pacom-text-secondary)">${G}</text>`).join(""),ne=i.map((G,ae)=>{const fe=Ca[G.colorIdx%Ca.length],qe=G.points,ve=[];let je=44,Oe=26+106/2,Y=!1;qe.forEach((D,E)=>{const T=44+E/(qe.length-1)*618;if(typeof D=="number"){const B=26+106*(1-(D-m)/q);ve.push(`${T.toFixed(1)},${B.toFixed(1)}`),je=T,Oe=B}else Y=!0});const re=a?qe.map((D,E)=>{if(typeof D!="number")return null;const T=44+E/(qe.length-1)*618,K=26+106*(1-(D*.96-m)/q);return`${T.toFixed(1)},${K.toFixed(1)}`}).filter(Boolean).join(" "):"";return`
          ${re?`<polyline fill="none" stroke="${fe}" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.42" points="${re}" />`:""}
          ${ve.length?`<polyline fill="none" stroke="${fe}" stroke-width="2" stroke-dasharray="${ql(G.colorIdx)}" stroke-linecap="round" stroke-linejoin="round" points="${ve.join(" ")}" />`:""}
          ${Y?`<line x1="${je.toFixed(1)}" y1="${Oe.toFixed(1)}" x2="662" y2="${Oe.toFixed(1)}" stroke="var(--pacom-status-offline)" stroke-width="1.6" stroke-dasharray="4 4" /><text x="658" y="${Oe-6}" text-anchor="end" font-size="10" fill="var(--pacom-status-warning)">No Data（断流离线）</text>`:""}
        `}).join(""),oe=`
      <g><title>09:00 自动执行早间预冷排程</title><circle cx="${44+3/7*618}" cy="12" r="6" fill="var(--pacom-chart-series-1)" /><text x="${44+3/7*618}" y="14.8" text-anchor="middle" font-size="7.5" font-weight="500" fill="var(--pacom-surface-card)">S</text></g>
      <g><title>15:00 VAV-02 通信离线告警</title><circle cx="${44+5/7*618}" cy="12" r="6" fill="var(--pacom-status-warning)" /><text x="${44+5/7*618}" y="15" text-anchor="middle" font-size="8" fill="var(--pacom-surface-card)">!</text></g>
    `,le=i.map((G,ae)=>{const fe=cc(G);return`
          <tr>
            <td><span style="display:inline-flex; align-items:center; gap:6px;">${Vs(G.colorIdx)}${n(G.deviceName)} ｜ ${n(G.label)}</span></td>
            <td><strong>${n(fe.curr)}</strong> <span class="pacom-row-sub">${n(G.unit)}</span></td>
            <td>${n(fe.min)} <span class="pacom-row-sub">${n(G.unit)}</span></td>
            <td>${n(fe.avg)} <span class="pacom-row-sub">${n(G.unit)}</span></td>
            <td>${n(fe.max)} <span class="pacom-row-sub">${n(G.unit)}</span></td>
          </tr>`}).join("");return`
      <div class="pacom-card" style="padding:14px 16px; gap:10px;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
          <strong role="heading" aria-level="3" style="font-size:13px;">${n(p)}</strong>
          <div style="display:flex; gap:10px; flex-wrap:wrap; font-size:12px;">
            ${i.map((G,ae)=>`<span style="display:inline-flex; align-items:center; gap:5px;">${Vs(G.colorIdx)}${n(G.deviceName)}｜${n(G.label)}</span>`).join("")}
          </div>
        </div>
        <svg viewBox="0 0 680 158" style="width:100%; height:158px; display:block;">
          ${te}
          ${de}
          ${oe}
          ${ne}
        </svg>
        <div class="pacom-table-wrap" data-scroll-pane="${n(p)}" style="border-top:var(--hw) solid var(--pacom-border-subtle); padding-top:6px;">
          <table class="pacom-table" style="font-size:12px;">
            <thead><tr><th>测点</th><th>当前值</th><th>最小值 (Min)</th><th>平均值 (Avg)</th><th>最大值 (Max)</th></tr></thead>
            <tbody>${le}</tbody>
          </table>
        </div>
      </div>
    `};if(t==="shared")return s(e,"单图叠合对比（Shared）");const r=new Map;for(const i of e){const p=r.get(i.unit)??[];p.push(i),r.set(i.unit,p)}return Array.from(r.entries()).map(([i,p])=>s(p,`按单位分组泳道（${i}）`)).join("")}function pc(e){const t=[["时段",`数值 (${e.unit})`,`基线 (${e.unit})`].map(va).join(","),...e.series.map(r=>[r.label,r.value,r.baseline].map(va).join(","))],a=new Blob([`\uFEFF${t.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),o=URL.createObjectURL(a),s=document.createElement("a");s.href=o,s.download=`pacom-${e.category}-${e.range}.csv`,s.click(),URL.revokeObjectURL(o)}function uc(e){const t=["00:00","03:00","06:00","09:00","12:00","15:00","18:00","21:00"],a=["时间",...e.map(p=>`${p.deviceName}｜${p.label}(${p.unit})`)].map(va).join(","),o=t.map((p,v)=>[p,...e.map(f=>f.points[v]??"No Data")].map(va).join(",")),s=new Blob([`\uFEFF${[a,...o].join(`
`)}`],{type:"text/csv;charset=utf-8;"}),r=URL.createObjectURL(s),i=document.createElement("a");i.href=r,i.download="pacom-timeseries-export.csv",i.click(),URL.revokeObjectURL(r)}async function mc(e,t,a){const o=new URLSearchParams(window.location.hash.split("?")[1]??""),s=o.get("tab"),r=o.get("cat"),i=o.get("device"),p=o.get("points"),v=o.get("mode"),f=o.get("interval");let c=s==="timeseries"?"timeseries":r&&No.some(He=>He.id===r)?r:"energy",u="7d",y="2026-11-16",g="2026-11-23";const k=await t.getSpatialTree(),x=Na(k,a.scope),b=!!a.scope.allowedZoneIds?.length||a.role==="operator"||a.role==="space_user",m=t.mode!=="demo";function $(He){if(x.projects.length===0)return{scope:{level:"all-projects"},scopeId:"",scopeLabel:"暂无授权空间",floorIds:[]};if(He.level==="all-projects")return{scope:He,scopeId:"",scopeLabel:"全部项目",floorIds:x.floors.map(z=>z.id)};const Pe=x.floors[0],Te=Pe?x.buildings.find(z=>z.id===Pe.buildingId):x.buildings[0],O=Te?x.projects.find(z=>z.id===Te.projectId):x.projects[0],H=()=>Pe&&Te&&O?{scope:{level:"floor",projectId:O.id,buildingId:Te.id,floorId:Pe.id},scopeId:Pe.id,scopeLabel:`${O.name} / ${Te.name} / ${Pe.name}`,floorIds:[Pe.id]}:Te&&O?{scope:{level:"building",projectId:O.id,buildingId:Te.id},scopeId:b?"":Te.id,scopeLabel:`${O.name} / ${Te.name}`,floorIds:[]}:{scope:{level:"project",projectId:O.id},scopeId:b?"":O.id,scopeLabel:O.name,floorIds:[]};if(He.level==="floor"){const z=x.floors.find(Se=>Se.id===He.floorId);if(z){const Se=x.buildings.find(ee=>ee.id===z.buildingId),_=Se?x.projects.find(ee=>ee.id===Se.projectId):void 0;return{scope:{level:"floor",projectId:_?.id??He.projectId,buildingId:Se?.id??He.buildingId,floorId:z.id},scopeId:z.id,scopeLabel:[_?.name,Se?.name,z.name].filter(Boolean).join(" / "),floorIds:[z.id]}}return H()}if(He.level==="building"){const z=x.buildings.find(Se=>Se.id===He.buildingId);if(z){const Se=x.projects.find(_=>_.id===z.projectId);return{scope:{level:"building",projectId:Se?.id??He.projectId,buildingId:z.id},scopeId:b?"":z.id,scopeLabel:[Se?.name,z.name].filter(Boolean).join(" / "),floorIds:x.floors.filter(_=>_.buildingId===z.id).map(_=>_.id)}}return H()}if(He.level==="project"){const z=x.projects.find(Se=>Se.id===He.projectId);if(z){const Se=new Set(x.buildings.filter(_=>_.projectId===z.id).map(_=>_.id));return{scope:{level:"project",projectId:z.id},scopeId:b?"":z.id,scopeLabel:z.name,floorIds:x.floors.filter(_=>Se.has(_.buildingId)).map(_=>_.id)}}return H()}return H()}const q=$(on());let te=q.scope;const de=Yn();let ne=!1,oe=q.scopeId,le=q.scopeLabel,G=q.floorIds,ae="chart",fe=!m,qe="breakdown",ve=!1,je=[],Oe=null,Y=null,re=0,D=0,E=[],T=!1,B="",K=[];const ue=new Map;let Le=[],tt=new Map;const Q=new Set,ie=new Set;let Je=[];function Fe(He){if(ue.clear(),Le=[],m){Q.clear(),ie.clear(),Je=[];return}K.forEach(Te=>{const O=rc(Te).map(H=>({...H,colorIdx:Hs(H.id)}));ue.set(Te.id,O),Le.push(...O)}),Q.clear(),ie.clear();const Pe=[];if(He&&p?p.split(",").forEach(Te=>{Le.some(O=>O.id===Te)&&Pe.push(Te)}):He&&i&&ue.has(i)&&(ue.get(i)??[]).slice(0,2).forEach(Te=>Pe.push(Te.id)),!Pe.length){const Te=K.find(z=>z.category==="hvac"),O=K.find(z=>z.category==="sensor"),H=K.find(z=>z.category==="lighting");Te&&(ue.get(Te.id)??[]).slice(0,2).forEach(z=>Pe.push(z.id)),O&&(ue.get(O.id)??[]).slice(0,1).forEach(z=>Pe.push(z.id)),H&&(ue.get(H.id)??[]).slice(0,1).forEach(z=>Pe.push(z.id)),Pe.length||Le.slice(0,3).forEach(z=>Pe.push(z.id))}Pe.forEach(Te=>Q.add(Te)),K.filter((Te,O)=>O<2||(ue.get(Te.id)??[]).some(H=>Q.has(H.id))).forEach(Te=>ie.add(Te.id)),Je=[{id:"fav-hvac",name:"空调温控与 CO₂ 联动对照",pointIds:Le.filter(Te=>Te.pointKey==="temp"||Te.pointKey==="setpoint"||Te.pointKey==="co2").slice(0,4).map(Te=>Te.id),mode:"grouped",interval:"1h"},{id:"fav-light",name:"照明回路亮度与功率对比",pointIds:Le.filter(Te=>Te.pointKey==="dimming"||Te.pointKey==="power").slice(0,4).map(Te=>Te.id),mode:"grouped",interval:"15m"}]}async function X(He){if(m)return;const Pe=++D,Te=[...G];He||(K=[],Fe(!1));const O=await Promise.allSettled(Te.map(async H=>ka(await t.getFloorDevices(H),H,a.scope)));Pe===D&&(E=Te.filter((H,z)=>O[z]?.status==="rejected"),K=O.flatMap(H=>H.status==="fulfilled"?H.value:[]),Fe(He),!He&&c==="timeseries"&&Ke())}await X(!0);let F=v==="shared"||v==="grouped"?v:"grouped",me=f==="15m"||f==="1h"||f==="1d"?f:"1h",Ze=!1,se="";function Ie(){return u==="custom"&&!m?"30d":u==="custom"?"7d":u}async function $e(){const He=++re,Pe=oe,Te=le,O=c==="timeseries"?"energy":c,H=Ie();if(!Pe){Oe=null,Y=null,je=[],B="";const z=new Set(G),Se=b?x.floors.filter(ee=>z.has(ee.id)).map(ee=>{const We=x.buildings.find(Ye=>Ye.id===ee.buildingId),at=x.projects.find(Ye=>Ye.id===We.projectId);return{id:ee.id,label:[at.name,We.name,ee.name].join(" / "),key:ca({level:"floor",projectId:at.id,buildingId:We.id,floorId:ee.id})}}):x.projects.map(ee=>({id:ee.id,label:ee.name,key:ca({level:"project",projectId:ee.id})}));if(T=Se.length>0&&c!=="timeseries",Ke(),!T)return;const _=await Promise.all(Se.map(async ee=>{try{const We=await t.getAnalysisReport(O,H,ee.id);if(We.scopeId!==ee.id||We.category!==O||We.range!==H)throw Error("返回的报表范围不符");const at=We.kpis[0];return{...ee,value:at?[at.label,at.value,at.unit].filter(Boolean).join(" "):"暂无指标"}}catch(We){return{...ee,value:ga(We).status==="forbidden"?"无权查看报表":"报表读取失败"}}}));if(He!==re)return;je=_,T=!1,Ke();return}T=!0,B="",Ke();try{const z=await t.getAnalysisReport(O,H,Pe);if(He!==re)return;if(z?.scopeId!==Pe||z.category!==O||z.range!==H)throw new Error("报表范围、分类或期间与当前选择不一致，请重新加载。");Oe=z,Y={scopeId:Pe,scopeLabel:Te,category:O,range:H},T=!1,Ke()}catch(z){if(He!==re)return;Oe=null,Y=null,T=!1,B=z instanceof Error?z.message:String(z),Ke()}}function Ke(){if(ne&&de.deferWhileComposing(Ke))return;if(!x.projects.length){La(e,"analysis",{scrollContext:[c,ca(te)],body:`
          <div class="pacom-workspace-tools">
            ${de.render({placement:"content",tree:x,session:a,scope:te,isOpen:ne})}
          </div>

          <div class="pacom-content-page">
            <div class="pacom-card">
              <div class="pacom-empty-state">
                <strong>当前无可分析空间</strong>
                <span>您的账号暂未分配可查看的项目或楼层范围，请联系管理员授权。</span>
              </div>
            </div>
          </div>
      `});return}const He=c==="timeseries",Pe=c==="timeseries"?"energy":c,Te=Ie(),O=!!(!T&&!B&&Oe&&Y&&Y.scopeId===oe&&Y.category===Pe&&Y.range===Te),H=No.find(w=>w.id===Pe)??No[0],z=O?Oe:null,Se=te.level==="floor"?te.floorId:null,_=Se?x.floors.find(w=>w.id===Se):x.floors.find(w=>G.includes(w.id)&&!!w.plan?.imageUrl),ee=z?z.zoneBreakdown.filter(w=>w.status==="warning"):[],We=nc[Pe],at=z?Math.max(...z.zoneBreakdown.map(w=>w.value),1):1,Ye=Le.filter(w=>Q.has(w.id));tt=sc(Ye.map(w=>w.id),tt);for(const w of Le)w.colorIdx=tt.get(w.id)??Hs(w.id);const vt=He?!E.length&&!m&&!T&&Ye.length>0:O;La(e,"analysis",{scrollContext:[c,ca(te)],body:`
          <div class="pacom-workspace-tools">
            ${de.render({placement:"content",tree:x,session:a,scope:te,isOpen:ne})}
            <div class="pacom-workspace-actions">
              <select class="pacom-select" name="analysisRange" data-range-select aria-label="选择时间范围" style="height:32px; width:108px;">
                <option value="today" ${u==="today"?"selected":""}>今日</option>
                <option value="7d" ${u==="7d"?"selected":""}>近 7 天</option>
                <option value="30d" ${u==="30d"?"selected":""}>近 30 天</option>
                ${m?"":`<option value="custom" ${u==="custom"?"selected":""}>自定义范围</option>`}
              </select>
              <button class="pacom-btn" data-export-csv="1" ${vt?"":"disabled"}>导出 CSV</button>
              ${!He&&oe?`<button class="pacom-btn ${ve?"pacom-btn--primary":""}" data-toggle-canvas="1">${ve?"关闭对照":"空间对照"}</button>`:""}
            </div>
          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="分析维度">
            ${No.map(w=>`<button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${c===w.id}" data-cat="${w.id}">${w.label}</button>`).join("")}
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${c==="timeseries"}" data-cat="timeseries">多点时序</button>
          </nav>
          ${u==="custom"?`
              <div class="pacom-header-toolbar" style="justify-content:flex-end;">
                <div style="display:inline-flex; align-items:center; gap:8px; font-size:12px;">
                  <span class="pacom-row-sub">自定义统计区间（最长支持 371 天）：</span>
                  <input class="pacom-input" name="customStart" type="date" style="width:136px; height:28px;" value="${n(y)}" data-custom-start />
                  <span class="pacom-row-sub">至</span>
                  <input class="pacom-input" name="customEnd" type="date" style="width:136px; height:28px;" value="${n(g)}" data-custom-end />
                </div>
              </div>`:""}


        ${!oe&&!He?`<section class="pacom-settings-card pacom-project-directory" aria-label="${b?"分楼层分析":"分项目分析"}"><h3 class="pacom-section-title">${b?"授权楼层":"项目"} · ${H?.label??Pe}</h3>
                ${T?'<p role="status">正在读取各范围的报表…</p>':je.map(w=>`<button type="button" class="pacom-project-directory-row" data-global-space-pick="${n(w.key)}">
                <strong>${n(w.label)}</strong><span>${n(w.value)} ${Ce("chevron-right",16)}</span></button>`).join("")||"<p>暂无可分析的楼层</p>"}
              </section>`:He?m?`
              <div class="pacom-content-page">
                <div class="pacom-card">
                  <div class="pacom-empty-state">
                    <strong>暂未接入实时历史时序接口</strong>
                    <span>当前正式环境不生成合成历史曲线，待后端开放多点历史遥测接口后启用对比与导出。</span>
                  </div>
                </div>
              </div>`:`
            ${E.length?`<p role="status">${E.length} 个楼层的设备点位尚未读取，完整时序清单暂不能导出。<button type="button" class="pacom-btn" data-retry-points>重新读取</button></p>`:""}
            <div class="pacom-subnav-layout">
              <aside class="pacom-left-pane" style="--pacom-sidebar-width:296px;">
                <div class="pacom-pane-toolbar">
                  <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span role="heading" aria-level="2">设备 → 测点树</span>
                    <span class="pacom-row-sub">已选 ${Ye.length} 个测点</span>
                  </div>
                  <div style="display:flex; flex-direction:column; gap:4px;">
                    <span class="pacom-row-sub">常用收藏视图</span>
                    ${Je.map(w=>`<button type="button" class="pacom-btn" style="height:28px; justify-content:flex-start; font-size:12px;" data-load-fav="${n(w.id)}">${Ce("star",14)}<span style="overflow:hidden;text-overflow:ellipsis;">${n(w.name)}</span></button>`).join("")}
                    <button type="button" class="pacom-btn pacom-btn--ghost" style="height:26px; font-size:12px;" data-save-fav="1">+ 保存当前为收藏</button>
                  </div>
                </div>
                <div class="pacom-list">
                  ${K.map(w=>{const j=ue.get(w.id)??[],P=ie.has(w.id),R=j.filter(ce=>Q.has(ce.id)).length;return`
                        <div style="display:flex; flex-direction:column; gap:2px;">
                          <button type="button" class="pacom-row" data-ts-expand="${n(w.id)}" style="cursor:pointer; justify-content:space-between;" title="${n(w.name)}">
                            <div style="display:flex; align-items:center; gap:6px; min-width:0; flex:1;">
                              <span style="display:inline-flex; transition:transform 140ms ease; transform:rotate(${P?"0deg":"-90deg"}); opacity:0.65;">${ac}</span>
                              <div style="min-width:0; flex:1; text-align:left;">
                                <div class="pacom-row-title" style="font-size:13px;">${n(w.name)}</div>
                                <div class="pacom-row-sub">${j.length} 个测点 ｜ ${w.connectivity==="online"?"在线":"离线"}</div>
                              </div>
                            </div>
                            ${R>0?`<span class="pacom-badge pacom-badge--accent">${R}</span>`:""}
                          </button>
                          ${P?`<div style="display:flex; flex-direction:column; gap:2px; padding-left:20px; padding-bottom:4px;">
                                  ${j.map(ce=>{const xe=Q.has(ce.id);return`
                                        <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding:5px 8px; border-radius:var(--pacom-control-radius); cursor:pointer; font-size:12px; background:${xe?"var(--pacom-surface-recessed)":"transparent"};">
                                          <span style="display:inline-flex; align-items:center; gap:6px;">
                                            <input type="checkbox" name="tsPoint-${n(ce.id)}" data-ts-point="${n(ce.id)}" ${xe?"checked":""} />
                                            ${Vs(ce.colorIdx)}
                                            <span style="color:var(--pacom-text-primary);">${n(ce.label)}</span>
                                          </span>
                                          <span class="pacom-row-sub">${n(ce.unit)}</span>
                                        </label>`}).join("")}
                                </div>`:""}
                        </div>`}).join("")}
                </div>
              </aside>
              <div class="pacom-subnav-main">
                ${se?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${n(se)}</span></div>`:""}
                <div class="pacom-section-head">
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    <h2 class="pacom-section-title">多测点实时遥测对比（Time Series）</h2>
                    <span class="pacom-row-sub" style="display:inline-flex; align-items:center; gap:6px;">${Ce("clock",12)} 排程(S) ｜ ${Ce("triangle-alert",12)} 告警(!) ｜ 虚线为断流/上周同期</span>
                  </div>
                  <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                    <label style="display:inline-flex; align-items:center; gap:6px; font-size:12px; color:var(--pacom-text-secondary); cursor:pointer;">
                      <span>对比上周同期</span>
                      <button type="button" class="pacom-switch" role="switch" aria-checked="${Ze}" data-ts-compare="1" aria-label="叠加对比上周同期曲线">
                        <span class="pacom-switch-thumb"></span>
                      </button>
                    </label>
                    <select class="pacom-select" name="tsInterval" data-ts-interval aria-label="采样粒度" style="height:28px; font-size:12px;">
                      <option value="15m" ${me==="15m"?"selected":""}>15 分钟</option>
                      <option value="1h" ${me==="1h"?"selected":""}>1 小时</option>
                      <option value="1d" ${me==="1d"?"selected":""}>1 天</option>
                    </select>
                    <div class="pacom-tabs" role="group" aria-label="时序单位分组">
                      <button class="pacom-tab" aria-pressed="${F==="grouped"}" data-ts-mode="grouped">按单位分组</button>
                      <button class="pacom-tab" aria-pressed="${F==="shared"}" data-ts-mode="shared">单图叠合</button>
                    </div>
                    <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-ts-share="1">复制分享链接</button>
                  </div>
                </div>
                ${dc(Ye,F,Ze)}
              </div>
            </div>`:B?`
              <div class="pacom-content-page">
                <div class="pacom-alert-banner">分析报表加载失败：${n(B)}</div>
              </div>`:z?`
            <div class="pacom-content-page">
              <div class="pacom-kpi-strip" role="region" aria-label="核心统计指标">
                ${z.kpis.map(w=>{const j=ic(w.value,w.unit);return`
                      <div class="pacom-kpi-cell" title="${n(j.title)}">
                        <span class="pacom-kpi-label">${n(w.label)}</span>
                        <div class="pacom-kpi-value">
                          <span>${n(j.value)}</span>
                          ${j.unit?`<span class="pacom-kpi-unit">${n(j.unit)}</span>`:""}
                        </div>
                        <span class="pacom-kpi-delta">${n(w.delta??"")}</span>
                      </div>`}).join("")}
              </div>

              <section class="pacom-section">
                <div class="pacom-section-head">
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    <h2 class="pacom-section-title">${n(H?.label??"趋势")}趋势（${n(z.unit)}）</h2>
                    ${m?"":'<span class="pacom-badge pacom-badge--online">数据完整度 99.4%</span>'}
                    <span class="pacom-row-sub">口径：${n(le)} ｜ 更新于 ${n(z.updatedAt.slice(5,16).replace("T"," "))}</span>
                  </div>
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    ${m?"":`<label style="display:inline-flex; align-items:center; gap:6px; font-size:12px; color:var(--pacom-text-secondary); cursor:pointer;">
                      <span>叠加事件标记</span>
                      <button type="button" class="pacom-switch" role="switch" aria-checked="${fe}" data-toggle-events="1" aria-label="叠加告警与指令事件标记">
                        <span class="pacom-switch-thumb"></span>
                      </button>
                    </label>`}
                    <div class="pacom-tabs" role="group" aria-label="数据呈现方式">
                      <button class="pacom-tab" aria-pressed="${ae==="chart"}" data-chart-mode="chart">趋势图</button>
                      <button class="pacom-tab" aria-pressed="${ae==="table"}" data-chart-mode="table">明细原表</button>
                    </div>
                  </div>
                </div>

                <div class="pacom-card" style="gap:10px;">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap;">
                    <span class="pacom-row-sub">
                      ${ee.length>0?`关注：${ee.map(w=>n(w.zoneName)).join("、")} 指标偏高，建议前往场景优化启停时段。`:m?"":`${n(H?.desc??"空间运行洞察")} ｜ ${n(We.summary)}`}
                    </span>
                    <button class="pacom-btn pacom-btn--ghost" style="height:26px; padding:0 8px; font-size:12px;" data-go-strategy="1">去场景优化 →</button>
                  </div>
                  ${ae==="chart"?z.series.length?lc(z,fe&&!m):"<p>当前期间暂无趋势记录</p>":`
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
                            ${z.series.map(w=>{const j=typeof w.baseline=="number"&&w.value>w.baseline*1.08;return`
                                  <tr>
                                    <td><strong>${n(w.label)}</strong></td>
                                    <td>${w.value.toLocaleString("en-US")}</td>
                                    <td>${w.baseline!==void 0?w.baseline.toLocaleString("en-US"):"-"}</td>
                                    <td><span class="pacom-badge ${w.baseline===void 0?"pacom-badge--neutral":j?"pacom-badge--warning":"pacom-badge--online"}">${w.baseline===void 0?"无基线":j?"超基线":"正常"}</span></td>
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
                          ${z.zoneBreakdown.map(w=>{const j=Math.max(0,Math.round(w.value/at*100));return`
                                <tr>
                                  <td style="font-weight:500;">${n(w.zoneName.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</td>
                                  <td style="width:140px;">
                                    <div style="height:6px; border-radius:999px; background:var(--pacom-surface-recessed); overflow:hidden;">
                                      <div style="width:${j}%; height:100%; border-radius:999px; background:${w.status==="warning"?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"};"></div>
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
                    <h2 class="pacom-section-title">${ve?`${n(_?.name??"当前范围")} 空间对照预览`:m?"报表范围":Pe==="energy"&&qe==="load"?"峰谷负荷分布（Load Profile）":We.title}</h2>
                    ${!m&&!ve&&Pe==="energy"?`
                        <div class="pacom-tabs" role="group" aria-label="能源分项与负荷">
                          <button class="pacom-tab" aria-pressed="${qe==="breakdown"}" data-energy-right="breakdown">分项构成</button>
                          <button class="pacom-tab" aria-pressed="${qe==="load"}" data-energy-right="load">峰谷负荷</button>
                        </div>`:`<span class="pacom-row-sub">${ve?"与首页状态独立":m?"":"当前周期结构占比"}</span>`}
                  </div>
                  <div class="pacom-card" style="flex:1; justify-content:center; gap:14px;">
                    ${ve?_?.plan?.imageUrl?`<img class="pacom-plan-img" src="${n(_.plan.imageUrl)}" alt="${n(_.name)} 平面图预览" style="max-height:240px; margin:0 auto;" />`:'<div class="pacom-empty-state"><strong>当前范围暂无平面图</strong><span>该楼层尚未上传平面图或当前选择为汇总范围。</span></div>':m?`<strong>${n(le)}</strong><span class="pacom-row-sub">已返回 ${z.series.length} 个统计时段、${z.zoneBreakdown.length} 个功能区。分项节能与舒适带数据尚未接入。</span>`:`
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
                        ${(Pe==="energy"&&qe==="load"?oc:We.items).map(w=>`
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
                      <strong>正在加载 ${n(le)} 的分析报表…</strong>
                      <span>数据加载完成前已暂停图表与导出操作，避免跨范围错配。</span>
                    </div>
                  </div>
                </div>`}
    `}),de.bind(e,{onToggle:()=>{ne=!ne,Ke(),ne&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{ne=!1},onPick:w=>{const j=$(w);te=j.scope,oe=j.scopeId,le=j.scopeLabel,G=j.floorIds,ne=!1,Y=null,X(!1),$e()}}),e.querySelector("[data-retry-points]")?.addEventListener("click",()=>{X(!1)}),e.querySelectorAll("[data-cat]").forEach(w=>{w.addEventListener("click",()=>{c=w.dataset.cat??"energy",se="",c==="timeseries"?Ke():$e()})}),e.querySelector("[data-range-select]")?.addEventListener("change",w=>{u=w.currentTarget.value??"7d",$e()}),e.querySelector("[data-custom-start]")?.addEventListener("change",w=>{y=w.currentTarget.value}),e.querySelector("[data-custom-end]")?.addEventListener("change",w=>{g=w.currentTarget.value}),e.querySelectorAll("[data-chart-mode]").forEach(w=>{w.addEventListener("click",()=>{ae=w.dataset.chartMode??"chart",Ke()})}),e.querySelector("[data-toggle-events]")?.addEventListener("click",()=>{fe=!fe,Ke()}),e.querySelectorAll("[data-energy-right]").forEach(w=>{w.addEventListener("click",()=>{qe=w.dataset.energyRight??"breakdown",Ke()})}),e.querySelector("[data-export-csv]")?.addEventListener("click",()=>{He?vt&&uc(Ye):O&&z&&pc(z)}),e.querySelector("[data-toggle-canvas]")?.addEventListener("click",()=>{ve=!ve,Ke()}),e.querySelector("[data-go-strategy]")?.addEventListener("click",()=>{window.location.hash="#scenes"}),e.querySelectorAll("[data-ts-expand]").forEach(w=>{w.addEventListener("click",()=>{const j=w.dataset.tsExpand;j&&(ie.has(j)?ie.delete(j):ie.add(j),Ke())})}),e.querySelectorAll("[data-ts-point]").forEach(w=>{w.addEventListener("change",()=>{const j=w.dataset.tsPoint;j&&(w.checked?Q.add(j):Q.delete(j),se="",Ke())})}),e.querySelectorAll("[data-ts-mode]").forEach(w=>{w.addEventListener("click",()=>{F=w.dataset.tsMode??"grouped",Ke()})}),e.querySelector("[data-ts-interval]")?.addEventListener("change",w=>{me=w.currentTarget.value??"1h",Ke()}),e.querySelector("[data-ts-compare]")?.addEventListener("click",()=>{Ze=!Ze,Ke()}),e.querySelector("[data-ts-share]")?.addEventListener("click",()=>{const j=`#analysis?tab=timeseries&points=${encodeURIComponent(Array.from(Q).join(","))}&mode=${F}&interval=${me}`,P=`${window.location.origin}${window.location.pathname}${j}`;navigator.clipboard?.writeText&&navigator.clipboard.writeText(P).catch(()=>{}),window.history.replaceState(null,"",j),se=`已复制分享链接（含 ${Q.size} 个测点、${F==="grouped"?"按单位分组":"单图叠合"}、${me} 粒度）。`,Ke()}),e.querySelectorAll("[data-load-fav]").forEach(w=>{w.addEventListener("click",()=>{const j=Je.find(P=>P.id===w.dataset.loadFav);j&&(Q.clear(),j.pointIds.forEach(P=>{Q.add(P);const R=P.split(":")[0];R&&ie.add(R)}),F=j.mode,me=j.interval,se=`已加载收藏视图「${j.name}」。`,Ke())})}),e.querySelector("[data-save-fav]")?.addEventListener("click",()=>{if(Q.size===0)return;const w=`自定义对比 #${Je.length+1}（${Q.size} 测点）`;Je.push({id:`fav-${Date.now()}`,name:w,pointIds:Array.from(Q),mode:F,interval:me}),se=`已保存当前时序配置为「${w}」。`,Ke()})}await $e()}function Ws(e,t,a,o,s=!0,r=!0){return`<div><span class="reg-label" id="reg-image-label">${e==="project"?"项目图片":"楼宇图片"}</span><div class="reg-drop${a?" reg-has-image":""}" role="group" aria-labelledby="reg-image-label" data-reg-drop>
          <div data-object-preview><img alt="${e==="project"?"项目封面预览":"楼宇外观预览"}" ${a?`src="${n(a)}"`:"hidden"}></div>
          <div class="reg-drop-copy"><span data-image-caption>${n(o||"支持 JPG、PNG、WebP")}</span><span role="status" data-image-status></span></div>
          <label class="pacom-btn reg-upload">${Ce("upload",16)}<span data-upload-caption>${a?"更换图片":"上传图片"}</span>
          <input type="file" name="${t}" class="dep-file-input" accept="image/jpeg,image/png,image/webp" data-object-image="${e}" ${s?"":"disabled"} aria-label="${a?"更换图片":"上传图片"}"></label>
          <button type="button" class="reg-text-action" data-remove-photo ${r&&a?"":"hidden"}>${e==="project"?"移除图片":"撤销选图"}</button></div></div>`}function Al(e,t,a){const o=e.querySelector("[data-object-image]"),s=e.querySelector("[data-reg-drop]"),r=e.querySelector("[data-image-status]");o.oncancel=()=>o.focus({preventScroll:!0}),o.onchange=()=>{const v=o.files?.[0];o.value="",o.focus({preventScroll:!0}),a(v)},s.onclick=v=>{!t()&&!v.target.closest("label,button,input")&&o.click()};let i=0;const p=()=>{i=0,s.classList.remove("reg-drag-over"),r.textContent=""};s.ondragenter=v=>{!v.dataTransfer?.types.includes("Files")||t()||(v.preventDefault(),++i,s.classList.add("reg-drag-over"),r.textContent="松开即可添加图片")},s.ondragover=v=>{v.dataTransfer?.types.includes("Files")&&(v.preventDefault(),v.dataTransfer.dropEffect=t()?"none":"copy")},s.ondragleave=()=>{--i<=0&&p()},s.ondrop=v=>{v.preventDefault(),p(),t()||a(v.dataTransfer?.files[0])}}function Ml(e,t){const a=e.querySelector(".dep-modal-body");function o(){e.classList.toggle("reg-hidden-above",a.scrollTop>1),e.classList.toggle("reg-hidden-below",a.scrollHeight-a.clientHeight-a.scrollTop>1)}const s=new ResizeObserver(o);s.observe(a),s.observe(e.querySelector(".reg-fields")),a.addEventListener("scroll",o,{passive:!0,signal:t}),o(),t.addEventListener("abort",()=>s.disconnect(),{once:!0})}const Fl={GCJ02:"GCJ-02",WGS84:"WGS 84",CGCS2000:"CGCS2000"};function Xn(e){return!!e&&Object.hasOwn(Fl,e)}function So(e){return Xn(e)?Fl[e]:e?"待核对":"未记录"}function Io(e){return!!e&&Number.isFinite(e.lng)&&Math.abs(e.lng)<=180&&Number.isFinite(e.lat)&&Math.abs(e.lat)<=90}function Fi(e){return Io(e)?`经度 ${e.lng.toFixed(6)}°，纬度 ${e.lat.toFixed(6)}°`:null}function ms(e,t){return!e||!t?!e&&!t:e.lng===t.lng&&e.lat===t.lat&&e.crs===t.crs}function Xo(e){return{lng:String(e?.lng??""),lat:String(e?.lat??""),crs:e?.crs??"",confirmed:!1,open:!1}}function Zs(e,t){if(e.badInput)return{changed:!0,valid:!1,point:null};if(e.lng===String(t?.lng??"")&&e.lat===String(t?.lat??"")&&e.crs===(t?.crs??""))return{changed:!1,valid:!0,point:t??null};if(!e.lng.trim()&&!e.lat.trim())return{changed:!!t,valid:!0,point:null};if(!e.lng.trim()||!e.lat.trim()||!Xn(e.crs))return{changed:!0,valid:!1,point:null};const a={lng:Number(e.lng),lat:Number(e.lat),crs:e.crs};return{changed:!ms(a,t),valid:Io(a),point:a}}function fc(){return`<div class="reg-address-control"><input id="reg-address" class="pacom-input" name="pAddr" type="text" role="combobox" aria-autocomplete="list"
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
    <div class="reg-position" hidden><span data-position-text></span><button type="button" data-map-address-only>仅保留地址</button></div>`}const Sn=e=>Math.log(Math.tan(Math.PI/4+e*Math.PI/360)),vc=e=>(2*Math.atan(Math.exp(e))-Math.PI/2)*180/Math.PI;function co(e,t){const a=e.bounds;return{lng:a.west+t.x*(a.east-a.west),lat:vc(Sn(a.north)+t.y*(Sn(a.south)-Sn(a.north))),crs:e.crs}}function bo(e,t){const a=e.bounds;return{x:(t.lng-a.west)/(a.east-a.west),y:(Sn(t.lat)-Sn(a.north))/(Sn(a.south)-Sn(a.north))}}function Ra(e,t){if(!e||!xo(t)||t.crs!==e.crs)return!1;const{west:a,east:o,south:s,north:r}=e.bounds;return t.lng>=a&&t.lng<=o&&t.lat>=s&&t.lat<=r}function xo(e){return!!e&&Number.isFinite(e.lng)&&Math.abs(e.lng)<=180&&Number.isFinite(e.lat)&&Math.abs(e.lat)<85.1&&Xn(e.crs)}function ai(e){const t=e.bounds;if(!xo({lng:t.west,lat:t.north,crs:e.crs})||!xo({lng:t.east,lat:t.south,crs:e.crs})||t.west>=t.east||t.south>=t.north)throw Error("底图范围无效");const a=new URL(e.imageUrl,document.baseURI);if(a.origin!==location.origin||!/^https?:$/.test(a.protocol))throw Error("底图地址无效");return a.href}function ni(e,t){const a=document.createElement("a");a.textContent=t.attribution,/^https:\/\//.test(t.attributionUrl)&&(a.href=t.attributionUrl,a.target="_blank",a.rel="noopener noreferrer"),e.replaceChildren(...t.extentLabel?[t.extentLabel+" · "]:[],a),e.hidden=!1}function gc(e,t,a){const o=t.location,s=e.querySelector("img"),r=e.querySelector("figure"),i=e.querySelector("[role=status]"),p=r.querySelector(".reg-map-pin");let v;const f=async()=>{if(v?.abort(),!e.open||!r.hidden||!o?.confirmed)return;const c=v=new AbortController;i.textContent="正在读取地图…";try{const u=await a.frame({city:t.city,province:t.province,center:o},c.signal);if(c.signal.aborted)return;const y=ai(u);if(!Ra(u,o)){i.textContent=o.crs!==u.crs?"此底图与已保存位置的坐标系不同，暂时无法显示落点。":"已保存的位置超出此底图覆盖范围。";return}if(s.src=y,await s.decode(),c.signal.aborted)return;const g=bo(u,o);p.style.left=g.x*100+"%",p.style.top=g.y*100+"%",ni(r.querySelector("figcaption"),u),r.hidden=!1,i.textContent=""}catch{c.signal.aborted||(i.textContent="地图暂时无法加载，重新展开可重试。")}};return e.addEventListener("toggle",f),()=>{v?.abort(),e.removeEventListener("toggle",f)}}function bc(e,t,a,o,s,r,i,p){const v=se=>e.querySelector(se),f=v("[name=pAddr]"),c=v("#reg-places"),u=v("#reg-map"),y=v("[data-map-canvas]"),g=v("[data-map-image]"),k=v(".reg-map-pin"),x=v("[data-map-attribution]"),b=v("[data-map-toggle]"),m=v("[data-map-status]"),$=v("[data-search-status]");let q=!1;const te=()=>p?p.preview():t.location;let de,ne=!1,oe=[],le=-1,G,ae,fe,qe,ve={x:.5,y:.5},je=1,Oe=0,Y=0,re=1,D=1;const E=(se,Ie,$e)=>Math.max(Ie,Math.min($e,se)),T=se=>{$.textContent=se,$.hidden=!se};function B(){clearTimeout(G),ae?.abort(),oe=[],le=-1,c.hidden=!0,f.setAttribute("aria-expanded","false"),f.removeAttribute("aria-activedescendant"),T("")}function K(){if(!ne||!de||!t.open||!y.clientWidth||!g.naturalWidth)return;const se=y.clientWidth,Ie=y.clientHeight,$e=Math.max(se/g.naturalWidth,Ie/g.naturalHeight)*je;re=g.naturalWidth*$e,D=g.naturalHeight*$e,Oe=E(se/2-ve.x*re,se-re,0),Y=E(Ie/2-ve.y*D,Ie-D,0),ve={x:(se/2-Oe)/re,y:(Ie/2-Y)/D},Object.assign(g.style,{width:re+"px",height:D+"px",left:Oe+"px",top:Y+"px"});const Ke=t.pending??te();if(k.hidden=!Ra(de,Ke),Ke&&!k.hidden){const He=bo(de,Ke);k.style.left=Oe+He.x*re+"px",k.style.top=Y+He.y*D+"px"}}function ue(){u.hidden=!t.open,b.setAttribute("aria-expanded",String(t.open)),v("[data-map-confirm]").disabled=!ne||!Ra(de,t.pending),v("[data-map-use-address]").hidden=!t.nearby||!Ra(de,t.pending),t.open&&ne&&t.pending&&!Ra(de,t.pending)&&(m.textContent="落点未在当前底图内，请重新选点或仅保留地址。"),r()}async function Le(se){fe?.abort(),qe?.abort();const Ie=fe=new AbortController;de=void 0,ne=!1,g.hidden=!0,k.hidden=!0,x.hidden=!0,m.textContent="正在读取底图…",ue();try{if(!a)throw Error();const $e=await a.frame({...o(),center:se,zoom:t.zoom},Ie.signal);if(Ie.signal.aborted||i.aborted)return;const Ke=ai($e);if(de=$e,je=1,ve=se?.crs===$e.crs?bo($e,se):{x:.5,y:.5},g.src=Ke,await g.decode(),Ie.signal.aborted||i.aborted)return;ne=!0,g.hidden=!1,ni(x,$e);const He=te();m.textContent=t.nearby||(t.pending?"请核对落点":He&&He.crs!==$e.crs?`当前坐标为 ${So(He.crs)}，此底图为 ${So($e.crs)}。可重新选点。`:"点击地图选择位置"),K(),ue()}catch{if(Ie.signal.aborted||i.aborted)return;m.textContent="此范围的底图暂不可用，可保留手填地址。",ue()}}function tt(se){t.beforeMap??={fields:s.snapshot(),needsReview:t.needsReview},B(),t.open=!0,ue(),Le(se??t.pending??te())}function Q(se){fe?.abort(),qe?.abort(),t.open=!1,se&&t.beforeMap&&(s.restore(t.beforeMap.fields),t.needsReview=t.beforeMap.needsReview),t.pending=void 0,t.nearby=void 0,t.beforeMap=void 0,ue(),b.focus({preventScroll:!0})}async function ie(se,Ie){t.pending=se,t.source=Ie,t.nearby=void 0,m.textContent="落点待确认",K(),ue(),qe?.abort();const $e=qe=new AbortController;try{const Ke=await a?.reverse(se,$e.signal);if($e.signal.aborted||i.aborted)return;t.nearby=Ke?.address??Ke?.label,ne&&Ra(de,t.pending)&&(m.textContent=t.nearby?"附近："+t.nearby:"落点待确认"),ue()}catch{!$e.signal.aborted&&!i.aborted&&(m.textContent=ne&&Ra(de,t.pending)?"附近地址暂不可用，可确认当前落点。":"附近地址暂不可用，可保留手填地址。")}}function Je(se){const Ie=oe[se];Ie&&(B(),xo(Ie.point)&&(t.beforeMap??={fields:s.snapshot(),needsReview:t.needsReview}),s.apply(Ie),t.needsReview=!!t.location,t.nearby=void 0,t.pending=void 0,xo(Ie.point)?(tt(Ie.point),ie(Ie.point,"search"),y.focus({preventScroll:!0})):(p?.invalidate(),t.open&&Q(!1),ue(),f.focus()))}function Fe(){t.beforeMap=void 0,p?.invalidate(),B(),t.needsReview=!!t.location,t.pending=void 0,t.nearby=void 0,qe?.abort(),t.open&&(fe?.abort(),t.open=!1),ue()}f.addEventListener("compositionstart",()=>{q=!0,B()}),f.addEventListener("compositionend",()=>{q=!1,X()}),f.addEventListener("input",X);function X(){Fe();const se=f.value.trim();if(q||se.length<2||!a)return;const Ie=ae=new AbortController;G=setTimeout(async()=>{try{const $e=await a.search(se,o(),Ie.signal);if(Ie.signal.aborted||i.aborted)return;oe=$e.slice(0,8),c.replaceChildren(),le=-1,oe.forEach((Ke,He)=>{const Pe=document.createElement("div");Pe.id="reg-place-"+He,Pe.dataset.place=String(He),Pe.setAttribute("role","option"),Pe.setAttribute("aria-selected","false"),Pe.textContent=Ke.label,c.append(Pe)}),c.hidden=!oe.length,f.setAttribute("aria-expanded",String(!!oe.length)),T(oe.length?"":"未找到候选，可保留手填地址。")}catch{!Ie.signal.aborted&&!i.aborted&&T("地址检索暂不可用，可保留手填地址。")}},250)}c.addEventListener("pointerdown",se=>se.preventDefault()),c.addEventListener("click",se=>{const Ie=se.target.closest("[data-place]");Ie&&Je(Number(Ie.dataset.place))}),f.addEventListener("blur",()=>B()),f.addEventListener("keydown",se=>{if(q||se.isComposing||se.keyCode===229||!oe.length)return;if(se.key==="Enter"&&le>=0){se.preventDefault(),Je(le);return}if(!["ArrowDown","ArrowUp"].includes(se.key))return;se.preventDefault(),le=E(le+(se.key==="ArrowDown"?1:-1),0,oe.length-1),Array.from(c.children).forEach(($e,Ke)=>$e.setAttribute("aria-selected",String(Ke===le)));const Ie=c.children[le];f.setAttribute("aria-activedescendant",Ie.id),Ie.scrollIntoView({block:"nearest"})}),b.onclick=()=>{t.open?Q(!0):(tt(),y.focus({preventScroll:!0}))},v("[data-map-confirm]").onclick=()=>{if(!ne||!t.pending||!Ra(de,t.pending))return;const se=t.pending,Ie=t.location;(!Ie?.confirmed||!ms(Ie,se))&&(t.location={...se,confirmed:!0,source:t.source,confirmedAt:new Date().toISOString()}),p?.reset(),t.needsReview=!1,Q(!1)},v("[data-map-cancel]").onclick=()=>Q(!0),v("[data-map-address-only]").onclick=()=>{t.location=void 0,p?.reset(),t.needsReview=!1,Q(!1),f.focus()},v("[data-map-use-address]").onclick=()=>{t.nearby&&(f.value=t.nearby,r())};function F(se){!de||!ne||(de.extentLabel?(je=E(je*2**se,1,8),K()):(t.zoom=E(t.zoom+se,3,18),Le(co(de,ve))))}e.querySelectorAll("[data-map-zoom]").forEach(se=>se.onclick=()=>F(Number(se.dataset.mapZoom)));let me;y.addEventListener("pointerdown",se=>{!ne||se.button!==0||se.target.closest("button,a")||(y.setPointerCapture(se.pointerId),me={id:se.pointerId,x:se.clientX,y:se.clientY,start:{...ve},moved:!1})}),y.addEventListener("pointermove",se=>{if(!me||se.pointerId!==me.id)return;const Ie=se.clientX-me.x,$e=se.clientY-me.y;Math.abs(Ie)+Math.abs($e)>4&&(me.moved=!0),me.moved&&(ve={x:me.start.x-Ie/re,y:me.start.y-$e/D},K())}),y.addEventListener("pointercancel",()=>{me=void 0}),y.addEventListener("pointerup",se=>{if(!me||se.pointerId!==me.id||!de||!ne)return;const Ie=me;if(me=void 0,Ie.moved){if(!de.extentLabel){const Ke={x:Ie.start.x-(se.clientX-Ie.x)/re,y:Ie.start.y-(se.clientY-Ie.y)/D};Le(co(de,Ke))}return}const $e=y.getBoundingClientRect();ie(co(de,{x:E((se.clientX-$e.left-Oe)/re,0,1),y:E((se.clientY-$e.top-Y)/D,0,1)}),"map")}),y.addEventListener("keydown",se=>{if(se.target!==y||!de||!ne)return;if(se.key==="Enter"||se.key===" "){se.preventDefault(),t.pending?v("[data-map-confirm]").focus():ie(co(de,ve),"map");return}const Ie=+(se.key==="ArrowRight")-+(se.key==="ArrowLeft"),$e=+(se.key==="ArrowDown")-+(se.key==="ArrowUp");if(Ie||$e){se.preventDefault();const Ke=t.pending??te(),He=Ke?.crs===de.crs?bo(de,Ke):ve,Pe={x:E(He.x+Ie*12/re,0,1),y:E(He.y+$e*12/D,0,1)};ve=Pe,ie(co(de,Pe),"map")}else(se.key==="+"||se.key==="-")&&(se.preventDefault(),F(se.key==="+"?1:-1))}),e.addEventListener("keydown",se=>{q||se.isComposing||se.keyCode===229||se.key!=="Escape"||c.hidden&&!t.open||(se.preventDefault(),se.stopPropagation(),c.hidden?Q(!0):B())});const Ze=new ResizeObserver(K);return Ze.observe(y),i.addEventListener("abort",()=>{B(),fe?.abort(),qe?.abort(),Ze.disconnect()},{once:!0}),t.open?tt():ue(),{regionChanged:Fe}}const hc={cards:"卡片",list:"列表",map:"地图"};function _l(e,t,a,o=""){const s=e==="项目",r=!s&&a==="map"?"cards":a;return`<section class="pacom-project-directory dep-project-directory" data-object-directory="${e}" aria-label="可访问${e}">
    <header><h3 class="pacom-section-title">${e} <span data-dir-count>${t.length}</span></h3>${o}</header>
    <div class="dep-directory-tools"><label class="dep-directory-search">${Ce("search",16)}
      <input class="pacom-input" name="directorySearch" type="search" aria-label="搜索${e}" placeholder="搜索${e}"></label>
      <select class="pacom-select" name="directorySort" aria-label="${e}排序"><option value="default">默认排序</option><option value="name">名称升序</option><option value="reverse">名称降序</option></select>
      <div class="pacom-tabs" role="tablist" aria-label="${e}显示方式">${(s?["cards","list","map"]:["cards","list"]).map(i=>`<button type="button" class="pacom-tab" role="tab" id="dir-${i}" aria-controls="dir-results" aria-selected="${i===r}" tabindex="${i===r?0:-1}" data-directory-mode="${i}">${hc[i]}</button>`).join("")}</div>
    </div><div id="dir-results" role="tabpanel" aria-labelledby="dir-${r}"><div data-directory-map hidden>
      <p class="pacom-row-sub" role="status"></p><figure hidden><img alt="项目位置底图"><div data-directory-pins></div><figcaption class="reg-map-attribution"></figcaption></figure><div data-colocated hidden></div></div>
      <div class="dep-project-grid">${t.map(i=>`<article data-directory-entry="${n(i.id)}" data-name="${n(i.name)}" data-search="${n(i.search)}">${i.html}</article>`).join("")}</div>
      <p class="pacom-row-sub" data-dir-empty hidden>没有匹配的${e}。</p></div></section>`}function yc(e,t,a,o,s){const r=[...e.querySelectorAll("[data-directory-mode]")],i=e.querySelector(".dep-project-grid"),p=e.querySelector("[role=tabpanel]"),v=e.querySelector("[name=directorySearch]"),f=e.querySelector("[name=directorySort]"),c=e.querySelector("[data-directory-map]"),u=c.querySelector("figure"),y=c.querySelector("[role=status]"),g=[...i.querySelectorAll("[data-directory-entry]")],k=new Map(a.map(oe=>[oe.id,oe])),x=new Intl.Collator("zh-CN",{numeric:!0}),b=c.querySelector("[data-colocated]");let m;const $=oe=>oe.dataset.directoryEntry,q=oe=>oe.querySelector("[data-global-space-pick],[data-drill-building]"),te=oe=>!!oe?.location?.confirmed&&Io(oe.location)&&Xn(oe.location.crs);async function de(oe){if(m?.abort(),b.hidden=!0,b.replaceChildren(),u.hidden=!0,y.textContent="",t.mode!=="map"||!oe.length)return;const le=oe.map(fe=>k.get($(fe))).filter(fe=>te(fe));if(!le.length||!s){y.textContent=le.length?"地图服务暂不可用，可从下方目录进入项目。":"当前项目均无已确认的可用位置，可从下方目录进入。";return}const G=le.find(fe=>fe.id===t.selectedId)??le[0],ae=m=new AbortController;y.textContent="正在读取地图…";try{const fe=await s.frame({center:G.location,city:G.city,province:G.province},ae.signal);if(ae.signal.aborted)return;const qe=new Image;if(qe.alt="项目位置底图",qe.src=ai(fe),await qe.decode(),ae.signal.aborted)return;const ve=c.querySelector("[data-directory-pins]");ve.replaceChildren();const je=new Map;for(const Y of le.filter(re=>Ra(fe,re.location))){const re=[Y.location.lng,Y.location.lat].join(",");je.set(re,[...je.get(re)??[],Y])}let Oe=0;for(const Y of je.values()){const re=Y[0],D=bo(fe,re.location),E=document.createElement("button");E.type="button",E.className="dep-directory-pin",E.textContent=Y.length===1?re.name:`${Y.length} 个项目`,E.setAttribute("aria-label",Y.map(T=>T.name).join("、")),E.style.left=`${D.x*100}%`,E.style.top=`${D.y*100}%`,E.onclick=()=>{const T=oe.find(B=>$(B)===re.id);if(T)if(Y.length===1)q(T).click();else{const B=document.createElement("span");B.setAttribute("role","heading"),B.setAttribute("aria-level","4"),B.textContent="同一位置的项目",b.replaceChildren(B);for(const K of Y){const ue=document.createElement("button");ue.type="button",ue.className="pacom-btn",ue.textContent=K.name,ue.onclick=()=>q(oe.find(Le=>$(Le)===K.id)).click(),b.append(ue)}b.hidden=!1,b.onkeydown=K=>{K.key==="Escape"&&(K.preventDefault(),b.hidden=!0,E.focus())},b.querySelector("button")?.focus()}},ve.append(E),Oe+=Y.length}u.querySelector("img").replaceWith(qe),ni(u.querySelector("figcaption"),fe),u.hidden=!1,y.textContent=`此图显示 ${Oe} / ${oe.length} 个项目。`+(Oe<oe.length?"其余项目可在下方查看，定位仅使用底图支持的已确认坐标。":"")}catch{ae.signal.aborted||(y.textContent="地图读取失败，可重新定位或切换视图重试。")}}function ne(){const oe=r.find(qe=>qe.dataset.directoryMode===t.mode)??r[0];t.mode=oe.dataset.directoryMode;for(const qe of r)qe.setAttribute("aria-selected",String(qe===oe)),qe.tabIndex=qe===oe?0:-1;Kn(e),p.setAttribute("aria-labelledby",oe.id),e.dataset.mode=t.mode;const le=t.query.trim().toLocaleLowerCase(),G=[...g];t.sort!=="default"&&G.sort((qe,ve)=>x.compare(qe.dataset.name,ve.dataset.name)*(t.sort==="reverse"?-1:1));const ae=G.filter(qe=>qe.dataset.search.toLocaleLowerCase().includes(le)),fe=new Set(ae);for(const qe of G)qe.hidden=!fe.has(qe),qe.toggleAttribute("data-directory-current",$(qe)===t.selectedId),i.append(qe);c.hidden=t.mode!=="map",e.querySelector("[data-dir-count]").textContent=le?`${ae.length} / ${g.length}`:String(g.length),e.querySelector("[data-dir-empty]").hidden=!!ae.length,de(ae)}v.value=t.query,f.value=t.sort,v.oninput=()=>{t.query=v.value,o(),ne()},f.onchange=()=>{t.sort=f.value,o(),ne()};for(const oe of r)oe.onclick=()=>{t.mode=oe.dataset.directoryMode,o(),ne()};for(const oe of g){const le=$(oe);if(q(oe).addEventListener("click",()=>{t.selectedId=le,t.scrollTop=e.closest("#deployment-content")?.scrollTop,o()},{capture:!0}),s&&te(k.get(le))){const G=document.createElement("button");G.type="button",G.className="pacom-btn dep-directory-locate",G.textContent="地图定位",G.setAttribute("aria-label",`定位${oe.dataset.name}`),G.onclick=()=>{t.selectedId=le,o(),ne(),c.scrollIntoView({block:"nearest"})},oe.append(G)}}return ne(),()=>m?.abort()}const Dl=`<svg class="logo" role="img" aria-label="PACOM" xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 220 50">
  <defs><style>.st0{fill:var(--pacom-brand);}</style></defs>
  <path class="st0" d="M45,17C45,7.61,37.39,0,28,0H0l5,10h23c3.87,0,7,3.13,7,7s-3.13,7-7,7H0v26h10v-16h18c9.39,0,17-7.61,17-17Z"/>
  <polygon class="st0" points="32.25 50 43.66 50 59.75 20.75 75.84 50 87.25 50 59.75 0 32.25 50"/>
  <polygon class="st0" points="208.59 0 192.5 29.25 176.41 0 165 0 192.5 50 210 18.18 210 50 220 50 220 0 208.59 0"/>
  <path class="st0" d="M146.75,0c-13.81,0-25,11.19-25,25s11.19,25,25,25,25-11.19,25-25S160.56,0,146.75,0ZM146.75,40c-8.28,0-15-6.72-15-15s6.72-15,15-15,15,6.72,15,15-6.72,15-15,15Z"/>
  <path class="st0" d="M105.25,40c-8.28,0-15-6.72-15-15s6.72-15,15-15c6.06,0,11.44,2.36,14.81,6.01,1.16-3.28,2.94-6.26,5.19-8.82-5.15-4.45-12.21-7.19-20-7.19-13.81,0-25,11.19-25,25s11.19,25,25,25c7.79,0,14.85-2.74,20-7.19-2.25-2.56-4.03-5.54-5.19-8.82-3.37,3.65-8.75,6.01-14.81,6.01Z"/>
</svg>`,Ja='<svg viewBox="0 0 24 24" aria-hidden="true"><g transform="translate(0 -1.5)"><path d="M2 8a10.6 10.6 0 0 0 20 0"/><path d="m4 15 1.7-2"/><path d="m20 15-1.7-2"/><path d="m9 18 .7-3.2"/><path d="m15 18-.7-3.2"/></g></svg>',Qa='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',$c='<svg class="ic ws-info-icon" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true"><path d="M13 7.5a1 1 0 1 0-2 0 1 1 0 0 0 2 0Z"/><path fill-rule="evenodd" d="M21.75 12a9.75 9.75 0 1 1-19.5 0 9.75 9.75 0 0 1 19.5 0Zm-1.5 0a8.25 8.25 0 1 0-16.5 0 8.25 8.25 0 0 0 16.5 0Zm-9 4.5V11a.75.75 0 0 1 1.5 0v5.5a.75.75 0 0 1-1.5 0Z"/></svg>',Ya='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',Vn='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',ho='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',wc='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',Sc='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',_i='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/></svg>',Di='<svg class="au-sel-caret" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',zi='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',ko=Ce("x",16),zl=Ce("check",14),xc="北京市:北京市;天津市:天津市;河北省:石家庄市,唐山市,秦皇岛市,邯郸市,邢台市,保定市,张家口市,承德市,沧州市,廊坊市,衡水市;山西省:太原市,大同市,阳泉市,长治市,晋城市,朔州市,晋中市,运城市,忻州市,临汾市,吕梁市;内蒙古自治区:呼和浩特市,包头市,乌海市,赤峰市,通辽市,鄂尔多斯市,呼伦贝尔市,巴彦淖尔市,乌兰察布市,兴安盟,锡林郭勒盟,阿拉善盟;辽宁省:沈阳市,大连市,鞍山市,抚顺市,本溪市,丹东市,锦州市,营口市,阜新市,辽阳市,盘锦市,铁岭市,朝阳市,葫芦岛市;吉林省:长春市,吉林市,四平市,辽源市,通化市,白山市,松原市,白城市,延边朝鲜族自治州;黑龙江省:哈尔滨市,齐齐哈尔市,鸡西市,鹤岗市,双鸭山市,大庆市,伊春市,佳木斯市,七台河市,牡丹江市,黑河市,绥化市,大兴安岭地区;上海市:上海市;江苏省:南京市,无锡市,徐州市,常州市,苏州市,南通市,连云港市,淮安市,盐城市,扬州市,镇江市,泰州市,宿迁市;浙江省:杭州市,宁波市,温州市,嘉兴市,湖州市,绍兴市,金华市,衢州市,舟山市,台州市,丽水市;安徽省:合肥市,芜湖市,蚌埠市,淮南市,马鞍山市,淮北市,铜陵市,安庆市,黄山市,滁州市,阜阳市,宿州市,六安市,亳州市,池州市,宣城市;福建省:福州市,厦门市,莆田市,三明市,泉州市,漳州市,南平市,龙岩市,宁德市;江西省:南昌市,景德镇市,萍乡市,九江市,新余市,鹰潭市,赣州市,吉安市,宜春市,抚州市,上饶市;山东省:济南市,青岛市,淄博市,枣庄市,东营市,烟台市,潍坊市,济宁市,泰安市,威海市,日照市,临沂市,德州市,聊城市,滨州市,菏泽市;河南省:郑州市,开封市,洛阳市,平顶山市,安阳市,鹤壁市,新乡市,焦作市,濮阳市,许昌市,漯河市,三门峡市,南阳市,商丘市,信阳市,周口市,驻马店市,济源市;湖北省:武汉市,黄石市,十堰市,宜昌市,襄阳市,鄂州市,荆门市,孝感市,荆州市,黄冈市,咸宁市,随州市,恩施土家族苗族自治州,仙桃市,潜江市,天门市,神农架林区;湖南省:长沙市,株洲市,湘潭市,衡阳市,邵阳市,岳阳市,常德市,张家界市,益阳市,郴州市,永州市,怀化市,娄底市,湘西土家族苗族自治州;广东省:广州市,韶关市,深圳市,珠海市,汕头市,佛山市,江门市,湛江市,茂名市,肇庆市,惠州市,梅州市,汕尾市,河源市,阳江市,清远市,东莞市,中山市,潮州市,揭阳市,云浮市;广西壮族自治区:南宁市,柳州市,桂林市,梧州市,北海市,防城港市,钦州市,贵港市,玉林市,百色市,贺州市,河池市,来宾市,崇左市;海南省:海口市,三亚市,三沙市,儋州市,五指山市,琼海市,文昌市,万宁市,东方市,定安县,屯昌县,澄迈县,临高县,白沙黎族自治县,昌江黎族自治县,乐东黎族自治县,陵水黎族自治县,保亭黎族苗族自治县,琼中黎族苗族自治县;重庆市:重庆市;四川省:成都市,自贡市,攀枝花市,泸州市,德阳市,绵阳市,广元市,遂宁市,内江市,乐山市,南充市,眉山市,宜宾市,广安市,达州市,雅安市,巴中市,资阳市,阿坝藏族羌族自治州,甘孜藏族自治州,凉山彝族自治州;贵州省:贵阳市,六盘水市,遵义市,安顺市,毕节市,铜仁市,黔西南布依族苗族自治州,黔东南苗族侗族自治州,黔南布依族苗族自治州;云南省:昆明市,曲靖市,玉溪市,保山市,昭通市,丽江市,普洱市,临沧市,楚雄彝族自治州,红河哈尼族彝族自治州,文山壮族苗族自治州,西双版纳傣族自治州,大理白族自治州,德宏傣族景颇族自治州,怒江傈僳族自治州,迪庆藏族自治州;西藏自治区:拉萨市,日喀则市,昌都市,林芝市,山南市,那曲市,阿里地区;陕西省:西安市,铜川市,宝鸡市,咸阳市,渭南市,延安市,汉中市,榆林市,安康市,商洛市;甘肃省:兰州市,嘉峪关市,金昌市,白银市,天水市,武威市,张掖市,平凉市,酒泉市,庆阳市,定西市,陇南市,临夏回族自治州,甘南藏族自治州;青海省:西宁市,海东市,海北藏族自治州,黄南藏族自治州,海南藏族自治州,果洛藏族自治州,玉树藏族自治州,海西蒙古族自治州;宁夏回族自治区:银川市,石嘴山市,吴忠市,固原市,中卫市;新疆维吾尔自治区:乌鲁木齐市,克拉玛依市,吐鲁番市,哈密市,昌吉回族自治州,博尔塔拉蒙古自治州,巴音郭楞蒙古自治州,阿克苏地区,克孜勒苏柯尔克孜自治州,喀什地区,和田地区,伊犁哈萨克自治州,塔城地区,阿勒泰地区,石河子市,阿拉尔市,图木舒克市,五家渠市,北屯市,铁门关市,双河市,可克达拉市,昆玉市,胡杨河市,新星市,白杨市;台湾省:台北市,新北市,桃园市,台中市,台南市,高雄市,基隆市,新竹市,嘉义市,新竹县,苗栗县,彰化县,南投县,云林县,嘉义县,屏东县,宜兰县,花莲县,台东县,澎湖县;香港特别行政区:香港特别行政区;澳门特别行政区:澳门特别行政区",Tl=xc.split(";").map(e=>{const[t="",a=""]=e.split(":");return[t,a.split(",")]});function Ti(e){return Tl.find(([t])=>t===e)?.[1]??[]}const kc=[["+852",8],["+853",8],["+65",8],["+886",9],["+44",10]];function Ea(e){return Array.from(String(e??"")).length}function zt(e){return String(e||"").replace(/[\uFF01-\uFF5E]/g,t=>String.fromCharCode(t.charCodeAt(0)-65248)).replace(/\u3000/g," ").trim()}function Hn(e){const t=zt(e);if(t.length>254||/\s/.test(t))return!1;const a=t.split("@");if(a.length!==2)return!1;const[o,s]=a;if(!o||!s||o.length>64||!s.includes("."))return!1;const r=/^[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+(?:\.[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+)*$/u.test(o),i=s.split(".").every(p=>/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(p));return r&&i}function fs(e){const t=zt(e);if(!t)return"";if(t.includes("@"))return Hn(t)?"email":"bad";const a=t.replace(/[\s\-()]/g,"");if(/^1[3-9]\d{9}$/.test(a))return"cn";if(!/^\+[1-9]\d{7,14}$/.test(a)||a.startsWith("+1")&&!/^\+1\d{10}$/.test(a)||a.startsWith("+86")&&!/^\+861[3-9]\d{9}$/.test(a))return"bad";const o=kc.find(([s])=>a.startsWith(s));return o&&a.length-o[0].length!==o[1]?"bad":"phone"}function Ba(e){const t=zt(e);if(!t)return"请输入有效的手机号码";const a=fs(t);if(a==="cn"||a==="phone")return"";const o=t.replace(/[\s\-()]/g,"");return/^\d{8,10}$/.test(o)?"非中国大陆号码请包含国家或地区区号，如 +852 9123 4567。":"请输入有效的手机号码"}function Jo(e){const t=zt(e);if(!t)return"请输入电子邮箱或手机号码";const a=fs(t);if(a==="email"||a==="cn"||a==="phone")return"";if(t.includes("@"))return"请输入有效的电子邮箱";const o=t.replace(/[\s\-()]/g,"");return/^\d{8,10}$/.test(o)?"非中国大陆号码请包含国家或地区区号，如 +852 9123 4567。":"请输入有效的电子邮箱或手机号码"}function Xa(e){const t=zt(e);if(!t)return"";if(t.includes("@"))return Hn(t)?t.replace(/^([^@])[^@]*(@.+)$/,"$1•••$2"):"••••";const a=t.replace(/[\s\-()]/g,""),o=/^(?:(\+86|0086))?(1\d{10})$/.exec(a);return o?`${o[1]?"+86 ":""}${o[2].slice(0,3)} •••• ${o[2].slice(-4)}`:fs(t)==="phone"?`${a.slice(0,4)} •••• ${a.slice(-4)}`:"••••"}function Ri(e){return e.replace(/\D/g,"").slice(0,9).replace(/(\d{3})(?=\d)/g,"$1 ")}function Bi(e){const t=zt(e),a=t.replace(/[\s-]/g,"");return/^1[3-9]\d{9}$/.test(a)?`${a.slice(0,3)} ${a.slice(3,7)} ${a.slice(7)}`:t}const Gs=["至少 8 个字符","至少一个字母（a-z 或 A-Z）","至少一个数字（0-9）","至少一个符号，如 ! @ # $ %"],Ic="!@#$%^&*()_-+={}[]|\\:;\"'<>,.?/~`";function Ks(e){if(!e)return"请设置密码";const t=Ea(e);if(t<8)return"密码至少需要 8 个字符";if(t>64)return"密码不能超过 64 个字符";const a=e.normalize("NFKC"),o=/[A-Za-z]/.test(a),s=/[0-9]/.test(a),r=Array.from(e).some(i=>Ic.includes(i));return!o||!s||!r?"密码需要包含字母、数字和英文符号":""}function Rl(){return"https://docs.pacom.cn".trim()}function Pi(e){const t=Rl(),a=t.replace(/\/+$/,""),o=p=>e?`<label class="au-consent-label" for="${n(e)}">${p}</label>`:p,s=(p,v)=>v?`<a class="au-consent-link" href="${n(v)}" target="_blank" rel="noopener noreferrer">${p}</a>`:o(`《${p}》`),r="".trim()||t&&`${a}/policies/cookies-notice/privacy-notice`,i="".trim()||t&&`${a}/policies/terms-of-use`;return s("隐私保护声明",r)+o("和")+s("使用条款",i)}function Bl(){const e=Rl();return`
    <footer class="au-foot" aria-label="版权、法律与联系信息">
      <span class="au-copyright">© 2026 广州天环智能技术有限公司</span>
      <div class="au-foot-links">
        ${e?`<a href="${n(e)}" target="_blank" rel="noopener noreferrer">隐私和法律</a>`:""}
        <button type="button" data-act="open-contact">联系我们</button>
      </div>
    </footer>
  `}function Pl(e){return`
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
              <span class="au-contact-icon" aria-hidden="true">${wc}</span>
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
          <a class="au-dlg-btn au-dlg-btn--primary" href="mailto:support@pacom.cn">${Sc}<span>发送邮件</span></a>
        </div>
      </section>
    </div>
  `}function Nn(e,t,a){const o=a.length>1?a.map(s=>`<span class="au-info-l au-info-li">${n(s)}</span>`).join(""):n(a[0]??"");return`
    <span class="au-field-info-wrap">
      <button type="button" class="au-field-info-trigger" data-info-trigger="${n(e)}" aria-label="${n(t)}" aria-expanded="false" aria-haspopup="dialog" aria-controls="${n(e)}">
        ${$c}
      </button>
      <span id="${n(e)}" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="${n(t)}" hidden>
        <span class="ws-info-text">${o}</span>
      </span>
    </span>
  `}function Ol(){let e=null,t=null,a=null,o=null;function s(){if(!e||!t||t.hidden)return;if(!document.contains(e)){i(!1);return}const u=e.getBoundingClientRect(),y=t.getBoundingClientRect(),g=12,k=4;let x="top",b=u.top-y.height-k;b<g&&(x="bottom",b=u.bottom+k);let m=u.left+u.width/2-y.width/2;m=Math.max(g,Math.min(m,window.innerWidth-y.width-g)),t.dataset.side=x,t.style.top=`${Math.round(b)}px`,t.style.left=`${Math.round(m)}px`}function r(){t&&(a&&document.contains(a)?o&&o.parentNode===a?a.insertBefore(t,o):a.appendChild(t):t.parentNode===document.body&&t.remove(),a=null,o=null)}function i(u=!1){const y=e;e&&e.setAttribute("aria-expanded","false"),t&&(t.hidden=!0,r()),e=null,t=null,u&&y&&document.contains(y)&&y.focus({preventScroll:!0})}function p(u){const y=u.dataset.infoTrigger;if(!y)return;const g=document.getElementById(y);if(g){if(e===u&&!g.hidden){i(!1);return}i(!1),e=u,t=g,a=g.parentNode,o=g.nextSibling,g.parentNode!==document.body&&document.body.appendChild(g),u.setAttribute("aria-expanded","true"),g.hidden=!1,s()}}function v(u){if(!t||t.hidden)return;const y=u.target;y&&(t.contains(y)||e?.contains(y))||i(!1)}function f(u){u.key==="Escape"&&t&&!t.hidden&&(u.preventDefault(),u.stopPropagation(),i(!0))}function c(){s()}return document.addEventListener("pointerdown",v,!0),document.addEventListener("keydown",f,!0),window.addEventListener("resize",c),window.addEventListener("scroll",c,!0),{bind(u){u.querySelectorAll("[data-info-trigger]").forEach(y=>{y.dataset.infoBound!=="1"&&(y.dataset.infoBound="1",y.addEventListener("click",g=>{g.preventDefault(),p(y)}))})},close:i,isOpen:()=>!!(t&&!t.hidden),destroy(){i(!1),document.removeEventListener("pointerdown",v,!0),document.removeEventListener("keydown",f,!0),window.removeEventListener("resize",c),window.removeEventListener("scroll",c,!0)}}}function Nl(e){e.querySelectorAll("[data-space-resize]").forEach(t=>{t.dataset.resizeBound!=="1"&&(t.dataset.resizeBound="1",t.addEventListener("pointerdown",a=>{if(t.disabled)return;const o=t.dataset.spaceResize,s=o?document.getElementById(o):null;if(!(s instanceof HTMLTextAreaElement)||s.disabled)return;a.preventDefault();const r=a.clientY,i=s.getBoundingClientRect().height,p=parseFloat(getComputedStyle(s).minHeight)||72;try{t.setPointerCapture(a.pointerId)}catch{}const v=c=>{s.style.height=`${Math.max(p,Math.round(i+c.clientY-r))}px`},f=()=>{t.removeEventListener("pointermove",v),t.removeEventListener("pointerup",f),t.removeEventListener("pointercancel",f)};t.addEventListener("pointermove",v),t.addEventListener("pointerup",f),t.addEventListener("pointercancel",f)}),t.addEventListener("keydown",a=>{if(t.disabled||a.key!=="ArrowUp"&&a.key!=="ArrowDown")return;const o=t.dataset.spaceResize,s=o?document.getElementById(o):null;if(!(s instanceof HTMLTextAreaElement)||s.disabled)return;a.preventDefault();const r=parseFloat(getComputedStyle(s).minHeight)||72,i=Math.max(r,Math.round(s.getBoundingClientRect().height+(a.key==="ArrowDown"?16:-16)));s.style.height=`${i}px`}))})}function Ul(e){const t=e.querySelector(".au-split"),a=e.querySelector(".au-left");if(!t||!a)return()=>{};const o=()=>{const i=a.scrollHeight-a.clientHeight-a.scrollTop;t.classList.toggle("has-scroll-more",i>6)};a.addEventListener("scroll",o,{passive:!0}),window.addEventListener("resize",o);const s=typeof ResizeObserver<"u"?new ResizeObserver(o):null;if(s){s.observe(a);const i=a.querySelector(".au-center");i&&s.observe(i)}o();const r=window.requestAnimationFrame(o);return()=>{window.cancelAnimationFrame(r),a.removeEventListener("scroll",o),window.removeEventListener("resize",o),s?.disconnect()}}function Vl(e,t="support@pacom.cn"){const a=e.querySelector('[data-act="copy-support"]');if(!a)return()=>{};let o=null;const s=()=>{navigator.clipboard?.writeText&&navigator.clipboard.writeText(t).catch(()=>{}),a.classList.add("is-copied"),a.innerHTML=`${zl}<span>已复制</span>`,o!==null&&window.clearTimeout(o),o=window.setTimeout(()=>{o=null,document.contains(a)&&(a.classList.remove("is-copied"),a.innerHTML=`${ho}<span>复制</span>`)},1800)};return a.addEventListener("click",s),()=>{a.removeEventListener("click",s),o!==null&&(window.clearTimeout(o),o=null)}}function Hl(e){if(!e)return()=>{};const t='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',a=o=>{if(o.key!=="Tab")return;const s=Array.from(e.querySelectorAll(t)).filter(v=>!v.closest("[hidden]")&&v.offsetParent!==null);if(s.length===0){o.preventDefault(),e.focus();return}const r=s[0],i=s[s.length-1],p=document.activeElement;o.shiftKey?(!p||p===r||!e.contains(p))&&(o.preventDefault(),i.focus()):(!p||p===i||!e.contains(p))&&(o.preventDefault(),r.focus())};return e.addEventListener("keydown",a),()=>{e.removeEventListener("keydown",a)}}const cs={北京市:["北京市"],天津市:["天津市"],河北省:["石家庄市","唐山市","秦皇岛市","邯郸市","邢台市","保定市","张家口市","承德市","沧州市","廊坊市","衡水市"],山西省:["太原市","大同市","阳泉市","长治市","晋城市","朔州市","晋中市","运城市","忻州市","临汾市","吕梁市"],内蒙古自治区:["呼和浩特市","包头市","乌海市","赤峰市","通辽市","鄂尔多斯市","呼伦贝尔市","巴彦淖尔市","乌兰察布市","兴安盟","锡林郭勒盟","阿拉善盟"],辽宁省:["沈阳市","大连市","鞍山市","抚顺市","本溪市","丹东市","锦州市","营口市","阜新市","辽阳市","盘锦市","铁岭市","朝阳市","葫芦岛市"],吉林省:["长春市","吉林市","四平市","辽源市","通化市","白山市","松原市","白城市","延边朝鲜族自治州"],黑龙江省:["哈尔滨市","齐齐哈尔市","鸡西市","鹤岗市","双鸭山市","大庆市","伊春市","佳木斯市","七台河市","牡丹江市","黑河市","绥化市","大兴安岭地区"],上海市:["上海市"],江苏省:["南京市","无锡市","徐州市","常州市","苏州市","南通市","连云港市","淮安市","盐城市","扬州市","镇江市","泰州市","宿迁市"],浙江省:["杭州市","宁波市","温州市","嘉兴市","湖州市","绍兴市","金华市","衢州市","舟山市","台州市","丽水市"],安徽省:["合肥市","芜湖市","蚌埠市","淮南市","马鞍山市","淮北市","铜陵市","安庆市","黄山市","滁州市","阜阳市","宿州市","六安市","亳州市","池州市","宣城市"],福建省:["福州市","厦门市","莆田市","三明市","泉州市","漳州市","南平市","龙岩市","宁德市"],江西省:["南昌市","景德镇市","萍乡市","九江市","新余市","鹰潭市","赣州市","吉安市","宜春市","抚州市","上饶市"],山东省:["济南市","青岛市","淄博市","枣庄市","东营市","烟台市","潍坊市","济宁市","泰安市","威海市","日照市","临沂市","德州市","聊城市","滨州市","菏泽市"],河南省:["郑州市","开封市","洛阳市","平顶山市","安阳市","鹤壁市","新乡市","焦作市","濮阳市","许昌市","漯河市","三门峡市","南阳市","商丘市","信阳市","周口市","驻马店市","济源市"],湖北省:["武汉市","黄石市","十堰市","宜昌市","襄阳市","鄂州市","荆门市","孝感市","荆州市","黄冈市","咸宁市","随州市","恩施土家族苗族自治州","仙桃市","潜江市","天门市","神农架林区"],湖南省:["长沙市","株洲市","湘潭市","衡阳市","邵阳市","岳阳市","常德市","张家界市","益阳市","郴州市","永州市","怀化市","娄底市","湘西土家族苗族自治州"],广东省:["广州市","韶关市","深圳市","珠海市","汕头市","佛山市","江门市","湛江市","茂名市","肇庆市","惠州市","梅州市","汕尾市","河源市","阳江市","清远市","东莞市","中山市","潮州市","揭阳市","云浮市"],广西壮族自治区:["南宁市","柳州市","桂林市","梧州市","北海市","防城港市","钦州市","贵港市","玉林市","百色市","贺州市","河池市","来宾市","崇左市"],海南省:["海口市","三亚市","三沙市","儋州市","五指山市","琼海市","文昌市","万宁市","东方市","定安县","屯昌县","澄迈县","临高县","白沙黎族自治县","昌江黎族自治县","乐东黎族自治县","陵水黎族自治县","保亭黎族苗族自治县","琼中黎族苗族自治县"],重庆市:["重庆市"],四川省:["成都市","自贡市","攀枝花市","泸州市","德阳市","绵阳市","广元市","遂宁市","内江市","乐山市","南充市","眉山市","宜宾市","广安市","达州市","雅安市","巴中市","资阳市","阿坝藏族羌族自治州","甘孜藏族自治州","凉山彝族自治州"],贵州省:["贵阳市","六盘水市","遵义市","安顺市","毕节市","铜仁市","黔西南布依族苗族自治州","黔东南苗族侗族自治州","黔南布依族苗族自治州"],云南省:["昆明市","曲靖市","玉溪市","保山市","昭通市","丽江市","普洱市","临沧市","楚雄彝族自治州","红河哈尼族彝族自治州","文山壮族苗族自治州","西双版纳傣族自治州","大理白族自治州","德宏傣族景颇族自治州","怒江傈僳族自治州","迪庆藏族自治州"],西藏自治区:["拉萨市","日喀则市","昌都市","林芝市","山南市","那曲市","阿里地区"],陕西省:["西安市","铜川市","宝鸡市","咸阳市","渭南市","延安市","汉中市","榆林市","安康市","商洛市"],甘肃省:["兰州市","嘉峪关市","金昌市","白银市","天水市","武威市","张掖市","平凉市","酒泉市","庆阳市","定西市","陇南市","临夏回族自治州","甘南藏族自治州"],青海省:["西宁市","海东市","海北藏族自治州","黄南藏族自治州","海南藏族自治州","果洛藏族自治州","玉树藏族自治州","海西蒙古族自治州"],宁夏回族自治区:["银川市","石嘴山市","吴忠市","固原市","中卫市"],新疆维吾尔自治区:["乌鲁木齐市","克拉玛依市","吐鲁番市","哈密市","昌吉回族自治州","博尔塔拉蒙古自治州","巴音郭楞蒙古自治州","阿克苏地区","克孜勒苏柯尔克孜自治州","喀什地区","和田地区","伊犁哈萨克自治州","塔城地区","阿勒泰地区","石河子市","阿拉尔市","图木舒克市","五家渠市","北屯市","铁门关市","双河市","可克达拉市","昆玉市","胡杨河市","新星市","白杨市"],台湾省:["台北市","新北市","桃园市","台中市","台南市","高雄市","基隆市","新竹市","嘉义市","新竹县","苗栗县","彰化县","南投县","云林县","嘉义县","屏东县","宜兰县","花莲县","台东县","澎湖县"],香港特别行政区:["香港特别行政区"],澳门特别行政区:["澳门特别行政区"]},jc=["办公","商业","酒店","医疗","教育","科研","文化体育","住宅","工业","数据中心","混合用途","其他"],Wl={"Asia/Shanghai":"中国标准时间（UTC+08:00）","Asia/Hong_Kong":"香港时间（UTC+08:00）","Asia/Macau":"澳门时间（UTC+08:00）","Asia/Taipei":"台北时间（UTC+08:00）",UTC:"协调世界时（UTC）"},Ec=[...new Set([...Object.keys(Wl),...Intl.supportedValuesOf?.("timeZone")??[]])],Zl=e=>Wl[e]??e;function Lc(e){return{香港特别行政区:"Asia/Hong_Kong",澳门特别行政区:"Asia/Macau",台湾省:"Asia/Taipei"}[e]??"Asia/Shanghai"}function ba(e,t){return e==="online"?{label:"在线",cls:"pacom-badge--online",dot:"pacom-dot--online"}:e==="degraded"?{label:"信号降级",cls:"pacom-badge--warning",dot:"pacom-dot--warning"}:e==="unknown"?{label:t?"状态未知":"待入网",cls:"pacom-badge--neutral",dot:"pacom-dot--offline"}:{label:"离线",cls:"pacom-badge--critical",dot:"pacom-dot--critical"}}function Cc(e){return{updateProject:!!e.updateProject,spatial:!!(e.createProject&&e.upsertFloor&&e.upsertZone),createBuilding:!!e.createBuildingWithFloors,createDevice:!!e.createDeploymentDevice,manageDevice:!!(e.updateDeploymentDevice&&e.deleteDeploymentDevice),lightMarkers:!!(e.addLightMarker&&e.deleteLightMarker),meshRoles:!!e.updateMeshRole,edgeSync:!!e.syncEdgeGateway,deviceParams:!!(e.getDeviceParams&&e.saveDeviceParams&&e.getFloorCurrentSignature),deviceGroups:!!(e.upsertDeviceGroup&&e.deleteDeviceGroup),floorDocs:!!e.attachFloorDoc,manageDocs:!!(e.deleteFloorDoc&&e.updateFloorDocCategory),manageConnections:!!(e.upsertConnection&&e.deleteConnection),restartEdge:!!e.restartEdgeService,stageSnapshot:!!e.saveDeliveryStageSnapshot,signOffDelivery:!!e.signOffDeliveryBatch,rejectDelivery:!!e.rejectDeliveryBatch,deferredFloors:!!e.toggleFloorDeferred}}function ia(e){return(e instanceof Error?e.message:String(e)).replace(/^\s*(?:400|401|403|404|409|500)\s+[A-Z_]+:\s*/i,"").trim()}const Dn={project_config:{title:"项目配置",subtitle:"管理项目、楼宇、楼层图和功能区。",granularity:"floor"},device_marking:{title:"设备标记",subtitle:"在楼层图上标记设备、灯点和回路，核对安装位置。",granularity:"floor"},device_list:{title:"设备清单",subtitle:"查看当前范围的设备、绑定关系和在线状态。",granularity:"floor"},device_groups:{title:"设备分组",subtitle:"维护端侧蓝牙 Mesh 自治联动组与云端业务分组，支持成员编排与群组试控。",granularity:"floor"},device_network:{title:"设备网络",subtitle:"查看无线蓝牙 Mesh 通信树与业务供能流向，执行网络体检与边缘网关同步。",granularity:"floor"},connections:{title:"系统接入",subtitle:"查看范围内的接入通道、端点和点位映射。",granularity:"floor"},acceptance:{title:"配置进度",subtitle:"核对本期楼层、待处理事项与交付记录。",granularity:"floor"}},Qo={pending:{label:"待测通",cls:"pacom-badge--neutral"},connected:{label:"已连通",cls:"pacom-badge--online"},degraded:{label:"通信降级",cls:"pacom-badge--warning"},disconnected:{label:"已断开",cls:"pacom-badge--critical"}},yo={gateway:"网关 / 适配器",lighting:"照明回路",hvac:"暖通空调",sensor:"环境传感",meter:"智能电表"},Un={lab:"实验区",office:"办公区",meeting:"会议室",corridor:"走廊 / 公区",utility:"机房 / 后勤",outdoor:"露台 / 活动区",unclassified:"未分类"},Ys=[{key:"sensor",label:"智能传感器",category:"sensor",defaultProxy:!0,defaultRelay:!1,hint:"建议每层启用 2–3 个 Proxy，空旷 20–30m 按需开 Relay"},{key:"panel_3",label:"三控开关面板",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"建议关闭 Proxy/Relay 防止广播干扰，自动生成回路灯点"},{key:"driver",label:"调光驱动器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"支持亮度调光，自动生成 1 个回路灯点"},{key:"breaker",label:"智能断路器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"用于非调光照明回路改造"},{key:"adapter",label:"蓝牙适配器",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"Mesh 网络收发中心，默认关闭 Proxy/Relay"},{key:"gateway",label:"边缘网关",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"承载云边同步与本地自治"},{key:"repeater",label:"纯中继器",category:"gateway",defaultProxy:!1,defaultRelay:!0,hint:"混凝土墙 / 拐角弱信号区专用中继，默认开启 Relay"},{key:"hvac",label:"空调内机",category:"hvac",defaultProxy:!1,defaultRelay:!1,hint:"经空调网关有线接入，不加入蓝牙 Mesh"},{key:"meter",label:"智能电表",category:"meter",defaultProxy:!1,defaultRelay:!1,hint:"经 485 / 通讯管理机有线接入"}],Gl=[{key:"lab_std",label:"标准实验层",items:[{suffix:"东侧实验区",category:"lab"},{suffix:"西侧实验区",category:"lab"},{suffix:"核心走廊与管井",category:"corridor"}]},{key:"office_std",label:"标准办公层",items:[{suffix:"开放办公区",category:"office"},{suffix:"会议室",category:"meeting"},{suffix:"公共走廊与茶水区",category:"corridor"}]},{key:"lobby_1f",label:"首层大堂",items:[{suffix:"入口大堂与展厅",category:"corridor"},{suffix:"配电与后勤机房",category:"utility"}]},{key:"roof_plant",label:"屋面设备层",items:[{suffix:"空调主机区",category:"utility"},{suffix:"水泵与排风设备区",category:"utility"}]}],Xs=["bacnet_ip","modbus_tcp","modbus_rtu","knx","mqtt","dali"],qc=new Set(["bacnet_ip","modbus_tcp","modbus_rtu","knx"]);function nn(e){return!(e.category==="hvac"||e.category==="meter"||e.category!=="gateway"&&e.hardwareBinding&&qc.has(e.hardwareBinding.protocol))}function Kl(e){return`mesh-${e.replace(/[^a-z0-9]/gi,"").slice(-4).toLowerCase()||"01"}`}function Uo(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面")||t.includes("屋顶")||t.includes("天面"))return 999;const a=t.match(/(-?\d+)/);if(!a)return 0;const o=Number(a[1]);return t.startsWith("B")||t.includes("地下")||t.includes("负")?-Math.abs(o):o}const Oi={一:1,二:2,三:3,四:4,五:5,六:6,七:7,八:8,九:9,十:10,十一:11,十二:12,十三:13,十四:14,十五:15,十六:16,十七:17,十八:18,十九:19,二十:20,二十一:21,二十二:22,二十三:23,二十四:24,二十五:25},Js={mesh_auto:["灯光联动组（传感-面板）","调光器群控组"],cloud_biz:["空调业务组","行政 / 标牌管控组","跨区综合管控组"]},Ac=["竣工图纸","回路图纸","点位清单","设备手册","调试记录","其他资料"];function Mc(e){const t=e.toLowerCase();return t.endsWith(".xlsx")||t.endsWith(".xls")||t.endsWith(".csv")?"点位清单":t.endsWith(".doc")||t.endsWith(".docx")?"设备手册":t.endsWith(".dwg")||t.endsWith(".dxf")||t.endsWith(".png")||t.endsWith(".jpg")||t.endsWith(".jpeg")||t.endsWith(".webp")?"竣工图纸":t.endsWith(".pdf")?t.includes("手册")||t.includes("维保")?"设备手册":t.includes("回路")?"回路图纸":"竣工图纸":"其他资料"}function zn(e){const a=e.trim().replace(/\.[a-z0-9]{1,6}$/i,""),o=a.toUpperCase();if(/(?:^|[^A-Z0-9])(RF|ROOF)(?:[^A-Z0-9]|$)/.test(o)||/屋面|屋顶|天面/.test(a))return"RF";const s=o.match(/(?:^|[^A-Z0-9])B0*(\d+)F?(?:[^A-Z0-9]|$)/);if(s)return`B${Number(s[1])}`;const r=a.match(/(?:地下|负)(0*\d+|[一二三四五六七八九十]+)(?:层|楼)?/);if(r){const f=/^\d+$/.test(r[1])?Number(r[1]):Oi[r[1]];if(f)return`B${f}`}if(/首层|一层/.test(a))return"1F";const i=o.match(/(?:^|[^A-Z0-9])0*(\d+)F(?:[^A-Z0-9]|$)/);if(i)return`${Number(i[1])}F`;const p=o.match(/(?:^|[^A-Z0-9])F0*(\d+)(?:[^A-Z0-9]|$)/);if(p)return`${Number(p[1])}F`;const v=a.match(/(0*\d+|[一二三四五六七八九十]+)(?:层|楼)/);if(v){const f=/^\d+$/.test(v[1])?Number(v[1]):Oi[v[1]];if(f)return`${f}F`}return null}function Yl(e){return new Promise((t,a)=>{const o=new FileReader;o.onload=()=>typeof o.result=="string"?t(o.result):a(new Error("无法读取图片内容")),o.onerror=()=>a(new Error(`读取文件「${e.name}」失败`)),o.readAsDataURL(e)})}async function es(e,t=1600,a=.82){if(!e.size||e.type&&!e.type.startsWith("image/"))throw new Error("请选择有效的楼层图或图片文件");const o=await Yl(e);return typeof document>"u"?o:new Promise((s,r)=>{const i=new Image;i.onload=()=>{if(!i.naturalWidth||!i.naturalHeight){r(new Error("图片无法解码，请重新选择文件"));return}if(e.size<140*1024){s(o);return}try{const p=Math.min(1,t/Math.max(i.naturalWidth||1,i.naturalHeight||1)),v=Math.max(1,Math.round(i.naturalWidth*p)),f=Math.max(1,Math.round(i.naturalHeight*p)),c=document.createElement("canvas");c.width=v,c.height=f;const u=c.getContext("2d");if(!u){s(o);return}u.drawImage(i,0,0,v,f);const y=c.toDataURL("image/webp",a);s(y.length>0&&y.length<o.length?y:o)}catch{s(o)}},i.onerror=()=>r(new Error("图片无法解码，请移除后重新选择文件")),i.src=o})}function Ni(e){const t=e.name.match(/\b((?:FCU|VAV|AHU|PAU|GW|AP|SW|DM)-\d+)\b/i);if(t?.[1])return t[1].toUpperCase();const a=e.name.replace(/^[A-Z]?\d+F\s*|[A-Z]?RF\s*|[A-Z]?B\d+\s*/i,"").trim()||e.name.trim();return a.length>9?`${a.slice(0,8)}…`:a}function Xl(e,t,a){return e.status!=="frozen"?!1:!e.deviceCount||e.verifiedCount!==e.deviceCount||!t?!0:t.snapshotSource==="legacy_missing"||!t.configSignature||!t.fttPassedAt||!jr(t.devices,e.deviceCount,a)}function Fc(e,t){if(t.status!=="frozen")return!1;if(e.buildingDeliveries.some(r=>r.floorId===t.floorId&&r.id!==t.id&&r.status!=="draft"&&r.frozenAt>t.frozenAt)||e.planChangeAlerts[t.floorId]||e.edgeSyncByFloor[t.floorId]?.dirty)return!0;const o=e.deliverySnapshotMetaMap[t.id],s=e.floorCurrentSignatures[t.floorId];return!!(o&&o.snapshotSource!=="legacy_missing"&&s&&o.configSignature!==s)}function oi(e,t){const a=e.floorCurrentSignatures[t];if(!a||e.floorGateReadErrors?.[t]||e.planChangeAlerts[t]||e.edgeSyncByFloor[t]?.dirty)return null;for(const o of e.buildingDeliveries){if(o.floorId!==t||o.status==="draft")continue;const s=e.deliverySnapshotMetaMap[o.id];if(s&&s.snapshotSource!=="legacy_missing"&&s.devices.length>0&&s.configSignature===a&&(o.status==="delivered"||!Xl(o,s,e.isDemoMode?"demo":"live")))return{batch:o,status:o.status==="delivered"?"delivered":"frozen"}}return null}function en(e,t,a){const o=a??e.deliverySnapshotMetaMap[t.id]??null,s=e.floorCurrentSignatures[t.floorId],r=Fc(e,t)||t.status==="frozen"&&!!(s&&o?.configSignature&&s!==o.configSignature),i=!r&&Xl(t,o,e.isDemoMode?"demo":"live"),p=t.status==="draft"&&!!(o?.rejectedAt||o?.rejectReason),v=oi(e,t.floorId),f=v?.batch.versionTag??"—";if(t.status==="delivered")return{actionLabel:"已交付",badgeLabel:"已交付",badgeCls:"pacom-badge--online",validityLabel:v?.batch.id===t.id?"当前有效（已签收交付）":"历史已交付（后续已有新变更）",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:f};if(t.status==="draft")return{actionLabel:p?"已退回整改":"阶段留档",badgeLabel:p?"已退回":"阶段留档",badgeCls:p?"pacom-badge--critical":"pacom-badge--warning",validityLabel:p?"已退回整改（不可签收）":"施工过程留档（不可签收）",superseded:!1,missingEvidence:!1,isRejected:p,canSignOff:!1,latestEffectiveVersion:f};if(r)return{actionLabel:"已冻结",badgeLabel:"已过期",badgeCls:"pacom-badge--neutral",validityLabel:"已过期（现场已变更或被新版替代）",superseded:!0,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:f};if(i)return{actionLabel:"已冻结",badgeLabel:"缺证据",badgeCls:"pacom-badge--warning",validityLabel:"缺原始证据或核验不完整（仅限查阅）",superseded:!1,missingEvidence:!0,isRejected:!1,canSignOff:!1,latestEffectiveVersion:f};const c=e.tree.floors.find(x=>x.id===t.floorId),u=e.tree.buildings.find(x=>x.id===c?.buildingId),y=e.session.scope,g=!!(s&&o?.configSignature===s&&!e.floorGateReadErrors?.[t.floorId]),k=e.deferredFloorIds.has(t.floorId);return{actionLabel:"已冻结",badgeLabel:g?k?"已暂缓":"待签收":"待核实",badgeCls:"pacom-badge--accent",validityLabel:g?k?"本层已暂缓本期交付":"当前有效（待接收方签收）":"尚未核实当前配置与交付条件，请重新读取",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!!(g&&!k&&y.canReceiveDelivery&&!y.allowedZoneIds?.length&&u?.projectId===t.projectId&&y.allowedProjectIds.includes(t.projectId)&&y.allowedBuildingIds.includes(u.id)&&y.allowedFloorIds.includes(t.floorId)),latestEffectiveVersion:f}}function Jl(e,t,a){const o=a??Zn(e,t);if(o.deviceLoadState==="forbidden")return{label:"无权查看",cls:"pacom-badge--warning",currentVersionTag:"",curDelivery:null};if(o.deviceLoadState==="error")return{label:"读取失败",cls:"pacom-badge--critical",currentVersionTag:"",curDelivery:null};const s=e.buildingDevicesByFloor.get(t)??(t===e.activeFloorId?e.floorDevices:[]),r=o.deferred?null:oi(e,t),i=o.deferred?"本期不纳入":r?.status==="delivered"?"已交付":r?.status==="frozen"?"待签收":o.readyForFormalFreeze?"可正式冻结":o.planAlert?"换图待核对":s.length>0?!o.fttRecord&&!o.syncDirty&&o.placedCount===s.length&&o.boundVerifiedCount===s.length&&o.onlineCount===s.length?"待执行自检":"实施中":"待配置",p=o.deferred?"pacom-badge--neutral":r?.status==="delivered"||o.readyForFormalFreeze?"pacom-badge--online":r?.status==="frozen"?"pacom-badge--accent":s.length>0?"pacom-badge--warning":"pacom-badge--neutral";return{label:i,cls:p,currentVersionTag:r?.batch.versionTag??"",curDelivery:r}}function Zn(e,t){const a=e.tree.floors.find(te=>te.id===t),o=e.floorDeviceLoadState?.[t],s=o?.state??"loaded",r=o?.message,i=s==="loaded"?e.buildingDevicesByFloor.get(t)??(t===e.activeFloorId?e.floorDevices:[]):[],p=e.deferredFloorIds.has(t),v=!!a?.plan,f=i.filter(te=>!!te.planPoint).length,c=i.filter(te=>te.physicalInstalled&&!!te.hardwareBinding).length,u=i.filter(te=>te.connectivity==="online").length,y=e.edgeSyncByFloor[t]??(t===e.activeFloorId?e.edgeSync:void 0),g=!y||y.dirty||!y.lastSyncedAt,k=e.planChangeAlerts[t]??null,x=kn(a),b=e.floorFttRecords[t],m=b?.edgeSyncVersion!=null?b.edgeSyncVersion===y?.version:!!(b?.configSignature&&b.configSignature===e.floorCurrentSignatures?.[t]),$=!g&&!k&&!x&&m&&b?.floorId===t&&b.deviceCount===i.length&&Number.isFinite(Date.parse(b.passedAt))?b:null,q=[];return e.floorCurrentSignatures?.[t]||q.push("尚未读取楼层配置版本"),e.floorGateReadErrors?.[t]&&q.push(e.floorGateReadErrors[t]),e.session.scope.allowedZoneIds?.length&&q.push("全层验收需要完整楼层权限"),p||(s==="forbidden"?q.push(r||"无权查看本层设备（403）"):s==="error"?q.push(r||"设备列表加载失败"):(v||q.push("待上传平面底图"),i.length===0&&q.push("本层尚无登记设备"),i.length>0&&f<i.length&&q.push(`未标记 ${i.length-f} 台`),i.length>0&&c<i.length&&q.push(`待绑定或复核 ${i.length-c} 台`),i.length>0&&u<i.length&&q.push(`待入网或离线 ${i.length-u} 台`),g&&q.push("待同步边缘配置"),k&&q.push("换图后待核对点位"),x&&q.push("管理边界待复核"),a&&e.tree.zones.some(te=>te.floorId===t&&Gn(te,a))&&q.push("功能区轮廓待复核"),i.length>0&&!$&&q.push("尚未通过全层自检（FTT）"))),{hasPlan:v,deviceLoadState:s,deviceLoadError:r,deviceCount:i.length,placedCount:f,boundVerifiedCount:c,onlineCount:u,syncDirty:g,planAlert:k,fttRecord:$,deferred:p,blockers:q,readyForFormalFreeze:!p&&s==="loaded"&&i.length>0&&q.length===0}}function _c(e,t){return(e.pointMappings??[]).map(a=>{const o=t.find(i=>i.id===a.deviceId&&i.projectId===e.projectId&&(!e.floorId||i.floorId===e.floorId)),s=o?.telemetry[a.pointKey],r=!!s&&s.value!=null&&Number.isFinite(Date.parse(s.collectedAt));return{deviceId:o?.id??"",deviceName:o?.name??"设备资料不可用",pointName:s?.label??a.pointKey,value:r?`${s.value}${s.unit?" "+s.unit:""}`:"暂无采样",interval:"",lastSeen:r?s.collectedAt:"",quality:r?s.stale?"delayed":"online":"unknown"}})}function vs(e,t){if(e.managedFloorMode==="selected")return[];const a=new Set(t.map(s=>s.kind==="roof"?"RF":s.kind==="below"?`B${Math.abs(s.level)}`:`${s.level}F`)),o=[];for(let s=1;s<=e.aboveFloors;s+=1){const r=`${s}F`;a.has(r)||o.push({kind:"above",level:s,name:r})}for(let s=1;s<=e.belowFloors;s+=1){const r=`B${s}`;a.has(r)||o.push({kind:"below",level:-s,name:r})}return e.hasRoof&&!a.has("RF")&&o.push({kind:"roof",level:99,name:"RF"}),o}function xn(e,t){return`<button type="button" class="dep-info-btn" data-dep-info="${n(t)}" aria-label="${n(e)}" aria-expanded="false">${Ce("info",14)}</button>`}function Dc(e){const t=e.manual??Xo(e.position.location),a=["CGCS2000","WGS84","GCJ02"];return`<details class="reg-coordinate-editor" data-manual-position ${t.open?"open":""}>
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
  </details>`}function zc(e,t,a){const o=e.querySelector("[data-manual-position]"),s=x=>o.querySelector(`[name="${x}"]`),r=s("pLng"),i=s("pLat"),p=s("pConfirmLocation"),v=o.querySelector("[name=pCrs]"),f=o.querySelector("[data-manual-confirm]"),c=o.querySelector("[data-coordinate-error]"),u=o.querySelector("[data-reset-coordinates]");function y(){const x=Xo(t.position.location);t.manual={...x,open:o.open},r.value=x.lng,i.value=x.lat,v.value=x.crs,p.checked=!1}function g(){o.hidden=t.position.open;const x=t.manual,b=x&&Zs(x,t.position.location);u.hidden=!b?.changed,f.hidden=!(b?.changed&&b.valid),p.checked=!f.hidden&&!!x?.confirmed,f.querySelector("span").textContent=b?.point?"确认使用这组坐标":"确认清除项目坐标",c.hidden=!b?.changed||b.valid,c.textContent=!x?.crs&&x?.lng&&x.lat?"请选择这组坐标的原始坐标系。":"请成对填写有效经纬度，或同时清空两项。"}const k=x=>{t.manual||(t.manual=Xo(t.position.location));const b=t.manual;(b.lng!==r.value||b.lat!==i.value||b.crs!==v.value)&&(b.confirmed=!1),Object.assign(b,{lng:r.value,lat:i.value,crs:v.value,open:o.open,badInput:r.validity.badInput||i.validity.badInput}),x.target===p&&(b.confirmed=p.checked),g()};return o.addEventListener("input",k),o.addEventListener("change",k),o.addEventListener("toggle",()=>{o.isConnected&&((t.manual??=Xo(t.position.location)).open=o.open)}),u.onclick=()=>{y(),g(),a(),r.focus()},g(),{sync:g,reset:y,invalidate(){t.manual&&(t.manual.confirmed=!1)},preview(){const x=t.manual&&Zs(t.manual,t.position.location);return x?.changed&&x.valid&&t.manual?.confirmed?x.point??void 0:t.position.location}}}function _s(e){return{requestId:crypto.randomUUID(),name:e?.name??"",projectType:e?.projectType??"",province:e?.province??"",city:e?.city??"",address:e?.address??"",timezone:e?e.timezone||"":"Asia/Shanghai",manualTimezone:!!e,description:e?.description??"",imageUrl:e?.imageUrl,position:{location:e?.location,needsReview:!1,open:!1,zoom:15}}}function Tc(e){const t=e.name.trim();return!t||e.position.needsReview||e.position.pending?null:{name:t,requestId:e.requestId,projectType:e.projectType||void 0,province:e.province||void 0,city:e.city||void 0,address:e.address.trim()||void 0,timezone:e.timezone,description:e.description.trim()||void 0,imageUrl:e.imageUrl||void 0,location:e.position.location}}function Ql(e,t,a){const{location:o,pending:s,needsReview:r,open:i}=e.position,p=e.manual&&Zs(e.manual,o),v=(c,u)=>({status:c,reason:u,next:void 0});if(s)return v("落点待确认","请确认落点，或仅保留地址");if(p?.changed){if(i)return v("已保留手工坐标草稿，请确认或取消地图选点。","请确认或取消地图选点");if(!p.valid||!e.manual?.confirmed)return v("手工坐标待确认","请核对手工坐标");const c=p.point?{...p.point,confirmed:!0,confirmedAt:a}:null;return{status:c?`待保存 · ${Fi(c)} · 坐标系 ${So(c.crs)}`:"保存后将清除项目坐标",reason:"",next:c}}if(r&&!(t?.location&&ms(t.location,o)))return v("地址已更改，请重新核对落点","请确认落点，或仅保留地址");let f="";if(r)f="地址已更改，原落点将保留";else if(o){const c=Fi(o);f=c?`${o.confirmed?"已确认":"待核对"} · ${c} · 坐标系 ${So(o.crs)}`:"坐标无效，请核对"}else t?.location&&(f="保存后将清除项目坐标");return{status:f,reason:"",next:o}}function Ui(e,t,a){const{reason:o,next:s}=Ql(e,t,a);if(!e.name.trim()||o)return null;const r={};for(const i of["name","projectType","province","city","address","timezone","description"]){const p=e[i].trim();p!==(t[i]??"").trim()&&(r[i]=p)}return(e.imageUrl||"")!==(t.imageUrl||"")&&(r.imageUrl=e.imageUrl||""),(!ms(s,t.location)||s?.confirmed&&!t.location?.confirmed)&&(r.location=s??null),r}function mo(e,t,a,o=s=>s){const s=t&&!e.includes(t)?[t,...e]:e;return(a===void 0?"":`<option value="">${n(a)}</option>`)+s.map(r=>`<option value="${n(r)}"${r===t?" selected":""}>${n(o(r))}</option>`).join("")}function Vi(e,t,a){const o=a?"编辑项目":"创建项目",s=a?"保存更改":"创建项目";return`<dialog class="dep-modal-scrim reg-dialog" data-modal-scrim role="dialog" aria-modal="true" aria-label="${o}">
    <form class="dep-modal-card dep-object-form reg-form" ${a?`data-save-project="${n(a.project.id)}"`:"data-create-project"} novalidate>
      <header class="dep-modal-head"><div><h3 class="dep-modal-title">${o}</h3>
        ${t?`<p class="reg-org">所属机构　${n(t)}</p>`:""}</div>
        <button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${Ce("x",16)}</button></header>
      <div class="dep-modal-body"><div class="reg-fields">
        <div class="dep-modal-error" role="alert" data-object-error>${n(e.saveError||a?.error||"")}</div>
        <div><label for="reg-name">项目名称</label><input class="pacom-input" name="pName" id="reg-name" required autofocus autocomplete="off"
          value="${n(e.name)}" aria-describedby="reg-name-error"><p id="reg-name-error" class="reg-error" hidden>请输入项目名称。</p></div>
        ${a?.profileOnly?"<fieldset hidden disabled>":""}
        <div><label for="reg-type">项目类型</label><select id="reg-type" name="pType" class="pacom-select">${mo(jc,e.projectType,"选择主要用途")}</select></div>
        <div role="group" aria-labelledby="reg-region-label"><span id="reg-region-label" class="reg-label">项目所在地</span><div class="reg-region">
          <select name="pProvince" class="pacom-select" aria-label="省级地区">${mo(Object.keys(cs),e.province,"省级地区")}</select>
          <select name="pCity" class="pacom-select" aria-label="城市" ${e.province?"":"disabled"}>${mo(cs[e.province]??[],e.city,"城市")}</select></div></div>
        <div><label for="reg-address">详细地址</label>${fc()}${a?Dc(e):""}</div>
        <div><label for="reg-tz">项目时区</label><select id="reg-tz" name="pTimezone" class="pacom-select">${mo(Ec,e.timezone,a&&!e.timezone?"尚未设置":void 0,Zl)}</select></div>
        ${a?.profileOnly?"</fieldset>":""}
        <div><label for="reg-description">项目说明</label><div class="ws-textarea-shell"><textarea id="reg-description" name="pDescription" rows="2">${n(e.description)}</textarea>
          <button type="button" class="ws-resize" data-space-resize="reg-description" aria-controls="reg-description" aria-label="调整项目说明高度，使用上下方向键"></button></div></div>
        ${a?.profileOnly?"<fieldset hidden disabled>":""}
        ${Ws("project",a?"projCoverUpload":"newProjCover",e.imageUrl,e.filename)}
        ${a?.profileOnly?"</fieldset>":""}
        ${a?.deleteSection??""}
      </div></div>
      <footer class="dep-modal-foot"><button type="button" class="pacom-btn dep-modal-cancel" data-close-modals>取消</button>
        <span class="reg-submit-wrap"><button type="submit" class="pacom-btn reg-primary" aria-disabled="true" ${a?"disabled":""} aria-describedby="reg-submit-reason">${s}</button><span role="tooltip" id="reg-submit-reason"></span></span></footer>
    </form></dialog>`}function Rc(e,t,a,o,s){const r=Y=>e.querySelector(Y),i=r("[name=pName]"),p=r("[name=pType]"),v=r("[name=pProvince]"),f=r("[name=pCity]"),c=r("[name=pAddr]"),u=r("[name=pTimezone]"),y=r("[name=pDescription]"),g=r("[type=submit]"),k=r("[data-object-error]"),x=r("[data-reg-drop]"),b=r("[data-object-image]"),m=r("[data-object-preview] img");let $=!1,q=!1;const te=o.kind==="edit"?o.project:void 0,de=te?zc(e,t,le):void 0,ne=r(".reg-position"),oe=r("[data-position-text]");c.value=t.address;function le(){Object.assign(t,{name:i.value,projectType:p.value,province:v.value,city:f.value,address:c.value,timezone:u.value,description:y.value}),de?.sync();const{status:Y,reason:re}=Ql(t,te);ne.hidden=!Y,oe.textContent=Y;const D=te&&Ui(t,te);let E="";$?E=te?"正在保存项目":"正在创建项目":t.imageRead?E="正在读取图片":t.name.trim()?re?E=re:D&&!Object.keys(D).length&&(E="尚无更改"):E="请先填写项目名称",g.setAttribute("aria-disabled",String(!!E)),g.disabled=te?!!E:$,r("#reg-submit-reason").textContent=E,g.textContent=te?$?"正在保存…":"保存更改":$?"正在创建…":"创建项目";const T=q&&!t.name.trim();r("#reg-name-error").hidden=!T,i.setAttribute("aria-invalid",String(T))}function G(Y,re,D=!1){D&&Y&&!Array.from(v.options).some(T=>T.value===Y)&&v.add(new Option(Y,Y)),v.value=Y;const E=cs[Y]??[];f.innerHTML=mo(E,D||E.includes(re)?re:E.length===1?E[0]:"","城市"),f.disabled=!Y,t.manualTimezone||(u.value=Lc(Y))}function ae(Y){Y.province&&Object.hasOwn(cs,Y.province)&&G(Y.province,Y.city??""),Y.point?c.value=Y.address??Y.label:c.value="",le()}const fe=bc(e,t.position,a,()=>({province:v.value,city:f.value}),{apply:ae,snapshot:()=>({province:v.value,city:f.value,address:c.value,timezone:u.value}),restore:Y=>{G(Y.province,Y.city,!0),c.value=Y.address,t.manualTimezone||(u.value=Y.timezone)}},le,s,de);v.onchange=()=>{G(v.value,""),fe.regionChanged(),le()},f.onchange=()=>{fe.regionChanged(),le()},u.onchange=()=>{t.manualTimezone=!0,le()},e.addEventListener("input",le),e.addEventListener("change",le),Nl(e),Ml(e,s);function qe(){t.imageUrl?m.src=t.imageUrl:m.removeAttribute("src"),m.hidden=!t.imageUrl,r("[data-remove-photo]").hidden=!t.imageUrl,x.classList.toggle("reg-has-image",!!t.imageUrl);const Y=t.imageUrl?"更换图片":"上传图片";r("[data-upload-caption]").textContent=Y,b.setAttribute("aria-label",Y),r("[data-image-caption]").textContent=t.filename||"支持 JPG、PNG、WebP"}const ve=r("[data-image-status]");function je(){const Y=t.imageRead;ve.textContent=Y?"正在读取图片…":t.imageError||"",Y&&Y.then(()=>{s.aborted||t.imageRead||(qe(),ve.textContent=t.imageError||"",le())})}function Oe(Y){if(!(!Y||$)){if(t.imageRead=void 0,t.imageError="",!["image/jpeg","image/png","image/webp"].includes(Y.type))t.imageError="请选择 JPG、PNG 或 WebP 图片。";else{const re=es(Y,1400,.82).then(D=>{t.imageRead===re&&(t.imageUrl=D,t.filename=Y.name)},D=>{t.imageRead===re&&(t.imageError=D instanceof Error?D.message:"无法读取图片，请重新选择。")}).finally(()=>{t.imageRead===re&&(t.imageRead=void 0)});t.imageRead=re}je(),le()}}Al(e,()=>$,Oe),r("[data-remove-photo]").onclick=()=>{t.imageRead=void 0,t.imageError="",t.imageUrl=t.filename=void 0,qe(),ve.textContent="",le(),b.focus({preventScroll:!0})},e.onsubmit=async Y=>{if(Y.preventDefault(),$||t.imageRead)return;if(q=!0,le(),g.getAttribute("aria-disabled")==="true"){t.name.trim()?t.position.open?r("[data-map-canvas]").focus():t.manual?r("[data-manual-position] > summary").focus():r("[data-map-toggle]").focus():i.focus();return}const re=e.ownerDocument.activeElement;$=!0,t.saveError=k.textContent="",le(),e.setAttribute("aria-busy","true"),e.inert=!0;try{if(o.kind==="edit"){const D=Ui(t,o.project,new Date().toISOString());D&&Object.keys(D).length&&await o.save(D)}else{const D=Tc(t);D&&await o.save(D)}}catch(D){s.aborted||(t.saveError=k.textContent=D instanceof Error?D.message:"提交失败，请重试。",k.scrollIntoView({block:"nearest"}))}finally{s.aborted||($=!1,e.removeAttribute("aria-busy"),e.inert=!1,le(),re instanceof HTMLElement&&e.contains(re)&&re.focus({preventScroll:!0}))}},qe(),je(),le()}function er(e,t){const a=e.viewScope.level==="all-projects"&&e.tree.projects.find(o=>o.id===t.projectId);return[a&&a.name,t.name].filter(Boolean).join(" / ")}function Bc(e,t){const a=t==="device"?"新增设备":"新建分组",o=us(e.tree,e.viewScope).map(s=>{const r=e.sortedBuildingFloors(s.id).reverse();return r.length?`<optgroup label="${n(er(e,s))}">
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
  </dialog>`}function Pc(e,t){const a=us(e.tree,e.viewScope),o=e.activeNav==="device_marking"?"选择楼层，在对应图纸上标记设备。":e.activeNav==="device_groups"?"选择楼层，查看设备分组。":"选择楼层，查看设备网络和同步状态。";function s(r){const i=e.buildingDevicesByFloor.get(r.id)??[];if(e.activeNav==="device_groups"){const p=t.get(r.id);return p===void 0?"分组信息未提供":`${p} 个分组`}if(e.activeNav==="device_network"){const p=i.filter(v=>v.category==="gateway").length;return i.length?`${p} 网关 · ${i.length-p} 末端`:"暂无设备"}return r.plan?i.length?`${i.filter(p=>p.planPoint).length} / ${i.length} 台已标记`:"已传图 · 暂无设备":"待上传楼层图"}return`<section class="dep-floor-directory" aria-label="按楼宇选择楼层"><h3>选择楼层</h3><p class="pacom-row-sub">${o}</p>
    ${a.map(r=>{const i=e.sortedBuildingFloors(r.id).reverse();return`<section class="dep-directory-building"><header><h4>${n(er(e,r))}</h4><span>${i.length} 个楼层</span></header>
        ${i.length?`<div class="dep-directory-floors">${i.map(p=>{const v=s(p);return`<button type="button" data-deploy-floor="${n(p.id)}" aria-label="${n(Oa(e.tree,p.id,!0))}，${n(v)}">
            <strong>${n(p.name)}</strong><small>${n(v)}</small></button>`}).join("")}</div>`:'<p class="pacom-row-sub">尚无可用楼层</p>'}</section>`}).join("")}
    ${a.length?"":'<p class="pacom-empty-state">当前范围尚无可用楼宇</p>'}</section>`}function tr(e,t,a){const o=(s,r)=>`<button type="button" data-rail-scroll="${s}" aria-label="${r}">${Ce("chevron-down",12)}</button>`;return`<nav class="dep-floor-rail" aria-label="楼层选择器">${o("up","向上滚动楼层")}<div class="dep-rail-scroll"><div class="dep-rail-list" role="group" aria-label="选择楼层">${e.map(s=>`<button type="button" data-${a}="${n(s.id)}" data-rail-pick aria-label="${n(s.name)}" aria-pressed="${s.id===t}" tabindex="${s.id===t?0:-1}">${n(s.name.replace(/^(\d+)F$/i,"$1"))}</button>`).join("")}</div></div>${o("down","向下滚动楼层")}</nav>`}function Oc(e,t){const a=e.location;if(!a?.confirmed||!Io(a)||!Xn(a.crs))return null;const o="".trim();if(!o)return null;const s=a.crs;if(o.includes("{lng}")||o.includes("{lat}"))return o.replaceAll("{lng}",encodeURIComponent(String(a.lng))).replaceAll("{lat}",encodeURIComponent(String(a.lat))).replaceAll("{name}",encodeURIComponent(e.name)).replaceAll("{crs}",encodeURIComponent(s));const r=o.includes("?")?"&":"?",i=new URLSearchParams({lng:String(a.lng),lat:String(a.lat),name:e.name,crs:s});return`${o}${r}${i}`}function Hi(e,t,a=1){if(!e.naturalWidth||!e.naturalHeight||!t.clientHeight||!t.clientWidth)return;const o=.85*a*Math.min(t.clientWidth/e.naturalWidth,t.clientHeight/e.naturalHeight);e.style.width=`${e.naturalWidth*o}px`,e.style.height="auto",e.dataset.fitReady="true"}function Nc(e,t){const a=e.querySelector(".dep-floor-workbench"),o=e.querySelector('[data-role="dep-stage"]'),s=e.querySelector(".dep-floor-rail"),r=s?.querySelector(".dep-rail-scroll"),i=Array.from(s?.querySelectorAll("[data-rail-pick]")??[]),p=i.find(k=>k.getAttribute("aria-pressed")==="true");if(!a&&!o&&!s)return()=>{};function v(){if(a){a.classList.toggle("is-detail-closed",!t.detail);const x=a.querySelector(".dep-fit-area");x&&a.querySelectorAll(".dep-zone-image img,.dep-boundary-map img").forEach(b=>Hi(b,x,t.floorZoom))}const k=o?.querySelector(".pacom-plan-img");k&&o&&Hi(k,o)}function f(k){if(!r)return;const x=r.getBoundingClientRect(),b=k.getBoundingClientRect();b.top<x.top?r.scrollTop+=b.top-x.top:b.bottom>x.bottom&&(r.scrollTop+=b.bottom-x.bottom)}s?.addEventListener("keydown",k=>{if(!(k.target instanceof HTMLButtonElement))return;const x=i.indexOf(k.target);if(x<0)return;const b={ArrowUp:x-1,ArrowDown:x+1,Home:0,End:i.length-1}[k.key];if(b===void 0)return;k.preventDefault();const m=i[Math.max(0,Math.min(b,i.length-1))];i.forEach($=>{$.tabIndex=$===m?0:-1}),m.focus({preventScroll:!0}),f(m)}),s?.querySelectorAll("[data-rail-scroll]").forEach(k=>k.onclick=()=>r?.scrollBy({top:(k.dataset.railScroll==="up"?-1:1)*Math.max(44,(r?.clientHeight??88)-44),behavior:"smooth"})),e.querySelectorAll("[data-spatial-zoom]").forEach(k=>k.onclick=()=>{t.floorZoom=k.dataset.spatialZoom==="reset"?1:Math.min(3,Math.max(.4,Math.round((t.floorZoom+Number(k.dataset.spatialZoom))*10)/10)),v()});const c=a?.querySelector("[data-floor-inspector]"),u=()=>{c&&(c.textContent=t.detail?"收起详情":"展开详情",c.setAttribute("aria-expanded",String(t.detail)))};c&&(c.onclick=()=>{t.detail=!t.detail,u(),v()},u());const y=new ResizeObserver(v);[a,a?.querySelector(".dep-fit-area"),o,r].forEach(k=>{k&&y.observe(k)});const g=new MutationObserver(()=>v());return a&&g.observe(a,{childList:!0,subtree:!0}),e.addEventListener("load",v,!0),v(),p&&f(p),()=>{y.disconnect(),g.disconnect(),e.removeEventListener("load",v,!0)}}function Uc(){return`<div class="dep-spatial-tools" aria-label="画布工具"><button type="button" data-spatial-zoom="reset" aria-label="复位视角">${Ce("rotate-ccw",16)}</button><i aria-hidden="true"></i><button type="button" data-spatial-zoom="0.2" aria-label="放大">${Ce("plus",16)}</button><button type="button" data-spatial-zoom="-0.2" aria-label="缩小">${Ce("minus",16)}</button></div>`}function sn(e,t,a="layers",o="deployment",s=e){const r=o==="home"?"data-go-create-first-project":"data-open-new-proj";return`<section class="dep-first-project" aria-label="项目空状态">
    <span class="dep-first-icon" aria-hidden="true">${Ce(a,20)}</span>
    <h3>${s?"尚无项目":"暂无可访问的项目"}</h3>
    <p>${e?"创建项目后，即可创建楼宇并配置楼层。":"请联系机构管理员开通项目访问权限。"}</p>
    ${e&&t?`<button type="button" class="pacom-btn" ${r}="1">${Ce("plus",16)} 创建项目</button>`:o==="home"&&!e?'<button type="button" class="pacom-btn" data-go-account>查看账号与权限</button>':""}
  </section>`}function ar(e,t=e.floorDevices){if(!t.length)return'<p class="pacom-empty-state">当前范围没有匹配设备</p>';const a=new Map(e.floorDevices.map(r=>[r.id,r])),o=new Set(t.map(r=>r.category==="gateway"?r.id:r.hardwareBinding?.gatewayId??"")),s=r=>{const i=ba(r.connectivity,!!r.hardwareBinding),p=r.hardwareBinding,v=[e.tree.projects.find(f=>f.id===r.projectId)?.name,e.tree.buildings.find(f=>f.id===r.buildingId)?.name,e.tree.floors.find(f=>f.id===r.floorId)?.name].filter(Boolean).join(" / ");return`<button type="button" class="dep-graph-node" data-topo-jump="${n(r.id)}"><strong>${n(r.name)}</strong>${r.category==="gateway"?`<small>${n(v)}</small>`:""}<span>${n(e.getZoneLabel(r.logicalZoneId))} · ${n(i.label)}</span><small>${n(p?[p.protocol.toUpperCase(),p.networkAddress,p.portOrChannel].filter(Boolean).join(" / "):"待绑定")}</small></button>`};return`<div class="dep-binding-graph" aria-label="当前设备硬件绑定">${[...o].map(r=>{const i=a.get(r),p=t.filter(v=>v.category!=="gateway"&&(v.hardwareBinding?.gatewayId??"")===r);return`<div class="dep-graph-branch"><div class="dep-graph-root">${i?s(i):'<span class="dep-unknown-node">上游网关待登记</span>'}</div><ul class="dep-graph-targets">${p.map(v=>`<li data-binding-to="${n(v.id)}" class="${v.connectivity==="offline"?"is-offline":""}">${s(v)}</li>`).join("")}</ul></div>`}).join("")}</div>`}function gs(e,t,a,o){return`<div class="dep-review-switch pacom-tabs" role="group" aria-label="${n(e)}">${a.map(([s,r])=>`<button type="button" class="pacom-tab" data-${t}="${n(s)}" aria-pressed="${s===o}">${n(r)}</button>`).join("")}</div>`}function Wi(e,t,a){return e?t?"":`disabled title="${n(a)}"`:'disabled title="当前角色为只读权限"'}function Vc(e){const{tree:t,canEdit:a,caps:o,viewScope:s}=e;if(!t.projects.length)return sn(a,o.spatial,"plug");const r=On(e.connections,s,e.session.scope),i=s.level==="all-projects"?t.projects.length:1,p=i-e.unreadConnectionProjects,v=e.unreadConnectionProjects>0,f=v?`<div class="pacom-alert-banner" role="status">已读取 ${p} / ${i} 个项目的通道。${p?"下方为已读取项目的小计。":"当前无法确定通道和点位数量。"} <button type="button" class="pacom-btn" data-retry-connections>重新读取</button></div>`:"",c=G=>[t.projects.find(ae=>ae.id===G.projectId)?.name,t.buildings.find(ae=>ae.id===G.buildingId)?.name,t.floors.find(ae=>ae.id===G.floorId)?.name].filter(Boolean).join(" / "),u=G=>n(Yr(G,s.level==="floor"?t.floors.find(ae=>ae.id===G.floorId)?.name:void 0)),y=e.connSearch.trim().toLowerCase(),g=r.filter(G=>(e.connStatusFilter==="all"||(e.connStatusFilter==="attention"?rs(G):e.connStatusFilter===G.status))&&[G.name,G.protocol,G.endpoint,c(G)].some(ae=>ae.toLowerCase().includes(y))),k=r.filter(rs),x=g.find(G=>G.id===e.expandedConnId),b=[...e.buildingDevicesByFloor.values()].flat(),m=Wi(a,o.manageConnections,"接入服务尚未提供编辑能力"),$=Wi(a,e.canDiagnose,"诊断服务尚未接通"),q=G=>{const ae=_c(G,b);return ae.length?ae.map(fe=>`<div class="pacom-setting-row"><div><strong>${n(fe.pointName)}</strong><div>${n(fe.deviceName)} · ${n(fe.value)} · ${n(fe.lastSeen||"暂无采样时间")}${fe.quality==="delayed"?" · 过期":""}</div></div>${fe.deviceId?`<button class="pacom-btn" data-conn-jump-dev="${n(fe.deviceId)}" data-conn-jump-floor="${n(b.find(qe=>qe.id===fe.deviceId)?.floorId??"")}">定位设备</button>`:""}</div>`).join(""):'<p class="pacom-row-sub">尚无点位映射</p>'},te=G=>`<div class="dep-conn-ops"><button type="button" class="pacom-btn" data-ping-conn="${n(G.id)}" ${$}>测通</button><button class="pacom-btn" data-toggle-conn-row-menu="${n(G.id)}" aria-label="更多通道操作" aria-expanded="${e.connMenuOpenId===G.id}">更多</button>${e.connMenuOpenId===G.id?`<div class="dep-conn-actions"><button class="pacom-btn" data-copy-endpoint="${n(G.id)}" data-endpoint-val="${n(G.endpoint)}">复制端点</button><button class="pacom-btn" data-edit-conn="${n(G.id)}" ${m}>编辑</button><button class="pacom-btn" data-del-conn="${n(G.id)}" ${m}>删除</button></div>`:""}</div>`,de=G=>`<span class="pacom-badge ${Qo[G.status]?.cls}">${Qo[G.status]?.label??"未知"}</span>`,ne=G=>r.reduce((ae,fe)=>ae+fe[G],0),oe=`<div class="pacom-table-wrap dep-conn-table-wrap"><table class="pacom-table"><thead><tr><th>通道</th><th>协议</th><th>端点</th><th>登记点数</th><th>状态</th><th>操作</th></tr></thead><tbody>${g.map(G=>`<tr><td><strong>${u(G)}</strong>${s.level!=="floor"?`<small>${n(c(G))}</small>`:""}</td><td>${n(G.protocol.toUpperCase())}</td><td>${n(G.endpoint)}</td><td>${G.collectedPoints} 采集 / ${G.calculatedPoints} 计算</td><td>${de(G)}</td><td><button class="pacom-btn" data-expand-conn="${n(G.id)}" aria-expanded="${x?.id===G.id}">点位</button>${te(G)}</td></tr>${x?.id===G.id?`<tr class="pacom-table-detail-row"><td colspan="6">${q(G)}</td></tr>`:""}`).join("")}</tbody></table></div>`,le=`<div class="dep-review-split"><div class="dep-connection-graph">${g.map(G=>{const ae=b.find(fe=>fe.id===G.gatewayId);return`<div class="dep-channel-path" data-channel="${n(G.id)}" data-state="${n(G.status)}"><span class="dep-graph-node ${ae?"":"is-unknown"}">${n(ae?.name??"网关映射待建立")}</span><i></i><button class="dep-graph-node" data-select-topo-conn="${n(G.id)}" aria-pressed="${x?.id===G.id}"><strong>${u(G)}</strong><small>${n(G.protocol.toUpperCase())} · ${n(G.endpoint)}</small>${de(G)}</button><i></i><span class="dep-graph-node ${G.pointMappings?.length?"":"is-unknown"}">${G.pointMappings?.length?`已映射 ${G.pointMappings.length} 个点位`:"点位映射待建立"}</span></div>`}).join("")}</div>${x?`<aside class="dep-review-detail"><button class="pacom-btn dep-close-detail" data-expand-conn="${n(x.id)}" aria-label="关闭通道详情">×</button><h3>${u(x)}</h3><p>${n(c(x))}</p><p>端点　${n(x.endpoint)}</p><p>最近心跳　${n(x.lastHeartbeatAt||"暂无记录")}</p>${q(x)}${te(x)}${a?"":"<p>只读权限，可查看通道和点位。</p>"}</aside>`:""}</div>`;return`${f}<div class="dep-summary-strip"><span>通道连通 <b>${p?`${r.filter(G=>G.status==="connected").length} / ${r.length}`:"未知"}</b></span><span>登记采集点 <b>${p?ne("collectedPoints"):"未知"}</b></span><span>登记计算点 <b>${p?ne("calculatedPoints"):"未知"}</b></span></div>
    ${k.length?`<div class="dep-issue-line">${k.length} 条连接需检查 <button class="pacom-btn" data-inspect-connection="${n(k[0].id)}">查看异常连接</button></div>`:""}
    <div class="dep-review-toolbar">${gs("接入视图","conn-view",[["list","清单"],["topology","拓扑"]],e.connViewMode)}<input class="pacom-input" type="search" data-conn-search placeholder="搜索通道或端点" aria-label="搜索通道或端点" value="${n(e.connSearch)}"><select class="pacom-select" data-conn-status-filter aria-label="通道状态">${["all","attention","connected","degraded","disconnected","pending"].map(G=>`<option value="${G}" ${e.connStatusFilter===G?"selected":""}>${G==="attention"?"异常（降级或断开）":Qo[G]?.label??"全部状态"}</option>`).join("")}</select></div>
    ${g.length?e.connViewMode==="list"?oe:le:`<div class="pacom-empty-state">${p?v?"已读取的结果中没有匹配通道":"当前范围没有匹配通道":"通道列表暂时不可用"}</div>`}`}function $n(e){const t=e.viewScope;return us(e.tree,t).flatMap(o=>e.sortedBuildingFloors(o.id).slice().reverse()).filter(o=>e.session.scope.allowedFloorIds.includes(o.id)&&(t.level!=="floor"||o.id===t.floorId))}function Zi(e){const t=e.viewScope;return t.level==="all-projects"?"全部授权项目":[e.tree.projects.find(a=>a.id===t.projectId)?.name,t.level!=="project"&&e.tree.buildings.find(a=>a.id===t.buildingId)?.name,t.level==="floor"&&e.tree.floors.find(a=>a.id===t.floorId)?.name].filter(Boolean).join(" / ")}function Hc(e){const{tree:t,caps:a}=e,o=e.canEdit&&!e.session.scope.allowedZoneIds?.length;if(t.projects.length===0)return sn(o,a.spatial,"clipboard-check");const s=$n(e),r=E=>Oa(t,E,e.viewScope.level==="all-projects"),i=e.buildingDeliveries.filter(E=>s.some(T=>T.id===E.floorId)),p=new Map(s.map(E=>[E.id,Zn(e,E.id)])),v=s.filter(E=>!p.get(E.id)?.deferred),f=s.length-v.length,c=v.filter(E=>!!E.plan).length,u=v.filter(E=>p.get(E.id)?.deviceLoadState==="loaded"),y=v.length-u.length,g=u.flatMap(E=>e.buildingDevicesByFloor.get(E.id)??[]),k=g.filter(E=>!!E.planPoint).length,x=g.filter(E=>E.connectivity==="online").length,b=g.filter(E=>E.physicalInstalled&&!!E.hardwareBinding).length,m=u.filter(E=>p.get(E.id)?.deviceCount),$=m.filter(E=>e.edgeSyncByFloor[E.id]?.lastSyncedAt&&!e.edgeSyncByFloor[E.id]?.dirty).length,q=m.filter(E=>!!p.get(E.id)?.fttRecord).length,te=u.filter(E=>!p.get(E.id)?.deviceCount),de=`${m.length} 层已有登记设备 · ${te.length} 层待登记`,ne=y?[u.length?`已读 ${u.length} 层中，${de}`:"设备登记状态待核实",`${y} 层读取失败/无权`].join(" · "):de,oe=new Map(s.map(E=>[E.id,Jl(e,E.id,p.get(E.id))])),le=v.filter(E=>oe.get(E.id)?.curDelivery?.status==="delivered").length,G=v.filter(E=>oe.get(E.id)?.curDelivery?.status==="frozen").length,ae=v.filter(E=>p.get(E.id)?.readyForFormalFreeze&&!oe.get(E.id)?.curDelivery).length,fe=[];ae>0&&fe.push(`待冻结 ${ae} 层`),G>0&&fe.push(`待签收 ${G} 层`),le>0&&fe.push(`已交付 ${le} 层`);const qe=e.acceptanceFilter,ve=qe==="active"?m:qe==="pending"?te:s,je=[["底图",c,v.length,"层"],["设备标记",k,g.length,"台"],["现场核验",b,g.length,"台"],["设备在线",x,g.length,"台"],["边缘同步",$,m.length,"层"],["全层自检",q,m.length,"层"],["签收交付",le,v.length,"层"]],Oe=m.flatMap(E=>(e.buildingDevicesByFloor.get(E.id)??[]).flatMap(T=>{const B=T.planPoint?!T.hardwareBinding||!T.physicalInstalled?"待绑定或复核":T.connectivity!=="online"?"待恢复连接":"":"待标记";return B?[{floor:E,device:T,problem:B}]:[]})),Y=m.find(E=>!oe.get(E.id)?.curDelivery)??m.find(E=>oe.get(E.id)?.curDelivery?.status==="frozen")??v[0],re=()=>{if(!Y)return"";const E=n(Y.id),T=(Le,tt)=>`<div class="dep-issue-line"><span>下一步 · ${n(r(Y.id))}</span><button class="pacom-btn pacom-btn--primary" ${tt}>${n(Le)}</button></div>`,B=p.get(Y.id),K=oe.get(Y.id)?.curDelivery;if(B.deviceLoadState!=="loaded")return B.deviceLoadState==="forbidden"?'<p class="pacom-row-sub">当前账号无权读取设备，请联系项目管理员。</p>':T("重新读取设备",'data-refresh-dep="1"');if(K?.status==="delivered")return"";if(K)return T("查看交付快照",`data-open-snapshot="${n(K.batch.id)}"`);if(!o)return"";if(!B.hasPlan||B.blockers.some(Le=>Le.includes("边界")||Le.includes("轮廓")))return T("查看楼层配置",`data-matrix-nav="project_config" data-matrix-floor="${E}"`);if(B.planAlert)return T("核对换图点位",`data-matrix-nav="device_marking" data-matrix-floor="${E}"`);const ue=Oe.find(Le=>Le.floor.id===Y.id);return ue?T(`处理 ${ue.device.name}`,`data-matrix-nav="device_marking" data-matrix-floor="${E}" data-matrix-device="${n(ue.device.id)}"`):B.deviceCount?B.syncDirty?T("检查边缘同步",`data-matrix-nav="device_network" data-matrix-floor="${E}"`):!B.fttRecord&&e.canDiagnose?T("执行全层自检",`data-floor-ftt="${E}"`):B.readyForFormalFreeze?T("冻结本层基线",`data-open-freeze-floor="${E}"`):"":T("登记设备",`data-matrix-nav="device_marking" data-matrix-floor="${E}"`)},D=e.batchFttResult&&s.some(E=>E.id===e.batchFttResult?.floorId)&&!e.planChangeAlerts[e.batchFttResult.floorId]&&!e.edgeSyncByFloor[e.batchFttResult.floorId]?.dirty&&(e.batchFttResult.failed>0||e.floorFttRecords[e.batchFttResult.floorId])?e.batchFttResult:null;return`
    <div class="dep-review-toolbar"><span class="dep-range-summary">${new Set(s.map(E=>E.buildingId)).size} 栋楼宇 · ${s.length} 个楼层</span>${gs("配置进度视图","progress-view",[["checks","配置进度"],["history","交付与签收"]],e.progressView)}</div>
    ${e.progressView==="checks"?`
    <div class="dep-progress-card"><h3>本期部署进度</h3><p class="pacom-row-sub">本期纳入 ${v.length} 层 · 暂缓 ${f} 层 · ${ne}</p>
    <div class="dep-progress-steps">${je.map(([E,T,B,K])=>{const ue=y>0&&E!=="底图",Le=ue?u.length&&B&&E!=="签收交付"?`已读 ${T} / ${B} ${K} · 部分楼层未读取`:"数据未读全":B?`${T} / ${B} ${K}`:"不适用";return`<div><span>${E}</span><strong>${Le}</strong>${B&&!ue?`<progress aria-label="${E}" value="${T}" max="${B}"></progress>`:""}</div>`}).join("")}</div>
    </div>
    ${e.viewScope.level==="floor"?re():""}
    ${Oe.length?`<section class="dep-section-card"><h3>待处理设备 <span class="pacom-row-sub">${Oe.length} 台</span></h3>${Oe.map(({floor:E,device:T,problem:B})=>`<button class="dep-blocker-row" data-matrix-nav="device_marking" data-matrix-floor="${n(E.id)}" data-matrix-device="${n(T.id)}"><strong>${n(T.name)}</strong><span>${n(r(E.id))} · ${B}</span>${Ce("chevron-right",14)}</button>`).join("")}</section>`:""}
    ${D?`<div class="pacom-banner ${D.failed===0?"pacom-banner--ok":"pacom-banner--critical"}">
            <div class="pacom-banner-text">
              <span class="pacom-banner-title">最近全层自检（${e.isDemoMode?"演示模拟回读":"FTT"} ｜ ${n(D.floorName)} ｜ ${D.ranAt}）</span>
              <span class="pacom-banner-sub">通过 ${D.passed}/${D.total} 台${D.failedNames.length?` ｜ 异常：${n(D.failedNames.join("、"))}`:e.isDemoMode?" ｜ 演示环境验证通过，允许正式冻结":" ｜ 已完成状态回读与安全复位"}</span>
            </div>
            <button type="button" class="pacom-drawer-close" data-dismiss-ftt="1" aria-label="关闭自检提示">${Ce("x",14)}</button>
          </div>`:""}

    <section class="pacom-section">
      <div class="pacom-section-head">
        <div>
          <h2 class="pacom-section-title">楼层部署明细</h2>
          <span class="pacom-row-sub">${fe.length>0?`当前验收进展：${fe.join(" ｜ ")} ｜ `:""}选择楼层对应工序可继续配置。</span>
        </div>
        <div class="pacom-tabs" role="tablist" aria-label="验收楼层筛选">
          ${[["all","全部楼层",s.length],["active","已登记设备",m.length],["pending","待登记设备",te.length]].map(([E,T,B])=>{const K=E==="all"||!y?B:u.length?`已读 ${B}`:"待核实";return`<button type="button" class="pacom-tab" role="tab" aria-selected="${qe===E}" id="dep-accept-tab-${E}" aria-controls="dep-accept-floor-panel" data-acc-filter="${E}">${T} ${K}</button>`}).join("")}
        </div>
      </div>

          <div class="pacom-table-card" role="tabpanel" id="dep-accept-floor-panel" aria-labelledby="dep-accept-tab-${qe}">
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
                  ${ve.length===0?`<tr><td colspan="7"><div class="pacom-empty-state" style="padding:32px 16px;">${y&&qe!=="all"?"<strong>已读范围内暂无匹配楼层</strong><span>切换至全部楼层可查看尚未核实的记录。</span>":"<strong>当前筛选无楼层</strong><span>可切换至全部楼层，或在项目配置中创建楼宇和楼层。</span>"}</div></td></tr>`:ve.map(E=>{const T=e.buildingDevicesByFloor.get(E.id)??[],B=t.zones.filter(F=>F.floorId===E.id),K=p.get(E.id),ue=T.some(F=>F.connectivity!=="online"&&!nn(F)),Le=ue?"device_list":"device_network",tt=oe.get(E.id),Q=tt.curDelivery,ie=e.buildingDeliveries.find(F=>F.floorId===E.id&&F.status!=="draft"),Je=tt.label,Fe=tt.cls,X=a.deferredFloors&&!Q;return`
                              <tr style="${K.deferred?"opacity:0.65;":""}">
                                <td>
                                  <div class="dep-matrix-floor-head">
                                    <strong>${n(r(E.id))}</strong>
                                    <span class="pacom-row-sub">${E.areaSqm?`${E.areaSqm} m²`:"待补面积"}</span>
                                  </div>
                                  ${tt.currentVersionTag?`<div class="pacom-row-sub dep-nowrap">${n(tt.currentVersionTag)}</div>`:ie?`<div class="pacom-row-sub dep-nowrap">历史 ${n(ie.versionTag)}</div>`:""}
                                </td>
                                <td>
                                  <button type="button" class="dep-matrix-btn" data-matrix-nav="project_config" data-matrix-floor="${n(E.id)}">
                                    <span class="pacom-dot ${K.planAlert?"pacom-dot--warning":K.hasPlan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                    <span>${K.planAlert?"换图待核对":K.hasPlan?`已传图 ｜ ${B.length} 区`:"待传底图"}</span>
                                  </button>
                                </td>
                                <td>
                                  ${K.deviceLoadState!=="loaded"?`<span class="pacom-row-sub" style="color:var(--pacom-status-critical);">${K.deviceLoadState==="forbidden"?"无权查看":"读取失败"}</span>`:`<button type="button" class="dep-matrix-btn" data-matrix-nav="device_marking" data-matrix-floor="${n(E.id)}">
                                        <span class="pacom-dot ${T.length>0&&K.placedCount===T.length&&!K.planAlert?"pacom-dot--online":T.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${T.length>0?`${K.placedCount}/${T.length}`:o?"登记设备":"暂无设备"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  ${K.deviceLoadState!=="loaded"?'<span class="pacom-row-sub">—</span>':`<button type="button" class="dep-matrix-btn" ${T.length?"":"disabled"} data-matrix-nav="${Le}" data-matrix-floor="${n(E.id)}" ${ue?'data-matrix-offline="1"':""}>
                                        <span class="pacom-dot ${T.length>0&&K.onlineCount===T.length?"pacom-dot--online":T.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${T.length>0?`${K.onlineCount}/${T.length}`:"—"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  ${K.deviceLoadState!=="loaded"?'<span class="pacom-row-sub">—</span>':`<button type="button" class="dep-matrix-btn" ${T.length?"":"disabled"} data-matrix-nav="device_list" data-matrix-floor="${n(E.id)}">
                                        <span class="pacom-dot ${T.length>0&&K.boundVerifiedCount===T.length?"pacom-dot--online":T.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${T.length>0?`${K.boundVerifiedCount}/${T.length}`:"—"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  <span class="pacom-badge ${Fe}" title="${n(K.blockers.join("；"))}">${Je}</span>
                                </td>
                                <td>
                                  <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                    ${X?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-toggle-defer-floor="${n(E.id)}" data-defer-next="${K.deferred?"0":"1"}" ${o?"":'disabled title="当前角色为只读权限"'}>${K.deferred?"恢复纳入":"暂缓本期"}</button>`:""}
                                    ${!K.deferred&&T.length>0?`
                                        <button type="button" class="pacom-btn pacom-btn--sm" data-floor-ftt="${n(E.id)}" ${!o||!e.canDiagnose||K.blockers.some(F=>!F.includes("FTT"))?`disabled title="${n(K.blockers.filter(F=>!F.includes("FTT")).join("、")||"当前无法执行自检")}"`:""}>自检</button>
                                        ${Q?.status==="delivered"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${n(Q.batch.id)}">查看交付</button>`:Q?.status==="frozen"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${n(Q.batch.id)}">${en(e,Q.batch).canSignOff&&a.signOffDelivery?"去签收":"查看快照"}</button>`:`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-freeze-floor="${n(E.id)}" ${o?"":'disabled title="当前角色为只读权限"'}>${K.readyForFormalFreeze?"冻结":"留档"}</button>`}`:""}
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
              ${i.length===0?'<tr><td colspan="6"><div class="pacom-empty-state" style="padding:28px 16px;"><strong>当前范围暂无交付冻结或阶段留档记录</strong><span>完成设备核验与全层自检后，可从配置进度冻结当前楼层。</span></div></td></tr>':i.map(E=>{const T=r(E.floorId),B=en(e,E),K=e.deliverySnapshotMetaMap[E.id];return`
                          <tr style="${B.superseded?"opacity:0.72;":""}">
                            <td>
                              <div style="font-weight:450;">${n(E.versionTag)}</div>

                            </td>
                            <td>${n(T)}</td>
                            <td><strong>${E.verifiedCount}</strong> / ${E.deviceCount} 台</td>
                            <td>
                              <div>${n(E.frozenBy)}${B.isRejected&&K?.rejectedBy?` → ${n(K.rejectedBy)}退回`:""}</div>
                              <div class="pacom-row-sub">${n(E.note??"—")}</div>
                            </td>
                            <td><span class="pacom-badge ${B.badgeCls}">${B.badgeLabel}</span><div class="pacom-row-sub">${B.actionLabel} · ${n(B.validityLabel)}</div>${E.status==="frozen"&&(B.missingEvidence||B.superseded)?"<strong>历史冻结 · 当前不可签收</strong>":""}</td>
                            <td>
                              <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                ${B.canSignOff&&a.signOffDelivery?`<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" data-open-snapshot="${n(E.id)}">去签收</button>`:`<button type="button" class="pacom-btn pacom-btn--sm" data-open-snapshot="${n(E.id)}">${E.status==="delivered"?"查看交付":"查看快照"}</button>`}
                              </div>
                            </td>
                          </tr>`}).join("")}
            </tbody>
          </table>
        </div>
      </div>
    </section>`}
  `}function Gi(e,t){if(!(t instanceof HTMLElement)||!e.contains(t))return;const a=[...t.attributes].find(s=>s.name==="name"||s.name.startsWith("data-"))??[...t.attributes].find(s=>["id","aria-label","type"].includes(s.name));if(!a)return;const o=`${t.localName}[${CSS.escape(a.name)}="${CSS.escape(a.value)}"]`;return{selector:o,index:[...e.querySelectorAll(o)].indexOf(t)}}function Ds(e,t){const a=t&&e.querySelectorAll(t.selector)[t.index];return!a||a.matches(":disabled")||!a.getClientRects().length?!1:(a.focus({preventScroll:!0}),a===document.activeElement)}function Wc(e){const t=new Map,a=()=>[...e.querySelectorAll("dialog[data-modal-scrim], dialog[data-lightbox-scrim]")],o=s=>s?.getAttribute("aria-label")??"";return function(){const r=a().filter(g=>g.open),i=r.at(-1),p=document.activeElement,v=Gi(i??e,p),f=p?.closest('[role="tab"]')?.closest('[role="tablist"]')?.getAttribute("aria-label"),c=p?.closest("[popover]")?.id,u=c?e.querySelector(`[popovertarget="${CSS.escape(c)}"]`):p?.closest('[role="menu"]')?.closest(".dep-l2-more-wrap")?.querySelector("[data-toggle-l2-more]"),y=Gi(e,u??null);return function(){if(!e.isConnected)return;const k=a(),x=k.at(-1),b=i&&!k.some($=>o($)===o(i)),m=b?t.get(o(i)):void 0;for(const $ of r)k.some(q=>o(q)===o($))||t.delete(o($));x&&!r.some($=>o($)===o(x))&&t.set(o(x),y??v);for(const $ of k)r.some(q=>o(q)===o($))&&$.setAttribute("data-redrawn",""),$.showModal();if(x){if(b&&Ds(x,m)||o(x)===o(i)&&Ds(x,v))return;(x.querySelector('[autofocus], input:not(:disabled):not([type="hidden"]):not([type="file"]):not([type="checkbox"]):not([type="radio"]), select:not(:disabled), textarea:not(:disabled)')??x.querySelector("button:not(:disabled)"))?.focus({preventScroll:!0})}else b?Ds(e,m)||(e.querySelector("[data-open-new-proj]:not(:disabled)")??e.querySelector("[data-project-config-heading]")??e.querySelector('.pacom-unified-item[aria-current="true"]'))?.focus({preventScroll:!0}):f&&e.querySelector(`[role="tablist"][aria-label="${CSS.escape(f)}"]`)?.querySelector('[role="tab"][aria-selected="true"]')?.focus({preventScroll:!0})}}}function Zc(e,t){const a=[...t.querySelectorAll("dialog:modal")].at(-1);if(!a||e.key!=="Tab")return;const o=[...a.querySelectorAll("button, input, select, textarea, a[href], summary, [tabindex]")].filter(i=>i.tabIndex>=0&&!i.matches(":disabled")&&i.getClientRects().length&&getComputedStyle(i).visibility==="visible"),s=o[0],r=o.at(-1);(!a.contains(document.activeElement)||document.activeElement===(e.shiftKey?s:r))&&(e.preventDefault(),(e.shiftKey?r:s)?.focus())}function Wn(e,t){return e==="roof"?{kind:e,level:Xt.roofLevel,name:"RF"}:e==="below"?{kind:e,level:-t,name:`B${t}`}:{kind:e,level:t,name:`${t}F`}}function Ki(e){if(e==="RF")return Wn("roof",Xt.roofLevel);const t=/^(\d+)F$/.exec(e),a=/^B(\d+)$/.exec(e),o=t??a;if(!o)return null;const s=Number(o[1]),r=t?"above":"below";return!Number.isSafeInteger(s)||s<1||s>Xt[r]?null:Wn(r,s)}function ds(e){if(e.floorMode!=="whole"&&e.floorMode!=="selected")return{ok:!1,field:"floorMode",error:"请选择整栋或指定楼层。"};const t=[];if(e.floorMode==="whole"){const a=e.above.trim(),o=e.below.trim();if(!/^\d+$/.test(a)||Number(a)>Xt.above)return{ok:!1,field:"above",error:`地上层数请填写 0–${Xt.above} 的整数；仅管理地下楼层时填 0。`};if(o&&(!/^\d+$/.test(o)||Number(o)>Xt.below))return{ok:!1,field:"below",error:`地下层数请填写 0–${Xt.below} 的整数，未填写表示无地下楼层。`};for(let s=1;s<=Number(a);s+=1)t.push(Wn("above",s));for(let s=1;s<=Number(o);s+=1)t.push(Wn("below",s));if(e.hasRoof&&t.push(Wn("roof",Xt.roofLevel)),!t.length)return{ok:!1,field:"above",error:"请至少设置一个地上、地下或屋顶楼层。"}}else{const a=e.selectedFloors.normalize("NFKC").trim().toUpperCase();if(!a)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"};if(a.length>4096)return{ok:!1,field:"selectedFloors",error:"楼层输入过长，请缩短后重试。"};const s=a.replace(/\s*[-~～—–至]\s*/g,"-").split(/[\s,，、;；]+/).filter(Boolean);if(s.length>Xt.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${Xt.total} 个楼层。`};const r=new Set;for(const i of s){const p=i.split("-"),v=Ki(p[0]??""),f=p.length===2?Ki(p[1]??""):null;if(!v||p.length>2||p.length===2&&(!f||v.kind!==f.kind||v.kind==="roof"))return{ok:!1,field:"selectedFloors",error:`“${i}”不是有效楼层。支持 1F–${Xt.above}F、B1–B${Xt.below}、RF；范围请使用同类楼层，如 7F-9F。`};const c=[];if(f){const u=Math.min(Math.abs(v.level),Math.abs(f.level)),y=Math.max(Math.abs(v.level),Math.abs(f.level));for(let g=u;g<=y;g+=1)c.push(Wn(v.kind,g))}else c.push(v);for(const u of c){if(r.has(u.name))return{ok:!1,field:"selectedFloors",error:`楼层 ${u.name} 重复，请删除重复项或重叠范围。`};r.add(u.name),t.push(u)}if(t.length>Xt.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${Xt.total} 个楼层。`}}if(!t.length)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"}}return t.sort((a,o)=>a.level-o.level),{ok:!0,floors:t,aboveFloors:Math.max(0,...t.filter(a=>a.kind==="above").map(a=>a.level)),belowFloors:Math.max(0,...t.filter(a=>a.kind==="below").map(a=>-a.level)),hasRoof:t.some(a=>a.kind==="roof")}}function Za(e){return e?`<div class="dep-modal-error" role="alert">${n(e)}</div>`:""}function Yi(e,t){const a=e==="proj"?"项目":"楼宇";return`<section class="dep-object-danger" aria-label="危险操作">
    <div><strong class="dep-field-label">危险操作</strong><p id="dep-delete-reason-${e}" class="pacom-row-sub" data-delete-reason role="status" tabindex="-1"></p></div>
    <div><button type="button" class="pacom-btn" data-retry-object-inventory hidden>重新核查</button>
    <button type="button" class="pacom-btn pacom-btn--danger" data-delete-${e}="${n(t)}" aria-describedby="dep-delete-reason-${e}" disabled>删除${a}</button></div>
  </section>`}function nr(e){if(!e.floorMode)return'<span class="pacom-row-sub">选择管理范围后，预览将创建的楼层。</span>';const t=ds(e);return t.ok?`<span class="dep-field-label">将创建 ${t.floors.length} 个楼层</span>
    <div class="pacom-row-sub" style="overflow-wrap:anywhere; max-height:112px; overflow-y:auto;">${n(t.floors.map(a=>a.name).join("、"))}</div>`:`<span class="pacom-row-sub">${n(t.error)}</span>`}const Xi=new WeakSet;function Gc(e){if(!e.matches("[data-create-bld]")||Xi.has(e))return;Xi.add(e);const t=s=>e.querySelector(`[name="${s}"]`)?.value??"",a=()=>{const s=e.querySelector('[name="bFloorMode"]:checked')?.value,r=s==="whole"||s==="selected"?s:"",i=e.dataset.floorPlanReadonly==="true",p={floorMode:r,above:t("bAbove"),below:t("bBelow"),hasRoof:e.querySelector('[name="bRoof"]')?.checked??!1,selectedFloors:t("bSelectedFloors")};e.querySelectorAll("[data-project-floor-panel]").forEach(u=>{const y=u.dataset.projectFloorPanel===r;u.hidden=!y,u.querySelectorAll("input").forEach(g=>{g.disabled=i||!y,g.required=y&&(g.name==="bAbove"||g.name==="bSelectedFloors"),g.removeAttribute("aria-invalid")})});const v=ds(p);if(!v.ok&&r){const u={floorMode:"bFloorMode",above:"bAbove",below:"bBelow",selectedFloors:"bSelectedFloors"}[v.field];e.querySelector(`[name="${u}"]`)?.setAttribute("aria-invalid","true")}const f=e.querySelector("[data-project-floor-preview]"),c=nr(p);f&&f.innerHTML!==c&&(f.innerHTML=c)},o=s=>{s.target instanceof HTMLInputElement&&s.target.matches("[data-project-floor-input]")&&a()};e.addEventListener("input",o),e.addEventListener("change",o),a()}function Kc(e){const{tree:t,canEdit:a,caps:o}=e,s=[];let r="";const i=t.projects.find(f=>f.id===e.activeProjectId)??t.projects[0]??null,p=t.buildings.find(f=>f.id===e.activeBuildingId)??(i?t.buildings.find(f=>f.projectId===i.id):null)??null;if(e.showNewProjectModal&&e.registration&&s.push(Vi(e.registration,e.organizationName??e.session.orgName??"")),e.showEditProjectModal&&e.registration&&i&&s.push(Vi(e.registration,e.organizationName??e.session.orgName??"",{project:i,profileOnly:!e.session.scope.canEditDeployment&&e.session.scope.projectProfileWriteIds?.includes(i.id),deleteSection:e.session.scope.canEditDeployment?Yi("proj",i.id):"",error:e.modalError})),e.showNewBuildingModal&&i){const f=e.bldFormDraft,c={floorMode:f?.floorMode??"",above:f?.above??"",below:f?.below??"",hasRoof:f?.hasRoof??!1,selectedFloors:f?.selectedFloors??""},u=a&&o.createBuilding,y=u?"":"disabled",g=u&&c.floorMode==="whole"?"":"disabled",k=u&&c.floorMode==="selected"?"":"disabled";s.push(`
      <dialog class="dep-modal-scrim reg-dialog" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="创建楼宇">
        <form class="dep-modal-card dep-object-form reg-form dep-building-form" data-create-bld="${n(i.id)}" data-floor-plan-readonly="${!u}">
          <div class="dep-modal-head">
            <div><h3 class="dep-modal-title">创建楼宇</h3><p class="reg-org">所属项目　${n(i.name)}</p></div>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ce("x",16)}</button>
          </div>
          <div class="dep-modal-body"><div class="reg-fields">
            <div class="dep-modal-error" data-object-error role="alert">${n(e.modalError)}</div>
            <div>
              <label class="dep-field"><span class="dep-field-label">楼宇名称</span><input class="pacom-input" name="bName" value="${n(f?.name??"")}" required ${y} /></label>
            </div>
            <fieldset style="border:0; margin:0; padding:0; min-width:0;">
              <legend class="dep-field-label" style="padding:0; margin-bottom:10px;">管理范围</legend>
              <div style="display:flex; align-items:center; gap:24px; flex-wrap:wrap; font-size:14px;">
                <label style="display:inline-flex; align-items:center; gap:8px; cursor:pointer;"><input type="radio" name="bFloorMode" value="whole" data-project-floor-input="1" ${c.floorMode==="whole"?"checked":""} required ${y} />整栋</label>
                <label style="display:inline-flex; align-items:center; gap:8px; cursor:pointer;"><input type="radio" name="bFloorMode" value="selected" data-project-floor-input="1" ${c.floorMode==="selected"?"checked":""} required ${y} />指定楼层</label>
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
            <div id="new-building-floor-preview" data-project-floor-preview="1" role="status" aria-live="polite" aria-atomic="true" style="display:grid; gap:4px;">${nr(c)}</div>
<label class="dep-field"><span class="dep-field-label">总建筑面积（m²）</span><input class="pacom-input" name="bArea" type="number" min="0.1" step="0.1" placeholder="填写实际建筑面积" value="${n(f?.area??"")}" ${y} /></label>
            <label class="dep-field"><span class="dep-field-label">地上标准层面积（m²）</span><input class="pacom-input" name="bStdFloorArea" type="number" min="0.1" step="0.1" placeholder="仅预填本次创建的地上楼层" value="${n(f?.stdFloorArea??"")}" ${y} /></label>
            ${Ws("building","newBldImg",f?.imageUrl,void 0,u,!!f?.imageUrl)}
          </div></div>
          <div class="dep-modal-foot">
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn reg-primary" data-project-floor-submit="1" disabled>创建楼宇</button>
            </div>
          </div>
        </form>
      </dialog>`)}const v=e.editingBuildingId?t.buildings.find(f=>f.id===e.editingBuildingId)??null:null;if(v){const f=e.bldFormDraft,c=e.sortedBuildingFloors(v.id),u=v.managedFloorMode==="selected",y=e.hasFullSpatialInventory&&v.managedFloorMode==="whole"?vs(v,c):[];s.push(`
      <dialog class="dep-modal-scrim reg-dialog" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="编辑楼宇">
        <form class="dep-modal-card dep-object-form reg-form dep-building-form" data-save-building="${n(v.id)}">
          <div class="dep-modal-head">
            <div><h3 class="dep-modal-title">编辑楼宇</h3><p class="reg-org">所属项目　${n(t.projects.find(g=>g.id===v.projectId)?.name??"")}</p></div>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ce("x",16)}</button>
          </div>
          <div class="dep-modal-body"><div class="reg-fields">
            <div class="dep-modal-error" data-object-error role="alert">${n(e.modalError)}</div>
            <div>
              <label class="dep-field"><span class="dep-field-label">楼宇名称</span><input class="pacom-input" name="bName" value="${n(f?.name??v.name)}" required ${a?"":"disabled"} /></label>
            </div>
            <div><span class="reg-label">管理范围</span><span class="pacom-row-sub">${u?"指定楼层":v.managedFloorMode==="whole"?"整栋":"管理范围待确认"} · ${u?n(c.map(g=>g.name).join("、")||"尚无已建楼层"):`地上 ${v.aboveFloors} 层 · 地下 ${v.belowFloors} 层${v.hasRoof?" · 含 RF":""}`}</span></div>
            <div class="dep-param-grid">
              ${u?"":`
                <label class="dep-field"><span class="dep-field-label">规划地上层数</span><input class="pacom-input" name="bAbove" type="number" min="0" max="${Xt.above}" value="${n(f?.above??v.aboveFloors)}" ${a?"":"disabled"} /></label>
                <label class="dep-field"><span class="dep-field-label">规划地下层数</span><input class="pacom-input" name="bBelow" type="number" min="0" max="${Xt.below}" value="${n(f?.below??v.belowFloors)}" ${a?"":"disabled"} /></label>
              `}
            </div>
            <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap;">
              ${u?'<span class="pacom-row-sub">指定楼层由本栋楼层清单维护。</span>':`<label style="display:inline-flex; align-items:center; gap:8px; font-size:14px; cursor:pointer;"><input type="checkbox" name="bRoof" ${f?.hasRoof??v.hasRoof?"checked":""} ${a?"":"disabled"} />含屋面层 (RF)</label>`}
              ${y.length>0?`<span class="pacom-row-sub">已建 ${c.length} 个楼层，待补齐 ${y.length} 层。</span>`:`<span class="pacom-row-sub">${e.hasFullSpatialInventory?"已建":"可见"} ${c.length} 个楼层</span>`}
            </div>
            <p class="reg-error" data-plan-impact role="status" hidden></p>
            <label class="dep-field"><span class="dep-field-label">总建筑面积（m²）</span><input class="pacom-input" name="bArea" type="number" min="0" step="any" value="${n(f?.area??v.areaSqm??"")}" ${a?"":"disabled"} /></label>
            ${Ws("building","bldImgUpload",f?.imageUrl??v.imageUrl,void 0,a&&o.spatial,!!f?.imageUrl&&f.imageUrl!==v.imageUrl)}
            ${Yi("building",v.id)}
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
      </dialog>`)}if(e.showBatchModal&&p){const f=e.sortedBuildingFloors(p.id),{counts:c,duplicates:u,missing:y,ready:g}=Cl(e.pendingBatchUploads,f),k=c.size,x=u.size>0,b=Array.from(c.keys()).filter(m=>!!f.find($=>$.id===m)?.plan).length;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="批量导入平面底图">
        <div class="dep-modal-card dep-modal-card--wide">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">批量导入楼层图</h3><span class="pacom-row-sub">${n(e.tree.projects.find(m=>m.id===p.projectId)?.name??"")} / ${n(p.name)}</span>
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
            ${x?`<div class="pacom-banner pacom-banner--critical" style="padding:10px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">检测到 ${u.size} 个目标楼层被多张文件重复匹配</span>
                       <span class="pacom-banner-sub">每个楼层仅允许导入 1 张底图，请移除重复项或指定其他楼层后再导入。</span>
                     </div>
                   </div>`:b>0?`<div class="pacom-banner" style="padding:10px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">其中 ${b} 个目标楼层已有底图，导入后将升级底图版本</span>
                         <span class="pacom-banner-sub">已关联设备的楼层将保留硬件绑定并标记「换图待核对」。</span>
                       </div>
                     </div>`:""}
            ${e.pendingBatchUploads.length>0?`<div style="display:flex; flex-direction:column; gap:8px;">
                    <div class="pacom-row-sub" role="status">已匹配 ${k} 层 · 待选 ${y} 张 · 重复 ${u.size} 层</div>
                    <div style="display:grid; grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:8px;">
                      ${e.pendingBatchUploads.map(m=>{const $=!!(m.matchedFloorId&&u.has(m.matchedFloorId)),q=m.matchedFloorId?!!f.find(te=>te.id===m.matchedFloorId)?.plan:!1;return`
                          <div class="pacom-receipt-item" style="padding:8px 10px; gap:8px; ${$?"box-shadow:inset 0 0 0 1px var(--pacom-status-critical);":""}">
                            <div style="min-width:0; flex:1;">
                              <div style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:14px;" title="${n(m.file.name)}">${n(m.file.name)}</div>
                              ${$?'<span class="pacom-row-sub" style="color:var(--pacom-status-critical);">目标层重复，请改选或移除</span>':q?'<span class="pacom-row-sub">将覆盖已有底图</span>':m.matchedFloorId?"新底图":"待选目标楼层"}
                            </div>
                            <select class="pacom-select" name="overrideFloor_${n(m.id)}" style="width:104px; flex:none;" ${e.batchBusy?"disabled":""} data-batch-override-floor="${n(m.id)}" aria-label="指定目标楼层">
                              <option value="">未分配</option>
                              ${f.map(te=>`<option value="${n(te.id)}" ${m.matchedFloorId===te.id?"selected":""}>${n(te.name)}</option>`).join("")}
                            </select>
                            <button type="button" class="pacom-btn pacom-btn--ghost" data-remove-batch-file="${n(m.id)}" ${e.batchBusy?"disabled":""}>移除</button>
                            ${m.error?`<span role="alert">${n(m.error)}</span>`:""}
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
      </dialog>`)}if(e.copyZoneSourceFloorId&&p){const f=t.floors.find(u=>u.id===e.copyZoneSourceFloorId),c=e.sortedBuildingFloors(p.id).filter(u=>u.id!==e.copyZoneSourceFloorId);f&&c.length>0&&s.push(`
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
                ${c.map(u=>{const y=e.copyTargetFloorIds.has(u.id),g=t.zones.filter(k=>k.floorId===u.id).length;return`
                      <label class="pacom-btn pacom-btn--sm" style="cursor:pointer; ${y?"box-shadow:0 0 0 1.5px var(--pacom-accent-solid);":""}">
                        <input type="checkbox" name="copyFloor_${n(u.id)}" data-copy-target-floor="${n(u.id)}" ${y?"checked":""} style="margin:0;" />
                        <span>${n(u.name)}${g>0?` (${g}区)`:""}</span>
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
                <select class="pacom-select" name="devPreset">${Ys.map(c=>`<option value="${c.key}">${c.label}</option>`).join("")}</select>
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
      </dialog>`)}if(e.groupModal){const f=e.groupModal.mode==="edit"&&e.groupModal.groupId?e.groups.find($=>$.id===e.groupModal.groupId)??null:null,c=e.groupModal.track,u=Js[c],y=u.includes(e.groupModal.draftType)?e.groupModal.draftType:u[0],g=new Set(e.groupModal.draftMemberIds),k=c==="mesh_auto"?e.floorDevices.filter($=>$.category==="gateway"):[],x=new Set(k.map($=>$.id));c==="mesh_auto"&&x.forEach($=>g.add($));const b=c==="mesh_auto"?e.floorDevices.filter($=>nn($)&&$.category!=="gateway"):e.floorDevices,m=c==="mesh_auto"&&y.includes("灯")&&!b.some($=>$.category==="lighting"&&g.has($.id));s.push(`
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
                  ${u.map($=>`<option value="${$}" ${y===$?"selected":""}>${$}</option>`).join("")}
                </select>
              </label>
            </div>
            ${c==="mesh_auto"?`<div class="pacom-receipt-item" style="padding:8px 12px;">
                     <span style="font-size:13px;">
                       <strong>基础设施网关</strong>
                       <span class="pacom-row-sub"> ｜ ${k.length>0?n(k.map($=>$.name).join("、")):"本层暂未登记边缘网关"}</span>
                     </span>
                     <span class="pacom-badge pacom-badge--accent">自动同步</span>
                     ${k.map($=>`<input type="hidden" name="gMemberIds" value="${n($.id)}" />`).join("")}
                   </div>`:""}
            ${m?`<div class="pacom-banner" style="padding:9px 12px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title" style="font-size:13px;">当前未勾选照明执行设备（驱动器 / 开关面板）</span>
                       <span class="pacom-banner-sub">灯光联动组至少需勾选 1 台照明执行端才可创建；可点击下方「一键勾选本层照明与传感」。</span>
                     </div>
                   </div>`:""}
            <div class="dep-field">
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                <span class="dep-field-label">
                  <span>选择末端成员（可选 ${b.length} 台）</span>
                  ${xn("分组成员规则","端侧蓝牙 Mesh 自治组会自动将边缘网关纳入同步基础设施，此处只需勾选末端传感与执行设备；云端业务分组可自由混选本层所有设备。")}
                </span>
                ${c==="mesh_auto"&&b.some($=>$.category==="lighting"||$.category==="sensor")?'<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-group-select-ls="1">一键勾选本层照明与传感</button>':""}
              </div>
              <div class="dep-check-list">
                ${b.length===0?'<div class="pacom-row-sub" style="padding:12px; text-align:center;">本层暂无可选末端设备，请先在「设备标记」或「设备列表」中新增设备。</div>':b.map($=>{const q=g.has($.id);return`
                            <label class="dep-check-item">
                              <span style="display:inline-flex; align-items:center; gap:8px; min-width:0;">
                                <input type="checkbox" name="gMemberIds" data-group-draft-member="1" value="${n($.id)}" ${q?"checked":""} />
                                <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${n($.name)}</span>
                              </span>
                              <span class="pacom-badge pacom-badge--neutral">${yo[$.category]}</span>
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
      </dialog>`)}if(e.connModal){const f=e.connModal.mode==="edit"&&e.connModal.connectionId?e.connections.find(m=>m.id===e.connModal.connectionId)??null:null,c=e.connFormDraft,u=f?.projectId??c?.projectId??"",y=t.buildings.filter(m=>m.projectId===u),g=c?.buildingId??f?.buildingId??"",k=g?e.sortedBuildingFloors(g):[],x=c?.floorId??f?.floorId??"",b=c?.protocol??f?.protocol??"bacnet_ip";s.push(`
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
              ${f||e.viewScope.level!=="all-projects"?`<strong>${n(t.projects.find(m=>m.id===u)?.name??"")}</strong>`:`<select class="pacom-select" name="cProject" data-conn-project required><option value="">选择项目</option>${t.projects.map(m=>`<option value="${n(m.id)}" ${m.id===u?"selected":""}>${n(m.name)}</option>`).join("")}</select>`}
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
                  ${y.map(m=>`<option value="${n(m.id)}" ${g===m.id?"selected":""}>${n(m.name)}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">服务楼层</span>
                <select class="pacom-select" name="cFloor" ${g?"":"disabled"}>
                  <option value="">${g?"整栋 / 不限楼层":"全项目不限楼层"}</option>
                  ${k.map(m=>`<option value="${n(m.id)}" ${x===m.id?"selected":""}>${n(m.name)}</option>`).join("")}
                </select>
              </label>
            </div>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">协议类型</span>
                <select class="pacom-select" name="cProto">
                  ${[["bacnet_ip","空调 / BACnet IP"],["modbus_tcp","电表 / Modbus TCP"],["modbus_rtu","RS485 / Modbus RTU"],["dali","照明 / DALI-2"],["mqtt","空气质量 / MQTT"],["knx","楼宇总线 / KNX"]].map(([m,$])=>`<option value="${m}" ${b===m?"selected":""}>${$}</option>`).join("")}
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
      </dialog>`)}if(e.showFreezeModal){const c=t.floors.find($=>$.id===e.freezeTargetFloorId&&e.session.scope.allowedFloorIds.includes($.id))?.id??"",u=t.floors.find($=>$.id===c),y=c?Zn(e,c):null,g=c&&!y?.deferred?oi(e,c):null,k=!y||y.deviceCount===0,x=!!y?.deferred,b=!!g,m=!!y?.readyForFormalFreeze&&!b;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="交付冻结与阶段留档">
        <form class="dep-modal-card" data-confirm-freeze="${n(c)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${m?"正式交付冻结":"交付冻结与阶段留档"}</span>
              ${xn("正式冻结与阶段留档区别","仅当底图、点位标记、绑定复核、在线入网、边缘同步及最新全层自检（FTT）全部通过时，才允许生成「正式冻结」基线；参数或配置变更后必须重新同步并重测；存在待补项时仅支持保存「阶段留档（草稿）」。")}
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ce("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Za(e.modalError)}
            <div class="dep-field"><span class="dep-field-label">目标楼层</span><strong>${n(Oa(t,c,!0))}</strong></div>
            ${x?`<div class="pacom-banner" style="padding:12px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">${n(u?.name??"")} 当前标为「本期不纳入」</span>
                       <span class="pacom-banner-sub">暂缓楼层不参与本期交付冻结；如需纳入验收，请先在门控矩阵点击「恢复纳入」。</span>
                     </div>
                   </div>`:k?`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">本层尚无已登记设备（0 / 0）</span>
                         <span class="pacom-banner-sub">禁止为空楼层生成阶段留档或正式冻结快照，请先在「设备标记」添加并配置设备。</span>
                       </div>
                     </div>`:b&&g?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                         <div class="pacom-banner-text">
                           <span class="pacom-banner-title">${g.status==="delivered"?`当前基线已完成签收交付（${n(g.batch.versionTag)}）`:`当前基线已正式冻结待签收（${n(g.batch.versionTag)}）`}</span>
                           <span class="pacom-banner-sub">${g.status==="delivered"?"当前配置与图纸点位无新增变更，无需重复冻结；可直接点击下方「查看交付」追溯签收凭证。":"当前配置与图纸点位无新增变更，无需重复冻结；可直接点击下方「去签收」完成接收方签收。"}</span>
                         </div>
                       </div>`:m?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">${n(u?.name??"")} 已满足全部正式交付冻结门槛</span>
                             <span class="pacom-banner-sub">${y.deviceCount} 台设备均已完成底图标记、硬件绑定与物理复核、在线入网、最新边缘同步及全层自检。</span>
                           </div>
                         </div>`:`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">尚未满足正式冻结门槛（不可正式冻结）</span>
                             <span class="pacom-banner-sub">阻止项：${n(y.blockers.join(" ｜ "))}。可先保存为「阶段留档」记录当前施工进度。</span>
                           </div>
                         </div>`}
            ${k||x||b?"":`<label class="dep-field">
                     <span class="dep-field-label">基线 / 留档备注</span>
                     <input class="pacom-input" name="freezeNote" placeholder="如：首期调试验收基线冻结" value="${n(e.freezeNoteDraft??(m?"全层自检通过，正式交付冻结":"阶段性施工留档（待补齐剩余门控项后正式冻结）"))}" />
                   </label>`}
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              ${b&&g?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-snapshot="${n(g.batch.id)}">${g.status==="delivered"?"查看交付":en(e,g.batch).canSignOff?"去签收":"查看快照"}</button>`:`
                    ${!k&&!x&&!m&&!e.session.scope.allowedZoneIds?.length&&o.stageSnapshot?`<button type="button" class="pacom-btn pacom-btn--primary" data-submit-stage-snapshot="${n(c)}" ${!a||e.writingSnapshot?"disabled":""}>保存阶段留档</button>`:""}
                    <button type="submit" class="pacom-btn ${m?"pacom-btn--primary":""}" ${!a||e.writingSnapshot||!m?'disabled title="需满足全部交付门控与最新自检后才可正式冻结"':""}>正式交付冻结</button>`}
            </div>
          </div>
        </form>
      </dialog>`)}if(e.snapshotDetailModal&&!e.snapshotDetailModal.meta){const{batch:f,error:c}=e.snapshotDetailModal;r=`<aside class="dep-evidence-dock" aria-label="交付证据"><div class="dep-evidence-card">
      <div class="dep-modal-head"><h3 class="dep-modal-title">${n(f.versionTag)}</h3><button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${Ce("x",16)}</button></div>
      <div class="dep-modal-body" role="status">${n(c||"正在读取交付证据…")}</div>
      <div class="dep-modal-foot">${c?'<button type="button" class="pacom-btn" data-retry-snapshot>重新读取</button>':""}</div>
    </div></aside>`}if(e.snapshotDetailModal?.meta){const{batch:f,meta:c}=e.snapshotDetailModal,u=en(e,f,c),y=c.snapshotSource==="legacy_missing";r=`
      <aside class="dep-evidence-dock" aria-label="交付基线快照与签收"><div class="dep-evidence-card">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${n(f.versionTag)}</span>
              <span class="pacom-badge ${u.badgeCls}">${u.badgeLabel}</span>
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ce("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Za(e.modalError)}
            <p class="pacom-row-sub">${n(u.actionLabel)} · ${n(u.validityLabel)}</p><p class="pacom-row-sub">签收账号 ${n(c.signedOffAccountName??"尚无授权账号回执")}</p>
            <div class="dep-snapshot-grid">
              <div class="dep-snapshot-kv"><span>所属楼层</span><strong>${n(c.floorName)}</strong></div>
              <div class="dep-snapshot-kv"><span>底图版本</span><strong>${c.planVersion>0?`v${c.planVersion}`:"无底图"}</strong></div>
              <div class="dep-snapshot-kv"><span>边缘基线</span><strong>${c.edgeSyncVersion?`v${c.edgeSyncVersion}`:"未记录"}</strong></div>
              <div class="dep-snapshot-kv"><span>核验设备</span><strong>${f.verifiedCount} / ${f.deviceCount} 台</strong></div>
            </div>
            <div class="pacom-row-sub">
              冻结人：${n(f.frozenBy)} ｜ 时间：${n(f.frozenAt.replace("T"," ").slice(0,19))}${c.fttPassedAt?` ｜ 自检凭证：${n(c.fttPassedAt.replace("T"," ").slice(0,19))}`:""}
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
                          ${c.devices.length===0?'<tr><td colspan="5" style="text-align:center; padding:16px;" class="pacom-row-sub">无设备快照明细</td></tr>':c.devices.map(g=>{const k=ba(g.connectivity,g.bound),x=g.placed&&g.planX!==void 0&&g.planY!==void 0?`${Math.round(g.planX*100)}% / ${Math.round(g.planY*100)}%`:g.placed?"已标记":"未标记";return`
                                      <tr>
                                        <td>
                                          <strong>${n(g.name)}</strong>
                                          <div class="pacom-row-sub">${n(g.zoneLabel)}</div>
                                        </td>
                                        <td style="white-space:nowrap;"><span class="pacom-row-sub">${x}</span></td>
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
            ${f.status==="delivered"?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">已完成正式签收交付（签收人：${n(c.signedOffBy??"未记录")}）</span>
                       <span class="pacom-banner-sub">${c.signedOffAt?`签收时间：${n(c.signedOffAt.replace("T"," ").slice(0,19))} ｜ `:""}${n(c.signOffNote??"验收通过，正式移交运维")}</span>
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
                         </div>`:u.isRejected?`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                             <div class="pacom-banner-text">
                               <span class="pacom-banner-title">已退回整改${c.rejectedBy?`（退回人：${n(c.rejectedBy)}）`:""}</span>
                               <span class="pacom-banner-sub">${c.rejectedAt?`时间：${n(c.rejectedAt.replace("T"," ").slice(0,19))} ｜ `:""}原因：${n(c.rejectReason??f.note??"需现场整改后重新冻结")}</span>
                             </div>
                           </div>`:`<span class="pacom-row-sub">${f.status==="frozen"?n(u.validityLabel+"。签收和退回需要完整楼层的接收权限。"):"阶段留档仅用于施工过程记录，需满足全部门控并正式冻结后才可签收交付。"}</span>`}
          </div>
          <div class="dep-modal-foot">
            <button type="button" class="pacom-btn" data-export-snapshot="${n(f.id)}">导出单批快照 CSV</button>
            <button type="button" class="pacom-btn" data-close-modals="1">关闭</button>
          </div>
        </div>
      </aside>`}if(e.planSwapReviewFloorId){const f=t.floors.find(k=>k.id===e.planSwapReviewFloorId),c=e.planChangeAlerts[e.planSwapReviewFloorId],y=(e.planSwapReviewFloorId===e.activeFloorId?e.floorDevices:e.buildingDevicesByFloor.get(e.planSwapReviewFloorId)??[]).filter(k=>!!k.planPoint),g=e.lightMarkers.filter(k=>k.floorId===e.planSwapReviewFloorId);if(f&&c){const k=kn(f),x=a&&e.session.scope.allowedFloorIds.includes(f.id)&&!e.session.scope.allowedZoneIds?.length,b=k?"先回到该层配置，复核管理边界后再确认点位。":x?"":"确认全层点位需要该楼层的完整部署权限。",m=[...y.map($=>({name:$.name,point:$.planPoint})),...g.map($=>({name:$.label,point:$}))];s.push(`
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
              <div class="pacom-row-sub">受影响已标记设备 ${y.length} 台 ｜ 关联回路灯点 ${g.length} 个</div>
              <div class="dep-check-list" style="max-height:200px;">
                ${m.length?m.map(({name:$,point:q})=>`<div class="dep-check-item">
                  <span>${n($)}</span>
                  <span class="pacom-row-sub">${Math.round(q.x*100)}%, ${Math.round(q.y*100)}%</span>
                </div>`).join(""):'<div class="pacom-row-sub">本层尚无已标记的设备或灯点。</div>'}
              </div>
              ${b?`<p class="pacom-row-sub">${n(b)}</p>`:""}
            </div>
            <div class="dep-modal-foot">
              <button type="button" class="pacom-btn" data-close-modals="1">返回画布拖拽微调</button>
              <button type="button" class="pacom-btn pacom-btn--primary" data-clear-plan-alert="${n(f.id)}" ${b?"disabled":""}>确认点位核对无误</button>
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
      </dialog>`),{dialogs:s.join(""),evidenceDock:r}}const Ji={pdf:["application/pdf"],jpg:["image/jpeg"],jpeg:["image/jpeg"],png:["image/png"],webp:["image/webp"],txt:["text/plain"],csv:["text/csv","text/plain","application/vnd.ms-excel"],xls:["application/vnd.ms-excel"],xlsx:["application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"],doc:["application/msword"],docx:["application/vnd.openxmlformats-officedocument.wordprocessingml.document"],dwg:["image/vnd.dwg","application/acad","application/x-acad","application/dwg","image/x-dwg"]},Qi=4*1024*1024;function or(e,t){const a=e.split(".").at(-1)?.toLowerCase()??"",o=Object.hasOwn(Ji,a)?Ji[a]:void 0;if(!o||t&&t!=="application/octet-stream"&&!o.includes(t.toLowerCase()))throw new Error("文件名或文件类型不受支持，请选择图片、工程图纸或文档。");return o[0]}async function sr(e,t){const a=e.getFloorDocContent?(await e.getFloorDocContent(t.id))?.fileUrl:e.mode==="demo"?t.fileUrl:"";if(!a||a.length>Math.ceil(Qi/3)*4+170)throw new Error("附件内容不可用或超过 4 MB。");const o=a.indexOf(","),s=/^data:([\w.+/-]*);base64$/i.exec(a.slice(0,o));if(!s||o<0)throw new Error("附件内容格式无效。");const r=or(t.name,s[1]??""),i=atob(a.slice(o+1));if(!i.length||i.length>Qi)throw new Error("请选择非空且不超过 4 MB 的附件。");return{type:r,url:`data:${r};base64,${a.slice(o+1)}`,blob:new Blob([Uint8Array.from(i,p=>p.charCodeAt(0))],{type:r})}}function ir(e,t){const a=URL.createObjectURL(t),o=document.createElement("a");o.href=a,o.download=e,document.body.append(o);try{o.click()}finally{o.remove(),setTimeout(()=>URL.revokeObjectURL(a),1e3)}}function ts(e,t,a,o,s,r){return!o||!a.canEditDeployment||!Ka(t,a,e)?"删除需要整个楼层的管理权限。":r?.state!=="loaded"||!s||s.some(i=>i.floorId!==e)?"整层设备清单尚未核实，请重新读取。":yl(s)}function el(e,t,a,o,s,r,i){const p=a.buildings.filter(m=>e==="project"?m.projectId===t:m.id===t),v=new Set(p.map(m=>m.id)),f=e==="project"?t:p[0]?.projectId,c=a.floors.filter(m=>v.has(m.buildingId)),u=s&&o.canEditDeployment&&f!==void 0&&a.projects.some(m=>m.id===f)&&o.allowedProjectIds.includes(f)&&p.every(m=>o.allowedBuildingIds.includes(m.id))&&c.every(m=>o.allowedFloorIds.includes(m.id))&&!o.allowedZoneIds?.length,y=new Map;for(const m of c){const $=r.get(m.id);u&&$&&i[m.id]?.state==="loaded"&&$.every(q=>q.floorId===m.id)&&y.set(m.id,$)}const g=new Map;let k=!1;function x(){if(!u)return{state:"blocked",reason:"删除需要整个对象的管理权限。"};if(!k&&g.size)return{state:"retry",reason:[...g.values()].some(q=>q==="forbidden")?"部分楼层的设备清单无权读取，暂时无法核实删除条件。":"楼层设备清单读取失败，暂时无法核实删除条件。"};if(y.size!==c.length)return{state:"checking",reason:"正在核对该对象的楼层设备清单…"};const m=yl([...y.values()].flat());return{state:m?"blocked":"ready",reason:m}}async function b(m,$){if(k||!u)return;const q=c.filter(te=>!y.has(te.id));k=!0;try{for(let te=0;te<q.length&&$();te+=4)await Promise.all(q.slice(te,te+4).map(async de=>{try{const ne=await m(de.id);if(ne.some(oe=>oe.floorId!==de.id))throw new Error("设备清单与楼层不符");y.set(de.id,ne),g.delete(de.id)}catch(ne){g.set(de.id,ga(ne).status)}}))}finally{k=!1}}return{kind:e,id:t,status:x,readMissing:b}}function Yc(){let e=null,t=null;function a(){e&&(e.hasAttribute("data-dep-info")&&e.setAttribute("aria-expanded","false"),e.removeAttribute("aria-describedby"),e=null),t&&(t.remove(),t=null)}function o(v,f){const c=v.getBoundingClientRect(),u=f.getBoundingClientRect(),y=16,g=8;let k=c.left+c.width/2-u.width/2;k=Math.max(y,Math.min(window.innerWidth-u.width-y,k));let x=c.bottom+g;x+u.height+y>window.innerHeight&&(x=c.top-u.height-g),x=Math.max(y,Math.min(window.innerHeight-u.height-y,x)),v.hasAttribute("data-dep-hint")&&window.matchMedia("(min-width: 961px)").matches&&c.right+g+u.width<=window.innerWidth-y&&(k=c.right+g,x=Math.max(y,Math.min(window.innerHeight-u.height-y,c.top+(c.height-u.height)/2))),f.style.left=`${Math.round(k)}px`,f.style.top=`${Math.round(x)}px`}function s(v){const f=v.hasAttribute("data-dep-hint"),c=(v.dataset.depHint??v.dataset.depInfo)?.trim();if(!c)return;if(e===v){f||a();return}a(),e=v,f||v.setAttribute("aria-expanded","true");const u=document.createElement("div");u.className="pacom-info-popover",f&&(u.dataset.passive=""),u.setAttribute("role","tooltip"),u.textContent=c,u.id="dep-active-info",v.setAttribute("aria-describedby",u.id),(v.closest("dialog:modal")??document.body).appendChild(u),t=u,o(v,u)}const r=v=>{const f=v.target;t&&(t.contains(f)||e?.contains(f))||a()},i=v=>{v.key==="Escape"&&t&&(v.preventDefault(),v.stopImmediatePropagation(),e?.hasAttribute("data-dep-info")&&e.focus({preventScroll:!0}),a())},p=()=>{e&&t&&(document.body.contains(e)?o(e,t):a())};return document.addEventListener("click",r),document.addEventListener("keydown",i),window.addEventListener("resize",p),window.addEventListener("scroll",p,!0),{bind(v){e&&!document.body.contains(e)&&a(),v.querySelectorAll("[data-dep-hint]").forEach(f=>{f.addEventListener("pointerenter",c=>{c.pointerType!=="touch"&&s(f)}),f.addEventListener("focus",()=>{f.matches(":focus-visible")&&s(f)}),f.addEventListener("pointerleave",()=>{e===f&&!f.matches(":focus-visible")&&a()}),f.addEventListener("blur",()=>{e===f&&a()})}),v.querySelectorAll("[data-dep-info]").forEach(f=>{f.addEventListener("click",c=>{c.preventDefault(),c.stopPropagation(),s(f)})})},close:a,destroy(){a(),document.removeEventListener("click",r),document.removeEventListener("keydown",i),window.removeEventListener("resize",p),window.removeEventListener("scroll",p,!0)}}}const lr={lighting:{title:"人感与光感自治参数",help:"保存后需重新同步边缘配置并执行全层自检。",fields:[["offDelayMin","自动关灯延时 (分)",1,180],["restoreMin","恢复自动延时 (分)",1,180],["luxOn","开灯光感门限 (lx)",10,2e3],["luxOff","关灯光感门限 (lx)",10,2e3]]},hvac:{title:"暖通温控与保护参数",help:"设定温度安全边界与无人节能回退。",fields:[["coolMinC","制冷下限 (°C)",16,30,.5],["heatMaxC","制热上限 (°C)",16,32,.5],["unoccupiedDelayMin","无人节能延时 (分)",1,240],["minCycleMin","防频繁启停 (分)",1,30]]},gateway:{title:"网关离线自治与心跳策略",help:"配置断网期间的本地联动与边缘缓存。",fields:[["heartbeatSec","心跳周期 (秒)",5,300],["offlineHoldMin","断网自治保持 (分)",5,1440],["cacheFlushSec","边缘缓存刷新间隔 (秒)",10,600]]},meter:{title:"智能电表计量采集参数",help:"配置轮询周期、互感器变比与需量统计窗口。",fields:[["pollSec","采集轮询周期 (秒)",5,300],["ctRatio","CT 变比倍率",1,1e3],["demandWindowMin","需量滑窗周期 (分)",5,60]]}},Xc=new Set(Object.values(lr).flatMap(e=>e.fields.map(([t])=>t)));function Jc(e){if(e===null)return!0;if(!e||typeof e!="object"||Array.isArray(e))return!1;const t=Object.entries(e);return t.length>0&&t.every(([a,o])=>Xc.has(a)&&Number.isFinite(o))}function rr(e){return lr[e==="hvac"||e==="gateway"||e==="meter"?e:"lighting"]}function Qc(e,t){if(t.category==="sensor")return'<div class="dep-drawer-section"><p role="status">该类设备暂无可编辑自治参数。</p></div>';const a=e.deviceParams.get(t.id);if(!a||a.state==="error")return`<div class="dep-drawer-section"><p role="status">${n(a?.message??"尚未读取设备参数。")}</p>
      <button type="button" class="pacom-btn" data-retry-device-params>重新读取参数</button></div>`;const{title:o,help:s,fields:r}=rr(t.category),i=e.canEdit&&e.caps.deviceParams?"":"disabled";return`<form data-save-dev-params="${n(t.id)}" class="dep-drawer-section">
    <div><div class="dep-drawer-section-title">${o}</div><div class="pacom-row-sub">${a.values?s:"本设备尚未配置自治参数。"}</div></div>
    <div class="dep-param-grid">${r.map(([p,v,f,c,u],y)=>{const g=a.values?.[p];return`<label class="dep-field"${r.length===3&&y===2?' style="grid-column:span 2;"':""}><span class="dep-field-label">${v}</span>
        <input class="pacom-input" name="${p}" type="number" min="${f}" max="${c}" step="${u??1}" value="${Number.isFinite(g)?g:""}" ${i}></label>`}).join("")}</div>
    <button class="pacom-btn pacom-btn--primary" type="submit" disabled>保存设备参数</button>
  </form>`}function tl(e,t,a){if(t.category==="sensor")return null;const o={...a};let s=!1;for(const[r]of rr(t.category).fields){const i=e.elements.namedItem(r);if(!(!i||i.value===i.defaultValue)){if(!i.value.trim()||!i.validity.valid||!Number.isFinite(i.valueAsNumber))return null;i.valueAsNumber!==a?.[r]&&(o[r]=i.valueAsNumber,s=!0)}}return s?o:null}function Qs(e){return e.map(t=>`${t.x*1e3},${t.y*1e3}`).join(" ")}function si(e,t,a={}){const o=e.managementBoundary,s=[],r=[];o?.mode==="partial"&&s.push(`<polygon class="plan-management-line${kn(e)?" needs-review":""}" points="${Qs(o.vertices)}"><title>${n(o.areaName)}</title></polygon>`);for(const i of t){if(i.floorId!==e.id||!i.outline||i.id===a.omitId)continue;const p=a.selectedId===i.id,v=Gn(i,e),f=a.action==="filter-zone"&&p?"all":i.id,c=a.action?` data-${a.action}="${n(f)}"`:"",u=a.detail?.(i),y=n(i.name+(v?" · 待复核":"")+(u?` · ${u}`:""));if(s.push(`<polygon class="plan-zone-shape${p?" is-selected":""}${v?" needs-review":""}" data-zone-shape="${n(i.id)}" points="${Qs(i.outline.vertices)}"${c}><title>${y}</title></polygon>`),a.labels===!1)continue;const g=Er(i.outline.vertices);if(!g)continue;const k=`left:${g.x*100}%;top:${g.y*100}%`;r.push(c?`<button type="button" class="plan-zone-label" style="${k}"${c} aria-pressed="${p}">${y}</button>`:`<span class="plan-zone-label" style="${k}">${y}</span>`)}return`<svg class="plan-area-layer" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">${s.join("")}</svg>${r.join("")}`}function $o(e,t,a){return e?t?"":`disabled title="${n(a)}"`:'disabled title="当前角色为只读权限"'}function cr(e,t,a){const o=n(e);return`<button type="button" class="pacom-square-icon-btn" popovertarget="${o}" data-object-actions="${o}" aria-label="${n(t)}的更多操作">${Ce("more-horizontal",16)}</button>
    <div popover="auto" id="${o}" class="dep-action-popover" role="group" aria-label="${n(t)}的操作">${a}</div>`}function dr(e,t=!1){if(!e.drawerOpen||e.activeNav!=="device_marking"&&e.activeNav!=="device_list")return"";const a=e.floorDevices.find(k=>k.id===e.selectedId)??null;if(!a)return"";const{canEdit:o,caps:s}=e,r=e.meshRoles[a.id]??{proxy:!1,relay:!1,meshUuid:Kl(e.activeFloorId)},i=e.lightMarkers.filter(k=>k.deviceId===a.id),p=ba(a.connectivity,!!a.hardwareBinding),v=$o(o,s.lightMarkers,"待后端回路灯点接口对接"),f=$o(o,s.meshRoles,"待后端蓝牙 Mesh 接口对接"),c=$o(o,s.manageDevice,"待后端设备管理接口对接"),u=e.tree.zones.filter(k=>k.floorId===e.activeFloorId),y=e.floorDevices.filter(k=>k.category==="gateway"),g=e.bindingDraft&&e.bindingDraft.deviceId===a.id?e.bindingDraft:{deviceId:a.id,gatewayId:a.hardwareBinding?.gatewayId??(a.category==="gateway"?a.id:y[0]?.id??""),protocol:a.hardwareBinding?.protocol??Xs[0],networkAddress:a.hardwareBinding?.networkAddress??"",portOrChannel:a.hardwareBinding?.portOrChannel??"",modbusUnitId:String(a.hardwareBinding?.modbusUnitId??""),physicalInstalled:a.physicalInstalled};return`
    <aside class="dep-docked-drawer ${t?"dep-docked-drawer--sticky":""}" aria-label="设备配置抽屉">
      <div class="pacom-drawer-head">
        <div style="min-width:0; flex:1;">
          <div class="dep-drawer-title-row">
            <h3 class="pacom-drawer-title">${n(a.name)}</h3>
            <span class="pacom-badge ${p.cls}">${p.label}</span>
          </div>
          <div class="pacom-row-sub" style="margin-top:3px;">
            ${n(e.getZoneLabel(a.logicalZoneId))} ｜ ${n(yo[a.category])} ｜ v${a.version}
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
                ${u.map(k=>`<option value="${n(k.id)}" ${a.logicalZoneId===k.id?"selected":""}>${n(k.name)}</option>`).join("")}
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
                  <button type="button" class="pacom-switch" role="switch" aria-checked="${r.proxy}" aria-label="切换 Proxy 代理" data-toggle-mesh-role="proxy" data-mesh-dev="${n(a.id)}" ${f}><span class="pacom-switch-thumb"></span></button>
                </div>
                <div class="dep-drawer-switch-row">
                  <span>Relay 中继</span>
                  <button type="button" class="pacom-switch" role="switch" aria-checked="${r.relay}" aria-label="切换 Relay 中继" data-toggle-mesh-role="relay" data-mesh-dev="${n(a.id)}" ${f}><span class="pacom-switch-thumb"></span></button>
                </div>
              </div>`:""}

          <form data-role="binding-form" class="dep-drawer-section">
            <span class="dep-drawer-section-title">硬件绑定与物理安装复核</span>
            ${a.category!=="gateway"?`
                <label class="dep-field">
                  <span class="dep-field-label">所属上游网关</span>
                  <select class="pacom-select" name="gatewayId" data-binding-field="gatewayId" ${o?"":"disabled"}>
                    ${y.length===0?'<option value="">本层暂未登记网关（请先添加边缘网关）</option>':`<option value="">请选择上游网关</option>${y.map(k=>`<option value="${n(k.id)}" ${g.gatewayId===k.id?"selected":""}>${n(k.name)}${k.connectivity==="offline"?"（离线）":""}</option>`).join("")}`}
                  </select>
                </label>`:`<input type="hidden" name="gatewayId" value="${n(a.id)}" />`}
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">通信协议</span>
                <select class="pacom-select" name="protocol" data-binding-field="protocol" ${o?"":"disabled"}>
                  ${Xs.map(k=>`<option value="${k}" ${g.protocol===k?"selected":""}>${k.toUpperCase()}</option>`).join("")}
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
          </form>`:Qc(e,a)}
      </div>
    </aside>
  `}function ed(e){const{tree:t,canEdit:a,caps:o}=e;if(t.projects.length===0)return`
      <div class="dep-work-row--canvas">
        <main class="pacom-spatial-stage" style="flex:1; min-width:0; display:flex; align-items:center; justify-content:center; padding:24px;">
          <div style="max-width:480px; width:100%;">${sn(a,o.spatial,"map-pin")}</div>
        </main>
      </div>`;const s=e.activeBuildingId?e.sortedBuildingFloors(e.activeBuildingId):[],r=s.find(m=>m.id===e.activeFloorId)??s[0],i=e.floorDevices,p=t.zones.filter(m=>m.floorId===e.activeFloorId),v=e.drawerOpen?i.find(m=>m.id===e.selectedId)??null:null,f=e.canvasSearch.trim().toLowerCase(),c=i.filter(m=>!(e.deviceFilter==="unverified"&&m.physicalInstalled||e.deviceFilter==="unplaced"&&m.planPoint||f&&!`${m.name} ${e.getZoneLabel(m.logicalZoneId)}`.toLowerCase().includes(f))),u=i.filter(m=>!m.planPoint).length,y=e.planChangeAlerts[e.activeFloorId]??null,g=i.find(m=>m.category==="lighting")??null,k=e.canvasBrush==="light_marker"&&v?.category==="lighting"&&a&&o.lightMarkers,x=!!r?.plan,b=$o(a,o.spatial,"待后端空间建档接口对接");return`
    <div class="dep-work-row--canvas">
      <main class="pacom-spatial-stage" style="flex:1; min-width:0;">
        ${x?`
            <div class="pacom-hud-search-wrap dep-marking-search" data-open="${e.hudPoolOpen}">
              <button type="button" class="pacom-btn dep-open-compact-search" data-compact-search aria-label="搜索设备与打开设备池">${Ce("search",16)}</button>
              <div class="pacom-hud-bar" style="padding:0 6px 0 12px;">
                ${Ce("search",16)}
                <input class="pacom-hud-input" name="canvasSearch" data-dep-canvas-search placeholder="搜索本层设备或功能区…" value="${n(e.canvasSearch)}" aria-label="搜索本层设备" />
                <button type="button" class="pacom-hud-pill" style="${e.hudPoolOpen?"background:var(--pacom-selected-layer); color:var(--pacom-text-primary);":""}" data-toggle-hud-pool="1">设备池 ${i.length}${u>0?` ｜ 未标记 ${u}`:""}</button>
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
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.deviceFilter==="unverified"}" data-dev-filter="unverified">待复核 ${i.filter(m=>!m.physicalInstalled).length}</button>
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.deviceFilter==="unplaced"}" data-dev-filter="unplaced">未标记 ${i.filter(m=>!m.planPoint).length}</button>
                      </div>
                    </div>
                    <div class="pacom-list" style="padding:6px;">
                      ${c.length===0?'<div class="pacom-row-sub" style="padding:20px; text-align:center;">本层暂无匹配设备</div>':c.map(m=>`
                                <div class="pacom-row ${m.id===e.selectedId&&e.drawerOpen?"is-selected":""}" data-pick-dev="${n(m.id)}" style="padding:8px 10px;">
                                  <div style="min-width:0;">
                                    <div class="pacom-row-title" style="font-size:14px;">${n(m.name)}</div>
                                    <div class="pacom-row-sub">${n(e.getZoneLabel(m.logicalZoneId))} ｜ ${m.physicalInstalled?"已复核":"待复核"}</div>
                                  </div>
                                  <span class="pacom-badge ${m.planPoint?"pacom-badge--online":"pacom-badge--warning"}">${m.planPoint?"已标记":"未标记"}</span>
                                </div>`).join("")}
                    </div>
                  </div>`:""}
            </div>`:""}

        ${e.canvasNotice?`<div class="dep-canvas-toast" role="status">
                 <span class="pacom-dot pacom-dot--online"></span>
                 <span>${n(e.canvasNotice)}</span>
                 <button type="button" class="pacom-drawer-close" style="width:22px; height:22px;" data-dismiss-canvas-notice="1" aria-label="关闭提示">${Ce("x",12)}</button>
               </div>`:""}

        ${e.placingMode&&v?`<div class="dep-canvas-mode-pill" role="status">
                 <span>正在定位「${n(v.name)}」，请点击平面图落点</span>
                 <button type="button" class="dep-canvas-mode-cancel" data-toggle-place="1">取消</button>
               </div>`:k?`<div class="dep-canvas-mode-pill" role="status">
                   <span>回路灯点模式：点击平面图为「${n(v.name)}」布置灯点</span>
                   <button type="button" class="dep-canvas-mode-cancel" data-brush="device">退出</button>
                 </div>`:e.canvasBrush==="light_marker"?`<div class="dep-canvas-mode-pill" role="status">
                     <span>回路灯点模式：请先选择一台照明回路设备</span>
                     ${g?`<button type="button" class="dep-canvas-mode-cancel" data-pick-dev="${n(g.id)}">选中 ${n(Ni(g))}</button>`:""}
                   </div>`:y?`<div class="dep-canvas-mode-pill" role="status">
                       <span>底图已更新至 v${y.currentVersion}，请核对本层 ${i.filter(m=>m.planPoint).length} 个点位</span>
                       <button type="button" class="dep-canvas-mode-cancel" data-open-plan-swap-review="${n(e.activeFloorId)}">核对受影响点位</button>
                     </div>`:e.canvasBrush==="zone"&&r?.plan&&!p.some(m=>m.outline)?`<div class="dep-canvas-empty-hint" role="status"><span>本层尚无已绘制的功能区。</span>
                         <button type="button" class="pacom-btn" data-jump-floor-config="${n(r.id)}">前往楼层配置</button></div>`:r?.plan&&i.length===0?`<div class="dep-canvas-empty-hint" role="status">
                         <span>本层底图已就绪，点击右上角「+ 新增设备」即可开始标记</span>
                       </div>`:""}

        <div class="pacom-canvas-stage" data-role="dep-stage" style="cursor:${e.placingMode||k?"crosshair":"grab"};">
          ${r?.plan?`
              <div class="pacom-canvas-viewport" data-role="dep-viewport" style="transform: translate(${e.panX}px, ${e.panY}px) scale(${e.zoom});">
                <div class="pacom-plan-wrap" data-role="deploy-plan">
                  <img class="pacom-plan-img" src="${n(r.plan.imageUrl)}" alt="${n(r.name)} 平面底图" />
                  ${si(r,p,{labels:e.canvasBrush==="zone"})}
                  ${i.filter(m=>m.planPoint).map(m=>{const $=a&&e.canvasBrush==="device"&&!e.placingMode,q=m.connectivity==="online"&&!m.physicalInstalled?"pacom-dot--warning":ba(m.connectivity,!!m.hardwareBinding).dot;return`
                        <button type="button" class="pacom-pin ${m.id===e.selectedId&&e.drawerOpen?"is-selected":""} ${m.connectivity==="offline"?"pacom-pin--offline":""} ${$?"is-draggable":""}"
                          style="left:${(m.planPoint.x*100).toFixed(2)}%; top:${(m.planPoint.y*100).toFixed(2)}%;"
                          data-pick-dev="${n(m.id)}" ${$?`data-drag-pin="${n(m.id)}"`:""}
                          title="${n(m.name)}${m.physicalInstalled?" ｜ 已复核":" ｜ 待复核"}${$?"（可直接拖拽调整坐标）":""}">
                          <span class="pacom-dot ${q}"></span>
                          <span>${n(Ni(m))}</span>
                        </button>`}).join("")}
                  ${e.canvasBrush==="light_marker"?e.lightMarkers.filter(m=>i.some($=>$.id===m.deviceId)).map(m=>`
                            <span class="dep-light-dot" style="left:${(m.x*100).toFixed(1)}%; top:${(m.y*100).toFixed(1)}%;" title="${n(m.label)}（${n(m.channel)}）">
                              ${Ce("sparkles",12)}<span>${n(m.label.slice(0,6))}</span>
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

        ${tr(s,e.activeFloorId,"scrubber-floor")}

        ${x?`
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
      ${dr(e,!1)}
    </div>
  `}function td(e){if(e.tree.projects.length===0)return sn(e.canEdit,e.caps.spatial,"list");const t=e.viewScope.level!=="floor",a=e.floorDevices,o=El(e),s=a.filter(x=>x.connectivity==="online").length,r=a.filter(x=>x.connectivity==="offline").length,i=a.filter(ti).length,p=!!(e.listSearch.trim()||e.listStatusFilter!=="all"||e.listCategoryFilter!=="all"),v=e.floorDeviceLoadState??{},f=t?Object.entries(v).filter(([,x])=>x.state!=="loaded"):e.activeFloorId&&v[e.activeFloorId]&&v[e.activeFloorId].state!=="loaded"?[[e.activeFloorId,v[e.activeFloorId]]]:[],c=f.length>0,u=x=>c?"":`（${x}）`,y=t?Object.values(v).filter(x=>x.state==="loaded").length:c?0:1,g=c&&f.every(([,x])=>x.state==="forbidden"),k=c?y===0?g?"当前范围无权查看设备列表（403）":"当前范围设备列表读取失败，暂无法统计数量":`筛选结果 ${o.length} 台 · 已读取 ${a.length} 台（已读 ${y} 层，另有 ${f.length} 个楼层读取失败或无权查看）`:`筛选结果 ${o.length} 台 · 当前范围 ${a.length} 台（${s} 在线、${r} 离线${i?`、${i} 待入网`:""}）`;return`
    <div class="dep-work-row--list ${e.drawerOpen?"is-drawer-open":""}">
      <div class="dep-work-main">
        ${gs("设备展示","inventory-view",[["list","清单"],["topology","拓扑"]],e.inventoryView)}
        <div class="pacom-log-toolbar">
          <div class="pacom-log-filters">
            <input class="pacom-input" name="deviceListSearch" style="width:220px;" data-list-search placeholder="搜索设备名称或功能区…" value="${n(e.listSearch)}" aria-label="搜索设备列表" />
            <select class="pacom-select" name="deviceListFilter" data-list-filter aria-label="按设备状态筛选">
              <option value="all" ${e.listStatusFilter==="all"?"selected":""}>全部状态${u(a.length)}</option>
              <option value="online" ${e.listStatusFilter==="online"?"selected":""}>仅看在线${u(s)}</option>
              <option value="offline" ${e.listStatusFilter==="offline"?"selected":""}>仅看离线${u(r)}</option>
              ${i>0||e.listStatusFilter==="waiting"?`<option value="waiting" ${e.listStatusFilter==="waiting"?"selected":""}>待入网${u(i)}</option>`:""}
              <option value="unverified" ${e.listStatusFilter==="unverified"?"selected":""}>待物理复核${u(a.filter(x=>!x.physicalInstalled).length)}</option>
            </select>
            <select class="pacom-select" name="deviceCategoryFilter" data-list-cat-filter aria-label="按设备类别筛选">
              <option value="all" ${e.listCategoryFilter==="all"?"selected":""}>全部类别</option>
              ${Object.keys(yo).map(x=>`<option value="${x}" ${e.listCategoryFilter===x?"selected":""}>${yo[x]}</option>`).join("")}
            </select>
            <button type="button" class="pacom-square-icon-btn" data-refresh-dep="1" title="刷新设备列表" aria-label="刷新设备列表">${Ce("refresh-cw",16)}</button>
          </div>
          <span class="pacom-row-sub">${n(k)}</span>
        </div>

        ${e.inventoryView==="topology"?ar(e,o):`<div class="pacom-table-card">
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
                ${o.length===0?a.length===0?c?`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>${g?"无权查看当前范围设备（403）":"设备列表读取失败"}</strong><span>${n(f.map(([,x])=>x.message).filter(Boolean).join("；")||"请刷新重试或联系管理员核对楼层权限。")}</span><button type="button" class="pacom-btn pacom-btn--sm" style="margin-top:6px;" data-refresh-dep="1">重新加载</button></div></td></tr>`:`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>当前范围暂无登记设备</strong><span>${t?"在设备标记中选择楼层后可登记设备。":"登记设备后可到楼层图上标记位置。"}</span>${!t&&e.canEdit&&e.caps.createDevice?'<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" style="margin-top:6px;" data-open-new-dev="1">+ 新增设备</button>':""}</div></td></tr>`:`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>暂无匹配筛选条件的设备</strong><span>可调整搜索关键词或清空状态与类别筛选条件。</span>${p?'<button type="button" class="pacom-btn pacom-btn--sm" style="margin-top:6px;" data-clear-list-filter="1">清空筛选</button>':""}</div></td></tr>`:o.map(x=>`
                          <tr style="${t?"":"cursor:pointer;"} ${x.id===e.selectedId&&e.drawerOpen?"background:var(--pacom-selected-layer);":""}" ${t?"":`data-open-dev-drawer="${n(x.id)}"`}>
                            <td>
                              <div style="font-weight:450;">${n(x.name)}</div>
                              <div class="pacom-row-sub">${t?n(Oa(e.tree,x.floorId,e.viewScope.level==="all-projects"))+" · ":""}${n(e.getZoneLabel(x.logicalZoneId))} ｜ ${n(yo[x.category])} ｜ v${x.version}</div>
                              <div class="dep-compact-meta">
                                <span class="pacom-badge ${x.hardwareBinding?"pacom-badge--neutral":"pacom-badge--warning"}">${x.hardwareBinding?x.hardwareBinding.protocol.toUpperCase():"未绑定"}</span>
                                <span class="pacom-badge ${x.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${x.physicalInstalled?"已复核":"待复核"}</span>
                                ${x.planPoint?"":'<span class="pacom-badge pacom-badge--warning">未标记</span>'}
                              </div>
                            </td>
                            <td class="dep-col-secondary"><span class="${x.planPoint?"dep-coordinates":"pacom-badge pacom-badge--warning"}">${x.planPoint?`${Math.round(x.planPoint.x*100)}%, ${Math.round(x.planPoint.y*100)}%`:"未标记"}</span></td>
                            <td class="dep-col-secondary">${x.hardwareBinding?`<strong>${n(x.hardwareBinding.protocol.toUpperCase())} · ${n(x.hardwareBinding.networkAddress)}</strong><div class="pacom-row-sub">${n(x.hardwareBinding.portOrChannel||"通道待登记")}</div>`:"未绑定"}</td>
                            <td class="dep-col-secondary"><span class="pacom-badge ${x.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${x.physicalInstalled?"已复核":"待复核"}</span></td>
                            <td>${(()=>{const b=ba(x.connectivity,!!x.hardwareBinding);return`<span class="pacom-badge ${b.cls}">${b.label}</span>`})()}</td>
                            <td class="dep-device-actions">
                              <div class="dep-object-actions">
                                ${t?`<button type="button" class="pacom-btn pacom-btn--sm" data-open-scoped-device="${n(x.id)}">查看设备</button>`:`<button type="button" class="pacom-btn pacom-btn--sm" data-view-binding="${n(x.id)}">查看绑定</button>
                                ${cr("dep-device-"+x.id,x.name,`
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
      ${dr(e,!0)}
    </div>
  `}function ad(e){if(e.tree.projects.length===0)return sn(e.canEdit,e.caps.spatial,"folder-kanban");const t=$o(e.canEdit,e.caps.deviceGroups,"待后端设备分组接口对接"),a=new Map(e.floorDevices.map(c=>[c.id,c])),o=e.groupSearch.trim().toLowerCase(),s=e.groups.filter(c=>[c.name,...c.deviceIds.map(u=>a.get(u)?.name??"")].some(u=>u.toLowerCase().includes(o))),r=s.filter(c=>c.track==="mesh_auto"),i=s.filter(c=>c.track==="cloud_biz"),p=s.find(c=>c.id===e.selectedGroupId)??s[0],v=c=>{const u=c.map(y=>a.get(y)?.name??y).slice(0,3);return u.length===0?"暂未编排成员设备":`${u.join("、")}${c.length>3?` 等 ${c.length} 台`:""}`},f=c=>{const u=c.deviceIds.map(g=>a.get(g)),y=c.track==="mesh_auto"&&c.groupType.includes("灯")&&!u.some(g=>g?.category==="lighting");return`
    <div class="pacom-setting-row dep-group-row" data-selected="${c.id===p?.id}">
      <div class="pacom-setting-meta" style="gap:4px;">
        <span class="pacom-setting-title" style="flex-wrap:wrap; row-gap:4px;">
          <button type="button" class="dep-text-button" data-select-group="${n(c.id)}" aria-expanded="${c.id===p?.id}">${n(c.name)}</button>
          <span class="pacom-badge pacom-badge--neutral" style="white-space:nowrap;">${n(c.groupType)}</span>
          ${y?'<span class="pacom-badge pacom-badge--warning" style="white-space:nowrap;">缺照明执行端</span>':""}
        </span>
        <span class="dep-group-desc">${c.deviceIds.length} 台成员 · ${u.filter(g=>!g||g.connectivity!=="online").length} 台待检查 ｜ ${n(v(c.deviceIds))}</span>
      </div>
      <div class="pacom-setting-control">
        <button type="button" class="pacom-btn pacom-btn--sm" data-test-group="${n(c.id)}" ${e.canEdit?"":'disabled title="需部署编辑权限"'}>组控测试</button>
        ${cr("dep-group-"+c.id,c.name,`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-group="${n(c.id)}" ${t}>编辑</button>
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
          ${r.length===0?`<div class="pacom-setting-row"><span class="pacom-row-sub">${o?"没有匹配的端侧自治分组":"本层暂无端侧自治分组"}</span></div>`:r.map(f).join("")}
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
    ${p?`<section class="dep-section-card"><h3>${n(p.name)} · 成员</h3>${p.deviceIds.map(c=>{const u=a.get(c);return u?`<div class="pacom-setting-row"><span>${n(u.name)} <small>${n(ba(u.connectivity,!!u.hardwareBinding).label)}</small></span><button class="pacom-btn" data-topo-jump="${n(c)}">定位设备</button></div>`:"<p>成员资料不可用</p>"}).join("")||"<p>尚未添加成员</p>"}</section>`:""}
  `}function nd(e){if(e.tree.projects.length===0)return sn(e.canEdit,e.caps.spatial,"waypoints");const t=e.floorDevices,a=t.filter(s=>s.category==="gateway"),o=t.filter(s=>s.connectivity==="online");return`<div class="dep-summary-strip"><span>网关 <b>${a.length}</b></span><span>关联末端 <b>${t.filter(s=>s.category!=="gateway"&&s.hardwareBinding).length}</b></span><span>无线末端 <b>${t.filter(s=>s.category!=="gateway"&&s.hardwareBinding&&nn(s)).length}</b> · 有线末端 <b>${t.filter(s=>s.category!=="gateway"&&s.hardwareBinding&&!nn(s)).length}</b></span><span>在线 <b>${o.length} / ${t.length}</b></span><span>基线 ${e.edgeSync.version>0?`v${e.edgeSync.version}`:"待建立"} · ${e.edgeSync.dirty||!e.edgeSync.lastSyncedAt?"待同步":"已同步"}<small>最近同步 ${n(e.edgeSync.lastSyncedAt||"暂无记录")}</small></span></div>
    ${gs("设备网络关系","topo-mode",[["mesh","硬件绑定"],["business","业务联动"]],e.topoMode)}
    ${e.meshFindings.length?`<div class="dep-section-card">${e.meshFindings.map(s=>`<p>${n(s.title)} ${s.deviceId?`<button class="pacom-btn" data-topo-jump="${n(s.deviceId)}">定位</button>`:""}</p>`).join("")}<button class="pacom-btn" data-clear-mesh-findings>清除结果</button></div>`:""}
    ${e.topoMode==="mesh"?ar(e):`<div class="dep-binding-graph">${e.groups.map(s=>`<div class="dep-graph-branch"><strong class="dep-graph-root">${n(s.name)}<small>${n(s.groupType)}</small></strong><ul class="dep-graph-targets">${s.deviceIds.map(r=>{const i=t.find(p=>p.id===r);return i?`<li><button class="dep-graph-node" data-topo-jump="${n(r)}">${n(i.name)}</button></li>`:"<li>成员资料不可用</li>"}).join("")}</ul></div>`).join("")||"<p>尚未登记业务分组</p>"}</div>`}`}function tn(e,t,a){return e?t?"":`disabled title="${n(a)}"`:'disabled title="当前角色为只读权限"'}function ii(e){const t=[...new Set([e.province?.trim(),e.city?.trim()].filter(o=>!!o))];let a=e.address?.trim()??"";for(const o of t)a.startsWith(o)&&(a=a.slice(o.length).replace(/^[\s·，,]+/u,""));return[t.join(""),a].filter(Boolean).join(" · ")}function pr(e,t,a){const o=[e.projectType?.trim(),ii(e)].filter(Boolean).join(" · ");return`<span class="dep-project-cover" aria-hidden="true">${e.imageUrl?`<img src="${n(e.imageUrl)}" alt="">`:Ce("building-2",20)}</span>
    <span class="dep-project-root-copy"><strong class="dep-project-root-name">${n(e.name)}</strong>
      ${o?`<span class="pacom-row-sub dep-project-address">${n(o)}</span>`:""}
      <span class="pacom-row-sub dep-project-count">${a?"":"可见 "}${t} 栋楼宇</span></span>`}function od(e,t){const{projects:a,buildings:o}=e.tree,s=new Map;for(const r of o)s.set(r.projectId,(s.get(r.projectId)??0)+1);return _l("项目",a.map(r=>({id:r.id,name:r.name,search:[r.name,r.projectType,ii(r)].filter(Boolean).join(" "),html:`<button type="button" class="dep-project-card" data-global-space-pick="project:${n(r.id)}">
      ${pr(r,s.get(r.id)??0,e.hasFullSpatialInventory)}</button>`})),t)}function sd(e,t,a,o="cards"){const{tree:s,canEdit:r,caps:i}=e;if(s.projects.length===0)return sn(r,i.spatial,"layers","deployment",e.hasFullSpatialInventory);const p=s.projects.find(f=>f.id===e.activeProjectId);if(e.viewScope.level==="all-projects"||!p)return od(e,o);const v=s.buildings.filter(f=>f.projectId===p.id);if(e.projectDrill==="building"||e.projectDrill==="floor"){const f=v.find(c=>c.id===e.activeBuildingId)??v[0]??null;if(!f)return al(e,p,v,o);if(e.session.scope.deploymentAccess==="project-directory"){const c=e.sortedBuildingFloors(f.id),u=e.projectDrill==="floor"&&c.find(g=>g.id===e.activeFloorId),y=li(p.name,f.name,u?u.name:void 0);if(u){const g=s.zones.filter(k=>k.floorId===u.id);return y+'<h3 class="dep-project-root-name">功能区</h3>'+(g.length?'<ul class="pacom-list">'+g.map(k=>"<li>"+n(k.name)+"</li>").join("")+"</ul>":'<p class="pacom-row-sub">暂无可访问的功能区。</p>')}return y+'<h3 class="dep-project-root-name">楼层</h3>'+(c.length?c.map(g=>'<button type="button" class="dep-project-card" data-drill-floor-btn="'+n(g.id)+'">'+n(g.name)+"</button>").join(""):'<p class="pacom-row-sub">暂无可访问的楼层。</p>')}if(e.projectDrill==="floor"){const c=e.sortedBuildingFloors(f.id),u=c.find(y=>y.id===e.activeFloorId)??c[0]??null;if(u)return ld(e,p,f,c,u,t,a)}return id(e,p,f)}return al(e,p,v,o)}function ur(e,t,a){return a?e.managedFloorMode==="selected"?t.length?`指定楼层 · ${t.length>6?`${t.length} 个已建楼层`:t.map(o=>o.name).join("、")}`:"指定楼层 · 尚未添加":e.managedFloorMode?`整栋 · 地上 ${e.aboveFloors} 层${e.belowFloors>0?` · 地下 ${e.belowFloors} 层`:""}${e.hasRoof?" · 含 RF":""}`:`已建档 ${t.length} 层${t.some(o=>o.kind==="roof")?"（含 RF）":""} · 管理范围待确认`:`可见 ${t.length} 层${t.some(o=>o.kind==="roof")?"（含 RF）":""}`}function li(e,t,a){return`<nav class="dep-project-location" aria-label="当前位置">
    <button type="button" class="dep-project-location-link" data-proj-drill="overview">${n(e)}</button>
    <span class="dep-project-location-sep" aria-hidden="true">›</span>
    ${a?`<button type="button" class="dep-project-location-link" data-proj-drill="building">${n(t)}</button><span class="dep-project-location-sep" aria-hidden="true">›</span><span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${n(a)}</span>`:`<span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${n(t)}</span>`}
  </nav>`}function al(e,t,a,o){const{canEdit:s,caps:r}=e,i=s||!!e.session.scope.projectProfileWriteIds?.includes(t.id),p=tn(i,r.updateProject,"待项目编辑接口对接"),v=tn(s,r.spatial,"待后端空间建档接口对接"),f=tn(s,r.createBuilding,"暂不支持创建楼宇与楼层"),c=Oc(t),u=e.hasProjectMap&&t.location?.confirmed&&Io(t.location)&&Xn(t.location.crs),y=ii(t),g=e.hasFullSpatialInventory,k=!s||!r.createBuilding,x=t.description?.trim(),b=c?`<a href="${n(c)}" target="_blank" rel="noopener noreferrer">查看地图</a>`:u?`<details data-recorded-map><summary>查看地图</summary><span role="status"></span><figure hidden>
        <img alt="${n(t.name)}项目位置"><span aria-hidden="true" class="reg-map-pin">${Ce("map-pin",20)}</span>
        <figcaption class="reg-map-attribution"></figcaption></figure></details>`:"";return`
    <section class="dep-project-config dep-project-config--overview" aria-label="项目资料与楼宇">

      <div class="dep-project-strip">
        <div class="dep-project-summary-row"><div class="dep-project-strip-main">
          ${pr(t,a.length,g)}
        </div>
        <button type="button" class="dep-project-location-link dep-directory-back" data-global-space-pick="all">${Ce("chevron-left",14)} 全部项目</button>
        ${i?`<button type="button" class="pacom-btn" data-open-edit-proj="1" ${p}>${Ce("pencil",16)} 编辑项目</button>`:""}
        </div>
        <details class="dep-project-record"><summary><span>项目资料</span>${Ce("chevron-down",16)}</summary>
          <dl>${y||b||t.location?`<dt>项目地址</dt><dd>${n(y)}${b}${t.location&&!t.location.confirmed?'<span class="pacom-row-sub">项目位置待核对</span>':""}</dd>`:""}
            <dt>项目时区</dt><dd>${t.timezone?n(Zl(t.timezone)):"尚未设置"}</dd>
            ${x?`<dt>项目说明</dt><dd class="dep-project-description">${n(x)}</dd>`:""}
          </dl></details>
      </div>
      ${a.length===0?`<section class="dep-first-project dep-first-building">
            <span class="dep-first-icon" aria-hidden="true">${Ce("building-2",20)}</span>
            <h3>${g?"尚无楼宇":"暂无可访问的楼宇"}</h3>
            <p>${k?"请联系机构管理员核对楼宇访问范围。":g?"创建项目中的第一栋楼宇。":"可创建楼宇，或联系机构管理员核对现有楼宇的访问范围。"}</p>
            ${k?"":`<button type="button" class="pacom-btn" data-open-new-bld="1">${Ce("plus",16)} 创建楼宇</button>`}
          </section>`:_l("楼宇",a.map(m=>{const $=e.sortedBuildingFloors(m.id),q=m.managedFloorMode==="whole"&&g?vs(m,$):[],te=ur(m,$,g);return{id:m.id,name:m.name,search:[m.name,te].join(" "),html:`<button type="button" class="dep-project-card" data-drill-building="${n(m.id)}" aria-label="进入 ${n(m.name)} 楼层配置">
                <span class="dep-project-cover" aria-hidden="true">${m.imageUrl?`<img src="${n(m.imageUrl)}" alt="">`:Ce("building-2",20)}</span>
                <span class="dep-project-root-copy"><strong class="dep-project-root-name">${n(m.name)}</strong>
                <span class="pacom-row-sub dep-project-address">${n(te)}</span></span></button>
                ${s?`<div class="dep-directory-actions">${q.length?`<button type="button" class="pacom-btn pacom-btn--ghost" data-fill-missing-floors="${n(m.id)}" ${v}>补齐 ${q.length} 个规划楼层</button>`:""}
                <button type="button" class="pacom-btn pacom-btn--ghost" data-edit-building="${n(m.id)}" ${v}>编辑</button></div>`:""}`}}),o,s?`<button type="button" class="pacom-btn" data-open-new-bld ${f}>${Ce("plus",16)} 创建楼宇</button>`:"")}
    </section>
  `}function id(e,t,a){const{canEdit:o,caps:s}=e,r=tn(o,s.spatial,"待后端空间建档接口对接"),i=e.sortedBuildingFloors(a.id),p=i.filter(b=>!b.plan),v=p.length,f=v===1?p[0]:null,c=i.filter(b=>e.tree.zones.filter(m=>m.floorId===b.id).length===0).length,u=e.hasFullSpatialInventory&&a.managedFloorMode==="whole"?vs(a,i):[],y=i.filter(b=>!b.areaSqm),g=y.filter(b=>b.kind==="above"?!0:b.kind==="below"?e.batchAreaIncludeBelow:b.kind==="roof"?e.batchAreaIncludeRoof:!1),k=e.floorListSearch.trim().toLowerCase(),x=i.filter(b=>{if(e.floorListFilter==="missing_plan"&&b.plan||e.floorListFilter==="missing_zone"&&e.tree.zones.filter(m=>m.floorId===b.id).length>0)return!1;if(k){const m=e.tree.zones.filter($=>$.floorId===b.id).map($=>$.name).join(" ");if(!`${b.name} ${m}`.toLowerCase().includes(k))return!1}return!0});return`
    <div class="dep-project-config dep-project-config--building">
    <div class="dep-drill-bar">
      <div class="dep-project-heading-copy">
        ${li(t.name,a.name)}
        <details class="dep-building-photo"><summary><span role="heading" aria-level="3">整栋楼宇图</span></summary>${a.imageUrl?`<img loading="lazy" src="${n(a.imageUrl)}" alt="${n(a.name)}整栋楼宇图">`:`<p class="pacom-row-sub">尚未上传楼宇图片。</p>${o&&s.spatial?`<button type="button" class="pacom-btn" data-edit-building="${n(a.id)}">上传楼宇图片</button>`:""}`}</details>
        <div class="dep-project-heading-meta">
        <span class="pacom-row-sub dep-project-managed-description">${n(ur(a,i,e.hasFullSpatialInventory))}</span>
        </div>
      </div>
      <div class="pacom-unified-head-actions">
        <div class="dep-row-menu-wrap dep-l2-more-wrap">
          <button type="button" class="pacom-square-icon-btn" data-toggle-l2-more="1" aria-haspopup="menu" aria-expanded="${e.l2MoreOpen}" aria-label="更多楼宇操作" title="更多楼宇操作">
            ${Ce("more-horizontal",16)}
          </button>
          ${e.l2MoreOpen?`<div class="dep-row-menu" role="menu" style="min-width:148px;">
                   <button type="button" class="dep-row-menu-item" role="menuitem" data-edit-building="${n(a.id)}" ${r}>楼宇参数</button>
                   ${y.length>0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-batch-fill-area="${n(a.id)}" ${r}>批量填面积</button>`:""}
                   ${i.length>0&&u.length>0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-fill-missing-floors="${n(a.id)}" ${r}>补齐缺失 ${u.length} 层</button>`:""}
                   ${i.length>0&&v===0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-open-batch-modal="1" ${r}>批量替换底图</button>`:""}
                 </div>`:""}
        </div>
        ${i.length?`<button type="button" class="pacom-btn" data-open-new-floor="1" ${r}>新增楼层</button>`:""}
        ${f?`<label class="pacom-btn pacom-btn--primary dep-project-upload" style="opacity:${!o||!s.spatial?"0.45":"1"};">
                 <span>上传 ${n(f.name)} 底图</span>
                 <input type="file" class="dep-project-file-input" name="singleMissingPlan_${n(f.id)}" accept="image/*" data-upload-floor="${n(f.id)}" ${r} />
               </label>`:v>1?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-batch-modal="1" ${r}>批量上传底图</button>`:""}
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
                ${x.length===0?'<tr><td colspan="6"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>当前筛选无匹配楼层</strong><span>可切换回「全部」查看已建楼层。</span></div></td></tr>':x.map(b=>{const m=e.tree.zones.filter($=>$.floorId===b.id);return`
                            <tr style="cursor:pointer;" data-drill-floor="${n(b.id)}">
                              <td>
                                <div style="display:inline-flex; align-items:center; gap:8px;">
                                  <span class="pacom-dot ${b.plan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                  <strong>${n(b.name)}</strong>
                                </div>
                              </td>
                              <td><span class="pacom-row-sub">${b.areaSqm?`${b.areaSqm} m²`:"—"}</span></td>
                              <td><div class="dep-project-boundary-summary">${b.managementBoundary?.mode==="partial"?`<span>部分区域</span><span class="pacom-row-sub">${n(b.managementBoundary.areaName)}</span>${kn(b)?'<span class="pacom-badge pacom-badge--warning">边界待复核</span>':""}`:"<span>整层</span>"}</div></td>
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
                                ${m.length>0?`<span>${m.length} 区</span> <span class="pacom-row-sub" style="margin-left:4px;">${n(m.slice(0,2).map($=>$.name.replace(new RegExp(`^${b.name}\\s*`,"i"),"")).join("、"))}${m.length>2?"…":""}</span>`:'<span class="pacom-row-sub">未划分</span>'}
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
            <span>显示 ${x.length} / ${i.length} 层 ｜ 已传底图 ${i.length-v} 层</span>
          </div>
        </div>`}
    </div>
  `}function ld(e,t,a,o,s,r,i){const{canEdit:p,caps:v}=e,f=tn(p,v.spatial,"待后端空间建档接口对接"),c=tn(p,v.floorDocs,"待后端工程资料接口对接"),u=e.tree.zones.filter($=>$.floorId===s.id),y=e.floorDocs.filter($=>$.floorId===s.id),g=e.floorDevices.filter($=>$.floorId===s.id),k=e.floorDeviceLoadState?.[s.id],x=ts(s.id,e.tree,e.session.scope,v.spatial,e.buildingDevicesByFloor.get(s.id),k),b=o.filter($=>$.id!==s.id),m=p&&v.spatial;return`
    <div class="dep-project-config dep-project-config--floor">
    <div class="dep-drill-bar">
      <div class="dep-project-heading-copy">
        ${li(t.name,a.name,s.name)}
        <div class="dep-project-heading-meta">
          <span class="pacom-row-sub">${s.plan?`底图 v${s.plan.planVersion}`:"待上传底图"} · ${u.length} 个功能区</span>
        </div>
      </div>
      ${s.plan?`<div class="pacom-unified-head-actions">
        <button type="button" class="pacom-btn" data-jump-floor-marking="${n(s.id)}">前往设备标记 →</button>
      </div>`:""}
    </div>

    <div class="dep-floor-workbench">
      <div class="dep-fit-area"><button type="button" class="dep-whole-building" data-return-whole aria-label="返回整栋楼宇" title="整栋楼宇">${Ce("building-2",16)}</button>${tr(o,s.id,"drill-floor-btn")}${s.plan?Uc():""}</div>
      <button type="button" data-floor-inspector class="pacom-btn dep-inspector-switch" aria-expanded="true">收起详情</button>
      ${s.plan?r(s):""}
    <div class="dep-plan-preview-box" ${m?`data-single-floor-drop="${n(s.id)}"`:""}>
      ${s.plan?`<div class="dep-plan-toolbar">
        <button type="button" class="dep-plan-tool-btn" data-open-lightbox="1" data-lb-title="${n(a.name)} ${n(s.name)} 平面底图" data-lb-src="${n(s.plan.imageUrl)}">查看大图</button>
        <label class="dep-plan-tool-btn dep-project-upload" style="opacity:${m?"1":"0.45"};">
          <span>替换底图</span>
          <input type="file" class="dep-project-file-input" name="floorPlanDrop_${n(s.id)}" accept="image/*" data-upload-floor="${n(s.id)}" ${f} />
        </label>
        ${s.managementBoundary?.mode==="partial"||u.some($=>$.outline)?"":`<button type="button" class="dep-plan-tool-btn" style="color:var(--pacom-status-critical);" data-clear-floor-plan="${n(s.id)}" ${f}>移除底图</button>`}
      </div>`:""}
      ${s.plan?i(s):`<div class="dep-plan-empty-drop">
               <div class="dep-empty-icon">${Ce("upload",20)}</div>
               <strong role="heading" aria-level="3" style="font-size:14px; color:var(--pacom-text-primary);">${n(s.name)} 尚未上传平面底图</strong>
               <span class="pacom-row-sub">${m?"拖拽图片到此处，或选择文件。支持 WebP / PNG / JPG。":p?"底图上传功能暂不可用。":"可由具有编辑权限的成员上传底图。"}</span>
               ${m?`<label class="pacom-btn pacom-btn--primary dep-project-upload">
                 <span>选择平面图文件</span>
                 <input type="file" class="dep-project-file-input" name="floorPlanEmpty_${n(s.id)}" accept="image/*" data-upload-floor="${n(s.id)}" ${f} />
               </label>`:""}
             </div>`}
    </div>

    ${s.plan?"":r(s)}
    </div>

    <section class="pacom-section">
      <div class="pacom-section-head">
        <h2 class="pacom-section-title">楼层属性与空间划分</h2>
        <span class="pacom-row-sub">${k?.state==="loaded"?`已关联 ${g.length} 台设备`:"设备清单待核实"} ｜ ${u.length} 个功能区</span>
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
          <button type="button" class="pacom-btn pacom-btn--danger" data-delete-floor="${n(s.id)}" ${x?`disabled title="${n(x)}"`:""}>删除楼层</button>
        </div>

        <div class="pacom-setting-row" style="justify-content:space-between; gap:12px;">
          <div style="display:flex; align-items:center; gap:8px;">
            <div class="pacom-tabs" role="tablist" aria-label="楼层附属配置">
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorDetailTab==="zones"}" data-floor-detail-tab="zones">功能区（${u.length}）</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorDetailTab==="docs"}" data-floor-detail-tab="docs">工程资料（${y.length}）</button>
            </div>
            ${xn("功能区与工程资料说明","功能区用于按办公区、实验区、会议室等逻辑范围归类设备与策略；跨楼层复用名称和类型，轮廓在各层图纸上分别绘制。")}
          </div>
          ${e.floorDetailTab==="zones"?u.length>0&&b.length>0?`<button type="button" class="pacom-btn" data-open-copy-zones="${n(s.id)}" ${f}>复用至其他层…</button>`:"":`<label class="pacom-btn" style="cursor:${!p||!v.floorDocs?"not-allowed":"pointer"}; opacity:${!p||!v.floorDocs?"0.45":"1"};">
                   <span>+ 关联文件</span>
                   <input type="file" name="attachDoc_${n(s.id)}" accept=".pdf,.xlsx,.xls,.csv,.doc,.docx,.dwg,.png,.jpg,.jpeg,.webp,.txt" data-attach-doc="${n(s.id)}" style="display:none;" ${c} />
                 </label>`}
        </div>

        ${e.floorDetailTab==="zones"?`
              ${u.length===0?`
                  <div class="pacom-setting-row" style="flex-direction:column; align-items:flex-start; gap:10px;">
                    <span class="pacom-row-sub">可用模板批量添加功能区名称，再在图上绘制轮廓。</span>
                    <div style="display:flex; flex-wrap:wrap; gap:8px;">
                      ${Gl.map($=>`<button type="button" class="pacom-btn pacom-btn--sm" data-apply-zone-tpl="${n($.key)}" data-tpl-floor="${n(s.id)}" ${f}>+ ${n($.label)}</button>`).join("")}
                    </div>
                  </div>`:u.map($=>e.editingZoneId===$.id?`
                            <form class="pacom-setting-row" style="gap:10px; justify-content:flex-start; align-items:flex-end;" data-save-edit-zone="${n($.id)}" data-zone-floor="${n(s.id)}">
                              <label class="dep-field" style="width:220px;">
                                <span class="dep-field-label">功能区名称</span>
                                <input class="pacom-input" name="zName" maxlength="80" value="${n($.name)}" required ${f} />
                              </label>
                              <label class="dep-field" style="width:140px;">
                                <span class="dep-field-label">空间类型</span>
                                <select class="pacom-select" name="zCat" ${f}>
                                  ${Object.keys(Un).map(q=>`<option value="${q}" ${$.category===q?"selected":""}>${Un[q]}</option>`).join("")}
                                </select>
                              </label>
                              <button type="submit" class="pacom-btn pacom-btn--primary" ${f}>保存</button>
                              <button type="button" class="pacom-btn" data-cancel-edit-zone="1">取消</button>
                            </form>`:`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">${n($.name)} <span class="pacom-badge pacom-badge--neutral">${n(Un[$.category]??$.category)}</span></span><span class="pacom-row-sub">${$.outline?Gn($,s)?"轮廓待复核":"已绘制轮廓":"待绘制"}</span>
                              </div>
                              <div class="pacom-setting-control">
                                ${s.plan?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-zone-list-draw="${n($.id)}" ${kn(s)?'disabled title="请先复核管理边界"':f}>${$.outline?Gn($,s)?"复核轮廓":"编辑轮廓":"绘制轮廓"}</button>`:""}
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
              </form>`:y.length===0?'<div class="pacom-setting-row"><span class="pacom-row-sub">本层暂无关联竣工图纸或设备手册，可点击右上角「+ 关联文件」挂载。</span></div>':y.map($=>`
                    <div class="pacom-setting-row">
                      <div class="pacom-setting-meta">
                        <span class="pacom-setting-title">${n($.name)}</span>
                        <span class="pacom-row-sub">${n($.boundScope)} · ${$.planVersion?`关联底图 v${$.planVersion}`:"未记录底图版本"} ｜ ${n($.size)} ｜ ${n($.updatedAt)}</span>
                      </div>
                      <div class="pacom-setting-control">
                        <select class="pacom-select" name="docCat_${n($.id)}" data-doc-category="${n($.id)}" aria-label="资料分类" style="width:108px;" ${tn(p,v.manageDocs,"待后端资料分类接口对接")}>
                          ${Ac.map(q=>`<option value="${q}" ${$.category===q?"selected":""}>${q}</option>`).join("")}
                        </select>
                        <button type="button" class="pacom-btn pacom-btn--sm" data-preview-doc="${n($.id)}">${$.fileUrl?"打开":"查阅"}</button>
                        <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-doc="${n($.id)}" ${tn(p,v.manageDocs,"待后端工程资料删除接口对接")}>删除</button>
                      </div>
                    </div>`).join("")}
      </div>
    </section>
    </div>
  `}function Vo(e,t,a){const o=e.projects.find(i=>i.id===t?.projectId);if(!o)return{level:"overview",projectId:(e.projects.find(p=>p.id===a)??e.projects[0])?.id??""};const s=e.buildings.find(i=>i.id===t?.buildingId&&i.projectId===o.id);if(!s||t?.level==="overview")return{level:"overview",projectId:o.id};const r=e.floors.find(i=>i.id===t?.floorId&&i.buildingId===s.id);return!r||t?.level!=="floor"?{level:"building",projectId:o.id,buildingId:s.id}:{level:"floor",projectId:o.id,buildingId:s.id,floorId:r.id}}function Tn(e,t){return e.querySelector(`[name="${t}"]`)?.value??""}function rd(e,t){const a=e.querySelector('[name="bFloorMode"]:checked')?.value;return{name:Tn(e,"bName"),area:Tn(e,"bArea"),stdFloorArea:Tn(e,"bStdFloorArea"),above:Tn(e,"bAbove"),below:Tn(e,"bBelow"),hasRoof:e.querySelector('[name="bRoof"]')?.checked??!1,floorMode:a==="whole"||a==="selected"?a:"",selectedFloors:Tn(e,"bSelectedFloors"),imageUrl:t}}function nl(e,t){const a=e.name.trim(),o=e.area.trim()?Number(e.area):null;if(!a||o!==null&&(!Number.isFinite(o)||o<0))return null;const s={};if(a!==t.name.trim()&&(s.name=a),o!==(t.areaSqm??null)&&(s.areaSqm=o),e.imageUrl&&e.imageUrl!==t.imageUrl&&(s.imageUrl=e.imageUrl),t.managedFloorMode!=="selected"&&(e.above!==String(t.aboveFloors)||e.below!==String(t.belowFloors)||e.hasRoof!==t.hasRoof)){const r=Number(e.above),i=Number(e.below);if(!e.above.trim()||!e.below.trim()||!Number.isInteger(r)||r<0||r>Xt.above||!Number.isInteger(i)||i<0||i>Xt.below||!(r||i||e.hasRoof))return null;r!==t.aboveFloors&&(s.aboveFloors=r),i!==t.belowFloors&&(s.belowFloors=i),e.hasRoof!==t.hasRoof&&(s.hasRoof=e.hasRoof)}return s}function po(e,t){e.selected=t,e.insertAfter=void 0;const a=e.vertices[t];a&&(e.cursor={...a})}function cd(e,{floor:t,zones:a}){const o=a.find(s=>s.id===e.id);return(!e.id||!!o)&&e.revision===(o?.revision??0)&&e.planVersion===t.plan?.planVersion&&e.boundaryRevision===(t.managementBoundary?.revision??0)}const Rn=e=>Math.round(Math.max(0,Math.min(1,e))*1e4)/1e4,dd={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},Ho=e=>`left:${e.x*100}%;top:${e.y*100}%`;function pd(){const e=new Map,t=new Map;function a(r,i){if(!r.plan)return;const p=structuredClone(i?.outline?.vertices??[]);e.set(r.id,{id:i?.id,name:i?.name??"",category:i?.category??"office",revision:i?.revision??0,planVersion:r.plan.planVersion,boundaryRevision:r.managementBoundary?.revision??0,vertices:p,history:[],selected:-1,cursor:p.at(-1)??{x:.5,y:.5},saving:!1,error:""}),i&&t.set(r.id,i.id)}function o(r){const{floor:i,zones:p,devices:v,canWrite:f}=r;if(!i.plan)return"";const c=e.get(i.id),u=c&&f(c.id)?c:void 0,y=p.find($=>$.id===t.get(i.id)),g=kn(i),k=!!(u&&(u.conflict||!cd(u,r))),x=!!u&&!k,b=p.filter($=>$.outline).length,m=u?.saving?" disabled":"";return`<section class="dep-zone-studio" data-zone-workspace="${n(i.id)}" aria-label="楼层功能区图纸">
      <div class="dep-zone-tools">
        ${u?`<strong role="heading" aria-level="3">${u.id?"编辑功能区":"绘制功能区"}</strong>`:`${p.length>6?'<input class="pacom-input" type="search" placeholder="搜索功能区" aria-label="搜索本层功能区" data-zone-search>':""}<label class="dep-zone-choice">功能区
          <select class="pacom-select" data-zone-choice>
            <option value="">全部功能区（${p.length}）</option>
            ${p.map($=>`<option value="${n($.id)}"${$.id===y?.id?" selected":""}>${n($.name)}${$.outline?Gn($,i)?" · 待复核":"":" · 待绘制"}</option>`).join("")}
          </select></label>
          ${y&&f(y.id)?`<button type="button" class="pacom-btn" data-zone-edit${g?" disabled":""}>${y.outline?Gn(y,i)?"复核轮廓":"编辑轮廓":"绘制轮廓"}</button>
            <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-remove>删除功能区</button>`:""}
          ${f()?`<button type="button" class="pacom-btn" data-zone-new${g?" disabled":""}>绘制功能区</button>`:""}`}
      </div>
      ${x?`<div class="dep-zone-tools">
        <label class="dep-boundary-field"><span>功能区名称</span><input class="pacom-input" maxlength="80" data-zone-name value="${n(u.name)}"${m}></label>
        <label class="dep-boundary-field"><span>空间类型</span><select class="pacom-select" data-zone-type${m}>${Object.entries(Un).map(([$,q])=>`<option value="${$}"${u.category===$?" selected":""}>${q}</option>`).join("")}</select></label>
      </div>`:""}
      <div class="dep-zone-paper"><div class="dep-zone-image">
        <img src="${n(i.plan.imageUrl)}" alt="${n(i.name)} 平面底图" draggable="false">
        ${si(i,p,{selectedId:y?.id,omitId:x?u.id:void 0,action:u?void 0:"pick-zone",labels:!u})}
        ${v.filter($=>$.floorId===i.id&&$.planPoint).map($=>`<span class="dep-zone-device" data-zone-device="${n($.id)}" style="${Ho($.planPoint)}" title="${n($.name)}"></span>`).join("")}
        ${x?`<div class="dep-zone-draw" data-zone-canvas tabindex="0" aria-label="功能区图纸。方向键移动光标，回车落点。">
          <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true"><polygon class="plan-zone-shape is-selected" data-zone-line /></svg>
          <div data-zone-handles aria-hidden="true"></div><span class="dep-zone-cursor" data-zone-cursor></span>
        </div>`:""}
      </div></div>
      ${k?`<p role="status">图纸、边界或功能区已更新。请重新载入后核对轮廓。</p>
        <div class="dep-zone-tools"><button type="button" class="pacom-btn" data-zone-reload>载入最新图纸</button><button type="button" class="pacom-btn" data-zone-cancel>取消</button></div>`:""}
      ${x?`<p class="pacom-row-sub">沿边线依次点选顶点。可拖动顶点，或选中顶点后在图上点选新位置。键盘用方向键移动，回车落点。</p>
        <div class="dep-zone-tools">
          <select class="pacom-select" data-zone-vertex aria-label="选择要编辑的顶点"${m}></select>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-insert${m}>在其后加点</button>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-drop-vertex${m}>删除顶点</button>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-undo${m}>撤销</button>
          <span class="pacom-row-sub" data-zone-count aria-live="polite"></span>
        </div>
        <p class="dep-boundary-error" role="status" data-zone-error></p>
        <div class="dep-zone-tools dep-zone-commit"><button type="button" class="pacom-btn" data-zone-cancel${m}>取消</button>
          <button type="button" class="pacom-btn pacom-btn--primary" data-zone-save>${u.saving?"保存中…":"保存功能区"}</button></div>`:!k&&(g||b<p.length)?`<p class="pacom-row-sub">${g?"请先在管理边界中复核新图纸，再编辑功能区。":`本层有 ${p.length-b} 个功能区待绘制。`}</p>`:""}
    </section>`}function s(r,i,p){const{floor:v,zones:f}=i,c=r.querySelector("[data-zone-workspace]");if(!c||c.dataset.zoneWorkspace!==v.id)return;const u=T=>c.querySelector(T),y=T=>{c.isConnected&&(c.outerHTML=o(i),s(r,i,p),r.querySelector(T)?.focus())},g=T=>{t.set(v.id,T),y("[data-zone-choice]")};u("[data-zone-search]")?.addEventListener("input",T=>{const B=T.currentTarget.value.trim().toLowerCase();c.querySelectorAll("[data-zone-choice] option").forEach(K=>{K.hidden=!!K.value&&!K.text.toLowerCase().includes(B)})}),u("[data-zone-choice]")?.addEventListener("change",T=>g(T.currentTarget.value)),c.querySelectorAll("[data-pick-zone]").forEach(T=>T.addEventListener("click",()=>g(T.dataset.pickZone)));const k=f.find(T=>T.id===t.get(v.id));u("[data-zone-new]")?.addEventListener("click",()=>{a(v),y("[data-zone-name]")}),u("[data-zone-edit]")?.addEventListener("click",()=>{a(v,k),y("[data-zone-name]")}),u("[data-zone-remove]")?.addEventListener("click",()=>{k&&p.remove(k)}),u("[data-zone-cancel]")?.addEventListener("click",()=>{e.delete(v.id),y("[data-zone-choice]")}),u("[data-zone-reload]")?.addEventListener("click",async()=>{e.delete(v.id),await p.reload()});const x=e.get(v.id),b=u("[data-zone-canvas]");if(!x||!b)return;const m=x,$=u("[data-zone-vertex]"),q=u("[data-zone-save]"),te=u("[data-zone-name]"),de=u("[data-zone-type]"),ne=u("[data-zone-drop-vertex]"),oe=u("[data-zone-insert]"),le=u("[data-zone-undo]"),G=u("[data-zone-handles]"),ae=u("[data-zone-line]"),fe=u("[data-zone-cursor]"),qe=u("[data-zone-error]"),ve=u("[data-zone-count]");function je(T){ae.setAttribute("points",Qs(T)),G.innerHTML=T.map((B,K)=>`<i class="dep-zone-handle${K===m.selected?" is-selected":""}" style="${Ho(B)}"></i>`).join(""),fe.style.cssText=Ho(m.cursor)}function Oe(){je(m.vertices);const T=m.insertAfter===void 0?"新增顶点":`在顶点 ${m.insertAfter+1} 后新增`;$.innerHTML=`<option value="-1">${T}</option>`+m.vertices.map((K,ue)=>`<option value="${ue}">顶点 ${ue+1}</option>`).join(""),$.value=String(m.selected),ne.disabled=m.saving||m.selected<0,oe.disabled=ne.disabled||m.vertices.length>=go,le.disabled=m.saving||!m.history.length,ve.textContent=`${m.vertices.length} 个顶点`;const B=Lr(v,f,m.vertices,m.id);qe.textContent=m.error||(m.vertices.length>=3?B:""),qe.hidden=!qe.textContent,q.disabled=m.saving||!m.name.trim()||!!B}function Y(T,B){m.history.push(m.vertices),m.vertices=T,po(m,B),m.error="",Oe()}function re(T){if(!m.saving)if(m.cursor=T,m.selected>=0){const B=m.vertices[m.selected];(B.x!==T.x||B.y!==T.y)&&Y(m.vertices.map((K,ue)=>ue===m.selected?T:K),m.selected)}else if(m.vertices.length<go){const B=[...m.vertices];B.splice(m.insertAfter===void 0?B.length:m.insertAfter+1,0,T),Y(B,-1)}else m.error=`最多可绘制 ${go} 个顶点。`,Oe()}const D=T=>{const B=b.getBoundingClientRect();return{x:Rn((T.clientX-B.left)/B.width),y:Rn((T.clientY-B.top)/B.height)}};let E;b.addEventListener("pointerdown",T=>{if(T.button!==0||m.saving||E)return;T.preventDefault(),b.focus({preventScroll:!0});const B=D(T),K=b.getBoundingClientRect();let ue=-1,Le=T.pointerType==="touch"?13:8;m.vertices.forEach((tt,Q)=>{const ie=Math.hypot((B.x-tt.x)*K.width,(B.y-tt.y)*K.height);ie<Le&&(ue=Q,Le=ie)}),ue>=0&&po(m,ue),E={id:T.pointerId,vertex:ue,x:T.clientX,y:T.clientY},b.setPointerCapture(T.pointerId),Oe()}),b.addEventListener("pointermove",T=>{if(E?.id!==T.pointerId||E.vertex<0)return;const B=D(T);je(m.vertices.map((K,ue)=>ue===E.vertex?B:K))}),b.addEventListener("pointerup",T=>{if(E?.id!==T.pointerId)return;const B=Math.hypot(T.clientX-E.x,T.clientY-E.y)>2;E.vertex<0||B?re(D(T)):Oe(),E=void 0}),b.addEventListener("pointercancel",()=>{E=void 0,Oe()}),b.addEventListener("keydown",T=>{if(m.saving)return;const B=dd[T.key];if(B){T.preventDefault();const K=T.shiftKey?.05:.01;m.cursor={x:Rn(m.cursor.x+B[0]*K),y:Rn(m.cursor.y+B[1]*K)},fe.style.cssText=Ho(m.cursor)}else(T.key==="Enter"||T.key===" ")&&(T.preventDefault(),re({...m.cursor}))}),$.addEventListener("change",()=>{po(m,Number($.value)),Oe(),b.focus()}),te.addEventListener("input",()=>{m.name=te.value,Oe()}),de.addEventListener("change",()=>{m.category=de.value}),oe.addEventListener("click",()=>{const T=m.selected,B=m.vertices[T],K=m.vertices[(T+1)%m.vertices.length];po(m,-1),m.insertAfter=T,m.cursor={x:Rn((B.x+K.x)/2),y:Rn((B.y+K.y)/2)},Oe(),b.focus()}),ne.addEventListener("click",()=>{Y(m.vertices.filter((T,B)=>B!==m.selected),-1),b.focus()}),le.addEventListener("click",()=>{m.vertices=m.history.pop(),po(m,-1),m.error="",Oe(),b.focus()}),q.addEventListener("click",async()=>{if(!(q.disabled||m.saving)){m.saving=!0;for(const T of c.querySelectorAll("input,select,button"))T.disabled=!0;q.textContent="保存中…";try{const T=await p.save({id:m.id,name:m.name.trim(),category:m.category,floorId:v.id,expectedRevision:m.revision,drawing:{vertices:structuredClone(m.vertices),expectedPlanVersion:m.planVersion,expectedBoundaryRevision:m.boundaryRevision}});e.get(v.id)===m&&e.delete(v.id),t.set(v.id,T.id),p.saved(T)}catch(T){m.saving=!1,m.conflict=[404,409,412].includes(Number(T?.status))||/^(404|409|412) /.test(String(T instanceof Error?T.message:T)),m.error=(T instanceof Error?T.message:String(T)).replace(/^\d{3} [A-Z_]+: /,""),c.isConnected?y(m.conflict?"[data-zone-reload]":"[data-zone-name]"):r.querySelector("[data-zone-workspace]")?.dataset.zoneWorkspace===v.id&&await p.reload()}}}),Oe()}return{render:o,bind:s,open(r,i){e.has(r.id)||a(r,i)},removed(r,i){e.get(r)?.id===i&&e.delete(r),t.get(r)===i&&t.delete(r)}}}const Wo=e=>Math.round(Math.max(0,Math.min(1,e))*1e4)/1e4;function mr(e,t){const a=e.map(({x:i,y:p})=>`${i*1e3},${p*1e3}`).join(" "),o=e.length>=3?`<polygon class="dep-boundary-outline" points="${a}"/>`:`<polyline class="dep-boundary-outline" points="${a}"/>`,s=e.map(({x:i,y:p})=>`<circle class="dep-boundary-vertex" cx="${i*1e3}" cy="${p*1e3}" r="7" />`).join(""),r=t?`<circle class="dep-boundary-cursor" cx="${t.x*1e3}" cy="${t.y*1e3}" r="12" />`:"";return o+s+r}function as(e){return!e.saving&&(e.mode==="whole"||e.areaName.trim().length>0&&e.areaName.trim().length<=80&&Os(e.vertices))}function ol(e){const t=e.managementBoundary,a=t?.mode==="partial"?structuredClone(t.vertices):[];return{expectedPlanVersion:e.plan?.planVersion??0,expectedBoundaryRevision:t?.revision??0,mode:e.plan?"partial":"whole",areaName:t?.mode==="partial"?t.areaName:"",vertices:structuredClone(a),saving:!1,error:""}}function fr(e,t){return t.expectedPlanVersion===(e.plan?.planVersion??0)&&t.expectedBoundaryRevision===(e.managementBoundary?.revision??0)}function ud(e,t){if(!fr(e,t))return`<div class="dep-boundary-editor">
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
          <svg data-boundary-canvas viewBox="0 0 1000 1000" preserveAspectRatio="none" tabindex="0" aria-label="管理边界图纸。方向键移动，回车添加顶点。">${mr(t.vertices)}</svg>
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
  </div>`}function md(){const e=new Map;function t(o,s){const r=o.managementBoundary,i=s?e.get(o.id):void 0,p=kn(o),v=r?.mode==="partial"?`${r.areaName} · 部分区域${p?" · 待复核":""}`:"整层";return`<section class="pacom-settings-card dep-boundary-panel" data-floor-management-boundary="${n(o.id)}" data-boundary-plan-version="${o.plan?.planVersion??0}" data-boundary-revision="${r?.revision??0}" aria-label="管理边界">
      <div class="dep-boundary-heading">
        <div>
          <h3>管理边界</h3>
          <p class="pacom-row-sub">${n(v)}</p>
        </div>
        ${!i&&s&&o.plan?`<button type="button" class="pacom-btn" data-boundary-open>${p?"复核边界":"设置边界"}</button>`:""}
      </div>
      ${o.plan?"":'<p class="pacom-row-sub">上传楼层图后可设置部分区域。</p>'}
      ${p&&!i?'<p class="pacom-row-sub">图纸已更换，复核前暂停设备与灯点落图。</p>':""}
      ${i?ud(o,i):""}
    </section>`}function a(o,s,r,i){const p=o.querySelector("[data-floor-management-boundary]");if(!p||p.dataset.floorManagementBoundary!==s.id||!r)return;function v(te){p?.isConnected&&(p.outerHTML=t(s,r),a(o,s,r,i),te&&o.querySelector(te)?.focus())}p.querySelector("[data-boundary-open]")?.addEventListener("click",()=>{e.set(s.id,ol(s)),v("[data-boundary-mode]")}),p.querySelector("[data-boundary-reset]")?.addEventListener("click",()=>{e.set(s.id,ol(s)),v("[data-boundary-mode]")}),p.querySelector("[data-boundary-cancel]")?.addEventListener("click",()=>{e.delete(s.id),v("[data-boundary-open]")});const f=e.get(s.id);if(!f||!fr(s,f))return;const c=f,u=p.querySelector("[data-boundary-canvas]"),y=p.querySelector("[data-boundary-save]"),g=p.querySelector("[data-boundary-undo]"),k=p.querySelector("[data-boundary-count]"),x=p.querySelector("[data-boundary-error]");let b=c.vertices.at(-1)??{x:.5,y:.5},m=!1;function $(){u&&(u.innerHTML=mr(c.vertices,m?b:void 0)),y&&(y.disabled=!as(c)),g&&(g.disabled=!c.vertices.length||c.saving),k&&(k.textContent=`${c.vertices.length} 个顶点`),x&&(x.textContent=c.error,x.hidden=!c.error)}function q(te){c.saving||(c.vertices.length>=go?c.error=`边界最多可添加 ${go} 个顶点。`:(c.vertices.push(te),c.error=c.vertices.length>=3&&!Os(c.vertices)?"边线交叉、重合或无法围成有效区域。请撤销上一步或继续调整。":""),$())}p.querySelector("[data-boundary-mode]")?.addEventListener("change",te=>{c.mode=te.currentTarget.value==="whole"?"whole":"partial",c.error="",v("[data-boundary-mode]")}),p.querySelector("[data-boundary-name]")?.addEventListener("input",te=>{c.areaName=te.currentTarget.value,y&&(y.disabled=!as(c))}),p.querySelector("[data-boundary-redraw]")?.addEventListener("click",()=>{c.vertices=[],c.error="",$(),u?.focus()}),g?.addEventListener("click",()=>{c.vertices.pop(),c.error=c.vertices.length>=3&&!Os(c.vertices)?"请继续调整边界顶点。":"",$(),g.disabled&&u?.focus()}),u?.addEventListener("click",te=>{const de=u.getBoundingClientRect();!de.width||!de.height||(b={x:Wo((te.clientX-de.left)/de.width),y:Wo((te.clientY-de.top)/de.height)},q(b))}),u?.addEventListener("focus",()=>{m=!0,$()}),u?.addEventListener("blur",()=>{m=!1,$()}),u?.addEventListener("keydown",te=>{if(c.saving)return;if(te.key==="Enter"||te.key===" "){te.preventDefault(),q({...b});return}const ne={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[te.key];if(!ne)return;te.preventDefault();const oe=te.shiftKey?.05:.01;b={x:Wo(b.x+ne[0]*oe),y:Wo(b.y+ne[1]*oe)},$()}),y?.addEventListener("click",async()=>{if(!as(c))return;c.saving=!0,v();let te;try{te=await i({floorId:s.id,expectedPlanVersion:c.expectedPlanVersion,expectedBoundaryRevision:c.expectedBoundaryRevision,boundary:c.mode==="whole"?{mode:"whole"}:{mode:"partial",areaName:c.areaName.trim(),vertices:structuredClone(c.vertices)}}),e.get(s.id)===c&&e.delete(s.id)}catch(G){c.error=(G instanceof Error?G.message:String(G)).replace(/^\d{3} [A-Z_]+: /,""),c.saving=!1}const de=o.querySelector("[data-floor-management-boundary]");if(!de||de.dataset.floorManagementBoundary!==s.id)return;const ne=Number(de.dataset.boundaryPlanVersion),oe=Number(de.dataset.boundaryRevision);if(ne!==c.expectedPlanVersion||oe!==c.expectedBoundaryRevision&&oe!==te?.managementBoundary?.revision)return;const le=te??s;de.outerHTML=t(le,r),a(o,le,r,i),o.querySelector(te?"[data-boundary-open]":"[data-boundary-save]")?.focus()})}return{render:t,bind:a}}function sl(e,t){const a=t?`${t}：`:"",{status:o,detail:s}=ga(e);return o==="forbidden"?{state:"forbidden",message:`${a}无权查看设备列表（403）`}:{state:"error",message:`${a}设备列表加载失败：${s}`}}function Ga(e,t,a){return e?t?"":`disabled title="${n(a)}"`:'disabled title="当前角色为只读权限"'}function zs(){return{imageSequence:0,readingImage:!1,saving:!1}}const fd="pacom.web.deployState.v2";function vd(e){try{if(oa.tab){const t=oa.tab.getItem(e);if(t)return JSON.parse(t)}}catch{}return{}}async function gd(e,t,a,o,s,r=new Map){let i=a;const p=Cc(t),v=Yc(),f=md(),c=pd(),u=[fd,t.mode,t.getActiveOrganizationId?.()||i.orgId||"",i.userId].map(encodeURIComponent).join(":"),y=vd(u),g=new URLSearchParams(window.location.hash.split("?")[1]??""),k=g.get("sec"),x=g.get("floor");let b=k?k==="floorplan"||k==="devices"?"device_marking":k==="inventory"?"device_list":k==="groups"?"device_groups":k==="network"||k==="network_topo"?"device_network":k==="connections"?"connections":k==="overview"||k==="acceptance"?"acceptance":"project_config":y.activeNav??"project_config";const m=i.scope.deploymentAccess==="project-directory";m&&(b="project_config");let $=k==="floors"?"floor":k==="buildings"?"building":!k&&y.projectDrill?y.projectDrill:"overview",q=on();const te=Yn();let de;const ne=new Map;for(const[I,L]of Object.entries(y.directories??{}))!L||!["cards","list","map"].includes(L.mode)||typeof L.query!="string"||!["default","name","reverse"].includes(L.sort)||ne.set(I,{mode:L.mode,query:L.query,sort:L.sort,selectedId:typeof L.selectedId=="string"?L.selectedId:void 0,scrollTop:Number.isFinite(L.scrollTop)?L.scrollTop:0});let oe=!0,le,G,ae=!1,fe=!0,qe=b;const ve=[u,i.orgId??"","created-project"].map(encodeURIComponent).join(":");let je,Oe=!1,Y="";try{const I=JSON.parse(oa.tab.getItem(ve)??"null");typeof I?.id=="string"&&typeof I.name=="string"&&(je=I)}catch{}let re=je?{projects:[],buildings:[],floors:[],zones:[]}:await t.getSpatialTree(),D=Na(re,i.scope);function E(I,L){const{scope:ye}=i;if(m||i.role!=="org_admin"||ye.allowedZoneIds?.length)return!1;const J=new Set(ye.allowedProjectIds),Ve=new Set(ye.allowedBuildingIds),rt=new Set(ye.allowedFloorIds);if(!I&&!L&&re.projects.some(Ge=>!J.has(Ge.id)))return!1;const ft=re.buildings.filter(Ge=>(!I||Ge.id===I)&&(!L||Ge.projectId===L));if(ft.some(Ge=>!J.has(Ge.projectId)||!Ve.has(Ge.id)))return!1;const Xe=new Set(ft.map(Ge=>Ge.id));return re.floors.every(Ge=>!Xe.has(Ge.buildingId)||rt.has(Ge.id))}function T(){const I=new Set(D.floors.map(L=>L.id));for(const L of r.keys())(!i.scope.canEditDeployment||!I.has(L))&&r.delete(L)}T();let B=[];const K=new Map;let ue={},Le={};const tt=new Map;let Q=[],ie={};const Je=()=>({version:0,dirty:!0,lastSyncedAt:null});let Fe=Je(),X={};const F=new Map,me=new Set,Ze=new Set,se=new Set;let Ie=[],$e=[],Ke=[],He=new Set,Pe=[],Te={},O={},H={},z={},Se=new Set;const _=new Map;let ee=0,We=!1;const at=g.get("scope"),Ye=Rr()?q.level==="all-projects"?q:{level:"project",projectId:q.projectId}:void 0,vt=at?$l(at):Ye??y.workScope,w=vt&&vt.level!=="all-projects"&&!D.projects.some(I=>I.id===vt.projectId)?{level:"all-projects"}:vt;q=Wa(D,w,y.activeProjectId);const j=y.reviewScope,P=q.level!=="all-projects"&&j&&j.level!=="all-projects"&&j.projectId===q.projectId;let R=!at&&P?Wa(D,j):q;(b==="connections"||b==="acceptance")&&(q=R),!at&&!x&&b==="project_config"&&!k&&y.projectLocation?.projectId!==(q.level==="all-projects"?"":q.projectId)&&($="overview");const ce=q.level!=="all-projects"?q.projectId:"",xe=q.level==="building"||q.level==="floor"?q.buildingId:"",De=q.level==="floor"?q.floorId:"",Ne=x?D.floors.find(I=>I.id===x):null,it=Ne?D.buildings.find(I=>I.id===Ne.buildingId):null,dt=!!(x&&(!it||!D.projects.some(I=>I.id===it.projectId)));dt&&(b="project_config",$="overview");let ke=dt?"":it?.projectId??ce,pe=(dt?void 0:it?.id)??(xe&&D.buildings.some(I=>I.id===xe&&I.projectId===ke)?xe:y.activeBuildingId&&D.buildings.some(I=>I.id===y.activeBuildingId&&I.projectId===ke)?y.activeBuildingId:D.buildings.find(I=>I.projectId===ke)?.id??""),Re=(dt?void 0:Ne?.id)??(De&&D.floors.some(I=>I.id===De&&I.buildingId===pe)?De:y.activeFloorId&&D.floors.some(I=>I.id===y.activeFloorId&&I.buildingId===pe)&&$==="floor"&&b==="project_config"?y.activeFloorId:"");Ne&&it&&!dt&&(q={level:"floor",projectId:it.projectId,buildingId:it.id,floorId:Ne.id},(b==="connections"||b==="acceptance")&&(R=q)),!dt&&typeof history<"u"&&history.state?.deploymentScopeRoute===window.location.hash&&an(q);let pt="all",bt="",Jt=y.projectLocation;const Pt=new Map;let Kt,At,Nt=!1,Qt=!1,Ia=!1,qa=!1,Tt=g.get("tab")==="docs"?"docs":"zones",Ut=null,Aa="device",Ua="",la="",ln="all",kt=!1,Rt=!1,ta="binding",gt=null,St=null;const h=new Map;let M=!1,N=!1,U=1,C=0,V=0,W=g.get("tab")==="topology"?"topology":"list",we="",Be=null,be="",ge="all",Ae="all",ze="mesh",nt=[],mt=g.get("tab")==="topology"?"topology":"list",Qe="",Ft="all",ht=null,Wt=null,Jn=null,ua=!1,Qn=g.get("tab")==="history"?"history":"checks",ri="all",da=null,Bt="",Zt=null,In=!je&&g.get("new")==="project"&&i.scope.canEditDeployment&&p.spatial;if(g.has("new")){const I=new URL(window.location.href);g.delete("new");const L=g.toString();I.hash="deployment"+(L?"?"+L:""),history.replaceState(history.state,"",I)}let rn=In?_s():void 0,jn;In&&(b="project_config",$="overview");let Lt=zs(),eo=!1,jo=!1,Ma=null,Va=null,Eo=!1,bs=null,cn=!1,to=!1,ma=[],dn=!1,ao=[];const no=y.markingOrigin;if(b==="device_marking"&&(!k||x===y.activeFloorId)&&no?.userId===i.userId&&no.orgId===t.getActiveOrganizationId?.()&&no.level==="floor"&&no.projectId===ke){const I=Vo(D,no,ke),L=D.floors.find(ye=>ye.id===I.floorId&&i.scope.allowedFloorIds.includes(ye.id));L&&(Zt={nav:"project_config",label:`${L.name} 配置`,projectOrigin:I})}let oo=null,Fa=new Set,En=null,Lo=!1,Gt=null,so=null,Ln=null,pn=!1,io="",hs=0,ys,Co;const qo=new Set,Cn=new Set;let Mt=null,qn=!1,lo="",Ao=null,aa=null,_a=null,$t="",na="",un,Ha=null;function Yt(I){na="",Ha=null,b==="device_marking"?(la=I,$t=""):($t=I,la="")}function xt(I,L=null){$t="",la="",na=ia(I),Ha=L}let _t=!1,$s;function ci(){if(b==="project_config"&&(Jt=ke?Vo(D,{level:$,projectId:ke,buildingId:pe,floorId:Re},ke):void 0),e.isConnected&&window.location.hash.split("?")[0]==="#deployment"&&typeof history<"u"){const I={project_config:$==="building"?"buildings":$==="floor"?"floors":"projects",device_marking:"floorplan",device_list:"inventory",device_groups:"groups",device_network:"network",connections:"connections",acceptance:"acceptance"},L=new URLSearchParams({sec:I[b]});q.level==="floor"?L.set("floor",q.floorId):L.set("scope",ca(q)),$==="floor"&&b==="project_config"&&Tt==="docs"&&L.set("tab","docs"),(b==="device_list"&&W==="topology"||b==="connections"&&mt==="topology")&&L.set("tab","topology"),b==="acceptance"&&Qn==="history"&&L.set("tab","history");const ye="#deployment?"+L;ye!==$s&&ye!==window.location.hash&&($s?history.pushState({...history.state,deploymentScopeRoute:ye},"",ye):history.replaceState(history.state,"",ye)),$s=ye}try{oa.tab&&oa.tab.setItem(u,JSON.stringify({directories:Object.fromEntries(ne),activeNav:b,projectDrill:$,activeProjectId:ke,activeBuildingId:pe,activeFloorId:Re,projectLocation:Jt,workScope:q,reviewScope:R,markingOrigin:b==="device_marking"&&Zt?.projectOrigin?{...Zt.projectOrigin,userId:i.userId,orgId:t.getActiveOrganizationId?.()}:void 0}))}catch{}}function pa(I){if(!I){St=null;return}const L=h.get(I.id);if(L){St={...L.draft};return}const ye=B.filter(J=>J.category==="gateway");St={deviceId:I.id,gatewayId:I.hardwareBinding?.gatewayId??(I.category==="gateway"?I.id:ye[0]?.id??""),protocol:I.hardwareBinding?.protocol??Xs[0],networkAddress:I.hardwareBinding?.networkAddress??"",portOrChannel:I.hardwareBinding?.portOrChannel??"",modbusUnitId:String(I.hardwareBinding?.modbusUnitId??""),physicalInstalled:I.physicalInstalled}}function ha(I){return[...D.floors.filter(L=>L.buildingId===I)].sort((L,ye)=>Uo(ye.name)-Uo(L.name))}function ws(I){if(!I)return"未分配功能区";const L=D.zones.find(J=>J.id===I);if(!L)return I;const ye=D.floors.find(J=>J.id===L.floorId);return ye?L.name.replace(new RegExp(`^${ye.name}\\s*`,"i"),""):L.name}function di(){(e.querySelector("[data-open-batch-modal]")??e.querySelector("[data-toggle-l2-more], [data-project-building-more], [data-bld-more]"))?.focus()}function Mo(){aa&&(eo||Va)?aa=null:ut()}function ut(){if(!(dn||Lt.saving)){if(Mt){const I=Mt.batch.id;queueMicrotask(()=>e.querySelector(`[data-open-snapshot="${CSS.escape(I)}"]`)?.focus({preventScroll:!0}))}cn&&(ma=[],ao=[],queueMicrotask(di)),Bt="",In=!1,rn=void 0,Lt=zs(),eo=!1,jo=!1,Ma=null,Va=null,Eo=!1,bs=null,cn=!1,oo=null,En=null,Lo=!1,Gt=null,so=null,Ln=null,pn=!1,hs++,ys=void 0,Mt=null,qn=!1,lo="",Ao=null,aa=null}}function gr(){return!!(In||eo||jo||Va||Eo||cn||oo||En||Lo||Gt||so||pn||Mt||Ao||aa)}function Fo(){if(b==="connections"||b==="acceptance"){q=R=Wa(D,R,ke);return}if(b==="project_config"){if(!ke){q={level:"all-projects"},$="overview";return}const I=Vo(D,{level:$,projectId:ke,buildingId:pe,floorId:Re},ke);I.level==="floor"?q={level:"floor",projectId:I.projectId,buildingId:I.buildingId,floorId:I.floorId}:I.level==="building"?q={level:"building",projectId:I.projectId,buildingId:I.buildingId}:q=Wa(D,void 0,I.projectId)}else q=Wa(D,q,ke)}function ya(I){const L=D.floors.find(Ve=>Ve.id===I);if(!L)return;Re&&Re!==L.id&&(gt?_.set(Re,{selectedId:gt,drawerOpen:Rt,drawerTab:ta}):_.delete(Re)),Re=L.id,pe=L.buildingId;const ye=D.buildings.find(Ve=>Ve.id===L.buildingId);ye&&(ke=ye.projectId,q={level:"floor",projectId:ye.projectId,buildingId:ye.id,floorId:L.id});const J=_.get(L.id);J?(gt=J.selectedId,Rt=J.drawerOpen,ta=J.drawerTab):(gt=null,Rt=!1),N=!1,Ut=null,U=1,C=0,V=0}function ro(){if(b!=="project_config")return;const I=$==="building"?pe:$==="overview"?ke||"all":"",L=e.querySelector("#deployment-content");if(I&&L){Pt.set(I,L.scrollTop);const ye=ne.get(ca(q));ye&&(ye.scrollTop=L.scrollTop)}}function pi(I){if(!I&&q.level==="all-projects"){ke=pe=Re="",$="overview";return}const L=Vo(D,I,ke);ke=L.projectId,pe=L.buildingId??"",Re=L.floorId??"",$=L.level,At=L.level==="floor"?{selector:"[data-jump-floor-marking]"}:L.level==="building"?{selector:"[data-project-location-current]",scrollTop:Pt.get(pe)}:{selector:"[data-project-config-heading]",scrollTop:Pt.get(ke)}}async function Ct(){if(m)return;const I=++ee,L=Re;if(!L){B=[],Q=[],ie={},Fe=Je(),Ie=[],$e=[];return}let ye=null;const J=[],Ve=(_e,yt)=>{const{status:Et,detail:wa}=ga(yt);J.push(Et==="forbidden"?`无权查看${_e}（403）`:`${_e}加载失败：${wa}`)},[rt,ft,Xe,Ge,ot,lt,jt,It]=await Promise.all([t.getFloorDevices(L).catch(_e=>(ye=_e,null)),t.listLightMarkers?t.listLightMarkers(L).catch(_e=>(Ve("照明灯点",_e),[])):Promise.resolve([]),t.listMeshRoles?t.listMeshRoles(L).catch(_e=>(Ve("Mesh 角色",_e),{})):Promise.resolve({}),t.getEdgeSyncState?t.getEdgeSyncState(L).catch(_e=>(Ve("边缘同步",_e),Je())):Promise.resolve(Je()),t.listDeviceGroups?t.listDeviceGroups(L).catch(_e=>(Ve("设备分组",_e),[])):Promise.resolve([]),t.listFloorDocs?t.listFloorDocs(L).catch(_e=>(Ve("工程资料",_e),[])):Promise.resolve([]),t.getFloorFttRecord?t.getFloorFttRecord(L).catch(_e=>(Ve("全层自检",_e),null)):Promise.resolve(null),t.getFloorCurrentSignature?t.getFloorCurrentSignature(L).catch(_e=>(Ve("配置版本",_e),"")):Promise.resolve("")]);if(I!==ee||L!==Re)return;if(ye!==null){const _e=sl(ye,Oa(D,L,!0));B=[],K.delete(L),Le[L]=_e,xt(_e.message??"设备列表加载失败")}else B=ka(rt??[],L,i.scope),K.set(L,B),Le[L]={state:"loaded"},J.length>0&&xt(J.join("；"));const Ue=new Set(B.map(_e=>_e.id));if(Q=ft.filter(_e=>Ue.has(_e.deviceId)&&_e.floorId===L),ie=Object.fromEntries(Object.entries(Xe).filter(([_e])=>Ue.has(_e))),Fe=Ge,X[L]=Ge,Ie=ot.filter(_e=>_e.floorId===L).map(_e=>({..._e,deviceIds:_e.deviceIds.filter(yt=>Ue.has(yt))})).filter(_e=>!i.scope.allowedZoneIds?.length||_e.deviceIds.length>0),$e=lt,It?O[L]=It:delete O[L],jt?z[L]=jt:delete z[L],F.clear(),t.getDeviceParams){const _e=t.getDeviceParams.bind(t);await Promise.all(B.map(async yt=>{try{if(!It)throw new Error("尚未读到楼层配置版本，请重新读取。");const Et=await _e(yt.id);if(!Jc(Et))throw new Error("参数响应格式无效");I===ee&&F.set(yt.id,{state:"loaded",values:Et,signature:It})}catch(Et){I===ee&&F.set(yt.id,{state:"error",message:"设备参数读取失败。"+ia(Et)})}}))}if(I!==ee||L!==Re)return;gt&&!B.some(_e=>_e.id===gt)&&(gt=null,Rt=!1,M=!1,St=null);const st=B.find(_e=>_e.id===gt);(!St||St.deviceId!==st?.id)&&pa(st)}let _o=0,Ss=0;async function mn(){if(m)return;const I=++Ss,L=q.level==="all-projects"?D.projects.map(J=>J.id):[q.projectId].filter(Boolean),ye=await Promise.allSettled(L.map(J=>t.listConnections(J)));I===Ss&&(Ke=[],He=new Set,ye.forEach((J,Ve)=>{const rt=L[Ve];J.status==="fulfilled"?Ke.push(...J.value.filter(ft=>ft.projectId===rt)):He.add(rt)}))}async function ja(){if(m)return;const I=++_o,L=q,ye=us(D,L),J=ye.flatMap(Ue=>ha(Ue.id)).filter(Ue=>L.level!=="floor"||Ue.id===L.floorId),Ve=b==="acceptance"||L.level==="floor",rt=b==="device_groups"&&L.level!=="floor",ft=new Map;async function Xe(Ue,st,_e){try{return await _e}catch(yt){const Et=ft.get(Ue)??[];Et.push(st+"读取失败。"+ia(yt)),ft.set(Ue,Et);return}}const Ge=await Promise.all(ye.map(async Ue=>{const[st,_e,yt]=await Promise.all([Xe(Ue.id,"图纸变更",t.listPlanChangeAlerts?.(Ue.id)),Ve?Xe(Ue.id,"本期范围",t.listDeferredFloorIds?.(Ue.id)):void 0,Ve&&!i.scope.allowedZoneIds?.length?Xe(Ue.id,"交付证据",t.listDeliverySnapshotMeta?.(Ue.id)):void 0]);return{alerts:st,deferred:_e??[],evidence:yt}})),ot=async Ue=>{let st=null;const[_e,yt,Et,wa,ea,Da]=await Promise.all([t.getFloorDevices(Ue.id).catch(Cs=>(st=Cs,null)),Ve?Xe(Ue.id,"边缘同步",t.getEdgeSyncState?.(Ue.id)):void 0,Ve?Xe(Ue.id,"全层自检",t.getFloorFttRecord?.(Ue.id)):void 0,Ve&&Ka(D,i.scope,Ue.id)?Xe(Ue.id,"交付批次",t.listDeliveryBatches(Ue.id)):void 0,Ve?Xe(Ue.id,"配置版本",t.getFloorCurrentSignature?.(Ue.id)):void 0,rt?Xe(Ue.id,"设备分组",t.listDeviceGroups?.(Ue.id)):void 0]);return{id:Ue.id,devices:_e,deviceError:st,sync:yt,ftt:Et,deliveries:wa??[],signature:ea,floorGroups:Da}},lt=[];for(let Ue=0;Ue<J.length;Ue+=4){if(I!==_o)return;lt.push(...await Promise.all(J.slice(Ue,Ue+4).map(ot)))}if(I!==_o)return;tt.clear(),K.clear(),Le={},X={},z={},H={},Se=new Set,Te={},O={};const jt=new Map;for(const Ue of Ge){Object.assign(H,Ue.alerts),Object.assign(Te,Ue.evidence);for(const st of Ue.deferred)Se.add(st)}ue={};const It=[];for(const Ue of J){const st=[...ft.get(Ue.buildingId)??[],...ft.get(Ue.id)??[]];st.length&&(ue[Ue.id]=st.join("；"),It.push(Oa(D,Ue.id,!0)+"："+ue[Ue.id]))}for(const Ue of lt){if(Ue.deviceError!==null||Ue.devices===null){const st=sl(Ue.deviceError,Oa(D,Ue.id,!0));Le[Ue.id]=st,It.push(st.message??"设备列表加载失败")}else K.set(Ue.id,ka(Ue.devices,Ue.id,i.scope)),Le[Ue.id]={state:"loaded"};Ue.floorGroups&&tt.set(Ue.id,Ue.floorGroups.length),Ue.sync&&(X[Ue.id]=Ue.sync),Ue.ftt&&(z[Ue.id]=Ue.ftt),Ue.signature&&(O[Ue.id]=Ue.signature);for(const st of Ue.deliveries)st.floorId===Ue.id&&jt.set(st.id,st)}It.length>0&&xt(It.join("；")),Pe=[...jt.values()].sort((Ue,st)=>st.frozenAt.localeCompare(Ue.frozenAt))}async function Ht(I,L,ye=!1,J=!1){na="",Ha=null;const Ve=L||J?await t.getSession():await t.getSession().catch(()=>null);if((L||J)&&!Ve)throw Error("当前机构授权尚未同步");if(Ve&&(Ve.userId!==i.userId||Ve.orgId!==i.orgId))throw Error("当前机构或会话已切换，请重新进入项目配置");const rt=await t.getSpatialTree(),ft=Na(rt,(Ve??i).scope);if(L&&!ft.projects.some(Xe=>Xe.id===L.id))throw Error("当前授权空间尚未返回新项目");if(Ve&&(i=Ve,(L||I||ye||J)&&s?.(Ve)),re=rt,D=ft,T(),L?(b="project_config",$="overview",ke=L.id,pe=Re="",q=R=an({level:"project",projectId:L.id}),$t=`已创建项目「${L.name}」。`,At={selector:"[data-open-new-bld]"}):J&&(ke=pe=Re="",q=an({level:"all-projects"}),b="project_config",$="overview",$t="",At={selector:D.projects.length?".pacom-path-trigger":"[data-open-new-proj]"}),I?.kind==="project")ke=D.projects[Math.min(I.index,D.projects.length-1)]?.id??"",At={selector:ke?".pacom-path-trigger":"[data-open-new-proj]"};else if(I?.kind==="building"){const Xe=D.buildings.filter(ot=>ot.projectId===ke),Ge=Xe[Math.min(I.index,Xe.length-1)];At={selector:Ge?`[data-drill-building="${CSS.escape(Ge.id)}"]`:"[data-open-new-bld]"}}if(D.projects.length===0)ke="",pe="",Re="",$="overview";else{ke&&!D.projects.some(ot=>ot.id===ke)&&(ke="",$="overview");const Xe=D.buildings.filter(ot=>ot.projectId===ke);Xe.some(ot=>ot.id===pe)||(pe=Xe[0]?.id??"",$!=="overview"&&($="overview"),Re=""),(pe?ha(pe):[]).some(ot=>ot.id===Re)||(Re="",$==="floor"&&($=pe?"building":"overview"))}if(Fo(),await Promise.all([mn(),ja()]),await Ct(),I&&(un=void 0),L||J){je=void 0;try{oa.tab.removeItem(ve)}catch{}}Z()}async function Do(I,L=!1){if(!Oe){Oe=!0,je={id:I.id,name:I.name},Y="正在读取当前机构的授权项目…";try{oa.tab.setItem(ve,JSON.stringify(je))}catch{}Z();try{await Ht(void 0,L?void 0:I,!1,L)}catch{if(!e.isConnected)return;Y=L?"暂时无法读取可访问项目，请重试。":"尚未读到该项目的最新授权清单。"}finally{Oe=!1,e.isConnected&&je&&($t="",At={selector:"[data-reload-created]"},Z())}}}async function xs(I){try{await Ht(I)}catch{if(!e.isConnected)return;un=I,At={selector:"[data-reload-after-deletion]"},Z()}}const ks=I=>{if(!document.body.contains(e)){document.removeEventListener("keydown",ks),document.removeEventListener("click",zo),Ro?.(),v.destroy();return}if(!(I.isComposing||I.keyCode===229)){if(I.key==="Escape"){const L=e.querySelector(".dep-action-popover:popover-open");if(L){I.preventDefault(),L.hidePopover(),e.querySelector(`[popovertarget="${CSS.escape(L.id)}"]`)?.focus();return}if(e.querySelector("dialog:modal")&&I.preventDefault(),Lt.saving)return;_a?(_a=null,Z()):gr()?(Mo(),Z()):ua||Wt||Nt?(ua=!1,Wt=null,Nt=!1,Z()):ae?(ae=!1,Z(),e.querySelector(".pacom-path-trigger")?.focus()):N?(N=!1,Z()):Rt&&wi();return}Zc(I,e)}},zo=I=>{if(!document.body.contains(e)){document.removeEventListener("click",zo);return}const L=I.target;ua&&!L?.closest(".dep-more-wrap")&&(ua=!1,Z()),Wt&&!L?.closest(".dep-conn-ops")&&(Wt=null,Z()),Nt&&!L?.closest(".dep-l2-more-wrap")&&(Nt=!1,Z()),ae&&!L?.closest('[data-role="global-space-wrap"]')&&(ae=!1,Z())};function To(){const I=e.querySelector('[data-role="dep-viewport"]');I&&(I.style.transform=`translate(${C}px, ${V}px) scale(${U})`);const L=e.querySelector('[data-role="dep-zoom-label"]');L&&(L.textContent=`${Math.round(U*100)}%`)}let fn,Is=!1;function vn(I){return I.kind==="connection_probe"?b==="connections"&&On(Ke,q,i.scope).some(L=>L.id===I.objectId&&L.projectId===I.projectId):I.kind==="floor_test"&&b==="acceptance"?$n($a()).some(L=>L.id===I.floorId):ke===I.projectId&&Re===I.floorId}async function An(I,L,ye,J,Ve=!1){if(Is||!i.scope.canEditDeployment||!t.runDeploymentDiagnostic)return;const rt=I==="connection_probe"?On(Ke,q,i.scope).find(Ge=>Ge.id===L):void 0;if(I==="connection_probe"&&!rt)return;const ft=rt?.projectId??D.buildings.find(Ge=>Ge.id===D.floors.find(ot=>ot.id===J)?.buildingId)?.projectId;if(!ft||!i.scope.allowedProjectIds.includes(ft)||J&&!i.scope.allowedFloorIds.includes(J))return;const Xe=Ve?fn?.request:{requestId:crypto.randomUUID(),kind:I,objectId:L,projectId:ft,floorId:J,deviceIds:ye};if(!(!Xe||!vn(Xe))){Is=!0,Ve||(fn=void 0),na="",$t="",Z();try{if(I==="floor_test"&&(!J||!Ka(D,i.scope,J)))throw new Error("全层自检需要完整楼层权限。");if(I==="floor_test"&&J&&!Ve&&(Xe.configSignature=await t.getFloorCurrentSignature?.(J),!Xe.configSignature))throw new Error("尚未读取楼层配置版本，请重新读取后再自检。");if(_t||!vn(Xe))return;const Ge=Ve&&t.getDeploymentDiagnostic?await t.getDeploymentDiagnostic(Xe.requestId,Xe):await t.runDeploymentDiagnostic(Xe),ot=Ll(Xe,Ge,t.mode);if(vn(Xe)){fn={request:Xe,receipt:Ge};const jt=`${t.mode==="demo"?"演示回执":"设备回执"}：${ot.confirmed} 已确认、${ot.waiting} 待回读、${ot.failed} 失败。`;ot.failed?xt(jt):Yt(jt)}if(I==="floor_test"&&J&&ot.total&&ot.confirmed===ot.total&&t.recordFloorFttPass){if(_t||!vn(Xe))return;const lt=Xe.configSignature,jt=await t.getFloorCurrentSignature?.(J);if(!jt||!lt)throw new Error("尚未读到本次自检的配置版本，请重新读取后再试。");if(_t||!vn(Xe))return;if(lt!==jt)throw new Error("楼层配置已变化，请重新发起全层自检");const It=await t.recordFloorFttPass(J,ot.total,{requestId:Xe.requestId,configSignature:lt});($n($a()).some(Ue=>Ue.id===J)||Re===J)&&(z[J]=It)}}catch(Ge){vn(Xe)&&xt(`未取得有效设备回执。${ia(Ge)}`)}finally{Is=!1,Z()}}}function ui(I){An("device_test",I.id,[I.id],I.floorId)}async function mi(I){const L=K.get(I)??[],ye=Zn($a(),I);if(ye.deferred||ye.blockers.some(J=>!J.includes("FTT"))||!L.length||X[I]?.dirty||L.some(J=>!J.planPoint||!J.physicalInstalled||!J.hardwareBinding||J.connectivity!=="online")){xt("请先完成本层标记、绑定、现场复核、入网与配置同步。"),Z();return}await An("floor_test",I,L.map(J=>J.id),I)}function br(){const I=B.filter(nn),L=[],ye=I.filter(lt=>lt.connectivity==="offline"),J=I.filter(ti),Ve=I.filter(lt=>lt.connectivity==="online"),rt=I.filter(lt=>!lt.planPoint),ft=I.filter(lt=>ie[lt.id]?.proxy).length,Xe=I.filter(lt=>ie[lt.id]?.relay).length,Ge=I.length?Xe/I.length:0;I.length===0?L.push({level:"warn",title:"本层暂无蓝牙 Mesh 无线节点",detail:"可在「设备标记」中新增网关、传感器或照明面板。"}):(ye.length>0&&ye.forEach(lt=>L.push({level:"fail",title:`无线节点不可达：${lt.name}`,detail:"建议核查供电及网关距离，必要时在遮挡拐角处增设中继器。",deviceId:lt.id})),J.length>0&&L.push({level:"warn",title:`尚有 ${J.length} 台无线节点待绑定入网`,detail:`${J.map(lt=>lt.name).join("、")} 尚未完成硬件绑定，无法参与组网同步与心跳探测。`,deviceId:J[0]?.id}),ye.length===0&&J.length===0&&Ve.length>0&&L.push({level:"ok",title:"蓝牙 Mesh 节点全部在线可达",detail:`${Ve.length} 台已绑定无线节点均正常响应心跳。`})),I.length>0&&ft<1?L.push({level:"warn",title:"缺少代理节点（Proxy）",detail:"建议每层至少开启 1–3 个传感器的 Proxy 功能，便于移动端就近入网。"}):ft>0&&L.push({level:"ok",title:`代理节点配置合理（${ft} 个）`,detail:"满足现场移动端多区域快速接入要求。"}),Ge>.25&&I.length>=4&&L.push({level:"warn",title:`中继比例偏高（${Math.round(Ge*100)}%）`,detail:"建议将 Relay 中继控制在总节点 10% 左右，避免广播风暴。"}),rt.length>0&&L.push({level:"warn",title:`尚有 ${rt.length} 台无线节点未完成设备标记`,detail:"请前往「设备标记」补齐平面坐标以便现场施工定位。"}),nt=L;const ot=L.filter(lt=>lt.level!=="ok").length;Yt(`已完成无线蓝牙 Mesh 网络体检（检测 ${I.length} 台节点，在线 ${Ve.length} 台，待处理 ${ot} 项）。`),Z()}function hr(){const I=$a(),L=Ge=>Oa(D,Ge,!0);if(b==="acceptance"){if($n(I).some(st=>ue[st.id])||i.scope.allowedZoneIds?.length){xt("完整交付清单需要完整楼层权限及已核实的本期范围和交付证据。"),Z();return}const Ge=$n(I).filter(st=>!I.deferredFloorIds.has(st.id)),ot=Ge.filter(st=>Le[st.id]&&Le[st.id].state!=="loaded");if(ot.length>0){const st=ot.map(_e=>Le[_e.id]?.message??`${L(_e.id)}：设备读取失败`).join("；");xt(`存在未成功读取设备的楼层，完整交付清单需等全部楼层数据齐全后再导出（${st}）。`),Z();return}const lt=[`[楼层部署汇总 - ${Zi(I)}]`,["楼层","本期范围","底图状态","设备标记","绑定与物理复核","在线入网","边缘同步","自检FTT","当前交付状态","当前有效版本","阻止项"].join(","),...Ge.map(st=>{const _e=Zn(I,st.id),yt=Jl(I,st.id,_e);return[L(st.id),_e.deferred?"本期不纳入（暂缓）":"纳入本期",_e.planAlert?"换图待核对":_e.hasPlan?`已就绪(v${st.plan?.planVersion??1})`:"待传底图",`${_e.placedCount}/${_e.deviceCount}`,`${_e.boundVerifiedCount}/${_e.deviceCount}`,`${_e.onlineCount}/${_e.deviceCount}`,_e.deferred?"本期不纳入":_e.deviceCount===0?"未部署":_e.syncDirty?"待同步":"已同步",_e.deferred?"不适用":_e.deviceCount===0?"未部署":_e.fttRecord?"已通过":"未自检",yt.label,yt.currentVersionTag||"—",_e.blockers.join(" / ")||"无"].map(va).join(",")}),"","[本期设备部署明细]",["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),...Ge.flatMap(st=>(K.get(st.id)??[]).map(_e=>[L(st.id),_e.name,_e.category,ws(_e.logicalZoneId),_e.planPoint?`${Math.round(_e.planPoint.x*100)}%/${Math.round(_e.planPoint.y*100)}%`:"未标记",_e.hardwareBinding?`${_e.hardwareBinding.protocol} ${_e.hardwareBinding.networkAddress}`:"未绑定",_e.physicalInstalled?"已复核":"待复核",ba(_e.connectivity,!!_e.hardwareBinding).label].map(va).join(","))),"","[交付冻结与阶段留档记录]",["版本标签","所属楼层","核验进度","原始动作状态","当前有效性","所属楼层当前有效版本","记录人","签收/退回人","时间","备注"].join(","),...Pe.filter(st=>Ge.some(_e=>_e.id===st.floorId)).map(st=>{const _e=en(I,st),yt=Te[st.id],Et=yt?.signedOffBy?`签收:${yt.signedOffBy}`:yt?.rejectedBy?`退回:${yt.rejectedBy}`:"—";return[st.versionTag,L(st.floorId),`${st.verifiedCount}/${st.deviceCount}`,_e.actionLabel,_e.validityLabel,_e.latestEffectiveVersion,st.frozenBy,Et,st.frozenAt,st.note??""].map(va).join(",")})],jt=new Blob([`\uFEFF${lt.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),It=URL.createObjectURL(jt),Ue=document.createElement("a");Ue.href=It,Ue.download=`pacom-deployment-checklist-${Zi(I).replaceAll(" / ","-")}.csv`,Ue.click(),URL.revokeObjectURL(It);return}const ye=b==="device_list"?El(I):B,J=(b==="device_list"&&q.level!=="floor"?Object.entries(Le):Re&&Le[Re]?[[Re,Le[Re]]]:[]).filter(([,Ge])=>Ge.state!=="loaded");if(J.length>0&&ye.length===0){xt(`当前范围设备列表读取失败或无权查看，无法导出：${J.map(([,Ge])=>Ge.message).filter(Boolean).join("；")}`),Z();return}const Ve=[["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),...ye.map(Ge=>[Oa(D,Ge.floorId,!0),Ge.name,Ge.category,ws(Ge.logicalZoneId),Ge.planPoint?`${Math.round(Ge.planPoint.x*100)}%/${Math.round(Ge.planPoint.y*100)}%`:"未标记",Ge.hardwareBinding?`${Ge.hardwareBinding.protocol} ${Ge.hardwareBinding.networkAddress}`:"未绑定",Ge.physicalInstalled?"已复核":"待复核",ba(Ge.connectivity,!!Ge.hardwareBinding).label].map(va).join(",")),...J.length>0?["","[缺失楼层说明（以下楼层未能成功读取设备，当前导出文件不含其明细）]",["楼层","状态","原因"].join(","),...J.map(([Ge,ot])=>[L(Ge),ot.state==="forbidden"?"无权查看（403）":"读取失败",ot.message??""].map(va).join(","))]:[]],rt=new Blob([`\uFEFF${Ve.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),ft=URL.createObjectURL(rt),Xe=document.createElement("a");Xe.href=ft,Xe.download="pacom-device-list.csv",Xe.click(),URL.revokeObjectURL(ft),J.length>0&&(xt(`已导出已成功读取的设备，但以下楼层缺失并已在文件末尾标注：${J.map(([Ge])=>L(Ge)).join("、")}`),Z())}async function yr(I){const L=D.buildings.find(J=>J.id===I);if(!L||!t.upsertFloor)return 0;if(!i.scope.canEditDeployment||!E(L.id)||L.managedFloorMode!=="whole")throw Error("需拥有完整的楼层清单后才能补齐规划楼层。");const ye=vs(L,ha(L.id));for(const J of ye)await t.upsertFloor({buildingId:L.id,kind:J.kind,level:J.level,name:J.name,expectedBuildingPlan:{aboveFloors:L.aboveFloors,belowFloors:L.belowFloors,hasRoof:L.hasRoof}});return ye.length}function $r(I,L){const ye=en($a(),I,L),J=[`[PACOM Station 单批交付快照 - ${I.versionTag}]`,["版本标签","原始动作状态","当前有效性","所属楼层当前有效版本","所属楼层","底图版本","边缘基线","核验进度","冻结人","冻结时间","签收人","签收时间","退回人","退回原因","备注"].join(","),[I.versionTag,ye.actionLabel,ye.validityLabel,ye.latestEffectiveVersion,L.floorName,L.planVersion>0?`v${L.planVersion}`:"无底图",`v${L.edgeSyncVersion}`,`${I.verifiedCount}/${I.deviceCount}`,I.frozenBy,I.frozenAt,L.signedOffBy??"—",L.signedOffAt??"—",L.rejectedBy??"—",L.rejectReason??"—",L.signOffNote??I.note??""].map(va).join(","),"","[逐设备核验快照]",...L.snapshotSource==="legacy_missing"?[va("说明：历史种子基线不含冻结时刻的原始逐设备明细，不以当前实时设备冒充。")]:[["设备名称","类别","功能区","图上坐标","上游网关","硬件绑定协议与地址","端口/回路","自治参数摘要","物理复核","连通状态"].join(","),...L.devices.map(Xe=>[Xe.name,Xe.category,Xe.zoneLabel,Xe.placed&&Xe.planX!==void 0&&Xe.planY!==void 0?`${Math.round(Xe.planX*100)}%/${Math.round(Xe.planY*100)}%`:Xe.placed?"已标记":"未标记",Xe.gatewayName??"—",Xe.bound?`${(Xe.protocol??"").toUpperCase()} ${Xe.address??""}`:"未绑定",Xe.portOrChannel??"—",Xe.paramsSummary??"默认参数",Xe.physicalInstalled?"已复核":"待复核",ba(Xe.connectivity,Xe.bound).label].map(va).join(","))]],Ve=new Blob([`\uFEFF${J.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),rt=URL.createObjectURL(Ve),ft=document.createElement("a");ft.href=rt,ft.download=`pacom-snapshot-${I.versionTag}.csv`,ft.click(),URL.revokeObjectURL(rt)}function fi(){return q.level==="all-projects"?He.size:Number(He.has(q.projectId))}function wr(){const I=On(Ke,q,i.scope).filter(rs).length,L=fi(),J=(I?`当前范围有 ${I} 条通信降级或断开的通道，打开可查看异常通道。`:"")+(L?`${L} 个项目的通道未能读取。`:""),Ve=(rt,ft,Xe,Ge)=>`
      <button type="button" class="pacom-unified-item" aria-current="${b===rt}" data-dep-nav="${rt}" ${Ge&&Xe?`data-dep-hint="${n(Ge)}"`:""}>
        ${ft?Ce(ft,16):""}
        <span>${Dn[rt].title}</span>
        ${Xe?`<span class="dep-nav-meta" aria-hidden="true"><span class="dep-nav-pip dep-nav-pip--${Xe}"></span></span>`:""}
      </button>`;return`
      <nav class="pacom-unified-rail" aria-label="系统部署菜单" ${un||je?'inert aria-disabled="true"':""}>
        ${Ve("project_config","layers")}
        ${m?"":`<div class="dep-device-menu">
          <div class="dep-device-parent">
            <button type="button" class="pacom-unified-item" data-device-entry aria-current="${b.startsWith("device_")&&!fe}"><span>设备部署</span></button>
            <button type="button" class="dep-menu-disclosure" data-device-disclosure aria-expanded="${fe}" aria-controls="dep-device-children" aria-label="${fe?"收起":"展开"}设备部署子菜单">${Ce("network",16)}${Ce("chevron-down",16)}</button>
          </div>
          <div class="dep-device-children" id="dep-device-children" ${fe?"":"hidden"}>
            ${Ve("device_marking")}
            ${Ve("device_list")}
            ${Ve("device_groups")}
            ${Ve("device_network",void 0,Re&&q.level==="floor"&&Fe.dirty?"warn":void 0,"当前层有未同步的配置变更")}
          </div>
        </div>
        ${Ve("connections","plug",I?"crit":L?"warn":void 0,J)}
        ${Ve("acceptance","clipboard-check")}`}
      </nav>
    `}function vi(I){if(D.projects.length===0)return"";if(b==="project_config"){if($!=="overview")return"";const L=Ga(I,p.spatial,"待后端空间建档接口对接");return I?`<button type="button" class="pacom-btn" data-open-new-proj="1" ${L}>${Ce("plus",16)} 创建项目</button>`:""}if(b.startsWith("device_")&&q.level!=="floor"){const L=b==="device_list"?'<button type="button" class="pacom-btn" data-export-inv>导出当前结果</button>':"";if(b==="device_network")return"";const ye=b==="device_groups",J=$n($a()).length?Ga(I,ye?p.deviceGroups:p.createDevice,"服务暂不支持此操作"):'disabled title="请先添加楼层"';return L+'<button type="button" class="pacom-btn pacom-btn--primary" data-pick-target="'+(ye?"group":"device")+'" '+J+">"+(ye?"+ 新建分组":"+ 新增设备")+"</button>"}if(b==="device_marking")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出标记表</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${Ga(I,p.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if(b==="device_list")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出当前结果</button>
        <button type="button" class="pacom-btn" data-batch-ftt="1" ${!I||B.length===0?`disabled title="${I?Le[Re]?.state!=="loaded"?n(Le[Re]?.message??"设备数据未读取"):"本层暂无设备":"当前角色为只读权限"}"`:""}>全层自检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${Ga(I,p.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if(b==="device_groups")return`<button type="button" class="pacom-btn pacom-btn--primary" data-open-new-group="1" ${Ga(I,p.deviceGroups,"待后端设备分组接口对接")}>+ 新建分组</button>`;if(b==="device_network")return`
        <button type="button" class="pacom-btn" data-run-mesh-check="1">网络体检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-sync-edge="1" ${me.has(Re)?"disabled":Ga(I&&Ka(D,i.scope,Re),p.edgeSync,"待后端边缘同步接口对接")}>${Fe.dirty?"同步至边缘网关 *":"同步至边缘网关"}</button>
      `;if(b==="connections"){const L=Ga(I,p.restartEdge,"待后端边缘维护接口对接");return`
        <div class="dep-more-wrap">
          <button type="button" class="pacom-square-icon-btn" data-toggle-conn-more="1" aria-haspopup="menu" aria-expanded="${ua}" aria-label="更多操作" title="更多操作">${Ce("more-horizontal",16)}</button>
          ${ua?`<div class="dep-more-menu" role="menu">
                   <button type="button" class="dep-more-item dep-more-item--danger" role="menuitem" data-req-restart-edge="1" ${L}>
                     ${Ce("rotate-ccw",14)}
                     <span>重启边缘服务</span>
                   </button>
                 </div>`:""}
        </div>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-conn="1" ${Ga(I,p.manageConnections,"待后端系统接入写入接口对接")}>+ 新增接入通道</button>
      `}return'<button type="button" class="pacom-btn" data-export-inv="1">导出本期清单</button>'}function js(I){return{floor:I,zones:D.zones.filter(L=>L.floorId===I.id),devices:B.filter(L=>L.floorId===I.id),canWrite:L=>!!t.upsertZone&&i.scope.canEditDeployment&&i.scope.allowedFloorIds.includes(I.id)&&(!i.scope.allowedZoneIds?.length||!!(L&&i.scope.allowedZoneIds.includes(L)))}}function gi(I){ut(),aa={title:`删除功能区「${I.name}」`,body:"名称和图上轮廓将一并删除。原归属设备转为未分配，保留图上点位、硬件绑定和安装记录。",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_zone",zoneId:I.id,revision:I.revision??0}},Z()}function bi(I){return!!t.saveFloorManagementBoundary&&i.scope.canEditDeployment&&!i.scope.allowedZoneIds?.length&&i.scope.allowedFloorIds.includes(I)}function $a(){return{session:i,hasFullSpatialInventory:E($==="building"||$==="floor"?pe:void 0,q.level==="all-projects"?void 0:ke),hasProjectMap:!!t.projectMap,canDiagnose:!!t.runDeploymentDiagnostic,canEdit:i.scope.canEditDeployment,isDemoMode:t.mode==="demo",caps:p,tree:D,activeNav:b,projectDrill:$,activeProjectId:ke,activeBuildingId:pe,activeFloorId:Re,floorDevices:b==="device_list"&&q.level!=="floor"?[...K.values()].flat():B,buildingDevicesByFloor:K,floorDeviceLoadState:Le,floorGateReadErrors:ue,lightMarkers:Q,meshRoles:ie,edgeSync:Fe,edgeSyncByFloor:X,deviceParams:F,groups:Ie,floorDocs:$e,connections:Ke,unreadConnectionProjects:fi(),buildingDeliveries:Pe,deliverySnapshotMetaMap:Te,floorCurrentSignatures:O,planChangeAlerts:H,floorFttRecords:z,deferredFloorIds:Se,floorListFilter:pt,floorListSearch:bt,l2MoreOpen:Nt,batchAreaOpen:Qt,batchAreaIncludeBelow:Ia,batchAreaIncludeRoof:qa,floorDetailTab:Tt,editingZoneId:Ut,canvasBrush:Aa,canvasSearch:Ua,canvasNotice:la,deviceFilter:ln,hudPoolOpen:kt,drawerOpen:Rt,drawerTab:ta,selectedId:gt,bindingDraft:St,bindingDraftVersion:gt?h.get(gt)?.version:void 0,editingDeviceMeta:M,placingMode:N,zoom:U,panX:C,panY:V,listSearch:be,inventoryView:W,groupSearch:we,selectedGroupId:Be,listStatusFilter:ge,listCategoryFilter:Ae,topoMode:ze,meshFindings:nt,connViewMode:mt,connSearch:Qe,connStatusFilter:Ft,expandedConnId:ht,selectedTopoConnId:ht,viewScope:q,connMenuOpenId:Wt,copiedEndpointId:Jn,connMoreOpen:ua,acceptanceFilter:ri,progressView:Qn,batchFttResult:da,modalError:Bt,returnTrail:Zt,showNewProjectModal:In,registration:rn,organizationName:o,showEditProjectModal:eo,showNewBuildingModal:jo,bldFormDraft:Ma,editingBuildingId:Va,showNewFloorModal:Eo,floorFormDraft:bs,showBatchModal:cn,batchDropActive:to,pendingBatchUploads:ma,batchBusy:dn,batchCompleted:ao,copyZoneSourceFloorId:oo,copyTargetFloorIds:Fa,showNewDevModal:Lo,groupModal:Gt,connModal:so,connFormDraft:Ln,showFreezeModal:pn,freezeNoteDraft:ys,writingSnapshot:qo.has(io),freezeTargetFloorId:io,snapshotDetailModal:Mt,snapshotRejectOpen:qn,snapshotRejectReason:lo,planSwapReviewFloorId:Ao,confirmDialog:aa,lightboxPlan:_a,sortedBuildingFloors:ha,getZoneLabel:ws}}const hi=new Map;let Ro;const Sr=Wc(e);function xr(I){const L=Lt;if(L.deletion&&(Mn(),I.querySelector("[data-retry-object-inventory]").onclick=()=>{Es()}),rn&&I.matches("[data-create-project],[data-save-project]")){jn=new AbortController;const Ge=()=>L===Lt&&!_t&&e.isConnected,ot=()=>Ge()&&!L.saving&&(i.scope.canEditDeployment||!!L.project&&!!i.scope.projectProfileWriteIds?.includes(L.project.id)),lt=L.project;if(I.matches("[data-save-project]")&&(!lt||I.dataset.saveProject!==lt.id))return;Rc(I,rn,!i.scope.canEditDeployment&&lt&&i.scope.projectProfileWriteIds?.includes(lt.id)?void 0:t.projectMap,lt?{kind:"edit",project:lt,save:async jt=>{if(!ot()||!t.updateProject||!i.scope.allowedProjectIds.includes(lt.id))throw Error("当前账号无法修改此项目。");L.saving=!0;try{await t.updateProject(lt.id,jt)}finally{L.saving=!1,Ge()&&Mn()}if(Ge()){ut(),$t=`已保存项目「${jt.name??lt.name}」信息。`;try{await Ht(void 0,void 0,!0)}catch{na="已保存。页面加载失败，请刷新后继续。",Z()}}}}:{kind:"create",save:async jt=>{if(!ot()||!t.createProject)throw Error("当前账号无法创建项目。");L.saving=!0;let It;try{It=await t.createProject(jt)}finally{L.saving=!1}Ge()&&(ut(),await Do(It))}},jn.signal);return}const ye=I.matches("[data-create-bld]"),J=L.building,Ve=()=>i.scope.canEditDeployment&&(ye?!!t.createBuildingWithFloors&&i.scope.allowedProjectIds.includes(I.dataset.createBld??""):!!t.updateBuilding&&!!J&&i.scope.allowedBuildingIds.includes(J.id));jn=new AbortController,Ml(I,jn.signal),ye&&Gc(I);const rt=()=>{const Ge=I.querySelector('button[type="submit"]'),ot=rd(I,Ma?.imageUrl);Ma=ot;const lt=!ye&&J?nl(ot,J):null,jt=ye?!!ot.name.trim()&&ds(ot).ok:!!lt&&Object.keys(lt).length>0,It=I.querySelector("[data-plan-impact]"),Ue=lt&&J?Cr(J,lt,D.floors,E(J.id)):"";It&&(It.textContent=Ue,It.hidden=!Ue),Ge.disabled=!Ve()||L.saving||L.readingImage||!jt||!!Ue||I.matches(":invalid")};I.addEventListener("input",rt),I.addEventListener("change",rt),rt(),L.saving&&ft();function ft(){I.setAttribute("aria-busy","true"),I.querySelectorAll("input,button,select,textarea").forEach(Ge=>{Ge.disabled=!0})}const Xe=I.querySelector("[data-object-image]");I.querySelector("[data-remove-photo]").onclick=()=>{!Ve()||L.saving||(L.imageSequence++,L.readingImage=!1,Ma&&(Ma.imageUrl=void 0),Z(),e.querySelector('[data-object-image="building"]')?.focus({preventScroll:!0}))},Al(I,()=>!Ve()||L.saving,async Ge=>{if(!Ge||!Ve()||L.saving)return;const ot=++L.imageSequence;L.readingImage=!0,Xe.value="",Xe.focus({preventScroll:!0}),Bt="",I.querySelector("[data-object-error]").textContent="",rt();try{if(!["image/jpeg","image/png","image/webp"].includes(Ge.type))throw Error("请选择 JPG、PNG 或 WebP 图片。");const lt=await es(Ge,1200,.84);if(L!==Lt||ot!==L.imageSequence||!e.isConnected)return;Ma&&(Ma.imageUrl=lt)}catch(lt){if(L!==Lt||ot!==L.imageSequence)return;Bt=ia(lt)}finally{L===Lt&&ot===L.imageSequence&&e.isConnected&&(L.readingImage=!1,Z())}}),I.addEventListener("submit",async Ge=>{if(Ge.preventDefault(),L!==Lt||L.saving||L.readingImage||!Ve()||(rt(),I.querySelector('button[type="submit"]').disabled||!I.reportValidity()))return;const ot=Ma;L.saving=!0,ft();let lt,jt;try{if(ot&&ye){const It=ds(ot);if(!It.ok||!ot.floorMode)throw new Error("请检查楼层范围。");const Ue={projectId:I.dataset.createBld,name:ot.name.trim(),managedFloorMode:ot.floorMode,aboveFloors:It.aboveFloors,belowFloors:It.belowFloors,hasRoof:It.hasRoof,areaSqm:ot.area?Number(ot.area):null,imageUrl:ot.imageUrl,floors:It.floors.map(Et=>({...Et,areaSqm:Et.kind==="above"&&ot.stdFloorArea?Number(ot.stdFloorArea):null}))},st=JSON.stringify(Ue);L.createRequest?.key!==st&&(L.createRequest={key:st,id:crypto.randomUUID()});const _e=await t.createBuildingWithFloors({...Ue,requestId:L.createRequest.id});if(L!==Lt||!e.isConnected)return;ro(),pe=_e.building.id;const yt=_e.floors.length===1?_e.floors[0]:void 0;Re=yt?.id??"",$=yt?"floor":"building",Tt="zones",pt="all",bt="",lt={selector:"[data-project-location-current]"},jt=yt?`已创建「${_e.building.name}」，请上传 ${yt.name} 底图。`:`已创建「${_e.building.name}」及 ${_e.floors.length} 个楼层。`}else{const It=nl(ot,J);await t.updateBuilding(J.id,It),jt=`已保存楼宇「${ot.name.trim()}」参数。`}}catch(It){L===Lt&&e.isConnected&&(L.saving=!1,Bt=ia(It),Z());return}if(!(L!==Lt||!e.isConnected)){L.saving=!1,ut(),$t=jt,lt&&(At=lt);try{await Ht(void 0,void 0,!0)}catch{na="已保存。页面加载失败，请刷新后继续。",Z()}}})}function Z(){if(ss(e,Z)||ae&&te.deferWhileComposing(Z)||_t||Lt.saving&&rn&&e.querySelector("form.reg-form"))return;le?.(),le=void 0,G?.(),G=void 0,Co?.(),jn?.abort();const I=Sr();Ro?.(),b!==qe&&b.startsWith("device_")&&(fe=!0),qe=b,ci(),v.close();const L=$a(),{canEdit:ye}=L,J=i.scope.activeOverrides.find(yt=>yt.module==="deployment"&&yt.status==="active"),Ve=J?`<div class="pacom-banner pacom-banner--ok">
          <div class="pacom-banner-text">
            <span class="pacom-banner-title">临时提权生效中（系统部署 ｜ ${J.durationHours}h）</span>
            <span class="pacom-banner-sub">审批人：${n(J.approvedBy)} ｜ 到期自动收回：${n(J.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${n(J.reason)}</span>
          </div>
        </div>`:"",rt=Dn[b],ft=!!D.projects.length&&q.level!=="floor"&&["device_marking","device_groups","device_network"].includes(b),Xe=b==="device_marking"&&!ft,Ge=D.projects.length?Si():"",ot=de?.nav===b&&de.key===ca(q),lt=fn?.request,jt=lt&&vn(lt)?fn:void 0,It=jt?.request.kind==="connection_probe"?[jt.request.objectId]:jt?.request.deviceIds??[],Ue=jt?`<details class="dep-receipts"><summary><span role="heading" aria-level="3">逐对象回执</span>（${jt.receipt.results.length} / ${It.length}）</summary>
      ${It.map(yt=>{const Et=jt.receipt.results.find(ea=>ea.targetId===yt),wa=B.find(ea=>ea.id===yt)?.name??Ke.find(ea=>ea.id===yt)?.name??yt;return`<p>${n(wa)} · ${Et?{queued:"已排队",confirmed:"已确认",failed:"失败"}[Et.status]:"待回读"} ${Et?`<time>${n(Et.recordedAt)}</time> ${n(Et.message??"")}`:""}</p>`}).join("")}<button type="button" class="pacom-btn" data-refresh-diagnostic>刷新回执</button></details>`:"",st=(na?`<div class="pacom-alert-banner" style="display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">
           <span>${n(na)}</span>
           ${Ha?`<button type="button" class="pacom-btn pacom-btn--sm" data-dep-nav="${Ha.nav}">${n(Ha.label)}</button>`:""}
         </div>`:"")+Ue,_e=En?{dialogs:Bc(L,En),evidenceDock:""}:Kc(L);if(La(e,"deployment",{scrollContext:[b,q,$,ke,pe,Re,W,mt,Qn],menu:wr(),status:!ye&&!i.scope.projectProfileWriteIds?.includes(ke)?'<span class="pacom-badge pacom-badge--warning">只读</span>':J?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"",dock:_e.evidenceDock,dialogs:_e.dialogs,body:`
          ${je?`<section class="pacom-unified-main"><div class="pacom-unified-inner"><h2 class="pacom-unified-title dep-project-title">项目配置</h2>
                <p role="status">已创建「${n(je.name)}」，${n(Y)}</p>
                <button type="button" class="pacom-btn" data-reload-created ${Oe?"disabled":""}>重新读取项目</button>
                <button type="button" class="pacom-btn pacom-btn--ghost" data-return-projects ${Oe?"disabled":""}>返回可访问项目</button></div></section>`:un?`<section class="pacom-unified-main"><div class="pacom-unified-inner">
                  <h2 class="pacom-unified-title dep-project-title">项目配置</h2>
                  <p role="status">${un.kind==="project"?"项目":"楼宇"}已删除。空间清单加载失败，请重新加载。</p>
                  <div><button type="button" class="pacom-btn" data-reload-after-deletion>重新加载空间清单</button></div>
                </div></section>`:ot?`<section class="pacom-unified-main"><div class="pacom-unified-inner"><h2 class="pacom-unified-title${b==="project_config"?" dep-project-title":""}">${rt.title}</h2>
                  ${Ge}<p role="status">正在读取所选范围…</p></div></section>`:Xe?`<div class="pacom-unified-main--canvas">
                  <div class="dep-canvas-topbar">
                    <div class="pacom-unified-head-copy">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <h2 class="pacom-unified-title">${rt.title}</h2>
                        ${Zt?`<button type="button" class="dep-return-pill" data-return-trail="1">${Ce("arrow-left",14)}<span>返回${n(Zt.label)}</span></button>`:""}
                      </div>
                      ${b==="project_config"&&!D.projects.length?"":`<p class="pacom-unified-subtitle">${rt.subtitle}</p>`}
                    </div>
                    <div class="pacom-unified-head-actions">
                      ${vi(ye)}
                    </div>
                  </div>
                  ${Ge}
                  ${Ve}
                  ${st}
                  ${ed(L)}
                </div>`:`
              <div class="pacom-unified-main">
                <div class="pacom-unified-inner">
                  <div class="pacom-unified-head pacom-unified-head--split">
                          <div class="pacom-unified-head-copy">
                            <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                              <h2 class="pacom-unified-title${b==="project_config"?" dep-project-title":""}" ${b==="project_config"?'tabindex="-1" data-project-config-heading':""}>${rt.title}</h2>
                              ${Zt?`<button type="button" class="dep-return-pill" data-return-trail="1">${Ce("arrow-left",14)}<span>返回${n(Zt.label)}</span></button>`:""}
                            </div>
                            ${b==="project_config"&&!D.projects.length?"":`<p class="pacom-unified-subtitle">${rt.subtitle}</p>`}
                          </div>
                          <div class="pacom-unified-head-actions">
                            ${vi(ye)}
                          </div>
                        </div>
                  ${Ge}
                  ${Ve}
                  ${$t?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${n($t)}</span></div>`:""}
                  ${st}
                  ${ft?Pc(L,tt):b==="project_config"?sd(L,yt=>f.render(yt,bi(yt.id)),yt=>c.render(js(yt)),ne.get(ca(q))?.mode):b==="device_list"?td(L):b==="device_groups"?ad(L):b==="device_network"?nd(L):b==="connections"?Vc(L):Hc(L)}
                </div>
              </div>`}
      `}),Ir(),v.bind(e),I(),At){const{selector:yt,scrollTop:Et}=At;At=void 0;const wa=e.querySelector("#deployment-content");wa&&Et!==void 0&&(wa.scrollTop=Et),(e.querySelector(yt)??e.querySelector("[data-project-location-current]"))?.focus({preventScroll:Et!==void 0})}}function yi(I,L){const ye=I==="project"?!!t.deleteProject:!!t.deleteBuilding;Lt.deletion=el(I,L,re,i.scope,ye,K,Le)}function Mn(){const I=e.querySelector(".dep-object-danger"),L=Lt.deleteIssue??Lt.deletion?.status();if(!I||!L)return;const ye=I.querySelector("[data-delete-reason]"),J=I.querySelector("[data-retry-object-inventory]"),Ve=I.querySelector("[data-delete-proj], [data-delete-building]");J===document.activeElement&&L.state!=="retry"&&ye.focus({preventScroll:!0}),J.hidden=L.state!=="retry",J.disabled=Lt.saving,Ve.disabled=Lt.saving||L.state!=="ready",ye.textContent=L.reason||"删除后将同时移除所属空间配置，无法撤销。"}async function Es(){const I=Lt;if(!I.deletion||I.saving||I.deleteIssue&&I.deleteIssue.state!=="retry")return;const L=()=>Lt===I&&e.isConnected;if(I.deleteIssue){const{kind:J,id:Ve}=I.deletion;I.deleteIssue={state:"checking",reason:"正在重新核对权限和楼层清单…"},Mn();try{const[rt,ft]=await Promise.all([t.getSession(),t.getSpatialTree()]);if(!L())return;if(!rt)throw new Error("无权继续删除，请重新登录。");I.deletion=el(J,Ve,ft,rt.scope,!0,new Map,{}),I.deleteIssue=void 0}catch(rt){L()&&$i(I,rt);return}}const ye=I.deletion.readMissing(J=>t.getFloorDevices(J),L);Mn(),await ye,L()&&Mn()}function $i(I,L){const{status:ye,detail:J}=ga(L);I.deleteIssue={state:ye==="forbidden"?"blocked":"retry",reason:J||"删除未获确认，请重新核查。"},Mn()}function Bo(I,L){const ye=Lt.deletion;if(!i.scope.canEditDeployment||!ye||ye.id!==L||ye.kind!==I)return"无法核实该对象的删除权限。";const J=Lt.deleteIssue??ye.status();return J.state==="ready"?"":J.reason}async function kr(I){if(Lt.saving)return;const L=Lt,ye=I.kind==="delete_project"||I.kind==="delete_building";if(ye){L.saving=!0;const J=e.querySelector("[data-confirm-dialog-ok]");J&&(J.disabled=!0)}try{if(I.kind==="delete_project"){const J=D.projects.find(ft=>ft.id===I.projectId);if(!J||!t.deleteProject)throw new Error("当前对象不可删除。");const Ve=Bo("project",J.id);if(Ve)throw new Error(Ve);const rt=D.projects.indexOf(J);if(await t.deleteProject(J.id),L!==Lt||!e.isConnected)return;L.saving=!1,ut(),$="overview",$t=`已删除项目「${J?.name??I.projectId}」。`,await xs({kind:"project",index:rt})}else if(I.kind==="delete_building"){const J=D.buildings.find(ft=>ft.id===I.buildingId);if(!J||!t.deleteBuilding)throw new Error("当前对象不可删除。");const Ve=Bo("building",J.id);if(Ve)throw new Error(Ve);const rt=D.buildings.filter(ft=>ft.projectId===J.projectId).indexOf(J);if(await t.deleteBuilding(J.id),L!==Lt||!e.isConnected)return;L.saving=!1,ut(),$="overview",$t=`已删除楼宇「${J?.name??I.buildingId}」。`,await xs({kind:"building",index:rt})}else if(I.kind==="delete_floor"){const J=D.floors.find(Ge=>Ge.id===I.floorId),Ve=t.deleteFloor?.bind(t),rt=ts(I.floorId,D,i.scope,!!Ve,K.get(I.floorId),Le[I.floorId]);if(rt||!Ve)throw new Error(rt||"无法删除楼层。");const ft=await t.getFloorDevices(I.floorId),Xe=ts(I.floorId,D,i.scope,!0,ft,{state:"loaded"});if(Xe)throw new Error(Xe);if(_t||Re!==I.floorId)return;await Ve(I.floorId),ut(),$="building",$t=`已删除楼层「${J?.name??I.floorId}」。`,await Ht()}else if(I.kind==="clear_floor_plan"){const J=D.floors.find(Ve=>Ve.id===I.floorId);J&&await t.upsertFloor?.({id:J.id,buildingId:J.buildingId,kind:J.kind,level:J.level,name:J.name,areaSqm:J.areaSqm,expectedPlanVersion:J.plan?.planVersion??0,planImageUrl:null}),ut(),$t=`已清空「${J?.name??""}」平面底图。`,await Ht()}else if(I.kind==="delete_zone"){const J=D.zones.find(Ve=>Ve.id===I.zoneId);await t.deleteZone?.(I.zoneId,I.revision),J&&c.removed(J.floorId,J.id),Ut===I.zoneId&&(Ut=null),At={selector:"[data-zone-choice]"},ut(),$t=`已删除功能区「${J?.name??""}」。`,await Ht()}else if(I.kind==="delete_doc"){const J=$e.find(Ve=>Ve.id===I.docId);await t.deleteFloorDoc?.(I.docId),ut(),$t=`已移除工程资料「${J?.name??""}」。`,await Ct(),Z()}else if(I.kind==="delete_device"){const J=B.find(Ve=>Ve.id===I.deviceId);await t.deleteDeploymentDevice?.(I.deviceId),gt===I.deviceId&&(gt=null,Rt=!1,M=!1,St=null),ut(),$t=`已删除设备「${J?.name??""}」（关联分组与灯点已同步清理）。`,await ja(),await Ct(),Z()}else if(I.kind==="delete_group"){const J=Ie.find(Ve=>Ve.id===I.groupId);await t.deleteDeviceGroup?.(I.groupId),ut(),$t=`已删除设备分组「${J?.name??""}」。`,await Ct(),Z()}else if(I.kind==="delete_connection"){const J=Ke.find(Ve=>Ve.id===I.connectionId);await t.deleteConnection?.(I.connectionId),ut(),$t=`已删除接入通道「${J?.name??""}」。`,await mn(),Z()}else I.kind==="restart_edge"&&(await t.restartEdgeService?.(I.projectId),ut(),$t="已下发「重启边缘服务」指令，边缘网关将在 5 秒内平滑重连。",Z())}catch(J){if(ye&&L===Lt&&e.isConnected){L.saving=!1,aa=null,$i(L,J),Z(),(e.querySelector("[data-retry-object-inventory]:not([hidden])")??e.querySelector("[data-delete-reason]"))?.focus();return}if(ye)return;ut(),xt(J),Z()}}let Ls="binding";function wi(){if(Rt=!1,N=!1,M=!1,Z(),!gt)return;const I=CSS.escape(gt);(b==="device_list"?e.querySelector(Ls==="binding"?`[data-view-binding="${I}"]`:`[data-object-actions="dep-device-${I}"]`):e.querySelector(`button.pacom-pin[data-pick-dev="${I}"]`)??e.querySelector("[data-toggle-hud-pool]"))?.focus({preventScroll:!0})}function Si(){return te.render({tree:D,session:i,scope:q,maxGranularity:Dn[b].granularity,isOpen:ae,placement:"content"})}function xi(I){te.bind(I,{onToggle:()=>{const L=e.querySelector('[data-role="global-space-wrap"]');if(!L)return;ae=!ae;const ye=document.createRange().createContextualFragment(Si()),J=ye.firstElementChild;L.replaceWith(ye),xi(J),J.querySelector(ae?"[data-global-space-search]":".pacom-path-trigger")?.focus({preventScroll:!0})},onDismiss:()=>{ae=!1},onPick:async L=>{Mt&&ut();const ye=Wa(D,L,ke);if(ae=!1,b==="project_config"&&ca(q)===ca(ye))return;$t="",na="",b==="project_config"&&(ro(),Nt=!1,(ye.level!=="floor"||ye.floorId!==Re)&&(Ut=null),(ye.level!=="building"&&ye.level!=="floor"||ye.buildingId!==pe)&&(pt="all",bt="")),(b==="connections"||b==="acceptance"||ye.level==="project"||ye.level==="all-projects")&&(R=ye),b==="connections"&&(Ft="all",Qe="",ht=null,Wt=null),b==="project_config"&&ye.level==="all-projects"&&ke&&(At={selector:`[data-global-space-pick="project:${CSS.escape(ke)}"].dep-project-card`,scrollTop:Pt.get("all")}),q=ye,ke=ye.level==="all-projects"?"":ye.projectId,ye.level==="floor"?ya(ye.floorId):(pe=ye.level==="building"?ye.buildingId:"",Re="",gt=null,Rt=!1,N=!1),b==="project_config"&&($=ye.level==="floor"||ye.level==="building"?ye.level:"overview",Tt="zones"),Zt=null;const J=de={nav:b,key:ca(ye)};Z();try{await Promise.all([ja(),mn(),Ct()])}catch(rt){!_t&&de===J&&b===J.nav&&ca(q)===J.key&&xt(rt)}if(de!==J||(de=void 0,_t||b!==J.nav||ca(q)!==J.key))return;const Ve=document.activeElement?.matches("button.pacom-path-trigger")&&e.contains(document.activeElement);Z(),Ve&&e.querySelector("button.pacom-path-trigger")?.focus({preventScroll:!0})}})}function Ir(){const I=e.querySelector("[data-object-directory]");if(I){const l=ca(q),d=ne.get(l)??{mode:"cards",query:"",sort:"default"};ne.set(l,d),le=yc(I,d,D.projects,ci,t.projectMap),oe&&d.selectedId&&!At&&(At={selector:`[data-directory-entry="${CSS.escape(d.selectedId)}"]:not([hidden]) .dep-project-card`,scrollTop:d.scrollTop}),oe=!1}const L=e.querySelector("[data-return-whole]");L&&(L.onclick=()=>ot("building",!0));const ye=e.querySelector(".dep-building-photo");ye&&(ye.open=Kt===pe,ye.ontoggle=()=>{ye.isConnected&&(Kt=ye.open?pe:void 0)});const J=e.querySelector("[data-recorded-map]"),Ve=J&&D.projects.find(l=>l.id===ke);J&&Ve&&t.projectMap&&(G=gc(J,Ve,t.projectMap)),e.querySelector("[data-reload-created]")?.addEventListener("click",()=>{je&&Do(je)}),e.querySelector("[data-return-projects]")?.addEventListener("click",()=>{je&&Do(je,!0)}),e.querySelector("[data-reload-after-deletion]")?.addEventListener("click",l=>{un&&(l.currentTarget.disabled=!0,xs(un))}),e.querySelectorAll(".dep-action-popover").forEach(l=>{l.addEventListener("toggle",()=>{if(!l.matches(":popover-open"))return;const d=e.querySelector(`[popovertarget="${CSS.escape(l.id)}"]`);if(d){if(!CSS.supports("position-area","bottom span-left")){const S=d.getBoundingClientRect();l.style.left=Math.max(8,Math.min(S.right-l.offsetWidth,innerWidth-l.offsetWidth-8))+"px",l.style.top=(S.bottom+l.offsetHeight+8<innerHeight?S.bottom+4:Math.max(8,S.top-l.offsetHeight-4))+"px"}l.querySelector("button:not(:disabled)")?.focus({preventScroll:!0})}})});const rt=pe,ft=hi.get(rt)??{floorZoom:1,detail:!0};if(hi.set(rt,ft),Ro=Nc(e,ft),e.querySelector("[data-refresh-diagnostic]")?.addEventListener("click",()=>{if(fn){const l=fn.request;An(l.kind,l.objectId,l.deviceIds,l.floorId,!0)}}),b==="project_config"&&$==="floor"){const l=D.floors.find(d=>d.id===Re&&d.buildingId===pe);l&&f.bind(e,l,bi(l.id),async d=>{if(!t.saveFloorManagementBoundary||d.floorId!==Re||b!=="project_config")throw new Error("请返回原楼层后再保存管理范围。");const S=await t.saveFloorManagementBoundary(d);return D={...D,floors:D.floors.map(A=>A.id===S.id?S:A)},b==="project_config"&&$==="floor"&&Re===S.id&&Z(),S}),l&&c.bind(e,js(l),{save:d=>{if(!t.upsertZone||b!=="project_config"||$!=="floor"||Re!==d.floorId)throw new Error("请返回原楼层后保存功能区。");return t.upsertZone(d)},saved:d=>{D={...D,zones:D.zones.some(S=>S.id===d.id)?D.zones.map(S=>S.id===d.id?d:S):[...D.zones,d]},b==="project_config"&&$==="floor"&&Re===d.floorId&&(Yt(`已保存「${d.name}」的功能区轮廓。`),Z(),e.querySelector("[data-zone-choice]")?.focus())},remove:gi,reload:Ht})}xi(e);const Xe=e.querySelector("[data-device-disclosure]");function Ge(l){fe=l,e.querySelector("[data-device-entry]")?.setAttribute("aria-current",String(b.startsWith("device_")&&!l));const d=e.querySelector("#dep-device-children");d&&(d.hidden=!l),Xe?.setAttribute("aria-expanded",String(l)),Xe?.setAttribute("aria-label",l?"收起设备部署子菜单":"展开设备部署子菜单")}Xe?.addEventListener("click",()=>Ge(!fe)),e.querySelector("[data-device-entry]")?.addEventListener("click",()=>{Ge(!0);const l=b.startsWith("device_")?b:"device_marking",d=e.querySelector(`.pacom-unified-rail [data-dep-nav="${l}"]`);l===b?d?.focus():d?.click()}),e.querySelector("[data-pick-target]")?.addEventListener("click",l=>{ut(),En=l.currentTarget.dataset.pickTarget==="group"?"group":"device",Z()}),e.querySelector("[data-target-floor-form]")?.addEventListener("submit",async l=>{l.preventDefault();const d=En,S=String(new FormData(l.currentTarget).get("target")??"");if(!d||!i.scope.canEditDeployment||!$n($a()).some(he=>he.id===S))return;const A=q;ut(),ya(S),Zt={nav:b,label:Dn[b].title,scope:A,floorId:S},await Ct(),Z(),e.querySelector(d==="group"?"[data-open-new-group]":"[data-open-new-dev]")?.click()}),e.querySelectorAll("[data-deploy-floor]").forEach(l=>{l.onclick=async()=>{const d=l.dataset.deployFloor,S=q;D.floors.some(A=>A.id===d)&&(ya(d),Zt={nav:b,label:"楼层列表",scope:S,floorId:d},await Ct(),Z(),e.querySelector("[data-return-trail]")?.focus({preventScroll:!0}))}}),e.querySelectorAll("[data-dep-nav]").forEach(l=>{l.addEventListener("click",async()=>{const d=l.dataset.depNav??"project_config",S=!!l.closest(".pacom-unified-rail"),A=d==="connections"&&S;if(!(b===d&&S&&!A)){if(A&&(R=q,Ft=On(Ke,q,i.scope).some(rs)?"attention":"all",Qe="",ht=null),d.startsWith("device_")&&(fe=!0),ro(),Mt&&ut(),b=d,Rt=!1,N=!1,ua=!1,Wt=null,Nt=!1,Zt=null,$t="",la="",na="",Ha=null,d==="project_config"){pi(Jt),await Ht();return}if((d==="acceptance"||d==="connections")&&(q.level==="all-projects"?R=q:(R.level==="all-projects"||R.projectId!==ke)&&(R=Wa(D,void 0,ke)),q=R),q.level==="floor"?ya(q.floorId):(Re="",pe=q.level==="building"?q.buildingId:"",gt=null),Fo(),await Promise.all([ja(),mn()]),await Ct(),Z(),S){const he=A&&Ft==="attention"?"[data-conn-status-filter]":`.pacom-unified-rail [data-dep-nav="${d}"]`;e.querySelector(he)?.focus({preventScroll:!0})}}})}),e.querySelector("[data-return-trail]")?.addEventListener("click",async()=>{if(!Zt)return;const{nav:l,projectOrigin:d,scope:S,deviceId:A,floorId:he}=Zt;if(S&&(q=Wa(D,S,ke),(l==="connections"||l==="acceptance")&&(R=q),Re=q.level==="floor"?q.floorId:"",pe=q.level==="floor"||q.level==="building"?q.buildingId:"",q.level!=="all-projects"&&(ke=q.projectId),Rt=!1,gt=null),Zt=null,b=l,$t="",la="",na="",l==="project_config"){pi(d),await Ht();return}await ja(),l==="connections"&&await mn(),await Ct(),Z(),he&&e.querySelector(`[data-deploy-floor="${CSS.escape(he)}"], [data-matrix-floor="${CSS.escape(he)}"]`)?.focus(),A&&e.querySelector(`[data-open-scoped-device="${CSS.escape(A)}"], [data-topo-jump="${CSS.escape(A)}"], [data-matrix-device="${CSS.escape(A)}"]`)?.focus(),gt&&e.querySelector(`[data-topo-jump="${CSS.escape(gt)}"]`)?.focus({preventScroll:!0})}),e.querySelector("[data-dismiss-canvas-notice]")?.addEventListener("click",()=>{la="",Z()}),e.querySelector("[data-toggle-l2-more]")?.addEventListener("click",l=>{l.stopPropagation(),Nt=!Nt,Z()}),e.querySelector("[data-batch-fill-area]")?.addEventListener("click",()=>{Nt=!1,Qt=!Qt,Z()}),e.querySelectorAll("[data-batch-area-opt]").forEach(l=>{l.addEventListener("change",()=>{l.dataset.batchAreaOpt==="below"&&(Ia=l.checked),l.dataset.batchAreaOpt==="roof"&&(qa=l.checked),Z()})}),e.querySelector("[data-close-batch-area]")?.addEventListener("click",()=>{Qt=!1,Z()}),e.querySelector("[data-apply-batch-area]")?.addEventListener("submit",async l=>{l.preventDefault();const d=l.currentTarget,S=d.dataset.applyBatchArea,A=Number(new FormData(d).get("batchStdArea")??0);if(!Number.isFinite(A)||A<=0)return;const he=ha(S).filter(Me=>Me.areaSqm?!1:Me.kind==="above"?!0:Me.kind==="below"?Ia:Me.kind==="roof"?qa:!1);if(he.length===0){xt("当前勾选范围内没有空缺面积的楼层。"),Z();return}try{for(const Me of he)await t.upsertFloor?.({id:Me.id,buildingId:Me.buildingId,kind:Me.kind,level:Me.level,name:Me.name,areaSqm:A});Qt=!1,Yt(`已为 ${he.length} 个楼层（${he.map(Me=>Me.name).slice(0,4).join("、")}${he.length>4?" 等":""}）批量填入面积 ${A} m²。`),await Ht()}catch(Me){xt(Me),Z()}}),e.querySelectorAll("[data-drill-building]").forEach(l=>{const d=async()=>{const S=l.dataset.drillBuilding;if(!S)return;const A=D.buildings.find(he=>he.id===S);A&&(ro(),ke=A.projectId,pe=A.id,Re="",gt=null,Rt=!1,N=!1,Nt=!1,pt="all",bt="",$="building",At={selector:"[data-project-location-current]",scrollTop:Pt.get(A.id)},Fo(),await ja(),await Ct(),Z())};l.addEventListener("click",S=>{const A=S.target?.closest("button, label, input");A&&A!==l||d()}),l.addEventListener("keydown",S=>{!(l instanceof HTMLButtonElement)&&(S.key==="Enter"||S.key===" ")&&S.target===l&&(S.preventDefault(),d())})});function ot(l,d=!1){d?(Kt=pe,At={selector:".dep-building-photo summary",scrollTop:0}):(Kt=void 0,At=l==="building"?{selector:`[data-drill-floor-btn="${CSS.escape(Re)}"]`,scrollTop:Pt.get(pe)}:{selector:`[data-drill-building="${CSS.escape(pe)}"]`,scrollTop:Pt.get(ke)}),$=l,Fo(),Ut=null,Nt=!1,$t="",na="",Ha=null,Z()}e.querySelectorAll("[data-proj-drill]").forEach(l=>{l.onclick=()=>ot(l.dataset.projDrill??"overview")});const lt=async l=>{D.floors.some(d=>d.id===l&&d.buildingId===pe)&&(ro(),ya(l),$="floor",At={selector:"[data-rail-pick][aria-pressed=true]"},await Ct(),Z())};e.querySelectorAll("[data-drill-floor]").forEach(l=>{l.addEventListener("click",d=>{if(d.target?.closest("button, label, input, [data-stop-row]"))return;const S=l.dataset.drillFloor;S&&lt(S)})}),e.querySelectorAll("[data-drill-floor-btn]").forEach(l=>{l.addEventListener("click",d=>{d.stopPropagation();const S=l.dataset.drillFloorBtn;S&&lt(S).then(()=>{l.hasAttribute("data-rail-pick")&&e.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0})})})}),e.querySelectorAll("[data-floor-list-filter]").forEach(l=>{l.addEventListener("click",()=>{pt=l.dataset.floorListFilter??"all",Z()})}),Pa(e.querySelector("[data-floor-list-search]"),l=>{bt=l.currentTarget.value,Z();const d=e.querySelector("[data-floor-list-search]");d&&(d.focus(),d.setSelectionRange(bt.length,bt.length))}),e.querySelectorAll("[data-floor-detail-tab]").forEach(l=>{l.addEventListener("click",()=>{Tt=l.dataset.floorDetailTab??"zones",Z()})}),e.querySelectorAll("[data-jump-floor-marking]").forEach(l=>{l.addEventListener("click",async d=>{d.stopPropagation();const S=l.dataset.jumpFloorMarking,A=D.floors.find(he=>he.id===S&&he.buildingId===pe);A&&(Zt={nav:"project_config",label:`${A.name} 配置`,projectOrigin:{level:"floor",projectId:ke,buildingId:pe,floorId:A.id}},ya(A.id),b="device_marking",await Ct(),Z())})}),e.querySelector("[data-jump-floor-config]")?.addEventListener("click",async l=>{const d=l.currentTarget.dataset.jumpFloorConfig;d&&ya(d),b="project_config",$=d?"floor":"overview",Zt=null,await Ct(),Z()}),e.querySelectorAll("dialog").forEach(l=>{l.addEventListener("cancel",d=>{d.target===l&&(d.preventDefault(),!Lt.saving&&(_a?_a=null:Mo(),Z()))})}),e.querySelectorAll("[data-close-modals]").forEach(l=>{l.addEventListener("click",()=>{Lt.saving||(Mo(),Z())})}),e.querySelectorAll("[data-modal-scrim]").forEach(l=>{l.addEventListener("click",d=>{d.target===l&&!Lt.saving&&(Mo(),Z())})}),e.querySelector("[data-confirm-dialog-ok]")?.addEventListener("click",()=>{aa&&kr(aa.action)}),e.querySelectorAll("[data-open-new-proj]").forEach(l=>{l.addEventListener("click",()=>{ut(),In=!0,rn=_s(),l.focus({preventScroll:!0}),Z()})});const jt=ke;e.querySelector("[data-open-edit-proj]")?.addEventListener("click",()=>{if(ke!==jt)return;ut();const l=D.projects.find(d=>d.id===jt);!l||!t.updateProject||!i.scope.allowedProjectIds.includes(l.id)||!i.scope.canEditDeployment&&!i.scope.projectProfileWriteIds?.includes(l.id)||(Lt.project=l,rn=_s(l),eo=!0,i.scope.canEditDeployment&&yi("project",ke),Z(),Lt.deletion&&Es())}),e.querySelectorAll("[data-open-new-bld]").forEach(l=>{l.addEventListener("click",()=>{ke!==jt||!i.scope.canEditDeployment||!p.createBuilding||!D.projects.some(d=>d.id===jt)||(ut(),jo=!0,Z())})}),e.querySelectorAll("[data-edit-building]").forEach(l=>{l.addEventListener("click",d=>{d.stopPropagation(),Nt=!1,ut(),Va=l.dataset.editBuilding??null,Lt.building=D.buildings.find(S=>S.id===Va),Va&&yi("building",Va),l.focus({preventScroll:!0}),Z(),Es()})}),e.querySelector("[data-open-new-floor]")?.addEventListener("click",()=>{ut(),Eo=!0,Z()}),e.querySelector("[data-open-batch-modal]")?.addEventListener("click",()=>{ut(),Nt=!1,cn=!0,Z()}),e.querySelectorAll("[data-open-new-dev]").forEach(l=>{l.addEventListener("click",()=>{ut(),Lo=!0,Z()})}),e.querySelector("[data-open-new-group]")?.addEventListener("click",()=>{ut(),Gt={mode:"create",track:"mesh_auto",draftName:"",draftType:Js.mesh_auto[0],draftMemberIds:[]},Z()}),e.querySelectorAll("[data-edit-group]").forEach(l=>{l.addEventListener("click",()=>{const d=Ie.find(S=>S.id===l.dataset.editGroup);d&&(ut(),Gt={mode:"edit",groupId:d.id,track:d.track,draftName:d.name,draftType:d.groupType,draftMemberIds:[...d.deviceIds]},Z())})}),e.querySelector("[data-group-draft-name]")?.addEventListener("input",l=>{Gt&&(Gt.draftName=l.currentTarget.value)}),e.querySelector("[data-group-draft-type]")?.addEventListener("change",l=>{Gt&&(Gt.draftType=l.currentTarget.value)}),e.querySelectorAll("[data-group-draft-member]").forEach(l=>{l.addEventListener("change",()=>{if(!Gt)return;const d=new Set(Gt.draftMemberIds);l.checked?d.add(l.value):d.delete(l.value),Gt.draftMemberIds=Array.from(d),Bt="",Z()})}),e.querySelector("[data-group-modal-track]")?.addEventListener("change",l=>{if(!Gt)return;const d=l.currentTarget.value??"mesh_auto",S=Js[d],A=S.includes(Gt.draftType)?Gt.draftType:S[0],he=new Set((d==="mesh_auto"?B.filter(nn):B).map(Me=>Me.id));Gt={...Gt,track:d,draftType:A,draftMemberIds:Gt.draftMemberIds.filter(Me=>he.has(Me))},Z()}),e.querySelector("[data-open-new-conn]")?.addEventListener("click",()=>{ut(),ua=!1,Wt=null,so={mode:"create"};const l=q;Ln={projectId:l.level==="all-projects"?"":l.projectId,name:"",protocol:"bacnet_ip",endpoint:"",buildingId:l.level==="building"||l.level==="floor"?l.buildingId:"",floorId:l.level==="floor"?l.floorId:""},Z()}),e.querySelectorAll("[data-edit-conn]").forEach(l=>{l.addEventListener("click",()=>{const d=l.dataset.editConn;d&&(ut(),Wt=null,so={mode:"edit",connectionId:d},Z())})}),e.querySelectorAll("[data-open-freeze-floor]").forEach(l=>{l.addEventListener("click",()=>{const d=l.dataset.openFreezeFloor??"";ut(),io=d||Re,pn=!0,Z()})});const It=e.querySelector("form.dep-object-form");It&&xr(It),e.querySelector("[data-delete-proj]")?.addEventListener("click",l=>{const d=l.currentTarget.dataset.deleteProj,S=D.projects.find(A=>A.id===d);!d||!S||Bo("project",d)||(aa={title:`删除项目「${S.name}」`,body:"将同时移除该项目下的全部楼宇、楼层与功能区配置，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_project",projectId:d}},Z())}),e.querySelector("[data-delete-building]")?.addEventListener("click",l=>{const d=l.currentTarget.dataset.deleteBuilding,S=D.buildings.find(A=>A.id===d);!d||!S||Bo("building",d)||(aa={title:`删除楼宇「${S.name}」`,body:"将同步删除该楼宇下的全部楼层底图与功能区配置，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_building",buildingId:d}},Z())}),e.querySelectorAll("[data-fill-missing-floors]").forEach(l=>{l.addEventListener("click",async d=>{d.stopPropagation(),Nt=!1;const S=l.dataset.fillMissingFloors;if(S)try{const A=await yr(S);Yt(A>0?"已核对并补齐规划楼层。":"当前楼宇楼层已完整。"),await Ht()}catch(A){xt(A),Z()}})}),e.querySelector("[data-create-floor]")?.addEventListener("submit",async l=>{l.preventDefault();const d=l.currentTarget,S=d.dataset.createFloor,A=new FormData(d),he=String(A.get("fName")??"").trim().toUpperCase(),Me=String(A.get("fArea")??"").trim();if(bs={name:he,area:Me},!he)return;const et=zn(he)??he;if(ha(S).some(ra=>(zn(ra.name)??ra.name.toUpperCase())===et)){Bt=`楼层「${he}」已存在，请使用其他名称。`,Z(),e.querySelector('[data-create-floor] input[name="fName"]')?.focus();return}const Dt=Uo(he),Vt=Dt>=999?"roof":Dt<0?"below":"above",qt=Dt>=999?99:Dt||1;try{const ra=await t.upsertFloor?.({buildingId:S,kind:Vt,level:qt,name:he,areaSqm:Me?Number(Me):null});ut(),ra&&(Re=ra.id),$t=`已新增楼层「${he}」，可继续添加楼层或点击行内「配置」进入单层底图工作台。`,await Ht()}catch(ra){Bt=ia(ra),Z()}});const Ue=e.querySelector("[data-save-floor]");if(Ue&&p.spatial&&i.scope.canEditDeployment){const l=Ue.dataset.saveFloor,d=Ue.elements.namedItem("fName"),S=Ue.elements.namedItem("fArea"),A=r.get(l);A&&(d.value=A.name,S.value=A.area),Ue.addEventListener("input",()=>{r.set(l,{name:d.value,area:S.value})})}Ue?.addEventListener("submit",async l=>{l.preventDefault();const d=l.currentTarget,S=d.dataset.saveFloor,A=D.floors.find(sa=>sa.id===S);if(!A||!i.scope.canEditDeployment||!t.upsertFloor||!i.scope.allowedFloorIds.includes(S))return;const he=r.get(S),Me=new FormData(d),et=String(Me.get("fName")??"").trim()||A.name,wt=String(Me.get("fArea")??"").trim(),Dt=zn(et)??et.toUpperCase();if(ha(A.buildingId).some(sa=>sa.id!==A.id&&(zn(sa.name)??sa.name.toUpperCase())===Dt)){na=`楼层「${et}」已存在，请避免重复命名。`,Z();return}const qt=Uo(et),ra=qt>=999?"roof":qt<0?"below":"above",Fn=qt>=999?99:qt||A.level;try{await t.upsertFloor({id:A.id,buildingId:A.buildingId,kind:ra,level:Fn,name:et,areaSqm:wt?Number(wt):null}),r.get(S)===he&&r.delete(S),$t=`已保存楼层「${et}」属性。`,await Ht()}catch(sa){xt(sa),Z()}}),e.querySelector("[data-delete-floor]")?.addEventListener("click",l=>{const d=l.currentTarget.dataset.deleteFloor,S=D.floors.find(he=>he.id===d);if(!d||!S)return;const A=ts(d,D,i.scope,!!t.deleteFloor,K.get(d),Le[d]);if(A){xt(A),Z();return}ut(),aa={title:`删除楼层「${S.name}」`,body:"将同时移除本层的平面底图与功能区划分，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_floor",floorId:d}},Z()});async function st(l,d){const S=D.floors.find(A=>A.id===l);if(S)try{const A=await es(d,1800,.84);await t.upsertFloor?.({id:S.id,buildingId:S.buildingId,kind:S.kind,level:S.level,name:S.name,areaSqm:S.areaSqm,expectedPlanVersion:S.plan?.planVersion??0,planImageUrl:A}),da?.floorId===S.id&&(da=null),Yt(`已更新「${S.name}」平面底图（${d.name}）。`),await Ht()}catch(A){xt(A),Z()}}e.querySelectorAll("[data-upload-floor]").forEach(l=>{l.addEventListener("change",()=>{const d=l.dataset.uploadFloor,S=l.files?.[0];d&&S&&st(d,S)})});const _e=e.querySelector("[data-single-floor-drop]");_e&&i.scope.canEditDeployment&&p.spatial&&(_e.addEventListener("dragover",l=>{l.preventDefault(),_e.classList.add("is-drop-active")}),_e.addEventListener("dragleave",()=>{_e.classList.remove("is-drop-active")}),_e.addEventListener("drop",l=>{l.preventDefault(),_e.classList.remove("is-drop-active");const d=_e.dataset.singleFloorDrop,S=Array.from(l.dataTransfer?.files??[]).find(A=>A.type.startsWith("image/"));d&&S&&st(d,S)})),e.querySelector("[data-clear-floor-plan]")?.addEventListener("click",l=>{const d=l.currentTarget.dataset.clearFloorPlan,S=D.floors.find(A=>A.id===d);!d||!S||(ut(),aa={title:`清空「${S.name}」平面底图`,body:"清空后本层将回到无图状态（不会删除已绑定的设备物理安装记录）。确认清空吗？",confirmLabel:"确认清空",danger:!0,action:{kind:"clear_floor_plan",floorId:d}},Z())}),e.querySelectorAll("[data-open-lightbox]").forEach(l=>{l.addEventListener("click",d=>{d.stopPropagation();const S=l.dataset.lbTitle??"平面底图预览",A=l.dataset.lbSrc??"";A&&(_a={title:S,imageUrl:A},Z())})}),e.querySelector("[data-close-lightbox]")?.addEventListener("click",()=>{_a=null,Z()}),e.querySelector("[data-lightbox-scrim]")?.addEventListener("click",l=>{l.target===l.currentTarget&&(_a=null,Z())});function yt(l,d){if(!l||d.length===0)return;const S=ha(l),A=new Map;S.forEach(he=>{const Me=zn(he.name)??he.name.toUpperCase();A.set(Me,A.has(Me)?null:he)}),!dn&&(ma.push(...d.map(he=>{const Me=zn(he.name),et=Me?A.get(Me):void 0;return{id:crypto.randomUUID(),file:he,matchedFloorId:et?.id??null,error:he.type&&!he.type.startsWith("image/")?"文件不是图片，请移除后选择楼层图":void 0}})),Bt="",cn=!0,Z())}e.querySelector("[data-batch-upload-floors]")?.addEventListener("change",l=>{const d=l.currentTarget;yt(d.dataset.batchUploadFloors??"",Array.from(d.files??[]))});const Et=e.querySelector("[data-batch-dropzone]");Et&&i.scope.canEditDeployment&&p.spatial&&(Et.addEventListener("dragover",l=>{l.preventDefault(),to||(to=!0,Et.style.borderColor="var(--pacom-accent-solid)",Et.style.background="var(--pacom-accent-soft)")}),Et.addEventListener("dragleave",()=>{to=!1,Et.style.borderColor="",Et.style.background=""}),Et.addEventListener("drop",l=>{l.preventDefault(),to=!1;const d=Array.from(l.dataTransfer?.files??[]);yt(Et.dataset.batchDropzone??"",d)})),e.querySelectorAll("[data-batch-override-floor]").forEach(l=>{l.addEventListener("change",()=>{const d=ma.find(S=>S.id===l.dataset.batchOverrideFloor);d&&(d.matchedFloorId=l.value||null,Z())})}),e.querySelector("[data-cancel-batch-upload]")?.addEventListener("click",()=>{ma=[],Z()}),e.querySelectorAll("[data-remove-batch-file]").forEach(l=>{l.onclick=()=>{dn||(ma=ma.filter(d=>d.id!==l.dataset.removeBatchFile),Z())}}),e.querySelector("[data-confirm-batch-upload]")?.addEventListener("click",async()=>{if(dn||!i.scope.canEditDeployment||!t.upsertFloor)return;const l=ha(pe);if(!Cl(ma,l).ready){Bt="请逐张选择不同的目标楼层，或移除不需要的文件。",Z();return}const d=[...ma];dn=!0,Bt="",Z();for(const S of d){const A=l.find(he=>he.id===S.matchedFloorId);try{if(!i.scope.allowedFloorIds.includes(A.id))throw new Error("当前账号无法更换该楼层图纸");const he=await es(S.file,1800,.84);await t.upsertFloor({id:A.id,buildingId:A.buildingId,kind:A.kind,level:A.level,name:A.name,areaSqm:A.areaSqm,expectedPlanVersion:A.plan?.planVersion??0,planImageUrl:he}),ma=ma.filter(Me=>Me.id!==S.id),ao.push(`${S.file.name} → ${A.name}`),da?.floorId===A.id&&(da=null)}catch(he){S.error=ia(he)}}dn=!1,ma.length?Bt="以下文件未导入。成功文件已单独记录，重试只处理剩余文件。":($t=`已导入 ${ao.length} 张底图：${ao.join("、")}。`,ut()),await Ht(),cn||di()}),e.querySelectorAll("[data-apply-zone-tpl]").forEach(l=>{l.addEventListener("click",async()=>{const d=Gl.find(A=>A.key===l.dataset.applyZoneTpl),S=D.floors.find(A=>A.id===l.dataset.tplFloor);if(!(!d||!S))try{for(const A of d.items)await t.upsertZone?.({floorId:S.id,name:`${S.name} ${A.suffix}`,category:A.category});$t=`已按「${d.label}」模板为 ${S.name} 创建 ${d.items.length} 个功能区。`,await Ht()}catch(A){xt(A),Z()}})}),e.querySelector("[data-attach-doc]")?.addEventListener("change",async l=>{const d=l.currentTarget,S=d.dataset.attachDoc,A=d.files?.[0],he=D.floors.find(et=>et.id===S);if(!S||!A||!he||!t.attachFloorDoc)return;const Me=A.size>=1024*1024?`${(A.size/(1024*1024)).toFixed(1)} MB`:`${Math.max(1,Math.round(A.size/1024))} KB`;try{if(!A.size||A.size>4*1024*1024)throw new Error("请选择非空且不超过 4 MB 的工程资料。");or(A.name,A.type);const et=await Yl(A);if(_t||Re!==S)return;await t.attachFloorDoc({floorId:S,name:A.name,category:Mc(A.name),boundScope:`${he.name} ｜ 工程资料`,planVersion:he.plan?.planVersion,updatedAt:new Date().toISOString().slice(0,10),size:Me,fileUrl:et,mimeType:A.type||void 0}),$t=`已为 ${he.name} 关联文档「${A.name}」。`,await Ct(),Z()}catch(et){xt(et),Z()}}),e.querySelectorAll("[data-doc-category]").forEach(l=>{l.addEventListener("change",async()=>{const d=l.dataset.docCategory;if(!(!d||!t.updateFloorDocCategory))try{await t.updateFloorDocCategory(d,l.value),$t=`已更新资料分类为「${l.value}」。`,await Ct(),Z()}catch(S){xt(S),Z()}})}),e.querySelectorAll("[data-del-doc]").forEach(l=>{l.addEventListener("click",()=>{const d=l.dataset.delDoc,S=$e.find(A=>A.id===d);!d||!S||(ut(),aa={title:`移除工程资料「${S.name}」`,body:"移除后将不再在此楼层的工程资料列表中显示，确认移除吗？",confirmLabel:"确认移除",danger:!0,action:{kind:"delete_doc",docId:d}},Z())})}),e.querySelectorAll("[data-preview-doc]").forEach(l=>{l.addEventListener("click",async()=>{const d=$e.find(A=>A.id===l.dataset.previewDoc);if(!d)return;const S=ee;try{const A=await sr(t,d);if(_t||S!==ee||Re!==d.floorId||!$e.some(he=>he.id===d.id))return;A.type.startsWith("image/")&&!d.name.toLowerCase().endsWith(".dwg")?_a={title:d.name,imageUrl:A.url}:(ir(d.name,A.blob),$t="已下载工程附件「"+d.name+"」。")}catch(A){if(_t||S!==ee)return;xt(A)}Z()})}),e.querySelector("[data-add-zone]")?.addEventListener("submit",async l=>{l.preventDefault();const d=l.currentTarget.dataset.addZone,S=new FormData(l.currentTarget),A=String(S.get("zoneName")??"").trim(),he=String(S.get("zoneCat")??"office");if(A)try{await t.upsertZone?.({floorId:d,name:A,category:he}),$t=`已添加功能区「${A}」。`,await Ht()}catch(Me){xt(Me),Z()}}),e.querySelectorAll("[data-zone-list-draw]").forEach(l=>{l.addEventListener("click",()=>{const d=D.floors.find(A=>A.id===Re),S=D.zones.find(A=>A.id===l.dataset.zoneListDraw&&A.floorId===Re);!d||!S||!js(d).canWrite(S.id)||(c.open(d,S),Z(),e.querySelector("[data-zone-name], [data-zone-reload]")?.focus())})}),e.querySelectorAll("[data-edit-zone]").forEach(l=>{l.addEventListener("click",()=>{Ut=l.dataset.editZone??null,Z()})}),e.querySelector("[data-cancel-edit-zone]")?.addEventListener("click",()=>{Ut=null,Z()}),e.querySelector("[data-save-edit-zone]")?.addEventListener("submit",async l=>{l.preventDefault();const d=l.currentTarget,S=new FormData(d),A=String(S.get("zName")??"").trim(),he=String(S.get("zCat")??"office");if(A)try{await t.upsertZone?.({id:d.dataset.saveEditZone,floorId:d.dataset.zoneFloor,name:A,category:he,expectedRevision:D.zones.find(Me=>Me.id===d.dataset.saveEditZone)?.revision??0}),Ut=null,$t=`已更新功能区「${A}」。`,await Ht()}catch(Me){xt(Me),Z()}}),e.querySelectorAll("[data-del-zone]").forEach(l=>{l.addEventListener("click",()=>{const d=l.dataset.delZone,S=D.zones.find(A=>A.id===d);S&&gi(S)})}),e.querySelectorAll("[data-open-copy-zones]").forEach(l=>{l.addEventListener("click",()=>{const d=l.dataset.openCopyZones??null;ut(),oo=d,Fa=new Set,Z()})}),e.querySelectorAll("[data-copy-preset]").forEach(l=>{l.addEventListener("click",()=>{const d=l.dataset.copyPreset,S=ha(pe).filter(A=>A.id!==oo);d==="empty"?Fa=new Set(S.filter(A=>A.kind==="above"&&D.zones.filter(he=>he.floorId===A.id).length===0).map(A=>A.id)):d==="above"?Fa=new Set(S.filter(A=>A.kind==="above").map(A=>A.id)):Fa.clear(),Z()})}),e.querySelectorAll("[data-copy-target-floor]").forEach(l=>{l.addEventListener("change",()=>{const d=l.dataset.copyTargetFloor;d&&(l.checked?Fa.add(d):Fa.delete(d),Z())})}),e.querySelector("[data-confirm-copy-zones]")?.addEventListener("click",async l=>{const d=l.currentTarget.dataset.confirmCopyZones,S=Array.from(Fa);if(!(!d||S.length===0))try{const A=await t.copyZonesToFloors?.(d,S)??0;ut(),Fa.clear(),$t=`已将当前层功能区复用至 ${S.length} 个目标楼层（共新增 ${A} 个功能区）。`,await Ht()}catch(A){xt(A),Z()}}),e.querySelectorAll("[data-scrubber-floor]").forEach(l=>{l.addEventListener("click",async()=>{const d=l.dataset.scrubberFloor;d&&(ya(d),await Ct(),Z(),e.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0}))})}),e.querySelector("[data-compact-search]")?.addEventListener("click",()=>{kt=!0,Z(),e.querySelector("[data-dep-canvas-search]")?.focus()});const wa=e.querySelector("[data-dep-canvas-search]");wa?.addEventListener("focus",()=>{kt||(kt=!0,Z(),e.querySelector("[data-dep-canvas-search]")?.focus())}),Pa(wa,l=>{Ua=l.currentTarget.value,kt=!0,Z();const d=e.querySelector("[data-dep-canvas-search]");d&&(d.focus(),d.setSelectionRange(Ua.length,Ua.length))}),e.querySelector("[data-toggle-hud-pool]")?.addEventListener("click",()=>{kt=!kt,Z()}),e.querySelector("[data-close-hud-pool]")?.addEventListener("click",()=>{kt=!1,Z();const l=e.querySelector("[data-compact-search]");(l?.getClientRects().length?l:e.querySelector("[data-toggle-hud-pool]"))?.focus()}),e.querySelectorAll("[data-dev-filter]").forEach(l=>{l.addEventListener("click",()=>{ln=l.dataset.devFilter??"all",Z()})}),e.querySelectorAll("[data-brush]").forEach(l=>{l.addEventListener("click",()=>{Aa=l.dataset.brush??"device",Z()})}),e.querySelectorAll("[data-dep-zoom]").forEach(l=>{l.addEventListener("click",()=>{const d=l.dataset.depZoom;d==="in"?U=Math.min(2.6,Number((U+.2).toFixed(2))):d==="out"?U=Math.max(.6,Number((U-.2).toFixed(2))):(U=1,C=0,V=0),To()})});const ea=e.querySelector('[data-role="dep-stage"]');if(ea&&!N){let l=!1,d=0,S=0,A=0,he=0;ea.addEventListener("pointerdown",et=>{et.target?.closest("button, input, select, .pacom-hud-search-wrap, .dep-canvas-mode-pill, .dep-canvas-toast")||(l=!0,d=et.clientX,S=et.clientY,A=C,he=V,ea.classList.add("is-panning"),ea.setPointerCapture?.(et.pointerId))}),ea.addEventListener("pointermove",et=>{l&&(C=A+(et.clientX-d),V=he+(et.clientY-S),To())});const Me=()=>{l&&(l=!1,ea.classList.remove("is-panning"))};ea.addEventListener("pointerup",Me),ea.addEventListener("pointercancel",Me),ea.addEventListener("wheel",et=>{et.preventDefault();const wt=et.deltaY<0?.12:-.12;U=Math.max(.6,Math.min(2.6,Number((U+wt).toFixed(2)))),To()},{passive:!1}),ea.addEventListener("dblclick",et=>{et.target?.closest("button")||(U=1,C=0,V=0,To())})}e.querySelectorAll("[data-drag-pin]").forEach(l=>{l.addEventListener("pointerdown",d=>{if(d.button!==0||N||Aa!=="device"||!i.scope.canEditDeployment)return;const S=e.querySelector('[data-role="deploy-plan"]');if(!S)return;const A=l.dataset.dragPin,he=l.style.left,Me=l.style.top,et=d.clientX,wt=d.clientY;let Dt=!1,Vt=.5,qt=.5;const ra=fa=>{const bn=Math.hypot(fa.clientX-et,fa.clientY-wt);if(!Dt&&bn<5)return;Dt=!0,l.classList.add("is-dragging");const _n=S.getBoundingClientRect();Vt=Math.max(.02,Math.min(.98,(fa.clientX-_n.left)/_n.width)),qt=Math.max(.02,Math.min(.98,(fa.clientY-_n.top)/_n.height)),l.style.left=`${(Vt*100).toFixed(2)}%`,l.style.top=`${(qt*100).toFixed(2)}%`},Fn=()=>{Co=void 0,window.removeEventListener("pointermove",ra),window.removeEventListener("pointerup",ji),window.removeEventListener("pointercancel",sa),l.classList.remove("is-dragging")},sa=()=>{Fn(),l.style.left=he,l.style.top=Me};Co=sa;const ji=async()=>{if(Fn(),_t||!Dt)return;We=!0,window.setTimeout(()=>{We=!1},120);const fa=B.find(bn=>bn.id===A);if(fa){if(fa.planPoint&&Math.abs(fa.planPoint.x-Vt)<.001&&Math.abs(fa.planPoint.y-qt)<.001){l.style.left=he,l.style.top=Me;return}try{const bn=D.floors.find(_n=>_n.id===Re)?.plan?.planVersion??1;await t.updateDevicePlanPoint({deviceId:fa.id,floorId:Re,planVersion:bn,x:Vt,y:qt,expectedVersion:fa.version}),Yt(`已拖拽微调「${fa.name}」坐标（硬件绑定与物理复核保持不变）。`),await Ct(),Z()}catch(bn){l.style.left=he,l.style.top=Me,xt(bn),Z()}}};window.addEventListener("pointermove",ra),window.addEventListener("pointerup",ji),window.addEventListener("pointercancel",sa)})}),Pa(e.querySelector("[data-list-search]"),l=>{be=l.currentTarget.value,Z();const d=e.querySelector("[data-list-search]");d&&(d.focus(),d.setSelectionRange(be.length,be.length))}),e.querySelector("[data-list-filter]")?.addEventListener("change",l=>{ge=l.currentTarget.value??"all",Z()}),e.querySelector("[data-list-cat-filter]")?.addEventListener("change",l=>{Ae=l.currentTarget.value??"all",Z()}),e.querySelector("[data-clear-list-filter]")?.addEventListener("click",()=>{be="",ge="all",Ae="all",Z()}),e.querySelectorAll("[data-refresh-dep]").forEach(l=>{l.addEventListener("click",async()=>{await Ht(),e.querySelector("[data-refresh-dep]")?.focus({preventScroll:!0})})}),e.querySelector("[data-create-dev]")?.addEventListener("submit",async l=>{if(l.preventDefault(),!t.createDeploymentDevice)return;const d=new FormData(l.currentTarget),S=String(d.get("devName")??"").trim(),A=String(d.get("devPreset")??"sensor"),he=String(d.get("devZone")??"")||null,Me=Ys.find(et=>et.key===A)??Ys[0];if(!(!S||!Re))try{const et=await t.createDeploymentDevice({projectId:ke,buildingId:pe,floorId:Re,logicalZoneId:he,name:S,category:Me.category,defaultProxy:Me.defaultProxy,defaultRelay:Me.defaultRelay});ut(),gt=et.id,Rt=!0,ta="binding",M=!1;const wt=!!D.floors.find(Dt=>Dt.id===Re)?.plan;N=b==="device_marking"&&wt,!wt&&b==="device_marking"&&(kt=!0),Yt(N?`已新增「${S}」（待入网 ｜ 未标记），请点击平面图落点。`:`已新增「${S}」（待入网 ｜ 未标记，${Me.hint}）。`),await Ct(),pa(B.find(Dt=>Dt.id===et.id)),Z()}catch(et){Bt=ia(et),Z()}}),e.querySelectorAll("[data-pick-dev]").forEach(l=>{l.addEventListener("click",d=>{if(d.stopPropagation(),We)return;gt=l.dataset.pickDev??null,Rt=!0,ta="binding",M=!1;const S=B.find(A=>A.id===gt);pa(S),Z()})}),e.querySelectorAll("[data-open-dev-drawer]").forEach(l=>{l.addEventListener("click",d=>{if(d.target?.closest("button"))return;gt=l.dataset.openDevDrawer??null,Rt=!0,ta="binding",M=!1;const S=B.find(A=>A.id===gt);pa(S),Z()})}),e.querySelectorAll("[data-open-dev-params]").forEach(l=>{l.addEventListener("click",d=>{d.stopPropagation(),Ls="more",gt=l.dataset.openDevParams??null,Rt=!0,ta="params",M=!1;const S=B.find(A=>A.id===gt);pa(S),Z()})}),e.querySelectorAll("[data-quick-verify-dev]").forEach(l=>{l.addEventListener("click",async d=>{d.stopPropagation();const S=B.find(A=>A.id===l.dataset.quickVerifyDev);if(!(!S||!S.hardwareBinding))try{await t.updateDeviceHardwareBinding({deviceId:S.id,gatewayId:S.hardwareBinding.gatewayId,protocol:S.hardwareBinding.protocol,networkAddress:S.hardwareBinding.networkAddress,portOrChannel:S.hardwareBinding.portOrChannel,modbusUnitId:S.hardwareBinding.modbusUnitId,physicalInstalled:!0,expectedVersion:S.version}),$t=`已完成「${S.name}」现场物理安装一键复核。`,await Ct(),gt===S.id&&pa(B.find(A=>A.id===S.id)),Z()}catch(A){xt(A),Z()}})}),e.querySelectorAll("[data-toggle-edit-dev-meta]").forEach(l=>{l.addEventListener("click",()=>{M=!M,Z()})}),e.querySelector("[data-save-dev-meta]")?.addEventListener("submit",async l=>{if(l.preventDefault(),!t.updateDeploymentDevice)return;const d=l.currentTarget,S=d.dataset.saveDevMeta,A=new FormData(d),he=String(A.get("editDevName")??"").trim(),Me=String(A.get("editDevZone")??"")||null;if(he)try{await t.updateDeploymentDevice(S,{name:he,logicalZoneId:Me}),M=!1,$t=`已更新设备基础信息「${he}」。`,await Ct(),Z()}catch(et){xt(et),Z()}}),e.querySelector("[data-del-dev]")?.addEventListener("click",l=>{const d=l.currentTarget.dataset.delDev,S=B.find(A=>A.id===d);!d||!S||(ut(),aa={title:`删除设备「${S.name}」`,body:"将同步移除该设备的平面坐标、硬件绑定、关联灯点及分组成员引用，此操作不可撤销。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_device",deviceId:d}},Z())}),e.querySelector("[data-open-plan-swap-review]")?.addEventListener("click",l=>{const d=l.currentTarget.dataset.openPlanSwapReview??Re;ut(),Ao=d,Z()}),e.querySelector("[data-clear-plan-alert]")?.addEventListener("click",async l=>{const d=l.currentTarget.dataset.clearPlanAlert;if(!(!d||!t.clearPlanChangeAlert))try{const S=H[d];if(!S||d!==Re)return;await t.clearPlanChangeAlert(d,{expectedPlanVersion:S.currentVersion,devices:B.filter(A=>A.floorId===d&&A.planPoint).map(A=>({deviceId:A.id,version:A.version})),lightMarkers:Q.filter(A=>A.floorId===d).map(({id:A,x:he,y:Me})=>({id:A,x:he,y:Me}))}),await Ct(),delete H[d],ut(),Yt("已确认换图后的设备点位无误，请前往「交付验收」重新执行全层自检后方可冻结新版本。"),Z()}catch(S){xt(S),Z()}}),e.querySelectorAll("[data-drawer-tab]").forEach(l=>{l.addEventListener("click",()=>{ta=l.dataset.drawerTab??"binding",Z()})}),e.querySelector("[data-close-sel]")?.addEventListener("click",wi),e.querySelectorAll("[data-toggle-place]").forEach(l=>{l.addEventListener("click",()=>{b!=="device_marking"?(b="device_marking",N=!0):N=!N,Z()})}),e.querySelectorAll("[data-binding-field]").forEach(l=>{const d=()=>{const S=B.find(he=>he.id===gt);if(!S||((!St||St.deviceId!==S.id)&&pa(S),!St))return;const A=l.dataset.bindingField;if(A==="protocol"?St.protocol=l.value:A==="gatewayId"?St.gatewayId=l.value:A==="networkAddress"?St.networkAddress=l.value:A==="portOrChannel"?St.portOrChannel=l.value:A==="modbusUnitId"&&(St.modbusUnitId=l.value),A==="protocol"){const he=e.querySelector("[data-modbus-unit]");he&&(he.hidden=!l.value.startsWith("modbus_"))}h.set(S.id,{draft:{...St},version:h.get(S.id)?.version??S.version})};l.addEventListener("input",d),l.addEventListener("change",d)}),e.querySelector("[data-toggle-phys]")?.addEventListener("click",()=>{const l=B.find(d=>d.id===gt);l&&((!St||St.deviceId!==l.id)&&pa(l),St&&(St.physicalInstalled=!St.physicalInstalled,h.set(l.id,{draft:{...St},version:h.get(l.id)?.version??l.version})),Z())}),e.querySelectorAll("[data-ping-dev]").forEach(l=>{l.addEventListener("click",d=>{d.stopPropagation();const S=B.find(A=>A.id===l.dataset.pingDev);S&&An("identify",S.id,[S.id],S.floorId)})}),e.querySelector("[data-add-light-marker]")?.addEventListener("click",async l=>{if(!t.addLightMarker)return;const d=l.currentTarget.dataset.addLightMarker,S=Q.filter(A=>A.deviceId===d).length+1;try{await t.addLightMarker({deviceId:d,floorId:Re,channel:`回路 ${S}`,label:`照明点位 ${S}`,x:Math.min(.86,.35+S*.1),y:.42}),Aa="light_marker",Yt(`已新增「回路 ${S}」可视化灯点。`),await Ct(),Z()}catch(A){xt(A),Z()}}),e.querySelectorAll("[data-del-light-marker]").forEach(l=>{l.addEventListener("click",async()=>{if(!t.deleteLightMarker)return;const d=l.dataset.delLightMarker;if(d)try{await t.deleteLightMarker(d),await Ct(),Z()}catch(S){xt(S),Z()}})}),e.querySelectorAll("[data-toggle-mesh-role]").forEach(l=>{l.addEventListener("click",async()=>{if(!t.updateMeshRole)return;const d=l.dataset.meshDev,S=l.dataset.toggleMeshRole,A=ie[d]??{proxy:!1,relay:!1,meshUuid:Kl(Re)};try{await t.updateMeshRole(d,Re,{[S]:!A[S]}),da?.floorId===Re&&(da=null),Yt(`已更新节点 ${S.toUpperCase()} 状态，请前往「设备网络」重新同步边缘。`),await Ct(),Z()}catch(he){xt(he),Z()}})}),e.querySelector('[data-role="deploy-plan"]')?.addEventListener("click",async l=>{if(We)return;const d=B.find(Me=>Me.id===gt),S=l.currentTarget.getBoundingClientRect(),A=Math.max(.02,Math.min(.98,(l.clientX-S.left)/S.width)),he=Math.max(.02,Math.min(.98,(l.clientY-S.top)/S.height));if(N&&d){try{const Me=D.floors.find(et=>et.id===Re)?.plan?.planVersion??1;await t.updateDevicePlanPoint({deviceId:d.id,floorId:Re,planVersion:Me,x:A,y:he,expectedVersion:d.version}),N=!1,Yt(`已更新「${d.name}」图上坐标（硬件绑定与物理复核保持不变）。`),await Ct(),Z()}catch(Me){xt(Me),Z()}return}if(Aa==="light_marker"&&d?.category==="lighting"&&i.scope.canEditDeployment&&t.addLightMarker){const Me=Q.filter(et=>et.deviceId===d.id).length+1;try{await t.addLightMarker({deviceId:d.id,floorId:Re,channel:`回路 ${Me}`,label:`灯点 ${Me}`,x:Number(A.toFixed(4)),y:Number(he.toFixed(4))}),Yt(`已为「${d.name}」布置「回路 ${Me}」可视化灯点。`),await Ct(),Z()}catch(et){xt(et),Z()}}}),e.querySelector("[data-discard-binding]")?.addEventListener("click",async()=>{const l=gt;l&&(h.delete(l),await Ct(),pa(B.find(d=>d.id===l)),Z(),e.querySelector('[data-binding-field="networkAddress"]')?.focus())}),e.querySelector('[data-role="binding-form"]')?.addEventListener("submit",async l=>{l.preventDefault();const d=B.find(et=>et.id===gt);if(!d)return;const S=new FormData(l.currentTarget),A=String(S.get("gatewayId")??"").trim(),he=String(S.get("networkAddress")??"").trim(),Me=String(S.get("portOrChannel")??"").trim();if(d.category!=="gateway"&&!A){na="请先为本层登记并选择所属上游网关，再保存硬件绑定。",Z();return}if(!he){na="请填写设备网络地址或通信主题后再保存硬件绑定。",Z();return}try{await t.updateDeviceHardwareBinding({deviceId:d.id,gatewayId:d.category==="gateway"?d.id:A,protocol:String(S.get("protocol")),networkAddress:he,portOrChannel:Me,modbusUnitId:String(S.get("protocol")).startsWith("modbus_")&&S.get("modbusUnitId")?Number(S.get("modbusUnitId")):void 0,physicalInstalled:St?.deviceId===d.id?St.physicalInstalled:d.physicalInstalled,expectedVersion:h.get(d.id)?.version??d.version}),h.delete(d.id),na="",da?.floorId===Re&&(da=null),Yt(`已保存「${d.name}」硬件绑定与物理复核状态。`),await Ct(),gt===d.id&&pa(B.find(et=>et.id===d.id)),Z()}catch(et){xt(et),Z()}}),e.querySelector("[data-retry-device-params]")?.addEventListener("click",async()=>{await Ct(),Z()});const Da=e.querySelector("[data-save-dev-params]");if(Da){const l=Da.dataset.saveDevParams,d=B.find(he=>he.id===l),S=F.get(l),A=Da.querySelector("[type=submit]");if(d&&S?.state==="loaded"&&i.scope.canEditDeployment&&t.saveDeviceParams){const he=t.saveDeviceParams.bind(t);Da.addEventListener("input",()=>{A.disabled=Ze.has(l)||!tl(Da,d,S.values)}),Da.addEventListener("submit",async Me=>{Me.preventDefault();const et=tl(Da,d,S.values);if(!(!et||Ze.has(l)||!i.scope.canEditDeployment||Re!==d.floorId||F.get(l)!==S)){A.disabled=!0,Ze.add(l);try{if(await he(l,d.floorId,et,S.signature),_t||Re!==d.floorId)return;da?.floorId===d.floorId&&(da=null),Yt("已保存设备自治参数，请重新同步边缘配置并执行全层自检。"),await Ct()}catch(wt){!_t&&Re===d.floorId&&(F.set(l,{state:"error",message:"参数未确认保存，请重新读取。"+ia(wt)}),xt(wt))}finally{Ze.delete(l),!_t&&Re===d.floorId&&Z()}}})}}e.querySelector("[data-ftt-test]")?.addEventListener("click",()=>{const l=B.find(d=>d.id===gt);l&&ui(l)}),e.querySelectorAll("[data-ftt-dev]").forEach(l=>{l.addEventListener("click",d=>{d.stopPropagation();const S=B.find(A=>A.id===l.dataset.fttDev);S&&ui(S)})}),e.querySelectorAll("[data-batch-ftt]").forEach(l=>{l.addEventListener("click",()=>void mi(Re))}),e.querySelectorAll("[data-floor-ftt]").forEach(l=>{l.addEventListener("click",()=>{const d=l.dataset.floorFtt;d&&mi(d)})}),e.querySelector("[data-dismiss-ftt]")?.addEventListener("click",()=>{da=null,Z()}),e.querySelectorAll("[data-export-inv]").forEach(l=>{l.addEventListener("click",()=>hr())}),e.querySelector("[data-group-select-ls]")?.addEventListener("click",()=>{if(!Gt)return;const l=B.filter(S=>nn(S)&&(S.category==="lighting"||S.category==="sensor")).map(S=>S.id),d=new Set([...Gt.draftMemberIds,...l]);Gt.draftMemberIds=Array.from(d),Bt="",Z()}),e.querySelector("[data-save-group]")?.addEventListener("submit",async l=>{if(l.preventDefault(),!t.upsertDeviceGroup)return;const d=l.currentTarget,S=d.dataset.saveGroup||void 0,A=new FormData(d),he=String(A.get("gName")??"").trim(),Me=A.get("gTrack")??"mesh_auto",et=String(A.get("gType")??"灯光联动组"),wt=Array.from(new Set(A.getAll("gMemberIds").map(Vt=>String(Vt)).filter(Boolean)));if(!he)return;const Dt=wt.map(Vt=>B.find(qt=>qt.id===Vt)).filter(Vt=>!!(Vt&&Vt.category!=="gateway"));if(Me==="mesh_auto"&&et.includes("灯")&&!Dt.some(Vt=>Vt.category==="lighting")){Bt="端侧灯光联动组至少需勾选 1 台照明执行设备（驱动器 / 开关面板），不可创建仅含网关或传感器的空壳组；可点击上方「一键勾选本层照明与传感」。",Z();return}if(Dt.length===0){Bt="请至少选择 1 台受控末端或传感器设备，不可创建空壳分组。",Z();return}try{await t.upsertDeviceGroup({id:S,track:Me,groupType:et,name:he,floorId:Re,includesAdapter:Me==="mesh_auto",deviceIds:wt}),ut(),Yt(`${S?"已更新":"已新建"}${Me==="mesh_auto"?"端侧蓝牙 Mesh 自治组":"云端业务分组"}「${he}」（${wt.length} 台成员）。`),await Ct(),Z()}catch(Vt){Bt=ia(Vt),Z()}}),e.querySelectorAll("[data-del-group]").forEach(l=>{l.addEventListener("click",()=>{const d=l.dataset.delGroup,S=Ie.find(A=>A.id===d);!d||!S||(ut(),aa={title:`删除设备分组「${S.name}」`,body:"删除分组不会移除成员设备，但会解除该群组的批量联动配置。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_group",groupId:d}},Z())})}),e.querySelectorAll("[data-test-group]").forEach(l=>{l.addEventListener("click",()=>{const d=Ie.find(A=>A.id===l.dataset.testGroup);if(!d)return;const S=B.filter(A=>d.deviceIds.includes(A.id)&&A.category!=="gateway");S.length&&An("group_test",d.id,S.map(A=>A.id),Re)})}),e.querySelector("[data-run-mesh-check]")?.addEventListener("click",()=>br()),e.querySelector("[data-clear-mesh-findings]")?.addEventListener("click",()=>{nt=[],Z()}),e.querySelector("[data-sync-edge]")?.addEventListener("click",async()=>{if(!t.syncEdgeGateway||!Re){xt("当前未选中可同步的楼层或后端同步接口未就绪。"),Z();return}const l=Re;if(!i.scope.canEditDeployment||!Ka(D,i.scope,l)||me.has(l))return;const d=X[l]??Fe;me.add(l),Z();try{const S=await t.syncEdgeGateway(l);if(_t)return;X[l]=S;const A=d.dirty||S.version!==d.version;A&&(delete z[l],da?.floorId===l&&(da=null)),Re===l&&(Fe=S,b==="device_network"&&Yt(A?`已同步边缘基线 v${S.version}，请重新执行全层自检。`:`本层已是最新边缘基线 v${S.version}。`))}catch(S){!_t&&Re===l&&xt(S,{label:"前往设备标记绑定网关 →",nav:"device_marking"})}finally{me.delete(l),!_t&&Re===l&&Z()}}),e.querySelectorAll("[data-topo-mode]").forEach(l=>{l.addEventListener("click",()=>{ze=l.dataset.topoMode??"mesh",Z()})}),e.querySelectorAll("[data-inventory-view]").forEach(l=>{l.onclick=()=>{W=l.dataset.inventoryView==="topology"?"topology":"list",Z(),e.querySelector(`[data-inventory-view="${W}"]`)?.focus()}});const Cs=e.querySelector("[data-group-search]");Pa(Cs,l=>{we=l.currentTarget.value,Z(),e.querySelector("[data-group-search]")?.focus()}),e.querySelectorAll("[data-select-group]").forEach(l=>{l.onclick=()=>{Be=l.dataset.selectGroup??null,Z(),e.querySelector(`[data-select-group="${CSS.escape(Be??"")}"]`)?.focus()}}),e.querySelectorAll("[data-view-binding]").forEach(l=>{l.onclick=()=>{Ls="binding",gt=l.dataset.viewBinding??null,Rt=!0,ta="binding",pa(B.find(d=>d.id===gt)),Z()}});async function ki(l,d){const S=[...K.values()].flat().find(Me=>Me.id===l);if(!S||!i.scope.allowedFloorIds.includes(S.floorId))return;const A=q,he=b;b=d,ya(S.floorId),await Ct(),!(Re!==S.floorId||!B.some(Me=>Me.id===l))&&(gt=l,Rt=!0,ta="binding",Zt={nav:he,label:Dn[he].title,scope:A,deviceId:l},pa(S),Z(),e.querySelector('[data-drawer-tab="binding"]')?.focus({preventScroll:!0}))}e.querySelectorAll("[data-open-scoped-device]").forEach(l=>{l.onclick=()=>{ki(l.dataset.openScopedDevice,"device_list")}}),e.querySelectorAll("[data-topo-jump]").forEach(l=>{l.addEventListener("click",()=>{if(q.level!=="floor"){ki(l.dataset.topoJump,"device_marking");return}gt=l.dataset.topoJump??null,Rt=!0,ta="binding",M=!1,Zt={nav:b,label:Dn[b].title},b="device_marking";const d=B.find(S=>S.id===gt);pa(d),Z()})}),e.querySelector("[data-retry-connections]")?.addEventListener("click",async l=>{l.currentTarget.disabled=!0,await mn(),Z(),(e.querySelector("[data-retry-connections]")??e.querySelector("[data-conn-status-filter]"))?.focus()}),e.querySelector("[data-inspect-connection]")?.addEventListener("click",l=>{ht=l.currentTarget.dataset.inspectConnection??null,Ft="attention",Qe="",Z(),ht&&e.querySelector(`[data-select-topo-conn="${CSS.escape(ht)}"],[data-expand-conn="${CSS.escape(ht)}"]`)?.focus()}),e.querySelector("[data-toggle-conn-more]")?.addEventListener("click",l=>{l.stopPropagation(),ua=!ua,Wt=null,Z()}),e.querySelectorAll("[data-toggle-conn-row-menu]").forEach(l=>{l.addEventListener("click",d=>{d.stopPropagation();const S=l.dataset.toggleConnRowMenu??null;Wt=Wt===S?null:S,ua=!1,Z()})}),e.querySelectorAll("[data-select-topo-conn]").forEach(l=>{l.addEventListener("click",()=>{ht=l.dataset.selectTopoConn??null,Z()})}),e.querySelectorAll("[data-conn-jump-dev]").forEach(l=>{l.addEventListener("click",async()=>{const d=l.dataset.connJumpDev??null,S=l.dataset.connJumpFloor??"",A=q;S&&ya(S),gt=d,Rt=!0,ta="binding",Zt={nav:"connections",label:"系统接入",scope:A},b="device_list",await Ct(),pa(B.find(he=>he.id===d)),Z()})}),e.querySelector("[data-req-restart-edge]")?.addEventListener("click",()=>{ua=!1,ut(),aa={title:"确认重启边缘服务",body:"重启将导致当前项目边缘网关通信短暂中断约 5 秒，正在进行的实时采集将自动重连。确认执行重启吗？",confirmLabel:"确认重启",danger:!0,action:{kind:"restart_edge",projectId:ke}},Z()}),e.querySelectorAll("[data-conn-view]").forEach(l=>{l.addEventListener("click",()=>{mt=l.dataset.connView??"list",Z()})}),Pa(e.querySelector("[data-conn-search]"),l=>{Qe=l.currentTarget.value,Z();const d=e.querySelector("[data-conn-search]");d&&(d.focus(),d.setSelectionRange(Qe.length,Qe.length))}),e.querySelector("[data-conn-status-filter]")?.addEventListener("change",l=>{Ft=l.currentTarget.value??"all",Z()}),e.querySelector("[data-conn-project]")?.addEventListener("change",l=>{const d=l.currentTarget.value,S=e.querySelector("[data-save-conn]"),A=new FormData(S);Ln={projectId:d,buildingId:"",floorId:"",name:String(A.get("cName")??""),protocol:String(A.get("cProto")??"bacnet_ip"),endpoint:String(A.get("cEndpoint")??"")},Z(),e.querySelector("[data-conn-project]")?.focus()}),e.querySelector("[data-conn-bld-select]")?.addEventListener("change",l=>{const d=l.currentTarget.value,S=e.querySelector('[data-save-conn] select[name="cFloor"]');if(!S)return;if(!d){S.disabled=!0,S.innerHTML='<option value="">全项目不限楼层</option>';return}S.disabled=!1;const A=ha(d);S.innerHTML=`<option value="">整栋 / 不限楼层</option>${A.map(he=>`<option value="${n(he.id)}">${n(he.name)}</option>`).join("")}`}),e.querySelector("[data-save-conn]")?.addEventListener("submit",async l=>{if(l.preventDefault(),!t.upsertConnection)return;const d=l.currentTarget,S=d.dataset.saveConn||void 0,A=new FormData(d),he=String(A.get("cName")??"").trim(),Me=String(A.get("cProto")??"bacnet_ip"),et=String(A.get("cEndpoint")??"").trim(),wt=String(A.get("cBuilding")??"").trim(),Dt=String(A.get("cFloor")??"").trim(),Vt=Ke.find(qt=>qt.id===S)?.projectId??String(A.get("cProject")??Ln?.projectId??"");if(Ln={projectId:Vt,name:he,buildingId:wt,floorId:Dt,protocol:Me,endpoint:et},!he||!et||!D.projects.some(qt=>qt.id===Vt)||wt&&!D.buildings.some(qt=>qt.id===wt&&qt.projectId===Vt)||Dt&&!D.floors.some(qt=>qt.id===Dt&&qt.buildingId===wt)){Bt="请选择有效的项目和服务范围。",Z();return}try{const qt=await t.upsertConnection({id:S,projectId:Vt,buildingId:wt,floorId:Dt,name:he,protocol:Me,endpoint:et});ut(),na="";const ra=On([qt],q,i.scope).length>0;if($t=`已保存通道「${he}」。${Qo[qt.status]?.label??""}`,ra)Qe="",Ft="all",ht=qt.id;else{const Fn=[D.projects.find(sa=>sa.id===qt.projectId)?.name,D.buildings.find(sa=>sa.id===qt.buildingId)?.name,D.floors.find(sa=>sa.id===qt.floorId)?.name].filter(Boolean).join(" / ");$t+=` · 归属 ${Fn}，超出当前查看范围。`}await mn(),Z(),ra&&e.querySelector(`[data-expand-conn="${CSS.escape(qt.id)}"],[data-select-topo-conn="${CSS.escape(qt.id)}"]`)?.focus()}catch(qt){Bt=ia(qt),Z(),e.querySelector('[data-save-conn] input[name="cEndpoint"]')?.focus()}}),e.querySelectorAll("[data-del-conn]").forEach(l=>{l.addEventListener("click",()=>{const d=l.dataset.delConn,S=Ke.find(A=>A.id===d);!d||!S||(ut(),Wt=null,aa={title:`删除接入通道「${S.name}」`,body:`删除后将停止对端点 ${S.endpoint} 的数据采集与控制下发，此操作不可撤销。确认删除吗？`,confirmLabel:"确认删除",danger:!0,action:{kind:"delete_connection",connectionId:d}},Z())})}),e.querySelectorAll("[data-expand-conn]").forEach(l=>{l.addEventListener("click",()=>{const d=l.dataset.expandConn??null;ht=ht===d?null:d,Z()})}),e.querySelectorAll("[data-ping-conn]").forEach(l=>{l.addEventListener("click",()=>{const d=Ke.find(S=>S.id===l.dataset.pingConn);d&&An("connection_probe",d.id,[],d.floorId||void 0)})}),e.querySelectorAll("[data-copy-endpoint]").forEach(l=>{l.addEventListener("click",async()=>{const d=l.dataset.endpointVal??"",S=l.dataset.copyEndpoint??null;Wt=null;try{await navigator.clipboard.writeText(d),Jn=S,$t=`已复制接入端点：${d}`,Z(),window.setTimeout(()=>{Jn=null,Z()},1600)}catch{}})}),e.querySelectorAll("[data-acc-filter]").forEach(l=>{l.addEventListener("click",()=>{ri=l.dataset.accFilter??"all",Z()})}),e.querySelectorAll("[data-toggle-defer-floor]").forEach(l=>{l.addEventListener("click",async()=>{const d=l.dataset.toggleDeferFloor,S=l.dataset.deferNext==="1";if(!(!d||!t.toggleFloorDeferred||!i.scope.canEditDeployment||!Ka(D,i.scope,d)||se.has(d))){se.add(d);try{const A=await t.toggleFloorDeferred(d,S);if(_t)return;if(A.includes(d)!==S)throw new Error("本期范围未确认，请重新读取。");if(S?Se.add(d):Se.delete(d),delete O[d],await ja(),_t)return;const he=D.floors.find(Me=>Me.id===d)?.name??d;$t=S?`已将「${he}」标为本期不纳入（预留），不再计入缺项与同步分母。`:`已将「${he}」恢复纳入本期交付范围。`,Z()}catch(A){xt(A),Z()}finally{se.delete(d)}}})});async function qs(l){const d={batch:l,meta:null};Mt=d,Z();try{if(!Ka(D,i.scope,l.floorId))throw new Error("完整交付证据需要整层查看权限。");if(!t.getDeliverySnapshotMeta)throw new Error("交付证据接口尚未接入");const S=await t.getDeliverySnapshotMeta(l.id);if(S&&(S.batchId!==l.id||S.floorId!==l.floorId))throw new Error("返回的证据与当前批次或楼层不匹配");d.meta=S??{batchId:l.id,floorId:l.floorId,floorName:D.floors.find(A=>A.id===l.floorId)?.name??l.floorId,snapshotSource:"legacy_missing",planVersion:0,edgeSyncVersion:0,configSignature:"",fttPassedAt:null,devices:[]}}catch(S){d.error="交付证据读取失败。"+ia(S)}!_t&&Mt===d&&Z()}e.querySelectorAll("[data-open-snapshot]").forEach(l=>{l.onclick=()=>{const d=Pe.find(S=>S.id===l.dataset.openSnapshot&&i.scope.allowedFloorIds.includes(S.floorId));d&&(ut(),qs(d))}}),e.querySelector("[data-retry-snapshot]")?.addEventListener("click",()=>{Mt&&qs(Mt.batch)}),e.querySelector("[data-sign-off-delivery]")?.addEventListener("submit",async l=>{if(l.preventDefault(),!t.signOffDeliveryBatch||!i.scope.canReceiveDelivery)return;const d=l.currentTarget,S=d.dataset.signOffDelivery,A=new FormData(d),he=String(A.get("signRecipient")??"").trim(),Me=String(A.get("signNote")??"").trim();if(!he){Bt="请填写接收方签收人姓名与部门后再确认签收。",Z();return}if(Cn.has(S))return;const et=Mt;Cn.add(S);try{const wt=Mt?.meta;if(!wt||wt.batchId!==S||!wt.configSignature||!Mt||!en($a(),Mt.batch,wt).canSignOff)throw new Error("签收证据或授权已变化，请重新核对当前基线");const Dt=await t.signOffDeliveryBatch(S,he,Me,wt.configSignature);if(Dt.id!==S||Dt.floorId!==wt.floorId||Dt.versionTag!==et?.batch.versionTag||Dt.status!=="delivered")throw new Error("尚未收到当前批次的签收确认。");if(await ja(),_t||Mt!==et)return;Bt="",Yt(`交付基线 ${Dt.versionTag} 已由「${he}」正式签收交付（状态：已交付）。`),await qs(Dt)}catch(wt){!_t&&Mt===et&&(Bt=ia(wt),Z())}finally{Cn.delete(S)}}),e.querySelector("[data-open-reject-form]")?.addEventListener("click",()=>{qn=!qn,Bt="",Z(),qn&&e.querySelector("[data-reject-reason-input]")?.focus()}),e.querySelector("[data-cancel-reject-form]")?.addEventListener("click",()=>{qn=!1,lo="",Bt="",Z()}),e.querySelector("[data-reject-reason-input]")?.addEventListener("input",l=>{lo=l.currentTarget.value}),e.querySelector("[data-confirm-reject-delivery]")?.addEventListener("submit",async l=>{if(l.preventDefault(),!t.rejectDeliveryBatch||!i.scope.canReceiveDelivery)return;const d=l.currentTarget,S=d.dataset.confirmRejectDelivery,A=String(new FormData(d).get("rejectReason")??"").trim();if(lo=A,!A){Bt="请填写具体退回整改原因后再确认退回。",Z(),e.querySelector("[data-reject-reason-input]")?.focus();return}if(Cn.has(S))return;const he=Mt;Cn.add(S);try{if(!Mt?.meta||!en($a(),Mt.batch,Mt.meta).canSignOff||Mt.batch.id!==S||Mt.batch.status!=="frozen")throw new Error("交付批次状态已变化，请重新打开快照后再退回");if(d.inert)return;d.inert=!0;const Me=Mt.batch,et=Mt.meta?.configSignature;if(!et)throw new Error("缺少冻结版本，请刷新交付记录。");const wt=await t.rejectDeliveryBatch(S,A,et);if(wt.id!==Me.id||wt.floorId!==Me.floorId||wt.projectId!==Me.projectId||wt.versionTag!==Me.versionTag||wt.status!=="draft")throw new Error("未收到当前批次的退回状态。");if(await ja(),_t||Mt!==he)return;ut(),Yt(`基线 ${wt.versionTag} 已退回整改（原因：${A}）。`),Z()}catch(Me){!_t&&Mt===he&&(Bt=ia(Me),Z())}finally{Cn.delete(S)}}),e.querySelector("[data-export-snapshot]")?.addEventListener("click",()=>{Mt?.meta&&$r(Mt.batch,Mt.meta)}),e.querySelectorAll("[data-progress-view]").forEach(l=>l.onclick=()=>{Qn=l.dataset.progressView==="history"?"history":"checks",Z(),e.querySelector(`[data-progress-view="${Qn}"]`)?.focus({preventScroll:!0})}),e.querySelectorAll("[data-matrix-nav]").forEach(l=>{l.addEventListener("click",async()=>{const d=l.dataset.matrixFloor,S=l.dataset.matrixNav??"device_marking",A=l.dataset.matrixOffline==="1",he=q;ut(),b=S,d&&ya(d),Zt={nav:"acceptance",label:"配置进度",scope:he,deviceId:l.dataset.matrixDevice,floorId:d},gt=l.dataset.matrixDevice||null,Rt=!!gt,gt&&(ta="binding"),S==="project_config"&&($=d?"floor":"overview"),S==="device_list"&&A&&(ge="offline"),await Ct(),Z()})});const gn=e.querySelector("[data-confirm-freeze]");gn?.querySelector("[name=freezeNote]")?.addEventListener("input",l=>{ys=l.currentTarget.value});async function Ii(l){const d=gn?.dataset.confirmFreeze;if(!gn||!d||!i.scope.canEditDeployment||!Ka(D,i.scope,d)||qo.has(d))return;const S=hs,A=()=>!_t&&S===hs&&pn&&d===io,he=String(new FormData(gn).get("freezeNote")??"").trim();qo.add(d),gn.querySelectorAll("[type=submit],[data-submit-stage-snapshot]").forEach(Me=>{Me.disabled=!0});try{let Me;if(l){if(!t.saveDeliveryStageSnapshot)throw new Error("阶段留档服务不可用。");Me=await t.saveDeliveryStageSnapshot(d,he||"阶段性施工留档")}else{const et=O[d];if(!et||!Zn($a(),d).readyForFormalFreeze)throw new Error("当前楼层的版本或验收条件已变化，请重新核对。");Me=await t.freezeDeliveryBatch(d,he||"全层自检通过，正式交付冻结",et)}if(_t)return;A()&&(ut(),Yt(l?`已保存阶段留档 ${Me.versionTag}（已核验 ${Me.verifiedCount}/${Me.deviceCount} 台，状态：阶段留档）。`:`已生成正式交付冻结基线 ${Me.versionTag}（核验 ${Me.verifiedCount}/${Me.deviceCount}），可在下方记录中执行「去签收」。`)),b==="acceptance"&&!pn&&await ja()}catch(Me){A()&&(Bt=ia(Me))}finally{qo.delete(d),!_t&&(!pn||io===d)&&Z()}}gn?.querySelector("[data-submit-stage-snapshot]")?.addEventListener("click",()=>{Ii(!0)}),gn?.addEventListener("submit",l=>{l.preventDefault(),Ii(!1)})}return je?await Do(je):await Ht(),document.addEventListener("keydown",ks),document.addEventListener("click",zo),dt&&(na="该楼层不存在或当前账户无法访问。请从项目配置选择可访问的楼宇。",Z()),()=>{_t=!0,le?.(),le=void 0,G?.(),ee+=1,_o+=1,Ss+=1,document.removeEventListener("keydown",ks),document.removeEventListener("click",zo),Lt=zs(),jn?.abort(),Co?.(),Ro?.(),v.destroy()}}const il="pacom.web.home.list-width",ll=400,Bn=320,bd=12;function hd(){let e=ll;try{const a=oa.persistent.getItem(il),o=Number(a);Number.isFinite(o)&&o>=Bn&&(e=o)}catch{}let t;return{disconnect(){t?.disconnect()},bind(a){t?.disconnect();const o=a.querySelector(".pacom-home-split"),s=o?.querySelector('[role="separator"]');if(!o||!s)return;let r,i=ll,p=e;const v=u=>{p=Math.max(Bn,Math.min(i,Math.round(u))),o.style.setProperty("--home-list-width",p+"px"),s.setAttribute("aria-valuenow",String(p)),s.setAttribute("aria-valuetext",p+" 像素")},f=()=>{const u=o.clientWidth;i=Math.max(Bn,Math.floor(Math.min(u*.7,u-Bn-bd))),s.setAttribute("aria-valuemin",String(Bn)),s.setAttribute("aria-valuemax",String(i)),v(r?p:e)};function c(){e=p;try{oa.persistent.setItem(il,String(e))}catch{}}f(),t=new ResizeObserver(f),t.observe(o),s.addEventListener("pointerdown",u=>{u.button!==0||!u.isPrimary||(r={id:u.pointerId,initial:p,offset:u.clientX-o.getBoundingClientRect().left-p},s.setPointerCapture(u.pointerId),s.classList.add("is-dragging"))}),s.addEventListener("pointermove",u=>{u.pointerId===r?.id&&v(u.clientX-o.getBoundingClientRect().left-r.offset)}),s.addEventListener("pointerup",u=>{u.pointerId===r?.id&&(v(u.clientX-o.getBoundingClientRect().left-r.offset),p!==r.initial&&c(),r=void 0,s.classList.remove("is-dragging"))}),s.addEventListener("lostpointercapture",()=>{r=void 0,s.classList.remove("is-dragging"),v(e)}),s.addEventListener("keydown",u=>{if(u.altKey||u.ctrlKey||u.metaKey)return;const y=u.shiftKey?32:16,g={ArrowLeft:p-y,ArrowRight:p+y,Home:Bn,End:i};if(!Object.hasOwn(g,u.key))return;u.preventDefault();const k=p;v(g[u.key]),p!==k&&c()})}}}function yd(e){const t=e.match(/\b((?:FCU|VAV|AHU|PAU|GW|AP|SW|DM)-\d+)\b/i);if(t?.[1])return t[1].toUpperCase();const a=e.replace(/^[A-Z]?\d+F\s*|[A-Z]?RF\s*|[A-Z]?B\d+\s*/i,"").trim()||e.trim();return a.length>8?`${a.slice(0,7)}…`:a}function ns(e,t){const a=e.telemetry[t];return!a||a.stale||e.connectivity!=="online"||a.value===null||typeof a.value=="number"&&!Number.isFinite(a.value)?null:a.value}function Sa(e,t){if(t==="device.restore_auto")return e.category==="lighting"||e.category==="hvac";const[a,o]=t.split(".");return e.category===a&&!!(o&&e.telemetry[o]?.writable)}function rl(e){const t=yd(e.name);if(e.connectivity==="offline")return`${t} 离线`;const a=e.category==="lighting"?"dimming":e.category==="hvac"?"setpoint":"temp",o=ns(e,a);return o!==null?`${t} ${o}${e.telemetry[a]?.unit??(a==="dimming"?"%":"°C")}`:t}const cl={gateway:"网关",lighting:"照明",hvac:"暖通空调",sensor:"环境传感",meter:"计量表"},$d={queued:{text:"已排队",badge:"pacom-badge--neutral"},dispatched:{text:"已下发网关",badge:"pacom-badge--accent"},verified_success:{text:"回读已确认",badge:"pacom-badge--online"},timeout:{text:"回读超时",badge:"pacom-badge--critical"},rejected:{text:"设备拒绝",badge:"pacom-badge--warning"},failed:{text:"执行失败",badge:"pacom-badge--critical"}},wd=Ce("chevron-down",12);function Ee(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function dl(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面"))return 999;const a=t.match(/(-?\d+)/);if(!a)return 0;const o=Number(a[1]);return t.startsWith("B")?-Math.abs(o):o}async function Sd(e,t,a){const o=Na(await t.getSpatialTree(),a.scope),s=a.scope.canControlDevices,r=a.scope.canManageAlarms,i=a.scope.allowedZoneIds?.length?a.scope.allowedZoneIds:null,p=h=>a.scope.allowedFloorIds.includes(h),v=o.floors.filter(h=>p(h.id)),f=i||o.projects.length<=1&&o.buildings.length<=1&&v.length<=1?"floors-only":o.projects.length>1?"multi-project":o.buildings.length>1?"single-project-multi-building":"single-building",c=f!=="floors-only",u=f==="floors-only"&&v.length<=1;let y=on(),g="devices";const k=hd(),x=Yn();let b=!1,m="",$="all",q="all";const te=new URLSearchParams(window.location.hash.split("?")[1]??""),de=v.find(h=>h.id===te.get("floor")),ne=o.buildings.find(h=>h.id===(de?.buildingId??te.get("building"))),oe=o.projects.find(h=>h.id===te.get("project"));oe&&(y={level:"project",projectId:oe.id}),ne&&(y={level:"building",projectId:ne.projectId,buildingId:ne.id}),de&&ne&&(y={level:"floor",projectId:ne.projectId,buildingId:ne.id,floorId:de.id});const le=te.get("device"),G=te.get("zone");let ae=le,fe=!!le,qe,ve=le||de&&!G?"canvas":"list",je="control",Oe="",Y=!1,re="today",D="devices";const E=t.mode==="demo",T=new Set,B=new Set;let K=[],ue=[],Le=[],tt=[],Q=null,ie=null,Je=null,Fe=null,X=[],F=0,me="",Ze=!1,se="",Ie="",$e=!1,Ke=0;const He=new Map,Pe=new Map;let Te=[],O=[];function H(h){const M=_(h,K,Te,O);ue=M.alarms,Le=M.orders}const z={devices:new Set,alarms:new Set,orders:new Set};function Se(h,M){const N=z[h].size;if(!N)return String(M);const U=De(y).length;return N>=U?"暂无数据":`${M}（已读 ${U-N}/${U} 层）`}function _(h,M,N,U){return ei(h,a.scope,M,N,U)}let ee=1,We=0,at=0,Ye=!1,vt=null,w=!1;function j(h,M){const N=ga(h);return N.status==="forbidden"?`当前账号无权查看${M}（403）`:`${M}加载失败：${N.detail}`}function P(h,M){if(M<=1)return{left:50,top:48};if(M===2)return h===0?{left:56,top:44}:{left:34,top:60};const N=Math.min(3,Math.ceil(Math.sqrt(M))),U=Math.ceil(M/N),C=h%N,V=Math.floor(h/N),W=N===1?50:20+60/(N-1)*C,we=U===1?48:24+52/(U-1)*V;return{left:Math.round(W),top:Math.round(we)}}function R(){return o.zones.filter(h=>!(y.level==="floor"&&h.floorId!==y.floorId||i&&!i.includes(h.id)))}function ce(h){return[...o.floors.filter(N=>N.buildingId!==h?!1:f==="floors-only"?a.scope.allowedFloorIds.includes(N.id):!0)].sort((N,U)=>dl(U.name)-dl(N.name))}function xe(h){const M=ce(h),N=M.filter(V=>V.kind==="above").sort((V,W)=>V.level-W.level),U=N.find(V=>!!V.plan),C=N.find(V=>V.level===1)??N[0];return U??C??M.find(V=>!!V.plan)??M[0]??null}function De(h){if(h.level==="floor")return v.filter(M=>M.id===h.floorId);if(h.level==="building")return ce(h.buildingId).filter(M=>p(M.id));if(h.level==="project"){const M=new Set(o.buildings.filter(N=>N.projectId===h.projectId).map(N=>N.id));return v.filter(N=>M.has(N.buildingId))}return v}function Ne(h){if(h.level==="all-projects")return"全部项目";const M=o.projects.find(C=>C.id===h.projectId);if(h.level==="project")return M?.name??"当前项目";const N=o.buildings.find(C=>C.id===h.buildingId);if(h.level==="building")return[M?.name,N?.name].filter(Boolean).join(" ")||"当前楼宇";const U=o.floors.find(C=>C.id===h.floorId);return[M?.name,N?.name,U?.name].filter(Boolean).join(" ")||"当前楼层"}function it(h){const M=new Set(ce(h).map(N=>N.id));return ue.some(N=>M.has(N.floorId)&&N.status==="active")}function dt(h){return ue.some(M=>M.floorId===h&&M.status==="active")}function ke(h){const M=o.projects[0];if(!M)return{level:"all-projects"};let N=h;if(N.level==="floor"){const U=N.floorId,C=o.floors.find(W=>W.id===U&&p(W.id)),V=C?o.buildings.find(W=>W.id===C.buildingId):null;C&&V?N={level:"floor",projectId:V.projectId,buildingId:V.id,floorId:C.id}:N={level:"all-projects"}}else if(N.level==="building"){const U=N.buildingId,C=o.buildings.find(V=>V.id===U);C?N={level:"building",projectId:C.projectId,buildingId:C.id}:N={level:"all-projects"}}else if(N.level==="project"){const U=N.projectId;o.projects.find(V=>V.id===U)||(N={level:"all-projects"})}if(h.level!=="all-projects"&&N.level==="all-projects"&&o.projects.length===1){const U=f==="floors-only"?v[0]:void 0;return U?{level:"floor",projectId:M.id,buildingId:U.buildingId,floorId:U.id}:{level:"project",projectId:M.id}}return N}async function pe(h,M=!1){const N=++F;if(o.projects.length===0){y={level:"all-projects"},an(y),K=[],ue=[],Le=[],tt=[],ie=null,Je=null,Fe=null,X=[],kt();return}const U=ke(h);if(m="",$="all",qe=void 0,me="",$e=!1,Ye=!1,Q=null,He.clear(),Te=[],O=[],se="",Ie="",Object.values(z).forEach(C=>C.clear()),K=[],ue=[],Le=[],ae=M?le:null,fe=!1,Ze=!0,y=U,an(U),ie=null,Je=null,Fe=null,X=[],tt=[],Oe="",q=M&&G?G:"all",Y=!1,b=!1,B.clear(),ee=1,We=0,at=0,vt&&(vt(),vt=null),kt(),y.level==="floor"){const C=y.floorId,[V,W,we,Be]=await Promise.allSettled([t.getFloorDevices(C),t.listAlarms(C),t.listWorkOrders(C),t.listFloorDocs?t.listFloorDocs(C):Promise.resolve([])]);if(w||N!==F||y.level!=="floor"||y.floorId!==C)return;V.status==="fulfilled"?(K=ka(V.value,C,a.scope),me=C):(K=[],ae=null,fe=!1,z.devices.add(C),ie=j(V.reason,"该楼层设备")),W.status==="fulfilled"?Te=W.value:(ue=[],z.alarms.add(C),Je=j(W.reason,"该楼层告警")),we.status==="fulfilled"?O=we.value:(Le=[],z.orders.add(C),Fe=j(we.reason,"该楼层工单")),H(C),i&&V.status==="rejected"&&(z.alarms.add(C),z.orders.add(C)),tt=Be.status==="fulfilled"?Be.value:[],Ie=Be.status==="rejected"?j(Be.reason,"楼层文档"):"",ie||(K.some(ze=>ze.id===ae)?M&&le&&(fe=!0,ve="canvas"):(ae=K[1]?.id??K[0]?.id??null,fe=!1));const be=()=>!w&&N===F,ge={device:0,alarm:0,receipt:0,order:0},Ae=async ze=>{if(!be())return;const nt=ze.type==="control.receipt.updated"?"receipt":ze.type==="alarm.changed"?"alarm":ze.type==="telemetry.updated"||ze.type==="device.connectivity"?"device":null;if(!nt)return;const mt=ze.type==="control.receipt.updated"?He.get(ze.batchId):void 0;if(nt==="receipt"&&(!mt||mt.complete))return;const Qe=mt?++mt.revision:++ge[nt],Ft=()=>be()&&(mt?mt.revision:ge[nt])===Qe;try{if(ze.type==="control.receipt.updated"){const ht=await t.getControlBatch(ze.batchId);Ft()&&mt&&ht.batchId===ze.batchId&&Jt(ht,mt)}else if(nt==="device"){const ht=await t.getFloorDevices(C);if(!Ft())return;K=ka(ht,C,a.scope),me=C,z.devices.delete(C),ie=null,i&&(Je||z.alarms.delete(C),Fe||z.orders.delete(C)),H(C)}else{const ht=await t.listAlarms(C);if(!Ft())return;Te=ht,H(C),Je=null,(!i||!ie)&&z.alarms.delete(C)}}catch(ht){if(!Ft())return;nt==="device"?(K=[],me="",fe=!1,i&&(ue=[],Le=[],z.alarms.add(C),z.orders.add(C)),z.devices.add(C),ie=j(ht,"该楼层设备")):nt==="alarm"?(Te=[],H(C),z.alarms.add(C),Je=j(ht,"该楼层告警")):se=j(ht,"控制回执")}Ft()&&Kt()};vt=t.subscribeFloorEvents(C,Ae,async()=>{if(!be())return;Ye=!1;const[ze,nt,mt]=[++ge.device,++ge.alarm,++ge.order],Qe=[...He.keys()].map(Jn=>bt(Jn,N)),[Ft,ht,Wt]=await Promise.allSettled([t.getFloorDevices(C),t.listAlarms(C),t.listWorkOrders(C)]);be()&&(ze===ge.device&&(K=Ft.status==="fulfilled"?ka(Ft.value,C,a.scope):[],me=Ft.status==="fulfilled"?C:"",ie=Ft.status==="rejected"?j(Ft.reason,"该楼层设备"):null,ie?z.devices.add(C):z.devices.delete(C)),nt===ge.alarm&&(Te=ht.status==="fulfilled"?ht.value:[],Je=ht.status==="rejected"?j(ht.reason,"该楼层告警"):null),mt===ge.order&&(O=Wt.status==="fulfilled"?Wt.value:[],Fe=Wt.status==="rejected"?j(Wt.reason,"该楼层工单"):null),Je||i&&ie?z.alarms.add(C):z.alarms.delete(C),Fe||i&&ie?z.orders.add(C):z.orders.delete(C),H(C),Kt(),await Promise.all(Qe))},()=>{be()&&(Ye=!0,Kt())})}else{fe=!1;const C=De(y);if(C.length===0)K=[],ue=[],Le=[];else{const V=[],W=[],we=[],Be=[];for(let be=0;be<C.length;be+=4){const ge=await Promise.all(C.slice(be,be+4).map(async Ae=>{const[ze,nt,mt]=await Promise.allSettled([t.getFloorDevices(Ae.id),t.listAlarms(Ae.id),t.listWorkOrders(Ae.id)]);return{fl:Ae,dRes:ze,aRes:nt,wRes:mt}}));if(N!==F)return;for(const{fl:Ae,dRes:ze,aRes:nt,wRes:mt}of ge){const Ft=[o.buildings.find(Wt=>Wt.id===Ae.buildingId)?.name??"",Ae.name].filter(Boolean).join(" ")||Ae.id,ht=_(Ae.id,ze.status==="fulfilled"?ze.value:[],nt.status==="fulfilled"?nt.value:[],mt.status==="fulfilled"?mt.value:[]);i&&ze.status==="rejected"&&(z.alarms.add(Ae.id),z.orders.add(Ae.id)),ze.status==="fulfilled"?V.push(...ka(ze.value,Ae.id,a.scope)):(z.devices.add(Ae.id),Be.push(`${Ft} 设备：${j(ze.reason,"设备")}`)),nt.status==="fulfilled"?W.push(...ht.alarms):(z.alarms.add(Ae.id),Be.push(`${Ft} 告警：${j(nt.reason,"告警")}`)),mt.status==="fulfilled"?we.push(...ht.orders):(z.orders.add(Ae.id),Be.push(`${Ft} 工单：${j(mt.reason,"工单")}`))}}if(N!==F)return;K=V,ue=W,Le=we,X=Be}}Ze=!1,kt()}function Re(h){return h?o.zones.find(M=>M.id===h)?.name??h:"未分配逻辑区"}function pt(){const h=m.trim().toLowerCase();return K.filter(M=>q!=="all"&&M.logicalZoneId!==q||$!=="all"&&M.category!==$?!1:h?M.name.toLowerCase().includes(h)||M.id.toLowerCase().includes(h)||Re(M.logicalZoneId).toLowerCase().includes(h):!0)}async function bt(h,M){const N=He.get(h);if(!N||N.complete)return;const U=++N.revision,C=()=>!w&&M===F&&N.revision===U;try{const V=await t.getControlBatch(h);if(!C())return;if(V.batchId!==h)throw new Error("回执批次不匹配。");Jt(V,N)}catch(V){C()&&(se=j(V,"控制回执"))}C()&&Kt()}function Jt(h,M){if(y.level!=="floor"||h.floorId!==y.floorId)throw new Error("回执范围不一致，请重新核对。");const N=new Set(h.receipts.map(U=>U.deviceId));if(N.size!==h.receipts.length||h.receipts.some(U=>!M.ids.has(U.deviceId)||U.command!==M.command||U.targetValue!==M.value))throw new Error("控制回执与下发对象不一致。");M.complete=N.size===M.ids.size&&h.receipts.every(U=>["verified_success","rejected","timeout","failed"].includes(U.status)),(!Q||(He.get(Q.batchId)?.sequence??0)<=M.sequence)&&(Q=h,M.sequence===Ke&&(se=M.complete?"":"已提交，等待逐设备回执。"));for(const U of h.receipts)U.status!=="verified_success"||!K.some(C=>C.id===U.deviceId)||(Pe.get(U.deviceId)??0)>M.sequence||(Pe.set(U.deviceId,M.sequence),U.command==="device.restore_auto"?T.delete(U.deviceId):T.add(U.deviceId))}async function Pt(h,M,N){if(w||$e||y.level!=="floor"||me!==y.floorId||!s||!h.length)return;const U=[...new Set(h)];if(U.map(we=>K.find(Be=>Be.floorId===me&&Be.id===we)).some(we=>!we||!Sa(we,M))){se="所选设备未全部开放此控制项。",Kt();return}const V=F,W={sequence:++Ke,ids:new Set(U),command:M,value:N,revision:0,complete:!1};$e=!0,se="正在提交设备控制…",Kt();try{const we=await t.dispatchControlBatch({floorId:me,idempotencyKey:crypto.randomUUID(),targets:U.map(Be=>({deviceId:Be,command:M,targetValue:N}))});if(w||V!==F)return;if(!we.batchId)throw new Error("缺少控制批次号。");Jt(we,W),He.set(we.batchId,W),W.complete||bt(we.batchId,V)}catch(we){if(w||V!==F)return;se=we instanceof Error?`控制未确认：${we.message}`:"控制未确认，请核对设备状态。"}finally{!w&&V===F&&($e=!1,Kt())}}function Kt(){if(ss(e,Kt))return;const h=document.activeElement,M=h?.dataset?.role,N=h&&"selectionStart"in h?h.selectionStart:null,U=h&&"selectionEnd"in h?h.selectionEnd:null,C=e.querySelector(".pacom-list")?.scrollTop??0;kt();const V=e.querySelector(".pacom-list");if(V&&(V.scrollTop=C),M==="search"||M==="space-search"){const W=e.querySelector(`[data-role="${M}"]`);W&&(W.focus(),N!==null&&U!==null&&W.setSelectionRange(N,U))}}function At(){const h=e.querySelector('[data-role="canvas-viewport"]');h&&(h.style.transform=`translate(${We}px, ${at}px) scale(${ee})`);const M=e.querySelector('[data-role="zoom-label"]');M&&(M.textContent=`${Math.round(ee*100)}%`)}function Nt(h){if(h==="all")return{level:"all-projects"};const M=h.split(":");return M[0]==="project"&&M[1]?{level:"project",projectId:M[1]}:M[0]==="building"&&M[1]&&M[2]?{level:"building",projectId:M[1],buildingId:M[2]}:M[0]==="floor"&&M[1]&&M[2]&&M[3]?{level:"floor",projectId:M[1],buildingId:M[2],floorId:M[3]}:{level:"all-projects"}}function Qt(h,M){return`<div class="pacom-directory-empty"><span>${M?"没有匹配的":"暂无"}${h}</span>${M?'<button type="button" class="pacom-btn" data-clear-directory>清除搜索</button>':""}</div>`}function Ia(){const h=y;if(h.level==="all-projects"){const U=m.trim().toLowerCase(),C=o.projects.filter(V=>!U||V.name.toLowerCase().includes(U));return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">项目<span class="pacom-heading-count">（${C.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:6px; padding:8px;">
          ${C.map(V=>{const W=o.buildings.filter(we=>we.projectId===V.id).length;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left;" data-nav-scope="project:${Ee(V.id)}">
                  <div>
                    <div class="pacom-row-title">${Ee(V.name)}</div>
                    <div class="pacom-row-sub">${Ee(V.city??"")} ｜ ${W} 栋楼宇</div>
                  </div>
                  <span class="pacom-badge pacom-badge--accent">进入 →</span>
                </button>`}).join("")}
          ${C.length?"":Qt("项目",!!U)}
        </div>
      `}if(h.level==="project"){const U=m.trim().toLowerCase(),C=o.buildings.filter(V=>V.projectId===h.projectId&&(!U||V.name.toLowerCase().includes(U)));return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">楼宇<span class="pacom-heading-count">（${C.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:4px; padding:8px;">
          ${C.map(V=>{const W=new Set(ce(V.id).map(Ae=>Ae.id)),we=K.filter(Ae=>W.has(Ae.floorId)),Be=we.filter(Ae=>Ae.connectivity==="online").length,be=it(V.id),ge=we.length?Math.round(Be/we.length*100):null;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left;" data-nav-scope="building:${Ee(V.projectId)}:${Ee(V.id)}">
                  <div style="display:flex; align-items:center; gap:8px; min-width:0;">
                    <span class="pacom-dot ${be?"pacom-dot--warning":Be>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <div>
                      <div class="pacom-row-title">${Ee(V.name)}</div>
                      <div class="pacom-row-sub">地上 ${V.aboveFloors} 层 ｜ ${V.areaSqm??"-"} m²</div>
                    </div>
                  </div>
                  <span class="pacom-badge ${ge!==null?"pacom-badge--accent":"pacom-badge--neutral"}">${ge!==null?`在线 ${ge}%`:"暂无设备"}</span>
                </button>`}).join("")}
          ${C.length?"":Qt("楼宇",!!U)}
        </div>
      `}if(h.level==="building"){const U=m.trim().toLowerCase(),C=ce(h.buildingId).filter(W=>!U||W.name.toLowerCase().includes(U)),V=o.buildings.find(W=>W.id===h.buildingId);return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">${Ee(V?.name??"楼宇")} 楼层导览<span class="pacom-heading-count">（${C.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:4px; padding:8px;">
          ${C.map(W=>{const we=p(W.id),Be=ue.filter(be=>be.floorId===W.id&&be.status==="active").length;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left; ${we?"":"opacity:0.6;"}" data-nav-scope="floor:${Ee(h.projectId)}:${Ee(h.buildingId)}:${Ee(W.id)}">
                  <div style="display:flex; align-items:center; gap:8px;">
                    <span class="pacom-dot ${Be>0?"pacom-dot--warning":W.plan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <div>
                      <div class="pacom-row-title">${Ee(V?.name??"")} ${Ee(W.name)}</div>
                      <div class="pacom-row-sub">${W.plan?"2D 平面控图就绪":"暂未上传平面图"}${Be>0?` ｜ ${Be} 告警`:""}</div>
                    </div>
                  </div>
                  <span class="pacom-badge ${we&&W.plan?"pacom-badge--online":"pacom-badge--neutral"}">${we?W.plan?"进入 →":"待部署":"未授权"}</span>
                </button>`}).join("")}
          ${C.length?"":Qt("楼层",!!U)}
        </div>
      `}if(g==="devices"){const U=pt(),C=R(),V=K.filter(W=>B.has(W.id)&&Sa(W,"lighting.power")).map(W=>W.id);return`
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
            <span style="font-size:12px; color:var(--pacom-text-secondary);">可见 ${U.length} 台${s&&V.length?` ｜ 已选 ${V.length}`:""}</span>
          </div>
          ${C.length>0&&!ie?`<div class="pacom-zone-pills" role="group" aria-label="按功能区筛选">
                  <button type="button" class="pacom-zone-pill ${q==="all"?"is-active":""}" data-filter-zone="all">全部区域</button>
                  ${C.map(W=>`<button type="button" class="pacom-zone-pill ${q===W.id?"is-active":""}" data-filter-zone="${Ee(W.id)}">${Ee(W.name.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</button>`).join("")}
                </div>`:""}
        </div>
        <div class="pacom-list" style="padding:6px;">
          ${ie?`<div class="pacom-alert-banner">${Ee(ie)}</div>`:U.length===0?Qt("设备",!!m.trim()):U.map(W=>{const we=W.id===ae&&fe,Be=B.has(W.id),be=ba(W.connectivity,!!W.hardwareBinding),ge=W.connectivity!=="online"?be.label:W.category==="lighting"?`${W.telemetry.dimming?.value??"--"}%`:W.category==="hvac"?`${W.telemetry.setpoint?.value??"--"}°C`:W.category==="sensor"?`${W.telemetry.temp?.value??"--"}°C`:"在线";return`
                        <div class="pacom-row pacom-device-row ${we?"is-selected":""}">
                          ${s&&Sa(W,"lighting.power")?`<input type="checkbox" name="devCheck-${Ee(W.id)}" data-check-device="${Ee(W.id)}" ${Be?"checked":""} aria-label="勾选 ${Ee(W.name)}" />`:""}
                          <button type="button" class="pacom-device-open" data-select-device="${Ee(W.id)}">
                            <span class="pacom-device-copy">
                              <span class="pacom-row-title">${Ee(W.name)}</span>
                              <span class="pacom-row-sub">${Ee(Re(W.logicalZoneId).replace(/^(?:\d+F|B\d+|RF)\s*/i,""))} ｜ ${Ee(cl[W.category])}</span>
                            </span>
                            <span class="pacom-badge ${be.cls}">
                              <span class="pacom-dot ${be.dot}"></span>${Ee(ge)}
                            </span>
                          </button>
                        </div>`}).join("")}
        </div>
        ${s&&V.length>0?`
            <div class="pacom-batch-bar" style="padding:8px 12px;">
              <span style="font-size:12px;">已选 <strong>${V.length} 台</strong></span>
              <div style="display:flex; gap:6px;">
                <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-batch-cmd="lighting.power" data-batch-val="true">批量开启</button>
                <button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-batch-cmd="lighting.power" data-batch-val="false">批量关闭</button>
              </div>
            </div>`:""}
      `}const M=m.trim().toLowerCase();if(g==="zones"){const U=R().filter(V=>V.name.toLowerCase().includes(M)),C={"zone-e7f-lab-east":{temp:"23.2°C",occ:"有人 74%"},"zone-e7f-office-west":{temp:"24.1°C",occ:"有人 52%"},"zone-e7f-meeting-702":{temp:"22.8°C",occ:"会议中"},"zone-e7f-corridor":{temp:"23.9°C",occ:"通行区"}};return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">功能区快控<span class="pacom-heading-count">（${U.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:8px; padding:10px;">
          ${U.map(V=>{const W=K.filter(Ae=>Ae.logicalZoneId===V.id),we=W.filter(Ae=>Ae.connectivity==="online").length,Be=W.filter(Ae=>Ae.category==="lighting"||Ae.category==="hvac").length,be=q===V.id,ge=C[V.id]??{temp:"23.4°C",occ:"正常"};return`
                <div class="pacom-control-box" style="background:var(--pacom-surface-card); cursor:pointer; ${be?"box-shadow:0 0 0 1.5px var(--pacom-accent-solid);":""}" data-filter-zone="${Ee(be?"all":V.id)}">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                    <strong role="heading" aria-level="3" style="font-size:13px;">${Ee(V.name.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</strong>
                    <span class="pacom-badge pacom-badge--online">在线 ${we}/${W.length}</span>
                  </div>
                  <div class="pacom-row-sub">实时 ${ge.temp} ｜ ${ge.occ}</div>
                  ${Be>0?`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-zone-power="${Ee(V.id)}" data-zone-val="true" ${s?"":"disabled"}>区域全开</button>
                        <button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-zone-power="${Ee(V.id)}" data-zone-val="false" ${s?"":"disabled"}>区域全关</button>
                      </div>`:'<div class="pacom-row-sub">弱电 / 网关基础区</div>'}
                </div>`}).join("")}
          ${U.length?"":Qt("功能区",!!M)}
        </div>
      `}const N=ue.filter(U=>(U.title+" "+U.message).toLowerCase().includes(M));return`
      <div class="pacom-hud-sheet-head">
        <strong role="heading" aria-level="2" style="font-size:13px;">本层告警<span class="pacom-heading-count">（${N.length}）</span></strong>
        <div style="display:flex; align-items:center; gap:4px;">
          <button type="button" class="pacom-btn pacom-btn--ghost" style="height:24px; padding:0 8px; font-size:12px;" data-go-alarms="1">告警工单 →</button>
        </div>
      </div>
      <div class="pacom-list" style="gap:8px; padding:10px;">
        ${Je?`<div class="pacom-alert-banner">${Ee(Je)}</div>`:N.length===0?Qt("告警",!!M):N.map(U=>`
                  <div class="pacom-control-box" style="background:var(--pacom-surface-card);">
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
                      <strong role="heading" aria-level="3" style="font-size:13px;">${Ee(U.title)}</strong>
                      <span class="pacom-badge ${U.status==="active"?"pacom-badge--warning":"pacom-badge--online"}">${U.status==="active"?"待处理":"已确认"}</span>
                    </div>
                    <div class="pacom-row-sub">${Ee(U.message)}</div>
                    <div style="display:flex; gap:6px; flex-wrap:wrap;">
                      <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-locate-device="${Ee(U.deviceId)}">定位设备</button>
                      ${U.status==="active"?`<button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-ack-alarm="${Ee(U.id)}" ${r?"":'disabled title="当前角色无告警处理权限"'}>快速确认</button>`:""}
                    </div>
                  </div>`).join("")}
      </div>
    `}function qa(h){const M=y,N=R().length,U=M.level==="floor"?{devices:"搜索设备或区域…",zones:"搜索功能区…",alarms:"搜索告警…"}[g]:M.level==="building"?"搜索楼层…":M.level==="project"?"搜索楼宇…":"搜索项目…",C=M.level==="floor"?`<div class="pacom-home-list-tabs pacom-tabs" role="group" aria-label="楼层列表内容">
          ${[["devices","设备",Se("devices",K.length)],["zones","区域",N],["alarms","告警",Se("alarms",h)]].map(([V,W,we])=>`<button type="button" class="pacom-tab" aria-pressed="${g===V}" data-hud-tab="${V}">${W} ${we}</button>`).join("")}
        </div>`:(M.level==="project"||M.level==="building")&&h>0?`<button type="button" class="pacom-hud-pill pacom-hud-pill--alert" data-go-alarms>告警 ${Se("alarms",h)}</button>`:"";return`
      <aside class="pacom-home-directory" id="home-directory" aria-label="空间列表">
        <div class="pacom-home-search">
          <label class="pacom-home-search-field">
            ${Ce("search",16)}
            <input class="pacom-input" name="spatialSearch" data-role="search" placeholder="${U}" value="${Ee(m)}" aria-label="${U}" />
          </label>
          ${C}
        </div>
        <div class="pacom-home-directory-body" data-role="hud-sheet">${Ia()}</div>
      </aside>
    `}function Tt(h){if(u||y.level!=="building"&&y.level!=="floor")return"";const M=y.buildingId,N=y.projectId,U=ce(M);return!c&&U.length<=1?"":`
      <nav class="pacom-elevation-scrubber" aria-label="建筑标高楼层切换" data-role="elevation-scrubber">
        ${c?`<button type="button" class="pacom-elev-item ${y.level==="building"?"is-active":""}" data-nav-scope="building:${Ee(N)}:${Ee(M)}" title="查看整栋视图">
                <span>栋</span>
                <span class="pacom-elev-tick"></span>
              </button>`:""}
        ${U.map(C=>{const V=p(C.id),W=y.level==="floor"&&y.floorId===C.id,we=ue.filter(be=>be.floorId===C.id&&be.status==="active").length,Be=we>0;return`
              <button type="button" class="pacom-elev-item ${W?"is-active":""} ${V?"":"is-locked"}"
                data-nav-scope="floor:${Ee(N)}:${Ee(M)}:${Ee(C.id)}"
                title="${Ee(C.name)}${V?Be?` ｜ ${we} 条告警`:"":"（无权限）"}">
                ${Be?'<span class="pacom-elev-dot" aria-hidden="true"></span>':""}
                <span>${Ee(C.name)}</span>
                <span class="pacom-elev-tick"></span>
              </button>`}).join("")}
      </nav>
    `}function Ut(h,M){const N=y;if(N.level==="floor")return ie?"":`
        <div class="pacom-canvas-dock" role="toolbar" aria-label="平面图图层与缩放控制">
          <div class="pacom-dock-modes" role="group" aria-label="楼层图层">
            <button type="button" class="pacom-dock-btn" aria-pressed="${D==="devices"}" data-canvas-layer="devices">设备点位</button>
            <button type="button" class="pacom-dock-btn" aria-pressed="${D==="temp"}" data-canvas-layer="temp">温度热力</button>
            <button type="button" class="pacom-dock-btn" aria-pressed="${D==="occupancy"}" data-canvas-layer="occupancy">占用状态</button>
          </div>
          <span class="pacom-dock-sep" aria-hidden="true"></span>
          <button type="button" class="pacom-dock-icon" data-zoom="out" title="缩小" aria-label="缩小">${Ce("minus",14)}</button>
          <button type="button" class="pacom-dock-btn" style="padding:0 8px; font-variant-numeric:tabular-nums;" data-zoom="reset" data-role="zoom-label" title="点击复位 100%">${Math.round(ee*100)}%</button>
          <button type="button" class="pacom-dock-icon" data-zoom="in" title="放大" aria-label="放大">${Ce("plus",14)}</button>
        </div>
      `;const U=K.length>0?Math.round(h/K.length*100):null,C=E?N.level==="building"?"418 kWh":"1,248 kWh":"暂无数据",V=E?"96.2%":"暂无数据",W=E?String(Math.round(96.2*.45+93.6*.35+(U??100)*.2)):U!==null?`${U}%`:"暂无数据",we=E?"健康":"在线率",Be=N.level==="building"?xe(N.buildingId):null;return`
      <div class="pacom-canvas-dock" role="region" aria-label="空间运行态势">
        <button type="button" class="pacom-dock-metric" data-go-analysis="health">
          <span class="pacom-dot ${U!==null&&U>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
          <span>${we} <strong>${W}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-analysis="environment">
          <span>舒适度 <strong>${V}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-analysis="energy">
          <span>今日能耗 <strong>${C}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-alarms="1">
          <span class="pacom-dot ${M>0||z.alarms.size?"pacom-dot--warning":"pacom-dot--online"}"></span>
          <span>告警 <strong>${Se("alarms",M)}</strong></span>
        </button>
        ${N.level==="building"&&Be?`<span class="pacom-dock-sep" aria-hidden="true"></span>
               <button type="button" class="pacom-dock-btn" aria-pressed="true" data-nav-scope="floor:${Ee(N.projectId)}:${Ee(N.buildingId)}:${Ee(Be.id)}">进入 ${Ee(Be.name)} 平面图 →</button>`:""}
      </div>
    `}function Aa(h,M){const N=y;if(N.level==="all-projects")return`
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
            ${o.projects.map((W,we)=>{const Be=new Set(o.buildings.filter(Qe=>Qe.projectId===W.id).map(Qe=>Qe.id)),be=new Set(o.floors.filter(Qe=>Be.has(Qe.buildingId)).map(Qe=>Qe.id)),ge=K.filter(Qe=>be.has(Qe.floorId)),Ae=ge.filter(Qe=>Qe.connectivity==="online").length,ze=ue.filter(Qe=>be.has(Qe.floorId)&&Qe.status==="active").length,nt=[...be].some(Qe=>z.devices.has(Qe))?"设备数据不完整":ge.length>0?`在线 ${Math.round(Ae/ge.length*100)}%${ze>0?` ｜ 告警 ${ze}`:""}`:"暂无设备",mt=P(we,o.projects.length);return`
                <button type="button" class="pacom-pin ${we===0?"is-selected":""}" style="left:${mt.left}%; top:${mt.top}%; padding:0 12px; height:32px; font-size:12px;" data-nav-scope="project:${Ee(W.id)}">
                  <span class="pacom-dot ${ze>0||[...be].some(Qe=>z.alarms.has(Qe)||z.devices.has(Qe))?"pacom-dot--warning":Ae>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                  <span>${Ee(W.name)} ｜ ${nt}</span>
                </button>`}).join("")}
          </div>
        </div>
      `;if(N.level==="project"){const W=o.projects.find(be=>be.id===N.projectId)??o.projects[0],we=o.buildings.filter(be=>!W||be.projectId===W.id),Be=we.map((be,ge)=>{const Ae=new Set(ce(be.id).map(ht=>ht.id)),ze=K.filter(ht=>Ae.has(ht.floorId)),nt=ze.filter(ht=>ht.connectivity==="online").length,mt=ue.filter(ht=>Ae.has(ht.floorId)&&ht.status==="active").length,Qe=[...Ae].some(ht=>z.devices.has(ht))?"设备数据不完整":ze.length>0?`在线 ${Math.round(nt/ze.length*100)}%${mt>0?` ｜ 告警 ${mt}`:""}`:"暂无设备",Ft=P(ge,we.length);return`
            <button type="button" class="pacom-pin ${ge===0?"is-selected":""}" style="left:${Ft.left}%; top:${Ft.top}%; height:30px; padding:0 11px;" data-nav-scope="building:${Ee(be.projectId)}:${Ee(be.id)}">
              <span class="pacom-dot ${mt>0||[...Ae].some(ht=>z.alarms.has(ht)||z.devices.has(ht))?"pacom-dot--warning":nt>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
              <span>${Ee(be.name)} ｜ ${Qe}</span>
            </button>`}).join("");return W?.imageUrl?`
        <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 24px 72px; cursor:default;">
          <div style="position:relative; width:min(940px, 92%); border-radius:16px; overflow:hidden; box-shadow:0 14px 36px color-mix(in oklch, var(--pacom-brand) 12%, transparent); background:var(--pacom-surface-card);">
            <img src="${Ee(W.imageUrl)}" alt="${Ee(W.name)}俯瞰" style="width:100%; max-height:72vh; object-fit:cover; display:block;" />
            ${Be}
          </div>
        </div>
      `:`
          <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 24px 72px; cursor:default;">
            <div class="dep-empty-card" style="max-width:560px; width:100%; background:var(--pacom-surface-card);">
              <div class="dep-empty-icon">${Ce("building-2",20)}</div>
              <strong role="heading" aria-level="2" style="font-size:16px; color:var(--pacom-text-primary);">${Ee(W?.name??"当前项目")}</strong>
              <span class="pacom-row-sub">暂未上传园区俯瞰图，可直接选择下方楼宇进入实时空间视图。</span>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:6px;">
                ${we.map(be=>`<button type="button" class="pacom-btn" data-nav-scope="building:${Ee(be.projectId)}:${Ee(be.id)}">${Ee(be.name)} →</button>`).join("")}
              </div>
            </div>
          </div>
        `}if(N.level==="building"){const W=o.buildings.find(ze=>ze.id===N.buildingId),we=xe(N.buildingId),Be=ce(N.buildingId);if(!W?.imageUrl)return`
          <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 68px 72px 24px; cursor:default;">
            <div class="dep-empty-card" style="max-width:520px; width:100%; background:var(--pacom-surface-card);">
              <div class="dep-empty-icon">${Ce("layers",20)}</div>
              <strong role="heading" aria-level="2" style="font-size:16px; color:var(--pacom-text-primary);">${Ee(W?.name??"当前楼宇")}</strong>
              <span class="pacom-row-sub">暂未上传楼宇外观图，请通过右侧标高尺或下方入口切换楼层。</span>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:6px;">
                ${Be.slice(0,6).map(ze=>`<button type="button" class="pacom-btn" data-nav-scope="floor:${Ee(N.projectId)}:${Ee(N.buildingId)}:${Ee(ze.id)}">${Ee(ze.name)}</button>`).join("")}
              </div>
            </div>
          </div>
        `;const be=we?K.filter(ze=>ze.floorId===we.id):[],ge=be.filter(ze=>ze.connectivity==="online").length,Ae=we&&z.devices.has(we.id)?"设备数据不完整":be.length>0?`在线 ${ge}/${be.length}`:"暂无设备";return`
        <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 68px 72px 24px; cursor:default;">
          <div style="position:relative; display:inline-block;">
            <img class="pacom-plan-img" src="${Ee(W.imageUrl)}" alt="${Ee(W.name)} 整栋实景图" style="max-height:74vh;" />
            ${we?`<button type="button" class="pacom-pin is-selected" style="left:52%; top:38%; height:30px; padding:0 11px;" data-nav-scope="floor:${Ee(N.projectId)}:${Ee(N.buildingId)}:${Ee(we.id)}">
                    <span class="pacom-dot ${dt(we.id)||z.devices.has(we.id)||z.alarms.has(we.id)?"pacom-dot--warning":ge>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <span>${Ee(W.name)} ${Ee(we.name)} ｜ ${Ae}</span>
                  </button>`:""}
          </div>
        </div>
      `}const U=o.floors.find(W=>W.id===N.floorId),C=o.buildings.find(W=>W.id===N.buildingId),V=R();return`
      <div class="pacom-canvas-stage" data-role="canvas-stage">
        ${ie?`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                <div class="pacom-alert-banner">${Ee(ie)}（已严格保留当前楼层上下文，不静默跳转到其他楼层）</div>
              </div>`:U?.plan?.imageUrl?`<div class="pacom-canvas-viewport" data-role="canvas-viewport" style="transform: translate(${We}px, ${at}px) scale(${ee});">
                <div class="pacom-plan-wrap">
                  <img class="pacom-plan-img" src="${Ee(U.plan.imageUrl)}" alt="${Ee(C?.name??"楼宇")} ${Ee(U.name)} 平面图" />
                  ${si(U,V,{selectedId:q,action:"filter-zone",detail:W=>{if(D==="devices")return"";const we=K.filter(be=>be.floorId===U.id&&be.logicalZoneId===W.id).map(be=>be.telemetry[D]).filter(be=>be&&!be.stale);if(D==="temp"){const be=we.flatMap(ge=>typeof ge.value=="number"&&ge.unit==="°C"?[ge.value]:[]);return be.length?`${(be.reduce((ge,Ae)=>ge+Ae,0)/be.length).toFixed(1)} °C`:"暂无温度数据"}const Be=we.flatMap(be=>typeof be.value=="boolean"?[be.value]:[]);return Be.length?Be.some(Boolean)?"有人":"无人":"暂无占用数据"}})}
                  ${K.filter(W=>W.planPoint).map(W=>{const we=ue.some(ze=>ze.deviceId===W.id&&ze.status==="active"),Be=g==="alarms",be=q!=="all"&&W.logicalZoneId!==q||Be&&!we,ge=Be&&we?"background:var(--pacom-status-critical);":"",Ae=W.planPoint.y*100;return`
                        <button type="button" class="pacom-pin ${W.id===ae&&fe?"is-selected":""} ${W.connectivity==="offline"?"pacom-pin--offline":""} ${be?"pacom-pin--dimmed":""}"
                          style="left:${(W.planPoint.x*100).toFixed(2)}%; top:${Ae.toFixed(2)}%; ${ge}"
                          data-pin-device="${Ee(W.id)}" title="${Ee(W.name)}">
                          <span class="pacom-dot ${we?"pacom-dot--critical":ba(W.connectivity,!!W.hardwareBinding).dot}"></span>
                          <span>${Ee(rl(W))}</span>
                        </button>`}).join("")}
                </div>
              </div>`:`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                  <div class="dep-empty-card" style="max-width:440px;">
                    <div class="dep-empty-icon">${Ce("layers",20)}</div>
                    <strong role="heading" aria-level="2" style="font-size:16px; line-height:24px; color:var(--pacom-text-primary);">${Ee(C?.name??"")} ${Ee(U?.name??"当前楼层")} 暂未上传 2D 平面底图</strong>
                    <span class="pacom-row-sub">完成底图上传与设备标记后，即可在此实时查看点位与控制设备。</span>
                    ${a.scope.visibleModules.includes("deployment")?`<a class="pacom-btn pacom-btn--primary" style="text-decoration:none;" href="#deployment?sec=floors&floor=${encodeURIComponent(U?.id??"")}">前往系统部署上传底图 →</a>`:""}
                  </div>
                </div>`}
      </div>
    `}function Ua(){if(y.level!=="floor"||!fe)return"";const h=K.find(Qe=>Qe.id===ae);if(!h)return"";const M=h.category==="lighting",N=h.category==="hvac",U=ns(h,"dimming"),C=typeof U=="number"?U:50,V=ns(h,"setpoint"),W=typeof V=="number"?V:24,we=T.has(h.id),Be=ue.filter(Qe=>Qe.deviceId===h.id&&Qe.status==="active"),be=Le.filter(Qe=>Qe.deviceId===h.id&&Qe.status!=="closed"),ge=h.hardwareBinding?.gatewayId,Ae=ge?K.find(Qe=>Qe.id===ge)?.name??`已绑定网关（${ge}，详情不可见）`:"未绑定上游网关",ze=tt,nt=ba(h.connectivity,!!h.hardwareBinding),mt=E?M?[{label:"当前开关",value:C>0?"开启":"关闭"},{label:"当前亮度",value:`${C}%`},{label:"实时功率",value:C>0?`${Math.round(C*1.4)} W`:"0 W"},{label:"运行模式",value:we?"人工覆盖":"自动策略"}]:N?[{label:"室内温度",value:`${h.telemetry.temp?.value??"23.8"}°C`},{label:"设定温度",value:`${W.toFixed(1)}°C`},{label:"运行工况",value:h.connectivity==="online"?"制冷运行":"通信离线"},{label:"控制模式",value:we?"人工覆盖":"自动策略"}]:h.category==="sensor"?[{label:"实时温度",value:`${h.telemetry.temp?.value??"23.4"}°C`},{label:"相对湿度",value:`${h.telemetry.humidity?.value??"52"}%`},{label:"CO₂ 浓度",value:`${h.telemetry.co2?.value??"485"} ppm`},{label:"采集状态",value:h.connectivity==="online"?"正常上报":"断流异常"}]:[{label:"通信状态",value:h.connectivity==="online"?"已连通":"离线"},{label:"通信协议",value:h.hardwareBinding?.protocol.toUpperCase()??"BACNET"},{label:"网络地址",value:h.hardwareBinding?.networkAddress??"-"},{label:"心跳延迟",value:h.connectivity==="online"?"18 ms":"--"}]:Object.values(h.telemetry).map(Qe=>({label:Qe.label||Qe.key,value:ns(h,Qe.key)===null?"暂无数据":`${Qe.value}${Qe.unit??""}`}));return`
      <aside class="pacom-drawer" aria-label="设备详情与控制">
        <div class="pacom-drawer-head">
          <div style="min-width:0;">
            <h2 class="pacom-drawer-title">${Ee(h.name)}</h2>
            <div class="pacom-row-sub">${Ee(Re(h.logicalZoneId))} ｜ ${Ee(cl[h.category])}</div>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <span class="pacom-badge ${nt.cls}">
              ${nt.label}
            </span>
            <button type="button" class="pacom-drawer-close" data-role="close-drawer" aria-label="关闭设备详情" title="关闭（Esc）">
              ${Ce("x",16)}
            </button>
          </div>
        </div>

        <div class="pacom-tabs" role="tablist" aria-label="设备档案分页" style="width:100%; justify-content:space-between;">
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${je==="control"}" data-drawer-tab="control">控制与工况</button>
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${je==="trend"}" data-drawer-tab="trend">趋势与告警${Be.length>0?` (${Be.length})`:""}</button>
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${je==="profile"}" data-drawer-tab="profile">档案与图纸</button>
        </div>

        ${je==="control"?`
            <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:6px;">
              ${mt.length?"":'<p class="pacom-row-sub">暂无遥测数据</p>'}
              ${mt.map(Qe=>`
                  <div class="pacom-control-box" style="padding:8px 10px; gap:2px;">
                    <span class="pacom-row-sub">${Ee(Qe.label)}</span>
                    <strong style="font-size:13px; font-weight:500;">${Ee(Qe.value)}</strong>
                  </div>`).join("")}
            </div>

            ${N&&E?`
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
                    <text x="247" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">送风 ${W.toFixed(1)}°C</text>
                  </svg>
                </div>`:""}

            ${M||N?`
                <div class="pacom-control-box">
                  <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span role="heading" aria-level="3" style="font-size:13px;">实时控制（网关逐设备回读）</span>
                    ${we&&s?`<button type="button" class="pacom-btn pacom-btn--ghost" style="height:24px; padding:0 8px; font-size:12px;" data-release-override="${Ee(h.id)}">恢复自动策略</button>`:s?"":'<span class="pacom-badge pacom-badge--neutral">只读</span>'}
                  </div>
                  ${h.connectivity==="offline"?'<div class="pacom-row-sub" style="color:var(--pacom-status-warning);">当前设备离线，下发后将返回网关回读超时回执。</div>':""}
                  ${M?`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" data-ctrl-cmd="lighting.power" data-ctrl-val="true" ${s&&Sa(h,"lighting.power")&&!$e?"":"disabled"}>开灯</button>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="lighting.power" data-ctrl-val="false" ${s&&Sa(h,"lighting.power")&&!$e?"":"disabled"}>关灯</button>
                      </div>
                      <label style="font-size:12px; display:flex; flex-direction:column; gap:4px;">
                        亮度目标：<strong>${U===null&&!E?"待选择":`${C}%`}</strong>
                        <input type="range" name="ctrlDimming" min="0" max="100" step="10" value="${C}" data-ctrl-slider="lighting.dimming" ${s&&Sa(h,"lighting.dimming")&&!$e?"":"disabled"} />
                      </label>`:`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.power" data-ctrl-val="true" ${s&&Sa(h,"hvac.power")&&!$e?"":"disabled"}>开机</button>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.power" data-ctrl-val="false" ${s&&Sa(h,"hvac.power")&&!$e?"":"disabled"}>关机</button>
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <span style="font-size:12px;">设定温度：</span>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.setpoint" data-ctrl-val="${W-.5}" ${s&&Sa(h,"hvac.setpoint")&&typeof V=="number"&&!$e?"":"disabled"}>-0.5°C</button>
                        <strong>${W.toFixed(1)}°C</strong>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.setpoint" data-ctrl-val="${W+.5}" ${s&&Sa(h,"hvac.setpoint")&&typeof V=="number"&&!$e?"":"disabled"}>+0.5°C</button>
                      </div>`}
                </div>`:""}

            ${Q?`
                <div class="pacom-control-box">
                  <div style="font-size:12px; font-weight:500;">最近批次：<code>${Ee(Q.batchId)}</code></div>
                  <div class="pacom-receipt-list">
                    ${Q.receipts.map(Qe=>{const Ft=$d[Qe.status]??{text:Qe.status,badge:"pacom-badge--neutral"};return`
                          <div class="pacom-receipt-item">
                            <div>
                              <div><strong>${Ee(Qe.deviceId)}</strong> ｜ ${Ee(Qe.command)} → ${Ee(Qe.targetValue)}</div>
                              ${Qe.errorMessage?`<div style="color:var(--pacom-status-critical);">${Ee(Qe.errorMessage)}</div>`:""}
                            </div>
                            <span class="pacom-badge ${Ft.badge}">${Ft.text}</span>
                          </div>`}).join("")}
                  </div>
                </div>`:""}`:je==="trend"?`
              <div class="pacom-control-box" style="padding:10px 12px; gap:6px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span class="pacom-row-sub">近 24 小时趋势（${M?"亮度 %":N?"温度 °C":h.category==="sensor"?"室内温度 °C":"链路延迟 ms"}）</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost" style="height:22px; padding:0 6px; font-size:12px;" data-go-timeseries="${Ee(h.id)}">查看完整时序 →</button>
                </div>
                ${E?`<svg viewBox="0 0 280 48" style="width:100%; height:48px; display:block;">
                  <line x1="0" y1="24" x2="280" y2="24" stroke="var(--pacom-stroke-light)" stroke-dasharray="3 3" />
                  <polyline fill="none" stroke="${h.connectivity==="online"?"var(--pacom-accent-solid)":"var(--pacom-status-offline)"}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="${M?"0,38 40,38 80,16 120,12 160,14 200,20 240,14 280,16":N?"0,28 40,30 80,25 120,20 160,18 200,22 240,24 280,20":"0,24 40,25 80,23 120,21 160,20 200,22 240,21 280,22"}" />
                </svg>`:'<span class="pacom-row-sub">暂无已接入的历史趋势</span>'}
              </div>

              <div class="pacom-control-box" style="gap:6px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span role="heading" aria-level="3" style="font-size:12px;">本机活跃告警与未结工单</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost" style="height:22px; padding:0 6px; font-size:12px;" data-go-alarms="1">告警工单 →</button>
                </div>
                ${Be.length===0&&be.length===0?`<div class="pacom-row-sub">${Je||Fe?"告警或工单读取不完整":"当前设备没有未处理告警或未结工单。"}</div>`:`${Be.map(Qe=>`
                          <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-alarm-id="${Ee(Qe.id)}">
                            <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${Ee(Qe.title)}</span>
                            <span class="pacom-badge pacom-badge--warning">去诊断 →</span>
                          </button>`).join("")}${be.map(Qe=>`
                          <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-wo-id="${Ee(Qe.id)}">
                            <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${Ee(Qe.title)}</span>
                            <span class="pacom-badge pacom-badge--accent">查看工单 →</span>
                          </button>`).join("")}`}
              </div>`:`
              <div class="pacom-control-box" style="gap:6px;">
                <span role="heading" aria-level="3" style="font-size:12px;">上下游拓扑关系（Twin Relationships）</span>
                <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap; font-size:12px;">
                  <span class="pacom-badge pacom-badge--neutral">${Ee(Ae)}</span>
                  <span class="pacom-row-sub">→</span>
                  <span class="pacom-badge pacom-badge--accent">${Ee(rl(h))}</span>
                  <span class="pacom-row-sub">→</span>
                  <span class="pacom-badge pacom-badge--online">${Ee(Re(h.logicalZoneId).replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</span>
                </div>
              </div>

              <div class="pacom-control-box" style="gap:6px;">
                <span role="heading" aria-level="3" style="font-size:12px;">关联竣工图纸与设备手册</span>
                ${Oe?`<div class="pacom-info-banner">${Ee(Oe)}</div>`:""}
                ${ze.length===0?`<div class="pacom-row-sub">${Ie?Ee(Ie):"当前楼层尚未上传竣工图纸或设备手册。"}</div>`:ze.map(Qe=>`
                          <div class="pacom-receipt-item">
                            <span style="font-size:12px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${Ee(Qe.name)}">${Ee(Qe.name)}</span>
                            <button type="button" class="pacom-btn" style="height:24px; padding:0 8px; font-size:11px;" data-drawer-doc-id="${Ee(Qe.id)}">查阅</button>
                          </div>`).join("")}
              </div>

              <details class="pacom-tech-details" open>
                <summary><span>技术标识与硬件绑定</span>${Ce("chevron-down",12)}</summary>
                <div class="pacom-kv-grid">
                  <span class="pacom-kv-label">设备编号</span><span><code>${Ee(h.id)}</code> ｜ v${h.version}</span>
                  <span class="pacom-kv-label">图上点位</span><span>${h.planPoint?`x=${h.planPoint.x.toFixed(2)}, y=${h.planPoint.y.toFixed(2)} (图 v${h.planPoint.planVersion})`:"未标记"}</span>
                  <span class="pacom-kv-label">物理安装</span><span>${h.physicalInstalled?"现场已确认":"待现场复核"}</span>
                  <span class="pacom-kv-label">硬件绑定</span><span>${h.hardwareBinding?`${h.hardwareBinding.protocol.toUpperCase()} ｜ ${h.hardwareBinding.networkAddress}`:"未绑定"}</span>
                </div>
              </details>`}
      </aside>
    `}function la(h,M){const N=re==="week",U=K.flatMap(V=>{const W=V.telemetry.temp;return V.connectivity==="online"&&W&&!W.stale&&(!W.unit||["°C","℃","C"].includes(W.unit))&&typeof W.value=="number"&&Number.isFinite(W.value)?[W.value]:[]}),C=U.length?`${Number((U.reduce((V,W)=>V+W,0)/U.length).toFixed(1))}°C`:"暂无数据";return{isWeek:N,periodTitle:N?"本周运行汇总简报":"今日值班晨报",filename:N?"pacom-weekly-briefing.txt":"pacom-daily-briefing.txt",weatherLine:E?"广州 26°C 多云 ｜ 湿度 64% ｜ 舒适度达标 96.2%":"室外气象：暂无数据 ｜ 舒适度：暂无数据",energyLabel:N?"本周累计节能":"昨日能耗偏差",energyValue:E?N?"-7.1%（省 ¥342）":"-6.4%（省 ¥48）":"暂无数据",tempDisplay:C,onlineDisplay:Se("devices",`${h}/${K.length}`),alarmDisplay:Se("alarms",M),offlineCount:Se("devices",K.filter(V=>V.connectivity==="offline").length),overrideCount:K.filter(V=>T.has(V.id)).length,openWorkOrderCount:Se("orders",Le.filter(V=>V.status!=="closed").length)}}function ln(h,M){if(!Y)return"";const N=la(h,M),U=ue.filter(C=>C.status==="active").slice(0,2);return`
      <div class="pacom-briefing-pop" style="width:420px; top:48px; right:20px;" role="dialog" aria-label="运行简报" data-role="briefing-pop">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
          <div>
            <strong role="heading" aria-level="2" style="font-size:14px;">${Ee(Ne(y))} ${N.periodTitle}</strong>
            <div class="pacom-row-sub">${Ee(N.weatherLine)}</div>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <div class="pacom-tabs" role="group" aria-label="值班简报期间">
              <button type="button" class="pacom-tab" style="height:24px; padding:0 8px; font-size:12px;" aria-pressed="${!N.isWeek}" data-briefing-period="today">今日值班</button>
              <button type="button" class="pacom-tab" style="height:24px; padding:0 8px; font-size:12px;" aria-pressed="${N.isWeek}" data-briefing-period="week">本周汇总</button>
            </div>
            <button type="button" class="pacom-drawer-close" data-toggle-briefing="1" aria-label="关闭简报">${Ce("x",16)}</button>
          </div>
        </div>
        <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:6px;">
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">${N.energyLabel}</span><strong style="color:${E?"var(--pacom-status-online)":"var(--pacom-text-secondary)"};">${Ee(N.energyValue)}</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">当前测点均温 / 在线设备</span><strong>${Ee(N.tempDisplay)} ｜ ${N.onlineDisplay}</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">待处理告警 / 离线</span><strong style="color:var(--pacom-status-warning);">${N.alarmDisplay} 告警 ｜ ${N.offlineCount} 离线</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">本次确认覆盖 / 未结工单</span><strong>${N.overrideCount} 覆盖 ｜ ${N.openWorkOrderCount} 工单</strong></div>
        </div>
        ${U.length>0?`<div style="display:flex; flex-direction:column; gap:5px;">
                <span class="pacom-row-sub" role="heading" aria-level="3">优先关注事项（点击直达）</span>
                ${U.map(C=>`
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
    `}function kt(){if(ss(e,kt)||b&&x.deferWhileComposing(kt))return;if(k.disconnect(),Ze){La(e,"home",{scrollContext:[y],body:`<div class="pacom-workspace-tools">${x.render({placement:"content",tree:o,session:a,scope:y,isOpen:b})}</div><p class="pacom-empty" role="status">正在读取当前空间…</p>`}),Rt();return}if(o.projects.length===0){const V=a.scope.canEditDeployment&&a.scope.visibleModules.includes("deployment");La(e,"home",{scrollContext:[y],body:sn(V,!!t.createProject,"layers","home")}),e.querySelector("[data-go-create-first-project]")?.addEventListener("click",()=>{window.location.hash="#deployment?sec=projects&new=project"}),e.querySelector("[data-go-account]")?.addEventListener("click",()=>{window.location.hash="#account"});return}const h=ue.filter(V=>V.status==="active").length,M=K.filter(V=>V.connectivity==="online").length,N=la(M,h),U=[];Je&&U.push(Je),Fe&&U.push(Fe),X.length>0&&U.push(...X);const C=N.tempDisplay!=="暂无数据"?`${N.onlineDisplay} 在线 ｜ ${N.tempDisplay} ｜ 简报`:`${N.onlineDisplay} 在线 ｜ 简报`;La(e,"home",{scrollContext:[y],body:`
          <div class="pacom-workspace-tools">
            ${x.render({placement:"content",tree:o,session:a,scope:y,alarmFloorIds:Array.from(new Set(ue.filter(V=>V.status==="active").map(V=>V.floorId))),isOpen:b})}
            <div class="pacom-workspace-actions">
              ${ie?'<span class="pacom-badge pacom-badge--warning"><span class="pacom-dot pacom-dot--warning"></span>设备数据异常</span>':`<button type="button" class="pacom-pulse-btn" data-toggle-briefing="1" aria-expanded="${Y}" title="点击查看运行简报">
                      <span class="pacom-dot ${U.length>0?"pacom-dot--warning":"pacom-dot--online"}"></span>
                      <span>${Ee(C)}</span>
                      <span style="display:inline-flex; color:var(--pacom-text-secondary);">${wd}</span>
                    </button>`}
            </div>
            ${ln(M,h)}
          </div>

        ${Ye?'<p class="pacom-info-banner" role="status">实时连接已中断，重连后将重新读取设备和回执。</p>':""}
        ${se?`<p class="pacom-info-banner" role="status">${Ee(se)}</p>`:""}

        <div class="pacom-home-pane-switch pacom-tabs" role="group" aria-label="首页视图">
          <button type="button" class="pacom-tab" data-home-pane="list" aria-pressed="${ve==="list"}">列表</button>
          <button type="button" class="pacom-tab" data-home-pane="canvas" aria-pressed="${ve==="canvas"}">${y.level==="floor"?"楼层图":y.level==="building"?"楼宇图":"地图"}</button>
        </div>
        <div class="pacom-home-split" data-pane="${ve}">
          ${qa(h)}
          <div class="pacom-splitter" role="separator" tabindex="0" aria-controls="home-directory" aria-label="调整首页列表宽度" aria-orientation="vertical"></div>
          <section class="pacom-spatial-stage">
          ${U.length>0?`<div class="pacom-alert-banner" data-role="partial-load-banner" style="position:absolute; top:12px; left:50%; transform:translateX(-50%); z-index:22; max-width:min(760px, 90%);">
                  部分数据读取受限或失败：${Ee(U.slice(0,3).join("；"))}${U.length>3?` 等 ${U.length} 项`:""}
                </div>`:""}
          ${Aa()}
          ${Tt()}
          ${Ut(M,h)}
          ${Ua()}
          </section>
        </div>
    `}),gt()}function Rt(){x.bind(e,{onToggle:()=>{b=!b,b&&(Y=!1),kt(),b&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{b=!1},onPick:h=>{b=!1,pe(h)}})}function ta(){fe=!1,qe&&(ve=qe.pane),kt();const h=e.querySelector(".pacom-list");h&&qe&&(h.scrollTop=qe.scrollTop);const M=qe?.attribute??"data-pin-device",N=qe?.value??ae,U=[...e.querySelectorAll("["+M+"]")].find(V=>V.getAttribute(M)===N),C=e.querySelector("button.pacom-path-trigger")??e.querySelector("#home-content");(U?.getClientRects().length?U:C)?.focus({preventScroll:!0}),qe=void 0}function gt(){Rt(),e.querySelectorAll("[data-nav-scope]").forEach(C=>{C.addEventListener("click",V=>{if(V.stopPropagation(),C.dataset.navScope){const W=Nt(C.dataset.navScope);W.level==="floor"&&(ve="canvas"),pe(W)}})}),k.bind(e),e.querySelectorAll("[data-home-pane]").forEach(C=>{C.addEventListener("click",()=>{ve=C.dataset.homePane==="canvas"?"canvas":"list",kt(),e.querySelector(`[data-home-pane="${ve}"]`)?.focus({preventScroll:!0})})}),e.querySelectorAll("[data-hud-tab]").forEach(C=>{C.addEventListener("click",()=>{g=C.dataset.hudTab,m="",kt(),e.querySelector(`[data-hud-tab="${g}"]`)?.focus({preventScroll:!0})})}),e.querySelector("[data-clear-directory]")?.addEventListener("click",()=>{m="",kt(),e.querySelector('[data-role="search"]')?.focus()});const h=e.querySelector('[data-role="search"]');Pa(h,C=>{m=C.currentTarget.value,Kt()}),e.querySelector('[data-role="category"]')?.addEventListener("change",C=>{$=C.currentTarget.value,kt()}),e.querySelectorAll("[data-filter-zone]").forEach(C=>{C.addEventListener("click",V=>{V.stopPropagation(),q=C.dataset.filterZone??"all",kt()})});for(const C of["data-select-device","data-pin-device","data-locate-device"])e.querySelectorAll("["+C+"]").forEach(V=>{V.addEventListener("click",W=>{const we=V.getAttribute(C);!we||!K.some(Be=>Be.id===we)||(W.stopPropagation(),qe={attribute:C,value:we,pane:C==="data-pin-device"?"canvas":"list",scrollTop:e.querySelector(".pacom-list")?.scrollTop??0},ae=we,fe=!0,ve="canvas",b=!1,Y=!1,kt(),e.querySelector('[data-role="close-drawer"]')?.focus({preventScroll:!0}))})});e.querySelectorAll("[data-check-device]").forEach(C=>{C.addEventListener("change",()=>{const V=C.dataset.checkDevice;V&&(C.checked&&K.some(W=>W.id===V&&Sa(W,"lighting.power"))?B.add(V):B.delete(V),kt(),[...e.querySelectorAll("[data-check-device]")].find(W=>W.dataset.checkDevice===V)?.focus({preventScroll:!0}))})}),e.querySelector('[data-role="close-drawer"]')?.addEventListener("click",ta),e.querySelectorAll("[data-drawer-tab]").forEach(C=>{C.addEventListener("click",()=>{je=C.dataset.drawerTab??"control",Oe="",kt()})}),e.querySelectorAll("[data-drawer-doc-id]").forEach(C=>{C.addEventListener("click",async()=>{const V=C.dataset.drawerDocId??"",W=tt.find(ge=>ge.id===V);if(!W)return;const we=F,Be=ae,be=()=>!w&&we===F&&fe&&je==="profile"&&ae===Be;try{const ge=await sr(t,W);if(!be())return;ir(W.name,ge.blob),Oe="已下载「"+W.name+"」。"}catch(ge){if(!be())return;Oe="附件读取失败。"+(ge instanceof Error?ge.message:String(ge))}kt()})}),e.querySelectorAll("[data-briefing-period]").forEach(C=>{C.addEventListener("click",()=>{re=C.dataset.briefingPeriod??"today",kt()})}),e.querySelectorAll("[data-go-alarm-id]").forEach(C=>{C.addEventListener("click",()=>{const V=C.dataset.goAlarmId??"",W=ue.find(we=>we.id===V)?.floorId;window.location.hash=V&&W?"#alarms?"+new URLSearchParams({alarm:V,floor:W}):"#alarms"})}),e.querySelectorAll("[data-go-wo-id]").forEach(C=>{C.addEventListener("click",()=>{const V=C.dataset.goWoId??"",W=Le.find(we=>we.id===V)?.floorId;window.location.hash=V&&W?"#alarms?"+new URLSearchParams({wo:V,floor:W}):"#alarms"})}),e.querySelector("[data-release-override]")?.addEventListener("click",C=>{const V=C.currentTarget.dataset.releaseOverride;V&&Pt([V],"device.restore_auto",!0)}),e.querySelectorAll("[data-zone-power]").forEach(C=>{C.addEventListener("click",V=>{V.stopPropagation();const W=C.dataset.zonePower,we=C.dataset.zoneVal==="true";if(!W)return;const Be=K.filter(ge=>ge.logicalZoneId===W&&ge.category==="lighting").map(ge=>ge.id),be=K.filter(ge=>ge.logicalZoneId===W&&ge.category==="hvac").map(ge=>ge.id);Be.length?Pt(Be,"lighting.power",we):be.length&&Pt(be,"hvac.power",we)})}),e.querySelectorAll("[data-go-alarms]").forEach(C=>{C.addEventListener("click",()=>{window.location.hash="#alarms"})}),e.querySelectorAll("[data-go-analysis]").forEach(C=>{C.addEventListener("click",()=>{const V=C.dataset.goAnalysis||"energy";window.location.hash=`#analysis?cat=${encodeURIComponent(V)}`})}),e.querySelectorAll("[data-go-timeseries]").forEach(C=>{C.addEventListener("click",()=>{const V=C.dataset.goTimeseries||"";window.location.hash=`#analysis?tab=timeseries&device=${encodeURIComponent(V)}`})}),e.querySelectorAll("[data-toggle-briefing]").forEach(C=>{C.addEventListener("click",V=>{V.stopPropagation(),Y=!Y,Y&&(b=!1),kt()})}),e.querySelector("[data-export-briefing]")?.addEventListener("click",()=>{const C=K.filter(Ae=>Ae.connectivity==="online").length,V=ue.filter(Ae=>Ae.status==="active").length,W=la(C,V),we=[`PACOM Station ${W.periodTitle}（${Ne(y)}）`,`生成时间：${new Date().toLocaleString("zh-CN")}`,W.weatherLine,`${W.energyLabel}：${W.energyValue}`,`当前有效测点均温：${W.tempDisplay}`,`设备在线：${W.onlineDisplay}（离线 ${W.offlineCount} 台）`,`待处理告警：${W.alarmDisplay}`,`本次确认人工覆盖：${W.overrideCount} 台 ｜ 未结工单：${W.openWorkOrderCount} 项`].join(`
`),Be=new Blob([we],{type:"text/plain;charset=utf-8;"}),be=URL.createObjectURL(Be),ge=document.createElement("a");ge.href=be,ge.download=W.filename,ge.click(),URL.revokeObjectURL(be)}),e.querySelectorAll("[data-ctrl-cmd]").forEach(C=>{C.addEventListener("click",()=>{if(!ae||!C.dataset.ctrlCmd)return;const V=C.dataset.ctrlVal??"",W=V==="true"?!0:V==="false"?!1:Number(V);Pt([ae],C.dataset.ctrlCmd,W)})});const M=e.querySelector("[data-ctrl-slider]");Ur(M),M?.addEventListener("change",C=>{const V=C.currentTarget;!ae||!V.dataset.ctrlSlider||Pt([ae],V.dataset.ctrlSlider,Number(V.value))}),e.querySelectorAll("[data-batch-cmd]").forEach(C=>{C.addEventListener("click",()=>{const V=Array.from(B),W=C.dataset.batchVal??"",we=W==="true"?!0:W==="false"?!1:W;Pt(V,C.dataset.batchCmd,we)})}),e.querySelectorAll("[data-ack-alarm]").forEach(C=>{C.addEventListener("click",async()=>{if(!C.dataset.ackAlarm||y.level!=="floor"||!r||!ue.some(Be=>Be.id===C.dataset.ackAlarm)||C.disabled)return;C.disabled=!0;const V=y.floorId,W=F;let we=!1;try{await t.acknowledgeAlarm(C.dataset.ackAlarm,"首页快速确认"),we=!0;const Be=await t.listAlarms(V);if(w||W!==F||y.level!=="floor"||y.floorId!==V)return;Te=Be,H(V),se="",z.alarms.delete(V),Je=null,kt()}catch(Be){if(w||W!==F)return;we&&(Je=j(Be,"告警列表"),z.alarms.add(V)),se=we?"已确认，告警列表刷新失败。":j(Be,"告警确认"),kt()}})}),e.querySelectorAll("[data-canvas-layer]").forEach(C=>{C.addEventListener("click",()=>{const V=C.dataset.canvasLayer;V&&(D=V,kt())})}),e.querySelectorAll("[data-zoom]").forEach(C=>{C.addEventListener("click",()=>{const V=C.dataset.zoom;V==="in"?ee=Math.min(2.6,Number((ee+.2).toFixed(2))):V==="out"?ee=Math.max(.6,Number((ee-.2).toFixed(2))):(ee=1,We=0,at=0),At()})}),e.querySelector('[data-role="elevation-scrubber"]')?.addEventListener("wheel",C=>{C.preventDefault();const V=y;if(V.level!=="building"&&V.level!=="floor")return;const W=ce(V.buildingId),we=[...c?[{level:"building",projectId:V.projectId,buildingId:V.buildingId}]:[],...W.map(ge=>({level:"floor",projectId:V.projectId,buildingId:V.buildingId,floorId:ge.id}))],Be=we.findIndex(ge=>ge.level==="building"?V.level==="building":ge.level==="floor"&&V.level==="floor"&&ge.floorId===V.floorId);if(Be<0)return;const be=Math.max(0,Math.min(we.length-1,Be+(C.deltaY>0?1:-1)));be!==Be&&we[be]&&pe(we[be])},{passive:!1});const U=e.querySelector('[data-role="canvas-stage"]');if(U&&!ie){let C=!1,V=!1,W=0,we=0,Be=0,be=0;U.addEventListener("pointerdown",Ae=>{Ae.target?.closest("button, [data-filter-zone], input, select, .pacom-drawer")||(C=!0,V=!1,W=Ae.clientX,we=Ae.clientY,Be=We,be=at,U.classList.add("is-panning"),U.setPointerCapture?.(Ae.pointerId))}),U.addEventListener("pointermove",Ae=>{if(!C)return;const ze=Ae.clientX-W,nt=Ae.clientY-we;(Math.abs(ze)>3||Math.abs(nt)>3)&&(V=!0),We=Be+ze,at=be+nt,At()});const ge=()=>{C&&(C=!1,U.classList.remove("is-panning"),!V&&(b||Y)&&(b=!1,Y=!1,kt()))};U.addEventListener("pointerup",ge),U.addEventListener("pointercancel",ge),U.addEventListener("wheel",Ae=>{Ae.preventDefault();const ze=Ae.deltaY<0?.12:-.12;ee=Math.max(.6,Math.min(2.6,Number((ee+ze).toFixed(2)))),At()},{passive:!1}),U.addEventListener("dblclick",Ae=>{Ae.target?.closest("button")||(ee=1,We=0,at=0,At())})}else e.querySelector(".pacom-spatial-stage")?.addEventListener("click",C=>{C.target?.closest("button, [data-filter-zone], input, select, .pacom-space-popover, .pacom-briefing-pop")||(b||Y)&&(b=!1,Y=!1,kt())})}const St=h=>{if(h.key==="Escape")if(b||Y){const M=b?"button.pacom-path-trigger":"[data-toggle-briefing]";b=!1,Y=!1,kt(),e.querySelector(M)?.focus({preventScroll:!0})}else fe&&ta()};return e.addEventListener("keydown",St),await pe(y,!0),()=>{w=!0,k.disconnect(),F+=1,vt&&(vt(),vt=null),e.removeEventListener("keydown",St)}}const xd=new Set(["lighting","hvac","alarm_rules"]),pl={lighting:"照明",hvac:"暖通",alarm_rules:"告警",cbm:"工时维保"},Zo=[{id:"comfort",title:"舒适优先",badge:"100% 准点达温",desc:"所有功能区在入驻时刻前全部达到设定温度，适合重要接待与精密实验时段。",estSaving:"预计节能 4%–6%",predictedStart:"08:02（提前 28 分钟）",savedHours:"2.4 小时"},{id:"balanced",title:"均衡节能（推荐）",badge:"动态预冷/预热",desc:"结合室外气象与历史热特性智能推迟开机，兼顾实验与办公舒适度。",estSaving:"预计节能 10%–14%",predictedStart:"08:12（推迟 18 分钟）",savedHours:"6.5 小时"},{id:"savings",title:"极致节能",badge:"无人区零新风",desc:"优先保障核心有人员区域，非占用区自动切入值守温区并降低新风负荷。",estSaving:"预计节能 16%–22%",predictedStart:"08:21（推迟 27 分钟）",savedHours:"10.8 小时"}];function kd(e){const t=new Set;for(const a of e.actions)a.command.startsWith("lighting")?t.add("照明"):a.command.startsWith("hvac")?t.add("暖通"):t.add("综合");return Array.from(t)}function Id(e,t,a){const o=a?"var(--pacom-accent-solid)":"var(--pacom-text-muted)";return`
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
  `}function ul(e,t){return e?t.startsWith("lighting.")&&e.category!=="lighting"?{ok:!1,error:`设备「${e.name}」不支持照明指令（${t}）。`}:t.startsWith("hvac.")&&e.category!=="hvac"?{ok:!1,error:`设备「${e.name}」不支持暖通空调指令（${t}）。`}:e.category!=="lighting"&&e.category!=="hvac"?{ok:!1,error:`设备「${e.name}」为只读或基础设施类型，不支持场景控制指令。`}:{ok:!0}:{ok:!1,error:"目标设备不存在或不属于当前目标楼层。"}}function vr(e){return e?.category==="hvac"?[{value:"hvac.setpoint",label:"空调设温 (°C)",defaultVal:"24"}]:e?.category==="lighting"?[{value:"lighting.dimming",label:"照明调光 (%)",defaultVal:"60"},{value:"lighting.power",label:"照明开关 (true/false)",defaultVal:"true"}]:[{value:"lighting.dimming",label:"照明调光 (%)",defaultVal:"60"},{value:"lighting.power",label:"照明开关 (true/false)",defaultVal:"true"},{value:"hvac.setpoint",label:"空调设温 (°C)",defaultVal:"24"}]}function Go(e){const a=vr(e)[0];return{deviceId:e?.id??"",command:a.value,targetValue:a.defaultVal}}function jd(e){return e.receipts.length?e.receipts.some(t=>t.status==="timeout"||t.status==="failed"||t.status==="rejected")?"timeout":e.receipts.every(t=>t.status==="verified_success")?"verified":"pending":"pending"}function ml(e,t){if(!e.batchId||e.floorId!==t.floorId)throw new Error("场景回执范围不一致。");const a=[...t.actions];for(const o of e.receipts){const s=a.findIndex(r=>r.deviceId===o.deviceId&&r.command===o.command&&r.targetValue===o.targetValue);if(s<0)throw new Error("场景回执的设备、指令或目标值不一致。");a.splice(s,1)}return a.length||e.receipts.some(o=>!["verified_success","timeout","failed","rejected"].includes(o.status))?"pending":jd(e)}function Ed(e,t){const a=t.trim();if(e==="lighting.power"){const s=a.toLowerCase();return s==="true"?{ok:!0,value:!0}:s==="false"?{ok:!0,value:!1}:{ok:!1,error:"照明开关目标值仅支持 true 或 false。"}}if(e==="lighting.dimming"){if(!a)return{ok:!1,error:"照明调光目标值不能为空，请输入 0–100 的数值。"};const s=Number(a);return Number.isFinite(s)?s<0||s>100?{ok:!1,error:`照明调光目标值 ${s} 超出允许范围（0–100%）。`}:{ok:!0,value:s}:{ok:!1,error:`无效的照明调光目标值「${a}」，请输入 0–100 的数值。`}}if(e==="hvac.setpoint"){if(!a)return{ok:!1,error:"空调设定温度不能为空，请输入 16–32°C 的数值。"};const s=Number(a);return Number.isFinite(s)?s<16||s>32?{ok:!1,error:`空调设定温度 ${s}°C 超出允许范围（16–32°C）。`}:{ok:!0,value:s}:{ok:!1,error:`无效的空调设定温度「${a}」，请输入 16–32°C 的数值。`}}if(!a)return{ok:!1,error:`指令 ${e} 的目标值不能为空。`};const o=Number(a);return Number.isFinite(o)?{ok:!0,value:o}:{ok:!1,error:`指令 ${e} 的目标值「${a}」无效。`}}function Ld(e,t){const a=e.floors.find(r=>r.id===t);if(!a)return t;const o=e.buildings.find(r=>r.id===a.buildingId);return[(o?e.projects.find(r=>r.id===o.projectId):void 0)?.name,o?.name,a.name].filter(Boolean).join(" / ")}function Cd(e,t){const a=e.floors.find(s=>s.id===t);return a?e.buildings.find(s=>s.id===a.buildingId)?.projectId??"":""}function fl(e,t){if(t.level==="floor"&&e.floors.some(o=>o.id===t.floorId)){const o=e.floors.find(i=>i.id===t.floorId),s=e.buildings.find(i=>i.id===o.buildingId);return{projectId:s?.projectId??"",scopeFloorIds:[o.id],defaultCreateFloorId:o.id,scopeLabel:[s?.name,o.name].filter(Boolean).join(" ")||o.name}}if(t.level==="building"&&e.buildings.some(o=>o.id===t.buildingId)){const o=e.buildings.find(r=>r.id===t.buildingId),s=e.floors.filter(r=>r.buildingId===o.id).map(r=>r.id);return{projectId:o.projectId,scopeFloorIds:s,defaultCreateFloorId:s[0]??"",scopeLabel:o.name}}if(t.level==="project"&&e.projects.some(o=>o.id===t.projectId)){const o=e.projects.find(i=>i.id===t.projectId),s=new Set(e.buildings.filter(i=>i.projectId===o.id).map(i=>i.id)),r=e.floors.filter(i=>s.has(i.buildingId)).map(i=>i.id);return{projectId:o.id,scopeFloorIds:r,defaultCreateFloorId:r[0]??"",scopeLabel:o.name}}return{projectId:"",scopeFloorIds:e.floors.map(o=>o.id),defaultCreateFloorId:"",scopeLabel:"全部项目"}}const Ko={projectId:"",calendar:{projectId:"",version:1,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:""},rules:[]};async function qd(e,t,a){let o=on();const s=Yn();let r=!1;const i=await t.getSpatialTree(),p=Na(i,a.scope);let v=fl(p,o),f=v.projectId,c=v.scopeFloorIds,u=v.defaultCreateFloorId,y=v.scopeLabel,g=[],k=Ko,x=[];const b=new Map,m=new Set,$=new Map;function q(){m.clear(),$.forEach(He=>He()),$.clear()}let te=0,de=!1,ne=!1,oe="",le="manual",G="balanced",ae="all",fe=null,qe="",ve=!1,je="",Oe="",Y=!1,re=!1,D="all",E=null,T="",B="";const K=t.mode==="demo",ue=new Set,Le=new Map;let tt=0,Q="",ie=K?[{id:"ov-hvac-01",name:"东侧实验区 FCU-01",reason:"现场手动设为 22.5°C（剩 2h 18m 自动释放）"}]:[];const Je=K?[{id:"cmd-1",at:"今日 12:15",source:"自动排程",device:"西侧办公区主照明",action:"调光 → 50%",status:"verified"},{id:"cmd-2",at:"今日 10:42",source:"条件联动",device:"东侧实验区 FCU-01",action:"节能设定 → 24.5°C",status:"overridden"},{id:"cmd-3",at:"今日 08:12",source:"自动排程",device:"当前楼层空调机组",action:"OSS 动态预冷启动",status:"verified"},{id:"cmd-4",at:"昨日 21:30",source:"自动排程",device:"西侧办公区 VAV-02",action:"夜间关停",status:"timeout"}]:[],Fe=K?[{id:"cbm-fcu-01",name:"FCU 滤网清洗与风机轴承检查",equipment:"东侧实验区 FCU-01",runtimeHours:482,thresholdHours:500,enabled:!0,lastReset:"2026-09-14（CMMS 关单自动重置）"},{id:"cbm-vav-02",name:"VAV 执行器行程标定与风阀巡检",equipment:"西侧办公区 VAV-02",runtimeHours:310,thresholdHours:600,enabled:!0,lastReset:"2026-10-02（CMMS 关单自动重置）"}]:[];let X=[];function F(){return u?b.get(u)??[]:[]}function me(){return K?[{id:"sch-morning",name:"工作日早间预冷与公区启动",windowLabel:`周一至周五 ｜ ${k.calendar.workdayStart} – ${k.calendar.workdayEnd}（节假日跳过）`,scope:`${y} 全部空调与公区照明`,ossManaged:!0,startHour:8.5,endHour:18.5,enabled:!0},{id:"sch-noon",name:"午间办公区柔光节能（50%）",windowLabel:"周一至周五 ｜ 12:15 – 13:45",scope:`${y} 开放办公区照明`,ossManaged:!1,startHour:12.25,endHour:13.75,enabled:!0},{id:"sch-night",name:"夜间值守巡检与非必要回路关闭",windowLabel:`每日 ｜ ${k.calendar.nightGuardStart} – 次日 ${k.calendar.nightGuardEnd}`,scope:`${y} 非实验室区域`,ossManaged:!1,startHour:21.5,endHour:6.5,enabled:!0}]:[]}let Ze=[];async function se(){const He=++te,Pe=[...c],Te=f;ne=!0,q();let O=!1;const[H,z,Se]=await Promise.all([Promise.allSettled(Pe.map(Ye=>t.listScenes(Ye))),Te?t.getRuntimeSettings(Te).catch(()=>(O=!0,Ko)):Promise.resolve(Ko),Promise.allSettled(Pe.map(Ye=>t.getFloorDevices(Ye)))]);if(de||He!==te)return;ue.clear();const _=[];Te&&(z.projectId!==Te||z.rules.some(Ye=>Ye.projectId!==Te))&&(O=!0),tt=H.filter(Ye=>Ye.status==="rejected").length,O&&_.push("项目策略读取失败");const ee=new Map;H.forEach((Ye,vt)=>{const w=Pe[vt];Ye.status==="fulfilled"&&a.scope.allowedZoneIds?.length&&Se[vt]?.status==="rejected"&&tt++,Ye.status==="rejected"&&_.push(`${p.floors.find(R=>R.id===w)?.name??w} 场景读取失败`);const j=Se[vt],P=new Set(ka(j?.status==="fulfilled"?j.value:[],w,a.scope).map(R=>R.id));if(Ye.status==="fulfilled")for(const R of Ye.value)R.floorId!==w||a.scope.allowedZoneIds?.length&&!R.actions.every(ce=>P.has(ce.deviceId))||ee.has(R.id)||ee.set(R.id,R)}),g=Array.from(ee.values()),k=O?Ko:z,oe=O?"":Te,b.clear();const We=[];Pe.forEach((Ye,vt)=>{const w=Se[vt];w?.status!=="fulfilled"&&(ue.add(Ye),_.push(`${p.floors.find(P=>P.id===Ye)?.name??Ye} 设备读取失败`));const j=w?.status==="fulfilled"?ka(w.value,Ye,a.scope):[];b.set(Ye,j),We.push(...j)}),x=We,Q=_.join("；"),(!u||!Pe.includes(u))&&(u=v.defaultCreateFloorId);const at=F();X=[Go(at[0])],Ze=me(),ne=!1;for(const[Ye,vt]of Le)Pe.includes(vt.scene.floorId)?Ie(Ye,vt.scene.floorId,He):Le.delete(Ye)}function Ie(He,Pe,Te){const O=async H=>{const z=Le.get(H);if(de||Te!==te||!z||z.scene.floorId!==Pe)return;const Se=++z.revision,_=()=>!de&&Te===te&&Le.get(H)===z&&z.revision===Se;try{const ee=await t.getControlBatch(H);if(!_())return;if(ee.batchId!==H)throw new Error("返回的回执批次不一致。");const We=ml(ee,z.scene),at=Je.find(Ye=>Ye.batchId===H);at&&(at.status=We),fe?.batchId===H&&(fe=ee),We!=="pending"&&(Le.delete(H),[...Le.values()].some(Ye=>Ye.scene.floorId===Pe)||($.get(Pe)?.(),$.delete(Pe),m.delete(Pe)))}catch(ee){if(!_())return;B=ee instanceof Error?ee.message:"回执读取失败。"}$e()};if(!$.has(Pe)){const H=t.subscribeFloorEvents(Pe,z=>{z.type==="control.receipt.updated"&&O(z.batchId)},()=>{m.delete(Pe);for(const[z,Se]of Le)Se.scene.floorId===Pe&&O(z)},()=>{!de&&Te===te&&(m.add(Pe),$e())});$.set(Pe,H)}O(He)}await se();function $e(){if(ss(e,$e)||r&&s.deferWhileComposing($e))return;const He=qe.trim().toLowerCase(),Pe=He?g.filter(w=>`${w.name} ${w.description}`.toLowerCase().includes(He)):g,Te=k.rules.filter(w=>xd.has(w.category)),O=ae==="all"?Te:ae==="cbm"?[]:Te.filter(w=>w.category===ae),H=ae==="all"||ae==="cbm",z=D==="issues"?Je.filter(w=>w.status!=="verified"):Je,Se=Zo.find(w=>w.id===G)??Zo[1],_=a.scope.canControlDevices,ee=a.scope.canEditScenes,We=a.scope.canEditSettings,at=a.scope.activeOverrides.find(w=>w.module==="settings"&&w.status==="active");La(e,"scenes",{scrollContext:[le,o],body:`
          <div class="pacom-workspace-tools">
            ${s.render({placement:"content",tree:p,session:a,scope:o,isOpen:r})}
            <div class="pacom-workspace-actions">
              ${le==="rules"?We?at?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>':""}
              ${K?`<button type="button" class="pacom-badge ${ie.length>0?"pacom-badge--warning":"pacom-badge--online"}" style="border:0; cursor:pointer; height:26px; padding:0 10px;" data-toggle-overrides="1" title="安全优先级：人工覆盖 > 快捷场景 > 条件联动 > 排程与节能">
                ${ie.length>0?`人工覆盖中：${ie.length} 台 ${Ce("chevron-down",12)}`:`全部自动托管 ${Ce("check",12)}`}
              </button>`:""}
              <button type="button" class="pacom-btn ${re?"pacom-btn--primary":""}" data-toggle-cmdlog="1">执行日志（${Je.length}）</button>
              ${le==="manual"?`<button class="pacom-btn pacom-btn--primary" data-toggle-create="1" ${ee?"":"disabled"}>${ve?"收起表单":"+ 新建场景"}</button>`:le==="schedule_oss"?'<button class="pacom-btn" data-go-settings="1">调整工作日历 →</button>':""}
            </div>
        ${Y?`
            <div class="pacom-briefing-pop" style="width:380px;" role="dialog" aria-label="人工覆盖设备管理">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <div>
                  <strong role="heading" aria-level="2" style="font-size:14px;">人工覆盖中设备<span class="pacom-heading-count">（${ie.length}）</span></strong>
                  <div class="pacom-row-sub">自动排程与节能策略已暂停，释放后恢复托管</div>
                </div>
                <button type="button" class="pacom-drawer-close" data-toggle-overrides="1" aria-label="关闭">${Ce("x",16)}</button>
              </div>
              ${ie.length===0?'<div class="pacom-info-banner">当前无人工覆盖设备，所有可控设备均按自动策略运行。</div>':ie.map(w=>`
                        <div class="pacom-receipt-item">
                          <div>
                            <div style="font-weight:500; font-size:13px;">${n(w.name)}</div>
                            <div class="pacom-row-sub">${n(w.reason)}</div>
                          </div>
                          <button type="button" class="pacom-btn" data-release-one="${n(w.id)}" ${_?"":"disabled"}>恢复自动</button>
                        </div>`).join("")}
              ${ie.length>0?`<button type="button" class="pacom-btn pacom-btn--primary" data-release-all-overrides="1" ${_?"":"disabled"}>一键全部恢复自动策略</button>`:""}
            </div>`:""}

          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="场景分类">
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${le==="manual"}" data-scene-tab="manual">快捷场景${tt===0?`（${g.length}）`:tt<c.length?`（已读 ${g.length}）`:""}</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${le==="schedule_oss"}" data-scene-tab="schedule_oss">排程与节能</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${le==="rules"}" data-scene-tab="rules">条件联动（${Te.length+Fe.length}）</button>
          </nav>

        ${re?`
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
                  <button class="pacom-tab" aria-pressed="${D==="all"}" data-log-filter="all">全部（${Je.length}）</button>
                  <button class="pacom-tab" aria-pressed="${D==="issues"}" data-log-filter="issues">异常与被覆盖</button>
                </div>
                <span class="pacom-row-sub">共 ${z.length} 条</span>
              </div>
              ${!K&&!z.length?'<p class="pacom-row-sub">本次访问尚无符合条件的执行记录。</p>':""}
              <div style="flex:1; overflow-y:auto; padding:12px 18px; display:flex; flex-direction:column; gap:8px;">
                ${z.map(w=>`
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
          ${T?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${n(T)}</span></div>`:""}
          ${m.size?'<div class="pacom-alert-banner" role="status">场景回执连接已中断，重连后核对未完成的设备。</div>':""}
          ${Q?`<div class="pacom-alert-banner" role="status">${n(Q)} <button class="pacom-btn" data-retry-scenes>重新读取</button></div>`:""}
          ${B?`<div class="pacom-alert-banner">${n(B)}</div>`:""}

          ${le==="manual"?`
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
                            ${fe.receipts.map(w=>`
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

              ${ve?(()=>{const w=F();return`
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
                              <select class="pacom-select" name="createFloorId" data-create-floor aria-label="目标楼层" ${ne?"disabled":""}>
                                <option value="" disabled ${u?"":"selected"}>选择目标楼层</option>
                                ${c.map(j=>`<option value="${n(j)}" ${j===u?"selected":""}>${n(Ld(p,j))}</option>`).join("")}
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
                          <span class="pacom-setting-title">联动动作列表（${X.length} 条）</span>
                          <button type="button" class="pacom-btn" data-add-draft-action="1" ${ne||w.length===0?"disabled":""}>+ 添加动作行</button>
                        </div>
                        ${w.length===0?'<div class="pacom-info-banner">当前目标楼层暂无可控设备，无法添加场景动作。</div>':X.map((j,P)=>{const R=w.find(xe=>xe.id===j.deviceId)??w[0],ce=vr(R);return`
                            <div class="pacom-scene-action-fields">
                              <select class="pacom-select" name="draftDevice-${P}" data-draft-dev="${P}" aria-label="目标设备" ${ne?"disabled":""}>
                                ${w.map(xe=>`<option value="${n(xe.id)}" ${xe.id===j.deviceId?"selected":""}>${n(xe.name)}</option>`).join("")}
                              </select>
                              <select class="pacom-select" name="draftCommand-${P}" data-draft-cmd="${P}" aria-label="执行指令" ${ne?"disabled":""}>
                                ${ce.map(xe=>`<option value="${xe.value}" ${j.command===xe.value?"selected":""}>${n(xe.label)}</option>`).join("")}
                              </select>
                              <input class="pacom-input" name="draftTargetValue-${P}" data-draft-val="${P}" value="${n(j.targetValue)}" placeholder="目标值" aria-label="目标值" ${ne?"disabled":""} />
                              <button type="button" class="pacom-btn pacom-btn--ghost" data-del-draft-action="${P}" ${X.length<=1?"disabled":""}>移除</button>
                            </div>`}).join("")}
                      </div>
                      <div class="pacom-setting-row" style="justify-content:flex-end;">
                        <button class="pacom-btn" type="button" data-toggle-create="1">取消</button>
                        <button class="pacom-btn pacom-btn--primary" type="submit" ${!ee||ne||!u||w.length===0?"disabled":""}>保存场景</button>
                      </div>
                    </form>
                  </section>`})():""}

              <div class="pacom-table-toolbar" style="padding:0; border:0;">
                <input class="pacom-input" name="sceneSearch" style="max-width:300px;" data-scene-search placeholder="搜索快捷场景名称或说明…" value="${n(qe)}" aria-label="搜索快捷场景" />
                <span class="pacom-row-sub">${tt?"已读取的场景":`共 ${Pe.length} 个一键场景`}</span>
              </div>

              <div class="pacom-scene-grid">
                ${Pe.length===0?`<div class="pacom-card" style="grid-column:1/-1;"><div class="pacom-empty-state"><strong>${tt?"当前范围的场景尚未读全":"暂无匹配场景"}</strong><span>可清空搜索条件或点击右上角新建快捷场景。</span></div></div>`:Pe.map(w=>{const j=kd(w),P=w.actions.slice(0,3).map(R=>{const ce=x.find(De=>De.id===R.deviceId)?.name.replace(/^东侧实验区\s*|^西侧办公区\s*/,"")??R.deviceId,xe=R.command==="lighting.dimming"?`亮度 ${R.targetValue}%`:R.command==="hvac.setpoint"?`设温 ${R.targetValue}°C`:R.targetValue?"开启":"关闭";return`<span class="pacom-badge pacom-badge--neutral">${n(ce)} → ${n(xe)}</span>`}).join("");return`
                            <section class="pacom-card" style="gap:10px;">
                              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                                <strong role="heading" aria-level="2" style="font-size:15px;">${n(w.name)}</strong>
                                <div style="display:flex; gap:4px; flex-wrap:wrap;">
                                  ${j.map(R=>`<span class="pacom-badge pacom-badge--accent">${n(R)}</span>`).join("")}
                                  <span class="pacom-badge pacom-badge--neutral">${w.actions.length} 动作</span>
                                </div>
                              </div>
                              <p style="margin:0; font-size:13px; color:var(--pacom-text-secondary); line-height:20px;">${n(w.description)}</p>
                              <div style="display:flex; gap:6px; flex-wrap:wrap;">${P}</div>
                              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle); margin-top:auto;">
                                <div class="pacom-row-sub">
                                  最近执行：${n(w.lastExecutedAt?w.lastExecutedAt.slice(5,16).replace("T"," "):"尚未执行")}
                                </div>
                                <button class="pacom-btn pacom-btn--primary" data-exec-scene="${n(w.id)}" ${_?"":"disabled"}>一键执行</button>
                              </div>
                            </section>`}).join("")}
              </div>`:le==="schedule_oss"?K?`
                <div class="pacom-kpi-strip pacom-kpi-strip--3" role="region" aria-label="优化启停运行状态">
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">当前优化启停模式</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${Se.title}</div>
                    <span class="pacom-kpi-delta">${Se.estSaving}</span>
                  </div>
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">明日预测预启动时刻</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${Se.predictedStart}</div>
                    <span class="pacom-kpi-delta">结合室外气象与热惯性动态计算</span>
                  </div>
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">本周累计节省运行工时</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${Se.savedHours}</div>
                    <span class="pacom-kpi-delta">当前人工覆盖挂起：${ie.length} 台</span>
                  </div>
                </div>

                <section class="pacom-section">
                  <div class="pacom-section-head">
                    <h2 class="pacom-section-title">智能启停节能策略（OSS）</h2>
                    <span class="pacom-row-sub">作用于下方标记为「OSS 托管」的排程</span>
                  </div>
                  <div class="pacom-mode-grid">
                    ${Zo.map(w=>`
                      <button type="button" class="pacom-mode-card" aria-pressed="${G===w.id}" data-oss-mode="${w.id}" ${_?"":"disabled"}>
                        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                          <strong role="heading" aria-level="3" style="font-size:15px;">${w.title}</strong>
                          <span class="pacom-badge ${G===w.id?"pacom-badge--online":"pacom-badge--neutral"}">${G===w.id?"当前生效":w.badge}</span>
                        </div>
                        <span class="pacom-setting-desc">${w.desc}</span>
                        <span class="pacom-row-sub" style="margin-top:4px; color:var(--pacom-text-primary); font-weight:500;">${w.estSaving}</span>
                      </button>`).join("")}
                  </div>
                </section>

                <section class="pacom-section">
                  <div class="pacom-section-head">
                    <h2 class="pacom-section-title">${n(y)} 自动排程时间表</h2>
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
                          ${Ze.map(w=>`
                              <tr>
                                <td>
                                  <div style="font-weight:500; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                    <span>${n(w.name)}</span>
                                    ${w.ossManaged?'<span class="pacom-badge pacom-badge--accent">OSS 托管</span>':""}
                                  </div>
                                  <div class="pacom-row-sub">${n(w.windowLabel)}</div>
                                </td>
                                <td>${Id(w.startHour,w.endHour,w.enabled)}</td>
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
                      ${["all","lighting","hvac","alarm_rules","cbm"].map(w=>{const j=w==="all"?"全部":pl[w]??w,P=w==="all"?Te.length+Fe.length:w==="cbm"?Fe.length:Te.filter(R=>R.category===w).length;return`
                            <button type="button" class="pacom-tab" aria-pressed="${ae===w}" data-rule-cat="${w}">
                              <span>${j}</span><span class="pacom-count-num">${P}</span>
                            </button>`}).join("")}
                    </div>
                  </div>
                  <div class="pacom-settings-card">
                    ${O.map(w=>{const j=E===w.id;return`
                          <div class="pacom-setting-row" style="flex-direction:column; align-items:stretch; gap:10px;">
                            <div style="display:flex; align-items:center; justify-content:space-between; gap:16px; flex-wrap:wrap;">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">
                                  <span class="pacom-badge pacom-badge--accent">${n(pl[w.category]??w.category)}</span>
                                  <span>${n(w.name)}</span>
                                  <span class="pacom-badge pacom-badge--neutral">v${w.version}</span>
                                </span>
                                <span class="pacom-setting-desc">${n(w.summary)} ｜ 范围：${n(w.scopeLabel)} ｜ 回执：${n(w.receiptSummary??"暂无回执")}</span>
                              </div>
                              <div class="pacom-setting-control">
                                <button type="button" class="pacom-btn pacom-btn--ghost" data-expand-rule="${n(w.id)}">${j?"收起逻辑":"查看逻辑"}</button>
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
                                  ${We?"":"disabled"}
                                >
                                  <span class="pacom-switch-thumb"></span>
                                </button>
                              </div>
                            </div>
                            ${j?`
                                <div class="pacom-control-box" style="gap:6px; font-size:12px;">
                                  ${K?`<div><strong>IF 触发条件：</strong>${w.category==="hvac"?"室外气象/室内 CO₂ 连续 10 分钟超出舒适基线":w.category==="lighting"?"功能区连续 15 分钟无人占用且照度 > 350 lx":"监测点连续 3 个心跳周期越限或断流"}</div>
                                  <div><strong>THEN 执行动作：</strong>自动下发边界内节能指令并等待网关逐设备回读（人工覆盖状态自动跳过）</div>`:`<div>${n(w.summary)}</div>`}
                                  <div class="pacom-row-sub">作用范围：${n(w.scopeLabel)} ｜ 当前版本：v${w.version} ｜ 最近同步：${n(w.receiptSummary??"暂无回执")}</div>
                                </div>`:""}
                          </div>`}).join("")}
                    ${H?Fe.map(w=>{const j=Math.min(100,Math.round(w.runtimeHours/w.thresholdHours*100));return`
                                <div class="pacom-setting-row">
                                  <div class="pacom-setting-meta" style="gap:6px;">
                                    <span class="pacom-setting-title">
                                      <span class="pacom-badge pacom-badge--online">工时维保 CBM</span>
                                      <span>${n(w.name)}</span>
                                      <span class="pacom-badge ${j>=90?"pacom-badge--warning":"pacom-badge--neutral"}">${w.runtimeHours} / ${w.thresholdHours} h（${j}%）</span>
                                    </span>
                                    <div class="pacom-progress-track" style="max-width:340px;">
                                      <div class="pacom-progress-fill" style="width:${j}%; background:${j>=90?"var(--pacom-status-warning)":"var(--pacom-status-online)"};"></div>
                                    </div>
                                    <span class="pacom-setting-desc">绑定设备：${n(w.equipment)} ｜ 上次重置：${n(w.lastReset)}</span>
                                  </div>
                                  <div class="pacom-setting-control">
                                    <span class="pacom-row-sub">${w.enabled?"监测中":"已停用"}</span>
                                    <button type="button" class="pacom-switch" role="switch" aria-checked="${w.enabled}" data-toggle-cbm="${n(w.id)}" aria-label="切换 ${n(w.name)}" ${We?"":"disabled"}>
                                      <span class="pacom-switch-thumb"></span>
                                    </button>
                                  </div>
                                </div>`}).join(""):""}
                  </div>
                </section>`}
        </div>
    `}),s.bind(e,{onToggle:()=>{r=!r,$e(),r&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{r=!1},onPick:w=>{o=w,r=!1,v=fl(p,w),f=v.projectId,c=v.scopeFloorIds,u=v.defaultCreateFloorId,y=v.scopeLabel,fe=null,K||(Je.length=0),Le.clear(),Q="",T="",B="",ne=!0,$e(),se().then(()=>$e())}}),e.querySelectorAll("[data-scene-tab]").forEach(w=>{w.addEventListener("click",()=>{le=w.dataset.sceneTab??"manual",T="",$e()})}),e.querySelectorAll("[data-toggle-overrides]").forEach(w=>{w.addEventListener("click",()=>{Y=!Y,$e()})}),e.querySelector("[data-release-all-overrides]")?.addEventListener("click",()=>{_&&(ie=[],T="已释放全部人工覆盖设备，自动节能策略已恢复托管。",$e())}),e.querySelectorAll("[data-release-one]").forEach(w=>{w.addEventListener("click",()=>{if(!_)return;const j=w.dataset.releaseOne;ie=ie.filter(P=>P.id!==j),T="已恢复该设备的自动策略托管。",$e()})}),e.querySelectorAll("[data-toggle-cmdlog]").forEach(w=>{w.addEventListener("click",()=>{re=!re,$e()})}),e.querySelectorAll("[data-log-filter]").forEach(w=>{w.addEventListener("click",()=>{D=w.dataset.logFilter??"all",$e()})}),e.querySelector("[data-close-batch]")?.addEventListener("click",()=>{fe=null,$e()}),e.querySelector("[data-go-settings]")?.addEventListener("click",()=>{window.location.hash="#settings"}),e.querySelectorAll("[data-oss-mode]").forEach(w=>{w.addEventListener("click",()=>{if(!_)return;const j=w.dataset.ossMode;if(!j)return;G=j;const P=Zo.find(R=>R.id===j);T=`已切换至「${P?.title??j}」模式（明日预测启动 ${P?.predictedStart??""}）。`,$e()})}),e.querySelectorAll("[data-toggle-schedule]").forEach(w=>{w.addEventListener("click",()=>{if(!_)return;const j=w.dataset.toggleSchedule,P=Ze.find(R=>R.id===j);P&&(P.enabled=!P.enabled,T=`排程「${P.name}」已${P.enabled?"恢复启用":"临时暂停"}。`,$e())})}),e.querySelectorAll("[data-rule-cat]").forEach(w=>{w.addEventListener("click",()=>{ae=w.dataset.ruleCat??"all",$e()})}),e.querySelectorAll("[data-expand-rule]").forEach(w=>{w.addEventListener("click",()=>{const j=w.dataset.expandRule??null;E=E===j?null:j,$e()})}),e.querySelectorAll("[data-toggle-cbm]").forEach(w=>{w.addEventListener("click",()=>{if(!We)return;const j=Fe.find(P=>P.id===w.dataset.toggleCbm);j&&(j.enabled=!j.enabled,T=`工时维保规则「${j.name}」已${j.enabled?"启用":"停用"}。`,$e())})}),e.querySelectorAll("[data-toggle-strategy-rule]").forEach(w=>{w.addEventListener("click",async()=>{const j=f,P=te,R=w.dataset.toggleStrategyRule,ce=k.rules.find(xe=>xe.id===R&&xe.projectId===j);if(!(!We||!ce||ne||oe!==j||o.level==="all-projects")){B="";try{if(await t.toggleRuntimeRule(ce.id,w.dataset.ruleNext==="true",ce.version),de||P!==te)return;const xe=await t.getRuntimeSettings(j);if(de||P!==te)return;if(xe.projectId!==j||xe.rules.some(De=>De.projectId!==j))throw new Error("返回的规则范围与当前项目不一致。");k=xe,T="条件联动规则已更新。"}catch(xe){if(de||P!==te)return;B=xe instanceof Error?xe.message:String(xe)}$e()}})}),e.querySelectorAll("[data-toggle-create]").forEach(w=>{w.addEventListener("click",()=>{!ee&&!ve||(ve=!ve,$e())})}),e.querySelector("[data-create-floor]")?.addEventListener("change",w=>{const j=w.currentTarget.value;if(c.includes(j)){u=j;const P=F();X=[Go(P[0])],B="",$e()}});const Ye=e.querySelector('[data-role="new-scene-form"]');Ye?.querySelector('input[name="name"]')?.addEventListener("input",w=>{je=w.currentTarget.value}),Ye?.querySelector('input[name="description"]')?.addEventListener("input",w=>{Oe=w.currentTarget.value}),e.querySelector("[data-add-draft-action]")?.addEventListener("click",()=>{if(!ee||ne)return;const w=F();X.push(Go(w[0])),$e()}),e.querySelectorAll("[data-del-draft-action]").forEach(w=>{w.addEventListener("click",()=>{if(!ee)return;const j=Number(w.dataset.delDraftAction);X.length>1&&(X.splice(j,1),$e())})}),e.querySelectorAll("[data-draft-dev]").forEach(w=>{w.addEventListener("change",()=>{if(!ee)return;const j=X[Number(w.dataset.draftDev)];if(!j)return;j.deviceId=w.value;const P=F().find(R=>R.id===w.value);if(P&&!ul(P,j.command).ok){const R=Go(P);j.command=R.command,j.targetValue=R.targetValue}$e()})}),e.querySelectorAll("[data-draft-cmd]").forEach(w=>{w.addEventListener("change",()=>{if(!ee)return;const j=X[Number(w.dataset.draftCmd)];j&&(j.command=w.value)})}),e.querySelectorAll("[data-draft-val]").forEach(w=>{w.addEventListener("change",()=>{if(!ee)return;const j=X[Number(w.dataset.draftVal)];j&&(j.targetValue=w.value)})});const vt=e.querySelector("[data-scene-search]");Pa(vt,w=>{const j=w.currentTarget,P=j.selectionStart??j.value.length;qe=j.value,$e();const R=e.querySelector("[data-scene-search]");R&&(R.focus(),R.setSelectionRange(P,P))}),e.querySelector("[data-retry-scenes]")?.addEventListener("click",()=>void se().then($e)),e.querySelectorAll("[data-exec-scene]").forEach(w=>{w.addEventListener("click",async()=>{if(!_)return;B="";const j=g.find(R=>R.id===w.dataset.execScene),P=te;try{if(!j||ne||ue.has(j.floorId)||w.disabled)return;w.disabled=!0;const R=await t.executeScene(j.id);if(de||P!==te)return;const ce=ml(R,j);ce==="pending"&&(Le.set(R.batchId,{scene:j,revision:0}),Ie(R.batchId,j.floorId,P)),fe=R,j.lastExecutedAt=R.createdAt,Je.unshift({id:`cmd-${Date.now()}`,batchId:fe.batchId,at:"刚刚",source:"快捷场景",device:j?.name??"快捷场景",action:`${fe.receipts.length} 台设备联动下发`,status:ce}),$e()}catch(R){if(de||P!==te)return;B=R instanceof Error?R.message:String(R),$e()}})}),e.querySelector('[data-role="new-scene-form"]')?.addEventListener("submit",async w=>{if(w.preventDefault(),!ee||ne)return;const j=new FormData(w.currentTarget);je=String(j.get("name")??je),Oe=String(j.get("description")??Oe),B="";const P=u,R=P?Cd(p,P):"";if(!R||!P||!c.includes(P)){B="当前无可用的已授权项目或楼层，无法创建场景。",$e();return}const ce=F(),xe=[];for(let De=0;De<X.length;De++){const Ne=X[De];if(!Ne.deviceId){B=`第 ${De+1} 条动作未选择有效目标设备。`,$e();return}const it=ce.find(pe=>pe.id===Ne.deviceId);if(!it||it.floorId&&it.floorId!==P){B=`第 ${De+1} 条动作的目标设备不属于当前目标楼层，请重新选择。`,$e();return}const dt=ul(it,Ne.command);if(!dt.ok){B=`第 ${De+1} 条动作指令与设备能力不匹配：${dt.error}`,$e();return}const ke=Ed(Ne.command,Ne.targetValue);if(!ke.ok){B=`第 ${De+1} 条动作参数无效：${ke.error}`,$e();return}xe.push({deviceId:Ne.deviceId,command:Ne.command,targetValue:ke.value})}try{await t.createScene({projectId:R,floorId:P,name:je,description:Oe,actions:xe}),je="",Oe="",await se(),ve=!1,T=`快捷场景已保存（共绑定 ${xe.length} 条联动动作）。`,$e()}catch(De){B=De instanceof Error?De.message:String(De),$e()}})}$e();const Ke=()=>{de||(de=!0,window.removeEventListener("hashchange",Ke),te+=1,q())};return window.addEventListener("hashchange",Ke,{once:!0}),Ke}function Ad(e){return`<section class="pacom-settings-card pacom-project-directory" aria-label="可访问项目">
    <h3 class="pacom-section-title">项目 <span>${e.projects.length}</span></h3>
    ${e.projects.map(t=>{const a=e.buildings.filter(o=>o.projectId===t.id);return`<button type="button" class="pacom-project-directory-row" data-global-space-pick="project:${n(t.id)}">
        <span><strong>${n(t.name)}</strong><small>${n([...new Set([t.province,t.city].filter(Boolean))].join(""))}</small></span>
        <span>${a.length} 栋可见楼宇 ${Ce("chevron-right",16)}</span></button>`}).join("")}
  </section>`}const vl={calendar:{label:"工作时间",icon:"calendar",subtitle:"配置工作日作息时段、夜间值守窗口、法定节假日跳过与特殊例外日期。"},energy_weather:{label:"能耗计费",icon:"zap",subtitle:"维护室外气象数据源、计费与能效面积、电价计费模式及区域电网碳排放因子。"},guardrails:{label:"控制参数",icon:"shield-check",subtitle:"设定空调温区安全限值、人工覆盖自动释放时长、指令回读超时及默认参数模板。"},notifications:{label:"消息通知",icon:"bell",subtitle:"管理每日晨间简报、夜间静默免打扰、按工作组分流推送及超时自动派单规则。"}};function uo(e,t){return e.length===0?'<div class="pacom-empty-state"><strong>暂无关联策略项</strong><span>当前分类下尚未绑定后台规则。</span></div>':e.map(a=>`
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
      </div>`).join("")}async function Md(e,t,a){let o="calendar",s=on();const r=Yn();let i=!1;const p=Na(await t.getSpatialTree(),a.scope);function v(D){return D.level!=="all-projects"&&p.projects.some(E=>E.id===D.projectId)?D.projectId:""}function f(D=""){return{projectId:D,calendar:{projectId:D,version:1,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:""},rules:[]}}function c(D){const E=p.projects.find(tt=>tt.id===D)?.name??"当前项目",B=p.buildings.filter(tt=>tt.projectId===D)[0],K=B?p.floors.find(tt=>tt.buildingId===B.id):void 0,ue=B?`${E} / ${B.name}`:E,Le=B&&K?`${B.name} ${K.name}`:ue;return[{id:"nr-1",groupName:"暖通运维组",scope:ue,severity:"严重与重要",channels:"短信 + 站内",enabled:!0},{id:"nr-2",groupName:"强电照明组",scope:Le,severity:"仅严重告警",channels:"站内 + 邮件",enabled:!0},{id:"nr-3",groupName:"园区物业值班组",scope:`${E}（全项目）`,severity:"全部告警",channels:"站内横幅",enabled:!0}]}let u=v(s),y="",g=0,k=!1,x="",b=f(""),m=b.calendar.workdayStart,$=b.calendar.workdayEnd,q=!0,te=[];const de=[{id:"sd-1",date:"2026-11-28",label:"实验室周末科研加班",mode:"保持工作日工况"}];let ne="flat";const oe=t.mode!=="demo",le={weatherSource:"regional_station",billingArea:"34656.3",tariffYuan:"0.86",tariffPeak:"1.18",tariffFlat:"0.78",tariffValley:"0.36",carbonFactor:"0.5271"},G={minTemp:"20",maxTemp:"27",overrideAutoRelease:"4h",readbackTimeoutSec:"10"},ae={enabled:!0,delayMin:"15",defaultGroup:"暖通运维组",deduplicate:!0},fe={dailyDigest:!0,dailyDigestTime:"08:30",quietHours:!0};let qe=c(u),ve="",je="";async function Oe(D,E=!0){const T=++g;if(u=D,y="",k=!!D,x="",te=[],ve="",je="",qe=c(D),!D){b=f(""),m=b.calendar.workdayStart,$=b.calendar.workdayEnd,k=!1,re();return}E&&re();try{const B=await t.getRuntimeSettings(D);if(T!==g||u!==D)return;b={...B,projectId:D,calendar:{...B.calendar,projectId:D}},y=D,m=b.calendar.workdayStart,$=b.calendar.workdayEnd,k=!1,re()}catch(B){if(T!==g||u!==D)return;const K=ga(B);y="",b=f(""),k=!1,x=K.status==="forbidden"?"当前账号无权查看该项目运行设置（403）":`运行设置加载失败：${K.detail}`,re()}}function Y(){return`
      <nav class="pacom-unified-rail" aria-label="运行设置菜单">
          ${["calendar","energy_weather","guardrails","notifications"].map(E=>{const T=vl[E];return`
                <button type="button" class="pacom-unified-item" aria-current="${o===E}" data-stab="${E}">
                  ${Ce(T.icon,16)}
                  <span>${T.label}</span>
                </button>`}).join("")}
      </nav>
    `}function re(){if(i&&r.deferWhileComposing(re))return;const D=!!u&&!k&&!x&&y===u&&b.projectId===u,E=a.scope.canEditSettings&&D,T=a.scope.activeOverrides.find(Q=>Q.module==="settings"&&Q.status==="active"),B=p.projects.find(Q=>Q.id===u)?.name??"当前项目",K=D?b.rules.filter(Q=>Q.category==="weather_area"):[],ue=D?b.rules.filter(Q=>Q.category==="metering_carbon"):[],Le=D?b.rules.filter(Q=>Q.category==="templates"):[],tt=vl[o];La(e,"settings",{scrollContext:[o,u,s],menu:Y(),status:k?'<span class="pacom-badge pacom-badge--neutral">正在加载…</span>':a.scope.canEditSettings?T?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>',body:`
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head">
                <h2 class="pacom-unified-title">${tt.label}</h2>
                <p class="pacom-unified-subtitle">${tt.subtitle}</p>
              </div>
              ${r.render({placement:"content",tree:p,session:a,scope:s,maxGranularity:"project",isOpen:i})}
              ${T?`<div class="pacom-banner pacom-banner--ok">
                      <div class="pacom-banner-text">
                        <span class="pacom-banner-title">临时提权生效中（运行设置 ｜ ${T.durationHours}h）</span>
                        <span class="pacom-banner-sub">审批人：${n(T.approvedBy)} ｜ 到期自动收回：${n(T.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${n(T.reason)}</span>
                      </div>
                    </div>`:""}
              ${ve?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${n(ve)}</span></div>`:""}
              ${x?`<div class="pacom-alert-banner">${n(x)}</div>`:""}
              ${je?`<div class="pacom-alert-banner">${n(je)}</div>`:""}

              ${u?o==="calendar"?`
                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">工作时间与夜间值守基准</h2>
                      <span class="pacom-badge pacom-badge--neutral">${D?`版本 v${b.calendar.version}`:k?"加载中…":"未就绪"}</span>
                    </div>
                    <div class="pacom-settings-card">
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">工作日上班 / 下班时间</span>
                          <span class="pacom-setting-desc">驱动「场景 → 排程与节能」早间预冷及公区照明启停；晚于 21:30 将自动提示交叠冲突</span>
                        </div>
                        <div class="pacom-setting-control">
                          <input class="pacom-input" name="calWorkdayStart" style="width:116px;" type="time" data-cal-start value="${n(m)}" aria-label="工作日上班时间" ${E?"":"disabled"} />
                          <span class="pacom-row-sub">至</span>
                          <input class="pacom-input" name="calWorkdayEnd" style="width:116px;" type="time" data-cal-end value="${n($)}" aria-label="工作日下班时间" ${E?"":"disabled"} />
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
${oe?'<div class="pacom-row-sub">节假日与例外日期尚未接入。</div>':`                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">自动跳过中国法定节假日</span>
                          <span class="pacom-setting-desc">节假日期间自动挂起工作日早间启动排程，避免无人空转耗能</span>
                        </div>
                        <div class="pacom-setting-control">
                          <span class="pacom-row-sub">${q?"已开启":"已关闭"}</span>
                          <button type="button" class="pacom-switch" role="switch" aria-checked="${q}" data-toggle-holiday="1" aria-label="自动跳过法定节假日" ${E?"":"disabled"}>
                            <span class="pacom-switch-thumb"></span>
                          </button>
                        </div>
                      </div>
`}
                      <div class="pacom-setting-row" style="justify-content:flex-end;">
                        <button class="pacom-btn" data-preview-impact="1" ${D?"":"disabled"}>预览受影响规则</button>
                        <button class="pacom-btn pacom-btn--primary" data-save-cal="1" ${E?"":"disabled"}>保存并校验版本</button>
                      </div>
                    </div>
                  </section>

${oe?"":`                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">特殊例外日期（加班 / 接待覆盖默认日历）</h2>
                      <span class="pacom-row-sub">共 ${de.length} 条</span>
                    </div>
                    <div class="pacom-settings-card">
                      ${de.map(Q=>`
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title"><span>${n(Q.date)}</span><span class="pacom-badge pacom-badge--accent">${n(Q.mode)}</span></span>
                              <span class="pacom-setting-desc">${n(Q.label)}</span>
                            </div>
                            <button type="button" class="pacom-btn pacom-btn--ghost" data-del-sd="${n(Q.id)}" ${E?"":"disabled"}>移除</button>
                          </div>`).join("")}
                      <form data-add-sd-form class="pacom-setting-row pacom-calendar-exception">
                        <input class="pacom-input" name="date" type="date" required ${E?"":"disabled"} />
                        <input class="pacom-input" name="label" placeholder="说明（如：重要接待日 / 实验加班）" required ${E?"":"disabled"} />
                        <select class="pacom-select" name="mode" ${E?"":"disabled"}>
                          <option value="保持工作日工况">保持工作日工况</option>
                          <option value="全天节能值守">全天节能值守</option>
                        </select>
                        <button class="pacom-btn" type="submit" ${E?"":"disabled"}>+ 添加例外</button>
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
                      </section>`:""}`:oe?`<section class="pacom-section"><p class="pacom-empty-state" role="status">${o==="energy_weather"?"计费、气象基准参数尚未接入。":o==="guardrails"?"控制保护参数尚未接入。":"通知路由尚未接入。"}</p>${o==="energy_weather"?uo([...K,...ue],E):o==="guardrails"?uo(Le,E):""}</section>`:o==="energy_weather"?`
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
                            <select class="pacom-select" name="energyWeatherSource" data-energy-field="weatherSource" aria-label="室外气象数据源" ${!E||oe?"disabled":""}>
                              <option value="regional_station" ${le.weatherSource==="regional_station"?"selected":""}>区域气象站实况</option>
                              <option value="campus_sensor" ${le.weatherSource==="campus_sensor"?"selected":""}>园区屋顶自建气象站</option>
                            </select>
                          </div>
                        </div>
                        <div class="pacom-setting-row">
                          <div class="pacom-setting-meta">
                            <span class="pacom-setting-title">${n(B)}计费与能效面积（m²）</span>
                            <span class="pacom-setting-desc">用于计算单位面积能耗（EUI，kWh/m²）</span>
                          </div>
                          <div class="pacom-setting-control">
                            <input class="pacom-input" name="energyBillingArea" style="width:150px;" type="number" step="0.1" data-energy-field="billingArea" value="${n(le.billingArea)}" aria-label="计费面积" ${E?"":"disabled"} />
                          </div>
                        </div>
                        ${uo(K,E)}
                      </div>
                    </section>

                    <section class="pacom-section">
                      <div class="pacom-section-head">
                        <h2 class="pacom-section-title">电价与碳排口径</h2>
                        <div class="pacom-tabs" role="group" aria-label="电价方式">
                          <button class="pacom-tab" aria-pressed="${ne==="flat"}" data-tariff-mode="flat">单一综合电价</button>
                          <button class="pacom-tab" aria-pressed="${ne==="tou"}" data-tariff-mode="tou">峰平谷分时电价</button>
                        </div>
                      </div>
                      <div class="pacom-settings-card">
                        ${ne==="flat"?`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">综合电价参考（元 / kWh）</span>
                                <span class="pacom-setting-desc">用于数据分析中的月度节能金额估算</span>
                              </div>
                              <div class="pacom-setting-control">
                                <input class="pacom-input" name="energyTariffYuan" style="width:120px;" type="number" step="0.01" data-energy-field="tariffYuan" value="${n(le.tariffYuan)}" aria-label="综合电价" ${E?"":"disabled"} />
                              </div>
                            </div>`:`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">峰 / 平 / 谷分时电价（元 / kWh）</span>
                                <span class="pacom-setting-desc">峰段 10:00–12:00 / 14:00–19:00 ｜ 谷段 00:00–08:00，同步支撑峰谷负荷测算</span>
                              </div>
                              <div class="pacom-setting-control" style="gap:6px;">
                                <span class="pacom-row-sub">峰</span><input class="pacom-input" name="energyTariffPeak" style="width:74px;" type="number" step="0.01" data-energy-field="tariffPeak" value="${n(le.tariffPeak)}" aria-label="峰段电价" ${E?"":"disabled"} />
                                <span class="pacom-row-sub">平</span><input class="pacom-input" name="energyTariffFlat" style="width:74px;" type="number" step="0.01" data-energy-field="tariffFlat" value="${n(le.tariffFlat)}" aria-label="平段电价" ${E?"":"disabled"} />
                                <span class="pacom-row-sub">谷</span><input class="pacom-input" name="energyTariffValley" style="width:74px;" type="number" step="0.01" data-energy-field="tariffValley" value="${n(le.tariffValley)}" aria-label="谷段电价" ${E?"":"disabled"} />
                              </div>
                            </div>`}
                        <div class="pacom-setting-row">
                          <div class="pacom-setting-meta">
                            <span class="pacom-setting-title">区域电网碳排放因子</span>
                            <span class="pacom-setting-desc">按所选电网最新公布系数自动换算 kgCO₂e</span>
                          </div>
                          <div class="pacom-setting-control">
                            <select class="pacom-select" name="energyCarbonFactor" data-energy-field="carbonFactor" aria-label="电网碳排放因子" ${E?"":"disabled"}>
                              <option value="0.5271" ${le.carbonFactor==="0.5271"?"selected":""}>南方电网 0.5271 kgCO₂/kWh</option>
                              <option value="0.5703" ${le.carbonFactor==="0.5703"?"selected":""}>全国电网均值 0.5703 kgCO₂/kWh</option>
                            </select>
                          </div>
                        </div>
                        ${uo(ue,E)}
                        <div class="pacom-setting-row" style="justify-content:flex-end; gap:10px;">
                          ${oe?'<span class="pacom-row-sub">口径参数待后端持久化接口对接，当前只读</span>':""}
                          <button class="pacom-btn pacom-btn--primary" data-save-energy="1" ${!E||oe?"disabled":""}>保存口径参数</button>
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
                              <input class="pacom-input" name="guardMinTemp" style="width:72px;" type="number" data-guard-field="minTemp" value="${n(G.minTemp)}" aria-label="最低设定温度" ${E?"":"disabled"} />
                              <span class="pacom-row-sub">至</span>
                              <input class="pacom-input" name="guardMaxTemp" style="width:72px;" type="number" data-guard-field="maxTemp" value="${n(G.maxTemp)}" aria-label="最高设定温度" ${E?"":"disabled"} />
                              <span class="pacom-row-sub">°C</span>
                            </div>
                          </div>
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title">人工覆盖自动释放时长</span>
                              <span class="pacom-setting-desc">手动控设备进入「人工覆盖」后，到达时长自动交回自动策略，避免整周忘关</span>
                            </div>
                            <div class="pacom-setting-control">
                              <select class="pacom-select" name="guardOverrideAutoRelease" data-guard-field="overrideAutoRelease" aria-label="人工覆盖自动释放时长" ${E?"":"disabled"}>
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
                              <input class="pacom-input" name="guardReadbackTimeoutSec" style="width:90px;" type="number" min="3" max="60" data-guard-field="readbackTimeoutSec" value="${n(G.readbackTimeoutSec)}" aria-label="回读超时阈值" ${E?"":"disabled"} />
                              <span class="pacom-row-sub">秒</span>
                            </div>
                          </div>
                          <div class="pacom-setting-row" style="justify-content:flex-end; gap:10px;">
                            ${oe?'<span class="pacom-row-sub">保护参数待后端持久化接口对接，当前只读</span>':""}
                            <button class="pacom-btn pacom-btn--primary" data-save-guard="1" ${!E||oe?"disabled":""}>保存控制参数</button>
                          </div>
                        </div>
                      </section>

                      <section class="pacom-section">
                        <div class="pacom-section-head">
                          <h2 class="pacom-section-title">标准设备参数模板</h2>
                          <span class="pacom-row-sub">新设备入网时一键套用统一控制口径</span>
                        </div>
                        <div class="pacom-settings-card">
                          ${uo(Le,E)}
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
                              <input class="pacom-input" name="dailyDigestTime" style="width:116px;" type="time" data-digest-time value="${n(fe.dailyDigestTime)}" aria-label="每日简报发送时间" ${E?"":"disabled"} />
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${fe.dailyDigest}" data-notify-key="dailyDigest" aria-label="每日运行简报" ${E?"":"disabled"}>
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
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${fe.quietHours}" data-notify-key="quietHours" aria-label="夜间静默免打扰" ${E?"":"disabled"}>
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
                              <input class="pacom-input" name="autoWoDelayMin" style="width:72px;" type="number" data-auto-wo="delayMin" value="${n(ae.delayMin)}" aria-label="自动派单延迟分钟数" ${E?"":"disabled"} />
                              <span class="pacom-row-sub">分钟</span>
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${ae.enabled}" data-toggle-autowo="enabled" aria-label="开启严重告警自动转工单" ${E?"":"disabled"}>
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
                              <select class="pacom-select" name="autoWoDefaultGroup" data-auto-wo="defaultGroup" aria-label="默认处理组" ${E?"":"disabled"}>
                                <option value="暖通运维组" ${ae.defaultGroup==="暖通运维组"?"selected":""}>暖通运维组</option>
                                <option value="强电照明组" ${ae.defaultGroup==="强电照明组"?"selected":""}>强电照明组</option>
                                <option value="园区物业值班组" ${ae.defaultGroup==="园区物业值班组"?"selected":""}>园区物业值班组</option>
                              </select>
                              <span class="pacom-row-sub">防重</span>
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${ae.deduplicate}" data-toggle-autowo="deduplicate" aria-label="已有未结工单不重复建单" ${E?"":"disabled"}>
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
                                ${qe.map(Q=>`
                                    <tr>
                                      <td><strong>${n(Q.groupName)}</strong></td>
                                      <td>${n(Q.scope)}</td>
                                      <td><span class="pacom-badge pacom-badge--neutral">${n(Q.severity)}</span></td>
                                      <td><span class="pacom-badge pacom-badge--accent">${n(Q.channels)}</span></td>
                                      <td style="text-align:right;">
                                        <button type="button" class="pacom-switch" role="switch" aria-checked="${Q.enabled}" data-toggle-nr="${n(Q.id)}" aria-label="切换 ${n(Q.groupName)} 通知规则" ${E?"":"disabled"}>
                                          <span class="pacom-switch-thumb"></span>
                                        </button>
                                      </td>
                                    </tr>`).join("")}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </section>`:p.projects.length?Ad(p):'<p class="pacom-empty">暂无可访问的项目</p>'}
            </div>
          </div>`}),r.bind(e,{onToggle:()=>{i=!i,re(),i&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{i=!1},onPick:Q=>{s=Q,i=!1;const ie=v(Q);if(ie!==u||!D){Oe(ie,!0);return}re()}}),e.querySelectorAll("[data-stab]").forEach(Q=>{Q.addEventListener("click",()=>{o=Q.dataset.stab??"calendar",ve="",je="",re()})}),e.querySelector("[data-toggle-holiday]")?.addEventListener("click",()=>{!E||oe||(q=!q,ve=`法定节假日自动跳过已${q?"开启":"关闭"}。`,re())}),e.querySelector("[data-add-sd-form]")?.addEventListener("submit",Q=>{if(Q.preventDefault(),!E||oe)return;const ie=new FormData(Q.currentTarget);de.push({id:`sd-${Date.now()}`,date:String(ie.get("date")??""),label:String(ie.get("label")??""),mode:String(ie.get("mode")??"保持工作日工况")}),ve="已添加特殊例外日期，当日自动覆盖默认节假日排程。",re()}),e.querySelectorAll("[data-del-sd]").forEach(Q=>{Q.addEventListener("click",()=>{if(!E||oe)return;const ie=de.findIndex(Je=>Je.id===Q.dataset.delSd);ie>=0&&de.splice(ie,1),re()})}),e.querySelectorAll("[data-tariff-mode]").forEach(Q=>{Q.addEventListener("click",()=>{ne=Q.dataset.tariffMode??"flat",re()})}),e.querySelectorAll("[data-energy-field]").forEach(Q=>{Q.addEventListener("change",()=>{if(!E||oe)return;const ie=Q.dataset.energyField;ie&&(le[ie]=Q.value)})}),e.querySelector("[data-save-energy]")?.addEventListener("click",()=>{!E||oe||(ve=ne==="flat"?`能耗计费与气象口径已保存（面积 ${le.billingArea} m² ｜ 综合电价 ¥${le.tariffYuan}/kWh ｜ 因子 ${le.carbonFactor}）。`:`峰平谷分时电价已保存（峰 ¥${le.tariffPeak} / 平 ¥${le.tariffFlat} / 谷 ¥${le.tariffValley}）。`,re())}),e.querySelectorAll("[data-guard-field]").forEach(Q=>{Q.addEventListener("change",()=>{if(!E||oe)return;const ie=Q.dataset.guardField;ie&&(G[ie]=Q.value)})}),e.querySelector("[data-save-guard]")?.addEventListener("click",()=>{!E||oe||(ve=`控制保护参数已保存（温区 ${G.minTemp}–${G.maxTemp}°C ｜ 超时 ${G.readbackTimeoutSec}s）。`,re())}),e.querySelectorAll("[data-auto-wo]").forEach(Q=>{Q.addEventListener("change",()=>{if(!E)return;const ie=Q.dataset.autoWo;ie&&(ae[ie]=Q.value),ve="超时自动派单配置已更新。",re()})}),e.querySelectorAll("[data-toggle-autowo]").forEach(Q=>{Q.addEventListener("click",()=>{if(!E)return;const ie=Q.dataset.toggleAutowo;ie&&(ae[ie]=!ae[ie],ve="自动派单保护策略已更新。",re())})}),e.querySelector("[data-digest-time]")?.addEventListener("change",Q=>{E&&(fe.dailyDigestTime=Q.currentTarget.value,ve=`每日晨间简报发送时刻已更新为 ${fe.dailyDigestTime}。`,re())}),e.querySelectorAll("[data-notify-key]").forEach(Q=>{Q.addEventListener("click",()=>{if(!E)return;const ie=Q.dataset.notifyKey;ie&&(fe[ie]=!fe[ie],ve="消息通知偏好已更新。",re())})}),e.querySelectorAll("[data-toggle-nr]").forEach(Q=>{Q.addEventListener("click",()=>{if(!E)return;const ie=qe.find(Je=>Je.id===Q.dataset.toggleNr);ie&&(ie.enabled=!ie.enabled,ve=`工作组「${ie.groupName}」的分流推送规则已${ie.enabled?"启用":"停用"}。`,re())})}),e.querySelector("[data-cal-start]")?.addEventListener("change",Q=>{E&&(m=Q.currentTarget.value)}),e.querySelector("[data-cal-end]")?.addEventListener("change",Q=>{E&&($=Q.currentTarget.value)}),e.querySelector("[data-preview-impact]")?.addEventListener("click",async()=>{if(!D||!u)return;const Q=g,ie=u;je="";try{const Je=await t.previewCalendarImpact(ie,m,$);if(Q!==g||u!==ie)return;te=Je,re()}catch(Je){if(Q!==g||u!==ie)return;je=Je instanceof Error?Je.message:String(Je),re()}}),e.querySelector("[data-save-cal]")?.addEventListener("click",async()=>{if(!E||!u||y!==u||b.projectId!==u)return;const Q=g,ie=u,Je=b.calendar.version;je="";try{const Fe=await t.saveWorkCalendar(ie,m,$,Je);if(Q!==g||u!==ie)return;b={...b,calendar:{...Fe,projectId:ie}},m=Fe.workdayStart,$=Fe.workdayEnd,ve=`工作时间配置已保存至 v${Fe.version}（工作日 ${Fe.workdayStart}–${Fe.workdayEnd}）`,te=[],re()}catch(Fe){if(Q!==g||u!==ie)return;je=Fe instanceof Error?Fe.message:String(Fe),re()}}),e.querySelectorAll("[data-toggle-rule]").forEach(Q=>{Q.addEventListener("click",async()=>{if(!E||!u||y!==u||b.projectId!==u)return;const ie=Q.dataset.toggleRule,Je=b.rules.find(F=>F.id===ie);if(!Je)return;const Fe=g,X=u;je="";try{if(await t.toggleRuntimeRule(ie,Q.dataset.ruleNext==="true",Je.version),Fe!==g||u!==X)return;const F=await t.getRuntimeSettings(X);if(Fe!==g||u!==X)return;b={...F,projectId:X,calendar:{...F.calendar,projectId:X}},y=X,ve="策略状态与版本回执已更新。",re()}catch(F){if(Fe!==g||u!==X)return;je=F instanceof Error?F.message:String(F),re()}})})}await Oe(u,!1)}const gl="pacom.web.sidebar.collapsed",Fd=`<svg class="pacom-logo-wordmark" role="img" aria-label="PACOM" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 50">
  <path fill="var(--pacom-brand)" d="M45,17C45,7.61,37.39,0,28,0H0l5,10h23c3.87,0,7,3.13,7,7s-3.13,7-7,7H0v26h10v-16h18c9.39,0,17-7.61,17-17Z"/>
  <polygon fill="var(--pacom-brand)" points="32.25 50 43.66 50 59.75 20.75 75.84 50 87.25 50 59.75 0 32.25 50"/>
  <polygon fill="var(--pacom-brand)" points="208.59 0 192.5 29.25 176.41 0 165 0 192.5 50 210 18.18 210 50 220 50 220 0 208.59 0"/>
  <path fill="var(--pacom-brand)" d="M146.75,0c-13.81,0-25,11.19-25,25s11.19,25,25,25,25-11.19,25-25S160.56,0,146.75,0ZM146.75,40c-8.28,0-15-6.72-15-15s6.72-15,15-15,15,6.72,15,15-6.72,15-15,15Z"/>
  <path fill="var(--pacom-brand)" d="M105.25,40c-8.28,0-15-6.72-15-15s6.72-15,15-15c6.06,0,11.44,2.36,14.81,6.01,1.16-3.28,2.94-6.26,5.19-8.82-5.15-4.45-12.21-7.19-20-7.19-13.81,0-25,11.19-25,25s11.19,25,25,25c7.79,0,14.85-2.74,20-7.19-2.25-2.56-4.03-5.54-5.19-8.82-3.37,3.65-8.75,6.01-14.81,6.01Z"/>
</svg>`,Ts=[{id:"home",label:xa.home,icon:"building-2"},{id:"analysis",label:xa.analysis,icon:"chart-column"},{id:"alarms",label:xa.alarms,icon:"triangle-alert"},{id:"scenes",label:xa.scenes,icon:"sparkles"},{id:"settings",label:xa.settings,icon:"settings-2"},{id:"deployment",label:xa.deployment,icon:"network"}];function Rs(){const e=window.location.hash.replace(/^#\/?/,"").split("?")[0]??"";return Object.hasOwn(xa,e)?e:"home"}function Ot(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}const wn=new WeakMap;function Td(e){wn.get(e)?.()}async function Rd(e,t,a,o,s,r){wn.get(e)?.(),e.classList.remove("bare-login");const{adapter:i,clear:p}=Nr(t);let v=a;const f=new Map;let c=Rs(),u=oa.persistent.getItem(gl)==="1";const y=/Mac|iPhone|iPad/.test(navigator.platform)?"⌘K":"Ctrl K",g=window.matchMedia("(max-width: 850px)");let k=!1,x=!1,b=!1,m="",$=!1,q=!1,te=!1;wn.set(e,()=>{te=!0,p(),wn.delete(e)});function de(j){return v.orgId||v.orgName?[{id:v.orgId??"org-current",name:v.orgName??"当前机构",projectCount:j}]:v.scope.deploymentAccess==="project-directory"||j===0&&v.scope.allowedProjectIds.length===0?[]:[{id:"org-current",name:"当前机构",projectCount:j}]}const ne=()=>v.scope.deploymentAccess==="project-directory";let oe=!ne()&&i.listOrganizations?await i.listOrganizations().catch(()=>de(v.scope.allowedProjectIds.length)):de(v.scope.allowedProjectIds.length);if(te)return;let le=i.getActiveOrganizationId?.()||oe[0]?.id||"",G="",ae=!1,fe=null,qe=0,ve={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]};function je(j){return v.scope.visibleModules.includes(j)}function Oe(){if(je(c))return;const j=Ts.find(P=>je(P.id));if(!j&&!je("account"))throw new Error("当前账号没有可访问的工作区。");c=j?.id??"account",history.replaceState(null,"","#"+c)}Oe();function Y(){return oe.find(j=>j.id===le)??oe[0]??{id:v.orgId??"",name:v.orgName??"暂无机构信息",projectCount:0}}function re(j){if(i.mode==="demo"&&j.id==="org-gzlab")return'<span class="pacom-org-mark" aria-hidden="true"><img src="./media/gzlab-mark.svg" alt="" /></span>';const P=j.name.slice(0,1)||"机";return`<span class="pacom-pop-avatar" style="width:24px; height:24px; font-size:12px; border-radius:6px;" aria-hidden="true">${Ot(P)}</span>`}async function D(j,P=E){if(!ne()&&i.listOrganizations){const R=await i.listOrganizations().catch(()=>de(j??v.scope.allowedProjectIds.length));if(P!==E||q||te)return;oe=R,le=i.getActiveOrganizationId?.()||oe[0]?.id||""}else oe=de(j??v.scope.allowedProjectIds.length),le=oe[0]?.id??""}let E=0,T="loading",B=[],K=[],ue=new Map;async function Le(){if(q||te)return;const j=++E;T="loading";let P=!1;const R=ce=>ce.catch(()=>(P=!0,[]));B=[],K=[],ue=new Map,ve={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]};try{const ce=Na(await i.getSpatialTree(),v.scope);if(j!==E)return;const xe=new Map(ce.projects.map(pt=>[pt.id,pt.name])),De=new Map(ce.buildings.map(pt=>[pt.id,[xe.get(pt.projectId),pt.name].join(" / ")]));if(ne()){const pt=(bt,Jt,Pt,Kt,At)=>({id:bt,title:Jt,category:Pt,hash:"#deployment?sec="+Kt+"&scope="+encodeURIComponent(At)});K=[...ce.projects.map(bt=>pt(bt.id,bt.name,"项目","projects","project:"+bt.id)),...ce.buildings.map(bt=>pt(bt.id,De.get(bt.id),"楼宇","buildings","building:"+bt.projectId+":"+bt.id)),...ce.floors.map(bt=>{const Jt=ce.buildings.find(Pt=>Pt.id===bt.buildingId);return pt(bt.id,De.get(Jt.id)+" / "+bt.name,"楼层","floors","floor:"+Jt.projectId+":"+Jt.id+":"+bt.id)})];return}K=[...ce.projects.map(pt=>({id:pt.id,title:pt.name,category:"项目",hash:"#home?project="+encodeURIComponent(pt.id)})),...ce.buildings.map(pt=>({id:pt.id,title:De.get(pt.id),category:"楼宇",hash:"#home?building="+encodeURIComponent(pt.id)})),...ce.floors.map(pt=>({id:pt.id,title:[De.get(pt.buildingId),pt.name].join(" / "),category:"楼层",hash:"#home?floor="+encodeURIComponent(pt.id)}))],ie(),await D(ce.projects.length,j);const Ne=[],it=[],dt=[],ke=[],pe=new Map,Re=[];for(let pt=0;pt<ce.floors.length;pt+=6){if(j!==E)return;await Promise.all(ce.floors.slice(pt,pt+6).map(async bt=>{const[Jt,Pt,Kt,At]=await Promise.all([R(i.getFloorDevices(bt.id)),je("alarms")?R(i.listAlarms(bt.id)):[],je("alarms")?R(i.listWorkOrders(bt.id)):[],je("scenes")?R(i.listScenes(bt.id)):[]]),Nt=ce.buildings.find(Tt=>Tt.id===bt.buildingId),Qt=[ce.projects.find(Tt=>Tt.id===Nt?.projectId)?.name,Nt?.name,bt.name].filter(Boolean).join(" / ");if(je("deployment")){const Tt="#deployment?sec=floors&floor="+encodeURIComponent(bt.id);bt.plan&&Re.push({id:bt.id,title:Qt+" · 楼层图",category:"图纸",hash:Tt});for(const Ut of i.listFloorDocs?await R(i.listFloorDocs(bt.id)):[])Re.push({id:Ut.id,title:Qt+" · "+Ut.name,category:Ut.category,hash:Tt+"&tab=docs"})}for(const Tt of Jt)Tt.floorId===bt.id&&(!v.scope.allowedZoneIds?.length||v.scope.allowedZoneIds.includes(Tt.logicalZoneId??""))&&(Ne.push(Tt),pe.set(Tt.id,Qt));const Ia=ei(bt.id,v.scope,Jt,Pt,Kt);it.push(...Ia.alarms),dt.push(...Ia.orders);const qa=new Set(Ne.map(Tt=>Tt.id));ke.push(...At.filter(Tt=>Tt.floorId===bt.id&&(!v.scope.allowedZoneIds?.length||Tt.actions.every(Ut=>qa.has(Ut.deviceId)))))}))}if(j!==E)return;B=Re.sort((pt,bt)=>pt.title.localeCompare(bt.title,"zh-CN",{numeric:!0})),ue=pe,ve={devices:Ne,zones:ce.zones,alarms:it,workOrders:dt,scenes:ke},qe=it.filter(pt=>pt.status==="active").length,H()}catch{P=!0}finally{j===E&&(T=P?"partial":"ready",ie())}}function tt(){const j=Ts.filter(R=>je(R.id));let P=!1;return j.map(R=>`
        ${(R.id==="settings"||R.id==="deployment")&&!P?(P=!0,'<div class="pacom-nav-group-title">配置</div>'):""}
        <a class="pacom-nav-item" href="#${R.id}" data-route="${R.id}" aria-current="${c===R.id?"page":"false"}" aria-label="${R.label}" title="${R.label}">
          ${Ce(R.icon,16,"pacom-nav-icon")}
          <span class="pacom-nav-label">${R.label}</span>
          ${R.id==="alarms"&&qe>0?`<span class="pacom-nav-count" title="待处理告警 ${qe} 条">${qe}</span>`:""}
        </a>`).join("")}function Q(){const j=G.trim().toLowerCase(),P=Ts.filter(pe=>je(pe.id)),R=j?P.filter(pe=>pe.label.toLowerCase().includes(j)).slice(0,4):P,ce=j?ve.devices.filter(pe=>`${pe.name} ${pe.id} ${pe.category} ${ue.get(pe.id)??""}`.toLowerCase().includes(j)).slice(0,5):ve.devices.slice(0,3),xe=j?ve.zones.filter(pe=>pe.name.toLowerCase().includes(j)).slice(0,3):[],De=je("alarms")?j?ve.alarms.filter(pe=>`${pe.title} ${pe.message} ${pe.id}`.toLowerCase().includes(j)).slice(0,4):ve.alarms.filter(pe=>pe.status==="active").slice(0,2):[],Ne=je("alarms")?j?ve.workOrders.filter(pe=>`${pe.title} ${pe.id}`.toLowerCase().includes(j)).slice(0,3):[]:[],it=je("scenes")?j?ve.scenes.filter(pe=>`${pe.name} ${pe.description}`.toLowerCase().includes(j)).slice(0,3):[]:[],dt=je("deployment")?j?B.filter(pe=>`${pe.title} ${pe.category}`.toLowerCase().includes(j)).slice(0,4):B.slice(0,2):[],ke=[];if(j){const pe=j.split(/\s+/),Re=K.filter(pt=>pe.every(bt=>pt.title.toLowerCase().includes(bt))).slice(0,6);Re.length&&ke.push('<div class="pacom-search-group">项目、楼宇与楼层</div>'+Re.map(pt=>`<button type="button" class="pacom-search-hit" data-search-hash="${Ot(pt.hash)}"><span>${Ot(pt.title)}</span><span class="pacom-badge pacom-badge--neutral">${pt.category}</span></button>`).join(""))}return ce.length&&ke.push(`<div class="pacom-search-group">${j?"设备（首页）":"常用设备直达"}</div>`+ce.map(pe=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?floor=${encodeURIComponent(pe.floorId)}&amp;device=${encodeURIComponent(pe.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Ot(pe.name)}<small class="pacom-row-sub" style="display:block">${Ot(ue.get(pe.id)??"")}</small></span><span class="pacom-badge ${pe.connectivity==="online"?"pacom-badge--online":"pacom-badge--critical"}">${pe.connectivity==="online"?"在线":"离线"}</span></button>`).join("")),xe.length&&ke.push('<div class="pacom-search-group">功能区</div>'+xe.map(pe=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?floor=${encodeURIComponent(pe.floorId)}&amp;zone=${encodeURIComponent(pe.id)}"><span>${Ot(pe.name)}</span><span class="pacom-badge pacom-badge--neutral">区域</span></button>`).join("")),De.length&&ke.push(`<div class="pacom-search-group">${j?"告警":"待处理告警"}</div>`+De.map(pe=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?alarm=${encodeURIComponent(pe.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Ot(pe.title)}</span><span class="pacom-badge pacom-badge--warning">${pe.status==="active"?"待处理":"已确认"}</span></button>`).join("")),Ne.length&&ke.push('<div class="pacom-search-group">运维工单</div>'+Ne.map(pe=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?wo=${encodeURIComponent(pe.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Ot(pe.title)}</span><span class="pacom-badge pacom-badge--accent">工单</span></button>`).join("")),it.length&&ke.push('<div class="pacom-search-group">场景</div>'+it.map(pe=>`<button type="button" class="pacom-search-hit" data-search-hash="#scenes"><span>${Ot(pe.name)}</span><span class="pacom-badge pacom-badge--neutral">场景</span></button>`).join("")),dt.length&&ke.push('<div class="pacom-search-group">图纸与工程文档</div>'+dt.map(pe=>`<button type="button" class="pacom-search-hit" data-search-hash="${pe.hash}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Ot(pe.title)}</span><span class="pacom-badge pacom-badge--neutral">${Ot(pe.category)}</span></button>`).join("")),R.length&&ke.push('<div class="pacom-search-group">工作区</div>'+R.map(pe=>`<button type="button" class="pacom-search-hit" data-search-hash="#${pe.id}"><span style="display:inline-flex; align-items:center; gap:8px;">${Ce(pe.icon,14)}${Ot(pe.label)}</span><span class="pacom-badge pacom-badge--neutral">前往</span></button>`).join("")),T!=="ready"&&ke.push(`<div class="pacom-nav-empty" role="status">${T==="loading"?"正在读取可访问的对象…":"部分搜索数据未能读取，仅显示已取得的结果。"}</div>`),ke.length?ke.join(""):`<div class="pacom-nav-empty">未找到与「${Ot(G)}」匹配的设备、区域、告警、工单或图纸</div>`}function ie(){const j=e.querySelector('[data-role="cmd-body"]');if(!ae||!j)return;const P=document.activeElement,R=P&&j.contains(P)?P.dataset.searchHash:void 0;j.innerHTML=Q(),Je(j),R&&(j.querySelector(`[data-search-hash="${CSS.escape(R)}"]`)??e.querySelector("[data-role=cmd-input]"))?.focus({preventScroll:!0})}function Je(j){j.querySelectorAll("[data-search-hash]").forEach(P=>{P.addEventListener("click",()=>{const R=P.dataset.searchHash||"#home";ae=!1,G="",F(),k=!1,window.location.hash===R?(c=Rs(),ee(!0)):window.location.hash=R})})}function Fe(){ae=!1,F();const j=g.matches&&!k?"mobile-menu-btn":"open-cmd";(fe?.isConnected?fe:e.querySelector(`[data-role="${j}"]`))?.focus(),fe=null}function X(){const j=document.activeElement;fe=j instanceof HTMLElement&&j!==document.body?j:null,x=!1,z(),ae=!0,F()}function F(){if(e.querySelector('[data-role="cmd-scrim"]')?.remove(),!ae)return;const j=document.createElement("div");j.className="pacom-cmd-scrim",j.dataset.role="cmd-scrim",j.innerHTML=`
      <div class="pacom-cmd-modal" role="dialog" aria-modal="true" aria-label="全局快速搜索">
        <div class="pacom-cmd-head">
          ${Ce("search",16)}
          <input class="pacom-cmd-input" name="cmdSearch" data-role="cmd-input" type="search" placeholder="搜索设备、空间、告警、工单、图纸或工作区…" value="${Ot(G)}" autocomplete="off" />
          <kbd class="pacom-kbd">Esc</kbd>
        </div>
        <div class="pacom-cmd-body" data-role="cmd-body">
          ${Q()}
        </div>
      </div>
    `,e.appendChild(j),j.addEventListener("click",ce=>{ce.target===j&&Fe()});const P=j.querySelector('[data-role="cmd-input"]'),R=j.querySelector('[data-role="cmd-body"]');R&&Je(R),j.addEventListener("keydown",ce=>{if(ce.isComposing||ce.keyCode===229)return;const xe=Array.from(j.querySelectorAll("[data-search-hash]")),De=xe.indexOf(document.activeElement);if(xe.length&&(ce.key==="ArrowDown"||ce.key==="ArrowUp"))ce.preventDefault(),xe[ce.key==="ArrowDown"?(De+1)%xe.length:De<=0?xe.length-1:De-1]?.focus();else if(ce.key==="Tab"){const Ne=xe.at(-1)??P;ce.shiftKey&&document.activeElement===P?(ce.preventDefault(),Ne?.focus()):!ce.shiftKey&&document.activeElement===Ne&&(ce.preventDefault(),P?.focus())}}),P?.focus(),P?.addEventListener("input",ce=>{G=ce.currentTarget.value,ie()})}function me(){return!ne()&&v.role==="org_admin"&&!!i.createOrganization}function Ze(){if(!x)return"";const j=v.displayName.slice(0,1)||"U",P=me();return`
      <div class="pacom-org-popover ${u?"is-collapsed-anchor":""}" role="menu" aria-label="机构与账户" data-role="org-popover">
        <div class="pacom-pop-section-label">切换机构</div>
        ${m?`<div class="pacom-alert-banner" role="alert" data-role="org-action-error" style="margin:6px 8px; padding:6px 8px; font-size:12px;">${Ot(m)}</div>`:""}
        ${oe.length===0?'<div class="pacom-row-sub" style="padding:8px 10px;">当前会话未返回机构信息</div>':oe.map(R=>{const ce=R.id===le;return`
                  <button type="button" class="pacom-pop-item pacom-pop-item--tall" role="menuitemradio" aria-checked="${ce}" data-pop-org="${Ot(R.id)}" ${$?"disabled":""}>
                    ${re(R)}
                    <span class="pacom-pop-text">
                      <b>${Ot(R.name)}</b>
                      <small>${R.projectCount>0?`${R.projectCount} 个项目`:"暂无项目"}</small>
                    </span>
                    ${ce?Ce("check",16,"pacom-pop-check"):""}
                  </button>`}).join("")}
        ${P?b?`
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
          <span class="pacom-pop-avatar" aria-hidden="true">${Ot(j)}</span>
          <span class="pacom-pop-text">
            <b>${Ot(v.displayName)}</b>
            <small>${Ot(v.roleLabel)}</small>
          </span>
        </button>

        <hr class="pacom-pop-hr" />

        <button type="button" class="pacom-pop-item pacom-pop-item--danger" role="menuitem" data-pop-act="logout">
          <span class="pacom-pop-icon" aria-hidden="true">${Ce("log-out",16)}</span>
          <span class="pacom-pop-text">退出登录</span>
        </button>
      </div>
    `}let se=null,Ie=0,$e=null;function Ke(){const j=e.querySelector(".pacom-skip-to-content");j&&(j.hidden=!$e);const P=g.matches&&$e?e.querySelector(".pacom-mobile-bar"):$e;r?.(P)}function He(j){j.target instanceof HTMLElement&&($e=j.target,Ke())}function Pe(){Ie++,$e=null,Ke(),se?.(),se=null}async function Te(j){Pe(),c!=="deployment"&&f.clear();const P=Ie,R=new Proxy(i,{get(xe,De){const Ne=Reflect.get(xe,De);if(typeof Ne!="function")return Ne;const it=()=>{if(P!==Ie)throw new DOMException("工作区已关闭","AbortError")};return(...dt)=>{it();const ke=Ne.apply(xe,dt);return ke instanceof Promise?ke.then(pe=>(it(),pe)):ke}}}),ce=xe=>{P===Ie?se=xe??null:xe?.()};Oe(),document.title=`${xa[c]} ｜ PACOM Station`;try{switch(c){case"home":ce(await Sd(j,R,v));return;case"analysis":await mc(j,R,v);return;case"alarms":await tc(j,R,v);return;case"scenes":ce(await qd(j,R,v));return;case"settings":await Md(j,R,v);return;case"deployment":ce(await gd(j,R,v,Y().name,xe=>{P!==Ie||te||q||(v=xe,s?.(xe),H(),Le())},f));return;case"account":await Kr(j,R,v,xe=>{P===Ie&&(v=xe,s?.(xe),H(),z())},O);return}}catch(xe){if(P===Ie)throw xe}}async function O(){x=!1,k=!1,ae=!1,Li(),w();try{await i.logout()}finally{window.location.hash="#login",o()}}function H(){const j=e.querySelector('[data-role="nav-list"]');if(!j)return;const P=document.activeElement,R=P instanceof HTMLElement&&j.contains(P)?P.dataset.route:void 0;j.innerHTML=tt(),R&&j.querySelector(`[data-route="${CSS.escape(R)}"]`)?.focus({preventScroll:!0})}function z(){e.querySelector('[data-role="org-popover"]')?.remove();const j=e.querySelector('[data-role="org-menu-btn"]');if(j&&j.setAttribute("aria-expanded",String(x)),!x)return;const P=document.createElement("div");P.innerHTML=Ze().trim();const R=P.firstElementChild;R&&(e.appendChild(R),_())}async function Se(j){if(!i.switchOrganization||$)return;$=!0,m="";const P=on();let R=!1;q=!0,f.clear(),s?.(null),E++,Pe(),p(),x=!1,ae=!1,qe=0,B=[],K=[],ue.clear(),ve={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]},Li();const ce=(De,Ne=!1)=>{te||(e.innerHTML=`<main class="pacom-shell" aria-label="切换机构"><p role="status">${Ot(De)}</p>${Ne?'<button class="pacom-btn" data-retry-session>重新读取机构权限</button><button class="pacom-btn" data-exit-session>退出登录</button>':""}</main>`,e.querySelector("[data-retry-session]")?.addEventListener("click",()=>void xe()),e.querySelector("[data-exit-session]")?.addEventListener("click",()=>void O()))},xe=async()=>{ce("正在确认机构和访问范围…");try{const De=await i.getSession();if(te)return;if(!De){w(),window.location.hash="#login",o();return}if(R&&(De.orgId??(i.mode==="demo"?i.getActiveOrganizationId?.():""))!==j)throw new Error("会话尚未确认目标机构，请重新读取。");const[Ne,it]=await Promise.all([i.getSpatialTree(),i.listOrganizations?.()]);if(te)return;v=De,s?.(De),oe=it??de(Ne.projects.length),le=De.orgId??i.getActiveOrganizationId?.()??"",an({level:"all-projects"}),q=!1,$=!1,k=!1,b=!1,c="home",history.replaceState(null,"","#home"),await ee(!0),Le()}catch(De){ce(De instanceof Error?De.message:"机构权限加载失败。",!0)}};ce("正在切换机构…");try{await i.switchOrganization(j),R=!0,te||await xe()}catch(De){if(te)return;typeof De=="object"&&De!==null&&"status"in De&&De.status===403?(q=!1,$=!1,x=!0,m=De instanceof Error?De.message:"无权切换机构",s?.(v),an(P),await ee(!0),Le()):ce(De instanceof Error?De.message:"未能确认机构切换结果。",!0)}}function _(){e.querySelectorAll("[data-pop-org]").forEach(j=>{j.addEventListener("click",()=>{const P=j.dataset.popOrg;if(P){if(P===le){x=!1,m="",z();return}Se(P)}})}),e.querySelector('[data-pop-act="toggle-new-org"]')?.addEventListener("click",j=>{j.stopPropagation(),m="",b=!b,z(),b&&e.querySelector('[data-create-org-form] input[name="orgName"]')?.focus()}),e.querySelector("[data-create-org-form]")?.addEventListener("submit",async j=>{if(j.preventDefault(),!me()||!i.createOrganization||$)return;const P=new FormData(j.currentTarget),R=String(P.get("orgName")??"").trim();if(!R)return;$=!0,m="",z();let ce;try{ce=await i.createOrganization(R)}catch(xe){$=!1,m=xe instanceof Error&&xe.message.trim()?xe.message.trim():"新建机构失败，请稍后重试。",z();return}$=!1,await Se(ce.id)}),e.querySelectorAll('[data-pop-act="go-account"]').forEach(j=>{j.addEventListener("click",()=>{x=!1,b=!1,k=!1,c="account",window.location.hash==="#account"?ee(!0):window.location.hash="#account"})}),e.querySelector('[data-pop-act="logout"]')?.addEventListener("click",()=>{O()})}async function ee(j){if(q||te)return;const P=e.querySelector('[data-role="main-stage"]');if(!j&&P){const ce=e.querySelector(".pacom-nav-rail");ce&&(ce.classList.toggle("is-collapsed",u&&!g.matches),ce.classList.toggle("is-mobile-open",k),ce.inert=g.matches&&!k);const xe=e.querySelector('[data-role="mobile-scrim"]');xe&&xe.classList.toggle("is-open",k),e.querySelector('[data-role="mobile-menu-btn"]')?.setAttribute("aria-expanded",String(k)),z();return}e.innerHTML=`
      <div class="pacom-app-frame">
        <a class="pacom-skip-to-content" href="#${c}-content" hidden>跳至${c==="deployment"?"部署":xa[c]}正文</a>
        <header class="pacom-mobile-bar">
          <button type="button" class="pacom-mobile-menu-btn" data-role="mobile-menu-btn" aria-controls="pacom-primary-nav" aria-expanded="${k}" aria-label="打开导航菜单">
            ${Ce("menu",20)}
          </button>
          <h1 class="pacom-mobile-title">${xa[c]}</h1>
          <span class="pacom-badge pacom-badge--neutral">${Ot(v.roleLabel)}</span>
        </header>

        <div class="pacom-mobile-scrim ${k?"is-open":""}" data-role="mobile-scrim"></div>

        <aside id="pacom-primary-nav" class="pacom-nav-rail ${u&&!g.matches?"is-collapsed":""} ${k?"is-mobile-open":""}" aria-label="主导航" ${g.matches&&!k?"inert":""}>
          <div class="pacom-nav-brand">
            <div class="pacom-nav-logo">${Fd}</div>
            <button type="button" class="pacom-collapse-btn" data-role="toggle-sidebar" title="${u?"展开侧栏":"收起侧栏"}" aria-label="${u?"展开侧栏":"收起侧栏"}">
              ${Ce("panel-left",16)}
            </button>
          </div>

          <button type="button" class="pacom-search-trigger" data-role="open-cmd" title="全局快速搜索（${y}）" aria-keyshortcuts="Meta+K Control+K" aria-label="打开全局快速搜索">
            ${Ce("search",16,"pacom-nav-icon")}
            <span class="pacom-search-trigger-label">搜索</span>
            <kbd class="pacom-kbd">${y}</kbd>
          </button>

          <nav class="pacom-nav-list" data-role="nav-list">
            ${tt()}
          </nav>

          <div class="pacom-nav-footer">
            <button type="button" class="pacom-org-btn ${c==="account"?"is-active":""}" data-role="org-menu-btn" aria-haspopup="menu" aria-expanded="${x}" aria-label="${Ot(Y().name)}，机构与账户" title="${Ot(Y().name)} ｜ ${Ot(v.displayName)}">
              ${re(Y())}
              <span class="pacom-org-name">${Ot(Y().name)}</span>
              ${Ce("chevrons-up-down",14,"pacom-org-arrows")}
            </button>
          </div>
        </aside>

        <div class="pacom-main-stage" data-role="main-stage"></div>
      </div>
    `,e.querySelector('[data-role="toggle-sidebar"]')?.addEventListener("click",()=>{u=!u,x=!1,oa.persistent.setItem(gl,u?"1":"0");const ce=e.querySelector(".pacom-nav-rail"),xe=e.querySelector('[data-role="toggle-sidebar"]');ce&&ce.classList.toggle("is-collapsed",u),xe&&(xe.title=u?"展开侧栏":"收起侧栏",xe.setAttribute("aria-label",xe.title),xe.innerHTML=Ce("panel-left",16)),z()}),e.querySelector('[data-role="open-cmd"]')?.addEventListener("click",X),e.querySelector('[data-role="mobile-menu-btn"]')?.addEventListener("click",()=>{k=!k,ee(!1)}),e.querySelector('[data-role="mobile-scrim"]')?.addEventListener("click",()=>{k=!1,x=!1,ee(!1)}),e.querySelector('[data-role="org-menu-btn"]')?.addEventListener("click",ce=>{ce.stopPropagation(),x=!x,x||(m=""),z()}),e.querySelector('[data-role="nav-list"]')?.addEventListener("click",ce=>{if(ce.button!==0||ce.ctrlKey||ce.metaKey||ce.shiftKey||ce.altKey)return;const xe=ce.target instanceof Element?ce.target.closest("a[data-route]"):null;xe?.dataset.route===c&&(k&&xe.hash!==window.location.hash||(ce.preventDefault(),k&&(k=!1,ee(!1),e.querySelector('[data-role="mobile-menu-btn"]')?.focus())))}),e.querySelector(".pacom-skip-to-content")?.addEventListener("click",ce=>{ce.preventDefault(),k&&(k=!1,ee(!1));const xe=e.querySelector(".pacom-workspace-content");xe&&(xe.scrollTop=0,xe.focus())}),z(),F();const R=e.querySelector('[data-role="main-stage"]');R&&await Te(R)}const We=j=>{const P=j.target;x&&!P?.closest('[data-role="org-popover"]')&&!P?.closest('[data-role="org-menu-btn"]')&&(x=!1,m="",z())},at=j=>{if(j.isComposing||j.keyCode===229||q||te)return;const P=(j.metaKey||j.ctrlKey)&&j.key.toLowerCase()==="k";if(document.querySelector("dialog:modal")){P&&j.preventDefault();return}if(P){j.preventDefault(),ae?Fe():X();return}j.key==="Escape"&&(ae?(j.preventDefault(),j.stopImmediatePropagation(),Fe()):x?(j.preventDefault(),j.stopImmediatePropagation(),x=!1,m="",z(),e.querySelector('[data-role="org-menu-btn"]')?.focus()):k&&(j.preventDefault(),j.stopImmediatePropagation(),k=!1,ee(!1),e.querySelector('[data-role="mobile-menu-btn"]')?.focus()))},Ye=()=>{if(q||te)return;p(),c=Rs(),x=!1,k=!1,ae=!1,ee(!0),Le()},vt=()=>{k=!1,Ke(),ee(!1)};function w(){te=!0,f.clear(),E++,Pe(),p(),e.removeEventListener("pacom-workspace-header",He),document.removeEventListener("click",We),document.removeEventListener("keydown",at,!0),g.removeEventListener("change",vt),window.removeEventListener("hashchange",Ye),wn.get(e)===w&&wn.delete(e)}wn.set(e,w),e.addEventListener("pacom-workspace-header",He),document.addEventListener("click",We),document.addEventListener("keydown",at,!0),g.addEventListener("change",vt),window.addEventListener("hashchange",Ye),await ee(!0),Le()}const za=["password","sms"];function Bs(e){return/^[^\s@]+@[^\s@]+$/.test(zt(e))}function Ps(e){const t=fs(e);return t==="cn"||t==="phone"}const fo=new WeakMap;function Bd(e){fo.get(e)?.()}function Pd(e,t,a,o){fo.get(e)?.(),e.classList.add("bare-login"),document.title="登录 ｜ PACOM Station";const s=t.authCapabilities,r=s.has("password-phone"),i=s.has("password-username"),p=s.has("password-email"),v=p&&!r&&!i,f=r&&!p&&!i,c=Fr(s),u=c??"登录账号",y=typeof a=="function"?void 0:a.reconnect;let g=!1,k=!1;const x=(o?.prefillAccount??"").trim();let b=v&&!Bs(x)?"":x,m="",$=Ps(x)?x:"",q="",te=!1,de=(o?.notice??"").trim(),ne={},oe="",le=!1,G="",ae=0,fe=null,qe=0,ve=null,je=1,Oe="",Y="",re="",D="",E=!1,T=!1,B={},K="",ue=0,Le=null,tt=0,Q=null,ie=null,Je=null,Fe=null,X=!1;const F=Ol();function me(P){if(P.key==="Escape"){if(F.isOpen()){P.preventDefault(),F.close(!0);return}ve&&(P.preventDefault(),ee())}}function Ze(){ae=0,fe!==null&&(window.clearInterval(fe),fe=null)}function se(){ue=0,Le!==null&&(window.clearInterval(Le),Le=null)}function Ie(){ie?.(),ie=null,Je?.(),Je=null}function $e(){X=!0,Fe?.(),Fe=null,Ie(),F.destroy(),Ze(),se(),document.removeEventListener("keydown",me),e.classList.remove("bare-login"),fo.get(e)===$e&&fo.delete(e)}document.addEventListener("keydown",me),fo.set(e,$e);function Ke(P=60){Ze(),ae=P,fe=window.setInterval(()=>{ae-=1,ae<=0&&Ze();const R=e.querySelector('[data-act="send-sms"]');R&&(R.disabled=ae>0,R.textContent=ae>0?`${ae} 秒后重发`:G?"重新获取":"获取验证码")},1e3)}function He(P=60){se(),ue=P,Le=window.setInterval(()=>{ue-=1,ue<=0&&se();const R=e.querySelector('[data-act="reset-resend"]');R&&(R.disabled=ue>0||T,R.textContent=ue>0?`${ue} 秒后重发`:"重新获取")},1e3)}function Pe(P){de=P.trim();const R=e.querySelector('[data-role="login-notice"]');if(!de){R?.remove();return}if(R){const xe=R.querySelector("span");xe&&(xe.textContent=de);return}const ce=e.querySelector(".au-h1");ce&&ce.insertAdjacentHTML("afterend",`<div class="au-notice-soft au-login-notice" data-role="login-notice" role="status">${Vn}<span>${n(de)}</span></div>`)}function Te(){const P=e.querySelector("#au-login-ferr");if(P)if(oe){P.hidden=!1;const R=P.querySelector('[data-role="ferr-text"]');R&&(R.textContent=oe)}else P.hidden=!0}function O(P){const R=e.querySelector(`.au-field[data-f="${P}"]`),ce=e.querySelector(`#au-${P}`),xe=e.querySelector(`#au-${P}-err`),De=ne[P]??"";R?.classList.toggle("bad",!!De),ce?.setAttribute("aria-invalid",De?"true":"false"),xe&&(xe.textContent=De)}function H(P,R){const ce=P.querySelector(`.au-field[data-f="${R}"]`),xe=P.querySelector(`#au-${R}`),De=P.querySelector(`#au-${R}-err`),Ne=B[R]??"";ce?.classList.toggle("bad",!!Ne),xe?.setAttribute("aria-invalid",Ne?"true":"false"),De&&(De.textContent=Ne)}function z(P){const R=P.querySelector("#au-rs-ferr");if(R)if(K){R.hidden=!1;const ce=R.querySelector('[data-role="rs-ferr-text"]');ce&&(ce.textContent=K)}else R.hidden=!0}function Se(){const P=e.querySelector('form[data-form="login"] fieldset'),R=e.querySelector('form[data-form="login"] button[type="submit"]');P&&(P.disabled=le),R&&(R.disabled=le,R.innerHTML=le?'<span class="au-spinner" aria-hidden="true"></span><span>正在登录…</span>':"<span>登录</span>")}function _(P,R){F.close(!1),Q=R??(document.activeElement instanceof HTMLElement?document.activeElement:null),ve=P,Ye(),P==="reset"?e.querySelector(je===1?"#au-rs_id":"#au-rs_code")?.focus():e.querySelector('[data-role="modal-host"] .au-account-dlg')?.focus()}function ee(P=!0){if(!ve)return;F.close(!1),ve=null,tt+=1,T=!1,se(),Ie(),Ye();const R=Q;Q=null,P&&R&&document.contains(R)&&R.focus({preventScroll:!0})}function We(P){const R=P?"au-account-scrim is-no-anim":"au-account-scrim";if(je===1){const xe=Oe.trim().length>0&&!T;return`
        <div class="${R}" data-role="modal-scrim">
          <section class="au-account-dlg au-reset-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
            <div class="dh">
              <h2 id="au-dlg-title">重置密码</h2>
              <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${ko}</button>
            </div>
            <div class="db">
              <p class="au-dlead">${s.has("password-reset")?"输入注册时使用的电子邮箱或手机号码，验证后即可设置新密码。":Ns["password-reset"]}</p>
              <form id="au-reset-form" novalidate>
                <fieldset ${T?"disabled":""}>
                  <div class="au-field ${B.rs_id?"bad":""}" data-f="rs_id">
                    <div class="au-lab"><label for="au-rs_id">电子邮箱或手机号码</label></div>
                    <div class="au-ctl">
                      <input id="au-rs_id" name="rs_id" class="au-in" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(Oe)}" aria-invalid="${B.rs_id?"true":"false"}" />
                    </div>
                    <p class="au-err" id="au-rs_id-err" aria-live="polite">${n(B.rs_id??"")}</p>
                  </div>
                  <div class="au-ferr" id="au-rs-ferr" role="alert" ${K?"":"hidden"}>
                    ${Ya}
                    <span data-role="rs-ferr-text">${n(K)}</span>
                  </div>
                </fieldset>
              </form>
            </div>
            <div class="df">
              <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">取消</button>
              <button type="submit" form="au-reset-form" class="au-dlg-btn au-dlg-btn--primary" data-role="reset-submit" ${xe?"":"disabled"}>
                ${T?'<span class="au-spinner" aria-hidden="true"></span><span>发送中…</span>':"<span>发送验证码</span>"}
              </button>
            </div>
          </section>
        </div>
      `}return`
      <div class="${R}" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">重置密码</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${ko}</button>
          </div>
          <div class="db">
            <div class="au-notice-soft au-reset-step-notice" role="status" aria-live="polite">
              <span class="au-notice-main">${Vn}<span>如该账户已注册，验证码已发送至 ${n(Y)}</span></span>
              <button type="button" class="au-notice-action" data-act="reset-back-step1" ${T?"disabled":""}>更换账户</button>
            </div>
            <form id="au-reset-confirm-form" novalidate>
              <fieldset ${T?"disabled":""}>
                <div class="au-field ${B.rs_code?"bad":""}" data-f="rs_code">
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
                    <input id="au-rs_code" name="rs_code" class="au-in has-code-btn" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(re)}" aria-invalid="${B.rs_code?"true":"false"}" />
                    <button type="button" class="au-suffix au-getcode" data-act="reset-resend" ${ue>0||T?"disabled":""}>
                      ${ue>0?`${ue} 秒后重发`:"重新获取"}
                    </button>
                  </div>
                  <p class="au-err" id="au-rs_code-err" aria-live="polite">${n(B.rs_code??"")}</p>
                </div>

                <div class="au-field ${B.rs_pwd?"bad":""}" data-f="rs_pwd">
                  <div class="au-lab">
                    <span class="au-lab-group">
                      <label for="au-rs_pwd">设置新密码</label>
                      ${Nn("au-rs-pwd-info","设置新密码说明",Gs)}
                    </span>
                  </div>
                  <div class="au-ctl">
                    <input id="au-rs_pwd" name="rs_pwd" class="au-in has-suffix" type="${E?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(D)}" aria-invalid="${B.rs_pwd?"true":"false"}" />
                    <button type="button" class="au-suffix au-eye" data-act="reset-toggle-eye" aria-controls="au-rs_pwd" aria-label="${E?"隐藏密码":"显示密码"}">
                      ${E?Qa:Ja}
                    </button>
                  </div>
                  <p class="au-err" id="au-rs_pwd-err" aria-live="polite">${n(B.rs_pwd??"")}</p>
                </div>

                <div class="au-ferr" id="au-rs-ferr" role="alert" ${K?"":"hidden"}>
                  ${Ya}
                  <span data-role="rs-ferr-text">${n(K)}</span>
                </div>
              </fieldset>
            </form>
          </div>
          <div class="df">
            <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">取消</button>
            <button type="submit" form="au-reset-confirm-form" class="au-dlg-btn au-dlg-btn--primary" data-role="reset-confirm" ${T?"disabled":""}>
              ${T?'<span class="au-spinner" aria-hidden="true"></span><span>正在重置…</span>':"<span>确认重置</span>"}
            </button>
          </div>
        </section>
      </div>
    `}function at(P){return ve?ve==="reset"?We(P):ve==="contact"?Pl():"":""}function Ye(){const P=e.querySelector('[data-role="modal-host"]');if(!P)return;const R=P.childElementCount>0;if(Ie(),F.close(!1),P.innerHTML=at(R),!ve)return;F.bind(P),ie=Hl(P.querySelector(".au-account-dlg")),Je=Vl(P),P.querySelectorAll('[data-act="close-modal"]').forEach(it=>{it.addEventListener("click",()=>ee())}),P.querySelector('[data-role="modal-scrim"]')?.addEventListener("click",it=>{it.target===it.currentTarget&&ee()});const ce=P.querySelector("#au-rs_id"),xe=P.querySelector('[data-role="reset-submit"]');ce?.addEventListener("input",()=>{Oe=ce.value,xe&&(xe.disabled=Oe.trim().length===0||T),(B.rs_id||K)&&(delete B.rs_id,K="",H(P,"rs_id"),z(P))}),P.querySelector("#au-reset-form")?.addEventListener("submit",async it=>{if(it.preventDefault(),T)return;B={},K="";const dt=zt(ce?.value??Oe);Oe=dt;const ke=Jo(dt);if(ke){B.rs_id=ke,H(P,"rs_id"),ce?.focus({preventScroll:!0});return}const pe=++tt;T=!0,Ye();try{const Re=await t.sendVerificationCode({target:dt,purpose:"reset"});if(X||ve!=="reset"||pe!==tt)return;T=!1,Y=Re.maskedTarget||Xa(dt),re="",D="",B={},K="",je=2,He(Re.cooldownSeconds||60),Ye(),e.querySelector("#au-rs_code")?.focus({preventScroll:!0})}catch(Re){if(X||ve!=="reset"||pe!==tt)return;T=!1,K=Re instanceof Error?Re.message:"暂时无法发送验证码，请稍后再试。",Ye(),e.querySelector("#au-rs_id")?.focus({preventScroll:!0})}}),P.querySelector('[data-act="reset-back-step1"]')?.addEventListener("click",()=>{T||(tt+=1,se(),je=1,re="",D="",B={},K="",Ye(),e.querySelector("#au-rs_id")?.focus({preventScroll:!0}))});const De=P.querySelector("#au-rs_code"),Ne=P.querySelector("#au-rs_pwd");De?.addEventListener("input",()=>{re=De.value.replace(/\D/g,"").slice(0,6),De.value=re,(B.rs_code||K)&&(delete B.rs_code,K="",H(P,"rs_code"),z(P))}),Ne?.addEventListener("input",()=>{D=Ne.value,(B.rs_pwd||K)&&(delete B.rs_pwd,K="",H(P,"rs_pwd"),z(P))}),P.querySelector('[data-act="reset-toggle-eye"]')?.addEventListener("click",it=>{E=!E;const dt=it.currentTarget;if(Ne){const ke=Ne.selectionStart,pe=Ne.selectionEnd;Ne.type=E?"text":"password",Ne.focus({preventScroll:!0}),ke!==null&&pe!==null&&Ne.setSelectionRange(ke,pe)}dt.setAttribute("aria-label",E?"隐藏密码":"显示密码"),dt.innerHTML=E?Qa:Ja}),P.querySelector('[data-act="reset-resend"]')?.addEventListener("click",async()=>{if(ue>0||T)return;const it=zt(Oe),dt=++tt,ke=P.querySelector('[data-act="reset-resend"]');ke&&(ke.disabled=!0,ke.textContent="发送中…"),K="",z(P);try{const pe=await t.sendVerificationCode({target:it,purpose:"reset"});if(X||ve!=="reset"||je!==2||dt!==tt)return;Y=pe.maskedTarget||Xa(it),He(pe.cooldownSeconds||60),ke&&(ke.disabled=!0,ke.textContent=`${ue} 秒后重发`),De?.focus({preventScroll:!0})}catch(pe){if(X||ve!=="reset"||je!==2||dt!==tt)return;ke&&(ke.disabled=!1,ke.textContent="重新获取"),K=pe instanceof Error?pe.message:"暂时无法发送验证码，请稍后再试。",z(P)}}),P.querySelector("#au-reset-confirm-form")?.addEventListener("submit",async it=>{if(it.preventDefault(),T)return;B={},K="",/^\d{6}$/.test(re.trim())||(B.rs_code="请输入 6 位验证码");const dt=Ks(D);if(dt&&(B.rs_pwd=dt),H(P,"rs_code"),H(P,"rs_pwd"),z(P),Object.keys(B).length>0){const pe=Object.keys(B)[0];P.querySelector(`#au-${pe}`)?.focus({preventScroll:!0});return}const ke=zt(Oe);T=!0,Ye();try{if(await t.confirmPasswordReset({account:ke,verificationCode:re.trim(),newPassword:D}),X)return;ee(!1),b=v&&!Bs(ke)?"":ke,m="",Ps(ke)&&($=ke),oe="",ne={},g?w("password",!1):(vt(),Te()),Pe("密码已重置，请使用新密码登录"),e.querySelector(b?"#au-pwd":"#au-id")?.focus({preventScroll:!0})}catch(pe){if(X||ve!=="reset")return;T=!1,K=pe instanceof Error?pe.message:"验证码不正确或已过期，请检查后重试。",Ye(),e.querySelector("#au-rs_code")?.focus({preventScroll:!0})}})}function vt(){F.close(!1);const P=`
      <span data-role="login-novcode-wrap" ${G?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-login-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-login-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-login-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `,R=g?`
        <div class="au-field ${ne.sphone?"bad":""}" data-f="sphone">
          <div class="au-lab"><label for="au-sphone">手机号码</label></div>
          <div class="au-ctl">
            <input id="au-sphone" name="sphone" class="au-in has-code-btn" type="tel" inputmode="tel" autocomplete="tel" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n($)}" aria-invalid="${ne.sphone?"true":"false"}" />
            <button type="button" class="au-suffix au-getcode" data-act="send-sms" ${ae>0?"disabled":""}>
              ${ae>0?`${ae} 秒后重发`:G?"重新获取":"获取验证码"}
            </button>
          </div>
          <p class="au-err" id="au-sphone-err" aria-live="polite">${n(ne.sphone??"")}</p>
          <p class="au-hint" id="au-sphone-hint" role="status" aria-live="polite">${!s.has("sms-login")&&!y?Ns["sms-login"]:G?`验证码已发送至 ${n(G)}`:""}</p>
        </div>
      `:`
        <div class="au-field ${ne.id?"bad":""}" data-f="id">
          <div class="au-lab"><label for="au-id">${u}</label></div>
          <div class="au-ctl">
            <input id="au-id" name="id" class="au-in" type="${v?"email":f?"tel":"text"}" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(b)}" aria-invalid="${ne.id?"true":"false"}" />
          </div>
          ${c?"":`<p class="au-hint" role="status">${Ar}</p>`}
          <p class="au-err" id="au-id-err" aria-live="polite">${n(ne.id??"")}</p>
        </div>
      `,ce=g?`
        <div class="au-field ${ne.scode?"bad":""}" data-f="scode">
          <div class="au-lab">
            <label for="au-scode">短信验证码</label>
            ${P}
          </div>
          <div class="au-ctl">
            <input id="au-scode" name="scode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(q)}" aria-invalid="${ne.scode?"true":"false"}" />
          </div>
          <p class="au-err" id="au-scode-err" aria-live="polite">${n(ne.scode??"")}</p>
        </div>
      `:`
        <div class="au-field ${ne.pwd?"bad":""}" data-f="pwd">
          <div class="au-lab">
            <label for="au-pwd">密码</label>
            <button type="button" class="au-textbtn au-login-forgot" data-act="open-reset"><span>忘记密码？</span></button>
          </div>
          <div class="au-ctl">
            <input id="au-pwd" name="pwd" class="au-in has-suffix" type="${k?"text":"password"}" autocomplete="current-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(m)}" aria-invalid="${ne.pwd?"true":"false"}" />
            <button type="button" class="au-suffix au-eye" data-act="toggle-eye" aria-controls="au-pwd" aria-label="${k?"隐藏密码":"显示密码"}">
              ${k?Qa:Ja}
            </button>
          </div>
          <p class="au-err" id="au-pwd-err" aria-live="polite">${n(ne.pwd??"")}</p>
        </div>
      `,xe=e.querySelector('[data-role="fields-host"]');if(xe){if(xe.setAttribute("aria-labelledby",g?"au-tab-sms":"au-tab-password"),xe.innerHTML=`${R}${ce}`,y){xe.querySelectorAll("input").forEach(De=>{De.readOnly=!0}),xe.querySelectorAll("button").forEach(De=>{De.disabled=!0});return}j(xe)}}function w(P,R=!1){const ce=P==="sms";g===ce||le||(ce&&!$.trim()&&Ps(b)?$=b.trim():!ce&&r&&!b.trim()&&$.trim()&&(b=$.trim()),g=ce,ne={},oe="",e.querySelectorAll('[data-act="switch-mode"]').forEach(xe=>{const De=xe.dataset.mode===P;xe.setAttribute("aria-selected",String(De)),xe.tabIndex=De?0:-1,De&&R&&xe.focus({preventScroll:!0})}),Kn(e),vt(),Te(),R||(g?G?e.querySelector("#au-scode")?.focus({preventScroll:!0}):$.trim()?e.querySelector('[data-act="send-sms"]')?.focus({preventScroll:!0}):e.querySelector("#au-sphone")?.focus({preventScroll:!0}):e.querySelector(b.trim()?"#au-pwd":"#au-id")?.focus({preventScroll:!0})))}function j(P){F.bind(P);const R=P.querySelector("#au-id"),ce=P.querySelector("#au-pwd"),xe=P.querySelector("#au-sphone"),De=P.querySelector("#au-scode");R?.addEventListener("input",()=>{b=R.value,(ne.id||oe)&&(delete ne.id,oe="",O("id"),Te())}),ce?.addEventListener("input",()=>{m=ce.value,(ne.pwd||oe)&&(delete ne.pwd,oe="",O("pwd"),Te())}),xe?.addEventListener("input",()=>{if($=xe.value,qe+=1,G||ae>0){G="",Ze();const Ne=P.querySelector("#au-sphone-hint");Ne&&(Ne.textContent="");const it=P.querySelector('[data-role="login-novcode-wrap"]');it&&(it.hidden=!0),F.close(!1);const dt=P.querySelector('[data-act="send-sms"]');dt&&(dt.disabled=!1,dt.textContent="获取验证码")}(ne.sphone||oe)&&(delete ne.sphone,oe="",O("sphone"),Te())}),De?.addEventListener("input",()=>{q=De.value.replace(/\D/g,"").slice(0,6),De.value=q,(ne.scode||oe)&&(delete ne.scode,oe="",O("scode"),Te())}),P.querySelector('[data-act="toggle-eye"]')?.addEventListener("click",Ne=>{k=!k;const it=Ne.currentTarget,dt=P.querySelector("#au-pwd");if(dt){const ke=dt.selectionStart,pe=dt.selectionEnd;dt.type=k?"text":"password",dt.focus({preventScroll:!0}),ke!==null&&pe!==null&&dt.setSelectionRange(ke,pe)}it.setAttribute("aria-label",k?"隐藏密码":"显示密码"),it.innerHTML=k?Qa:Ja}),P.querySelector('[data-act="send-sms"]')?.addEventListener("click",async()=>{const Ne=Ba($);if(Ne){ne={...ne,sphone:Ne},O("sphone"),P.querySelector("#au-sphone")?.focus({preventScroll:!0});return}delete ne.sphone,O("sphone");const it=zt($),dt=++qe,ke=P.querySelector('[data-act="send-sms"]');ke&&(ke.disabled=!0,ke.textContent="发送中…");try{const pe=await t.sendVerificationCode({target:it,purpose:"login"});if(X||dt!==qe||zt($)!==it)return;G=pe.maskedTarget||Xa(it);const Re=P.querySelector("#au-sphone-hint");Re&&(Re.textContent=`验证码已发送至 ${G}`);const pt=P.querySelector('[data-role="login-novcode-wrap"]');pt&&(pt.hidden=!1),Ke(pe.cooldownSeconds||60),ke&&(ke.disabled=!0,ke.textContent=`${ae} 秒后重发`),P.querySelector("#au-scode")?.focus({preventScroll:!0})}catch(pe){if(X||dt!==qe||zt($)!==it)return;ke&&(ke.disabled=!1,ke.textContent=G?"重新获取":"获取验证码"),oe=pe instanceof Error?pe.message:"暂时无法发送验证码，请稍后再试。",Te()}}),P.querySelector('[data-act="open-reset"]')?.addEventListener("click",Ne=>{je=1,Oe=(g?$:b).trim(),Y="",re="",D="",E=!1,T=!1,B={},K="",se(),_("reset",Ne.currentTarget)})}e.innerHTML=`
    <div class="au au-split">
      <section class="au-left">
        <div class="au-center">
          <main class="au-group">
            <div class="au-logo">${Dl}</div>
            <h1 class="au-h1">登录</h1>
            ${y?`<div class="au-notice-soft au-reset-step-notice" data-role="auth-unavailable">
              <span class="au-notice-main" role="status">${Vn}<span>认证服务暂不可用，请重新连接后登录。</span></span>
              <button type="button" class="au-notice-action" data-act="reconnect-auth">重新连接</button>
            </div>`:""}
            ${de?`<div class="au-notice-soft au-login-notice" data-role="login-notice" role="status">${Vn}<span>${n(de)}</span></div>`:""}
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
        ${Bl()}
      </section>
      <aside class="au-art" aria-hidden="true">
        <div class="au-art-frame">
          <img src="./media/auth-hero.webp" alt="" />
        </div>
      </aside>
    </div>
    <div data-role="modal-host"></div>
  `,y&&e.querySelector('[data-act="reconnect-auth"]')?.addEventListener("click",y,{once:!0}),e.querySelector('input[name="keep"]')?.addEventListener("change",P=>{te=P.currentTarget.checked}),e.querySelector('form[data-form="login"]')?.addEventListener("submit",async P=>{if(P.preventDefault(),!(le||typeof a!="function")){if(ne={},oe="",g){const R=Ba($);R&&(ne.sphone=R),/^\d{6}$/.test(q.trim())||(ne.scode="请输入 6 位验证码"),O("sphone"),O("scode")}else{if(!b.trim())ne.id="请输入"+u;else if(v&&!Bs(b))ne.id="请输入有效的电子邮箱";else if(f){const R=Ba(b);R&&(ne.id=R)}m||(ne.pwd="请输入密码"),O("id"),O("pwd")}if(Te(),Object.keys(ne).length>0){const R=Object.keys(ne)[0];e.querySelector(`#au-${R}`)?.focus({preventScroll:!0});return}le=!0,Se();try{const R=await t.login({method:g?"sms":"password",account:zt(g?$:b),...g?{smsCode:q.trim()}:{password:m},rememberMe:te});if(X)return;$e(),a(R)}catch(R){if(X)return;le=!1,oe=R instanceof Error?R.message:g?"验证码不正确或已过期":"账户或密码不正确",Se(),Te()}}}),e.querySelector('[data-act="open-register"]')?.addEventListener("click",()=>{y||(o?.onOpenRegister?($e(),o.onOpenRegister()):window.location.hash="#register")}),e.querySelectorAll('[data-act="switch-mode"]').forEach(P=>{P.addEventListener("click",()=>{const R=P.dataset.mode;R&&w(R,!1)}),P.addEventListener("keydown",R=>{const ce=g?"sms":"password",xe=za.indexOf(ce);R.key==="ArrowRight"?(R.preventDefault(),w(za[(xe+1)%za.length],!0)):R.key==="ArrowLeft"?(R.preventDefault(),w(za[(xe-1+za.length)%za.length],!0)):R.key==="Home"?(R.preventDefault(),w(za[0],!0)):R.key==="End"&&(R.preventDefault(),w(za[za.length-1],!0))})}),e.querySelector('[data-act="open-contact"]')?.addEventListener("click",P=>{_("contact",P.currentTarget)}),vt(),Kn(e),Fe=Ul(e),b.trim()&&e.querySelector("#au-pwd")?.focus({preventScroll:!0})}const Ta=["join","apply"],yn=1e3,Pn=50,Yo=60,bl=110,vo=new WeakMap;function Od(e){vo.get(e)?.()}function Nd(e,t,a){vo.get(e)?.(),e.classList.add("bare-login");let o=!1,s=a.initialMode??"join",r=null,i=null,p=null,v=null,f=null,c=a.initialJoinReceipt??null,u=a.initialApplyReceipt??null,y="",g=!1,k=null;const x=(a.inviteToken??"").trim(),b=!!(a.isInviteRoute||x),m=a.currentSession??null;let $=!!(b&&x),q=null,te="",de="",ne="",oe="",le="",G=0,ae=null,fe=0,qe="",ve=!1,je=!1,Oe=Ri(a.prefillCode??""),Y="",re=!1,D=0,E="",T="",B="",K="",ue="",Le=!1,tt=!1,Q="",ie=0,Je=null,Fe=0,X="",F="",me="",Ze="",se="",Ie="",$e="",Ke="",He="",Pe=!1,Te="",O=0,H=null,z=0,Se=null,_={},ee="",We=!1;const at=Ol();function Ye(h){if(h.key==="Escape"){if(at.isOpen()){h.preventDefault(),at.close(!0);return}r&&(h.preventDefault(),ke())}}function vt(){ie=0,Je!==null&&(window.clearInterval(Je),Je=null)}function w(){O=0,H!==null&&(window.clearInterval(H),H=null)}function j(){G=0,ae!==null&&(window.clearInterval(ae),ae=null)}function P(){v?.(),v=null,f?.(),f=null}function R(){o=!0,k?.(),k=null,P(),at.destroy(),vt(),w(),j(),Se!==null&&(window.clearTimeout(Se),Se=null),document.removeEventListener("keydown",Ye),e.classList.remove("bare-login"),vo.get(e)===R&&vo.delete(e)}document.addEventListener("keydown",Ye),vo.set(e,R);function ce(h){vt(),ie=h,Je=window.setInterval(()=>{ie-=1,ie<=0&&vt();const M=e.querySelector('[data-act="jn-send-code"]');M&&(M.disabled=ie>0,M.textContent=ie>0?`${ie} 秒后重发`:Q?"重新获取":"获取验证码")},1e3)}function xe(h){w(),O=h,H=window.setInterval(()=>{O-=1,O<=0&&w();const M=e.querySelector('[data-act="ap-send-code"]');M&&(M.disabled=O>0,M.textContent=O>0?`${O} 秒后重发`:Te?"重新获取":"获取验证码")},1e3)}function De(){const h=e.querySelector("#au-reg-ferr");if(h)if(ee){h.hidden=!1;const M=h.querySelector('[data-role="ferr-text"]');M&&(M.textContent=ee)}else h.hidden=!0}function Ne(h){const M=e.querySelector(`.au-field[data-f="${h}"]`),N=e.querySelector(`#au-${h}`),U=e.querySelector(`#au-${h}-err`),C=_[h]??"";M?.classList.toggle("bad",!!C),N?.setAttribute("aria-invalid",C?"true":"false"),U&&(U.textContent=C)}function it(h,M){const N=e.querySelector("form[data-reg-form] fieldset"),U=e.querySelector('form[data-reg-form] button[type="submit"]');N&&(N.disabled=We),U&&(U.disabled=We,U.innerHTML=We?`<span class="au-spinner" aria-hidden="true"></span><span>${n(h)}</span>`:`<span>${n(M)}</span>`)}function dt(h,M){at.close(!1),i=M??(document.activeElement instanceof HTMLElement?document.activeElement:null),r=h,pt(),e.querySelector('[data-role="modal-host"] .au-account-dlg')?.focus()}function ke(){if(!r)return;r=null,p=null,P(),pt();const h=i;i=null,h&&document.contains(h)&&h.focus({preventScroll:!0})}function pe(){return`
      <div class="au-account-scrim" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="alertdialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">请阅读并同意</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${ko}</button>
          </div>
          <div class="db">
            <p class="au-dlead" style="margin-bottom:0;">
              发送验证码前，请先阅读并同意 PACOM
              ${Pi()}。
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
    `}function pt(){const h=e.querySelector('[data-role="modal-host"]');if(h){if(P(),!r){h.innerHTML="";return}h.innerHTML=r==="contact"?Pl():r==="withdraw_confirm"?Re():pe(),v=Hl(h.querySelector(".au-account-dlg")),f=Vl(h),h.querySelectorAll('[data-act="close-modal"]').forEach(M=>{M.addEventListener("click",()=>ke())}),h.querySelector('[data-role="modal-scrim"]')?.addEventListener("click",M=>{M.target===M.currentTarget&&ke()}),h.querySelector('[data-act="consent-confirm"]')?.addEventListener("click",()=>{const M=p;p=null,r=null,P(),pt(),M?.()}),h.querySelector('[data-act="withdraw-confirm"]')?.addEventListener("click",async()=>{if(!(!c||!t.withdrawJoinApplication||g)){r=null,P(),pt(),g=!0,ee="",St();try{if(await t.withdrawJoinApplication(c.requestId,c.withdrawToken),o)return;g=!1,c=null,K="",Q="",Fe+=1,vt(),y="申请已撤回，修改信息并重新验证后即可再次提交。",St()}catch(M){if(o)return;g=!1,ee=M instanceof Error?M.message:"暂时无法撤回申请，请稍后再试。",St()}}})}}function bt(h,M,N,U){return`
      <div class="au-field au-consent-field ${_[U]?"bad":""}" data-f="${U}">
        <div class="au-check au-consent-row">
          <input id="${h}" type="checkbox" name="${M}" aria-labelledby="${h}-text" ${N?"checked":""} aria-invalid="${_[U]?"true":"false"}" />
          <span class="au-consent-text" id="${h}-text">
            <label class="au-consent-label" for="${h}">我已阅读并同意 PACOM </label>${Pi(h)}
          </span>
        </div>
        <p class="au-err" id="au-${U}-err" aria-live="polite">${n(_[U]??"")}</p>
      </div>
    `}async function Jt(h){const M=h.replace(/\D/g,"");if(M.length!==9){Y="",re=!1,Pt();return}const N=++D;re=!0,Y="",Pt();try{const U=await t.resolveInviteCode(M);if(o||N!==D)return;re=!1,U.valid&&U.organizationName?(Y=U.organizationName,delete _.jn_code):(Y="",_.jn_code=U.message??"邀请码不正确或已失效，请向机构管理员确认。"),Ne("jn_code"),Pt()}catch(U){if(o||N!==D)return;re=!1,Y="",_.jn_code=U instanceof Error?U.message:"暂时无法核验邀请码，请稍后再试。",Ne("jn_code"),Pt()}}function Pt(){const h=e.querySelector('[data-role="jn-code-match"]'),M=e.querySelector('[data-role="jn-nocode-wrap"]');h&&(Y?(h.hidden=!1,h.innerHTML=`${_i}<span>目标机构：${n(Y)}</span>`):(h.hidden=!0,h.innerHTML="")),M&&(M.hidden=!!Y)}function Kt(){const h=`
      <span data-role="jn-nocode-wrap" ${Y?"hidden":""}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-jn-nocode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-jn-nocode-pop"><span>没有邀请码？</span></button>
        <span id="au-jn-nocode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="没有邀请码说明" hidden>
          <span class="ws-info-text">请向所在机构的管理员获取 9 位邀请码；如需为新企业开通，请切换上方「申请开通机构」。</span>
        </span>
      </span>
    `,M=`
      <span data-role="jn-novcode-wrap" ${Q?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-jn-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-jn-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-jn-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认邮箱或手机号码无误，检查垃圾邮件或短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `;return`
      <p class="au-lead">填写机构 9 位邀请码，管理员批准后即可访问。</p>
      ${y?`<div class="au-notice-soft au-form-notice" data-role="jn-form-notice" role="status">${Vn}<span>${n(y)}</span></div>`:""}
      <form class="au-reg-form" data-reg-form="join" novalidate>
        <fieldset ${We?"disabled":""}>
          <div class="au-field ${_.jn_code?"bad":""}" data-f="jn_code">
            <div class="au-lab">
              <label for="au-jn_code">机构邀请码</label>
              ${h}
            </div>
            <div class="au-ctl">
              <input id="au-jn_code" name="jn_code" class="au-in" type="text" inputmode="numeric" autocomplete="off" maxlength="11" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(Oe)}" aria-invalid="${_.jn_code?"true":"false"}" />
            </div>
            <div class="au-code-match" data-role="jn-code-match" role="status" aria-live="polite" ${Y?"":"hidden"}>
              ${Y?`${_i}<span>目标机构：${n(Y)}</span>`:""}
            </div>
            <p class="au-err" id="au-jn_code-err" aria-live="polite">${n(_.jn_code??"")}</p>
          </div>

          <div class="au-field ${_.jn_name?"bad":""}" data-f="jn_name">
            <div class="au-lab"><label for="au-jn_name">姓名</label></div>
            <div class="au-ctl">
              <input id="au-jn_name" name="jn_name" class="au-in" type="text" autocomplete="name" value="${n(E)}" aria-invalid="${_.jn_name?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_name-err" aria-live="polite">${n(_.jn_name??"")}</p>
          </div>

          <div class="au-field ${_.jn_dept?"bad":""}" data-f="jn_dept">
            <div class="au-lab"><label for="au-jn_dept">部门 / 职务<span class="fld-opt">选填</span></label></div>
            <div class="au-ctl">
              <input id="au-jn_dept" name="jn_dept" class="au-in" type="text" autocomplete="organization-title" value="${n(T)}" aria-invalid="${_.jn_dept?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_dept-err" aria-live="polite">${n(_.jn_dept??"")}</p>
          </div>

          <div class="au-field ${_.jn_account?"bad":""}" data-f="jn_account">
            <div class="au-lab"><label for="au-jn_account">电子邮箱或手机号码</label></div>
            <div class="au-ctl">
              <input id="au-jn_account" name="jn_account" class="au-in has-code-btn" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(B)}" aria-invalid="${_.jn_account?"true":"false"}" />
              <button type="button" class="au-suffix au-getcode" data-act="jn-send-code" ${ie>0?"disabled":""}>
                ${ie>0?`${ie} 秒后重发`:Q?"重新获取":"获取验证码"}
              </button>
            </div>
            <p class="au-err" id="au-jn_account-err" aria-live="polite">${n(_.jn_account??"")}</p>
            <p class="au-hint" id="au-jn_account-hint" role="status" aria-live="polite">${Q?`验证码已发送至 ${n(Q)}`:""}</p>
          </div>

          <div class="au-field ${_.jn_vcode?"bad":""}" data-f="jn_vcode">
            <div class="au-lab">
              <label for="au-jn_vcode">验证码</label>
              ${M}
            </div>
            <div class="au-ctl">
              <input id="au-jn_vcode" name="jn_vcode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(K)}" aria-invalid="${_.jn_vcode?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_vcode-err" aria-live="polite">${n(_.jn_vcode??"")}</p>
          </div>

          <div class="au-field ${_.jn_pwd?"bad":""}" data-f="jn_pwd">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-jn_pwd">设置密码</label>
                ${Nn("au-jn-pwd-info","设置密码说明",Gs)}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-jn_pwd" name="jn_pwd" class="au-in has-suffix" type="${Le?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(ue)}" aria-invalid="${_.jn_pwd?"true":"false"}" />
              <button type="button" class="au-suffix au-eye" data-act="jn-toggle-eye" aria-controls="au-jn_pwd" aria-label="${Le?"隐藏密码":"显示密码"}">
                ${Le?Qa:Ja}
              </button>
            </div>
            <p class="au-err" id="au-jn_pwd-err" aria-live="polite">${n(_.jn_pwd??"")}</p>
          </div>

          ${bt("au-jn_consent","jn_consent",tt,"jn_consent")}

          <div class="au-ferr" id="au-reg-ferr" role="alert" ${ee?"":"hidden"}>
            ${Ya}
            <span data-role="ferr-text">${n(ee)}</span>
          </div>

          <button type="submit" class="au-primary" ${We?"disabled":""}>
            ${We?'<span class="au-spinner" aria-hidden="true"></span><span>正在提交…</span>':"<span>注册并申请加入</span>"}
          </button>
        </fieldset>
      </form>
    `}function At(){const h=Ti(F),M=Ea(He),N=M>=yn*.8?`${M} / ${yn}`:"",U=`
      <span data-role="ap-novcode-wrap" ${Te?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-ap-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-ap-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-ap-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `;return`
      <p class="au-lead">提交企业信息，经 PACOM 审核通过后开通机构。</p>
      <form class="au-reg-form" data-reg-form="apply" novalidate>
        <fieldset ${We?"disabled":""}>
          <div class="au-field ${_.ap_org?"bad":""}" data-f="ap_org">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-ap_org">机构名称</label>
                ${Nn("au-ap-org-info","机构名称说明",["请填写营业执照等登记证书上的完整名称。"])}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-ap_org" name="ap_org" class="au-in" type="text" autocomplete="organization" value="${n(X)}" aria-invalid="${_.ap_org?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_org-err" aria-live="polite">${n(_.ap_org??"")}</p>
          </div>

          <div class="au-field ${_.ap_region?"bad":""}" data-f="ap_region">
            <div class="au-lab"><label for="au-ap_prov">所在地区</label></div>
            <div class="au-row-eq">
              <div class="au-select-wrap">
                <select id="au-ap_prov" name="ap_prov" class="au-select ${F?"":"is-placeholder"}" aria-label="省份" aria-invalid="${_.ap_region?"true":"false"}">
                  <option value="" ${F?"":"selected"}>省份</option>
                  ${Tl.map(([C])=>`<option value="${n(C)}" ${F===C?"selected":""}>${n(C)}</option>`).join("")}
                </select>
                ${Di}
              </div>
              <div class="au-select-wrap">
                <select id="au-ap_city" name="ap_city" class="au-select ${me?"":"is-placeholder"}" aria-label="城市" ${F?"":"disabled"} aria-invalid="${_.ap_region?"true":"false"}">
                  <option value="" ${me?"":"selected"}>城市</option>
                  ${h.map(C=>`<option value="${n(C)}" ${me===C?"selected":""}>${n(C)}</option>`).join("")}
                </select>
                ${Di}
              </div>
            </div>
            <p class="au-err" id="au-ap_region-err" aria-live="polite">${n(_.ap_region??"")}</p>
          </div>

          <div class="au-field ${_.ap_name?"bad":""}" data-f="ap_name">
            <div class="au-lab"><label for="au-ap_name">姓名</label></div>
            <div class="au-ctl">
              <input id="au-ap_name" name="ap_name" class="au-in" type="text" autocomplete="name" value="${n(Ze)}" aria-invalid="${_.ap_name?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_name-err" aria-live="polite">${n(_.ap_name??"")}</p>
          </div>

          <div class="au-field ${_.ap_dept?"bad":""}" data-f="ap_dept">
            <div class="au-lab"><label for="au-ap_dept">部门 / 职务<span class="fld-opt">选填</span></label></div>
            <div class="au-ctl">
              <input id="au-ap_dept" name="ap_dept" class="au-in" type="text" autocomplete="organization-title" value="${n(se)}" aria-invalid="${_.ap_dept?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_dept-err" aria-live="polite">${n(_.ap_dept??"")}</p>
          </div>

          <div class="au-field ${_.ap_email?"bad":""}" data-f="ap_email">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-ap_email">电子邮箱</label>
                ${Nn("au-ap-email-info","电子邮箱说明",["审核结果与机构开通链接将发送至此邮箱，请填写常用工作邮箱。"])}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-ap_email" name="ap_email" class="au-in" type="email" inputmode="email" autocomplete="email" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(Ie)}" aria-invalid="${_.ap_email?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_email-err" aria-live="polite">${n(_.ap_email??"")}</p>
          </div>

          <div class="au-field ${_.ap_phone?"bad":""}" data-f="ap_phone">
            <div class="au-lab"><label for="au-ap_phone">手机号码</label></div>
            <div class="au-ctl">
              <input id="au-ap_phone" name="ap_phone" class="au-in has-code-btn" type="tel" inputmode="tel" autocomplete="tel" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n($e)}" aria-invalid="${_.ap_phone?"true":"false"}" />
              <button type="button" class="au-suffix au-getcode" data-act="ap-send-code" ${O>0?"disabled":""}>
                ${O>0?`${O} 秒后重发`:Te?"重新获取":"获取验证码"}
              </button>
            </div>
            <p class="au-err" id="au-ap_phone-err" aria-live="polite">${n(_.ap_phone??"")}</p>
            <p class="au-hint" id="au-ap_phone-hint" role="status" aria-live="polite">${Te?`验证码已发送至 ${n(Te)}`:""}</p>
          </div>

          <div class="au-field ${_.ap_sms?"bad":""}" data-f="ap_sms">
            <div class="au-lab">
              <label for="au-ap_sms">短信验证码</label>
              ${U}
            </div>
            <div class="au-ctl">
              <input id="au-ap_sms" name="ap_sms" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(Ke)}" aria-invalid="${_.ap_sms?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_sms-err" aria-live="polite">${n(_.ap_sms??"")}</p>
          </div>

          <div class="au-field ${_.ap_overview?"bad":""}" data-f="ap_overview">
            <div class="au-lab"><label for="au-ap_overview">项目概况<span class="fld-opt">选填</span></label></div>
            <div class="ws-textarea-shell au-note-shell">
              <textarea id="au-ap_overview" name="ap_overview" class="au-in au-ta au-ta-std" rows="3" aria-invalid="${_.ap_overview?"true":"false"}">${n(He)}</textarea>
              <button type="button" class="ws-resize" data-space-resize="au-ap_overview" aria-label="调整项目概况输入框高度；按上下方向键调整"></button>
            </div>
            <p class="au-err" id="au-ap_overview-err" aria-live="polite">${n(_.ap_overview??"")}</p>
            <p class="au-hint au-char-count" id="au-ap_overview-count" ${N?"":"hidden"}>${n(N)}</p>
          </div>

          ${bt("au-ap_consent","ap_consent",Pe,"ap_consent")}

          <div class="au-ferr" id="au-reg-ferr" role="alert" ${ee?"":"hidden"}>
            ${Ya}
            <span data-role="ferr-text">${n(ee)}</span>
          </div>

          <button type="submit" class="au-primary" ${We?"disabled":""}>
            ${We?'<span class="au-spinner" aria-hidden="true"></span><span>正在提交…</span>':"<span>提交开通申请</span>"}
          </button>
        </fieldset>
      </form>
    `}async function Nt(){const h=Jo(B);if(h){_.jn_account=h,Ne("jn_account"),e.querySelector("#au-jn_account")?.focus({preventScroll:!0});return}delete _.jn_account,Ne("jn_account");const M=zt(B),N=++Fe,U=e.querySelector('[data-act="jn-send-code"]');U&&(U.disabled=!0,U.textContent="发送中…");try{const C=await t.sendVerificationCode({target:M,purpose:"register_join",consentAcceptedAt:new Date().toISOString()});if(o||N!==Fe||zt(B)!==M)return;Q=C.maskedTarget||Xa(M);const V=e.querySelector("#au-jn_account-hint");V&&(V.textContent=`验证码已发送至 ${Q}`);const W=e.querySelector('[data-role="jn-novcode-wrap"]');W&&(W.hidden=!1),ce(C.cooldownSeconds||60),U&&(U.disabled=!0,U.textContent=`${ie} 秒后重发`),e.querySelector("#au-jn_vcode")?.focus({preventScroll:!0})}catch(C){if(o||N!==Fe||zt(B)!==M)return;U&&(U.disabled=!1,U.textContent=Q?"重新获取":"获取验证码"),ee=C instanceof Error?C.message:"暂时无法发送验证码，请稍后再试。",De()}}async function Qt(){const h=Ba($e);if(h){_.ap_phone=h,Ne("ap_phone"),e.querySelector("#au-ap_phone")?.focus({preventScroll:!0});return}delete _.ap_phone,Ne("ap_phone");const M=zt($e),N=++z,U=e.querySelector('[data-act="ap-send-code"]');U&&(U.disabled=!0,U.textContent="发送中…");try{const C=await t.sendVerificationCode({target:M,purpose:"org_apply",consentAcceptedAt:new Date().toISOString()});if(o||N!==z||zt($e)!==M)return;Te=C.maskedTarget||Xa(M);const V=e.querySelector("#au-ap_phone-hint");V&&(V.textContent=`验证码已发送至 ${Te}`);const W=e.querySelector('[data-role="ap-novcode-wrap"]');W&&(W.hidden=!1),xe(C.cooldownSeconds||60),U&&(U.disabled=!0,U.textContent=`${O} 秒后重发`),e.querySelector("#au-ap_sms")?.focus({preventScroll:!0})}catch(C){if(o||N!==z||zt($e)!==M)return;U&&(U.disabled=!1,U.textContent=Te?"重新获取":"获取验证码"),ee=C instanceof Error?C.message:"暂时无法发送验证码，请稍后再试。",De()}}function Ia(h){at.bind(h);const M=h.querySelector("#au-jn_code"),N=h.querySelector("#au-jn_name"),U=h.querySelector("#au-jn_dept"),C=h.querySelector("#au-jn_account"),V=h.querySelector("#au-jn_vcode"),W=h.querySelector("#au-jn_pwd"),we=h.querySelector("#au-jn_consent");M?.addEventListener("input",()=>{Oe=Ri(M.value),M.value=Oe,(_.jn_code||ee)&&(delete _.jn_code,ee="",Ne("jn_code"),De()),Jt(Oe)}),N?.addEventListener("input",()=>{E=N.value,(_.jn_name||ee)&&(delete _.jn_name,ee="",Ne("jn_name"),De())}),U?.addEventListener("input",()=>{T=U.value,_.jn_dept&&(delete _.jn_dept,Ne("jn_dept"))}),C?.addEventListener("input",()=>{if(B=C.value,Fe+=1,Q||ie>0){Q="",vt();const Be=h.querySelector("#au-jn_account-hint");Be&&(Be.textContent="");const be=h.querySelector('[data-role="jn-novcode-wrap"]');be&&(be.hidden=!0),at.close(!1);const ge=h.querySelector('[data-act="jn-send-code"]');ge&&(ge.disabled=!1,ge.textContent="获取验证码")}(_.jn_account||ee)&&(delete _.jn_account,ee="",Ne("jn_account"),De())}),V?.addEventListener("input",()=>{K=V.value.replace(/\D/g,"").slice(0,6),V.value=K,(_.jn_vcode||ee)&&(delete _.jn_vcode,ee="",Ne("jn_vcode"),De())}),W?.addEventListener("input",()=>{ue=W.value,(_.jn_pwd||ee)&&(delete _.jn_pwd,ee="",Ne("jn_pwd"),De())}),we?.addEventListener("change",()=>{tt=we.checked,tt&&_.jn_consent&&(delete _.jn_consent,Ne("jn_consent"))}),h.querySelector('[data-act="jn-toggle-eye"]')?.addEventListener("click",Be=>{Le=!Le;const be=Be.currentTarget;if(W){const ge=W.selectionStart,Ae=W.selectionEnd;W.type=Le?"text":"password",W.focus({preventScroll:!0}),ge!==null&&Ae!==null&&W.setSelectionRange(ge,Ae)}be.setAttribute("aria-label",Le?"隐藏密码":"显示密码"),be.innerHTML=Le?Qa:Ja}),h.querySelector('[data-act="jn-send-code"]')?.addEventListener("click",Be=>{const be=Jo(B);if(be){_.jn_account=be,Ne("jn_account"),C?.focus({preventScroll:!0});return}if(!tt){p=()=>{tt=!0,we&&(we.checked=!0),delete _.jn_consent,Ne("jn_consent"),Nt()},dt("consent_ask",Be.currentTarget);return}Nt()}),h.querySelector('form[data-reg-form="join"]')?.addEventListener("submit",async Be=>{if(Be.preventDefault(),We)return;_={},ee="",y&&(y="",h.querySelector('[data-role="jn-form-notice"]')?.remove());const be=Oe.replace(/\D/g,"");if(be.length!==9)_.jn_code="请输入 9 位机构邀请码";else if(!Y){const ze=++D;re=!0;try{const nt=await t.resolveInviteCode(be);if(o||ze!==D)return;re=!1,nt.valid&&nt.organizationName?(Y=nt.organizationName,Pt()):_.jn_code=nt.message??"邀请码不正确或已失效，请向机构管理员确认。"}catch(nt){if(o||ze!==D)return;re=!1,_.jn_code=nt instanceof Error?nt.message:"暂时无法核验邀请码，请稍后再试。"}}E.trim()?Ea(E.trim())>Pn&&(_.jn_name=`姓名不超过 ${Pn} 个字`):_.jn_name="请输入姓名",Ea(T.trim())>Yo&&(_.jn_dept=`部门 / 职务不超过 ${Yo} 个字`);const ge=Jo(B);ge&&(_.jn_account=ge),/^\d{6}$/.test(K.trim())||(_.jn_vcode="请输入 6 位验证码");const Ae=Ks(ue);Ae&&(_.jn_pwd=Ae),tt||(_.jn_consent="请阅读并同意隐私政策和使用条款");for(const ze of["jn_code","jn_name","jn_dept","jn_account","jn_vcode","jn_pwd","jn_consent"])Ne(ze);if(De(),Object.keys(_).length>0){const ze=Object.keys(_)[0];h.querySelector(`#au-${ze}`)?.focus({preventScroll:!0});return}We=!0,it("正在提交…","注册并申请加入");try{if(c=await t.registerAndJoin({inviteCode:be,displayName:E.trim(),departmentTitle:T.trim()||void 0,account:zt(B),verificationCode:K.trim(),password:ue,consentAcceptedAt:new Date().toISOString()}),o)return;We=!1,St()}catch(ze){if(o)return;We=!1,ee=ze instanceof Error?ze.message:"暂时无法提交申请，请稍后再试。",it("正在提交…","注册并申请加入"),De()}})}function qa(h){at.bind(h),Nl(h);const M=h.querySelector("#au-ap_org"),N=h.querySelector("#au-ap_prov"),U=h.querySelector("#au-ap_city"),C=h.querySelector("#au-ap_name"),V=h.querySelector("#au-ap_dept"),W=h.querySelector("#au-ap_email"),we=h.querySelector("#au-ap_phone"),Be=h.querySelector("#au-ap_sms"),be=h.querySelector("#au-ap_overview"),ge=h.querySelector("#au-ap_overview-count"),Ae=h.querySelector("#au-ap_consent");M?.addEventListener("input",()=>{X=M.value,(_.ap_org||ee)&&(delete _.ap_org,ee="",Ne("ap_org"),De())}),N?.addEventListener("change",()=>{F=N.value,N.classList.toggle("is-placeholder",!F);const ze=Ti(F);me=ze.length===1?ze[0]:"",U&&(U.disabled=!F,U.innerHTML=`<option value="" ${me?"":"selected"}>城市</option>`+ze.map(nt=>`<option value="${n(nt)}" ${me===nt?"selected":""}>${n(nt)}</option>`).join(""),U.classList.toggle("is-placeholder",!me)),F&&me&&_.ap_region&&(delete _.ap_region,Ne("ap_region"))}),U?.addEventListener("change",()=>{me=U.value,U.classList.toggle("is-placeholder",!me),F&&me&&_.ap_region&&(delete _.ap_region,Ne("ap_region"))}),C?.addEventListener("input",()=>{Ze=C.value,(_.ap_name||ee)&&(delete _.ap_name,ee="",Ne("ap_name"),De())}),V?.addEventListener("input",()=>{se=V.value,_.ap_dept&&(delete _.ap_dept,Ne("ap_dept"))}),W?.addEventListener("input",()=>{Ie=W.value,(_.ap_email||ee)&&(delete _.ap_email,ee="",Ne("ap_email"),De())}),we?.addEventListener("input",()=>{if($e=we.value,z+=1,Te||O>0){Te="",w();const ze=h.querySelector("#au-ap_phone-hint");ze&&(ze.textContent="");const nt=h.querySelector('[data-role="ap-novcode-wrap"]');nt&&(nt.hidden=!0),at.close(!1);const mt=h.querySelector('[data-act="ap-send-code"]');mt&&(mt.disabled=!1,mt.textContent="获取验证码")}(_.ap_phone||ee)&&(delete _.ap_phone,ee="",Ne("ap_phone"),De())}),Be?.addEventListener("input",()=>{Ke=Be.value.replace(/\D/g,"").slice(0,6),Be.value=Ke,(_.ap_sms||ee)&&(delete _.ap_sms,ee="",Ne("ap_sms"),De())}),be?.addEventListener("input",()=>{He=be.value;const ze=Ea(He);ge&&(ze>=yn*.8?(ge.textContent=`${ze} / ${yn}`,ge.hidden=!1):ge.hidden=!0),_.ap_overview&&ze<=yn&&(delete _.ap_overview,Ne("ap_overview"))}),Ae?.addEventListener("change",()=>{Pe=Ae.checked,Pe&&_.ap_consent&&(delete _.ap_consent,Ne("ap_consent"))}),h.querySelector('[data-act="ap-send-code"]')?.addEventListener("click",ze=>{const nt=Ba($e);if(nt){_.ap_phone=nt,Ne("ap_phone"),we?.focus({preventScroll:!0});return}if(!Pe){p=()=>{Pe=!0,Ae&&(Ae.checked=!0),delete _.ap_consent,Ne("ap_consent"),Qt()},dt("consent_ask",ze.currentTarget);return}Qt()}),h.querySelector('form[data-reg-form="apply"]')?.addEventListener("submit",async ze=>{if(ze.preventDefault(),We)return;_={},ee="",X.trim()?Ea(X.trim())>bl&&(_.ap_org=`机构名称不超过 ${bl} 个字`):_.ap_org="请输入机构名称",(!F||!me)&&(_.ap_region="请选择所在地区"),Ze.trim()?Ea(Ze.trim())>Pn&&(_.ap_name=`姓名不超过 ${Pn} 个字`):_.ap_name="请输入姓名",Ea(se.trim())>Yo&&(_.ap_dept=`部门 / 职务不超过 ${Yo} 个字`),Hn(Ie)||(_.ap_email="请输入有效的电子邮箱");const nt=Ba($e);nt&&(_.ap_phone=nt),/^\d{6}$/.test(Ke.trim())||(_.ap_sms="请输入 6 位短信验证码"),Ea(He)>yn&&(_.ap_overview=`项目概况不超过 ${yn} 个字`),Pe||(_.ap_consent="请阅读并同意隐私政策和使用条款");for(const mt of["ap_org","ap_region","ap_name","ap_dept","ap_email","ap_phone","ap_sms","ap_overview","ap_consent"])Ne(mt);if(De(),Object.keys(_).length>0){const mt=Object.keys(_)[0],Qe=mt==="ap_region"?F?"au-ap_city":"au-ap_prov":`au-${mt}`;h.querySelector(`#${Qe}`)?.focus({preventScroll:!0});return}We=!0,it("正在提交…","提交开通申请");try{if(u=await t.submitOrgApplication({organizationName:X.trim(),province:F,city:me,contactName:Ze.trim(),departmentTitle:se.trim()||void 0,email:zt(Ie),phone:zt($e),smsCode:Ke.trim(),projectOverview:He.trim()||void 0,consentAcceptedAt:new Date().toISOString()}),o)return;We=!1,St()}catch(mt){if(o)return;We=!1,ee=mt instanceof Error?mt.message:"暂时无法提交开通申请，请稍后再试。",it("正在提交…","提交开通申请"),De()}})}function Tt(){at.close(!1);const h=e.querySelector('[data-role="reg-body-host"]');if(!h)return;h.setAttribute("aria-labelledby","au-tab-"+s);const M=s==="join"?"register-join":"org-application",N=t.authCapabilities.has(M)?"":`<div class="au-notice-soft au-form-notice" role="status">${Vn}<span>${Ns[M]}</span></div>`;s==="join"?(h.innerHTML=N+Kt(),Ia(h)):(h.innerHTML=N+At(),qa(h))}function Ut(h,M=!1){s===h||We||(s=h,_={},ee="",y="",e.querySelectorAll('[data-act="switch-reg-tab"]').forEach(N=>{const U=N.dataset.tab===h;N.setAttribute("aria-selected",String(U)),N.tabIndex=U?0:-1,U&&M&&N.focus({preventScroll:!0})}),Kn(e),Tt(),e.querySelector(".au-left")?.scrollTo({top:0}))}function Aa(){if(u)return{title:"开通申请已提交 ｜ PACOM Station",bodyHtml:`
          <h1 class="au-h1">开通申请已提交</h1>
          <p class="au-lead">预计 1–2 个工作日完成审核，审核通过后将发送开通链接至你的邮箱。</p>
          <div class="au-summary-card">
            <div class="au-summary-row">
              <span class="au-summary-k">申请单号</span>
              <span class="au-summary-v au-summary-v-copy is-tabular">
                <span>${n(u.applicationId)}</span>
                <button type="button" class="au-summary-copy-btn" data-act="copy-receipt" data-copy-val="${n(u.applicationId)}" aria-label="复制申请单号" title="复制申请单号">${ho}</button>
              </span>
            </div>
            <div class="au-summary-row"><span class="au-summary-k">申请机构</span><span class="au-summary-v">${n(u.organizationName)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">通知邮箱</span><span class="au-summary-v is-tabular">${n(u.maskedEmail)}</span></div>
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
        <div class="au-ferr" id="au-reg-ferr" role="alert" ${ee?"":"hidden"}>
          ${Ya}
          <span data-role="ferr-text">${n(ee)}</span>
        </div>
        <button type="button" class="au-secondary" data-act="back-login"><span>返回登录</span></button>
        ${t.withdrawJoinApplication?`
          <div class="au-quiet-action">
            <button type="button" class="au-quiet-btn" data-act="ask-withdraw" ${g?"disabled":""}>${g?"正在撤回…":"撤回申请"}</button>
          </div>`:""}
      `}}function Ua(h){j(),G=h,ae=window.setInterval(()=>{G-=1,G<=0&&j();const M=e.querySelector('[data-act="iv-send-sec"]');M&&(M.disabled=G>0,M.textContent=G>0?`${G} 秒后重发`:le?"重新获取":"获取验证码")},1e3)}function la(h){return h.requiredSecondaryChannel!==void 0?h.requiredSecondaryChannel:qr(h.kind,h.role,h.targetChannel)}function ln(h){return zt(h).toLowerCase().replace(/[\s\-()]/g,"")}function kt(h,M){if(!h)return!1;const N=ln(M.targetValue);if(!N)return!1;const U=M.targetChannel==="email"?h.email:h.phone;return!!U&&ln(U)===N}async function Rt(h){const M=h==="phone"?Ba(ne):Hn(ne)?"":"请输入有效的电子邮箱";if(M){_.iv_sec=M,Ne("iv_sec"),e.querySelector("#au-iv_sec")?.focus({preventScroll:!0});return}delete _.iv_sec,Ne("iv_sec");const N=zt(ne),U=++fe,C=e.querySelector('[data-act="iv-send-sec"]');C&&(C.disabled=!0,C.textContent="发送中…");try{const V=await t.sendVerificationCode({target:N,purpose:"bind",consentAcceptedAt:new Date().toISOString()});if(o||U!==fe||zt(ne)!==N)return;le=V.maskedTarget||Xa(N);const W=e.querySelector("#au-iv_sec-hint");W&&(W.textContent=`验证码已发送至 ${le}`);const we=e.querySelector('[data-role="iv-novcode-wrap"]');we&&(we.hidden=!1),Ua(V.cooldownSeconds||60),C&&(C.disabled=!0,C.textContent=`${G} 秒后重发`),e.querySelector("#au-iv_seccode")?.focus({preventScroll:!0})}catch(V){if(o||U!==fe||zt(ne)!==N)return;C&&(C.disabled=!1,C.textContent=le?"重新获取":"获取验证码"),ee=V instanceof Error?V.message:"暂时无法发送验证码，请稍后再试。",De()}}function ta(){if($)return{title:"核验链接 ｜ PACOM Station",bodyHtml:`
          <div class="au-loading-state" role="status" aria-live="polite">
            <span class="au-spinner au-spinner--muted" aria-hidden="true"></span>
            <span>正在核验链接…</span>
          </div>
        `};if(q&&q.status==="accepted"){const ge=q.kind==="owner",Ae=ge?"机构已完成开通":"邀请已被接受",ze=m?`该${ge?"开通":"邀请"}链接已完成激活，你可以直接进入工作区访问<b>${n(q.organizationName)}</b>。`:`该${ge?"开通":"邀请"}链接已完成激活，你可以直接登录访问<b>${n(q.organizationName)}</b>。`;return{title:`${Ae} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${Ae}</h1>
          <p class="au-lead">${ze}</p>
          <button type="button" class="au-secondary" data-act="${m?"iv-back-ws":"back-login"}"><span>${m?"进入工作区":"前往登录"}</span></button>
        `}}if(te||!q||q.status!=="pending"){const ge=q?.kind==="owner",Ae=q?.organizationName?n(q.organizationName):"",ze=q?.inviterName?n(q.inviterName):"机构管理员";let nt="邀请链接已失效",mt="此链接无效或已过期，请联系邀请人或机构管理员重新发送。";return te?(t.authCapabilities.has("invitation")||(nt="暂时无法核验邀请"),mt=n(te)):q?.status==="expired"?(nt=ge?"开通链接已过期":"邀请链接已过期",mt=ge?`开通${Ae?`<b>${Ae}</b>的`:""}链接已过期，请联系支持团队重新发送。`:`加入${Ae?`<b>${Ae}</b>的`:""}邀请链接已过期，请联系${ze}重新发送。`):q?.status==="revoked"&&(nt=ge?"开通链接已撤销":"邀请已撤销",mt=ge?`开通${Ae?`<b>${Ae}</b>的`:""}链接已被撤销，请联系支持团队重新发送。`:`加入${Ae?`<b>${Ae}</b>的`:""}邀请已被撤销，如需加入请联系${ze}重新发送。`),{title:`${nt} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${nt}</h1>
          <p class="au-lead">${mt}</p>
          <button type="button" class="au-secondary" data-act="${m?"iv-back-ws":"back-login"}"><span>${m?"返回工作区":"返回登录"}</span></button>
        `}}const h=q,M=h.kind==="owner",N=M?"开通机构":"加入机构",U=h.targetChannel==="phone"?"受邀手机号码":"受邀电子邮箱",C=h.targetChannel==="phone"?Bi(h.targetValue):h.targetValue;if(m){if(kt(m,h)){const nt=M?`<b>${n(h.organizationName)}</b>已审核通过，确认后即以机构管理员身份完成开通。<span class="au-lead-meta">有效期至 ${n(h.expiresAt)}</span>`:`${n(h.inviterName||"机构管理员")}邀请你以${n(h.roleLabel||"成员")}身份加入<b>${n(h.organizationName)}</b>。<span class="au-lead-meta">有效期至 ${n(h.expiresAt)}</span>`;return{title:`${N} ｜ PACOM Station`,bodyHtml:`
            <h1 class="au-h1">${N}</h1>
            <p class="au-lead">${nt}</p>
            <div class="au-summary-card">
              <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${n(h.organizationName)}</span></div>
              <div class="au-summary-row"><span class="au-summary-k">授予角色</span><span class="au-summary-v">${n(h.roleLabel||(M?"机构管理员":"成员"))}</span></div>
              <div class="au-summary-row"><span class="au-summary-k">当前账户</span><span class="au-summary-v is-tabular">${n(m.displayName)} ｜ ${n(C)}</span></div>
            </div>
            <div class="au-ferr" id="au-reg-ferr" role="alert" ${ee?"":"hidden"}>
              ${Ya}
              <span data-role="ferr-text">${n(ee)}</span>
            </div>
            <button type="button" class="au-primary" data-act="iv-confirm-join" ${We?"disabled":""}>
              ${We?'<span class="au-spinner" aria-hidden="true"></span><span>正在处理…</span>':`<span>${M?"确认开通":"确认加入"}</span>`}
            </button>
            <div class="au-quiet-action">
              <button type="button" class="au-quiet-btn" data-act="iv-back-ws">返回工作区</button>
            </div>
          `}}const ge=Xa(h.targetValue),Ae=m.email||(m.phone?Bi(m.phone):"");return{title:"请切换至受邀账户 ｜ PACOM Station",bodyHtml:`
          <h1 class="au-h1">请切换至受邀账户</h1>
          <p class="au-lead">${M?`该开通链接面向 <b>${n(ge)}</b> 开通${n(h.organizationName)}，与当前登录账户不一致。`:`该邀请面向 <b>${n(ge)}</b> 加入${n(h.organizationName)}，与当前登录账户不一致。`}</p>
          <div class="au-summary-card">
            <div class="au-summary-row"><span class="au-summary-k">当前账户</span><span class="au-summary-v is-tabular">${n(m.displayName)}${Ae?` ｜ ${n(Ae)}`:""}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">受邀账户</span><span class="au-summary-v is-tabular">${n(ge)}</span></div>
          </div>
          <button type="button" class="au-primary" data-act="iv-switch-account"><span>切换账户登录</span></button>
          <div class="au-quiet-action">
            <button type="button" class="au-quiet-btn" data-act="iv-back-ws">返回工作区</button>
          </div>
        `}}if(h.accountExists){const ge=M?`<b>${n(h.organizationName)}</b>已审核通过，请先登录已有账户完成开通。<span class="au-lead-meta">有效期至 ${n(h.expiresAt)}</span>`:`${n(h.inviterName||"机构管理员")}邀请你以${n(h.roleLabel||"成员")}身份加入<b>${n(h.organizationName)}</b>，请先登录已有账户完成确认。<span class="au-lead-meta">有效期至 ${n(h.expiresAt)}</span>`;return{title:`${N} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${N}</h1>
          <p class="au-lead">${ge}</p>
          <div class="au-summary-card">
            <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${n(h.organizationName)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">授予角色</span><span class="au-summary-v">${n(h.roleLabel||(M?"机构管理员":"成员"))}</span></div>
            <div class="au-summary-row">
              <span class="au-summary-k">受邀账户</span>
              <span class="au-summary-v au-summary-v-copy is-tabular">
                <span>${n(C)}</span>
                <span class="au-status-pill au-status-pill--neutral">已注册</span>
              </span>
            </div>
          </div>
          <button type="button" class="au-primary" data-act="iv-go-login"><span>${M?"登录并开通":"登录并加入"}</span></button>
        `}}const V=M?`<b>${n(h.organizationName)}</b>已审核通过，设置密码后即以机构管理员身份开通。<span class="au-lead-meta">有效期至 ${n(h.expiresAt)}</span>`:`${n(h.inviterName||"机构管理员")}邀请你以${n(h.roleLabel||"成员")}身份加入<b>${n(h.organizationName)}</b>。<span class="au-lead-meta">有效期至 ${n(h.expiresAt)}</span>`,W=M?"完成开通":"注册并加入",we=la(h),Be=M?`
        <div class="au-field">
          <div class="au-lab">
            <span class="au-lab-t">管理员账户</span>
            <span class="au-lab-status">${zi}<span>已核验</span></span>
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
            <span class="au-lab-t">${U}</span>
            <span class="au-lab-status">${zi}<span>已核验</span></span>
          </div>
          <div class="au-locked-card">
            <span class="au-locked-val">${n(C)}</span>
          </div>
        </div>`,be=we?(()=>{const ge=we==="phone",Ae=ge?"手机号码":"电子邮箱",ze=ge?"用于新设备登录、敏感操作与重置密码时的身份验证。":"机构管理员须绑定电子邮箱，用于接收订单、续费与安全通知。",nt=ge?"短信验证码":"邮件验证码",mt=ge?"请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。":"请确认电子邮箱无误并检查垃圾邮件箱；如仍未收到，可点击页脚「联系我们」获取协助。";return`
            <div class="au-field ${_.iv_sec?"bad":""}" data-f="iv_sec">
              <div class="au-lab">
                <span class="au-lab-group">
                  <label for="au-iv_sec">${Ae}</label>
                  ${Nn("au-iv-sec-info",`${Ae}说明`,[ze])}
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_sec" name="iv_sec" class="au-in has-code-btn" type="${ge?"tel":"email"}" inputmode="${ge?"tel":"email"}" autocomplete="${ge?"tel":"email"}" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(ne)}" aria-invalid="${_.iv_sec?"true":"false"}" />
                <button type="button" class="au-suffix au-getcode" data-act="iv-send-sec" ${G>0?"disabled":""}>
                  ${G>0?`${G} 秒后重发`:le?"重新获取":"获取验证码"}
                </button>
              </div>
              <p class="au-err" id="au-iv_sec-err" aria-live="polite">${n(_.iv_sec??"")}</p>
              <p class="au-hint" id="au-iv_sec-hint" role="status" aria-live="polite">${le?`验证码已发送至 ${n(le)}`:""}</p>
            </div>

            <div class="au-field ${_.iv_seccode?"bad":""}" data-f="iv_seccode">
              <div class="au-lab">
                <label for="au-iv_seccode">${nt}</label>
                <span data-role="iv-novcode-wrap" ${le?"":"hidden"}>
                  <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-iv-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-iv-novcode-pop"><span>收不到验证码？</span></button>
                  <span id="au-iv-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
                    <span class="ws-info-text">${mt}</span>
                  </span>
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_seccode" name="iv_seccode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(oe)}" aria-invalid="${_.iv_seccode?"true":"false"}" />
              </div>
              <p class="au-err" id="au-iv_seccode-err" aria-live="polite">${n(_.iv_seccode??"")}</p>
            </div>
          `})():"";return{title:`${N} ｜ PACOM Station`,bodyHtml:`
        <h1 class="au-h1">${N}</h1>
        <p class="au-lead">${V}</p>
        <form class="au-reg-form" data-reg-form="invite" novalidate>
          <fieldset ${We?"disabled":""}>
            ${Be}

            <div class="au-field ${_.iv_name?"bad":""}" data-f="iv_name">
              <div class="au-lab"><label for="au-iv_name">姓名</label></div>
              <div class="au-ctl">
                <input id="au-iv_name" name="iv_name" class="au-in" type="text" autocomplete="name" value="${n(de)}" aria-invalid="${_.iv_name?"true":"false"}" />
              </div>
              <p class="au-err" id="au-iv_name-err" aria-live="polite">${n(_.iv_name??"")}</p>
            </div>

            ${be}

            <div class="au-field ${_.iv_pwd?"bad":""}" data-f="iv_pwd">
              <div class="au-lab">
                <span class="au-lab-group">
                  <label for="au-iv_pwd">设置密码</label>
                  ${Nn("au-iv-pwd-info","设置密码说明",Gs)}
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_pwd" name="iv_pwd" class="au-in has-suffix" type="${ve?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${n(qe)}" aria-invalid="${_.iv_pwd?"true":"false"}" />
                <button type="button" class="au-suffix au-eye" data-act="iv-toggle-eye" aria-controls="au-iv_pwd" aria-label="${ve?"隐藏密码":"显示密码"}">
                  ${ve?Qa:Ja}
                </button>
              </div>
              <p class="au-err" id="au-iv_pwd-err" aria-live="polite">${n(_.iv_pwd??"")}</p>
            </div>

            ${bt("au-iv_consent","iv_consent",je,"iv_consent")}

            <div class="au-ferr" id="au-reg-ferr" role="alert" ${ee?"":"hidden"}>
              ${Ya}
              <span data-role="ferr-text">${n(ee)}</span>
            </div>

            <button type="submit" class="au-primary" ${We?"disabled":""}>
              ${We?`<span class="au-spinner" aria-hidden="true"></span><span>${M?"正在开通…":"正在提交…"}</span>`:`<span>${W}</span>`}
            </button>
          </fieldset>
        </form>
      `}}function gt(){at.bind(e),e.querySelector('[data-act="iv-back-ws"]')?.addEventListener("click",()=>{R(),a.onBackToWorkspace?a.onBackToWorkspace():a.onBackToLogin()}),e.querySelector('[data-act="iv-go-login"]')?.addEventListener("click",()=>{if(!q)return;const be=`#invite?token=${encodeURIComponent(q.token)}`,ge=q.kind==="owner"?`登录后即可开通${q.organizationName}`:`登录后即可加入${q.organizationName}`;R(),a.onGoLoginForInvite?a.onGoLoginForInvite(q.targetValue,ge,be):a.onBackToLogin()}),e.querySelector('[data-act="iv-switch-account"]')?.addEventListener("click",()=>{if(!q)return;const be=`#invite?token=${encodeURIComponent(q.token)}`,Ae=`请使用 ${Xa(q.targetValue)} 登录以${q.kind==="owner"?"开通机构":"接受邀请"}`;R(),a.onSwitchAccountForInvite?a.onSwitchAccountForInvite(be,Ae):a.onBackToLogin()}),e.querySelector('[data-act="iv-confirm-join"]')?.addEventListener("click",async()=>{if(!(We||!q)){We=!0,ee="",St();try{const be=await t.acceptInvitation({token:q.token});if(o)return;R(),a.onAuthenticated(be)}catch(be){if(o)return;We=!1,ee=be instanceof Error?be.message:"暂时无法确认加入，请稍后再试。",St()}}});const h=e.querySelector('form[data-reg-form="invite"]');if(!h||!q)return;const M=e.querySelector("#au-iv_name"),N=e.querySelector("#au-iv_sec"),U=e.querySelector("#au-iv_seccode"),C=e.querySelector("#au-iv_pwd"),V=e.querySelector("#au-iv_consent"),W=q.kind==="owner",we=W?"完成开通":"注册并加入",Be=la(q);M?.addEventListener("input",()=>{de=M.value,(_.iv_name||ee)&&(delete _.iv_name,ee="",Ne("iv_name"),De())}),N?.addEventListener("input",()=>{if(ne=N.value,fe+=1,le||G>0){le="",j();const be=e.querySelector("#au-iv_sec-hint");be&&(be.textContent="");const ge=e.querySelector('[data-role="iv-novcode-wrap"]');ge&&(ge.hidden=!0),at.close(!1);const Ae=e.querySelector('[data-act="iv-send-sec"]');Ae&&(Ae.disabled=!1,Ae.textContent="获取验证码")}(_.iv_sec||ee)&&(delete _.iv_sec,ee="",Ne("iv_sec"),De())}),U?.addEventListener("input",()=>{oe=U.value.replace(/\D/g,"").slice(0,6),U.value=oe,(_.iv_seccode||ee)&&(delete _.iv_seccode,ee="",Ne("iv_seccode"),De())}),C?.addEventListener("input",()=>{qe=C.value,(_.iv_pwd||ee)&&(delete _.iv_pwd,ee="",Ne("iv_pwd"),De())}),V?.addEventListener("change",()=>{je=V.checked,je&&_.iv_consent&&(delete _.iv_consent,Ne("iv_consent"))}),e.querySelector('[data-act="iv-send-sec"]')?.addEventListener("click",be=>{if(!Be)return;const ge=Be==="phone"?Ba(ne):Hn(ne)?"":"请输入有效的电子邮箱";if(ge){_.iv_sec=ge,Ne("iv_sec"),N?.focus({preventScroll:!0});return}if(!je){p=()=>{je=!0,V&&(V.checked=!0),delete _.iv_consent,Ne("iv_consent"),Rt(Be)},dt("consent_ask",be.currentTarget);return}Rt(Be)}),e.querySelector('[data-act="iv-toggle-eye"]')?.addEventListener("click",be=>{ve=!ve;const ge=be.currentTarget;if(C){const Ae=C.selectionStart,ze=C.selectionEnd;C.type=ve?"text":"password",C.focus({preventScroll:!0}),Ae!==null&&ze!==null&&C.setSelectionRange(Ae,ze)}ge.setAttribute("aria-label",ve?"隐藏密码":"显示密码"),ge.innerHTML=ve?Qa:Ja}),h.addEventListener("submit",async be=>{if(be.preventDefault(),We||!q)return;if(_={},ee="",de.trim()?Ea(de.trim())>Pn&&(_.iv_name=`姓名不超过 ${Pn} 个字`):_.iv_name="请输入姓名",Be){const ze=Be==="phone"?Ba(ne):Hn(ne)?"":"请输入有效的电子邮箱";ze&&(_.iv_sec=ze),/^\d{6}$/.test(oe.trim())||(_.iv_seccode=Be==="phone"?"请输入 6 位短信验证码":"请输入 6 位邮件验证码")}const ge=Ks(qe);ge&&(_.iv_pwd=ge),je||(_.iv_consent="请阅读并同意隐私政策和使用条款");const Ae=Be?["iv_name","iv_sec","iv_seccode","iv_pwd","iv_consent"]:["iv_name","iv_pwd","iv_consent"];for(const ze of Ae)Ne(ze);if(De(),Object.keys(_).length>0){const ze=Object.keys(_)[0];e.querySelector(`#au-${ze}`)?.focus({preventScroll:!0});return}We=!0,it(W?"正在开通…":"正在提交…",we);try{const ze=await t.acceptInvitation({token:q.token,displayName:de.trim(),password:qe,consentAcceptedAt:new Date().toISOString(),...Be?{secondaryContact:zt(ne),secondaryVerificationCode:oe.trim()}:{}});if(o)return;R(),a.onAuthenticated(ze)}catch(ze){if(o)return;We=!1,ee=ze instanceof Error?ze.message:"暂时无法完成激活，请稍后再试。",it(W?"正在开通…":"正在提交…",we),De()}})}function St(){k?.(),k=null,at.close(!1);let h="";if(c||u){const M=Aa();document.title=M.title,h=M.bodyHtml}else if(b){const M=ta();document.title=M.title,h=M.bodyHtml}else document.title="注册 ｜ PACOM Station",h=`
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
              <div class="au-logo">${Dl}</div>
              ${h}
            </main>
          </div>
          ${Bl()}
        </section>
        <aside class="au-art" aria-hidden="true">
          <div class="au-art-frame">
            <img src="./media/auth-hero.webp" alt="" />
          </div>
        </aside>
      </div>
      <div data-role="modal-host"></div>
    `,e.querySelectorAll('[data-act="back-login"]').forEach(M=>{M.addEventListener("click",()=>{R(),a.onBackToLogin()})}),e.querySelectorAll('[data-act="open-contact"]').forEach(M=>{M.addEventListener("click",N=>{dt("contact",N.currentTarget)})}),e.querySelector('[data-act="ask-withdraw"]')?.addEventListener("click",M=>{!c||!t.withdrawJoinApplication||g||dt("withdraw_confirm",M.currentTarget)}),e.querySelectorAll('[data-act="copy-receipt"]').forEach(M=>{M.addEventListener("click",()=>{const N=M.dataset.copyVal??"";N&&(navigator.clipboard?.writeText&&navigator.clipboard.writeText(N).catch(()=>{}),M.classList.add("is-copied"),M.setAttribute("aria-label","已复制申请单号"),M.innerHTML=zl,Se!==null&&window.clearTimeout(Se),Se=window.setTimeout(()=>{Se=null,M.classList.remove("is-copied"),M.setAttribute("aria-label","复制申请单号"),M.innerHTML=ho},1800))})}),!c&&!u&&!b?(e.querySelectorAll('[data-act="switch-reg-tab"]').forEach(M=>{M.addEventListener("click",()=>{const N=M.dataset.tab;N&&Ut(N,!1)}),M.addEventListener("keydown",N=>{const U=Ta.indexOf(s);N.key==="ArrowRight"?(N.preventDefault(),Ut(Ta[(U+1)%Ta.length],!0)):N.key==="ArrowLeft"?(N.preventDefault(),Ut(Ta[(U-1+Ta.length)%Ta.length],!0)):N.key==="Home"?(N.preventDefault(),Ut(Ta[0],!0)):N.key==="End"&&(N.preventDefault(),Ut(Ta[Ta.length-1],!0))})}),Tt(),Kn(e)):b&&!$&&gt(),k=Ul(e)}St(),b&&x&&!c&&!u?(async()=>{try{const h=await t.getInvitationPreview(x);if(o)return;if(q=h,de=h.prefillName??"",$=!1,St(),!m&&h.status==="pending"&&!h.accountExists){const M=la(h),N=de.trim()?M?"#au-iv_sec":"#au-iv_pwd":"#au-iv_name";e.querySelector(N)?.focus({preventScroll:!0})}}catch(h){if(o)return;$=!1,te=h instanceof Error?h.message:"暂时无法读取邀请信息，请稍后再试。",St()}})():!b&&!c&&!u&&Oe.replace(/\D/g,"").length===9&&(Jt(Oe),e.querySelector("#au-jn_name")?.focus({preventScroll:!0}))}function Ud(e){const t=e.replace(/^#\/?/,"").split("?")[0]??"";return t==="login"||t==="register"||t==="join"||t==="apply"||t==="invite"}function Vd(e){const t=e.replace(/^#\/?/,""),[a="",o=""]=t.split("?"),s=new URLSearchParams(o);if(a==="invite")return{kind:"invite",inviteToken:(s.get("token")??"").trim()};if(a==="register"||a==="join"||a==="apply"){const r=s.get("tab");return{kind:"register",initialMode:a==="apply"||r==="apply"?"apply":"join",prefillCode:s.get("code")??void 0}}return{kind:"login"}}export{Ns as A,_r as F,Ar as P,Na as a,Td as b,Bd as c,Od as d,Pd as e,Rd as f,Ce as g,Ka as h,Ud as i,Dd as j,Fr as k,Li as l,Nd as m,Vd as p,yl as r,an as s,zd as u,oa as w};
