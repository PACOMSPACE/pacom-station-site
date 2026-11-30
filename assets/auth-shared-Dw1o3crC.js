import{e as bo,R as yn,n as xa,d as Na,h as $s,B as At,f as ws,M as on,z as xs,a as Zn}from"./contracts-C5-AyxBQ.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))o(l);new MutationObserver(l=>{for(const d of l)if(d.type==="childList")for(const c of d.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&o(c)}).observe(document,{childList:!0,subtree:!0});function n(l){const d={};return l.integrity&&(d.integrity=l.integrity),l.referrerPolicy&&(d.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?d.credentials="include":l.crossOrigin==="anonymous"?d.credentials="omit":d.credentials="same-origin",d}function o(l){if(l.ep)return;l.ep=!0;const d=n(l);fetch(l.href,d)}})();function ea(e){const t=typeof e=="object"&&e!==null&&"status"in e?e.status:void 0,n=typeof e=="object"&&e!==null&&"code"in e?String(e.code??""):"",o=e instanceof Error?e.message:String(e),l=o.replace(/^\s*(?:400|401|403|404|409|500)\s+[A-Z_]+:\s*/i,"").trim()||o;return typeof t=="number"?{status:t===403?"forbidden":"error",detail:l}:{status:n.toUpperCase()==="FORBIDDEN"||/^403\b|\bFORBIDDEN\b|无权/i.test(o)?"forbidden":"error",detail:l}}function $a(e,t,n){const o=n.allowedZoneIds?.length?new Set(n.allowedZoneIds):null;return e.filter(l=>!(l.floorId!==t||o&&(!l.logicalZoneId||!o.has(l.logicalZoneId))))}function eo(e,t,n,o,l){if(!t.allowedFloorIds.includes(e))return{alarms:[],orders:[]};const d=!!t.allowedZoneIds?.length,c=new Set($a(n,e,t).map(f=>f.id)),p=o.filter(f=>f.floorId===e&&(!d||c.has(f.deviceId))),m=new Set(p.map(f=>f.id));return{alarms:p,orders:l.filter(f=>f.floorId===e&&(!d||(f.deviceId?c.has(f.deviceId):!!(f.alarmId&&m.has(f.alarmId)))))}}function Gt(e,t){const n=e.projects.filter(f=>t.allowedProjectIds.includes(f.id)),o=new Set(n.map(f=>f.id)),l=e.buildings.filter(f=>o.has(f.projectId)&&t.allowedBuildingIds.includes(f.id)),d=new Set(l.map(f=>f.id)),c=e.floors.filter(f=>d.has(f.buildingId)&&t.allowedFloorIds.includes(f.id)),p=new Set(c.map(f=>f.id)),m=e.zones.filter(f=>p.has(f.floorId)&&(!t.allowedZoneIds?.length||t.allowedZoneIds.includes(f.id)));return{projects:n,buildings:l,floors:c,zones:m}}const Ss={"building-2":'<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>',"chart-column":'<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',"triangle-alert":'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',sparkles:'<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/>',"settings-2":'<path d="M20 7h-9"/><path d="M14 17H5"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/>',network:'<rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',"chevrons-up-down":'<path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',"chevron-left":'<path d="m15 18-6-6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',plus:'<path d="M5 12h14"/><path d="M12 5v14"/>',minus:'<path d="M5 12h14"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',"refresh-cw":'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',"arrow-left":'<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',star:'<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',check:'<path d="M20 6 9 17l-5-5"/>',menu:'<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',settings:'<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',"log-out":'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>',"panel-left":'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/>',"layout-dashboard":'<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',layers:'<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',"map-pin":'<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',list:'<path d="M3 12h.01"/><path d="M3 18h.01"/><path d="M3 6h.01"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M8 6h13"/>',"folder-kanban":'<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/><path d="M8 10v4"/><path d="M12 10v2"/><path d="M16 10v6"/>',waypoints:'<circle cx="12" cy="4.5" r="2.5"/><path d="m10.2 6.3-3.9 3.9"/><circle cx="4.5" cy="12" r="2.5"/><path d="M7 12h10"/><circle cx="19.5" cy="12" r="2.5"/><path d="m13.8 17.7 3.9-3.9"/><circle cx="12" cy="19.5" r="2.5"/>',plug:'<path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/>',calendar:'<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',zap:'<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',"shield-check":'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',"key-round":'<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',"more-horizontal":'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',pencil:'<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',"trash-2":'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>',upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',"clipboard-check":'<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>'};function Is(e){return e>=20?"1.5":e>=16?"1.75":e>=14?"2":"2.25"}function le(e,t=16,n=""){const o=Is(t);return`<svg${n?` class="${n}"`:""} width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${o}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;">${Ss[e]}</svg>`}const to="pacom.web.spaceScope.v1";function ks(){try{if(typeof sessionStorage<"u"){const e=sessionStorage.getItem(to);if(e){const t=JSON.parse(e);if(t&&typeof t=="object"&&"level"in t)return t}}}catch{}return{level:"all-projects"}}let ln=ks();function Sa(){return ln}function Ua(e){ln=e;try{typeof sessionStorage<"u"&&sessionStorage.setItem(to,JSON.stringify(e))}catch{}return ln}function ho(){ln={level:"all-projects"};try{typeof sessionStorage<"u"&&sessionStorage.removeItem(to)}catch{}}function xt(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function yo(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面"))return 999;const n=t.match(/(-?\d+)/);if(!n)return 0;const o=Number(n[1]);return t.startsWith("B")?-Math.abs(o):o}function js(e){if(e==="all")return{level:"all-projects"};const t=e.split(":");return t[0]==="project"&&t[1]?{level:"project",projectId:t[1]}:t[0]==="building"&&t[1]&&t[2]?{level:"building",projectId:t[1],buildingId:t[2]}:t[0]==="floor"&&t[1]&&t[2]&&t[3]?{level:"floor",projectId:t[1],buildingId:t[2],floorId:t[3]}:{level:"all-projects"}}function Es(e,t,n){return n==="project"?e.level==="all-projects"?{level:"project",projectId:t.projects[0]?.id??""}:{level:"project",projectId:e.projectId}:n==="building"&&e.level==="floor"?{level:"building",projectId:e.projectId,buildingId:e.buildingId}:e}function ta(e){const{session:t,isOpen:n,searchKeyword:o}=e,l=Gt(e.tree,t.scope),d=e.placement==="content",c=d?"":'<span class="pacom-title-slash" aria-hidden="true">/</span>';if(l.projects.length===0)return`${c}<div class="pacom-path-wrap"><span class="pacom-path-trigger is-static"><span class="pacom-path-muted">暂无项目</span></span></div>`;const p=e.maxGranularity??"floor",m=new Set(e.alarmFloorIds),f=t.scope.allowedZoneIds?.length?t.scope.allowedZoneIds:null,b=S=>t.scope.allowedFloorIds.includes(S),g=l.floors.filter(S=>b(S.id)),$=f||l.projects.length<=1&&l.buildings.length<=1&&g.length<=1?"floors-only":l.projects.length>1?"multi-project":l.buildings.length>1?"single-project-multi-building":"single-building",y=$==="multi-project"&&p!=="project",A=l.projects.length>0,x=$!=="floors-only"&&p!=="project",w=p==="project"&&l.projects.length<=1||$==="floors-only"&&g.length===0,r=Es(e.scope??ln,l,p),X=r.level==="all-projects"?null:l.projects.find(S=>S.id===r.projectId)??l.projects[0],te=r.level==="building"||r.level==="floor"?l.buildings.find(S=>S.id===r.buildingId):null,M=r.level==="floor"?l.floors.find(S=>S.id===r.floorId):null,L=[];if(r.level==="all-projects")L.push(`全部项目（${l.projects.length}）`);else if(r.level==="project")L.push(xt(X?.name??"请选择项目"));else if(r.level==="building")X&&L.push(`<span class="pacom-path-muted">${xt(X.name)}</span>`),L.push(xt(te?.name??"请选择楼宇"));else{X&&$!=="floors-only"&&L.push(`<span class="pacom-path-muted">${xt(X.name)}</span>`),te&&x&&L.push(`<span class="pacom-path-muted">${xt(te.name)}</span>`);const S=!x&&te?`${te.name} ${M?.name??"请选择楼层"}`:M?.name??"请选择楼层";L.push(xt(S))}const ie='<span class="pacom-path-muted" style="margin:0 3px;">｜</span>',de=[X?.name,te?.name,M?.name].filter(Boolean).join(" / ")||"全部项目",Le=w?`<span class="pacom-path-trigger is-static">${L.join(ie)}</span>`:`<button type="button" class="pacom-path-trigger" data-global-space-toggle="1" aria-expanded="${n}" aria-haspopup="dialog" aria-label="查看范围，${xt(de)}" title="${xt(de)}">
        <span>${L.join(ie)}</span>
        <span style="display:inline-flex; color:var(--pacom-text-secondary);">${le("chevron-down",d?16:12)}</span>
      </button>`;if(!n||w)return`${c}<div class="pacom-path-wrap">${Le}</div>`;const ae=o.trim().toLowerCase(),ke=r.level==="all-projects"?l.projects[0]?.id??"":r.projectId,ve=r.level==="building"||r.level==="floor"?r.buildingId:l.buildings.find(S=>S.projectId===ke)?.id??"",Ie=S=>l.projects.find(_=>_.id===S)?.name??"",Me=S=>{const _=l.buildings.find(ee=>ee.id===S);return _?`${Ie(_.projectId)} / ${_.name}`:""},qe=l.projects.filter(S=>!ae||S.name.toLowerCase().includes(ae)),je=l.buildings.filter(S=>ae?Me(S.id).toLowerCase().includes(ae):S.projectId===ke),Ge=l.floors.filter(S=>ae?`${Me(S.buildingId)} / ${S.name}`.toLowerCase().includes(ae):S.buildingId===ve).sort((S,_)=>yo(_.name)-yo(S.name)),$e=p==="project"||l.projects.length>1,ue=p!=="project"&&A,k=p==="floor";return`
    ${c}
    <div class="pacom-path-wrap" data-role="global-space-wrap">
      ${Le}
      <div class="pacom-space-popover pacom-path-popover" role="dialog" aria-label="全局空间切换" data-role="global-space-pop">
        <div class="pacom-space-pop-head">
          ${le("search",14)}
          <input type="text" name="globalSpaceSearch" data-global-space-search placeholder="检索园区、楼宇或楼层…" value="${xt(o)}" aria-label="检索空间" />
          <button type="button" class="pacom-drawer-close" style="width:24px; height:24px;" data-global-space-toggle="1" aria-label="关闭">${le("x",14)}</button>
        </div>
        <div class="pacom-space-pop-cols">
          ${$e?`
              <div class="pacom-space-pop-col">
                <div class="pacom-space-pop-label">项目 / 园区</div>
                ${y?`<button type="button" class="pacom-space-pop-item ${r.level==="all-projects"?"is-active":""}" data-global-space-pick="all">
                        <span>全部项目（${l.projects.length}）</span>
                        ${r.level==="all-projects"?le("check",14):""}
                      </button>`:""}
                ${qe.map(S=>{const _=r.level==="project"&&r.projectId===S.id;return`<button type="button" class="pacom-space-pop-item ${_?"is-active":""}" data-global-space-pick="project:${xt(S.id)}">
                      <span>${xt(S.name)}</span>
                      ${_?le("check",14):le("chevron-right",12)}
                    </button>`}).join("")}
              </div>`:""}
          ${ue?`
              <div class="pacom-space-pop-col">
                <div class="pacom-space-pop-label">${xt(l.projects.find(S=>S.id===ke)?.name??"园区")} ｜ 楼宇</div>
                <button type="button" class="pacom-space-pop-item ${r.level==="project"?"is-active":""}" data-global-space-pick="project:${xt(ke)}">
                  <span>整个项目</span>
                  ${r.level==="project"?le("check",14):""}
                </button>
                ${je.map(S=>{const _=r.level==="building"&&r.buildingId===S.id;return`<button type="button" class="pacom-space-pop-item ${_?"is-active":""}" data-global-space-pick="building:${xt(S.projectId)}:${xt(S.id)}">
                      <span style="display:inline-flex; align-items:center; gap:6px;">
                        <span>${xt(ae?Me(S.id):S.name)}</span>
                        ${g.some(ee=>ee.buildingId===S.id&&m.has(ee.id))?'<span class="pacom-elev-dot"></span>':""}
                      </span>
                      ${_?le("check",14):le("chevron-right",12)}
                    </button>`}).join("")}
              </div>`:""}
          ${k?`
              <div class="pacom-space-pop-col">
                <div class="pacom-space-pop-label">${xt(l.buildings.find(S=>S.id===ve)?.name??"楼宇")} ｜ 楼层</div>
                ${x&&ve?`<button type="button" class="pacom-space-pop-item ${r.level==="building"&&r.buildingId===ve?"is-active":""}" data-global-space-pick="building:${xt(ke)}:${xt(ve)}">
                        <span>整栋</span>
                        ${r.level==="building"&&r.buildingId===ve?le("check",14):""}
                      </button>`:""}
                ${Ge.map(S=>{const _=b(S.id),ee=r.level==="floor"&&r.floorId===S.id,xe=m.has(S.id);return`<button type="button" class="pacom-space-pop-item ${ee?"is-active":""}" ${_?"":"disabled"} aria-current="${ee}" data-global-space-pick="floor:${xt(l.buildings.find(Ve=>Ve.id===S.buildingId)?.projectId)}:${xt(S.buildingId)}:${xt(S.id)}">
                      <span style="display:inline-flex; align-items:center; gap:6px;">
                        <span>${xt(ae?`${Me(S.buildingId)} / ${S.name}`:S.name)}</span>
                        ${xe?'<span class="pacom-elev-dot"></span>':""}
                      </span>
                      <span class="pacom-row-sub" style="font-size:11px;">${ee?le("check",14):_?S.plan?"2D":"待部署":"未授权"}</span>
                    </button>`}).join("")}
              </div>`:""}
        </div>
      </div>
    </div>
  `}function Va(e,t){e.querySelectorAll("[data-global-space-toggle]").forEach(l=>{l.addEventListener("click",d=>{d.stopPropagation(),t.onToggle()})});const n=e.querySelector("[data-global-space-search]"),o=e.querySelector('[data-role="global-space-pop"]');o?.addEventListener("keydown",l=>{if(l.key==="Escape"){l.preventDefault(),l.stopPropagation(),t.onToggle(),e.querySelector("button.pacom-path-trigger")?.focus({preventScroll:!0});return}if(!["ArrowDown","ArrowUp","Home","End"].includes(l.key)||l.target===n&&(l.key==="Home"||l.key==="End"))return;const d=Array.from(o.querySelectorAll("[data-global-space-pick]:not(:disabled)"));if(!d.length)return;l.preventDefault();const c=d.indexOf(document.activeElement);let p=Math.min(c+1,d.length-1);l.key==="ArrowUp"&&(p=c<0?d.length-1:Math.max(0,c-1)),l.key==="Home"&&(p=0),l.key==="End"&&(p=d.length-1),d[p]?.focus()}),n?.addEventListener("input",l=>{t.onSearch(l.currentTarget.value)}),e.querySelectorAll("[data-global-space-pick]").forEach(l=>{l.addEventListener("click",d=>{d.stopPropagation();const c=l.dataset.globalSpacePick;if(!c)return;const p=Ua(js(c));t.onPick(p)})})}function Ls(e){const t=new Map,n=2e3,o=()=>t.clear(),l=(c,p)=>{const m=t.get(c);if(m&&m.expiresAt>Date.now())return m.promise;const f={promise:p(),expiresAt:1/0};return t.set(c,f),f.promise.then(()=>{f.expiresAt=Date.now()+n},()=>{t.get(c)===f&&t.delete(c)}),f.promise};return{adapter:new Proxy(e,{get(c,p,m){if(p==="subscribeFloorEvents")return(b,g)=>c.subscribeFloorEvents(b,$=>(($.type==="telemetry.updated"||$.type==="device.connectivity")&&t.delete(`getFloorDevices:${b}`),$.type==="alarm.changed"&&(t.delete(`listAlarms:${b}`),t.delete(`listWorkOrders:${b}`)),g($)));if(p==="getSpatialTree")return()=>l("getSpatialTree",()=>c.getSpatialTree());if(p==="getFloorDevices")return b=>l(`getFloorDevices:${b}`,()=>c.getFloorDevices(b));if(p==="listAlarms")return b=>l(`listAlarms:${b}`,()=>c.listAlarms(b));if(p==="listWorkOrders")return b=>l(`listWorkOrders:${b}`,()=>c.listWorkOrders(b));const f=Reflect.get(c,p,m);if(typeof f=="function"){const b=String(p),g=b.startsWith("get")||b.startsWith("list")||b.startsWith("subscribe")||b.startsWith("preview");return(...$)=>(g||o(),f.apply(c,$))}return f}}),clear:o}}const On=["org_admin","project_admin","operator","space_user"],Fs=[{module:"首页与设备控制",org_admin:{text:"机构全范围读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"授权范围读写",tone:"online"},space_user:{text:"授权空间可控",tone:"online"}},{module:"数据分析与报表导出",org_admin:{text:"查看与导出",tone:"online"},project_admin:{text:"查看与导出",tone:"online"},operator:{text:"查看与导出",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"告警工单与运维工单",org_admin:{text:"处置与派单",tone:"online"},project_admin:{text:"处置与派单",tone:"online"},operator:{text:"处置与派单",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"场景与快捷场景",org_admin:{text:"编排与执行",tone:"online"},project_admin:{text:"编排与执行",tone:"online"},operator:{text:"执行与编排",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"运行设置（日历/能耗/保护）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"系统部署（项目/设备/拓扑）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"成员管理与限时提权审批",org_admin:{text:"机构级管理与审批",tone:"accent"},project_admin:{text:"项目内管理与审批",tone:"accent"},operator:{text:"仅查看本人提权",tone:"neutral"},space_user:{text:"不可见",tone:"neutral"}},{module:"安全与操作审计日志（SR 6.1）",org_admin:{text:"只读查阅（防篡改）",tone:"accent"},project_admin:{text:"只读查阅（防篡改）",tone:"accent"},operator:{text:"无权访问",tone:"neutral"},space_user:{text:"无权访问",tone:"neutral"}}];function Ze(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function Nn(e){return e?e.slice(0,16).replace("T"," "):"—"}function $n(e){return e==="deployment"?"系统部署":"运行设置"}async function Ms(e,t,n,o,l){const d=n.scope.canManageMembers,c=n.scope.canGrantOverride,p=n.scope.canViewAuditLogs,m=c||n.role==="operator",f=n.role!=="space_user";let b="profile";const g=t.mode==="live";let $=[],y=[],A=[],x={state:"loaded"},w={state:"loaded"},r={state:"loaded"};function X(V,T){const{status:U,detail:me}=ea(V);return U==="forbidden"?{state:"forbidden",message:`无权查看${T}（403）`}:{state:"error",message:`${T}加载失败：${me}`}}let te="",M="all",L="all",ie="all",de=!1,Le=!1,ae="",ke=n.displayName,ve=n.role==="org_admin"?"机构负责人":n.role==="project_admin"?"项目负责人":n.role==="operator"?"运行值守工程师":"园区空间用户",Ie=g?"":"138-0013-8072",Me="",qe="";const je={profile:{label:"个人资料",icon:"user",subtitle:"管理个人联系信息、查看当前角色与空间授权范围，以及本人正在生效的临时提权。"},members:{label:"成员管理",icon:"users",subtitle:"严格落实唯一账号与独立认证（SR 1.1），按 4 级角色与空间范围维护机构成员。"},roles:{label:"角色权限",icon:"shield-check",subtitle:"遵循 IEC 62443-3-3 与等保 2.0 最小权限原则，写权限与读权限严格隔离。"},overrides:{label:"限时提权",icon:"key-round",subtitle:"按 IEC 62443-3-3 SR 2.1 RE 3 为运营人员授予限时修改权，必须记录审批人与事由，到期自动收回。"},audit:{label:"审计日志",icon:"file-text",subtitle:"按 SR 6.1 仅授权管理员只读访问，防篡改记录所有登录、控制、配置变更与越权拦截事件。"}};async function Ge(V){const[T,U,me,Be]=await Promise.allSettled([V?t.getSession():Promise.resolve(null),f?t.listOrgMembers():Promise.resolve([]),m?t.listOverrides():Promise.resolve([]),p?t.listAuditLogs():Promise.resolve([])]);U.status==="fulfilled"?($=U.value,x={state:"loaded"}):($=[],x=X(U.reason,"成员列表")),me.status==="fulfilled"?(y=me.value,w={state:"loaded"}):(y=[],w=X(me.reason,"限时提权记录")),Be.status==="fulfilled"?(A=Be.value,r={state:"loaded"}):(A=[],r=X(Be.reason,"审计日志")),V&&T.status==="fulfilled"&&T.value&&(n=T.value,o(T.value))}async function $e(){await Ge(!0),Z()}await Ge(!1);function ue(){const V=["profile"];return f&&V.push("members","roles"),m&&V.push("overrides"),p&&V.push("audit"),`
      <aside class="pacom-unified-rail" aria-label="机构与账户菜单">
        <div class="pacom-unified-group">
          ${V.map(T=>{const U=je[T],me=T==="overrides"?y.filter(Be=>Be.status==="active").length:0;return`
                <button type="button" class="pacom-unified-item" aria-current="${b===T}" data-anav="${T}">
                  ${le(U.icon,16)}
                  <span>${U.label}</span>
                  ${me>0?`<span class="pacom-badge pacom-badge--accent" style="margin-left:auto;">${me}</span>`:""}
                </button>`}).join("")}
        </div>
      </aside>
    `}function k(){return b==="members"&&d?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-invite="1">+ 邀请成员</button>':b==="overrides"&&c?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-grant="1">+ 授予限时提权</button>':b==="audit"?'<span class="pacom-badge pacom-badge--neutral">只读防篡改 ｜ SR 6.1</span>':""}function S(){const V=n.scope.activeOverrides.filter(U=>U.status==="active"),T=n.scope.allowedZoneIds?.length?`授权 ${n.scope.allowedFloorIds.length} 个楼层 ｜ ${n.scope.allowedZoneIds.length} 个指定功能区`:`授权 ${n.scope.allowedProjectIds.length} 个项目 ｜ ${n.scope.allowedBuildingIds.length} 栋楼宇 ｜ ${n.scope.allowedFloorIds.length} 个楼层`;return`
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">个人资料与联系方式</h2>
          <span class="pacom-badge pacom-badge--accent">${Ze(n.roleLabel)}</span>
        </div>
        ${g?`<div class="pacom-settings-card" data-role="profile-readonly">
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">唯一身份与账号编号</span>
                    <span class="pacom-setting-desc">账号编号：${Ze(n.userId)}（独立实名账号，禁止共用）</span>
                  </div>
                  <div class="pacom-setting-control">
                    <span style="font-weight:500;">${Ze(n.displayName)}</span>
                  </div>
                </div>
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">所属机构与资料维护</span>
                    <span class="pacom-setting-desc">个人联系信息由所属机构账号中心统一维护，此处仅作只读核对。</span>
                  </div>
                  <span class="pacom-badge pacom-badge--neutral">${Ze(n.orgName??"当前机构")}</span>
                </div>
              </div>`:`<form class="pacom-settings-card" data-role="profile-form">
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">唯一身份与职务</span>
                    <span class="pacom-setting-desc">账号编号：${Ze(n.userId)}（独立实名账号，禁止共用）</span>
                  </div>
                  <div class="pacom-setting-control" style="flex-wrap:wrap;">
                    <input class="pacom-input" style="width:140px;" name="displayName" value="${Ze(ke)}" aria-label="显示姓名" required />
                    <input class="pacom-input" style="width:170px;" name="jobTitle" value="${Ze(ve)}" aria-label="岗位职务" />
                  </div>
                </div>
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">告警接收手机号</span>
                    <span class="pacom-setting-desc">用于接收重要告警短信与审批通知</span>
                  </div>
                  <div class="pacom-setting-control">
                    <input class="pacom-input" style="width:170px;" name="phone" value="${Ze(Ie)}" placeholder="138-xxxx-xxxx" aria-label="手机号" />
                    <button type="submit" class="pacom-btn pacom-btn--primary">保存资料</button>
                  </div>
                </div>
              </form>`}
      </section>

      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">当前权限与空间范围</h2>
          <span class="pacom-row-sub">${Ze(T)}</span>
        </div>
        <div class="pacom-settings-card">
          <div class="pacom-setting-row">
            <div class="pacom-setting-meta">
              <span class="pacom-setting-title">角色职责</span>
              <span class="pacom-setting-desc">${Ze(bo[n.role])}</span>
            </div>
            <span class="pacom-badge pacom-badge--online">${Ze(n.roleLabel)}</span>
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
          ${V.length>0?V.map(U=>`
                    <div class="pacom-setting-row">
                      <div class="pacom-setting-meta">
                        <span class="pacom-setting-title">生效中的限时提权：${Ze($n(U.module))}（${U.durationHours}h）</span>
                        <span class="pacom-setting-desc">审批人：${Ze(U.approvedBy)} ｜ 到期时间：${Ze(Nn(U.expiresAt))} ｜ 事由：${Ze(U.reason)}</span>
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
    `}function _(){if(x.state!=="loaded")return`<div class="pacom-alert-banner" role="alert" data-role="members-load-error">${Ze(x.message??"成员列表加载失败")}</div>`;const V=te.trim().toLowerCase(),T=$.filter(U=>M!=="all"&&U.role!==M?!1:V?`${U.displayName} ${U.email} ${U.roleLabel} ${U.scopeSummary}`.toLowerCase().includes(V):!0);return`
      <div class="pacom-log-toolbar">
        <div class="pacom-log-filters">
          <input class="pacom-input" name="memberSearch" style="width:240px;" data-member-search placeholder="搜索成员姓名或授权范围…" value="${Ze(te)}" aria-label="搜索机构成员" />
          <select class="pacom-select" name="memberRoleFilter" data-role-filter aria-label="按角色筛选">
            <option value="all" ${M==="all"?"selected":""}>全部角色（${$.length}）</option>
            ${On.map(U=>`<option value="${U}" ${M===U?"selected":""}>${Ze(yn[U])}</option>`).join("")}
          </select>
        </div>
        <span class="pacom-row-sub">显示 ${T.length} / ${$.length} 人</span>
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
              ${T.length===0?'<tr><td colspan="4"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>无匹配成员</strong><span>可调整搜索关键词或角色筛选。</span></div></td></tr>':T.map(U=>`
                        <tr>
                          <td>
                            <div style="display:flex; align-items:center; gap:10px;">
                              <span class="pacom-pop-avatar">${Ze(U.displayName.slice(0,1))}</span>
                              <div>
                                <div style="font-weight:450;">${Ze(U.displayName)}</div>
                                ${d?`<div class="pacom-row-sub">${Ze(U.email)}</div>`:""}
                              </div>
                            </div>
                          </td>
                          <td><span class="pacom-badge ${U.role==="org_admin"||U.role==="project_admin"?"pacom-badge--accent":"pacom-badge--neutral"}">${Ze(U.roleLabel)}</span></td>
                          <td><span class="pacom-row-sub">${Ze(U.scopeSummary)}</span></td>
                          <td>
                            <span class="pacom-badge ${U.status==="active"?"pacom-badge--online":"pacom-badge--neutral"}">
                              ${U.status==="active"?"正常":U.status==="invited"?"邀请中":"已停用"}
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
          ${On.map(V=>{const T=$.filter(U=>U.role===V).length;return`
              <div class="pacom-setting-row">
                <div class="pacom-setting-meta">
                  <span class="pacom-setting-title">${Ze(yn[V])}</span>
                  <span class="pacom-setting-desc">${Ze(bo[V])}</span>
                </div>
                <span class="pacom-badge pacom-badge--neutral">${T} 人</span>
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
                ${Fs.map(V=>`
                  <tr>
                    <td><strong style="font-weight:450;">${Ze(V.module)}</strong></td>
                    <td><span class="pacom-badge pacom-badge--${V.org_admin.tone}">${Ze(V.org_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${V.project_admin.tone}">${Ze(V.project_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${V.operator.tone}">${Ze(V.operator.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${V.space_user.tone}">${Ze(V.space_user.text)}</span></td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `}function xe(){return w.state!=="loaded"?`<div class="pacom-alert-banner" role="alert" data-role="overrides-load-error">${Ze(w.message??"限时提权记录加载失败")}</div>`:`
      <div class="pacom-kpi-strip pacom-kpi-strip--3" role="region" aria-label="限时提权统计">
        <div class="pacom-kpi-cell">
          <span class="pacom-kpi-label">当前生效提权</span>
          <div class="pacom-kpi-value">${y.filter(T=>T.status==="active").length}<span class="pacom-kpi-unit">条</span></div>
          <span class="pacom-kpi-delta">到期自动收回，无需人工盯守</span>
        </div>
        <div class="pacom-kpi-cell">
          <span class="pacom-kpi-label">可选有效期窗口</span>
          <div class="pacom-kpi-value">2 / 8 / 24<span class="pacom-kpi-unit">小时</span></div>
          <span class="pacom-kpi-delta">严格遵循 IEC 62443-3-3 SR 2.1 RE 3</span>
        </div>
        <div class="pacom-kpi-cell">
          <span class="pacom-kpi-label">累计审批记录</span>
          <div class="pacom-kpi-value">${y.length}<span class="pacom-kpi-unit">条</span></div>
          <span class="pacom-kpi-delta">每条审批与收回同步写入审计日志</span>
        </div>
      </div>

      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">限时提权审批记录</h2>
          <span class="pacom-row-sub">${c?"可为运营人员开启「系统部署」或「运行设置」限时修改权":"展示管理员为你授予的临时提权记录"}</span>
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
                  ${c?'<th style="text-align:right;">操作</th>':""}
                </tr>
              </thead>
              <tbody>
                ${y.length===0?`<tr><td colspan="${c?6:5}"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>暂无限时提权记录</strong><span>${c?"点击右上角「+ 授予限时提权」为运营人员按需开启限时修改权。":"当前无需临时提权，「运行设置」与「系统部署」保持默认只读。"}</span></div></td></tr>`:y.map(T=>`
                          <tr>
                            <td><strong style="font-weight:450;">${Ze(T.targetUserName)}</strong></td>
                            <td><span class="pacom-badge pacom-badge--accent">${Ze($n(T.module))}</span></td>
                            <td>
                              <div>${T.durationHours} 小时</div>
                              <div class="pacom-row-sub">至 ${Ze(Nn(T.expiresAt))}</div>
                            </td>
                            <td>
                              <div>${Ze(T.approvedBy)}</div>
                              <div class="pacom-row-sub">${Ze(T.reason)}</div>
                            </td>
                            <td>
                              <span class="pacom-badge ${T.status==="active"?"pacom-badge--online":T.status==="revoked"?"pacom-badge--warning":"pacom-badge--neutral"}">
                                ${T.status==="active"?"生效中":T.status==="revoked"?"已收回":"已到期"}
                              </span>
                            </td>
                            ${c?`<td style="text-align:right;">
                                    ${T.status==="active"?`<button type="button" class="pacom-btn pacom-btn--danger pacom-btn--sm" data-revoke-override="${Ze(T.id)}">提前收回</button>`:`<span class="pacom-row-sub">${T.revokedBy?`${Ze(T.revokedBy)} 收回`:"已结束"}</span>`}
                                  </td>`:""}
                          </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `}function Ve(){if(r.state!=="loaded")return`<div class="pacom-alert-banner" role="alert" data-role="audit-load-error">${Ze(r.message??"审计日志加载失败")}</div>`;const V=A.filter(T=>{if(L==="success"&&T.result!=="success"||L==="denied"&&T.result==="success")return!1;if(ie!=="all"){const U=`${T.action} ${T.target}`.toLowerCase();if(ie==="control"&&!U.includes("control")&&!U.includes("scene")||ie==="alarm"&&!U.includes("alarm")&&!U.includes("work")||ie==="deploy"&&!U.includes("deploy")&&!U.includes("plan")&&!U.includes("hardware")&&!U.includes("project")&&!U.includes("building")&&!U.includes("floor")&&!U.includes("zone")||ie==="settings"&&!U.includes("settings")||ie==="override"&&!U.includes("override"))return!1}return!0});return`
      <div class="pacom-log-toolbar">
        <div class="pacom-log-filters">
          <select class="pacom-select" name="auditActionCat" data-audit-cat aria-label="按行为类别筛选">
            <option value="all" ${ie==="all"?"selected":""}>全部操作类别</option>
            <option value="override" ${ie==="override"?"selected":""}>限时提权审批</option>
            <option value="control" ${ie==="control"?"selected":""}>设备控制与场景</option>
            <option value="alarm" ${ie==="alarm"?"selected":""}>告警与工单处置</option>
            <option value="deploy" ${ie==="deploy"?"selected":""}>系统部署与空间</option>
            <option value="settings" ${ie==="settings"?"selected":""}>运行设置变更</option>
          </select>
          <div class="pacom-tabs" role="tablist" aria-label="按执行结果筛选">
            <button type="button" class="pacom-tab" role="tab" aria-selected="${L==="all"}" data-audit-filter="all">全部（${A.length}）</button>
            <button type="button" class="pacom-tab" role="tab" aria-selected="${L==="success"}" data-audit-filter="success">成功</button>
            <button type="button" class="pacom-tab" role="tab" aria-selected="${L==="denied"}" data-audit-filter="denied">已拦截</button>
          </div>
        </div>
        <span class="pacom-row-sub">共 ${V.length} 条只读记录</span>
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
              ${V.length===0?'<tr><td colspan="5"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>无匹配审计记录</strong><span>可放宽筛选条件查看全部日志。</span></div></td></tr>':V.map(T=>`
                        <tr>
                          <td>
                            <div style="font-weight:450;">${Ze(T.action)}</div>
                            ${T.detail?`<div class="pacom-row-sub">${Ze(T.detail)}</div>`:""}
                          </td>
                          <td><code style="font-size:12px;">${Ze(T.target)}</code></td>
                          <td>
                            <div>${Ze(T.actor)}</div>
                            <div class="pacom-row-sub">${Ze(yn[T.role]??T.role)}</div>
                          </td>
                          <td><span class="pacom-row-sub">${Ze(Nn(T.at))}</span></td>
                          <td style="text-align:right;">
                            <span class="pacom-badge ${T.result==="success"?"pacom-badge--online":"pacom-badge--critical"}">
                              ${T.result==="success"?"成功":"已拦截"}
                            </span>
                          </td>
                        </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `}function De(){const V=[];if(de&&d){const T=n.role==="org_admin"?On:["project_admin","operator","space_user"];V.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="邀请成员">
          <form class="dep-modal-card" data-role="invite-form" style="width:min(460px, 92vw);">
            <div class="dep-modal-head">
              <strong style="font-size:15px; font-weight:500;">邀请新成员</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${le("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${ae?`<div class="pacom-alert-banner" role="alert" data-role="account-modal-error">${Ze(ae)}</div>`:""}
              <label class="dep-field">
                <span class="dep-field-label">成员电子邮箱（唯一登录账号）</span>
                <input class="pacom-input" name="email" type="email" placeholder="name@company.com" required />
              </label>
              <label class="dep-field">
                <span class="dep-field-label">分配角色</span>
                <select class="pacom-select" name="role">
                  ${T.map(U=>`<option value="${U}" ${U==="space_user"?"selected":""}>${Ze(yn[U])}</option>`).join("")}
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
        </div>`)}if(Le&&c){const T=$.filter(U=>U.role==="operator");V.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="授予限时提权">
          <form class="dep-modal-card" data-role="grant-override-form" style="width:min(480px, 92vw);">
            <div class="dep-modal-head">
              <strong style="font-size:15px; font-weight:500;">授予运营人员限时提权（SR 2.1 RE 3）</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${le("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${ae?`<div class="pacom-alert-banner" role="alert" data-role="account-modal-error">${Ze(ae)}</div>`:""}
              <label class="dep-field">
                <span class="dep-field-label">目标运营人员</span>
                <select class="pacom-select" name="targetUserId" required>
                  ${T.length===0?'<option value="">暂无运营人员</option>':T.map(U=>`<option value="${Ze(U.userId)}">${Ze(U.displayName)}（${Ze(U.email)}）</option>`).join("")}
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
              <span class="pacom-row-sub">审批人：${Ze(n.displayName)}</span>
              <div style="display:flex; gap:8px;">
                <button type="button" class="pacom-btn pacom-btn--sm" data-close-modals="1">取消</button>
                <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${T.length===0?"disabled":""}>确认授权</button>
              </div>
            </div>
          </form>
        </div>`)}return V.join("")}function Z(){const V=je[b],T=k();e.innerHTML=`
      <div class="pacom-shell">
        <header class="pacom-header">
          <div class="pacom-header-top">
            <div class="pacom-title-group">
              <h1 class="pacom-title">机构与账户</h1>
            </div>
            <div class="pacom-header-meta">
              <span class="pacom-badge pacom-badge--neutral">${Ze(n.roleLabel)}</span>
            </div>
          </div>
        </header>

        <div class="pacom-unified-sheet">
          ${ue()}
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head ${T?"pacom-unified-head--split":""}">
                <div class="pacom-unified-head-copy">
                  <h2 class="pacom-unified-title">${V.label}</h2>
                  <p class="pacom-unified-subtitle">${V.subtitle}</p>
                </div>
                ${T?`<div class="pacom-unified-head-actions">${T}</div>`:""}
              </div>
              ${Me?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${Ze(Me)}</span></div>`:""}
              ${qe?`<div class="pacom-alert-banner">${Ze(qe)}</div>`:""}
              ${b==="profile"?S():b==="members"?_():b==="roles"?ee():b==="overrides"?xe():Ve()}
            </div>
          </div>
        </div>
      </div>
      ${De()}
    `,oe()}function oe(){e.querySelectorAll("[data-anav]").forEach(T=>{T.addEventListener("click",()=>{b=T.dataset.anav??"profile",Me="",qe="",Z()})}),e.querySelector('[data-role="profile-form"]')?.addEventListener("submit",T=>{T.preventDefault();const U=new FormData(T.currentTarget);ke=String(U.get("displayName")??"").trim()||n.displayName,ve=String(U.get("jobTitle")??"").trim()||ve,Ie=String(U.get("phone")??"").trim()||Ie,Me=`已保存个人资料：${ke}（${ve}）｜ ${Ie}`,Z()}),e.querySelector('[data-role="logout-btn"]')?.addEventListener("click",()=>{l()}),e.querySelector("[data-open-invite]")?.addEventListener("click",()=>{de=!0,Le=!1,ae="",Z()}),e.querySelector("[data-open-grant]")?.addEventListener("click",()=>{Le=!0,de=!1,ae="",Z()}),e.querySelectorAll("[data-close-modals]").forEach(T=>{T.addEventListener("click",()=>{de=!1,Le=!1,ae="",Z()})}),e.querySelectorAll("[data-modal-scrim]").forEach(T=>{T.addEventListener("click",U=>{U.target===T&&(de=!1,Le=!1,ae="",Z())})}),e.querySelector("[data-member-search]")?.addEventListener("input",T=>{const U=T.currentTarget,me=U.selectionStart??U.value.length;te=U.value,Z();const Be=e.querySelector("[data-member-search]");Be&&(Be.focus(),Be.setSelectionRange(me,me))}),e.querySelector("[data-role-filter]")?.addEventListener("change",T=>{M=T.currentTarget.value,Z()}),e.querySelector('[data-role="invite-form"]')?.addEventListener("submit",async T=>{T.preventDefault(),ae="",qe="";const U=T.currentTarget;if(U.inert)return;const me=new FormData(U);U.inert=!0;try{const Be=await t.inviteOrgMember(String(me.get("email")??""),String(me.get("role")));de=!1,ae="",Me=`已向 ${Be.email} 发送「${Be.roleLabel}」邀请。`,await $e()}catch(Be){if(ae=Be instanceof Error?Be.message:String(Be),U.isConnected){const Ke=U.querySelector('[data-role="account-modal-error"]'),we=Ke??document.createElement("div");we.className="pacom-alert-banner",we.setAttribute("role","alert"),we.setAttribute("data-role","account-modal-error"),we.textContent=ae,Ke||U.querySelector(".dep-modal-body")?.prepend(we)}}finally{U.inert=!1,ae&&U.isConnected&&U.querySelector('[type="submit"]')?.focus()}}),e.querySelector('[data-role="grant-override-form"]')?.addEventListener("submit",async T=>{T.preventDefault(),ae="",qe="";const U=T.currentTarget;if(U.inert)return;const me=new FormData(U);U.inert=!0;try{const Be=await t.grantOverride({targetUserId:String(me.get("targetUserId")??""),module:String(me.get("module")??"deployment"),durationHours:Number(me.get("durationHours")??8),reason:String(me.get("reason")??"")});Le=!1,ae="",Me=`已为「${Be.targetUserName}」开启「${$n(Be.module)}」${Be.durationHours} 小时限时修改权，到期自动收回。`,await $e()}catch(Be){if(ae=Be instanceof Error?Be.message:String(Be),U.isConnected){const Ke=U.querySelector('[data-role="account-modal-error"]'),we=Ke??document.createElement("div");we.className="pacom-alert-banner",we.setAttribute("role","alert"),we.setAttribute("data-role","account-modal-error"),we.textContent=ae,Ke||U.querySelector(".dep-modal-body")?.prepend(we)}}finally{U.inert=!1,ae&&U.isConnected&&U.querySelector('[type="submit"]')?.focus()}}),e.querySelectorAll("[data-revoke-override]").forEach(T=>{T.addEventListener("click",async()=>{const U=T.dataset.revokeOverride;if(U){qe="";try{const me=await t.revokeOverride(U);Me=`已提前收回「${me.targetUserName}」的「${$n(me.module)}」限时修改权。`,await $e()}catch(me){qe=me instanceof Error?me.message:String(me),Z()}}})}),e.querySelectorAll("[data-audit-filter]").forEach(T=>{T.addEventListener("click",()=>{L=T.dataset.auditFilter??"all",Z()})}),e.querySelector("[data-audit-cat]")?.addEventListener("change",T=>{ie=T.currentTarget.value??"all",Z()})}Z()}function a(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}const va={open:"待分派",assigned:"已指派",in_progress:"处理中",resolved:"已解决",closed:"已关闭"},As={critical:{label:"严重",cls:"pacom-badge--critical"},major:{label:"重要",cls:"pacom-badge--warning"},minor:{label:"一般",cls:"pacom-badge--accent"},info:{label:"提示",cls:"pacom-badge--neutral"}},Cs={"zone-e7f-lab-east":"东侧实验区","zone-e7f-office-west":"西侧办公区","zone-e7f-meeting-702":"702 会议室","zone-e7f-corridor":"核心走廊与弱电井"};function qs(e){const t=`${e.title} ${e.message}`.toLowerCase();return t.includes("离线")||t.includes("modbus")||t.includes("心跳")?"建议先运行下方「单机自检（FTT）」或在「系统部署 → 网关与数据健康」核查 RS485/Modbus 链路状态，排除通信中断后再派单现场排查。":t.includes("co₂")||t.includes("co2")||t.includes("新风")?"建议在「首页」提高该区域新风/空调风速，或前往「场景」检查 CO₂ 联动阈值。":"建议先点击右侧「定位到首页」或「查看时序对比」核查实时工况，确认后可标记已处置或一键转工单。"}function Ds(e){return e.severity==="critical"?{duration:"9.2h",trend:"↑ 24%",worsening:!0}:e.severity==="major"?{duration:"6.5h",trend:"↑ 18%",worsening:!0}:{duration:"2.1h",trend:"↓ 8%",worsening:!1}}function Un(e){const t=`${e.title} ${e.message}`.toLowerCase();return t.includes("离线")||t.includes("vav")||e.severity==="critical"?{costYuan:840,costLabel:"¥ 840/月",comfortLabel:"舒适度 -4%"}:t.includes("co₂")||t.includes("co2")||e.severity==="major"?{costYuan:580,costLabel:"¥ 580/月",comfortLabel:"空气质量关注"}:{costYuan:210,costLabel:"¥ 210/月",comfortLabel:"能效轻度偏离"}}async function Bs(e,t,n){const o=new URLSearchParams(window.location.hash.split("?")[1]??""),l=o.get("alarm"),d=o.get("wo"),c=n.scope.canManageAlarms;let p=Gt(await t.getSpatialTree(),n.scope);function m(V){return V.level==="floor"?p.floors.some(T=>T.id===V.floorId)?V:{level:"all-projects"}:V.level==="building"?p.buildings.some(T=>T.id===V.buildingId)?V:{level:"all-projects"}:V.level==="project"?p.projects.some(T=>T.id===V.projectId)?V:{level:"all-projects"}:{level:"all-projects"}}let f=m(Sa()),b=!1,g="",$=[],y=[],A=[],x=d?"workorders":"alarms",w="all",r="all",X="all",te="impact",M=!1,L="",ie=l,de=d,Le=null,ae=null,ke="resolved";const ve=new Set,Ie=new Map,Me=new Map,qe=new Map,je=new Map;let Ge=0,$e="loaded",ue="loaded",k=[],S="",_="";function ee(V){if(V.level==="floor")return p.floors.some(T=>T.id===V.floorId)?[V.floorId]:[];if(V.level==="building")return p.buildings.some(T=>T.id===V.buildingId)?p.floors.filter(T=>T.buildingId===V.buildingId).map(T=>T.id):[];if(V.level==="project"){if(!p.projects.some(U=>U.id===V.projectId))return[];const T=new Set(p.buildings.filter(U=>U.projectId===V.projectId).map(U=>U.id));return p.floors.filter(U=>T.has(U.buildingId)).map(U=>U.id)}return p.floors.map(T=>T.id)}function xe(V){const T=je.get(V.id);if(T)return T;const U=V.id.match(/(\d+)$/),me=`WO-2026-${U?U[1]:V.id.replace(/[^a-zA-Z0-9]/g,"").slice(-3).toUpperCase()}`,Be={estCost:"¥ 450",actualCost:V.status==="closed"?"¥ 380":"--",cmmsNo:me,assigneeGroup:"暖通运维组",tasks:[{id:`${V.id}-t1`,label:"核查设备供电与现场指示灯状态",done:V.status!=="open"},{id:`${V.id}-t2`,label:"实测送风/回风温度并确认执行器动作",done:V.status==="resolved"||V.status==="closed",reading:"23.6",unit:"°C"}],history:[{at:V.createdAt?V.createdAt.slice(5,16).replace("T"," "):"刚刚",text:`创建工单并同步至 CMMS（${me}）`}]};return je.set(V.id,Be),Be}async function Ve(){const V=++Ge,T=ee(f);if($e="loaded",ue="loaded",k=[],T.length===0){$=[],y=[],A=[],ve.clear(),oe();return}const U=[],me=[],Be=[],Ke=[];let we=0,pe=0,ge=0,G=0,ze=0,R=0;for(let I=0;I<T.length;I+=4){const B=await Promise.all(T.slice(I,I+4).map(async N=>{const[re,be,Ee]=await Promise.allSettled([t.listAlarms(N),t.listWorkOrders(N),t.getFloorDevices(N)]);return{fid:N,aRes:re,wRes:be,dRes:Ee}}));if(V!==Ge)return;for(const{fid:N,aRes:re,wRes:be,dRes:Ee}of B){const Ae=p.floors.find(K=>K.id===N),h=[(Ae?p.buildings.find(K=>K.id===Ae.buildingId):void 0)?.name,Ae?.name].filter(Boolean).join(" ")||N,W=eo(N,n.scope,Ee.status==="fulfilled"?Ee.value:[],re.status==="fulfilled"?re.value:[],be.status==="fulfilled"?be.value:[]);if(n.scope.allowedZoneIds?.length&&Ee.status==="rejected"){const K=ea(Ee.reason);K.status==="forbidden"?(pe++,ze++):(ge++,R++),Ke.push(`${h} 无法核实功能区的设备范围：${K.detail}`);continue}if(re.status==="fulfilled")we+=1,U.push(...W.alarms);else{const K=ea(re.reason);K.status==="forbidden"?pe+=1:ge+=1,Ke.push(`${h} 告警：${K.status==="forbidden"?"无权查看（403）":K.detail}`)}if(be.status==="fulfilled")G+=1,me.push(...W.orders);else{const K=ea(be.reason);K.status==="forbidden"?ze+=1:R+=1,Ke.push(`${h} 工单：${K.status==="forbidden"?"无权查看（403）":K.detail}`)}if(Ee.status==="fulfilled")Be.push(...$a(Ee.value,N,n.scope));else{const K=ea(Ee.reason);Ke.push(`${h} 设备资料：${K.status==="forbidden"?"无权查看（403）":K.detail}`)}}}if(V!==Ge)return;$=U,y=me,A=Be,k=Ke,$e=pe+ge===0?"loaded":we>0?"partial":ge===0?"forbidden":"error",ue=ze+R===0?"loaded":G>0?"partial":R===0?"forbidden":"error";const q=new Set($.filter(I=>I.status==="active"&&!Ie.has(I.id)).map(I=>I.id));for(const I of Array.from(ve))q.has(I)||ve.delete(I);y.forEach(I=>xe(I)),oe()}function De(V){if(!V)return{name:"楼层通用",zone:"当前范围",dev:null};const T=A.find(Be=>Be.id===V)??null;if(!T)return{name:V,zone:"当前范围",dev:null};const U=T.logicalZoneId?p.zones.find(Be=>Be.id===T.logicalZoneId)?.name??Cs[T.logicalZoneId]:void 0,me=p.floors.find(Be=>Be.id===T.floorId)?.name??"当前楼层";return{name:T.name,zone:U??me,dev:T}}async function Z(V){const T=De(V.deviceId).dev;if(!T){qe.set(V.id,{verdict:"fail",summary:`无法执行单机自检：未获取到设备（${V.deviceId}）资料或资料加载失败，未向现场下发任何指令。`,steps:["1. 前置检查（Pre-check）：设备资料缺失，已中止诊断","2. 下发序列（Sequence）：未发起诊断请求"]}),ie=V.id,oe();return}if(T.connectivity==="offline"){qe.set(V.id,{verdict:"fail",summary:`前置检查未通过（FAIL）：「${T.name}」当前通信离线，未向现场 BMS 下发任何覆盖指令。`,steps:["1. 前置检查（Pre-check）：设备离线，已安全中止","2. 下发序列（Sequence）：已跳过（保护现场工况）","3. 诊断建议：优先核查上游网关链路与现场供电状态"]}),ie=V.id,oe();return}if(!t.runDeploymentDiagnostic||!n.scope.canEditDeployment){qe.set(V.id,{verdict:"warning",summary:"当前环境或账号权限未开放实时单机诊断接口，未下发试探指令。",steps:["1. 前置检查（Pre-check）：设备在线（资料已核对）","2. 下发序列（Sequence）：未调用真实诊断接口，不生成通过结论"]}),ie=V.id,oe();return}try{const U=await t.runDeploymentDiagnostic({requestId:`ftt-alm-${V.id}-${Date.now().toString(36)}`,kind:"device_test",projectId:T.projectId,floorId:T.floorId,objectId:T.id,deviceIds:[T.id]}),me=U.results.find(Ke=>Ke.targetId===T.id),Be=me?.status==="confirmed";qe.set(V.id,{verdict:Be?"pass":"fail",summary:Be?`自检通过（PASS）：「${T.name}」已收到网关诊断确认回执（${U.requestId}）。`:`自检未通过（FAIL）：「${T.name}」诊断状态 ${me?.status??"failed"}（${me?.message??"未收到确认回执"}）。`,steps:[`1. 诊断请求编号：${U.requestId}（模式：${U.mode}）`,`2. 设备回执状态：${me?.status??"failed"}${me?.message?` ｜ ${me.message}`:""}`]})}catch(U){qe.set(V.id,{verdict:"fail",summary:`单机自检请求失败：${U instanceof Error?U.message:String(U)}`,steps:["1. 诊断接口返回异常，未确认通过。"]})}ie=V.id,oe()}function oe(){const V=$.filter(R=>R.status==="active"&&!Ie.has(R.id)),T=y.filter(R=>!xe(R).cancelled&&(R.status==="open"||R.status==="assigned"||R.status==="in_progress")),U=$.filter(R=>R.status!=="active").length+Me.size,me=0,Be=Ie.size,Ke=L.trim().toLowerCase(),we=$.filter(R=>{const q=Ie.has(R.id);if(w==="snoozed"){if(!q)return!1}else if(w==="active"){if(R.status!=="active"||q)return!1}else if(w==="acknowledged"){if(R.status!=="acknowledged")return!1}else if(q)return!1;if(X!=="all"&&R.severity!==X)return!1;if(!Ke)return!0;const I=De(R.deviceId);return`${R.title} ${R.message} ${I.name} ${I.zone} ${R.deviceId}`.toLowerCase().includes(Ke)}),pe=new Map;for(const R of we){const q=De(R.deviceId),I=q.dev?.hardwareBinding?.gatewayId,B=I?A.find(Ee=>Ee.id===I&&Ee.floorId===R.floorId):void 0,N=M?I?`gw:${R.projectId}:${R.floorId}:${I}`:`dev:${R.projectId}:${R.floorId}:${R.deviceId}`:R.id,re=I?`根因网关：${B?.name??I}`:`根因设备：${q.name}`,be=pe.get(N)??{rootLabel:re,items:[]};be.items.push(R),pe.set(N,be)}const ge=Array.from(pe.values());te==="impact"&&ge.sort((R,q)=>Un(q.items[0]).costYuan-Un(R.items[0]).costYuan);const G=y.filter(R=>{const q=xe(R);if(r==="cancelled"){if(!q.cancelled)return!1}else if(q.cancelled||r==="open"&&(R.status==="resolved"||R.status==="closed")||r==="resolved"&&R.status!=="resolved"||r==="closed"&&R.status!=="closed")return!1;if(!Ke)return!0;const I=De(R.deviceId);return`${R.title} ${R.description} ${R.id} ${q.cmmsNo} ${I.name}`.toLowerCase().includes(Ke)});e.innerHTML=`
      <div class="pacom-shell">
        <header class="pacom-header">
          <div class="pacom-header-top">
            <div class="pacom-title-group">
              <h1 class="pacom-title">告警工单</h1>
              ${ta({tree:p,session:n,scope:f,alarmFloorIds:V.map(R=>R.floorId),isOpen:b,searchKeyword:g})}
            </div>

            <div class="pacom-header-meta">
              ${x==="alarms"?`
                  <label style="display:inline-flex; align-items:center; gap:8px; font-size:13px; color:var(--pacom-text-body); cursor:pointer;">
                    <span>根因归并</span>
                    <button type="button" class="pacom-switch" role="switch" aria-checked="${M}" data-toggle-group="1" aria-label="按拓扑根因归并">
                      <span class="pacom-switch-thumb"></span>
                    </button>
                  </label>`:""}
              <span class="pacom-badge ${n.scope.canManageAlarms?"pacom-badge--online":"pacom-badge--warning"}">
                ${n.scope.canManageAlarms?"可处置与转单":"只读权限"}
              </span>
              <button class="pacom-icon-btn" data-refresh-alarms="1" title="刷新告警与工单" aria-label="刷新告警与工单">${le("refresh-cw",14)}</button>
            </div>
          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="告警工单视图">
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${x==="alarms"}" data-main-tab="alarms">实时告警${$e==="loaded"?`（${$.length-Be}）`:$e==="partial"?`（${$.length-Be}·不完整）`:"（读取异常）"}</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${x==="workorders"}" data-main-tab="workorders">运维工单${ue==="loaded"?`（${y.length}）`:ue==="partial"?`（${y.length}·不完整）`:"（读取异常）"}</button>
          </nav>
        </header>

        <div class="pacom-content-page" style="padding:6px 4px 24px;">
          <div class="pacom-kpi-strip" role="region" aria-label="告警闭环状态筛选">
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="active"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${x==="alarms"&&w==="active"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">待处理告警</span>
              <div class="pacom-kpi-value">${$e==="forbidden"?"无权查看":$e==="error"?"加载失败":`${V.length}<span class="pacom-kpi-unit">条${$e==="partial"?"（统计不完整）":""}</span>`}</div>
              <span class="pacom-kpi-delta">点击筛选待处理告警</span>
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="workorders"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${x==="workorders"&&r==="open"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">处理中工单</span>
              <div class="pacom-kpi-value">${ue==="forbidden"?"无权查看":ue==="error"?"加载失败":`${T.length}<span class="pacom-kpi-unit">单${ue==="partial"?"（统计不完整）":""}</span>`}</div>
              <span class="pacom-kpi-delta">已同步 CMMS 跟踪闭环</span>
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="acknowledged"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${x==="alarms"&&w==="acknowledged"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">已闭环生效</span>
              <div class="pacom-kpi-value">${$e==="loaded"||$e==="partial"?`${U}<span class="pacom-kpi-unit">项</span>`:"--"}</div>
              <span class="pacom-kpi-delta">关单后持续 24h 无复发</span>
            </button>
            <div class="pacom-kpi-cell">
              <span class="pacom-kpi-label">关单复发待查</span>
              <div class="pacom-kpi-value" style="color:var(--pacom-status-online);">${$e==="loaded"?`${me}<span class="pacom-kpi-unit">项</span>`:"--"}</div>
              <span class="pacom-kpi-delta">24h 复发自动回标待查</span>
            </div>
          </div>

          ${S?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${a(S)}</span></div>`:""}
          ${k.length>0?`<div class="pacom-alert-banner" data-role="alarm-load-banner">${$e==="partial"||ue==="partial"?"部分楼层数据读取失败，统计不完整：":"数据读取受限或失败："}${a(k.slice(0,3).join("；"))}${k.length>3?` 等 ${k.length} 项`:""}</div>`:""}
          ${_?`<div class="pacom-alert-banner">${a(_)}</div>`:""}

          ${x==="alarms"?`
              <section class="pacom-table-card">
                <div class="pacom-table-toolbar">
                  <div class="pacom-table-toolbar-group" style="flex:1; min-width:240px;">
                    <input class="pacom-input" name="alarmSearch" style="max-width:240px;" data-alarm-search placeholder="搜索告警、设备或功能区…" value="${a(L)}" aria-label="搜索告警" />
                    <select class="pacom-select" name="severityFilter" data-severity-filter aria-label="按告警级别筛选">
                      <option value="all" ${X==="all"?"selected":""}>全部级别</option>
                      <option value="critical" ${X==="critical"?"selected":""}>严重</option>
                      <option value="major" ${X==="major"?"selected":""}>重要</option>
                      <option value="minor" ${X==="minor"?"selected":""}>一般</option>
                    </select>
                    <select class="pacom-select" name="alarmSort" data-alarm-sort aria-label="告警排序方式">
                      <option value="impact" ${te==="impact"?"selected":""}>按影响优先</option>
                      <option value="time" ${te==="time"?"selected":""}>按触发时间</option>
                    </select>
                    <div class="pacom-tabs" role="group" aria-label="按状态筛选">
                      <button class="pacom-tab" aria-selected="${w==="all"}" data-status-pill="all">全部</button>
                      <button class="pacom-tab" aria-selected="${w==="active"}" data-status-pill="active">待处理</button>
                      <button class="pacom-tab" aria-selected="${w==="acknowledged"}" data-status-pill="acknowledged">已确认</button>
                      <button class="pacom-tab" aria-selected="${w==="snoozed"}" data-status-pill="snoozed">已忽略（${Be}）</button>
                    </div>
                  </div>
                  <div class="pacom-table-toolbar-group">
                    ${ve.size>0&&n.scope.canManageAlarms?`<button type="button" class="pacom-btn pacom-btn--primary" data-batch-ack="1">批量确认（${ve.size}）</button>`:""}
                    <span class="pacom-row-sub">${$e==="forbidden"?"无权查看":$e==="error"?"加载失败":`共 ${ge.length} 项${$e==="partial"?"（部分楼层缺失）":""}`}</span>
                  </div>
                </div>
                ${$e==="forbidden"?'<div class="pacom-empty-state"><strong>无权查看告警列表（403）</strong><span>当前账号无权读取所选范围的告警记录，请联系管理员确认权限。</span></div>':$e==="error"?'<div class="pacom-empty-state"><strong>告警列表加载失败</strong><span>接口返回异常，请稍后重试或检查网络与后端服务。</span></div>':ee(f).length===0?'<div class="pacom-empty-state"><strong>当前范围暂无楼层与告警数据</strong><span>该项目尚未建立楼宇或楼层，或暂未分配楼层权限。</span></div>':ge.length===0?'<div class="pacom-empty-state"><strong>当前条件下无告警</strong><span>楼层运行平稳，可切换筛选条件查看全部记录。</span></div>':`
                    <div class="pacom-table-wrap">
                      <table class="pacom-table">
                        <thead>
                          <tr>
                            <th style="width:36px;"></th>
                            <th>级别</th>
                            <th>告警事项</th>
                            <th>设备与空间</th>
                            <th>影响估算</th>
                            <th>持续时长</th>
                            <th>状态</th>
                            <th style="text-align:right;">操作</th>
                          </tr>
                        </thead>
                        <tbody>
                          ${ge.map(R=>{const q=R.items[0],I=As[q.severity]??{label:q.severity,cls:"pacom-badge--neutral"},B=De(q.deviceId),N=Ds(q),re=Un(q),be=ie===q.id,Ee=Ie.get(q.id),Ae=!!Ee,J=ve.has(q.id),h=qe.get(q.id);return`
                                <tr>
                                  <td>
                                    <input type="checkbox" name="alarmCheck-${a(q.id)}" data-check-alarm="${a(q.id)}" ${J?"checked":""} ${!c||q.status!=="active"||Ae?"disabled":""} aria-label="选择 ${a(q.title)}" />
                                  </td>
                                  <td><span class="pacom-badge ${I.cls}">${a(I.label)}</span></td>
                                  <td>
                                    <div style="font-weight:500; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                      <span>${a(q.title)}</span>
                                      ${M?`<span class="pacom-badge pacom-badge--accent">${a(R.rootLabel)}${R.items.length>1?` ｜ 影响 ${R.items.length} 项`:""}</span>`:""}
                                      ${h?`<span class="pacom-badge ${h.verdict==="pass"?"pacom-badge--online":"pacom-badge--critical"}">自检 ${a(h.verdict.toUpperCase())}</span>`:""}
                                    </div>
                                    <div class="pacom-row-sub">${a(q.message)}</div>
                                  </td>
                                  <td>
                                    <div style="font-weight:500;">${a(B.name)}</div>
                                    <div class="pacom-row-sub">${a(B.zone)}</div>
                                  </td>
                                  <td>
                                    <div style="font-weight:500; color:var(--pacom-status-warning);">${a(re.costLabel)}</div>
                                    <div class="pacom-row-sub">${a(re.comfortLabel)}</div>
                                  </td>
                                  <td>
                                    <div style="font-weight:500;">${a(N.duration)}</div>
                                    <div class="pacom-row-sub" style="color:${N.worsening?"var(--pacom-status-warning)":"var(--pacom-status-online)"};">${a(N.trend)}</div>
                                  </td>
                                  <td>
                                    <span class="pacom-badge ${Ae?"pacom-badge--neutral":q.status==="active"?"pacom-badge--warning":"pacom-badge--online"}">
                                      ${Ae?`忽略 ${a(Ee?.duration)}`:q.status==="active"?"待处理":"已确认"}
                                    </span>
                                  </td>
                                  <td>
                                    <div style="display:flex; justify-content:flex-end; gap:6px; align-items:center;">
                                      ${Ae?`<button class="pacom-btn" data-unsnooze="${a(q.id)}" ${c?"":"disabled"}>恢复监控</button>`:`
                                            ${q.status==="active"?`<button class="pacom-btn" data-mark-actioned="${a(q.id)}" ${c?"":"disabled"}>标记已处置</button>`:""}
                                            ${q.workOrderId?'<span class="pacom-badge pacom-badge--accent">已转单</span>':`<button class="pacom-btn pacom-btn--primary" data-to-wo="${a(q.id)}" ${c?"":"disabled"}>转工单</button>`}
                                          `}
                                      <button class="pacom-btn pacom-btn--ghost" data-expand-alarm="${a(q.id)}">${be?"收起":"诊断"}</button>
                                    </div>
                                  </td>
                                </tr>
                                ${be?`
                                    <tr class="pacom-table-detail-row">
                                      <td colspan="8">
                                        <div class="pacom-wo-workbench" style="gap:14px;">
                                          <div style="display:flex; flex-direction:column; gap:10px;">
                                            <div style="font-size:13px; color:var(--pacom-text-body);">
                                              <strong style="font-weight:500; color:var(--pacom-text-primary);">诊断建议：</strong>${a(qs(q))}
                                            </div>
                                            ${Ee?`<div class="pacom-info-banner">忽略周期：${a(Ee.duration)} ｜ 原因备注：${a(Ee.reason)}</div>`:""}
                                            ${h?`
                                                <div class="pacom-banner ${h.verdict==="pass"?"pacom-banner--ok":"pacom-banner--critical"}" style="flex-direction:column; align-items:flex-start; gap:6px;">
                                                  <span class="pacom-banner-title">${a(h.summary)}</span>
                                                  <div style="display:flex; flex-direction:column; gap:2px; font-size:12px; color:var(--pacom-text-body);">
                                                    ${h.steps.map(W=>`<span>${a(W)}</span>`).join("")}
                                                  </div>
                                                </div>`:""}
                                            <div class="pacom-row-sub">告警编号 <code>${a(q.id)}</code> ｜ 设备编号 <code>${a(q.deviceId)}</code> ｜ 关联工单 ${a(q.workOrderId??"无")}</div>
                                          </div>
                                          <div style="display:flex; flex-direction:column; gap:8px; padding:12px 14px; border-radius:12px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-xs);">
                                            <strong style="font-size:12px; font-weight:500; color:var(--pacom-text-secondary);">快速验真与处置</strong>
                                            <div style="display:flex; gap:6px; flex-wrap:wrap;">
                                              <button class="pacom-btn pacom-btn--primary" data-run-ftt="${a(q.id)}">单机自检（FTT）</button>
                                              ${!Ae&&q.status==="active"?`<button class="pacom-btn" data-open-snooze="${a(q.id)}" ${c?"":"disabled"}>限时忽略</button>`:""}
                                              <button class="pacom-btn" data-go-ts="${a(q.deviceId)}">时序对比 →</button>
                                              <button class="pacom-btn" data-locate-home="${a(q.deviceId)}">定位设备 →</button>
                                            </div>
                                            ${Le===q.id?`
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
                                                    <button class="pacom-btn pacom-btn--primary" type="submit" style="height:28px;" ${c?"":"disabled"}>确认忽略</button>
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
              ${(()=>{const R=de?y.find(q=>q.id===de)??null:null;if(R){const q=De(R.deviceId),I=xe(R),B=!!(!c||I.cancelled||R.status==="closed");return`
                  <section class="pacom-section" data-role="wo-workbench">
                    <div class="pacom-section-head">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <button type="button" class="pacom-btn" data-expand-wo="${a(R.id)}">← 返回运维工单列表</button>
                        <h2 class="pacom-section-title">${a(R.title)}</h2>
                        <span class="pacom-badge pacom-badge--accent">${a(I.cmmsNo)}</span>
                        ${I.cancelled?'<span class="pacom-badge pacom-badge--neutral">已取消</span>':""}
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <select class="pacom-select" name="woStatus-${a(R.id)}" data-wo-status="${a(R.id)}" aria-label="更新工单状态" ${B?"disabled":""}>
                          ${["open","assigned","in_progress","resolved","closed"].map(N=>`<option value="${N}" ${R.status===N?"selected":""}>${va[N]}</option>`).join("")}
                          ${t.mode==="demo"?`<option value="cancelled" ${I.cancelled?"selected":""}>已取消</option>`:""}
                        </select>
                      </div>
                    </div>
                    ${ae===R.id?`
                        <form data-close-wo-form="${a(R.id)}" class="pacom-card" style="gap:10px;">
                          <strong style="font-size:13px; font-weight:500;">流转至「${va[ke]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
                          <div style="display:grid; grid-template-columns:1fr 1fr 140px; gap:8px;">
                            <input class="pacom-input" name="cause" placeholder="故障根因（如：Modbus 端子松动）" value="${a(I.cause??"")}" required />
                            <input class="pacom-input" name="solution" placeholder="处置方案（如：紧固端子并重启采集确认回读）" value="${a(I.solution??"")}" required />
                            <input class="pacom-input" name="actualCost" placeholder="实际费用（如 ¥380）" value="${a(I.actualCost==="--"?"":I.actualCost)}" />
                          </div>
                          <div style="display:flex; justify-content:flex-end; gap:8px;">
                            <button class="pacom-btn" type="button" data-cancel-close-wo="1">取消</button>
                            <button class="pacom-btn pacom-btn--primary" type="submit" ${c?"":"disabled"}>保存并更新状态</button>
                          </div>
                        </form>`:""}
                    <div class="pacom-wo-workbench">
                      <div style="display:flex; flex-direction:column; gap:14px;">
                        <div class="pacom-card" style="gap:10px;">
                          <strong style="font-size:14px; font-weight:500;">工单描述与现场检查任务清单</strong>
                          <div class="pacom-row-sub">${a(R.description)}</div>
                          <div style="display:flex; flex-direction:column; gap:6px;">
                            ${I.tasks.map(N=>`
                                <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; font-size:13px; padding:8px 12px; border-radius:10px; background:var(--pacom-surface-primary);">
                                  <span style="display:inline-flex; align-items:center; gap:8px;">
                                    <input type="checkbox" name="woTask-${a(N.id)}" data-wo-task="${a(R.id)}" data-task-id="${a(N.id)}" ${N.done?"checked":""} ${B?"disabled":""} />
                                    <span>${a(N.label)}</span>
                                  </span>
                                  ${N.unit?`<span class="pacom-row-sub">实测：${a(N.reading??"--")} ${a(N.unit)}</span>`:""}
                                </label>`).join("")}
                          </div>
                        </div>
                        <div class="pacom-card" style="gap:8px;">
                          <strong style="font-size:14px; font-weight:500;">全生命周期操作历史</strong>
                          <div style="display:flex; flex-direction:column; gap:6px; font-size:13px; color:var(--pacom-text-body);">
                            ${I.history.map(N=>`<span>• <span class="pacom-row-sub">${a(N.at)}</span> — ${a(N.text)}</span>`).join("")}
                          </div>
                        </div>
                      </div>
                      <div class="pacom-card" style="gap:10px;">
                        <strong style="font-size:14px; font-weight:500;">工单摘要与费用核算</strong>
                        <div class="pacom-kv-grid">
                          <span class="pacom-kv-label">内部编号</span><span><code>${a(R.id)}</code></span>
                          <span class="pacom-kv-label">CMMS 同步</span><span><code>${a(I.cmmsNo)}</code> ｜ 已同步</span>
                          <span class="pacom-kv-label">关联设备</span><span>${a(q.name)}（${a(q.zone)}）</span>
                          <span class="pacom-kv-label">处理工作组</span><span>${a(I.assigneeGroup)}</span>
                          <span class="pacom-kv-label">费用核算</span><span>预估 ${a(I.estCost)} / 实际 ${a(I.actualCost)}</span>
                          <span class="pacom-kv-label">故障根因</span><span>${a(I.cause??"待完单填写")}</span>
                          <span class="pacom-kv-label">处置方案</span><span>${a(I.solution??"待完单填写")}</span>
                        </div>
                        <div style="display:flex; gap:8px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle);">
                          <button class="pacom-btn" data-go-ts="${a(R.deviceId??"")}">查看时序 →</button>
                          <button class="pacom-btn" data-locate-home="${a(R.deviceId??"")}">定位设备 →</button>
                        </div>
                      </div>
                    </div>
                  </section>`}return`
                <section class="pacom-table-card">
                  <div class="pacom-table-toolbar">
                    <div class="pacom-table-toolbar-group" style="flex:1; min-width:220px;">
                      <input class="pacom-input" name="woSearch" style="max-width:240px;" data-alarm-search placeholder="搜索工单标题、编号或设备…" value="${a(L)}" aria-label="搜索工单" />
                      <div class="pacom-tabs" role="group" aria-label="工单状态筛选">
                        <button class="pacom-tab" aria-selected="${r==="all"}" data-wo-pill="all">全部</button>
                        <button class="pacom-tab" aria-selected="${r==="open"}" data-wo-pill="open">进行中</button>
                        <button class="pacom-tab" aria-selected="${r==="resolved"}" data-wo-pill="resolved">已解决</button>
                        <button class="pacom-tab" aria-selected="${r==="closed"}" data-wo-pill="closed">已关闭</button>
                        ${t.mode==="demo"?`<button class="pacom-tab" aria-selected="${r==="cancelled"}" data-wo-pill="cancelled">已取消</button>`:""}
                      </div>
                    </div>
                    <span class="pacom-row-sub">共 ${G.length} 条工单</span>
                  </div>
                  ${G.length===0?'<div class="pacom-empty-state"><strong>暂无符合条件的运维工单</strong><span>可在「实时告警」中一键将告警转为运维工单。</span></div>':`
                      <div class="pacom-table-wrap">
                        <table class="pacom-table">
                          <thead>
                            <tr>
                              <th>工单事项</th>
                              <th>关联设备与空间</th>
                              <th>CMMS 单号 / 责任组</th>
                              <th style="text-align:right;">状态流转与详情</th>
                            </tr>
                          </thead>
                          <tbody>
                            ${G.map(q=>{const I=De(q.deviceId),B=xe(q),N=!!(!c||B.cancelled||q.status==="closed");return`
                                  <tr>
                                    <td>
                                      <div style="font-weight:500; display:flex; align-items:center; gap:6px;">
                                        <span>${a(q.title)}</span>
                                        ${B.cancelled?'<span class="pacom-badge pacom-badge--neutral">已取消</span>':""}
                                      </div>
                                      <div class="pacom-row-sub">${a(q.description)} ｜ <code>${a(q.id)}</code></div>
                                    </td>
                                    <td>
                                      <div style="font-weight:500;">${a(I.name)}</div>
                                      <div class="pacom-row-sub">${a(I.zone)}</div>
                                    </td>
                                    <td>
                                      <div style="font-weight:500;"><code>${a(B.cmmsNo)}</code> <span class="pacom-badge pacom-badge--online">已同步</span></div>
                                      <div class="pacom-row-sub">${a(B.assigneeGroup)} ｜ 预估 ${a(B.estCost)}</div>
                                    </td>
                                    <td>
                                      <div style="display:flex; justify-content:flex-end; gap:6px; align-items:center;">
                                        <select class="pacom-select" name="woStatusList-${a(q.id)}" data-wo-status="${a(q.id)}" aria-label="更新工单状态" ${N?"disabled":""}>
                                          ${["open","assigned","in_progress","resolved","closed"].map(re=>`<option value="${re}" ${q.status===re?"selected":""}>${va[re]}</option>`).join("")}
                                          ${t.mode==="demo"?`<option value="cancelled" ${B.cancelled?"selected":""}>已取消</option>`:""}
                                        </select>
                                        <button class="pacom-btn" data-expand-wo="${a(q.id)}">进入详情 →</button>
                                      </div>
                                    </td>
                                  </tr>
                                  ${ae===q.id?`
                                      <tr class="pacom-table-detail-row">
                                        <td colspan="4">
                                          <form data-close-wo-form="${a(q.id)}" style="display:flex; flex-direction:column; gap:8px; padding:12px; border-radius:12px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-xs);">
                                            <strong style="font-size:13px; font-weight:500;">流转至「${va[ke]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
                                            <div style="display:grid; grid-template-columns:1fr 1fr 140px; gap:8px;">
                                              <input class="pacom-input" name="cause" placeholder="故障根因（如：Modbus 端子松动）" value="${a(B.cause??"")}" required />
                                              <input class="pacom-input" name="solution" placeholder="处置方案（如：紧固端子并重启采集确认回读）" value="${a(B.solution??"")}" required />
                                              <input class="pacom-input" name="actualCost" placeholder="实际费用（如 ¥380）" value="${a(B.actualCost==="--"?"":B.actualCost)}" />
                                            </div>
                                            <div style="display:flex; justify-content:flex-end; gap:8px;">
                                              <button class="pacom-btn" type="button" data-cancel-close-wo="1">取消</button>
                                              <button class="pacom-btn pacom-btn--primary" type="submit" ${c?"":"disabled"}>保存并更新状态</button>
                                            </div>
                                          </form>
                                        </td>
                                      </tr>`:""}`}).join("")}
                          </tbody>
                        </table>
                      </div>`}
                </section>`})()}`}
        </div>
      </div>
    `,Va(e,{onToggle:()=>{b=!b,oe(),b&&e.querySelector("[data-global-space-search]")?.focus()},onSearch:R=>{g=R,oe();const q=e.querySelector("[data-global-space-search]");q&&(q.focus(),q.setSelectionRange(R.length,R.length))},onPick:R=>{f=R,b=!1,ve.clear(),ie=null,de=null,Le=null,ae=null,S="",_="",Ve()}}),e.querySelectorAll("[data-main-tab]").forEach(R=>{R.addEventListener("click",()=>{x=R.dataset.mainTab??"alarms",S="",oe()})}),e.querySelectorAll("[data-kpi-filter]").forEach(R=>{R.addEventListener("click",()=>{const q=R.dataset.kpiFilter;S="",q==="workorders"?(x="workorders",r=r==="open"?"all":"open"):(q==="active"||q==="acknowledged")&&(x="alarms",w=w===q?"all":q),oe()})}),e.querySelectorAll("[data-status-pill]").forEach(R=>{R.addEventListener("click",()=>{w=R.dataset.statusPill??"all",oe()})}),e.querySelectorAll("[data-wo-pill]").forEach(R=>{R.addEventListener("click",()=>{r=R.dataset.woPill??"all",oe()})}),e.querySelector("[data-refresh-alarms]")?.addEventListener("click",()=>{S="",Ve()}),e.querySelector("[data-toggle-group]")?.addEventListener("click",()=>{M=!M,oe()}),e.querySelector("[data-severity-filter]")?.addEventListener("change",R=>{X=R.currentTarget.value,oe()}),e.querySelector("[data-alarm-sort]")?.addEventListener("change",R=>{te=R.currentTarget.value??"impact",oe()}),e.querySelector("[data-alarm-search]")?.addEventListener("input",R=>{const q=R.currentTarget,I=q.selectionStart??q.value.length;L=q.value,oe();const B=e.querySelector("[data-alarm-search]");B&&(B.focus(),B.setSelectionRange(I,I))}),e.querySelectorAll("[data-check-alarm]").forEach(R=>{R.addEventListener("change",()=>{if(!c)return;const q=R.dataset.checkAlarm;q&&(R.checked?ve.add(q):ve.delete(q),oe())})}),e.querySelector("[data-batch-ack]")?.addEventListener("click",async()=>{if(!c)return;_="";const R=new Set($.filter(I=>I.status==="active"&&!Ie.has(I.id)).map(I=>I.id)),q=Array.from(ve).filter(I=>R.has(I));if(q.length===0){ve.clear(),oe();return}try{for(const I of q)await t.acknowledgeAlarm(I,"告警中心批量确认"),Me.set(I,"批量确认处置");ve.clear(),S=`已批量确认 ${q.length} 条告警，未来 24 小时持续校验无复发。`,await Ve()}catch(I){_=I instanceof Error?I.message:String(I),oe()}}),e.querySelectorAll("[data-expand-alarm]").forEach(R=>{R.addEventListener("click",()=>{const q=R.dataset.expandAlarm??null;ie=ie===q?null:q,Le=null,oe()})}),e.querySelectorAll("[data-expand-wo]").forEach(R=>{R.addEventListener("click",()=>{const q=R.dataset.expandWo??null;de=de===q?null:q,oe()})}),e.querySelectorAll("[data-run-ftt]").forEach(R=>{R.addEventListener("click",()=>{const q=$.find(I=>I.id===R.dataset.runFtt);q&&Z(q)})}),e.querySelectorAll("[data-open-snooze]").forEach(R=>{R.addEventListener("click",()=>{c&&(Le=R.dataset.openSnooze??null,oe())})}),e.querySelector("[data-cancel-snooze]")?.addEventListener("click",()=>{Le=null,oe()}),e.querySelectorAll("[data-snooze-form]").forEach(R=>{R.addEventListener("submit",q=>{if(q.preventDefault(),!c)return;const I=R.dataset.snoozeForm;if(!I)return;const B=new FormData(R),N=String(B.get("duration")??"24h"),re=String(B.get("reason")??"").trim()||"现场核查中";Ie.set(I,{duration:N,reason:re}),ve.delete(I),Le=null,S=`已限时忽略该告警（${N} ｜ ${re}），可在「已忽略」页签中随时恢复。`,oe()})}),e.querySelectorAll("[data-unsnooze]").forEach(R=>{R.addEventListener("click",()=>{if(!c)return;const q=R.dataset.unsnooze;q&&(Ie.delete(q),S="已恢复该告警的实时监控。",oe())})}),e.querySelectorAll("[data-go-ts]").forEach(R=>{R.addEventListener("click",()=>{const q=R.dataset.goTs??"";window.location.hash=`#analysis?tab=timeseries&device=${encodeURIComponent(q)}`})}),e.querySelectorAll("[data-locate-home]").forEach(R=>{R.addEventListener("click",()=>{const q=R.dataset.locateHome??"";window.location.hash=q?`#home?device=${encodeURIComponent(q)}`:"#home"})}),e.querySelectorAll("[data-mark-actioned]").forEach(R=>{R.addEventListener("click",async()=>{if(!c)return;_="";const q=R.dataset.markActioned;try{await t.acknowledgeAlarm(q,"现场自处理完成（Mark Actioned）"),Me.set(q,"现场自处理完成"),ve.delete(q),S="已标记处置完成，系统将在未来 24 小时持续校验是否复发。",await Ve()}catch(I){_=I instanceof Error?I.message:String(I),oe()}})}),e.querySelectorAll("[data-to-wo]").forEach(R=>{R.addEventListener("click",async()=>{if(!c)return;_="";const q=$.find(I=>I.id===R.dataset.toWo);if(q)try{await t.createWorkOrder({floorId:q.floorId,deviceId:q.deviceId,alarmId:q.id,title:`处置告警：${q.title}`,description:q.message}),S=`已将「${q.title}」转为运维工单并同步 CMMS。`,await Ve()}catch(I){_=I instanceof Error?I.message:String(I),oe()}})}),e.querySelectorAll("[data-wo-status]").forEach(R=>{R.addEventListener("change",async()=>{if(!c)return;const q=R.dataset.woStatus,I=R.value;if(_="",I==="cancelled"){if(t.mode!=="demo")return;const B=y.find(N=>N.id===q);if(B){const N=xe(B);N.cancelled=!0,N.history.unshift({at:"刚刚",text:"将工单标记为「已取消」（不计入已关闭闭环率）"}),S="工单已移入「已取消」分类并锁定编辑。",oe()}return}if(I==="resolved"||I==="closed"){ae=q,ke=I,oe();return}try{await t.updateWorkOrderStatus(q,I);const B=y.find(N=>N.id===q);B&&xe(B).history.unshift({at:"刚刚",text:`状态变更为「${va[I]}」`}),S="工单状态已更新并写入审计日志。",await Ve()}catch(B){_=B instanceof Error?B.message:String(B),await Ve()}})}),e.querySelector("[data-cancel-close-wo]")?.addEventListener("click",()=>{ae=null,oe()}),e.querySelectorAll("[data-close-wo-form]").forEach(R=>{R.addEventListener("submit",async q=>{if(q.preventDefault(),!c)return;const I=R.dataset.closeWoForm,B=new FormData(R),N=String(B.get("cause")??"").trim(),re=String(B.get("solution")??"").trim(),be=String(B.get("actualCost")??"").trim();try{await t.updateWorkOrderStatus(I,ke);const Ee=y.find(Ae=>Ae.id===I);if(Ee){const Ae=xe(Ee);Ae.cause=N,Ae.solution=re,be&&(Ae.actualCost=be),Ae.history.unshift({at:"刚刚",text:`流转至「${va[ke]}」｜ 根因：${N}`})}ae=null,de=I,S=`工单已更新为「${va[ke]}」，根因与方案已沉淀归档。`,await Ve()}catch(Ee){_=Ee instanceof Error?Ee.message:String(Ee),oe()}})}),e.querySelectorAll("[data-wo-task]").forEach(R=>{R.addEventListener("change",()=>{if(!c)return;const q=y.find(N=>N.id===R.dataset.woTask);if(!q)return;const B=xe(q).tasks.find(N=>N.id===R.dataset.taskId);B&&(B.done=R.checked),oe()})})}await Ve()}const zs=le("chevron-down",12),wn=[{id:"energy",label:"能源",desc:"分项能耗、峰谷负荷与节能基线对比"},{id:"environment",label:"环境",desc:"ASHRAE 舒适带、室内温湿度与 CO₂ 空气质量"},{id:"occupancy",label:"占用",desc:"工位与会议室空间利用率分析"},{id:"health",label:"设备健康",desc:"在线率、通信延迟与数采断流分布"},{id:"carbon",label:"碳排放",desc:"等效碳排强度与节能减碳基线"}],Rs={energy:{title:"分项能耗构成与节能估算",summary:"已实现月度节省约 ¥ 1,420（潜在可再挖潜 ¥ 680），主要来自非占用时段暖通降载。",items:[{name:"暖通空调系统",pct:54.2,detail:"1,206 kWh",color:"var(--pacom-accent-solid)"},{name:"智能照明回路",pct:28.6,detail:"637 kWh",color:"var(--pacom-brand)"},{name:"实验仪器与插座",pct:12.4,detail:"276 kWh",color:"var(--pacom-status-online)"},{name:"网关与公共设施",pct:4.8,detail:"107 kWh",color:"var(--pacom-text-muted)"}]},environment:{title:"ASHRAE 舒适带与室内空气质量",summary:"全天温湿度综合达标率 96.2%，室内空间 CO₂ 全程低于 650 ppm。",items:[{name:"温度舒适区间（22–25°C）",pct:96.2,detail:"均温 23.4°C",color:"var(--pacom-status-online)"},{name:"相对湿度达标（40–60%）",pct:94.5,detail:"均湿 51%",color:"var(--pacom-accent-solid)"},{name:"室内 CO₂ 优良（<600 ppm）",pct:98.1,detail:"峰值 540 ppm",color:"var(--pacom-brand)"}]},occupancy:{title:"空间类型利用率分布",summary:"工作日 09:30–17:30 为使用高峰，午间与晚间具备进一步节能空间。",items:[{name:"东侧实验区",pct:74,detail:"高频使用",color:"var(--pacom-accent-solid)"},{name:"702 会议室",pct:62,detail:"日均 4.8 小时",color:"var(--pacom-brand)"},{name:"西侧办公区",pct:52,detail:"弹性工位",color:"var(--pacom-status-online)"}]},health:{title:"子系统在线与通信健康度",summary:"边缘网关与照明/传感链路运行稳定，1 台 VAV 离线待复核。",items:[{name:"照明与调光回路",pct:100,detail:"全部在线",color:"var(--pacom-status-online)"},{name:"环境传感网络",pct:100,detail:"延迟 18 ms",color:"var(--pacom-accent-solid)"},{name:"暖通末端控制",pct:50,detail:"1 台离线",color:"var(--pacom-status-warning)"}]},carbon:{title:"碳排放来源拆解",summary:"按华南电网排放因子折算，本周期较基线减少碳排约 86 kgCO₂e。",items:[{name:"暖通制冷碳排",pct:54.2,detail:"634 kgCO₂e",color:"var(--pacom-accent-solid)"},{name:"照明用电碳排",pct:28.6,detail:"335 kgCO₂e",color:"var(--pacom-brand)"},{name:"设备与基础负荷",pct:17.2,detail:"201 kgCO₂e",color:"var(--pacom-text-muted)"}]}},Ps=[{name:"14:00–16:00 峰值时段（主空调主机 + FCU）",pct:88,detail:"峰值 42.6 kW",color:"var(--pacom-status-warning)"},{name:"10:00–12:00 上午高峰（实验区全负荷）",pct:76,detail:"36.8 kW",color:"var(--pacom-accent-solid)"},{name:"19:00–21:00 晚间值守（基础照明与通风）",pct:29,detail:"14.2 kW",color:"var(--pacom-status-online)"}],la=["#0088cc","#2e9461","#d97706","#6d4aff","#c2410c","#202a44"];function Ts(e,t){const n=Number(String(e).replaceAll(",","")),o=t??"";return Number.isFinite(n)?o==="kWh"&&Math.abs(n)>=1e4?{value:(n/1e3).toFixed(1),unit:"MWh",title:`精确值：${n.toLocaleString("en-US")} kWh`}:{value:Number.isInteger(n)?n.toLocaleString("en-US"):n.toLocaleString("en-US",{maximumFractionDigits:1}),unit:o,title:`${n.toLocaleString("en-US")} ${o}`.trim()}:{value:e,unit:o,title:`${e} ${o}`.trim()}}function _s(e,t){const n=Math.max(...e.series.map($=>Math.max($.value,$.baseline??0)),1),o=46,l=34,d=36,c=Math.max(e.series.length*(o+l)+d*2,620),p=228,m=184,f=132,b=[0,.25,.5,.75,1].map($=>{const y=Math.round(m-$*f);return`<line x1="${d-8}" y1="${y}" x2="${c-18}" y2="${y}" stroke="oklch(85.12% 0 107 / 0.55)" stroke-dasharray="${$===0?"0":"3 3"}" />`}).join(""),g=e.series.map(($,y)=>{const A=d+y*(o+l),x=Math.max(0,Math.round($.value/n*f)),w=m-x,r=typeof $.baseline=="number"&&$.value>$.baseline*1.08,X=r?`<rect x="${A-8}" y="34" width="${o+16}" height="${m-34}" rx="8" fill="oklch(58.53% 0.2203 26.56 / 0.09)" />`:"",te=typeof $.baseline=="number"?`<line x1="${A-5}" y1="${Math.round(m-$.baseline/n*f)}" x2="${A+o+5}" y2="${Math.round(m-$.baseline/n*f)}" stroke="var(--pacom-brand)" stroke-width="1.5" stroke-dasharray="3 2" opacity="0.6" />`:"",M=t&&(r||y===1)?`<g><title>${r?"事件：告警触发 / 负荷超基线":"事件：执行节能排程下发"}</title><circle cx="${A+o/2}" cy="18" r="7" fill="${r?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"}" /><text x="${A+o/2}" y="21" text-anchor="middle" font-size="8.5" font-weight="500" fill="#fff">${r?"!":"S"}</text></g>`:"",L=$.value>=1e4?`${($.value/1e3).toFixed(1)}k`:$.value.toLocaleString("en-US");return`
        ${X}
        ${te}
        ${M}
        <g>
          <title>${a($.label)}：实测 ${$.value.toLocaleString("en-US")} ${a(e.unit)}${$.baseline!==void 0?` / 基线 ${$.baseline.toLocaleString("en-US")} ${a(e.unit)}`:""}</title>
          <rect x="${A}" y="${w}" width="${o}" height="${x}" rx="7" fill="${r?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"}" opacity="0.88" />
        </g>
        <text x="${A+o/2}" y="${w-8}" text-anchor="middle" font-size="11" font-weight="500" fill="var(--pacom-text-primary)">${L}</text>
        <text x="${A+o/2}" y="${m+22}" text-anchor="middle" font-size="11" fill="var(--pacom-text-secondary)">${a($.label)}</text>
      `}).join("");return`
    <svg viewBox="0 0 ${c} ${p}" style="width:100%; height:232px; display:block;" role="img" aria-label="${a(e.category)} 趋势图">
      ${b}
      ${g}
    </svg>
  `}function Os(e,t){const n=e.connectivity==="offline";if(e.category==="hvac"){const o=Number(e.telemetry.setpoint?.value??24);return[{id:`${e.id}:temp`,deviceId:e.id,deviceName:e.name,pointKey:"temp",label:"室内温度",unit:"°C",points:n?[23.8,24,24.1,null,null,null,null,null]:[o+.8,o+.6,o+.3,o,o-.2,o+.1,o+.2,o],offline:n,colorIdx:t},{id:`${e.id}:setpoint`,deviceId:e.id,deviceName:e.name,pointKey:"setpoint",label:"设定温度",unit:"°C",points:n?[24,24,24,null,null,null,null,null]:[o,o,o,o,o,o,o,o],offline:n,colorIdx:t+1},{id:`${e.id}:valve`,deviceId:e.id,deviceName:e.name,pointKey:"valve",label:"冷阀开度",unit:"%",points:n?[42,46,51,null,null,null,null,null]:[20,24,38,62,74,68,52,30],offline:n,colorIdx:t+2}]}if(e.category==="lighting"){const o=Number(e.telemetry.dimming?.value??60);return[{id:`${e.id}:dimming`,deviceId:e.id,deviceName:e.name,pointKey:"dimming",label:"回路亮度",unit:"%",points:[0,0,Math.round(o*.8),o,o,Math.round(o*.6),o,Math.round(o*.9)],offline:n,colorIdx:t},{id:`${e.id}:power`,deviceId:e.id,deviceName:e.name,pointKey:"power",label:"实时功率",unit:"W",points:[12,12,220,285,290,175,280,245],offline:n,colorIdx:t+1}]}if(e.category==="sensor"){const o=Number(e.telemetry.temp?.value??23.4);return[{id:`${e.id}:temp`,deviceId:e.id,deviceName:e.name,pointKey:"temp",label:"室内温度",unit:"°C",points:[o-.5,o-.3,o,o+.3,o+.5,o+.2,o+.1,o],offline:n,colorIdx:t},{id:`${e.id}:co2`,deviceId:e.id,deviceName:e.name,pointKey:"co2",label:"CO₂ 浓度",unit:"ppm",points:[410,415,440,520,580,540,495,430],offline:n,colorIdx:t+1},{id:`${e.id}:humidity`,deviceId:e.id,deviceName:e.name,pointKey:"humidity",label:"相对湿度",unit:"%RH",points:[49,50,51,52,53,51,50,49],offline:n,colorIdx:t+2}]}return[{id:`${e.id}:latency`,deviceId:e.id,deviceName:e.name,pointKey:"latency",label:"心跳延迟",unit:"ms",points:[16,18,17,19,18,17,18,18],offline:n,colorIdx:t}]}function Ns(e){const t=e.points.filter(p=>typeof p=="number");if(!t.length)return{min:"-",avg:"-",max:"-",curr:"离线"};const n=Math.min(...t),o=Math.max(...t),l=t.reduce((p,m)=>p+m,0)/t.length,d=e.points[e.points.length-1],c=p=>Math.abs(p)<100&&!Number.isInteger(p)?p.toFixed(1):Math.round(p).toString();return{min:c(n),avg:l.toFixed(Math.abs(l)<100?1:0),max:c(o),curr:typeof d=="number"?c(d):"离线"}}function Us(e,t,n){const o=["00:00","03:00","06:00","09:00","12:00","15:00","18:00","21:00"];if(!e.length)return'<div class="pacom-empty-state"><strong>尚未勾选设备测点</strong><span>请在左侧展开设备并勾选 1 个或多个测点以开始多点时序对比。</span></div>';const l=(c,p)=>{const w=[];for(const ae of c)for(const ke of ae.points)typeof ke=="number"&&w.push(ke);const r=w.length?Math.min(...w)*.92:0,X=w.length?Math.max(...w)*1.08:100,te=Math.max(X-r,1),M=[0,.5,1].map(ae=>{const ke=Math.round(26+106*(1-ae)),ve=(r+te*ae).toFixed(te<15?1:0);return`
          <line x1="44" y1="${ke}" x2="662" y2="${ke}" stroke="oklch(85.12% 0 107 / 0.5)" stroke-dasharray="${ae===0?"0":"3 3"}" />
          <text x="38" y="${ke+3}" text-anchor="end" font-size="10" fill="var(--pacom-text-secondary)">${ve}</text>
        `}).join(""),L=o.map((ae,ke)=>`<text x="${44+ke/(o.length-1)*618}" y="152" text-anchor="middle" font-size="10" fill="var(--pacom-text-secondary)">${ae}</text>`).join(""),ie=c.map((ae,ke)=>{const ve=la[(ae.colorIdx+ke)%la.length],Ie=ae.points,Me=[];let qe=44,je=26+106/2,Ge=!1;Ie.forEach((ue,k)=>{const S=44+k/(Ie.length-1)*618;if(typeof ue=="number"){const _=26+106*(1-(ue-r)/te);Me.push(`${S.toFixed(1)},${_.toFixed(1)}`),qe=S,je=_}else Ge=!0});const $e=n?Ie.map((ue,k)=>{if(typeof ue!="number")return null;const S=44+k/(Ie.length-1)*618,ee=26+106*(1-(ue*.96-r)/te);return`${S.toFixed(1)},${ee.toFixed(1)}`}).filter(Boolean).join(" "):"";return`
          ${$e?`<polyline fill="none" stroke="${ve}" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.42" points="${$e}" />`:""}
          ${Me.length?`<polyline fill="none" stroke="${ve}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="${Me.join(" ")}" />`:""}
          ${Ge?`<line x1="${qe.toFixed(1)}" y1="${je.toFixed(1)}" x2="662" y2="${je.toFixed(1)}" stroke="var(--pacom-status-offline)" stroke-width="1.6" stroke-dasharray="4 4" /><text x="658" y="${je-6}" text-anchor="end" font-size="10" fill="var(--pacom-status-warning)">No Data（断流离线）</text>`:""}
        `}).join(""),de=`
      <g><title>09:00 自动执行早间预冷排程</title><circle cx="${44+3/7*618}" cy="12" r="6" fill="var(--pacom-accent-solid)" /><text x="${44+3/7*618}" y="14.8" text-anchor="middle" font-size="7.5" font-weight="500" fill="#fff">S</text></g>
      <g><title>15:00 VAV-02 通信离线告警</title><circle cx="${44+5/7*618}" cy="12" r="6" fill="var(--pacom-status-warning)" /><text x="${44+5/7*618}" y="15" text-anchor="middle" font-size="8" fill="#fff">!</text></g>
    `,Le=c.map((ae,ke)=>{const ve=la[(ae.colorIdx+ke)%la.length],Ie=Ns(ae);return`
          <tr>
            <td><span style="display:inline-flex; align-items:center; gap:6px;"><span style="width:7px; height:7px; border-radius:50%; background:${ve};"></span>${a(ae.deviceName)} ｜ ${a(ae.label)}</span></td>
            <td><strong>${a(Ie.curr)}</strong> <span class="pacom-row-sub">${a(ae.unit)}</span></td>
            <td>${a(Ie.min)} <span class="pacom-row-sub">${a(ae.unit)}</span></td>
            <td>${a(Ie.avg)} <span class="pacom-row-sub">${a(ae.unit)}</span></td>
            <td>${a(Ie.max)} <span class="pacom-row-sub">${a(ae.unit)}</span></td>
          </tr>`}).join("");return`
      <div class="pacom-card" style="padding:14px 16px; gap:10px;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
          <strong style="font-size:13px; font-weight:500;">${a(p)}</strong>
          <div style="display:flex; gap:10px; flex-wrap:wrap; font-size:12px;">
            ${c.map((ae,ke)=>`<span style="display:inline-flex; align-items:center; gap:5px;"><span style="width:8px; height:8px; border-radius:50%; background:${la[(ae.colorIdx+ke)%la.length]};"></span>${a(ae.deviceName)}｜${a(ae.label)}</span>`).join("")}
          </div>
        </div>
        <svg viewBox="0 0 680 158" style="width:100%; height:158px; display:block;">
          ${M}
          ${L}
          ${de}
          ${ie}
        </svg>
        <div class="pacom-table-wrap" style="border-top:var(--hw) solid var(--pacom-border-subtle); padding-top:6px;">
          <table class="pacom-table" style="font-size:12px;">
            <thead><tr><th>测点</th><th>当前值</th><th>最小值 (Min)</th><th>平均值 (Avg)</th><th>最大值 (Max)</th></tr></thead>
            <tbody>${Le}</tbody>
          </table>
        </div>
      </div>
    `};if(t==="shared")return l(e,"单图叠合对比（Shared）");const d=new Map;for(const c of e){const p=d.get(c.unit)??[];p.push(c),d.set(c.unit,p)}return Array.from(d.entries()).map(([c,p])=>l(p,`按单位分组泳道（${c}）`)).join("")}function Vs(e){const t=[["时段",`数值 (${e.unit})`,`基线 (${e.unit})`].join(","),...e.series.map(d=>[d.label,String(d.value),d.baseline!==void 0?String(d.baseline):""].join(","))],n=new Blob([`\uFEFF${t.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),o=URL.createObjectURL(n),l=document.createElement("a");l.href=o,l.download=`pacom-${e.category}-${e.range}.csv`,l.click(),URL.revokeObjectURL(o)}function Hs(e){const t=["00:00","03:00","06:00","09:00","12:00","15:00","18:00","21:00"],n=["时间",...e.map(p=>`${p.deviceName}｜${p.label}(${p.unit})`)].join(","),o=t.map((p,m)=>[p,...e.map(f=>String(f.points[m]??"No Data"))].join(",")),l=new Blob([`\uFEFF${[n,...o].join(`
`)}`],{type:"text/csv;charset=utf-8;"}),d=URL.createObjectURL(l),c=document.createElement("a");c.href=d,c.download="pacom-timeseries-export.csv",c.click(),URL.revokeObjectURL(d)}async function Ws(e,t,n){const o=new URLSearchParams(window.location.hash.split("?")[1]??""),l=o.get("tab"),d=o.get("cat"),c=o.get("device"),p=o.get("points"),m=o.get("mode"),f=o.get("interval");let b=l==="timeseries"?"timeseries":d&&wn.some(pe=>pe.id===d)?d:"energy",g="7d",$="2026-11-16",y="2026-11-23";const A=await t.getSpatialTree(),x=Gt(A,n.scope),w=!!n.scope.allowedZoneIds?.length,r=t.mode!=="demo";function X(pe){if(x.projects.length===0)return{scope:{level:"all-projects"},scopeId:"",scopeLabel:"暂无授权空间",floorIds:[]};const ge=x.floors[0],G=ge?x.buildings.find(B=>B.id===ge.buildingId):x.buildings[0],ze=G?x.projects.find(B=>B.id===G.projectId):x.projects[0],R=()=>ge&&G&&ze?{scope:{level:"floor",projectId:ze.id,buildingId:G.id,floorId:ge.id},scopeId:ge.id,scopeLabel:`${ze.name} / ${G.name} / ${ge.name}`,floorIds:[ge.id]}:G&&ze?{scope:{level:"building",projectId:ze.id,buildingId:G.id},scopeId:G.id,scopeLabel:`${ze.name} / ${G.name}`,floorIds:[]}:{scope:{level:"project",projectId:ze.id},scopeId:ze.id,scopeLabel:ze.name,floorIds:[]};if(pe.level==="floor"){const B=x.floors.find(N=>N.id===pe.floorId);if(B){const N=x.buildings.find(be=>be.id===B.buildingId),re=N?x.projects.find(be=>be.id===N.projectId):void 0;return{scope:{level:"floor",projectId:re?.id??pe.projectId,buildingId:N?.id??pe.buildingId,floorId:B.id},scopeId:B.id,scopeLabel:[re?.name,N?.name,B.name].filter(Boolean).join(" / "),floorIds:[B.id]}}return R()}if(w)return R();if(pe.level==="building"){const B=x.buildings.find(N=>N.id===pe.buildingId);if(B){const N=x.projects.find(re=>re.id===B.projectId);return{scope:{level:"building",projectId:N?.id??pe.projectId,buildingId:B.id},scopeId:B.id,scopeLabel:[N?.name,`${B.name}（整栋）`].filter(Boolean).join(" / "),floorIds:x.floors.filter(re=>re.buildingId===B.id).map(re=>re.id)}}return R()}if(pe.level==="project"){const B=x.projects.find(N=>N.id===pe.projectId);if(B){const N=new Set(x.buildings.filter(re=>re.projectId===B.id).map(re=>re.id));return{scope:{level:"project",projectId:B.id},scopeId:B.id,scopeLabel:`${B.name}（全园区）`,floorIds:x.floors.filter(re=>N.has(re.buildingId)).map(re=>re.id)}}return R()}const q=x.projects[0],I=new Set(x.buildings.filter(B=>B.projectId===q.id).map(B=>B.id));return{scope:{level:"project",projectId:q.id},scopeId:q.id,scopeLabel:`${q.name}（全园区）`,floorIds:x.floors.filter(B=>I.has(B.buildingId)).map(B=>B.id)}}const te=X(Sa());let M=te.scope,L=!1,ie="",de=te.scopeId,Le=te.scopeLabel,ae=te.floorIds,ke="chart",ve=!r,Ie="breakdown",Me=!1,qe=null,je=null,Ge=0,$e=0,ue=!1,k="",S=[];const _=new Map;let ee=[];const xe=new Set,Ve=new Set;let De=[];function Z(pe){if(_.clear(),ee=[],r){xe.clear(),Ve.clear(),De=[];return}S.forEach((G,ze)=>{const R=Os(G,ze);_.set(G.id,R),ee.push(...R)}),xe.clear(),Ve.clear();const ge=[];if(pe&&p?p.split(",").forEach(G=>{ee.some(ze=>ze.id===G)&&ge.push(G)}):pe&&c&&_.has(c)&&(_.get(c)??[]).slice(0,2).forEach(G=>ge.push(G.id)),!ge.length){const G=S.find(q=>q.category==="hvac"),ze=S.find(q=>q.category==="sensor"),R=S.find(q=>q.category==="lighting");G&&(_.get(G.id)??[]).slice(0,2).forEach(q=>ge.push(q.id)),ze&&(_.get(ze.id)??[]).slice(0,1).forEach(q=>ge.push(q.id)),R&&(_.get(R.id)??[]).slice(0,1).forEach(q=>ge.push(q.id)),ge.length||ee.slice(0,3).forEach(q=>ge.push(q.id))}ge.forEach(G=>xe.add(G)),S.filter((G,ze)=>ze<2||(_.get(G.id)??[]).some(R=>xe.has(R.id))).forEach(G=>Ve.add(G.id)),De=[{id:"fav-hvac",name:"空调温控与 CO₂ 联动对照",pointIds:ee.filter(G=>G.pointKey==="temp"||G.pointKey==="setpoint"||G.pointKey==="co2").slice(0,4).map(G=>G.id),mode:"grouped",interval:"1h"},{id:"fav-light",name:"照明回路亮度与功率对比",pointIds:ee.filter(G=>G.pointKey==="dimming"||G.pointKey==="power").slice(0,4).map(G=>G.id),mode:"grouped",interval:"15m"}]}async function oe(pe){const ge=++$e,G=[...ae],ze=await Promise.all(G.map(R=>t.getFloorDevices(R).catch(()=>[])));ge===$e&&(S=ze.flat(),Z(pe))}await oe(!0);let V=m==="shared"||m==="grouped"?m:"grouped",T=f==="15m"||f==="1h"||f==="1d"?f:"1h",U=!1,me="";function Be(){return g==="custom"&&!r?"30d":g==="custom"?"7d":g}async function Ke(){const pe=++Ge,ge=de,G=Le;if(!ge){qe=null,je=null,ue=!1,k="",we();return}const ze=b==="timeseries"?"energy":b,R=Be();ue=!0,k="",we();try{const q=await t.getAnalysisReport(ze,R,ge);if(pe!==Ge)return;if(q?.scopeId!==ge||q.category!==ze||q.range!==R)throw new Error("报表范围、分类或期间与当前选择不一致，请重新加载。");qe=q,je={scopeId:ge,scopeLabel:G,category:ze,range:R},ue=!1,we()}catch(q){if(pe!==Ge)return;qe=null,je=null,ue=!1,k=q instanceof Error?q.message:String(q),we()}}function we(){if(!de){e.innerHTML=`
        <div class="pacom-shell">
          <header class="pacom-header">
            <div class="pacom-header-top">
              <div class="pacom-title-group">
                <h1 class="pacom-title">数据分析</h1>
                ${ta({tree:x,session:n,scope:M,isOpen:L,searchKeyword:ie})}
              </div>
            </div>
          </header>
          <div class="pacom-content-page" style="padding:24px 4px;">
            <div class="pacom-card">
              <div class="pacom-empty-state">
                <strong>当前无可分析空间</strong>
                <span>您的账号暂未分配可查看的项目或楼层范围，请联系管理员授权。</span>
              </div>
            </div>
          </div>
        </div>
      `;return}const pe=b==="timeseries",ge=b==="timeseries"?"energy":b,G=Be(),ze=!!(!ue&&!k&&qe&&je&&je.scopeId===de&&je.category===ge&&je.range===G),R=wn.find(J=>J.id===ge)??wn[0],q=ze?qe:null,I=M.level==="floor"?M.floorId:null,B=I?x.floors.find(J=>J.id===I):x.floors.find(J=>ae.includes(J.id)&&!!J.plan?.imageUrl),N=q?q.zoneBreakdown.filter(J=>J.status==="warning"):[],re=Rs[ge],be=q?Math.max(...q.zoneBreakdown.map(J=>J.value),1):1,Ee=ee.filter(J=>xe.has(J.id)),Ae=pe?!r&&!ue&&Ee.length>0:ze;e.innerHTML=`
      <div class="pacom-shell">
        <header class="pacom-header">
          <div class="pacom-header-top">
            <div class="pacom-title-group">
              <h1 class="pacom-title">数据分析</h1>
              ${ta({tree:x,session:n,scope:M,isOpen:L,searchKeyword:ie})}
            </div>
            <div class="pacom-header-meta" style="flex-wrap:nowrap; flex-shrink:0;">
              <select class="pacom-select" name="analysisRange" data-range-select aria-label="选择时间范围" style="height:32px; width:108px;">
                <option value="today" ${g==="today"?"selected":""}>今日</option>
                <option value="7d" ${g==="7d"?"selected":""}>近 7 天</option>
                <option value="30d" ${g==="30d"?"selected":""}>近 30 天</option>
                ${r?"":`<option value="custom" ${g==="custom"?"selected":""}>自定义范围</option>`}
              </select>
              <button class="pacom-btn" data-export-csv="1" ${Ae?"":"disabled"}>导出 CSV</button>
              ${pe?"":`<button class="pacom-btn ${Me?"pacom-btn--primary":""}" data-toggle-canvas="1">${Me?"关闭对照":"空间对照"}</button>`}
            </div>
          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="分析维度">
            ${wn.map(J=>`<button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${b===J.id}" data-cat="${J.id}">${J.label}</button>`).join("")}
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${b==="timeseries"}" data-cat="timeseries">多点时序</button>
          </nav>
          ${g==="custom"?`
              <div class="pacom-header-toolbar" style="justify-content:flex-end;">
                <div style="display:inline-flex; align-items:center; gap:8px; font-size:12px;">
                  <span class="pacom-row-sub">自定义统计区间（最长支持 371 天）：</span>
                  <input class="pacom-input" name="customStart" type="date" style="width:136px; height:28px;" value="${a($)}" data-custom-start />
                  <span class="pacom-row-sub">至</span>
                  <input class="pacom-input" name="customEnd" type="date" style="width:136px; height:28px;" value="${a(y)}" data-custom-end />
                </div>
              </div>`:""}
        </header>

        ${pe?r?`
              <div class="pacom-content-page" style="padding:24px 4px;">
                <div class="pacom-card">
                  <div class="pacom-empty-state">
                    <strong>暂未接入实时历史时序接口</strong>
                    <span>当前正式环境不生成合成历史曲线，待后端开放多点历史遥测接口后启用对比与导出。</span>
                  </div>
                </div>
              </div>`:`
            <div class="pacom-subnav-layout" style="padding:2px 4px 4px;">
              <aside class="pacom-left-pane" style="--pacom-sidebar-width:296px; min-width:272px;">
                <div class="pacom-pane-toolbar">
                  <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span style="font-weight:500;">设备 → 测点树</span>
                    <span class="pacom-row-sub">已选 ${Ee.length} 个测点</span>
                  </div>
                  <div style="display:flex; flex-direction:column; gap:4px;">
                    <span class="pacom-row-sub">常用收藏视图</span>
                    ${De.map(J=>`<button type="button" class="pacom-btn" style="height:28px; justify-content:flex-start; font-size:12px;" data-load-fav="${a(J.id)}">${le("star",14)}<span style="overflow:hidden;text-overflow:ellipsis;">${a(J.name)}</span></button>`).join("")}
                    <button type="button" class="pacom-btn pacom-btn--ghost" style="height:26px; font-size:12px;" data-save-fav="1">+ 保存当前为收藏</button>
                  </div>
                </div>
                <div class="pacom-list">
                  ${S.map(J=>{const h=_.get(J.id)??[],W=Ve.has(J.id),K=h.filter(Fe=>xe.has(Fe.id)).length;return`
                        <div style="display:flex; flex-direction:column; gap:2px;">
                          <button type="button" class="pacom-row" data-ts-expand="${a(J.id)}" style="cursor:pointer; justify-content:space-between;" title="${a(J.name)}">
                            <div style="display:flex; align-items:center; gap:6px; min-width:0; flex:1;">
                              <span style="display:inline-flex; transition:transform 140ms ease; transform:rotate(${W?"0deg":"-90deg"}); opacity:0.65;">${zs}</span>
                              <div style="min-width:0; flex:1; text-align:left;">
                                <div class="pacom-row-title" style="font-size:13px;">${a(J.name)}</div>
                                <div class="pacom-row-sub">${h.length} 个测点 ｜ ${J.connectivity==="online"?"在线":"离线"}</div>
                              </div>
                            </div>
                            ${K>0?`<span class="pacom-badge pacom-badge--accent">${K}</span>`:""}
                          </button>
                          ${W?`<div style="display:flex; flex-direction:column; gap:2px; padding-left:20px; padding-bottom:4px;">
                                  ${h.map(Fe=>{const at=xe.has(Fe.id),_e=la[Fe.colorIdx%la.length];return`
                                        <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding:5px 8px; border-radius:var(--pacom-radius-sm); cursor:pointer; font-size:12px; background:${at?"var(--pacom-surface-recessed)":"transparent"};">
                                          <span style="display:inline-flex; align-items:center; gap:6px;">
                                            <input type="checkbox" name="tsPoint-${a(Fe.id)}" data-ts-point="${a(Fe.id)}" ${at?"checked":""} />
                                            <span style="width:7px; height:7px; border-radius:50%; background:${_e};"></span>
                                            <span style="color:var(--pacom-text-primary);">${a(Fe.label)}</span>
                                          </span>
                                          <span class="pacom-row-sub">${a(Fe.unit)}</span>
                                        </label>`}).join("")}
                                </div>`:""}
                        </div>`}).join("")}
                </div>
              </aside>
              <div class="pacom-subnav-main" style="padding:2px 4px 24px;">
                ${me?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${a(me)}</span></div>`:""}
                <div class="pacom-section-head">
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    <h2 class="pacom-section-title">多测点实时遥测对比（Time Series）</h2>
                    <span class="pacom-row-sub" style="display:inline-flex; align-items:center; gap:6px;">${le("clock",12)} 排程(S) ｜ ${le("triangle-alert",12)} 告警(!) ｜ 虚线为断流/上周同期</span>
                  </div>
                  <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                    <label style="display:inline-flex; align-items:center; gap:6px; font-size:12px; color:var(--pacom-text-secondary); cursor:pointer;">
                      <span>对比上周同期</span>
                      <button type="button" class="pacom-switch" role="switch" aria-checked="${U}" data-ts-compare="1" aria-label="叠加对比上周同期曲线">
                        <span class="pacom-switch-thumb"></span>
                      </button>
                    </label>
                    <select class="pacom-select" name="tsInterval" data-ts-interval aria-label="采样粒度" style="height:28px; font-size:12px;">
                      <option value="15m" ${T==="15m"?"selected":""}>15 分钟</option>
                      <option value="1h" ${T==="1h"?"selected":""}>1 小时</option>
                      <option value="1d" ${T==="1d"?"selected":""}>1 天</option>
                    </select>
                    <div class="pacom-tabs">
                      <button class="pacom-tab" aria-selected="${V==="grouped"}" data-ts-mode="grouped">按单位分组</button>
                      <button class="pacom-tab" aria-selected="${V==="shared"}" data-ts-mode="shared">单图叠合</button>
                    </div>
                    <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-ts-share="1">复制分享链接</button>
                  </div>
                </div>
                ${Us(Ee,V,U)}
              </div>
            </div>`:k?`
              <div class="pacom-content-page" style="padding:24px 4px;">
                <div class="pacom-alert-banner">分析报表加载失败：${a(k)}</div>
              </div>`:q?`
            <div class="pacom-content-page" style="padding:6px 4px 28px;">
              <div class="pacom-kpi-strip" role="region" aria-label="核心统计指标">
                ${q.kpis.map(J=>{const h=Ts(J.value,J.unit);return`
                      <div class="pacom-kpi-cell" title="${a(h.title)}">
                        <span class="pacom-kpi-label">${a(J.label)}</span>
                        <div class="pacom-kpi-value">
                          <span>${a(h.value)}</span>
                          ${h.unit?`<span class="pacom-kpi-unit">${a(h.unit)}</span>`:""}
                        </div>
                        <span class="pacom-kpi-delta">${a(J.delta??"")}</span>
                      </div>`}).join("")}
              </div>

              <section class="pacom-section">
                <div class="pacom-section-head">
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    <h2 class="pacom-section-title">${a(R?.label??"趋势")}趋势（${a(q.unit)}）</h2>
                    ${r?"":'<span class="pacom-badge pacom-badge--online">数据完整度 99.4%</span>'}
                    <span class="pacom-row-sub">口径：${a(Le)} ｜ 更新于 ${a(q.updatedAt.slice(5,16).replace("T"," "))}</span>
                  </div>
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    ${r?"":`<label style="display:inline-flex; align-items:center; gap:6px; font-size:12px; color:var(--pacom-text-secondary); cursor:pointer;">
                      <span>叠加事件标记</span>
                      <button type="button" class="pacom-switch" role="switch" aria-checked="${ve}" data-toggle-events="1" aria-label="叠加告警与指令事件标记">
                        <span class="pacom-switch-thumb"></span>
                      </button>
                    </label>`}
                    <div class="pacom-tabs">
                      <button class="pacom-tab" aria-selected="${ke==="chart"}" data-chart-mode="chart">趋势图</button>
                      <button class="pacom-tab" aria-selected="${ke==="table"}" data-chart-mode="table">明细原表</button>
                    </div>
                  </div>
                </div>

                <div class="pacom-card" style="gap:10px;">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap;">
                    <span class="pacom-row-sub">
                      ${N.length>0?`关注：${N.map(J=>a(J.zoneName)).join("、")} 指标偏高，建议前往场景优化启停时段。`:r?"":`${a(R?.desc??"空间运行洞察")} ｜ ${a(re.summary)}`}
                    </span>
                    <button class="pacom-btn pacom-btn--ghost" style="height:26px; padding:0 8px; font-size:12px;" data-go-strategy="1">去场景优化 →</button>
                  </div>
                  ${ke==="chart"?q.series.length?_s(q,ve&&!r):"<p>当前期间暂无趋势记录</p>":`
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
                            ${q.series.map(J=>{const h=typeof J.baseline=="number"&&J.value>J.baseline*1.08;return`
                                  <tr>
                                    <td><strong>${a(J.label)}</strong></td>
                                    <td>${J.value.toLocaleString("en-US")}</td>
                                    <td>${J.baseline!==void 0?J.baseline.toLocaleString("en-US"):"-"}</td>
                                    <td><span class="pacom-badge ${J.baseline===void 0?"pacom-badge--neutral":h?"pacom-badge--warning":"pacom-badge--online"}">${J.baseline===void 0?"无基线":h?"超基线":"正常"}</span></td>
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
                          ${q.zoneBreakdown.map(J=>{const h=Math.max(0,Math.round(J.value/be*100));return`
                                <tr>
                                  <td style="font-weight:500;">${a(J.zoneName.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</td>
                                  <td style="width:140px;">
                                    <div style="height:6px; border-radius:999px; background:var(--pacom-surface-recessed); overflow:hidden;">
                                      <div style="width:${h}%; height:100%; border-radius:999px; background:${J.status==="warning"?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"};"></div>
                                    </div>
                                  </td>
                                  <td><strong>${J.value.toLocaleString("en-US")}</strong> <span class="pacom-row-sub">${a(J.unit)}</span></td>
                                  <td>
                                    <span class="pacom-badge ${J.status==="warning"?"pacom-badge--warning":"pacom-badge--online"}">
                                      ${J.status==="warning"?"偏高关注":"正常"}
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
                    <h2 class="pacom-section-title">${Me?`${a(B?.name??"当前范围")} 空间对照预览`:r?"报表范围":ge==="energy"&&Ie==="load"?"峰谷负荷分布（Load Profile）":re.title}</h2>
                    ${!r&&!Me&&ge==="energy"?`
                        <div class="pacom-tabs">
                          <button class="pacom-tab" aria-selected="${Ie==="breakdown"}" data-energy-right="breakdown">分项构成</button>
                          <button class="pacom-tab" aria-selected="${Ie==="load"}" data-energy-right="load">峰谷负荷</button>
                        </div>`:`<span class="pacom-row-sub">${Me?"与首页状态独立":r?"":"当前周期结构占比"}</span>`}
                  </div>
                  <div class="pacom-card" style="flex:1; justify-content:center; gap:14px;">
                    ${Me?B?.plan?.imageUrl?`<img class="pacom-plan-img" src="${a(B.plan.imageUrl)}" alt="${a(B.name)} 平面图预览" style="max-height:240px; margin:0 auto;" />`:'<div class="pacom-empty-state"><strong>当前范围暂无平面图</strong><span>该楼层尚未上传平面图或当前选择为汇总范围。</span></div>':r?`<strong>${a(Le)}</strong><span class="pacom-row-sub">已返回 ${q.series.length} 个统计时段、${q.zoneBreakdown.length} 个功能区。分项节能与舒适带数据尚未接入。</span>`:`
                        ${ge==="environment"?`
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
                        ${(ge==="energy"&&Ie==="load"?Ps:re.items).map(J=>`
                            <div style="display:flex; flex-direction:column; gap:6px;">
                              <div style="display:flex; justify-content:space-between; align-items:center; font-size:13px;">
                                <span style="font-weight:500; color:var(--pacom-text-primary);">${J.name}</span>
                                <span class="pacom-row-sub">${J.detail} ｜ <strong style="color:var(--pacom-text-primary);">${J.pct}%</strong></span>
                              </div>
                              <div style="height:7px; border-radius:999px; background:var(--pacom-surface-recessed); overflow:hidden;">
                                <div style="width:${Math.min(100,J.pct)}%; height:100%; border-radius:999px; background:${J.color};"></div>
                              </div>
                            </div>`).join("")}`}
                  </div>
                </section>
              </div>
            </div>`:`
                <div class="pacom-content-page" style="padding:24px 4px;">
                  <div class="pacom-card">
                    <div class="pacom-empty-state">
                      <strong>正在加载 ${a(Le)} 的分析报表…</strong>
                      <span>数据加载完成前已暂停图表与导出操作，避免跨范围错配。</span>
                    </div>
                  </div>
                </div>`}
      </div>
    `,Va(e,{onToggle:()=>{L=!L,we(),L&&e.querySelector("[data-global-space-search]")?.focus()},onSearch:J=>{ie=J,we();const h=e.querySelector("[data-global-space-search]");h&&(h.focus(),h.setSelectionRange(J.length,J.length))},onPick:J=>{const h=X(J);M=h.scope,de=h.scopeId,Le=h.scopeLabel,ae=h.floorIds,L=!1,je=null,oe(!1),Ke()}}),e.querySelectorAll("[data-cat]").forEach(J=>{J.addEventListener("click",()=>{b=J.dataset.cat??"energy",me="",b==="timeseries"?we():Ke()})}),e.querySelector("[data-range-select]")?.addEventListener("change",J=>{g=J.currentTarget.value??"7d",Ke()}),e.querySelector("[data-custom-start]")?.addEventListener("change",J=>{$=J.currentTarget.value}),e.querySelector("[data-custom-end]")?.addEventListener("change",J=>{y=J.currentTarget.value}),e.querySelectorAll("[data-chart-mode]").forEach(J=>{J.addEventListener("click",()=>{ke=J.dataset.chartMode??"chart",we()})}),e.querySelector("[data-toggle-events]")?.addEventListener("click",()=>{ve=!ve,we()}),e.querySelectorAll("[data-energy-right]").forEach(J=>{J.addEventListener("click",()=>{Ie=J.dataset.energyRight??"breakdown",we()})}),e.querySelector("[data-export-csv]")?.addEventListener("click",()=>{pe?!r&&!ue&&Ee.length>0&&Hs(Ee):ze&&q&&Vs(q)}),e.querySelector("[data-toggle-canvas]")?.addEventListener("click",()=>{Me=!Me,we()}),e.querySelector("[data-go-strategy]")?.addEventListener("click",()=>{window.location.hash="#scenes"}),e.querySelectorAll("[data-ts-expand]").forEach(J=>{J.addEventListener("click",()=>{const h=J.dataset.tsExpand;h&&(Ve.has(h)?Ve.delete(h):Ve.add(h),we())})}),e.querySelectorAll("[data-ts-point]").forEach(J=>{J.addEventListener("change",()=>{const h=J.dataset.tsPoint;h&&(J.checked?xe.add(h):xe.delete(h),me="",we())})}),e.querySelectorAll("[data-ts-mode]").forEach(J=>{J.addEventListener("click",()=>{V=J.dataset.tsMode??"grouped",we()})}),e.querySelector("[data-ts-interval]")?.addEventListener("change",J=>{T=J.currentTarget.value??"1h",we()}),e.querySelector("[data-ts-compare]")?.addEventListener("click",()=>{U=!U,we()}),e.querySelector("[data-ts-share]")?.addEventListener("click",()=>{const h=`#analysis?tab=timeseries&points=${encodeURIComponent(Array.from(xe).join(","))}&mode=${V}&interval=${T}`,W=`${window.location.origin}${window.location.pathname}${h}`;navigator.clipboard?.writeText&&navigator.clipboard.writeText(W).catch(()=>{}),window.history.replaceState(null,"",h),me=`已复制分享链接（含 ${xe.size} 个测点、${V==="grouped"?"按单位分组":"单图叠合"}、${T} 粒度）。`,we()}),e.querySelectorAll("[data-load-fav]").forEach(J=>{J.addEventListener("click",()=>{const h=De.find(W=>W.id===J.dataset.loadFav);h&&(xe.clear(),h.pointIds.forEach(W=>{xe.add(W);const K=W.split(":")[0];K&&Ve.add(K)}),V=h.mode,T=h.interval,me=`已加载收藏视图「${h.name}」。`,we())})}),e.querySelector("[data-save-fav]")?.addEventListener("click",()=>{if(xe.size===0)return;const J=`自定义对比 #${De.length+1}（${xe.size} 测点）`;De.push({id:`fav-${Date.now()}`,name:J,pointIds:Array.from(xe),mode:V,interval:T}),me=`已保存当前时序配置为「${J}」。`,we()})}await Ke()}function Oo(e){return e.connectivity==="unknown"||!e.hardwareBinding&&e.connectivity!=="offline"}function No(e){const t=e.listSearch.trim().toLowerCase();return e.floorDevices.filter(n=>{const o=e.listStatusFilter;if((o==="online"||o==="offline")&&n.connectivity!==o||o==="waiting"&&!Oo(n)||o==="unverified"&&n.physicalInstalled||e.listCategoryFilter!=="all"&&n.category!==e.listCategoryFilter)return!1;const l=n.hardwareBinding;return[n.name,e.getZoneLabel(n.logicalZoneId),l?.protocol,l?.networkAddress,l?.portOrChannel].some(d=>d?.toLowerCase().includes(t))})}function Zs(e,t,n){if(t.mode!==n||t.requestId!==e.requestId||t.kind!==e.kind||t.objectId!==e.objectId||!Array.isArray(t.results))throw new Error("回执与请求不匹配");const o=e.kind==="connection_probe"?[e.objectId]:e.deviceIds;if(new Map(t.results.map(p=>[p.targetId,p])).size!==t.results.length||t.results.some(p=>!o.includes(p.targetId)||!Number.isFinite(Date.parse(p.recordedAt))||!["queued","confirmed","failed"].includes(p.status)))throw new Error("回执目标或时间无效");const d=t.results.filter(p=>p.status==="confirmed").length,c=t.results.filter(p=>p.status==="failed").length;return{confirmed:d,failed:c,waiting:o.length-d-c,total:o.length}}function Uo(e,t){const n=new Set(t.map(c=>c.id)),o=new Map;let l=0;for(const{matchedFloorId:c}of e)!c||!n.has(c)?l++:o.set(c,(o.get(c)??0)+1);const d=new Set([...o].filter(([,c])=>c>1).map(([c])=>c));return{ready:e.length>0&&!l&&!d.size&&e.every(c=>!c.file.type||c.file.type.startsWith("image/")),counts:o,duplicates:d,missing:l}}function Gs(e,t){if(!t)return e.name;const n=e.name.split(/\s+/),o=t.toUpperCase();return n.length>1&&(n[0]?.toUpperCase()===o||n[0]?.toUpperCase().endsWith(o)&&/^[A-Z]\d+F$/i.test(n[0]))?n.slice(1).join(" "):e.name}function oa(e,t,n=""){if(t?.level==="all-projects"&&e.projects.length>1)return t;const o=t&&t.level!=="all-projects"?t.projectId:n,l=e.projects.find(d=>d.id===o)??e.projects.find(d=>d.id===n)??e.projects[0];if(!l)return{level:"all-projects"};if(t?.level==="building"||t?.level==="floor"){const d=e.buildings.find(c=>c.id===t.buildingId&&c.projectId===t.projectId&&c.projectId===l.id);if(d)return t.level==="floor"&&e.floors.some(c=>c.id===t.floorId&&c.buildingId===d.id)?t:{level:"building",projectId:l.id,buildingId:d.id}}return{level:"project",projectId:l.id}}function An(e,t){return e.buildings.filter(n=>t.level==="all-projects"||n.projectId===t.projectId&&(t.level==="project"||n.id===t.buildingId))}function ia(e,t,n=!1){const o=e.floors.find(c=>c.id===t);if(!o)return"";const l=e.buildings.find(c=>c.id===o.buildingId),d=n&&e.projects.find(c=>c.id===l?.projectId);return[d&&d.name,l?.name,o.name].filter(Boolean).join(" / ")}function Vo(e,t){const n=e.viewScope.level==="all-projects"&&e.tree.projects.find(o=>o.id===t.projectId);return[n&&n.name,t.name].filter(Boolean).join(" / ")}function Ks(e,t){const n=t==="device"?"新增设备":"新建分组",o=An(e.tree,e.viewScope).map(l=>{const d=e.sortedBuildingFloors(l.id).reverse();return d.length?`<optgroup label="${a(Vo(e,l))}">
      ${d.map(c=>`<option value="${a(c.id)}">${a(l.name+" / "+c.name)}</option>`).join("")}
    </optgroup>`:""}).join("");return`<dialog class="dep-modal-scrim" data-modal-scrim aria-label="${n}">
    <form class="dep-modal-card dep-modal-card--sm" data-target-floor-form>
      <div class="dep-modal-head">
        <h3 class="dep-modal-title">${n}</h3>
        <button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${le("x",16)}</button>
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
  </dialog>`}function Ys(e,t){const n=An(e.tree,e.viewScope),o=e.activeNav==="device_marking"?"选择楼层，在对应图纸上标记设备。":e.activeNav==="device_groups"?"选择楼层，查看设备分组。":"选择楼层，查看设备网络和同步状态。";function l(d){const c=e.buildingDevicesByFloor.get(d.id)??[];if(e.activeNav==="device_groups"){const p=t.get(d.id);return p===void 0?"分组信息未提供":`${p} 个分组`}if(e.activeNav==="device_network"){const p=c.filter(m=>m.category==="gateway").length;return c.length?`${p} 网关 · ${c.length-p} 末端`:"暂无设备"}return d.plan?c.length?`${c.filter(p=>p.planPoint).length} / ${c.length} 台已标记`:"已传图 · 暂无设备":"待上传楼层图"}return`<section class="dep-floor-directory" aria-label="按楼宇选择楼层"><h3>选择楼层</h3><p class="pacom-row-sub">${o}</p>
    ${n.map(d=>{const c=e.sortedBuildingFloors(d.id).reverse();return`<section class="dep-directory-building"><header><h4>${a(Vo(e,d))}</h4><span>${c.length} 个楼层</span></header>
        ${c.length?`<div class="dep-directory-floors">${c.map(p=>{const m=l(p);return`<button type="button" data-deploy-floor="${a(p.id)}" aria-label="${a(ia(e.tree,p.id,!0))}，${a(m)}">
            <strong>${a(p.name)}</strong><small>${a(m)}</small></button>`}).join("")}</div>`:'<p class="pacom-row-sub">尚无可用楼层</p>'}</section>`}).join("")}
    ${n.length?"":'<p class="pacom-empty-state">当前范围尚无可用楼宇</p>'}</section>`}const Xs={};function Ho(e,t,n){const o=(l,d)=>`<button type="button" data-rail-scroll="${l}" aria-label="${d}">${le("chevron-down",12)}</button>`;return`<nav class="dep-floor-rail" aria-label="楼层选择器">${o("up","向上滚动楼层")}<div class="dep-rail-scroll"><div class="dep-rail-list" role="group" aria-label="选择楼层"><span class="dep-rail-slider" aria-hidden="true"></span>${e.map(l=>`<button type="button" data-${n}="${a(l.id)}" data-rail-pick aria-label="${a(l.name)}" aria-pressed="${l.id===t}" tabindex="${l.id===t?0:-1}">${a(l.name.replace(/^(\d+)F$/i,"$1"))}</button>`).join("")}</div></div>${o("down","向下滚动楼层")}</nav>`}function Js(e){const t=e.location;if(!t||!Number.isFinite(t.lng)||!Number.isFinite(t.lat)||Math.abs(t.lng)>180||Math.abs(t.lat)>90)return null;const n=t.crs==="GCJ02"?"GCJ02":"WGS84";return`${t.lng.toFixed(6)}, ${t.lat.toFixed(6)} (${n})`}function Qs(e,t){const n=e.location;if(!n||!Number.isFinite(n.lng)||!Number.isFinite(n.lat)||Math.abs(n.lng)>180||Math.abs(n.lat)>90)return null;const o=(Xs?.VITE_EXTERNAL_MAP_BASE_URL??"").trim();if(!o)return null;const l=n.crs==="GCJ02"?"GCJ02":"WGS84";if(o.includes("{lng}")||o.includes("{lat}"))return o.replaceAll("{lng}",encodeURIComponent(String(n.lng))).replaceAll("{lat}",encodeURIComponent(String(n.lat))).replaceAll("{name}",encodeURIComponent(e.name)).replaceAll("{crs}",encodeURIComponent(l));const d=o.includes("?")?"&":"?",c=new URLSearchParams({lng:String(n.lng),lat:String(n.lat),name:e.name,crs:l});return`${o}${d}${c}`}function $o(e,t,n=1){if(!e.naturalWidth||!e.naturalHeight||!t.clientHeight||!t.clientWidth)return;const o=.85*n*Math.min(t.clientWidth/e.naturalWidth,t.clientHeight/e.naturalHeight);e.style.width=`${e.naturalWidth*o}px`,e.style.height="auto",e.dataset.fitReady="true"}function el(e,t){const n=e.querySelector("[data-spatial-tree]"),o=n?.querySelector(".dep-tree-scene"),l=o?.querySelector("svg.dep-tree-edges"),d=e.querySelector(".dep-floor-workbench"),c=e.querySelector('[data-role="dep-stage"]'),p=e.querySelector(".dep-floor-rail"),m=p?.querySelector(".dep-rail-scroll"),f=Array.from(p?.querySelectorAll("[data-rail-pick]")??[]),b=f.find(te=>te.getAttribute("aria-pressed")==="true"),g=p?.querySelector(".dep-rail-slider");if(!o&&!d&&!c&&!p)return()=>{};g&&t.sliderY!==void 0&&(g.style.transition="none",g.style.transform=`translateY(${t.sliderY}px)`,g.getBoundingClientRect(),g.style.transition="");function $(){if(!o||!l)return;o.style.zoom=String(t.projectZoom);const te=o.querySelector(".dep-tree-root");if(!te)return;const M=o.getBoundingClientRect(),L=te.getBoundingClientRect(),ie=t.projectZoom,de=e.querySelector("[data-tree-zoom-label]");de&&(de.textContent=`${Math.round(100*ie)}%`);const Le=Array.from(o.querySelectorAll(".dep-project-building-card")).map(ae=>{const ke=ae.getBoundingClientRect(),ve=L.right<ke.left,Ie=((ve?L.right:L.left+L.width/2)-M.left)/ie,Me=((ve?L.top+L.height/2:L.bottom)-M.top)/ie,qe=((ve?ke.left:ke.left+ke.width/2)-M.left)/ie,je=((ve?ke.top+ke.height/2:ke.top)-M.top)/ie;return`<path d="${ve?`M${Ie} ${Me} H${(Ie+qe)/2} V${je} H${qe}`:`M${Ie} ${Me} V${(Me+je)/2} H${qe} V${je}`}" class="${ae.querySelector("[data-drill-building]")?.dataset.drillBuilding===t.activeBuilding?"is-active":""}"/>`}).join("");l.innerHTML!==Le&&(l.innerHTML=Le)}function y(){if($(),b&&g&&(t.sliderY=b.offsetTop+(b.offsetHeight-32)/2,g.style.transform=`translateY(${t.sliderY}px)`),d){d.classList.toggle("is-detail-closed",!t.detail);const M=d.querySelector(".dep-fit-area");M&&d.querySelectorAll(".dep-zone-image img,.dep-boundary-map img").forEach(L=>$o(L,M,t.floorZoom))}const te=c?.querySelector(".pacom-plan-img");te&&c&&$o(te,c)}function A(te){if(!m)return;const M=m.getBoundingClientRect(),L=te.getBoundingClientRect();L.top<M.top?m.scrollTop+=L.top-M.top:L.bottom>M.bottom&&(m.scrollTop+=L.bottom-M.bottom)}p?.addEventListener("keydown",te=>{if(!(te.target instanceof HTMLButtonElement))return;const M=f.indexOf(te.target);if(M<0)return;const L={ArrowUp:M-1,ArrowDown:M+1,Home:0,End:f.length-1}[te.key];if(L===void 0)return;te.preventDefault();const ie=f[Math.max(0,Math.min(L,f.length-1))];f.forEach(de=>{de.tabIndex=de===ie?0:-1}),ie.focus({preventScroll:!0}),A(ie)}),p?.querySelectorAll("[data-rail-scroll]").forEach(te=>te.onclick=()=>m?.scrollBy({top:(te.dataset.railScroll==="up"?-1:1)*Math.max(44,(m?.clientHeight??88)-44),behavior:"smooth"})),e.querySelectorAll("[data-spatial-zoom]").forEach(te=>te.onclick=()=>{const M=o?"projectZoom":"floorZoom";t[M]=te.dataset.spatialZoom==="reset"?1:Math.min(3,Math.max(.4,Math.round((t[M]+Number(te.dataset.spatialZoom))*10)/10)),te.dataset.spatialZoom==="reset"&&n&&n.scrollTo(0,0),y()});const x=d?.querySelector("[data-floor-inspector]"),w=()=>{x&&(x.textContent=t.detail?"收起详情":"展开详情",x.setAttribute("aria-expanded",String(t.detail)))};x&&(x.onclick=()=>{t.detail=!t.detail,w(),y()},w());const r=new ResizeObserver(y);[o,d,d?.querySelector(".dep-fit-area"),c,m].forEach(te=>{te&&r.observe(te)});const X=new MutationObserver(()=>y());return d&&X.observe(d,{childList:!0,subtree:!0}),e.addEventListener("load",y,!0),n?.addEventListener("focusin",te=>{const M=te.target.closest(".dep-project-building-card");M&&(t.activeBuilding=M.querySelector("[data-drill-building]")?.dataset.drillBuilding),$()}),y(),b&&A(b),n?.scrollTo(t.scrollLeft??0,t.scrollTop??0),()=>{n&&(t.scrollLeft=n.scrollLeft,t.scrollTop=n.scrollTop),r.disconnect(),X.disconnect(),e.removeEventListener("load",y,!0)}}function Wo(){return`<div class="dep-spatial-tools" aria-label="画布工具"><button type="button" data-spatial-zoom="reset" aria-label="复位视角">${le("rotate-ccw",16)}</button><i aria-hidden="true"></i><button type="button" data-spatial-zoom="0.2" aria-label="放大">${le("plus",16)}</button><button type="button" data-spatial-zoom="-0.2" aria-label="缩小">${le("minus",16)}</button></div>`}function tl(e){return{spatial:!!(e.createProject&&e.upsertBuilding&&e.upsertFloor&&e.upsertZone),createBuilding:!!e.createBuildingWithFloors,createDevice:!!e.createDeploymentDevice,manageDevice:!!(e.updateDeploymentDevice&&e.deleteDeploymentDevice),lightMarkers:!!(e.addLightMarker&&e.deleteLightMarker),meshRoles:!!e.updateMeshRole,edgeSync:!!e.syncEdgeGateway,deviceParams:!!e.saveDeviceParams,deviceGroups:!!(e.upsertDeviceGroup&&e.deleteDeviceGroup),floorDocs:!!e.attachFloorDoc,manageDocs:!!(e.deleteFloorDoc&&e.updateFloorDocCategory),manageConnections:!!(e.upsertConnection&&e.deleteConnection),restartEdge:!!e.restartEdgeService,stageSnapshot:!!e.saveDeliveryStageSnapshot,signOffDelivery:!!e.signOffDeliveryBatch,rejectDelivery:!!e.rejectDeliveryBatch,deferredFloors:!!e.toggleFloorDeferred}}function Mt(e){return(e instanceof Error?e.message:String(e)).replace(/^\s*(?:400|401|403|404|409|500)\s+[A-Z_]+:\s*/i,"").trim()}const en={project_config:{title:"项目配置",subtitle:"管理项目、楼宇、楼层图和功能区。",granularity:"project"},device_marking:{title:"设备标记",subtitle:"在楼层图上标记设备、灯点和回路，核对安装位置。",granularity:"floor"},device_list:{title:"设备清单",subtitle:"查看当前范围的设备、绑定关系和在线状态。",granularity:"floor"},device_groups:{title:"设备分组",subtitle:"维护端侧蓝牙 Mesh 自治联动组与云端业务分组，支持成员编排与群组试控。",granularity:"floor"},device_network:{title:"设备网络",subtitle:"查看无线蓝牙 Mesh 通信树与业务供能流向，执行网络体检与边缘网关同步。",granularity:"floor"},connections:{title:"系统接入",subtitle:"查看范围内的接入通道、端点和点位映射。",granularity:"floor"},acceptance:{title:"配置进度",subtitle:"核对本期楼层、待处理事项与交付记录。",granularity:"floor"}},Vn={pending:{label:"待测通",cls:"pacom-badge--neutral"},connected:{label:"已连通",cls:"pacom-badge--online"},degraded:{label:"通信降级",cls:"pacom-badge--warning"},disconnected:{label:"已断开",cls:"pacom-badge--critical"}},sn={gateway:"网关 / 适配器",lighting:"照明回路",hvac:"暖通空调",sensor:"环境传感",meter:"智能电表"},Ra={lab:"实验区",office:"办公区",meeting:"会议室",corridor:"走廊 / 公区",utility:"机房 / 后勤",outdoor:"露台 / 活动区"},Gn=[{key:"sensor",label:"智能传感器",category:"sensor",defaultProxy:!0,defaultRelay:!1,hint:"建议每层启用 2–3 个 Proxy，空旷 20–30m 按需开 Relay"},{key:"panel_3",label:"三控开关面板",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"建议关闭 Proxy/Relay 防止广播干扰，自动生成回路灯点"},{key:"driver",label:"调光驱动器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"支持亮度调光，自动生成 1 个回路灯点"},{key:"breaker",label:"智能断路器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"用于非调光照明回路改造"},{key:"adapter",label:"蓝牙适配器",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"Mesh 网络收发中心，默认关闭 Proxy/Relay"},{key:"gateway",label:"边缘网关",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"承载云边同步与本地自治"},{key:"repeater",label:"纯中继器",category:"gateway",defaultProxy:!1,defaultRelay:!0,hint:"混凝土墙 / 拐角弱信号区专用中继，默认开启 Relay"},{key:"hvac",label:"空调内机",category:"hvac",defaultProxy:!1,defaultRelay:!1,hint:"经空调网关有线接入，不加入蓝牙 Mesh"},{key:"meter",label:"智能电表",category:"meter",defaultProxy:!1,defaultRelay:!1,hint:"经 485 / 通讯管理机有线接入"}],Zo=[{key:"lab_std",label:"标准实验层",items:[{suffix:"东侧实验区",category:"lab"},{suffix:"西侧实验区",category:"lab"},{suffix:"核心走廊与管井",category:"corridor"}]},{key:"office_std",label:"标准办公层",items:[{suffix:"开放办公区",category:"office"},{suffix:"会议室",category:"meeting"},{suffix:"公共走廊与茶水区",category:"corridor"}]},{key:"lobby_1f",label:"首层大堂",items:[{suffix:"入口大堂与展厅",category:"corridor"},{suffix:"配电与后勤机房",category:"utility"}]},{key:"roof_plant",label:"屋面设备层",items:[{suffix:"空调主机区",category:"utility"},{suffix:"水泵与排风设备区",category:"utility"}]}],Kn=["bacnet_ip","modbus_tcp","modbus_rtu","knx","mqtt","dali"],al=new Set(["bacnet_ip","modbus_tcp","modbus_rtu","knx"]);function ra(e){return!(e.category==="hvac"||e.category==="meter"||e.category!=="gateway"&&e.hardwareBinding&&al.has(e.hardwareBinding.protocol))}function Go(e){return`mesh-${e.replace(/[^a-z0-9]/gi,"").slice(-4).toLowerCase()||"01"}`}function rn(e,t){return e==="online"?{label:"在线",cls:"pacom-badge--online",dot:"pacom-dot--online"}:e==="degraded"?{label:"信号降级",cls:"pacom-badge--warning",dot:"pacom-dot--warning"}:e==="unknown"||!t?{label:"待入网",cls:"pacom-badge--neutral",dot:"pacom-dot--offline"}:{label:"离线",cls:"pacom-badge--critical",dot:"pacom-dot--critical"}}function xn(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面")||t.includes("屋顶")||t.includes("天面"))return 999;const n=t.match(/(-?\d+)/);if(!n)return 0;const o=Number(n[1]);return t.startsWith("B")||t.includes("地下")||t.includes("负")?-Math.abs(o):o}const wo={一:1,二:2,三:3,四:4,五:5,六:6,七:7,八:8,九:9,十:10,十一:11,十二:12,十三:13,十四:14,十五:15,十六:16,十七:17,十八:18,十九:19,二十:20,二十一:21,二十二:22,二十三:23,二十四:24,二十五:25},Yn={mesh_auto:["灯光联动组（传感-面板）","调光器群控组"],cloud_biz:["空调业务组","行政 / 标牌管控组","跨区综合管控组"]},nl=["竣工图纸","回路图纸","点位清单","设备手册","调试记录","其他资料"];function ol(e){const t=e.toLowerCase();return t.endsWith(".xlsx")||t.endsWith(".xls")||t.endsWith(".csv")?"点位清单":t.endsWith(".doc")||t.endsWith(".docx")?"设备手册":t.endsWith(".dwg")||t.endsWith(".dxf")||t.endsWith(".png")||t.endsWith(".jpg")||t.endsWith(".jpeg")||t.endsWith(".webp")?"竣工图纸":t.endsWith(".pdf")?t.includes("手册")||t.includes("维保")?"设备手册":t.includes("回路")?"回路图纸":"竣工图纸":"其他资料"}function ba(e){const n=e.trim().replace(/\.[a-z0-9]{1,6}$/i,""),o=n.toUpperCase();if(/(?:^|[^A-Z0-9])(RF|ROOF)(?:[^A-Z0-9]|$)/.test(o)||/屋面|屋顶|天面/.test(n))return"RF";const l=o.match(/(?:^|[^A-Z0-9])B0*(\d+)F?(?:[^A-Z0-9]|$)/);if(l)return`B${Number(l[1])}`;const d=n.match(/(?:地下|负)(0*\d+|[一二三四五六七八九十]+)(?:层|楼)?/);if(d){const f=/^\d+$/.test(d[1])?Number(d[1]):wo[d[1]];if(f)return`B${f}`}if(/首层|一层/.test(n))return"1F";const c=o.match(/(?:^|[^A-Z0-9])0*(\d+)F(?:[^A-Z0-9]|$)/);if(c)return`${Number(c[1])}F`;const p=o.match(/(?:^|[^A-Z0-9])F0*(\d+)(?:[^A-Z0-9]|$)/);if(p)return`${Number(p[1])}F`;const m=n.match(/(0*\d+|[一二三四五六七八九十]+)(?:层|楼)/);if(m){const f=/^\d+$/.test(m[1])?Number(m[1]):wo[m[1]];if(f)return`${f}F`}return null}function Ko(e){return new Promise((t,n)=>{const o=new FileReader;o.onload=()=>typeof o.result=="string"?t(o.result):n(new Error("无法读取图片内容")),o.onerror=()=>n(new Error(`读取文件「${e.name}」失败`)),o.readAsDataURL(e)})}async function Ba(e,t=1600,n=.82){if(!e.size||e.type&&!e.type.startsWith("image/"))throw new Error("请选择有效的楼层图或图片文件");const o=await Ko(e);return typeof document>"u"?o:new Promise((l,d)=>{const c=new Image;c.onload=()=>{if(!c.naturalWidth||!c.naturalHeight){d(new Error("图片无法解码，请重新选择文件"));return}if(e.size<140*1024){l(o);return}try{const p=Math.min(1,t/Math.max(c.naturalWidth||1,c.naturalHeight||1)),m=Math.max(1,Math.round(c.naturalWidth*p)),f=Math.max(1,Math.round(c.naturalHeight*p)),b=document.createElement("canvas");b.width=m,b.height=f;const g=b.getContext("2d");if(!g){l(o);return}g.drawImage(c,0,0,m,f);const $=b.toDataURL("image/webp",n);l($.length>0&&$.length<o.length?$:o)}catch{l(o)}},c.onerror=()=>d(new Error("图片无法解码，请移除后重新选择文件")),c.src=o})}function xo(e){const t=e.name.match(/\b((?:FCU|VAV|AHU|PAU|GW|AP|SW|DM)-\d+)\b/i);if(t?.[1])return t[1].toUpperCase();const n=e.name.replace(/^[A-Z]?\d+F\s*|[A-Z]?RF\s*|[A-Z]?B\d+\s*/i,"").trim()||e.name.trim();return n.length>9?`${n.slice(0,8)}…`:n}function Yo(e,t,n){return e.status!=="frozen"?!1:!e.deviceCount||e.verifiedCount!==e.deviceCount||!t?!0:t.snapshotSource==="legacy_missing"||!t.configSignature||!t.fttPassedAt||!$s(t.devices,e.deviceCount,n)}function sl(e,t){if(t.status!=="frozen")return!1;if(e.buildingDeliveries.some(d=>d.floorId===t.floorId&&d.id!==t.id&&d.status!=="draft"&&d.frozenAt>t.frozenAt)||e.planChangeAlerts[t.floorId]||e.edgeSyncByFloor[t.floorId]?.dirty)return!0;const o=e.deliverySnapshotMetaMap[t.id],l=e.floorCurrentSignatures[t.floorId];return!!(o&&o.snapshotSource!=="legacy_missing"&&l&&o.configSignature!==l)}function ao(e,t){const n=e.floorCurrentSignatures[t];if(!n||e.planChangeAlerts[t]||e.edgeSyncByFloor[t]?.dirty)return null;for(const o of e.buildingDeliveries){if(o.floorId!==t||o.status==="draft")continue;const l=e.deliverySnapshotMetaMap[o.id];if(l&&l.snapshotSource!=="legacy_missing"&&l.devices.length>0&&l.configSignature===n&&(o.status==="delivered"||!Yo(o,l,e.isDemoMode?"demo":"live")))return{batch:o,status:o.status==="delivered"?"delivered":"frozen"}}return null}function _a(e,t,n){const o=n??e.deliverySnapshotMetaMap[t.id]??null,l=sl(e,t),d=!l&&Yo(t,o,e.isDemoMode?"demo":"live"),c=t.status==="draft"&&!!(o?.rejectedAt||o?.rejectReason),p=ao(e,t.floorId),m=p?.batch.versionTag??"—";return t.status==="delivered"?{actionLabel:"已交付",badgeLabel:"已交付",badgeCls:"pacom-badge--online",validityLabel:p?.batch.id===t.id?"当前有效（已签收交付）":"历史已交付（后续已有新变更）",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:m}:t.status==="draft"?{actionLabel:c?"已退回整改":"阶段留档",badgeLabel:c?"已退回":"阶段留档",badgeCls:c?"pacom-badge--critical":"pacom-badge--warning",validityLabel:c?"已退回整改（不可签收）":"施工过程留档（不可签收）",superseded:!1,missingEvidence:!1,isRejected:c,canSignOff:!1,latestEffectiveVersion:m}:l?{actionLabel:"已冻结",badgeLabel:"已过期",badgeCls:"pacom-badge--neutral",validityLabel:"已过期（现场已变更或被新版替代）",superseded:!0,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:m}:d?{actionLabel:"已冻结",badgeLabel:"缺证据",badgeCls:"pacom-badge--warning",validityLabel:"缺原始证据或核验不完整（仅限查阅）",superseded:!1,missingEvidence:!0,isRejected:!1,canSignOff:!1,latestEffectiveVersion:m}:{actionLabel:"已冻结",badgeLabel:"待签收",badgeCls:"pacom-badge--accent",validityLabel:"当前有效（待接收方签收）",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!!(o?.configSignature&&e.floorCurrentSignatures[t.floorId]===o.configSignature&&e.session.scope.canReceiveDelivery&&e.session.scope.allowedFloorIds.includes(t.floorId)&&!e.deferredFloorIds.has(t.floorId)),latestEffectiveVersion:m}}function Xo(e,t,n){const o=n??Oa(e,t);if(o.deviceLoadState==="forbidden")return{label:"无权查看",cls:"pacom-badge--warning",currentVersionTag:"",curDelivery:null};if(o.deviceLoadState==="error")return{label:"读取失败",cls:"pacom-badge--critical",currentVersionTag:"",curDelivery:null};const l=e.buildingDevicesByFloor.get(t)??(t===e.activeFloorId?e.floorDevices:[]),d=o.deferred?null:ao(e,t),c=o.deferred?"本期不纳入":d?.status==="delivered"?"已交付":d?.status==="frozen"?"待签收":o.readyForFormalFreeze?"可正式冻结":o.planAlert?"换图待核对":l.length>0?!o.fttRecord&&!o.syncDirty&&o.placedCount===l.length&&o.boundVerifiedCount===l.length&&o.onlineCount===l.length?"待执行自检":"实施中":"待配置",p=o.deferred?"pacom-badge--neutral":d?.status==="delivered"||o.readyForFormalFreeze?"pacom-badge--online":d?.status==="frozen"?"pacom-badge--accent":l.length>0?"pacom-badge--warning":"pacom-badge--neutral";return{label:c,cls:p,currentVersionTag:d?.batch.versionTag??"",curDelivery:d}}function Oa(e,t){const n=e.tree.floors.find(X=>X.id===t),o=e.floorDeviceLoadState?.[t],l=o?.state??"loaded",d=o?.message,c=l==="loaded"?e.buildingDevicesByFloor.get(t)??(t===e.activeFloorId?e.floorDevices:[]):[],p=e.deferredFloorIds.has(t),m=!!n?.plan,f=c.filter(X=>!!X.planPoint).length,b=c.filter(X=>X.physicalInstalled&&!!X.hardwareBinding).length,g=c.filter(X=>X.connectivity==="online").length,$=e.edgeSyncByFloor[t]??(t===e.activeFloorId?e.edgeSync:void 0),y=!$||$.dirty||!$.lastSyncedAt,A=e.planChangeAlerts[t]??null,x=xa(n),w=!y&&!A&&!x?e.floorFttRecords[t]??null:null,r=[];return p||(l==="forbidden"?r.push(d||"无权查看本层设备（403）"):l==="error"?r.push(d||"设备列表加载失败"):(m||r.push("待上传平面底图"),c.length===0&&r.push("本层尚无登记设备"),c.length>0&&f<c.length&&r.push(`未标记 ${c.length-f} 台`),c.length>0&&b<c.length&&r.push(`待绑定或复核 ${c.length-b} 台`),c.length>0&&g<c.length&&r.push(`待入网或离线 ${c.length-g} 台`),y&&r.push("待同步边缘配置"),A&&r.push("换图后待核对点位"),x&&r.push("管理边界待复核"),n&&e.tree.zones.some(X=>X.floorId===t&&Na(X,n))&&r.push("功能区轮廓待复核"),c.length>0&&!w&&r.push("尚未通过全层自检（FTT）"))),{hasPlan:m,deviceLoadState:l,deviceLoadError:d,deviceCount:c.length,placedCount:f,boundVerifiedCount:b,onlineCount:g,syncDirty:y,planAlert:A,fttRecord:w,deferred:p,blockers:r,readyForFormalFreeze:!p&&l==="loaded"&&c.length>0&&r.length===0}}function ll(e,t){return(e.pointMappings??[]).map(n=>{const o=t.find(c=>c.id===n.deviceId&&c.projectId===e.projectId&&(!e.floorId||c.floorId===e.floorId)),l=o?.telemetry[n.pointKey],d=!!l&&l.value!=null&&Number.isFinite(Date.parse(l.collectedAt));return{deviceId:o?.id??"",deviceName:o?.name??"设备资料不可用",pointName:l?.label??n.pointKey,value:d?`${l.value}${l.unit?" "+l.unit:""}`:"暂无采样",interval:"",lastSeen:d?l.collectedAt:"",quality:d?l.stale?"delayed":"online":"unknown"}})}function Cn(e,t){if(e.managedFloorMode==="selected")return[];const n=new Set(t.map(l=>ba(l.name)??l.name.toUpperCase())),o=[];for(let l=1;l<=e.aboveFloors;l+=1){const d=`${l}F`;n.has(d)||o.push({kind:"above",level:l,name:d})}for(let l=1;l<=e.belowFloors;l+=1){const d=`B${l}`;n.has(d)||o.push({kind:"below",level:-l,name:d})}return e.hasRoof&&!n.has("RF")&&o.push({kind:"roof",level:99,name:"RF"}),o}function wa(e,t){return`<button type="button" class="dep-info-btn" data-dep-info="${a(t)}" aria-label="${a(e)}" aria-expanded="false">${le("info",14)}</button>`}function Ia(e,t,n="layers"){return`
    <div class="dep-empty-card dep-first-project">
      <div class="dep-empty-icon">${le(n,20)}</div>
      <strong class="dep-empty-title">${e?"尚无项目":"暂无可访问的项目"}</strong>
      <span class="pacom-row-sub">${e?"一个项目可以管理园区、整栋楼宇或指定楼层。":"请联系机构管理员开通项目访问权限。"}</span>
      ${e&&t?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-new-proj="1">新建项目</button>':""}
    </div>`}function Jo(e,t=e.floorDevices){if(!t.length)return'<p class="pacom-empty-state">当前范围没有匹配设备</p>';const n=new Map(e.floorDevices.map(d=>[d.id,d])),o=new Set(t.map(d=>d.category==="gateway"?d.id:d.hardwareBinding?.gatewayId??"")),l=d=>{const c=rn(d.connectivity,!!d.hardwareBinding),p=d.hardwareBinding,m=[e.tree.projects.find(f=>f.id===d.projectId)?.name,e.tree.buildings.find(f=>f.id===d.buildingId)?.name,e.tree.floors.find(f=>f.id===d.floorId)?.name].filter(Boolean).join(" / ");return`<button type="button" class="dep-graph-node" data-topo-jump="${a(d.id)}"><strong>${a(d.name)}</strong>${d.category==="gateway"?`<small>${a(m)}</small>`:""}<span>${a(e.getZoneLabel(d.logicalZoneId))} · ${a(c.label)}</span><small>${a(p?[p.protocol.toUpperCase(),p.networkAddress,p.portOrChannel].filter(Boolean).join(" / "):"待绑定")}</small></button>`};return`<div class="dep-binding-graph" aria-label="当前设备硬件绑定">${[...o].map(d=>{const c=n.get(d),p=t.filter(m=>m.category!=="gateway"&&(m.hardwareBinding?.gatewayId??"")===d);return`<div class="dep-graph-branch"><div class="dep-graph-root">${c?l(c):'<span class="dep-unknown-node">上游网关待登记</span>'}</div><ul class="dep-graph-targets">${p.map(m=>`<li data-binding-to="${a(m.id)}" class="${m.connectivity==="offline"?"is-offline":""}">${l(m)}</li>`).join("")}</ul></div>`}).join("")}</div>`}function qn(e,t,n,o){return`<div class="dep-review-switch" role="group" aria-label="${a(e)}">${n.map(([l,d])=>`<button type="button" data-${t}="${a(l)}" aria-pressed="${l===o}">${a(d)}</button>`).join("")}</div>`}function So(e,t,n){return e?t?"":`disabled title="${a(n)}"`:'disabled title="当前角色为只读权限"'}function il(e){const{tree:t,canEdit:n,caps:o,viewScope:l}=e;if(!t.projects.length)return Ia(n,o.spatial,"plug");const d=e.connections.filter(L=>e.session.scope.allowedProjectIds.includes(L.projectId)&&(!L.buildingId||e.session.scope.allowedBuildingIds.includes(L.buildingId))&&(!L.floorId||e.session.scope.allowedFloorIds.includes(L.floorId))&&(l.level==="all-projects"||L.projectId===l.projectId&&(l.level==="project"||L.buildingId===l.buildingId&&(l.level!=="floor"||L.floorId===l.floorId)))),c=L=>[t.projects.find(ie=>ie.id===L.projectId)?.name,t.buildings.find(ie=>ie.id===L.buildingId)?.name,t.floors.find(ie=>ie.id===L.floorId)?.name].filter(Boolean).join(" / "),p=L=>a(Gs(L,l.level==="floor"?t.floors.find(ie=>ie.id===L.floorId)?.name:void 0)),m=e.connSearch.trim().toLowerCase(),f=d.filter(L=>(e.connStatusFilter==="all"||e.connStatusFilter===L.status)&&[L.name,L.protocol,L.endpoint,c(L)].some(ie=>ie.toLowerCase().includes(m))),b=d.find(L=>L.status!=="connected"),g=f.find(L=>L.id===e.expandedConnId),$=[...e.buildingDevicesByFloor.values()].flat(),y=So(n,o.manageConnections,"接入服务尚未提供编辑能力"),A=So(n,e.canDiagnose,"诊断服务尚未接通"),x=L=>{const ie=ll(L,$);return ie.length?ie.map(de=>`<div class="pacom-setting-row"><div><strong>${a(de.pointName)}</strong><div>${a(de.deviceName)} · ${a(de.value)} · ${a(de.lastSeen||"暂无采样时间")}${de.quality==="delayed"?" · 过期":""}</div></div>${de.deviceId?`<button class="pacom-btn" data-conn-jump-dev="${a(de.deviceId)}" data-conn-jump-floor="${a($.find(Le=>Le.id===de.deviceId)?.floorId??"")}">定位设备</button>`:""}</div>`).join(""):'<p class="pacom-row-sub">尚无点位映射</p>'},w=L=>`<div class="dep-conn-ops"><button type="button" class="pacom-btn" data-ping-conn="${a(L.id)}" ${A}>测通</button><button class="pacom-btn" data-toggle-conn-row-menu="${a(L.id)}" aria-label="更多通道操作" aria-expanded="${e.connMenuOpenId===L.id}">更多</button>${e.connMenuOpenId===L.id?`<div class="dep-conn-actions"><button class="pacom-btn" data-copy-endpoint="${a(L.id)}" data-endpoint-val="${a(L.endpoint)}">复制端点</button><button class="pacom-btn" data-edit-conn="${a(L.id)}" ${y}>编辑</button><button class="pacom-btn" data-del-conn="${a(L.id)}" ${y}>删除</button></div>`:""}</div>`,r=L=>`<span class="pacom-badge ${Vn[L.status]?.cls}">${Vn[L.status]?.label??"未知"}</span>`,X=L=>d.reduce((ie,de)=>ie+de[L],0),te=`<div class="pacom-table-wrap dep-conn-table-wrap"><table class="pacom-table"><thead><tr><th>通道</th><th>协议</th><th>端点</th><th>登记点数</th><th>状态</th><th>操作</th></tr></thead><tbody>${f.map(L=>`<tr><td><strong>${p(L)}</strong>${l.level!=="floor"?`<small>${a(c(L))}</small>`:""}</td><td>${a(L.protocol.toUpperCase())}</td><td>${a(L.endpoint)}</td><td>${L.collectedPoints} 采集 / ${L.calculatedPoints} 计算</td><td>${r(L)}</td><td><button class="pacom-btn" data-expand-conn="${a(L.id)}" aria-expanded="${g?.id===L.id}">点位</button>${w(L)}</td></tr>${g?.id===L.id?`<tr class="pacom-table-detail-row"><td colspan="6">${x(L)}</td></tr>`:""}`).join("")}</tbody></table></div>`,M=`<div class="dep-review-split"><div class="dep-connection-graph">${f.map(L=>{const ie=$.find(de=>de.id===L.gatewayId);return`<div class="dep-channel-path" data-channel="${a(L.id)}" data-state="${a(L.status)}"><span class="dep-graph-node ${ie?"":"is-unknown"}">${a(ie?.name??"网关映射待建立")}</span><i></i><button class="dep-graph-node" data-select-topo-conn="${a(L.id)}" aria-pressed="${g?.id===L.id}"><strong>${p(L)}</strong><small>${a(L.protocol.toUpperCase())} · ${a(L.endpoint)}</small>${r(L)}</button><i></i><span class="dep-graph-node ${L.pointMappings?.length?"":"is-unknown"}">${L.pointMappings?.length?`已映射 ${L.pointMappings.length} 个点位`:"点位映射待建立"}</span></div>`}).join("")}</div>${g?`<aside class="dep-review-detail"><button class="pacom-btn dep-close-detail" data-expand-conn="${a(g.id)}" aria-label="关闭通道详情">×</button><h3>${p(g)}</h3><p>${a(c(g))}</p><p>端点　${a(g.endpoint)}</p><p>最近心跳　${a(g.lastHeartbeatAt||"暂无记录")}</p>${x(g)}${w(g)}${n?"":"<p>只读权限，可查看通道和点位。</p>"}</aside>`:""}</div>`;return`<div class="dep-summary-strip"><span>通道连通 <b>${d.filter(L=>L.status==="connected").length} / ${d.length}</b></span><span>登记采集点 <b>${X("collectedPoints")}</b></span><span>登记计算点 <b>${X("calculatedPoints")}</b></span></div>
    ${b?`<div class="dep-issue-line">${d.filter(L=>L.status!=="connected").length} 条连接需检查 <button class="pacom-btn" data-inspect-connection="${a(b.id)}">查看异常连接</button></div>`:""}
    <div class="dep-review-toolbar">${qn("接入视图","conn-view",[["list","清单"],["topology","拓扑"]],e.connViewMode)}<input class="pacom-input" type="search" data-conn-search placeholder="搜索通道或端点" aria-label="搜索通道或端点" value="${a(e.connSearch)}"><select class="pacom-select" data-conn-status-filter aria-label="通道状态">${["all","connected","degraded","disconnected","pending"].map(L=>`<option value="${L}" ${e.connStatusFilter===L?"selected":""}>${Vn[L]?.label??"全部状态"}</option>`).join("")}</select></div>
    ${f.length?e.connViewMode==="list"?te:M:'<div class="pacom-empty-state">当前范围没有匹配通道</div>'}`}function ha(e){const t=e.viewScope;return An(e.tree,t).flatMap(o=>e.sortedBuildingFloors(o.id).slice().reverse()).filter(o=>e.session.scope.allowedFloorIds.includes(o.id)&&(t.level!=="floor"||o.id===t.floorId))}function Io(e){const t=e.viewScope;return t.level==="all-projects"?"全部授权项目":[e.tree.projects.find(n=>n.id===t.projectId)?.name,t.level!=="project"&&e.tree.buildings.find(n=>n.id===t.buildingId)?.name,t.level==="floor"&&e.tree.floors.find(n=>n.id===t.floorId)?.name].filter(Boolean).join(" / ")}function rl(e){const{tree:t,canEdit:n,caps:o}=e;if(t.projects.length===0)return Ia(n,o.spatial,"clipboard-check");const l=ha(e),d=k=>ia(t,k,e.viewScope.level==="all-projects"),c=e.buildingDeliveries.filter(k=>l.some(S=>S.id===k.floorId)),p=new Map(l.map(k=>[k.id,Oa(e,k.id)])),m=l.filter(k=>!p.get(k.id)?.deferred),f=l.length-m.length,b=m.filter(k=>!!k.plan).length,g=m.filter(k=>p.get(k.id)?.deviceLoadState==="loaded"),$=m.length-g.length,y=g.flatMap(k=>e.buildingDevicesByFloor.get(k.id)??[]),A=y.filter(k=>!!k.planPoint).length,x=y.filter(k=>k.connectivity==="online").length,w=y.filter(k=>k.physicalInstalled&&!!k.hardwareBinding).length,r=g.filter(k=>p.get(k.id)?.deviceCount),X=r.filter(k=>e.edgeSyncByFloor[k.id]?.lastSyncedAt&&!e.edgeSyncByFloor[k.id]?.dirty).length,te=r.filter(k=>!!p.get(k.id)?.fttRecord).length,M=g.filter(k=>!p.get(k.id)?.deviceCount),L=`${r.length} 层已有登记设备 · ${M.length} 层待登记`,ie=$?[g.length?`已读 ${g.length} 层中，${L}`:"设备登记状态待核实",`${$} 层读取失败/无权`].join(" · "):L,de=new Map(l.map(k=>[k.id,Xo(e,k.id,p.get(k.id))])),Le=m.filter(k=>de.get(k.id)?.curDelivery?.status==="delivered").length,ae=m.filter(k=>de.get(k.id)?.curDelivery?.status==="frozen").length,ke=m.filter(k=>p.get(k.id)?.readyForFormalFreeze&&!de.get(k.id)?.curDelivery).length,ve=[];ke>0&&ve.push(`待冻结 ${ke} 层`),ae>0&&ve.push(`待签收 ${ae} 层`),Le>0&&ve.push(`已交付 ${Le} 层`);const Ie=e.acceptanceFilter,Me=Ie==="active"?r:Ie==="pending"?M:l,qe=[["底图",b,m.length,"层"],["设备标记",A,y.length,"台"],["现场核验",w,y.length,"台"],["设备在线",x,y.length,"台"],["边缘同步",X,r.length,"层"],["全层自检",te,r.length,"层"],["签收交付",Le,m.length,"层"]],je=r.flatMap(k=>(e.buildingDevicesByFloor.get(k.id)??[]).flatMap(S=>{const _=S.planPoint?!S.hardwareBinding||!S.physicalInstalled?"待绑定或复核":S.connectivity!=="online"?"待恢复连接":"":"待标记";return _?[{floor:k,device:S,problem:_}]:[]})),Ge=r.find(k=>!de.get(k.id)?.curDelivery)??r.find(k=>de.get(k.id)?.curDelivery?.status==="frozen")??m[0],$e=()=>{if(!Ge)return"";const k=a(Ge.id),S=(Ve,De)=>`<div class="dep-issue-line"><span>下一步 · ${a(d(Ge.id))}</span><button class="pacom-btn pacom-btn--primary" ${De}>${a(Ve)}</button></div>`,_=p.get(Ge.id),ee=de.get(Ge.id)?.curDelivery;if(_.deviceLoadState!=="loaded")return _.deviceLoadState==="forbidden"?'<p class="pacom-row-sub">当前账号无权读取设备，请联系项目管理员。</p>':S("重新读取设备",'data-refresh-dep="1"');if(ee?.status==="delivered")return"";if(ee)return S("查看交付快照",`data-open-snapshot="${a(ee.batch.id)}"`);if(!n)return"";if(!_.hasPlan||_.blockers.some(Ve=>Ve.includes("边界")||Ve.includes("轮廓")))return S("查看楼层配置",`data-matrix-nav="project_config" data-matrix-floor="${k}"`);if(_.planAlert)return S("核对换图点位",`data-matrix-nav="device_marking" data-matrix-floor="${k}"`);const xe=je.find(Ve=>Ve.floor.id===Ge.id);return xe?S(`处理 ${xe.device.name}`,`data-matrix-nav="device_marking" data-matrix-floor="${k}" data-matrix-device="${a(xe.device.id)}"`):_.deviceCount?_.syncDirty?S("检查边缘同步",`data-matrix-nav="device_network" data-matrix-floor="${k}"`):!_.fttRecord&&e.canDiagnose?S("执行全层自检",`data-floor-ftt="${k}"`):_.readyForFormalFreeze?S("冻结本层基线",`data-open-freeze-floor="${k}"`):"":S("登记设备",`data-matrix-nav="device_marking" data-matrix-floor="${k}"`)},ue=e.batchFttResult&&l.some(k=>k.id===e.batchFttResult?.floorId)&&!e.planChangeAlerts[e.batchFttResult.floorId]&&!e.edgeSyncByFloor[e.batchFttResult.floorId]?.dirty&&(e.batchFttResult.failed>0||e.floorFttRecords[e.batchFttResult.floorId])?e.batchFttResult:null;return`
    <div class="dep-review-toolbar"><span class="dep-range-summary">${new Set(l.map(k=>k.buildingId)).size} 栋楼宇 · ${l.length} 个楼层</span>${qn("配置进度视图","progress-view",[["checks","配置进度"],["history","交付与签收"]],e.progressView)}</div>
    ${e.progressView==="checks"?`
    <div class="dep-progress-card"><h3>本期部署进度</h3><p class="pacom-row-sub">本期纳入 ${m.length} 层 · 暂缓 ${f} 层 · ${ie}</p>
    <div class="dep-progress-steps">${qe.map(([k,S,_,ee])=>{const xe=$>0&&k!=="底图",Ve=xe?g.length&&_&&k!=="签收交付"?`已读 ${S} / ${_} ${ee} · 部分楼层未读取`:"数据未读全":_?`${S} / ${_} ${ee}`:"不适用";return`<div><span>${k}</span><strong>${Ve}</strong>${_&&!xe?`<progress aria-label="${k}" value="${S}" max="${_}"></progress>`:""}</div>`}).join("")}</div>
    </div>
    ${e.viewScope.level==="floor"?$e():""}
    ${je.length?`<section class="dep-section-card"><h3>待处理设备 <span class="pacom-row-sub">${je.length} 台</span></h3>${je.map(({floor:k,device:S,problem:_})=>`<button class="dep-blocker-row" data-matrix-nav="device_marking" data-matrix-floor="${a(k.id)}" data-matrix-device="${a(S.id)}"><strong>${a(S.name)}</strong><span>${a(d(k.id))} · ${_}</span>${le("chevron-right",14)}</button>`).join("")}</section>`:""}
    ${ue?`<div class="pacom-banner ${ue.failed===0?"pacom-banner--ok":"pacom-banner--critical"}">
            <div class="pacom-banner-text">
              <span class="pacom-banner-title">最近全层自检（${e.isDemoMode?"演示模拟回读":"FTT"} ｜ ${a(ue.floorName)} ｜ ${ue.ranAt}）</span>
              <span class="pacom-banner-sub">通过 ${ue.passed}/${ue.total} 台${ue.failedNames.length?` ｜ 异常：${a(ue.failedNames.join("、"))}`:e.isDemoMode?" ｜ 演示环境验证通过，允许正式冻结":" ｜ 已完成状态回读与安全复位"}</span>
            </div>
            <button type="button" class="pacom-drawer-close" data-dismiss-ftt="1" aria-label="关闭自检提示">${le("x",14)}</button>
          </div>`:""}

    <section class="pacom-section">
      <div class="pacom-section-head">
        <div>
          <h2 class="pacom-section-title">楼层部署明细</h2>
          <span class="pacom-row-sub">${ve.length>0?`当前验收进展：${ve.join(" ｜ ")} ｜ `:""}选择楼层对应工序可继续配置。</span>
        </div>
        <div class="pacom-tabs" role="tablist" aria-label="验收楼层筛选">
          ${[["all","全部楼层",l.length],["active","已登记设备",r.length],["pending","待登记设备",M.length]].map(([k,S,_])=>{const ee=k==="all"||!$?_:g.length?`已读 ${_}`:"待核实";return`<button type="button" class="pacom-tab" role="tab" aria-selected="${Ie===k}" id="dep-accept-tab-${k}" aria-controls="dep-accept-floor-panel" data-acc-filter="${k}">${S} ${ee}</button>`}).join("")}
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
                  ${Me.length===0?`<tr><td colspan="7"><div class="pacom-empty-state" style="padding:32px 16px;">${$&&Ie!=="all"?"<strong>已读范围内暂无匹配楼层</strong><span>切换至全部楼层可查看尚未核实的记录。</span>":"<strong>当前筛选无楼层</strong><span>可切换至全部楼层，或在项目配置中添加楼宇和楼层。</span>"}</div></td></tr>`:Me.map(k=>{const S=e.buildingDevicesByFloor.get(k.id)??[],_=t.zones.filter(me=>me.floorId===k.id),ee=p.get(k.id),xe=S.some(me=>me.connectivity!=="online"&&!ra(me)),Ve=xe?"device_list":"device_network",De=de.get(k.id),Z=De.curDelivery,oe=e.buildingDeliveries.find(me=>me.floorId===k.id&&me.status!=="draft"),V=De.label,T=De.cls,U=o.deferredFloors&&!Z;return`
                              <tr style="${ee.deferred?"opacity:0.65;":""}">
                                <td>
                                  <div class="dep-matrix-floor-head">
                                    <strong>${a(d(k.id))}</strong>
                                    <span class="pacom-row-sub">${k.areaSqm?`${k.areaSqm} m²`:"待补面积"}</span>
                                  </div>
                                  ${De.currentVersionTag?`<div class="pacom-row-sub dep-nowrap">${a(De.currentVersionTag)}</div>`:oe?`<div class="pacom-row-sub dep-nowrap">历史 ${a(oe.versionTag)}</div>`:""}
                                </td>
                                <td>
                                  <button type="button" class="dep-matrix-btn" data-matrix-nav="project_config" data-matrix-floor="${a(k.id)}">
                                    <span class="pacom-dot ${ee.planAlert?"pacom-dot--warning":ee.hasPlan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                    <span>${ee.planAlert?"换图待核对":ee.hasPlan?`已传图 ｜ ${_.length} 区`:"待传底图"}</span>
                                  </button>
                                </td>
                                <td>
                                  ${ee.deviceLoadState!=="loaded"?`<span class="pacom-row-sub" style="color:var(--pacom-status-critical);">${ee.deviceLoadState==="forbidden"?"无权查看":"读取失败"}</span>`:`<button type="button" class="dep-matrix-btn" data-matrix-nav="device_marking" data-matrix-floor="${a(k.id)}">
                                        <span class="pacom-dot ${S.length>0&&ee.placedCount===S.length&&!ee.planAlert?"pacom-dot--online":S.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${S.length>0?`${ee.placedCount}/${S.length}`:n?"登记设备":"暂无设备"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  ${ee.deviceLoadState!=="loaded"?'<span class="pacom-row-sub">—</span>':`<button type="button" class="dep-matrix-btn" ${S.length?"":"disabled"} data-matrix-nav="${Ve}" data-matrix-floor="${a(k.id)}" ${xe?'data-matrix-offline="1"':""}>
                                        <span class="pacom-dot ${S.length>0&&ee.onlineCount===S.length?"pacom-dot--online":S.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${S.length>0?`${ee.onlineCount}/${S.length}`:"—"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  ${ee.deviceLoadState!=="loaded"?'<span class="pacom-row-sub">—</span>':`<button type="button" class="dep-matrix-btn" ${S.length?"":"disabled"} data-matrix-nav="device_list" data-matrix-floor="${a(k.id)}">
                                        <span class="pacom-dot ${S.length>0&&ee.boundVerifiedCount===S.length?"pacom-dot--online":S.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${S.length>0?`${ee.boundVerifiedCount}/${S.length}`:"—"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  <span class="pacom-badge ${T}" title="${a(ee.blockers.join("；"))}">${V}</span>
                                </td>
                                <td>
                                  <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                    ${U?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-toggle-defer-floor="${a(k.id)}" data-defer-next="${ee.deferred?"0":"1"}" ${n?"":'disabled title="当前角色为只读权限"'}>${ee.deferred?"恢复纳入":"暂缓本期"}</button>`:""}
                                    ${!ee.deferred&&S.length>0?`
                                        <button type="button" class="pacom-btn pacom-btn--sm" data-floor-ftt="${a(k.id)}" ${!n||!e.canDiagnose||ee.blockers.some(me=>!me.includes("FTT"))?`disabled title="${a(ee.blockers.filter(me=>!me.includes("FTT")).join("、")||"当前无法执行自检")}"`:""}>自检</button>
                                        ${Z?.status==="delivered"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${a(Z.batch.id)}">查看交付</button>`:Z?.status==="frozen"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${a(Z.batch.id)}">${_a(e,Z.batch).canSignOff&&o.signOffDelivery?"去签收":"查看快照"}</button>`:`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-freeze-floor="${a(k.id)}" ${n?"":'disabled title="当前角色为只读权限"'}>${ee.readyForFormalFreeze?"冻结":"留档"}</button>`}`:""}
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
          ${wa("冻结、留档与签收说明","存在待补项时仅可保存「阶段留档」；本期楼层完成底图、点位、绑定、连通、同步及逐台自检后可生成「已冻结」正式基线；正式基线可查看逐设备不可变快照并由接收方执行「签收交付（已交付）」。")}
        </h2>
        <span class="pacom-row-sub">当前范围 ${c.length} 条记录</span>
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
              ${c.length===0?'<tr><td colspan="6"><div class="pacom-empty-state" style="padding:28px 16px;"><strong>当前范围暂无交付冻结或阶段留档记录</strong><span>完成设备核验与全层自检后，可从配置进度冻结当前楼层。</span></div></td></tr>':c.map(k=>{const S=d(k.floorId),_=_a(e,k),ee=e.deliverySnapshotMetaMap[k.id];return`
                          <tr style="${_.superseded?"opacity:0.72;":""}">
                            <td>
                              <div style="font-weight:450;">${a(k.versionTag)}</div>

                            </td>
                            <td>${a(S)}</td>
                            <td><strong>${k.verifiedCount}</strong> / ${k.deviceCount} 台</td>
                            <td>
                              <div>${a(k.frozenBy)}${_.isRejected&&ee?.rejectedBy?` → ${a(ee.rejectedBy)}退回`:""}</div>
                              <div class="pacom-row-sub">${a(k.note??"—")}</div>
                            </td>
                            <td><span class="pacom-badge ${_.badgeCls}">${_.badgeLabel}</span><div class="pacom-row-sub">${_.actionLabel} · ${a(_.validityLabel)}</div>${k.status==="frozen"&&(_.missingEvidence||_.superseded)?"<strong>历史冻结 · 当前不可签收</strong>":""}</td>
                            <td>
                              <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                ${_.canSignOff&&o.signOffDelivery?`<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" data-open-snapshot="${a(k.id)}">去签收</button>`:`<button type="button" class="pacom-btn pacom-btn--sm" data-open-snapshot="${a(k.id)}">${k.status==="delivered"?"查看交付":"查看快照"}</button>`}
                              </div>
                            </td>
                          </tr>`}).join("")}
            </tbody>
          </table>
        </div>
      </div>
    </section>`}
  `}function ko(e,t){if(!(t instanceof HTMLElement)||!e.contains(t))return;const n=[...t.attributes].find(l=>l.name==="name"||l.name.startsWith("data-"))??[...t.attributes].find(l=>["id","aria-label","type"].includes(l.name));if(!n)return;const o=`${t.localName}[${CSS.escape(n.name)}="${CSS.escape(n.value)}"]`;return{selector:o,index:[...e.querySelectorAll(o)].indexOf(t)}}function Hn(e,t){const n=t&&e.querySelectorAll(t.selector)[t.index];return!n||n.matches(":disabled")||!n.getClientRects().length?!1:(n.focus({preventScroll:!0}),n===document.activeElement)}const cl='button[role="tab"]:not(:disabled)';function dl(e){for(const t of e.querySelectorAll('[role="tablist"]')){const n=[...t.querySelectorAll(cl)],o=d=>n.forEach(c=>{c.tabIndex=c===d?0:-1}),l=n.find(d=>d.getAttribute("aria-selected")==="true")??n[0];o(l),t.addEventListener("focusout",d=>{(!(d.relatedTarget instanceof Node)||!t.contains(d.relatedTarget))&&o(l)}),t.addEventListener("keydown",d=>{const c=n.indexOf(d.target);if(c<0||d.altKey||d.ctrlKey||d.metaKey)return;let p;switch(d.key){case"ArrowLeft":p=(c+n.length-1)%n.length;break;case"ArrowRight":p=(c+1)%n.length;break;case"Home":p=0;break;case"End":p=n.length-1;break;default:return}d.preventDefault(),o(n[p]),n[p]?.focus()})}}function pl(e){const t=new Map,n=()=>[...e.querySelectorAll("dialog[data-modal-scrim], dialog[data-lightbox-scrim]")],o=l=>l?.getAttribute("aria-label")??"";return function(){const d=n().filter($=>$.open),c=d.at(-1),p=document.activeElement,m=ko(c??e,p),f=p?.closest('[role="tab"]')?.closest('[role="tablist"]')?.getAttribute("aria-label"),b=p?.closest("[popover]")?.id,g=b?ko(e,e.querySelector(`[popovertarget="${CSS.escape(b)}"]`)):void 0;return function(){if(!e.isConnected)return;const y=n(),A=y.at(-1),x=c&&!y.some(r=>o(r)===o(c)),w=x?t.get(o(c)):void 0;for(const r of d)y.some(X=>o(X)===o(r))||t.delete(o(r));A&&!d.some(r=>o(r)===o(A))&&t.set(o(A),g??m);for(const r of y)d.some(X=>o(X)===o(r))&&r.setAttribute("data-redrawn",""),r.showModal();if(A){if(x&&Hn(A,w)||o(A)===o(c)&&Hn(A,m))return;(A.querySelector('[autofocus], input:not(:disabled):not([type="hidden"]):not([type="file"]):not([type="checkbox"]):not([type="radio"]), select:not(:disabled), textarea:not(:disabled)')??A.querySelector("button:not(:disabled)"))?.focus({preventScroll:!0})}else x?Hn(e,w)||(e.querySelector("[data-open-new-proj]:not(:disabled)")??e.querySelector("[data-project-config-heading]")??e.querySelector('.pacom-unified-item[aria-current="true"]'))?.focus({preventScroll:!0}):f&&e.querySelector(`[role="tablist"][aria-label="${CSS.escape(f)}"]`)?.querySelector('[role="tab"][aria-selected="true"]')?.focus({preventScroll:!0})}}}function ul(e,t){const n=[...t.querySelectorAll("dialog:modal")].at(-1);if(!n||e.key!=="Tab")return;const o=[...n.querySelectorAll("button, input, select, textarea, a[href], summary, [tabindex]")].filter(c=>c.tabIndex>=0&&!c.matches(":disabled")&&c.getClientRects().length&&getComputedStyle(c).visibility==="visible"),l=o[0],d=o.at(-1);(!n.contains(document.activeElement)||document.activeElement===(e.shiftKey?l:d))&&(e.preventDefault(),(e.shiftKey?d:l)?.focus())}function Pa(e,t){return e==="roof"?{kind:e,level:At.roofLevel,name:"RF"}:e==="below"?{kind:e,level:-t,name:`B${t}`}:{kind:e,level:t,name:`${t}F`}}function jo(e){if(e==="RF")return Pa("roof",At.roofLevel);const t=/^(\d+)F$/.exec(e),n=/^B(\d+)$/.exec(e),o=t??n;if(!o)return null;const l=Number(o[1]),d=t?"above":"below";return!Number.isSafeInteger(l)||l<1||l>At[d]?null:Pa(d,l)}function Dn(e){if(e.floorMode!=="whole"&&e.floorMode!=="selected")return{ok:!1,field:"floorMode",error:"请选择整栋或指定楼层。"};const t=[];if(e.floorMode==="whole"){const n=e.above.trim(),o=e.below.trim();if(!/^\d+$/.test(n)||Number(n)>At.above)return{ok:!1,field:"above",error:`地上层数请填写 0–${At.above} 的整数；仅管理地下楼层时填 0。`};if(o&&(!/^\d+$/.test(o)||Number(o)>At.below))return{ok:!1,field:"below",error:`地下层数请填写 0–${At.below} 的整数，未填写表示无地下楼层。`};for(let l=1;l<=Number(n);l+=1)t.push(Pa("above",l));for(let l=1;l<=Number(o);l+=1)t.push(Pa("below",l));if(e.hasRoof&&t.push(Pa("roof",At.roofLevel)),!t.length)return{ok:!1,field:"above",error:"请至少设置一个地上、地下或屋顶楼层。"}}else{const n=e.selectedFloors.normalize("NFKC").trim().toUpperCase();if(!n)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"};if(n.length>4096)return{ok:!1,field:"selectedFloors",error:"楼层输入过长，请缩短后重试。"};const l=n.replace(/\s*[-~～—–至]\s*/g,"-").split(/[\s,，、;；]+/).filter(Boolean);if(l.length>At.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${At.total} 个楼层。`};const d=new Set;for(const c of l){const p=c.split("-"),m=jo(p[0]??""),f=p.length===2?jo(p[1]??""):null;if(!m||p.length>2||p.length===2&&(!f||m.kind!==f.kind||m.kind==="roof"))return{ok:!1,field:"selectedFloors",error:`“${c}”不是有效楼层。支持 1F–${At.above}F、B1–B${At.below}、RF；范围请使用同类楼层，如 7F-9F。`};const b=[];if(f){const g=Math.min(Math.abs(m.level),Math.abs(f.level)),$=Math.max(Math.abs(m.level),Math.abs(f.level));for(let y=g;y<=$;y+=1)b.push(Pa(m.kind,y))}else b.push(m);for(const g of b){if(d.has(g.name))return{ok:!1,field:"selectedFloors",error:`楼层 ${g.name} 重复，请删除重复项或重叠范围。`};d.add(g.name),t.push(g)}if(t.length>At.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${At.total} 个楼层。`}}if(!t.length)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"}}return t.sort((n,o)=>n.level-o.level),{ok:!0,floors:t,aboveFloors:Math.max(0,...t.filter(n=>n.kind==="above").map(n=>n.level)),belowFloors:Math.max(0,...t.filter(n=>n.kind==="below").map(n=>-n.level)),hasRoof:t.some(n=>n.kind==="roof")}}function Tt(e){return e?`<div class="dep-modal-error" role="alert">${a(e)}</div>`:""}function Qo(e){if(!e.floorMode)return'<span class="pacom-row-sub">选择管理范围后，预览将创建的楼层。</span>';const t=Dn(e);return t.ok?`<span class="dep-field-label">将创建 ${t.floors.length} 个楼层</span>
    <div class="pacom-row-sub" style="overflow-wrap:anywhere; max-height:112px; overflow-y:auto;">${a(t.floors.map(n=>n.name).join("、"))}</div>`:`<span class="pacom-row-sub">${a(t.error)}</span>`}const Eo=new WeakSet;function ml(e){if(!e.matches("[data-create-bld]")||Eo.has(e))return;Eo.add(e);const t=l=>e.querySelector(`[name="${l}"]`)?.value??"",n=()=>{const l=e.querySelector('[name="bFloorMode"]:checked')?.value,d=l==="whole"||l==="selected"?l:"",c=e.dataset.floorPlanReadonly==="true",p={floorMode:d,above:t("bAbove"),below:t("bBelow"),hasRoof:e.querySelector('[name="bRoof"]')?.checked??!1,selectedFloors:t("bSelectedFloors")};e.querySelectorAll("[data-project-floor-panel]").forEach($=>{const y=$.dataset.projectFloorPanel===d;$.hidden=!y,$.querySelectorAll("input").forEach(A=>{A.disabled=c||!y,A.required=y&&(A.name==="bAbove"||A.name==="bSelectedFloors"),A.removeAttribute("aria-invalid")})});const m=Dn(p);if(!m.ok&&d){const $={floorMode:"bFloorMode",above:"bAbove",below:"bBelow",selectedFloors:"bSelectedFloors"}[m.field];e.querySelector(`[name="${$}"]`)?.setAttribute("aria-invalid","true")}const f=e.querySelector("[data-project-floor-preview]"),b=Qo(p);f&&f.innerHTML!==b&&(f.innerHTML=b);const g=e.querySelector("[data-project-floor-submit]");g&&(g.disabled=c||!m.ok)},o=l=>{l.target instanceof HTMLInputElement&&l.target.matches("[data-project-floor-input]")&&n()};e.addEventListener("input",o),e.addEventListener("change",o),n()}function fl(e){const{tree:t,canEdit:n,caps:o}=e,l=[],d=t.projects.find(m=>m.id===e.activeProjectId)??t.projects[0]??null,c=t.buildings.find(m=>m.id===e.activeBuildingId)??(d?t.buildings.find(m=>m.projectId===d.id):null)??null;if(e.showNewProjectModal){const m=e.projFormDraft;l.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新建项目">
        <form class="dep-modal-card" data-create-project="1">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新建项目</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${le("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Tt(e.modalError)}
            <div style="display:flex; align-items:center; gap:14px; padding:10px 12px; border-radius:12px; background:var(--pacom-surface-primary); box-shadow:inset 0 0 0 var(--hw) var(--pacom-border-subtle);">
              ${e.newProjCoverDataUrl?`<img src="${a(e.newProjCoverDataUrl)}" alt="项目封面预览" style="width:76px; height:48px; object-fit:cover; border-radius:8px;" />`:""}
              <div style="flex:1; min-width:0;">
                <div style="font-size:14px; font-weight:450;">项目封面图（选填）</div>
                <div class="pacom-row-sub">支持 JPG / PNG / WebP</div>
              </div>
              <label class="pacom-btn pacom-btn--sm" style="cursor:${!n||!o.spatial?"not-allowed":"pointer"}; opacity:${!n||!o.spatial?"0.45":"1"};">
                <span>${e.newProjCoverDataUrl?"更换":"上传"}</span>
                <input type="file" name="newProjCover" accept="image/*" class="dep-file-input" data-stage-new-proj-cover="1" ${!n||!o.spatial?"disabled":""} />
              </label>
            </div>
            <div class="dep-param-grid">
              <label class="dep-field"><span class="dep-field-label">项目名称（必填）</span><input class="pacom-input" name="pName" autofocus placeholder="如：广实3号园" value="${a(m?.name??"")}" required /></label>
              <label class="dep-field"><span class="dep-field-label">所在城市（选填）</span><input class="pacom-input" name="pCity" value="${a(m?.city??"")}" /></label>
              <label class="dep-field" style="grid-column:span 2;"><span class="dep-field-label">详细地址</span><input class="pacom-input" name="pAddr" placeholder="街道与门牌号" value="${a(m?.address??"")}" /></label>
              <label class="dep-field"><span class="dep-field-label">经度 (Lng)</span><input class="pacom-input" name="pLng" type="number" step="0.0001" min="-180" max="180" placeholder="如：113.3824" value="${a(m?.lng??"")}" /></label>
              <label class="dep-field"><span class="dep-field-label">纬度 (Lat)</span><input class="pacom-input" name="pLat" type="number" step="0.0001" min="-90" max="90" placeholder="如：23.0652" value="${a(m?.lat??"")}" /></label>
            </div>
            <span class="pacom-row-sub">经纬度可同时留空稍后补齐，或成对填写合法坐标。</span>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!n||!o.spatial||!m?.name.trim()?"disabled":""}>创建项目</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(e.showEditProjectModal&&d){const m=e.projFormDraft,b=t.buildings.filter(g=>g.projectId===d.id).reduce((g,$)=>g+e.sortedBuildingFloors($.id).reduce((y,A)=>y+(e.buildingDevicesByFloor.get(A.id)?.length??0),0),0);l.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="编辑项目">
        <form class="dep-modal-card" data-save-project="${a(d.id)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">编辑项目：${a(d.name)}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${le("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Tt(e.modalError)}
            <div style="display:flex; align-items:center; gap:14px; padding:12px; border-radius:12px; background:var(--pacom-surface-primary); box-shadow:inset 0 0 0 var(--hw) var(--pacom-border-subtle);">
              ${d.imageUrl?`<img src="${a(d.imageUrl)}" alt="${a(d.name)}" style="width:84px; height:54px; object-fit:cover; border-radius:8px;" />`:`<div style="width:84px; height:54px; border-radius:8px; background:var(--pacom-surface-recessed); display:flex; align-items:center; justify-content:center; color:var(--pacom-text-secondary);" aria-hidden="true">${le("building-2",20)}</div>`}
              <div style="flex:1; min-width:0;">
                <div style="font-size:14px; font-weight:450;">项目封面图</div>
                <div class="pacom-row-sub">用于空间总览的园区俯瞰展示</div>
              </div>
              <label class="pacom-btn pacom-btn--sm" style="cursor:${!n||!o.spatial?"not-allowed":"pointer"}; opacity:${!n||!o.spatial?"0.45":"1"};">
                <span>更换封面</span>
                <input type="file" name="projCoverUpload" accept="image/*" data-upload-proj="${a(d.id)}" style="display:none;" ${!n||!o.spatial?"disabled":""} />
              </label>
            </div>
            <div class="dep-param-grid">
              <label class="dep-field"><span class="dep-field-label">项目名称</span><input class="pacom-input" name="pName" value="${a(m?.name??d.name)}" required ${n?"":"disabled"} /></label>
              <label class="dep-field"><span class="dep-field-label">所在城市</span><input class="pacom-input" name="pCity" value="${a(m?.city??d.city??"")}" ${n?"":"disabled"} /></label>
              <label class="dep-field" style="grid-column:span 2;"><span class="dep-field-label">详细地址</span><input class="pacom-input" name="pAddr" value="${a(m?.address??d.address??"")}" ${n?"":"disabled"} /></label>
              <label class="dep-field"><span class="dep-field-label">经度 (Lng)</span><input class="pacom-input" name="pLng" type="number" step="0.0001" min="-180" max="180" value="${a(m?m.lng:d.location?.lng??"")}" ${n?"":"disabled"} /></label>
              <label class="dep-field"><span class="dep-field-label">纬度 (Lat)</span><input class="pacom-input" name="pLat" type="number" step="0.0001" min="-90" max="90" value="${a(m?m.lat:d.location?.lat??"")}" ${n?"":"disabled"} /></label>
            </div>
          </div>
          <div class="dep-modal-foot">
            <button type="button" class="pacom-btn pacom-btn--danger" data-delete-proj="${a(d.id)}" ${!n||!o.spatial||b>0?`disabled title="${b>0?`包含 ${b} 台运行中设备，请先解绑后再删除`:"当前角色只读"}"`:""}>删除项目</button>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!n||!o.spatial?"disabled":""}>保存更改</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(e.showNewBuildingModal&&d){const m=e.bldFormDraft,f={floorMode:m?.floorMode??"",above:m?.above??"",below:m?.below??"",hasRoof:m?.hasRoof??!1,selectedFloors:m?.selectedFloors??""},b=n&&o.createBuilding,g=b?"":"disabled",$=b&&f.floorMode==="whole"?"":"disabled",y=b&&f.floorMode==="selected"?"":"disabled";l.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新建楼宇">
        <form class="dep-modal-card" data-create-bld="${a(d.id)}" data-floor-plan-readonly="${!b}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新建楼宇（${a(d.name)}）</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${le("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Tt(e.modalError)}
            <div style="display:flex; align-items:center; gap:14px; padding:10px 12px; border-radius:12px; background:var(--pacom-surface-primary); box-shadow:inset 0 0 0 var(--hw) var(--pacom-border-subtle);">
              ${e.newBldImageDataUrl?`<img src="${a(e.newBldImageDataUrl)}" alt="楼宇外观预览" style="width:68px; height:48px; object-fit:contain; border-radius:8px; background:#ffffff;" />`:""}
              <div style="flex:1; min-width:0;">
                <div style="font-size:14px; font-weight:450;">楼宇外观 / 白模图（选填）</div>
                <div class="pacom-row-sub">支持透明 PNG / WebP / JPG</div>
              </div>
              <label class="pacom-btn pacom-btn--sm" style="cursor:${b?"pointer":"not-allowed"}; opacity:${b?"1":"0.45"};">
                <span>${e.newBldImageDataUrl?"更换":"上传"}</span>
                <input type="file" name="newBldImg" accept="image/*" data-stage-new-bld-img="1" style="display:none;" ${g} />
              </label>
            </div>
            <div class="dep-param-grid">
              <label class="dep-field"><span class="dep-field-label">楼宇名称</span><input class="pacom-input" name="bName" placeholder="如：G栋" value="${a(m?.name??"")}" required ${g} /></label>
              <label class="dep-field"><span class="dep-field-label">总建筑面积（m²，选填）</span><input class="pacom-input" name="bArea" type="number" min="0.1" step="0.1" placeholder="填写实际建筑面积" value="${a(m?.area??"")}" ${g} /></label>
            </div>
            <fieldset style="border:0; margin:0; padding:0; min-width:0;">
              <legend class="dep-field-label" style="padding:0; margin-bottom:10px;">管理范围</legend>
              <div style="display:flex; align-items:center; gap:24px; flex-wrap:wrap; font-size:14px;">
                <label style="display:inline-flex; align-items:center; gap:8px; cursor:pointer;"><input type="radio" name="bFloorMode" value="whole" data-project-floor-input="1" ${f.floorMode==="whole"?"checked":""} required ${g} />整栋</label>
                <label style="display:inline-flex; align-items:center; gap:8px; cursor:pointer;"><input type="radio" name="bFloorMode" value="selected" data-project-floor-input="1" ${f.floorMode==="selected"?"checked":""} required ${g} />指定楼层</label>
              </div>
            </fieldset>
            <div data-project-floor-panel="whole" ${f.floorMode==="whole"?"":"hidden"}>
              <div class="dep-param-grid">
                <label class="dep-field"><span class="dep-field-label">地上层数</span><input class="pacom-input" name="bAbove" type="number" min="0" max="${At.above}" step="1" placeholder="填写实际层数" value="${a(f.above)}" data-project-floor-input="1" aria-describedby="new-building-floor-preview" ${f.floorMode==="whole"?"required":""} ${$} /></label>
                <label class="dep-field"><span class="dep-field-label">地下层数（选填）</span><input class="pacom-input" name="bBelow" type="number" min="0" max="${At.below}" step="1" placeholder="留空表示无地下楼层" value="${a(f.below)}" data-project-floor-input="1" aria-describedby="new-building-floor-preview" ${$} /></label>
              </div>
              <label style="display:inline-flex; align-items:center; gap:8px; margin-top:12px; font-size:14px; cursor:pointer;"><input type="checkbox" name="bRoof" data-project-floor-input="1" ${f.hasRoof?"checked":""} ${$} />包含屋顶层（RF）</label>
            </div>
            <div data-project-floor-panel="selected" ${f.floorMode==="selected"?"":"hidden"}>
              <label class="dep-field"><span class="dep-field-label">管理楼层</span><input class="pacom-input" name="bSelectedFloors" value="${a(f.selectedFloors)}" placeholder="如：7F、9F 或 B1、7F-9F、RF" maxlength="4096" data-project-floor-input="1" aria-describedby="new-building-floor-format new-building-floor-preview" ${f.floorMode==="selected"?"required":""} ${y} /></label>
              <span id="new-building-floor-format" class="pacom-row-sub">可只填一层；多个楼层用顿号或逗号分隔，连续楼层可写为 7F-9F。</span>
            </div>
            <div id="new-building-floor-preview" data-project-floor-preview="1" role="status" aria-live="polite" aria-atomic="true" style="display:grid; gap:4px;">${Qo(f)}</div>
            <label class="dep-field"><span class="dep-field-label">地上标准层面积（m²，选填）</span><input class="pacom-input" name="bStdFloorArea" type="number" min="0.1" step="0.1" placeholder="仅预填本次创建的地上楼层" value="${a(m?.stdFloorArea??"")}" ${g} /></label>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" data-project-floor-submit="1" ${!b||!Dn(f).ok?"disabled":""}>创建楼宇</button>
            </div>
          </div>
        </form>
      </dialog>`)}const p=e.editingBuildingId?t.buildings.find(m=>m.id===e.editingBuildingId)??null:null;if(p){const m=e.sortedBuildingFloors(p.id),f=p.managedFloorMode==="selected",b=m.reduce(($,y)=>$+(e.buildingDevicesByFloor.get(y.id)?.length??0),0),g=Cn(p,m);l.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="编辑楼宇">
        <form class="dep-modal-card" data-save-building="${a(p.id)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">编辑楼宇：${a(p.name)}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${le("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Tt(e.modalError)}
            <div style="display:flex; align-items:center; gap:14px; padding:12px; border-radius:12px; background:var(--pacom-surface-primary); box-shadow:inset 0 0 0 var(--hw) var(--pacom-border-subtle);">
              ${p.imageUrl?`<img src="${a(p.imageUrl)}" alt="${a(p.name)}" style="width:72px; height:54px; object-fit:contain; border-radius:8px; background:#ffffff;" />`:`<div style="width:72px; height:54px; border-radius:8px; background:var(--pacom-surface-recessed); display:flex; align-items:center; justify-content:center; color:var(--pacom-text-secondary);" aria-hidden="true">${le("layers",20)}</div>`}
              <div style="flex:1; min-width:0;">
                <div style="font-size:14px; font-weight:450;">楼宇外观 / 白模图</div>
                <div class="pacom-row-sub">支持透明 PNG / WebP / JPG</div>
              </div>
              <label class="pacom-btn pacom-btn--sm" style="cursor:${!n||!o.spatial?"not-allowed":"pointer"}; opacity:${!n||!o.spatial?"0.45":"1"};">
                <span>替换图片</span>
                <input type="file" name="bldImgUpload" accept="image/*" data-upload-bld="${a(p.id)}" style="display:none;" ${!n||!o.spatial?"disabled":""} />
              </label>
            </div>
            <div class="dep-param-grid">
              <label class="dep-field"><span class="dep-field-label">楼宇名称</span><input class="pacom-input" name="bName" value="${a(p.name)}" required ${n?"":"disabled"} /></label>
              <label class="dep-field"><span class="dep-field-label">总建筑面积 (m²)</span><input class="pacom-input" name="bArea" type="number" step="0.1" value="${a(p.areaSqm??"")}" placeholder="选填" ${n?"":"disabled"} /></label>
              ${f?"":`
                <label class="dep-field"><span class="dep-field-label">规划地上层数</span><input class="pacom-input" name="bAbove" type="number" min="0" max="${At.above}" value="${p.aboveFloors}" ${n?"":"disabled"} /></label>
                <label class="dep-field"><span class="dep-field-label">规划地下层数</span><input class="pacom-input" name="bBelow" type="number" min="0" max="${At.below}" value="${p.belowFloors}" ${n?"":"disabled"} /></label>
              `}
            </div>
            <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap;">
              ${f?'<span class="pacom-row-sub">指定楼层由本栋楼层清单维护。</span>':`<label style="display:inline-flex; align-items:center; gap:8px; font-size:14px; cursor:pointer;"><input type="checkbox" name="bRoof" ${p.hasRoof?"checked":""} ${n?"":"disabled"} />含屋面层 (RF)</label>`}
              ${g.length>0?`<button type="button" class="pacom-btn pacom-btn--sm" data-fill-missing-floors="${a(p.id)}" ${!n||!o.spatial?"disabled":""}>一键补齐缺失 ${g.length} 层</button>`:`<span class="pacom-row-sub">已建 ${m.length} 个楼层</span>`}
            </div>
          </div>
          <div class="dep-modal-foot">
            <button type="button" class="pacom-btn pacom-btn--danger" data-delete-building="${a(p.id)}" ${!n||!o.spatial||b>0?`disabled title="${b>0?"包含运行中设备，请先解绑后再删除":"当前角色只读"}"`:""}>删除楼宇</button>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!n||!o.spatial?"disabled":""}>保存更改</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(e.showNewFloorModal&&c){const m=e.floorFormDraft;l.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新增楼层">
        <form class="dep-modal-card dep-modal-card--sm" data-create-floor="${a(c.id)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新增楼层（${a(c.name)}）</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${le("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Tt(e.modalError)}
            <div class="dep-param-grid">
              <label class="dep-field"><span class="dep-field-label">楼层名称</span><input class="pacom-input" name="fName" placeholder="如：23F / B1 / RF" value="${a(m?.name??"")}" required /></label>
              <label class="dep-field"><span class="dep-field-label">建筑面积 (m²)</span><input class="pacom-input" name="fArea" type="number" step="0.1" placeholder="选填" value="${a(m?.area??"")}" /></label>
            </div>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!n||!o.spatial?"disabled":""}>确认新增</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(e.showBatchModal&&c){const m=e.sortedBuildingFloors(c.id),{counts:f,duplicates:b,missing:g,ready:$}=Uo(e.pendingBatchUploads,m),y=f.size,A=b.size>0,x=Array.from(f.keys()).filter(w=>!!m.find(r=>r.id===w)?.plan).length;l.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="批量导入平面底图">
        <div class="dep-modal-card dep-modal-card--wide">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">批量导入楼层图</h3><span class="pacom-row-sub">${a(e.tree.projects.find(w=>w.id===c.projectId)?.name??"")} / ${a(c.name)}</span>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${le("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Tt(e.modalError)}
            <div class="dep-upload-drop" data-batch-dropzone="${a(c.id)}" style="padding:22px; flex-direction:column; align-items:center; text-align:center; gap:8px; ${e.batchDropActive?"border-color:var(--pacom-accent-solid); background:var(--pacom-accent-soft);":""}">
              <strong style="font-size:14px; font-weight:450;">拖拽多张平面图到此区域，或点击选择文件</strong>
              <span class="pacom-row-sub">自动识别 01F、02F平面、首层、屋面、RF、地下室B1 等中英文文件名，支持手动调整目标楼层</span>
              <label class="pacom-btn" style="cursor:${!n||!o.spatial?"not-allowed":"pointer"}; margin-top:4px; opacity:${!n||!o.spatial?"0.45":"1"};">
                <span>选择多张图片</span>
                <input type="file" name="batchFloorPlans" accept="image/*" multiple data-batch-upload-floors="${a(c.id)}" class="dep-file-input" aria-label="选择多张楼层图" ${e.batchBusy||!n||!o.spatial?"disabled":""} />
              </label>
            </div>
            ${A?`<div class="pacom-banner pacom-banner--critical" style="padding:10px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">检测到 ${b.size} 个目标楼层被多张文件重复匹配</span>
                       <span class="pacom-banner-sub">每个楼层仅允许导入 1 张底图，请移除重复项或指定其他楼层后再导入。</span>
                     </div>
                   </div>`:x>0?`<div class="pacom-banner" style="padding:10px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">其中 ${x} 个目标楼层已有底图，导入后将升级底图版本</span>
                         <span class="pacom-banner-sub">已关联设备的楼层将保留硬件绑定并标记「换图待核对」。</span>
                       </div>
                     </div>`:""}
            ${e.pendingBatchUploads.length>0?`<div style="display:flex; flex-direction:column; gap:8px;">
                    <div class="pacom-row-sub" role="status">已匹配 ${y} 层 · 待选 ${g} 张 · 重复 ${b.size} 层</div>
                    <div style="display:grid; grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:8px;">
                      ${e.pendingBatchUploads.map(w=>{const r=!!(w.matchedFloorId&&b.has(w.matchedFloorId)),X=w.matchedFloorId?!!m.find(te=>te.id===w.matchedFloorId)?.plan:!1;return`
                          <div class="pacom-receipt-item" style="padding:8px 10px; gap:8px; ${r?"box-shadow:inset 0 0 0 1px var(--pacom-status-critical);":""}">
                            <div style="min-width:0; flex:1;">
                              <div style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:14px;" title="${a(w.file.name)}">${a(w.file.name)}</div>
                              ${r?'<span class="pacom-row-sub" style="color:var(--pacom-status-critical);">目标层重复，请改选或移除</span>':X?'<span class="pacom-row-sub">将覆盖已有底图</span>':w.matchedFloorId?"新底图":"待选目标楼层"}
                            </div>
                            <select class="pacom-select" name="overrideFloor_${a(w.id)}" style="width:104px; flex:none;" ${e.batchBusy?"disabled":""} data-batch-override-floor="${a(w.id)}" aria-label="指定目标楼层">
                              <option value="">未分配</option>
                              ${m.map(te=>`<option value="${a(te.id)}" ${w.matchedFloorId===te.id?"selected":""}>${a(te.name)}</option>`).join("")}
                            </select>
                            <button type="button" class="pacom-btn pacom-btn--ghost" data-remove-batch-file="${a(w.id)}" ${e.batchBusy?"disabled":""}>移除</button>
                            ${w.error?`<span role="alert">${a(w.error)}</span>`:""}
                          </div>`}).join("")}
                    </div>
                  </div>`:""}
          </div>
          <div class="dep-modal-foot">
            <span aria-live="polite">${e.batchBusy?"正在导入…":e.batchCompleted.map(a).join("、")}</span><button type="button" class="pacom-btn pacom-btn--ghost" data-cancel-batch-upload="1" ${e.batchBusy||e.pendingBatchUploads.length===0?"disabled":""}>清空已选</button>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn" data-close-modals="1">取消</button>
              <button type="button" class="pacom-btn pacom-btn--primary" data-confirm-batch-upload="1" ${!$||e.batchBusy||!n||!o.spatial?"disabled":""}>确认导入（${y} 层）</button>
            </div>
          </div>
        </div>
      </dialog>`)}if(e.copyZoneSourceFloorId&&c){const m=t.floors.find(b=>b.id===e.copyZoneSourceFloorId),f=e.sortedBuildingFloors(c.id).filter(b=>b.id!==e.copyZoneSourceFloorId);m&&f.length>0&&l.push(`
        <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="复用功能区至其他楼层">
          <div class="dep-modal-card">
            <div class="dep-modal-head">
              <h3 class="dep-modal-title">复用 ${a(m.name)} 功能区至其他楼层</h3>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${le("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${Tt(e.modalError)}
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                <span class="pacom-row-sub">复用名称和类型，目标层需单独绘制轮廓。已选 ${e.copyTargetFloorIds.size} 层。</span>
                <div style="display:flex; gap:6px;">
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="empty">空白地上层</button>
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="above">全部地上层</button>
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="clear">清空</button>
                </div>
              </div>
              <div style="display:flex; flex-wrap:wrap; gap:8px;">
                ${f.map(b=>{const g=e.copyTargetFloorIds.has(b.id),$=t.zones.filter(y=>y.floorId===b.id).length;return`
                      <label class="pacom-btn pacom-btn--sm" style="cursor:pointer; ${g?"box-shadow:0 0 0 1.5px var(--pacom-accent-solid);":""}">
                        <input type="checkbox" name="copyFloor_${a(b.id)}" data-copy-target-floor="${a(b.id)}" ${g?"checked":""} style="margin:0;" />
                        <span>${a(b.name)}${$>0?` (${$}区)`:""}</span>
                      </label>`}).join("")}
              </div>
            </div>
            <div class="dep-modal-foot">
              <span></span>
              <div style="display:flex; gap:8px;">
                <button type="button" class="pacom-btn" data-close-modals="1">取消</button>
                <button type="button" class="pacom-btn pacom-btn--primary" data-confirm-copy-zones="${a(m.id)}" ${e.copyTargetFloorIds.size===0||!n||!o.spatial?"disabled":""}>确认复制（${e.copyTargetFloorIds.size} 层）</button>
              </div>
            </div>
          </div>
        </dialog>`)}if(e.showNewDevModal){const m=t.zones.filter(f=>f.floorId===e.activeFloorId);l.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新增设备">
        <form class="dep-modal-card" data-create-dev="1">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新增设备</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${le("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Tt(e.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">设备名称</span>
              <input class="pacom-input" name="devName" placeholder="如：703 会议室三控面板" required />
            </label>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">设备类型</span>
                <select class="pacom-select" name="devPreset">${Gn.map(f=>`<option value="${f.key}">${f.label}</option>`).join("")}</select>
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
              <button type="button" class="pacom-btn" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!n||!o.createDevice?"disabled":""}>确认新增</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(e.groupModal){const m=e.groupModal.mode==="edit"&&e.groupModal.groupId?e.groups.find(r=>r.id===e.groupModal.groupId)??null:null,f=e.groupModal.track,b=Yn[f],g=b.includes(e.groupModal.draftType)?e.groupModal.draftType:b[0],$=new Set(e.groupModal.draftMemberIds),y=f==="mesh_auto"?e.floorDevices.filter(r=>r.category==="gateway"):[],A=new Set(y.map(r=>r.id));f==="mesh_auto"&&A.forEach(r=>$.add(r));const x=f==="mesh_auto"?e.floorDevices.filter(r=>ra(r)&&r.category!=="gateway"):e.floorDevices,w=f==="mesh_auto"&&g.includes("灯")&&!x.some(r=>r.category==="lighting"&&$.has(r.id));l.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${m?"编辑设备分组":"新建设备分组"}">
        <form class="dep-modal-card" data-save-group="${a(m?.id??"")}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${m?"编辑设备分组":"新建设备分组"}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${le("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Tt(e.modalError)}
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
                  ${b.map(r=>`<option value="${r}" ${g===r?"selected":""}>${r}</option>`).join("")}
                </select>
              </label>
            </div>
            ${f==="mesh_auto"?`<div class="pacom-receipt-item" style="padding:8px 12px;">
                     <span style="font-size:13px;">
                       <strong>基础设施网关</strong>
                       <span class="pacom-row-sub"> ｜ ${y.length>0?a(y.map(r=>r.name).join("、")):"本层暂未登记边缘网关"}</span>
                     </span>
                     <span class="pacom-badge pacom-badge--accent">自动同步</span>
                     ${y.map(r=>`<input type="hidden" name="gMemberIds" value="${a(r.id)}" />`).join("")}
                   </div>`:""}
            ${w?`<div class="pacom-banner" style="padding:9px 12px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title" style="font-size:13px;">当前未勾选照明执行设备（驱动器 / 开关面板）</span>
                       <span class="pacom-banner-sub">灯光联动组至少需勾选 1 台照明执行端才可创建；可点击下方「一键勾选本层照明与传感」。</span>
                     </div>
                   </div>`:""}
            <div class="dep-field">
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                <span class="dep-field-label">
                  <span>选择末端成员（可选 ${x.length} 台）</span>
                  ${wa("分组成员规则","端侧蓝牙 Mesh 自治组会自动将边缘网关纳入同步基础设施，此处只需勾选末端传感与执行设备；云端业务分组可自由混选本层所有设备。")}
                </span>
                ${f==="mesh_auto"&&x.some(r=>r.category==="lighting"||r.category==="sensor")?'<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-group-select-ls="1">一键勾选本层照明与传感</button>':""}
              </div>
              <div class="dep-check-list">
                ${x.length===0?'<div class="pacom-row-sub" style="padding:12px; text-align:center;">本层暂无可选末端设备，请先在「设备标记」或「设备列表」中新增设备。</div>':x.map(r=>{const X=$.has(r.id);return`
                            <label class="dep-check-item">
                              <span style="display:inline-flex; align-items:center; gap:8px; min-width:0;">
                                <input type="checkbox" name="gMemberIds" data-group-draft-member="1" value="${a(r.id)}" ${X?"checked":""} />
                                <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${a(r.name)}</span>
                              </span>
                              <span class="pacom-badge pacom-badge--neutral">${sn[r.category]}</span>
                            </label>`}).join("")}
              </div>
            </div>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!n||!o.deviceGroups?"disabled":""}>${m?"保存分组":"创建分组"}</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(e.connModal){const m=e.connModal.mode==="edit"&&e.connModal.connectionId?e.connections.find(w=>w.id===e.connModal.connectionId)??null:null,f=e.connFormDraft,b=m?.projectId??f?.projectId??"",g=t.buildings.filter(w=>w.projectId===b),$=f?.buildingId??m?.buildingId??"",y=$?e.sortedBuildingFloors($):[],A=f?.floorId??m?.floorId??"",x=f?.protocol??m?.protocol??"bacnet_ip";l.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${m?"编辑接入通道":"新增接入通道"}">
        <form class="dep-modal-card" data-save-conn="${a(m?.id??"")}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${m?"编辑接入通道":"新增子系统接入通道"}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${le("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Tt(e.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">所属项目</span>
              ${m||e.viewScope.level!=="all-projects"?`<strong>${a(t.projects.find(w=>w.id===b)?.name??"")}</strong>`:`<select class="pacom-select" name="cProject" data-conn-project required><option value="">选择项目</option>${t.projects.map(w=>`<option value="${a(w.id)}" ${w.id===b?"selected":""}>${a(w.name)}</option>`).join("")}</select>`}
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
                  ${g.map(w=>`<option value="${a(w.id)}" ${$===w.id?"selected":""}>${a(w.name)}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">服务楼层</span>
                <select class="pacom-select" name="cFloor" ${$?"":"disabled"}>
                  <option value="">${$?"整栋 / 不限楼层":"全项目不限楼层"}</option>
                  ${y.map(w=>`<option value="${a(w.id)}" ${A===w.id?"selected":""}>${a(w.name)}</option>`).join("")}
                </select>
              </label>
            </div>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">协议类型</span>
                <select class="pacom-select" name="cProto">
                  ${[["bacnet_ip","空调 / BACnet IP"],["modbus_tcp","电表 / Modbus TCP"],["modbus_rtu","RS485 / Modbus RTU"],["dali","照明 / DALI-2"],["mqtt","空气质量 / MQTT"],["knx","楼宇总线 / KNX"]].map(([w,r])=>`<option value="${w}" ${x===w?"selected":""}>${r}</option>`).join("")}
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
              <button type="button" class="pacom-btn" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!n||!o.manageConnections?"disabled":""}>${m?"保存通道":"校验并接入"}</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(e.showFreezeModal){const f=t.floors.find(r=>r.id===e.freezeTargetFloorId&&e.session.scope.allowedFloorIds.includes(r.id))?.id??"",b=t.floors.find(r=>r.id===f),g=f?Oa(e,f):null,$=f&&!g?.deferred?ao(e,f):null,y=!g||g.deviceCount===0,A=!!g?.deferred,x=!!$,w=!!g?.readyForFormalFreeze&&!x;l.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="交付冻结与阶段留档">
        <form class="dep-modal-card" data-confirm-freeze="${a(f)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${w?"正式交付冻结":"交付冻结与阶段留档"}</span>
              ${wa("正式冻结与阶段留档区别","仅当底图、点位标记、绑定复核、在线入网、边缘同步及最新全层自检（FTT）全部通过时，才允许生成「正式冻结」基线；参数或配置变更后必须重新同步并重测；存在待补项时仅支持保存「阶段留档（草稿）」。")}
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${le("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Tt(e.modalError)}
            <div class="dep-field"><span class="dep-field-label">目标楼层</span><strong>${a(ia(t,f,!0))}</strong></div>
            ${A?`<div class="pacom-banner" style="padding:12px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">${a(b?.name??"")} 当前标为「本期不纳入」</span>
                       <span class="pacom-banner-sub">暂缓楼层不参与本期交付冻结；如需纳入验收，请先在门控矩阵点击「恢复纳入」。</span>
                     </div>
                   </div>`:y?`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">本层尚无已登记设备（0 / 0）</span>
                         <span class="pacom-banner-sub">禁止为空楼层生成阶段留档或正式冻结快照，请先在「设备标记」添加并配置设备。</span>
                       </div>
                     </div>`:x&&$?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                         <div class="pacom-banner-text">
                           <span class="pacom-banner-title">${$.status==="delivered"?`当前基线已完成签收交付（${a($.batch.versionTag)}）`:`当前基线已正式冻结待签收（${a($.batch.versionTag)}）`}</span>
                           <span class="pacom-banner-sub">${$.status==="delivered"?"当前配置与图纸点位无新增变更，无需重复冻结；可直接点击下方「查看交付」追溯签收凭证。":"当前配置与图纸点位无新增变更，无需重复冻结；可直接点击下方「去签收」完成接收方签收。"}</span>
                         </div>
                       </div>`:w?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">${a(b?.name??"")} 已满足全部正式交付冻结门槛</span>
                             <span class="pacom-banner-sub">${g.deviceCount} 台设备均已完成底图标记、硬件绑定与物理复核、在线入网、最新边缘同步及全层自检。</span>
                           </div>
                         </div>`:`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">尚未满足正式冻结门槛（不可正式冻结）</span>
                             <span class="pacom-banner-sub">阻止项：${a(g.blockers.join(" ｜ "))}。可先保存为「阶段留档」记录当前施工进度。</span>
                           </div>
                         </div>`}
            ${y||A||x?"":`<label class="dep-field">
                     <span class="dep-field-label">基线 / 留档备注</span>
                     <input class="pacom-input" name="freezeNote" placeholder="如：首期调试验收基线冻结" value="${w?"全层自检通过，正式交付冻结":"阶段性施工留档（待补齐剩余门控项后正式冻结）"}" />
                   </label>`}
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn" data-close-modals="1">取消</button>
              ${x&&$?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-snapshot="${a($.batch.id)}">${$.status==="delivered"?"查看交付":n?"去签收":"查看快照"}</button>`:`
                    ${!y&&!A&&!w&&o.stageSnapshot?`<button type="button" class="pacom-btn pacom-btn--primary" data-submit-stage-snapshot="${a(f)}" ${n?"":"disabled"}>保存阶段留档</button>`:""}
                    <button type="submit" class="pacom-btn ${w?"pacom-btn--primary":""}" ${!n||!w?'disabled title="需满足全部交付门控与最新自检后才可正式冻结"':""}>正式交付冻结</button>`}
            </div>
          </div>
        </form>
      </dialog>`)}if(e.snapshotDetailModal){const{batch:m,meta:f}=e.snapshotDetailModal,b=_a(e,m,f),g=f.snapshotSource==="legacy_missing";l.push(`
      <div class="dep-evidence-dock" role="complementary" aria-label="交付基线快照与签收"><div class="dep-evidence-card">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${a(m.versionTag)}</span>
              <span class="pacom-badge ${b.badgeCls}">${b.badgeLabel}</span>
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${le("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Tt(e.modalError)}
            <p class="pacom-row-sub">${a(b.actionLabel)} · ${a(b.validityLabel)}</p><p class="pacom-row-sub">签收账号 ${a(f.signedOffAccountName??"尚无授权账号回执")}</p>
            <div class="dep-snapshot-grid">
              <div class="dep-snapshot-kv"><span>所属楼层</span><strong>${a(f.floorName)}</strong></div>
              <div class="dep-snapshot-kv"><span>底图版本</span><strong>${f.planVersion>0?`v${f.planVersion}`:"无底图"}</strong></div>
              <div class="dep-snapshot-kv"><span>边缘基线</span><strong>${f.edgeSyncVersion?`v${f.edgeSyncVersion}`:"未记录"}</strong></div>
              <div class="dep-snapshot-kv"><span>核验设备</span><strong>${m.verifiedCount} / ${m.deviceCount} 台</strong></div>
            </div>
            <div class="pacom-row-sub">
              冻结人：${a(m.frozenBy)} ｜ 时间：${a(m.frozenAt.replace("T"," ").slice(0,19))}${f.fttPassedAt?` ｜ 自检凭证：${a(f.fttPassedAt.replace("T"," ").slice(0,19))}`:""}
            </div>
            ${g?`<div class="pacom-banner" style="padding:10px 14px;">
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
                          ${f.devices.length===0?'<tr><td colspan="5" style="text-align:center; padding:16px;" class="pacom-row-sub">无设备快照明细</td></tr>':f.devices.map($=>{const y=rn($.connectivity,$.bound),A=$.placed&&$.planX!==void 0&&$.planY!==void 0?`${Math.round($.planX*100)}% / ${Math.round($.planY*100)}%`:$.placed?"已标记":"未标记";return`
                                      <tr>
                                        <td>
                                          <strong>${a($.name)}</strong>
                                          <div class="pacom-row-sub">${a($.zoneLabel)}</div>
                                        </td>
                                        <td style="white-space:nowrap;"><span class="pacom-row-sub">${A}</span></td>
                                        <td>
                                          <div style="font-size:13px;">${$.bound?`${a(($.protocol??"").toUpperCase())} ${a($.address??"")}`:"未绑定"}</div>
                                          <div class="pacom-row-sub">${a($.gatewayName??"—")}${$.portOrChannel?` ｜ ${a($.portOrChannel)}`:""}</div>
                                        </td>
                                        <td><span class="pacom-row-sub">${a($.paramsSummary??"未记录参数")}</span><div>${$.diagnostic?`${$.diagnostic.mode==="demo"?"演示回读":"现场回读"} · ${a($.diagnostic.recordedAt)} · ${a($.diagnostic.requestId)}`:"无逐设备回执记录"}</div></td>
                                        <td style="white-space:nowrap;">
                                          <span class="pacom-badge ${$.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${$.physicalInstalled?"已复核":"待复核"}</span>
                                          <span class="pacom-badge ${y.cls}" style="margin-left:4px;">${y.label}</span>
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
                   </div>`:b.superseded?`<div class="pacom-banner" style="padding:12px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">该冻结基线已过期，禁止签收旧版本</span>
                         <span class="pacom-banner-sub">现场设备配置、图纸、功能区、回路灯点或设备坐标已发生后续变更；请完成最新版本的核验与正式冻结后再执行签收。本历史快照仍可供查阅与导出。</span>
                       </div>
                     </div>`:b.missingEvidence?g?`<div class="pacom-row-sub">当前记录核验进度 ${m.verifiedCount}/${m.deviceCount} 且缺少冻结时刻完整逐设备证据，禁止直接签收或退回；请补齐现场核验与全层自检后重新冻结新版。</div>`:`<div class="pacom-banner" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">缺少原始逐设备证据或核验不完整，禁止直接签收</span>
                             <span class="pacom-banner-sub">当前记录核验进度 ${m.verifiedCount}/${m.deviceCount}，仅支持只读查阅与导出；请完成现场复核与全层自检后重新冻结新版。</span>
                           </div>
                         </div>`:b.canSignOff&&o.signOffDelivery?`<div style="display:flex; flex-direction:column; gap:10px;">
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
                               ${o.rejectDelivery&&n?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-open-reject-form="1">${e.snapshotRejectOpen?"收起退回整改":"退回整改…"}</button>`:"<span></span>"}
                               <button type="submit" class="pacom-btn pacom-btn--primary">确认签收交付</button>
                             </div>
                           </form>
                           ${e.snapshotRejectOpen&&o.rejectDelivery&&n?`<form data-confirm-reject-delivery="${a(m.id)}" style="display:flex; flex-direction:column; gap:10px; padding:12px 14px; border-radius:12px; background:var(--pacom-status-critical-soft); box-shadow:inset 0 0 0 var(--hw) rgba(217, 45, 32, 0.25);">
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
                         </div>`:b.isRejected?`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                             <div class="pacom-banner-text">
                               <span class="pacom-banner-title">已退回整改${f.rejectedBy?`（退回人：${a(f.rejectedBy)}）`:""}</span>
                               <span class="pacom-banner-sub">${f.rejectedAt?`时间：${a(f.rejectedAt.replace("T"," ").slice(0,19))} ｜ `:""}原因：${a(f.rejectReason??m.note??"需现场整改后重新冻结")}</span>
                             </div>
                           </div>`:'<span class="pacom-row-sub">阶段留档仅用于施工过程记录，需满足全部门控并正式冻结后才可签收交付。</span>'}
          </div>
          <div class="dep-modal-foot">
            <button type="button" class="pacom-btn" data-export-snapshot="${a(m.id)}">导出单批快照 CSV</button>
            <button type="button" class="pacom-btn" data-close-modals="1">关闭</button>
          </div>
        </div>
      </div>`)}if(e.planSwapReviewFloorId){const m=t.floors.find(y=>y.id===e.planSwapReviewFloorId),f=e.planChangeAlerts[e.planSwapReviewFloorId],g=(e.planSwapReviewFloorId===e.activeFloorId?e.floorDevices:e.buildingDevicesByFloor.get(e.planSwapReviewFloorId)??[]).filter(y=>!!y.planPoint),$=e.lightMarkers.filter(y=>y.floorId===e.planSwapReviewFloorId);if(m&&f){const y=xa(m),A=n&&e.session.scope.allowedFloorIds.includes(m.id)&&!e.session.scope.allowedZoneIds?.length,x=y?"先回到该层配置，复核管理边界后再确认点位。":A?"":"确认全层点位需要该楼层的完整部署权限。",w=[...g.map(r=>({name:r.name,point:r.planPoint})),...$.map(r=>({name:r.label,point:r}))];l.push(`
        <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="换图影响核对清单">
          <div class="dep-modal-card">
            <div class="dep-modal-head">
              <h3 class="dep-modal-title">换图影响核对（${a(m.name)} ｜ v${f.previousVersion} → v${f.currentVersion}）</h3>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${le("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              <div class="pacom-banner" style="padding:10px 12px;">
                <div class="pacom-banner-text">
                  <span class="pacom-banner-title">已保留全部硬件绑定与物理安装复核，需核对图纸落点是否偏移</span>
                  <span class="pacom-banner-sub">如有位移可直接在画布上拖拽设备点位微调；确认无误后仍须重新执行全层自检（FTT）方可冻结新版本。</span>
                </div>
              </div>
              <div class="pacom-row-sub">受影响已标记设备 ${g.length} 台 ｜ 关联回路灯点 ${$.length} 个</div>
              <div class="dep-check-list" style="max-height:200px;">
                ${w.length?w.map(({name:r,point:X})=>`<div class="dep-check-item">
                  <span>${a(r)}</span>
                  <span class="pacom-row-sub">${Math.round(X.x*100)}%, ${Math.round(X.y*100)}%</span>
                </div>`).join(""):'<div class="pacom-row-sub">本层尚无已标记的设备或灯点。</div>'}
              </div>
              ${x?`<p class="pacom-row-sub">${a(x)}</p>`:""}
            </div>
            <div class="dep-modal-foot">
              <button type="button" class="pacom-btn" data-close-modals="1">返回画布拖拽微调</button>
              <button type="button" class="pacom-btn pacom-btn--primary" data-clear-plan-alert="${a(m.id)}" ${x?"disabled":""}>确认点位核对无误</button>
            </div>
          </div>
        </dialog>`)}}if(e.confirmDialog){const m=e.confirmDialog;l.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${a(m.title)}">
        <div class="dep-modal-card dep-modal-card--sm">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${a(m.title)}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${le("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            <p style="margin:0; font-size:14px; line-height:22px; color:var(--pacom-text-body);">${a(m.body)}</p>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn" data-close-modals="1">取消</button>
              <button type="button" class="pacom-btn ${m.danger?"pacom-btn--danger":"pacom-btn--primary"}" data-confirm-dialog-ok="1">${a(m.confirmLabel)}</button>
            </div>
          </div>
        </div>
      </dialog>`)}return e.lightboxPlan&&l.push(`
      <dialog class="dep-lightbox-scrim" data-lightbox-scrim="1" role="dialog" aria-modal="true" aria-label="${a(e.lightboxPlan.title)}">
        <div class="dep-lightbox-card">
          <div class="dep-lightbox-head">
            <strong style="font-size:16px; font-weight:500;">${a(e.lightboxPlan.title)}</strong>
            <button type="button" class="pacom-drawer-close" data-close-lightbox="1" aria-label="关闭预览">${le("x",16)}</button>
          </div>
          <div class="dep-lightbox-body">
            <img src="${a(e.lightboxPlan.imageUrl)}" alt="${a(e.lightboxPlan.title)}" />
          </div>
        </div>
      </dialog>`),l.join("")}function gl(){let e=null,t=null;function n(){e&&(e.setAttribute("aria-expanded","false"),e.removeAttribute("aria-describedby"),e=null),t&&(t.remove(),t=null)}function o(m,f){const b=m.getBoundingClientRect(),g=f.getBoundingClientRect(),$=16,y=8;let A=b.left+b.width/2-g.width/2;A=Math.max($,Math.min(window.innerWidth-g.width-$,A));let x=b.bottom+y;x+g.height+$>window.innerHeight&&(x=b.top-g.height-y),x=Math.max($,Math.min(window.innerHeight-g.height-$,x)),f.style.left=`${Math.round(A)}px`,f.style.top=`${Math.round(x)}px`}function l(m){const f=m.dataset.depInfo?.trim();if(!f)return;if(e===m){n();return}n(),e=m,m.setAttribute("aria-expanded","true");const b=document.createElement("div");b.className="pacom-info-popover",b.setAttribute("role","tooltip"),b.textContent=f,b.id="dep-active-info",m.setAttribute("aria-describedby",b.id),(m.closest("dialog:modal")??document.body).appendChild(b),t=b,o(m,b)}const d=m=>{const f=m.target;t&&(t.contains(f)||e?.contains(f))||n()},c=m=>{m.key==="Escape"&&t&&(m.preventDefault(),m.stopImmediatePropagation(),e?.focus({preventScroll:!0}),n())},p=()=>{e&&t&&(document.body.contains(e)?o(e,t):n())};return document.addEventListener("click",d),document.addEventListener("keydown",c),window.addEventListener("resize",p),window.addEventListener("scroll",p,!0),{bind(m){e&&!document.body.contains(e)&&n(),m.querySelectorAll("[data-dep-info]").forEach(f=>{f.addEventListener("click",b=>{b.preventDefault(),b.stopPropagation(),l(f)})})},close:n,destroy(){n(),document.removeEventListener("click",d),document.removeEventListener("keydown",c),window.removeEventListener("resize",p),window.removeEventListener("scroll",p,!0)}}}function Xn(e){return e.map(t=>`${t.x*1e3},${t.y*1e3}`).join(" ")}function no(e,t,n={}){const o=e.managementBoundary,l=[],d=[];o?.mode==="partial"&&l.push(`<polygon class="plan-management-line${xa(e)?" needs-review":""}" points="${Xn(o.vertices)}"><title>${a(o.areaName)}</title></polygon>`);for(const c of t){if(c.floorId!==e.id||!c.outline||c.id===n.omitId)continue;const p=n.selectedId===c.id,m=Na(c,e),f=n.action==="filter-zone"&&p?"all":c.id,b=n.action?` data-${n.action}="${a(f)}"`:"",g=n.detail?.(c),$=a(c.name+(m?" · 待复核":"")+(g?` · ${g}`:""));if(l.push(`<polygon class="plan-zone-shape${p?" is-selected":""}${m?" needs-review":""}" data-zone-shape="${a(c.id)}" points="${Xn(c.outline.vertices)}"${b}><title>${$}</title></polygon>`),n.labels===!1)continue;const y=ws(c.outline.vertices);if(!y)continue;const A=`left:${y.x*100}%;top:${y.y*100}%`;d.push(b?`<button type="button" class="plan-zone-label" style="${A}"${b} aria-pressed="${p}">${$}</button>`:`<span class="plan-zone-label" style="${A}">${$}</span>`)}return`<svg class="plan-area-layer" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">${l.join("")}</svg>${d.join("")}`}function Ta(e,t,n){return e?t?"":`disabled title="${a(n)}"`:'disabled title="当前角色为只读权限"'}function es(e,t,n){const o=a(e);return`<button type="button" class="pacom-square-icon-btn" popovertarget="${o}" data-object-actions="${o}" aria-label="${a(t)}的更多操作">${le("more-horizontal",16)}</button>
    <div popover="auto" id="${o}" class="dep-action-popover" role="group" aria-label="${a(t)}的操作">${n}</div>`}function ts(e,t=!1){if(!e.drawerOpen||e.activeNav!=="device_marking"&&e.activeNav!=="device_list")return"";const n=e.floorDevices.find(w=>w.id===e.selectedId)??null;if(!n)return"";const{canEdit:o,caps:l}=e,d=e.meshRoles[n.id]??{proxy:!1,relay:!1,meshUuid:Go(e.activeFloorId)},c=e.lightMarkers.filter(w=>w.deviceId===n.id),p=e.deviceParams.get(n.id)??{offDelayMin:15,restoreMin:30,luxOn:280,luxOff:450,coolMinC:22,heatMaxC:26,unoccupiedDelayMin:20,minCycleMin:5,heartbeatSec:30,offlineHoldMin:120,cacheFlushSec:60,pollSec:15,ctRatio:1,demandWindowMin:15},m=rn(n.connectivity,!!n.hardwareBinding),f=Ta(o,l.lightMarkers,"待后端回路灯点接口对接"),b=Ta(o,l.meshRoles,"待后端蓝牙 Mesh 接口对接"),g=Ta(o,l.deviceParams,"待后端自治参数下发接口对接"),$=Ta(o,l.manageDevice,"待后端设备管理接口对接"),y=e.tree.zones.filter(w=>w.floorId===e.activeFloorId),A=e.floorDevices.filter(w=>w.category==="gateway"),x=e.bindingDraft&&e.bindingDraft.deviceId===n.id?e.bindingDraft:{deviceId:n.id,gatewayId:n.hardwareBinding?.gatewayId??(n.category==="gateway"?n.id:A[0]?.id??""),protocol:n.hardwareBinding?.protocol??Kn[0],networkAddress:n.hardwareBinding?.networkAddress??"",portOrChannel:n.hardwareBinding?.portOrChannel??"",modbusUnitId:String(n.hardwareBinding?.modbusUnitId??""),physicalInstalled:n.physicalInstalled};return`
    <aside class="dep-docked-drawer ${t?"dep-docked-drawer--sticky":""}" aria-label="设备配置抽屉">
      <div class="pacom-drawer-head">
        <div style="min-width:0; flex:1;">
          <div class="dep-drawer-title-row">
            <h3 class="pacom-drawer-title">${a(n.name)}</h3>
            <span class="pacom-badge ${m.cls}">${m.label}</span>
          </div>
          <div class="pacom-row-sub" style="margin-top:3px;">
            ${a(e.getZoneLabel(n.logicalZoneId))} ｜ ${a(sn[n.category])} ｜ v${n.version}
          </div>
        </div>
        <div style="display:inline-flex; align-items:center; gap:4px; flex-shrink:0;">
          <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-toggle-edit-dev-meta="1" ${$}>${e.editingDeviceMeta?"收起":"编辑"}</button>
          <button type="button" class="pacom-drawer-close" data-close-sel="1" aria-label="收起抽屉">${le("x",16)}</button>
        </div>
      </div>

      ${e.editingDeviceMeta?`
          <form data-save-dev-meta="${a(n.id)}" class="dep-drawer-section" style="padding:10px 12px; border-radius:10px; background:var(--pacom-surface-primary); box-shadow:inset 0 0 0 var(--hw) var(--pacom-border-subtle);">
            <label class="dep-field">
              <span class="dep-field-label">设备名称</span>
              <input class="pacom-input" name="editDevName" value="${a(n.name)}" required ${$} />
            </label>
            <label class="dep-field">
              <span class="dep-field-label">所属功能区</span>
              <select class="pacom-select" name="editDevZone" ${$}>
                <option value="">暂不分配</option>
                ${y.map(w=>`<option value="${a(w.id)}" ${n.logicalZoneId===w.id?"selected":""}>${a(w.name)}</option>`).join("")}
              </select>
            </label>
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
              <button type="button" class="pacom-btn pacom-btn--danger pacom-btn--sm" data-del-dev="${a(n.id)}" ${$}>删除设备</button>
              <div style="display:inline-flex; gap:6px;">
                <button type="button" class="pacom-btn pacom-btn--sm" data-toggle-edit-dev-meta="1">取消</button>
                <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${$}>保存</button>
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
                  <span class="dep-drawer-section-title">回路可视化灯点（${c.length}）</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-add-light-marker="${a(n.id)}" ${f}>+ 添加灯点</button>
                </div>
                ${c.length===0?'<span class="pacom-row-sub">可切至画布「回路灯点」直接点图落点，或点右上角添加</span>':c.map(w=>`
                          <div class="pacom-receipt-item" style="padding:8px 10px;">
                            <span style="font-size:14px;"><strong>${a(w.channel)}</strong> ｜ ${a(w.label)}</span>
                            <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-del-light-marker="${a(w.id)}" ${f}>删除</button>
                          </div>`).join("")}
              </div>`:""}

          ${ra(n)?`
              <div class="dep-drawer-section">
                <div class="dep-drawer-section-head">
                  <span class="dep-drawer-section-title">
                    <span>蓝牙 Mesh 节点角色</span>
                    ${wa("蓝牙 Mesh 角色说明","Proxy 代理建议每层启用 2–3 个供现场移动端接入；Relay 中继建议控制在总节点 10% 以内，面板默认关闭以避免广播风暴。")}
                  </span>
                  <code style="font-size:12px; color:var(--pacom-text-secondary);">${a(d.meshUuid)}</code>
                </div>
                <div class="dep-drawer-switch-row">
                  <span>Proxy 代理</span>
                  <button type="button" class="pacom-switch" role="switch" aria-checked="${d.proxy}" aria-label="切换 Proxy 代理" data-toggle-mesh-role="proxy" data-mesh-dev="${a(n.id)}" ${b}><span class="pacom-switch-thumb"></span></button>
                </div>
                <div class="dep-drawer-switch-row">
                  <span>Relay 中继</span>
                  <button type="button" class="pacom-switch" role="switch" aria-checked="${d.relay}" aria-label="切换 Relay 中继" data-toggle-mesh-role="relay" data-mesh-dev="${a(n.id)}" ${b}><span class="pacom-switch-thumb"></span></button>
                </div>
              </div>`:""}

          <form data-role="binding-form" class="dep-drawer-section">
            <span class="dep-drawer-section-title">硬件绑定与物理安装复核</span>
            ${n.category!=="gateway"?`
                <label class="dep-field">
                  <span class="dep-field-label">所属上游网关</span>
                  <select class="pacom-select" name="gatewayId" data-binding-field="gatewayId" ${o?"":"disabled"}>
                    ${A.length===0?'<option value="">本层暂未登记网关（请先添加边缘网关）</option>':`<option value="">请选择上游网关</option>${A.map(w=>`<option value="${a(w.id)}" ${x.gatewayId===w.id?"selected":""}>${a(w.name)}${w.connectivity==="offline"?"（离线）":""}</option>`).join("")}`}
                  </select>
                </label>`:`<input type="hidden" name="gatewayId" value="${a(n.id)}" />`}
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">通信协议</span>
                <select class="pacom-select" name="protocol" data-binding-field="protocol" ${o?"":"disabled"}>
                  ${Kn.map(w=>`<option value="${w}" ${x.protocol===w?"selected":""}>${w.toUpperCase()}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">网络地址 / 主题</span>
                <input class="pacom-input" name="networkAddress" data-binding-field="networkAddress" placeholder="地址或主题" value="${a(x.networkAddress)}" ${o?"":"disabled"} />
              </label>
            </div>
            <label class="dep-field">
              <span class="dep-field-label">端口 / 回路</span>
              <input class="pacom-input" name="portOrChannel" data-binding-field="portOrChannel" placeholder="端口或回路" value="${a(x.portOrChannel)}" ${o?"":"disabled"} />
            </label>
            <label class="dep-field" data-modbus-unit ${x.protocol.startsWith("modbus_")?"":"hidden"}><span class="dep-field-label">Modbus 单元地址</span><input class="pacom-input" type="number" min="0" max="255" step="1" name="modbusUnitId" data-binding-field="modbusUnitId" placeholder="未登记" value="${a(x.modbusUnitId)}" ${o?"":"disabled"}></label>
            <div class="dep-drawer-switch-row">
              <span>现场物理安装已复核</span>
              <button type="button" class="pacom-switch" role="switch" aria-checked="${x.physicalInstalled}" aria-label="切换现场物理安装复核状态" data-toggle-phys="1" ${o?"":"disabled"}><span class="pacom-switch-thumb"></span></button>
            </div>
            <button class="pacom-btn pacom-btn--primary" type="submit" ${o?"":'disabled title="当前角色为只读权限"'}>保存绑定与复核（v${e.bindingDraftVersion??n.version}）</button>
            ${e.bindingDraftVersion!==void 0?'<button class="pacom-btn" type="button" data-discard-binding>舍弃草稿并载入当前绑定</button>':""}
          </form>`:`
          <form data-save-dev-params="${a(n.id)}" data-dev-cat="${a(n.category)}" class="dep-drawer-section">
            ${n.category==="hvac"?`
                <div>
                  <div class="dep-drawer-section-title">暖通温控与保护参数</div>
                  <div class="pacom-row-sub">设定温度安全边界与无人节能回退，保存后需重同步并复检</div>
                </div>
                <div class="dep-param-grid">
                  <label class="dep-field"><span class="dep-field-label">制冷下限 (°C)</span><input class="pacom-input" name="coolMinC" type="number" step="0.5" min="16" max="30" value="${p.coolMinC??22}" ${g} /></label>
                  <label class="dep-field"><span class="dep-field-label">制热上限 (°C)</span><input class="pacom-input" name="heatMaxC" type="number" step="0.5" min="16" max="32" value="${p.heatMaxC??26}" ${g} /></label>
                  <label class="dep-field"><span class="dep-field-label">无人节能延时 (分)</span><input class="pacom-input" name="unoccupiedDelayMin" type="number" min="1" max="240" value="${p.unoccupiedDelayMin??20}" ${g} /></label>
                  <label class="dep-field"><span class="dep-field-label">防频繁启停 (分)</span><input class="pacom-input" name="minCycleMin" type="number" min="1" max="30" value="${p.minCycleMin??5}" ${g} /></label>
                </div>`:n.category==="gateway"?`
                  <div>
                    <div class="dep-drawer-section-title">网关离线自治与心跳策略</div>
                    <div class="pacom-row-sub">断网时维持本地联动与边缘缓存上报，保存后需重同步并复检</div>
                  </div>
                  <div class="dep-param-grid">
                    <label class="dep-field"><span class="dep-field-label">心跳周期 (秒)</span><input class="pacom-input" name="heartbeatSec" type="number" min="5" max="300" value="${p.heartbeatSec??30}" ${g} /></label>
                    <label class="dep-field"><span class="dep-field-label">断网自治保持 (分)</span><input class="pacom-input" name="offlineHoldMin" type="number" min="5" max="1440" value="${p.offlineHoldMin??120}" ${g} /></label>
                    <label class="dep-field" style="grid-column:span 2;"><span class="dep-field-label">边缘缓存刷新间隔 (秒)</span><input class="pacom-input" name="cacheFlushSec" type="number" min="10" max="600" value="${p.cacheFlushSec??60}" ${g} /></label>
                  </div>`:n.category==="meter"?`
                    <div>
                      <div class="dep-drawer-section-title">智能电表计量采集参数</div>
                      <div class="pacom-row-sub">配置轮询周期、互感器变比倍率与需量统计滑窗</div>
                    </div>
                    <div class="dep-param-grid">
                      <label class="dep-field"><span class="dep-field-label">采集轮询周期 (秒)</span><input class="pacom-input" name="pollSec" type="number" min="5" max="300" value="${p.pollSec??15}" ${g} /></label>
                      <label class="dep-field"><span class="dep-field-label">CT 变比倍率</span><input class="pacom-input" name="ctRatio" type="number" min="1" max="1000" value="${p.ctRatio??1}" ${g} /></label>
                      <label class="dep-field" style="grid-column:span 2;"><span class="dep-field-label">需量滑窗周期 (分)</span><input class="pacom-input" name="demandWindowMin" type="number" min="5" max="60" value="${p.demandWindowMin??15}" ${g} /></label>
                    </div>`:`
                    <div>
                      <div class="dep-drawer-section-title">人感与光感自治参数</div>
                      <div class="pacom-row-sub">保存后需在「设备网络」重新同步边缘并复执行自检</div>
                    </div>
                    <div class="dep-param-grid">
                      <label class="dep-field"><span class="dep-field-label">自动关灯延时 (分)</span><input class="pacom-input" name="offDelayMin" type="number" min="1" max="180" value="${p.offDelayMin}" ${g} /></label>
                      <label class="dep-field"><span class="dep-field-label">恢复自动延时 (分)</span><input class="pacom-input" name="restoreMin" type="number" min="1" max="180" value="${p.restoreMin}" ${g} /></label>
                      <label class="dep-field"><span class="dep-field-label">开灯光感门限 (lx)</span><input class="pacom-input" name="luxOn" type="number" min="10" max="2000" value="${p.luxOn}" ${g} /></label>
                      <label class="dep-field"><span class="dep-field-label">关灯光感门限 (lx)</span><input class="pacom-input" name="luxOff" type="number" min="10" max="2000" value="${p.luxOff}" ${g} /></label>
                    </div>`}
            <button class="pacom-btn pacom-btn--primary" type="submit" ${g}>保存设备参数</button>
          </form>`}
      </div>
    </aside>
  `}function vl(e){const{tree:t,canEdit:n,caps:o}=e;if(t.projects.length===0)return`
      <div class="dep-work-row--canvas">
        <main class="pacom-spatial-stage" style="flex:1; min-width:0; display:flex; align-items:center; justify-content:center; padding:24px;">
          <div style="max-width:480px; width:100%;">${Ia(n,o.spatial,"map-pin")}</div>
        </main>
      </div>`;const l=e.activeBuildingId?e.sortedBuildingFloors(e.activeBuildingId):[],d=l.find(r=>r.id===e.activeFloorId)??l[0],c=e.floorDevices,p=t.zones.filter(r=>r.floorId===e.activeFloorId),m=e.drawerOpen?c.find(r=>r.id===e.selectedId)??null:null,f=e.canvasSearch.trim().toLowerCase(),b=c.filter(r=>!(e.deviceFilter==="unverified"&&r.physicalInstalled||e.deviceFilter==="unplaced"&&r.planPoint||f&&!`${r.name} ${e.getZoneLabel(r.logicalZoneId)}`.toLowerCase().includes(f))),g=c.filter(r=>!r.planPoint).length,$=e.planChangeAlerts[e.activeFloorId]??null,y=c.find(r=>r.category==="lighting")??null,A=e.canvasBrush==="light_marker"&&m?.category==="lighting"&&n&&o.lightMarkers,x=!!d?.plan,w=Ta(n,o.spatial,"待后端空间建档接口对接");return`
    <div class="dep-work-row--canvas">
      <main class="pacom-spatial-stage" style="flex:1; min-width:0;">
        ${x?`
            <div class="pacom-hud-search-wrap dep-marking-search" data-open="${e.hudPoolOpen}">
              <button type="button" class="pacom-btn dep-open-compact-search" data-compact-search aria-label="搜索设备与打开设备池">${le("search",16)}</button>
              <div class="pacom-hud-bar" style="padding:0 6px 0 12px;">
                ${le("search",16)}
                <input class="pacom-hud-input" name="canvasSearch" data-dep-canvas-search placeholder="搜索本层设备或功能区…" value="${a(e.canvasSearch)}" aria-label="搜索本层设备" />
                <button type="button" class="pacom-hud-pill" style="${e.hudPoolOpen?"background:var(--pacom-selected-layer); color:var(--pacom-text-primary);":""}" data-toggle-hud-pool="1">设备池 ${c.length}${g>0?` ｜ 未标记 ${g}`:""}</button>
              </div>

              ${e.hudPoolOpen?`
                  <div class="pacom-hud-sheet">
                    <div class="pacom-hud-sheet-head">
                      <strong style="font-size:14px; font-weight:500;">${a(d?.name??"当前楼层")} 设备池（${b.length}）</strong>
                      <button type="button" class="pacom-drawer-close" data-close-hud-pool="1" aria-label="收起">${le("x",16)}</button>
                    </div>
                    <div class="pacom-pane-toolbar" style="padding:8px 10px;">
                      <div class="pacom-tabs" role="tablist" aria-label="设备池筛选">
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.deviceFilter==="all"}" data-dev-filter="all">全部 ${c.length}</button>
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.deviceFilter==="unverified"}" data-dev-filter="unverified">待复核 ${c.filter(r=>!r.physicalInstalled).length}</button>
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.deviceFilter==="unplaced"}" data-dev-filter="unplaced">未标记 ${c.filter(r=>!r.planPoint).length}</button>
                      </div>
                    </div>
                    <div class="pacom-list" style="padding:6px;">
                      ${b.length===0?'<div class="pacom-row-sub" style="padding:20px; text-align:center;">本层暂无匹配设备</div>':b.map(r=>`
                                <div class="pacom-row ${r.id===e.selectedId&&e.drawerOpen?"is-selected":""}" data-pick-dev="${a(r.id)}" style="padding:8px 10px;">
                                  <div style="min-width:0;">
                                    <div class="pacom-row-title" style="font-size:14px; font-weight:450;">${a(r.name)}</div>
                                    <div class="pacom-row-sub">${a(e.getZoneLabel(r.logicalZoneId))} ｜ ${r.physicalInstalled?"已复核":"待复核"}</div>
                                  </div>
                                  <span class="pacom-badge ${r.planPoint?"pacom-badge--online":"pacom-badge--warning"}">${r.planPoint?"已标记":"未标记"}</span>
                                </div>`).join("")}
                    </div>
                  </div>`:""}
            </div>`:""}

        ${e.canvasNotice?`<div class="dep-canvas-toast" role="status">
                 <span class="pacom-dot pacom-dot--online"></span>
                 <span>${a(e.canvasNotice)}</span>
                 <button type="button" class="pacom-drawer-close" style="width:22px; height:22px;" data-dismiss-canvas-notice="1" aria-label="关闭提示">${le("x",12)}</button>
               </div>`:""}

        ${e.placingMode&&m?`<div class="dep-canvas-mode-pill" role="status">
                 <span>正在定位「${a(m.name)}」，请点击平面图落点</span>
                 <button type="button" class="dep-canvas-mode-cancel" data-toggle-place="1">取消</button>
               </div>`:A?`<div class="dep-canvas-mode-pill" role="status">
                   <span>回路灯点模式：点击平面图为「${a(m.name)}」布置灯点</span>
                   <button type="button" class="dep-canvas-mode-cancel" data-brush="device">退出</button>
                 </div>`:e.canvasBrush==="light_marker"?`<div class="dep-canvas-mode-pill" role="status">
                     <span>回路灯点模式：请先选择一台照明回路设备</span>
                     ${y?`<button type="button" class="dep-canvas-mode-cancel" data-pick-dev="${a(y.id)}">选中 ${a(xo(y))}</button>`:""}
                   </div>`:$?`<div class="dep-canvas-mode-pill" role="status">
                       <span>底图已更新至 v${$.currentVersion}，请核对本层 ${c.filter(r=>r.planPoint).length} 个点位</span>
                       <button type="button" class="dep-canvas-mode-cancel" data-open-plan-swap-review="${a(e.activeFloorId)}">核对受影响点位</button>
                     </div>`:e.canvasBrush==="zone"&&d?.plan&&!p.some(r=>r.outline)?`<div class="dep-canvas-empty-hint" role="status"><span>本层尚无已绘制的功能区。</span>
                         <button type="button" class="pacom-btn" data-jump-floor-config="${a(d.id)}">前往楼层配置</button></div>`:d?.plan&&c.length===0?`<div class="dep-canvas-empty-hint" role="status">
                         <span>本层底图已就绪，点击右上角「+ 新增设备」即可开始标记</span>
                       </div>`:""}

        <div class="pacom-canvas-stage" data-role="dep-stage" style="cursor:${e.placingMode||A?"crosshair":"grab"};">
          ${d?.plan?`
              <div class="pacom-canvas-viewport" data-role="dep-viewport" style="transform: translate(${e.panX}px, ${e.panY}px) scale(${e.zoom});">
                <div class="pacom-plan-wrap" data-role="deploy-plan">
                  <img class="pacom-plan-img" src="${a(d.plan.imageUrl)}" alt="${a(d.name)} 平面底图" />
                  ${no(d,p,{labels:e.canvasBrush==="zone"})}
                  ${c.filter(r=>r.planPoint).map(r=>{const X=n&&e.canvasBrush==="device"&&!e.placingMode,te=r.connectivity==="offline"?"pacom-dot--critical":r.connectivity==="unknown"||!r.hardwareBinding?"pacom-dot--offline":r.physicalInstalled?"pacom-dot--online":"pacom-dot--warning";return`
                        <button type="button" class="pacom-pin ${r.id===e.selectedId&&e.drawerOpen?"is-selected":""} ${r.connectivity==="offline"?"pacom-pin--offline":""} ${X?"is-draggable":""}"
                          style="left:${(r.planPoint.x*100).toFixed(2)}%; top:${(r.planPoint.y*100).toFixed(2)}%;"
                          data-pick-dev="${a(r.id)}" ${X?`data-drag-pin="${a(r.id)}"`:""}
                          title="${a(r.name)}${r.physicalInstalled?" ｜ 已复核":" ｜ 待复核"}${X?"（可直接拖拽调整坐标）":""}">
                          <span class="pacom-dot ${te}"></span>
                          <span>${a(xo(r))}</span>
                        </button>`}).join("")}
                  ${e.canvasBrush==="light_marker"?e.lightMarkers.filter(r=>c.some(X=>X.id===r.deviceId)).map(r=>`
                            <span class="dep-light-dot" style="left:${(r.x*100).toFixed(1)}%; top:${(r.y*100).toFixed(1)}%;" title="${a(r.label)}（${a(r.channel)}）">
                              ${le("sparkles",12)}<span>${a(r.label.slice(0,6))}</span>
                            </span>`).join(""):""}
                </div>
              </div>`:`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                  <div class="dep-empty-card" data-single-floor-drop="${a(e.activeFloorId)}" style="max-width:440px; width:100%;">
                    <div class="dep-empty-icon">${le("upload",20)}</div>
                    <strong class="dep-empty-title">${a(d?.name??"当前楼层")} 暂未上传 2D 平面底图</strong>
                    <span class="pacom-row-sub">${n&&o.spatial?"可直接将平面底图拖拽至此，或点击下方按钮原地上传，上传后立即在此标记设备。":"当前角色为只读权限，请联系项目管理员先为本层上传平面底图。"}</span>
                    ${n&&o.spatial?`<div style="display:flex; gap:8px; flex-wrap:wrap; justify-content:center;">
                             <label class="pacom-btn pacom-btn--primary" style="cursor:pointer;">
                               <span>上传 ${a(d?.name??"本层")} 平面底图</span>
                               <input type="file" name="markingNoPlanUpload_${a(e.activeFloorId)}" accept="image/*" data-upload-floor="${a(e.activeFloorId)}" style="display:none;" ${w} />
                             </label>
                             <button type="button" class="pacom-btn" data-jump-floor-config="${a(e.activeFloorId)}">前往项目配置</button>
                           </div>`:""}
                  </div>
                </div>`}
        </div>

        ${Ho(l,e.activeFloorId,"scrubber-floor")}

        ${x?`
            <div class="pacom-canvas-dock" role="toolbar" aria-label="标记图层与缩放">
              <button type="button" class="pacom-dock-btn" aria-pressed="${e.canvasBrush==="device"}" data-brush="device">设备标记</button>
              <button type="button" class="pacom-dock-btn" aria-pressed="${e.canvasBrush==="light_marker"}" data-brush="light_marker">回路灯点</button>
              <button type="button" class="pacom-dock-btn" aria-pressed="${e.canvasBrush==="zone"}" data-brush="zone">功能区</button>
              <span class="pacom-dock-sep" aria-hidden="true"></span>
              <button type="button" class="pacom-dock-icon" data-dep-zoom="out" aria-label="缩小">${le("minus",16)}</button>
              <button type="button" class="pacom-dock-btn" style="padding:0 8px; font-variant-numeric:tabular-nums;" data-dep-zoom="reset" data-role="dep-zoom-label">${Math.round(e.zoom*100)}%</button>
              <button type="button" class="pacom-dock-icon" data-dep-zoom="in" aria-label="放大">${le("plus",16)}</button>
            </div>`:""}
      </main>
      ${ts(e,!1)}
    </div>
  `}function bl(e){if(e.tree.projects.length===0)return Ia(e.canEdit,e.caps.spatial,"list");const t=e.viewScope.level!=="floor",n=e.floorDevices,o=No(e),l=n.filter(x=>x.connectivity==="online").length,d=n.filter(x=>x.connectivity==="offline").length,c=n.filter(Oo).length,p=!!(e.listSearch.trim()||e.listStatusFilter!=="all"||e.listCategoryFilter!=="all"),m=e.floorDeviceLoadState??{},f=t?Object.entries(m).filter(([,x])=>x.state!=="loaded"):e.activeFloorId&&m[e.activeFloorId]&&m[e.activeFloorId].state!=="loaded"?[[e.activeFloorId,m[e.activeFloorId]]]:[],b=f.length>0,g=x=>b?"":`（${x}）`,$=t?Object.values(m).filter(x=>x.state==="loaded").length:b?0:1,y=b&&f.every(([,x])=>x.state==="forbidden"),A=b?$===0?y?"当前范围无权查看设备列表（403）":"当前范围设备列表读取失败，暂无法统计数量":`筛选结果 ${o.length} 台 · 已读取 ${n.length} 台（已读 ${$} 层，另有 ${f.length} 个楼层读取失败或无权查看）`:`筛选结果 ${o.length} 台 · 当前范围 ${n.length} 台（${l} 在线、${d} 离线${c?`、${c} 待入网`:""}）`;return`
    <div class="dep-work-row--list ${e.drawerOpen?"is-drawer-open":""}">
      <div class="dep-work-main">
        ${qn("设备展示","inventory-view",[["list","清单"],["topology","拓扑"]],e.inventoryView)}
        <div class="pacom-log-toolbar">
          <div class="pacom-log-filters">
            <input class="pacom-input" name="deviceListSearch" style="width:220px;" data-list-search placeholder="搜索设备名称或功能区…" value="${a(e.listSearch)}" aria-label="搜索设备列表" />
            <select class="pacom-select" name="deviceListFilter" data-list-filter aria-label="按设备状态筛选">
              <option value="all" ${e.listStatusFilter==="all"?"selected":""}>全部状态${g(n.length)}</option>
              <option value="online" ${e.listStatusFilter==="online"?"selected":""}>仅看在线${g(l)}</option>
              <option value="offline" ${e.listStatusFilter==="offline"?"selected":""}>仅看离线${g(d)}</option>
              ${c>0||e.listStatusFilter==="waiting"?`<option value="waiting" ${e.listStatusFilter==="waiting"?"selected":""}>待入网${g(c)}</option>`:""}
              <option value="unverified" ${e.listStatusFilter==="unverified"?"selected":""}>待物理复核${g(n.filter(x=>!x.physicalInstalled).length)}</option>
            </select>
            <select class="pacom-select" name="deviceCategoryFilter" data-list-cat-filter aria-label="按设备类别筛选">
              <option value="all" ${e.listCategoryFilter==="all"?"selected":""}>全部类别</option>
              ${Object.keys(sn).map(x=>`<option value="${x}" ${e.listCategoryFilter===x?"selected":""}>${sn[x]}</option>`).join("")}
            </select>
            <button type="button" class="pacom-square-icon-btn" data-refresh-dep="1" title="刷新设备列表" aria-label="刷新设备列表">${le("refresh-cw",16)}</button>
          </div>
          <span class="pacom-row-sub">${a(A)}</span>
        </div>

        ${e.inventoryView==="topology"?Jo(e,o):`<div class="pacom-table-card">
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
                ${o.length===0?n.length===0?b?`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>${y?"无权查看当前范围设备（403）":"设备列表读取失败"}</strong><span>${a(f.map(([,x])=>x.message).filter(Boolean).join("；")||"请刷新重试或联系管理员核对楼层权限。")}</span><button type="button" class="pacom-btn pacom-btn--sm" style="margin-top:6px;" data-refresh-dep="1">重新加载</button></div></td></tr>`:`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>当前范围暂无登记设备</strong><span>${t?"在设备标记中选择楼层后可登记设备。":"登记设备后可到楼层图上标记位置。"}</span>${!t&&e.canEdit&&e.caps.createDevice?'<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" style="margin-top:6px;" data-open-new-dev="1">+ 新增设备</button>':""}</div></td></tr>`:`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>暂无匹配筛选条件的设备</strong><span>可调整搜索关键词或清空状态与类别筛选条件。</span>${p?'<button type="button" class="pacom-btn pacom-btn--sm" style="margin-top:6px;" data-clear-list-filter="1">清空筛选</button>':""}</div></td></tr>`:o.map(x=>`
                          <tr style="${t?"":"cursor:pointer;"} ${x.id===e.selectedId&&e.drawerOpen?"background:var(--pacom-selected-layer);":""}" ${t?"":`data-open-dev-drawer="${a(x.id)}"`}>
                            <td>
                              <div style="font-weight:450;">${a(x.name)}</div>
                              <div class="pacom-row-sub">${t?a(ia(e.tree,x.floorId,e.viewScope.level==="all-projects"))+" · ":""}${a(e.getZoneLabel(x.logicalZoneId))} ｜ ${a(sn[x.category])} ｜ v${x.version}</div>
                              <div class="dep-compact-meta">
                                <span class="pacom-badge ${x.hardwareBinding?"pacom-badge--neutral":"pacom-badge--warning"}">${x.hardwareBinding?x.hardwareBinding.protocol.toUpperCase():"未绑定"}</span>
                                <span class="pacom-badge ${x.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${x.physicalInstalled?"已复核":"待复核"}</span>
                                ${x.planPoint?"":'<span class="pacom-badge pacom-badge--warning">未标记</span>'}
                              </div>
                            </td>
                            <td class="dep-col-secondary"><span class="${x.planPoint?"dep-coordinates":"pacom-badge pacom-badge--warning"}">${x.planPoint?`${Math.round(x.planPoint.x*100)}%, ${Math.round(x.planPoint.y*100)}%`:"未标记"}</span></td>
                            <td class="dep-col-secondary">${x.hardwareBinding?`<strong>${a(x.hardwareBinding.protocol.toUpperCase())} · ${a(x.hardwareBinding.networkAddress)}</strong><div class="pacom-row-sub">${a(x.hardwareBinding.portOrChannel||"通道待登记")}</div>`:"未绑定"}</td>
                            <td class="dep-col-secondary"><span class="pacom-badge ${x.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${x.physicalInstalled?"已复核":"待复核"}</span></td>
                            <td>${(()=>{const w=rn(x.connectivity,!!x.hardwareBinding);return`<span class="pacom-badge ${w.cls}">${w.label}</span>`})()}</td>
                            <td class="dep-device-actions">
                              <div class="dep-object-actions">
                                ${t?`<button type="button" class="pacom-btn pacom-btn--sm" data-open-scoped-device="${a(x.id)}">查看设备</button>`:`<button type="button" class="pacom-btn pacom-btn--sm" data-view-binding="${a(x.id)}">查看绑定</button>
                                ${es("dep-device-"+x.id,x.name,`
                                ${x.hardwareBinding&&!x.physicalInstalled&&e.canEdit?`<button type="button" class="pacom-btn pacom-btn--sm" data-quick-verify-dev="${a(x.id)}">一键复核</button>`:""}
                                <button type="button" class="pacom-btn pacom-btn--sm" data-ping-dev="${a(x.id)}" ${e.canEdit?"":'disabled title="需部署编辑权限"'}>定位闪灯</button>
                                <button type="button" class="pacom-btn pacom-btn--sm" data-open-dev-params="${a(x.id)}">配置</button>
                                <button type="button" class="pacom-btn pacom-btn--sm" data-ftt-dev="${a(x.id)}" ${e.canEdit?"":'disabled title="当前角色为只读权限"'}>单机自检</button>`)}`}
                              </div>
                            </td>
                          </tr>`).join("")}
              </tbody>
            </table>
          </div>

        </div>`}
      </div>
      ${ts(e,!0)}
    </div>
  `}function hl(e){if(e.tree.projects.length===0)return Ia(e.canEdit,e.caps.spatial,"folder-kanban");const t=Ta(e.canEdit,e.caps.deviceGroups,"待后端设备分组接口对接"),n=new Map(e.floorDevices.map(b=>[b.id,b])),o=e.groupSearch.trim().toLowerCase(),l=e.groups.filter(b=>[b.name,...b.deviceIds.map(g=>n.get(g)?.name??"")].some(g=>g.toLowerCase().includes(o))),d=l.filter(b=>b.track==="mesh_auto"),c=l.filter(b=>b.track==="cloud_biz"),p=l.find(b=>b.id===e.selectedGroupId)??l[0],m=b=>{const g=b.map($=>n.get($)?.name??$).slice(0,3);return g.length===0?"暂未编排成员设备":`${g.join("、")}${b.length>3?` 等 ${b.length} 台`:""}`},f=b=>{const g=b.deviceIds.map(y=>n.get(y)),$=b.track==="mesh_auto"&&b.groupType.includes("灯")&&!g.some(y=>y?.category==="lighting");return`
    <div class="pacom-setting-row dep-group-row" data-selected="${b.id===p?.id}">
      <div class="pacom-setting-meta" style="gap:4px;">
        <span class="pacom-setting-title" style="flex-wrap:wrap; row-gap:4px;">
          <button type="button" class="dep-text-button" data-select-group="${a(b.id)}" aria-expanded="${b.id===p?.id}">${a(b.name)}</button>
          <span class="pacom-badge pacom-badge--neutral" style="white-space:nowrap;">${a(b.groupType)}</span>
          ${$?'<span class="pacom-badge pacom-badge--warning" style="white-space:nowrap;">缺照明执行端</span>':""}
        </span>
        <span class="dep-group-desc">${b.deviceIds.length} 台成员 · ${g.filter(y=>!y||y.connectivity!=="online").length} 台待检查 ｜ ${a(m(b.deviceIds))}</span>
      </div>
      <div class="pacom-setting-control">
        <button type="button" class="pacom-btn pacom-btn--sm" data-test-group="${a(b.id)}" ${e.canEdit?"":'disabled title="需部署编辑权限"'}>组控测试</button>
        ${es("dep-group-"+b.id,b.name,`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-group="${a(b.id)}" ${t}>编辑</button>
        <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-group="${a(b.id)}" ${t}>删除</button>`)}
      </div>
    </div>`};return`
    <input type="search" class="pacom-input" aria-label="搜索分组或成员" placeholder="搜索组名或成员" data-group-search value="${a(e.groupSearch)}">
    <div class="dep-group-columns">
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title" style="display:inline-flex; align-items:center; gap:6px;">
            <span>端侧蓝牙 Mesh 自治组（${d.length}）</span>
            ${wa("端侧蓝牙 Mesh 自治组说明","用于照明与人感/光感本地自治联动，断网仍可端侧执行；系统会自动纳入本层蓝牙适配器或边缘网关以防状态漏报。")}
          </h2>
        </div>
        <div class="pacom-settings-card">
          ${d.length===0?`<div class="pacom-setting-row"><span class="pacom-row-sub">${o?"没有匹配的端侧自治分组":"本层暂无端侧自治分组"}</span></div>`:d.map(f).join("")}
        </div>
      </section>

      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title" style="display:inline-flex; align-items:center; gap:6px;">
            <span>云端业务分组（${c.length}）</span>
            ${wa("云端业务分组说明","适用于空调、标牌或行政部门批控场景，无需依赖蓝牙 Mesh 配网，可供空间总览与智能策略复用。")}
          </h2>
        </div>
        <div class="pacom-settings-card">
          ${c.length===0?`<div class="pacom-setting-row"><span class="pacom-row-sub">${o?"没有匹配的云端业务分组":"本层暂无云端业务分组"}</span></div>`:c.map(f).join("")}
        </div>
      </section>
    </div>
    ${p?`<section class="dep-section-card"><h3>${a(p.name)} · 成员</h3>${p.deviceIds.map(b=>{const g=n.get(b);return g?`<div class="pacom-setting-row"><span>${a(g.name)} <small>${a(rn(g.connectivity,!!g.hardwareBinding).label)}</small></span><button class="pacom-btn" data-topo-jump="${a(b)}">定位设备</button></div>`:"<p>成员资料不可用</p>"}).join("")||"<p>尚未添加成员</p>"}</section>`:""}
  `}function yl(e){if(e.tree.projects.length===0)return Ia(e.canEdit,e.caps.spatial,"waypoints");const t=e.floorDevices,n=t.filter(l=>l.category==="gateway"),o=t.filter(l=>l.connectivity==="online");return`<div class="dep-summary-strip"><span>网关 <b>${n.length}</b></span><span>关联末端 <b>${t.filter(l=>l.category!=="gateway"&&l.hardwareBinding).length}</b></span><span>无线末端 <b>${t.filter(l=>l.category!=="gateway"&&l.hardwareBinding&&ra(l)).length}</b> · 有线末端 <b>${t.filter(l=>l.category!=="gateway"&&l.hardwareBinding&&!ra(l)).length}</b></span><span>在线 <b>${o.length} / ${t.length}</b></span><span>基线 ${e.edgeSync.version>0?`v${e.edgeSync.version}`:"待建立"} · ${e.edgeSync.dirty||!e.edgeSync.lastSyncedAt?"待同步":"已同步"}<small>最近同步 ${a(e.edgeSync.lastSyncedAt||"暂无记录")}</small></span></div>
    ${qn("设备网络关系","topo-mode",[["mesh","硬件绑定"],["business","业务联动"]],e.topoMode)}
    ${e.meshFindings.length?`<div class="dep-section-card">${e.meshFindings.map(l=>`<p>${a(l.title)} ${l.deviceId?`<button class="pacom-btn" data-topo-jump="${a(l.deviceId)}">定位</button>`:""}</p>`).join("")}<button class="pacom-btn" data-clear-mesh-findings>清除结果</button></div>`:""}
    ${e.topoMode==="mesh"?Jo(e):`<div class="dep-binding-graph">${e.groups.map(l=>`<div class="dep-graph-branch"><strong class="dep-graph-root">${a(l.name)}<small>${a(l.groupType)}</small></strong><ul class="dep-graph-targets">${l.deviceIds.map(d=>{const c=t.find(p=>p.id===d);return c?`<li><button class="dep-graph-node" data-topo-jump="${a(d)}">${a(c.name)}</button></li>`:"<li>成员资料不可用</li>"}).join("")}</ul></div>`).join("")||"<p>尚未登记业务分组</p>"}</div>`}`}function ya(e,t,n){return e?t?"":`disabled title="${a(n)}"`:'disabled title="当前角色为只读权限"'}function $l(e,t,n){const{tree:o,canEdit:l,caps:d}=e;if(o.projects.length===0)return Ia(l,d.spatial,"layers");const c=o.projects.find(m=>m.id===e.activeProjectId)??o.projects[0],p=o.buildings.filter(m=>m.projectId===c.id);if(e.projectDrill==="building"||e.projectDrill==="floor"){const m=p.find(f=>f.id===e.activeBuildingId)??p[0]??null;if(!m)return Lo(e,c,p);if(e.projectDrill==="floor"){const f=e.sortedBuildingFloors(m.id),b=f.find(g=>g.id===e.activeFloorId)??f[0]??null;if(b)return xl(e,c,m,f,b,t,n)}return wl(e,c,p,m)}return Lo(e,c,p)}function as(e,t){return e.managedFloorMode==="selected"?t.length?`指定楼层 · ${t.length>6?`${t.length} 个已建楼层`:t.map(n=>n.name).join("、")}`:"指定楼层 · 尚未添加":e.managedFloorMode?`整栋 · 地上 ${e.aboveFloors} 层${e.belowFloors>0?` · 地下 ${e.belowFloors} 层`:""}${e.hasRoof?" · 含 RF":""}`:`已建 ${t.length} 个楼层 · 管理范围待确认`}function ns(e,t,n){return`<nav class="dep-project-location" aria-label="当前位置">
    <button type="button" class="dep-project-location-link" data-proj-drill="overview">${a(e)}</button>
    <span class="dep-project-location-sep" aria-hidden="true">›</span>
    ${n?`<button type="button" class="dep-project-location-link" data-proj-drill="building">${a(t)}</button><span class="dep-project-location-sep" aria-hidden="true">›</span><span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${a(n)}</span>`:`<span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${a(t)}</span>`}
  </nav>`}function Lo(e,t,n){const{canEdit:o,caps:l}=e,d=ya(o,l.spatial,"待后端空间建档接口对接"),c=ya(o,l.createBuilding,"暂不支持创建楼宇与楼层"),p=n.flatMap($=>e.sortedBuildingFloors($.id)),m=Qs(t),f=Js(t),b=p.filter($=>!!$.plan).length,g=[t.city,t.address].filter(Boolean).join(" · ")||"地址待补充";return`
    <section class="dep-project-config dep-project-config--overview" aria-label="项目空间结构">
      <div class="dep-project-strip">
        <div class="dep-project-strip-main">
          <div class="dep-project-cover" aria-hidden="true">${t.imageUrl?`<img src="${a(t.imageUrl)}" alt="" />`:le("building-2",20)}</div>
          <div class="dep-project-root-copy">
            <strong class="dep-project-root-name">${a(t.name)}</strong>
            <span class="pacom-row-sub">${a(g)}</span>
            <span class="pacom-row-sub">${n.length} 栋楼宇 · ${p.length} 个已建楼层${p.length?` · 底图 ${b}/${p.length}`:""}</span>
          </div>
        </div>
        <button type="button" class="pacom-btn" data-open-edit-proj="1" ${d}>编辑项目</button>
      </div>
      ${n.length===0?`<div class="dep-empty-card">
            <div class="dep-empty-icon">${le("building-2",20)}</div>
            <strong class="dep-empty-title">尚未添加楼宇</strong>
            <span class="pacom-row-sub">添加楼宇时，可选择管理整栋或指定楼层。</span>
            ${m?`<a class="pacom-btn" href="${a(m)}" target="_blank" rel="noopener noreferrer">项目地图 ${le("map-pin",14)}</a>`:f?`<span class="pacom-row-sub" data-project-coords="${a(f)}">${le("map-pin",14)} 坐标：${a(f)}</span>`:""}
            <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-bld="1" ${c}>添加楼宇</button>
          </div>`:`<section class="dep-project-topology"><header><h2 class="pacom-section-title">空间拓扑</h2><div class="dep-tree-zoom"><output aria-label="当前缩放" data-tree-zoom-label>100%</output>${Wo()}</div></header><div class="dep-tree-frame"><div data-spatial-tree class="dep-spatial-children-scroll" tabindex="0" aria-label="${a(t.name)}的楼宇">
            <div class="dep-tree-scene"><svg class="dep-tree-edges" aria-hidden="true"></svg><div class="dep-tree-root" aria-current="true">${le("building-2",16)} ${a(t.name)}</div><ul class="dep-spatial-children">
              ${n.map($=>{const y=e.sortedBuildingFloors($.id),A=y.filter(w=>!!w.plan).length,x=$.managedFloorMode==="whole"?Cn($,y):[];return`<li class="dep-spatial-branch">
                  <article class="dep-building-card dep-project-building-card">
                    <button type="button" class="dep-project-building-open" data-drill-building="${a($.id)}" aria-label="进入 ${a($.name)} 楼层配置">
                      <span class="dep-building-stage">
                        ${$.imageUrl?`<img src="${a($.imageUrl)}" alt="" />`:`<span class="dep-project-building-no-image">${le("building-2",20)}<span>未上传楼宇图片</span></span>`}
                      </span>
                      <span class="dep-building-body">
                        <span class="dep-building-name"><span>${a($.name)}</span></span>
                        <span class="pacom-row-sub dep-project-managed-description">${a(as($,y))}</span>
                        <span class="pacom-row-sub">${y.length?`底图 ${A}/${y.length}${A===y.length?" · 已齐全":` · 待上传 ${y.length-A} 层`}`:"尚未添加楼层"}</span>
                      </span>
                      <span class="dep-building-arrow" aria-hidden="true">查看楼层 ${le("chevron-right",14)}</span>
                    </button>
                    <div class="dep-project-building-actions">
                      ${x.length?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-fill-missing-floors="${a($.id)}" ${d}>补齐 ${x.length} 个规划楼层</button>`:"<span></span>"}
                      <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-building="${a($.id)}" ${d}>编辑</button>
                    </div>
                  </article>
                </li>`}).join("")}
            </ul></div>
          </div></div><footer>${m?`<a class="pacom-btn" href="${a(m)}" target="_blank" rel="noopener noreferrer">查看项目地图 ${le("map-pin",14)}</a>`:f?`<span class="pacom-row-sub" data-project-coords="${a(f)}">${le("map-pin",14)} 坐标：${a(f)}</span>`:'<span class="pacom-row-sub">待补充项目位置</span>'}</footer></section>`}
    </section>
  `}function wl(e,t,n,o){const{canEdit:l,caps:d}=e,c=ya(l,d.spatial,"待后端空间建档接口对接"),p=e.sortedBuildingFloors(o.id),m=p.filter(r=>!r.plan),f=m.length,b=f===1?m[0]:null,g=p.filter(r=>e.tree.zones.filter(X=>X.floorId===r.id).length===0).length,$=o.managedFloorMode==="whole"?Cn(o,p):[],y=p.filter(r=>!r.areaSqm),A=y.filter(r=>r.kind==="above"?!0:r.kind==="below"?e.batchAreaIncludeBelow:r.kind==="roof"?e.batchAreaIncludeRoof:!1),x=e.floorListSearch.trim().toLowerCase(),w=p.filter(r=>{if(e.floorListFilter==="missing_plan"&&r.plan||e.floorListFilter==="missing_zone"&&e.tree.zones.filter(X=>X.floorId===r.id).length>0)return!1;if(x){const X=e.tree.zones.filter(te=>te.floorId===r.id).map(te=>te.name).join(" ");if(!`${r.name} ${X}`.toLowerCase().includes(x))return!1}return!0});return`
    <div class="dep-project-config dep-project-config--building">
    <div class="dep-drill-bar">
      <div class="dep-project-heading-copy">
        ${ns(t.name,o.name)}
        <div class="dep-project-heading-meta">
        ${n.length>1?`<select class="pacom-select" name="drillBuildingSelect" data-switch-drill-building aria-label="切换当前楼宇">
                 ${n.map(r=>`<option value="${a(r.id)}" ${r.id===o.id?"selected":""}>${a(r.name)}</option>`).join("")}
               </select>`:""}
        <span class="pacom-row-sub dep-project-managed-description">${a(as(o,p))}</span>
        </div>
      </div>
      <div class="pacom-unified-head-actions">
        <div class="dep-row-menu-wrap dep-l2-more-wrap">
          <button type="button" class="pacom-square-icon-btn" data-toggle-l2-more="1" aria-haspopup="menu" aria-expanded="${e.l2MoreOpen}" aria-label="更多楼宇操作" title="更多楼宇操作">
            ${le("more-horizontal",16)}
          </button>
          ${e.l2MoreOpen?`<div class="dep-row-menu" role="menu" style="min-width:148px;">
                   <button type="button" class="dep-row-menu-item" role="menuitem" data-edit-building="${a(o.id)}" ${c}>楼宇参数</button>
                   ${y.length>0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-batch-fill-area="${a(o.id)}" ${c}>批量填面积</button>`:""}
                   ${p.length>0&&$.length>0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-fill-missing-floors="${a(o.id)}" ${c}>补齐缺失 ${$.length} 层</button>`:""}
                   ${p.length>0&&f===0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-open-batch-modal="1" ${c}>批量替换底图</button>`:""}
                 </div>`:""}
        </div>
        ${p.length?`<button type="button" class="pacom-btn" data-open-new-floor="1" ${c}>新增楼层</button>`:""}
        ${b?`<label class="pacom-btn pacom-btn--primary dep-project-upload" style="opacity:${!l||!d.spatial?"0.45":"1"};">
                 <span>上传 ${a(b.name)} 底图</span>
                 <input type="file" class="dep-project-file-input" name="singleMissingPlan_${a(b.id)}" accept="image/*" data-upload-floor="${a(b.id)}" ${c} />
               </label>`:f>1?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-batch-modal="1" ${c}>批量上传底图</button>`:""}
      </div>
    </div>

    ${p.length===0?`
        <div class="dep-empty-card">
          <div class="dep-empty-icon">${le("layers",20)}</div>
          <strong class="dep-empty-title">${a(o.name)} 暂无楼层</strong>
          <span class="pacom-row-sub">先添加需要管理的楼层，再上传对应的平面底图。</span>
          <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-floor="1" ${c}>新增楼层</button>
        </div>`:`
        <div class="pacom-log-toolbar">
          <div class="pacom-log-filters">
            <div class="pacom-tabs" role="tablist" aria-label="楼层筛选">
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorListFilter==="all"}" data-floor-list-filter="all">全部 ${p.length}</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorListFilter==="missing_plan"}" data-floor-list-filter="missing_plan">缺底图 ${f}</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorListFilter==="missing_zone"}" data-floor-list-filter="missing_zone">缺功能区 ${g}</button>
            </div>
            <input class="pacom-input" name="floorListSearch" style="width:220px;" data-floor-list-search placeholder="搜索楼层或功能区…" value="${a(e.floorListSearch)}" aria-label="搜索楼层或功能区" />
          </div>
        </div>

        ${e.batchAreaOpen?`<form data-apply-batch-area="${a(o.id)}" class="pacom-card" style="padding:14px 16px; gap:10px;">
                 <div style="display:flex; align-items:flex-end; justify-content:space-between; gap:12px; flex-wrap:wrap;">
                   <div style="display:flex; align-items:flex-end; gap:14px; flex-wrap:wrap;">
                     <label class="dep-field" style="width:190px;">
                       <span class="dep-field-label">标准层面积 (m²)</span>
                       <input class="pacom-input" name="batchStdArea" type="number" step="0.1" min="1" placeholder="填写实际标准层面积" required ${c} />
                     </label>
                     <div style="display:flex; align-items:center; gap:14px; padding-bottom:6px; font-size:13px; color:var(--pacom-text-secondary); flex-wrap:wrap;">
                       <label style="display:inline-flex; align-items:center; gap:6px; cursor:pointer;"><input type="checkbox" name="incBelow" data-batch-area-opt="below" ${e.batchAreaIncludeBelow?"checked":""} />包含地下层</label>
                       <label style="display:inline-flex; align-items:center; gap:6px; cursor:pointer;"><input type="checkbox" name="incRoof" data-batch-area-opt="roof" ${e.batchAreaIncludeRoof?"checked":""} />包含屋面层 (RF)</label>
                     </div>
                   </div>
                   <div style="display:inline-flex; gap:8px;">
                     <button type="button" class="pacom-btn pacom-btn--sm" data-close-batch-area="1">取消</button>
                     <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${A.length===0||!l||!d.spatial?"disabled":""}>应用至 ${A.length} 个空缺层</button>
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
                ${w.length===0?'<tr><td colspan="6"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>当前筛选无匹配楼层</strong><span>可切换回「全部」查看已建楼层。</span></div></td></tr>':w.map(r=>{const X=e.tree.zones.filter(te=>te.floorId===r.id);return`
                            <tr style="cursor:pointer;" data-drill-floor="${a(r.id)}">
                              <td>
                                <div style="display:inline-flex; align-items:center; gap:8px;">
                                  <span class="pacom-dot ${r.plan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                  <strong>${a(r.name)}</strong>
                                </div>
                              </td>
                              <td><span class="pacom-row-sub">${r.areaSqm?`${r.areaSqm} m²`:"—"}</span></td>
                              <td><div class="dep-project-boundary-summary">${r.managementBoundary?.mode==="partial"?`<span>部分区域</span><span class="pacom-row-sub">${a(r.managementBoundary.areaName)}</span>${xa(r)?'<span class="pacom-badge pacom-badge--warning">边界待复核</span>':""}`:"<span>整层</span>"}</div></td>
                              <td>
                                <div style="display:inline-flex; align-items:center; gap:8px;">
                                  ${r.plan?`<button type="button" class="dep-floor-thumb" data-open-lightbox="1" data-lb-title="${a(o.name)} ${a(r.name)} 平面底图" data-lb-src="${a(r.plan.imageUrl)}" title="查看大图"><img src="${a(r.plan.imageUrl)}" alt="${a(r.name)}" /></button>
                                         <span class="pacom-badge ${e.planChangeAlerts[r.id]?"pacom-badge--warning":"pacom-badge--online"}">${e.planChangeAlerts[r.id]?"换图待核对":"已就绪"}</span>`:'<span class="pacom-badge pacom-badge--warning">待上传</span>'}
                                  <label class="pacom-btn pacom-btn--ghost pacom-btn--sm dep-project-upload" data-stop-row="1" style="opacity:${!l||!d.spatial?"0.45":"1"};">
                                    <span>${r.plan?"替换":"上传"}</span>
                                    <input type="file" class="dep-project-file-input" name="floorPlan_${a(r.id)}" accept="image/*" data-upload-floor="${a(r.id)}" ${c} />
                                  </label>
                                </div>
                              </td>
                              <td>
                                ${X.length>0?`<span>${X.length} 区</span> <span class="pacom-row-sub" style="margin-left:4px;">${a(X.slice(0,2).map(te=>te.name.replace(new RegExp(`^${r.name}\\s*`,"i"),"")).join("、"))}${X.length>2?"…":""}</span>`:'<span class="pacom-row-sub">未划分</span>'}
                              </td>
                              <td>
                                <div style="display:flex; justify-content:flex-end; gap:6px;">
                                  <button type="button" class="pacom-btn pacom-btn--sm" data-drill-floor-btn="${a(r.id)}">${l?"配置楼层":"查看楼层"}</button>
                                </div>
                              </td>
                            </tr>`}).join("")}
              </tbody>
            </table>
          </div>
          <div class="pacom-table-footer">
            <span>显示 ${w.length} / ${p.length} 层 ｜ 已传底图 ${p.length-f} 层</span>
          </div>
        </div>`}
    </div>
  `}function xl(e,t,n,o,l,d,c){const{canEdit:p,caps:m}=e,f=ya(p,m.spatial,"待后端空间建档接口对接"),b=ya(p,m.floorDocs,"待后端工程资料接口对接"),g=e.tree.zones.filter(w=>w.floorId===l.id),$=e.floorDocs.filter(w=>w.floorId===l.id),y=e.floorDevices.filter(w=>w.floorId===l.id),A=o.filter(w=>w.id!==l.id),x=p&&m.spatial;return`
    <div class="dep-project-config dep-project-config--floor">
    <div class="dep-drill-bar">
      <div class="dep-project-heading-copy">
        ${ns(t.name,n.name,l.name)}
        <div class="dep-project-heading-meta">
          <span class="pacom-row-sub">${l.plan?`底图 v${l.plan.planVersion}`:"待上传底图"} · ${g.length} 个功能区</span>
        </div>
      </div>
      ${l.plan?`<div class="pacom-unified-head-actions">
        <button type="button" class="pacom-btn" data-jump-floor-marking="${a(l.id)}">前往设备标记 →</button>
      </div>`:""}
    </div>

    <div class="dep-floor-workbench">
      <div class="dep-fit-area">${Ho(o,l.id,"drill-floor-btn")}${l.plan?Wo():""}</div>
      <button type="button" data-floor-inspector class="pacom-btn dep-inspector-switch" aria-expanded="true">收起详情</button>
      ${l.plan?d(l):""}
    <div class="dep-plan-preview-box" ${x?`data-single-floor-drop="${a(l.id)}"`:""}>
      ${l.plan?`<div class="dep-plan-toolbar">
        <button type="button" class="dep-plan-tool-btn" data-open-lightbox="1" data-lb-title="${a(n.name)} ${a(l.name)} 平面底图" data-lb-src="${a(l.plan.imageUrl)}">查看大图</button>
        <label class="dep-plan-tool-btn dep-project-upload" style="opacity:${x?"1":"0.45"};">
          <span>替换底图</span>
          <input type="file" class="dep-project-file-input" name="floorPlanDrop_${a(l.id)}" accept="image/*" data-upload-floor="${a(l.id)}" ${f} />
        </label>
        ${l.managementBoundary?.mode==="partial"||g.some(w=>w.outline)?"":`<button type="button" class="dep-plan-tool-btn" style="color:var(--pacom-status-critical);" data-clear-floor-plan="${a(l.id)}" ${f}>移除底图</button>`}
      </div>`:""}
      ${l.plan?c(l):`<div class="dep-plan-empty-drop">
               <div class="dep-empty-icon">${le("upload",20)}</div>
               <strong style="font-size:14px; font-weight:450; color:var(--pacom-text-primary);">${a(l.name)} 尚未上传平面底图</strong>
               <span class="pacom-row-sub">${x?"拖拽图片到此处，或选择文件。支持 WebP / PNG / JPG。":p?"底图上传功能暂不可用。":"可由具有编辑权限的成员上传底图。"}</span>
               ${x?`<label class="pacom-btn pacom-btn--primary dep-project-upload">
                 <span>选择平面图文件</span>
                 <input type="file" class="dep-project-file-input" name="floorPlanEmpty_${a(l.id)}" accept="image/*" data-upload-floor="${a(l.id)}" ${f} />
               </label>`:""}
             </div>`}
    </div>

    ${l.plan?"":d(l)}
    </div>

    <section class="pacom-section">
      <div class="pacom-section-head">
        <h2 class="pacom-section-title">楼层属性与空间划分</h2>
        <span class="pacom-row-sub">已关联 ${y.length} 台设备 ｜ ${g.length} 个功能区</span>
      </div>
      <div class="pacom-settings-card">
        <div class="pacom-setting-row pacom-setting-row--end">
          <form data-save-floor="${a(l.id)}" style="display:flex; align-items:flex-end; gap:12px; flex-wrap:wrap; flex:1;">
            <label class="dep-field" style="width:120px;">
              <span class="dep-field-label">楼层名称</span>
              <input class="pacom-input" name="fName" value="${a(l.name)}" required ${f} />
            </label>
            <label class="dep-field" style="width:150px;">
              <span class="dep-field-label">建筑面积 (m²)</span>
              <input class="pacom-input" name="fArea" type="number" step="0.1" value="${a(l.areaSqm??"")}" placeholder="选填" ${f} />
            </label>
            <button type="submit" class="pacom-btn" ${f}>保存属性</button>
          </form>
          <button type="button" class="pacom-btn pacom-btn--danger" data-delete-floor="${a(l.id)}" ${!p||!m.spatial||y.length>0?`disabled title="${y.length>0?`已关联 ${y.length} 台设备，请先解绑后再删除`:p?"待后端空间建档接口对接":"当前角色为只读权限"}"`:""}>删除楼层</button>
        </div>

        <div class="pacom-setting-row" style="justify-content:space-between; gap:12px;">
          <div style="display:flex; align-items:center; gap:8px;">
            <div class="pacom-tabs" role="tablist" aria-label="楼层附属配置">
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorDetailTab==="zones"}" data-floor-detail-tab="zones">功能区（${g.length}）</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorDetailTab==="docs"}" data-floor-detail-tab="docs">工程资料（${$.length}）</button>
            </div>
            ${wa("功能区与工程资料说明","功能区用于按办公区、实验区、会议室等逻辑范围归类设备与策略；跨楼层复用名称和类型，轮廓在各层图纸上分别绘制。")}
          </div>
          ${e.floorDetailTab==="zones"?g.length>0&&A.length>0?`<button type="button" class="pacom-btn" data-open-copy-zones="${a(l.id)}" ${f}>复用至其他层…</button>`:"":`<label class="pacom-btn" style="cursor:${!p||!m.floorDocs?"not-allowed":"pointer"}; opacity:${!p||!m.floorDocs?"0.45":"1"};">
                   <span>+ 关联文件</span>
                   <input type="file" name="attachDoc_${a(l.id)}" accept=".pdf,.xlsx,.xls,.csv,.doc,.docx,.dwg,.png,.jpg,.jpeg,.webp,.txt" data-attach-doc="${a(l.id)}" style="display:none;" ${b} />
                 </label>`}
        </div>

        ${e.floorDetailTab==="zones"?`
              ${g.length===0?`
                  <div class="pacom-setting-row" style="flex-direction:column; align-items:flex-start; gap:10px;">
                    <span class="pacom-row-sub">可用模板批量添加功能区名称，再在图上绘制轮廓。</span>
                    <div style="display:flex; flex-wrap:wrap; gap:8px;">
                      ${Zo.map(w=>`<button type="button" class="pacom-btn pacom-btn--sm" data-apply-zone-tpl="${a(w.key)}" data-tpl-floor="${a(l.id)}" ${f}>+ ${a(w.label)}</button>`).join("")}
                    </div>
                  </div>`:g.map(w=>e.editingZoneId===w.id?`
                            <form class="pacom-setting-row" style="gap:10px; justify-content:flex-start; align-items:flex-end;" data-save-edit-zone="${a(w.id)}" data-zone-floor="${a(l.id)}">
                              <label class="dep-field" style="width:220px;">
                                <span class="dep-field-label">功能区名称</span>
                                <input class="pacom-input" name="zName" maxlength="80" value="${a(w.name)}" required ${f} />
                              </label>
                              <label class="dep-field" style="width:140px;">
                                <span class="dep-field-label">空间类型</span>
                                <select class="pacom-select" name="zCat" ${f}>
                                  ${Object.keys(Ra).map(r=>`<option value="${r}" ${w.category===r?"selected":""}>${Ra[r]}</option>`).join("")}
                                </select>
                              </label>
                              <button type="submit" class="pacom-btn pacom-btn--primary" ${f}>保存</button>
                              <button type="button" class="pacom-btn" data-cancel-edit-zone="1">取消</button>
                            </form>`:`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">${a(w.name)} <span class="pacom-badge pacom-badge--neutral">${a(Ra[w.category]??w.category)}</span></span><span class="pacom-row-sub">${w.outline?Na(w,l)?"轮廓待复核":"已绘制轮廓":"待绘制"}</span>
                              </div>
                              <div class="pacom-setting-control">
                                ${l.plan?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-zone-list-draw="${a(w.id)}" ${xa(l)?'disabled title="请先复核管理边界"':f}>${w.outline?Na(w,l)?"复核轮廓":"编辑轮廓":"绘制轮廓"}</button>`:""}
                                <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-zone="${a(w.id)}" ${f}>编辑资料</button>
                                <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-zone="${a(w.id)}" ${f}>删除</button>
                              </div>
                            </div>`).join("")}
              <form class="pacom-setting-row" style="gap:10px; justify-content:flex-start; align-items:flex-end;" data-add-zone="${a(l.id)}">
                <label class="dep-field" style="width:240px;">
                  <span class="dep-field-label">新增功能区</span>
                  <input class="pacom-input" name="zoneName" maxlength="80" placeholder="如：${a(l.name)} 东侧实验区" required ${f} />
                </label>
                <label class="dep-field" style="width:140px;">
                  <span class="dep-field-label">空间类型</span>
                  <select class="pacom-select" name="zoneCat" ${f}>
                    ${Object.keys(Ra).map(w=>`<option value="${w}">${Ra[w]}</option>`).join("")}
                  </select>
                </label>
                <button type="submit" class="pacom-btn" ${f}>+ 添加功能区</button>
              </form>`:$.length===0?'<div class="pacom-setting-row"><span class="pacom-row-sub">本层暂无关联竣工图纸或设备手册，可点击右上角「+ 关联文件」挂载。</span></div>':$.map(w=>`
                    <div class="pacom-setting-row">
                      <div class="pacom-setting-meta">
                        <span class="pacom-setting-title">${a(w.name)}</span>
                        <span class="pacom-row-sub">${a(w.boundScope)} · ${w.planVersion?`关联底图 v${w.planVersion}`:"未记录底图版本"} ｜ ${a(w.size)} ｜ ${a(w.updatedAt)}</span>
                      </div>
                      <div class="pacom-setting-control">
                        <select class="pacom-select" name="docCat_${a(w.id)}" data-doc-category="${a(w.id)}" aria-label="资料分类" style="width:108px;" ${ya(p,m.manageDocs,"待后端资料分类接口对接")}>
                          ${nl.map(r=>`<option value="${r}" ${w.category===r?"selected":""}>${r}</option>`).join("")}
                        </select>
                        <button type="button" class="pacom-btn pacom-btn--sm" data-preview-doc="${a(w.id)}">${w.fileUrl?"打开":"查阅"}</button>
                        <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-doc="${a(w.id)}" ${ya(p,m.manageDocs,"待后端工程资料删除接口对接")}>删除</button>
                      </div>
                    </div>`).join("")}
      </div>
    </section>
    </div>
  `}function Sn(e,t,n){const o=e.projects.find(c=>c.id===t?.projectId);if(!o)return{level:"overview",projectId:(e.projects.find(p=>p.id===n)??e.projects[0])?.id??""};const l=e.buildings.find(c=>c.id===t?.buildingId&&c.projectId===o.id);if(!l||t?.level==="overview")return{level:"overview",projectId:o.id};const d=e.floors.find(c=>c.id===t?.floorId&&c.buildingId===l.id);return!d||t?.level!=="floor"?{level:"building",projectId:o.id,buildingId:l.id}:{level:"floor",projectId:o.id,buildingId:l.id,floorId:d.id}}function tn(e,t){e.selected=t,e.insertAfter=void 0;const n=e.vertices[t];n&&(e.cursor={...n})}function Sl(e,{floor:t,zones:n}){const o=n.find(l=>l.id===e.id);return(!e.id||!!o)&&e.revision===(o?.revision??0)&&e.planVersion===t.plan?.planVersion&&e.boundaryRevision===(t.managementBoundary?.revision??0)}const za=e=>Math.round(Math.max(0,Math.min(1,e))*1e4)/1e4,Il={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},In=e=>`left:${e.x*100}%;top:${e.y*100}%`;function kl(){const e=new Map,t=new Map;function n(d,c){if(!d.plan)return;const p=structuredClone(c?.outline?.vertices??[]);e.set(d.id,{id:c?.id,name:c?.name??"",category:c?.category??"office",revision:c?.revision??0,planVersion:d.plan.planVersion,boundaryRevision:d.managementBoundary?.revision??0,vertices:p,history:[],selected:-1,cursor:p.at(-1)??{x:.5,y:.5},saving:!1,error:""}),c&&t.set(d.id,c.id)}function o(d){const{floor:c,zones:p,devices:m,canWrite:f}=d;if(!c.plan)return"";const b=e.get(c.id),g=b&&f(b.id)?b:void 0,$=p.find(X=>X.id===t.get(c.id)),y=xa(c),A=!!(g&&(g.conflict||!Sl(g,d))),x=!!g&&!A,w=p.filter(X=>X.outline).length,r=g?.saving?" disabled":"";return`<section class="dep-zone-studio" data-zone-workspace="${a(c.id)}" aria-label="楼层功能区图纸">
      <div class="dep-zone-tools">
        ${g?`<strong>${g.id?"编辑功能区":"绘制功能区"}</strong>`:`${p.length>6?'<input class="pacom-input" type="search" placeholder="搜索功能区" aria-label="搜索本层功能区" data-zone-search>':""}<label class="dep-zone-choice">功能区
          <select class="pacom-select" data-zone-choice>
            <option value="">全部功能区（${p.length}）</option>
            ${p.map(X=>`<option value="${a(X.id)}"${X.id===$?.id?" selected":""}>${a(X.name)}${X.outline?Na(X,c)?" · 待复核":"":" · 待绘制"}</option>`).join("")}
          </select></label>
          ${$&&f($.id)?`<button type="button" class="pacom-btn" data-zone-edit${y?" disabled":""}>${$.outline?Na($,c)?"复核轮廓":"编辑轮廓":"绘制轮廓"}</button>
            <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-remove>删除功能区</button>`:""}
          ${f()?`<button type="button" class="pacom-btn" data-zone-new${y?" disabled":""}>绘制功能区</button>`:""}`}
      </div>
      ${x?`<div class="dep-zone-tools">
        <label class="dep-boundary-field"><span>功能区名称</span><input class="pacom-input" maxlength="80" data-zone-name value="${a(g.name)}"${r}></label>
        <label class="dep-boundary-field"><span>空间类型</span><select class="pacom-select" data-zone-type${r}>${Object.entries(Ra).map(([X,te])=>`<option value="${X}"${g.category===X?" selected":""}>${te}</option>`).join("")}</select></label>
      </div>`:""}
      <div class="dep-zone-paper"><div class="dep-zone-image">
        <img src="${a(c.plan.imageUrl)}" alt="${a(c.name)} 平面底图" draggable="false">
        ${no(c,p,{selectedId:$?.id,omitId:x?g.id:void 0,action:g?void 0:"pick-zone",labels:!g})}
        ${m.filter(X=>X.floorId===c.id&&X.planPoint).map(X=>`<span class="dep-zone-device" data-zone-device="${a(X.id)}" style="${In(X.planPoint)}" title="${a(X.name)}"></span>`).join("")}
        ${x?`<div class="dep-zone-draw" data-zone-canvas tabindex="0" aria-label="功能区图纸。方向键移动光标，回车落点。">
          <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true"><polygon class="plan-zone-shape is-selected" data-zone-line /></svg>
          <div data-zone-handles aria-hidden="true"></div><span class="dep-zone-cursor" data-zone-cursor></span>
        </div>`:""}
      </div></div>
      ${A?`<p role="status">图纸、边界或功能区已更新。请重新载入后核对轮廓。</p>
        <div class="dep-zone-tools"><button type="button" class="pacom-btn" data-zone-reload>载入最新图纸</button><button type="button" class="pacom-btn" data-zone-cancel>取消</button></div>`:""}
      ${x?`<p class="pacom-row-sub">沿边线依次点选顶点。可拖动顶点，或选中顶点后在图上点选新位置。键盘用方向键移动，回车落点。</p>
        <div class="dep-zone-tools">
          <select class="pacom-select" data-zone-vertex aria-label="选择要编辑的顶点"${r}></select>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-insert${r}>在其后加点</button>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-drop-vertex${r}>删除顶点</button>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-undo${r}>撤销</button>
          <span class="pacom-row-sub" data-zone-count aria-live="polite"></span>
        </div>
        <p class="dep-boundary-error" role="status" data-zone-error></p>
        <div class="dep-zone-tools dep-zone-commit"><button type="button" class="pacom-btn" data-zone-cancel${r}>取消</button>
          <button type="button" class="pacom-btn pacom-btn--primary" data-zone-save>${g.saving?"保存中…":"保存功能区"}</button></div>`:!A&&(y||w<p.length)?`<p class="pacom-row-sub">${y?"请先在管理边界中复核新图纸，再编辑功能区。":`本层有 ${p.length-w} 个功能区待绘制。`}</p>`:""}
    </section>`}function l(d,c,p){const{floor:m,zones:f}=c,b=d.querySelector("[data-zone-workspace]");if(!b||b.dataset.zoneWorkspace!==m.id)return;const g=S=>b.querySelector(S),$=S=>{b.isConnected&&(b.outerHTML=o(c),l(d,c,p),d.querySelector(S)?.focus())},y=S=>{t.set(m.id,S),$("[data-zone-choice]")};g("[data-zone-search]")?.addEventListener("input",S=>{const _=S.currentTarget.value.trim().toLowerCase();b.querySelectorAll("[data-zone-choice] option").forEach(ee=>{ee.hidden=!!ee.value&&!ee.text.toLowerCase().includes(_)})}),g("[data-zone-choice]")?.addEventListener("change",S=>y(S.currentTarget.value)),b.querySelectorAll("[data-pick-zone]").forEach(S=>S.addEventListener("click",()=>y(S.dataset.pickZone)));const A=f.find(S=>S.id===t.get(m.id));g("[data-zone-new]")?.addEventListener("click",()=>{n(m),$("[data-zone-name]")}),g("[data-zone-edit]")?.addEventListener("click",()=>{n(m,A),$("[data-zone-name]")}),g("[data-zone-remove]")?.addEventListener("click",()=>{A&&p.remove(A)}),g("[data-zone-cancel]")?.addEventListener("click",()=>{e.delete(m.id),$("[data-zone-choice]")}),g("[data-zone-reload]")?.addEventListener("click",async()=>{e.delete(m.id),await p.reload()});const x=e.get(m.id),w=g("[data-zone-canvas]");if(!x||!w)return;const r=x,X=g("[data-zone-vertex]"),te=g("[data-zone-save]"),M=g("[data-zone-name]"),L=g("[data-zone-type]"),ie=g("[data-zone-drop-vertex]"),de=g("[data-zone-insert]"),Le=g("[data-zone-undo]"),ae=g("[data-zone-handles]"),ke=g("[data-zone-line]"),ve=g("[data-zone-cursor]"),Ie=g("[data-zone-error]"),Me=g("[data-zone-count]");function qe(S){ke.setAttribute("points",Xn(S)),ae.innerHTML=S.map((_,ee)=>`<i class="dep-zone-handle${ee===r.selected?" is-selected":""}" style="${In(_)}"></i>`).join(""),ve.style.cssText=In(r.cursor)}function je(){qe(r.vertices);const S=r.insertAfter===void 0?"新增顶点":`在顶点 ${r.insertAfter+1} 后新增`;X.innerHTML=`<option value="-1">${S}</option>`+r.vertices.map((ee,xe)=>`<option value="${xe}">顶点 ${xe+1}</option>`).join(""),X.value=String(r.selected),ie.disabled=r.saving||r.selected<0,de.disabled=ie.disabled||r.vertices.length>=on,Le.disabled=r.saving||!r.history.length,Me.textContent=`${r.vertices.length} 个顶点`;const _=xs(m,f,r.vertices,r.id);Ie.textContent=r.error||(r.vertices.length>=3?_:""),Ie.hidden=!Ie.textContent,te.disabled=r.saving||!r.name.trim()||!!_}function Ge(S,_){r.history.push(r.vertices),r.vertices=S,tn(r,_),r.error="",je()}function $e(S){if(!r.saving)if(r.cursor=S,r.selected>=0){const _=r.vertices[r.selected];(_.x!==S.x||_.y!==S.y)&&Ge(r.vertices.map((ee,xe)=>xe===r.selected?S:ee),r.selected)}else if(r.vertices.length<on){const _=[...r.vertices];_.splice(r.insertAfter===void 0?_.length:r.insertAfter+1,0,S),Ge(_,-1)}else r.error=`最多可绘制 ${on} 个顶点。`,je()}const ue=S=>{const _=w.getBoundingClientRect();return{x:za((S.clientX-_.left)/_.width),y:za((S.clientY-_.top)/_.height)}};let k;w.addEventListener("pointerdown",S=>{if(S.button!==0||r.saving||k)return;S.preventDefault(),w.focus({preventScroll:!0});const _=ue(S),ee=w.getBoundingClientRect();let xe=-1,Ve=S.pointerType==="touch"?13:8;r.vertices.forEach((De,Z)=>{const oe=Math.hypot((_.x-De.x)*ee.width,(_.y-De.y)*ee.height);oe<Ve&&(xe=Z,Ve=oe)}),xe>=0&&tn(r,xe),k={id:S.pointerId,vertex:xe,x:S.clientX,y:S.clientY},w.setPointerCapture(S.pointerId),je()}),w.addEventListener("pointermove",S=>{if(k?.id!==S.pointerId||k.vertex<0)return;const _=ue(S);qe(r.vertices.map((ee,xe)=>xe===k.vertex?_:ee))}),w.addEventListener("pointerup",S=>{if(k?.id!==S.pointerId)return;const _=Math.hypot(S.clientX-k.x,S.clientY-k.y)>2;k.vertex<0||_?$e(ue(S)):je(),k=void 0}),w.addEventListener("pointercancel",()=>{k=void 0,je()}),w.addEventListener("keydown",S=>{if(r.saving)return;const _=Il[S.key];if(_){S.preventDefault();const ee=S.shiftKey?.05:.01;r.cursor={x:za(r.cursor.x+_[0]*ee),y:za(r.cursor.y+_[1]*ee)},ve.style.cssText=In(r.cursor)}else(S.key==="Enter"||S.key===" ")&&(S.preventDefault(),$e({...r.cursor}))}),X.addEventListener("change",()=>{tn(r,Number(X.value)),je(),w.focus()}),M.addEventListener("input",()=>{r.name=M.value,je()}),L.addEventListener("change",()=>{r.category=L.value}),de.addEventListener("click",()=>{const S=r.selected,_=r.vertices[S],ee=r.vertices[(S+1)%r.vertices.length];tn(r,-1),r.insertAfter=S,r.cursor={x:za((_.x+ee.x)/2),y:za((_.y+ee.y)/2)},je(),w.focus()}),ie.addEventListener("click",()=>{Ge(r.vertices.filter((S,_)=>_!==r.selected),-1),w.focus()}),Le.addEventListener("click",()=>{r.vertices=r.history.pop(),tn(r,-1),r.error="",je(),w.focus()}),te.addEventListener("click",async()=>{if(!(te.disabled||r.saving)){r.saving=!0;for(const S of b.querySelectorAll("input,select,button"))S.disabled=!0;te.textContent="保存中…";try{const S=await p.save({id:r.id,name:r.name.trim(),category:r.category,floorId:m.id,expectedRevision:r.revision,drawing:{vertices:structuredClone(r.vertices),expectedPlanVersion:r.planVersion,expectedBoundaryRevision:r.boundaryRevision}});e.get(m.id)===r&&e.delete(m.id),t.set(m.id,S.id),p.saved(S)}catch(S){r.saving=!1,r.conflict=[404,409,412].includes(Number(S?.status))||/^(404|409|412) /.test(String(S instanceof Error?S.message:S)),r.error=(S instanceof Error?S.message:String(S)).replace(/^\d{3} [A-Z_]+: /,""),b.isConnected?$(r.conflict?"[data-zone-reload]":"[data-zone-name]"):d.querySelector("[data-zone-workspace]")?.dataset.zoneWorkspace===m.id&&await p.reload()}}}),je()}return{render:o,bind:l,open(d,c){e.has(d.id)||n(d,c)},removed(d,c){e.get(d)?.id===c&&e.delete(d),t.get(d)===c&&t.delete(d)}}}const kn=e=>Math.round(Math.max(0,Math.min(1,e))*1e4)/1e4;function os(e,t){const n=e.map(({x:c,y:p})=>`${c*1e3},${p*1e3}`).join(" "),o=e.length>=3?`<polygon class="dep-boundary-outline" points="${n}"/>`:`<polyline class="dep-boundary-outline" points="${n}"/>`,l=e.map(({x:c,y:p})=>`<circle class="dep-boundary-vertex" cx="${c*1e3}" cy="${p*1e3}" r="7" />`).join(""),d=t?`<circle class="dep-boundary-cursor" cx="${t.x*1e3}" cy="${t.y*1e3}" r="12" />`:"";return o+l+d}function Fn(e){return!e.saving&&(e.mode==="whole"||e.areaName.trim().length>0&&e.areaName.trim().length<=80&&Zn(e.vertices))}function Fo(e){const t=e.managementBoundary,n=t?.mode==="partial"?structuredClone(t.vertices):[];return{expectedPlanVersion:e.plan?.planVersion??0,expectedBoundaryRevision:t?.revision??0,mode:e.plan?"partial":"whole",areaName:t?.mode==="partial"?t.areaName:"",vertices:structuredClone(n),saving:!1,error:""}}function ss(e,t){return t.expectedPlanVersion===(e.plan?.planVersion??0)&&t.expectedBoundaryRevision===(e.managementBoundary?.revision??0)}function jl(e,t){if(!ss(e,t))return`<div class="dep-boundary-editor">
      <p role="status">楼层图纸或管理边界已变更。请在最新图纸上重新核对后保存。</p>
      <button type="button" class="pacom-btn" data-boundary-reset>载入最新版本</button>
      <button type="button" class="pacom-btn pacom-btn--ghost" data-boundary-cancel>取消</button>
    </div>`;const o=t.mode==="partial",l=t.saving?" disabled":"";return`<div class="dep-boundary-editor">
    <label class="dep-boundary-field">
      <span>管理方式</span>
      <select class="pacom-select" data-boundary-mode${l}>
        <option value="whole"${o?"":" selected"}>整层</option>
        <option value="partial"${o?" selected":""}${e.plan?"":" disabled"}>部分区域</option>
      </select>
    </label>
    ${o&&e.plan?`
      <label class="dep-boundary-field">
        <span>区域名称</span>
        <input class="pacom-input" data-boundary-name maxlength="80" value="${a(t.areaName)}"${l} />
      </label>
      <p class="pacom-row-sub" data-boundary-instructions>在图纸上依次点选至少三个顶点。键盘聚焦图纸后，用方向键移动，回车添加。</p>
      <div class="dep-boundary-viewport">
        <div class="dep-boundary-map">
          <img src="${a(e.plan.imageUrl)}" alt="${a(e.name)} 楼层图" />
          <svg data-boundary-canvas viewBox="0 0 1000 1000" preserveAspectRatio="none" tabindex="0" aria-label="管理边界图纸。方向键移动，回车添加顶点。">${os(t.vertices)}</svg>
        </div>
      </div>
      <div class="dep-boundary-editor-tools">
        <span class="pacom-row-sub" data-boundary-count aria-live="polite">${t.vertices.length} 个顶点</span>
        <div>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-boundary-undo${t.vertices.length&&!t.saving?"":" disabled"}>撤销上一步</button>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-boundary-redraw${l}>重新绘制</button>
        </div>
      </div>
    `:""}
    <p class="dep-boundary-error" data-boundary-error role="alert"${t.error?"":" hidden"}>${a(t.error)}</p>
    <div class="dep-boundary-actions">
      <button type="button" class="pacom-btn" data-boundary-cancel${l}>取消</button>
      <button type="button" class="pacom-btn pacom-btn--primary" data-boundary-save${Fn(t)?"":" disabled"}>${t.saving?"保存中…":"保存管理边界"}</button>
    </div>
  </div>`}function El(){const e=new Map;function t(o,l){const d=o.managementBoundary,c=l?e.get(o.id):void 0,p=xa(o),m=d?.mode==="partial"?`${d.areaName} · 部分区域${p?" · 待复核":""}`:"整层";return`<section class="pacom-settings-card dep-boundary-panel" data-floor-management-boundary="${a(o.id)}" data-boundary-plan-version="${o.plan?.planVersion??0}" data-boundary-revision="${d?.revision??0}" aria-label="管理边界">
      <div class="dep-boundary-heading">
        <div>
          <h3>管理边界</h3>
          <p class="pacom-row-sub">${a(m)}</p>
        </div>
        ${!c&&l&&o.plan?`<button type="button" class="pacom-btn" data-boundary-open>${p?"复核边界":"设置边界"}</button>`:""}
      </div>
      ${o.plan?"":'<p class="pacom-row-sub">上传楼层图后可设置部分区域。</p>'}
      ${p&&!c?'<p class="pacom-row-sub">图纸已更换，复核前暂停设备与灯点落图。</p>':""}
      ${c?jl(o,c):""}
    </section>`}function n(o,l,d,c){const p=o.querySelector("[data-floor-management-boundary]");if(!p||p.dataset.floorManagementBoundary!==l.id||!d)return;function m(M){p?.isConnected&&(p.outerHTML=t(l,d),n(o,l,d,c),M&&o.querySelector(M)?.focus())}p.querySelector("[data-boundary-open]")?.addEventListener("click",()=>{e.set(l.id,Fo(l)),m("[data-boundary-mode]")}),p.querySelector("[data-boundary-reset]")?.addEventListener("click",()=>{e.set(l.id,Fo(l)),m("[data-boundary-mode]")}),p.querySelector("[data-boundary-cancel]")?.addEventListener("click",()=>{e.delete(l.id),m("[data-boundary-open]")});const f=e.get(l.id);if(!f||!ss(l,f))return;const b=f,g=p.querySelector("[data-boundary-canvas]"),$=p.querySelector("[data-boundary-save]"),y=p.querySelector("[data-boundary-undo]"),A=p.querySelector("[data-boundary-count]"),x=p.querySelector("[data-boundary-error]");let w=b.vertices.at(-1)??{x:.5,y:.5},r=!1;function X(){g&&(g.innerHTML=os(b.vertices,r?w:void 0)),$&&($.disabled=!Fn(b)),y&&(y.disabled=!b.vertices.length||b.saving),A&&(A.textContent=`${b.vertices.length} 个顶点`),x&&(x.textContent=b.error,x.hidden=!b.error)}function te(M){b.saving||(b.vertices.length>=on?b.error=`边界最多可添加 ${on} 个顶点。`:(b.vertices.push(M),b.error=b.vertices.length>=3&&!Zn(b.vertices)?"边线交叉、重合或无法围成有效区域。请撤销上一步或继续调整。":""),X())}p.querySelector("[data-boundary-mode]")?.addEventListener("change",M=>{b.mode=M.currentTarget.value==="whole"?"whole":"partial",b.error="",m("[data-boundary-mode]")}),p.querySelector("[data-boundary-name]")?.addEventListener("input",M=>{b.areaName=M.currentTarget.value,$&&($.disabled=!Fn(b))}),p.querySelector("[data-boundary-redraw]")?.addEventListener("click",()=>{b.vertices=[],b.error="",X(),g?.focus()}),y?.addEventListener("click",()=>{b.vertices.pop(),b.error=b.vertices.length>=3&&!Zn(b.vertices)?"请继续调整边界顶点。":"",X(),y.disabled&&g?.focus()}),g?.addEventListener("click",M=>{const L=g.getBoundingClientRect();!L.width||!L.height||(w={x:kn((M.clientX-L.left)/L.width),y:kn((M.clientY-L.top)/L.height)},te(w))}),g?.addEventListener("focus",()=>{r=!0,X()}),g?.addEventListener("blur",()=>{r=!1,X()}),g?.addEventListener("keydown",M=>{if(b.saving)return;if(M.key==="Enter"||M.key===" "){M.preventDefault(),te({...w});return}const ie={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[M.key];if(!ie)return;M.preventDefault();const de=M.shiftKey?.05:.01;w={x:kn(w.x+ie[0]*de),y:kn(w.y+ie[1]*de)},X()}),$?.addEventListener("click",async()=>{if(!Fn(b))return;b.saving=!0,m();let M;try{M=await c({floorId:l.id,expectedPlanVersion:b.expectedPlanVersion,expectedBoundaryRevision:b.expectedBoundaryRevision,boundary:b.mode==="whole"?{mode:"whole"}:{mode:"partial",areaName:b.areaName.trim(),vertices:structuredClone(b.vertices)}}),e.get(l.id)===b&&e.delete(l.id)}catch(ae){b.error=(ae instanceof Error?ae.message:String(ae)).replace(/^\d{3} [A-Z_]+: /,""),b.saving=!1}const L=o.querySelector("[data-floor-management-boundary]");if(!L||L.dataset.floorManagementBoundary!==l.id)return;const ie=Number(L.dataset.boundaryPlanVersion),de=Number(L.dataset.boundaryRevision);if(ie!==b.expectedPlanVersion||de!==b.expectedBoundaryRevision&&de!==M?.managementBoundary?.revision)return;const Le=M??l;L.outerHTML=t(Le,d),n(o,Le,d,c),o.querySelector(M?"[data-boundary-open]":"[data-boundary-save]")?.focus()})}return{render:t,bind:n}}function Mo(e,t){const n=t?`${t}：`:"",{status:o,detail:l}=ea(e);return o==="forbidden"?{state:"forbidden",message:`${n}无权查看设备列表（403）`}:{state:"error",message:`${n}设备列表加载失败：${l}`}}function Qt(e,t,n){return e?t?"":`disabled title="${a(n)}"`:'disabled title="当前角色为只读权限"'}function Ao(e){const t=new FormData(e),n=t.get("bFloorMode");return{name:String(t.get("bName")??"").trim(),area:String(t.get("bArea")??"").trim(),stdFloorArea:String(t.get("bStdFloorArea")??"").trim(),above:String(t.get("bAbove")??"").trim(),below:String(t.get("bBelow")??"").trim(),hasRoof:t.has("bRoof"),floorMode:n==="whole"||n==="selected"?n:"",selectedFloors:String(t.get("bSelectedFloors")??"").trim()}}const Ll="pacom.web.deployState.v2";function Fl(e){try{if(typeof sessionStorage<"u"){const t=sessionStorage.getItem(e);if(t)return JSON.parse(t)}}catch{}return{}}async function Ml(e,t,n){let o=n;const l=tl(t),d=gl(),c=El(),p=kl(),m=[Ll,t.mode,t.getActiveOrganizationId?.()??"",o.userId].map(encodeURIComponent).join(":"),f=Fl(m),b=new URLSearchParams(window.location.hash.split("?")[1]??""),g=b.get("sec"),$=b.get("floor");let y=g?g==="floorplan"||g==="devices"?"device_marking":g==="inventory"?"device_list":g==="groups"?"device_groups":g==="network"||g==="network_topo"?"device_network":g==="connections"?"connections":g==="overview"||g==="acceptance"?"acceptance":"project_config":f.activeNav??"project_config",A=g==="floors"?"floor":!g&&f.projectDrill?f.projectDrill:"overview",x=Sa(),w=!1,r=!0,X=y,te="",M=Gt(await t.getSpatialTree(),o.scope),L=[];const ie=new Map;let de={};const Le=new Map;let ae=[],ke={};const ve=()=>({version:0,dirty:!0,lastSyncedAt:null});let Ie=ve(),Me={};const qe=new Map;let je=[],Ge=[],$e=[],ue=[],k={},S={},_={},ee={},xe=new Set;const Ve=new Map;let De=0,Z=!1;const oe=x.level==="all-projects"?f.activeProjectId:x.projectId;let V=oa(M,f.reviewScope,oe);x=oa(M,f.workScope,oe),(y==="connections"||y==="acceptance")&&(x=V);const T=x.level!=="all-projects"?x.projectId:"",U=x.level==="building"||x.level==="floor"?x.buildingId:"",me=x.level==="floor"?x.floorId:"",Be=$?M.floors.find(C=>C.id===$):null,Ke=Be?M.buildings.find(C=>C.id===Be.buildingId):null,we=!!($&&(!Ke||!M.projects.some(C=>C.id===Ke.projectId)));we&&(y="project_config",A="overview");let pe=(we?void 0:Ke?.projectId)??(T&&M.projects.some(C=>C.id===T)?T:f.activeProjectId&&M.projects.some(C=>C.id===f.activeProjectId)?f.activeProjectId:M.projects[0]?.id??""),ge=(we?void 0:Ke?.id)??(U&&M.buildings.some(C=>C.id===U&&C.projectId===pe)?U:f.activeBuildingId&&M.buildings.some(C=>C.id===f.activeBuildingId&&C.projectId===pe)?f.activeBuildingId:M.buildings.find(C=>C.projectId===pe)?.id??""),G=(we?void 0:Be?.id)??(me&&M.floors.some(C=>C.id===me&&C.buildingId===ge)?me:f.activeFloorId&&M.floors.some(C=>C.id===f.activeFloorId&&C.buildingId===ge)&&A==="floor"&&y==="project_config"?f.activeFloorId:"");Be&&Ke&&!we&&(x={level:"floor",projectId:Ke.projectId,buildingId:Ke.id,floorId:Be.id},(y==="connections"||y==="acceptance")&&(V=x));let ze="all",R="",q=f.projectLocation;const I=new Map;let B,N=!1,re=!1,be=!1,Ee=!1,Ae=b.get("tab")==="docs"?"docs":"zones",J=null,h="device",W="",K="",Fe="all",at=!1,_e=!1,st="binding",Pe=null,dt=null;const qt=new Map;let pt=!1,ft=!1,Ct=1,Kt=0,Vt=0,Ht="list",Yt="",aa=null,ca="",ka="all",Wa="all",cn="mesh",Za=[],dn="list",da="",pa="all",_t=null,ot=null,ja=null,Dt=!1,Ea="checks",O="all",Y=null,D="",j=null,F=b.get("new")==="project"&&o.scope.canEditDeployment&&l.spatial;F&&(y="project_config",A="overview");let H=null,ne=null,fe=!1,Ce=!1,he=null,Re,Oe=!1,Xe=!1,gt=null,Ne=null,rt=!1,St=null,$t=!1,ua=!1,Rt=[],ma=!1,Ga=[];const Ka=f.markingOrigin;if(y==="device_marking"&&(!g||$===f.activeFloorId)&&Ka?.userId===o.userId&&Ka.orgId===t.getActiveOrganizationId?.()&&Ka.level==="floor"&&Ka.projectId===pe){const C=Sn(M,Ka,pe),z=M.floors.find(Se=>Se.id===C.floorId&&o.scope.allowedFloorIds.includes(Se.id));z&&(j={nav:"project_config",label:`${z.name} 配置`,projectOrigin:C})}let Ya=null,Xt=new Set,La=null,pn=!1,It=null,Xa=null,Fa=null,un=!1,mn="",Et=null,Ma=!1,Ja="",fn=null,Bt=null,Jt=null,et="",Ft="",na=null;function kt(C){Ft="",na=null,y==="device_marking"?(K=C,et=""):(et=C,K="")}function lt(C,z=null){et="",K="",Ft=Mt(C),na=z}function ds(){if(y==="project_config"&&(q=Sn(M,{level:A,projectId:pe,buildingId:ge,floorId:G},pe)),!we&&$&&window.location.hash.startsWith("#deployment?")){const C=y==="device_marking"?"floorplan":y==="project_config"&&A==="floor"?"floors":"",z=C&&G?`#deployment?sec=${C}&floor=${encodeURIComponent(G)}${C==="floors"&&Ae==="docs"?"&tab=docs":""}`:"#deployment";z!==window.location.hash&&history.replaceState(history.state,"",z)}try{typeof sessionStorage<"u"&&sessionStorage.setItem(m,JSON.stringify({activeNav:y,projectDrill:A,activeProjectId:pe,activeBuildingId:ge,activeFloorId:G,projectLocation:q,workScope:x,reviewScope:V,markingOrigin:y==="device_marking"&&j?.projectOrigin?{...j.projectOrigin,userId:o.userId,orgId:t.getActiveOrganizationId?.()}:void 0}))}catch{}}function zt(C){if(!C){dt=null;return}const z=qt.get(C.id);if(z){dt={...z.draft};return}const Se=L.filter(ye=>ye.category==="gateway");dt={deviceId:C.id,gatewayId:C.hardwareBinding?.gatewayId??(C.category==="gateway"?C.id:Se[0]?.id??""),protocol:C.hardwareBinding?.protocol??Kn[0],networkAddress:C.hardwareBinding?.networkAddress??"",portOrChannel:C.hardwareBinding?.portOrChannel??"",modbusUnitId:String(C.hardwareBinding?.modbusUnitId??""),physicalInstalled:C.physicalInstalled}}function Ot(C){return[...M.floors.filter(z=>z.buildingId===C)].sort((z,Se)=>xn(Se.name)-xn(z.name))}function Bn(C){if(!C)return"未分配功能区";const z=M.zones.find(ye=>ye.id===C);if(!z)return C;const Se=M.floors.find(ye=>ye.id===z.floorId);return Se?z.name.replace(new RegExp(`^${Se.name}\\s*`,"i"),""):z.name}function so(){(e.querySelector("[data-open-batch-modal]")??e.querySelector("[data-toggle-l2-more], [data-project-building-more], [data-bld-more]"))?.focus()}function He(){if(!ma){if(Et){const C=Et.batch.id;queueMicrotask(()=>e.querySelector(`[data-open-snapshot="${CSS.escape(C)}"]`)?.focus({preventScroll:!0}))}$t&&(Rt=[],Ga=[],queueMicrotask(so)),D="",F=!1,H=null,ne=null,fe=!1,Ce=!1,he=null,Re=void 0,gt=null,Ne=null,rt=!1,St=null,$t=!1,Ya=null,La=null,pn=!1,It=null,Xa=null,Fa=null,un=!1,Et=null,Ma=!1,Ja="",fn=null,Bt=null}}function ps(){return!!(F||fe||Ce||Ne||rt||$t||Ya||La||pn||It||Xa||un||Et||fn||Bt)}function Qa(){if(y==="connections"||y==="acceptance"){x=V=oa(M,V,pe);return}if(y==="project_config"){const C=Sn(M,{level:A,projectId:pe,buildingId:ge,floorId:G},pe);C.level==="floor"?x={level:"floor",projectId:C.projectId,buildingId:C.buildingId,floorId:C.floorId}:C.level==="building"?x={level:"building",projectId:C.projectId,buildingId:C.buildingId}:x=oa(M,void 0,C.projectId)}else x=oa(M,x,pe)}function Nt(C){const z=M.floors.find(nt=>nt.id===C);if(!z)return;G&&G!==z.id&&(Pe?Ve.set(G,{selectedId:Pe,drawerOpen:_e,drawerTab:st}):Ve.delete(G)),G=z.id,ge=z.buildingId;const Se=M.buildings.find(nt=>nt.id===z.buildingId);Se&&(pe=Se.projectId,x={level:"floor",projectId:Se.projectId,buildingId:Se.id,floorId:z.id});const ye=Ve.get(z.id);ye?(Pe=ye.selectedId,_e=ye.drawerOpen,st=ye.drawerTab):(Pe=null,_e=!1),ft=!1,J=null,Ct=1,Kt=0,Vt=0}function Aa(){if(y!=="project_config")return;const C=A==="building"?ge:A==="overview"?pe:"",z=e.querySelector(".pacom-unified-main");C&&z&&I.set(C,z.scrollTop)}function lo(C){const z=Sn(M,C,pe);pe=z.projectId,ge=z.buildingId??"",G=z.floorId??"",A=z.level,B=z.level==="floor"?{selector:"[data-jump-floor-marking]"}:z.level==="building"?{selector:"[data-switch-drill-building], [data-project-location-current]",scrollTop:I.get(ge)}:{selector:"[data-project-config-heading]",scrollTop:I.get(pe)}}async function ct(){const C=++De,z=G;if(!z){L=[],ae=[],ke={},Ie=ve(),je=[],Ge=[];return}let Se=null;const ye=[],nt=(ut,s)=>{const{status:i,detail:u}=ea(s);ye.push(i==="forbidden"?`无权查看${ut}（403）`:`${ut}加载失败：${u}`)},[bt,ht,yt,We,Ye,Te,Ue,Qe]=await Promise.all([t.getFloorDevices(z).catch(ut=>(Se=ut,null)),t.listLightMarkers?t.listLightMarkers(z).catch(ut=>(nt("照明灯点",ut),[])):Promise.resolve([]),t.listMeshRoles?t.listMeshRoles(z).catch(ut=>(nt("Mesh 角色",ut),{})):Promise.resolve({}),t.getEdgeSyncState?t.getEdgeSyncState(z).catch(ve):Promise.resolve(ve()),t.listDeviceGroups?t.listDeviceGroups(z).catch(ut=>(nt("设备分组",ut),[])):Promise.resolve([]),t.listFloorDocs?t.listFloorDocs(z).catch(ut=>(nt("工程资料",ut),[])):Promise.resolve([]),t.getFloorFttRecord?t.getFloorFttRecord(z).catch(()=>null):Promise.resolve(null),t.getFloorCurrentSignature?t.getFloorCurrentSignature(z).catch(()=>""):Promise.resolve("")]);if(C!==De||z!==G)return;if(Se!==null){const ut=Mo(Se,ia(M,z,!0));L=[],ie.delete(z),de[z]=ut,lt(ut.message??"设备列表加载失败")}else L=bt??[],ie.set(z,L),de[z]={state:"loaded"},ye.length>0&&lt(ye.join("；"));if(ae=ht,ke=yt,Ie=We,Me[z]=We,je=Ye,Ge=Te,Qe?S[z]=Qe:delete S[z],Ue?ee[z]=Ue:delete ee[z],t.getDeviceParams&&L.length>0&&await Promise.all(L.map(async ut=>{const s=await t.getDeviceParams(ut.id).catch(()=>null);s&&C===De&&qe.set(ut.id,s)})),C!==De||z!==G)return;Pe&&!L.some(ut=>ut.id===Pe)&&(Pe=null,_e=!1,pt=!1,dt=null);const Lt=L.find(ut=>ut.id===Pe);(!dt||dt.deviceId!==Lt?.id)&&zt(Lt)}let gn=0,zn=0;async function Ca(){const C=++zn,z=x.level==="all-projects"&&y==="connections"?M.projects.map(ye=>ye.id):[pe].filter(Boolean),Se=(await Promise.all(z.map(ye=>t.listConnections(ye)))).flat();C===zn&&($e=Se)}async function Ut(){const C=++gn,z=x,Se=An(M,z),ye=Se.flatMap(Ue=>Ot(Ue.id)).filter(Ue=>z.level!=="floor"||Ue.id===z.floorId),nt=y==="acceptance"||z.level==="floor",bt=y==="device_groups"&&z.level!=="floor",ht=await Promise.all(Se.map(async Ue=>{const[Qe,Lt,ut]=await Promise.all([t.listPlanChangeAlerts?.(Ue.id),nt?t.listDeferredFloorIds?.(Ue.id):void 0,nt?t.listDeliverySnapshotMeta?.(Ue.id):void 0]);return{alerts:Qe,deferred:Lt??[],evidence:ut}})),yt=async Ue=>{let Qe=null;const[Lt,ut,s,i,u,v]=await Promise.all([t.getFloorDevices(Ue.id).catch(P=>(Qe=P,null)),nt?t.getEdgeSyncState?.(Ue.id):void 0,nt?t.getFloorFttRecord?.(Ue.id):void 0,nt?t.listDeliveryBatches(Ue.id):void 0,nt?t.getFloorCurrentSignature?.(Ue.id):void 0,bt?t.listDeviceGroups?.(Ue.id):void 0]);return{id:Ue.id,devices:Lt,deviceError:Qe,sync:ut,ftt:s,deliveries:i??[],signature:u,floorGroups:v}},We=[];for(let Ue=0;Ue<ye.length;Ue+=4){if(C!==gn)return;We.push(...await Promise.all(ye.slice(Ue,Ue+4).map(yt)))}if(C!==gn)return;Le.clear(),ie.clear(),de={},Me={},ee={},_={},xe=new Set,k={},S={};const Ye=new Map;for(const Ue of ht){Object.assign(_,Ue.alerts),Object.assign(k,Ue.evidence);for(const Qe of Ue.deferred)xe.add(Qe)}const Te=[];for(const Ue of We){if(Ue.deviceError!==null||Ue.devices===null){const Qe=Mo(Ue.deviceError,ia(M,Ue.id,!0));de[Ue.id]=Qe,Te.push(Qe.message??"设备列表加载失败")}else ie.set(Ue.id,Ue.devices),de[Ue.id]={state:"loaded"};Ue.floorGroups&&Le.set(Ue.id,Ue.floorGroups.length),Ue.sync&&(Me[Ue.id]=Ue.sync),Ue.ftt&&(ee[Ue.id]=Ue.ftt),Ue.signature&&(S[Ue.id]=Ue.signature);for(const Qe of Ue.deliveries)Qe.floorId===Ue.id&&Ye.set(Qe.id,Qe)}Te.length>0&&lt(Te.join("；")),ue=[...Ye.values()].sort((Ue,Qe)=>Qe.frozenAt.localeCompare(Ue.frozenAt))}async function vt(){Ft="",na=null;const C=await t.getSession().catch(()=>null);if(C&&(o=C),M=Gt(await t.getSpatialTree(),o.scope),M.projects.length===0)pe="",ge="",G="",A="overview";else{M.projects.some(ye=>ye.id===pe)||(pe=M.projects[0].id,A="overview");const z=M.buildings.filter(ye=>ye.projectId===pe);z.some(ye=>ye.id===ge)||(ge=z[0]?.id??"",A!=="overview"&&(A="overview"),G=""),(ge?Ot(ge):[]).some(ye=>ye.id===G)||(G="",A==="floor"&&(A=ge?"building":"overview"))}Qa(),await Promise.all([Ca(),Ut()]),await ct(),E()}const Rn=C=>{if(!document.body.contains(e)){document.removeEventListener("keydown",Rn),document.removeEventListener("click",vn),hn?.(),d.destroy();return}if(C.key==="Escape"){const z=e.querySelector(".dep-action-popover:popover-open");if(z){C.preventDefault(),z.hidePopover(),e.querySelector(`[popovertarget="${CSS.escape(z.id)}"]`)?.focus();return}if(e.querySelector("dialog:modal")&&C.preventDefault(),Oe&&Ce)return;Jt?(Jt=null,E()):ps()?(He(),E()):Dt||ot||N?(Dt=!1,ot=null,N=!1,E()):w?(w=!1,E(),e.querySelector(".pacom-path-trigger")?.focus()):ft?(ft=!1,E()):_e&&fo();return}ul(C,e)},vn=C=>{if(!document.body.contains(e)){document.removeEventListener("click",vn);return}const z=C.target;Dt&&!z?.closest(".dep-more-wrap")&&(Dt=!1,E()),ot&&!z?.closest(".dep-conn-ops")&&(ot=null,E()),N&&!z?.closest(".dep-l2-more-wrap")&&(N=!1,E()),w&&!z?.closest('[data-role="global-space-wrap"]')&&(w=!1,E())};document.addEventListener("keydown",Rn),document.addEventListener("click",vn);function bn(){const C=e.querySelector('[data-role="dep-viewport"]');C&&(C.style.transform=`translate(${Kt}px, ${Vt}px) scale(${Ct})`);const z=e.querySelector('[data-role="dep-zoom-label"]');z&&(z.textContent=`${Math.round(Ct*100)}%`)}let fa,Pn=!1;async function qa(C,z,Se,ye,nt=!1){if(Pn||!o.scope.canEditDeployment||!t.runDeploymentDiagnostic)return;const ht=(C==="connection_probe"?$e.find(We=>We.id===z):void 0)?.projectId??M.buildings.find(We=>We.id===M.floors.find(Ye=>Ye.id===ye)?.buildingId)?.projectId;if(!ht||!o.scope.allowedProjectIds.includes(ht)||ye&&!o.scope.allowedFloorIds.includes(ye))return;const yt=nt?fa?.request:{requestId:crypto.randomUUID(),kind:C,objectId:z,projectId:ht,floorId:ye,deviceIds:Se};if(yt){Pn=!0,nt||(fa=void 0),Ft="",et="",E();try{const We=C==="floor_test"&&ye?S[ye]:void 0,Ye=nt&&t.getDeploymentDiagnostic?await t.getDeploymentDiagnostic(yt.requestId,yt):await t.runDeploymentDiagnostic(yt),Te=Zs(yt,Ye,t.mode);if(C==="connection_probe"?y==="connections"&&$e.some(Qe=>Qe.id===z):C==="floor_test"&&y==="acceptance"?ha(Wt()).some(Qe=>Qe.id===ye):pe===ht&&G===ye){fa={request:yt,receipt:Ye};const Lt=`${t.mode==="demo"?"演示回执":"设备回执"}：${Te.confirmed} 已确认、${Te.waiting} 待回读、${Te.failed} 失败。`;Te.failed?lt(Lt):kt(Lt)}if(C==="floor_test"&&ye&&Te.total&&Te.confirmed===Te.total&&t.recordFloorFttPass){if(!We||!t.getFloorCurrentSignature||await t.getFloorCurrentSignature(ye)!==We)throw new Error("楼层配置已变化，请重新发起全层自检");const Qe=await t.recordFloorFttPass(ye,Te.total,{requestId:yt.requestId,configSignature:We});(ha(Wt()).some(Lt=>Lt.id===ye)||G===ye)&&(ee[ye]=Qe)}}catch(We){pe===ht&&lt(`未取得有效设备回执。${Mt(We)}`)}finally{Pn=!1,E()}}}function io(C){qa("device_test",C.id,[C.id],C.floorId)}async function ro(C){const z=ie.get(C)??[],Se=Oa(Wt(),C);if(Se.deferred||Se.blockers.some(ye=>!ye.includes("FTT"))||!z.length||Me[C]?.dirty||z.some(ye=>!ye.planPoint||!ye.physicalInstalled||!ye.hardwareBinding||ye.connectivity!=="online")){lt("请先完成本层标记、绑定、现场复核、入网与配置同步。"),E();return}await qa("floor_test",C,z.map(ye=>ye.id),C)}function us(){const C=L.filter(ra),z=[],Se=C.filter(Te=>Te.connectivity==="offline"),ye=C.filter(Te=>Te.connectivity==="unknown"||!Te.hardwareBinding&&Te.connectivity!=="offline"),nt=C.filter(Te=>Te.connectivity==="online"),bt=C.filter(Te=>!Te.planPoint),ht=C.filter(Te=>ke[Te.id]?.proxy).length,yt=C.filter(Te=>ke[Te.id]?.relay).length,We=C.length?yt/C.length:0;C.length===0?z.push({level:"warn",title:"本层暂无蓝牙 Mesh 无线节点",detail:"可在「设备标记」中新增网关、传感器或照明面板。"}):(Se.length>0&&Se.forEach(Te=>z.push({level:"fail",title:`无线节点不可达：${Te.name}`,detail:"建议核查供电及网关距离，必要时在遮挡拐角处增设中继器。",deviceId:Te.id})),ye.length>0&&z.push({level:"warn",title:`尚有 ${ye.length} 台无线节点待绑定入网`,detail:`${ye.map(Te=>Te.name).join("、")} 尚未完成硬件绑定，无法参与组网同步与心跳探测。`,deviceId:ye[0]?.id}),Se.length===0&&ye.length===0&&nt.length>0&&z.push({level:"ok",title:"蓝牙 Mesh 节点全部在线可达",detail:`${nt.length} 台已绑定无线节点均正常响应心跳。`})),C.length>0&&ht<1?z.push({level:"warn",title:"缺少代理节点（Proxy）",detail:"建议每层至少开启 1–3 个传感器的 Proxy 功能，便于移动端就近入网。"}):ht>0&&z.push({level:"ok",title:`代理节点配置合理（${ht} 个）`,detail:"满足现场移动端多区域快速接入要求。"}),We>.25&&C.length>=4&&z.push({level:"warn",title:`中继比例偏高（${Math.round(We*100)}%）`,detail:"建议将 Relay 中继控制在总节点 10% 左右，避免广播风暴。"}),bt.length>0&&z.push({level:"warn",title:`尚有 ${bt.length} 台无线节点未完成设备标记`,detail:"请前往「设备标记」补齐平面坐标以便现场施工定位。"}),Za=z;const Ye=z.filter(Te=>Te.level!=="ok").length;kt(`已完成无线蓝牙 Mesh 网络体检（检测 ${C.length} 台节点，在线 ${nt.length} 台，待处理 ${Ye} 项）。`),E()}function ms(){const C=Ye=>`"${String(Ye).replaceAll('"','""')}"`,z=Wt(),Se=Ye=>ia(M,Ye,!0);if(y==="acceptance"){const Ye=ha(z).filter(s=>!z.deferredFloorIds.has(s.id)),Te=Ye.filter(s=>de[s.id]&&de[s.id].state!=="loaded");if(Te.length>0){const s=Te.map(i=>de[i.id]?.message??`${Se(i.id)}：设备读取失败`).join("；");lt(`存在未成功读取设备的楼层，完整交付清单需等全部楼层数据齐全后再导出（${s}）。`),E();return}const Ue=[`[楼层部署汇总 - ${Io(z)}]`,["楼层","本期范围","底图状态","设备标记","绑定与物理复核","在线入网","边缘同步","自检FTT","当前交付状态","当前有效版本","阻止项"].join(","),...Ye.map(s=>{const i=Oa(z,s.id),u=Xo(z,s.id,i);return[Se(s.id),i.deferred?"本期不纳入（暂缓）":"纳入本期",i.planAlert?"换图待核对":i.hasPlan?`已就绪(v${s.plan?.planVersion??1})`:"待传底图",`${i.placedCount}/${i.deviceCount}`,`${i.boundVerifiedCount}/${i.deviceCount}`,`${i.onlineCount}/${i.deviceCount}`,i.deferred?"本期不纳入":i.deviceCount===0?"未部署":i.syncDirty?"待同步":"已同步",i.deferred?"不适用":i.deviceCount===0?"未部署":i.fttRecord?"已通过":"未自检",u.label,u.currentVersionTag||"—",i.blockers.join(" / ")||"无"].map(C).join(",")}),"","[本期设备部署明细]",["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),...Ye.flatMap(s=>(ie.get(s.id)??[]).map(i=>[Se(s.id),i.name,i.category,Bn(i.logicalZoneId),i.planPoint?`${Math.round(i.planPoint.x*100)}%/${Math.round(i.planPoint.y*100)}%`:"未标记",i.hardwareBinding?`${i.hardwareBinding.protocol} ${i.hardwareBinding.networkAddress}`:"未绑定",i.physicalInstalled?"已复核":"待复核",i.connectivity==="online"?"在线":i.connectivity==="unknown"?"待入网":"离线"].map(C).join(","))),"","[交付冻结与阶段留档记录]",["版本标签","所属楼层","核验进度","原始动作状态","当前有效性","所属楼层当前有效版本","记录人","签收/退回人","时间","备注"].join(","),...ue.filter(s=>Ye.some(i=>i.id===s.floorId)).map(s=>{const i=_a(z,s),u=k[s.id],v=u?.signedOffBy?`签收:${u.signedOffBy}`:u?.rejectedBy?`退回:${u.rejectedBy}`:"—";return[s.versionTag,Se(s.floorId),`${s.verifiedCount}/${s.deviceCount}`,i.actionLabel,i.validityLabel,i.latestEffectiveVersion,s.frozenBy,v,s.frozenAt,s.note??""].map(C).join(",")})],Qe=new Blob([`\uFEFF${Ue.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),Lt=URL.createObjectURL(Qe),ut=document.createElement("a");ut.href=Lt,ut.download=`pacom-deployment-checklist-${Io(z).replaceAll(" / ","-")}.csv`,ut.click(),URL.revokeObjectURL(Lt);return}const ye=y==="device_list"?No(z):L,nt=(y==="device_list"&&x.level!=="floor"?Object.entries(de):G&&de[G]?[[G,de[G]]]:[]).filter(([,Ye])=>Ye.state!=="loaded");if(nt.length>0&&ye.length===0){lt(`当前范围设备列表读取失败或无权查看，无法导出：${nt.map(([,Ye])=>Ye.message).filter(Boolean).join("；")}`),E();return}const bt=[["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),...ye.map(Ye=>[ia(M,Ye.floorId,!0),Ye.name,Ye.category,Bn(Ye.logicalZoneId),Ye.planPoint?`${Math.round(Ye.planPoint.x*100)}%/${Math.round(Ye.planPoint.y*100)}%`:"未标记",Ye.hardwareBinding?`${Ye.hardwareBinding.protocol} ${Ye.hardwareBinding.networkAddress}`:"未绑定",Ye.physicalInstalled?"已复核":"待复核",Ye.connectivity==="online"?"在线":Ye.connectivity==="unknown"?"待入网":"离线"].map(C).join(",")),...nt.length>0?["","[缺失楼层说明（以下楼层未能成功读取设备，当前导出文件不含其明细）]",["楼层","状态","原因"].join(","),...nt.map(([Ye,Te])=>[Se(Ye),Te.state==="forbidden"?"无权查看（403）":"读取失败",Te.message??""].map(C).join(","))]:[]],ht=new Blob([`\uFEFF${bt.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),yt=URL.createObjectURL(ht),We=document.createElement("a");We.href=yt,We.download="pacom-device-list.csv",We.click(),URL.revokeObjectURL(yt),nt.length>0&&(lt(`已导出已成功读取的设备，但以下楼层缺失并已在文件末尾标注：${nt.map(([Ye])=>Se(Ye)).join("、")}`),E())}async function fs(C){const z=M.buildings.find(ye=>ye.id===C);if(!z||!t.upsertFloor)return 0;const Se=Cn(z,Ot(z.id));for(const ye of Se)await t.upsertFloor({buildingId:z.id,kind:ye.kind,level:ye.level,name:ye.name});return Se.length}function gs(C,z){const Se=We=>`"${String(We).replaceAll('"','""')}"`,ye=_a(Wt(),C,z),nt=[`[PACOM Station 单批交付快照 - ${C.versionTag}]`,["版本标签","原始动作状态","当前有效性","所属楼层当前有效版本","所属楼层","底图版本","边缘基线","核验进度","冻结人","冻结时间","签收人","签收时间","退回人","退回原因","备注"].join(","),[C.versionTag,ye.actionLabel,ye.validityLabel,ye.latestEffectiveVersion,z.floorName,z.planVersion>0?`v${z.planVersion}`:"无底图",`v${z.edgeSyncVersion}`,`${C.verifiedCount}/${C.deviceCount}`,C.frozenBy,C.frozenAt,z.signedOffBy??"—",z.signedOffAt??"—",z.rejectedBy??"—",z.rejectReason??"—",z.signOffNote??C.note??""].map(Se).join(","),"","[逐设备核验快照]",...z.snapshotSource==="legacy_missing"?[Se("说明：历史种子基线不含冻结时刻的原始逐设备明细，不以当前实时设备冒充。")]:[["设备名称","类别","功能区","图上坐标","上游网关","硬件绑定协议与地址","端口/回路","自治参数摘要","物理复核","连通状态"].join(","),...z.devices.map(We=>[We.name,We.category,We.zoneLabel,We.placed&&We.planX!==void 0&&We.planY!==void 0?`${Math.round(We.planX*100)}%/${Math.round(We.planY*100)}%`:We.placed?"已标记":"未标记",We.gatewayName??"—",We.bound?`${(We.protocol??"").toUpperCase()} ${We.address??""}`:"未绑定",We.portOrChannel??"—",We.paramsSummary??"默认参数",We.physicalInstalled?"已复核":"待复核",We.connectivity==="online"?"在线":We.connectivity==="unknown"?"待入网":"离线"].map(Se).join(","))]],bt=new Blob([`\uFEFF${nt.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),ht=URL.createObjectURL(bt),yt=document.createElement("a");yt.href=ht,yt.download=`pacom-snapshot-${C.versionTag}.csv`,yt.click(),URL.revokeObjectURL(ht)}function vs(){const C=$e.some(Se=>Se.status!=="connected"),z=(Se,ye,nt,bt)=>`
      <button type="button" class="pacom-unified-item" aria-current="${y===Se}" data-dep-nav="${Se}">
        ${ye?le(ye,16):""}
        <span>${en[Se].title}</span>
        ${nt?`<span class="dep-nav-meta" role="img" aria-label="${a(bt)}" title="${a(bt)}"><span class="dep-nav-pip dep-nav-pip--${nt}"></span></span>`:""}
      </button>`;return`
      <nav class="pacom-unified-rail" aria-label="系统部署菜单">
        ${z("project_config","layers")}
        <div class="dep-device-menu">
          <div class="dep-device-parent" data-device-current="${y.startsWith("device_")}">
            <button type="button" class="pacom-unified-item" data-device-entry><span>设备部署</span></button>
            <button type="button" class="dep-menu-disclosure" data-device-disclosure aria-expanded="${r}" aria-controls="dep-device-children" aria-label="${r?"收起":"展开"}设备部署子菜单">${le("network",16)}${le("chevron-down",16)}</button>
          </div>
          <div class="dep-device-children" id="dep-device-children" ${r?"":"hidden"}>
            ${z("device_marking")}
            ${z("device_list")}
            ${z("device_groups")}
            ${z("device_network",void 0,G&&x.level==="floor"&&Ie.dirty?"warn":void 0,"当前层有未同步的配置变更")}
          </div>
        </div>
        ${z("connections","plug",C?"crit":void 0,"当前项目存在通信降级或断开通道")}
        ${z("acceptance","clipboard-check")}
      </nav>
    `}function co(C){if(M.projects.length===0)return"";if(y==="project_config"){if(A!=="overview")return"";const z=Qt(C,l.spatial,"待后端空间建档接口对接"),Se=M.buildings.some(ye=>ye.projectId===pe);return`
        <button type="button" class="pacom-btn" data-open-new-proj="1" ${z}>+ 新建项目</button>
        ${Se?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-new-bld="1" ${Qt(C,l.createBuilding,"暂不支持创建楼宇与楼层")}>+ 添加楼宇</button>`:""}
      `}if(y.startsWith("device_")&&x.level!=="floor"){const z=y==="device_list"?'<button type="button" class="pacom-btn" data-export-inv>导出当前结果</button>':"";if(y==="device_network")return"";const Se=y==="device_groups",ye=ha(Wt()).length?Qt(C,Se?l.deviceGroups:l.createDevice,"服务暂不支持此操作"):'disabled title="请先添加楼层"';return z+'<button type="button" class="pacom-btn pacom-btn--primary" data-pick-target="'+(Se?"group":"device")+'" '+ye+">"+(Se?"+ 新建分组":"+ 新增设备")+"</button>"}if(y==="device_marking")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出标记表</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${Qt(C,l.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if(y==="device_list")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出当前结果</button>
        <button type="button" class="pacom-btn" data-batch-ftt="1" ${!C||L.length===0?`disabled title="${C?de[G]?.state!=="loaded"?a(de[G]?.message??"设备数据未读取"):"本层暂无设备":"当前角色为只读权限"}"`:""}>全层自检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${Qt(C,l.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if(y==="device_groups")return`<button type="button" class="pacom-btn pacom-btn--primary" data-open-new-group="1" ${Qt(C,l.deviceGroups,"待后端设备分组接口对接")}>+ 新建分组</button>`;if(y==="device_network")return`
        <button type="button" class="pacom-btn" data-run-mesh-check="1">网络体检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-sync-edge="1" ${Qt(C,l.edgeSync,"待后端边缘同步接口对接")}>${Ie.dirty?"同步至边缘网关 *":"同步至边缘网关"}</button>
      `;if(y==="connections"){const z=Qt(C,l.restartEdge,"待后端边缘维护接口对接");return`
        <div class="dep-more-wrap">
          <button type="button" class="pacom-square-icon-btn" data-toggle-conn-more="1" aria-haspopup="menu" aria-expanded="${Dt}" aria-label="更多操作" title="更多操作">${le("more-horizontal",16)}</button>
          ${Dt?`<div class="dep-more-menu" role="menu">
                   <button type="button" class="dep-more-item dep-more-item--danger" role="menuitem" data-req-restart-edge="1" ${z}>
                     ${le("rotate-ccw",14)}
                     <span>重启边缘服务</span>
                   </button>
                 </div>`:""}
        </div>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-conn="1" ${Qt(C,l.manageConnections,"待后端系统接入写入接口对接")}>+ 新增接入通道</button>
      `}return'<button type="button" class="pacom-btn" data-export-inv="1">导出本期清单</button>'}function Tn(C){return{floor:C,zones:M.zones.filter(z=>z.floorId===C.id),devices:L.filter(z=>z.floorId===C.id),canWrite:z=>!!t.upsertZone&&o.scope.canEditDeployment&&o.scope.allowedFloorIds.includes(C.id)&&(!o.scope.allowedZoneIds?.length||!!(z&&o.scope.allowedZoneIds.includes(z)))}}function po(C){He(),Bt={title:`删除功能区「${C.name}」`,body:"名称和图上轮廓将一并删除。原归属设备转为未分配，保留图上点位、硬件绑定和安装记录。",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_zone",zoneId:C.id,revision:C.revision??0}},E()}function uo(C){return!!t.saveFloorManagementBoundary&&o.scope.canEditDeployment&&!o.scope.allowedZoneIds?.length&&o.scope.allowedFloorIds.includes(C)}function Wt(){return{session:o,canDiagnose:!!t.runDeploymentDiagnostic,canEdit:o.scope.canEditDeployment,isDemoMode:t.mode==="demo",caps:l,tree:M,activeNav:y,projectDrill:A,activeProjectId:pe,activeBuildingId:ge,activeFloorId:G,floorDevices:y==="device_list"&&x.level!=="floor"?[...ie.values()].flat():L,buildingDevicesByFloor:ie,floorDeviceLoadState:de,lightMarkers:ae,meshRoles:ke,edgeSync:Ie,edgeSyncByFloor:Me,deviceParams:qe,groups:je,floorDocs:Ge,connections:$e,buildingDeliveries:ue,deliverySnapshotMetaMap:k,floorCurrentSignatures:S,planChangeAlerts:_,floorFttRecords:ee,deferredFloorIds:xe,floorListFilter:ze,floorListSearch:R,l2MoreOpen:N,batchAreaOpen:re,batchAreaIncludeBelow:be,batchAreaIncludeRoof:Ee,floorDetailTab:Ae,editingZoneId:J,canvasBrush:h,canvasSearch:W,canvasNotice:K,deviceFilter:Fe,hudPoolOpen:at,drawerOpen:_e,drawerTab:st,selectedId:Pe,bindingDraft:dt,bindingDraftVersion:Pe?qt.get(Pe)?.version:void 0,editingDeviceMeta:pt,placingMode:ft,zoom:Ct,panX:Kt,panY:Vt,listSearch:ca,inventoryView:Ht,groupSearch:Yt,selectedGroupId:aa,listStatusFilter:ka,listCategoryFilter:Wa,topoMode:cn,meshFindings:Za,connViewMode:dn,connSearch:da,connStatusFilter:pa,expandedConnId:_t,selectedTopoConnId:_t,viewScope:x,connMenuOpenId:ot,copiedEndpointId:ja,connMoreOpen:Dt,acceptanceFilter:O,progressView:Ea,batchFttResult:Y,modalError:D,returnTrail:j,showNewProjectModal:F,projFormDraft:H,newProjCoverDataUrl:ne,showEditProjectModal:fe,showNewBuildingModal:Ce,bldFormDraft:he,newBldImageDataUrl:gt,editingBuildingId:Ne,showNewFloorModal:rt,floorFormDraft:St,showBatchModal:$t,batchDropActive:ua,pendingBatchUploads:Rt,batchBusy:ma,batchCompleted:Ga,copyZoneSourceFloorId:Ya,copyTargetFloorIds:Xt,showNewDevModal:pn,groupModal:It,connModal:Xa,connFormDraft:Fa,showFreezeModal:un,freezeTargetFloorId:mn,snapshotDetailModal:Et,snapshotRejectOpen:Ma,snapshotRejectReason:Ja,planSwapReviewFloorId:fn,confirmDialog:Bt,lightboxPlan:Jt,sortedBuildingFloors:Ot,getZoneLabel:Bn}}const mo=new Map;let hn;const bs=pl(e);function E(){const C=bs();hn?.(),y!==X&&y.startsWith("device_")&&(r=!0),X=y,ds(),d.close();const z=Wt(),{canEdit:Se}=z,ye=o.scope.activeOverrides.find(i=>i.module==="deployment"&&i.status==="active"),nt=ye?`<div class="pacom-banner pacom-banner--ok">
          <div class="pacom-banner-text">
            <span class="pacom-banner-title">临时提权生效中（系统部署 ｜ ${ye.durationHours}h）</span>
            <span class="pacom-banner-sub">审批人：${a(ye.approvedBy)} ｜ 到期自动收回：${a(ye.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${a(ye.reason)}</span>
          </div>
        </div>`:"",bt=en[y],ht=!!M.projects.length&&x.level!=="floor"&&["device_marking","device_groups","device_network"].includes(y),yt=y==="device_marking"&&!ht,We=y==="project_config"&&A!=="overview",Ye=M.projects.length&&!We?ta({tree:M,session:o,scope:x,maxGranularity:bt.granularity,isOpen:w,searchKeyword:te,placement:"content"}):"",Te=fa?.request,Qe=Te&&(Te.kind==="connection_probe"?y==="connections"&&$e.some(i=>i.id===Te.objectId)&&(x.level==="all-projects"||x.projectId===Te.projectId&&(x.level!=="floor"||x.floorId===Te.floorId)):Te.kind==="floor_test"&&y==="acceptance"?ha(z).some(i=>i.id===Te.floorId):Te.projectId===pe&&Te.floorId===G)?fa:void 0,Lt=Qe?.request.kind==="connection_probe"?[Qe.request.objectId]:Qe?.request.deviceIds??[],ut=Qe?`<details class="dep-receipts"><summary>逐对象回执（${Qe.receipt.results.length} / ${Lt.length}）</summary>
      ${Lt.map(i=>{const u=Qe.receipt.results.find(P=>P.targetId===i),v=L.find(P=>P.id===i)?.name??$e.find(P=>P.id===i)?.name??i;return`<p>${a(v)} · ${u?{queued:"已排队",confirmed:"已确认",failed:"失败"}[u.status]:"待回读"} ${u?`<time>${a(u.recordedAt)}</time> ${a(u.message??"")}`:""}</p>`}).join("")}<button type="button" class="pacom-btn" data-refresh-diagnostic>刷新回执</button></details>`:"",s=(Ft?`<div class="pacom-alert-banner" style="display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">
           <span>${a(Ft)}</span>
           ${na?`<button type="button" class="pacom-btn pacom-btn--sm" data-dep-nav="${na.nav}">${a(na.label)}</button>`:""}
         </div>`:"")+ut;if(e.innerHTML=`
      <div class="pacom-shell dep-workspace-shell">
        <header class="pacom-header">
          <div class="pacom-header-top">
            <div class="pacom-title-group">
              <h1 class="pacom-title">系统部署</h1>
            </div>
            <div class="pacom-header-meta">
              ${Se?ye?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>'}
            </div>
          </div>
        </header>

        <div class="pacom-unified-sheet">
          ${vs()}
          ${yt?`<div class="pacom-unified-main--canvas">
                  <div class="dep-canvas-topbar">
                    <div class="pacom-unified-head-copy">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <h2 class="pacom-unified-title">${bt.title}</h2>
                        ${j?`<button type="button" class="dep-return-pill" data-return-trail="1">${le("arrow-left",14)}<span>返回${a(j.label)}</span></button>`:""}
                      </div>
                      <p class="pacom-unified-subtitle">${bt.subtitle}</p>
                    </div>
                    <div class="pacom-unified-head-actions">
                      ${co(Se)}
                    </div>
                  </div>
                  ${Ye}
                  ${nt}
                  ${s}
                  ${vl(z)}
                </div>`:`
              <div class="pacom-unified-main">
                <div class="pacom-unified-inner">
                  ${We?"":`<div class="pacom-unified-head pacom-unified-head--split">
                          <div class="pacom-unified-head-copy">
                            <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                              <h2 class="pacom-unified-title" ${y==="project_config"?'tabindex="-1" data-project-config-heading':""}>${bt.title}</h2>
                              ${j?`<button type="button" class="dep-return-pill" data-return-trail="1">${le("arrow-left",14)}<span>返回${a(j.label)}</span></button>`:""}
                            </div>
                            <p class="pacom-unified-subtitle">${bt.subtitle}</p>
                          </div>
                          <div class="pacom-unified-head-actions">
                            ${co(Se)}
                          </div>
                        </div>`}
                  ${We&&j?`<button type="button" class="dep-return-pill" data-return-trail>${le("arrow-left",14)} 返回${a(j.label)}</button>`:""}
                  ${Ye}
                  ${nt}
                  ${et?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${a(et)}</span></div>`:""}
                  ${s}
                  ${ht?Ys(z,Le):y==="project_config"?$l(z,i=>c.render(i,uo(i.id)),i=>p.render(Tn(i))):y==="device_list"?bl(z):y==="device_groups"?hl(z):y==="device_network"?yl(z):y==="connections"?il(z):rl(z)}
                </div>
              </div>`}
        </div>
      </div>
      ${La?Ks(z,La):fl(z)}
    `,ys(),dl(e),d.bind(e),C(),B){const{selector:i,scrollTop:u}=B;B=void 0;const v=e.querySelector(".pacom-unified-main");v&&u!==void 0&&(v.scrollTop=u),(e.querySelector(i)??e.querySelector("[data-project-location-current]"))?.focus({preventScroll:u!==void 0})}}async function hs(C){try{if(C.kind==="delete_project"){const z=M.projects.find(Se=>Se.id===C.projectId);await t.deleteProject?.(C.projectId),He(),A="overview",et=`已删除项目「${z?.name??C.projectId}」。`,await vt()}else if(C.kind==="delete_building"){const z=M.buildings.find(Se=>Se.id===C.buildingId);await t.deleteBuilding?.(C.buildingId),He(),A="overview",et=`已删除楼宇「${z?.name??C.buildingId}」。`,await vt()}else if(C.kind==="delete_floor"){const z=M.floors.find(Se=>Se.id===C.floorId);await t.deleteFloor?.(C.floorId),He(),A="building",et=`已删除楼层「${z?.name??C.floorId}」。`,await vt()}else if(C.kind==="clear_floor_plan"){const z=M.floors.find(Se=>Se.id===C.floorId);z&&await t.upsertFloor?.({id:z.id,buildingId:z.buildingId,kind:z.kind,level:z.level,name:z.name,areaSqm:z.areaSqm,expectedPlanVersion:z.plan?.planVersion??0,planImageUrl:null}),He(),et=`已清空「${z?.name??""}」平面底图。`,await vt()}else if(C.kind==="delete_zone"){const z=M.zones.find(Se=>Se.id===C.zoneId);await t.deleteZone?.(C.zoneId,C.revision),z&&p.removed(z.floorId,z.id),J===C.zoneId&&(J=null),B={selector:"[data-zone-choice]"},He(),et=`已删除功能区「${z?.name??""}」。`,await vt()}else if(C.kind==="delete_doc"){const z=Ge.find(Se=>Se.id===C.docId);await t.deleteFloorDoc?.(C.docId),He(),et=`已移除工程资料「${z?.name??""}」。`,await ct(),E()}else if(C.kind==="delete_device"){const z=L.find(Se=>Se.id===C.deviceId);await t.deleteDeploymentDevice?.(C.deviceId),Pe===C.deviceId&&(Pe=null,_e=!1,pt=!1,dt=null),He(),et=`已删除设备「${z?.name??""}」（关联分组与灯点已同步清理）。`,await Ut(),await ct(),E()}else if(C.kind==="delete_group"){const z=je.find(Se=>Se.id===C.groupId);await t.deleteDeviceGroup?.(C.groupId),He(),et=`已删除设备分组「${z?.name??""}」。`,await ct(),E()}else if(C.kind==="delete_connection"){const z=$e.find(Se=>Se.id===C.connectionId);await t.deleteConnection?.(C.connectionId),He(),et=`已删除接入通道「${z?.name??""}」。`,await Ca(),E()}else C.kind==="restart_edge"&&(await t.restartEdgeService?.(C.projectId),He(),et="已下发「重启边缘服务」指令，边缘网关将在 5 秒内平滑重连。",E())}catch(z){He(),lt(z),E()}}let _n="binding";function fo(){if(_e=!1,ft=!1,pt=!1,E(),!Pe)return;const C=CSS.escape(Pe);(y==="device_list"?e.querySelector(_n==="binding"?`[data-view-binding="${C}"]`:`[data-object-actions="dep-device-${C}"]`):e.querySelector(`button.pacom-pin[data-pick-dev="${C}"]`)??e.querySelector("[data-toggle-hud-pool]"))?.focus({preventScroll:!0})}function ys(){e.querySelectorAll(".dep-action-popover").forEach(s=>{s.addEventListener("toggle",()=>{if(!s.matches(":popover-open"))return;const i=e.querySelector(`[popovertarget="${CSS.escape(s.id)}"]`);if(i){if(!CSS.supports("position-area","bottom span-left")){const u=i.getBoundingClientRect();s.style.left=Math.max(8,Math.min(u.right-s.offsetWidth,innerWidth-s.offsetWidth-8))+"px",s.style.top=(u.bottom+s.offsetHeight+8<innerHeight?u.bottom+4:Math.max(8,u.top-s.offsetHeight-4))+"px"}s.querySelector("button:not(:disabled)")?.focus({preventScroll:!0})}})});const C=A==="overview"&&y==="project_config"?pe:ge,z=mo.get(C)??{projectZoom:1,floorZoom:1,detail:!0};if(mo.set(C,z),hn=el(e,z),e.querySelector("[data-refresh-diagnostic]")?.addEventListener("click",()=>{if(fa){const s=fa.request;qa(s.kind,s.objectId,s.deviceIds,s.floorId,!0)}}),y==="project_config"&&A==="floor"){const s=M.floors.find(i=>i.id===G&&i.buildingId===ge);s&&c.bind(e,s,uo(s.id),async i=>{if(!t.saveFloorManagementBoundary||i.floorId!==G||y!=="project_config")throw new Error("请返回原楼层后再保存管理范围。");const u=await t.saveFloorManagementBoundary(i);return M={...M,floors:M.floors.map(v=>v.id===u.id?u:v)},y==="project_config"&&A==="floor"&&G===u.id&&E(),u}),s&&p.bind(e,Tn(s),{save:i=>{if(!t.upsertZone||y!=="project_config"||A!=="floor"||G!==i.floorId)throw new Error("请返回原楼层后保存功能区。");return t.upsertZone(i)},saved:i=>{M={...M,zones:M.zones.some(u=>u.id===i.id)?M.zones.map(u=>u.id===i.id?i:u):[...M.zones,i]},y==="project_config"&&A==="floor"&&G===i.floorId&&(kt(`已保存「${i.name}」的功能区轮廓。`),E(),e.querySelector("[data-zone-choice]")?.focus())},remove:po,reload:vt})}Va(e,{onToggle:()=>{w=!w,E(),e.querySelector(w?"[data-global-space-search]":".pacom-path-trigger")?.focus()},onSearch:s=>{te=s,E();const i=e.querySelector("[data-global-space-search]");i&&(i.focus(),i.setSelectionRange(s.length,s.length))},onPick:async s=>{const i=oa(M,s,pe);w=!1,te="",et="",Ft="",y==="project_config"&&Aa(),(y==="connections"||y==="acceptance"||i.level==="project")&&(V=i),x=i,pe=i.level==="all-projects"?M.projects[0]?.id??"":i.projectId,i.level==="floor"?Nt(i.floorId):(ge=i.level==="building"?i.buildingId:"",G="",Pe=null,_e=!1,ft=!1),y==="project_config"&&(A="overview",B={selector:"[data-project-config-heading]",scrollTop:I.get(pe)}),j=null,await Promise.all([Ut(),Ca(),ct()]),E(),e.querySelector("button.pacom-path-trigger")?.focus({preventScroll:!0})}});const Se=e.querySelector("[data-device-disclosure]");function ye(s){r=s;const i=e.querySelector("#dep-device-children");i&&(i.hidden=!s),Se?.setAttribute("aria-expanded",String(s)),Se?.setAttribute("aria-label",s?"收起设备部署子菜单":"展开设备部署子菜单")}Se?.addEventListener("click",()=>ye(!r)),e.querySelector("[data-device-entry]")?.addEventListener("click",()=>{ye(!0);const s=y.startsWith("device_")?y:"device_marking",i=e.querySelector(`.pacom-unified-rail [data-dep-nav="${s}"]`);s===y?i?.focus():i?.click()}),e.querySelector("[data-pick-target]")?.addEventListener("click",s=>{He(),La=s.currentTarget.dataset.pickTarget==="group"?"group":"device",E()}),e.querySelector("[data-target-floor-form]")?.addEventListener("submit",async s=>{s.preventDefault();const i=La,u=String(new FormData(s.currentTarget).get("target")??"");if(!i||!o.scope.canEditDeployment||!ha(Wt()).some(P=>P.id===u))return;const v=x;He(),Nt(u),j={nav:y,label:en[y].title,scope:v,floorId:u},await ct(),E(),e.querySelector(i==="group"?"[data-open-new-group]":"[data-open-new-dev]")?.click()}),e.querySelectorAll("[data-deploy-floor]").forEach(s=>{s.onclick=async()=>{const i=s.dataset.deployFloor,u=x;M.floors.some(v=>v.id===i)&&(Nt(i),j={nav:y,label:"楼层列表",scope:u,floorId:i},await ct(),E(),e.querySelector("[data-return-trail]")?.focus({preventScroll:!0}))}}),e.querySelectorAll("[data-dep-nav]").forEach(s=>{s.addEventListener("click",async()=>{const i=s.dataset.depNav??"project_config";if(!(y===i&&s.closest(".pacom-unified-rail"))){if(i.startsWith("device_")&&(r=!0),Aa(),y=i,_e=!1,ft=!1,Dt=!1,ot=null,N=!1,j=null,et="",K="",Ft="",na=null,i==="project_config"){lo(q),await vt();return}(i==="acceptance"||i==="connections")&&(V.level!=="all-projects"&&V.projectId!==pe&&(V=oa(M,void 0,pe)),x=V),x.level==="floor"?Nt(x.floorId):(G="",ge=x.level==="building"?x.buildingId:"",Pe=null),Qa(),await Promise.all([Ut(),Ca()]),await ct(),E(),s.closest(".pacom-unified-rail")&&e.querySelector(`.pacom-unified-rail [data-dep-nav="${i}"]`)?.focus({preventScroll:!0})}})}),e.querySelector("[data-return-trail]")?.addEventListener("click",async()=>{if(!j)return;const{nav:s,projectOrigin:i,scope:u,deviceId:v,floorId:P}=j;if(u&&(x=oa(M,u,pe),(s==="connections"||s==="acceptance")&&(V=x),G=x.level==="floor"?x.floorId:"",ge=x.level==="floor"||x.level==="building"?x.buildingId:"",x.level!=="all-projects"&&(pe=x.projectId),_e=!1,Pe=null),j=null,y=s,et="",K="",Ft="",s==="project_config"){lo(i),await vt();return}await Ut(),s==="connections"&&await Ca(),await ct(),E(),P&&e.querySelector(`[data-deploy-floor="${CSS.escape(P)}"], [data-matrix-floor="${CSS.escape(P)}"]`)?.focus(),v&&e.querySelector(`[data-open-scoped-device="${CSS.escape(v)}"], [data-topo-jump="${CSS.escape(v)}"], [data-matrix-device="${CSS.escape(v)}"]`)?.focus(),Pe&&e.querySelector(`[data-topo-jump="${CSS.escape(Pe)}"]`)?.focus({preventScroll:!0})}),e.querySelector("[data-dismiss-canvas-notice]")?.addEventListener("click",()=>{K="",E()}),e.querySelector("[data-toggle-l2-more]")?.addEventListener("click",s=>{s.stopPropagation(),N=!N,E()}),e.querySelector("[data-batch-fill-area]")?.addEventListener("click",()=>{N=!1,re=!re,E()}),e.querySelectorAll("[data-batch-area-opt]").forEach(s=>{s.addEventListener("change",()=>{s.dataset.batchAreaOpt==="below"&&(be=s.checked),s.dataset.batchAreaOpt==="roof"&&(Ee=s.checked),E()})}),e.querySelector("[data-close-batch-area]")?.addEventListener("click",()=>{re=!1,E()}),e.querySelector("[data-apply-batch-area]")?.addEventListener("submit",async s=>{s.preventDefault();const i=s.currentTarget,u=i.dataset.applyBatchArea,v=Number(new FormData(i).get("batchStdArea")??0);if(!Number.isFinite(v)||v<=0)return;const P=Ot(u).filter(Q=>Q.areaSqm?!1:Q.kind==="above"?!0:Q.kind==="below"?be:Q.kind==="roof"?Ee:!1);if(P.length===0){lt("当前勾选范围内没有空缺面积的楼层。"),E();return}try{for(const Q of P)await t.upsertFloor?.({id:Q.id,buildingId:Q.buildingId,kind:Q.kind,level:Q.level,name:Q.name,areaSqm:v});re=!1,kt(`已为 ${P.length} 个楼层（${P.map(Q=>Q.name).slice(0,4).join("、")}${P.length>4?" 等":""}）批量填入面积 ${v} m²。`),await vt()}catch(Q){lt(Q),E()}}),e.querySelectorAll("[data-drill-building]").forEach(s=>{const i=async()=>{const u=s.dataset.drillBuilding;if(!u)return;const v=M.buildings.find(P=>P.id===u);v&&(Aa(),pe=v.projectId,ge=v.id,G="",Pe=null,_e=!1,ft=!1,N=!1,ze="all",R="",A="building",B={selector:"[data-project-location-current]",scrollTop:I.get(v.id)},Qa(),await Ut(),await ct(),E())};s.addEventListener("click",u=>{const v=u.target?.closest("button, label, input");v&&v!==s||i()}),s.addEventListener("keydown",u=>{!(s instanceof HTMLButtonElement)&&(u.key==="Enter"||u.key===" ")&&u.target===s&&(u.preventDefault(),i())})}),e.querySelectorAll("[data-proj-drill]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.projDrill??"overview";B=i==="building"?{selector:`[data-drill-floor-btn="${CSS.escape(G)}"]`,scrollTop:I.get(ge)}:{selector:`[data-drill-building="${CSS.escape(ge)}"]`,scrollTop:I.get(pe)},A=i,Qa(),J=null,N=!1,et="",Ft="",na=null,E()})}),e.querySelector("[data-switch-drill-building]")?.addEventListener("change",async s=>{const i=s.currentTarget.value,u=M.buildings.find(v=>v.id===i);!i||!u||(Aa(),pe=u.projectId,ge=u.id,G="",Pe=null,_e=!1,ft=!1,N=!1,ze="all",R="",B={selector:"[data-switch-drill-building]",scrollTop:I.get(u.id)},Qa(),await Ut(),await ct(),E())});const nt=async s=>{M.floors.some(i=>i.id===s&&i.buildingId===ge)&&(Aa(),Nt(s),A="floor",B={selector:"[data-rail-pick][aria-pressed=true]"},await ct(),E())};e.querySelectorAll("[data-drill-floor]").forEach(s=>{s.addEventListener("click",i=>{if(i.target?.closest("button, label, input, [data-stop-row]"))return;const u=s.dataset.drillFloor;u&&nt(u)})}),e.querySelectorAll("[data-drill-floor-btn]").forEach(s=>{s.addEventListener("click",i=>{i.stopPropagation();const u=s.dataset.drillFloorBtn;u&&nt(u).then(()=>{s.hasAttribute("data-rail-pick")&&e.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0})})})}),e.querySelectorAll("[data-floor-list-filter]").forEach(s=>{s.addEventListener("click",()=>{ze=s.dataset.floorListFilter??"all",E()})}),e.querySelector("[data-floor-list-search]")?.addEventListener("input",s=>{R=s.currentTarget.value,E();const i=e.querySelector("[data-floor-list-search]");i&&(i.focus(),i.setSelectionRange(R.length,R.length))}),e.querySelectorAll("[data-floor-detail-tab]").forEach(s=>{s.addEventListener("click",()=>{Ae=s.dataset.floorDetailTab??"zones",E()})}),e.querySelectorAll("[data-jump-floor-marking]").forEach(s=>{s.addEventListener("click",async i=>{i.stopPropagation();const u=s.dataset.jumpFloorMarking,v=M.floors.find(P=>P.id===u&&P.buildingId===ge);v&&(j={nav:"project_config",label:`${v.name} 配置`,projectOrigin:{level:"floor",projectId:pe,buildingId:ge,floorId:v.id}},Nt(v.id),y="device_marking",await ct(),E())})}),e.querySelector("[data-jump-floor-config]")?.addEventListener("click",async s=>{const i=s.currentTarget.dataset.jumpFloorConfig;i&&Nt(i),y="project_config",A=i?"floor":"overview",j=null,await ct(),E()}),e.querySelectorAll("dialog").forEach(s=>{s.addEventListener("cancel",i=>{i.preventDefault(),!(Oe&&Ce)&&(Jt?Jt=null:He(),E())})}),e.querySelectorAll("[data-close-modals]").forEach(s=>{s.addEventListener("click",()=>{Oe&&Ce||(He(),E())})}),e.querySelectorAll("[data-modal-scrim]").forEach(s=>{s.addEventListener("click",i=>{i.target===s&&!(Oe&&Ce)&&(He(),E())})}),e.querySelector("[data-confirm-dialog-ok]")?.addEventListener("click",()=>{Bt&&hs(Bt.action)}),e.querySelectorAll("[data-open-new-proj]").forEach(s=>{s.addEventListener("click",()=>{He(),F=!0,s.focus({preventScroll:!0}),E()})}),e.querySelector("[data-open-edit-proj]")?.addEventListener("click",()=>{He(),fe=!0,E()}),e.querySelectorAll("[data-open-new-bld]").forEach(s=>{s.addEventListener("click",()=>{He(),Ce=!0,E()})}),e.querySelectorAll("[data-edit-building]").forEach(s=>{s.addEventListener("click",i=>{i.stopPropagation(),N=!1,He(),Ne=s.dataset.editBuilding??null,E()})}),e.querySelector("[data-open-new-floor]")?.addEventListener("click",()=>{He(),rt=!0,E()}),e.querySelector("[data-open-batch-modal]")?.addEventListener("click",()=>{He(),N=!1,$t=!0,E()}),e.querySelectorAll("[data-open-new-dev]").forEach(s=>{s.addEventListener("click",()=>{He(),pn=!0,E()})}),e.querySelector("[data-open-new-group]")?.addEventListener("click",()=>{He(),It={mode:"create",track:"mesh_auto",draftName:"",draftType:Yn.mesh_auto[0],draftMemberIds:[]},E()}),e.querySelectorAll("[data-edit-group]").forEach(s=>{s.addEventListener("click",()=>{const i=je.find(u=>u.id===s.dataset.editGroup);i&&(He(),It={mode:"edit",groupId:i.id,track:i.track,draftName:i.name,draftType:i.groupType,draftMemberIds:[...i.deviceIds]},E())})}),e.querySelector("[data-group-draft-name]")?.addEventListener("input",s=>{It&&(It.draftName=s.currentTarget.value)}),e.querySelector("[data-group-draft-type]")?.addEventListener("change",s=>{It&&(It.draftType=s.currentTarget.value)}),e.querySelectorAll("[data-group-draft-member]").forEach(s=>{s.addEventListener("change",()=>{if(!It)return;const i=new Set(It.draftMemberIds);s.checked?i.add(s.value):i.delete(s.value),It.draftMemberIds=Array.from(i),D="",E()})}),e.querySelector("[data-group-modal-track]")?.addEventListener("change",s=>{if(!It)return;const i=s.currentTarget.value??"mesh_auto",u=Yn[i],v=u.includes(It.draftType)?It.draftType:u[0],P=new Set((i==="mesh_auto"?L.filter(ra):L).map(Q=>Q.id));It={...It,track:i,draftType:v,draftMemberIds:It.draftMemberIds.filter(Q=>P.has(Q))},E()}),e.querySelector("[data-open-new-conn]")?.addEventListener("click",()=>{He(),Dt=!1,ot=null,Xa={mode:"create"};const s=x;Fa={projectId:s.level==="all-projects"?"":s.projectId,name:"",protocol:"bacnet_ip",endpoint:"",buildingId:s.level==="building"||s.level==="floor"?s.buildingId:"",floorId:s.level==="floor"?s.floorId:""},E()}),e.querySelectorAll("[data-edit-conn]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.editConn;i&&(He(),ot=null,Xa={mode:"edit",connectionId:i},E())})}),e.querySelectorAll("[data-open-freeze-floor]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.openFreezeFloor??"";He(),mn=i||G,un=!0,E()})});const bt=e.querySelector("[data-create-project]");bt?.addEventListener("input",()=>{const s=new FormData(bt),i=v=>String(s.get(v)??"");H={name:i("pName"),city:i("pCity"),address:i("pAddr"),lng:i("pLng"),lat:i("pLat")};const u=bt.querySelector('[type="submit"]');u&&(u.disabled=!o.scope.canEditDeployment||!l.spatial||!H.name.trim())}),e.querySelector("[data-stage-new-proj-cover]")?.addEventListener("change",async s=>{const i=s.currentTarget.files?.[0];if(i)try{const u=await Ba(i,1400,.82);if(!bt?.isConnected)return;ne=u,E()}catch(u){if(!bt?.isConnected)return;D=Mt(u),E()}}),e.querySelector("[data-stage-new-bld-img]")?.addEventListener("change",async s=>{const i=s.currentTarget,u=i.files?.[0],v=i.form;if(!(!u||!v||Xe||Oe)){Xe=!0,i.disabled=!0;try{const P=await Ba(u,1200,.84);v.isConnected&&(gt=P)}catch(P){v.isConnected&&(D=Mt(P))}finally{Xe=!1,v.isConnected&&(he=Ao(v),E())}}}),e.querySelector("[data-create-project]")?.addEventListener("submit",async s=>{s.preventDefault();const i=new FormData(s.currentTarget),u=String(i.get("pName")??"").trim(),v=String(i.get("pCity")??"").trim(),P=String(i.get("pAddr")??"").trim(),Q=String(i.get("pLng")??"").trim(),ce=String(i.get("pLat")??"").trim();if(H={name:u,city:v,address:P,lng:Q,lat:ce},!u)return;let tt;if(!!Q!=!!ce){D="经度和纬度需同时填写或同时留空，不可仅填写单边坐标。",E(),e.querySelector('[data-create-project] input[name="pLat"]')?.focus();return}if(Q&&ce){const Je=Number(Q),it=Number(ce);if(!Number.isFinite(Je)||!Number.isFinite(it)||Je<-180||Je>180||it<-90||it>90){D="经纬度格式无效：经度需在 -180 至 180 之间，纬度需在 -90 至 90 之间。",E(),e.querySelector('[data-create-project] input[name="pLng"]')?.focus();return}tt={lng:Je,lat:it,crs:"GCJ02",confirmed:!0,confirmedAt:new Date().toISOString()}}try{const Je=await t.createProject?.({name:u,city:v,address:P,location:tt,imageUrl:ne??void 0});He(),y="project_config",A="overview",Je&&(pe=Je.id,ge="",G="",x=V=Ua({level:"project",projectId:Je.id})),et=`已创建项目「${u}」。`,B={selector:"[data-open-new-bld]"},await vt()}catch(Je){D=Mt(Je),E()}}),e.querySelector("[data-save-project]")?.addEventListener("submit",async s=>{s.preventDefault();const i=s.currentTarget,u=i.dataset.saveProject??pe,v=new FormData(i),P=String(v.get("pName")??"").trim(),Q=String(v.get("pCity")??"").trim(),ce=String(v.get("pAddr")??"").trim(),tt=String(v.get("pLng")??"").trim(),Je=String(v.get("pLat")??"").trim();H={name:P,city:Q,address:ce,lng:tt,lat:Je};let it;if(!!tt!=!!Je){D="经度和纬度需同时填写或同时留空，不可仅填写单边坐标。",E(),e.querySelector('[data-save-project] input[name="pLat"]')?.focus();return}if(tt&&Je){const mt=Number(tt),jt=Number(Je);if(!Number.isFinite(mt)||!Number.isFinite(jt)||mt<-180||mt>180||jt<-90||jt>90){D="经纬度格式无效：经度需在 -180 至 180 之间，纬度需在 -90 至 90 之间。",E(),e.querySelector('[data-save-project] input[name="pLng"]')?.focus();return}it={lng:mt,lat:jt,crs:"GCJ02",confirmed:!0,confirmedAt:new Date().toISOString()}}try{await t.updateProject?.(u,{name:P,city:Q,address:ce,location:it}),He(),et=`已保存项目「${P||"当前项目"}」信息。`,await vt()}catch(mt){D=Mt(mt),E()}}),e.querySelector("[data-upload-proj]")?.addEventListener("change",async s=>{const i=s.currentTarget,u=i.dataset.uploadProj,v=i.files?.[0];if(!(!u||!v))try{const P=await Ba(v,1400,.82);await t.updateProject?.(u,{imageUrl:P}),et=`已更新项目封面图（${v.name}）。`,await vt()}catch(P){D=Mt(P),E()}}),e.querySelector("[data-delete-proj]")?.addEventListener("click",s=>{const i=s.currentTarget.dataset.deleteProj,u=M.projects.find(v=>v.id===i);!i||!u||(He(),Bt={title:`删除项目「${u.name}」`,body:"将同时移除该项目下的全部楼宇、楼层与功能区配置，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_project",projectId:i}},E())});const ht=e.querySelector("[data-create-bld]");ht&&ml(ht),ht?.addEventListener("submit",async s=>{s.preventDefault();const i=s.currentTarget,u=i.dataset.createBld;if(Oe||Xe||!u||u!==pe||!o.scope.canEditDeployment||!t.createBuildingWithFloors||!i.reportValidity())return;const v=Ao(i),P=Dn(v);if(!v.name||!v.floorMode||!P.ok)return;he=v,Re??=crypto.randomUUID(),Oe=!0,i.setAttribute("aria-busy","true");const Q=i.querySelector('button[type="submit"]');Q&&(Q.disabled=!0);let ce;try{ce=await t.createBuildingWithFloors({requestId:Re,projectId:u,name:v.name,managedFloorMode:v.floorMode,aboveFloors:P.aboveFloors,belowFloors:P.belowFloors,hasRoof:P.hasRoof,areaSqm:v.area?Number(v.area):null,imageUrl:gt??void 0,floors:P.floors.map(Je=>({...Je,areaSqm:Je.kind==="above"&&v.stdFloorArea?Number(v.stdFloorArea):null}))})}catch(Je){D=Mt(Je),E();return}finally{Oe=!1}He(),Aa(),ge=ce.building.id;const tt=ce.floors.length===1?ce.floors[0]:void 0;G=tt?.id??"",A=tt?"floor":"building",Ae="zones",ze="all",R="",et=tt?`已创建「${ce.building.name}」，请上传 ${tt.name} 底图。`:`已创建「${ce.building.name}」及 ${ce.floors.length} 个楼层。`,B={selector:"[data-project-location-current]"};try{await vt()}catch{Ft="楼宇已保存。页面加载失败，请刷新后继续配置。",E()}}),e.querySelector("[data-save-building]")?.addEventListener("submit",async s=>{s.preventDefault();const i=s.currentTarget,u=i.dataset.saveBuilding,v=M.buildings.find(jt=>jt.id===u);if(!v)return;const P=new FormData(i),Q=String(P.get("bName")??"").trim()||v.name,ce=String(P.get("bArea")??"").trim(),tt=v.managedFloorMode==="selected",Je=tt?v.aboveFloors:Number(P.get("bAbove")??v.aboveFloors),it=tt?v.belowFloors:Number(P.get("bBelow")??v.belowFloors),mt=tt?v.hasRoof:P.has("bRoof");try{await t.upsertBuilding?.({id:u,projectId:v.projectId,name:Q,aboveFloors:Je,belowFloors:it,hasRoof:mt,areaSqm:ce?Number(ce):null}),He(),et=`已保存楼宇「${Q}」参数。`,await vt()}catch(jt){lt(jt),E()}}),e.querySelector("[data-delete-building]")?.addEventListener("click",s=>{const i=s.currentTarget.dataset.deleteBuilding,u=M.buildings.find(v=>v.id===i);!i||!u||(He(),Bt={title:`删除楼宇「${u.name}」`,body:"将同步删除该楼宇下的全部楼层底图与功能区配置，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_building",buildingId:i}},E())}),e.querySelector("[data-upload-bld]")?.addEventListener("change",async s=>{const i=s.currentTarget,u=i.dataset.uploadBld,v=i.files?.[0],P=M.buildings.find(Q=>Q.id===u);if(!(!u||!v||!P))try{const Q=await Ba(v,1200,.84);await t.upsertBuilding?.({id:P.id,projectId:P.projectId,name:P.name,aboveFloors:P.aboveFloors,belowFloors:P.belowFloors,hasRoof:P.hasRoof,areaSqm:P.areaSqm,imageUrl:Q}),et=`已更新「${P.name}」外观图（${v.name}）。`,await vt()}catch(Q){D=Mt(Q),E()}}),e.querySelectorAll("[data-fill-missing-floors]").forEach(s=>{s.addEventListener("click",async i=>{i.stopPropagation(),N=!1;const u=s.dataset.fillMissingFloors;if(u)try{const v=await fs(u);kt(v>0?`已自动补齐 ${v} 个楼层。`:"当前楼宇楼层已完整。"),await vt()}catch(v){lt(v),E()}})}),e.querySelector("[data-create-floor]")?.addEventListener("submit",async s=>{s.preventDefault();const i=s.currentTarget,u=i.dataset.createFloor,v=new FormData(i),P=String(v.get("fName")??"").trim().toUpperCase(),Q=String(v.get("fArea")??"").trim();if(St={name:P,area:Q},!P)return;const ce=ba(P)??P;if(Ot(u).some(jt=>(ba(jt.name)??jt.name.toUpperCase())===ce)){D=`楼层「${P}」已存在，请使用其他名称。`,E(),e.querySelector('[data-create-floor] input[name="fName"]')?.focus();return}const Je=xn(P),it=Je>=999?"roof":Je<0?"below":"above",mt=Je>=999?99:Je||1;try{const jt=await t.upsertFloor?.({buildingId:u,kind:it,level:mt,name:P,areaSqm:Q?Number(Q):null});He(),jt&&(G=jt.id),et=`已新增楼层「${P}」，可继续添加楼层或点击行内「配置」进入单层底图工作台。`,await vt()}catch(jt){D=Mt(jt),E()}}),e.querySelector("[data-save-floor]")?.addEventListener("submit",async s=>{s.preventDefault();const i=s.currentTarget,u=i.dataset.saveFloor,v=M.floors.find(Zt=>Zt.id===u);if(!v)return;const P=new FormData(i),Q=String(P.get("fName")??"").trim()||v.name,ce=String(P.get("fArea")??"").trim(),tt=ba(Q)??Q.toUpperCase();if(Ot(v.buildingId).some(Zt=>Zt.id!==v.id&&(ba(Zt.name)??Zt.name.toUpperCase())===tt)){Ft=`楼层「${Q}」已存在，请避免重复命名。`,E();return}const it=xn(Q),mt=it>=999?"roof":it<0?"below":"above",jt=it>=999?99:it||v.level;try{await t.upsertFloor?.({id:v.id,buildingId:v.buildingId,kind:mt,level:jt,name:Q,areaSqm:ce?Number(ce):null}),et=`已保存楼层「${Q}」属性。`,await vt()}catch(Zt){lt(Zt),E()}}),e.querySelector("[data-delete-floor]")?.addEventListener("click",s=>{const i=s.currentTarget.dataset.deleteFloor,u=M.floors.find(v=>v.id===i);!i||!u||(He(),Bt={title:`删除楼层「${u.name}」`,body:"将同时移除本层的平面底图与功能区划分，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_floor",floorId:i}},E())});async function yt(s,i){const u=M.floors.find(v=>v.id===s);if(u)try{const v=await Ba(i,1800,.84);await t.upsertFloor?.({id:u.id,buildingId:u.buildingId,kind:u.kind,level:u.level,name:u.name,areaSqm:u.areaSqm,expectedPlanVersion:u.plan?.planVersion??0,planImageUrl:v}),Y?.floorId===u.id&&(Y=null),kt(`已更新「${u.name}」平面底图（${i.name}）。`),await vt()}catch(v){lt(v),E()}}e.querySelectorAll("[data-upload-floor]").forEach(s=>{s.addEventListener("change",()=>{const i=s.dataset.uploadFloor,u=s.files?.[0];i&&u&&yt(i,u)})});const We=e.querySelector("[data-single-floor-drop]");We&&o.scope.canEditDeployment&&l.spatial&&(We.addEventListener("dragover",s=>{s.preventDefault(),We.classList.add("is-drop-active")}),We.addEventListener("dragleave",()=>{We.classList.remove("is-drop-active")}),We.addEventListener("drop",s=>{s.preventDefault(),We.classList.remove("is-drop-active");const i=We.dataset.singleFloorDrop,u=Array.from(s.dataTransfer?.files??[]).find(v=>v.type.startsWith("image/"));i&&u&&yt(i,u)})),e.querySelector("[data-clear-floor-plan]")?.addEventListener("click",s=>{const i=s.currentTarget.dataset.clearFloorPlan,u=M.floors.find(v=>v.id===i);!i||!u||(He(),Bt={title:`清空「${u.name}」平面底图`,body:"清空后本层将回到无图状态（不会删除已绑定的设备物理安装记录）。确认清空吗？",confirmLabel:"确认清空",danger:!0,action:{kind:"clear_floor_plan",floorId:i}},E())}),e.querySelectorAll("[data-open-lightbox]").forEach(s=>{s.addEventListener("click",i=>{i.stopPropagation();const u=s.dataset.lbTitle??"平面底图预览",v=s.dataset.lbSrc??"";v&&(Jt={title:u,imageUrl:v},E())})}),e.querySelector("[data-close-lightbox]")?.addEventListener("click",()=>{Jt=null,E()}),e.querySelector("[data-lightbox-scrim]")?.addEventListener("click",s=>{s.target===s.currentTarget&&(Jt=null,E())});function Ye(s,i){if(!s||i.length===0)return;const u=Ot(s),v=new Map;u.forEach(P=>{const Q=ba(P.name)??P.name.toUpperCase();v.set(Q,v.has(Q)?null:P)}),!ma&&(Rt.push(...i.map(P=>{const Q=ba(P.name),ce=Q?v.get(Q):void 0;return{id:crypto.randomUUID(),file:P,matchedFloorId:ce?.id??null,error:P.type&&!P.type.startsWith("image/")?"文件不是图片，请移除后选择楼层图":void 0}})),D="",$t=!0,E())}e.querySelector("[data-batch-upload-floors]")?.addEventListener("change",s=>{const i=s.currentTarget;Ye(i.dataset.batchUploadFloors??"",Array.from(i.files??[]))});const Te=e.querySelector("[data-batch-dropzone]");Te&&o.scope.canEditDeployment&&l.spatial&&(Te.addEventListener("dragover",s=>{s.preventDefault(),ua||(ua=!0,Te.style.borderColor="var(--pacom-accent-solid)",Te.style.background="var(--pacom-accent-soft)")}),Te.addEventListener("dragleave",()=>{ua=!1,Te.style.borderColor="",Te.style.background=""}),Te.addEventListener("drop",s=>{s.preventDefault(),ua=!1;const i=Array.from(s.dataTransfer?.files??[]);Ye(Te.dataset.batchDropzone??"",i)})),e.querySelectorAll("[data-batch-override-floor]").forEach(s=>{s.addEventListener("change",()=>{const i=Rt.find(u=>u.id===s.dataset.batchOverrideFloor);i&&(i.matchedFloorId=s.value||null,E())})}),e.querySelector("[data-cancel-batch-upload]")?.addEventListener("click",()=>{Rt=[],E()}),e.querySelectorAll("[data-remove-batch-file]").forEach(s=>{s.onclick=()=>{ma||(Rt=Rt.filter(i=>i.id!==s.dataset.removeBatchFile),E())}}),e.querySelector("[data-confirm-batch-upload]")?.addEventListener("click",async()=>{if(ma||!o.scope.canEditDeployment||!t.upsertFloor)return;const s=Ot(ge);if(!Uo(Rt,s).ready){D="请逐张选择不同的目标楼层，或移除不需要的文件。",E();return}const i=[...Rt];ma=!0,D="",E();for(const u of i){const v=s.find(P=>P.id===u.matchedFloorId);try{if(!o.scope.allowedFloorIds.includes(v.id))throw new Error("当前账号无法更换该楼层图纸");const P=await Ba(u.file,1800,.84);await t.upsertFloor({id:v.id,buildingId:v.buildingId,kind:v.kind,level:v.level,name:v.name,areaSqm:v.areaSqm,expectedPlanVersion:v.plan?.planVersion??0,planImageUrl:P}),Rt=Rt.filter(Q=>Q.id!==u.id),Ga.push(`${u.file.name} → ${v.name}`),Y?.floorId===v.id&&(Y=null)}catch(P){u.error=Mt(P)}}ma=!1,Rt.length?D="以下文件未导入。成功文件已单独记录，重试只处理剩余文件。":(et=`已导入 ${Ga.length} 张底图：${Ga.join("、")}。`,He()),await vt(),$t||so()}),e.querySelectorAll("[data-apply-zone-tpl]").forEach(s=>{s.addEventListener("click",async()=>{const i=Zo.find(v=>v.key===s.dataset.applyZoneTpl),u=M.floors.find(v=>v.id===s.dataset.tplFloor);if(!(!i||!u))try{for(const v of i.items)await t.upsertZone?.({floorId:u.id,name:`${u.name} ${v.suffix}`,category:v.category});et=`已按「${i.label}」模板为 ${u.name} 创建 ${i.items.length} 个功能区。`,await vt()}catch(v){lt(v),E()}})}),e.querySelector("[data-attach-doc]")?.addEventListener("change",async s=>{const i=s.currentTarget,u=i.dataset.attachDoc,v=i.files?.[0],P=M.floors.find(ce=>ce.id===u);if(!u||!v||!P||!t.attachFloorDoc)return;const Q=v.size>=1024*1024?`${(v.size/(1024*1024)).toFixed(1)} MB`:`${Math.max(1,Math.round(v.size/1024))} KB`;try{if(!v.size||v.size>4*1024*1024)throw new Error("请选择非空且不超过 4 MB 的工程资料。");const ce=await Ko(v);await t.attachFloorDoc({floorId:u,name:v.name,category:ol(v.name),boundScope:`${P.name} ｜ 工程资料`,planVersion:P.plan?.planVersion,updatedAt:new Date().toISOString().slice(0,10),size:Q,fileUrl:ce,mimeType:v.type||void 0}),et=`已为 ${P.name} 关联文档「${v.name}」。`,await ct(),E()}catch(ce){lt(ce),E()}}),e.querySelectorAll("[data-doc-category]").forEach(s=>{s.addEventListener("change",async()=>{const i=s.dataset.docCategory;if(!(!i||!t.updateFloorDocCategory))try{await t.updateFloorDocCategory(i,s.value),et=`已更新资料分类为「${s.value}」。`,await ct(),E()}catch(u){lt(u),E()}})}),e.querySelectorAll("[data-del-doc]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.delDoc,u=Ge.find(v=>v.id===i);!i||!u||(He(),Bt={title:`移除工程资料「${u.name}」`,body:"移除后将不再在此楼层的工程资料列表中显示，确认移除吗？",confirmLabel:"确认移除",danger:!0,action:{kind:"delete_doc",docId:i}},E())})}),e.querySelectorAll("[data-preview-doc]").forEach(s=>{s.addEventListener("click",async()=>{const i=Ge.find(v=>v.id===s.dataset.previewDoc);if(!i)return;let u=i.fileUrl;if(t.getFloorDocContent)try{if(u=(await t.getFloorDocContent(i.id)).fileUrl,!u||!/^data:[\w.+/-]*;base64,/i.test(u))throw new Error("附件内容不可用，请重新打开资料。");if(G!==i.floorId||!Ge.some(v=>v.id===i.id))return}catch(v){lt(v),E();return}if(u&&(i.mimeType?.startsWith("image/")||/\.(png|jpe?g|webp|gif)$/i.test(i.name))){Jt={title:i.name,imageUrl:u},E();return}if(u){const v=document.createElement("a");v.href=u,v.download=i.name,v.target="_blank",v.rel="noopener noreferrer",v.click(),et=`已打开 / 下载工程附件「${i.name}」。`,E();return}et=`「${i.name}」（${i.category} ｜ ${i.size} ｜ 更新于 ${i.updatedAt}）为演示示例目录项，上传本地文件后可直接预览或下载。`,E()})}),e.querySelector("[data-add-zone]")?.addEventListener("submit",async s=>{s.preventDefault();const i=s.currentTarget.dataset.addZone,u=new FormData(s.currentTarget),v=String(u.get("zoneName")??"").trim(),P=String(u.get("zoneCat")??"office");if(v)try{await t.upsertZone?.({floorId:i,name:v,category:P}),et=`已添加功能区「${v}」。`,await vt()}catch(Q){lt(Q),E()}}),e.querySelectorAll("[data-zone-list-draw]").forEach(s=>{s.addEventListener("click",()=>{const i=M.floors.find(v=>v.id===G),u=M.zones.find(v=>v.id===s.dataset.zoneListDraw&&v.floorId===G);!i||!u||!Tn(i).canWrite(u.id)||(p.open(i,u),E(),e.querySelector("[data-zone-name], [data-zone-reload]")?.focus())})}),e.querySelectorAll("[data-edit-zone]").forEach(s=>{s.addEventListener("click",()=>{J=s.dataset.editZone??null,E()})}),e.querySelector("[data-cancel-edit-zone]")?.addEventListener("click",()=>{J=null,E()}),e.querySelector("[data-save-edit-zone]")?.addEventListener("submit",async s=>{s.preventDefault();const i=s.currentTarget,u=new FormData(i),v=String(u.get("zName")??"").trim(),P=String(u.get("zCat")??"office");if(v)try{await t.upsertZone?.({id:i.dataset.saveEditZone,floorId:i.dataset.zoneFloor,name:v,category:P,expectedRevision:M.zones.find(Q=>Q.id===i.dataset.saveEditZone)?.revision??0}),J=null,et=`已更新功能区「${v}」。`,await vt()}catch(Q){lt(Q),E()}}),e.querySelectorAll("[data-del-zone]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.delZone,u=M.zones.find(v=>v.id===i);u&&po(u)})}),e.querySelectorAll("[data-open-copy-zones]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.openCopyZones??null;He(),Ya=i,Xt=new Set,E()})}),e.querySelectorAll("[data-copy-preset]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.copyPreset,u=Ot(ge).filter(v=>v.id!==Ya);i==="empty"?Xt=new Set(u.filter(v=>v.kind==="above"&&M.zones.filter(P=>P.floorId===v.id).length===0).map(v=>v.id)):i==="above"?Xt=new Set(u.filter(v=>v.kind==="above").map(v=>v.id)):Xt.clear(),E()})}),e.querySelectorAll("[data-copy-target-floor]").forEach(s=>{s.addEventListener("change",()=>{const i=s.dataset.copyTargetFloor;i&&(s.checked?Xt.add(i):Xt.delete(i),E())})}),e.querySelector("[data-confirm-copy-zones]")?.addEventListener("click",async s=>{const i=s.currentTarget.dataset.confirmCopyZones,u=Array.from(Xt);if(!(!i||u.length===0))try{const v=await t.copyZonesToFloors?.(i,u)??0;He(),Xt.clear(),et=`已将当前层功能区复用至 ${u.length} 个目标楼层（共新增 ${v} 个功能区）。`,await vt()}catch(v){lt(v),E()}}),e.querySelectorAll("[data-scrubber-floor]").forEach(s=>{s.addEventListener("click",async()=>{const i=s.dataset.scrubberFloor;i&&(Nt(i),await ct(),E(),e.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0}))})}),e.querySelector("[data-compact-search]")?.addEventListener("click",()=>{at=!0,E(),e.querySelector("[data-dep-canvas-search]")?.focus()});const Ue=e.querySelector("[data-dep-canvas-search]");Ue?.addEventListener("focus",()=>{at||(at=!0,E(),e.querySelector("[data-dep-canvas-search]")?.focus())}),Ue?.addEventListener("input",s=>{W=s.currentTarget.value,at=!0,E();const i=e.querySelector("[data-dep-canvas-search]");i&&(i.focus(),i.setSelectionRange(W.length,W.length))}),e.querySelector("[data-toggle-hud-pool]")?.addEventListener("click",()=>{at=!at,E()}),e.querySelector("[data-close-hud-pool]")?.addEventListener("click",()=>{at=!1,E();const s=e.querySelector("[data-compact-search]");(s?.getClientRects().length?s:e.querySelector("[data-toggle-hud-pool]"))?.focus()}),e.querySelectorAll("[data-dev-filter]").forEach(s=>{s.addEventListener("click",()=>{Fe=s.dataset.devFilter??"all",E()})}),e.querySelectorAll("[data-brush]").forEach(s=>{s.addEventListener("click",()=>{h=s.dataset.brush??"device",E()})}),e.querySelectorAll("[data-dep-zoom]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.depZoom;i==="in"?Ct=Math.min(2.6,Number((Ct+.2).toFixed(2))):i==="out"?Ct=Math.max(.6,Number((Ct-.2).toFixed(2))):(Ct=1,Kt=0,Vt=0),bn()})});const Qe=e.querySelector('[data-role="dep-stage"]');if(Qe&&!ft){let s=!1,i=0,u=0,v=0,P=0;Qe.addEventListener("pointerdown",ce=>{ce.target?.closest("button, input, select, .pacom-hud-search-wrap, .dep-canvas-mode-pill, .dep-canvas-toast")||(s=!0,i=ce.clientX,u=ce.clientY,v=Kt,P=Vt,Qe.classList.add("is-panning"),Qe.setPointerCapture?.(ce.pointerId))}),Qe.addEventListener("pointermove",ce=>{s&&(Kt=v+(ce.clientX-i),Vt=P+(ce.clientY-u),bn())});const Q=()=>{s&&(s=!1,Qe.classList.remove("is-panning"))};Qe.addEventListener("pointerup",Q),Qe.addEventListener("pointercancel",Q),Qe.addEventListener("wheel",ce=>{ce.preventDefault();const tt=ce.deltaY<0?.12:-.12;Ct=Math.max(.6,Math.min(2.6,Number((Ct+tt).toFixed(2)))),bn()},{passive:!1}),Qe.addEventListener("dblclick",ce=>{ce.target?.closest("button")||(Ct=1,Kt=0,Vt=0,bn())})}e.querySelectorAll("[data-drag-pin]").forEach(s=>{s.addEventListener("pointerdown",i=>{if(i.button!==0||ft||h!=="device"||!o.scope.canEditDeployment)return;const u=e.querySelector('[data-role="deploy-plan"]');if(!u)return;const v=s.dataset.dragPin,P=s.style.left,Q=s.style.top,ce=i.clientX,tt=i.clientY;let Je=!1,it=.5,mt=.5;const jt=Pt=>{const ga=Math.hypot(Pt.clientX-ce,Pt.clientY-tt);if(!Je&&ga<5)return;Je=!0,s.classList.add("is-dragging");const Da=u.getBoundingClientRect();it=Math.max(.02,Math.min(.98,(Pt.clientX-Da.left)/Da.width)),mt=Math.max(.02,Math.min(.98,(Pt.clientY-Da.top)/Da.height)),s.style.left=`${(it*100).toFixed(2)}%`,s.style.top=`${(mt*100).toFixed(2)}%`},Zt=()=>{window.removeEventListener("pointermove",jt),window.removeEventListener("pointerup",vo),window.removeEventListener("pointercancel",go),s.classList.remove("is-dragging")},go=()=>{Zt(),s.style.left=P,s.style.top=Q},vo=async()=>{if(Zt(),!Je)return;Z=!0,window.setTimeout(()=>{Z=!1},120);const Pt=L.find(ga=>ga.id===v);if(Pt){if(Pt.planPoint&&Math.abs(Pt.planPoint.x-it)<.001&&Math.abs(Pt.planPoint.y-mt)<.001){s.style.left=P,s.style.top=Q;return}try{const ga=M.floors.find(Da=>Da.id===G)?.plan?.planVersion??1;await t.updateDevicePlanPoint({deviceId:Pt.id,floorId:G,planVersion:ga,x:it,y:mt,expectedVersion:Pt.version}),kt(`已拖拽微调「${Pt.name}」坐标（硬件绑定与物理复核保持不变）。`),await ct(),E()}catch(ga){s.style.left=P,s.style.top=Q,lt(ga),E()}}};window.addEventListener("pointermove",jt),window.addEventListener("pointerup",vo),window.addEventListener("pointercancel",go)})}),e.querySelector("[data-list-search]")?.addEventListener("input",s=>{ca=s.currentTarget.value,E();const i=e.querySelector("[data-list-search]");i&&(i.focus(),i.setSelectionRange(ca.length,ca.length))}),e.querySelector("[data-list-filter]")?.addEventListener("change",s=>{ka=s.currentTarget.value??"all",E()}),e.querySelector("[data-list-cat-filter]")?.addEventListener("change",s=>{Wa=s.currentTarget.value??"all",E()}),e.querySelector("[data-clear-list-filter]")?.addEventListener("click",()=>{ca="",ka="all",Wa="all",E()}),e.querySelectorAll("[data-refresh-dep]").forEach(s=>{s.addEventListener("click",async()=>{await vt(),e.querySelector("[data-refresh-dep]")?.focus({preventScroll:!0})})}),e.querySelector("[data-create-dev]")?.addEventListener("submit",async s=>{if(s.preventDefault(),!t.createDeploymentDevice)return;const i=new FormData(s.currentTarget),u=String(i.get("devName")??"").trim(),v=String(i.get("devPreset")??"sensor"),P=String(i.get("devZone")??"")||null,Q=Gn.find(ce=>ce.key===v)??Gn[0];if(!(!u||!G))try{const ce=await t.createDeploymentDevice({projectId:pe,buildingId:ge,floorId:G,logicalZoneId:P,name:u,category:Q.category,defaultProxy:Q.defaultProxy,defaultRelay:Q.defaultRelay});He(),Pe=ce.id,_e=!0,st="binding",pt=!1;const tt=!!M.floors.find(Je=>Je.id===G)?.plan;ft=y==="device_marking"&&tt,!tt&&y==="device_marking"&&(at=!0),kt(ft?`已新增「${u}」（待入网 ｜ 未标记），请点击平面图落点。`:`已新增「${u}」（待入网 ｜ 未标记，${Q.hint}）。`),await ct(),zt(L.find(Je=>Je.id===ce.id)),E()}catch(ce){D=Mt(ce),E()}}),e.querySelectorAll("[data-pick-dev]").forEach(s=>{s.addEventListener("click",i=>{if(i.stopPropagation(),Z)return;Pe=s.dataset.pickDev??null,_e=!0,st="binding",pt=!1;const u=L.find(v=>v.id===Pe);zt(u),E()})}),e.querySelectorAll("[data-open-dev-drawer]").forEach(s=>{s.addEventListener("click",i=>{if(i.target?.closest("button"))return;Pe=s.dataset.openDevDrawer??null,_e=!0,st="binding",pt=!1;const u=L.find(v=>v.id===Pe);zt(u),E()})}),e.querySelectorAll("[data-open-dev-params]").forEach(s=>{s.addEventListener("click",i=>{i.stopPropagation(),_n="more",Pe=s.dataset.openDevParams??null,_e=!0,st="params",pt=!1;const u=L.find(v=>v.id===Pe);zt(u),E()})}),e.querySelectorAll("[data-quick-verify-dev]").forEach(s=>{s.addEventListener("click",async i=>{i.stopPropagation();const u=L.find(v=>v.id===s.dataset.quickVerifyDev);if(!(!u||!u.hardwareBinding))try{await t.updateDeviceHardwareBinding({deviceId:u.id,gatewayId:u.hardwareBinding.gatewayId,protocol:u.hardwareBinding.protocol,networkAddress:u.hardwareBinding.networkAddress,portOrChannel:u.hardwareBinding.portOrChannel,modbusUnitId:u.hardwareBinding.modbusUnitId,physicalInstalled:!0,expectedVersion:u.version}),et=`已完成「${u.name}」现场物理安装一键复核。`,await ct(),Pe===u.id&&zt(L.find(v=>v.id===u.id)),E()}catch(v){lt(v),E()}})}),e.querySelectorAll("[data-toggle-edit-dev-meta]").forEach(s=>{s.addEventListener("click",()=>{pt=!pt,E()})}),e.querySelector("[data-save-dev-meta]")?.addEventListener("submit",async s=>{if(s.preventDefault(),!t.updateDeploymentDevice)return;const i=s.currentTarget,u=i.dataset.saveDevMeta,v=new FormData(i),P=String(v.get("editDevName")??"").trim(),Q=String(v.get("editDevZone")??"")||null;if(P)try{await t.updateDeploymentDevice(u,{name:P,logicalZoneId:Q}),pt=!1,et=`已更新设备基础信息「${P}」。`,await ct(),E()}catch(ce){lt(ce),E()}}),e.querySelector("[data-del-dev]")?.addEventListener("click",s=>{const i=s.currentTarget.dataset.delDev,u=L.find(v=>v.id===i);!i||!u||(He(),Bt={title:`删除设备「${u.name}」`,body:"将同步移除该设备的平面坐标、硬件绑定、关联灯点及分组成员引用，此操作不可撤销。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_device",deviceId:i}},E())}),e.querySelector("[data-open-plan-swap-review]")?.addEventListener("click",s=>{const i=s.currentTarget.dataset.openPlanSwapReview??G;He(),fn=i,E()}),e.querySelector("[data-clear-plan-alert]")?.addEventListener("click",async s=>{const i=s.currentTarget.dataset.clearPlanAlert;if(!(!i||!t.clearPlanChangeAlert))try{const u=_[i];if(!u||i!==G)return;await t.clearPlanChangeAlert(i,{expectedPlanVersion:u.currentVersion,devices:L.filter(v=>v.floorId===i&&v.planPoint).map(v=>({deviceId:v.id,version:v.version})),lightMarkers:ae.filter(v=>v.floorId===i).map(({id:v,x:P,y:Q})=>({id:v,x:P,y:Q}))}),await ct(),delete _[i],He(),kt("已确认换图后的设备点位无误，请前往「交付验收」重新执行全层自检后方可冻结新版本。"),E()}catch(u){lt(u),E()}}),e.querySelectorAll("[data-drawer-tab]").forEach(s=>{s.addEventListener("click",()=>{st=s.dataset.drawerTab??"binding",E()})}),e.querySelector("[data-close-sel]")?.addEventListener("click",fo),e.querySelectorAll("[data-toggle-place]").forEach(s=>{s.addEventListener("click",()=>{y!=="device_marking"?(y="device_marking",ft=!0):ft=!ft,E()})}),e.querySelectorAll("[data-binding-field]").forEach(s=>{const i=()=>{const u=L.find(P=>P.id===Pe);if(!u||((!dt||dt.deviceId!==u.id)&&zt(u),!dt))return;const v=s.dataset.bindingField;if(v==="protocol"?dt.protocol=s.value:v==="gatewayId"?dt.gatewayId=s.value:v==="networkAddress"?dt.networkAddress=s.value:v==="portOrChannel"?dt.portOrChannel=s.value:v==="modbusUnitId"&&(dt.modbusUnitId=s.value),v==="protocol"){const P=e.querySelector("[data-modbus-unit]");P&&(P.hidden=!s.value.startsWith("modbus_"))}qt.set(u.id,{draft:{...dt},version:qt.get(u.id)?.version??u.version})};s.addEventListener("input",i),s.addEventListener("change",i)}),e.querySelector("[data-toggle-phys]")?.addEventListener("click",()=>{const s=L.find(i=>i.id===Pe);s&&((!dt||dt.deviceId!==s.id)&&zt(s),dt&&(dt.physicalInstalled=!dt.physicalInstalled,qt.set(s.id,{draft:{...dt},version:qt.get(s.id)?.version??s.version})),E())}),e.querySelectorAll("[data-ping-dev]").forEach(s=>{s.addEventListener("click",i=>{i.stopPropagation();const u=L.find(v=>v.id===s.dataset.pingDev);u&&qa("identify",u.id,[u.id],u.floorId)})}),e.querySelector("[data-add-light-marker]")?.addEventListener("click",async s=>{if(!t.addLightMarker)return;const i=s.currentTarget.dataset.addLightMarker,u=ae.filter(v=>v.deviceId===i).length+1;try{await t.addLightMarker({deviceId:i,floorId:G,channel:`回路 ${u}`,label:`照明点位 ${u}`,x:Math.min(.86,.35+u*.1),y:.42}),h="light_marker",kt(`已新增「回路 ${u}」可视化灯点。`),await ct(),E()}catch(v){lt(v),E()}}),e.querySelectorAll("[data-del-light-marker]").forEach(s=>{s.addEventListener("click",async()=>{if(!t.deleteLightMarker)return;const i=s.dataset.delLightMarker;if(i)try{await t.deleteLightMarker(i),await ct(),E()}catch(u){lt(u),E()}})}),e.querySelectorAll("[data-toggle-mesh-role]").forEach(s=>{s.addEventListener("click",async()=>{if(!t.updateMeshRole)return;const i=s.dataset.meshDev,u=s.dataset.toggleMeshRole,v=ke[i]??{proxy:!1,relay:!1,meshUuid:Go(G)};try{await t.updateMeshRole(i,G,{[u]:!v[u]}),Y?.floorId===G&&(Y=null),kt(`已更新节点 ${u.toUpperCase()} 状态，请前往「设备网络」重新同步边缘。`),await ct(),E()}catch(P){lt(P),E()}})}),e.querySelector('[data-role="deploy-plan"]')?.addEventListener("click",async s=>{if(Z)return;const i=L.find(Q=>Q.id===Pe),u=s.currentTarget.getBoundingClientRect(),v=Math.max(.02,Math.min(.98,(s.clientX-u.left)/u.width)),P=Math.max(.02,Math.min(.98,(s.clientY-u.top)/u.height));if(ft&&i){try{const Q=M.floors.find(ce=>ce.id===G)?.plan?.planVersion??1;await t.updateDevicePlanPoint({deviceId:i.id,floorId:G,planVersion:Q,x:v,y:P,expectedVersion:i.version}),ft=!1,kt(`已更新「${i.name}」图上坐标（硬件绑定与物理复核保持不变）。`),await ct(),E()}catch(Q){lt(Q),E()}return}if(h==="light_marker"&&i?.category==="lighting"&&o.scope.canEditDeployment&&t.addLightMarker){const Q=ae.filter(ce=>ce.deviceId===i.id).length+1;try{await t.addLightMarker({deviceId:i.id,floorId:G,channel:`回路 ${Q}`,label:`灯点 ${Q}`,x:Number(v.toFixed(4)),y:Number(P.toFixed(4))}),kt(`已为「${i.name}」布置「回路 ${Q}」可视化灯点。`),await ct(),E()}catch(ce){lt(ce),E()}}}),e.querySelector("[data-discard-binding]")?.addEventListener("click",async()=>{const s=Pe;s&&(qt.delete(s),await ct(),zt(L.find(i=>i.id===s)),E(),e.querySelector('[data-binding-field="networkAddress"]')?.focus())}),e.querySelector('[data-role="binding-form"]')?.addEventListener("submit",async s=>{s.preventDefault();const i=L.find(ce=>ce.id===Pe);if(!i)return;const u=new FormData(s.currentTarget),v=String(u.get("gatewayId")??"").trim(),P=String(u.get("networkAddress")??"").trim(),Q=String(u.get("portOrChannel")??"").trim();if(i.category!=="gateway"&&!v){Ft="请先为本层登记并选择所属上游网关，再保存硬件绑定。",E();return}if(!P){Ft="请填写设备网络地址或通信主题后再保存硬件绑定。",E();return}try{await t.updateDeviceHardwareBinding({deviceId:i.id,gatewayId:i.category==="gateway"?i.id:v,protocol:String(u.get("protocol")),networkAddress:P,portOrChannel:Q,modbusUnitId:String(u.get("protocol")).startsWith("modbus_")&&u.get("modbusUnitId")?Number(u.get("modbusUnitId")):void 0,physicalInstalled:dt?.deviceId===i.id?dt.physicalInstalled:i.physicalInstalled,expectedVersion:qt.get(i.id)?.version??i.version}),qt.delete(i.id),Ft="",Y?.floorId===G&&(Y=null),kt(`已保存「${i.name}」硬件绑定与物理复核状态。`),await ct(),Pe===i.id&&zt(L.find(ce=>ce.id===i.id)),E()}catch(ce){lt(ce),E()}}),e.querySelector("[data-save-dev-params]")?.addEventListener("submit",async s=>{if(s.preventDefault(),!t.saveDeviceParams)return;const i=s.currentTarget,u=i.dataset.saveDevParams,v=i.dataset.devCat??"sensor",P=new FormData(i),Q=qe.get(u)??{offDelayMin:15,restoreMin:30,luxOn:280,luxOff:450,coolMinC:22,heatMaxC:26,unoccupiedDelayMin:20,minCycleMin:5,heartbeatSec:30,offlineHoldMin:120,cacheFlushSec:60,pollSec:15,ctRatio:1,demandWindowMin:15},ce={...Q};v==="hvac"?(ce.coolMinC=Number(P.get("coolMinC")??Q.coolMinC??22),ce.heatMaxC=Number(P.get("heatMaxC")??Q.heatMaxC??26),ce.unoccupiedDelayMin=Number(P.get("unoccupiedDelayMin")??Q.unoccupiedDelayMin??20),ce.minCycleMin=Number(P.get("minCycleMin")??Q.minCycleMin??5)):v==="gateway"?(ce.heartbeatSec=Number(P.get("heartbeatSec")??Q.heartbeatSec??30),ce.offlineHoldMin=Number(P.get("offlineHoldMin")??Q.offlineHoldMin??120),ce.cacheFlushSec=Number(P.get("cacheFlushSec")??Q.cacheFlushSec??60)):v==="meter"?(ce.pollSec=Number(P.get("pollSec")??Q.pollSec??15),ce.ctRatio=Number(P.get("ctRatio")??Q.ctRatio??1),ce.demandWindowMin=Number(P.get("demandWindowMin")??Q.demandWindowMin??15)):(ce.offDelayMin=Number(P.get("offDelayMin")??Q.offDelayMin),ce.restoreMin=Number(P.get("restoreMin")??Q.restoreMin),ce.luxOn=Number(P.get("luxOn")??Q.luxOn),ce.luxOff=Number(P.get("luxOff")??Q.luxOff));try{await t.saveDeviceParams(u,G,ce),Y?.floorId===G&&(Y=null),kt("已保存设备自治参数；原自检凭证已自动失效，请前往「设备网络」重新同步并复检后方可冻结。"),await ct(),E()}catch(tt){lt(tt),E()}}),e.querySelector("[data-ftt-test]")?.addEventListener("click",()=>{const s=L.find(i=>i.id===Pe);s&&io(s)}),e.querySelectorAll("[data-ftt-dev]").forEach(s=>{s.addEventListener("click",i=>{i.stopPropagation();const u=L.find(v=>v.id===s.dataset.fttDev);u&&io(u)})}),e.querySelectorAll("[data-batch-ftt]").forEach(s=>{s.addEventListener("click",()=>void ro(G))}),e.querySelectorAll("[data-floor-ftt]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.floorFtt;i&&ro(i)})}),e.querySelector("[data-dismiss-ftt]")?.addEventListener("click",()=>{Y=null,E()}),e.querySelectorAll("[data-export-inv]").forEach(s=>{s.addEventListener("click",()=>ms())}),e.querySelector("[data-group-select-ls]")?.addEventListener("click",()=>{if(!It)return;const s=L.filter(u=>ra(u)&&(u.category==="lighting"||u.category==="sensor")).map(u=>u.id),i=new Set([...It.draftMemberIds,...s]);It.draftMemberIds=Array.from(i),D="",E()}),e.querySelector("[data-save-group]")?.addEventListener("submit",async s=>{if(s.preventDefault(),!t.upsertDeviceGroup)return;const i=s.currentTarget,u=i.dataset.saveGroup||void 0,v=new FormData(i),P=String(v.get("gName")??"").trim(),Q=v.get("gTrack")??"mesh_auto",ce=String(v.get("gType")??"灯光联动组"),tt=Array.from(new Set(v.getAll("gMemberIds").map(it=>String(it)).filter(Boolean)));if(!P)return;const Je=tt.map(it=>L.find(mt=>mt.id===it)).filter(it=>!!(it&&it.category!=="gateway"));if(Q==="mesh_auto"&&ce.includes("灯")&&!Je.some(it=>it.category==="lighting")){D="端侧灯光联动组至少需勾选 1 台照明执行设备（驱动器 / 开关面板），不可创建仅含网关或传感器的空壳组；可点击上方「一键勾选本层照明与传感」。",E();return}if(Je.length===0){D="请至少选择 1 台受控末端或传感器设备，不可创建空壳分组。",E();return}try{await t.upsertDeviceGroup({id:u,track:Q,groupType:ce,name:P,floorId:G,includesAdapter:Q==="mesh_auto",deviceIds:tt}),He(),kt(`${u?"已更新":"已新建"}${Q==="mesh_auto"?"端侧蓝牙 Mesh 自治组":"云端业务分组"}「${P}」（${tt.length} 台成员）。`),await ct(),E()}catch(it){D=Mt(it),E()}}),e.querySelectorAll("[data-del-group]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.delGroup,u=je.find(v=>v.id===i);!i||!u||(He(),Bt={title:`删除设备分组「${u.name}」`,body:"删除分组不会移除成员设备，但会解除该群组的批量联动配置。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_group",groupId:i}},E())})}),e.querySelectorAll("[data-test-group]").forEach(s=>{s.addEventListener("click",()=>{const i=je.find(v=>v.id===s.dataset.testGroup);if(!i)return;const u=L.filter(v=>i.deviceIds.includes(v.id)&&v.category!=="gateway");u.length&&qa("group_test",i.id,u.map(v=>v.id),G)})}),e.querySelector("[data-run-mesh-check]")?.addEventListener("click",()=>us()),e.querySelector("[data-clear-mesh-findings]")?.addEventListener("click",()=>{Za=[],E()}),e.querySelector("[data-sync-edge]")?.addEventListener("click",async()=>{if(!t.syncEdgeGateway||!G){lt("当前未选中可同步的楼层或后端同步接口未就绪。"),E();return}const s=Ie.version,i=Ie.dirty;try{const u=await t.syncEdgeGateway(G);Ie=u,Me[G]=u,!i&&u.version===s?kt(`本层已是最新边缘基线 v${u.version}（无新增配置变更），已重新校验网关连通。`):(delete ee[G],Y?.floorId===G&&(Y=null),kt(`已将本层配置下发至边缘网关（基线 v${u.version}）；请前往「交付验收」执行新版本全层自检后方可冻结。`)),E()}catch(u){lt(u,{label:"前往设备标记绑定网关 →",nav:"device_marking"}),E()}}),e.querySelectorAll("[data-topo-mode]").forEach(s=>{s.addEventListener("click",()=>{cn=s.dataset.topoMode??"mesh",E()})}),e.querySelectorAll("[data-inventory-view]").forEach(s=>{s.onclick=()=>{Ht=s.dataset.inventoryView==="topology"?"topology":"list",E(),e.querySelector(`[data-inventory-view="${Ht}"]`)?.focus()}});const Lt=e.querySelector("[data-group-search]");Lt?.addEventListener("input",()=>{Yt=Lt.value,E(),e.querySelector("[data-group-search]")?.focus()}),e.querySelectorAll("[data-select-group]").forEach(s=>{s.onclick=()=>{aa=s.dataset.selectGroup??null,E(),e.querySelector(`[data-select-group="${CSS.escape(aa??"")}"]`)?.focus()}}),e.querySelectorAll("[data-view-binding]").forEach(s=>{s.onclick=()=>{_n="binding",Pe=s.dataset.viewBinding??null,_e=!0,st="binding",zt(L.find(i=>i.id===Pe)),E()}});async function ut(s,i){const u=[...ie.values()].flat().find(Q=>Q.id===s);if(!u||!o.scope.allowedFloorIds.includes(u.floorId))return;const v=x,P=y;y=i,Nt(u.floorId),await ct(),!(G!==u.floorId||!L.some(Q=>Q.id===s))&&(Pe=s,_e=!0,st="binding",j={nav:P,label:en[P].title,scope:v,deviceId:s},zt(u),E(),e.querySelector('[data-drawer-tab="binding"]')?.focus({preventScroll:!0}))}e.querySelectorAll("[data-open-scoped-device]").forEach(s=>{s.onclick=()=>{ut(s.dataset.openScopedDevice,"device_list")}}),e.querySelectorAll("[data-topo-jump]").forEach(s=>{s.addEventListener("click",()=>{if(x.level!=="floor"){ut(s.dataset.topoJump,"device_marking");return}Pe=s.dataset.topoJump??null,_e=!0,st="binding",pt=!1,j={nav:y,label:en[y].title},y="device_marking";const i=L.find(u=>u.id===Pe);zt(i),E()})}),e.querySelector("[data-inspect-connection]")?.addEventListener("click",s=>{_t=s.currentTarget.dataset.inspectConnection??null,pa="all",da="",E(),_t&&e.querySelector(`[data-select-topo-conn="${CSS.escape(_t)}"],[data-expand-conn="${CSS.escape(_t)}"]`)?.focus()}),e.querySelector("[data-toggle-conn-more]")?.addEventListener("click",s=>{s.stopPropagation(),Dt=!Dt,ot=null,E()}),e.querySelectorAll("[data-toggle-conn-row-menu]").forEach(s=>{s.addEventListener("click",i=>{i.stopPropagation();const u=s.dataset.toggleConnRowMenu??null;ot=ot===u?null:u,Dt=!1,E()})}),e.querySelectorAll("[data-select-topo-conn]").forEach(s=>{s.addEventListener("click",()=>{_t=s.dataset.selectTopoConn??null,E()})}),e.querySelectorAll("[data-conn-jump-dev]").forEach(s=>{s.addEventListener("click",async()=>{const i=s.dataset.connJumpDev??null,u=s.dataset.connJumpFloor??"",v=x;u&&Nt(u),Pe=i,_e=!0,st="binding",j={nav:"connections",label:"系统接入",scope:v},y="device_list",await ct(),zt(L.find(P=>P.id===i)),E()})}),e.querySelector("[data-req-restart-edge]")?.addEventListener("click",()=>{Dt=!1,He(),Bt={title:"确认重启边缘服务",body:"重启将导致当前项目边缘网关通信短暂中断约 5 秒，正在进行的实时采集将自动重连。确认执行重启吗？",confirmLabel:"确认重启",danger:!0,action:{kind:"restart_edge",projectId:pe}},E()}),e.querySelectorAll("[data-conn-view]").forEach(s=>{s.addEventListener("click",()=>{dn=s.dataset.connView??"list",E()})}),e.querySelector("[data-conn-search]")?.addEventListener("input",s=>{da=s.currentTarget.value,E();const i=e.querySelector("[data-conn-search]");i&&(i.focus(),i.setSelectionRange(da.length,da.length))}),e.querySelector("[data-conn-status-filter]")?.addEventListener("change",s=>{pa=s.currentTarget.value??"all",E()}),e.querySelector("[data-conn-project]")?.addEventListener("change",s=>{const i=s.currentTarget.value,u=e.querySelector("[data-save-conn]"),v=new FormData(u);Fa={projectId:i,buildingId:"",floorId:"",name:String(v.get("cName")??""),protocol:String(v.get("cProto")??"bacnet_ip"),endpoint:String(v.get("cEndpoint")??"")},E(),e.querySelector("[data-conn-project]")?.focus()}),e.querySelector("[data-conn-bld-select]")?.addEventListener("change",s=>{const i=s.currentTarget.value,u=e.querySelector('[data-save-conn] select[name="cFloor"]');if(!u)return;if(!i){u.disabled=!0,u.innerHTML='<option value="">全项目不限楼层</option>';return}u.disabled=!1;const v=Ot(i);u.innerHTML=`<option value="">整栋 / 不限楼层</option>${v.map(P=>`<option value="${a(P.id)}">${a(P.name)}</option>`).join("")}`}),e.querySelector("[data-save-conn]")?.addEventListener("submit",async s=>{if(s.preventDefault(),!t.upsertConnection)return;const i=s.currentTarget,u=i.dataset.saveConn||void 0,v=new FormData(i),P=String(v.get("cName")??"").trim(),Q=String(v.get("cProto")??"bacnet_ip"),ce=String(v.get("cEndpoint")??"").trim(),tt=String(v.get("cBuilding")??"").trim(),Je=String(v.get("cFloor")??"").trim(),it=$e.find(mt=>mt.id===u)?.projectId??String(v.get("cProject")??Fa?.projectId??"");if(Fa={projectId:it,name:P,buildingId:tt,floorId:Je,protocol:Q,endpoint:ce},!P||!ce||!M.projects.some(mt=>mt.id===it)||tt&&!M.buildings.some(mt=>mt.id===tt&&mt.projectId===it)||Je&&!M.floors.some(mt=>mt.id===Je&&mt.buildingId===tt)){D="请选择有效的项目和服务范围。",E();return}try{const mt=await t.upsertConnection({id:u,projectId:it,buildingId:tt,floorId:Je,name:P,protocol:Q,endpoint:ce});He(),Ft="",et=u?`已更新接入通道「${P}」（${ce}）。`:`已接入「${P}」（${ce}），当前关联 ${mt.collectedPoints} 原始采集点。`,await Ca(),E()}catch(mt){D=Mt(mt),E(),e.querySelector('[data-save-conn] input[name="cEndpoint"]')?.focus()}}),e.querySelectorAll("[data-del-conn]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.delConn,u=$e.find(v=>v.id===i);!i||!u||(He(),ot=null,Bt={title:`删除接入通道「${u.name}」`,body:`删除后将停止对端点 ${u.endpoint} 的数据采集与控制下发，此操作不可撤销。确认删除吗？`,confirmLabel:"确认删除",danger:!0,action:{kind:"delete_connection",connectionId:i}},E())})}),e.querySelectorAll("[data-expand-conn]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.expandConn??null;_t=_t===i?null:i,E()})}),e.querySelectorAll("[data-ping-conn]").forEach(s=>{s.addEventListener("click",()=>{const i=$e.find(u=>u.id===s.dataset.pingConn);i&&qa("connection_probe",i.id,[],i.floorId||void 0)})}),e.querySelectorAll("[data-copy-endpoint]").forEach(s=>{s.addEventListener("click",async()=>{const i=s.dataset.endpointVal??"",u=s.dataset.copyEndpoint??null;ot=null;try{await navigator.clipboard.writeText(i),ja=u,et=`已复制接入端点：${i}`,E(),window.setTimeout(()=>{ja=null,E()},1600)}catch{}})}),e.querySelectorAll("[data-acc-filter]").forEach(s=>{s.addEventListener("click",()=>{O=s.dataset.accFilter??"all",E()})}),e.querySelectorAll("[data-toggle-defer-floor]").forEach(s=>{s.addEventListener("click",async()=>{const i=s.dataset.toggleDeferFloor,u=s.dataset.deferNext==="1";if(!(!i||!t.toggleFloorDeferred))try{const v=await t.toggleFloorDeferred(i,u);xe=new Set(v);const P=M.floors.find(Q=>Q.id===i)?.name??i;et=u?`已将「${P}」标为本期不纳入（预留），不再计入缺项与同步分母。`:`已将「${P}」恢复纳入本期交付范围。`,E()}catch(v){lt(v),E()}})}),e.querySelectorAll("[data-open-snapshot]").forEach(s=>{s.addEventListener("click",async()=>{const i=s.dataset.openSnapshot,u=ue.find(P=>P.id===i);if(!i||!u)return;He();const v=t.getDeliverySnapshotMeta?await t.getDeliverySnapshotMeta(i).catch(()=>null):null;if(v)Et={batch:u,meta:v};else{const P=M.floors.find(Q=>Q.id===u.floorId)?.name??u.floorId;Et={batch:u,meta:{batchId:u.id,floorId:u.floorId,floorName:P,snapshotSource:"legacy_missing",planVersion:0,edgeSyncVersion:0,configSignature:"",fttPassedAt:null,devices:[]}}}E()})}),e.querySelector("[data-sign-off-delivery]")?.addEventListener("submit",async s=>{if(s.preventDefault(),!t.signOffDeliveryBatch||!o.scope.canReceiveDelivery)return;const i=s.currentTarget,u=i.dataset.signOffDelivery,v=new FormData(i),P=String(v.get("signRecipient")??"").trim(),Q=String(v.get("signNote")??"").trim();if(!P){D="请填写接收方签收人姓名与部门后再确认签收。",E();return}try{const ce=Et?.meta;if(!ce||ce.batchId!==u||!ce.configSignature||!Et||!_a(Wt(),Et.batch,ce).canSignOff)throw new Error("签收证据或授权已变化，请重新核对当前基线");const tt=await t.signOffDeliveryBatch(u,P,Q,ce.configSignature);await Ut();const Je=t.getDeliverySnapshotMeta?await t.getDeliverySnapshotMeta(u).catch(()=>null):null;Je&&(Et={batch:tt,meta:Je}),D="",kt(`交付基线 ${tt.versionTag} 已由「${P}」正式签收交付（状态：已交付）。`),E()}catch(ce){D=Mt(ce),E()}}),e.querySelector("[data-open-reject-form]")?.addEventListener("click",()=>{Ma=!Ma,D="",E(),Ma&&e.querySelector("[data-reject-reason-input]")?.focus()}),e.querySelector("[data-cancel-reject-form]")?.addEventListener("click",()=>{Ma=!1,Ja="",D="",E()}),e.querySelector("[data-reject-reason-input]")?.addEventListener("input",s=>{Ja=s.currentTarget.value}),e.querySelector("[data-confirm-reject-delivery]")?.addEventListener("submit",async s=>{if(s.preventDefault(),!t.rejectDeliveryBatch||!o.scope.canReceiveDelivery)return;const i=s.currentTarget,u=i.dataset.confirmRejectDelivery,v=String(new FormData(i).get("rejectReason")??"").trim();if(Ja=v,!v){D="请填写具体退回整改原因后再确认退回。",E(),e.querySelector("[data-reject-reason-input]")?.focus();return}try{if(!Et||Et.batch.id!==u||Et.batch.status!=="frozen")throw new Error("交付批次状态已变化，请重新打开快照后再退回");if(i.inert)return;i.inert=!0;const P=Et.batch,Q=Et.meta?.configSignature;if(!Q)throw new Error("缺少冻结版本，请刷新交付记录。");const ce=await t.rejectDeliveryBatch(u,v,Q);if(ce.id!==P.id||ce.floorId!==P.floorId||ce.projectId!==P.projectId||ce.versionTag!==P.versionTag||ce.status!=="draft")throw new Error("未收到当前批次的退回状态。");if(Et?.batch.id!==u||!i.isConnected)return;await Ut(),He(),kt(`基线 ${ce.versionTag} 已退回整改（原因：${v}）。`),E()}catch(P){D=Mt(P),E()}}),e.querySelector("[data-export-snapshot]")?.addEventListener("click",()=>{Et&&gs(Et.batch,Et.meta)}),e.querySelectorAll("[data-progress-view]").forEach(s=>s.onclick=()=>{Ea=s.dataset.progressView==="history"?"history":"checks",E(),e.querySelector(`[data-progress-view="${Ea}"]`)?.focus({preventScroll:!0})}),e.querySelectorAll("[data-matrix-nav]").forEach(s=>{s.addEventListener("click",async()=>{const i=s.dataset.matrixFloor,u=s.dataset.matrixNav??"device_marking",v=s.dataset.matrixOffline==="1",P=x;y=u,i&&Nt(i),j={nav:"acceptance",label:"配置进度",scope:P,deviceId:s.dataset.matrixDevice,floorId:i},Pe=s.dataset.matrixDevice||null,_e=!!Pe,Pe&&(st="binding"),u==="project_config"&&(A=i?"floor":"overview"),u==="device_list"&&v&&(ka="offline"),await ct(),E()})}),e.querySelector("[data-submit-stage-snapshot]")?.addEventListener("click",async s=>{if(!t.saveDeliveryStageSnapshot)return;const i=s.currentTarget.dataset.submitStageSnapshot||mn;if(!i)return;const u=e.querySelector("[data-confirm-freeze]"),v=u?String(new FormData(u).get("freezeNote")??"").trim():"";try{const P=await t.saveDeliveryStageSnapshot(i,v||"阶段性施工留档");He(),Ft="",et=`已保存阶段留档 ${P.versionTag}（已核验 ${P.verifiedCount}/${P.deviceCount} 台，状态：阶段留档）。`,await Ut(),await ct(),E()}catch(P){D=Mt(P),E()}}),e.querySelector("[data-confirm-freeze]")?.addEventListener("submit",async s=>{s.preventDefault();const i=s.currentTarget,u=i.dataset.confirmFreeze||mn||G;if(!u)return;const v=new FormData(i),P=String(v.get("freezeNote")??"").trim();try{const Q=S[u];if(!Q||!Oa(Wt(),u).readyForFormalFreeze)throw new Error("当前范围或门控已变化，请重新核对");const ce=await t.freezeDeliveryBatch(u,P||"全层自检通过，正式交付冻结",Q);He(),kt(`已生成正式交付冻结基线 ${ce.versionTag}（核验 ${ce.verifiedCount}/${ce.deviceCount}），可在下方记录中执行「去签收」。`),await Ut(),await ct(),E()}catch(Q){D=Mt(Q),E()}})}return await vt(),we&&(Ft="该楼层不存在或当前账户无法访问。请从项目配置选择可访问的楼宇。",E()),()=>{De+=1,gn+=1,zn+=1,document.removeEventListener("keydown",Rn),document.removeEventListener("click",vn),hn?.(),d.destroy()}}function Al(e){const t=e.match(/\b((?:FCU|VAV|AHU|PAU|GW|AP|SW|DM)-\d+)\b/i);if(t?.[1])return t[1].toUpperCase();const n=e.replace(/^[A-Z]?\d+F\s*|[A-Z]?RF\s*|[A-Z]?B\d+\s*/i,"").trim()||e.trim();return n.length>8?`${n.slice(0,7)}…`:n}function Mn(e,t){const n=e.telemetry[t];return!n||n.stale||e.connectivity!=="online"||n.value===null||typeof n.value=="number"&&!Number.isFinite(n.value)?null:n.value}function sa(e,t){if(t==="device.restore_auto")return e.category==="lighting"||e.category==="hvac";const[n,o]=t.split(".");return e.category===n&&!!(o&&e.telemetry[o]?.writable)}function Co(e){const t=Al(e.name);if(e.connectivity==="offline")return`${t} 离线`;const n=e.category==="lighting"?"dimming":e.category==="hvac"?"setpoint":"temp",o=Mn(e,n);return o!==null?`${t} ${o}${e.telemetry[n]?.unit??(n==="dimming"?"%":"°C")}`:t}const qo={gateway:"网关",lighting:"照明",hvac:"暖通空调",sensor:"环境传感",meter:"计量表"},Cl={queued:{text:"已排队",badge:"pacom-badge--neutral"},dispatched:{text:"已下发网关",badge:"pacom-badge--accent"},verified_success:{text:"回读已确认",badge:"pacom-badge--online"},timeout:{text:"回读超时",badge:"pacom-badge--critical"},rejected:{text:"设备拒绝",badge:"pacom-badge--warning"},failed:{text:"执行失败",badge:"pacom-badge--critical"}},ql=le("chevron-down",12);function se(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function Do(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面"))return 999;const n=t.match(/(-?\d+)/);if(!n)return 0;const o=Number(n[1]);return t.startsWith("B")?-Math.abs(o):o}async function Dl(e,t,n){const o=Gt(await t.getSpatialTree(),n.scope),l=n.scope.canControlDevices,d=n.scope.canManageAlarms,c=n.scope.allowedZoneIds?.length?n.scope.allowedZoneIds:null,p=O=>n.scope.allowedFloorIds.includes(O),m=o.floors.filter(O=>p(O.id)),f=c||o.projects.length<=1&&o.buildings.length<=1&&m.length<=1?"floors-only":o.projects.length>1?"multi-project":o.buildings.length>1?"single-project-multi-building":"single-building",b=f==="multi-project",g=f==="multi-project"||f==="single-project-multi-building",$=f!=="floors-only",y=f==="floors-only"&&m.length<=1;let A=Sa(),x="devices",w=!1,r=!1,X="",te="",M="all",L="all";const ie=new URLSearchParams(window.location.hash.split("?")[1]??""),de=m.find(O=>O.id===ie.get("floor")),Le=o.buildings.find(O=>O.id===de?.buildingId);de&&Le&&(A={level:"floor",projectId:Le.projectId,buildingId:Le.id,floorId:de.id});const ae=ie.get("device"),ke=ie.get("zone");let ve=ae,Ie=!!ae,Me="control",qe="",je=!1,Ge="today",$e="devices";const ue=t.mode==="demo",k=new Set,S=new Set;let _=[],ee=[],xe=[],Ve=[],De=null,Z=null,oe=null,V=null,T=[],U=0,me="",Be=!1,Ke="",we="",pe=!1,ge=0;const G=new Map,ze=new Map;let R=[],q=[];function I(O){const Y=re(O,_,R,q);ee=Y.alarms,xe=Y.orders}const B={devices:new Set,alarms:new Set,orders:new Set};function N(O,Y){const D=B[O].size;if(!D)return String(Y);const j=st(A).length;return D>=j?"暂无数据":`${Y}（已读 ${j-D}/${j} 层）`}function re(O,Y,D,j){return eo(O,n.scope,Y,D,j)}let be=1,Ee=0,Ae=0,J=null,h=!1;function W(O,Y){const D=ea(O);return D.status==="forbidden"?`当前账号无权查看${Y}（403）`:`${Y}加载失败：${D.detail}`}function K(O,Y){if(Y<=1)return{left:50,top:48};if(Y===2)return O===0?{left:56,top:44}:{left:34,top:60};const D=Math.min(3,Math.ceil(Math.sqrt(Y))),j=Math.ceil(Y/D),F=O%D,H=Math.floor(O/D),ne=D===1?50:20+60/(D-1)*F,fe=j===1?48:24+52/(j-1)*H;return{left:Math.round(ne),top:Math.round(fe)}}function Fe(){return o.zones.filter(O=>!(A.level==="floor"&&O.floorId!==A.floorId||c&&!c.includes(O.id)))}function at(O){return[...o.floors.filter(D=>D.buildingId!==O?!1:f==="floors-only"?n.scope.allowedFloorIds.includes(D.id):!0)].sort((D,j)=>Do(j.name)-Do(D.name))}function _e(O){const Y=at(O),D=Y.filter(H=>H.kind==="above").sort((H,ne)=>H.level-ne.level),j=D.find(H=>!!H.plan),F=D.find(H=>H.level===1)??D[0];return j??F??Y.find(H=>!!H.plan)??Y[0]??null}function st(O){if(O.level==="floor")return m.filter(Y=>Y.id===O.floorId);if(O.level==="building")return at(O.buildingId).filter(Y=>p(Y.id));if(O.level==="project"){const Y=new Set(o.buildings.filter(D=>D.projectId===O.projectId).map(D=>D.id));return m.filter(D=>Y.has(D.buildingId))}return m}function Pe(O){if(O.level==="all-projects")return"全部项目";const Y=o.projects.find(F=>F.id===O.projectId);if(O.level==="project")return Y?.name??"当前项目";const D=o.buildings.find(F=>F.id===O.buildingId);if(O.level==="building")return[Y?.name,D?.name].filter(Boolean).join(" ")||"当前楼宇";const j=o.floors.find(F=>F.id===O.floorId);return[Y?.name,D?.name,j?.name].filter(Boolean).join(" ")||"当前楼层"}function dt(O){const Y=new Set(at(O).map(D=>D.id));return ee.some(D=>Y.has(D.floorId)&&D.status==="active")}function qt(O){return ee.some(Y=>Y.floorId===O&&Y.status==="active")}function pt(O){const Y=o.projects[0];if(!Y)return{level:"all-projects"};let D=O;if(D.level==="floor"){const j=D.floorId,F=o.floors.find(ne=>ne.id===j&&p(ne.id)),H=F?o.buildings.find(ne=>ne.id===F.buildingId):null;F&&H?D={level:"floor",projectId:H.projectId,buildingId:H.id,floorId:F.id}:D={level:"all-projects"}}else if(D.level==="building"){const j=D.buildingId,F=o.buildings.find(H=>H.id===j);F?D={level:"building",projectId:F.projectId,buildingId:F.id}:D={level:"all-projects"}}else if(D.level==="project"){const j=D.projectId;o.projects.find(H=>H.id===j)||(D={level:"all-projects"})}if(D.level==="all-projects"&&!b&&(D={level:"project",projectId:Y.id}),D.level==="project"&&!g){const j=D.projectId,F=o.buildings.find(H=>H.projectId===j)??o.buildings[0];F&&(D={level:"building",projectId:F.projectId,buildingId:F.id})}if(D.level==="building"&&!$){const j=_e(D.buildingId)??m[0];j&&(D={level:"floor",projectId:o.buildings.find(H=>H.id===j.buildingId)?.projectId??D.projectId,buildingId:j.buildingId,floorId:j.id})}return D}async function ft(O,Y=!1){const D=++U;if(o.projects.length===0){A={level:"all-projects"},Ua(A),_=[],ee=[],xe=[],Ve=[],Z=null,oe=null,V=null,T=[],ot();return}const j=pt(O);if(me="",pe=!1,De=null,G.clear(),R=[],q=[],Ke="",we="",Object.values(B).forEach(F=>F.clear()),_=[],ee=[],xe=[],ve=Y?ae:null,Ie=!1,Be=!0,A=j,Ua(j),Z=null,oe=null,V=null,T=[],Ve=[],qe="",L=Y&&ke?ke:"all",je=!1,r=!1,w=!1,S.clear(),be=1,Ee=0,Ae=0,J&&(J(),J=null),ot(),A.level==="floor"){const F=A.floorId,[H,ne,fe,Ce]=await Promise.allSettled([t.getFloorDevices(F),t.listAlarms(F),t.listWorkOrders(F),t.listFloorDocs?t.listFloorDocs(F):Promise.resolve([])]);if(h||D!==U||A.level!=="floor"||A.floorId!==F)return;H.status==="fulfilled"?(_=$a(H.value,F,n.scope),me=F):(_=[],ve=null,Ie=!1,B.devices.add(F),Z=W(H.reason,"该楼层设备")),ne.status==="fulfilled"?R=ne.value:(ee=[],B.alarms.add(F),oe=W(ne.reason,"该楼层告警")),fe.status==="fulfilled"?q=fe.value:(xe=[],B.orders.add(F),V=W(fe.reason,"该楼层工单")),I(F),c&&H.status==="rejected"&&(B.alarms.add(F),B.orders.add(F)),Ve=Ce.status==="fulfilled"?Ce.value:[],we=Ce.status==="rejected"?W(Ce.reason,"楼层文档"):"",Z||(_.some(Oe=>Oe.id===ve)?Y&&ae&&(Ie=!0):(ve=_[1]?.id??_[0]?.id??null,Ie=!1));const he=()=>!h&&D===U,Re={device:0,alarm:0,receipt:0};J=t.subscribeFloorEvents(F,async Oe=>{if(!he())return;const Xe=Oe.type==="control.receipt.updated"?"receipt":Oe.type==="alarm.changed"?"alarm":Oe.type==="telemetry.updated"||Oe.type==="device.connectivity"?"device":null;if(!Xe)return;const gt=Oe.type==="control.receipt.updated"?G.get(Oe.batchId):void 0;if(Xe==="receipt"&&!gt)return;const Ne=gt?++gt.revision:++Re[Xe],rt=()=>he()&&(gt?gt.revision:Re[Xe])===Ne;try{if(Oe.type==="control.receipt.updated"){const St=await t.getControlBatch(Oe.batchId);rt()&&gt&&St.batchId===Oe.batchId&&Vt(St,gt)}else if(Xe==="device"){const St=await t.getFloorDevices(F);if(!rt())return;_=$a(St,F,n.scope),me=F,B.devices.delete(F),Z=null,c&&(oe||B.alarms.delete(F),V||B.orders.delete(F)),I(F)}else{const St=await t.listAlarms(F);if(!rt())return;R=St,I(F),B.alarms.delete(F),oe=null}}catch(St){if(!rt())return;Xe==="device"?(_=[],me="",Ie=!1,c&&(ee=[],xe=[],B.alarms.add(F),B.orders.add(F)),B.devices.add(F),Z=W(St,"该楼层设备")):Xe==="alarm"?(R=[],I(F),B.alarms.add(F),oe=W(St,"该楼层告警")):Ke=W(St,"控制回执")}rt()&&Yt()})}else{Ie=!1;const F=st(A);if(F.length===0)_=[],ee=[],xe=[];else{const H=[],ne=[],fe=[],Ce=[];for(let he=0;he<F.length;he+=4){const Re=await Promise.all(F.slice(he,he+4).map(async Oe=>{const[Xe,gt,Ne]=await Promise.allSettled([t.getFloorDevices(Oe.id),t.listAlarms(Oe.id),t.listWorkOrders(Oe.id)]);return{fl:Oe,dRes:Xe,aRes:gt,wRes:Ne}}));if(D!==U)return;for(const{fl:Oe,dRes:Xe,aRes:gt,wRes:Ne}of Re){const St=[o.buildings.find(ua=>ua.id===Oe.buildingId)?.name??"",Oe.name].filter(Boolean).join(" ")||Oe.id,$t=re(Oe.id,Xe.status==="fulfilled"?Xe.value:[],gt.status==="fulfilled"?gt.value:[],Ne.status==="fulfilled"?Ne.value:[]);c&&Xe.status==="rejected"&&(B.alarms.add(Oe.id),B.orders.add(Oe.id)),Xe.status==="fulfilled"?H.push(...$a(Xe.value,Oe.id,n.scope)):(B.devices.add(Oe.id),Ce.push(`${St} 设备：${W(Xe.reason,"设备")}`)),gt.status==="fulfilled"?ne.push(...$t.alarms):(B.alarms.add(Oe.id),Ce.push(`${St} 告警：${W(gt.reason,"告警")}`)),Ne.status==="fulfilled"?fe.push(...$t.orders):(B.orders.add(Oe.id),Ce.push(`${St} 工单：${W(Ne.reason,"工单")}`))}}if(D!==U)return;_=H,ee=ne,xe=fe,T=Ce}}Be=!1,ot()}function Ct(O){return O?o.zones.find(Y=>Y.id===O)?.name??O:"未分配逻辑区"}function Kt(){const O=te.trim().toLowerCase();return _.filter(Y=>L!=="all"&&Y.logicalZoneId!==L||M!=="all"&&Y.category!==M?!1:O?Y.name.toLowerCase().includes(O)||Y.id.toLowerCase().includes(O)||Ct(Y.logicalZoneId).toLowerCase().includes(O):!0)}function Vt(O,Y){if(A.level!=="floor"||O.floorId!==A.floorId)throw new Error("回执范围不一致，请重新核对。");if(new Set(O.receipts.map(j=>j.deviceId)).size!==O.receipts.length||O.receipts.some(j=>!Y.ids.has(j.deviceId)||j.command!==Y.command||j.targetValue!==Y.value))throw new Error("控制回执与下发对象不一致。");(!De||(G.get(De.batchId)?.sequence??0)<=Y.sequence)&&(De=O);for(const j of O.receipts)j.status!=="verified_success"||!_.some(F=>F.id===j.deviceId)||(ze.get(j.deviceId)??0)>Y.sequence||(ze.set(j.deviceId,Y.sequence),j.command==="device.restore_auto"?k.delete(j.deviceId):k.add(j.deviceId))}async function Ht(O,Y,D){if(h||pe||A.level!=="floor"||me!==A.floorId||!l||!O.length)return;const j=[...new Set(O)];if(j.map(fe=>_.find(Ce=>Ce.floorId===me&&Ce.id===fe)).some(fe=>!fe||!sa(fe,Y))){Ke="所选设备未全部开放此控制项。",Yt();return}const H=U,ne={sequence:++ge,ids:new Set(j),command:Y,value:D,revision:0};pe=!0,Ke="正在提交设备控制…",Yt();try{const fe=await t.dispatchControlBatch({floorId:me,idempotencyKey:crypto.randomUUID(),targets:j.map(Ce=>({deviceId:Ce,command:Y,targetValue:D}))});if(h||H!==U)return;if(!fe.batchId)throw new Error("缺少控制批次号。");Vt(fe,ne),G.set(fe.batchId,ne),Ke=fe.receipts.length?"":"已提交，等待逐设备回执。"}catch(fe){if(h||H!==U)return;Ke=fe instanceof Error?`控制未确认：${fe.message}`:"控制未确认，请核对设备状态。"}finally{!h&&H===U&&(pe=!1,Yt())}}function Yt(){const O=document.activeElement,Y=O?.dataset?.role,D=O&&"selectionStart"in O?O.selectionStart:null,j=O&&"selectionEnd"in O?O.selectionEnd:null,F=e.querySelector(".pacom-list")?.scrollTop??0;ot();const H=e.querySelector(".pacom-list");if(H&&(H.scrollTop=F),Y==="search"||Y==="space-search"){const ne=e.querySelector(`[data-role="${Y}"]`);ne&&(ne.focus(),D!==null&&j!==null&&ne.setSelectionRange(D,j))}}function aa(){const O=e.querySelector('[data-role="canvas-viewport"]');O&&(O.style.transform=`translate(${Ee}px, ${Ae}px) scale(${be})`);const Y=e.querySelector('[data-role="zoom-label"]');Y&&(Y.textContent=`${Math.round(be*100)}%`)}function ca(O){if(O==="all")return{level:"all-projects"};const Y=O.split(":");return Y[0]==="project"&&Y[1]?{level:"project",projectId:Y[1]}:Y[0]==="building"&&Y[1]&&Y[2]?{level:"building",projectId:Y[1],buildingId:Y[2]}:Y[0]==="floor"&&Y[1]&&Y[2]&&Y[3]?{level:"floor",projectId:Y[1],buildingId:Y[2],floorId:Y[3]}:{level:"all-projects"}}function ka(O){const Y=A;if(Y.level==="all-projects"){const D=te.trim().toLowerCase(),j=o.projects.filter(F=>!D||F.name.toLowerCase().includes(D));return`
        <div class="pacom-hud-sheet-head">
          <strong style="font-size:13px; font-weight:500;">授权园区（${j.length}）</strong>
          <button type="button" class="pacom-drawer-close" data-close-hud="1" aria-label="收起列表">${le("x",14)}</button>
        </div>
        <div class="pacom-list" style="gap:6px; padding:8px;">
          ${j.map(F=>{const H=o.buildings.filter(ne=>ne.projectId===F.id).length;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left;" data-nav-scope="project:${se(F.id)}">
                  <div>
                    <div class="pacom-row-title">${se(F.name)}</div>
                    <div class="pacom-row-sub">${se(F.city??"")} ｜ ${H} 栋楼宇</div>
                  </div>
                  <span class="pacom-badge pacom-badge--accent">进入 →</span>
                </button>`}).join("")}
        </div>
      `}if(Y.level==="project"){const D=te.trim().toLowerCase(),j=o.buildings.filter(F=>F.projectId===Y.projectId&&(!D||F.name.toLowerCase().includes(D)));return`
        <div class="pacom-hud-sheet-head">
          <strong style="font-size:13px; font-weight:500;">园区楼宇（${j.length}）</strong>
          <button type="button" class="pacom-drawer-close" data-close-hud="1" aria-label="收起列表">${le("x",14)}</button>
        </div>
        <div class="pacom-list" style="gap:4px; padding:8px;">
          ${j.map(F=>{const H=new Set(at(F.id).map(Re=>Re.id)),ne=_.filter(Re=>H.has(Re.floorId)),fe=ne.filter(Re=>Re.connectivity==="online").length,Ce=dt(F.id),he=ne.length?Math.round(fe/ne.length*100):null;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left;" data-nav-scope="building:${se(F.projectId)}:${se(F.id)}">
                  <div style="display:flex; align-items:center; gap:8px; min-width:0;">
                    <span class="pacom-dot ${Ce?"pacom-dot--warning":fe>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <div>
                      <div class="pacom-row-title">${se(F.name)}</div>
                      <div class="pacom-row-sub">地上 ${F.aboveFloors} 层 ｜ ${F.areaSqm??"-"} m²</div>
                    </div>
                  </div>
                  <span class="pacom-badge ${he!==null?"pacom-badge--accent":"pacom-badge--neutral"}">${he!==null?`在线 ${he}%`:"暂无设备"}</span>
                </button>`}).join("")}
        </div>
      `}if(Y.level==="building"){const D=te.trim().toLowerCase(),j=at(Y.buildingId).filter(H=>!D||H.name.toLowerCase().includes(D)),F=o.buildings.find(H=>H.id===Y.buildingId);return`
        <div class="pacom-hud-sheet-head">
          <strong style="font-size:13px; font-weight:500;">${se(F?.name??"楼宇")} 楼层导览（${j.length}）</strong>
          <button type="button" class="pacom-drawer-close" data-close-hud="1" aria-label="收起列表">${le("x",14)}</button>
        </div>
        <div class="pacom-list" style="gap:4px; padding:8px;">
          ${j.map(H=>{const ne=p(H.id),fe=ee.filter(Ce=>Ce.floorId===H.id&&Ce.status==="active").length;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left; ${ne?"":"opacity:0.6;"}" data-nav-scope="floor:${se(Y.projectId)}:${se(Y.buildingId)}:${se(H.id)}">
                  <div style="display:flex; align-items:center; gap:8px;">
                    <span class="pacom-dot ${fe>0?"pacom-dot--warning":H.plan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <div>
                      <div class="pacom-row-title">${se(F?.name??"")} ${se(H.name)}</div>
                      <div class="pacom-row-sub">${H.plan?"2D 平面控图就绪":"暂未上传平面图"}${fe>0?` ｜ ${fe} 告警`:""}</div>
                    </div>
                  </div>
                  <span class="pacom-badge ${ne&&H.plan?"pacom-badge--online":"pacom-badge--neutral"}">${ne?H.plan?"进入 →":"待部署":"未授权"}</span>
                </button>`}).join("")}
        </div>
      `}if(x==="devices"){const D=Kt(),j=Fe(),F=Array.from(S);return`
        <div class="pacom-pane-toolbar" style="padding:10px 12px; gap:8px;">
          ${c?`<div class="pacom-info-banner">我的区域视图：仅显示获授权的 ${c.length} 个功能区及设备。</div>`:""}
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
            <select class="pacom-select" style="height:28px; font-size:12px;" name="deviceCategory" data-role="category" aria-label="按设备类型筛选">
              <option value="all" ${M==="all"?"selected":""}>全部类型</option>
              <option value="lighting" ${M==="lighting"?"selected":""}>照明</option>
              <option value="hvac" ${M==="hvac"?"selected":""}>暖通空调</option>
              <option value="sensor" ${M==="sensor"?"selected":""}>环境传感</option>
              <option value="gateway" ${M==="gateway"?"selected":""}>网关</option>
            </select>
            <span style="font-size:12px; color:var(--pacom-text-secondary);">可见 ${D.length} 台${l&&F.length?` ｜ 已选 ${F.length}`:""}</span>
            <button type="button" class="pacom-drawer-close" data-close-hud="1" aria-label="收起列表">${le("x",14)}</button>
          </div>
          ${j.length>0&&!Z?`<div class="pacom-zone-pills" role="group" aria-label="按功能区筛选">
                  <button type="button" class="pacom-zone-pill ${L==="all"?"is-active":""}" data-filter-zone="all">全部区域</button>
                  ${j.map(H=>`<button type="button" class="pacom-zone-pill ${L===H.id?"is-active":""}" data-filter-zone="${se(H.id)}">${se(H.name.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</button>`).join("")}
                </div>`:""}
        </div>
        <div class="pacom-list" style="padding:6px;">
          ${Z?`<div class="pacom-alert-banner">${se(Z)}</div>`:D.length===0?'<div class="pacom-row-sub" style="padding:20px; text-align:center;">没有匹配的设备</div>':D.map(H=>{const ne=H.id===ve&&Ie,fe=S.has(H.id),Ce=H.connectivity==="offline",he=Ce?"pacom-dot--critical":"pacom-dot--online",Re=Ce?"离线":H.category==="lighting"?`${H.telemetry.dimming?.value??"--"}%`:H.category==="hvac"?`${H.telemetry.setpoint?.value??"--"}°C`:H.category==="sensor"?`${H.telemetry.temp?.value??"--"}°C`:"在线";return`
                        <div class="pacom-row ${ne?"is-selected":""}" data-select-device="${se(H.id)}" style="padding:8px;">
                          <div class="pacom-row-main">
                            ${l?`<input type="checkbox" name="devCheck-${se(H.id)}" data-check-device="${se(H.id)}" ${fe?"checked":""} style="margin-top:3px;" aria-label="勾选 ${se(H.name)}" />`:""}
                            <div style="min-width:0;">
                              <div class="pacom-row-title" style="font-size:13px;">${se(H.name)}</div>
                              <div class="pacom-row-sub">${se(Ct(H.logicalZoneId).replace(/^(?:\d+F|B\d+|RF)\s*/i,""))} ｜ ${se(qo[H.category])}</div>
                            </div>
                          </div>
                          <span class="pacom-badge ${Ce?"pacom-badge--critical":"pacom-badge--online"}">
                            <span class="pacom-dot ${he}"></span>${se(Re)}
                          </span>
                        </div>`}).join("")}
        </div>
        ${l&&F.length>0?`
            <div class="pacom-batch-bar" style="padding:8px 12px;">
              <span style="font-size:12px;">已选 <strong>${F.length} 台</strong></span>
              <div style="display:flex; gap:6px;">
                <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-batch-cmd="lighting.power" data-batch-val="true">批量开启</button>
                <button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-batch-cmd="lighting.power" data-batch-val="false">批量关闭</button>
              </div>
            </div>`:""}
      `}if(x==="zones"){const D=Fe(),j={"zone-e7f-lab-east":{temp:"23.2°C",occ:"有人 74%"},"zone-e7f-office-west":{temp:"24.1°C",occ:"有人 52%"},"zone-e7f-meeting-702":{temp:"22.8°C",occ:"会议中"},"zone-e7f-corridor":{temp:"23.9°C",occ:"通行区"}};return`
        <div class="pacom-hud-sheet-head">
          <strong style="font-size:13px; font-weight:500;">功能区快控（${D.length}）</strong>
          <button type="button" class="pacom-drawer-close" data-close-hud="1" aria-label="收起列表">${le("x",14)}</button>
        </div>
        <div class="pacom-list" style="gap:8px; padding:10px;">
          ${D.map(F=>{const H=_.filter(Re=>Re.logicalZoneId===F.id),ne=H.filter(Re=>Re.connectivity==="online").length,fe=H.filter(Re=>Re.category==="lighting"||Re.category==="hvac").length,Ce=L===F.id,he=j[F.id]??{temp:"23.4°C",occ:"正常"};return`
                <div class="pacom-control-box" style="background:${Ce?"var(--pacom-surface-card)":"#fff"}; cursor:pointer; ${Ce?"box-shadow:0 0 0 1.5px var(--pacom-accent-solid);":""}" data-filter-zone="${se(Ce?"all":F.id)}">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                    <strong style="font-size:13px; font-weight:500;">${se(F.name.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</strong>
                    <span class="pacom-badge pacom-badge--online">在线 ${ne}/${H.length}</span>
                  </div>
                  <div class="pacom-row-sub">实时 ${he.temp} ｜ ${he.occ}</div>
                  ${fe>0?`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-zone-power="${se(F.id)}" data-zone-val="true" ${l?"":"disabled"}>区域全开</button>
                        <button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-zone-power="${se(F.id)}" data-zone-val="false" ${l?"":"disabled"}>区域全关</button>
                      </div>`:'<div class="pacom-row-sub">弱电 / 网关基础区</div>'}
                </div>`}).join("")}
        </div>
      `}return`
      <div class="pacom-hud-sheet-head">
        <strong style="font-size:13px; font-weight:500;">本层告警（${ee.length}）</strong>
        <div style="display:flex; align-items:center; gap:4px;">
          <button type="button" class="pacom-btn pacom-btn--ghost" style="height:24px; padding:0 8px; font-size:12px;" data-go-alarms="1">告警工单 →</button>
          <button type="button" class="pacom-drawer-close" data-close-hud="1" aria-label="收起列表">${le("x",14)}</button>
        </div>
      </div>
      <div class="pacom-list" style="gap:8px; padding:10px;">
        ${oe?`<div class="pacom-alert-banner">${se(oe)}</div>`:ee.length===0?'<div class="pacom-row-sub" style="padding:20px; text-align:center;">当前楼层无活跃告警</div>':ee.map(D=>`
                  <div class="pacom-control-box" style="background:#fff;">
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
                      <strong style="font-size:13px;">${se(D.title)}</strong>
                      <span class="pacom-badge ${D.status==="active"?"pacom-badge--warning":"pacom-badge--online"}">${D.status==="active"?"待处理":"已确认"}</span>
                    </div>
                    <div class="pacom-row-sub">${se(D.message)}</div>
                    <div style="display:flex; gap:6px; flex-wrap:wrap;">
                      <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-locate-device="${se(D.deviceId)}">定位设备</button>
                      ${D.status==="active"?`<button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-ack-alarm="${se(D.id)}" ${d?"":'disabled title="当前角色无告警处理权限"'}>快速确认</button>`:""}
                    </div>
                  </div>`).join("")}
      </div>
    `}function Wa(O){const Y=A,D=Fe().length,j=Y.level==="floor"?"搜索设备或区域…":Y.level==="building"?"搜索楼层…":Y.level==="project"?"搜索楼宇…":"搜索园区…",F=Y.level==="floor"?`
          <button type="button" class="pacom-hud-pill ${w&&x==="devices"?"is-active":""}" data-hud-tab="devices">设备 ${N("devices",_.length)}</button>
          <button type="button" class="pacom-hud-pill ${w&&x==="zones"?"is-active":""}" data-hud-tab="zones">区域 ${D}</button>
          <button type="button" class="pacom-hud-pill ${O>0?"pacom-hud-pill--alert":""} ${w&&x==="alarms"?"is-active":""}" data-hud-tab="alarms">告警 ${N("alarms",O)}</button>
        `:Y.level==="building"?`
            <button type="button" class="pacom-hud-pill ${w?"is-active":""}" data-toggle-hud="1">楼层 ${at(Y.buildingId).length}</button>
            ${O>0?`<button type="button" class="pacom-hud-pill pacom-hud-pill--alert" data-go-alarms="1">告警 ${N("alarms",O)}</button>`:""}
          `:Y.level==="project"?`
              <button type="button" class="pacom-hud-pill ${w?"is-active":""}" data-toggle-hud="1">楼宇 ${o.buildings.filter(H=>H.projectId===Y.projectId).length}</button>
              ${O>0?`<button type="button" class="pacom-hud-pill pacom-hud-pill--alert" data-go-alarms="1">告警 ${N("alarms",O)}</button>`:""}
            `:`<button type="button" class="pacom-hud-pill ${w?"is-active":""}" data-toggle-hud="1">园区 ${o.projects.length}</button>`;return`
      <div class="pacom-hud-search-wrap" data-role="hud-wrap">
        <div class="pacom-hud-bar" style="padding:0 8px 0 12px;">
          ${le("search",14)}
          <input class="pacom-hud-input" name="spatialSearch" data-role="search" placeholder="${j}" value="${se(te)}" aria-label="${j}" />
          ${F}
        </div>
        ${w?`<div class="pacom-hud-sheet" data-role="hud-sheet">${ka()}</div>`:""}
      </div>
    `}function cn(O){if(y||A.level!=="building"&&A.level!=="floor")return"";const Y=A.buildingId,D=A.projectId,j=at(Y);return!$&&j.length<=1?"":`
      <nav class="pacom-elevation-scrubber" aria-label="建筑标高楼层切换" data-role="elevation-scrubber">
        ${$?`<button type="button" class="pacom-elev-item ${A.level==="building"?"is-active":""}" data-nav-scope="building:${se(D)}:${se(Y)}" title="查看整栋视图">
                <span>栋</span>
                <span class="pacom-elev-tick"></span>
              </button>`:""}
        ${j.map(F=>{const H=p(F.id),ne=A.level==="floor"&&A.floorId===F.id,fe=ee.filter(he=>he.floorId===F.id&&he.status==="active").length,Ce=fe>0;return`
              <button type="button" class="pacom-elev-item ${ne?"is-active":""} ${H?"":"is-locked"}"
                data-nav-scope="floor:${se(D)}:${se(Y)}:${se(F.id)}"
                title="${se(F.name)}${H?Ce?` ｜ ${fe} 条告警`:"":"（无权限）"}">
                ${Ce?'<span class="pacom-elev-dot" aria-hidden="true"></span>':""}
                <span>${se(F.name)}</span>
                <span class="pacom-elev-tick"></span>
              </button>`}).join("")}
      </nav>
    `}function Za(O,Y){const D=A;if(D.level==="floor")return Z?"":`
        <div class="pacom-canvas-dock" role="toolbar" aria-label="平面图图层与缩放控制">
          <button type="button" class="pacom-dock-btn" aria-pressed="${$e==="devices"}" data-canvas-layer="devices">设备点位</button>
          <button type="button" class="pacom-dock-btn" aria-pressed="${$e==="temp"}" data-canvas-layer="temp">温度热力</button>
          <button type="button" class="pacom-dock-btn" aria-pressed="${$e==="occupancy"}" data-canvas-layer="occupancy">占用状态</button>
          <span class="pacom-dock-sep" aria-hidden="true"></span>
          <button type="button" class="pacom-dock-icon" data-zoom="out" title="缩小" aria-label="缩小">${le("minus",14)}</button>
          <button type="button" class="pacom-dock-btn" style="padding:0 8px; font-variant-numeric:tabular-nums;" data-zoom="reset" data-role="zoom-label" title="点击复位 100%">${Math.round(be*100)}%</button>
          <button type="button" class="pacom-dock-icon" data-zoom="in" title="放大" aria-label="放大">${le("plus",14)}</button>
        </div>
      `;const j=_.length>0?Math.round(O/_.length*100):null,F=ue?D.level==="building"?"418 kWh":"1,248 kWh":"暂无数据",H=ue?"96.2%":"暂无数据",ne=ue?String(Math.round(96.2*.45+93.6*.35+(j??100)*.2)):j!==null?`${j}%`:"暂无数据",fe=ue?"健康":"在线率",Ce=D.level==="building"?_e(D.buildingId):null;return`
      <div class="pacom-canvas-dock" role="region" aria-label="空间运行态势">
        <button type="button" class="pacom-dock-metric" data-go-analysis="health">
          <span class="pacom-dot ${j!==null&&j>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
          <span>${fe} <strong>${ne}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-analysis="environment">
          <span>舒适度 <strong>${H}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-analysis="energy">
          <span>今日能耗 <strong>${F}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-alarms="1">
          <span class="pacom-dot ${Y>0||B.alarms.size?"pacom-dot--warning":"pacom-dot--online"}"></span>
          <span>告警 <strong>${N("alarms",Y)}</strong></span>
        </button>
        ${D.level==="building"&&Ce?`<span class="pacom-dock-sep" aria-hidden="true"></span>
               <button type="button" class="pacom-dock-btn" aria-pressed="true" data-nav-scope="floor:${se(D.projectId)}:${se(D.buildingId)}:${se(Ce.id)}">进入 ${se(Ce.name)} 平面图 →</button>`:""}
      </div>
    `}function dn(O,Y){const D=A;if(D.level==="all-projects")return`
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
            ${o.projects.map((ne,fe)=>{const Ce=new Set(o.buildings.filter(rt=>rt.projectId===ne.id).map(rt=>rt.id)),he=new Set(o.floors.filter(rt=>Ce.has(rt.buildingId)).map(rt=>rt.id)),Re=_.filter(rt=>he.has(rt.floorId)),Oe=Re.filter(rt=>rt.connectivity==="online").length,Xe=ee.filter(rt=>he.has(rt.floorId)&&rt.status==="active").length,gt=[...he].some(rt=>B.devices.has(rt))?"设备数据不完整":Re.length>0?`在线 ${Math.round(Oe/Re.length*100)}%${Xe>0?` ｜ 告警 ${Xe}`:""}`:"暂无设备",Ne=K(fe,o.projects.length);return`
                <button type="button" class="pacom-pin ${fe===0?"is-selected":""}" style="left:${Ne.left}%; top:${Ne.top}%; padding:0 12px; height:32px; font-size:12px;" data-nav-scope="project:${se(ne.id)}">
                  <span class="pacom-dot ${Xe>0||[...he].some(rt=>B.alarms.has(rt)||B.devices.has(rt))?"pacom-dot--warning":Oe>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                  <span>${se(ne.name)} ｜ ${gt}</span>
                </button>`}).join("")}
          </div>
        </div>
      `;if(D.level==="project"){const ne=o.projects.find(he=>he.id===D.projectId)??o.projects[0],fe=o.buildings.filter(he=>!ne||he.projectId===ne.id),Ce=fe.map((he,Re)=>{const Oe=new Set(at(he.id).map($t=>$t.id)),Xe=_.filter($t=>Oe.has($t.floorId)),gt=Xe.filter($t=>$t.connectivity==="online").length,Ne=ee.filter($t=>Oe.has($t.floorId)&&$t.status==="active").length,rt=[...Oe].some($t=>B.devices.has($t))?"设备数据不完整":Xe.length>0?`在线 ${Math.round(gt/Xe.length*100)}%${Ne>0?` ｜ 告警 ${Ne}`:""}`:"暂无设备",St=K(Re,fe.length);return`
            <button type="button" class="pacom-pin ${Re===0?"is-selected":""}" style="left:${St.left}%; top:${St.top}%; height:30px; padding:0 11px;" data-nav-scope="building:${se(he.projectId)}:${se(he.id)}">
              <span class="pacom-dot ${Ne>0||[...Oe].some($t=>B.alarms.has($t)||B.devices.has($t))?"pacom-dot--warning":gt>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
              <span>${se(he.name)} ｜ ${rt}</span>
            </button>`}).join("");return ne?.imageUrl?`
        <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 24px 72px; cursor:default;">
          <div style="position:relative; width:min(940px, 92%); border-radius:16px; overflow:hidden; box-shadow:0 14px 36px rgba(15,23,42,0.12); background:#fff;">
            <img src="${se(ne.imageUrl)}" alt="${se(ne.name)}俯瞰" style="width:100%; max-height:72vh; object-fit:cover; display:block;" />
            ${Ce}
          </div>
        </div>
      `:`
          <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 24px 72px; cursor:default;">
            <div class="dep-empty-card" style="max-width:560px; width:100%; background:#ffffff;">
              <div class="dep-empty-icon">${le("building-2",20)}</div>
              <strong style="font-size:16px; font-weight:500; color:var(--pacom-text-primary);">${se(ne?.name??"当前项目")}</strong>
              <span class="pacom-row-sub">暂未上传园区俯瞰图，可直接选择下方楼宇进入实时空间视图。</span>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:6px;">
                ${fe.map(he=>`<button type="button" class="pacom-btn" data-nav-scope="building:${se(he.projectId)}:${se(he.id)}">${se(he.name)} →</button>`).join("")}
              </div>
            </div>
          </div>
        `}if(D.level==="building"){const ne=o.buildings.find(Xe=>Xe.id===D.buildingId),fe=_e(D.buildingId),Ce=at(D.buildingId);if(!ne?.imageUrl)return`
          <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 68px 72px 24px; cursor:default;">
            <div class="dep-empty-card" style="max-width:520px; width:100%; background:#ffffff;">
              <div class="dep-empty-icon">${le("layers",20)}</div>
              <strong style="font-size:16px; font-weight:500; color:var(--pacom-text-primary);">${se(ne?.name??"当前楼宇")}</strong>
              <span class="pacom-row-sub">暂未上传楼宇外观图，请通过右侧标高尺或下方入口切换楼层。</span>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:6px;">
                ${Ce.slice(0,6).map(Xe=>`<button type="button" class="pacom-btn" data-nav-scope="floor:${se(D.projectId)}:${se(D.buildingId)}:${se(Xe.id)}">${se(Xe.name)}</button>`).join("")}
              </div>
            </div>
          </div>
        `;const he=fe?_.filter(Xe=>Xe.floorId===fe.id):[],Re=he.filter(Xe=>Xe.connectivity==="online").length,Oe=fe&&B.devices.has(fe.id)?"设备数据不完整":he.length>0?`在线 ${Re}/${he.length}`:"暂无设备";return`
        <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 68px 72px 24px; cursor:default;">
          <div style="position:relative; display:inline-block;">
            <img class="pacom-plan-img" src="${se(ne.imageUrl)}" alt="${se(ne.name)} 整栋实景图" style="max-height:74vh;" />
            ${fe?`<button type="button" class="pacom-pin is-selected" style="left:52%; top:38%; height:30px; padding:0 11px;" data-nav-scope="floor:${se(D.projectId)}:${se(D.buildingId)}:${se(fe.id)}">
                    <span class="pacom-dot ${qt(fe.id)||B.devices.has(fe.id)||B.alarms.has(fe.id)?"pacom-dot--warning":Re>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <span>${se(ne.name)} ${se(fe.name)} ｜ ${Oe}</span>
                  </button>`:""}
          </div>
        </div>
      `}const j=o.floors.find(ne=>ne.id===D.floorId),F=o.buildings.find(ne=>ne.id===D.buildingId),H=Fe();return`
      <div class="pacom-canvas-stage" data-role="canvas-stage">
        ${Z?`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                <div class="pacom-alert-banner">${se(Z)}（已严格保留当前楼层上下文，不静默跳转到其他楼层）</div>
              </div>`:j?.plan?.imageUrl?`<div class="pacom-canvas-viewport" data-role="canvas-viewport" style="transform: translate(${Ee}px, ${Ae}px) scale(${be});">
                <div class="pacom-plan-wrap">
                  <img class="pacom-plan-img" src="${se(j.plan.imageUrl)}" alt="${se(F?.name??"楼宇")} ${se(j.name)} 平面图" />
                  ${no(j,H,{selectedId:L,action:"filter-zone",detail:ne=>{if($e==="devices")return"";const fe=_.filter(he=>he.floorId===j.id&&he.logicalZoneId===ne.id).map(he=>he.telemetry[$e]).filter(he=>he&&!he.stale);if($e==="temp"){const he=fe.flatMap(Re=>typeof Re.value=="number"&&Re.unit==="°C"?[Re.value]:[]);return he.length?`${(he.reduce((Re,Oe)=>Re+Oe,0)/he.length).toFixed(1)} °C`:"暂无温度数据"}const Ce=fe.flatMap(he=>typeof he.value=="boolean"?[he.value]:[]);return Ce.length?Ce.some(Boolean)?"有人":"无人":"暂无占用数据"}})}
                  ${_.filter(ne=>ne.planPoint).map(ne=>{const fe=ee.some(Xe=>Xe.deviceId===ne.id&&Xe.status==="active"),Ce=w&&x==="alarms",he=L!=="all"&&ne.logicalZoneId!==L||Ce&&!fe,Re=Ce&&fe?"background:var(--pacom-status-critical);":"",Oe=ne.planPoint.y*100;return`
                        <button type="button" class="pacom-pin ${ne.id===ve&&Ie?"is-selected":""} ${ne.connectivity==="offline"?"pacom-pin--offline":""} ${he?"pacom-pin--dimmed":""}"
                          style="left:${(ne.planPoint.x*100).toFixed(2)}%; top:${Oe.toFixed(2)}%; ${Re}"
                          data-pin-device="${se(ne.id)}" title="${se(ne.name)}">
                          <span class="pacom-dot ${fe?"pacom-dot--critical":ne.connectivity==="online"?"pacom-dot--online":"pacom-dot--offline"}"></span>
                          <span>${se(Co(ne))}</span>
                        </button>`}).join("")}
                </div>
              </div>`:`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                  <div class="dep-empty-card" style="max-width:440px;">
                    <div class="dep-empty-icon">${le("layers",20)}</div>
                    <strong style="font-size:16px; line-height:24px; font-weight:500; color:var(--pacom-text-primary);">${se(F?.name??"")} ${se(j?.name??"当前楼层")} 暂未上传 2D 平面底图</strong>
                    <span class="pacom-row-sub">完成底图上传与设备标记后，即可在此实时查看点位与控制设备。</span>
                    ${n.scope.visibleModules.includes("deployment")?`<a class="pacom-btn pacom-btn--primary" style="text-decoration:none;" href="#deployment?sec=floors&floor=${encodeURIComponent(j?.id??"")}">前往系统部署上传底图 →</a>`:""}
                  </div>
                </div>`}
      </div>
    `}function da(){if(A.level!=="floor"||!Ie)return"";const O=_.find(Ne=>Ne.id===ve);if(!O)return"";const Y=O.category==="lighting",D=O.category==="hvac",j=Mn(O,"dimming"),F=typeof j=="number"?j:50,H=Mn(O,"setpoint"),ne=typeof H=="number"?H:24,fe=k.has(O.id),Ce=ee.filter(Ne=>Ne.deviceId===O.id&&Ne.status==="active"),he=xe.filter(Ne=>Ne.deviceId===O.id&&Ne.status!=="closed"),Re=O.hardwareBinding?.gatewayId,Oe=Re?_.find(Ne=>Ne.id===Re)?.name??`已绑定网关（${Re}，详情不可见）`:"未绑定上游网关",Xe=Ve,gt=ue?Y?[{label:"当前开关",value:F>0?"开启":"关闭"},{label:"当前亮度",value:`${F}%`},{label:"实时功率",value:F>0?`${Math.round(F*1.4)} W`:"0 W"},{label:"运行模式",value:fe?"人工覆盖":"自动策略"}]:D?[{label:"室内温度",value:`${O.telemetry.temp?.value??"23.8"}°C`},{label:"设定温度",value:`${ne.toFixed(1)}°C`},{label:"运行工况",value:O.connectivity==="online"?"制冷运行":"通信离线"},{label:"控制模式",value:fe?"人工覆盖":"自动策略"}]:O.category==="sensor"?[{label:"实时温度",value:`${O.telemetry.temp?.value??"23.4"}°C`},{label:"相对湿度",value:`${O.telemetry.humidity?.value??"52"}%`},{label:"CO₂ 浓度",value:`${O.telemetry.co2?.value??"485"} ppm`},{label:"采集状态",value:O.connectivity==="online"?"正常上报":"断流异常"}]:[{label:"通信状态",value:O.connectivity==="online"?"已连通":"离线"},{label:"通信协议",value:O.hardwareBinding?.protocol.toUpperCase()??"BACNET"},{label:"网络地址",value:O.hardwareBinding?.networkAddress??"-"},{label:"心跳延迟",value:O.connectivity==="online"?"18 ms":"--"}]:Object.values(O.telemetry).map(Ne=>({label:Ne.label||Ne.key,value:Mn(O,Ne.key)===null?"暂无数据":`${Ne.value}${Ne.unit??""}`}));return`
      <aside class="pacom-drawer" aria-label="设备详情与控制">
        <div class="pacom-drawer-head">
          <div style="min-width:0;">
            <h2 class="pacom-drawer-title">${se(O.name)}</h2>
            <div class="pacom-row-sub">${se(Ct(O.logicalZoneId))} ｜ ${se(qo[O.category])}</div>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <span class="pacom-badge ${O.connectivity==="online"?"pacom-badge--online":"pacom-badge--critical"}">
              ${O.connectivity==="online"?"在线":"离线"}
            </span>
            <button type="button" class="pacom-drawer-close" data-role="close-drawer" aria-label="关闭设备详情" title="关闭（Esc）">
              ${le("x",16)}
            </button>
          </div>
        </div>

        <div class="pacom-tabs" role="tablist" aria-label="设备档案分页" style="width:100%; justify-content:space-between;">
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${Me==="control"}" data-drawer-tab="control">控制与工况</button>
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${Me==="trend"}" data-drawer-tab="trend">趋势与告警${Ce.length>0?` (${Ce.length})`:""}</button>
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${Me==="profile"}" data-drawer-tab="profile">档案与图纸</button>
        </div>

        ${Me==="control"?`
            <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:6px;">
              ${gt.length?"":'<p class="pacom-row-sub">暂无遥测数据</p>'}
              ${gt.map(Ne=>`
                  <div class="pacom-control-box" style="padding:8px 10px; gap:2px;">
                    <span class="pacom-row-sub">${se(Ne.label)}</span>
                    <strong style="font-size:13px; font-weight:500;">${se(Ne.value)}</strong>
                  </div>`).join("")}
            </div>

            ${D&&ue?`
                <div class="pacom-schematic-strip" aria-label="暖通工况简图">
                  <div style="display:flex; justify-content:space-between; align-items:center; font-size:12px;">
                    <span style="font-weight:500; color:var(--pacom-text-primary);">实时气流工况示意</span>
                    <span class="pacom-row-sub">${O.connectivity==="online"?"制冷运转":"通信离线"}</span>
                  </div>
                  <svg viewBox="0 0 300 44" style="width:100%; height:44px; display:block;">
                    <line x1="10" y1="22" x2="290" y2="22" stroke="oklch(85.12% 0 107)" stroke-width="2" stroke-dasharray="4 3" />
                    <rect x="12" y="10" width="46" height="24" rx="6" fill="var(--pacom-surface-card)" stroke="oklch(82% 0 107)" />
                    <text x="35" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-secondary)">回风 ${se(O.telemetry.temp?.value??"23.8")}°</text>
                    <rect x="80" y="8" width="54" height="28" rx="6" fill="${O.connectivity==="online"?"oklch(95% 0.04 145)":"var(--pacom-surface-recessed)"}" stroke="${O.connectivity==="online"?"var(--pacom-status-online)":"oklch(82% 0 107)"}" />
                    <text x="107" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">${O.connectivity==="online"?"冷盘管 开":"盘管 离线"}</text>
                    <circle cx="172" cy="22" r="13" fill="var(--pacom-surface-card)" stroke="${O.connectivity==="online"?"var(--pacom-accent-solid)":"oklch(75% 0 107)"}" stroke-width="1.5" />
                    <text x="172" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">风机</text>
                    <rect x="208" y="10" width="78" height="24" rx="6" fill="var(--pacom-surface-card)" stroke="var(--pacom-accent-solid)" />
                    <text x="247" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">送风 ${ne.toFixed(1)}°C</text>
                  </svg>
                </div>`:""}

            ${Y||D?`
                <div class="pacom-control-box">
                  <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span style="font-weight:500; font-size:13px;">实时控制（网关逐设备回读）</span>
                    ${fe&&l?`<button type="button" class="pacom-btn pacom-btn--ghost" style="height:24px; padding:0 8px; font-size:12px;" data-release-override="${se(O.id)}">恢复自动策略</button>`:l?"":'<span class="pacom-badge pacom-badge--neutral">只读</span>'}
                  </div>
                  ${O.connectivity==="offline"?'<div class="pacom-row-sub" style="color:var(--pacom-status-warning);">当前设备离线，下发后将返回网关回读超时回执。</div>':""}
                  ${Y?`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" data-ctrl-cmd="lighting.power" data-ctrl-val="true" ${l&&sa(O,"lighting.power")&&!pe?"":"disabled"}>开灯</button>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="lighting.power" data-ctrl-val="false" ${l&&sa(O,"lighting.power")&&!pe?"":"disabled"}>关灯</button>
                      </div>
                      <label style="font-size:12px; display:flex; flex-direction:column; gap:4px;">
                        亮度目标：<strong>${j===null&&!ue?"待选择":`${F}%`}</strong>
                        <input type="range" name="ctrlDimming" min="0" max="100" step="10" value="${F}" data-ctrl-slider="lighting.dimming" ${l&&sa(O,"lighting.dimming")&&!pe?"":"disabled"} />
                      </label>`:`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.power" data-ctrl-val="true" ${l&&sa(O,"hvac.power")&&!pe?"":"disabled"}>开机</button>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.power" data-ctrl-val="false" ${l&&sa(O,"hvac.power")&&!pe?"":"disabled"}>关机</button>
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <span style="font-size:12px;">设定温度：</span>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.setpoint" data-ctrl-val="${ne-.5}" ${l&&sa(O,"hvac.setpoint")&&typeof H=="number"&&!pe?"":"disabled"}>-0.5°C</button>
                        <strong>${ne.toFixed(1)}°C</strong>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.setpoint" data-ctrl-val="${ne+.5}" ${l&&sa(O,"hvac.setpoint")&&typeof H=="number"&&!pe?"":"disabled"}>+0.5°C</button>
                      </div>`}
                </div>`:""}

            ${De?`
                <div class="pacom-control-box">
                  <div style="font-size:12px; font-weight:500;">最近批次：<code>${se(De.batchId)}</code></div>
                  <div class="pacom-receipt-list">
                    ${De.receipts.map(Ne=>{const rt=Cl[Ne.status]??{text:Ne.status,badge:"pacom-badge--neutral"};return`
                          <div class="pacom-receipt-item">
                            <div>
                              <div><strong>${se(Ne.deviceId)}</strong> ｜ ${se(Ne.command)} → ${se(Ne.targetValue)}</div>
                              ${Ne.errorMessage?`<div style="color:var(--pacom-status-critical);">${se(Ne.errorMessage)}</div>`:""}
                            </div>
                            <span class="pacom-badge ${rt.badge}">${rt.text}</span>
                          </div>`}).join("")}
                  </div>
                </div>`:""}`:Me==="trend"?`
              <div class="pacom-control-box" style="padding:10px 12px; gap:6px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span class="pacom-row-sub">近 24 小时趋势（${Y?"亮度 %":D?"温度 °C":O.category==="sensor"?"室内温度 °C":"链路延迟 ms"}）</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost" style="height:22px; padding:0 6px; font-size:12px;" data-go-timeseries="${se(O.id)}">查看完整时序 →</button>
                </div>
                ${ue?`<svg viewBox="0 0 280 48" style="width:100%; height:48px; display:block;">
                  <line x1="0" y1="24" x2="280" y2="24" stroke="oklch(82% 0 107)" stroke-dasharray="3 3" />
                  <polyline fill="none" stroke="${O.connectivity==="online"?"var(--pacom-accent-solid)":"var(--pacom-status-offline)"}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="${Y?"0,38 40,38 80,16 120,12 160,14 200,20 240,14 280,16":D?"0,28 40,30 80,25 120,20 160,18 200,22 240,24 280,20":"0,24 40,25 80,23 120,21 160,20 200,22 240,21 280,22"}" />
                </svg>`:'<span class="pacom-row-sub">暂无已接入的历史趋势</span>'}
              </div>

              <div class="pacom-control-box" style="gap:6px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span style="font-size:12px; font-weight:500;">本机活跃告警与未结工单</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost" style="height:22px; padding:0 6px; font-size:12px;" data-go-alarms="1">告警工单 →</button>
                </div>
                ${Ce.length===0&&he.length===0?`<div class="pacom-row-sub">${oe||V?"告警或工单读取不完整":"当前设备没有未处理告警或未结工单。"}</div>`:`${Ce.map(Ne=>`
                          <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-alarm-id="${se(Ne.id)}">
                            <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${se(Ne.title)}</span>
                            <span class="pacom-badge pacom-badge--warning">去诊断 →</span>
                          </button>`).join("")}${he.map(Ne=>`
                          <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-wo-id="${se(Ne.id)}">
                            <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${se(Ne.title)}</span>
                            <span class="pacom-badge pacom-badge--accent">查看工单 →</span>
                          </button>`).join("")}`}
              </div>`:`
              <div class="pacom-control-box" style="gap:6px;">
                <span style="font-size:12px; font-weight:500;">上下游拓扑关系（Twin Relationships）</span>
                <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap; font-size:12px;">
                  <span class="pacom-badge pacom-badge--neutral">${se(Oe)}</span>
                  <span class="pacom-row-sub">→</span>
                  <span class="pacom-badge pacom-badge--accent">${se(Co(O))}</span>
                  <span class="pacom-row-sub">→</span>
                  <span class="pacom-badge pacom-badge--online">${se(Ct(O.logicalZoneId).replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</span>
                </div>
              </div>

              <div class="pacom-control-box" style="gap:6px;">
                <span style="font-size:12px; font-weight:500;">关联竣工图纸与设备手册</span>
                ${qe?`<div class="pacom-info-banner">${se(qe)}</div>`:""}
                ${Xe.length===0?`<div class="pacom-row-sub">${we?se(we):"当前楼层尚未上传竣工图纸或设备手册。"}</div>`:Xe.map(Ne=>`
                          <div class="pacom-receipt-item">
                            <span style="font-size:12px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${se(Ne.name)}">${se(Ne.name)}</span>
                            <button type="button" class="pacom-btn" style="height:24px; padding:0 8px; font-size:11px;" data-drawer-doc-id="${se(Ne.id)}" data-drawer-doc-name="${se(Ne.name)}" data-drawer-doc-url="${se(Ne.fileUrl??"")}">查阅</button>
                          </div>`).join("")}
              </div>

              <details class="pacom-tech-details" open>
                <summary><span>技术标识与硬件绑定</span>${le("chevron-down",12)}</summary>
                <div class="pacom-kv-grid">
                  <span class="pacom-kv-label">设备编号</span><span><code>${se(O.id)}</code> ｜ v${O.version}</span>
                  <span class="pacom-kv-label">图上点位</span><span>${O.planPoint?`x=${O.planPoint.x.toFixed(2)}, y=${O.planPoint.y.toFixed(2)} (图 v${O.planPoint.planVersion})`:"未标记"}</span>
                  <span class="pacom-kv-label">物理安装</span><span>${O.physicalInstalled?"现场已确认":"待现场复核"}</span>
                  <span class="pacom-kv-label">硬件绑定</span><span>${O.hardwareBinding?`${O.hardwareBinding.protocol.toUpperCase()} ｜ ${O.hardwareBinding.networkAddress}`:"未绑定"}</span>
                </div>
              </details>`}
      </aside>
    `}function pa(O,Y){const D=Ge==="week",j=_.flatMap(H=>{const ne=H.telemetry.temp;return H.connectivity==="online"&&ne&&!ne.stale&&(!ne.unit||["°C","℃","C"].includes(ne.unit))&&typeof ne.value=="number"&&Number.isFinite(ne.value)?[ne.value]:[]}),F=j.length?`${Number((j.reduce((H,ne)=>H+ne,0)/j.length).toFixed(1))}°C`:"暂无数据";return{isWeek:D,periodTitle:D?"本周运行汇总简报":"今日值班晨报",filename:D?"pacom-weekly-briefing.txt":"pacom-daily-briefing.txt",weatherLine:ue?"广州 26°C 多云 ｜ 湿度 64% ｜ 舒适度达标 96.2%":"室外气象：暂无数据 ｜ 舒适度：暂无数据",energyLabel:D?"本周累计节能":"昨日能耗偏差",energyValue:ue?D?"-7.1%（省 ¥342）":"-6.4%（省 ¥48）":"暂无数据",tempDisplay:F,onlineDisplay:N("devices",`${O}/${_.length}`),alarmDisplay:N("alarms",Y),offlineCount:N("devices",_.filter(H=>H.connectivity==="offline").length),overrideCount:_.filter(H=>k.has(H.id)).length,openWorkOrderCount:N("orders",xe.filter(H=>H.status!=="closed").length)}}function _t(O,Y){if(!je)return"";const D=pa(O,Y),j=ee.filter(F=>F.status==="active").slice(0,2);return`
      <div class="pacom-briefing-pop" style="width:420px; top:48px; right:20px;" role="dialog" aria-label="运行简报" data-role="briefing-pop">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
          <div>
            <strong style="font-size:14px; font-weight:500;">${se(Pe(A))} ${D.periodTitle}</strong>
            <div class="pacom-row-sub">${se(D.weatherLine)}</div>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <div class="pacom-tabs">
              <button type="button" class="pacom-tab" style="height:24px; padding:0 8px; font-size:12px;" aria-selected="${!D.isWeek}" data-briefing-period="today">今日值班</button>
              <button type="button" class="pacom-tab" style="height:24px; padding:0 8px; font-size:12px;" aria-selected="${D.isWeek}" data-briefing-period="week">本周汇总</button>
            </div>
            <button type="button" class="pacom-drawer-close" data-toggle-briefing="1" aria-label="关闭简报">${le("x",16)}</button>
          </div>
        </div>
        <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:6px;">
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">${D.energyLabel}</span><strong style="color:${ue?"var(--pacom-status-online)":"var(--pacom-text-secondary)"};">${se(D.energyValue)}</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">当前测点均温 / 在线设备</span><strong>${se(D.tempDisplay)} ｜ ${D.onlineDisplay}</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">待处理告警 / 离线</span><strong style="color:var(--pacom-status-warning);">${D.alarmDisplay} 告警 ｜ ${D.offlineCount} 离线</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">本次确认覆盖 / 未结工单</span><strong>${D.overrideCount} 覆盖 ｜ ${D.openWorkOrderCount} 工单</strong></div>
        </div>
        ${j.length>0?`<div style="display:flex; flex-direction:column; gap:5px;">
                <span class="pacom-row-sub">优先关注事项（点击直达）</span>
                ${j.map(F=>`
                    <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-alarm-id="${se(F.id)}">
                      <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${se(F.title)}</span>
                      <span class="pacom-badge pacom-badge--warning">去处置 →</span>
                    </button>`).join("")}
              </div>`:""}
        <div style="display:flex; justify-content:space-between; gap:8px;">
          <button type="button" class="pacom-btn" data-export-briefing="1">导出简报 (.txt)</button>
          <button type="button" class="pacom-btn pacom-btn--primary" data-go-alarms="1">进入告警工单 →</button>
        </div>
      </div>
    `}function ot(){if(Be){e.innerHTML=`<div class="pacom-shell"><header class="pacom-header"><h1 class="pacom-title">首页</h1>${ta({tree:o,session:n,scope:A,isOpen:r,searchKeyword:X})}</header><p class="pacom-empty" role="status">正在读取当前空间…</p></div>`,ja();return}if(o.projects.length===0){const H=n.scope.canEditDeployment;e.innerHTML=`
        <div class="pacom-shell" style="position:relative;">
          <header class="pacom-header">
            <div class="pacom-header-top">
              <div class="pacom-title-group">
                <h1 class="pacom-title">首页</h1>
                ${ta({tree:o,session:n,scope:A,isOpen:!1,searchKeyword:""})}
              </div>
            </div>
          </header>
          <main class="pacom-spatial-stage" style="display:flex; align-items:center; justify-content:center; padding:24px;">
            <div class="dep-empty-card" style="max-width:520px; width:100%; background:var(--pacom-surface-card);">
              <div class="dep-empty-icon">${le("building-2",20)}</div>
              ${H?`<strong style="font-size:16px; font-weight:500; color:var(--pacom-text-primary);">尚未创建任何项目</strong>
                     <span class="pacom-row-sub" style="max-width:400px;">当前机构还未建立空间档案。先创建首个项目并添加楼宇、楼层与平面图，即可在此查看全景与实时设备态势。</span>
                     <div class="dep-empty-steps">
                       <span>1. 创建项目</span>
                       <span>→</span>
                       <span>2. 添加楼宇与楼层</span>
                       <span>→</span>
                       <span>3. 上传平面图</span>
                     </div>
                     <button type="button" class="pacom-btn pacom-btn--primary" data-go-create-first-project="1">+ 创建第一个项目</button>`:`<strong style="font-size:16px; font-weight:500; color:var(--pacom-text-primary);">暂无可访问的项目</strong>
                     <span class="pacom-row-sub" style="max-width:400px;">当前账号尚未获授权访问任何项目或楼层。请联系机构管理员为您分配空间访问权限。</span>
                     <button type="button" class="pacom-btn" data-go-account="1">查看账号与权限 →</button>`}
            </div>
          </main>
        </div>
      `,e.querySelector("[data-go-create-first-project]")?.addEventListener("click",()=>{window.location.hash="#deployment?sec=projects&new=project"}),e.querySelector("[data-go-account]")?.addEventListener("click",()=>{window.location.hash="#account"});return}const O=ee.filter(H=>H.status==="active").length,Y=_.filter(H=>H.connectivity==="online").length,D=pa(Y,O),j=[];oe&&j.push(oe),V&&j.push(V),T.length>0&&j.push(...T);const F=D.tempDisplay!=="暂无数据"?`${D.onlineDisplay} 在线 ｜ ${D.tempDisplay} ｜ 简报`:`${D.onlineDisplay} 在线 ｜ 简报`;e.innerHTML=`
      <div class="pacom-shell" style="position:relative;">
        <header class="pacom-header">
          <div class="pacom-header-top">
            <div class="pacom-title-group">
              <h1 class="pacom-title">首页</h1>
              ${ta({tree:o,session:n,scope:A,alarmFloorIds:Array.from(new Set(ee.filter(H=>H.status==="active").map(H=>H.floorId))),isOpen:r,searchKeyword:X})}
            </div>

            <div class="pacom-header-meta" style="flex-shrink:0;">
              ${Z?'<span class="pacom-badge pacom-badge--warning"><span class="pacom-dot pacom-dot--warning"></span>设备数据异常</span>':`<button type="button" class="pacom-pulse-btn" data-toggle-briefing="1" aria-expanded="${je}" title="点击查看运行简报">
                      <span class="pacom-dot ${j.length>0?"pacom-dot--warning":"pacom-dot--online"}"></span>
                      <span>${se(F)}</span>
                      <span style="display:inline-flex; color:var(--pacom-text-secondary);">${ql}</span>
                    </button>`}
            </div>
          </div>
        </header>

        ${Ke?`<p class="pacom-info-banner" role="status">${se(Ke)}</p>`:""}
        ${_t(Y,O)}

        <main class="pacom-spatial-stage">
          ${j.length>0?`<div class="pacom-alert-banner" data-role="partial-load-banner" style="position:absolute; top:12px; left:50%; transform:translateX(-50%); z-index:22; max-width:min(760px, 90%);">
                  部分数据读取受限或失败：${se(j.slice(0,3).join("；"))}${j.length>3?` 等 ${j.length} 项`:""}
                </div>`:""}
          ${Wa(O)}
          ${dn()}
          ${cn()}
          ${Za(Y,O)}
          ${da()}
        </main>
      </div>
    `,Dt()}function ja(){Va(e,{onToggle:()=>{r=!r,r&&(je=!1,w=!1),ot(),r&&e.querySelector("[data-global-space-search]")?.focus()},onSearch:O=>{X=O,ot();const Y=e.querySelector("[data-global-space-search]");Y&&(Y.focus(),Y.setSelectionRange(O.length,O.length))},onPick:O=>{r=!1,ft(O)}})}function Dt(){ja(),e.querySelectorAll("[data-nav-scope]").forEach(j=>{j.addEventListener("click",F=>{F.stopPropagation(),j.dataset.navScope&&ft(ca(j.dataset.navScope))})}),e.querySelectorAll("[data-hud-tab]").forEach(j=>{j.addEventListener("click",F=>{F.stopPropagation();const H=j.dataset.hudTab;w&&x===H?w=!1:(x=H,w=!0,r=!1,je=!1),ot()})}),e.querySelectorAll("[data-toggle-hud]").forEach(j=>{j.addEventListener("click",F=>{F.stopPropagation(),w=!w,w&&(r=!1,je=!1),ot()})}),e.querySelectorAll("[data-close-hud]").forEach(j=>{j.addEventListener("click",F=>{F.stopPropagation(),w=!1,ot()})});const O=e.querySelector('[data-role="search"]');O?.addEventListener("focus",()=>{w||(w=!0,r=!1,je=!1,Yt())}),O?.addEventListener("input",j=>{te=j.currentTarget.value,w=!0,Yt()}),e.querySelector('[data-role="category"]')?.addEventListener("change",j=>{M=j.currentTarget.value,ot()}),e.querySelectorAll("[data-filter-zone]").forEach(j=>{j.addEventListener("click",F=>{F.stopPropagation(),L=j.dataset.filterZone??"all",ot()})}),e.querySelectorAll("[data-select-device]").forEach(j=>{j.addEventListener("click",F=>{F.target.tagName!=="INPUT"&&(ve=j.dataset.selectDevice??null,Ie=!0,ot())})}),e.querySelectorAll("[data-check-device]").forEach(j=>{j.addEventListener("change",()=>{const F=j.dataset.checkDevice;F&&(j.checked?S.add(F):S.delete(F),ot())})}),e.querySelectorAll("[data-pin-device]").forEach(j=>{j.addEventListener("click",F=>{F.stopPropagation(),ve=j.dataset.pinDevice??null,Ie=!0,r=!1,je=!1,ot()})}),e.querySelector('[data-role="close-drawer"]')?.addEventListener("click",()=>{Ie=!1,ot()}),e.querySelectorAll("[data-drawer-tab]").forEach(j=>{j.addEventListener("click",()=>{Me=j.dataset.drawerTab??"control",qe="",ot()})}),e.querySelectorAll("[data-drawer-doc-id]").forEach(j=>{j.addEventListener("click",async()=>{const F=j.dataset.drawerDocId??"",H=j.dataset.drawerDocName??"未命名文档";let ne=j.dataset.drawerDocUrl??"";try{if(F&&t.getFloorDocContent){const fe=await t.getFloorDocContent(F);fe?.fileUrl&&(ne=fe.fileUrl)}ne?(typeof window.open=="function"&&window.open(ne,"_blank","noopener,noreferrer"),qe=`已打开「${H}」。`):qe=`文档「${H}」暂未关联可访问文件。`}catch(fe){qe=`文档「${H}」读取失败：${fe instanceof Error?fe.message:String(fe)}`}ot()})}),e.querySelectorAll("[data-briefing-period]").forEach(j=>{j.addEventListener("click",()=>{Ge=j.dataset.briefingPeriod??"today",ot()})}),e.querySelectorAll("[data-go-alarm-id]").forEach(j=>{j.addEventListener("click",()=>{const F=j.dataset.goAlarmId??"";window.location.hash=F?`#alarms?alarm=${encodeURIComponent(F)}`:"#alarms"})}),e.querySelectorAll("[data-go-wo-id]").forEach(j=>{j.addEventListener("click",()=>{const F=j.dataset.goWoId??"";window.location.hash=F?`#alarms?wo=${encodeURIComponent(F)}`:"#alarms"})}),e.querySelector("[data-release-override]")?.addEventListener("click",j=>{const F=j.currentTarget.dataset.releaseOverride;F&&Ht([F],"device.restore_auto",!0)}),e.querySelectorAll("[data-zone-power]").forEach(j=>{j.addEventListener("click",F=>{F.stopPropagation();const H=j.dataset.zonePower,ne=j.dataset.zoneVal==="true";if(!H)return;const fe=_.filter(he=>he.logicalZoneId===H&&he.category==="lighting").map(he=>he.id),Ce=_.filter(he=>he.logicalZoneId===H&&he.category==="hvac").map(he=>he.id);fe.length?Ht(fe,"lighting.power",ne):Ce.length&&Ht(Ce,"hvac.power",ne)})}),e.querySelectorAll("[data-locate-device]").forEach(j=>{j.addEventListener("click",()=>{const F=j.dataset.locateDevice;F&&(ve=F,Ie=!0,w=!1,ot())})}),e.querySelectorAll("[data-go-alarms]").forEach(j=>{j.addEventListener("click",()=>{window.location.hash="#alarms"})}),e.querySelectorAll("[data-go-analysis]").forEach(j=>{j.addEventListener("click",()=>{const F=j.dataset.goAnalysis||"energy";window.location.hash=`#analysis?cat=${encodeURIComponent(F)}`})}),e.querySelectorAll("[data-go-timeseries]").forEach(j=>{j.addEventListener("click",()=>{const F=j.dataset.goTimeseries||"";window.location.hash=`#analysis?tab=timeseries&device=${encodeURIComponent(F)}`})}),e.querySelectorAll("[data-toggle-briefing]").forEach(j=>{j.addEventListener("click",F=>{F.stopPropagation(),je=!je,je&&(r=!1,w=!1),ot()})}),e.querySelector("[data-export-briefing]")?.addEventListener("click",()=>{const j=_.filter(Re=>Re.connectivity==="online").length,F=ee.filter(Re=>Re.status==="active").length,H=pa(j,F),ne=[`PACOM Station ${H.periodTitle}（${Pe(A)}）`,`生成时间：${new Date().toLocaleString("zh-CN")}`,H.weatherLine,`${H.energyLabel}：${H.energyValue}`,`当前有效测点均温：${H.tempDisplay}`,`设备在线：${H.onlineDisplay}（离线 ${H.offlineCount} 台）`,`待处理告警：${H.alarmDisplay}`,`本次确认人工覆盖：${H.overrideCount} 台 ｜ 未结工单：${H.openWorkOrderCount} 项`].join(`
`),fe=new Blob([ne],{type:"text/plain;charset=utf-8;"}),Ce=URL.createObjectURL(fe),he=document.createElement("a");he.href=Ce,he.download=H.filename,he.click(),URL.revokeObjectURL(Ce)}),e.querySelectorAll("[data-ctrl-cmd]").forEach(j=>{j.addEventListener("click",()=>{if(!ve||!j.dataset.ctrlCmd)return;const F=j.dataset.ctrlVal??"",H=F==="true"?!0:F==="false"?!1:Number(F);Ht([ve],j.dataset.ctrlCmd,H)})}),e.querySelector("[data-ctrl-slider]")?.addEventListener("change",j=>{const F=j.currentTarget;!ve||!F.dataset.ctrlSlider||Ht([ve],F.dataset.ctrlSlider,Number(F.value))}),e.querySelectorAll("[data-batch-cmd]").forEach(j=>{j.addEventListener("click",()=>{const F=Array.from(S),H=j.dataset.batchVal??"",ne=H==="true"?!0:H==="false"?!1:H;Ht(F,j.dataset.batchCmd,ne)})}),e.querySelectorAll("[data-ack-alarm]").forEach(j=>{j.addEventListener("click",async()=>{if(!j.dataset.ackAlarm||A.level!=="floor"||!d||!ee.some(fe=>fe.id===j.dataset.ackAlarm)||j.disabled)return;j.disabled=!0;const F=A.floorId,H=U;let ne=!1;try{await t.acknowledgeAlarm(j.dataset.ackAlarm,"首页快速确认"),ne=!0;const fe=await t.listAlarms(F);if(h||H!==U||A.level!=="floor"||A.floorId!==F)return;R=fe,I(F),Ke="",B.alarms.delete(F),oe=null,ot()}catch(fe){if(h||H!==U)return;ne&&(oe=W(fe,"告警列表"),B.alarms.add(F)),Ke=ne?"已确认，告警列表刷新失败。":W(fe,"告警确认"),ot()}})}),e.querySelectorAll("[data-canvas-layer]").forEach(j=>{j.addEventListener("click",()=>{const F=j.dataset.canvasLayer;F&&($e=F,ot())})}),e.querySelectorAll("[data-zoom]").forEach(j=>{j.addEventListener("click",()=>{const F=j.dataset.zoom;F==="in"?be=Math.min(2.6,Number((be+.2).toFixed(2))):F==="out"?be=Math.max(.6,Number((be-.2).toFixed(2))):(be=1,Ee=0,Ae=0),aa()})}),e.querySelector('[data-role="elevation-scrubber"]')?.addEventListener("wheel",j=>{j.preventDefault();const F=A;if(F.level!=="building"&&F.level!=="floor")return;const H=at(F.buildingId),ne=[...$?[{level:"building",projectId:F.projectId,buildingId:F.buildingId}]:[],...H.map(he=>({level:"floor",projectId:F.projectId,buildingId:F.buildingId,floorId:he.id}))],fe=ne.findIndex(he=>he.level==="building"?F.level==="building":he.level==="floor"&&F.level==="floor"&&he.floorId===F.floorId);if(fe<0)return;const Ce=Math.max(0,Math.min(ne.length-1,fe+(j.deltaY>0?1:-1)));Ce!==fe&&ne[Ce]&&ft(ne[Ce])},{passive:!1});const D=e.querySelector('[data-role="canvas-stage"]');if(D&&!Z){let j=!1,F=!1,H=0,ne=0,fe=0,Ce=0;D.addEventListener("pointerdown",Re=>{Re.target?.closest("button, [data-filter-zone], input, select, .pacom-drawer, .pacom-hud-search-wrap")||(j=!0,F=!1,H=Re.clientX,ne=Re.clientY,fe=Ee,Ce=Ae,D.classList.add("is-panning"),D.setPointerCapture?.(Re.pointerId))}),D.addEventListener("pointermove",Re=>{if(!j)return;const Oe=Re.clientX-H,Xe=Re.clientY-ne;(Math.abs(Oe)>3||Math.abs(Xe)>3)&&(F=!0),Ee=fe+Oe,Ae=Ce+Xe,aa()});const he=()=>{j&&(j=!1,D.classList.remove("is-panning"),!F&&(w||r||je)&&(w=!1,r=!1,je=!1,ot()))};D.addEventListener("pointerup",he),D.addEventListener("pointercancel",he),D.addEventListener("wheel",Re=>{Re.preventDefault();const Oe=Re.deltaY<0?.12:-.12;be=Math.max(.6,Math.min(2.6,Number((be+Oe).toFixed(2)))),aa()},{passive:!1}),D.addEventListener("dblclick",Re=>{Re.target?.closest("button")||(be=1,Ee=0,Ae=0,aa())})}else e.querySelector(".pacom-spatial-stage")?.addEventListener("click",j=>{j.target?.closest("button, [data-filter-zone], input, select, .pacom-hud-search-wrap, .pacom-space-popover, .pacom-briefing-pop")||(w||r||je)&&(w=!1,r=!1,je=!1,ot())})}const Ea=O=>{O.key==="Escape"&&(r||je||w||Ie)&&(r=!1,je=!1,w=!1,Ie=!1,ot())};return e.addEventListener("keydown",Ea),await ft(A,!0),()=>{h=!0,U+=1,J&&(J(),J=null),e.removeEventListener("keydown",Ea)}}const Bl=new Set(["lighting","hvac","alarm_rules"]),Bo={lighting:"照明",hvac:"暖通",alarm_rules:"告警",cbm:"工时维保"},jn=[{id:"comfort",title:"舒适优先",badge:"100% 准点达温",desc:"所有功能区在入驻时刻前全部达到设定温度，适合重要接待与精密实验时段。",estSaving:"预计节能 4%–6%",predictedStart:"08:02（提前 28 分钟）",savedHours:"2.4 小时"},{id:"balanced",title:"均衡节能（推荐）",badge:"动态预冷/预热",desc:"结合室外气象与历史热特性智能推迟开机，兼顾实验与办公舒适度。",estSaving:"预计节能 10%–14%",predictedStart:"08:12（推迟 18 分钟）",savedHours:"6.5 小时"},{id:"savings",title:"极致节能",badge:"无人区零新风",desc:"优先保障核心有人员区域，非占用区自动切入值守温区并降低新风负荷。",estSaving:"预计节能 16%–22%",predictedStart:"08:21（推迟 27 分钟）",savedHours:"10.8 小时"}];function zl(e){const t=new Set;for(const n of e.actions)n.command.startsWith("lighting")?t.add("照明"):n.command.startsWith("hvac")?t.add("暖通"):t.add("综合");return Array.from(t)}function Rl(e,t,n){const o=n?"var(--pacom-accent-solid)":"var(--pacom-text-muted)";return`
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
  `}function zo(e,t){return e?t.startsWith("lighting.")&&e.category!=="lighting"?{ok:!1,error:`设备「${e.name}」不支持照明指令（${t}）。`}:t.startsWith("hvac.")&&e.category!=="hvac"?{ok:!1,error:`设备「${e.name}」不支持暖通空调指令（${t}）。`}:e.category!=="lighting"&&e.category!=="hvac"?{ok:!1,error:`设备「${e.name}」为只读或基础设施类型，不支持场景控制指令。`}:{ok:!0}:{ok:!1,error:"目标设备不存在或不属于当前目标楼层。"}}function ls(e){return e?.category==="hvac"?[{value:"hvac.setpoint",label:"空调设温 (°C)",defaultVal:"24"}]:e?.category==="lighting"?[{value:"lighting.dimming",label:"照明调光 (%)",defaultVal:"60"},{value:"lighting.power",label:"照明开关 (true/false)",defaultVal:"true"}]:[{value:"lighting.dimming",label:"照明调光 (%)",defaultVal:"60"},{value:"lighting.power",label:"照明开关 (true/false)",defaultVal:"true"},{value:"hvac.setpoint",label:"空调设温 (°C)",defaultVal:"24"}]}function En(e){const n=ls(e)[0];return{deviceId:e?.id??"",command:n.value,targetValue:n.defaultVal}}function Pl(e){return e.receipts.length?e.receipts.some(t=>t.status==="timeout"||t.status==="failed"||t.status==="rejected")?"timeout":e.receipts.every(t=>t.status==="verified_success")?"verified":"pending":"pending"}function Tl(e,t){const n=t.trim();if(e==="lighting.power"){const l=n.toLowerCase();return l==="true"?{ok:!0,value:!0}:l==="false"?{ok:!0,value:!1}:{ok:!1,error:"照明开关目标值仅支持 true 或 false。"}}if(e==="lighting.dimming"){if(!n)return{ok:!1,error:"照明调光目标值不能为空，请输入 0–100 的数值。"};const l=Number(n);return Number.isFinite(l)?l<0||l>100?{ok:!1,error:`照明调光目标值 ${l} 超出允许范围（0–100%）。`}:{ok:!0,value:l}:{ok:!1,error:`无效的照明调光目标值「${n}」，请输入 0–100 的数值。`}}if(e==="hvac.setpoint"){if(!n)return{ok:!1,error:"空调设定温度不能为空，请输入 16–32°C 的数值。"};const l=Number(n);return Number.isFinite(l)?l<16||l>32?{ok:!1,error:`空调设定温度 ${l}°C 超出允许范围（16–32°C）。`}:{ok:!0,value:l}:{ok:!1,error:`无效的空调设定温度「${n}」，请输入 16–32°C 的数值。`}}if(!n)return{ok:!1,error:`指令 ${e} 的目标值不能为空。`};const o=Number(n);return Number.isFinite(o)?{ok:!0,value:o}:{ok:!1,error:`指令 ${e} 的目标值「${n}」无效。`}}function _l(e,t){const n=e.floors.find(d=>d.id===t);if(!n)return t;const o=e.buildings.find(d=>d.id===n.buildingId);return[(o?e.projects.find(d=>d.id===o.projectId):void 0)?.name,o?.name,n.name].filter(Boolean).join(" / ")}function is(e,t){const n=e.floors.find(l=>l.id===t);return n?e.buildings.find(l=>l.id===n.buildingId)?.projectId??"":""}function Ro(e,t){if(t.level==="floor"&&e.floors.some(d=>d.id===t.floorId)){const d=e.floors.find(m=>m.id===t.floorId),c=e.buildings.find(m=>m.id===d.buildingId);return{projectId:c?.projectId??"",scopeFloorIds:[d.id],defaultCreateFloorId:d.id,scopeLabel:[c?.name,d.name].filter(Boolean).join(" ")||d.name}}if(t.level==="building"&&e.buildings.some(d=>d.id===t.buildingId)){const d=e.buildings.find(p=>p.id===t.buildingId),c=e.floors.filter(p=>p.buildingId===d.id).map(p=>p.id);return{projectId:d.projectId,scopeFloorIds:c,defaultCreateFloorId:c[0]??"",scopeLabel:d.name}}if(t.level==="project"&&e.projects.some(d=>d.id===t.projectId)){const d=e.projects.find(m=>m.id===t.projectId),c=new Set(e.buildings.filter(m=>m.projectId===d.id).map(m=>m.id)),p=e.floors.filter(m=>c.has(m.buildingId)).map(m=>m.id);return{projectId:d.id,scopeFloorIds:p,defaultCreateFloorId:p[0]??"",scopeLabel:d.name}}const n=e.floors.map(d=>d.id),o=n[0]??"";return{projectId:o?is(e,o):e.projects[0]?.id??"",scopeFloorIds:n,defaultCreateFloorId:o,scopeLabel:e.projects.length>1?`全部项目（${e.projects.length}）`:e.projects[0]?.name??"当前范围"}}const Ln={projectId:"",calendar:{projectId:"",version:1,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:""},rules:[]};async function Ol(e,t,n){let o=Sa(),l=!1,d="";const c=await t.getSpatialTree(),p=Gt(c,n.scope);let m=Ro(p,o),f=m.projectId,b=m.scopeFloorIds,g=m.defaultCreateFloorId,$=m.scopeLabel,y=[],A=Ln,x=[];const w=new Map;let r=[],X=0,te=!1,M=!1,L="",ie="manual",de="balanced",Le="all",ae=null,ke="",ve=!1,Ie="",Me="",qe=!1,je=!1,Ge="all",$e=null,ue="",k="";const S=t.mode==="demo",_=new Set,ee=new Map;let xe=0,Ve="",De=S?[{id:"ov-hvac-01",name:"东侧实验区 FCU-01",reason:"现场手动设为 22.5°C（剩 2h 18m 自动释放）"}]:[];const Z=S?[{id:"cmd-1",at:"今日 12:15",source:"自动排程",device:"西侧办公区主照明",action:"调光 → 50%",status:"verified"},{id:"cmd-2",at:"今日 10:42",source:"条件联动",device:"东侧实验区 FCU-01",action:"节能设定 → 24.5°C",status:"overridden"},{id:"cmd-3",at:"今日 08:12",source:"自动排程",device:"当前楼层空调机组",action:"OSS 动态预冷启动",status:"verified"},{id:"cmd-4",at:"昨日 21:30",source:"自动排程",device:"西侧办公区 VAV-02",action:"夜间关停",status:"timeout"}]:[],oe=S?[{id:"cbm-fcu-01",name:"FCU 滤网清洗与风机轴承检查",equipment:"东侧实验区 FCU-01",runtimeHours:482,thresholdHours:500,enabled:!0,lastReset:"2026-09-14（CMMS 关单自动重置）"},{id:"cbm-vav-02",name:"VAV 执行器行程标定与风阀巡检",equipment:"西侧办公区 VAV-02",runtimeHours:310,thresholdHours:600,enabled:!0,lastReset:"2026-10-02（CMMS 关单自动重置）"}]:[];let V=[];function T(){return g?w.get(g)??[]:[]}function U(){return S?[{id:"sch-morning",name:"工作日早间预冷与公区启动",windowLabel:`周一至周五 ｜ ${A.calendar.workdayStart} – ${A.calendar.workdayEnd}（节假日跳过）`,scope:`${$} 全部空调与公区照明`,ossManaged:!0,startHour:8.5,endHour:18.5,enabled:!0},{id:"sch-noon",name:"午间办公区柔光节能（50%）",windowLabel:"周一至周五 ｜ 12:15 – 13:45",scope:`${$} 开放办公区照明`,ossManaged:!1,startHour:12.25,endHour:13.75,enabled:!0},{id:"sch-night",name:"夜间值守巡检与非必要回路关闭",windowLabel:`每日 ｜ ${A.calendar.nightGuardStart} – 次日 ${A.calendar.nightGuardEnd}`,scope:`${$} 非实验室区域`,ossManaged:!1,startHour:21.5,endHour:6.5,enabled:!0}]:[]}let me=[];function Be(ge,G){if(!ge.batchId||ge.floorId!==G.floorId)throw new Error("场景回执范围不一致。");const ze=[...G.actions];for(const q of ge.receipts){const I=ze.findIndex(B=>B.deviceId===q.deviceId&&B.command===q.command&&B.targetValue===q.targetValue);if(I<0)throw new Error("场景回执的设备、指令或目标值不一致。");ze.splice(I,1)}const R=Pl(ge);return ze.length&&R==="verified"?"pending":R}async function Ke(){const ge=++X,G=[...b],ze=f;M=!0,r.forEach(Ae=>Ae()),r=[];let R=!1;const[q,I,B]=await Promise.all([Promise.allSettled(G.map(Ae=>t.listScenes(Ae))),ze?t.getRuntimeSettings(ze).catch(()=>(R=!0,Ln)):Promise.resolve(Ln),Promise.allSettled(G.map(Ae=>t.getFloorDevices(Ae)))]);if(te||ge!==X)return;_.clear();const N=[];ze&&(I.projectId!==ze||I.rules.some(Ae=>Ae.projectId!==ze))&&(R=!0),xe=q.filter(Ae=>Ae.status==="rejected").length,R&&N.push("项目策略读取失败");const re=new Map;q.forEach((Ae,J)=>{const h=G[J];Ae.status==="fulfilled"&&n.scope.allowedZoneIds?.length&&B[J]?.status==="rejected"&&xe++,Ae.status==="rejected"&&N.push(`${p.floors.find(Fe=>Fe.id===h)?.name??h} 场景读取失败`);const W=B[J],K=new Set($a(W?.status==="fulfilled"?W.value:[],h,n.scope).map(Fe=>Fe.id));if(Ae.status==="fulfilled")for(const Fe of Ae.value)Fe.floorId!==h||n.scope.allowedZoneIds?.length&&!Fe.actions.every(at=>K.has(at.deviceId))||re.has(Fe.id)||re.set(Fe.id,Fe)}),y=Array.from(re.values()),A=R?Ln:I,L=R?"":ze,w.clear();const be=[];G.forEach((Ae,J)=>{const h=B[J];h?.status!=="fulfilled"&&(_.add(Ae),N.push(`${p.floors.find(K=>K.id===Ae)?.name??Ae} 设备读取失败`));const W=h?.status==="fulfilled"?$a(h.value,Ae,n.scope):[];w.set(Ae,W),be.push(...W)}),x=be,Ve=N.join("；"),(!g||!G.includes(g))&&(g=G[0]??"");const Ee=T();V=[En(Ee[0])],me=U(),M=!1;for(const Ae of G){const J=t.subscribeFloorEvents(Ae,async h=>{if(te||ge!==X||h.type!=="control.receipt.updated")return;const W=ee.get(h.batchId);if(!W||W.scene.floorId!==Ae)return;const K=++W.revision;try{const Fe=await t.getControlBatch(h.batchId);if(te||ge!==X||K!==W.revision)return;if(Fe.batchId!==h.batchId)throw new Error("返回的回执批次不一致。");const at=Be(Fe,W.scene),_e=Z.find(st=>st.batchId===h.batchId);_e&&(_e.status=at),ae?.batchId===h.batchId&&(ae=Fe)}catch(Fe){if(te||ge!==X||K!==W.revision)return;k=Fe instanceof Error?Fe.message:"回执读取失败。"}we()});r.push(J)}}await Ke();function we(){const ge=ke.trim().toLowerCase(),G=ge?y.filter(h=>`${h.name} ${h.description}`.toLowerCase().includes(ge)):y,ze=A.rules.filter(h=>Bl.has(h.category)),R=Le==="all"?ze:Le==="cbm"?[]:ze.filter(h=>h.category===Le),q=Le==="all"||Le==="cbm",I=Ge==="issues"?Z.filter(h=>h.status!=="verified"):Z,B=jn.find(h=>h.id===de)??jn[1],N=n.scope.canControlDevices,re=n.scope.canEditScenes,be=n.scope.canEditSettings,Ee=n.scope.activeOverrides.find(h=>h.module==="settings"&&h.status==="active");e.innerHTML=`
      <div class="pacom-shell" style="position:relative;">
        <header class="pacom-header">
          <div class="pacom-header-top">
            <div class="pacom-title-group">
              <h1 class="pacom-title">场景</h1>
              ${ta({tree:p,session:n,scope:o,isOpen:l,searchKeyword:d})}
            </div>

            <div class="pacom-header-meta">
              ${ie==="rules"?be?Ee?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>':""}
              ${S?`<button type="button" class="pacom-badge ${De.length>0?"pacom-badge--warning":"pacom-badge--online"}" style="border:0; cursor:pointer; height:26px; padding:0 10px;" data-toggle-overrides="1" title="安全优先级：人工覆盖 > 快捷场景 > 条件联动 > 排程与节能">
                ${De.length>0?`人工覆盖中：${De.length} 台 ${le("chevron-down",12)}`:`全部自动托管 ${le("check",12)}`}
              </button>`:""}
              <button type="button" class="pacom-btn ${je?"pacom-btn--primary":""}" data-toggle-cmdlog="1">执行日志（${Z.length}）</button>
              ${ie==="manual"?`<button class="pacom-btn pacom-btn--primary" data-toggle-create="1" ${re?"":"disabled"}>${ve?"收起表单":"+ 新建场景"}</button>`:ie==="schedule_oss"?'<button class="pacom-btn" data-go-settings="1">调整工作日历 →</button>':""}
            </div>
          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="场景分类">
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${ie==="manual"}" data-scene-tab="manual">快捷场景${xe===0?`（${y.length}）`:xe<b.length?`（已读 ${y.length}）`:""}</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${ie==="schedule_oss"}" data-scene-tab="schedule_oss">排程与节能</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${ie==="rules"}" data-scene-tab="rules">条件联动（${ze.length+oe.length}）</button>
          </nav>
        </header>

        ${qe?`
            <div class="pacom-briefing-pop" style="width:380px;" role="dialog" aria-label="人工覆盖设备管理">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <div>
                  <strong style="font-size:14px; font-weight:500;">人工覆盖中设备（${De.length}）</strong>
                  <div class="pacom-row-sub">自动排程与节能策略已暂停，释放后恢复托管</div>
                </div>
                <button type="button" class="pacom-drawer-close" data-toggle-overrides="1" aria-label="关闭">${le("x",16)}</button>
              </div>
              ${De.length===0?'<div class="pacom-info-banner">当前无人工覆盖设备，所有可控设备均按自动策略运行。</div>':De.map(h=>`
                        <div class="pacom-receipt-item">
                          <div>
                            <div style="font-weight:500; font-size:13px;">${a(h.name)}</div>
                            <div class="pacom-row-sub">${a(h.reason)}</div>
                          </div>
                          <button type="button" class="pacom-btn" data-release-one="${a(h.id)}" ${N?"":"disabled"}>恢复自动</button>
                        </div>`).join("")}
              ${De.length>0?`<button type="button" class="pacom-btn pacom-btn--primary" data-release-all-overrides="1" ${N?"":"disabled"}>一键全部恢复自动策略</button>`:""}
            </div>`:""}

        ${je?`
            <aside class="pacom-drawer-side" role="dialog" aria-label="策略指令执行流水">
              <div style="padding:14px 18px; border-bottom:var(--hw) solid var(--pacom-border-subtle); display:flex; justify-content:space-between; align-items:center; gap:8px;">
                <div>
                  <strong style="font-size:15px; font-weight:500;">策略执行日志（Viewing Commands）</strong>
                  <div class="pacom-row-sub">自动排程、联动与场景下发的实时回读流水</div>
                </div>
                <button type="button" class="pacom-drawer-close" data-toggle-cmdlog="1" aria-label="关闭执行日志">${le("x",16)}</button>
              </div>
              <div style="padding:10px 18px; border-bottom:var(--hw) solid var(--pacom-border-subtle); display:flex; justify-content:space-between; align-items:center;">
                <div class="pacom-tabs">
                  <button class="pacom-tab" aria-selected="${Ge==="all"}" data-log-filter="all">全部（${Z.length}）</button>
                  <button class="pacom-tab" aria-selected="${Ge==="issues"}" data-log-filter="issues">异常与被覆盖</button>
                </div>
                <span class="pacom-row-sub">共 ${I.length} 条</span>
              </div>
              ${!S&&!I.length?'<p class="pacom-row-sub">本次访问尚无符合条件的执行记录。</p>':""}
              <div style="flex:1; overflow-y:auto; padding:12px 18px; display:flex; flex-direction:column; gap:8px;">
                ${I.map(h=>`
                    <div class="pacom-receipt-item" style="align-items:flex-start;">
                      <div style="display:flex; flex-direction:column; gap:2px;">
                        <div style="display:flex; align-items:center; gap:6px;">
                          <strong style="font-size:13px;">${a(h.device)}</strong>
                          <span class="pacom-badge pacom-badge--neutral">${a(h.source)}</span>
                        </div>
                        <span class="pacom-row-sub">${a(h.action)} ｜ ${a(h.at)}</span>
                      </div>
                      <span class="pacom-badge ${h.status==="verified"?"pacom-badge--online":h.status==="pending"?"pacom-badge--accent":h.status==="overridden"?"pacom-badge--warning":"pacom-badge--critical"}">
                        ${h.status==="verified"?"回读确认":h.status==="pending"?"等待回读":h.status==="overridden"?"覆盖跳过":"执行异常/超时"}
                      </span>
                    </div>`).join("")}
              </div>
            </aside>`:""}

        <div class="pacom-content-page" style="padding:6px 4px 28px;">
          ${ue?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${a(ue)}</span></div>`:""}
          ${Ve?`<div class="pacom-alert-banner" role="status">${a(Ve)} <button class="pacom-btn" data-retry-scenes>重新读取</button></div>`:""}
          ${k?`<div class="pacom-alert-banner">${a(k)}</div>`:""}

          ${ie==="manual"?`
              ${ae?`
                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <div style="display:flex; align-items:center; gap:8px;">
                        <h2 class="pacom-section-title">最近执行逐设备回执</h2>
                        <span class="pacom-badge pacom-badge--accent">批次 ${a(ae.batchId)}</span>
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
                            ${ae.receipts.map(h=>`
                                <tr>
                                  <td><code style="font-size:12px;">${a(h.deviceId)}</code></td>
                                  <td>${a(h.command)}</td>
                                  <td>${a(String(h.targetValue))}${h.errorMessage?`<div class="pacom-row-sub" style="color:var(--pacom-status-critical);">${a(h.errorMessage)}</div>`:""}</td>
                                  <td>
                                    <span class="pacom-badge ${h.status==="verified_success"?"pacom-badge--online":h.status==="timeout"?"pacom-badge--critical":"pacom-badge--accent"}">${a(h.status)}</span>
                                  </td>
                                </tr>`).join("")}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </section>`:""}

              ${ve?(()=>{const h=T();return`
                  <section class="pacom-section">
                    <h2 class="pacom-section-title">新建快捷场景（多设备动作编排）</h2>
                    <form class="pacom-settings-card" data-role="new-scene-form">
                      ${b.length>1?`
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title">目标楼层</span>
                              <span class="pacom-setting-desc">当前为多楼层范围，请明确新场景归属的具体楼层</span>
                            </div>
                            <div class="pacom-setting-control" style="width:min(320px,100%);">
                              <select class="pacom-select" name="createFloorId" data-create-floor aria-label="目标楼层" ${M?"disabled":""}>
                                ${b.map(W=>`<option value="${a(W)}" ${W===g?"selected":""}>${a(_l(p,W))}</option>`).join("")}
                              </select>
                            </div>
                          </div>`:""}
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">场景名称与说明</span>
                          <span class="pacom-setting-desc">例如「实验区午休调光」「重要来访接待模式」</span>
                        </div>
                        <div class="pacom-setting-control" style="width:min(460px,100%); gap:8px;">
                          <input class="pacom-input" name="name" value="${a(Ie)}" placeholder="场景名称" required />
                          <input class="pacom-input" name="description" value="${a(Me)}" placeholder="联动效果说明" required />
                        </div>
                      </div>
                      <div class="pacom-setting-row" style="flex-direction:column; align-items:stretch; gap:8px;">
                        <div style="display:flex; justify-content:space-between; align-items:center;">
                          <span class="pacom-setting-title">联动动作列表（${V.length} 条）</span>
                          <button type="button" class="pacom-btn" data-add-draft-action="1" ${M||h.length===0?"disabled":""}>+ 添加动作行</button>
                        </div>
                        ${h.length===0?'<div class="pacom-info-banner">当前目标楼层暂无可控设备，无法添加场景动作。</div>':V.map((W,K)=>{const Fe=h.find(_e=>_e.id===W.deviceId)??h[0],at=ls(Fe);return`
                            <div style="display:grid; grid-template-columns:1.2fr 1fr 110px auto; gap:8px; align-items:center;">
                              <select class="pacom-select" name="draftDevice-${K}" data-draft-dev="${K}" aria-label="目标设备" ${M?"disabled":""}>
                                ${h.map(_e=>`<option value="${a(_e.id)}" ${_e.id===W.deviceId?"selected":""}>${a(_e.name)}</option>`).join("")}
                              </select>
                              <select class="pacom-select" name="draftCommand-${K}" data-draft-cmd="${K}" aria-label="执行指令" ${M?"disabled":""}>
                                ${at.map(_e=>`<option value="${_e.value}" ${W.command===_e.value?"selected":""}>${a(_e.label)}</option>`).join("")}
                              </select>
                              <input class="pacom-input" name="draftTargetValue-${K}" data-draft-val="${K}" value="${a(W.targetValue)}" placeholder="目标值" aria-label="目标值" ${M?"disabled":""} />
                              <button type="button" class="pacom-btn pacom-btn--ghost" data-del-draft-action="${K}" ${V.length<=1?"disabled":""}>移除</button>
                            </div>`}).join("")}
                      </div>
                      <div class="pacom-setting-row" style="justify-content:flex-end;">
                        <button class="pacom-btn" type="button" data-toggle-create="1">取消</button>
                        <button class="pacom-btn pacom-btn--primary" type="submit" ${!re||M||!g||h.length===0?"disabled":""}>保存场景</button>
                      </div>
                    </form>
                  </section>`})():""}

              <div class="pacom-table-toolbar" style="padding:0; border:0;">
                <input class="pacom-input" name="sceneSearch" style="max-width:300px;" data-scene-search placeholder="搜索快捷场景名称或说明…" value="${a(ke)}" aria-label="搜索快捷场景" />
                <span class="pacom-row-sub">${xe?"已读取的场景":`共 ${G.length} 个一键场景`}</span>
              </div>

              <div style="display:grid; grid-template-columns:repeat(auto-fill,minmax(320px,1fr)); gap:14px;">
                ${G.length===0?`<div class="pacom-card" style="grid-column:1/-1;"><div class="pacom-empty-state"><strong>${xe?"当前范围的场景尚未读全":"暂无匹配场景"}</strong><span>可清空搜索条件或点击右上角新建快捷场景。</span></div></div>`:G.map(h=>{const W=zl(h),K=h.actions.slice(0,3).map(Fe=>{const at=x.find(st=>st.id===Fe.deviceId)?.name.replace(/^东侧实验区\s*|^西侧办公区\s*/,"")??Fe.deviceId,_e=Fe.command==="lighting.dimming"?`亮度 ${Fe.targetValue}%`:Fe.command==="hvac.setpoint"?`设温 ${Fe.targetValue}°C`:Fe.targetValue?"开启":"关闭";return`<span class="pacom-badge pacom-badge--neutral">${a(at)} → ${a(_e)}</span>`}).join("");return`
                            <section class="pacom-card" style="gap:10px;">
                              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                                <strong style="font-size:15px; font-weight:500;">${a(h.name)}</strong>
                                <div style="display:flex; gap:4px; flex-wrap:wrap;">
                                  ${W.map(Fe=>`<span class="pacom-badge pacom-badge--accent">${a(Fe)}</span>`).join("")}
                                  <span class="pacom-badge pacom-badge--neutral">${h.actions.length} 动作</span>
                                </div>
                              </div>
                              <p style="margin:0; font-size:13px; color:var(--pacom-text-secondary); line-height:20px;">${a(h.description)}</p>
                              <div style="display:flex; gap:6px; flex-wrap:wrap;">${K}</div>
                              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle); margin-top:auto;">
                                <div class="pacom-row-sub">
                                  最近执行：${a(h.lastExecutedAt?h.lastExecutedAt.slice(5,16).replace("T"," "):"尚未执行")}
                                </div>
                                <button class="pacom-btn pacom-btn--primary" data-exec-scene="${a(h.id)}" ${N?"":"disabled"}>一键执行</button>
                              </div>
                            </section>`}).join("")}
              </div>`:ie==="schedule_oss"?S?`
                <div class="pacom-kpi-strip pacom-kpi-strip--3" role="region" aria-label="优化启停运行状态">
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">当前优化启停模式</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${B.title}</div>
                    <span class="pacom-kpi-delta">${B.estSaving}</span>
                  </div>
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">明日预测预启动时刻</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${B.predictedStart}</div>
                    <span class="pacom-kpi-delta">结合室外气象与热惯性动态计算</span>
                  </div>
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">本周累计节省运行工时</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${B.savedHours}</div>
                    <span class="pacom-kpi-delta">当前人工覆盖挂起：${De.length} 台</span>
                  </div>
                </div>

                <section class="pacom-section">
                  <div class="pacom-section-head">
                    <h2 class="pacom-section-title">智能启停节能策略（OSS）</h2>
                    <span class="pacom-row-sub">作用于下方标记为「OSS 托管」的排程</span>
                  </div>
                  <div class="pacom-mode-grid">
                    ${jn.map(h=>`
                      <button type="button" class="pacom-mode-card" aria-pressed="${de===h.id}" data-oss-mode="${h.id}" ${N?"":"disabled"}>
                        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                          <strong style="font-size:15px; font-weight:500;">${h.title}</strong>
                          <span class="pacom-badge ${de===h.id?"pacom-badge--online":"pacom-badge--neutral"}">${de===h.id?"当前生效":h.badge}</span>
                        </div>
                        <span class="pacom-setting-desc">${h.desc}</span>
                        <span class="pacom-row-sub" style="margin-top:4px; color:var(--pacom-text-primary); font-weight:500;">${h.estSaving}</span>
                      </button>`).join("")}
                  </div>
                </section>

                <section class="pacom-section">
                  <div class="pacom-section-head">
                    <h2 class="pacom-section-title">${a($)} 自动排程时间表</h2>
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
                          ${me.map(h=>`
                              <tr>
                                <td>
                                  <div style="font-weight:500; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                    <span>${a(h.name)}</span>
                                    ${h.ossManaged?'<span class="pacom-badge pacom-badge--accent">OSS 托管</span>':""}
                                  </div>
                                  <div class="pacom-row-sub">${a(h.windowLabel)}</div>
                                </td>
                                <td>${Rl(h.startHour,h.endHour,h.enabled)}</td>
                                <td><span class="pacom-row-sub">${a(h.scope)}</span></td>
                                <td>
                                  <div style="display:flex; justify-content:flex-end; align-items:center; gap:8px;">
                                    <span class="pacom-row-sub">${h.enabled?"已启用":"已暂停"}</span>
                                    <button
                                      type="button"
                                      class="pacom-switch"
                                      role="switch"
                                      aria-checked="${h.enabled}"
                                      aria-label="切换排程 ${a(h.name)}"
                                      data-toggle-schedule="${a(h.id)}"
                                      ${N?"":"disabled"}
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
                      ${["all","lighting","hvac","alarm_rules","cbm"].map(h=>{const W=h==="all"?"全部":Bo[h]??h,K=h==="all"?ze.length+oe.length:h==="cbm"?oe.length:ze.filter(Fe=>Fe.category===h).length;return`
                            <button type="button" class="pacom-count-pill" aria-pressed="${Le===h}" data-rule-cat="${h}">
                              <span>${W}</span><span class="pacom-count-num">${K}</span>
                            </button>`}).join("")}
                    </div>
                  </div>
                  <div class="pacom-settings-card">
                    ${R.map(h=>{const W=$e===h.id;return`
                          <div class="pacom-setting-row" style="flex-direction:column; align-items:stretch; gap:10px;">
                            <div style="display:flex; align-items:center; justify-content:space-between; gap:16px; flex-wrap:wrap;">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">
                                  <span class="pacom-badge pacom-badge--accent">${a(Bo[h.category]??h.category)}</span>
                                  <span>${a(h.name)}</span>
                                  <span class="pacom-badge pacom-badge--neutral">v${h.version}</span>
                                </span>
                                <span class="pacom-setting-desc">${a(h.summary)} ｜ 范围：${a(h.scopeLabel)} ｜ 回执：${a(h.receiptSummary??"暂无回执")}</span>
                              </div>
                              <div class="pacom-setting-control">
                                <button type="button" class="pacom-btn pacom-btn--ghost" data-expand-rule="${a(h.id)}">${W?"收起逻辑":"查看逻辑"}</button>
                                <span class="pacom-row-sub">${h.enabled?"已启用":"已停用"}</span>
                                <button
                                  type="button"
                                  class="pacom-switch"
                                  role="switch"
                                  aria-checked="${h.enabled?"true":"false"}"
                                  aria-label="切换 ${a(h.name)}"
                                  data-toggle-strategy-rule="${a(h.id)}"
                                  data-rule-ver="${h.version}"
                                  data-rule-next="${!h.enabled}"
                                  ${be?"":"disabled"}
                                >
                                  <span class="pacom-switch-thumb"></span>
                                </button>
                              </div>
                            </div>
                            ${W?`
                                <div class="pacom-control-box" style="gap:6px; font-size:12px;">
                                  ${S?`<div><strong>IF 触发条件：</strong>${h.category==="hvac"?"室外气象/室内 CO₂ 连续 10 分钟超出舒适基线":h.category==="lighting"?"功能区连续 15 分钟无人占用且照度 > 350 lx":"监测点连续 3 个心跳周期越限或断流"}</div>
                                  <div><strong>THEN 执行动作：</strong>自动下发边界内节能指令并等待网关逐设备回读（人工覆盖状态自动跳过）</div>`:`<div>${a(h.summary)}</div>`}
                                  <div class="pacom-row-sub">作用范围：${a(h.scopeLabel)} ｜ 当前版本：v${h.version} ｜ 最近同步：${a(h.receiptSummary??"暂无回执")}</div>
                                </div>`:""}
                          </div>`}).join("")}
                    ${q?oe.map(h=>{const W=Math.min(100,Math.round(h.runtimeHours/h.thresholdHours*100));return`
                                <div class="pacom-setting-row">
                                  <div class="pacom-setting-meta" style="gap:6px;">
                                    <span class="pacom-setting-title">
                                      <span class="pacom-badge pacom-badge--online">工时维保 CBM</span>
                                      <span>${a(h.name)}</span>
                                      <span class="pacom-badge ${W>=90?"pacom-badge--warning":"pacom-badge--neutral"}">${h.runtimeHours} / ${h.thresholdHours} h（${W}%）</span>
                                    </span>
                                    <div class="pacom-progress-track" style="max-width:340px;">
                                      <div class="pacom-progress-fill" style="width:${W}%; background:${W>=90?"var(--pacom-status-warning)":"var(--pacom-status-online)"};"></div>
                                    </div>
                                    <span class="pacom-setting-desc">绑定设备：${a(h.equipment)} ｜ 上次重置：${a(h.lastReset)}</span>
                                  </div>
                                  <div class="pacom-setting-control">
                                    <span class="pacom-row-sub">${h.enabled?"监测中":"已停用"}</span>
                                    <button type="button" class="pacom-switch" role="switch" aria-checked="${h.enabled}" data-toggle-cbm="${a(h.id)}" aria-label="切换 ${a(h.name)}" ${be?"":"disabled"}>
                                      <span class="pacom-switch-thumb"></span>
                                    </button>
                                  </div>
                                </div>`}).join(""):""}
                  </div>
                </section>`}
        </div>
      </div>
    `,Va(e,{onToggle:()=>{l=!l,we(),l&&e.querySelector("[data-global-space-search]")?.focus()},onSearch:h=>{d=h,we();const W=e.querySelector("[data-global-space-search]");W&&(W.focus(),W.setSelectionRange(h.length,h.length))},onPick:h=>{o=h,l=!1,m=Ro(p,h),f=m.projectId,b=m.scopeFloorIds,g=m.defaultCreateFloorId,$=m.scopeLabel,ae=null,S||(Z.length=0),ee.clear(),Ve="",ue="",k="",M=!0,we(),Ke().then(()=>we())}}),e.querySelectorAll("[data-scene-tab]").forEach(h=>{h.addEventListener("click",()=>{ie=h.dataset.sceneTab??"manual",ue="",we()})}),e.querySelectorAll("[data-toggle-overrides]").forEach(h=>{h.addEventListener("click",()=>{qe=!qe,we()})}),e.querySelector("[data-release-all-overrides]")?.addEventListener("click",()=>{N&&(De=[],ue="已释放全部人工覆盖设备，自动节能策略已恢复托管。",we())}),e.querySelectorAll("[data-release-one]").forEach(h=>{h.addEventListener("click",()=>{if(!N)return;const W=h.dataset.releaseOne;De=De.filter(K=>K.id!==W),ue="已恢复该设备的自动策略托管。",we()})}),e.querySelectorAll("[data-toggle-cmdlog]").forEach(h=>{h.addEventListener("click",()=>{je=!je,we()})}),e.querySelectorAll("[data-log-filter]").forEach(h=>{h.addEventListener("click",()=>{Ge=h.dataset.logFilter??"all",we()})}),e.querySelector("[data-close-batch]")?.addEventListener("click",()=>{ae=null,we()}),e.querySelector("[data-go-settings]")?.addEventListener("click",()=>{window.location.hash="#settings"}),e.querySelectorAll("[data-oss-mode]").forEach(h=>{h.addEventListener("click",()=>{if(!N)return;const W=h.dataset.ossMode;if(!W)return;de=W;const K=jn.find(Fe=>Fe.id===W);ue=`已切换至「${K?.title??W}」模式（明日预测启动 ${K?.predictedStart??""}）。`,we()})}),e.querySelectorAll("[data-toggle-schedule]").forEach(h=>{h.addEventListener("click",()=>{if(!N)return;const W=h.dataset.toggleSchedule,K=me.find(Fe=>Fe.id===W);K&&(K.enabled=!K.enabled,ue=`排程「${K.name}」已${K.enabled?"恢复启用":"临时暂停"}。`,we())})}),e.querySelectorAll("[data-rule-cat]").forEach(h=>{h.addEventListener("click",()=>{Le=h.dataset.ruleCat??"all",we()})}),e.querySelectorAll("[data-expand-rule]").forEach(h=>{h.addEventListener("click",()=>{const W=h.dataset.expandRule??null;$e=$e===W?null:W,we()})}),e.querySelectorAll("[data-toggle-cbm]").forEach(h=>{h.addEventListener("click",()=>{if(!be)return;const W=oe.find(K=>K.id===h.dataset.toggleCbm);W&&(W.enabled=!W.enabled,ue=`工时维保规则「${W.name}」已${W.enabled?"启用":"停用"}。`,we())})}),e.querySelectorAll("[data-toggle-strategy-rule]").forEach(h=>{h.addEventListener("click",async()=>{const W=f,K=X,Fe=h.dataset.toggleStrategyRule,at=A.rules.find(_e=>_e.id===Fe&&_e.projectId===W);if(!(!be||!at||M||L!==W||o.level==="all-projects"&&p.projects.length!==1)){k="";try{if(await t.toggleRuntimeRule(at.id,h.dataset.ruleNext==="true",at.version),te||K!==X)return;const _e=await t.getRuntimeSettings(W);if(te||K!==X)return;if(_e.projectId!==W||_e.rules.some(st=>st.projectId!==W))throw new Error("返回的规则范围与当前项目不一致。");A=_e,ue="条件联动规则已更新。"}catch(_e){if(te||K!==X)return;k=_e instanceof Error?_e.message:String(_e)}we()}})}),e.querySelectorAll("[data-toggle-create]").forEach(h=>{h.addEventListener("click",()=>{!re&&!ve||(ve=!ve,we())})}),e.querySelector("[data-create-floor]")?.addEventListener("change",h=>{const W=h.currentTarget.value;if(b.includes(W)){g=W;const K=T();V=[En(K[0])],k="",we()}});const Ae=e.querySelector('[data-role="new-scene-form"]');Ae?.querySelector('input[name="name"]')?.addEventListener("input",h=>{Ie=h.currentTarget.value}),Ae?.querySelector('input[name="description"]')?.addEventListener("input",h=>{Me=h.currentTarget.value}),e.querySelector("[data-add-draft-action]")?.addEventListener("click",()=>{if(!re||M)return;const h=T();V.push(En(h[0])),we()}),e.querySelectorAll("[data-del-draft-action]").forEach(h=>{h.addEventListener("click",()=>{if(!re)return;const W=Number(h.dataset.delDraftAction);V.length>1&&(V.splice(W,1),we())})}),e.querySelectorAll("[data-draft-dev]").forEach(h=>{h.addEventListener("change",()=>{if(!re)return;const W=V[Number(h.dataset.draftDev)];if(!W)return;W.deviceId=h.value;const K=T().find(Fe=>Fe.id===h.value);if(K&&!zo(K,W.command).ok){const Fe=En(K);W.command=Fe.command,W.targetValue=Fe.targetValue}we()})}),e.querySelectorAll("[data-draft-cmd]").forEach(h=>{h.addEventListener("change",()=>{if(!re)return;const W=V[Number(h.dataset.draftCmd)];W&&(W.command=h.value)})}),e.querySelectorAll("[data-draft-val]").forEach(h=>{h.addEventListener("change",()=>{if(!re)return;const W=V[Number(h.dataset.draftVal)];W&&(W.targetValue=h.value)})}),e.querySelector("[data-scene-search]")?.addEventListener("input",h=>{const W=h.currentTarget,K=W.selectionStart??W.value.length;ke=W.value,we();const Fe=e.querySelector("[data-scene-search]");Fe&&(Fe.focus(),Fe.setSelectionRange(K,K))}),e.querySelector("[data-retry-scenes]")?.addEventListener("click",()=>void Ke().then(we)),e.querySelectorAll("[data-exec-scene]").forEach(h=>{h.addEventListener("click",async()=>{if(!N)return;k="";const W=y.find(Fe=>Fe.id===h.dataset.execScene),K=X;try{if(!W||M||_.has(W.floorId)||h.disabled)return;h.disabled=!0;const Fe=await t.executeScene(W.id);if(te||K!==X)return;const at=Be(Fe,W);ee.set(Fe.batchId,{scene:W,revision:0}),ae=Fe,W.lastExecutedAt=Fe.createdAt,Z.unshift({id:`cmd-${Date.now()}`,batchId:ae.batchId,at:"刚刚",source:"快捷场景",device:W?.name??"快捷场景",action:`${ae.receipts.length} 台设备联动下发`,status:at}),we()}catch(Fe){if(te||K!==X)return;k=Fe instanceof Error?Fe.message:String(Fe),we()}})}),e.querySelector('[data-role="new-scene-form"]')?.addEventListener("submit",async h=>{if(h.preventDefault(),!re||M)return;const W=new FormData(h.currentTarget);Ie=String(W.get("name")??Ie),Me=String(W.get("description")??Me),k="";const K=g,Fe=K?is(p,K):"";if(!Fe||!K||!b.includes(K)){k="当前无可用的已授权项目或楼层，无法创建场景。",we();return}const at=T(),_e=[];for(let st=0;st<V.length;st++){const Pe=V[st];if(!Pe.deviceId){k=`第 ${st+1} 条动作未选择有效目标设备。`,we();return}const dt=at.find(ft=>ft.id===Pe.deviceId);if(!dt||dt.floorId&&dt.floorId!==K){k=`第 ${st+1} 条动作的目标设备不属于当前目标楼层，请重新选择。`,we();return}const qt=zo(dt,Pe.command);if(!qt.ok){k=`第 ${st+1} 条动作指令与设备能力不匹配：${qt.error}`,we();return}const pt=Tl(Pe.command,Pe.targetValue);if(!pt.ok){k=`第 ${st+1} 条动作参数无效：${pt.error}`,we();return}_e.push({deviceId:Pe.deviceId,command:Pe.command,targetValue:pt.value})}try{await t.createScene({projectId:Fe,floorId:K,name:Ie,description:Me,actions:_e}),Ie="",Me="",await Ke(),ve=!1,ue=`快捷场景已保存（共绑定 ${_e.length} 条联动动作）。`,we()}catch(st){k=st instanceof Error?st.message:String(st),we()}})}we();const pe=()=>{te||(te=!0,X+=1,r.forEach(ge=>ge()),r=[])};return window.addEventListener("hashchange",pe,{once:!0}),pe}const Po={calendar:{label:"工作时间",icon:"calendar",subtitle:"配置工作日作息时段、夜间值守窗口、法定节假日跳过与特殊例外日期。"},energy_weather:{label:"能耗计费",icon:"zap",subtitle:"维护室外气象数据源、计费与能效面积、电价计费模式及区域电网碳排放因子。"},guardrails:{label:"控制参数",icon:"shield-check",subtitle:"设定空调温区安全限值、人工覆盖自动释放时长、指令回读超时及默认参数模板。"},notifications:{label:"消息通知",icon:"bell",subtitle:"管理每日晨间简报、夜间静默免打扰、按工作组分流推送及超时自动派单规则。"}};function an(e,t){return e.length===0?'<div class="pacom-empty-state"><strong>暂无关联策略项</strong><span>当前分类下尚未绑定后台规则。</span></div>':e.map(n=>`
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
      </div>`).join("")}async function Nl(e,t,n){let o="calendar",l=Sa(),d=!1,c="";const p=Gt(await t.getSpatialTree(),n.scope);function m(ue){return ue.level!=="all-projects"&&p.projects.some(k=>k.id===ue.projectId)?ue.projectId:p.projects[0]?.id??""}function f(ue=""){return{projectId:ue,calendar:{projectId:ue,version:1,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:""},rules:[]}}function b(ue){const k=p.projects.find(De=>De.id===ue)?.name??"当前项目",_=p.buildings.filter(De=>De.projectId===ue)[0],ee=_?p.floors.find(De=>De.buildingId===_.id):void 0,xe=_?`${k} / ${_.name}`:k,Ve=_&&ee?`${_.name} ${ee.name}`:xe;return[{id:"nr-1",groupName:"暖通运维组",scope:xe,severity:"严重与重要",channels:"短信 + 站内",enabled:!0},{id:"nr-2",groupName:"强电照明组",scope:Ve,severity:"仅严重告警",channels:"站内 + 邮件",enabled:!0},{id:"nr-3",groupName:"园区物业值班组",scope:`${k}（全项目）`,severity:"全部告警",channels:"站内横幅",enabled:!0}]}let g=m(l),$="",y=0,A=!1,x="",w=f(""),r=w.calendar.workdayStart,X=w.calendar.workdayEnd,te=!0,M=[];const L=[{id:"sd-1",date:"2026-11-28",label:"实验室周末科研加班",mode:"保持工作日工况"}];let ie="flat";const de=t.mode!=="demo",Le={weatherSource:"regional_station",billingArea:"34656.3",tariffYuan:"0.86",tariffPeak:"1.18",tariffFlat:"0.78",tariffValley:"0.36",carbonFactor:"0.5271"},ae={minTemp:"20",maxTemp:"27",overrideAutoRelease:"4h",readbackTimeoutSec:"10"},ke={enabled:!0,delayMin:"15",defaultGroup:"暖通运维组",deduplicate:!0},ve={dailyDigest:!0,dailyDigestTime:"08:30",quietHours:!0};let Ie=b(g),Me="",qe="";async function je(ue,k=!0){const S=++y;if(g=ue,$="",A=!!ue,x="",M=[],Me="",qe="",Ie=b(ue),!ue){w=f(""),r=w.calendar.workdayStart,X=w.calendar.workdayEnd,A=!1,$e();return}k&&$e();try{const _=await t.getRuntimeSettings(ue);if(S!==y||g!==ue)return;w={..._,projectId:ue,calendar:{..._.calendar,projectId:ue}},$=ue,r=w.calendar.workdayStart,X=w.calendar.workdayEnd,A=!1,$e()}catch(_){if(S!==y||g!==ue)return;const ee=ea(_);$="",w=f(""),A=!1,x=ee.status==="forbidden"?"当前账号无权查看该项目运行设置（403）":`运行设置加载失败：${ee.detail}`,$e()}}function Ge(){return`
      <aside class="pacom-unified-rail" aria-label="运行设置菜单">
        <div class="pacom-unified-group">
          ${["calendar","energy_weather","guardrails","notifications"].map(k=>{const S=Po[k];return`
                <button type="button" class="pacom-unified-item" aria-current="${o===k}" data-stab="${k}">
                  ${le(S.icon,16)}
                  <span>${S.label}</span>
                </button>`}).join("")}
        </div>
      </aside>
    `}function $e(){const ue=!!g&&!A&&!x&&$===g&&w.projectId===g,k=n.scope.canEditSettings&&ue,S=n.scope.activeOverrides.find(Z=>Z.module==="settings"&&Z.status==="active"),_=p.projects.find(Z=>Z.id===g)?.name??"当前项目",ee=ue?w.rules.filter(Z=>Z.category==="weather_area"):[],xe=ue?w.rules.filter(Z=>Z.category==="metering_carbon"):[],Ve=ue?w.rules.filter(Z=>Z.category==="templates"):[],De=Po[o];e.innerHTML=`
      <div class="pacom-shell">
        <header class="pacom-header">
          <div class="pacom-header-top">
            <div class="pacom-title-group">
              <h1 class="pacom-title">运行设置</h1>
              ${ta({tree:p,session:n,scope:l,maxGranularity:"project",isOpen:d,searchKeyword:c})}
            </div>
            <div class="pacom-header-meta">
              ${A?'<span class="pacom-badge pacom-badge--neutral">正在加载…</span>':n.scope.canEditSettings?S?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>'}
            </div>
          </div>
        </header>

        <div class="pacom-unified-sheet">
          ${Ge()}
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head">
                <h2 class="pacom-unified-title">${De.label}</h2>
                <p class="pacom-unified-subtitle">${De.subtitle}</p>
              </div>
              ${S?`<div class="pacom-banner pacom-banner--ok">
                      <div class="pacom-banner-text">
                        <span class="pacom-banner-title">临时提权生效中（运行设置 ｜ ${S.durationHours}h）</span>
                        <span class="pacom-banner-sub">审批人：${a(S.approvedBy)} ｜ 到期自动收回：${a(S.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${a(S.reason)}</span>
                      </div>
                    </div>`:""}
              ${Me?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${a(Me)}</span></div>`:""}
              ${x?`<div class="pacom-alert-banner">${a(x)}</div>`:""}
              ${qe?`<div class="pacom-alert-banner">${a(qe)}</div>`:""}

              ${o==="calendar"?`
                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">工作时间与夜间值守基准</h2>
                      <span class="pacom-badge pacom-badge--neutral">${ue?`版本 v${w.calendar.version}`:A?"加载中…":"未就绪"}</span>
                    </div>
                    <div class="pacom-settings-card">
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">工作日上班 / 下班时间</span>
                          <span class="pacom-setting-desc">驱动「场景 → 排程与节能」早间预冷及公区照明启停；晚于 21:30 将自动提示交叠冲突</span>
                        </div>
                        <div class="pacom-setting-control">
                          <input class="pacom-input" name="calWorkdayStart" style="width:116px;" type="time" data-cal-start value="${a(r)}" aria-label="工作日上班时间" ${k?"":"disabled"} />
                          <span class="pacom-row-sub">至</span>
                          <input class="pacom-input" name="calWorkdayEnd" style="width:116px;" type="time" data-cal-end value="${a(X)}" aria-label="工作日下班时间" ${k?"":"disabled"} />
                        </div>
                      </div>
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">夜间值守巡检窗口（服务端下发）</span>
                          <span class="pacom-setting-desc">当前日历接口仅保存工作日起止时间，夜间值守窗口按服务端回读展示。</span>
                        </div>
                        <div class="pacom-setting-control">
                          <input class="pacom-input" name="calNightGuardStart" style="width:116px;" type="time" data-night-start value="${a(w.calendar.nightGuardStart)}" aria-label="夜间值守开始" disabled />
                          <span class="pacom-row-sub">至次日</span>
                          <input class="pacom-input" name="calNightGuardEnd" style="width:116px;" type="time" data-night-end value="${a(w.calendar.nightGuardEnd)}" aria-label="夜间值守结束" disabled />
                        </div>
                      </div>
${de?'<div class="pacom-row-sub">节假日与例外日期尚未接入。</div>':`                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">自动跳过中国法定节假日</span>
                          <span class="pacom-setting-desc">节假日期间自动挂起工作日早间启动排程，避免无人空转耗能</span>
                        </div>
                        <div class="pacom-setting-control">
                          <span class="pacom-row-sub">${te?"已开启":"已关闭"}</span>
                          <button type="button" class="pacom-switch" role="switch" aria-checked="${te}" data-toggle-holiday="1" aria-label="自动跳过法定节假日" ${k?"":"disabled"}>
                            <span class="pacom-switch-thumb"></span>
                          </button>
                        </div>
                      </div>
`}
                      <div class="pacom-setting-row" style="justify-content:flex-end;">
                        <button class="pacom-btn" data-preview-impact="1" ${ue?"":"disabled"}>预览受影响规则</button>
                        <button class="pacom-btn pacom-btn--primary" data-save-cal="1" ${k?"":"disabled"}>保存并校验版本</button>
                      </div>
                    </div>
                  </section>

${de?"":`                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">特殊例外日期（加班 / 接待覆盖默认日历）</h2>
                      <span class="pacom-row-sub">共 ${L.length} 条</span>
                    </div>
                    <div class="pacom-settings-card">
                      ${L.map(Z=>`
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title"><span>${a(Z.date)}</span><span class="pacom-badge pacom-badge--accent">${a(Z.mode)}</span></span>
                              <span class="pacom-setting-desc">${a(Z.label)}</span>
                            </div>
                            <button type="button" class="pacom-btn pacom-btn--ghost" data-del-sd="${a(Z.id)}" ${k?"":"disabled"}>移除</button>
                          </div>`).join("")}
                      <form data-add-sd-form class="pacom-setting-row" style="display:grid; grid-template-columns:145px 1fr 148px auto; gap:8px; align-items:center;">
                        <input class="pacom-input" name="date" type="date" required ${k?"":"disabled"} />
                        <input class="pacom-input" name="label" placeholder="说明（如：重要接待日 / 实验加班）" required ${k?"":"disabled"} />
                        <select class="pacom-select" name="mode" ${k?"":"disabled"}>
                          <option value="保持工作日工况">保持工作日工况</option>
                          <option value="全天节能值守">全天节能值守</option>
                        </select>
                        <button class="pacom-btn" type="submit" ${k?"":"disabled"}>+ 添加例外</button>
                      </form>
                    </div>
                  </section>`}

                  ${M.length>0?`
                      <section class="pacom-section">
                        <div class="pacom-section-head">
                          <h2 class="pacom-section-title">受影响的定时与夜间规则预览</h2>
                          <span class="pacom-row-sub">共 ${M.length} 条</span>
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
                                ${M.map(Z=>`
                                    <tr>
                                      <td>
                                        <div style="font-weight:450;">${a(Z.ruleName)}</div>
                                        ${Z.conflictWarning?`<div class="pacom-row-sub" style="color:var(--pacom-status-critical);">${a(Z.conflictWarning)}</div>`:""}
                                      </td>
                                      <td>${a(Z.beforeWindow)}</td>
                                      <td><strong>${a(Z.afterWindow)}</strong></td>
                                      <td>
                                        <span class="pacom-badge ${Z.conflictWarning?"pacom-badge--critical":"pacom-badge--accent"}">
                                          ${Z.conflictWarning?"交叠警告":"自动跟随"}
                                        </span>
                                      </td>
                                    </tr>`).join("")}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </section>`:""}`:de?`<section class="pacom-section"><p class="pacom-empty-state" role="status">${o==="energy_weather"?"计费、气象基准参数尚未接入。":o==="guardrails"?"控制保护参数尚未接入。":"通知路由尚未接入。"}</p>${o==="energy_weather"?an([...ee,...xe],k):o==="guardrails"?an(Ve,k):""}</section>`:o==="energy_weather"?`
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
                            <select class="pacom-select" name="energyWeatherSource" data-energy-field="weatherSource" aria-label="室外气象数据源" ${!k||de?"disabled":""}>
                              <option value="regional_station" ${Le.weatherSource==="regional_station"?"selected":""}>区域气象站实况</option>
                              <option value="campus_sensor" ${Le.weatherSource==="campus_sensor"?"selected":""}>园区屋顶自建气象站</option>
                            </select>
                          </div>
                        </div>
                        <div class="pacom-setting-row">
                          <div class="pacom-setting-meta">
                            <span class="pacom-setting-title">${a(_)}计费与能效面积（m²）</span>
                            <span class="pacom-setting-desc">用于计算单位面积能耗（EUI，kWh/m²）</span>
                          </div>
                          <div class="pacom-setting-control">
                            <input class="pacom-input" name="energyBillingArea" style="width:150px;" type="number" step="0.1" data-energy-field="billingArea" value="${a(Le.billingArea)}" aria-label="计费面积" ${k?"":"disabled"} />
                          </div>
                        </div>
                        ${an(ee,k)}
                      </div>
                    </section>

                    <section class="pacom-section">
                      <div class="pacom-section-head">
                        <h2 class="pacom-section-title">电价与碳排口径</h2>
                        <div class="pacom-tabs">
                          <button class="pacom-tab" aria-selected="${ie==="flat"}" data-tariff-mode="flat">单一综合电价</button>
                          <button class="pacom-tab" aria-selected="${ie==="tou"}" data-tariff-mode="tou">峰平谷分时电价</button>
                        </div>
                      </div>
                      <div class="pacom-settings-card">
                        ${ie==="flat"?`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">综合电价参考（元 / kWh）</span>
                                <span class="pacom-setting-desc">用于数据分析中的月度节能金额估算</span>
                              </div>
                              <div class="pacom-setting-control">
                                <input class="pacom-input" name="energyTariffYuan" style="width:120px;" type="number" step="0.01" data-energy-field="tariffYuan" value="${a(Le.tariffYuan)}" aria-label="综合电价" ${k?"":"disabled"} />
                              </div>
                            </div>`:`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">峰 / 平 / 谷分时电价（元 / kWh）</span>
                                <span class="pacom-setting-desc">峰段 10:00–12:00 / 14:00–19:00 ｜ 谷段 00:00–08:00，同步支撑峰谷负荷测算</span>
                              </div>
                              <div class="pacom-setting-control" style="gap:6px;">
                                <span class="pacom-row-sub">峰</span><input class="pacom-input" name="energyTariffPeak" style="width:74px;" type="number" step="0.01" data-energy-field="tariffPeak" value="${a(Le.tariffPeak)}" aria-label="峰段电价" ${k?"":"disabled"} />
                                <span class="pacom-row-sub">平</span><input class="pacom-input" name="energyTariffFlat" style="width:74px;" type="number" step="0.01" data-energy-field="tariffFlat" value="${a(Le.tariffFlat)}" aria-label="平段电价" ${k?"":"disabled"} />
                                <span class="pacom-row-sub">谷</span><input class="pacom-input" name="energyTariffValley" style="width:74px;" type="number" step="0.01" data-energy-field="tariffValley" value="${a(Le.tariffValley)}" aria-label="谷段电价" ${k?"":"disabled"} />
                              </div>
                            </div>`}
                        <div class="pacom-setting-row">
                          <div class="pacom-setting-meta">
                            <span class="pacom-setting-title">区域电网碳排放因子</span>
                            <span class="pacom-setting-desc">按所选电网最新公布系数自动换算 kgCO₂e</span>
                          </div>
                          <div class="pacom-setting-control">
                            <select class="pacom-select" name="energyCarbonFactor" data-energy-field="carbonFactor" aria-label="电网碳排放因子" ${k?"":"disabled"}>
                              <option value="0.5271" ${Le.carbonFactor==="0.5271"?"selected":""}>南方电网 0.5271 kgCO₂/kWh</option>
                              <option value="0.5703" ${Le.carbonFactor==="0.5703"?"selected":""}>全国电网均值 0.5703 kgCO₂/kWh</option>
                            </select>
                          </div>
                        </div>
                        ${an(xe,k)}
                        <div class="pacom-setting-row" style="justify-content:flex-end; gap:10px;">
                          ${de?'<span class="pacom-row-sub">口径参数待后端持久化接口对接，当前只读</span>':""}
                          <button class="pacom-btn pacom-btn--primary" data-save-energy="1" ${!k||de?"disabled":""}>保存口径参数</button>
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
                              <input class="pacom-input" name="guardMinTemp" style="width:72px;" type="number" data-guard-field="minTemp" value="${a(ae.minTemp)}" aria-label="最低设定温度" ${k?"":"disabled"} />
                              <span class="pacom-row-sub">至</span>
                              <input class="pacom-input" name="guardMaxTemp" style="width:72px;" type="number" data-guard-field="maxTemp" value="${a(ae.maxTemp)}" aria-label="最高设定温度" ${k?"":"disabled"} />
                              <span class="pacom-row-sub">°C</span>
                            </div>
                          </div>
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title">人工覆盖自动释放时长</span>
                              <span class="pacom-setting-desc">手动控设备进入「人工覆盖」后，到达时长自动交回自动策略，避免整周忘关</span>
                            </div>
                            <div class="pacom-setting-control">
                              <select class="pacom-select" name="guardOverrideAutoRelease" data-guard-field="overrideAutoRelease" aria-label="人工覆盖自动释放时长" ${k?"":"disabled"}>
                                <option value="2h" ${ae.overrideAutoRelease==="2h"?"selected":""}>2 小时后自动释放</option>
                                <option value="4h" ${ae.overrideAutoRelease==="4h"?"selected":""}>4 小时后自动释放（推荐）</option>
                                <option value="eod" ${ae.overrideAutoRelease==="eod"?"selected":""}>当日下班自动释放</option>
                                <option value="permanent" ${ae.overrideAutoRelease==="permanent"?"selected":""}>仅手动释放（永久覆盖）</option>
                              </select>
                            </div>
                          </div>
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title">控制指令回读超时阈值（秒）</span>
                              <span class="pacom-setting-desc">边缘网关在规定时间内未收到硬件状态确认即标记超时并告警</span>
                            </div>
                            <div class="pacom-setting-control">
                              <input class="pacom-input" name="guardReadbackTimeoutSec" style="width:90px;" type="number" min="3" max="60" data-guard-field="readbackTimeoutSec" value="${a(ae.readbackTimeoutSec)}" aria-label="回读超时阈值" ${k?"":"disabled"} />
                              <span class="pacom-row-sub">秒</span>
                            </div>
                          </div>
                          <div class="pacom-setting-row" style="justify-content:flex-end; gap:10px;">
                            ${de?'<span class="pacom-row-sub">保护参数待后端持久化接口对接，当前只读</span>':""}
                            <button class="pacom-btn pacom-btn--primary" data-save-guard="1" ${!k||de?"disabled":""}>保存控制参数</button>
                          </div>
                        </div>
                      </section>

                      <section class="pacom-section">
                        <div class="pacom-section-head">
                          <h2 class="pacom-section-title">标准设备参数模板</h2>
                          <span class="pacom-row-sub">新设备入网时一键套用统一控制口径</span>
                        </div>
                        <div class="pacom-settings-card">
                          ${an(Ve,k)}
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
                              <input class="pacom-input" name="dailyDigestTime" style="width:116px;" type="time" data-digest-time value="${a(ve.dailyDigestTime)}" aria-label="每日简报发送时间" ${k?"":"disabled"} />
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${ve.dailyDigest}" data-notify-key="dailyDigest" aria-label="每日运行简报" ${k?"":"disabled"}>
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
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${ve.quietHours}" data-notify-key="quietHours" aria-label="夜间静默免打扰" ${k?"":"disabled"}>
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
                              <input class="pacom-input" name="autoWoDelayMin" style="width:72px;" type="number" data-auto-wo="delayMin" value="${a(ke.delayMin)}" aria-label="自动派单延迟分钟数" ${k?"":"disabled"} />
                              <span class="pacom-row-sub">分钟</span>
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${ke.enabled}" data-toggle-autowo="enabled" aria-label="开启严重告警自动转工单" ${k?"":"disabled"}>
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
                              <select class="pacom-select" name="autoWoDefaultGroup" data-auto-wo="defaultGroup" aria-label="默认处理组" ${k?"":"disabled"}>
                                <option value="暖通运维组" ${ke.defaultGroup==="暖通运维组"?"selected":""}>暖通运维组</option>
                                <option value="强电照明组" ${ke.defaultGroup==="强电照明组"?"selected":""}>强电照明组</option>
                                <option value="园区物业值班组" ${ke.defaultGroup==="园区物业值班组"?"selected":""}>园区物业值班组</option>
                              </select>
                              <span class="pacom-row-sub">防重</span>
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${ke.deduplicate}" data-toggle-autowo="deduplicate" aria-label="已有未结工单不重复建单" ${k?"":"disabled"}>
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
                                ${Ie.map(Z=>`
                                    <tr>
                                      <td><strong>${a(Z.groupName)}</strong></td>
                                      <td>${a(Z.scope)}</td>
                                      <td><span class="pacom-badge pacom-badge--neutral">${a(Z.severity)}</span></td>
                                      <td><span class="pacom-badge pacom-badge--accent">${a(Z.channels)}</span></td>
                                      <td style="text-align:right;">
                                        <button type="button" class="pacom-switch" role="switch" aria-checked="${Z.enabled}" data-toggle-nr="${a(Z.id)}" aria-label="切换 ${a(Z.groupName)} 通知规则" ${k?"":"disabled"}>
                                          <span class="pacom-switch-thumb"></span>
                                        </button>
                                      </td>
                                    </tr>`).join("")}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </section>`}
            </div>
          </div>
        </div>
      </div>
    `,Va(e,{onToggle:()=>{d=!d,$e(),d&&e.querySelector("[data-global-space-search]")?.focus()},onSearch:Z=>{c=Z,$e();const oe=e.querySelector("[data-global-space-search]");oe&&(oe.focus(),oe.setSelectionRange(Z.length,Z.length))},onPick:Z=>{l=Z,d=!1;const oe=m(Z);if(oe!==g||!ue){je(oe,!0);return}$e()}}),e.querySelectorAll("[data-stab]").forEach(Z=>{Z.addEventListener("click",()=>{o=Z.dataset.stab??"calendar",Me="",qe="",$e()})}),e.querySelector("[data-toggle-holiday]")?.addEventListener("click",()=>{!k||de||(te=!te,Me=`法定节假日自动跳过已${te?"开启":"关闭"}。`,$e())}),e.querySelector("[data-add-sd-form]")?.addEventListener("submit",Z=>{if(Z.preventDefault(),!k||de)return;const oe=new FormData(Z.currentTarget);L.push({id:`sd-${Date.now()}`,date:String(oe.get("date")??""),label:String(oe.get("label")??""),mode:String(oe.get("mode")??"保持工作日工况")}),Me="已添加特殊例外日期，当日自动覆盖默认节假日排程。",$e()}),e.querySelectorAll("[data-del-sd]").forEach(Z=>{Z.addEventListener("click",()=>{if(!k||de)return;const oe=L.findIndex(V=>V.id===Z.dataset.delSd);oe>=0&&L.splice(oe,1),$e()})}),e.querySelectorAll("[data-tariff-mode]").forEach(Z=>{Z.addEventListener("click",()=>{ie=Z.dataset.tariffMode??"flat",$e()})}),e.querySelectorAll("[data-energy-field]").forEach(Z=>{Z.addEventListener("change",()=>{if(!k||de)return;const oe=Z.dataset.energyField;oe&&(Le[oe]=Z.value)})}),e.querySelector("[data-save-energy]")?.addEventListener("click",()=>{!k||de||(Me=ie==="flat"?`能耗计费与气象口径已保存（面积 ${Le.billingArea} m² ｜ 综合电价 ¥${Le.tariffYuan}/kWh ｜ 因子 ${Le.carbonFactor}）。`:`峰平谷分时电价已保存（峰 ¥${Le.tariffPeak} / 平 ¥${Le.tariffFlat} / 谷 ¥${Le.tariffValley}）。`,$e())}),e.querySelectorAll("[data-guard-field]").forEach(Z=>{Z.addEventListener("change",()=>{if(!k||de)return;const oe=Z.dataset.guardField;oe&&(ae[oe]=Z.value)})}),e.querySelector("[data-save-guard]")?.addEventListener("click",()=>{!k||de||(Me=`控制保护参数已保存（温区 ${ae.minTemp}–${ae.maxTemp}°C ｜ 超时 ${ae.readbackTimeoutSec}s）。`,$e())}),e.querySelectorAll("[data-auto-wo]").forEach(Z=>{Z.addEventListener("change",()=>{if(!k)return;const oe=Z.dataset.autoWo;oe&&(ke[oe]=Z.value),Me="超时自动派单配置已更新。",$e()})}),e.querySelectorAll("[data-toggle-autowo]").forEach(Z=>{Z.addEventListener("click",()=>{if(!k)return;const oe=Z.dataset.toggleAutowo;oe&&(ke[oe]=!ke[oe],Me="自动派单保护策略已更新。",$e())})}),e.querySelector("[data-digest-time]")?.addEventListener("change",Z=>{k&&(ve.dailyDigestTime=Z.currentTarget.value,Me=`每日晨间简报发送时刻已更新为 ${ve.dailyDigestTime}。`,$e())}),e.querySelectorAll("[data-notify-key]").forEach(Z=>{Z.addEventListener("click",()=>{if(!k)return;const oe=Z.dataset.notifyKey;oe&&(ve[oe]=!ve[oe],Me="消息通知偏好已更新。",$e())})}),e.querySelectorAll("[data-toggle-nr]").forEach(Z=>{Z.addEventListener("click",()=>{if(!k)return;const oe=Ie.find(V=>V.id===Z.dataset.toggleNr);oe&&(oe.enabled=!oe.enabled,Me=`工作组「${oe.groupName}」的分流推送规则已${oe.enabled?"启用":"停用"}。`,$e())})}),e.querySelector("[data-cal-start]")?.addEventListener("change",Z=>{k&&(r=Z.currentTarget.value)}),e.querySelector("[data-cal-end]")?.addEventListener("change",Z=>{k&&(X=Z.currentTarget.value)}),e.querySelector("[data-preview-impact]")?.addEventListener("click",async()=>{if(!ue||!g)return;const Z=y,oe=g;qe="";try{const V=await t.previewCalendarImpact(oe,r,X);if(Z!==y||g!==oe)return;M=V,$e()}catch(V){if(Z!==y||g!==oe)return;qe=V instanceof Error?V.message:String(V),$e()}}),e.querySelector("[data-save-cal]")?.addEventListener("click",async()=>{if(!k||!g||$!==g||w.projectId!==g)return;const Z=y,oe=g,V=w.calendar.version;qe="";try{const T=await t.saveWorkCalendar(oe,r,X,V);if(Z!==y||g!==oe)return;w={...w,calendar:{...T,projectId:oe}},r=T.workdayStart,X=T.workdayEnd,Me=`工作时间配置已保存至 v${T.version}（工作日 ${T.workdayStart}–${T.workdayEnd}）`,M=[],$e()}catch(T){if(Z!==y||g!==oe)return;qe=T instanceof Error?T.message:String(T),$e()}}),e.querySelectorAll("[data-toggle-rule]").forEach(Z=>{Z.addEventListener("click",async()=>{if(!k||!g||$!==g||w.projectId!==g)return;const oe=Z.dataset.toggleRule,V=w.rules.find(me=>me.id===oe);if(!V)return;const T=y,U=g;qe="";try{if(await t.toggleRuntimeRule(oe,Z.dataset.ruleNext==="true",V.version),T!==y||g!==U)return;const me=await t.getRuntimeSettings(U);if(T!==y||g!==U)return;w={...me,projectId:U,calendar:{...me.calendar,projectId:U}},$=U,Me="策略状态与版本回执已更新。",$e()}catch(me){if(T!==y||g!==U)return;qe=me instanceof Error?me.message:String(me),$e()}})})}await je(g,!1)}const To="pacom.web.sidebar.collapsed",Ul=`<svg class="pacom-logo-wordmark" role="img" aria-label="PACOM" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 50">
  <path fill="#202a44" d="M45,17C45,7.61,37.39,0,28,0H0l5,10h23c3.87,0,7,3.13,7,7s-3.13,7-7,7H0v26h10v-16h18c9.39,0,17-7.61,17-17Z"/>
  <polygon fill="#202a44" points="32.25 50 43.66 50 59.75 20.75 75.84 50 87.25 50 59.75 0 32.25 50"/>
  <polygon fill="#202a44" points="208.59 0 192.5 29.25 176.41 0 165 0 192.5 50 210 18.18 210 50 220 50 220 0 208.59 0"/>
  <path fill="#202a44" d="M146.75,0c-13.81,0-25,11.19-25,25s11.19,25,25,25,25-11.19,25-25S160.56,0,146.75,0ZM146.75,40c-8.28,0-15-6.72-15-15s6.72-15,15-15,15,6.72,15,15-6.72,15-15,15Z"/>
  <path fill="#202a44" d="M105.25,40c-8.28,0-15-6.72-15-15s6.72-15,15-15c6.06,0,11.44,2.36,14.81,6.01,1.16-3.28,2.94-6.26,5.19-8.82-5.15-4.45-12.21-7.19-20-7.19-13.81,0-25,11.19-25,25s11.19,25,25,25c7.79,0,14.85-2.74,20-7.19-2.25-2.56-4.03-5.54-5.19-8.82-3.37,3.65-8.75,6.01-14.81,6.01Z"/>
</svg>`,Jn=[{id:"home",label:"首页",icon:"building-2"},{id:"analysis",label:"数据分析",icon:"chart-column"},{id:"alarms",label:"告警工单",icon:"triangle-alert"},{id:"scenes",label:"场景",icon:"sparkles"},{id:"settings",label:"运行设置",icon:"settings-2"},{id:"deployment",label:"系统部署",icon:"network"}],Qn=Object.fromEntries([...Jn.map(e=>[e.id,e.label]),["account","机构与账户"]]);function Wn(){const e=window.location.hash.replace(/^#\/?/,"").split("?")[0]??"";return e in Qn?e:"home"}function wt(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}const nn=new WeakMap;function ti(e){nn.get(e)?.()}async function ai(e,t,n,o,l){nn.get(e)?.(),e.classList.remove("bare-login");const{adapter:d,clear:c}=Ls(t);let p=n,m=Wn(),f=localStorage.getItem(To)==="1";const b=window.matchMedia("(max-width: 850px)");let g=!1,$=!1,y=!1,A="",x=!1,w=!1,r=!1;function X(I){return p.orgId||p.orgName?[{id:p.orgId??"org-current",name:p.orgName??"当前机构",projectCount:I}]:I===0&&p.scope.allowedProjectIds.length===0?[]:[{id:"org-current",name:"当前机构",projectCount:I}]}let te=d.listOrganizations?await d.listOrganizations().catch(()=>X(p.scope.allowedProjectIds.length)):X(p.scope.allowedProjectIds.length),M=d.getActiveOrganizationId?.()||te[0]?.id||"",L="",ie=!1,de=null,Le=0,ae={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]};function ke(I){return p.scope.visibleModules.includes(I)}ke(m)||(m="home",window.location.hash="#home");function ve(){return te.find(I=>I.id===M)??te[0]??{id:p.orgId??"",name:p.orgName??"暂无机构信息",projectCount:0}}function Ie(I){if(d.mode==="demo"&&I.id==="org-gzlab")return'<span class="pacom-org-mark" aria-hidden="true"><img src="./media/gzlab-mark.svg" alt="" /></span>';const B=I.name.slice(0,1)||"机";return`<span class="pacom-pop-avatar" style="width:24px; height:24px; font-size:12px; border-radius:6px;" aria-hidden="true">${wt(B)}</span>`}async function Me(I,B=qe){if(d.listOrganizations){const N=await d.listOrganizations().catch(()=>X(I??p.scope.allowedProjectIds.length));if(B!==qe||w||r)return;te=N,M=d.getActiveOrganizationId?.()||te[0]?.id||""}else te=X(I??p.scope.allowedProjectIds.length),M=te[0]?.id??""}let qe=0,je=[],Ge=new Map;async function $e(){if(w||r)return;const I=++qe;je=[],Ge=new Map,ae={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]};try{const B=Gt(await d.getSpatialTree(),p.scope);if(I!==qe)return;await Me(B.projects.length,I);const N=[],re=[],be=[],Ee=[],Ae=new Map,J=[];for(let h=0;h<B.floors.length;h+=6){if(I!==qe)return;await Promise.all(B.floors.slice(h,h+6).map(async W=>{const[K,Fe,at,_e]=await Promise.all([d.getFloorDevices(W.id).catch(()=>[]),d.listAlarms(W.id).catch(()=>[]),d.listWorkOrders(W.id).catch(()=>[]),d.listScenes(W.id).catch(()=>[])]),st=B.buildings.find(pt=>pt.id===W.buildingId),Pe=[B.projects.find(pt=>pt.id===st?.projectId)?.name,st?.name,W.name].filter(Boolean).join(" / ");if(ke("deployment")){const pt="#deployment?sec=floors&floor="+encodeURIComponent(W.id);W.plan&&J.push({id:W.id,title:Pe+" · 楼层图",category:"图纸",hash:pt});for(const ft of await d.listFloorDocs?.(W.id).catch(()=>[])??[])J.push({id:ft.id,title:Pe+" · "+ft.name,category:ft.category,hash:pt+"&tab=docs"})}for(const pt of K)pt.floorId===W.id&&(!p.scope.allowedZoneIds?.length||p.scope.allowedZoneIds.includes(pt.logicalZoneId??""))&&(N.push(pt),Ae.set(pt.id,Pe));const dt=eo(W.id,p.scope,K,Fe,at);re.push(...dt.alarms),be.push(...dt.orders);const qt=new Set(N.map(pt=>pt.id));Ee.push(..._e.filter(pt=>pt.floorId===W.id&&(!p.scope.allowedZoneIds?.length||pt.actions.every(ft=>qt.has(ft.deviceId)))))}))}if(I!==qe)return;je=J.sort((h,W)=>h.title.localeCompare(W.title,"zh-CN",{numeric:!0})),Ge=Ae,ae={devices:N,zones:B.zones,alarms:re,workOrders:be,scenes:Ee},Le=re.filter(h=>h.status==="active").length,U()}catch{}}function ue(){const I=Jn.filter(N=>ke(N.id));let B=!1;return I.map(N=>`
        ${(N.id==="settings"||N.id==="deployment")&&!B?(B=!0,'<div class="pacom-nav-group-title">配置</div>'):""}
        <button type="button" class="pacom-nav-item" data-route="${N.id}" aria-current="${m===N.id?"page":"false"}" aria-label="${N.label}" title="${N.label}">
          ${le(N.icon,16,"pacom-nav-icon")}
          <span class="pacom-nav-label">${N.label}</span>
          ${N.id==="alarms"&&Le>0?`<span class="pacom-nav-count" title="待处理告警 ${Le} 条">${Le}</span>`:""}
        </button>`).join("")}function k(){const I=L.trim().toLowerCase(),B=Jn.filter(K=>ke(K.id)),N=I?B.filter(K=>K.label.toLowerCase().includes(I)).slice(0,4):B,re=I?ae.devices.filter(K=>`${K.name} ${K.id} ${K.category} ${Ge.get(K.id)??""}`.toLowerCase().includes(I)).slice(0,5):ae.devices.slice(0,3),be=I?ae.zones.filter(K=>K.name.toLowerCase().includes(I)).slice(0,3):[],Ee=ke("alarms")?I?ae.alarms.filter(K=>`${K.title} ${K.message} ${K.id}`.toLowerCase().includes(I)).slice(0,4):ae.alarms.filter(K=>K.status==="active").slice(0,2):[],Ae=ke("alarms")?I?ae.workOrders.filter(K=>`${K.title} ${K.id}`.toLowerCase().includes(I)).slice(0,3):[]:[],J=ke("scenes")?I?ae.scenes.filter(K=>`${K.name} ${K.description}`.toLowerCase().includes(I)).slice(0,3):[]:[],h=ke("deployment")?I?je.filter(K=>`${K.title} ${K.category}`.toLowerCase().includes(I)).slice(0,4):je.slice(0,2):[],W=[];return re.length&&W.push(`<div class="pacom-search-group">${I?"设备（首页）":"常用设备直达"}</div>`+re.map(K=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?floor=${encodeURIComponent(K.floorId)}&amp;device=${encodeURIComponent(K.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${wt(K.name)}<small class="pacom-row-sub" style="display:block">${wt(Ge.get(K.id)??"")}</small></span><span class="pacom-badge ${K.connectivity==="online"?"pacom-badge--online":"pacom-badge--critical"}">${K.connectivity==="online"?"在线":"离线"}</span></button>`).join("")),be.length&&W.push('<div class="pacom-search-group">功能区</div>'+be.map(K=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?zone=${encodeURIComponent(K.id)}"><span>${wt(K.name)}</span><span class="pacom-badge pacom-badge--neutral">区域</span></button>`).join("")),Ee.length&&W.push(`<div class="pacom-search-group">${I?"告警":"待处理告警"}</div>`+Ee.map(K=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?alarm=${encodeURIComponent(K.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${wt(K.title)}</span><span class="pacom-badge pacom-badge--warning">${K.status==="active"?"待处理":"已确认"}</span></button>`).join("")),Ae.length&&W.push('<div class="pacom-search-group">运维工单</div>'+Ae.map(K=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?wo=${encodeURIComponent(K.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${wt(K.title)}</span><span class="pacom-badge pacom-badge--accent">工单</span></button>`).join("")),J.length&&W.push('<div class="pacom-search-group">场景</div>'+J.map(K=>`<button type="button" class="pacom-search-hit" data-search-hash="#scenes"><span>${wt(K.name)}</span><span class="pacom-badge pacom-badge--neutral">场景</span></button>`).join("")),h.length&&W.push('<div class="pacom-search-group">图纸与工程文档</div>'+h.map(K=>`<button type="button" class="pacom-search-hit" data-search-hash="${K.hash}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${wt(K.title)}</span><span class="pacom-badge pacom-badge--neutral">${wt(K.category)}</span></button>`).join("")),N.length&&W.push('<div class="pacom-search-group">工作区</div>'+N.map(K=>`<button type="button" class="pacom-search-hit" data-search-hash="#${K.id}"><span style="display:inline-flex; align-items:center; gap:8px;">${le(K.icon,14)}${wt(K.label)}</span><span class="pacom-badge pacom-badge--neutral">前往</span></button>`).join("")),W.length?W.join(""):`<div class="pacom-nav-empty">未找到与「${wt(L)}」匹配的设备、区域、告警、工单或图纸</div>`}function S(I){I.querySelectorAll("[data-search-hash]").forEach(B=>{B.addEventListener("click",()=>{const N=B.dataset.searchHash||"#home";ie=!1,L="",xe(),g=!1,window.location.hash===N?(m=Wn(),pe(!0)):window.location.hash=N})})}function _(){ie=!1,xe();const I=b.matches&&!g?"mobile-menu-btn":"open-cmd";(de?.isConnected?de:e.querySelector(`[data-role="${I}"]`))?.focus(),de=null}function ee(){const I=document.activeElement;de=I instanceof HTMLElement&&I!==document.body?I:null,$=!1,me(),ie=!0,xe()}function xe(){if(e.querySelector('[data-role="cmd-scrim"]')?.remove(),!ie)return;const I=document.createElement("div");I.className="pacom-cmd-scrim",I.dataset.role="cmd-scrim",I.innerHTML=`
      <div class="pacom-cmd-modal" role="dialog" aria-modal="true" aria-label="全局快速搜索">
        <div class="pacom-cmd-head">
          ${le("search",16)}
          <input class="pacom-cmd-input" name="cmdSearch" data-role="cmd-input" type="search" placeholder="搜索设备、空间、告警、工单、图纸或工作区…" value="${wt(L)}" autocomplete="off" />
          <kbd class="pacom-kbd">Esc</kbd>
        </div>
        <div class="pacom-cmd-body" data-role="cmd-body">
          ${k()}
        </div>
      </div>
    `,e.appendChild(I),I.addEventListener("click",re=>{re.target===I&&_()});const B=I.querySelector('[data-role="cmd-input"]'),N=I.querySelector('[data-role="cmd-body"]');N&&S(N),I.addEventListener("keydown",re=>{const be=Array.from(I.querySelectorAll("[data-search-hash]")),Ee=be.indexOf(document.activeElement);if(be.length&&(re.key==="ArrowDown"||re.key==="ArrowUp"))re.preventDefault(),be[re.key==="ArrowDown"?(Ee+1)%be.length:Ee<=0?be.length-1:Ee-1]?.focus();else if(re.key==="Tab"){const Ae=be.at(-1)??B;re.shiftKey&&document.activeElement===B?(re.preventDefault(),Ae?.focus()):!re.shiftKey&&document.activeElement===Ae&&(re.preventDefault(),B?.focus())}}),B?.focus(),B?.addEventListener("input",re=>{L=re.currentTarget.value,N&&(N.innerHTML=k(),S(N))})}function Ve(){if(!$)return"";const I=p.displayName.slice(0,1)||"U",B=!!(d.createOrganization&&p.role==="org_admin");return`
      <div class="pacom-org-popover ${f?"is-collapsed-anchor":""}" role="menu" aria-label="机构与账户" data-role="org-popover">
        <div class="pacom-pop-section-label">切换机构</div>
        ${A?`<div class="pacom-alert-banner" role="alert" data-role="org-action-error" style="margin:6px 8px; padding:6px 8px; font-size:12px;">${wt(A)}</div>`:""}
        ${te.length===0?'<div class="pacom-row-sub" style="padding:8px 10px;">当前会话未返回机构信息</div>':te.map(N=>{const re=N.id===M;return`
                  <button type="button" class="pacom-pop-item pacom-pop-item--tall" role="menuitemradio" aria-checked="${re}" data-pop-org="${wt(N.id)}" ${x?"disabled":""}>
                    ${Ie(N)}
                    <span class="pacom-pop-text">
                      <b>${wt(N.name)}</b>
                      <small>${N.projectCount>0?`${N.projectCount} 个项目`:"暂无项目"}</small>
                    </span>
                    ${re?le("check",16,"pacom-pop-check"):""}
                  </button>`}).join("")}
        ${B?y?`
                <form data-create-org-form="1" style="padding:6px 8px; display:flex; gap:6px; align-items:center;">
                  <input class="pacom-input" name="orgName" placeholder="输入机构名称" style="height:30px; font-size:13px; flex:1; min-width:0;" required />
                  <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${x?"disabled":""}>创建</button>
                </form>`:`
                <button type="button" class="pacom-pop-item" role="menuitem" data-pop-act="toggle-new-org">
                  <span class="pacom-pop-icon" aria-hidden="true">${le("plus",16)}</span>
                  <span class="pacom-pop-text">新建机构</span>
                </button>`:""}

        <button type="button" class="pacom-pop-item" role="menuitem" data-pop-act="go-account">
          <span class="pacom-pop-icon" aria-hidden="true">${le("settings",16)}</span>
          <span class="pacom-pop-text">机构与权限</span>
        </button>

        <hr class="pacom-pop-hr" />

        <button type="button" class="pacom-pop-item pacom-pop-item--tall" role="menuitem" data-pop-act="go-account">
          <span class="pacom-pop-avatar" aria-hidden="true">${wt(I)}</span>
          <span class="pacom-pop-text">
            <b>${wt(p.displayName)}</b>
            <small>${wt(p.roleLabel)}</small>
          </span>
        </button>

        <hr class="pacom-pop-hr" />

        <button type="button" class="pacom-pop-item pacom-pop-item--danger" role="menuitem" data-pop-act="logout">
          <span class="pacom-pop-icon" aria-hidden="true">${le("log-out",16)}</span>
          <span class="pacom-pop-text">退出登录</span>
        </button>
      </div>
    `}let De=null,Z=0;function oe(){Z++,De?.(),De=null}async function V(I){oe();const B=Z,N=new Proxy(d,{get(be,Ee){const Ae=Reflect.get(be,Ee);if(typeof Ae!="function")return Ae;const J=()=>{if(B!==Z)throw new DOMException("工作区已关闭","AbortError")};return(...h)=>{J();const W=Ae.apply(be,h);return W instanceof Promise?W.then(K=>(J(),K)):W}}}),re=be=>{B===Z?De=be??null:be?.()};ke(m)||(m="home",window.location.hash="#home"),document.title=`${Qn[m]} ｜ PACOM Station`;try{switch(m){case"home":re(await Dl(I,N,p));return;case"analysis":await Ws(I,N,p);return;case"alarms":await Bs(I,N,p);return;case"scenes":re(await Ol(I,N,p));return;case"settings":await Nl(I,N,p);return;case"deployment":re(await Ml(I,N,p));return;case"account":await Ms(I,N,p,be=>{B===Z&&(p=be,l?.(be),U(),me())},T);return}}catch(be){if(B===Z)throw be}}async function T(){$=!1,g=!1,ie=!1,ho(),q();try{await d.logout()}finally{window.location.hash="#login",o()}}function U(){const I=e.querySelector('[data-role="nav-list"]');if(!I)return;const B=document.activeElement,N=B instanceof HTMLElement&&I.contains(B)?B.dataset.route:void 0;I.innerHTML=ue(),Be(),N&&I.querySelector(`[data-route="${CSS.escape(N)}"]`)?.focus({preventScroll:!0})}function me(){e.querySelector('[data-role="org-popover"]')?.remove();const I=e.querySelector('[data-role="org-menu-btn"]');if(I&&I.setAttribute("aria-expanded",String($)),!$)return;const B=document.createElement("div");B.innerHTML=Ve().trim();const N=B.firstElementChild;N&&(e.appendChild(N),we())}function Be(){e.querySelectorAll("[data-route]").forEach(I=>{I.addEventListener("click",()=>{const B=I.dataset.route;B===m&&!g||(m=B,g=!1,$=!1,window.location.hash===`#${m}`?pe(!0):window.location.hash=`#${m}`)})})}async function Ke(I){if(!d.switchOrganization||x)return;x=!0,A="";const B=Sa();let N=!1;w=!0,qe++,oe(),c(),$=!1,ie=!1,Le=0,je=[],Ge.clear(),ae={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]},ho();const re=(Ee,Ae=!1)=>{r||(e.innerHTML=`<main class="pacom-shell" aria-label="切换机构"><p role="status">${wt(Ee)}</p>${Ae?'<button class="pacom-btn" data-retry-session>重新读取机构权限</button><button class="pacom-btn" data-exit-session>退出登录</button>':""}</main>`,e.querySelector("[data-retry-session]")?.addEventListener("click",()=>void be()),e.querySelector("[data-exit-session]")?.addEventListener("click",()=>void T()))},be=async()=>{re("正在确认机构和访问范围…");try{const Ee=await d.getSession();if(r)return;if(!Ee){q(),window.location.hash="#login",o();return}if(N&&(Ee.orgId??(d.mode==="demo"?d.getActiveOrganizationId?.():""))!==I)throw new Error("会话尚未确认目标机构，请重新读取。");const[Ae,J]=await Promise.all([d.getSpatialTree(),d.listOrganizations?.()]);if(r)return;p=Ee,l?.(Ee),te=J??X(Ae.projects.length),M=Ee.orgId??d.getActiveOrganizationId?.()??"";const h=Gt(Ae,Ee.scope).projects;Ua(h.length===1?{level:"project",projectId:h[0].id}:{level:"all-projects"}),w=!1,x=!1,g=!1,y=!1,m="home",history.replaceState(null,"","#home"),await pe(!0),$e()}catch(Ee){re(Ee instanceof Error?Ee.message:"机构权限加载失败。",!0)}};re("正在切换机构…");try{await d.switchOrganization(I),N=!0,r||await be()}catch(Ee){if(r)return;typeof Ee=="object"&&Ee!==null&&"status"in Ee&&Ee.status===403?(w=!1,x=!1,$=!0,A=Ee instanceof Error?Ee.message:"无权切换机构",Ua(B),await pe(!0),$e()):re(Ee instanceof Error?Ee.message:"未能确认机构切换结果。",!0)}}function we(){e.querySelectorAll("[data-pop-org]").forEach(I=>{I.addEventListener("click",()=>{const B=I.dataset.popOrg;if(B){if(B===M){$=!1,A="",me();return}Ke(B)}})}),e.querySelector('[data-pop-act="toggle-new-org"]')?.addEventListener("click",I=>{I.stopPropagation(),A="",y=!y,me(),y&&e.querySelector('[data-create-org-form] input[name="orgName"]')?.focus()}),e.querySelector("[data-create-org-form]")?.addEventListener("submit",async I=>{if(I.preventDefault(),!d.createOrganization||x)return;const B=new FormData(I.currentTarget),N=String(B.get("orgName")??"").trim();if(!N)return;x=!0,A="",me();let re;try{re=await d.createOrganization(N)}catch(be){x=!1,A=be instanceof Error&&be.message.trim()?be.message.trim():"新建机构失败，请稍后重试。",me();return}x=!1,await Ke(re.id)}),e.querySelectorAll('[data-pop-act="go-account"]').forEach(I=>{I.addEventListener("click",()=>{$=!1,y=!1,g=!1,m="account",window.location.hash==="#account"?pe(!0):window.location.hash="#account"})}),e.querySelector('[data-pop-act="logout"]')?.addEventListener("click",()=>{T()})}async function pe(I){if(w||r)return;const B=e.querySelector('[data-role="main-stage"]');if(!I&&B){const re=e.querySelector(".pacom-nav-rail");re&&(re.classList.toggle("is-collapsed",f&&!b.matches),re.classList.toggle("is-mobile-open",g),re.inert=b.matches&&!g);const be=e.querySelector('[data-role="mobile-scrim"]');be&&be.classList.toggle("is-open",g),e.querySelector('[data-role="mobile-menu-btn"]')?.setAttribute("aria-expanded",String(g)),me();return}e.innerHTML=`
      <div class="pacom-app-frame">
        <header class="pacom-mobile-bar">
          <button type="button" class="pacom-mobile-menu-btn" data-role="mobile-menu-btn" aria-controls="pacom-primary-nav" aria-expanded="${g}" aria-label="打开导航菜单">
            ${le("menu",20)}
          </button>
          <h1 class="pacom-mobile-title">${Qn[m]}</h1>
          <span class="pacom-badge pacom-badge--neutral">${wt(p.roleLabel)}</span>
        </header>

        <div class="pacom-mobile-scrim ${g?"is-open":""}" data-role="mobile-scrim"></div>

        <aside id="pacom-primary-nav" class="pacom-nav-rail ${f&&!b.matches?"is-collapsed":""} ${g?"is-mobile-open":""}" aria-label="主导航" ${b.matches&&!g?"inert":""}>
          <div class="pacom-nav-brand">
            <div class="pacom-nav-logo">${Ul}</div>
            <button type="button" class="pacom-collapse-btn" data-role="toggle-sidebar" title="${f?"展开侧栏":"收起侧栏"}" aria-label="${f?"展开侧栏":"收起侧栏"}">
              ${le("panel-left",16)}
            </button>
          </div>

          <button type="button" class="pacom-search-trigger" data-role="open-cmd" title="快速搜索（⌘K）" aria-label="打开全局快速搜索">
            ${le("search",16,"pacom-nav-icon")}
            <span class="pacom-search-trigger-label">搜索</span>
            <kbd class="pacom-kbd">⌘K</kbd>
          </button>

          <nav class="pacom-nav-list" data-role="nav-list">
            ${ue()}
          </nav>

          <div class="pacom-nav-footer">
            <button type="button" class="pacom-org-btn ${m==="account"?"is-active":""}" data-role="org-menu-btn" aria-haspopup="menu" aria-expanded="${$}" aria-label="${wt(ve().name)}，机构与账户" title="${wt(ve().name)} ｜ ${wt(p.displayName)}">
              ${Ie(ve())}
              <span class="pacom-org-name">${wt(ve().name)}</span>
              ${le("chevrons-up-down",14,"pacom-org-arrows")}
            </button>
          </div>
        </aside>

        <div class="pacom-main-stage" data-role="main-stage"></div>
      </div>
    `,e.querySelector('[data-role="toggle-sidebar"]')?.addEventListener("click",()=>{f=!f,$=!1,localStorage.setItem(To,f?"1":"0");const re=e.querySelector(".pacom-nav-rail"),be=e.querySelector('[data-role="toggle-sidebar"]');re&&re.classList.toggle("is-collapsed",f),be&&(be.title=f?"展开侧栏":"收起侧栏",be.setAttribute("aria-label",be.title),be.innerHTML=le("panel-left",16)),me()}),e.querySelector('[data-role="open-cmd"]')?.addEventListener("click",ee),e.querySelector('[data-role="mobile-menu-btn"]')?.addEventListener("click",()=>{g=!g,pe(!1)}),e.querySelector('[data-role="mobile-scrim"]')?.addEventListener("click",()=>{g=!1,$=!1,pe(!1)}),e.querySelector('[data-role="org-menu-btn"]')?.addEventListener("click",re=>{re.stopPropagation(),$=!$,$||(A=""),me()}),Be(),me(),xe();const N=e.querySelector('[data-role="main-stage"]');N&&await V(N)}const ge=I=>{const B=I.target;$&&!B?.closest('[data-role="org-popover"]')&&!B?.closest('[data-role="org-menu-btn"]')&&($=!1,A="",me())},G=I=>{if(w||r)return;const B=(I.metaKey||I.ctrlKey)&&I.key.toLowerCase()==="k";if(document.querySelector("dialog:modal")){B&&I.preventDefault();return}if(B){I.preventDefault(),ie?_():ee();return}I.key==="Escape"&&(ie?(I.preventDefault(),I.stopImmediatePropagation(),_()):$?(I.preventDefault(),I.stopImmediatePropagation(),$=!1,A="",me(),e.querySelector('[data-role="org-menu-btn"]')?.focus()):g&&(I.preventDefault(),I.stopImmediatePropagation(),g=!1,pe(!1),e.querySelector('[data-role="mobile-menu-btn"]')?.focus()))},ze=()=>{if(w||r)return;c(),m=Wn(),$=!1,g=!1,ie=!1,pe(!0),$e()},R=()=>{g=!1,pe(!1)};function q(){r=!0,qe++,oe(),c(),document.removeEventListener("click",ge),document.removeEventListener("keydown",G,!0),b.removeEventListener("change",R),window.removeEventListener("hashchange",ze),nn.get(e)===q&&nn.delete(e)}nn.set(e,q),document.addEventListener("click",ge),document.addEventListener("keydown",G,!0),b.addEventListener("change",R),window.addEventListener("hashchange",ze),await pe(!0),$e()}const ni=`<svg class="logo" role="img" aria-label="PACOM" xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 220 50">
  <defs><style>.st0{fill:#202a44;}</style></defs>
  <path class="st0" d="M45,17C45,7.61,37.39,0,28,0H0l5,10h23c3.87,0,7,3.13,7,7s-3.13,7-7,7H0v26h10v-16h18c9.39,0,17-7.61,17-17Z"/>
  <polygon class="st0" points="32.25 50 43.66 50 59.75 20.75 75.84 50 87.25 50 59.75 0 32.25 50"/>
  <polygon class="st0" points="208.59 0 192.5 29.25 176.41 0 165 0 192.5 50 210 18.18 210 50 220 50 220 0 208.59 0"/>
  <path class="st0" d="M146.75,0c-13.81,0-25,11.19-25,25s11.19,25,25,25,25-11.19,25-25S160.56,0,146.75,0ZM146.75,40c-8.28,0-15-6.72-15-15s6.72-15,15-15,15,6.72,15,15-6.72,15-15,15Z"/>
  <path class="st0" d="M105.25,40c-8.28,0-15-6.72-15-15s6.72-15,15-15c6.06,0,11.44,2.36,14.81,6.01,1.16-3.28,2.94-6.26,5.19-8.82-5.15-4.45-12.21-7.19-20-7.19-13.81,0-25,11.19-25,25s11.19,25,25,25c7.79,0,14.85-2.74,20-7.19-2.25-2.56-4.03-5.54-5.19-8.82-3.37,3.65-8.75,6.01-14.81,6.01Z"/>
</svg>`,oi='<svg viewBox="0 0 24 24" aria-hidden="true"><g transform="translate(0 -1.5)"><path d="M2 8a10.6 10.6 0 0 0 20 0"/><path d="m4 15 1.7-2"/><path d="m20 15-1.7-2"/><path d="m9 18 .7-3.2"/><path d="m15 18-.7-3.2"/></g></svg>',si='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',Vl='<svg class="ic ws-info-icon" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true"><path d="M13 7.5a1 1 0 1 0-2 0 1 1 0 0 0 2 0Z"/><path fill-rule="evenodd" d="M21.75 12a9.75 9.75 0 1 1-19.5 0 9.75 9.75 0 0 1 19.5 0Zm-1.5 0a8.25 8.25 0 1 0-16.5 0 8.25 8.25 0 0 0 16.5 0Zm-9 4.5V11a.75.75 0 0 1 1.5 0v5.5a.75.75 0 0 1-1.5 0Z"/></svg>',li='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',ii='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',rs='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',Hl='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',Wl='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',ri='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/></svg>',ci='<svg class="au-sel-caret" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',di='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',Zl=le("x",16),Gl=le("check",14),_o="".trim(),Kl="北京市:北京市;天津市:天津市;河北省:石家庄市,唐山市,秦皇岛市,邯郸市,邢台市,保定市,张家口市,承德市,沧州市,廊坊市,衡水市;山西省:太原市,大同市,阳泉市,长治市,晋城市,朔州市,晋中市,运城市,忻州市,临汾市,吕梁市;内蒙古自治区:呼和浩特市,包头市,乌海市,赤峰市,通辽市,鄂尔多斯市,呼伦贝尔市,巴彦淖尔市,乌兰察布市,兴安盟,锡林郭勒盟,阿拉善盟;辽宁省:沈阳市,大连市,鞍山市,抚顺市,本溪市,丹东市,锦州市,营口市,阜新市,辽阳市,盘锦市,铁岭市,朝阳市,葫芦岛市;吉林省:长春市,吉林市,四平市,辽源市,通化市,白山市,松原市,白城市,延边朝鲜族自治州;黑龙江省:哈尔滨市,齐齐哈尔市,鸡西市,鹤岗市,双鸭山市,大庆市,伊春市,佳木斯市,七台河市,牡丹江市,黑河市,绥化市,大兴安岭地区;上海市:上海市;江苏省:南京市,无锡市,徐州市,常州市,苏州市,南通市,连云港市,淮安市,盐城市,扬州市,镇江市,泰州市,宿迁市;浙江省:杭州市,宁波市,温州市,嘉兴市,湖州市,绍兴市,金华市,衢州市,舟山市,台州市,丽水市;安徽省:合肥市,芜湖市,蚌埠市,淮南市,马鞍山市,淮北市,铜陵市,安庆市,黄山市,滁州市,阜阳市,宿州市,六安市,亳州市,池州市,宣城市;福建省:福州市,厦门市,莆田市,三明市,泉州市,漳州市,南平市,龙岩市,宁德市;江西省:南昌市,景德镇市,萍乡市,九江市,新余市,鹰潭市,赣州市,吉安市,宜春市,抚州市,上饶市;山东省:济南市,青岛市,淄博市,枣庄市,东营市,烟台市,潍坊市,济宁市,泰安市,威海市,日照市,临沂市,德州市,聊城市,滨州市,菏泽市;河南省:郑州市,开封市,洛阳市,平顶山市,安阳市,鹤壁市,新乡市,焦作市,濮阳市,许昌市,漯河市,三门峡市,南阳市,商丘市,信阳市,周口市,驻马店市,济源市;湖北省:武汉市,黄石市,十堰市,宜昌市,襄阳市,鄂州市,荆门市,孝感市,荆州市,黄冈市,咸宁市,随州市,恩施土家族苗族自治州,仙桃市,潜江市,天门市,神农架林区;湖南省:长沙市,株洲市,湘潭市,衡阳市,邵阳市,岳阳市,常德市,张家界市,益阳市,郴州市,永州市,怀化市,娄底市,湘西土家族苗族自治州;广东省:广州市,韶关市,深圳市,珠海市,汕头市,佛山市,江门市,湛江市,茂名市,肇庆市,惠州市,梅州市,汕尾市,河源市,阳江市,清远市,东莞市,中山市,潮州市,揭阳市,云浮市;广西壮族自治区:南宁市,柳州市,桂林市,梧州市,北海市,防城港市,钦州市,贵港市,玉林市,百色市,贺州市,河池市,来宾市,崇左市;海南省:海口市,三亚市,三沙市,儋州市,五指山市,琼海市,文昌市,万宁市,东方市,定安县,屯昌县,澄迈县,临高县,白沙黎族自治县,昌江黎族自治县,乐东黎族自治县,陵水黎族自治县,保亭黎族苗族自治县,琼中黎族苗族自治县;重庆市:重庆市;四川省:成都市,自贡市,攀枝花市,泸州市,德阳市,绵阳市,广元市,遂宁市,内江市,乐山市,南充市,眉山市,宜宾市,广安市,达州市,雅安市,巴中市,资阳市,阿坝藏族羌族自治州,甘孜藏族自治州,凉山彝族自治州;贵州省:贵阳市,六盘水市,遵义市,安顺市,毕节市,铜仁市,黔西南布依族苗族自治州,黔东南苗族侗族自治州,黔南布依族苗族自治州;云南省:昆明市,曲靖市,玉溪市,保山市,昭通市,丽江市,普洱市,临沧市,楚雄彝族自治州,红河哈尼族彝族自治州,文山壮族苗族自治州,西双版纳傣族自治州,大理白族自治州,德宏傣族景颇族自治州,怒江傈僳族自治州,迪庆藏族自治州;西藏自治区:拉萨市,日喀则市,昌都市,林芝市,山南市,那曲市,阿里地区;陕西省:西安市,铜川市,宝鸡市,咸阳市,渭南市,延安市,汉中市,榆林市,安康市,商洛市;甘肃省:兰州市,嘉峪关市,金昌市,白银市,天水市,武威市,张掖市,平凉市,酒泉市,庆阳市,定西市,陇南市,临夏回族自治州,甘南藏族自治州;青海省:西宁市,海东市,海北藏族自治州,黄南藏族自治州,海南藏族自治州,果洛藏族自治州,玉树藏族自治州,海西蒙古族自治州;宁夏回族自治区:银川市,石嘴山市,吴忠市,固原市,中卫市;新疆维吾尔自治区:乌鲁木齐市,克拉玛依市,吐鲁番市,哈密市,昌吉回族自治州,博尔塔拉蒙古自治州,巴音郭楞蒙古自治州,阿克苏地区,克孜勒苏柯尔克孜自治州,喀什地区,和田地区,伊犁哈萨克自治州,塔城地区,阿勒泰地区,石河子市,阿拉尔市,图木舒克市,五家渠市,北屯市,铁门关市,双河市,可克达拉市,昆玉市,胡杨河市,新星市,白杨市;台湾省:台北市,新北市,桃园市,台中市,台南市,高雄市,基隆市,新竹市,嘉义市,新竹县,苗栗县,彰化县,南投县,云林县,嘉义县,屏东县,宜兰县,花莲县,台东县,澎湖县;香港特别行政区:香港特别行政区;澳门特别行政区:澳门特别行政区",Yl=Kl.split(";").map(e=>{const[t="",n=""]=e.split(":");return[t,n.split(",")]});function pi(e){return Yl.find(([t])=>t===e)?.[1]??[]}const Xl=[["+852",8],["+853",8],["+65",8],["+886",9],["+44",10]];function Jl(e){return Array.from(String(e??"")).length}function Ha(e){return String(e||"").replace(/[\uFF01-\uFF5E]/g,t=>String.fromCharCode(t.charCodeAt(0)-65248)).replace(/\u3000/g," ").trim()}function cs(e){const t=Ha(e);if(t.length>254||/\s/.test(t))return!1;const n=t.split("@");if(n.length!==2)return!1;const[o,l]=n;if(!o||!l||o.length>64||!l.includes("."))return!1;const d=/^[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+(?:\.[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+)*$/u.test(o),c=l.split(".").every(p=>/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(p));return d&&c}function oo(e){const t=Ha(e);if(!t)return"";if(t.includes("@"))return cs(t)?"email":"bad";const n=t.replace(/[\s\-()]/g,"");if(/^1[3-9]\d{9}$/.test(n))return"cn";if(!/^\+[1-9]\d{7,14}$/.test(n)||n.startsWith("+1")&&!/^\+1\d{10}$/.test(n)||n.startsWith("+86")&&!/^\+861[3-9]\d{9}$/.test(n))return"bad";const o=Xl.find(([l])=>n.startsWith(l));return o&&n.length-o[0].length!==o[1]?"bad":"phone"}function ui(e){const t=Ha(e);if(!t)return"请输入有效的手机号码";const n=oo(t);if(n==="cn"||n==="phone")return"";const o=t.replace(/[\s\-()]/g,"");return/^\d{8,10}$/.test(o)?"非中国大陆号码请包含国家或地区区号，如 +852 9123 4567。":"请输入有效的手机号码"}function mi(e){const t=Ha(e);if(!t)return"请输入电子邮箱或手机号码";const n=oo(t);if(n==="email"||n==="cn"||n==="phone")return"";if(t.includes("@"))return"请输入有效的电子邮箱";const o=t.replace(/[\s\-()]/g,"");return/^\d{8,10}$/.test(o)?"非中国大陆号码请包含国家或地区区号，如 +852 9123 4567。":"请输入有效的电子邮箱或手机号码"}function fi(e){const t=Ha(e);if(!t)return"";if(t.includes("@"))return cs(t)?t.replace(/^([^@])[^@]*(@.+)$/,"$1•••$2"):"••••";const n=t.replace(/[\s\-()]/g,""),o=/^(?:(\+86|0086))?(1\d{10})$/.exec(n);return o?`${o[1]?"+86 ":""}${o[2].slice(0,3)} •••• ${o[2].slice(-4)}`:oo(t)==="phone"?`${n.slice(0,4)} •••• ${n.slice(-4)}`:"••••"}function gi(e){return e.replace(/\D/g,"").slice(0,9).replace(/(\d{3})(?=\d)/g,"$1 ")}function vi(e){const t=Ha(e),n=t.replace(/[\s-]/g,"");return/^1[3-9]\d{9}$/.test(n)?`${n.slice(0,3)} ${n.slice(3,7)} ${n.slice(7)}`:t}const bi=["至少 8 个字符","至少一个字母（a-z 或 A-Z）","至少一个数字（0-9）","至少一个符号，如 ! @ # $ %"],Ql="!@#$%^&*()_-+={}[]|\\:;\"'<>,.?/~`";function hi(e){if(!e)return"请设置密码";const t=Jl(e);if(t<8)return"密码至少需要 8 个字符";if(t>64)return"密码不能超过 64 个字符";const n=e.normalize("NFKC"),o=/[A-Za-z]/.test(n),l=/[0-9]/.test(n),d=Array.from(e).some(c=>Ql.includes(c));return!o||!l||!d?"密码需要包含字母、数字和英文符号":""}function yi(){return`
    <footer class="au-foot" aria-label="版权、法律与联系信息">
      <span class="au-copyright">© 2026 广州天环智能技术有限公司</span>
      <div class="au-foot-links">
        ${_o?`<a href="${a(_o)}" target="_blank" rel="noopener noreferrer">隐私和法律</a>`:""}
        <button type="button" data-act="open-contact">联系我们</button>
      </div>
    </footer>
  `}function $i(e){return`
    <div class="au-account-scrim" data-role="modal-scrim">
      <section class="au-account-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
        <div class="dh">
          <h2 id="au-dlg-title">联系我们</h2>
          <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Zl}</button>
        </div>
        <div class="db">
          <p class="au-dlead">如需账户协助、机构开通或现场部署技术支持，请通过官方支持邮箱联系 PACOM 团队。</p>
          <div class="au-contact-card">
            <div class="au-contact-main">
              <span class="au-contact-icon" aria-hidden="true">${Hl}</span>
              <div class="au-contact-meta">
                <span class="au-contact-label">支持邮箱</span>
                <span class="au-contact-value">support@pacom.cn</span>
              </div>
            </div>
            <button type="button" class="au-copy-btn " data-act="copy-support" aria-label="复制支持邮箱">
              ${`${rs}<span>复制</span>`}
            </button>
          </div>
          <p class="au-contact-note">工作日 09:00–18:00 响应</p>
        </div>
        <div class="df">
          <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">关闭</button>
          <a class="au-dlg-btn au-dlg-btn--primary" href="mailto:support@pacom.cn">${Wl}<span>发送邮件</span></a>
        </div>
      </section>
    </div>
  `}function wi(e,t,n){const o=n.length>1?n.map(l=>`<span class="au-info-l au-info-li">${a(l)}</span>`).join(""):a(n[0]??"");return`
    <span class="au-field-info-wrap">
      <button type="button" class="au-field-info-trigger" data-info-trigger="${a(e)}" aria-label="${a(t)}" aria-expanded="false" aria-haspopup="dialog" aria-controls="${a(e)}">
        ${Vl}
      </button>
      <span id="${a(e)}" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="${a(t)}" hidden>
        <span class="ws-info-text">${o}</span>
      </span>
    </span>
  `}function xi(){let e=null,t=null,n=null,o=null;function l(){if(!e||!t||t.hidden)return;if(!document.contains(e)){c(!1);return}const g=e.getBoundingClientRect(),$=t.getBoundingClientRect(),y=12,A=4;let x="top",w=g.top-$.height-A;w<y&&(x="bottom",w=g.bottom+A);let r=g.left+g.width/2-$.width/2;r=Math.max(y,Math.min(r,window.innerWidth-$.width-y)),t.dataset.side=x,t.style.top=`${Math.round(w)}px`,t.style.left=`${Math.round(r)}px`}function d(){t&&(n&&document.contains(n)?o&&o.parentNode===n?n.insertBefore(t,o):n.appendChild(t):t.parentNode===document.body&&t.remove(),n=null,o=null)}function c(g=!1){const $=e;e&&e.setAttribute("aria-expanded","false"),t&&(t.hidden=!0,d()),e=null,t=null,g&&$&&document.contains($)&&$.focus({preventScroll:!0})}function p(g){const $=g.dataset.infoTrigger;if(!$)return;const y=document.getElementById($);if(y){if(e===g&&!y.hidden){c(!1);return}c(!1),e=g,t=y,n=y.parentNode,o=y.nextSibling,y.parentNode!==document.body&&document.body.appendChild(y),g.setAttribute("aria-expanded","true"),y.hidden=!1,l()}}function m(g){if(!t||t.hidden)return;const $=g.target;$&&(t.contains($)||e?.contains($))||c(!1)}function f(g){g.key==="Escape"&&t&&!t.hidden&&(g.preventDefault(),g.stopPropagation(),c(!0))}function b(){l()}return document.addEventListener("pointerdown",m,!0),document.addEventListener("keydown",f,!0),window.addEventListener("resize",b),window.addEventListener("scroll",b,!0),{bind(g){g.querySelectorAll("[data-info-trigger]").forEach($=>{$.dataset.infoBound!=="1"&&($.dataset.infoBound="1",$.addEventListener("click",y=>{y.preventDefault(),p($)}))})},close:c,isOpen:()=>!!(t&&!t.hidden),destroy(){c(!1),document.removeEventListener("pointerdown",m,!0),document.removeEventListener("keydown",f,!0),window.removeEventListener("resize",b),window.removeEventListener("scroll",b,!0)}}}function Si(e){e.querySelectorAll("[data-space-resize]").forEach(t=>{t.dataset.resizeBound!=="1"&&(t.dataset.resizeBound="1",t.addEventListener("pointerdown",n=>{if(t.disabled)return;const o=t.dataset.spaceResize,l=o?document.getElementById(o):null;if(!(l instanceof HTMLTextAreaElement)||l.disabled)return;n.preventDefault();const d=n.clientY,c=l.getBoundingClientRect().height,p=parseFloat(getComputedStyle(l).minHeight)||72;try{t.setPointerCapture(n.pointerId)}catch{}const m=b=>{l.style.height=`${Math.max(p,Math.round(c+b.clientY-d))}px`},f=()=>{t.removeEventListener("pointermove",m),t.removeEventListener("pointerup",f),t.removeEventListener("pointercancel",f)};t.addEventListener("pointermove",m),t.addEventListener("pointerup",f),t.addEventListener("pointercancel",f)}),t.addEventListener("keydown",n=>{if(t.disabled||n.key!=="ArrowUp"&&n.key!=="ArrowDown")return;const o=t.dataset.spaceResize,l=o?document.getElementById(o):null;if(!(l instanceof HTMLTextAreaElement)||l.disabled)return;n.preventDefault();const d=parseFloat(getComputedStyle(l).minHeight)||72,c=Math.max(d,Math.round(l.getBoundingClientRect().height+(n.key==="ArrowDown"?16:-16)));l.style.height=`${c}px`}))})}function Ii(e){const t=e.querySelector(".au-split"),n=e.querySelector(".au-left");if(!t||!n)return()=>{};const o=()=>{const c=n.scrollHeight-n.clientHeight-n.scrollTop;t.classList.toggle("has-scroll-more",c>6)};n.addEventListener("scroll",o,{passive:!0}),window.addEventListener("resize",o);const l=typeof ResizeObserver<"u"?new ResizeObserver(o):null;if(l){l.observe(n);const c=n.querySelector(".au-center");c&&l.observe(c)}o();const d=window.requestAnimationFrame(o);return()=>{window.cancelAnimationFrame(d),n.removeEventListener("scroll",o),window.removeEventListener("resize",o),l?.disconnect()}}function ki(e,t="support@pacom.cn"){const n=e.querySelector('[data-act="copy-support"]');if(!n)return()=>{};let o=null;const l=()=>{navigator.clipboard?.writeText&&navigator.clipboard.writeText(t).catch(()=>{}),n.classList.add("is-copied"),n.innerHTML=`${Gl}<span>已复制</span>`,o!==null&&window.clearTimeout(o),o=window.setTimeout(()=>{o=null,document.contains(n)&&(n.classList.remove("is-copied"),n.innerHTML=`${rs}<span>复制</span>`)},1800)};return n.addEventListener("click",l),()=>{n.removeEventListener("click",l),o!==null&&(window.clearTimeout(o),o=null)}}function ji(e){if(!e)return()=>{};const t='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',n=o=>{if(o.key!=="Tab")return;const l=Array.from(e.querySelectorAll(t)).filter(m=>!m.closest("[hidden]")&&m.offsetParent!==null);if(l.length===0){o.preventDefault(),e.focus();return}const d=l[0],c=l[l.length-1],p=document.activeElement;o.shiftKey?(!p||p===d||!e.contains(p))&&(o.preventDefault(),c.focus()):(!p||p===c||!e.contains(p))&&(o.preventDefault(),d.focus())};return e.addEventListener("keydown",n),()=>{e.removeEventListener("keydown",n)}}export{li as A,ri as B,Zl as C,_o as D,oi as E,ai as F,le as G,ii as I,di as L,Yl as O,ni as P,ki as a,Ii as b,xi as c,si as d,a as e,hi as f,oo as g,ui as h,$i as i,wi as j,bi as k,gi as l,fi as m,Ha as n,Gl as o,rs as p,vi as q,yi as r,cs as s,ji as t,Jl as u,mi as v,pi as w,ci as x,Si as y,ti as z};
