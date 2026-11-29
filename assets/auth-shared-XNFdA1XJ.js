import{e as as,R as Oa,n as Gt,d as la,h as Ks,B as ct,f as Xs,M as Sa,z as Js,a as Mn}from"./contracts-C5-AyxBQ.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))o(l);new MutationObserver(l=>{for(const m of l)if(m.type==="childList")for(const p of m.addedNodes)p.tagName==="LINK"&&p.rel==="modulepreload"&&o(p)}).observe(document,{childList:!0,subtree:!0});function n(l){const m={};return l.integrity&&(m.integrity=l.integrity),l.referrerPolicy&&(m.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?m.credentials="include":l.crossOrigin==="anonymous"?m.credentials="omit":m.credentials="same-origin",m}function o(l){if(l.ep)return;l.ep=!0;const m=n(l);fetch(l.href,m)}})();const Ae={projectId:"project-3989b2e6-da39-4723-aff1-f1618e396cc5",project1Id:"project-6fb7b56d-2ac3-4301-97c2-9c0a18cc5d58",buildingId:"building-455b8ac0-d092-47f8-a293-ea0b74765773",buildingFId:"building-a5c34dec-5fa3-455a-a49b-3c7c68288277",floorId:"structure-31b5f945-6a76-4070-b2f1-ed6de64391d4-above-7",lockedFloor8Id:"structure-31b5f945-6a76-4070-b2f1-ed6de64391d4-above-8",lockedFloor6Id:"structure-31b5f945-6a76-4070-b2f1-ed6de64391d4-above-6"};function Ja(e,t){const n=e.projects.filter(b=>t.allowedProjectIds.includes(b.id)),o=new Set(n.map(b=>b.id)),l=e.buildings.filter(b=>o.has(b.projectId)&&t.allowedBuildingIds.includes(b.id)),m=new Set(l.map(b=>b.id)),p=e.floors.filter(b=>m.has(b.buildingId)&&t.allowedFloorIds.includes(b.id)),d=new Set(p.map(b=>b.id)),u=e.zones.filter(b=>d.has(b.floorId)&&(!t.allowedZoneIds?.length||t.allowedZoneIds.includes(b.id)));return{projects:n,buildings:l,floors:p,zones:u}}const Qs={"building-2":'<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>',"chart-column":'<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',"triangle-alert":'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',sparkles:'<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/>',"settings-2":'<path d="M20 7h-9"/><path d="M14 17H5"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/>',network:'<rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',"chevrons-up-down":'<path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',"chevron-left":'<path d="m15 18-6-6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',plus:'<path d="M5 12h14"/><path d="M12 5v14"/>',minus:'<path d="M5 12h14"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',"refresh-cw":'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',"arrow-left":'<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',star:'<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',check:'<path d="M20 6 9 17l-5-5"/>',menu:'<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',settings:'<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',"log-out":'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>',"panel-left":'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/>',"layout-dashboard":'<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',layers:'<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',"map-pin":'<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',list:'<path d="M3 12h.01"/><path d="M3 18h.01"/><path d="M3 6h.01"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M8 6h13"/>',"folder-kanban":'<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/><path d="M8 10v4"/><path d="M12 10v2"/><path d="M16 10v6"/>',waypoints:'<circle cx="12" cy="4.5" r="2.5"/><path d="m10.2 6.3-3.9 3.9"/><circle cx="4.5" cy="12" r="2.5"/><path d="M7 12h10"/><circle cx="19.5" cy="12" r="2.5"/><path d="m13.8 17.7 3.9-3.9"/><circle cx="12" cy="19.5" r="2.5"/>',plug:'<path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/>',calendar:'<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',zap:'<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',"shield-check":'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',"key-round":'<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',"more-horizontal":'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',pencil:'<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',"trash-2":'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>',upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',"clipboard-check":'<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>'};function eo(e){return e>=20?"1.5":e>=16?"1.75":e>=14?"2":"2.25"}function se(e,t=16,n=""){const o=eo(t);return`<svg${n?` class="${n}"`:""} width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${o}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;">${Qs[e]}</svg>`}const $s="pacom.web.spaceScope.v1";function to(){try{if(typeof sessionStorage<"u"){const e=sessionStorage.getItem($s);if(e){const t=JSON.parse(e);if(t&&typeof t=="object"&&"level"in t)return t}}}catch{}return{level:"floor",projectId:Ae.projectId,buildingId:Ae.buildingId,floorId:Ae.floorId}}let Qa=to();function ia(){return Qa}function gt(e){Qa=e;try{typeof sessionStorage<"u"&&sessionStorage.setItem($s,JSON.stringify(e))}catch{}return Qa}function Qe(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function ns(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面"))return 999;const n=t.match(/(-?\d+)/);if(!n)return 0;const o=Number(n[1]);return t.startsWith("B")?-Math.abs(o):o}function ao(e){if(e==="all")return{level:"all-projects"};const t=e.split(":");return t[0]==="project"&&t[1]?{level:"project",projectId:t[1]}:t[0]==="building"&&t[1]&&t[2]?{level:"building",projectId:t[1],buildingId:t[2]}:t[0]==="floor"&&t[1]&&t[2]&&t[3]?{level:"floor",projectId:t[1],buildingId:t[2],floorId:t[3]}:{level:"project",projectId:Ae.projectId}}function no(e,t,n){return n==="project"?e.level==="all-projects"?{level:"project",projectId:t.projects[0]?.id??Ae.projectId}:{level:"project",projectId:e.projectId}:n==="building"&&e.level==="floor"?{level:"building",projectId:e.projectId,buildingId:e.buildingId}:e}function Wt(e){const{session:t,isOpen:n,searchKeyword:o}=e,l=Ja(e.tree,t.scope),m=e.placement==="content",p=m?"":'<span class="pacom-title-slash" aria-hidden="true">/</span>';if(l.projects.length===0)return`${p}<div class="pacom-path-wrap"><span class="pacom-path-trigger is-static"><span class="pacom-path-muted">暂无项目</span></span></div>`;const d=e.maxGranularity??"floor",u=e.activeAlarmCount??0,b=t.scope.allowedZoneIds?.length?t.scope.allowedZoneIds:null,f=S=>t.scope.allowedFloorIds.includes(S),h=l.floors.filter(S=>f(S.id)),g=b||l.projects.length<=1&&l.buildings.length<=1&&h.length<=1?"floors-only":l.projects.length>1?"multi-project":l.buildings.length>1?"single-project-multi-building":"single-building",E=g==="multi-project"&&d!=="project",I=g==="multi-project"||g==="single-project-multi-building",T=g!=="floors-only"&&d!=="project",y=d==="project"&&l.projects.length<=1||g==="floors-only"&&h.length<=1,c=no(e.scope??Qa,l,d),_=c.level==="all-projects"?null:l.projects.find(S=>S.id===c.projectId)??l.projects[0],k=c.level==="building"||c.level==="floor"?l.buildings.find(S=>S.id===c.buildingId):null,R=c.level==="floor"?l.floors.find(S=>S.id===c.floorId):null,L=[];if(c.level==="all-projects")L.push(`全部项目（${l.projects.length}）`);else if(c.level==="project")L.push(Qe(_?.name??"请选择项目"));else if(c.level==="building")_&&L.push(`<span class="pacom-path-muted">${Qe(_.name)}</span>`),L.push(Qe(k?.name??"请选择楼宇"));else{_&&g!=="floors-only"&&L.push(`<span class="pacom-path-muted">${Qe(_.name)}</span>`),k&&T&&L.push(`<span class="pacom-path-muted">${Qe(k.name)}</span>`);const S=!T&&k?`${k.name} ${R?.name??"请选择楼层"}`:R?.name??"请选择楼层";L.push(Qe(S))}const le='<span class="pacom-path-muted" style="margin:0 3px;">｜</span>',ie=[_?.name,k?.name,R?.name].filter(Boolean).join(" / ")||"全部项目",Se=y?`<span class="pacom-path-trigger is-static">${L.join(le)}</span>`:`<button type="button" class="pacom-path-trigger" data-global-space-toggle="1" aria-expanded="${n}" aria-haspopup="dialog" aria-label="查看范围，${Qe(ie)}" title="${Qe(ie)}">
        <span>${L.join(le)}</span>
        <span style="display:inline-flex; color:var(--pacom-text-secondary);">${se("chevron-down",m?16:12)}</span>
      </button>`;if(!n||y)return`${p}<div class="pacom-path-wrap">${Se}</div>`;const pe=o.trim().toLowerCase(),oe=c.level==="all-projects"?l.projects[0]?.id??Ae.projectId:c.projectId,K=c.level==="building"||c.level==="floor"?c.buildingId:l.buildings.find(S=>S.projectId===oe)?.id??Ae.buildingId,ce=S=>l.projects.find(M=>M.id===S)?.name??"",ke=S=>{const M=l.buildings.find(q=>q.id===S);return M?`${ce(M.projectId)} / ${M.name}`:""},O=l.projects.filter(S=>!pe||S.name.toLowerCase().includes(pe)),Y=l.buildings.filter(S=>pe?ke(S.id).toLowerCase().includes(pe):S.projectId===oe),ye=l.floors.filter(S=>pe?`${ke(S.buildingId)} / ${S.name}`.toLowerCase().includes(pe):S.buildingId===K).sort((S,M)=>ns(M.name)-ns(S.name)),be=d==="project"||l.projects.length>1,P=d!=="project"&&I,Z=d==="floor";return`
    ${p}
    <div class="pacom-path-wrap" data-role="global-space-wrap">
      ${Se}
      <div class="pacom-space-popover pacom-path-popover" role="dialog" aria-label="全局空间切换" data-role="global-space-pop">
        <div class="pacom-space-pop-head">
          ${se("search",14)}
          <input type="text" name="globalSpaceSearch" data-global-space-search placeholder="检索园区、楼宇或楼层…" value="${Qe(o)}" aria-label="检索空间" />
          <button type="button" class="pacom-drawer-close" style="width:24px; height:24px;" data-global-space-toggle="1" aria-label="关闭">${se("x",14)}</button>
        </div>
        <div class="pacom-space-pop-cols">
          ${be?`
              <div class="pacom-space-pop-col">
                <div class="pacom-space-pop-label">项目 / 园区</div>
                ${E?`<button type="button" class="pacom-space-pop-item ${c.level==="all-projects"?"is-active":""}" data-global-space-pick="all">
                        <span>全部项目（${l.projects.length}）</span>
                        ${c.level==="all-projects"?se("check",14):""}
                      </button>`:""}
                ${O.map(S=>{const M=c.level==="project"&&c.projectId===S.id;return`<button type="button" class="pacom-space-pop-item ${M?"is-active":""}" data-global-space-pick="project:${Qe(S.id)}">
                      <span>${Qe(S.name)}</span>
                      ${M?se("check",14):se("chevron-right",12)}
                    </button>`}).join("")}
              </div>`:""}
          ${P?`
              <div class="pacom-space-pop-col">
                <div class="pacom-space-pop-label">${Qe(l.projects.find(S=>S.id===oe)?.name??"园区")} ｜ 楼宇</div>
                <button type="button" class="pacom-space-pop-item ${c.level==="project"?"is-active":""}" data-global-space-pick="project:${Qe(oe)}">
                  <span>全园区</span>
                  ${c.level==="project"?se("check",14):""}
                </button>
                ${Y.map(S=>{const M=c.level==="building"&&c.buildingId===S.id;return`<button type="button" class="pacom-space-pop-item ${M?"is-active":""}" data-global-space-pick="building:${Qe(S.projectId)}:${Qe(S.id)}">
                      <span style="display:inline-flex; align-items:center; gap:6px;">
                        <span>${Qe(pe?ke(S.id):S.name)}</span>
                        ${S.id===Ae.buildingId&&u>0?'<span class="pacom-elev-dot"></span>':""}
                      </span>
                      ${M?se("check",14):se("chevron-right",12)}
                    </button>`}).join("")}
              </div>`:""}
          ${Z?`
              <div class="pacom-space-pop-col">
                <div class="pacom-space-pop-label">${Qe(l.buildings.find(S=>S.id===K)?.name??"楼宇")} ｜ 楼层</div>
                ${T?`<button type="button" class="pacom-space-pop-item ${c.level==="building"&&c.buildingId===K?"is-active":""}" data-global-space-pick="building:${Qe(oe)}:${Qe(K)}">
                        <span>整栋</span>
                        ${c.level==="building"&&c.buildingId===K?se("check",14):""}
                      </button>`:""}
                ${ye.map(S=>{const M=f(S.id),q=c.level==="floor"&&c.floorId===S.id,N=S.id===Ae.floorId&&u>0;return`<button type="button" class="pacom-space-pop-item ${q?"is-active":""}" ${M?"":"disabled"} aria-current="${q}" data-global-space-pick="floor:${Qe(l.buildings.find(xe=>xe.id===S.buildingId)?.projectId)}:${Qe(S.buildingId)}:${Qe(S.id)}">
                      <span style="display:inline-flex; align-items:center; gap:6px;">
                        <span>${Qe(pe?`${ke(S.buildingId)} / ${S.name}`:S.name)}</span>
                        ${N?'<span class="pacom-elev-dot"></span>':""}
                      </span>
                      <span class="pacom-row-sub" style="font-size:11px;">${q?se("check",14):M?S.plan?"2D":"待部署":"未授权"}</span>
                    </button>`}).join("")}
              </div>`:""}
        </div>
      </div>
    </div>
  `}function ca(e,t){e.querySelectorAll("[data-global-space-toggle]").forEach(l=>{l.addEventListener("click",m=>{m.stopPropagation(),t.onToggle()})});const n=e.querySelector("[data-global-space-search]"),o=e.querySelector('[data-role="global-space-pop"]');o?.addEventListener("keydown",l=>{if(l.key==="Escape"){l.preventDefault(),l.stopPropagation(),t.onToggle(),e.querySelector("button.pacom-path-trigger")?.focus({preventScroll:!0});return}if(!["ArrowDown","ArrowUp","Home","End"].includes(l.key)||l.target===n&&(l.key==="Home"||l.key==="End"))return;const m=Array.from(o.querySelectorAll("[data-global-space-pick]:not(:disabled)"));if(!m.length)return;l.preventDefault();const p=m.indexOf(document.activeElement);let d=Math.min(p+1,m.length-1);l.key==="ArrowUp"&&(d=p<0?m.length-1:Math.max(0,p-1)),l.key==="Home"&&(d=0),l.key==="End"&&(d=m.length-1),m[d]?.focus()}),n?.addEventListener("input",l=>{t.onSearch(l.currentTarget.value)}),e.querySelectorAll("[data-global-space-pick]").forEach(l=>{l.addEventListener("click",m=>{m.stopPropagation();const p=l.dataset.globalSpacePick;if(!p)return;const d=gt(ao(p));t.onPick(d)})})}const $n=["org_admin","project_admin","operator","space_user"],so=[{module:"首页与设备控制",org_admin:{text:"机构全范围读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"授权范围读写",tone:"online"},space_user:{text:"授权空间可控",tone:"online"}},{module:"数据分析与报表导出",org_admin:{text:"查看与导出",tone:"online"},project_admin:{text:"查看与导出",tone:"online"},operator:{text:"查看与导出",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"告警工单与运维工单",org_admin:{text:"处置与派单",tone:"online"},project_admin:{text:"处置与派单",tone:"online"},operator:{text:"处置与派单",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"场景与快捷场景",org_admin:{text:"编排与执行",tone:"online"},project_admin:{text:"编排与执行",tone:"online"},operator:{text:"执行与编排",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"运行设置（日历/能耗/保护）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"系统部署（项目/设备/拓扑）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"成员管理与限时提权审批",org_admin:{text:"机构级管理与审批",tone:"accent"},project_admin:{text:"项目内管理与审批",tone:"accent"},operator:{text:"仅查看本人提权",tone:"neutral"},space_user:{text:"不可见",tone:"neutral"}},{module:"安全与操作审计日志（SR 6.1）",org_admin:{text:"只读查阅（防篡改）",tone:"accent"},project_admin:{text:"只读查阅（防篡改）",tone:"accent"},operator:{text:"无权访问",tone:"neutral"},space_user:{text:"无权访问",tone:"neutral"}}];function De(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function wn(e){return e?e.slice(0,16).replace("T"," "):"—"}function Na(e){return e==="deployment"?"系统部署":"运行设置"}async function oo(e,t,n,o,l){const m=n.scope.canManageMembers,p=n.scope.canGrantOverride,d=n.scope.canViewAuditLogs,u=p||n.role==="operator",b=n.role!=="space_user";let f="profile",h=b?await t.listOrgMembers().catch(()=>[]):[],g=u?await t.listOverrides().catch(()=>[]):[],E=d?await t.listAuditLogs().catch(()=>[]):[],I="",T="all",y="all",c="all",_=!1,k=!1,R=n.displayName,L=n.role==="org_admin"?"机构负责人":n.role==="project_admin"?"项目负责人":n.role==="operator"?"运行值守工程师":"园区空间用户",le="138-0013-8072",ie="",Se="";const pe={profile:{label:"个人资料",icon:"user",subtitle:"管理个人联系信息、查看当前角色与空间授权范围，以及本人正在生效的临时提权。"},members:{label:"成员管理",icon:"users",subtitle:"严格落实唯一账号与独立认证（SR 1.1），按 4 级角色与空间范围维护机构成员。"},roles:{label:"角色权限",icon:"shield-check",subtitle:"遵循 IEC 62443-3-3 与等保 2.0 最小权限原则，写权限与读权限严格隔离。"},overrides:{label:"限时提权",icon:"key-round",subtitle:"按 IEC 62443-3-3 SR 2.1 RE 3 为运营人员授予限时修改权，必须记录审批人与事由，到期自动收回。"},audit:{label:"审计日志",icon:"file-text",subtitle:"按 SR 6.1 仅授权管理员只读访问，防篡改记录所有登录、控制、配置变更与越权拦截事件。"}};async function oe(){const[M,q,N,xe]=await Promise.all([t.getSession(),b?t.listOrgMembers().catch(()=>[]):Promise.resolve([]),u?t.listOverrides().catch(()=>[]):Promise.resolve([]),d?t.listAuditLogs().catch(()=>[]):Promise.resolve([])]);h=q,g=N,E=xe,M&&(n=M,o(M)),Z()}function K(){const M=["profile"];return b&&M.push("members","roles"),u&&M.push("overrides"),d&&M.push("audit"),`
      <aside class="pacom-unified-rail" aria-label="机构与账户菜单">
        <div class="pacom-unified-group">
          ${M.map(q=>{const N=pe[q],xe=q==="overrides"?g.filter($=>$.status==="active").length:0;return`
                <button type="button" class="pacom-unified-item" aria-current="${f===q}" data-anav="${q}">
                  ${se(N.icon,16)}
                  <span>${N.label}</span>
                  ${xe>0?`<span class="pacom-badge pacom-badge--accent" style="margin-left:auto;">${xe}</span>`:""}
                </button>`}).join("")}
        </div>
      </aside>
    `}function ce(){return f==="members"&&m?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-invite="1">+ 邀请成员</button>':f==="overrides"&&p?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-grant="1">+ 授予限时提权</button>':f==="audit"?'<span class="pacom-badge pacom-badge--neutral">只读防篡改 ｜ SR 6.1</span>':""}function ke(){const M=n.scope.activeOverrides.filter(N=>N.status==="active"),q=n.scope.allowedZoneIds?.length?`授权 ${n.scope.allowedFloorIds.length} 个楼层 ｜ ${n.scope.allowedZoneIds.length} 个指定功能区`:`授权 ${n.scope.allowedProjectIds.length} 个项目 ｜ ${n.scope.allowedBuildingIds.length} 栋楼宇 ｜ ${n.scope.allowedFloorIds.length} 个楼层`;return`
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">个人资料与联系方式</h2>
          <span class="pacom-badge pacom-badge--accent">${De(n.roleLabel)}</span>
        </div>
        <form class="pacom-settings-card" data-role="profile-form">
          <div class="pacom-setting-row">
            <div class="pacom-setting-meta">
              <span class="pacom-setting-title">唯一身份与职务</span>
              <span class="pacom-setting-desc">账号编号：${De(n.userId)}（独立实名账号，禁止共用）</span>
            </div>
            <div class="pacom-setting-control" style="flex-wrap:wrap;">
              <input class="pacom-input" style="width:140px;" name="displayName" value="${De(R)}" aria-label="显示姓名" required />
              <input class="pacom-input" style="width:170px;" name="jobTitle" value="${De(L)}" aria-label="岗位职务" />
            </div>
          </div>
          <div class="pacom-setting-row">
            <div class="pacom-setting-meta">
              <span class="pacom-setting-title">告警接收手机号</span>
              <span class="pacom-setting-desc">用于接收重要告警短信与审批通知</span>
            </div>
            <div class="pacom-setting-control">
              <input class="pacom-input" style="width:170px;" name="phone" value="${De(le)}" placeholder="138-xxxx-xxxx" aria-label="手机号" />
              <button type="submit" class="pacom-btn pacom-btn--primary">保存资料</button>
            </div>
          </div>
        </form>
      </section>

      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">当前权限与空间范围</h2>
          <span class="pacom-row-sub">${De(q)}</span>
        </div>
        <div class="pacom-settings-card">
          <div class="pacom-setting-row">
            <div class="pacom-setting-meta">
              <span class="pacom-setting-title">角色职责</span>
              <span class="pacom-setting-desc">${De(as[n.role])}</span>
            </div>
            <span class="pacom-badge pacom-badge--online">${De(n.roleLabel)}</span>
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
          ${M.length>0?M.map(N=>`
                    <div class="pacom-setting-row">
                      <div class="pacom-setting-meta">
                        <span class="pacom-setting-title">生效中的限时提权：${De(Na(N.module))}（${N.durationHours}h）</span>
                        <span class="pacom-setting-desc">审批人：${De(N.approvedBy)} ｜ 到期时间：${De(wn(N.expiresAt))} ｜ 事由：${De(N.reason)}</span>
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
    `}function O(){const M=I.trim().toLowerCase(),q=h.filter(N=>T!=="all"&&N.role!==T?!1:M?`${N.displayName} ${N.email} ${N.roleLabel} ${N.scopeSummary}`.toLowerCase().includes(M):!0);return`
      <div class="pacom-log-toolbar">
        <div class="pacom-log-filters">
          <input class="pacom-input" name="memberSearch" style="width:240px;" data-member-search placeholder="搜索成员姓名或授权范围…" value="${De(I)}" aria-label="搜索机构成员" />
          <select class="pacom-select" name="memberRoleFilter" data-role-filter aria-label="按角色筛选">
            <option value="all" ${T==="all"?"selected":""}>全部角色（${h.length}）</option>
            ${$n.map(N=>`<option value="${N}" ${T===N?"selected":""}>${De(Oa[N])}</option>`).join("")}
          </select>
        </div>
        <span class="pacom-row-sub">显示 ${q.length} / ${h.length} 人</span>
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
              ${q.length===0?'<tr><td colspan="4"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>无匹配成员</strong><span>可调整搜索关键词或角色筛选。</span></div></td></tr>':q.map(N=>`
                        <tr>
                          <td>
                            <div style="display:flex; align-items:center; gap:10px;">
                              <span class="pacom-pop-avatar">${De(N.displayName.slice(0,1))}</span>
                              <div>
                                <div style="font-weight:450;">${De(N.displayName)}</div>
                                ${m?`<div class="pacom-row-sub">${De(N.email)}</div>`:""}
                              </div>
                            </div>
                          </td>
                          <td><span class="pacom-badge ${N.role==="org_admin"||N.role==="project_admin"?"pacom-badge--accent":"pacom-badge--neutral"}">${De(N.roleLabel)}</span></td>
                          <td><span class="pacom-row-sub">${De(N.scopeSummary)}</span></td>
                          <td>
                            <span class="pacom-badge ${N.status==="active"?"pacom-badge--online":"pacom-badge--neutral"}">
                              ${N.status==="active"?"正常":N.status==="invited"?"邀请中":"已停用"}
                            </span>
                          </td>
                        </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `}function Y(){return`
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">四级标准角色说明</h2>
          <span class="pacom-row-sub">IEC 62443-3-3 SR 2.1 RE 2 ｜ 最小权限与职责分离</span>
        </div>
        <div class="pacom-settings-card">
          ${$n.map(M=>{const q=h.filter(N=>N.role===M).length;return`
              <div class="pacom-setting-row">
                <div class="pacom-setting-meta">
                  <span class="pacom-setting-title">${De(Oa[M])}</span>
                  <span class="pacom-setting-desc">${De(as[M])}</span>
                </div>
                <span class="pacom-badge pacom-badge--neutral">${q} 人</span>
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
                ${so.map(M=>`
                  <tr>
                    <td><strong style="font-weight:450;">${De(M.module)}</strong></td>
                    <td><span class="pacom-badge pacom-badge--${M.org_admin.tone}">${De(M.org_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${M.project_admin.tone}">${De(M.project_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${M.operator.tone}">${De(M.operator.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${M.space_user.tone}">${De(M.space_user.text)}</span></td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `}function ye(){return`
      <div class="pacom-kpi-strip pacom-kpi-strip--3" role="region" aria-label="限时提权统计">
        <div class="pacom-kpi-cell">
          <span class="pacom-kpi-label">当前生效提权</span>
          <div class="pacom-kpi-value">${g.filter(q=>q.status==="active").length}<span class="pacom-kpi-unit">条</span></div>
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
          <span class="pacom-row-sub">${p?"可为运营人员开启「系统部署」或「运行设置」限时修改权":"展示管理员为你授予的临时提权记录"}</span>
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
                  ${p?'<th style="text-align:right;">操作</th>':""}
                </tr>
              </thead>
              <tbody>
                ${g.length===0?`<tr><td colspan="${p?6:5}"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>暂无限时提权记录</strong><span>${p?"点击右上角「+ 授予限时提权」为运营人员按需开启限时修改权。":"当前无需临时提权，「运行设置」与「系统部署」保持默认只读。"}</span></div></td></tr>`:g.map(q=>`
                          <tr>
                            <td><strong style="font-weight:450;">${De(q.targetUserName)}</strong></td>
                            <td><span class="pacom-badge pacom-badge--accent">${De(Na(q.module))}</span></td>
                            <td>
                              <div>${q.durationHours} 小时</div>
                              <div class="pacom-row-sub">至 ${De(wn(q.expiresAt))}</div>
                            </td>
                            <td>
                              <div>${De(q.approvedBy)}</div>
                              <div class="pacom-row-sub">${De(q.reason)}</div>
                            </td>
                            <td>
                              <span class="pacom-badge ${q.status==="active"?"pacom-badge--online":q.status==="revoked"?"pacom-badge--warning":"pacom-badge--neutral"}">
                                ${q.status==="active"?"生效中":q.status==="revoked"?"已收回":"已到期"}
                              </span>
                            </td>
                            ${p?`<td style="text-align:right;">
                                    ${q.status==="active"?`<button type="button" class="pacom-btn pacom-btn--danger pacom-btn--sm" data-revoke-override="${De(q.id)}">提前收回</button>`:`<span class="pacom-row-sub">${q.revokedBy?`${De(q.revokedBy)} 收回`:"已结束"}</span>`}
                                  </td>`:""}
                          </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `}function be(){const M=E.filter(q=>{if(y==="success"&&q.result!=="success"||y==="denied"&&q.result==="success")return!1;if(c!=="all"){const N=`${q.action} ${q.target}`.toLowerCase();if(c==="control"&&!N.includes("control")&&!N.includes("scene")||c==="alarm"&&!N.includes("alarm")&&!N.includes("work")||c==="deploy"&&!N.includes("deploy")&&!N.includes("plan")&&!N.includes("hardware")&&!N.includes("project")&&!N.includes("building")&&!N.includes("floor")&&!N.includes("zone")||c==="settings"&&!N.includes("settings")||c==="override"&&!N.includes("override"))return!1}return!0});return`
      <div class="pacom-log-toolbar">
        <div class="pacom-log-filters">
          <select class="pacom-select" name="auditActionCat" data-audit-cat aria-label="按行为类别筛选">
            <option value="all" ${c==="all"?"selected":""}>全部操作类别</option>
            <option value="override" ${c==="override"?"selected":""}>限时提权审批</option>
            <option value="control" ${c==="control"?"selected":""}>设备控制与场景</option>
            <option value="alarm" ${c==="alarm"?"selected":""}>告警与工单处置</option>
            <option value="deploy" ${c==="deploy"?"selected":""}>系统部署与空间</option>
            <option value="settings" ${c==="settings"?"selected":""}>运行设置变更</option>
          </select>
          <div class="pacom-tabs" role="tablist" aria-label="按执行结果筛选">
            <button type="button" class="pacom-tab" role="tab" aria-selected="${y==="all"}" data-audit-filter="all">全部（${E.length}）</button>
            <button type="button" class="pacom-tab" role="tab" aria-selected="${y==="success"}" data-audit-filter="success">成功</button>
            <button type="button" class="pacom-tab" role="tab" aria-selected="${y==="denied"}" data-audit-filter="denied">已拦截</button>
          </div>
        </div>
        <span class="pacom-row-sub">共 ${M.length} 条只读记录</span>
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
              ${M.length===0?'<tr><td colspan="5"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>无匹配审计记录</strong><span>可放宽筛选条件查看全部日志。</span></div></td></tr>':M.map(q=>`
                        <tr>
                          <td>
                            <div style="font-weight:450;">${De(q.action)}</div>
                            ${q.detail?`<div class="pacom-row-sub">${De(q.detail)}</div>`:""}
                          </td>
                          <td><code style="font-size:12px;">${De(q.target)}</code></td>
                          <td>
                            <div>${De(q.actor)}</div>
                            <div class="pacom-row-sub">${De(Oa[q.role]??q.role)}</div>
                          </td>
                          <td><span class="pacom-row-sub">${De(wn(q.at))}</span></td>
                          <td style="text-align:right;">
                            <span class="pacom-badge ${q.result==="success"?"pacom-badge--online":"pacom-badge--critical"}">
                              ${q.result==="success"?"成功":"已拦截"}
                            </span>
                          </td>
                        </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `}function P(){const M=[];if(_&&m){const q=n.role==="org_admin"?$n:["project_admin","operator","space_user"];M.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="邀请成员">
          <form class="dep-modal-card" data-role="invite-form" style="width:min(460px, 92vw);">
            <div class="dep-modal-head">
              <strong style="font-size:15px; font-weight:500;">邀请新成员</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${se("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              <label class="dep-field">
                <span class="dep-field-label">成员电子邮箱（唯一登录账号）</span>
                <input class="pacom-input" name="email" type="email" placeholder="colleague@gzlab.ac.cn" required />
              </label>
              <label class="dep-field">
                <span class="dep-field-label">分配角色</span>
                <select class="pacom-select" name="role">
                  ${q.map(N=>`<option value="${N}">${De(Oa[N])}</option>`).join("")}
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
        </div>`)}if(k&&p){const q=h.filter(N=>N.role==="operator");M.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="授予限时提权">
          <form class="dep-modal-card" data-role="grant-override-form" style="width:min(480px, 92vw);">
            <div class="dep-modal-head">
              <strong style="font-size:15px; font-weight:500;">授予运营人员限时提权（SR 2.1 RE 3）</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${se("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              <label class="dep-field">
                <span class="dep-field-label">目标运营人员</span>
                <select class="pacom-select" name="targetUserId" required>
                  ${q.length===0?'<option value="">暂无运营人员</option>':q.map(N=>`<option value="${De(N.userId)}">${De(N.displayName)}（${De(N.email)}）</option>`).join("")}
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
                <input class="pacom-input" name="reason" placeholder="例如：E栋 7F 新装照明回路调试与设备标记" required />
              </label>
            </div>
            <div class="dep-modal-foot">
              <span class="pacom-row-sub">审批人：${De(n.displayName)}</span>
              <div style="display:flex; gap:8px;">
                <button type="button" class="pacom-btn pacom-btn--sm" data-close-modals="1">取消</button>
                <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${q.length===0?"disabled":""}>确认授权</button>
              </div>
            </div>
          </form>
        </div>`)}return M.join("")}function Z(){const M=pe[f],q=ce();e.innerHTML=`
      <div class="pacom-shell">
        <header class="pacom-header">
          <div class="pacom-header-top">
            <div class="pacom-title-group">
              <h1 class="pacom-title">机构与账户</h1>
            </div>
            <div class="pacom-header-meta">
              <span class="pacom-badge pacom-badge--neutral">${De(n.roleLabel)}</span>
            </div>
          </div>
        </header>

        <div class="pacom-unified-sheet">
          ${K()}
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head ${q?"pacom-unified-head--split":""}">
                <div class="pacom-unified-head-copy">
                  <h2 class="pacom-unified-title">${M.label}</h2>
                  <p class="pacom-unified-subtitle">${M.subtitle}</p>
                </div>
                ${q?`<div class="pacom-unified-head-actions">${q}</div>`:""}
              </div>
              ${ie?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${De(ie)}</span></div>`:""}
              ${Se?`<div class="pacom-alert-banner">${De(Se)}</div>`:""}
              ${f==="profile"?ke():f==="members"?O():f==="roles"?Y():f==="overrides"?ye():be()}
            </div>
          </div>
        </div>
      </div>
      ${P()}
    `,S()}function S(){e.querySelectorAll("[data-anav]").forEach(q=>{q.addEventListener("click",()=>{f=q.dataset.anav??"profile",ie="",Se="",Z()})}),e.querySelector('[data-role="profile-form"]')?.addEventListener("submit",q=>{q.preventDefault();const N=new FormData(q.currentTarget);R=String(N.get("displayName")??"").trim()||n.displayName,L=String(N.get("jobTitle")??"").trim()||L,le=String(N.get("phone")??"").trim()||le,ie=`已保存个人资料：${R}（${L}）｜ ${le}`,Z()}),e.querySelector('[data-role="logout-btn"]')?.addEventListener("click",async()=>{await t.logout(),window.location.hash="#login",l()}),e.querySelector("[data-open-invite]")?.addEventListener("click",()=>{_=!0,k=!1,Z()}),e.querySelector("[data-open-grant]")?.addEventListener("click",()=>{k=!0,_=!1,Z()}),e.querySelectorAll("[data-close-modals]").forEach(q=>{q.addEventListener("click",()=>{_=!1,k=!1,Z()})}),e.querySelectorAll("[data-modal-scrim]").forEach(q=>{q.addEventListener("click",N=>{N.target===q&&(_=!1,k=!1,Z())})}),e.querySelector("[data-member-search]")?.addEventListener("input",q=>{const N=q.currentTarget,xe=N.selectionStart??N.value.length;I=N.value,Z();const $=e.querySelector("[data-member-search]");$&&($.focus(),$.setSelectionRange(xe,xe))}),e.querySelector("[data-role-filter]")?.addEventListener("change",q=>{T=q.currentTarget.value,Z()}),e.querySelector('[data-role="invite-form"]')?.addEventListener("submit",async q=>{q.preventDefault(),Se="";const N=new FormData(q.currentTarget);try{const xe=await t.inviteOrgMember(String(N.get("email")??""),String(N.get("role")));_=!1,ie=`已向 ${xe.email} 发送「${xe.roleLabel}」邀请。`,await oe()}catch(xe){Se=xe instanceof Error?xe.message:String(xe),Z()}}),e.querySelector('[data-role="grant-override-form"]')?.addEventListener("submit",async q=>{q.preventDefault(),Se="";const N=new FormData(q.currentTarget);try{const xe=await t.grantOverride({targetUserId:String(N.get("targetUserId")??""),module:String(N.get("module")??"deployment"),durationHours:Number(N.get("durationHours")??8),reason:String(N.get("reason")??"")});k=!1,ie=`已为「${xe.targetUserName}」开启「${Na(xe.module)}」${xe.durationHours} 小时限时修改权，到期自动收回。`,await oe()}catch(xe){Se=xe instanceof Error?xe.message:String(xe),Z()}}),e.querySelectorAll("[data-revoke-override]").forEach(q=>{q.addEventListener("click",async()=>{const N=q.dataset.revokeOverride;if(N){Se="";try{const xe=await t.revokeOverride(N);ie=`已提前收回「${xe.targetUserName}」的「${Na(xe.module)}」限时修改权。`,await oe()}catch(xe){Se=xe instanceof Error?xe.message:String(xe),Z()}}})}),e.querySelectorAll("[data-audit-filter]").forEach(q=>{q.addEventListener("click",()=>{y=q.dataset.auditFilter??"all",Z()})}),e.querySelector("[data-audit-cat]")?.addEventListener("change",q=>{c=q.currentTarget.value??"all",Z()})}Z()}function a(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}const Vt={open:"待分派",assigned:"已指派",in_progress:"处理中",resolved:"已解决",closed:"已关闭"},lo={critical:{label:"严重",cls:"pacom-badge--critical"},major:{label:"重要",cls:"pacom-badge--warning"},minor:{label:"一般",cls:"pacom-badge--accent"},info:{label:"提示",cls:"pacom-badge--neutral"}},io={"zone-e7f-lab-east":"东侧实验区","zone-e7f-office-west":"西侧办公区","zone-e7f-meeting-702":"702 会议室","zone-e7f-corridor":"核心走廊与弱电井"};function co(e){const t=`${e.title} ${e.message}`.toLowerCase();return t.includes("离线")||t.includes("modbus")||t.includes("心跳")?"建议先运行下方「单机自检（FTT）」或在「系统部署 → 网关与数据健康」核查 RS485/Modbus 链路状态，排除通信中断后再派单现场排查。":t.includes("co₂")||t.includes("co2")||t.includes("新风")?"建议在「首页」提高该区域新风/空调风速，或前往「场景」检查 CO₂ 联动阈值。":"建议先点击右侧「定位到首页」或「查看时序对比」核查实时工况，确认后可标记已处置或一键转工单。"}function ro(e){return e.severity==="critical"?{duration:"9.2h",trend:"↑ 24%",worsening:!0}:e.severity==="major"?{duration:"6.5h",trend:"↑ 18%",worsening:!0}:{duration:"2.1h",trend:"↓ 8%",worsening:!1}}function xn(e){const t=`${e.title} ${e.message}`.toLowerCase();return t.includes("离线")||t.includes("vav")||e.severity==="critical"?{costYuan:840,costLabel:"¥ 840/月",comfortLabel:"舒适度 -4%"}:t.includes("co₂")||t.includes("co2")||e.severity==="major"?{costYuan:580,costLabel:"¥ 580/月",comfortLabel:"空气质量关注"}:{costYuan:210,costLabel:"¥ 210/月",comfortLabel:"能效轻度偏离"}}async function po(e,t,n){const o=new URLSearchParams(window.location.hash.split("?")[1]??""),l=o.get("alarm"),m=o.get("wo"),p=n.scope.canManageAlarms;let d=await t.getSpatialTree(),u=ia(),b=!1,f="",h=[],g=[],E=[],I=m?"workorders":"alarms",T="all",y="all",c="all",_="impact",k=!1,R="",L=l,le=m,ie=null,Se=null,pe="resolved";const oe=new Set,K=new Map,ce=new Map,ke=new Map,O=new Map;let Y="",ye="";function be(q){const N=O.get(q.id);if(N)return N;const xe=q.id.match(/(\d+)$/),$=`WO-2026-${xe?xe[1]:q.id.replace(/[^a-zA-Z0-9]/g,"").slice(-3).toUpperCase()}`,J={estCost:"¥ 450",actualCost:q.status==="closed"?"¥ 380":"--",cmmsNo:$,assigneeGroup:"暖通运维组",tasks:[{id:`${q.id}-t1`,label:"核查设备供电与现场指示灯状态",done:q.status!=="open"},{id:`${q.id}-t2`,label:"实测送风/回风温度并确认执行器动作",done:q.status==="resolved"||q.status==="closed",reading:"23.6",unit:"°C"}],history:[{at:q.createdAt?q.createdAt.slice(5,16).replace("T"," "):"刚刚",text:`创建工单并同步至 CMMS（${$}）`}]};return O.set(q.id,J),J}async function P(){[h,g,E]=await Promise.all([t.listAlarms(Ae.floorId),t.listWorkOrders(Ae.floorId),t.getFloorDevices(Ae.floorId).catch(()=>[])]),g.forEach(q=>be(q)),M()}function Z(q){if(!q)return{name:"楼层通用",zone:"E7F",dev:null};const N=E.find(xe=>xe.id===q)??null;return N?{name:N.name,zone:(N.logicalZoneId?io[N.logicalZoneId]:void 0)??"E7F",dev:N}:{name:q,zone:"E7F",dev:null}}function S(q){const N=Z(q.deviceId).dev;N&&N.connectivity==="offline"?ke.set(q.id,{verdict:"fail",summary:`前置检查未通过（FAIL）：「${N.name}」通信离线，未向现场 BMS 下发任何覆盖指令。`,steps:["1. 前置检查（Pre-check）：通信心跳检测失败，已安全中止","2. 下发序列（Sequence）：已跳过（保护现场工况）","3. 诊断建议：优先检查 E7F 主控网关端口 502 与 RS485 链路"]}):ke.set(q.id,{verdict:"pass",summary:`自检通过（PASS）：「${N?.name??q.deviceId}」前置门控通过 → 指令下发与回读一致 → 已自动安全复位。`,steps:["1. 前置检查（Pre-check）：设备在线且处于运行工况（通过）","2. 下发序列（Sequence）：试探指令回读响应 18 ms（通过）","3. 自动复位（Restore）：已恢复原自动策略设定值（通过）"]}),L=q.id,M()}function M(){const q=h.filter(C=>C.status==="active"&&!K.has(C.id)),N=g.filter(C=>!be(C).cancelled&&(C.status==="open"||C.status==="assigned"||C.status==="in_progress")),xe=h.filter(C=>C.status!=="active").length+ce.size,$=0,J=K.size,ee=R.trim().toLowerCase(),je=h.filter(C=>{const z=K.has(C.id);if(T==="snoozed"){if(!z)return!1}else if(T==="active"){if(C.status!=="active"||z)return!1}else if(T==="acknowledged"){if(C.status!=="acknowledged")return!1}else if(z)return!1;if(c!=="all"&&C.severity!==c)return!1;if(!ee)return!0;const ve=Z(C.deviceId);return`${C.title} ${C.message} ${ve.name} ${ve.zone} ${C.deviceId}`.toLowerCase().includes(ee)}),U=new Map;for(const C of je){const z=`${C.title} ${C.message}`.toLowerCase(),ve=z.includes("离线")||z.includes("modbus")||z.includes("通信"),B=k?ve?"root-gateway-modbus":C.deviceId:C.id,ae=ve?"根因：E7F 主控网关通信链路":`根因：${Z(C.deviceId).name}`,Le=U.get(B)??{rootLabel:ae,items:[]};Le.items.push(C),U.set(B,Le)}const V=Array.from(U.values());_==="impact"&&V.sort((C,z)=>xn(z.items[0]).costYuan-xn(C.items[0]).costYuan);const X=g.filter(C=>{const z=be(C);if(y==="cancelled"){if(!z.cancelled)return!1}else if(z.cancelled||y==="open"&&(C.status==="resolved"||C.status==="closed")||y==="resolved"&&C.status!=="resolved"||y==="closed"&&C.status!=="closed")return!1;if(!ee)return!0;const ve=Z(C.deviceId);return`${C.title} ${C.description} ${C.id} ${z.cmmsNo} ${ve.name}`.toLowerCase().includes(ee)});e.innerHTML=`
      <div class="pacom-shell">
        <header class="pacom-header">
          <div class="pacom-header-top">
            <div class="pacom-title-group">
              <h1 class="pacom-title">告警工单</h1>
              ${Wt({tree:d,session:n,scope:u,activeAlarmCount:q.length,isOpen:b,searchKeyword:f})}
            </div>

            <div class="pacom-header-meta">
              ${I==="alarms"?`
                  <label style="display:inline-flex; align-items:center; gap:8px; font-size:13px; color:var(--pacom-text-body); cursor:pointer;">
                    <span>根因归并</span>
                    <button type="button" class="pacom-switch" role="switch" aria-checked="${k}" data-toggle-group="1" aria-label="按拓扑根因归并">
                      <span class="pacom-switch-thumb"></span>
                    </button>
                  </label>`:""}
              <span class="pacom-badge ${n.scope.canManageAlarms?"pacom-badge--online":"pacom-badge--warning"}">
                ${n.scope.canManageAlarms?"可处置与转单":"只读权限"}
              </span>
              <button class="pacom-icon-btn" data-refresh-alarms="1" title="刷新告警与工单" aria-label="刷新告警与工单">${se("refresh-cw",14)}</button>
            </div>
          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="告警工单视图">
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${I==="alarms"}" data-main-tab="alarms">实时告警（${h.length-J}）</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${I==="workorders"}" data-main-tab="workorders">运维工单（${g.length}）</button>
          </nav>
        </header>

        <div class="pacom-content-page" style="padding:6px 4px 24px;">
          <div class="pacom-kpi-strip" role="region" aria-label="告警闭环状态筛选">
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="active"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${I==="alarms"&&T==="active"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">待处理告警</span>
              <div class="pacom-kpi-value">${q.length}<span class="pacom-kpi-unit">条 ｜ 预估 ¥1,420/月</span></div>
              <span class="pacom-kpi-delta">点击筛选待处理告警</span>
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="workorders"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${I==="workorders"&&y==="open"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">处理中工单</span>
              <div class="pacom-kpi-value">${N.length}<span class="pacom-kpi-unit">单</span></div>
              <span class="pacom-kpi-delta">已同步 CMMS 跟踪闭环</span>
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="acknowledged"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${I==="alarms"&&T==="acknowledged"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">已闭环生效</span>
              <div class="pacom-kpi-value">${xe}<span class="pacom-kpi-unit">项</span></div>
              <span class="pacom-kpi-delta">关单后持续 24h 无复发</span>
            </button>
            <div class="pacom-kpi-cell">
              <span class="pacom-kpi-label">关单复发待查</span>
              <div class="pacom-kpi-value" style="color:var(--pacom-status-online);">${$}<span class="pacom-kpi-unit">项</span></div>
              <span class="pacom-kpi-delta">24h 复发自动回标待查</span>
            </div>
          </div>

          ${Y?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${a(Y)}</span></div>`:""}
          ${ye?`<div class="pacom-alert-banner">${a(ye)}</div>`:""}

          ${I==="alarms"?`
              <section class="pacom-table-card">
                <div class="pacom-table-toolbar">
                  <div class="pacom-table-toolbar-group" style="flex:1; min-width:240px;">
                    <input class="pacom-input" name="alarmSearch" style="max-width:240px;" data-alarm-search placeholder="搜索告警、设备或功能区…" value="${a(R)}" aria-label="搜索告警" />
                    <select class="pacom-select" name="severityFilter" data-severity-filter aria-label="按告警级别筛选">
                      <option value="all" ${c==="all"?"selected":""}>全部级别</option>
                      <option value="critical" ${c==="critical"?"selected":""}>严重</option>
                      <option value="major" ${c==="major"?"selected":""}>重要</option>
                      <option value="minor" ${c==="minor"?"selected":""}>一般</option>
                    </select>
                    <select class="pacom-select" name="alarmSort" data-alarm-sort aria-label="告警排序方式">
                      <option value="impact" ${_==="impact"?"selected":""}>按影响优先</option>
                      <option value="time" ${_==="time"?"selected":""}>按触发时间</option>
                    </select>
                    <div class="pacom-tabs" role="group" aria-label="按状态筛选">
                      <button class="pacom-tab" aria-selected="${T==="all"}" data-status-pill="all">全部</button>
                      <button class="pacom-tab" aria-selected="${T==="active"}" data-status-pill="active">待处理</button>
                      <button class="pacom-tab" aria-selected="${T==="acknowledged"}" data-status-pill="acknowledged">已确认</button>
                      <button class="pacom-tab" aria-selected="${T==="snoozed"}" data-status-pill="snoozed">已忽略（${J}）</button>
                    </div>
                  </div>
                  <div class="pacom-table-toolbar-group">
                    ${oe.size>0&&n.scope.canManageAlarms?`<button type="button" class="pacom-btn pacom-btn--primary" data-batch-ack="1">批量确认（${oe.size}）</button>`:""}
                    <span class="pacom-row-sub">共 ${V.length} 项</span>
                  </div>
                </div>
                ${V.length===0?'<div class="pacom-empty-state"><strong>当前条件下无告警</strong><span>楼层运行平稳，可切换筛选条件查看全部记录。</span></div>':`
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
                          ${V.map(C=>{const z=C.items[0],ve=lo[z.severity]??{label:z.severity,cls:"pacom-badge--neutral"},B=Z(z.deviceId),ae=ro(z),Le=xn(z),$e=L===z.id,We=K.get(z.id),Je=!!We,ht=oe.has(z.id),st=ke.get(z.id);return`
                                <tr>
                                  <td>
                                    <input type="checkbox" name="alarmCheck-${a(z.id)}" data-check-alarm="${a(z.id)}" ${ht?"checked":""} ${!p||z.status!=="active"||Je?"disabled":""} aria-label="选择 ${a(z.title)}" />
                                  </td>
                                  <td><span class="pacom-badge ${ve.cls}">${a(ve.label)}</span></td>
                                  <td>
                                    <div style="font-weight:500; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                      <span>${a(z.title)}</span>
                                      ${k?`<span class="pacom-badge pacom-badge--accent">${a(C.rootLabel)}${C.items.length>1?` ｜ 影响 ${C.items.length} 项`:""}</span>`:""}
                                      ${st?`<span class="pacom-badge ${st.verdict==="pass"?"pacom-badge--online":"pacom-badge--critical"}">自检 ${a(st.verdict.toUpperCase())}</span>`:""}
                                    </div>
                                    <div class="pacom-row-sub">${a(z.message)}</div>
                                  </td>
                                  <td>
                                    <div style="font-weight:500;">${a(B.name)}</div>
                                    <div class="pacom-row-sub">${a(B.zone)}</div>
                                  </td>
                                  <td>
                                    <div style="font-weight:500; color:var(--pacom-status-warning);">${a(Le.costLabel)}</div>
                                    <div class="pacom-row-sub">${a(Le.comfortLabel)}</div>
                                  </td>
                                  <td>
                                    <div style="font-weight:500;">${a(ae.duration)}</div>
                                    <div class="pacom-row-sub" style="color:${ae.worsening?"var(--pacom-status-warning)":"var(--pacom-status-online)"};">${a(ae.trend)}</div>
                                  </td>
                                  <td>
                                    <span class="pacom-badge ${Je?"pacom-badge--neutral":z.status==="active"?"pacom-badge--warning":"pacom-badge--online"}">
                                      ${Je?`忽略 ${a(We?.duration)}`:z.status==="active"?"待处理":"已确认"}
                                    </span>
                                  </td>
                                  <td>
                                    <div style="display:flex; justify-content:flex-end; gap:6px; align-items:center;">
                                      ${Je?`<button class="pacom-btn" data-unsnooze="${a(z.id)}" ${p?"":"disabled"}>恢复监控</button>`:`
                                            ${z.status==="active"?`<button class="pacom-btn" data-mark-actioned="${a(z.id)}" ${p?"":"disabled"}>标记已处置</button>`:""}
                                            ${z.workOrderId?'<span class="pacom-badge pacom-badge--accent">已转单</span>':`<button class="pacom-btn pacom-btn--primary" data-to-wo="${a(z.id)}" ${p?"":"disabled"}>转工单</button>`}
                                          `}
                                      <button class="pacom-btn pacom-btn--ghost" data-expand-alarm="${a(z.id)}">${$e?"收起":"诊断"}</button>
                                    </div>
                                  </td>
                                </tr>
                                ${$e?`
                                    <tr class="pacom-table-detail-row">
                                      <td colspan="8">
                                        <div class="pacom-wo-workbench" style="gap:14px;">
                                          <div style="display:flex; flex-direction:column; gap:10px;">
                                            <div style="font-size:13px; color:var(--pacom-text-body);">
                                              <strong style="font-weight:500; color:var(--pacom-text-primary);">诊断建议：</strong>${a(co(z))}
                                            </div>
                                            ${We?`<div class="pacom-info-banner">忽略周期：${a(We.duration)} ｜ 原因备注：${a(We.reason)}</div>`:""}
                                            ${st?`
                                                <div class="pacom-banner ${st.verdict==="pass"?"pacom-banner--ok":"pacom-banner--critical"}" style="flex-direction:column; align-items:flex-start; gap:6px;">
                                                  <span class="pacom-banner-title">${a(st.summary)}</span>
                                                  <div style="display:flex; flex-direction:column; gap:2px; font-size:12px; color:var(--pacom-text-body);">
                                                    ${st.steps.map(Xe=>`<span>${a(Xe)}</span>`).join("")}
                                                  </div>
                                                </div>`:""}
                                            <div class="pacom-row-sub">告警编号 <code>${a(z.id)}</code> ｜ 设备编号 <code>${a(z.deviceId)}</code> ｜ 关联工单 ${a(z.workOrderId??"无")}</div>
                                          </div>
                                          <div style="display:flex; flex-direction:column; gap:8px; padding:12px 14px; border-radius:12px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-xs);">
                                            <strong style="font-size:12px; font-weight:500; color:var(--pacom-text-secondary);">快速验真与处置</strong>
                                            <div style="display:flex; gap:6px; flex-wrap:wrap;">
                                              <button class="pacom-btn pacom-btn--primary" data-run-ftt="${a(z.id)}">单机自检（FTT）</button>
                                              ${!Je&&z.status==="active"?`<button class="pacom-btn" data-open-snooze="${a(z.id)}" ${p?"":"disabled"}>限时忽略</button>`:""}
                                              <button class="pacom-btn" data-go-ts="${a(z.deviceId)}">时序对比 →</button>
                                              <button class="pacom-btn" data-locate-home="${a(z.deviceId)}">定位设备 →</button>
                                            </div>
                                            ${ie===z.id?`
                                                <form data-snooze-form="${a(z.id)}" style="display:flex; flex-direction:column; gap:6px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle);">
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
                                                    <button class="pacom-btn pacom-btn--primary" type="submit" style="height:28px;" ${p?"":"disabled"}>确认忽略</button>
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
              ${(()=>{const C=le?g.find(z=>z.id===le)??null:null;if(C){const z=Z(C.deviceId),ve=be(C),B=!!(!p||ve.cancelled||C.status==="closed");return`
                  <section class="pacom-section" data-role="wo-workbench">
                    <div class="pacom-section-head">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <button type="button" class="pacom-btn" data-expand-wo="${a(C.id)}">← 返回运维工单列表</button>
                        <h2 class="pacom-section-title">${a(C.title)}</h2>
                        <span class="pacom-badge pacom-badge--accent">${a(ve.cmmsNo)}</span>
                        ${ve.cancelled?'<span class="pacom-badge pacom-badge--neutral">已取消</span>':""}
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <select class="pacom-select" name="woStatus-${a(C.id)}" data-wo-status="${a(C.id)}" aria-label="更新工单状态" ${B?"disabled":""}>
                          ${["open","assigned","in_progress","resolved","closed"].map(ae=>`<option value="${ae}" ${C.status===ae?"selected":""}>${Vt[ae]}</option>`).join("")}
                          <option value="cancelled" ${ve.cancelled?"selected":""}>已取消</option>
                        </select>
                      </div>
                    </div>
                    ${Se===C.id?`
                        <form data-close-wo-form="${a(C.id)}" class="pacom-card" style="gap:10px;">
                          <strong style="font-size:13px; font-weight:500;">流转至「${Vt[pe]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
                          <div style="display:grid; grid-template-columns:1fr 1fr 140px; gap:8px;">
                            <input class="pacom-input" name="cause" placeholder="故障根因（如：Modbus 端子松动）" value="${a(ve.cause??"")}" required />
                            <input class="pacom-input" name="solution" placeholder="处置方案（如：紧固端子并重启采集确认回读）" value="${a(ve.solution??"")}" required />
                            <input class="pacom-input" name="actualCost" placeholder="实际费用（如 ¥380）" value="${a(ve.actualCost==="--"?"":ve.actualCost)}" />
                          </div>
                          <div style="display:flex; justify-content:flex-end; gap:8px;">
                            <button class="pacom-btn" type="button" data-cancel-close-wo="1">取消</button>
                            <button class="pacom-btn pacom-btn--primary" type="submit" ${p?"":"disabled"}>保存并更新状态</button>
                          </div>
                        </form>`:""}
                    <div class="pacom-wo-workbench">
                      <div style="display:flex; flex-direction:column; gap:14px;">
                        <div class="pacom-card" style="gap:10px;">
                          <strong style="font-size:14px; font-weight:500;">工单描述与现场检查任务清单</strong>
                          <div class="pacom-row-sub">${a(C.description)}</div>
                          <div style="display:flex; flex-direction:column; gap:6px;">
                            ${ve.tasks.map(ae=>`
                                <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; font-size:13px; padding:8px 12px; border-radius:10px; background:var(--pacom-surface-primary);">
                                  <span style="display:inline-flex; align-items:center; gap:8px;">
                                    <input type="checkbox" name="woTask-${a(ae.id)}" data-wo-task="${a(C.id)}" data-task-id="${a(ae.id)}" ${ae.done?"checked":""} ${B?"disabled":""} />
                                    <span>${a(ae.label)}</span>
                                  </span>
                                  ${ae.unit?`<span class="pacom-row-sub">实测：${a(ae.reading??"--")} ${a(ae.unit)}</span>`:""}
                                </label>`).join("")}
                          </div>
                        </div>
                        <div class="pacom-card" style="gap:8px;">
                          <strong style="font-size:14px; font-weight:500;">全生命周期操作历史</strong>
                          <div style="display:flex; flex-direction:column; gap:6px; font-size:13px; color:var(--pacom-text-body);">
                            ${ve.history.map(ae=>`<span>• <span class="pacom-row-sub">${a(ae.at)}</span> — ${a(ae.text)}</span>`).join("")}
                          </div>
                        </div>
                      </div>
                      <div class="pacom-card" style="gap:10px;">
                        <strong style="font-size:14px; font-weight:500;">工单摘要与费用核算</strong>
                        <div class="pacom-kv-grid">
                          <span class="pacom-kv-label">内部编号</span><span><code>${a(C.id)}</code></span>
                          <span class="pacom-kv-label">CMMS 同步</span><span><code>${a(ve.cmmsNo)}</code> ｜ 已同步</span>
                          <span class="pacom-kv-label">关联设备</span><span>${a(z.name)}（${a(z.zone)}）</span>
                          <span class="pacom-kv-label">处理工作组</span><span>${a(ve.assigneeGroup)}</span>
                          <span class="pacom-kv-label">费用核算</span><span>预估 ${a(ve.estCost)} / 实际 ${a(ve.actualCost)}</span>
                          <span class="pacom-kv-label">故障根因</span><span>${a(ve.cause??"待完单填写")}</span>
                          <span class="pacom-kv-label">处置方案</span><span>${a(ve.solution??"待完单填写")}</span>
                        </div>
                        <div style="display:flex; gap:8px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle);">
                          <button class="pacom-btn" data-go-ts="${a(C.deviceId??"")}">查看时序 →</button>
                          <button class="pacom-btn" data-locate-home="${a(C.deviceId??"")}">定位设备 →</button>
                        </div>
                      </div>
                    </div>
                  </section>`}return`
                <section class="pacom-table-card">
                  <div class="pacom-table-toolbar">
                    <div class="pacom-table-toolbar-group" style="flex:1; min-width:220px;">
                      <input class="pacom-input" name="woSearch" style="max-width:240px;" data-alarm-search placeholder="搜索工单标题、编号或设备…" value="${a(R)}" aria-label="搜索工单" />
                      <div class="pacom-tabs" role="group" aria-label="工单状态筛选">
                        <button class="pacom-tab" aria-selected="${y==="all"}" data-wo-pill="all">全部</button>
                        <button class="pacom-tab" aria-selected="${y==="open"}" data-wo-pill="open">进行中</button>
                        <button class="pacom-tab" aria-selected="${y==="resolved"}" data-wo-pill="resolved">已解决</button>
                        <button class="pacom-tab" aria-selected="${y==="closed"}" data-wo-pill="closed">已关闭</button>
                        <button class="pacom-tab" aria-selected="${y==="cancelled"}" data-wo-pill="cancelled">已取消</button>
                      </div>
                    </div>
                    <span class="pacom-row-sub">共 ${X.length} 条工单</span>
                  </div>
                  ${X.length===0?'<div class="pacom-empty-state"><strong>暂无符合条件的运维工单</strong><span>可在「实时告警」中一键将告警转为运维工单。</span></div>':`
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
                            ${X.map(z=>{const ve=Z(z.deviceId),B=be(z),ae=!!(!p||B.cancelled||z.status==="closed");return`
                                  <tr>
                                    <td>
                                      <div style="font-weight:500; display:flex; align-items:center; gap:6px;">
                                        <span>${a(z.title)}</span>
                                        ${B.cancelled?'<span class="pacom-badge pacom-badge--neutral">已取消</span>':""}
                                      </div>
                                      <div class="pacom-row-sub">${a(z.description)} ｜ <code>${a(z.id)}</code></div>
                                    </td>
                                    <td>
                                      <div style="font-weight:500;">${a(ve.name)}</div>
                                      <div class="pacom-row-sub">${a(ve.zone)}</div>
                                    </td>
                                    <td>
                                      <div style="font-weight:500;"><code>${a(B.cmmsNo)}</code> <span class="pacom-badge pacom-badge--online">已同步</span></div>
                                      <div class="pacom-row-sub">${a(B.assigneeGroup)} ｜ 预估 ${a(B.estCost)}</div>
                                    </td>
                                    <td>
                                      <div style="display:flex; justify-content:flex-end; gap:6px; align-items:center;">
                                        <select class="pacom-select" name="woStatusList-${a(z.id)}" data-wo-status="${a(z.id)}" aria-label="更新工单状态" ${ae?"disabled":""}>
                                          ${["open","assigned","in_progress","resolved","closed"].map(Le=>`<option value="${Le}" ${z.status===Le?"selected":""}>${Vt[Le]}</option>`).join("")}
                                          <option value="cancelled" ${B.cancelled?"selected":""}>已取消</option>
                                        </select>
                                        <button class="pacom-btn" data-expand-wo="${a(z.id)}">进入详情 →</button>
                                      </div>
                                    </td>
                                  </tr>
                                  ${Se===z.id?`
                                      <tr class="pacom-table-detail-row">
                                        <td colspan="4">
                                          <form data-close-wo-form="${a(z.id)}" style="display:flex; flex-direction:column; gap:8px; padding:12px; border-radius:12px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-xs);">
                                            <strong style="font-size:13px; font-weight:500;">流转至「${Vt[pe]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
                                            <div style="display:grid; grid-template-columns:1fr 1fr 140px; gap:8px;">
                                              <input class="pacom-input" name="cause" placeholder="故障根因（如：Modbus 端子松动）" value="${a(B.cause??"")}" required />
                                              <input class="pacom-input" name="solution" placeholder="处置方案（如：紧固端子并重启采集确认回读）" value="${a(B.solution??"")}" required />
                                              <input class="pacom-input" name="actualCost" placeholder="实际费用（如 ¥380）" value="${a(B.actualCost==="--"?"":B.actualCost)}" />
                                            </div>
                                            <div style="display:flex; justify-content:flex-end; gap:8px;">
                                              <button class="pacom-btn" type="button" data-cancel-close-wo="1">取消</button>
                                              <button class="pacom-btn pacom-btn--primary" type="submit" ${p?"":"disabled"}>保存并更新状态</button>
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
    `,ca(e,{onToggle:()=>{b=!b,M(),b&&e.querySelector("[data-global-space-search]")?.focus()},onSearch:C=>{f=C,M();const z=e.querySelector("[data-global-space-search]");z&&(z.focus(),z.setSelectionRange(C.length,C.length))},onPick:C=>{u=C,b=!1,M()}}),e.querySelectorAll("[data-main-tab]").forEach(C=>{C.addEventListener("click",()=>{I=C.dataset.mainTab??"alarms",Y="",M()})}),e.querySelectorAll("[data-kpi-filter]").forEach(C=>{C.addEventListener("click",()=>{const z=C.dataset.kpiFilter;Y="",z==="workorders"?(I="workorders",y=y==="open"?"all":"open"):(z==="active"||z==="acknowledged")&&(I="alarms",T=T===z?"all":z),M()})}),e.querySelectorAll("[data-status-pill]").forEach(C=>{C.addEventListener("click",()=>{T=C.dataset.statusPill??"all",M()})}),e.querySelectorAll("[data-wo-pill]").forEach(C=>{C.addEventListener("click",()=>{y=C.dataset.woPill??"all",M()})}),e.querySelector("[data-refresh-alarms]")?.addEventListener("click",()=>{Y="",P()}),e.querySelector("[data-toggle-group]")?.addEventListener("click",()=>{k=!k,M()}),e.querySelector("[data-severity-filter]")?.addEventListener("change",C=>{c=C.currentTarget.value,M()}),e.querySelector("[data-alarm-sort]")?.addEventListener("change",C=>{_=C.currentTarget.value??"impact",M()}),e.querySelector("[data-alarm-search]")?.addEventListener("input",C=>{const z=C.currentTarget,ve=z.selectionStart??z.value.length;R=z.value,M();const B=e.querySelector("[data-alarm-search]");B&&(B.focus(),B.setSelectionRange(ve,ve))}),e.querySelectorAll("[data-check-alarm]").forEach(C=>{C.addEventListener("change",()=>{if(!p)return;const z=C.dataset.checkAlarm;z&&(C.checked?oe.add(z):oe.delete(z),M())})}),e.querySelector("[data-batch-ack]")?.addEventListener("click",async()=>{if(!p)return;ye="";const C=Array.from(oe);try{for(const z of C)await t.acknowledgeAlarm(z,"告警中心批量确认"),ce.set(z,"批量确认处置");oe.clear(),Y=`已批量确认 ${C.length} 条告警，未来 24 小时持续校验无复发。`,await P()}catch(z){ye=z instanceof Error?z.message:String(z),M()}}),e.querySelectorAll("[data-expand-alarm]").forEach(C=>{C.addEventListener("click",()=>{const z=C.dataset.expandAlarm??null;L=L===z?null:z,ie=null,M()})}),e.querySelectorAll("[data-expand-wo]").forEach(C=>{C.addEventListener("click",()=>{const z=C.dataset.expandWo??null;le=le===z?null:z,M()})}),e.querySelectorAll("[data-run-ftt]").forEach(C=>{C.addEventListener("click",()=>{const z=h.find(ve=>ve.id===C.dataset.runFtt);z&&S(z)})}),e.querySelectorAll("[data-open-snooze]").forEach(C=>{C.addEventListener("click",()=>{p&&(ie=C.dataset.openSnooze??null,M())})}),e.querySelector("[data-cancel-snooze]")?.addEventListener("click",()=>{ie=null,M()}),e.querySelectorAll("[data-snooze-form]").forEach(C=>{C.addEventListener("submit",z=>{if(z.preventDefault(),!p)return;const ve=C.dataset.snoozeForm;if(!ve)return;const B=new FormData(C),ae=String(B.get("duration")??"24h"),Le=String(B.get("reason")??"").trim()||"现场核查中";K.set(ve,{duration:ae,reason:Le}),oe.delete(ve),ie=null,Y=`已限时忽略该告警（${ae} ｜ ${Le}），可在「已忽略」页签中随时恢复。`,M()})}),e.querySelectorAll("[data-unsnooze]").forEach(C=>{C.addEventListener("click",()=>{if(!p)return;const z=C.dataset.unsnooze;z&&(K.delete(z),Y="已恢复该告警的实时监控。",M())})}),e.querySelectorAll("[data-go-ts]").forEach(C=>{C.addEventListener("click",()=>{const z=C.dataset.goTs??"";window.location.hash=`#analysis?tab=timeseries&device=${encodeURIComponent(z)}`})}),e.querySelectorAll("[data-locate-home]").forEach(C=>{C.addEventListener("click",()=>{const z=C.dataset.locateHome??"";window.location.hash=z?`#home?device=${encodeURIComponent(z)}`:"#home"})}),e.querySelectorAll("[data-mark-actioned]").forEach(C=>{C.addEventListener("click",async()=>{if(!p)return;ye="";const z=C.dataset.markActioned;try{await t.acknowledgeAlarm(z,"现场自处理完成（Mark Actioned）"),ce.set(z,"现场自处理完成"),oe.delete(z),Y="已标记处置完成，系统将在未来 24 小时持续校验是否复发。",await P()}catch(ve){ye=ve instanceof Error?ve.message:String(ve),M()}})}),e.querySelectorAll("[data-to-wo]").forEach(C=>{C.addEventListener("click",async()=>{if(!p)return;ye="";const z=h.find(ve=>ve.id===C.dataset.toWo);if(z)try{await t.createWorkOrder({floorId:z.floorId,deviceId:z.deviceId,alarmId:z.id,title:`处置告警：${z.title}`,description:z.message}),Y=`已将「${z.title}」转为运维工单并同步 CMMS。`,await P()}catch(ve){ye=ve instanceof Error?ve.message:String(ve),M()}})}),e.querySelectorAll("[data-wo-status]").forEach(C=>{C.addEventListener("change",async()=>{if(!p)return;const z=C.dataset.woStatus,ve=C.value;if(ye="",ve==="cancelled"){const B=g.find(ae=>ae.id===z);if(B){const ae=be(B);ae.cancelled=!0,ae.history.unshift({at:"刚刚",text:"将工单标记为「已取消」（不计入已关闭闭环率）"}),Y="工单已移入「已取消」分类并锁定编辑。",M()}return}if(ve==="resolved"||ve==="closed"){Se=z,pe=ve,M();return}try{await t.updateWorkOrderStatus(z,ve);const B=g.find(ae=>ae.id===z);B&&be(B).history.unshift({at:"刚刚",text:`状态变更为「${Vt[ve]}」`}),Y="工单状态已更新并写入审计日志。",await P()}catch(B){ye=B instanceof Error?B.message:String(B),await P()}})}),e.querySelector("[data-cancel-close-wo]")?.addEventListener("click",()=>{Se=null,M()}),e.querySelectorAll("[data-close-wo-form]").forEach(C=>{C.addEventListener("submit",async z=>{if(z.preventDefault(),!p)return;const ve=C.dataset.closeWoForm,B=new FormData(C),ae=String(B.get("cause")??"").trim(),Le=String(B.get("solution")??"").trim(),$e=String(B.get("actualCost")??"").trim();try{await t.updateWorkOrderStatus(ve,pe);const We=g.find(Je=>Je.id===ve);if(We){const Je=be(We);Je.cause=ae,Je.solution=Le,$e&&(Je.actualCost=$e),Je.history.unshift({at:"刚刚",text:`流转至「${Vt[pe]}」｜ 根因：${ae}`})}Se=null,le=ve,Y=`工单已更新为「${Vt[pe]}」，根因与方案已沉淀归档。`,await P()}catch(We){ye=We instanceof Error?We.message:String(We),M()}})}),e.querySelectorAll("[data-wo-task]").forEach(C=>{C.addEventListener("change",()=>{if(!p)return;const z=g.find(ae=>ae.id===C.dataset.woTask);if(!z)return;const B=be(z).tasks.find(ae=>ae.id===C.dataset.taskId);B&&(B.done=C.checked),M()})})}await P()}const uo=se("chevron-down",12),Va=[{id:"energy",label:"能源",desc:"分项能耗、峰谷负荷与节能基线对比"},{id:"environment",label:"环境",desc:"ASHRAE 舒适带、室内温湿度与 CO₂ 空气质量"},{id:"occupancy",label:"占用",desc:"工位与会议室空间利用率分析"},{id:"health",label:"设备健康",desc:"在线率、通信延迟与数采断流分布"},{id:"carbon",label:"碳排放",desc:"等效碳排强度与节能减碳基线"}],Ua=[{id:Ae.floorId,label:"广实2号园 / E栋 / 7F",factor:1},{id:Ae.buildingId,label:"广实2号园 / E栋（整栋）",factor:8.4},{id:Ae.projectId,label:"广实2号园（全园区）",factor:18.2}],mo={energy:{title:"分项能耗构成与节能估算",summary:"已实现月度节省约 ¥ 1,420（潜在可再挖潜 ¥ 680），主要来自非占用时段暖通降载。",items:[{name:"暖通空调系统",pct:54.2,detail:"1,206 kWh",color:"var(--pacom-accent-solid)"},{name:"智能照明回路",pct:28.6,detail:"637 kWh",color:"var(--pacom-brand)"},{name:"实验仪器与插座",pct:12.4,detail:"276 kWh",color:"var(--pacom-status-online)"},{name:"网关与公共设施",pct:4.8,detail:"107 kWh",color:"var(--pacom-text-muted)"}]},environment:{title:"ASHRAE 舒适带与室内空气质量",summary:"全天温湿度综合达标率 96.2%，室内空间 CO₂ 全程低于 650 ppm。",items:[{name:"温度舒适区间（22–25°C）",pct:96.2,detail:"均温 23.4°C",color:"var(--pacom-status-online)"},{name:"相对湿度达标（40–60%）",pct:94.5,detail:"均湿 51%",color:"var(--pacom-accent-solid)"},{name:"室内 CO₂ 优良（<600 ppm）",pct:98.1,detail:"峰值 540 ppm",color:"var(--pacom-brand)"}]},occupancy:{title:"空间类型利用率分布",summary:"工作日 09:30–17:30 为使用高峰，午间与晚间具备进一步节能空间。",items:[{name:"东侧实验区",pct:74,detail:"高频使用",color:"var(--pacom-accent-solid)"},{name:"702 会议室",pct:62,detail:"日均 4.8 小时",color:"var(--pacom-brand)"},{name:"西侧办公区",pct:52,detail:"弹性工位",color:"var(--pacom-status-online)"}]},health:{title:"子系统在线与通信健康度",summary:"边缘网关与照明/传感链路运行稳定，1 台 VAV 离线待复核。",items:[{name:"照明与调光回路",pct:100,detail:"全部在线",color:"var(--pacom-status-online)"},{name:"环境传感网络",pct:100,detail:"延迟 18 ms",color:"var(--pacom-accent-solid)"},{name:"暖通末端控制",pct:50,detail:"1 台离线",color:"var(--pacom-status-warning)"}]},carbon:{title:"碳排放来源拆解",summary:"按华南电网排放因子折算，本周期较基线减少碳排约 86 kgCO₂e。",items:[{name:"暖通制冷碳排",pct:54.2,detail:"634 kgCO₂e",color:"var(--pacom-accent-solid)"},{name:"照明用电碳排",pct:28.6,detail:"335 kgCO₂e",color:"var(--pacom-brand)"},{name:"设备与基础负荷",pct:17.2,detail:"201 kgCO₂e",color:"var(--pacom-text-muted)"}]}},go=[{name:"14:00–16:00 峰值时段（主空调主机 + FCU）",pct:88,detail:"峰值 42.6 kW",color:"var(--pacom-status-warning)"},{name:"10:00–12:00 上午高峰（实验区全负荷）",pct:76,detail:"36.8 kW",color:"var(--pacom-accent-solid)"},{name:"19:00–21:00 晚间值守（基础照明与通风）",pct:29,detail:"14.2 kW",color:"var(--pacom-status-online)"}],Ct=["#0088cc","#2e9461","#d97706","#6d4aff","#c2410c","#202a44"];function Sn(e,t=""){const n=(e??"").trim().toLowerCase();return!(!n||n.includes("%")||n.includes("°c")||n.includes("ppm")||n.includes("ms")||n.includes("m²")||n.includes("/m2")||n.includes("db")||n.includes("lx")||t.includes("率")||t.includes("均")||t.includes("强度")||t.includes("延迟"))}function Ha(e,t){const n=e*t;return Math.abs(n)>=10?Math.round(n):Math.round(n*10)/10}function vo(e,t){const n=Number(String(e).replaceAll(",","")),o=t??"";return Number.isFinite(n)?o==="kWh"&&Math.abs(n)>=1e4?{value:(n/1e3).toFixed(1),unit:"MWh",title:`精确值：${n.toLocaleString("en-US")} kWh`}:{value:Number.isInteger(n)?n.toLocaleString("en-US"):n.toLocaleString("en-US",{maximumFractionDigits:1}),unit:o,title:`${n.toLocaleString("en-US")} ${o}`.trim()}:{value:e,unit:o,title:`${e} ${o}`.trim()}}function bo(e,t){if(t===1)return e;const n=Sn(e.unit);return{...e,kpis:e.kpis.map(o=>{const l=Number(String(o.value).replaceAll(",",""));return!Number.isFinite(l)||!Sn(o.unit,o.label)?o:{...o,value:String(Ha(l,t))}}),series:n?e.series.map(o=>({...o,value:Ha(o.value,t),...typeof o.baseline=="number"?{baseline:Ha(o.baseline,t)}:{}})):e.series,zoneBreakdown:e.zoneBreakdown.map(o=>Sn(o.unit)?{...o,value:Ha(o.value,t)}:o)}}function fo(e,t){const n=Math.max(...e.series.map(g=>Math.max(g.value,g.baseline??0)),1),o=46,l=34,m=36,p=Math.max(e.series.length*(o+l)+m*2,620),d=228,u=184,b=132,f=[0,.25,.5,.75,1].map(g=>{const E=Math.round(u-g*b);return`<line x1="${m-8}" y1="${E}" x2="${p-18}" y2="${E}" stroke="oklch(85.12% 0 107 / 0.55)" stroke-dasharray="${g===0?"0":"3 3"}" />`}).join(""),h=e.series.map((g,E)=>{const I=m+E*(o+l),T=Math.max(8,Math.round(g.value/n*b)),y=u-T,c=typeof g.baseline=="number"&&g.value>g.baseline*1.08,_=c?`<rect x="${I-8}" y="34" width="${o+16}" height="${u-34}" rx="8" fill="oklch(58.53% 0.2203 26.56 / 0.09)" />`:"",k=typeof g.baseline=="number"?`<line x1="${I-5}" y1="${Math.round(u-g.baseline/n*b)}" x2="${I+o+5}" y2="${Math.round(u-g.baseline/n*b)}" stroke="var(--pacom-brand)" stroke-width="1.5" stroke-dasharray="3 2" opacity="0.6" />`:"",R=t&&(c||E===1)?`<g><title>${c?"事件：告警触发 / 负荷超基线":"事件：执行节能排程下发"}</title><circle cx="${I+o/2}" cy="18" r="7" fill="${c?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"}" /><text x="${I+o/2}" y="21" text-anchor="middle" font-size="8.5" font-weight="500" fill="#fff">${c?"!":"S"}</text></g>`:"",L=g.value>=1e4?`${(g.value/1e3).toFixed(1)}k`:g.value.toLocaleString("en-US");return`
        ${_}
        ${k}
        ${R}
        <g>
          <title>${a(g.label)}：实测 ${g.value.toLocaleString("en-US")} ${a(e.unit)}${g.baseline!==void 0?` / 基线 ${g.baseline.toLocaleString("en-US")} ${a(e.unit)}`:""}</title>
          <rect x="${I}" y="${y}" width="${o}" height="${T}" rx="7" fill="${c?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"}" opacity="0.88" />
        </g>
        <text x="${I+o/2}" y="${y-8}" text-anchor="middle" font-size="11" font-weight="500" fill="var(--pacom-text-primary)">${L}</text>
        <text x="${I+o/2}" y="${u+22}" text-anchor="middle" font-size="11" fill="var(--pacom-text-secondary)">${a(g.label)}</text>
      `}).join("");return`
    <svg viewBox="0 0 ${p} ${d}" style="width:100%; height:232px; display:block;" role="img" aria-label="${a(e.category)} 趋势图">
      ${f}
      ${h}
    </svg>
  `}function ho(e,t){const n=e.connectivity==="offline";if(e.category==="hvac"){const o=Number(e.telemetry.setpoint?.value??24);return[{id:`${e.id}:temp`,deviceId:e.id,deviceName:e.name,pointKey:"temp",label:"室内温度",unit:"°C",points:n?[23.8,24,24.1,null,null,null,null,null]:[o+.8,o+.6,o+.3,o,o-.2,o+.1,o+.2,o],offline:n,colorIdx:t},{id:`${e.id}:setpoint`,deviceId:e.id,deviceName:e.name,pointKey:"setpoint",label:"设定温度",unit:"°C",points:n?[24,24,24,null,null,null,null,null]:[o,o,o,o,o,o,o,o],offline:n,colorIdx:t+1},{id:`${e.id}:valve`,deviceId:e.id,deviceName:e.name,pointKey:"valve",label:"冷阀开度",unit:"%",points:n?[42,46,51,null,null,null,null,null]:[20,24,38,62,74,68,52,30],offline:n,colorIdx:t+2}]}if(e.category==="lighting"){const o=Number(e.telemetry.dimming?.value??60);return[{id:`${e.id}:dimming`,deviceId:e.id,deviceName:e.name,pointKey:"dimming",label:"回路亮度",unit:"%",points:[0,0,Math.round(o*.8),o,o,Math.round(o*.6),o,Math.round(o*.9)],offline:n,colorIdx:t},{id:`${e.id}:power`,deviceId:e.id,deviceName:e.name,pointKey:"power",label:"实时功率",unit:"W",points:[12,12,220,285,290,175,280,245],offline:n,colorIdx:t+1}]}if(e.category==="sensor"){const o=Number(e.telemetry.temp?.value??23.4);return[{id:`${e.id}:temp`,deviceId:e.id,deviceName:e.name,pointKey:"temp",label:"室内温度",unit:"°C",points:[o-.5,o-.3,o,o+.3,o+.5,o+.2,o+.1,o],offline:n,colorIdx:t},{id:`${e.id}:co2`,deviceId:e.id,deviceName:e.name,pointKey:"co2",label:"CO₂ 浓度",unit:"ppm",points:[410,415,440,520,580,540,495,430],offline:n,colorIdx:t+1},{id:`${e.id}:humidity`,deviceId:e.id,deviceName:e.name,pointKey:"humidity",label:"相对湿度",unit:"%RH",points:[49,50,51,52,53,51,50,49],offline:n,colorIdx:t+2}]}return[{id:`${e.id}:latency`,deviceId:e.id,deviceName:e.name,pointKey:"latency",label:"心跳延迟",unit:"ms",points:[16,18,17,19,18,17,18,18],offline:n,colorIdx:t}]}function yo(e){const t=e.points.filter(d=>typeof d=="number");if(!t.length)return{min:"-",avg:"-",max:"-",curr:"离线"};const n=Math.min(...t),o=Math.max(...t),l=t.reduce((d,u)=>d+u,0)/t.length,m=e.points[e.points.length-1],p=d=>Math.abs(d)<100&&!Number.isInteger(d)?d.toFixed(1):Math.round(d).toString();return{min:p(n),avg:l.toFixed(Math.abs(l)<100?1:0),max:p(o),curr:typeof m=="number"?p(m):"离线"}}function $o(e,t,n){const o=["00:00","03:00","06:00","09:00","12:00","15:00","18:00","21:00"];if(!e.length)return'<div class="pacom-empty-state"><strong>尚未勾选设备测点</strong><span>请在左侧展开设备并勾选 1 个或多个测点以开始多点时序对比。</span></div>';const l=(p,d)=>{const y=[];for(const pe of p)for(const oe of pe.points)typeof oe=="number"&&y.push(oe);const c=y.length?Math.min(...y)*.92:0,_=y.length?Math.max(...y)*1.08:100,k=Math.max(_-c,1),R=[0,.5,1].map(pe=>{const oe=Math.round(26+106*(1-pe)),K=(c+k*pe).toFixed(k<15?1:0);return`
          <line x1="44" y1="${oe}" x2="662" y2="${oe}" stroke="oklch(85.12% 0 107 / 0.5)" stroke-dasharray="${pe===0?"0":"3 3"}" />
          <text x="38" y="${oe+3}" text-anchor="end" font-size="10" fill="var(--pacom-text-secondary)">${K}</text>
        `}).join(""),L=o.map((pe,oe)=>`<text x="${44+oe/(o.length-1)*618}" y="152" text-anchor="middle" font-size="10" fill="var(--pacom-text-secondary)">${pe}</text>`).join(""),le=p.map((pe,oe)=>{const K=Ct[(pe.colorIdx+oe)%Ct.length],ce=pe.points,ke=[];let O=44,Y=26+106/2,ye=!1;ce.forEach((P,Z)=>{const S=44+Z/(ce.length-1)*618;if(typeof P=="number"){const M=26+106*(1-(P-c)/k);ke.push(`${S.toFixed(1)},${M.toFixed(1)}`),O=S,Y=M}else ye=!0});const be=n?ce.map((P,Z)=>{if(typeof P!="number")return null;const S=44+Z/(ce.length-1)*618,q=26+106*(1-(P*.96-c)/k);return`${S.toFixed(1)},${q.toFixed(1)}`}).filter(Boolean).join(" "):"";return`
          ${be?`<polyline fill="none" stroke="${K}" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.42" points="${be}" />`:""}
          ${ke.length?`<polyline fill="none" stroke="${K}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="${ke.join(" ")}" />`:""}
          ${ye?`<line x1="${O.toFixed(1)}" y1="${Y.toFixed(1)}" x2="662" y2="${Y.toFixed(1)}" stroke="var(--pacom-status-offline)" stroke-width="1.6" stroke-dasharray="4 4" /><text x="658" y="${Y-6}" text-anchor="end" font-size="10" fill="var(--pacom-status-warning)">No Data（断流离线）</text>`:""}
        `}).join(""),ie=`
      <g><title>09:00 自动执行早间预冷排程</title><circle cx="${44+3/7*618}" cy="12" r="6" fill="var(--pacom-accent-solid)" /><text x="${44+3/7*618}" y="14.8" text-anchor="middle" font-size="7.5" font-weight="500" fill="#fff">S</text></g>
      <g><title>15:00 VAV-02 通信离线告警</title><circle cx="${44+5/7*618}" cy="12" r="6" fill="var(--pacom-status-warning)" /><text x="${44+5/7*618}" y="15" text-anchor="middle" font-size="8" fill="#fff">!</text></g>
    `,Se=p.map((pe,oe)=>{const K=Ct[(pe.colorIdx+oe)%Ct.length],ce=yo(pe);return`
          <tr>
            <td><span style="display:inline-flex; align-items:center; gap:6px;"><span style="width:7px; height:7px; border-radius:50%; background:${K};"></span>${a(pe.deviceName)} ｜ ${a(pe.label)}</span></td>
            <td><strong>${a(ce.curr)}</strong> <span class="pacom-row-sub">${a(pe.unit)}</span></td>
            <td>${a(ce.min)} <span class="pacom-row-sub">${a(pe.unit)}</span></td>
            <td>${a(ce.avg)} <span class="pacom-row-sub">${a(pe.unit)}</span></td>
            <td>${a(ce.max)} <span class="pacom-row-sub">${a(pe.unit)}</span></td>
          </tr>`}).join("");return`
      <div class="pacom-card" style="padding:14px 16px; gap:10px;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
          <strong style="font-size:13px; font-weight:500;">${a(d)}</strong>
          <div style="display:flex; gap:10px; flex-wrap:wrap; font-size:12px;">
            ${p.map((pe,oe)=>`<span style="display:inline-flex; align-items:center; gap:5px;"><span style="width:8px; height:8px; border-radius:50%; background:${Ct[(pe.colorIdx+oe)%Ct.length]};"></span>${a(pe.deviceName)}｜${a(pe.label)}</span>`).join("")}
          </div>
        </div>
        <svg viewBox="0 0 680 158" style="width:100%; height:158px; display:block;">
          ${R}
          ${L}
          ${ie}
          ${le}
        </svg>
        <div class="pacom-table-wrap" style="border-top:var(--hw) solid var(--pacom-border-subtle); padding-top:6px;">
          <table class="pacom-table" style="font-size:12px;">
            <thead><tr><th>测点</th><th>当前值</th><th>最小值 (Min)</th><th>平均值 (Avg)</th><th>最大值 (Max)</th></tr></thead>
            <tbody>${Se}</tbody>
          </table>
        </div>
      </div>
    `};if(t==="shared")return l(e,"单图叠合对比（Shared）");const m=new Map;for(const p of e){const d=m.get(p.unit)??[];d.push(p),m.set(p.unit,d)}return Array.from(m.entries()).map(([p,d])=>l(d,`按单位分组泳道（${p}）`)).join("")}function wo(e){const t=[["时段",`数值 (${e.unit})`,`基线 (${e.unit})`].join(","),...e.series.map(m=>[m.label,String(m.value),m.baseline!==void 0?String(m.baseline):""].join(","))],n=new Blob([`\uFEFF${t.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),o=URL.createObjectURL(n),l=document.createElement("a");l.href=o,l.download=`pacom-${e.category}-${e.range}.csv`,l.click(),URL.revokeObjectURL(o)}function xo(e){const t=["00:00","03:00","06:00","09:00","12:00","15:00","18:00","21:00"],n=["时间",...e.map(d=>`${d.deviceName}｜${d.label}(${d.unit})`)].join(","),o=t.map((d,u)=>[d,...e.map(b=>String(b.points[u]??"No Data"))].join(",")),l=new Blob([`\uFEFF${[n,...o].join(`
`)}`],{type:"text/csv;charset=utf-8;"}),m=URL.createObjectURL(l),p=document.createElement("a");p.href=m,p.download="pacom-timeseries-export.csv",p.click(),URL.revokeObjectURL(m)}async function So(e,t,n){const o=new URLSearchParams(window.location.hash.split("?")[1]??""),l=o.get("tab"),m=o.get("cat"),p=o.get("device"),d=o.get("points"),u=o.get("mode"),b=o.get("interval");let f=l==="timeseries"?"timeseries":m&&Va.some(ee=>ee.id===m)?m:"energy",h="7d",g="2026-11-16",E="2026-11-23";const I=!!n.scope.allowedZoneIds?.length,T=n.scope.allowedFloorIds[0]??Ae.floorId,y={level:"floor",projectId:n.scope.allowedProjectIds[0]??Ae.projectId,buildingId:n.scope.allowedBuildingIds[0]??Ae.buildingId,floorId:T};function c(ee){if(I)return{scope:y,scopeId:T};if(ee.level==="all-projects")return n.scope.allowedProjectIds.includes(Ae.projectId)?{scope:ee,scopeId:Ae.projectId}:{scope:y,scopeId:T};if(ee.level==="project"){if(n.scope.allowedProjectIds.includes(ee.projectId)){const je=Ua.some(U=>U.id===ee.projectId)?ee.projectId:Ae.projectId;return{scope:ee,scopeId:je}}return{scope:y,scopeId:T}}if(ee.level==="building"){if(n.scope.allowedBuildingIds.includes(ee.buildingId)){const je=Ua.some(U=>U.id===ee.buildingId)?ee.buildingId:Ae.buildingId;return{scope:ee,scopeId:je}}return{scope:y,scopeId:T}}return n.scope.allowedFloorIds.includes(ee.floorId)?{scope:ee,scopeId:ee.floorId}:{scope:y,scopeId:T}}const _=c(ia());let k=_.scope,R=!1,L="",le=_.scopeId,ie="chart",Se=!0,pe="breakdown",oe=!1,K=null;const[ce,ke]=await Promise.all([t.getSpatialTree(),t.getFloorDevices(Ae.floorId).catch(()=>[])]);let O=ke;const Y=new Map,ye=[];O.forEach((ee,je)=>{const U=ho(ee,je);Y.set(ee.id,U),ye.push(...U)});let be=u==="shared"||u==="grouped"?u:"grouped",P=b==="15m"||b==="1h"||b==="1d"?b:"1h",Z=!1;const S=[];if(d?d.split(",").forEach(ee=>{ye.some(je=>je.id===ee)&&S.push(ee)}):p&&Y.has(p)&&(Y.get(p)??[]).slice(0,2).forEach(ee=>S.push(ee.id)),!S.length){const ee=O.find(V=>V.category==="hvac"),je=O.find(V=>V.category==="sensor"),U=O.find(V=>V.category==="lighting");ee&&(Y.get(ee.id)??[]).slice(0,2).forEach(V=>S.push(V.id)),je&&(Y.get(je.id)??[]).slice(0,1).forEach(V=>S.push(V.id)),U&&(Y.get(U.id)??[]).slice(0,1).forEach(V=>S.push(V.id)),S.length||ye.slice(0,3).forEach(V=>S.push(V.id))}const M=new Set(S),q=new Set(O.filter((ee,je)=>je<2||(Y.get(ee.id)??[]).some(U=>M.has(U.id))).map(ee=>ee.id)),N=[{id:"fav-hvac",name:"E7F 空调温控与 CO₂ 联动对照",pointIds:ye.filter(ee=>ee.pointKey==="temp"||ee.pointKey==="setpoint"||ee.pointKey==="co2").slice(0,4).map(ee=>ee.id),mode:"grouped",interval:"1h"},{id:"fav-light",name:"照明回路亮度与功率对比",pointIds:ye.filter(ee=>ee.pointKey==="dimming"||ee.pointKey==="power").slice(0,4).map(ee=>ee.id),mode:"grouped",interval:"15m"}];let xe="";async function $(){const ee=f==="timeseries"?"energy":f,je=h==="custom"?"30d":h;K=await t.getAnalysisReport(ee,je,Ae.floorId),J()}function J(){if(!K)return;const ee=f==="timeseries",je=f==="timeseries"?"energy":f,U=Va.find(B=>B.id===je)??Va[0],V=Ua.find(B=>B.id===le)??Ua[0],X=bo(K,V.factor),G=X.zoneBreakdown.filter(B=>B.status==="warning"),C=mo[je],z=Math.max(...X.zoneBreakdown.map(B=>B.value),1),ve=ye.filter(B=>M.has(B.id));e.innerHTML=`
      <div class="pacom-shell">
        <header class="pacom-header">
          <div class="pacom-header-top">
            <div class="pacom-title-group">
              <h1 class="pacom-title">数据分析</h1>
              ${Wt({tree:ce,session:n,scope:k,isOpen:R,searchKeyword:L})}
            </div>
            <div class="pacom-header-meta" style="flex-wrap:nowrap; flex-shrink:0;">
              <select class="pacom-select" name="analysisRange" data-range-select aria-label="选择时间范围" style="height:32px; width:108px;">
                <option value="today" ${h==="today"?"selected":""}>今日</option>
                <option value="7d" ${h==="7d"?"selected":""}>近 7 天</option>
                <option value="30d" ${h==="30d"?"selected":""}>近 30 天</option>
                <option value="custom" ${h==="custom"?"selected":""}>自定义范围</option>
              </select>
              <button class="pacom-btn" data-export-csv="1">导出 CSV</button>
              ${ee?"":`<button class="pacom-btn ${oe?"pacom-btn--primary":""}" data-toggle-canvas="1">${oe?"关闭对照":"空间对照"}</button>`}
            </div>
          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="分析维度">
            ${Va.map(B=>`<button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${f===B.id}" data-cat="${B.id}">${B.label}</button>`).join("")}
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${f==="timeseries"}" data-cat="timeseries">多点时序</button>
          </nav>
          ${h==="custom"?`
              <div class="pacom-header-toolbar" style="justify-content:flex-end;">
                <div style="display:inline-flex; align-items:center; gap:8px; font-size:12px;">
                  <span class="pacom-row-sub">自定义统计区间（最长支持 371 天）：</span>
                  <input class="pacom-input" name="customStart" type="date" style="width:136px; height:28px;" value="${a(g)}" data-custom-start />
                  <span class="pacom-row-sub">至</span>
                  <input class="pacom-input" name="customEnd" type="date" style="width:136px; height:28px;" value="${a(E)}" data-custom-end />
                </div>
              </div>`:""}
        </header>

        ${ee?`
            <div class="pacom-subnav-layout" style="padding:2px 4px 4px;">
              <aside class="pacom-left-pane" style="--pacom-sidebar-width:296px; min-width:272px;">
                <div class="pacom-pane-toolbar">
                  <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span style="font-weight:500;">设备 → 测点树</span>
                    <span class="pacom-row-sub">已选 ${ve.length} 个测点</span>
                  </div>
                  <div style="display:flex; flex-direction:column; gap:4px;">
                    <span class="pacom-row-sub">常用收藏视图</span>
                    ${N.map(B=>`<button type="button" class="pacom-btn" style="height:28px; justify-content:flex-start; font-size:12px;" data-load-fav="${a(B.id)}">${se("star",14)}<span style="overflow:hidden;text-overflow:ellipsis;">${a(B.name)}</span></button>`).join("")}
                    <button type="button" class="pacom-btn pacom-btn--ghost" style="height:26px; font-size:12px;" data-save-fav="1">+ 保存当前为收藏</button>
                  </div>
                </div>
                <div class="pacom-list">
                  ${O.map(B=>{const ae=Y.get(B.id)??[],Le=q.has(B.id),$e=ae.filter(We=>M.has(We.id)).length;return`
                        <div style="display:flex; flex-direction:column; gap:2px;">
                          <button type="button" class="pacom-row" data-ts-expand="${a(B.id)}" style="cursor:pointer; justify-content:space-between;" title="${a(B.name)}">
                            <div style="display:flex; align-items:center; gap:6px; min-width:0; flex:1;">
                              <span style="display:inline-flex; transition:transform 140ms ease; transform:rotate(${Le?"0deg":"-90deg"}); opacity:0.65;">${uo}</span>
                              <div style="min-width:0; flex:1; text-align:left;">
                                <div class="pacom-row-title" style="font-size:13px;">${a(B.name)}</div>
                                <div class="pacom-row-sub">${ae.length} 个测点 ｜ ${B.connectivity==="online"?"在线":"离线"}</div>
                              </div>
                            </div>
                            ${$e>0?`<span class="pacom-badge pacom-badge--accent">${$e}</span>`:""}
                          </button>
                          ${Le?`<div style="display:flex; flex-direction:column; gap:2px; padding-left:20px; padding-bottom:4px;">
                                  ${ae.map(We=>{const Je=M.has(We.id),ht=Ct[We.colorIdx%Ct.length];return`
                                        <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding:5px 8px; border-radius:var(--pacom-radius-sm); cursor:pointer; font-size:12px; background:${Je?"var(--pacom-surface-recessed)":"transparent"};">
                                          <span style="display:inline-flex; align-items:center; gap:6px;">
                                            <input type="checkbox" name="tsPoint-${a(We.id)}" data-ts-point="${a(We.id)}" ${Je?"checked":""} />
                                            <span style="width:7px; height:7px; border-radius:50%; background:${ht};"></span>
                                            <span style="color:var(--pacom-text-primary);">${a(We.label)}</span>
                                          </span>
                                          <span class="pacom-row-sub">${a(We.unit)}</span>
                                        </label>`}).join("")}
                                </div>`:""}
                        </div>`}).join("")}
                </div>
              </aside>
              <div class="pacom-subnav-main" style="padding:2px 4px 24px;">
                ${xe?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${a(xe)}</span></div>`:""}
                <div class="pacom-section-head">
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    <h2 class="pacom-section-title">多测点实时遥测对比（Time Series）</h2>
                    <span class="pacom-row-sub" style="display:inline-flex; align-items:center; gap:6px;">${se("clock",12)} 排程(S) ｜ ${se("triangle-alert",12)} 告警(!) ｜ 虚线为断流/上周同期</span>
                  </div>
                  <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                    <label style="display:inline-flex; align-items:center; gap:6px; font-size:12px; color:var(--pacom-text-secondary); cursor:pointer;">
                      <span>对比上周同期</span>
                      <button type="button" class="pacom-switch" role="switch" aria-checked="${Z}" data-ts-compare="1" aria-label="叠加对比上周同期曲线">
                        <span class="pacom-switch-thumb"></span>
                      </button>
                    </label>
                    <select class="pacom-select" name="tsInterval" data-ts-interval aria-label="采样粒度" style="height:28px; font-size:12px;">
                      <option value="15m" ${P==="15m"?"selected":""}>15 分钟</option>
                      <option value="1h" ${P==="1h"?"selected":""}>1 小时</option>
                      <option value="1d" ${P==="1d"?"selected":""}>1 天</option>
                    </select>
                    <div class="pacom-tabs">
                      <button class="pacom-tab" aria-selected="${be==="grouped"}" data-ts-mode="grouped">按单位分组</button>
                      <button class="pacom-tab" aria-selected="${be==="shared"}" data-ts-mode="shared">单图叠合</button>
                    </div>
                    <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-ts-share="1">复制分享链接</button>
                  </div>
                </div>
                ${$o(ve,be,Z)}
              </div>
            </div>`:`
            <div class="pacom-content-page" style="padding:6px 4px 28px;">
              <div class="pacom-kpi-strip" role="region" aria-label="核心统计指标">
                ${X.kpis.map(B=>{const ae=vo(B.value,B.unit);return`
                      <div class="pacom-kpi-cell" title="${a(ae.title)}">
                        <span class="pacom-kpi-label">${a(B.label)}</span>
                        <div class="pacom-kpi-value">
                          <span>${a(ae.value)}</span>
                          ${ae.unit?`<span class="pacom-kpi-unit">${a(ae.unit)}</span>`:""}
                        </div>
                        <span class="pacom-kpi-delta">${a(B.delta??"与基线持平")}</span>
                      </div>`}).join("")}
              </div>

              <section class="pacom-section">
                <div class="pacom-section-head">
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    <h2 class="pacom-section-title">${a(U?.label??"趋势")}趋势（${a(X.unit)}）</h2>
                    <span class="pacom-badge pacom-badge--online">数据完整度 99.4%</span>
                    <span class="pacom-row-sub">口径：${a(V.label)} ｜ 更新于 ${a(X.updatedAt.slice(5,16).replace("T"," "))}</span>
                  </div>
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    <label style="display:inline-flex; align-items:center; gap:6px; font-size:12px; color:var(--pacom-text-secondary); cursor:pointer;">
                      <span>叠加事件标记</span>
                      <button type="button" class="pacom-switch" role="switch" aria-checked="${Se}" data-toggle-events="1" aria-label="叠加告警与指令事件标记">
                        <span class="pacom-switch-thumb"></span>
                      </button>
                    </label>
                    <div class="pacom-tabs">
                      <button class="pacom-tab" aria-selected="${ie==="chart"}" data-chart-mode="chart">趋势图</button>
                      <button class="pacom-tab" aria-selected="${ie==="table"}" data-chart-mode="table">明细原表</button>
                    </div>
                  </div>
                </div>

                <div class="pacom-card" style="gap:10px;">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap;">
                    <span class="pacom-row-sub">
                      ${G.length>0?`关注：${G.map(B=>a(B.zoneName)).join("、")} 指标偏高，建议前往场景优化启停时段。`:`${a(U?.desc??"空间运行洞察")} ｜ ${a(C.summary)}`}
                    </span>
                    <button class="pacom-btn pacom-btn--ghost" style="height:26px; padding:0 8px; font-size:12px;" data-go-strategy="1">去场景优化 →</button>
                  </div>
                  ${ie==="chart"?fo(X,Se):`
                      <div class="pacom-table-wrap">
                        <table class="pacom-table">
                          <thead>
                            <tr>
                              <th>统计时段</th>
                              <th>实测值（${a(X.unit)}）</th>
                              <th>基线参考</th>
                              <th>状态</th>
                            </tr>
                          </thead>
                          <tbody>
                            ${X.series.map(B=>{const ae=typeof B.baseline=="number"&&B.value>B.baseline*1.08;return`
                                  <tr>
                                    <td><strong>${a(B.label)}</strong></td>
                                    <td>${B.value.toLocaleString("en-US")}</td>
                                    <td>${B.baseline!==void 0?B.baseline.toLocaleString("en-US"):"-"}</td>
                                    <td><span class="pacom-badge ${ae?"pacom-badge--warning":"pacom-badge--online"}">${ae?"超基线":"正常"}</span></td>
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
                    <span class="pacom-row-sub">${X.zoneBreakdown.length} 个功能区</span>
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
                          ${X.zoneBreakdown.map(B=>{const ae=Math.max(8,Math.round(B.value/z*100));return`
                                <tr>
                                  <td style="font-weight:500;">${a(B.zoneName.replace(/^7F\s*/,""))}</td>
                                  <td style="width:140px;">
                                    <div style="height:6px; border-radius:999px; background:var(--pacom-surface-recessed); overflow:hidden;">
                                      <div style="width:${ae}%; height:100%; border-radius:999px; background:${B.status==="warning"?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"};"></div>
                                    </div>
                                  </td>
                                  <td><strong>${B.value.toLocaleString("en-US")}</strong> <span class="pacom-row-sub">${a(B.unit)}</span></td>
                                  <td>
                                    <span class="pacom-badge ${B.status==="warning"?"pacom-badge--warning":"pacom-badge--online"}">
                                      ${B.status==="warning"?"偏高关注":"正常"}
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
                    <h2 class="pacom-section-title">${oe?"E7F 空间对照预览":je==="energy"&&pe==="load"?"峰谷负荷分布（Load Profile）":C.title}</h2>
                    ${!oe&&je==="energy"?`
                        <div class="pacom-tabs">
                          <button class="pacom-tab" aria-selected="${pe==="breakdown"}" data-energy-right="breakdown">分项构成</button>
                          <button class="pacom-tab" aria-selected="${pe==="load"}" data-energy-right="load">峰谷负荷</button>
                        </div>`:`<span class="pacom-row-sub">${oe?"与首页状态独立":"当前周期结构占比"}</span>`}
                  </div>
                  <div class="pacom-card" style="flex:1; justify-content:center; gap:14px;">
                    ${oe?'<img class="pacom-plan-img" src="./media/floors/e/07F.webp" alt="E7F 分析楼层预览" style="max-height:240px; margin:0 auto;" />':`
                        ${je==="environment"?`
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
                        ${(je==="energy"&&pe==="load"?go:C.items).map(B=>`
                            <div style="display:flex; flex-direction:column; gap:6px;">
                              <div style="display:flex; justify-content:space-between; align-items:center; font-size:13px;">
                                <span style="font-weight:500; color:var(--pacom-text-primary);">${B.name}</span>
                                <span class="pacom-row-sub">${B.detail} ｜ <strong style="color:var(--pacom-text-primary);">${B.pct}%</strong></span>
                              </div>
                              <div style="height:7px; border-radius:999px; background:var(--pacom-surface-recessed); overflow:hidden;">
                                <div style="width:${Math.min(100,B.pct)}%; height:100%; border-radius:999px; background:${B.color};"></div>
                              </div>
                            </div>`).join("")}`}
                  </div>
                </section>
              </div>
            </div>`}
      </div>
    `,ca(e,{onToggle:()=>{R=!R,J(),R&&e.querySelector("[data-global-space-search]")?.focus()},onSearch:B=>{L=B,J();const ae=e.querySelector("[data-global-space-search]");ae&&(ae.focus(),ae.setSelectionRange(B.length,B.length))},onPick:B=>{const ae=c(B);k=ae.scope,le=ae.scopeId,R=!1,J()}}),e.querySelectorAll("[data-cat]").forEach(B=>{B.addEventListener("click",()=>{f=B.dataset.cat??"energy",xe="",f==="timeseries"?J():$()})}),e.querySelector("[data-range-select]")?.addEventListener("change",B=>{h=B.currentTarget.value??"7d",$()}),e.querySelector("[data-custom-start]")?.addEventListener("change",B=>{g=B.currentTarget.value}),e.querySelector("[data-custom-end]")?.addEventListener("change",B=>{E=B.currentTarget.value}),e.querySelectorAll("[data-chart-mode]").forEach(B=>{B.addEventListener("click",()=>{ie=B.dataset.chartMode??"chart",J()})}),e.querySelector("[data-toggle-events]")?.addEventListener("click",()=>{Se=!Se,J()}),e.querySelectorAll("[data-energy-right]").forEach(B=>{B.addEventListener("click",()=>{pe=B.dataset.energyRight??"breakdown",J()})}),e.querySelector("[data-export-csv]")?.addEventListener("click",()=>{ee?xo(ve):wo(X)}),e.querySelector("[data-toggle-canvas]")?.addEventListener("click",()=>{oe=!oe,J()}),e.querySelector("[data-go-strategy]")?.addEventListener("click",()=>{window.location.hash="#scenes"}),e.querySelectorAll("[data-ts-expand]").forEach(B=>{B.addEventListener("click",()=>{const ae=B.dataset.tsExpand;ae&&(q.has(ae)?q.delete(ae):q.add(ae),J())})}),e.querySelectorAll("[data-ts-point]").forEach(B=>{B.addEventListener("change",()=>{const ae=B.dataset.tsPoint;ae&&(B.checked?M.add(ae):M.delete(ae),xe="",J())})}),e.querySelectorAll("[data-ts-mode]").forEach(B=>{B.addEventListener("click",()=>{be=B.dataset.tsMode??"grouped",J()})}),e.querySelector("[data-ts-interval]")?.addEventListener("change",B=>{P=B.currentTarget.value??"1h",J()}),e.querySelector("[data-ts-compare]")?.addEventListener("click",()=>{Z=!Z,J()}),e.querySelector("[data-ts-share]")?.addEventListener("click",()=>{const ae=`#analysis?tab=timeseries&points=${encodeURIComponent(Array.from(M).join(","))}&mode=${be}&interval=${P}`,Le=`${window.location.origin}${window.location.pathname}${ae}`;navigator.clipboard?.writeText&&navigator.clipboard.writeText(Le).catch(()=>{}),window.history.replaceState(null,"",ae),xe=`已复制分享链接（含 ${M.size} 个测点、${be==="grouped"?"按单位分组":"单图叠合"}、${P} 粒度）。`,J()}),e.querySelectorAll("[data-load-fav]").forEach(B=>{B.addEventListener("click",()=>{const ae=N.find(Le=>Le.id===B.dataset.loadFav);ae&&(M.clear(),ae.pointIds.forEach(Le=>{M.add(Le);const $e=Le.split(":")[0];$e&&q.add($e)}),be=ae.mode,P=ae.interval,xe=`已加载收藏视图「${ae.name}」。`,J())})}),e.querySelector("[data-save-fav]")?.addEventListener("click",()=>{if(M.size===0)return;const B=`自定义对比 #${N.length+1}（${M.size} 测点）`;N.push({id:`fav-${Date.now()}`,name:B,pointIds:Array.from(M),mode:be,interval:P}),xe=`已保存当前时序配置为「${B}」。`,J()})}await $()}function ws(e,t,n){const o=(l,m)=>`<button type="button" data-rail-scroll="${l}" aria-label="${m}">${se("chevron-down",12)}</button>`;return`<nav class="dep-floor-rail" aria-label="楼层选择器">${o("up","向上滚动楼层")}<div class="dep-rail-scroll"><div class="dep-rail-list" role="group" aria-label="选择楼层"><span class="dep-rail-slider" aria-hidden="true"></span>${e.map(l=>`<button type="button" data-${n}="${a(l.id)}" data-rail-pick aria-label="${a(l.name)}" aria-pressed="${l.id===t}" tabindex="${l.id===t?0:-1}">${a(l.name.replace(/^(\d+)F$/i,"$1"))}</button>`).join("")}</div></div>${o("down","向下滚动楼层")}</nav>`}function ko(e){const t=e.location;return!t||!Number.isFinite(t.lng)||!Number.isFinite(t.lat)||Math.abs(t.lng)>180||Math.abs(t.lat)>90?null:`https://uri.amap.com/marker?${new URLSearchParams({position:`${t.lng},${t.lat}`,name:e.name,coordinate:t.crs==="GCJ02"?"gaode":"wgs84",src:"PACOM Station",callnative:"0"})}`}function ss(e,t,n=1){if(!e.naturalWidth||!e.naturalHeight||!t.clientHeight||!t.clientWidth)return;const o=.85*n*Math.min(t.clientWidth/e.naturalWidth,t.clientHeight/e.naturalHeight);e.style.width=`${e.naturalWidth*o}px`,e.style.height="auto",e.dataset.fitReady="true"}function Io(e,t){const n=e.querySelector("[data-spatial-tree]"),o=n?.querySelector(".dep-tree-scene"),l=o?.querySelector("svg.dep-tree-edges"),m=e.querySelector(".dep-floor-workbench"),p=e.querySelector('[data-role="dep-stage"]'),d=e.querySelector(".dep-floor-rail"),u=d?.querySelector(".dep-rail-scroll"),b=Array.from(d?.querySelectorAll("[data-rail-pick]")??[]),f=b.find(k=>k.getAttribute("aria-pressed")==="true"),h=d?.querySelector(".dep-rail-slider");if(!o&&!m&&!p&&!d)return()=>{};h&&t.sliderY!==void 0&&(h.style.transition="none",h.style.transform=`translateY(${t.sliderY}px)`,h.getBoundingClientRect(),h.style.transition="");function g(){if(!o||!l)return;o.style.zoom=String(t.projectZoom);const k=o.querySelector(".dep-tree-root");if(!k)return;const R=o.getBoundingClientRect(),L=k.getBoundingClientRect(),le=t.projectZoom,ie=e.querySelector("[data-tree-zoom-label]");ie&&(ie.textContent=`${Math.round(100*le)}%`);const Se=Array.from(o.querySelectorAll(".dep-project-building-card")).map(pe=>{const oe=pe.getBoundingClientRect(),K=L.right<oe.left,ce=((K?L.right:L.left+L.width/2)-R.left)/le,ke=((K?L.top+L.height/2:L.bottom)-R.top)/le,O=((K?oe.left:oe.left+oe.width/2)-R.left)/le,Y=((K?oe.top+oe.height/2:oe.top)-R.top)/le;return`<path d="${K?`M${ce} ${ke} H${(ce+O)/2} V${Y} H${O}`:`M${ce} ${ke} V${(ke+Y)/2} H${O} V${Y}`}" class="${pe.querySelector("[data-drill-building]")?.dataset.drillBuilding===t.activeBuilding?"is-active":""}"/>`}).join("");l.innerHTML!==Se&&(l.innerHTML=Se)}function E(){if(g(),f&&h&&(t.sliderY=f.offsetTop+(f.offsetHeight-32)/2,h.style.transform=`translateY(${t.sliderY}px)`),m){m.classList.toggle("is-detail-closed",!t.detail);const R=m.querySelector(".dep-fit-area");R&&m.querySelectorAll(".dep-zone-image img,.dep-boundary-map img").forEach(L=>ss(L,R,t.floorZoom))}const k=p?.querySelector(".pacom-plan-img");k&&p&&ss(k,p)}function I(k){if(!u)return;const R=u.getBoundingClientRect(),L=k.getBoundingClientRect();L.top<R.top?u.scrollTop+=L.top-R.top:L.bottom>R.bottom&&(u.scrollTop+=L.bottom-R.bottom)}d?.addEventListener("keydown",k=>{if(!(k.target instanceof HTMLButtonElement))return;const R=b.indexOf(k.target);if(R<0)return;const L={ArrowUp:R-1,ArrowDown:R+1,Home:0,End:b.length-1}[k.key];if(L===void 0)return;k.preventDefault();const le=b[Math.max(0,Math.min(L,b.length-1))];b.forEach(ie=>{ie.tabIndex=ie===le?0:-1}),le.focus({preventScroll:!0}),I(le)}),d?.querySelectorAll("[data-rail-scroll]").forEach(k=>k.onclick=()=>u?.scrollBy({top:(k.dataset.railScroll==="up"?-1:1)*Math.max(44,(u?.clientHeight??88)-44),behavior:"smooth"})),e.querySelectorAll("[data-spatial-zoom]").forEach(k=>k.onclick=()=>{const R=o?"projectZoom":"floorZoom";t[R]=k.dataset.spatialZoom==="reset"?1:Math.min(3,Math.max(.4,Math.round((t[R]+Number(k.dataset.spatialZoom))*10)/10)),k.dataset.spatialZoom==="reset"&&n&&n.scrollTo(0,0),E()});const T=m?.querySelector("[data-floor-inspector]"),y=()=>{T&&(T.textContent=t.detail?"收起详情":"展开详情",T.setAttribute("aria-expanded",String(t.detail)))};T&&(T.onclick=()=>{t.detail=!t.detail,y(),E()},y());const c=new ResizeObserver(E);[o,m,m?.querySelector(".dep-fit-area"),p,u].forEach(k=>{k&&c.observe(k)});const _=new MutationObserver(()=>E());return m&&_.observe(m,{childList:!0,subtree:!0}),e.addEventListener("load",E,!0),n?.addEventListener("focusin",k=>{const R=k.target.closest(".dep-project-building-card");R&&(t.activeBuilding=R.querySelector("[data-drill-building]")?.dataset.drillBuilding),g()}),E(),f&&I(f),n?.scrollTo(t.scrollLeft??0,t.scrollTop??0),()=>{n&&(t.scrollLeft=n.scrollLeft,t.scrollTop=n.scrollTop),c.disconnect(),_.disconnect(),e.removeEventListener("load",E,!0)}}function xs(){return`<div class="dep-spatial-tools" aria-label="画布工具"><button type="button" data-spatial-zoom="reset" aria-label="复位视角">${se("rotate-ccw",16)}</button><i aria-hidden="true"></i><button type="button" data-spatial-zoom="0.2" aria-label="放大">${se("plus",16)}</button><button type="button" data-spatial-zoom="-0.2" aria-label="缩小">${se("minus",16)}</button></div>`}function Ss(e){return e.connectivity==="unknown"||!e.hardwareBinding&&e.connectivity!=="offline"}function ks(e){const t=e.listSearch.trim().toLowerCase();return e.floorDevices.filter(n=>{const o=e.listStatusFilter;if((o==="online"||o==="offline")&&n.connectivity!==o||o==="waiting"&&!Ss(n)||o==="unverified"&&n.physicalInstalled||e.listCategoryFilter!=="all"&&n.category!==e.listCategoryFilter)return!1;const l=n.hardwareBinding;return[n.name,e.getZoneLabel(n.logicalZoneId),l?.protocol,l?.networkAddress,l?.portOrChannel].some(m=>m?.toLowerCase().includes(t))})}function Eo(e,t,n){if(t.mode!==n||t.requestId!==e.requestId||t.kind!==e.kind||t.objectId!==e.objectId||!Array.isArray(t.results))throw new Error("回执与请求不匹配");const o=e.kind==="connection_probe"?[e.objectId]:e.deviceIds;if(new Map(t.results.map(d=>[d.targetId,d])).size!==t.results.length||t.results.some(d=>!o.includes(d.targetId)||!Number.isFinite(Date.parse(d.recordedAt))||!["queued","confirmed","failed"].includes(d.status)))throw new Error("回执目标或时间无效");const m=t.results.filter(d=>d.status==="confirmed").length,p=t.results.filter(d=>d.status==="failed").length;return{confirmed:m,failed:p,waiting:o.length-m-p,total:o.length}}function Is(e,t){const n=new Set(t.map(p=>p.id)),o=new Map;let l=0;for(const{matchedFloorId:p}of e)!p||!n.has(p)?l++:o.set(p,(o.get(p)??0)+1);const m=new Set([...o].filter(([,p])=>p>1).map(([p])=>p));return{ready:e.length>0&&!l&&!m.size&&e.every(p=>!p.file.type||p.file.type.startsWith("image/")),counts:o,duplicates:m,missing:l}}function jo(e,t){if(!t)return e.name;const n=e.name.split(/\s+/),o=t.toUpperCase();return n.length>1&&(n[0]?.toUpperCase()===o||n[0]?.toUpperCase().endsWith(o)&&/^[A-Z]\d+F$/i.test(n[0]))?n.slice(1).join(" "):e.name}function Lo(e){return{spatial:!!(e.createProject&&e.upsertBuilding&&e.upsertFloor&&e.upsertZone),createBuilding:!!e.createBuildingWithFloors,createDevice:!!e.createDeploymentDevice,manageDevice:!!(e.updateDeploymentDevice&&e.deleteDeploymentDevice),lightMarkers:!!(e.addLightMarker&&e.deleteLightMarker),meshRoles:!!e.updateMeshRole,edgeSync:!!e.syncEdgeGateway,deviceParams:!!e.saveDeviceParams,deviceGroups:!!(e.upsertDeviceGroup&&e.deleteDeviceGroup),floorDocs:!!e.attachFloorDoc,manageDocs:!!(e.deleteFloorDoc&&e.updateFloorDocCategory),manageConnections:!!(e.upsertConnection&&e.deleteConnection),restartEdge:!!e.restartEdgeService,stageSnapshot:!!e.saveDeliveryStageSnapshot,signOffDelivery:!!e.signOffDeliveryBatch,rejectDelivery:!!e.rejectDeliveryBatch,deferredFloors:!!e.toggleFloorDeferred}}function it(e){return(e instanceof Error?e.message:String(e)).replace(/^\s*(?:400|401|403|404|409|500)\s+[A-Z_]+:\s*/i,"").trim()}const kn={project_config:{title:"项目配置",subtitle:"管理项目档案、楼宇结构、楼层 2D 平面底图、功能区划分与工程资料。",granularity:"project"},device_marking:{title:"设备标记",subtitle:"在纯白 2D 平面底图上完成设备点位标记、回路灯点布置与硬件绑定。",granularity:"floor"},device_list:{title:"设备清单",subtitle:"核查本层四态设备清单，配置硬件绑定、自治参数或执行单机与全层自检。",granularity:"floor"},device_groups:{title:"设备分组",subtitle:"维护端侧蓝牙 Mesh 自治联动组与云端业务分组，支持成员编排与群组试控。",granularity:"floor"},device_network:{title:"设备网络",subtitle:"查看无线蓝牙 Mesh 通信树与业务供能流向，执行网络体检与边缘网关同步。",granularity:"floor"},connections:{title:"系统接入",subtitle:"查看范围内的接入通道、端点和点位映射。",granularity:"floor"},acceptance:{title:"配置进度",subtitle:"核对本期楼层、待处理事项与交付记录。",granularity:"floor"}},In={pending:{label:"待测通",cls:"pacom-badge--neutral"},connected:{label:"已连通",cls:"pacom-badge--online"},degraded:{label:"通信降级",cls:"pacom-badge--warning"},disconnected:{label:"已断开",cls:"pacom-badge--critical"}},ka={gateway:"网关 / 适配器",lighting:"照明回路",hvac:"暖通空调",sensor:"环境传感",meter:"智能电表"},aa={lab:"实验区",office:"办公区",meeting:"会议室",corridor:"走廊 / 公区",utility:"机房 / 后勤",outdoor:"露台 / 活动区"},Fn=[{key:"sensor",label:"智能传感器",category:"sensor",defaultProxy:!0,defaultRelay:!1,hint:"建议每层启用 2–3 个 Proxy，空旷 20–30m 按需开 Relay"},{key:"panel_3",label:"三控开关面板",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"建议关闭 Proxy/Relay 防止广播干扰，自动生成回路灯点"},{key:"driver",label:"调光驱动器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"支持亮度调光，自动生成 1 个回路灯点"},{key:"breaker",label:"智能断路器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"用于非调光照明回路改造"},{key:"adapter",label:"蓝牙适配器",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"Mesh 网络收发中心，默认关闭 Proxy/Relay"},{key:"gateway",label:"边缘网关",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"承载云边同步与本地自治"},{key:"repeater",label:"纯中继器",category:"gateway",defaultProxy:!1,defaultRelay:!0,hint:"混凝土墙 / 拐角弱信号区专用中继，默认开启 Relay"},{key:"hvac",label:"空调内机",category:"hvac",defaultProxy:!1,defaultRelay:!1,hint:"经空调网关有线接入，不加入蓝牙 Mesh"},{key:"meter",label:"智能电表",category:"meter",defaultProxy:!1,defaultRelay:!1,hint:"经 485 / 通讯管理机有线接入"}],Es=[{key:"lab_std",label:"标准实验层",items:[{suffix:"东侧实验区",category:"lab"},{suffix:"西侧实验区",category:"lab"},{suffix:"核心走廊与管井",category:"corridor"}]},{key:"office_std",label:"标准办公层",items:[{suffix:"开放办公区",category:"office"},{suffix:"会议室",category:"meeting"},{suffix:"公共走廊与茶水区",category:"corridor"}]},{key:"lobby_1f",label:"首层大堂",items:[{suffix:"入口大堂与展厅",category:"corridor"},{suffix:"配电与后勤机房",category:"utility"}]},{key:"roof_plant",label:"屋面设备层",items:[{suffix:"空调主机区",category:"utility"},{suffix:"水泵与排风设备区",category:"utility"}]}],An=["bacnet_ip","modbus_tcp","modbus_rtu","knx","mqtt","dali"],Mo=new Set(["bacnet_ip","modbus_tcp","modbus_rtu","knx"]);function qt(e){return!(e.category==="hvac"||e.category==="meter"||e.category!=="gateway"&&e.hardwareBinding&&Mo.has(e.hardwareBinding.protocol))}function js(e){return`mesh-${e.replace(/[^a-z0-9]/gi,"").slice(-4).toLowerCase()||"01"}`}function Ia(e,t){return e==="online"?{label:"在线",cls:"pacom-badge--online",dot:"pacom-dot--online"}:e==="degraded"?{label:"信号降级",cls:"pacom-badge--warning",dot:"pacom-dot--warning"}:e==="unknown"||!t?{label:"待入网",cls:"pacom-badge--neutral",dot:"pacom-dot--offline"}:{label:"离线",cls:"pacom-badge--critical",dot:"pacom-dot--critical"}}function Wa(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面")||t.includes("屋顶")||t.includes("天面"))return 999;const n=t.match(/(-?\d+)/);if(!n)return 0;const o=Number(n[1]);return t.startsWith("B")||t.includes("地下")||t.includes("负")?-Math.abs(o):o}const os={一:1,二:2,三:3,四:4,五:5,六:6,七:7,八:8,九:9,十:10,十一:11,十二:12,十三:13,十四:14,十五:15,十六:16,十七:17,十八:18,十九:19,二十:20,二十一:21,二十二:22,二十三:23,二十四:24,二十五:25},Cn={mesh_auto:["灯光联动组（传感-面板）","调光器群控组"],cloud_biz:["空调业务组","行政 / 标牌管控组","跨区综合管控组"]},Fo=["竣工图纸","回路图纸","点位清单","设备手册","调试记录","其他资料"];function Ao(e){const t=e.toLowerCase();return t.endsWith(".xlsx")||t.endsWith(".xls")||t.endsWith(".csv")?"点位清单":t.endsWith(".doc")||t.endsWith(".docx")?"设备手册":t.endsWith(".dwg")||t.endsWith(".dxf")||t.endsWith(".png")||t.endsWith(".jpg")||t.endsWith(".jpeg")||t.endsWith(".webp")?"竣工图纸":t.endsWith(".pdf")?t.includes("手册")||t.includes("维保")?"设备手册":t.includes("回路")?"回路图纸":"竣工图纸":"其他资料"}function At(e){const n=e.trim().replace(/\.[a-z0-9]{1,6}$/i,""),o=n.toUpperCase();if(/(?:^|[^A-Z0-9])(RF|ROOF)(?:[^A-Z0-9]|$)/.test(o)||/屋面|屋顶|天面/.test(n))return"RF";const l=o.match(/(?:^|[^A-Z0-9])B0*(\d+)F?(?:[^A-Z0-9]|$)/);if(l)return`B${Number(l[1])}`;const m=n.match(/(?:地下|负)(0*\d+|[一二三四五六七八九十]+)(?:层|楼)?/);if(m){const b=/^\d+$/.test(m[1])?Number(m[1]):os[m[1]];if(b)return`B${b}`}if(/首层|一层/.test(n))return"1F";const p=o.match(/(?:^|[^A-Z0-9])0*(\d+)F(?:[^A-Z0-9]|$)/);if(p)return`${Number(p[1])}F`;const d=o.match(/(?:^|[^A-Z0-9])F0*(\d+)(?:[^A-Z0-9]|$)/);if(d)return`${Number(d[1])}F`;const u=n.match(/(0*\d+|[一二三四五六七八九十]+)(?:层|楼)/);if(u){const b=/^\d+$/.test(u[1])?Number(u[1]):os[u[1]];if(b)return`${b}F`}return null}function Ls(e){return new Promise((t,n)=>{const o=new FileReader;o.onload=()=>typeof o.result=="string"?t(o.result):n(new Error("无法读取图片内容")),o.onerror=()=>n(new Error(`读取文件「${e.name}」失败`)),o.readAsDataURL(e)})}async function ea(e,t=1600,n=.82){if(!e.size||e.type&&!e.type.startsWith("image/"))throw new Error("请选择有效的楼层图或图片文件");const o=await Ls(e);return typeof document>"u"?o:new Promise((l,m)=>{const p=new Image;p.onload=()=>{if(!p.naturalWidth||!p.naturalHeight){m(new Error("图片无法解码，请重新选择文件"));return}if(e.size<140*1024){l(o);return}try{const d=Math.min(1,t/Math.max(p.naturalWidth||1,p.naturalHeight||1)),u=Math.max(1,Math.round(p.naturalWidth*d)),b=Math.max(1,Math.round(p.naturalHeight*d)),f=document.createElement("canvas");f.width=u,f.height=b;const h=f.getContext("2d");if(!h){l(o);return}h.drawImage(p,0,0,u,b);const g=f.toDataURL("image/webp",n);l(g.length>0&&g.length<o.length?g:o)}catch{l(o)}},p.onerror=()=>m(new Error("图片无法解码，请移除后重新选择文件")),p.src=o})}function ls(e){const t=e.name.match(/\b((?:FCU|VAV|AHU|PAU|GW|AP|SW|DM)-\d+)\b/i);if(t?.[1])return t[1].toUpperCase();const n=e.name.replace(/^[A-Z]?\d+F\s*|[A-Z]?RF\s*|[A-Z]?B\d+\s*/i,"").trim()||e.name.trim();return n.length>9?`${n.slice(0,8)}…`:n}function Ms(e,t,n){return e.status!=="frozen"?!1:!e.deviceCount||e.verifiedCount!==e.deviceCount||!t?!0:t.snapshotSource==="legacy_missing"||!t.configSignature||!t.fttPassedAt||!Ks(t.devices,e.deviceCount,n)}function Co(e,t){if(t.status!=="frozen")return!1;if(e.buildingDeliveries.some(m=>m.floorId===t.floorId&&m.id!==t.id&&m.status!=="draft"&&m.frozenAt>t.frozenAt)||e.planChangeAlerts[t.floorId]||e.edgeSyncByFloor[t.floorId]?.dirty)return!0;const o=e.deliverySnapshotMetaMap[t.id],l=e.floorCurrentSignatures[t.floorId];return!!(o&&o.snapshotSource!=="legacy_missing"&&l&&o.configSignature!==l)}function en(e,t){const n=e.floorCurrentSignatures[t];if(!n||e.planChangeAlerts[t]||e.edgeSyncByFloor[t]?.dirty)return null;for(const o of e.buildingDeliveries){if(o.floorId!==t||o.status==="draft")continue;const l=e.deliverySnapshotMetaMap[o.id];if(l&&l.snapshotSource!=="legacy_missing"&&l.devices.length>0&&l.configSignature===n&&(o.status==="delivered"||!Ms(o,l,e.isDemoMode?"demo":"live")))return{batch:o,status:o.status==="delivered"?"delivered":"frozen"}}return null}function oa(e,t,n){const o=n??e.deliverySnapshotMetaMap[t.id]??null,l=Co(e,t),m=!l&&Ms(t,o,e.isDemoMode?"demo":"live"),p=t.status==="draft"&&!!(o?.rejectedAt||o?.rejectReason),d=en(e,t.floorId),u=d?.batch.versionTag??"—";return t.status==="delivered"?{actionLabel:"已交付",badgeLabel:"已交付",badgeCls:"pacom-badge--online",validityLabel:d?.batch.id===t.id?"当前有效（已签收交付）":"历史已交付（后续已有新变更）",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:u}:t.status==="draft"?{actionLabel:p?"已退回整改":"阶段留档",badgeLabel:p?"已退回":"阶段留档",badgeCls:p?"pacom-badge--critical":"pacom-badge--warning",validityLabel:p?"已退回整改（不可签收）":"施工过程留档（不可签收）",superseded:!1,missingEvidence:!1,isRejected:p,canSignOff:!1,latestEffectiveVersion:u}:l?{actionLabel:"已冻结",badgeLabel:"已过期",badgeCls:"pacom-badge--neutral",validityLabel:"已过期（现场已变更或被新版替代）",superseded:!0,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:u}:m?{actionLabel:"已冻结",badgeLabel:"缺证据",badgeCls:"pacom-badge--warning",validityLabel:"缺原始证据或核验不完整（仅限查阅）",superseded:!1,missingEvidence:!0,isRejected:!1,canSignOff:!1,latestEffectiveVersion:u}:{actionLabel:"已冻结",badgeLabel:"待签收",badgeCls:"pacom-badge--accent",validityLabel:"当前有效（待接收方签收）",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!!(o?.configSignature&&e.floorCurrentSignatures[t.floorId]===o.configSignature&&e.session.scope.canReceiveDelivery&&e.session.scope.allowedFloorIds.includes(t.floorId)&&!e.deferredFloorIds.has(t.floorId)),latestEffectiveVersion:u}}function Fs(e,t,n){const o=n??Ht(e,t),l=e.buildingDevicesByFloor.get(t)??(t===e.activeFloorId?e.floorDevices:[]),m=o.deferred?null:en(e,t),p=o.deferred?"本期不纳入":m?.status==="delivered"?"已交付":m?.status==="frozen"?"待签收":o.readyForFormalFreeze?"可正式冻结":o.planAlert?"换图待核对":l.length>0?!o.fttRecord&&!o.syncDirty&&o.placedCount===l.length&&o.boundVerifiedCount===l.length&&o.onlineCount===l.length?"待执行自检":"实施中":"待配置",d=o.deferred?"pacom-badge--neutral":m?.status==="delivered"||o.readyForFormalFreeze?"pacom-badge--online":m?.status==="frozen"?"pacom-badge--accent":l.length>0?"pacom-badge--warning":"pacom-badge--neutral";return{label:p,cls:d,currentVersionTag:m?.batch.versionTag??"",curDelivery:m}}function Ht(e,t){const n=e.tree.floors.find(T=>T.id===t),o=e.buildingDevicesByFloor.get(t)??(t===e.activeFloorId?e.floorDevices:[]),l=e.deferredFloorIds.has(t),m=!!n?.plan,p=o.filter(T=>!!T.planPoint).length,d=o.filter(T=>T.physicalInstalled&&!!T.hardwareBinding).length,u=o.filter(T=>T.connectivity==="online").length,b=e.edgeSyncByFloor[t]??(t===e.activeFloorId?e.edgeSync:void 0),f=!b||b.dirty||!b.lastSyncedAt,h=e.planChangeAlerts[t]??null,g=Gt(n),E=!f&&!h&&!g?e.floorFttRecords[t]??null:null,I=[];return l||(m||I.push("待上传平面底图"),o.length===0&&I.push("本层尚无登记设备"),o.length>0&&p<o.length&&I.push(`未标记 ${o.length-p} 台`),o.length>0&&d<o.length&&I.push(`待绑定或复核 ${o.length-d} 台`),o.length>0&&u<o.length&&I.push(`待入网或离线 ${o.length-u} 台`),f&&I.push("待同步边缘配置"),h&&I.push("换图后待核对点位"),g&&I.push("管理边界待复核"),n&&e.tree.zones.some(T=>T.floorId===t&&la(T,n))&&I.push("功能区轮廓待复核"),o.length>0&&!E&&I.push("尚未通过全层自检（FTT）")),{hasPlan:m,deviceCount:o.length,placedCount:p,boundVerifiedCount:d,onlineCount:u,syncDirty:f,planAlert:h,fttRecord:E,deferred:l,blockers:I,readyForFormalFreeze:!l&&o.length>0&&I.length===0}}function qo(e,t){return(e.pointMappings??[]).map(n=>{const o=t.find(p=>p.id===n.deviceId&&p.projectId===e.projectId&&(!e.floorId||p.floorId===e.floorId)),l=o?.telemetry[n.pointKey],m=!!l&&l.value!=null&&Number.isFinite(Date.parse(l.collectedAt));return{deviceId:o?.id??"",deviceName:o?.name??"设备资料不可用",pointName:l?.label??n.pointKey,value:m?`${l.value}${l.unit?" "+l.unit:""}`:"暂无采样",interval:"",lastSeen:m?l.collectedAt:"",quality:m?l.stale?"delayed":"online":"unknown"}})}function tn(e,t){if(e.managedFloorMode==="selected")return[];const n=new Set(t.map(l=>At(l.name)??l.name.toUpperCase())),o=[];for(let l=1;l<=e.aboveFloors;l+=1){const m=`${l}F`;n.has(m)||o.push({kind:"above",level:l,name:m})}for(let l=1;l<=e.belowFloors;l+=1){const m=`B${l}`;n.has(m)||o.push({kind:"below",level:-l,name:m})}return e.hasRoof&&!n.has("RF")&&o.push({kind:"roof",level:99,name:"RF"}),o}function Zt(e,t){return`<button type="button" class="dep-info-btn" data-dep-info="${a(t)}" aria-label="${a(e)}" aria-expanded="false">${se("info",14)}</button>`}function Yt(e,t,n="layers"){return`
    <div class="dep-empty-card dep-first-project">
      <div class="dep-empty-icon">${se(n,20)}</div>
      <strong class="dep-empty-title">${e?"尚无项目":"暂无可访问的项目"}</strong>
      <span class="pacom-row-sub">${e?"一个项目可以管理园区、整栋楼宇或指定楼层。":"请联系机构管理员开通项目访问权限。"}</span>
      ${e&&t?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-new-proj="1">新建项目</button>':""}
    </div>`}function As(e,t=e.floorDevices){if(!t.length)return'<p class="pacom-empty-state">当前范围没有匹配设备</p>';const n=new Map(e.floorDevices.map(m=>[m.id,m])),o=new Set(t.map(m=>m.category==="gateway"?m.id:m.hardwareBinding?.gatewayId??"")),l=m=>{const p=Ia(m.connectivity,!!m.hardwareBinding),d=m.hardwareBinding,u=[e.tree.projects.find(b=>b.id===m.projectId)?.name,e.tree.buildings.find(b=>b.id===m.buildingId)?.name,e.tree.floors.find(b=>b.id===m.floorId)?.name].filter(Boolean).join(" / ");return`<button type="button" class="dep-graph-node" data-topo-jump="${a(m.id)}"><strong>${a(m.name)}</strong>${m.category==="gateway"?`<small>${a(u)}</small>`:""}<span>${a(e.getZoneLabel(m.logicalZoneId))} · ${a(p.label)}</span><small>${a(d?[d.protocol.toUpperCase(),d.networkAddress,d.portOrChannel].filter(Boolean).join(" / "):"待绑定")}</small></button>`};return`<div class="dep-binding-graph" aria-label="当前设备硬件绑定">${[...o].map(m=>{const p=n.get(m),d=t.filter(u=>u.category!=="gateway"&&(u.hardwareBinding?.gatewayId??"")===m);return`<div class="dep-graph-branch"><div class="dep-graph-root">${p?l(p):'<span class="dep-unknown-node">上游网关待登记</span>'}</div><ul class="dep-graph-targets">${d.map(u=>`<li data-binding-to="${a(u.id)}" class="${u.connectivity==="offline"?"is-offline":""}">${l(u)}</li>`).join("")}</ul></div>`}).join("")}</div>`}function an(e,t,n,o){return`<div class="dep-review-switch" role="group" aria-label="${a(e)}">${n.map(([l,m])=>`<button type="button" data-${t}="${a(l)}" aria-pressed="${l===o}">${a(m)}</button>`).join("")}</div>`}function is(e,t,n){return e?t?"":`disabled title="${a(n)}"`:'disabled title="当前角色为只读权限"'}function Do(e){const{tree:t,canEdit:n,caps:o,viewScope:l}=e;if(!t.projects.length)return Yt(n,o.spatial,"plug");const m=e.connections.filter(L=>e.session.scope.allowedProjectIds.includes(L.projectId)&&(!L.buildingId||e.session.scope.allowedBuildingIds.includes(L.buildingId))&&(!L.floorId||e.session.scope.allowedFloorIds.includes(L.floorId))&&(l.level==="all-projects"||L.projectId===l.projectId&&(l.level==="project"||L.buildingId===l.buildingId&&(l.level!=="floor"||L.floorId===l.floorId)))),p=L=>[t.projects.find(le=>le.id===L.projectId)?.name,t.buildings.find(le=>le.id===L.buildingId)?.name,t.floors.find(le=>le.id===L.floorId)?.name].filter(Boolean).join(" / "),d=L=>a(jo(L,l.level==="floor"?t.floors.find(le=>le.id===L.floorId)?.name:void 0)),u=e.connSearch.trim().toLowerCase(),b=m.filter(L=>(e.connStatusFilter==="all"||e.connStatusFilter===L.status)&&[L.name,L.protocol,L.endpoint,p(L)].some(le=>le.toLowerCase().includes(u))),f=m.find(L=>L.status!=="connected"),h=b.find(L=>L.id===e.expandedConnId),g=[...e.buildingDevicesByFloor.values()].flat(),E=is(n,o.manageConnections,"接入服务尚未提供编辑能力"),I=is(n,e.canDiagnose,"诊断服务尚未接通"),T=L=>{const le=qo(L,g);return le.length?le.map(ie=>`<div class="pacom-setting-row"><div><strong>${a(ie.pointName)}</strong><div>${a(ie.deviceName)} · ${a(ie.value)} · ${a(ie.lastSeen||"暂无采样时间")}${ie.quality==="delayed"?" · 过期":""}</div></div>${ie.deviceId?`<button class="pacom-btn" data-conn-jump-dev="${a(ie.deviceId)}" data-conn-jump-floor="${a(g.find(Se=>Se.id===ie.deviceId)?.floorId??"")}">定位设备</button>`:""}</div>`).join(""):'<p class="pacom-row-sub">尚无点位映射</p>'},y=L=>`<div class="dep-conn-ops"><button type="button" class="pacom-btn" data-ping-conn="${a(L.id)}" ${I}>测通</button><button class="pacom-btn" data-toggle-conn-row-menu="${a(L.id)}" aria-label="更多通道操作" aria-expanded="${e.connMenuOpenId===L.id}">更多</button>${e.connMenuOpenId===L.id?`<div class="dep-conn-actions"><button class="pacom-btn" data-copy-endpoint="${a(L.id)}" data-endpoint-val="${a(L.endpoint)}">复制端点</button><button class="pacom-btn" data-edit-conn="${a(L.id)}" ${E}>编辑</button><button class="pacom-btn" data-del-conn="${a(L.id)}" ${E}>删除</button></div>`:""}</div>`,c=L=>`<span class="pacom-badge ${In[L.status]?.cls}">${In[L.status]?.label??"未知"}</span>`,_=L=>m.reduce((le,ie)=>le+ie[L],0),k=`<div class="pacom-table-wrap dep-conn-table-wrap"><table class="pacom-table"><thead><tr><th>通道</th><th>协议</th><th>端点</th><th>登记点数</th><th>状态</th><th>操作</th></tr></thead><tbody>${b.map(L=>`<tr><td><strong>${d(L)}</strong>${l.level!=="floor"?`<small>${a(p(L))}</small>`:""}</td><td>${a(L.protocol.toUpperCase())}</td><td>${a(L.endpoint)}</td><td>${L.collectedPoints} 采集 / ${L.calculatedPoints} 计算</td><td>${c(L)}</td><td><button class="pacom-btn" data-expand-conn="${a(L.id)}" aria-expanded="${h?.id===L.id}">点位</button>${y(L)}</td></tr>${h?.id===L.id?`<tr class="pacom-table-detail-row"><td colspan="6">${T(L)}</td></tr>`:""}`).join("")}</tbody></table></div>`,R=`<div class="dep-review-split"><div class="dep-connection-graph">${b.map(L=>{const le=g.find(ie=>ie.id===L.gatewayId);return`<div class="dep-channel-path" data-channel="${a(L.id)}" data-state="${a(L.status)}"><span class="dep-graph-node ${le?"":"is-unknown"}">${a(le?.name??"网关映射待建立")}</span><i></i><button class="dep-graph-node" data-select-topo-conn="${a(L.id)}" aria-pressed="${h?.id===L.id}"><strong>${d(L)}</strong><small>${a(L.protocol.toUpperCase())} · ${a(L.endpoint)}</small>${c(L)}</button><i></i><span class="dep-graph-node ${L.pointMappings?.length?"":"is-unknown"}">${L.pointMappings?.length?`已映射 ${L.pointMappings.length} 个点位`:"点位映射待建立"}</span></div>`}).join("")}</div>${h?`<aside class="dep-review-detail"><button class="pacom-btn dep-close-detail" data-expand-conn="${a(h.id)}" aria-label="关闭通道详情">×</button><h3>${d(h)}</h3><p>${a(p(h))}</p><p>端点　${a(h.endpoint)}</p><p>最近心跳　${a(h.lastHeartbeatAt||"暂无记录")}</p>${T(h)}${y(h)}${n?"":"<p>只读权限，可查看通道和点位。</p>"}</aside>`:""}</div>`;return`<div class="dep-summary-strip"><span>通道连通 <b>${m.filter(L=>L.status==="connected").length} / ${m.length}</b></span><span>登记采集点 <b>${_("collectedPoints")}</b></span><span>登记计算点 <b>${_("calculatedPoints")}</b></span></div>
    ${f?`<div class="dep-issue-line">${m.filter(L=>L.status!=="connected").length} 条连接需检查 <button class="pacom-btn" data-inspect-connection="${a(f.id)}">查看异常连接</button></div>`:""}
    <div class="dep-review-toolbar">${an("接入视图","conn-view",[["list","清单"],["topology","拓扑"]],e.connViewMode)}<input class="pacom-input" type="search" data-conn-search placeholder="搜索通道或端点" aria-label="搜索通道或端点" value="${a(e.connSearch)}"><select class="pacom-select" data-conn-status-filter aria-label="通道状态">${["all","connected","degraded","disconnected","pending"].map(L=>`<option value="${L}" ${e.connStatusFilter===L?"selected":""}>${In[L]?.label??"全部状态"}</option>`).join("")}</select></div>
    ${b.length?e.connViewMode==="list"?k:R:'<div class="pacom-empty-state">当前范围没有匹配通道</div>'}`}function Ka(e){const t=e.viewScope;return e.tree.buildings.filter(o=>t.level==="all-projects"||o.projectId===t.projectId&&(t.level==="project"||o.id===t.buildingId)).flatMap(o=>e.sortedBuildingFloors(o.id)).filter(o=>e.session.scope.allowedFloorIds.includes(o.id)&&(t.level!=="floor"||o.id===t.floorId))}function Cs(e){const t=e.viewScope;return t.level==="all-projects"?"全部授权项目":[e.tree.projects.find(n=>n.id===t.projectId)?.name,t.level!=="project"&&e.tree.buildings.find(n=>n.id===t.buildingId)?.name,t.level==="floor"&&e.tree.floors.find(n=>n.id===t.floorId)?.name].filter(Boolean).join(" / ")}function zo(e){const{tree:t,canEdit:n,caps:o}=e;if(t.projects.length===0)return Yt(n,o.spatial,"clipboard-check");const l=Ka(e),m=e.buildingDeliveries.filter(O=>l.some(Y=>Y.id===O.floorId)),p=new Map(l.map(O=>[O.id,Ht(e,O.id)])),d=l.filter(O=>!p.get(O.id)?.deferred),u=l.length-d.length,b=d.filter(O=>!!O.plan).length,f=d.flatMap(O=>e.buildingDevicesByFloor.get(O.id)??[]),h=f.filter(O=>!!O.planPoint).length,g=f.filter(O=>O.connectivity==="online").length,E=f.filter(O=>O.physicalInstalled&&!!O.hardwareBinding).length,I=d.filter(O=>(e.buildingDevicesByFloor.get(O.id)?.length??0)>0),T=I.filter(O=>e.edgeSyncByFloor[O.id]?.lastSyncedAt&&!e.edgeSyncByFloor[O.id]?.dirty).length,y=I.filter(O=>!!p.get(O.id)?.fttRecord).length,c=d.filter(O=>!p.get(O.id)?.readyForFormalFreeze),_=new Map(l.map(O=>[O.id,Fs(e,O.id,p.get(O.id))])),k=d.filter(O=>_.get(O.id)?.curDelivery?.status==="delivered").length,R=d.filter(O=>_.get(O.id)?.curDelivery?.status==="frozen").length,L=d.filter(O=>p.get(O.id)?.readyForFormalFreeze&&!_.get(O.id)?.curDelivery).length,le=[];L>0&&le.push(`待冻结 ${L} 层`),R>0&&le.push(`待签收 ${R} 层`),k>0&&le.push(`已交付 ${k} 层`);const ie=e.acceptanceFilter==="active"&&I.length===0?"all":e.acceptanceFilter,Se=ie==="active"?I:ie==="pending"?c:l,pe=[["底图",b,d.length,"层"],["设备标记",h,f.length,"台"],["现场核验",E,f.length,"台"],["设备在线",g,f.length,"台"],["边缘同步",T,I.length,"层"],["全层自检",y,I.length,"层"],["签收交付",k,I.length,"层"]],oe=I.flatMap(O=>(e.buildingDevicesByFloor.get(O.id)??[]).flatMap(Y=>{const ye=Y.planPoint?!Y.hardwareBinding||!Y.physicalInstalled?"待绑定或复核":Y.connectivity!=="online"?"待恢复连接":"":"待标记";return ye?[{floor:O,device:Y,problem:ye}]:[]})),K=I.find(O=>!_.get(O.id)?.curDelivery)??I.find(O=>_.get(O.id)?.curDelivery?.status==="frozen")??d[0],ce=()=>{if(!K)return"";const O=a(K.id),Y=(Z,S)=>`<div class="dep-issue-line"><span>下一步 · ${a(K.name)}</span><button class="pacom-btn pacom-btn--primary" ${S}>${a(Z)}</button></div>`,ye=p.get(K.id),be=_.get(K.id)?.curDelivery;if(be?.status==="delivered")return"";if(be)return Y("查看交付快照",`data-open-snapshot="${a(be.batch.id)}"`);if(!n)return"";if(!ye.hasPlan||ye.blockers.some(Z=>Z.includes("边界")||Z.includes("轮廓")))return Y("查看楼层配置",`data-matrix-nav="project_config" data-matrix-floor="${O}"`);if(ye.planAlert)return Y("核对换图点位",`data-matrix-nav="device_marking" data-matrix-floor="${O}"`);const P=oe.find(Z=>Z.floor.id===K.id);return P?Y(`处理 ${P.device.name}`,`data-matrix-nav="device_marking" data-matrix-floor="${O}" data-matrix-device="${a(P.device.id)}"`):ye.deviceCount?ye.syncDirty?Y("检查边缘同步",`data-matrix-nav="device_network" data-matrix-floor="${O}"`):!ye.fttRecord&&e.canDiagnose?Y("执行全层自检",`data-floor-ftt="${O}"`):ye.readyForFormalFreeze?Y("冻结本层基线",`data-open-freeze-floor="${O}"`):"":Y("登记设备",`data-matrix-nav="device_marking" data-matrix-floor="${O}"`)},ke=e.batchFttResult&&e.batchFttResult.buildingId===e.activeBuildingId&&!e.planChangeAlerts[e.batchFttResult.floorId]&&!e.edgeSyncByFloor[e.batchFttResult.floorId]?.dirty&&(e.batchFttResult.failed>0||e.floorFttRecords[e.batchFttResult.floorId])?e.batchFttResult:null;return`
    <div class="dep-review-toolbar"><strong>本期范围 · ${a(Cs(e))}</strong>${an("配置进度视图","progress-view",[["checks","配置进度"],["history","交付与签收"]],e.progressView)}</div>
    ${e.progressView==="checks"?`
    <p class="pacom-row-sub">已纳入 ${d.length} 层 · 暂缓 ${u} 层 · 含设备 ${I.length} 层</p>
    <div class="dep-progress-steps">${pe.map(([O,Y,ye,be])=>`<div><span>${O}</span><strong>${ye?`${Y} / ${ye} ${be}`:"不适用"}</strong>${ye?`<progress aria-label="${O}" value="${Y}" max="${ye}"></progress>`:""}</div>`).join("")}</div>
    ${ce()}
    ${oe.length?`<section class="dep-section-card"><h3>当前交付阻止项</h3>${oe.map(({floor:O,device:Y,problem:ye})=>`<button class="dep-blocker-row" data-matrix-nav="device_marking" data-matrix-floor="${a(O.id)}" data-matrix-device="${a(Y.id)}"><strong>${a(Y.name)}</strong><span>${a(O.name)} · ${ye}</span>${se("chevron-right",14)}</button>`).join("")}</section>`:""}
    ${ke?`<div class="pacom-banner ${ke.failed===0?"pacom-banner--ok":"pacom-banner--critical"}">
            <div class="pacom-banner-text">
              <span class="pacom-banner-title">最近全层自检（${e.isDemoMode?"演示模拟回读":"FTT"} ｜ ${a(ke.floorName)} ｜ ${ke.ranAt}）</span>
              <span class="pacom-banner-sub">通过 ${ke.passed}/${ke.total} 台${ke.failedNames.length?` ｜ 异常：${a(ke.failedNames.join("、"))}`:e.isDemoMode?" ｜ 演示环境验证通过，允许正式冻结":" ｜ 已完成状态回读与安全复位"}</span>
            </div>
            <button type="button" class="pacom-drawer-close" data-dismiss-ftt="1" aria-label="关闭自检提示">${se("x",14)}</button>
          </div>`:""}

    <section class="pacom-section">
      <div class="pacom-section-head">
        <div>
          <h2 class="pacom-section-title">楼层 × 工序交付门控矩阵</h2>
          <span class="pacom-row-sub">${le.length>0?`当前验收进展：${le.join(" ｜ ")} ｜ `:""}点击单元格直达该层修复；暂不纳入本期的楼层可显式标为「暂缓本期」</span>
        </div>
        ${f.length>0||e.showEmptyBuildingMatrix?`
            <div class="pacom-tabs" role="tablist" aria-label="验收楼层筛选">
              <button type="button" class="pacom-tab" role="tab" aria-selected="${ie==="active"}" data-acc-filter="active">实施中 ${I.length}</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${ie==="pending"}" data-acc-filter="pending">待补缺项 ${c.length}</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${ie==="all"}" data-acc-filter="all">全部楼层 ${l.length}</button>
            </div>`:""}
      </div>

      ${f.length===0&&!e.showEmptyBuildingMatrix?`
          <div class="dep-empty-card">
            <div class="dep-empty-icon">${se("map-pin",20)}</div>
            <strong class="dep-empty-title">当前范围尚未开始设备部署</strong>
            <span class="pacom-row-sub">此范围已建 ${l.length} 层（${b}/${d.length} 层底图已就绪），当前暂无已登记设备。请先前往「设备标记」登记并布置本栋设备，完成后即可回此页执行自检与正式冻结。</span>
            <div style="display:flex; gap:8px; flex-wrap:wrap; justify-content:center;">
                <button type="button" class="pacom-btn" data-toggle-empty-matrix="1">展开全部 ${l.length} 层底图清单</button>
            </div>
          </div>`:`
          <div class="pacom-table-card">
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
                  ${Se.length===0?'<tr><td colspan="7"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>当前筛选无楼层</strong><span>可切换至「全部楼层」查看整栋状态，或在「项目配置」中建档。</span></div></td></tr>':Se.map(O=>{const Y=e.buildingDevicesByFloor.get(O.id)??[],ye=t.zones.filter(J=>J.floorId===O.id),be=p.get(O.id),P=Y.some(J=>J.connectivity!=="online"&&!qt(J)),Z=P?"device_list":"device_network",S=_.get(O.id),M=S.curDelivery,q=e.buildingDeliveries.find(J=>J.floorId===O.id&&J.status!=="draft"),N=S.label,xe=S.cls,$=o.deferredFloors&&!M;return`
                              <tr style="${be.deferred?"opacity:0.65;":""}">
                                <td>
                                  <div class="dep-matrix-floor-head">
                                    <strong>${a(O.name)}</strong>
                                    <span class="pacom-row-sub">${O.areaSqm?`${O.areaSqm} m²`:"待补面积"}</span>
                                  </div>
                                  ${S.currentVersionTag?`<div class="pacom-row-sub dep-nowrap">${a(S.currentVersionTag)}</div>`:q?`<div class="pacom-row-sub dep-nowrap">历史 ${a(q.versionTag)}</div>`:""}
                                </td>
                                <td>
                                  <button type="button" class="dep-matrix-btn" data-matrix-nav="project_config" data-matrix-floor="${a(O.id)}">
                                    <span class="pacom-dot ${be.planAlert?"pacom-dot--warning":be.hasPlan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                    <span>${be.planAlert?"换图待核对":be.hasPlan?`已传图 ｜ ${ye.length} 区`:"待传底图"}</span>
                                  </button>
                                </td>
                                <td>
                                  <button type="button" class="dep-matrix-btn" data-matrix-nav="device_marking" data-matrix-floor="${a(O.id)}">
                                    <span class="pacom-dot ${Y.length>0&&be.placedCount===Y.length&&!be.planAlert?"pacom-dot--online":Y.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                    <span>${Y.length>0?`${be.placedCount}/${Y.length}`:"未标记"}</span>
                                  </button>
                                </td>
                                <td>
                                  <button type="button" class="dep-matrix-btn" data-matrix-nav="${Z}" data-matrix-floor="${a(O.id)}" ${P?'data-matrix-offline="1"':""}>
                                    <span class="pacom-dot ${Y.length>0&&be.onlineCount===Y.length?"pacom-dot--online":Y.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                    <span>${Y.length>0?`${be.onlineCount}/${Y.length}`:"—"}</span>
                                  </button>
                                </td>
                                <td>
                                  <button type="button" class="dep-matrix-btn" data-matrix-nav="device_list" data-matrix-floor="${a(O.id)}">
                                    <span class="pacom-dot ${Y.length>0&&be.boundVerifiedCount===Y.length?"pacom-dot--online":Y.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                    <span>${Y.length>0?`${be.boundVerifiedCount}/${Y.length}`:"—"}</span>
                                  </button>
                                </td>
                                <td>
                                  <span class="pacom-badge ${xe}" title="${a(be.blockers.join("；"))}">${N}</span>
                                </td>
                                <td>
                                  <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                    ${$?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-toggle-defer-floor="${a(O.id)}" data-defer-next="${be.deferred?"0":"1"}" ${n?"":'disabled title="当前角色为只读权限"'}>${be.deferred?"恢复纳入":"暂缓本期"}</button>`:""}
                                    ${!be.deferred&&Y.length>0?`
                                        <button type="button" class="pacom-btn pacom-btn--sm" data-floor-ftt="${a(O.id)}" ${!n||!e.canDiagnose||be.blockers.some(J=>!J.includes("FTT"))?`disabled title="${a(be.blockers.filter(J=>!J.includes("FTT")).join("、")||"当前无法执行自检")}"`:""}>自检</button>
                                        ${M?.status==="delivered"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${a(M.batch.id)}">查看交付</button>`:M?.status==="frozen"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${a(M.batch.id)}">${oa(e,M.batch).canSignOff&&o.signOffDelivery?"去签收":"查看快照"}</button>`:`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-freeze-floor="${a(O.id)}" ${n?"":'disabled title="当前角色为只读权限"'}>${be.readyForFormalFreeze?"冻结":"留档"}</button>`}`:""}
                                  </div>
                                </td>
                              </tr>`}).join("")}
                </tbody>
              </table>
            </div>
            ${f.length===0?`<div class="pacom-table-footer" style="display:flex; justify-content:space-between; align-items:center;">
                     <span>本栋暂无设备；可对预留层标记「暂缓本期」或直接前往设备标记</span>
                     <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-toggle-empty-matrix="1">收起空楼层清单</button>
                   </div>`:""}
          </div>`}
    </section>

    `:`<section class="pacom-section">
      <div class="pacom-section-head">
        <h2 class="pacom-section-title" style="display:inline-flex; align-items:center; gap:6px;">
          <span>交付与签收记录</span>
          ${Zt("冻结、留档与签收说明","存在待补项时仅可保存「阶段留档」；本期楼层完成底图、点位、绑定、连通、同步及逐台自检后可生成「已冻结」正式基线；正式基线可查看逐设备不可变快照并由接收方执行「签收交付（已交付）」。")}
        </h2>
        <span class="pacom-row-sub">当前范围 ${m.length} 条记录</span>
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
              ${m.length===0?'<tr><td colspan="6"><div class="pacom-empty-state" style="padding:28px 16px;"><strong>当前范围暂无交付冻结或阶段留档记录</strong><span>完成设备核验与全层自检后，可从配置进度冻结当前楼层。</span></div></td></tr>':m.map(O=>{const Y=t.floors.find(P=>P.id===O.floorId)?.name??O.floorId,ye=oa(e,O),be=e.deliverySnapshotMetaMap[O.id];return`
                          <tr style="${ye.superseded?"opacity:0.72;":""}">
                            <td>
                              <div style="font-weight:450;">${a(O.versionTag)}</div>
                              <div class="pacom-row-sub"><code>${a(O.id)}</code></div>
                            </td>
                            <td>${a(Y)}</td>
                            <td><strong>${O.verifiedCount}</strong> / ${O.deviceCount} 台</td>
                            <td>
                              <div>${a(O.frozenBy)}${ye.isRejected&&be?.rejectedBy?` → ${a(be.rejectedBy)}退回`:""}</div>
                              <div class="pacom-row-sub">${a(O.note??"—")}</div>
                            </td>
                            <td><span class="pacom-badge ${ye.badgeCls}">${ye.badgeLabel}</span><div class="pacom-row-sub">${ye.actionLabel} · ${a(ye.validityLabel)}</div>${O.status==="frozen"&&(ye.missingEvidence||ye.superseded)?"<strong>历史冻结 · 当前不可签收</strong>":""}</td>
                            <td>
                              <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                ${ye.canSignOff&&o.signOffDelivery?`<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" data-open-snapshot="${a(O.id)}">去签收</button>`:`<button type="button" class="pacom-btn pacom-btn--sm" data-open-snapshot="${a(O.id)}">${O.status==="delivered"?"查看交付":"查看快照"}</button>`}
                              </div>
                            </td>
                          </tr>`}).join("")}
            </tbody>
          </table>
        </div>
      </div>
    </section>`}
  `}function na(e,t){return e==="roof"?{kind:e,level:ct.roofLevel,name:"RF"}:e==="below"?{kind:e,level:-t,name:`B${t}`}:{kind:e,level:t,name:`${t}F`}}function cs(e){if(e==="RF")return na("roof",ct.roofLevel);const t=/^(\d+)F$/.exec(e),n=/^B(\d+)$/.exec(e),o=t??n;if(!o)return null;const l=Number(o[1]),m=t?"above":"below";return!Number.isSafeInteger(l)||l<1||l>ct[m]?null:na(m,l)}function nn(e){if(e.floorMode!=="whole"&&e.floorMode!=="selected")return{ok:!1,field:"floorMode",error:"请选择整栋或指定楼层。"};const t=[];if(e.floorMode==="whole"){const n=e.above.trim(),o=e.below.trim();if(!/^\d+$/.test(n)||Number(n)>ct.above)return{ok:!1,field:"above",error:`地上层数请填写 0–${ct.above} 的整数；仅管理地下楼层时填 0。`};if(o&&(!/^\d+$/.test(o)||Number(o)>ct.below))return{ok:!1,field:"below",error:`地下层数请填写 0–${ct.below} 的整数，未填写表示无地下楼层。`};for(let l=1;l<=Number(n);l+=1)t.push(na("above",l));for(let l=1;l<=Number(o);l+=1)t.push(na("below",l));if(e.hasRoof&&t.push(na("roof",ct.roofLevel)),!t.length)return{ok:!1,field:"above",error:"请至少设置一个地上、地下或屋顶楼层。"}}else{const n=e.selectedFloors.normalize("NFKC").trim().toUpperCase();if(!n)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"};if(n.length>4096)return{ok:!1,field:"selectedFloors",error:"楼层输入过长，请缩短后重试。"};const l=n.replace(/\s*[-~～—–至]\s*/g,"-").split(/[\s,，、;；]+/).filter(Boolean);if(l.length>ct.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${ct.total} 个楼层。`};const m=new Set;for(const p of l){const d=p.split("-"),u=cs(d[0]??""),b=d.length===2?cs(d[1]??""):null;if(!u||d.length>2||d.length===2&&(!b||u.kind!==b.kind||u.kind==="roof"))return{ok:!1,field:"selectedFloors",error:`“${p}”不是有效楼层。支持 1F–${ct.above}F、B1–B${ct.below}、RF；范围请使用同类楼层，如 7F-9F。`};const f=[];if(b){const h=Math.min(Math.abs(u.level),Math.abs(b.level)),g=Math.max(Math.abs(u.level),Math.abs(b.level));for(let E=h;E<=g;E+=1)f.push(na(u.kind,E))}else f.push(u);for(const h of f){if(m.has(h.name))return{ok:!1,field:"selectedFloors",error:`楼层 ${h.name} 重复，请删除重复项或重叠范围。`};m.add(h.name),t.push(h)}if(t.length>ct.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${ct.total} 个楼层。`}}if(!t.length)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"}}return t.sort((n,o)=>n.level-o.level),{ok:!0,floors:t,aboveFloors:Math.max(0,...t.filter(n=>n.kind==="above").map(n=>n.level)),belowFloors:Math.max(0,...t.filter(n=>n.kind==="below").map(n=>-n.level)),hasRoof:t.some(n=>n.kind==="roof")}}function xt(e){return e?`<div class="dep-modal-error" role="alert">${a(e)}</div>`:""}function qs(e){if(!e.floorMode)return'<span class="pacom-row-sub">选择管理范围后，预览将创建的楼层。</span>';const t=nn(e);return t.ok?`<span class="dep-field-label">将创建 ${t.floors.length} 个楼层</span>
    <div class="pacom-row-sub" style="overflow-wrap:anywhere; max-height:112px; overflow-y:auto;">${a(t.floors.map(n=>n.name).join("、"))}</div>`:`<span class="pacom-row-sub">${a(t.error)}</span>`}const rs=new WeakSet;function Bo(e){if(!e.matches("[data-create-bld]")||rs.has(e))return;rs.add(e);const t=l=>e.querySelector(`[name="${l}"]`)?.value??"",n=()=>{const l=e.querySelector('[name="bFloorMode"]:checked')?.value,m=l==="whole"||l==="selected"?l:"",p=e.dataset.floorPlanReadonly==="true",d={floorMode:m,above:t("bAbove"),below:t("bBelow"),hasRoof:e.querySelector('[name="bRoof"]')?.checked??!1,selectedFloors:t("bSelectedFloors")};e.querySelectorAll("[data-project-floor-panel]").forEach(g=>{const E=g.dataset.projectFloorPanel===m;g.hidden=!E,g.querySelectorAll("input").forEach(I=>{I.disabled=p||!E,I.required=E&&(I.name==="bAbove"||I.name==="bSelectedFloors"),I.removeAttribute("aria-invalid")})});const u=nn(d);if(!u.ok&&m){const g={floorMode:"bFloorMode",above:"bAbove",below:"bBelow",selectedFloors:"bSelectedFloors"}[u.field];e.querySelector(`[name="${g}"]`)?.setAttribute("aria-invalid","true")}const b=e.querySelector("[data-project-floor-preview]"),f=qs(d);b&&b.innerHTML!==f&&(b.innerHTML=f);const h=e.querySelector("[data-project-floor-submit]");h&&(h.disabled=p||!u.ok)},o=l=>{l.target instanceof HTMLInputElement&&l.target.matches("[data-project-floor-input]")&&n()};e.addEventListener("input",o),e.addEventListener("change",o),n()}function Po(e){const{tree:t,canEdit:n,caps:o}=e,l=[],m=t.projects.find(u=>u.id===e.activeProjectId)??t.projects[0]??null,p=t.buildings.find(u=>u.id===e.activeBuildingId)??(m?t.buildings.find(u=>u.projectId===m.id):null)??null;if(e.showNewProjectModal){const u=e.projFormDraft;l.push(`
      <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新建项目">
        <form class="dep-modal-card" data-create-project="1">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新建项目</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${se("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${xt(e.modalError)}
            <div style="display:flex; align-items:center; gap:14px; padding:10px 12px; border-radius:12px; background:var(--pacom-surface-primary); box-shadow:inset 0 0 0 var(--hw) var(--pacom-border-subtle);">
              ${e.newProjCoverDataUrl?`<img src="${a(e.newProjCoverDataUrl)}" alt="项目封面预览" style="width:76px; height:48px; object-fit:cover; border-radius:8px;" />`:""}
              <div style="flex:1; min-width:0;">
                <div style="font-size:14px; font-weight:450;">项目封面图（选填）</div>
                <div class="pacom-row-sub">支持 JPG / PNG / WebP</div>
              </div>
              <label class="pacom-btn pacom-btn--sm" style="cursor:${!n||!o.spatial?"not-allowed":"pointer"}; opacity:${!n||!o.spatial?"0.45":"1"};">
                <span>${e.newProjCoverDataUrl?"更换":"上传"}</span>
                <input type="file" name="newProjCover" accept="image/*" data-stage-new-proj-cover="1" style="display:none;" ${!n||!o.spatial?"disabled":""} />
              </label>
            </div>
            <div class="dep-param-grid">
              <label class="dep-field"><span class="dep-field-label">项目名称</span><input class="pacom-input" name="pName" placeholder="如：广实3号园" value="${a(u?.name??"")}" required /></label>
              <label class="dep-field"><span class="dep-field-label">所在城市（选填）</span><input class="pacom-input" name="pCity" value="${a(u?.city??"")}" /></label>
              <label class="dep-field" style="grid-column:span 2;"><span class="dep-field-label">详细地址</span><input class="pacom-input" name="pAddr" placeholder="街道与门牌号" value="${a(u?.address??"")}" /></label>
              <label class="dep-field"><span class="dep-field-label">经度 (Lng)</span><input class="pacom-input" name="pLng" type="number" step="0.0001" min="-180" max="180" placeholder="如：113.3824" value="${a(u?.lng??"")}" /></label>
              <label class="dep-field"><span class="dep-field-label">纬度 (Lat)</span><input class="pacom-input" name="pLat" type="number" step="0.0001" min="-90" max="90" placeholder="如：23.0652" value="${a(u?.lat??"")}" /></label>
            </div>
            <span class="pacom-row-sub">经纬度可同时留空稍后补齐，或成对填写合法坐标。</span>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!n||!o.spatial?"disabled":""}>创建项目</button>
            </div>
          </div>
        </form>
      </div>`)}if(e.showEditProjectModal&&m){const u=e.projFormDraft,f=t.buildings.filter(h=>h.projectId===m.id).reduce((h,g)=>h+e.sortedBuildingFloors(g.id).reduce((E,I)=>E+(e.buildingDevicesByFloor.get(I.id)?.length??0),0),0);l.push(`
      <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="编辑项目">
        <form class="dep-modal-card" data-save-project="${a(m.id)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">编辑项目：${a(m.name)}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${se("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${xt(e.modalError)}
            <div style="display:flex; align-items:center; gap:14px; padding:12px; border-radius:12px; background:var(--pacom-surface-primary); box-shadow:inset 0 0 0 var(--hw) var(--pacom-border-subtle);">
              <img src="${a(m.imageUrl??"./media/gzlab.jpg")}" alt="${a(m.name)}" style="width:84px; height:54px; object-fit:cover; border-radius:8px;" />
              <div style="flex:1; min-width:0;">
                <div style="font-size:14px; font-weight:450;">项目封面图</div>
                <div class="pacom-row-sub">用于空间总览的园区俯瞰展示</div>
              </div>
              <label class="pacom-btn pacom-btn--sm" style="cursor:${!n||!o.spatial?"not-allowed":"pointer"}; opacity:${!n||!o.spatial?"0.45":"1"};">
                <span>更换封面</span>
                <input type="file" name="projCoverUpload" accept="image/*" data-upload-proj="${a(m.id)}" style="display:none;" ${!n||!o.spatial?"disabled":""} />
              </label>
            </div>
            <div class="dep-param-grid">
              <label class="dep-field"><span class="dep-field-label">项目名称</span><input class="pacom-input" name="pName" value="${a(u?.name??m.name)}" required ${n?"":"disabled"} /></label>
              <label class="dep-field"><span class="dep-field-label">所在城市</span><input class="pacom-input" name="pCity" value="${a(u?.city??m.city??"")}" ${n?"":"disabled"} /></label>
              <label class="dep-field" style="grid-column:span 2;"><span class="dep-field-label">详细地址</span><input class="pacom-input" name="pAddr" value="${a(u?.address??m.address??"")}" ${n?"":"disabled"} /></label>
              <label class="dep-field"><span class="dep-field-label">经度 (Lng)</span><input class="pacom-input" name="pLng" type="number" step="0.0001" min="-180" max="180" value="${a(u?u.lng:m.location?.lng??"")}" ${n?"":"disabled"} /></label>
              <label class="dep-field"><span class="dep-field-label">纬度 (Lat)</span><input class="pacom-input" name="pLat" type="number" step="0.0001" min="-90" max="90" value="${a(u?u.lat:m.location?.lat??"")}" ${n?"":"disabled"} /></label>
            </div>
          </div>
          <div class="dep-modal-foot">
            <button type="button" class="pacom-btn pacom-btn--danger" data-delete-proj="${a(m.id)}" ${!n||!o.spatial||f>0?`disabled title="${f>0?`包含 ${f} 台运行中设备，请先解绑后再删除`:"当前角色只读"}"`:""}>删除项目</button>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!n||!o.spatial?"disabled":""}>保存更改</button>
            </div>
          </div>
        </form>
      </div>`)}if(e.showNewBuildingModal&&m){const u=e.bldFormDraft,b={floorMode:u?.floorMode??"",above:u?.above??"",below:u?.below??"",hasRoof:u?.hasRoof??!1,selectedFloors:u?.selectedFloors??""},f=n&&o.createBuilding,h=f?"":"disabled",g=f&&b.floorMode==="whole"?"":"disabled",E=f&&b.floorMode==="selected"?"":"disabled";l.push(`
      <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新建楼宇">
        <form class="dep-modal-card" data-create-bld="${a(m.id)}" data-floor-plan-readonly="${!f}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新建楼宇（${a(m.name)}）</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${se("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${xt(e.modalError)}
            <div style="display:flex; align-items:center; gap:14px; padding:10px 12px; border-radius:12px; background:var(--pacom-surface-primary); box-shadow:inset 0 0 0 var(--hw) var(--pacom-border-subtle);">
              ${e.newBldImageDataUrl?`<img src="${a(e.newBldImageDataUrl)}" alt="楼宇外观预览" style="width:68px; height:48px; object-fit:contain; border-radius:8px; background:#ffffff;" />`:""}
              <div style="flex:1; min-width:0;">
                <div style="font-size:14px; font-weight:450;">楼宇外观 / 白模图（选填）</div>
                <div class="pacom-row-sub">支持透明 PNG / WebP / JPG</div>
              </div>
              <label class="pacom-btn pacom-btn--sm" style="cursor:${f?"pointer":"not-allowed"}; opacity:${f?"1":"0.45"};">
                <span>${e.newBldImageDataUrl?"更换":"上传"}</span>
                <input type="file" name="newBldImg" accept="image/*" data-stage-new-bld-img="1" style="display:none;" ${h} />
              </label>
            </div>
            <div class="dep-param-grid">
              <label class="dep-field"><span class="dep-field-label">楼宇名称</span><input class="pacom-input" name="bName" placeholder="如：G栋" value="${a(u?.name??"")}" required ${h} /></label>
              <label class="dep-field"><span class="dep-field-label">总建筑面积（m²，选填）</span><input class="pacom-input" name="bArea" type="number" min="0.1" step="0.1" placeholder="填写实际建筑面积" value="${a(u?.area??"")}" ${h} /></label>
            </div>
            <fieldset style="border:0; margin:0; padding:0; min-width:0;">
              <legend class="dep-field-label" style="padding:0; margin-bottom:10px;">管理范围</legend>
              <div style="display:flex; align-items:center; gap:24px; flex-wrap:wrap; font-size:14px;">
                <label style="display:inline-flex; align-items:center; gap:8px; cursor:pointer;"><input type="radio" name="bFloorMode" value="whole" data-project-floor-input="1" ${b.floorMode==="whole"?"checked":""} required ${h} />整栋</label>
                <label style="display:inline-flex; align-items:center; gap:8px; cursor:pointer;"><input type="radio" name="bFloorMode" value="selected" data-project-floor-input="1" ${b.floorMode==="selected"?"checked":""} required ${h} />指定楼层</label>
              </div>
            </fieldset>
            <div data-project-floor-panel="whole" ${b.floorMode==="whole"?"":"hidden"}>
              <div class="dep-param-grid">
                <label class="dep-field"><span class="dep-field-label">地上层数</span><input class="pacom-input" name="bAbove" type="number" min="0" max="${ct.above}" step="1" placeholder="填写实际层数" value="${a(b.above)}" data-project-floor-input="1" aria-describedby="new-building-floor-preview" ${b.floorMode==="whole"?"required":""} ${g} /></label>
                <label class="dep-field"><span class="dep-field-label">地下层数（选填）</span><input class="pacom-input" name="bBelow" type="number" min="0" max="${ct.below}" step="1" placeholder="留空表示无地下楼层" value="${a(b.below)}" data-project-floor-input="1" aria-describedby="new-building-floor-preview" ${g} /></label>
              </div>
              <label style="display:inline-flex; align-items:center; gap:8px; margin-top:12px; font-size:14px; cursor:pointer;"><input type="checkbox" name="bRoof" data-project-floor-input="1" ${b.hasRoof?"checked":""} ${g} />包含屋顶层（RF）</label>
            </div>
            <div data-project-floor-panel="selected" ${b.floorMode==="selected"?"":"hidden"}>
              <label class="dep-field"><span class="dep-field-label">管理楼层</span><input class="pacom-input" name="bSelectedFloors" value="${a(b.selectedFloors)}" placeholder="如：7F、9F 或 B1、7F-9F、RF" maxlength="4096" data-project-floor-input="1" aria-describedby="new-building-floor-format new-building-floor-preview" ${b.floorMode==="selected"?"required":""} ${E} /></label>
              <span id="new-building-floor-format" class="pacom-row-sub">可只填一层；多个楼层用顿号或逗号分隔，连续楼层可写为 7F-9F。</span>
            </div>
            <div id="new-building-floor-preview" data-project-floor-preview="1" role="status" aria-live="polite" aria-atomic="true" style="display:grid; gap:4px;">${qs(b)}</div>
            <label class="dep-field"><span class="dep-field-label">地上标准层面积（m²，选填）</span><input class="pacom-input" name="bStdFloorArea" type="number" min="0.1" step="0.1" placeholder="仅预填本次创建的地上楼层" value="${a(u?.stdFloorArea??"")}" ${h} /></label>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" data-project-floor-submit="1" ${!f||!nn(b).ok?"disabled":""}>创建楼宇</button>
            </div>
          </div>
        </form>
      </div>`)}const d=e.editingBuildingId?t.buildings.find(u=>u.id===e.editingBuildingId)??null:null;if(d){const u=e.sortedBuildingFloors(d.id),b=d.managedFloorMode==="selected",f=u.reduce((g,E)=>g+(e.buildingDevicesByFloor.get(E.id)?.length??0),0),h=tn(d,u);l.push(`
      <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="编辑楼宇">
        <form class="dep-modal-card" data-save-building="${a(d.id)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">编辑楼宇：${a(d.name)}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${se("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${xt(e.modalError)}
            <div style="display:flex; align-items:center; gap:14px; padding:12px; border-radius:12px; background:var(--pacom-surface-primary); box-shadow:inset 0 0 0 var(--hw) var(--pacom-border-subtle);">
              <img src="${a(d.imageUrl??"./media/building-e.webp")}" alt="${a(d.name)}" style="width:72px; height:54px; object-fit:contain; border-radius:8px; background:#ffffff;" />
              <div style="flex:1; min-width:0;">
                <div style="font-size:14px; font-weight:450;">楼宇外观 / 白模图</div>
                <div class="pacom-row-sub">支持透明 PNG / WebP / JPG</div>
              </div>
              <label class="pacom-btn pacom-btn--sm" style="cursor:${!n||!o.spatial?"not-allowed":"pointer"}; opacity:${!n||!o.spatial?"0.45":"1"};">
                <span>替换图片</span>
                <input type="file" name="bldImgUpload" accept="image/*" data-upload-bld="${a(d.id)}" style="display:none;" ${!n||!o.spatial?"disabled":""} />
              </label>
            </div>
            <div class="dep-param-grid">
              <label class="dep-field"><span class="dep-field-label">楼宇名称</span><input class="pacom-input" name="bName" value="${a(d.name)}" required ${n?"":"disabled"} /></label>
              <label class="dep-field"><span class="dep-field-label">总建筑面积 (m²)</span><input class="pacom-input" name="bArea" type="number" step="0.1" value="${a(d.areaSqm??"")}" placeholder="选填" ${n?"":"disabled"} /></label>
              ${b?"":`
                <label class="dep-field"><span class="dep-field-label">规划地上层数</span><input class="pacom-input" name="bAbove" type="number" min="0" max="${ct.above}" value="${d.aboveFloors}" ${n?"":"disabled"} /></label>
                <label class="dep-field"><span class="dep-field-label">规划地下层数</span><input class="pacom-input" name="bBelow" type="number" min="0" max="${ct.below}" value="${d.belowFloors}" ${n?"":"disabled"} /></label>
              `}
            </div>
            <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap;">
              ${b?'<span class="pacom-row-sub">指定楼层由本栋楼层清单维护。</span>':`<label style="display:inline-flex; align-items:center; gap:8px; font-size:14px; cursor:pointer;"><input type="checkbox" name="bRoof" ${d.hasRoof?"checked":""} ${n?"":"disabled"} />含屋面层 (RF)</label>`}
              ${h.length>0?`<button type="button" class="pacom-btn pacom-btn--sm" data-fill-missing-floors="${a(d.id)}" ${!n||!o.spatial?"disabled":""}>一键补齐缺失 ${h.length} 层</button>`:`<span class="pacom-row-sub">已建 ${u.length} 个楼层</span>`}
            </div>
          </div>
          <div class="dep-modal-foot">
            <button type="button" class="pacom-btn pacom-btn--danger" data-delete-building="${a(d.id)}" ${!n||!o.spatial||f>0?`disabled title="${f>0?"包含运行中设备，请先解绑后再删除":"当前角色只读"}"`:""}>删除楼宇</button>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!n||!o.spatial?"disabled":""}>保存更改</button>
            </div>
          </div>
        </form>
      </div>`)}if(e.showNewFloorModal&&p){const u=e.floorFormDraft;l.push(`
      <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新增楼层">
        <form class="dep-modal-card dep-modal-card--sm" data-create-floor="${a(p.id)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新增楼层（${a(p.name)}）</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${se("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${xt(e.modalError)}
            <div class="dep-param-grid">
              <label class="dep-field"><span class="dep-field-label">楼层名称</span><input class="pacom-input" name="fName" placeholder="如：23F / B1 / RF" value="${a(u?.name??"")}" required /></label>
              <label class="dep-field"><span class="dep-field-label">建筑面积 (m²)</span><input class="pacom-input" name="fArea" type="number" step="0.1" placeholder="选填" value="${a(u?.area??"")}" /></label>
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
      </div>`)}if(e.showBatchModal&&p){const u=e.sortedBuildingFloors(p.id),{counts:b,duplicates:f,missing:h,ready:g}=Is(e.pendingBatchUploads,u),E=b.size,I=f.size>0,T=Array.from(b.keys()).filter(y=>!!u.find(c=>c.id===y)?.plan).length;l.push(`
      <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="批量导入平面底图">
        <div class="dep-modal-card dep-modal-card--wide">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">批量导入楼层图</h3><span class="pacom-row-sub">${a(e.tree.projects.find(y=>y.id===p.projectId)?.name??"")} / ${a(p.name)}</span>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${se("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${xt(e.modalError)}
            <div class="dep-upload-drop" data-batch-dropzone="${a(p.id)}" style="padding:22px; flex-direction:column; align-items:center; text-align:center; gap:8px; ${e.batchDropActive?"border-color:var(--pacom-accent-solid); background:var(--pacom-accent-soft);":""}">
              <strong style="font-size:14px; font-weight:450;">拖拽多张平面图到此区域，或点击选择文件</strong>
              <span class="pacom-row-sub">自动识别 01F、02F平面、首层、屋面、RF、地下室B1 等中英文文件名，支持手动调整目标楼层</span>
              <label class="pacom-btn" style="cursor:${!n||!o.spatial?"not-allowed":"pointer"}; margin-top:4px; opacity:${!n||!o.spatial?"0.45":"1"};">
                <span>选择多张图片</span>
                <input type="file" name="batchFloorPlans" accept="image/*" multiple data-batch-upload-floors="${a(p.id)}" class="dep-file-input" aria-label="选择多张楼层图" ${e.batchBusy||!n||!o.spatial?"disabled":""} />
              </label>
            </div>
            ${I?`<div class="pacom-banner pacom-banner--critical" style="padding:10px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">检测到 ${f.size} 个目标楼层被多张文件重复匹配</span>
                       <span class="pacom-banner-sub">每个楼层仅允许导入 1 张底图，请移除重复项或指定其他楼层后再导入。</span>
                     </div>
                   </div>`:T>0?`<div class="pacom-banner" style="padding:10px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">其中 ${T} 个目标楼层已有底图，导入后将升级底图版本</span>
                         <span class="pacom-banner-sub">已关联设备的楼层将保留硬件绑定并标记「换图待核对」。</span>
                       </div>
                     </div>`:""}
            ${e.pendingBatchUploads.length>0?`<div style="display:flex; flex-direction:column; gap:8px;">
                    <div class="pacom-row-sub" role="status">已匹配 ${E} 层 · 待选 ${h} 张 · 重复 ${f.size} 层</div>
                    <div style="display:grid; grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:8px;">
                      ${e.pendingBatchUploads.map(y=>{const c=!!(y.matchedFloorId&&f.has(y.matchedFloorId)),_=y.matchedFloorId?!!u.find(k=>k.id===y.matchedFloorId)?.plan:!1;return`
                          <div class="pacom-receipt-item" style="padding:8px 10px; gap:8px; ${c?"box-shadow:inset 0 0 0 1px var(--pacom-status-critical);":""}">
                            <div style="min-width:0; flex:1;">
                              <div style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:14px;" title="${a(y.file.name)}">${a(y.file.name)}</div>
                              ${c?'<span class="pacom-row-sub" style="color:var(--pacom-status-critical);">目标层重复，请改选或移除</span>':_?'<span class="pacom-row-sub">将覆盖已有底图</span>':y.matchedFloorId?"新底图":"待选目标楼层"}
                            </div>
                            <select class="pacom-select" name="overrideFloor_${a(y.id)}" style="width:104px; flex:none;" ${e.batchBusy?"disabled":""} data-batch-override-floor="${a(y.id)}" aria-label="指定目标楼层">
                              <option value="">未分配</option>
                              ${u.map(k=>`<option value="${a(k.id)}" ${y.matchedFloorId===k.id?"selected":""}>${a(k.name)}</option>`).join("")}
                            </select>
                            <button type="button" class="pacom-btn pacom-btn--ghost" data-remove-batch-file="${a(y.id)}" ${e.batchBusy?"disabled":""}>移除</button>
                            ${y.error?`<span role="alert">${a(y.error)}</span>`:""}
                          </div>`}).join("")}
                    </div>
                  </div>`:""}
          </div>
          <div class="dep-modal-foot">
            <span aria-live="polite">${e.batchBusy?"正在导入…":e.batchCompleted.map(a).join("、")}</span><button type="button" class="pacom-btn pacom-btn--ghost" data-cancel-batch-upload="1" ${e.batchBusy||e.pendingBatchUploads.length===0?"disabled":""}>清空已选</button>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn" data-close-modals="1">取消</button>
              <button type="button" class="pacom-btn pacom-btn--primary" data-confirm-batch-upload="1" ${!g||e.batchBusy||!n||!o.spatial?"disabled":""}>确认导入（${E} 层）</button>
            </div>
          </div>
        </div>
      </div>`)}if(e.copyZoneSourceFloorId&&p){const u=t.floors.find(f=>f.id===e.copyZoneSourceFloorId),b=e.sortedBuildingFloors(p.id).filter(f=>f.id!==e.copyZoneSourceFloorId);u&&b.length>0&&l.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="复用功能区至其他楼层">
          <div class="dep-modal-card">
            <div class="dep-modal-head">
              <h3 class="dep-modal-title">复用 ${a(u.name)} 功能区至其他楼层</h3>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${se("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${xt(e.modalError)}
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                <span class="pacom-row-sub">复用名称和类型，目标层需单独绘制轮廓。已选 ${e.copyTargetFloorIds.size} 层。</span>
                <div style="display:flex; gap:6px;">
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="empty">空白地上层</button>
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="above">全部地上层</button>
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="clear">清空</button>
                </div>
              </div>
              <div style="display:flex; flex-wrap:wrap; gap:8px;">
                ${b.map(f=>{const h=e.copyTargetFloorIds.has(f.id),g=t.zones.filter(E=>E.floorId===f.id).length;return`
                      <label class="pacom-btn pacom-btn--sm" style="cursor:pointer; ${h?"box-shadow:0 0 0 1.5px var(--pacom-accent-solid);":""}">
                        <input type="checkbox" name="copyFloor_${a(f.id)}" data-copy-target-floor="${a(f.id)}" ${h?"checked":""} style="margin:0;" />
                        <span>${a(f.name)}${g>0?` (${g}区)`:""}</span>
                      </label>`}).join("")}
              </div>
            </div>
            <div class="dep-modal-foot">
              <span></span>
              <div style="display:flex; gap:8px;">
                <button type="button" class="pacom-btn" data-close-modals="1">取消</button>
                <button type="button" class="pacom-btn pacom-btn--primary" data-confirm-copy-zones="${a(u.id)}" ${e.copyTargetFloorIds.size===0||!n||!o.spatial?"disabled":""}>确认复制（${e.copyTargetFloorIds.size} 层）</button>
              </div>
            </div>
          </div>
        </div>`)}if(e.showNewDevModal){const u=t.zones.filter(b=>b.floorId===e.activeFloorId);l.push(`
      <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新增设备">
        <form class="dep-modal-card" data-create-dev="1">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新增设备</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${se("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${xt(e.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">设备名称</span>
              <input class="pacom-input" name="devName" placeholder="如：703 会议室三控面板" required />
            </label>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">设备类型</span>
                <select class="pacom-select" name="devPreset">${Fn.map(b=>`<option value="${b.key}">${b.label}</option>`).join("")}</select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">所属功能区</span>
                <select class="pacom-select" name="devZone">
                  <option value="">暂不分配</option>
                  ${u.map(b=>`<option value="${a(b.id)}">${a(b.name)}</option>`).join("")}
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
      </div>`)}if(e.groupModal){const u=e.groupModal.mode==="edit"&&e.groupModal.groupId?e.groups.find(c=>c.id===e.groupModal.groupId)??null:null,b=e.groupModal.track,f=Cn[b],h=f.includes(e.groupModal.draftType)?e.groupModal.draftType:f[0],g=new Set(e.groupModal.draftMemberIds),E=b==="mesh_auto"?e.floorDevices.filter(c=>c.category==="gateway"):[],I=new Set(E.map(c=>c.id));b==="mesh_auto"&&I.forEach(c=>g.add(c));const T=b==="mesh_auto"?e.floorDevices.filter(c=>qt(c)&&c.category!=="gateway"):e.floorDevices,y=b==="mesh_auto"&&h.includes("灯")&&!T.some(c=>c.category==="lighting"&&g.has(c.id));l.push(`
      <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${u?"编辑设备分组":"新建设备分组"}">
        <form class="dep-modal-card" data-save-group="${a(u?.id??"")}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${u?"编辑设备分组":"新建设备分组"}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${se("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${xt(e.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">分组名称</span>
              <input class="pacom-input" name="gName" data-group-draft-name="1" placeholder="如：7F 西侧办公区联动组" value="${a(e.groupModal.draftName)}" required />
            </label>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">运行模式</span>
                <select class="pacom-select" name="gTrack" data-group-modal-track="1">
                  <option value="mesh_auto" ${b==="mesh_auto"?"selected":""}>端侧 Mesh 自治组</option>
                  <option value="cloud_biz" ${b==="cloud_biz"?"selected":""}>云端业务分组</option>
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">分组类别</span>
                <select class="pacom-select" name="gType" data-group-draft-type="1">
                  ${f.map(c=>`<option value="${c}" ${h===c?"selected":""}>${c}</option>`).join("")}
                </select>
              </label>
            </div>
            ${b==="mesh_auto"?`<div class="pacom-receipt-item" style="padding:8px 12px;">
                     <span style="font-size:13px;">
                       <strong>基础设施网关</strong>
                       <span class="pacom-row-sub"> ｜ ${E.length>0?a(E.map(c=>c.name).join("、")):"本层暂未登记边缘网关"}</span>
                     </span>
                     <span class="pacom-badge pacom-badge--accent">自动同步</span>
                     ${E.map(c=>`<input type="hidden" name="gMemberIds" value="${a(c.id)}" />`).join("")}
                   </div>`:""}
            ${y?`<div class="pacom-banner" style="padding:9px 12px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title" style="font-size:13px;">当前未勾选照明执行设备（驱动器 / 开关面板）</span>
                       <span class="pacom-banner-sub">灯光联动组至少需勾选 1 台照明执行端才可创建；可点击下方「一键勾选本层照明与传感」。</span>
                     </div>
                   </div>`:""}
            <div class="dep-field">
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                <span class="dep-field-label">
                  <span>选择末端成员（可选 ${T.length} 台）</span>
                  ${Zt("分组成员规则","端侧蓝牙 Mesh 自治组会自动将边缘网关纳入同步基础设施，此处只需勾选末端传感与执行设备；云端业务分组可自由混选本层所有设备。")}
                </span>
                ${b==="mesh_auto"&&T.some(c=>c.category==="lighting"||c.category==="sensor")?'<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-group-select-ls="1">一键勾选本层照明与传感</button>':""}
              </div>
              <div class="dep-check-list">
                ${T.length===0?'<div class="pacom-row-sub" style="padding:12px; text-align:center;">本层暂无可选末端设备，请先在「设备标记」或「设备列表」中新增设备。</div>':T.map(c=>{const _=g.has(c.id);return`
                            <label class="dep-check-item">
                              <span style="display:inline-flex; align-items:center; gap:8px; min-width:0;">
                                <input type="checkbox" name="gMemberIds" data-group-draft-member="1" value="${a(c.id)}" ${_?"checked":""} />
                                <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${a(c.name)}</span>
                              </span>
                              <span class="pacom-badge pacom-badge--neutral">${ka[c.category]}</span>
                            </label>`}).join("")}
              </div>
            </div>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!n||!o.deviceGroups?"disabled":""}>${u?"保存分组":"创建分组"}</button>
            </div>
          </div>
        </form>
      </div>`)}if(e.connModal){const u=e.connModal.mode==="edit"&&e.connModal.connectionId?e.connections.find(y=>y.id===e.connModal.connectionId)??null:null,b=e.connFormDraft,f=m?t.buildings.filter(y=>y.projectId===m.id):[],h=e.connModal.fromProjectLevel!==!1,g=b?b.buildingId:u?u.buildingId:h?"":e.activeBuildingId??"",E=g?e.sortedBuildingFloors(g):[],I=b?b.floorId:u?u.floorId:h?"":e.activeFloorId??"",T=b?.protocol??u?.protocol??"bacnet_ip";l.push(`
      <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${u?"编辑接入通道":"新增接入通道"}">
        <form class="dep-modal-card" data-save-conn="${a(u?.id??"")}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${u?"编辑接入通道":"新增子系统接入通道"}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${se("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${xt(e.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">通道名称</span>
              <input class="pacom-input" name="cName" placeholder="如：E栋 8F 中央空调网关" value="${a(b?.name??u?.name??"")}" required />
            </label>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">服务楼宇</span>
                <select class="pacom-select" name="cBuilding" data-conn-bld-select="1">
                  <option value="">全项目通用</option>
                  ${f.map(y=>`<option value="${a(y.id)}" ${g===y.id?"selected":""}>${a(y.name)}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">服务楼层</span>
                <select class="pacom-select" name="cFloor" ${g?"":"disabled"}>
                  <option value="">${g?"整栋 / 不限楼层":"全项目不限楼层"}</option>
                  ${E.map(y=>`<option value="${a(y.id)}" ${I===y.id?"selected":""}>${a(y.name)}</option>`).join("")}
                </select>
              </label>
            </div>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">协议类型</span>
                <select class="pacom-select" name="cProto">
                  ${[["bacnet_ip","空调 / BACnet IP"],["modbus_tcp","电表 / Modbus TCP"],["modbus_rtu","RS485 / Modbus RTU"],["dali","照明 / DALI-2"],["mqtt","空气质量 / MQTT"],["knx","楼宇总线 / KNX"]].map(([y,c])=>`<option value="${y}" ${T===y?"selected":""}>${c}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">网关端点</span>
                <input class="pacom-input" name="cEndpoint" placeholder="如：10.7.8.20:47808" value="${a(b?.endpoint??u?.endpoint??"")}" required />
              </label>
            </div>
            <span class="pacom-row-sub">提交时将自动检测同项目局域网端点冲突并按已绑定同协议设备统计采集点位。</span>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!n||!o.manageConnections?"disabled":""}>${u?"保存通道":"校验并接入"}</button>
            </div>
          </div>
        </form>
      </div>`)}if(e.showFreezeModal){const u=t.floors.find(_=>_.id===e.freezeTargetFloorId&&e.session.scope.allowedFloorIds.includes(_.id)),b=u?[u]:[],f=u?.id??"",h=t.floors.find(_=>_.id===f),g=f?Ht(e,f):null,E=f&&!g?.deferred?en(e,f):null,I=!g||g.deviceCount===0,T=!!g?.deferred,y=!!E,c=!!g?.readyForFormalFreeze&&!y;l.push(`
      <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="交付冻结与阶段留档">
        <form class="dep-modal-card" data-confirm-freeze="${a(f)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${c?"正式交付冻结":"交付冻结与阶段留档"}</span>
              ${Zt("正式冻结与阶段留档区别","仅当底图、点位标记、绑定复核、在线入网、边缘同步及最新全层自检（FTT）全部通过时，才允许生成「正式冻结」基线；参数或配置变更后必须重新同步并重测；存在待补项时仅支持保存「阶段留档（草稿）」。")}
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${se("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${xt(e.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">目标楼层（${a(p?.name??"当前楼宇")}）</span>
              <select class="pacom-select" name="freezeFloorId" data-freeze-floor-select="1">
                ${b.map(_=>{const k=e.buildingDevicesByFloor.get(_.id)?.length??0,R=Ht(e,_.id),L=R.deferred?null:en(e,_.id),le=R.deferred?"本期不纳入":L?.status==="delivered"?`${k} 台 ｜ 已交付 ${L.batch.versionTag}`:L?.status==="frozen"?`${k} 台 ｜ 待签收 ${L.batch.versionTag}`:k===0?"无设备":R.readyForFormalFreeze?`${k} 台 ｜ 可正式冻结`:`${k} 台 ｜ 待补项`;return`<option value="${a(_.id)}" ${_.id===f?"selected":""}>${a(_.name)}（${le}）</option>`}).join("")}
              </select>
            </label>
            ${T?`<div class="pacom-banner" style="padding:12px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">${a(h?.name??"")} 当前标为「本期不纳入」</span>
                       <span class="pacom-banner-sub">暂缓楼层不参与本期交付冻结；如需纳入验收，请先在门控矩阵点击「恢复纳入」。</span>
                     </div>
                   </div>`:I?`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">本层尚无已登记设备（0 / 0）</span>
                         <span class="pacom-banner-sub">禁止为空楼层生成阶段留档或正式冻结快照，请先在「设备标记」添加并配置设备。</span>
                       </div>
                     </div>`:y&&E?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                         <div class="pacom-banner-text">
                           <span class="pacom-banner-title">${E.status==="delivered"?`当前基线已完成签收交付（${a(E.batch.versionTag)}）`:`当前基线已正式冻结待签收（${a(E.batch.versionTag)}）`}</span>
                           <span class="pacom-banner-sub">${E.status==="delivered"?"当前配置与图纸点位无新增变更，无需重复冻结；可直接点击下方「查看交付」追溯签收凭证。":"当前配置与图纸点位无新增变更，无需重复冻结；可直接点击下方「去签收」完成接收方签收。"}</span>
                         </div>
                       </div>`:c?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">${a(h?.name??"")} 已满足全部正式交付冻结门槛</span>
                             <span class="pacom-banner-sub">${g.deviceCount} 台设备均已完成底图标记、硬件绑定与物理复核、在线入网、最新边缘同步及全层自检。</span>
                           </div>
                         </div>`:`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">尚未满足正式冻结门槛（不可正式冻结）</span>
                             <span class="pacom-banner-sub">阻止项：${a(g.blockers.join(" ｜ "))}。可先保存为「阶段留档」记录当前施工进度。</span>
                           </div>
                         </div>`}
            ${I||T||y?"":`<label class="dep-field">
                     <span class="dep-field-label">基线 / 留档备注</span>
                     <input class="pacom-input" name="freezeNote" placeholder="如：首期调试验收基线冻结" value="${c?"全层自检通过，正式交付冻结":"阶段性施工留档（待补齐剩余门控项后正式冻结）"}" />
                   </label>`}
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn" data-close-modals="1">取消</button>
              ${y&&E?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-snapshot="${a(E.batch.id)}">${E.status==="delivered"?"查看交付":n?"去签收":"查看快照"}</button>`:`
                    ${!I&&!T&&!c&&o.stageSnapshot?`<button type="button" class="pacom-btn pacom-btn--primary" data-submit-stage-snapshot="${a(f)}" ${n?"":"disabled"}>保存阶段留档</button>`:""}
                    <button type="submit" class="pacom-btn ${c?"pacom-btn--primary":""}" ${!n||!c?'disabled title="需满足全部交付门控与最新自检后才可正式冻结"':""}>正式交付冻结</button>`}
            </div>
          </div>
        </form>
      </div>`)}if(e.snapshotDetailModal){const{batch:u,meta:b}=e.snapshotDetailModal,f=oa(e,u,b),h=b.snapshotSource==="legacy_missing";l.push(`
      <div class="dep-evidence-dock" role="complementary" aria-label="交付基线快照与签收"><div class="dep-evidence-card">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${a(u.versionTag)}</span>
              <span class="pacom-badge ${f.badgeCls}">${f.badgeLabel}</span>
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${se("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${xt(e.modalError)}
            <p class="pacom-row-sub">${a(f.actionLabel)} · ${a(f.validityLabel)}</p><p class="pacom-row-sub">签收账号 ${a(b.signedOffAccountName??"尚无授权账号回执")}</p>
            <div class="dep-snapshot-grid">
              <div class="dep-snapshot-kv"><span>所属楼层</span><strong>${a(b.floorName)}</strong></div>
              <div class="dep-snapshot-kv"><span>底图版本</span><strong>${b.planVersion>0?`v${b.planVersion}`:"无底图"}</strong></div>
              <div class="dep-snapshot-kv"><span>边缘基线</span><strong>${b.edgeSyncVersion?`v${b.edgeSyncVersion}`:"未记录"}</strong></div>
              <div class="dep-snapshot-kv"><span>核验设备</span><strong>${u.verifiedCount} / ${u.deviceCount} 台</strong></div>
            </div>
            <div class="pacom-row-sub">
              冻结人：${a(u.frozenBy)} ｜ 时间：${a(u.frozenAt.replace("T"," ").slice(0,19))}${b.fttPassedAt?` ｜ 自检凭证：${a(b.fttPassedAt.replace("T"," ").slice(0,19))}`:""}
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
                          ${b.devices.length===0?'<tr><td colspan="5" style="text-align:center; padding:16px;" class="pacom-row-sub">无设备快照明细</td></tr>':b.devices.map(g=>{const E=Ia(g.connectivity,g.bound),I=g.placed&&g.planX!==void 0&&g.planY!==void 0?`${Math.round(g.planX*100)}% / ${Math.round(g.planY*100)}%`:g.placed?"已标记":"未标记";return`
                                      <tr>
                                        <td>
                                          <strong>${a(g.name)}</strong>
                                          <div class="pacom-row-sub">${a(g.zoneLabel)}</div>
                                        </td>
                                        <td style="white-space:nowrap;"><span class="pacom-row-sub">${I}</span></td>
                                        <td>
                                          <div style="font-size:13px;">${g.bound?`${a((g.protocol??"").toUpperCase())} ${a(g.address??"")}`:"未绑定"}</div>
                                          <div class="pacom-row-sub">${a(g.gatewayName??"—")}${g.portOrChannel?` ｜ ${a(g.portOrChannel)}`:""}</div>
                                        </td>
                                        <td><span class="pacom-row-sub">${a(g.paramsSummary??"未记录参数")}</span><div>${g.diagnostic?`${g.diagnostic.mode==="demo"?"演示回读":"现场回读"} · ${a(g.diagnostic.recordedAt)} · ${a(g.diagnostic.requestId)}`:"无逐设备回执记录"}</div></td>
                                        <td style="white-space:nowrap;">
                                          <span class="pacom-badge ${g.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${g.physicalInstalled?"已复核":"待复核"}</span>
                                          <span class="pacom-badge ${E.cls}" style="margin-left:4px;">${E.label}</span>
                                        </td>
                                      </tr>`}).join("")}
                        </tbody>
                      </table>
                    </div>
                  </div>`}
            ${u.status==="delivered"?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">已完成正式签收交付（签收人：${a(b.signedOffBy??"未记录")}）</span>
                       <span class="pacom-banner-sub">${b.signedOffAt?`签收时间：${a(b.signedOffAt.replace("T"," ").slice(0,19))} ｜ `:""}${a(b.signOffNote??"验收通过，正式移交运维")}</span>
                     </div>
                   </div>`:f.superseded?`<div class="pacom-banner" style="padding:12px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">该冻结基线已过期，禁止签收旧版本</span>
                         <span class="pacom-banner-sub">现场设备配置、图纸、功能区、回路灯点或设备坐标已发生后续变更；请完成最新版本的核验与正式冻结后再执行签收。本历史快照仍可供查阅与导出。</span>
                       </div>
                     </div>`:f.missingEvidence?h?`<div class="pacom-row-sub">当前记录核验进度 ${u.verifiedCount}/${u.deviceCount} 且缺少冻结时刻完整逐设备证据，禁止直接签收或退回；请补齐现场核验与全层自检后重新冻结新版。</div>`:`<div class="pacom-banner" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">缺少原始逐设备证据或核验不完整，禁止直接签收</span>
                             <span class="pacom-banner-sub">当前记录核验进度 ${u.verifiedCount}/${u.deviceCount}，仅支持只读查阅与导出；请完成现场复核与全层自检后重新冻结新版。</span>
                           </div>
                         </div>`:f.canSignOff&&o.signOffDelivery?`<div style="display:flex; flex-direction:column; gap:10px;">
                           <form data-sign-off-delivery="${a(u.id)}" style="display:flex; flex-direction:column; gap:10px; padding:12px 14px; border-radius:12px; background:var(--pacom-surface-primary); box-shadow:inset 0 0 0 var(--hw) var(--pacom-border-subtle);">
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
                           ${e.snapshotRejectOpen&&o.rejectDelivery&&n?`<form data-confirm-reject-delivery="${a(u.id)}" style="display:flex; flex-direction:column; gap:10px; padding:12px 14px; border-radius:12px; background:var(--pacom-status-critical-soft); box-shadow:inset 0 0 0 var(--hw) rgba(217, 45, 32, 0.25);">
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
                         </div>`:f.isRejected?`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                             <div class="pacom-banner-text">
                               <span class="pacom-banner-title">已退回整改${b.rejectedBy?`（退回人：${a(b.rejectedBy)}）`:""}</span>
                               <span class="pacom-banner-sub">${b.rejectedAt?`时间：${a(b.rejectedAt.replace("T"," ").slice(0,19))} ｜ `:""}原因：${a(b.rejectReason??u.note??"需现场整改后重新冻结")}</span>
                             </div>
                           </div>`:'<span class="pacom-row-sub">阶段留档仅用于施工过程记录，需满足全部门控并正式冻结后才可签收交付。</span>'}
          </div>
          <div class="dep-modal-foot">
            <button type="button" class="pacom-btn" data-export-snapshot="${a(u.id)}">导出单批快照 CSV</button>
            <button type="button" class="pacom-btn" data-close-modals="1">关闭</button>
          </div>
        </div>
      </div>`)}if(e.planSwapReviewFloorId){const u=t.floors.find(E=>E.id===e.planSwapReviewFloorId),b=e.planChangeAlerts[e.planSwapReviewFloorId],h=(e.planSwapReviewFloorId===e.activeFloorId?e.floorDevices:e.buildingDevicesByFloor.get(e.planSwapReviewFloorId)??[]).filter(E=>!!E.planPoint),g=e.lightMarkers.filter(E=>E.floorId===e.planSwapReviewFloorId);if(u&&b){const E=Gt(u),I=n&&e.session.scope.allowedFloorIds.includes(u.id)&&!e.session.scope.allowedZoneIds?.length,T=E?"先回到该层配置，复核管理边界后再确认点位。":I?"":"确认全层点位需要该楼层的完整部署权限。",y=[...h.map(c=>({name:c.name,point:c.planPoint})),...g.map(c=>({name:c.label,point:c}))];l.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="换图影响核对清单">
          <div class="dep-modal-card">
            <div class="dep-modal-head">
              <h3 class="dep-modal-title">换图影响核对（${a(u.name)} ｜ v${b.previousVersion} → v${b.currentVersion}）</h3>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${se("x",16)}</button>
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
                ${y.length?y.map(({name:c,point:_})=>`<div class="dep-check-item">
                  <span>${a(c)}</span>
                  <span class="pacom-row-sub">${Math.round(_.x*100)}%, ${Math.round(_.y*100)}%</span>
                </div>`).join(""):'<div class="pacom-row-sub">本层尚无已标记的设备或灯点。</div>'}
              </div>
              ${T?`<p class="pacom-row-sub">${a(T)}</p>`:""}
            </div>
            <div class="dep-modal-foot">
              <button type="button" class="pacom-btn" data-close-modals="1">返回画布拖拽微调</button>
              <button type="button" class="pacom-btn pacom-btn--primary" data-clear-plan-alert="${a(u.id)}" ${T?"disabled":""}>确认点位核对无误</button>
            </div>
          </div>
        </div>`)}}if(e.confirmDialog){const u=e.confirmDialog;l.push(`
      <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${a(u.title)}">
        <div class="dep-modal-card dep-modal-card--sm">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${a(u.title)}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${se("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            <p style="margin:0; font-size:14px; line-height:22px; color:var(--pacom-text-body);">${a(u.body)}</p>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn" data-close-modals="1">取消</button>
              <button type="button" class="pacom-btn ${u.danger?"pacom-btn--danger":"pacom-btn--primary"}" data-confirm-dialog-ok="1">${a(u.confirmLabel)}</button>
            </div>
          </div>
        </div>
      </div>`)}return e.lightboxPlan&&l.push(`
      <div class="dep-lightbox-scrim" data-lightbox-scrim="1" role="dialog" aria-modal="true" aria-label="${a(e.lightboxPlan.title)}">
        <div class="dep-lightbox-card">
          <div class="dep-lightbox-head">
            <strong style="font-size:16px; font-weight:500;">${a(e.lightboxPlan.title)}</strong>
            <button type="button" class="pacom-drawer-close" data-close-lightbox="1" aria-label="关闭预览">${se("x",16)}</button>
          </div>
          <div class="dep-lightbox-body">
            <img src="${a(e.lightboxPlan.imageUrl)}" alt="${a(e.lightboxPlan.title)}" />
          </div>
        </div>
      </div>`),l.join("")}function To(){let e=null,t=null;function n(){e&&(e.setAttribute("aria-expanded","false"),e=null),t&&(t.remove(),t=null)}function o(u,b){const f=u.getBoundingClientRect(),h=b.getBoundingClientRect(),g=16,E=8;let I=f.left+f.width/2-h.width/2;I=Math.max(g,Math.min(window.innerWidth-h.width-g,I));let T=f.bottom+E;T+h.height+g>window.innerHeight&&(T=f.top-h.height-E),T=Math.max(g,Math.min(window.innerHeight-h.height-g,T)),b.style.left=`${Math.round(I)}px`,b.style.top=`${Math.round(T)}px`}function l(u){const b=u.dataset.depInfo?.trim();if(!b)return;if(e===u){n();return}n(),e=u,u.setAttribute("aria-expanded","true");const f=document.createElement("div");f.className="pacom-info-popover",f.setAttribute("role","tooltip"),f.textContent=b,document.body.appendChild(f),t=f,o(u,f)}const m=u=>{const b=u.target;t&&(t.contains(b)||e?.contains(b))||n()},p=u=>{u.key==="Escape"&&t&&n()},d=()=>{e&&t&&(document.body.contains(e)?o(e,t):n())};return document.addEventListener("click",m),document.addEventListener("keydown",p),window.addEventListener("resize",d),window.addEventListener("scroll",d,!0),{bind(u){e&&!document.body.contains(e)&&n(),u.querySelectorAll("[data-dep-info]").forEach(b=>{b.addEventListener("click",f=>{f.preventDefault(),f.stopPropagation(),l(b)})})},close:n,destroy(){n(),document.removeEventListener("click",m),document.removeEventListener("keydown",p),window.removeEventListener("resize",d),window.removeEventListener("scroll",d,!0)}}}function qn(e){return e.map(t=>`${t.x*1e3},${t.y*1e3}`).join(" ")}function Bn(e,t,n={}){const o=e.managementBoundary,l=[],m=[];o?.mode==="partial"&&l.push(`<polygon class="plan-management-line${Gt(e)?" needs-review":""}" points="${qn(o.vertices)}"><title>${a(o.areaName)}</title></polygon>`);for(const p of t){if(p.floorId!==e.id||!p.outline||p.id===n.omitId)continue;const d=n.selectedId===p.id,u=la(p,e),b=n.action==="filter-zone"&&d?"all":p.id,f=n.action?` data-${n.action}="${a(b)}"`:"",h=n.detail?.(p),g=a(p.name+(u?" · 待复核":"")+(h?` · ${h}`:""));if(l.push(`<polygon class="plan-zone-shape${d?" is-selected":""}${u?" needs-review":""}" data-zone-shape="${a(p.id)}" points="${qn(p.outline.vertices)}"${f}><title>${g}</title></polygon>`),n.labels===!1)continue;const E=Xs(p.outline.vertices);if(!E)continue;const I=`left:${E.x*100}%;top:${E.y*100}%`;m.push(f?`<button type="button" class="plan-zone-label" style="${I}"${f} aria-pressed="${d}">${g}</button>`:`<span class="plan-zone-label" style="${I}">${g}</span>`)}return`<svg class="plan-area-layer" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">${l.join("")}</svg>${m.join("")}`}function sa(e,t,n){return e?t?"":`disabled title="${a(n)}"`:'disabled title="当前角色为只读权限"'}function Ds(e,t=!1){if(!e.drawerOpen||e.activeNav!=="device_marking"&&e.activeNav!=="device_list")return"";const n=e.floorDevices.find(y=>y.id===e.selectedId)??null;if(!n)return"";const{canEdit:o,caps:l}=e,m=e.meshRoles[n.id]??{proxy:!1,relay:!1,meshUuid:js(e.activeFloorId)},p=e.lightMarkers.filter(y=>y.deviceId===n.id),d=e.deviceParams.get(n.id)??{offDelayMin:15,restoreMin:30,luxOn:280,luxOff:450,coolMinC:22,heatMaxC:26,unoccupiedDelayMin:20,minCycleMin:5,heartbeatSec:30,offlineHoldMin:120,cacheFlushSec:60,pollSec:15,ctRatio:1,demandWindowMin:15},u=Ia(n.connectivity,!!n.hardwareBinding),b=sa(o,l.lightMarkers,"待后端回路灯点接口对接"),f=sa(o,l.meshRoles,"待后端蓝牙 Mesh 接口对接"),h=sa(o,l.deviceParams,"待后端自治参数下发接口对接"),g=sa(o,l.manageDevice,"待后端设备管理接口对接"),E=e.tree.zones.filter(y=>y.floorId===e.activeFloorId),I=e.floorDevices.filter(y=>y.category==="gateway"),T=e.bindingDraft&&e.bindingDraft.deviceId===n.id?e.bindingDraft:{deviceId:n.id,gatewayId:n.hardwareBinding?.gatewayId??(n.category==="gateway"?n.id:I[0]?.id??""),protocol:n.hardwareBinding?.protocol??An[0],networkAddress:n.hardwareBinding?.networkAddress??"",portOrChannel:n.hardwareBinding?.portOrChannel??"",modbusUnitId:String(n.hardwareBinding?.modbusUnitId??""),physicalInstalled:n.physicalInstalled};return`
    <aside class="dep-docked-drawer ${t?"dep-docked-drawer--sticky":""}" aria-label="设备配置抽屉">
      <div class="pacom-drawer-head">
        <div style="min-width:0; flex:1;">
          <div class="dep-drawer-title-row">
            <h3 class="pacom-drawer-title">${a(n.name)}</h3>
            <span class="pacom-badge ${u.cls}">${u.label}</span>
          </div>
          <div class="pacom-row-sub" style="margin-top:3px;">
            ${a(e.getZoneLabel(n.logicalZoneId))} ｜ ${a(ka[n.category])} ｜ v${n.version}
          </div>
        </div>
        <div style="display:inline-flex; align-items:center; gap:4px; flex-shrink:0;">
          <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-toggle-edit-dev-meta="1" ${g}>${e.editingDeviceMeta?"收起":"编辑"}</button>
          <button type="button" class="pacom-drawer-close" data-close-sel="1" aria-label="收起抽屉">${se("x",16)}</button>
        </div>
      </div>

      ${e.editingDeviceMeta?`
          <form data-save-dev-meta="${a(n.id)}" class="dep-drawer-section" style="padding:10px 12px; border-radius:10px; background:var(--pacom-surface-primary); box-shadow:inset 0 0 0 var(--hw) var(--pacom-border-subtle);">
            <label class="dep-field">
              <span class="dep-field-label">设备名称</span>
              <input class="pacom-input" name="editDevName" value="${a(n.name)}" required ${g} />
            </label>
            <label class="dep-field">
              <span class="dep-field-label">所属功能区</span>
              <select class="pacom-select" name="editDevZone" ${g}>
                <option value="">暂不分配</option>
                ${E.map(y=>`<option value="${a(y.id)}" ${n.logicalZoneId===y.id?"selected":""}>${a(y.name)}</option>`).join("")}
              </select>
            </label>
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
              <button type="button" class="pacom-btn pacom-btn--danger pacom-btn--sm" data-del-dev="${a(n.id)}" ${g}>删除设备</button>
              <div style="display:inline-flex; gap:6px;">
                <button type="button" class="pacom-btn pacom-btn--sm" data-toggle-edit-dev-meta="1">取消</button>
                <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${g}>保存</button>
              </div>
            </div>
          </form>`:""}

      <div style="display:flex; gap:6px; flex-wrap:wrap;">
        <button type="button" class="pacom-btn pacom-btn--sm" data-toggle-place="1" ${o?"":'disabled title="当前角色为只读权限"'}>${e.placingMode?"点击图纸落点中…":n.planPoint?"点图更新坐标":"点图标记坐标"}</button>
        <button type="button" class="pacom-btn pacom-btn--sm" data-ping-dev="${a(n.id)}" ${e.canEdit?"":'disabled title="需部署编辑权限"'}>定位闪灯</button>
        <button type="button" class="pacom-btn pacom-btn--sm" data-ftt-test="1" ${o?"":'disabled title="当前角色为只读权限"'}>单机自检</button>
      </div>

      <div class="pacom-tabs" role="tablist" aria-label="设备配置分页" style="align-self:flex-start;">
        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.drawerTab==="binding"}" data-drawer-tab="binding">绑定与安装</button>
        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.drawerTab==="params"}" data-drawer-tab="params">自治参数</button>
      </div>

      ${e.drawerTab==="binding"?`
          ${n.category==="lighting"?`
              <div class="dep-drawer-section">
                <div class="dep-drawer-section-head">
                  <span class="dep-drawer-section-title">回路可视化灯点（${p.length}）</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-add-light-marker="${a(n.id)}" ${b}>+ 添加灯点</button>
                </div>
                ${p.length===0?'<span class="pacom-row-sub">可切至画布「回路灯点」直接点图落点，或点右上角添加</span>':p.map(y=>`
                          <div class="pacom-receipt-item" style="padding:8px 10px;">
                            <span style="font-size:14px;"><strong>${a(y.channel)}</strong> ｜ ${a(y.label)}</span>
                            <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-del-light-marker="${a(y.id)}" ${b}>删除</button>
                          </div>`).join("")}
              </div>`:""}

          ${qt(n)?`
              <div class="dep-drawer-section">
                <div class="dep-drawer-section-head">
                  <span class="dep-drawer-section-title">
                    <span>蓝牙 Mesh 节点角色</span>
                    ${Zt("蓝牙 Mesh 角色说明","Proxy 代理建议每层启用 2–3 个供现场移动端接入；Relay 中继建议控制在总节点 10% 以内，面板默认关闭以避免广播风暴。")}
                  </span>
                  <code style="font-size:12px; color:var(--pacom-text-secondary);">${a(m.meshUuid)}</code>
                </div>
                <div class="dep-drawer-switch-row">
                  <span>Proxy 代理</span>
                  <button type="button" class="pacom-switch" role="switch" aria-checked="${m.proxy}" aria-label="切换 Proxy 代理" data-toggle-mesh-role="proxy" data-mesh-dev="${a(n.id)}" ${f}><span class="pacom-switch-thumb"></span></button>
                </div>
                <div class="dep-drawer-switch-row">
                  <span>Relay 中继</span>
                  <button type="button" class="pacom-switch" role="switch" aria-checked="${m.relay}" aria-label="切换 Relay 中继" data-toggle-mesh-role="relay" data-mesh-dev="${a(n.id)}" ${f}><span class="pacom-switch-thumb"></span></button>
                </div>
              </div>`:""}

          <form data-role="binding-form" class="dep-drawer-section">
            <span class="dep-drawer-section-title">硬件绑定与物理安装复核</span>
            ${n.category!=="gateway"?`
                <label class="dep-field">
                  <span class="dep-field-label">所属上游网关</span>
                  <select class="pacom-select" name="gatewayId" data-binding-field="gatewayId" ${o?"":"disabled"}>
                    ${I.length===0?'<option value="">本层暂未登记网关（请先添加边缘网关）</option>':`<option value="">请选择上游网关</option>${I.map(y=>`<option value="${a(y.id)}" ${T.gatewayId===y.id?"selected":""}>${a(y.name)}${y.connectivity==="offline"?"（离线）":""}</option>`).join("")}`}
                  </select>
                </label>`:`<input type="hidden" name="gatewayId" value="${a(n.id)}" />`}
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">通信协议</span>
                <select class="pacom-select" name="protocol" data-binding-field="protocol" ${o?"":"disabled"}>
                  ${An.map(y=>`<option value="${y}" ${T.protocol===y?"selected":""}>${y.toUpperCase()}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">网络地址 / 主题</span>
                <input class="pacom-input" name="networkAddress" data-binding-field="networkAddress" placeholder="地址或主题" value="${a(T.networkAddress)}" ${o?"":"disabled"} />
              </label>
            </div>
            <label class="dep-field">
              <span class="dep-field-label">端口 / 回路</span>
              <input class="pacom-input" name="portOrChannel" data-binding-field="portOrChannel" placeholder="端口或回路" value="${a(T.portOrChannel)}" ${o?"":"disabled"} />
            </label>
            <label class="dep-field" data-modbus-unit ${T.protocol.startsWith("modbus_")?"":"hidden"}><span class="dep-field-label">Modbus 单元地址</span><input class="pacom-input" type="number" min="0" max="255" step="1" name="modbusUnitId" data-binding-field="modbusUnitId" placeholder="未登记" value="${a(T.modbusUnitId)}" ${o?"":"disabled"}></label>
            <div class="dep-drawer-switch-row">
              <span>现场物理安装已复核</span>
              <button type="button" class="pacom-switch" role="switch" aria-checked="${T.physicalInstalled}" aria-label="切换现场物理安装复核状态" data-toggle-phys="1" ${o?"":"disabled"}><span class="pacom-switch-thumb"></span></button>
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
                  <label class="dep-field"><span class="dep-field-label">制冷下限 (°C)</span><input class="pacom-input" name="coolMinC" type="number" step="0.5" min="16" max="30" value="${d.coolMinC??22}" ${h} /></label>
                  <label class="dep-field"><span class="dep-field-label">制热上限 (°C)</span><input class="pacom-input" name="heatMaxC" type="number" step="0.5" min="16" max="32" value="${d.heatMaxC??26}" ${h} /></label>
                  <label class="dep-field"><span class="dep-field-label">无人节能延时 (分)</span><input class="pacom-input" name="unoccupiedDelayMin" type="number" min="1" max="240" value="${d.unoccupiedDelayMin??20}" ${h} /></label>
                  <label class="dep-field"><span class="dep-field-label">防频繁启停 (分)</span><input class="pacom-input" name="minCycleMin" type="number" min="1" max="30" value="${d.minCycleMin??5}" ${h} /></label>
                </div>`:n.category==="gateway"?`
                  <div>
                    <div class="dep-drawer-section-title">网关离线自治与心跳策略</div>
                    <div class="pacom-row-sub">断网时维持本地联动与边缘缓存上报，保存后需重同步并复检</div>
                  </div>
                  <div class="dep-param-grid">
                    <label class="dep-field"><span class="dep-field-label">心跳周期 (秒)</span><input class="pacom-input" name="heartbeatSec" type="number" min="5" max="300" value="${d.heartbeatSec??30}" ${h} /></label>
                    <label class="dep-field"><span class="dep-field-label">断网自治保持 (分)</span><input class="pacom-input" name="offlineHoldMin" type="number" min="5" max="1440" value="${d.offlineHoldMin??120}" ${h} /></label>
                    <label class="dep-field" style="grid-column:span 2;"><span class="dep-field-label">边缘缓存刷新间隔 (秒)</span><input class="pacom-input" name="cacheFlushSec" type="number" min="10" max="600" value="${d.cacheFlushSec??60}" ${h} /></label>
                  </div>`:n.category==="meter"?`
                    <div>
                      <div class="dep-drawer-section-title">智能电表计量采集参数</div>
                      <div class="pacom-row-sub">配置轮询周期、互感器变比倍率与需量统计滑窗</div>
                    </div>
                    <div class="dep-param-grid">
                      <label class="dep-field"><span class="dep-field-label">采集轮询周期 (秒)</span><input class="pacom-input" name="pollSec" type="number" min="5" max="300" value="${d.pollSec??15}" ${h} /></label>
                      <label class="dep-field"><span class="dep-field-label">CT 变比倍率</span><input class="pacom-input" name="ctRatio" type="number" min="1" max="1000" value="${d.ctRatio??1}" ${h} /></label>
                      <label class="dep-field" style="grid-column:span 2;"><span class="dep-field-label">需量滑窗周期 (分)</span><input class="pacom-input" name="demandWindowMin" type="number" min="5" max="60" value="${d.demandWindowMin??15}" ${h} /></label>
                    </div>`:`
                    <div>
                      <div class="dep-drawer-section-title">人感与光感自治参数</div>
                      <div class="pacom-row-sub">保存后需在「设备网络」重新同步边缘并复执行自检</div>
                    </div>
                    <div class="dep-param-grid">
                      <label class="dep-field"><span class="dep-field-label">自动关灯延时 (分)</span><input class="pacom-input" name="offDelayMin" type="number" min="1" max="180" value="${d.offDelayMin}" ${h} /></label>
                      <label class="dep-field"><span class="dep-field-label">恢复自动延时 (分)</span><input class="pacom-input" name="restoreMin" type="number" min="1" max="180" value="${d.restoreMin}" ${h} /></label>
                      <label class="dep-field"><span class="dep-field-label">开灯光感门限 (lx)</span><input class="pacom-input" name="luxOn" type="number" min="10" max="2000" value="${d.luxOn}" ${h} /></label>
                      <label class="dep-field"><span class="dep-field-label">关灯光感门限 (lx)</span><input class="pacom-input" name="luxOff" type="number" min="10" max="2000" value="${d.luxOff}" ${h} /></label>
                    </div>`}
            <button class="pacom-btn pacom-btn--primary" type="submit" ${h}>保存设备参数</button>
          </form>`}
    </aside>
  `}function Ro(e){const{tree:t,canEdit:n,caps:o}=e;if(t.projects.length===0)return`
      <div class="dep-work-row--canvas">
        <main class="pacom-spatial-stage" style="flex:1; min-width:0; display:flex; align-items:center; justify-content:center; padding:24px;">
          <div style="max-width:480px; width:100%;">${Yt(n,o.spatial,"map-pin")}</div>
        </main>
      </div>`;const l=e.activeBuildingId?e.sortedBuildingFloors(e.activeBuildingId):[],m=l.find(c=>c.id===e.activeFloorId)??l[0],p=e.floorDevices,d=t.zones.filter(c=>c.floorId===e.activeFloorId),u=e.drawerOpen?p.find(c=>c.id===e.selectedId)??null:null,b=e.canvasSearch.trim().toLowerCase(),f=p.filter(c=>!(e.deviceFilter==="unverified"&&c.physicalInstalled||e.deviceFilter==="unplaced"&&c.planPoint||b&&!`${c.name} ${e.getZoneLabel(c.logicalZoneId)}`.toLowerCase().includes(b))),h=p.filter(c=>!c.planPoint).length,g=e.planChangeAlerts[e.activeFloorId]??null,E=p.find(c=>c.category==="lighting")??null,I=e.canvasBrush==="light_marker"&&u?.category==="lighting"&&n&&o.lightMarkers,T=!!m?.plan,y=sa(n,o.spatial,"待后端空间建档接口对接");return`
    <div class="dep-work-row--canvas">
      <main class="pacom-spatial-stage" style="flex:1; min-width:0;">
        ${T?`
            <div class="pacom-hud-search-wrap" style="width:min(380px, calc(100% - 28px));">
              <div class="pacom-hud-bar" style="padding:0 6px 0 12px;">
                ${se("search",16)}
                <input class="pacom-hud-input" name="canvasSearch" data-dep-canvas-search placeholder="搜索本层设备或功能区…" value="${a(e.canvasSearch)}" aria-label="搜索本层设备" />
                <button type="button" class="pacom-hud-pill" style="${e.hudPoolOpen?"background:var(--pacom-selected-layer); color:var(--pacom-text-primary);":""}" data-toggle-hud-pool="1">设备池 ${p.length}${h>0?` ｜ 未标记 ${h}`:""}</button>
              </div>

              ${e.hudPoolOpen?`
                  <div class="pacom-hud-sheet">
                    <div class="pacom-hud-sheet-head">
                      <strong style="font-size:14px; font-weight:500;">${a(m?.name??"当前楼层")} 设备池（${f.length}）</strong>
                      <button type="button" class="pacom-drawer-close" data-close-hud-pool="1" aria-label="收起">${se("x",16)}</button>
                    </div>
                    <div class="pacom-pane-toolbar" style="padding:8px 10px;">
                      <div class="pacom-tabs" role="tablist" aria-label="设备池筛选">
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.deviceFilter==="all"}" data-dev-filter="all">全部 ${p.length}</button>
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.deviceFilter==="unverified"}" data-dev-filter="unverified">待复核 ${p.filter(c=>!c.physicalInstalled).length}</button>
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.deviceFilter==="unplaced"}" data-dev-filter="unplaced">未标记 ${p.filter(c=>!c.planPoint).length}</button>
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
                 <button type="button" class="pacom-drawer-close" style="width:22px; height:22px;" data-dismiss-canvas-notice="1" aria-label="关闭提示">${se("x",12)}</button>
               </div>`:""}

        ${e.placingMode&&u?`<div class="dep-canvas-mode-pill" role="status">
                 <span>正在定位「${a(u.name)}」，请点击平面图落点</span>
                 <button type="button" class="dep-canvas-mode-cancel" data-toggle-place="1">取消</button>
               </div>`:I?`<div class="dep-canvas-mode-pill" role="status">
                   <span>回路灯点模式：点击平面图为「${a(u.name)}」布置灯点</span>
                   <button type="button" class="dep-canvas-mode-cancel" data-brush="device">退出</button>
                 </div>`:e.canvasBrush==="light_marker"?`<div class="dep-canvas-mode-pill" role="status">
                     <span>回路灯点模式：请先选择一台照明回路设备</span>
                     ${E?`<button type="button" class="dep-canvas-mode-cancel" data-pick-dev="${a(E.id)}">选中 ${a(ls(E))}</button>`:""}
                   </div>`:g?`<div class="dep-canvas-mode-pill" role="status">
                       <span>底图已更新至 v${g.currentVersion}，请核对本层 ${p.filter(c=>c.planPoint).length} 个点位</span>
                       <button type="button" class="dep-canvas-mode-cancel" data-open-plan-swap-review="${a(e.activeFloorId)}">核对受影响点位</button>
                     </div>`:e.canvasBrush==="zone"&&m?.plan&&!d.some(c=>c.outline)?`<div class="dep-canvas-empty-hint" role="status"><span>本层尚无已绘制的功能区。</span>
                         <button type="button" class="pacom-btn" data-jump-floor-config="${a(m.id)}">前往楼层配置</button></div>`:m?.plan&&p.length===0?`<div class="dep-canvas-empty-hint" role="status">
                         <span>本层底图已就绪，点击右上角「+ 新增设备」即可开始标记</span>
                       </div>`:""}

        <div class="pacom-canvas-stage" data-role="dep-stage" style="cursor:${e.placingMode||I?"crosshair":"grab"};">
          ${m?.plan?`
              <div class="pacom-canvas-viewport" data-role="dep-viewport" style="transform: translate(${e.panX}px, ${e.panY}px) scale(${e.zoom});">
                <div class="pacom-plan-wrap" data-role="deploy-plan">
                  <img class="pacom-plan-img" src="${a(m.plan.imageUrl)}" alt="${a(m.name)} 平面底图" />
                  ${Bn(m,d,{labels:e.canvasBrush==="zone"})}
                  ${p.filter(c=>c.planPoint).map(c=>{const _=n&&e.canvasBrush==="device"&&!e.placingMode,k=c.connectivity==="offline"?"pacom-dot--critical":c.connectivity==="unknown"||!c.hardwareBinding?"pacom-dot--offline":c.physicalInstalled?"pacom-dot--online":"pacom-dot--warning";return`
                        <button type="button" class="pacom-pin ${c.id===e.selectedId&&e.drawerOpen?"is-selected":""} ${c.connectivity==="offline"?"pacom-pin--offline":""} ${_?"is-draggable":""}"
                          style="left:${(c.planPoint.x*100).toFixed(2)}%; top:${(c.planPoint.y*100).toFixed(2)}%;"
                          data-pick-dev="${a(c.id)}" ${_?`data-drag-pin="${a(c.id)}"`:""}
                          title="${a(c.name)}${c.physicalInstalled?" ｜ 已复核":" ｜ 待复核"}${_?"（可直接拖拽调整坐标）":""}">
                          <span class="pacom-dot ${k}"></span>
                          <span>${a(ls(c))}</span>
                        </button>`}).join("")}
                  ${e.canvasBrush==="light_marker"?e.lightMarkers.filter(c=>p.some(_=>_.id===c.deviceId)).map(c=>`
                            <span class="dep-light-dot" style="left:${(c.x*100).toFixed(1)}%; top:${(c.y*100).toFixed(1)}%;" title="${a(c.label)}（${a(c.channel)}）">
                              ${se("sparkles",12)}<span>${a(c.label.slice(0,6))}</span>
                            </span>`).join(""):""}
                </div>
              </div>`:`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                  <div class="dep-empty-card" data-single-floor-drop="${a(e.activeFloorId)}" style="max-width:440px; width:100%;">
                    <div class="dep-empty-icon">${se("upload",20)}</div>
                    <strong class="dep-empty-title">${a(m?.name??"当前楼层")} 暂未上传 2D 平面底图</strong>
                    <span class="pacom-row-sub">${n&&o.spatial?"可直接将平面底图拖拽至此，或点击下方按钮原地上传，上传后立即在此标记设备。":"当前角色为只读权限，请联系项目管理员先为本层上传平面底图。"}</span>
                    ${n&&o.spatial?`<div style="display:flex; gap:8px; flex-wrap:wrap; justify-content:center;">
                             <label class="pacom-btn pacom-btn--primary" style="cursor:pointer;">
                               <span>上传 ${a(m?.name??"本层")} 平面底图</span>
                               <input type="file" name="markingNoPlanUpload_${a(e.activeFloorId)}" accept="image/*" data-upload-floor="${a(e.activeFloorId)}" style="display:none;" ${y} />
                             </label>
                             <button type="button" class="pacom-btn" data-jump-floor-config="${a(e.activeFloorId)}">前往项目配置</button>
                           </div>`:""}
                  </div>
                </div>`}
        </div>

        ${ws(l,e.activeFloorId,"scrubber-floor")}

        ${T?`
            <div class="pacom-canvas-dock" role="toolbar" aria-label="标记图层与缩放">
              <button type="button" class="pacom-dock-btn" aria-pressed="${e.canvasBrush==="device"}" data-brush="device">设备标记</button>
              <button type="button" class="pacom-dock-btn" aria-pressed="${e.canvasBrush==="light_marker"}" data-brush="light_marker">回路灯点</button>
              <button type="button" class="pacom-dock-btn" aria-pressed="${e.canvasBrush==="zone"}" data-brush="zone">功能区</button>
              <span class="pacom-dock-sep" aria-hidden="true"></span>
              <button type="button" class="pacom-dock-icon" data-dep-zoom="out" aria-label="缩小">${se("minus",16)}</button>
              <button type="button" class="pacom-dock-btn" style="padding:0 8px; font-variant-numeric:tabular-nums;" data-dep-zoom="reset" data-role="dep-zoom-label">${Math.round(e.zoom*100)}%</button>
              <button type="button" class="pacom-dock-icon" data-dep-zoom="in" aria-label="放大">${se("plus",16)}</button>
            </div>`:""}
      </main>
      ${Ds(e,!1)}
    </div>
  `}function _o(e){if(e.tree.projects.length===0)return Yt(e.canEdit,e.caps.spatial,"list");const t=e.floorDevices,n=ks(e),o=t.filter(d=>d.connectivity==="online").length,l=t.filter(d=>d.connectivity==="offline").length,m=t.filter(Ss).length,p=!!(e.listSearch.trim()||e.listStatusFilter!=="all"||e.listCategoryFilter!=="all");return`
    <div class="dep-work-row--list ${e.drawerOpen?"is-drawer-open":""}">
      <div class="dep-work-main">
        ${an("设备展示","inventory-view",[["list","清单"],["topology","拓扑"]],e.inventoryView)}
        <div class="pacom-log-toolbar">
          <div class="pacom-log-filters">
            <input class="pacom-input" name="deviceListSearch" style="width:220px;" data-list-search placeholder="搜索设备名称或功能区…" value="${a(e.listSearch)}" aria-label="搜索设备列表" />
            <select class="pacom-select" name="deviceListFilter" data-list-filter aria-label="按设备状态筛选">
              <option value="all" ${e.listStatusFilter==="all"?"selected":""}>全部状态（${t.length}）</option>
              <option value="online" ${e.listStatusFilter==="online"?"selected":""}>仅看在线（${o}）</option>
              <option value="offline" ${e.listStatusFilter==="offline"?"selected":""}>仅看离线（${l}）</option>
              ${m>0||e.listStatusFilter==="waiting"?`<option value="waiting" ${e.listStatusFilter==="waiting"?"selected":""}>待入网（${m}）</option>`:""}
              <option value="unverified" ${e.listStatusFilter==="unverified"?"selected":""}>待物理复核（${t.filter(d=>!d.physicalInstalled).length}）</option>
            </select>
            <select class="pacom-select" name="deviceCategoryFilter" data-list-cat-filter aria-label="按设备类别筛选">
              <option value="all" ${e.listCategoryFilter==="all"?"selected":""}>全部类别</option>
              ${Object.keys(ka).map(d=>`<option value="${d}" ${e.listCategoryFilter===d?"selected":""}>${ka[d]}</option>`).join("")}
            </select>
            <button type="button" class="pacom-square-icon-btn" data-refresh-dep="1" title="刷新设备列表" aria-label="刷新设备列表">${se("refresh-cw",16)}</button>
          </div>
          <span class="pacom-row-sub">筛选结果 ${n.length} 台 · 全层 ${t.length} 台（${o} 在线、${l} 离线）</span>
        </div>

        ${e.inventoryView==="topology"?As(e,n):`<div class="pacom-table-card">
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
                ${n.length===0?t.length===0?`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>本层暂未登记设备</strong><span>点击下方按钮新增本层网关、传感或受控末端设备，随后可前往「设备标记」落点。</span>${e.canEdit&&e.caps.createDevice?'<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" style="margin-top:6px;" data-open-new-dev="1">+ 新增设备</button>':""}</div></td></tr>`:`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>暂无匹配筛选条件的设备</strong><span>可调整搜索关键词或清空状态与类别筛选条件。</span>${p?'<button type="button" class="pacom-btn pacom-btn--sm" style="margin-top:6px;" data-clear-list-filter="1">清空筛选</button>':""}</div></td></tr>`:n.map(d=>`
                          <tr style="cursor:pointer; ${d.id===e.selectedId&&e.drawerOpen?"background:var(--pacom-selected-layer);":""}" data-open-dev-drawer="${a(d.id)}">
                            <td>
                              <div style="font-weight:450;">${a(d.name)}</div>
                              <div class="pacom-row-sub">${a(e.getZoneLabel(d.logicalZoneId))} ｜ ${a(ka[d.category])} ｜ v${d.version}</div>
                              <div class="dep-compact-meta">
                                <span class="pacom-badge ${d.hardwareBinding?"pacom-badge--neutral":"pacom-badge--warning"}">${d.hardwareBinding?d.hardwareBinding.protocol.toUpperCase():"未绑定"}</span>
                                <span class="pacom-badge ${d.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${d.physicalInstalled?"已复核":"待复核"}</span>
                                ${d.planPoint?"":'<span class="pacom-badge pacom-badge--warning">未标记</span>'}
                              </div>
                            </td>
                            <td class="dep-col-secondary"><span class="pacom-badge ${d.planPoint?"pacom-badge--online":"pacom-badge--warning"}">${d.planPoint?`${Math.round(d.planPoint.x*100)}%, ${Math.round(d.planPoint.y*100)}%`:"未标记"}</span></td>
                            <td class="dep-col-secondary">${d.hardwareBinding?`<strong>${a(d.hardwareBinding.protocol.toUpperCase())} · ${a(d.hardwareBinding.networkAddress)}</strong><div class="pacom-row-sub">${a(d.hardwareBinding.portOrChannel||"通道待登记")}</div>`:"未绑定"}</td>
                            <td class="dep-col-secondary"><span class="pacom-badge ${d.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${d.physicalInstalled?"已复核":"待复核"}</span></td>
                            <td>${(()=>{const u=Ia(d.connectivity,!!d.hardwareBinding);return`<span class="pacom-badge ${u.cls}">${u.label}</span>`})()}</td>
                            <td class="dep-device-actions">
                              <div style="display:flex;justify-content:flex-end;gap:6px;flex-wrap:wrap">
                                <button type="button" class="pacom-btn pacom-btn--sm" data-view-binding="${a(d.id)}">查看绑定</button>
                                ${d.hardwareBinding&&!d.physicalInstalled&&e.canEdit?`<button type="button" class="pacom-btn pacom-btn--sm" data-quick-verify-dev="${a(d.id)}">一键复核</button>`:""}
                                <button type="button" class="pacom-btn pacom-btn--sm" data-ping-dev="${a(d.id)}" ${e.canEdit?"":'disabled title="需部署编辑权限"'}>定位</button>
                                <button type="button" class="pacom-btn pacom-btn--sm" data-open-dev-params="${a(d.id)}">配置</button>
                                <button type="button" class="pacom-btn pacom-btn--sm" data-ftt-dev="${a(d.id)}" ${e.canEdit?"":'disabled title="当前角色为只读权限"'}>自检</button>
                              </div>
                            </td>
                          </tr>`).join("")}
              </tbody>
            </table>
          </div>
          <div class="pacom-table-footer">
            <span>显示 ${n.length} / ${t.length} 台设备 ｜ ${o} 在线 ｜ ${l} 离线${m>0?` ｜ ${m} 待入网`:""}</span>
          </div>
        </div>`}
      </div>
      ${Ds(e,!0)}
    </div>
  `}function Oo(e){if(e.tree.projects.length===0)return Yt(e.canEdit,e.caps.spatial,"folder-kanban");const t=sa(e.canEdit,e.caps.deviceGroups,"待后端设备分组接口对接"),n=new Map(e.floorDevices.map(f=>[f.id,f])),o=e.groupSearch.trim().toLowerCase(),l=e.groups.filter(f=>[f.name,...f.deviceIds.map(h=>n.get(h)?.name??"")].some(h=>h.toLowerCase().includes(o))),m=l.filter(f=>f.track==="mesh_auto"),p=l.filter(f=>f.track==="cloud_biz"),d=l.find(f=>f.id===e.selectedGroupId)??l[0],u=f=>{const h=f.map(g=>n.get(g)?.name??g).slice(0,3);return h.length===0?"暂未编排成员设备":`${h.join("、")}${f.length>3?` 等 ${f.length} 台`:""}`},b=f=>{const h=f.deviceIds.map(E=>n.get(E)),g=f.track==="mesh_auto"&&f.groupType.includes("灯")&&!h.some(E=>E?.category==="lighting");return`
    <div class="pacom-setting-row dep-group-row" data-selected="${f.id===d?.id}">
      <div class="pacom-setting-meta" style="gap:4px;">
        <span class="pacom-setting-title" style="flex-wrap:wrap; row-gap:4px;">
          <button type="button" class="dep-text-button" data-select-group="${a(f.id)}" aria-expanded="${f.id===d?.id}">${a(f.name)}</button>
          <span class="pacom-badge pacom-badge--neutral" style="white-space:nowrap;">${a(f.groupType)}</span>
          ${g?'<span class="pacom-badge pacom-badge--warning" style="white-space:nowrap;">缺照明执行端</span>':""}
        </span>
        <span class="dep-group-desc">${f.deviceIds.length} 台成员 · ${h.filter(E=>!E||E.connectivity!=="online").length} 台待检查 ｜ ${a(u(f.deviceIds))}</span>
      </div>
      <div class="pacom-setting-control">
        <button type="button" class="pacom-btn pacom-btn--sm" data-test-group="${a(f.id)}" ${e.canEdit?"":'disabled title="需部署编辑权限"'}>组控测试</button>
        <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-group="${a(f.id)}" ${t}>编辑</button>
        <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-group="${a(f.id)}" ${t}>删除</button>
      </div>
    </div>`};return`
    <input type="search" class="pacom-input" aria-label="搜索分组或成员" placeholder="搜索组名或成员" data-group-search value="${a(e.groupSearch)}">
    <div class="dep-group-columns">
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title" style="display:inline-flex; align-items:center; gap:6px;">
            <span>端侧蓝牙 Mesh 自治组（${m.length}）</span>
            ${Zt("端侧蓝牙 Mesh 自治组说明","用于照明与人感/光感本地自治联动，断网仍可端侧执行；系统会自动纳入本层蓝牙适配器或边缘网关以防状态漏报。")}
          </h2>
        </div>
        <div class="pacom-settings-card">
          ${m.length===0?'<div class="pacom-setting-row"><span class="pacom-row-sub">本层暂无端侧自治分组，点击右上角「+ 新建分组」创建。</span></div>':m.map(b).join("")}
        </div>
      </section>

      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title" style="display:inline-flex; align-items:center; gap:6px;">
            <span>云端业务分组（${p.length}）</span>
            ${Zt("云端业务分组说明","适用于空调、标牌或行政部门批控场景，无需依赖蓝牙 Mesh 配网，可供空间总览与智能策略复用。")}
          </h2>
        </div>
        <div class="pacom-settings-card">
          ${p.length===0?'<div class="pacom-setting-row"><span class="pacom-row-sub">本层暂无云端业务分组，点击右上角「+ 新建分组」创建。</span></div>':p.map(b).join("")}
        </div>
      </section>
    </div>
    ${d?`<section class="dep-section-card"><h3>${a(d.name)} · 成员</h3>${d.deviceIds.map(f=>{const h=n.get(f);return h?`<div class="pacom-setting-row"><span>${a(h.name)} <small>${a(Ia(h.connectivity,!!h.hardwareBinding).label)}</small></span><button class="pacom-btn" data-topo-jump="${a(f)}">定位设备</button></div>`:"<p>成员资料不可用</p>"}).join("")||"<p>尚未添加成员</p>"}</section>`:""}
  `}function No(e){if(e.tree.projects.length===0)return Yt(e.canEdit,e.caps.spatial,"waypoints");const t=e.floorDevices,n=t.filter(l=>l.category==="gateway"),o=t.filter(l=>l.connectivity==="online");return`<div class="dep-summary-strip"><span>网关 <b>${n.length}</b></span><span>关联末端 <b>${t.filter(l=>l.category!=="gateway"&&l.hardwareBinding).length}</b></span><span>无线末端 <b>${t.filter(l=>l.category!=="gateway"&&l.hardwareBinding&&qt(l)).length}</b> · 有线末端 <b>${t.filter(l=>l.category!=="gateway"&&l.hardwareBinding&&!qt(l)).length}</b></span><span>在线 <b>${o.length} / ${t.length}</b></span><span>基线 ${e.edgeSync.version>0?`v${e.edgeSync.version}`:"待建立"} · ${e.edgeSync.dirty||!e.edgeSync.lastSyncedAt?"待同步":"已同步"}<small>最近同步 ${a(e.edgeSync.lastSyncedAt||"暂无记录")}</small></span></div>
    ${an("设备网络关系","topo-mode",[["mesh","硬件绑定"],["business","业务联动"]],e.topoMode)}
    ${e.meshFindings.length?`<div class="dep-section-card">${e.meshFindings.map(l=>`<p>${a(l.title)} ${l.deviceId?`<button class="pacom-btn" data-topo-jump="${a(l.deviceId)}">定位</button>`:""}</p>`).join("")}<button class="pacom-btn" data-clear-mesh-findings>清除结果</button></div>`:""}
    ${e.topoMode==="mesh"?As(e):`<div class="dep-binding-graph">${e.groups.map(l=>`<div class="dep-graph-branch"><strong class="dep-graph-root">${a(l.name)}<small>${a(l.groupType)}</small></strong><ul class="dep-graph-targets">${l.deviceIds.map(m=>{const p=t.find(d=>d.id===m);return p?`<li><button class="dep-graph-node" data-topo-jump="${a(m)}">${a(p.name)}</button></li>`:"<li>成员资料不可用</li>"}).join("")}</ul></div>`).join("")||"<p>尚未登记业务分组</p>"}</div>`}`}function Ut(e,t,n){return e?t?"":`disabled title="${a(n)}"`:'disabled title="当前角色为只读权限"'}function Vo(e,t,n){const{tree:o,canEdit:l,caps:m}=e;if(o.projects.length===0)return Yt(l,m.spatial,"layers");const p=o.projects.find(u=>u.id===e.activeProjectId)??o.projects[0],d=o.buildings.filter(u=>u.projectId===p.id);if(e.projectDrill==="building"||e.projectDrill==="floor"){const u=d.find(b=>b.id===e.activeBuildingId)??d[0]??null;if(!u)return ds(e,p,d);if(e.projectDrill==="floor"){const b=e.sortedBuildingFloors(u.id),f=b.find(h=>h.id===e.activeFloorId)??b[0]??null;if(f)return Ho(e,p,u,b,f,t,n)}return Uo(e,p,d,u)}return ds(e,p,d)}function zs(e,t){return e.managedFloorMode==="selected"?t.length?`指定楼层 · ${t.length>6?`${t.length} 个已建楼层`:t.map(n=>n.name).join("、")}`:"指定楼层 · 尚未添加":e.managedFloorMode?`整栋 · 地上 ${e.aboveFloors} 层${e.belowFloors>0?` · 地下 ${e.belowFloors} 层`:""}${e.hasRoof?" · 含 RF":""}`:`已建 ${t.length} 个楼层 · 管理范围待确认`}function Bs(e,t,n){return`<nav class="dep-project-location" aria-label="当前位置">
    <button type="button" class="dep-project-location-link" data-proj-drill="overview">${a(e)}</button>
    <span class="dep-project-location-sep" aria-hidden="true">›</span>
    ${n?`<button type="button" class="dep-project-location-link" data-proj-drill="building">${a(t)}</button><span class="dep-project-location-sep" aria-hidden="true">›</span><span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${a(n)}</span>`:`<span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${a(t)}</span>`}
  </nav>`}function ds(e,t,n){const{canEdit:o,caps:l}=e,m=Ut(o,l.spatial,"待后端空间建档接口对接"),p=Ut(o,l.createBuilding,"暂不支持创建楼宇与楼层"),d=n.flatMap(h=>e.sortedBuildingFloors(h.id)),u=ko(t),b=d.filter(h=>!!h.plan).length,f=[t.city,t.address].filter(Boolean).join(" · ")||"地址待补充";return`
    <section class="dep-project-config dep-project-config--overview" aria-label="项目空间结构">
      <div class="dep-project-strip">
        <div class="dep-project-strip-main">
          <div class="dep-project-cover" aria-hidden="true">${t.imageUrl?`<img src="${a(t.imageUrl)}" alt="" />`:se("building-2",20)}</div>
          <div class="dep-project-root-copy">
            <strong class="dep-project-root-name">${a(t.name)}</strong>
            <span class="pacom-row-sub">${a(f)}</span>
            <span class="pacom-row-sub">${n.length} 栋楼宇 · ${d.length} 个已建楼层${d.length?` · 底图 ${b}/${d.length}`:""}</span>
          </div>
        </div>
        <button type="button" class="pacom-btn" data-open-edit-proj="1" ${m}>编辑项目</button>
      </div>
      ${n.length===0?`<div class="dep-empty-card">
            <div class="dep-empty-icon">${se("building-2",20)}</div>
            <strong class="dep-empty-title">尚未添加楼宇</strong>
            <span class="pacom-row-sub">添加楼宇时，可选择管理整栋或指定楼层。</span>
            ${u?`<a class="pacom-btn" href="${a(u)}" target="_blank" rel="noopener noreferrer">项目地图 ${se("map-pin",14)}</a>`:""}
            <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-bld="1" ${p}>添加楼宇</button>
          </div>`:`<section class="dep-project-topology"><header><h2 class="pacom-section-title">空间拓扑</h2><div class="dep-tree-zoom"><output aria-label="当前缩放" data-tree-zoom-label>100%</output>${xs()}</div></header><div class="dep-tree-frame"><div data-spatial-tree class="dep-spatial-children-scroll" tabindex="0" aria-label="${a(t.name)}的楼宇">
            <div class="dep-tree-scene"><svg class="dep-tree-edges" aria-hidden="true"></svg><div class="dep-tree-root" aria-current="true">${se("building-2",16)} ${a(t.name)}</div><ul class="dep-spatial-children">
              ${n.map(h=>{const g=e.sortedBuildingFloors(h.id),E=g.filter(T=>!!T.plan).length,I=h.managedFloorMode==="whole"?tn(h,g):[];return`<li class="dep-spatial-branch">
                  <article class="dep-building-card dep-project-building-card">
                    <button type="button" class="dep-project-building-open" data-drill-building="${a(h.id)}" aria-label="进入 ${a(h.name)} 楼层配置">
                      <span class="dep-building-stage">
                        ${h.imageUrl?`<img src="${a(h.imageUrl)}" alt="" />`:`<span class="dep-project-building-no-image">${se("building-2",20)}<span>未上传楼宇图片</span></span>`}
                      </span>
                      <span class="dep-building-body">
                        <span class="dep-building-name"><span>${a(h.name)}</span></span>
                        <span class="pacom-row-sub dep-project-managed-description">${a(zs(h,g))}</span>
                        <span class="pacom-row-sub">${g.length?`底图 ${E}/${g.length}${E===g.length?" · 已齐全":` · 待上传 ${g.length-E} 层`}`:"尚未添加楼层"}</span>
                      </span>
                      <span class="dep-building-arrow" aria-hidden="true">查看楼层 ${se("chevron-right",14)}</span>
                    </button>
                    <div class="dep-project-building-actions">
                      ${I.length?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-fill-missing-floors="${a(h.id)}" ${m}>补齐 ${I.length} 个规划楼层</button>`:"<span></span>"}
                      <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-building="${a(h.id)}" ${m}>编辑</button>
                    </div>
                  </article>
                </li>`}).join("")}
            </ul></div>
          </div></div><footer>${u?`<a class="pacom-btn" href="${a(u)}" target="_blank" rel="noopener noreferrer">查看项目地图 ${se("map-pin",14)}</a>`:'<span class="pacom-row-sub">待补充项目位置</span>'}</footer></section>`}
    </section>
  `}function Uo(e,t,n,o){const{canEdit:l,caps:m}=e,p=Ut(l,m.spatial,"待后端空间建档接口对接"),d=e.sortedBuildingFloors(o.id),u=d.filter(c=>!c.plan),b=u.length,f=b===1?u[0]:null,h=d.filter(c=>e.tree.zones.filter(_=>_.floorId===c.id).length===0).length,g=o.managedFloorMode==="whole"?tn(o,d):[],E=d.filter(c=>!c.areaSqm),I=E.filter(c=>c.kind==="above"?!0:c.kind==="below"?e.batchAreaIncludeBelow:c.kind==="roof"?e.batchAreaIncludeRoof:!1),T=e.floorListSearch.trim().toLowerCase(),y=d.filter(c=>{if(e.floorListFilter==="missing_plan"&&c.plan||e.floorListFilter==="missing_zone"&&e.tree.zones.filter(_=>_.floorId===c.id).length>0)return!1;if(T){const _=e.tree.zones.filter(k=>k.floorId===c.id).map(k=>k.name).join(" ");if(!`${c.name} ${_}`.toLowerCase().includes(T))return!1}return!0});return`
    <div class="dep-project-config dep-project-config--building">
    <div class="dep-drill-bar">
      <div class="dep-project-heading-copy">
        ${Bs(t.name,o.name)}
        <div class="dep-project-heading-meta">
        ${n.length>1?`<select class="pacom-select" name="drillBuildingSelect" data-switch-drill-building aria-label="切换当前楼宇">
                 ${n.map(c=>`<option value="${a(c.id)}" ${c.id===o.id?"selected":""}>${a(c.name)}</option>`).join("")}
               </select>`:""}
        <span class="pacom-row-sub dep-project-managed-description">${a(zs(o,d))}</span>
        </div>
      </div>
      <div class="pacom-unified-head-actions">
        <div class="dep-row-menu-wrap dep-l2-more-wrap">
          <button type="button" class="pacom-square-icon-btn" data-toggle-l2-more="1" aria-haspopup="menu" aria-expanded="${e.l2MoreOpen}" aria-label="更多楼宇操作" title="更多楼宇操作">
            ${se("more-horizontal",16)}
          </button>
          ${e.l2MoreOpen?`<div class="dep-row-menu" role="menu" style="min-width:148px;">
                   <button type="button" class="dep-row-menu-item" role="menuitem" data-edit-building="${a(o.id)}" ${p}>楼宇参数</button>
                   ${E.length>0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-batch-fill-area="${a(o.id)}" ${p}>批量填面积</button>`:""}
                   ${d.length>0&&g.length>0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-fill-missing-floors="${a(o.id)}" ${p}>补齐缺失 ${g.length} 层</button>`:""}
                   ${d.length>0&&b===0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-open-batch-modal="1" ${p}>批量替换底图</button>`:""}
                 </div>`:""}
        </div>
        ${d.length?`<button type="button" class="pacom-btn" data-open-new-floor="1" ${p}>新增楼层</button>`:""}
        ${f?`<label class="pacom-btn pacom-btn--primary dep-project-upload" style="opacity:${!l||!m.spatial?"0.45":"1"};">
                 <span>上传 ${a(f.name)} 底图</span>
                 <input type="file" class="dep-project-file-input" name="singleMissingPlan_${a(f.id)}" accept="image/*" data-upload-floor="${a(f.id)}" ${p} />
               </label>`:b>1?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-batch-modal="1" ${p}>批量上传底图</button>`:""}
      </div>
    </div>

    ${d.length===0?`
        <div class="dep-empty-card">
          <div class="dep-empty-icon">${se("layers",20)}</div>
          <strong class="dep-empty-title">${a(o.name)} 暂无楼层</strong>
          <span class="pacom-row-sub">先添加需要管理的楼层，再上传对应的平面底图。</span>
          <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-floor="1" ${p}>新增楼层</button>
        </div>`:`
        <div class="pacom-log-toolbar">
          <div class="pacom-log-filters">
            <div class="pacom-tabs" role="tablist" aria-label="楼层筛选">
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorListFilter==="all"}" data-floor-list-filter="all">全部 ${d.length}</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorListFilter==="missing_plan"}" data-floor-list-filter="missing_plan">缺底图 ${b}</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorListFilter==="missing_zone"}" data-floor-list-filter="missing_zone">缺功能区 ${h}</button>
            </div>
            <input class="pacom-input" name="floorListSearch" style="width:220px;" data-floor-list-search placeholder="搜索楼层或功能区…" value="${a(e.floorListSearch)}" aria-label="搜索楼层或功能区" />
          </div>
        </div>

        ${e.batchAreaOpen?`<form data-apply-batch-area="${a(o.id)}" class="pacom-card" style="padding:14px 16px; gap:10px;">
                 <div style="display:flex; align-items:flex-end; justify-content:space-between; gap:12px; flex-wrap:wrap;">
                   <div style="display:flex; align-items:flex-end; gap:14px; flex-wrap:wrap;">
                     <label class="dep-field" style="width:190px;">
                       <span class="dep-field-label">标准层面积 (m²)</span>
                       <input class="pacom-input" name="batchStdArea" type="number" step="0.1" min="1" placeholder="填写实际标准层面积" required ${p} />
                     </label>
                     <div style="display:flex; align-items:center; gap:14px; padding-bottom:6px; font-size:13px; color:var(--pacom-text-secondary); flex-wrap:wrap;">
                       <label style="display:inline-flex; align-items:center; gap:6px; cursor:pointer;"><input type="checkbox" name="incBelow" data-batch-area-opt="below" ${e.batchAreaIncludeBelow?"checked":""} />包含地下层</label>
                       <label style="display:inline-flex; align-items:center; gap:6px; cursor:pointer;"><input type="checkbox" name="incRoof" data-batch-area-opt="roof" ${e.batchAreaIncludeRoof?"checked":""} />包含屋面层 (RF)</label>
                     </div>
                   </div>
                   <div style="display:inline-flex; gap:8px;">
                     <button type="button" class="pacom-btn pacom-btn--sm" data-close-batch-area="1">取消</button>
                     <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${I.length===0||!l||!m.spatial?"disabled":""}>应用至 ${I.length} 个空缺层</button>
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
                ${y.length===0?'<tr><td colspan="6"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>当前筛选无匹配楼层</strong><span>可切换回「全部」查看已建楼层。</span></div></td></tr>':y.map(c=>{const _=e.tree.zones.filter(k=>k.floorId===c.id);return`
                            <tr style="cursor:pointer;" data-drill-floor="${a(c.id)}">
                              <td>
                                <div style="display:inline-flex; align-items:center; gap:8px;">
                                  <span class="pacom-dot ${c.plan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                  <strong>${a(c.name)}</strong>
                                </div>
                              </td>
                              <td><span class="pacom-row-sub">${c.areaSqm?`${c.areaSqm} m²`:"—"}</span></td>
                              <td><div class="dep-project-boundary-summary">${c.managementBoundary?.mode==="partial"?`<span>部分区域</span><span class="pacom-row-sub">${a(c.managementBoundary.areaName)}</span>${Gt(c)?'<span class="pacom-badge pacom-badge--warning">边界待复核</span>':""}`:"<span>整层</span>"}</div></td>
                              <td>
                                <div style="display:inline-flex; align-items:center; gap:8px;">
                                  ${c.plan?`<button type="button" class="dep-floor-thumb" data-open-lightbox="1" data-lb-title="${a(o.name)} ${a(c.name)} 平面底图" data-lb-src="${a(c.plan.imageUrl)}" title="查看大图"><img src="${a(c.plan.imageUrl)}" alt="${a(c.name)}" /></button>
                                         <span class="pacom-badge ${e.planChangeAlerts[c.id]?"pacom-badge--warning":"pacom-badge--online"}">${e.planChangeAlerts[c.id]?"换图待核对":"已就绪"}</span>`:'<span class="pacom-badge pacom-badge--warning">待上传</span>'}
                                  <label class="pacom-btn pacom-btn--ghost pacom-btn--sm dep-project-upload" data-stop-row="1" style="opacity:${!l||!m.spatial?"0.45":"1"};">
                                    <span>${c.plan?"替换":"上传"}</span>
                                    <input type="file" class="dep-project-file-input" name="floorPlan_${a(c.id)}" accept="image/*" data-upload-floor="${a(c.id)}" ${p} />
                                  </label>
                                </div>
                              </td>
                              <td>
                                ${_.length>0?`<span>${_.length} 区</span> <span class="pacom-row-sub" style="margin-left:4px;">${a(_.slice(0,2).map(k=>k.name.replace(new RegExp(`^${c.name}\\s*`,"i"),"")).join("、"))}${_.length>2?"…":""}</span>`:'<span class="pacom-row-sub">未划分</span>'}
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
            <span>显示 ${y.length} / ${d.length} 层 ｜ 已传底图 ${d.length-b} 层</span>
          </div>
        </div>`}
    </div>
  `}function Ho(e,t,n,o,l,m,p){const{canEdit:d,caps:u}=e,b=Ut(d,u.spatial,"待后端空间建档接口对接"),f=Ut(d,u.floorDocs,"待后端工程资料接口对接"),h=e.tree.zones.filter(y=>y.floorId===l.id),g=e.floorDocs.filter(y=>y.floorId===l.id),E=e.floorDevices.filter(y=>y.floorId===l.id),I=o.filter(y=>y.id!==l.id),T=d&&u.spatial;return`
    <div class="dep-project-config dep-project-config--floor">
    <div class="dep-drill-bar">
      <div class="dep-project-heading-copy">
        ${Bs(t.name,n.name,l.name)}
        <div class="dep-project-heading-meta">
          <span class="pacom-row-sub">${l.plan?`底图 v${l.plan.planVersion}`:"待上传底图"} · ${h.length} 个功能区</span>
        </div>
      </div>
      ${l.plan?`<div class="pacom-unified-head-actions">
        <button type="button" class="pacom-btn" data-jump-floor-marking="${a(l.id)}">前往设备标记 →</button>
      </div>`:""}
    </div>

    <div class="dep-floor-workbench">
      <div class="dep-fit-area">${ws(o,l.id,"drill-floor-btn")}${l.plan?xs():""}</div>
      <button type="button" data-floor-inspector class="pacom-btn dep-inspector-switch" aria-expanded="true">收起详情</button>
      ${l.plan?m(l):""}
    <div class="dep-plan-preview-box" ${T?`data-single-floor-drop="${a(l.id)}"`:""}>
      ${l.plan?`<div class="dep-plan-toolbar">
        <button type="button" class="dep-plan-tool-btn" data-open-lightbox="1" data-lb-title="${a(n.name)} ${a(l.name)} 平面底图" data-lb-src="${a(l.plan.imageUrl)}">查看大图</button>
        <label class="dep-plan-tool-btn dep-project-upload" style="opacity:${T?"1":"0.45"};">
          <span>替换底图</span>
          <input type="file" class="dep-project-file-input" name="floorPlanDrop_${a(l.id)}" accept="image/*" data-upload-floor="${a(l.id)}" ${b} />
        </label>
        ${l.managementBoundary?.mode==="partial"||h.some(y=>y.outline)?"":`<button type="button" class="dep-plan-tool-btn" style="color:var(--pacom-status-critical);" data-clear-floor-plan="${a(l.id)}" ${b}>移除底图</button>`}
      </div>`:""}
      ${l.plan?p(l):`<div class="dep-plan-empty-drop">
               <div class="dep-empty-icon">${se("upload",20)}</div>
               <strong style="font-size:14px; font-weight:450; color:var(--pacom-text-primary);">${a(l.name)} 尚未上传平面底图</strong>
               <span class="pacom-row-sub">${T?"拖拽图片到此处，或选择文件。支持 WebP / PNG / JPG。":d?"底图上传功能暂不可用。":"可由具有编辑权限的成员上传底图。"}</span>
               ${T?`<label class="pacom-btn pacom-btn--primary dep-project-upload">
                 <span>选择平面图文件</span>
                 <input type="file" class="dep-project-file-input" name="floorPlanEmpty_${a(l.id)}" accept="image/*" data-upload-floor="${a(l.id)}" ${b} />
               </label>`:""}
             </div>`}
    </div>

    ${l.plan?"":m(l)}
    </div>

    <section class="pacom-section">
      <div class="pacom-section-head">
        <h2 class="pacom-section-title">楼层属性与空间划分</h2>
        <span class="pacom-row-sub">已关联 ${E.length} 台设备 ｜ ${h.length} 个功能区</span>
      </div>
      <div class="pacom-settings-card">
        <div class="pacom-setting-row pacom-setting-row--end">
          <form data-save-floor="${a(l.id)}" style="display:flex; align-items:flex-end; gap:12px; flex-wrap:wrap; flex:1;">
            <label class="dep-field" style="width:120px;">
              <span class="dep-field-label">楼层名称</span>
              <input class="pacom-input" name="fName" value="${a(l.name)}" required ${b} />
            </label>
            <label class="dep-field" style="width:150px;">
              <span class="dep-field-label">建筑面积 (m²)</span>
              <input class="pacom-input" name="fArea" type="number" step="0.1" value="${a(l.areaSqm??"")}" placeholder="选填" ${b} />
            </label>
            <button type="submit" class="pacom-btn" ${b}>保存属性</button>
          </form>
          <button type="button" class="pacom-btn pacom-btn--danger" data-delete-floor="${a(l.id)}" ${!d||!u.spatial||E.length>0?`disabled title="${E.length>0?`已关联 ${E.length} 台设备，请先解绑后再删除`:d?"待后端空间建档接口对接":"当前角色为只读权限"}"`:""}>删除楼层</button>
        </div>

        <div class="pacom-setting-row" style="justify-content:space-between; gap:12px;">
          <div style="display:flex; align-items:center; gap:8px;">
            <div class="pacom-tabs" role="tablist" aria-label="楼层附属配置">
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorDetailTab==="zones"}" data-floor-detail-tab="zones">功能区（${h.length}）</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorDetailTab==="docs"}" data-floor-detail-tab="docs">工程资料（${g.length}）</button>
            </div>
            ${Zt("功能区与工程资料说明","功能区用于按办公区、实验区、会议室等逻辑范围归类设备与策略；跨楼层复用名称和类型，轮廓在各层图纸上分别绘制。")}
          </div>
          ${e.floorDetailTab==="zones"?h.length>0&&I.length>0?`<button type="button" class="pacom-btn" data-open-copy-zones="${a(l.id)}" ${b}>复用至其他层…</button>`:"":`<label class="pacom-btn" style="cursor:${!d||!u.floorDocs?"not-allowed":"pointer"}; opacity:${!d||!u.floorDocs?"0.45":"1"};">
                   <span>+ 关联文件</span>
                   <input type="file" name="attachDoc_${a(l.id)}" accept=".pdf,.xlsx,.xls,.csv,.doc,.docx,.dwg,.png,.jpg,.jpeg,.webp,.txt" data-attach-doc="${a(l.id)}" style="display:none;" ${f} />
                 </label>`}
        </div>

        ${e.floorDetailTab==="zones"?`
              ${h.length===0?`
                  <div class="pacom-setting-row" style="flex-direction:column; align-items:flex-start; gap:10px;">
                    <span class="pacom-row-sub">可用模板批量添加功能区名称，再在图上绘制轮廓。</span>
                    <div style="display:flex; flex-wrap:wrap; gap:8px;">
                      ${Es.map(y=>`<button type="button" class="pacom-btn pacom-btn--sm" data-apply-zone-tpl="${a(y.key)}" data-tpl-floor="${a(l.id)}" ${b}>+ ${a(y.label)}</button>`).join("")}
                    </div>
                  </div>`:h.map(y=>e.editingZoneId===y.id?`
                            <form class="pacom-setting-row" style="gap:10px; justify-content:flex-start; align-items:flex-end;" data-save-edit-zone="${a(y.id)}" data-zone-floor="${a(l.id)}">
                              <label class="dep-field" style="width:220px;">
                                <span class="dep-field-label">功能区名称</span>
                                <input class="pacom-input" name="zName" maxlength="80" value="${a(y.name)}" required ${b} />
                              </label>
                              <label class="dep-field" style="width:140px;">
                                <span class="dep-field-label">空间类型</span>
                                <select class="pacom-select" name="zCat" ${b}>
                                  ${Object.keys(aa).map(c=>`<option value="${c}" ${y.category===c?"selected":""}>${aa[c]}</option>`).join("")}
                                </select>
                              </label>
                              <button type="submit" class="pacom-btn pacom-btn--primary" ${b}>保存</button>
                              <button type="button" class="pacom-btn" data-cancel-edit-zone="1">取消</button>
                            </form>`:`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">${a(y.name)} <span class="pacom-badge pacom-badge--neutral">${a(aa[y.category]??y.category)}</span></span><span class="pacom-row-sub">${y.outline?la(y,l)?"轮廓待复核":"已绘制轮廓":"待绘制"}</span>
                              </div>
                              <div class="pacom-setting-control">
                                ${l.plan?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-zone-list-draw="${a(y.id)}" ${Gt(l)?'disabled title="请先复核管理边界"':b}>${y.outline?la(y,l)?"复核轮廓":"编辑轮廓":"绘制轮廓"}</button>`:""}
                                <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-zone="${a(y.id)}" ${b}>编辑资料</button>
                                <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-zone="${a(y.id)}" ${b}>删除</button>
                              </div>
                            </div>`).join("")}
              <form class="pacom-setting-row" style="gap:10px; justify-content:flex-start; align-items:flex-end;" data-add-zone="${a(l.id)}">
                <label class="dep-field" style="width:240px;">
                  <span class="dep-field-label">新增功能区</span>
                  <input class="pacom-input" name="zoneName" maxlength="80" placeholder="如：${a(l.name)} 东侧实验区" required ${b} />
                </label>
                <label class="dep-field" style="width:140px;">
                  <span class="dep-field-label">空间类型</span>
                  <select class="pacom-select" name="zoneCat" ${b}>
                    ${Object.keys(aa).map(y=>`<option value="${y}">${aa[y]}</option>`).join("")}
                  </select>
                </label>
                <button type="submit" class="pacom-btn" ${b}>+ 添加功能区</button>
              </form>`:g.length===0?'<div class="pacom-setting-row"><span class="pacom-row-sub">本层暂无关联竣工图纸或设备手册，可点击右上角「+ 关联文件」挂载。</span></div>':g.map(y=>`
                    <div class="pacom-setting-row">
                      <div class="pacom-setting-meta">
                        <span class="pacom-setting-title">${a(y.name)}</span>
                        <span class="pacom-row-sub">${a(y.boundScope)} · ${y.planVersion?`关联底图 v${y.planVersion}`:"未记录底图版本"} ｜ ${a(y.size)} ｜ ${a(y.updatedAt)}</span>
                      </div>
                      <div class="pacom-setting-control">
                        <select class="pacom-select" name="docCat_${a(y.id)}" data-doc-category="${a(y.id)}" aria-label="资料分类" style="width:108px;" ${Ut(d,u.manageDocs,"待后端资料分类接口对接")}>
                          ${Fo.map(c=>`<option value="${c}" ${y.category===c?"selected":""}>${c}</option>`).join("")}
                        </select>
                        <button type="button" class="pacom-btn pacom-btn--sm" data-preview-doc="${a(y.id)}">${y.fileUrl?"打开":"查阅"}</button>
                        <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-doc="${a(y.id)}" ${Ut(d,u.manageDocs,"待后端工程资料删除接口对接")}>删除</button>
                      </div>
                    </div>`).join("")}
      </div>
    </section>
    </div>
  `}function En(e,t,n){const o=e.projects.find(p=>p.id===t?.projectId);if(!o)return{level:"overview",projectId:(e.projects.find(d=>d.id===n)??e.projects[0])?.id??""};const l=e.buildings.find(p=>p.id===t?.buildingId&&p.projectId===o.id);if(!l||t?.level==="overview")return{level:"overview",projectId:o.id};const m=e.floors.find(p=>p.id===t?.floorId&&p.buildingId===l.id);return!m||t?.level!=="floor"?{level:"building",projectId:o.id,buildingId:l.id}:{level:"floor",projectId:o.id,buildingId:l.id,floorId:m.id}}function wa(e,t){e.selected=t,e.insertAfter=void 0;const n=e.vertices[t];n&&(e.cursor={...n})}function Wo(e,{floor:t,zones:n}){const o=n.find(l=>l.id===e.id);return(!e.id||!!o)&&e.revision===(o?.revision??0)&&e.planVersion===t.plan?.planVersion&&e.boundaryRevision===(t.managementBoundary?.revision??0)}const ta=e=>Math.round(Math.max(0,Math.min(1,e))*1e4)/1e4,Zo={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},Za=e=>`left:${e.x*100}%;top:${e.y*100}%`;function Go(){const e=new Map,t=new Map;function n(m,p){if(!m.plan)return;const d=structuredClone(p?.outline?.vertices??[]);e.set(m.id,{id:p?.id,name:p?.name??"",category:p?.category??"office",revision:p?.revision??0,planVersion:m.plan.planVersion,boundaryRevision:m.managementBoundary?.revision??0,vertices:d,history:[],selected:-1,cursor:d.at(-1)??{x:.5,y:.5},saving:!1,error:""}),p&&t.set(m.id,p.id)}function o(m){const{floor:p,zones:d,devices:u,canWrite:b}=m;if(!p.plan)return"";const f=e.get(p.id),h=f&&b(f.id)?f:void 0,g=d.find(_=>_.id===t.get(p.id)),E=Gt(p),I=!!(h&&(h.conflict||!Wo(h,m))),T=!!h&&!I,y=d.filter(_=>_.outline).length,c=h?.saving?" disabled":"";return`<section class="dep-zone-studio" data-zone-workspace="${a(p.id)}" aria-label="楼层功能区图纸">
      <div class="dep-zone-tools">
        ${h?`<strong>${h.id?"编辑功能区":"绘制功能区"}</strong>`:`${d.length>6?'<input class="pacom-input" type="search" placeholder="搜索功能区" aria-label="搜索本层功能区" data-zone-search>':""}<label class="dep-zone-choice">功能区
          <select class="pacom-select" data-zone-choice>
            <option value="">全部功能区（${d.length}）</option>
            ${d.map(_=>`<option value="${a(_.id)}"${_.id===g?.id?" selected":""}>${a(_.name)}${_.outline?la(_,p)?" · 待复核":"":" · 待绘制"}</option>`).join("")}
          </select></label>
          ${g&&b(g.id)?`<button type="button" class="pacom-btn" data-zone-edit${E?" disabled":""}>${g.outline?la(g,p)?"复核轮廓":"编辑轮廓":"绘制轮廓"}</button>
            <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-remove>删除功能区</button>`:""}
          ${b()?`<button type="button" class="pacom-btn" data-zone-new${E?" disabled":""}>绘制功能区</button>`:""}`}
      </div>
      ${T?`<div class="dep-zone-tools">
        <label class="dep-boundary-field"><span>功能区名称</span><input class="pacom-input" maxlength="80" data-zone-name value="${a(h.name)}"${c}></label>
        <label class="dep-boundary-field"><span>空间类型</span><select class="pacom-select" data-zone-type${c}>${Object.entries(aa).map(([_,k])=>`<option value="${_}"${h.category===_?" selected":""}>${k}</option>`).join("")}</select></label>
      </div>`:""}
      <div class="dep-zone-paper"><div class="dep-zone-image">
        <img src="${a(p.plan.imageUrl)}" alt="${a(p.name)} 平面底图" draggable="false">
        ${Bn(p,d,{selectedId:g?.id,omitId:T?h.id:void 0,action:h?void 0:"pick-zone",labels:!h})}
        ${u.filter(_=>_.floorId===p.id&&_.planPoint).map(_=>`<span class="dep-zone-device" data-zone-device="${a(_.id)}" style="${Za(_.planPoint)}" title="${a(_.name)}"></span>`).join("")}
        ${T?`<div class="dep-zone-draw" data-zone-canvas tabindex="0" aria-label="功能区图纸。方向键移动光标，回车落点。">
          <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true"><polygon class="plan-zone-shape is-selected" data-zone-line /></svg>
          <div data-zone-handles aria-hidden="true"></div><span class="dep-zone-cursor" data-zone-cursor></span>
        </div>`:""}
      </div></div>
      ${I?`<p role="status">图纸、边界或功能区已更新。请重新载入后核对轮廓。</p>
        <div class="dep-zone-tools"><button type="button" class="pacom-btn" data-zone-reload>载入最新图纸</button><button type="button" class="pacom-btn" data-zone-cancel>取消</button></div>`:""}
      ${T?`<p class="pacom-row-sub">沿边线依次点选顶点。可拖动顶点，或选中顶点后在图上点选新位置。键盘用方向键移动，回车落点。</p>
        <div class="dep-zone-tools">
          <select class="pacom-select" data-zone-vertex aria-label="选择要编辑的顶点"${c}></select>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-insert${c}>在其后加点</button>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-drop-vertex${c}>删除顶点</button>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-undo${c}>撤销</button>
          <span class="pacom-row-sub" data-zone-count aria-live="polite"></span>
        </div>
        <p class="dep-boundary-error" role="status" data-zone-error></p>
        <div class="dep-zone-tools dep-zone-commit"><button type="button" class="pacom-btn" data-zone-cancel${c}>取消</button>
          <button type="button" class="pacom-btn pacom-btn--primary" data-zone-save>${h.saving?"保存中…":"保存功能区"}</button></div>`:!I&&(E||y<d.length)?`<p class="pacom-row-sub">${E?"请先在管理边界中复核新图纸，再编辑功能区。":`本层有 ${d.length-y} 个功能区待绘制。`}</p>`:""}
    </section>`}function l(m,p,d){const{floor:u,zones:b}=p,f=m.querySelector("[data-zone-workspace]");if(!f||f.dataset.zoneWorkspace!==u.id)return;const h=S=>f.querySelector(S),g=S=>{f.isConnected&&(f.outerHTML=o(p),l(m,p,d),m.querySelector(S)?.focus())},E=S=>{t.set(u.id,S),g("[data-zone-choice]")};h("[data-zone-search]")?.addEventListener("input",S=>{const M=S.currentTarget.value.trim().toLowerCase();f.querySelectorAll("[data-zone-choice] option").forEach(q=>{q.hidden=!!q.value&&!q.text.toLowerCase().includes(M)})}),h("[data-zone-choice]")?.addEventListener("change",S=>E(S.currentTarget.value)),f.querySelectorAll("[data-pick-zone]").forEach(S=>S.addEventListener("click",()=>E(S.dataset.pickZone)));const I=b.find(S=>S.id===t.get(u.id));h("[data-zone-new]")?.addEventListener("click",()=>{n(u),g("[data-zone-name]")}),h("[data-zone-edit]")?.addEventListener("click",()=>{n(u,I),g("[data-zone-name]")}),h("[data-zone-remove]")?.addEventListener("click",()=>{I&&d.remove(I)}),h("[data-zone-cancel]")?.addEventListener("click",()=>{e.delete(u.id),g("[data-zone-choice]")}),h("[data-zone-reload]")?.addEventListener("click",async()=>{e.delete(u.id),await d.reload()});const T=e.get(u.id),y=h("[data-zone-canvas]");if(!T||!y)return;const c=T,_=h("[data-zone-vertex]"),k=h("[data-zone-save]"),R=h("[data-zone-name]"),L=h("[data-zone-type]"),le=h("[data-zone-drop-vertex]"),ie=h("[data-zone-insert]"),Se=h("[data-zone-undo]"),pe=h("[data-zone-handles]"),oe=h("[data-zone-line]"),K=h("[data-zone-cursor]"),ce=h("[data-zone-error]"),ke=h("[data-zone-count]");function O(S){oe.setAttribute("points",qn(S)),pe.innerHTML=S.map((M,q)=>`<i class="dep-zone-handle${q===c.selected?" is-selected":""}" style="${Za(M)}"></i>`).join(""),K.style.cssText=Za(c.cursor)}function Y(){O(c.vertices);const S=c.insertAfter===void 0?"新增顶点":`在顶点 ${c.insertAfter+1} 后新增`;_.innerHTML=`<option value="-1">${S}</option>`+c.vertices.map((q,N)=>`<option value="${N}">顶点 ${N+1}</option>`).join(""),_.value=String(c.selected),le.disabled=c.saving||c.selected<0,ie.disabled=le.disabled||c.vertices.length>=Sa,Se.disabled=c.saving||!c.history.length,ke.textContent=`${c.vertices.length} 个顶点`;const M=Js(u,b,c.vertices,c.id);ce.textContent=c.error||(c.vertices.length>=3?M:""),ce.hidden=!ce.textContent,k.disabled=c.saving||!c.name.trim()||!!M}function ye(S,M){c.history.push(c.vertices),c.vertices=S,wa(c,M),c.error="",Y()}function be(S){if(!c.saving)if(c.cursor=S,c.selected>=0){const M=c.vertices[c.selected];(M.x!==S.x||M.y!==S.y)&&ye(c.vertices.map((q,N)=>N===c.selected?S:q),c.selected)}else if(c.vertices.length<Sa){const M=[...c.vertices];M.splice(c.insertAfter===void 0?M.length:c.insertAfter+1,0,S),ye(M,-1)}else c.error=`最多可绘制 ${Sa} 个顶点。`,Y()}const P=S=>{const M=y.getBoundingClientRect();return{x:ta((S.clientX-M.left)/M.width),y:ta((S.clientY-M.top)/M.height)}};let Z;y.addEventListener("pointerdown",S=>{if(S.button!==0||c.saving||Z)return;S.preventDefault(),y.focus({preventScroll:!0});const M=P(S),q=y.getBoundingClientRect();let N=-1,xe=S.pointerType==="touch"?13:8;c.vertices.forEach(($,J)=>{const ee=Math.hypot((M.x-$.x)*q.width,(M.y-$.y)*q.height);ee<xe&&(N=J,xe=ee)}),N>=0&&wa(c,N),Z={id:S.pointerId,vertex:N,x:S.clientX,y:S.clientY},y.setPointerCapture(S.pointerId),Y()}),y.addEventListener("pointermove",S=>{if(Z?.id!==S.pointerId||Z.vertex<0)return;const M=P(S);O(c.vertices.map((q,N)=>N===Z.vertex?M:q))}),y.addEventListener("pointerup",S=>{if(Z?.id!==S.pointerId)return;const M=Math.hypot(S.clientX-Z.x,S.clientY-Z.y)>2;Z.vertex<0||M?be(P(S)):Y(),Z=void 0}),y.addEventListener("pointercancel",()=>{Z=void 0,Y()}),y.addEventListener("keydown",S=>{if(c.saving)return;const M=Zo[S.key];if(M){S.preventDefault();const q=S.shiftKey?.05:.01;c.cursor={x:ta(c.cursor.x+M[0]*q),y:ta(c.cursor.y+M[1]*q)},K.style.cssText=Za(c.cursor)}else(S.key==="Enter"||S.key===" ")&&(S.preventDefault(),be({...c.cursor}))}),_.addEventListener("change",()=>{wa(c,Number(_.value)),Y(),y.focus()}),R.addEventListener("input",()=>{c.name=R.value,Y()}),L.addEventListener("change",()=>{c.category=L.value}),ie.addEventListener("click",()=>{const S=c.selected,M=c.vertices[S],q=c.vertices[(S+1)%c.vertices.length];wa(c,-1),c.insertAfter=S,c.cursor={x:ta((M.x+q.x)/2),y:ta((M.y+q.y)/2)},Y(),y.focus()}),le.addEventListener("click",()=>{ye(c.vertices.filter((S,M)=>M!==c.selected),-1),y.focus()}),Se.addEventListener("click",()=>{c.vertices=c.history.pop(),wa(c,-1),c.error="",Y(),y.focus()}),k.addEventListener("click",async()=>{if(!(k.disabled||c.saving)){c.saving=!0;for(const S of f.querySelectorAll("input,select,button"))S.disabled=!0;k.textContent="保存中…";try{const S=await d.save({id:c.id,name:c.name.trim(),category:c.category,floorId:u.id,expectedRevision:c.revision,drawing:{vertices:structuredClone(c.vertices),expectedPlanVersion:c.planVersion,expectedBoundaryRevision:c.boundaryRevision}});e.get(u.id)===c&&e.delete(u.id),t.set(u.id,S.id),d.saved(S)}catch(S){c.saving=!1,c.conflict=[404,409,412].includes(Number(S?.status))||/^(404|409|412) /.test(String(S instanceof Error?S.message:S)),c.error=(S instanceof Error?S.message:String(S)).replace(/^\d{3} [A-Z_]+: /,""),f.isConnected?g(c.conflict?"[data-zone-reload]":"[data-zone-name]"):m.querySelector("[data-zone-workspace]")?.dataset.zoneWorkspace===u.id&&await d.reload()}}}),Y()}return{render:o,bind:l,open(m,p){e.has(m.id)||n(m,p)},removed(m,p){e.get(m)?.id===p&&e.delete(m),t.get(m)===p&&t.delete(m)}}}const Ga=e=>Math.round(Math.max(0,Math.min(1,e))*1e4)/1e4;function Ps(e,t){const n=e.map(({x:p,y:d})=>`${p*1e3},${d*1e3}`).join(" "),o=e.length>=3?`<polygon class="dep-boundary-outline" points="${n}"/>`:`<polyline class="dep-boundary-outline" points="${n}"/>`,l=e.map(({x:p,y:d})=>`<circle class="dep-boundary-vertex" cx="${p*1e3}" cy="${d*1e3}" r="7" />`).join(""),m=t?`<circle class="dep-boundary-cursor" cx="${t.x*1e3}" cy="${t.y*1e3}" r="12" />`:"";return o+l+m}function Xa(e){return!e.saving&&(e.mode==="whole"||e.areaName.trim().length>0&&e.areaName.trim().length<=80&&Mn(e.vertices))}function ps(e){const t=e.managementBoundary,n=t?.mode==="partial"?structuredClone(t.vertices):[];return{expectedPlanVersion:e.plan?.planVersion??0,expectedBoundaryRevision:t?.revision??0,mode:e.plan?"partial":"whole",areaName:t?.mode==="partial"?t.areaName:"",vertices:structuredClone(n),saving:!1,error:""}}function Ts(e,t){return t.expectedPlanVersion===(e.plan?.planVersion??0)&&t.expectedBoundaryRevision===(e.managementBoundary?.revision??0)}function Yo(e,t){if(!Ts(e,t))return`<div class="dep-boundary-editor">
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
          <svg data-boundary-canvas viewBox="0 0 1000 1000" preserveAspectRatio="none" tabindex="0" aria-label="管理边界图纸。方向键移动，回车添加顶点。">${Ps(t.vertices)}</svg>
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
      <button type="button" class="pacom-btn pacom-btn--primary" data-boundary-save${Xa(t)?"":" disabled"}>${t.saving?"保存中…":"保存管理边界"}</button>
    </div>
  </div>`}function Ko(){const e=new Map;function t(o,l){const m=o.managementBoundary,p=l?e.get(o.id):void 0,d=Gt(o),u=m?.mode==="partial"?`${m.areaName} · 部分区域${d?" · 待复核":""}`:"整层";return`<section class="pacom-settings-card dep-boundary-panel" data-floor-management-boundary="${a(o.id)}" data-boundary-plan-version="${o.plan?.planVersion??0}" data-boundary-revision="${m?.revision??0}" aria-label="管理边界">
      <div class="dep-boundary-heading">
        <div>
          <h3>管理边界</h3>
          <p class="pacom-row-sub">${a(u)}</p>
        </div>
        ${!p&&l&&o.plan?`<button type="button" class="pacom-btn" data-boundary-open>${d?"复核边界":"设置边界"}</button>`:""}
      </div>
      ${o.plan?"":'<p class="pacom-row-sub">上传楼层图后可设置部分区域。</p>'}
      ${d&&!p?'<p class="pacom-row-sub">图纸已更换，复核前暂停设备与灯点落图。</p>':""}
      ${p?Yo(o,p):""}
    </section>`}function n(o,l,m,p){const d=o.querySelector("[data-floor-management-boundary]");if(!d||d.dataset.floorManagementBoundary!==l.id||!m)return;function u(R){d?.isConnected&&(d.outerHTML=t(l,m),n(o,l,m,p),R&&o.querySelector(R)?.focus())}d.querySelector("[data-boundary-open]")?.addEventListener("click",()=>{e.set(l.id,ps(l)),u("[data-boundary-mode]")}),d.querySelector("[data-boundary-reset]")?.addEventListener("click",()=>{e.set(l.id,ps(l)),u("[data-boundary-mode]")}),d.querySelector("[data-boundary-cancel]")?.addEventListener("click",()=>{e.delete(l.id),u("[data-boundary-open]")});const b=e.get(l.id);if(!b||!Ts(l,b))return;const f=b,h=d.querySelector("[data-boundary-canvas]"),g=d.querySelector("[data-boundary-save]"),E=d.querySelector("[data-boundary-undo]"),I=d.querySelector("[data-boundary-count]"),T=d.querySelector("[data-boundary-error]");let y=f.vertices.at(-1)??{x:.5,y:.5},c=!1;function _(){h&&(h.innerHTML=Ps(f.vertices,c?y:void 0)),g&&(g.disabled=!Xa(f)),E&&(E.disabled=!f.vertices.length||f.saving),I&&(I.textContent=`${f.vertices.length} 个顶点`),T&&(T.textContent=f.error,T.hidden=!f.error)}function k(R){f.saving||(f.vertices.length>=Sa?f.error=`边界最多可添加 ${Sa} 个顶点。`:(f.vertices.push(R),f.error=f.vertices.length>=3&&!Mn(f.vertices)?"边线交叉、重合或无法围成有效区域。请撤销上一步或继续调整。":""),_())}d.querySelector("[data-boundary-mode]")?.addEventListener("change",R=>{f.mode=R.currentTarget.value==="whole"?"whole":"partial",f.error="",u("[data-boundary-mode]")}),d.querySelector("[data-boundary-name]")?.addEventListener("input",R=>{f.areaName=R.currentTarget.value,g&&(g.disabled=!Xa(f))}),d.querySelector("[data-boundary-redraw]")?.addEventListener("click",()=>{f.vertices=[],f.error="",_(),h?.focus()}),E?.addEventListener("click",()=>{f.vertices.pop(),f.error=f.vertices.length>=3&&!Mn(f.vertices)?"请继续调整边界顶点。":"",_(),E.disabled&&h?.focus()}),h?.addEventListener("click",R=>{const L=h.getBoundingClientRect();!L.width||!L.height||(y={x:Ga((R.clientX-L.left)/L.width),y:Ga((R.clientY-L.top)/L.height)},k(y))}),h?.addEventListener("focus",()=>{c=!0,_()}),h?.addEventListener("blur",()=>{c=!1,_()}),h?.addEventListener("keydown",R=>{if(f.saving)return;if(R.key==="Enter"||R.key===" "){R.preventDefault(),k({...y});return}const le={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[R.key];if(!le)return;R.preventDefault();const ie=R.shiftKey?.05:.01;y={x:Ga(y.x+le[0]*ie),y:Ga(y.y+le[1]*ie)},_()}),g?.addEventListener("click",async()=>{if(!Xa(f))return;f.saving=!0,u();let R;try{R=await p({floorId:l.id,expectedPlanVersion:f.expectedPlanVersion,expectedBoundaryRevision:f.expectedBoundaryRevision,boundary:f.mode==="whole"?{mode:"whole"}:{mode:"partial",areaName:f.areaName.trim(),vertices:structuredClone(f.vertices)}}),e.get(l.id)===f&&e.delete(l.id)}catch(pe){f.error=(pe instanceof Error?pe.message:String(pe)).replace(/^\d{3} [A-Z_]+: /,""),f.saving=!1}const L=o.querySelector("[data-floor-management-boundary]");if(!L||L.dataset.floorManagementBoundary!==l.id)return;const le=Number(L.dataset.boundaryPlanVersion),ie=Number(L.dataset.boundaryRevision);if(le!==f.expectedPlanVersion||ie!==f.expectedBoundaryRevision&&ie!==R?.managementBoundary?.revision)return;const Se=R??l;L.outerHTML=t(Se,m),n(o,Se,m,p),o.querySelector(R?"[data-boundary-open]":"[data-boundary-save]")?.focus()})}return{render:t,bind:n}}function Ft(e,t,n){return e?t?"":`disabled title="${a(n)}"`:'disabled title="当前角色为只读权限"'}function us(e){const t=new FormData(e),n=t.get("bFloorMode");return{name:String(t.get("bName")??"").trim(),area:String(t.get("bArea")??"").trim(),stdFloorArea:String(t.get("bStdFloorArea")??"").trim(),above:String(t.get("bAbove")??"").trim(),below:String(t.get("bBelow")??"").trim(),hasRoof:t.has("bRoof"),floorMode:n==="whole"||n==="selected"?n:"",selectedFloors:String(t.get("bSelectedFloors")??"").trim()}}const Rs="pacom.web.deployState.v1";function Xo(){try{if(typeof sessionStorage<"u"){const e=sessionStorage.getItem(Rs);if(e)return JSON.parse(e)}}catch{}return{}}async function Jo(e,t,n){let o=n;const l=Lo(t),m=To(),p=Ko(),d=Go(),u=Xo(),b=new URLSearchParams(window.location.hash.split("?")[1]??""),f=b.get("sec"),h=b.get("floor");let g=f?f==="floorplan"||f==="devices"?"device_marking":f==="inventory"?"device_list":f==="groups"?"device_groups":f==="network"||f==="network_topo"?"device_network":f==="connections"?"connections":f==="overview"||f==="acceptance"?"acceptance":"project_config":u.activeNav??"project_config",E=f==="floors"?"floor":!f&&u.projectDrill?u.projectDrill:"overview",I=ia(),T=!1,y=!0,c=g,_="",k=Ja(await t.getSpatialTree(),o.scope),R=[];const L=new Map;let le=[],ie={};const Se=()=>({version:0,dirty:!0,lastSyncedAt:null});let pe=Se(),oe={};const K=new Map;let ce=[],ke=[],O=[],Y=[],ye={},be={},P={},Z={},S=new Set;const M=new Map;let q=0,N=!1;const xe=I.level!=="all-projects"?I.projectId:"",$=I.level==="building"||I.level==="floor"?I.buildingId:"",J=I.level==="floor"?I.floorId:"",ee=h?k.floors.find(x=>x.id===h):null,je=ee?k.buildings.find(x=>x.id===ee.buildingId):null,U=!!(h&&(!je||!k.projects.some(x=>x.id===je.projectId)));U&&(g="project_config",E="overview");let V=(U?void 0:je?.projectId)??(xe&&k.projects.some(x=>x.id===xe)?xe:u.activeProjectId&&k.projects.some(x=>x.id===u.activeProjectId)?u.activeProjectId:k.projects[0]?.id??""),X=(U?void 0:je?.id)??($&&k.buildings.some(x=>x.id===$&&x.projectId===V)?$:u.activeBuildingId&&k.buildings.some(x=>x.id===u.activeBuildingId&&x.projectId===V)?u.activeBuildingId:k.buildings.find(x=>x.projectId===V)?.id??""),G=(U?void 0:ee?.id)??(J&&k.floors.some(x=>x.id===J&&x.buildingId===X)?J:u.activeFloorId&&k.floors.some(x=>x.id===u.activeFloorId&&x.buildingId===X)?u.activeFloorId:""),C="all",z="",ve=u.projectLocation;const B=new Map;let ae,Le=!1,$e=!1,We=!1,Je=!1,ht="zones",st=null,Xe="device",He="",It="",H="all",de=!1,Q=!1,D="binding",j=null,te=null;const we=new Map;let ge=!1,Ee=!1,Ie=1,he=0,Ze=0,St="list",da="",sn=null,pa="",Ea="all",on="all",Tn="mesh",ln=[],Rn="list",ua="",cn="all",Et=null,vt=null,rn=null,bt=!1,dn="checks",_n="active",pn=!1,pt=null,_e="",rt=null,ja=b.get("new")==="project"&&o.scope.canEditDeployment&&l.spatial,La=null,Ma=null,Fa=!1,Dt=!1,Aa=null,un,zt=!1,Ca=!1,qa=null,Da=null,za=!1,mn=null,Bt=!1,ma=!1,yt=[],Pt=!1,ga=[];const va=u.markingOrigin;if(g==="device_marking"&&(!f||h===u.activeFloorId)&&va?.userId===o.userId&&va.orgId===t.getActiveOrganizationId?.()&&va.level==="floor"&&va.projectId===V){const x=En(k,va,V),F=k.floors.find(me=>me.id===x.floorId&&o.scope.allowedFloorIds.includes(me.id));F&&(rt={nav:"project_config",label:`${F.name} 配置`,projectOrigin:x})}let ba=null,jt=new Set,Ba=!1,tt=null,fa=null,gn=null,Pa=!1,ha="",ut=null,Kt=!1,ya="",Ta=null,dt=null,Tt=null,Be="",lt="",Lt=null;function at(x){lt="",Lt=null,g==="device_marking"?(It=x,Be=""):(Be=x,It="")}function Ue(x,F=null){Be="",It="",lt=it(x),Lt=F}function Ns(){if(g==="project_config"&&(ve=En(k,{level:E,projectId:V,buildingId:X,floorId:G},V)),!U&&h&&window.location.hash.startsWith("#deployment?")){const x=g==="device_marking"?"floorplan":g==="project_config"&&E==="floor"?"floors":"",F=x&&G?`#deployment?sec=${x}&floor=${encodeURIComponent(G)}`:"#deployment";F!==window.location.hash&&history.replaceState(history.state,"",F)}try{typeof sessionStorage<"u"&&sessionStorage.setItem(Rs,JSON.stringify({activeNav:g,projectDrill:E,activeProjectId:V,activeBuildingId:X,activeFloorId:G,projectLocation:ve,markingOrigin:g==="device_marking"&&rt?.projectOrigin?{...rt.projectOrigin,userId:o.userId,orgId:t.getActiveOrganizationId?.()}:void 0}))}catch{}}function ft(x){if(!x){te=null;return}const F=we.get(x.id);if(F){te={...F.draft};return}const me=R.filter(fe=>fe.category==="gateway");te={deviceId:x.id,gatewayId:x.hardwareBinding?.gatewayId??(x.category==="gateway"?x.id:me[0]?.id??""),protocol:x.hardwareBinding?.protocol??An[0],networkAddress:x.hardwareBinding?.networkAddress??"",portOrChannel:x.hardwareBinding?.portOrChannel??"",modbusUnitId:String(x.hardwareBinding?.modbusUnitId??""),physicalInstalled:x.physicalInstalled}}function $t(x){return[...k.floors.filter(F=>F.buildingId===x)].sort((F,me)=>Wa(me.name)-Wa(F.name))}function vn(x){if(!x)return"未分配功能区";const F=k.zones.find(fe=>fe.id===x);if(!F)return x;const me=k.floors.find(fe=>fe.id===F.floorId);return me?F.name.replace(new RegExp(`^${me.name}\\s*`,"i"),""):F.name}function On(){(e.querySelector("[data-open-batch-modal]")??e.querySelector("[data-toggle-l2-more], [data-project-building-more], [data-bld-more]"))?.focus()}function Me(){if(!Pt){if(ut){const x=ut.batch.id;queueMicrotask(()=>e.querySelector(`[data-open-snapshot="${CSS.escape(x)}"]`)?.focus({preventScroll:!0}))}Bt&&(yt=[],ga=[],queueMicrotask(On)),_e="",ja=!1,La=null,Ma=null,Fa=!1,Dt=!1,Aa=null,un=void 0,qa=null,Da=null,za=!1,mn=null,Bt=!1,ba=null,Ba=!1,tt=null,fa=null,gn=null,Pa=!1,ut=null,Kt=!1,ya="",Ta=null,dt=null}}function Nn(){return!!(ja||Fa||Dt||Da||za||Bt||ba||Ba||tt||fa||Pa||ut||Ta||dt)}function Rt(){if(!((g==="connections"||g==="acceptance")&&(I.level==="all-projects"||k.projects.some(x=>x.id===("projectId"in I?I.projectId:""))))){if(!V){I=gt({level:"all-projects"});return}X&&G?I=gt({level:"floor",projectId:V,buildingId:X,floorId:G}):X?I=gt({level:"building",projectId:V,buildingId:X}):I=gt({level:"project",projectId:V})}}function $a(x){const F=$t(x);if(F.length===0)return"";const me=F.find(Fe=>(L.get(Fe.id)?.length??0)>0);if(me)return me.id;const fe=F.find(Fe=>At(Fe.name)==="1F");if(fe)return fe.id;const Ce=F.filter(Fe=>Fe.kind==="above").sort((Fe,Ye)=>Fe.level-Ye.level);return Ce.length>0?Ce[0].id:F[0].id}function _t(x){const F=k.floors.find(Ce=>Ce.id===x);if(!F)return;G&&G!==F.id&&(j?M.set(G,{selectedId:j,drawerOpen:Q,drawerTab:D}):M.delete(G)),G=F.id,X=F.buildingId;const me=k.buildings.find(Ce=>Ce.id===F.buildingId);me&&(V=me.projectId),Rt();const fe=M.get(F.id);fe?(j=fe.selectedId,Q=fe.drawerOpen,D=fe.drawerTab):(j=null,Q=!1),Ee=!1,st=null,Ie=1,he=0,Ze=0}function Xt(){if(g!=="project_config")return;const x=E==="building"?X:E==="overview"?V:"",F=e.querySelector(".pacom-unified-main");x&&F&&B.set(x,F.scrollTop)}function Vn(x){const F=En(k,x,V);V=F.projectId,X=F.buildingId??"",G=F.floorId??"",E=F.level,ae=F.level==="floor"?{selector:"[data-jump-floor-marking]"}:F.level==="building"?{selector:"[data-switch-drill-building], [data-project-location-current]",scrollTop:B.get(X)}:{selector:"[data-project-config-heading]",scrollTop:B.get(V)}}async function Oe(){const x=++q,F=G;if(!F){R=[],le=[],ie={},pe=Se(),ce=[],ke=[];return}const[me,fe,Ce,Fe,Ye,Ne,ue,Ve]=await Promise.all([t.getFloorDevices(F).catch(()=>[]),t.listLightMarkers?t.listLightMarkers(F).catch(()=>[]):Promise.resolve([]),t.listMeshRoles?t.listMeshRoles(F).catch(()=>({})):Promise.resolve({}),t.getEdgeSyncState?t.getEdgeSyncState(F).catch(Se):Promise.resolve(Se()),t.listDeviceGroups?t.listDeviceGroups(F).catch(()=>[]):Promise.resolve([]),t.listFloorDocs?t.listFloorDocs(F).catch(()=>[]):Promise.resolve([]),t.getFloorFttRecord?t.getFloorFttRecord(F).catch(()=>null):Promise.resolve(null),t.getFloorCurrentSignature?t.getFloorCurrentSignature(F).catch(()=>""):Promise.resolve("")]);if(x!==q||F!==G||(R=me,L.set(F,me),le=fe,ie=Ce,pe=Fe,oe[F]=Fe,ce=Ye,ke=Ne,Ve?be[F]=Ve:delete be[F],ue?Z[F]=ue:delete Z[F],t.getDeviceParams&&await Promise.all(me.map(async Ge=>{const Pe=await t.getDeviceParams(Ge.id).catch(()=>null);Pe&&x===q&&K.set(Ge.id,Pe)})),x!==q||F!==G))return;j&&!R.some(Ge=>Ge.id===j)&&(j=null,Q=!1,ge=!1,te=null);const qe=R.find(Ge=>Ge.id===j);(!te||te.deviceId!==qe?.id)&&ft(qe)}let Un=0,Hn=0;async function Ra(){const x=++Hn,F=I.level==="all-projects"&&g==="connections"?k.projects.map(fe=>fe.id):[V].filter(Boolean),me=(await Promise.all(F.map(fe=>t.listConnections(fe)))).flat();x===Hn&&(O=me)}async function mt(){const x=++Un,F=g==="connections"||g==="acceptance",me=I,fe=k.buildings.filter(ue=>F&&me.level==="all-projects"||(F&&me.level==="project"?ue.projectId===me.projectId:ue.id===X)),Ce=fe.flatMap(ue=>$t(ue.id)).filter(ue=>o.scope.allowedFloorIds.includes(ue.id)),[Fe,Ye]=await Promise.all([Promise.all(fe.map(async ue=>({alerts:await t.listPlanChangeAlerts?.(ue.id)??{},deferred:await t.listDeferredFloorIds?.(ue.id)??[],evidence:await t.listDeliverySnapshotMeta?.(ue.id)??{}}))),Promise.all(Ce.map(async ue=>{const[Ve,qe,Ge,Pe,s]=await Promise.all([t.getFloorDevices(ue.id),t.getEdgeSyncState?.(ue.id),t.getFloorFttRecord?.(ue.id),t.listDeliveryBatches(ue.id),t.getFloorCurrentSignature?.(ue.id)]);return{id:ue.id,devices:Ve,sync:qe,ftt:Ge,deliveries:Pe,signature:s}}))]);if(x!==Un)return;L.clear(),oe={},Z={},P={},S=new Set,ye={},be={};const Ne=new Map;for(const ue of Fe){Object.assign(P,ue.alerts),Object.assign(ye,ue.evidence);for(const Ve of ue.deferred)S.add(Ve)}for(const ue of Ye){L.set(ue.id,ue.devices),ue.sync&&(oe[ue.id]=ue.sync),ue.ftt&&(Z[ue.id]=ue.ftt),ue.signature&&(be[ue.id]=ue.signature);for(const Ve of ue.deliveries)Ve.floorId===ue.id&&Ne.set(Ve.id,Ve)}Y=[...Ne.values()].sort((ue,Ve)=>Ve.frozenAt.localeCompare(ue.frozenAt))}async function Ke(){lt="",Lt=null;const x=await t.getSession().catch(()=>null);x&&(o=x),k=Ja(await t.getSpatialTree(),o.scope);let F=!1;if(k.projects.length===0)V="",X="",G="",E="overview";else{k.projects.some(Ce=>Ce.id===V)||(V=k.projects[0].id,E="overview");const me=k.buildings.filter(Ce=>Ce.projectId===V);me.some(Ce=>Ce.id===X)||(X=me[0]?.id??"",E!=="overview"&&(E="overview"),F=!0),(X?$t(X):[]).some(Ce=>Ce.id===G)||(F=!0,E==="floor"&&(E=X?"building":"overview"))}await Ra(),await mt(),X&&(F||!G)&&(G=$a(X)),Rt(),await Oe(),w()}const Wn=x=>{if(!document.body.contains(e)){document.removeEventListener("keydown",Wn),document.removeEventListener("click",bn),yn?.(),m.destroy();return}if(x.key==="Escape"){if(zt&&Dt)return;Tt?(Tt=null,w()):Nn()?(Me(),w()):bt||vt||Le?(bt=!1,vt=null,Le=!1,w()):T?(T=!1,w(),e.querySelector(".pacom-path-trigger")?.focus()):Ee?(Ee=!1,w()):Q&&Qn();return}if(x.key==="Tab"&&Nn()){const F=e.querySelector(".dep-modal-card");if(!F)return;const me=Array.from(F.querySelectorAll('button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])')).filter(Fe=>Fe.offsetParent!==null);if(me.length===0)return;const fe=me[0],Ce=me[me.length-1];x.shiftKey&&document.activeElement===fe?(x.preventDefault(),Ce.focus()):!x.shiftKey&&document.activeElement===Ce&&(x.preventDefault(),fe.focus())}},bn=x=>{if(!document.body.contains(e)){document.removeEventListener("click",bn);return}const F=x.target;bt&&!F?.closest(".dep-more-wrap")&&(bt=!1,w()),vt&&!F?.closest(".dep-conn-ops")&&(vt=null,w()),Le&&!F?.closest(".dep-l2-more-wrap")&&(Le=!1,w()),T&&!F?.closest('[data-role="global-space-wrap"]')&&(T=!1,w())};document.addEventListener("keydown",Wn),document.addEventListener("click",bn);function _a(){const x=e.querySelector('[data-role="dep-viewport"]');x&&(x.style.transform=`translate(${he}px, ${Ze}px) scale(${Ie})`);const F=e.querySelector('[data-role="dep-zoom-label"]');F&&(F.textContent=`${Math.round(Ie*100)}%`)}let Ot,fn=!1;async function Jt(x,F,me,fe,Ce=!1){if(fn||!o.scope.canEditDeployment||!t.runDeploymentDiagnostic)return;const Ye=(x==="connection_probe"?O.find(ue=>ue.id===F):void 0)?.projectId??k.buildings.find(ue=>ue.id===k.floors.find(Ve=>Ve.id===fe)?.buildingId)?.projectId;if(!Ye||!o.scope.allowedProjectIds.includes(Ye)||fe&&!o.scope.allowedFloorIds.includes(fe))return;const Ne=Ce?Ot?.request:{requestId:crypto.randomUUID(),kind:x,objectId:F,projectId:Ye,floorId:fe,deviceIds:me};if(Ne){fn=!0,Ce||(Ot=void 0),lt="",Be="",w();try{const ue=x==="floor_test"&&fe?be[fe]:void 0,Ve=Ce&&t.getDeploymentDiagnostic?await t.getDeploymentDiagnostic(Ne.requestId,Ne):await t.runDeploymentDiagnostic(Ne),qe=Eo(Ne,Ve,t.mode),Ge=x==="connection_probe"?g==="connections"&&O.some(Pe=>Pe.id===F):x==="floor_test"&&g==="acceptance"?Ka(Mt()).some(Pe=>Pe.id===fe):V===Ye&&G===fe;if(Ge){Ot={request:Ne,receipt:Ve};const s=`${t.mode==="demo"?"演示回执":"设备回执"}：${qe.confirmed} 已确认、${qe.waiting} 待回读、${qe.failed} 失败。`;qe.failed?Ue(s):at(s)}if(x==="floor_test"&&fe&&qe.total&&qe.confirmed===qe.total&&t.recordFloorFttPass){if(!ue||!t.getFloorCurrentSignature||await t.getFloorCurrentSignature(fe)!==ue)throw new Error("楼层配置已变化，请重新发起全层自检");const Pe=await t.recordFloorFttPass(fe,qe.total,{requestId:Ne.requestId,configSignature:ue});Ge&&G===fe&&(Z[fe]=Pe)}}catch(ue){V===Ye&&Ue(`未取得有效设备回执。${it(ue)}`)}finally{fn=!1,w()}}}function Zn(x){Jt("device_test",x.id,[x.id],x.floorId)}async function Gn(x){const F=L.get(x)??[],me=Ht(Mt(),x);if(me.deferred||me.blockers.some(fe=>!fe.includes("FTT"))||!F.length||oe[x]?.dirty||F.some(fe=>!fe.planPoint||!fe.physicalInstalled||!fe.hardwareBinding||fe.connectivity!=="online")){Ue("请先完成本层标记、绑定、现场复核、入网与配置同步。"),w();return}await Jt("floor_test",x,F.map(fe=>fe.id),x)}function Vs(){const x=R.filter(qt),F=[],me=x.filter(qe=>qe.connectivity==="offline"),fe=x.filter(qe=>qe.connectivity==="unknown"||!qe.hardwareBinding&&qe.connectivity!=="offline"),Ce=x.filter(qe=>qe.connectivity==="online"),Fe=x.filter(qe=>!qe.planPoint),Ye=x.filter(qe=>ie[qe.id]?.proxy).length,Ne=x.filter(qe=>ie[qe.id]?.relay).length,ue=x.length?Ne/x.length:0;x.length===0?F.push({level:"warn",title:"本层暂无蓝牙 Mesh 无线节点",detail:"可在「设备标记」中新增网关、传感器或照明面板。"}):(me.length>0&&me.forEach(qe=>F.push({level:"fail",title:`无线节点不可达：${qe.name}`,detail:"建议核查供电及网关距离，必要时在遮挡拐角处增设中继器。",deviceId:qe.id})),fe.length>0&&F.push({level:"warn",title:`尚有 ${fe.length} 台无线节点待绑定入网`,detail:`${fe.map(qe=>qe.name).join("、")} 尚未完成硬件绑定，无法参与组网同步与心跳探测。`,deviceId:fe[0]?.id}),me.length===0&&fe.length===0&&Ce.length>0&&F.push({level:"ok",title:"蓝牙 Mesh 节点全部在线可达",detail:`${Ce.length} 台已绑定无线节点均正常响应心跳。`})),x.length>0&&Ye<1?F.push({level:"warn",title:"缺少代理节点（Proxy）",detail:"建议每层至少开启 1–3 个传感器的 Proxy 功能，便于移动端就近入网。"}):Ye>0&&F.push({level:"ok",title:`代理节点配置合理（${Ye} 个）`,detail:"满足现场移动端多区域快速接入要求。"}),ue>.25&&x.length>=4&&F.push({level:"warn",title:`中继比例偏高（${Math.round(ue*100)}%）`,detail:"建议将 Relay 中继控制在总节点 10% 左右，避免广播风暴。"}),Fe.length>0&&F.push({level:"warn",title:`尚有 ${Fe.length} 台无线节点未完成设备标记`,detail:"请前往「设备标记」补齐平面坐标以便现场施工定位。"}),ln=F;const Ve=F.filter(qe=>qe.level!=="ok").length;at(`已完成无线蓝牙 Mesh 网络体检（检测 ${x.length} 台节点，在线 ${Ce.length} 台，待处理 ${Ve} 项）。`),w()}function Us(){const x=Fe=>`"${String(Fe).replaceAll('"','""')}"`;if(g==="acceptance"){const Fe=Mt(),Ye=k.buildings.find(Pe=>Pe.id===X),Ne=Ka(Fe).filter(Pe=>!Fe.deferredFloorIds.has(Pe.id)),ue=[`[楼层部署门控汇总 - ${Cs(Fe)}]`,["楼层","本期范围","底图状态","设备标记","绑定与物理复核","在线入网","边缘同步","自检FTT","当前交付状态","当前有效版本","阻止项"].join(","),...Ne.map(Pe=>{const s=Ht(Fe,Pe.id),i=Fs(Fe,Pe.id,s);return[Pe.name,s.deferred?"本期不纳入（暂缓）":"纳入本期",s.planAlert?"换图待核对":s.hasPlan?`已就绪(v${Pe.plan?.planVersion??1})`:"待传底图",`${s.placedCount}/${s.deviceCount}`,`${s.boundVerifiedCount}/${s.deviceCount}`,`${s.onlineCount}/${s.deviceCount}`,s.deferred?"本期不纳入":s.deviceCount===0?"未部署":s.syncDirty?"待同步":"已同步",s.deferred?"不适用":s.deviceCount===0?"未部署":s.fttRecord?"已通过":"未自检",i.label,i.currentVersionTag||"—",s.blockers.join(" / ")||"无"].map(x).join(",")}),"","[整栋设备部署明细]",["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),...Ne.flatMap(Pe=>(L.get(Pe.id)??[]).map(s=>[Pe.name,s.name,s.category,vn(s.logicalZoneId),s.planPoint?`${Math.round(s.planPoint.x*100)}%/${Math.round(s.planPoint.y*100)}%`:"未标记",s.hardwareBinding?`${s.hardwareBinding.protocol} ${s.hardwareBinding.networkAddress}`:"未绑定",s.physicalInstalled?"已复核":"待复核",s.connectivity==="online"?"在线":s.connectivity==="unknown"?"待入网":"离线"].map(x).join(","))),"","[交付冻结与阶段留档记录]",["版本标签","所属楼层","核验进度","原始动作状态","当前有效性","所属楼层当前有效版本","记录人","签收/退回人","时间","备注"].join(","),...Y.filter(Pe=>Ne.some(s=>s.id===Pe.floorId)).map(Pe=>{const s=oa(Fe,Pe),i=ye[Pe.id],r=i?.signedOffBy?`签收:${i.signedOffBy}`:i?.rejectedBy?`退回:${i.rejectedBy}`:"—";return[Pe.versionTag,k.floors.find(v=>v.id===Pe.floorId)?.name??Pe.floorId,`${Pe.verifiedCount}/${Pe.deviceCount}`,s.actionLabel,s.validityLabel,s.latestEffectiveVersion,Pe.frozenBy,r,Pe.frozenAt,Pe.note??""].map(x).join(",")})],Ve=new Blob([`\uFEFF${ue.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),qe=URL.createObjectURL(Ve),Ge=document.createElement("a");Ge.href=qe,Ge.download=`pacom-deployment-checklist-${Ye?.name??"building"}.csv`,Ge.click(),URL.revokeObjectURL(qe);return}const F=[["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),...(g==="device_list"?ks(Mt()):R).map(Fe=>[k.floors.find(Ye=>Ye.id===Fe.floorId)?.name??Fe.floorId,Fe.name,Fe.category,vn(Fe.logicalZoneId),Fe.planPoint?`${Math.round(Fe.planPoint.x*100)}%/${Math.round(Fe.planPoint.y*100)}%`:"未标记",Fe.hardwareBinding?`${Fe.hardwareBinding.protocol} ${Fe.hardwareBinding.networkAddress}`:"未绑定",Fe.physicalInstalled?"已复核":"待复核",Fe.connectivity==="online"?"在线":Fe.connectivity==="unknown"?"待入网":"离线"].map(x).join(","))],me=new Blob([`\uFEFF${F.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),fe=URL.createObjectURL(me),Ce=document.createElement("a");Ce.href=fe,Ce.download="pacom-device-list.csv",Ce.click(),URL.revokeObjectURL(fe)}async function Hs(x){const F=k.buildings.find(fe=>fe.id===x);if(!F||!t.upsertFloor)return 0;const me=tn(F,$t(F.id));for(const fe of me)await t.upsertFloor({buildingId:F.id,kind:fe.kind,level:fe.level,name:fe.name});return me.length}function Ws(x,F){const me=ue=>`"${String(ue).replaceAll('"','""')}"`,fe=oa(Mt(),x,F),Ce=[`[PACOM Station 单批交付快照 - ${x.versionTag}]`,["版本标签","原始动作状态","当前有效性","所属楼层当前有效版本","所属楼层","底图版本","边缘基线","核验进度","冻结人","冻结时间","签收人","签收时间","退回人","退回原因","备注"].join(","),[x.versionTag,fe.actionLabel,fe.validityLabel,fe.latestEffectiveVersion,F.floorName,F.planVersion>0?`v${F.planVersion}`:"无底图",`v${F.edgeSyncVersion}`,`${x.verifiedCount}/${x.deviceCount}`,x.frozenBy,x.frozenAt,F.signedOffBy??"—",F.signedOffAt??"—",F.rejectedBy??"—",F.rejectReason??"—",F.signOffNote??x.note??""].map(me).join(","),"","[逐设备核验快照]",...F.snapshotSource==="legacy_missing"?[me("说明：历史种子基线不含冻结时刻的原始逐设备明细，不以当前实时设备冒充。")]:[["设备名称","类别","功能区","图上坐标","上游网关","硬件绑定协议与地址","端口/回路","自治参数摘要","物理复核","连通状态"].join(","),...F.devices.map(ue=>[ue.name,ue.category,ue.zoneLabel,ue.placed&&ue.planX!==void 0&&ue.planY!==void 0?`${Math.round(ue.planX*100)}%/${Math.round(ue.planY*100)}%`:ue.placed?"已标记":"未标记",ue.gatewayName??"—",ue.bound?`${(ue.protocol??"").toUpperCase()} ${ue.address??""}`:"未绑定",ue.portOrChannel??"—",ue.paramsSummary??"默认参数",ue.physicalInstalled?"已复核":"待复核",ue.connectivity==="online"?"在线":ue.connectivity==="unknown"?"待入网":"离线"].map(me).join(","))]],Fe=new Blob([`\uFEFF${Ce.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),Ye=URL.createObjectURL(Fe),Ne=document.createElement("a");Ne.href=Ye,Ne.download=`pacom-snapshot-${x.versionTag}.csv`,Ne.click(),URL.revokeObjectURL(Ye)}function Zs(){const x=O.some(me=>me.status!=="connected"),F=(me,fe,Ce,Fe)=>`
      <button type="button" class="pacom-unified-item" aria-current="${g===me}" data-dep-nav="${me}">
        ${fe?se(fe,16):""}
        <span>${kn[me].title}</span>
        ${Ce?`<span class="dep-nav-meta" role="img" aria-label="${a(Fe)}" title="${a(Fe)}"><span class="dep-nav-pip dep-nav-pip--${Ce}"></span></span>`:""}
      </button>`;return`
      <nav class="pacom-unified-rail" aria-label="系统部署菜单">
        ${F("project_config","layers")}
        <div class="dep-device-menu">
          <div class="dep-device-parent" data-device-current="${g.startsWith("device_")}">
            <button type="button" class="pacom-unified-item" data-device-entry>${se("network",16)}<span>设备部署</span></button>
            <button type="button" class="dep-menu-disclosure" data-device-disclosure aria-expanded="${y}" aria-controls="dep-device-children" aria-label="${y?"收起":"展开"}设备部署子菜单">${se("chevron-down",14)}</button>
          </div>
          <div class="dep-device-children" id="dep-device-children" ${y?"":"hidden"}>
            ${F("device_marking")}
            ${F("device_list")}
            ${F("device_groups")}
            ${F("device_network",void 0,pe.dirty?"warn":void 0,"当前层有未同步的配置变更")}
          </div>
        </div>
        ${F("connections","plug",x?"crit":void 0,"当前项目存在通信降级或断开通道")}
        ${F("acceptance","clipboard-check")}
      </nav>
    `}function Yn(x){if(k.projects.length===0)return"";if(g==="project_config"){if(E!=="overview")return"";const F=Ft(x,l.spatial,"待后端空间建档接口对接"),me=k.buildings.some(fe=>fe.projectId===V);return`
        <button type="button" class="pacom-btn" data-open-new-proj="1" ${F}>+ 新建项目</button>
        ${me?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-new-bld="1" ${Ft(x,l.createBuilding,"暂不支持创建楼宇与楼层")}>+ 添加楼宇</button>`:""}
      `}if(g==="device_marking")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出标记表</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${Ft(x,l.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if(g==="device_list")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出当前结果</button>
        <button type="button" class="pacom-btn" data-batch-ftt="1" ${!x||R.length===0?`disabled title="${x?"本层暂无设备":"当前角色为只读权限"}"`:""}>全层自检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${Ft(x,l.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if(g==="device_groups")return`<button type="button" class="pacom-btn pacom-btn--primary" data-open-new-group="1" ${Ft(x,l.deviceGroups,"待后端设备分组接口对接")}>+ 新建分组</button>`;if(g==="device_network")return`
        <button type="button" class="pacom-btn" data-run-mesh-check="1">网络体检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-sync-edge="1" ${Ft(x,l.edgeSync,"待后端边缘同步接口对接")}>${pe.dirty?"同步至边缘网关 *":"同步至边缘网关"}</button>
      `;if(g==="connections"){const F=Ft(x,l.restartEdge,"待后端边缘维护接口对接");return`
        <div class="dep-more-wrap">
          <button type="button" class="pacom-square-icon-btn" data-toggle-conn-more="1" aria-haspopup="menu" aria-expanded="${bt}" aria-label="更多操作" title="更多操作">${se("more-horizontal",16)}</button>
          ${bt?`<div class="dep-more-menu" role="menu">
                   <button type="button" class="dep-more-item dep-more-item--danger" role="menuitem" data-req-restart-edge="1" ${F}>
                     ${se("rotate-ccw",14)}
                     <span>重启边缘服务</span>
                   </button>
                 </div>`:""}
        </div>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-conn="1" ${Ft(x,l.manageConnections,"待后端系统接入写入接口对接")}>+ 新增接入通道</button>
      `}return'<button type="button" class="pacom-btn" data-export-inv="1">导出本期清单</button>'}function hn(x){return{floor:x,zones:k.zones.filter(F=>F.floorId===x.id),devices:R.filter(F=>F.floorId===x.id),canWrite:F=>!!t.upsertZone&&o.scope.canEditDeployment&&o.scope.allowedFloorIds.includes(x.id)&&(!o.scope.allowedZoneIds?.length||!!(F&&o.scope.allowedZoneIds.includes(F)))}}function Kn(x){Me(),dt={title:`删除功能区「${x.name}」`,body:"名称和图上轮廓将一并删除。原归属设备转为未分配，保留图上点位、硬件绑定和安装记录。",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_zone",zoneId:x.id,revision:x.revision??0}},w()}function Xn(x){return!!t.saveFloorManagementBoundary&&o.scope.canEditDeployment&&!o.scope.allowedZoneIds?.length&&o.scope.allowedFloorIds.includes(x)}function Mt(){return{session:o,canDiagnose:!!t.runDeploymentDiagnostic,canEdit:o.scope.canEditDeployment,isDemoMode:t.mode==="demo",caps:l,tree:k,activeNav:g,projectDrill:E,activeProjectId:V,activeBuildingId:X,activeFloorId:G,floorDevices:R,buildingDevicesByFloor:L,lightMarkers:le,meshRoles:ie,edgeSync:pe,edgeSyncByFloor:oe,deviceParams:K,groups:ce,floorDocs:ke,connections:O,buildingDeliveries:Y,deliverySnapshotMetaMap:ye,floorCurrentSignatures:be,planChangeAlerts:P,floorFttRecords:Z,deferredFloorIds:S,floorListFilter:C,floorListSearch:z,l2MoreOpen:Le,batchAreaOpen:$e,batchAreaIncludeBelow:We,batchAreaIncludeRoof:Je,floorDetailTab:ht,editingZoneId:st,canvasBrush:Xe,canvasSearch:He,canvasNotice:It,deviceFilter:H,hudPoolOpen:de,drawerOpen:Q,drawerTab:D,selectedId:j,bindingDraft:te,bindingDraftVersion:j?we.get(j)?.version:void 0,editingDeviceMeta:ge,placingMode:Ee,zoom:Ie,panX:he,panY:Ze,listSearch:pa,inventoryView:St,groupSearch:da,selectedGroupId:sn,listStatusFilter:Ea,listCategoryFilter:on,topoMode:Tn,meshFindings:ln,connViewMode:Rn,connSearch:ua,connStatusFilter:cn,expandedConnId:Et,selectedTopoConnId:Et,viewScope:I,connMenuOpenId:vt,copiedEndpointId:rn,connMoreOpen:bt,acceptanceFilter:_n,progressView:dn,showEmptyBuildingMatrix:pn,batchFttResult:pt,modalError:_e,returnTrail:rt,showNewProjectModal:ja,projFormDraft:La,newProjCoverDataUrl:Ma,showEditProjectModal:Fa,showNewBuildingModal:Dt,bldFormDraft:Aa,newBldImageDataUrl:qa,editingBuildingId:Da,showNewFloorModal:za,floorFormDraft:mn,showBatchModal:Bt,batchDropActive:ma,pendingBatchUploads:yt,batchBusy:Pt,batchCompleted:ga,copyZoneSourceFloorId:ba,copyTargetFloorIds:jt,showNewDevModal:Ba,groupModal:tt,connModal:fa,connFormDraft:gn,showFreezeModal:Pa,freezeTargetFloorId:ha,snapshotDetailModal:ut,snapshotRejectOpen:Kt,snapshotRejectReason:ya,planSwapReviewFloorId:Ta,confirmDialog:dt,lightboxPlan:Tt,sortedBuildingFloors:$t,getZoneLabel:vn}}const Jn=new Map;let yn;function w(){yn?.(),g!==c&&g.startsWith("device_")&&(y=!0),c=g,Ns(),m.close();const x=Mt(),{canEdit:F}=x,me=o.scope.activeOverrides.find(i=>i.module==="deployment"&&i.status==="active"),fe=me?`<div class="pacom-banner pacom-banner--ok">
          <div class="pacom-banner-text">
            <span class="pacom-banner-title">临时提权生效中（系统部署 ｜ ${me.durationHours}h）</span>
            <span class="pacom-banner-sub">审批人：${a(me.approvedBy)} ｜ 到期自动收回：${a(me.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${a(me.reason)}</span>
          </div>
        </div>`:"",Ce=kn[g],Fe=g==="device_marking",Ye=g==="project_config"&&E!=="overview",Ne=k.projects.length&&!Ye?Wt({tree:k,session:o,scope:I,maxGranularity:Ce.granularity,isOpen:T,searchKeyword:_,placement:"content"}):"",ue=Ot?.request,qe=ue&&(ue.kind==="connection_probe"?g==="connections"&&O.some(i=>i.id===ue.objectId)&&(I.level==="all-projects"||I.projectId===ue.projectId&&(I.level!=="floor"||I.floorId===ue.floorId)):ue.kind==="floor_test"&&g==="acceptance"?Ka(x).some(i=>i.id===ue.floorId):ue.projectId===V&&ue.floorId===G)?Ot:void 0,Ge=qe?.request.kind==="connection_probe"?[qe.request.objectId]:qe?.request.deviceIds??[],Pe=qe?`<details class="dep-receipts"><summary>逐对象回执（${qe.receipt.results.length} / ${Ge.length}）</summary>
      ${Ge.map(i=>{const r=qe.receipt.results.find(A=>A.targetId===i),v=R.find(A=>A.id===i)?.name??O.find(A=>A.id===i)?.name??i;return`<p>${a(v)} · ${r?{queued:"已排队",confirmed:"已确认",failed:"失败"}[r.status]:"待回读"} ${r?`<time>${a(r.recordedAt)}</time> ${a(r.message??"")}`:""}</p>`}).join("")}<button type="button" class="pacom-btn" data-refresh-diagnostic>刷新回执</button></details>`:"",s=(lt?`<div class="pacom-alert-banner" style="display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">
           <span>${a(lt)}</span>
           ${Lt?`<button type="button" class="pacom-btn pacom-btn--sm" data-dep-nav="${Lt.nav}">${a(Lt.label)}</button>`:""}
         </div>`:"")+Pe;if(e.innerHTML=`
      <div class="pacom-shell dep-workspace-shell">
        <header class="pacom-header">
          <div class="pacom-header-top">
            <div class="pacom-title-group">
              <h1 class="pacom-title">系统部署</h1>
            </div>
            <div class="pacom-header-meta">
              ${F?me?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>'}
            </div>
          </div>
        </header>

        <div class="pacom-unified-sheet">
          ${Zs()}
          ${Fe?`<div class="pacom-unified-main--canvas">
                  <div class="dep-canvas-topbar">
                    <div class="pacom-unified-head-copy">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <h2 class="pacom-unified-title">${Ce.title}</h2>
                        ${rt?`<button type="button" class="dep-return-pill" data-return-trail="1">${se("arrow-left",14)}<span>返回${a(rt.label)}</span></button>`:""}
                      </div>
                      <p class="pacom-unified-subtitle">${Ce.subtitle}</p>
                    </div>
                    <div class="pacom-unified-head-actions">
                      ${Yn(F)}
                    </div>
                  </div>
                  ${Ne}
                  ${fe}
                  ${s}
                  ${Ro(x)}
                </div>`:`
              <div class="pacom-unified-main">
                <div class="pacom-unified-inner">
                  ${Ye?"":`<div class="pacom-unified-head pacom-unified-head--split">
                          <div class="pacom-unified-head-copy">
                            <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                              <h2 class="pacom-unified-title" ${g==="project_config"?'tabindex="-1" data-project-config-heading':""}>${Ce.title}</h2>
                              ${rt&&g==="device_list"?`<button type="button" class="dep-return-pill" data-return-trail="1">${se("arrow-left",14)}<span>返回${a(rt.label)}</span></button>`:""}
                            </div>
                            <p class="pacom-unified-subtitle">${Ce.subtitle}</p>
                          </div>
                          <div class="pacom-unified-head-actions">
                            ${Yn(F)}
                          </div>
                        </div>`}
                  ${Ne}
                  ${fe}
                  ${Be?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${a(Be)}</span></div>`:""}
                  ${s}
                  ${g==="project_config"?Vo(x,i=>p.render(i,Xn(i.id)),i=>d.render(hn(i))):g==="device_list"?_o(x):g==="device_groups"?Oo(x):g==="device_network"?No(x):g==="connections"?Do(x):zo(x)}
                </div>
              </div>`}
        </div>
      </div>
      ${Po(x)}
    `,Ys(),m.bind(e),ae){const{selector:i,scrollTop:r}=ae;ae=void 0;const v=e.querySelector(".pacom-unified-main");v&&r!==void 0&&(v.scrollTop=r),(e.querySelector(i)??e.querySelector("[data-project-location-current]"))?.focus({preventScroll:r!==void 0})}}async function Gs(x){try{if(x.kind==="delete_project"){const F=k.projects.find(me=>me.id===x.projectId);await t.deleteProject?.(x.projectId),Me(),E="overview",Be=`已删除项目「${F?.name??x.projectId}」。`,await Ke()}else if(x.kind==="delete_building"){const F=k.buildings.find(me=>me.id===x.buildingId);await t.deleteBuilding?.(x.buildingId),Me(),E="overview",Be=`已删除楼宇「${F?.name??x.buildingId}」。`,await Ke()}else if(x.kind==="delete_floor"){const F=k.floors.find(me=>me.id===x.floorId);await t.deleteFloor?.(x.floorId),Me(),E="building",Be=`已删除楼层「${F?.name??x.floorId}」。`,await Ke()}else if(x.kind==="clear_floor_plan"){const F=k.floors.find(me=>me.id===x.floorId);F&&await t.upsertFloor?.({id:F.id,buildingId:F.buildingId,kind:F.kind,level:F.level,name:F.name,areaSqm:F.areaSqm,expectedPlanVersion:F.plan?.planVersion??0,planImageUrl:null}),Me(),Be=`已清空「${F?.name??""}」平面底图。`,await Ke()}else if(x.kind==="delete_zone"){const F=k.zones.find(me=>me.id===x.zoneId);await t.deleteZone?.(x.zoneId,x.revision),F&&d.removed(F.floorId,F.id),st===x.zoneId&&(st=null),ae={selector:"[data-zone-choice]"},Me(),Be=`已删除功能区「${F?.name??""}」。`,await Ke()}else if(x.kind==="delete_doc"){const F=ke.find(me=>me.id===x.docId);await t.deleteFloorDoc?.(x.docId),Me(),Be=`已移除工程资料「${F?.name??""}」。`,await Oe(),w()}else if(x.kind==="delete_device"){const F=R.find(me=>me.id===x.deviceId);await t.deleteDeploymentDevice?.(x.deviceId),j===x.deviceId&&(j=null,Q=!1,ge=!1,te=null),Me(),Be=`已删除设备「${F?.name??""}」（关联分组与灯点已同步清理）。`,await mt(),await Oe(),w()}else if(x.kind==="delete_group"){const F=ce.find(me=>me.id===x.groupId);await t.deleteDeviceGroup?.(x.groupId),Me(),Be=`已删除设备分组「${F?.name??""}」。`,await Oe(),w()}else if(x.kind==="delete_connection"){const F=O.find(me=>me.id===x.connectionId);await t.deleteConnection?.(x.connectionId),Me(),Be=`已删除接入通道「${F?.name??""}」。`,O=V?await t.listConnections(V).catch(()=>[]):[],w()}else x.kind==="restart_edge"&&(await t.restartEdgeService?.(x.projectId),Me(),Be="已下发「重启边缘服务」指令，边缘网关将在 5 秒内平滑重连。",w())}catch(F){Me(),Ue(F),w()}}function Qn(){if(Q=!1,Ee=!1,ge=!1,w(),!j)return;const x=CSS.escape(j);(g==="device_list"?e.querySelector(`[data-open-dev-params="${x}"]`):e.querySelector(`button.pacom-pin[data-pick-dev="${x}"]`)??e.querySelector("[data-toggle-hud-pool]"))?.focus({preventScroll:!0})}function Ys(){const x=E==="overview"&&g==="project_config"?V:X,F=Jn.get(x)??{projectZoom:1,floorZoom:1,detail:!0};if(Jn.set(x,F),yn=Io(e,F),e.querySelector("[data-refresh-diagnostic]")?.addEventListener("click",()=>{if(Ot){const s=Ot.request;Jt(s.kind,s.objectId,s.deviceIds,s.floorId,!0)}}),g==="project_config"&&E==="floor"){const s=k.floors.find(i=>i.id===G&&i.buildingId===X);s&&p.bind(e,s,Xn(s.id),async i=>{if(!t.saveFloorManagementBoundary||i.floorId!==G||g!=="project_config")throw new Error("请返回原楼层后再保存管理范围。");const r=await t.saveFloorManagementBoundary(i);return k={...k,floors:k.floors.map(v=>v.id===r.id?r:v)},g==="project_config"&&E==="floor"&&G===r.id&&w(),r}),s&&d.bind(e,hn(s),{save:i=>{if(!t.upsertZone||g!=="project_config"||E!=="floor"||G!==i.floorId)throw new Error("请返回原楼层后保存功能区。");return t.upsertZone(i)},saved:i=>{k={...k,zones:k.zones.some(r=>r.id===i.id)?k.zones.map(r=>r.id===i.id?i:r):[...k.zones,i]},g==="project_config"&&E==="floor"&&G===i.floorId&&(at(`已保存「${i.name}」的功能区轮廓。`),w(),e.querySelector("[data-zone-choice]")?.focus())},remove:Kn,reload:Ke})}ca(e,{onToggle:()=>{T=!T,w(),e.querySelector(T?"[data-global-space-search]":".pacom-path-trigger")?.focus()},onSearch:s=>{_=s,w();const i=e.querySelector("[data-global-space-search]");i&&(i.focus(),i.setSelectionRange(s.length,s.length))},onPick:async s=>{if(I=s,T=!1,_="",Be="",lt="",s.level==="project")Xt(),V=s.projectId,g==="project_config"&&(E="overview",ae={selector:"[data-project-config-heading]",scrollTop:B.get(V)}),X=k.buildings.find(r=>r.projectId===s.projectId)?.id??"",G="",O=await t.listConnections(V).catch(()=>[]),await mt(),X&&(G=$a(X)),Rt(),await Oe();else if(s.level==="building"){const i=k.buildings.find(r=>r.id===s.buildingId);i&&(i.projectId!==V&&(O=await t.listConnections(i.projectId).catch(()=>[])),V=i.projectId,X=i.id,j=null,Q=!1,Ee=!1,await mt(),G=$a(i.id),Rt(),await Oe())}else if(s.level==="floor"){s.projectId!==V&&(O=await t.listConnections(s.projectId).catch(()=>[]));const i=k.floors.find(r=>r.id===s.floorId)?.buildingId!==X;_t(s.floorId),i&&await mt(),await Oe()}(g==="connections"||g==="acceptance")&&(I=gt(s),s.level==="all-projects"&&await mt(),g==="connections"&&await Ra()),w(),e.querySelector("button.pacom-path-trigger")?.focus({preventScroll:!0})}});const me=e.querySelector("[data-device-disclosure]");function fe(s){y=s;const i=e.querySelector("#dep-device-children");i&&(i.hidden=!s),me?.setAttribute("aria-expanded",String(s)),me?.setAttribute("aria-label",s?"收起设备部署子菜单":"展开设备部署子菜单")}me?.addEventListener("click",()=>fe(!y)),e.querySelector("[data-device-entry]")?.addEventListener("click",()=>{fe(!0);const s=g.startsWith("device_")?g:"device_marking",i=e.querySelector(`.pacom-unified-rail [data-dep-nav="${s}"]`);s===g?i?.focus():i?.click()}),e.querySelectorAll("[data-dep-nav]").forEach(s=>{s.addEventListener("click",async()=>{const i=s.dataset.depNav??"project_config";if(!(g===i&&s.closest(".pacom-unified-rail"))){if(i.startsWith("device_")&&(y=!0),Xt(),g=i,Q=!1,Ee=!1,bt=!1,vt=null,Le=!1,rt=null,Be="",It="",lt="",Lt=null,i==="project_config"){Vn(ve),await Ke();return}(i==="acceptance"||i==="connections")&&await mt(),i==="connections"&&await Ra(),Rt(),await Oe(),w(),s.closest(".pacom-unified-rail")&&e.querySelector(`.pacom-unified-rail [data-dep-nav="${i}"]`)?.focus({preventScroll:!0})}})}),e.querySelector("[data-return-trail]")?.addEventListener("click",async()=>{if(!rt)return;const{nav:s,projectOrigin:i,scope:r,deviceId:v}=rt;if(r&&(I=gt(r)),rt=null,g=s,Be="",It="",lt="",s==="project_config"){Vn(i),await Ke();return}(s==="acceptance"||s==="connections")&&await mt(),s==="connections"&&await Ra(),await Oe(),w(),v&&e.querySelector(`[data-matrix-device="${CSS.escape(v)}"]`)?.focus(),j&&e.querySelector(`[data-topo-jump="${CSS.escape(j)}"]`)?.focus({preventScroll:!0})}),e.querySelector("[data-dismiss-canvas-notice]")?.addEventListener("click",()=>{It="",w()}),e.querySelector("[data-toggle-l2-more]")?.addEventListener("click",s=>{s.stopPropagation(),Le=!Le,w()}),e.querySelector("[data-batch-fill-area]")?.addEventListener("click",()=>{Le=!1,$e=!$e,w()}),e.querySelectorAll("[data-batch-area-opt]").forEach(s=>{s.addEventListener("change",()=>{s.dataset.batchAreaOpt==="below"&&(We=s.checked),s.dataset.batchAreaOpt==="roof"&&(Je=s.checked),w()})}),e.querySelector("[data-close-batch-area]")?.addEventListener("click",()=>{$e=!1,w()}),e.querySelector("[data-apply-batch-area]")?.addEventListener("submit",async s=>{s.preventDefault();const i=s.currentTarget,r=i.dataset.applyBatchArea,v=Number(new FormData(i).get("batchStdArea")??0);if(!Number.isFinite(v)||v<=0)return;const A=$t(r).filter(W=>W.areaSqm?!1:W.kind==="above"?!0:W.kind==="below"?We:W.kind==="roof"?Je:!1);if(A.length===0){Ue("当前勾选范围内没有空缺面积的楼层。"),w();return}try{for(const W of A)await t.upsertFloor?.({id:W.id,buildingId:W.buildingId,kind:W.kind,level:W.level,name:W.name,areaSqm:v});$e=!1,at(`已为 ${A.length} 个楼层（${A.map(W=>W.name).slice(0,4).join("、")}${A.length>4?" 等":""}）批量填入面积 ${v} m²。`),await Ke()}catch(W){Ue(W),w()}}),e.querySelectorAll("[data-drill-building]").forEach(s=>{const i=async()=>{const r=s.dataset.drillBuilding;if(!r)return;const v=k.buildings.find(A=>A.id===r);v&&(Xt(),V=v.projectId,X=v.id,G="",j=null,Q=!1,Ee=!1,Le=!1,C="all",z="",E="building",ae={selector:"[data-project-location-current]",scrollTop:B.get(v.id)},await mt(),G=$a(v.id),Rt(),await Oe(),w())};s.addEventListener("click",r=>{const v=r.target?.closest("button, label, input");v&&v!==s||i()}),s.addEventListener("keydown",r=>{!(s instanceof HTMLButtonElement)&&(r.key==="Enter"||r.key===" ")&&r.target===s&&(r.preventDefault(),i())})}),e.querySelectorAll("[data-proj-drill]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.projDrill??"overview";ae=i==="building"?{selector:`[data-drill-floor-btn="${CSS.escape(G)}"]`,scrollTop:B.get(X)}:{selector:`[data-drill-building="${CSS.escape(X)}"]`,scrollTop:B.get(V)},E=i,st=null,Le=!1,Be="",lt="",Lt=null,w()})}),e.querySelector("[data-switch-drill-building]")?.addEventListener("change",async s=>{const i=s.currentTarget.value,r=k.buildings.find(v=>v.id===i);!i||!r||(Xt(),V=r.projectId,X=r.id,G="",j=null,Q=!1,Ee=!1,Le=!1,C="all",z="",ae={selector:"[data-switch-drill-building]",scrollTop:B.get(r.id)},await mt(),G=$a(r.id),Rt(),await Oe(),w())});const Ce=async s=>{k.floors.some(i=>i.id===s&&i.buildingId===X)&&(Xt(),_t(s),E="floor",ae={selector:"[data-rail-pick][aria-pressed=true]"},await Oe(),w())};e.querySelectorAll("[data-drill-floor]").forEach(s=>{s.addEventListener("click",i=>{if(i.target?.closest("button, label, input, [data-stop-row]"))return;const r=s.dataset.drillFloor;r&&Ce(r)})}),e.querySelectorAll("[data-drill-floor-btn]").forEach(s=>{s.addEventListener("click",i=>{i.stopPropagation();const r=s.dataset.drillFloorBtn;r&&Ce(r).then(()=>{s.hasAttribute("data-rail-pick")&&e.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0})})})}),e.querySelectorAll("[data-floor-list-filter]").forEach(s=>{s.addEventListener("click",()=>{C=s.dataset.floorListFilter??"all",w()})}),e.querySelector("[data-floor-list-search]")?.addEventListener("input",s=>{z=s.currentTarget.value,w();const i=e.querySelector("[data-floor-list-search]");i&&(i.focus(),i.setSelectionRange(z.length,z.length))}),e.querySelectorAll("[data-floor-detail-tab]").forEach(s=>{s.addEventListener("click",()=>{ht=s.dataset.floorDetailTab??"zones",w()})}),e.querySelectorAll("[data-jump-floor-marking]").forEach(s=>{s.addEventListener("click",async i=>{i.stopPropagation();const r=s.dataset.jumpFloorMarking,v=k.floors.find(A=>A.id===r&&A.buildingId===X);v&&(rt={nav:"project_config",label:`${v.name} 配置`,projectOrigin:{level:"floor",projectId:V,buildingId:X,floorId:v.id}},_t(v.id),g="device_marking",await Oe(),w())})}),e.querySelector("[data-jump-floor-config]")?.addEventListener("click",async s=>{const i=s.currentTarget.dataset.jumpFloorConfig;i&&_t(i),g="project_config",E=i?"floor":"overview",rt=null,await Oe(),w()}),e.querySelectorAll("[data-close-modals]").forEach(s=>{s.addEventListener("click",()=>{zt&&Dt||(Me(),w())})}),e.querySelectorAll("[data-modal-scrim]").forEach(s=>{s.addEventListener("click",i=>{i.target===s&&!(zt&&Dt)&&(Me(),w())})}),e.querySelector("[data-confirm-dialog-ok]")?.addEventListener("click",()=>{dt&&Gs(dt.action)}),e.querySelectorAll("[data-open-new-proj]").forEach(s=>{s.addEventListener("click",()=>{Me(),ja=!0,w()})}),e.querySelector("[data-open-edit-proj]")?.addEventListener("click",()=>{Me(),Fa=!0,w()}),e.querySelectorAll("[data-open-new-bld]").forEach(s=>{s.addEventListener("click",()=>{Me(),Dt=!0,w()})}),e.querySelectorAll("[data-edit-building]").forEach(s=>{s.addEventListener("click",i=>{i.stopPropagation(),Le=!1,Me(),Da=s.dataset.editBuilding??null,w()})}),e.querySelector("[data-open-new-floor]")?.addEventListener("click",()=>{Me(),za=!0,w()}),e.querySelector("[data-open-batch-modal]")?.addEventListener("click",()=>{Me(),Le=!1,Bt=!0,w()}),e.querySelectorAll("[data-open-new-dev]").forEach(s=>{s.addEventListener("click",()=>{Me(),Ba=!0,w()})}),e.querySelector("[data-open-new-group]")?.addEventListener("click",()=>{Me(),tt={mode:"create",track:"mesh_auto",draftName:"",draftType:Cn.mesh_auto[0],draftMemberIds:[]},w()}),e.querySelectorAll("[data-edit-group]").forEach(s=>{s.addEventListener("click",()=>{const i=ce.find(r=>r.id===s.dataset.editGroup);i&&(Me(),tt={mode:"edit",groupId:i.id,track:i.track,draftName:i.name,draftType:i.groupType,draftMemberIds:[...i.deviceIds]},w())})}),e.querySelector("[data-group-draft-name]")?.addEventListener("input",s=>{tt&&(tt.draftName=s.currentTarget.value)}),e.querySelector("[data-group-draft-type]")?.addEventListener("change",s=>{tt&&(tt.draftType=s.currentTarget.value)}),e.querySelectorAll("[data-group-draft-member]").forEach(s=>{s.addEventListener("change",()=>{if(!tt)return;const i=new Set(tt.draftMemberIds);s.checked?i.add(s.value):i.delete(s.value),tt.draftMemberIds=Array.from(i),_e="",w()})}),e.querySelector("[data-group-modal-track]")?.addEventListener("change",s=>{if(!tt)return;const i=s.currentTarget.value??"mesh_auto",r=Cn[i],v=r.includes(tt.draftType)?tt.draftType:r[0],A=new Set((i==="mesh_auto"?R.filter(qt):R).map(W=>W.id));tt={...tt,track:i,draftType:v,draftMemberIds:tt.draftMemberIds.filter(W=>A.has(W))},w()}),e.querySelector("[data-open-new-conn]")?.addEventListener("click",()=>{Me(),bt=!1,vt=null,fa={mode:"create",fromProjectLevel:!0},w()}),e.querySelectorAll("[data-edit-conn]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.editConn;i&&(Me(),vt=null,fa={mode:"edit",connectionId:i},w())})}),e.querySelectorAll("[data-open-freeze-floor]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.openFreezeFloor??"";Me(),ha=i||G,Pa=!0,w()})}),e.querySelector("[data-freeze-floor-select]")?.addEventListener("change",s=>{ha=s.currentTarget.value,w()}),e.querySelector("[data-stage-new-proj-cover]")?.addEventListener("change",async s=>{const i=s.currentTarget.files?.[0];if(i)try{Ma=await ea(i,1400,.82),w()}catch(r){_e=it(r),w()}}),e.querySelector("[data-stage-new-bld-img]")?.addEventListener("change",async s=>{const i=s.currentTarget,r=i.files?.[0],v=i.form;if(!(!r||!v||Ca||zt)){Ca=!0,i.disabled=!0;try{const A=await ea(r,1200,.84);v.isConnected&&(qa=A)}catch(A){v.isConnected&&(_e=it(A))}finally{Ca=!1,v.isConnected&&(Aa=us(v),w())}}}),e.querySelector("[data-create-project]")?.addEventListener("submit",async s=>{s.preventDefault();const i=new FormData(s.currentTarget),r=String(i.get("pName")??"").trim(),v=String(i.get("pCity")??"").trim(),A=String(i.get("pAddr")??"").trim(),W=String(i.get("pLng")??"").trim(),ne=String(i.get("pLat")??"").trim();if(La={name:r,city:v,address:A,lng:W,lat:ne},!r)return;let Te;if(!!W!=!!ne){_e="经度和纬度需同时填写或同时留空，不可仅填写单边坐标。",w(),e.querySelector('[data-create-project] input[name="pLat"]')?.focus();return}if(W&&ne){const ze=Number(W),Re=Number(ne);if(!Number.isFinite(ze)||!Number.isFinite(Re)||ze<-180||ze>180||Re<-90||Re>90){_e="经纬度格式无效：经度需在 -180 至 180 之间，纬度需在 -90 至 90 之间。",w(),e.querySelector('[data-create-project] input[name="pLng"]')?.focus();return}Te={lng:ze,lat:Re,crs:"GCJ02",confirmed:!0,confirmedAt:new Date().toISOString()}}try{const ze=await t.createProject?.({name:r,city:v,address:A,location:Te,imageUrl:Ma??void 0});Me(),g="project_config",E="overview",ze&&(V=ze.id,X="",G="",I=gt({level:"project",projectId:ze.id})),Be=`已创建项目「${r}」。`,ae={selector:"[data-open-new-bld]"},await Ke()}catch(ze){_e=it(ze),w()}}),e.querySelector("[data-save-project]")?.addEventListener("submit",async s=>{s.preventDefault();const i=s.currentTarget,r=i.dataset.saveProject??V,v=new FormData(i),A=String(v.get("pName")??"").trim(),W=String(v.get("pCity")??"").trim(),ne=String(v.get("pAddr")??"").trim(),Te=String(v.get("pLng")??"").trim(),ze=String(v.get("pLat")??"").trim();La={name:A,city:W,address:ne,lng:Te,lat:ze};let Re;if(!!Te!=!!ze){_e="经度和纬度需同时填写或同时留空，不可仅填写单边坐标。",w(),e.querySelector('[data-save-project] input[name="pLat"]')?.focus();return}if(Te&&ze){const ot=Number(Te),nt=Number(ze);if(!Number.isFinite(ot)||!Number.isFinite(nt)||ot<-180||ot>180||nt<-90||nt>90){_e="经纬度格式无效：经度需在 -180 至 180 之间，纬度需在 -90 至 90 之间。",w(),e.querySelector('[data-save-project] input[name="pLng"]')?.focus();return}Re={lng:ot,lat:nt,crs:"GCJ02",confirmed:!0,confirmedAt:new Date().toISOString()}}try{await t.updateProject?.(r,{name:A,city:W,address:ne,location:Re}),Me(),Be=`已保存项目「${A||"当前项目"}」信息。`,await Ke()}catch(ot){_e=it(ot),w()}}),e.querySelector("[data-upload-proj]")?.addEventListener("change",async s=>{const i=s.currentTarget,r=i.dataset.uploadProj,v=i.files?.[0];if(!(!r||!v))try{const A=await ea(v,1400,.82);await t.updateProject?.(r,{imageUrl:A}),Be=`已更新项目封面图（${v.name}）。`,await Ke()}catch(A){_e=it(A),w()}}),e.querySelector("[data-delete-proj]")?.addEventListener("click",s=>{const i=s.currentTarget.dataset.deleteProj,r=k.projects.find(v=>v.id===i);!i||!r||(Me(),dt={title:`删除项目「${r.name}」`,body:"将同时移除该项目下的全部楼宇、楼层与功能区配置，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_project",projectId:i}},w())});const Fe=e.querySelector("[data-create-bld]");Fe&&Bo(Fe),Fe?.addEventListener("submit",async s=>{s.preventDefault();const i=s.currentTarget,r=i.dataset.createBld;if(zt||Ca||!r||r!==V||!o.scope.canEditDeployment||!t.createBuildingWithFloors||!i.reportValidity())return;const v=us(i),A=nn(v);if(!v.name||!v.floorMode||!A.ok)return;Aa=v,un??=crypto.randomUUID(),zt=!0,i.setAttribute("aria-busy","true");const W=i.querySelector('button[type="submit"]');W&&(W.disabled=!0);let ne;try{ne=await t.createBuildingWithFloors({requestId:un,projectId:r,name:v.name,managedFloorMode:v.floorMode,aboveFloors:A.aboveFloors,belowFloors:A.belowFloors,hasRoof:A.hasRoof,areaSqm:v.area?Number(v.area):null,imageUrl:qa??void 0,floors:A.floors.map(ze=>({...ze,areaSqm:ze.kind==="above"&&v.stdFloorArea?Number(v.stdFloorArea):null}))})}catch(ze){_e=it(ze),w();return}finally{zt=!1}Me(),Xt(),X=ne.building.id;const Te=ne.floors.length===1?ne.floors[0]:void 0;G=Te?.id??"",E=Te?"floor":"building",ht="zones",C="all",z="",Be=Te?`已创建「${ne.building.name}」，请上传 ${Te.name} 底图。`:`已创建「${ne.building.name}」及 ${ne.floors.length} 个楼层。`,ae={selector:"[data-project-location-current]"};try{await Ke()}catch{lt="楼宇已保存。页面加载失败，请刷新后继续配置。",w()}}),e.querySelector("[data-save-building]")?.addEventListener("submit",async s=>{s.preventDefault();const i=s.currentTarget,r=i.dataset.saveBuilding,v=k.buildings.find(nt=>nt.id===r);if(!v)return;const A=new FormData(i),W=String(A.get("bName")??"").trim()||v.name,ne=String(A.get("bArea")??"").trim(),Te=v.managedFloorMode==="selected",ze=Te?v.aboveFloors:Number(A.get("bAbove")??v.aboveFloors),Re=Te?v.belowFloors:Number(A.get("bBelow")??v.belowFloors),ot=Te?v.hasRoof:A.has("bRoof");try{await t.upsertBuilding?.({id:r,projectId:v.projectId,name:W,aboveFloors:ze,belowFloors:Re,hasRoof:ot,areaSqm:ne?Number(ne):null}),Me(),Be=`已保存楼宇「${W}」参数。`,await Ke()}catch(nt){Ue(nt),w()}}),e.querySelector("[data-delete-building]")?.addEventListener("click",s=>{const i=s.currentTarget.dataset.deleteBuilding,r=k.buildings.find(v=>v.id===i);!i||!r||(Me(),dt={title:`删除楼宇「${r.name}」`,body:"将同步删除该楼宇下的全部楼层底图与功能区配置，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_building",buildingId:i}},w())}),e.querySelector("[data-upload-bld]")?.addEventListener("change",async s=>{const i=s.currentTarget,r=i.dataset.uploadBld,v=i.files?.[0],A=k.buildings.find(W=>W.id===r);if(!(!r||!v||!A))try{const W=await ea(v,1200,.84);await t.upsertBuilding?.({id:A.id,projectId:A.projectId,name:A.name,aboveFloors:A.aboveFloors,belowFloors:A.belowFloors,hasRoof:A.hasRoof,areaSqm:A.areaSqm,imageUrl:W}),Be=`已更新「${A.name}」外观图（${v.name}）。`,await Ke()}catch(W){_e=it(W),w()}}),e.querySelectorAll("[data-fill-missing-floors]").forEach(s=>{s.addEventListener("click",async i=>{i.stopPropagation(),Le=!1;const r=s.dataset.fillMissingFloors;if(r)try{const v=await Hs(r);at(v>0?`已自动补齐 ${v} 个楼层。`:"当前楼宇楼层已完整。"),await Ke()}catch(v){Ue(v),w()}})}),e.querySelector("[data-create-floor]")?.addEventListener("submit",async s=>{s.preventDefault();const i=s.currentTarget,r=i.dataset.createFloor,v=new FormData(i),A=String(v.get("fName")??"").trim().toUpperCase(),W=String(v.get("fArea")??"").trim();if(mn={name:A,area:W},!A)return;const ne=At(A)??A;if($t(r).some(nt=>(At(nt.name)??nt.name.toUpperCase())===ne)){_e=`楼层「${A}」已存在，请使用其他名称。`,w(),e.querySelector('[data-create-floor] input[name="fName"]')?.focus();return}const ze=Wa(A),Re=ze>=999?"roof":ze<0?"below":"above",ot=ze>=999?99:ze||1;try{const nt=await t.upsertFloor?.({buildingId:r,kind:Re,level:ot,name:A,areaSqm:W?Number(W):null});Me(),nt&&(G=nt.id),Be=`已新增楼层「${A}」，可继续添加楼层或点击行内「配置」进入单层底图工作台。`,await Ke()}catch(nt){_e=it(nt),w()}}),e.querySelector("[data-save-floor]")?.addEventListener("submit",async s=>{s.preventDefault();const i=s.currentTarget,r=i.dataset.saveFloor,v=k.floors.find(kt=>kt.id===r);if(!v)return;const A=new FormData(i),W=String(A.get("fName")??"").trim()||v.name,ne=String(A.get("fArea")??"").trim(),Te=At(W)??W.toUpperCase();if($t(v.buildingId).some(kt=>kt.id!==v.id&&(At(kt.name)??kt.name.toUpperCase())===Te)){lt=`楼层「${W}」已存在，请避免重复命名。`,w();return}const Re=Wa(W),ot=Re>=999?"roof":Re<0?"below":"above",nt=Re>=999?99:Re||v.level;try{await t.upsertFloor?.({id:v.id,buildingId:v.buildingId,kind:ot,level:nt,name:W,areaSqm:ne?Number(ne):null}),Be=`已保存楼层「${W}」属性。`,await Ke()}catch(kt){Ue(kt),w()}}),e.querySelector("[data-delete-floor]")?.addEventListener("click",s=>{const i=s.currentTarget.dataset.deleteFloor,r=k.floors.find(v=>v.id===i);!i||!r||(Me(),dt={title:`删除楼层「${r.name}」`,body:"将同时移除本层的平面底图与功能区划分，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_floor",floorId:i}},w())});async function Ye(s,i){const r=k.floors.find(v=>v.id===s);if(r)try{const v=await ea(i,1800,.84);await t.upsertFloor?.({id:r.id,buildingId:r.buildingId,kind:r.kind,level:r.level,name:r.name,areaSqm:r.areaSqm,expectedPlanVersion:r.plan?.planVersion??0,planImageUrl:v}),pt?.floorId===r.id&&(pt=null),at(`已更新「${r.name}」平面底图（${i.name}）。`),await Ke()}catch(v){Ue(v),w()}}e.querySelectorAll("[data-upload-floor]").forEach(s=>{s.addEventListener("change",()=>{const i=s.dataset.uploadFloor,r=s.files?.[0];i&&r&&Ye(i,r)})});const Ne=e.querySelector("[data-single-floor-drop]");Ne&&o.scope.canEditDeployment&&l.spatial&&(Ne.addEventListener("dragover",s=>{s.preventDefault(),Ne.classList.add("is-drop-active")}),Ne.addEventListener("dragleave",()=>{Ne.classList.remove("is-drop-active")}),Ne.addEventListener("drop",s=>{s.preventDefault(),Ne.classList.remove("is-drop-active");const i=Ne.dataset.singleFloorDrop,r=Array.from(s.dataTransfer?.files??[]).find(v=>v.type.startsWith("image/"));i&&r&&Ye(i,r)})),e.querySelector("[data-clear-floor-plan]")?.addEventListener("click",s=>{const i=s.currentTarget.dataset.clearFloorPlan,r=k.floors.find(v=>v.id===i);!i||!r||(Me(),dt={title:`清空「${r.name}」平面底图`,body:"清空后本层将回到无图状态（不会删除已绑定的设备物理安装记录）。确认清空吗？",confirmLabel:"确认清空",danger:!0,action:{kind:"clear_floor_plan",floorId:i}},w())}),e.querySelectorAll("[data-open-lightbox]").forEach(s=>{s.addEventListener("click",i=>{i.stopPropagation();const r=s.dataset.lbTitle??"平面底图预览",v=s.dataset.lbSrc??"";v&&(Tt={title:r,imageUrl:v},w())})}),e.querySelector("[data-close-lightbox]")?.addEventListener("click",()=>{Tt=null,w()}),e.querySelector("[data-lightbox-scrim]")?.addEventListener("click",s=>{s.target===s.currentTarget&&(Tt=null,w())});function ue(s,i){if(!s||i.length===0)return;const r=$t(s),v=new Map;r.forEach(A=>{const W=At(A.name)??A.name.toUpperCase();v.set(W,v.has(W)?null:A)}),!Pt&&(yt.push(...i.map(A=>{const W=At(A.name),ne=W?v.get(W):void 0;return{id:crypto.randomUUID(),file:A,matchedFloorId:ne?.id??null,error:A.type&&!A.type.startsWith("image/")?"文件不是图片，请移除后选择楼层图":void 0}})),_e="",Bt=!0,w())}e.querySelector("[data-batch-upload-floors]")?.addEventListener("change",s=>{const i=s.currentTarget;ue(i.dataset.batchUploadFloors??"",Array.from(i.files??[]))});const Ve=e.querySelector("[data-batch-dropzone]");Ve&&o.scope.canEditDeployment&&l.spatial&&(Ve.addEventListener("dragover",s=>{s.preventDefault(),ma||(ma=!0,Ve.style.borderColor="var(--pacom-accent-solid)",Ve.style.background="var(--pacom-accent-soft)")}),Ve.addEventListener("dragleave",()=>{ma=!1,Ve.style.borderColor="",Ve.style.background=""}),Ve.addEventListener("drop",s=>{s.preventDefault(),ma=!1;const i=Array.from(s.dataTransfer?.files??[]);ue(Ve.dataset.batchDropzone??"",i)})),e.querySelectorAll("[data-batch-override-floor]").forEach(s=>{s.addEventListener("change",()=>{const i=yt.find(r=>r.id===s.dataset.batchOverrideFloor);i&&(i.matchedFloorId=s.value||null,w())})}),e.querySelector("[data-cancel-batch-upload]")?.addEventListener("click",()=>{yt=[],w()}),e.querySelectorAll("[data-remove-batch-file]").forEach(s=>{s.onclick=()=>{Pt||(yt=yt.filter(i=>i.id!==s.dataset.removeBatchFile),w())}}),e.querySelector("[data-confirm-batch-upload]")?.addEventListener("click",async()=>{if(Pt||!o.scope.canEditDeployment||!t.upsertFloor)return;const s=$t(X);if(!Is(yt,s).ready){_e="请逐张选择不同的目标楼层，或移除不需要的文件。",w();return}const i=[...yt];Pt=!0,_e="",w();for(const r of i){const v=s.find(A=>A.id===r.matchedFloorId);try{if(!o.scope.allowedFloorIds.includes(v.id))throw new Error("当前账号无法更换该楼层图纸");const A=await ea(r.file,1800,.84);await t.upsertFloor({id:v.id,buildingId:v.buildingId,kind:v.kind,level:v.level,name:v.name,areaSqm:v.areaSqm,expectedPlanVersion:v.plan?.planVersion??0,planImageUrl:A}),yt=yt.filter(W=>W.id!==r.id),ga.push(`${r.file.name} → ${v.name}`),pt?.floorId===v.id&&(pt=null)}catch(A){r.error=it(A)}}Pt=!1,yt.length?_e="以下文件未导入。成功文件已单独记录，重试只处理剩余文件。":(Be=`已导入 ${ga.length} 张底图：${ga.join("、")}。`,Me()),await Ke(),Bt||On()}),e.querySelectorAll("[data-apply-zone-tpl]").forEach(s=>{s.addEventListener("click",async()=>{const i=Es.find(v=>v.key===s.dataset.applyZoneTpl),r=k.floors.find(v=>v.id===s.dataset.tplFloor);if(!(!i||!r))try{for(const v of i.items)await t.upsertZone?.({floorId:r.id,name:`${r.name} ${v.suffix}`,category:v.category});Be=`已按「${i.label}」模板为 ${r.name} 创建 ${i.items.length} 个功能区。`,await Ke()}catch(v){Ue(v),w()}})}),e.querySelector("[data-attach-doc]")?.addEventListener("change",async s=>{const i=s.currentTarget,r=i.dataset.attachDoc,v=i.files?.[0],A=k.floors.find(ne=>ne.id===r);if(!r||!v||!A||!t.attachFloorDoc)return;const W=v.size>=1024*1024?`${(v.size/(1024*1024)).toFixed(1)} MB`:`${Math.max(1,Math.round(v.size/1024))} KB`;try{if(!v.size||v.size>4*1024*1024)throw new Error("请选择非空且不超过 4 MB 的工程资料。");const ne=await Ls(v);await t.attachFloorDoc({floorId:r,name:v.name,category:Ao(v.name),boundScope:`${A.name} ｜ 工程资料`,planVersion:A.plan?.planVersion,updatedAt:new Date().toISOString().slice(0,10),size:W,fileUrl:ne,mimeType:v.type||void 0}),Be=`已为 ${A.name} 关联文档「${v.name}」。`,await Oe(),w()}catch(ne){Ue(ne),w()}}),e.querySelectorAll("[data-doc-category]").forEach(s=>{s.addEventListener("change",async()=>{const i=s.dataset.docCategory;if(!(!i||!t.updateFloorDocCategory))try{await t.updateFloorDocCategory(i,s.value),Be=`已更新资料分类为「${s.value}」。`,await Oe(),w()}catch(r){Ue(r),w()}})}),e.querySelectorAll("[data-del-doc]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.delDoc,r=ke.find(v=>v.id===i);!i||!r||(Me(),dt={title:`移除工程资料「${r.name}」`,body:"移除后将不再在此楼层的工程资料列表中显示，确认移除吗？",confirmLabel:"确认移除",danger:!0,action:{kind:"delete_doc",docId:i}},w())})}),e.querySelectorAll("[data-preview-doc]").forEach(s=>{s.addEventListener("click",async()=>{const i=ke.find(v=>v.id===s.dataset.previewDoc);if(!i)return;let r=i.fileUrl;if(t.getFloorDocContent)try{if(r=(await t.getFloorDocContent(i.id)).fileUrl,!r||!/^data:[\w.+/-]*;base64,/i.test(r))throw new Error("附件内容不可用，请重新打开资料。");if(G!==i.floorId||!ke.some(v=>v.id===i.id))return}catch(v){Ue(v),w();return}if(r&&(i.mimeType?.startsWith("image/")||/\.(png|jpe?g|webp|gif)$/i.test(i.name))){Tt={title:i.name,imageUrl:r},w();return}if(r){const v=document.createElement("a");v.href=r,v.download=i.name,v.target="_blank",v.rel="noopener noreferrer",v.click(),Be=`已打开 / 下载工程附件「${i.name}」。`,w();return}Be=`「${i.name}」（${i.category} ｜ ${i.size} ｜ 更新于 ${i.updatedAt}）为演示示例目录项，上传本地文件后可直接预览或下载。`,w()})}),e.querySelector("[data-add-zone]")?.addEventListener("submit",async s=>{s.preventDefault();const i=s.currentTarget.dataset.addZone,r=new FormData(s.currentTarget),v=String(r.get("zoneName")??"").trim(),A=String(r.get("zoneCat")??"office");if(v)try{await t.upsertZone?.({floorId:i,name:v,category:A}),Be=`已添加功能区「${v}」。`,await Ke()}catch(W){Ue(W),w()}}),e.querySelectorAll("[data-zone-list-draw]").forEach(s=>{s.addEventListener("click",()=>{const i=k.floors.find(v=>v.id===G),r=k.zones.find(v=>v.id===s.dataset.zoneListDraw&&v.floorId===G);!i||!r||!hn(i).canWrite(r.id)||(d.open(i,r),w(),e.querySelector("[data-zone-name], [data-zone-reload]")?.focus())})}),e.querySelectorAll("[data-edit-zone]").forEach(s=>{s.addEventListener("click",()=>{st=s.dataset.editZone??null,w()})}),e.querySelector("[data-cancel-edit-zone]")?.addEventListener("click",()=>{st=null,w()}),e.querySelector("[data-save-edit-zone]")?.addEventListener("submit",async s=>{s.preventDefault();const i=s.currentTarget,r=new FormData(i),v=String(r.get("zName")??"").trim(),A=String(r.get("zCat")??"office");if(v)try{await t.upsertZone?.({id:i.dataset.saveEditZone,floorId:i.dataset.zoneFloor,name:v,category:A,expectedRevision:k.zones.find(W=>W.id===i.dataset.saveEditZone)?.revision??0}),st=null,Be=`已更新功能区「${v}」。`,await Ke()}catch(W){Ue(W),w()}}),e.querySelectorAll("[data-del-zone]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.delZone,r=k.zones.find(v=>v.id===i);r&&Kn(r)})}),e.querySelectorAll("[data-open-copy-zones]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.openCopyZones??null;Me(),ba=i,jt=new Set,w()})}),e.querySelectorAll("[data-copy-preset]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.copyPreset,r=$t(X).filter(v=>v.id!==ba);i==="empty"?jt=new Set(r.filter(v=>v.kind==="above"&&k.zones.filter(A=>A.floorId===v.id).length===0).map(v=>v.id)):i==="above"?jt=new Set(r.filter(v=>v.kind==="above").map(v=>v.id)):jt.clear(),w()})}),e.querySelectorAll("[data-copy-target-floor]").forEach(s=>{s.addEventListener("change",()=>{const i=s.dataset.copyTargetFloor;i&&(s.checked?jt.add(i):jt.delete(i),w())})}),e.querySelector("[data-confirm-copy-zones]")?.addEventListener("click",async s=>{const i=s.currentTarget.dataset.confirmCopyZones,r=Array.from(jt);if(!(!i||r.length===0))try{const v=await t.copyZonesToFloors?.(i,r)??0;Me(),jt.clear(),Be=`已将当前层功能区复用至 ${r.length} 个目标楼层（共新增 ${v} 个功能区）。`,await Ke()}catch(v){Ue(v),w()}}),e.querySelectorAll("[data-scrubber-floor]").forEach(s=>{s.addEventListener("click",async()=>{const i=s.dataset.scrubberFloor;i&&(_t(i),await Oe(),w(),e.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0}))})});const qe=e.querySelector("[data-dep-canvas-search]");qe?.addEventListener("focus",()=>{de||(de=!0,w(),e.querySelector("[data-dep-canvas-search]")?.focus())}),qe?.addEventListener("input",s=>{He=s.currentTarget.value,de=!0,w();const i=e.querySelector("[data-dep-canvas-search]");i&&(i.focus(),i.setSelectionRange(He.length,He.length))}),e.querySelector("[data-toggle-hud-pool]")?.addEventListener("click",()=>{de=!de,w()}),e.querySelector("[data-close-hud-pool]")?.addEventListener("click",()=>{de=!1,w()}),e.querySelectorAll("[data-dev-filter]").forEach(s=>{s.addEventListener("click",()=>{H=s.dataset.devFilter??"all",w()})}),e.querySelectorAll("[data-brush]").forEach(s=>{s.addEventListener("click",()=>{Xe=s.dataset.brush??"device",w()})}),e.querySelectorAll("[data-dep-zoom]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.depZoom;i==="in"?Ie=Math.min(2.6,Number((Ie+.2).toFixed(2))):i==="out"?Ie=Math.max(.6,Number((Ie-.2).toFixed(2))):(Ie=1,he=0,Ze=0),_a()})});const Ge=e.querySelector('[data-role="dep-stage"]');if(Ge&&!Ee){let s=!1,i=0,r=0,v=0,A=0;Ge.addEventListener("pointerdown",ne=>{ne.target?.closest("button, input, select, .pacom-hud-search-wrap, .dep-canvas-mode-pill, .dep-canvas-toast")||(s=!0,i=ne.clientX,r=ne.clientY,v=he,A=Ze,Ge.classList.add("is-panning"),Ge.setPointerCapture?.(ne.pointerId))}),Ge.addEventListener("pointermove",ne=>{s&&(he=v+(ne.clientX-i),Ze=A+(ne.clientY-r),_a())});const W=()=>{s&&(s=!1,Ge.classList.remove("is-panning"))};Ge.addEventListener("pointerup",W),Ge.addEventListener("pointercancel",W),Ge.addEventListener("wheel",ne=>{ne.preventDefault();const Te=ne.deltaY<0?.12:-.12;Ie=Math.max(.6,Math.min(2.6,Number((Ie+Te).toFixed(2)))),_a()},{passive:!1}),Ge.addEventListener("dblclick",ne=>{ne.target?.closest("button")||(Ie=1,he=0,Ze=0,_a())})}e.querySelectorAll("[data-drag-pin]").forEach(s=>{s.addEventListener("pointerdown",i=>{if(i.button!==0||Ee||Xe!=="device"||!o.scope.canEditDeployment)return;const r=e.querySelector('[data-role="deploy-plan"]');if(!r)return;const v=s.dataset.dragPin,A=s.style.left,W=s.style.top,ne=i.clientX,Te=i.clientY;let ze=!1,Re=.5,ot=.5;const nt=wt=>{const Nt=Math.hypot(wt.clientX-ne,wt.clientY-Te);if(!ze&&Nt<5)return;ze=!0,s.classList.add("is-dragging");const Qt=r.getBoundingClientRect();Re=Math.max(.02,Math.min(.98,(wt.clientX-Qt.left)/Qt.width)),ot=Math.max(.02,Math.min(.98,(wt.clientY-Qt.top)/Qt.height)),s.style.left=`${(Re*100).toFixed(2)}%`,s.style.top=`${(ot*100).toFixed(2)}%`},kt=()=>{window.removeEventListener("pointermove",nt),window.removeEventListener("pointerup",ts),window.removeEventListener("pointercancel",es),s.classList.remove("is-dragging")},es=()=>{kt(),s.style.left=A,s.style.top=W},ts=async()=>{if(kt(),!ze)return;N=!0,window.setTimeout(()=>{N=!1},120);const wt=R.find(Nt=>Nt.id===v);if(wt){if(wt.planPoint&&Math.abs(wt.planPoint.x-Re)<.001&&Math.abs(wt.planPoint.y-ot)<.001){s.style.left=A,s.style.top=W;return}try{const Nt=k.floors.find(Qt=>Qt.id===G)?.plan?.planVersion??1;await t.updateDevicePlanPoint({deviceId:wt.id,floorId:G,planVersion:Nt,x:Re,y:ot,expectedVersion:wt.version}),at(`已拖拽微调「${wt.name}」坐标（硬件绑定与物理复核保持不变）。`),await Oe(),w()}catch(Nt){s.style.left=A,s.style.top=W,Ue(Nt),w()}}};window.addEventListener("pointermove",nt),window.addEventListener("pointerup",ts),window.addEventListener("pointercancel",es)})}),e.querySelector("[data-list-search]")?.addEventListener("input",s=>{pa=s.currentTarget.value,w();const i=e.querySelector("[data-list-search]");i&&(i.focus(),i.setSelectionRange(pa.length,pa.length))}),e.querySelector("[data-list-filter]")?.addEventListener("change",s=>{Ea=s.currentTarget.value??"all",w()}),e.querySelector("[data-list-cat-filter]")?.addEventListener("change",s=>{on=s.currentTarget.value??"all",w()}),e.querySelector("[data-clear-list-filter]")?.addEventListener("click",()=>{pa="",Ea="all",on="all",w()}),e.querySelectorAll("[data-refresh-dep]").forEach(s=>{s.addEventListener("click",async()=>{await Ke(),e.querySelector("[data-refresh-dep]")?.focus({preventScroll:!0})})}),e.querySelector("[data-create-dev]")?.addEventListener("submit",async s=>{if(s.preventDefault(),!t.createDeploymentDevice)return;const i=new FormData(s.currentTarget),r=String(i.get("devName")??"").trim(),v=String(i.get("devPreset")??"sensor"),A=String(i.get("devZone")??"")||null,W=Fn.find(ne=>ne.key===v)??Fn[0];if(!(!r||!G))try{const ne=await t.createDeploymentDevice({projectId:V,buildingId:X,floorId:G,logicalZoneId:A,name:r,category:W.category,defaultProxy:W.defaultProxy,defaultRelay:W.defaultRelay});Me(),j=ne.id,Q=!0,D="binding",ge=!1;const Te=!!k.floors.find(ze=>ze.id===G)?.plan;Ee=g==="device_marking"&&Te,!Te&&g==="device_marking"&&(de=!0),at(Ee?`已新增「${r}」（待入网 ｜ 未标记），请点击平面图落点。`:`已新增「${r}」（待入网 ｜ 未标记，${W.hint}）。`),await Oe(),ft(R.find(ze=>ze.id===ne.id)),w()}catch(ne){_e=it(ne),w()}}),e.querySelectorAll("[data-pick-dev]").forEach(s=>{s.addEventListener("click",i=>{if(i.stopPropagation(),N)return;j=s.dataset.pickDev??null,Q=!0,D="binding",ge=!1;const r=R.find(v=>v.id===j);ft(r),w()})}),e.querySelectorAll("[data-open-dev-drawer]").forEach(s=>{s.addEventListener("click",i=>{if(i.target?.closest("button"))return;j=s.dataset.openDevDrawer??null,Q=!0,D="binding",ge=!1;const r=R.find(v=>v.id===j);ft(r),w()})}),e.querySelectorAll("[data-open-dev-params]").forEach(s=>{s.addEventListener("click",i=>{i.stopPropagation(),j=s.dataset.openDevParams??null,Q=!0,D="params",ge=!1;const r=R.find(v=>v.id===j);ft(r),w()})}),e.querySelectorAll("[data-quick-verify-dev]").forEach(s=>{s.addEventListener("click",async i=>{i.stopPropagation();const r=R.find(v=>v.id===s.dataset.quickVerifyDev);if(!(!r||!r.hardwareBinding))try{await t.updateDeviceHardwareBinding({deviceId:r.id,gatewayId:r.hardwareBinding.gatewayId,protocol:r.hardwareBinding.protocol,networkAddress:r.hardwareBinding.networkAddress,portOrChannel:r.hardwareBinding.portOrChannel,modbusUnitId:r.hardwareBinding.modbusUnitId,physicalInstalled:!0,expectedVersion:r.version}),Be=`已完成「${r.name}」现场物理安装一键复核。`,await Oe(),j===r.id&&ft(R.find(v=>v.id===r.id)),w()}catch(v){Ue(v),w()}})}),e.querySelectorAll("[data-toggle-edit-dev-meta]").forEach(s=>{s.addEventListener("click",()=>{ge=!ge,w()})}),e.querySelector("[data-save-dev-meta]")?.addEventListener("submit",async s=>{if(s.preventDefault(),!t.updateDeploymentDevice)return;const i=s.currentTarget,r=i.dataset.saveDevMeta,v=new FormData(i),A=String(v.get("editDevName")??"").trim(),W=String(v.get("editDevZone")??"")||null;if(A)try{await t.updateDeploymentDevice(r,{name:A,logicalZoneId:W}),ge=!1,Be=`已更新设备基础信息「${A}」。`,await Oe(),w()}catch(ne){Ue(ne),w()}}),e.querySelector("[data-del-dev]")?.addEventListener("click",s=>{const i=s.currentTarget.dataset.delDev,r=R.find(v=>v.id===i);!i||!r||(Me(),dt={title:`删除设备「${r.name}」`,body:"将同步移除该设备的平面坐标、硬件绑定、关联灯点及分组成员引用，此操作不可撤销。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_device",deviceId:i}},w())}),e.querySelector("[data-open-plan-swap-review]")?.addEventListener("click",s=>{const i=s.currentTarget.dataset.openPlanSwapReview??G;Me(),Ta=i,w()}),e.querySelector("[data-clear-plan-alert]")?.addEventListener("click",async s=>{const i=s.currentTarget.dataset.clearPlanAlert;if(!(!i||!t.clearPlanChangeAlert))try{const r=P[i];if(!r||i!==G)return;await t.clearPlanChangeAlert(i,{expectedPlanVersion:r.currentVersion,devices:R.filter(v=>v.floorId===i&&v.planPoint).map(v=>({deviceId:v.id,version:v.version})),lightMarkers:le.filter(v=>v.floorId===i).map(({id:v,x:A,y:W})=>({id:v,x:A,y:W}))}),await Oe(),delete P[i],Me(),at("已确认换图后的设备点位无误，请前往「交付验收」重新执行全层自检后方可冻结新版本。"),w()}catch(r){Ue(r),w()}}),e.querySelectorAll("[data-drawer-tab]").forEach(s=>{s.addEventListener("click",()=>{D=s.dataset.drawerTab??"binding",w()})}),e.querySelector("[data-close-sel]")?.addEventListener("click",Qn),e.querySelectorAll("[data-toggle-place]").forEach(s=>{s.addEventListener("click",()=>{g!=="device_marking"?(g="device_marking",Ee=!0):Ee=!Ee,w()})}),e.querySelectorAll("[data-binding-field]").forEach(s=>{const i=()=>{const r=R.find(A=>A.id===j);if(!r||((!te||te.deviceId!==r.id)&&ft(r),!te))return;const v=s.dataset.bindingField;if(v==="protocol"?te.protocol=s.value:v==="gatewayId"?te.gatewayId=s.value:v==="networkAddress"?te.networkAddress=s.value:v==="portOrChannel"?te.portOrChannel=s.value:v==="modbusUnitId"&&(te.modbusUnitId=s.value),v==="protocol"){const A=e.querySelector("[data-modbus-unit]");A&&(A.hidden=!s.value.startsWith("modbus_"))}we.set(r.id,{draft:{...te},version:we.get(r.id)?.version??r.version})};s.addEventListener("input",i),s.addEventListener("change",i)}),e.querySelector("[data-toggle-phys]")?.addEventListener("click",()=>{const s=R.find(i=>i.id===j);s&&((!te||te.deviceId!==s.id)&&ft(s),te&&(te.physicalInstalled=!te.physicalInstalled,we.set(s.id,{draft:{...te},version:we.get(s.id)?.version??s.version})),w())}),e.querySelectorAll("[data-ping-dev]").forEach(s=>{s.addEventListener("click",i=>{i.stopPropagation();const r=R.find(v=>v.id===s.dataset.pingDev);r&&Jt("identify",r.id,[r.id],r.floorId)})}),e.querySelector("[data-add-light-marker]")?.addEventListener("click",async s=>{if(!t.addLightMarker)return;const i=s.currentTarget.dataset.addLightMarker,r=le.filter(v=>v.deviceId===i).length+1;try{await t.addLightMarker({deviceId:i,floorId:G,channel:`回路 ${r}`,label:`照明点位 ${r}`,x:Math.min(.86,.35+r*.1),y:.42}),Xe="light_marker",at(`已新增「回路 ${r}」可视化灯点。`),await Oe(),w()}catch(v){Ue(v),w()}}),e.querySelectorAll("[data-del-light-marker]").forEach(s=>{s.addEventListener("click",async()=>{if(!t.deleteLightMarker)return;const i=s.dataset.delLightMarker;if(i)try{await t.deleteLightMarker(i),await Oe(),w()}catch(r){Ue(r),w()}})}),e.querySelectorAll("[data-toggle-mesh-role]").forEach(s=>{s.addEventListener("click",async()=>{if(!t.updateMeshRole)return;const i=s.dataset.meshDev,r=s.dataset.toggleMeshRole,v=ie[i]??{proxy:!1,relay:!1,meshUuid:js(G)};try{await t.updateMeshRole(i,G,{[r]:!v[r]}),pt?.floorId===G&&(pt=null),at(`已更新节点 ${r.toUpperCase()} 状态，请前往「设备网络」重新同步边缘。`),await Oe(),w()}catch(A){Ue(A),w()}})}),e.querySelector('[data-role="deploy-plan"]')?.addEventListener("click",async s=>{if(N)return;const i=R.find(W=>W.id===j),r=s.currentTarget.getBoundingClientRect(),v=Math.max(.02,Math.min(.98,(s.clientX-r.left)/r.width)),A=Math.max(.02,Math.min(.98,(s.clientY-r.top)/r.height));if(Ee&&i){try{const W=k.floors.find(ne=>ne.id===G)?.plan?.planVersion??1;await t.updateDevicePlanPoint({deviceId:i.id,floorId:G,planVersion:W,x:v,y:A,expectedVersion:i.version}),Ee=!1,at(`已更新「${i.name}」图上坐标（硬件绑定与物理复核保持不变）。`),await Oe(),w()}catch(W){Ue(W),w()}return}if(Xe==="light_marker"&&i?.category==="lighting"&&o.scope.canEditDeployment&&t.addLightMarker){const W=le.filter(ne=>ne.deviceId===i.id).length+1;try{await t.addLightMarker({deviceId:i.id,floorId:G,channel:`回路 ${W}`,label:`灯点 ${W}`,x:Number(v.toFixed(4)),y:Number(A.toFixed(4))}),at(`已为「${i.name}」布置「回路 ${W}」可视化灯点。`),await Oe(),w()}catch(ne){Ue(ne),w()}}}),e.querySelector("[data-discard-binding]")?.addEventListener("click",async()=>{const s=j;s&&(we.delete(s),await Oe(),ft(R.find(i=>i.id===s)),w(),e.querySelector('[data-binding-field="networkAddress"]')?.focus())}),e.querySelector('[data-role="binding-form"]')?.addEventListener("submit",async s=>{s.preventDefault();const i=R.find(ne=>ne.id===j);if(!i)return;const r=new FormData(s.currentTarget),v=String(r.get("gatewayId")??"").trim(),A=String(r.get("networkAddress")??"").trim(),W=String(r.get("portOrChannel")??"").trim();if(i.category!=="gateway"&&!v){lt="请先为本层登记并选择所属上游网关，再保存硬件绑定。",w();return}if(!A){lt="请填写设备网络地址或通信主题后再保存硬件绑定。",w();return}try{await t.updateDeviceHardwareBinding({deviceId:i.id,gatewayId:i.category==="gateway"?i.id:v,protocol:String(r.get("protocol")),networkAddress:A,portOrChannel:W,modbusUnitId:String(r.get("protocol")).startsWith("modbus_")&&r.get("modbusUnitId")?Number(r.get("modbusUnitId")):void 0,physicalInstalled:te?.deviceId===i.id?te.physicalInstalled:i.physicalInstalled,expectedVersion:we.get(i.id)?.version??i.version}),we.delete(i.id),lt="",pt?.floorId===G&&(pt=null),at(`已保存「${i.name}」硬件绑定与物理复核状态。`),await Oe(),j===i.id&&ft(R.find(ne=>ne.id===i.id)),w()}catch(ne){Ue(ne),w()}}),e.querySelector("[data-save-dev-params]")?.addEventListener("submit",async s=>{if(s.preventDefault(),!t.saveDeviceParams)return;const i=s.currentTarget,r=i.dataset.saveDevParams,v=i.dataset.devCat??"sensor",A=new FormData(i),W=K.get(r)??{offDelayMin:15,restoreMin:30,luxOn:280,luxOff:450,coolMinC:22,heatMaxC:26,unoccupiedDelayMin:20,minCycleMin:5,heartbeatSec:30,offlineHoldMin:120,cacheFlushSec:60,pollSec:15,ctRatio:1,demandWindowMin:15},ne={...W};v==="hvac"?(ne.coolMinC=Number(A.get("coolMinC")??W.coolMinC??22),ne.heatMaxC=Number(A.get("heatMaxC")??W.heatMaxC??26),ne.unoccupiedDelayMin=Number(A.get("unoccupiedDelayMin")??W.unoccupiedDelayMin??20),ne.minCycleMin=Number(A.get("minCycleMin")??W.minCycleMin??5)):v==="gateway"?(ne.heartbeatSec=Number(A.get("heartbeatSec")??W.heartbeatSec??30),ne.offlineHoldMin=Number(A.get("offlineHoldMin")??W.offlineHoldMin??120),ne.cacheFlushSec=Number(A.get("cacheFlushSec")??W.cacheFlushSec??60)):v==="meter"?(ne.pollSec=Number(A.get("pollSec")??W.pollSec??15),ne.ctRatio=Number(A.get("ctRatio")??W.ctRatio??1),ne.demandWindowMin=Number(A.get("demandWindowMin")??W.demandWindowMin??15)):(ne.offDelayMin=Number(A.get("offDelayMin")??W.offDelayMin),ne.restoreMin=Number(A.get("restoreMin")??W.restoreMin),ne.luxOn=Number(A.get("luxOn")??W.luxOn),ne.luxOff=Number(A.get("luxOff")??W.luxOff));try{await t.saveDeviceParams(r,G,ne),pt?.floorId===G&&(pt=null),at("已保存设备自治参数；原自检凭证已自动失效，请前往「设备网络」重新同步并复检后方可冻结。"),await Oe(),w()}catch(Te){Ue(Te),w()}}),e.querySelector("[data-ftt-test]")?.addEventListener("click",()=>{const s=R.find(i=>i.id===j);s&&Zn(s)}),e.querySelectorAll("[data-ftt-dev]").forEach(s=>{s.addEventListener("click",i=>{i.stopPropagation();const r=R.find(v=>v.id===s.dataset.fttDev);r&&Zn(r)})}),e.querySelectorAll("[data-batch-ftt]").forEach(s=>{s.addEventListener("click",()=>void Gn(G))}),e.querySelectorAll("[data-floor-ftt]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.floorFtt;i&&Gn(i)})}),e.querySelector("[data-dismiss-ftt]")?.addEventListener("click",()=>{pt=null,w()}),e.querySelectorAll("[data-export-inv]").forEach(s=>{s.addEventListener("click",()=>Us())}),e.querySelector("[data-group-select-ls]")?.addEventListener("click",()=>{if(!tt)return;const s=R.filter(r=>qt(r)&&(r.category==="lighting"||r.category==="sensor")).map(r=>r.id),i=new Set([...tt.draftMemberIds,...s]);tt.draftMemberIds=Array.from(i),_e="",w()}),e.querySelector("[data-save-group]")?.addEventListener("submit",async s=>{if(s.preventDefault(),!t.upsertDeviceGroup)return;const i=s.currentTarget,r=i.dataset.saveGroup||void 0,v=new FormData(i),A=String(v.get("gName")??"").trim(),W=v.get("gTrack")??"mesh_auto",ne=String(v.get("gType")??"灯光联动组"),Te=Array.from(new Set(v.getAll("gMemberIds").map(Re=>String(Re)).filter(Boolean)));if(!A)return;const ze=Te.map(Re=>R.find(ot=>ot.id===Re)).filter(Re=>!!(Re&&Re.category!=="gateway"));if(W==="mesh_auto"&&ne.includes("灯")&&!ze.some(Re=>Re.category==="lighting")){_e="端侧灯光联动组至少需勾选 1 台照明执行设备（驱动器 / 开关面板），不可创建仅含网关或传感器的空壳组；可点击上方「一键勾选本层照明与传感」。",w();return}if(ze.length===0){_e="请至少选择 1 台受控末端或传感器设备，不可创建空壳分组。",w();return}try{await t.upsertDeviceGroup({id:r,track:W,groupType:ne,name:A,floorId:G,includesAdapter:W==="mesh_auto",deviceIds:Te}),Me(),at(`${r?"已更新":"已新建"}${W==="mesh_auto"?"端侧蓝牙 Mesh 自治组":"云端业务分组"}「${A}」（${Te.length} 台成员）。`),await Oe(),w()}catch(Re){_e=it(Re),w()}}),e.querySelectorAll("[data-del-group]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.delGroup,r=ce.find(v=>v.id===i);!i||!r||(Me(),dt={title:`删除设备分组「${r.name}」`,body:"删除分组不会移除成员设备，但会解除该群组的批量联动配置。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_group",groupId:i}},w())})}),e.querySelectorAll("[data-test-group]").forEach(s=>{s.addEventListener("click",()=>{const i=ce.find(v=>v.id===s.dataset.testGroup);if(!i)return;const r=R.filter(v=>i.deviceIds.includes(v.id)&&v.category!=="gateway");r.length&&Jt("group_test",i.id,r.map(v=>v.id),G)})}),e.querySelector("[data-run-mesh-check]")?.addEventListener("click",()=>Vs()),e.querySelector("[data-clear-mesh-findings]")?.addEventListener("click",()=>{ln=[],w()}),e.querySelector("[data-sync-edge]")?.addEventListener("click",async()=>{if(!t.syncEdgeGateway||!G){Ue("当前未选中可同步的楼层或后端同步接口未就绪。"),w();return}const s=pe.version,i=pe.dirty;try{const r=await t.syncEdgeGateway(G);pe=r,oe[G]=r,!i&&r.version===s?at(`本层已是最新边缘基线 v${r.version}（无新增配置变更），已重新校验网关连通。`):(delete Z[G],pt?.floorId===G&&(pt=null),at(`已将本层配置下发至边缘网关（基线 v${r.version}）；请前往「交付验收」执行新版本全层自检后方可冻结。`)),w()}catch(r){Ue(r,{label:"前往设备标记绑定网关 →",nav:"device_marking"}),w()}}),e.querySelectorAll("[data-topo-mode]").forEach(s=>{s.addEventListener("click",()=>{Tn=s.dataset.topoMode??"mesh",w()})}),e.querySelectorAll("[data-inventory-view]").forEach(s=>{s.onclick=()=>{St=s.dataset.inventoryView==="topology"?"topology":"list",w(),e.querySelector(`[data-inventory-view="${St}"]`)?.focus()}});const Pe=e.querySelector("[data-group-search]");Pe?.addEventListener("input",()=>{da=Pe.value,w(),e.querySelector("[data-group-search]")?.focus()}),e.querySelectorAll("[data-select-group]").forEach(s=>{s.onclick=()=>{sn=s.dataset.selectGroup??null,w(),e.querySelector(`[data-select-group="${CSS.escape(sn??"")}"]`)?.focus()}}),e.querySelectorAll("[data-view-binding]").forEach(s=>{s.onclick=()=>{j=s.dataset.viewBinding??null,Q=!0,D="binding",ft(R.find(i=>i.id===j)),w()}}),e.querySelectorAll("[data-topo-jump]").forEach(s=>{s.addEventListener("click",()=>{j=s.dataset.topoJump??null,Q=!0,D="binding",ge=!1,rt={nav:g,label:kn[g].title},g="device_marking";const i=R.find(r=>r.id===j);ft(i),w()})}),e.querySelector("[data-inspect-connection]")?.addEventListener("click",s=>{Et=s.currentTarget.dataset.inspectConnection??null,cn="all",ua="",w(),Et&&e.querySelector(`[data-select-topo-conn="${CSS.escape(Et)}"],[data-expand-conn="${CSS.escape(Et)}"]`)?.focus()}),e.querySelector("[data-toggle-conn-more]")?.addEventListener("click",s=>{s.stopPropagation(),bt=!bt,vt=null,w()}),e.querySelectorAll("[data-toggle-conn-row-menu]").forEach(s=>{s.addEventListener("click",i=>{i.stopPropagation();const r=s.dataset.toggleConnRowMenu??null;vt=vt===r?null:r,bt=!1,w()})}),e.querySelectorAll("[data-select-topo-conn]").forEach(s=>{s.addEventListener("click",()=>{Et=s.dataset.selectTopoConn??null,w()})}),e.querySelectorAll("[data-conn-jump-dev]").forEach(s=>{s.addEventListener("click",async()=>{const i=s.dataset.connJumpDev??null,r=s.dataset.connJumpFloor??"",v=I;r&&_t(r),j=i,Q=!0,D="binding",rt={nav:"connections",label:"系统接入",scope:v},g="device_list",await Oe(),ft(R.find(A=>A.id===i)),w()})}),e.querySelector("[data-req-restart-edge]")?.addEventListener("click",()=>{bt=!1,Me(),dt={title:"确认重启边缘服务",body:"重启将导致当前项目边缘网关通信短暂中断约 5 秒，正在进行的实时采集将自动重连。确认执行重启吗？",confirmLabel:"确认重启",danger:!0,action:{kind:"restart_edge",projectId:V}},w()}),e.querySelectorAll("[data-conn-view]").forEach(s=>{s.addEventListener("click",()=>{Rn=s.dataset.connView??"list",w()})}),e.querySelector("[data-conn-search]")?.addEventListener("input",s=>{ua=s.currentTarget.value,w();const i=e.querySelector("[data-conn-search]");i&&(i.focus(),i.setSelectionRange(ua.length,ua.length))}),e.querySelector("[data-conn-status-filter]")?.addEventListener("change",s=>{cn=s.currentTarget.value??"all",w()}),e.querySelector("[data-conn-bld-select]")?.addEventListener("change",s=>{const i=s.currentTarget.value,r=e.querySelector('[data-save-conn] select[name="cFloor"]');if(!r)return;if(!i){r.disabled=!0,r.innerHTML='<option value="">全项目不限楼层</option>';return}r.disabled=!1;const v=$t(i);r.innerHTML=`<option value="">整栋 / 不限楼层</option>${v.map(A=>`<option value="${a(A.id)}">${a(A.name)}</option>`).join("")}`}),e.querySelector("[data-save-conn]")?.addEventListener("submit",async s=>{if(s.preventDefault(),!t.upsertConnection)return;const i=s.currentTarget,r=i.dataset.saveConn||void 0,v=new FormData(i),A=String(v.get("cName")??"").trim(),W=String(v.get("cProto")??"bacnet_ip"),ne=String(v.get("cEndpoint")??"").trim(),Te=String(v.get("cBuilding")??"").trim(),ze=String(v.get("cFloor")??"").trim();if(gn={name:A,buildingId:Te,floorId:ze,protocol:W,endpoint:ne},!(!A||!ne))try{const Re=await t.upsertConnection({id:r,projectId:V,buildingId:Te,floorId:ze,name:A,protocol:W,endpoint:ne});Me(),lt="",Be=r?`已更新接入通道「${A}」（${ne}）。`:`已接入「${A}」（${ne}），当前关联 ${Re.collectedPoints} 原始采集点。`,O=await t.listConnections(V).catch(()=>[]),w()}catch(Re){_e=it(Re),w(),e.querySelector('[data-save-conn] input[name="cEndpoint"]')?.focus()}}),e.querySelectorAll("[data-del-conn]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.delConn,r=O.find(v=>v.id===i);!i||!r||(Me(),vt=null,dt={title:`删除接入通道「${r.name}」`,body:`删除后将停止对端点 ${r.endpoint} 的数据采集与控制下发，此操作不可撤销。确认删除吗？`,confirmLabel:"确认删除",danger:!0,action:{kind:"delete_connection",connectionId:i}},w())})}),e.querySelectorAll("[data-expand-conn]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.expandConn??null;Et=Et===i?null:i,w()})}),e.querySelectorAll("[data-ping-conn]").forEach(s=>{s.addEventListener("click",()=>{const i=O.find(r=>r.id===s.dataset.pingConn);i&&Jt("connection_probe",i.id,[],i.floorId||void 0)})}),e.querySelectorAll("[data-copy-endpoint]").forEach(s=>{s.addEventListener("click",async()=>{const i=s.dataset.endpointVal??"",r=s.dataset.copyEndpoint??null;vt=null;try{await navigator.clipboard.writeText(i),rn=r,Be=`已复制接入端点：${i}`,w(),window.setTimeout(()=>{rn=null,w()},1600)}catch{}})}),e.querySelectorAll("[data-acc-filter]").forEach(s=>{s.addEventListener("click",()=>{_n=s.dataset.accFilter??"active",w()})}),e.querySelectorAll("[data-toggle-empty-matrix]").forEach(s=>{s.addEventListener("click",()=>{pn=!pn,w()})}),e.querySelectorAll("[data-toggle-defer-floor]").forEach(s=>{s.addEventListener("click",async()=>{const i=s.dataset.toggleDeferFloor,r=s.dataset.deferNext==="1";if(!(!i||!t.toggleFloorDeferred))try{const v=await t.toggleFloorDeferred(i,r);S=new Set(v);const A=k.floors.find(W=>W.id===i)?.name??i;Be=r?`已将「${A}」标为本期不纳入（预留），不再计入缺项与同步分母。`:`已将「${A}」恢复纳入本期交付范围。`,w()}catch(v){Ue(v),w()}})}),e.querySelectorAll("[data-open-snapshot]").forEach(s=>{s.addEventListener("click",async()=>{const i=s.dataset.openSnapshot,r=Y.find(A=>A.id===i);if(!i||!r)return;Me();const v=t.getDeliverySnapshotMeta?await t.getDeliverySnapshotMeta(i).catch(()=>null):null;if(v)ut={batch:r,meta:v};else{const A=k.floors.find(W=>W.id===r.floorId)?.name??r.floorId;ut={batch:r,meta:{batchId:r.id,floorId:r.floorId,floorName:A,snapshotSource:"legacy_missing",planVersion:0,edgeSyncVersion:0,configSignature:"",fttPassedAt:null,devices:[]}}}w()})}),e.querySelector("[data-sign-off-delivery]")?.addEventListener("submit",async s=>{if(s.preventDefault(),!t.signOffDeliveryBatch||!o.scope.canReceiveDelivery)return;const i=s.currentTarget,r=i.dataset.signOffDelivery,v=new FormData(i),A=String(v.get("signRecipient")??"").trim(),W=String(v.get("signNote")??"").trim();if(!A){_e="请填写接收方签收人姓名与部门后再确认签收。",w();return}try{const ne=ut?.meta;if(!ne||ne.batchId!==r||!ne.configSignature||!ut||!oa(Mt(),ut.batch,ne).canSignOff)throw new Error("签收证据或授权已变化，请重新核对当前基线");const Te=await t.signOffDeliveryBatch(r,A,W,ne.configSignature);await mt();const ze=t.getDeliverySnapshotMeta?await t.getDeliverySnapshotMeta(r).catch(()=>null):null;ze&&(ut={batch:Te,meta:ze}),_e="",at(`交付基线 ${Te.versionTag} 已由「${A}」正式签收交付（状态：已交付）。`),w()}catch(ne){_e=it(ne),w()}}),e.querySelector("[data-open-reject-form]")?.addEventListener("click",()=>{Kt=!Kt,_e="",w(),Kt&&e.querySelector("[data-reject-reason-input]")?.focus()}),e.querySelector("[data-cancel-reject-form]")?.addEventListener("click",()=>{Kt=!1,ya="",_e="",w()}),e.querySelector("[data-reject-reason-input]")?.addEventListener("input",s=>{ya=s.currentTarget.value}),e.querySelector("[data-confirm-reject-delivery]")?.addEventListener("submit",async s=>{if(s.preventDefault(),!t.rejectDeliveryBatch)return;const i=s.currentTarget,r=i.dataset.confirmRejectDelivery,v=String(new FormData(i).get("rejectReason")??"").trim();if(ya=v,!v){_e="请填写具体退回整改原因后再确认退回。",w(),e.querySelector("[data-reject-reason-input]")?.focus();return}try{const A=await t.rejectDeliveryBatch(r,v);await mt(),Me(),at(`基线 ${A.versionTag} 已退回整改（原因：${v}）。`),w()}catch(A){_e=it(A),w()}}),e.querySelector("[data-export-snapshot]")?.addEventListener("click",()=>{ut&&Ws(ut.batch,ut.meta)}),e.querySelectorAll("[data-progress-view]").forEach(s=>s.onclick=()=>{dn=s.dataset.progressView==="history"?"history":"checks",w(),e.querySelector(`[data-progress-view="${dn}"]`)?.focus({preventScroll:!0})}),e.querySelectorAll("[data-matrix-nav]").forEach(s=>{s.addEventListener("click",async()=>{const i=s.dataset.matrixFloor,r=s.dataset.matrixNav??"device_marking",v=s.dataset.matrixOffline==="1",A=I;g=r,i&&_t(i),rt={nav:"acceptance",label:"配置进度",scope:A,deviceId:s.dataset.matrixDevice},j=s.dataset.matrixDevice||null,Q=!!j,j&&(D="binding"),r==="project_config"&&(E=i?"floor":"overview"),r==="device_list"&&v&&(Ea="offline"),await Oe(),w()})}),e.querySelector("[data-submit-stage-snapshot]")?.addEventListener("click",async s=>{if(!t.saveDeliveryStageSnapshot)return;const i=s.currentTarget.dataset.submitStageSnapshot||ha;if(!i)return;const r=e.querySelector("[data-confirm-freeze]"),v=r?String(new FormData(r).get("freezeNote")??"").trim():"";try{const A=await t.saveDeliveryStageSnapshot(i,v||"阶段性施工留档");Me(),lt="",Be=`已保存阶段留档 ${A.versionTag}（已核验 ${A.verifiedCount}/${A.deviceCount} 台，状态：阶段留档）。`,await mt(),await Oe(),w()}catch(A){_e=it(A),w()}}),e.querySelector("[data-confirm-freeze]")?.addEventListener("submit",async s=>{s.preventDefault();const i=s.currentTarget,r=i.dataset.confirmFreeze||ha||G;if(!r)return;const v=new FormData(i),A=String(v.get("freezeNote")??"").trim();try{const W=be[r];if(!W||!Ht(Mt(),r).readyForFormalFreeze)throw new Error("当前范围或门控已变化，请重新核对");const ne=await t.freezeDeliveryBatch(r,A||"全层自检通过，正式交付冻结",W);Me(),at(`已生成正式交付冻结基线 ${ne.versionTag}（核验 ${ne.verifiedCount}/${ne.deviceCount}），可在下方记录中执行「去签收」。`),await mt(),await Oe(),w()}catch(W){_e=it(W),w()}})}await Ke(),U&&(lt="该楼层不存在或当前账户无法访问。请从项目配置选择可访问的楼宇。",w())}function Qo(e){const t=e.match(/\b((?:FCU|VAV|AHU|PAU|GW|AP|SW|DM)-\d+)\b/i);if(t?.[1])return t[1].toUpperCase();const n=e.replace(/^[A-Z]?\d+F\s*|[A-Z]?RF\s*|[A-Z]?B\d+\s*/i,"").trim()||e.trim();return n.length>8?`${n.slice(0,7)}…`:n}function ms(e){const t=Qo(e.name);if(e.connectivity==="offline")return`${t} 离线`;if(e.category==="lighting"){const n=Number(e.telemetry.dimming?.value??0);return n>0?`${t} ${n}%`:`${t} 关`}return e.category==="hvac"?`${t} ${e.telemetry.setpoint?.value??24}°C`:e.category==="sensor"&&e.telemetry.temp?.value!==void 0?`${t} ${e.telemetry.temp.value}°C`:t}const gs={gateway:"网关",lighting:"照明",hvac:"暖通空调",sensor:"环境传感",meter:"计量表"},el={queued:{text:"已排队",badge:"pacom-badge--neutral"},dispatched:{text:"已下发网关",badge:"pacom-badge--accent"},verified_success:{text:"回读已确认",badge:"pacom-badge--online"},timeout:{text:"回读超时",badge:"pacom-badge--critical"},rejected:{text:"设备拒绝",badge:"pacom-badge--warning"},failed:{text:"执行失败",badge:"pacom-badge--critical"}},tl=se("chevron-down",12);function re(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function vs(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面"))return 999;const n=t.match(/(-?\d+)/);if(!n)return 0;const o=Number(n[1]);return t.startsWith("B")?-Math.abs(o):o}async function al(e,t,n){const o=await t.getSpatialTree();t.mode;const l=n.scope.canControlDevices,m=n.scope.canManageAlarms,p=n.scope.allowedZoneIds?.length?n.scope.allowedZoneIds:null,d=H=>n.scope.allowedFloorIds.includes(H)||n.scope.canEditDeployment,u=o.floors.filter(H=>d(H.id)),b=p||o.projects.length<=1&&o.buildings.length<=1&&u.length<=1?"floors-only":o.projects.length>1?"multi-project":o.buildings.length>1?"single-project-multi-building":"single-building",f=b==="multi-project",h=b==="multi-project"||b==="single-project-multi-building",g=b!=="floors-only",E=b==="floors-only"&&u.length<=1;let I=ia(),T="devices",y=!1,c=!1,_="",k="",R="all",L="all";const le=new URLSearchParams(window.location.hash.split("?")[1]??""),ie=u.find(H=>H.id===le.get("floor")),Se=o.buildings.find(H=>H.id===ie?.buildingId);ie&&Se&&(I={level:"floor",projectId:Se.projectId,buildingId:Se.id,floorId:ie.id});const pe=le.get("device"),oe=le.get("zone");let K=pe,ce=!!pe,ke="control",O="",Y=!1,ye="today",be="devices";const P=new Set,Z=new Set;let S=[],M=[],q=[],N=null,xe=null,$=1,J=0,ee=0,je=null;function U(){return o.zones.filter(H=>!(I.level==="floor"&&H.floorId!==I.floorId||p&&!p.includes(H.id)))}function V(H){return[...o.floors.filter(Q=>Q.buildingId!==H?!1:b==="floors-only"?n.scope.allowedFloorIds.includes(Q.id):!0)].sort((Q,D)=>vs(D.name)-vs(Q.name))}async function X(H,de=!1){if(o.projects.length===0){I={level:"all-projects"},gt(I),S=[],M=[],q=[],He();return}let Q=H;Q.level==="all-projects"&&!f&&(Q={level:"project",projectId:o.projects[0]?.id??Ae.projectId}),Q.level==="project"&&!h&&(Q={level:"building",projectId:Q.projectId,buildingId:o.buildings[0]?.id??Ae.buildingId}),Q.level==="building"&&!g&&(Q={level:"floor",projectId:Q.projectId,buildingId:Q.buildingId,floorId:u[0]?.id??Ae.floorId}),I=Q,gt(Q),xe=null,L=de&&oe?oe:"all",Y=!1,c=!1,y=!1,Z.clear(),$=1,J=0,ee=0,je&&(je(),je=null);const D=I.level==="floor"?I.floorId:Ae.floorId;if(I.level==="floor")try{const[j,te,we]=await Promise.all([t.getFloorDevices(I.floorId),t.listAlarms(I.floorId),t.listWorkOrders(I.floorId)]);S=j,M=te,q=we,S.some(ge=>ge.id===K)?de&&pe&&(ce=!0):(K=S[1]?.id??S[0]?.id??null,ce=!1),je=t.subscribeFloorEvents(I.floorId,async ge=>{ge.type==="control.receipt.updated"&&N?.batchId===ge.batchId&&(N=await t.getControlBatch(ge.batchId)),(ge.type==="telemetry.updated"||ge.type==="device.connectivity")&&I.level==="floor"&&(S=await t.getFloorDevices(I.floorId)),ge.type==="alarm.changed"&&I.level==="floor"&&(M=await t.listAlarms(I.floorId)),ve()})}catch(j){S=[],M=[],q=[],K=null,ce=!1,xe=j instanceof Error?j.message:String(j)}else{ce=!1;const[j,te,we]=await Promise.all([t.getFloorDevices(D).catch(()=>[]),t.listAlarms(D).catch(()=>[]),t.listWorkOrders(D).catch(()=>[])]);S=j,M=te,q=we}He()}function G(H){return H?o.zones.find(de=>de.id===H)?.name??H:"未分配逻辑区"}function C(){const H=k.trim().toLowerCase();return S.filter(de=>L!=="all"&&de.logicalZoneId!==L||R!=="all"&&de.category!==R?!1:H?de.name.toLowerCase().includes(H)||de.id.toLowerCase().includes(H)||G(de.logicalZoneId).toLowerCase().includes(H):!0)}async function z(H,de,Q){!H.length||I.level!=="floor"||!l||(H.forEach(D=>P.add(D)),N=await t.dispatchControlBatch({floorId:I.floorId,idempotencyKey:`idem-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,targets:H.map(D=>({deviceId:D,command:de,targetValue:Q}))}),ve())}function ve(){const H=document.activeElement,de=H?.dataset?.role,Q=H&&"selectionStart"in H?H.selectionStart:null,D=H&&"selectionEnd"in H?H.selectionEnd:null,j=e.querySelector(".pacom-list")?.scrollTop??0;He();const te=e.querySelector(".pacom-list");if(te&&(te.scrollTop=j),de==="search"||de==="space-search"){const we=e.querySelector(`[data-role="${de}"]`);we&&(we.focus(),Q!==null&&D!==null&&we.setSelectionRange(Q,D))}}function B(){const H=e.querySelector('[data-role="canvas-viewport"]');H&&(H.style.transform=`translate(${J}px, ${ee}px) scale(${$})`);const de=e.querySelector('[data-role="zoom-label"]');de&&(de.textContent=`${Math.round($*100)}%`)}function ae(H){if(H==="all")return{level:"all-projects"};const de=H.split(":");return de[0]==="project"&&de[1]?{level:"project",projectId:de[1]}:de[0]==="building"&&de[1]&&de[2]?{level:"building",projectId:de[1],buildingId:de[2]}:de[0]==="floor"&&de[1]&&de[2]&&de[3]?{level:"floor",projectId:de[1],buildingId:de[2],floorId:de[3]}:{level:"all-projects"}}function Le(H){const de=I;if(de.level==="all-projects"){const Q=k.trim().toLowerCase(),D=o.projects.filter(j=>!Q||j.name.toLowerCase().includes(Q));return`
        <div class="pacom-hud-sheet-head">
          <strong style="font-size:13px; font-weight:500;">授权园区（${D.length}）</strong>
          <button type="button" class="pacom-drawer-close" data-close-hud="1" aria-label="收起列表">${se("x",14)}</button>
        </div>
        <div class="pacom-list" style="gap:6px; padding:8px;">
          ${D.map(j=>{const te=o.buildings.filter(we=>we.projectId===j.id).length;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left;" data-nav-scope="project:${re(j.id)}">
                  <div>
                    <div class="pacom-row-title">${re(j.name)}</div>
                    <div class="pacom-row-sub">${re(j.city??"")} ｜ ${te} 栋楼宇</div>
                  </div>
                  <span class="pacom-badge pacom-badge--accent">进入 →</span>
                </button>`}).join("")}
        </div>
      `}if(de.level==="project"){const Q=k.trim().toLowerCase(),D=o.buildings.filter(we=>we.projectId===de.projectId&&(!Q||we.name.toLowerCase().includes(Q))),j=S.filter(we=>we.connectivity==="online").length,te=S.length?Math.round(j/S.length*100):100;return`
        <div class="pacom-hud-sheet-head">
          <strong style="font-size:13px; font-weight:500;">园区楼宇（${D.length}）</strong>
          <button type="button" class="pacom-drawer-close" data-close-hud="1" aria-label="收起列表">${se("x",14)}</button>
        </div>
        <div class="pacom-list" style="gap:4px; padding:8px;">
          ${D.map(we=>{const ge=we.id===Ae.buildingId;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left;" data-nav-scope="building:${re(we.projectId)}:${re(we.id)}">
                  <div style="display:flex; align-items:center; gap:8px; min-width:0;">
                    <span class="pacom-dot ${ge&&H>0?"pacom-dot--warning":"pacom-dot--online"}"></span>
                    <div>
                      <div class="pacom-row-title">${re(we.name)}</div>
                      <div class="pacom-row-sub">地上 ${we.aboveFloors} 层 ｜ ${we.areaSqm??"-"} m²</div>
                    </div>
                  </div>
                  <span class="pacom-badge ${ge?"pacom-badge--accent":"pacom-badge--neutral"}">${ge?`在线 ${te}%`:"运行平稳"}</span>
                </button>`}).join("")}
        </div>
      `}if(de.level==="building"){const Q=k.trim().toLowerCase(),D=V(de.buildingId).filter(te=>!Q||te.name.toLowerCase().includes(Q)),j=o.buildings.find(te=>te.id===de.buildingId);return`
        <div class="pacom-hud-sheet-head">
          <strong style="font-size:13px; font-weight:500;">${re(j?.name??"楼宇")} 楼层导览（${D.length}）</strong>
          <button type="button" class="pacom-drawer-close" data-close-hud="1" aria-label="收起列表">${se("x",14)}</button>
        </div>
        <div class="pacom-list" style="gap:4px; padding:8px;">
          ${D.map(te=>{const we=d(te.id),ge=te.id===Ae.floorId;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left; ${we?"":"opacity:0.6;"}" data-nav-scope="floor:${re(de.projectId)}:${re(de.buildingId)}:${re(te.id)}">
                  <div style="display:flex; align-items:center; gap:8px;">
                    <span class="pacom-dot ${ge&&H>0?"pacom-dot--warning":te.plan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <div>
                      <div class="pacom-row-title">${re(j?.name??"")} ${re(te.name)}</div>
                      <div class="pacom-row-sub">${te.plan?"2D 平面控图就绪":"暂未上传平面图"}${ge&&H>0?` ｜ ${H} 告警`:""}</div>
                    </div>
                  </div>
                  <span class="pacom-badge ${we&&te.plan?"pacom-badge--online":"pacom-badge--neutral"}">${we?te.plan?"进入 →":"待部署":"未授权"}</span>
                </button>`}).join("")}
        </div>
      `}if(T==="devices"){const Q=C(),D=U(),j=Array.from(Z);return`
        <div class="pacom-pane-toolbar" style="padding:10px 12px; gap:8px;">
          ${p?`<div class="pacom-info-banner">我的区域视图：仅显示获授权的 ${p.length} 个功能区及设备。</div>`:""}
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
            <select class="pacom-select" style="height:28px; font-size:12px;" name="deviceCategory" data-role="category" aria-label="按设备类型筛选">
              <option value="all" ${R==="all"?"selected":""}>全部类型</option>
              <option value="lighting" ${R==="lighting"?"selected":""}>照明</option>
              <option value="hvac" ${R==="hvac"?"selected":""}>暖通空调</option>
              <option value="sensor" ${R==="sensor"?"selected":""}>环境传感</option>
              <option value="gateway" ${R==="gateway"?"selected":""}>网关</option>
            </select>
            <span style="font-size:12px; color:var(--pacom-text-secondary);">可见 ${Q.length} 台${l&&j.length?` ｜ 已选 ${j.length}`:""}</span>
            <button type="button" class="pacom-drawer-close" data-close-hud="1" aria-label="收起列表">${se("x",14)}</button>
          </div>
          ${D.length>0&&!xe?`<div class="pacom-zone-pills" role="group" aria-label="按功能区筛选">
                  <button type="button" class="pacom-zone-pill ${L==="all"?"is-active":""}" data-filter-zone="all">全部区域</button>
                  ${D.map(te=>`<button type="button" class="pacom-zone-pill ${L===te.id?"is-active":""}" data-filter-zone="${re(te.id)}">${re(te.name.replace(/^7F\s*/,""))}</button>`).join("")}
                </div>`:""}
        </div>
        <div class="pacom-list" style="padding:6px;">
          ${xe?`<div class="pacom-alert-banner">${re(xe)}</div>`:Q.length===0?'<div class="pacom-row-sub" style="padding:20px; text-align:center;">没有匹配的设备</div>':Q.map(te=>{const we=te.id===K&&ce,ge=Z.has(te.id),Ee=te.connectivity==="offline",Ie=Ee?"pacom-dot--critical":"pacom-dot--online",he=Ee?"离线":te.category==="lighting"?`${te.telemetry.dimming?.value??"--"}%`:te.category==="hvac"?`${te.telemetry.setpoint?.value??"--"}°C`:te.category==="sensor"?`${te.telemetry.temp?.value??"--"}°C`:"在线";return`
                        <div class="pacom-row ${we?"is-selected":""}" data-select-device="${re(te.id)}" style="padding:8px;">
                          <div class="pacom-row-main">
                            ${l?`<input type="checkbox" name="devCheck-${re(te.id)}" data-check-device="${re(te.id)}" ${ge?"checked":""} style="margin-top:3px;" aria-label="勾选 ${re(te.name)}" />`:""}
                            <div style="min-width:0;">
                              <div class="pacom-row-title" style="font-size:13px;">${re(te.name)}</div>
                              <div class="pacom-row-sub">${re(G(te.logicalZoneId).replace(/^7F\s*/,""))} ｜ ${re(gs[te.category])}</div>
                            </div>
                          </div>
                          <span class="pacom-badge ${Ee?"pacom-badge--critical":"pacom-badge--online"}">
                            <span class="pacom-dot ${Ie}"></span>${re(he)}
                          </span>
                        </div>`}).join("")}
        </div>
        ${l&&j.length>0?`
            <div class="pacom-batch-bar" style="padding:8px 12px;">
              <span style="font-size:12px;">已选 <strong>${j.length} 台</strong></span>
              <div style="display:flex; gap:6px;">
                <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-batch-cmd="lighting.power" data-batch-val="true">批量开启</button>
                <button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-batch-cmd="lighting.power" data-batch-val="false">批量关闭</button>
              </div>
            </div>`:""}
      `}if(T==="zones"){const Q=U(),D={"zone-e7f-lab-east":{temp:"23.2°C",occ:"有人 74%"},"zone-e7f-office-west":{temp:"24.1°C",occ:"有人 52%"},"zone-e7f-meeting-702":{temp:"22.8°C",occ:"会议中"},"zone-e7f-corridor":{temp:"23.9°C",occ:"通行区"}};return`
        <div class="pacom-hud-sheet-head">
          <strong style="font-size:13px; font-weight:500;">功能区快控（${Q.length}）</strong>
          <button type="button" class="pacom-drawer-close" data-close-hud="1" aria-label="收起列表">${se("x",14)}</button>
        </div>
        <div class="pacom-list" style="gap:8px; padding:10px;">
          ${Q.map(j=>{const te=S.filter(he=>he.logicalZoneId===j.id),we=te.filter(he=>he.connectivity==="online").length,ge=te.filter(he=>he.category==="lighting"||he.category==="hvac").length,Ee=L===j.id,Ie=D[j.id]??{temp:"23.4°C",occ:"正常"};return`
                <div class="pacom-control-box" style="background:${Ee?"var(--pacom-surface-card)":"#fff"}; cursor:pointer; ${Ee?"box-shadow:0 0 0 1.5px var(--pacom-accent-solid);":""}" data-filter-zone="${re(Ee?"all":j.id)}">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                    <strong style="font-size:13px; font-weight:500;">${re(j.name.replace(/^7F\s*/,""))}</strong>
                    <span class="pacom-badge pacom-badge--online">在线 ${we}/${te.length}</span>
                  </div>
                  <div class="pacom-row-sub">实时 ${Ie.temp} ｜ ${Ie.occ}</div>
                  ${ge>0?`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-zone-power="${re(j.id)}" data-zone-val="true" ${l?"":"disabled"}>区域全开</button>
                        <button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-zone-power="${re(j.id)}" data-zone-val="false" ${l?"":"disabled"}>区域全关</button>
                      </div>`:'<div class="pacom-row-sub">弱电 / 网关基础区</div>'}
                </div>`}).join("")}
        </div>
      `}return`
      <div class="pacom-hud-sheet-head">
        <strong style="font-size:13px; font-weight:500;">本层告警（${M.length}）</strong>
        <div style="display:flex; align-items:center; gap:4px;">
          <button type="button" class="pacom-btn pacom-btn--ghost" style="height:24px; padding:0 8px; font-size:12px;" data-go-alarms="1">告警工单 →</button>
          <button type="button" class="pacom-drawer-close" data-close-hud="1" aria-label="收起列表">${se("x",14)}</button>
        </div>
      </div>
      <div class="pacom-list" style="gap:8px; padding:10px;">
        ${M.length===0?'<div class="pacom-row-sub" style="padding:20px; text-align:center;">当前楼层无活跃告警</div>':M.map(Q=>`
                  <div class="pacom-control-box" style="background:#fff;">
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
                      <strong style="font-size:13px;">${re(Q.title)}</strong>
                      <span class="pacom-badge ${Q.status==="active"?"pacom-badge--warning":"pacom-badge--online"}">${Q.status==="active"?"待处理":"已确认"}</span>
                    </div>
                    <div class="pacom-row-sub">${re(Q.message)}</div>
                    <div style="display:flex; gap:6px; flex-wrap:wrap;">
                      <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-locate-device="${re(Q.deviceId)}">定位设备</button>
                      ${Q.status==="active"?`<button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-ack-alarm="${re(Q.id)}" ${m?"":'disabled title="当前角色无告警处理权限"'}>快速确认</button>`:""}
                    </div>
                  </div>`).join("")}
      </div>
    `}function $e(H){const de=I,Q=U().length,D=de.level==="floor"?"搜索设备或区域…":de.level==="building"?"搜索楼层…":de.level==="project"?"搜索楼宇…":"搜索园区…",j=de.level==="floor"?`
          <button type="button" class="pacom-hud-pill ${y&&T==="devices"?"is-active":""}" data-hud-tab="devices">设备 ${S.length}</button>
          <button type="button" class="pacom-hud-pill ${y&&T==="zones"?"is-active":""}" data-hud-tab="zones">区域 ${Q}</button>
          <button type="button" class="pacom-hud-pill ${H>0?"pacom-hud-pill--alert":""} ${y&&T==="alarms"?"is-active":""}" data-hud-tab="alarms">告警 ${H}</button>
        `:de.level==="building"?`
            <button type="button" class="pacom-hud-pill ${y?"is-active":""}" data-toggle-hud="1">楼层 ${V(de.buildingId).length}</button>
            ${H>0?`<button type="button" class="pacom-hud-pill pacom-hud-pill--alert" data-go-alarms="1">告警 ${H}</button>`:""}
          `:de.level==="project"?`
              <button type="button" class="pacom-hud-pill ${y?"is-active":""}" data-toggle-hud="1">楼宇 ${o.buildings.filter(te=>te.projectId===de.projectId).length}</button>
              ${H>0?`<button type="button" class="pacom-hud-pill pacom-hud-pill--alert" data-go-alarms="1">告警 ${H}</button>`:""}
            `:`<button type="button" class="pacom-hud-pill ${y?"is-active":""}" data-toggle-hud="1">园区 ${o.projects.length}</button>`;return`
      <div class="pacom-hud-search-wrap" data-role="hud-wrap">
        <div class="pacom-hud-bar" style="padding:0 8px 0 12px;">
          ${se("search",14)}
          <input class="pacom-hud-input" name="spatialSearch" data-role="search" placeholder="${D}" value="${re(k)}" aria-label="${D}" />
          ${j}
        </div>
        ${y?`<div class="pacom-hud-sheet" data-role="hud-sheet">${Le(H)}</div>`:""}
      </div>
    `}function We(H){if(E||I.level!=="building"&&I.level!=="floor")return"";const de=I.buildingId,Q=I.projectId,D=V(de);return!g&&D.length<=1?"":`
      <nav class="pacom-elevation-scrubber" aria-label="建筑标高楼层切换" data-role="elevation-scrubber">
        ${g?`<button type="button" class="pacom-elev-item ${I.level==="building"?"is-active":""}" data-nav-scope="building:${re(Q)}:${re(de)}" title="查看整栋视图">
                <span>栋</span>
                <span class="pacom-elev-tick"></span>
              </button>`:""}
        ${D.map(j=>{const te=n.scope.allowedFloorIds.includes(j.id),we=I.level==="floor"&&I.floorId===j.id,ge=j.id===Ae.floorId&&H>0;return`
              <button type="button" class="pacom-elev-item ${we?"is-active":""} ${te?"":"is-locked"}"
                data-nav-scope="floor:${re(Q)}:${re(de)}:${re(j.id)}"
                title="${re(j.name)}${te?ge?` ｜ ${H} 条告警`:"":"（无权限）"}">
                ${ge?'<span class="pacom-elev-dot" aria-hidden="true"></span>':""}
                <span>${re(j.name)}</span>
                <span class="pacom-elev-tick"></span>
              </button>`}).join("")}
      </nav>
    `}function Je(H,de){const Q=I;if(Q.level==="floor")return xe?"":`
        <div class="pacom-canvas-dock" role="toolbar" aria-label="平面图图层与缩放控制">
          <button type="button" class="pacom-dock-btn" aria-pressed="${be==="devices"}" data-canvas-layer="devices">设备点位</button>
          <button type="button" class="pacom-dock-btn" aria-pressed="${be==="temp"}" data-canvas-layer="temp">温度热力</button>
          <button type="button" class="pacom-dock-btn" aria-pressed="${be==="occupancy"}" data-canvas-layer="occupancy">占用状态</button>
          <span class="pacom-dock-sep" aria-hidden="true"></span>
          <button type="button" class="pacom-dock-icon" data-zoom="out" title="缩小" aria-label="缩小">${se("minus",14)}</button>
          <button type="button" class="pacom-dock-btn" style="padding:0 8px; font-variant-numeric:tabular-nums;" data-zoom="reset" data-role="zoom-label" title="点击复位 100%">${Math.round($*100)}%</button>
          <button type="button" class="pacom-dock-icon" data-zoom="in" title="放大" aria-label="放大">${se("plus",14)}</button>
        </div>
      `;const D=S.length?Math.round(H/S.length*100):100,j=Q.level==="building"?"418 kWh":"1,248 kWh",te=Math.round(96.2*.45+93.6*.35+D*.2),we=Q.level==="building"?V(Q.buildingId).find(ge=>ge.id===Ae.floorId)??V(Q.buildingId)[0]:null;return`
      <div class="pacom-canvas-dock" role="region" aria-label="空间运行态势">
        <button type="button" class="pacom-dock-metric" data-go-analysis="health">
          <span class="pacom-dot pacom-dot--online"></span>
          <span>健康 <strong>${te}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-analysis="environment">
          <span>舒适度 <strong>96.2%</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-analysis="energy">
          <span>今日能耗 <strong>${j}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-alarms="1">
          <span class="pacom-dot ${de>0?"pacom-dot--warning":"pacom-dot--online"}"></span>
          <span>告警 <strong>${de}</strong></span>
        </button>
        ${Q.level==="building"&&we?`<span class="pacom-dock-sep" aria-hidden="true"></span>
               <button type="button" class="pacom-dock-btn" aria-pressed="true" data-nav-scope="floor:${re(Q.projectId)}:${re(Q.buildingId)}:${re(we.id)}">进入 ${re(we.name)} 平面图 →</button>`:""}
      </div>
    `}function ht(H,de){const Q=I,D=S.length?Math.round(H/S.length*100):100;if(Q.level==="all-projects")return`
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
            ${o.projects.map((ge,Ee)=>`
                <button type="button" class="pacom-pin is-selected" style="left:${Ee===0?50:28}%; top:${Ee===0?52:34}%; padding:0 12px; height:32px; font-size:12px;" data-nav-scope="project:${re(ge.id)}">
                  <span class="pacom-dot ${de>0?"pacom-dot--warning":"pacom-dot--online"}"></span>
                  <span>${re(ge.name)} ｜ 在线 ${D}%</span>
                </button>`).join("")}
          </div>
        </div>
      `;if(Q.level==="project"){const ge=o.projects.find(Ie=>Ie.id===Q.projectId)??o.projects[0],Ee=o.buildings.filter(Ie=>!ge||Ie.projectId===ge.id);return`
        <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 24px 72px; cursor:default;">
          <div style="position:relative; width:min(940px, 92%); border-radius:16px; overflow:hidden; box-shadow:0 14px 36px rgba(15,23,42,0.12); background:#fff;">
            <img src="${re(ge?.imageUrl??"./media/gzlab.jpg")}" alt="${re(ge?.name??"园区")}俯瞰" style="width:100%; max-height:72vh; object-fit:cover; display:block;" />
            ${Ee.map((Ie,he)=>{const Ze=Ie.id===Ae.buildingId;return`
                  <button type="button" class="pacom-pin ${Ze?"is-selected":""}" style="left:${he===0?56:38}%; top:${he===0?44:62}%; height:30px; padding:0 11px;" data-nav-scope="building:${re(Ie.projectId)}:${re(Ie.id)}">
                    <span class="pacom-dot ${Ze&&de>0?"pacom-dot--warning":"pacom-dot--online"}"></span>
                    <span>${re(Ie.name)} ｜ ${Ze?`在线 ${D}% ｜ 告警 ${de}`:"运行平稳"}</span>
                  </button>`}).join("")}
          </div>
        </div>
      `}if(Q.level==="building"){const ge=o.buildings.find(Ie=>Ie.id===Q.buildingId),Ee=V(Q.buildingId).find(Ie=>Ie.id===Ae.floorId)??V(Q.buildingId)[0];return`
        <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 68px 72px 24px; cursor:default;">
          <div style="position:relative; display:inline-block;">
            <img class="pacom-plan-img" src="${re(ge?.imageUrl??"./media/building-e.webp")}" alt="${re(ge?.name??"楼宇")} 整栋实景图" style="max-height:74vh;" />
            ${Ee?`<button type="button" class="pacom-pin is-selected" style="left:52%; top:38%; height:30px; padding:0 11px;" data-nav-scope="floor:${re(Q.projectId)}:${re(Q.buildingId)}:${re(Ee.id)}">
                    <span class="pacom-dot ${de>0?"pacom-dot--warning":"pacom-dot--online"}"></span>
                    <span>${re(ge?.name??"")} ${re(Ee.name)} ｜ 在线 ${H}/${S.length}</span>
                  </button>`:""}
          </div>
        </div>
      `}const j=o.floors.find(ge=>ge.id===Q.floorId),te=o.buildings.find(ge=>ge.id===Q.buildingId),we=U();return`
      <div class="pacom-canvas-stage" data-role="canvas-stage">
        ${xe?`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                <div class="pacom-alert-banner">${re(xe)}（已严格保留当前楼层上下文，不静默跳转到其他楼层）</div>
              </div>`:j?.plan?.imageUrl?`<div class="pacom-canvas-viewport" data-role="canvas-viewport" style="transform: translate(${J}px, ${ee}px) scale(${$});">
                <div class="pacom-plan-wrap">
                  <img class="pacom-plan-img" src="${re(j.plan.imageUrl)}" alt="${re(te?.name??"楼宇")} ${re(j.name)} 平面图" />
                  ${Bn(j,we,{selectedId:L,action:"filter-zone",detail:ge=>{if(be==="devices")return"";const Ee=S.filter(he=>he.floorId===j.id&&he.logicalZoneId===ge.id).map(he=>he.telemetry[be]).filter(he=>he&&!he.stale);if(be==="temp"){const he=Ee.flatMap(Ze=>typeof Ze.value=="number"&&Ze.unit==="°C"?[Ze.value]:[]);return he.length?`${(he.reduce((Ze,St)=>Ze+St,0)/he.length).toFixed(1)} °C`:"暂无温度数据"}const Ie=Ee.flatMap(he=>typeof he.value=="boolean"?[he.value]:[]);return Ie.length?Ie.some(Boolean)?"有人":"无人":"暂无占用数据"}})}
                  ${S.filter(ge=>ge.planPoint).map(ge=>{const Ee=M.some(da=>da.deviceId===ge.id&&da.status==="active"),Ie=y&&T==="alarms",he=L!=="all"&&ge.logicalZoneId!==L||Ie&&!Ee,Ze=Ie&&Ee?"background:var(--pacom-status-critical);":"",St=ge.planPoint.y*100;return`
                        <button type="button" class="pacom-pin ${ge.id===K&&ce?"is-selected":""} ${ge.connectivity==="offline"?"pacom-pin--offline":""} ${he?"pacom-pin--dimmed":""}"
                          style="left:${(ge.planPoint.x*100).toFixed(2)}%; top:${St.toFixed(2)}%; ${Ze}"
                          data-pin-device="${re(ge.id)}" title="${re(ge.name)}">
                          <span class="pacom-dot ${Ee?"pacom-dot--critical":ge.connectivity==="online"?"pacom-dot--online":"pacom-dot--offline"}"></span>
                          <span>${re(ms(ge))}</span>
                        </button>`}).join("")}
                </div>
              </div>`:`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                  <div class="dep-empty-card" style="max-width:440px;">
                    <div class="dep-empty-icon">${se("layers",20)}</div>
                    <strong style="font-size:16px; line-height:24px; font-weight:500; color:var(--pacom-text-primary);">${re(te?.name??"")} ${re(j?.name??"当前楼层")} 暂未上传 2D 平面底图</strong>
                    <span class="pacom-row-sub">完成底图上传与设备标记后，即可在此实时查看点位与控制设备。</span>
                    ${n.scope.visibleModules.includes("deployment")?`<a class="pacom-btn pacom-btn--primary" style="text-decoration:none;" href="#deployment?sec=floors&floor=${encodeURIComponent(j?.id??"")}">前往系统部署上传底图 →</a>`:""}
                  </div>
                </div>`}
      </div>
    `}function st(){if(I.level!=="floor"||!ce)return"";const H=S.find(he=>he.id===K);if(!H)return"";const de=H.category==="lighting",Q=H.category==="hvac",D=Number(H.telemetry.dimming?.value??50),j=Number(H.telemetry.setpoint?.value??24),te=P.has(H.id),we=M.filter(he=>he.deviceId===H.id&&he.status==="active"),ge=q.filter(he=>he.deviceId===H.id&&he.status!=="closed"),Ee=Q?[{name:"E7F_暖通空调与末端竣工图_v2.3.pdf",tag:"竣工图纸"},{name:"FCU-01_风机盘管维保与排障手册.pdf",tag:"维保手册"}]:de?[{name:"E7F_强电照明与DALI回路拓扑.pdf",tag:"回路图纸"}]:[{name:"E7F_BACnet_Modbus_点位映射表.xlsx",tag:"点位台账"}],Ie=de?[{label:"当前开关",value:D>0?"开启":"关闭"},{label:"当前亮度",value:`${D}%`},{label:"实时功率",value:D>0?`${Math.round(D*1.4)} W`:"0 W"},{label:"运行模式",value:te?"人工覆盖":"自动策略"}]:Q?[{label:"室内温度",value:`${H.telemetry.temp?.value??"23.8"}°C`},{label:"设定温度",value:`${j.toFixed(1)}°C`},{label:"运行工况",value:H.connectivity==="online"?"制冷运行":"通信离线"},{label:"控制模式",value:te?"人工覆盖":"自动策略"}]:H.category==="sensor"?[{label:"实时温度",value:`${H.telemetry.temp?.value??"23.4"}°C`},{label:"相对湿度",value:`${H.telemetry.humidity?.value??"52"}%`},{label:"CO₂ 浓度",value:`${H.telemetry.co2?.value??"485"} ppm`},{label:"采集状态",value:H.connectivity==="online"?"正常上报":"断流异常"}]:[{label:"通信状态",value:H.connectivity==="online"?"已连通":"离线"},{label:"通信协议",value:H.hardwareBinding?.protocol.toUpperCase()??"BACNET"},{label:"网络地址",value:H.hardwareBinding?.networkAddress??"-"},{label:"心跳延迟",value:H.connectivity==="online"?"18 ms":"--"}];return`
      <aside class="pacom-drawer" aria-label="设备详情与控制">
        <div class="pacom-drawer-head">
          <div style="min-width:0;">
            <h2 class="pacom-drawer-title">${re(H.name)}</h2>
            <div class="pacom-row-sub">${re(G(H.logicalZoneId))} ｜ ${re(gs[H.category])}</div>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <span class="pacom-badge ${H.connectivity==="online"?"pacom-badge--online":"pacom-badge--critical"}">
              ${H.connectivity==="online"?"在线":"离线"}
            </span>
            <button type="button" class="pacom-drawer-close" data-role="close-drawer" aria-label="关闭设备详情" title="关闭（Esc）">
              ${se("x",16)}
            </button>
          </div>
        </div>

        <div class="pacom-tabs" role="tablist" aria-label="设备档案分页" style="width:100%; justify-content:space-between;">
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${ke==="control"}" data-drawer-tab="control">控制与工况</button>
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${ke==="trend"}" data-drawer-tab="trend">趋势与告警${we.length>0?` (${we.length})`:""}</button>
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${ke==="profile"}" data-drawer-tab="profile">档案与图纸</button>
        </div>

        ${ke==="control"?`
            <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:6px;">
              ${Ie.map(he=>`
                  <div class="pacom-control-box" style="padding:8px 10px; gap:2px;">
                    <span class="pacom-row-sub">${he.label}</span>
                    <strong style="font-size:13px; font-weight:500;">${re(he.value)}</strong>
                  </div>`).join("")}
            </div>

            ${Q?`
                <div class="pacom-schematic-strip" aria-label="暖通工况简图">
                  <div style="display:flex; justify-content:space-between; align-items:center; font-size:12px;">
                    <span style="font-weight:500; color:var(--pacom-text-primary);">实时气流工况示意</span>
                    <span class="pacom-row-sub">${H.connectivity==="online"?"制冷运转":"通信离线"}</span>
                  </div>
                  <svg viewBox="0 0 300 44" style="width:100%; height:44px; display:block;">
                    <line x1="10" y1="22" x2="290" y2="22" stroke="oklch(85.12% 0 107)" stroke-width="2" stroke-dasharray="4 3" />
                    <rect x="12" y="10" width="46" height="24" rx="6" fill="var(--pacom-surface-card)" stroke="oklch(82% 0 107)" />
                    <text x="35" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-secondary)">回风 ${re(H.telemetry.temp?.value??"23.8")}°</text>
                    <rect x="80" y="8" width="54" height="28" rx="6" fill="${H.connectivity==="online"?"oklch(95% 0.04 145)":"var(--pacom-surface-recessed)"}" stroke="${H.connectivity==="online"?"var(--pacom-status-online)":"oklch(82% 0 107)"}" />
                    <text x="107" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">${H.connectivity==="online"?"冷盘管 开":"盘管 离线"}</text>
                    <circle cx="172" cy="22" r="13" fill="var(--pacom-surface-card)" stroke="${H.connectivity==="online"?"var(--pacom-accent-solid)":"oklch(75% 0 107)"}" stroke-width="1.5" />
                    <text x="172" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">风机</text>
                    <rect x="208" y="10" width="78" height="24" rx="6" fill="var(--pacom-surface-card)" stroke="var(--pacom-accent-solid)" />
                    <text x="247" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">送风 ${j.toFixed(1)}°C</text>
                  </svg>
                </div>`:""}

            ${de||Q?`
                <div class="pacom-control-box">
                  <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span style="font-weight:500; font-size:13px;">实时控制（网关逐设备回读）</span>
                    ${te&&l?`<button type="button" class="pacom-btn pacom-btn--ghost" style="height:24px; padding:0 8px; font-size:12px;" data-release-override="${re(H.id)}">恢复自动策略</button>`:l?"":'<span class="pacom-badge pacom-badge--neutral">只读</span>'}
                  </div>
                  ${H.connectivity==="offline"?'<div class="pacom-row-sub" style="color:var(--pacom-status-warning);">当前设备离线，下发后将返回网关回读超时回执。</div>':""}
                  ${de?`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" data-ctrl-cmd="lighting.power" data-ctrl-val="true" ${l?"":"disabled"}>开灯</button>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="lighting.power" data-ctrl-val="false" ${l?"":"disabled"}>关灯</button>
                      </div>
                      <label style="font-size:12px; display:flex; flex-direction:column; gap:4px;">
                        亮度目标：<strong>${D}%</strong>
                        <input type="range" name="ctrlDimming" min="0" max="100" step="10" value="${D}" data-ctrl-slider="lighting.dimming" ${l?"":"disabled"} />
                      </label>`:`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.power" data-ctrl-val="true" ${l?"":"disabled"}>开机</button>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.power" data-ctrl-val="false" ${l?"":"disabled"}>关机</button>
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <span style="font-size:12px;">设定温度：</span>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.setpoint" data-ctrl-val="${j-.5}" ${l?"":"disabled"}>-0.5°C</button>
                        <strong>${j.toFixed(1)}°C</strong>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.setpoint" data-ctrl-val="${j+.5}" ${l?"":"disabled"}>+0.5°C</button>
                      </div>`}
                </div>`:""}

            ${N?`
                <div class="pacom-control-box">
                  <div style="font-size:12px; font-weight:500;">最近批次：<code>${re(N.batchId)}</code></div>
                  <div class="pacom-receipt-list">
                    ${N.receipts.map(he=>{const Ze=el[he.status]??{text:he.status,badge:"pacom-badge--neutral"};return`
                          <div class="pacom-receipt-item">
                            <div>
                              <div><strong>${re(he.deviceId)}</strong> ｜ ${re(he.command)} → ${re(he.targetValue)}</div>
                              ${he.errorMessage?`<div style="color:var(--pacom-status-critical);">${re(he.errorMessage)}</div>`:""}
                            </div>
                            <span class="pacom-badge ${Ze.badge}">${Ze.text}</span>
                          </div>`}).join("")}
                  </div>
                </div>`:""}`:ke==="trend"?`
              <div class="pacom-control-box" style="padding:10px 12px; gap:6px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span class="pacom-row-sub">近 24 小时趋势（${de?"亮度 %":Q?"温度 °C":H.category==="sensor"?"室内温度 °C":"链路延迟 ms"}）</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost" style="height:22px; padding:0 6px; font-size:12px;" data-go-timeseries="${re(H.id)}">查看完整时序 →</button>
                </div>
                <svg viewBox="0 0 280 48" style="width:100%; height:48px; display:block;">
                  <line x1="0" y1="24" x2="280" y2="24" stroke="oklch(82% 0 107)" stroke-dasharray="3 3" />
                  <polyline fill="none" stroke="${H.connectivity==="online"?"var(--pacom-accent-solid)":"var(--pacom-status-offline)"}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="${de?"0,38 40,38 80,16 120,12 160,14 200,20 240,14 280,16":Q?"0,28 40,30 80,25 120,20 160,18 200,22 240,24 280,20":"0,24 40,25 80,23 120,21 160,20 200,22 240,21 280,22"}" />
                </svg>
              </div>

              <div class="pacom-control-box" style="gap:6px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span style="font-size:12px; font-weight:500;">本机活跃告警与未结工单</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost" style="height:22px; padding:0 6px; font-size:12px;" data-go-alarms="1">告警工单 →</button>
                </div>
                ${we.length===0&&ge.length===0?'<div class="pacom-row-sub">当前设备运行平稳，无未处理告警或工单。</div>':`${we.map(he=>`
                          <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-alarm-id="${re(he.id)}">
                            <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${re(he.title)}</span>
                            <span class="pacom-badge pacom-badge--warning">去诊断 →</span>
                          </button>`).join("")}${ge.map(he=>`
                          <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-wo-id="${re(he.id)}">
                            <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${re(he.title)}</span>
                            <span class="pacom-badge pacom-badge--accent">查看工单 →</span>
                          </button>`).join("")}`}
              </div>`:`
              <div class="pacom-control-box" style="gap:6px;">
                <span style="font-size:12px; font-weight:500;">上下游拓扑关系（Twin Relationships）</span>
                <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap; font-size:12px;">
                  <span class="pacom-badge pacom-badge--neutral">E7F 主控网关-01</span>
                  <span class="pacom-row-sub">→</span>
                  <span class="pacom-badge pacom-badge--accent">${re(ms(H))}</span>
                  <span class="pacom-row-sub">→</span>
                  <span class="pacom-badge pacom-badge--online">${re(G(H.logicalZoneId).replace(/^7F\s*/,""))}</span>
                </div>
              </div>

              <div class="pacom-control-box" style="gap:6px;">
                <span style="font-size:12px; font-weight:500;">关联竣工图纸与设备手册</span>
                ${O?`<div class="pacom-info-banner">${re(O)}</div>`:""}
                ${Ee.map(he=>`
                    <div class="pacom-receipt-item">
                      <span style="font-size:12px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${re(he.name)}">${re(he.name)}</span>
                      <button type="button" class="pacom-btn" style="height:24px; padding:0 8px; font-size:11px;" data-drawer-doc="${re(he.name)}">查阅</button>
                    </div>`).join("")}
              </div>

              <details class="pacom-tech-details" open>
                <summary><span>技术标识与硬件绑定</span>${se("chevron-down",12)}</summary>
                <div class="pacom-kv-grid">
                  <span class="pacom-kv-label">设备编号</span><span><code>${re(H.id)}</code> ｜ v${H.version}</span>
                  <span class="pacom-kv-label">图上点位</span><span>${H.planPoint?`x=${H.planPoint.x.toFixed(2)}, y=${H.planPoint.y.toFixed(2)} (图 v${H.planPoint.planVersion})`:"未标记"}</span>
                  <span class="pacom-kv-label">物理安装</span><span>${H.physicalInstalled?"现场已确认":"待现场复核"}</span>
                  <span class="pacom-kv-label">硬件绑定</span><span>${H.hardwareBinding?`${H.hardwareBinding.protocol.toUpperCase()} ｜ ${H.hardwareBinding.networkAddress}`:"未绑定"}</span>
                </div>
              </details>`}
      </aside>
    `}function Xe(H,de,Q){if(!Y)return"";const D=Math.max(0,S.length-H),j=ye==="week",te=M.filter(we=>we.status==="active").slice(0,2);return`
      <div class="pacom-briefing-pop" style="width:420px; top:48px; right:20px;" role="dialog" aria-label="运行简报" data-role="briefing-pop">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
          <div>
            <strong style="font-size:14px; font-weight:500;">E7F ${j?"本周运行汇总简报":"今日值班晨报"}</strong>
            <div class="pacom-row-sub">广州 26°C 多云 ｜ 湿度 64% ｜ 舒适度达标 96.2%</div>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <div class="pacom-tabs">
              <button type="button" class="pacom-tab" style="height:24px; padding:0 8px; font-size:12px;" aria-selected="${!j}" data-briefing-period="today">今日值班</button>
              <button type="button" class="pacom-tab" style="height:24px; padding:0 8px; font-size:12px;" aria-selected="${j}" data-briefing-period="week">本周汇总</button>
            </div>
            <button type="button" class="pacom-drawer-close" data-toggle-briefing="1" aria-label="关闭简报">${se("x",16)}</button>
          </div>
        </div>
        <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:6px;">
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">${j?"本周累计节能":"昨日能耗偏差"}</span><strong style="color:var(--pacom-status-online);">${j?"-7.1%（省 ¥342）":"-6.4%（省 ¥48）"}</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">均温 / 在线率</span><strong>${re(Q)}°C ｜ ${H}/${S.length}</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">待处理告警 / 离线</span><strong style="color:var(--pacom-status-warning);">${de} 告警 ｜ ${D} 离线</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">人工覆盖 / 未结工单</span><strong>${Math.max(1,P.size)} 覆盖 ｜ ${q.filter(we=>we.status!=="closed").length} 工单</strong></div>
        </div>
        ${te.length>0?`<div style="display:flex; flex-direction:column; gap:5px;">
                <span class="pacom-row-sub">优先关注事项（点击直达）</span>
                ${te.map(we=>`
                    <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-alarm-id="${re(we.id)}">
                      <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${re(we.title)}</span>
                      <span class="pacom-badge pacom-badge--warning">去处置 →</span>
                    </button>`).join("")}
              </div>`:""}
        <div style="display:flex; justify-content:space-between; gap:8px;">
          <button type="button" class="pacom-btn" data-export-briefing="1">导出简报 (.txt)</button>
          <button type="button" class="pacom-btn pacom-btn--primary" data-go-alarms="1">进入告警工单 →</button>
        </div>
      </div>
    `}function He(){if(o.projects.length===0){e.innerHTML=`
        <div class="pacom-shell" style="position:relative;">
          <header class="pacom-header">
            <div class="pacom-header-top">
              <div class="pacom-title-group">
                <h1 class="pacom-title">首页</h1>
                ${Wt({tree:o,session:n,scope:I,activeAlarmCount:0,isOpen:!1,searchKeyword:""})}
              </div>
            </div>
          </header>
          <main class="pacom-spatial-stage" style="display:flex; align-items:center; justify-content:center; padding:24px;">
            <div class="dep-empty-card" style="max-width:520px; width:100%; background:var(--pacom-surface-card);">
              <div class="dep-empty-icon">${se("building-2",20)}</div>
              <strong style="font-size:16px; font-weight:500; color:var(--pacom-text-primary);">尚未创建任何项目</strong>
              <span class="pacom-row-sub" style="max-width:400px;">当前机构还未建立空间档案。先创建首个项目并添加楼宇、楼层与平面图，即可在此查看全景与实时设备态势。</span>
              <div class="dep-empty-steps">
                <span>1. 创建项目</span>
                <span>→</span>
                <span>2. 添加楼宇与楼层</span>
                <span>→</span>
                <span>3. 上传平面图</span>
              </div>
              <button type="button" class="pacom-btn pacom-btn--primary" data-go-create-first-project="1" ${n.scope.canEditDeployment?"":"disabled"}>+ 创建第一个项目</button>
            </div>
          </main>
        </div>
      `,e.querySelector("[data-go-create-first-project]")?.addEventListener("click",()=>{window.location.hash="#deployment?sec=projects&new=project"});return}const H=M.filter(D=>D.status==="active").length,de=S.filter(D=>D.connectivity==="online").length,Q=S.find(D=>D.category==="sensor")?.telemetry.temp?.value??"23.4";e.innerHTML=`
      <div class="pacom-shell" style="position:relative;">
        <header class="pacom-header">
          <div class="pacom-header-top">
            <div class="pacom-title-group">
              <h1 class="pacom-title">首页</h1>
              ${Wt({tree:o,session:n,scope:I,activeAlarmCount:H,isOpen:c,searchKeyword:_})}
            </div>

            <div class="pacom-header-meta" style="flex-shrink:0;">
              ${xe?'<span class="pacom-badge pacom-badge--online"><span class="pacom-dot pacom-dot--online"></span>实时连接</span>':`<button type="button" class="pacom-pulse-btn" data-toggle-briefing="1" aria-expanded="${Y}" title="点击查看今日运行简报">
                      <span class="pacom-dot pacom-dot--online"></span>
                      <span>${de}/${S.length} 在线 ｜ ${re(Q)}°C ｜ 简报</span>
                      <span style="display:inline-flex; color:var(--pacom-text-secondary);">${tl}</span>
                    </button>`}
            </div>
          </div>
        </header>

        ${Xe(de,H,Q)}

        <main class="pacom-spatial-stage">
          ${$e(H)}
          ${ht(de,H)}
          ${We(H)}
          ${Je(de,H)}
          ${st()}
        </main>
      </div>
    `,It()}function It(){ca(e,{onToggle:()=>{c=!c,c&&(Y=!1,y=!1),He(),c&&e.querySelector("[data-global-space-search]")?.focus()},onSearch:D=>{_=D,He();const j=e.querySelector("[data-global-space-search]");j&&(j.focus(),j.setSelectionRange(D.length,D.length))},onPick:D=>{c=!1,X(D)}}),e.querySelectorAll("[data-nav-scope]").forEach(D=>{D.addEventListener("click",j=>{j.stopPropagation(),D.dataset.navScope&&X(ae(D.dataset.navScope))})}),e.querySelectorAll("[data-hud-tab]").forEach(D=>{D.addEventListener("click",j=>{j.stopPropagation();const te=D.dataset.hudTab;y&&T===te?y=!1:(T=te,y=!0,c=!1,Y=!1),He()})}),e.querySelectorAll("[data-toggle-hud]").forEach(D=>{D.addEventListener("click",j=>{j.stopPropagation(),y=!y,y&&(c=!1,Y=!1),He()})}),e.querySelectorAll("[data-close-hud]").forEach(D=>{D.addEventListener("click",j=>{j.stopPropagation(),y=!1,He()})});const H=e.querySelector('[data-role="search"]');H?.addEventListener("focus",()=>{y||(y=!0,c=!1,Y=!1,ve())}),H?.addEventListener("input",D=>{k=D.currentTarget.value,y=!0,ve()}),e.querySelector('[data-role="category"]')?.addEventListener("change",D=>{R=D.currentTarget.value,He()}),e.querySelectorAll("[data-filter-zone]").forEach(D=>{D.addEventListener("click",j=>{j.stopPropagation(),L=D.dataset.filterZone??"all",He()})}),e.querySelectorAll("[data-select-device]").forEach(D=>{D.addEventListener("click",j=>{j.target.tagName!=="INPUT"&&(K=D.dataset.selectDevice??null,ce=!0,He())})}),e.querySelectorAll("[data-check-device]").forEach(D=>{D.addEventListener("change",()=>{const j=D.dataset.checkDevice;j&&(D.checked?Z.add(j):Z.delete(j),He())})}),e.querySelectorAll("[data-pin-device]").forEach(D=>{D.addEventListener("click",j=>{j.stopPropagation(),K=D.dataset.pinDevice??null,ce=!0,c=!1,Y=!1,He()})}),e.querySelector('[data-role="close-drawer"]')?.addEventListener("click",()=>{ce=!1,He()}),e.querySelectorAll("[data-drawer-tab]").forEach(D=>{D.addEventListener("click",()=>{ke=D.dataset.drawerTab??"control",O="",He()})}),e.querySelectorAll("[data-drawer-doc]").forEach(D=>{D.addEventListener("click",()=>{O=`已调阅「${D.dataset.drawerDoc??""}」（完整工程文档库见「系统部署 → 楼层与功能区」）。`,He()})}),e.querySelectorAll("[data-briefing-period]").forEach(D=>{D.addEventListener("click",()=>{ye=D.dataset.briefingPeriod??"today",He()})}),e.querySelectorAll("[data-go-alarm-id]").forEach(D=>{D.addEventListener("click",()=>{const j=D.dataset.goAlarmId??"";window.location.hash=j?`#alarms?alarm=${encodeURIComponent(j)}`:"#alarms"})}),e.querySelectorAll("[data-go-wo-id]").forEach(D=>{D.addEventListener("click",()=>{const j=D.dataset.goWoId??"";window.location.hash=j?`#alarms?wo=${encodeURIComponent(j)}`:"#alarms"})}),e.querySelector("[data-release-override]")?.addEventListener("click",D=>{const j=D.currentTarget.dataset.releaseOverride;j&&(P.delete(j),He())}),e.querySelectorAll("[data-zone-power]").forEach(D=>{D.addEventListener("click",j=>{j.stopPropagation();const te=D.dataset.zonePower,we=D.dataset.zoneVal==="true";if(!te)return;const ge=S.filter(Ie=>Ie.logicalZoneId===te&&Ie.category==="lighting").map(Ie=>Ie.id),Ee=S.filter(Ie=>Ie.logicalZoneId===te&&Ie.category==="hvac").map(Ie=>Ie.id);ge.length?z(ge,"lighting.power",we):Ee.length&&z(Ee,"hvac.power",we)})}),e.querySelectorAll("[data-locate-device]").forEach(D=>{D.addEventListener("click",()=>{const j=D.dataset.locateDevice;j&&(K=j,ce=!0,y=!1,He())})}),e.querySelectorAll("[data-go-alarms]").forEach(D=>{D.addEventListener("click",()=>{window.location.hash="#alarms"})}),e.querySelectorAll("[data-go-analysis]").forEach(D=>{D.addEventListener("click",()=>{const j=D.dataset.goAnalysis||"energy";window.location.hash=`#analysis?cat=${encodeURIComponent(j)}`})}),e.querySelectorAll("[data-go-timeseries]").forEach(D=>{D.addEventListener("click",()=>{const j=D.dataset.goTimeseries||"";window.location.hash=`#analysis?tab=timeseries&device=${encodeURIComponent(j)}`})}),e.querySelectorAll("[data-toggle-briefing]").forEach(D=>{D.addEventListener("click",j=>{j.stopPropagation(),Y=!Y,Y&&(c=!1,y=!1),He()})}),e.querySelector("[data-export-briefing]")?.addEventListener("click",()=>{const D=S.filter(Ie=>Ie.connectivity==="online").length,j=M.filter(Ie=>Ie.status==="active").length,te=["PACOM Station 今日运行简报（广实2号园 E栋 7F）",`生成时间：${new Date().toLocaleString("zh-CN")}`,"室外气象：26°C 多云 ｜ 湿度 64%","昨日能耗偏差：-6.4%（预计节省 ¥48）",`设备在线：${D}/${S.length}（离线 ${S.length-D} 台）`,`待处理告警：${j} 条`,`人工覆盖中：${P.size} 台`].join(`
`),we=new Blob([te],{type:"text/plain;charset=utf-8;"}),ge=URL.createObjectURL(we),Ee=document.createElement("a");Ee.href=ge,Ee.download="pacom-daily-briefing.txt",Ee.click(),URL.revokeObjectURL(ge)}),e.querySelectorAll("[data-ctrl-cmd]").forEach(D=>{D.addEventListener("click",()=>{if(!K||!D.dataset.ctrlCmd)return;const j=D.dataset.ctrlVal??"",te=j==="true"?!0:j==="false"?!1:Number(j);z([K],D.dataset.ctrlCmd,te)})}),e.querySelector("[data-ctrl-slider]")?.addEventListener("change",D=>{const j=D.currentTarget;!K||!j.dataset.ctrlSlider||z([K],j.dataset.ctrlSlider,Number(j.value))}),e.querySelectorAll("[data-batch-cmd]").forEach(D=>{D.addEventListener("click",()=>{const j=Array.from(Z),te=D.dataset.batchVal??"",we=te==="true"?!0:te==="false"?!1:te;z(j,D.dataset.batchCmd,we)})}),e.querySelectorAll("[data-ack-alarm]").forEach(D=>{D.addEventListener("click",async()=>{!D.dataset.ackAlarm||I.level!=="floor"||!m||(await t.acknowledgeAlarm(D.dataset.ackAlarm,"首页快速确认"),M=await t.listAlarms(I.floorId),He())})}),e.querySelectorAll("[data-canvas-layer]").forEach(D=>{D.addEventListener("click",()=>{const j=D.dataset.canvasLayer;j&&(be=j,He())})}),e.querySelectorAll("[data-zoom]").forEach(D=>{D.addEventListener("click",()=>{const j=D.dataset.zoom;j==="in"?$=Math.min(2.6,Number(($+.2).toFixed(2))):j==="out"?$=Math.max(.6,Number(($-.2).toFixed(2))):($=1,J=0,ee=0),B()})}),e.querySelector('[data-role="elevation-scrubber"]')?.addEventListener("wheel",D=>{D.preventDefault();const j=I;if(j.level!=="building"&&j.level!=="floor")return;const te=V(j.buildingId),we=[...g?[{level:"building",projectId:j.projectId,buildingId:j.buildingId}]:[],...te.map(Ie=>({level:"floor",projectId:j.projectId,buildingId:j.buildingId,floorId:Ie.id}))],ge=we.findIndex(Ie=>Ie.level==="building"?j.level==="building":Ie.level==="floor"&&j.level==="floor"&&Ie.floorId===j.floorId);if(ge<0)return;const Ee=Math.max(0,Math.min(we.length-1,ge+(D.deltaY>0?1:-1)));Ee!==ge&&we[Ee]&&X(we[Ee])},{passive:!1});const Q=e.querySelector('[data-role="canvas-stage"]');if(Q&&!xe){let D=!1,j=!1,te=0,we=0,ge=0,Ee=0;Q.addEventListener("pointerdown",he=>{he.target?.closest("button, [data-filter-zone], input, select, .pacom-drawer, .pacom-hud-search-wrap")||(D=!0,j=!1,te=he.clientX,we=he.clientY,ge=J,Ee=ee,Q.classList.add("is-panning"),Q.setPointerCapture?.(he.pointerId))}),Q.addEventListener("pointermove",he=>{if(!D)return;const Ze=he.clientX-te,St=he.clientY-we;(Math.abs(Ze)>3||Math.abs(St)>3)&&(j=!0),J=ge+Ze,ee=Ee+St,B()});const Ie=()=>{D&&(D=!1,Q.classList.remove("is-panning"),!j&&(y||c||Y)&&(y=!1,c=!1,Y=!1,He()))};Q.addEventListener("pointerup",Ie),Q.addEventListener("pointercancel",Ie),Q.addEventListener("wheel",he=>{he.preventDefault();const Ze=he.deltaY<0?.12:-.12;$=Math.max(.6,Math.min(2.6,Number(($+Ze).toFixed(2)))),B()},{passive:!1}),Q.addEventListener("dblclick",he=>{he.target?.closest("button")||($=1,J=0,ee=0,B())})}else e.querySelector(".pacom-spatial-stage")?.addEventListener("click",D=>{D.target?.closest("button, [data-filter-zone], input, select, .pacom-hud-search-wrap, .pacom-space-popover, .pacom-briefing-pop")||(y||c||Y)&&(y=!1,c=!1,Y=!1,He())})}e.addEventListener("keydown",H=>{H.key==="Escape"&&(c||Y||y||ce)&&(c=!1,Y=!1,y=!1,ce=!1,He())}),await X(I,!0)}const nl=new Set(["lighting","hvac","alarm_rules"]),bs={lighting:"照明",hvac:"暖通",alarm_rules:"告警",cbm:"工时维保"},Ya=[{id:"comfort",title:"舒适优先",badge:"100% 准点达温",desc:"所有功能区在入驻时刻前全部达到设定温度，适合重要接待与精密实验时段。",estSaving:"预计节能 4%–6%",predictedStart:"08:02（提前 28 分钟）",savedHours:"2.4 小时"},{id:"balanced",title:"均衡节能（推荐）",badge:"动态预冷/预热",desc:"结合室外气象与历史热特性智能推迟开机，兼顾实验与办公舒适度。",estSaving:"预计节能 10%–14%",predictedStart:"08:12（推迟 18 分钟）",savedHours:"6.5 小时"},{id:"savings",title:"极致节能",badge:"无人区零新风",desc:"优先保障核心有人员区域，非占用区自动切入值守温区并降低新风负荷。",estSaving:"预计节能 16%–22%",predictedStart:"08:21（推迟 27 分钟）",savedHours:"10.8 小时"}];function sl(e){const t=new Set;for(const n of e.actions)n.command.startsWith("lighting")?t.add("照明"):n.command.startsWith("hvac")?t.add("暖通"):t.add("综合");return Array.from(t)}function ol(e,t,n){const o=n?"var(--pacom-accent-solid)":"var(--pacom-text-muted)";return`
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
  `}async function ll(e,t,n){let o=ia(),l=!1,m="",[p,d,u,b]=await Promise.all([t.getSpatialTree(),t.listScenes(Ae.floorId),t.getRuntimeSettings(Ae.projectId),t.getFloorDevices(Ae.floorId).catch(()=>[])]),f="manual",h="balanced",g="all",E=null,I="",T=!1,y=!1,c=!1,_="all",k=null,R="",L="",le=[{id:"dev-e7f-hvac-01",name:"东侧实验区 FCU-01",reason:"现场手动设为 22.5°C（剩 2h 18m 自动释放）"}];const ie=[{id:"cmd-1",at:"今日 12:15",source:"自动排程",device:"西侧办公区主照明",action:"调光 → 50%",status:"verified"},{id:"cmd-2",at:"今日 10:42",source:"条件联动",device:"东侧实验区 FCU-01",action:"节能设定 → 24.5°C",status:"overridden"},{id:"cmd-3",at:"今日 08:12",source:"自动排程",device:"E7F 全部空调",action:"OSS 动态预冷启动",status:"verified"},{id:"cmd-4",at:"昨日 21:30",source:"自动排程",device:"西侧办公区 VAV-02",action:"夜间关停",status:"timeout"}],Se=[{id:"cbm-fcu-01",name:"FCU 滤网清洗与风机轴承检查",equipment:"东侧实验区 FCU-01",runtimeHours:482,thresholdHours:500,enabled:!0,lastReset:"2026-09-14（CMMS 关单自动重置）"},{id:"cbm-vav-02",name:"VAV 执行器行程标定与风阀巡检",equipment:"西侧办公区 VAV-02",runtimeHours:310,thresholdHours:600,enabled:!0,lastReset:"2026-10-02（CMMS 关单自动重置）"}],pe=[{deviceId:b[0]?.id??"dev-e7f-lt-01",command:"lighting.dimming",targetValue:"60"}],oe=[{id:"sch-morning",name:"工作日早间预冷与公区启动",windowLabel:`周一至周五 ｜ ${u.calendar.workdayStart} – ${u.calendar.workdayEnd}（节假日跳过）`,scope:"E7F 全部空调与公区照明",ossManaged:!0,startHour:8.5,endHour:18.5,enabled:!0},{id:"sch-noon",name:"午间办公区柔光节能（50%）",windowLabel:"周一至周五 ｜ 12:15 – 13:45",scope:"E7F 开放办公区照明",ossManaged:!1,startHour:12.25,endHour:13.75,enabled:!0},{id:"sch-night",name:"夜间值守巡检与非必要回路关闭",windowLabel:`每日 ｜ ${u.calendar.nightGuardStart} – 次日 ${u.calendar.nightGuardEnd}`,scope:"E7F 非实验室区域",ossManaged:!1,startHour:21.5,endHour:6.5,enabled:!0}],K=t.subscribeFloorEvents(Ae.floorId,async ke=>{ke.type==="control.receipt.updated"&&E?.batchId===ke.batchId&&(E=await t.getControlBatch(ke.batchId),ce())});function ce(){const ke=I.trim().toLowerCase(),O=ke?d.filter($=>`${$.name} ${$.description}`.toLowerCase().includes(ke)):d,Y=u.rules.filter($=>nl.has($.category)),ye=g==="all"?Y:g==="cbm"?[]:Y.filter($=>$.category===g),be=g==="all"||g==="cbm",P=_==="issues"?ie.filter($=>$.status!=="verified"):ie,Z=Ya.find($=>$.id===h)??Ya[1],S=n.scope.canControlDevices,M=n.scope.canEditScenes,q=n.scope.canEditSettings,N=n.scope.activeOverrides.find($=>$.module==="settings"&&$.status==="active");e.innerHTML=`
      <div class="pacom-shell" style="position:relative;">
        <header class="pacom-header">
          <div class="pacom-header-top">
            <div class="pacom-title-group">
              <h1 class="pacom-title">场景</h1>
              ${Wt({tree:p,session:n,scope:o,isOpen:l,searchKeyword:m})}
            </div>

            <div class="pacom-header-meta">
              ${f==="rules"?q?N?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>':""}
              <button type="button" class="pacom-badge ${le.length>0?"pacom-badge--warning":"pacom-badge--online"}" style="border:0; cursor:pointer; height:26px; padding:0 10px;" data-toggle-overrides="1" title="安全优先级：人工覆盖 > 快捷场景 > 条件联动 > 排程与节能">
                ${le.length>0?`人工覆盖中：${le.length} 台 ${se("chevron-down",12)}`:`全部自动托管 ${se("check",12)}`}
              </button>
              <button type="button" class="pacom-btn ${c?"pacom-btn--primary":""}" data-toggle-cmdlog="1">执行日志（${ie.length}）</button>
              ${f==="manual"?`<button class="pacom-btn pacom-btn--primary" data-toggle-create="1" ${M?"":"disabled"}>${T?"收起表单":"+ 新建场景"}</button>`:f==="schedule_oss"?'<button class="pacom-btn" data-go-settings="1">调整工作日历 →</button>':""}
            </div>
          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="场景分类">
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${f==="manual"}" data-scene-tab="manual">快捷场景（${d.length}）</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${f==="schedule_oss"}" data-scene-tab="schedule_oss">排程与节能</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${f==="rules"}" data-scene-tab="rules">条件联动（${Y.length+Se.length}）</button>
          </nav>
        </header>

        ${y?`
            <div class="pacom-briefing-pop" style="width:380px;" role="dialog" aria-label="人工覆盖设备管理">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <div>
                  <strong style="font-size:14px; font-weight:500;">人工覆盖中设备（${le.length}）</strong>
                  <div class="pacom-row-sub">自动排程与节能策略已暂停，释放后恢复托管</div>
                </div>
                <button type="button" class="pacom-drawer-close" data-toggle-overrides="1" aria-label="关闭">${se("x",16)}</button>
              </div>
              ${le.length===0?'<div class="pacom-info-banner">当前无人工覆盖设备，所有可控设备均按自动策略运行。</div>':le.map($=>`
                        <div class="pacom-receipt-item">
                          <div>
                            <div style="font-weight:500; font-size:13px;">${a($.name)}</div>
                            <div class="pacom-row-sub">${a($.reason)}</div>
                          </div>
                          <button type="button" class="pacom-btn" data-release-one="${a($.id)}" ${S?"":"disabled"}>恢复自动</button>
                        </div>`).join("")}
              ${le.length>0?`<button type="button" class="pacom-btn pacom-btn--primary" data-release-all-overrides="1" ${S?"":"disabled"}>一键全部恢复自动策略</button>`:""}
            </div>`:""}

        ${c?`
            <aside class="pacom-drawer-side" role="dialog" aria-label="策略指令执行流水">
              <div style="padding:14px 18px; border-bottom:var(--hw) solid var(--pacom-border-subtle); display:flex; justify-content:space-between; align-items:center; gap:8px;">
                <div>
                  <strong style="font-size:15px; font-weight:500;">策略执行日志（Viewing Commands）</strong>
                  <div class="pacom-row-sub">自动排程、联动与场景下发的实时回读流水</div>
                </div>
                <button type="button" class="pacom-drawer-close" data-toggle-cmdlog="1" aria-label="关闭执行日志">${se("x",16)}</button>
              </div>
              <div style="padding:10px 18px; border-bottom:var(--hw) solid var(--pacom-border-subtle); display:flex; justify-content:space-between; align-items:center;">
                <div class="pacom-tabs">
                  <button class="pacom-tab" aria-selected="${_==="all"}" data-log-filter="all">全部（${ie.length}）</button>
                  <button class="pacom-tab" aria-selected="${_==="issues"}" data-log-filter="issues">异常与被覆盖</button>
                </div>
                <span class="pacom-row-sub">共 ${P.length} 条</span>
              </div>
              <div style="flex:1; overflow-y:auto; padding:12px 18px; display:flex; flex-direction:column; gap:8px;">
                ${P.map($=>`
                    <div class="pacom-receipt-item" style="align-items:flex-start;">
                      <div style="display:flex; flex-direction:column; gap:2px;">
                        <div style="display:flex; align-items:center; gap:6px;">
                          <strong style="font-size:13px;">${a($.device)}</strong>
                          <span class="pacom-badge pacom-badge--neutral">${a($.source)}</span>
                        </div>
                        <span class="pacom-row-sub">${a($.action)} ｜ ${a($.at)}</span>
                      </div>
                      <span class="pacom-badge ${$.status==="verified"?"pacom-badge--online":$.status==="overridden"?"pacom-badge--warning":"pacom-badge--critical"}">
                        ${$.status==="verified"?"回读确认":$.status==="overridden"?"覆盖跳过":"回读超时"}
                      </span>
                    </div>`).join("")}
              </div>
            </aside>`:""}

        <div class="pacom-content-page" style="padding:6px 4px 28px;">
          ${R?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${a(R)}</span></div>`:""}
          ${L?`<div class="pacom-alert-banner">${a(L)}</div>`:""}

          ${f==="manual"?`
              ${E?`
                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <div style="display:flex; align-items:center; gap:8px;">
                        <h2 class="pacom-section-title">最近执行逐设备回执</h2>
                        <span class="pacom-badge pacom-badge--accent">批次 ${a(E.batchId)}</span>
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
                            ${E.receipts.map($=>`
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

              ${T?`
                  <section class="pacom-section">
                    <h2 class="pacom-section-title">新建快捷场景（多设备动作编排）</h2>
                    <form class="pacom-settings-card" data-role="new-scene-form">
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">场景名称与说明</span>
                          <span class="pacom-setting-desc">例如「实验区午休调光」「重要来访接待模式」</span>
                        </div>
                        <div class="pacom-setting-control" style="width:min(460px,100%); gap:8px;">
                          <input class="pacom-input" name="name" placeholder="场景名称" required />
                          <input class="pacom-input" name="description" placeholder="联动效果说明" required />
                        </div>
                      </div>
                      <div class="pacom-setting-row" style="flex-direction:column; align-items:stretch; gap:8px;">
                        <div style="display:flex; justify-content:space-between; align-items:center;">
                          <span class="pacom-setting-title">联动动作列表（${pe.length} 条）</span>
                          <button type="button" class="pacom-btn" data-add-draft-action="1">+ 添加动作行</button>
                        </div>
                        ${pe.map(($,J)=>`
                            <div style="display:grid; grid-template-columns:1.2fr 1fr 110px auto; gap:8px; align-items:center;">
                              <select class="pacom-select" name="draftDevice-${J}" data-draft-dev="${J}" aria-label="目标设备">
                                ${b.map(ee=>`<option value="${a(ee.id)}" ${ee.id===$.deviceId?"selected":""}>${a(ee.name)}</option>`).join("")}
                              </select>
                              <select class="pacom-select" name="draftCommand-${J}" data-draft-cmd="${J}" aria-label="执行指令">
                                <option value="lighting.dimming" ${$.command==="lighting.dimming"?"selected":""}>照明调光 (%)</option>
                                <option value="lighting.power" ${$.command==="lighting.power"?"selected":""}>照明开关 (true/false)</option>
                                <option value="hvac.setpoint" ${$.command==="hvac.setpoint"?"selected":""}>空调设温 (°C)</option>
                              </select>
                              <input class="pacom-input" name="draftTargetValue-${J}" data-draft-val="${J}" value="${a($.targetValue)}" placeholder="目标值" aria-label="目标值" />
                              <button type="button" class="pacom-btn pacom-btn--ghost" data-del-draft-action="${J}" ${pe.length<=1?"disabled":""}>移除</button>
                            </div>`).join("")}
                      </div>
                      <div class="pacom-setting-row" style="justify-content:flex-end;">
                        <button class="pacom-btn" type="button" data-toggle-create="1">取消</button>
                        <button class="pacom-btn pacom-btn--primary" type="submit" ${M?"":"disabled"}>保存场景</button>
                      </div>
                    </form>
                  </section>`:""}

              <div class="pacom-table-toolbar" style="padding:0; border:0;">
                <input class="pacom-input" name="sceneSearch" style="max-width:300px;" data-scene-search placeholder="搜索快捷场景名称或说明…" value="${a(I)}" aria-label="搜索快捷场景" />
                <span class="pacom-row-sub">共 ${O.length} 个一键场景</span>
              </div>

              <div style="display:grid; grid-template-columns:repeat(auto-fill,minmax(320px,1fr)); gap:14px;">
                ${O.length===0?'<div class="pacom-card" style="grid-column:1/-1;"><div class="pacom-empty-state"><strong>暂无匹配场景</strong><span>可清空搜索条件或点击右上角新建快捷场景。</span></div></div>':O.map($=>{const J=sl($),ee=$.actions.slice(0,3).map(je=>{const U=b.find(X=>X.id===je.deviceId)?.name.replace(/^东侧实验区\s*|^西侧办公区\s*/,"")??je.deviceId,V=je.command==="lighting.dimming"?`亮度 ${je.targetValue}%`:je.command==="hvac.setpoint"?`设温 ${je.targetValue}°C`:je.targetValue?"开启":"关闭";return`<span class="pacom-badge pacom-badge--neutral">${a(U)} → ${a(V)}</span>`}).join("");return`
                            <section class="pacom-card" style="gap:10px;">
                              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                                <strong style="font-size:15px; font-weight:500;">${a($.name)}</strong>
                                <div style="display:flex; gap:4px; flex-wrap:wrap;">
                                  ${J.map(je=>`<span class="pacom-badge pacom-badge--accent">${a(je)}</span>`).join("")}
                                  <span class="pacom-badge pacom-badge--neutral">${$.actions.length} 动作</span>
                                </div>
                              </div>
                              <p style="margin:0; font-size:13px; color:var(--pacom-text-secondary); line-height:20px;">${a($.description)}</p>
                              <div style="display:flex; gap:6px; flex-wrap:wrap;">${ee}</div>
                              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle); margin-top:auto;">
                                <div class="pacom-row-sub">
                                  最近执行：${a($.lastExecutedAt?$.lastExecutedAt.slice(5,16).replace("T"," "):"尚未执行")}
                                </div>
                                <button class="pacom-btn pacom-btn--primary" data-exec-scene="${a($.id)}" ${S?"":"disabled"}>一键执行</button>
                              </div>
                            </section>`}).join("")}
              </div>`:f==="schedule_oss"?`
                <div class="pacom-kpi-strip pacom-kpi-strip--3" role="region" aria-label="优化启停运行状态">
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">当前优化启停模式</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${Z.title}</div>
                    <span class="pacom-kpi-delta">${Z.estSaving}</span>
                  </div>
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">明日预测预启动时刻</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${Z.predictedStart}</div>
                    <span class="pacom-kpi-delta">结合室外气象与热惯性动态计算</span>
                  </div>
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">本周累计节省运行工时</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${Z.savedHours}</div>
                    <span class="pacom-kpi-delta">当前人工覆盖挂起：${le.length} 台</span>
                  </div>
                </div>

                <section class="pacom-section">
                  <div class="pacom-section-head">
                    <h2 class="pacom-section-title">智能启停节能策略（OSS）</h2>
                    <span class="pacom-row-sub">作用于下方标记为「OSS 托管」的排程</span>
                  </div>
                  <div class="pacom-mode-grid">
                    ${Ya.map($=>`
                      <button type="button" class="pacom-mode-card" aria-pressed="${h===$.id}" data-oss-mode="${$.id}" ${S?"":"disabled"}>
                        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                          <strong style="font-size:15px; font-weight:500;">${$.title}</strong>
                          <span class="pacom-badge ${h===$.id?"pacom-badge--online":"pacom-badge--neutral"}">${h===$.id?"当前生效":$.badge}</span>
                        </div>
                        <span class="pacom-setting-desc">${$.desc}</span>
                        <span class="pacom-row-sub" style="margin-top:4px; color:var(--pacom-text-primary); font-weight:500;">${$.estSaving}</span>
                      </button>`).join("")}
                  </div>
                </section>

                <section class="pacom-section">
                  <div class="pacom-section-head">
                    <h2 class="pacom-section-title">E7F 自动排程时间表</h2>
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
                          ${oe.map($=>`
                              <tr>
                                <td>
                                  <div style="font-weight:500; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                    <span>${a($.name)}</span>
                                    ${$.ossManaged?'<span class="pacom-badge pacom-badge--accent">OSS 托管</span>':""}
                                  </div>
                                  <div class="pacom-row-sub">${a($.windowLabel)}</div>
                                </td>
                                <td>${ol($.startHour,$.endHour,$.enabled)}</td>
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
                      ${["all","lighting","hvac","alarm_rules","cbm"].map($=>{const J=$==="all"?"全部":bs[$]??$,ee=$==="all"?Y.length+Se.length:$==="cbm"?Se.length:Y.filter(je=>je.category===$).length;return`
                            <button type="button" class="pacom-count-pill" aria-pressed="${g===$}" data-rule-cat="${$}">
                              <span>${J}</span><span class="pacom-count-num">${ee}</span>
                            </button>`}).join("")}
                    </div>
                  </div>
                  <div class="pacom-settings-card">
                    ${ye.map($=>{const J=k===$.id;return`
                          <div class="pacom-setting-row" style="flex-direction:column; align-items:stretch; gap:10px;">
                            <div style="display:flex; align-items:center; justify-content:space-between; gap:16px; flex-wrap:wrap;">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">
                                  <span class="pacom-badge pacom-badge--accent">${a(bs[$.category]??$.category)}</span>
                                  <span>${a($.name)}</span>
                                  <span class="pacom-badge pacom-badge--neutral">v${$.version}</span>
                                </span>
                                <span class="pacom-setting-desc">${a($.summary)} ｜ 范围：${a($.scopeLabel)} ｜ 回执：${a($.receiptSummary??"已同步")}</span>
                              </div>
                              <div class="pacom-setting-control">
                                <button type="button" class="pacom-btn pacom-btn--ghost" data-expand-rule="${a($.id)}">${J?"收起逻辑":"查看逻辑"}</button>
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
                                  ${q?"":"disabled"}
                                >
                                  <span class="pacom-switch-thumb"></span>
                                </button>
                              </div>
                            </div>
                            ${J?`
                                <div class="pacom-control-box" style="gap:6px; font-size:12px;">
                                  <div><strong>IF 触发条件：</strong>${$.category==="hvac"?"室外气象/室内 CO₂ 连续 10 分钟超出舒适基线":$.category==="lighting"?"功能区连续 15 分钟无人占用且照度 > 350 lx":"监测点连续 3 个心跳周期越限或断流"}</div>
                                  <div><strong>THEN 执行动作：</strong>自动下发边界内节能指令并等待网关逐设备回读（人工覆盖状态自动跳过）</div>
                                  <div class="pacom-row-sub">作用范围：${a($.scopeLabel)} ｜ 当前版本：v${$.version} ｜ 最近同步：${a($.receiptSummary??"已同步")}</div>
                                </div>`:""}
                          </div>`}).join("")}
                    ${be?Se.map($=>{const J=Math.min(100,Math.round($.runtimeHours/$.thresholdHours*100));return`
                                <div class="pacom-setting-row">
                                  <div class="pacom-setting-meta" style="gap:6px;">
                                    <span class="pacom-setting-title">
                                      <span class="pacom-badge pacom-badge--online">工时维保 CBM</span>
                                      <span>${a($.name)}</span>
                                      <span class="pacom-badge ${J>=90?"pacom-badge--warning":"pacom-badge--neutral"}">${$.runtimeHours} / ${$.thresholdHours} h（${J}%）</span>
                                    </span>
                                    <div class="pacom-progress-track" style="max-width:340px;">
                                      <div class="pacom-progress-fill" style="width:${J}%; background:${J>=90?"var(--pacom-status-warning)":"var(--pacom-status-online)"};"></div>
                                    </div>
                                    <span class="pacom-setting-desc">绑定设备：${a($.equipment)} ｜ 上次重置：${a($.lastReset)}</span>
                                  </div>
                                  <div class="pacom-setting-control">
                                    <span class="pacom-row-sub">${$.enabled?"监测中":"已停用"}</span>
                                    <button type="button" class="pacom-switch" role="switch" aria-checked="${$.enabled}" data-toggle-cbm="${a($.id)}" aria-label="切换 ${a($.name)}" ${q?"":"disabled"}>
                                      <span class="pacom-switch-thumb"></span>
                                    </button>
                                  </div>
                                </div>`}).join(""):""}
                  </div>
                </section>`}
        </div>
      </div>
    `,ca(e,{onToggle:()=>{l=!l,ce(),l&&e.querySelector("[data-global-space-search]")?.focus()},onSearch:$=>{m=$,ce();const J=e.querySelector("[data-global-space-search]");J&&(J.focus(),J.setSelectionRange($.length,$.length))},onPick:$=>{o=$,l=!1,ce()}}),e.querySelectorAll("[data-scene-tab]").forEach($=>{$.addEventListener("click",()=>{f=$.dataset.sceneTab??"manual",R="",ce()})}),e.querySelectorAll("[data-toggle-overrides]").forEach($=>{$.addEventListener("click",()=>{y=!y,ce()})}),e.querySelector("[data-release-all-overrides]")?.addEventListener("click",()=>{S&&(le=[],R="已释放全部人工覆盖设备，自动节能策略已恢复托管。",ce())}),e.querySelectorAll("[data-release-one]").forEach($=>{$.addEventListener("click",()=>{if(!S)return;const J=$.dataset.releaseOne;le=le.filter(ee=>ee.id!==J),R="已恢复该设备的自动策略托管。",ce()})}),e.querySelectorAll("[data-toggle-cmdlog]").forEach($=>{$.addEventListener("click",()=>{c=!c,ce()})}),e.querySelectorAll("[data-log-filter]").forEach($=>{$.addEventListener("click",()=>{_=$.dataset.logFilter??"all",ce()})}),e.querySelector("[data-close-batch]")?.addEventListener("click",()=>{E=null,ce()}),e.querySelector("[data-go-settings]")?.addEventListener("click",()=>{window.location.hash="#settings"}),e.querySelectorAll("[data-oss-mode]").forEach($=>{$.addEventListener("click",()=>{if(!S)return;const J=$.dataset.ossMode;if(!J)return;h=J;const ee=Ya.find(je=>je.id===J);R=`已切换至「${ee?.title??J}」模式（明日预测启动 ${ee?.predictedStart??""}）。`,ce()})}),e.querySelectorAll("[data-toggle-schedule]").forEach($=>{$.addEventListener("click",()=>{if(!S)return;const J=$.dataset.toggleSchedule,ee=oe.find(je=>je.id===J);ee&&(ee.enabled=!ee.enabled,R=`排程「${ee.name}」已${ee.enabled?"恢复启用":"临时暂停"}。`,ce())})}),e.querySelectorAll("[data-rule-cat]").forEach($=>{$.addEventListener("click",()=>{g=$.dataset.ruleCat??"all",ce()})}),e.querySelectorAll("[data-expand-rule]").forEach($=>{$.addEventListener("click",()=>{const J=$.dataset.expandRule??null;k=k===J?null:J,ce()})}),e.querySelectorAll("[data-toggle-cbm]").forEach($=>{$.addEventListener("click",()=>{if(!q)return;const J=Se.find(ee=>ee.id===$.dataset.toggleCbm);J&&(J.enabled=!J.enabled,R=`工时维保规则「${J.name}」已${J.enabled?"启用":"停用"}。`,ce())})}),e.querySelectorAll("[data-toggle-strategy-rule]").forEach($=>{$.addEventListener("click",async()=>{if(q){L="";try{await t.toggleRuntimeRule($.dataset.toggleStrategyRule,$.dataset.ruleNext==="true",Number($.dataset.ruleVer)),u=await t.getRuntimeSettings(Ae.projectId),R="条件联动规则状态与版本回执已更新。",ce()}catch(J){L=J instanceof Error?J.message:String(J),ce()}}})}),e.querySelectorAll("[data-toggle-create]").forEach($=>{$.addEventListener("click",()=>{!M&&!T||(T=!T,ce())})}),e.querySelector("[data-add-draft-action]")?.addEventListener("click",()=>{M&&(pe.push({deviceId:b[0]?.id??"dev-e7f-lt-01",command:"lighting.dimming",targetValue:"50"}),ce())}),e.querySelectorAll("[data-del-draft-action]").forEach($=>{$.addEventListener("click",()=>{if(!M)return;const J=Number($.dataset.delDraftAction);pe.length>1&&(pe.splice(J,1),ce())})}),e.querySelectorAll("[data-draft-dev]").forEach($=>{$.addEventListener("change",()=>{if(!M)return;const J=pe[Number($.dataset.draftDev)];J&&(J.deviceId=$.value)})}),e.querySelectorAll("[data-draft-cmd]").forEach($=>{$.addEventListener("change",()=>{if(!M)return;const J=pe[Number($.dataset.draftCmd)];J&&(J.command=$.value)})}),e.querySelectorAll("[data-draft-val]").forEach($=>{$.addEventListener("change",()=>{if(!M)return;const J=pe[Number($.dataset.draftVal)];J&&(J.targetValue=$.value)})}),e.querySelector("[data-scene-search]")?.addEventListener("input",$=>{const J=$.currentTarget,ee=J.selectionStart??J.value.length;I=J.value,ce();const je=e.querySelector("[data-scene-search]");je&&(je.focus(),je.setSelectionRange(ee,ee))}),e.querySelectorAll("[data-exec-scene]").forEach($=>{$.addEventListener("click",async()=>{if(!S)return;L="";const J=d.find(ee=>ee.id===$.dataset.execScene);try{E=await t.executeScene($.dataset.execScene),d=await t.listScenes(Ae.floorId),ie.unshift({id:`cmd-${Date.now()}`,at:"刚刚",source:"快捷场景",device:J?.name??"E7F 场景",action:`${E.receipts.length} 台设备联动下发`,status:"verified"}),ce()}catch(ee){L=ee instanceof Error?ee.message:String(ee),ce()}})}),e.querySelector('[data-role="new-scene-form"]')?.addEventListener("submit",async $=>{if($.preventDefault(),!M)return;const J=new FormData($.currentTarget);try{await t.createScene({projectId:Ae.projectId,floorId:Ae.floorId,name:String(J.get("name")??""),description:String(J.get("description")??""),actions:pe.map(ee=>({deviceId:ee.deviceId,command:ee.command,targetValue:ee.targetValue==="true"?!0:ee.targetValue==="false"?!1:Number(ee.targetValue)||50}))}),d=await t.listScenes(Ae.floorId),T=!1,R=`快捷场景已保存（共绑定 ${pe.length} 条联动动作）。`,ce()}catch(ee){L=ee instanceof Error?ee.message:String(ee),ce()}})}ce(),window.addEventListener("hashchange",()=>K(),{once:!0})}const fs={calendar:{label:"工作时间",icon:"calendar",subtitle:"配置工作日作息时段、夜间值守窗口、法定节假日跳过与特殊例外日期。"},energy_weather:{label:"能耗计费",icon:"zap",subtitle:"维护室外气象数据源、计费与能效面积、电价计费模式及区域电网碳排放因子。"},guardrails:{label:"控制参数",icon:"shield-check",subtitle:"设定空调温区安全限值、人工覆盖自动释放时长、指令回读超时及默认参数模板。"},notifications:{label:"消息通知",icon:"bell",subtitle:"管理每日晨间简报、夜间静默免打扰、按工作组分流推送及超时自动派单规则。"}};function jn(e,t){return e.length===0?'<div class="pacom-empty-state"><strong>暂无关联策略项</strong><span>当前分类下尚未绑定后台规则。</span></div>':e.map(n=>`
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
      </div>`).join("")}async function il(e,t,n){let o="calendar",l=ia(),m=!1,p="";const[d,u]=await Promise.all([t.getSpatialTree(),t.getRuntimeSettings(Ae.projectId)]);let b=u,f=b.calendar.workdayStart,h=b.calendar.workdayEnd,g=b.calendar.nightGuardStart,E=b.calendar.nightGuardEnd,I=!0,T=[];const y=[{id:"sd-1",date:"2026-11-28",label:"实验室周末科研加班",mode:"保持工作日工况"}];let c="flat";const _={weatherSource:"guanzhou_station",billingArea:"34656.3",tariffYuan:"0.86",tariffPeak:"1.18",tariffFlat:"0.78",tariffValley:"0.36",carbonFactor:"0.5271"},k={minTemp:"20",maxTemp:"27",overrideAutoRelease:"4h",readbackTimeoutSec:"10"},R={enabled:!0,delayMin:"15",defaultGroup:"暖通运维组",deduplicate:!0},L={dailyDigest:!0,dailyDigestTime:"08:30",quietHours:!0},le=[{id:"nr-1",groupName:"暖通运维组",scope:"广实2号园 / E栋",severity:"严重与重要",channels:"短信 + 站内",enabled:!0},{id:"nr-2",groupName:"强电照明组",scope:"E栋 7F",severity:"仅严重告警",channels:"站内 + 邮件",enabled:!0},{id:"nr-3",groupName:"园区物业值班组",scope:"全园区",severity:"全部告警",channels:"站内横幅",enabled:!0}];let ie="",Se="";function pe(){return`
      <aside class="pacom-unified-rail" aria-label="运行设置菜单">
        <div class="pacom-unified-group">
          ${["calendar","energy_weather","guardrails","notifications"].map(ce=>{const ke=fs[ce];return`
                <button type="button" class="pacom-unified-item" aria-current="${o===ce}" data-stab="${ce}">
                  ${se(ke.icon,16)}
                  <span>${ke.label}</span>
                </button>`}).join("")}
        </div>
      </aside>
    `}function oe(){const K=n.scope.canEditSettings,ce=n.scope.activeOverrides.find(P=>P.module==="settings"&&P.status==="active"),ke=d.projects[0]?.name??"当前项目",O=b.rules.filter(P=>P.category==="weather_area"),Y=b.rules.filter(P=>P.category==="metering_carbon"),ye=b.rules.filter(P=>P.category==="templates"),be=fs[o];e.innerHTML=`
      <div class="pacom-shell">
        <header class="pacom-header">
          <div class="pacom-header-top">
            <div class="pacom-title-group">
              <h1 class="pacom-title">运行设置</h1>
              ${Wt({tree:d,session:n,scope:l,maxGranularity:"project",isOpen:m,searchKeyword:p})}
            </div>
            <div class="pacom-header-meta">
              ${K?ce?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>'}
            </div>
          </div>
        </header>

        <div class="pacom-unified-sheet">
          ${pe()}
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head">
                <h2 class="pacom-unified-title">${be.label}</h2>
                <p class="pacom-unified-subtitle">${be.subtitle}</p>
              </div>
              ${ce?`<div class="pacom-banner pacom-banner--ok">
                      <div class="pacom-banner-text">
                        <span class="pacom-banner-title">临时提权生效中（运行设置 ｜ ${ce.durationHours}h）</span>
                        <span class="pacom-banner-sub">审批人：${a(ce.approvedBy)} ｜ 到期自动收回：${a(ce.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${a(ce.reason)}</span>
                      </div>
                    </div>`:""}
              ${ie?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${a(ie)}</span></div>`:""}
              ${Se?`<div class="pacom-alert-banner">${a(Se)}</div>`:""}

              ${o==="calendar"?`
                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">工作时间与夜间值守基准</h2>
                      <span class="pacom-badge pacom-badge--neutral">版本 v${b.calendar.version}</span>
                    </div>
                    <div class="pacom-settings-card">
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">工作日上班 / 下班时间</span>
                          <span class="pacom-setting-desc">驱动「场景 → 排程与节能」早间预冷及公区照明启停；晚于 21:30 将自动提示交叠冲突</span>
                        </div>
                        <div class="pacom-setting-control">
                          <input class="pacom-input" name="calWorkdayStart" style="width:116px;" type="time" data-cal-start value="${a(f)}" aria-label="工作日上班时间" ${K?"":"disabled"} />
                          <span class="pacom-row-sub">至</span>
                          <input class="pacom-input" name="calWorkdayEnd" style="width:116px;" type="time" data-cal-end value="${a(h)}" aria-label="工作日下班时间" ${K?"":"disabled"} />
                        </div>
                      </div>
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">夜间值守巡检窗口</span>
                          <span class="pacom-setting-desc">每日指定时段自动关停非实验区回路并切入值守温区</span>
                        </div>
                        <div class="pacom-setting-control">
                          <input class="pacom-input" name="calNightGuardStart" style="width:116px;" type="time" data-night-start value="${a(g)}" aria-label="夜间值守开始" ${K?"":"disabled"} />
                          <span class="pacom-row-sub">至次日</span>
                          <input class="pacom-input" name="calNightGuardEnd" style="width:116px;" type="time" data-night-end value="${a(E)}" aria-label="夜间值守结束" ${K?"":"disabled"} />
                        </div>
                      </div>
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">自动跳过中国法定节假日</span>
                          <span class="pacom-setting-desc">节假日期间自动挂起工作日早间启动排程，避免无人空转耗能</span>
                        </div>
                        <div class="pacom-setting-control">
                          <span class="pacom-row-sub">${I?"已开启":"已关闭"}</span>
                          <button type="button" class="pacom-switch" role="switch" aria-checked="${I}" data-toggle-holiday="1" aria-label="自动跳过法定节假日" ${K?"":"disabled"}>
                            <span class="pacom-switch-thumb"></span>
                          </button>
                        </div>
                      </div>
                      <div class="pacom-setting-row" style="justify-content:flex-end;">
                        <button class="pacom-btn" data-preview-impact="1">预览受影响规则</button>
                        <button class="pacom-btn pacom-btn--primary" data-save-cal="1" ${K?"":"disabled"}>保存并校验版本</button>
                      </div>
                    </div>
                  </section>

                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">特殊例外日期（加班 / 接待覆盖默认日历）</h2>
                      <span class="pacom-row-sub">共 ${y.length} 条</span>
                    </div>
                    <div class="pacom-settings-card">
                      ${y.map(P=>`
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title"><span>${a(P.date)}</span><span class="pacom-badge pacom-badge--accent">${a(P.mode)}</span></span>
                              <span class="pacom-setting-desc">${a(P.label)}</span>
                            </div>
                            <button type="button" class="pacom-btn pacom-btn--ghost" data-del-sd="${a(P.id)}" ${K?"":"disabled"}>移除</button>
                          </div>`).join("")}
                      <form data-add-sd-form class="pacom-setting-row" style="display:grid; grid-template-columns:145px 1fr 148px auto; gap:8px; align-items:center;">
                        <input class="pacom-input" name="date" type="date" required ${K?"":"disabled"} />
                        <input class="pacom-input" name="label" placeholder="说明（如：重要接待日 / 实验加班）" required ${K?"":"disabled"} />
                        <select class="pacom-select" name="mode" ${K?"":"disabled"}>
                          <option value="保持工作日工况">保持工作日工况</option>
                          <option value="全天节能值守">全天节能值守</option>
                        </select>
                        <button class="pacom-btn" type="submit" ${K?"":"disabled"}>+ 添加例外</button>
                      </form>
                    </div>
                  </section>

                  ${T.length>0?`
                      <section class="pacom-section">
                        <div class="pacom-section-head">
                          <h2 class="pacom-section-title">受影响的定时与夜间规则预览</h2>
                          <span class="pacom-row-sub">共 ${T.length} 条</span>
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
                                ${T.map(P=>`
                                    <tr>
                                      <td>
                                        <div style="font-weight:450;">${a(P.ruleName)}</div>
                                        ${P.conflictWarning?`<div class="pacom-row-sub" style="color:var(--pacom-status-critical);">${a(P.conflictWarning)}</div>`:""}
                                      </td>
                                      <td>${a(P.beforeWindow)}</td>
                                      <td><strong>${a(P.afterWindow)}</strong></td>
                                      <td>
                                        <span class="pacom-badge ${P.conflictWarning?"pacom-badge--critical":"pacom-badge--accent"}">
                                          ${P.conflictWarning?"交叠警告":"自动跟随"}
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
                            <select class="pacom-select" name="energyWeatherSource" data-energy-field="weatherSource" aria-label="室外气象数据源" ${K?"":"disabled"}>
                              <option value="guanzhou_station" ${_.weatherSource==="guanzhou_station"?"selected":""}>广州官洲气象站实况</option>
                              <option value="campus_sensor" ${_.weatherSource==="campus_sensor"?"selected":""}>园区屋顶自建气象站</option>
                            </select>
                          </div>
                        </div>
                        <div class="pacom-setting-row">
                          <div class="pacom-setting-meta">
                            <span class="pacom-setting-title">${a(ke)}计费与能效面积（m²）</span>
                            <span class="pacom-setting-desc">用于计算单位面积能耗（EUI，kWh/m²）</span>
                          </div>
                          <div class="pacom-setting-control">
                            <input class="pacom-input" name="energyBillingArea" style="width:150px;" type="number" step="0.1" data-energy-field="billingArea" value="${a(_.billingArea)}" aria-label="计费面积" ${K?"":"disabled"} />
                          </div>
                        </div>
                        ${jn(O,K)}
                      </div>
                    </section>

                    <section class="pacom-section">
                      <div class="pacom-section-head">
                        <h2 class="pacom-section-title">电价与碳排口径</h2>
                        <div class="pacom-tabs">
                          <button class="pacom-tab" aria-selected="${c==="flat"}" data-tariff-mode="flat">单一综合电价</button>
                          <button class="pacom-tab" aria-selected="${c==="tou"}" data-tariff-mode="tou">峰平谷分时电价</button>
                        </div>
                      </div>
                      <div class="pacom-settings-card">
                        ${c==="flat"?`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">综合电价参考（元 / kWh）</span>
                                <span class="pacom-setting-desc">用于数据分析中的月度节能金额估算</span>
                              </div>
                              <div class="pacom-setting-control">
                                <input class="pacom-input" name="energyTariffYuan" style="width:120px;" type="number" step="0.01" data-energy-field="tariffYuan" value="${a(_.tariffYuan)}" aria-label="综合电价" ${K?"":"disabled"} />
                              </div>
                            </div>`:`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">峰 / 平 / 谷分时电价（元 / kWh）</span>
                                <span class="pacom-setting-desc">峰段 10:00–12:00 / 14:00–19:00 ｜ 谷段 00:00–08:00，同步支撑峰谷负荷测算</span>
                              </div>
                              <div class="pacom-setting-control" style="gap:6px;">
                                <span class="pacom-row-sub">峰</span><input class="pacom-input" name="energyTariffPeak" style="width:74px;" type="number" step="0.01" data-energy-field="tariffPeak" value="${a(_.tariffPeak)}" aria-label="峰段电价" ${K?"":"disabled"} />
                                <span class="pacom-row-sub">平</span><input class="pacom-input" name="energyTariffFlat" style="width:74px;" type="number" step="0.01" data-energy-field="tariffFlat" value="${a(_.tariffFlat)}" aria-label="平段电价" ${K?"":"disabled"} />
                                <span class="pacom-row-sub">谷</span><input class="pacom-input" name="energyTariffValley" style="width:74px;" type="number" step="0.01" data-energy-field="tariffValley" value="${a(_.tariffValley)}" aria-label="谷段电价" ${K?"":"disabled"} />
                              </div>
                            </div>`}
                        <div class="pacom-setting-row">
                          <div class="pacom-setting-meta">
                            <span class="pacom-setting-title">区域电网碳排放因子</span>
                            <span class="pacom-setting-desc">按所选电网最新公布系数自动换算 kgCO₂e</span>
                          </div>
                          <div class="pacom-setting-control">
                            <select class="pacom-select" name="energyCarbonFactor" data-energy-field="carbonFactor" aria-label="电网碳排放因子" ${K?"":"disabled"}>
                              <option value="0.5271" ${_.carbonFactor==="0.5271"?"selected":""}>南方电网 0.5271 kgCO₂/kWh</option>
                              <option value="0.5703" ${_.carbonFactor==="0.5703"?"selected":""}>全国电网均值 0.5703 kgCO₂/kWh</option>
                            </select>
                          </div>
                        </div>
                        ${jn(Y,K)}
                        <div class="pacom-setting-row" style="justify-content:flex-end;">
                          <button class="pacom-btn pacom-btn--primary" data-save-energy="1" ${K?"":"disabled"}>保存口径参数</button>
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
                              <input class="pacom-input" name="guardMinTemp" style="width:72px;" type="number" data-guard-field="minTemp" value="${a(k.minTemp)}" aria-label="最低设定温度" ${K?"":"disabled"} />
                              <span class="pacom-row-sub">至</span>
                              <input class="pacom-input" name="guardMaxTemp" style="width:72px;" type="number" data-guard-field="maxTemp" value="${a(k.maxTemp)}" aria-label="最高设定温度" ${K?"":"disabled"} />
                              <span class="pacom-row-sub">°C</span>
                            </div>
                          </div>
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title">人工覆盖自动释放时长</span>
                              <span class="pacom-setting-desc">手动控设备进入「人工覆盖」后，到达时长自动交回自动策略，避免整周忘关</span>
                            </div>
                            <div class="pacom-setting-control">
                              <select class="pacom-select" name="guardOverrideAutoRelease" data-guard-field="overrideAutoRelease" aria-label="人工覆盖自动释放时长" ${K?"":"disabled"}>
                                <option value="2h" ${k.overrideAutoRelease==="2h"?"selected":""}>2 小时后自动释放</option>
                                <option value="4h" ${k.overrideAutoRelease==="4h"?"selected":""}>4 小时后自动释放（推荐）</option>
                                <option value="eod" ${k.overrideAutoRelease==="eod"?"selected":""}>当日下班自动释放</option>
                                <option value="permanent" ${k.overrideAutoRelease==="permanent"?"selected":""}>仅手动释放（永久覆盖）</option>
                              </select>
                            </div>
                          </div>
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title">控制指令回读超时阈值（秒）</span>
                              <span class="pacom-setting-desc">边缘网关在规定时间内未收到硬件状态确认即标记超时并告警</span>
                            </div>
                            <div class="pacom-setting-control">
                              <input class="pacom-input" name="guardReadbackTimeoutSec" style="width:90px;" type="number" min="3" max="60" data-guard-field="readbackTimeoutSec" value="${a(k.readbackTimeoutSec)}" aria-label="回读超时阈值" ${K?"":"disabled"} />
                              <span class="pacom-row-sub">秒</span>
                            </div>
                          </div>
                          <div class="pacom-setting-row" style="justify-content:flex-end;">
                            <button class="pacom-btn pacom-btn--primary" data-save-guard="1" ${K?"":"disabled"}>保存控制参数</button>
                          </div>
                        </div>
                      </section>

                      <section class="pacom-section">
                        <div class="pacom-section-head">
                          <h2 class="pacom-section-title">标准设备参数模板</h2>
                          <span class="pacom-row-sub">新设备入网时一键套用统一控制口径</span>
                        </div>
                        <div class="pacom-settings-card">
                          ${jn(ye,K)}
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
                              <input class="pacom-input" name="dailyDigestTime" style="width:116px;" type="time" data-digest-time value="${a(L.dailyDigestTime)}" aria-label="每日简报发送时间" ${K?"":"disabled"} />
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${L.dailyDigest}" data-notify-key="dailyDigest" aria-label="每日运行简报" ${K?"":"disabled"}>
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
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${L.quietHours}" data-notify-key="quietHours" aria-label="夜间静默免打扰" ${K?"":"disabled"}>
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
                              <input class="pacom-input" name="autoWoDelayMin" style="width:72px;" type="number" data-auto-wo="delayMin" value="${a(R.delayMin)}" aria-label="自动派单延迟分钟数" ${K?"":"disabled"} />
                              <span class="pacom-row-sub">分钟</span>
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${R.enabled}" data-toggle-autowo="enabled" aria-label="开启严重告警自动转工单" ${K?"":"disabled"}>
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
                              <select class="pacom-select" name="autoWoDefaultGroup" data-auto-wo="defaultGroup" aria-label="默认处理组" ${K?"":"disabled"}>
                                <option value="暖通运维组" ${R.defaultGroup==="暖通运维组"?"selected":""}>暖通运维组</option>
                                <option value="强电照明组" ${R.defaultGroup==="强电照明组"?"selected":""}>强电照明组</option>
                                <option value="园区物业值班组" ${R.defaultGroup==="园区物业值班组"?"selected":""}>园区物业值班组</option>
                              </select>
                              <span class="pacom-row-sub">防重</span>
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${R.deduplicate}" data-toggle-autowo="deduplicate" aria-label="已有未结工单不重复建单" ${K?"":"disabled"}>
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
                                ${le.map(P=>`
                                    <tr>
                                      <td><strong>${a(P.groupName)}</strong></td>
                                      <td>${a(P.scope)}</td>
                                      <td><span class="pacom-badge pacom-badge--neutral">${a(P.severity)}</span></td>
                                      <td><span class="pacom-badge pacom-badge--accent">${a(P.channels)}</span></td>
                                      <td style="text-align:right;">
                                        <button type="button" class="pacom-switch" role="switch" aria-checked="${P.enabled}" data-toggle-nr="${a(P.id)}" aria-label="切换 ${a(P.groupName)} 通知规则" ${K?"":"disabled"}>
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
    `,ca(e,{onToggle:()=>{m=!m,oe(),m&&e.querySelector("[data-global-space-search]")?.focus()},onSearch:P=>{p=P,oe();const Z=e.querySelector("[data-global-space-search]");Z&&(Z.focus(),Z.setSelectionRange(P.length,P.length))},onPick:P=>{l=P,m=!1,oe()}}),e.querySelectorAll("[data-stab]").forEach(P=>{P.addEventListener("click",()=>{o=P.dataset.stab??"calendar",ie="",Se="",oe()})}),e.querySelector("[data-toggle-holiday]")?.addEventListener("click",()=>{K&&(I=!I,ie=`法定节假日自动跳过已${I?"开启":"关闭"}。`,oe())}),e.querySelector("[data-night-start]")?.addEventListener("change",P=>{K&&(g=P.currentTarget.value)}),e.querySelector("[data-night-end]")?.addEventListener("change",P=>{K&&(E=P.currentTarget.value)}),e.querySelector("[data-add-sd-form]")?.addEventListener("submit",P=>{if(P.preventDefault(),!K)return;const Z=new FormData(P.currentTarget);y.push({id:`sd-${Date.now()}`,date:String(Z.get("date")??""),label:String(Z.get("label")??""),mode:String(Z.get("mode")??"保持工作日工况")}),ie="已添加特殊例外日期，当日自动覆盖默认节假日排程。",oe()}),e.querySelectorAll("[data-del-sd]").forEach(P=>{P.addEventListener("click",()=>{if(!K)return;const Z=y.findIndex(S=>S.id===P.dataset.delSd);Z>=0&&y.splice(Z,1),oe()})}),e.querySelectorAll("[data-tariff-mode]").forEach(P=>{P.addEventListener("click",()=>{c=P.dataset.tariffMode??"flat",oe()})}),e.querySelectorAll("[data-energy-field]").forEach(P=>{P.addEventListener("change",()=>{if(!K)return;const Z=P.dataset.energyField;Z&&(_[Z]=P.value)})}),e.querySelector("[data-save-energy]")?.addEventListener("click",()=>{K&&(ie=c==="flat"?`能耗计费与气象口径已保存（面积 ${_.billingArea} m² ｜ 综合电价 ¥${_.tariffYuan}/kWh ｜ 因子 ${_.carbonFactor}）。`:`峰平谷分时电价已保存（峰 ¥${_.tariffPeak} / 平 ¥${_.tariffFlat} / 谷 ¥${_.tariffValley}）。`,oe())}),e.querySelectorAll("[data-guard-field]").forEach(P=>{P.addEventListener("change",()=>{if(!K)return;const Z=P.dataset.guardField;Z&&(k[Z]=P.value)})}),e.querySelector("[data-save-guard]")?.addEventListener("click",()=>{K&&(ie=`控制保护参数已保存（温区 ${k.minTemp}–${k.maxTemp}°C ｜ 超时 ${k.readbackTimeoutSec}s）。`,oe())}),e.querySelectorAll("[data-auto-wo]").forEach(P=>{P.addEventListener("change",()=>{if(!K)return;const Z=P.dataset.autoWo;Z&&(R[Z]=P.value),ie="超时自动派单配置已更新。",oe()})}),e.querySelectorAll("[data-toggle-autowo]").forEach(P=>{P.addEventListener("click",()=>{if(!K)return;const Z=P.dataset.toggleAutowo;Z&&(R[Z]=!R[Z],ie="自动派单保护策略已更新。",oe())})}),e.querySelector("[data-digest-time]")?.addEventListener("change",P=>{K&&(L.dailyDigestTime=P.currentTarget.value,ie=`每日晨间简报发送时刻已更新为 ${L.dailyDigestTime}。`,oe())}),e.querySelectorAll("[data-notify-key]").forEach(P=>{P.addEventListener("click",()=>{if(!K)return;const Z=P.dataset.notifyKey;Z&&(L[Z]=!L[Z],ie="消息通知偏好已更新。",oe())})}),e.querySelectorAll("[data-toggle-nr]").forEach(P=>{P.addEventListener("click",()=>{if(!K)return;const Z=le.find(S=>S.id===P.dataset.toggleNr);Z&&(Z.enabled=!Z.enabled,ie=`工作组「${Z.groupName}」的分流推送规则已${Z.enabled?"启用":"停用"}。`,oe())})}),e.querySelector("[data-cal-start]")?.addEventListener("change",P=>{K&&(f=P.currentTarget.value)}),e.querySelector("[data-cal-end]")?.addEventListener("change",P=>{K&&(h=P.currentTarget.value)}),e.querySelector("[data-preview-impact]")?.addEventListener("click",async()=>{Se="";try{T=await t.previewCalendarImpact(Ae.projectId,f,h),oe()}catch(P){Se=P instanceof Error?P.message:String(P),oe()}}),e.querySelector("[data-save-cal]")?.addEventListener("click",async()=>{if(K){Se="";try{const P=await t.saveWorkCalendar(Ae.projectId,f,h,b.calendar.version);b={...b,calendar:{...P,nightGuardStart:g,nightGuardEnd:E}},ie=`工作时间配置已保存至 v${P.version}（工作日 ${P.workdayStart}–${P.workdayEnd} ｜ 夜间值守 ${g}–${E}）`,T=[],oe()}catch(P){Se=P instanceof Error?P.message:String(P),oe()}}}),e.querySelectorAll("[data-toggle-rule]").forEach(P=>{P.addEventListener("click",async()=>{if(K){Se="";try{await t.toggleRuntimeRule(P.dataset.toggleRule,P.dataset.ruleNext==="true",Number(P.dataset.ruleVer)),b=await t.getRuntimeSettings(Ae.projectId),ie="策略状态与版本回执已更新。",oe()}catch(Z){Se=Z instanceof Error?Z.message:String(Z),oe()}}})})}oe()}const hs="pacom.web.sidebar.collapsed",cl=`<svg class="pacom-logo-wordmark" role="img" aria-label="PACOM" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 50">
  <path fill="#202a44" d="M45,17C45,7.61,37.39,0,28,0H0l5,10h23c3.87,0,7,3.13,7,7s-3.13,7-7,7H0v26h10v-16h18c9.39,0,17-7.61,17-17Z"/>
  <polygon fill="#202a44" points="32.25 50 43.66 50 59.75 20.75 75.84 50 87.25 50 59.75 0 32.25 50"/>
  <polygon fill="#202a44" points="208.59 0 192.5 29.25 176.41 0 165 0 192.5 50 210 18.18 210 50 220 50 220 0 208.59 0"/>
  <path fill="#202a44" d="M146.75,0c-13.81,0-25,11.19-25,25s11.19,25,25,25,25-11.19,25-25S160.56,0,146.75,0ZM146.75,40c-8.28,0-15-6.72-15-15s6.72-15,15-15,15,6.72,15,15-6.72,15-15,15Z"/>
  <path fill="#202a44" d="M105.25,40c-8.28,0-15-6.72-15-15s6.72-15,15-15c6.06,0,11.44,2.36,14.81,6.01,1.16-3.28,2.94-6.26,5.19-8.82-5.15-4.45-12.21-7.19-20-7.19-13.81,0-25,11.19-25,25s11.19,25,25,25c7.79,0,14.85-2.74,20-7.19-2.25-2.56-4.03-5.54-5.19-8.82-3.37,3.65-8.75,6.01-14.81,6.01Z"/>
</svg>`,Dn=[{id:"home",label:"首页",icon:"building-2"},{id:"analysis",label:"数据分析",icon:"chart-column"},{id:"alarms",label:"告警工单",icon:"triangle-alert"},{id:"scenes",label:"场景",icon:"sparkles"},{id:"settings",label:"运行设置",icon:"settings-2"},{id:"deployment",label:"系统部署",icon:"network"}],zn=Object.fromEntries([...Dn.map(e=>[e.id,e.label]),["account","机构与账户"]]),ys=[{id:"doc-e7f-plan",title:"E7F 平面竣工图（PDF / DWG）",category:"图纸",hash:"#deployment?sec=floors"},{id:"doc-e7f-hvac",title:"E7F 暖通末端 FCU/VAV 原理图",category:"图纸",hash:"#deployment?sec=floors"},{id:"doc-e7f-knx",title:"KNX / DALI-2 照明回路点位表",category:"点位表",hash:"#deployment?sec=floors"},{id:"doc-e7f-gw",title:"边缘网关与控制器维保手册",category:"手册",hash:"#deployment?sec=floors"}];function Ln(){const e=window.location.hash.replace(/^#\/?/,"").split("?")[0]??"";return e in zn?e:"home"}function et(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}const xa=new WeakMap;function wl(e){xa.get(e)?.()}async function xl(e,t,n,o){xa.get(e)?.(),e.classList.remove("bare-login");let l=n,m=Ln(),p=localStorage.getItem(hs)==="1";const d=window.matchMedia("(max-width: 850px)");let u=!1,b=!1,f=!1,h=await t.listOrganizations?.()??[{id:"org-gzlab",name:"广州国家实验室",projectCount:2}],g=t.getActiveOrganizationId?.()??h[0]?.id??"org-gzlab",E="",I=!1,T=null,y=0,c={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]};function _(U){return l.scope.visibleModules.includes(U)}_(m)||(m="home",window.location.hash="#home");function k(){return h.find(U=>U.id===g)??h[0]??{id:"org-gzlab",name:"广州国家实验室",projectCount:0}}function R(U){if(U.id==="org-gzlab")return'<span class="pacom-org-mark" aria-hidden="true"><img src="./media/gzlab-mark.svg" alt="" /></span>';const V=U.name.slice(0,1)||"机";return`<span class="pacom-pop-avatar" style="width:24px; height:24px; font-size:12px; border-radius:6px;" aria-hidden="true">${et(V)}</span>`}async function L(){t.listOrganizations&&(h=await t.listOrganizations(),g=t.getActiveOrganizationId?.()??h[0]?.id??"org-gzlab")}let le=0,ie=new Map;async function Se(){const U=++le;ie=new Map,c={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]};try{await L();const V=Ja(await t.getSpatialTree(),l.scope),X=[],G=[],C=[],z=[],ve=new Map;for(let B=0;B<V.floors.length;B+=6){if(U!==le)return;await Promise.all(V.floors.slice(B,B+6).map(async ae=>{const[Le,$e,We,Je]=await Promise.all([t.getFloorDevices(ae.id).catch(()=>[]),t.listAlarms(ae.id).catch(()=>[]),t.listWorkOrders(ae.id).catch(()=>[]),t.listScenes(ae.id).catch(()=>[])]),ht=V.buildings.find(Xe=>Xe.id===ae.buildingId),st=[V.projects.find(Xe=>Xe.id===ht?.projectId)?.name,ht?.name,ae.name].filter(Boolean).join(" / ");for(const Xe of Le)Xe.floorId===ae.id&&(!l.scope.allowedZoneIds?.length||l.scope.allowedZoneIds.includes(Xe.logicalZoneId??""))&&(X.push(Xe),ve.set(Xe.id,st));G.push(...$e.filter(Xe=>Xe.floorId===ae.id)),C.push(...We.filter(Xe=>Xe.floorId===ae.id)),z.push(...Je.filter(Xe=>Xe.floorId===ae.id))}))}if(U!==le)return;ie=ve,c={devices:X,zones:V.zones,alarms:G,workOrders:C,scenes:z},y=G.filter(B=>B.status==="active").length,P()}catch{}}function pe(){const U=Dn.filter(X=>_(X.id));let V=!1;return U.map(X=>`
        ${(X.id==="settings"||X.id==="deployment")&&!V?(V=!0,'<div class="pacom-nav-group-title">配置</div>'):""}
        <button type="button" class="pacom-nav-item" data-route="${X.id}" aria-current="${m===X.id?"page":"false"}" aria-label="${X.label}" title="${X.label}">
          ${se(X.icon,16,"pacom-nav-icon")}
          <span class="pacom-nav-label">${X.label}</span>
          ${X.id==="alarms"&&y>0?`<span class="pacom-nav-count" title="待处理告警 ${y} 条">${y}</span>`:""}
        </button>`).join("")}function oe(){const U=E.trim().toLowerCase(),V=Dn.filter($e=>_($e.id)),X=U?V.filter($e=>$e.label.toLowerCase().includes(U)).slice(0,4):V,G=U?c.devices.filter($e=>`${$e.name} ${$e.id} ${$e.category} ${ie.get($e.id)??""}`.toLowerCase().includes(U)).slice(0,5):c.devices.slice(0,3),C=U?c.zones.filter($e=>$e.name.toLowerCase().includes(U)).slice(0,3):[],z=_("alarms")?U?c.alarms.filter($e=>`${$e.title} ${$e.message} ${$e.id}`.toLowerCase().includes(U)).slice(0,4):c.alarms.filter($e=>$e.status==="active").slice(0,2):[],ve=_("alarms")?U?c.workOrders.filter($e=>`${$e.title} ${$e.id}`.toLowerCase().includes(U)).slice(0,3):[]:[],B=_("scenes")?U?c.scenes.filter($e=>`${$e.name} ${$e.description}`.toLowerCase().includes(U)).slice(0,3):[]:[],ae=_("deployment")?U?ys.filter($e=>`${$e.title} ${$e.category}`.toLowerCase().includes(U)).slice(0,4):ys.slice(0,2):[],Le=[];return G.length&&Le.push(`<div class="pacom-search-group">${U?"设备（首页）":"常用设备直达"}</div>`+G.map($e=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?floor=${encodeURIComponent($e.floorId)}&amp;device=${encodeURIComponent($e.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${et($e.name)}<small class="pacom-row-sub" style="display:block">${et(ie.get($e.id)??"")}</small></span><span class="pacom-badge ${$e.connectivity==="online"?"pacom-badge--online":"pacom-badge--critical"}">${$e.connectivity==="online"?"在线":"离线"}</span></button>`).join("")),C.length&&Le.push('<div class="pacom-search-group">功能区</div>'+C.map($e=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?zone=${encodeURIComponent($e.id)}"><span>${et($e.name)}</span><span class="pacom-badge pacom-badge--neutral">区域</span></button>`).join("")),z.length&&Le.push(`<div class="pacom-search-group">${U?"告警":"待处理告警"}</div>`+z.map($e=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?alarm=${encodeURIComponent($e.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${et($e.title)}</span><span class="pacom-badge pacom-badge--warning">${$e.status==="active"?"待处理":"已确认"}</span></button>`).join("")),ve.length&&Le.push('<div class="pacom-search-group">运维工单</div>'+ve.map($e=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?wo=${encodeURIComponent($e.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${et($e.title)}</span><span class="pacom-badge pacom-badge--accent">工单</span></button>`).join("")),B.length&&Le.push('<div class="pacom-search-group">场景</div>'+B.map($e=>`<button type="button" class="pacom-search-hit" data-search-hash="#scenes"><span>${et($e.name)}</span><span class="pacom-badge pacom-badge--neutral">场景</span></button>`).join("")),ae.length&&Le.push('<div class="pacom-search-group">图纸与工程文档</div>'+ae.map($e=>`<button type="button" class="pacom-search-hit" data-search-hash="${$e.hash}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${et($e.title)}</span><span class="pacom-badge pacom-badge--neutral">${et($e.category)}</span></button>`).join("")),X.length&&Le.push('<div class="pacom-search-group">工作区</div>'+X.map($e=>`<button type="button" class="pacom-search-hit" data-search-hash="#${$e.id}"><span style="display:inline-flex; align-items:center; gap:8px;">${se($e.icon,14)}${et($e.label)}</span><span class="pacom-badge pacom-badge--neutral">前往</span></button>`).join("")),Le.length?Le.join(""):`<div class="pacom-nav-empty">未找到与「${et(E)}」匹配的设备、区域、告警、工单或图纸</div>`}function K(U){U.querySelectorAll("[data-search-hash]").forEach(V=>{V.addEventListener("click",()=>{const X=V.dataset.searchHash||"#home";I=!1,E="",O(),u=!1,window.location.hash===X?(m=Ln(),N(!0)):window.location.hash=X})})}function ce(){I=!1,O();const U=d.matches&&!u?"mobile-menu-btn":"open-cmd";(T?.isConnected?T:e.querySelector(`[data-role="${U}"]`))?.focus(),T=null}function ke(){const U=document.activeElement;T=U instanceof HTMLElement&&U!==document.body?U:null,b=!1,Z(),I=!0,O()}function O(){if(e.querySelector('[data-role="cmd-scrim"]')?.remove(),!I)return;const U=document.createElement("div");U.className="pacom-cmd-scrim",U.dataset.role="cmd-scrim",U.innerHTML=`
      <div class="pacom-cmd-modal" role="dialog" aria-modal="true" aria-label="全局快速搜索">
        <div class="pacom-cmd-head">
          ${se("search",16)}
          <input class="pacom-cmd-input" name="cmdSearch" data-role="cmd-input" type="search" placeholder="搜索设备、空间、告警、工单、图纸或工作区…" value="${et(E)}" autocomplete="off" />
          <kbd class="pacom-kbd">Esc</kbd>
        </div>
        <div class="pacom-cmd-body" data-role="cmd-body">
          ${oe()}
        </div>
      </div>
    `,e.appendChild(U),U.addEventListener("click",G=>{G.target===U&&ce()});const V=U.querySelector('[data-role="cmd-input"]'),X=U.querySelector('[data-role="cmd-body"]');X&&K(X),U.addEventListener("keydown",G=>{const C=Array.from(U.querySelectorAll("[data-search-hash]")),z=C.indexOf(document.activeElement);if(C.length&&(G.key==="ArrowDown"||G.key==="ArrowUp"))G.preventDefault(),C[G.key==="ArrowDown"?(z+1)%C.length:z<=0?C.length-1:z-1]?.focus();else if(G.key==="Tab"){const ve=C.at(-1)??V;G.shiftKey&&document.activeElement===V?(G.preventDefault(),ve?.focus()):!G.shiftKey&&document.activeElement===ve&&(G.preventDefault(),V?.focus())}}),V?.focus(),V?.addEventListener("input",G=>{E=G.currentTarget.value,X&&(X.innerHTML=oe(),K(X))})}function Y(){if(!b)return"";const U=l.displayName.slice(0,1)||"U",V=!!(t.createOrganization&&l.role==="org_admin");return`
      <div class="pacom-org-popover ${p?"is-collapsed-anchor":""}" role="menu" aria-label="机构与账户" data-role="org-popover">
        <div class="pacom-pop-section-label">切换机构</div>
        ${h.map(X=>{const G=X.id===g;return`
              <button type="button" class="pacom-pop-item pacom-pop-item--tall" role="menuitemradio" aria-checked="${G}" data-pop-org="${et(X.id)}">
                ${R(X)}
                <span class="pacom-pop-text">
                  <b>${et(X.name)}</b>
                  <small>${X.projectCount>0?`${X.projectCount} 个项目`:"暂无项目"}</small>
                </span>
                ${G?se("check",16,"pacom-pop-check"):""}
              </button>`}).join("")}
        ${V?f?`
                <form data-create-org-form="1" style="padding:6px 8px; display:flex; gap:6px; align-items:center;">
                  <input class="pacom-input" name="orgName" placeholder="输入机构名称" style="height:30px; font-size:13px; flex:1; min-width:0;" required />
                  <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm">创建</button>
                </form>`:`
                <button type="button" class="pacom-pop-item" role="menuitem" data-pop-act="toggle-new-org">
                  <span class="pacom-pop-icon" aria-hidden="true">${se("plus",16)}</span>
                  <span class="pacom-pop-text">新建机构</span>
                </button>`:""}

        <button type="button" class="pacom-pop-item" role="menuitem" data-pop-act="go-account">
          <span class="pacom-pop-icon" aria-hidden="true">${se("settings",16)}</span>
          <span class="pacom-pop-text">机构与权限</span>
        </button>

        <hr class="pacom-pop-hr" />

        <button type="button" class="pacom-pop-item pacom-pop-item--tall" role="menuitem" data-pop-act="go-account">
          <span class="pacom-pop-avatar" aria-hidden="true">${et(U)}</span>
          <span class="pacom-pop-text">
            <b>${et(l.displayName)}</b>
            <small>${et(l.roleLabel)}</small>
          </span>
        </button>

        <hr class="pacom-pop-hr" />

        <button type="button" class="pacom-pop-item pacom-pop-item--danger" role="menuitem" data-pop-act="logout">
          <span class="pacom-pop-icon" aria-hidden="true">${se("log-out",16)}</span>
          <span class="pacom-pop-text">退出登录</span>
        </button>
      </div>
    `}async function ye(U){switch(_(m)||(m="home",window.location.hash="#home"),document.title=`${zn[m]} ｜ PACOM Station`,m){case"home":await al(U,t,l);return;case"analysis":await So(U,t,l);return;case"alarms":await po(U,t,l);return;case"scenes":await ll(U,t,l);return;case"settings":await il(U,t,l);return;case"deployment":await Jo(U,t,l);return;case"account":await oo(U,t,l,V=>{l=V,P(),Z()},be);return}}async function be(){b=!1,u=!1,I=!1,je();try{await t.logout()}finally{window.location.hash="#login",o()}}function P(){const U=e.querySelector('[data-role="nav-list"]');if(!U)return;const V=document.activeElement,X=V instanceof HTMLElement&&U.contains(V)?V.dataset.route:void 0;U.innerHTML=pe(),S(),X&&U.querySelector(`[data-route="${CSS.escape(X)}"]`)?.focus({preventScroll:!0})}function Z(){e.querySelector('[data-role="org-popover"]')?.remove();const U=e.querySelector('[data-role="org-menu-btn"]');if(U&&U.setAttribute("aria-expanded",String(b)),!b)return;const V=document.createElement("div");V.innerHTML=Y().trim();const X=V.firstElementChild;X&&(e.appendChild(X),q())}function S(){e.querySelectorAll("[data-route]").forEach(U=>{U.addEventListener("click",()=>{const V=U.dataset.route;V===m&&!u||(m=V,u=!1,b=!1,window.location.hash=`#${m}`,N(!0))})})}async function M(U){if(!t.switchOrganization)return;await t.switchOrganization(U),await L();const V=await t.getSpatialTree(),X=V.projects[0],G=X?V.buildings.find(z=>z.projectId===X.id):void 0,C=G?V.floors.find(z=>z.buildingId===G.id&&z.id===Ae.floorId)??V.floors.find(z=>z.buildingId===G.id):void 0;gt(X&&G&&C?{level:"floor",projectId:X.id,buildingId:G.id,floorId:C.id}:X&&G?{level:"building",projectId:X.id,buildingId:G.id}:X?{level:"project",projectId:X.id}:{level:"all-projects"}),b=!1,f=!1,u=!1,await N(!0),Se()}function q(){e.querySelectorAll("[data-pop-org]").forEach(U=>{U.addEventListener("click",()=>{const V=U.dataset.popOrg;if(V){if(V===g){b=!1,Z();return}M(V)}})}),e.querySelector('[data-pop-act="toggle-new-org"]')?.addEventListener("click",U=>{U.stopPropagation(),f=!f,Z(),f&&e.querySelector('[data-create-org-form] input[name="orgName"]')?.focus()}),e.querySelector("[data-create-org-form]")?.addEventListener("submit",async U=>{if(U.preventDefault(),!t.createOrganization)return;const V=new FormData(U.currentTarget),X=String(V.get("orgName")??"").trim();if(!X)return;const G=await t.createOrganization(X);await M(G.id)}),e.querySelectorAll('[data-pop-act="go-account"]').forEach(U=>{U.addEventListener("click",()=>{b=!1,f=!1,u=!1,m="account",window.location.hash="#account",N(!0)})}),e.querySelector('[data-pop-act="logout"]')?.addEventListener("click",()=>{be()})}async function N(U){const V=e.querySelector('[data-role="main-stage"]');if(!U&&V){const G=e.querySelector(".pacom-nav-rail");G&&(G.classList.toggle("is-collapsed",p&&!d.matches),G.classList.toggle("is-mobile-open",u),G.inert=d.matches&&!u);const C=e.querySelector('[data-role="mobile-scrim"]');C&&C.classList.toggle("is-open",u),e.querySelector('[data-role="mobile-menu-btn"]')?.setAttribute("aria-expanded",String(u)),Z();return}e.innerHTML=`
      <div class="pacom-app-frame">
        <header class="pacom-mobile-bar">
          <button type="button" class="pacom-mobile-menu-btn" data-role="mobile-menu-btn" aria-controls="pacom-primary-nav" aria-expanded="${u}" aria-label="打开导航菜单">
            ${se("menu",20)}
          </button>
          <h1 class="pacom-mobile-title">${zn[m]}</h1>
          <span class="pacom-badge pacom-badge--neutral">${et(l.roleLabel)}</span>
        </header>

        <div class="pacom-mobile-scrim ${u?"is-open":""}" data-role="mobile-scrim"></div>

        <aside id="pacom-primary-nav" class="pacom-nav-rail ${p&&!d.matches?"is-collapsed":""} ${u?"is-mobile-open":""}" aria-label="主导航" ${d.matches&&!u?"inert":""}>
          <div class="pacom-nav-brand">
            <div class="pacom-nav-logo">${cl}</div>
            <button type="button" class="pacom-collapse-btn" data-role="toggle-sidebar" title="${p?"展开侧栏":"收起侧栏"}" aria-label="${p?"展开侧栏":"收起侧栏"}">
              ${se("panel-left",16)}
            </button>
          </div>

          <button type="button" class="pacom-search-trigger" data-role="open-cmd" title="快速搜索（⌘K）" aria-label="打开全局快速搜索">
            ${se("search",16,"pacom-nav-icon")}
            <span class="pacom-search-trigger-label">搜索</span>
            <kbd class="pacom-kbd">⌘K</kbd>
          </button>

          <nav class="pacom-nav-list" data-role="nav-list">
            ${pe()}
          </nav>

          <div class="pacom-nav-footer">
            <button type="button" class="pacom-org-btn ${m==="account"?"is-active":""}" data-role="org-menu-btn" aria-haspopup="menu" aria-expanded="${b}" aria-label="${et(k().name)}，机构与账户" title="${et(k().name)} ｜ ${et(l.displayName)}">
              ${R(k())}
              <span class="pacom-org-name">${et(k().name)}</span>
              ${se("chevrons-up-down",14,"pacom-org-arrows")}
            </button>
          </div>
        </aside>

        <div class="pacom-main-stage" data-role="main-stage"></div>
      </div>
    `,e.querySelector('[data-role="toggle-sidebar"]')?.addEventListener("click",()=>{p=!p,b=!1,localStorage.setItem(hs,p?"1":"0");const G=e.querySelector(".pacom-nav-rail"),C=e.querySelector('[data-role="toggle-sidebar"]');G&&G.classList.toggle("is-collapsed",p),C&&(C.title=p?"展开侧栏":"收起侧栏",C.setAttribute("aria-label",C.title),C.innerHTML=se("panel-left",16)),Z()}),e.querySelector('[data-role="open-cmd"]')?.addEventListener("click",ke),e.querySelector('[data-role="mobile-menu-btn"]')?.addEventListener("click",()=>{u=!u,N(!1)}),e.querySelector('[data-role="mobile-scrim"]')?.addEventListener("click",()=>{u=!1,b=!1,N(!1)}),e.querySelector('[data-role="org-menu-btn"]')?.addEventListener("click",G=>{G.stopPropagation(),b=!b,Z()}),S(),Z(),O();const X=e.querySelector('[data-role="main-stage"]');X&&await ye(X)}const xe=U=>{const V=U.target;b&&!V?.closest('[data-role="org-popover"]')&&!V?.closest('[data-role="org-menu-btn"]')&&(b=!1,Z())},$=U=>{if((U.metaKey||U.ctrlKey)&&U.key.toLowerCase()==="k"){U.preventDefault(),I?ce():ke();return}U.key==="Escape"&&(I?(U.preventDefault(),U.stopImmediatePropagation(),ce()):b?(U.preventDefault(),U.stopImmediatePropagation(),b=!1,Z(),e.querySelector('[data-role="org-menu-btn"]')?.focus()):u&&(U.preventDefault(),U.stopImmediatePropagation(),u=!1,N(!1),e.querySelector('[data-role="mobile-menu-btn"]')?.focus()))},J=()=>{m=Ln(),b=!1,u=!1,I=!1,N(!0),Se()},ee=()=>{u=!1,N(!1)};function je(){document.removeEventListener("click",xe),document.removeEventListener("keydown",$,!0),d.removeEventListener("change",ee),window.removeEventListener("hashchange",J),xa.get(e)===je&&xa.delete(e)}xa.set(e,je),document.addEventListener("click",xe),document.addEventListener("keydown",$,!0),d.addEventListener("change",ee),window.addEventListener("hashchange",J),await N(!0),Se()}const Sl=`<svg class="logo" role="img" aria-label="PACOM" xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 220 50">
  <defs><style>.st0{fill:#202a44;}</style></defs>
  <path class="st0" d="M45,17C45,7.61,37.39,0,28,0H0l5,10h23c3.87,0,7,3.13,7,7s-3.13,7-7,7H0v26h10v-16h18c9.39,0,17-7.61,17-17Z"/>
  <polygon class="st0" points="32.25 50 43.66 50 59.75 20.75 75.84 50 87.25 50 59.75 0 32.25 50"/>
  <polygon class="st0" points="208.59 0 192.5 29.25 176.41 0 165 0 192.5 50 210 18.18 210 50 220 50 220 0 208.59 0"/>
  <path class="st0" d="M146.75,0c-13.81,0-25,11.19-25,25s11.19,25,25,25,25-11.19,25-25S160.56,0,146.75,0ZM146.75,40c-8.28,0-15-6.72-15-15s6.72-15,15-15,15,6.72,15,15-6.72,15-15,15Z"/>
  <path class="st0" d="M105.25,40c-8.28,0-15-6.72-15-15s6.72-15,15-15c6.06,0,11.44,2.36,14.81,6.01,1.16-3.28,2.94-6.26,5.19-8.82-5.15-4.45-12.21-7.19-20-7.19-13.81,0-25,11.19-25,25s11.19,25,25,25c7.79,0,14.85-2.74,20-7.19-2.25-2.56-4.03-5.54-5.19-8.82-3.37,3.65-8.75,6.01-14.81,6.01Z"/>
</svg>`,kl='<svg viewBox="0 0 24 24" aria-hidden="true"><g transform="translate(0 -1.5)"><path d="M2 8a10.6 10.6 0 0 0 20 0"/><path d="m4 15 1.7-2"/><path d="m20 15-1.7-2"/><path d="m9 18 .7-3.2"/><path d="m15 18-.7-3.2"/></g></svg>',Il='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',rl='<svg class="ic ws-info-icon" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true"><path d="M13 7.5a1 1 0 1 0-2 0 1 1 0 0 0 2 0Z"/><path fill-rule="evenodd" d="M21.75 12a9.75 9.75 0 1 1-19.5 0 9.75 9.75 0 0 1 19.5 0Zm-1.5 0a8.25 8.25 0 1 0-16.5 0 8.25 8.25 0 0 0 16.5 0Zm-9 4.5V11a.75.75 0 0 1 1.5 0v5.5a.75.75 0 0 1-1.5 0Z"/></svg>',El='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',jl='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',_s='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',dl='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',pl='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',Ll='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/></svg>',Ml='<svg class="au-sel-caret" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',Fl='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',ul=se("x",16),ml=se("check",14),gl="https://docs.pacom.cn",vl="北京市:北京市;天津市:天津市;河北省:石家庄市,唐山市,秦皇岛市,邯郸市,邢台市,保定市,张家口市,承德市,沧州市,廊坊市,衡水市;山西省:太原市,大同市,阳泉市,长治市,晋城市,朔州市,晋中市,运城市,忻州市,临汾市,吕梁市;内蒙古自治区:呼和浩特市,包头市,乌海市,赤峰市,通辽市,鄂尔多斯市,呼伦贝尔市,巴彦淖尔市,乌兰察布市,兴安盟,锡林郭勒盟,阿拉善盟;辽宁省:沈阳市,大连市,鞍山市,抚顺市,本溪市,丹东市,锦州市,营口市,阜新市,辽阳市,盘锦市,铁岭市,朝阳市,葫芦岛市;吉林省:长春市,吉林市,四平市,辽源市,通化市,白山市,松原市,白城市,延边朝鲜族自治州;黑龙江省:哈尔滨市,齐齐哈尔市,鸡西市,鹤岗市,双鸭山市,大庆市,伊春市,佳木斯市,七台河市,牡丹江市,黑河市,绥化市,大兴安岭地区;上海市:上海市;江苏省:南京市,无锡市,徐州市,常州市,苏州市,南通市,连云港市,淮安市,盐城市,扬州市,镇江市,泰州市,宿迁市;浙江省:杭州市,宁波市,温州市,嘉兴市,湖州市,绍兴市,金华市,衢州市,舟山市,台州市,丽水市;安徽省:合肥市,芜湖市,蚌埠市,淮南市,马鞍山市,淮北市,铜陵市,安庆市,黄山市,滁州市,阜阳市,宿州市,六安市,亳州市,池州市,宣城市;福建省:福州市,厦门市,莆田市,三明市,泉州市,漳州市,南平市,龙岩市,宁德市;江西省:南昌市,景德镇市,萍乡市,九江市,新余市,鹰潭市,赣州市,吉安市,宜春市,抚州市,上饶市;山东省:济南市,青岛市,淄博市,枣庄市,东营市,烟台市,潍坊市,济宁市,泰安市,威海市,日照市,临沂市,德州市,聊城市,滨州市,菏泽市;河南省:郑州市,开封市,洛阳市,平顶山市,安阳市,鹤壁市,新乡市,焦作市,濮阳市,许昌市,漯河市,三门峡市,南阳市,商丘市,信阳市,周口市,驻马店市,济源市;湖北省:武汉市,黄石市,十堰市,宜昌市,襄阳市,鄂州市,荆门市,孝感市,荆州市,黄冈市,咸宁市,随州市,恩施土家族苗族自治州,仙桃市,潜江市,天门市,神农架林区;湖南省:长沙市,株洲市,湘潭市,衡阳市,邵阳市,岳阳市,常德市,张家界市,益阳市,郴州市,永州市,怀化市,娄底市,湘西土家族苗族自治州;广东省:广州市,韶关市,深圳市,珠海市,汕头市,佛山市,江门市,湛江市,茂名市,肇庆市,惠州市,梅州市,汕尾市,河源市,阳江市,清远市,东莞市,中山市,潮州市,揭阳市,云浮市;广西壮族自治区:南宁市,柳州市,桂林市,梧州市,北海市,防城港市,钦州市,贵港市,玉林市,百色市,贺州市,河池市,来宾市,崇左市;海南省:海口市,三亚市,三沙市,儋州市,五指山市,琼海市,文昌市,万宁市,东方市,定安县,屯昌县,澄迈县,临高县,白沙黎族自治县,昌江黎族自治县,乐东黎族自治县,陵水黎族自治县,保亭黎族苗族自治县,琼中黎族苗族自治县;重庆市:重庆市;四川省:成都市,自贡市,攀枝花市,泸州市,德阳市,绵阳市,广元市,遂宁市,内江市,乐山市,南充市,眉山市,宜宾市,广安市,达州市,雅安市,巴中市,资阳市,阿坝藏族羌族自治州,甘孜藏族自治州,凉山彝族自治州;贵州省:贵阳市,六盘水市,遵义市,安顺市,毕节市,铜仁市,黔西南布依族苗族自治州,黔东南苗族侗族自治州,黔南布依族苗族自治州;云南省:昆明市,曲靖市,玉溪市,保山市,昭通市,丽江市,普洱市,临沧市,楚雄彝族自治州,红河哈尼族彝族自治州,文山壮族苗族自治州,西双版纳傣族自治州,大理白族自治州,德宏傣族景颇族自治州,怒江傈僳族自治州,迪庆藏族自治州;西藏自治区:拉萨市,日喀则市,昌都市,林芝市,山南市,那曲市,阿里地区;陕西省:西安市,铜川市,宝鸡市,咸阳市,渭南市,延安市,汉中市,榆林市,安康市,商洛市;甘肃省:兰州市,嘉峪关市,金昌市,白银市,天水市,武威市,张掖市,平凉市,酒泉市,庆阳市,定西市,陇南市,临夏回族自治州,甘南藏族自治州;青海省:西宁市,海东市,海北藏族自治州,黄南藏族自治州,海南藏族自治州,果洛藏族自治州,玉树藏族自治州,海西蒙古族自治州;宁夏回族自治区:银川市,石嘴山市,吴忠市,固原市,中卫市;新疆维吾尔自治区:乌鲁木齐市,克拉玛依市,吐鲁番市,哈密市,昌吉回族自治州,博尔塔拉蒙古自治州,巴音郭楞蒙古自治州,阿克苏地区,克孜勒苏柯尔克孜自治州,喀什地区,和田地区,伊犁哈萨克自治州,塔城地区,阿勒泰地区,石河子市,阿拉尔市,图木舒克市,五家渠市,北屯市,铁门关市,双河市,可克达拉市,昆玉市,胡杨河市,新星市,白杨市;台湾省:台北市,新北市,桃园市,台中市,台南市,高雄市,基隆市,新竹市,嘉义市,新竹县,苗栗县,彰化县,南投县,云林县,嘉义县,屏东县,宜兰县,花莲县,台东县,澎湖县;香港特别行政区:香港特别行政区;澳门特别行政区:澳门特别行政区",bl=vl.split(";").map(e=>{const[t="",n=""]=e.split(":");return[t,n.split(",")]});function Al(e){return bl.find(([t])=>t===e)?.[1]??[]}const fl=[["+852",8],["+853",8],["+65",8],["+886",9],["+44",10]];function hl(e){return Array.from(String(e??"")).length}function ra(e){return String(e||"").replace(/[\uFF01-\uFF5E]/g,t=>String.fromCharCode(t.charCodeAt(0)-65248)).replace(/\u3000/g," ").trim()}function Os(e){const t=ra(e);if(t.length>254||/\s/.test(t))return!1;const n=t.split("@");if(n.length!==2)return!1;const[o,l]=n;if(!o||!l||o.length>64||!l.includes("."))return!1;const m=/^[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+(?:\.[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+)*$/u.test(o),p=l.split(".").every(d=>/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(d));return m&&p}function Pn(e){const t=ra(e);if(!t)return"";if(t.includes("@"))return Os(t)?"email":"bad";const n=t.replace(/[\s\-()]/g,"");if(/^1[3-9]\d{9}$/.test(n))return"cn";if(!/^\+[1-9]\d{7,14}$/.test(n)||n.startsWith("+1")&&!/^\+1\d{10}$/.test(n)||n.startsWith("+86")&&!/^\+861[3-9]\d{9}$/.test(n))return"bad";const o=fl.find(([l])=>n.startsWith(l));return o&&n.length-o[0].length!==o[1]?"bad":"phone"}function Cl(e){const t=ra(e);if(!t)return"请输入有效的手机号码";const n=Pn(t);if(n==="cn"||n==="phone")return"";const o=t.replace(/[\s\-()]/g,"");return/^\d{8,10}$/.test(o)?"非中国大陆号码请包含国家或地区区号，如 +852 9123 4567。":"请输入有效的手机号码"}function ql(e){const t=ra(e);if(!t)return"请输入电子邮箱或手机号码";const n=Pn(t);if(n==="email"||n==="cn"||n==="phone")return"";if(t.includes("@"))return"请输入有效的电子邮箱";const o=t.replace(/[\s\-()]/g,"");return/^\d{8,10}$/.test(o)?"非中国大陆号码请包含国家或地区区号，如 +852 9123 4567。":"请输入有效的电子邮箱或手机号码"}function Dl(e){const t=ra(e);if(!t)return"";if(t.includes("@"))return Os(t)?t.replace(/^([^@])[^@]*(@.+)$/,"$1•••$2"):"••••";const n=t.replace(/[\s\-()]/g,""),o=/^(?:(\+86|0086))?(1\d{10})$/.exec(n);return o?`${o[1]?"+86 ":""}${o[2].slice(0,3)} •••• ${o[2].slice(-4)}`:Pn(t)==="phone"?`${n.slice(0,4)} •••• ${n.slice(-4)}`:"••••"}function zl(e){return e.replace(/\D/g,"").slice(0,9).replace(/(\d{3})(?=\d)/g,"$1 ")}function Bl(e){const t=ra(e),n=t.replace(/[\s-]/g,"");return/^1[3-9]\d{9}$/.test(n)?`${n.slice(0,3)} ${n.slice(3,7)} ${n.slice(7)}`:t}const Pl=["至少 8 个字符","至少一个字母（a-z 或 A-Z）","至少一个数字（0-9）","至少一个符号，如 ! @ # $ %"],yl="!@#$%^&*()_-+={}[]|\\:;\"'<>,.?/~`";function Tl(e){if(!e)return"请设置密码";const t=hl(e);if(t<8)return"密码至少需要 8 个字符";if(t>64)return"密码不能超过 64 个字符";const n=e.normalize("NFKC"),o=/[A-Za-z]/.test(n),l=/[0-9]/.test(n),m=Array.from(e).some(p=>yl.includes(p));return!o||!l||!m?"密码需要包含字母、数字和英文符号":""}function Rl(){return`
    <footer class="au-foot" aria-label="版权、法律与联系信息">
      <span class="au-copyright">© 2026 广州天环智能技术有限公司</span>
      <div class="au-foot-links">
        <a href="${gl}" target="_blank" rel="noopener noreferrer">隐私和法律</a>
        <button type="button" data-act="open-contact">联系我们</button>
      </div>
    </footer>
  `}function _l(e){return`
    <div class="au-account-scrim" data-role="modal-scrim">
      <section class="au-account-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
        <div class="dh">
          <h2 id="au-dlg-title">联系我们</h2>
          <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${ul}</button>
        </div>
        <div class="db">
          <p class="au-dlead">如需账户协助、机构开通或现场部署技术支持，请通过官方支持邮箱联系 PACOM 团队。</p>
          <div class="au-contact-card">
            <div class="au-contact-main">
              <span class="au-contact-icon" aria-hidden="true">${dl}</span>
              <div class="au-contact-meta">
                <span class="au-contact-label">支持邮箱</span>
                <span class="au-contact-value">support@pacom.cn</span>
              </div>
            </div>
            <button type="button" class="au-copy-btn " data-act="copy-support" aria-label="复制支持邮箱">
              ${`${_s}<span>复制</span>`}
            </button>
          </div>
          <p class="au-contact-note">工作日 09:00–18:00 响应</p>
        </div>
        <div class="df">
          <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">关闭</button>
          <a class="au-dlg-btn au-dlg-btn--primary" href="mailto:support@pacom.cn">${pl}<span>发送邮件</span></a>
        </div>
      </section>
    </div>
  `}function Ol(e,t,n){const o=n.length>1?n.map(l=>`<span class="au-info-l au-info-li">${a(l)}</span>`).join(""):a(n[0]??"");return`
    <span class="au-field-info-wrap">
      <button type="button" class="au-field-info-trigger" data-info-trigger="${a(e)}" aria-label="${a(t)}" aria-expanded="false" aria-haspopup="dialog" aria-controls="${a(e)}">
        ${rl}
      </button>
      <span id="${a(e)}" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="${a(t)}" hidden>
        <span class="ws-info-text">${o}</span>
      </span>
    </span>
  `}function Nl(){let e=null,t=null,n=null,o=null;function l(){if(!e||!t||t.hidden)return;if(!document.contains(e)){p(!1);return}const h=e.getBoundingClientRect(),g=t.getBoundingClientRect(),E=12,I=4;let T="top",y=h.top-g.height-I;y<E&&(T="bottom",y=h.bottom+I);let c=h.left+h.width/2-g.width/2;c=Math.max(E,Math.min(c,window.innerWidth-g.width-E)),t.dataset.side=T,t.style.top=`${Math.round(y)}px`,t.style.left=`${Math.round(c)}px`}function m(){t&&(n&&document.contains(n)?o&&o.parentNode===n?n.insertBefore(t,o):n.appendChild(t):t.parentNode===document.body&&t.remove(),n=null,o=null)}function p(h=!1){const g=e;e&&e.setAttribute("aria-expanded","false"),t&&(t.hidden=!0,m()),e=null,t=null,h&&g&&document.contains(g)&&g.focus({preventScroll:!0})}function d(h){const g=h.dataset.infoTrigger;if(!g)return;const E=document.getElementById(g);if(E){if(e===h&&!E.hidden){p(!1);return}p(!1),e=h,t=E,n=E.parentNode,o=E.nextSibling,E.parentNode!==document.body&&document.body.appendChild(E),h.setAttribute("aria-expanded","true"),E.hidden=!1,l()}}function u(h){if(!t||t.hidden)return;const g=h.target;g&&(t.contains(g)||e?.contains(g))||p(!1)}function b(h){h.key==="Escape"&&t&&!t.hidden&&(h.preventDefault(),h.stopPropagation(),p(!0))}function f(){l()}return document.addEventListener("pointerdown",u,!0),document.addEventListener("keydown",b,!0),window.addEventListener("resize",f),window.addEventListener("scroll",f,!0),{bind(h){h.querySelectorAll("[data-info-trigger]").forEach(g=>{g.dataset.infoBound!=="1"&&(g.dataset.infoBound="1",g.addEventListener("click",E=>{E.preventDefault(),d(g)}))})},close:p,isOpen:()=>!!(t&&!t.hidden),destroy(){p(!1),document.removeEventListener("pointerdown",u,!0),document.removeEventListener("keydown",b,!0),window.removeEventListener("resize",f),window.removeEventListener("scroll",f,!0)}}}function Vl(e){e.querySelectorAll("[data-space-resize]").forEach(t=>{t.dataset.resizeBound!=="1"&&(t.dataset.resizeBound="1",t.addEventListener("pointerdown",n=>{if(t.disabled)return;const o=t.dataset.spaceResize,l=o?document.getElementById(o):null;if(!(l instanceof HTMLTextAreaElement)||l.disabled)return;n.preventDefault();const m=n.clientY,p=l.getBoundingClientRect().height,d=parseFloat(getComputedStyle(l).minHeight)||72;try{t.setPointerCapture(n.pointerId)}catch{}const u=f=>{l.style.height=`${Math.max(d,Math.round(p+f.clientY-m))}px`},b=()=>{t.removeEventListener("pointermove",u),t.removeEventListener("pointerup",b),t.removeEventListener("pointercancel",b)};t.addEventListener("pointermove",u),t.addEventListener("pointerup",b),t.addEventListener("pointercancel",b)}),t.addEventListener("keydown",n=>{if(t.disabled||n.key!=="ArrowUp"&&n.key!=="ArrowDown")return;const o=t.dataset.spaceResize,l=o?document.getElementById(o):null;if(!(l instanceof HTMLTextAreaElement)||l.disabled)return;n.preventDefault();const m=parseFloat(getComputedStyle(l).minHeight)||72,p=Math.max(m,Math.round(l.getBoundingClientRect().height+(n.key==="ArrowDown"?16:-16)));l.style.height=`${p}px`}))})}function Ul(e){const t=e.querySelector(".au-split"),n=e.querySelector(".au-left");if(!t||!n)return()=>{};const o=()=>{const p=n.scrollHeight-n.clientHeight-n.scrollTop;t.classList.toggle("has-scroll-more",p>6)};n.addEventListener("scroll",o,{passive:!0}),window.addEventListener("resize",o);const l=typeof ResizeObserver<"u"?new ResizeObserver(o):null;if(l){l.observe(n);const p=n.querySelector(".au-center");p&&l.observe(p)}o();const m=window.requestAnimationFrame(o);return()=>{window.cancelAnimationFrame(m),n.removeEventListener("scroll",o),window.removeEventListener("resize",o),l?.disconnect()}}function Hl(e,t="support@pacom.cn"){const n=e.querySelector('[data-act="copy-support"]');if(!n)return()=>{};let o=null;const l=()=>{navigator.clipboard?.writeText&&navigator.clipboard.writeText(t).catch(()=>{}),n.classList.add("is-copied"),n.innerHTML=`${ml}<span>已复制</span>`,o!==null&&window.clearTimeout(o),o=window.setTimeout(()=>{o=null,document.contains(n)&&(n.classList.remove("is-copied"),n.innerHTML=`${_s}<span>复制</span>`)},1800)};return n.addEventListener("click",l),()=>{n.removeEventListener("click",l),o!==null&&(window.clearTimeout(o),o=null)}}function Wl(e){if(!e)return()=>{};const t='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',n=o=>{if(o.key!=="Tab")return;const l=Array.from(e.querySelectorAll(t)).filter(u=>!u.closest("[hidden]")&&u.offsetParent!==null);if(l.length===0){o.preventDefault(),e.focus();return}const m=l[0],p=l[l.length-1],d=document.activeElement;o.shiftKey?(!d||d===m||!e.contains(d))&&(o.preventDefault(),p.focus()):(!d||d===p||!e.contains(d))&&(o.preventDefault(),m.focus())};return e.addEventListener("keydown",n),()=>{e.removeEventListener("keydown",n)}}export{El as A,Ll as B,ul as C,gl as D,Ae as E,wl as F,xl as G,se as H,jl as I,Fl as L,bl as O,Sl as P,kl as a,Ul as b,Nl as c,Hl as d,a as e,Il as f,Pn as g,Tl as h,Cl as i,_l as j,Ol as k,Pl as l,Dl as m,ra as n,zl as o,ml as p,_s as q,Rl as r,Bl as s,Wl as t,Os as u,ql as v,hl as w,Al as x,Ml as y,Vl as z};
