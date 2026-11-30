import{e as fo,R as fn,n as ga,d as Ca,h as bs,B as Lt,f as hs,M as Za,z as ys,a as Hn}from"./contracts-C5-AyxBQ.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))o(l);new MutationObserver(l=>{for(const d of l)if(d.type==="childList")for(const r of d.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&o(r)}).observe(document,{childList:!0,subtree:!0});function n(l){const d={};return l.integrity&&(d.integrity=l.integrity),l.referrerPolicy&&(d.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?d.credentials="include":l.crossOrigin==="anonymous"?d.credentials="omit":d.credentials="same-origin",d}function o(l){if(l.ep)return;l.ep=!0;const d=n(l);fetch(l.href,d)}})();function na(e){const t=typeof e=="object"&&e!==null&&"status"in e?e.status:void 0,n=typeof e=="object"&&e!==null&&"code"in e?String(e.code??""):"",o=e instanceof Error?e.message:String(e),l=o.replace(/^\s*(?:400|401|403|404|409|500)\s+[A-Z_]+:\s*/i,"").trim()||o;return typeof t=="number"?{status:t===403?"forbidden":"error",detail:l}:{status:n.toUpperCase()==="FORBIDDEN"||/^403\b|\bFORBIDDEN\b|无权/i.test(o)?"forbidden":"error",detail:l}}function Rn(e,t,n){const o=n.allowedZoneIds?.length?new Set(n.allowedZoneIds):null;return e.filter(l=>!(l.floorId!==t||o&&(!l.logicalZoneId||!o.has(l.logicalZoneId))))}function Ht(e,t){const n=e.projects.filter(h=>t.allowedProjectIds.includes(h.id)),o=new Set(n.map(h=>h.id)),l=e.buildings.filter(h=>o.has(h.projectId)&&t.allowedBuildingIds.includes(h.id)),d=new Set(l.map(h=>h.id)),r=e.floors.filter(h=>d.has(h.buildingId)&&t.allowedFloorIds.includes(h.id)),u=new Set(r.map(h=>h.id)),m=e.zones.filter(h=>u.has(h.floorId)&&(!t.allowedZoneIds?.length||t.allowedZoneIds.includes(h.id)));return{projects:n,buildings:l,floors:r,zones:m}}const $s={"building-2":'<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>',"chart-column":'<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',"triangle-alert":'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',sparkles:'<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/>',"settings-2":'<path d="M20 7h-9"/><path d="M14 17H5"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/>',network:'<rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',"chevrons-up-down":'<path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',"chevron-left":'<path d="m15 18-6-6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',plus:'<path d="M5 12h14"/><path d="M12 5v14"/>',minus:'<path d="M5 12h14"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',"refresh-cw":'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',"arrow-left":'<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',star:'<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',check:'<path d="M20 6 9 17l-5-5"/>',menu:'<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',settings:'<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',"log-out":'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>',"panel-left":'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/>',"layout-dashboard":'<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',layers:'<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',"map-pin":'<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',list:'<path d="M3 12h.01"/><path d="M3 18h.01"/><path d="M3 6h.01"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M8 6h13"/>',"folder-kanban":'<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/><path d="M8 10v4"/><path d="M12 10v2"/><path d="M16 10v6"/>',waypoints:'<circle cx="12" cy="4.5" r="2.5"/><path d="m10.2 6.3-3.9 3.9"/><circle cx="4.5" cy="12" r="2.5"/><path d="M7 12h10"/><circle cx="19.5" cy="12" r="2.5"/><path d="m13.8 17.7 3.9-3.9"/><circle cx="12" cy="19.5" r="2.5"/>',plug:'<path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/>',calendar:'<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',zap:'<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',"shield-check":'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',"key-round":'<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',"more-horizontal":'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',pencil:'<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',"trash-2":'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>',upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',"clipboard-check":'<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>'};function ws(e){return e>=20?"1.5":e>=16?"1.75":e>=14?"2":"2.25"}function oe(e,t=16,n=""){const o=ws(t);return`<svg${n?` class="${n}"`:""} width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${o}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;">${$s[e]}</svg>`}const Jn="pacom.web.spaceScope.v1";function xs(){try{if(typeof sessionStorage<"u"){const e=sessionStorage.getItem(Jn);if(e){const t=JSON.parse(e);if(t&&typeof t=="object"&&"level"in t)return t}}}catch{}return{level:"all-projects"}}let Ka=xs();function qa(){return Ka}function Ya(e){Ka=e;try{typeof sessionStorage<"u"&&sessionStorage.setItem(Jn,JSON.stringify(e))}catch{}return Ka}function Ss(){Ka={level:"all-projects"};try{typeof sessionStorage<"u"&&sessionStorage.removeItem(Jn)}catch{}}function bt(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function go(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面"))return 999;const n=t.match(/(-?\d+)/);if(!n)return 0;const o=Number(n[1]);return t.startsWith("B")?-Math.abs(o):o}function Is(e){if(e==="all")return{level:"all-projects"};const t=e.split(":");return t[0]==="project"&&t[1]?{level:"project",projectId:t[1]}:t[0]==="building"&&t[1]&&t[2]?{level:"building",projectId:t[1],buildingId:t[2]}:t[0]==="floor"&&t[1]&&t[2]&&t[3]?{level:"floor",projectId:t[1],buildingId:t[2],floorId:t[3]}:{level:"all-projects"}}function ks(e,t,n){return n==="project"?e.level==="all-projects"?{level:"project",projectId:t.projects[0]?.id??""}:{level:"project",projectId:e.projectId}:n==="building"&&e.level==="floor"?{level:"building",projectId:e.projectId,buildingId:e.buildingId}:e}function sa(e){const{session:t,isOpen:n,searchKeyword:o}=e,l=Ht(e.tree,t.scope),d=e.placement==="content",r=d?"":'<span class="pacom-title-slash" aria-hidden="true">/</span>';if(l.projects.length===0)return`${r}<div class="pacom-path-wrap"><span class="pacom-path-trigger is-static"><span class="pacom-path-muted">暂无项目</span></span></div>`;const u=e.maxGranularity??"floor",m=new Set(e.alarmFloorIds),h=t.scope.allowedZoneIds?.length?t.scope.allowedZoneIds:null,b=F=>t.scope.allowedFloorIds.includes(F),v=l.floors.filter(F=>b(F.id)),w=h||l.projects.length<=1&&l.buildings.length<=1&&v.length<=1?"floors-only":l.projects.length>1?"multi-project":l.buildings.length>1?"single-project-multi-building":"single-building",f=w==="multi-project"&&u!=="project",L=l.projects.length>0,A=w!=="floors-only"&&u!=="project",$=u==="project"&&l.projects.length<=1||w==="floors-only"&&v.length===0,c=ks(e.scope??Ka,l,u),K=c.level==="all-projects"?null:l.projects.find(F=>F.id===c.projectId)??l.projects[0],ee=c.level==="building"||c.level==="floor"?l.buildings.find(F=>F.id===c.buildingId):null,E=c.level==="floor"?l.floors.find(F=>F.id===c.floorId):null,j=[];if(c.level==="all-projects")j.push(`全部项目（${l.projects.length}）`);else if(c.level==="project")j.push(bt(K?.name??"请选择项目"));else if(c.level==="building")K&&j.push(`<span class="pacom-path-muted">${bt(K.name)}</span>`),j.push(bt(ee?.name??"请选择楼宇"));else{K&&w!=="floors-only"&&j.push(`<span class="pacom-path-muted">${bt(K.name)}</span>`),ee&&A&&j.push(`<span class="pacom-path-muted">${bt(ee.name)}</span>`);const F=!A&&ee?`${ee.name} ${E?.name??"请选择楼层"}`:E?.name??"请选择楼层";j.push(bt(F))}const ne='<span class="pacom-path-muted" style="margin:0 3px;">｜</span>',ue=[K?.name,ee?.name,E?.name].filter(Boolean).join(" / ")||"全部项目",Ee=$?`<span class="pacom-path-trigger is-static">${j.join(ne)}</span>`:`<button type="button" class="pacom-path-trigger" data-global-space-toggle="1" aria-expanded="${n}" aria-haspopup="dialog" aria-label="查看范围，${bt(ue)}" title="${bt(ue)}">
        <span>${j.join(ne)}</span>
        <span style="display:inline-flex; color:var(--pacom-text-secondary);">${oe("chevron-down",d?16:12)}</span>
      </button>`;if(!n||$)return`${r}<div class="pacom-path-wrap">${Ee}</div>`;const le=o.trim().toLowerCase(),Le=c.level==="all-projects"?l.projects[0]?.id??"":c.projectId,ye=c.level==="building"||c.level==="floor"?c.buildingId:l.buildings.find(F=>F.projectId===Le)?.id??"",Ie=F=>l.projects.find(_=>_.id===F)?.name??"",xe=F=>{const _=l.buildings.find(pe=>pe.id===F);return _?`${Ie(_.projectId)} / ${_.name}`:""},Ae=l.projects.filter(F=>!le||F.name.toLowerCase().includes(le)),ke=l.buildings.filter(F=>le?xe(F.id).toLowerCase().includes(le):F.projectId===Le),V=l.floors.filter(F=>le?`${xe(F.buildingId)} / ${F.name}`.toLowerCase().includes(le):F.buildingId===ye).sort((F,_)=>go(_.name)-go(F.name)),Y=u==="project"||l.projects.length>1,Q=u!=="project"&&L,T=u==="floor";return`
    ${r}
    <div class="pacom-path-wrap" data-role="global-space-wrap">
      ${Ee}
      <div class="pacom-space-popover pacom-path-popover" role="dialog" aria-label="全局空间切换" data-role="global-space-pop">
        <div class="pacom-space-pop-head">
          ${oe("search",14)}
          <input type="text" name="globalSpaceSearch" data-global-space-search placeholder="检索园区、楼宇或楼层…" value="${bt(o)}" aria-label="检索空间" />
          <button type="button" class="pacom-drawer-close" style="width:24px; height:24px;" data-global-space-toggle="1" aria-label="关闭">${oe("x",14)}</button>
        </div>
        <div class="pacom-space-pop-cols">
          ${Y?`
              <div class="pacom-space-pop-col">
                <div class="pacom-space-pop-label">项目 / 园区</div>
                ${f?`<button type="button" class="pacom-space-pop-item ${c.level==="all-projects"?"is-active":""}" data-global-space-pick="all">
                        <span>全部项目（${l.projects.length}）</span>
                        ${c.level==="all-projects"?oe("check",14):""}
                      </button>`:""}
                ${Ae.map(F=>{const _=c.level==="project"&&c.projectId===F.id;return`<button type="button" class="pacom-space-pop-item ${_?"is-active":""}" data-global-space-pick="project:${bt(F.id)}">
                      <span>${bt(F.name)}</span>
                      ${_?oe("check",14):oe("chevron-right",12)}
                    </button>`}).join("")}
              </div>`:""}
          ${Q?`
              <div class="pacom-space-pop-col">
                <div class="pacom-space-pop-label">${bt(l.projects.find(F=>F.id===Le)?.name??"园区")} ｜ 楼宇</div>
                <button type="button" class="pacom-space-pop-item ${c.level==="project"?"is-active":""}" data-global-space-pick="project:${bt(Le)}">
                  <span>整个项目</span>
                  ${c.level==="project"?oe("check",14):""}
                </button>
                ${ke.map(F=>{const _=c.level==="building"&&c.buildingId===F.id;return`<button type="button" class="pacom-space-pop-item ${_?"is-active":""}" data-global-space-pick="building:${bt(F.projectId)}:${bt(F.id)}">
                      <span style="display:inline-flex; align-items:center; gap:6px;">
                        <span>${bt(le?xe(F.id):F.name)}</span>
                        ${v.some(pe=>pe.buildingId===F.id&&m.has(pe.id))?'<span class="pacom-elev-dot"></span>':""}
                      </span>
                      ${_?oe("check",14):oe("chevron-right",12)}
                    </button>`}).join("")}
              </div>`:""}
          ${T?`
              <div class="pacom-space-pop-col">
                <div class="pacom-space-pop-label">${bt(l.buildings.find(F=>F.id===ye)?.name??"楼宇")} ｜ 楼层</div>
                ${A&&ye?`<button type="button" class="pacom-space-pop-item ${c.level==="building"&&c.buildingId===ye?"is-active":""}" data-global-space-pick="building:${bt(Le)}:${bt(ye)}">
                        <span>整栋</span>
                        ${c.level==="building"&&c.buildingId===ye?oe("check",14):""}
                      </button>`:""}
                ${V.map(F=>{const _=b(F.id),pe=c.level==="floor"&&c.floorId===F.id,Se=m.has(F.id);return`<button type="button" class="pacom-space-pop-item ${pe?"is-active":""}" ${_?"":"disabled"} aria-current="${pe}" data-global-space-pick="floor:${bt(l.buildings.find(Oe=>Oe.id===F.buildingId)?.projectId)}:${bt(F.buildingId)}:${bt(F.id)}">
                      <span style="display:inline-flex; align-items:center; gap:6px;">
                        <span>${bt(le?`${xe(F.buildingId)} / ${F.name}`:F.name)}</span>
                        ${Se?'<span class="pacom-elev-dot"></span>':""}
                      </span>
                      <span class="pacom-row-sub" style="font-size:11px;">${pe?oe("check",14):_?F.plan?"2D":"待部署":"未授权"}</span>
                    </button>`}).join("")}
              </div>`:""}
        </div>
      </div>
    </div>
  `}function Da(e,t){e.querySelectorAll("[data-global-space-toggle]").forEach(l=>{l.addEventListener("click",d=>{d.stopPropagation(),t.onToggle()})});const n=e.querySelector("[data-global-space-search]"),o=e.querySelector('[data-role="global-space-pop"]');o?.addEventListener("keydown",l=>{if(l.key==="Escape"){l.preventDefault(),l.stopPropagation(),t.onToggle(),e.querySelector("button.pacom-path-trigger")?.focus({preventScroll:!0});return}if(!["ArrowDown","ArrowUp","Home","End"].includes(l.key)||l.target===n&&(l.key==="Home"||l.key==="End"))return;const d=Array.from(o.querySelectorAll("[data-global-space-pick]:not(:disabled)"));if(!d.length)return;l.preventDefault();const r=d.indexOf(document.activeElement);let u=Math.min(r+1,d.length-1);l.key==="ArrowUp"&&(u=r<0?d.length-1:Math.max(0,r-1)),l.key==="Home"&&(u=0),l.key==="End"&&(u=d.length-1),d[u]?.focus()}),n?.addEventListener("input",l=>{t.onSearch(l.currentTarget.value)}),e.querySelectorAll("[data-global-space-pick]").forEach(l=>{l.addEventListener("click",d=>{d.stopPropagation();const r=l.dataset.globalSpacePick;if(!r)return;const u=Ya(Is(r));t.onPick(u)})})}const Pn=["org_admin","project_admin","operator","space_user"],js=[{module:"首页与设备控制",org_admin:{text:"机构全范围读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"授权范围读写",tone:"online"},space_user:{text:"授权空间可控",tone:"online"}},{module:"数据分析与报表导出",org_admin:{text:"查看与导出",tone:"online"},project_admin:{text:"查看与导出",tone:"online"},operator:{text:"查看与导出",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"告警工单与运维工单",org_admin:{text:"处置与派单",tone:"online"},project_admin:{text:"处置与派单",tone:"online"},operator:{text:"处置与派单",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"场景与快捷场景",org_admin:{text:"编排与执行",tone:"online"},project_admin:{text:"编排与执行",tone:"online"},operator:{text:"执行与编排",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"运行设置（日历/能耗/保护）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"系统部署（项目/设备/拓扑）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"成员管理与限时提权审批",org_admin:{text:"机构级管理与审批",tone:"accent"},project_admin:{text:"项目内管理与审批",tone:"accent"},operator:{text:"仅查看本人提权",tone:"neutral"},space_user:{text:"不可见",tone:"neutral"}},{module:"安全与操作审计日志（SR 6.1）",org_admin:{text:"只读查阅（防篡改）",tone:"accent"},project_admin:{text:"只读查阅（防篡改）",tone:"accent"},operator:{text:"无权访问",tone:"neutral"},space_user:{text:"无权访问",tone:"neutral"}}];function Te(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function Tn(e){return e?e.slice(0,16).replace("T"," "):"—"}function gn(e){return e==="deployment"?"系统部署":"运行设置"}async function Es(e,t,n,o,l){const d=n.scope.canManageMembers,r=n.scope.canGrantOverride,u=n.scope.canViewAuditLogs,m=r||n.role==="operator",h=n.role!=="space_user";let b="profile";const v=t.mode==="live";let w=[],f=[],L=[],A={state:"loaded"},$={state:"loaded"},c={state:"loaded"};function K(B,R){const{status:O,detail:re}=na(B);return O==="forbidden"?{state:"forbidden",message:`无权查看${R}（403）`}:{state:"error",message:`${R}加载失败：${re}`}}let ee="",E="all",j="all",ne="all",ue=!1,Ee=!1,le="",Le=n.displayName,ye=n.role==="org_admin"?"机构负责人":n.role==="project_admin"?"项目负责人":n.role==="operator"?"运行值守工程师":"园区空间用户",Ie=v?"":"138-0013-8072",xe="",Ae="";const ke={profile:{label:"个人资料",icon:"user",subtitle:"管理个人联系信息、查看当前角色与空间授权范围，以及本人正在生效的临时提权。"},members:{label:"成员管理",icon:"users",subtitle:"严格落实唯一账号与独立认证（SR 1.1），按 4 级角色与空间范围维护机构成员。"},roles:{label:"角色权限",icon:"shield-check",subtitle:"遵循 IEC 62443-3-3 与等保 2.0 最小权限原则，写权限与读权限严格隔离。"},overrides:{label:"限时提权",icon:"key-round",subtitle:"按 IEC 62443-3-3 SR 2.1 RE 3 为运营人员授予限时修改权，必须记录审批人与事由，到期自动收回。"},audit:{label:"审计日志",icon:"file-text",subtitle:"按 SR 6.1 仅授权管理员只读访问，防篡改记录所有登录、控制、配置变更与越权拦截事件。"}};async function V(B){const[R,O,re,ze]=await Promise.allSettled([B?t.getSession():Promise.resolve(null),h?t.listOrgMembers():Promise.resolve([]),m?t.listOverrides():Promise.resolve([]),u?t.listAuditLogs():Promise.resolve([])]);O.status==="fulfilled"?(w=O.value,A={state:"loaded"}):(w=[],A=K(O.reason,"成员列表")),re.status==="fulfilled"?(f=re.value,$={state:"loaded"}):(f=[],$=K(re.reason,"限时提权记录")),ze.status==="fulfilled"?(L=ze.value,c={state:"loaded"}):(L=[],c=K(ze.reason,"审计日志")),B&&R.status==="fulfilled"&&R.value&&(n=R.value,o(R.value))}async function Y(){await V(!0),W()}await V(!1);function Q(){const B=["profile"];return h&&B.push("members","roles"),m&&B.push("overrides"),u&&B.push("audit"),`
      <aside class="pacom-unified-rail" aria-label="机构与账户菜单">
        <div class="pacom-unified-group">
          ${B.map(R=>{const O=ke[R],re=R==="overrides"?f.filter(ze=>ze.status==="active").length:0;return`
                <button type="button" class="pacom-unified-item" aria-current="${b===R}" data-anav="${R}">
                  ${oe(O.icon,16)}
                  <span>${O.label}</span>
                  ${re>0?`<span class="pacom-badge pacom-badge--accent" style="margin-left:auto;">${re}</span>`:""}
                </button>`}).join("")}
        </div>
      </aside>
    `}function T(){return b==="members"&&d?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-invite="1">+ 邀请成员</button>':b==="overrides"&&r?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-grant="1">+ 授予限时提权</button>':b==="audit"?'<span class="pacom-badge pacom-badge--neutral">只读防篡改 ｜ SR 6.1</span>':""}function F(){const B=n.scope.activeOverrides.filter(O=>O.status==="active"),R=n.scope.allowedZoneIds?.length?`授权 ${n.scope.allowedFloorIds.length} 个楼层 ｜ ${n.scope.allowedZoneIds.length} 个指定功能区`:`授权 ${n.scope.allowedProjectIds.length} 个项目 ｜ ${n.scope.allowedBuildingIds.length} 栋楼宇 ｜ ${n.scope.allowedFloorIds.length} 个楼层`;return`
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">个人资料与联系方式</h2>
          <span class="pacom-badge pacom-badge--accent">${Te(n.roleLabel)}</span>
        </div>
        ${v?`<div class="pacom-settings-card" data-role="profile-readonly">
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">唯一身份与账号编号</span>
                    <span class="pacom-setting-desc">账号编号：${Te(n.userId)}（独立实名账号，禁止共用）</span>
                  </div>
                  <div class="pacom-setting-control">
                    <span style="font-weight:500;">${Te(n.displayName)}</span>
                  </div>
                </div>
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">所属机构与资料维护</span>
                    <span class="pacom-setting-desc">个人联系信息由所属机构账号中心统一维护，此处仅作只读核对。</span>
                  </div>
                  <span class="pacom-badge pacom-badge--neutral">${Te(n.orgName??"当前机构")}</span>
                </div>
              </div>`:`<form class="pacom-settings-card" data-role="profile-form">
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">唯一身份与职务</span>
                    <span class="pacom-setting-desc">账号编号：${Te(n.userId)}（独立实名账号，禁止共用）</span>
                  </div>
                  <div class="pacom-setting-control" style="flex-wrap:wrap;">
                    <input class="pacom-input" style="width:140px;" name="displayName" value="${Te(Le)}" aria-label="显示姓名" required />
                    <input class="pacom-input" style="width:170px;" name="jobTitle" value="${Te(ye)}" aria-label="岗位职务" />
                  </div>
                </div>
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">告警接收手机号</span>
                    <span class="pacom-setting-desc">用于接收重要告警短信与审批通知</span>
                  </div>
                  <div class="pacom-setting-control">
                    <input class="pacom-input" style="width:170px;" name="phone" value="${Te(Ie)}" placeholder="138-xxxx-xxxx" aria-label="手机号" />
                    <button type="submit" class="pacom-btn pacom-btn--primary">保存资料</button>
                  </div>
                </div>
              </form>`}
      </section>

      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">当前权限与空间范围</h2>
          <span class="pacom-row-sub">${Te(R)}</span>
        </div>
        <div class="pacom-settings-card">
          <div class="pacom-setting-row">
            <div class="pacom-setting-meta">
              <span class="pacom-setting-title">角色职责</span>
              <span class="pacom-setting-desc">${Te(fo[n.role])}</span>
            </div>
            <span class="pacom-badge pacom-badge--online">${Te(n.roleLabel)}</span>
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
          ${B.length>0?B.map(O=>`
                    <div class="pacom-setting-row">
                      <div class="pacom-setting-meta">
                        <span class="pacom-setting-title">生效中的限时提权：${Te(gn(O.module))}（${O.durationHours}h）</span>
                        <span class="pacom-setting-desc">审批人：${Te(O.approvedBy)} ｜ 到期时间：${Te(Tn(O.expiresAt))} ｜ 事由：${Te(O.reason)}</span>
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
    `}function _(){if(A.state!=="loaded")return`<div class="pacom-alert-banner" role="alert" data-role="members-load-error">${Te(A.message??"成员列表加载失败")}</div>`;const B=ee.trim().toLowerCase(),R=w.filter(O=>E!=="all"&&O.role!==E?!1:B?`${O.displayName} ${O.email} ${O.roleLabel} ${O.scopeSummary}`.toLowerCase().includes(B):!0);return`
      <div class="pacom-log-toolbar">
        <div class="pacom-log-filters">
          <input class="pacom-input" name="memberSearch" style="width:240px;" data-member-search placeholder="搜索成员姓名或授权范围…" value="${Te(ee)}" aria-label="搜索机构成员" />
          <select class="pacom-select" name="memberRoleFilter" data-role-filter aria-label="按角色筛选">
            <option value="all" ${E==="all"?"selected":""}>全部角色（${w.length}）</option>
            ${Pn.map(O=>`<option value="${O}" ${E===O?"selected":""}>${Te(fn[O])}</option>`).join("")}
          </select>
        </div>
        <span class="pacom-row-sub">显示 ${R.length} / ${w.length} 人</span>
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
              ${R.length===0?'<tr><td colspan="4"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>无匹配成员</strong><span>可调整搜索关键词或角色筛选。</span></div></td></tr>':R.map(O=>`
                        <tr>
                          <td>
                            <div style="display:flex; align-items:center; gap:10px;">
                              <span class="pacom-pop-avatar">${Te(O.displayName.slice(0,1))}</span>
                              <div>
                                <div style="font-weight:450;">${Te(O.displayName)}</div>
                                ${d?`<div class="pacom-row-sub">${Te(O.email)}</div>`:""}
                              </div>
                            </div>
                          </td>
                          <td><span class="pacom-badge ${O.role==="org_admin"||O.role==="project_admin"?"pacom-badge--accent":"pacom-badge--neutral"}">${Te(O.roleLabel)}</span></td>
                          <td><span class="pacom-row-sub">${Te(O.scopeSummary)}</span></td>
                          <td>
                            <span class="pacom-badge ${O.status==="active"?"pacom-badge--online":"pacom-badge--neutral"}">
                              ${O.status==="active"?"正常":O.status==="invited"?"邀请中":"已停用"}
                            </span>
                          </td>
                        </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `}function pe(){return`
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">四级标准角色说明</h2>
          <span class="pacom-row-sub">IEC 62443-3-3 SR 2.1 RE 2 ｜ 最小权限与职责分离</span>
        </div>
        <div class="pacom-settings-card">
          ${Pn.map(B=>{const R=w.filter(O=>O.role===B).length;return`
              <div class="pacom-setting-row">
                <div class="pacom-setting-meta">
                  <span class="pacom-setting-title">${Te(fn[B])}</span>
                  <span class="pacom-setting-desc">${Te(fo[B])}</span>
                </div>
                <span class="pacom-badge pacom-badge--neutral">${R} 人</span>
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
                ${js.map(B=>`
                  <tr>
                    <td><strong style="font-weight:450;">${Te(B.module)}</strong></td>
                    <td><span class="pacom-badge pacom-badge--${B.org_admin.tone}">${Te(B.org_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${B.project_admin.tone}">${Te(B.project_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${B.operator.tone}">${Te(B.operator.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${B.space_user.tone}">${Te(B.space_user.text)}</span></td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `}function Se(){return $.state!=="loaded"?`<div class="pacom-alert-banner" role="alert" data-role="overrides-load-error">${Te($.message??"限时提权记录加载失败")}</div>`:`
      <div class="pacom-kpi-strip pacom-kpi-strip--3" role="region" aria-label="限时提权统计">
        <div class="pacom-kpi-cell">
          <span class="pacom-kpi-label">当前生效提权</span>
          <div class="pacom-kpi-value">${f.filter(R=>R.status==="active").length}<span class="pacom-kpi-unit">条</span></div>
          <span class="pacom-kpi-delta">到期自动收回，无需人工盯守</span>
        </div>
        <div class="pacom-kpi-cell">
          <span class="pacom-kpi-label">可选有效期窗口</span>
          <div class="pacom-kpi-value">2 / 8 / 24<span class="pacom-kpi-unit">小时</span></div>
          <span class="pacom-kpi-delta">严格遵循 IEC 62443-3-3 SR 2.1 RE 3</span>
        </div>
        <div class="pacom-kpi-cell">
          <span class="pacom-kpi-label">累计审批记录</span>
          <div class="pacom-kpi-value">${f.length}<span class="pacom-kpi-unit">条</span></div>
          <span class="pacom-kpi-delta">每条审批与收回同步写入审计日志</span>
        </div>
      </div>

      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">限时提权审批记录</h2>
          <span class="pacom-row-sub">${r?"可为运营人员开启「系统部署」或「运行设置」限时修改权":"展示管理员为你授予的临时提权记录"}</span>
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
                  ${r?'<th style="text-align:right;">操作</th>':""}
                </tr>
              </thead>
              <tbody>
                ${f.length===0?`<tr><td colspan="${r?6:5}"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>暂无限时提权记录</strong><span>${r?"点击右上角「+ 授予限时提权」为运营人员按需开启限时修改权。":"当前无需临时提权，「运行设置」与「系统部署」保持默认只读。"}</span></div></td></tr>`:f.map(R=>`
                          <tr>
                            <td><strong style="font-weight:450;">${Te(R.targetUserName)}</strong></td>
                            <td><span class="pacom-badge pacom-badge--accent">${Te(gn(R.module))}</span></td>
                            <td>
                              <div>${R.durationHours} 小时</div>
                              <div class="pacom-row-sub">至 ${Te(Tn(R.expiresAt))}</div>
                            </td>
                            <td>
                              <div>${Te(R.approvedBy)}</div>
                              <div class="pacom-row-sub">${Te(R.reason)}</div>
                            </td>
                            <td>
                              <span class="pacom-badge ${R.status==="active"?"pacom-badge--online":R.status==="revoked"?"pacom-badge--warning":"pacom-badge--neutral"}">
                                ${R.status==="active"?"生效中":R.status==="revoked"?"已收回":"已到期"}
                              </span>
                            </td>
                            ${r?`<td style="text-align:right;">
                                    ${R.status==="active"?`<button type="button" class="pacom-btn pacom-btn--danger pacom-btn--sm" data-revoke-override="${Te(R.id)}">提前收回</button>`:`<span class="pacom-row-sub">${R.revokedBy?`${Te(R.revokedBy)} 收回`:"已结束"}</span>`}
                                  </td>`:""}
                          </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `}function Oe(){if(c.state!=="loaded")return`<div class="pacom-alert-banner" role="alert" data-role="audit-load-error">${Te(c.message??"审计日志加载失败")}</div>`;const B=L.filter(R=>{if(j==="success"&&R.result!=="success"||j==="denied"&&R.result==="success")return!1;if(ne!=="all"){const O=`${R.action} ${R.target}`.toLowerCase();if(ne==="control"&&!O.includes("control")&&!O.includes("scene")||ne==="alarm"&&!O.includes("alarm")&&!O.includes("work")||ne==="deploy"&&!O.includes("deploy")&&!O.includes("plan")&&!O.includes("hardware")&&!O.includes("project")&&!O.includes("building")&&!O.includes("floor")&&!O.includes("zone")||ne==="settings"&&!O.includes("settings")||ne==="override"&&!O.includes("override"))return!1}return!0});return`
      <div class="pacom-log-toolbar">
        <div class="pacom-log-filters">
          <select class="pacom-select" name="auditActionCat" data-audit-cat aria-label="按行为类别筛选">
            <option value="all" ${ne==="all"?"selected":""}>全部操作类别</option>
            <option value="override" ${ne==="override"?"selected":""}>限时提权审批</option>
            <option value="control" ${ne==="control"?"selected":""}>设备控制与场景</option>
            <option value="alarm" ${ne==="alarm"?"selected":""}>告警与工单处置</option>
            <option value="deploy" ${ne==="deploy"?"selected":""}>系统部署与空间</option>
            <option value="settings" ${ne==="settings"?"selected":""}>运行设置变更</option>
          </select>
          <div class="pacom-tabs" role="tablist" aria-label="按执行结果筛选">
            <button type="button" class="pacom-tab" role="tab" aria-selected="${j==="all"}" data-audit-filter="all">全部（${L.length}）</button>
            <button type="button" class="pacom-tab" role="tab" aria-selected="${j==="success"}" data-audit-filter="success">成功</button>
            <button type="button" class="pacom-tab" role="tab" aria-selected="${j==="denied"}" data-audit-filter="denied">已拦截</button>
          </div>
        </div>
        <span class="pacom-row-sub">共 ${B.length} 条只读记录</span>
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
              ${B.length===0?'<tr><td colspan="5"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>无匹配审计记录</strong><span>可放宽筛选条件查看全部日志。</span></div></td></tr>':B.map(R=>`
                        <tr>
                          <td>
                            <div style="font-weight:450;">${Te(R.action)}</div>
                            ${R.detail?`<div class="pacom-row-sub">${Te(R.detail)}</div>`:""}
                          </td>
                          <td><code style="font-size:12px;">${Te(R.target)}</code></td>
                          <td>
                            <div>${Te(R.actor)}</div>
                            <div class="pacom-row-sub">${Te(fn[R.role]??R.role)}</div>
                          </td>
                          <td><span class="pacom-row-sub">${Te(Tn(R.at))}</span></td>
                          <td style="text-align:right;">
                            <span class="pacom-badge ${R.result==="success"?"pacom-badge--online":"pacom-badge--critical"}">
                              ${R.result==="success"?"成功":"已拦截"}
                            </span>
                          </td>
                        </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `}function Ne(){const B=[];if(ue&&d){const R=n.role==="org_admin"?Pn:["project_admin","operator","space_user"];B.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="邀请成员">
          <form class="dep-modal-card" data-role="invite-form" style="width:min(460px, 92vw);">
            <div class="dep-modal-head">
              <strong style="font-size:15px; font-weight:500;">邀请新成员</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${oe("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${le?`<div class="pacom-alert-banner" role="alert" data-role="account-modal-error">${Te(le)}</div>`:""}
              <label class="dep-field">
                <span class="dep-field-label">成员电子邮箱（唯一登录账号）</span>
                <input class="pacom-input" name="email" type="email" placeholder="name@company.com" required />
              </label>
              <label class="dep-field">
                <span class="dep-field-label">分配角色</span>
                <select class="pacom-select" name="role">
                  ${R.map(O=>`<option value="${O}">${Te(fn[O])}</option>`).join("")}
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
        </div>`)}if(Ee&&r){const R=w.filter(O=>O.role==="operator");B.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="授予限时提权">
          <form class="dep-modal-card" data-role="grant-override-form" style="width:min(480px, 92vw);">
            <div class="dep-modal-head">
              <strong style="font-size:15px; font-weight:500;">授予运营人员限时提权（SR 2.1 RE 3）</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${oe("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${le?`<div class="pacom-alert-banner" role="alert" data-role="account-modal-error">${Te(le)}</div>`:""}
              <label class="dep-field">
                <span class="dep-field-label">目标运营人员</span>
                <select class="pacom-select" name="targetUserId" required>
                  ${R.length===0?'<option value="">暂无运营人员</option>':R.map(O=>`<option value="${Te(O.userId)}">${Te(O.displayName)}（${Te(O.email)}）</option>`).join("")}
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
              <span class="pacom-row-sub">审批人：${Te(n.displayName)}</span>
              <div style="display:flex; gap:8px;">
                <button type="button" class="pacom-btn pacom-btn--sm" data-close-modals="1">取消</button>
                <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${R.length===0?"disabled":""}>确认授权</button>
              </div>
            </div>
          </form>
        </div>`)}return B.join("")}function W(){const B=ke[b],R=T();e.innerHTML=`
      <div class="pacom-shell">
        <header class="pacom-header">
          <div class="pacom-header-top">
            <div class="pacom-title-group">
              <h1 class="pacom-title">机构与账户</h1>
            </div>
            <div class="pacom-header-meta">
              <span class="pacom-badge pacom-badge--neutral">${Te(n.roleLabel)}</span>
            </div>
          </div>
        </header>

        <div class="pacom-unified-sheet">
          ${Q()}
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head ${R?"pacom-unified-head--split":""}">
                <div class="pacom-unified-head-copy">
                  <h2 class="pacom-unified-title">${B.label}</h2>
                  <p class="pacom-unified-subtitle">${B.subtitle}</p>
                </div>
                ${R?`<div class="pacom-unified-head-actions">${R}</div>`:""}
              </div>
              ${xe?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${Te(xe)}</span></div>`:""}
              ${Ae?`<div class="pacom-alert-banner">${Te(Ae)}</div>`:""}
              ${b==="profile"?F():b==="members"?_():b==="roles"?pe():b==="overrides"?Se():Oe()}
            </div>
          </div>
        </div>
      </div>
      ${Ne()}
    `,J()}function J(){e.querySelectorAll("[data-anav]").forEach(R=>{R.addEventListener("click",()=>{b=R.dataset.anav??"profile",xe="",Ae="",W()})}),e.querySelector('[data-role="profile-form"]')?.addEventListener("submit",R=>{R.preventDefault();const O=new FormData(R.currentTarget);Le=String(O.get("displayName")??"").trim()||n.displayName,ye=String(O.get("jobTitle")??"").trim()||ye,Ie=String(O.get("phone")??"").trim()||Ie,xe=`已保存个人资料：${Le}（${ye}）｜ ${Ie}`,W()}),e.querySelector('[data-role="logout-btn"]')?.addEventListener("click",()=>{l()}),e.querySelector("[data-open-invite]")?.addEventListener("click",()=>{ue=!0,Ee=!1,le="",W()}),e.querySelector("[data-open-grant]")?.addEventListener("click",()=>{Ee=!0,ue=!1,le="",W()}),e.querySelectorAll("[data-close-modals]").forEach(R=>{R.addEventListener("click",()=>{ue=!1,Ee=!1,le="",W()})}),e.querySelectorAll("[data-modal-scrim]").forEach(R=>{R.addEventListener("click",O=>{O.target===R&&(ue=!1,Ee=!1,le="",W())})}),e.querySelector("[data-member-search]")?.addEventListener("input",R=>{const O=R.currentTarget,re=O.selectionStart??O.value.length;ee=O.value,W();const ze=e.querySelector("[data-member-search]");ze&&(ze.focus(),ze.setSelectionRange(re,re))}),e.querySelector("[data-role-filter]")?.addEventListener("change",R=>{E=R.currentTarget.value,W()}),e.querySelector('[data-role="invite-form"]')?.addEventListener("submit",async R=>{R.preventDefault(),le="",Ae="";const O=new FormData(R.currentTarget);try{const re=await t.inviteOrgMember(String(O.get("email")??""),String(O.get("role")));ue=!1,le="",xe=`已向 ${re.email} 发送「${re.roleLabel}」邀请。`,await Y()}catch(re){le=re instanceof Error?re.message:String(re),W()}}),e.querySelector('[data-role="grant-override-form"]')?.addEventListener("submit",async R=>{R.preventDefault(),le="",Ae="";const O=new FormData(R.currentTarget);try{const re=await t.grantOverride({targetUserId:String(O.get("targetUserId")??""),module:String(O.get("module")??"deployment"),durationHours:Number(O.get("durationHours")??8),reason:String(O.get("reason")??"")});Ee=!1,le="",xe=`已为「${re.targetUserName}」开启「${gn(re.module)}」${re.durationHours} 小时限时修改权，到期自动收回。`,await Y()}catch(re){le=re instanceof Error?re.message:String(re),W()}}),e.querySelectorAll("[data-revoke-override]").forEach(R=>{R.addEventListener("click",async()=>{const O=R.dataset.revokeOverride;if(O){Ae="";try{const re=await t.revokeOverride(O);xe=`已提前收回「${re.targetUserName}」的「${gn(re.module)}」限时修改权。`,await Y()}catch(re){Ae=re instanceof Error?re.message:String(re),W()}}})}),e.querySelectorAll("[data-audit-filter]").forEach(R=>{R.addEventListener("click",()=>{j=R.dataset.auditFilter??"all",W()})}),e.querySelector("[data-audit-cat]")?.addEventListener("change",R=>{ne=R.currentTarget.value??"all",W()})}W()}function a(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}const da={open:"待分派",assigned:"已指派",in_progress:"处理中",resolved:"已解决",closed:"已关闭"},Ls={critical:{label:"严重",cls:"pacom-badge--critical"},major:{label:"重要",cls:"pacom-badge--warning"},minor:{label:"一般",cls:"pacom-badge--accent"},info:{label:"提示",cls:"pacom-badge--neutral"}},Fs={"zone-e7f-lab-east":"东侧实验区","zone-e7f-office-west":"西侧办公区","zone-e7f-meeting-702":"702 会议室","zone-e7f-corridor":"核心走廊与弱电井"};function Ms(e){const t=`${e.title} ${e.message}`.toLowerCase();return t.includes("离线")||t.includes("modbus")||t.includes("心跳")?"建议先运行下方「单机自检（FTT）」或在「系统部署 → 网关与数据健康」核查 RS485/Modbus 链路状态，排除通信中断后再派单现场排查。":t.includes("co₂")||t.includes("co2")||t.includes("新风")?"建议在「首页」提高该区域新风/空调风速，或前往「场景」检查 CO₂ 联动阈值。":"建议先点击右侧「定位到首页」或「查看时序对比」核查实时工况，确认后可标记已处置或一键转工单。"}function As(e){return e.severity==="critical"?{duration:"9.2h",trend:"↑ 24%",worsening:!0}:e.severity==="major"?{duration:"6.5h",trend:"↑ 18%",worsening:!0}:{duration:"2.1h",trend:"↓ 8%",worsening:!1}}function _n(e){const t=`${e.title} ${e.message}`.toLowerCase();return t.includes("离线")||t.includes("vav")||e.severity==="critical"?{costYuan:840,costLabel:"¥ 840/月",comfortLabel:"舒适度 -4%"}:t.includes("co₂")||t.includes("co2")||e.severity==="major"?{costYuan:580,costLabel:"¥ 580/月",comfortLabel:"空气质量关注"}:{costYuan:210,costLabel:"¥ 210/月",comfortLabel:"能效轻度偏离"}}async function Cs(e,t,n){const o=new URLSearchParams(window.location.hash.split("?")[1]??""),l=o.get("alarm"),d=o.get("wo"),r=n.scope.canManageAlarms;let u=Ht(await t.getSpatialTree(),n.scope);function m(B){return B.level==="floor"?u.floors.some(R=>R.id===B.floorId)?B:{level:"all-projects"}:B.level==="building"?u.buildings.some(R=>R.id===B.buildingId)?B:{level:"all-projects"}:B.level==="project"?u.projects.some(R=>R.id===B.projectId)?B:{level:"all-projects"}:{level:"all-projects"}}let h=m(qa()),b=!1,v="",w=[],f=[],L=[],A=d?"workorders":"alarms",$="all",c="all",K="all",ee="impact",E=!1,j="",ne=l,ue=d,Ee=null,le=null,Le="resolved";const ye=new Set,Ie=new Map,xe=new Map,Ae=new Map,ke=new Map;let V=0,Y="loaded",Q="loaded",T=[],F="",_="";function pe(B){if(B.level==="floor")return u.floors.some(R=>R.id===B.floorId)?[B.floorId]:[];if(B.level==="building")return u.buildings.some(R=>R.id===B.buildingId)?u.floors.filter(R=>R.buildingId===B.buildingId).map(R=>R.id):[];if(B.level==="project"){if(!u.projects.some(O=>O.id===B.projectId))return[];const R=new Set(u.buildings.filter(O=>O.projectId===B.projectId).map(O=>O.id));return u.floors.filter(O=>R.has(O.buildingId)).map(O=>O.id)}return u.floors.map(R=>R.id)}function Se(B){const R=ke.get(B.id);if(R)return R;const O=B.id.match(/(\d+)$/),re=`WO-2026-${O?O[1]:B.id.replace(/[^a-zA-Z0-9]/g,"").slice(-3).toUpperCase()}`,ze={estCost:"¥ 450",actualCost:B.status==="closed"?"¥ 380":"--",cmmsNo:re,assigneeGroup:"暖通运维组",tasks:[{id:`${B.id}-t1`,label:"核查设备供电与现场指示灯状态",done:B.status!=="open"},{id:`${B.id}-t2`,label:"实测送风/回风温度并确认执行器动作",done:B.status==="resolved"||B.status==="closed",reading:"23.6",unit:"°C"}],history:[{at:B.createdAt?B.createdAt.slice(5,16).replace("T"," "):"刚刚",text:`创建工单并同步至 CMMS（${re}）`}]};return ke.set(B.id,ze),ze}async function Oe(){const B=++V,R=pe(h);if(Y="loaded",Q="loaded",T=[],R.length===0){w=[],f=[],L=[],ye.clear(),J();return}const O=[],re=[],ze=[],Je=[];let He=0,ve=0,fe=0,S=0,ae=0,x=0;for(let N=0;N<R.length;N+=4){const te=await Promise.all(R.slice(N,N+4).map(async y=>{const[Z,$e,ge]=await Promise.allSettled([t.listAlarms(y),t.listWorkOrders(y),t.getFloorDevices(y)]);return{fid:y,aRes:Z,wRes:$e,dRes:ge}}));if(B!==V)return;for(const{fid:y,aRes:Z,wRes:$e,dRes:ge}of te){const be=u.floors.find(_e=>_e.id===y),je=[(be?u.buildings.find(_e=>_e.id===be.buildingId):void 0)?.name,be?.name].filter(Boolean).join(" ")||y;if(Z.status==="fulfilled")He+=1,O.push(...Z.value.filter(_e=>_e.floorId===y));else{const _e=na(Z.reason);_e.status==="forbidden"?ve+=1:fe+=1,Je.push(`${je} 告警：${_e.status==="forbidden"?"无权查看（403）":_e.detail}`)}if($e.status==="fulfilled")S+=1,re.push(...$e.value.filter(_e=>_e.floorId===y));else{const _e=na($e.reason);_e.status==="forbidden"?ae+=1:x+=1,Je.push(`${je} 工单：${_e.status==="forbidden"?"无权查看（403）":_e.detail}`)}if(ge.status==="fulfilled")ze.push(...ge.value.filter(_e=>_e.floorId===y));else{const _e=na(ge.reason);Je.push(`${je} 设备资料：${_e.status==="forbidden"?"无权查看（403）":_e.detail}`)}}}if(B!==V)return;w=O,f=re,L=ze,T=Je,Y=ve+fe===0?"loaded":He>0?"partial":fe===0?"forbidden":"error",Q=ae+x===0?"loaded":S>0?"partial":x===0?"forbidden":"error";const I=new Set(w.filter(N=>N.status==="active"&&!Ie.has(N.id)).map(N=>N.id));for(const N of Array.from(ye))I.has(N)||ye.delete(N);f.forEach(N=>Se(N)),J()}function Ne(B){if(!B)return{name:"楼层通用",zone:"当前范围",dev:null};const R=L.find(ze=>ze.id===B)??null;if(!R)return{name:B,zone:"当前范围",dev:null};const O=R.logicalZoneId?u.zones.find(ze=>ze.id===R.logicalZoneId)?.name??Fs[R.logicalZoneId]:void 0,re=u.floors.find(ze=>ze.id===R.floorId)?.name??"当前楼层";return{name:R.name,zone:O??re,dev:R}}async function W(B){const R=Ne(B.deviceId).dev;if(!R){Ae.set(B.id,{verdict:"fail",summary:`无法执行单机自检：未获取到设备（${B.deviceId}）资料或资料加载失败，未向现场下发任何指令。`,steps:["1. 前置检查（Pre-check）：设备资料缺失，已中止诊断","2. 下发序列（Sequence）：未发起诊断请求"]}),ne=B.id,J();return}if(R.connectivity==="offline"){Ae.set(B.id,{verdict:"fail",summary:`前置检查未通过（FAIL）：「${R.name}」当前通信离线，未向现场 BMS 下发任何覆盖指令。`,steps:["1. 前置检查（Pre-check）：设备离线，已安全中止","2. 下发序列（Sequence）：已跳过（保护现场工况）","3. 诊断建议：优先核查上游网关链路与现场供电状态"]}),ne=B.id,J();return}if(!t.runDeploymentDiagnostic||!n.scope.canEditDeployment){Ae.set(B.id,{verdict:"warning",summary:"当前环境或账号权限未开放实时单机诊断接口，未下发试探指令。",steps:["1. 前置检查（Pre-check）：设备在线（资料已核对）","2. 下发序列（Sequence）：未调用真实诊断接口，不生成通过结论"]}),ne=B.id,J();return}try{const O=await t.runDeploymentDiagnostic({requestId:`ftt-alm-${B.id}-${Date.now().toString(36)}`,kind:"device_test",projectId:R.projectId,floorId:R.floorId,objectId:R.id,deviceIds:[R.id]}),re=O.results.find(Je=>Je.targetId===R.id),ze=re?.status==="confirmed";Ae.set(B.id,{verdict:ze?"pass":"fail",summary:ze?`自检通过（PASS）：「${R.name}」已收到网关诊断确认回执（${O.requestId}）。`:`自检未通过（FAIL）：「${R.name}」诊断状态 ${re?.status??"failed"}（${re?.message??"未收到确认回执"}）。`,steps:[`1. 诊断请求编号：${O.requestId}（模式：${O.mode}）`,`2. 设备回执状态：${re?.status??"failed"}${re?.message?` ｜ ${re.message}`:""}`]})}catch(O){Ae.set(B.id,{verdict:"fail",summary:`单机自检请求失败：${O instanceof Error?O.message:String(O)}`,steps:["1. 诊断接口返回异常，未确认通过。"]})}ne=B.id,J()}function J(){const B=w.filter(x=>x.status==="active"&&!Ie.has(x.id)),R=f.filter(x=>!Se(x).cancelled&&(x.status==="open"||x.status==="assigned"||x.status==="in_progress")),O=w.filter(x=>x.status!=="active").length+xe.size,re=0,ze=Ie.size,Je=j.trim().toLowerCase(),He=w.filter(x=>{const I=Ie.has(x.id);if($==="snoozed"){if(!I)return!1}else if($==="active"){if(x.status!=="active"||I)return!1}else if($==="acknowledged"){if(x.status!=="acknowledged")return!1}else if(I)return!1;if(K!=="all"&&x.severity!==K)return!1;if(!Je)return!0;const N=Ne(x.deviceId);return`${x.title} ${x.message} ${N.name} ${N.zone} ${x.deviceId}`.toLowerCase().includes(Je)}),ve=new Map;for(const x of He){const I=Ne(x.deviceId),N=I.dev?.hardwareBinding?.gatewayId,te=N?L.find(ge=>ge.id===N&&ge.floorId===x.floorId):void 0,y=E?N?`gw:${x.projectId}:${x.floorId}:${N}`:`dev:${x.projectId}:${x.floorId}:${x.deviceId}`:x.id,Z=N?`根因网关：${te?.name??N}`:`根因设备：${I.name}`,$e=ve.get(y)??{rootLabel:Z,items:[]};$e.items.push(x),ve.set(y,$e)}const fe=Array.from(ve.values());ee==="impact"&&fe.sort((x,I)=>_n(I.items[0]).costYuan-_n(x.items[0]).costYuan);const S=f.filter(x=>{const I=Se(x);if(c==="cancelled"){if(!I.cancelled)return!1}else if(I.cancelled||c==="open"&&(x.status==="resolved"||x.status==="closed")||c==="resolved"&&x.status!=="resolved"||c==="closed"&&x.status!=="closed")return!1;if(!Je)return!0;const N=Ne(x.deviceId);return`${x.title} ${x.description} ${x.id} ${I.cmmsNo} ${N.name}`.toLowerCase().includes(Je)});e.innerHTML=`
      <div class="pacom-shell">
        <header class="pacom-header">
          <div class="pacom-header-top">
            <div class="pacom-title-group">
              <h1 class="pacom-title">告警工单</h1>
              ${sa({tree:u,session:n,scope:h,alarmFloorIds:B.map(x=>x.floorId),isOpen:b,searchKeyword:v})}
            </div>

            <div class="pacom-header-meta">
              ${A==="alarms"?`
                  <label style="display:inline-flex; align-items:center; gap:8px; font-size:13px; color:var(--pacom-text-body); cursor:pointer;">
                    <span>根因归并</span>
                    <button type="button" class="pacom-switch" role="switch" aria-checked="${E}" data-toggle-group="1" aria-label="按拓扑根因归并">
                      <span class="pacom-switch-thumb"></span>
                    </button>
                  </label>`:""}
              <span class="pacom-badge ${n.scope.canManageAlarms?"pacom-badge--online":"pacom-badge--warning"}">
                ${n.scope.canManageAlarms?"可处置与转单":"只读权限"}
              </span>
              <button class="pacom-icon-btn" data-refresh-alarms="1" title="刷新告警与工单" aria-label="刷新告警与工单">${oe("refresh-cw",14)}</button>
            </div>
          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="告警工单视图">
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${A==="alarms"}" data-main-tab="alarms">实时告警${Y==="loaded"?`（${w.length-ze}）`:Y==="partial"?`（${w.length-ze}·不完整）`:"（读取异常）"}</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${A==="workorders"}" data-main-tab="workorders">运维工单${Q==="loaded"?`（${f.length}）`:Q==="partial"?`（${f.length}·不完整）`:"（读取异常）"}</button>
          </nav>
        </header>

        <div class="pacom-content-page" style="padding:6px 4px 24px;">
          <div class="pacom-kpi-strip" role="region" aria-label="告警闭环状态筛选">
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="active"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${A==="alarms"&&$==="active"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">待处理告警</span>
              <div class="pacom-kpi-value">${Y==="forbidden"?"无权查看":Y==="error"?"加载失败":`${B.length}<span class="pacom-kpi-unit">条${Y==="partial"?"（统计不完整）":""}</span>`}</div>
              <span class="pacom-kpi-delta">点击筛选待处理告警</span>
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="workorders"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${A==="workorders"&&c==="open"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">处理中工单</span>
              <div class="pacom-kpi-value">${Q==="forbidden"?"无权查看":Q==="error"?"加载失败":`${R.length}<span class="pacom-kpi-unit">单${Q==="partial"?"（统计不完整）":""}</span>`}</div>
              <span class="pacom-kpi-delta">已同步 CMMS 跟踪闭环</span>
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="acknowledged"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${A==="alarms"&&$==="acknowledged"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">已闭环生效</span>
              <div class="pacom-kpi-value">${Y==="loaded"||Y==="partial"?`${O}<span class="pacom-kpi-unit">项</span>`:"--"}</div>
              <span class="pacom-kpi-delta">关单后持续 24h 无复发</span>
            </button>
            <div class="pacom-kpi-cell">
              <span class="pacom-kpi-label">关单复发待查</span>
              <div class="pacom-kpi-value" style="color:var(--pacom-status-online);">${Y==="loaded"?`${re}<span class="pacom-kpi-unit">项</span>`:"--"}</div>
              <span class="pacom-kpi-delta">24h 复发自动回标待查</span>
            </div>
          </div>

          ${F?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${a(F)}</span></div>`:""}
          ${T.length>0?`<div class="pacom-alert-banner" data-role="alarm-load-banner">${Y==="partial"||Q==="partial"?"部分楼层数据读取失败，统计不完整：":"数据读取受限或失败："}${a(T.slice(0,3).join("；"))}${T.length>3?` 等 ${T.length} 项`:""}</div>`:""}
          ${_?`<div class="pacom-alert-banner">${a(_)}</div>`:""}

          ${A==="alarms"?`
              <section class="pacom-table-card">
                <div class="pacom-table-toolbar">
                  <div class="pacom-table-toolbar-group" style="flex:1; min-width:240px;">
                    <input class="pacom-input" name="alarmSearch" style="max-width:240px;" data-alarm-search placeholder="搜索告警、设备或功能区…" value="${a(j)}" aria-label="搜索告警" />
                    <select class="pacom-select" name="severityFilter" data-severity-filter aria-label="按告警级别筛选">
                      <option value="all" ${K==="all"?"selected":""}>全部级别</option>
                      <option value="critical" ${K==="critical"?"selected":""}>严重</option>
                      <option value="major" ${K==="major"?"selected":""}>重要</option>
                      <option value="minor" ${K==="minor"?"selected":""}>一般</option>
                    </select>
                    <select class="pacom-select" name="alarmSort" data-alarm-sort aria-label="告警排序方式">
                      <option value="impact" ${ee==="impact"?"selected":""}>按影响优先</option>
                      <option value="time" ${ee==="time"?"selected":""}>按触发时间</option>
                    </select>
                    <div class="pacom-tabs" role="group" aria-label="按状态筛选">
                      <button class="pacom-tab" aria-selected="${$==="all"}" data-status-pill="all">全部</button>
                      <button class="pacom-tab" aria-selected="${$==="active"}" data-status-pill="active">待处理</button>
                      <button class="pacom-tab" aria-selected="${$==="acknowledged"}" data-status-pill="acknowledged">已确认</button>
                      <button class="pacom-tab" aria-selected="${$==="snoozed"}" data-status-pill="snoozed">已忽略（${ze}）</button>
                    </div>
                  </div>
                  <div class="pacom-table-toolbar-group">
                    ${ye.size>0&&n.scope.canManageAlarms?`<button type="button" class="pacom-btn pacom-btn--primary" data-batch-ack="1">批量确认（${ye.size}）</button>`:""}
                    <span class="pacom-row-sub">${Y==="forbidden"?"无权查看":Y==="error"?"加载失败":`共 ${fe.length} 项${Y==="partial"?"（部分楼层缺失）":""}`}</span>
                  </div>
                </div>
                ${Y==="forbidden"?'<div class="pacom-empty-state"><strong>无权查看告警列表（403）</strong><span>当前账号无权读取所选范围的告警记录，请联系管理员确认权限。</span></div>':Y==="error"?'<div class="pacom-empty-state"><strong>告警列表加载失败</strong><span>接口返回异常，请稍后重试或检查网络与后端服务。</span></div>':pe(h).length===0?'<div class="pacom-empty-state"><strong>当前范围暂无楼层与告警数据</strong><span>该项目尚未建立楼宇或楼层，或暂未分配楼层权限。</span></div>':fe.length===0?'<div class="pacom-empty-state"><strong>当前条件下无告警</strong><span>楼层运行平稳，可切换筛选条件查看全部记录。</span></div>':`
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
                          ${fe.map(x=>{const I=x.items[0],N=Ls[I.severity]??{label:I.severity,cls:"pacom-badge--neutral"},te=Ne(I.deviceId),y=As(I),Z=_n(I),$e=ne===I.id,ge=Ie.get(I.id),be=!!ge,X=ye.has(I.id),je=Ae.get(I.id);return`
                                <tr>
                                  <td>
                                    <input type="checkbox" name="alarmCheck-${a(I.id)}" data-check-alarm="${a(I.id)}" ${X?"checked":""} ${!r||I.status!=="active"||be?"disabled":""} aria-label="选择 ${a(I.title)}" />
                                  </td>
                                  <td><span class="pacom-badge ${N.cls}">${a(N.label)}</span></td>
                                  <td>
                                    <div style="font-weight:500; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                      <span>${a(I.title)}</span>
                                      ${E?`<span class="pacom-badge pacom-badge--accent">${a(x.rootLabel)}${x.items.length>1?` ｜ 影响 ${x.items.length} 项`:""}</span>`:""}
                                      ${je?`<span class="pacom-badge ${je.verdict==="pass"?"pacom-badge--online":"pacom-badge--critical"}">自检 ${a(je.verdict.toUpperCase())}</span>`:""}
                                    </div>
                                    <div class="pacom-row-sub">${a(I.message)}</div>
                                  </td>
                                  <td>
                                    <div style="font-weight:500;">${a(te.name)}</div>
                                    <div class="pacom-row-sub">${a(te.zone)}</div>
                                  </td>
                                  <td>
                                    <div style="font-weight:500; color:var(--pacom-status-warning);">${a(Z.costLabel)}</div>
                                    <div class="pacom-row-sub">${a(Z.comfortLabel)}</div>
                                  </td>
                                  <td>
                                    <div style="font-weight:500;">${a(y.duration)}</div>
                                    <div class="pacom-row-sub" style="color:${y.worsening?"var(--pacom-status-warning)":"var(--pacom-status-online)"};">${a(y.trend)}</div>
                                  </td>
                                  <td>
                                    <span class="pacom-badge ${be?"pacom-badge--neutral":I.status==="active"?"pacom-badge--warning":"pacom-badge--online"}">
                                      ${be?`忽略 ${a(ge?.duration)}`:I.status==="active"?"待处理":"已确认"}
                                    </span>
                                  </td>
                                  <td>
                                    <div style="display:flex; justify-content:flex-end; gap:6px; align-items:center;">
                                      ${be?`<button class="pacom-btn" data-unsnooze="${a(I.id)}" ${r?"":"disabled"}>恢复监控</button>`:`
                                            ${I.status==="active"?`<button class="pacom-btn" data-mark-actioned="${a(I.id)}" ${r?"":"disabled"}>标记已处置</button>`:""}
                                            ${I.workOrderId?'<span class="pacom-badge pacom-badge--accent">已转单</span>':`<button class="pacom-btn pacom-btn--primary" data-to-wo="${a(I.id)}" ${r?"":"disabled"}>转工单</button>`}
                                          `}
                                      <button class="pacom-btn pacom-btn--ghost" data-expand-alarm="${a(I.id)}">${$e?"收起":"诊断"}</button>
                                    </div>
                                  </td>
                                </tr>
                                ${$e?`
                                    <tr class="pacom-table-detail-row">
                                      <td colspan="8">
                                        <div class="pacom-wo-workbench" style="gap:14px;">
                                          <div style="display:flex; flex-direction:column; gap:10px;">
                                            <div style="font-size:13px; color:var(--pacom-text-body);">
                                              <strong style="font-weight:500; color:var(--pacom-text-primary);">诊断建议：</strong>${a(Ms(I))}
                                            </div>
                                            ${ge?`<div class="pacom-info-banner">忽略周期：${a(ge.duration)} ｜ 原因备注：${a(ge.reason)}</div>`:""}
                                            ${je?`
                                                <div class="pacom-banner ${je.verdict==="pass"?"pacom-banner--ok":"pacom-banner--critical"}" style="flex-direction:column; align-items:flex-start; gap:6px;">
                                                  <span class="pacom-banner-title">${a(je.summary)}</span>
                                                  <div style="display:flex; flex-direction:column; gap:2px; font-size:12px; color:var(--pacom-text-body);">
                                                    ${je.steps.map(_e=>`<span>${a(_e)}</span>`).join("")}
                                                  </div>
                                                </div>`:""}
                                            <div class="pacom-row-sub">告警编号 <code>${a(I.id)}</code> ｜ 设备编号 <code>${a(I.deviceId)}</code> ｜ 关联工单 ${a(I.workOrderId??"无")}</div>
                                          </div>
                                          <div style="display:flex; flex-direction:column; gap:8px; padding:12px 14px; border-radius:12px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-xs);">
                                            <strong style="font-size:12px; font-weight:500; color:var(--pacom-text-secondary);">快速验真与处置</strong>
                                            <div style="display:flex; gap:6px; flex-wrap:wrap;">
                                              <button class="pacom-btn pacom-btn--primary" data-run-ftt="${a(I.id)}">单机自检（FTT）</button>
                                              ${!be&&I.status==="active"?`<button class="pacom-btn" data-open-snooze="${a(I.id)}" ${r?"":"disabled"}>限时忽略</button>`:""}
                                              <button class="pacom-btn" data-go-ts="${a(I.deviceId)}">时序对比 →</button>
                                              <button class="pacom-btn" data-locate-home="${a(I.deviceId)}">定位设备 →</button>
                                            </div>
                                            ${Ee===I.id?`
                                                <form data-snooze-form="${a(I.id)}" style="display:flex; flex-direction:column; gap:6px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle);">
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
                                                    <button class="pacom-btn pacom-btn--primary" type="submit" style="height:28px;" ${r?"":"disabled"}>确认忽略</button>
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
              ${(()=>{const x=ue?f.find(I=>I.id===ue)??null:null;if(x){const I=Ne(x.deviceId),N=Se(x),te=!!(!r||N.cancelled||x.status==="closed");return`
                  <section class="pacom-section" data-role="wo-workbench">
                    <div class="pacom-section-head">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <button type="button" class="pacom-btn" data-expand-wo="${a(x.id)}">← 返回运维工单列表</button>
                        <h2 class="pacom-section-title">${a(x.title)}</h2>
                        <span class="pacom-badge pacom-badge--accent">${a(N.cmmsNo)}</span>
                        ${N.cancelled?'<span class="pacom-badge pacom-badge--neutral">已取消</span>':""}
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <select class="pacom-select" name="woStatus-${a(x.id)}" data-wo-status="${a(x.id)}" aria-label="更新工单状态" ${te?"disabled":""}>
                          ${["open","assigned","in_progress","resolved","closed"].map(y=>`<option value="${y}" ${x.status===y?"selected":""}>${da[y]}</option>`).join("")}
                          ${t.mode==="demo"?`<option value="cancelled" ${N.cancelled?"selected":""}>已取消</option>`:""}
                        </select>
                      </div>
                    </div>
                    ${le===x.id?`
                        <form data-close-wo-form="${a(x.id)}" class="pacom-card" style="gap:10px;">
                          <strong style="font-size:13px; font-weight:500;">流转至「${da[Le]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
                          <div style="display:grid; grid-template-columns:1fr 1fr 140px; gap:8px;">
                            <input class="pacom-input" name="cause" placeholder="故障根因（如：Modbus 端子松动）" value="${a(N.cause??"")}" required />
                            <input class="pacom-input" name="solution" placeholder="处置方案（如：紧固端子并重启采集确认回读）" value="${a(N.solution??"")}" required />
                            <input class="pacom-input" name="actualCost" placeholder="实际费用（如 ¥380）" value="${a(N.actualCost==="--"?"":N.actualCost)}" />
                          </div>
                          <div style="display:flex; justify-content:flex-end; gap:8px;">
                            <button class="pacom-btn" type="button" data-cancel-close-wo="1">取消</button>
                            <button class="pacom-btn pacom-btn--primary" type="submit" ${r?"":"disabled"}>保存并更新状态</button>
                          </div>
                        </form>`:""}
                    <div class="pacom-wo-workbench">
                      <div style="display:flex; flex-direction:column; gap:14px;">
                        <div class="pacom-card" style="gap:10px;">
                          <strong style="font-size:14px; font-weight:500;">工单描述与现场检查任务清单</strong>
                          <div class="pacom-row-sub">${a(x.description)}</div>
                          <div style="display:flex; flex-direction:column; gap:6px;">
                            ${N.tasks.map(y=>`
                                <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; font-size:13px; padding:8px 12px; border-radius:10px; background:var(--pacom-surface-primary);">
                                  <span style="display:inline-flex; align-items:center; gap:8px;">
                                    <input type="checkbox" name="woTask-${a(y.id)}" data-wo-task="${a(x.id)}" data-task-id="${a(y.id)}" ${y.done?"checked":""} ${te?"disabled":""} />
                                    <span>${a(y.label)}</span>
                                  </span>
                                  ${y.unit?`<span class="pacom-row-sub">实测：${a(y.reading??"--")} ${a(y.unit)}</span>`:""}
                                </label>`).join("")}
                          </div>
                        </div>
                        <div class="pacom-card" style="gap:8px;">
                          <strong style="font-size:14px; font-weight:500;">全生命周期操作历史</strong>
                          <div style="display:flex; flex-direction:column; gap:6px; font-size:13px; color:var(--pacom-text-body);">
                            ${N.history.map(y=>`<span>• <span class="pacom-row-sub">${a(y.at)}</span> — ${a(y.text)}</span>`).join("")}
                          </div>
                        </div>
                      </div>
                      <div class="pacom-card" style="gap:10px;">
                        <strong style="font-size:14px; font-weight:500;">工单摘要与费用核算</strong>
                        <div class="pacom-kv-grid">
                          <span class="pacom-kv-label">内部编号</span><span><code>${a(x.id)}</code></span>
                          <span class="pacom-kv-label">CMMS 同步</span><span><code>${a(N.cmmsNo)}</code> ｜ 已同步</span>
                          <span class="pacom-kv-label">关联设备</span><span>${a(I.name)}（${a(I.zone)}）</span>
                          <span class="pacom-kv-label">处理工作组</span><span>${a(N.assigneeGroup)}</span>
                          <span class="pacom-kv-label">费用核算</span><span>预估 ${a(N.estCost)} / 实际 ${a(N.actualCost)}</span>
                          <span class="pacom-kv-label">故障根因</span><span>${a(N.cause??"待完单填写")}</span>
                          <span class="pacom-kv-label">处置方案</span><span>${a(N.solution??"待完单填写")}</span>
                        </div>
                        <div style="display:flex; gap:8px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle);">
                          <button class="pacom-btn" data-go-ts="${a(x.deviceId??"")}">查看时序 →</button>
                          <button class="pacom-btn" data-locate-home="${a(x.deviceId??"")}">定位设备 →</button>
                        </div>
                      </div>
                    </div>
                  </section>`}return`
                <section class="pacom-table-card">
                  <div class="pacom-table-toolbar">
                    <div class="pacom-table-toolbar-group" style="flex:1; min-width:220px;">
                      <input class="pacom-input" name="woSearch" style="max-width:240px;" data-alarm-search placeholder="搜索工单标题、编号或设备…" value="${a(j)}" aria-label="搜索工单" />
                      <div class="pacom-tabs" role="group" aria-label="工单状态筛选">
                        <button class="pacom-tab" aria-selected="${c==="all"}" data-wo-pill="all">全部</button>
                        <button class="pacom-tab" aria-selected="${c==="open"}" data-wo-pill="open">进行中</button>
                        <button class="pacom-tab" aria-selected="${c==="resolved"}" data-wo-pill="resolved">已解决</button>
                        <button class="pacom-tab" aria-selected="${c==="closed"}" data-wo-pill="closed">已关闭</button>
                        ${t.mode==="demo"?`<button class="pacom-tab" aria-selected="${c==="cancelled"}" data-wo-pill="cancelled">已取消</button>`:""}
                      </div>
                    </div>
                    <span class="pacom-row-sub">共 ${S.length} 条工单</span>
                  </div>
                  ${S.length===0?'<div class="pacom-empty-state"><strong>暂无符合条件的运维工单</strong><span>可在「实时告警」中一键将告警转为运维工单。</span></div>':`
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
                            ${S.map(I=>{const N=Ne(I.deviceId),te=Se(I),y=!!(!r||te.cancelled||I.status==="closed");return`
                                  <tr>
                                    <td>
                                      <div style="font-weight:500; display:flex; align-items:center; gap:6px;">
                                        <span>${a(I.title)}</span>
                                        ${te.cancelled?'<span class="pacom-badge pacom-badge--neutral">已取消</span>':""}
                                      </div>
                                      <div class="pacom-row-sub">${a(I.description)} ｜ <code>${a(I.id)}</code></div>
                                    </td>
                                    <td>
                                      <div style="font-weight:500;">${a(N.name)}</div>
                                      <div class="pacom-row-sub">${a(N.zone)}</div>
                                    </td>
                                    <td>
                                      <div style="font-weight:500;"><code>${a(te.cmmsNo)}</code> <span class="pacom-badge pacom-badge--online">已同步</span></div>
                                      <div class="pacom-row-sub">${a(te.assigneeGroup)} ｜ 预估 ${a(te.estCost)}</div>
                                    </td>
                                    <td>
                                      <div style="display:flex; justify-content:flex-end; gap:6px; align-items:center;">
                                        <select class="pacom-select" name="woStatusList-${a(I.id)}" data-wo-status="${a(I.id)}" aria-label="更新工单状态" ${y?"disabled":""}>
                                          ${["open","assigned","in_progress","resolved","closed"].map(Z=>`<option value="${Z}" ${I.status===Z?"selected":""}>${da[Z]}</option>`).join("")}
                                          ${t.mode==="demo"?`<option value="cancelled" ${te.cancelled?"selected":""}>已取消</option>`:""}
                                        </select>
                                        <button class="pacom-btn" data-expand-wo="${a(I.id)}">进入详情 →</button>
                                      </div>
                                    </td>
                                  </tr>
                                  ${le===I.id?`
                                      <tr class="pacom-table-detail-row">
                                        <td colspan="4">
                                          <form data-close-wo-form="${a(I.id)}" style="display:flex; flex-direction:column; gap:8px; padding:12px; border-radius:12px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-xs);">
                                            <strong style="font-size:13px; font-weight:500;">流转至「${da[Le]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
                                            <div style="display:grid; grid-template-columns:1fr 1fr 140px; gap:8px;">
                                              <input class="pacom-input" name="cause" placeholder="故障根因（如：Modbus 端子松动）" value="${a(te.cause??"")}" required />
                                              <input class="pacom-input" name="solution" placeholder="处置方案（如：紧固端子并重启采集确认回读）" value="${a(te.solution??"")}" required />
                                              <input class="pacom-input" name="actualCost" placeholder="实际费用（如 ¥380）" value="${a(te.actualCost==="--"?"":te.actualCost)}" />
                                            </div>
                                            <div style="display:flex; justify-content:flex-end; gap:8px;">
                                              <button class="pacom-btn" type="button" data-cancel-close-wo="1">取消</button>
                                              <button class="pacom-btn pacom-btn--primary" type="submit" ${r?"":"disabled"}>保存并更新状态</button>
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
    `,Da(e,{onToggle:()=>{b=!b,J(),b&&e.querySelector("[data-global-space-search]")?.focus()},onSearch:x=>{v=x,J();const I=e.querySelector("[data-global-space-search]");I&&(I.focus(),I.setSelectionRange(x.length,x.length))},onPick:x=>{h=x,b=!1,ye.clear(),ne=null,ue=null,Ee=null,le=null,F="",_="",Oe()}}),e.querySelectorAll("[data-main-tab]").forEach(x=>{x.addEventListener("click",()=>{A=x.dataset.mainTab??"alarms",F="",J()})}),e.querySelectorAll("[data-kpi-filter]").forEach(x=>{x.addEventListener("click",()=>{const I=x.dataset.kpiFilter;F="",I==="workorders"?(A="workorders",c=c==="open"?"all":"open"):(I==="active"||I==="acknowledged")&&(A="alarms",$=$===I?"all":I),J()})}),e.querySelectorAll("[data-status-pill]").forEach(x=>{x.addEventListener("click",()=>{$=x.dataset.statusPill??"all",J()})}),e.querySelectorAll("[data-wo-pill]").forEach(x=>{x.addEventListener("click",()=>{c=x.dataset.woPill??"all",J()})}),e.querySelector("[data-refresh-alarms]")?.addEventListener("click",()=>{F="",Oe()}),e.querySelector("[data-toggle-group]")?.addEventListener("click",()=>{E=!E,J()}),e.querySelector("[data-severity-filter]")?.addEventListener("change",x=>{K=x.currentTarget.value,J()}),e.querySelector("[data-alarm-sort]")?.addEventListener("change",x=>{ee=x.currentTarget.value??"impact",J()}),e.querySelector("[data-alarm-search]")?.addEventListener("input",x=>{const I=x.currentTarget,N=I.selectionStart??I.value.length;j=I.value,J();const te=e.querySelector("[data-alarm-search]");te&&(te.focus(),te.setSelectionRange(N,N))}),e.querySelectorAll("[data-check-alarm]").forEach(x=>{x.addEventListener("change",()=>{if(!r)return;const I=x.dataset.checkAlarm;I&&(x.checked?ye.add(I):ye.delete(I),J())})}),e.querySelector("[data-batch-ack]")?.addEventListener("click",async()=>{if(!r)return;_="";const x=new Set(w.filter(N=>N.status==="active"&&!Ie.has(N.id)).map(N=>N.id)),I=Array.from(ye).filter(N=>x.has(N));if(I.length===0){ye.clear(),J();return}try{for(const N of I)await t.acknowledgeAlarm(N,"告警中心批量确认"),xe.set(N,"批量确认处置");ye.clear(),F=`已批量确认 ${I.length} 条告警，未来 24 小时持续校验无复发。`,await Oe()}catch(N){_=N instanceof Error?N.message:String(N),J()}}),e.querySelectorAll("[data-expand-alarm]").forEach(x=>{x.addEventListener("click",()=>{const I=x.dataset.expandAlarm??null;ne=ne===I?null:I,Ee=null,J()})}),e.querySelectorAll("[data-expand-wo]").forEach(x=>{x.addEventListener("click",()=>{const I=x.dataset.expandWo??null;ue=ue===I?null:I,J()})}),e.querySelectorAll("[data-run-ftt]").forEach(x=>{x.addEventListener("click",()=>{const I=w.find(N=>N.id===x.dataset.runFtt);I&&W(I)})}),e.querySelectorAll("[data-open-snooze]").forEach(x=>{x.addEventListener("click",()=>{r&&(Ee=x.dataset.openSnooze??null,J())})}),e.querySelector("[data-cancel-snooze]")?.addEventListener("click",()=>{Ee=null,J()}),e.querySelectorAll("[data-snooze-form]").forEach(x=>{x.addEventListener("submit",I=>{if(I.preventDefault(),!r)return;const N=x.dataset.snoozeForm;if(!N)return;const te=new FormData(x),y=String(te.get("duration")??"24h"),Z=String(te.get("reason")??"").trim()||"现场核查中";Ie.set(N,{duration:y,reason:Z}),ye.delete(N),Ee=null,F=`已限时忽略该告警（${y} ｜ ${Z}），可在「已忽略」页签中随时恢复。`,J()})}),e.querySelectorAll("[data-unsnooze]").forEach(x=>{x.addEventListener("click",()=>{if(!r)return;const I=x.dataset.unsnooze;I&&(Ie.delete(I),F="已恢复该告警的实时监控。",J())})}),e.querySelectorAll("[data-go-ts]").forEach(x=>{x.addEventListener("click",()=>{const I=x.dataset.goTs??"";window.location.hash=`#analysis?tab=timeseries&device=${encodeURIComponent(I)}`})}),e.querySelectorAll("[data-locate-home]").forEach(x=>{x.addEventListener("click",()=>{const I=x.dataset.locateHome??"";window.location.hash=I?`#home?device=${encodeURIComponent(I)}`:"#home"})}),e.querySelectorAll("[data-mark-actioned]").forEach(x=>{x.addEventListener("click",async()=>{if(!r)return;_="";const I=x.dataset.markActioned;try{await t.acknowledgeAlarm(I,"现场自处理完成（Mark Actioned）"),xe.set(I,"现场自处理完成"),ye.delete(I),F="已标记处置完成，系统将在未来 24 小时持续校验是否复发。",await Oe()}catch(N){_=N instanceof Error?N.message:String(N),J()}})}),e.querySelectorAll("[data-to-wo]").forEach(x=>{x.addEventListener("click",async()=>{if(!r)return;_="";const I=w.find(N=>N.id===x.dataset.toWo);if(I)try{await t.createWorkOrder({floorId:I.floorId,deviceId:I.deviceId,alarmId:I.id,title:`处置告警：${I.title}`,description:I.message}),F=`已将「${I.title}」转为运维工单并同步 CMMS。`,await Oe()}catch(N){_=N instanceof Error?N.message:String(N),J()}})}),e.querySelectorAll("[data-wo-status]").forEach(x=>{x.addEventListener("change",async()=>{if(!r)return;const I=x.dataset.woStatus,N=x.value;if(_="",N==="cancelled"){if(t.mode!=="demo")return;const te=f.find(y=>y.id===I);if(te){const y=Se(te);y.cancelled=!0,y.history.unshift({at:"刚刚",text:"将工单标记为「已取消」（不计入已关闭闭环率）"}),F="工单已移入「已取消」分类并锁定编辑。",J()}return}if(N==="resolved"||N==="closed"){le=I,Le=N,J();return}try{await t.updateWorkOrderStatus(I,N);const te=f.find(y=>y.id===I);te&&Se(te).history.unshift({at:"刚刚",text:`状态变更为「${da[N]}」`}),F="工单状态已更新并写入审计日志。",await Oe()}catch(te){_=te instanceof Error?te.message:String(te),await Oe()}})}),e.querySelector("[data-cancel-close-wo]")?.addEventListener("click",()=>{le=null,J()}),e.querySelectorAll("[data-close-wo-form]").forEach(x=>{x.addEventListener("submit",async I=>{if(I.preventDefault(),!r)return;const N=x.dataset.closeWoForm,te=new FormData(x),y=String(te.get("cause")??"").trim(),Z=String(te.get("solution")??"").trim(),$e=String(te.get("actualCost")??"").trim();try{await t.updateWorkOrderStatus(N,Le);const ge=f.find(be=>be.id===N);if(ge){const be=Se(ge);be.cause=y,be.solution=Z,$e&&(be.actualCost=$e),be.history.unshift({at:"刚刚",text:`流转至「${da[Le]}」｜ 根因：${y}`})}le=null,ue=N,F=`工单已更新为「${da[Le]}」，根因与方案已沉淀归档。`,await Oe()}catch(ge){_=ge instanceof Error?ge.message:String(ge),J()}})}),e.querySelectorAll("[data-wo-task]").forEach(x=>{x.addEventListener("change",()=>{if(!r)return;const I=f.find(y=>y.id===x.dataset.woTask);if(!I)return;const te=Se(I).tasks.find(y=>y.id===x.dataset.taskId);te&&(te.done=x.checked),J()})})}await Oe()}const qs=oe("chevron-down",12),vn=[{id:"energy",label:"能源",desc:"分项能耗、峰谷负荷与节能基线对比"},{id:"environment",label:"环境",desc:"ASHRAE 舒适带、室内温湿度与 CO₂ 空气质量"},{id:"occupancy",label:"占用",desc:"工位与会议室空间利用率分析"},{id:"health",label:"设备健康",desc:"在线率、通信延迟与数采断流分布"},{id:"carbon",label:"碳排放",desc:"等效碳排强度与节能减碳基线"}],Ds={energy:{title:"分项能耗构成与节能估算",summary:"已实现月度节省约 ¥ 1,420（潜在可再挖潜 ¥ 680），主要来自非占用时段暖通降载。",items:[{name:"暖通空调系统",pct:54.2,detail:"1,206 kWh",color:"var(--pacom-accent-solid)"},{name:"智能照明回路",pct:28.6,detail:"637 kWh",color:"var(--pacom-brand)"},{name:"实验仪器与插座",pct:12.4,detail:"276 kWh",color:"var(--pacom-status-online)"},{name:"网关与公共设施",pct:4.8,detail:"107 kWh",color:"var(--pacom-text-muted)"}]},environment:{title:"ASHRAE 舒适带与室内空气质量",summary:"全天温湿度综合达标率 96.2%，室内空间 CO₂ 全程低于 650 ppm。",items:[{name:"温度舒适区间（22–25°C）",pct:96.2,detail:"均温 23.4°C",color:"var(--pacom-status-online)"},{name:"相对湿度达标（40–60%）",pct:94.5,detail:"均湿 51%",color:"var(--pacom-accent-solid)"},{name:"室内 CO₂ 优良（<600 ppm）",pct:98.1,detail:"峰值 540 ppm",color:"var(--pacom-brand)"}]},occupancy:{title:"空间类型利用率分布",summary:"工作日 09:30–17:30 为使用高峰，午间与晚间具备进一步节能空间。",items:[{name:"东侧实验区",pct:74,detail:"高频使用",color:"var(--pacom-accent-solid)"},{name:"702 会议室",pct:62,detail:"日均 4.8 小时",color:"var(--pacom-brand)"},{name:"西侧办公区",pct:52,detail:"弹性工位",color:"var(--pacom-status-online)"}]},health:{title:"子系统在线与通信健康度",summary:"边缘网关与照明/传感链路运行稳定，1 台 VAV 离线待复核。",items:[{name:"照明与调光回路",pct:100,detail:"全部在线",color:"var(--pacom-status-online)"},{name:"环境传感网络",pct:100,detail:"延迟 18 ms",color:"var(--pacom-accent-solid)"},{name:"暖通末端控制",pct:50,detail:"1 台离线",color:"var(--pacom-status-warning)"}]},carbon:{title:"碳排放来源拆解",summary:"按华南电网排放因子折算，本周期较基线减少碳排约 86 kgCO₂e。",items:[{name:"暖通制冷碳排",pct:54.2,detail:"634 kgCO₂e",color:"var(--pacom-accent-solid)"},{name:"照明用电碳排",pct:28.6,detail:"335 kgCO₂e",color:"var(--pacom-brand)"},{name:"设备与基础负荷",pct:17.2,detail:"201 kgCO₂e",color:"var(--pacom-text-muted)"}]}},Bs=[{name:"14:00–16:00 峰值时段（主空调主机 + FCU）",pct:88,detail:"峰值 42.6 kW",color:"var(--pacom-status-warning)"},{name:"10:00–12:00 上午高峰（实验区全负荷）",pct:76,detail:"36.8 kW",color:"var(--pacom-accent-solid)"},{name:"19:00–21:00 晚间值守（基础照明与通风）",pct:29,detail:"14.2 kW",color:"var(--pacom-status-online)"}],ta=["#0088cc","#2e9461","#d97706","#6d4aff","#c2410c","#202a44"];function zs(e,t){const n=Number(String(e).replaceAll(",","")),o=t??"";return Number.isFinite(n)?o==="kWh"&&Math.abs(n)>=1e4?{value:(n/1e3).toFixed(1),unit:"MWh",title:`精确值：${n.toLocaleString("en-US")} kWh`}:{value:Number.isInteger(n)?n.toLocaleString("en-US"):n.toLocaleString("en-US",{maximumFractionDigits:1}),unit:o,title:`${n.toLocaleString("en-US")} ${o}`.trim()}:{value:e,unit:o,title:`${e} ${o}`.trim()}}function Rs(e,t){const n=Math.max(...e.series.map(w=>Math.max(w.value,w.baseline??0)),1),o=46,l=34,d=36,r=Math.max(e.series.length*(o+l)+d*2,620),u=228,m=184,h=132,b=[0,.25,.5,.75,1].map(w=>{const f=Math.round(m-w*h);return`<line x1="${d-8}" y1="${f}" x2="${r-18}" y2="${f}" stroke="oklch(85.12% 0 107 / 0.55)" stroke-dasharray="${w===0?"0":"3 3"}" />`}).join(""),v=e.series.map((w,f)=>{const L=d+f*(o+l),A=Math.max(8,Math.round(w.value/n*h)),$=m-A,c=typeof w.baseline=="number"&&w.value>w.baseline*1.08,K=c?`<rect x="${L-8}" y="34" width="${o+16}" height="${m-34}" rx="8" fill="oklch(58.53% 0.2203 26.56 / 0.09)" />`:"",ee=typeof w.baseline=="number"?`<line x1="${L-5}" y1="${Math.round(m-w.baseline/n*h)}" x2="${L+o+5}" y2="${Math.round(m-w.baseline/n*h)}" stroke="var(--pacom-brand)" stroke-width="1.5" stroke-dasharray="3 2" opacity="0.6" />`:"",E=t&&(c||f===1)?`<g><title>${c?"事件：告警触发 / 负荷超基线":"事件：执行节能排程下发"}</title><circle cx="${L+o/2}" cy="18" r="7" fill="${c?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"}" /><text x="${L+o/2}" y="21" text-anchor="middle" font-size="8.5" font-weight="500" fill="#fff">${c?"!":"S"}</text></g>`:"",j=w.value>=1e4?`${(w.value/1e3).toFixed(1)}k`:w.value.toLocaleString("en-US");return`
        ${K}
        ${ee}
        ${E}
        <g>
          <title>${a(w.label)}：实测 ${w.value.toLocaleString("en-US")} ${a(e.unit)}${w.baseline!==void 0?` / 基线 ${w.baseline.toLocaleString("en-US")} ${a(e.unit)}`:""}</title>
          <rect x="${L}" y="${$}" width="${o}" height="${A}" rx="7" fill="${c?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"}" opacity="0.88" />
        </g>
        <text x="${L+o/2}" y="${$-8}" text-anchor="middle" font-size="11" font-weight="500" fill="var(--pacom-text-primary)">${j}</text>
        <text x="${L+o/2}" y="${m+22}" text-anchor="middle" font-size="11" fill="var(--pacom-text-secondary)">${a(w.label)}</text>
      `}).join("");return`
    <svg viewBox="0 0 ${r} ${u}" style="width:100%; height:232px; display:block;" role="img" aria-label="${a(e.category)} 趋势图">
      ${b}
      ${v}
    </svg>
  `}function Ps(e,t){const n=e.connectivity==="offline";if(e.category==="hvac"){const o=Number(e.telemetry.setpoint?.value??24);return[{id:`${e.id}:temp`,deviceId:e.id,deviceName:e.name,pointKey:"temp",label:"室内温度",unit:"°C",points:n?[23.8,24,24.1,null,null,null,null,null]:[o+.8,o+.6,o+.3,o,o-.2,o+.1,o+.2,o],offline:n,colorIdx:t},{id:`${e.id}:setpoint`,deviceId:e.id,deviceName:e.name,pointKey:"setpoint",label:"设定温度",unit:"°C",points:n?[24,24,24,null,null,null,null,null]:[o,o,o,o,o,o,o,o],offline:n,colorIdx:t+1},{id:`${e.id}:valve`,deviceId:e.id,deviceName:e.name,pointKey:"valve",label:"冷阀开度",unit:"%",points:n?[42,46,51,null,null,null,null,null]:[20,24,38,62,74,68,52,30],offline:n,colorIdx:t+2}]}if(e.category==="lighting"){const o=Number(e.telemetry.dimming?.value??60);return[{id:`${e.id}:dimming`,deviceId:e.id,deviceName:e.name,pointKey:"dimming",label:"回路亮度",unit:"%",points:[0,0,Math.round(o*.8),o,o,Math.round(o*.6),o,Math.round(o*.9)],offline:n,colorIdx:t},{id:`${e.id}:power`,deviceId:e.id,deviceName:e.name,pointKey:"power",label:"实时功率",unit:"W",points:[12,12,220,285,290,175,280,245],offline:n,colorIdx:t+1}]}if(e.category==="sensor"){const o=Number(e.telemetry.temp?.value??23.4);return[{id:`${e.id}:temp`,deviceId:e.id,deviceName:e.name,pointKey:"temp",label:"室内温度",unit:"°C",points:[o-.5,o-.3,o,o+.3,o+.5,o+.2,o+.1,o],offline:n,colorIdx:t},{id:`${e.id}:co2`,deviceId:e.id,deviceName:e.name,pointKey:"co2",label:"CO₂ 浓度",unit:"ppm",points:[410,415,440,520,580,540,495,430],offline:n,colorIdx:t+1},{id:`${e.id}:humidity`,deviceId:e.id,deviceName:e.name,pointKey:"humidity",label:"相对湿度",unit:"%RH",points:[49,50,51,52,53,51,50,49],offline:n,colorIdx:t+2}]}return[{id:`${e.id}:latency`,deviceId:e.id,deviceName:e.name,pointKey:"latency",label:"心跳延迟",unit:"ms",points:[16,18,17,19,18,17,18,18],offline:n,colorIdx:t}]}function Ts(e){const t=e.points.filter(u=>typeof u=="number");if(!t.length)return{min:"-",avg:"-",max:"-",curr:"离线"};const n=Math.min(...t),o=Math.max(...t),l=t.reduce((u,m)=>u+m,0)/t.length,d=e.points[e.points.length-1],r=u=>Math.abs(u)<100&&!Number.isInteger(u)?u.toFixed(1):Math.round(u).toString();return{min:r(n),avg:l.toFixed(Math.abs(l)<100?1:0),max:r(o),curr:typeof d=="number"?r(d):"离线"}}function _s(e,t,n){const o=["00:00","03:00","06:00","09:00","12:00","15:00","18:00","21:00"];if(!e.length)return'<div class="pacom-empty-state"><strong>尚未勾选设备测点</strong><span>请在左侧展开设备并勾选 1 个或多个测点以开始多点时序对比。</span></div>';const l=(r,u)=>{const $=[];for(const le of r)for(const Le of le.points)typeof Le=="number"&&$.push(Le);const c=$.length?Math.min(...$)*.92:0,K=$.length?Math.max(...$)*1.08:100,ee=Math.max(K-c,1),E=[0,.5,1].map(le=>{const Le=Math.round(26+106*(1-le)),ye=(c+ee*le).toFixed(ee<15?1:0);return`
          <line x1="44" y1="${Le}" x2="662" y2="${Le}" stroke="oklch(85.12% 0 107 / 0.5)" stroke-dasharray="${le===0?"0":"3 3"}" />
          <text x="38" y="${Le+3}" text-anchor="end" font-size="10" fill="var(--pacom-text-secondary)">${ye}</text>
        `}).join(""),j=o.map((le,Le)=>`<text x="${44+Le/(o.length-1)*618}" y="152" text-anchor="middle" font-size="10" fill="var(--pacom-text-secondary)">${le}</text>`).join(""),ne=r.map((le,Le)=>{const ye=ta[(le.colorIdx+Le)%ta.length],Ie=le.points,xe=[];let Ae=44,ke=26+106/2,V=!1;Ie.forEach((Q,T)=>{const F=44+T/(Ie.length-1)*618;if(typeof Q=="number"){const _=26+106*(1-(Q-c)/ee);xe.push(`${F.toFixed(1)},${_.toFixed(1)}`),Ae=F,ke=_}else V=!0});const Y=n?Ie.map((Q,T)=>{if(typeof Q!="number")return null;const F=44+T/(Ie.length-1)*618,pe=26+106*(1-(Q*.96-c)/ee);return`${F.toFixed(1)},${pe.toFixed(1)}`}).filter(Boolean).join(" "):"";return`
          ${Y?`<polyline fill="none" stroke="${ye}" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.42" points="${Y}" />`:""}
          ${xe.length?`<polyline fill="none" stroke="${ye}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="${xe.join(" ")}" />`:""}
          ${V?`<line x1="${Ae.toFixed(1)}" y1="${ke.toFixed(1)}" x2="662" y2="${ke.toFixed(1)}" stroke="var(--pacom-status-offline)" stroke-width="1.6" stroke-dasharray="4 4" /><text x="658" y="${ke-6}" text-anchor="end" font-size="10" fill="var(--pacom-status-warning)">No Data（断流离线）</text>`:""}
        `}).join(""),ue=`
      <g><title>09:00 自动执行早间预冷排程</title><circle cx="${44+3/7*618}" cy="12" r="6" fill="var(--pacom-accent-solid)" /><text x="${44+3/7*618}" y="14.8" text-anchor="middle" font-size="7.5" font-weight="500" fill="#fff">S</text></g>
      <g><title>15:00 VAV-02 通信离线告警</title><circle cx="${44+5/7*618}" cy="12" r="6" fill="var(--pacom-status-warning)" /><text x="${44+5/7*618}" y="15" text-anchor="middle" font-size="8" fill="#fff">!</text></g>
    `,Ee=r.map((le,Le)=>{const ye=ta[(le.colorIdx+Le)%ta.length],Ie=Ts(le);return`
          <tr>
            <td><span style="display:inline-flex; align-items:center; gap:6px;"><span style="width:7px; height:7px; border-radius:50%; background:${ye};"></span>${a(le.deviceName)} ｜ ${a(le.label)}</span></td>
            <td><strong>${a(Ie.curr)}</strong> <span class="pacom-row-sub">${a(le.unit)}</span></td>
            <td>${a(Ie.min)} <span class="pacom-row-sub">${a(le.unit)}</span></td>
            <td>${a(Ie.avg)} <span class="pacom-row-sub">${a(le.unit)}</span></td>
            <td>${a(Ie.max)} <span class="pacom-row-sub">${a(le.unit)}</span></td>
          </tr>`}).join("");return`
      <div class="pacom-card" style="padding:14px 16px; gap:10px;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
          <strong style="font-size:13px; font-weight:500;">${a(u)}</strong>
          <div style="display:flex; gap:10px; flex-wrap:wrap; font-size:12px;">
            ${r.map((le,Le)=>`<span style="display:inline-flex; align-items:center; gap:5px;"><span style="width:8px; height:8px; border-radius:50%; background:${ta[(le.colorIdx+Le)%ta.length]};"></span>${a(le.deviceName)}｜${a(le.label)}</span>`).join("")}
          </div>
        </div>
        <svg viewBox="0 0 680 158" style="width:100%; height:158px; display:block;">
          ${E}
          ${j}
          ${ue}
          ${ne}
        </svg>
        <div class="pacom-table-wrap" style="border-top:var(--hw) solid var(--pacom-border-subtle); padding-top:6px;">
          <table class="pacom-table" style="font-size:12px;">
            <thead><tr><th>测点</th><th>当前值</th><th>最小值 (Min)</th><th>平均值 (Avg)</th><th>最大值 (Max)</th></tr></thead>
            <tbody>${Ee}</tbody>
          </table>
        </div>
      </div>
    `};if(t==="shared")return l(e,"单图叠合对比（Shared）");const d=new Map;for(const r of e){const u=d.get(r.unit)??[];u.push(r),d.set(r.unit,u)}return Array.from(d.entries()).map(([r,u])=>l(u,`按单位分组泳道（${r}）`)).join("")}function Os(e){const t=[["时段",`数值 (${e.unit})`,`基线 (${e.unit})`].join(","),...e.series.map(d=>[d.label,String(d.value),d.baseline!==void 0?String(d.baseline):""].join(","))],n=new Blob([`\uFEFF${t.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),o=URL.createObjectURL(n),l=document.createElement("a");l.href=o,l.download=`pacom-${e.category}-${e.range}.csv`,l.click(),URL.revokeObjectURL(o)}function Ns(e){const t=["00:00","03:00","06:00","09:00","12:00","15:00","18:00","21:00"],n=["时间",...e.map(u=>`${u.deviceName}｜${u.label}(${u.unit})`)].join(","),o=t.map((u,m)=>[u,...e.map(h=>String(h.points[m]??"No Data"))].join(",")),l=new Blob([`\uFEFF${[n,...o].join(`
`)}`],{type:"text/csv;charset=utf-8;"}),d=URL.createObjectURL(l),r=document.createElement("a");r.href=d,r.download="pacom-timeseries-export.csv",r.click(),URL.revokeObjectURL(d)}async function Us(e,t,n){const o=new URLSearchParams(window.location.hash.split("?")[1]??""),l=o.get("tab"),d=o.get("cat"),r=o.get("device"),u=o.get("points"),m=o.get("mode"),h=o.get("interval");let b=l==="timeseries"?"timeseries":d&&vn.some(ve=>ve.id===d)?d:"energy",v="7d",w="2026-11-16",f="2026-11-23";const L=await t.getSpatialTree(),A=Ht(L,n.scope),$=!!n.scope.allowedZoneIds?.length,c=t.mode!=="demo";function K(ve){if(A.projects.length===0)return{scope:{level:"all-projects"},scopeId:"",scopeLabel:"暂无授权空间",floorIds:[]};const fe=A.floors[0],S=fe?A.buildings.find(te=>te.id===fe.buildingId):A.buildings[0],ae=S?A.projects.find(te=>te.id===S.projectId):A.projects[0],x=()=>fe&&S&&ae?{scope:{level:"floor",projectId:ae.id,buildingId:S.id,floorId:fe.id},scopeId:fe.id,scopeLabel:`${ae.name} / ${S.name} / ${fe.name}`,floorIds:[fe.id]}:S&&ae?{scope:{level:"building",projectId:ae.id,buildingId:S.id},scopeId:S.id,scopeLabel:`${ae.name} / ${S.name}`,floorIds:[]}:{scope:{level:"project",projectId:ae.id},scopeId:ae.id,scopeLabel:ae.name,floorIds:[]};if(ve.level==="floor"){const te=A.floors.find(y=>y.id===ve.floorId);if(te){const y=A.buildings.find($e=>$e.id===te.buildingId),Z=y?A.projects.find($e=>$e.id===y.projectId):void 0;return{scope:{level:"floor",projectId:Z?.id??ve.projectId,buildingId:y?.id??ve.buildingId,floorId:te.id},scopeId:te.id,scopeLabel:[Z?.name,y?.name,te.name].filter(Boolean).join(" / "),floorIds:[te.id]}}return x()}if($)return x();if(ve.level==="building"){const te=A.buildings.find(y=>y.id===ve.buildingId);if(te){const y=A.projects.find(Z=>Z.id===te.projectId);return{scope:{level:"building",projectId:y?.id??ve.projectId,buildingId:te.id},scopeId:te.id,scopeLabel:[y?.name,`${te.name}（整栋）`].filter(Boolean).join(" / "),floorIds:A.floors.filter(Z=>Z.buildingId===te.id).map(Z=>Z.id)}}return x()}if(ve.level==="project"){const te=A.projects.find(y=>y.id===ve.projectId);if(te){const y=new Set(A.buildings.filter(Z=>Z.projectId===te.id).map(Z=>Z.id));return{scope:{level:"project",projectId:te.id},scopeId:te.id,scopeLabel:`${te.name}（全园区）`,floorIds:A.floors.filter(Z=>y.has(Z.buildingId)).map(Z=>Z.id)}}return x()}const I=A.projects[0],N=new Set(A.buildings.filter(te=>te.projectId===I.id).map(te=>te.id));return{scope:{level:"project",projectId:I.id},scopeId:I.id,scopeLabel:`${I.name}（全园区）`,floorIds:A.floors.filter(te=>N.has(te.buildingId)).map(te=>te.id)}}const ee=K(qa());let E=ee.scope,j=!1,ne="",ue=ee.scopeId,Ee=ee.scopeLabel,le=ee.floorIds,Le="chart",ye=!0,Ie="breakdown",xe=!1,Ae=null,ke=null,V=0,Y=0,Q=!1,T="",F=[];const _=new Map;let pe=[];const Se=new Set,Oe=new Set;let Ne=[];function W(ve){if(_.clear(),pe=[],c){Se.clear(),Oe.clear(),Ne=[];return}F.forEach((S,ae)=>{const x=Ps(S,ae);_.set(S.id,x),pe.push(...x)}),Se.clear(),Oe.clear();const fe=[];if(ve&&u?u.split(",").forEach(S=>{pe.some(ae=>ae.id===S)&&fe.push(S)}):ve&&r&&_.has(r)&&(_.get(r)??[]).slice(0,2).forEach(S=>fe.push(S.id)),!fe.length){const S=F.find(I=>I.category==="hvac"),ae=F.find(I=>I.category==="sensor"),x=F.find(I=>I.category==="lighting");S&&(_.get(S.id)??[]).slice(0,2).forEach(I=>fe.push(I.id)),ae&&(_.get(ae.id)??[]).slice(0,1).forEach(I=>fe.push(I.id)),x&&(_.get(x.id)??[]).slice(0,1).forEach(I=>fe.push(I.id)),fe.length||pe.slice(0,3).forEach(I=>fe.push(I.id))}fe.forEach(S=>Se.add(S)),F.filter((S,ae)=>ae<2||(_.get(S.id)??[]).some(x=>Se.has(x.id))).forEach(S=>Oe.add(S.id)),Ne=[{id:"fav-hvac",name:"空调温控与 CO₂ 联动对照",pointIds:pe.filter(S=>S.pointKey==="temp"||S.pointKey==="setpoint"||S.pointKey==="co2").slice(0,4).map(S=>S.id),mode:"grouped",interval:"1h"},{id:"fav-light",name:"照明回路亮度与功率对比",pointIds:pe.filter(S=>S.pointKey==="dimming"||S.pointKey==="power").slice(0,4).map(S=>S.id),mode:"grouped",interval:"15m"}]}async function J(ve){const fe=++Y,S=[...le],ae=await Promise.all(S.map(x=>t.getFloorDevices(x).catch(()=>[])));fe===Y&&(F=ae.flat(),W(ve))}await J(!0);let B=m==="shared"||m==="grouped"?m:"grouped",R=h==="15m"||h==="1h"||h==="1d"?h:"1h",O=!1,re="";function ze(){return v==="custom"&&!c?"30d":v==="custom"?"7d":v}async function Je(){const ve=++V,fe=ue,S=Ee;if(!fe){Ae=null,ke=null,Q=!1,T="",He();return}const ae=b==="timeseries"?"energy":b,x=ze();Q=!0,T="",He();try{const I=await t.getAnalysisReport(ae,x,fe);if(ve!==V)return;Ae=I,ke={scopeId:fe,scopeLabel:S,category:ae,range:x},Q=!1,He()}catch(I){if(ve!==V)return;Ae=null,ke=null,Q=!1,T=I instanceof Error?I.message:String(I),He()}}function He(){if(!ue){e.innerHTML=`
        <div class="pacom-shell">
          <header class="pacom-header">
            <div class="pacom-header-top">
              <div class="pacom-title-group">
                <h1 class="pacom-title">数据分析</h1>
                ${sa({tree:A,session:n,scope:E,isOpen:j,searchKeyword:ne})}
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
      `;return}const ve=b==="timeseries",fe=b==="timeseries"?"energy":b,S=ze(),ae=!!(!Q&&!T&&Ae&&ke&&ke.scopeId===ue&&ke.category===fe&&ke.range===S),x=vn.find(X=>X.id===fe)??vn[0],I=ae?Ae:null,N=E.level==="floor"?E.floorId:null,te=N?A.floors.find(X=>X.id===N):A.floors.find(X=>le.includes(X.id)&&!!X.plan?.imageUrl),y=I?I.zoneBreakdown.filter(X=>X.status==="warning"):[],Z=Ds[fe],$e=I?Math.max(...I.zoneBreakdown.map(X=>X.value),1):1,ge=pe.filter(X=>Se.has(X.id)),be=ve?!c&&!Q&&ge.length>0:ae;e.innerHTML=`
      <div class="pacom-shell">
        <header class="pacom-header">
          <div class="pacom-header-top">
            <div class="pacom-title-group">
              <h1 class="pacom-title">数据分析</h1>
              ${sa({tree:A,session:n,scope:E,isOpen:j,searchKeyword:ne})}
            </div>
            <div class="pacom-header-meta" style="flex-wrap:nowrap; flex-shrink:0;">
              <select class="pacom-select" name="analysisRange" data-range-select aria-label="选择时间范围" style="height:32px; width:108px;">
                <option value="today" ${v==="today"?"selected":""}>今日</option>
                <option value="7d" ${v==="7d"?"selected":""}>近 7 天</option>
                <option value="30d" ${v==="30d"?"selected":""}>近 30 天</option>
                ${c?"":`<option value="custom" ${v==="custom"?"selected":""}>自定义范围</option>`}
              </select>
              <button class="pacom-btn" data-export-csv="1" ${be?"":"disabled"}>导出 CSV</button>
              ${ve?"":`<button class="pacom-btn ${xe?"pacom-btn--primary":""}" data-toggle-canvas="1">${xe?"关闭对照":"空间对照"}</button>`}
            </div>
          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="分析维度">
            ${vn.map(X=>`<button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${b===X.id}" data-cat="${X.id}">${X.label}</button>`).join("")}
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${b==="timeseries"}" data-cat="timeseries">多点时序</button>
          </nav>
          ${v==="custom"?`
              <div class="pacom-header-toolbar" style="justify-content:flex-end;">
                <div style="display:inline-flex; align-items:center; gap:8px; font-size:12px;">
                  <span class="pacom-row-sub">自定义统计区间（最长支持 371 天）：</span>
                  <input class="pacom-input" name="customStart" type="date" style="width:136px; height:28px;" value="${a(w)}" data-custom-start />
                  <span class="pacom-row-sub">至</span>
                  <input class="pacom-input" name="customEnd" type="date" style="width:136px; height:28px;" value="${a(f)}" data-custom-end />
                </div>
              </div>`:""}
        </header>

        ${ve?c?`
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
                    <span class="pacom-row-sub">已选 ${ge.length} 个测点</span>
                  </div>
                  <div style="display:flex; flex-direction:column; gap:4px;">
                    <span class="pacom-row-sub">常用收藏视图</span>
                    ${Ne.map(X=>`<button type="button" class="pacom-btn" style="height:28px; justify-content:flex-start; font-size:12px;" data-load-fav="${a(X.id)}">${oe("star",14)}<span style="overflow:hidden;text-overflow:ellipsis;">${a(X.name)}</span></button>`).join("")}
                    <button type="button" class="pacom-btn pacom-btn--ghost" style="height:26px; font-size:12px;" data-save-fav="1">+ 保存当前为收藏</button>
                  </div>
                </div>
                <div class="pacom-list">
                  ${F.map(X=>{const je=_.get(X.id)??[],_e=Oe.has(X.id),dt=je.filter(St=>Se.has(St.id)).length;return`
                        <div style="display:flex; flex-direction:column; gap:2px;">
                          <button type="button" class="pacom-row" data-ts-expand="${a(X.id)}" style="cursor:pointer; justify-content:space-between;" title="${a(X.name)}">
                            <div style="display:flex; align-items:center; gap:6px; min-width:0; flex:1;">
                              <span style="display:inline-flex; transition:transform 140ms ease; transform:rotate(${_e?"0deg":"-90deg"}); opacity:0.65;">${qs}</span>
                              <div style="min-width:0; flex:1; text-align:left;">
                                <div class="pacom-row-title" style="font-size:13px;">${a(X.name)}</div>
                                <div class="pacom-row-sub">${je.length} 个测点 ｜ ${X.connectivity==="online"?"在线":"离线"}</div>
                              </div>
                            </div>
                            ${dt>0?`<span class="pacom-badge pacom-badge--accent">${dt}</span>`:""}
                          </button>
                          ${_e?`<div style="display:flex; flex-direction:column; gap:2px; padding-left:20px; padding-bottom:4px;">
                                  ${je.map(St=>{const at=Se.has(St.id),it=ta[St.colorIdx%ta.length];return`
                                        <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding:5px 8px; border-radius:var(--pacom-radius-sm); cursor:pointer; font-size:12px; background:${at?"var(--pacom-surface-recessed)":"transparent"};">
                                          <span style="display:inline-flex; align-items:center; gap:6px;">
                                            <input type="checkbox" name="tsPoint-${a(St.id)}" data-ts-point="${a(St.id)}" ${at?"checked":""} />
                                            <span style="width:7px; height:7px; border-radius:50%; background:${it};"></span>
                                            <span style="color:var(--pacom-text-primary);">${a(St.label)}</span>
                                          </span>
                                          <span class="pacom-row-sub">${a(St.unit)}</span>
                                        </label>`}).join("")}
                                </div>`:""}
                        </div>`}).join("")}
                </div>
              </aside>
              <div class="pacom-subnav-main" style="padding:2px 4px 24px;">
                ${re?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${a(re)}</span></div>`:""}
                <div class="pacom-section-head">
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    <h2 class="pacom-section-title">多测点实时遥测对比（Time Series）</h2>
                    <span class="pacom-row-sub" style="display:inline-flex; align-items:center; gap:6px;">${oe("clock",12)} 排程(S) ｜ ${oe("triangle-alert",12)} 告警(!) ｜ 虚线为断流/上周同期</span>
                  </div>
                  <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                    <label style="display:inline-flex; align-items:center; gap:6px; font-size:12px; color:var(--pacom-text-secondary); cursor:pointer;">
                      <span>对比上周同期</span>
                      <button type="button" class="pacom-switch" role="switch" aria-checked="${O}" data-ts-compare="1" aria-label="叠加对比上周同期曲线">
                        <span class="pacom-switch-thumb"></span>
                      </button>
                    </label>
                    <select class="pacom-select" name="tsInterval" data-ts-interval aria-label="采样粒度" style="height:28px; font-size:12px;">
                      <option value="15m" ${R==="15m"?"selected":""}>15 分钟</option>
                      <option value="1h" ${R==="1h"?"selected":""}>1 小时</option>
                      <option value="1d" ${R==="1d"?"selected":""}>1 天</option>
                    </select>
                    <div class="pacom-tabs">
                      <button class="pacom-tab" aria-selected="${B==="grouped"}" data-ts-mode="grouped">按单位分组</button>
                      <button class="pacom-tab" aria-selected="${B==="shared"}" data-ts-mode="shared">单图叠合</button>
                    </div>
                    <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-ts-share="1">复制分享链接</button>
                  </div>
                </div>
                ${_s(ge,B,O)}
              </div>
            </div>`:T?`
              <div class="pacom-content-page" style="padding:24px 4px;">
                <div class="pacom-alert-banner">分析报表加载失败：${a(T)}</div>
              </div>`:I?`
            <div class="pacom-content-page" style="padding:6px 4px 28px;">
              <div class="pacom-kpi-strip" role="region" aria-label="核心统计指标">
                ${I.kpis.map(X=>{const je=zs(X.value,X.unit);return`
                      <div class="pacom-kpi-cell" title="${a(je.title)}">
                        <span class="pacom-kpi-label">${a(X.label)}</span>
                        <div class="pacom-kpi-value">
                          <span>${a(je.value)}</span>
                          ${je.unit?`<span class="pacom-kpi-unit">${a(je.unit)}</span>`:""}
                        </div>
                        <span class="pacom-kpi-delta">${a(X.delta??"与基线持平")}</span>
                      </div>`}).join("")}
              </div>

              <section class="pacom-section">
                <div class="pacom-section-head">
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    <h2 class="pacom-section-title">${a(x?.label??"趋势")}趋势（${a(I.unit)}）</h2>
                    <span class="pacom-badge pacom-badge--online">数据完整度 99.4%</span>
                    <span class="pacom-row-sub">口径：${a(Ee)} ｜ 更新于 ${a(I.updatedAt.slice(5,16).replace("T"," "))}</span>
                  </div>
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    <label style="display:inline-flex; align-items:center; gap:6px; font-size:12px; color:var(--pacom-text-secondary); cursor:pointer;">
                      <span>叠加事件标记</span>
                      <button type="button" class="pacom-switch" role="switch" aria-checked="${ye}" data-toggle-events="1" aria-label="叠加告警与指令事件标记">
                        <span class="pacom-switch-thumb"></span>
                      </button>
                    </label>
                    <div class="pacom-tabs">
                      <button class="pacom-tab" aria-selected="${Le==="chart"}" data-chart-mode="chart">趋势图</button>
                      <button class="pacom-tab" aria-selected="${Le==="table"}" data-chart-mode="table">明细原表</button>
                    </div>
                  </div>
                </div>

                <div class="pacom-card" style="gap:10px;">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap;">
                    <span class="pacom-row-sub">
                      ${y.length>0?`关注：${y.map(X=>a(X.zoneName)).join("、")} 指标偏高，建议前往场景优化启停时段。`:`${a(x?.desc??"空间运行洞察")} ｜ ${a(Z.summary)}`}
                    </span>
                    <button class="pacom-btn pacom-btn--ghost" style="height:26px; padding:0 8px; font-size:12px;" data-go-strategy="1">去场景优化 →</button>
                  </div>
                  ${Le==="chart"?Rs(I,ye):`
                      <div class="pacom-table-wrap">
                        <table class="pacom-table">
                          <thead>
                            <tr>
                              <th>统计时段</th>
                              <th>实测值（${a(I.unit)}）</th>
                              <th>基线参考</th>
                              <th>状态</th>
                            </tr>
                          </thead>
                          <tbody>
                            ${I.series.map(X=>{const je=typeof X.baseline=="number"&&X.value>X.baseline*1.08;return`
                                  <tr>
                                    <td><strong>${a(X.label)}</strong></td>
                                    <td>${X.value.toLocaleString("en-US")}</td>
                                    <td>${X.baseline!==void 0?X.baseline.toLocaleString("en-US"):"-"}</td>
                                    <td><span class="pacom-badge ${je?"pacom-badge--warning":"pacom-badge--online"}">${je?"超基线":"正常"}</span></td>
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
                    <span class="pacom-row-sub">${I.zoneBreakdown.length} 个功能区</span>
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
                          ${I.zoneBreakdown.map(X=>{const je=Math.max(8,Math.round(X.value/$e*100));return`
                                <tr>
                                  <td style="font-weight:500;">${a(X.zoneName.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</td>
                                  <td style="width:140px;">
                                    <div style="height:6px; border-radius:999px; background:var(--pacom-surface-recessed); overflow:hidden;">
                                      <div style="width:${je}%; height:100%; border-radius:999px; background:${X.status==="warning"?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"};"></div>
                                    </div>
                                  </td>
                                  <td><strong>${X.value.toLocaleString("en-US")}</strong> <span class="pacom-row-sub">${a(X.unit)}</span></td>
                                  <td>
                                    <span class="pacom-badge ${X.status==="warning"?"pacom-badge--warning":"pacom-badge--online"}">
                                      ${X.status==="warning"?"偏高关注":"正常"}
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
                    <h2 class="pacom-section-title">${xe?`${a(te?.name??"当前范围")} 空间对照预览`:fe==="energy"&&Ie==="load"?"峰谷负荷分布（Load Profile）":Z.title}</h2>
                    ${!xe&&fe==="energy"?`
                        <div class="pacom-tabs">
                          <button class="pacom-tab" aria-selected="${Ie==="breakdown"}" data-energy-right="breakdown">分项构成</button>
                          <button class="pacom-tab" aria-selected="${Ie==="load"}" data-energy-right="load">峰谷负荷</button>
                        </div>`:`<span class="pacom-row-sub">${xe?"与首页状态独立":"当前周期结构占比"}</span>`}
                  </div>
                  <div class="pacom-card" style="flex:1; justify-content:center; gap:14px;">
                    ${xe?te?.plan?.imageUrl?`<img class="pacom-plan-img" src="${a(te.plan.imageUrl)}" alt="${a(te.name)} 平面图预览" style="max-height:240px; margin:0 auto;" />`:'<div class="pacom-empty-state"><strong>当前范围暂无平面图</strong><span>该楼层尚未上传平面图或当前选择为汇总范围。</span></div>':`
                        ${fe==="environment"?`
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
                        ${(fe==="energy"&&Ie==="load"?Bs:Z.items).map(X=>`
                            <div style="display:flex; flex-direction:column; gap:6px;">
                              <div style="display:flex; justify-content:space-between; align-items:center; font-size:13px;">
                                <span style="font-weight:500; color:var(--pacom-text-primary);">${X.name}</span>
                                <span class="pacom-row-sub">${X.detail} ｜ <strong style="color:var(--pacom-text-primary);">${X.pct}%</strong></span>
                              </div>
                              <div style="height:7px; border-radius:999px; background:var(--pacom-surface-recessed); overflow:hidden;">
                                <div style="width:${Math.min(100,X.pct)}%; height:100%; border-radius:999px; background:${X.color};"></div>
                              </div>
                            </div>`).join("")}`}
                  </div>
                </section>
              </div>
            </div>`:`
                <div class="pacom-content-page" style="padding:24px 4px;">
                  <div class="pacom-card">
                    <div class="pacom-empty-state">
                      <strong>正在加载 ${a(Ee)} 的分析报表…</strong>
                      <span>数据加载完成前已暂停图表与导出操作，避免跨范围错配。</span>
                    </div>
                  </div>
                </div>`}
      </div>
    `,Da(e,{onToggle:()=>{j=!j,He(),j&&e.querySelector("[data-global-space-search]")?.focus()},onSearch:X=>{ne=X,He();const je=e.querySelector("[data-global-space-search]");je&&(je.focus(),je.setSelectionRange(X.length,X.length))},onPick:X=>{const je=K(X);E=je.scope,ue=je.scopeId,Ee=je.scopeLabel,le=je.floorIds,j=!1,ke=null,J(!1),Je()}}),e.querySelectorAll("[data-cat]").forEach(X=>{X.addEventListener("click",()=>{b=X.dataset.cat??"energy",re="",b==="timeseries"?He():Je()})}),e.querySelector("[data-range-select]")?.addEventListener("change",X=>{v=X.currentTarget.value??"7d",Je()}),e.querySelector("[data-custom-start]")?.addEventListener("change",X=>{w=X.currentTarget.value}),e.querySelector("[data-custom-end]")?.addEventListener("change",X=>{f=X.currentTarget.value}),e.querySelectorAll("[data-chart-mode]").forEach(X=>{X.addEventListener("click",()=>{Le=X.dataset.chartMode??"chart",He()})}),e.querySelector("[data-toggle-events]")?.addEventListener("click",()=>{ye=!ye,He()}),e.querySelectorAll("[data-energy-right]").forEach(X=>{X.addEventListener("click",()=>{Ie=X.dataset.energyRight??"breakdown",He()})}),e.querySelector("[data-export-csv]")?.addEventListener("click",()=>{ve?!c&&!Q&&ge.length>0&&Ns(ge):ae&&I&&Os(I)}),e.querySelector("[data-toggle-canvas]")?.addEventListener("click",()=>{xe=!xe,He()}),e.querySelector("[data-go-strategy]")?.addEventListener("click",()=>{window.location.hash="#scenes"}),e.querySelectorAll("[data-ts-expand]").forEach(X=>{X.addEventListener("click",()=>{const je=X.dataset.tsExpand;je&&(Oe.has(je)?Oe.delete(je):Oe.add(je),He())})}),e.querySelectorAll("[data-ts-point]").forEach(X=>{X.addEventListener("change",()=>{const je=X.dataset.tsPoint;je&&(X.checked?Se.add(je):Se.delete(je),re="",He())})}),e.querySelectorAll("[data-ts-mode]").forEach(X=>{X.addEventListener("click",()=>{B=X.dataset.tsMode??"grouped",He()})}),e.querySelector("[data-ts-interval]")?.addEventListener("change",X=>{R=X.currentTarget.value??"1h",He()}),e.querySelector("[data-ts-compare]")?.addEventListener("click",()=>{O=!O,He()}),e.querySelector("[data-ts-share]")?.addEventListener("click",()=>{const je=`#analysis?tab=timeseries&points=${encodeURIComponent(Array.from(Se).join(","))}&mode=${B}&interval=${R}`,_e=`${window.location.origin}${window.location.pathname}${je}`;navigator.clipboard?.writeText&&navigator.clipboard.writeText(_e).catch(()=>{}),window.history.replaceState(null,"",je),re=`已复制分享链接（含 ${Se.size} 个测点、${B==="grouped"?"按单位分组":"单图叠合"}、${R} 粒度）。`,He()}),e.querySelectorAll("[data-load-fav]").forEach(X=>{X.addEventListener("click",()=>{const je=Ne.find(_e=>_e.id===X.dataset.loadFav);je&&(Se.clear(),je.pointIds.forEach(_e=>{Se.add(_e);const dt=_e.split(":")[0];dt&&Oe.add(dt)}),B=je.mode,R=je.interval,re=`已加载收藏视图「${je.name}」。`,He())})}),e.querySelector("[data-save-fav]")?.addEventListener("click",()=>{if(Se.size===0)return;const X=`自定义对比 #${Ne.length+1}（${Se.size} 测点）`;Ne.push({id:`fav-${Date.now()}`,name:X,pointIds:Array.from(Se),mode:B,interval:R}),re=`已保存当前时序配置为「${X}」。`,He()})}await Je()}function Po(e){return e.connectivity==="unknown"||!e.hardwareBinding&&e.connectivity!=="offline"}function To(e){const t=e.listSearch.trim().toLowerCase();return e.floorDevices.filter(n=>{const o=e.listStatusFilter;if((o==="online"||o==="offline")&&n.connectivity!==o||o==="waiting"&&!Po(n)||o==="unverified"&&n.physicalInstalled||e.listCategoryFilter!=="all"&&n.category!==e.listCategoryFilter)return!1;const l=n.hardwareBinding;return[n.name,e.getZoneLabel(n.logicalZoneId),l?.protocol,l?.networkAddress,l?.portOrChannel].some(d=>d?.toLowerCase().includes(t))})}function Vs(e,t,n){if(t.mode!==n||t.requestId!==e.requestId||t.kind!==e.kind||t.objectId!==e.objectId||!Array.isArray(t.results))throw new Error("回执与请求不匹配");const o=e.kind==="connection_probe"?[e.objectId]:e.deviceIds;if(new Map(t.results.map(u=>[u.targetId,u])).size!==t.results.length||t.results.some(u=>!o.includes(u.targetId)||!Number.isFinite(Date.parse(u.recordedAt))||!["queued","confirmed","failed"].includes(u.status)))throw new Error("回执目标或时间无效");const d=t.results.filter(u=>u.status==="confirmed").length,r=t.results.filter(u=>u.status==="failed").length;return{confirmed:d,failed:r,waiting:o.length-d-r,total:o.length}}function _o(e,t){const n=new Set(t.map(r=>r.id)),o=new Map;let l=0;for(const{matchedFloorId:r}of e)!r||!n.has(r)?l++:o.set(r,(o.get(r)??0)+1);const d=new Set([...o].filter(([,r])=>r>1).map(([r])=>r));return{ready:e.length>0&&!l&&!d.size&&e.every(r=>!r.file.type||r.file.type.startsWith("image/")),counts:o,duplicates:d,missing:l}}function Hs(e,t){if(!t)return e.name;const n=e.name.split(/\s+/),o=t.toUpperCase();return n.length>1&&(n[0]?.toUpperCase()===o||n[0]?.toUpperCase().endsWith(o)&&/^[A-Z]\d+F$/i.test(n[0]))?n.slice(1).join(" "):e.name}function ea(e,t,n=""){if(t?.level==="all-projects"&&e.projects.length>1)return t;const o=t&&t.level!=="all-projects"?t.projectId:n,l=e.projects.find(d=>d.id===o)??e.projects.find(d=>d.id===n)??e.projects[0];if(!l)return{level:"all-projects"};if(t?.level==="building"||t?.level==="floor"){const d=e.buildings.find(r=>r.id===t.buildingId&&r.projectId===t.projectId&&r.projectId===l.id);if(d)return t.level==="floor"&&e.floors.some(r=>r.id===t.floorId&&r.buildingId===d.id)?t:{level:"building",projectId:l.id,buildingId:d.id}}return{level:"project",projectId:l.id}}function kn(e,t){return e.buildings.filter(n=>t.level==="all-projects"||n.projectId===t.projectId&&(t.level==="project"||n.id===t.buildingId))}function aa(e,t,n=!1){const o=e.floors.find(r=>r.id===t);if(!o)return"";const l=e.buildings.find(r=>r.id===o.buildingId),d=n&&e.projects.find(r=>r.id===l?.projectId);return[d&&d.name,l?.name,o.name].filter(Boolean).join(" / ")}function Oo(e,t){const n=e.viewScope.level==="all-projects"&&e.tree.projects.find(o=>o.id===t.projectId);return[n&&n.name,t.name].filter(Boolean).join(" / ")}function Ws(e,t){const n=t==="device"?"新增设备":"新建分组",o=kn(e.tree,e.viewScope).map(l=>{const d=e.sortedBuildingFloors(l.id).reverse();return d.length?`<optgroup label="${a(Oo(e,l))}">
      ${d.map(r=>`<option value="${a(r.id)}">${a(l.name+" / "+r.name)}</option>`).join("")}
    </optgroup>`:""}).join("");return`<dialog class="dep-modal-scrim" data-modal-scrim aria-label="${n}">
    <form class="dep-modal-card dep-modal-card--sm" data-target-floor-form>
      <div class="dep-modal-head">
        <h3 class="dep-modal-title">${n}</h3>
        <button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${oe("x",16)}</button>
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
  </dialog>`}function Zs(e,t){const n=kn(e.tree,e.viewScope),o=e.activeNav==="device_marking"?"选择楼层，在对应图纸上标记设备。":e.activeNav==="device_groups"?"选择楼层，查看设备分组。":"选择楼层，查看设备网络和同步状态。";function l(d){const r=e.buildingDevicesByFloor.get(d.id)??[];if(e.activeNav==="device_groups"){const u=t.get(d.id);return u===void 0?"分组信息未提供":`${u} 个分组`}if(e.activeNav==="device_network"){const u=r.filter(m=>m.category==="gateway").length;return r.length?`${u} 网关 · ${r.length-u} 末端`:"暂无设备"}return d.plan?r.length?`${r.filter(u=>u.planPoint).length} / ${r.length} 台已标记`:"已传图 · 暂无设备":"待上传楼层图"}return`<section class="dep-floor-directory" aria-label="按楼宇选择楼层"><h3>选择楼层</h3><p class="pacom-row-sub">${o}</p>
    ${n.map(d=>{const r=e.sortedBuildingFloors(d.id).reverse();return`<section class="dep-directory-building"><header><h4>${a(Oo(e,d))}</h4><span>${r.length} 个楼层</span></header>
        ${r.length?`<div class="dep-directory-floors">${r.map(u=>{const m=l(u);return`<button type="button" data-deploy-floor="${a(u.id)}" aria-label="${a(aa(e.tree,u.id,!0))}，${a(m)}">
            <strong>${a(u.name)}</strong><small>${a(m)}</small></button>`}).join("")}</div>`:'<p class="pacom-row-sub">尚无可用楼层</p>'}</section>`}).join("")}
    ${n.length?"":'<p class="pacom-empty-state">当前范围尚无可用楼宇</p>'}</section>`}const Gs={};function No(e,t,n){const o=(l,d)=>`<button type="button" data-rail-scroll="${l}" aria-label="${d}">${oe("chevron-down",12)}</button>`;return`<nav class="dep-floor-rail" aria-label="楼层选择器">${o("up","向上滚动楼层")}<div class="dep-rail-scroll"><div class="dep-rail-list" role="group" aria-label="选择楼层"><span class="dep-rail-slider" aria-hidden="true"></span>${e.map(l=>`<button type="button" data-${n}="${a(l.id)}" data-rail-pick aria-label="${a(l.name)}" aria-pressed="${l.id===t}" tabindex="${l.id===t?0:-1}">${a(l.name.replace(/^(\d+)F$/i,"$1"))}</button>`).join("")}</div></div>${o("down","向下滚动楼层")}</nav>`}function Ks(e){const t=e.location;if(!t||!Number.isFinite(t.lng)||!Number.isFinite(t.lat)||Math.abs(t.lng)>180||Math.abs(t.lat)>90)return null;const n=t.crs==="GCJ02"?"GCJ02":"WGS84";return`${t.lng.toFixed(6)}, ${t.lat.toFixed(6)} (${n})`}function Ys(e,t){const n=e.location;if(!n||!Number.isFinite(n.lng)||!Number.isFinite(n.lat)||Math.abs(n.lng)>180||Math.abs(n.lat)>90)return null;const o=(Gs?.VITE_EXTERNAL_MAP_BASE_URL??"").trim();if(!o)return null;const l=n.crs==="GCJ02"?"GCJ02":"WGS84";if(o.includes("{lng}")||o.includes("{lat}"))return o.replaceAll("{lng}",encodeURIComponent(String(n.lng))).replaceAll("{lat}",encodeURIComponent(String(n.lat))).replaceAll("{name}",encodeURIComponent(e.name)).replaceAll("{crs}",encodeURIComponent(l));const d=o.includes("?")?"&":"?",r=new URLSearchParams({lng:String(n.lng),lat:String(n.lat),name:e.name,crs:l});return`${o}${d}${r}`}function vo(e,t,n=1){if(!e.naturalWidth||!e.naturalHeight||!t.clientHeight||!t.clientWidth)return;const o=.85*n*Math.min(t.clientWidth/e.naturalWidth,t.clientHeight/e.naturalHeight);e.style.width=`${e.naturalWidth*o}px`,e.style.height="auto",e.dataset.fitReady="true"}function Xs(e,t){const n=e.querySelector("[data-spatial-tree]"),o=n?.querySelector(".dep-tree-scene"),l=o?.querySelector("svg.dep-tree-edges"),d=e.querySelector(".dep-floor-workbench"),r=e.querySelector('[data-role="dep-stage"]'),u=e.querySelector(".dep-floor-rail"),m=u?.querySelector(".dep-rail-scroll"),h=Array.from(u?.querySelectorAll("[data-rail-pick]")??[]),b=h.find(ee=>ee.getAttribute("aria-pressed")==="true"),v=u?.querySelector(".dep-rail-slider");if(!o&&!d&&!r&&!u)return()=>{};v&&t.sliderY!==void 0&&(v.style.transition="none",v.style.transform=`translateY(${t.sliderY}px)`,v.getBoundingClientRect(),v.style.transition="");function w(){if(!o||!l)return;o.style.zoom=String(t.projectZoom);const ee=o.querySelector(".dep-tree-root");if(!ee)return;const E=o.getBoundingClientRect(),j=ee.getBoundingClientRect(),ne=t.projectZoom,ue=e.querySelector("[data-tree-zoom-label]");ue&&(ue.textContent=`${Math.round(100*ne)}%`);const Ee=Array.from(o.querySelectorAll(".dep-project-building-card")).map(le=>{const Le=le.getBoundingClientRect(),ye=j.right<Le.left,Ie=((ye?j.right:j.left+j.width/2)-E.left)/ne,xe=((ye?j.top+j.height/2:j.bottom)-E.top)/ne,Ae=((ye?Le.left:Le.left+Le.width/2)-E.left)/ne,ke=((ye?Le.top+Le.height/2:Le.top)-E.top)/ne;return`<path d="${ye?`M${Ie} ${xe} H${(Ie+Ae)/2} V${ke} H${Ae}`:`M${Ie} ${xe} V${(xe+ke)/2} H${Ae} V${ke}`}" class="${le.querySelector("[data-drill-building]")?.dataset.drillBuilding===t.activeBuilding?"is-active":""}"/>`}).join("");l.innerHTML!==Ee&&(l.innerHTML=Ee)}function f(){if(w(),b&&v&&(t.sliderY=b.offsetTop+(b.offsetHeight-32)/2,v.style.transform=`translateY(${t.sliderY}px)`),d){d.classList.toggle("is-detail-closed",!t.detail);const E=d.querySelector(".dep-fit-area");E&&d.querySelectorAll(".dep-zone-image img,.dep-boundary-map img").forEach(j=>vo(j,E,t.floorZoom))}const ee=r?.querySelector(".pacom-plan-img");ee&&r&&vo(ee,r)}function L(ee){if(!m)return;const E=m.getBoundingClientRect(),j=ee.getBoundingClientRect();j.top<E.top?m.scrollTop+=j.top-E.top:j.bottom>E.bottom&&(m.scrollTop+=j.bottom-E.bottom)}u?.addEventListener("keydown",ee=>{if(!(ee.target instanceof HTMLButtonElement))return;const E=h.indexOf(ee.target);if(E<0)return;const j={ArrowUp:E-1,ArrowDown:E+1,Home:0,End:h.length-1}[ee.key];if(j===void 0)return;ee.preventDefault();const ne=h[Math.max(0,Math.min(j,h.length-1))];h.forEach(ue=>{ue.tabIndex=ue===ne?0:-1}),ne.focus({preventScroll:!0}),L(ne)}),u?.querySelectorAll("[data-rail-scroll]").forEach(ee=>ee.onclick=()=>m?.scrollBy({top:(ee.dataset.railScroll==="up"?-1:1)*Math.max(44,(m?.clientHeight??88)-44),behavior:"smooth"})),e.querySelectorAll("[data-spatial-zoom]").forEach(ee=>ee.onclick=()=>{const E=o?"projectZoom":"floorZoom";t[E]=ee.dataset.spatialZoom==="reset"?1:Math.min(3,Math.max(.4,Math.round((t[E]+Number(ee.dataset.spatialZoom))*10)/10)),ee.dataset.spatialZoom==="reset"&&n&&n.scrollTo(0,0),f()});const A=d?.querySelector("[data-floor-inspector]"),$=()=>{A&&(A.textContent=t.detail?"收起详情":"展开详情",A.setAttribute("aria-expanded",String(t.detail)))};A&&(A.onclick=()=>{t.detail=!t.detail,$(),f()},$());const c=new ResizeObserver(f);[o,d,d?.querySelector(".dep-fit-area"),r,m].forEach(ee=>{ee&&c.observe(ee)});const K=new MutationObserver(()=>f());return d&&K.observe(d,{childList:!0,subtree:!0}),e.addEventListener("load",f,!0),n?.addEventListener("focusin",ee=>{const E=ee.target.closest(".dep-project-building-card");E&&(t.activeBuilding=E.querySelector("[data-drill-building]")?.dataset.drillBuilding),w()}),f(),b&&L(b),n?.scrollTo(t.scrollLeft??0,t.scrollTop??0),()=>{n&&(t.scrollLeft=n.scrollLeft,t.scrollTop=n.scrollTop),c.disconnect(),K.disconnect(),e.removeEventListener("load",f,!0)}}function Uo(){return`<div class="dep-spatial-tools" aria-label="画布工具"><button type="button" data-spatial-zoom="reset" aria-label="复位视角">${oe("rotate-ccw",16)}</button><i aria-hidden="true"></i><button type="button" data-spatial-zoom="0.2" aria-label="放大">${oe("plus",16)}</button><button type="button" data-spatial-zoom="-0.2" aria-label="缩小">${oe("minus",16)}</button></div>`}function Js(e){return{spatial:!!(e.createProject&&e.upsertBuilding&&e.upsertFloor&&e.upsertZone),createBuilding:!!e.createBuildingWithFloors,createDevice:!!e.createDeploymentDevice,manageDevice:!!(e.updateDeploymentDevice&&e.deleteDeploymentDevice),lightMarkers:!!(e.addLightMarker&&e.deleteLightMarker),meshRoles:!!e.updateMeshRole,edgeSync:!!e.syncEdgeGateway,deviceParams:!!e.saveDeviceParams,deviceGroups:!!(e.upsertDeviceGroup&&e.deleteDeviceGroup),floorDocs:!!e.attachFloorDoc,manageDocs:!!(e.deleteFloorDoc&&e.updateFloorDocCategory),manageConnections:!!(e.upsertConnection&&e.deleteConnection),restartEdge:!!e.restartEdgeService,stageSnapshot:!!e.saveDeliveryStageSnapshot,signOffDelivery:!!e.signOffDeliveryBatch,rejectDelivery:!!e.rejectDeliveryBatch,deferredFloors:!!e.toggleFloorDeferred}}function Et(e){return(e instanceof Error?e.message:String(e)).replace(/^\s*(?:400|401|403|404|409|500)\s+[A-Z_]+:\s*/i,"").trim()}const Va={project_config:{title:"项目配置",subtitle:"管理项目、楼宇、楼层图和功能区。",granularity:"project"},device_marking:{title:"设备标记",subtitle:"在楼层图上标记设备、灯点和回路，核对安装位置。",granularity:"floor"},device_list:{title:"设备清单",subtitle:"查看当前范围的设备、绑定关系和在线状态。",granularity:"floor"},device_groups:{title:"设备分组",subtitle:"维护端侧蓝牙 Mesh 自治联动组与云端业务分组，支持成员编排与群组试控。",granularity:"floor"},device_network:{title:"设备网络",subtitle:"查看无线蓝牙 Mesh 通信树与业务供能流向，执行网络体检与边缘网关同步。",granularity:"floor"},connections:{title:"系统接入",subtitle:"查看范围内的接入通道、端点和点位映射。",granularity:"floor"},acceptance:{title:"配置进度",subtitle:"核对本期楼层、待处理事项与交付记录。",granularity:"floor"}},On={pending:{label:"待测通",cls:"pacom-badge--neutral"},connected:{label:"已连通",cls:"pacom-badge--online"},degraded:{label:"通信降级",cls:"pacom-badge--warning"},disconnected:{label:"已断开",cls:"pacom-badge--critical"}},Ga={gateway:"网关 / 适配器",lighting:"照明回路",hvac:"暖通空调",sensor:"环境传感",meter:"智能电表"},Ea={lab:"实验区",office:"办公区",meeting:"会议室",corridor:"走廊 / 公区",utility:"机房 / 后勤",outdoor:"露台 / 活动区"},Wn=[{key:"sensor",label:"智能传感器",category:"sensor",defaultProxy:!0,defaultRelay:!1,hint:"建议每层启用 2–3 个 Proxy，空旷 20–30m 按需开 Relay"},{key:"panel_3",label:"三控开关面板",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"建议关闭 Proxy/Relay 防止广播干扰，自动生成回路灯点"},{key:"driver",label:"调光驱动器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"支持亮度调光，自动生成 1 个回路灯点"},{key:"breaker",label:"智能断路器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"用于非调光照明回路改造"},{key:"adapter",label:"蓝牙适配器",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"Mesh 网络收发中心，默认关闭 Proxy/Relay"},{key:"gateway",label:"边缘网关",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"承载云边同步与本地自治"},{key:"repeater",label:"纯中继器",category:"gateway",defaultProxy:!1,defaultRelay:!0,hint:"混凝土墙 / 拐角弱信号区专用中继，默认开启 Relay"},{key:"hvac",label:"空调内机",category:"hvac",defaultProxy:!1,defaultRelay:!1,hint:"经空调网关有线接入，不加入蓝牙 Mesh"},{key:"meter",label:"智能电表",category:"meter",defaultProxy:!1,defaultRelay:!1,hint:"经 485 / 通讯管理机有线接入"}],Vo=[{key:"lab_std",label:"标准实验层",items:[{suffix:"东侧实验区",category:"lab"},{suffix:"西侧实验区",category:"lab"},{suffix:"核心走廊与管井",category:"corridor"}]},{key:"office_std",label:"标准办公层",items:[{suffix:"开放办公区",category:"office"},{suffix:"会议室",category:"meeting"},{suffix:"公共走廊与茶水区",category:"corridor"}]},{key:"lobby_1f",label:"首层大堂",items:[{suffix:"入口大堂与展厅",category:"corridor"},{suffix:"配电与后勤机房",category:"utility"}]},{key:"roof_plant",label:"屋面设备层",items:[{suffix:"空调主机区",category:"utility"},{suffix:"水泵与排风设备区",category:"utility"}]}],Zn=["bacnet_ip","modbus_tcp","modbus_rtu","knx","mqtt","dali"],Qs=new Set(["bacnet_ip","modbus_tcp","modbus_rtu","knx"]);function oa(e){return!(e.category==="hvac"||e.category==="meter"||e.category!=="gateway"&&e.hardwareBinding&&Qs.has(e.hardwareBinding.protocol))}function Ho(e){return`mesh-${e.replace(/[^a-z0-9]/gi,"").slice(-4).toLowerCase()||"01"}`}function Xa(e,t){return e==="online"?{label:"在线",cls:"pacom-badge--online",dot:"pacom-dot--online"}:e==="degraded"?{label:"信号降级",cls:"pacom-badge--warning",dot:"pacom-dot--warning"}:e==="unknown"||!t?{label:"待入网",cls:"pacom-badge--neutral",dot:"pacom-dot--offline"}:{label:"离线",cls:"pacom-badge--critical",dot:"pacom-dot--critical"}}function bn(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面")||t.includes("屋顶")||t.includes("天面"))return 999;const n=t.match(/(-?\d+)/);if(!n)return 0;const o=Number(n[1]);return t.startsWith("B")||t.includes("地下")||t.includes("负")?-Math.abs(o):o}const bo={一:1,二:2,三:3,四:4,五:5,六:6,七:7,八:8,九:9,十:10,十一:11,十二:12,十三:13,十四:14,十五:15,十六:16,十七:17,十八:18,十九:19,二十:20,二十一:21,二十二:22,二十三:23,二十四:24,二十五:25},Gn={mesh_auto:["灯光联动组（传感-面板）","调光器群控组"],cloud_biz:["空调业务组","行政 / 标牌管控组","跨区综合管控组"]},el=["竣工图纸","回路图纸","点位清单","设备手册","调试记录","其他资料"];function tl(e){const t=e.toLowerCase();return t.endsWith(".xlsx")||t.endsWith(".xls")||t.endsWith(".csv")?"点位清单":t.endsWith(".doc")||t.endsWith(".docx")?"设备手册":t.endsWith(".dwg")||t.endsWith(".dxf")||t.endsWith(".png")||t.endsWith(".jpg")||t.endsWith(".jpeg")||t.endsWith(".webp")?"竣工图纸":t.endsWith(".pdf")?t.includes("手册")||t.includes("维保")?"设备手册":t.includes("回路")?"回路图纸":"竣工图纸":"其他资料"}function pa(e){const n=e.trim().replace(/\.[a-z0-9]{1,6}$/i,""),o=n.toUpperCase();if(/(?:^|[^A-Z0-9])(RF|ROOF)(?:[^A-Z0-9]|$)/.test(o)||/屋面|屋顶|天面/.test(n))return"RF";const l=o.match(/(?:^|[^A-Z0-9])B0*(\d+)F?(?:[^A-Z0-9]|$)/);if(l)return`B${Number(l[1])}`;const d=n.match(/(?:地下|负)(0*\d+|[一二三四五六七八九十]+)(?:层|楼)?/);if(d){const h=/^\d+$/.test(d[1])?Number(d[1]):bo[d[1]];if(h)return`B${h}`}if(/首层|一层/.test(n))return"1F";const r=o.match(/(?:^|[^A-Z0-9])0*(\d+)F(?:[^A-Z0-9]|$)/);if(r)return`${Number(r[1])}F`;const u=o.match(/(?:^|[^A-Z0-9])F0*(\d+)(?:[^A-Z0-9]|$)/);if(u)return`${Number(u[1])}F`;const m=n.match(/(0*\d+|[一二三四五六七八九十]+)(?:层|楼)/);if(m){const h=/^\d+$/.test(m[1])?Number(m[1]):bo[m[1]];if(h)return`${h}F`}return null}function Wo(e){return new Promise((t,n)=>{const o=new FileReader;o.onload=()=>typeof o.result=="string"?t(o.result):n(new Error("无法读取图片内容")),o.onerror=()=>n(new Error(`读取文件「${e.name}」失败`)),o.readAsDataURL(e)})}async function ka(e,t=1600,n=.82){if(!e.size||e.type&&!e.type.startsWith("image/"))throw new Error("请选择有效的楼层图或图片文件");const o=await Wo(e);return typeof document>"u"?o:new Promise((l,d)=>{const r=new Image;r.onload=()=>{if(!r.naturalWidth||!r.naturalHeight){d(new Error("图片无法解码，请重新选择文件"));return}if(e.size<140*1024){l(o);return}try{const u=Math.min(1,t/Math.max(r.naturalWidth||1,r.naturalHeight||1)),m=Math.max(1,Math.round(r.naturalWidth*u)),h=Math.max(1,Math.round(r.naturalHeight*u)),b=document.createElement("canvas");b.width=m,b.height=h;const v=b.getContext("2d");if(!v){l(o);return}v.drawImage(r,0,0,m,h);const w=b.toDataURL("image/webp",n);l(w.length>0&&w.length<o.length?w:o)}catch{l(o)}},r.onerror=()=>d(new Error("图片无法解码，请移除后重新选择文件")),r.src=o})}function ho(e){const t=e.name.match(/\b((?:FCU|VAV|AHU|PAU|GW|AP|SW|DM)-\d+)\b/i);if(t?.[1])return t[1].toUpperCase();const n=e.name.replace(/^[A-Z]?\d+F\s*|[A-Z]?RF\s*|[A-Z]?B\d+\s*/i,"").trim()||e.name.trim();return n.length>9?`${n.slice(0,8)}…`:n}function Zo(e,t,n){return e.status!=="frozen"?!1:!e.deviceCount||e.verifiedCount!==e.deviceCount||!t?!0:t.snapshotSource==="legacy_missing"||!t.configSignature||!t.fttPassedAt||!bs(t.devices,e.deviceCount,n)}function al(e,t){if(t.status!=="frozen")return!1;if(e.buildingDeliveries.some(d=>d.floorId===t.floorId&&d.id!==t.id&&d.status!=="draft"&&d.frozenAt>t.frozenAt)||e.planChangeAlerts[t.floorId]||e.edgeSyncByFloor[t.floorId]?.dirty)return!0;const o=e.deliverySnapshotMetaMap[t.id],l=e.floorCurrentSignatures[t.floorId];return!!(o&&o.snapshotSource!=="legacy_missing"&&l&&o.configSignature!==l)}function Qn(e,t){const n=e.floorCurrentSignatures[t];if(!n||e.planChangeAlerts[t]||e.edgeSyncByFloor[t]?.dirty)return null;for(const o of e.buildingDeliveries){if(o.floorId!==t||o.status==="draft")continue;const l=e.deliverySnapshotMetaMap[o.id];if(l&&l.snapshotSource!=="legacy_missing"&&l.devices.length>0&&l.configSignature===n&&(o.status==="delivered"||!Zo(o,l,e.isDemoMode?"demo":"live")))return{batch:o,status:o.status==="delivered"?"delivered":"frozen"}}return null}function Ma(e,t,n){const o=n??e.deliverySnapshotMetaMap[t.id]??null,l=al(e,t),d=!l&&Zo(t,o,e.isDemoMode?"demo":"live"),r=t.status==="draft"&&!!(o?.rejectedAt||o?.rejectReason),u=Qn(e,t.floorId),m=u?.batch.versionTag??"—";return t.status==="delivered"?{actionLabel:"已交付",badgeLabel:"已交付",badgeCls:"pacom-badge--online",validityLabel:u?.batch.id===t.id?"当前有效（已签收交付）":"历史已交付（后续已有新变更）",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:m}:t.status==="draft"?{actionLabel:r?"已退回整改":"阶段留档",badgeLabel:r?"已退回":"阶段留档",badgeCls:r?"pacom-badge--critical":"pacom-badge--warning",validityLabel:r?"已退回整改（不可签收）":"施工过程留档（不可签收）",superseded:!1,missingEvidence:!1,isRejected:r,canSignOff:!1,latestEffectiveVersion:m}:l?{actionLabel:"已冻结",badgeLabel:"已过期",badgeCls:"pacom-badge--neutral",validityLabel:"已过期（现场已变更或被新版替代）",superseded:!0,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:m}:d?{actionLabel:"已冻结",badgeLabel:"缺证据",badgeCls:"pacom-badge--warning",validityLabel:"缺原始证据或核验不完整（仅限查阅）",superseded:!1,missingEvidence:!0,isRejected:!1,canSignOff:!1,latestEffectiveVersion:m}:{actionLabel:"已冻结",badgeLabel:"待签收",badgeCls:"pacom-badge--accent",validityLabel:"当前有效（待接收方签收）",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!!(o?.configSignature&&e.floorCurrentSignatures[t.floorId]===o.configSignature&&e.session.scope.canReceiveDelivery&&e.session.scope.allowedFloorIds.includes(t.floorId)&&!e.deferredFloorIds.has(t.floorId)),latestEffectiveVersion:m}}function Go(e,t,n){const o=n??Aa(e,t);if(o.deviceLoadState==="forbidden")return{label:"无权查看",cls:"pacom-badge--warning",currentVersionTag:"",curDelivery:null};if(o.deviceLoadState==="error")return{label:"读取失败",cls:"pacom-badge--critical",currentVersionTag:"",curDelivery:null};const l=e.buildingDevicesByFloor.get(t)??(t===e.activeFloorId?e.floorDevices:[]),d=o.deferred?null:Qn(e,t),r=o.deferred?"本期不纳入":d?.status==="delivered"?"已交付":d?.status==="frozen"?"待签收":o.readyForFormalFreeze?"可正式冻结":o.planAlert?"换图待核对":l.length>0?!o.fttRecord&&!o.syncDirty&&o.placedCount===l.length&&o.boundVerifiedCount===l.length&&o.onlineCount===l.length?"待执行自检":"实施中":"待配置",u=o.deferred?"pacom-badge--neutral":d?.status==="delivered"||o.readyForFormalFreeze?"pacom-badge--online":d?.status==="frozen"?"pacom-badge--accent":l.length>0?"pacom-badge--warning":"pacom-badge--neutral";return{label:r,cls:u,currentVersionTag:d?.batch.versionTag??"",curDelivery:d}}function Aa(e,t){const n=e.tree.floors.find(K=>K.id===t),o=e.floorDeviceLoadState?.[t],l=o?.state??"loaded",d=o?.message,r=l==="loaded"?e.buildingDevicesByFloor.get(t)??(t===e.activeFloorId?e.floorDevices:[]):[],u=e.deferredFloorIds.has(t),m=!!n?.plan,h=r.filter(K=>!!K.planPoint).length,b=r.filter(K=>K.physicalInstalled&&!!K.hardwareBinding).length,v=r.filter(K=>K.connectivity==="online").length,w=e.edgeSyncByFloor[t]??(t===e.activeFloorId?e.edgeSync:void 0),f=!w||w.dirty||!w.lastSyncedAt,L=e.planChangeAlerts[t]??null,A=ga(n),$=!f&&!L&&!A?e.floorFttRecords[t]??null:null,c=[];return u||(l==="forbidden"?c.push(d||"无权查看本层设备（403）"):l==="error"?c.push(d||"设备列表加载失败"):(m||c.push("待上传平面底图"),r.length===0&&c.push("本层尚无登记设备"),r.length>0&&h<r.length&&c.push(`未标记 ${r.length-h} 台`),r.length>0&&b<r.length&&c.push(`待绑定或复核 ${r.length-b} 台`),r.length>0&&v<r.length&&c.push(`待入网或离线 ${r.length-v} 台`),f&&c.push("待同步边缘配置"),L&&c.push("换图后待核对点位"),A&&c.push("管理边界待复核"),n&&e.tree.zones.some(K=>K.floorId===t&&Ca(K,n))&&c.push("功能区轮廓待复核"),r.length>0&&!$&&c.push("尚未通过全层自检（FTT）"))),{hasPlan:m,deviceLoadState:l,deviceLoadError:d,deviceCount:r.length,placedCount:h,boundVerifiedCount:b,onlineCount:v,syncDirty:f,planAlert:L,fttRecord:$,deferred:u,blockers:c,readyForFormalFreeze:!u&&l==="loaded"&&r.length>0&&c.length===0}}function nl(e,t){return(e.pointMappings??[]).map(n=>{const o=t.find(r=>r.id===n.deviceId&&r.projectId===e.projectId&&(!e.floorId||r.floorId===e.floorId)),l=o?.telemetry[n.pointKey],d=!!l&&l.value!=null&&Number.isFinite(Date.parse(l.collectedAt));return{deviceId:o?.id??"",deviceName:o?.name??"设备资料不可用",pointName:l?.label??n.pointKey,value:d?`${l.value}${l.unit?" "+l.unit:""}`:"暂无采样",interval:"",lastSeen:d?l.collectedAt:"",quality:d?l.stale?"delayed":"online":"unknown"}})}function jn(e,t){if(e.managedFloorMode==="selected")return[];const n=new Set(t.map(l=>pa(l.name)??l.name.toUpperCase())),o=[];for(let l=1;l<=e.aboveFloors;l+=1){const d=`${l}F`;n.has(d)||o.push({kind:"above",level:l,name:d})}for(let l=1;l<=e.belowFloors;l+=1){const d=`B${l}`;n.has(d)||o.push({kind:"below",level:-l,name:d})}return e.hasRoof&&!n.has("RF")&&o.push({kind:"roof",level:99,name:"RF"}),o}function fa(e,t){return`<button type="button" class="dep-info-btn" data-dep-info="${a(t)}" aria-label="${a(e)}" aria-expanded="false">${oe("info",14)}</button>`}function va(e,t,n="layers"){return`
    <div class="dep-empty-card dep-first-project">
      <div class="dep-empty-icon">${oe(n,20)}</div>
      <strong class="dep-empty-title">${e?"尚无项目":"暂无可访问的项目"}</strong>
      <span class="pacom-row-sub">${e?"一个项目可以管理园区、整栋楼宇或指定楼层。":"请联系机构管理员开通项目访问权限。"}</span>
      ${e&&t?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-new-proj="1">新建项目</button>':""}
    </div>`}function Ko(e,t=e.floorDevices){if(!t.length)return'<p class="pacom-empty-state">当前范围没有匹配设备</p>';const n=new Map(e.floorDevices.map(d=>[d.id,d])),o=new Set(t.map(d=>d.category==="gateway"?d.id:d.hardwareBinding?.gatewayId??"")),l=d=>{const r=Xa(d.connectivity,!!d.hardwareBinding),u=d.hardwareBinding,m=[e.tree.projects.find(h=>h.id===d.projectId)?.name,e.tree.buildings.find(h=>h.id===d.buildingId)?.name,e.tree.floors.find(h=>h.id===d.floorId)?.name].filter(Boolean).join(" / ");return`<button type="button" class="dep-graph-node" data-topo-jump="${a(d.id)}"><strong>${a(d.name)}</strong>${d.category==="gateway"?`<small>${a(m)}</small>`:""}<span>${a(e.getZoneLabel(d.logicalZoneId))} · ${a(r.label)}</span><small>${a(u?[u.protocol.toUpperCase(),u.networkAddress,u.portOrChannel].filter(Boolean).join(" / "):"待绑定")}</small></button>`};return`<div class="dep-binding-graph" aria-label="当前设备硬件绑定">${[...o].map(d=>{const r=n.get(d),u=t.filter(m=>m.category!=="gateway"&&(m.hardwareBinding?.gatewayId??"")===d);return`<div class="dep-graph-branch"><div class="dep-graph-root">${r?l(r):'<span class="dep-unknown-node">上游网关待登记</span>'}</div><ul class="dep-graph-targets">${u.map(m=>`<li data-binding-to="${a(m.id)}" class="${m.connectivity==="offline"?"is-offline":""}">${l(m)}</li>`).join("")}</ul></div>`}).join("")}</div>`}function En(e,t,n,o){return`<div class="dep-review-switch" role="group" aria-label="${a(e)}">${n.map(([l,d])=>`<button type="button" data-${t}="${a(l)}" aria-pressed="${l===o}">${a(d)}</button>`).join("")}</div>`}function yo(e,t,n){return e?t?"":`disabled title="${a(n)}"`:'disabled title="当前角色为只读权限"'}function ol(e){const{tree:t,canEdit:n,caps:o,viewScope:l}=e;if(!t.projects.length)return va(n,o.spatial,"plug");const d=e.connections.filter(j=>e.session.scope.allowedProjectIds.includes(j.projectId)&&(!j.buildingId||e.session.scope.allowedBuildingIds.includes(j.buildingId))&&(!j.floorId||e.session.scope.allowedFloorIds.includes(j.floorId))&&(l.level==="all-projects"||j.projectId===l.projectId&&(l.level==="project"||j.buildingId===l.buildingId&&(l.level!=="floor"||j.floorId===l.floorId)))),r=j=>[t.projects.find(ne=>ne.id===j.projectId)?.name,t.buildings.find(ne=>ne.id===j.buildingId)?.name,t.floors.find(ne=>ne.id===j.floorId)?.name].filter(Boolean).join(" / "),u=j=>a(Hs(j,l.level==="floor"?t.floors.find(ne=>ne.id===j.floorId)?.name:void 0)),m=e.connSearch.trim().toLowerCase(),h=d.filter(j=>(e.connStatusFilter==="all"||e.connStatusFilter===j.status)&&[j.name,j.protocol,j.endpoint,r(j)].some(ne=>ne.toLowerCase().includes(m))),b=d.find(j=>j.status!=="connected"),v=h.find(j=>j.id===e.expandedConnId),w=[...e.buildingDevicesByFloor.values()].flat(),f=yo(n,o.manageConnections,"接入服务尚未提供编辑能力"),L=yo(n,e.canDiagnose,"诊断服务尚未接通"),A=j=>{const ne=nl(j,w);return ne.length?ne.map(ue=>`<div class="pacom-setting-row"><div><strong>${a(ue.pointName)}</strong><div>${a(ue.deviceName)} · ${a(ue.value)} · ${a(ue.lastSeen||"暂无采样时间")}${ue.quality==="delayed"?" · 过期":""}</div></div>${ue.deviceId?`<button class="pacom-btn" data-conn-jump-dev="${a(ue.deviceId)}" data-conn-jump-floor="${a(w.find(Ee=>Ee.id===ue.deviceId)?.floorId??"")}">定位设备</button>`:""}</div>`).join(""):'<p class="pacom-row-sub">尚无点位映射</p>'},$=j=>`<div class="dep-conn-ops"><button type="button" class="pacom-btn" data-ping-conn="${a(j.id)}" ${L}>测通</button><button class="pacom-btn" data-toggle-conn-row-menu="${a(j.id)}" aria-label="更多通道操作" aria-expanded="${e.connMenuOpenId===j.id}">更多</button>${e.connMenuOpenId===j.id?`<div class="dep-conn-actions"><button class="pacom-btn" data-copy-endpoint="${a(j.id)}" data-endpoint-val="${a(j.endpoint)}">复制端点</button><button class="pacom-btn" data-edit-conn="${a(j.id)}" ${f}>编辑</button><button class="pacom-btn" data-del-conn="${a(j.id)}" ${f}>删除</button></div>`:""}</div>`,c=j=>`<span class="pacom-badge ${On[j.status]?.cls}">${On[j.status]?.label??"未知"}</span>`,K=j=>d.reduce((ne,ue)=>ne+ue[j],0),ee=`<div class="pacom-table-wrap dep-conn-table-wrap"><table class="pacom-table"><thead><tr><th>通道</th><th>协议</th><th>端点</th><th>登记点数</th><th>状态</th><th>操作</th></tr></thead><tbody>${h.map(j=>`<tr><td><strong>${u(j)}</strong>${l.level!=="floor"?`<small>${a(r(j))}</small>`:""}</td><td>${a(j.protocol.toUpperCase())}</td><td>${a(j.endpoint)}</td><td>${j.collectedPoints} 采集 / ${j.calculatedPoints} 计算</td><td>${c(j)}</td><td><button class="pacom-btn" data-expand-conn="${a(j.id)}" aria-expanded="${v?.id===j.id}">点位</button>${$(j)}</td></tr>${v?.id===j.id?`<tr class="pacom-table-detail-row"><td colspan="6">${A(j)}</td></tr>`:""}`).join("")}</tbody></table></div>`,E=`<div class="dep-review-split"><div class="dep-connection-graph">${h.map(j=>{const ne=w.find(ue=>ue.id===j.gatewayId);return`<div class="dep-channel-path" data-channel="${a(j.id)}" data-state="${a(j.status)}"><span class="dep-graph-node ${ne?"":"is-unknown"}">${a(ne?.name??"网关映射待建立")}</span><i></i><button class="dep-graph-node" data-select-topo-conn="${a(j.id)}" aria-pressed="${v?.id===j.id}"><strong>${u(j)}</strong><small>${a(j.protocol.toUpperCase())} · ${a(j.endpoint)}</small>${c(j)}</button><i></i><span class="dep-graph-node ${j.pointMappings?.length?"":"is-unknown"}">${j.pointMappings?.length?`已映射 ${j.pointMappings.length} 个点位`:"点位映射待建立"}</span></div>`}).join("")}</div>${v?`<aside class="dep-review-detail"><button class="pacom-btn dep-close-detail" data-expand-conn="${a(v.id)}" aria-label="关闭通道详情">×</button><h3>${u(v)}</h3><p>${a(r(v))}</p><p>端点　${a(v.endpoint)}</p><p>最近心跳　${a(v.lastHeartbeatAt||"暂无记录")}</p>${A(v)}${$(v)}${n?"":"<p>只读权限，可查看通道和点位。</p>"}</aside>`:""}</div>`;return`<div class="dep-summary-strip"><span>通道连通 <b>${d.filter(j=>j.status==="connected").length} / ${d.length}</b></span><span>登记采集点 <b>${K("collectedPoints")}</b></span><span>登记计算点 <b>${K("calculatedPoints")}</b></span></div>
    ${b?`<div class="dep-issue-line">${d.filter(j=>j.status!=="connected").length} 条连接需检查 <button class="pacom-btn" data-inspect-connection="${a(b.id)}">查看异常连接</button></div>`:""}
    <div class="dep-review-toolbar">${En("接入视图","conn-view",[["list","清单"],["topology","拓扑"]],e.connViewMode)}<input class="pacom-input" type="search" data-conn-search placeholder="搜索通道或端点" aria-label="搜索通道或端点" value="${a(e.connSearch)}"><select class="pacom-select" data-conn-status-filter aria-label="通道状态">${["all","connected","degraded","disconnected","pending"].map(j=>`<option value="${j}" ${e.connStatusFilter===j?"selected":""}>${On[j]?.label??"全部状态"}</option>`).join("")}</select></div>
    ${h.length?e.connViewMode==="list"?ee:E:'<div class="pacom-empty-state">当前范围没有匹配通道</div>'}`}function ua(e){const t=e.viewScope;return kn(e.tree,t).flatMap(o=>e.sortedBuildingFloors(o.id).slice().reverse()).filter(o=>e.session.scope.allowedFloorIds.includes(o.id)&&(t.level!=="floor"||o.id===t.floorId))}function $o(e){const t=e.viewScope;return t.level==="all-projects"?"全部授权项目":[e.tree.projects.find(n=>n.id===t.projectId)?.name,t.level!=="project"&&e.tree.buildings.find(n=>n.id===t.buildingId)?.name,t.level==="floor"&&e.tree.floors.find(n=>n.id===t.floorId)?.name].filter(Boolean).join(" / ")}function sl(e){const{tree:t,canEdit:n,caps:o}=e;if(t.projects.length===0)return va(n,o.spatial,"clipboard-check");const l=ua(e),d=V=>aa(t,V,e.viewScope.level==="all-projects"),r=e.buildingDeliveries.filter(V=>l.some(Y=>Y.id===V.floorId)),u=new Map(l.map(V=>[V.id,Aa(e,V.id)])),m=l.filter(V=>!u.get(V.id)?.deferred),h=l.length-m.length,b=m.filter(V=>!!V.plan).length,v=m.flatMap(V=>e.buildingDevicesByFloor.get(V.id)??[]),w=v.filter(V=>!!V.planPoint).length,f=v.filter(V=>V.connectivity==="online").length,L=v.filter(V=>V.physicalInstalled&&!!V.hardwareBinding).length,A=m.filter(V=>u.get(V.id)?.deviceLoadState!=="loaded"),$=m.filter(V=>u.get(V.id)?.deviceLoadState==="loaded"&&(e.buildingDevicesByFloor.get(V.id)?.length??0)>0),c=$.filter(V=>e.edgeSyncByFloor[V.id]?.lastSyncedAt&&!e.edgeSyncByFloor[V.id]?.dirty).length,K=$.filter(V=>!!u.get(V.id)?.fttRecord).length,ee=m.filter(V=>u.get(V.id)?.deviceLoadState==="loaded"&&!u.get(V.id)?.deviceCount),E=new Map(l.map(V=>[V.id,Go(e,V.id,u.get(V.id))])),j=m.filter(V=>E.get(V.id)?.curDelivery?.status==="delivered").length,ne=m.filter(V=>E.get(V.id)?.curDelivery?.status==="frozen").length,ue=m.filter(V=>u.get(V.id)?.readyForFormalFreeze&&!E.get(V.id)?.curDelivery).length,Ee=[];ue>0&&Ee.push(`待冻结 ${ue} 层`),ne>0&&Ee.push(`待签收 ${ne} 层`),j>0&&Ee.push(`已交付 ${j} 层`);const le=e.acceptanceFilter,Le=le==="active"?$:le==="pending"?ee:l,ye=[["底图",b,m.length,"层"],["设备标记",w,v.length,"台"],["现场核验",L,v.length,"台"],["设备在线",f,v.length,"台"],["边缘同步",c,$.length,"层"],["全层自检",K,$.length,"层"],["签收交付",j,m.length,"层"]],Ie=$.flatMap(V=>(e.buildingDevicesByFloor.get(V.id)??[]).flatMap(Y=>{const Q=Y.planPoint?!Y.hardwareBinding||!Y.physicalInstalled?"待绑定或复核":Y.connectivity!=="online"?"待恢复连接":"":"待标记";return Q?[{floor:V,device:Y,problem:Q}]:[]})),xe=$.find(V=>!E.get(V.id)?.curDelivery)??$.find(V=>E.get(V.id)?.curDelivery?.status==="frozen")??m[0],Ae=()=>{if(!xe)return"";const V=a(xe.id),Y=(_,pe)=>`<div class="dep-issue-line"><span>下一步 · ${a(d(xe.id))}</span><button class="pacom-btn pacom-btn--primary" ${pe}>${a(_)}</button></div>`,Q=u.get(xe.id),T=E.get(xe.id)?.curDelivery;if(T?.status==="delivered")return"";if(T)return Y("查看交付快照",`data-open-snapshot="${a(T.batch.id)}"`);if(!n)return"";if(!Q.hasPlan||Q.blockers.some(_=>_.includes("边界")||_.includes("轮廓")))return Y("查看楼层配置",`data-matrix-nav="project_config" data-matrix-floor="${V}"`);if(Q.planAlert)return Y("核对换图点位",`data-matrix-nav="device_marking" data-matrix-floor="${V}"`);const F=Ie.find(_=>_.floor.id===xe.id);return F?Y(`处理 ${F.device.name}`,`data-matrix-nav="device_marking" data-matrix-floor="${V}" data-matrix-device="${a(F.device.id)}"`):Q.deviceCount?Q.syncDirty?Y("检查边缘同步",`data-matrix-nav="device_network" data-matrix-floor="${V}"`):!Q.fttRecord&&e.canDiagnose?Y("执行全层自检",`data-floor-ftt="${V}"`):Q.readyForFormalFreeze?Y("冻结本层基线",`data-open-freeze-floor="${V}"`):"":Y("登记设备",`data-matrix-nav="device_marking" data-matrix-floor="${V}"`)},ke=e.batchFttResult&&l.some(V=>V.id===e.batchFttResult?.floorId)&&!e.planChangeAlerts[e.batchFttResult.floorId]&&!e.edgeSyncByFloor[e.batchFttResult.floorId]?.dirty&&(e.batchFttResult.failed>0||e.floorFttRecords[e.batchFttResult.floorId])?e.batchFttResult:null;return`
    <div class="dep-review-toolbar"><span class="dep-range-summary">${new Set(l.map(V=>V.buildingId)).size} 栋楼宇 · ${l.length} 个楼层</span>${En("配置进度视图","progress-view",[["checks","配置进度"],["history","交付与签收"]],e.progressView)}</div>
    ${e.progressView==="checks"?`
    <div class="dep-progress-card"><h3>本期部署进度</h3><p class="pacom-row-sub">本期纳入 ${m.length} 层 · 暂缓 ${h} 层 · ${$.length} 层已有登记设备 · ${ee.length} 层待登记${A.length>0?` · ${A.length} 层读取失败/无权`:""}</p>
    <div class="dep-progress-steps">${ye.map(([V,Y,Q,T])=>`<div><span>${V}</span><strong>${Q?`${Y} / ${Q} ${T}`:"不适用"}</strong>${Q?`<progress aria-label="${V}" value="${Y}" max="${Q}"></progress>`:""}</div>`).join("")}</div>
    </div>
    ${e.viewScope.level==="floor"?Ae():""}
    ${Ie.length?`<section class="dep-section-card"><h3>待处理设备 <span class="pacom-row-sub">${Ie.length} 台</span></h3>${Ie.map(({floor:V,device:Y,problem:Q})=>`<button class="dep-blocker-row" data-matrix-nav="device_marking" data-matrix-floor="${a(V.id)}" data-matrix-device="${a(Y.id)}"><strong>${a(Y.name)}</strong><span>${a(d(V.id))} · ${Q}</span>${oe("chevron-right",14)}</button>`).join("")}</section>`:""}
    ${ke?`<div class="pacom-banner ${ke.failed===0?"pacom-banner--ok":"pacom-banner--critical"}">
            <div class="pacom-banner-text">
              <span class="pacom-banner-title">最近全层自检（${e.isDemoMode?"演示模拟回读":"FTT"} ｜ ${a(ke.floorName)} ｜ ${ke.ranAt}）</span>
              <span class="pacom-banner-sub">通过 ${ke.passed}/${ke.total} 台${ke.failedNames.length?` ｜ 异常：${a(ke.failedNames.join("、"))}`:e.isDemoMode?" ｜ 演示环境验证通过，允许正式冻结":" ｜ 已完成状态回读与安全复位"}</span>
            </div>
            <button type="button" class="pacom-drawer-close" data-dismiss-ftt="1" aria-label="关闭自检提示">${oe("x",14)}</button>
          </div>`:""}

    <section class="pacom-section">
      <div class="pacom-section-head">
        <div>
          <h2 class="pacom-section-title">楼层部署明细</h2>
          <span class="pacom-row-sub">${Ee.length>0?`当前验收进展：${Ee.join(" ｜ ")} ｜ `:""}选择楼层对应工序可继续配置。</span>
        </div>
        <div class="pacom-tabs" role="tablist" aria-label="验收楼层筛选">
          ${[["all","全部楼层",l.length],["active","已登记设备",$.length],["pending","待登记设备",ee.length]].map(([V,Y,Q])=>`<button type="button" class="pacom-tab" role="tab" aria-selected="${le===V}" id="dep-accept-tab-${V}" aria-controls="dep-accept-floor-panel" data-acc-filter="${V}">${Y} ${Q}</button>`).join("")}
        </div>
      </div>

          <div class="pacom-table-card" role="tabpanel" id="dep-accept-floor-panel" aria-labelledby="dep-accept-tab-${le}">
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
                  ${Le.length===0?'<tr><td colspan="7"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>当前筛选无楼层</strong><span>可切换至全部楼层，或在项目配置中添加楼宇和楼层。</span></div></td></tr>':Le.map(V=>{const Y=e.buildingDevicesByFloor.get(V.id)??[],Q=t.zones.filter(B=>B.floorId===V.id),T=u.get(V.id),F=Y.some(B=>B.connectivity!=="online"&&!oa(B)),_=F?"device_list":"device_network",pe=E.get(V.id),Se=pe.curDelivery,Oe=e.buildingDeliveries.find(B=>B.floorId===V.id&&B.status!=="draft"),Ne=pe.label,W=pe.cls,J=o.deferredFloors&&!Se;return`
                              <tr style="${T.deferred?"opacity:0.65;":""}">
                                <td>
                                  <div class="dep-matrix-floor-head">
                                    <strong>${a(d(V.id))}</strong>
                                    <span class="pacom-row-sub">${V.areaSqm?`${V.areaSqm} m²`:"待补面积"}</span>
                                  </div>
                                  ${pe.currentVersionTag?`<div class="pacom-row-sub dep-nowrap">${a(pe.currentVersionTag)}</div>`:Oe?`<div class="pacom-row-sub dep-nowrap">历史 ${a(Oe.versionTag)}</div>`:""}
                                </td>
                                <td>
                                  <button type="button" class="dep-matrix-btn" data-matrix-nav="project_config" data-matrix-floor="${a(V.id)}">
                                    <span class="pacom-dot ${T.planAlert?"pacom-dot--warning":T.hasPlan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                    <span>${T.planAlert?"换图待核对":T.hasPlan?`已传图 ｜ ${Q.length} 区`:"待传底图"}</span>
                                  </button>
                                </td>
                                <td>
                                  ${T.deviceLoadState!=="loaded"?`<span class="pacom-row-sub" style="color:var(--pacom-status-critical);">${T.deviceLoadState==="forbidden"?"无权查看":"读取失败"}</span>`:`<button type="button" class="dep-matrix-btn" data-matrix-nav="device_marking" data-matrix-floor="${a(V.id)}">
                                        <span class="pacom-dot ${Y.length>0&&T.placedCount===Y.length&&!T.planAlert?"pacom-dot--online":Y.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${Y.length>0?`${T.placedCount}/${Y.length}`:n?"登记设备":"暂无设备"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  ${T.deviceLoadState!=="loaded"?'<span class="pacom-row-sub">—</span>':`<button type="button" class="dep-matrix-btn" ${Y.length?"":"disabled"} data-matrix-nav="${_}" data-matrix-floor="${a(V.id)}" ${F?'data-matrix-offline="1"':""}>
                                        <span class="pacom-dot ${Y.length>0&&T.onlineCount===Y.length?"pacom-dot--online":Y.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${Y.length>0?`${T.onlineCount}/${Y.length}`:"—"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  ${T.deviceLoadState!=="loaded"?'<span class="pacom-row-sub">—</span>':`<button type="button" class="dep-matrix-btn" ${Y.length?"":"disabled"} data-matrix-nav="device_list" data-matrix-floor="${a(V.id)}">
                                        <span class="pacom-dot ${Y.length>0&&T.boundVerifiedCount===Y.length?"pacom-dot--online":Y.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${Y.length>0?`${T.boundVerifiedCount}/${Y.length}`:"—"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  <span class="pacom-badge ${W}" title="${a(T.blockers.join("；"))}">${Ne}</span>
                                </td>
                                <td>
                                  <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                    ${J?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-toggle-defer-floor="${a(V.id)}" data-defer-next="${T.deferred?"0":"1"}" ${n?"":'disabled title="当前角色为只读权限"'}>${T.deferred?"恢复纳入":"暂缓本期"}</button>`:""}
                                    ${!T.deferred&&Y.length>0?`
                                        <button type="button" class="pacom-btn pacom-btn--sm" data-floor-ftt="${a(V.id)}" ${!n||!e.canDiagnose||T.blockers.some(B=>!B.includes("FTT"))?`disabled title="${a(T.blockers.filter(B=>!B.includes("FTT")).join("、")||"当前无法执行自检")}"`:""}>自检</button>
                                        ${Se?.status==="delivered"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${a(Se.batch.id)}">查看交付</button>`:Se?.status==="frozen"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${a(Se.batch.id)}">${Ma(e,Se.batch).canSignOff&&o.signOffDelivery?"去签收":"查看快照"}</button>`:`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-freeze-floor="${a(V.id)}" ${n?"":'disabled title="当前角色为只读权限"'}>${T.readyForFormalFreeze?"冻结":"留档"}</button>`}`:""}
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
          ${fa("冻结、留档与签收说明","存在待补项时仅可保存「阶段留档」；本期楼层完成底图、点位、绑定、连通、同步及逐台自检后可生成「已冻结」正式基线；正式基线可查看逐设备不可变快照并由接收方执行「签收交付（已交付）」。")}
        </h2>
        <span class="pacom-row-sub">当前范围 ${r.length} 条记录</span>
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
              ${r.length===0?'<tr><td colspan="6"><div class="pacom-empty-state" style="padding:28px 16px;"><strong>当前范围暂无交付冻结或阶段留档记录</strong><span>完成设备核验与全层自检后，可从配置进度冻结当前楼层。</span></div></td></tr>':r.map(V=>{const Y=d(V.floorId),Q=Ma(e,V),T=e.deliverySnapshotMetaMap[V.id];return`
                          <tr style="${Q.superseded?"opacity:0.72;":""}">
                            <td>
                              <div style="font-weight:450;">${a(V.versionTag)}</div>

                            </td>
                            <td>${a(Y)}</td>
                            <td><strong>${V.verifiedCount}</strong> / ${V.deviceCount} 台</td>
                            <td>
                              <div>${a(V.frozenBy)}${Q.isRejected&&T?.rejectedBy?` → ${a(T.rejectedBy)}退回`:""}</div>
                              <div class="pacom-row-sub">${a(V.note??"—")}</div>
                            </td>
                            <td><span class="pacom-badge ${Q.badgeCls}">${Q.badgeLabel}</span><div class="pacom-row-sub">${Q.actionLabel} · ${a(Q.validityLabel)}</div>${V.status==="frozen"&&(Q.missingEvidence||Q.superseded)?"<strong>历史冻结 · 当前不可签收</strong>":""}</td>
                            <td>
                              <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                ${Q.canSignOff&&o.signOffDelivery?`<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" data-open-snapshot="${a(V.id)}">去签收</button>`:`<button type="button" class="pacom-btn pacom-btn--sm" data-open-snapshot="${a(V.id)}">${V.status==="delivered"?"查看交付":"查看快照"}</button>`}
                              </div>
                            </td>
                          </tr>`}).join("")}
            </tbody>
          </table>
        </div>
      </div>
    </section>`}
  `}function wo(e,t){if(!(t instanceof HTMLElement)||!e.contains(t))return;const n=[...t.attributes].find(l=>l.name==="name"||l.name.startsWith("data-"))??[...t.attributes].find(l=>["id","aria-label","type"].includes(l.name));if(!n)return;const o=`${t.localName}[${CSS.escape(n.name)}="${CSS.escape(n.value)}"]`;return{selector:o,index:[...e.querySelectorAll(o)].indexOf(t)}}function Nn(e,t){const n=t&&e.querySelectorAll(t.selector)[t.index];return!n||n.matches(":disabled")||!n.getClientRects().length?!1:(n.focus({preventScroll:!0}),n===document.activeElement)}const ll='button[role="tab"]:not(:disabled)';function il(e){for(const t of e.querySelectorAll('[role="tablist"]')){const n=[...t.querySelectorAll(ll)],o=d=>n.forEach(r=>{r.tabIndex=r===d?0:-1}),l=n.find(d=>d.getAttribute("aria-selected")==="true")??n[0];o(l),t.addEventListener("focusout",d=>{(!(d.relatedTarget instanceof Node)||!t.contains(d.relatedTarget))&&o(l)}),t.addEventListener("keydown",d=>{const r=n.indexOf(d.target);if(r<0||d.altKey||d.ctrlKey||d.metaKey)return;let u;switch(d.key){case"ArrowLeft":u=(r+n.length-1)%n.length;break;case"ArrowRight":u=(r+1)%n.length;break;case"Home":u=0;break;case"End":u=n.length-1;break;default:return}d.preventDefault(),o(n[u]),n[u]?.focus()})}}function rl(e){const t=new Map,n=()=>[...e.querySelectorAll("dialog[data-modal-scrim], dialog[data-lightbox-scrim]")],o=l=>l?.getAttribute("aria-label")??"";return function(){const d=n().filter(w=>w.open),r=d.at(-1),u=document.activeElement,m=wo(r??e,u),h=u?.closest('[role="tab"]')?.closest('[role="tablist"]')?.getAttribute("aria-label"),b=u?.closest("[popover]")?.id,v=b?wo(e,e.querySelector(`[popovertarget="${CSS.escape(b)}"]`)):void 0;return function(){if(!e.isConnected)return;const f=n(),L=f.at(-1),A=r&&!f.some(c=>o(c)===o(r)),$=A?t.get(o(r)):void 0;for(const c of d)f.some(K=>o(K)===o(c))||t.delete(o(c));L&&!d.some(c=>o(c)===o(L))&&t.set(o(L),v??m);for(const c of f)d.some(K=>o(K)===o(c))&&c.setAttribute("data-redrawn",""),c.showModal();if(L){if(A&&Nn(L,$)||o(L)===o(r)&&Nn(L,m))return;(L.querySelector('[autofocus], input:not(:disabled):not([type="hidden"]):not([type="file"]):not([type="checkbox"]):not([type="radio"]), select:not(:disabled), textarea:not(:disabled)')??L.querySelector("button:not(:disabled)"))?.focus({preventScroll:!0})}else A?Nn(e,$)||(e.querySelector("[data-open-new-proj]:not(:disabled)")??e.querySelector("[data-project-config-heading]")??e.querySelector('.pacom-unified-item[aria-current="true"]'))?.focus({preventScroll:!0}):h&&e.querySelector(`[role="tablist"][aria-label="${CSS.escape(h)}"]`)?.querySelector('[role="tab"][aria-selected="true"]')?.focus({preventScroll:!0})}}}function cl(e,t){const n=[...t.querySelectorAll("dialog:modal")].at(-1);if(!n||e.key!=="Tab")return;const o=[...n.querySelectorAll("button, input, select, textarea, a[href], summary, [tabindex]")].filter(r=>r.tabIndex>=0&&!r.matches(":disabled")&&r.getClientRects().length&&getComputedStyle(r).visibility==="visible"),l=o[0],d=o.at(-1);(!n.contains(document.activeElement)||document.activeElement===(e.shiftKey?l:d))&&(e.preventDefault(),(e.shiftKey?d:l)?.focus())}function La(e,t){return e==="roof"?{kind:e,level:Lt.roofLevel,name:"RF"}:e==="below"?{kind:e,level:-t,name:`B${t}`}:{kind:e,level:t,name:`${t}F`}}function xo(e){if(e==="RF")return La("roof",Lt.roofLevel);const t=/^(\d+)F$/.exec(e),n=/^B(\d+)$/.exec(e),o=t??n;if(!o)return null;const l=Number(o[1]),d=t?"above":"below";return!Number.isSafeInteger(l)||l<1||l>Lt[d]?null:La(d,l)}function Ln(e){if(e.floorMode!=="whole"&&e.floorMode!=="selected")return{ok:!1,field:"floorMode",error:"请选择整栋或指定楼层。"};const t=[];if(e.floorMode==="whole"){const n=e.above.trim(),o=e.below.trim();if(!/^\d+$/.test(n)||Number(n)>Lt.above)return{ok:!1,field:"above",error:`地上层数请填写 0–${Lt.above} 的整数；仅管理地下楼层时填 0。`};if(o&&(!/^\d+$/.test(o)||Number(o)>Lt.below))return{ok:!1,field:"below",error:`地下层数请填写 0–${Lt.below} 的整数，未填写表示无地下楼层。`};for(let l=1;l<=Number(n);l+=1)t.push(La("above",l));for(let l=1;l<=Number(o);l+=1)t.push(La("below",l));if(e.hasRoof&&t.push(La("roof",Lt.roofLevel)),!t.length)return{ok:!1,field:"above",error:"请至少设置一个地上、地下或屋顶楼层。"}}else{const n=e.selectedFloors.normalize("NFKC").trim().toUpperCase();if(!n)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"};if(n.length>4096)return{ok:!1,field:"selectedFloors",error:"楼层输入过长，请缩短后重试。"};const l=n.replace(/\s*[-~～—–至]\s*/g,"-").split(/[\s,，、;；]+/).filter(Boolean);if(l.length>Lt.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${Lt.total} 个楼层。`};const d=new Set;for(const r of l){const u=r.split("-"),m=xo(u[0]??""),h=u.length===2?xo(u[1]??""):null;if(!m||u.length>2||u.length===2&&(!h||m.kind!==h.kind||m.kind==="roof"))return{ok:!1,field:"selectedFloors",error:`“${r}”不是有效楼层。支持 1F–${Lt.above}F、B1–B${Lt.below}、RF；范围请使用同类楼层，如 7F-9F。`};const b=[];if(h){const v=Math.min(Math.abs(m.level),Math.abs(h.level)),w=Math.max(Math.abs(m.level),Math.abs(h.level));for(let f=v;f<=w;f+=1)b.push(La(m.kind,f))}else b.push(m);for(const v of b){if(d.has(v.name))return{ok:!1,field:"selectedFloors",error:`楼层 ${v.name} 重复，请删除重复项或重叠范围。`};d.add(v.name),t.push(v)}if(t.length>Lt.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${Lt.total} 个楼层。`}}if(!t.length)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"}}return t.sort((n,o)=>n.level-o.level),{ok:!0,floors:t,aboveFloors:Math.max(0,...t.filter(n=>n.kind==="above").map(n=>n.level)),belowFloors:Math.max(0,...t.filter(n=>n.kind==="below").map(n=>-n.level)),hasRoof:t.some(n=>n.kind==="roof")}}function Rt(e){return e?`<div class="dep-modal-error" role="alert">${a(e)}</div>`:""}function Yo(e){if(!e.floorMode)return'<span class="pacom-row-sub">选择管理范围后，预览将创建的楼层。</span>';const t=Ln(e);return t.ok?`<span class="dep-field-label">将创建 ${t.floors.length} 个楼层</span>
    <div class="pacom-row-sub" style="overflow-wrap:anywhere; max-height:112px; overflow-y:auto;">${a(t.floors.map(n=>n.name).join("、"))}</div>`:`<span class="pacom-row-sub">${a(t.error)}</span>`}const So=new WeakSet;function dl(e){if(!e.matches("[data-create-bld]")||So.has(e))return;So.add(e);const t=l=>e.querySelector(`[name="${l}"]`)?.value??"",n=()=>{const l=e.querySelector('[name="bFloorMode"]:checked')?.value,d=l==="whole"||l==="selected"?l:"",r=e.dataset.floorPlanReadonly==="true",u={floorMode:d,above:t("bAbove"),below:t("bBelow"),hasRoof:e.querySelector('[name="bRoof"]')?.checked??!1,selectedFloors:t("bSelectedFloors")};e.querySelectorAll("[data-project-floor-panel]").forEach(w=>{const f=w.dataset.projectFloorPanel===d;w.hidden=!f,w.querySelectorAll("input").forEach(L=>{L.disabled=r||!f,L.required=f&&(L.name==="bAbove"||L.name==="bSelectedFloors"),L.removeAttribute("aria-invalid")})});const m=Ln(u);if(!m.ok&&d){const w={floorMode:"bFloorMode",above:"bAbove",below:"bBelow",selectedFloors:"bSelectedFloors"}[m.field];e.querySelector(`[name="${w}"]`)?.setAttribute("aria-invalid","true")}const h=e.querySelector("[data-project-floor-preview]"),b=Yo(u);h&&h.innerHTML!==b&&(h.innerHTML=b);const v=e.querySelector("[data-project-floor-submit]");v&&(v.disabled=r||!m.ok)},o=l=>{l.target instanceof HTMLInputElement&&l.target.matches("[data-project-floor-input]")&&n()};e.addEventListener("input",o),e.addEventListener("change",o),n()}function pl(e){const{tree:t,canEdit:n,caps:o}=e,l=[],d=t.projects.find(m=>m.id===e.activeProjectId)??t.projects[0]??null,r=t.buildings.find(m=>m.id===e.activeBuildingId)??(d?t.buildings.find(m=>m.projectId===d.id):null)??null;if(e.showNewProjectModal){const m=e.projFormDraft;l.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新建项目">
        <form class="dep-modal-card" data-create-project="1">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新建项目</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${oe("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Rt(e.modalError)}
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
      </dialog>`)}if(e.showEditProjectModal&&d){const m=e.projFormDraft,b=t.buildings.filter(v=>v.projectId===d.id).reduce((v,w)=>v+e.sortedBuildingFloors(w.id).reduce((f,L)=>f+(e.buildingDevicesByFloor.get(L.id)?.length??0),0),0);l.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="编辑项目">
        <form class="dep-modal-card" data-save-project="${a(d.id)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">编辑项目：${a(d.name)}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${oe("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Rt(e.modalError)}
            <div style="display:flex; align-items:center; gap:14px; padding:12px; border-radius:12px; background:var(--pacom-surface-primary); box-shadow:inset 0 0 0 var(--hw) var(--pacom-border-subtle);">
              ${d.imageUrl?`<img src="${a(d.imageUrl)}" alt="${a(d.name)}" style="width:84px; height:54px; object-fit:cover; border-radius:8px;" />`:`<div style="width:84px; height:54px; border-radius:8px; background:var(--pacom-surface-recessed); display:flex; align-items:center; justify-content:center; color:var(--pacom-text-secondary);" aria-hidden="true">${oe("building-2",20)}</div>`}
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
      </dialog>`)}if(e.showNewBuildingModal&&d){const m=e.bldFormDraft,h={floorMode:m?.floorMode??"",above:m?.above??"",below:m?.below??"",hasRoof:m?.hasRoof??!1,selectedFloors:m?.selectedFloors??""},b=n&&o.createBuilding,v=b?"":"disabled",w=b&&h.floorMode==="whole"?"":"disabled",f=b&&h.floorMode==="selected"?"":"disabled";l.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新建楼宇">
        <form class="dep-modal-card" data-create-bld="${a(d.id)}" data-floor-plan-readonly="${!b}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新建楼宇（${a(d.name)}）</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${oe("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Rt(e.modalError)}
            <div style="display:flex; align-items:center; gap:14px; padding:10px 12px; border-radius:12px; background:var(--pacom-surface-primary); box-shadow:inset 0 0 0 var(--hw) var(--pacom-border-subtle);">
              ${e.newBldImageDataUrl?`<img src="${a(e.newBldImageDataUrl)}" alt="楼宇外观预览" style="width:68px; height:48px; object-fit:contain; border-radius:8px; background:#ffffff;" />`:""}
              <div style="flex:1; min-width:0;">
                <div style="font-size:14px; font-weight:450;">楼宇外观 / 白模图（选填）</div>
                <div class="pacom-row-sub">支持透明 PNG / WebP / JPG</div>
              </div>
              <label class="pacom-btn pacom-btn--sm" style="cursor:${b?"pointer":"not-allowed"}; opacity:${b?"1":"0.45"};">
                <span>${e.newBldImageDataUrl?"更换":"上传"}</span>
                <input type="file" name="newBldImg" accept="image/*" data-stage-new-bld-img="1" style="display:none;" ${v} />
              </label>
            </div>
            <div class="dep-param-grid">
              <label class="dep-field"><span class="dep-field-label">楼宇名称</span><input class="pacom-input" name="bName" placeholder="如：G栋" value="${a(m?.name??"")}" required ${v} /></label>
              <label class="dep-field"><span class="dep-field-label">总建筑面积（m²，选填）</span><input class="pacom-input" name="bArea" type="number" min="0.1" step="0.1" placeholder="填写实际建筑面积" value="${a(m?.area??"")}" ${v} /></label>
            </div>
            <fieldset style="border:0; margin:0; padding:0; min-width:0;">
              <legend class="dep-field-label" style="padding:0; margin-bottom:10px;">管理范围</legend>
              <div style="display:flex; align-items:center; gap:24px; flex-wrap:wrap; font-size:14px;">
                <label style="display:inline-flex; align-items:center; gap:8px; cursor:pointer;"><input type="radio" name="bFloorMode" value="whole" data-project-floor-input="1" ${h.floorMode==="whole"?"checked":""} required ${v} />整栋</label>
                <label style="display:inline-flex; align-items:center; gap:8px; cursor:pointer;"><input type="radio" name="bFloorMode" value="selected" data-project-floor-input="1" ${h.floorMode==="selected"?"checked":""} required ${v} />指定楼层</label>
              </div>
            </fieldset>
            <div data-project-floor-panel="whole" ${h.floorMode==="whole"?"":"hidden"}>
              <div class="dep-param-grid">
                <label class="dep-field"><span class="dep-field-label">地上层数</span><input class="pacom-input" name="bAbove" type="number" min="0" max="${Lt.above}" step="1" placeholder="填写实际层数" value="${a(h.above)}" data-project-floor-input="1" aria-describedby="new-building-floor-preview" ${h.floorMode==="whole"?"required":""} ${w} /></label>
                <label class="dep-field"><span class="dep-field-label">地下层数（选填）</span><input class="pacom-input" name="bBelow" type="number" min="0" max="${Lt.below}" step="1" placeholder="留空表示无地下楼层" value="${a(h.below)}" data-project-floor-input="1" aria-describedby="new-building-floor-preview" ${w} /></label>
              </div>
              <label style="display:inline-flex; align-items:center; gap:8px; margin-top:12px; font-size:14px; cursor:pointer;"><input type="checkbox" name="bRoof" data-project-floor-input="1" ${h.hasRoof?"checked":""} ${w} />包含屋顶层（RF）</label>
            </div>
            <div data-project-floor-panel="selected" ${h.floorMode==="selected"?"":"hidden"}>
              <label class="dep-field"><span class="dep-field-label">管理楼层</span><input class="pacom-input" name="bSelectedFloors" value="${a(h.selectedFloors)}" placeholder="如：7F、9F 或 B1、7F-9F、RF" maxlength="4096" data-project-floor-input="1" aria-describedby="new-building-floor-format new-building-floor-preview" ${h.floorMode==="selected"?"required":""} ${f} /></label>
              <span id="new-building-floor-format" class="pacom-row-sub">可只填一层；多个楼层用顿号或逗号分隔，连续楼层可写为 7F-9F。</span>
            </div>
            <div id="new-building-floor-preview" data-project-floor-preview="1" role="status" aria-live="polite" aria-atomic="true" style="display:grid; gap:4px;">${Yo(h)}</div>
            <label class="dep-field"><span class="dep-field-label">地上标准层面积（m²，选填）</span><input class="pacom-input" name="bStdFloorArea" type="number" min="0.1" step="0.1" placeholder="仅预填本次创建的地上楼层" value="${a(m?.stdFloorArea??"")}" ${v} /></label>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" data-project-floor-submit="1" ${!b||!Ln(h).ok?"disabled":""}>创建楼宇</button>
            </div>
          </div>
        </form>
      </dialog>`)}const u=e.editingBuildingId?t.buildings.find(m=>m.id===e.editingBuildingId)??null:null;if(u){const m=e.sortedBuildingFloors(u.id),h=u.managedFloorMode==="selected",b=m.reduce((w,f)=>w+(e.buildingDevicesByFloor.get(f.id)?.length??0),0),v=jn(u,m);l.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="编辑楼宇">
        <form class="dep-modal-card" data-save-building="${a(u.id)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">编辑楼宇：${a(u.name)}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${oe("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Rt(e.modalError)}
            <div style="display:flex; align-items:center; gap:14px; padding:12px; border-radius:12px; background:var(--pacom-surface-primary); box-shadow:inset 0 0 0 var(--hw) var(--pacom-border-subtle);">
              ${u.imageUrl?`<img src="${a(u.imageUrl)}" alt="${a(u.name)}" style="width:72px; height:54px; object-fit:contain; border-radius:8px; background:#ffffff;" />`:`<div style="width:72px; height:54px; border-radius:8px; background:var(--pacom-surface-recessed); display:flex; align-items:center; justify-content:center; color:var(--pacom-text-secondary);" aria-hidden="true">${oe("layers",20)}</div>`}
              <div style="flex:1; min-width:0;">
                <div style="font-size:14px; font-weight:450;">楼宇外观 / 白模图</div>
                <div class="pacom-row-sub">支持透明 PNG / WebP / JPG</div>
              </div>
              <label class="pacom-btn pacom-btn--sm" style="cursor:${!n||!o.spatial?"not-allowed":"pointer"}; opacity:${!n||!o.spatial?"0.45":"1"};">
                <span>替换图片</span>
                <input type="file" name="bldImgUpload" accept="image/*" data-upload-bld="${a(u.id)}" style="display:none;" ${!n||!o.spatial?"disabled":""} />
              </label>
            </div>
            <div class="dep-param-grid">
              <label class="dep-field"><span class="dep-field-label">楼宇名称</span><input class="pacom-input" name="bName" value="${a(u.name)}" required ${n?"":"disabled"} /></label>
              <label class="dep-field"><span class="dep-field-label">总建筑面积 (m²)</span><input class="pacom-input" name="bArea" type="number" step="0.1" value="${a(u.areaSqm??"")}" placeholder="选填" ${n?"":"disabled"} /></label>
              ${h?"":`
                <label class="dep-field"><span class="dep-field-label">规划地上层数</span><input class="pacom-input" name="bAbove" type="number" min="0" max="${Lt.above}" value="${u.aboveFloors}" ${n?"":"disabled"} /></label>
                <label class="dep-field"><span class="dep-field-label">规划地下层数</span><input class="pacom-input" name="bBelow" type="number" min="0" max="${Lt.below}" value="${u.belowFloors}" ${n?"":"disabled"} /></label>
              `}
            </div>
            <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap;">
              ${h?'<span class="pacom-row-sub">指定楼层由本栋楼层清单维护。</span>':`<label style="display:inline-flex; align-items:center; gap:8px; font-size:14px; cursor:pointer;"><input type="checkbox" name="bRoof" ${u.hasRoof?"checked":""} ${n?"":"disabled"} />含屋面层 (RF)</label>`}
              ${v.length>0?`<button type="button" class="pacom-btn pacom-btn--sm" data-fill-missing-floors="${a(u.id)}" ${!n||!o.spatial?"disabled":""}>一键补齐缺失 ${v.length} 层</button>`:`<span class="pacom-row-sub">已建 ${m.length} 个楼层</span>`}
            </div>
          </div>
          <div class="dep-modal-foot">
            <button type="button" class="pacom-btn pacom-btn--danger" data-delete-building="${a(u.id)}" ${!n||!o.spatial||b>0?`disabled title="${b>0?"包含运行中设备，请先解绑后再删除":"当前角色只读"}"`:""}>删除楼宇</button>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!n||!o.spatial?"disabled":""}>保存更改</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(e.showNewFloorModal&&r){const m=e.floorFormDraft;l.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新增楼层">
        <form class="dep-modal-card dep-modal-card--sm" data-create-floor="${a(r.id)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新增楼层（${a(r.name)}）</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${oe("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Rt(e.modalError)}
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
      </dialog>`)}if(e.showBatchModal&&r){const m=e.sortedBuildingFloors(r.id),{counts:h,duplicates:b,missing:v,ready:w}=_o(e.pendingBatchUploads,m),f=h.size,L=b.size>0,A=Array.from(h.keys()).filter($=>!!m.find(c=>c.id===$)?.plan).length;l.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="批量导入平面底图">
        <div class="dep-modal-card dep-modal-card--wide">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">批量导入楼层图</h3><span class="pacom-row-sub">${a(e.tree.projects.find($=>$.id===r.projectId)?.name??"")} / ${a(r.name)}</span>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${oe("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Rt(e.modalError)}
            <div class="dep-upload-drop" data-batch-dropzone="${a(r.id)}" style="padding:22px; flex-direction:column; align-items:center; text-align:center; gap:8px; ${e.batchDropActive?"border-color:var(--pacom-accent-solid); background:var(--pacom-accent-soft);":""}">
              <strong style="font-size:14px; font-weight:450;">拖拽多张平面图到此区域，或点击选择文件</strong>
              <span class="pacom-row-sub">自动识别 01F、02F平面、首层、屋面、RF、地下室B1 等中英文文件名，支持手动调整目标楼层</span>
              <label class="pacom-btn" style="cursor:${!n||!o.spatial?"not-allowed":"pointer"}; margin-top:4px; opacity:${!n||!o.spatial?"0.45":"1"};">
                <span>选择多张图片</span>
                <input type="file" name="batchFloorPlans" accept="image/*" multiple data-batch-upload-floors="${a(r.id)}" class="dep-file-input" aria-label="选择多张楼层图" ${e.batchBusy||!n||!o.spatial?"disabled":""} />
              </label>
            </div>
            ${L?`<div class="pacom-banner pacom-banner--critical" style="padding:10px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">检测到 ${b.size} 个目标楼层被多张文件重复匹配</span>
                       <span class="pacom-banner-sub">每个楼层仅允许导入 1 张底图，请移除重复项或指定其他楼层后再导入。</span>
                     </div>
                   </div>`:A>0?`<div class="pacom-banner" style="padding:10px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">其中 ${A} 个目标楼层已有底图，导入后将升级底图版本</span>
                         <span class="pacom-banner-sub">已关联设备的楼层将保留硬件绑定并标记「换图待核对」。</span>
                       </div>
                     </div>`:""}
            ${e.pendingBatchUploads.length>0?`<div style="display:flex; flex-direction:column; gap:8px;">
                    <div class="pacom-row-sub" role="status">已匹配 ${f} 层 · 待选 ${v} 张 · 重复 ${b.size} 层</div>
                    <div style="display:grid; grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:8px;">
                      ${e.pendingBatchUploads.map($=>{const c=!!($.matchedFloorId&&b.has($.matchedFloorId)),K=$.matchedFloorId?!!m.find(ee=>ee.id===$.matchedFloorId)?.plan:!1;return`
                          <div class="pacom-receipt-item" style="padding:8px 10px; gap:8px; ${c?"box-shadow:inset 0 0 0 1px var(--pacom-status-critical);":""}">
                            <div style="min-width:0; flex:1;">
                              <div style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:14px;" title="${a($.file.name)}">${a($.file.name)}</div>
                              ${c?'<span class="pacom-row-sub" style="color:var(--pacom-status-critical);">目标层重复，请改选或移除</span>':K?'<span class="pacom-row-sub">将覆盖已有底图</span>':$.matchedFloorId?"新底图":"待选目标楼层"}
                            </div>
                            <select class="pacom-select" name="overrideFloor_${a($.id)}" style="width:104px; flex:none;" ${e.batchBusy?"disabled":""} data-batch-override-floor="${a($.id)}" aria-label="指定目标楼层">
                              <option value="">未分配</option>
                              ${m.map(ee=>`<option value="${a(ee.id)}" ${$.matchedFloorId===ee.id?"selected":""}>${a(ee.name)}</option>`).join("")}
                            </select>
                            <button type="button" class="pacom-btn pacom-btn--ghost" data-remove-batch-file="${a($.id)}" ${e.batchBusy?"disabled":""}>移除</button>
                            ${$.error?`<span role="alert">${a($.error)}</span>`:""}
                          </div>`}).join("")}
                    </div>
                  </div>`:""}
          </div>
          <div class="dep-modal-foot">
            <span aria-live="polite">${e.batchBusy?"正在导入…":e.batchCompleted.map(a).join("、")}</span><button type="button" class="pacom-btn pacom-btn--ghost" data-cancel-batch-upload="1" ${e.batchBusy||e.pendingBatchUploads.length===0?"disabled":""}>清空已选</button>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn" data-close-modals="1">取消</button>
              <button type="button" class="pacom-btn pacom-btn--primary" data-confirm-batch-upload="1" ${!w||e.batchBusy||!n||!o.spatial?"disabled":""}>确认导入（${f} 层）</button>
            </div>
          </div>
        </div>
      </dialog>`)}if(e.copyZoneSourceFloorId&&r){const m=t.floors.find(b=>b.id===e.copyZoneSourceFloorId),h=e.sortedBuildingFloors(r.id).filter(b=>b.id!==e.copyZoneSourceFloorId);m&&h.length>0&&l.push(`
        <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="复用功能区至其他楼层">
          <div class="dep-modal-card">
            <div class="dep-modal-head">
              <h3 class="dep-modal-title">复用 ${a(m.name)} 功能区至其他楼层</h3>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${oe("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${Rt(e.modalError)}
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                <span class="pacom-row-sub">复用名称和类型，目标层需单独绘制轮廓。已选 ${e.copyTargetFloorIds.size} 层。</span>
                <div style="display:flex; gap:6px;">
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="empty">空白地上层</button>
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="above">全部地上层</button>
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="clear">清空</button>
                </div>
              </div>
              <div style="display:flex; flex-wrap:wrap; gap:8px;">
                ${h.map(b=>{const v=e.copyTargetFloorIds.has(b.id),w=t.zones.filter(f=>f.floorId===b.id).length;return`
                      <label class="pacom-btn pacom-btn--sm" style="cursor:pointer; ${v?"box-shadow:0 0 0 1.5px var(--pacom-accent-solid);":""}">
                        <input type="checkbox" name="copyFloor_${a(b.id)}" data-copy-target-floor="${a(b.id)}" ${v?"checked":""} style="margin:0;" />
                        <span>${a(b.name)}${w>0?` (${w}区)`:""}</span>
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
        </dialog>`)}if(e.showNewDevModal){const m=t.zones.filter(h=>h.floorId===e.activeFloorId);l.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新增设备">
        <form class="dep-modal-card" data-create-dev="1">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新增设备</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${oe("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Rt(e.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">设备名称</span>
              <input class="pacom-input" name="devName" placeholder="如：703 会议室三控面板" required />
            </label>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">设备类型</span>
                <select class="pacom-select" name="devPreset">${Wn.map(h=>`<option value="${h.key}">${h.label}</option>`).join("")}</select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">所属功能区</span>
                <select class="pacom-select" name="devZone">
                  <option value="">暂不分配</option>
                  ${m.map(h=>`<option value="${a(h.id)}">${a(h.name)}</option>`).join("")}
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
      </dialog>`)}if(e.groupModal){const m=e.groupModal.mode==="edit"&&e.groupModal.groupId?e.groups.find(c=>c.id===e.groupModal.groupId)??null:null,h=e.groupModal.track,b=Gn[h],v=b.includes(e.groupModal.draftType)?e.groupModal.draftType:b[0],w=new Set(e.groupModal.draftMemberIds),f=h==="mesh_auto"?e.floorDevices.filter(c=>c.category==="gateway"):[],L=new Set(f.map(c=>c.id));h==="mesh_auto"&&L.forEach(c=>w.add(c));const A=h==="mesh_auto"?e.floorDevices.filter(c=>oa(c)&&c.category!=="gateway"):e.floorDevices,$=h==="mesh_auto"&&v.includes("灯")&&!A.some(c=>c.category==="lighting"&&w.has(c.id));l.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${m?"编辑设备分组":"新建设备分组"}">
        <form class="dep-modal-card" data-save-group="${a(m?.id??"")}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${m?"编辑设备分组":"新建设备分组"}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${oe("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Rt(e.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">分组名称</span>
              <input class="pacom-input" name="gName" data-group-draft-name="1" placeholder="如：7F 西侧办公区联动组" value="${a(e.groupModal.draftName)}" required />
            </label>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">运行模式</span>
                <select class="pacom-select" name="gTrack" data-group-modal-track="1">
                  <option value="mesh_auto" ${h==="mesh_auto"?"selected":""}>端侧 Mesh 自治组</option>
                  <option value="cloud_biz" ${h==="cloud_biz"?"selected":""}>云端业务分组</option>
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">分组类别</span>
                <select class="pacom-select" name="gType" data-group-draft-type="1">
                  ${b.map(c=>`<option value="${c}" ${v===c?"selected":""}>${c}</option>`).join("")}
                </select>
              </label>
            </div>
            ${h==="mesh_auto"?`<div class="pacom-receipt-item" style="padding:8px 12px;">
                     <span style="font-size:13px;">
                       <strong>基础设施网关</strong>
                       <span class="pacom-row-sub"> ｜ ${f.length>0?a(f.map(c=>c.name).join("、")):"本层暂未登记边缘网关"}</span>
                     </span>
                     <span class="pacom-badge pacom-badge--accent">自动同步</span>
                     ${f.map(c=>`<input type="hidden" name="gMemberIds" value="${a(c.id)}" />`).join("")}
                   </div>`:""}
            ${$?`<div class="pacom-banner" style="padding:9px 12px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title" style="font-size:13px;">当前未勾选照明执行设备（驱动器 / 开关面板）</span>
                       <span class="pacom-banner-sub">灯光联动组至少需勾选 1 台照明执行端才可创建；可点击下方「一键勾选本层照明与传感」。</span>
                     </div>
                   </div>`:""}
            <div class="dep-field">
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                <span class="dep-field-label">
                  <span>选择末端成员（可选 ${A.length} 台）</span>
                  ${fa("分组成员规则","端侧蓝牙 Mesh 自治组会自动将边缘网关纳入同步基础设施，此处只需勾选末端传感与执行设备；云端业务分组可自由混选本层所有设备。")}
                </span>
                ${h==="mesh_auto"&&A.some(c=>c.category==="lighting"||c.category==="sensor")?'<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-group-select-ls="1">一键勾选本层照明与传感</button>':""}
              </div>
              <div class="dep-check-list">
                ${A.length===0?'<div class="pacom-row-sub" style="padding:12px; text-align:center;">本层暂无可选末端设备，请先在「设备标记」或「设备列表」中新增设备。</div>':A.map(c=>{const K=w.has(c.id);return`
                            <label class="dep-check-item">
                              <span style="display:inline-flex; align-items:center; gap:8px; min-width:0;">
                                <input type="checkbox" name="gMemberIds" data-group-draft-member="1" value="${a(c.id)}" ${K?"checked":""} />
                                <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${a(c.name)}</span>
                              </span>
                              <span class="pacom-badge pacom-badge--neutral">${Ga[c.category]}</span>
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
      </dialog>`)}if(e.connModal){const m=e.connModal.mode==="edit"&&e.connModal.connectionId?e.connections.find($=>$.id===e.connModal.connectionId)??null:null,h=e.connFormDraft,b=m?.projectId??h?.projectId??"",v=t.buildings.filter($=>$.projectId===b),w=h?.buildingId??m?.buildingId??"",f=w?e.sortedBuildingFloors(w):[],L=h?.floorId??m?.floorId??"",A=h?.protocol??m?.protocol??"bacnet_ip";l.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${m?"编辑接入通道":"新增接入通道"}">
        <form class="dep-modal-card" data-save-conn="${a(m?.id??"")}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${m?"编辑接入通道":"新增子系统接入通道"}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${oe("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Rt(e.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">所属项目</span>
              ${m||e.viewScope.level!=="all-projects"?`<strong>${a(t.projects.find($=>$.id===b)?.name??"")}</strong>`:`<select class="pacom-select" name="cProject" data-conn-project required><option value="">选择项目</option>${t.projects.map($=>`<option value="${a($.id)}" ${$.id===b?"selected":""}>${a($.name)}</option>`).join("")}</select>`}
            </label>
            <label class="dep-field">
              <span class="dep-field-label">通道名称</span>
              <input class="pacom-input" name="cName" placeholder="如：E栋 8F 中央空调网关" value="${a(h?.name??m?.name??"")}" required />
            </label>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">服务楼宇</span>
                <select class="pacom-select" name="cBuilding" data-conn-bld-select="1">
                  <option value="">全项目通用</option>
                  ${v.map($=>`<option value="${a($.id)}" ${w===$.id?"selected":""}>${a($.name)}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">服务楼层</span>
                <select class="pacom-select" name="cFloor" ${w?"":"disabled"}>
                  <option value="">${w?"整栋 / 不限楼层":"全项目不限楼层"}</option>
                  ${f.map($=>`<option value="${a($.id)}" ${L===$.id?"selected":""}>${a($.name)}</option>`).join("")}
                </select>
              </label>
            </div>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">协议类型</span>
                <select class="pacom-select" name="cProto">
                  ${[["bacnet_ip","空调 / BACnet IP"],["modbus_tcp","电表 / Modbus TCP"],["modbus_rtu","RS485 / Modbus RTU"],["dali","照明 / DALI-2"],["mqtt","空气质量 / MQTT"],["knx","楼宇总线 / KNX"]].map(([$,c])=>`<option value="${$}" ${A===$?"selected":""}>${c}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">网关端点</span>
                <input class="pacom-input" name="cEndpoint" placeholder="如：10.7.8.20:47808" value="${a(h?.endpoint??m?.endpoint??"")}" required />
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
      </dialog>`)}if(e.showFreezeModal){const h=t.floors.find(c=>c.id===e.freezeTargetFloorId&&e.session.scope.allowedFloorIds.includes(c.id))?.id??"",b=t.floors.find(c=>c.id===h),v=h?Aa(e,h):null,w=h&&!v?.deferred?Qn(e,h):null,f=!v||v.deviceCount===0,L=!!v?.deferred,A=!!w,$=!!v?.readyForFormalFreeze&&!A;l.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="交付冻结与阶段留档">
        <form class="dep-modal-card" data-confirm-freeze="${a(h)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${$?"正式交付冻结":"交付冻结与阶段留档"}</span>
              ${fa("正式冻结与阶段留档区别","仅当底图、点位标记、绑定复核、在线入网、边缘同步及最新全层自检（FTT）全部通过时，才允许生成「正式冻结」基线；参数或配置变更后必须重新同步并重测；存在待补项时仅支持保存「阶段留档（草稿）」。")}
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${oe("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Rt(e.modalError)}
            <div class="dep-field"><span class="dep-field-label">目标楼层</span><strong>${a(aa(t,h,!0))}</strong></div>
            ${L?`<div class="pacom-banner" style="padding:12px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">${a(b?.name??"")} 当前标为「本期不纳入」</span>
                       <span class="pacom-banner-sub">暂缓楼层不参与本期交付冻结；如需纳入验收，请先在门控矩阵点击「恢复纳入」。</span>
                     </div>
                   </div>`:f?`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">本层尚无已登记设备（0 / 0）</span>
                         <span class="pacom-banner-sub">禁止为空楼层生成阶段留档或正式冻结快照，请先在「设备标记」添加并配置设备。</span>
                       </div>
                     </div>`:A&&w?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                         <div class="pacom-banner-text">
                           <span class="pacom-banner-title">${w.status==="delivered"?`当前基线已完成签收交付（${a(w.batch.versionTag)}）`:`当前基线已正式冻结待签收（${a(w.batch.versionTag)}）`}</span>
                           <span class="pacom-banner-sub">${w.status==="delivered"?"当前配置与图纸点位无新增变更，无需重复冻结；可直接点击下方「查看交付」追溯签收凭证。":"当前配置与图纸点位无新增变更，无需重复冻结；可直接点击下方「去签收」完成接收方签收。"}</span>
                         </div>
                       </div>`:$?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">${a(b?.name??"")} 已满足全部正式交付冻结门槛</span>
                             <span class="pacom-banner-sub">${v.deviceCount} 台设备均已完成底图标记、硬件绑定与物理复核、在线入网、最新边缘同步及全层自检。</span>
                           </div>
                         </div>`:`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">尚未满足正式冻结门槛（不可正式冻结）</span>
                             <span class="pacom-banner-sub">阻止项：${a(v.blockers.join(" ｜ "))}。可先保存为「阶段留档」记录当前施工进度。</span>
                           </div>
                         </div>`}
            ${f||L||A?"":`<label class="dep-field">
                     <span class="dep-field-label">基线 / 留档备注</span>
                     <input class="pacom-input" name="freezeNote" placeholder="如：首期调试验收基线冻结" value="${$?"全层自检通过，正式交付冻结":"阶段性施工留档（待补齐剩余门控项后正式冻结）"}" />
                   </label>`}
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn" data-close-modals="1">取消</button>
              ${A&&w?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-snapshot="${a(w.batch.id)}">${w.status==="delivered"?"查看交付":n?"去签收":"查看快照"}</button>`:`
                    ${!f&&!L&&!$&&o.stageSnapshot?`<button type="button" class="pacom-btn pacom-btn--primary" data-submit-stage-snapshot="${a(h)}" ${n?"":"disabled"}>保存阶段留档</button>`:""}
                    <button type="submit" class="pacom-btn ${$?"pacom-btn--primary":""}" ${!n||!$?'disabled title="需满足全部交付门控与最新自检后才可正式冻结"':""}>正式交付冻结</button>`}
            </div>
          </div>
        </form>
      </dialog>`)}if(e.snapshotDetailModal){const{batch:m,meta:h}=e.snapshotDetailModal,b=Ma(e,m,h),v=h.snapshotSource==="legacy_missing";l.push(`
      <div class="dep-evidence-dock" role="complementary" aria-label="交付基线快照与签收"><div class="dep-evidence-card">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${a(m.versionTag)}</span>
              <span class="pacom-badge ${b.badgeCls}">${b.badgeLabel}</span>
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${oe("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Rt(e.modalError)}
            <p class="pacom-row-sub">${a(b.actionLabel)} · ${a(b.validityLabel)}</p><p class="pacom-row-sub">签收账号 ${a(h.signedOffAccountName??"尚无授权账号回执")}</p>
            <div class="dep-snapshot-grid">
              <div class="dep-snapshot-kv"><span>所属楼层</span><strong>${a(h.floorName)}</strong></div>
              <div class="dep-snapshot-kv"><span>底图版本</span><strong>${h.planVersion>0?`v${h.planVersion}`:"无底图"}</strong></div>
              <div class="dep-snapshot-kv"><span>边缘基线</span><strong>${h.edgeSyncVersion?`v${h.edgeSyncVersion}`:"未记录"}</strong></div>
              <div class="dep-snapshot-kv"><span>核验设备</span><strong>${m.verifiedCount} / ${m.deviceCount} 台</strong></div>
            </div>
            <div class="pacom-row-sub">
              冻结人：${a(m.frozenBy)} ｜ 时间：${a(m.frozenAt.replace("T"," ").slice(0,19))}${h.fttPassedAt?` ｜ 自检凭证：${a(h.fttPassedAt.replace("T"," ").slice(0,19))}`:""}
            </div>
            ${v?`<div class="pacom-banner" style="padding:10px 14px;">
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
                          ${h.devices.length===0?'<tr><td colspan="5" style="text-align:center; padding:16px;" class="pacom-row-sub">无设备快照明细</td></tr>':h.devices.map(w=>{const f=Xa(w.connectivity,w.bound),L=w.placed&&w.planX!==void 0&&w.planY!==void 0?`${Math.round(w.planX*100)}% / ${Math.round(w.planY*100)}%`:w.placed?"已标记":"未标记";return`
                                      <tr>
                                        <td>
                                          <strong>${a(w.name)}</strong>
                                          <div class="pacom-row-sub">${a(w.zoneLabel)}</div>
                                        </td>
                                        <td style="white-space:nowrap;"><span class="pacom-row-sub">${L}</span></td>
                                        <td>
                                          <div style="font-size:13px;">${w.bound?`${a((w.protocol??"").toUpperCase())} ${a(w.address??"")}`:"未绑定"}</div>
                                          <div class="pacom-row-sub">${a(w.gatewayName??"—")}${w.portOrChannel?` ｜ ${a(w.portOrChannel)}`:""}</div>
                                        </td>
                                        <td><span class="pacom-row-sub">${a(w.paramsSummary??"未记录参数")}</span><div>${w.diagnostic?`${w.diagnostic.mode==="demo"?"演示回读":"现场回读"} · ${a(w.diagnostic.recordedAt)} · ${a(w.diagnostic.requestId)}`:"无逐设备回执记录"}</div></td>
                                        <td style="white-space:nowrap;">
                                          <span class="pacom-badge ${w.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${w.physicalInstalled?"已复核":"待复核"}</span>
                                          <span class="pacom-badge ${f.cls}" style="margin-left:4px;">${f.label}</span>
                                        </td>
                                      </tr>`}).join("")}
                        </tbody>
                      </table>
                    </div>
                  </div>`}
            ${m.status==="delivered"?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">已完成正式签收交付（签收人：${a(h.signedOffBy??"未记录")}）</span>
                       <span class="pacom-banner-sub">${h.signedOffAt?`签收时间：${a(h.signedOffAt.replace("T"," ").slice(0,19))} ｜ `:""}${a(h.signOffNote??"验收通过，正式移交运维")}</span>
                     </div>
                   </div>`:b.superseded?`<div class="pacom-banner" style="padding:12px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">该冻结基线已过期，禁止签收旧版本</span>
                         <span class="pacom-banner-sub">现场设备配置、图纸、功能区、回路灯点或设备坐标已发生后续变更；请完成最新版本的核验与正式冻结后再执行签收。本历史快照仍可供查阅与导出。</span>
                       </div>
                     </div>`:b.missingEvidence?v?`<div class="pacom-row-sub">当前记录核验进度 ${m.verifiedCount}/${m.deviceCount} 且缺少冻结时刻完整逐设备证据，禁止直接签收或退回；请补齐现场核验与全层自检后重新冻结新版。</div>`:`<div class="pacom-banner" style="padding:12px 14px;">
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
                               <span class="pacom-banner-title">已退回整改${h.rejectedBy?`（退回人：${a(h.rejectedBy)}）`:""}</span>
                               <span class="pacom-banner-sub">${h.rejectedAt?`时间：${a(h.rejectedAt.replace("T"," ").slice(0,19))} ｜ `:""}原因：${a(h.rejectReason??m.note??"需现场整改后重新冻结")}</span>
                             </div>
                           </div>`:'<span class="pacom-row-sub">阶段留档仅用于施工过程记录，需满足全部门控并正式冻结后才可签收交付。</span>'}
          </div>
          <div class="dep-modal-foot">
            <button type="button" class="pacom-btn" data-export-snapshot="${a(m.id)}">导出单批快照 CSV</button>
            <button type="button" class="pacom-btn" data-close-modals="1">关闭</button>
          </div>
        </div>
      </div>`)}if(e.planSwapReviewFloorId){const m=t.floors.find(f=>f.id===e.planSwapReviewFloorId),h=e.planChangeAlerts[e.planSwapReviewFloorId],v=(e.planSwapReviewFloorId===e.activeFloorId?e.floorDevices:e.buildingDevicesByFloor.get(e.planSwapReviewFloorId)??[]).filter(f=>!!f.planPoint),w=e.lightMarkers.filter(f=>f.floorId===e.planSwapReviewFloorId);if(m&&h){const f=ga(m),L=n&&e.session.scope.allowedFloorIds.includes(m.id)&&!e.session.scope.allowedZoneIds?.length,A=f?"先回到该层配置，复核管理边界后再确认点位。":L?"":"确认全层点位需要该楼层的完整部署权限。",$=[...v.map(c=>({name:c.name,point:c.planPoint})),...w.map(c=>({name:c.label,point:c}))];l.push(`
        <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="换图影响核对清单">
          <div class="dep-modal-card">
            <div class="dep-modal-head">
              <h3 class="dep-modal-title">换图影响核对（${a(m.name)} ｜ v${h.previousVersion} → v${h.currentVersion}）</h3>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${oe("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              <div class="pacom-banner" style="padding:10px 12px;">
                <div class="pacom-banner-text">
                  <span class="pacom-banner-title">已保留全部硬件绑定与物理安装复核，需核对图纸落点是否偏移</span>
                  <span class="pacom-banner-sub">如有位移可直接在画布上拖拽设备点位微调；确认无误后仍须重新执行全层自检（FTT）方可冻结新版本。</span>
                </div>
              </div>
              <div class="pacom-row-sub">受影响已标记设备 ${v.length} 台 ｜ 关联回路灯点 ${w.length} 个</div>
              <div class="dep-check-list" style="max-height:200px;">
                ${$.length?$.map(({name:c,point:K})=>`<div class="dep-check-item">
                  <span>${a(c)}</span>
                  <span class="pacom-row-sub">${Math.round(K.x*100)}%, ${Math.round(K.y*100)}%</span>
                </div>`).join(""):'<div class="pacom-row-sub">本层尚无已标记的设备或灯点。</div>'}
              </div>
              ${A?`<p class="pacom-row-sub">${a(A)}</p>`:""}
            </div>
            <div class="dep-modal-foot">
              <button type="button" class="pacom-btn" data-close-modals="1">返回画布拖拽微调</button>
              <button type="button" class="pacom-btn pacom-btn--primary" data-clear-plan-alert="${a(m.id)}" ${A?"disabled":""}>确认点位核对无误</button>
            </div>
          </div>
        </dialog>`)}}if(e.confirmDialog){const m=e.confirmDialog;l.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${a(m.title)}">
        <div class="dep-modal-card dep-modal-card--sm">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${a(m.title)}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${oe("x",16)}</button>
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
            <button type="button" class="pacom-drawer-close" data-close-lightbox="1" aria-label="关闭预览">${oe("x",16)}</button>
          </div>
          <div class="dep-lightbox-body">
            <img src="${a(e.lightboxPlan.imageUrl)}" alt="${a(e.lightboxPlan.title)}" />
          </div>
        </div>
      </dialog>`),l.join("")}function ul(){let e=null,t=null;function n(){e&&(e.setAttribute("aria-expanded","false"),e.removeAttribute("aria-describedby"),e=null),t&&(t.remove(),t=null)}function o(m,h){const b=m.getBoundingClientRect(),v=h.getBoundingClientRect(),w=16,f=8;let L=b.left+b.width/2-v.width/2;L=Math.max(w,Math.min(window.innerWidth-v.width-w,L));let A=b.bottom+f;A+v.height+w>window.innerHeight&&(A=b.top-v.height-f),A=Math.max(w,Math.min(window.innerHeight-v.height-w,A)),h.style.left=`${Math.round(L)}px`,h.style.top=`${Math.round(A)}px`}function l(m){const h=m.dataset.depInfo?.trim();if(!h)return;if(e===m){n();return}n(),e=m,m.setAttribute("aria-expanded","true");const b=document.createElement("div");b.className="pacom-info-popover",b.setAttribute("role","tooltip"),b.textContent=h,b.id="dep-active-info",m.setAttribute("aria-describedby",b.id),(m.closest("dialog:modal")??document.body).appendChild(b),t=b,o(m,b)}const d=m=>{const h=m.target;t&&(t.contains(h)||e?.contains(h))||n()},r=m=>{m.key==="Escape"&&t&&(m.preventDefault(),m.stopImmediatePropagation(),e?.focus({preventScroll:!0}),n())},u=()=>{e&&t&&(document.body.contains(e)?o(e,t):n())};return document.addEventListener("click",d),document.addEventListener("keydown",r),window.addEventListener("resize",u),window.addEventListener("scroll",u,!0),{bind(m){e&&!document.body.contains(e)&&n(),m.querySelectorAll("[data-dep-info]").forEach(h=>{h.addEventListener("click",b=>{b.preventDefault(),b.stopPropagation(),l(h)})})},close:n,destroy(){n(),document.removeEventListener("click",d),document.removeEventListener("keydown",r),window.removeEventListener("resize",u),window.removeEventListener("scroll",u,!0)}}}function Kn(e){return e.map(t=>`${t.x*1e3},${t.y*1e3}`).join(" ")}function eo(e,t,n={}){const o=e.managementBoundary,l=[],d=[];o?.mode==="partial"&&l.push(`<polygon class="plan-management-line${ga(e)?" needs-review":""}" points="${Kn(o.vertices)}"><title>${a(o.areaName)}</title></polygon>`);for(const r of t){if(r.floorId!==e.id||!r.outline||r.id===n.omitId)continue;const u=n.selectedId===r.id,m=Ca(r,e),h=n.action==="filter-zone"&&u?"all":r.id,b=n.action?` data-${n.action}="${a(h)}"`:"",v=n.detail?.(r),w=a(r.name+(m?" · 待复核":"")+(v?` · ${v}`:""));if(l.push(`<polygon class="plan-zone-shape${u?" is-selected":""}${m?" needs-review":""}" data-zone-shape="${a(r.id)}" points="${Kn(r.outline.vertices)}"${b}><title>${w}</title></polygon>`),n.labels===!1)continue;const f=hs(r.outline.vertices);if(!f)continue;const L=`left:${f.x*100}%;top:${f.y*100}%`;d.push(b?`<button type="button" class="plan-zone-label" style="${L}"${b} aria-pressed="${u}">${w}</button>`:`<span class="plan-zone-label" style="${L}">${w}</span>`)}return`<svg class="plan-area-layer" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">${l.join("")}</svg>${d.join("")}`}function Fa(e,t,n){return e?t?"":`disabled title="${a(n)}"`:'disabled title="当前角色为只读权限"'}function Xo(e,t,n){const o=a(e);return`<button type="button" class="pacom-square-icon-btn" popovertarget="${o}" data-object-actions="${o}" aria-label="${a(t)}的更多操作">${oe("more-horizontal",16)}</button>
    <div popover="auto" id="${o}" class="dep-action-popover" role="group" aria-label="${a(t)}的操作">${n}</div>`}function Jo(e,t=!1){if(!e.drawerOpen||e.activeNav!=="device_marking"&&e.activeNav!=="device_list")return"";const n=e.floorDevices.find($=>$.id===e.selectedId)??null;if(!n)return"";const{canEdit:o,caps:l}=e,d=e.meshRoles[n.id]??{proxy:!1,relay:!1,meshUuid:Ho(e.activeFloorId)},r=e.lightMarkers.filter($=>$.deviceId===n.id),u=e.deviceParams.get(n.id)??{offDelayMin:15,restoreMin:30,luxOn:280,luxOff:450,coolMinC:22,heatMaxC:26,unoccupiedDelayMin:20,minCycleMin:5,heartbeatSec:30,offlineHoldMin:120,cacheFlushSec:60,pollSec:15,ctRatio:1,demandWindowMin:15},m=Xa(n.connectivity,!!n.hardwareBinding),h=Fa(o,l.lightMarkers,"待后端回路灯点接口对接"),b=Fa(o,l.meshRoles,"待后端蓝牙 Mesh 接口对接"),v=Fa(o,l.deviceParams,"待后端自治参数下发接口对接"),w=Fa(o,l.manageDevice,"待后端设备管理接口对接"),f=e.tree.zones.filter($=>$.floorId===e.activeFloorId),L=e.floorDevices.filter($=>$.category==="gateway"),A=e.bindingDraft&&e.bindingDraft.deviceId===n.id?e.bindingDraft:{deviceId:n.id,gatewayId:n.hardwareBinding?.gatewayId??(n.category==="gateway"?n.id:L[0]?.id??""),protocol:n.hardwareBinding?.protocol??Zn[0],networkAddress:n.hardwareBinding?.networkAddress??"",portOrChannel:n.hardwareBinding?.portOrChannel??"",modbusUnitId:String(n.hardwareBinding?.modbusUnitId??""),physicalInstalled:n.physicalInstalled};return`
    <aside class="dep-docked-drawer ${t?"dep-docked-drawer--sticky":""}" aria-label="设备配置抽屉">
      <div class="pacom-drawer-head">
        <div style="min-width:0; flex:1;">
          <div class="dep-drawer-title-row">
            <h3 class="pacom-drawer-title">${a(n.name)}</h3>
            <span class="pacom-badge ${m.cls}">${m.label}</span>
          </div>
          <div class="pacom-row-sub" style="margin-top:3px;">
            ${a(e.getZoneLabel(n.logicalZoneId))} ｜ ${a(Ga[n.category])} ｜ v${n.version}
          </div>
        </div>
        <div style="display:inline-flex; align-items:center; gap:4px; flex-shrink:0;">
          <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-toggle-edit-dev-meta="1" ${w}>${e.editingDeviceMeta?"收起":"编辑"}</button>
          <button type="button" class="pacom-drawer-close" data-close-sel="1" aria-label="收起抽屉">${oe("x",16)}</button>
        </div>
      </div>

      ${e.editingDeviceMeta?`
          <form data-save-dev-meta="${a(n.id)}" class="dep-drawer-section" style="padding:10px 12px; border-radius:10px; background:var(--pacom-surface-primary); box-shadow:inset 0 0 0 var(--hw) var(--pacom-border-subtle);">
            <label class="dep-field">
              <span class="dep-field-label">设备名称</span>
              <input class="pacom-input" name="editDevName" value="${a(n.name)}" required ${w} />
            </label>
            <label class="dep-field">
              <span class="dep-field-label">所属功能区</span>
              <select class="pacom-select" name="editDevZone" ${w}>
                <option value="">暂不分配</option>
                ${f.map($=>`<option value="${a($.id)}" ${n.logicalZoneId===$.id?"selected":""}>${a($.name)}</option>`).join("")}
              </select>
            </label>
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
              <button type="button" class="pacom-btn pacom-btn--danger pacom-btn--sm" data-del-dev="${a(n.id)}" ${w}>删除设备</button>
              <div style="display:inline-flex; gap:6px;">
                <button type="button" class="pacom-btn pacom-btn--sm" data-toggle-edit-dev-meta="1">取消</button>
                <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${w}>保存</button>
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
                  <span class="dep-drawer-section-title">回路可视化灯点（${r.length}）</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-add-light-marker="${a(n.id)}" ${h}>+ 添加灯点</button>
                </div>
                ${r.length===0?'<span class="pacom-row-sub">可切至画布「回路灯点」直接点图落点，或点右上角添加</span>':r.map($=>`
                          <div class="pacom-receipt-item" style="padding:8px 10px;">
                            <span style="font-size:14px;"><strong>${a($.channel)}</strong> ｜ ${a($.label)}</span>
                            <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-del-light-marker="${a($.id)}" ${h}>删除</button>
                          </div>`).join("")}
              </div>`:""}

          ${oa(n)?`
              <div class="dep-drawer-section">
                <div class="dep-drawer-section-head">
                  <span class="dep-drawer-section-title">
                    <span>蓝牙 Mesh 节点角色</span>
                    ${fa("蓝牙 Mesh 角色说明","Proxy 代理建议每层启用 2–3 个供现场移动端接入；Relay 中继建议控制在总节点 10% 以内，面板默认关闭以避免广播风暴。")}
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
                    ${L.length===0?'<option value="">本层暂未登记网关（请先添加边缘网关）</option>':`<option value="">请选择上游网关</option>${L.map($=>`<option value="${a($.id)}" ${A.gatewayId===$.id?"selected":""}>${a($.name)}${$.connectivity==="offline"?"（离线）":""}</option>`).join("")}`}
                  </select>
                </label>`:`<input type="hidden" name="gatewayId" value="${a(n.id)}" />`}
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">通信协议</span>
                <select class="pacom-select" name="protocol" data-binding-field="protocol" ${o?"":"disabled"}>
                  ${Zn.map($=>`<option value="${$}" ${A.protocol===$?"selected":""}>${$.toUpperCase()}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">网络地址 / 主题</span>
                <input class="pacom-input" name="networkAddress" data-binding-field="networkAddress" placeholder="地址或主题" value="${a(A.networkAddress)}" ${o?"":"disabled"} />
              </label>
            </div>
            <label class="dep-field">
              <span class="dep-field-label">端口 / 回路</span>
              <input class="pacom-input" name="portOrChannel" data-binding-field="portOrChannel" placeholder="端口或回路" value="${a(A.portOrChannel)}" ${o?"":"disabled"} />
            </label>
            <label class="dep-field" data-modbus-unit ${A.protocol.startsWith("modbus_")?"":"hidden"}><span class="dep-field-label">Modbus 单元地址</span><input class="pacom-input" type="number" min="0" max="255" step="1" name="modbusUnitId" data-binding-field="modbusUnitId" placeholder="未登记" value="${a(A.modbusUnitId)}" ${o?"":"disabled"}></label>
            <div class="dep-drawer-switch-row">
              <span>现场物理安装已复核</span>
              <button type="button" class="pacom-switch" role="switch" aria-checked="${A.physicalInstalled}" aria-label="切换现场物理安装复核状态" data-toggle-phys="1" ${o?"":"disabled"}><span class="pacom-switch-thumb"></span></button>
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
                  <label class="dep-field"><span class="dep-field-label">制冷下限 (°C)</span><input class="pacom-input" name="coolMinC" type="number" step="0.5" min="16" max="30" value="${u.coolMinC??22}" ${v} /></label>
                  <label class="dep-field"><span class="dep-field-label">制热上限 (°C)</span><input class="pacom-input" name="heatMaxC" type="number" step="0.5" min="16" max="32" value="${u.heatMaxC??26}" ${v} /></label>
                  <label class="dep-field"><span class="dep-field-label">无人节能延时 (分)</span><input class="pacom-input" name="unoccupiedDelayMin" type="number" min="1" max="240" value="${u.unoccupiedDelayMin??20}" ${v} /></label>
                  <label class="dep-field"><span class="dep-field-label">防频繁启停 (分)</span><input class="pacom-input" name="minCycleMin" type="number" min="1" max="30" value="${u.minCycleMin??5}" ${v} /></label>
                </div>`:n.category==="gateway"?`
                  <div>
                    <div class="dep-drawer-section-title">网关离线自治与心跳策略</div>
                    <div class="pacom-row-sub">断网时维持本地联动与边缘缓存上报，保存后需重同步并复检</div>
                  </div>
                  <div class="dep-param-grid">
                    <label class="dep-field"><span class="dep-field-label">心跳周期 (秒)</span><input class="pacom-input" name="heartbeatSec" type="number" min="5" max="300" value="${u.heartbeatSec??30}" ${v} /></label>
                    <label class="dep-field"><span class="dep-field-label">断网自治保持 (分)</span><input class="pacom-input" name="offlineHoldMin" type="number" min="5" max="1440" value="${u.offlineHoldMin??120}" ${v} /></label>
                    <label class="dep-field" style="grid-column:span 2;"><span class="dep-field-label">边缘缓存刷新间隔 (秒)</span><input class="pacom-input" name="cacheFlushSec" type="number" min="10" max="600" value="${u.cacheFlushSec??60}" ${v} /></label>
                  </div>`:n.category==="meter"?`
                    <div>
                      <div class="dep-drawer-section-title">智能电表计量采集参数</div>
                      <div class="pacom-row-sub">配置轮询周期、互感器变比倍率与需量统计滑窗</div>
                    </div>
                    <div class="dep-param-grid">
                      <label class="dep-field"><span class="dep-field-label">采集轮询周期 (秒)</span><input class="pacom-input" name="pollSec" type="number" min="5" max="300" value="${u.pollSec??15}" ${v} /></label>
                      <label class="dep-field"><span class="dep-field-label">CT 变比倍率</span><input class="pacom-input" name="ctRatio" type="number" min="1" max="1000" value="${u.ctRatio??1}" ${v} /></label>
                      <label class="dep-field" style="grid-column:span 2;"><span class="dep-field-label">需量滑窗周期 (分)</span><input class="pacom-input" name="demandWindowMin" type="number" min="5" max="60" value="${u.demandWindowMin??15}" ${v} /></label>
                    </div>`:`
                    <div>
                      <div class="dep-drawer-section-title">人感与光感自治参数</div>
                      <div class="pacom-row-sub">保存后需在「设备网络」重新同步边缘并复执行自检</div>
                    </div>
                    <div class="dep-param-grid">
                      <label class="dep-field"><span class="dep-field-label">自动关灯延时 (分)</span><input class="pacom-input" name="offDelayMin" type="number" min="1" max="180" value="${u.offDelayMin}" ${v} /></label>
                      <label class="dep-field"><span class="dep-field-label">恢复自动延时 (分)</span><input class="pacom-input" name="restoreMin" type="number" min="1" max="180" value="${u.restoreMin}" ${v} /></label>
                      <label class="dep-field"><span class="dep-field-label">开灯光感门限 (lx)</span><input class="pacom-input" name="luxOn" type="number" min="10" max="2000" value="${u.luxOn}" ${v} /></label>
                      <label class="dep-field"><span class="dep-field-label">关灯光感门限 (lx)</span><input class="pacom-input" name="luxOff" type="number" min="10" max="2000" value="${u.luxOff}" ${v} /></label>
                    </div>`}
            <button class="pacom-btn pacom-btn--primary" type="submit" ${v}>保存设备参数</button>
          </form>`}
      </div>
    </aside>
  `}function ml(e){const{tree:t,canEdit:n,caps:o}=e;if(t.projects.length===0)return`
      <div class="dep-work-row--canvas">
        <main class="pacom-spatial-stage" style="flex:1; min-width:0; display:flex; align-items:center; justify-content:center; padding:24px;">
          <div style="max-width:480px; width:100%;">${va(n,o.spatial,"map-pin")}</div>
        </main>
      </div>`;const l=e.activeBuildingId?e.sortedBuildingFloors(e.activeBuildingId):[],d=l.find(c=>c.id===e.activeFloorId)??l[0],r=e.floorDevices,u=t.zones.filter(c=>c.floorId===e.activeFloorId),m=e.drawerOpen?r.find(c=>c.id===e.selectedId)??null:null,h=e.canvasSearch.trim().toLowerCase(),b=r.filter(c=>!(e.deviceFilter==="unverified"&&c.physicalInstalled||e.deviceFilter==="unplaced"&&c.planPoint||h&&!`${c.name} ${e.getZoneLabel(c.logicalZoneId)}`.toLowerCase().includes(h))),v=r.filter(c=>!c.planPoint).length,w=e.planChangeAlerts[e.activeFloorId]??null,f=r.find(c=>c.category==="lighting")??null,L=e.canvasBrush==="light_marker"&&m?.category==="lighting"&&n&&o.lightMarkers,A=!!d?.plan,$=Fa(n,o.spatial,"待后端空间建档接口对接");return`
    <div class="dep-work-row--canvas">
      <main class="pacom-spatial-stage" style="flex:1; min-width:0;">
        ${A?`
            <div class="pacom-hud-search-wrap dep-marking-search" data-open="${e.hudPoolOpen}">
              <button type="button" class="pacom-btn dep-open-compact-search" data-compact-search aria-label="搜索设备与打开设备池">${oe("search",16)}</button>
              <div class="pacom-hud-bar" style="padding:0 6px 0 12px;">
                ${oe("search",16)}
                <input class="pacom-hud-input" name="canvasSearch" data-dep-canvas-search placeholder="搜索本层设备或功能区…" value="${a(e.canvasSearch)}" aria-label="搜索本层设备" />
                <button type="button" class="pacom-hud-pill" style="${e.hudPoolOpen?"background:var(--pacom-selected-layer); color:var(--pacom-text-primary);":""}" data-toggle-hud-pool="1">设备池 ${r.length}${v>0?` ｜ 未标记 ${v}`:""}</button>
              </div>

              ${e.hudPoolOpen?`
                  <div class="pacom-hud-sheet">
                    <div class="pacom-hud-sheet-head">
                      <strong style="font-size:14px; font-weight:500;">${a(d?.name??"当前楼层")} 设备池（${b.length}）</strong>
                      <button type="button" class="pacom-drawer-close" data-close-hud-pool="1" aria-label="收起">${oe("x",16)}</button>
                    </div>
                    <div class="pacom-pane-toolbar" style="padding:8px 10px;">
                      <div class="pacom-tabs" role="tablist" aria-label="设备池筛选">
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.deviceFilter==="all"}" data-dev-filter="all">全部 ${r.length}</button>
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.deviceFilter==="unverified"}" data-dev-filter="unverified">待复核 ${r.filter(c=>!c.physicalInstalled).length}</button>
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.deviceFilter==="unplaced"}" data-dev-filter="unplaced">未标记 ${r.filter(c=>!c.planPoint).length}</button>
                      </div>
                    </div>
                    <div class="pacom-list" style="padding:6px;">
                      ${b.length===0?'<div class="pacom-row-sub" style="padding:20px; text-align:center;">本层暂无匹配设备</div>':b.map(c=>`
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
                 <button type="button" class="pacom-drawer-close" style="width:22px; height:22px;" data-dismiss-canvas-notice="1" aria-label="关闭提示">${oe("x",12)}</button>
               </div>`:""}

        ${e.placingMode&&m?`<div class="dep-canvas-mode-pill" role="status">
                 <span>正在定位「${a(m.name)}」，请点击平面图落点</span>
                 <button type="button" class="dep-canvas-mode-cancel" data-toggle-place="1">取消</button>
               </div>`:L?`<div class="dep-canvas-mode-pill" role="status">
                   <span>回路灯点模式：点击平面图为「${a(m.name)}」布置灯点</span>
                   <button type="button" class="dep-canvas-mode-cancel" data-brush="device">退出</button>
                 </div>`:e.canvasBrush==="light_marker"?`<div class="dep-canvas-mode-pill" role="status">
                     <span>回路灯点模式：请先选择一台照明回路设备</span>
                     ${f?`<button type="button" class="dep-canvas-mode-cancel" data-pick-dev="${a(f.id)}">选中 ${a(ho(f))}</button>`:""}
                   </div>`:w?`<div class="dep-canvas-mode-pill" role="status">
                       <span>底图已更新至 v${w.currentVersion}，请核对本层 ${r.filter(c=>c.planPoint).length} 个点位</span>
                       <button type="button" class="dep-canvas-mode-cancel" data-open-plan-swap-review="${a(e.activeFloorId)}">核对受影响点位</button>
                     </div>`:e.canvasBrush==="zone"&&d?.plan&&!u.some(c=>c.outline)?`<div class="dep-canvas-empty-hint" role="status"><span>本层尚无已绘制的功能区。</span>
                         <button type="button" class="pacom-btn" data-jump-floor-config="${a(d.id)}">前往楼层配置</button></div>`:d?.plan&&r.length===0?`<div class="dep-canvas-empty-hint" role="status">
                         <span>本层底图已就绪，点击右上角「+ 新增设备」即可开始标记</span>
                       </div>`:""}

        <div class="pacom-canvas-stage" data-role="dep-stage" style="cursor:${e.placingMode||L?"crosshair":"grab"};">
          ${d?.plan?`
              <div class="pacom-canvas-viewport" data-role="dep-viewport" style="transform: translate(${e.panX}px, ${e.panY}px) scale(${e.zoom});">
                <div class="pacom-plan-wrap" data-role="deploy-plan">
                  <img class="pacom-plan-img" src="${a(d.plan.imageUrl)}" alt="${a(d.name)} 平面底图" />
                  ${eo(d,u,{labels:e.canvasBrush==="zone"})}
                  ${r.filter(c=>c.planPoint).map(c=>{const K=n&&e.canvasBrush==="device"&&!e.placingMode,ee=c.connectivity==="offline"?"pacom-dot--critical":c.connectivity==="unknown"||!c.hardwareBinding?"pacom-dot--offline":c.physicalInstalled?"pacom-dot--online":"pacom-dot--warning";return`
                        <button type="button" class="pacom-pin ${c.id===e.selectedId&&e.drawerOpen?"is-selected":""} ${c.connectivity==="offline"?"pacom-pin--offline":""} ${K?"is-draggable":""}"
                          style="left:${(c.planPoint.x*100).toFixed(2)}%; top:${(c.planPoint.y*100).toFixed(2)}%;"
                          data-pick-dev="${a(c.id)}" ${K?`data-drag-pin="${a(c.id)}"`:""}
                          title="${a(c.name)}${c.physicalInstalled?" ｜ 已复核":" ｜ 待复核"}${K?"（可直接拖拽调整坐标）":""}">
                          <span class="pacom-dot ${ee}"></span>
                          <span>${a(ho(c))}</span>
                        </button>`}).join("")}
                  ${e.canvasBrush==="light_marker"?e.lightMarkers.filter(c=>r.some(K=>K.id===c.deviceId)).map(c=>`
                            <span class="dep-light-dot" style="left:${(c.x*100).toFixed(1)}%; top:${(c.y*100).toFixed(1)}%;" title="${a(c.label)}（${a(c.channel)}）">
                              ${oe("sparkles",12)}<span>${a(c.label.slice(0,6))}</span>
                            </span>`).join(""):""}
                </div>
              </div>`:`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                  <div class="dep-empty-card" data-single-floor-drop="${a(e.activeFloorId)}" style="max-width:440px; width:100%;">
                    <div class="dep-empty-icon">${oe("upload",20)}</div>
                    <strong class="dep-empty-title">${a(d?.name??"当前楼层")} 暂未上传 2D 平面底图</strong>
                    <span class="pacom-row-sub">${n&&o.spatial?"可直接将平面底图拖拽至此，或点击下方按钮原地上传，上传后立即在此标记设备。":"当前角色为只读权限，请联系项目管理员先为本层上传平面底图。"}</span>
                    ${n&&o.spatial?`<div style="display:flex; gap:8px; flex-wrap:wrap; justify-content:center;">
                             <label class="pacom-btn pacom-btn--primary" style="cursor:pointer;">
                               <span>上传 ${a(d?.name??"本层")} 平面底图</span>
                               <input type="file" name="markingNoPlanUpload_${a(e.activeFloorId)}" accept="image/*" data-upload-floor="${a(e.activeFloorId)}" style="display:none;" ${$} />
                             </label>
                             <button type="button" class="pacom-btn" data-jump-floor-config="${a(e.activeFloorId)}">前往项目配置</button>
                           </div>`:""}
                  </div>
                </div>`}
        </div>

        ${No(l,e.activeFloorId,"scrubber-floor")}

        ${A?`
            <div class="pacom-canvas-dock" role="toolbar" aria-label="标记图层与缩放">
              <button type="button" class="pacom-dock-btn" aria-pressed="${e.canvasBrush==="device"}" data-brush="device">设备标记</button>
              <button type="button" class="pacom-dock-btn" aria-pressed="${e.canvasBrush==="light_marker"}" data-brush="light_marker">回路灯点</button>
              <button type="button" class="pacom-dock-btn" aria-pressed="${e.canvasBrush==="zone"}" data-brush="zone">功能区</button>
              <span class="pacom-dock-sep" aria-hidden="true"></span>
              <button type="button" class="pacom-dock-icon" data-dep-zoom="out" aria-label="缩小">${oe("minus",16)}</button>
              <button type="button" class="pacom-dock-btn" style="padding:0 8px; font-variant-numeric:tabular-nums;" data-dep-zoom="reset" data-role="dep-zoom-label">${Math.round(e.zoom*100)}%</button>
              <button type="button" class="pacom-dock-icon" data-dep-zoom="in" aria-label="放大">${oe("plus",16)}</button>
            </div>`:""}
      </main>
      ${Jo(e,!1)}
    </div>
  `}function fl(e){if(e.tree.projects.length===0)return va(e.canEdit,e.caps.spatial,"list");const t=e.viewScope.level!=="floor",n=e.floorDevices,o=To(e),l=n.filter(f=>f.connectivity==="online").length,d=n.filter(f=>f.connectivity==="offline").length,r=n.filter(Po).length,u=!!(e.listSearch.trim()||e.listStatusFilter!=="all"||e.listCategoryFilter!=="all"),m=e.floorDeviceLoadState??{},h=t?Object.entries(m).filter(([,f])=>f.state!=="loaded"):e.activeFloorId&&m[e.activeFloorId]&&m[e.activeFloorId].state!=="loaded"?[[e.activeFloorId,m[e.activeFloorId]]]:[],b=h.length>0,v=b&&h.every(([,f])=>f.state==="forbidden"),w=b?n.length===0?v?"当前范围无权查看设备列表（403）":"当前范围设备列表读取失败，暂无法统计数量":`筛选结果 ${o.length} 台 · 已读取 ${n.length} 台（另有 ${h.length} 个楼层读取失败或无权查看）`:`筛选结果 ${o.length} 台 · 当前范围 ${n.length} 台（${l} 在线、${d} 离线${r?`、${r} 待入网`:""}）`;return`
    <div class="dep-work-row--list ${e.drawerOpen?"is-drawer-open":""}">
      <div class="dep-work-main">
        ${En("设备展示","inventory-view",[["list","清单"],["topology","拓扑"]],e.inventoryView)}
        <div class="pacom-log-toolbar">
          <div class="pacom-log-filters">
            <input class="pacom-input" name="deviceListSearch" style="width:220px;" data-list-search placeholder="搜索设备名称或功能区…" value="${a(e.listSearch)}" aria-label="搜索设备列表" />
            <select class="pacom-select" name="deviceListFilter" data-list-filter aria-label="按设备状态筛选">
              <option value="all" ${e.listStatusFilter==="all"?"selected":""}>全部状态（${n.length}）</option>
              <option value="online" ${e.listStatusFilter==="online"?"selected":""}>仅看在线（${l}）</option>
              <option value="offline" ${e.listStatusFilter==="offline"?"selected":""}>仅看离线（${d}）</option>
              ${r>0||e.listStatusFilter==="waiting"?`<option value="waiting" ${e.listStatusFilter==="waiting"?"selected":""}>待入网（${r}）</option>`:""}
              <option value="unverified" ${e.listStatusFilter==="unverified"?"selected":""}>待物理复核（${n.filter(f=>!f.physicalInstalled).length}）</option>
            </select>
            <select class="pacom-select" name="deviceCategoryFilter" data-list-cat-filter aria-label="按设备类别筛选">
              <option value="all" ${e.listCategoryFilter==="all"?"selected":""}>全部类别</option>
              ${Object.keys(Ga).map(f=>`<option value="${f}" ${e.listCategoryFilter===f?"selected":""}>${Ga[f]}</option>`).join("")}
            </select>
            <button type="button" class="pacom-square-icon-btn" data-refresh-dep="1" title="刷新设备列表" aria-label="刷新设备列表">${oe("refresh-cw",16)}</button>
          </div>
          <span class="pacom-row-sub">${a(w)}</span>
        </div>

        ${e.inventoryView==="topology"?Ko(e,o):`<div class="pacom-table-card">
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
                ${o.length===0?n.length===0?b?`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>${v?"无权查看当前范围设备（403）":"设备列表读取失败"}</strong><span>${a(h.map(([,f])=>f.message).filter(Boolean).join("；")||"请刷新重试或联系管理员核对楼层权限。")}</span><button type="button" class="pacom-btn pacom-btn--sm" style="margin-top:6px;" data-refresh-dep="1">重新加载</button></div></td></tr>`:`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>当前范围暂无登记设备</strong><span>${t?"在设备标记中选择楼层后可登记设备。":"登记设备后可到楼层图上标记位置。"}</span>${!t&&e.canEdit&&e.caps.createDevice?'<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" style="margin-top:6px;" data-open-new-dev="1">+ 新增设备</button>':""}</div></td></tr>`:`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>暂无匹配筛选条件的设备</strong><span>可调整搜索关键词或清空状态与类别筛选条件。</span>${u?'<button type="button" class="pacom-btn pacom-btn--sm" style="margin-top:6px;" data-clear-list-filter="1">清空筛选</button>':""}</div></td></tr>`:o.map(f=>`
                          <tr style="${t?"":"cursor:pointer;"} ${f.id===e.selectedId&&e.drawerOpen?"background:var(--pacom-selected-layer);":""}" ${t?"":`data-open-dev-drawer="${a(f.id)}"`}>
                            <td>
                              <div style="font-weight:450;">${a(f.name)}</div>
                              <div class="pacom-row-sub">${t?a(aa(e.tree,f.floorId,e.viewScope.level==="all-projects"))+" · ":""}${a(e.getZoneLabel(f.logicalZoneId))} ｜ ${a(Ga[f.category])} ｜ v${f.version}</div>
                              <div class="dep-compact-meta">
                                <span class="pacom-badge ${f.hardwareBinding?"pacom-badge--neutral":"pacom-badge--warning"}">${f.hardwareBinding?f.hardwareBinding.protocol.toUpperCase():"未绑定"}</span>
                                <span class="pacom-badge ${f.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${f.physicalInstalled?"已复核":"待复核"}</span>
                                ${f.planPoint?"":'<span class="pacom-badge pacom-badge--warning">未标记</span>'}
                              </div>
                            </td>
                            <td class="dep-col-secondary"><span class="${f.planPoint?"dep-coordinates":"pacom-badge pacom-badge--warning"}">${f.planPoint?`${Math.round(f.planPoint.x*100)}%, ${Math.round(f.planPoint.y*100)}%`:"未标记"}</span></td>
                            <td class="dep-col-secondary">${f.hardwareBinding?`<strong>${a(f.hardwareBinding.protocol.toUpperCase())} · ${a(f.hardwareBinding.networkAddress)}</strong><div class="pacom-row-sub">${a(f.hardwareBinding.portOrChannel||"通道待登记")}</div>`:"未绑定"}</td>
                            <td class="dep-col-secondary"><span class="pacom-badge ${f.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${f.physicalInstalled?"已复核":"待复核"}</span></td>
                            <td>${(()=>{const L=Xa(f.connectivity,!!f.hardwareBinding);return`<span class="pacom-badge ${L.cls}">${L.label}</span>`})()}</td>
                            <td class="dep-device-actions">
                              <div class="dep-object-actions">
                                ${t?`<button type="button" class="pacom-btn pacom-btn--sm" data-open-scoped-device="${a(f.id)}">查看设备</button>`:`<button type="button" class="pacom-btn pacom-btn--sm" data-view-binding="${a(f.id)}">查看绑定</button>
                                ${Xo("dep-device-"+f.id,f.name,`
                                ${f.hardwareBinding&&!f.physicalInstalled&&e.canEdit?`<button type="button" class="pacom-btn pacom-btn--sm" data-quick-verify-dev="${a(f.id)}">一键复核</button>`:""}
                                <button type="button" class="pacom-btn pacom-btn--sm" data-ping-dev="${a(f.id)}" ${e.canEdit?"":'disabled title="需部署编辑权限"'}>定位闪灯</button>
                                <button type="button" class="pacom-btn pacom-btn--sm" data-open-dev-params="${a(f.id)}">配置</button>
                                <button type="button" class="pacom-btn pacom-btn--sm" data-ftt-dev="${a(f.id)}" ${e.canEdit?"":'disabled title="当前角色为只读权限"'}>单机自检</button>`)}`}
                              </div>
                            </td>
                          </tr>`).join("")}
              </tbody>
            </table>
          </div>

        </div>`}
      </div>
      ${Jo(e,!0)}
    </div>
  `}function gl(e){if(e.tree.projects.length===0)return va(e.canEdit,e.caps.spatial,"folder-kanban");const t=Fa(e.canEdit,e.caps.deviceGroups,"待后端设备分组接口对接"),n=new Map(e.floorDevices.map(b=>[b.id,b])),o=e.groupSearch.trim().toLowerCase(),l=e.groups.filter(b=>[b.name,...b.deviceIds.map(v=>n.get(v)?.name??"")].some(v=>v.toLowerCase().includes(o))),d=l.filter(b=>b.track==="mesh_auto"),r=l.filter(b=>b.track==="cloud_biz"),u=l.find(b=>b.id===e.selectedGroupId)??l[0],m=b=>{const v=b.map(w=>n.get(w)?.name??w).slice(0,3);return v.length===0?"暂未编排成员设备":`${v.join("、")}${b.length>3?` 等 ${b.length} 台`:""}`},h=b=>{const v=b.deviceIds.map(f=>n.get(f)),w=b.track==="mesh_auto"&&b.groupType.includes("灯")&&!v.some(f=>f?.category==="lighting");return`
    <div class="pacom-setting-row dep-group-row" data-selected="${b.id===u?.id}">
      <div class="pacom-setting-meta" style="gap:4px;">
        <span class="pacom-setting-title" style="flex-wrap:wrap; row-gap:4px;">
          <button type="button" class="dep-text-button" data-select-group="${a(b.id)}" aria-expanded="${b.id===u?.id}">${a(b.name)}</button>
          <span class="pacom-badge pacom-badge--neutral" style="white-space:nowrap;">${a(b.groupType)}</span>
          ${w?'<span class="pacom-badge pacom-badge--warning" style="white-space:nowrap;">缺照明执行端</span>':""}
        </span>
        <span class="dep-group-desc">${b.deviceIds.length} 台成员 · ${v.filter(f=>!f||f.connectivity!=="online").length} 台待检查 ｜ ${a(m(b.deviceIds))}</span>
      </div>
      <div class="pacom-setting-control">
        <button type="button" class="pacom-btn pacom-btn--sm" data-test-group="${a(b.id)}" ${e.canEdit?"":'disabled title="需部署编辑权限"'}>组控测试</button>
        ${Xo("dep-group-"+b.id,b.name,`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-group="${a(b.id)}" ${t}>编辑</button>
        <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-group="${a(b.id)}" ${t}>删除</button>`)}
      </div>
    </div>`};return`
    <input type="search" class="pacom-input" aria-label="搜索分组或成员" placeholder="搜索组名或成员" data-group-search value="${a(e.groupSearch)}">
    <div class="dep-group-columns">
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title" style="display:inline-flex; align-items:center; gap:6px;">
            <span>端侧蓝牙 Mesh 自治组（${d.length}）</span>
            ${fa("端侧蓝牙 Mesh 自治组说明","用于照明与人感/光感本地自治联动，断网仍可端侧执行；系统会自动纳入本层蓝牙适配器或边缘网关以防状态漏报。")}
          </h2>
        </div>
        <div class="pacom-settings-card">
          ${d.length===0?`<div class="pacom-setting-row"><span class="pacom-row-sub">${o?"没有匹配的端侧自治分组":"本层暂无端侧自治分组"}</span></div>`:d.map(h).join("")}
        </div>
      </section>

      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title" style="display:inline-flex; align-items:center; gap:6px;">
            <span>云端业务分组（${r.length}）</span>
            ${fa("云端业务分组说明","适用于空调、标牌或行政部门批控场景，无需依赖蓝牙 Mesh 配网，可供空间总览与智能策略复用。")}
          </h2>
        </div>
        <div class="pacom-settings-card">
          ${r.length===0?`<div class="pacom-setting-row"><span class="pacom-row-sub">${o?"没有匹配的云端业务分组":"本层暂无云端业务分组"}</span></div>`:r.map(h).join("")}
        </div>
      </section>
    </div>
    ${u?`<section class="dep-section-card"><h3>${a(u.name)} · 成员</h3>${u.deviceIds.map(b=>{const v=n.get(b);return v?`<div class="pacom-setting-row"><span>${a(v.name)} <small>${a(Xa(v.connectivity,!!v.hardwareBinding).label)}</small></span><button class="pacom-btn" data-topo-jump="${a(b)}">定位设备</button></div>`:"<p>成员资料不可用</p>"}).join("")||"<p>尚未添加成员</p>"}</section>`:""}
  `}function vl(e){if(e.tree.projects.length===0)return va(e.canEdit,e.caps.spatial,"waypoints");const t=e.floorDevices,n=t.filter(l=>l.category==="gateway"),o=t.filter(l=>l.connectivity==="online");return`<div class="dep-summary-strip"><span>网关 <b>${n.length}</b></span><span>关联末端 <b>${t.filter(l=>l.category!=="gateway"&&l.hardwareBinding).length}</b></span><span>无线末端 <b>${t.filter(l=>l.category!=="gateway"&&l.hardwareBinding&&oa(l)).length}</b> · 有线末端 <b>${t.filter(l=>l.category!=="gateway"&&l.hardwareBinding&&!oa(l)).length}</b></span><span>在线 <b>${o.length} / ${t.length}</b></span><span>基线 ${e.edgeSync.version>0?`v${e.edgeSync.version}`:"待建立"} · ${e.edgeSync.dirty||!e.edgeSync.lastSyncedAt?"待同步":"已同步"}<small>最近同步 ${a(e.edgeSync.lastSyncedAt||"暂无记录")}</small></span></div>
    ${En("设备网络关系","topo-mode",[["mesh","硬件绑定"],["business","业务联动"]],e.topoMode)}
    ${e.meshFindings.length?`<div class="dep-section-card">${e.meshFindings.map(l=>`<p>${a(l.title)} ${l.deviceId?`<button class="pacom-btn" data-topo-jump="${a(l.deviceId)}">定位</button>`:""}</p>`).join("")}<button class="pacom-btn" data-clear-mesh-findings>清除结果</button></div>`:""}
    ${e.topoMode==="mesh"?Ko(e):`<div class="dep-binding-graph">${e.groups.map(l=>`<div class="dep-graph-branch"><strong class="dep-graph-root">${a(l.name)}<small>${a(l.groupType)}</small></strong><ul class="dep-graph-targets">${l.deviceIds.map(d=>{const r=t.find(u=>u.id===d);return r?`<li><button class="dep-graph-node" data-topo-jump="${a(d)}">${a(r.name)}</button></li>`:"<li>成员资料不可用</li>"}).join("")}</ul></div>`).join("")||"<p>尚未登记业务分组</p>"}</div>`}`}function ma(e,t,n){return e?t?"":`disabled title="${a(n)}"`:'disabled title="当前角色为只读权限"'}function bl(e,t,n){const{tree:o,canEdit:l,caps:d}=e;if(o.projects.length===0)return va(l,d.spatial,"layers");const r=o.projects.find(m=>m.id===e.activeProjectId)??o.projects[0],u=o.buildings.filter(m=>m.projectId===r.id);if(e.projectDrill==="building"||e.projectDrill==="floor"){const m=u.find(h=>h.id===e.activeBuildingId)??u[0]??null;if(!m)return Io(e,r,u);if(e.projectDrill==="floor"){const h=e.sortedBuildingFloors(m.id),b=h.find(v=>v.id===e.activeFloorId)??h[0]??null;if(b)return yl(e,r,m,h,b,t,n)}return hl(e,r,u,m)}return Io(e,r,u)}function Qo(e,t){return e.managedFloorMode==="selected"?t.length?`指定楼层 · ${t.length>6?`${t.length} 个已建楼层`:t.map(n=>n.name).join("、")}`:"指定楼层 · 尚未添加":e.managedFloorMode?`整栋 · 地上 ${e.aboveFloors} 层${e.belowFloors>0?` · 地下 ${e.belowFloors} 层`:""}${e.hasRoof?" · 含 RF":""}`:`已建 ${t.length} 个楼层 · 管理范围待确认`}function es(e,t,n){return`<nav class="dep-project-location" aria-label="当前位置">
    <button type="button" class="dep-project-location-link" data-proj-drill="overview">${a(e)}</button>
    <span class="dep-project-location-sep" aria-hidden="true">›</span>
    ${n?`<button type="button" class="dep-project-location-link" data-proj-drill="building">${a(t)}</button><span class="dep-project-location-sep" aria-hidden="true">›</span><span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${a(n)}</span>`:`<span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${a(t)}</span>`}
  </nav>`}function Io(e,t,n){const{canEdit:o,caps:l}=e,d=ma(o,l.spatial,"待后端空间建档接口对接"),r=ma(o,l.createBuilding,"暂不支持创建楼宇与楼层"),u=n.flatMap(w=>e.sortedBuildingFloors(w.id)),m=Ys(t),h=Ks(t),b=u.filter(w=>!!w.plan).length,v=[t.city,t.address].filter(Boolean).join(" · ")||"地址待补充";return`
    <section class="dep-project-config dep-project-config--overview" aria-label="项目空间结构">
      <div class="dep-project-strip">
        <div class="dep-project-strip-main">
          <div class="dep-project-cover" aria-hidden="true">${t.imageUrl?`<img src="${a(t.imageUrl)}" alt="" />`:oe("building-2",20)}</div>
          <div class="dep-project-root-copy">
            <strong class="dep-project-root-name">${a(t.name)}</strong>
            <span class="pacom-row-sub">${a(v)}</span>
            <span class="pacom-row-sub">${n.length} 栋楼宇 · ${u.length} 个已建楼层${u.length?` · 底图 ${b}/${u.length}`:""}</span>
          </div>
        </div>
        <button type="button" class="pacom-btn" data-open-edit-proj="1" ${d}>编辑项目</button>
      </div>
      ${n.length===0?`<div class="dep-empty-card">
            <div class="dep-empty-icon">${oe("building-2",20)}</div>
            <strong class="dep-empty-title">尚未添加楼宇</strong>
            <span class="pacom-row-sub">添加楼宇时，可选择管理整栋或指定楼层。</span>
            ${m?`<a class="pacom-btn" href="${a(m)}" target="_blank" rel="noopener noreferrer">项目地图 ${oe("map-pin",14)}</a>`:h?`<span class="pacom-row-sub" data-project-coords="${a(h)}">${oe("map-pin",14)} 坐标：${a(h)}</span>`:""}
            <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-bld="1" ${r}>添加楼宇</button>
          </div>`:`<section class="dep-project-topology"><header><h2 class="pacom-section-title">空间拓扑</h2><div class="dep-tree-zoom"><output aria-label="当前缩放" data-tree-zoom-label>100%</output>${Uo()}</div></header><div class="dep-tree-frame"><div data-spatial-tree class="dep-spatial-children-scroll" tabindex="0" aria-label="${a(t.name)}的楼宇">
            <div class="dep-tree-scene"><svg class="dep-tree-edges" aria-hidden="true"></svg><div class="dep-tree-root" aria-current="true">${oe("building-2",16)} ${a(t.name)}</div><ul class="dep-spatial-children">
              ${n.map(w=>{const f=e.sortedBuildingFloors(w.id),L=f.filter($=>!!$.plan).length,A=w.managedFloorMode==="whole"?jn(w,f):[];return`<li class="dep-spatial-branch">
                  <article class="dep-building-card dep-project-building-card">
                    <button type="button" class="dep-project-building-open" data-drill-building="${a(w.id)}" aria-label="进入 ${a(w.name)} 楼层配置">
                      <span class="dep-building-stage">
                        ${w.imageUrl?`<img src="${a(w.imageUrl)}" alt="" />`:`<span class="dep-project-building-no-image">${oe("building-2",20)}<span>未上传楼宇图片</span></span>`}
                      </span>
                      <span class="dep-building-body">
                        <span class="dep-building-name"><span>${a(w.name)}</span></span>
                        <span class="pacom-row-sub dep-project-managed-description">${a(Qo(w,f))}</span>
                        <span class="pacom-row-sub">${f.length?`底图 ${L}/${f.length}${L===f.length?" · 已齐全":` · 待上传 ${f.length-L} 层`}`:"尚未添加楼层"}</span>
                      </span>
                      <span class="dep-building-arrow" aria-hidden="true">查看楼层 ${oe("chevron-right",14)}</span>
                    </button>
                    <div class="dep-project-building-actions">
                      ${A.length?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-fill-missing-floors="${a(w.id)}" ${d}>补齐 ${A.length} 个规划楼层</button>`:"<span></span>"}
                      <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-building="${a(w.id)}" ${d}>编辑</button>
                    </div>
                  </article>
                </li>`}).join("")}
            </ul></div>
          </div></div><footer>${m?`<a class="pacom-btn" href="${a(m)}" target="_blank" rel="noopener noreferrer">查看项目地图 ${oe("map-pin",14)}</a>`:h?`<span class="pacom-row-sub" data-project-coords="${a(h)}">${oe("map-pin",14)} 坐标：${a(h)}</span>`:'<span class="pacom-row-sub">待补充项目位置</span>'}</footer></section>`}
    </section>
  `}function hl(e,t,n,o){const{canEdit:l,caps:d}=e,r=ma(l,d.spatial,"待后端空间建档接口对接"),u=e.sortedBuildingFloors(o.id),m=u.filter(c=>!c.plan),h=m.length,b=h===1?m[0]:null,v=u.filter(c=>e.tree.zones.filter(K=>K.floorId===c.id).length===0).length,w=o.managedFloorMode==="whole"?jn(o,u):[],f=u.filter(c=>!c.areaSqm),L=f.filter(c=>c.kind==="above"?!0:c.kind==="below"?e.batchAreaIncludeBelow:c.kind==="roof"?e.batchAreaIncludeRoof:!1),A=e.floorListSearch.trim().toLowerCase(),$=u.filter(c=>{if(e.floorListFilter==="missing_plan"&&c.plan||e.floorListFilter==="missing_zone"&&e.tree.zones.filter(K=>K.floorId===c.id).length>0)return!1;if(A){const K=e.tree.zones.filter(ee=>ee.floorId===c.id).map(ee=>ee.name).join(" ");if(!`${c.name} ${K}`.toLowerCase().includes(A))return!1}return!0});return`
    <div class="dep-project-config dep-project-config--building">
    <div class="dep-drill-bar">
      <div class="dep-project-heading-copy">
        ${es(t.name,o.name)}
        <div class="dep-project-heading-meta">
        ${n.length>1?`<select class="pacom-select" name="drillBuildingSelect" data-switch-drill-building aria-label="切换当前楼宇">
                 ${n.map(c=>`<option value="${a(c.id)}" ${c.id===o.id?"selected":""}>${a(c.name)}</option>`).join("")}
               </select>`:""}
        <span class="pacom-row-sub dep-project-managed-description">${a(Qo(o,u))}</span>
        </div>
      </div>
      <div class="pacom-unified-head-actions">
        <div class="dep-row-menu-wrap dep-l2-more-wrap">
          <button type="button" class="pacom-square-icon-btn" data-toggle-l2-more="1" aria-haspopup="menu" aria-expanded="${e.l2MoreOpen}" aria-label="更多楼宇操作" title="更多楼宇操作">
            ${oe("more-horizontal",16)}
          </button>
          ${e.l2MoreOpen?`<div class="dep-row-menu" role="menu" style="min-width:148px;">
                   <button type="button" class="dep-row-menu-item" role="menuitem" data-edit-building="${a(o.id)}" ${r}>楼宇参数</button>
                   ${f.length>0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-batch-fill-area="${a(o.id)}" ${r}>批量填面积</button>`:""}
                   ${u.length>0&&w.length>0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-fill-missing-floors="${a(o.id)}" ${r}>补齐缺失 ${w.length} 层</button>`:""}
                   ${u.length>0&&h===0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-open-batch-modal="1" ${r}>批量替换底图</button>`:""}
                 </div>`:""}
        </div>
        ${u.length?`<button type="button" class="pacom-btn" data-open-new-floor="1" ${r}>新增楼层</button>`:""}
        ${b?`<label class="pacom-btn pacom-btn--primary dep-project-upload" style="opacity:${!l||!d.spatial?"0.45":"1"};">
                 <span>上传 ${a(b.name)} 底图</span>
                 <input type="file" class="dep-project-file-input" name="singleMissingPlan_${a(b.id)}" accept="image/*" data-upload-floor="${a(b.id)}" ${r} />
               </label>`:h>1?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-batch-modal="1" ${r}>批量上传底图</button>`:""}
      </div>
    </div>

    ${u.length===0?`
        <div class="dep-empty-card">
          <div class="dep-empty-icon">${oe("layers",20)}</div>
          <strong class="dep-empty-title">${a(o.name)} 暂无楼层</strong>
          <span class="pacom-row-sub">先添加需要管理的楼层，再上传对应的平面底图。</span>
          <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-floor="1" ${r}>新增楼层</button>
        </div>`:`
        <div class="pacom-log-toolbar">
          <div class="pacom-log-filters">
            <div class="pacom-tabs" role="tablist" aria-label="楼层筛选">
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorListFilter==="all"}" data-floor-list-filter="all">全部 ${u.length}</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorListFilter==="missing_plan"}" data-floor-list-filter="missing_plan">缺底图 ${h}</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorListFilter==="missing_zone"}" data-floor-list-filter="missing_zone">缺功能区 ${v}</button>
            </div>
            <input class="pacom-input" name="floorListSearch" style="width:220px;" data-floor-list-search placeholder="搜索楼层或功能区…" value="${a(e.floorListSearch)}" aria-label="搜索楼层或功能区" />
          </div>
        </div>

        ${e.batchAreaOpen?`<form data-apply-batch-area="${a(o.id)}" class="pacom-card" style="padding:14px 16px; gap:10px;">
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
                     <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${L.length===0||!l||!d.spatial?"disabled":""}>应用至 ${L.length} 个空缺层</button>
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
                ${$.length===0?'<tr><td colspan="6"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>当前筛选无匹配楼层</strong><span>可切换回「全部」查看已建楼层。</span></div></td></tr>':$.map(c=>{const K=e.tree.zones.filter(ee=>ee.floorId===c.id);return`
                            <tr style="cursor:pointer;" data-drill-floor="${a(c.id)}">
                              <td>
                                <div style="display:inline-flex; align-items:center; gap:8px;">
                                  <span class="pacom-dot ${c.plan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                  <strong>${a(c.name)}</strong>
                                </div>
                              </td>
                              <td><span class="pacom-row-sub">${c.areaSqm?`${c.areaSqm} m²`:"—"}</span></td>
                              <td><div class="dep-project-boundary-summary">${c.managementBoundary?.mode==="partial"?`<span>部分区域</span><span class="pacom-row-sub">${a(c.managementBoundary.areaName)}</span>${ga(c)?'<span class="pacom-badge pacom-badge--warning">边界待复核</span>':""}`:"<span>整层</span>"}</div></td>
                              <td>
                                <div style="display:inline-flex; align-items:center; gap:8px;">
                                  ${c.plan?`<button type="button" class="dep-floor-thumb" data-open-lightbox="1" data-lb-title="${a(o.name)} ${a(c.name)} 平面底图" data-lb-src="${a(c.plan.imageUrl)}" title="查看大图"><img src="${a(c.plan.imageUrl)}" alt="${a(c.name)}" /></button>
                                         <span class="pacom-badge ${e.planChangeAlerts[c.id]?"pacom-badge--warning":"pacom-badge--online"}">${e.planChangeAlerts[c.id]?"换图待核对":"已就绪"}</span>`:'<span class="pacom-badge pacom-badge--warning">待上传</span>'}
                                  <label class="pacom-btn pacom-btn--ghost pacom-btn--sm dep-project-upload" data-stop-row="1" style="opacity:${!l||!d.spatial?"0.45":"1"};">
                                    <span>${c.plan?"替换":"上传"}</span>
                                    <input type="file" class="dep-project-file-input" name="floorPlan_${a(c.id)}" accept="image/*" data-upload-floor="${a(c.id)}" ${r} />
                                  </label>
                                </div>
                              </td>
                              <td>
                                ${K.length>0?`<span>${K.length} 区</span> <span class="pacom-row-sub" style="margin-left:4px;">${a(K.slice(0,2).map(ee=>ee.name.replace(new RegExp(`^${c.name}\\s*`,"i"),"")).join("、"))}${K.length>2?"…":""}</span>`:'<span class="pacom-row-sub">未划分</span>'}
                              </td>
                              <td>
                                <div style="display:flex; justify-content:flex-end; gap:6px;">
                                  <button type="button" class="pacom-btn pacom-btn--sm" data-drill-floor-btn="${a(c.id)}">${l?"配置楼层":"查看楼层"}</button>
                                </div>
                              </td>
                            </tr>`}).join("")}
              </tbody>
            </table>
          </div>
          <div class="pacom-table-footer">
            <span>显示 ${$.length} / ${u.length} 层 ｜ 已传底图 ${u.length-h} 层</span>
          </div>
        </div>`}
    </div>
  `}function yl(e,t,n,o,l,d,r){const{canEdit:u,caps:m}=e,h=ma(u,m.spatial,"待后端空间建档接口对接"),b=ma(u,m.floorDocs,"待后端工程资料接口对接"),v=e.tree.zones.filter($=>$.floorId===l.id),w=e.floorDocs.filter($=>$.floorId===l.id),f=e.floorDevices.filter($=>$.floorId===l.id),L=o.filter($=>$.id!==l.id),A=u&&m.spatial;return`
    <div class="dep-project-config dep-project-config--floor">
    <div class="dep-drill-bar">
      <div class="dep-project-heading-copy">
        ${es(t.name,n.name,l.name)}
        <div class="dep-project-heading-meta">
          <span class="pacom-row-sub">${l.plan?`底图 v${l.plan.planVersion}`:"待上传底图"} · ${v.length} 个功能区</span>
        </div>
      </div>
      ${l.plan?`<div class="pacom-unified-head-actions">
        <button type="button" class="pacom-btn" data-jump-floor-marking="${a(l.id)}">前往设备标记 →</button>
      </div>`:""}
    </div>

    <div class="dep-floor-workbench">
      <div class="dep-fit-area">${No(o,l.id,"drill-floor-btn")}${l.plan?Uo():""}</div>
      <button type="button" data-floor-inspector class="pacom-btn dep-inspector-switch" aria-expanded="true">收起详情</button>
      ${l.plan?d(l):""}
    <div class="dep-plan-preview-box" ${A?`data-single-floor-drop="${a(l.id)}"`:""}>
      ${l.plan?`<div class="dep-plan-toolbar">
        <button type="button" class="dep-plan-tool-btn" data-open-lightbox="1" data-lb-title="${a(n.name)} ${a(l.name)} 平面底图" data-lb-src="${a(l.plan.imageUrl)}">查看大图</button>
        <label class="dep-plan-tool-btn dep-project-upload" style="opacity:${A?"1":"0.45"};">
          <span>替换底图</span>
          <input type="file" class="dep-project-file-input" name="floorPlanDrop_${a(l.id)}" accept="image/*" data-upload-floor="${a(l.id)}" ${h} />
        </label>
        ${l.managementBoundary?.mode==="partial"||v.some($=>$.outline)?"":`<button type="button" class="dep-plan-tool-btn" style="color:var(--pacom-status-critical);" data-clear-floor-plan="${a(l.id)}" ${h}>移除底图</button>`}
      </div>`:""}
      ${l.plan?r(l):`<div class="dep-plan-empty-drop">
               <div class="dep-empty-icon">${oe("upload",20)}</div>
               <strong style="font-size:14px; font-weight:450; color:var(--pacom-text-primary);">${a(l.name)} 尚未上传平面底图</strong>
               <span class="pacom-row-sub">${A?"拖拽图片到此处，或选择文件。支持 WebP / PNG / JPG。":u?"底图上传功能暂不可用。":"可由具有编辑权限的成员上传底图。"}</span>
               ${A?`<label class="pacom-btn pacom-btn--primary dep-project-upload">
                 <span>选择平面图文件</span>
                 <input type="file" class="dep-project-file-input" name="floorPlanEmpty_${a(l.id)}" accept="image/*" data-upload-floor="${a(l.id)}" ${h} />
               </label>`:""}
             </div>`}
    </div>

    ${l.plan?"":d(l)}
    </div>

    <section class="pacom-section">
      <div class="pacom-section-head">
        <h2 class="pacom-section-title">楼层属性与空间划分</h2>
        <span class="pacom-row-sub">已关联 ${f.length} 台设备 ｜ ${v.length} 个功能区</span>
      </div>
      <div class="pacom-settings-card">
        <div class="pacom-setting-row pacom-setting-row--end">
          <form data-save-floor="${a(l.id)}" style="display:flex; align-items:flex-end; gap:12px; flex-wrap:wrap; flex:1;">
            <label class="dep-field" style="width:120px;">
              <span class="dep-field-label">楼层名称</span>
              <input class="pacom-input" name="fName" value="${a(l.name)}" required ${h} />
            </label>
            <label class="dep-field" style="width:150px;">
              <span class="dep-field-label">建筑面积 (m²)</span>
              <input class="pacom-input" name="fArea" type="number" step="0.1" value="${a(l.areaSqm??"")}" placeholder="选填" ${h} />
            </label>
            <button type="submit" class="pacom-btn" ${h}>保存属性</button>
          </form>
          <button type="button" class="pacom-btn pacom-btn--danger" data-delete-floor="${a(l.id)}" ${!u||!m.spatial||f.length>0?`disabled title="${f.length>0?`已关联 ${f.length} 台设备，请先解绑后再删除`:u?"待后端空间建档接口对接":"当前角色为只读权限"}"`:""}>删除楼层</button>
        </div>

        <div class="pacom-setting-row" style="justify-content:space-between; gap:12px;">
          <div style="display:flex; align-items:center; gap:8px;">
            <div class="pacom-tabs" role="tablist" aria-label="楼层附属配置">
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorDetailTab==="zones"}" data-floor-detail-tab="zones">功能区（${v.length}）</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorDetailTab==="docs"}" data-floor-detail-tab="docs">工程资料（${w.length}）</button>
            </div>
            ${fa("功能区与工程资料说明","功能区用于按办公区、实验区、会议室等逻辑范围归类设备与策略；跨楼层复用名称和类型，轮廓在各层图纸上分别绘制。")}
          </div>
          ${e.floorDetailTab==="zones"?v.length>0&&L.length>0?`<button type="button" class="pacom-btn" data-open-copy-zones="${a(l.id)}" ${h}>复用至其他层…</button>`:"":`<label class="pacom-btn" style="cursor:${!u||!m.floorDocs?"not-allowed":"pointer"}; opacity:${!u||!m.floorDocs?"0.45":"1"};">
                   <span>+ 关联文件</span>
                   <input type="file" name="attachDoc_${a(l.id)}" accept=".pdf,.xlsx,.xls,.csv,.doc,.docx,.dwg,.png,.jpg,.jpeg,.webp,.txt" data-attach-doc="${a(l.id)}" style="display:none;" ${b} />
                 </label>`}
        </div>

        ${e.floorDetailTab==="zones"?`
              ${v.length===0?`
                  <div class="pacom-setting-row" style="flex-direction:column; align-items:flex-start; gap:10px;">
                    <span class="pacom-row-sub">可用模板批量添加功能区名称，再在图上绘制轮廓。</span>
                    <div style="display:flex; flex-wrap:wrap; gap:8px;">
                      ${Vo.map($=>`<button type="button" class="pacom-btn pacom-btn--sm" data-apply-zone-tpl="${a($.key)}" data-tpl-floor="${a(l.id)}" ${h}>+ ${a($.label)}</button>`).join("")}
                    </div>
                  </div>`:v.map($=>e.editingZoneId===$.id?`
                            <form class="pacom-setting-row" style="gap:10px; justify-content:flex-start; align-items:flex-end;" data-save-edit-zone="${a($.id)}" data-zone-floor="${a(l.id)}">
                              <label class="dep-field" style="width:220px;">
                                <span class="dep-field-label">功能区名称</span>
                                <input class="pacom-input" name="zName" maxlength="80" value="${a($.name)}" required ${h} />
                              </label>
                              <label class="dep-field" style="width:140px;">
                                <span class="dep-field-label">空间类型</span>
                                <select class="pacom-select" name="zCat" ${h}>
                                  ${Object.keys(Ea).map(c=>`<option value="${c}" ${$.category===c?"selected":""}>${Ea[c]}</option>`).join("")}
                                </select>
                              </label>
                              <button type="submit" class="pacom-btn pacom-btn--primary" ${h}>保存</button>
                              <button type="button" class="pacom-btn" data-cancel-edit-zone="1">取消</button>
                            </form>`:`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">${a($.name)} <span class="pacom-badge pacom-badge--neutral">${a(Ea[$.category]??$.category)}</span></span><span class="pacom-row-sub">${$.outline?Ca($,l)?"轮廓待复核":"已绘制轮廓":"待绘制"}</span>
                              </div>
                              <div class="pacom-setting-control">
                                ${l.plan?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-zone-list-draw="${a($.id)}" ${ga(l)?'disabled title="请先复核管理边界"':h}>${$.outline?Ca($,l)?"复核轮廓":"编辑轮廓":"绘制轮廓"}</button>`:""}
                                <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-zone="${a($.id)}" ${h}>编辑资料</button>
                                <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-zone="${a($.id)}" ${h}>删除</button>
                              </div>
                            </div>`).join("")}
              <form class="pacom-setting-row" style="gap:10px; justify-content:flex-start; align-items:flex-end;" data-add-zone="${a(l.id)}">
                <label class="dep-field" style="width:240px;">
                  <span class="dep-field-label">新增功能区</span>
                  <input class="pacom-input" name="zoneName" maxlength="80" placeholder="如：${a(l.name)} 东侧实验区" required ${h} />
                </label>
                <label class="dep-field" style="width:140px;">
                  <span class="dep-field-label">空间类型</span>
                  <select class="pacom-select" name="zoneCat" ${h}>
                    ${Object.keys(Ea).map($=>`<option value="${$}">${Ea[$]}</option>`).join("")}
                  </select>
                </label>
                <button type="submit" class="pacom-btn" ${h}>+ 添加功能区</button>
              </form>`:w.length===0?'<div class="pacom-setting-row"><span class="pacom-row-sub">本层暂无关联竣工图纸或设备手册，可点击右上角「+ 关联文件」挂载。</span></div>':w.map($=>`
                    <div class="pacom-setting-row">
                      <div class="pacom-setting-meta">
                        <span class="pacom-setting-title">${a($.name)}</span>
                        <span class="pacom-row-sub">${a($.boundScope)} · ${$.planVersion?`关联底图 v${$.planVersion}`:"未记录底图版本"} ｜ ${a($.size)} ｜ ${a($.updatedAt)}</span>
                      </div>
                      <div class="pacom-setting-control">
                        <select class="pacom-select" name="docCat_${a($.id)}" data-doc-category="${a($.id)}" aria-label="资料分类" style="width:108px;" ${ma(u,m.manageDocs,"待后端资料分类接口对接")}>
                          ${el.map(c=>`<option value="${c}" ${$.category===c?"selected":""}>${c}</option>`).join("")}
                        </select>
                        <button type="button" class="pacom-btn pacom-btn--sm" data-preview-doc="${a($.id)}">${$.fileUrl?"打开":"查阅"}</button>
                        <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-doc="${a($.id)}" ${ma(u,m.manageDocs,"待后端工程资料删除接口对接")}>删除</button>
                      </div>
                    </div>`).join("")}
      </div>
    </section>
    </div>
  `}function hn(e,t,n){const o=e.projects.find(r=>r.id===t?.projectId);if(!o)return{level:"overview",projectId:(e.projects.find(u=>u.id===n)??e.projects[0])?.id??""};const l=e.buildings.find(r=>r.id===t?.buildingId&&r.projectId===o.id);if(!l||t?.level==="overview")return{level:"overview",projectId:o.id};const d=e.floors.find(r=>r.id===t?.floorId&&r.buildingId===l.id);return!d||t?.level!=="floor"?{level:"building",projectId:o.id,buildingId:l.id}:{level:"floor",projectId:o.id,buildingId:l.id,floorId:d.id}}function Ha(e,t){e.selected=t,e.insertAfter=void 0;const n=e.vertices[t];n&&(e.cursor={...n})}function $l(e,{floor:t,zones:n}){const o=n.find(l=>l.id===e.id);return(!e.id||!!o)&&e.revision===(o?.revision??0)&&e.planVersion===t.plan?.planVersion&&e.boundaryRevision===(t.managementBoundary?.revision??0)}const ja=e=>Math.round(Math.max(0,Math.min(1,e))*1e4)/1e4,wl={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},yn=e=>`left:${e.x*100}%;top:${e.y*100}%`;function xl(){const e=new Map,t=new Map;function n(d,r){if(!d.plan)return;const u=structuredClone(r?.outline?.vertices??[]);e.set(d.id,{id:r?.id,name:r?.name??"",category:r?.category??"office",revision:r?.revision??0,planVersion:d.plan.planVersion,boundaryRevision:d.managementBoundary?.revision??0,vertices:u,history:[],selected:-1,cursor:u.at(-1)??{x:.5,y:.5},saving:!1,error:""}),r&&t.set(d.id,r.id)}function o(d){const{floor:r,zones:u,devices:m,canWrite:h}=d;if(!r.plan)return"";const b=e.get(r.id),v=b&&h(b.id)?b:void 0,w=u.find(K=>K.id===t.get(r.id)),f=ga(r),L=!!(v&&(v.conflict||!$l(v,d))),A=!!v&&!L,$=u.filter(K=>K.outline).length,c=v?.saving?" disabled":"";return`<section class="dep-zone-studio" data-zone-workspace="${a(r.id)}" aria-label="楼层功能区图纸">
      <div class="dep-zone-tools">
        ${v?`<strong>${v.id?"编辑功能区":"绘制功能区"}</strong>`:`${u.length>6?'<input class="pacom-input" type="search" placeholder="搜索功能区" aria-label="搜索本层功能区" data-zone-search>':""}<label class="dep-zone-choice">功能区
          <select class="pacom-select" data-zone-choice>
            <option value="">全部功能区（${u.length}）</option>
            ${u.map(K=>`<option value="${a(K.id)}"${K.id===w?.id?" selected":""}>${a(K.name)}${K.outline?Ca(K,r)?" · 待复核":"":" · 待绘制"}</option>`).join("")}
          </select></label>
          ${w&&h(w.id)?`<button type="button" class="pacom-btn" data-zone-edit${f?" disabled":""}>${w.outline?Ca(w,r)?"复核轮廓":"编辑轮廓":"绘制轮廓"}</button>
            <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-remove>删除功能区</button>`:""}
          ${h()?`<button type="button" class="pacom-btn" data-zone-new${f?" disabled":""}>绘制功能区</button>`:""}`}
      </div>
      ${A?`<div class="dep-zone-tools">
        <label class="dep-boundary-field"><span>功能区名称</span><input class="pacom-input" maxlength="80" data-zone-name value="${a(v.name)}"${c}></label>
        <label class="dep-boundary-field"><span>空间类型</span><select class="pacom-select" data-zone-type${c}>${Object.entries(Ea).map(([K,ee])=>`<option value="${K}"${v.category===K?" selected":""}>${ee}</option>`).join("")}</select></label>
      </div>`:""}
      <div class="dep-zone-paper"><div class="dep-zone-image">
        <img src="${a(r.plan.imageUrl)}" alt="${a(r.name)} 平面底图" draggable="false">
        ${eo(r,u,{selectedId:w?.id,omitId:A?v.id:void 0,action:v?void 0:"pick-zone",labels:!v})}
        ${m.filter(K=>K.floorId===r.id&&K.planPoint).map(K=>`<span class="dep-zone-device" data-zone-device="${a(K.id)}" style="${yn(K.planPoint)}" title="${a(K.name)}"></span>`).join("")}
        ${A?`<div class="dep-zone-draw" data-zone-canvas tabindex="0" aria-label="功能区图纸。方向键移动光标，回车落点。">
          <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true"><polygon class="plan-zone-shape is-selected" data-zone-line /></svg>
          <div data-zone-handles aria-hidden="true"></div><span class="dep-zone-cursor" data-zone-cursor></span>
        </div>`:""}
      </div></div>
      ${L?`<p role="status">图纸、边界或功能区已更新。请重新载入后核对轮廓。</p>
        <div class="dep-zone-tools"><button type="button" class="pacom-btn" data-zone-reload>载入最新图纸</button><button type="button" class="pacom-btn" data-zone-cancel>取消</button></div>`:""}
      ${A?`<p class="pacom-row-sub">沿边线依次点选顶点。可拖动顶点，或选中顶点后在图上点选新位置。键盘用方向键移动，回车落点。</p>
        <div class="dep-zone-tools">
          <select class="pacom-select" data-zone-vertex aria-label="选择要编辑的顶点"${c}></select>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-insert${c}>在其后加点</button>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-drop-vertex${c}>删除顶点</button>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-undo${c}>撤销</button>
          <span class="pacom-row-sub" data-zone-count aria-live="polite"></span>
        </div>
        <p class="dep-boundary-error" role="status" data-zone-error></p>
        <div class="dep-zone-tools dep-zone-commit"><button type="button" class="pacom-btn" data-zone-cancel${c}>取消</button>
          <button type="button" class="pacom-btn pacom-btn--primary" data-zone-save>${v.saving?"保存中…":"保存功能区"}</button></div>`:!L&&(f||$<u.length)?`<p class="pacom-row-sub">${f?"请先在管理边界中复核新图纸，再编辑功能区。":`本层有 ${u.length-$} 个功能区待绘制。`}</p>`:""}
    </section>`}function l(d,r,u){const{floor:m,zones:h}=r,b=d.querySelector("[data-zone-workspace]");if(!b||b.dataset.zoneWorkspace!==m.id)return;const v=F=>b.querySelector(F),w=F=>{b.isConnected&&(b.outerHTML=o(r),l(d,r,u),d.querySelector(F)?.focus())},f=F=>{t.set(m.id,F),w("[data-zone-choice]")};v("[data-zone-search]")?.addEventListener("input",F=>{const _=F.currentTarget.value.trim().toLowerCase();b.querySelectorAll("[data-zone-choice] option").forEach(pe=>{pe.hidden=!!pe.value&&!pe.text.toLowerCase().includes(_)})}),v("[data-zone-choice]")?.addEventListener("change",F=>f(F.currentTarget.value)),b.querySelectorAll("[data-pick-zone]").forEach(F=>F.addEventListener("click",()=>f(F.dataset.pickZone)));const L=h.find(F=>F.id===t.get(m.id));v("[data-zone-new]")?.addEventListener("click",()=>{n(m),w("[data-zone-name]")}),v("[data-zone-edit]")?.addEventListener("click",()=>{n(m,L),w("[data-zone-name]")}),v("[data-zone-remove]")?.addEventListener("click",()=>{L&&u.remove(L)}),v("[data-zone-cancel]")?.addEventListener("click",()=>{e.delete(m.id),w("[data-zone-choice]")}),v("[data-zone-reload]")?.addEventListener("click",async()=>{e.delete(m.id),await u.reload()});const A=e.get(m.id),$=v("[data-zone-canvas]");if(!A||!$)return;const c=A,K=v("[data-zone-vertex]"),ee=v("[data-zone-save]"),E=v("[data-zone-name]"),j=v("[data-zone-type]"),ne=v("[data-zone-drop-vertex]"),ue=v("[data-zone-insert]"),Ee=v("[data-zone-undo]"),le=v("[data-zone-handles]"),Le=v("[data-zone-line]"),ye=v("[data-zone-cursor]"),Ie=v("[data-zone-error]"),xe=v("[data-zone-count]");function Ae(F){Le.setAttribute("points",Kn(F)),le.innerHTML=F.map((_,pe)=>`<i class="dep-zone-handle${pe===c.selected?" is-selected":""}" style="${yn(_)}"></i>`).join(""),ye.style.cssText=yn(c.cursor)}function ke(){Ae(c.vertices);const F=c.insertAfter===void 0?"新增顶点":`在顶点 ${c.insertAfter+1} 后新增`;K.innerHTML=`<option value="-1">${F}</option>`+c.vertices.map((pe,Se)=>`<option value="${Se}">顶点 ${Se+1}</option>`).join(""),K.value=String(c.selected),ne.disabled=c.saving||c.selected<0,ue.disabled=ne.disabled||c.vertices.length>=Za,Ee.disabled=c.saving||!c.history.length,xe.textContent=`${c.vertices.length} 个顶点`;const _=ys(m,h,c.vertices,c.id);Ie.textContent=c.error||(c.vertices.length>=3?_:""),Ie.hidden=!Ie.textContent,ee.disabled=c.saving||!c.name.trim()||!!_}function V(F,_){c.history.push(c.vertices),c.vertices=F,Ha(c,_),c.error="",ke()}function Y(F){if(!c.saving)if(c.cursor=F,c.selected>=0){const _=c.vertices[c.selected];(_.x!==F.x||_.y!==F.y)&&V(c.vertices.map((pe,Se)=>Se===c.selected?F:pe),c.selected)}else if(c.vertices.length<Za){const _=[...c.vertices];_.splice(c.insertAfter===void 0?_.length:c.insertAfter+1,0,F),V(_,-1)}else c.error=`最多可绘制 ${Za} 个顶点。`,ke()}const Q=F=>{const _=$.getBoundingClientRect();return{x:ja((F.clientX-_.left)/_.width),y:ja((F.clientY-_.top)/_.height)}};let T;$.addEventListener("pointerdown",F=>{if(F.button!==0||c.saving||T)return;F.preventDefault(),$.focus({preventScroll:!0});const _=Q(F),pe=$.getBoundingClientRect();let Se=-1,Oe=F.pointerType==="touch"?13:8;c.vertices.forEach((Ne,W)=>{const J=Math.hypot((_.x-Ne.x)*pe.width,(_.y-Ne.y)*pe.height);J<Oe&&(Se=W,Oe=J)}),Se>=0&&Ha(c,Se),T={id:F.pointerId,vertex:Se,x:F.clientX,y:F.clientY},$.setPointerCapture(F.pointerId),ke()}),$.addEventListener("pointermove",F=>{if(T?.id!==F.pointerId||T.vertex<0)return;const _=Q(F);Ae(c.vertices.map((pe,Se)=>Se===T.vertex?_:pe))}),$.addEventListener("pointerup",F=>{if(T?.id!==F.pointerId)return;const _=Math.hypot(F.clientX-T.x,F.clientY-T.y)>2;T.vertex<0||_?Y(Q(F)):ke(),T=void 0}),$.addEventListener("pointercancel",()=>{T=void 0,ke()}),$.addEventListener("keydown",F=>{if(c.saving)return;const _=wl[F.key];if(_){F.preventDefault();const pe=F.shiftKey?.05:.01;c.cursor={x:ja(c.cursor.x+_[0]*pe),y:ja(c.cursor.y+_[1]*pe)},ye.style.cssText=yn(c.cursor)}else(F.key==="Enter"||F.key===" ")&&(F.preventDefault(),Y({...c.cursor}))}),K.addEventListener("change",()=>{Ha(c,Number(K.value)),ke(),$.focus()}),E.addEventListener("input",()=>{c.name=E.value,ke()}),j.addEventListener("change",()=>{c.category=j.value}),ue.addEventListener("click",()=>{const F=c.selected,_=c.vertices[F],pe=c.vertices[(F+1)%c.vertices.length];Ha(c,-1),c.insertAfter=F,c.cursor={x:ja((_.x+pe.x)/2),y:ja((_.y+pe.y)/2)},ke(),$.focus()}),ne.addEventListener("click",()=>{V(c.vertices.filter((F,_)=>_!==c.selected),-1),$.focus()}),Ee.addEventListener("click",()=>{c.vertices=c.history.pop(),Ha(c,-1),c.error="",ke(),$.focus()}),ee.addEventListener("click",async()=>{if(!(ee.disabled||c.saving)){c.saving=!0;for(const F of b.querySelectorAll("input,select,button"))F.disabled=!0;ee.textContent="保存中…";try{const F=await u.save({id:c.id,name:c.name.trim(),category:c.category,floorId:m.id,expectedRevision:c.revision,drawing:{vertices:structuredClone(c.vertices),expectedPlanVersion:c.planVersion,expectedBoundaryRevision:c.boundaryRevision}});e.get(m.id)===c&&e.delete(m.id),t.set(m.id,F.id),u.saved(F)}catch(F){c.saving=!1,c.conflict=[404,409,412].includes(Number(F?.status))||/^(404|409|412) /.test(String(F instanceof Error?F.message:F)),c.error=(F instanceof Error?F.message:String(F)).replace(/^\d{3} [A-Z_]+: /,""),b.isConnected?w(c.conflict?"[data-zone-reload]":"[data-zone-name]"):d.querySelector("[data-zone-workspace]")?.dataset.zoneWorkspace===m.id&&await u.reload()}}}),ke()}return{render:o,bind:l,open(d,r){e.has(d.id)||n(d,r)},removed(d,r){e.get(d)?.id===r&&e.delete(d),t.get(d)===r&&t.delete(d)}}}const $n=e=>Math.round(Math.max(0,Math.min(1,e))*1e4)/1e4;function ts(e,t){const n=e.map(({x:r,y:u})=>`${r*1e3},${u*1e3}`).join(" "),o=e.length>=3?`<polygon class="dep-boundary-outline" points="${n}"/>`:`<polyline class="dep-boundary-outline" points="${n}"/>`,l=e.map(({x:r,y:u})=>`<circle class="dep-boundary-vertex" cx="${r*1e3}" cy="${u*1e3}" r="7" />`).join(""),d=t?`<circle class="dep-boundary-cursor" cx="${t.x*1e3}" cy="${t.y*1e3}" r="12" />`:"";return o+l+d}function In(e){return!e.saving&&(e.mode==="whole"||e.areaName.trim().length>0&&e.areaName.trim().length<=80&&Hn(e.vertices))}function ko(e){const t=e.managementBoundary,n=t?.mode==="partial"?structuredClone(t.vertices):[];return{expectedPlanVersion:e.plan?.planVersion??0,expectedBoundaryRevision:t?.revision??0,mode:e.plan?"partial":"whole",areaName:t?.mode==="partial"?t.areaName:"",vertices:structuredClone(n),saving:!1,error:""}}function as(e,t){return t.expectedPlanVersion===(e.plan?.planVersion??0)&&t.expectedBoundaryRevision===(e.managementBoundary?.revision??0)}function Sl(e,t){if(!as(e,t))return`<div class="dep-boundary-editor">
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
          <svg data-boundary-canvas viewBox="0 0 1000 1000" preserveAspectRatio="none" tabindex="0" aria-label="管理边界图纸。方向键移动，回车添加顶点。">${ts(t.vertices)}</svg>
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
      <button type="button" class="pacom-btn pacom-btn--primary" data-boundary-save${In(t)?"":" disabled"}>${t.saving?"保存中…":"保存管理边界"}</button>
    </div>
  </div>`}function Il(){const e=new Map;function t(o,l){const d=o.managementBoundary,r=l?e.get(o.id):void 0,u=ga(o),m=d?.mode==="partial"?`${d.areaName} · 部分区域${u?" · 待复核":""}`:"整层";return`<section class="pacom-settings-card dep-boundary-panel" data-floor-management-boundary="${a(o.id)}" data-boundary-plan-version="${o.plan?.planVersion??0}" data-boundary-revision="${d?.revision??0}" aria-label="管理边界">
      <div class="dep-boundary-heading">
        <div>
          <h3>管理边界</h3>
          <p class="pacom-row-sub">${a(m)}</p>
        </div>
        ${!r&&l&&o.plan?`<button type="button" class="pacom-btn" data-boundary-open>${u?"复核边界":"设置边界"}</button>`:""}
      </div>
      ${o.plan?"":'<p class="pacom-row-sub">上传楼层图后可设置部分区域。</p>'}
      ${u&&!r?'<p class="pacom-row-sub">图纸已更换，复核前暂停设备与灯点落图。</p>':""}
      ${r?Sl(o,r):""}
    </section>`}function n(o,l,d,r){const u=o.querySelector("[data-floor-management-boundary]");if(!u||u.dataset.floorManagementBoundary!==l.id||!d)return;function m(E){u?.isConnected&&(u.outerHTML=t(l,d),n(o,l,d,r),E&&o.querySelector(E)?.focus())}u.querySelector("[data-boundary-open]")?.addEventListener("click",()=>{e.set(l.id,ko(l)),m("[data-boundary-mode]")}),u.querySelector("[data-boundary-reset]")?.addEventListener("click",()=>{e.set(l.id,ko(l)),m("[data-boundary-mode]")}),u.querySelector("[data-boundary-cancel]")?.addEventListener("click",()=>{e.delete(l.id),m("[data-boundary-open]")});const h=e.get(l.id);if(!h||!as(l,h))return;const b=h,v=u.querySelector("[data-boundary-canvas]"),w=u.querySelector("[data-boundary-save]"),f=u.querySelector("[data-boundary-undo]"),L=u.querySelector("[data-boundary-count]"),A=u.querySelector("[data-boundary-error]");let $=b.vertices.at(-1)??{x:.5,y:.5},c=!1;function K(){v&&(v.innerHTML=ts(b.vertices,c?$:void 0)),w&&(w.disabled=!In(b)),f&&(f.disabled=!b.vertices.length||b.saving),L&&(L.textContent=`${b.vertices.length} 个顶点`),A&&(A.textContent=b.error,A.hidden=!b.error)}function ee(E){b.saving||(b.vertices.length>=Za?b.error=`边界最多可添加 ${Za} 个顶点。`:(b.vertices.push(E),b.error=b.vertices.length>=3&&!Hn(b.vertices)?"边线交叉、重合或无法围成有效区域。请撤销上一步或继续调整。":""),K())}u.querySelector("[data-boundary-mode]")?.addEventListener("change",E=>{b.mode=E.currentTarget.value==="whole"?"whole":"partial",b.error="",m("[data-boundary-mode]")}),u.querySelector("[data-boundary-name]")?.addEventListener("input",E=>{b.areaName=E.currentTarget.value,w&&(w.disabled=!In(b))}),u.querySelector("[data-boundary-redraw]")?.addEventListener("click",()=>{b.vertices=[],b.error="",K(),v?.focus()}),f?.addEventListener("click",()=>{b.vertices.pop(),b.error=b.vertices.length>=3&&!Hn(b.vertices)?"请继续调整边界顶点。":"",K(),f.disabled&&v?.focus()}),v?.addEventListener("click",E=>{const j=v.getBoundingClientRect();!j.width||!j.height||($={x:$n((E.clientX-j.left)/j.width),y:$n((E.clientY-j.top)/j.height)},ee($))}),v?.addEventListener("focus",()=>{c=!0,K()}),v?.addEventListener("blur",()=>{c=!1,K()}),v?.addEventListener("keydown",E=>{if(b.saving)return;if(E.key==="Enter"||E.key===" "){E.preventDefault(),ee({...$});return}const ne={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[E.key];if(!ne)return;E.preventDefault();const ue=E.shiftKey?.05:.01;$={x:$n($.x+ne[0]*ue),y:$n($.y+ne[1]*ue)},K()}),w?.addEventListener("click",async()=>{if(!In(b))return;b.saving=!0,m();let E;try{E=await r({floorId:l.id,expectedPlanVersion:b.expectedPlanVersion,expectedBoundaryRevision:b.expectedBoundaryRevision,boundary:b.mode==="whole"?{mode:"whole"}:{mode:"partial",areaName:b.areaName.trim(),vertices:structuredClone(b.vertices)}}),e.get(l.id)===b&&e.delete(l.id)}catch(le){b.error=(le instanceof Error?le.message:String(le)).replace(/^\d{3} [A-Z_]+: /,""),b.saving=!1}const j=o.querySelector("[data-floor-management-boundary]");if(!j||j.dataset.floorManagementBoundary!==l.id)return;const ne=Number(j.dataset.boundaryPlanVersion),ue=Number(j.dataset.boundaryRevision);if(ne!==b.expectedPlanVersion||ue!==b.expectedBoundaryRevision&&ue!==E?.managementBoundary?.revision)return;const Ee=E??l;j.outerHTML=t(Ee,d),n(o,Ee,d,r),o.querySelector(E?"[data-boundary-open]":"[data-boundary-save]")?.focus()})}return{render:t,bind:n}}function jo(e,t){const n=t?`${t}：`:"",{status:o,detail:l}=na(e);return o==="forbidden"?{state:"forbidden",message:`${n}无权查看设备列表（403）`}:{state:"error",message:`${n}设备列表加载失败：${l}`}}function Yt(e,t,n){return e?t?"":`disabled title="${a(n)}"`:'disabled title="当前角色为只读权限"'}function Eo(e){const t=new FormData(e),n=t.get("bFloorMode");return{name:String(t.get("bName")??"").trim(),area:String(t.get("bArea")??"").trim(),stdFloorArea:String(t.get("bStdFloorArea")??"").trim(),above:String(t.get("bAbove")??"").trim(),below:String(t.get("bBelow")??"").trim(),hasRoof:t.has("bRoof"),floorMode:n==="whole"||n==="selected"?n:"",selectedFloors:String(t.get("bSelectedFloors")??"").trim()}}const kl="pacom.web.deployState.v2";function jl(e){try{if(typeof sessionStorage<"u"){const t=sessionStorage.getItem(e);if(t)return JSON.parse(t)}}catch{}return{}}async function El(e,t,n){let o=n;const l=Js(t),d=ul(),r=Il(),u=xl(),m=[kl,t.mode,t.getActiveOrganizationId?.()??"",o.userId].map(encodeURIComponent).join(":"),h=jl(m),b=new URLSearchParams(window.location.hash.split("?")[1]??""),v=b.get("sec"),w=b.get("floor");let f=v?v==="floorplan"||v==="devices"?"device_marking":v==="inventory"?"device_list":v==="groups"?"device_groups":v==="network"||v==="network_topo"?"device_network":v==="connections"?"connections":v==="overview"||v==="acceptance"?"acceptance":"project_config":h.activeNav??"project_config",L=v==="floors"?"floor":!v&&h.projectDrill?h.projectDrill:"overview",A=qa(),$=!1,c=!0,K=f,ee="",E=Ht(await t.getSpatialTree(),o.scope),j=[];const ne=new Map;let ue={};const Ee=new Map;let le=[],Le={};const ye=()=>({version:0,dirty:!0,lastSyncedAt:null});let Ie=ye(),xe={};const Ae=new Map;let ke=[],V=[],Y=[],Q=[],T={},F={},_={},pe={},Se=new Set;const Oe=new Map;let Ne=0,W=!1;const J=A.level==="all-projects"?h.activeProjectId:A.projectId;let B=ea(E,h.reviewScope,J);A=ea(E,h.workScope,J),(f==="connections"||f==="acceptance")&&(A=B);const R=A.level!=="all-projects"?A.projectId:"",O=A.level==="building"||A.level==="floor"?A.buildingId:"",re=A.level==="floor"?A.floorId:"",ze=w?E.floors.find(M=>M.id===w):null,Je=ze?E.buildings.find(M=>M.id===ze.buildingId):null,He=!!(w&&(!Je||!E.projects.some(M=>M.id===Je.projectId)));He&&(f="project_config",L="overview");let ve=(He?void 0:Je?.projectId)??(R&&E.projects.some(M=>M.id===R)?R:h.activeProjectId&&E.projects.some(M=>M.id===h.activeProjectId)?h.activeProjectId:E.projects[0]?.id??""),fe=(He?void 0:Je?.id)??(O&&E.buildings.some(M=>M.id===O&&M.projectId===ve)?O:h.activeBuildingId&&E.buildings.some(M=>M.id===h.activeBuildingId&&M.projectId===ve)?h.activeBuildingId:E.buildings.find(M=>M.projectId===ve)?.id??""),S=(He?void 0:ze?.id)??(re&&E.floors.some(M=>M.id===re&&M.buildingId===fe)?re:h.activeFloorId&&E.floors.some(M=>M.id===h.activeFloorId&&M.buildingId===fe)&&L==="floor"&&f==="project_config"?h.activeFloorId:"");ze&&Je&&!He&&(A={level:"floor",projectId:Je.projectId,buildingId:Je.id,floorId:ze.id},(f==="connections"||f==="acceptance")&&(B=A));let ae="all",x="",I=h.projectLocation;const N=new Map;let te,y=!1,Z=!1,$e=!1,ge=!1,be=b.get("tab")==="docs"?"docs":"zones",X=null,je="device",_e="",dt="",St="all",at=!1,it=!1,Ct="binding",Ue=null,ct=null;const Pt=new Map;let Ft=!1,It=!1,Qe=1,Wt=0,Nt=0,U="list",se="",P=null,q="",C="all",H="all",de="mesh",Me=[],De="list",me="",Ce="all",Ge=null,Fe=null,Mt=null,pt=!1,yt="checks",Zt="all",rt=null,nt="",vt=null,za=b.get("new")==="project"&&o.scope.canEditDeployment&&l.spatial;za&&(f="project_config",L="overview");let ba=null,Ja=null,Qa=!1,Xt=!1,en=null,Fn,Jt=!1,tn=!1,an=null,nn=null,on=!1,Mn=null,la=!1,Ra=!1,Bt=[],ia=!1,Pa=[];const Ta=h.markingOrigin;if(f==="device_marking"&&(!v||w===h.activeFloorId)&&Ta?.userId===o.userId&&Ta.orgId===t.getActiveOrganizationId?.()&&Ta.level==="floor"&&Ta.projectId===ve){const M=hn(E,Ta,ve),D=E.floors.find(we=>we.id===M.floorId&&o.scope.allowedFloorIds.includes(we.id));D&&(vt={nav:"project_config",label:`${D.name} 配置`,projectOrigin:M})}let _a=null,Gt=new Set,ha=null,sn=!1,$t=null,Oa=null,ya=null,ln=!1,rn="",At=null,$a=!1,Na="",cn=null,qt=null,Kt=null,Ke="",jt="",Qt=null;function wt(M){jt="",Qt=null,f==="device_marking"?(dt=M,Ke=""):(Ke=M,dt="")}function et(M,D=null){Ke="",dt="",jt=Et(M),Qt=D}function is(){if(f==="project_config"&&(I=hn(E,{level:L,projectId:ve,buildingId:fe,floorId:S},ve)),!He&&w&&window.location.hash.startsWith("#deployment?")){const M=f==="device_marking"?"floorplan":f==="project_config"&&L==="floor"?"floors":"",D=M&&S?`#deployment?sec=${M}&floor=${encodeURIComponent(S)}${M==="floors"&&be==="docs"?"&tab=docs":""}`:"#deployment";D!==window.location.hash&&history.replaceState(history.state,"",D)}try{typeof sessionStorage<"u"&&sessionStorage.setItem(m,JSON.stringify({activeNav:f,projectDrill:L,activeProjectId:ve,activeBuildingId:fe,activeFloorId:S,projectLocation:I,workScope:A,reviewScope:B,markingOrigin:f==="device_marking"&&vt?.projectOrigin?{...vt.projectOrigin,userId:o.userId,orgId:t.getActiveOrganizationId?.()}:void 0}))}catch{}}function Dt(M){if(!M){ct=null;return}const D=Pt.get(M.id);if(D){ct={...D.draft};return}const we=j.filter(he=>he.category==="gateway");ct={deviceId:M.id,gatewayId:M.hardwareBinding?.gatewayId??(M.category==="gateway"?M.id:we[0]?.id??""),protocol:M.hardwareBinding?.protocol??Zn[0],networkAddress:M.hardwareBinding?.networkAddress??"",portOrChannel:M.hardwareBinding?.portOrChannel??"",modbusUnitId:String(M.hardwareBinding?.modbusUnitId??""),physicalInstalled:M.physicalInstalled}}function Tt(M){return[...E.floors.filter(D=>D.buildingId===M)].sort((D,we)=>bn(we.name)-bn(D.name))}function An(M){if(!M)return"未分配功能区";const D=E.zones.find(he=>he.id===M);if(!D)return M;const we=E.floors.find(he=>he.id===D.floorId);return we?D.name.replace(new RegExp(`^${we.name}\\s*`,"i"),""):D.name}function ao(){(e.querySelector("[data-open-batch-modal]")??e.querySelector("[data-toggle-l2-more], [data-project-building-more], [data-bld-more]"))?.focus()}function Re(){if(!ia){if(At){const M=At.batch.id;queueMicrotask(()=>e.querySelector(`[data-open-snapshot="${CSS.escape(M)}"]`)?.focus({preventScroll:!0}))}la&&(Bt=[],Pa=[],queueMicrotask(ao)),nt="",za=!1,ba=null,Ja=null,Qa=!1,Xt=!1,en=null,Fn=void 0,an=null,nn=null,on=!1,Mn=null,la=!1,_a=null,ha=null,sn=!1,$t=null,Oa=null,ya=null,ln=!1,At=null,$a=!1,Na="",cn=null,qt=null}}function rs(){return!!(za||Qa||Xt||nn||on||la||_a||ha||sn||$t||Oa||ln||At||cn||qt)}function Ua(){if(f==="connections"||f==="acceptance"){A=B=ea(E,B,ve);return}if(f==="project_config"){const M=hn(E,{level:L,projectId:ve,buildingId:fe,floorId:S},ve);M.level==="floor"?A={level:"floor",projectId:M.projectId,buildingId:M.buildingId,floorId:M.floorId}:M.level==="building"?A={level:"building",projectId:M.projectId,buildingId:M.buildingId}:A=ea(E,void 0,M.projectId)}else A=ea(E,A,ve)}function _t(M){const D=E.floors.find(Xe=>Xe.id===M);if(!D)return;S&&S!==D.id&&(Ue?Oe.set(S,{selectedId:Ue,drawerOpen:it,drawerTab:Ct}):Oe.delete(S)),S=D.id,fe=D.buildingId;const we=E.buildings.find(Xe=>Xe.id===D.buildingId);we&&(ve=we.projectId,A={level:"floor",projectId:we.projectId,buildingId:we.id,floorId:D.id});const he=Oe.get(D.id);he?(Ue=he.selectedId,it=he.drawerOpen,Ct=he.drawerTab):(Ue=null,it=!1),It=!1,X=null,Qe=1,Wt=0,Nt=0}function wa(){if(f!=="project_config")return;const M=L==="building"?fe:L==="overview"?ve:"",D=e.querySelector(".pacom-unified-main");M&&D&&N.set(M,D.scrollTop)}function no(M){const D=hn(E,M,ve);ve=D.projectId,fe=D.buildingId??"",S=D.floorId??"",L=D.level,te=D.level==="floor"?{selector:"[data-jump-floor-marking]"}:D.level==="building"?{selector:"[data-switch-drill-building], [data-project-location-current]",scrollTop:N.get(fe)}:{selector:"[data-project-config-heading]",scrollTop:N.get(ve)}}async function ot(){const M=++Ne,D=S;if(!D){j=[],le=[],Le={},Ie=ye(),ke=[],V=[];return}let we=null;const he=[],Xe=(st,s)=>{const{status:i,detail:p}=na(s);he.push(i==="forbidden"?`无权查看${st}（403）`:`${st}加载失败：${p}`)},[mt,ft,gt,Pe,Ve,qe,Be,Ze]=await Promise.all([t.getFloorDevices(D).catch(st=>(we=st,null)),t.listLightMarkers?t.listLightMarkers(D).catch(st=>(Xe("照明灯点",st),[])):Promise.resolve([]),t.listMeshRoles?t.listMeshRoles(D).catch(st=>(Xe("Mesh 角色",st),{})):Promise.resolve({}),t.getEdgeSyncState?t.getEdgeSyncState(D).catch(ye):Promise.resolve(ye()),t.listDeviceGroups?t.listDeviceGroups(D).catch(st=>(Xe("设备分组",st),[])):Promise.resolve([]),t.listFloorDocs?t.listFloorDocs(D).catch(st=>(Xe("工程资料",st),[])):Promise.resolve([]),t.getFloorFttRecord?t.getFloorFttRecord(D).catch(()=>null):Promise.resolve(null),t.getFloorCurrentSignature?t.getFloorCurrentSignature(D).catch(()=>""):Promise.resolve("")]);if(M!==Ne||D!==S)return;if(we!==null){const st=jo(we,aa(E,D,!0));j=[],ne.delete(D),ue[D]=st,et(st.message??"设备列表加载失败")}else j=mt??[],ne.set(D,j),ue[D]={state:"loaded"},he.length>0&&et(he.join("；"));if(le=ft,Le=gt,Ie=Pe,xe[D]=Pe,ke=Ve,V=qe,Ze?F[D]=Ze:delete F[D],Be?pe[D]=Be:delete pe[D],t.getDeviceParams&&j.length>0&&await Promise.all(j.map(async st=>{const s=await t.getDeviceParams(st.id).catch(()=>null);s&&M===Ne&&Ae.set(st.id,s)})),M!==Ne||D!==S)return;Ue&&!j.some(st=>st.id===Ue)&&(Ue=null,it=!1,Ft=!1,ct=null);const kt=j.find(st=>st.id===Ue);(!ct||ct.deviceId!==kt?.id)&&Dt(kt)}let dn=0,Cn=0;async function xa(){const M=++Cn,D=A.level==="all-projects"&&f==="connections"?E.projects.map(he=>he.id):[ve].filter(Boolean),we=(await Promise.all(D.map(he=>t.listConnections(he)))).flat();M===Cn&&(Y=we)}async function Ot(){const M=++dn,D=A,we=kn(E,D),he=we.flatMap(Be=>Tt(Be.id)).filter(Be=>D.level!=="floor"||Be.id===D.floorId),Xe=f==="acceptance"||D.level==="floor",mt=f==="device_groups"&&D.level!=="floor",ft=await Promise.all(we.map(async Be=>{const[Ze,kt,st]=await Promise.all([t.listPlanChangeAlerts?.(Be.id),Xe?t.listDeferredFloorIds?.(Be.id):void 0,Xe?t.listDeliverySnapshotMeta?.(Be.id):void 0]);return{alerts:Ze,deferred:kt??[],evidence:st}})),gt=async Be=>{let Ze=null;const[kt,st,s,i,p,g]=await Promise.all([t.getFloorDevices(Be.id).catch(z=>(Ze=z,null)),Xe?t.getEdgeSyncState?.(Be.id):void 0,Xe?t.getFloorFttRecord?.(Be.id):void 0,Xe?t.listDeliveryBatches(Be.id):void 0,Xe?t.getFloorCurrentSignature?.(Be.id):void 0,mt?t.listDeviceGroups?.(Be.id):void 0]);return{id:Be.id,devices:kt,deviceError:Ze,sync:st,ftt:s,deliveries:i??[],signature:p,floorGroups:g}},Pe=[];for(let Be=0;Be<he.length;Be+=4){if(M!==dn)return;Pe.push(...await Promise.all(he.slice(Be,Be+4).map(gt)))}if(M!==dn)return;Ee.clear(),ne.clear(),ue={},xe={},pe={},_={},Se=new Set,T={},F={};const Ve=new Map;for(const Be of ft){Object.assign(_,Be.alerts),Object.assign(T,Be.evidence);for(const Ze of Be.deferred)Se.add(Ze)}const qe=[];for(const Be of Pe){if(Be.deviceError!==null||Be.devices===null){const Ze=jo(Be.deviceError,aa(E,Be.id,!0));ue[Be.id]=Ze,qe.push(Ze.message??"设备列表加载失败")}else ne.set(Be.id,Be.devices),ue[Be.id]={state:"loaded"};Be.floorGroups&&Ee.set(Be.id,Be.floorGroups.length),Be.sync&&(xe[Be.id]=Be.sync),Be.ftt&&(pe[Be.id]=Be.ftt),Be.signature&&(F[Be.id]=Be.signature);for(const Ze of Be.deliveries)Ze.floorId===Be.id&&Ve.set(Ze.id,Ze)}qe.length>0&&et(qe.join("；")),Q=[...Ve.values()].sort((Be,Ze)=>Ze.frozenAt.localeCompare(Be.frozenAt))}async function ut(){jt="",Qt=null;const M=await t.getSession().catch(()=>null);if(M&&(o=M),E=Ht(await t.getSpatialTree(),o.scope),E.projects.length===0)ve="",fe="",S="",L="overview";else{E.projects.some(he=>he.id===ve)||(ve=E.projects[0].id,L="overview");const D=E.buildings.filter(he=>he.projectId===ve);D.some(he=>he.id===fe)||(fe=D[0]?.id??"",L!=="overview"&&(L="overview"),S=""),(fe?Tt(fe):[]).some(he=>he.id===S)||(S="",L==="floor"&&(L=fe?"building":"overview"))}Ua(),await Promise.all([xa(),Ot()]),await ot(),k()}const qn=M=>{if(!document.body.contains(e)){document.removeEventListener("keydown",qn),document.removeEventListener("click",pn),mn?.(),d.destroy();return}if(M.key==="Escape"){const D=e.querySelector(".dep-action-popover:popover-open");if(D){M.preventDefault(),D.hidePopover(),e.querySelector(`[popovertarget="${CSS.escape(D.id)}"]`)?.focus();return}if(e.querySelector("dialog:modal")&&M.preventDefault(),Jt&&Xt)return;Kt?(Kt=null,k()):rs()?(Re(),k()):pt||Fe||y?(pt=!1,Fe=null,y=!1,k()):$?($=!1,k(),e.querySelector(".pacom-path-trigger")?.focus()):It?(It=!1,k()):it&&po();return}cl(M,e)},pn=M=>{if(!document.body.contains(e)){document.removeEventListener("click",pn);return}const D=M.target;pt&&!D?.closest(".dep-more-wrap")&&(pt=!1,k()),Fe&&!D?.closest(".dep-conn-ops")&&(Fe=null,k()),y&&!D?.closest(".dep-l2-more-wrap")&&(y=!1,k()),$&&!D?.closest('[data-role="global-space-wrap"]')&&($=!1,k())};document.addEventListener("keydown",qn),document.addEventListener("click",pn);function un(){const M=e.querySelector('[data-role="dep-viewport"]');M&&(M.style.transform=`translate(${Wt}px, ${Nt}px) scale(${Qe})`);const D=e.querySelector('[data-role="dep-zoom-label"]');D&&(D.textContent=`${Math.round(Qe*100)}%`)}let ra,Dn=!1;async function Sa(M,D,we,he,Xe=!1){if(Dn||!o.scope.canEditDeployment||!t.runDeploymentDiagnostic)return;const ft=(M==="connection_probe"?Y.find(Pe=>Pe.id===D):void 0)?.projectId??E.buildings.find(Pe=>Pe.id===E.floors.find(Ve=>Ve.id===he)?.buildingId)?.projectId;if(!ft||!o.scope.allowedProjectIds.includes(ft)||he&&!o.scope.allowedFloorIds.includes(he))return;const gt=Xe?ra?.request:{requestId:crypto.randomUUID(),kind:M,objectId:D,projectId:ft,floorId:he,deviceIds:we};if(gt){Dn=!0,Xe||(ra=void 0),jt="",Ke="",k();try{const Pe=M==="floor_test"&&he?F[he]:void 0,Ve=Xe&&t.getDeploymentDiagnostic?await t.getDeploymentDiagnostic(gt.requestId,gt):await t.runDeploymentDiagnostic(gt),qe=Vs(gt,Ve,t.mode);if(M==="connection_probe"?f==="connections"&&Y.some(Ze=>Ze.id===D):M==="floor_test"&&f==="acceptance"?ua(Ut()).some(Ze=>Ze.id===he):ve===ft&&S===he){ra={request:gt,receipt:Ve};const kt=`${t.mode==="demo"?"演示回执":"设备回执"}：${qe.confirmed} 已确认、${qe.waiting} 待回读、${qe.failed} 失败。`;qe.failed?et(kt):wt(kt)}if(M==="floor_test"&&he&&qe.total&&qe.confirmed===qe.total&&t.recordFloorFttPass){if(!Pe||!t.getFloorCurrentSignature||await t.getFloorCurrentSignature(he)!==Pe)throw new Error("楼层配置已变化，请重新发起全层自检");const Ze=await t.recordFloorFttPass(he,qe.total,{requestId:gt.requestId,configSignature:Pe});(ua(Ut()).some(kt=>kt.id===he)||S===he)&&(pe[he]=Ze)}}catch(Pe){ve===ft&&et(`未取得有效设备回执。${Et(Pe)}`)}finally{Dn=!1,k()}}}function oo(M){Sa("device_test",M.id,[M.id],M.floorId)}async function so(M){const D=ne.get(M)??[],we=Aa(Ut(),M);if(we.deferred||we.blockers.some(he=>!he.includes("FTT"))||!D.length||xe[M]?.dirty||D.some(he=>!he.planPoint||!he.physicalInstalled||!he.hardwareBinding||he.connectivity!=="online")){et("请先完成本层标记、绑定、现场复核、入网与配置同步。"),k();return}await Sa("floor_test",M,D.map(he=>he.id),M)}function cs(){const M=j.filter(oa),D=[],we=M.filter(qe=>qe.connectivity==="offline"),he=M.filter(qe=>qe.connectivity==="unknown"||!qe.hardwareBinding&&qe.connectivity!=="offline"),Xe=M.filter(qe=>qe.connectivity==="online"),mt=M.filter(qe=>!qe.planPoint),ft=M.filter(qe=>Le[qe.id]?.proxy).length,gt=M.filter(qe=>Le[qe.id]?.relay).length,Pe=M.length?gt/M.length:0;M.length===0?D.push({level:"warn",title:"本层暂无蓝牙 Mesh 无线节点",detail:"可在「设备标记」中新增网关、传感器或照明面板。"}):(we.length>0&&we.forEach(qe=>D.push({level:"fail",title:`无线节点不可达：${qe.name}`,detail:"建议核查供电及网关距离，必要时在遮挡拐角处增设中继器。",deviceId:qe.id})),he.length>0&&D.push({level:"warn",title:`尚有 ${he.length} 台无线节点待绑定入网`,detail:`${he.map(qe=>qe.name).join("、")} 尚未完成硬件绑定，无法参与组网同步与心跳探测。`,deviceId:he[0]?.id}),we.length===0&&he.length===0&&Xe.length>0&&D.push({level:"ok",title:"蓝牙 Mesh 节点全部在线可达",detail:`${Xe.length} 台已绑定无线节点均正常响应心跳。`})),M.length>0&&ft<1?D.push({level:"warn",title:"缺少代理节点（Proxy）",detail:"建议每层至少开启 1–3 个传感器的 Proxy 功能，便于移动端就近入网。"}):ft>0&&D.push({level:"ok",title:`代理节点配置合理（${ft} 个）`,detail:"满足现场移动端多区域快速接入要求。"}),Pe>.25&&M.length>=4&&D.push({level:"warn",title:`中继比例偏高（${Math.round(Pe*100)}%）`,detail:"建议将 Relay 中继控制在总节点 10% 左右，避免广播风暴。"}),mt.length>0&&D.push({level:"warn",title:`尚有 ${mt.length} 台无线节点未完成设备标记`,detail:"请前往「设备标记」补齐平面坐标以便现场施工定位。"}),Me=D;const Ve=D.filter(qe=>qe.level!=="ok").length;wt(`已完成无线蓝牙 Mesh 网络体检（检测 ${M.length} 台节点，在线 ${Xe.length} 台，待处理 ${Ve} 项）。`),k()}function ds(){const M=Ve=>`"${String(Ve).replaceAll('"','""')}"`,D=Ut(),we=Ve=>aa(E,Ve,!0);if(f==="acceptance"){const Ve=ua(D).filter(s=>!D.deferredFloorIds.has(s.id)),qe=Ve.filter(s=>ue[s.id]&&ue[s.id].state!=="loaded");if(qe.length>0){const s=qe.map(i=>ue[i.id]?.message??`${we(i.id)}：设备读取失败`).join("；");et(`存在未成功读取设备的楼层，完整交付清单需等全部楼层数据齐全后再导出（${s}）。`),k();return}const Be=[`[楼层部署汇总 - ${$o(D)}]`,["楼层","本期范围","底图状态","设备标记","绑定与物理复核","在线入网","边缘同步","自检FTT","当前交付状态","当前有效版本","阻止项"].join(","),...Ve.map(s=>{const i=Aa(D,s.id),p=Go(D,s.id,i);return[we(s.id),i.deferred?"本期不纳入（暂缓）":"纳入本期",i.planAlert?"换图待核对":i.hasPlan?`已就绪(v${s.plan?.planVersion??1})`:"待传底图",`${i.placedCount}/${i.deviceCount}`,`${i.boundVerifiedCount}/${i.deviceCount}`,`${i.onlineCount}/${i.deviceCount}`,i.deferred?"本期不纳入":i.deviceCount===0?"未部署":i.syncDirty?"待同步":"已同步",i.deferred?"不适用":i.deviceCount===0?"未部署":i.fttRecord?"已通过":"未自检",p.label,p.currentVersionTag||"—",i.blockers.join(" / ")||"无"].map(M).join(",")}),"","[本期设备部署明细]",["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),...Ve.flatMap(s=>(ne.get(s.id)??[]).map(i=>[we(s.id),i.name,i.category,An(i.logicalZoneId),i.planPoint?`${Math.round(i.planPoint.x*100)}%/${Math.round(i.planPoint.y*100)}%`:"未标记",i.hardwareBinding?`${i.hardwareBinding.protocol} ${i.hardwareBinding.networkAddress}`:"未绑定",i.physicalInstalled?"已复核":"待复核",i.connectivity==="online"?"在线":i.connectivity==="unknown"?"待入网":"离线"].map(M).join(","))),"","[交付冻结与阶段留档记录]",["版本标签","所属楼层","核验进度","原始动作状态","当前有效性","所属楼层当前有效版本","记录人","签收/退回人","时间","备注"].join(","),...Q.filter(s=>Ve.some(i=>i.id===s.floorId)).map(s=>{const i=Ma(D,s),p=T[s.id],g=p?.signedOffBy?`签收:${p.signedOffBy}`:p?.rejectedBy?`退回:${p.rejectedBy}`:"—";return[s.versionTag,we(s.floorId),`${s.verifiedCount}/${s.deviceCount}`,i.actionLabel,i.validityLabel,i.latestEffectiveVersion,s.frozenBy,g,s.frozenAt,s.note??""].map(M).join(",")})],Ze=new Blob([`\uFEFF${Be.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),kt=URL.createObjectURL(Ze),st=document.createElement("a");st.href=kt,st.download=`pacom-deployment-checklist-${$o(D).replaceAll(" / ","-")}.csv`,st.click(),URL.revokeObjectURL(kt);return}const he=f==="device_list"?To(D):j,Xe=(f==="device_list"&&A.level!=="floor"?Object.entries(ue):S&&ue[S]?[[S,ue[S]]]:[]).filter(([,Ve])=>Ve.state!=="loaded");if(Xe.length>0&&he.length===0){et(`当前范围设备列表读取失败或无权查看，无法导出：${Xe.map(([,Ve])=>Ve.message).filter(Boolean).join("；")}`),k();return}const mt=[["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),...he.map(Ve=>[aa(E,Ve.floorId,!0),Ve.name,Ve.category,An(Ve.logicalZoneId),Ve.planPoint?`${Math.round(Ve.planPoint.x*100)}%/${Math.round(Ve.planPoint.y*100)}%`:"未标记",Ve.hardwareBinding?`${Ve.hardwareBinding.protocol} ${Ve.hardwareBinding.networkAddress}`:"未绑定",Ve.physicalInstalled?"已复核":"待复核",Ve.connectivity==="online"?"在线":Ve.connectivity==="unknown"?"待入网":"离线"].map(M).join(",")),...Xe.length>0?["","[缺失楼层说明（以下楼层未能成功读取设备，当前导出文件不含其明细）]",["楼层","状态","原因"].join(","),...Xe.map(([Ve,qe])=>[we(Ve),qe.state==="forbidden"?"无权查看（403）":"读取失败",qe.message??""].map(M).join(","))]:[]],ft=new Blob([`\uFEFF${mt.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),gt=URL.createObjectURL(ft),Pe=document.createElement("a");Pe.href=gt,Pe.download="pacom-device-list.csv",Pe.click(),URL.revokeObjectURL(gt),Xe.length>0&&(et(`已导出已成功读取的设备，但以下楼层缺失并已在文件末尾标注：${Xe.map(([Ve])=>we(Ve)).join("、")}`),k())}async function ps(M){const D=E.buildings.find(he=>he.id===M);if(!D||!t.upsertFloor)return 0;const we=jn(D,Tt(D.id));for(const he of we)await t.upsertFloor({buildingId:D.id,kind:he.kind,level:he.level,name:he.name});return we.length}function us(M,D){const we=Pe=>`"${String(Pe).replaceAll('"','""')}"`,he=Ma(Ut(),M,D),Xe=[`[PACOM Station 单批交付快照 - ${M.versionTag}]`,["版本标签","原始动作状态","当前有效性","所属楼层当前有效版本","所属楼层","底图版本","边缘基线","核验进度","冻结人","冻结时间","签收人","签收时间","退回人","退回原因","备注"].join(","),[M.versionTag,he.actionLabel,he.validityLabel,he.latestEffectiveVersion,D.floorName,D.planVersion>0?`v${D.planVersion}`:"无底图",`v${D.edgeSyncVersion}`,`${M.verifiedCount}/${M.deviceCount}`,M.frozenBy,M.frozenAt,D.signedOffBy??"—",D.signedOffAt??"—",D.rejectedBy??"—",D.rejectReason??"—",D.signOffNote??M.note??""].map(we).join(","),"","[逐设备核验快照]",...D.snapshotSource==="legacy_missing"?[we("说明：历史种子基线不含冻结时刻的原始逐设备明细，不以当前实时设备冒充。")]:[["设备名称","类别","功能区","图上坐标","上游网关","硬件绑定协议与地址","端口/回路","自治参数摘要","物理复核","连通状态"].join(","),...D.devices.map(Pe=>[Pe.name,Pe.category,Pe.zoneLabel,Pe.placed&&Pe.planX!==void 0&&Pe.planY!==void 0?`${Math.round(Pe.planX*100)}%/${Math.round(Pe.planY*100)}%`:Pe.placed?"已标记":"未标记",Pe.gatewayName??"—",Pe.bound?`${(Pe.protocol??"").toUpperCase()} ${Pe.address??""}`:"未绑定",Pe.portOrChannel??"—",Pe.paramsSummary??"默认参数",Pe.physicalInstalled?"已复核":"待复核",Pe.connectivity==="online"?"在线":Pe.connectivity==="unknown"?"待入网":"离线"].map(we).join(","))]],mt=new Blob([`\uFEFF${Xe.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),ft=URL.createObjectURL(mt),gt=document.createElement("a");gt.href=ft,gt.download=`pacom-snapshot-${M.versionTag}.csv`,gt.click(),URL.revokeObjectURL(ft)}function ms(){const M=Y.some(we=>we.status!=="connected"),D=(we,he,Xe,mt)=>`
      <button type="button" class="pacom-unified-item" aria-current="${f===we}" data-dep-nav="${we}">
        ${he?oe(he,16):""}
        <span>${Va[we].title}</span>
        ${Xe?`<span class="dep-nav-meta" role="img" aria-label="${a(mt)}" title="${a(mt)}"><span class="dep-nav-pip dep-nav-pip--${Xe}"></span></span>`:""}
      </button>`;return`
      <nav class="pacom-unified-rail" aria-label="系统部署菜单">
        ${D("project_config","layers")}
        <div class="dep-device-menu">
          <div class="dep-device-parent" data-device-current="${f.startsWith("device_")}">
            <button type="button" class="pacom-unified-item" data-device-entry><span>设备部署</span></button>
            <button type="button" class="dep-menu-disclosure" data-device-disclosure aria-expanded="${c}" aria-controls="dep-device-children" aria-label="${c?"收起":"展开"}设备部署子菜单">${oe("network",16)}${oe("chevron-down",16)}</button>
          </div>
          <div class="dep-device-children" id="dep-device-children" ${c?"":"hidden"}>
            ${D("device_marking")}
            ${D("device_list")}
            ${D("device_groups")}
            ${D("device_network",void 0,S&&A.level==="floor"&&Ie.dirty?"warn":void 0,"当前层有未同步的配置变更")}
          </div>
        </div>
        ${D("connections","plug",M?"crit":void 0,"当前项目存在通信降级或断开通道")}
        ${D("acceptance","clipboard-check")}
      </nav>
    `}function lo(M){if(E.projects.length===0)return"";if(f==="project_config"){if(L!=="overview")return"";const D=Yt(M,l.spatial,"待后端空间建档接口对接"),we=E.buildings.some(he=>he.projectId===ve);return`
        <button type="button" class="pacom-btn" data-open-new-proj="1" ${D}>+ 新建项目</button>
        ${we?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-new-bld="1" ${Yt(M,l.createBuilding,"暂不支持创建楼宇与楼层")}>+ 添加楼宇</button>`:""}
      `}if(f.startsWith("device_")&&A.level!=="floor"){const D=f==="device_list"?'<button type="button" class="pacom-btn" data-export-inv>导出当前结果</button>':"";if(f==="device_network")return"";const we=f==="device_groups",he=ua(Ut()).length?Yt(M,we?l.deviceGroups:l.createDevice,"服务暂不支持此操作"):'disabled title="请先添加楼层"';return D+'<button type="button" class="pacom-btn pacom-btn--primary" data-pick-target="'+(we?"group":"device")+'" '+he+">"+(we?"+ 新建分组":"+ 新增设备")+"</button>"}if(f==="device_marking")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出标记表</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${Yt(M,l.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if(f==="device_list")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出当前结果</button>
        <button type="button" class="pacom-btn" data-batch-ftt="1" ${!M||j.length===0?`disabled title="${M?"本层暂无设备":"当前角色为只读权限"}"`:""}>全层自检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${Yt(M,l.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if(f==="device_groups")return`<button type="button" class="pacom-btn pacom-btn--primary" data-open-new-group="1" ${Yt(M,l.deviceGroups,"待后端设备分组接口对接")}>+ 新建分组</button>`;if(f==="device_network")return`
        <button type="button" class="pacom-btn" data-run-mesh-check="1">网络体检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-sync-edge="1" ${Yt(M,l.edgeSync,"待后端边缘同步接口对接")}>${Ie.dirty?"同步至边缘网关 *":"同步至边缘网关"}</button>
      `;if(f==="connections"){const D=Yt(M,l.restartEdge,"待后端边缘维护接口对接");return`
        <div class="dep-more-wrap">
          <button type="button" class="pacom-square-icon-btn" data-toggle-conn-more="1" aria-haspopup="menu" aria-expanded="${pt}" aria-label="更多操作" title="更多操作">${oe("more-horizontal",16)}</button>
          ${pt?`<div class="dep-more-menu" role="menu">
                   <button type="button" class="dep-more-item dep-more-item--danger" role="menuitem" data-req-restart-edge="1" ${D}>
                     ${oe("rotate-ccw",14)}
                     <span>重启边缘服务</span>
                   </button>
                 </div>`:""}
        </div>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-conn="1" ${Yt(M,l.manageConnections,"待后端系统接入写入接口对接")}>+ 新增接入通道</button>
      `}return'<button type="button" class="pacom-btn" data-export-inv="1">导出本期清单</button>'}function Bn(M){return{floor:M,zones:E.zones.filter(D=>D.floorId===M.id),devices:j.filter(D=>D.floorId===M.id),canWrite:D=>!!t.upsertZone&&o.scope.canEditDeployment&&o.scope.allowedFloorIds.includes(M.id)&&(!o.scope.allowedZoneIds?.length||!!(D&&o.scope.allowedZoneIds.includes(D)))}}function io(M){Re(),qt={title:`删除功能区「${M.name}」`,body:"名称和图上轮廓将一并删除。原归属设备转为未分配，保留图上点位、硬件绑定和安装记录。",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_zone",zoneId:M.id,revision:M.revision??0}},k()}function ro(M){return!!t.saveFloorManagementBoundary&&o.scope.canEditDeployment&&!o.scope.allowedZoneIds?.length&&o.scope.allowedFloorIds.includes(M)}function Ut(){return{session:o,canDiagnose:!!t.runDeploymentDiagnostic,canEdit:o.scope.canEditDeployment,isDemoMode:t.mode==="demo",caps:l,tree:E,activeNav:f,projectDrill:L,activeProjectId:ve,activeBuildingId:fe,activeFloorId:S,floorDevices:f==="device_list"&&A.level!=="floor"?[...ne.values()].flat():j,buildingDevicesByFloor:ne,floorDeviceLoadState:ue,lightMarkers:le,meshRoles:Le,edgeSync:Ie,edgeSyncByFloor:xe,deviceParams:Ae,groups:ke,floorDocs:V,connections:Y,buildingDeliveries:Q,deliverySnapshotMetaMap:T,floorCurrentSignatures:F,planChangeAlerts:_,floorFttRecords:pe,deferredFloorIds:Se,floorListFilter:ae,floorListSearch:x,l2MoreOpen:y,batchAreaOpen:Z,batchAreaIncludeBelow:$e,batchAreaIncludeRoof:ge,floorDetailTab:be,editingZoneId:X,canvasBrush:je,canvasSearch:_e,canvasNotice:dt,deviceFilter:St,hudPoolOpen:at,drawerOpen:it,drawerTab:Ct,selectedId:Ue,bindingDraft:ct,bindingDraftVersion:Ue?Pt.get(Ue)?.version:void 0,editingDeviceMeta:Ft,placingMode:It,zoom:Qe,panX:Wt,panY:Nt,listSearch:q,inventoryView:U,groupSearch:se,selectedGroupId:P,listStatusFilter:C,listCategoryFilter:H,topoMode:de,meshFindings:Me,connViewMode:De,connSearch:me,connStatusFilter:Ce,expandedConnId:Ge,selectedTopoConnId:Ge,viewScope:A,connMenuOpenId:Fe,copiedEndpointId:Mt,connMoreOpen:pt,acceptanceFilter:Zt,progressView:yt,batchFttResult:rt,modalError:nt,returnTrail:vt,showNewProjectModal:za,projFormDraft:ba,newProjCoverDataUrl:Ja,showEditProjectModal:Qa,showNewBuildingModal:Xt,bldFormDraft:en,newBldImageDataUrl:an,editingBuildingId:nn,showNewFloorModal:on,floorFormDraft:Mn,showBatchModal:la,batchDropActive:Ra,pendingBatchUploads:Bt,batchBusy:ia,batchCompleted:Pa,copyZoneSourceFloorId:_a,copyTargetFloorIds:Gt,showNewDevModal:sn,groupModal:$t,connModal:Oa,connFormDraft:ya,showFreezeModal:ln,freezeTargetFloorId:rn,snapshotDetailModal:At,snapshotRejectOpen:$a,snapshotRejectReason:Na,planSwapReviewFloorId:cn,confirmDialog:qt,lightboxPlan:Kt,sortedBuildingFloors:Tt,getZoneLabel:An}}const co=new Map;let mn;const fs=rl(e);function k(){const M=fs();mn?.(),f!==K&&f.startsWith("device_")&&(c=!0),K=f,is(),d.close();const D=Ut(),{canEdit:we}=D,he=o.scope.activeOverrides.find(i=>i.module==="deployment"&&i.status==="active"),Xe=he?`<div class="pacom-banner pacom-banner--ok">
          <div class="pacom-banner-text">
            <span class="pacom-banner-title">临时提权生效中（系统部署 ｜ ${he.durationHours}h）</span>
            <span class="pacom-banner-sub">审批人：${a(he.approvedBy)} ｜ 到期自动收回：${a(he.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${a(he.reason)}</span>
          </div>
        </div>`:"",mt=Va[f],ft=!!E.projects.length&&A.level!=="floor"&&["device_marking","device_groups","device_network"].includes(f),gt=f==="device_marking"&&!ft,Pe=f==="project_config"&&L!=="overview",Ve=E.projects.length&&!Pe?sa({tree:E,session:o,scope:A,maxGranularity:mt.granularity,isOpen:$,searchKeyword:ee,placement:"content"}):"",qe=ra?.request,Ze=qe&&(qe.kind==="connection_probe"?f==="connections"&&Y.some(i=>i.id===qe.objectId)&&(A.level==="all-projects"||A.projectId===qe.projectId&&(A.level!=="floor"||A.floorId===qe.floorId)):qe.kind==="floor_test"&&f==="acceptance"?ua(D).some(i=>i.id===qe.floorId):qe.projectId===ve&&qe.floorId===S)?ra:void 0,kt=Ze?.request.kind==="connection_probe"?[Ze.request.objectId]:Ze?.request.deviceIds??[],st=Ze?`<details class="dep-receipts"><summary>逐对象回执（${Ze.receipt.results.length} / ${kt.length}）</summary>
      ${kt.map(i=>{const p=Ze.receipt.results.find(z=>z.targetId===i),g=j.find(z=>z.id===i)?.name??Y.find(z=>z.id===i)?.name??i;return`<p>${a(g)} · ${p?{queued:"已排队",confirmed:"已确认",failed:"失败"}[p.status]:"待回读"} ${p?`<time>${a(p.recordedAt)}</time> ${a(p.message??"")}`:""}</p>`}).join("")}<button type="button" class="pacom-btn" data-refresh-diagnostic>刷新回执</button></details>`:"",s=(jt?`<div class="pacom-alert-banner" style="display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">
           <span>${a(jt)}</span>
           ${Qt?`<button type="button" class="pacom-btn pacom-btn--sm" data-dep-nav="${Qt.nav}">${a(Qt.label)}</button>`:""}
         </div>`:"")+st;if(e.innerHTML=`
      <div class="pacom-shell dep-workspace-shell">
        <header class="pacom-header">
          <div class="pacom-header-top">
            <div class="pacom-title-group">
              <h1 class="pacom-title">系统部署</h1>
            </div>
            <div class="pacom-header-meta">
              ${we?he?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>'}
            </div>
          </div>
        </header>

        <div class="pacom-unified-sheet">
          ${ms()}
          ${gt?`<div class="pacom-unified-main--canvas">
                  <div class="dep-canvas-topbar">
                    <div class="pacom-unified-head-copy">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <h2 class="pacom-unified-title">${mt.title}</h2>
                        ${vt?`<button type="button" class="dep-return-pill" data-return-trail="1">${oe("arrow-left",14)}<span>返回${a(vt.label)}</span></button>`:""}
                      </div>
                      <p class="pacom-unified-subtitle">${mt.subtitle}</p>
                    </div>
                    <div class="pacom-unified-head-actions">
                      ${lo(we)}
                    </div>
                  </div>
                  ${Ve}
                  ${Xe}
                  ${s}
                  ${ml(D)}
                </div>`:`
              <div class="pacom-unified-main">
                <div class="pacom-unified-inner">
                  ${Pe?"":`<div class="pacom-unified-head pacom-unified-head--split">
                          <div class="pacom-unified-head-copy">
                            <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                              <h2 class="pacom-unified-title" ${f==="project_config"?'tabindex="-1" data-project-config-heading':""}>${mt.title}</h2>
                              ${vt?`<button type="button" class="dep-return-pill" data-return-trail="1">${oe("arrow-left",14)}<span>返回${a(vt.label)}</span></button>`:""}
                            </div>
                            <p class="pacom-unified-subtitle">${mt.subtitle}</p>
                          </div>
                          <div class="pacom-unified-head-actions">
                            ${lo(we)}
                          </div>
                        </div>`}
                  ${Pe&&vt?`<button type="button" class="dep-return-pill" data-return-trail>${oe("arrow-left",14)} 返回${a(vt.label)}</button>`:""}
                  ${Ve}
                  ${Xe}
                  ${Ke?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${a(Ke)}</span></div>`:""}
                  ${s}
                  ${ft?Zs(D,Ee):f==="project_config"?bl(D,i=>r.render(i,ro(i.id)),i=>u.render(Bn(i))):f==="device_list"?fl(D):f==="device_groups"?gl(D):f==="device_network"?vl(D):f==="connections"?ol(D):sl(D)}
                </div>
              </div>`}
        </div>
      </div>
      ${ha?Ws(D,ha):pl(D)}
    `,vs(),il(e),d.bind(e),M(),te){const{selector:i,scrollTop:p}=te;te=void 0;const g=e.querySelector(".pacom-unified-main");g&&p!==void 0&&(g.scrollTop=p),(e.querySelector(i)??e.querySelector("[data-project-location-current]"))?.focus({preventScroll:p!==void 0})}}async function gs(M){try{if(M.kind==="delete_project"){const D=E.projects.find(we=>we.id===M.projectId);await t.deleteProject?.(M.projectId),Re(),L="overview",Ke=`已删除项目「${D?.name??M.projectId}」。`,await ut()}else if(M.kind==="delete_building"){const D=E.buildings.find(we=>we.id===M.buildingId);await t.deleteBuilding?.(M.buildingId),Re(),L="overview",Ke=`已删除楼宇「${D?.name??M.buildingId}」。`,await ut()}else if(M.kind==="delete_floor"){const D=E.floors.find(we=>we.id===M.floorId);await t.deleteFloor?.(M.floorId),Re(),L="building",Ke=`已删除楼层「${D?.name??M.floorId}」。`,await ut()}else if(M.kind==="clear_floor_plan"){const D=E.floors.find(we=>we.id===M.floorId);D&&await t.upsertFloor?.({id:D.id,buildingId:D.buildingId,kind:D.kind,level:D.level,name:D.name,areaSqm:D.areaSqm,expectedPlanVersion:D.plan?.planVersion??0,planImageUrl:null}),Re(),Ke=`已清空「${D?.name??""}」平面底图。`,await ut()}else if(M.kind==="delete_zone"){const D=E.zones.find(we=>we.id===M.zoneId);await t.deleteZone?.(M.zoneId,M.revision),D&&u.removed(D.floorId,D.id),X===M.zoneId&&(X=null),te={selector:"[data-zone-choice]"},Re(),Ke=`已删除功能区「${D?.name??""}」。`,await ut()}else if(M.kind==="delete_doc"){const D=V.find(we=>we.id===M.docId);await t.deleteFloorDoc?.(M.docId),Re(),Ke=`已移除工程资料「${D?.name??""}」。`,await ot(),k()}else if(M.kind==="delete_device"){const D=j.find(we=>we.id===M.deviceId);await t.deleteDeploymentDevice?.(M.deviceId),Ue===M.deviceId&&(Ue=null,it=!1,Ft=!1,ct=null),Re(),Ke=`已删除设备「${D?.name??""}」（关联分组与灯点已同步清理）。`,await Ot(),await ot(),k()}else if(M.kind==="delete_group"){const D=ke.find(we=>we.id===M.groupId);await t.deleteDeviceGroup?.(M.groupId),Re(),Ke=`已删除设备分组「${D?.name??""}」。`,await ot(),k()}else if(M.kind==="delete_connection"){const D=Y.find(we=>we.id===M.connectionId);await t.deleteConnection?.(M.connectionId),Re(),Ke=`已删除接入通道「${D?.name??""}」。`,await xa(),k()}else M.kind==="restart_edge"&&(await t.restartEdgeService?.(M.projectId),Re(),Ke="已下发「重启边缘服务」指令，边缘网关将在 5 秒内平滑重连。",k())}catch(D){Re(),et(D),k()}}let zn="binding";function po(){if(it=!1,It=!1,Ft=!1,k(),!Ue)return;const M=CSS.escape(Ue);(f==="device_list"?e.querySelector(zn==="binding"?`[data-view-binding="${M}"]`:`[data-object-actions="dep-device-${M}"]`):e.querySelector(`button.pacom-pin[data-pick-dev="${M}"]`)??e.querySelector("[data-toggle-hud-pool]"))?.focus({preventScroll:!0})}function vs(){e.querySelectorAll(".dep-action-popover").forEach(s=>{s.addEventListener("toggle",()=>{if(!s.matches(":popover-open"))return;const i=e.querySelector(`[popovertarget="${CSS.escape(s.id)}"]`);if(i){if(!CSS.supports("position-area","bottom span-left")){const p=i.getBoundingClientRect();s.style.left=Math.max(8,Math.min(p.right-s.offsetWidth,innerWidth-s.offsetWidth-8))+"px",s.style.top=(p.bottom+s.offsetHeight+8<innerHeight?p.bottom+4:Math.max(8,p.top-s.offsetHeight-4))+"px"}s.querySelector("button:not(:disabled)")?.focus({preventScroll:!0})}})});const M=L==="overview"&&f==="project_config"?ve:fe,D=co.get(M)??{projectZoom:1,floorZoom:1,detail:!0};if(co.set(M,D),mn=Xs(e,D),e.querySelector("[data-refresh-diagnostic]")?.addEventListener("click",()=>{if(ra){const s=ra.request;Sa(s.kind,s.objectId,s.deviceIds,s.floorId,!0)}}),f==="project_config"&&L==="floor"){const s=E.floors.find(i=>i.id===S&&i.buildingId===fe);s&&r.bind(e,s,ro(s.id),async i=>{if(!t.saveFloorManagementBoundary||i.floorId!==S||f!=="project_config")throw new Error("请返回原楼层后再保存管理范围。");const p=await t.saveFloorManagementBoundary(i);return E={...E,floors:E.floors.map(g=>g.id===p.id?p:g)},f==="project_config"&&L==="floor"&&S===p.id&&k(),p}),s&&u.bind(e,Bn(s),{save:i=>{if(!t.upsertZone||f!=="project_config"||L!=="floor"||S!==i.floorId)throw new Error("请返回原楼层后保存功能区。");return t.upsertZone(i)},saved:i=>{E={...E,zones:E.zones.some(p=>p.id===i.id)?E.zones.map(p=>p.id===i.id?i:p):[...E.zones,i]},f==="project_config"&&L==="floor"&&S===i.floorId&&(wt(`已保存「${i.name}」的功能区轮廓。`),k(),e.querySelector("[data-zone-choice]")?.focus())},remove:io,reload:ut})}Da(e,{onToggle:()=>{$=!$,k(),e.querySelector($?"[data-global-space-search]":".pacom-path-trigger")?.focus()},onSearch:s=>{ee=s,k();const i=e.querySelector("[data-global-space-search]");i&&(i.focus(),i.setSelectionRange(s.length,s.length))},onPick:async s=>{const i=ea(E,s,ve);$=!1,ee="",Ke="",jt="",f==="project_config"&&wa(),(f==="connections"||f==="acceptance"||i.level==="project")&&(B=i),A=i,ve=i.level==="all-projects"?E.projects[0]?.id??"":i.projectId,i.level==="floor"?_t(i.floorId):(fe=i.level==="building"?i.buildingId:"",S="",Ue=null,it=!1,It=!1),f==="project_config"&&(L="overview",te={selector:"[data-project-config-heading]",scrollTop:N.get(ve)}),vt=null,await Promise.all([Ot(),xa(),ot()]),k(),e.querySelector("button.pacom-path-trigger")?.focus({preventScroll:!0})}});const we=e.querySelector("[data-device-disclosure]");function he(s){c=s;const i=e.querySelector("#dep-device-children");i&&(i.hidden=!s),we?.setAttribute("aria-expanded",String(s)),we?.setAttribute("aria-label",s?"收起设备部署子菜单":"展开设备部署子菜单")}we?.addEventListener("click",()=>he(!c)),e.querySelector("[data-device-entry]")?.addEventListener("click",()=>{he(!0);const s=f.startsWith("device_")?f:"device_marking",i=e.querySelector(`.pacom-unified-rail [data-dep-nav="${s}"]`);s===f?i?.focus():i?.click()}),e.querySelector("[data-pick-target]")?.addEventListener("click",s=>{Re(),ha=s.currentTarget.dataset.pickTarget==="group"?"group":"device",k()}),e.querySelector("[data-target-floor-form]")?.addEventListener("submit",async s=>{s.preventDefault();const i=ha,p=String(new FormData(s.currentTarget).get("target")??"");if(!i||!o.scope.canEditDeployment||!ua(Ut()).some(z=>z.id===p))return;const g=A;Re(),_t(p),vt={nav:f,label:Va[f].title,scope:g,floorId:p},await ot(),k(),e.querySelector(i==="group"?"[data-open-new-group]":"[data-open-new-dev]")?.click()}),e.querySelectorAll("[data-deploy-floor]").forEach(s=>{s.onclick=async()=>{const i=s.dataset.deployFloor,p=A;E.floors.some(g=>g.id===i)&&(_t(i),vt={nav:f,label:"楼层列表",scope:p,floorId:i},await ot(),k(),e.querySelector("[data-return-trail]")?.focus({preventScroll:!0}))}}),e.querySelectorAll("[data-dep-nav]").forEach(s=>{s.addEventListener("click",async()=>{const i=s.dataset.depNav??"project_config";if(!(f===i&&s.closest(".pacom-unified-rail"))){if(i.startsWith("device_")&&(c=!0),wa(),f=i,it=!1,It=!1,pt=!1,Fe=null,y=!1,vt=null,Ke="",dt="",jt="",Qt=null,i==="project_config"){no(I),await ut();return}(i==="acceptance"||i==="connections")&&(B.level!=="all-projects"&&B.projectId!==ve&&(B=ea(E,void 0,ve)),A=B),A.level==="floor"?_t(A.floorId):(S="",fe=A.level==="building"?A.buildingId:"",Ue=null),Ua(),await Promise.all([Ot(),xa()]),await ot(),k(),s.closest(".pacom-unified-rail")&&e.querySelector(`.pacom-unified-rail [data-dep-nav="${i}"]`)?.focus({preventScroll:!0})}})}),e.querySelector("[data-return-trail]")?.addEventListener("click",async()=>{if(!vt)return;const{nav:s,projectOrigin:i,scope:p,deviceId:g,floorId:z}=vt;if(p&&(A=ea(E,p,ve),(s==="connections"||s==="acceptance")&&(B=A),S=A.level==="floor"?A.floorId:"",fe=A.level==="floor"||A.level==="building"?A.buildingId:"",A.level!=="all-projects"&&(ve=A.projectId),it=!1,Ue=null),vt=null,f=s,Ke="",dt="",jt="",s==="project_config"){no(i),await ut();return}await Ot(),s==="connections"&&await xa(),await ot(),k(),z&&e.querySelector(`[data-deploy-floor="${CSS.escape(z)}"], [data-matrix-floor="${CSS.escape(z)}"]`)?.focus(),g&&e.querySelector(`[data-open-scoped-device="${CSS.escape(g)}"], [data-topo-jump="${CSS.escape(g)}"], [data-matrix-device="${CSS.escape(g)}"]`)?.focus(),Ue&&e.querySelector(`[data-topo-jump="${CSS.escape(Ue)}"]`)?.focus({preventScroll:!0})}),e.querySelector("[data-dismiss-canvas-notice]")?.addEventListener("click",()=>{dt="",k()}),e.querySelector("[data-toggle-l2-more]")?.addEventListener("click",s=>{s.stopPropagation(),y=!y,k()}),e.querySelector("[data-batch-fill-area]")?.addEventListener("click",()=>{y=!1,Z=!Z,k()}),e.querySelectorAll("[data-batch-area-opt]").forEach(s=>{s.addEventListener("change",()=>{s.dataset.batchAreaOpt==="below"&&($e=s.checked),s.dataset.batchAreaOpt==="roof"&&(ge=s.checked),k()})}),e.querySelector("[data-close-batch-area]")?.addEventListener("click",()=>{Z=!1,k()}),e.querySelector("[data-apply-batch-area]")?.addEventListener("submit",async s=>{s.preventDefault();const i=s.currentTarget,p=i.dataset.applyBatchArea,g=Number(new FormData(i).get("batchStdArea")??0);if(!Number.isFinite(g)||g<=0)return;const z=Tt(p).filter(G=>G.areaSqm?!1:G.kind==="above"?!0:G.kind==="below"?$e:G.kind==="roof"?ge:!1);if(z.length===0){et("当前勾选范围内没有空缺面积的楼层。"),k();return}try{for(const G of z)await t.upsertFloor?.({id:G.id,buildingId:G.buildingId,kind:G.kind,level:G.level,name:G.name,areaSqm:g});Z=!1,wt(`已为 ${z.length} 个楼层（${z.map(G=>G.name).slice(0,4).join("、")}${z.length>4?" 等":""}）批量填入面积 ${g} m²。`),await ut()}catch(G){et(G),k()}}),e.querySelectorAll("[data-drill-building]").forEach(s=>{const i=async()=>{const p=s.dataset.drillBuilding;if(!p)return;const g=E.buildings.find(z=>z.id===p);g&&(wa(),ve=g.projectId,fe=g.id,S="",Ue=null,it=!1,It=!1,y=!1,ae="all",x="",L="building",te={selector:"[data-project-location-current]",scrollTop:N.get(g.id)},Ua(),await Ot(),await ot(),k())};s.addEventListener("click",p=>{const g=p.target?.closest("button, label, input");g&&g!==s||i()}),s.addEventListener("keydown",p=>{!(s instanceof HTMLButtonElement)&&(p.key==="Enter"||p.key===" ")&&p.target===s&&(p.preventDefault(),i())})}),e.querySelectorAll("[data-proj-drill]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.projDrill??"overview";te=i==="building"?{selector:`[data-drill-floor-btn="${CSS.escape(S)}"]`,scrollTop:N.get(fe)}:{selector:`[data-drill-building="${CSS.escape(fe)}"]`,scrollTop:N.get(ve)},L=i,Ua(),X=null,y=!1,Ke="",jt="",Qt=null,k()})}),e.querySelector("[data-switch-drill-building]")?.addEventListener("change",async s=>{const i=s.currentTarget.value,p=E.buildings.find(g=>g.id===i);!i||!p||(wa(),ve=p.projectId,fe=p.id,S="",Ue=null,it=!1,It=!1,y=!1,ae="all",x="",te={selector:"[data-switch-drill-building]",scrollTop:N.get(p.id)},Ua(),await Ot(),await ot(),k())});const Xe=async s=>{E.floors.some(i=>i.id===s&&i.buildingId===fe)&&(wa(),_t(s),L="floor",te={selector:"[data-rail-pick][aria-pressed=true]"},await ot(),k())};e.querySelectorAll("[data-drill-floor]").forEach(s=>{s.addEventListener("click",i=>{if(i.target?.closest("button, label, input, [data-stop-row]"))return;const p=s.dataset.drillFloor;p&&Xe(p)})}),e.querySelectorAll("[data-drill-floor-btn]").forEach(s=>{s.addEventListener("click",i=>{i.stopPropagation();const p=s.dataset.drillFloorBtn;p&&Xe(p).then(()=>{s.hasAttribute("data-rail-pick")&&e.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0})})})}),e.querySelectorAll("[data-floor-list-filter]").forEach(s=>{s.addEventListener("click",()=>{ae=s.dataset.floorListFilter??"all",k()})}),e.querySelector("[data-floor-list-search]")?.addEventListener("input",s=>{x=s.currentTarget.value,k();const i=e.querySelector("[data-floor-list-search]");i&&(i.focus(),i.setSelectionRange(x.length,x.length))}),e.querySelectorAll("[data-floor-detail-tab]").forEach(s=>{s.addEventListener("click",()=>{be=s.dataset.floorDetailTab??"zones",k()})}),e.querySelectorAll("[data-jump-floor-marking]").forEach(s=>{s.addEventListener("click",async i=>{i.stopPropagation();const p=s.dataset.jumpFloorMarking,g=E.floors.find(z=>z.id===p&&z.buildingId===fe);g&&(vt={nav:"project_config",label:`${g.name} 配置`,projectOrigin:{level:"floor",projectId:ve,buildingId:fe,floorId:g.id}},_t(g.id),f="device_marking",await ot(),k())})}),e.querySelector("[data-jump-floor-config]")?.addEventListener("click",async s=>{const i=s.currentTarget.dataset.jumpFloorConfig;i&&_t(i),f="project_config",L=i?"floor":"overview",vt=null,await ot(),k()}),e.querySelectorAll("dialog").forEach(s=>{s.addEventListener("cancel",i=>{i.preventDefault(),!(Jt&&Xt)&&(Kt?Kt=null:Re(),k())})}),e.querySelectorAll("[data-close-modals]").forEach(s=>{s.addEventListener("click",()=>{Jt&&Xt||(Re(),k())})}),e.querySelectorAll("[data-modal-scrim]").forEach(s=>{s.addEventListener("click",i=>{i.target===s&&!(Jt&&Xt)&&(Re(),k())})}),e.querySelector("[data-confirm-dialog-ok]")?.addEventListener("click",()=>{qt&&gs(qt.action)}),e.querySelectorAll("[data-open-new-proj]").forEach(s=>{s.addEventListener("click",()=>{Re(),za=!0,s.focus({preventScroll:!0}),k()})}),e.querySelector("[data-open-edit-proj]")?.addEventListener("click",()=>{Re(),Qa=!0,k()}),e.querySelectorAll("[data-open-new-bld]").forEach(s=>{s.addEventListener("click",()=>{Re(),Xt=!0,k()})}),e.querySelectorAll("[data-edit-building]").forEach(s=>{s.addEventListener("click",i=>{i.stopPropagation(),y=!1,Re(),nn=s.dataset.editBuilding??null,k()})}),e.querySelector("[data-open-new-floor]")?.addEventListener("click",()=>{Re(),on=!0,k()}),e.querySelector("[data-open-batch-modal]")?.addEventListener("click",()=>{Re(),y=!1,la=!0,k()}),e.querySelectorAll("[data-open-new-dev]").forEach(s=>{s.addEventListener("click",()=>{Re(),sn=!0,k()})}),e.querySelector("[data-open-new-group]")?.addEventListener("click",()=>{Re(),$t={mode:"create",track:"mesh_auto",draftName:"",draftType:Gn.mesh_auto[0],draftMemberIds:[]},k()}),e.querySelectorAll("[data-edit-group]").forEach(s=>{s.addEventListener("click",()=>{const i=ke.find(p=>p.id===s.dataset.editGroup);i&&(Re(),$t={mode:"edit",groupId:i.id,track:i.track,draftName:i.name,draftType:i.groupType,draftMemberIds:[...i.deviceIds]},k())})}),e.querySelector("[data-group-draft-name]")?.addEventListener("input",s=>{$t&&($t.draftName=s.currentTarget.value)}),e.querySelector("[data-group-draft-type]")?.addEventListener("change",s=>{$t&&($t.draftType=s.currentTarget.value)}),e.querySelectorAll("[data-group-draft-member]").forEach(s=>{s.addEventListener("change",()=>{if(!$t)return;const i=new Set($t.draftMemberIds);s.checked?i.add(s.value):i.delete(s.value),$t.draftMemberIds=Array.from(i),nt="",k()})}),e.querySelector("[data-group-modal-track]")?.addEventListener("change",s=>{if(!$t)return;const i=s.currentTarget.value??"mesh_auto",p=Gn[i],g=p.includes($t.draftType)?$t.draftType:p[0],z=new Set((i==="mesh_auto"?j.filter(oa):j).map(G=>G.id));$t={...$t,track:i,draftType:g,draftMemberIds:$t.draftMemberIds.filter(G=>z.has(G))},k()}),e.querySelector("[data-open-new-conn]")?.addEventListener("click",()=>{Re(),pt=!1,Fe=null,Oa={mode:"create"};const s=A;ya={projectId:s.level==="all-projects"?"":s.projectId,name:"",protocol:"bacnet_ip",endpoint:"",buildingId:s.level==="building"||s.level==="floor"?s.buildingId:"",floorId:s.level==="floor"?s.floorId:""},k()}),e.querySelectorAll("[data-edit-conn]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.editConn;i&&(Re(),Fe=null,Oa={mode:"edit",connectionId:i},k())})}),e.querySelectorAll("[data-open-freeze-floor]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.openFreezeFloor??"";Re(),rn=i||S,ln=!0,k()})});const mt=e.querySelector("[data-create-project]");mt?.addEventListener("input",()=>{const s=new FormData(mt),i=g=>String(s.get(g)??"");ba={name:i("pName"),city:i("pCity"),address:i("pAddr"),lng:i("pLng"),lat:i("pLat")};const p=mt.querySelector('[type="submit"]');p&&(p.disabled=!o.scope.canEditDeployment||!l.spatial||!ba.name.trim())}),e.querySelector("[data-stage-new-proj-cover]")?.addEventListener("change",async s=>{const i=s.currentTarget.files?.[0];if(i)try{const p=await ka(i,1400,.82);if(!mt?.isConnected)return;Ja=p,k()}catch(p){if(!mt?.isConnected)return;nt=Et(p),k()}}),e.querySelector("[data-stage-new-bld-img]")?.addEventListener("change",async s=>{const i=s.currentTarget,p=i.files?.[0],g=i.form;if(!(!p||!g||tn||Jt)){tn=!0,i.disabled=!0;try{const z=await ka(p,1200,.84);g.isConnected&&(an=z)}catch(z){g.isConnected&&(nt=Et(z))}finally{tn=!1,g.isConnected&&(en=Eo(g),k())}}}),e.querySelector("[data-create-project]")?.addEventListener("submit",async s=>{s.preventDefault();const i=new FormData(s.currentTarget),p=String(i.get("pName")??"").trim(),g=String(i.get("pCity")??"").trim(),z=String(i.get("pAddr")??"").trim(),G=String(i.get("pLng")??"").trim(),ce=String(i.get("pLat")??"").trim();if(ba={name:p,city:g,address:z,lng:G,lat:ce},!p)return;let Ye;if(!!G!=!!ce){nt="经度和纬度需同时填写或同时留空，不可仅填写单边坐标。",k(),e.querySelector('[data-create-project] input[name="pLat"]')?.focus();return}if(G&&ce){const We=Number(G),tt=Number(ce);if(!Number.isFinite(We)||!Number.isFinite(tt)||We<-180||We>180||tt<-90||tt>90){nt="经纬度格式无效：经度需在 -180 至 180 之间，纬度需在 -90 至 90 之间。",k(),e.querySelector('[data-create-project] input[name="pLng"]')?.focus();return}Ye={lng:We,lat:tt,crs:"GCJ02",confirmed:!0,confirmedAt:new Date().toISOString()}}try{const We=await t.createProject?.({name:p,city:g,address:z,location:Ye,imageUrl:Ja??void 0});Re(),f="project_config",L="overview",We&&(ve=We.id,fe="",S="",A=B=Ya({level:"project",projectId:We.id})),Ke=`已创建项目「${p}」。`,te={selector:"[data-open-new-bld]"},await ut()}catch(We){nt=Et(We),k()}}),e.querySelector("[data-save-project]")?.addEventListener("submit",async s=>{s.preventDefault();const i=s.currentTarget,p=i.dataset.saveProject??ve,g=new FormData(i),z=String(g.get("pName")??"").trim(),G=String(g.get("pCity")??"").trim(),ce=String(g.get("pAddr")??"").trim(),Ye=String(g.get("pLng")??"").trim(),We=String(g.get("pLat")??"").trim();ba={name:z,city:G,address:ce,lng:Ye,lat:We};let tt;if(!!Ye!=!!We){nt="经度和纬度需同时填写或同时留空，不可仅填写单边坐标。",k(),e.querySelector('[data-save-project] input[name="pLat"]')?.focus();return}if(Ye&&We){const lt=Number(Ye),xt=Number(We);if(!Number.isFinite(lt)||!Number.isFinite(xt)||lt<-180||lt>180||xt<-90||xt>90){nt="经纬度格式无效：经度需在 -180 至 180 之间，纬度需在 -90 至 90 之间。",k(),e.querySelector('[data-save-project] input[name="pLng"]')?.focus();return}tt={lng:lt,lat:xt,crs:"GCJ02",confirmed:!0,confirmedAt:new Date().toISOString()}}try{await t.updateProject?.(p,{name:z,city:G,address:ce,location:tt}),Re(),Ke=`已保存项目「${z||"当前项目"}」信息。`,await ut()}catch(lt){nt=Et(lt),k()}}),e.querySelector("[data-upload-proj]")?.addEventListener("change",async s=>{const i=s.currentTarget,p=i.dataset.uploadProj,g=i.files?.[0];if(!(!p||!g))try{const z=await ka(g,1400,.82);await t.updateProject?.(p,{imageUrl:z}),Ke=`已更新项目封面图（${g.name}）。`,await ut()}catch(z){nt=Et(z),k()}}),e.querySelector("[data-delete-proj]")?.addEventListener("click",s=>{const i=s.currentTarget.dataset.deleteProj,p=E.projects.find(g=>g.id===i);!i||!p||(Re(),qt={title:`删除项目「${p.name}」`,body:"将同时移除该项目下的全部楼宇、楼层与功能区配置，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_project",projectId:i}},k())});const ft=e.querySelector("[data-create-bld]");ft&&dl(ft),ft?.addEventListener("submit",async s=>{s.preventDefault();const i=s.currentTarget,p=i.dataset.createBld;if(Jt||tn||!p||p!==ve||!o.scope.canEditDeployment||!t.createBuildingWithFloors||!i.reportValidity())return;const g=Eo(i),z=Ln(g);if(!g.name||!g.floorMode||!z.ok)return;en=g,Fn??=crypto.randomUUID(),Jt=!0,i.setAttribute("aria-busy","true");const G=i.querySelector('button[type="submit"]');G&&(G.disabled=!0);let ce;try{ce=await t.createBuildingWithFloors({requestId:Fn,projectId:p,name:g.name,managedFloorMode:g.floorMode,aboveFloors:z.aboveFloors,belowFloors:z.belowFloors,hasRoof:z.hasRoof,areaSqm:g.area?Number(g.area):null,imageUrl:an??void 0,floors:z.floors.map(We=>({...We,areaSqm:We.kind==="above"&&g.stdFloorArea?Number(g.stdFloorArea):null}))})}catch(We){nt=Et(We),k();return}finally{Jt=!1}Re(),wa(),fe=ce.building.id;const Ye=ce.floors.length===1?ce.floors[0]:void 0;S=Ye?.id??"",L=Ye?"floor":"building",be="zones",ae="all",x="",Ke=Ye?`已创建「${ce.building.name}」，请上传 ${Ye.name} 底图。`:`已创建「${ce.building.name}」及 ${ce.floors.length} 个楼层。`,te={selector:"[data-project-location-current]"};try{await ut()}catch{jt="楼宇已保存。页面加载失败，请刷新后继续配置。",k()}}),e.querySelector("[data-save-building]")?.addEventListener("submit",async s=>{s.preventDefault();const i=s.currentTarget,p=i.dataset.saveBuilding,g=E.buildings.find(xt=>xt.id===p);if(!g)return;const z=new FormData(i),G=String(z.get("bName")??"").trim()||g.name,ce=String(z.get("bArea")??"").trim(),Ye=g.managedFloorMode==="selected",We=Ye?g.aboveFloors:Number(z.get("bAbove")??g.aboveFloors),tt=Ye?g.belowFloors:Number(z.get("bBelow")??g.belowFloors),lt=Ye?g.hasRoof:z.has("bRoof");try{await t.upsertBuilding?.({id:p,projectId:g.projectId,name:G,aboveFloors:We,belowFloors:tt,hasRoof:lt,areaSqm:ce?Number(ce):null}),Re(),Ke=`已保存楼宇「${G}」参数。`,await ut()}catch(xt){et(xt),k()}}),e.querySelector("[data-delete-building]")?.addEventListener("click",s=>{const i=s.currentTarget.dataset.deleteBuilding,p=E.buildings.find(g=>g.id===i);!i||!p||(Re(),qt={title:`删除楼宇「${p.name}」`,body:"将同步删除该楼宇下的全部楼层底图与功能区配置，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_building",buildingId:i}},k())}),e.querySelector("[data-upload-bld]")?.addEventListener("change",async s=>{const i=s.currentTarget,p=i.dataset.uploadBld,g=i.files?.[0],z=E.buildings.find(G=>G.id===p);if(!(!p||!g||!z))try{const G=await ka(g,1200,.84);await t.upsertBuilding?.({id:z.id,projectId:z.projectId,name:z.name,aboveFloors:z.aboveFloors,belowFloors:z.belowFloors,hasRoof:z.hasRoof,areaSqm:z.areaSqm,imageUrl:G}),Ke=`已更新「${z.name}」外观图（${g.name}）。`,await ut()}catch(G){nt=Et(G),k()}}),e.querySelectorAll("[data-fill-missing-floors]").forEach(s=>{s.addEventListener("click",async i=>{i.stopPropagation(),y=!1;const p=s.dataset.fillMissingFloors;if(p)try{const g=await ps(p);wt(g>0?`已自动补齐 ${g} 个楼层。`:"当前楼宇楼层已完整。"),await ut()}catch(g){et(g),k()}})}),e.querySelector("[data-create-floor]")?.addEventListener("submit",async s=>{s.preventDefault();const i=s.currentTarget,p=i.dataset.createFloor,g=new FormData(i),z=String(g.get("fName")??"").trim().toUpperCase(),G=String(g.get("fArea")??"").trim();if(Mn={name:z,area:G},!z)return;const ce=pa(z)??z;if(Tt(p).some(xt=>(pa(xt.name)??xt.name.toUpperCase())===ce)){nt=`楼层「${z}」已存在，请使用其他名称。`,k(),e.querySelector('[data-create-floor] input[name="fName"]')?.focus();return}const We=bn(z),tt=We>=999?"roof":We<0?"below":"above",lt=We>=999?99:We||1;try{const xt=await t.upsertFloor?.({buildingId:p,kind:tt,level:lt,name:z,areaSqm:G?Number(G):null});Re(),xt&&(S=xt.id),Ke=`已新增楼层「${z}」，可继续添加楼层或点击行内「配置」进入单层底图工作台。`,await ut()}catch(xt){nt=Et(xt),k()}}),e.querySelector("[data-save-floor]")?.addEventListener("submit",async s=>{s.preventDefault();const i=s.currentTarget,p=i.dataset.saveFloor,g=E.floors.find(Vt=>Vt.id===p);if(!g)return;const z=new FormData(i),G=String(z.get("fName")??"").trim()||g.name,ce=String(z.get("fArea")??"").trim(),Ye=pa(G)??G.toUpperCase();if(Tt(g.buildingId).some(Vt=>Vt.id!==g.id&&(pa(Vt.name)??Vt.name.toUpperCase())===Ye)){jt=`楼层「${G}」已存在，请避免重复命名。`,k();return}const tt=bn(G),lt=tt>=999?"roof":tt<0?"below":"above",xt=tt>=999?99:tt||g.level;try{await t.upsertFloor?.({id:g.id,buildingId:g.buildingId,kind:lt,level:xt,name:G,areaSqm:ce?Number(ce):null}),Ke=`已保存楼层「${G}」属性。`,await ut()}catch(Vt){et(Vt),k()}}),e.querySelector("[data-delete-floor]")?.addEventListener("click",s=>{const i=s.currentTarget.dataset.deleteFloor,p=E.floors.find(g=>g.id===i);!i||!p||(Re(),qt={title:`删除楼层「${p.name}」`,body:"将同时移除本层的平面底图与功能区划分，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_floor",floorId:i}},k())});async function gt(s,i){const p=E.floors.find(g=>g.id===s);if(p)try{const g=await ka(i,1800,.84);await t.upsertFloor?.({id:p.id,buildingId:p.buildingId,kind:p.kind,level:p.level,name:p.name,areaSqm:p.areaSqm,expectedPlanVersion:p.plan?.planVersion??0,planImageUrl:g}),rt?.floorId===p.id&&(rt=null),wt(`已更新「${p.name}」平面底图（${i.name}）。`),await ut()}catch(g){et(g),k()}}e.querySelectorAll("[data-upload-floor]").forEach(s=>{s.addEventListener("change",()=>{const i=s.dataset.uploadFloor,p=s.files?.[0];i&&p&&gt(i,p)})});const Pe=e.querySelector("[data-single-floor-drop]");Pe&&o.scope.canEditDeployment&&l.spatial&&(Pe.addEventListener("dragover",s=>{s.preventDefault(),Pe.classList.add("is-drop-active")}),Pe.addEventListener("dragleave",()=>{Pe.classList.remove("is-drop-active")}),Pe.addEventListener("drop",s=>{s.preventDefault(),Pe.classList.remove("is-drop-active");const i=Pe.dataset.singleFloorDrop,p=Array.from(s.dataTransfer?.files??[]).find(g=>g.type.startsWith("image/"));i&&p&&gt(i,p)})),e.querySelector("[data-clear-floor-plan]")?.addEventListener("click",s=>{const i=s.currentTarget.dataset.clearFloorPlan,p=E.floors.find(g=>g.id===i);!i||!p||(Re(),qt={title:`清空「${p.name}」平面底图`,body:"清空后本层将回到无图状态（不会删除已绑定的设备物理安装记录）。确认清空吗？",confirmLabel:"确认清空",danger:!0,action:{kind:"clear_floor_plan",floorId:i}},k())}),e.querySelectorAll("[data-open-lightbox]").forEach(s=>{s.addEventListener("click",i=>{i.stopPropagation();const p=s.dataset.lbTitle??"平面底图预览",g=s.dataset.lbSrc??"";g&&(Kt={title:p,imageUrl:g},k())})}),e.querySelector("[data-close-lightbox]")?.addEventListener("click",()=>{Kt=null,k()}),e.querySelector("[data-lightbox-scrim]")?.addEventListener("click",s=>{s.target===s.currentTarget&&(Kt=null,k())});function Ve(s,i){if(!s||i.length===0)return;const p=Tt(s),g=new Map;p.forEach(z=>{const G=pa(z.name)??z.name.toUpperCase();g.set(G,g.has(G)?null:z)}),!ia&&(Bt.push(...i.map(z=>{const G=pa(z.name),ce=G?g.get(G):void 0;return{id:crypto.randomUUID(),file:z,matchedFloorId:ce?.id??null,error:z.type&&!z.type.startsWith("image/")?"文件不是图片，请移除后选择楼层图":void 0}})),nt="",la=!0,k())}e.querySelector("[data-batch-upload-floors]")?.addEventListener("change",s=>{const i=s.currentTarget;Ve(i.dataset.batchUploadFloors??"",Array.from(i.files??[]))});const qe=e.querySelector("[data-batch-dropzone]");qe&&o.scope.canEditDeployment&&l.spatial&&(qe.addEventListener("dragover",s=>{s.preventDefault(),Ra||(Ra=!0,qe.style.borderColor="var(--pacom-accent-solid)",qe.style.background="var(--pacom-accent-soft)")}),qe.addEventListener("dragleave",()=>{Ra=!1,qe.style.borderColor="",qe.style.background=""}),qe.addEventListener("drop",s=>{s.preventDefault(),Ra=!1;const i=Array.from(s.dataTransfer?.files??[]);Ve(qe.dataset.batchDropzone??"",i)})),e.querySelectorAll("[data-batch-override-floor]").forEach(s=>{s.addEventListener("change",()=>{const i=Bt.find(p=>p.id===s.dataset.batchOverrideFloor);i&&(i.matchedFloorId=s.value||null,k())})}),e.querySelector("[data-cancel-batch-upload]")?.addEventListener("click",()=>{Bt=[],k()}),e.querySelectorAll("[data-remove-batch-file]").forEach(s=>{s.onclick=()=>{ia||(Bt=Bt.filter(i=>i.id!==s.dataset.removeBatchFile),k())}}),e.querySelector("[data-confirm-batch-upload]")?.addEventListener("click",async()=>{if(ia||!o.scope.canEditDeployment||!t.upsertFloor)return;const s=Tt(fe);if(!_o(Bt,s).ready){nt="请逐张选择不同的目标楼层，或移除不需要的文件。",k();return}const i=[...Bt];ia=!0,nt="",k();for(const p of i){const g=s.find(z=>z.id===p.matchedFloorId);try{if(!o.scope.allowedFloorIds.includes(g.id))throw new Error("当前账号无法更换该楼层图纸");const z=await ka(p.file,1800,.84);await t.upsertFloor({id:g.id,buildingId:g.buildingId,kind:g.kind,level:g.level,name:g.name,areaSqm:g.areaSqm,expectedPlanVersion:g.plan?.planVersion??0,planImageUrl:z}),Bt=Bt.filter(G=>G.id!==p.id),Pa.push(`${p.file.name} → ${g.name}`),rt?.floorId===g.id&&(rt=null)}catch(z){p.error=Et(z)}}ia=!1,Bt.length?nt="以下文件未导入。成功文件已单独记录，重试只处理剩余文件。":(Ke=`已导入 ${Pa.length} 张底图：${Pa.join("、")}。`,Re()),await ut(),la||ao()}),e.querySelectorAll("[data-apply-zone-tpl]").forEach(s=>{s.addEventListener("click",async()=>{const i=Vo.find(g=>g.key===s.dataset.applyZoneTpl),p=E.floors.find(g=>g.id===s.dataset.tplFloor);if(!(!i||!p))try{for(const g of i.items)await t.upsertZone?.({floorId:p.id,name:`${p.name} ${g.suffix}`,category:g.category});Ke=`已按「${i.label}」模板为 ${p.name} 创建 ${i.items.length} 个功能区。`,await ut()}catch(g){et(g),k()}})}),e.querySelector("[data-attach-doc]")?.addEventListener("change",async s=>{const i=s.currentTarget,p=i.dataset.attachDoc,g=i.files?.[0],z=E.floors.find(ce=>ce.id===p);if(!p||!g||!z||!t.attachFloorDoc)return;const G=g.size>=1024*1024?`${(g.size/(1024*1024)).toFixed(1)} MB`:`${Math.max(1,Math.round(g.size/1024))} KB`;try{if(!g.size||g.size>4*1024*1024)throw new Error("请选择非空且不超过 4 MB 的工程资料。");const ce=await Wo(g);await t.attachFloorDoc({floorId:p,name:g.name,category:tl(g.name),boundScope:`${z.name} ｜ 工程资料`,planVersion:z.plan?.planVersion,updatedAt:new Date().toISOString().slice(0,10),size:G,fileUrl:ce,mimeType:g.type||void 0}),Ke=`已为 ${z.name} 关联文档「${g.name}」。`,await ot(),k()}catch(ce){et(ce),k()}}),e.querySelectorAll("[data-doc-category]").forEach(s=>{s.addEventListener("change",async()=>{const i=s.dataset.docCategory;if(!(!i||!t.updateFloorDocCategory))try{await t.updateFloorDocCategory(i,s.value),Ke=`已更新资料分类为「${s.value}」。`,await ot(),k()}catch(p){et(p),k()}})}),e.querySelectorAll("[data-del-doc]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.delDoc,p=V.find(g=>g.id===i);!i||!p||(Re(),qt={title:`移除工程资料「${p.name}」`,body:"移除后将不再在此楼层的工程资料列表中显示，确认移除吗？",confirmLabel:"确认移除",danger:!0,action:{kind:"delete_doc",docId:i}},k())})}),e.querySelectorAll("[data-preview-doc]").forEach(s=>{s.addEventListener("click",async()=>{const i=V.find(g=>g.id===s.dataset.previewDoc);if(!i)return;let p=i.fileUrl;if(t.getFloorDocContent)try{if(p=(await t.getFloorDocContent(i.id)).fileUrl,!p||!/^data:[\w.+/-]*;base64,/i.test(p))throw new Error("附件内容不可用，请重新打开资料。");if(S!==i.floorId||!V.some(g=>g.id===i.id))return}catch(g){et(g),k();return}if(p&&(i.mimeType?.startsWith("image/")||/\.(png|jpe?g|webp|gif)$/i.test(i.name))){Kt={title:i.name,imageUrl:p},k();return}if(p){const g=document.createElement("a");g.href=p,g.download=i.name,g.target="_blank",g.rel="noopener noreferrer",g.click(),Ke=`已打开 / 下载工程附件「${i.name}」。`,k();return}Ke=`「${i.name}」（${i.category} ｜ ${i.size} ｜ 更新于 ${i.updatedAt}）为演示示例目录项，上传本地文件后可直接预览或下载。`,k()})}),e.querySelector("[data-add-zone]")?.addEventListener("submit",async s=>{s.preventDefault();const i=s.currentTarget.dataset.addZone,p=new FormData(s.currentTarget),g=String(p.get("zoneName")??"").trim(),z=String(p.get("zoneCat")??"office");if(g)try{await t.upsertZone?.({floorId:i,name:g,category:z}),Ke=`已添加功能区「${g}」。`,await ut()}catch(G){et(G),k()}}),e.querySelectorAll("[data-zone-list-draw]").forEach(s=>{s.addEventListener("click",()=>{const i=E.floors.find(g=>g.id===S),p=E.zones.find(g=>g.id===s.dataset.zoneListDraw&&g.floorId===S);!i||!p||!Bn(i).canWrite(p.id)||(u.open(i,p),k(),e.querySelector("[data-zone-name], [data-zone-reload]")?.focus())})}),e.querySelectorAll("[data-edit-zone]").forEach(s=>{s.addEventListener("click",()=>{X=s.dataset.editZone??null,k()})}),e.querySelector("[data-cancel-edit-zone]")?.addEventListener("click",()=>{X=null,k()}),e.querySelector("[data-save-edit-zone]")?.addEventListener("submit",async s=>{s.preventDefault();const i=s.currentTarget,p=new FormData(i),g=String(p.get("zName")??"").trim(),z=String(p.get("zCat")??"office");if(g)try{await t.upsertZone?.({id:i.dataset.saveEditZone,floorId:i.dataset.zoneFloor,name:g,category:z,expectedRevision:E.zones.find(G=>G.id===i.dataset.saveEditZone)?.revision??0}),X=null,Ke=`已更新功能区「${g}」。`,await ut()}catch(G){et(G),k()}}),e.querySelectorAll("[data-del-zone]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.delZone,p=E.zones.find(g=>g.id===i);p&&io(p)})}),e.querySelectorAll("[data-open-copy-zones]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.openCopyZones??null;Re(),_a=i,Gt=new Set,k()})}),e.querySelectorAll("[data-copy-preset]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.copyPreset,p=Tt(fe).filter(g=>g.id!==_a);i==="empty"?Gt=new Set(p.filter(g=>g.kind==="above"&&E.zones.filter(z=>z.floorId===g.id).length===0).map(g=>g.id)):i==="above"?Gt=new Set(p.filter(g=>g.kind==="above").map(g=>g.id)):Gt.clear(),k()})}),e.querySelectorAll("[data-copy-target-floor]").forEach(s=>{s.addEventListener("change",()=>{const i=s.dataset.copyTargetFloor;i&&(s.checked?Gt.add(i):Gt.delete(i),k())})}),e.querySelector("[data-confirm-copy-zones]")?.addEventListener("click",async s=>{const i=s.currentTarget.dataset.confirmCopyZones,p=Array.from(Gt);if(!(!i||p.length===0))try{const g=await t.copyZonesToFloors?.(i,p)??0;Re(),Gt.clear(),Ke=`已将当前层功能区复用至 ${p.length} 个目标楼层（共新增 ${g} 个功能区）。`,await ut()}catch(g){et(g),k()}}),e.querySelectorAll("[data-scrubber-floor]").forEach(s=>{s.addEventListener("click",async()=>{const i=s.dataset.scrubberFloor;i&&(_t(i),await ot(),k(),e.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0}))})}),e.querySelector("[data-compact-search]")?.addEventListener("click",()=>{at=!0,k(),e.querySelector("[data-dep-canvas-search]")?.focus()});const Be=e.querySelector("[data-dep-canvas-search]");Be?.addEventListener("focus",()=>{at||(at=!0,k(),e.querySelector("[data-dep-canvas-search]")?.focus())}),Be?.addEventListener("input",s=>{_e=s.currentTarget.value,at=!0,k();const i=e.querySelector("[data-dep-canvas-search]");i&&(i.focus(),i.setSelectionRange(_e.length,_e.length))}),e.querySelector("[data-toggle-hud-pool]")?.addEventListener("click",()=>{at=!at,k()}),e.querySelector("[data-close-hud-pool]")?.addEventListener("click",()=>{at=!1,k();const s=e.querySelector("[data-compact-search]");(s?.getClientRects().length?s:e.querySelector("[data-toggle-hud-pool]"))?.focus()}),e.querySelectorAll("[data-dev-filter]").forEach(s=>{s.addEventListener("click",()=>{St=s.dataset.devFilter??"all",k()})}),e.querySelectorAll("[data-brush]").forEach(s=>{s.addEventListener("click",()=>{je=s.dataset.brush??"device",k()})}),e.querySelectorAll("[data-dep-zoom]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.depZoom;i==="in"?Qe=Math.min(2.6,Number((Qe+.2).toFixed(2))):i==="out"?Qe=Math.max(.6,Number((Qe-.2).toFixed(2))):(Qe=1,Wt=0,Nt=0),un()})});const Ze=e.querySelector('[data-role="dep-stage"]');if(Ze&&!It){let s=!1,i=0,p=0,g=0,z=0;Ze.addEventListener("pointerdown",ce=>{ce.target?.closest("button, input, select, .pacom-hud-search-wrap, .dep-canvas-mode-pill, .dep-canvas-toast")||(s=!0,i=ce.clientX,p=ce.clientY,g=Wt,z=Nt,Ze.classList.add("is-panning"),Ze.setPointerCapture?.(ce.pointerId))}),Ze.addEventListener("pointermove",ce=>{s&&(Wt=g+(ce.clientX-i),Nt=z+(ce.clientY-p),un())});const G=()=>{s&&(s=!1,Ze.classList.remove("is-panning"))};Ze.addEventListener("pointerup",G),Ze.addEventListener("pointercancel",G),Ze.addEventListener("wheel",ce=>{ce.preventDefault();const Ye=ce.deltaY<0?.12:-.12;Qe=Math.max(.6,Math.min(2.6,Number((Qe+Ye).toFixed(2)))),un()},{passive:!1}),Ze.addEventListener("dblclick",ce=>{ce.target?.closest("button")||(Qe=1,Wt=0,Nt=0,un())})}e.querySelectorAll("[data-drag-pin]").forEach(s=>{s.addEventListener("pointerdown",i=>{if(i.button!==0||It||je!=="device"||!o.scope.canEditDeployment)return;const p=e.querySelector('[data-role="deploy-plan"]');if(!p)return;const g=s.dataset.dragPin,z=s.style.left,G=s.style.top,ce=i.clientX,Ye=i.clientY;let We=!1,tt=.5,lt=.5;const xt=zt=>{const ca=Math.hypot(zt.clientX-ce,zt.clientY-Ye);if(!We&&ca<5)return;We=!0,s.classList.add("is-dragging");const Ia=p.getBoundingClientRect();tt=Math.max(.02,Math.min(.98,(zt.clientX-Ia.left)/Ia.width)),lt=Math.max(.02,Math.min(.98,(zt.clientY-Ia.top)/Ia.height)),s.style.left=`${(tt*100).toFixed(2)}%`,s.style.top=`${(lt*100).toFixed(2)}%`},Vt=()=>{window.removeEventListener("pointermove",xt),window.removeEventListener("pointerup",mo),window.removeEventListener("pointercancel",uo),s.classList.remove("is-dragging")},uo=()=>{Vt(),s.style.left=z,s.style.top=G},mo=async()=>{if(Vt(),!We)return;W=!0,window.setTimeout(()=>{W=!1},120);const zt=j.find(ca=>ca.id===g);if(zt){if(zt.planPoint&&Math.abs(zt.planPoint.x-tt)<.001&&Math.abs(zt.planPoint.y-lt)<.001){s.style.left=z,s.style.top=G;return}try{const ca=E.floors.find(Ia=>Ia.id===S)?.plan?.planVersion??1;await t.updateDevicePlanPoint({deviceId:zt.id,floorId:S,planVersion:ca,x:tt,y:lt,expectedVersion:zt.version}),wt(`已拖拽微调「${zt.name}」坐标（硬件绑定与物理复核保持不变）。`),await ot(),k()}catch(ca){s.style.left=z,s.style.top=G,et(ca),k()}}};window.addEventListener("pointermove",xt),window.addEventListener("pointerup",mo),window.addEventListener("pointercancel",uo)})}),e.querySelector("[data-list-search]")?.addEventListener("input",s=>{q=s.currentTarget.value,k();const i=e.querySelector("[data-list-search]");i&&(i.focus(),i.setSelectionRange(q.length,q.length))}),e.querySelector("[data-list-filter]")?.addEventListener("change",s=>{C=s.currentTarget.value??"all",k()}),e.querySelector("[data-list-cat-filter]")?.addEventListener("change",s=>{H=s.currentTarget.value??"all",k()}),e.querySelector("[data-clear-list-filter]")?.addEventListener("click",()=>{q="",C="all",H="all",k()}),e.querySelectorAll("[data-refresh-dep]").forEach(s=>{s.addEventListener("click",async()=>{await ut(),e.querySelector("[data-refresh-dep]")?.focus({preventScroll:!0})})}),e.querySelector("[data-create-dev]")?.addEventListener("submit",async s=>{if(s.preventDefault(),!t.createDeploymentDevice)return;const i=new FormData(s.currentTarget),p=String(i.get("devName")??"").trim(),g=String(i.get("devPreset")??"sensor"),z=String(i.get("devZone")??"")||null,G=Wn.find(ce=>ce.key===g)??Wn[0];if(!(!p||!S))try{const ce=await t.createDeploymentDevice({projectId:ve,buildingId:fe,floorId:S,logicalZoneId:z,name:p,category:G.category,defaultProxy:G.defaultProxy,defaultRelay:G.defaultRelay});Re(),Ue=ce.id,it=!0,Ct="binding",Ft=!1;const Ye=!!E.floors.find(We=>We.id===S)?.plan;It=f==="device_marking"&&Ye,!Ye&&f==="device_marking"&&(at=!0),wt(It?`已新增「${p}」（待入网 ｜ 未标记），请点击平面图落点。`:`已新增「${p}」（待入网 ｜ 未标记，${G.hint}）。`),await ot(),Dt(j.find(We=>We.id===ce.id)),k()}catch(ce){nt=Et(ce),k()}}),e.querySelectorAll("[data-pick-dev]").forEach(s=>{s.addEventListener("click",i=>{if(i.stopPropagation(),W)return;Ue=s.dataset.pickDev??null,it=!0,Ct="binding",Ft=!1;const p=j.find(g=>g.id===Ue);Dt(p),k()})}),e.querySelectorAll("[data-open-dev-drawer]").forEach(s=>{s.addEventListener("click",i=>{if(i.target?.closest("button"))return;Ue=s.dataset.openDevDrawer??null,it=!0,Ct="binding",Ft=!1;const p=j.find(g=>g.id===Ue);Dt(p),k()})}),e.querySelectorAll("[data-open-dev-params]").forEach(s=>{s.addEventListener("click",i=>{i.stopPropagation(),zn="more",Ue=s.dataset.openDevParams??null,it=!0,Ct="params",Ft=!1;const p=j.find(g=>g.id===Ue);Dt(p),k()})}),e.querySelectorAll("[data-quick-verify-dev]").forEach(s=>{s.addEventListener("click",async i=>{i.stopPropagation();const p=j.find(g=>g.id===s.dataset.quickVerifyDev);if(!(!p||!p.hardwareBinding))try{await t.updateDeviceHardwareBinding({deviceId:p.id,gatewayId:p.hardwareBinding.gatewayId,protocol:p.hardwareBinding.protocol,networkAddress:p.hardwareBinding.networkAddress,portOrChannel:p.hardwareBinding.portOrChannel,modbusUnitId:p.hardwareBinding.modbusUnitId,physicalInstalled:!0,expectedVersion:p.version}),Ke=`已完成「${p.name}」现场物理安装一键复核。`,await ot(),Ue===p.id&&Dt(j.find(g=>g.id===p.id)),k()}catch(g){et(g),k()}})}),e.querySelectorAll("[data-toggle-edit-dev-meta]").forEach(s=>{s.addEventListener("click",()=>{Ft=!Ft,k()})}),e.querySelector("[data-save-dev-meta]")?.addEventListener("submit",async s=>{if(s.preventDefault(),!t.updateDeploymentDevice)return;const i=s.currentTarget,p=i.dataset.saveDevMeta,g=new FormData(i),z=String(g.get("editDevName")??"").trim(),G=String(g.get("editDevZone")??"")||null;if(z)try{await t.updateDeploymentDevice(p,{name:z,logicalZoneId:G}),Ft=!1,Ke=`已更新设备基础信息「${z}」。`,await ot(),k()}catch(ce){et(ce),k()}}),e.querySelector("[data-del-dev]")?.addEventListener("click",s=>{const i=s.currentTarget.dataset.delDev,p=j.find(g=>g.id===i);!i||!p||(Re(),qt={title:`删除设备「${p.name}」`,body:"将同步移除该设备的平面坐标、硬件绑定、关联灯点及分组成员引用，此操作不可撤销。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_device",deviceId:i}},k())}),e.querySelector("[data-open-plan-swap-review]")?.addEventListener("click",s=>{const i=s.currentTarget.dataset.openPlanSwapReview??S;Re(),cn=i,k()}),e.querySelector("[data-clear-plan-alert]")?.addEventListener("click",async s=>{const i=s.currentTarget.dataset.clearPlanAlert;if(!(!i||!t.clearPlanChangeAlert))try{const p=_[i];if(!p||i!==S)return;await t.clearPlanChangeAlert(i,{expectedPlanVersion:p.currentVersion,devices:j.filter(g=>g.floorId===i&&g.planPoint).map(g=>({deviceId:g.id,version:g.version})),lightMarkers:le.filter(g=>g.floorId===i).map(({id:g,x:z,y:G})=>({id:g,x:z,y:G}))}),await ot(),delete _[i],Re(),wt("已确认换图后的设备点位无误，请前往「交付验收」重新执行全层自检后方可冻结新版本。"),k()}catch(p){et(p),k()}}),e.querySelectorAll("[data-drawer-tab]").forEach(s=>{s.addEventListener("click",()=>{Ct=s.dataset.drawerTab??"binding",k()})}),e.querySelector("[data-close-sel]")?.addEventListener("click",po),e.querySelectorAll("[data-toggle-place]").forEach(s=>{s.addEventListener("click",()=>{f!=="device_marking"?(f="device_marking",It=!0):It=!It,k()})}),e.querySelectorAll("[data-binding-field]").forEach(s=>{const i=()=>{const p=j.find(z=>z.id===Ue);if(!p||((!ct||ct.deviceId!==p.id)&&Dt(p),!ct))return;const g=s.dataset.bindingField;if(g==="protocol"?ct.protocol=s.value:g==="gatewayId"?ct.gatewayId=s.value:g==="networkAddress"?ct.networkAddress=s.value:g==="portOrChannel"?ct.portOrChannel=s.value:g==="modbusUnitId"&&(ct.modbusUnitId=s.value),g==="protocol"){const z=e.querySelector("[data-modbus-unit]");z&&(z.hidden=!s.value.startsWith("modbus_"))}Pt.set(p.id,{draft:{...ct},version:Pt.get(p.id)?.version??p.version})};s.addEventListener("input",i),s.addEventListener("change",i)}),e.querySelector("[data-toggle-phys]")?.addEventListener("click",()=>{const s=j.find(i=>i.id===Ue);s&&((!ct||ct.deviceId!==s.id)&&Dt(s),ct&&(ct.physicalInstalled=!ct.physicalInstalled,Pt.set(s.id,{draft:{...ct},version:Pt.get(s.id)?.version??s.version})),k())}),e.querySelectorAll("[data-ping-dev]").forEach(s=>{s.addEventListener("click",i=>{i.stopPropagation();const p=j.find(g=>g.id===s.dataset.pingDev);p&&Sa("identify",p.id,[p.id],p.floorId)})}),e.querySelector("[data-add-light-marker]")?.addEventListener("click",async s=>{if(!t.addLightMarker)return;const i=s.currentTarget.dataset.addLightMarker,p=le.filter(g=>g.deviceId===i).length+1;try{await t.addLightMarker({deviceId:i,floorId:S,channel:`回路 ${p}`,label:`照明点位 ${p}`,x:Math.min(.86,.35+p*.1),y:.42}),je="light_marker",wt(`已新增「回路 ${p}」可视化灯点。`),await ot(),k()}catch(g){et(g),k()}}),e.querySelectorAll("[data-del-light-marker]").forEach(s=>{s.addEventListener("click",async()=>{if(!t.deleteLightMarker)return;const i=s.dataset.delLightMarker;if(i)try{await t.deleteLightMarker(i),await ot(),k()}catch(p){et(p),k()}})}),e.querySelectorAll("[data-toggle-mesh-role]").forEach(s=>{s.addEventListener("click",async()=>{if(!t.updateMeshRole)return;const i=s.dataset.meshDev,p=s.dataset.toggleMeshRole,g=Le[i]??{proxy:!1,relay:!1,meshUuid:Ho(S)};try{await t.updateMeshRole(i,S,{[p]:!g[p]}),rt?.floorId===S&&(rt=null),wt(`已更新节点 ${p.toUpperCase()} 状态，请前往「设备网络」重新同步边缘。`),await ot(),k()}catch(z){et(z),k()}})}),e.querySelector('[data-role="deploy-plan"]')?.addEventListener("click",async s=>{if(W)return;const i=j.find(G=>G.id===Ue),p=s.currentTarget.getBoundingClientRect(),g=Math.max(.02,Math.min(.98,(s.clientX-p.left)/p.width)),z=Math.max(.02,Math.min(.98,(s.clientY-p.top)/p.height));if(It&&i){try{const G=E.floors.find(ce=>ce.id===S)?.plan?.planVersion??1;await t.updateDevicePlanPoint({deviceId:i.id,floorId:S,planVersion:G,x:g,y:z,expectedVersion:i.version}),It=!1,wt(`已更新「${i.name}」图上坐标（硬件绑定与物理复核保持不变）。`),await ot(),k()}catch(G){et(G),k()}return}if(je==="light_marker"&&i?.category==="lighting"&&o.scope.canEditDeployment&&t.addLightMarker){const G=le.filter(ce=>ce.deviceId===i.id).length+1;try{await t.addLightMarker({deviceId:i.id,floorId:S,channel:`回路 ${G}`,label:`灯点 ${G}`,x:Number(g.toFixed(4)),y:Number(z.toFixed(4))}),wt(`已为「${i.name}」布置「回路 ${G}」可视化灯点。`),await ot(),k()}catch(ce){et(ce),k()}}}),e.querySelector("[data-discard-binding]")?.addEventListener("click",async()=>{const s=Ue;s&&(Pt.delete(s),await ot(),Dt(j.find(i=>i.id===s)),k(),e.querySelector('[data-binding-field="networkAddress"]')?.focus())}),e.querySelector('[data-role="binding-form"]')?.addEventListener("submit",async s=>{s.preventDefault();const i=j.find(ce=>ce.id===Ue);if(!i)return;const p=new FormData(s.currentTarget),g=String(p.get("gatewayId")??"").trim(),z=String(p.get("networkAddress")??"").trim(),G=String(p.get("portOrChannel")??"").trim();if(i.category!=="gateway"&&!g){jt="请先为本层登记并选择所属上游网关，再保存硬件绑定。",k();return}if(!z){jt="请填写设备网络地址或通信主题后再保存硬件绑定。",k();return}try{await t.updateDeviceHardwareBinding({deviceId:i.id,gatewayId:i.category==="gateway"?i.id:g,protocol:String(p.get("protocol")),networkAddress:z,portOrChannel:G,modbusUnitId:String(p.get("protocol")).startsWith("modbus_")&&p.get("modbusUnitId")?Number(p.get("modbusUnitId")):void 0,physicalInstalled:ct?.deviceId===i.id?ct.physicalInstalled:i.physicalInstalled,expectedVersion:Pt.get(i.id)?.version??i.version}),Pt.delete(i.id),jt="",rt?.floorId===S&&(rt=null),wt(`已保存「${i.name}」硬件绑定与物理复核状态。`),await ot(),Ue===i.id&&Dt(j.find(ce=>ce.id===i.id)),k()}catch(ce){et(ce),k()}}),e.querySelector("[data-save-dev-params]")?.addEventListener("submit",async s=>{if(s.preventDefault(),!t.saveDeviceParams)return;const i=s.currentTarget,p=i.dataset.saveDevParams,g=i.dataset.devCat??"sensor",z=new FormData(i),G=Ae.get(p)??{offDelayMin:15,restoreMin:30,luxOn:280,luxOff:450,coolMinC:22,heatMaxC:26,unoccupiedDelayMin:20,minCycleMin:5,heartbeatSec:30,offlineHoldMin:120,cacheFlushSec:60,pollSec:15,ctRatio:1,demandWindowMin:15},ce={...G};g==="hvac"?(ce.coolMinC=Number(z.get("coolMinC")??G.coolMinC??22),ce.heatMaxC=Number(z.get("heatMaxC")??G.heatMaxC??26),ce.unoccupiedDelayMin=Number(z.get("unoccupiedDelayMin")??G.unoccupiedDelayMin??20),ce.minCycleMin=Number(z.get("minCycleMin")??G.minCycleMin??5)):g==="gateway"?(ce.heartbeatSec=Number(z.get("heartbeatSec")??G.heartbeatSec??30),ce.offlineHoldMin=Number(z.get("offlineHoldMin")??G.offlineHoldMin??120),ce.cacheFlushSec=Number(z.get("cacheFlushSec")??G.cacheFlushSec??60)):g==="meter"?(ce.pollSec=Number(z.get("pollSec")??G.pollSec??15),ce.ctRatio=Number(z.get("ctRatio")??G.ctRatio??1),ce.demandWindowMin=Number(z.get("demandWindowMin")??G.demandWindowMin??15)):(ce.offDelayMin=Number(z.get("offDelayMin")??G.offDelayMin),ce.restoreMin=Number(z.get("restoreMin")??G.restoreMin),ce.luxOn=Number(z.get("luxOn")??G.luxOn),ce.luxOff=Number(z.get("luxOff")??G.luxOff));try{await t.saveDeviceParams(p,S,ce),rt?.floorId===S&&(rt=null),wt("已保存设备自治参数；原自检凭证已自动失效，请前往「设备网络」重新同步并复检后方可冻结。"),await ot(),k()}catch(Ye){et(Ye),k()}}),e.querySelector("[data-ftt-test]")?.addEventListener("click",()=>{const s=j.find(i=>i.id===Ue);s&&oo(s)}),e.querySelectorAll("[data-ftt-dev]").forEach(s=>{s.addEventListener("click",i=>{i.stopPropagation();const p=j.find(g=>g.id===s.dataset.fttDev);p&&oo(p)})}),e.querySelectorAll("[data-batch-ftt]").forEach(s=>{s.addEventListener("click",()=>void so(S))}),e.querySelectorAll("[data-floor-ftt]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.floorFtt;i&&so(i)})}),e.querySelector("[data-dismiss-ftt]")?.addEventListener("click",()=>{rt=null,k()}),e.querySelectorAll("[data-export-inv]").forEach(s=>{s.addEventListener("click",()=>ds())}),e.querySelector("[data-group-select-ls]")?.addEventListener("click",()=>{if(!$t)return;const s=j.filter(p=>oa(p)&&(p.category==="lighting"||p.category==="sensor")).map(p=>p.id),i=new Set([...$t.draftMemberIds,...s]);$t.draftMemberIds=Array.from(i),nt="",k()}),e.querySelector("[data-save-group]")?.addEventListener("submit",async s=>{if(s.preventDefault(),!t.upsertDeviceGroup)return;const i=s.currentTarget,p=i.dataset.saveGroup||void 0,g=new FormData(i),z=String(g.get("gName")??"").trim(),G=g.get("gTrack")??"mesh_auto",ce=String(g.get("gType")??"灯光联动组"),Ye=Array.from(new Set(g.getAll("gMemberIds").map(tt=>String(tt)).filter(Boolean)));if(!z)return;const We=Ye.map(tt=>j.find(lt=>lt.id===tt)).filter(tt=>!!(tt&&tt.category!=="gateway"));if(G==="mesh_auto"&&ce.includes("灯")&&!We.some(tt=>tt.category==="lighting")){nt="端侧灯光联动组至少需勾选 1 台照明执行设备（驱动器 / 开关面板），不可创建仅含网关或传感器的空壳组；可点击上方「一键勾选本层照明与传感」。",k();return}if(We.length===0){nt="请至少选择 1 台受控末端或传感器设备，不可创建空壳分组。",k();return}try{await t.upsertDeviceGroup({id:p,track:G,groupType:ce,name:z,floorId:S,includesAdapter:G==="mesh_auto",deviceIds:Ye}),Re(),wt(`${p?"已更新":"已新建"}${G==="mesh_auto"?"端侧蓝牙 Mesh 自治组":"云端业务分组"}「${z}」（${Ye.length} 台成员）。`),await ot(),k()}catch(tt){nt=Et(tt),k()}}),e.querySelectorAll("[data-del-group]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.delGroup,p=ke.find(g=>g.id===i);!i||!p||(Re(),qt={title:`删除设备分组「${p.name}」`,body:"删除分组不会移除成员设备，但会解除该群组的批量联动配置。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_group",groupId:i}},k())})}),e.querySelectorAll("[data-test-group]").forEach(s=>{s.addEventListener("click",()=>{const i=ke.find(g=>g.id===s.dataset.testGroup);if(!i)return;const p=j.filter(g=>i.deviceIds.includes(g.id)&&g.category!=="gateway");p.length&&Sa("group_test",i.id,p.map(g=>g.id),S)})}),e.querySelector("[data-run-mesh-check]")?.addEventListener("click",()=>cs()),e.querySelector("[data-clear-mesh-findings]")?.addEventListener("click",()=>{Me=[],k()}),e.querySelector("[data-sync-edge]")?.addEventListener("click",async()=>{if(!t.syncEdgeGateway||!S){et("当前未选中可同步的楼层或后端同步接口未就绪。"),k();return}const s=Ie.version,i=Ie.dirty;try{const p=await t.syncEdgeGateway(S);Ie=p,xe[S]=p,!i&&p.version===s?wt(`本层已是最新边缘基线 v${p.version}（无新增配置变更），已重新校验网关连通。`):(delete pe[S],rt?.floorId===S&&(rt=null),wt(`已将本层配置下发至边缘网关（基线 v${p.version}）；请前往「交付验收」执行新版本全层自检后方可冻结。`)),k()}catch(p){et(p,{label:"前往设备标记绑定网关 →",nav:"device_marking"}),k()}}),e.querySelectorAll("[data-topo-mode]").forEach(s=>{s.addEventListener("click",()=>{de=s.dataset.topoMode??"mesh",k()})}),e.querySelectorAll("[data-inventory-view]").forEach(s=>{s.onclick=()=>{U=s.dataset.inventoryView==="topology"?"topology":"list",k(),e.querySelector(`[data-inventory-view="${U}"]`)?.focus()}});const kt=e.querySelector("[data-group-search]");kt?.addEventListener("input",()=>{se=kt.value,k(),e.querySelector("[data-group-search]")?.focus()}),e.querySelectorAll("[data-select-group]").forEach(s=>{s.onclick=()=>{P=s.dataset.selectGroup??null,k(),e.querySelector(`[data-select-group="${CSS.escape(P??"")}"]`)?.focus()}}),e.querySelectorAll("[data-view-binding]").forEach(s=>{s.onclick=()=>{zn="binding",Ue=s.dataset.viewBinding??null,it=!0,Ct="binding",Dt(j.find(i=>i.id===Ue)),k()}});async function st(s,i){const p=[...ne.values()].flat().find(G=>G.id===s);if(!p||!o.scope.allowedFloorIds.includes(p.floorId))return;const g=A,z=f;f=i,_t(p.floorId),await ot(),!(S!==p.floorId||!j.some(G=>G.id===s))&&(Ue=s,it=!0,Ct="binding",vt={nav:z,label:Va[z].title,scope:g,deviceId:s},Dt(p),k(),e.querySelector('[data-drawer-tab="binding"]')?.focus({preventScroll:!0}))}e.querySelectorAll("[data-open-scoped-device]").forEach(s=>{s.onclick=()=>{st(s.dataset.openScopedDevice,"device_list")}}),e.querySelectorAll("[data-topo-jump]").forEach(s=>{s.addEventListener("click",()=>{if(A.level!=="floor"){st(s.dataset.topoJump,"device_marking");return}Ue=s.dataset.topoJump??null,it=!0,Ct="binding",Ft=!1,vt={nav:f,label:Va[f].title},f="device_marking";const i=j.find(p=>p.id===Ue);Dt(i),k()})}),e.querySelector("[data-inspect-connection]")?.addEventListener("click",s=>{Ge=s.currentTarget.dataset.inspectConnection??null,Ce="all",me="",k(),Ge&&e.querySelector(`[data-select-topo-conn="${CSS.escape(Ge)}"],[data-expand-conn="${CSS.escape(Ge)}"]`)?.focus()}),e.querySelector("[data-toggle-conn-more]")?.addEventListener("click",s=>{s.stopPropagation(),pt=!pt,Fe=null,k()}),e.querySelectorAll("[data-toggle-conn-row-menu]").forEach(s=>{s.addEventListener("click",i=>{i.stopPropagation();const p=s.dataset.toggleConnRowMenu??null;Fe=Fe===p?null:p,pt=!1,k()})}),e.querySelectorAll("[data-select-topo-conn]").forEach(s=>{s.addEventListener("click",()=>{Ge=s.dataset.selectTopoConn??null,k()})}),e.querySelectorAll("[data-conn-jump-dev]").forEach(s=>{s.addEventListener("click",async()=>{const i=s.dataset.connJumpDev??null,p=s.dataset.connJumpFloor??"",g=A;p&&_t(p),Ue=i,it=!0,Ct="binding",vt={nav:"connections",label:"系统接入",scope:g},f="device_list",await ot(),Dt(j.find(z=>z.id===i)),k()})}),e.querySelector("[data-req-restart-edge]")?.addEventListener("click",()=>{pt=!1,Re(),qt={title:"确认重启边缘服务",body:"重启将导致当前项目边缘网关通信短暂中断约 5 秒，正在进行的实时采集将自动重连。确认执行重启吗？",confirmLabel:"确认重启",danger:!0,action:{kind:"restart_edge",projectId:ve}},k()}),e.querySelectorAll("[data-conn-view]").forEach(s=>{s.addEventListener("click",()=>{De=s.dataset.connView??"list",k()})}),e.querySelector("[data-conn-search]")?.addEventListener("input",s=>{me=s.currentTarget.value,k();const i=e.querySelector("[data-conn-search]");i&&(i.focus(),i.setSelectionRange(me.length,me.length))}),e.querySelector("[data-conn-status-filter]")?.addEventListener("change",s=>{Ce=s.currentTarget.value??"all",k()}),e.querySelector("[data-conn-project]")?.addEventListener("change",s=>{const i=s.currentTarget.value,p=e.querySelector("[data-save-conn]"),g=new FormData(p);ya={projectId:i,buildingId:"",floorId:"",name:String(g.get("cName")??""),protocol:String(g.get("cProto")??"bacnet_ip"),endpoint:String(g.get("cEndpoint")??"")},k(),e.querySelector("[data-conn-project]")?.focus()}),e.querySelector("[data-conn-bld-select]")?.addEventListener("change",s=>{const i=s.currentTarget.value,p=e.querySelector('[data-save-conn] select[name="cFloor"]');if(!p)return;if(!i){p.disabled=!0,p.innerHTML='<option value="">全项目不限楼层</option>';return}p.disabled=!1;const g=Tt(i);p.innerHTML=`<option value="">整栋 / 不限楼层</option>${g.map(z=>`<option value="${a(z.id)}">${a(z.name)}</option>`).join("")}`}),e.querySelector("[data-save-conn]")?.addEventListener("submit",async s=>{if(s.preventDefault(),!t.upsertConnection)return;const i=s.currentTarget,p=i.dataset.saveConn||void 0,g=new FormData(i),z=String(g.get("cName")??"").trim(),G=String(g.get("cProto")??"bacnet_ip"),ce=String(g.get("cEndpoint")??"").trim(),Ye=String(g.get("cBuilding")??"").trim(),We=String(g.get("cFloor")??"").trim(),tt=Y.find(lt=>lt.id===p)?.projectId??String(g.get("cProject")??ya?.projectId??"");if(ya={projectId:tt,name:z,buildingId:Ye,floorId:We,protocol:G,endpoint:ce},!z||!ce||!E.projects.some(lt=>lt.id===tt)||Ye&&!E.buildings.some(lt=>lt.id===Ye&&lt.projectId===tt)||We&&!E.floors.some(lt=>lt.id===We&&lt.buildingId===Ye)){nt="请选择有效的项目和服务范围。",k();return}try{const lt=await t.upsertConnection({id:p,projectId:tt,buildingId:Ye,floorId:We,name:z,protocol:G,endpoint:ce});Re(),jt="",Ke=p?`已更新接入通道「${z}」（${ce}）。`:`已接入「${z}」（${ce}），当前关联 ${lt.collectedPoints} 原始采集点。`,await xa(),k()}catch(lt){nt=Et(lt),k(),e.querySelector('[data-save-conn] input[name="cEndpoint"]')?.focus()}}),e.querySelectorAll("[data-del-conn]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.delConn,p=Y.find(g=>g.id===i);!i||!p||(Re(),Fe=null,qt={title:`删除接入通道「${p.name}」`,body:`删除后将停止对端点 ${p.endpoint} 的数据采集与控制下发，此操作不可撤销。确认删除吗？`,confirmLabel:"确认删除",danger:!0,action:{kind:"delete_connection",connectionId:i}},k())})}),e.querySelectorAll("[data-expand-conn]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.expandConn??null;Ge=Ge===i?null:i,k()})}),e.querySelectorAll("[data-ping-conn]").forEach(s=>{s.addEventListener("click",()=>{const i=Y.find(p=>p.id===s.dataset.pingConn);i&&Sa("connection_probe",i.id,[],i.floorId||void 0)})}),e.querySelectorAll("[data-copy-endpoint]").forEach(s=>{s.addEventListener("click",async()=>{const i=s.dataset.endpointVal??"",p=s.dataset.copyEndpoint??null;Fe=null;try{await navigator.clipboard.writeText(i),Mt=p,Ke=`已复制接入端点：${i}`,k(),window.setTimeout(()=>{Mt=null,k()},1600)}catch{}})}),e.querySelectorAll("[data-acc-filter]").forEach(s=>{s.addEventListener("click",()=>{Zt=s.dataset.accFilter??"all",k()})}),e.querySelectorAll("[data-toggle-defer-floor]").forEach(s=>{s.addEventListener("click",async()=>{const i=s.dataset.toggleDeferFloor,p=s.dataset.deferNext==="1";if(!(!i||!t.toggleFloorDeferred))try{const g=await t.toggleFloorDeferred(i,p);Se=new Set(g);const z=E.floors.find(G=>G.id===i)?.name??i;Ke=p?`已将「${z}」标为本期不纳入（预留），不再计入缺项与同步分母。`:`已将「${z}」恢复纳入本期交付范围。`,k()}catch(g){et(g),k()}})}),e.querySelectorAll("[data-open-snapshot]").forEach(s=>{s.addEventListener("click",async()=>{const i=s.dataset.openSnapshot,p=Q.find(z=>z.id===i);if(!i||!p)return;Re();const g=t.getDeliverySnapshotMeta?await t.getDeliverySnapshotMeta(i).catch(()=>null):null;if(g)At={batch:p,meta:g};else{const z=E.floors.find(G=>G.id===p.floorId)?.name??p.floorId;At={batch:p,meta:{batchId:p.id,floorId:p.floorId,floorName:z,snapshotSource:"legacy_missing",planVersion:0,edgeSyncVersion:0,configSignature:"",fttPassedAt:null,devices:[]}}}k()})}),e.querySelector("[data-sign-off-delivery]")?.addEventListener("submit",async s=>{if(s.preventDefault(),!t.signOffDeliveryBatch||!o.scope.canReceiveDelivery)return;const i=s.currentTarget,p=i.dataset.signOffDelivery,g=new FormData(i),z=String(g.get("signRecipient")??"").trim(),G=String(g.get("signNote")??"").trim();if(!z){nt="请填写接收方签收人姓名与部门后再确认签收。",k();return}try{const ce=At?.meta;if(!ce||ce.batchId!==p||!ce.configSignature||!At||!Ma(Ut(),At.batch,ce).canSignOff)throw new Error("签收证据或授权已变化，请重新核对当前基线");const Ye=await t.signOffDeliveryBatch(p,z,G,ce.configSignature);await Ot();const We=t.getDeliverySnapshotMeta?await t.getDeliverySnapshotMeta(p).catch(()=>null):null;We&&(At={batch:Ye,meta:We}),nt="",wt(`交付基线 ${Ye.versionTag} 已由「${z}」正式签收交付（状态：已交付）。`),k()}catch(ce){nt=Et(ce),k()}}),e.querySelector("[data-open-reject-form]")?.addEventListener("click",()=>{$a=!$a,nt="",k(),$a&&e.querySelector("[data-reject-reason-input]")?.focus()}),e.querySelector("[data-cancel-reject-form]")?.addEventListener("click",()=>{$a=!1,Na="",nt="",k()}),e.querySelector("[data-reject-reason-input]")?.addEventListener("input",s=>{Na=s.currentTarget.value}),e.querySelector("[data-confirm-reject-delivery]")?.addEventListener("submit",async s=>{if(s.preventDefault(),!t.rejectDeliveryBatch||!o.scope.canReceiveDelivery)return;const i=s.currentTarget,p=i.dataset.confirmRejectDelivery,g=String(new FormData(i).get("rejectReason")??"").trim();if(Na=g,!g){nt="请填写具体退回整改原因后再确认退回。",k(),e.querySelector("[data-reject-reason-input]")?.focus();return}try{if(!At||At.batch.id!==p)throw new Error("交付批次状态已变化，请重新打开快照后再退回");const z=await t.rejectDeliveryBatch(p,g);await Ot(),Re(),wt(`基线 ${z.versionTag} 已退回整改（原因：${g}）。`),k()}catch(z){nt=Et(z),k()}}),e.querySelector("[data-export-snapshot]")?.addEventListener("click",()=>{At&&us(At.batch,At.meta)}),e.querySelectorAll("[data-progress-view]").forEach(s=>s.onclick=()=>{yt=s.dataset.progressView==="history"?"history":"checks",k(),e.querySelector(`[data-progress-view="${yt}"]`)?.focus({preventScroll:!0})}),e.querySelectorAll("[data-matrix-nav]").forEach(s=>{s.addEventListener("click",async()=>{const i=s.dataset.matrixFloor,p=s.dataset.matrixNav??"device_marking",g=s.dataset.matrixOffline==="1",z=A;f=p,i&&_t(i),vt={nav:"acceptance",label:"配置进度",scope:z,deviceId:s.dataset.matrixDevice,floorId:i},Ue=s.dataset.matrixDevice||null,it=!!Ue,Ue&&(Ct="binding"),p==="project_config"&&(L=i?"floor":"overview"),p==="device_list"&&g&&(C="offline"),await ot(),k()})}),e.querySelector("[data-submit-stage-snapshot]")?.addEventListener("click",async s=>{if(!t.saveDeliveryStageSnapshot)return;const i=s.currentTarget.dataset.submitStageSnapshot||rn;if(!i)return;const p=e.querySelector("[data-confirm-freeze]"),g=p?String(new FormData(p).get("freezeNote")??"").trim():"";try{const z=await t.saveDeliveryStageSnapshot(i,g||"阶段性施工留档");Re(),jt="",Ke=`已保存阶段留档 ${z.versionTag}（已核验 ${z.verifiedCount}/${z.deviceCount} 台，状态：阶段留档）。`,await Ot(),await ot(),k()}catch(z){nt=Et(z),k()}}),e.querySelector("[data-confirm-freeze]")?.addEventListener("submit",async s=>{s.preventDefault();const i=s.currentTarget,p=i.dataset.confirmFreeze||rn||S;if(!p)return;const g=new FormData(i),z=String(g.get("freezeNote")??"").trim();try{const G=F[p];if(!G||!Aa(Ut(),p).readyForFormalFreeze)throw new Error("当前范围或门控已变化，请重新核对");const ce=await t.freezeDeliveryBatch(p,z||"全层自检通过，正式交付冻结",G);Re(),wt(`已生成正式交付冻结基线 ${ce.versionTag}（核验 ${ce.verifiedCount}/${ce.deviceCount}），可在下方记录中执行「去签收」。`),await Ot(),await ot(),k()}catch(G){nt=Et(G),k()}})}return await ut(),He&&(jt="该楼层不存在或当前账户无法访问。请从项目配置选择可访问的楼宇。",k()),()=>{Ne+=1,dn+=1,Cn+=1,document.removeEventListener("keydown",qn),document.removeEventListener("click",pn),mn?.(),d.destroy()}}function Ll(e){const t=e.match(/\b((?:FCU|VAV|AHU|PAU|GW|AP|SW|DM)-\d+)\b/i);if(t?.[1])return t[1].toUpperCase();const n=e.replace(/^[A-Z]?\d+F\s*|[A-Z]?RF\s*|[A-Z]?B\d+\s*/i,"").trim()||e.trim();return n.length>8?`${n.slice(0,7)}…`:n}function Lo(e){const t=Ll(e.name);if(e.connectivity==="offline")return`${t} 离线`;if(e.category==="lighting"){const n=Number(e.telemetry.dimming?.value??0);return n>0?`${t} ${n}%`:`${t} 关`}return e.category==="hvac"?`${t} ${e.telemetry.setpoint?.value??24}°C`:e.category==="sensor"&&e.telemetry.temp?.value!==void 0?`${t} ${e.telemetry.temp.value}°C`:t}const Fo={gateway:"网关",lighting:"照明",hvac:"暖通空调",sensor:"环境传感",meter:"计量表"},Fl={queued:{text:"已排队",badge:"pacom-badge--neutral"},dispatched:{text:"已下发网关",badge:"pacom-badge--accent"},verified_success:{text:"回读已确认",badge:"pacom-badge--online"},timeout:{text:"回读超时",badge:"pacom-badge--critical"},rejected:{text:"设备拒绝",badge:"pacom-badge--warning"},failed:{text:"执行失败",badge:"pacom-badge--critical"}},Ml=oe("chevron-down",12);function ie(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function Mo(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面"))return 999;const n=t.match(/(-?\d+)/);if(!n)return 0;const o=Number(n[1]);return t.startsWith("B")?-Math.abs(o):o}async function Al(e,t,n){const o=Ht(await t.getSpatialTree(),n.scope),l=n.scope.canControlDevices,d=n.scope.canManageAlarms,r=n.scope.allowedZoneIds?.length?n.scope.allowedZoneIds:null,u=U=>n.scope.allowedFloorIds.includes(U),m=o.floors.filter(U=>u(U.id)),h=r||o.projects.length<=1&&o.buildings.length<=1&&m.length<=1?"floors-only":o.projects.length>1?"multi-project":o.buildings.length>1?"single-project-multi-building":"single-building",b=h==="multi-project",v=h==="multi-project"||h==="single-project-multi-building",w=h!=="floors-only",f=h==="floors-only"&&m.length<=1;let L=qa(),A="devices",$=!1,c=!1,K="",ee="",E="all",j="all";const ne=new URLSearchParams(window.location.hash.split("?")[1]??""),ue=m.find(U=>U.id===ne.get("floor")),Ee=o.buildings.find(U=>U.id===ue?.buildingId);ue&&Ee&&(L={level:"floor",projectId:Ee.projectId,buildingId:Ee.id,floorId:ue.id});const le=ne.get("device"),Le=ne.get("zone");let ye=le,Ie=!!le,xe="control",Ae="",ke=!1,V="today",Y="devices";const Q=t.mode==="demo",T=new Set,F=new Set;let _=[],pe=[],Se=[],Oe=[],Ne=null,W=null,J=null,B=null,R=[],O=0,re=1,ze=0,Je=0,He=null,ve=!1;function fe(U,se){const P=na(U);return P.status==="forbidden"?`当前账号无权查看${se}（403）`:`${se}加载失败：${P.detail}`}function S(U,se){if(se<=1)return{left:50,top:48};if(se===2)return U===0?{left:56,top:44}:{left:34,top:60};const P=Math.min(3,Math.ceil(Math.sqrt(se))),q=Math.ceil(se/P),C=U%P,H=Math.floor(U/P),de=P===1?50:20+60/(P-1)*C,Me=q===1?48:24+52/(q-1)*H;return{left:Math.round(de),top:Math.round(Me)}}function ae(){return o.zones.filter(U=>!(L.level==="floor"&&U.floorId!==L.floorId||r&&!r.includes(U.id)))}function x(U){return[...o.floors.filter(P=>P.buildingId!==U?!1:h==="floors-only"?n.scope.allowedFloorIds.includes(P.id):!0)].sort((P,q)=>Mo(q.name)-Mo(P.name))}function I(U){const se=x(U),P=se.filter(H=>H.kind==="above"),q=P.find(H=>!!H.plan),C=P.find(H=>H.level===1)??P[P.length-1];return q??C??se.find(H=>!!H.plan)??se[0]??null}function N(U){if(U.level==="floor")return m.filter(se=>se.id===U.floorId);if(U.level==="building")return x(U.buildingId).filter(se=>u(se.id));if(U.level==="project"){const se=new Set(o.buildings.filter(P=>P.projectId===U.projectId).map(P=>P.id));return m.filter(P=>se.has(P.buildingId))}return m}function te(U){if(U.level==="all-projects")return"全部项目";const se=o.projects.find(C=>C.id===U.projectId);if(U.level==="project")return se?.name??"当前项目";const P=o.buildings.find(C=>C.id===U.buildingId);if(U.level==="building")return[se?.name,P?.name].filter(Boolean).join(" ")||"当前楼宇";const q=o.floors.find(C=>C.id===U.floorId);return[se?.name,P?.name,q?.name].filter(Boolean).join(" ")||"当前楼层"}function y(U){const se=new Set(x(U).map(P=>P.id));return pe.some(P=>se.has(P.floorId)&&P.status==="active")}function Z(U){return pe.some(se=>se.floorId===U&&se.status==="active")}function $e(U){const se=o.projects[0];if(!se)return{level:"all-projects"};let P=U;if(P.level==="floor"){const q=P.floorId,C=o.floors.find(de=>de.id===q&&u(de.id)),H=C?o.buildings.find(de=>de.id===C.buildingId):null;C&&H?P={level:"floor",projectId:H.projectId,buildingId:H.id,floorId:C.id}:P={level:"all-projects"}}else if(P.level==="building"){const q=P.buildingId,C=o.buildings.find(H=>H.id===q);C?P={level:"building",projectId:C.projectId,buildingId:C.id}:P={level:"all-projects"}}else if(P.level==="project"){const q=P.projectId;o.projects.find(H=>H.id===q)||(P={level:"all-projects"})}if(P.level==="all-projects"&&!b&&(P={level:"project",projectId:se.id}),P.level==="project"&&!v){const q=P.projectId,C=o.buildings.find(H=>H.projectId===q)??o.buildings[0];C&&(P={level:"building",projectId:C.projectId,buildingId:C.id})}if(P.level==="building"&&!w){const q=I(P.buildingId)??m[0];q&&(P={level:"floor",projectId:o.buildings.find(H=>H.id===q.buildingId)?.projectId??P.projectId,buildingId:q.buildingId,floorId:q.id})}return P}async function ge(U,se=!1){const P=++O;if(o.projects.length===0){L={level:"all-projects"},Ya(L),_=[],pe=[],Se=[],Oe=[],W=null,J=null,B=null,R=[],Qe();return}const q=$e(U);if(L=q,Ya(q),W=null,J=null,B=null,R=[],Oe=[],Ae="",j=se&&Le?Le:"all",ke=!1,c=!1,$=!1,F.clear(),re=1,ze=0,Je=0,He&&(He(),He=null),L.level==="floor"){const C=L.floorId,[H,de,Me,De]=await Promise.allSettled([t.getFloorDevices(C),t.listAlarms(C),t.listWorkOrders(C),t.listFloorDocs?t.listFloorDocs(C):Promise.resolve([])]);if(P!==O||L.level!=="floor"||L.floorId!==C)return;H.status==="fulfilled"?_=Rn(H.value,C,n.scope):(_=[],ye=null,Ie=!1,W=fe(H.reason,"该楼层设备")),de.status==="fulfilled"?pe=de.value.filter(me=>me.floorId===C):(pe=[],J=fe(de.reason,"该楼层告警")),Me.status==="fulfilled"?Se=Me.value.filter(me=>me.floorId===C):(Se=[],B=fe(Me.reason,"该楼层工单")),Oe=De.status==="fulfilled"?De.value:[],W||(_.some(me=>me.id===ye)?se&&le&&(Ie=!0):(ye=_[1]?.id??_[0]?.id??null,Ie=!1),He=t.subscribeFloorEvents(C,async me=>{if(!(ve||P!==O||L.level!=="floor"||L.floorId!==C)){if(me.type==="control.receipt.updated"&&Ne?.batchId===me.batchId){const Ce=await t.getControlBatch(me.batchId);if(ve||P!==O||L.level!=="floor"||L.floorId!==C)return;Ne=Ce}if(me.type==="telemetry.updated"||me.type==="device.connectivity"){const Ce=await t.getFloorDevices(C);if(ve||P!==O||L.level!=="floor"||L.floorId!==C)return;_=Rn(Ce,C,n.scope)}if(me.type==="alarm.changed"){const Ce=await t.listAlarms(C);if(ve||P!==O||L.level!=="floor"||L.floorId!==C)return;pe=Ce.filter(Ge=>Ge.floorId===C)}_e()}}))}else{Ie=!1;const C=N(L);if(C.length===0)_=[],pe=[],Se=[];else{const H=[],de=[],Me=[],De=[];for(let me=0;me<C.length;me+=4){const Ce=await Promise.all(C.slice(me,me+4).map(async Ge=>{const[Fe,Mt,pt]=await Promise.allSettled([t.getFloorDevices(Ge.id),t.listAlarms(Ge.id),t.listWorkOrders(Ge.id)]);return{fl:Ge,dRes:Fe,aRes:Mt,wRes:pt}}));if(P!==O)return;for(const{fl:Ge,dRes:Fe,aRes:Mt,wRes:pt}of Ce){const Zt=[o.buildings.find(rt=>rt.id===Ge.buildingId)?.name??"",Ge.name].filter(Boolean).join(" ")||Ge.id;Fe.status==="fulfilled"?H.push(...Rn(Fe.value,Ge.id,n.scope)):De.push(`${Zt} 设备：${fe(Fe.reason,"设备")}`),Mt.status==="fulfilled"?de.push(...Mt.value.filter(rt=>rt.floorId===Ge.id)):De.push(`${Zt} 告警：${fe(Mt.reason,"告警")}`),pt.status==="fulfilled"?Me.push(...pt.value.filter(rt=>rt.floorId===Ge.id)):De.push(`${Zt} 工单：${fe(pt.reason,"工单")}`)}}if(P!==O)return;_=H,pe=de,Se=Me,R=De}}Qe()}function be(U){return U?o.zones.find(se=>se.id===U)?.name??U:"未分配逻辑区"}function X(){const U=ee.trim().toLowerCase();return _.filter(se=>j!=="all"&&se.logicalZoneId!==j||E!=="all"&&se.category!==E?!1:U?se.name.toLowerCase().includes(U)||se.id.toLowerCase().includes(U)||be(se.logicalZoneId).toLowerCase().includes(U):!0)}async function je(U,se,P){!U.length||L.level!=="floor"||!l||(U.forEach(q=>T.add(q)),Ne=await t.dispatchControlBatch({floorId:L.floorId,idempotencyKey:`idem-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,targets:U.map(q=>({deviceId:q,command:se,targetValue:P}))}),_e())}function _e(){const U=document.activeElement,se=U?.dataset?.role,P=U&&"selectionStart"in U?U.selectionStart:null,q=U&&"selectionEnd"in U?U.selectionEnd:null,C=e.querySelector(".pacom-list")?.scrollTop??0;Qe();const H=e.querySelector(".pacom-list");if(H&&(H.scrollTop=C),se==="search"||se==="space-search"){const de=e.querySelector(`[data-role="${se}"]`);de&&(de.focus(),P!==null&&q!==null&&de.setSelectionRange(P,q))}}function dt(){const U=e.querySelector('[data-role="canvas-viewport"]');U&&(U.style.transform=`translate(${ze}px, ${Je}px) scale(${re})`);const se=e.querySelector('[data-role="zoom-label"]');se&&(se.textContent=`${Math.round(re*100)}%`)}function St(U){if(U==="all")return{level:"all-projects"};const se=U.split(":");return se[0]==="project"&&se[1]?{level:"project",projectId:se[1]}:se[0]==="building"&&se[1]&&se[2]?{level:"building",projectId:se[1],buildingId:se[2]}:se[0]==="floor"&&se[1]&&se[2]&&se[3]?{level:"floor",projectId:se[1],buildingId:se[2],floorId:se[3]}:{level:"all-projects"}}function at(U){const se=L;if(se.level==="all-projects"){const P=ee.trim().toLowerCase(),q=o.projects.filter(C=>!P||C.name.toLowerCase().includes(P));return`
        <div class="pacom-hud-sheet-head">
          <strong style="font-size:13px; font-weight:500;">授权园区（${q.length}）</strong>
          <button type="button" class="pacom-drawer-close" data-close-hud="1" aria-label="收起列表">${oe("x",14)}</button>
        </div>
        <div class="pacom-list" style="gap:6px; padding:8px;">
          ${q.map(C=>{const H=o.buildings.filter(de=>de.projectId===C.id).length;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left;" data-nav-scope="project:${ie(C.id)}">
                  <div>
                    <div class="pacom-row-title">${ie(C.name)}</div>
                    <div class="pacom-row-sub">${ie(C.city??"")} ｜ ${H} 栋楼宇</div>
                  </div>
                  <span class="pacom-badge pacom-badge--accent">进入 →</span>
                </button>`}).join("")}
        </div>
      `}if(se.level==="project"){const P=ee.trim().toLowerCase(),q=o.buildings.filter(C=>C.projectId===se.projectId&&(!P||C.name.toLowerCase().includes(P)));return`
        <div class="pacom-hud-sheet-head">
          <strong style="font-size:13px; font-weight:500;">园区楼宇（${q.length}）</strong>
          <button type="button" class="pacom-drawer-close" data-close-hud="1" aria-label="收起列表">${oe("x",14)}</button>
        </div>
        <div class="pacom-list" style="gap:4px; padding:8px;">
          ${q.map(C=>{const H=new Set(x(C.id).map(Ce=>Ce.id)),de=_.filter(Ce=>H.has(Ce.floorId)),Me=de.filter(Ce=>Ce.connectivity==="online").length,De=y(C.id),me=de.length?Math.round(Me/de.length*100):null;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left;" data-nav-scope="building:${ie(C.projectId)}:${ie(C.id)}">
                  <div style="display:flex; align-items:center; gap:8px; min-width:0;">
                    <span class="pacom-dot ${De?"pacom-dot--warning":de.length>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <div>
                      <div class="pacom-row-title">${ie(C.name)}</div>
                      <div class="pacom-row-sub">地上 ${C.aboveFloors} 层 ｜ ${C.areaSqm??"-"} m²</div>
                    </div>
                  </div>
                  <span class="pacom-badge ${me!==null?"pacom-badge--accent":"pacom-badge--neutral"}">${me!==null?`在线 ${me}%`:"暂无设备"}</span>
                </button>`}).join("")}
        </div>
      `}if(se.level==="building"){const P=ee.trim().toLowerCase(),q=x(se.buildingId).filter(H=>!P||H.name.toLowerCase().includes(P)),C=o.buildings.find(H=>H.id===se.buildingId);return`
        <div class="pacom-hud-sheet-head">
          <strong style="font-size:13px; font-weight:500;">${ie(C?.name??"楼宇")} 楼层导览（${q.length}）</strong>
          <button type="button" class="pacom-drawer-close" data-close-hud="1" aria-label="收起列表">${oe("x",14)}</button>
        </div>
        <div class="pacom-list" style="gap:4px; padding:8px;">
          ${q.map(H=>{const de=u(H.id),Me=pe.filter(De=>De.floorId===H.id&&De.status==="active").length;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left; ${de?"":"opacity:0.6;"}" data-nav-scope="floor:${ie(se.projectId)}:${ie(se.buildingId)}:${ie(H.id)}">
                  <div style="display:flex; align-items:center; gap:8px;">
                    <span class="pacom-dot ${Me>0?"pacom-dot--warning":H.plan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <div>
                      <div class="pacom-row-title">${ie(C?.name??"")} ${ie(H.name)}</div>
                      <div class="pacom-row-sub">${H.plan?"2D 平面控图就绪":"暂未上传平面图"}${Me>0?` ｜ ${Me} 告警`:""}</div>
                    </div>
                  </div>
                  <span class="pacom-badge ${de&&H.plan?"pacom-badge--online":"pacom-badge--neutral"}">${de?H.plan?"进入 →":"待部署":"未授权"}</span>
                </button>`}).join("")}
        </div>
      `}if(A==="devices"){const P=X(),q=ae(),C=Array.from(F);return`
        <div class="pacom-pane-toolbar" style="padding:10px 12px; gap:8px;">
          ${r?`<div class="pacom-info-banner">我的区域视图：仅显示获授权的 ${r.length} 个功能区及设备。</div>`:""}
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
            <select class="pacom-select" style="height:28px; font-size:12px;" name="deviceCategory" data-role="category" aria-label="按设备类型筛选">
              <option value="all" ${E==="all"?"selected":""}>全部类型</option>
              <option value="lighting" ${E==="lighting"?"selected":""}>照明</option>
              <option value="hvac" ${E==="hvac"?"selected":""}>暖通空调</option>
              <option value="sensor" ${E==="sensor"?"selected":""}>环境传感</option>
              <option value="gateway" ${E==="gateway"?"selected":""}>网关</option>
            </select>
            <span style="font-size:12px; color:var(--pacom-text-secondary);">可见 ${P.length} 台${l&&C.length?` ｜ 已选 ${C.length}`:""}</span>
            <button type="button" class="pacom-drawer-close" data-close-hud="1" aria-label="收起列表">${oe("x",14)}</button>
          </div>
          ${q.length>0&&!W?`<div class="pacom-zone-pills" role="group" aria-label="按功能区筛选">
                  <button type="button" class="pacom-zone-pill ${j==="all"?"is-active":""}" data-filter-zone="all">全部区域</button>
                  ${q.map(H=>`<button type="button" class="pacom-zone-pill ${j===H.id?"is-active":""}" data-filter-zone="${ie(H.id)}">${ie(H.name.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</button>`).join("")}
                </div>`:""}
        </div>
        <div class="pacom-list" style="padding:6px;">
          ${W?`<div class="pacom-alert-banner">${ie(W)}</div>`:P.length===0?'<div class="pacom-row-sub" style="padding:20px; text-align:center;">没有匹配的设备</div>':P.map(H=>{const de=H.id===ye&&Ie,Me=F.has(H.id),De=H.connectivity==="offline",me=De?"pacom-dot--critical":"pacom-dot--online",Ce=De?"离线":H.category==="lighting"?`${H.telemetry.dimming?.value??"--"}%`:H.category==="hvac"?`${H.telemetry.setpoint?.value??"--"}°C`:H.category==="sensor"?`${H.telemetry.temp?.value??"--"}°C`:"在线";return`
                        <div class="pacom-row ${de?"is-selected":""}" data-select-device="${ie(H.id)}" style="padding:8px;">
                          <div class="pacom-row-main">
                            ${l?`<input type="checkbox" name="devCheck-${ie(H.id)}" data-check-device="${ie(H.id)}" ${Me?"checked":""} style="margin-top:3px;" aria-label="勾选 ${ie(H.name)}" />`:""}
                            <div style="min-width:0;">
                              <div class="pacom-row-title" style="font-size:13px;">${ie(H.name)}</div>
                              <div class="pacom-row-sub">${ie(be(H.logicalZoneId).replace(/^(?:\d+F|B\d+|RF)\s*/i,""))} ｜ ${ie(Fo[H.category])}</div>
                            </div>
                          </div>
                          <span class="pacom-badge ${De?"pacom-badge--critical":"pacom-badge--online"}">
                            <span class="pacom-dot ${me}"></span>${ie(Ce)}
                          </span>
                        </div>`}).join("")}
        </div>
        ${l&&C.length>0?`
            <div class="pacom-batch-bar" style="padding:8px 12px;">
              <span style="font-size:12px;">已选 <strong>${C.length} 台</strong></span>
              <div style="display:flex; gap:6px;">
                <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-batch-cmd="lighting.power" data-batch-val="true">批量开启</button>
                <button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-batch-cmd="lighting.power" data-batch-val="false">批量关闭</button>
              </div>
            </div>`:""}
      `}if(A==="zones"){const P=ae(),q={"zone-e7f-lab-east":{temp:"23.2°C",occ:"有人 74%"},"zone-e7f-office-west":{temp:"24.1°C",occ:"有人 52%"},"zone-e7f-meeting-702":{temp:"22.8°C",occ:"会议中"},"zone-e7f-corridor":{temp:"23.9°C",occ:"通行区"}};return`
        <div class="pacom-hud-sheet-head">
          <strong style="font-size:13px; font-weight:500;">功能区快控（${P.length}）</strong>
          <button type="button" class="pacom-drawer-close" data-close-hud="1" aria-label="收起列表">${oe("x",14)}</button>
        </div>
        <div class="pacom-list" style="gap:8px; padding:10px;">
          ${P.map(C=>{const H=_.filter(Ce=>Ce.logicalZoneId===C.id),de=H.filter(Ce=>Ce.connectivity==="online").length,Me=H.filter(Ce=>Ce.category==="lighting"||Ce.category==="hvac").length,De=j===C.id,me=q[C.id]??{temp:"23.4°C",occ:"正常"};return`
                <div class="pacom-control-box" style="background:${De?"var(--pacom-surface-card)":"#fff"}; cursor:pointer; ${De?"box-shadow:0 0 0 1.5px var(--pacom-accent-solid);":""}" data-filter-zone="${ie(De?"all":C.id)}">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                    <strong style="font-size:13px; font-weight:500;">${ie(C.name.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</strong>
                    <span class="pacom-badge pacom-badge--online">在线 ${de}/${H.length}</span>
                  </div>
                  <div class="pacom-row-sub">实时 ${me.temp} ｜ ${me.occ}</div>
                  ${Me>0?`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-zone-power="${ie(C.id)}" data-zone-val="true" ${l?"":"disabled"}>区域全开</button>
                        <button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-zone-power="${ie(C.id)}" data-zone-val="false" ${l?"":"disabled"}>区域全关</button>
                      </div>`:'<div class="pacom-row-sub">弱电 / 网关基础区</div>'}
                </div>`}).join("")}
        </div>
      `}return`
      <div class="pacom-hud-sheet-head">
        <strong style="font-size:13px; font-weight:500;">本层告警（${pe.length}）</strong>
        <div style="display:flex; align-items:center; gap:4px;">
          <button type="button" class="pacom-btn pacom-btn--ghost" style="height:24px; padding:0 8px; font-size:12px;" data-go-alarms="1">告警工单 →</button>
          <button type="button" class="pacom-drawer-close" data-close-hud="1" aria-label="收起列表">${oe("x",14)}</button>
        </div>
      </div>
      <div class="pacom-list" style="gap:8px; padding:10px;">
        ${J?`<div class="pacom-alert-banner">${ie(J)}</div>`:pe.length===0?'<div class="pacom-row-sub" style="padding:20px; text-align:center;">当前楼层无活跃告警</div>':pe.map(P=>`
                  <div class="pacom-control-box" style="background:#fff;">
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
                      <strong style="font-size:13px;">${ie(P.title)}</strong>
                      <span class="pacom-badge ${P.status==="active"?"pacom-badge--warning":"pacom-badge--online"}">${P.status==="active"?"待处理":"已确认"}</span>
                    </div>
                    <div class="pacom-row-sub">${ie(P.message)}</div>
                    <div style="display:flex; gap:6px; flex-wrap:wrap;">
                      <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-locate-device="${ie(P.deviceId)}">定位设备</button>
                      ${P.status==="active"?`<button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-ack-alarm="${ie(P.id)}" ${d?"":'disabled title="当前角色无告警处理权限"'}>快速确认</button>`:""}
                    </div>
                  </div>`).join("")}
      </div>
    `}function it(U){const se=L,P=ae().length,q=se.level==="floor"?"搜索设备或区域…":se.level==="building"?"搜索楼层…":se.level==="project"?"搜索楼宇…":"搜索园区…",C=se.level==="floor"?`
          <button type="button" class="pacom-hud-pill ${$&&A==="devices"?"is-active":""}" data-hud-tab="devices">设备 ${_.length}</button>
          <button type="button" class="pacom-hud-pill ${$&&A==="zones"?"is-active":""}" data-hud-tab="zones">区域 ${P}</button>
          <button type="button" class="pacom-hud-pill ${U>0?"pacom-hud-pill--alert":""} ${$&&A==="alarms"?"is-active":""}" data-hud-tab="alarms">告警 ${U}</button>
        `:se.level==="building"?`
            <button type="button" class="pacom-hud-pill ${$?"is-active":""}" data-toggle-hud="1">楼层 ${x(se.buildingId).length}</button>
            ${U>0?`<button type="button" class="pacom-hud-pill pacom-hud-pill--alert" data-go-alarms="1">告警 ${U}</button>`:""}
          `:se.level==="project"?`
              <button type="button" class="pacom-hud-pill ${$?"is-active":""}" data-toggle-hud="1">楼宇 ${o.buildings.filter(H=>H.projectId===se.projectId).length}</button>
              ${U>0?`<button type="button" class="pacom-hud-pill pacom-hud-pill--alert" data-go-alarms="1">告警 ${U}</button>`:""}
            `:`<button type="button" class="pacom-hud-pill ${$?"is-active":""}" data-toggle-hud="1">园区 ${o.projects.length}</button>`;return`
      <div class="pacom-hud-search-wrap" data-role="hud-wrap">
        <div class="pacom-hud-bar" style="padding:0 8px 0 12px;">
          ${oe("search",14)}
          <input class="pacom-hud-input" name="spatialSearch" data-role="search" placeholder="${q}" value="${ie(ee)}" aria-label="${q}" />
          ${C}
        </div>
        ${$?`<div class="pacom-hud-sheet" data-role="hud-sheet">${at()}</div>`:""}
      </div>
    `}function Ct(U){if(f||L.level!=="building"&&L.level!=="floor")return"";const se=L.buildingId,P=L.projectId,q=x(se);return!w&&q.length<=1?"":`
      <nav class="pacom-elevation-scrubber" aria-label="建筑标高楼层切换" data-role="elevation-scrubber">
        ${w?`<button type="button" class="pacom-elev-item ${L.level==="building"?"is-active":""}" data-nav-scope="building:${ie(P)}:${ie(se)}" title="查看整栋视图">
                <span>栋</span>
                <span class="pacom-elev-tick"></span>
              </button>`:""}
        ${q.map(C=>{const H=u(C.id),de=L.level==="floor"&&L.floorId===C.id,Me=pe.filter(me=>me.floorId===C.id&&me.status==="active").length,De=Me>0;return`
              <button type="button" class="pacom-elev-item ${de?"is-active":""} ${H?"":"is-locked"}"
                data-nav-scope="floor:${ie(P)}:${ie(se)}:${ie(C.id)}"
                title="${ie(C.name)}${H?De?` ｜ ${Me} 条告警`:"":"（无权限）"}">
                ${De?'<span class="pacom-elev-dot" aria-hidden="true"></span>':""}
                <span>${ie(C.name)}</span>
                <span class="pacom-elev-tick"></span>
              </button>`}).join("")}
      </nav>
    `}function Ue(U,se){const P=L;if(P.level==="floor")return W?"":`
        <div class="pacom-canvas-dock" role="toolbar" aria-label="平面图图层与缩放控制">
          <button type="button" class="pacom-dock-btn" aria-pressed="${Y==="devices"}" data-canvas-layer="devices">设备点位</button>
          <button type="button" class="pacom-dock-btn" aria-pressed="${Y==="temp"}" data-canvas-layer="temp">温度热力</button>
          <button type="button" class="pacom-dock-btn" aria-pressed="${Y==="occupancy"}" data-canvas-layer="occupancy">占用状态</button>
          <span class="pacom-dock-sep" aria-hidden="true"></span>
          <button type="button" class="pacom-dock-icon" data-zoom="out" title="缩小" aria-label="缩小">${oe("minus",14)}</button>
          <button type="button" class="pacom-dock-btn" style="padding:0 8px; font-variant-numeric:tabular-nums;" data-zoom="reset" data-role="zoom-label" title="点击复位 100%">${Math.round(re*100)}%</button>
          <button type="button" class="pacom-dock-icon" data-zoom="in" title="放大" aria-label="放大">${oe("plus",14)}</button>
        </div>
      `;const q=_.length>0?Math.round(U/_.length*100):null,C=Q?P.level==="building"?"418 kWh":"1,248 kWh":"暂无数据",H=Q?"96.2%":"暂无数据",de=Q?String(Math.round(96.2*.45+93.6*.35+(q??100)*.2)):q!==null?`${q}%`:"暂无数据",Me=Q?"健康":"在线率",De=P.level==="building"?I(P.buildingId):null;return`
      <div class="pacom-canvas-dock" role="region" aria-label="空间运行态势">
        <button type="button" class="pacom-dock-metric" data-go-analysis="health">
          <span class="pacom-dot ${q!==null&&q>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
          <span>${Me} <strong>${de}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-analysis="environment">
          <span>舒适度 <strong>${H}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-analysis="energy">
          <span>今日能耗 <strong>${C}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-alarms="1">
          <span class="pacom-dot ${se>0?"pacom-dot--warning":"pacom-dot--online"}"></span>
          <span>告警 <strong>${se}</strong></span>
        </button>
        ${P.level==="building"&&De?`<span class="pacom-dock-sep" aria-hidden="true"></span>
               <button type="button" class="pacom-dock-btn" aria-pressed="true" data-nav-scope="floor:${ie(P.projectId)}:${ie(P.buildingId)}:${ie(De.id)}">进入 ${ie(De.name)} 平面图 →</button>`:""}
      </div>
    `}function ct(U,se){const P=L;if(P.level==="all-projects")return`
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
            ${o.projects.map((de,Me)=>{const De=new Set(o.buildings.filter(yt=>yt.projectId===de.id).map(yt=>yt.id)),me=new Set(o.floors.filter(yt=>De.has(yt.buildingId)).map(yt=>yt.id)),Ce=_.filter(yt=>me.has(yt.floorId)),Ge=Ce.filter(yt=>yt.connectivity==="online").length,Fe=pe.filter(yt=>me.has(yt.floorId)&&yt.status==="active").length,Mt=Ce.length>0?`在线 ${Math.round(Ge/Ce.length*100)}%${Fe>0?` ｜ 告警 ${Fe}`:""}`:"暂无设备",pt=S(Me,o.projects.length);return`
                <button type="button" class="pacom-pin ${Me===0?"is-selected":""}" style="left:${pt.left}%; top:${pt.top}%; padding:0 12px; height:32px; font-size:12px;" data-nav-scope="project:${ie(de.id)}">
                  <span class="pacom-dot ${Fe>0?"pacom-dot--warning":Ce.length>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                  <span>${ie(de.name)} ｜ ${Mt}</span>
                </button>`}).join("")}
          </div>
        </div>
      `;if(P.level==="project"){const de=o.projects.find(me=>me.id===P.projectId)??o.projects[0],Me=o.buildings.filter(me=>!de||me.projectId===de.id),De=Me.map((me,Ce)=>{const Ge=new Set(x(me.id).map(rt=>rt.id)),Fe=_.filter(rt=>Ge.has(rt.floorId)),Mt=Fe.filter(rt=>rt.connectivity==="online").length,pt=pe.filter(rt=>Ge.has(rt.floorId)&&rt.status==="active").length,yt=Fe.length>0?`在线 ${Math.round(Mt/Fe.length*100)}%${pt>0?` ｜ 告警 ${pt}`:""}`:"暂无设备",Zt=S(Ce,Me.length);return`
            <button type="button" class="pacom-pin ${Ce===0?"is-selected":""}" style="left:${Zt.left}%; top:${Zt.top}%; height:30px; padding:0 11px;" data-nav-scope="building:${ie(me.projectId)}:${ie(me.id)}">
              <span class="pacom-dot ${pt>0?"pacom-dot--warning":Fe.length>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
              <span>${ie(me.name)} ｜ ${yt}</span>
            </button>`}).join("");return de?.imageUrl?`
        <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 24px 72px; cursor:default;">
          <div style="position:relative; width:min(940px, 92%); border-radius:16px; overflow:hidden; box-shadow:0 14px 36px rgba(15,23,42,0.12); background:#fff;">
            <img src="${ie(de.imageUrl)}" alt="${ie(de.name)}俯瞰" style="width:100%; max-height:72vh; object-fit:cover; display:block;" />
            ${De}
          </div>
        </div>
      `:`
          <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 24px 72px; cursor:default;">
            <div class="dep-empty-card" style="max-width:560px; width:100%; background:#ffffff;">
              <div class="dep-empty-icon">${oe("building-2",20)}</div>
              <strong style="font-size:16px; font-weight:500; color:var(--pacom-text-primary);">${ie(de?.name??"当前项目")}</strong>
              <span class="pacom-row-sub">暂未上传园区俯瞰图，可直接选择下方楼宇进入实时空间视图。</span>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:6px;">
                ${Me.map(me=>`<button type="button" class="pacom-btn" data-nav-scope="building:${ie(me.projectId)}:${ie(me.id)}">${ie(me.name)} →</button>`).join("")}
              </div>
            </div>
          </div>
        `}if(P.level==="building"){const de=o.buildings.find(Fe=>Fe.id===P.buildingId),Me=I(P.buildingId),De=x(P.buildingId);if(!de?.imageUrl)return`
          <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 68px 72px 24px; cursor:default;">
            <div class="dep-empty-card" style="max-width:520px; width:100%; background:#ffffff;">
              <div class="dep-empty-icon">${oe("layers",20)}</div>
              <strong style="font-size:16px; font-weight:500; color:var(--pacom-text-primary);">${ie(de?.name??"当前楼宇")}</strong>
              <span class="pacom-row-sub">暂未上传楼宇外观图，请通过右侧标高尺或下方入口切换楼层。</span>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:6px;">
                ${De.slice(0,6).map(Fe=>`<button type="button" class="pacom-btn" data-nav-scope="floor:${ie(P.projectId)}:${ie(P.buildingId)}:${ie(Fe.id)}">${ie(Fe.name)}</button>`).join("")}
              </div>
            </div>
          </div>
        `;const me=Me?_.filter(Fe=>Fe.floorId===Me.id):[],Ce=me.filter(Fe=>Fe.connectivity==="online").length,Ge=me.length>0?`在线 ${Ce}/${me.length}`:"暂无设备";return`
        <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 68px 72px 24px; cursor:default;">
          <div style="position:relative; display:inline-block;">
            <img class="pacom-plan-img" src="${ie(de.imageUrl)}" alt="${ie(de.name)} 整栋实景图" style="max-height:74vh;" />
            ${Me?`<button type="button" class="pacom-pin is-selected" style="left:52%; top:38%; height:30px; padding:0 11px;" data-nav-scope="floor:${ie(P.projectId)}:${ie(P.buildingId)}:${ie(Me.id)}">
                    <span class="pacom-dot ${Z(Me.id)?"pacom-dot--warning":me.length>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <span>${ie(de.name)} ${ie(Me.name)} ｜ ${Ge}</span>
                  </button>`:""}
          </div>
        </div>
      `}const q=o.floors.find(de=>de.id===P.floorId),C=o.buildings.find(de=>de.id===P.buildingId),H=ae();return`
      <div class="pacom-canvas-stage" data-role="canvas-stage">
        ${W?`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                <div class="pacom-alert-banner">${ie(W)}（已严格保留当前楼层上下文，不静默跳转到其他楼层）</div>
              </div>`:q?.plan?.imageUrl?`<div class="pacom-canvas-viewport" data-role="canvas-viewport" style="transform: translate(${ze}px, ${Je}px) scale(${re});">
                <div class="pacom-plan-wrap">
                  <img class="pacom-plan-img" src="${ie(q.plan.imageUrl)}" alt="${ie(C?.name??"楼宇")} ${ie(q.name)} 平面图" />
                  ${eo(q,H,{selectedId:j,action:"filter-zone",detail:de=>{if(Y==="devices")return"";const Me=_.filter(me=>me.floorId===q.id&&me.logicalZoneId===de.id).map(me=>me.telemetry[Y]).filter(me=>me&&!me.stale);if(Y==="temp"){const me=Me.flatMap(Ce=>typeof Ce.value=="number"&&Ce.unit==="°C"?[Ce.value]:[]);return me.length?`${(me.reduce((Ce,Ge)=>Ce+Ge,0)/me.length).toFixed(1)} °C`:"暂无温度数据"}const De=Me.flatMap(me=>typeof me.value=="boolean"?[me.value]:[]);return De.length?De.some(Boolean)?"有人":"无人":"暂无占用数据"}})}
                  ${_.filter(de=>de.planPoint).map(de=>{const Me=pe.some(Fe=>Fe.deviceId===de.id&&Fe.status==="active"),De=$&&A==="alarms",me=j!=="all"&&de.logicalZoneId!==j||De&&!Me,Ce=De&&Me?"background:var(--pacom-status-critical);":"",Ge=de.planPoint.y*100;return`
                        <button type="button" class="pacom-pin ${de.id===ye&&Ie?"is-selected":""} ${de.connectivity==="offline"?"pacom-pin--offline":""} ${me?"pacom-pin--dimmed":""}"
                          style="left:${(de.planPoint.x*100).toFixed(2)}%; top:${Ge.toFixed(2)}%; ${Ce}"
                          data-pin-device="${ie(de.id)}" title="${ie(de.name)}">
                          <span class="pacom-dot ${Me?"pacom-dot--critical":de.connectivity==="online"?"pacom-dot--online":"pacom-dot--offline"}"></span>
                          <span>${ie(Lo(de))}</span>
                        </button>`}).join("")}
                </div>
              </div>`:`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                  <div class="dep-empty-card" style="max-width:440px;">
                    <div class="dep-empty-icon">${oe("layers",20)}</div>
                    <strong style="font-size:16px; line-height:24px; font-weight:500; color:var(--pacom-text-primary);">${ie(C?.name??"")} ${ie(q?.name??"当前楼层")} 暂未上传 2D 平面底图</strong>
                    <span class="pacom-row-sub">完成底图上传与设备标记后，即可在此实时查看点位与控制设备。</span>
                    ${n.scope.visibleModules.includes("deployment")?`<a class="pacom-btn pacom-btn--primary" style="text-decoration:none;" href="#deployment?sec=floors&floor=${encodeURIComponent(q?.id??"")}">前往系统部署上传底图 →</a>`:""}
                  </div>
                </div>`}
      </div>
    `}function Pt(){if(L.level!=="floor"||!Ie)return"";const U=_.find(Fe=>Fe.id===ye);if(!U)return"";const se=U.category==="lighting",P=U.category==="hvac",q=Number(U.telemetry.dimming?.value??50),C=Number(U.telemetry.setpoint?.value??24),H=T.has(U.id),de=pe.filter(Fe=>Fe.deviceId===U.id&&Fe.status==="active"),Me=Se.filter(Fe=>Fe.deviceId===U.id&&Fe.status!=="closed"),De=U.hardwareBinding?.gatewayId,me=De?_.find(Fe=>Fe.id===De)?.name??`已绑定网关（${De}，详情不可见）`:"未绑定上游网关",Ce=Oe,Ge=se?[{label:"当前开关",value:q>0?"开启":"关闭"},{label:"当前亮度",value:`${q}%`},{label:"实时功率",value:q>0?`${Math.round(q*1.4)} W`:"0 W"},{label:"运行模式",value:H?"人工覆盖":"自动策略"}]:P?[{label:"室内温度",value:`${U.telemetry.temp?.value??"23.8"}°C`},{label:"设定温度",value:`${C.toFixed(1)}°C`},{label:"运行工况",value:U.connectivity==="online"?"制冷运行":"通信离线"},{label:"控制模式",value:H?"人工覆盖":"自动策略"}]:U.category==="sensor"?[{label:"实时温度",value:`${U.telemetry.temp?.value??"23.4"}°C`},{label:"相对湿度",value:`${U.telemetry.humidity?.value??"52"}%`},{label:"CO₂ 浓度",value:`${U.telemetry.co2?.value??"485"} ppm`},{label:"采集状态",value:U.connectivity==="online"?"正常上报":"断流异常"}]:[{label:"通信状态",value:U.connectivity==="online"?"已连通":"离线"},{label:"通信协议",value:U.hardwareBinding?.protocol.toUpperCase()??"BACNET"},{label:"网络地址",value:U.hardwareBinding?.networkAddress??"-"},{label:"心跳延迟",value:U.connectivity==="online"?"18 ms":"--"}];return`
      <aside class="pacom-drawer" aria-label="设备详情与控制">
        <div class="pacom-drawer-head">
          <div style="min-width:0;">
            <h2 class="pacom-drawer-title">${ie(U.name)}</h2>
            <div class="pacom-row-sub">${ie(be(U.logicalZoneId))} ｜ ${ie(Fo[U.category])}</div>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <span class="pacom-badge ${U.connectivity==="online"?"pacom-badge--online":"pacom-badge--critical"}">
              ${U.connectivity==="online"?"在线":"离线"}
            </span>
            <button type="button" class="pacom-drawer-close" data-role="close-drawer" aria-label="关闭设备详情" title="关闭（Esc）">
              ${oe("x",16)}
            </button>
          </div>
        </div>

        <div class="pacom-tabs" role="tablist" aria-label="设备档案分页" style="width:100%; justify-content:space-between;">
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${xe==="control"}" data-drawer-tab="control">控制与工况</button>
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${xe==="trend"}" data-drawer-tab="trend">趋势与告警${de.length>0?` (${de.length})`:""}</button>
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${xe==="profile"}" data-drawer-tab="profile">档案与图纸</button>
        </div>

        ${xe==="control"?`
            <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:6px;">
              ${Ge.map(Fe=>`
                  <div class="pacom-control-box" style="padding:8px 10px; gap:2px;">
                    <span class="pacom-row-sub">${Fe.label}</span>
                    <strong style="font-size:13px; font-weight:500;">${ie(Fe.value)}</strong>
                  </div>`).join("")}
            </div>

            ${P?`
                <div class="pacom-schematic-strip" aria-label="暖通工况简图">
                  <div style="display:flex; justify-content:space-between; align-items:center; font-size:12px;">
                    <span style="font-weight:500; color:var(--pacom-text-primary);">实时气流工况示意</span>
                    <span class="pacom-row-sub">${U.connectivity==="online"?"制冷运转":"通信离线"}</span>
                  </div>
                  <svg viewBox="0 0 300 44" style="width:100%; height:44px; display:block;">
                    <line x1="10" y1="22" x2="290" y2="22" stroke="oklch(85.12% 0 107)" stroke-width="2" stroke-dasharray="4 3" />
                    <rect x="12" y="10" width="46" height="24" rx="6" fill="var(--pacom-surface-card)" stroke="oklch(82% 0 107)" />
                    <text x="35" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-secondary)">回风 ${ie(U.telemetry.temp?.value??"23.8")}°</text>
                    <rect x="80" y="8" width="54" height="28" rx="6" fill="${U.connectivity==="online"?"oklch(95% 0.04 145)":"var(--pacom-surface-recessed)"}" stroke="${U.connectivity==="online"?"var(--pacom-status-online)":"oklch(82% 0 107)"}" />
                    <text x="107" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">${U.connectivity==="online"?"冷盘管 开":"盘管 离线"}</text>
                    <circle cx="172" cy="22" r="13" fill="var(--pacom-surface-card)" stroke="${U.connectivity==="online"?"var(--pacom-accent-solid)":"oklch(75% 0 107)"}" stroke-width="1.5" />
                    <text x="172" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">风机</text>
                    <rect x="208" y="10" width="78" height="24" rx="6" fill="var(--pacom-surface-card)" stroke="var(--pacom-accent-solid)" />
                    <text x="247" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">送风 ${C.toFixed(1)}°C</text>
                  </svg>
                </div>`:""}

            ${se||P?`
                <div class="pacom-control-box">
                  <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span style="font-weight:500; font-size:13px;">实时控制（网关逐设备回读）</span>
                    ${H&&l?`<button type="button" class="pacom-btn pacom-btn--ghost" style="height:24px; padding:0 8px; font-size:12px;" data-release-override="${ie(U.id)}">恢复自动策略</button>`:l?"":'<span class="pacom-badge pacom-badge--neutral">只读</span>'}
                  </div>
                  ${U.connectivity==="offline"?'<div class="pacom-row-sub" style="color:var(--pacom-status-warning);">当前设备离线，下发后将返回网关回读超时回执。</div>':""}
                  ${se?`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" data-ctrl-cmd="lighting.power" data-ctrl-val="true" ${l?"":"disabled"}>开灯</button>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="lighting.power" data-ctrl-val="false" ${l?"":"disabled"}>关灯</button>
                      </div>
                      <label style="font-size:12px; display:flex; flex-direction:column; gap:4px;">
                        亮度目标：<strong>${q}%</strong>
                        <input type="range" name="ctrlDimming" min="0" max="100" step="10" value="${q}" data-ctrl-slider="lighting.dimming" ${l?"":"disabled"} />
                      </label>`:`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.power" data-ctrl-val="true" ${l?"":"disabled"}>开机</button>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.power" data-ctrl-val="false" ${l?"":"disabled"}>关机</button>
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <span style="font-size:12px;">设定温度：</span>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.setpoint" data-ctrl-val="${C-.5}" ${l?"":"disabled"}>-0.5°C</button>
                        <strong>${C.toFixed(1)}°C</strong>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.setpoint" data-ctrl-val="${C+.5}" ${l?"":"disabled"}>+0.5°C</button>
                      </div>`}
                </div>`:""}

            ${Ne?`
                <div class="pacom-control-box">
                  <div style="font-size:12px; font-weight:500;">最近批次：<code>${ie(Ne.batchId)}</code></div>
                  <div class="pacom-receipt-list">
                    ${Ne.receipts.map(Fe=>{const Mt=Fl[Fe.status]??{text:Fe.status,badge:"pacom-badge--neutral"};return`
                          <div class="pacom-receipt-item">
                            <div>
                              <div><strong>${ie(Fe.deviceId)}</strong> ｜ ${ie(Fe.command)} → ${ie(Fe.targetValue)}</div>
                              ${Fe.errorMessage?`<div style="color:var(--pacom-status-critical);">${ie(Fe.errorMessage)}</div>`:""}
                            </div>
                            <span class="pacom-badge ${Mt.badge}">${Mt.text}</span>
                          </div>`}).join("")}
                  </div>
                </div>`:""}`:xe==="trend"?`
              <div class="pacom-control-box" style="padding:10px 12px; gap:6px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span class="pacom-row-sub">近 24 小时趋势（${se?"亮度 %":P?"温度 °C":U.category==="sensor"?"室内温度 °C":"链路延迟 ms"}）</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost" style="height:22px; padding:0 6px; font-size:12px;" data-go-timeseries="${ie(U.id)}">查看完整时序 →</button>
                </div>
                <svg viewBox="0 0 280 48" style="width:100%; height:48px; display:block;">
                  <line x1="0" y1="24" x2="280" y2="24" stroke="oklch(82% 0 107)" stroke-dasharray="3 3" />
                  <polyline fill="none" stroke="${U.connectivity==="online"?"var(--pacom-accent-solid)":"var(--pacom-status-offline)"}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="${se?"0,38 40,38 80,16 120,12 160,14 200,20 240,14 280,16":P?"0,28 40,30 80,25 120,20 160,18 200,22 240,24 280,20":"0,24 40,25 80,23 120,21 160,20 200,22 240,21 280,22"}" />
                </svg>
              </div>

              <div class="pacom-control-box" style="gap:6px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span style="font-size:12px; font-weight:500;">本机活跃告警与未结工单</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost" style="height:22px; padding:0 6px; font-size:12px;" data-go-alarms="1">告警工单 →</button>
                </div>
                ${de.length===0&&Me.length===0?'<div class="pacom-row-sub">当前设备运行平稳，无未处理告警或工单。</div>':`${de.map(Fe=>`
                          <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-alarm-id="${ie(Fe.id)}">
                            <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${ie(Fe.title)}</span>
                            <span class="pacom-badge pacom-badge--warning">去诊断 →</span>
                          </button>`).join("")}${Me.map(Fe=>`
                          <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-wo-id="${ie(Fe.id)}">
                            <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${ie(Fe.title)}</span>
                            <span class="pacom-badge pacom-badge--accent">查看工单 →</span>
                          </button>`).join("")}`}
              </div>`:`
              <div class="pacom-control-box" style="gap:6px;">
                <span style="font-size:12px; font-weight:500;">上下游拓扑关系（Twin Relationships）</span>
                <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap; font-size:12px;">
                  <span class="pacom-badge pacom-badge--neutral">${ie(me)}</span>
                  <span class="pacom-row-sub">→</span>
                  <span class="pacom-badge pacom-badge--accent">${ie(Lo(U))}</span>
                  <span class="pacom-row-sub">→</span>
                  <span class="pacom-badge pacom-badge--online">${ie(be(U.logicalZoneId).replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</span>
                </div>
              </div>

              <div class="pacom-control-box" style="gap:6px;">
                <span style="font-size:12px; font-weight:500;">关联竣工图纸与设备手册</span>
                ${Ae?`<div class="pacom-info-banner">${ie(Ae)}</div>`:""}
                ${Ce.length===0?'<div class="pacom-row-sub">当前楼层尚未上传竣工图纸或设备手册。</div>':Ce.map(Fe=>`
                          <div class="pacom-receipt-item">
                            <span style="font-size:12px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${ie(Fe.name)}">${ie(Fe.name)}</span>
                            <button type="button" class="pacom-btn" style="height:24px; padding:0 8px; font-size:11px;" data-drawer-doc-id="${ie(Fe.id)}" data-drawer-doc-name="${ie(Fe.name)}" data-drawer-doc-url="${ie(Fe.fileUrl??"")}">查阅</button>
                          </div>`).join("")}
              </div>

              <details class="pacom-tech-details" open>
                <summary><span>技术标识与硬件绑定</span>${oe("chevron-down",12)}</summary>
                <div class="pacom-kv-grid">
                  <span class="pacom-kv-label">设备编号</span><span><code>${ie(U.id)}</code> ｜ v${U.version}</span>
                  <span class="pacom-kv-label">图上点位</span><span>${U.planPoint?`x=${U.planPoint.x.toFixed(2)}, y=${U.planPoint.y.toFixed(2)} (图 v${U.planPoint.planVersion})`:"未标记"}</span>
                  <span class="pacom-kv-label">物理安装</span><span>${U.physicalInstalled?"现场已确认":"待现场复核"}</span>
                  <span class="pacom-kv-label">硬件绑定</span><span>${U.hardwareBinding?`${U.hardwareBinding.protocol.toUpperCase()} ｜ ${U.hardwareBinding.networkAddress}`:"未绑定"}</span>
                </div>
              </details>`}
      </aside>
    `}function Ft(U,se){const P=V==="week",q=_.find(H=>H.category==="sensor")?.telemetry.temp?.value,C=q!==void 0?`${q}°C`:Q?"23.4°C":"暂无数据";return{isWeek:P,periodTitle:P?"本周运行汇总简报":"今日值班晨报",filename:P?"pacom-weekly-briefing.txt":"pacom-daily-briefing.txt",weatherLine:Q?"广州 26°C 多云 ｜ 湿度 64% ｜ 舒适度达标 96.2%":"室外气象：暂无数据 ｜ 舒适度：暂无数据",energyLabel:P?"本周累计节能":"昨日能耗偏差",energyValue:Q?P?"-7.1%（省 ¥342）":"-6.4%（省 ¥48）":"暂无数据",tempDisplay:C,offlineCount:Math.max(0,_.length-U),overrideCount:T.size,openWorkOrderCount:Se.filter(H=>H.status!=="closed").length}}function It(U,se){if(!ke)return"";const P=Ft(U),q=pe.filter(C=>C.status==="active").slice(0,2);return`
      <div class="pacom-briefing-pop" style="width:420px; top:48px; right:20px;" role="dialog" aria-label="运行简报" data-role="briefing-pop">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
          <div>
            <strong style="font-size:14px; font-weight:500;">${ie(te(L))} ${P.periodTitle}</strong>
            <div class="pacom-row-sub">${ie(P.weatherLine)}</div>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <div class="pacom-tabs">
              <button type="button" class="pacom-tab" style="height:24px; padding:0 8px; font-size:12px;" aria-selected="${!P.isWeek}" data-briefing-period="today">今日值班</button>
              <button type="button" class="pacom-tab" style="height:24px; padding:0 8px; font-size:12px;" aria-selected="${P.isWeek}" data-briefing-period="week">本周汇总</button>
            </div>
            <button type="button" class="pacom-drawer-close" data-toggle-briefing="1" aria-label="关闭简报">${oe("x",16)}</button>
          </div>
        </div>
        <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:6px;">
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">${P.energyLabel}</span><strong style="color:${Q?"var(--pacom-status-online)":"var(--pacom-text-secondary)"};">${ie(P.energyValue)}</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">均温 / 在线率</span><strong>${ie(P.tempDisplay)} ｜ ${U}/${_.length}</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">待处理告警 / 离线</span><strong style="color:var(--pacom-status-warning);">${se} 告警 ｜ ${P.offlineCount} 离线</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">人工覆盖 / 未结工单</span><strong>${P.overrideCount} 覆盖 ｜ ${P.openWorkOrderCount} 工单</strong></div>
        </div>
        ${q.length>0?`<div style="display:flex; flex-direction:column; gap:5px;">
                <span class="pacom-row-sub">优先关注事项（点击直达）</span>
                ${q.map(C=>`
                    <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-alarm-id="${ie(C.id)}">
                      <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${ie(C.title)}</span>
                      <span class="pacom-badge pacom-badge--warning">去处置 →</span>
                    </button>`).join("")}
              </div>`:""}
        <div style="display:flex; justify-content:space-between; gap:8px;">
          <button type="button" class="pacom-btn" data-export-briefing="1">导出简报 (.txt)</button>
          <button type="button" class="pacom-btn pacom-btn--primary" data-go-alarms="1">进入告警工单 →</button>
        </div>
      </div>
    `}function Qe(){if(o.projects.length===0){const H=n.scope.canEditDeployment;e.innerHTML=`
        <div class="pacom-shell" style="position:relative;">
          <header class="pacom-header">
            <div class="pacom-header-top">
              <div class="pacom-title-group">
                <h1 class="pacom-title">首页</h1>
                ${sa({tree:o,session:n,scope:L,isOpen:!1,searchKeyword:""})}
              </div>
            </div>
          </header>
          <main class="pacom-spatial-stage" style="display:flex; align-items:center; justify-content:center; padding:24px;">
            <div class="dep-empty-card" style="max-width:520px; width:100%; background:var(--pacom-surface-card);">
              <div class="dep-empty-icon">${oe("building-2",20)}</div>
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
      `,e.querySelector("[data-go-create-first-project]")?.addEventListener("click",()=>{window.location.hash="#deployment?sec=projects&new=project"}),e.querySelector("[data-go-account]")?.addEventListener("click",()=>{window.location.hash="#account"});return}const U=pe.filter(H=>H.status==="active").length,se=_.filter(H=>H.connectivity==="online").length,P=Ft(se),q=[];J&&q.push(J),B&&q.push(B),R.length>0&&q.push(...R);const C=P.tempDisplay!=="暂无数据"?`${se}/${_.length} 在线 ｜ ${P.tempDisplay} ｜ 简报`:`${se}/${_.length} 在线 ｜ 简报`;e.innerHTML=`
      <div class="pacom-shell" style="position:relative;">
        <header class="pacom-header">
          <div class="pacom-header-top">
            <div class="pacom-title-group">
              <h1 class="pacom-title">首页</h1>
              ${sa({tree:o,session:n,scope:L,alarmFloorIds:Array.from(new Set(pe.filter(H=>H.status==="active").map(H=>H.floorId))),isOpen:c,searchKeyword:K})}
            </div>

            <div class="pacom-header-meta" style="flex-shrink:0;">
              ${W?'<span class="pacom-badge pacom-badge--warning"><span class="pacom-dot pacom-dot--warning"></span>设备数据异常</span>':`<button type="button" class="pacom-pulse-btn" data-toggle-briefing="1" aria-expanded="${ke}" title="点击查看运行简报">
                      <span class="pacom-dot ${q.length>0?"pacom-dot--warning":"pacom-dot--online"}"></span>
                      <span>${ie(C)}</span>
                      <span style="display:inline-flex; color:var(--pacom-text-secondary);">${Ml}</span>
                    </button>`}
            </div>
          </div>
        </header>

        ${It(se,U)}

        <main class="pacom-spatial-stage">
          ${q.length>0?`<div class="pacom-alert-banner" data-role="partial-load-banner" style="position:absolute; top:12px; left:50%; transform:translateX(-50%); z-index:22; max-width:min(760px, 90%);">
                  部分数据读取受限或失败：${ie(q.slice(0,3).join("；"))}${q.length>3?` 等 ${q.length} 项`:""}
                </div>`:""}
          ${it(U)}
          ${ct()}
          ${Ct()}
          ${Ue(se,U)}
          ${Pt()}
        </main>
      </div>
    `,Wt()}function Wt(){Da(e,{onToggle:()=>{c=!c,c&&(ke=!1,$=!1),Qe(),c&&e.querySelector("[data-global-space-search]")?.focus()},onSearch:q=>{K=q,Qe();const C=e.querySelector("[data-global-space-search]");C&&(C.focus(),C.setSelectionRange(q.length,q.length))},onPick:q=>{c=!1,ge(q)}}),e.querySelectorAll("[data-nav-scope]").forEach(q=>{q.addEventListener("click",C=>{C.stopPropagation(),q.dataset.navScope&&ge(St(q.dataset.navScope))})}),e.querySelectorAll("[data-hud-tab]").forEach(q=>{q.addEventListener("click",C=>{C.stopPropagation();const H=q.dataset.hudTab;$&&A===H?$=!1:(A=H,$=!0,c=!1,ke=!1),Qe()})}),e.querySelectorAll("[data-toggle-hud]").forEach(q=>{q.addEventListener("click",C=>{C.stopPropagation(),$=!$,$&&(c=!1,ke=!1),Qe()})}),e.querySelectorAll("[data-close-hud]").forEach(q=>{q.addEventListener("click",C=>{C.stopPropagation(),$=!1,Qe()})});const U=e.querySelector('[data-role="search"]');U?.addEventListener("focus",()=>{$||($=!0,c=!1,ke=!1,_e())}),U?.addEventListener("input",q=>{ee=q.currentTarget.value,$=!0,_e()}),e.querySelector('[data-role="category"]')?.addEventListener("change",q=>{E=q.currentTarget.value,Qe()}),e.querySelectorAll("[data-filter-zone]").forEach(q=>{q.addEventListener("click",C=>{C.stopPropagation(),j=q.dataset.filterZone??"all",Qe()})}),e.querySelectorAll("[data-select-device]").forEach(q=>{q.addEventListener("click",C=>{C.target.tagName!=="INPUT"&&(ye=q.dataset.selectDevice??null,Ie=!0,Qe())})}),e.querySelectorAll("[data-check-device]").forEach(q=>{q.addEventListener("change",()=>{const C=q.dataset.checkDevice;C&&(q.checked?F.add(C):F.delete(C),Qe())})}),e.querySelectorAll("[data-pin-device]").forEach(q=>{q.addEventListener("click",C=>{C.stopPropagation(),ye=q.dataset.pinDevice??null,Ie=!0,c=!1,ke=!1,Qe()})}),e.querySelector('[data-role="close-drawer"]')?.addEventListener("click",()=>{Ie=!1,Qe()}),e.querySelectorAll("[data-drawer-tab]").forEach(q=>{q.addEventListener("click",()=>{xe=q.dataset.drawerTab??"control",Ae="",Qe()})}),e.querySelectorAll("[data-drawer-doc-id]").forEach(q=>{q.addEventListener("click",async()=>{const C=q.dataset.drawerDocId??"",H=q.dataset.drawerDocName??"未命名文档";let de=q.dataset.drawerDocUrl??"";try{if(C&&t.getFloorDocContent){const Me=await t.getFloorDocContent(C);Me?.fileUrl&&(de=Me.fileUrl)}de?(typeof window.open=="function"&&window.open(de,"_blank","noopener,noreferrer"),Ae=`已打开「${H}」。`):Ae=`文档「${H}」暂未关联可访问文件。`}catch(Me){Ae=`文档「${H}」读取失败：${Me instanceof Error?Me.message:String(Me)}`}Qe()})}),e.querySelectorAll("[data-briefing-period]").forEach(q=>{q.addEventListener("click",()=>{V=q.dataset.briefingPeriod??"today",Qe()})}),e.querySelectorAll("[data-go-alarm-id]").forEach(q=>{q.addEventListener("click",()=>{const C=q.dataset.goAlarmId??"";window.location.hash=C?`#alarms?alarm=${encodeURIComponent(C)}`:"#alarms"})}),e.querySelectorAll("[data-go-wo-id]").forEach(q=>{q.addEventListener("click",()=>{const C=q.dataset.goWoId??"";window.location.hash=C?`#alarms?wo=${encodeURIComponent(C)}`:"#alarms"})}),e.querySelector("[data-release-override]")?.addEventListener("click",q=>{const C=q.currentTarget.dataset.releaseOverride;C&&(T.delete(C),Qe())}),e.querySelectorAll("[data-zone-power]").forEach(q=>{q.addEventListener("click",C=>{C.stopPropagation();const H=q.dataset.zonePower,de=q.dataset.zoneVal==="true";if(!H)return;const Me=_.filter(me=>me.logicalZoneId===H&&me.category==="lighting").map(me=>me.id),De=_.filter(me=>me.logicalZoneId===H&&me.category==="hvac").map(me=>me.id);Me.length?je(Me,"lighting.power",de):De.length&&je(De,"hvac.power",de)})}),e.querySelectorAll("[data-locate-device]").forEach(q=>{q.addEventListener("click",()=>{const C=q.dataset.locateDevice;C&&(ye=C,Ie=!0,$=!1,Qe())})}),e.querySelectorAll("[data-go-alarms]").forEach(q=>{q.addEventListener("click",()=>{window.location.hash="#alarms"})}),e.querySelectorAll("[data-go-analysis]").forEach(q=>{q.addEventListener("click",()=>{const C=q.dataset.goAnalysis||"energy";window.location.hash=`#analysis?cat=${encodeURIComponent(C)}`})}),e.querySelectorAll("[data-go-timeseries]").forEach(q=>{q.addEventListener("click",()=>{const C=q.dataset.goTimeseries||"";window.location.hash=`#analysis?tab=timeseries&device=${encodeURIComponent(C)}`})}),e.querySelectorAll("[data-toggle-briefing]").forEach(q=>{q.addEventListener("click",C=>{C.stopPropagation(),ke=!ke,ke&&(c=!1,$=!1),Qe()})}),e.querySelector("[data-export-briefing]")?.addEventListener("click",()=>{const q=_.filter(Ce=>Ce.connectivity==="online").length,C=pe.filter(Ce=>Ce.status==="active").length,H=Ft(q),de=[`PACOM Station ${H.periodTitle}（${te(L)}）`,`生成时间：${new Date().toLocaleString("zh-CN")}`,H.weatherLine,`${H.energyLabel}：${H.energyValue}`,`均温：${H.tempDisplay}`,`设备在线：${q}/${_.length}（离线 ${H.offlineCount} 台）`,`待处理告警：${C} 条`,`人工覆盖中：${H.overrideCount} 台 ｜ 未结工单：${H.openWorkOrderCount} 项`].join(`
`),Me=new Blob([de],{type:"text/plain;charset=utf-8;"}),De=URL.createObjectURL(Me),me=document.createElement("a");me.href=De,me.download=H.filename,me.click(),URL.revokeObjectURL(De)}),e.querySelectorAll("[data-ctrl-cmd]").forEach(q=>{q.addEventListener("click",()=>{if(!ye||!q.dataset.ctrlCmd)return;const C=q.dataset.ctrlVal??"",H=C==="true"?!0:C==="false"?!1:Number(C);je([ye],q.dataset.ctrlCmd,H)})}),e.querySelector("[data-ctrl-slider]")?.addEventListener("change",q=>{const C=q.currentTarget;!ye||!C.dataset.ctrlSlider||je([ye],C.dataset.ctrlSlider,Number(C.value))}),e.querySelectorAll("[data-batch-cmd]").forEach(q=>{q.addEventListener("click",()=>{const C=Array.from(F),H=q.dataset.batchVal??"",de=H==="true"?!0:H==="false"?!1:H;je(C,q.dataset.batchCmd,de)})}),e.querySelectorAll("[data-ack-alarm]").forEach(q=>{q.addEventListener("click",async()=>{if(!q.dataset.ackAlarm||L.level!=="floor"||!d)return;const C=L.floorId,H=O;try{await t.acknowledgeAlarm(q.dataset.ackAlarm,"首页快速确认");const de=await t.listAlarms(C);if(ve||H!==O||L.level!=="floor"||L.floorId!==C)return;pe=de.filter(Me=>Me.floorId===C),J=null,Qe()}catch(de){if(ve||H!==O)return;J=fe(de,"告警确认"),Qe()}})}),e.querySelectorAll("[data-canvas-layer]").forEach(q=>{q.addEventListener("click",()=>{const C=q.dataset.canvasLayer;C&&(Y=C,Qe())})}),e.querySelectorAll("[data-zoom]").forEach(q=>{q.addEventListener("click",()=>{const C=q.dataset.zoom;C==="in"?re=Math.min(2.6,Number((re+.2).toFixed(2))):C==="out"?re=Math.max(.6,Number((re-.2).toFixed(2))):(re=1,ze=0,Je=0),dt()})}),e.querySelector('[data-role="elevation-scrubber"]')?.addEventListener("wheel",q=>{q.preventDefault();const C=L;if(C.level!=="building"&&C.level!=="floor")return;const H=x(C.buildingId),de=[...w?[{level:"building",projectId:C.projectId,buildingId:C.buildingId}]:[],...H.map(me=>({level:"floor",projectId:C.projectId,buildingId:C.buildingId,floorId:me.id}))],Me=de.findIndex(me=>me.level==="building"?C.level==="building":me.level==="floor"&&C.level==="floor"&&me.floorId===C.floorId);if(Me<0)return;const De=Math.max(0,Math.min(de.length-1,Me+(q.deltaY>0?1:-1)));De!==Me&&de[De]&&ge(de[De])},{passive:!1});const P=e.querySelector('[data-role="canvas-stage"]');if(P&&!W){let q=!1,C=!1,H=0,de=0,Me=0,De=0;P.addEventListener("pointerdown",Ce=>{Ce.target?.closest("button, [data-filter-zone], input, select, .pacom-drawer, .pacom-hud-search-wrap")||(q=!0,C=!1,H=Ce.clientX,de=Ce.clientY,Me=ze,De=Je,P.classList.add("is-panning"),P.setPointerCapture?.(Ce.pointerId))}),P.addEventListener("pointermove",Ce=>{if(!q)return;const Ge=Ce.clientX-H,Fe=Ce.clientY-de;(Math.abs(Ge)>3||Math.abs(Fe)>3)&&(C=!0),ze=Me+Ge,Je=De+Fe,dt()});const me=()=>{q&&(q=!1,P.classList.remove("is-panning"),!C&&($||c||ke)&&($=!1,c=!1,ke=!1,Qe()))};P.addEventListener("pointerup",me),P.addEventListener("pointercancel",me),P.addEventListener("wheel",Ce=>{Ce.preventDefault();const Ge=Ce.deltaY<0?.12:-.12;re=Math.max(.6,Math.min(2.6,Number((re+Ge).toFixed(2)))),dt()},{passive:!1}),P.addEventListener("dblclick",Ce=>{Ce.target?.closest("button")||(re=1,ze=0,Je=0,dt())})}else e.querySelector(".pacom-spatial-stage")?.addEventListener("click",q=>{q.target?.closest("button, [data-filter-zone], input, select, .pacom-hud-search-wrap, .pacom-space-popover, .pacom-briefing-pop")||($||c||ke)&&($=!1,c=!1,ke=!1,Qe())})}const Nt=U=>{U.key==="Escape"&&(c||ke||$||Ie)&&(c=!1,ke=!1,$=!1,Ie=!1,Qe())};return e.addEventListener("keydown",Nt),await ge(L,!0),()=>{ve=!0,O+=1,He&&(He(),He=null),e.removeEventListener("keydown",Nt)}}const Cl=new Set(["lighting","hvac","alarm_rules"]),Ao={lighting:"照明",hvac:"暖通",alarm_rules:"告警",cbm:"工时维保"},wn=[{id:"comfort",title:"舒适优先",badge:"100% 准点达温",desc:"所有功能区在入驻时刻前全部达到设定温度，适合重要接待与精密实验时段。",estSaving:"预计节能 4%–6%",predictedStart:"08:02（提前 28 分钟）",savedHours:"2.4 小时"},{id:"balanced",title:"均衡节能（推荐）",badge:"动态预冷/预热",desc:"结合室外气象与历史热特性智能推迟开机，兼顾实验与办公舒适度。",estSaving:"预计节能 10%–14%",predictedStart:"08:12（推迟 18 分钟）",savedHours:"6.5 小时"},{id:"savings",title:"极致节能",badge:"无人区零新风",desc:"优先保障核心有人员区域，非占用区自动切入值守温区并降低新风负荷。",estSaving:"预计节能 16%–22%",predictedStart:"08:21（推迟 27 分钟）",savedHours:"10.8 小时"}];function ql(e){const t=new Set;for(const n of e.actions)n.command.startsWith("lighting")?t.add("照明"):n.command.startsWith("hvac")?t.add("暖通"):t.add("综合");return Array.from(t)}function Dl(e,t,n){const o=n?"var(--pacom-accent-solid)":"var(--pacom-text-muted)";return`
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
  `}function Co(e,t){return e?t.startsWith("lighting.")&&e.category!=="lighting"?{ok:!1,error:`设备「${e.name}」不支持照明指令（${t}）。`}:t.startsWith("hvac.")&&e.category!=="hvac"?{ok:!1,error:`设备「${e.name}」不支持暖通空调指令（${t}）。`}:e.category!=="lighting"&&e.category!=="hvac"?{ok:!1,error:`设备「${e.name}」为只读或基础设施类型，不支持场景控制指令。`}:{ok:!0}:{ok:!1,error:"目标设备不存在或不属于当前目标楼层。"}}function ns(e){return e?.category==="hvac"?[{value:"hvac.setpoint",label:"空调设温 (°C)",defaultVal:"24"}]:e?.category==="lighting"?[{value:"lighting.dimming",label:"照明调光 (%)",defaultVal:"60"},{value:"lighting.power",label:"照明开关 (true/false)",defaultVal:"true"}]:[{value:"lighting.dimming",label:"照明调光 (%)",defaultVal:"60"},{value:"lighting.power",label:"照明开关 (true/false)",defaultVal:"true"},{value:"hvac.setpoint",label:"空调设温 (°C)",defaultVal:"24"}]}function xn(e){const n=ns(e)[0];return{deviceId:e?.id??"",command:n.value,targetValue:n.defaultVal}}function qo(e){return e.receipts.length?e.receipts.some(t=>t.status==="timeout"||t.status==="failed"||t.status==="rejected")?"timeout":e.receipts.every(t=>t.status==="verified_success")?"verified":"pending":"pending"}function Bl(e,t){const n=t.trim();if(e==="lighting.power"){const l=n.toLowerCase();return l==="true"?{ok:!0,value:!0}:l==="false"?{ok:!0,value:!1}:{ok:!1,error:"照明开关目标值仅支持 true 或 false。"}}if(e==="lighting.dimming"){if(!n)return{ok:!1,error:"照明调光目标值不能为空，请输入 0–100 的数值。"};const l=Number(n);return Number.isFinite(l)?l<0||l>100?{ok:!1,error:`照明调光目标值 ${l} 超出允许范围（0–100%）。`}:{ok:!0,value:l}:{ok:!1,error:`无效的照明调光目标值「${n}」，请输入 0–100 的数值。`}}if(e==="hvac.setpoint"){if(!n)return{ok:!1,error:"空调设定温度不能为空，请输入 16–32°C 的数值。"};const l=Number(n);return Number.isFinite(l)?l<16||l>32?{ok:!1,error:`空调设定温度 ${l}°C 超出允许范围（16–32°C）。`}:{ok:!0,value:l}:{ok:!1,error:`无效的空调设定温度「${n}」，请输入 16–32°C 的数值。`}}if(!n)return{ok:!1,error:`指令 ${e} 的目标值不能为空。`};const o=Number(n);return Number.isFinite(o)?{ok:!0,value:o}:{ok:!1,error:`指令 ${e} 的目标值「${n}」无效。`}}function zl(e,t){const n=e.floors.find(d=>d.id===t);if(!n)return t;const o=e.buildings.find(d=>d.id===n.buildingId);return[(o?e.projects.find(d=>d.id===o.projectId):void 0)?.name,o?.name,n.name].filter(Boolean).join(" / ")}function os(e,t){const n=e.floors.find(l=>l.id===t);return n?e.buildings.find(l=>l.id===n.buildingId)?.projectId??"":""}function Do(e,t){if(t.level==="floor"&&e.floors.some(d=>d.id===t.floorId)){const d=e.floors.find(m=>m.id===t.floorId),r=e.buildings.find(m=>m.id===d.buildingId);return{projectId:r?.projectId??"",scopeFloorIds:[d.id],defaultCreateFloorId:d.id,scopeLabel:[r?.name,d.name].filter(Boolean).join(" ")||d.name}}if(t.level==="building"&&e.buildings.some(d=>d.id===t.buildingId)){const d=e.buildings.find(u=>u.id===t.buildingId),r=e.floors.filter(u=>u.buildingId===d.id).map(u=>u.id);return{projectId:d.projectId,scopeFloorIds:r,defaultCreateFloorId:r[0]??"",scopeLabel:d.name}}if(t.level==="project"&&e.projects.some(d=>d.id===t.projectId)){const d=e.projects.find(m=>m.id===t.projectId),r=new Set(e.buildings.filter(m=>m.projectId===d.id).map(m=>m.id)),u=e.floors.filter(m=>r.has(m.buildingId)).map(m=>m.id);return{projectId:d.id,scopeFloorIds:u,defaultCreateFloorId:u[0]??"",scopeLabel:d.name}}const n=e.floors.map(d=>d.id),o=n[0]??"";return{projectId:o?os(e,o):e.projects[0]?.id??"",scopeFloorIds:n,defaultCreateFloorId:o,scopeLabel:e.projects.length>1?`全部项目（${e.projects.length}）`:e.projects[0]?.name??"当前范围"}}const Sn={projectId:"",calendar:{projectId:"",version:1,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:""},rules:[]};async function Rl(e,t,n){let o=qa(),l=!1,d="";const r=await t.getSpatialTree(),u=Ht(r,n.scope);let m=Do(u,o),h=m.projectId,b=m.scopeFloorIds,v=m.defaultCreateFloorId,w=m.scopeLabel,f=[],L=Sn,A=[];const $=new Map;let c=[],K=0,ee=!1,E=!1,j="",ne="manual",ue="balanced",Ee="all",le=null,Le="",ye=!1,Ie="",xe="",Ae=!1,ke=!1,V="all",Y=null,Q="",T="",F=[{id:"ov-hvac-01",name:"东侧实验区 FCU-01",reason:"现场手动设为 22.5°C（剩 2h 18m 自动释放）"}];const _=[{id:"cmd-1",at:"今日 12:15",source:"自动排程",device:"西侧办公区主照明",action:"调光 → 50%",status:"verified"},{id:"cmd-2",at:"今日 10:42",source:"条件联动",device:"东侧实验区 FCU-01",action:"节能设定 → 24.5°C",status:"overridden"},{id:"cmd-3",at:"今日 08:12",source:"自动排程",device:"当前楼层空调机组",action:"OSS 动态预冷启动",status:"verified"},{id:"cmd-4",at:"昨日 21:30",source:"自动排程",device:"西侧办公区 VAV-02",action:"夜间关停",status:"timeout"}],pe=[{id:"cbm-fcu-01",name:"FCU 滤网清洗与风机轴承检查",equipment:"东侧实验区 FCU-01",runtimeHours:482,thresholdHours:500,enabled:!0,lastReset:"2026-09-14（CMMS 关单自动重置）"},{id:"cbm-vav-02",name:"VAV 执行器行程标定与风阀巡检",equipment:"西侧办公区 VAV-02",runtimeHours:310,thresholdHours:600,enabled:!0,lastReset:"2026-10-02（CMMS 关单自动重置）"}];let Se=[];function Oe(){return v?$.get(v)??[]:[]}function Ne(){return[{id:"sch-morning",name:"工作日早间预冷与公区启动",windowLabel:`周一至周五 ｜ ${L.calendar.workdayStart} – ${L.calendar.workdayEnd}（节假日跳过）`,scope:`${w} 全部空调与公区照明`,ossManaged:!0,startHour:8.5,endHour:18.5,enabled:!0},{id:"sch-noon",name:"午间办公区柔光节能（50%）",windowLabel:"周一至周五 ｜ 12:15 – 13:45",scope:`${w} 开放办公区照明`,ossManaged:!1,startHour:12.25,endHour:13.75,enabled:!0},{id:"sch-night",name:"夜间值守巡检与非必要回路关闭",windowLabel:`每日 ｜ ${L.calendar.nightGuardStart} – 次日 ${L.calendar.nightGuardEnd}`,scope:`${w} 非实验室区域`,ossManaged:!1,startHour:21.5,endHour:6.5,enabled:!0}]}let W=[];async function J(){const O=++K,re=[...b],ze=h;E=!0,c.forEach(x=>x()),c=[];const[Je,He,ve]=await Promise.all([Promise.allSettled(re.map(x=>t.listScenes(x))),ze?t.getRuntimeSettings(ze).catch(()=>Sn):Promise.resolve(Sn),Promise.allSettled(re.map(x=>t.getFloorDevices(x)))]);if(O!==K)return;const fe=new Map;Je.forEach(x=>{if(x.status==="fulfilled")for(const I of x.value)fe.has(I.id)||fe.set(I.id,I)}),f=Array.from(fe.values()),L=He,j=ze,$.clear();const S=[];re.forEach((x,I)=>{const N=ve[I],te=N?.status==="fulfilled"?N.value:[];$.set(x,te),S.push(...te)}),A=S,(!v||!re.includes(v))&&(v=re[0]??"");const ae=Oe();Se=[xn(ae[0])],W=Ne(),E=!1;for(const x of re){const I=t.subscribeFloorEvents(x,async N=>{if(!(ee||O!==K)&&N.type==="control.receipt.updated"&&le?.batchId===N.batchId){const te=await t.getControlBatch(N.batchId);if(ee||O!==K)return;le=te;const y=_.find(Z=>Z.batchId===N.batchId);y&&(y.status=qo(te)),B()}});c.push(I)}}await J();function B(){const O=Le.trim().toLowerCase(),re=O?f.filter(y=>`${y.name} ${y.description}`.toLowerCase().includes(O)):f,ze=L.rules.filter(y=>Cl.has(y.category)),Je=Ee==="all"?ze:Ee==="cbm"?[]:ze.filter(y=>y.category===Ee),He=Ee==="all"||Ee==="cbm",ve=V==="issues"?_.filter(y=>y.status!=="verified"):_,fe=wn.find(y=>y.id===ue)??wn[1],S=n.scope.canControlDevices,ae=n.scope.canEditScenes,x=n.scope.canEditSettings,I=n.scope.activeOverrides.find(y=>y.module==="settings"&&y.status==="active");e.innerHTML=`
      <div class="pacom-shell" style="position:relative;">
        <header class="pacom-header">
          <div class="pacom-header-top">
            <div class="pacom-title-group">
              <h1 class="pacom-title">场景</h1>
              ${sa({tree:u,session:n,scope:o,isOpen:l,searchKeyword:d})}
            </div>

            <div class="pacom-header-meta">
              ${ne==="rules"?x?I?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>':""}
              <button type="button" class="pacom-badge ${F.length>0?"pacom-badge--warning":"pacom-badge--online"}" style="border:0; cursor:pointer; height:26px; padding:0 10px;" data-toggle-overrides="1" title="安全优先级：人工覆盖 > 快捷场景 > 条件联动 > 排程与节能">
                ${F.length>0?`人工覆盖中：${F.length} 台 ${oe("chevron-down",12)}`:`全部自动托管 ${oe("check",12)}`}
              </button>
              <button type="button" class="pacom-btn ${ke?"pacom-btn--primary":""}" data-toggle-cmdlog="1">执行日志（${_.length}）</button>
              ${ne==="manual"?`<button class="pacom-btn pacom-btn--primary" data-toggle-create="1" ${ae?"":"disabled"}>${ye?"收起表单":"+ 新建场景"}</button>`:ne==="schedule_oss"?'<button class="pacom-btn" data-go-settings="1">调整工作日历 →</button>':""}
            </div>
          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="场景分类">
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${ne==="manual"}" data-scene-tab="manual">快捷场景（${f.length}）</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${ne==="schedule_oss"}" data-scene-tab="schedule_oss">排程与节能</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${ne==="rules"}" data-scene-tab="rules">条件联动（${ze.length+pe.length}）</button>
          </nav>
        </header>

        ${Ae?`
            <div class="pacom-briefing-pop" style="width:380px;" role="dialog" aria-label="人工覆盖设备管理">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <div>
                  <strong style="font-size:14px; font-weight:500;">人工覆盖中设备（${F.length}）</strong>
                  <div class="pacom-row-sub">自动排程与节能策略已暂停，释放后恢复托管</div>
                </div>
                <button type="button" class="pacom-drawer-close" data-toggle-overrides="1" aria-label="关闭">${oe("x",16)}</button>
              </div>
              ${F.length===0?'<div class="pacom-info-banner">当前无人工覆盖设备，所有可控设备均按自动策略运行。</div>':F.map(y=>`
                        <div class="pacom-receipt-item">
                          <div>
                            <div style="font-weight:500; font-size:13px;">${a(y.name)}</div>
                            <div class="pacom-row-sub">${a(y.reason)}</div>
                          </div>
                          <button type="button" class="pacom-btn" data-release-one="${a(y.id)}" ${S?"":"disabled"}>恢复自动</button>
                        </div>`).join("")}
              ${F.length>0?`<button type="button" class="pacom-btn pacom-btn--primary" data-release-all-overrides="1" ${S?"":"disabled"}>一键全部恢复自动策略</button>`:""}
            </div>`:""}

        ${ke?`
            <aside class="pacom-drawer-side" role="dialog" aria-label="策略指令执行流水">
              <div style="padding:14px 18px; border-bottom:var(--hw) solid var(--pacom-border-subtle); display:flex; justify-content:space-between; align-items:center; gap:8px;">
                <div>
                  <strong style="font-size:15px; font-weight:500;">策略执行日志（Viewing Commands）</strong>
                  <div class="pacom-row-sub">自动排程、联动与场景下发的实时回读流水</div>
                </div>
                <button type="button" class="pacom-drawer-close" data-toggle-cmdlog="1" aria-label="关闭执行日志">${oe("x",16)}</button>
              </div>
              <div style="padding:10px 18px; border-bottom:var(--hw) solid var(--pacom-border-subtle); display:flex; justify-content:space-between; align-items:center;">
                <div class="pacom-tabs">
                  <button class="pacom-tab" aria-selected="${V==="all"}" data-log-filter="all">全部（${_.length}）</button>
                  <button class="pacom-tab" aria-selected="${V==="issues"}" data-log-filter="issues">异常与被覆盖</button>
                </div>
                <span class="pacom-row-sub">共 ${ve.length} 条</span>
              </div>
              <div style="flex:1; overflow-y:auto; padding:12px 18px; display:flex; flex-direction:column; gap:8px;">
                ${ve.map(y=>`
                    <div class="pacom-receipt-item" style="align-items:flex-start;">
                      <div style="display:flex; flex-direction:column; gap:2px;">
                        <div style="display:flex; align-items:center; gap:6px;">
                          <strong style="font-size:13px;">${a(y.device)}</strong>
                          <span class="pacom-badge pacom-badge--neutral">${a(y.source)}</span>
                        </div>
                        <span class="pacom-row-sub">${a(y.action)} ｜ ${a(y.at)}</span>
                      </div>
                      <span class="pacom-badge ${y.status==="verified"?"pacom-badge--online":y.status==="pending"?"pacom-badge--accent":y.status==="overridden"?"pacom-badge--warning":"pacom-badge--critical"}">
                        ${y.status==="verified"?"回读确认":y.status==="pending"?"等待回读":y.status==="overridden"?"覆盖跳过":"执行异常/超时"}
                      </span>
                    </div>`).join("")}
              </div>
            </aside>`:""}

        <div class="pacom-content-page" style="padding:6px 4px 28px;">
          ${Q?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${a(Q)}</span></div>`:""}
          ${T?`<div class="pacom-alert-banner">${a(T)}</div>`:""}

          ${ne==="manual"?`
              ${le?`
                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <div style="display:flex; align-items:center; gap:8px;">
                        <h2 class="pacom-section-title">最近执行逐设备回执</h2>
                        <span class="pacom-badge pacom-badge--accent">批次 ${a(le.batchId)}</span>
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
                            ${le.receipts.map(y=>`
                                <tr>
                                  <td><code style="font-size:12px;">${a(y.deviceId)}</code></td>
                                  <td>${a(y.command)}</td>
                                  <td>${a(String(y.targetValue))}${y.errorMessage?`<div class="pacom-row-sub" style="color:var(--pacom-status-critical);">${a(y.errorMessage)}</div>`:""}</td>
                                  <td>
                                    <span class="pacom-badge ${y.status==="verified_success"?"pacom-badge--online":y.status==="timeout"?"pacom-badge--critical":"pacom-badge--accent"}">${a(y.status)}</span>
                                  </td>
                                </tr>`).join("")}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </section>`:""}

              ${ye?(()=>{const y=Oe();return`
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
                              <select class="pacom-select" name="createFloorId" data-create-floor aria-label="目标楼层" ${E?"disabled":""}>
                                ${b.map(Z=>`<option value="${a(Z)}" ${Z===v?"selected":""}>${a(zl(u,Z))}</option>`).join("")}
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
                          <input class="pacom-input" name="description" value="${a(xe)}" placeholder="联动效果说明" required />
                        </div>
                      </div>
                      <div class="pacom-setting-row" style="flex-direction:column; align-items:stretch; gap:8px;">
                        <div style="display:flex; justify-content:space-between; align-items:center;">
                          <span class="pacom-setting-title">联动动作列表（${Se.length} 条）</span>
                          <button type="button" class="pacom-btn" data-add-draft-action="1" ${E||y.length===0?"disabled":""}>+ 添加动作行</button>
                        </div>
                        ${y.length===0?'<div class="pacom-info-banner">当前目标楼层暂无可控设备，无法添加场景动作。</div>':Se.map((Z,$e)=>{const ge=y.find(X=>X.id===Z.deviceId)??y[0],be=ns(ge);return`
                            <div style="display:grid; grid-template-columns:1.2fr 1fr 110px auto; gap:8px; align-items:center;">
                              <select class="pacom-select" name="draftDevice-${$e}" data-draft-dev="${$e}" aria-label="目标设备" ${E?"disabled":""}>
                                ${y.map(X=>`<option value="${a(X.id)}" ${X.id===Z.deviceId?"selected":""}>${a(X.name)}</option>`).join("")}
                              </select>
                              <select class="pacom-select" name="draftCommand-${$e}" data-draft-cmd="${$e}" aria-label="执行指令" ${E?"disabled":""}>
                                ${be.map(X=>`<option value="${X.value}" ${Z.command===X.value?"selected":""}>${a(X.label)}</option>`).join("")}
                              </select>
                              <input class="pacom-input" name="draftTargetValue-${$e}" data-draft-val="${$e}" value="${a(Z.targetValue)}" placeholder="目标值" aria-label="目标值" ${E?"disabled":""} />
                              <button type="button" class="pacom-btn pacom-btn--ghost" data-del-draft-action="${$e}" ${Se.length<=1?"disabled":""}>移除</button>
                            </div>`}).join("")}
                      </div>
                      <div class="pacom-setting-row" style="justify-content:flex-end;">
                        <button class="pacom-btn" type="button" data-toggle-create="1">取消</button>
                        <button class="pacom-btn pacom-btn--primary" type="submit" ${!ae||E||!v||y.length===0?"disabled":""}>保存场景</button>
                      </div>
                    </form>
                  </section>`})():""}

              <div class="pacom-table-toolbar" style="padding:0; border:0;">
                <input class="pacom-input" name="sceneSearch" style="max-width:300px;" data-scene-search placeholder="搜索快捷场景名称或说明…" value="${a(Le)}" aria-label="搜索快捷场景" />
                <span class="pacom-row-sub">共 ${re.length} 个一键场景</span>
              </div>

              <div style="display:grid; grid-template-columns:repeat(auto-fill,minmax(320px,1fr)); gap:14px;">
                ${re.length===0?'<div class="pacom-card" style="grid-column:1/-1;"><div class="pacom-empty-state"><strong>暂无匹配场景</strong><span>可清空搜索条件或点击右上角新建快捷场景。</span></div></div>':re.map(y=>{const Z=ql(y),$e=y.actions.slice(0,3).map(ge=>{const be=A.find(je=>je.id===ge.deviceId)?.name.replace(/^东侧实验区\s*|^西侧办公区\s*/,"")??ge.deviceId,X=ge.command==="lighting.dimming"?`亮度 ${ge.targetValue}%`:ge.command==="hvac.setpoint"?`设温 ${ge.targetValue}°C`:ge.targetValue?"开启":"关闭";return`<span class="pacom-badge pacom-badge--neutral">${a(be)} → ${a(X)}</span>`}).join("");return`
                            <section class="pacom-card" style="gap:10px;">
                              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                                <strong style="font-size:15px; font-weight:500;">${a(y.name)}</strong>
                                <div style="display:flex; gap:4px; flex-wrap:wrap;">
                                  ${Z.map(ge=>`<span class="pacom-badge pacom-badge--accent">${a(ge)}</span>`).join("")}
                                  <span class="pacom-badge pacom-badge--neutral">${y.actions.length} 动作</span>
                                </div>
                              </div>
                              <p style="margin:0; font-size:13px; color:var(--pacom-text-secondary); line-height:20px;">${a(y.description)}</p>
                              <div style="display:flex; gap:6px; flex-wrap:wrap;">${$e}</div>
                              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle); margin-top:auto;">
                                <div class="pacom-row-sub">
                                  最近执行：${a(y.lastExecutedAt?y.lastExecutedAt.slice(5,16).replace("T"," "):"尚未执行")}
                                </div>
                                <button class="pacom-btn pacom-btn--primary" data-exec-scene="${a(y.id)}" ${S?"":"disabled"}>一键执行</button>
                              </div>
                            </section>`}).join("")}
              </div>`:ne==="schedule_oss"?`
                <div class="pacom-kpi-strip pacom-kpi-strip--3" role="region" aria-label="优化启停运行状态">
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">当前优化启停模式</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${fe.title}</div>
                    <span class="pacom-kpi-delta">${fe.estSaving}</span>
                  </div>
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">明日预测预启动时刻</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${fe.predictedStart}</div>
                    <span class="pacom-kpi-delta">结合室外气象与热惯性动态计算</span>
                  </div>
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">本周累计节省运行工时</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${fe.savedHours}</div>
                    <span class="pacom-kpi-delta">当前人工覆盖挂起：${F.length} 台</span>
                  </div>
                </div>

                <section class="pacom-section">
                  <div class="pacom-section-head">
                    <h2 class="pacom-section-title">智能启停节能策略（OSS）</h2>
                    <span class="pacom-row-sub">作用于下方标记为「OSS 托管」的排程</span>
                  </div>
                  <div class="pacom-mode-grid">
                    ${wn.map(y=>`
                      <button type="button" class="pacom-mode-card" aria-pressed="${ue===y.id}" data-oss-mode="${y.id}" ${S?"":"disabled"}>
                        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                          <strong style="font-size:15px; font-weight:500;">${y.title}</strong>
                          <span class="pacom-badge ${ue===y.id?"pacom-badge--online":"pacom-badge--neutral"}">${ue===y.id?"当前生效":y.badge}</span>
                        </div>
                        <span class="pacom-setting-desc">${y.desc}</span>
                        <span class="pacom-row-sub" style="margin-top:4px; color:var(--pacom-text-primary); font-weight:500;">${y.estSaving}</span>
                      </button>`).join("")}
                  </div>
                </section>

                <section class="pacom-section">
                  <div class="pacom-section-head">
                    <h2 class="pacom-section-title">${a(w)} 自动排程时间表</h2>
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
                          ${W.map(y=>`
                              <tr>
                                <td>
                                  <div style="font-weight:500; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                    <span>${a(y.name)}</span>
                                    ${y.ossManaged?'<span class="pacom-badge pacom-badge--accent">OSS 托管</span>':""}
                                  </div>
                                  <div class="pacom-row-sub">${a(y.windowLabel)}</div>
                                </td>
                                <td>${Dl(y.startHour,y.endHour,y.enabled)}</td>
                                <td><span class="pacom-row-sub">${a(y.scope)}</span></td>
                                <td>
                                  <div style="display:flex; justify-content:flex-end; align-items:center; gap:8px;">
                                    <span class="pacom-row-sub">${y.enabled?"已启用":"已暂停"}</span>
                                    <button
                                      type="button"
                                      class="pacom-switch"
                                      role="switch"
                                      aria-checked="${y.enabled}"
                                      aria-label="切换排程 ${a(y.name)}"
                                      data-toggle-schedule="${a(y.id)}"
                                      ${S?"":"disabled"}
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
                </section>`:`
                <section class="pacom-section">
                  <div class="pacom-section-head">
                    <h2 class="pacom-section-title">事件、传感联动与工时维保规则（IF → THEN / CBM）</h2>
                    <div class="pacom-count-pills" role="group" aria-label="按系统筛选规则">
                      ${["all","lighting","hvac","alarm_rules","cbm"].map(y=>{const Z=y==="all"?"全部":Ao[y]??y,$e=y==="all"?ze.length+pe.length:y==="cbm"?pe.length:ze.filter(ge=>ge.category===y).length;return`
                            <button type="button" class="pacom-count-pill" aria-pressed="${Ee===y}" data-rule-cat="${y}">
                              <span>${Z}</span><span class="pacom-count-num">${$e}</span>
                            </button>`}).join("")}
                    </div>
                  </div>
                  <div class="pacom-settings-card">
                    ${Je.map(y=>{const Z=Y===y.id;return`
                          <div class="pacom-setting-row" style="flex-direction:column; align-items:stretch; gap:10px;">
                            <div style="display:flex; align-items:center; justify-content:space-between; gap:16px; flex-wrap:wrap;">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">
                                  <span class="pacom-badge pacom-badge--accent">${a(Ao[y.category]??y.category)}</span>
                                  <span>${a(y.name)}</span>
                                  <span class="pacom-badge pacom-badge--neutral">v${y.version}</span>
                                </span>
                                <span class="pacom-setting-desc">${a(y.summary)} ｜ 范围：${a(y.scopeLabel)} ｜ 回执：${a(y.receiptSummary??"已同步")}</span>
                              </div>
                              <div class="pacom-setting-control">
                                <button type="button" class="pacom-btn pacom-btn--ghost" data-expand-rule="${a(y.id)}">${Z?"收起逻辑":"查看逻辑"}</button>
                                <span class="pacom-row-sub">${y.enabled?"已启用":"已停用"}</span>
                                <button
                                  type="button"
                                  class="pacom-switch"
                                  role="switch"
                                  aria-checked="${y.enabled?"true":"false"}"
                                  aria-label="切换 ${a(y.name)}"
                                  data-toggle-strategy-rule="${a(y.id)}"
                                  data-rule-ver="${y.version}"
                                  data-rule-next="${!y.enabled}"
                                  ${x?"":"disabled"}
                                >
                                  <span class="pacom-switch-thumb"></span>
                                </button>
                              </div>
                            </div>
                            ${Z?`
                                <div class="pacom-control-box" style="gap:6px; font-size:12px;">
                                  <div><strong>IF 触发条件：</strong>${y.category==="hvac"?"室外气象/室内 CO₂ 连续 10 分钟超出舒适基线":y.category==="lighting"?"功能区连续 15 分钟无人占用且照度 > 350 lx":"监测点连续 3 个心跳周期越限或断流"}</div>
                                  <div><strong>THEN 执行动作：</strong>自动下发边界内节能指令并等待网关逐设备回读（人工覆盖状态自动跳过）</div>
                                  <div class="pacom-row-sub">作用范围：${a(y.scopeLabel)} ｜ 当前版本：v${y.version} ｜ 最近同步：${a(y.receiptSummary??"已同步")}</div>
                                </div>`:""}
                          </div>`}).join("")}
                    ${He?pe.map(y=>{const Z=Math.min(100,Math.round(y.runtimeHours/y.thresholdHours*100));return`
                                <div class="pacom-setting-row">
                                  <div class="pacom-setting-meta" style="gap:6px;">
                                    <span class="pacom-setting-title">
                                      <span class="pacom-badge pacom-badge--online">工时维保 CBM</span>
                                      <span>${a(y.name)}</span>
                                      <span class="pacom-badge ${Z>=90?"pacom-badge--warning":"pacom-badge--neutral"}">${y.runtimeHours} / ${y.thresholdHours} h（${Z}%）</span>
                                    </span>
                                    <div class="pacom-progress-track" style="max-width:340px;">
                                      <div class="pacom-progress-fill" style="width:${Z}%; background:${Z>=90?"var(--pacom-status-warning)":"var(--pacom-status-online)"};"></div>
                                    </div>
                                    <span class="pacom-setting-desc">绑定设备：${a(y.equipment)} ｜ 上次重置：${a(y.lastReset)}</span>
                                  </div>
                                  <div class="pacom-setting-control">
                                    <span class="pacom-row-sub">${y.enabled?"监测中":"已停用"}</span>
                                    <button type="button" class="pacom-switch" role="switch" aria-checked="${y.enabled}" data-toggle-cbm="${a(y.id)}" aria-label="切换 ${a(y.name)}" ${x?"":"disabled"}>
                                      <span class="pacom-switch-thumb"></span>
                                    </button>
                                  </div>
                                </div>`}).join(""):""}
                  </div>
                </section>`}
        </div>
      </div>
    `,Da(e,{onToggle:()=>{l=!l,B(),l&&e.querySelector("[data-global-space-search]")?.focus()},onSearch:y=>{d=y,B();const Z=e.querySelector("[data-global-space-search]");Z&&(Z.focus(),Z.setSelectionRange(y.length,y.length))},onPick:y=>{o=y,l=!1,m=Do(u,y),h=m.projectId,b=m.scopeFloorIds,v=m.defaultCreateFloorId,w=m.scopeLabel,le=null,Q="",T="",E=!0,B(),J().then(()=>B())}}),e.querySelectorAll("[data-scene-tab]").forEach(y=>{y.addEventListener("click",()=>{ne=y.dataset.sceneTab??"manual",Q="",B()})}),e.querySelectorAll("[data-toggle-overrides]").forEach(y=>{y.addEventListener("click",()=>{Ae=!Ae,B()})}),e.querySelector("[data-release-all-overrides]")?.addEventListener("click",()=>{S&&(F=[],Q="已释放全部人工覆盖设备，自动节能策略已恢复托管。",B())}),e.querySelectorAll("[data-release-one]").forEach(y=>{y.addEventListener("click",()=>{if(!S)return;const Z=y.dataset.releaseOne;F=F.filter($e=>$e.id!==Z),Q="已恢复该设备的自动策略托管。",B()})}),e.querySelectorAll("[data-toggle-cmdlog]").forEach(y=>{y.addEventListener("click",()=>{ke=!ke,B()})}),e.querySelectorAll("[data-log-filter]").forEach(y=>{y.addEventListener("click",()=>{V=y.dataset.logFilter??"all",B()})}),e.querySelector("[data-close-batch]")?.addEventListener("click",()=>{le=null,B()}),e.querySelector("[data-go-settings]")?.addEventListener("click",()=>{window.location.hash="#settings"}),e.querySelectorAll("[data-oss-mode]").forEach(y=>{y.addEventListener("click",()=>{if(!S)return;const Z=y.dataset.ossMode;if(!Z)return;ue=Z;const $e=wn.find(ge=>ge.id===Z);Q=`已切换至「${$e?.title??Z}」模式（明日预测启动 ${$e?.predictedStart??""}）。`,B()})}),e.querySelectorAll("[data-toggle-schedule]").forEach(y=>{y.addEventListener("click",()=>{if(!S)return;const Z=y.dataset.toggleSchedule,$e=W.find(ge=>ge.id===Z);$e&&($e.enabled=!$e.enabled,Q=`排程「${$e.name}」已${$e.enabled?"恢复启用":"临时暂停"}。`,B())})}),e.querySelectorAll("[data-rule-cat]").forEach(y=>{y.addEventListener("click",()=>{Ee=y.dataset.ruleCat??"all",B()})}),e.querySelectorAll("[data-expand-rule]").forEach(y=>{y.addEventListener("click",()=>{const Z=y.dataset.expandRule??null;Y=Y===Z?null:Z,B()})}),e.querySelectorAll("[data-toggle-cbm]").forEach(y=>{y.addEventListener("click",()=>{if(!x)return;const Z=pe.find($e=>$e.id===y.dataset.toggleCbm);Z&&(Z.enabled=!Z.enabled,Q=`工时维保规则「${Z.name}」已${Z.enabled?"启用":"停用"}。`,B())})}),e.querySelectorAll("[data-toggle-strategy-rule]").forEach(y=>{y.addEventListener("click",async()=>{if(!(!x||E||j!==h)){T="";try{await t.toggleRuntimeRule(y.dataset.toggleStrategyRule,y.dataset.ruleNext==="true",Number(y.dataset.ruleVer));const Z=h,$e=Z?await t.getRuntimeSettings(Z):Sn;Z===h&&(L=$e,j=Z),Q="条件联动规则状态与版本回执已更新。",B()}catch(Z){T=Z instanceof Error?Z.message:String(Z),B()}}})}),e.querySelectorAll("[data-toggle-create]").forEach(y=>{y.addEventListener("click",()=>{!ae&&!ye||(ye=!ye,B())})}),e.querySelector("[data-create-floor]")?.addEventListener("change",y=>{const Z=y.currentTarget.value;if(b.includes(Z)){v=Z;const $e=Oe();Se=[xn($e[0])],T="",B()}});const N=e.querySelector('[data-role="new-scene-form"]');N?.querySelector('input[name="name"]')?.addEventListener("input",y=>{Ie=y.currentTarget.value}),N?.querySelector('input[name="description"]')?.addEventListener("input",y=>{xe=y.currentTarget.value}),e.querySelector("[data-add-draft-action]")?.addEventListener("click",()=>{if(!ae||E)return;const y=Oe();Se.push(xn(y[0])),B()}),e.querySelectorAll("[data-del-draft-action]").forEach(y=>{y.addEventListener("click",()=>{if(!ae)return;const Z=Number(y.dataset.delDraftAction);Se.length>1&&(Se.splice(Z,1),B())})}),e.querySelectorAll("[data-draft-dev]").forEach(y=>{y.addEventListener("change",()=>{if(!ae)return;const Z=Se[Number(y.dataset.draftDev)];if(!Z)return;Z.deviceId=y.value;const $e=Oe().find(ge=>ge.id===y.value);if($e&&!Co($e,Z.command).ok){const ge=xn($e);Z.command=ge.command,Z.targetValue=ge.targetValue}B()})}),e.querySelectorAll("[data-draft-cmd]").forEach(y=>{y.addEventListener("change",()=>{if(!ae)return;const Z=Se[Number(y.dataset.draftCmd)];Z&&(Z.command=y.value)})}),e.querySelectorAll("[data-draft-val]").forEach(y=>{y.addEventListener("change",()=>{if(!ae)return;const Z=Se[Number(y.dataset.draftVal)];Z&&(Z.targetValue=y.value)})}),e.querySelector("[data-scene-search]")?.addEventListener("input",y=>{const Z=y.currentTarget,$e=Z.selectionStart??Z.value.length;Le=Z.value,B();const ge=e.querySelector("[data-scene-search]");ge&&(ge.focus(),ge.setSelectionRange($e,$e))}),e.querySelectorAll("[data-exec-scene]").forEach(y=>{y.addEventListener("click",async()=>{if(!S)return;T="";const Z=f.find($e=>$e.id===y.dataset.execScene);try{le=await t.executeScene(y.dataset.execScene),await J(),_.unshift({id:`cmd-${Date.now()}`,batchId:le.batchId,at:"刚刚",source:"快捷场景",device:Z?.name??"快捷场景",action:`${le.receipts.length} 台设备联动下发`,status:qo(le)}),B()}catch($e){T=$e instanceof Error?$e.message:String($e),B()}})}),e.querySelector('[data-role="new-scene-form"]')?.addEventListener("submit",async y=>{if(y.preventDefault(),!ae||E)return;const Z=new FormData(y.currentTarget);Ie=String(Z.get("name")??Ie),xe=String(Z.get("description")??xe),T="";const $e=v,ge=$e?os(u,$e):"";if(!ge||!$e||!b.includes($e)){T="当前无可用的已授权项目或楼层，无法创建场景。",B();return}const be=Oe(),X=[];for(let je=0;je<Se.length;je++){const _e=Se[je];if(!_e.deviceId){T=`第 ${je+1} 条动作未选择有效目标设备。`,B();return}const dt=be.find(it=>it.id===_e.deviceId);if(!dt||dt.floorId&&dt.floorId!==$e){T=`第 ${je+1} 条动作的目标设备不属于当前目标楼层，请重新选择。`,B();return}const St=Co(dt,_e.command);if(!St.ok){T=`第 ${je+1} 条动作指令与设备能力不匹配：${St.error}`,B();return}const at=Bl(_e.command,_e.targetValue);if(!at.ok){T=`第 ${je+1} 条动作参数无效：${at.error}`,B();return}X.push({deviceId:_e.deviceId,command:_e.command,targetValue:at.value})}try{await t.createScene({projectId:ge,floorId:$e,name:Ie,description:xe,actions:X}),Ie="",xe="",await J(),ye=!1,Q=`快捷场景已保存（共绑定 ${X.length} 条联动动作）。`,B()}catch(je){T=je instanceof Error?je.message:String(je),B()}})}B();const R=()=>{ee||(ee=!0,K+=1,c.forEach(O=>O()),c=[])};return window.addEventListener("hashchange",R,{once:!0}),R}const Bo={calendar:{label:"工作时间",icon:"calendar",subtitle:"配置工作日作息时段、夜间值守窗口、法定节假日跳过与特殊例外日期。"},energy_weather:{label:"能耗计费",icon:"zap",subtitle:"维护室外气象数据源、计费与能效面积、电价计费模式及区域电网碳排放因子。"},guardrails:{label:"控制参数",icon:"shield-check",subtitle:"设定空调温区安全限值、人工覆盖自动释放时长、指令回读超时及默认参数模板。"},notifications:{label:"消息通知",icon:"bell",subtitle:"管理每日晨间简报、夜间静默免打扰、按工作组分流推送及超时自动派单规则。"}};function Un(e,t){return e.length===0?'<div class="pacom-empty-state"><strong>暂无关联策略项</strong><span>当前分类下尚未绑定后台规则。</span></div>':e.map(n=>`
      <div class="pacom-setting-row">
        <div class="pacom-setting-meta">
          <span class="pacom-setting-title">
            <span>${a(n.name)}</span>
            <span class="pacom-badge pacom-badge--neutral">v${n.version}</span>
            <span class="pacom-badge pacom-badge--accent">${a(n.scopeLabel)}</span>
          </span>
          <span class="pacom-setting-desc">${a(n.summary)} ｜ 回执：${a(n.receiptSummary??"已同步")}</span>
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
      </div>`).join("")}async function Pl(e,t,n){let o="calendar",l=qa(),d=!1,r="";const u=Ht(await t.getSpatialTree(),n.scope);function m(Q){return Q.level!=="all-projects"&&u.projects.some(T=>T.id===Q.projectId)?Q.projectId:u.projects[0]?.id??""}function h(Q=""){return{projectId:Q,calendar:{projectId:Q,version:1,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:""},rules:[]}}function b(Q){const T=u.projects.find(Ne=>Ne.id===Q)?.name??"当前项目",_=u.buildings.filter(Ne=>Ne.projectId===Q)[0],pe=_?u.floors.find(Ne=>Ne.buildingId===_.id):void 0,Se=_?`${T} / ${_.name}`:T,Oe=_&&pe?`${_.name} ${pe.name}`:Se;return[{id:"nr-1",groupName:"暖通运维组",scope:Se,severity:"严重与重要",channels:"短信 + 站内",enabled:!0},{id:"nr-2",groupName:"强电照明组",scope:Oe,severity:"仅严重告警",channels:"站内 + 邮件",enabled:!0},{id:"nr-3",groupName:"园区物业值班组",scope:`${T}（全项目）`,severity:"全部告警",channels:"站内横幅",enabled:!0}]}let v=m(l),w="",f=0,L=!1,A="",$=h(""),c=$.calendar.workdayStart,K=$.calendar.workdayEnd,ee=!0,E=[];const j=[{id:"sd-1",date:"2026-11-28",label:"实验室周末科研加班",mode:"保持工作日工况"}];let ne="flat";const ue=t.mode!=="demo",Ee={weatherSource:"regional_station",billingArea:"34656.3",tariffYuan:"0.86",tariffPeak:"1.18",tariffFlat:"0.78",tariffValley:"0.36",carbonFactor:"0.5271"},le={minTemp:"20",maxTemp:"27",overrideAutoRelease:"4h",readbackTimeoutSec:"10"},Le={enabled:!0,delayMin:"15",defaultGroup:"暖通运维组",deduplicate:!0},ye={dailyDigest:!0,dailyDigestTime:"08:30",quietHours:!0};let Ie=b(v),xe="",Ae="";async function ke(Q,T=!0){const F=++f;if(v=Q,w="",L=!!Q,A="",E=[],xe="",Ae="",Ie=b(Q),!Q){$=h(""),c=$.calendar.workdayStart,K=$.calendar.workdayEnd,L=!1,Y();return}T&&Y();try{const _=await t.getRuntimeSettings(Q);if(F!==f||v!==Q)return;$={..._,projectId:Q,calendar:{..._.calendar,projectId:Q}},w=Q,c=$.calendar.workdayStart,K=$.calendar.workdayEnd,L=!1,Y()}catch(_){if(F!==f||v!==Q)return;const pe=na(_);w="",$=h(""),L=!1,A=pe.status==="forbidden"?"当前账号无权查看该项目运行设置（403）":`运行设置加载失败：${pe.detail}`,Y()}}function V(){return`
      <aside class="pacom-unified-rail" aria-label="运行设置菜单">
        <div class="pacom-unified-group">
          ${["calendar","energy_weather","guardrails","notifications"].map(T=>{const F=Bo[T];return`
                <button type="button" class="pacom-unified-item" aria-current="${o===T}" data-stab="${T}">
                  ${oe(F.icon,16)}
                  <span>${F.label}</span>
                </button>`}).join("")}
        </div>
      </aside>
    `}function Y(){const Q=!!v&&!L&&!A&&w===v&&$.projectId===v,T=n.scope.canEditSettings&&Q,F=n.scope.activeOverrides.find(W=>W.module==="settings"&&W.status==="active"),_=u.projects.find(W=>W.id===v)?.name??"当前项目",pe=Q?$.rules.filter(W=>W.category==="weather_area"):[],Se=Q?$.rules.filter(W=>W.category==="metering_carbon"):[],Oe=Q?$.rules.filter(W=>W.category==="templates"):[],Ne=Bo[o];e.innerHTML=`
      <div class="pacom-shell">
        <header class="pacom-header">
          <div class="pacom-header-top">
            <div class="pacom-title-group">
              <h1 class="pacom-title">运行设置</h1>
              ${sa({tree:u,session:n,scope:l,maxGranularity:"project",isOpen:d,searchKeyword:r})}
            </div>
            <div class="pacom-header-meta">
              ${L?'<span class="pacom-badge pacom-badge--neutral">正在加载…</span>':n.scope.canEditSettings?F?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>'}
            </div>
          </div>
        </header>

        <div class="pacom-unified-sheet">
          ${V()}
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head">
                <h2 class="pacom-unified-title">${Ne.label}</h2>
                <p class="pacom-unified-subtitle">${Ne.subtitle}</p>
              </div>
              ${F?`<div class="pacom-banner pacom-banner--ok">
                      <div class="pacom-banner-text">
                        <span class="pacom-banner-title">临时提权生效中（运行设置 ｜ ${F.durationHours}h）</span>
                        <span class="pacom-banner-sub">审批人：${a(F.approvedBy)} ｜ 到期自动收回：${a(F.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${a(F.reason)}</span>
                      </div>
                    </div>`:""}
              ${xe?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${a(xe)}</span></div>`:""}
              ${A?`<div class="pacom-alert-banner">${a(A)}</div>`:""}
              ${Ae?`<div class="pacom-alert-banner">${a(Ae)}</div>`:""}

              ${o==="calendar"?`
                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">工作时间与夜间值守基准</h2>
                      <span class="pacom-badge pacom-badge--neutral">${Q?`版本 v${$.calendar.version}`:L?"加载中…":"未就绪"}</span>
                    </div>
                    <div class="pacom-settings-card">
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">工作日上班 / 下班时间</span>
                          <span class="pacom-setting-desc">驱动「场景 → 排程与节能」早间预冷及公区照明启停；晚于 21:30 将自动提示交叠冲突</span>
                        </div>
                        <div class="pacom-setting-control">
                          <input class="pacom-input" name="calWorkdayStart" style="width:116px;" type="time" data-cal-start value="${a(c)}" aria-label="工作日上班时间" ${T?"":"disabled"} />
                          <span class="pacom-row-sub">至</span>
                          <input class="pacom-input" name="calWorkdayEnd" style="width:116px;" type="time" data-cal-end value="${a(K)}" aria-label="工作日下班时间" ${T?"":"disabled"} />
                        </div>
                      </div>
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">夜间值守巡检窗口（服务端下发）</span>
                          <span class="pacom-setting-desc">当前日历接口仅保存工作日起止时间，夜间值守窗口按服务端回读展示。</span>
                        </div>
                        <div class="pacom-setting-control">
                          <input class="pacom-input" name="calNightGuardStart" style="width:116px;" type="time" data-night-start value="${a($.calendar.nightGuardStart)}" aria-label="夜间值守开始" disabled />
                          <span class="pacom-row-sub">至次日</span>
                          <input class="pacom-input" name="calNightGuardEnd" style="width:116px;" type="time" data-night-end value="${a($.calendar.nightGuardEnd)}" aria-label="夜间值守结束" disabled />
                        </div>
                      </div>
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">自动跳过中国法定节假日</span>
                          <span class="pacom-setting-desc">节假日期间自动挂起工作日早间启动排程，避免无人空转耗能</span>
                        </div>
                        <div class="pacom-setting-control">
                          <span class="pacom-row-sub">${ee?"已开启":"已关闭"}</span>
                          <button type="button" class="pacom-switch" role="switch" aria-checked="${ee}" data-toggle-holiday="1" aria-label="自动跳过法定节假日" ${T?"":"disabled"}>
                            <span class="pacom-switch-thumb"></span>
                          </button>
                        </div>
                      </div>
                      <div class="pacom-setting-row" style="justify-content:flex-end;">
                        <button class="pacom-btn" data-preview-impact="1" ${Q?"":"disabled"}>预览受影响规则</button>
                        <button class="pacom-btn pacom-btn--primary" data-save-cal="1" ${T?"":"disabled"}>保存并校验版本</button>
                      </div>
                    </div>
                  </section>

                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">特殊例外日期（加班 / 接待覆盖默认日历）</h2>
                      <span class="pacom-row-sub">共 ${j.length} 条</span>
                    </div>
                    <div class="pacom-settings-card">
                      ${j.map(W=>`
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title"><span>${a(W.date)}</span><span class="pacom-badge pacom-badge--accent">${a(W.mode)}</span></span>
                              <span class="pacom-setting-desc">${a(W.label)}</span>
                            </div>
                            <button type="button" class="pacom-btn pacom-btn--ghost" data-del-sd="${a(W.id)}" ${T?"":"disabled"}>移除</button>
                          </div>`).join("")}
                      <form data-add-sd-form class="pacom-setting-row" style="display:grid; grid-template-columns:145px 1fr 148px auto; gap:8px; align-items:center;">
                        <input class="pacom-input" name="date" type="date" required ${T?"":"disabled"} />
                        <input class="pacom-input" name="label" placeholder="说明（如：重要接待日 / 实验加班）" required ${T?"":"disabled"} />
                        <select class="pacom-select" name="mode" ${T?"":"disabled"}>
                          <option value="保持工作日工况">保持工作日工况</option>
                          <option value="全天节能值守">全天节能值守</option>
                        </select>
                        <button class="pacom-btn" type="submit" ${T?"":"disabled"}>+ 添加例外</button>
                      </form>
                    </div>
                  </section>

                  ${E.length>0?`
                      <section class="pacom-section">
                        <div class="pacom-section-head">
                          <h2 class="pacom-section-title">受影响的定时与夜间规则预览</h2>
                          <span class="pacom-row-sub">共 ${E.length} 条</span>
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
                                ${E.map(W=>`
                                    <tr>
                                      <td>
                                        <div style="font-weight:450;">${a(W.ruleName)}</div>
                                        ${W.conflictWarning?`<div class="pacom-row-sub" style="color:var(--pacom-status-critical);">${a(W.conflictWarning)}</div>`:""}
                                      </td>
                                      <td>${a(W.beforeWindow)}</td>
                                      <td><strong>${a(W.afterWindow)}</strong></td>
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
                      </section>`:""}`:o==="energy_weather"?`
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
                            <select class="pacom-select" name="energyWeatherSource" data-energy-field="weatherSource" aria-label="室外气象数据源" ${!T||ue?"disabled":""}>
                              <option value="regional_station" ${Ee.weatherSource==="regional_station"?"selected":""}>区域气象站实况</option>
                              <option value="campus_sensor" ${Ee.weatherSource==="campus_sensor"?"selected":""}>园区屋顶自建气象站</option>
                            </select>
                          </div>
                        </div>
                        <div class="pacom-setting-row">
                          <div class="pacom-setting-meta">
                            <span class="pacom-setting-title">${a(_)}计费与能效面积（m²）</span>
                            <span class="pacom-setting-desc">用于计算单位面积能耗（EUI，kWh/m²）</span>
                          </div>
                          <div class="pacom-setting-control">
                            <input class="pacom-input" name="energyBillingArea" style="width:150px;" type="number" step="0.1" data-energy-field="billingArea" value="${a(Ee.billingArea)}" aria-label="计费面积" ${T?"":"disabled"} />
                          </div>
                        </div>
                        ${Un(pe,T)}
                      </div>
                    </section>

                    <section class="pacom-section">
                      <div class="pacom-section-head">
                        <h2 class="pacom-section-title">电价与碳排口径</h2>
                        <div class="pacom-tabs">
                          <button class="pacom-tab" aria-selected="${ne==="flat"}" data-tariff-mode="flat">单一综合电价</button>
                          <button class="pacom-tab" aria-selected="${ne==="tou"}" data-tariff-mode="tou">峰平谷分时电价</button>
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
                                <input class="pacom-input" name="energyTariffYuan" style="width:120px;" type="number" step="0.01" data-energy-field="tariffYuan" value="${a(Ee.tariffYuan)}" aria-label="综合电价" ${T?"":"disabled"} />
                              </div>
                            </div>`:`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">峰 / 平 / 谷分时电价（元 / kWh）</span>
                                <span class="pacom-setting-desc">峰段 10:00–12:00 / 14:00–19:00 ｜ 谷段 00:00–08:00，同步支撑峰谷负荷测算</span>
                              </div>
                              <div class="pacom-setting-control" style="gap:6px;">
                                <span class="pacom-row-sub">峰</span><input class="pacom-input" name="energyTariffPeak" style="width:74px;" type="number" step="0.01" data-energy-field="tariffPeak" value="${a(Ee.tariffPeak)}" aria-label="峰段电价" ${T?"":"disabled"} />
                                <span class="pacom-row-sub">平</span><input class="pacom-input" name="energyTariffFlat" style="width:74px;" type="number" step="0.01" data-energy-field="tariffFlat" value="${a(Ee.tariffFlat)}" aria-label="平段电价" ${T?"":"disabled"} />
                                <span class="pacom-row-sub">谷</span><input class="pacom-input" name="energyTariffValley" style="width:74px;" type="number" step="0.01" data-energy-field="tariffValley" value="${a(Ee.tariffValley)}" aria-label="谷段电价" ${T?"":"disabled"} />
                              </div>
                            </div>`}
                        <div class="pacom-setting-row">
                          <div class="pacom-setting-meta">
                            <span class="pacom-setting-title">区域电网碳排放因子</span>
                            <span class="pacom-setting-desc">按所选电网最新公布系数自动换算 kgCO₂e</span>
                          </div>
                          <div class="pacom-setting-control">
                            <select class="pacom-select" name="energyCarbonFactor" data-energy-field="carbonFactor" aria-label="电网碳排放因子" ${T?"":"disabled"}>
                              <option value="0.5271" ${Ee.carbonFactor==="0.5271"?"selected":""}>南方电网 0.5271 kgCO₂/kWh</option>
                              <option value="0.5703" ${Ee.carbonFactor==="0.5703"?"selected":""}>全国电网均值 0.5703 kgCO₂/kWh</option>
                            </select>
                          </div>
                        </div>
                        ${Un(Se,T)}
                        <div class="pacom-setting-row" style="justify-content:flex-end; gap:10px;">
                          ${ue?'<span class="pacom-row-sub">口径参数待后端持久化接口对接，当前只读</span>':""}
                          <button class="pacom-btn pacom-btn--primary" data-save-energy="1" ${!T||ue?"disabled":""}>保存口径参数</button>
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
                              <input class="pacom-input" name="guardMinTemp" style="width:72px;" type="number" data-guard-field="minTemp" value="${a(le.minTemp)}" aria-label="最低设定温度" ${T?"":"disabled"} />
                              <span class="pacom-row-sub">至</span>
                              <input class="pacom-input" name="guardMaxTemp" style="width:72px;" type="number" data-guard-field="maxTemp" value="${a(le.maxTemp)}" aria-label="最高设定温度" ${T?"":"disabled"} />
                              <span class="pacom-row-sub">°C</span>
                            </div>
                          </div>
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title">人工覆盖自动释放时长</span>
                              <span class="pacom-setting-desc">手动控设备进入「人工覆盖」后，到达时长自动交回自动策略，避免整周忘关</span>
                            </div>
                            <div class="pacom-setting-control">
                              <select class="pacom-select" name="guardOverrideAutoRelease" data-guard-field="overrideAutoRelease" aria-label="人工覆盖自动释放时长" ${T?"":"disabled"}>
                                <option value="2h" ${le.overrideAutoRelease==="2h"?"selected":""}>2 小时后自动释放</option>
                                <option value="4h" ${le.overrideAutoRelease==="4h"?"selected":""}>4 小时后自动释放（推荐）</option>
                                <option value="eod" ${le.overrideAutoRelease==="eod"?"selected":""}>当日下班自动释放</option>
                                <option value="permanent" ${le.overrideAutoRelease==="permanent"?"selected":""}>仅手动释放（永久覆盖）</option>
                              </select>
                            </div>
                          </div>
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title">控制指令回读超时阈值（秒）</span>
                              <span class="pacom-setting-desc">边缘网关在规定时间内未收到硬件状态确认即标记超时并告警</span>
                            </div>
                            <div class="pacom-setting-control">
                              <input class="pacom-input" name="guardReadbackTimeoutSec" style="width:90px;" type="number" min="3" max="60" data-guard-field="readbackTimeoutSec" value="${a(le.readbackTimeoutSec)}" aria-label="回读超时阈值" ${T?"":"disabled"} />
                              <span class="pacom-row-sub">秒</span>
                            </div>
                          </div>
                          <div class="pacom-setting-row" style="justify-content:flex-end; gap:10px;">
                            ${ue?'<span class="pacom-row-sub">保护参数待后端持久化接口对接，当前只读</span>':""}
                            <button class="pacom-btn pacom-btn--primary" data-save-guard="1" ${!T||ue?"disabled":""}>保存控制参数</button>
                          </div>
                        </div>
                      </section>

                      <section class="pacom-section">
                        <div class="pacom-section-head">
                          <h2 class="pacom-section-title">标准设备参数模板</h2>
                          <span class="pacom-row-sub">新设备入网时一键套用统一控制口径</span>
                        </div>
                        <div class="pacom-settings-card">
                          ${Un(Oe,T)}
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
                              <input class="pacom-input" name="dailyDigestTime" style="width:116px;" type="time" data-digest-time value="${a(ye.dailyDigestTime)}" aria-label="每日简报发送时间" ${T?"":"disabled"} />
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${ye.dailyDigest}" data-notify-key="dailyDigest" aria-label="每日运行简报" ${T?"":"disabled"}>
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
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${ye.quietHours}" data-notify-key="quietHours" aria-label="夜间静默免打扰" ${T?"":"disabled"}>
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
                              <input class="pacom-input" name="autoWoDelayMin" style="width:72px;" type="number" data-auto-wo="delayMin" value="${a(Le.delayMin)}" aria-label="自动派单延迟分钟数" ${T?"":"disabled"} />
                              <span class="pacom-row-sub">分钟</span>
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${Le.enabled}" data-toggle-autowo="enabled" aria-label="开启严重告警自动转工单" ${T?"":"disabled"}>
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
                              <select class="pacom-select" name="autoWoDefaultGroup" data-auto-wo="defaultGroup" aria-label="默认处理组" ${T?"":"disabled"}>
                                <option value="暖通运维组" ${Le.defaultGroup==="暖通运维组"?"selected":""}>暖通运维组</option>
                                <option value="强电照明组" ${Le.defaultGroup==="强电照明组"?"selected":""}>强电照明组</option>
                                <option value="园区物业值班组" ${Le.defaultGroup==="园区物业值班组"?"selected":""}>园区物业值班组</option>
                              </select>
                              <span class="pacom-row-sub">防重</span>
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${Le.deduplicate}" data-toggle-autowo="deduplicate" aria-label="已有未结工单不重复建单" ${T?"":"disabled"}>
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
                                ${Ie.map(W=>`
                                    <tr>
                                      <td><strong>${a(W.groupName)}</strong></td>
                                      <td>${a(W.scope)}</td>
                                      <td><span class="pacom-badge pacom-badge--neutral">${a(W.severity)}</span></td>
                                      <td><span class="pacom-badge pacom-badge--accent">${a(W.channels)}</span></td>
                                      <td style="text-align:right;">
                                        <button type="button" class="pacom-switch" role="switch" aria-checked="${W.enabled}" data-toggle-nr="${a(W.id)}" aria-label="切换 ${a(W.groupName)} 通知规则" ${T?"":"disabled"}>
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
    `,Da(e,{onToggle:()=>{d=!d,Y(),d&&e.querySelector("[data-global-space-search]")?.focus()},onSearch:W=>{r=W,Y();const J=e.querySelector("[data-global-space-search]");J&&(J.focus(),J.setSelectionRange(W.length,W.length))},onPick:W=>{l=W,d=!1;const J=m(W);if(J!==v||!Q){ke(J,!0);return}Y()}}),e.querySelectorAll("[data-stab]").forEach(W=>{W.addEventListener("click",()=>{o=W.dataset.stab??"calendar",xe="",Ae="",Y()})}),e.querySelector("[data-toggle-holiday]")?.addEventListener("click",()=>{!T||ue||(ee=!ee,xe=`法定节假日自动跳过已${ee?"开启":"关闭"}。`,Y())}),e.querySelector("[data-add-sd-form]")?.addEventListener("submit",W=>{if(W.preventDefault(),!T||ue)return;const J=new FormData(W.currentTarget);j.push({id:`sd-${Date.now()}`,date:String(J.get("date")??""),label:String(J.get("label")??""),mode:String(J.get("mode")??"保持工作日工况")}),xe="已添加特殊例外日期，当日自动覆盖默认节假日排程。",Y()}),e.querySelectorAll("[data-del-sd]").forEach(W=>{W.addEventListener("click",()=>{if(!T||ue)return;const J=j.findIndex(B=>B.id===W.dataset.delSd);J>=0&&j.splice(J,1),Y()})}),e.querySelectorAll("[data-tariff-mode]").forEach(W=>{W.addEventListener("click",()=>{ne=W.dataset.tariffMode??"flat",Y()})}),e.querySelectorAll("[data-energy-field]").forEach(W=>{W.addEventListener("change",()=>{if(!T||ue)return;const J=W.dataset.energyField;J&&(Ee[J]=W.value)})}),e.querySelector("[data-save-energy]")?.addEventListener("click",()=>{!T||ue||(xe=ne==="flat"?`能耗计费与气象口径已保存（面积 ${Ee.billingArea} m² ｜ 综合电价 ¥${Ee.tariffYuan}/kWh ｜ 因子 ${Ee.carbonFactor}）。`:`峰平谷分时电价已保存（峰 ¥${Ee.tariffPeak} / 平 ¥${Ee.tariffFlat} / 谷 ¥${Ee.tariffValley}）。`,Y())}),e.querySelectorAll("[data-guard-field]").forEach(W=>{W.addEventListener("change",()=>{if(!T||ue)return;const J=W.dataset.guardField;J&&(le[J]=W.value)})}),e.querySelector("[data-save-guard]")?.addEventListener("click",()=>{!T||ue||(xe=`控制保护参数已保存（温区 ${le.minTemp}–${le.maxTemp}°C ｜ 超时 ${le.readbackTimeoutSec}s）。`,Y())}),e.querySelectorAll("[data-auto-wo]").forEach(W=>{W.addEventListener("change",()=>{if(!T)return;const J=W.dataset.autoWo;J&&(Le[J]=W.value),xe="超时自动派单配置已更新。",Y()})}),e.querySelectorAll("[data-toggle-autowo]").forEach(W=>{W.addEventListener("click",()=>{if(!T)return;const J=W.dataset.toggleAutowo;J&&(Le[J]=!Le[J],xe="自动派单保护策略已更新。",Y())})}),e.querySelector("[data-digest-time]")?.addEventListener("change",W=>{T&&(ye.dailyDigestTime=W.currentTarget.value,xe=`每日晨间简报发送时刻已更新为 ${ye.dailyDigestTime}。`,Y())}),e.querySelectorAll("[data-notify-key]").forEach(W=>{W.addEventListener("click",()=>{if(!T)return;const J=W.dataset.notifyKey;J&&(ye[J]=!ye[J],xe="消息通知偏好已更新。",Y())})}),e.querySelectorAll("[data-toggle-nr]").forEach(W=>{W.addEventListener("click",()=>{if(!T)return;const J=Ie.find(B=>B.id===W.dataset.toggleNr);J&&(J.enabled=!J.enabled,xe=`工作组「${J.groupName}」的分流推送规则已${J.enabled?"启用":"停用"}。`,Y())})}),e.querySelector("[data-cal-start]")?.addEventListener("change",W=>{T&&(c=W.currentTarget.value)}),e.querySelector("[data-cal-end]")?.addEventListener("change",W=>{T&&(K=W.currentTarget.value)}),e.querySelector("[data-preview-impact]")?.addEventListener("click",async()=>{if(!Q||!v)return;const W=f,J=v;Ae="";try{const B=await t.previewCalendarImpact(J,c,K);if(W!==f||v!==J)return;E=B,Y()}catch(B){if(W!==f||v!==J)return;Ae=B instanceof Error?B.message:String(B),Y()}}),e.querySelector("[data-save-cal]")?.addEventListener("click",async()=>{if(!T||!v||w!==v||$.projectId!==v)return;const W=f,J=v,B=$.calendar.version;Ae="";try{const R=await t.saveWorkCalendar(J,c,K,B);if(W!==f||v!==J)return;$={...$,calendar:{...R,projectId:J}},c=R.workdayStart,K=R.workdayEnd,xe=`工作时间配置已保存至 v${R.version}（工作日 ${R.workdayStart}–${R.workdayEnd}）`,E=[],Y()}catch(R){if(W!==f||v!==J)return;Ae=R instanceof Error?R.message:String(R),Y()}}),e.querySelectorAll("[data-toggle-rule]").forEach(W=>{W.addEventListener("click",async()=>{if(!T||!v||w!==v||$.projectId!==v)return;const J=W.dataset.toggleRule,B=$.rules.find(re=>re.id===J);if(!B)return;const R=f,O=v;Ae="";try{if(await t.toggleRuntimeRule(J,W.dataset.ruleNext==="true",B.version),R!==f||v!==O)return;const re=await t.getRuntimeSettings(O);if(R!==f||v!==O)return;$={...re,projectId:O,calendar:{...re.calendar,projectId:O}},w=O,xe="策略状态与版本回执已更新。",Y()}catch(re){if(R!==f||v!==O)return;Ae=re instanceof Error?re.message:String(re),Y()}})})}await ke(v,!1)}const zo="pacom.web.sidebar.collapsed",Tl=`<svg class="pacom-logo-wordmark" role="img" aria-label="PACOM" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 50">
  <path fill="#202a44" d="M45,17C45,7.61,37.39,0,28,0H0l5,10h23c3.87,0,7,3.13,7,7s-3.13,7-7,7H0v26h10v-16h18c9.39,0,17-7.61,17-17Z"/>
  <polygon fill="#202a44" points="32.25 50 43.66 50 59.75 20.75 75.84 50 87.25 50 59.75 0 32.25 50"/>
  <polygon fill="#202a44" points="208.59 0 192.5 29.25 176.41 0 165 0 192.5 50 210 18.18 210 50 220 50 220 0 208.59 0"/>
  <path fill="#202a44" d="M146.75,0c-13.81,0-25,11.19-25,25s11.19,25,25,25,25-11.19,25-25S160.56,0,146.75,0ZM146.75,40c-8.28,0-15-6.72-15-15s6.72-15,15-15,15,6.72,15,15-6.72,15-15,15Z"/>
  <path fill="#202a44" d="M105.25,40c-8.28,0-15-6.72-15-15s6.72-15,15-15c6.06,0,11.44,2.36,14.81,6.01,1.16-3.28,2.94-6.26,5.19-8.82-5.15-4.45-12.21-7.19-20-7.19-13.81,0-25,11.19-25,25s11.19,25,25,25c7.79,0,14.85-2.74,20-7.19-2.25-2.56-4.03-5.54-5.19-8.82-3.37,3.65-8.75,6.01-14.81,6.01Z"/>
</svg>`,Yn=[{id:"home",label:"首页",icon:"building-2"},{id:"analysis",label:"数据分析",icon:"chart-column"},{id:"alarms",label:"告警工单",icon:"triangle-alert"},{id:"scenes",label:"场景",icon:"sparkles"},{id:"settings",label:"运行设置",icon:"settings-2"},{id:"deployment",label:"系统部署",icon:"network"}],Xn=Object.fromEntries([...Yn.map(e=>[e.id,e.label]),["account","机构与账户"]]);function Vn(){const e=window.location.hash.replace(/^#\/?/,"").split("?")[0]??"";return e in Xn?e:"home"}function ht(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}const Wa=new WeakMap;function Jl(e){Wa.get(e)?.()}function _l(e){const t=new Map,n=2e3,o=()=>t.clear(),l=(r,u)=>{const m=Date.now(),h=t.get(r);if(h&&h.expiresAt>m)return h.promise;const b=u().catch(v=>{throw t.delete(r),v});return t.set(r,{promise:b,expiresAt:m+n}),b};return{adapter:new Proxy(e,{get(r,u,m){if(u==="getSpatialTree")return()=>l("getSpatialTree",()=>r.getSpatialTree());if(u==="getFloorDevices")return b=>l(`getFloorDevices:${b}`,()=>r.getFloorDevices(b));if(u==="listAlarms")return b=>l(`listAlarms:${b}`,()=>r.listAlarms(b));if(u==="listWorkOrders")return b=>l(`listWorkOrders:${b}`,()=>r.listWorkOrders(b));const h=Reflect.get(r,u,m);if(typeof h=="function"){const b=String(u),v=b.startsWith("get")||b.startsWith("list")||b.startsWith("subscribe")||b.startsWith("preview");return(...w)=>(v||o(),h.apply(r,w))}return h}}),clear:o}}async function Ql(e,t,n,o){Wa.get(e)?.(),e.classList.remove("bare-login");const{adapter:l,clear:d}=_l(t);let r=n,u=Vn(),m=localStorage.getItem(zo)==="1";const h=window.matchMedia("(max-width: 850px)");let b=!1,v=!1,w=!1,f="",L=!1;function A(S){return r.orgId||r.orgName?[{id:r.orgId??"org-current",name:r.orgName??"当前机构",projectCount:S}]:S===0&&r.scope.allowedProjectIds.length===0?[]:[{id:"org-current",name:"当前机构",projectCount:S}]}let $=l.listOrganizations?await l.listOrganizations().catch(()=>A(r.scope.allowedProjectIds.length)):A(r.scope.allowedProjectIds.length),c=l.getActiveOrganizationId?.()||$[0]?.id||"",K="",ee=!1,E=null,j=0,ne={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]};function ue(S){return r.scope.visibleModules.includes(S)}ue(u)||(u="home",window.location.hash="#home");function Ee(){return $.find(S=>S.id===c)??$[0]??{id:r.orgId??"",name:r.orgName??"暂无机构信息",projectCount:0}}function le(S){if(l.mode==="demo"&&S.id==="org-gzlab")return'<span class="pacom-org-mark" aria-hidden="true"><img src="./media/gzlab-mark.svg" alt="" /></span>';const ae=S.name.slice(0,1)||"机";return`<span class="pacom-pop-avatar" style="width:24px; height:24px; font-size:12px; border-radius:6px;" aria-hidden="true">${ht(ae)}</span>`}async function Le(S){l.listOrganizations?($=await l.listOrganizations().catch(()=>A(S??r.scope.allowedProjectIds.length)),c=l.getActiveOrganizationId?.()||$[0]?.id||""):($=A(S??r.scope.allowedProjectIds.length),c=$[0]?.id??"")}let ye=0,Ie=[],xe=new Map;async function Ae(){const S=++ye;Ie=[],xe=new Map,ne={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]};try{const ae=Ht(await l.getSpatialTree(),r.scope);await Le(ae.projects.length);const x=[],I=[],N=[],te=[],y=new Map,Z=[];for(let $e=0;$e<ae.floors.length;$e+=6){if(S!==ye)return;await Promise.all(ae.floors.slice($e,$e+6).map(async ge=>{const[be,X,je,_e]=await Promise.all([l.getFloorDevices(ge.id).catch(()=>[]),l.listAlarms(ge.id).catch(()=>[]),l.listWorkOrders(ge.id).catch(()=>[]),l.listScenes(ge.id).catch(()=>[])]),dt=ae.buildings.find(at=>at.id===ge.buildingId),St=[ae.projects.find(at=>at.id===dt?.projectId)?.name,dt?.name,ge.name].filter(Boolean).join(" / ");if(ue("deployment")){const at="#deployment?sec=floors&floor="+encodeURIComponent(ge.id);ge.plan&&Z.push({id:ge.id,title:St+" · 楼层图",category:"图纸",hash:at});for(const it of await l.listFloorDocs?.(ge.id).catch(()=>[])??[])Z.push({id:it.id,title:St+" · "+it.name,category:it.category,hash:at+"&tab=docs"})}for(const at of be)at.floorId===ge.id&&(!r.scope.allowedZoneIds?.length||r.scope.allowedZoneIds.includes(at.logicalZoneId??""))&&(x.push(at),y.set(at.id,St));I.push(...X.filter(at=>at.floorId===ge.id)),N.push(...je.filter(at=>at.floorId===ge.id)),te.push(..._e.filter(at=>at.floorId===ge.id))}))}if(S!==ye)return;Ie=Z.sort(($e,ge)=>$e.title.localeCompare(ge.title,"zh-CN",{numeric:!0})),xe=y,ne={devices:x,zones:ae.zones,alarms:I,workOrders:N,scenes:te},j=I.filter($e=>$e.status==="active").length,W()}catch{}}function ke(){const S=Yn.filter(x=>ue(x.id));let ae=!1;return S.map(x=>`
        ${(x.id==="settings"||x.id==="deployment")&&!ae?(ae=!0,'<div class="pacom-nav-group-title">配置</div>'):""}
        <button type="button" class="pacom-nav-item" data-route="${x.id}" aria-current="${u===x.id?"page":"false"}" aria-label="${x.label}" title="${x.label}">
          ${oe(x.icon,16,"pacom-nav-icon")}
          <span class="pacom-nav-label">${x.label}</span>
          ${x.id==="alarms"&&j>0?`<span class="pacom-nav-count" title="待处理告警 ${j} 条">${j}</span>`:""}
        </button>`).join("")}function V(){const S=K.trim().toLowerCase(),ae=Yn.filter(be=>ue(be.id)),x=S?ae.filter(be=>be.label.toLowerCase().includes(S)).slice(0,4):ae,I=S?ne.devices.filter(be=>`${be.name} ${be.id} ${be.category} ${xe.get(be.id)??""}`.toLowerCase().includes(S)).slice(0,5):ne.devices.slice(0,3),N=S?ne.zones.filter(be=>be.name.toLowerCase().includes(S)).slice(0,3):[],te=ue("alarms")?S?ne.alarms.filter(be=>`${be.title} ${be.message} ${be.id}`.toLowerCase().includes(S)).slice(0,4):ne.alarms.filter(be=>be.status==="active").slice(0,2):[],y=ue("alarms")?S?ne.workOrders.filter(be=>`${be.title} ${be.id}`.toLowerCase().includes(S)).slice(0,3):[]:[],Z=ue("scenes")?S?ne.scenes.filter(be=>`${be.name} ${be.description}`.toLowerCase().includes(S)).slice(0,3):[]:[],$e=ue("deployment")?S?Ie.filter(be=>`${be.title} ${be.category}`.toLowerCase().includes(S)).slice(0,4):Ie.slice(0,2):[],ge=[];return I.length&&ge.push(`<div class="pacom-search-group">${S?"设备（首页）":"常用设备直达"}</div>`+I.map(be=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?floor=${encodeURIComponent(be.floorId)}&amp;device=${encodeURIComponent(be.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${ht(be.name)}<small class="pacom-row-sub" style="display:block">${ht(xe.get(be.id)??"")}</small></span><span class="pacom-badge ${be.connectivity==="online"?"pacom-badge--online":"pacom-badge--critical"}">${be.connectivity==="online"?"在线":"离线"}</span></button>`).join("")),N.length&&ge.push('<div class="pacom-search-group">功能区</div>'+N.map(be=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?zone=${encodeURIComponent(be.id)}"><span>${ht(be.name)}</span><span class="pacom-badge pacom-badge--neutral">区域</span></button>`).join("")),te.length&&ge.push(`<div class="pacom-search-group">${S?"告警":"待处理告警"}</div>`+te.map(be=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?alarm=${encodeURIComponent(be.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${ht(be.title)}</span><span class="pacom-badge pacom-badge--warning">${be.status==="active"?"待处理":"已确认"}</span></button>`).join("")),y.length&&ge.push('<div class="pacom-search-group">运维工单</div>'+y.map(be=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?wo=${encodeURIComponent(be.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${ht(be.title)}</span><span class="pacom-badge pacom-badge--accent">工单</span></button>`).join("")),Z.length&&ge.push('<div class="pacom-search-group">场景</div>'+Z.map(be=>`<button type="button" class="pacom-search-hit" data-search-hash="#scenes"><span>${ht(be.name)}</span><span class="pacom-badge pacom-badge--neutral">场景</span></button>`).join("")),$e.length&&ge.push('<div class="pacom-search-group">图纸与工程文档</div>'+$e.map(be=>`<button type="button" class="pacom-search-hit" data-search-hash="${be.hash}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${ht(be.title)}</span><span class="pacom-badge pacom-badge--neutral">${ht(be.category)}</span></button>`).join("")),x.length&&ge.push('<div class="pacom-search-group">工作区</div>'+x.map(be=>`<button type="button" class="pacom-search-hit" data-search-hash="#${be.id}"><span style="display:inline-flex; align-items:center; gap:8px;">${oe(be.icon,14)}${ht(be.label)}</span><span class="pacom-badge pacom-badge--neutral">前往</span></button>`).join("")),ge.length?ge.join(""):`<div class="pacom-nav-empty">未找到与「${ht(K)}」匹配的设备、区域、告警、工单或图纸</div>`}function Y(S){S.querySelectorAll("[data-search-hash]").forEach(ae=>{ae.addEventListener("click",()=>{const x=ae.dataset.searchHash||"#home";ee=!1,K="",F(),b=!1,window.location.hash===x?(u=Vn(),re(!0)):window.location.hash=x})})}function Q(){ee=!1,F();const S=h.matches&&!b?"mobile-menu-btn":"open-cmd";(E?.isConnected?E:e.querySelector(`[data-role="${S}"]`))?.focus(),E=null}function T(){const S=document.activeElement;E=S instanceof HTMLElement&&S!==document.body?S:null,v=!1,J(),ee=!0,F()}function F(){if(e.querySelector('[data-role="cmd-scrim"]')?.remove(),!ee)return;const S=document.createElement("div");S.className="pacom-cmd-scrim",S.dataset.role="cmd-scrim",S.innerHTML=`
      <div class="pacom-cmd-modal" role="dialog" aria-modal="true" aria-label="全局快速搜索">
        <div class="pacom-cmd-head">
          ${oe("search",16)}
          <input class="pacom-cmd-input" name="cmdSearch" data-role="cmd-input" type="search" placeholder="搜索设备、空间、告警、工单、图纸或工作区…" value="${ht(K)}" autocomplete="off" />
          <kbd class="pacom-kbd">Esc</kbd>
        </div>
        <div class="pacom-cmd-body" data-role="cmd-body">
          ${V()}
        </div>
      </div>
    `,e.appendChild(S),S.addEventListener("click",I=>{I.target===S&&Q()});const ae=S.querySelector('[data-role="cmd-input"]'),x=S.querySelector('[data-role="cmd-body"]');x&&Y(x),S.addEventListener("keydown",I=>{const N=Array.from(S.querySelectorAll("[data-search-hash]")),te=N.indexOf(document.activeElement);if(N.length&&(I.key==="ArrowDown"||I.key==="ArrowUp"))I.preventDefault(),N[I.key==="ArrowDown"?(te+1)%N.length:te<=0?N.length-1:te-1]?.focus();else if(I.key==="Tab"){const y=N.at(-1)??ae;I.shiftKey&&document.activeElement===ae?(I.preventDefault(),y?.focus()):!I.shiftKey&&document.activeElement===y&&(I.preventDefault(),ae?.focus())}}),ae?.focus(),ae?.addEventListener("input",I=>{K=I.currentTarget.value,x&&(x.innerHTML=V(),Y(x))})}function _(){if(!v)return"";const S=r.displayName.slice(0,1)||"U",ae=!!(l.createOrganization&&r.role==="org_admin");return`
      <div class="pacom-org-popover ${m?"is-collapsed-anchor":""}" role="menu" aria-label="机构与账户" data-role="org-popover">
        <div class="pacom-pop-section-label">切换机构</div>
        ${f?`<div class="pacom-alert-banner" role="alert" data-role="org-action-error" style="margin:6px 8px; padding:6px 8px; font-size:12px;">${ht(f)}</div>`:""}
        ${$.length===0?'<div class="pacom-row-sub" style="padding:8px 10px;">当前会话未返回机构信息</div>':$.map(x=>{const I=x.id===c;return`
                  <button type="button" class="pacom-pop-item pacom-pop-item--tall" role="menuitemradio" aria-checked="${I}" data-pop-org="${ht(x.id)}" ${L?"disabled":""}>
                    ${le(x)}
                    <span class="pacom-pop-text">
                      <b>${ht(x.name)}</b>
                      <small>${x.projectCount>0?`${x.projectCount} 个项目`:"暂无项目"}</small>
                    </span>
                    ${I?oe("check",16,"pacom-pop-check"):""}
                  </button>`}).join("")}
        ${ae?w?`
                <form data-create-org-form="1" style="padding:6px 8px; display:flex; gap:6px; align-items:center;">
                  <input class="pacom-input" name="orgName" placeholder="输入机构名称" style="height:30px; font-size:13px; flex:1; min-width:0;" required />
                  <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${L?"disabled":""}>创建</button>
                </form>`:`
                <button type="button" class="pacom-pop-item" role="menuitem" data-pop-act="toggle-new-org">
                  <span class="pacom-pop-icon" aria-hidden="true">${oe("plus",16)}</span>
                  <span class="pacom-pop-text">新建机构</span>
                </button>`:""}

        <button type="button" class="pacom-pop-item" role="menuitem" data-pop-act="go-account">
          <span class="pacom-pop-icon" aria-hidden="true">${oe("settings",16)}</span>
          <span class="pacom-pop-text">机构与权限</span>
        </button>

        <hr class="pacom-pop-hr" />

        <button type="button" class="pacom-pop-item pacom-pop-item--tall" role="menuitem" data-pop-act="go-account">
          <span class="pacom-pop-avatar" aria-hidden="true">${ht(S)}</span>
          <span class="pacom-pop-text">
            <b>${ht(r.displayName)}</b>
            <small>${ht(r.roleLabel)}</small>
          </span>
        </button>

        <hr class="pacom-pop-hr" />

        <button type="button" class="pacom-pop-item pacom-pop-item--danger" role="menuitem" data-pop-act="logout">
          <span class="pacom-pop-icon" aria-hidden="true">${oe("log-out",16)}</span>
          <span class="pacom-pop-text">退出登录</span>
        </button>
      </div>
    `}let pe=null;function Se(){pe?.(),pe=null}async function Oe(S){switch(Se(),ue(u)||(u="home",window.location.hash="#home"),document.title=`${Xn[u]} ｜ PACOM Station`,u){case"home":pe=await Al(S,l,r)??null;return;case"analysis":await Us(S,l,r);return;case"alarms":await Cs(S,l,r);return;case"scenes":pe=await Rl(S,l,r)??null;return;case"settings":await Pl(S,l,r);return;case"deployment":pe=await El(S,l,r)??null;return;case"account":await Es(S,l,r,ae=>{r=ae,W(),J()},Ne);return}}async function Ne(){v=!1,b=!1,ee=!1,Ss(),fe();try{await l.logout()}finally{window.location.hash="#login",o()}}function W(){const S=e.querySelector('[data-role="nav-list"]');if(!S)return;const ae=document.activeElement,x=ae instanceof HTMLElement&&S.contains(ae)?ae.dataset.route:void 0;S.innerHTML=ke(),B(),x&&S.querySelector(`[data-route="${CSS.escape(x)}"]`)?.focus({preventScroll:!0})}function J(){e.querySelector('[data-role="org-popover"]')?.remove();const S=e.querySelector('[data-role="org-menu-btn"]');if(S&&S.setAttribute("aria-expanded",String(v)),!v)return;const ae=document.createElement("div");ae.innerHTML=_().trim();const x=ae.firstElementChild;x&&(e.appendChild(x),O())}function B(){e.querySelectorAll("[data-route]").forEach(S=>{S.addEventListener("click",()=>{const ae=S.dataset.route;ae===u&&!b||(u=ae,b=!1,v=!1,window.location.hash=`#${u}`,re(!0))})})}async function R(S){if(!(!l.switchOrganization||L)){L=!0,f="",J();try{await l.switchOrganization(S),d();const ae=await l.getSession();ae&&(r=ae),await Le();const x=await l.getSpatialTree(),I=Ht(x,r.scope).projects;Ya(I.length===1?{level:"project",projectId:I[0].id}:{level:"all-projects"}),v=!1,w=!1,b=!1,await re(!0),Ae()}catch(ae){f=ae instanceof Error&&ae.message.trim()?ae.message.trim():"切换机构失败，请稍后重试。"}finally{L=!1,v&&J()}}}function O(){e.querySelectorAll("[data-pop-org]").forEach(S=>{S.addEventListener("click",()=>{const ae=S.dataset.popOrg;if(ae){if(ae===c){v=!1,f="",J();return}R(ae)}})}),e.querySelector('[data-pop-act="toggle-new-org"]')?.addEventListener("click",S=>{S.stopPropagation(),f="",w=!w,J(),w&&e.querySelector('[data-create-org-form] input[name="orgName"]')?.focus()}),e.querySelector("[data-create-org-form]")?.addEventListener("submit",async S=>{if(S.preventDefault(),!l.createOrganization||L)return;const ae=new FormData(S.currentTarget),x=String(ae.get("orgName")??"").trim();if(!x)return;L=!0,f="",J();let I;try{I=await l.createOrganization(x)}catch(N){L=!1,f=N instanceof Error&&N.message.trim()?N.message.trim():"新建机构失败，请稍后重试。",J();return}L=!1,await R(I.id)}),e.querySelectorAll('[data-pop-act="go-account"]').forEach(S=>{S.addEventListener("click",()=>{v=!1,w=!1,b=!1,u="account",window.location.hash="#account",re(!0)})}),e.querySelector('[data-pop-act="logout"]')?.addEventListener("click",()=>{Ne()})}async function re(S){const ae=e.querySelector('[data-role="main-stage"]');if(!S&&ae){const I=e.querySelector(".pacom-nav-rail");I&&(I.classList.toggle("is-collapsed",m&&!h.matches),I.classList.toggle("is-mobile-open",b),I.inert=h.matches&&!b);const N=e.querySelector('[data-role="mobile-scrim"]');N&&N.classList.toggle("is-open",b),e.querySelector('[data-role="mobile-menu-btn"]')?.setAttribute("aria-expanded",String(b)),J();return}e.innerHTML=`
      <div class="pacom-app-frame">
        <header class="pacom-mobile-bar">
          <button type="button" class="pacom-mobile-menu-btn" data-role="mobile-menu-btn" aria-controls="pacom-primary-nav" aria-expanded="${b}" aria-label="打开导航菜单">
            ${oe("menu",20)}
          </button>
          <h1 class="pacom-mobile-title">${Xn[u]}</h1>
          <span class="pacom-badge pacom-badge--neutral">${ht(r.roleLabel)}</span>
        </header>

        <div class="pacom-mobile-scrim ${b?"is-open":""}" data-role="mobile-scrim"></div>

        <aside id="pacom-primary-nav" class="pacom-nav-rail ${m&&!h.matches?"is-collapsed":""} ${b?"is-mobile-open":""}" aria-label="主导航" ${h.matches&&!b?"inert":""}>
          <div class="pacom-nav-brand">
            <div class="pacom-nav-logo">${Tl}</div>
            <button type="button" class="pacom-collapse-btn" data-role="toggle-sidebar" title="${m?"展开侧栏":"收起侧栏"}" aria-label="${m?"展开侧栏":"收起侧栏"}">
              ${oe("panel-left",16)}
            </button>
          </div>

          <button type="button" class="pacom-search-trigger" data-role="open-cmd" title="快速搜索（⌘K）" aria-label="打开全局快速搜索">
            ${oe("search",16,"pacom-nav-icon")}
            <span class="pacom-search-trigger-label">搜索</span>
            <kbd class="pacom-kbd">⌘K</kbd>
          </button>

          <nav class="pacom-nav-list" data-role="nav-list">
            ${ke()}
          </nav>

          <div class="pacom-nav-footer">
            <button type="button" class="pacom-org-btn ${u==="account"?"is-active":""}" data-role="org-menu-btn" aria-haspopup="menu" aria-expanded="${v}" aria-label="${ht(Ee().name)}，机构与账户" title="${ht(Ee().name)} ｜ ${ht(r.displayName)}">
              ${le(Ee())}
              <span class="pacom-org-name">${ht(Ee().name)}</span>
              ${oe("chevrons-up-down",14,"pacom-org-arrows")}
            </button>
          </div>
        </aside>

        <div class="pacom-main-stage" data-role="main-stage"></div>
      </div>
    `,e.querySelector('[data-role="toggle-sidebar"]')?.addEventListener("click",()=>{m=!m,v=!1,localStorage.setItem(zo,m?"1":"0");const I=e.querySelector(".pacom-nav-rail"),N=e.querySelector('[data-role="toggle-sidebar"]');I&&I.classList.toggle("is-collapsed",m),N&&(N.title=m?"展开侧栏":"收起侧栏",N.setAttribute("aria-label",N.title),N.innerHTML=oe("panel-left",16)),J()}),e.querySelector('[data-role="open-cmd"]')?.addEventListener("click",T),e.querySelector('[data-role="mobile-menu-btn"]')?.addEventListener("click",()=>{b=!b,re(!1)}),e.querySelector('[data-role="mobile-scrim"]')?.addEventListener("click",()=>{b=!1,v=!1,re(!1)}),e.querySelector('[data-role="org-menu-btn"]')?.addEventListener("click",I=>{I.stopPropagation(),v=!v,v||(f=""),J()}),B(),J(),F();const x=e.querySelector('[data-role="main-stage"]');x&&await Oe(x)}const ze=S=>{const ae=S.target;v&&!ae?.closest('[data-role="org-popover"]')&&!ae?.closest('[data-role="org-menu-btn"]')&&(v=!1,f="",J())},Je=S=>{const ae=(S.metaKey||S.ctrlKey)&&S.key.toLowerCase()==="k";if(document.querySelector("dialog:modal")){ae&&S.preventDefault();return}if(ae){S.preventDefault(),ee?Q():T();return}S.key==="Escape"&&(ee?(S.preventDefault(),S.stopImmediatePropagation(),Q()):v?(S.preventDefault(),S.stopImmediatePropagation(),v=!1,f="",J(),e.querySelector('[data-role="org-menu-btn"]')?.focus()):b&&(S.preventDefault(),S.stopImmediatePropagation(),b=!1,re(!1),e.querySelector('[data-role="mobile-menu-btn"]')?.focus()))},He=()=>{d(),u=Vn(),v=!1,b=!1,ee=!1,re(!0),Ae()},ve=()=>{b=!1,re(!1)};function fe(){Se(),d(),document.removeEventListener("click",ze),document.removeEventListener("keydown",Je,!0),h.removeEventListener("change",ve),window.removeEventListener("hashchange",He),Wa.get(e)===fe&&Wa.delete(e)}Wa.set(e,fe),document.addEventListener("click",ze),document.addEventListener("keydown",Je,!0),h.addEventListener("change",ve),window.addEventListener("hashchange",He),await re(!0),Ae()}const ei=`<svg class="logo" role="img" aria-label="PACOM" xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 220 50">
  <defs><style>.st0{fill:#202a44;}</style></defs>
  <path class="st0" d="M45,17C45,7.61,37.39,0,28,0H0l5,10h23c3.87,0,7,3.13,7,7s-3.13,7-7,7H0v26h10v-16h18c9.39,0,17-7.61,17-17Z"/>
  <polygon class="st0" points="32.25 50 43.66 50 59.75 20.75 75.84 50 87.25 50 59.75 0 32.25 50"/>
  <polygon class="st0" points="208.59 0 192.5 29.25 176.41 0 165 0 192.5 50 210 18.18 210 50 220 50 220 0 208.59 0"/>
  <path class="st0" d="M146.75,0c-13.81,0-25,11.19-25,25s11.19,25,25,25,25-11.19,25-25S160.56,0,146.75,0ZM146.75,40c-8.28,0-15-6.72-15-15s6.72-15,15-15,15,6.72,15,15-6.72,15-15,15Z"/>
  <path class="st0" d="M105.25,40c-8.28,0-15-6.72-15-15s6.72-15,15-15c6.06,0,11.44,2.36,14.81,6.01,1.16-3.28,2.94-6.26,5.19-8.82-5.15-4.45-12.21-7.19-20-7.19-13.81,0-25,11.19-25,25s11.19,25,25,25c7.79,0,14.85-2.74,20-7.19-2.25-2.56-4.03-5.54-5.19-8.82-3.37,3.65-8.75,6.01-14.81,6.01Z"/>
</svg>`,ti='<svg viewBox="0 0 24 24" aria-hidden="true"><g transform="translate(0 -1.5)"><path d="M2 8a10.6 10.6 0 0 0 20 0"/><path d="m4 15 1.7-2"/><path d="m20 15-1.7-2"/><path d="m9 18 .7-3.2"/><path d="m15 18-.7-3.2"/></g></svg>',ai='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',Ol='<svg class="ic ws-info-icon" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true"><path d="M13 7.5a1 1 0 1 0-2 0 1 1 0 0 0 2 0Z"/><path fill-rule="evenodd" d="M21.75 12a9.75 9.75 0 1 1-19.5 0 9.75 9.75 0 0 1 19.5 0Zm-1.5 0a8.25 8.25 0 1 0-16.5 0 8.25 8.25 0 0 0 16.5 0Zm-9 4.5V11a.75.75 0 0 1 1.5 0v5.5a.75.75 0 0 1-1.5 0Z"/></svg>',ni='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',oi='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',ss='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',Nl='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',Ul='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',si='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/></svg>',li='<svg class="au-sel-caret" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',ii='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',Vl=oe("x",16),Hl=oe("check",14),Ro="".trim(),Wl="北京市:北京市;天津市:天津市;河北省:石家庄市,唐山市,秦皇岛市,邯郸市,邢台市,保定市,张家口市,承德市,沧州市,廊坊市,衡水市;山西省:太原市,大同市,阳泉市,长治市,晋城市,朔州市,晋中市,运城市,忻州市,临汾市,吕梁市;内蒙古自治区:呼和浩特市,包头市,乌海市,赤峰市,通辽市,鄂尔多斯市,呼伦贝尔市,巴彦淖尔市,乌兰察布市,兴安盟,锡林郭勒盟,阿拉善盟;辽宁省:沈阳市,大连市,鞍山市,抚顺市,本溪市,丹东市,锦州市,营口市,阜新市,辽阳市,盘锦市,铁岭市,朝阳市,葫芦岛市;吉林省:长春市,吉林市,四平市,辽源市,通化市,白山市,松原市,白城市,延边朝鲜族自治州;黑龙江省:哈尔滨市,齐齐哈尔市,鸡西市,鹤岗市,双鸭山市,大庆市,伊春市,佳木斯市,七台河市,牡丹江市,黑河市,绥化市,大兴安岭地区;上海市:上海市;江苏省:南京市,无锡市,徐州市,常州市,苏州市,南通市,连云港市,淮安市,盐城市,扬州市,镇江市,泰州市,宿迁市;浙江省:杭州市,宁波市,温州市,嘉兴市,湖州市,绍兴市,金华市,衢州市,舟山市,台州市,丽水市;安徽省:合肥市,芜湖市,蚌埠市,淮南市,马鞍山市,淮北市,铜陵市,安庆市,黄山市,滁州市,阜阳市,宿州市,六安市,亳州市,池州市,宣城市;福建省:福州市,厦门市,莆田市,三明市,泉州市,漳州市,南平市,龙岩市,宁德市;江西省:南昌市,景德镇市,萍乡市,九江市,新余市,鹰潭市,赣州市,吉安市,宜春市,抚州市,上饶市;山东省:济南市,青岛市,淄博市,枣庄市,东营市,烟台市,潍坊市,济宁市,泰安市,威海市,日照市,临沂市,德州市,聊城市,滨州市,菏泽市;河南省:郑州市,开封市,洛阳市,平顶山市,安阳市,鹤壁市,新乡市,焦作市,濮阳市,许昌市,漯河市,三门峡市,南阳市,商丘市,信阳市,周口市,驻马店市,济源市;湖北省:武汉市,黄石市,十堰市,宜昌市,襄阳市,鄂州市,荆门市,孝感市,荆州市,黄冈市,咸宁市,随州市,恩施土家族苗族自治州,仙桃市,潜江市,天门市,神农架林区;湖南省:长沙市,株洲市,湘潭市,衡阳市,邵阳市,岳阳市,常德市,张家界市,益阳市,郴州市,永州市,怀化市,娄底市,湘西土家族苗族自治州;广东省:广州市,韶关市,深圳市,珠海市,汕头市,佛山市,江门市,湛江市,茂名市,肇庆市,惠州市,梅州市,汕尾市,河源市,阳江市,清远市,东莞市,中山市,潮州市,揭阳市,云浮市;广西壮族自治区:南宁市,柳州市,桂林市,梧州市,北海市,防城港市,钦州市,贵港市,玉林市,百色市,贺州市,河池市,来宾市,崇左市;海南省:海口市,三亚市,三沙市,儋州市,五指山市,琼海市,文昌市,万宁市,东方市,定安县,屯昌县,澄迈县,临高县,白沙黎族自治县,昌江黎族自治县,乐东黎族自治县,陵水黎族自治县,保亭黎族苗族自治县,琼中黎族苗族自治县;重庆市:重庆市;四川省:成都市,自贡市,攀枝花市,泸州市,德阳市,绵阳市,广元市,遂宁市,内江市,乐山市,南充市,眉山市,宜宾市,广安市,达州市,雅安市,巴中市,资阳市,阿坝藏族羌族自治州,甘孜藏族自治州,凉山彝族自治州;贵州省:贵阳市,六盘水市,遵义市,安顺市,毕节市,铜仁市,黔西南布依族苗族自治州,黔东南苗族侗族自治州,黔南布依族苗族自治州;云南省:昆明市,曲靖市,玉溪市,保山市,昭通市,丽江市,普洱市,临沧市,楚雄彝族自治州,红河哈尼族彝族自治州,文山壮族苗族自治州,西双版纳傣族自治州,大理白族自治州,德宏傣族景颇族自治州,怒江傈僳族自治州,迪庆藏族自治州;西藏自治区:拉萨市,日喀则市,昌都市,林芝市,山南市,那曲市,阿里地区;陕西省:西安市,铜川市,宝鸡市,咸阳市,渭南市,延安市,汉中市,榆林市,安康市,商洛市;甘肃省:兰州市,嘉峪关市,金昌市,白银市,天水市,武威市,张掖市,平凉市,酒泉市,庆阳市,定西市,陇南市,临夏回族自治州,甘南藏族自治州;青海省:西宁市,海东市,海北藏族自治州,黄南藏族自治州,海南藏族自治州,果洛藏族自治州,玉树藏族自治州,海西蒙古族自治州;宁夏回族自治区:银川市,石嘴山市,吴忠市,固原市,中卫市;新疆维吾尔自治区:乌鲁木齐市,克拉玛依市,吐鲁番市,哈密市,昌吉回族自治州,博尔塔拉蒙古自治州,巴音郭楞蒙古自治州,阿克苏地区,克孜勒苏柯尔克孜自治州,喀什地区,和田地区,伊犁哈萨克自治州,塔城地区,阿勒泰地区,石河子市,阿拉尔市,图木舒克市,五家渠市,北屯市,铁门关市,双河市,可克达拉市,昆玉市,胡杨河市,新星市,白杨市;台湾省:台北市,新北市,桃园市,台中市,台南市,高雄市,基隆市,新竹市,嘉义市,新竹县,苗栗县,彰化县,南投县,云林县,嘉义县,屏东县,宜兰县,花莲县,台东县,澎湖县;香港特别行政区:香港特别行政区;澳门特别行政区:澳门特别行政区",Zl=Wl.split(";").map(e=>{const[t="",n=""]=e.split(":");return[t,n.split(",")]});function ri(e){return Zl.find(([t])=>t===e)?.[1]??[]}const Gl=[["+852",8],["+853",8],["+65",8],["+886",9],["+44",10]];function Kl(e){return Array.from(String(e??"")).length}function Ba(e){return String(e||"").replace(/[\uFF01-\uFF5E]/g,t=>String.fromCharCode(t.charCodeAt(0)-65248)).replace(/\u3000/g," ").trim()}function ls(e){const t=Ba(e);if(t.length>254||/\s/.test(t))return!1;const n=t.split("@");if(n.length!==2)return!1;const[o,l]=n;if(!o||!l||o.length>64||!l.includes("."))return!1;const d=/^[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+(?:\.[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+)*$/u.test(o),r=l.split(".").every(u=>/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(u));return d&&r}function to(e){const t=Ba(e);if(!t)return"";if(t.includes("@"))return ls(t)?"email":"bad";const n=t.replace(/[\s\-()]/g,"");if(/^1[3-9]\d{9}$/.test(n))return"cn";if(!/^\+[1-9]\d{7,14}$/.test(n)||n.startsWith("+1")&&!/^\+1\d{10}$/.test(n)||n.startsWith("+86")&&!/^\+861[3-9]\d{9}$/.test(n))return"bad";const o=Gl.find(([l])=>n.startsWith(l));return o&&n.length-o[0].length!==o[1]?"bad":"phone"}function ci(e){const t=Ba(e);if(!t)return"请输入有效的手机号码";const n=to(t);if(n==="cn"||n==="phone")return"";const o=t.replace(/[\s\-()]/g,"");return/^\d{8,10}$/.test(o)?"非中国大陆号码请包含国家或地区区号，如 +852 9123 4567。":"请输入有效的手机号码"}function di(e){const t=Ba(e);if(!t)return"请输入电子邮箱或手机号码";const n=to(t);if(n==="email"||n==="cn"||n==="phone")return"";if(t.includes("@"))return"请输入有效的电子邮箱";const o=t.replace(/[\s\-()]/g,"");return/^\d{8,10}$/.test(o)?"非中国大陆号码请包含国家或地区区号，如 +852 9123 4567。":"请输入有效的电子邮箱或手机号码"}function pi(e){const t=Ba(e);if(!t)return"";if(t.includes("@"))return ls(t)?t.replace(/^([^@])[^@]*(@.+)$/,"$1•••$2"):"••••";const n=t.replace(/[\s\-()]/g,""),o=/^(?:(\+86|0086))?(1\d{10})$/.exec(n);return o?`${o[1]?"+86 ":""}${o[2].slice(0,3)} •••• ${o[2].slice(-4)}`:to(t)==="phone"?`${n.slice(0,4)} •••• ${n.slice(-4)}`:"••••"}function ui(e){return e.replace(/\D/g,"").slice(0,9).replace(/(\d{3})(?=\d)/g,"$1 ")}function mi(e){const t=Ba(e),n=t.replace(/[\s-]/g,"");return/^1[3-9]\d{9}$/.test(n)?`${n.slice(0,3)} ${n.slice(3,7)} ${n.slice(7)}`:t}const fi=["至少 8 个字符","至少一个字母（a-z 或 A-Z）","至少一个数字（0-9）","至少一个符号，如 ! @ # $ %"],Yl="!@#$%^&*()_-+={}[]|\\:;\"'<>,.?/~`";function gi(e){if(!e)return"请设置密码";const t=Kl(e);if(t<8)return"密码至少需要 8 个字符";if(t>64)return"密码不能超过 64 个字符";const n=e.normalize("NFKC"),o=/[A-Za-z]/.test(n),l=/[0-9]/.test(n),d=Array.from(e).some(r=>Yl.includes(r));return!o||!l||!d?"密码需要包含字母、数字和英文符号":""}function vi(){return`
    <footer class="au-foot" aria-label="版权、法律与联系信息">
      <span class="au-copyright">© 2026 广州天环智能技术有限公司</span>
      <div class="au-foot-links">
        ${Ro?`<a href="${a(Ro)}" target="_blank" rel="noopener noreferrer">隐私和法律</a>`:""}
        <button type="button" data-act="open-contact">联系我们</button>
      </div>
    </footer>
  `}function bi(e){return`
    <div class="au-account-scrim" data-role="modal-scrim">
      <section class="au-account-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
        <div class="dh">
          <h2 id="au-dlg-title">联系我们</h2>
          <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Vl}</button>
        </div>
        <div class="db">
          <p class="au-dlead">如需账户协助、机构开通或现场部署技术支持，请通过官方支持邮箱联系 PACOM 团队。</p>
          <div class="au-contact-card">
            <div class="au-contact-main">
              <span class="au-contact-icon" aria-hidden="true">${Nl}</span>
              <div class="au-contact-meta">
                <span class="au-contact-label">支持邮箱</span>
                <span class="au-contact-value">support@pacom.cn</span>
              </div>
            </div>
            <button type="button" class="au-copy-btn " data-act="copy-support" aria-label="复制支持邮箱">
              ${`${ss}<span>复制</span>`}
            </button>
          </div>
          <p class="au-contact-note">工作日 09:00–18:00 响应</p>
        </div>
        <div class="df">
          <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">关闭</button>
          <a class="au-dlg-btn au-dlg-btn--primary" href="mailto:support@pacom.cn">${Ul}<span>发送邮件</span></a>
        </div>
      </section>
    </div>
  `}function hi(e,t,n){const o=n.length>1?n.map(l=>`<span class="au-info-l au-info-li">${a(l)}</span>`).join(""):a(n[0]??"");return`
    <span class="au-field-info-wrap">
      <button type="button" class="au-field-info-trigger" data-info-trigger="${a(e)}" aria-label="${a(t)}" aria-expanded="false" aria-haspopup="dialog" aria-controls="${a(e)}">
        ${Ol}
      </button>
      <span id="${a(e)}" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="${a(t)}" hidden>
        <span class="ws-info-text">${o}</span>
      </span>
    </span>
  `}function yi(){let e=null,t=null,n=null,o=null;function l(){if(!e||!t||t.hidden)return;if(!document.contains(e)){r(!1);return}const v=e.getBoundingClientRect(),w=t.getBoundingClientRect(),f=12,L=4;let A="top",$=v.top-w.height-L;$<f&&(A="bottom",$=v.bottom+L);let c=v.left+v.width/2-w.width/2;c=Math.max(f,Math.min(c,window.innerWidth-w.width-f)),t.dataset.side=A,t.style.top=`${Math.round($)}px`,t.style.left=`${Math.round(c)}px`}function d(){t&&(n&&document.contains(n)?o&&o.parentNode===n?n.insertBefore(t,o):n.appendChild(t):t.parentNode===document.body&&t.remove(),n=null,o=null)}function r(v=!1){const w=e;e&&e.setAttribute("aria-expanded","false"),t&&(t.hidden=!0,d()),e=null,t=null,v&&w&&document.contains(w)&&w.focus({preventScroll:!0})}function u(v){const w=v.dataset.infoTrigger;if(!w)return;const f=document.getElementById(w);if(f){if(e===v&&!f.hidden){r(!1);return}r(!1),e=v,t=f,n=f.parentNode,o=f.nextSibling,f.parentNode!==document.body&&document.body.appendChild(f),v.setAttribute("aria-expanded","true"),f.hidden=!1,l()}}function m(v){if(!t||t.hidden)return;const w=v.target;w&&(t.contains(w)||e?.contains(w))||r(!1)}function h(v){v.key==="Escape"&&t&&!t.hidden&&(v.preventDefault(),v.stopPropagation(),r(!0))}function b(){l()}return document.addEventListener("pointerdown",m,!0),document.addEventListener("keydown",h,!0),window.addEventListener("resize",b),window.addEventListener("scroll",b,!0),{bind(v){v.querySelectorAll("[data-info-trigger]").forEach(w=>{w.dataset.infoBound!=="1"&&(w.dataset.infoBound="1",w.addEventListener("click",f=>{f.preventDefault(),u(w)}))})},close:r,isOpen:()=>!!(t&&!t.hidden),destroy(){r(!1),document.removeEventListener("pointerdown",m,!0),document.removeEventListener("keydown",h,!0),window.removeEventListener("resize",b),window.removeEventListener("scroll",b,!0)}}}function $i(e){e.querySelectorAll("[data-space-resize]").forEach(t=>{t.dataset.resizeBound!=="1"&&(t.dataset.resizeBound="1",t.addEventListener("pointerdown",n=>{if(t.disabled)return;const o=t.dataset.spaceResize,l=o?document.getElementById(o):null;if(!(l instanceof HTMLTextAreaElement)||l.disabled)return;n.preventDefault();const d=n.clientY,r=l.getBoundingClientRect().height,u=parseFloat(getComputedStyle(l).minHeight)||72;try{t.setPointerCapture(n.pointerId)}catch{}const m=b=>{l.style.height=`${Math.max(u,Math.round(r+b.clientY-d))}px`},h=()=>{t.removeEventListener("pointermove",m),t.removeEventListener("pointerup",h),t.removeEventListener("pointercancel",h)};t.addEventListener("pointermove",m),t.addEventListener("pointerup",h),t.addEventListener("pointercancel",h)}),t.addEventListener("keydown",n=>{if(t.disabled||n.key!=="ArrowUp"&&n.key!=="ArrowDown")return;const o=t.dataset.spaceResize,l=o?document.getElementById(o):null;if(!(l instanceof HTMLTextAreaElement)||l.disabled)return;n.preventDefault();const d=parseFloat(getComputedStyle(l).minHeight)||72,r=Math.max(d,Math.round(l.getBoundingClientRect().height+(n.key==="ArrowDown"?16:-16)));l.style.height=`${r}px`}))})}function wi(e){const t=e.querySelector(".au-split"),n=e.querySelector(".au-left");if(!t||!n)return()=>{};const o=()=>{const r=n.scrollHeight-n.clientHeight-n.scrollTop;t.classList.toggle("has-scroll-more",r>6)};n.addEventListener("scroll",o,{passive:!0}),window.addEventListener("resize",o);const l=typeof ResizeObserver<"u"?new ResizeObserver(o):null;if(l){l.observe(n);const r=n.querySelector(".au-center");r&&l.observe(r)}o();const d=window.requestAnimationFrame(o);return()=>{window.cancelAnimationFrame(d),n.removeEventListener("scroll",o),window.removeEventListener("resize",o),l?.disconnect()}}function xi(e,t="support@pacom.cn"){const n=e.querySelector('[data-act="copy-support"]');if(!n)return()=>{};let o=null;const l=()=>{navigator.clipboard?.writeText&&navigator.clipboard.writeText(t).catch(()=>{}),n.classList.add("is-copied"),n.innerHTML=`${Hl}<span>已复制</span>`,o!==null&&window.clearTimeout(o),o=window.setTimeout(()=>{o=null,document.contains(n)&&(n.classList.remove("is-copied"),n.innerHTML=`${ss}<span>复制</span>`)},1800)};return n.addEventListener("click",l),()=>{n.removeEventListener("click",l),o!==null&&(window.clearTimeout(o),o=null)}}function Si(e){if(!e)return()=>{};const t='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',n=o=>{if(o.key!=="Tab")return;const l=Array.from(e.querySelectorAll(t)).filter(m=>!m.closest("[hidden]")&&m.offsetParent!==null);if(l.length===0){o.preventDefault(),e.focus();return}const d=l[0],r=l[l.length-1],u=document.activeElement;o.shiftKey?(!u||u===d||!e.contains(u))&&(o.preventDefault(),r.focus()):(!u||u===r||!e.contains(u))&&(o.preventDefault(),d.focus())};return e.addEventListener("keydown",n),()=>{e.removeEventListener("keydown",n)}}export{ni as A,si as B,Vl as C,Ro as D,ti as E,Ql as F,oe as G,oi as I,ii as L,Zl as O,ei as P,xi as a,wi as b,yi as c,ai as d,a as e,gi as f,to as g,ci as h,bi as i,hi as j,fi as k,ui as l,pi as m,Ba as n,Hl as o,ss as p,mi as q,vi as r,ls as s,Si as t,Kl as u,di as v,ri as w,li as x,$i as y,Jl as z};
