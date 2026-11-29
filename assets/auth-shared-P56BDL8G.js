import{e as uo,R as Xa,n as Jt,d as ga,h as rs,B as pt,f as ds,M as qa,z as ps,a as Tn}from"./contracts-C5-AyxBQ.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))o(l);new MutationObserver(l=>{for(const u of l)if(u.type==="childList")for(const d of u.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&o(d)}).observe(document,{childList:!0,subtree:!0});function n(l){const u={};return l.integrity&&(u.integrity=l.integrity),l.referrerPolicy&&(u.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?u.credentials="include":l.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function o(l){if(l.ep)return;l.ep=!0;const u=n(l);fetch(l.href,u)}})();const Te={projectId:"project-3989b2e6-da39-4723-aff1-f1618e396cc5",project1Id:"project-6fb7b56d-2ac3-4301-97c2-9c0a18cc5d58",buildingId:"building-455b8ac0-d092-47f8-a293-ea0b74765773",buildingFId:"building-a5c34dec-5fa3-455a-a49b-3c7c68288277",floorId:"structure-31b5f945-6a76-4070-b2f1-ed6de64391d4-above-7",lockedFloor8Id:"structure-31b5f945-6a76-4070-b2f1-ed6de64391d4-above-8",lockedFloor6Id:"structure-31b5f945-6a76-4070-b2f1-ed6de64391d4-above-6"};function za(e,t){const n=e.projects.filter(m=>t.allowedProjectIds.includes(m.id)),o=new Set(n.map(m=>m.id)),l=e.buildings.filter(m=>o.has(m.projectId)&&t.allowedBuildingIds.includes(m.id)),u=new Set(l.map(m=>m.id)),d=e.floors.filter(m=>u.has(m.buildingId)&&t.allowedFloorIds.includes(m.id)),v=new Set(d.map(m=>m.id)),r=e.zones.filter(m=>v.has(m.floorId)&&(!t.allowedZoneIds?.length||t.allowedZoneIds.includes(m.id)));return{projects:n,buildings:l,floors:d,zones:r}}const us={"building-2":'<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>',"chart-column":'<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',"triangle-alert":'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',sparkles:'<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/>',"settings-2":'<path d="M20 7h-9"/><path d="M14 17H5"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/>',network:'<rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',"chevrons-up-down":'<path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',"chevron-left":'<path d="m15 18-6-6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',plus:'<path d="M5 12h14"/><path d="M12 5v14"/>',minus:'<path d="M5 12h14"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',"refresh-cw":'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',"arrow-left":'<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',star:'<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',check:'<path d="M20 6 9 17l-5-5"/>',menu:'<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',settings:'<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',"log-out":'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>',"panel-left":'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/>',"layout-dashboard":'<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',layers:'<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',"map-pin":'<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',list:'<path d="M3 12h.01"/><path d="M3 18h.01"/><path d="M3 6h.01"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M8 6h13"/>',"folder-kanban":'<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/><path d="M8 10v4"/><path d="M12 10v2"/><path d="M16 10v6"/>',waypoints:'<circle cx="12" cy="4.5" r="2.5"/><path d="m10.2 6.3-3.9 3.9"/><circle cx="4.5" cy="12" r="2.5"/><path d="M7 12h10"/><circle cx="19.5" cy="12" r="2.5"/><path d="m13.8 17.7 3.9-3.9"/><circle cx="12" cy="19.5" r="2.5"/>',plug:'<path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/>',calendar:'<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',zap:'<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',"shield-check":'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',"key-round":'<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',"more-horizontal":'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',pencil:'<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',"trash-2":'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>',upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',"clipboard-check":'<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>'};function ms(e){return e>=20?"1.5":e>=16?"1.75":e>=14?"2":"2.25"}function X(e,t=16,n=""){const o=ms(t);return`<svg${n?` class="${n}"`:""} width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${o}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;">${us[e]}</svg>`}const Ao="pacom.web.spaceScope.v1";function gs(){try{if(typeof sessionStorage<"u"){const e=sessionStorage.getItem(Ao);if(e){const t=JSON.parse(e);if(t&&typeof t=="object"&&"level"in t)return t}}}catch{}return{level:"all-projects"}}let rn=gs();function ba(){return rn}function Ba(e){rn=e;try{typeof sessionStorage<"u"&&sessionStorage.setItem(Ao,JSON.stringify(e))}catch{}return rn}function nt(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function mo(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面"))return 999;const n=t.match(/(-?\d+)/);if(!n)return 0;const o=Number(n[1]);return t.startsWith("B")?-Math.abs(o):o}function vs(e){if(e==="all")return{level:"all-projects"};const t=e.split(":");return t[0]==="project"&&t[1]?{level:"project",projectId:t[1]}:t[0]==="building"&&t[1]&&t[2]?{level:"building",projectId:t[1],buildingId:t[2]}:t[0]==="floor"&&t[1]&&t[2]&&t[3]?{level:"floor",projectId:t[1],buildingId:t[2],floorId:t[3]}:{level:"all-projects"}}function bs(e,t,n){return n==="project"?e.level==="all-projects"?{level:"project",projectId:t.projects[0]?.id??""}:{level:"project",projectId:e.projectId}:n==="building"&&e.level==="floor"?{level:"building",projectId:e.projectId,buildingId:e.buildingId}:e}function Yt(e){const{session:t,isOpen:n,searchKeyword:o}=e,l=za(e.tree,t.scope),u=e.placement==="content",d=u?"":'<span class="pacom-title-slash" aria-hidden="true">/</span>';if(l.projects.length===0)return`${d}<div class="pacom-path-wrap"><span class="pacom-path-trigger is-static"><span class="pacom-path-muted">暂无项目</span></span></div>`;const v=e.maxGranularity??"floor",r=new Set(e.alarmFloorIds),m=t.scope.allowedZoneIds?.length?t.scope.allowedZoneIds:null,f=w=>t.scope.allowedFloorIds.includes(w),b=l.floors.filter(w=>f(w.id)),$=m||l.projects.length<=1&&l.buildings.length<=1&&b.length<=1?"floors-only":l.projects.length>1?"multi-project":l.buildings.length>1?"single-project-multi-building":"single-building",y=$==="multi-project"&&v!=="project",L=l.projects.length>0,I=$!=="floors-only"&&v!=="project",h=v==="project"&&l.projects.length<=1||$==="floors-only"&&b.length===0,c=bs(e.scope??rn,l,v),U=c.level==="all-projects"?null:l.projects.find(w=>w.id===c.projectId)??l.projects[0],W=c.level==="building"||c.level==="floor"?l.buildings.find(w=>w.id===c.buildingId):null,F=c.level==="floor"?l.floors.find(w=>w.id===c.floorId):null,j=[];if(c.level==="all-projects")j.push(`全部项目（${l.projects.length}）`);else if(c.level==="project")j.push(nt(U?.name??"请选择项目"));else if(c.level==="building")U&&j.push(`<span class="pacom-path-muted">${nt(U.name)}</span>`),j.push(nt(W?.name??"请选择楼宇"));else{U&&$!=="floors-only"&&j.push(`<span class="pacom-path-muted">${nt(U.name)}</span>`),W&&I&&j.push(`<span class="pacom-path-muted">${nt(W.name)}</span>`);const w=!I&&W?`${W.name} ${F?.name??"请选择楼层"}`:F?.name??"请选择楼层";j.push(nt(w))}const ie='<span class="pacom-path-muted" style="margin:0 3px;">｜</span>',ce=[U?.name,W?.name,F?.name].filter(Boolean).join(" / ")||"全部项目",xe=h?`<span class="pacom-path-trigger is-static">${j.join(ie)}</span>`:`<button type="button" class="pacom-path-trigger" data-global-space-toggle="1" aria-expanded="${n}" aria-haspopup="dialog" aria-label="查看范围，${nt(ce)}" title="${nt(ce)}">
        <span>${j.join(ie)}</span>
        <span style="display:inline-flex; color:var(--pacom-text-secondary);">${X("chevron-down",u?16:12)}</span>
      </button>`;if(!n||h)return`${d}<div class="pacom-path-wrap">${xe}</div>`;const re=o.trim().toLowerCase(),le=c.level==="all-projects"?l.projects[0]?.id??"":c.projectId,Z=c.level==="building"||c.level==="floor"?c.buildingId:l.buildings.find(w=>w.projectId===le)?.id??"",ae=w=>l.projects.find(C=>C.id===w)?.name??"",Me=w=>{const C=l.buildings.find(B=>B.id===w);return C?`${ae(C.projectId)} / ${C.name}`:""},je=l.projects.filter(w=>!re||w.name.toLowerCase().includes(re)),z=l.buildings.filter(w=>re?Me(w.id).toLowerCase().includes(re):w.projectId===le),Q=l.floors.filter(w=>re?`${Me(w.buildingId)} / ${w.name}`.toLowerCase().includes(re):w.buildingId===Z).sort((w,C)=>mo(C.name)-mo(w.name)),fe=v==="project"||l.projects.length>1,P=v!=="project"&&L,G=v==="floor";return`
    ${d}
    <div class="pacom-path-wrap" data-role="global-space-wrap">
      ${xe}
      <div class="pacom-space-popover pacom-path-popover" role="dialog" aria-label="全局空间切换" data-role="global-space-pop">
        <div class="pacom-space-pop-head">
          ${X("search",14)}
          <input type="text" name="globalSpaceSearch" data-global-space-search placeholder="检索园区、楼宇或楼层…" value="${nt(o)}" aria-label="检索空间" />
          <button type="button" class="pacom-drawer-close" style="width:24px; height:24px;" data-global-space-toggle="1" aria-label="关闭">${X("x",14)}</button>
        </div>
        <div class="pacom-space-pop-cols">
          ${fe?`
              <div class="pacom-space-pop-col">
                <div class="pacom-space-pop-label">项目 / 园区</div>
                ${y?`<button type="button" class="pacom-space-pop-item ${c.level==="all-projects"?"is-active":""}" data-global-space-pick="all">
                        <span>全部项目（${l.projects.length}）</span>
                        ${c.level==="all-projects"?X("check",14):""}
                      </button>`:""}
                ${je.map(w=>{const C=c.level==="project"&&c.projectId===w.id;return`<button type="button" class="pacom-space-pop-item ${C?"is-active":""}" data-global-space-pick="project:${nt(w.id)}">
                      <span>${nt(w.name)}</span>
                      ${C?X("check",14):X("chevron-right",12)}
                    </button>`}).join("")}
              </div>`:""}
          ${P?`
              <div class="pacom-space-pop-col">
                <div class="pacom-space-pop-label">${nt(l.projects.find(w=>w.id===le)?.name??"园区")} ｜ 楼宇</div>
                <button type="button" class="pacom-space-pop-item ${c.level==="project"?"is-active":""}" data-global-space-pick="project:${nt(le)}">
                  <span>整个项目</span>
                  ${c.level==="project"?X("check",14):""}
                </button>
                ${z.map(w=>{const C=c.level==="building"&&c.buildingId===w.id;return`<button type="button" class="pacom-space-pop-item ${C?"is-active":""}" data-global-space-pick="building:${nt(w.projectId)}:${nt(w.id)}">
                      <span style="display:inline-flex; align-items:center; gap:6px;">
                        <span>${nt(re?Me(w.id):w.name)}</span>
                        ${b.some(B=>B.buildingId===w.id&&r.has(B.id))?'<span class="pacom-elev-dot"></span>':""}
                      </span>
                      ${C?X("check",14):X("chevron-right",12)}
                    </button>`}).join("")}
              </div>`:""}
          ${G?`
              <div class="pacom-space-pop-col">
                <div class="pacom-space-pop-label">${nt(l.buildings.find(w=>w.id===Z)?.name??"楼宇")} ｜ 楼层</div>
                ${I&&Z?`<button type="button" class="pacom-space-pop-item ${c.level==="building"&&c.buildingId===Z?"is-active":""}" data-global-space-pick="building:${nt(le)}:${nt(Z)}">
                        <span>整栋</span>
                        ${c.level==="building"&&c.buildingId===Z?X("check",14):""}
                      </button>`:""}
                ${Q.map(w=>{const C=f(w.id),B=c.level==="floor"&&c.floorId===w.id,V=r.has(w.id);return`<button type="button" class="pacom-space-pop-item ${B?"is-active":""}" ${C?"":"disabled"} aria-current="${B}" data-global-space-pick="floor:${nt(l.buildings.find($e=>$e.id===w.buildingId)?.projectId)}:${nt(w.buildingId)}:${nt(w.id)}">
                      <span style="display:inline-flex; align-items:center; gap:6px;">
                        <span>${nt(re?`${Me(w.buildingId)} / ${w.name}`:w.name)}</span>
                        ${V?'<span class="pacom-elev-dot"></span>':""}
                      </span>
                      <span class="pacom-row-sub" style="font-size:11px;">${B?X("check",14):C?w.plan?"2D":"待部署":"未授权"}</span>
                    </button>`}).join("")}
              </div>`:""}
        </div>
      </div>
    </div>
  `}function fa(e,t){e.querySelectorAll("[data-global-space-toggle]").forEach(l=>{l.addEventListener("click",u=>{u.stopPropagation(),t.onToggle()})});const n=e.querySelector("[data-global-space-search]"),o=e.querySelector('[data-role="global-space-pop"]');o?.addEventListener("keydown",l=>{if(l.key==="Escape"){l.preventDefault(),l.stopPropagation(),t.onToggle(),e.querySelector("button.pacom-path-trigger")?.focus({preventScroll:!0});return}if(!["ArrowDown","ArrowUp","Home","End"].includes(l.key)||l.target===n&&(l.key==="Home"||l.key==="End"))return;const u=Array.from(o.querySelectorAll("[data-global-space-pick]:not(:disabled)"));if(!u.length)return;l.preventDefault();const d=u.indexOf(document.activeElement);let v=Math.min(d+1,u.length-1);l.key==="ArrowUp"&&(v=d<0?u.length-1:Math.max(0,d-1)),l.key==="Home"&&(v=0),l.key==="End"&&(v=u.length-1),u[v]?.focus()}),n?.addEventListener("input",l=>{t.onSearch(l.currentTarget.value)}),e.querySelectorAll("[data-global-space-pick]").forEach(l=>{l.addEventListener("click",u=>{u.stopPropagation();const d=l.dataset.globalSpacePick;if(!d)return;const v=Ba(vs(d));t.onPick(v)})})}const Fn=["org_admin","project_admin","operator","space_user"],fs=[{module:"首页与设备控制",org_admin:{text:"机构全范围读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"授权范围读写",tone:"online"},space_user:{text:"授权空间可控",tone:"online"}},{module:"数据分析与报表导出",org_admin:{text:"查看与导出",tone:"online"},project_admin:{text:"查看与导出",tone:"online"},operator:{text:"查看与导出",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"告警工单与运维工单",org_admin:{text:"处置与派单",tone:"online"},project_admin:{text:"处置与派单",tone:"online"},operator:{text:"处置与派单",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"场景与快捷场景",org_admin:{text:"编排与执行",tone:"online"},project_admin:{text:"编排与执行",tone:"online"},operator:{text:"执行与编排",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"运行设置（日历/能耗/保护）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"系统部署（项目/设备/拓扑）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"成员管理与限时提权审批",org_admin:{text:"机构级管理与审批",tone:"accent"},project_admin:{text:"项目内管理与审批",tone:"accent"},operator:{text:"仅查看本人提权",tone:"neutral"},space_user:{text:"不可见",tone:"neutral"}},{module:"安全与操作审计日志（SR 6.1）",org_admin:{text:"只读查阅（防篡改）",tone:"accent"},project_admin:{text:"只读查阅（防篡改）",tone:"accent"},operator:{text:"无权访问",tone:"neutral"},space_user:{text:"无权访问",tone:"neutral"}}];function qe(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function An(e){return e?e.slice(0,16).replace("T"," "):"—"}function Ja(e){return e==="deployment"?"系统部署":"运行设置"}async function hs(e,t,n,o,l){const u=n.scope.canManageMembers,d=n.scope.canGrantOverride,v=n.scope.canViewAuditLogs,r=d||n.role==="operator",m=n.role!=="space_user";let f="profile",b=m?await t.listOrgMembers().catch(()=>[]):[],$=r?await t.listOverrides().catch(()=>[]):[],y=v?await t.listAuditLogs().catch(()=>[]):[],L="",I="all",h="all",c="all",U=!1,W=!1,F=n.displayName,j=n.role==="org_admin"?"机构负责人":n.role==="project_admin"?"项目负责人":n.role==="operator"?"运行值守工程师":"园区空间用户",ie="138-0013-8072",ce="",xe="";const re={profile:{label:"个人资料",icon:"user",subtitle:"管理个人联系信息、查看当前角色与空间授权范围，以及本人正在生效的临时提权。"},members:{label:"成员管理",icon:"users",subtitle:"严格落实唯一账号与独立认证（SR 1.1），按 4 级角色与空间范围维护机构成员。"},roles:{label:"角色权限",icon:"shield-check",subtitle:"遵循 IEC 62443-3-3 与等保 2.0 最小权限原则，写权限与读权限严格隔离。"},overrides:{label:"限时提权",icon:"key-round",subtitle:"按 IEC 62443-3-3 SR 2.1 RE 3 为运营人员授予限时修改权，必须记录审批人与事由，到期自动收回。"},audit:{label:"审计日志",icon:"file-text",subtitle:"按 SR 6.1 仅授权管理员只读访问，防篡改记录所有登录、控制、配置变更与越权拦截事件。"}};async function le(){const[C,B,V,$e]=await Promise.all([t.getSession(),m?t.listOrgMembers().catch(()=>[]):Promise.resolve([]),r?t.listOverrides().catch(()=>[]):Promise.resolve([]),v?t.listAuditLogs().catch(()=>[]):Promise.resolve([])]);b=B,$=V,y=$e,C&&(n=C,o(C)),G()}function Z(){const C=["profile"];return m&&C.push("members","roles"),r&&C.push("overrides"),v&&C.push("audit"),`
      <aside class="pacom-unified-rail" aria-label="机构与账户菜单">
        <div class="pacom-unified-group">
          ${C.map(B=>{const V=re[B],$e=B==="overrides"?$.filter(x=>x.status==="active").length:0;return`
                <button type="button" class="pacom-unified-item" aria-current="${f===B}" data-anav="${B}">
                  ${X(V.icon,16)}
                  <span>${V.label}</span>
                  ${$e>0?`<span class="pacom-badge pacom-badge--accent" style="margin-left:auto;">${$e}</span>`:""}
                </button>`}).join("")}
        </div>
      </aside>
    `}function ae(){return f==="members"&&u?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-invite="1">+ 邀请成员</button>':f==="overrides"&&d?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-grant="1">+ 授予限时提权</button>':f==="audit"?'<span class="pacom-badge pacom-badge--neutral">只读防篡改 ｜ SR 6.1</span>':""}function Me(){const C=n.scope.activeOverrides.filter(V=>V.status==="active"),B=n.scope.allowedZoneIds?.length?`授权 ${n.scope.allowedFloorIds.length} 个楼层 ｜ ${n.scope.allowedZoneIds.length} 个指定功能区`:`授权 ${n.scope.allowedProjectIds.length} 个项目 ｜ ${n.scope.allowedBuildingIds.length} 栋楼宇 ｜ ${n.scope.allowedFloorIds.length} 个楼层`;return`
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">个人资料与联系方式</h2>
          <span class="pacom-badge pacom-badge--accent">${qe(n.roleLabel)}</span>
        </div>
        <form class="pacom-settings-card" data-role="profile-form">
          <div class="pacom-setting-row">
            <div class="pacom-setting-meta">
              <span class="pacom-setting-title">唯一身份与职务</span>
              <span class="pacom-setting-desc">账号编号：${qe(n.userId)}（独立实名账号，禁止共用）</span>
            </div>
            <div class="pacom-setting-control" style="flex-wrap:wrap;">
              <input class="pacom-input" style="width:140px;" name="displayName" value="${qe(F)}" aria-label="显示姓名" required />
              <input class="pacom-input" style="width:170px;" name="jobTitle" value="${qe(j)}" aria-label="岗位职务" />
            </div>
          </div>
          <div class="pacom-setting-row">
            <div class="pacom-setting-meta">
              <span class="pacom-setting-title">告警接收手机号</span>
              <span class="pacom-setting-desc">用于接收重要告警短信与审批通知</span>
            </div>
            <div class="pacom-setting-control">
              <input class="pacom-input" style="width:170px;" name="phone" value="${qe(ie)}" placeholder="138-xxxx-xxxx" aria-label="手机号" />
              <button type="submit" class="pacom-btn pacom-btn--primary">保存资料</button>
            </div>
          </div>
        </form>
      </section>

      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">当前权限与空间范围</h2>
          <span class="pacom-row-sub">${qe(B)}</span>
        </div>
        <div class="pacom-settings-card">
          <div class="pacom-setting-row">
            <div class="pacom-setting-meta">
              <span class="pacom-setting-title">角色职责</span>
              <span class="pacom-setting-desc">${qe(uo[n.role])}</span>
            </div>
            <span class="pacom-badge pacom-badge--online">${qe(n.roleLabel)}</span>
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
          ${C.length>0?C.map(V=>`
                    <div class="pacom-setting-row">
                      <div class="pacom-setting-meta">
                        <span class="pacom-setting-title">生效中的限时提权：${qe(Ja(V.module))}（${V.durationHours}h）</span>
                        <span class="pacom-setting-desc">审批人：${qe(V.approvedBy)} ｜ 到期时间：${qe(An(V.expiresAt))} ｜ 事由：${qe(V.reason)}</span>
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
    `}function je(){const C=L.trim().toLowerCase(),B=b.filter(V=>I!=="all"&&V.role!==I?!1:C?`${V.displayName} ${V.email} ${V.roleLabel} ${V.scopeSummary}`.toLowerCase().includes(C):!0);return`
      <div class="pacom-log-toolbar">
        <div class="pacom-log-filters">
          <input class="pacom-input" name="memberSearch" style="width:240px;" data-member-search placeholder="搜索成员姓名或授权范围…" value="${qe(L)}" aria-label="搜索机构成员" />
          <select class="pacom-select" name="memberRoleFilter" data-role-filter aria-label="按角色筛选">
            <option value="all" ${I==="all"?"selected":""}>全部角色（${b.length}）</option>
            ${Fn.map(V=>`<option value="${V}" ${I===V?"selected":""}>${qe(Xa[V])}</option>`).join("")}
          </select>
        </div>
        <span class="pacom-row-sub">显示 ${B.length} / ${b.length} 人</span>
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
              ${B.length===0?'<tr><td colspan="4"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>无匹配成员</strong><span>可调整搜索关键词或角色筛选。</span></div></td></tr>':B.map(V=>`
                        <tr>
                          <td>
                            <div style="display:flex; align-items:center; gap:10px;">
                              <span class="pacom-pop-avatar">${qe(V.displayName.slice(0,1))}</span>
                              <div>
                                <div style="font-weight:450;">${qe(V.displayName)}</div>
                                ${u?`<div class="pacom-row-sub">${qe(V.email)}</div>`:""}
                              </div>
                            </div>
                          </td>
                          <td><span class="pacom-badge ${V.role==="org_admin"||V.role==="project_admin"?"pacom-badge--accent":"pacom-badge--neutral"}">${qe(V.roleLabel)}</span></td>
                          <td><span class="pacom-row-sub">${qe(V.scopeSummary)}</span></td>
                          <td>
                            <span class="pacom-badge ${V.status==="active"?"pacom-badge--online":"pacom-badge--neutral"}">
                              ${V.status==="active"?"正常":V.status==="invited"?"邀请中":"已停用"}
                            </span>
                          </td>
                        </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `}function z(){return`
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">四级标准角色说明</h2>
          <span class="pacom-row-sub">IEC 62443-3-3 SR 2.1 RE 2 ｜ 最小权限与职责分离</span>
        </div>
        <div class="pacom-settings-card">
          ${Fn.map(C=>{const B=b.filter(V=>V.role===C).length;return`
              <div class="pacom-setting-row">
                <div class="pacom-setting-meta">
                  <span class="pacom-setting-title">${qe(Xa[C])}</span>
                  <span class="pacom-setting-desc">${qe(uo[C])}</span>
                </div>
                <span class="pacom-badge pacom-badge--neutral">${B} 人</span>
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
                ${fs.map(C=>`
                  <tr>
                    <td><strong style="font-weight:450;">${qe(C.module)}</strong></td>
                    <td><span class="pacom-badge pacom-badge--${C.org_admin.tone}">${qe(C.org_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${C.project_admin.tone}">${qe(C.project_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${C.operator.tone}">${qe(C.operator.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${C.space_user.tone}">${qe(C.space_user.text)}</span></td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `}function Q(){return`
      <div class="pacom-kpi-strip pacom-kpi-strip--3" role="region" aria-label="限时提权统计">
        <div class="pacom-kpi-cell">
          <span class="pacom-kpi-label">当前生效提权</span>
          <div class="pacom-kpi-value">${$.filter(B=>B.status==="active").length}<span class="pacom-kpi-unit">条</span></div>
          <span class="pacom-kpi-delta">到期自动收回，无需人工盯守</span>
        </div>
        <div class="pacom-kpi-cell">
          <span class="pacom-kpi-label">可选有效期窗口</span>
          <div class="pacom-kpi-value">2 / 8 / 24<span class="pacom-kpi-unit">小时</span></div>
          <span class="pacom-kpi-delta">严格遵循 IEC 62443-3-3 SR 2.1 RE 3</span>
        </div>
        <div class="pacom-kpi-cell">
          <span class="pacom-kpi-label">累计审批记录</span>
          <div class="pacom-kpi-value">${$.length}<span class="pacom-kpi-unit">条</span></div>
          <span class="pacom-kpi-delta">每条审批与收回同步写入审计日志</span>
        </div>
      </div>

      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">限时提权审批记录</h2>
          <span class="pacom-row-sub">${d?"可为运营人员开启「系统部署」或「运行设置」限时修改权":"展示管理员为你授予的临时提权记录"}</span>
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
                  ${d?'<th style="text-align:right;">操作</th>':""}
                </tr>
              </thead>
              <tbody>
                ${$.length===0?`<tr><td colspan="${d?6:5}"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>暂无限时提权记录</strong><span>${d?"点击右上角「+ 授予限时提权」为运营人员按需开启限时修改权。":"当前无需临时提权，「运行设置」与「系统部署」保持默认只读。"}</span></div></td></tr>`:$.map(B=>`
                          <tr>
                            <td><strong style="font-weight:450;">${qe(B.targetUserName)}</strong></td>
                            <td><span class="pacom-badge pacom-badge--accent">${qe(Ja(B.module))}</span></td>
                            <td>
                              <div>${B.durationHours} 小时</div>
                              <div class="pacom-row-sub">至 ${qe(An(B.expiresAt))}</div>
                            </td>
                            <td>
                              <div>${qe(B.approvedBy)}</div>
                              <div class="pacom-row-sub">${qe(B.reason)}</div>
                            </td>
                            <td>
                              <span class="pacom-badge ${B.status==="active"?"pacom-badge--online":B.status==="revoked"?"pacom-badge--warning":"pacom-badge--neutral"}">
                                ${B.status==="active"?"生效中":B.status==="revoked"?"已收回":"已到期"}
                              </span>
                            </td>
                            ${d?`<td style="text-align:right;">
                                    ${B.status==="active"?`<button type="button" class="pacom-btn pacom-btn--danger pacom-btn--sm" data-revoke-override="${qe(B.id)}">提前收回</button>`:`<span class="pacom-row-sub">${B.revokedBy?`${qe(B.revokedBy)} 收回`:"已结束"}</span>`}
                                  </td>`:""}
                          </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `}function fe(){const C=y.filter(B=>{if(h==="success"&&B.result!=="success"||h==="denied"&&B.result==="success")return!1;if(c!=="all"){const V=`${B.action} ${B.target}`.toLowerCase();if(c==="control"&&!V.includes("control")&&!V.includes("scene")||c==="alarm"&&!V.includes("alarm")&&!V.includes("work")||c==="deploy"&&!V.includes("deploy")&&!V.includes("plan")&&!V.includes("hardware")&&!V.includes("project")&&!V.includes("building")&&!V.includes("floor")&&!V.includes("zone")||c==="settings"&&!V.includes("settings")||c==="override"&&!V.includes("override"))return!1}return!0});return`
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
            <button type="button" class="pacom-tab" role="tab" aria-selected="${h==="all"}" data-audit-filter="all">全部（${y.length}）</button>
            <button type="button" class="pacom-tab" role="tab" aria-selected="${h==="success"}" data-audit-filter="success">成功</button>
            <button type="button" class="pacom-tab" role="tab" aria-selected="${h==="denied"}" data-audit-filter="denied">已拦截</button>
          </div>
        </div>
        <span class="pacom-row-sub">共 ${C.length} 条只读记录</span>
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
              ${C.length===0?'<tr><td colspan="5"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>无匹配审计记录</strong><span>可放宽筛选条件查看全部日志。</span></div></td></tr>':C.map(B=>`
                        <tr>
                          <td>
                            <div style="font-weight:450;">${qe(B.action)}</div>
                            ${B.detail?`<div class="pacom-row-sub">${qe(B.detail)}</div>`:""}
                          </td>
                          <td><code style="font-size:12px;">${qe(B.target)}</code></td>
                          <td>
                            <div>${qe(B.actor)}</div>
                            <div class="pacom-row-sub">${qe(Xa[B.role]??B.role)}</div>
                          </td>
                          <td><span class="pacom-row-sub">${qe(An(B.at))}</span></td>
                          <td style="text-align:right;">
                            <span class="pacom-badge ${B.result==="success"?"pacom-badge--online":"pacom-badge--critical"}">
                              ${B.result==="success"?"成功":"已拦截"}
                            </span>
                          </td>
                        </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `}function P(){const C=[];if(U&&u){const B=n.role==="org_admin"?Fn:["project_admin","operator","space_user"];C.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="邀请成员">
          <form class="dep-modal-card" data-role="invite-form" style="width:min(460px, 92vw);">
            <div class="dep-modal-head">
              <strong style="font-size:15px; font-weight:500;">邀请新成员</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${X("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              <label class="dep-field">
                <span class="dep-field-label">成员电子邮箱（唯一登录账号）</span>
                <input class="pacom-input" name="email" type="email" placeholder="colleague@gzlab.ac.cn" required />
              </label>
              <label class="dep-field">
                <span class="dep-field-label">分配角色</span>
                <select class="pacom-select" name="role">
                  ${B.map(V=>`<option value="${V}">${qe(Xa[V])}</option>`).join("")}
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
        </div>`)}if(W&&d){const B=b.filter(V=>V.role==="operator");C.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="授予限时提权">
          <form class="dep-modal-card" data-role="grant-override-form" style="width:min(480px, 92vw);">
            <div class="dep-modal-head">
              <strong style="font-size:15px; font-weight:500;">授予运营人员限时提权（SR 2.1 RE 3）</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${X("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              <label class="dep-field">
                <span class="dep-field-label">目标运营人员</span>
                <select class="pacom-select" name="targetUserId" required>
                  ${B.length===0?'<option value="">暂无运营人员</option>':B.map(V=>`<option value="${qe(V.userId)}">${qe(V.displayName)}（${qe(V.email)}）</option>`).join("")}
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
              <span class="pacom-row-sub">审批人：${qe(n.displayName)}</span>
              <div style="display:flex; gap:8px;">
                <button type="button" class="pacom-btn pacom-btn--sm" data-close-modals="1">取消</button>
                <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${B.length===0?"disabled":""}>确认授权</button>
              </div>
            </div>
          </form>
        </div>`)}return C.join("")}function G(){const C=re[f],B=ae();e.innerHTML=`
      <div class="pacom-shell">
        <header class="pacom-header">
          <div class="pacom-header-top">
            <div class="pacom-title-group">
              <h1 class="pacom-title">机构与账户</h1>
            </div>
            <div class="pacom-header-meta">
              <span class="pacom-badge pacom-badge--neutral">${qe(n.roleLabel)}</span>
            </div>
          </div>
        </header>

        <div class="pacom-unified-sheet">
          ${Z()}
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head ${B?"pacom-unified-head--split":""}">
                <div class="pacom-unified-head-copy">
                  <h2 class="pacom-unified-title">${C.label}</h2>
                  <p class="pacom-unified-subtitle">${C.subtitle}</p>
                </div>
                ${B?`<div class="pacom-unified-head-actions">${B}</div>`:""}
              </div>
              ${ce?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${qe(ce)}</span></div>`:""}
              ${xe?`<div class="pacom-alert-banner">${qe(xe)}</div>`:""}
              ${f==="profile"?Me():f==="members"?je():f==="roles"?z():f==="overrides"?Q():fe()}
            </div>
          </div>
        </div>
      </div>
      ${P()}
    `,w()}function w(){e.querySelectorAll("[data-anav]").forEach(B=>{B.addEventListener("click",()=>{f=B.dataset.anav??"profile",ce="",xe="",G()})}),e.querySelector('[data-role="profile-form"]')?.addEventListener("submit",B=>{B.preventDefault();const V=new FormData(B.currentTarget);F=String(V.get("displayName")??"").trim()||n.displayName,j=String(V.get("jobTitle")??"").trim()||j,ie=String(V.get("phone")??"").trim()||ie,ce=`已保存个人资料：${F}（${j}）｜ ${ie}`,G()}),e.querySelector('[data-role="logout-btn"]')?.addEventListener("click",async()=>{await t.logout(),window.location.hash="#login",l()}),e.querySelector("[data-open-invite]")?.addEventListener("click",()=>{U=!0,W=!1,G()}),e.querySelector("[data-open-grant]")?.addEventListener("click",()=>{W=!0,U=!1,G()}),e.querySelectorAll("[data-close-modals]").forEach(B=>{B.addEventListener("click",()=>{U=!1,W=!1,G()})}),e.querySelectorAll("[data-modal-scrim]").forEach(B=>{B.addEventListener("click",V=>{V.target===B&&(U=!1,W=!1,G())})}),e.querySelector("[data-member-search]")?.addEventListener("input",B=>{const V=B.currentTarget,$e=V.selectionStart??V.value.length;L=V.value,G();const x=e.querySelector("[data-member-search]");x&&(x.focus(),x.setSelectionRange($e,$e))}),e.querySelector("[data-role-filter]")?.addEventListener("change",B=>{I=B.currentTarget.value,G()}),e.querySelector('[data-role="invite-form"]')?.addEventListener("submit",async B=>{B.preventDefault(),xe="";const V=new FormData(B.currentTarget);try{const $e=await t.inviteOrgMember(String(V.get("email")??""),String(V.get("role")));U=!1,ce=`已向 ${$e.email} 发送「${$e.roleLabel}」邀请。`,await le()}catch($e){xe=$e instanceof Error?$e.message:String($e),G()}}),e.querySelector('[data-role="grant-override-form"]')?.addEventListener("submit",async B=>{B.preventDefault(),xe="";const V=new FormData(B.currentTarget);try{const $e=await t.grantOverride({targetUserId:String(V.get("targetUserId")??""),module:String(V.get("module")??"deployment"),durationHours:Number(V.get("durationHours")??8),reason:String(V.get("reason")??"")});W=!1,ce=`已为「${$e.targetUserName}」开启「${Ja($e.module)}」${$e.durationHours} 小时限时修改权，到期自动收回。`,await le()}catch($e){xe=$e instanceof Error?$e.message:String($e),G()}}),e.querySelectorAll("[data-revoke-override]").forEach(B=>{B.addEventListener("click",async()=>{const V=B.dataset.revokeOverride;if(V){xe="";try{const $e=await t.revokeOverride(V);ce=`已提前收回「${$e.targetUserName}」的「${Ja($e.module)}」限时修改权。`,await le()}catch($e){xe=$e instanceof Error?$e.message:String($e),G()}}})}),e.querySelectorAll("[data-audit-filter]").forEach(B=>{B.addEventListener("click",()=>{h=B.dataset.auditFilter??"all",G()})}),e.querySelector("[data-audit-cat]")?.addEventListener("change",B=>{c=B.currentTarget.value??"all",G()})}G()}function a(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}const Wt={open:"待分派",assigned:"已指派",in_progress:"处理中",resolved:"已解决",closed:"已关闭"},ys={critical:{label:"严重",cls:"pacom-badge--critical"},major:{label:"重要",cls:"pacom-badge--warning"},minor:{label:"一般",cls:"pacom-badge--accent"},info:{label:"提示",cls:"pacom-badge--neutral"}},$s={"zone-e7f-lab-east":"东侧实验区","zone-e7f-office-west":"西侧办公区","zone-e7f-meeting-702":"702 会议室","zone-e7f-corridor":"核心走廊与弱电井"};function ws(e){const t=`${e.title} ${e.message}`.toLowerCase();return t.includes("离线")||t.includes("modbus")||t.includes("心跳")?"建议先运行下方「单机自检（FTT）」或在「系统部署 → 网关与数据健康」核查 RS485/Modbus 链路状态，排除通信中断后再派单现场排查。":t.includes("co₂")||t.includes("co2")||t.includes("新风")?"建议在「首页」提高该区域新风/空调风速，或前往「场景」检查 CO₂ 联动阈值。":"建议先点击右侧「定位到首页」或「查看时序对比」核查实时工况，确认后可标记已处置或一键转工单。"}function xs(e){return e.severity==="critical"?{duration:"9.2h",trend:"↑ 24%",worsening:!0}:e.severity==="major"?{duration:"6.5h",trend:"↑ 18%",worsening:!0}:{duration:"2.1h",trend:"↓ 8%",worsening:!1}}function Cn(e){const t=`${e.title} ${e.message}`.toLowerCase();return t.includes("离线")||t.includes("vav")||e.severity==="critical"?{costYuan:840,costLabel:"¥ 840/月",comfortLabel:"舒适度 -4%"}:t.includes("co₂")||t.includes("co2")||e.severity==="major"?{costYuan:580,costLabel:"¥ 580/月",comfortLabel:"空气质量关注"}:{costYuan:210,costLabel:"¥ 210/月",comfortLabel:"能效轻度偏离"}}async function Ss(e,t,n){const o=new URLSearchParams(window.location.hash.split("?")[1]??""),l=o.get("alarm"),u=o.get("wo"),d=n.scope.canManageAlarms;let v=await t.getSpatialTree(),r=ba(),m=!1,f="",b=[],$=[],y=[],L=u?"workorders":"alarms",I="all",h="all",c="all",U="impact",W=!1,F="",j=l,ie=u,ce=null,xe=null,re="resolved";const le=new Set,Z=new Map,ae=new Map,Me=new Map,je=new Map;let z="",Q="";function fe(B){const V=je.get(B.id);if(V)return V;const $e=B.id.match(/(\d+)$/),x=`WO-2026-${$e?$e[1]:B.id.replace(/[^a-zA-Z0-9]/g,"").slice(-3).toUpperCase()}`,Y={estCost:"¥ 450",actualCost:B.status==="closed"?"¥ 380":"--",cmmsNo:x,assigneeGroup:"暖通运维组",tasks:[{id:`${B.id}-t1`,label:"核查设备供电与现场指示灯状态",done:B.status!=="open"},{id:`${B.id}-t2`,label:"实测送风/回风温度并确认执行器动作",done:B.status==="resolved"||B.status==="closed",reading:"23.6",unit:"°C"}],history:[{at:B.createdAt?B.createdAt.slice(5,16).replace("T"," "):"刚刚",text:`创建工单并同步至 CMMS（${x}）`}]};return je.set(B.id,Y),Y}async function P(){[b,$,y]=await Promise.all([t.listAlarms(Te.floorId),t.listWorkOrders(Te.floorId),t.getFloorDevices(Te.floorId).catch(()=>[])]),$.forEach(B=>fe(B)),C()}function G(B){if(!B)return{name:"楼层通用",zone:"E7F",dev:null};const V=y.find($e=>$e.id===B)??null;return V?{name:V.name,zone:(V.logicalZoneId?$s[V.logicalZoneId]:void 0)??"E7F",dev:V}:{name:B,zone:"E7F",dev:null}}function w(B){const V=G(B.deviceId).dev;V&&V.connectivity==="offline"?Me.set(B.id,{verdict:"fail",summary:`前置检查未通过（FAIL）：「${V.name}」通信离线，未向现场 BMS 下发任何覆盖指令。`,steps:["1. 前置检查（Pre-check）：通信心跳检测失败，已安全中止","2. 下发序列（Sequence）：已跳过（保护现场工况）","3. 诊断建议：优先检查 E7F 主控网关端口 502 与 RS485 链路"]}):Me.set(B.id,{verdict:"pass",summary:`自检通过（PASS）：「${V?.name??B.deviceId}」前置门控通过 → 指令下发与回读一致 → 已自动安全复位。`,steps:["1. 前置检查（Pre-check）：设备在线且处于运行工况（通过）","2. 下发序列（Sequence）：试探指令回读响应 18 ms（通过）","3. 自动复位（Restore）：已恢复原自动策略设定值（通过）"]}),j=B.id,C()}function C(){const B=b.filter(A=>A.status==="active"&&!Z.has(A.id)),V=$.filter(A=>!fe(A).cancelled&&(A.status==="open"||A.status==="assigned"||A.status==="in_progress")),$e=b.filter(A=>A.status!=="active").length+ae.size,x=0,Y=Z.size,N=F.trim().toLowerCase(),Ie=b.filter(A=>{const E=Z.has(A.id);if(I==="snoozed"){if(!E)return!1}else if(I==="active"){if(A.status!=="active"||E)return!1}else if(I==="acknowledged"){if(A.status!=="acknowledged")return!1}else if(E)return!1;if(c!=="all"&&A.severity!==c)return!1;if(!N)return!0;const K=G(A.deviceId);return`${A.title} ${A.message} ${K.name} ${K.zone} ${A.deviceId}`.toLowerCase().includes(N)}),Ve=new Map;for(const A of Ie){const E=`${A.title} ${A.message}`.toLowerCase(),K=E.includes("离线")||E.includes("modbus")||E.includes("通信"),S=W?K?"root-gateway-modbus":A.deviceId:A.id,oe=K?"根因：E7F 主控网关通信链路":`根因：${G(A.deviceId).name}`,De=Ve.get(S)??{rootLabel:oe,items:[]};De.items.push(A),Ve.set(S,De)}const O=Array.from(Ve.values());U==="impact"&&O.sort((A,E)=>Cn(E.items[0]).costYuan-Cn(A.items[0]).costYuan);const be=$.filter(A=>{const E=fe(A);if(h==="cancelled"){if(!E.cancelled)return!1}else if(E.cancelled||h==="open"&&(A.status==="resolved"||A.status==="closed")||h==="resolved"&&A.status!=="resolved"||h==="closed"&&A.status!=="closed")return!1;if(!N)return!0;const K=G(A.deviceId);return`${A.title} ${A.description} ${A.id} ${E.cmmsNo} ${K.name}`.toLowerCase().includes(N)});e.innerHTML=`
      <div class="pacom-shell">
        <header class="pacom-header">
          <div class="pacom-header-top">
            <div class="pacom-title-group">
              <h1 class="pacom-title">告警工单</h1>
              ${Yt({tree:v,session:n,scope:r,alarmFloorIds:B.map(A=>A.floorId),isOpen:m,searchKeyword:f})}
            </div>

            <div class="pacom-header-meta">
              ${L==="alarms"?`
                  <label style="display:inline-flex; align-items:center; gap:8px; font-size:13px; color:var(--pacom-text-body); cursor:pointer;">
                    <span>根因归并</span>
                    <button type="button" class="pacom-switch" role="switch" aria-checked="${W}" data-toggle-group="1" aria-label="按拓扑根因归并">
                      <span class="pacom-switch-thumb"></span>
                    </button>
                  </label>`:""}
              <span class="pacom-badge ${n.scope.canManageAlarms?"pacom-badge--online":"pacom-badge--warning"}">
                ${n.scope.canManageAlarms?"可处置与转单":"只读权限"}
              </span>
              <button class="pacom-icon-btn" data-refresh-alarms="1" title="刷新告警与工单" aria-label="刷新告警与工单">${X("refresh-cw",14)}</button>
            </div>
          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="告警工单视图">
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${L==="alarms"}" data-main-tab="alarms">实时告警（${b.length-Y}）</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${L==="workorders"}" data-main-tab="workorders">运维工单（${$.length}）</button>
          </nav>
        </header>

        <div class="pacom-content-page" style="padding:6px 4px 24px;">
          <div class="pacom-kpi-strip" role="region" aria-label="告警闭环状态筛选">
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="active"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${L==="alarms"&&I==="active"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">待处理告警</span>
              <div class="pacom-kpi-value">${B.length}<span class="pacom-kpi-unit">条 ｜ 预估 ¥1,420/月</span></div>
              <span class="pacom-kpi-delta">点击筛选待处理告警</span>
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="workorders"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${L==="workorders"&&h==="open"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">处理中工单</span>
              <div class="pacom-kpi-value">${V.length}<span class="pacom-kpi-unit">单</span></div>
              <span class="pacom-kpi-delta">已同步 CMMS 跟踪闭环</span>
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="acknowledged"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${L==="alarms"&&I==="acknowledged"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">已闭环生效</span>
              <div class="pacom-kpi-value">${$e}<span class="pacom-kpi-unit">项</span></div>
              <span class="pacom-kpi-delta">关单后持续 24h 无复发</span>
            </button>
            <div class="pacom-kpi-cell">
              <span class="pacom-kpi-label">关单复发待查</span>
              <div class="pacom-kpi-value" style="color:var(--pacom-status-online);">${x}<span class="pacom-kpi-unit">项</span></div>
              <span class="pacom-kpi-delta">24h 复发自动回标待查</span>
            </div>
          </div>

          ${z?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${a(z)}</span></div>`:""}
          ${Q?`<div class="pacom-alert-banner">${a(Q)}</div>`:""}

          ${L==="alarms"?`
              <section class="pacom-table-card">
                <div class="pacom-table-toolbar">
                  <div class="pacom-table-toolbar-group" style="flex:1; min-width:240px;">
                    <input class="pacom-input" name="alarmSearch" style="max-width:240px;" data-alarm-search placeholder="搜索告警、设备或功能区…" value="${a(F)}" aria-label="搜索告警" />
                    <select class="pacom-select" name="severityFilter" data-severity-filter aria-label="按告警级别筛选">
                      <option value="all" ${c==="all"?"selected":""}>全部级别</option>
                      <option value="critical" ${c==="critical"?"selected":""}>严重</option>
                      <option value="major" ${c==="major"?"selected":""}>重要</option>
                      <option value="minor" ${c==="minor"?"selected":""}>一般</option>
                    </select>
                    <select class="pacom-select" name="alarmSort" data-alarm-sort aria-label="告警排序方式">
                      <option value="impact" ${U==="impact"?"selected":""}>按影响优先</option>
                      <option value="time" ${U==="time"?"selected":""}>按触发时间</option>
                    </select>
                    <div class="pacom-tabs" role="group" aria-label="按状态筛选">
                      <button class="pacom-tab" aria-selected="${I==="all"}" data-status-pill="all">全部</button>
                      <button class="pacom-tab" aria-selected="${I==="active"}" data-status-pill="active">待处理</button>
                      <button class="pacom-tab" aria-selected="${I==="acknowledged"}" data-status-pill="acknowledged">已确认</button>
                      <button class="pacom-tab" aria-selected="${I==="snoozed"}" data-status-pill="snoozed">已忽略（${Y}）</button>
                    </div>
                  </div>
                  <div class="pacom-table-toolbar-group">
                    ${le.size>0&&n.scope.canManageAlarms?`<button type="button" class="pacom-btn pacom-btn--primary" data-batch-ack="1">批量确认（${le.size}）</button>`:""}
                    <span class="pacom-row-sub">共 ${O.length} 项</span>
                  </div>
                </div>
                ${O.length===0?'<div class="pacom-empty-state"><strong>当前条件下无告警</strong><span>楼层运行平稳，可切换筛选条件查看全部记录。</span></div>':`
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
                          ${O.map(A=>{const E=A.items[0],K=ys[E.severity]??{label:E.severity,cls:"pacom-badge--neutral"},S=G(E.deviceId),oe=xs(E),De=Cn(E),ze=j===E.id,de=Z.get(E.id),Ze=!!de,tt=le.has(E.id),ut=Me.get(E.id);return`
                                <tr>
                                  <td>
                                    <input type="checkbox" name="alarmCheck-${a(E.id)}" data-check-alarm="${a(E.id)}" ${tt?"checked":""} ${!d||E.status!=="active"||Ze?"disabled":""} aria-label="选择 ${a(E.title)}" />
                                  </td>
                                  <td><span class="pacom-badge ${K.cls}">${a(K.label)}</span></td>
                                  <td>
                                    <div style="font-weight:500; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                      <span>${a(E.title)}</span>
                                      ${W?`<span class="pacom-badge pacom-badge--accent">${a(A.rootLabel)}${A.items.length>1?` ｜ 影响 ${A.items.length} 项`:""}</span>`:""}
                                      ${ut?`<span class="pacom-badge ${ut.verdict==="pass"?"pacom-badge--online":"pacom-badge--critical"}">自检 ${a(ut.verdict.toUpperCase())}</span>`:""}
                                    </div>
                                    <div class="pacom-row-sub">${a(E.message)}</div>
                                  </td>
                                  <td>
                                    <div style="font-weight:500;">${a(S.name)}</div>
                                    <div class="pacom-row-sub">${a(S.zone)}</div>
                                  </td>
                                  <td>
                                    <div style="font-weight:500; color:var(--pacom-status-warning);">${a(De.costLabel)}</div>
                                    <div class="pacom-row-sub">${a(De.comfortLabel)}</div>
                                  </td>
                                  <td>
                                    <div style="font-weight:500;">${a(oe.duration)}</div>
                                    <div class="pacom-row-sub" style="color:${oe.worsening?"var(--pacom-status-warning)":"var(--pacom-status-online)"};">${a(oe.trend)}</div>
                                  </td>
                                  <td>
                                    <span class="pacom-badge ${Ze?"pacom-badge--neutral":E.status==="active"?"pacom-badge--warning":"pacom-badge--online"}">
                                      ${Ze?`忽略 ${a(de?.duration)}`:E.status==="active"?"待处理":"已确认"}
                                    </span>
                                  </td>
                                  <td>
                                    <div style="display:flex; justify-content:flex-end; gap:6px; align-items:center;">
                                      ${Ze?`<button class="pacom-btn" data-unsnooze="${a(E.id)}" ${d?"":"disabled"}>恢复监控</button>`:`
                                            ${E.status==="active"?`<button class="pacom-btn" data-mark-actioned="${a(E.id)}" ${d?"":"disabled"}>标记已处置</button>`:""}
                                            ${E.workOrderId?'<span class="pacom-badge pacom-badge--accent">已转单</span>':`<button class="pacom-btn pacom-btn--primary" data-to-wo="${a(E.id)}" ${d?"":"disabled"}>转工单</button>`}
                                          `}
                                      <button class="pacom-btn pacom-btn--ghost" data-expand-alarm="${a(E.id)}">${ze?"收起":"诊断"}</button>
                                    </div>
                                  </td>
                                </tr>
                                ${ze?`
                                    <tr class="pacom-table-detail-row">
                                      <td colspan="8">
                                        <div class="pacom-wo-workbench" style="gap:14px;">
                                          <div style="display:flex; flex-direction:column; gap:10px;">
                                            <div style="font-size:13px; color:var(--pacom-text-body);">
                                              <strong style="font-weight:500; color:var(--pacom-text-primary);">诊断建议：</strong>${a(ws(E))}
                                            </div>
                                            ${de?`<div class="pacom-info-banner">忽略周期：${a(de.duration)} ｜ 原因备注：${a(de.reason)}</div>`:""}
                                            ${ut?`
                                                <div class="pacom-banner ${ut.verdict==="pass"?"pacom-banner--ok":"pacom-banner--critical"}" style="flex-direction:column; align-items:flex-start; gap:6px;">
                                                  <span class="pacom-banner-title">${a(ut.summary)}</span>
                                                  <div style="display:flex; flex-direction:column; gap:2px; font-size:12px; color:var(--pacom-text-body);">
                                                    ${ut.steps.map(Lt=>`<span>${a(Lt)}</span>`).join("")}
                                                  </div>
                                                </div>`:""}
                                            <div class="pacom-row-sub">告警编号 <code>${a(E.id)}</code> ｜ 设备编号 <code>${a(E.deviceId)}</code> ｜ 关联工单 ${a(E.workOrderId??"无")}</div>
                                          </div>
                                          <div style="display:flex; flex-direction:column; gap:8px; padding:12px 14px; border-radius:12px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-xs);">
                                            <strong style="font-size:12px; font-weight:500; color:var(--pacom-text-secondary);">快速验真与处置</strong>
                                            <div style="display:flex; gap:6px; flex-wrap:wrap;">
                                              <button class="pacom-btn pacom-btn--primary" data-run-ftt="${a(E.id)}">单机自检（FTT）</button>
                                              ${!Ze&&E.status==="active"?`<button class="pacom-btn" data-open-snooze="${a(E.id)}" ${d?"":"disabled"}>限时忽略</button>`:""}
                                              <button class="pacom-btn" data-go-ts="${a(E.deviceId)}">时序对比 →</button>
                                              <button class="pacom-btn" data-locate-home="${a(E.deviceId)}">定位设备 →</button>
                                            </div>
                                            ${ce===E.id?`
                                                <form data-snooze-form="${a(E.id)}" style="display:flex; flex-direction:column; gap:6px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle);">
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
                                                    <button class="pacom-btn pacom-btn--primary" type="submit" style="height:28px;" ${d?"":"disabled"}>确认忽略</button>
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
              ${(()=>{const A=ie?$.find(E=>E.id===ie)??null:null;if(A){const E=G(A.deviceId),K=fe(A),S=!!(!d||K.cancelled||A.status==="closed");return`
                  <section class="pacom-section" data-role="wo-workbench">
                    <div class="pacom-section-head">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <button type="button" class="pacom-btn" data-expand-wo="${a(A.id)}">← 返回运维工单列表</button>
                        <h2 class="pacom-section-title">${a(A.title)}</h2>
                        <span class="pacom-badge pacom-badge--accent">${a(K.cmmsNo)}</span>
                        ${K.cancelled?'<span class="pacom-badge pacom-badge--neutral">已取消</span>':""}
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <select class="pacom-select" name="woStatus-${a(A.id)}" data-wo-status="${a(A.id)}" aria-label="更新工单状态" ${S?"disabled":""}>
                          ${["open","assigned","in_progress","resolved","closed"].map(oe=>`<option value="${oe}" ${A.status===oe?"selected":""}>${Wt[oe]}</option>`).join("")}
                          <option value="cancelled" ${K.cancelled?"selected":""}>已取消</option>
                        </select>
                      </div>
                    </div>
                    ${xe===A.id?`
                        <form data-close-wo-form="${a(A.id)}" class="pacom-card" style="gap:10px;">
                          <strong style="font-size:13px; font-weight:500;">流转至「${Wt[re]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
                          <div style="display:grid; grid-template-columns:1fr 1fr 140px; gap:8px;">
                            <input class="pacom-input" name="cause" placeholder="故障根因（如：Modbus 端子松动）" value="${a(K.cause??"")}" required />
                            <input class="pacom-input" name="solution" placeholder="处置方案（如：紧固端子并重启采集确认回读）" value="${a(K.solution??"")}" required />
                            <input class="pacom-input" name="actualCost" placeholder="实际费用（如 ¥380）" value="${a(K.actualCost==="--"?"":K.actualCost)}" />
                          </div>
                          <div style="display:flex; justify-content:flex-end; gap:8px;">
                            <button class="pacom-btn" type="button" data-cancel-close-wo="1">取消</button>
                            <button class="pacom-btn pacom-btn--primary" type="submit" ${d?"":"disabled"}>保存并更新状态</button>
                          </div>
                        </form>`:""}
                    <div class="pacom-wo-workbench">
                      <div style="display:flex; flex-direction:column; gap:14px;">
                        <div class="pacom-card" style="gap:10px;">
                          <strong style="font-size:14px; font-weight:500;">工单描述与现场检查任务清单</strong>
                          <div class="pacom-row-sub">${a(A.description)}</div>
                          <div style="display:flex; flex-direction:column; gap:6px;">
                            ${K.tasks.map(oe=>`
                                <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; font-size:13px; padding:8px 12px; border-radius:10px; background:var(--pacom-surface-primary);">
                                  <span style="display:inline-flex; align-items:center; gap:8px;">
                                    <input type="checkbox" name="woTask-${a(oe.id)}" data-wo-task="${a(A.id)}" data-task-id="${a(oe.id)}" ${oe.done?"checked":""} ${S?"disabled":""} />
                                    <span>${a(oe.label)}</span>
                                  </span>
                                  ${oe.unit?`<span class="pacom-row-sub">实测：${a(oe.reading??"--")} ${a(oe.unit)}</span>`:""}
                                </label>`).join("")}
                          </div>
                        </div>
                        <div class="pacom-card" style="gap:8px;">
                          <strong style="font-size:14px; font-weight:500;">全生命周期操作历史</strong>
                          <div style="display:flex; flex-direction:column; gap:6px; font-size:13px; color:var(--pacom-text-body);">
                            ${K.history.map(oe=>`<span>• <span class="pacom-row-sub">${a(oe.at)}</span> — ${a(oe.text)}</span>`).join("")}
                          </div>
                        </div>
                      </div>
                      <div class="pacom-card" style="gap:10px;">
                        <strong style="font-size:14px; font-weight:500;">工单摘要与费用核算</strong>
                        <div class="pacom-kv-grid">
                          <span class="pacom-kv-label">内部编号</span><span><code>${a(A.id)}</code></span>
                          <span class="pacom-kv-label">CMMS 同步</span><span><code>${a(K.cmmsNo)}</code> ｜ 已同步</span>
                          <span class="pacom-kv-label">关联设备</span><span>${a(E.name)}（${a(E.zone)}）</span>
                          <span class="pacom-kv-label">处理工作组</span><span>${a(K.assigneeGroup)}</span>
                          <span class="pacom-kv-label">费用核算</span><span>预估 ${a(K.estCost)} / 实际 ${a(K.actualCost)}</span>
                          <span class="pacom-kv-label">故障根因</span><span>${a(K.cause??"待完单填写")}</span>
                          <span class="pacom-kv-label">处置方案</span><span>${a(K.solution??"待完单填写")}</span>
                        </div>
                        <div style="display:flex; gap:8px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle);">
                          <button class="pacom-btn" data-go-ts="${a(A.deviceId??"")}">查看时序 →</button>
                          <button class="pacom-btn" data-locate-home="${a(A.deviceId??"")}">定位设备 →</button>
                        </div>
                      </div>
                    </div>
                  </section>`}return`
                <section class="pacom-table-card">
                  <div class="pacom-table-toolbar">
                    <div class="pacom-table-toolbar-group" style="flex:1; min-width:220px;">
                      <input class="pacom-input" name="woSearch" style="max-width:240px;" data-alarm-search placeholder="搜索工单标题、编号或设备…" value="${a(F)}" aria-label="搜索工单" />
                      <div class="pacom-tabs" role="group" aria-label="工单状态筛选">
                        <button class="pacom-tab" aria-selected="${h==="all"}" data-wo-pill="all">全部</button>
                        <button class="pacom-tab" aria-selected="${h==="open"}" data-wo-pill="open">进行中</button>
                        <button class="pacom-tab" aria-selected="${h==="resolved"}" data-wo-pill="resolved">已解决</button>
                        <button class="pacom-tab" aria-selected="${h==="closed"}" data-wo-pill="closed">已关闭</button>
                        <button class="pacom-tab" aria-selected="${h==="cancelled"}" data-wo-pill="cancelled">已取消</button>
                      </div>
                    </div>
                    <span class="pacom-row-sub">共 ${be.length} 条工单</span>
                  </div>
                  ${be.length===0?'<div class="pacom-empty-state"><strong>暂无符合条件的运维工单</strong><span>可在「实时告警」中一键将告警转为运维工单。</span></div>':`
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
                            ${be.map(E=>{const K=G(E.deviceId),S=fe(E),oe=!!(!d||S.cancelled||E.status==="closed");return`
                                  <tr>
                                    <td>
                                      <div style="font-weight:500; display:flex; align-items:center; gap:6px;">
                                        <span>${a(E.title)}</span>
                                        ${S.cancelled?'<span class="pacom-badge pacom-badge--neutral">已取消</span>':""}
                                      </div>
                                      <div class="pacom-row-sub">${a(E.description)} ｜ <code>${a(E.id)}</code></div>
                                    </td>
                                    <td>
                                      <div style="font-weight:500;">${a(K.name)}</div>
                                      <div class="pacom-row-sub">${a(K.zone)}</div>
                                    </td>
                                    <td>
                                      <div style="font-weight:500;"><code>${a(S.cmmsNo)}</code> <span class="pacom-badge pacom-badge--online">已同步</span></div>
                                      <div class="pacom-row-sub">${a(S.assigneeGroup)} ｜ 预估 ${a(S.estCost)}</div>
                                    </td>
                                    <td>
                                      <div style="display:flex; justify-content:flex-end; gap:6px; align-items:center;">
                                        <select class="pacom-select" name="woStatusList-${a(E.id)}" data-wo-status="${a(E.id)}" aria-label="更新工单状态" ${oe?"disabled":""}>
                                          ${["open","assigned","in_progress","resolved","closed"].map(De=>`<option value="${De}" ${E.status===De?"selected":""}>${Wt[De]}</option>`).join("")}
                                          <option value="cancelled" ${S.cancelled?"selected":""}>已取消</option>
                                        </select>
                                        <button class="pacom-btn" data-expand-wo="${a(E.id)}">进入详情 →</button>
                                      </div>
                                    </td>
                                  </tr>
                                  ${xe===E.id?`
                                      <tr class="pacom-table-detail-row">
                                        <td colspan="4">
                                          <form data-close-wo-form="${a(E.id)}" style="display:flex; flex-direction:column; gap:8px; padding:12px; border-radius:12px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-xs);">
                                            <strong style="font-size:13px; font-weight:500;">流转至「${Wt[re]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
                                            <div style="display:grid; grid-template-columns:1fr 1fr 140px; gap:8px;">
                                              <input class="pacom-input" name="cause" placeholder="故障根因（如：Modbus 端子松动）" value="${a(S.cause??"")}" required />
                                              <input class="pacom-input" name="solution" placeholder="处置方案（如：紧固端子并重启采集确认回读）" value="${a(S.solution??"")}" required />
                                              <input class="pacom-input" name="actualCost" placeholder="实际费用（如 ¥380）" value="${a(S.actualCost==="--"?"":S.actualCost)}" />
                                            </div>
                                            <div style="display:flex; justify-content:flex-end; gap:8px;">
                                              <button class="pacom-btn" type="button" data-cancel-close-wo="1">取消</button>
                                              <button class="pacom-btn pacom-btn--primary" type="submit" ${d?"":"disabled"}>保存并更新状态</button>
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
    `,fa(e,{onToggle:()=>{m=!m,C(),m&&e.querySelector("[data-global-space-search]")?.focus()},onSearch:A=>{f=A,C();const E=e.querySelector("[data-global-space-search]");E&&(E.focus(),E.setSelectionRange(A.length,A.length))},onPick:A=>{r=A,m=!1,C()}}),e.querySelectorAll("[data-main-tab]").forEach(A=>{A.addEventListener("click",()=>{L=A.dataset.mainTab??"alarms",z="",C()})}),e.querySelectorAll("[data-kpi-filter]").forEach(A=>{A.addEventListener("click",()=>{const E=A.dataset.kpiFilter;z="",E==="workorders"?(L="workorders",h=h==="open"?"all":"open"):(E==="active"||E==="acknowledged")&&(L="alarms",I=I===E?"all":E),C()})}),e.querySelectorAll("[data-status-pill]").forEach(A=>{A.addEventListener("click",()=>{I=A.dataset.statusPill??"all",C()})}),e.querySelectorAll("[data-wo-pill]").forEach(A=>{A.addEventListener("click",()=>{h=A.dataset.woPill??"all",C()})}),e.querySelector("[data-refresh-alarms]")?.addEventListener("click",()=>{z="",P()}),e.querySelector("[data-toggle-group]")?.addEventListener("click",()=>{W=!W,C()}),e.querySelector("[data-severity-filter]")?.addEventListener("change",A=>{c=A.currentTarget.value,C()}),e.querySelector("[data-alarm-sort]")?.addEventListener("change",A=>{U=A.currentTarget.value??"impact",C()}),e.querySelector("[data-alarm-search]")?.addEventListener("input",A=>{const E=A.currentTarget,K=E.selectionStart??E.value.length;F=E.value,C();const S=e.querySelector("[data-alarm-search]");S&&(S.focus(),S.setSelectionRange(K,K))}),e.querySelectorAll("[data-check-alarm]").forEach(A=>{A.addEventListener("change",()=>{if(!d)return;const E=A.dataset.checkAlarm;E&&(A.checked?le.add(E):le.delete(E),C())})}),e.querySelector("[data-batch-ack]")?.addEventListener("click",async()=>{if(!d)return;Q="";const A=Array.from(le);try{for(const E of A)await t.acknowledgeAlarm(E,"告警中心批量确认"),ae.set(E,"批量确认处置");le.clear(),z=`已批量确认 ${A.length} 条告警，未来 24 小时持续校验无复发。`,await P()}catch(E){Q=E instanceof Error?E.message:String(E),C()}}),e.querySelectorAll("[data-expand-alarm]").forEach(A=>{A.addEventListener("click",()=>{const E=A.dataset.expandAlarm??null;j=j===E?null:E,ce=null,C()})}),e.querySelectorAll("[data-expand-wo]").forEach(A=>{A.addEventListener("click",()=>{const E=A.dataset.expandWo??null;ie=ie===E?null:E,C()})}),e.querySelectorAll("[data-run-ftt]").forEach(A=>{A.addEventListener("click",()=>{const E=b.find(K=>K.id===A.dataset.runFtt);E&&w(E)})}),e.querySelectorAll("[data-open-snooze]").forEach(A=>{A.addEventListener("click",()=>{d&&(ce=A.dataset.openSnooze??null,C())})}),e.querySelector("[data-cancel-snooze]")?.addEventListener("click",()=>{ce=null,C()}),e.querySelectorAll("[data-snooze-form]").forEach(A=>{A.addEventListener("submit",E=>{if(E.preventDefault(),!d)return;const K=A.dataset.snoozeForm;if(!K)return;const S=new FormData(A),oe=String(S.get("duration")??"24h"),De=String(S.get("reason")??"").trim()||"现场核查中";Z.set(K,{duration:oe,reason:De}),le.delete(K),ce=null,z=`已限时忽略该告警（${oe} ｜ ${De}），可在「已忽略」页签中随时恢复。`,C()})}),e.querySelectorAll("[data-unsnooze]").forEach(A=>{A.addEventListener("click",()=>{if(!d)return;const E=A.dataset.unsnooze;E&&(Z.delete(E),z="已恢复该告警的实时监控。",C())})}),e.querySelectorAll("[data-go-ts]").forEach(A=>{A.addEventListener("click",()=>{const E=A.dataset.goTs??"";window.location.hash=`#analysis?tab=timeseries&device=${encodeURIComponent(E)}`})}),e.querySelectorAll("[data-locate-home]").forEach(A=>{A.addEventListener("click",()=>{const E=A.dataset.locateHome??"";window.location.hash=E?`#home?device=${encodeURIComponent(E)}`:"#home"})}),e.querySelectorAll("[data-mark-actioned]").forEach(A=>{A.addEventListener("click",async()=>{if(!d)return;Q="";const E=A.dataset.markActioned;try{await t.acknowledgeAlarm(E,"现场自处理完成（Mark Actioned）"),ae.set(E,"现场自处理完成"),le.delete(E),z="已标记处置完成，系统将在未来 24 小时持续校验是否复发。",await P()}catch(K){Q=K instanceof Error?K.message:String(K),C()}})}),e.querySelectorAll("[data-to-wo]").forEach(A=>{A.addEventListener("click",async()=>{if(!d)return;Q="";const E=b.find(K=>K.id===A.dataset.toWo);if(E)try{await t.createWorkOrder({floorId:E.floorId,deviceId:E.deviceId,alarmId:E.id,title:`处置告警：${E.title}`,description:E.message}),z=`已将「${E.title}」转为运维工单并同步 CMMS。`,await P()}catch(K){Q=K instanceof Error?K.message:String(K),C()}})}),e.querySelectorAll("[data-wo-status]").forEach(A=>{A.addEventListener("change",async()=>{if(!d)return;const E=A.dataset.woStatus,K=A.value;if(Q="",K==="cancelled"){const S=$.find(oe=>oe.id===E);if(S){const oe=fe(S);oe.cancelled=!0,oe.history.unshift({at:"刚刚",text:"将工单标记为「已取消」（不计入已关闭闭环率）"}),z="工单已移入「已取消」分类并锁定编辑。",C()}return}if(K==="resolved"||K==="closed"){xe=E,re=K,C();return}try{await t.updateWorkOrderStatus(E,K);const S=$.find(oe=>oe.id===E);S&&fe(S).history.unshift({at:"刚刚",text:`状态变更为「${Wt[K]}」`}),z="工单状态已更新并写入审计日志。",await P()}catch(S){Q=S instanceof Error?S.message:String(S),await P()}})}),e.querySelector("[data-cancel-close-wo]")?.addEventListener("click",()=>{xe=null,C()}),e.querySelectorAll("[data-close-wo-form]").forEach(A=>{A.addEventListener("submit",async E=>{if(E.preventDefault(),!d)return;const K=A.dataset.closeWoForm,S=new FormData(A),oe=String(S.get("cause")??"").trim(),De=String(S.get("solution")??"").trim(),ze=String(S.get("actualCost")??"").trim();try{await t.updateWorkOrderStatus(K,re);const de=$.find(Ze=>Ze.id===K);if(de){const Ze=fe(de);Ze.cause=oe,Ze.solution=De,ze&&(Ze.actualCost=ze),Ze.history.unshift({at:"刚刚",text:`流转至「${Wt[re]}」｜ 根因：${oe}`})}xe=null,ie=K,z=`工单已更新为「${Wt[re]}」，根因与方案已沉淀归档。`,await P()}catch(de){Q=de instanceof Error?de.message:String(de),C()}})}),e.querySelectorAll("[data-wo-task]").forEach(A=>{A.addEventListener("change",()=>{if(!d)return;const E=$.find(oe=>oe.id===A.dataset.woTask);if(!E)return;const S=fe(E).tasks.find(oe=>oe.id===A.dataset.taskId);S&&(S.done=A.checked),C()})})}await P()}const ks=X("chevron-down",12),Qa=[{id:"energy",label:"能源",desc:"分项能耗、峰谷负荷与节能基线对比"},{id:"environment",label:"环境",desc:"ASHRAE 舒适带、室内温湿度与 CO₂ 空气质量"},{id:"occupancy",label:"占用",desc:"工位与会议室空间利用率分析"},{id:"health",label:"设备健康",desc:"在线率、通信延迟与数采断流分布"},{id:"carbon",label:"碳排放",desc:"等效碳排强度与节能减碳基线"}],en=[{id:Te.floorId,label:"广实2号园 / E栋 / 7F",factor:1},{id:Te.buildingId,label:"广实2号园 / E栋（整栋）",factor:8.4},{id:Te.projectId,label:"广实2号园（全园区）",factor:18.2}],Is={energy:{title:"分项能耗构成与节能估算",summary:"已实现月度节省约 ¥ 1,420（潜在可再挖潜 ¥ 680），主要来自非占用时段暖通降载。",items:[{name:"暖通空调系统",pct:54.2,detail:"1,206 kWh",color:"var(--pacom-accent-solid)"},{name:"智能照明回路",pct:28.6,detail:"637 kWh",color:"var(--pacom-brand)"},{name:"实验仪器与插座",pct:12.4,detail:"276 kWh",color:"var(--pacom-status-online)"},{name:"网关与公共设施",pct:4.8,detail:"107 kWh",color:"var(--pacom-text-muted)"}]},environment:{title:"ASHRAE 舒适带与室内空气质量",summary:"全天温湿度综合达标率 96.2%，室内空间 CO₂ 全程低于 650 ppm。",items:[{name:"温度舒适区间（22–25°C）",pct:96.2,detail:"均温 23.4°C",color:"var(--pacom-status-online)"},{name:"相对湿度达标（40–60%）",pct:94.5,detail:"均湿 51%",color:"var(--pacom-accent-solid)"},{name:"室内 CO₂ 优良（<600 ppm）",pct:98.1,detail:"峰值 540 ppm",color:"var(--pacom-brand)"}]},occupancy:{title:"空间类型利用率分布",summary:"工作日 09:30–17:30 为使用高峰，午间与晚间具备进一步节能空间。",items:[{name:"东侧实验区",pct:74,detail:"高频使用",color:"var(--pacom-accent-solid)"},{name:"702 会议室",pct:62,detail:"日均 4.8 小时",color:"var(--pacom-brand)"},{name:"西侧办公区",pct:52,detail:"弹性工位",color:"var(--pacom-status-online)"}]},health:{title:"子系统在线与通信健康度",summary:"边缘网关与照明/传感链路运行稳定，1 台 VAV 离线待复核。",items:[{name:"照明与调光回路",pct:100,detail:"全部在线",color:"var(--pacom-status-online)"},{name:"环境传感网络",pct:100,detail:"延迟 18 ms",color:"var(--pacom-accent-solid)"},{name:"暖通末端控制",pct:50,detail:"1 台离线",color:"var(--pacom-status-warning)"}]},carbon:{title:"碳排放来源拆解",summary:"按华南电网排放因子折算，本周期较基线减少碳排约 86 kgCO₂e。",items:[{name:"暖通制冷碳排",pct:54.2,detail:"634 kgCO₂e",color:"var(--pacom-accent-solid)"},{name:"照明用电碳排",pct:28.6,detail:"335 kgCO₂e",color:"var(--pacom-brand)"},{name:"设备与基础负荷",pct:17.2,detail:"201 kgCO₂e",color:"var(--pacom-text-muted)"}]}},Es=[{name:"14:00–16:00 峰值时段（主空调主机 + FCU）",pct:88,detail:"峰值 42.6 kW",color:"var(--pacom-status-warning)"},{name:"10:00–12:00 上午高峰（实验区全负荷）",pct:76,detail:"36.8 kW",color:"var(--pacom-accent-solid)"},{name:"19:00–21:00 晚间值守（基础照明与通风）",pct:29,detail:"14.2 kW",color:"var(--pacom-status-online)"}],Tt=["#0088cc","#2e9461","#d97706","#6d4aff","#c2410c","#202a44"];function qn(e,t=""){const n=(e??"").trim().toLowerCase();return!(!n||n.includes("%")||n.includes("°c")||n.includes("ppm")||n.includes("ms")||n.includes("m²")||n.includes("/m2")||n.includes("db")||n.includes("lx")||t.includes("率")||t.includes("均")||t.includes("强度")||t.includes("延迟"))}function tn(e,t){const n=e*t;return Math.abs(n)>=10?Math.round(n):Math.round(n*10)/10}function js(e,t){const n=Number(String(e).replaceAll(",","")),o=t??"";return Number.isFinite(n)?o==="kWh"&&Math.abs(n)>=1e4?{value:(n/1e3).toFixed(1),unit:"MWh",title:`精确值：${n.toLocaleString("en-US")} kWh`}:{value:Number.isInteger(n)?n.toLocaleString("en-US"):n.toLocaleString("en-US",{maximumFractionDigits:1}),unit:o,title:`${n.toLocaleString("en-US")} ${o}`.trim()}:{value:e,unit:o,title:`${e} ${o}`.trim()}}function Ls(e,t){if(t===1)return e;const n=qn(e.unit);return{...e,kpis:e.kpis.map(o=>{const l=Number(String(o.value).replaceAll(",",""));return!Number.isFinite(l)||!qn(o.unit,o.label)?o:{...o,value:String(tn(l,t))}}),series:n?e.series.map(o=>({...o,value:tn(o.value,t),...typeof o.baseline=="number"?{baseline:tn(o.baseline,t)}:{}})):e.series,zoneBreakdown:e.zoneBreakdown.map(o=>qn(o.unit)?{...o,value:tn(o.value,t)}:o)}}function Ms(e,t){const n=Math.max(...e.series.map($=>Math.max($.value,$.baseline??0)),1),o=46,l=34,u=36,d=Math.max(e.series.length*(o+l)+u*2,620),v=228,r=184,m=132,f=[0,.25,.5,.75,1].map($=>{const y=Math.round(r-$*m);return`<line x1="${u-8}" y1="${y}" x2="${d-18}" y2="${y}" stroke="oklch(85.12% 0 107 / 0.55)" stroke-dasharray="${$===0?"0":"3 3"}" />`}).join(""),b=e.series.map(($,y)=>{const L=u+y*(o+l),I=Math.max(8,Math.round($.value/n*m)),h=r-I,c=typeof $.baseline=="number"&&$.value>$.baseline*1.08,U=c?`<rect x="${L-8}" y="34" width="${o+16}" height="${r-34}" rx="8" fill="oklch(58.53% 0.2203 26.56 / 0.09)" />`:"",W=typeof $.baseline=="number"?`<line x1="${L-5}" y1="${Math.round(r-$.baseline/n*m)}" x2="${L+o+5}" y2="${Math.round(r-$.baseline/n*m)}" stroke="var(--pacom-brand)" stroke-width="1.5" stroke-dasharray="3 2" opacity="0.6" />`:"",F=t&&(c||y===1)?`<g><title>${c?"事件：告警触发 / 负荷超基线":"事件：执行节能排程下发"}</title><circle cx="${L+o/2}" cy="18" r="7" fill="${c?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"}" /><text x="${L+o/2}" y="21" text-anchor="middle" font-size="8.5" font-weight="500" fill="#fff">${c?"!":"S"}</text></g>`:"",j=$.value>=1e4?`${($.value/1e3).toFixed(1)}k`:$.value.toLocaleString("en-US");return`
        ${U}
        ${W}
        ${F}
        <g>
          <title>${a($.label)}：实测 ${$.value.toLocaleString("en-US")} ${a(e.unit)}${$.baseline!==void 0?` / 基线 ${$.baseline.toLocaleString("en-US")} ${a(e.unit)}`:""}</title>
          <rect x="${L}" y="${h}" width="${o}" height="${I}" rx="7" fill="${c?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"}" opacity="0.88" />
        </g>
        <text x="${L+o/2}" y="${h-8}" text-anchor="middle" font-size="11" font-weight="500" fill="var(--pacom-text-primary)">${j}</text>
        <text x="${L+o/2}" y="${r+22}" text-anchor="middle" font-size="11" fill="var(--pacom-text-secondary)">${a($.label)}</text>
      `}).join("");return`
    <svg viewBox="0 0 ${d} ${v}" style="width:100%; height:232px; display:block;" role="img" aria-label="${a(e.category)} 趋势图">
      ${f}
      ${b}
    </svg>
  `}function Fs(e,t){const n=e.connectivity==="offline";if(e.category==="hvac"){const o=Number(e.telemetry.setpoint?.value??24);return[{id:`${e.id}:temp`,deviceId:e.id,deviceName:e.name,pointKey:"temp",label:"室内温度",unit:"°C",points:n?[23.8,24,24.1,null,null,null,null,null]:[o+.8,o+.6,o+.3,o,o-.2,o+.1,o+.2,o],offline:n,colorIdx:t},{id:`${e.id}:setpoint`,deviceId:e.id,deviceName:e.name,pointKey:"setpoint",label:"设定温度",unit:"°C",points:n?[24,24,24,null,null,null,null,null]:[o,o,o,o,o,o,o,o],offline:n,colorIdx:t+1},{id:`${e.id}:valve`,deviceId:e.id,deviceName:e.name,pointKey:"valve",label:"冷阀开度",unit:"%",points:n?[42,46,51,null,null,null,null,null]:[20,24,38,62,74,68,52,30],offline:n,colorIdx:t+2}]}if(e.category==="lighting"){const o=Number(e.telemetry.dimming?.value??60);return[{id:`${e.id}:dimming`,deviceId:e.id,deviceName:e.name,pointKey:"dimming",label:"回路亮度",unit:"%",points:[0,0,Math.round(o*.8),o,o,Math.round(o*.6),o,Math.round(o*.9)],offline:n,colorIdx:t},{id:`${e.id}:power`,deviceId:e.id,deviceName:e.name,pointKey:"power",label:"实时功率",unit:"W",points:[12,12,220,285,290,175,280,245],offline:n,colorIdx:t+1}]}if(e.category==="sensor"){const o=Number(e.telemetry.temp?.value??23.4);return[{id:`${e.id}:temp`,deviceId:e.id,deviceName:e.name,pointKey:"temp",label:"室内温度",unit:"°C",points:[o-.5,o-.3,o,o+.3,o+.5,o+.2,o+.1,o],offline:n,colorIdx:t},{id:`${e.id}:co2`,deviceId:e.id,deviceName:e.name,pointKey:"co2",label:"CO₂ 浓度",unit:"ppm",points:[410,415,440,520,580,540,495,430],offline:n,colorIdx:t+1},{id:`${e.id}:humidity`,deviceId:e.id,deviceName:e.name,pointKey:"humidity",label:"相对湿度",unit:"%RH",points:[49,50,51,52,53,51,50,49],offline:n,colorIdx:t+2}]}return[{id:`${e.id}:latency`,deviceId:e.id,deviceName:e.name,pointKey:"latency",label:"心跳延迟",unit:"ms",points:[16,18,17,19,18,17,18,18],offline:n,colorIdx:t}]}function As(e){const t=e.points.filter(v=>typeof v=="number");if(!t.length)return{min:"-",avg:"-",max:"-",curr:"离线"};const n=Math.min(...t),o=Math.max(...t),l=t.reduce((v,r)=>v+r,0)/t.length,u=e.points[e.points.length-1],d=v=>Math.abs(v)<100&&!Number.isInteger(v)?v.toFixed(1):Math.round(v).toString();return{min:d(n),avg:l.toFixed(Math.abs(l)<100?1:0),max:d(o),curr:typeof u=="number"?d(u):"离线"}}function Cs(e,t,n){const o=["00:00","03:00","06:00","09:00","12:00","15:00","18:00","21:00"];if(!e.length)return'<div class="pacom-empty-state"><strong>尚未勾选设备测点</strong><span>请在左侧展开设备并勾选 1 个或多个测点以开始多点时序对比。</span></div>';const l=(d,v)=>{const h=[];for(const re of d)for(const le of re.points)typeof le=="number"&&h.push(le);const c=h.length?Math.min(...h)*.92:0,U=h.length?Math.max(...h)*1.08:100,W=Math.max(U-c,1),F=[0,.5,1].map(re=>{const le=Math.round(26+106*(1-re)),Z=(c+W*re).toFixed(W<15?1:0);return`
          <line x1="44" y1="${le}" x2="662" y2="${le}" stroke="oklch(85.12% 0 107 / 0.5)" stroke-dasharray="${re===0?"0":"3 3"}" />
          <text x="38" y="${le+3}" text-anchor="end" font-size="10" fill="var(--pacom-text-secondary)">${Z}</text>
        `}).join(""),j=o.map((re,le)=>`<text x="${44+le/(o.length-1)*618}" y="152" text-anchor="middle" font-size="10" fill="var(--pacom-text-secondary)">${re}</text>`).join(""),ie=d.map((re,le)=>{const Z=Tt[(re.colorIdx+le)%Tt.length],ae=re.points,Me=[];let je=44,z=26+106/2,Q=!1;ae.forEach((P,G)=>{const w=44+G/(ae.length-1)*618;if(typeof P=="number"){const C=26+106*(1-(P-c)/W);Me.push(`${w.toFixed(1)},${C.toFixed(1)}`),je=w,z=C}else Q=!0});const fe=n?ae.map((P,G)=>{if(typeof P!="number")return null;const w=44+G/(ae.length-1)*618,B=26+106*(1-(P*.96-c)/W);return`${w.toFixed(1)},${B.toFixed(1)}`}).filter(Boolean).join(" "):"";return`
          ${fe?`<polyline fill="none" stroke="${Z}" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.42" points="${fe}" />`:""}
          ${Me.length?`<polyline fill="none" stroke="${Z}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="${Me.join(" ")}" />`:""}
          ${Q?`<line x1="${je.toFixed(1)}" y1="${z.toFixed(1)}" x2="662" y2="${z.toFixed(1)}" stroke="var(--pacom-status-offline)" stroke-width="1.6" stroke-dasharray="4 4" /><text x="658" y="${z-6}" text-anchor="end" font-size="10" fill="var(--pacom-status-warning)">No Data（断流离线）</text>`:""}
        `}).join(""),ce=`
      <g><title>09:00 自动执行早间预冷排程</title><circle cx="${44+3/7*618}" cy="12" r="6" fill="var(--pacom-accent-solid)" /><text x="${44+3/7*618}" y="14.8" text-anchor="middle" font-size="7.5" font-weight="500" fill="#fff">S</text></g>
      <g><title>15:00 VAV-02 通信离线告警</title><circle cx="${44+5/7*618}" cy="12" r="6" fill="var(--pacom-status-warning)" /><text x="${44+5/7*618}" y="15" text-anchor="middle" font-size="8" fill="#fff">!</text></g>
    `,xe=d.map((re,le)=>{const Z=Tt[(re.colorIdx+le)%Tt.length],ae=As(re);return`
          <tr>
            <td><span style="display:inline-flex; align-items:center; gap:6px;"><span style="width:7px; height:7px; border-radius:50%; background:${Z};"></span>${a(re.deviceName)} ｜ ${a(re.label)}</span></td>
            <td><strong>${a(ae.curr)}</strong> <span class="pacom-row-sub">${a(re.unit)}</span></td>
            <td>${a(ae.min)} <span class="pacom-row-sub">${a(re.unit)}</span></td>
            <td>${a(ae.avg)} <span class="pacom-row-sub">${a(re.unit)}</span></td>
            <td>${a(ae.max)} <span class="pacom-row-sub">${a(re.unit)}</span></td>
          </tr>`}).join("");return`
      <div class="pacom-card" style="padding:14px 16px; gap:10px;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
          <strong style="font-size:13px; font-weight:500;">${a(v)}</strong>
          <div style="display:flex; gap:10px; flex-wrap:wrap; font-size:12px;">
            ${d.map((re,le)=>`<span style="display:inline-flex; align-items:center; gap:5px;"><span style="width:8px; height:8px; border-radius:50%; background:${Tt[(re.colorIdx+le)%Tt.length]};"></span>${a(re.deviceName)}｜${a(re.label)}</span>`).join("")}
          </div>
        </div>
        <svg viewBox="0 0 680 158" style="width:100%; height:158px; display:block;">
          ${F}
          ${j}
          ${ce}
          ${ie}
        </svg>
        <div class="pacom-table-wrap" style="border-top:var(--hw) solid var(--pacom-border-subtle); padding-top:6px;">
          <table class="pacom-table" style="font-size:12px;">
            <thead><tr><th>测点</th><th>当前值</th><th>最小值 (Min)</th><th>平均值 (Avg)</th><th>最大值 (Max)</th></tr></thead>
            <tbody>${xe}</tbody>
          </table>
        </div>
      </div>
    `};if(t==="shared")return l(e,"单图叠合对比（Shared）");const u=new Map;for(const d of e){const v=u.get(d.unit)??[];v.push(d),u.set(d.unit,v)}return Array.from(u.entries()).map(([d,v])=>l(v,`按单位分组泳道（${d}）`)).join("")}function qs(e){const t=[["时段",`数值 (${e.unit})`,`基线 (${e.unit})`].join(","),...e.series.map(u=>[u.label,String(u.value),u.baseline!==void 0?String(u.baseline):""].join(","))],n=new Blob([`\uFEFF${t.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),o=URL.createObjectURL(n),l=document.createElement("a");l.href=o,l.download=`pacom-${e.category}-${e.range}.csv`,l.click(),URL.revokeObjectURL(o)}function Ds(e){const t=["00:00","03:00","06:00","09:00","12:00","15:00","18:00","21:00"],n=["时间",...e.map(v=>`${v.deviceName}｜${v.label}(${v.unit})`)].join(","),o=t.map((v,r)=>[v,...e.map(m=>String(m.points[r]??"No Data"))].join(",")),l=new Blob([`\uFEFF${[n,...o].join(`
`)}`],{type:"text/csv;charset=utf-8;"}),u=URL.createObjectURL(l),d=document.createElement("a");d.href=u,d.download="pacom-timeseries-export.csv",d.click(),URL.revokeObjectURL(u)}async function zs(e,t,n){const o=new URLSearchParams(window.location.hash.split("?")[1]??""),l=o.get("tab"),u=o.get("cat"),d=o.get("device"),v=o.get("points"),r=o.get("mode"),m=o.get("interval");let f=l==="timeseries"?"timeseries":u&&Qa.some(N=>N.id===u)?u:"energy",b="7d",$="2026-11-16",y="2026-11-23";const L=!!n.scope.allowedZoneIds?.length,I=n.scope.allowedFloorIds[0]??Te.floorId,h={level:"floor",projectId:n.scope.allowedProjectIds[0]??Te.projectId,buildingId:n.scope.allowedBuildingIds[0]??Te.buildingId,floorId:I};function c(N){if(L)return{scope:h,scopeId:I};if(N.level==="all-projects")return n.scope.allowedProjectIds.includes(Te.projectId)?{scope:N,scopeId:Te.projectId}:{scope:h,scopeId:I};if(N.level==="project"){if(n.scope.allowedProjectIds.includes(N.projectId)){const Ie=en.some(Ve=>Ve.id===N.projectId)?N.projectId:Te.projectId;return{scope:N,scopeId:Ie}}return{scope:h,scopeId:I}}if(N.level==="building"){if(n.scope.allowedBuildingIds.includes(N.buildingId)){const Ie=en.some(Ve=>Ve.id===N.buildingId)?N.buildingId:Te.buildingId;return{scope:N,scopeId:Ie}}return{scope:h,scopeId:I}}return n.scope.allowedFloorIds.includes(N.floorId)?{scope:N,scopeId:N.floorId}:{scope:h,scopeId:I}}const U=c(ba());let W=U.scope,F=!1,j="",ie=U.scopeId,ce="chart",xe=!0,re="breakdown",le=!1,Z=null;const[ae,Me]=await Promise.all([t.getSpatialTree(),t.getFloorDevices(Te.floorId).catch(()=>[])]);let je=Me;const z=new Map,Q=[];je.forEach((N,Ie)=>{const Ve=Fs(N,Ie);z.set(N.id,Ve),Q.push(...Ve)});let fe=r==="shared"||r==="grouped"?r:"grouped",P=m==="15m"||m==="1h"||m==="1d"?m:"1h",G=!1;const w=[];if(v?v.split(",").forEach(N=>{Q.some(Ie=>Ie.id===N)&&w.push(N)}):d&&z.has(d)&&(z.get(d)??[]).slice(0,2).forEach(N=>w.push(N.id)),!w.length){const N=je.find(O=>O.category==="hvac"),Ie=je.find(O=>O.category==="sensor"),Ve=je.find(O=>O.category==="lighting");N&&(z.get(N.id)??[]).slice(0,2).forEach(O=>w.push(O.id)),Ie&&(z.get(Ie.id)??[]).slice(0,1).forEach(O=>w.push(O.id)),Ve&&(z.get(Ve.id)??[]).slice(0,1).forEach(O=>w.push(O.id)),w.length||Q.slice(0,3).forEach(O=>w.push(O.id))}const C=new Set(w),B=new Set(je.filter((N,Ie)=>Ie<2||(z.get(N.id)??[]).some(Ve=>C.has(Ve.id))).map(N=>N.id)),V=[{id:"fav-hvac",name:"E7F 空调温控与 CO₂ 联动对照",pointIds:Q.filter(N=>N.pointKey==="temp"||N.pointKey==="setpoint"||N.pointKey==="co2").slice(0,4).map(N=>N.id),mode:"grouped",interval:"1h"},{id:"fav-light",name:"照明回路亮度与功率对比",pointIds:Q.filter(N=>N.pointKey==="dimming"||N.pointKey==="power").slice(0,4).map(N=>N.id),mode:"grouped",interval:"15m"}];let $e="";async function x(){const N=f==="timeseries"?"energy":f,Ie=b==="custom"?"30d":b;Z=await t.getAnalysisReport(N,Ie,Te.floorId),Y()}function Y(){if(!Z)return;const N=f==="timeseries",Ie=f==="timeseries"?"energy":f,Ve=Qa.find(S=>S.id===Ie)??Qa[0],O=en.find(S=>S.id===ie)??en[0],be=Ls(Z,O.factor),Se=be.zoneBreakdown.filter(S=>S.status==="warning"),A=Is[Ie],E=Math.max(...be.zoneBreakdown.map(S=>S.value),1),K=Q.filter(S=>C.has(S.id));e.innerHTML=`
      <div class="pacom-shell">
        <header class="pacom-header">
          <div class="pacom-header-top">
            <div class="pacom-title-group">
              <h1 class="pacom-title">数据分析</h1>
              ${Yt({tree:ae,session:n,scope:W,isOpen:F,searchKeyword:j})}
            </div>
            <div class="pacom-header-meta" style="flex-wrap:nowrap; flex-shrink:0;">
              <select class="pacom-select" name="analysisRange" data-range-select aria-label="选择时间范围" style="height:32px; width:108px;">
                <option value="today" ${b==="today"?"selected":""}>今日</option>
                <option value="7d" ${b==="7d"?"selected":""}>近 7 天</option>
                <option value="30d" ${b==="30d"?"selected":""}>近 30 天</option>
                <option value="custom" ${b==="custom"?"selected":""}>自定义范围</option>
              </select>
              <button class="pacom-btn" data-export-csv="1">导出 CSV</button>
              ${N?"":`<button class="pacom-btn ${le?"pacom-btn--primary":""}" data-toggle-canvas="1">${le?"关闭对照":"空间对照"}</button>`}
            </div>
          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="分析维度">
            ${Qa.map(S=>`<button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${f===S.id}" data-cat="${S.id}">${S.label}</button>`).join("")}
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${f==="timeseries"}" data-cat="timeseries">多点时序</button>
          </nav>
          ${b==="custom"?`
              <div class="pacom-header-toolbar" style="justify-content:flex-end;">
                <div style="display:inline-flex; align-items:center; gap:8px; font-size:12px;">
                  <span class="pacom-row-sub">自定义统计区间（最长支持 371 天）：</span>
                  <input class="pacom-input" name="customStart" type="date" style="width:136px; height:28px;" value="${a($)}" data-custom-start />
                  <span class="pacom-row-sub">至</span>
                  <input class="pacom-input" name="customEnd" type="date" style="width:136px; height:28px;" value="${a(y)}" data-custom-end />
                </div>
              </div>`:""}
        </header>

        ${N?`
            <div class="pacom-subnav-layout" style="padding:2px 4px 4px;">
              <aside class="pacom-left-pane" style="--pacom-sidebar-width:296px; min-width:272px;">
                <div class="pacom-pane-toolbar">
                  <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span style="font-weight:500;">设备 → 测点树</span>
                    <span class="pacom-row-sub">已选 ${K.length} 个测点</span>
                  </div>
                  <div style="display:flex; flex-direction:column; gap:4px;">
                    <span class="pacom-row-sub">常用收藏视图</span>
                    ${V.map(S=>`<button type="button" class="pacom-btn" style="height:28px; justify-content:flex-start; font-size:12px;" data-load-fav="${a(S.id)}">${X("star",14)}<span style="overflow:hidden;text-overflow:ellipsis;">${a(S.name)}</span></button>`).join("")}
                    <button type="button" class="pacom-btn pacom-btn--ghost" style="height:26px; font-size:12px;" data-save-fav="1">+ 保存当前为收藏</button>
                  </div>
                </div>
                <div class="pacom-list">
                  ${je.map(S=>{const oe=z.get(S.id)??[],De=B.has(S.id),ze=oe.filter(de=>C.has(de.id)).length;return`
                        <div style="display:flex; flex-direction:column; gap:2px;">
                          <button type="button" class="pacom-row" data-ts-expand="${a(S.id)}" style="cursor:pointer; justify-content:space-between;" title="${a(S.name)}">
                            <div style="display:flex; align-items:center; gap:6px; min-width:0; flex:1;">
                              <span style="display:inline-flex; transition:transform 140ms ease; transform:rotate(${De?"0deg":"-90deg"}); opacity:0.65;">${ks}</span>
                              <div style="min-width:0; flex:1; text-align:left;">
                                <div class="pacom-row-title" style="font-size:13px;">${a(S.name)}</div>
                                <div class="pacom-row-sub">${oe.length} 个测点 ｜ ${S.connectivity==="online"?"在线":"离线"}</div>
                              </div>
                            </div>
                            ${ze>0?`<span class="pacom-badge pacom-badge--accent">${ze}</span>`:""}
                          </button>
                          ${De?`<div style="display:flex; flex-direction:column; gap:2px; padding-left:20px; padding-bottom:4px;">
                                  ${oe.map(de=>{const Ze=C.has(de.id),tt=Tt[de.colorIdx%Tt.length];return`
                                        <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding:5px 8px; border-radius:var(--pacom-radius-sm); cursor:pointer; font-size:12px; background:${Ze?"var(--pacom-surface-recessed)":"transparent"};">
                                          <span style="display:inline-flex; align-items:center; gap:6px;">
                                            <input type="checkbox" name="tsPoint-${a(de.id)}" data-ts-point="${a(de.id)}" ${Ze?"checked":""} />
                                            <span style="width:7px; height:7px; border-radius:50%; background:${tt};"></span>
                                            <span style="color:var(--pacom-text-primary);">${a(de.label)}</span>
                                          </span>
                                          <span class="pacom-row-sub">${a(de.unit)}</span>
                                        </label>`}).join("")}
                                </div>`:""}
                        </div>`}).join("")}
                </div>
              </aside>
              <div class="pacom-subnav-main" style="padding:2px 4px 24px;">
                ${$e?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${a($e)}</span></div>`:""}
                <div class="pacom-section-head">
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    <h2 class="pacom-section-title">多测点实时遥测对比（Time Series）</h2>
                    <span class="pacom-row-sub" style="display:inline-flex; align-items:center; gap:6px;">${X("clock",12)} 排程(S) ｜ ${X("triangle-alert",12)} 告警(!) ｜ 虚线为断流/上周同期</span>
                  </div>
                  <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                    <label style="display:inline-flex; align-items:center; gap:6px; font-size:12px; color:var(--pacom-text-secondary); cursor:pointer;">
                      <span>对比上周同期</span>
                      <button type="button" class="pacom-switch" role="switch" aria-checked="${G}" data-ts-compare="1" aria-label="叠加对比上周同期曲线">
                        <span class="pacom-switch-thumb"></span>
                      </button>
                    </label>
                    <select class="pacom-select" name="tsInterval" data-ts-interval aria-label="采样粒度" style="height:28px; font-size:12px;">
                      <option value="15m" ${P==="15m"?"selected":""}>15 分钟</option>
                      <option value="1h" ${P==="1h"?"selected":""}>1 小时</option>
                      <option value="1d" ${P==="1d"?"selected":""}>1 天</option>
                    </select>
                    <div class="pacom-tabs">
                      <button class="pacom-tab" aria-selected="${fe==="grouped"}" data-ts-mode="grouped">按单位分组</button>
                      <button class="pacom-tab" aria-selected="${fe==="shared"}" data-ts-mode="shared">单图叠合</button>
                    </div>
                    <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-ts-share="1">复制分享链接</button>
                  </div>
                </div>
                ${Cs(K,fe,G)}
              </div>
            </div>`:`
            <div class="pacom-content-page" style="padding:6px 4px 28px;">
              <div class="pacom-kpi-strip" role="region" aria-label="核心统计指标">
                ${be.kpis.map(S=>{const oe=js(S.value,S.unit);return`
                      <div class="pacom-kpi-cell" title="${a(oe.title)}">
                        <span class="pacom-kpi-label">${a(S.label)}</span>
                        <div class="pacom-kpi-value">
                          <span>${a(oe.value)}</span>
                          ${oe.unit?`<span class="pacom-kpi-unit">${a(oe.unit)}</span>`:""}
                        </div>
                        <span class="pacom-kpi-delta">${a(S.delta??"与基线持平")}</span>
                      </div>`}).join("")}
              </div>

              <section class="pacom-section">
                <div class="pacom-section-head">
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    <h2 class="pacom-section-title">${a(Ve?.label??"趋势")}趋势（${a(be.unit)}）</h2>
                    <span class="pacom-badge pacom-badge--online">数据完整度 99.4%</span>
                    <span class="pacom-row-sub">口径：${a(O.label)} ｜ 更新于 ${a(be.updatedAt.slice(5,16).replace("T"," "))}</span>
                  </div>
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    <label style="display:inline-flex; align-items:center; gap:6px; font-size:12px; color:var(--pacom-text-secondary); cursor:pointer;">
                      <span>叠加事件标记</span>
                      <button type="button" class="pacom-switch" role="switch" aria-checked="${xe}" data-toggle-events="1" aria-label="叠加告警与指令事件标记">
                        <span class="pacom-switch-thumb"></span>
                      </button>
                    </label>
                    <div class="pacom-tabs">
                      <button class="pacom-tab" aria-selected="${ce==="chart"}" data-chart-mode="chart">趋势图</button>
                      <button class="pacom-tab" aria-selected="${ce==="table"}" data-chart-mode="table">明细原表</button>
                    </div>
                  </div>
                </div>

                <div class="pacom-card" style="gap:10px;">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap;">
                    <span class="pacom-row-sub">
                      ${Se.length>0?`关注：${Se.map(S=>a(S.zoneName)).join("、")} 指标偏高，建议前往场景优化启停时段。`:`${a(Ve?.desc??"空间运行洞察")} ｜ ${a(A.summary)}`}
                    </span>
                    <button class="pacom-btn pacom-btn--ghost" style="height:26px; padding:0 8px; font-size:12px;" data-go-strategy="1">去场景优化 →</button>
                  </div>
                  ${ce==="chart"?Ms(be,xe):`
                      <div class="pacom-table-wrap">
                        <table class="pacom-table">
                          <thead>
                            <tr>
                              <th>统计时段</th>
                              <th>实测值（${a(be.unit)}）</th>
                              <th>基线参考</th>
                              <th>状态</th>
                            </tr>
                          </thead>
                          <tbody>
                            ${be.series.map(S=>{const oe=typeof S.baseline=="number"&&S.value>S.baseline*1.08;return`
                                  <tr>
                                    <td><strong>${a(S.label)}</strong></td>
                                    <td>${S.value.toLocaleString("en-US")}</td>
                                    <td>${S.baseline!==void 0?S.baseline.toLocaleString("en-US"):"-"}</td>
                                    <td><span class="pacom-badge ${oe?"pacom-badge--warning":"pacom-badge--online"}">${oe?"超基线":"正常"}</span></td>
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
                    <span class="pacom-row-sub">${be.zoneBreakdown.length} 个功能区</span>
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
                          ${be.zoneBreakdown.map(S=>{const oe=Math.max(8,Math.round(S.value/E*100));return`
                                <tr>
                                  <td style="font-weight:500;">${a(S.zoneName.replace(/^7F\s*/,""))}</td>
                                  <td style="width:140px;">
                                    <div style="height:6px; border-radius:999px; background:var(--pacom-surface-recessed); overflow:hidden;">
                                      <div style="width:${oe}%; height:100%; border-radius:999px; background:${S.status==="warning"?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"};"></div>
                                    </div>
                                  </td>
                                  <td><strong>${S.value.toLocaleString("en-US")}</strong> <span class="pacom-row-sub">${a(S.unit)}</span></td>
                                  <td>
                                    <span class="pacom-badge ${S.status==="warning"?"pacom-badge--warning":"pacom-badge--online"}">
                                      ${S.status==="warning"?"偏高关注":"正常"}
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
                    <h2 class="pacom-section-title">${le?"E7F 空间对照预览":Ie==="energy"&&re==="load"?"峰谷负荷分布（Load Profile）":A.title}</h2>
                    ${!le&&Ie==="energy"?`
                        <div class="pacom-tabs">
                          <button class="pacom-tab" aria-selected="${re==="breakdown"}" data-energy-right="breakdown">分项构成</button>
                          <button class="pacom-tab" aria-selected="${re==="load"}" data-energy-right="load">峰谷负荷</button>
                        </div>`:`<span class="pacom-row-sub">${le?"与首页状态独立":"当前周期结构占比"}</span>`}
                  </div>
                  <div class="pacom-card" style="flex:1; justify-content:center; gap:14px;">
                    ${le?'<img class="pacom-plan-img" src="./media/floors/e/07F.webp" alt="E7F 分析楼层预览" style="max-height:240px; margin:0 auto;" />':`
                        ${Ie==="environment"?`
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
                        ${(Ie==="energy"&&re==="load"?Es:A.items).map(S=>`
                            <div style="display:flex; flex-direction:column; gap:6px;">
                              <div style="display:flex; justify-content:space-between; align-items:center; font-size:13px;">
                                <span style="font-weight:500; color:var(--pacom-text-primary);">${S.name}</span>
                                <span class="pacom-row-sub">${S.detail} ｜ <strong style="color:var(--pacom-text-primary);">${S.pct}%</strong></span>
                              </div>
                              <div style="height:7px; border-radius:999px; background:var(--pacom-surface-recessed); overflow:hidden;">
                                <div style="width:${Math.min(100,S.pct)}%; height:100%; border-radius:999px; background:${S.color};"></div>
                              </div>
                            </div>`).join("")}`}
                  </div>
                </section>
              </div>
            </div>`}
      </div>
    `,fa(e,{onToggle:()=>{F=!F,Y(),F&&e.querySelector("[data-global-space-search]")?.focus()},onSearch:S=>{j=S,Y();const oe=e.querySelector("[data-global-space-search]");oe&&(oe.focus(),oe.setSelectionRange(S.length,S.length))},onPick:S=>{const oe=c(S);W=oe.scope,ie=oe.scopeId,F=!1,Y()}}),e.querySelectorAll("[data-cat]").forEach(S=>{S.addEventListener("click",()=>{f=S.dataset.cat??"energy",$e="",f==="timeseries"?Y():x()})}),e.querySelector("[data-range-select]")?.addEventListener("change",S=>{b=S.currentTarget.value??"7d",x()}),e.querySelector("[data-custom-start]")?.addEventListener("change",S=>{$=S.currentTarget.value}),e.querySelector("[data-custom-end]")?.addEventListener("change",S=>{y=S.currentTarget.value}),e.querySelectorAll("[data-chart-mode]").forEach(S=>{S.addEventListener("click",()=>{ce=S.dataset.chartMode??"chart",Y()})}),e.querySelector("[data-toggle-events]")?.addEventListener("click",()=>{xe=!xe,Y()}),e.querySelectorAll("[data-energy-right]").forEach(S=>{S.addEventListener("click",()=>{re=S.dataset.energyRight??"breakdown",Y()})}),e.querySelector("[data-export-csv]")?.addEventListener("click",()=>{N?Ds(K):qs(be)}),e.querySelector("[data-toggle-canvas]")?.addEventListener("click",()=>{le=!le,Y()}),e.querySelector("[data-go-strategy]")?.addEventListener("click",()=>{window.location.hash="#scenes"}),e.querySelectorAll("[data-ts-expand]").forEach(S=>{S.addEventListener("click",()=>{const oe=S.dataset.tsExpand;oe&&(B.has(oe)?B.delete(oe):B.add(oe),Y())})}),e.querySelectorAll("[data-ts-point]").forEach(S=>{S.addEventListener("change",()=>{const oe=S.dataset.tsPoint;oe&&(S.checked?C.add(oe):C.delete(oe),$e="",Y())})}),e.querySelectorAll("[data-ts-mode]").forEach(S=>{S.addEventListener("click",()=>{fe=S.dataset.tsMode??"grouped",Y()})}),e.querySelector("[data-ts-interval]")?.addEventListener("change",S=>{P=S.currentTarget.value??"1h",Y()}),e.querySelector("[data-ts-compare]")?.addEventListener("click",()=>{G=!G,Y()}),e.querySelector("[data-ts-share]")?.addEventListener("click",()=>{const oe=`#analysis?tab=timeseries&points=${encodeURIComponent(Array.from(C).join(","))}&mode=${fe}&interval=${P}`,De=`${window.location.origin}${window.location.pathname}${oe}`;navigator.clipboard?.writeText&&navigator.clipboard.writeText(De).catch(()=>{}),window.history.replaceState(null,"",oe),$e=`已复制分享链接（含 ${C.size} 个测点、${fe==="grouped"?"按单位分组":"单图叠合"}、${P} 粒度）。`,Y()}),e.querySelectorAll("[data-load-fav]").forEach(S=>{S.addEventListener("click",()=>{const oe=V.find(De=>De.id===S.dataset.loadFav);oe&&(C.clear(),oe.pointIds.forEach(De=>{C.add(De);const ze=De.split(":")[0];ze&&B.add(ze)}),fe=oe.mode,P=oe.interval,$e=`已加载收藏视图「${oe.name}」。`,Y())})}),e.querySelector("[data-save-fav]")?.addEventListener("click",()=>{if(C.size===0)return;const S=`自定义对比 #${V.length+1}（${C.size} 测点）`;V.push({id:`fav-${Date.now()}`,name:S,pointIds:Array.from(C),mode:fe,interval:P}),$e=`已保存当前时序配置为「${S}」。`,Y()})}await x()}function Co(e){return e.connectivity==="unknown"||!e.hardwareBinding&&e.connectivity!=="offline"}function qo(e){const t=e.listSearch.trim().toLowerCase();return e.floorDevices.filter(n=>{const o=e.listStatusFilter;if((o==="online"||o==="offline")&&n.connectivity!==o||o==="waiting"&&!Co(n)||o==="unverified"&&n.physicalInstalled||e.listCategoryFilter!=="all"&&n.category!==e.listCategoryFilter)return!1;const l=n.hardwareBinding;return[n.name,e.getZoneLabel(n.logicalZoneId),l?.protocol,l?.networkAddress,l?.portOrChannel].some(u=>u?.toLowerCase().includes(t))})}function Bs(e,t,n){if(t.mode!==n||t.requestId!==e.requestId||t.kind!==e.kind||t.objectId!==e.objectId||!Array.isArray(t.results))throw new Error("回执与请求不匹配");const o=e.kind==="connection_probe"?[e.objectId]:e.deviceIds;if(new Map(t.results.map(v=>[v.targetId,v])).size!==t.results.length||t.results.some(v=>!o.includes(v.targetId)||!Number.isFinite(Date.parse(v.recordedAt))||!["queued","confirmed","failed"].includes(v.status)))throw new Error("回执目标或时间无效");const u=t.results.filter(v=>v.status==="confirmed").length,d=t.results.filter(v=>v.status==="failed").length;return{confirmed:u,failed:d,waiting:o.length-u-d,total:o.length}}function Do(e,t){const n=new Set(t.map(d=>d.id)),o=new Map;let l=0;for(const{matchedFloorId:d}of e)!d||!n.has(d)?l++:o.set(d,(o.get(d)??0)+1);const u=new Set([...o].filter(([,d])=>d>1).map(([d])=>d));return{ready:e.length>0&&!l&&!u.size&&e.every(d=>!d.file.type||d.file.type.startsWith("image/")),counts:o,duplicates:u,missing:l}}function Ps(e,t){if(!t)return e.name;const n=e.name.split(/\s+/),o=t.toUpperCase();return n.length>1&&(n[0]?.toUpperCase()===o||n[0]?.toUpperCase().endsWith(o)&&/^[A-Z]\d+F$/i.test(n[0]))?n.slice(1).join(" "):e.name}function Pt(e,t,n=""){if(t?.level==="all-projects"&&e.projects.length>1)return t;const o=t&&t.level!=="all-projects"?t.projectId:n,l=e.projects.find(u=>u.id===o)??e.projects.find(u=>u.id===n)??e.projects[0];if(!l)return{level:"all-projects"};if(t?.level==="building"||t?.level==="floor"){const u=e.buildings.find(d=>d.id===t.buildingId&&d.projectId===t.projectId&&d.projectId===l.id);if(u)return t.level==="floor"&&e.floors.some(d=>d.id===t.floorId&&d.buildingId===u.id)?t:{level:"building",projectId:l.id,buildingId:u.id}}return{level:"project",projectId:l.id}}function dn(e,t){return e.buildings.filter(n=>t.level==="all-projects"||n.projectId===t.projectId&&(t.level==="project"||n.id===t.buildingId))}function va(e,t,n=!1){const o=e.floors.find(d=>d.id===t);if(!o)return"";const l=e.buildings.find(d=>d.id===o.buildingId),u=n&&e.projects.find(d=>d.id===l?.projectId);return[u&&u.name,l?.name,o.name].filter(Boolean).join(" / ")}function zo(e,t){const n=e.viewScope.level==="all-projects"&&e.tree.projects.find(o=>o.id===t.projectId);return[n&&n.name,t.name].filter(Boolean).join(" / ")}function Ts(e,t){const n=t==="device"?"新增设备":"新建分组",o=dn(e.tree,e.viewScope).map(l=>{const u=e.sortedBuildingFloors(l.id).reverse();return u.length?`<optgroup label="${a(zo(e,l))}">
      ${u.map(d=>`<option value="${a(d.id)}">${a(l.name+" / "+d.name)}</option>`).join("")}
    </optgroup>`:""}).join("");return`<dialog class="dep-modal-scrim" data-modal-scrim aria-label="${n}">
    <form class="dep-modal-card dep-modal-card--sm" data-target-floor-form>
      <div class="dep-modal-head">
        <h3 class="dep-modal-title">${n}</h3>
        <button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${X("x",16)}</button>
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
  </dialog>`}function Rs(e,t){const n=dn(e.tree,e.viewScope),o=e.activeNav==="device_marking"?"选择楼层，在对应图纸上标记设备。":e.activeNav==="device_groups"?"选择楼层，查看设备分组。":"选择楼层，查看设备网络和同步状态。";function l(u){const d=e.buildingDevicesByFloor.get(u.id)??[];if(e.activeNav==="device_groups"){const v=t.get(u.id);return v===void 0?"分组信息未提供":`${v} 个分组`}if(e.activeNav==="device_network"){const v=d.filter(r=>r.category==="gateway").length;return d.length?`${v} 网关 · ${d.length-v} 末端`:"暂无设备"}return u.plan?d.length?`${d.filter(v=>v.planPoint).length} / ${d.length} 台已标记`:"已传图 · 暂无设备":"待上传楼层图"}return`<section class="dep-floor-directory" aria-label="按楼宇选择楼层"><h3>选择楼层</h3><p class="pacom-row-sub">${o}</p>
    ${n.map(u=>{const d=e.sortedBuildingFloors(u.id).reverse();return`<section class="dep-directory-building"><header><h4>${a(zo(e,u))}</h4><span>${d.length} 个楼层</span></header>
        ${d.length?`<div class="dep-directory-floors">${d.map(v=>{const r=l(v);return`<button type="button" data-deploy-floor="${a(v.id)}" aria-label="${a(va(e.tree,v.id,!0))}，${a(r)}">
            <strong>${a(v.name)}</strong><small>${a(r)}</small></button>`}).join("")}</div>`:'<p class="pacom-row-sub">尚无可用楼层</p>'}</section>`}).join("")}
    ${n.length?"":'<p class="pacom-empty-state">当前范围尚无可用楼宇</p>'}</section>`}function Bo(e,t,n){const o=(l,u)=>`<button type="button" data-rail-scroll="${l}" aria-label="${u}">${X("chevron-down",12)}</button>`;return`<nav class="dep-floor-rail" aria-label="楼层选择器">${o("up","向上滚动楼层")}<div class="dep-rail-scroll"><div class="dep-rail-list" role="group" aria-label="选择楼层"><span class="dep-rail-slider" aria-hidden="true"></span>${e.map(l=>`<button type="button" data-${n}="${a(l.id)}" data-rail-pick aria-label="${a(l.name)}" aria-pressed="${l.id===t}" tabindex="${l.id===t?0:-1}">${a(l.name.replace(/^(\d+)F$/i,"$1"))}</button>`).join("")}</div></div>${o("down","向下滚动楼层")}</nav>`}function _s(e){const t=e.location;return!t||!Number.isFinite(t.lng)||!Number.isFinite(t.lat)||Math.abs(t.lng)>180||Math.abs(t.lat)>90?null:`https://uri.amap.com/marker?${new URLSearchParams({position:`${t.lng},${t.lat}`,name:e.name,coordinate:t.crs==="GCJ02"?"gaode":"wgs84",src:"PACOM Station",callnative:"0"})}`}function go(e,t,n=1){if(!e.naturalWidth||!e.naturalHeight||!t.clientHeight||!t.clientWidth)return;const o=.85*n*Math.min(t.clientWidth/e.naturalWidth,t.clientHeight/e.naturalHeight);e.style.width=`${e.naturalWidth*o}px`,e.style.height="auto",e.dataset.fitReady="true"}function Os(e,t){const n=e.querySelector("[data-spatial-tree]"),o=n?.querySelector(".dep-tree-scene"),l=o?.querySelector("svg.dep-tree-edges"),u=e.querySelector(".dep-floor-workbench"),d=e.querySelector('[data-role="dep-stage"]'),v=e.querySelector(".dep-floor-rail"),r=v?.querySelector(".dep-rail-scroll"),m=Array.from(v?.querySelectorAll("[data-rail-pick]")??[]),f=m.find(W=>W.getAttribute("aria-pressed")==="true"),b=v?.querySelector(".dep-rail-slider");if(!o&&!u&&!d&&!v)return()=>{};b&&t.sliderY!==void 0&&(b.style.transition="none",b.style.transform=`translateY(${t.sliderY}px)`,b.getBoundingClientRect(),b.style.transition="");function $(){if(!o||!l)return;o.style.zoom=String(t.projectZoom);const W=o.querySelector(".dep-tree-root");if(!W)return;const F=o.getBoundingClientRect(),j=W.getBoundingClientRect(),ie=t.projectZoom,ce=e.querySelector("[data-tree-zoom-label]");ce&&(ce.textContent=`${Math.round(100*ie)}%`);const xe=Array.from(o.querySelectorAll(".dep-project-building-card")).map(re=>{const le=re.getBoundingClientRect(),Z=j.right<le.left,ae=((Z?j.right:j.left+j.width/2)-F.left)/ie,Me=((Z?j.top+j.height/2:j.bottom)-F.top)/ie,je=((Z?le.left:le.left+le.width/2)-F.left)/ie,z=((Z?le.top+le.height/2:le.top)-F.top)/ie;return`<path d="${Z?`M${ae} ${Me} H${(ae+je)/2} V${z} H${je}`:`M${ae} ${Me} V${(Me+z)/2} H${je} V${z}`}" class="${re.querySelector("[data-drill-building]")?.dataset.drillBuilding===t.activeBuilding?"is-active":""}"/>`}).join("");l.innerHTML!==xe&&(l.innerHTML=xe)}function y(){if($(),f&&b&&(t.sliderY=f.offsetTop+(f.offsetHeight-32)/2,b.style.transform=`translateY(${t.sliderY}px)`),u){u.classList.toggle("is-detail-closed",!t.detail);const F=u.querySelector(".dep-fit-area");F&&u.querySelectorAll(".dep-zone-image img,.dep-boundary-map img").forEach(j=>go(j,F,t.floorZoom))}const W=d?.querySelector(".pacom-plan-img");W&&d&&go(W,d)}function L(W){if(!r)return;const F=r.getBoundingClientRect(),j=W.getBoundingClientRect();j.top<F.top?r.scrollTop+=j.top-F.top:j.bottom>F.bottom&&(r.scrollTop+=j.bottom-F.bottom)}v?.addEventListener("keydown",W=>{if(!(W.target instanceof HTMLButtonElement))return;const F=m.indexOf(W.target);if(F<0)return;const j={ArrowUp:F-1,ArrowDown:F+1,Home:0,End:m.length-1}[W.key];if(j===void 0)return;W.preventDefault();const ie=m[Math.max(0,Math.min(j,m.length-1))];m.forEach(ce=>{ce.tabIndex=ce===ie?0:-1}),ie.focus({preventScroll:!0}),L(ie)}),v?.querySelectorAll("[data-rail-scroll]").forEach(W=>W.onclick=()=>r?.scrollBy({top:(W.dataset.railScroll==="up"?-1:1)*Math.max(44,(r?.clientHeight??88)-44),behavior:"smooth"})),e.querySelectorAll("[data-spatial-zoom]").forEach(W=>W.onclick=()=>{const F=o?"projectZoom":"floorZoom";t[F]=W.dataset.spatialZoom==="reset"?1:Math.min(3,Math.max(.4,Math.round((t[F]+Number(W.dataset.spatialZoom))*10)/10)),W.dataset.spatialZoom==="reset"&&n&&n.scrollTo(0,0),y()});const I=u?.querySelector("[data-floor-inspector]"),h=()=>{I&&(I.textContent=t.detail?"收起详情":"展开详情",I.setAttribute("aria-expanded",String(t.detail)))};I&&(I.onclick=()=>{t.detail=!t.detail,h(),y()},h());const c=new ResizeObserver(y);[o,u,u?.querySelector(".dep-fit-area"),d,r].forEach(W=>{W&&c.observe(W)});const U=new MutationObserver(()=>y());return u&&U.observe(u,{childList:!0,subtree:!0}),e.addEventListener("load",y,!0),n?.addEventListener("focusin",W=>{const F=W.target.closest(".dep-project-building-card");F&&(t.activeBuilding=F.querySelector("[data-drill-building]")?.dataset.drillBuilding),$()}),y(),f&&L(f),n?.scrollTo(t.scrollLeft??0,t.scrollTop??0),()=>{n&&(t.scrollLeft=n.scrollLeft,t.scrollTop=n.scrollTop),c.disconnect(),U.disconnect(),e.removeEventListener("load",y,!0)}}function Po(){return`<div class="dep-spatial-tools" aria-label="画布工具"><button type="button" data-spatial-zoom="reset" aria-label="复位视角">${X("rotate-ccw",16)}</button><i aria-hidden="true"></i><button type="button" data-spatial-zoom="0.2" aria-label="放大">${X("plus",16)}</button><button type="button" data-spatial-zoom="-0.2" aria-label="缩小">${X("minus",16)}</button></div>`}function Ns(e){return{spatial:!!(e.createProject&&e.upsertBuilding&&e.upsertFloor&&e.upsertZone),createBuilding:!!e.createBuildingWithFloors,createDevice:!!e.createDeploymentDevice,manageDevice:!!(e.updateDeploymentDevice&&e.deleteDeploymentDevice),lightMarkers:!!(e.addLightMarker&&e.deleteLightMarker),meshRoles:!!e.updateMeshRole,edgeSync:!!e.syncEdgeGateway,deviceParams:!!e.saveDeviceParams,deviceGroups:!!(e.upsertDeviceGroup&&e.deleteDeviceGroup),floorDocs:!!e.attachFloorDoc,manageDocs:!!(e.deleteFloorDoc&&e.updateFloorDocCategory),manageConnections:!!(e.upsertConnection&&e.deleteConnection),restartEdge:!!e.restartEdgeService,stageSnapshot:!!e.saveDeliveryStageSnapshot,signOffDelivery:!!e.signOffDeliveryBatch,rejectDelivery:!!e.rejectDeliveryBatch,deferredFloors:!!e.toggleFloorDeferred}}function dt(e){return(e instanceof Error?e.message:String(e)).replace(/^\s*(?:400|401|403|404|409|500)\s+[A-Z_]+:\s*/i,"").trim()}const Fa={project_config:{title:"项目配置",subtitle:"管理项目、楼宇、楼层图和功能区。",granularity:"project"},device_marking:{title:"设备标记",subtitle:"在楼层图上标记设备、灯点和回路，核对安装位置。",granularity:"floor"},device_list:{title:"设备清单",subtitle:"查看当前范围的设备、绑定关系和在线状态。",granularity:"floor"},device_groups:{title:"设备分组",subtitle:"维护端侧蓝牙 Mesh 自治联动组与云端业务分组，支持成员编排与群组试控。",granularity:"floor"},device_network:{title:"设备网络",subtitle:"查看无线蓝牙 Mesh 通信树与业务供能流向，执行网络体检与边缘网关同步。",granularity:"floor"},connections:{title:"系统接入",subtitle:"查看范围内的接入通道、端点和点位映射。",granularity:"floor"},acceptance:{title:"配置进度",subtitle:"核对本期楼层、待处理事项与交付记录。",granularity:"floor"}},Dn={pending:{label:"待测通",cls:"pacom-badge--neutral"},connected:{label:"已连通",cls:"pacom-badge--online"},degraded:{label:"通信降级",cls:"pacom-badge--warning"},disconnected:{label:"已断开",cls:"pacom-badge--critical"}},Da={gateway:"网关 / 适配器",lighting:"照明回路",hvac:"暖通空调",sensor:"环境传感",meter:"智能电表"},ra={lab:"实验区",office:"办公区",meeting:"会议室",corridor:"走廊 / 公区",utility:"机房 / 后勤",outdoor:"露台 / 活动区"},Rn=[{key:"sensor",label:"智能传感器",category:"sensor",defaultProxy:!0,defaultRelay:!1,hint:"建议每层启用 2–3 个 Proxy，空旷 20–30m 按需开 Relay"},{key:"panel_3",label:"三控开关面板",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"建议关闭 Proxy/Relay 防止广播干扰，自动生成回路灯点"},{key:"driver",label:"调光驱动器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"支持亮度调光，自动生成 1 个回路灯点"},{key:"breaker",label:"智能断路器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"用于非调光照明回路改造"},{key:"adapter",label:"蓝牙适配器",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"Mesh 网络收发中心，默认关闭 Proxy/Relay"},{key:"gateway",label:"边缘网关",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"承载云边同步与本地自治"},{key:"repeater",label:"纯中继器",category:"gateway",defaultProxy:!1,defaultRelay:!0,hint:"混凝土墙 / 拐角弱信号区专用中继，默认开启 Relay"},{key:"hvac",label:"空调内机",category:"hvac",defaultProxy:!1,defaultRelay:!1,hint:"经空调网关有线接入，不加入蓝牙 Mesh"},{key:"meter",label:"智能电表",category:"meter",defaultProxy:!1,defaultRelay:!1,hint:"经 485 / 通讯管理机有线接入"}],To=[{key:"lab_std",label:"标准实验层",items:[{suffix:"东侧实验区",category:"lab"},{suffix:"西侧实验区",category:"lab"},{suffix:"核心走廊与管井",category:"corridor"}]},{key:"office_std",label:"标准办公层",items:[{suffix:"开放办公区",category:"office"},{suffix:"会议室",category:"meeting"},{suffix:"公共走廊与茶水区",category:"corridor"}]},{key:"lobby_1f",label:"首层大堂",items:[{suffix:"入口大堂与展厅",category:"corridor"},{suffix:"配电与后勤机房",category:"utility"}]},{key:"roof_plant",label:"屋面设备层",items:[{suffix:"空调主机区",category:"utility"},{suffix:"水泵与排风设备区",category:"utility"}]}],_n=["bacnet_ip","modbus_tcp","modbus_rtu","knx","mqtt","dali"],Us=new Set(["bacnet_ip","modbus_tcp","modbus_rtu","knx"]);function Rt(e){return!(e.category==="hvac"||e.category==="meter"||e.category!=="gateway"&&e.hardwareBinding&&Us.has(e.hardwareBinding.protocol))}function Ro(e){return`mesh-${e.replace(/[^a-z0-9]/gi,"").slice(-4).toLowerCase()||"01"}`}function Pa(e,t){return e==="online"?{label:"在线",cls:"pacom-badge--online",dot:"pacom-dot--online"}:e==="degraded"?{label:"信号降级",cls:"pacom-badge--warning",dot:"pacom-dot--warning"}:e==="unknown"||!t?{label:"待入网",cls:"pacom-badge--neutral",dot:"pacom-dot--offline"}:{label:"离线",cls:"pacom-badge--critical",dot:"pacom-dot--critical"}}function an(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面")||t.includes("屋顶")||t.includes("天面"))return 999;const n=t.match(/(-?\d+)/);if(!n)return 0;const o=Number(n[1]);return t.startsWith("B")||t.includes("地下")||t.includes("负")?-Math.abs(o):o}const vo={一:1,二:2,三:3,四:4,五:5,六:6,七:7,八:8,九:9,十:10,十一:11,十二:12,十三:13,十四:14,十五:15,十六:16,十七:17,十八:18,十九:19,二十:20,二十一:21,二十二:22,二十三:23,二十四:24,二十五:25},On={mesh_auto:["灯光联动组（传感-面板）","调光器群控组"],cloud_biz:["空调业务组","行政 / 标牌管控组","跨区综合管控组"]},Vs=["竣工图纸","回路图纸","点位清单","设备手册","调试记录","其他资料"];function Hs(e){const t=e.toLowerCase();return t.endsWith(".xlsx")||t.endsWith(".xls")||t.endsWith(".csv")?"点位清单":t.endsWith(".doc")||t.endsWith(".docx")?"设备手册":t.endsWith(".dwg")||t.endsWith(".dxf")||t.endsWith(".png")||t.endsWith(".jpg")||t.endsWith(".jpeg")||t.endsWith(".webp")?"竣工图纸":t.endsWith(".pdf")?t.includes("手册")||t.includes("维保")?"设备手册":t.includes("回路")?"回路图纸":"竣工图纸":"其他资料"}function Zt(e){const n=e.trim().replace(/\.[a-z0-9]{1,6}$/i,""),o=n.toUpperCase();if(/(?:^|[^A-Z0-9])(RF|ROOF)(?:[^A-Z0-9]|$)/.test(o)||/屋面|屋顶|天面/.test(n))return"RF";const l=o.match(/(?:^|[^A-Z0-9])B0*(\d+)F?(?:[^A-Z0-9]|$)/);if(l)return`B${Number(l[1])}`;const u=n.match(/(?:地下|负)(0*\d+|[一二三四五六七八九十]+)(?:层|楼)?/);if(u){const m=/^\d+$/.test(u[1])?Number(u[1]):vo[u[1]];if(m)return`B${m}`}if(/首层|一层/.test(n))return"1F";const d=o.match(/(?:^|[^A-Z0-9])0*(\d+)F(?:[^A-Z0-9]|$)/);if(d)return`${Number(d[1])}F`;const v=o.match(/(?:^|[^A-Z0-9])F0*(\d+)(?:[^A-Z0-9]|$)/);if(v)return`${Number(v[1])}F`;const r=n.match(/(0*\d+|[一二三四五六七八九十]+)(?:层|楼)/);if(r){const m=/^\d+$/.test(r[1])?Number(r[1]):vo[r[1]];if(m)return`${m}F`}return null}function _o(e){return new Promise((t,n)=>{const o=new FileReader;o.onload=()=>typeof o.result=="string"?t(o.result):n(new Error("无法读取图片内容")),o.onerror=()=>n(new Error(`读取文件「${e.name}」失败`)),o.readAsDataURL(e)})}async function ia(e,t=1600,n=.82){if(!e.size||e.type&&!e.type.startsWith("image/"))throw new Error("请选择有效的楼层图或图片文件");const o=await _o(e);return typeof document>"u"?o:new Promise((l,u)=>{const d=new Image;d.onload=()=>{if(!d.naturalWidth||!d.naturalHeight){u(new Error("图片无法解码，请重新选择文件"));return}if(e.size<140*1024){l(o);return}try{const v=Math.min(1,t/Math.max(d.naturalWidth||1,d.naturalHeight||1)),r=Math.max(1,Math.round(d.naturalWidth*v)),m=Math.max(1,Math.round(d.naturalHeight*v)),f=document.createElement("canvas");f.width=r,f.height=m;const b=f.getContext("2d");if(!b){l(o);return}b.drawImage(d,0,0,r,m);const $=f.toDataURL("image/webp",n);l($.length>0&&$.length<o.length?$:o)}catch{l(o)}},d.onerror=()=>u(new Error("图片无法解码，请移除后重新选择文件")),d.src=o})}function bo(e){const t=e.name.match(/\b((?:FCU|VAV|AHU|PAU|GW|AP|SW|DM)-\d+)\b/i);if(t?.[1])return t[1].toUpperCase();const n=e.name.replace(/^[A-Z]?\d+F\s*|[A-Z]?RF\s*|[A-Z]?B\d+\s*/i,"").trim()||e.name.trim();return n.length>9?`${n.slice(0,8)}…`:n}function Oo(e,t,n){return e.status!=="frozen"?!1:!e.deviceCount||e.verifiedCount!==e.deviceCount||!t?!0:t.snapshotSource==="legacy_missing"||!t.configSignature||!t.fttPassedAt||!rs(t.devices,e.deviceCount,n)}function Ws(e,t){if(t.status!=="frozen")return!1;if(e.buildingDeliveries.some(u=>u.floorId===t.floorId&&u.id!==t.id&&u.status!=="draft"&&u.frozenAt>t.frozenAt)||e.planChangeAlerts[t.floorId]||e.edgeSyncByFloor[t.floorId]?.dirty)return!0;const o=e.deliverySnapshotMetaMap[t.id],l=e.floorCurrentSignatures[t.floorId];return!!(o&&o.snapshotSource!=="legacy_missing"&&l&&o.configSignature!==l)}function Hn(e,t){const n=e.floorCurrentSignatures[t];if(!n||e.planChangeAlerts[t]||e.edgeSyncByFloor[t]?.dirty)return null;for(const o of e.buildingDeliveries){if(o.floorId!==t||o.status==="draft")continue;const l=e.deliverySnapshotMetaMap[o.id];if(l&&l.snapshotSource!=="legacy_missing"&&l.devices.length>0&&l.configSignature===n&&(o.status==="delivered"||!Oo(o,l,e.isDemoMode?"demo":"live")))return{batch:o,status:o.status==="delivered"?"delivered":"frozen"}}return null}function ua(e,t,n){const o=n??e.deliverySnapshotMetaMap[t.id]??null,l=Ws(e,t),u=!l&&Oo(t,o,e.isDemoMode?"demo":"live"),d=t.status==="draft"&&!!(o?.rejectedAt||o?.rejectReason),v=Hn(e,t.floorId),r=v?.batch.versionTag??"—";return t.status==="delivered"?{actionLabel:"已交付",badgeLabel:"已交付",badgeCls:"pacom-badge--online",validityLabel:v?.batch.id===t.id?"当前有效（已签收交付）":"历史已交付（后续已有新变更）",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:r}:t.status==="draft"?{actionLabel:d?"已退回整改":"阶段留档",badgeLabel:d?"已退回":"阶段留档",badgeCls:d?"pacom-badge--critical":"pacom-badge--warning",validityLabel:d?"已退回整改（不可签收）":"施工过程留档（不可签收）",superseded:!1,missingEvidence:!1,isRejected:d,canSignOff:!1,latestEffectiveVersion:r}:l?{actionLabel:"已冻结",badgeLabel:"已过期",badgeCls:"pacom-badge--neutral",validityLabel:"已过期（现场已变更或被新版替代）",superseded:!0,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:r}:u?{actionLabel:"已冻结",badgeLabel:"缺证据",badgeCls:"pacom-badge--warning",validityLabel:"缺原始证据或核验不完整（仅限查阅）",superseded:!1,missingEvidence:!0,isRejected:!1,canSignOff:!1,latestEffectiveVersion:r}:{actionLabel:"已冻结",badgeLabel:"待签收",badgeCls:"pacom-badge--accent",validityLabel:"当前有效（待接收方签收）",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!!(o?.configSignature&&e.floorCurrentSignatures[t.floorId]===o.configSignature&&e.session.scope.canReceiveDelivery&&e.session.scope.allowedFloorIds.includes(t.floorId)&&!e.deferredFloorIds.has(t.floorId)),latestEffectiveVersion:r}}function No(e,t,n){const o=n??ma(e,t),l=e.buildingDevicesByFloor.get(t)??(t===e.activeFloorId?e.floorDevices:[]),u=o.deferred?null:Hn(e,t),d=o.deferred?"本期不纳入":u?.status==="delivered"?"已交付":u?.status==="frozen"?"待签收":o.readyForFormalFreeze?"可正式冻结":o.planAlert?"换图待核对":l.length>0?!o.fttRecord&&!o.syncDirty&&o.placedCount===l.length&&o.boundVerifiedCount===l.length&&o.onlineCount===l.length?"待执行自检":"实施中":"待配置",v=o.deferred?"pacom-badge--neutral":u?.status==="delivered"||o.readyForFormalFreeze?"pacom-badge--online":u?.status==="frozen"?"pacom-badge--accent":l.length>0?"pacom-badge--warning":"pacom-badge--neutral";return{label:d,cls:v,currentVersionTag:u?.batch.versionTag??"",curDelivery:u}}function ma(e,t){const n=e.tree.floors.find(I=>I.id===t),o=e.buildingDevicesByFloor.get(t)??(t===e.activeFloorId?e.floorDevices:[]),l=e.deferredFloorIds.has(t),u=!!n?.plan,d=o.filter(I=>!!I.planPoint).length,v=o.filter(I=>I.physicalInstalled&&!!I.hardwareBinding).length,r=o.filter(I=>I.connectivity==="online").length,m=e.edgeSyncByFloor[t]??(t===e.activeFloorId?e.edgeSync:void 0),f=!m||m.dirty||!m.lastSyncedAt,b=e.planChangeAlerts[t]??null,$=Jt(n),y=!f&&!b&&!$?e.floorFttRecords[t]??null:null,L=[];return l||(u||L.push("待上传平面底图"),o.length===0&&L.push("本层尚无登记设备"),o.length>0&&d<o.length&&L.push(`未标记 ${o.length-d} 台`),o.length>0&&v<o.length&&L.push(`待绑定或复核 ${o.length-v} 台`),o.length>0&&r<o.length&&L.push(`待入网或离线 ${o.length-r} 台`),f&&L.push("待同步边缘配置"),b&&L.push("换图后待核对点位"),$&&L.push("管理边界待复核"),n&&e.tree.zones.some(I=>I.floorId===t&&ga(I,n))&&L.push("功能区轮廓待复核"),o.length>0&&!y&&L.push("尚未通过全层自检（FTT）")),{hasPlan:u,deviceCount:o.length,placedCount:d,boundVerifiedCount:v,onlineCount:r,syncDirty:f,planAlert:b,fttRecord:y,deferred:l,blockers:L,readyForFormalFreeze:!l&&o.length>0&&L.length===0}}function Zs(e,t){return(e.pointMappings??[]).map(n=>{const o=t.find(d=>d.id===n.deviceId&&d.projectId===e.projectId&&(!e.floorId||d.floorId===e.floorId)),l=o?.telemetry[n.pointKey],u=!!l&&l.value!=null&&Number.isFinite(Date.parse(l.collectedAt));return{deviceId:o?.id??"",deviceName:o?.name??"设备资料不可用",pointName:l?.label??n.pointKey,value:u?`${l.value}${l.unit?" "+l.unit:""}`:"暂无采样",interval:"",lastSeen:u?l.collectedAt:"",quality:u?l.stale?"delayed":"online":"unknown"}})}function pn(e,t){if(e.managedFloorMode==="selected")return[];const n=new Set(t.map(l=>Zt(l.name)??l.name.toUpperCase())),o=[];for(let l=1;l<=e.aboveFloors;l+=1){const u=`${l}F`;n.has(u)||o.push({kind:"above",level:l,name:u})}for(let l=1;l<=e.belowFloors;l+=1){const u=`B${l}`;n.has(u)||o.push({kind:"below",level:-l,name:u})}return e.hasRoof&&!n.has("RF")&&o.push({kind:"roof",level:99,name:"RF"}),o}function Xt(e,t){return`<button type="button" class="dep-info-btn" data-dep-info="${a(t)}" aria-label="${a(e)}" aria-expanded="false">${X("info",14)}</button>`}function Qt(e,t,n="layers"){return`
    <div class="dep-empty-card dep-first-project">
      <div class="dep-empty-icon">${X(n,20)}</div>
      <strong class="dep-empty-title">${e?"尚无项目":"暂无可访问的项目"}</strong>
      <span class="pacom-row-sub">${e?"一个项目可以管理园区、整栋楼宇或指定楼层。":"请联系机构管理员开通项目访问权限。"}</span>
      ${e&&t?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-new-proj="1">新建项目</button>':""}
    </div>`}function Uo(e,t=e.floorDevices){if(!t.length)return'<p class="pacom-empty-state">当前范围没有匹配设备</p>';const n=new Map(e.floorDevices.map(u=>[u.id,u])),o=new Set(t.map(u=>u.category==="gateway"?u.id:u.hardwareBinding?.gatewayId??"")),l=u=>{const d=Pa(u.connectivity,!!u.hardwareBinding),v=u.hardwareBinding,r=[e.tree.projects.find(m=>m.id===u.projectId)?.name,e.tree.buildings.find(m=>m.id===u.buildingId)?.name,e.tree.floors.find(m=>m.id===u.floorId)?.name].filter(Boolean).join(" / ");return`<button type="button" class="dep-graph-node" data-topo-jump="${a(u.id)}"><strong>${a(u.name)}</strong>${u.category==="gateway"?`<small>${a(r)}</small>`:""}<span>${a(e.getZoneLabel(u.logicalZoneId))} · ${a(d.label)}</span><small>${a(v?[v.protocol.toUpperCase(),v.networkAddress,v.portOrChannel].filter(Boolean).join(" / "):"待绑定")}</small></button>`};return`<div class="dep-binding-graph" aria-label="当前设备硬件绑定">${[...o].map(u=>{const d=n.get(u),v=t.filter(r=>r.category!=="gateway"&&(r.hardwareBinding?.gatewayId??"")===u);return`<div class="dep-graph-branch"><div class="dep-graph-root">${d?l(d):'<span class="dep-unknown-node">上游网关待登记</span>'}</div><ul class="dep-graph-targets">${v.map(r=>`<li data-binding-to="${a(r.id)}" class="${r.connectivity==="offline"?"is-offline":""}">${l(r)}</li>`).join("")}</ul></div>`}).join("")}</div>`}function un(e,t,n,o){return`<div class="dep-review-switch" role="group" aria-label="${a(e)}">${n.map(([l,u])=>`<button type="button" data-${t}="${a(l)}" aria-pressed="${l===o}">${a(u)}</button>`).join("")}</div>`}function fo(e,t,n){return e?t?"":`disabled title="${a(n)}"`:'disabled title="当前角色为只读权限"'}function Gs(e){const{tree:t,canEdit:n,caps:o,viewScope:l}=e;if(!t.projects.length)return Qt(n,o.spatial,"plug");const u=e.connections.filter(j=>e.session.scope.allowedProjectIds.includes(j.projectId)&&(!j.buildingId||e.session.scope.allowedBuildingIds.includes(j.buildingId))&&(!j.floorId||e.session.scope.allowedFloorIds.includes(j.floorId))&&(l.level==="all-projects"||j.projectId===l.projectId&&(l.level==="project"||j.buildingId===l.buildingId&&(l.level!=="floor"||j.floorId===l.floorId)))),d=j=>[t.projects.find(ie=>ie.id===j.projectId)?.name,t.buildings.find(ie=>ie.id===j.buildingId)?.name,t.floors.find(ie=>ie.id===j.floorId)?.name].filter(Boolean).join(" / "),v=j=>a(Ps(j,l.level==="floor"?t.floors.find(ie=>ie.id===j.floorId)?.name:void 0)),r=e.connSearch.trim().toLowerCase(),m=u.filter(j=>(e.connStatusFilter==="all"||e.connStatusFilter===j.status)&&[j.name,j.protocol,j.endpoint,d(j)].some(ie=>ie.toLowerCase().includes(r))),f=u.find(j=>j.status!=="connected"),b=m.find(j=>j.id===e.expandedConnId),$=[...e.buildingDevicesByFloor.values()].flat(),y=fo(n,o.manageConnections,"接入服务尚未提供编辑能力"),L=fo(n,e.canDiagnose,"诊断服务尚未接通"),I=j=>{const ie=Zs(j,$);return ie.length?ie.map(ce=>`<div class="pacom-setting-row"><div><strong>${a(ce.pointName)}</strong><div>${a(ce.deviceName)} · ${a(ce.value)} · ${a(ce.lastSeen||"暂无采样时间")}${ce.quality==="delayed"?" · 过期":""}</div></div>${ce.deviceId?`<button class="pacom-btn" data-conn-jump-dev="${a(ce.deviceId)}" data-conn-jump-floor="${a($.find(xe=>xe.id===ce.deviceId)?.floorId??"")}">定位设备</button>`:""}</div>`).join(""):'<p class="pacom-row-sub">尚无点位映射</p>'},h=j=>`<div class="dep-conn-ops"><button type="button" class="pacom-btn" data-ping-conn="${a(j.id)}" ${L}>测通</button><button class="pacom-btn" data-toggle-conn-row-menu="${a(j.id)}" aria-label="更多通道操作" aria-expanded="${e.connMenuOpenId===j.id}">更多</button>${e.connMenuOpenId===j.id?`<div class="dep-conn-actions"><button class="pacom-btn" data-copy-endpoint="${a(j.id)}" data-endpoint-val="${a(j.endpoint)}">复制端点</button><button class="pacom-btn" data-edit-conn="${a(j.id)}" ${y}>编辑</button><button class="pacom-btn" data-del-conn="${a(j.id)}" ${y}>删除</button></div>`:""}</div>`,c=j=>`<span class="pacom-badge ${Dn[j.status]?.cls}">${Dn[j.status]?.label??"未知"}</span>`,U=j=>u.reduce((ie,ce)=>ie+ce[j],0),W=`<div class="pacom-table-wrap dep-conn-table-wrap"><table class="pacom-table"><thead><tr><th>通道</th><th>协议</th><th>端点</th><th>登记点数</th><th>状态</th><th>操作</th></tr></thead><tbody>${m.map(j=>`<tr><td><strong>${v(j)}</strong>${l.level!=="floor"?`<small>${a(d(j))}</small>`:""}</td><td>${a(j.protocol.toUpperCase())}</td><td>${a(j.endpoint)}</td><td>${j.collectedPoints} 采集 / ${j.calculatedPoints} 计算</td><td>${c(j)}</td><td><button class="pacom-btn" data-expand-conn="${a(j.id)}" aria-expanded="${b?.id===j.id}">点位</button>${h(j)}</td></tr>${b?.id===j.id?`<tr class="pacom-table-detail-row"><td colspan="6">${I(j)}</td></tr>`:""}`).join("")}</tbody></table></div>`,F=`<div class="dep-review-split"><div class="dep-connection-graph">${m.map(j=>{const ie=$.find(ce=>ce.id===j.gatewayId);return`<div class="dep-channel-path" data-channel="${a(j.id)}" data-state="${a(j.status)}"><span class="dep-graph-node ${ie?"":"is-unknown"}">${a(ie?.name??"网关映射待建立")}</span><i></i><button class="dep-graph-node" data-select-topo-conn="${a(j.id)}" aria-pressed="${b?.id===j.id}"><strong>${v(j)}</strong><small>${a(j.protocol.toUpperCase())} · ${a(j.endpoint)}</small>${c(j)}</button><i></i><span class="dep-graph-node ${j.pointMappings?.length?"":"is-unknown"}">${j.pointMappings?.length?`已映射 ${j.pointMappings.length} 个点位`:"点位映射待建立"}</span></div>`}).join("")}</div>${b?`<aside class="dep-review-detail"><button class="pacom-btn dep-close-detail" data-expand-conn="${a(b.id)}" aria-label="关闭通道详情">×</button><h3>${v(b)}</h3><p>${a(d(b))}</p><p>端点　${a(b.endpoint)}</p><p>最近心跳　${a(b.lastHeartbeatAt||"暂无记录")}</p>${I(b)}${h(b)}${n?"":"<p>只读权限，可查看通道和点位。</p>"}</aside>`:""}</div>`;return`<div class="dep-summary-strip"><span>通道连通 <b>${u.filter(j=>j.status==="connected").length} / ${u.length}</b></span><span>登记采集点 <b>${U("collectedPoints")}</b></span><span>登记计算点 <b>${U("calculatedPoints")}</b></span></div>
    ${f?`<div class="dep-issue-line">${u.filter(j=>j.status!=="connected").length} 条连接需检查 <button class="pacom-btn" data-inspect-connection="${a(f.id)}">查看异常连接</button></div>`:""}
    <div class="dep-review-toolbar">${un("接入视图","conn-view",[["list","清单"],["topology","拓扑"]],e.connViewMode)}<input class="pacom-input" type="search" data-conn-search placeholder="搜索通道或端点" aria-label="搜索通道或端点" value="${a(e.connSearch)}"><select class="pacom-select" data-conn-status-filter aria-label="通道状态">${["all","connected","degraded","disconnected","pending"].map(j=>`<option value="${j}" ${e.connStatusFilter===j?"selected":""}>${Dn[j]?.label??"全部状态"}</option>`).join("")}</select></div>
    ${m.length?e.connViewMode==="list"?W:F:'<div class="pacom-empty-state">当前范围没有匹配通道</div>'}`}function Gt(e){const t=e.viewScope;return dn(e.tree,t).flatMap(o=>e.sortedBuildingFloors(o.id).slice().reverse()).filter(o=>e.session.scope.allowedFloorIds.includes(o.id)&&(t.level!=="floor"||o.id===t.floorId))}function ho(e){const t=e.viewScope;return t.level==="all-projects"?"全部授权项目":[e.tree.projects.find(n=>n.id===t.projectId)?.name,t.level!=="project"&&e.tree.buildings.find(n=>n.id===t.buildingId)?.name,t.level==="floor"&&e.tree.floors.find(n=>n.id===t.floorId)?.name].filter(Boolean).join(" / ")}function Ks(e){const{tree:t,canEdit:n,caps:o}=e;if(t.projects.length===0)return Qt(n,o.spatial,"clipboard-check");const l=Gt(e),u=z=>va(t,z,e.viewScope.level==="all-projects"),d=e.buildingDeliveries.filter(z=>l.some(Q=>Q.id===z.floorId)),v=new Map(l.map(z=>[z.id,ma(e,z.id)])),r=l.filter(z=>!v.get(z.id)?.deferred),m=l.length-r.length,f=r.filter(z=>!!z.plan).length,b=r.flatMap(z=>e.buildingDevicesByFloor.get(z.id)??[]),$=b.filter(z=>!!z.planPoint).length,y=b.filter(z=>z.connectivity==="online").length,L=b.filter(z=>z.physicalInstalled&&!!z.hardwareBinding).length,I=r.filter(z=>(e.buildingDevicesByFloor.get(z.id)?.length??0)>0),h=I.filter(z=>e.edgeSyncByFloor[z.id]?.lastSyncedAt&&!e.edgeSyncByFloor[z.id]?.dirty).length,c=I.filter(z=>!!v.get(z.id)?.fttRecord).length,U=r.filter(z=>!v.get(z.id)?.deviceCount),W=new Map(l.map(z=>[z.id,No(e,z.id,v.get(z.id))])),F=r.filter(z=>W.get(z.id)?.curDelivery?.status==="delivered").length,j=r.filter(z=>W.get(z.id)?.curDelivery?.status==="frozen").length,ie=r.filter(z=>v.get(z.id)?.readyForFormalFreeze&&!W.get(z.id)?.curDelivery).length,ce=[];ie>0&&ce.push(`待冻结 ${ie} 层`),j>0&&ce.push(`待签收 ${j} 层`),F>0&&ce.push(`已交付 ${F} 层`);const xe=e.acceptanceFilter,re=xe==="active"?I:xe==="pending"?U:l,le=[["底图",f,r.length,"层"],["设备标记",$,b.length,"台"],["现场核验",L,b.length,"台"],["设备在线",y,b.length,"台"],["边缘同步",h,I.length,"层"],["全层自检",c,I.length,"层"],["签收交付",F,r.length,"层"]],Z=I.flatMap(z=>(e.buildingDevicesByFloor.get(z.id)??[]).flatMap(Q=>{const fe=Q.planPoint?!Q.hardwareBinding||!Q.physicalInstalled?"待绑定或复核":Q.connectivity!=="online"?"待恢复连接":"":"待标记";return fe?[{floor:z,device:Q,problem:fe}]:[]})),ae=I.find(z=>!W.get(z.id)?.curDelivery)??I.find(z=>W.get(z.id)?.curDelivery?.status==="frozen")??r[0],Me=()=>{if(!ae)return"";const z=a(ae.id),Q=(w,C)=>`<div class="dep-issue-line"><span>下一步 · ${a(u(ae.id))}</span><button class="pacom-btn pacom-btn--primary" ${C}>${a(w)}</button></div>`,fe=v.get(ae.id),P=W.get(ae.id)?.curDelivery;if(P?.status==="delivered")return"";if(P)return Q("查看交付快照",`data-open-snapshot="${a(P.batch.id)}"`);if(!n)return"";if(!fe.hasPlan||fe.blockers.some(w=>w.includes("边界")||w.includes("轮廓")))return Q("查看楼层配置",`data-matrix-nav="project_config" data-matrix-floor="${z}"`);if(fe.planAlert)return Q("核对换图点位",`data-matrix-nav="device_marking" data-matrix-floor="${z}"`);const G=Z.find(w=>w.floor.id===ae.id);return G?Q(`处理 ${G.device.name}`,`data-matrix-nav="device_marking" data-matrix-floor="${z}" data-matrix-device="${a(G.device.id)}"`):fe.deviceCount?fe.syncDirty?Q("检查边缘同步",`data-matrix-nav="device_network" data-matrix-floor="${z}"`):!fe.fttRecord&&e.canDiagnose?Q("执行全层自检",`data-floor-ftt="${z}"`):fe.readyForFormalFreeze?Q("冻结本层基线",`data-open-freeze-floor="${z}"`):"":Q("登记设备",`data-matrix-nav="device_marking" data-matrix-floor="${z}"`)},je=e.batchFttResult&&l.some(z=>z.id===e.batchFttResult?.floorId)&&!e.planChangeAlerts[e.batchFttResult.floorId]&&!e.edgeSyncByFloor[e.batchFttResult.floorId]?.dirty&&(e.batchFttResult.failed>0||e.floorFttRecords[e.batchFttResult.floorId])?e.batchFttResult:null;return`
    <div class="dep-review-toolbar"><span class="dep-range-summary">${new Set(l.map(z=>z.buildingId)).size} 栋楼宇 · ${l.length} 个楼层</span>${un("配置进度视图","progress-view",[["checks","配置进度"],["history","交付与签收"]],e.progressView)}</div>
    ${e.progressView==="checks"?`
    <div class="dep-progress-card"><h3>本期部署进度</h3><p class="pacom-row-sub">本期纳入 ${r.length} 层 · 暂缓 ${m} 层 · ${I.length} 层已有登记设备 · ${U.length} 层待登记</p>
    <div class="dep-progress-steps">${le.map(([z,Q,fe,P])=>`<div><span>${z}</span><strong>${fe?`${Q} / ${fe} ${P}`:"不适用"}</strong>${fe?`<progress aria-label="${z}" value="${Q}" max="${fe}"></progress>`:""}</div>`).join("")}</div>
    </div>
    ${e.viewScope.level==="floor"?Me():""}
    ${Z.length?`<section class="dep-section-card"><h3>待处理设备 <span class="pacom-row-sub">${Z.length} 台</span></h3>${Z.map(({floor:z,device:Q,problem:fe})=>`<button class="dep-blocker-row" data-matrix-nav="device_marking" data-matrix-floor="${a(z.id)}" data-matrix-device="${a(Q.id)}"><strong>${a(Q.name)}</strong><span>${a(u(z.id))} · ${fe}</span>${X("chevron-right",14)}</button>`).join("")}</section>`:""}
    ${je?`<div class="pacom-banner ${je.failed===0?"pacom-banner--ok":"pacom-banner--critical"}">
            <div class="pacom-banner-text">
              <span class="pacom-banner-title">最近全层自检（${e.isDemoMode?"演示模拟回读":"FTT"} ｜ ${a(je.floorName)} ｜ ${je.ranAt}）</span>
              <span class="pacom-banner-sub">通过 ${je.passed}/${je.total} 台${je.failedNames.length?` ｜ 异常：${a(je.failedNames.join("、"))}`:e.isDemoMode?" ｜ 演示环境验证通过，允许正式冻结":" ｜ 已完成状态回读与安全复位"}</span>
            </div>
            <button type="button" class="pacom-drawer-close" data-dismiss-ftt="1" aria-label="关闭自检提示">${X("x",14)}</button>
          </div>`:""}

    <section class="pacom-section">
      <div class="pacom-section-head">
        <div>
          <h2 class="pacom-section-title">楼层部署明细</h2>
          <span class="pacom-row-sub">${ce.length>0?`当前验收进展：${ce.join(" ｜ ")} ｜ `:""}选择楼层对应工序可继续配置。</span>
        </div>
        <div class="pacom-tabs" role="tablist" aria-label="验收楼层筛选">
          ${[["all","全部楼层",l.length],["active","已登记设备",I.length],["pending","待登记设备",U.length]].map(([z,Q,fe])=>`<button type="button" class="pacom-tab" role="tab" aria-selected="${xe===z}" id="dep-accept-tab-${z}" aria-controls="dep-accept-floor-panel" data-acc-filter="${z}">${Q} ${fe}</button>`).join("")}
        </div>
      </div>

          <div class="pacom-table-card" role="tabpanel" id="dep-accept-floor-panel" aria-labelledby="dep-accept-tab-${xe}">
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
                  ${re.length===0?'<tr><td colspan="7"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>当前筛选无楼层</strong><span>可切换至全部楼层，或在项目配置中添加楼宇和楼层。</span></div></td></tr>':re.map(z=>{const Q=e.buildingDevicesByFloor.get(z.id)??[],fe=t.zones.filter(N=>N.floorId===z.id),P=v.get(z.id),G=Q.some(N=>N.connectivity!=="online"&&!Rt(N)),w=G?"device_list":"device_network",C=W.get(z.id),B=C.curDelivery,V=e.buildingDeliveries.find(N=>N.floorId===z.id&&N.status!=="draft"),$e=C.label,x=C.cls,Y=o.deferredFloors&&!B;return`
                              <tr style="${P.deferred?"opacity:0.65;":""}">
                                <td>
                                  <div class="dep-matrix-floor-head">
                                    <strong>${a(u(z.id))}</strong>
                                    <span class="pacom-row-sub">${z.areaSqm?`${z.areaSqm} m²`:"待补面积"}</span>
                                  </div>
                                  ${C.currentVersionTag?`<div class="pacom-row-sub dep-nowrap">${a(C.currentVersionTag)}</div>`:V?`<div class="pacom-row-sub dep-nowrap">历史 ${a(V.versionTag)}</div>`:""}
                                </td>
                                <td>
                                  <button type="button" class="dep-matrix-btn" data-matrix-nav="project_config" data-matrix-floor="${a(z.id)}">
                                    <span class="pacom-dot ${P.planAlert?"pacom-dot--warning":P.hasPlan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                    <span>${P.planAlert?"换图待核对":P.hasPlan?`已传图 ｜ ${fe.length} 区`:"待传底图"}</span>
                                  </button>
                                </td>
                                <td>
                                  <button type="button" class="dep-matrix-btn" data-matrix-nav="device_marking" data-matrix-floor="${a(z.id)}">
                                    <span class="pacom-dot ${Q.length>0&&P.placedCount===Q.length&&!P.planAlert?"pacom-dot--online":Q.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                    <span>${Q.length>0?`${P.placedCount}/${Q.length}`:n?"登记设备":"暂无设备"}</span>
                                  </button>
                                </td>
                                <td>
                                  <button type="button" class="dep-matrix-btn" ${Q.length?"":"disabled"} data-matrix-nav="${w}" data-matrix-floor="${a(z.id)}" ${G?'data-matrix-offline="1"':""}>
                                    <span class="pacom-dot ${Q.length>0&&P.onlineCount===Q.length?"pacom-dot--online":Q.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                    <span>${Q.length>0?`${P.onlineCount}/${Q.length}`:"—"}</span>
                                  </button>
                                </td>
                                <td>
                                  <button type="button" class="dep-matrix-btn" ${Q.length?"":"disabled"} data-matrix-nav="device_list" data-matrix-floor="${a(z.id)}">
                                    <span class="pacom-dot ${Q.length>0&&P.boundVerifiedCount===Q.length?"pacom-dot--online":Q.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                    <span>${Q.length>0?`${P.boundVerifiedCount}/${Q.length}`:"—"}</span>
                                  </button>
                                </td>
                                <td>
                                  <span class="pacom-badge ${x}" title="${a(P.blockers.join("；"))}">${$e}</span>
                                </td>
                                <td>
                                  <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                    ${Y?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-toggle-defer-floor="${a(z.id)}" data-defer-next="${P.deferred?"0":"1"}" ${n?"":'disabled title="当前角色为只读权限"'}>${P.deferred?"恢复纳入":"暂缓本期"}</button>`:""}
                                    ${!P.deferred&&Q.length>0?`
                                        <button type="button" class="pacom-btn pacom-btn--sm" data-floor-ftt="${a(z.id)}" ${!n||!e.canDiagnose||P.blockers.some(N=>!N.includes("FTT"))?`disabled title="${a(P.blockers.filter(N=>!N.includes("FTT")).join("、")||"当前无法执行自检")}"`:""}>自检</button>
                                        ${B?.status==="delivered"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${a(B.batch.id)}">查看交付</button>`:B?.status==="frozen"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${a(B.batch.id)}">${ua(e,B.batch).canSignOff&&o.signOffDelivery?"去签收":"查看快照"}</button>`:`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-freeze-floor="${a(z.id)}" ${n?"":'disabled title="当前角色为只读权限"'}>${P.readyForFormalFreeze?"冻结":"留档"}</button>`}`:""}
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
          ${Xt("冻结、留档与签收说明","存在待补项时仅可保存「阶段留档」；本期楼层完成底图、点位、绑定、连通、同步及逐台自检后可生成「已冻结」正式基线；正式基线可查看逐设备不可变快照并由接收方执行「签收交付（已交付）」。")}
        </h2>
        <span class="pacom-row-sub">当前范围 ${d.length} 条记录</span>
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
              ${d.length===0?'<tr><td colspan="6"><div class="pacom-empty-state" style="padding:28px 16px;"><strong>当前范围暂无交付冻结或阶段留档记录</strong><span>完成设备核验与全层自检后，可从配置进度冻结当前楼层。</span></div></td></tr>':d.map(z=>{const Q=u(z.floorId),fe=ua(e,z),P=e.deliverySnapshotMetaMap[z.id];return`
                          <tr style="${fe.superseded?"opacity:0.72;":""}">
                            <td>
                              <div style="font-weight:450;">${a(z.versionTag)}</div>
  
                            </td>
                            <td>${a(Q)}</td>
                            <td><strong>${z.verifiedCount}</strong> / ${z.deviceCount} 台</td>
                            <td>
                              <div>${a(z.frozenBy)}${fe.isRejected&&P?.rejectedBy?` → ${a(P.rejectedBy)}退回`:""}</div>
                              <div class="pacom-row-sub">${a(z.note??"—")}</div>
                            </td>
                            <td><span class="pacom-badge ${fe.badgeCls}">${fe.badgeLabel}</span><div class="pacom-row-sub">${fe.actionLabel} · ${a(fe.validityLabel)}</div>${z.status==="frozen"&&(fe.missingEvidence||fe.superseded)?"<strong>历史冻结 · 当前不可签收</strong>":""}</td>
                            <td>
                              <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                ${fe.canSignOff&&o.signOffDelivery?`<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" data-open-snapshot="${a(z.id)}">去签收</button>`:`<button type="button" class="pacom-btn pacom-btn--sm" data-open-snapshot="${a(z.id)}">${z.status==="delivered"?"查看交付":"查看快照"}</button>`}
                              </div>
                            </td>
                          </tr>`}).join("")}
            </tbody>
          </table>
        </div>
      </div>
    </section>`}
  `}function yo(e,t){if(!(t instanceof HTMLElement)||!e.contains(t))return;const n=[...t.attributes].find(l=>l.name==="name"||l.name.startsWith("data-"))??[...t.attributes].find(l=>["id","aria-label","type"].includes(l.name));if(!n)return;const o=`${t.localName}[${CSS.escape(n.name)}="${CSS.escape(n.value)}"]`;return{selector:o,index:[...e.querySelectorAll(o)].indexOf(t)}}function zn(e,t){const n=t&&e.querySelectorAll(t.selector)[t.index];return!n||n.matches(":disabled")||!n.getClientRects().length?!1:(n.focus({preventScroll:!0}),n===document.activeElement)}const Ys='button[role="tab"]:not(:disabled)';function Xs(e){for(const t of e.querySelectorAll('[role="tablist"]')){const n=[...t.querySelectorAll(Ys)],o=u=>n.forEach(d=>{d.tabIndex=d===u?0:-1}),l=n.find(u=>u.getAttribute("aria-selected")==="true")??n[0];o(l),t.addEventListener("focusout",u=>{(!(u.relatedTarget instanceof Node)||!t.contains(u.relatedTarget))&&o(l)}),t.addEventListener("keydown",u=>{const d=n.indexOf(u.target);if(d<0||u.altKey||u.ctrlKey||u.metaKey)return;let v;switch(u.key){case"ArrowLeft":v=(d+n.length-1)%n.length;break;case"ArrowRight":v=(d+1)%n.length;break;case"Home":v=0;break;case"End":v=n.length-1;break;default:return}u.preventDefault(),o(n[v]),n[v]?.focus()})}}function Js(e){const t=new Map,n=()=>[...e.querySelectorAll("dialog[data-modal-scrim], dialog[data-lightbox-scrim]")],o=l=>l?.getAttribute("aria-label")??"";return function(){const u=n().filter($=>$.open),d=u.at(-1),v=document.activeElement,r=yo(d??e,v),m=v?.closest('[role="tab"]')?.closest('[role="tablist"]')?.getAttribute("aria-label"),f=v?.closest("[popover]")?.id,b=f?yo(e,e.querySelector(`[popovertarget="${CSS.escape(f)}"]`)):void 0;return function(){if(!e.isConnected)return;const y=n(),L=y.at(-1),I=d&&!y.some(c=>o(c)===o(d)),h=I?t.get(o(d)):void 0;for(const c of u)y.some(U=>o(U)===o(c))||t.delete(o(c));L&&!u.some(c=>o(c)===o(L))&&t.set(o(L),b??r);for(const c of y)u.some(U=>o(U)===o(c))&&c.setAttribute("data-redrawn",""),c.showModal();if(L){if(I&&zn(L,h)||o(L)===o(d)&&zn(L,r))return;(L.querySelector('[autofocus], input:not(:disabled):not([type="hidden"]):not([type="file"]):not([type="checkbox"]):not([type="radio"]), select:not(:disabled), textarea:not(:disabled)')??L.querySelector("button:not(:disabled)"))?.focus({preventScroll:!0})}else I?zn(e,h)||(e.querySelector("[data-open-new-proj]:not(:disabled)")??e.querySelector("[data-project-config-heading]")??e.querySelector('.pacom-unified-item[aria-current="true"]'))?.focus({preventScroll:!0}):m&&e.querySelector(`[role="tablist"][aria-label="${CSS.escape(m)}"]`)?.querySelector('[role="tab"][aria-selected="true"]')?.focus({preventScroll:!0})}}}function Qs(e,t){const n=[...t.querySelectorAll("dialog:modal")].at(-1);if(!n||e.key!=="Tab")return;const o=[...n.querySelectorAll("button, input, select, textarea, a[href], summary, [tabindex]")].filter(d=>d.tabIndex>=0&&!d.matches(":disabled")&&d.getClientRects().length&&getComputedStyle(d).visibility==="visible"),l=o[0],u=o.at(-1);(!n.contains(document.activeElement)||document.activeElement===(e.shiftKey?l:u))&&(e.preventDefault(),(e.shiftKey?u:l)?.focus())}function da(e,t){return e==="roof"?{kind:e,level:pt.roofLevel,name:"RF"}:e==="below"?{kind:e,level:-t,name:`B${t}`}:{kind:e,level:t,name:`${t}F`}}function $o(e){if(e==="RF")return da("roof",pt.roofLevel);const t=/^(\d+)F$/.exec(e),n=/^B(\d+)$/.exec(e),o=t??n;if(!o)return null;const l=Number(o[1]),u=t?"above":"below";return!Number.isSafeInteger(l)||l<1||l>pt[u]?null:da(u,l)}function mn(e){if(e.floorMode!=="whole"&&e.floorMode!=="selected")return{ok:!1,field:"floorMode",error:"请选择整栋或指定楼层。"};const t=[];if(e.floorMode==="whole"){const n=e.above.trim(),o=e.below.trim();if(!/^\d+$/.test(n)||Number(n)>pt.above)return{ok:!1,field:"above",error:`地上层数请填写 0–${pt.above} 的整数；仅管理地下楼层时填 0。`};if(o&&(!/^\d+$/.test(o)||Number(o)>pt.below))return{ok:!1,field:"below",error:`地下层数请填写 0–${pt.below} 的整数，未填写表示无地下楼层。`};for(let l=1;l<=Number(n);l+=1)t.push(da("above",l));for(let l=1;l<=Number(o);l+=1)t.push(da("below",l));if(e.hasRoof&&t.push(da("roof",pt.roofLevel)),!t.length)return{ok:!1,field:"above",error:"请至少设置一个地上、地下或屋顶楼层。"}}else{const n=e.selectedFloors.normalize("NFKC").trim().toUpperCase();if(!n)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"};if(n.length>4096)return{ok:!1,field:"selectedFloors",error:"楼层输入过长，请缩短后重试。"};const l=n.replace(/\s*[-~～—–至]\s*/g,"-").split(/[\s,，、;；]+/).filter(Boolean);if(l.length>pt.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${pt.total} 个楼层。`};const u=new Set;for(const d of l){const v=d.split("-"),r=$o(v[0]??""),m=v.length===2?$o(v[1]??""):null;if(!r||v.length>2||v.length===2&&(!m||r.kind!==m.kind||r.kind==="roof"))return{ok:!1,field:"selectedFloors",error:`“${d}”不是有效楼层。支持 1F–${pt.above}F、B1–B${pt.below}、RF；范围请使用同类楼层，如 7F-9F。`};const f=[];if(m){const b=Math.min(Math.abs(r.level),Math.abs(m.level)),$=Math.max(Math.abs(r.level),Math.abs(m.level));for(let y=b;y<=$;y+=1)f.push(da(r.kind,y))}else f.push(r);for(const b of f){if(u.has(b.name))return{ok:!1,field:"selectedFloors",error:`楼层 ${b.name} 重复，请删除重复项或重叠范围。`};u.add(b.name),t.push(b)}if(t.length>pt.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${pt.total} 个楼层。`}}if(!t.length)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"}}return t.sort((n,o)=>n.level-o.level),{ok:!0,floors:t,aboveFloors:Math.max(0,...t.filter(n=>n.kind==="above").map(n=>n.level)),belowFloors:Math.max(0,...t.filter(n=>n.kind==="below").map(n=>-n.level)),hasRoof:t.some(n=>n.kind==="roof")}}function St(e){return e?`<div class="dep-modal-error" role="alert">${a(e)}</div>`:""}function Vo(e){if(!e.floorMode)return'<span class="pacom-row-sub">选择管理范围后，预览将创建的楼层。</span>';const t=mn(e);return t.ok?`<span class="dep-field-label">将创建 ${t.floors.length} 个楼层</span>
    <div class="pacom-row-sub" style="overflow-wrap:anywhere; max-height:112px; overflow-y:auto;">${a(t.floors.map(n=>n.name).join("、"))}</div>`:`<span class="pacom-row-sub">${a(t.error)}</span>`}const wo=new WeakSet;function el(e){if(!e.matches("[data-create-bld]")||wo.has(e))return;wo.add(e);const t=l=>e.querySelector(`[name="${l}"]`)?.value??"",n=()=>{const l=e.querySelector('[name="bFloorMode"]:checked')?.value,u=l==="whole"||l==="selected"?l:"",d=e.dataset.floorPlanReadonly==="true",v={floorMode:u,above:t("bAbove"),below:t("bBelow"),hasRoof:e.querySelector('[name="bRoof"]')?.checked??!1,selectedFloors:t("bSelectedFloors")};e.querySelectorAll("[data-project-floor-panel]").forEach($=>{const y=$.dataset.projectFloorPanel===u;$.hidden=!y,$.querySelectorAll("input").forEach(L=>{L.disabled=d||!y,L.required=y&&(L.name==="bAbove"||L.name==="bSelectedFloors"),L.removeAttribute("aria-invalid")})});const r=mn(v);if(!r.ok&&u){const $={floorMode:"bFloorMode",above:"bAbove",below:"bBelow",selectedFloors:"bSelectedFloors"}[r.field];e.querySelector(`[name="${$}"]`)?.setAttribute("aria-invalid","true")}const m=e.querySelector("[data-project-floor-preview]"),f=Vo(v);m&&m.innerHTML!==f&&(m.innerHTML=f);const b=e.querySelector("[data-project-floor-submit]");b&&(b.disabled=d||!r.ok)},o=l=>{l.target instanceof HTMLInputElement&&l.target.matches("[data-project-floor-input]")&&n()};e.addEventListener("input",o),e.addEventListener("change",o),n()}function tl(e){const{tree:t,canEdit:n,caps:o}=e,l=[],u=t.projects.find(r=>r.id===e.activeProjectId)??t.projects[0]??null,d=t.buildings.find(r=>r.id===e.activeBuildingId)??(u?t.buildings.find(r=>r.projectId===u.id):null)??null;if(e.showNewProjectModal){const r=e.projFormDraft;l.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新建项目">
        <form class="dep-modal-card" data-create-project="1">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新建项目</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${X("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${St(e.modalError)}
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
              <label class="dep-field"><span class="dep-field-label">项目名称（必填）</span><input class="pacom-input" name="pName" autofocus placeholder="如：广实3号园" value="${a(r?.name??"")}" required /></label>
              <label class="dep-field"><span class="dep-field-label">所在城市（选填）</span><input class="pacom-input" name="pCity" value="${a(r?.city??"")}" /></label>
              <label class="dep-field" style="grid-column:span 2;"><span class="dep-field-label">详细地址</span><input class="pacom-input" name="pAddr" placeholder="街道与门牌号" value="${a(r?.address??"")}" /></label>
              <label class="dep-field"><span class="dep-field-label">经度 (Lng)</span><input class="pacom-input" name="pLng" type="number" step="0.0001" min="-180" max="180" placeholder="如：113.3824" value="${a(r?.lng??"")}" /></label>
              <label class="dep-field"><span class="dep-field-label">纬度 (Lat)</span><input class="pacom-input" name="pLat" type="number" step="0.0001" min="-90" max="90" placeholder="如：23.0652" value="${a(r?.lat??"")}" /></label>
            </div>
            <span class="pacom-row-sub">经纬度可同时留空稍后补齐，或成对填写合法坐标。</span>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!n||!o.spatial||!r?.name.trim()?"disabled":""}>创建项目</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(e.showEditProjectModal&&u){const r=e.projFormDraft,f=t.buildings.filter(b=>b.projectId===u.id).reduce((b,$)=>b+e.sortedBuildingFloors($.id).reduce((y,L)=>y+(e.buildingDevicesByFloor.get(L.id)?.length??0),0),0);l.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="编辑项目">
        <form class="dep-modal-card" data-save-project="${a(u.id)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">编辑项目：${a(u.name)}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${X("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${St(e.modalError)}
            <div style="display:flex; align-items:center; gap:14px; padding:12px; border-radius:12px; background:var(--pacom-surface-primary); box-shadow:inset 0 0 0 var(--hw) var(--pacom-border-subtle);">
              <img src="${a(u.imageUrl??"./media/gzlab.jpg")}" alt="${a(u.name)}" style="width:84px; height:54px; object-fit:cover; border-radius:8px;" />
              <div style="flex:1; min-width:0;">
                <div style="font-size:14px; font-weight:450;">项目封面图</div>
                <div class="pacom-row-sub">用于空间总览的园区俯瞰展示</div>
              </div>
              <label class="pacom-btn pacom-btn--sm" style="cursor:${!n||!o.spatial?"not-allowed":"pointer"}; opacity:${!n||!o.spatial?"0.45":"1"};">
                <span>更换封面</span>
                <input type="file" name="projCoverUpload" accept="image/*" data-upload-proj="${a(u.id)}" style="display:none;" ${!n||!o.spatial?"disabled":""} />
              </label>
            </div>
            <div class="dep-param-grid">
              <label class="dep-field"><span class="dep-field-label">项目名称</span><input class="pacom-input" name="pName" value="${a(r?.name??u.name)}" required ${n?"":"disabled"} /></label>
              <label class="dep-field"><span class="dep-field-label">所在城市</span><input class="pacom-input" name="pCity" value="${a(r?.city??u.city??"")}" ${n?"":"disabled"} /></label>
              <label class="dep-field" style="grid-column:span 2;"><span class="dep-field-label">详细地址</span><input class="pacom-input" name="pAddr" value="${a(r?.address??u.address??"")}" ${n?"":"disabled"} /></label>
              <label class="dep-field"><span class="dep-field-label">经度 (Lng)</span><input class="pacom-input" name="pLng" type="number" step="0.0001" min="-180" max="180" value="${a(r?r.lng:u.location?.lng??"")}" ${n?"":"disabled"} /></label>
              <label class="dep-field"><span class="dep-field-label">纬度 (Lat)</span><input class="pacom-input" name="pLat" type="number" step="0.0001" min="-90" max="90" value="${a(r?r.lat:u.location?.lat??"")}" ${n?"":"disabled"} /></label>
            </div>
          </div>
          <div class="dep-modal-foot">
            <button type="button" class="pacom-btn pacom-btn--danger" data-delete-proj="${a(u.id)}" ${!n||!o.spatial||f>0?`disabled title="${f>0?`包含 ${f} 台运行中设备，请先解绑后再删除`:"当前角色只读"}"`:""}>删除项目</button>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!n||!o.spatial?"disabled":""}>保存更改</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(e.showNewBuildingModal&&u){const r=e.bldFormDraft,m={floorMode:r?.floorMode??"",above:r?.above??"",below:r?.below??"",hasRoof:r?.hasRoof??!1,selectedFloors:r?.selectedFloors??""},f=n&&o.createBuilding,b=f?"":"disabled",$=f&&m.floorMode==="whole"?"":"disabled",y=f&&m.floorMode==="selected"?"":"disabled";l.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新建楼宇">
        <form class="dep-modal-card" data-create-bld="${a(u.id)}" data-floor-plan-readonly="${!f}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新建楼宇（${a(u.name)}）</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${X("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${St(e.modalError)}
            <div style="display:flex; align-items:center; gap:14px; padding:10px 12px; border-radius:12px; background:var(--pacom-surface-primary); box-shadow:inset 0 0 0 var(--hw) var(--pacom-border-subtle);">
              ${e.newBldImageDataUrl?`<img src="${a(e.newBldImageDataUrl)}" alt="楼宇外观预览" style="width:68px; height:48px; object-fit:contain; border-radius:8px; background:#ffffff;" />`:""}
              <div style="flex:1; min-width:0;">
                <div style="font-size:14px; font-weight:450;">楼宇外观 / 白模图（选填）</div>
                <div class="pacom-row-sub">支持透明 PNG / WebP / JPG</div>
              </div>
              <label class="pacom-btn pacom-btn--sm" style="cursor:${f?"pointer":"not-allowed"}; opacity:${f?"1":"0.45"};">
                <span>${e.newBldImageDataUrl?"更换":"上传"}</span>
                <input type="file" name="newBldImg" accept="image/*" data-stage-new-bld-img="1" style="display:none;" ${b} />
              </label>
            </div>
            <div class="dep-param-grid">
              <label class="dep-field"><span class="dep-field-label">楼宇名称</span><input class="pacom-input" name="bName" placeholder="如：G栋" value="${a(r?.name??"")}" required ${b} /></label>
              <label class="dep-field"><span class="dep-field-label">总建筑面积（m²，选填）</span><input class="pacom-input" name="bArea" type="number" min="0.1" step="0.1" placeholder="填写实际建筑面积" value="${a(r?.area??"")}" ${b} /></label>
            </div>
            <fieldset style="border:0; margin:0; padding:0; min-width:0;">
              <legend class="dep-field-label" style="padding:0; margin-bottom:10px;">管理范围</legend>
              <div style="display:flex; align-items:center; gap:24px; flex-wrap:wrap; font-size:14px;">
                <label style="display:inline-flex; align-items:center; gap:8px; cursor:pointer;"><input type="radio" name="bFloorMode" value="whole" data-project-floor-input="1" ${m.floorMode==="whole"?"checked":""} required ${b} />整栋</label>
                <label style="display:inline-flex; align-items:center; gap:8px; cursor:pointer;"><input type="radio" name="bFloorMode" value="selected" data-project-floor-input="1" ${m.floorMode==="selected"?"checked":""} required ${b} />指定楼层</label>
              </div>
            </fieldset>
            <div data-project-floor-panel="whole" ${m.floorMode==="whole"?"":"hidden"}>
              <div class="dep-param-grid">
                <label class="dep-field"><span class="dep-field-label">地上层数</span><input class="pacom-input" name="bAbove" type="number" min="0" max="${pt.above}" step="1" placeholder="填写实际层数" value="${a(m.above)}" data-project-floor-input="1" aria-describedby="new-building-floor-preview" ${m.floorMode==="whole"?"required":""} ${$} /></label>
                <label class="dep-field"><span class="dep-field-label">地下层数（选填）</span><input class="pacom-input" name="bBelow" type="number" min="0" max="${pt.below}" step="1" placeholder="留空表示无地下楼层" value="${a(m.below)}" data-project-floor-input="1" aria-describedby="new-building-floor-preview" ${$} /></label>
              </div>
              <label style="display:inline-flex; align-items:center; gap:8px; margin-top:12px; font-size:14px; cursor:pointer;"><input type="checkbox" name="bRoof" data-project-floor-input="1" ${m.hasRoof?"checked":""} ${$} />包含屋顶层（RF）</label>
            </div>
            <div data-project-floor-panel="selected" ${m.floorMode==="selected"?"":"hidden"}>
              <label class="dep-field"><span class="dep-field-label">管理楼层</span><input class="pacom-input" name="bSelectedFloors" value="${a(m.selectedFloors)}" placeholder="如：7F、9F 或 B1、7F-9F、RF" maxlength="4096" data-project-floor-input="1" aria-describedby="new-building-floor-format new-building-floor-preview" ${m.floorMode==="selected"?"required":""} ${y} /></label>
              <span id="new-building-floor-format" class="pacom-row-sub">可只填一层；多个楼层用顿号或逗号分隔，连续楼层可写为 7F-9F。</span>
            </div>
            <div id="new-building-floor-preview" data-project-floor-preview="1" role="status" aria-live="polite" aria-atomic="true" style="display:grid; gap:4px;">${Vo(m)}</div>
            <label class="dep-field"><span class="dep-field-label">地上标准层面积（m²，选填）</span><input class="pacom-input" name="bStdFloorArea" type="number" min="0.1" step="0.1" placeholder="仅预填本次创建的地上楼层" value="${a(r?.stdFloorArea??"")}" ${b} /></label>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" data-project-floor-submit="1" ${!f||!mn(m).ok?"disabled":""}>创建楼宇</button>
            </div>
          </div>
        </form>
      </dialog>`)}const v=e.editingBuildingId?t.buildings.find(r=>r.id===e.editingBuildingId)??null:null;if(v){const r=e.sortedBuildingFloors(v.id),m=v.managedFloorMode==="selected",f=r.reduce(($,y)=>$+(e.buildingDevicesByFloor.get(y.id)?.length??0),0),b=pn(v,r);l.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="编辑楼宇">
        <form class="dep-modal-card" data-save-building="${a(v.id)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">编辑楼宇：${a(v.name)}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${X("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${St(e.modalError)}
            <div style="display:flex; align-items:center; gap:14px; padding:12px; border-radius:12px; background:var(--pacom-surface-primary); box-shadow:inset 0 0 0 var(--hw) var(--pacom-border-subtle);">
              <img src="${a(v.imageUrl??"./media/building-e.webp")}" alt="${a(v.name)}" style="width:72px; height:54px; object-fit:contain; border-radius:8px; background:#ffffff;" />
              <div style="flex:1; min-width:0;">
                <div style="font-size:14px; font-weight:450;">楼宇外观 / 白模图</div>
                <div class="pacom-row-sub">支持透明 PNG / WebP / JPG</div>
              </div>
              <label class="pacom-btn pacom-btn--sm" style="cursor:${!n||!o.spatial?"not-allowed":"pointer"}; opacity:${!n||!o.spatial?"0.45":"1"};">
                <span>替换图片</span>
                <input type="file" name="bldImgUpload" accept="image/*" data-upload-bld="${a(v.id)}" style="display:none;" ${!n||!o.spatial?"disabled":""} />
              </label>
            </div>
            <div class="dep-param-grid">
              <label class="dep-field"><span class="dep-field-label">楼宇名称</span><input class="pacom-input" name="bName" value="${a(v.name)}" required ${n?"":"disabled"} /></label>
              <label class="dep-field"><span class="dep-field-label">总建筑面积 (m²)</span><input class="pacom-input" name="bArea" type="number" step="0.1" value="${a(v.areaSqm??"")}" placeholder="选填" ${n?"":"disabled"} /></label>
              ${m?"":`
                <label class="dep-field"><span class="dep-field-label">规划地上层数</span><input class="pacom-input" name="bAbove" type="number" min="0" max="${pt.above}" value="${v.aboveFloors}" ${n?"":"disabled"} /></label>
                <label class="dep-field"><span class="dep-field-label">规划地下层数</span><input class="pacom-input" name="bBelow" type="number" min="0" max="${pt.below}" value="${v.belowFloors}" ${n?"":"disabled"} /></label>
              `}
            </div>
            <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap;">
              ${m?'<span class="pacom-row-sub">指定楼层由本栋楼层清单维护。</span>':`<label style="display:inline-flex; align-items:center; gap:8px; font-size:14px; cursor:pointer;"><input type="checkbox" name="bRoof" ${v.hasRoof?"checked":""} ${n?"":"disabled"} />含屋面层 (RF)</label>`}
              ${b.length>0?`<button type="button" class="pacom-btn pacom-btn--sm" data-fill-missing-floors="${a(v.id)}" ${!n||!o.spatial?"disabled":""}>一键补齐缺失 ${b.length} 层</button>`:`<span class="pacom-row-sub">已建 ${r.length} 个楼层</span>`}
            </div>
          </div>
          <div class="dep-modal-foot">
            <button type="button" class="pacom-btn pacom-btn--danger" data-delete-building="${a(v.id)}" ${!n||!o.spatial||f>0?`disabled title="${f>0?"包含运行中设备，请先解绑后再删除":"当前角色只读"}"`:""}>删除楼宇</button>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!n||!o.spatial?"disabled":""}>保存更改</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(e.showNewFloorModal&&d){const r=e.floorFormDraft;l.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新增楼层">
        <form class="dep-modal-card dep-modal-card--sm" data-create-floor="${a(d.id)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新增楼层（${a(d.name)}）</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${X("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${St(e.modalError)}
            <div class="dep-param-grid">
              <label class="dep-field"><span class="dep-field-label">楼层名称</span><input class="pacom-input" name="fName" placeholder="如：23F / B1 / RF" value="${a(r?.name??"")}" required /></label>
              <label class="dep-field"><span class="dep-field-label">建筑面积 (m²)</span><input class="pacom-input" name="fArea" type="number" step="0.1" placeholder="选填" value="${a(r?.area??"")}" /></label>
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
      </dialog>`)}if(e.showBatchModal&&d){const r=e.sortedBuildingFloors(d.id),{counts:m,duplicates:f,missing:b,ready:$}=Do(e.pendingBatchUploads,r),y=m.size,L=f.size>0,I=Array.from(m.keys()).filter(h=>!!r.find(c=>c.id===h)?.plan).length;l.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="批量导入平面底图">
        <div class="dep-modal-card dep-modal-card--wide">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">批量导入楼层图</h3><span class="pacom-row-sub">${a(e.tree.projects.find(h=>h.id===d.projectId)?.name??"")} / ${a(d.name)}</span>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${X("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${St(e.modalError)}
            <div class="dep-upload-drop" data-batch-dropzone="${a(d.id)}" style="padding:22px; flex-direction:column; align-items:center; text-align:center; gap:8px; ${e.batchDropActive?"border-color:var(--pacom-accent-solid); background:var(--pacom-accent-soft);":""}">
              <strong style="font-size:14px; font-weight:450;">拖拽多张平面图到此区域，或点击选择文件</strong>
              <span class="pacom-row-sub">自动识别 01F、02F平面、首层、屋面、RF、地下室B1 等中英文文件名，支持手动调整目标楼层</span>
              <label class="pacom-btn" style="cursor:${!n||!o.spatial?"not-allowed":"pointer"}; margin-top:4px; opacity:${!n||!o.spatial?"0.45":"1"};">
                <span>选择多张图片</span>
                <input type="file" name="batchFloorPlans" accept="image/*" multiple data-batch-upload-floors="${a(d.id)}" class="dep-file-input" aria-label="选择多张楼层图" ${e.batchBusy||!n||!o.spatial?"disabled":""} />
              </label>
            </div>
            ${L?`<div class="pacom-banner pacom-banner--critical" style="padding:10px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">检测到 ${f.size} 个目标楼层被多张文件重复匹配</span>
                       <span class="pacom-banner-sub">每个楼层仅允许导入 1 张底图，请移除重复项或指定其他楼层后再导入。</span>
                     </div>
                   </div>`:I>0?`<div class="pacom-banner" style="padding:10px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">其中 ${I} 个目标楼层已有底图，导入后将升级底图版本</span>
                         <span class="pacom-banner-sub">已关联设备的楼层将保留硬件绑定并标记「换图待核对」。</span>
                       </div>
                     </div>`:""}
            ${e.pendingBatchUploads.length>0?`<div style="display:flex; flex-direction:column; gap:8px;">
                    <div class="pacom-row-sub" role="status">已匹配 ${y} 层 · 待选 ${b} 张 · 重复 ${f.size} 层</div>
                    <div style="display:grid; grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:8px;">
                      ${e.pendingBatchUploads.map(h=>{const c=!!(h.matchedFloorId&&f.has(h.matchedFloorId)),U=h.matchedFloorId?!!r.find(W=>W.id===h.matchedFloorId)?.plan:!1;return`
                          <div class="pacom-receipt-item" style="padding:8px 10px; gap:8px; ${c?"box-shadow:inset 0 0 0 1px var(--pacom-status-critical);":""}">
                            <div style="min-width:0; flex:1;">
                              <div style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:14px;" title="${a(h.file.name)}">${a(h.file.name)}</div>
                              ${c?'<span class="pacom-row-sub" style="color:var(--pacom-status-critical);">目标层重复，请改选或移除</span>':U?'<span class="pacom-row-sub">将覆盖已有底图</span>':h.matchedFloorId?"新底图":"待选目标楼层"}
                            </div>
                            <select class="pacom-select" name="overrideFloor_${a(h.id)}" style="width:104px; flex:none;" ${e.batchBusy?"disabled":""} data-batch-override-floor="${a(h.id)}" aria-label="指定目标楼层">
                              <option value="">未分配</option>
                              ${r.map(W=>`<option value="${a(W.id)}" ${h.matchedFloorId===W.id?"selected":""}>${a(W.name)}</option>`).join("")}
                            </select>
                            <button type="button" class="pacom-btn pacom-btn--ghost" data-remove-batch-file="${a(h.id)}" ${e.batchBusy?"disabled":""}>移除</button>
                            ${h.error?`<span role="alert">${a(h.error)}</span>`:""}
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
      </dialog>`)}if(e.copyZoneSourceFloorId&&d){const r=t.floors.find(f=>f.id===e.copyZoneSourceFloorId),m=e.sortedBuildingFloors(d.id).filter(f=>f.id!==e.copyZoneSourceFloorId);r&&m.length>0&&l.push(`
        <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="复用功能区至其他楼层">
          <div class="dep-modal-card">
            <div class="dep-modal-head">
              <h3 class="dep-modal-title">复用 ${a(r.name)} 功能区至其他楼层</h3>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${X("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${St(e.modalError)}
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                <span class="pacom-row-sub">复用名称和类型，目标层需单独绘制轮廓。已选 ${e.copyTargetFloorIds.size} 层。</span>
                <div style="display:flex; gap:6px;">
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="empty">空白地上层</button>
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="above">全部地上层</button>
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="clear">清空</button>
                </div>
              </div>
              <div style="display:flex; flex-wrap:wrap; gap:8px;">
                ${m.map(f=>{const b=e.copyTargetFloorIds.has(f.id),$=t.zones.filter(y=>y.floorId===f.id).length;return`
                      <label class="pacom-btn pacom-btn--sm" style="cursor:pointer; ${b?"box-shadow:0 0 0 1.5px var(--pacom-accent-solid);":""}">
                        <input type="checkbox" name="copyFloor_${a(f.id)}" data-copy-target-floor="${a(f.id)}" ${b?"checked":""} style="margin:0;" />
                        <span>${a(f.name)}${$>0?` (${$}区)`:""}</span>
                      </label>`}).join("")}
              </div>
            </div>
            <div class="dep-modal-foot">
              <span></span>
              <div style="display:flex; gap:8px;">
                <button type="button" class="pacom-btn" data-close-modals="1">取消</button>
                <button type="button" class="pacom-btn pacom-btn--primary" data-confirm-copy-zones="${a(r.id)}" ${e.copyTargetFloorIds.size===0||!n||!o.spatial?"disabled":""}>确认复制（${e.copyTargetFloorIds.size} 层）</button>
              </div>
            </div>
          </div>
        </dialog>`)}if(e.showNewDevModal){const r=t.zones.filter(m=>m.floorId===e.activeFloorId);l.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新增设备">
        <form class="dep-modal-card" data-create-dev="1">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新增设备</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${X("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${St(e.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">设备名称</span>
              <input class="pacom-input" name="devName" placeholder="如：703 会议室三控面板" required />
            </label>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">设备类型</span>
                <select class="pacom-select" name="devPreset">${Rn.map(m=>`<option value="${m.key}">${m.label}</option>`).join("")}</select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">所属功能区</span>
                <select class="pacom-select" name="devZone">
                  <option value="">暂不分配</option>
                  ${r.map(m=>`<option value="${a(m.id)}">${a(m.name)}</option>`).join("")}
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
      </dialog>`)}if(e.groupModal){const r=e.groupModal.mode==="edit"&&e.groupModal.groupId?e.groups.find(c=>c.id===e.groupModal.groupId)??null:null,m=e.groupModal.track,f=On[m],b=f.includes(e.groupModal.draftType)?e.groupModal.draftType:f[0],$=new Set(e.groupModal.draftMemberIds),y=m==="mesh_auto"?e.floorDevices.filter(c=>c.category==="gateway"):[],L=new Set(y.map(c=>c.id));m==="mesh_auto"&&L.forEach(c=>$.add(c));const I=m==="mesh_auto"?e.floorDevices.filter(c=>Rt(c)&&c.category!=="gateway"):e.floorDevices,h=m==="mesh_auto"&&b.includes("灯")&&!I.some(c=>c.category==="lighting"&&$.has(c.id));l.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${r?"编辑设备分组":"新建设备分组"}">
        <form class="dep-modal-card" data-save-group="${a(r?.id??"")}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${r?"编辑设备分组":"新建设备分组"}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${X("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${St(e.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">分组名称</span>
              <input class="pacom-input" name="gName" data-group-draft-name="1" placeholder="如：7F 西侧办公区联动组" value="${a(e.groupModal.draftName)}" required />
            </label>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">运行模式</span>
                <select class="pacom-select" name="gTrack" data-group-modal-track="1">
                  <option value="mesh_auto" ${m==="mesh_auto"?"selected":""}>端侧 Mesh 自治组</option>
                  <option value="cloud_biz" ${m==="cloud_biz"?"selected":""}>云端业务分组</option>
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">分组类别</span>
                <select class="pacom-select" name="gType" data-group-draft-type="1">
                  ${f.map(c=>`<option value="${c}" ${b===c?"selected":""}>${c}</option>`).join("")}
                </select>
              </label>
            </div>
            ${m==="mesh_auto"?`<div class="pacom-receipt-item" style="padding:8px 12px;">
                     <span style="font-size:13px;">
                       <strong>基础设施网关</strong>
                       <span class="pacom-row-sub"> ｜ ${y.length>0?a(y.map(c=>c.name).join("、")):"本层暂未登记边缘网关"}</span>
                     </span>
                     <span class="pacom-badge pacom-badge--accent">自动同步</span>
                     ${y.map(c=>`<input type="hidden" name="gMemberIds" value="${a(c.id)}" />`).join("")}
                   </div>`:""}
            ${h?`<div class="pacom-banner" style="padding:9px 12px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title" style="font-size:13px;">当前未勾选照明执行设备（驱动器 / 开关面板）</span>
                       <span class="pacom-banner-sub">灯光联动组至少需勾选 1 台照明执行端才可创建；可点击下方「一键勾选本层照明与传感」。</span>
                     </div>
                   </div>`:""}
            <div class="dep-field">
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                <span class="dep-field-label">
                  <span>选择末端成员（可选 ${I.length} 台）</span>
                  ${Xt("分组成员规则","端侧蓝牙 Mesh 自治组会自动将边缘网关纳入同步基础设施，此处只需勾选末端传感与执行设备；云端业务分组可自由混选本层所有设备。")}
                </span>
                ${m==="mesh_auto"&&I.some(c=>c.category==="lighting"||c.category==="sensor")?'<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-group-select-ls="1">一键勾选本层照明与传感</button>':""}
              </div>
              <div class="dep-check-list">
                ${I.length===0?'<div class="pacom-row-sub" style="padding:12px; text-align:center;">本层暂无可选末端设备，请先在「设备标记」或「设备列表」中新增设备。</div>':I.map(c=>{const U=$.has(c.id);return`
                            <label class="dep-check-item">
                              <span style="display:inline-flex; align-items:center; gap:8px; min-width:0;">
                                <input type="checkbox" name="gMemberIds" data-group-draft-member="1" value="${a(c.id)}" ${U?"checked":""} />
                                <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${a(c.name)}</span>
                              </span>
                              <span class="pacom-badge pacom-badge--neutral">${Da[c.category]}</span>
                            </label>`}).join("")}
              </div>
            </div>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!n||!o.deviceGroups?"disabled":""}>${r?"保存分组":"创建分组"}</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(e.connModal){const r=e.connModal.mode==="edit"&&e.connModal.connectionId?e.connections.find(h=>h.id===e.connModal.connectionId)??null:null,m=e.connFormDraft,f=r?.projectId??m?.projectId??"",b=t.buildings.filter(h=>h.projectId===f),$=m?.buildingId??r?.buildingId??"",y=$?e.sortedBuildingFloors($):[],L=m?.floorId??r?.floorId??"",I=m?.protocol??r?.protocol??"bacnet_ip";l.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${r?"编辑接入通道":"新增接入通道"}">
        <form class="dep-modal-card" data-save-conn="${a(r?.id??"")}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${r?"编辑接入通道":"新增子系统接入通道"}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${X("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${St(e.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">所属项目</span>
              ${r||e.viewScope.level!=="all-projects"?`<strong>${a(t.projects.find(h=>h.id===f)?.name??"")}</strong>`:`<select class="pacom-select" name="cProject" data-conn-project required><option value="">选择项目</option>${t.projects.map(h=>`<option value="${a(h.id)}" ${h.id===f?"selected":""}>${a(h.name)}</option>`).join("")}</select>`}
            </label>
            <label class="dep-field">
              <span class="dep-field-label">通道名称</span>
              <input class="pacom-input" name="cName" placeholder="如：E栋 8F 中央空调网关" value="${a(m?.name??r?.name??"")}" required />
            </label>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">服务楼宇</span>
                <select class="pacom-select" name="cBuilding" data-conn-bld-select="1">
                  <option value="">全项目通用</option>
                  ${b.map(h=>`<option value="${a(h.id)}" ${$===h.id?"selected":""}>${a(h.name)}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">服务楼层</span>
                <select class="pacom-select" name="cFloor" ${$?"":"disabled"}>
                  <option value="">${$?"整栋 / 不限楼层":"全项目不限楼层"}</option>
                  ${y.map(h=>`<option value="${a(h.id)}" ${L===h.id?"selected":""}>${a(h.name)}</option>`).join("")}
                </select>
              </label>
            </div>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">协议类型</span>
                <select class="pacom-select" name="cProto">
                  ${[["bacnet_ip","空调 / BACnet IP"],["modbus_tcp","电表 / Modbus TCP"],["modbus_rtu","RS485 / Modbus RTU"],["dali","照明 / DALI-2"],["mqtt","空气质量 / MQTT"],["knx","楼宇总线 / KNX"]].map(([h,c])=>`<option value="${h}" ${I===h?"selected":""}>${c}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">网关端点</span>
                <input class="pacom-input" name="cEndpoint" placeholder="如：10.7.8.20:47808" value="${a(m?.endpoint??r?.endpoint??"")}" required />
              </label>
            </div>
            <span class="pacom-row-sub">提交时将自动检测同项目局域网端点冲突并按已绑定同协议设备统计采集点位。</span>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!n||!o.manageConnections?"disabled":""}>${r?"保存通道":"校验并接入"}</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(e.showFreezeModal){const m=t.floors.find(c=>c.id===e.freezeTargetFloorId&&e.session.scope.allowedFloorIds.includes(c.id))?.id??"",f=t.floors.find(c=>c.id===m),b=m?ma(e,m):null,$=m&&!b?.deferred?Hn(e,m):null,y=!b||b.deviceCount===0,L=!!b?.deferred,I=!!$,h=!!b?.readyForFormalFreeze&&!I;l.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="交付冻结与阶段留档">
        <form class="dep-modal-card" data-confirm-freeze="${a(m)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${h?"正式交付冻结":"交付冻结与阶段留档"}</span>
              ${Xt("正式冻结与阶段留档区别","仅当底图、点位标记、绑定复核、在线入网、边缘同步及最新全层自检（FTT）全部通过时，才允许生成「正式冻结」基线；参数或配置变更后必须重新同步并重测；存在待补项时仅支持保存「阶段留档（草稿）」。")}
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${X("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${St(e.modalError)}
            <div class="dep-field"><span class="dep-field-label">目标楼层</span><strong>${a(va(t,m,!0))}</strong></div>
            ${L?`<div class="pacom-banner" style="padding:12px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">${a(f?.name??"")} 当前标为「本期不纳入」</span>
                       <span class="pacom-banner-sub">暂缓楼层不参与本期交付冻结；如需纳入验收，请先在门控矩阵点击「恢复纳入」。</span>
                     </div>
                   </div>`:y?`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">本层尚无已登记设备（0 / 0）</span>
                         <span class="pacom-banner-sub">禁止为空楼层生成阶段留档或正式冻结快照，请先在「设备标记」添加并配置设备。</span>
                       </div>
                     </div>`:I&&$?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                         <div class="pacom-banner-text">
                           <span class="pacom-banner-title">${$.status==="delivered"?`当前基线已完成签收交付（${a($.batch.versionTag)}）`:`当前基线已正式冻结待签收（${a($.batch.versionTag)}）`}</span>
                           <span class="pacom-banner-sub">${$.status==="delivered"?"当前配置与图纸点位无新增变更，无需重复冻结；可直接点击下方「查看交付」追溯签收凭证。":"当前配置与图纸点位无新增变更，无需重复冻结；可直接点击下方「去签收」完成接收方签收。"}</span>
                         </div>
                       </div>`:h?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">${a(f?.name??"")} 已满足全部正式交付冻结门槛</span>
                             <span class="pacom-banner-sub">${b.deviceCount} 台设备均已完成底图标记、硬件绑定与物理复核、在线入网、最新边缘同步及全层自检。</span>
                           </div>
                         </div>`:`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">尚未满足正式冻结门槛（不可正式冻结）</span>
                             <span class="pacom-banner-sub">阻止项：${a(b.blockers.join(" ｜ "))}。可先保存为「阶段留档」记录当前施工进度。</span>
                           </div>
                         </div>`}
            ${y||L||I?"":`<label class="dep-field">
                     <span class="dep-field-label">基线 / 留档备注</span>
                     <input class="pacom-input" name="freezeNote" placeholder="如：首期调试验收基线冻结" value="${h?"全层自检通过，正式交付冻结":"阶段性施工留档（待补齐剩余门控项后正式冻结）"}" />
                   </label>`}
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn" data-close-modals="1">取消</button>
              ${I&&$?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-snapshot="${a($.batch.id)}">${$.status==="delivered"?"查看交付":n?"去签收":"查看快照"}</button>`:`
                    ${!y&&!L&&!h&&o.stageSnapshot?`<button type="button" class="pacom-btn pacom-btn--primary" data-submit-stage-snapshot="${a(m)}" ${n?"":"disabled"}>保存阶段留档</button>`:""}
                    <button type="submit" class="pacom-btn ${h?"pacom-btn--primary":""}" ${!n||!h?'disabled title="需满足全部交付门控与最新自检后才可正式冻结"':""}>正式交付冻结</button>`}
            </div>
          </div>
        </form>
      </dialog>`)}if(e.snapshotDetailModal){const{batch:r,meta:m}=e.snapshotDetailModal,f=ua(e,r,m),b=m.snapshotSource==="legacy_missing";l.push(`
      <div class="dep-evidence-dock" role="complementary" aria-label="交付基线快照与签收"><div class="dep-evidence-card">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${a(r.versionTag)}</span>
              <span class="pacom-badge ${f.badgeCls}">${f.badgeLabel}</span>
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${X("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${St(e.modalError)}
            <p class="pacom-row-sub">${a(f.actionLabel)} · ${a(f.validityLabel)}</p><p class="pacom-row-sub">签收账号 ${a(m.signedOffAccountName??"尚无授权账号回执")}</p>
            <div class="dep-snapshot-grid">
              <div class="dep-snapshot-kv"><span>所属楼层</span><strong>${a(m.floorName)}</strong></div>
              <div class="dep-snapshot-kv"><span>底图版本</span><strong>${m.planVersion>0?`v${m.planVersion}`:"无底图"}</strong></div>
              <div class="dep-snapshot-kv"><span>边缘基线</span><strong>${m.edgeSyncVersion?`v${m.edgeSyncVersion}`:"未记录"}</strong></div>
              <div class="dep-snapshot-kv"><span>核验设备</span><strong>${r.verifiedCount} / ${r.deviceCount} 台</strong></div>
            </div>
            <div class="pacom-row-sub">
              冻结人：${a(r.frozenBy)} ｜ 时间：${a(r.frozenAt.replace("T"," ").slice(0,19))}${m.fttPassedAt?` ｜ 自检凭证：${a(m.fttPassedAt.replace("T"," ").slice(0,19))}`:""}
            </div>
            ${b?`<div class="pacom-banner" style="padding:10px 14px;">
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
                          ${m.devices.length===0?'<tr><td colspan="5" style="text-align:center; padding:16px;" class="pacom-row-sub">无设备快照明细</td></tr>':m.devices.map($=>{const y=Pa($.connectivity,$.bound),L=$.placed&&$.planX!==void 0&&$.planY!==void 0?`${Math.round($.planX*100)}% / ${Math.round($.planY*100)}%`:$.placed?"已标记":"未标记";return`
                                      <tr>
                                        <td>
                                          <strong>${a($.name)}</strong>
                                          <div class="pacom-row-sub">${a($.zoneLabel)}</div>
                                        </td>
                                        <td style="white-space:nowrap;"><span class="pacom-row-sub">${L}</span></td>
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
            ${r.status==="delivered"?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">已完成正式签收交付（签收人：${a(m.signedOffBy??"未记录")}）</span>
                       <span class="pacom-banner-sub">${m.signedOffAt?`签收时间：${a(m.signedOffAt.replace("T"," ").slice(0,19))} ｜ `:""}${a(m.signOffNote??"验收通过，正式移交运维")}</span>
                     </div>
                   </div>`:f.superseded?`<div class="pacom-banner" style="padding:12px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">该冻结基线已过期，禁止签收旧版本</span>
                         <span class="pacom-banner-sub">现场设备配置、图纸、功能区、回路灯点或设备坐标已发生后续变更；请完成最新版本的核验与正式冻结后再执行签收。本历史快照仍可供查阅与导出。</span>
                       </div>
                     </div>`:f.missingEvidence?b?`<div class="pacom-row-sub">当前记录核验进度 ${r.verifiedCount}/${r.deviceCount} 且缺少冻结时刻完整逐设备证据，禁止直接签收或退回；请补齐现场核验与全层自检后重新冻结新版。</div>`:`<div class="pacom-banner" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">缺少原始逐设备证据或核验不完整，禁止直接签收</span>
                             <span class="pacom-banner-sub">当前记录核验进度 ${r.verifiedCount}/${r.deviceCount}，仅支持只读查阅与导出；请完成现场复核与全层自检后重新冻结新版。</span>
                           </div>
                         </div>`:f.canSignOff&&o.signOffDelivery?`<div style="display:flex; flex-direction:column; gap:10px;">
                           <form data-sign-off-delivery="${a(r.id)}" style="display:flex; flex-direction:column; gap:10px; padding:12px 14px; border-radius:12px; background:var(--pacom-surface-primary); box-shadow:inset 0 0 0 var(--hw) var(--pacom-border-subtle);">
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
                           ${e.snapshotRejectOpen&&o.rejectDelivery&&n?`<form data-confirm-reject-delivery="${a(r.id)}" style="display:flex; flex-direction:column; gap:10px; padding:12px 14px; border-radius:12px; background:var(--pacom-status-critical-soft); box-shadow:inset 0 0 0 var(--hw) rgba(217, 45, 32, 0.25);">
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
                               <span class="pacom-banner-title">已退回整改${m.rejectedBy?`（退回人：${a(m.rejectedBy)}）`:""}</span>
                               <span class="pacom-banner-sub">${m.rejectedAt?`时间：${a(m.rejectedAt.replace("T"," ").slice(0,19))} ｜ `:""}原因：${a(m.rejectReason??r.note??"需现场整改后重新冻结")}</span>
                             </div>
                           </div>`:'<span class="pacom-row-sub">阶段留档仅用于施工过程记录，需满足全部门控并正式冻结后才可签收交付。</span>'}
          </div>
          <div class="dep-modal-foot">
            <button type="button" class="pacom-btn" data-export-snapshot="${a(r.id)}">导出单批快照 CSV</button>
            <button type="button" class="pacom-btn" data-close-modals="1">关闭</button>
          </div>
        </div>
      </div>`)}if(e.planSwapReviewFloorId){const r=t.floors.find(y=>y.id===e.planSwapReviewFloorId),m=e.planChangeAlerts[e.planSwapReviewFloorId],b=(e.planSwapReviewFloorId===e.activeFloorId?e.floorDevices:e.buildingDevicesByFloor.get(e.planSwapReviewFloorId)??[]).filter(y=>!!y.planPoint),$=e.lightMarkers.filter(y=>y.floorId===e.planSwapReviewFloorId);if(r&&m){const y=Jt(r),L=n&&e.session.scope.allowedFloorIds.includes(r.id)&&!e.session.scope.allowedZoneIds?.length,I=y?"先回到该层配置，复核管理边界后再确认点位。":L?"":"确认全层点位需要该楼层的完整部署权限。",h=[...b.map(c=>({name:c.name,point:c.planPoint})),...$.map(c=>({name:c.label,point:c}))];l.push(`
        <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="换图影响核对清单">
          <div class="dep-modal-card">
            <div class="dep-modal-head">
              <h3 class="dep-modal-title">换图影响核对（${a(r.name)} ｜ v${m.previousVersion} → v${m.currentVersion}）</h3>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${X("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              <div class="pacom-banner" style="padding:10px 12px;">
                <div class="pacom-banner-text">
                  <span class="pacom-banner-title">已保留全部硬件绑定与物理安装复核，需核对图纸落点是否偏移</span>
                  <span class="pacom-banner-sub">如有位移可直接在画布上拖拽设备点位微调；确认无误后仍须重新执行全层自检（FTT）方可冻结新版本。</span>
                </div>
              </div>
              <div class="pacom-row-sub">受影响已标记设备 ${b.length} 台 ｜ 关联回路灯点 ${$.length} 个</div>
              <div class="dep-check-list" style="max-height:200px;">
                ${h.length?h.map(({name:c,point:U})=>`<div class="dep-check-item">
                  <span>${a(c)}</span>
                  <span class="pacom-row-sub">${Math.round(U.x*100)}%, ${Math.round(U.y*100)}%</span>
                </div>`).join(""):'<div class="pacom-row-sub">本层尚无已标记的设备或灯点。</div>'}
              </div>
              ${I?`<p class="pacom-row-sub">${a(I)}</p>`:""}
            </div>
            <div class="dep-modal-foot">
              <button type="button" class="pacom-btn" data-close-modals="1">返回画布拖拽微调</button>
              <button type="button" class="pacom-btn pacom-btn--primary" data-clear-plan-alert="${a(r.id)}" ${I?"disabled":""}>确认点位核对无误</button>
            </div>
          </div>
        </dialog>`)}}if(e.confirmDialog){const r=e.confirmDialog;l.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${a(r.title)}">
        <div class="dep-modal-card dep-modal-card--sm">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${a(r.title)}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${X("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            <p style="margin:0; font-size:14px; line-height:22px; color:var(--pacom-text-body);">${a(r.body)}</p>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn" data-close-modals="1">取消</button>
              <button type="button" class="pacom-btn ${r.danger?"pacom-btn--danger":"pacom-btn--primary"}" data-confirm-dialog-ok="1">${a(r.confirmLabel)}</button>
            </div>
          </div>
        </div>
      </dialog>`)}return e.lightboxPlan&&l.push(`
      <dialog class="dep-lightbox-scrim" data-lightbox-scrim="1" role="dialog" aria-modal="true" aria-label="${a(e.lightboxPlan.title)}">
        <div class="dep-lightbox-card">
          <div class="dep-lightbox-head">
            <strong style="font-size:16px; font-weight:500;">${a(e.lightboxPlan.title)}</strong>
            <button type="button" class="pacom-drawer-close" data-close-lightbox="1" aria-label="关闭预览">${X("x",16)}</button>
          </div>
          <div class="dep-lightbox-body">
            <img src="${a(e.lightboxPlan.imageUrl)}" alt="${a(e.lightboxPlan.title)}" />
          </div>
        </div>
      </dialog>`),l.join("")}function al(){let e=null,t=null;function n(){e&&(e.setAttribute("aria-expanded","false"),e.removeAttribute("aria-describedby"),e=null),t&&(t.remove(),t=null)}function o(r,m){const f=r.getBoundingClientRect(),b=m.getBoundingClientRect(),$=16,y=8;let L=f.left+f.width/2-b.width/2;L=Math.max($,Math.min(window.innerWidth-b.width-$,L));let I=f.bottom+y;I+b.height+$>window.innerHeight&&(I=f.top-b.height-y),I=Math.max($,Math.min(window.innerHeight-b.height-$,I)),m.style.left=`${Math.round(L)}px`,m.style.top=`${Math.round(I)}px`}function l(r){const m=r.dataset.depInfo?.trim();if(!m)return;if(e===r){n();return}n(),e=r,r.setAttribute("aria-expanded","true");const f=document.createElement("div");f.className="pacom-info-popover",f.setAttribute("role","tooltip"),f.textContent=m,f.id="dep-active-info",r.setAttribute("aria-describedby",f.id),(r.closest("dialog:modal")??document.body).appendChild(f),t=f,o(r,f)}const u=r=>{const m=r.target;t&&(t.contains(m)||e?.contains(m))||n()},d=r=>{r.key==="Escape"&&t&&(r.preventDefault(),r.stopImmediatePropagation(),e?.focus({preventScroll:!0}),n())},v=()=>{e&&t&&(document.body.contains(e)?o(e,t):n())};return document.addEventListener("click",u),document.addEventListener("keydown",d),window.addEventListener("resize",v),window.addEventListener("scroll",v,!0),{bind(r){e&&!document.body.contains(e)&&n(),r.querySelectorAll("[data-dep-info]").forEach(m=>{m.addEventListener("click",f=>{f.preventDefault(),f.stopPropagation(),l(m)})})},close:n,destroy(){n(),document.removeEventListener("click",u),document.removeEventListener("keydown",d),window.removeEventListener("resize",v),window.removeEventListener("scroll",v,!0)}}}function Nn(e){return e.map(t=>`${t.x*1e3},${t.y*1e3}`).join(" ")}function Wn(e,t,n={}){const o=e.managementBoundary,l=[],u=[];o?.mode==="partial"&&l.push(`<polygon class="plan-management-line${Jt(e)?" needs-review":""}" points="${Nn(o.vertices)}"><title>${a(o.areaName)}</title></polygon>`);for(const d of t){if(d.floorId!==e.id||!d.outline||d.id===n.omitId)continue;const v=n.selectedId===d.id,r=ga(d,e),m=n.action==="filter-zone"&&v?"all":d.id,f=n.action?` data-${n.action}="${a(m)}"`:"",b=n.detail?.(d),$=a(d.name+(r?" · 待复核":"")+(b?` · ${b}`:""));if(l.push(`<polygon class="plan-zone-shape${v?" is-selected":""}${r?" needs-review":""}" data-zone-shape="${a(d.id)}" points="${Nn(d.outline.vertices)}"${f}><title>${$}</title></polygon>`),n.labels===!1)continue;const y=ds(d.outline.vertices);if(!y)continue;const L=`left:${y.x*100}%;top:${y.y*100}%`;u.push(f?`<button type="button" class="plan-zone-label" style="${L}"${f} aria-pressed="${v}">${$}</button>`:`<span class="plan-zone-label" style="${L}">${$}</span>`)}return`<svg class="plan-area-layer" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">${l.join("")}</svg>${u.join("")}`}function pa(e,t,n){return e?t?"":`disabled title="${a(n)}"`:'disabled title="当前角色为只读权限"'}function Ho(e,t,n){const o=a(e);return`<button type="button" class="pacom-square-icon-btn" popovertarget="${o}" data-object-actions="${o}" aria-label="${a(t)}的更多操作">${X("more-horizontal",16)}</button>
    <div popover="auto" id="${o}" class="dep-action-popover" role="group" aria-label="${a(t)}的操作">${n}</div>`}function Wo(e,t=!1){if(!e.drawerOpen||e.activeNav!=="device_marking"&&e.activeNav!=="device_list")return"";const n=e.floorDevices.find(h=>h.id===e.selectedId)??null;if(!n)return"";const{canEdit:o,caps:l}=e,u=e.meshRoles[n.id]??{proxy:!1,relay:!1,meshUuid:Ro(e.activeFloorId)},d=e.lightMarkers.filter(h=>h.deviceId===n.id),v=e.deviceParams.get(n.id)??{offDelayMin:15,restoreMin:30,luxOn:280,luxOff:450,coolMinC:22,heatMaxC:26,unoccupiedDelayMin:20,minCycleMin:5,heartbeatSec:30,offlineHoldMin:120,cacheFlushSec:60,pollSec:15,ctRatio:1,demandWindowMin:15},r=Pa(n.connectivity,!!n.hardwareBinding),m=pa(o,l.lightMarkers,"待后端回路灯点接口对接"),f=pa(o,l.meshRoles,"待后端蓝牙 Mesh 接口对接"),b=pa(o,l.deviceParams,"待后端自治参数下发接口对接"),$=pa(o,l.manageDevice,"待后端设备管理接口对接"),y=e.tree.zones.filter(h=>h.floorId===e.activeFloorId),L=e.floorDevices.filter(h=>h.category==="gateway"),I=e.bindingDraft&&e.bindingDraft.deviceId===n.id?e.bindingDraft:{deviceId:n.id,gatewayId:n.hardwareBinding?.gatewayId??(n.category==="gateway"?n.id:L[0]?.id??""),protocol:n.hardwareBinding?.protocol??_n[0],networkAddress:n.hardwareBinding?.networkAddress??"",portOrChannel:n.hardwareBinding?.portOrChannel??"",modbusUnitId:String(n.hardwareBinding?.modbusUnitId??""),physicalInstalled:n.physicalInstalled};return`
    <aside class="dep-docked-drawer ${t?"dep-docked-drawer--sticky":""}" aria-label="设备配置抽屉">
      <div class="pacom-drawer-head">
        <div style="min-width:0; flex:1;">
          <div class="dep-drawer-title-row">
            <h3 class="pacom-drawer-title">${a(n.name)}</h3>
            <span class="pacom-badge ${r.cls}">${r.label}</span>
          </div>
          <div class="pacom-row-sub" style="margin-top:3px;">
            ${a(e.getZoneLabel(n.logicalZoneId))} ｜ ${a(Da[n.category])} ｜ v${n.version}
          </div>
        </div>
        <div style="display:inline-flex; align-items:center; gap:4px; flex-shrink:0;">
          <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-toggle-edit-dev-meta="1" ${$}>${e.editingDeviceMeta?"收起":"编辑"}</button>
          <button type="button" class="pacom-drawer-close" data-close-sel="1" aria-label="收起抽屉">${X("x",16)}</button>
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
                ${y.map(h=>`<option value="${a(h.id)}" ${n.logicalZoneId===h.id?"selected":""}>${a(h.name)}</option>`).join("")}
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
                  <span class="dep-drawer-section-title">回路可视化灯点（${d.length}）</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-add-light-marker="${a(n.id)}" ${m}>+ 添加灯点</button>
                </div>
                ${d.length===0?'<span class="pacom-row-sub">可切至画布「回路灯点」直接点图落点，或点右上角添加</span>':d.map(h=>`
                          <div class="pacom-receipt-item" style="padding:8px 10px;">
                            <span style="font-size:14px;"><strong>${a(h.channel)}</strong> ｜ ${a(h.label)}</span>
                            <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-del-light-marker="${a(h.id)}" ${m}>删除</button>
                          </div>`).join("")}
              </div>`:""}

          ${Rt(n)?`
              <div class="dep-drawer-section">
                <div class="dep-drawer-section-head">
                  <span class="dep-drawer-section-title">
                    <span>蓝牙 Mesh 节点角色</span>
                    ${Xt("蓝牙 Mesh 角色说明","Proxy 代理建议每层启用 2–3 个供现场移动端接入；Relay 中继建议控制在总节点 10% 以内，面板默认关闭以避免广播风暴。")}
                  </span>
                  <code style="font-size:12px; color:var(--pacom-text-secondary);">${a(u.meshUuid)}</code>
                </div>
                <div class="dep-drawer-switch-row">
                  <span>Proxy 代理</span>
                  <button type="button" class="pacom-switch" role="switch" aria-checked="${u.proxy}" aria-label="切换 Proxy 代理" data-toggle-mesh-role="proxy" data-mesh-dev="${a(n.id)}" ${f}><span class="pacom-switch-thumb"></span></button>
                </div>
                <div class="dep-drawer-switch-row">
                  <span>Relay 中继</span>
                  <button type="button" class="pacom-switch" role="switch" aria-checked="${u.relay}" aria-label="切换 Relay 中继" data-toggle-mesh-role="relay" data-mesh-dev="${a(n.id)}" ${f}><span class="pacom-switch-thumb"></span></button>
                </div>
              </div>`:""}

          <form data-role="binding-form" class="dep-drawer-section">
            <span class="dep-drawer-section-title">硬件绑定与物理安装复核</span>
            ${n.category!=="gateway"?`
                <label class="dep-field">
                  <span class="dep-field-label">所属上游网关</span>
                  <select class="pacom-select" name="gatewayId" data-binding-field="gatewayId" ${o?"":"disabled"}>
                    ${L.length===0?'<option value="">本层暂未登记网关（请先添加边缘网关）</option>':`<option value="">请选择上游网关</option>${L.map(h=>`<option value="${a(h.id)}" ${I.gatewayId===h.id?"selected":""}>${a(h.name)}${h.connectivity==="offline"?"（离线）":""}</option>`).join("")}`}
                  </select>
                </label>`:`<input type="hidden" name="gatewayId" value="${a(n.id)}" />`}
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">通信协议</span>
                <select class="pacom-select" name="protocol" data-binding-field="protocol" ${o?"":"disabled"}>
                  ${_n.map(h=>`<option value="${h}" ${I.protocol===h?"selected":""}>${h.toUpperCase()}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">网络地址 / 主题</span>
                <input class="pacom-input" name="networkAddress" data-binding-field="networkAddress" placeholder="地址或主题" value="${a(I.networkAddress)}" ${o?"":"disabled"} />
              </label>
            </div>
            <label class="dep-field">
              <span class="dep-field-label">端口 / 回路</span>
              <input class="pacom-input" name="portOrChannel" data-binding-field="portOrChannel" placeholder="端口或回路" value="${a(I.portOrChannel)}" ${o?"":"disabled"} />
            </label>
            <label class="dep-field" data-modbus-unit ${I.protocol.startsWith("modbus_")?"":"hidden"}><span class="dep-field-label">Modbus 单元地址</span><input class="pacom-input" type="number" min="0" max="255" step="1" name="modbusUnitId" data-binding-field="modbusUnitId" placeholder="未登记" value="${a(I.modbusUnitId)}" ${o?"":"disabled"}></label>
            <div class="dep-drawer-switch-row">
              <span>现场物理安装已复核</span>
              <button type="button" class="pacom-switch" role="switch" aria-checked="${I.physicalInstalled}" aria-label="切换现场物理安装复核状态" data-toggle-phys="1" ${o?"":"disabled"}><span class="pacom-switch-thumb"></span></button>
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
                  <label class="dep-field"><span class="dep-field-label">制冷下限 (°C)</span><input class="pacom-input" name="coolMinC" type="number" step="0.5" min="16" max="30" value="${v.coolMinC??22}" ${b} /></label>
                  <label class="dep-field"><span class="dep-field-label">制热上限 (°C)</span><input class="pacom-input" name="heatMaxC" type="number" step="0.5" min="16" max="32" value="${v.heatMaxC??26}" ${b} /></label>
                  <label class="dep-field"><span class="dep-field-label">无人节能延时 (分)</span><input class="pacom-input" name="unoccupiedDelayMin" type="number" min="1" max="240" value="${v.unoccupiedDelayMin??20}" ${b} /></label>
                  <label class="dep-field"><span class="dep-field-label">防频繁启停 (分)</span><input class="pacom-input" name="minCycleMin" type="number" min="1" max="30" value="${v.minCycleMin??5}" ${b} /></label>
                </div>`:n.category==="gateway"?`
                  <div>
                    <div class="dep-drawer-section-title">网关离线自治与心跳策略</div>
                    <div class="pacom-row-sub">断网时维持本地联动与边缘缓存上报，保存后需重同步并复检</div>
                  </div>
                  <div class="dep-param-grid">
                    <label class="dep-field"><span class="dep-field-label">心跳周期 (秒)</span><input class="pacom-input" name="heartbeatSec" type="number" min="5" max="300" value="${v.heartbeatSec??30}" ${b} /></label>
                    <label class="dep-field"><span class="dep-field-label">断网自治保持 (分)</span><input class="pacom-input" name="offlineHoldMin" type="number" min="5" max="1440" value="${v.offlineHoldMin??120}" ${b} /></label>
                    <label class="dep-field" style="grid-column:span 2;"><span class="dep-field-label">边缘缓存刷新间隔 (秒)</span><input class="pacom-input" name="cacheFlushSec" type="number" min="10" max="600" value="${v.cacheFlushSec??60}" ${b} /></label>
                  </div>`:n.category==="meter"?`
                    <div>
                      <div class="dep-drawer-section-title">智能电表计量采集参数</div>
                      <div class="pacom-row-sub">配置轮询周期、互感器变比倍率与需量统计滑窗</div>
                    </div>
                    <div class="dep-param-grid">
                      <label class="dep-field"><span class="dep-field-label">采集轮询周期 (秒)</span><input class="pacom-input" name="pollSec" type="number" min="5" max="300" value="${v.pollSec??15}" ${b} /></label>
                      <label class="dep-field"><span class="dep-field-label">CT 变比倍率</span><input class="pacom-input" name="ctRatio" type="number" min="1" max="1000" value="${v.ctRatio??1}" ${b} /></label>
                      <label class="dep-field" style="grid-column:span 2;"><span class="dep-field-label">需量滑窗周期 (分)</span><input class="pacom-input" name="demandWindowMin" type="number" min="5" max="60" value="${v.demandWindowMin??15}" ${b} /></label>
                    </div>`:`
                    <div>
                      <div class="dep-drawer-section-title">人感与光感自治参数</div>
                      <div class="pacom-row-sub">保存后需在「设备网络」重新同步边缘并复执行自检</div>
                    </div>
                    <div class="dep-param-grid">
                      <label class="dep-field"><span class="dep-field-label">自动关灯延时 (分)</span><input class="pacom-input" name="offDelayMin" type="number" min="1" max="180" value="${v.offDelayMin}" ${b} /></label>
                      <label class="dep-field"><span class="dep-field-label">恢复自动延时 (分)</span><input class="pacom-input" name="restoreMin" type="number" min="1" max="180" value="${v.restoreMin}" ${b} /></label>
                      <label class="dep-field"><span class="dep-field-label">开灯光感门限 (lx)</span><input class="pacom-input" name="luxOn" type="number" min="10" max="2000" value="${v.luxOn}" ${b} /></label>
                      <label class="dep-field"><span class="dep-field-label">关灯光感门限 (lx)</span><input class="pacom-input" name="luxOff" type="number" min="10" max="2000" value="${v.luxOff}" ${b} /></label>
                    </div>`}
            <button class="pacom-btn pacom-btn--primary" type="submit" ${b}>保存设备参数</button>
          </form>`}
      </div>
    </aside>
  `}function nl(e){const{tree:t,canEdit:n,caps:o}=e;if(t.projects.length===0)return`
      <div class="dep-work-row--canvas">
        <main class="pacom-spatial-stage" style="flex:1; min-width:0; display:flex; align-items:center; justify-content:center; padding:24px;">
          <div style="max-width:480px; width:100%;">${Qt(n,o.spatial,"map-pin")}</div>
        </main>
      </div>`;const l=e.activeBuildingId?e.sortedBuildingFloors(e.activeBuildingId):[],u=l.find(c=>c.id===e.activeFloorId)??l[0],d=e.floorDevices,v=t.zones.filter(c=>c.floorId===e.activeFloorId),r=e.drawerOpen?d.find(c=>c.id===e.selectedId)??null:null,m=e.canvasSearch.trim().toLowerCase(),f=d.filter(c=>!(e.deviceFilter==="unverified"&&c.physicalInstalled||e.deviceFilter==="unplaced"&&c.planPoint||m&&!`${c.name} ${e.getZoneLabel(c.logicalZoneId)}`.toLowerCase().includes(m))),b=d.filter(c=>!c.planPoint).length,$=e.planChangeAlerts[e.activeFloorId]??null,y=d.find(c=>c.category==="lighting")??null,L=e.canvasBrush==="light_marker"&&r?.category==="lighting"&&n&&o.lightMarkers,I=!!u?.plan,h=pa(n,o.spatial,"待后端空间建档接口对接");return`
    <div class="dep-work-row--canvas">
      <main class="pacom-spatial-stage" style="flex:1; min-width:0;">
        ${I?`
            <div class="pacom-hud-search-wrap dep-marking-search" data-open="${e.hudPoolOpen}">
              <button type="button" class="pacom-btn dep-open-compact-search" data-compact-search aria-label="搜索设备与打开设备池">${X("search",16)}</button>
              <div class="pacom-hud-bar" style="padding:0 6px 0 12px;">
                ${X("search",16)}
                <input class="pacom-hud-input" name="canvasSearch" data-dep-canvas-search placeholder="搜索本层设备或功能区…" value="${a(e.canvasSearch)}" aria-label="搜索本层设备" />
                <button type="button" class="pacom-hud-pill" style="${e.hudPoolOpen?"background:var(--pacom-selected-layer); color:var(--pacom-text-primary);":""}" data-toggle-hud-pool="1">设备池 ${d.length}${b>0?` ｜ 未标记 ${b}`:""}</button>
              </div>

              ${e.hudPoolOpen?`
                  <div class="pacom-hud-sheet">
                    <div class="pacom-hud-sheet-head">
                      <strong style="font-size:14px; font-weight:500;">${a(u?.name??"当前楼层")} 设备池（${f.length}）</strong>
                      <button type="button" class="pacom-drawer-close" data-close-hud-pool="1" aria-label="收起">${X("x",16)}</button>
                    </div>
                    <div class="pacom-pane-toolbar" style="padding:8px 10px;">
                      <div class="pacom-tabs" role="tablist" aria-label="设备池筛选">
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.deviceFilter==="all"}" data-dev-filter="all">全部 ${d.length}</button>
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.deviceFilter==="unverified"}" data-dev-filter="unverified">待复核 ${d.filter(c=>!c.physicalInstalled).length}</button>
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.deviceFilter==="unplaced"}" data-dev-filter="unplaced">未标记 ${d.filter(c=>!c.planPoint).length}</button>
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
                 <button type="button" class="pacom-drawer-close" style="width:22px; height:22px;" data-dismiss-canvas-notice="1" aria-label="关闭提示">${X("x",12)}</button>
               </div>`:""}

        ${e.placingMode&&r?`<div class="dep-canvas-mode-pill" role="status">
                 <span>正在定位「${a(r.name)}」，请点击平面图落点</span>
                 <button type="button" class="dep-canvas-mode-cancel" data-toggle-place="1">取消</button>
               </div>`:L?`<div class="dep-canvas-mode-pill" role="status">
                   <span>回路灯点模式：点击平面图为「${a(r.name)}」布置灯点</span>
                   <button type="button" class="dep-canvas-mode-cancel" data-brush="device">退出</button>
                 </div>`:e.canvasBrush==="light_marker"?`<div class="dep-canvas-mode-pill" role="status">
                     <span>回路灯点模式：请先选择一台照明回路设备</span>
                     ${y?`<button type="button" class="dep-canvas-mode-cancel" data-pick-dev="${a(y.id)}">选中 ${a(bo(y))}</button>`:""}
                   </div>`:$?`<div class="dep-canvas-mode-pill" role="status">
                       <span>底图已更新至 v${$.currentVersion}，请核对本层 ${d.filter(c=>c.planPoint).length} 个点位</span>
                       <button type="button" class="dep-canvas-mode-cancel" data-open-plan-swap-review="${a(e.activeFloorId)}">核对受影响点位</button>
                     </div>`:e.canvasBrush==="zone"&&u?.plan&&!v.some(c=>c.outline)?`<div class="dep-canvas-empty-hint" role="status"><span>本层尚无已绘制的功能区。</span>
                         <button type="button" class="pacom-btn" data-jump-floor-config="${a(u.id)}">前往楼层配置</button></div>`:u?.plan&&d.length===0?`<div class="dep-canvas-empty-hint" role="status">
                         <span>本层底图已就绪，点击右上角「+ 新增设备」即可开始标记</span>
                       </div>`:""}

        <div class="pacom-canvas-stage" data-role="dep-stage" style="cursor:${e.placingMode||L?"crosshair":"grab"};">
          ${u?.plan?`
              <div class="pacom-canvas-viewport" data-role="dep-viewport" style="transform: translate(${e.panX}px, ${e.panY}px) scale(${e.zoom});">
                <div class="pacom-plan-wrap" data-role="deploy-plan">
                  <img class="pacom-plan-img" src="${a(u.plan.imageUrl)}" alt="${a(u.name)} 平面底图" />
                  ${Wn(u,v,{labels:e.canvasBrush==="zone"})}
                  ${d.filter(c=>c.planPoint).map(c=>{const U=n&&e.canvasBrush==="device"&&!e.placingMode,W=c.connectivity==="offline"?"pacom-dot--critical":c.connectivity==="unknown"||!c.hardwareBinding?"pacom-dot--offline":c.physicalInstalled?"pacom-dot--online":"pacom-dot--warning";return`
                        <button type="button" class="pacom-pin ${c.id===e.selectedId&&e.drawerOpen?"is-selected":""} ${c.connectivity==="offline"?"pacom-pin--offline":""} ${U?"is-draggable":""}"
                          style="left:${(c.planPoint.x*100).toFixed(2)}%; top:${(c.planPoint.y*100).toFixed(2)}%;"
                          data-pick-dev="${a(c.id)}" ${U?`data-drag-pin="${a(c.id)}"`:""}
                          title="${a(c.name)}${c.physicalInstalled?" ｜ 已复核":" ｜ 待复核"}${U?"（可直接拖拽调整坐标）":""}">
                          <span class="pacom-dot ${W}"></span>
                          <span>${a(bo(c))}</span>
                        </button>`}).join("")}
                  ${e.canvasBrush==="light_marker"?e.lightMarkers.filter(c=>d.some(U=>U.id===c.deviceId)).map(c=>`
                            <span class="dep-light-dot" style="left:${(c.x*100).toFixed(1)}%; top:${(c.y*100).toFixed(1)}%;" title="${a(c.label)}（${a(c.channel)}）">
                              ${X("sparkles",12)}<span>${a(c.label.slice(0,6))}</span>
                            </span>`).join(""):""}
                </div>
              </div>`:`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                  <div class="dep-empty-card" data-single-floor-drop="${a(e.activeFloorId)}" style="max-width:440px; width:100%;">
                    <div class="dep-empty-icon">${X("upload",20)}</div>
                    <strong class="dep-empty-title">${a(u?.name??"当前楼层")} 暂未上传 2D 平面底图</strong>
                    <span class="pacom-row-sub">${n&&o.spatial?"可直接将平面底图拖拽至此，或点击下方按钮原地上传，上传后立即在此标记设备。":"当前角色为只读权限，请联系项目管理员先为本层上传平面底图。"}</span>
                    ${n&&o.spatial?`<div style="display:flex; gap:8px; flex-wrap:wrap; justify-content:center;">
                             <label class="pacom-btn pacom-btn--primary" style="cursor:pointer;">
                               <span>上传 ${a(u?.name??"本层")} 平面底图</span>
                               <input type="file" name="markingNoPlanUpload_${a(e.activeFloorId)}" accept="image/*" data-upload-floor="${a(e.activeFloorId)}" style="display:none;" ${h} />
                             </label>
                             <button type="button" class="pacom-btn" data-jump-floor-config="${a(e.activeFloorId)}">前往项目配置</button>
                           </div>`:""}
                  </div>
                </div>`}
        </div>

        ${Bo(l,e.activeFloorId,"scrubber-floor")}

        ${I?`
            <div class="pacom-canvas-dock" role="toolbar" aria-label="标记图层与缩放">
              <button type="button" class="pacom-dock-btn" aria-pressed="${e.canvasBrush==="device"}" data-brush="device">设备标记</button>
              <button type="button" class="pacom-dock-btn" aria-pressed="${e.canvasBrush==="light_marker"}" data-brush="light_marker">回路灯点</button>
              <button type="button" class="pacom-dock-btn" aria-pressed="${e.canvasBrush==="zone"}" data-brush="zone">功能区</button>
              <span class="pacom-dock-sep" aria-hidden="true"></span>
              <button type="button" class="pacom-dock-icon" data-dep-zoom="out" aria-label="缩小">${X("minus",16)}</button>
              <button type="button" class="pacom-dock-btn" style="padding:0 8px; font-variant-numeric:tabular-nums;" data-dep-zoom="reset" data-role="dep-zoom-label">${Math.round(e.zoom*100)}%</button>
              <button type="button" class="pacom-dock-icon" data-dep-zoom="in" aria-label="放大">${X("plus",16)}</button>
            </div>`:""}
      </main>
      ${Wo(e,!1)}
    </div>
  `}function ol(e){if(e.tree.projects.length===0)return Qt(e.canEdit,e.caps.spatial,"list");const t=e.viewScope.level!=="floor",n=e.floorDevices,o=qo(e),l=n.filter(r=>r.connectivity==="online").length,u=n.filter(r=>r.connectivity==="offline").length,d=n.filter(Co).length,v=!!(e.listSearch.trim()||e.listStatusFilter!=="all"||e.listCategoryFilter!=="all");return`
    <div class="dep-work-row--list ${e.drawerOpen?"is-drawer-open":""}">
      <div class="dep-work-main">
        ${un("设备展示","inventory-view",[["list","清单"],["topology","拓扑"]],e.inventoryView)}
        <div class="pacom-log-toolbar">
          <div class="pacom-log-filters">
            <input class="pacom-input" name="deviceListSearch" style="width:220px;" data-list-search placeholder="搜索设备名称或功能区…" value="${a(e.listSearch)}" aria-label="搜索设备列表" />
            <select class="pacom-select" name="deviceListFilter" data-list-filter aria-label="按设备状态筛选">
              <option value="all" ${e.listStatusFilter==="all"?"selected":""}>全部状态（${n.length}）</option>
              <option value="online" ${e.listStatusFilter==="online"?"selected":""}>仅看在线（${l}）</option>
              <option value="offline" ${e.listStatusFilter==="offline"?"selected":""}>仅看离线（${u}）</option>
              ${d>0||e.listStatusFilter==="waiting"?`<option value="waiting" ${e.listStatusFilter==="waiting"?"selected":""}>待入网（${d}）</option>`:""}
              <option value="unverified" ${e.listStatusFilter==="unverified"?"selected":""}>待物理复核（${n.filter(r=>!r.physicalInstalled).length}）</option>
            </select>
            <select class="pacom-select" name="deviceCategoryFilter" data-list-cat-filter aria-label="按设备类别筛选">
              <option value="all" ${e.listCategoryFilter==="all"?"selected":""}>全部类别</option>
              ${Object.keys(Da).map(r=>`<option value="${r}" ${e.listCategoryFilter===r?"selected":""}>${Da[r]}</option>`).join("")}
            </select>
            <button type="button" class="pacom-square-icon-btn" data-refresh-dep="1" title="刷新设备列表" aria-label="刷新设备列表">${X("refresh-cw",16)}</button>
          </div>
          <span class="pacom-row-sub">筛选结果 ${o.length} 台 · 当前范围 ${n.length} 台（${l} 在线、${u} 离线${d?`、${d} 待入网`:""}）</span>
        </div>

        ${e.inventoryView==="topology"?Uo(e,o):`<div class="pacom-table-card">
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
                ${o.length===0?n.length===0?`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>当前范围暂无登记设备</strong><span>${t?"在设备标记中选择楼层后可登记设备。":"登记设备后可到楼层图上标记位置。"}</span>${!t&&e.canEdit&&e.caps.createDevice?'<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" style="margin-top:6px;" data-open-new-dev="1">+ 新增设备</button>':""}</div></td></tr>`:`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>暂无匹配筛选条件的设备</strong><span>可调整搜索关键词或清空状态与类别筛选条件。</span>${v?'<button type="button" class="pacom-btn pacom-btn--sm" style="margin-top:6px;" data-clear-list-filter="1">清空筛选</button>':""}</div></td></tr>`:o.map(r=>`
                          <tr style="${t?"":"cursor:pointer;"} ${r.id===e.selectedId&&e.drawerOpen?"background:var(--pacom-selected-layer);":""}" ${t?"":`data-open-dev-drawer="${a(r.id)}"`}>
                            <td>
                              <div style="font-weight:450;">${a(r.name)}</div>
                              <div class="pacom-row-sub">${t?a(va(e.tree,r.floorId,e.viewScope.level==="all-projects"))+" · ":""}${a(e.getZoneLabel(r.logicalZoneId))} ｜ ${a(Da[r.category])} ｜ v${r.version}</div>
                              <div class="dep-compact-meta">
                                <span class="pacom-badge ${r.hardwareBinding?"pacom-badge--neutral":"pacom-badge--warning"}">${r.hardwareBinding?r.hardwareBinding.protocol.toUpperCase():"未绑定"}</span>
                                <span class="pacom-badge ${r.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${r.physicalInstalled?"已复核":"待复核"}</span>
                                ${r.planPoint?"":'<span class="pacom-badge pacom-badge--warning">未标记</span>'}
                              </div>
                            </td>
                            <td class="dep-col-secondary"><span class="${r.planPoint?"dep-coordinates":"pacom-badge pacom-badge--warning"}">${r.planPoint?`${Math.round(r.planPoint.x*100)}%, ${Math.round(r.planPoint.y*100)}%`:"未标记"}</span></td>
                            <td class="dep-col-secondary">${r.hardwareBinding?`<strong>${a(r.hardwareBinding.protocol.toUpperCase())} · ${a(r.hardwareBinding.networkAddress)}</strong><div class="pacom-row-sub">${a(r.hardwareBinding.portOrChannel||"通道待登记")}</div>`:"未绑定"}</td>
                            <td class="dep-col-secondary"><span class="pacom-badge ${r.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${r.physicalInstalled?"已复核":"待复核"}</span></td>
                            <td>${(()=>{const m=Pa(r.connectivity,!!r.hardwareBinding);return`<span class="pacom-badge ${m.cls}">${m.label}</span>`})()}</td>
                            <td class="dep-device-actions">
                              <div class="dep-object-actions">
                                ${t?`<button type="button" class="pacom-btn pacom-btn--sm" data-open-scoped-device="${a(r.id)}">查看设备</button>`:`<button type="button" class="pacom-btn pacom-btn--sm" data-view-binding="${a(r.id)}">查看绑定</button>
                                ${Ho("dep-device-"+r.id,r.name,`
                                ${r.hardwareBinding&&!r.physicalInstalled&&e.canEdit?`<button type="button" class="pacom-btn pacom-btn--sm" data-quick-verify-dev="${a(r.id)}">一键复核</button>`:""}
                                <button type="button" class="pacom-btn pacom-btn--sm" data-ping-dev="${a(r.id)}" ${e.canEdit?"":'disabled title="需部署编辑权限"'}>定位闪灯</button>
                                <button type="button" class="pacom-btn pacom-btn--sm" data-open-dev-params="${a(r.id)}">配置</button>
                                <button type="button" class="pacom-btn pacom-btn--sm" data-ftt-dev="${a(r.id)}" ${e.canEdit?"":'disabled title="当前角色为只读权限"'}>单机自检</button>`)}`}
                              </div>
                            </td>
                          </tr>`).join("")}
              </tbody>
            </table>
          </div>

        </div>`}
      </div>
      ${Wo(e,!0)}
    </div>
  `}function sl(e){if(e.tree.projects.length===0)return Qt(e.canEdit,e.caps.spatial,"folder-kanban");const t=pa(e.canEdit,e.caps.deviceGroups,"待后端设备分组接口对接"),n=new Map(e.floorDevices.map(f=>[f.id,f])),o=e.groupSearch.trim().toLowerCase(),l=e.groups.filter(f=>[f.name,...f.deviceIds.map(b=>n.get(b)?.name??"")].some(b=>b.toLowerCase().includes(o))),u=l.filter(f=>f.track==="mesh_auto"),d=l.filter(f=>f.track==="cloud_biz"),v=l.find(f=>f.id===e.selectedGroupId)??l[0],r=f=>{const b=f.map($=>n.get($)?.name??$).slice(0,3);return b.length===0?"暂未编排成员设备":`${b.join("、")}${f.length>3?` 等 ${f.length} 台`:""}`},m=f=>{const b=f.deviceIds.map(y=>n.get(y)),$=f.track==="mesh_auto"&&f.groupType.includes("灯")&&!b.some(y=>y?.category==="lighting");return`
    <div class="pacom-setting-row dep-group-row" data-selected="${f.id===v?.id}">
      <div class="pacom-setting-meta" style="gap:4px;">
        <span class="pacom-setting-title" style="flex-wrap:wrap; row-gap:4px;">
          <button type="button" class="dep-text-button" data-select-group="${a(f.id)}" aria-expanded="${f.id===v?.id}">${a(f.name)}</button>
          <span class="pacom-badge pacom-badge--neutral" style="white-space:nowrap;">${a(f.groupType)}</span>
          ${$?'<span class="pacom-badge pacom-badge--warning" style="white-space:nowrap;">缺照明执行端</span>':""}
        </span>
        <span class="dep-group-desc">${f.deviceIds.length} 台成员 · ${b.filter(y=>!y||y.connectivity!=="online").length} 台待检查 ｜ ${a(r(f.deviceIds))}</span>
      </div>
      <div class="pacom-setting-control">
        <button type="button" class="pacom-btn pacom-btn--sm" data-test-group="${a(f.id)}" ${e.canEdit?"":'disabled title="需部署编辑权限"'}>组控测试</button>
        ${Ho("dep-group-"+f.id,f.name,`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-group="${a(f.id)}" ${t}>编辑</button>
        <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-group="${a(f.id)}" ${t}>删除</button>`)}
      </div>
    </div>`};return`
    <input type="search" class="pacom-input" aria-label="搜索分组或成员" placeholder="搜索组名或成员" data-group-search value="${a(e.groupSearch)}">
    <div class="dep-group-columns">
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title" style="display:inline-flex; align-items:center; gap:6px;">
            <span>端侧蓝牙 Mesh 自治组（${u.length}）</span>
            ${Xt("端侧蓝牙 Mesh 自治组说明","用于照明与人感/光感本地自治联动，断网仍可端侧执行；系统会自动纳入本层蓝牙适配器或边缘网关以防状态漏报。")}
          </h2>
        </div>
        <div class="pacom-settings-card">
          ${u.length===0?`<div class="pacom-setting-row"><span class="pacom-row-sub">${o?"没有匹配的端侧自治分组":"本层暂无端侧自治分组"}</span></div>`:u.map(m).join("")}
        </div>
      </section>

      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title" style="display:inline-flex; align-items:center; gap:6px;">
            <span>云端业务分组（${d.length}）</span>
            ${Xt("云端业务分组说明","适用于空调、标牌或行政部门批控场景，无需依赖蓝牙 Mesh 配网，可供空间总览与智能策略复用。")}
          </h2>
        </div>
        <div class="pacom-settings-card">
          ${d.length===0?`<div class="pacom-setting-row"><span class="pacom-row-sub">${o?"没有匹配的云端业务分组":"本层暂无云端业务分组"}</span></div>`:d.map(m).join("")}
        </div>
      </section>
    </div>
    ${v?`<section class="dep-section-card"><h3>${a(v.name)} · 成员</h3>${v.deviceIds.map(f=>{const b=n.get(f);return b?`<div class="pacom-setting-row"><span>${a(b.name)} <small>${a(Pa(b.connectivity,!!b.hardwareBinding).label)}</small></span><button class="pacom-btn" data-topo-jump="${a(f)}">定位设备</button></div>`:"<p>成员资料不可用</p>"}).join("")||"<p>尚未添加成员</p>"}</section>`:""}
  `}function ll(e){if(e.tree.projects.length===0)return Qt(e.canEdit,e.caps.spatial,"waypoints");const t=e.floorDevices,n=t.filter(l=>l.category==="gateway"),o=t.filter(l=>l.connectivity==="online");return`<div class="dep-summary-strip"><span>网关 <b>${n.length}</b></span><span>关联末端 <b>${t.filter(l=>l.category!=="gateway"&&l.hardwareBinding).length}</b></span><span>无线末端 <b>${t.filter(l=>l.category!=="gateway"&&l.hardwareBinding&&Rt(l)).length}</b> · 有线末端 <b>${t.filter(l=>l.category!=="gateway"&&l.hardwareBinding&&!Rt(l)).length}</b></span><span>在线 <b>${o.length} / ${t.length}</b></span><span>基线 ${e.edgeSync.version>0?`v${e.edgeSync.version}`:"待建立"} · ${e.edgeSync.dirty||!e.edgeSync.lastSyncedAt?"待同步":"已同步"}<small>最近同步 ${a(e.edgeSync.lastSyncedAt||"暂无记录")}</small></span></div>
    ${un("设备网络关系","topo-mode",[["mesh","硬件绑定"],["business","业务联动"]],e.topoMode)}
    ${e.meshFindings.length?`<div class="dep-section-card">${e.meshFindings.map(l=>`<p>${a(l.title)} ${l.deviceId?`<button class="pacom-btn" data-topo-jump="${a(l.deviceId)}">定位</button>`:""}</p>`).join("")}<button class="pacom-btn" data-clear-mesh-findings>清除结果</button></div>`:""}
    ${e.topoMode==="mesh"?Uo(e):`<div class="dep-binding-graph">${e.groups.map(l=>`<div class="dep-graph-branch"><strong class="dep-graph-root">${a(l.name)}<small>${a(l.groupType)}</small></strong><ul class="dep-graph-targets">${l.deviceIds.map(u=>{const d=t.find(v=>v.id===u);return d?`<li><button class="dep-graph-node" data-topo-jump="${a(u)}">${a(d.name)}</button></li>`:"<li>成员资料不可用</li>"}).join("")}</ul></div>`).join("")||"<p>尚未登记业务分组</p>"}</div>`}`}function Kt(e,t,n){return e?t?"":`disabled title="${a(n)}"`:'disabled title="当前角色为只读权限"'}function il(e,t,n){const{tree:o,canEdit:l,caps:u}=e;if(o.projects.length===0)return Qt(l,u.spatial,"layers");const d=o.projects.find(r=>r.id===e.activeProjectId)??o.projects[0],v=o.buildings.filter(r=>r.projectId===d.id);if(e.projectDrill==="building"||e.projectDrill==="floor"){const r=v.find(m=>m.id===e.activeBuildingId)??v[0]??null;if(!r)return xo(e,d,v);if(e.projectDrill==="floor"){const m=e.sortedBuildingFloors(r.id),f=m.find(b=>b.id===e.activeFloorId)??m[0]??null;if(f)return rl(e,d,r,m,f,t,n)}return cl(e,d,v,r)}return xo(e,d,v)}function Zo(e,t){return e.managedFloorMode==="selected"?t.length?`指定楼层 · ${t.length>6?`${t.length} 个已建楼层`:t.map(n=>n.name).join("、")}`:"指定楼层 · 尚未添加":e.managedFloorMode?`整栋 · 地上 ${e.aboveFloors} 层${e.belowFloors>0?` · 地下 ${e.belowFloors} 层`:""}${e.hasRoof?" · 含 RF":""}`:`已建 ${t.length} 个楼层 · 管理范围待确认`}function Go(e,t,n){return`<nav class="dep-project-location" aria-label="当前位置">
    <button type="button" class="dep-project-location-link" data-proj-drill="overview">${a(e)}</button>
    <span class="dep-project-location-sep" aria-hidden="true">›</span>
    ${n?`<button type="button" class="dep-project-location-link" data-proj-drill="building">${a(t)}</button><span class="dep-project-location-sep" aria-hidden="true">›</span><span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${a(n)}</span>`:`<span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${a(t)}</span>`}
  </nav>`}function xo(e,t,n){const{canEdit:o,caps:l}=e,u=Kt(o,l.spatial,"待后端空间建档接口对接"),d=Kt(o,l.createBuilding,"暂不支持创建楼宇与楼层"),v=n.flatMap(b=>e.sortedBuildingFloors(b.id)),r=_s(t),m=v.filter(b=>!!b.plan).length,f=[t.city,t.address].filter(Boolean).join(" · ")||"地址待补充";return`
    <section class="dep-project-config dep-project-config--overview" aria-label="项目空间结构">
      <div class="dep-project-strip">
        <div class="dep-project-strip-main">
          <div class="dep-project-cover" aria-hidden="true">${t.imageUrl?`<img src="${a(t.imageUrl)}" alt="" />`:X("building-2",20)}</div>
          <div class="dep-project-root-copy">
            <strong class="dep-project-root-name">${a(t.name)}</strong>
            <span class="pacom-row-sub">${a(f)}</span>
            <span class="pacom-row-sub">${n.length} 栋楼宇 · ${v.length} 个已建楼层${v.length?` · 底图 ${m}/${v.length}`:""}</span>
          </div>
        </div>
        <button type="button" class="pacom-btn" data-open-edit-proj="1" ${u}>编辑项目</button>
      </div>
      ${n.length===0?`<div class="dep-empty-card">
            <div class="dep-empty-icon">${X("building-2",20)}</div>
            <strong class="dep-empty-title">尚未添加楼宇</strong>
            <span class="pacom-row-sub">添加楼宇时，可选择管理整栋或指定楼层。</span>
            ${r?`<a class="pacom-btn" href="${a(r)}" target="_blank" rel="noopener noreferrer">项目地图 ${X("map-pin",14)}</a>`:""}
            <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-bld="1" ${d}>添加楼宇</button>
          </div>`:`<section class="dep-project-topology"><header><h2 class="pacom-section-title">空间拓扑</h2><div class="dep-tree-zoom"><output aria-label="当前缩放" data-tree-zoom-label>100%</output>${Po()}</div></header><div class="dep-tree-frame"><div data-spatial-tree class="dep-spatial-children-scroll" tabindex="0" aria-label="${a(t.name)}的楼宇">
            <div class="dep-tree-scene"><svg class="dep-tree-edges" aria-hidden="true"></svg><div class="dep-tree-root" aria-current="true">${X("building-2",16)} ${a(t.name)}</div><ul class="dep-spatial-children">
              ${n.map(b=>{const $=e.sortedBuildingFloors(b.id),y=$.filter(I=>!!I.plan).length,L=b.managedFloorMode==="whole"?pn(b,$):[];return`<li class="dep-spatial-branch">
                  <article class="dep-building-card dep-project-building-card">
                    <button type="button" class="dep-project-building-open" data-drill-building="${a(b.id)}" aria-label="进入 ${a(b.name)} 楼层配置">
                      <span class="dep-building-stage">
                        ${b.imageUrl?`<img src="${a(b.imageUrl)}" alt="" />`:`<span class="dep-project-building-no-image">${X("building-2",20)}<span>未上传楼宇图片</span></span>`}
                      </span>
                      <span class="dep-building-body">
                        <span class="dep-building-name"><span>${a(b.name)}</span></span>
                        <span class="pacom-row-sub dep-project-managed-description">${a(Zo(b,$))}</span>
                        <span class="pacom-row-sub">${$.length?`底图 ${y}/${$.length}${y===$.length?" · 已齐全":` · 待上传 ${$.length-y} 层`}`:"尚未添加楼层"}</span>
                      </span>
                      <span class="dep-building-arrow" aria-hidden="true">查看楼层 ${X("chevron-right",14)}</span>
                    </button>
                    <div class="dep-project-building-actions">
                      ${L.length?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-fill-missing-floors="${a(b.id)}" ${u}>补齐 ${L.length} 个规划楼层</button>`:"<span></span>"}
                      <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-building="${a(b.id)}" ${u}>编辑</button>
                    </div>
                  </article>
                </li>`}).join("")}
            </ul></div>
          </div></div><footer>${r?`<a class="pacom-btn" href="${a(r)}" target="_blank" rel="noopener noreferrer">查看项目地图 ${X("map-pin",14)}</a>`:'<span class="pacom-row-sub">待补充项目位置</span>'}</footer></section>`}
    </section>
  `}function cl(e,t,n,o){const{canEdit:l,caps:u}=e,d=Kt(l,u.spatial,"待后端空间建档接口对接"),v=e.sortedBuildingFloors(o.id),r=v.filter(c=>!c.plan),m=r.length,f=m===1?r[0]:null,b=v.filter(c=>e.tree.zones.filter(U=>U.floorId===c.id).length===0).length,$=o.managedFloorMode==="whole"?pn(o,v):[],y=v.filter(c=>!c.areaSqm),L=y.filter(c=>c.kind==="above"?!0:c.kind==="below"?e.batchAreaIncludeBelow:c.kind==="roof"?e.batchAreaIncludeRoof:!1),I=e.floorListSearch.trim().toLowerCase(),h=v.filter(c=>{if(e.floorListFilter==="missing_plan"&&c.plan||e.floorListFilter==="missing_zone"&&e.tree.zones.filter(U=>U.floorId===c.id).length>0)return!1;if(I){const U=e.tree.zones.filter(W=>W.floorId===c.id).map(W=>W.name).join(" ");if(!`${c.name} ${U}`.toLowerCase().includes(I))return!1}return!0});return`
    <div class="dep-project-config dep-project-config--building">
    <div class="dep-drill-bar">
      <div class="dep-project-heading-copy">
        ${Go(t.name,o.name)}
        <div class="dep-project-heading-meta">
        ${n.length>1?`<select class="pacom-select" name="drillBuildingSelect" data-switch-drill-building aria-label="切换当前楼宇">
                 ${n.map(c=>`<option value="${a(c.id)}" ${c.id===o.id?"selected":""}>${a(c.name)}</option>`).join("")}
               </select>`:""}
        <span class="pacom-row-sub dep-project-managed-description">${a(Zo(o,v))}</span>
        </div>
      </div>
      <div class="pacom-unified-head-actions">
        <div class="dep-row-menu-wrap dep-l2-more-wrap">
          <button type="button" class="pacom-square-icon-btn" data-toggle-l2-more="1" aria-haspopup="menu" aria-expanded="${e.l2MoreOpen}" aria-label="更多楼宇操作" title="更多楼宇操作">
            ${X("more-horizontal",16)}
          </button>
          ${e.l2MoreOpen?`<div class="dep-row-menu" role="menu" style="min-width:148px;">
                   <button type="button" class="dep-row-menu-item" role="menuitem" data-edit-building="${a(o.id)}" ${d}>楼宇参数</button>
                   ${y.length>0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-batch-fill-area="${a(o.id)}" ${d}>批量填面积</button>`:""}
                   ${v.length>0&&$.length>0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-fill-missing-floors="${a(o.id)}" ${d}>补齐缺失 ${$.length} 层</button>`:""}
                   ${v.length>0&&m===0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-open-batch-modal="1" ${d}>批量替换底图</button>`:""}
                 </div>`:""}
        </div>
        ${v.length?`<button type="button" class="pacom-btn" data-open-new-floor="1" ${d}>新增楼层</button>`:""}
        ${f?`<label class="pacom-btn pacom-btn--primary dep-project-upload" style="opacity:${!l||!u.spatial?"0.45":"1"};">
                 <span>上传 ${a(f.name)} 底图</span>
                 <input type="file" class="dep-project-file-input" name="singleMissingPlan_${a(f.id)}" accept="image/*" data-upload-floor="${a(f.id)}" ${d} />
               </label>`:m>1?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-batch-modal="1" ${d}>批量上传底图</button>`:""}
      </div>
    </div>

    ${v.length===0?`
        <div class="dep-empty-card">
          <div class="dep-empty-icon">${X("layers",20)}</div>
          <strong class="dep-empty-title">${a(o.name)} 暂无楼层</strong>
          <span class="pacom-row-sub">先添加需要管理的楼层，再上传对应的平面底图。</span>
          <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-floor="1" ${d}>新增楼层</button>
        </div>`:`
        <div class="pacom-log-toolbar">
          <div class="pacom-log-filters">
            <div class="pacom-tabs" role="tablist" aria-label="楼层筛选">
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorListFilter==="all"}" data-floor-list-filter="all">全部 ${v.length}</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorListFilter==="missing_plan"}" data-floor-list-filter="missing_plan">缺底图 ${m}</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorListFilter==="missing_zone"}" data-floor-list-filter="missing_zone">缺功能区 ${b}</button>
            </div>
            <input class="pacom-input" name="floorListSearch" style="width:220px;" data-floor-list-search placeholder="搜索楼层或功能区…" value="${a(e.floorListSearch)}" aria-label="搜索楼层或功能区" />
          </div>
        </div>

        ${e.batchAreaOpen?`<form data-apply-batch-area="${a(o.id)}" class="pacom-card" style="padding:14px 16px; gap:10px;">
                 <div style="display:flex; align-items:flex-end; justify-content:space-between; gap:12px; flex-wrap:wrap;">
                   <div style="display:flex; align-items:flex-end; gap:14px; flex-wrap:wrap;">
                     <label class="dep-field" style="width:190px;">
                       <span class="dep-field-label">标准层面积 (m²)</span>
                       <input class="pacom-input" name="batchStdArea" type="number" step="0.1" min="1" placeholder="填写实际标准层面积" required ${d} />
                     </label>
                     <div style="display:flex; align-items:center; gap:14px; padding-bottom:6px; font-size:13px; color:var(--pacom-text-secondary); flex-wrap:wrap;">
                       <label style="display:inline-flex; align-items:center; gap:6px; cursor:pointer;"><input type="checkbox" name="incBelow" data-batch-area-opt="below" ${e.batchAreaIncludeBelow?"checked":""} />包含地下层</label>
                       <label style="display:inline-flex; align-items:center; gap:6px; cursor:pointer;"><input type="checkbox" name="incRoof" data-batch-area-opt="roof" ${e.batchAreaIncludeRoof?"checked":""} />包含屋面层 (RF)</label>
                     </div>
                   </div>
                   <div style="display:inline-flex; gap:8px;">
                     <button type="button" class="pacom-btn pacom-btn--sm" data-close-batch-area="1">取消</button>
                     <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${L.length===0||!l||!u.spatial?"disabled":""}>应用至 ${L.length} 个空缺层</button>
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
                ${h.length===0?'<tr><td colspan="6"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>当前筛选无匹配楼层</strong><span>可切换回「全部」查看已建楼层。</span></div></td></tr>':h.map(c=>{const U=e.tree.zones.filter(W=>W.floorId===c.id);return`
                            <tr style="cursor:pointer;" data-drill-floor="${a(c.id)}">
                              <td>
                                <div style="display:inline-flex; align-items:center; gap:8px;">
                                  <span class="pacom-dot ${c.plan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                  <strong>${a(c.name)}</strong>
                                </div>
                              </td>
                              <td><span class="pacom-row-sub">${c.areaSqm?`${c.areaSqm} m²`:"—"}</span></td>
                              <td><div class="dep-project-boundary-summary">${c.managementBoundary?.mode==="partial"?`<span>部分区域</span><span class="pacom-row-sub">${a(c.managementBoundary.areaName)}</span>${Jt(c)?'<span class="pacom-badge pacom-badge--warning">边界待复核</span>':""}`:"<span>整层</span>"}</div></td>
                              <td>
                                <div style="display:inline-flex; align-items:center; gap:8px;">
                                  ${c.plan?`<button type="button" class="dep-floor-thumb" data-open-lightbox="1" data-lb-title="${a(o.name)} ${a(c.name)} 平面底图" data-lb-src="${a(c.plan.imageUrl)}" title="查看大图"><img src="${a(c.plan.imageUrl)}" alt="${a(c.name)}" /></button>
                                         <span class="pacom-badge ${e.planChangeAlerts[c.id]?"pacom-badge--warning":"pacom-badge--online"}">${e.planChangeAlerts[c.id]?"换图待核对":"已就绪"}</span>`:'<span class="pacom-badge pacom-badge--warning">待上传</span>'}
                                  <label class="pacom-btn pacom-btn--ghost pacom-btn--sm dep-project-upload" data-stop-row="1" style="opacity:${!l||!u.spatial?"0.45":"1"};">
                                    <span>${c.plan?"替换":"上传"}</span>
                                    <input type="file" class="dep-project-file-input" name="floorPlan_${a(c.id)}" accept="image/*" data-upload-floor="${a(c.id)}" ${d} />
                                  </label>
                                </div>
                              </td>
                              <td>
                                ${U.length>0?`<span>${U.length} 区</span> <span class="pacom-row-sub" style="margin-left:4px;">${a(U.slice(0,2).map(W=>W.name.replace(new RegExp(`^${c.name}\\s*`,"i"),"")).join("、"))}${U.length>2?"…":""}</span>`:'<span class="pacom-row-sub">未划分</span>'}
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
            <span>显示 ${h.length} / ${v.length} 层 ｜ 已传底图 ${v.length-m} 层</span>
          </div>
        </div>`}
    </div>
  `}function rl(e,t,n,o,l,u,d){const{canEdit:v,caps:r}=e,m=Kt(v,r.spatial,"待后端空间建档接口对接"),f=Kt(v,r.floorDocs,"待后端工程资料接口对接"),b=e.tree.zones.filter(h=>h.floorId===l.id),$=e.floorDocs.filter(h=>h.floorId===l.id),y=e.floorDevices.filter(h=>h.floorId===l.id),L=o.filter(h=>h.id!==l.id),I=v&&r.spatial;return`
    <div class="dep-project-config dep-project-config--floor">
    <div class="dep-drill-bar">
      <div class="dep-project-heading-copy">
        ${Go(t.name,n.name,l.name)}
        <div class="dep-project-heading-meta">
          <span class="pacom-row-sub">${l.plan?`底图 v${l.plan.planVersion}`:"待上传底图"} · ${b.length} 个功能区</span>
        </div>
      </div>
      ${l.plan?`<div class="pacom-unified-head-actions">
        <button type="button" class="pacom-btn" data-jump-floor-marking="${a(l.id)}">前往设备标记 →</button>
      </div>`:""}
    </div>

    <div class="dep-floor-workbench">
      <div class="dep-fit-area">${Bo(o,l.id,"drill-floor-btn")}${l.plan?Po():""}</div>
      <button type="button" data-floor-inspector class="pacom-btn dep-inspector-switch" aria-expanded="true">收起详情</button>
      ${l.plan?u(l):""}
    <div class="dep-plan-preview-box" ${I?`data-single-floor-drop="${a(l.id)}"`:""}>
      ${l.plan?`<div class="dep-plan-toolbar">
        <button type="button" class="dep-plan-tool-btn" data-open-lightbox="1" data-lb-title="${a(n.name)} ${a(l.name)} 平面底图" data-lb-src="${a(l.plan.imageUrl)}">查看大图</button>
        <label class="dep-plan-tool-btn dep-project-upload" style="opacity:${I?"1":"0.45"};">
          <span>替换底图</span>
          <input type="file" class="dep-project-file-input" name="floorPlanDrop_${a(l.id)}" accept="image/*" data-upload-floor="${a(l.id)}" ${m} />
        </label>
        ${l.managementBoundary?.mode==="partial"||b.some(h=>h.outline)?"":`<button type="button" class="dep-plan-tool-btn" style="color:var(--pacom-status-critical);" data-clear-floor-plan="${a(l.id)}" ${m}>移除底图</button>`}
      </div>`:""}
      ${l.plan?d(l):`<div class="dep-plan-empty-drop">
               <div class="dep-empty-icon">${X("upload",20)}</div>
               <strong style="font-size:14px; font-weight:450; color:var(--pacom-text-primary);">${a(l.name)} 尚未上传平面底图</strong>
               <span class="pacom-row-sub">${I?"拖拽图片到此处，或选择文件。支持 WebP / PNG / JPG。":v?"底图上传功能暂不可用。":"可由具有编辑权限的成员上传底图。"}</span>
               ${I?`<label class="pacom-btn pacom-btn--primary dep-project-upload">
                 <span>选择平面图文件</span>
                 <input type="file" class="dep-project-file-input" name="floorPlanEmpty_${a(l.id)}" accept="image/*" data-upload-floor="${a(l.id)}" ${m} />
               </label>`:""}
             </div>`}
    </div>

    ${l.plan?"":u(l)}
    </div>

    <section class="pacom-section">
      <div class="pacom-section-head">
        <h2 class="pacom-section-title">楼层属性与空间划分</h2>
        <span class="pacom-row-sub">已关联 ${y.length} 台设备 ｜ ${b.length} 个功能区</span>
      </div>
      <div class="pacom-settings-card">
        <div class="pacom-setting-row pacom-setting-row--end">
          <form data-save-floor="${a(l.id)}" style="display:flex; align-items:flex-end; gap:12px; flex-wrap:wrap; flex:1;">
            <label class="dep-field" style="width:120px;">
              <span class="dep-field-label">楼层名称</span>
              <input class="pacom-input" name="fName" value="${a(l.name)}" required ${m} />
            </label>
            <label class="dep-field" style="width:150px;">
              <span class="dep-field-label">建筑面积 (m²)</span>
              <input class="pacom-input" name="fArea" type="number" step="0.1" value="${a(l.areaSqm??"")}" placeholder="选填" ${m} />
            </label>
            <button type="submit" class="pacom-btn" ${m}>保存属性</button>
          </form>
          <button type="button" class="pacom-btn pacom-btn--danger" data-delete-floor="${a(l.id)}" ${!v||!r.spatial||y.length>0?`disabled title="${y.length>0?`已关联 ${y.length} 台设备，请先解绑后再删除`:v?"待后端空间建档接口对接":"当前角色为只读权限"}"`:""}>删除楼层</button>
        </div>

        <div class="pacom-setting-row" style="justify-content:space-between; gap:12px;">
          <div style="display:flex; align-items:center; gap:8px;">
            <div class="pacom-tabs" role="tablist" aria-label="楼层附属配置">
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorDetailTab==="zones"}" data-floor-detail-tab="zones">功能区（${b.length}）</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorDetailTab==="docs"}" data-floor-detail-tab="docs">工程资料（${$.length}）</button>
            </div>
            ${Xt("功能区与工程资料说明","功能区用于按办公区、实验区、会议室等逻辑范围归类设备与策略；跨楼层复用名称和类型，轮廓在各层图纸上分别绘制。")}
          </div>
          ${e.floorDetailTab==="zones"?b.length>0&&L.length>0?`<button type="button" class="pacom-btn" data-open-copy-zones="${a(l.id)}" ${m}>复用至其他层…</button>`:"":`<label class="pacom-btn" style="cursor:${!v||!r.floorDocs?"not-allowed":"pointer"}; opacity:${!v||!r.floorDocs?"0.45":"1"};">
                   <span>+ 关联文件</span>
                   <input type="file" name="attachDoc_${a(l.id)}" accept=".pdf,.xlsx,.xls,.csv,.doc,.docx,.dwg,.png,.jpg,.jpeg,.webp,.txt" data-attach-doc="${a(l.id)}" style="display:none;" ${f} />
                 </label>`}
        </div>

        ${e.floorDetailTab==="zones"?`
              ${b.length===0?`
                  <div class="pacom-setting-row" style="flex-direction:column; align-items:flex-start; gap:10px;">
                    <span class="pacom-row-sub">可用模板批量添加功能区名称，再在图上绘制轮廓。</span>
                    <div style="display:flex; flex-wrap:wrap; gap:8px;">
                      ${To.map(h=>`<button type="button" class="pacom-btn pacom-btn--sm" data-apply-zone-tpl="${a(h.key)}" data-tpl-floor="${a(l.id)}" ${m}>+ ${a(h.label)}</button>`).join("")}
                    </div>
                  </div>`:b.map(h=>e.editingZoneId===h.id?`
                            <form class="pacom-setting-row" style="gap:10px; justify-content:flex-start; align-items:flex-end;" data-save-edit-zone="${a(h.id)}" data-zone-floor="${a(l.id)}">
                              <label class="dep-field" style="width:220px;">
                                <span class="dep-field-label">功能区名称</span>
                                <input class="pacom-input" name="zName" maxlength="80" value="${a(h.name)}" required ${m} />
                              </label>
                              <label class="dep-field" style="width:140px;">
                                <span class="dep-field-label">空间类型</span>
                                <select class="pacom-select" name="zCat" ${m}>
                                  ${Object.keys(ra).map(c=>`<option value="${c}" ${h.category===c?"selected":""}>${ra[c]}</option>`).join("")}
                                </select>
                              </label>
                              <button type="submit" class="pacom-btn pacom-btn--primary" ${m}>保存</button>
                              <button type="button" class="pacom-btn" data-cancel-edit-zone="1">取消</button>
                            </form>`:`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">${a(h.name)} <span class="pacom-badge pacom-badge--neutral">${a(ra[h.category]??h.category)}</span></span><span class="pacom-row-sub">${h.outline?ga(h,l)?"轮廓待复核":"已绘制轮廓":"待绘制"}</span>
                              </div>
                              <div class="pacom-setting-control">
                                ${l.plan?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-zone-list-draw="${a(h.id)}" ${Jt(l)?'disabled title="请先复核管理边界"':m}>${h.outline?ga(h,l)?"复核轮廓":"编辑轮廓":"绘制轮廓"}</button>`:""}
                                <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-zone="${a(h.id)}" ${m}>编辑资料</button>
                                <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-zone="${a(h.id)}" ${m}>删除</button>
                              </div>
                            </div>`).join("")}
              <form class="pacom-setting-row" style="gap:10px; justify-content:flex-start; align-items:flex-end;" data-add-zone="${a(l.id)}">
                <label class="dep-field" style="width:240px;">
                  <span class="dep-field-label">新增功能区</span>
                  <input class="pacom-input" name="zoneName" maxlength="80" placeholder="如：${a(l.name)} 东侧实验区" required ${m} />
                </label>
                <label class="dep-field" style="width:140px;">
                  <span class="dep-field-label">空间类型</span>
                  <select class="pacom-select" name="zoneCat" ${m}>
                    ${Object.keys(ra).map(h=>`<option value="${h}">${ra[h]}</option>`).join("")}
                  </select>
                </label>
                <button type="submit" class="pacom-btn" ${m}>+ 添加功能区</button>
              </form>`:$.length===0?'<div class="pacom-setting-row"><span class="pacom-row-sub">本层暂无关联竣工图纸或设备手册，可点击右上角「+ 关联文件」挂载。</span></div>':$.map(h=>`
                    <div class="pacom-setting-row">
                      <div class="pacom-setting-meta">
                        <span class="pacom-setting-title">${a(h.name)}</span>
                        <span class="pacom-row-sub">${a(h.boundScope)} · ${h.planVersion?`关联底图 v${h.planVersion}`:"未记录底图版本"} ｜ ${a(h.size)} ｜ ${a(h.updatedAt)}</span>
                      </div>
                      <div class="pacom-setting-control">
                        <select class="pacom-select" name="docCat_${a(h.id)}" data-doc-category="${a(h.id)}" aria-label="资料分类" style="width:108px;" ${Kt(v,r.manageDocs,"待后端资料分类接口对接")}>
                          ${Vs.map(c=>`<option value="${c}" ${h.category===c?"selected":""}>${c}</option>`).join("")}
                        </select>
                        <button type="button" class="pacom-btn pacom-btn--sm" data-preview-doc="${a(h.id)}">${h.fileUrl?"打开":"查阅"}</button>
                        <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-doc="${a(h.id)}" ${Kt(v,r.manageDocs,"待后端工程资料删除接口对接")}>删除</button>
                      </div>
                    </div>`).join("")}
      </div>
    </section>
    </div>
  `}function nn(e,t,n){const o=e.projects.find(d=>d.id===t?.projectId);if(!o)return{level:"overview",projectId:(e.projects.find(v=>v.id===n)??e.projects[0])?.id??""};const l=e.buildings.find(d=>d.id===t?.buildingId&&d.projectId===o.id);if(!l||t?.level==="overview")return{level:"overview",projectId:o.id};const u=e.floors.find(d=>d.id===t?.floorId&&d.buildingId===l.id);return!u||t?.level!=="floor"?{level:"building",projectId:o.id,buildingId:l.id}:{level:"floor",projectId:o.id,buildingId:l.id,floorId:u.id}}function Aa(e,t){e.selected=t,e.insertAfter=void 0;const n=e.vertices[t];n&&(e.cursor={...n})}function dl(e,{floor:t,zones:n}){const o=n.find(l=>l.id===e.id);return(!e.id||!!o)&&e.revision===(o?.revision??0)&&e.planVersion===t.plan?.planVersion&&e.boundaryRevision===(t.managementBoundary?.revision??0)}const ca=e=>Math.round(Math.max(0,Math.min(1,e))*1e4)/1e4,pl={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},on=e=>`left:${e.x*100}%;top:${e.y*100}%`;function ul(){const e=new Map,t=new Map;function n(u,d){if(!u.plan)return;const v=structuredClone(d?.outline?.vertices??[]);e.set(u.id,{id:d?.id,name:d?.name??"",category:d?.category??"office",revision:d?.revision??0,planVersion:u.plan.planVersion,boundaryRevision:u.managementBoundary?.revision??0,vertices:v,history:[],selected:-1,cursor:v.at(-1)??{x:.5,y:.5},saving:!1,error:""}),d&&t.set(u.id,d.id)}function o(u){const{floor:d,zones:v,devices:r,canWrite:m}=u;if(!d.plan)return"";const f=e.get(d.id),b=f&&m(f.id)?f:void 0,$=v.find(U=>U.id===t.get(d.id)),y=Jt(d),L=!!(b&&(b.conflict||!dl(b,u))),I=!!b&&!L,h=v.filter(U=>U.outline).length,c=b?.saving?" disabled":"";return`<section class="dep-zone-studio" data-zone-workspace="${a(d.id)}" aria-label="楼层功能区图纸">
      <div class="dep-zone-tools">
        ${b?`<strong>${b.id?"编辑功能区":"绘制功能区"}</strong>`:`${v.length>6?'<input class="pacom-input" type="search" placeholder="搜索功能区" aria-label="搜索本层功能区" data-zone-search>':""}<label class="dep-zone-choice">功能区
          <select class="pacom-select" data-zone-choice>
            <option value="">全部功能区（${v.length}）</option>
            ${v.map(U=>`<option value="${a(U.id)}"${U.id===$?.id?" selected":""}>${a(U.name)}${U.outline?ga(U,d)?" · 待复核":"":" · 待绘制"}</option>`).join("")}
          </select></label>
          ${$&&m($.id)?`<button type="button" class="pacom-btn" data-zone-edit${y?" disabled":""}>${$.outline?ga($,d)?"复核轮廓":"编辑轮廓":"绘制轮廓"}</button>
            <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-remove>删除功能区</button>`:""}
          ${m()?`<button type="button" class="pacom-btn" data-zone-new${y?" disabled":""}>绘制功能区</button>`:""}`}
      </div>
      ${I?`<div class="dep-zone-tools">
        <label class="dep-boundary-field"><span>功能区名称</span><input class="pacom-input" maxlength="80" data-zone-name value="${a(b.name)}"${c}></label>
        <label class="dep-boundary-field"><span>空间类型</span><select class="pacom-select" data-zone-type${c}>${Object.entries(ra).map(([U,W])=>`<option value="${U}"${b.category===U?" selected":""}>${W}</option>`).join("")}</select></label>
      </div>`:""}
      <div class="dep-zone-paper"><div class="dep-zone-image">
        <img src="${a(d.plan.imageUrl)}" alt="${a(d.name)} 平面底图" draggable="false">
        ${Wn(d,v,{selectedId:$?.id,omitId:I?b.id:void 0,action:b?void 0:"pick-zone",labels:!b})}
        ${r.filter(U=>U.floorId===d.id&&U.planPoint).map(U=>`<span class="dep-zone-device" data-zone-device="${a(U.id)}" style="${on(U.planPoint)}" title="${a(U.name)}"></span>`).join("")}
        ${I?`<div class="dep-zone-draw" data-zone-canvas tabindex="0" aria-label="功能区图纸。方向键移动光标，回车落点。">
          <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true"><polygon class="plan-zone-shape is-selected" data-zone-line /></svg>
          <div data-zone-handles aria-hidden="true"></div><span class="dep-zone-cursor" data-zone-cursor></span>
        </div>`:""}
      </div></div>
      ${L?`<p role="status">图纸、边界或功能区已更新。请重新载入后核对轮廓。</p>
        <div class="dep-zone-tools"><button type="button" class="pacom-btn" data-zone-reload>载入最新图纸</button><button type="button" class="pacom-btn" data-zone-cancel>取消</button></div>`:""}
      ${I?`<p class="pacom-row-sub">沿边线依次点选顶点。可拖动顶点，或选中顶点后在图上点选新位置。键盘用方向键移动，回车落点。</p>
        <div class="dep-zone-tools">
          <select class="pacom-select" data-zone-vertex aria-label="选择要编辑的顶点"${c}></select>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-insert${c}>在其后加点</button>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-drop-vertex${c}>删除顶点</button>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-undo${c}>撤销</button>
          <span class="pacom-row-sub" data-zone-count aria-live="polite"></span>
        </div>
        <p class="dep-boundary-error" role="status" data-zone-error></p>
        <div class="dep-zone-tools dep-zone-commit"><button type="button" class="pacom-btn" data-zone-cancel${c}>取消</button>
          <button type="button" class="pacom-btn pacom-btn--primary" data-zone-save>${b.saving?"保存中…":"保存功能区"}</button></div>`:!L&&(y||h<v.length)?`<p class="pacom-row-sub">${y?"请先在管理边界中复核新图纸，再编辑功能区。":`本层有 ${v.length-h} 个功能区待绘制。`}</p>`:""}
    </section>`}function l(u,d,v){const{floor:r,zones:m}=d,f=u.querySelector("[data-zone-workspace]");if(!f||f.dataset.zoneWorkspace!==r.id)return;const b=w=>f.querySelector(w),$=w=>{f.isConnected&&(f.outerHTML=o(d),l(u,d,v),u.querySelector(w)?.focus())},y=w=>{t.set(r.id,w),$("[data-zone-choice]")};b("[data-zone-search]")?.addEventListener("input",w=>{const C=w.currentTarget.value.trim().toLowerCase();f.querySelectorAll("[data-zone-choice] option").forEach(B=>{B.hidden=!!B.value&&!B.text.toLowerCase().includes(C)})}),b("[data-zone-choice]")?.addEventListener("change",w=>y(w.currentTarget.value)),f.querySelectorAll("[data-pick-zone]").forEach(w=>w.addEventListener("click",()=>y(w.dataset.pickZone)));const L=m.find(w=>w.id===t.get(r.id));b("[data-zone-new]")?.addEventListener("click",()=>{n(r),$("[data-zone-name]")}),b("[data-zone-edit]")?.addEventListener("click",()=>{n(r,L),$("[data-zone-name]")}),b("[data-zone-remove]")?.addEventListener("click",()=>{L&&v.remove(L)}),b("[data-zone-cancel]")?.addEventListener("click",()=>{e.delete(r.id),$("[data-zone-choice]")}),b("[data-zone-reload]")?.addEventListener("click",async()=>{e.delete(r.id),await v.reload()});const I=e.get(r.id),h=b("[data-zone-canvas]");if(!I||!h)return;const c=I,U=b("[data-zone-vertex]"),W=b("[data-zone-save]"),F=b("[data-zone-name]"),j=b("[data-zone-type]"),ie=b("[data-zone-drop-vertex]"),ce=b("[data-zone-insert]"),xe=b("[data-zone-undo]"),re=b("[data-zone-handles]"),le=b("[data-zone-line]"),Z=b("[data-zone-cursor]"),ae=b("[data-zone-error]"),Me=b("[data-zone-count]");function je(w){le.setAttribute("points",Nn(w)),re.innerHTML=w.map((C,B)=>`<i class="dep-zone-handle${B===c.selected?" is-selected":""}" style="${on(C)}"></i>`).join(""),Z.style.cssText=on(c.cursor)}function z(){je(c.vertices);const w=c.insertAfter===void 0?"新增顶点":`在顶点 ${c.insertAfter+1} 后新增`;U.innerHTML=`<option value="-1">${w}</option>`+c.vertices.map((B,V)=>`<option value="${V}">顶点 ${V+1}</option>`).join(""),U.value=String(c.selected),ie.disabled=c.saving||c.selected<0,ce.disabled=ie.disabled||c.vertices.length>=qa,xe.disabled=c.saving||!c.history.length,Me.textContent=`${c.vertices.length} 个顶点`;const C=ps(r,m,c.vertices,c.id);ae.textContent=c.error||(c.vertices.length>=3?C:""),ae.hidden=!ae.textContent,W.disabled=c.saving||!c.name.trim()||!!C}function Q(w,C){c.history.push(c.vertices),c.vertices=w,Aa(c,C),c.error="",z()}function fe(w){if(!c.saving)if(c.cursor=w,c.selected>=0){const C=c.vertices[c.selected];(C.x!==w.x||C.y!==w.y)&&Q(c.vertices.map((B,V)=>V===c.selected?w:B),c.selected)}else if(c.vertices.length<qa){const C=[...c.vertices];C.splice(c.insertAfter===void 0?C.length:c.insertAfter+1,0,w),Q(C,-1)}else c.error=`最多可绘制 ${qa} 个顶点。`,z()}const P=w=>{const C=h.getBoundingClientRect();return{x:ca((w.clientX-C.left)/C.width),y:ca((w.clientY-C.top)/C.height)}};let G;h.addEventListener("pointerdown",w=>{if(w.button!==0||c.saving||G)return;w.preventDefault(),h.focus({preventScroll:!0});const C=P(w),B=h.getBoundingClientRect();let V=-1,$e=w.pointerType==="touch"?13:8;c.vertices.forEach((x,Y)=>{const N=Math.hypot((C.x-x.x)*B.width,(C.y-x.y)*B.height);N<$e&&(V=Y,$e=N)}),V>=0&&Aa(c,V),G={id:w.pointerId,vertex:V,x:w.clientX,y:w.clientY},h.setPointerCapture(w.pointerId),z()}),h.addEventListener("pointermove",w=>{if(G?.id!==w.pointerId||G.vertex<0)return;const C=P(w);je(c.vertices.map((B,V)=>V===G.vertex?C:B))}),h.addEventListener("pointerup",w=>{if(G?.id!==w.pointerId)return;const C=Math.hypot(w.clientX-G.x,w.clientY-G.y)>2;G.vertex<0||C?fe(P(w)):z(),G=void 0}),h.addEventListener("pointercancel",()=>{G=void 0,z()}),h.addEventListener("keydown",w=>{if(c.saving)return;const C=pl[w.key];if(C){w.preventDefault();const B=w.shiftKey?.05:.01;c.cursor={x:ca(c.cursor.x+C[0]*B),y:ca(c.cursor.y+C[1]*B)},Z.style.cssText=on(c.cursor)}else(w.key==="Enter"||w.key===" ")&&(w.preventDefault(),fe({...c.cursor}))}),U.addEventListener("change",()=>{Aa(c,Number(U.value)),z(),h.focus()}),F.addEventListener("input",()=>{c.name=F.value,z()}),j.addEventListener("change",()=>{c.category=j.value}),ce.addEventListener("click",()=>{const w=c.selected,C=c.vertices[w],B=c.vertices[(w+1)%c.vertices.length];Aa(c,-1),c.insertAfter=w,c.cursor={x:ca((C.x+B.x)/2),y:ca((C.y+B.y)/2)},z(),h.focus()}),ie.addEventListener("click",()=>{Q(c.vertices.filter((w,C)=>C!==c.selected),-1),h.focus()}),xe.addEventListener("click",()=>{c.vertices=c.history.pop(),Aa(c,-1),c.error="",z(),h.focus()}),W.addEventListener("click",async()=>{if(!(W.disabled||c.saving)){c.saving=!0;for(const w of f.querySelectorAll("input,select,button"))w.disabled=!0;W.textContent="保存中…";try{const w=await v.save({id:c.id,name:c.name.trim(),category:c.category,floorId:r.id,expectedRevision:c.revision,drawing:{vertices:structuredClone(c.vertices),expectedPlanVersion:c.planVersion,expectedBoundaryRevision:c.boundaryRevision}});e.get(r.id)===c&&e.delete(r.id),t.set(r.id,w.id),v.saved(w)}catch(w){c.saving=!1,c.conflict=[404,409,412].includes(Number(w?.status))||/^(404|409|412) /.test(String(w instanceof Error?w.message:w)),c.error=(w instanceof Error?w.message:String(w)).replace(/^\d{3} [A-Z_]+: /,""),f.isConnected?$(c.conflict?"[data-zone-reload]":"[data-zone-name]"):u.querySelector("[data-zone-workspace]")?.dataset.zoneWorkspace===r.id&&await v.reload()}}}),z()}return{render:o,bind:l,open(u,d){e.has(u.id)||n(u,d)},removed(u,d){e.get(u)?.id===d&&e.delete(u),t.get(u)===d&&t.delete(u)}}}const sn=e=>Math.round(Math.max(0,Math.min(1,e))*1e4)/1e4;function Ko(e,t){const n=e.map(({x:d,y:v})=>`${d*1e3},${v*1e3}`).join(" "),o=e.length>=3?`<polygon class="dep-boundary-outline" points="${n}"/>`:`<polyline class="dep-boundary-outline" points="${n}"/>`,l=e.map(({x:d,y:v})=>`<circle class="dep-boundary-vertex" cx="${d*1e3}" cy="${v*1e3}" r="7" />`).join(""),u=t?`<circle class="dep-boundary-cursor" cx="${t.x*1e3}" cy="${t.y*1e3}" r="12" />`:"";return o+l+u}function cn(e){return!e.saving&&(e.mode==="whole"||e.areaName.trim().length>0&&e.areaName.trim().length<=80&&Tn(e.vertices))}function So(e){const t=e.managementBoundary,n=t?.mode==="partial"?structuredClone(t.vertices):[];return{expectedPlanVersion:e.plan?.planVersion??0,expectedBoundaryRevision:t?.revision??0,mode:e.plan?"partial":"whole",areaName:t?.mode==="partial"?t.areaName:"",vertices:structuredClone(n),saving:!1,error:""}}function Yo(e,t){return t.expectedPlanVersion===(e.plan?.planVersion??0)&&t.expectedBoundaryRevision===(e.managementBoundary?.revision??0)}function ml(e,t){if(!Yo(e,t))return`<div class="dep-boundary-editor">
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
          <svg data-boundary-canvas viewBox="0 0 1000 1000" preserveAspectRatio="none" tabindex="0" aria-label="管理边界图纸。方向键移动，回车添加顶点。">${Ko(t.vertices)}</svg>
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
      <button type="button" class="pacom-btn pacom-btn--primary" data-boundary-save${cn(t)?"":" disabled"}>${t.saving?"保存中…":"保存管理边界"}</button>
    </div>
  </div>`}function gl(){const e=new Map;function t(o,l){const u=o.managementBoundary,d=l?e.get(o.id):void 0,v=Jt(o),r=u?.mode==="partial"?`${u.areaName} · 部分区域${v?" · 待复核":""}`:"整层";return`<section class="pacom-settings-card dep-boundary-panel" data-floor-management-boundary="${a(o.id)}" data-boundary-plan-version="${o.plan?.planVersion??0}" data-boundary-revision="${u?.revision??0}" aria-label="管理边界">
      <div class="dep-boundary-heading">
        <div>
          <h3>管理边界</h3>
          <p class="pacom-row-sub">${a(r)}</p>
        </div>
        ${!d&&l&&o.plan?`<button type="button" class="pacom-btn" data-boundary-open>${v?"复核边界":"设置边界"}</button>`:""}
      </div>
      ${o.plan?"":'<p class="pacom-row-sub">上传楼层图后可设置部分区域。</p>'}
      ${v&&!d?'<p class="pacom-row-sub">图纸已更换，复核前暂停设备与灯点落图。</p>':""}
      ${d?ml(o,d):""}
    </section>`}function n(o,l,u,d){const v=o.querySelector("[data-floor-management-boundary]");if(!v||v.dataset.floorManagementBoundary!==l.id||!u)return;function r(F){v?.isConnected&&(v.outerHTML=t(l,u),n(o,l,u,d),F&&o.querySelector(F)?.focus())}v.querySelector("[data-boundary-open]")?.addEventListener("click",()=>{e.set(l.id,So(l)),r("[data-boundary-mode]")}),v.querySelector("[data-boundary-reset]")?.addEventListener("click",()=>{e.set(l.id,So(l)),r("[data-boundary-mode]")}),v.querySelector("[data-boundary-cancel]")?.addEventListener("click",()=>{e.delete(l.id),r("[data-boundary-open]")});const m=e.get(l.id);if(!m||!Yo(l,m))return;const f=m,b=v.querySelector("[data-boundary-canvas]"),$=v.querySelector("[data-boundary-save]"),y=v.querySelector("[data-boundary-undo]"),L=v.querySelector("[data-boundary-count]"),I=v.querySelector("[data-boundary-error]");let h=f.vertices.at(-1)??{x:.5,y:.5},c=!1;function U(){b&&(b.innerHTML=Ko(f.vertices,c?h:void 0)),$&&($.disabled=!cn(f)),y&&(y.disabled=!f.vertices.length||f.saving),L&&(L.textContent=`${f.vertices.length} 个顶点`),I&&(I.textContent=f.error,I.hidden=!f.error)}function W(F){f.saving||(f.vertices.length>=qa?f.error=`边界最多可添加 ${qa} 个顶点。`:(f.vertices.push(F),f.error=f.vertices.length>=3&&!Tn(f.vertices)?"边线交叉、重合或无法围成有效区域。请撤销上一步或继续调整。":""),U())}v.querySelector("[data-boundary-mode]")?.addEventListener("change",F=>{f.mode=F.currentTarget.value==="whole"?"whole":"partial",f.error="",r("[data-boundary-mode]")}),v.querySelector("[data-boundary-name]")?.addEventListener("input",F=>{f.areaName=F.currentTarget.value,$&&($.disabled=!cn(f))}),v.querySelector("[data-boundary-redraw]")?.addEventListener("click",()=>{f.vertices=[],f.error="",U(),b?.focus()}),y?.addEventListener("click",()=>{f.vertices.pop(),f.error=f.vertices.length>=3&&!Tn(f.vertices)?"请继续调整边界顶点。":"",U(),y.disabled&&b?.focus()}),b?.addEventListener("click",F=>{const j=b.getBoundingClientRect();!j.width||!j.height||(h={x:sn((F.clientX-j.left)/j.width),y:sn((F.clientY-j.top)/j.height)},W(h))}),b?.addEventListener("focus",()=>{c=!0,U()}),b?.addEventListener("blur",()=>{c=!1,U()}),b?.addEventListener("keydown",F=>{if(f.saving)return;if(F.key==="Enter"||F.key===" "){F.preventDefault(),W({...h});return}const ie={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[F.key];if(!ie)return;F.preventDefault();const ce=F.shiftKey?.05:.01;h={x:sn(h.x+ie[0]*ce),y:sn(h.y+ie[1]*ce)},U()}),$?.addEventListener("click",async()=>{if(!cn(f))return;f.saving=!0,r();let F;try{F=await d({floorId:l.id,expectedPlanVersion:f.expectedPlanVersion,expectedBoundaryRevision:f.expectedBoundaryRevision,boundary:f.mode==="whole"?{mode:"whole"}:{mode:"partial",areaName:f.areaName.trim(),vertices:structuredClone(f.vertices)}}),e.get(l.id)===f&&e.delete(l.id)}catch(re){f.error=(re instanceof Error?re.message:String(re)).replace(/^\d{3} [A-Z_]+: /,""),f.saving=!1}const j=o.querySelector("[data-floor-management-boundary]");if(!j||j.dataset.floorManagementBoundary!==l.id)return;const ie=Number(j.dataset.boundaryPlanVersion),ce=Number(j.dataset.boundaryRevision);if(ie!==f.expectedPlanVersion||ce!==f.expectedBoundaryRevision&&ce!==F?.managementBoundary?.revision)return;const xe=F??l;j.outerHTML=t(xe,u),n(o,xe,u,d),o.querySelector(F?"[data-boundary-open]":"[data-boundary-save]")?.focus()})}return{render:t,bind:n}}function qt(e,t,n){return e?t?"":`disabled title="${a(n)}"`:'disabled title="当前角色为只读权限"'}function ko(e){const t=new FormData(e),n=t.get("bFloorMode");return{name:String(t.get("bName")??"").trim(),area:String(t.get("bArea")??"").trim(),stdFloorArea:String(t.get("bStdFloorArea")??"").trim(),above:String(t.get("bAbove")??"").trim(),below:String(t.get("bBelow")??"").trim(),hasRoof:t.has("bRoof"),floorMode:n==="whole"||n==="selected"?n:"",selectedFloors:String(t.get("bSelectedFloors")??"").trim()}}const vl="pacom.web.deployState.v2";function bl(e){try{if(typeof sessionStorage<"u"){const t=sessionStorage.getItem(e);if(t)return JSON.parse(t)}}catch{}return{}}async function fl(e,t,n){let o=n;const l=Ns(t),u=al(),d=gl(),v=ul(),r=[vl,t.mode,t.getActiveOrganizationId?.()??"",o.userId].map(encodeURIComponent).join(":"),m=bl(r),f=new URLSearchParams(window.location.hash.split("?")[1]??""),b=f.get("sec"),$=f.get("floor");let y=b?b==="floorplan"||b==="devices"?"device_marking":b==="inventory"?"device_list":b==="groups"?"device_groups":b==="network"||b==="network_topo"?"device_network":b==="connections"?"connections":b==="overview"||b==="acceptance"?"acceptance":"project_config":m.activeNav??"project_config",L=b==="floors"?"floor":!b&&m.projectDrill?m.projectDrill:"overview",I=ba(),h=!1,c=!0,U=y,W="",F=za(await t.getSpatialTree(),o.scope),j=[];const ie=new Map,ce=new Map;let xe=[],re={};const le=()=>({version:0,dirty:!0,lastSyncedAt:null});let Z=le(),ae={};const Me=new Map;let je=[],z=[],Q=[],fe=[],P={},G={},w={},C={},B=new Set;const V=new Map;let $e=0,x=!1;const Y=I.level==="all-projects"?m.activeProjectId:I.projectId;let N=Pt(F,m.reviewScope,Y);I=Pt(F,m.workScope,Y),(y==="connections"||y==="acceptance")&&(I=N);const Ie=I.level!=="all-projects"?I.projectId:"",Ve=I.level==="building"||I.level==="floor"?I.buildingId:"",O=I.level==="floor"?I.floorId:"",be=$?F.floors.find(M=>M.id===$):null,Se=be?F.buildings.find(M=>M.id===be.buildingId):null,A=!!($&&(!Se||!F.projects.some(M=>M.id===Se.projectId)));A&&(y="project_config",L="overview");let E=(A?void 0:Se?.projectId)??(Ie&&F.projects.some(M=>M.id===Ie)?Ie:m.activeProjectId&&F.projects.some(M=>M.id===m.activeProjectId)?m.activeProjectId:F.projects[0]?.id??""),K=(A?void 0:Se?.id)??(Ve&&F.buildings.some(M=>M.id===Ve&&M.projectId===E)?Ve:m.activeBuildingId&&F.buildings.some(M=>M.id===m.activeBuildingId&&M.projectId===E)?m.activeBuildingId:F.buildings.find(M=>M.projectId===E)?.id??""),S=(A?void 0:be?.id)??(O&&F.floors.some(M=>M.id===O&&M.buildingId===K)?O:m.activeFloorId&&F.floors.some(M=>M.id===m.activeFloorId&&M.buildingId===K)&&L==="floor"&&y==="project_config"?m.activeFloorId:"");be&&Se&&!A&&(I={level:"floor",projectId:Se.projectId,buildingId:Se.id,floorId:be.id},(y==="connections"||y==="acceptance")&&(N=I));let oe="all",De="",ze=m.projectLocation;const de=new Map;let Ze,tt=!1,ut=!1,Lt=!1,He=!1,et=f.get("tab")==="docs"?"docs":"zones",_=null,pe="device",ee="",T="",R="all",ne=!1,ue=!1,ve="binding",ge=null,we=null;const he=new Map;let Ue=!1,Qe=!1,mt=1,_t=0,Ot=0,gn="list",Gn="",vn=null,ya="",Ta="all",bn="all",Kn="mesh",fn=[],Yn="list",$a="",hn="all",Ft=null,yt=null,yn=null,$t=!1,$n="checks",Xn="all",vt=null,_e="",at=null,wa=f.get("new")==="project"&&o.scope.canEditDeployment&&l.spatial;wa&&(y="project_config",L="overview");let ea=null,Ra=null,_a=!1,Dt=!1,Oa=null,wn,zt=!1,Na=!1,Ua=null,Va=null,Ha=!1,xn=null,Nt=!1,xa=!1,wt=[],Ut=!1,Sa=[];const ka=m.markingOrigin;if(y==="device_marking"&&(!b||$===m.activeFloorId)&&ka?.userId===o.userId&&ka.orgId===t.getActiveOrganizationId?.()&&ka.level==="floor"&&ka.projectId===E){const M=nn(F,ka,E),q=F.floors.find(ye=>ye.id===M.floorId&&o.scope.allowedFloorIds.includes(ye.id));q&&(at={nav:"project_config",label:`${q.name} 配置`,projectOrigin:M})}let Ia=null,At=new Set,ta=null,Wa=!1,st=null,Ea=null,aa=null,Za=!1,Ga="",bt=null,na=!1,ja="",Ka=null,gt=null,Ct=null,Be="",rt="",Bt=null;function lt(M){rt="",Bt=null,y==="device_marking"?(T=M,Be=""):(Be=M,T="")}function Ge(M,q=null){Be="",T="",rt=dt(M),Bt=q}function Qo(){if(y==="project_config"&&(ze=nn(F,{level:L,projectId:E,buildingId:K,floorId:S},E)),!A&&$&&window.location.hash.startsWith("#deployment?")){const M=y==="device_marking"?"floorplan":y==="project_config"&&L==="floor"?"floors":"",q=M&&S?`#deployment?sec=${M}&floor=${encodeURIComponent(S)}${M==="floors"&&et==="docs"?"&tab=docs":""}`:"#deployment";q!==window.location.hash&&history.replaceState(history.state,"",q)}try{typeof sessionStorage<"u"&&sessionStorage.setItem(r,JSON.stringify({activeNav:y,projectDrill:L,activeProjectId:E,activeBuildingId:K,activeFloorId:S,projectLocation:ze,workScope:I,reviewScope:N,markingOrigin:y==="device_marking"&&at?.projectOrigin?{...at.projectOrigin,userId:o.userId,orgId:t.getActiveOrganizationId?.()}:void 0}))}catch{}}function ft(M){if(!M){we=null;return}const q=he.get(M.id);if(q){we={...q.draft};return}const ye=j.filter(me=>me.category==="gateway");we={deviceId:M.id,gatewayId:M.hardwareBinding?.gatewayId??(M.category==="gateway"?M.id:ye[0]?.id??""),protocol:M.hardwareBinding?.protocol??_n[0],networkAddress:M.hardwareBinding?.networkAddress??"",portOrChannel:M.hardwareBinding?.portOrChannel??"",modbusUnitId:String(M.hardwareBinding?.modbusUnitId??""),physicalInstalled:M.physicalInstalled}}function kt(M){return[...F.floors.filter(q=>q.buildingId===M)].sort((q,ye)=>an(ye.name)-an(q.name))}function Sn(M){if(!M)return"未分配功能区";const q=F.zones.find(me=>me.id===M);if(!q)return M;const ye=F.floors.find(me=>me.id===q.floorId);return ye?q.name.replace(new RegExp(`^${ye.name}\\s*`,"i"),""):q.name}function Jn(){(e.querySelector("[data-open-batch-modal]")??e.querySelector("[data-toggle-l2-more], [data-project-building-more], [data-bld-more]"))?.focus()}function ke(){if(!Ut){if(bt){const M=bt.batch.id;queueMicrotask(()=>e.querySelector(`[data-open-snapshot="${CSS.escape(M)}"]`)?.focus({preventScroll:!0}))}Nt&&(wt=[],Sa=[],queueMicrotask(Jn)),_e="",wa=!1,ea=null,Ra=null,_a=!1,Dt=!1,Oa=null,wn=void 0,Ua=null,Va=null,Ha=!1,xn=null,Nt=!1,Ia=null,ta=null,Wa=!1,st=null,Ea=null,aa=null,Za=!1,bt=null,na=!1,ja="",Ka=null,gt=null}}function es(){return!!(wa||_a||Dt||Va||Ha||Nt||Ia||ta||Wa||st||Ea||Za||bt||Ka||gt)}function La(){if(y==="connections"||y==="acceptance"){I=N=Pt(F,N,E);return}if(y==="project_config"){const M=nn(F,{level:L,projectId:E,buildingId:K,floorId:S},E);M.level==="floor"?I={level:"floor",projectId:M.projectId,buildingId:M.buildingId,floorId:M.floorId}:M.level==="building"?I={level:"building",projectId:M.projectId,buildingId:M.buildingId}:I=Pt(F,void 0,M.projectId)}else I=Pt(F,I,E)}function It(M){const q=F.floors.find(Ne=>Ne.id===M);if(!q)return;S&&S!==q.id&&(ge?V.set(S,{selectedId:ge,drawerOpen:ue,drawerTab:ve}):V.delete(S)),S=q.id,K=q.buildingId;const ye=F.buildings.find(Ne=>Ne.id===q.buildingId);ye&&(E=ye.projectId,I={level:"floor",projectId:ye.projectId,buildingId:ye.id,floorId:q.id});const me=V.get(q.id);me?(ge=me.selectedId,ue=me.drawerOpen,ve=me.drawerTab):(ge=null,ue=!1),Qe=!1,_=null,mt=1,_t=0,Ot=0}function oa(){if(y!=="project_config")return;const M=L==="building"?K:L==="overview"?E:"",q=e.querySelector(".pacom-unified-main");M&&q&&de.set(M,q.scrollTop)}function Qn(M){const q=nn(F,M,E);E=q.projectId,K=q.buildingId??"",S=q.floorId??"",L=q.level,Ze=q.level==="floor"?{selector:"[data-jump-floor-marking]"}:q.level==="building"?{selector:"[data-switch-drill-building], [data-project-location-current]",scrollTop:de.get(K)}:{selector:"[data-project-config-heading]",scrollTop:de.get(E)}}async function Oe(){const M=++$e,q=S;if(!q){j=[],xe=[],re={},Z=le(),je=[],z=[];return}const[ye,me,Ne,Ae,Ke,Je,Le,ct]=await Promise.all([t.getFloorDevices(q).catch(()=>[]),t.listLightMarkers?t.listLightMarkers(q).catch(()=>[]):Promise.resolve([]),t.listMeshRoles?t.listMeshRoles(q).catch(()=>({})):Promise.resolve({}),t.getEdgeSyncState?t.getEdgeSyncState(q).catch(le):Promise.resolve(le()),t.listDeviceGroups?t.listDeviceGroups(q).catch(()=>[]):Promise.resolve([]),t.listFloorDocs?t.listFloorDocs(q).catch(()=>[]):Promise.resolve([]),t.getFloorFttRecord?t.getFloorFttRecord(q).catch(()=>null):Promise.resolve(null),t.getFloorCurrentSignature?t.getFloorCurrentSignature(q).catch(()=>""):Promise.resolve("")]);if(M!==$e||q!==S||(j=ye,ie.set(q,ye),xe=me,re=Ne,Z=Ae,ae[q]=Ae,je=Ke,z=Je,ct?G[q]=ct:delete G[q],Le?C[q]=Le:delete C[q],t.getDeviceParams&&await Promise.all(ye.map(async Ye=>{const Ee=await t.getDeviceParams(Ye.id).catch(()=>null);Ee&&M===$e&&Me.set(Ye.id,Ee)})),M!==$e||q!==S))return;ge&&!j.some(Ye=>Ye.id===ge)&&(ge=null,ue=!1,Ue=!1,we=null);const te=j.find(Ye=>Ye.id===ge);(!we||we.deviceId!==te?.id)&&ft(te)}let kn=0,eo=0;async function Ma(){const M=++eo,q=I.level==="all-projects"&&y==="connections"?F.projects.map(me=>me.id):[E].filter(Boolean),ye=(await Promise.all(q.map(me=>t.listConnections(me)))).flat();M===eo&&(Q=ye)}async function Et(){const M=++kn,q=I,ye=dn(F,q),me=ye.flatMap(te=>kt(te.id)).filter(te=>q.level!=="floor"||te.id===q.floorId),Ne=y==="acceptance"||q.level==="floor",Ae=y==="device_groups"&&q.level!=="floor",Ke=await Promise.all(ye.map(async te=>{const[Ye,Ee,Fe]=await Promise.all([t.listPlanChangeAlerts?.(te.id),Ne?t.listDeferredFloorIds?.(te.id):void 0,Ne?t.listDeliverySnapshotMeta?.(te.id):void 0]);return{alerts:Ye,deferred:Ee??[],evidence:Fe}})),Je=async te=>{const[Ye,Ee,Fe,ht,s,i]=await Promise.all([t.getFloorDevices(te.id),Ne?t.getEdgeSyncState?.(te.id):void 0,Ne?t.getFloorFttRecord?.(te.id):void 0,Ne?t.listDeliveryBatches(te.id):void 0,Ne?t.getFloorCurrentSignature?.(te.id):void 0,Ae?t.listDeviceGroups?.(te.id):void 0]);return{id:te.id,devices:Ye,sync:Ee,ftt:Fe,deliveries:ht??[],signature:s,floorGroups:i}},Le=[];for(let te=0;te<me.length;te+=4){if(M!==kn)return;Le.push(...await Promise.all(me.slice(te,te+4).map(Je)))}if(M!==kn)return;ce.clear(),ie.clear(),ae={},C={},w={},B=new Set,P={},G={};const ct=new Map;for(const te of Ke){Object.assign(w,te.alerts),Object.assign(P,te.evidence);for(const Ye of te.deferred)B.add(Ye)}for(const te of Le){ie.set(te.id,te.devices),te.floorGroups&&ce.set(te.id,te.floorGroups.length),te.sync&&(ae[te.id]=te.sync),te.ftt&&(C[te.id]=te.ftt),te.signature&&(G[te.id]=te.signature);for(const Ye of te.deliveries)Ye.floorId===te.id&&ct.set(Ye.id,Ye)}fe=[...ct.values()].sort((te,Ye)=>Ye.frozenAt.localeCompare(te.frozenAt))}async function Xe(){rt="",Bt=null;const M=await t.getSession().catch(()=>null);if(M&&(o=M),F=za(await t.getSpatialTree(),o.scope),F.projects.length===0)E="",K="",S="",L="overview";else{F.projects.some(me=>me.id===E)||(E=F.projects[0].id,L="overview");const q=F.buildings.filter(me=>me.projectId===E);q.some(me=>me.id===K)||(K=q[0]?.id??"",L!=="overview"&&(L="overview"),S=""),(K?kt(K):[]).some(me=>me.id===S)||(S="",L==="floor"&&(L=K?"building":"overview"))}La(),await Promise.all([Ma(),Et()]),await Oe(),k()}const to=M=>{if(!document.body.contains(e)){document.removeEventListener("keydown",to),document.removeEventListener("click",In),Ln?.(),u.destroy();return}if(M.key==="Escape"){const q=e.querySelector(".dep-action-popover:popover-open");if(q){M.preventDefault(),q.hidePopover(),e.querySelector(`[popovertarget="${CSS.escape(q.id)}"]`)?.focus();return}if(e.querySelector("dialog:modal")&&M.preventDefault(),zt&&Dt)return;Ct?(Ct=null,k()):es()?(ke(),k()):$t||yt||tt?($t=!1,yt=null,tt=!1,k()):h?(h=!1,k(),e.querySelector(".pacom-path-trigger")?.focus()):Qe?(Qe=!1,k()):ue&&co();return}Qs(M,e)},In=M=>{if(!document.body.contains(e)){document.removeEventListener("click",In);return}const q=M.target;$t&&!q?.closest(".dep-more-wrap")&&($t=!1,k()),yt&&!q?.closest(".dep-conn-ops")&&(yt=null,k()),tt&&!q?.closest(".dep-l2-more-wrap")&&(tt=!1,k()),h&&!q?.closest('[data-role="global-space-wrap"]')&&(h=!1,k())};document.addEventListener("keydown",to),document.addEventListener("click",In);function Ya(){const M=e.querySelector('[data-role="dep-viewport"]');M&&(M.style.transform=`translate(${_t}px, ${Ot}px) scale(${mt})`);const q=e.querySelector('[data-role="dep-zoom-label"]');q&&(q.textContent=`${Math.round(mt*100)}%`)}let Vt,En=!1;async function sa(M,q,ye,me,Ne=!1){if(En||!o.scope.canEditDeployment||!t.runDeploymentDiagnostic)return;const Ke=(M==="connection_probe"?Q.find(Le=>Le.id===q):void 0)?.projectId??F.buildings.find(Le=>Le.id===F.floors.find(ct=>ct.id===me)?.buildingId)?.projectId;if(!Ke||!o.scope.allowedProjectIds.includes(Ke)||me&&!o.scope.allowedFloorIds.includes(me))return;const Je=Ne?Vt?.request:{requestId:crypto.randomUUID(),kind:M,objectId:q,projectId:Ke,floorId:me,deviceIds:ye};if(Je){En=!0,Ne||(Vt=void 0),rt="",Be="",k();try{const Le=M==="floor_test"&&me?G[me]:void 0,ct=Ne&&t.getDeploymentDiagnostic?await t.getDeploymentDiagnostic(Je.requestId,Je):await t.runDeploymentDiagnostic(Je),te=Bs(Je,ct,t.mode);if(M==="connection_probe"?y==="connections"&&Q.some(Ee=>Ee.id===q):M==="floor_test"&&y==="acceptance"?Gt(jt()).some(Ee=>Ee.id===me):E===Ke&&S===me){Vt={request:Je,receipt:ct};const Fe=`${t.mode==="demo"?"演示回执":"设备回执"}：${te.confirmed} 已确认、${te.waiting} 待回读、${te.failed} 失败。`;te.failed?Ge(Fe):lt(Fe)}if(M==="floor_test"&&me&&te.total&&te.confirmed===te.total&&t.recordFloorFttPass){if(!Le||!t.getFloorCurrentSignature||await t.getFloorCurrentSignature(me)!==Le)throw new Error("楼层配置已变化，请重新发起全层自检");const Ee=await t.recordFloorFttPass(me,te.total,{requestId:Je.requestId,configSignature:Le});(Gt(jt()).some(Fe=>Fe.id===me)||S===me)&&(C[me]=Ee)}}catch(Le){E===Ke&&Ge(`未取得有效设备回执。${dt(Le)}`)}finally{En=!1,k()}}}function ao(M){sa("device_test",M.id,[M.id],M.floorId)}async function no(M){const q=ie.get(M)??[],ye=ma(jt(),M);if(ye.deferred||ye.blockers.some(me=>!me.includes("FTT"))||!q.length||ae[M]?.dirty||q.some(me=>!me.planPoint||!me.physicalInstalled||!me.hardwareBinding||me.connectivity!=="online")){Ge("请先完成本层标记、绑定、现场复核、入网与配置同步。"),k();return}await sa("floor_test",M,q.map(me=>me.id),M)}function ts(){const M=j.filter(Rt),q=[],ye=M.filter(te=>te.connectivity==="offline"),me=M.filter(te=>te.connectivity==="unknown"||!te.hardwareBinding&&te.connectivity!=="offline"),Ne=M.filter(te=>te.connectivity==="online"),Ae=M.filter(te=>!te.planPoint),Ke=M.filter(te=>re[te.id]?.proxy).length,Je=M.filter(te=>re[te.id]?.relay).length,Le=M.length?Je/M.length:0;M.length===0?q.push({level:"warn",title:"本层暂无蓝牙 Mesh 无线节点",detail:"可在「设备标记」中新增网关、传感器或照明面板。"}):(ye.length>0&&ye.forEach(te=>q.push({level:"fail",title:`无线节点不可达：${te.name}`,detail:"建议核查供电及网关距离，必要时在遮挡拐角处增设中继器。",deviceId:te.id})),me.length>0&&q.push({level:"warn",title:`尚有 ${me.length} 台无线节点待绑定入网`,detail:`${me.map(te=>te.name).join("、")} 尚未完成硬件绑定，无法参与组网同步与心跳探测。`,deviceId:me[0]?.id}),ye.length===0&&me.length===0&&Ne.length>0&&q.push({level:"ok",title:"蓝牙 Mesh 节点全部在线可达",detail:`${Ne.length} 台已绑定无线节点均正常响应心跳。`})),M.length>0&&Ke<1?q.push({level:"warn",title:"缺少代理节点（Proxy）",detail:"建议每层至少开启 1–3 个传感器的 Proxy 功能，便于移动端就近入网。"}):Ke>0&&q.push({level:"ok",title:`代理节点配置合理（${Ke} 个）`,detail:"满足现场移动端多区域快速接入要求。"}),Le>.25&&M.length>=4&&q.push({level:"warn",title:`中继比例偏高（${Math.round(Le*100)}%）`,detail:"建议将 Relay 中继控制在总节点 10% 左右，避免广播风暴。"}),Ae.length>0&&q.push({level:"warn",title:`尚有 ${Ae.length} 台无线节点未完成设备标记`,detail:"请前往「设备标记」补齐平面坐标以便现场施工定位。"}),fn=q;const ct=q.filter(te=>te.level!=="ok").length;lt(`已完成无线蓝牙 Mesh 网络体检（检测 ${M.length} 台节点，在线 ${Ne.length} 台，待处理 ${ct} 项）。`),k()}function as(){const M=Ae=>`"${String(Ae).replaceAll('"','""')}"`;if(y==="acceptance"){const Ae=jt(),Ke=Ee=>va(F,Ee,!0),Je=Gt(Ae).filter(Ee=>!Ae.deferredFloorIds.has(Ee.id)),Le=[`[楼层部署汇总 - ${ho(Ae)}]`,["楼层","本期范围","底图状态","设备标记","绑定与物理复核","在线入网","边缘同步","自检FTT","当前交付状态","当前有效版本","阻止项"].join(","),...Je.map(Ee=>{const Fe=ma(Ae,Ee.id),ht=No(Ae,Ee.id,Fe);return[Ke(Ee.id),Fe.deferred?"本期不纳入（暂缓）":"纳入本期",Fe.planAlert?"换图待核对":Fe.hasPlan?`已就绪(v${Ee.plan?.planVersion??1})`:"待传底图",`${Fe.placedCount}/${Fe.deviceCount}`,`${Fe.boundVerifiedCount}/${Fe.deviceCount}`,`${Fe.onlineCount}/${Fe.deviceCount}`,Fe.deferred?"本期不纳入":Fe.deviceCount===0?"未部署":Fe.syncDirty?"待同步":"已同步",Fe.deferred?"不适用":Fe.deviceCount===0?"未部署":Fe.fttRecord?"已通过":"未自检",ht.label,ht.currentVersionTag||"—",Fe.blockers.join(" / ")||"无"].map(M).join(",")}),"","[本期设备部署明细]",["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),...Je.flatMap(Ee=>(ie.get(Ee.id)??[]).map(Fe=>[Ke(Ee.id),Fe.name,Fe.category,Sn(Fe.logicalZoneId),Fe.planPoint?`${Math.round(Fe.planPoint.x*100)}%/${Math.round(Fe.planPoint.y*100)}%`:"未标记",Fe.hardwareBinding?`${Fe.hardwareBinding.protocol} ${Fe.hardwareBinding.networkAddress}`:"未绑定",Fe.physicalInstalled?"已复核":"待复核",Fe.connectivity==="online"?"在线":Fe.connectivity==="unknown"?"待入网":"离线"].map(M).join(","))),"","[交付冻结与阶段留档记录]",["版本标签","所属楼层","核验进度","原始动作状态","当前有效性","所属楼层当前有效版本","记录人","签收/退回人","时间","备注"].join(","),...fe.filter(Ee=>Je.some(Fe=>Fe.id===Ee.floorId)).map(Ee=>{const Fe=ua(Ae,Ee),ht=P[Ee.id],s=ht?.signedOffBy?`签收:${ht.signedOffBy}`:ht?.rejectedBy?`退回:${ht.rejectedBy}`:"—";return[Ee.versionTag,Ke(Ee.floorId),`${Ee.verifiedCount}/${Ee.deviceCount}`,Fe.actionLabel,Fe.validityLabel,Fe.latestEffectiveVersion,Ee.frozenBy,s,Ee.frozenAt,Ee.note??""].map(M).join(",")})],ct=new Blob([`\uFEFF${Le.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),te=URL.createObjectURL(ct),Ye=document.createElement("a");Ye.href=te,Ye.download=`pacom-deployment-checklist-${ho(Ae).replaceAll(" / ","-")}.csv`,Ye.click(),URL.revokeObjectURL(te);return}const q=[["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),...(y==="device_list"?qo(jt()):j).map(Ae=>[va(F,Ae.floorId,!0),Ae.name,Ae.category,Sn(Ae.logicalZoneId),Ae.planPoint?`${Math.round(Ae.planPoint.x*100)}%/${Math.round(Ae.planPoint.y*100)}%`:"未标记",Ae.hardwareBinding?`${Ae.hardwareBinding.protocol} ${Ae.hardwareBinding.networkAddress}`:"未绑定",Ae.physicalInstalled?"已复核":"待复核",Ae.connectivity==="online"?"在线":Ae.connectivity==="unknown"?"待入网":"离线"].map(M).join(","))],ye=new Blob([`\uFEFF${q.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),me=URL.createObjectURL(ye),Ne=document.createElement("a");Ne.href=me,Ne.download="pacom-device-list.csv",Ne.click(),URL.revokeObjectURL(me)}async function ns(M){const q=F.buildings.find(me=>me.id===M);if(!q||!t.upsertFloor)return 0;const ye=pn(q,kt(q.id));for(const me of ye)await t.upsertFloor({buildingId:q.id,kind:me.kind,level:me.level,name:me.name});return ye.length}function os(M,q){const ye=Le=>`"${String(Le).replaceAll('"','""')}"`,me=ua(jt(),M,q),Ne=[`[PACOM Station 单批交付快照 - ${M.versionTag}]`,["版本标签","原始动作状态","当前有效性","所属楼层当前有效版本","所属楼层","底图版本","边缘基线","核验进度","冻结人","冻结时间","签收人","签收时间","退回人","退回原因","备注"].join(","),[M.versionTag,me.actionLabel,me.validityLabel,me.latestEffectiveVersion,q.floorName,q.planVersion>0?`v${q.planVersion}`:"无底图",`v${q.edgeSyncVersion}`,`${M.verifiedCount}/${M.deviceCount}`,M.frozenBy,M.frozenAt,q.signedOffBy??"—",q.signedOffAt??"—",q.rejectedBy??"—",q.rejectReason??"—",q.signOffNote??M.note??""].map(ye).join(","),"","[逐设备核验快照]",...q.snapshotSource==="legacy_missing"?[ye("说明：历史种子基线不含冻结时刻的原始逐设备明细，不以当前实时设备冒充。")]:[["设备名称","类别","功能区","图上坐标","上游网关","硬件绑定协议与地址","端口/回路","自治参数摘要","物理复核","连通状态"].join(","),...q.devices.map(Le=>[Le.name,Le.category,Le.zoneLabel,Le.placed&&Le.planX!==void 0&&Le.planY!==void 0?`${Math.round(Le.planX*100)}%/${Math.round(Le.planY*100)}%`:Le.placed?"已标记":"未标记",Le.gatewayName??"—",Le.bound?`${(Le.protocol??"").toUpperCase()} ${Le.address??""}`:"未绑定",Le.portOrChannel??"—",Le.paramsSummary??"默认参数",Le.physicalInstalled?"已复核":"待复核",Le.connectivity==="online"?"在线":Le.connectivity==="unknown"?"待入网":"离线"].map(ye).join(","))]],Ae=new Blob([`\uFEFF${Ne.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),Ke=URL.createObjectURL(Ae),Je=document.createElement("a");Je.href=Ke,Je.download=`pacom-snapshot-${M.versionTag}.csv`,Je.click(),URL.revokeObjectURL(Ke)}function ss(){const M=Q.some(ye=>ye.status!=="connected"),q=(ye,me,Ne,Ae)=>`
      <button type="button" class="pacom-unified-item" aria-current="${y===ye}" data-dep-nav="${ye}">
        ${me?X(me,16):""}
        <span>${Fa[ye].title}</span>
        ${Ne?`<span class="dep-nav-meta" role="img" aria-label="${a(Ae)}" title="${a(Ae)}"><span class="dep-nav-pip dep-nav-pip--${Ne}"></span></span>`:""}
      </button>`;return`
      <nav class="pacom-unified-rail" aria-label="系统部署菜单">
        ${q("project_config","layers")}
        <div class="dep-device-menu">
          <div class="dep-device-parent" data-device-current="${y.startsWith("device_")}">
            <button type="button" class="pacom-unified-item" data-device-entry><span>设备部署</span></button>
            <button type="button" class="dep-menu-disclosure" data-device-disclosure aria-expanded="${c}" aria-controls="dep-device-children" aria-label="${c?"收起":"展开"}设备部署子菜单">${X("network",16)}${X("chevron-down",16)}</button>
          </div>
          <div class="dep-device-children" id="dep-device-children" ${c?"":"hidden"}>
            ${q("device_marking")}
            ${q("device_list")}
            ${q("device_groups")}
            ${q("device_network",void 0,S&&I.level==="floor"&&Z.dirty?"warn":void 0,"当前层有未同步的配置变更")}
          </div>
        </div>
        ${q("connections","plug",M?"crit":void 0,"当前项目存在通信降级或断开通道")}
        ${q("acceptance","clipboard-check")}
      </nav>
    `}function oo(M){if(F.projects.length===0)return"";if(y==="project_config"){if(L!=="overview")return"";const q=qt(M,l.spatial,"待后端空间建档接口对接"),ye=F.buildings.some(me=>me.projectId===E);return`
        <button type="button" class="pacom-btn" data-open-new-proj="1" ${q}>+ 新建项目</button>
        ${ye?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-new-bld="1" ${qt(M,l.createBuilding,"暂不支持创建楼宇与楼层")}>+ 添加楼宇</button>`:""}
      `}if(y.startsWith("device_")&&I.level!=="floor"){const q=y==="device_list"?'<button type="button" class="pacom-btn" data-export-inv>导出当前结果</button>':"";if(y==="device_network")return"";const ye=y==="device_groups",me=Gt(jt()).length?qt(M,ye?l.deviceGroups:l.createDevice,"服务暂不支持此操作"):'disabled title="请先添加楼层"';return q+'<button type="button" class="pacom-btn pacom-btn--primary" data-pick-target="'+(ye?"group":"device")+'" '+me+">"+(ye?"+ 新建分组":"+ 新增设备")+"</button>"}if(y==="device_marking")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出标记表</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${qt(M,l.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if(y==="device_list")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出当前结果</button>
        <button type="button" class="pacom-btn" data-batch-ftt="1" ${!M||j.length===0?`disabled title="${M?"本层暂无设备":"当前角色为只读权限"}"`:""}>全层自检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${qt(M,l.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if(y==="device_groups")return`<button type="button" class="pacom-btn pacom-btn--primary" data-open-new-group="1" ${qt(M,l.deviceGroups,"待后端设备分组接口对接")}>+ 新建分组</button>`;if(y==="device_network")return`
        <button type="button" class="pacom-btn" data-run-mesh-check="1">网络体检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-sync-edge="1" ${qt(M,l.edgeSync,"待后端边缘同步接口对接")}>${Z.dirty?"同步至边缘网关 *":"同步至边缘网关"}</button>
      `;if(y==="connections"){const q=qt(M,l.restartEdge,"待后端边缘维护接口对接");return`
        <div class="dep-more-wrap">
          <button type="button" class="pacom-square-icon-btn" data-toggle-conn-more="1" aria-haspopup="menu" aria-expanded="${$t}" aria-label="更多操作" title="更多操作">${X("more-horizontal",16)}</button>
          ${$t?`<div class="dep-more-menu" role="menu">
                   <button type="button" class="dep-more-item dep-more-item--danger" role="menuitem" data-req-restart-edge="1" ${q}>
                     ${X("rotate-ccw",14)}
                     <span>重启边缘服务</span>
                   </button>
                 </div>`:""}
        </div>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-conn="1" ${qt(M,l.manageConnections,"待后端系统接入写入接口对接")}>+ 新增接入通道</button>
      `}return'<button type="button" class="pacom-btn" data-export-inv="1">导出本期清单</button>'}function jn(M){return{floor:M,zones:F.zones.filter(q=>q.floorId===M.id),devices:j.filter(q=>q.floorId===M.id),canWrite:q=>!!t.upsertZone&&o.scope.canEditDeployment&&o.scope.allowedFloorIds.includes(M.id)&&(!o.scope.allowedZoneIds?.length||!!(q&&o.scope.allowedZoneIds.includes(q)))}}function so(M){ke(),gt={title:`删除功能区「${M.name}」`,body:"名称和图上轮廓将一并删除。原归属设备转为未分配，保留图上点位、硬件绑定和安装记录。",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_zone",zoneId:M.id,revision:M.revision??0}},k()}function lo(M){return!!t.saveFloorManagementBoundary&&o.scope.canEditDeployment&&!o.scope.allowedZoneIds?.length&&o.scope.allowedFloorIds.includes(M)}function jt(){return{session:o,canDiagnose:!!t.runDeploymentDiagnostic,canEdit:o.scope.canEditDeployment,isDemoMode:t.mode==="demo",caps:l,tree:F,activeNav:y,projectDrill:L,activeProjectId:E,activeBuildingId:K,activeFloorId:S,floorDevices:y==="device_list"&&I.level!=="floor"?[...ie.values()].flat():j,buildingDevicesByFloor:ie,lightMarkers:xe,meshRoles:re,edgeSync:Z,edgeSyncByFloor:ae,deviceParams:Me,groups:je,floorDocs:z,connections:Q,buildingDeliveries:fe,deliverySnapshotMetaMap:P,floorCurrentSignatures:G,planChangeAlerts:w,floorFttRecords:C,deferredFloorIds:B,floorListFilter:oe,floorListSearch:De,l2MoreOpen:tt,batchAreaOpen:ut,batchAreaIncludeBelow:Lt,batchAreaIncludeRoof:He,floorDetailTab:et,editingZoneId:_,canvasBrush:pe,canvasSearch:ee,canvasNotice:T,deviceFilter:R,hudPoolOpen:ne,drawerOpen:ue,drawerTab:ve,selectedId:ge,bindingDraft:we,bindingDraftVersion:ge?he.get(ge)?.version:void 0,editingDeviceMeta:Ue,placingMode:Qe,zoom:mt,panX:_t,panY:Ot,listSearch:ya,inventoryView:gn,groupSearch:Gn,selectedGroupId:vn,listStatusFilter:Ta,listCategoryFilter:bn,topoMode:Kn,meshFindings:fn,connViewMode:Yn,connSearch:$a,connStatusFilter:hn,expandedConnId:Ft,selectedTopoConnId:Ft,viewScope:I,connMenuOpenId:yt,copiedEndpointId:yn,connMoreOpen:$t,acceptanceFilter:Xn,progressView:$n,batchFttResult:vt,modalError:_e,returnTrail:at,showNewProjectModal:wa,projFormDraft:ea,newProjCoverDataUrl:Ra,showEditProjectModal:_a,showNewBuildingModal:Dt,bldFormDraft:Oa,newBldImageDataUrl:Ua,editingBuildingId:Va,showNewFloorModal:Ha,floorFormDraft:xn,showBatchModal:Nt,batchDropActive:xa,pendingBatchUploads:wt,batchBusy:Ut,batchCompleted:Sa,copyZoneSourceFloorId:Ia,copyTargetFloorIds:At,showNewDevModal:Wa,groupModal:st,connModal:Ea,connFormDraft:aa,showFreezeModal:Za,freezeTargetFloorId:Ga,snapshotDetailModal:bt,snapshotRejectOpen:na,snapshotRejectReason:ja,planSwapReviewFloorId:Ka,confirmDialog:gt,lightboxPlan:Ct,sortedBuildingFloors:kt,getZoneLabel:Sn}}const io=new Map;let Ln;const ls=Js(e);function k(){const M=ls();Ln?.(),y!==U&&y.startsWith("device_")&&(c=!0),U=y,Qo(),u.close();const q=jt(),{canEdit:ye}=q,me=o.scope.activeOverrides.find(i=>i.module==="deployment"&&i.status==="active"),Ne=me?`<div class="pacom-banner pacom-banner--ok">
          <div class="pacom-banner-text">
            <span class="pacom-banner-title">临时提权生效中（系统部署 ｜ ${me.durationHours}h）</span>
            <span class="pacom-banner-sub">审批人：${a(me.approvedBy)} ｜ 到期自动收回：${a(me.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${a(me.reason)}</span>
          </div>
        </div>`:"",Ae=Fa[y],Ke=!!F.projects.length&&I.level!=="floor"&&["device_marking","device_groups","device_network"].includes(y),Je=y==="device_marking"&&!Ke,Le=y==="project_config"&&L!=="overview",ct=F.projects.length&&!Le?Yt({tree:F,session:o,scope:I,maxGranularity:Ae.granularity,isOpen:h,searchKeyword:W,placement:"content"}):"",te=Vt?.request,Ee=te&&(te.kind==="connection_probe"?y==="connections"&&Q.some(i=>i.id===te.objectId)&&(I.level==="all-projects"||I.projectId===te.projectId&&(I.level!=="floor"||I.floorId===te.floorId)):te.kind==="floor_test"&&y==="acceptance"?Gt(q).some(i=>i.id===te.floorId):te.projectId===E&&te.floorId===S)?Vt:void 0,Fe=Ee?.request.kind==="connection_probe"?[Ee.request.objectId]:Ee?.request.deviceIds??[],ht=Ee?`<details class="dep-receipts"><summary>逐对象回执（${Ee.receipt.results.length} / ${Fe.length}）</summary>
      ${Fe.map(i=>{const p=Ee.receipt.results.find(D=>D.targetId===i),g=j.find(D=>D.id===i)?.name??Q.find(D=>D.id===i)?.name??i;return`<p>${a(g)} · ${p?{queued:"已排队",confirmed:"已确认",failed:"失败"}[p.status]:"待回读"} ${p?`<time>${a(p.recordedAt)}</time> ${a(p.message??"")}`:""}</p>`}).join("")}<button type="button" class="pacom-btn" data-refresh-diagnostic>刷新回执</button></details>`:"",s=(rt?`<div class="pacom-alert-banner" style="display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">
           <span>${a(rt)}</span>
           ${Bt?`<button type="button" class="pacom-btn pacom-btn--sm" data-dep-nav="${Bt.nav}">${a(Bt.label)}</button>`:""}
         </div>`:"")+ht;if(e.innerHTML=`
      <div class="pacom-shell dep-workspace-shell">
        <header class="pacom-header">
          <div class="pacom-header-top">
            <div class="pacom-title-group">
              <h1 class="pacom-title">系统部署</h1>
            </div>
            <div class="pacom-header-meta">
              ${ye?me?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>'}
            </div>
          </div>
        </header>

        <div class="pacom-unified-sheet">
          ${ss()}
          ${Je?`<div class="pacom-unified-main--canvas">
                  <div class="dep-canvas-topbar">
                    <div class="pacom-unified-head-copy">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <h2 class="pacom-unified-title">${Ae.title}</h2>
                        ${at?`<button type="button" class="dep-return-pill" data-return-trail="1">${X("arrow-left",14)}<span>返回${a(at.label)}</span></button>`:""}
                      </div>
                      <p class="pacom-unified-subtitle">${Ae.subtitle}</p>
                    </div>
                    <div class="pacom-unified-head-actions">
                      ${oo(ye)}
                    </div>
                  </div>
                  ${ct}
                  ${Ne}
                  ${s}
                  ${nl(q)}
                </div>`:`
              <div class="pacom-unified-main">
                <div class="pacom-unified-inner">
                  ${Le?"":`<div class="pacom-unified-head pacom-unified-head--split">
                          <div class="pacom-unified-head-copy">
                            <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                              <h2 class="pacom-unified-title" ${y==="project_config"?'tabindex="-1" data-project-config-heading':""}>${Ae.title}</h2>
                              ${at?`<button type="button" class="dep-return-pill" data-return-trail="1">${X("arrow-left",14)}<span>返回${a(at.label)}</span></button>`:""}
                            </div>
                            <p class="pacom-unified-subtitle">${Ae.subtitle}</p>
                          </div>
                          <div class="pacom-unified-head-actions">
                            ${oo(ye)}
                          </div>
                        </div>`}
                  ${Le&&at?`<button type="button" class="dep-return-pill" data-return-trail>${X("arrow-left",14)} 返回${a(at.label)}</button>`:""}
                  ${ct}
                  ${Ne}
                  ${Be?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${a(Be)}</span></div>`:""}
                  ${s}
                  ${Ke?Rs(q,ce):y==="project_config"?il(q,i=>d.render(i,lo(i.id)),i=>v.render(jn(i))):y==="device_list"?ol(q):y==="device_groups"?sl(q):y==="device_network"?ll(q):y==="connections"?Gs(q):Ks(q)}
                </div>
              </div>`}
        </div>
      </div>
      ${ta?Ts(q,ta):tl(q)}
    `,cs(),Xs(e),u.bind(e),M(),Ze){const{selector:i,scrollTop:p}=Ze;Ze=void 0;const g=e.querySelector(".pacom-unified-main");g&&p!==void 0&&(g.scrollTop=p),(e.querySelector(i)??e.querySelector("[data-project-location-current]"))?.focus({preventScroll:p!==void 0})}}async function is(M){try{if(M.kind==="delete_project"){const q=F.projects.find(ye=>ye.id===M.projectId);await t.deleteProject?.(M.projectId),ke(),L="overview",Be=`已删除项目「${q?.name??M.projectId}」。`,await Xe()}else if(M.kind==="delete_building"){const q=F.buildings.find(ye=>ye.id===M.buildingId);await t.deleteBuilding?.(M.buildingId),ke(),L="overview",Be=`已删除楼宇「${q?.name??M.buildingId}」。`,await Xe()}else if(M.kind==="delete_floor"){const q=F.floors.find(ye=>ye.id===M.floorId);await t.deleteFloor?.(M.floorId),ke(),L="building",Be=`已删除楼层「${q?.name??M.floorId}」。`,await Xe()}else if(M.kind==="clear_floor_plan"){const q=F.floors.find(ye=>ye.id===M.floorId);q&&await t.upsertFloor?.({id:q.id,buildingId:q.buildingId,kind:q.kind,level:q.level,name:q.name,areaSqm:q.areaSqm,expectedPlanVersion:q.plan?.planVersion??0,planImageUrl:null}),ke(),Be=`已清空「${q?.name??""}」平面底图。`,await Xe()}else if(M.kind==="delete_zone"){const q=F.zones.find(ye=>ye.id===M.zoneId);await t.deleteZone?.(M.zoneId,M.revision),q&&v.removed(q.floorId,q.id),_===M.zoneId&&(_=null),Ze={selector:"[data-zone-choice]"},ke(),Be=`已删除功能区「${q?.name??""}」。`,await Xe()}else if(M.kind==="delete_doc"){const q=z.find(ye=>ye.id===M.docId);await t.deleteFloorDoc?.(M.docId),ke(),Be=`已移除工程资料「${q?.name??""}」。`,await Oe(),k()}else if(M.kind==="delete_device"){const q=j.find(ye=>ye.id===M.deviceId);await t.deleteDeploymentDevice?.(M.deviceId),ge===M.deviceId&&(ge=null,ue=!1,Ue=!1,we=null),ke(),Be=`已删除设备「${q?.name??""}」（关联分组与灯点已同步清理）。`,await Et(),await Oe(),k()}else if(M.kind==="delete_group"){const q=je.find(ye=>ye.id===M.groupId);await t.deleteDeviceGroup?.(M.groupId),ke(),Be=`已删除设备分组「${q?.name??""}」。`,await Oe(),k()}else if(M.kind==="delete_connection"){const q=Q.find(ye=>ye.id===M.connectionId);await t.deleteConnection?.(M.connectionId),ke(),Be=`已删除接入通道「${q?.name??""}」。`,Q=E?await t.listConnections(E).catch(()=>[]):[],k()}else M.kind==="restart_edge"&&(await t.restartEdgeService?.(M.projectId),ke(),Be="已下发「重启边缘服务」指令，边缘网关将在 5 秒内平滑重连。",k())}catch(q){ke(),Ge(q),k()}}let Mn="binding";function co(){if(ue=!1,Qe=!1,Ue=!1,k(),!ge)return;const M=CSS.escape(ge);(y==="device_list"?e.querySelector(Mn==="binding"?`[data-view-binding="${M}"]`:`[data-object-actions="dep-device-${M}"]`):e.querySelector(`button.pacom-pin[data-pick-dev="${M}"]`)??e.querySelector("[data-toggle-hud-pool]"))?.focus({preventScroll:!0})}function cs(){e.querySelectorAll(".dep-action-popover").forEach(s=>{s.addEventListener("toggle",()=>{if(!s.matches(":popover-open"))return;const i=e.querySelector(`[popovertarget="${CSS.escape(s.id)}"]`);if(i){if(!CSS.supports("position-area","bottom span-left")){const p=i.getBoundingClientRect();s.style.left=Math.max(8,Math.min(p.right-s.offsetWidth,innerWidth-s.offsetWidth-8))+"px",s.style.top=(p.bottom+s.offsetHeight+8<innerHeight?p.bottom+4:Math.max(8,p.top-s.offsetHeight-4))+"px"}s.querySelector("button:not(:disabled)")?.focus({preventScroll:!0})}})});const M=L==="overview"&&y==="project_config"?E:K,q=io.get(M)??{projectZoom:1,floorZoom:1,detail:!0};if(io.set(M,q),Ln=Os(e,q),e.querySelector("[data-refresh-diagnostic]")?.addEventListener("click",()=>{if(Vt){const s=Vt.request;sa(s.kind,s.objectId,s.deviceIds,s.floorId,!0)}}),y==="project_config"&&L==="floor"){const s=F.floors.find(i=>i.id===S&&i.buildingId===K);s&&d.bind(e,s,lo(s.id),async i=>{if(!t.saveFloorManagementBoundary||i.floorId!==S||y!=="project_config")throw new Error("请返回原楼层后再保存管理范围。");const p=await t.saveFloorManagementBoundary(i);return F={...F,floors:F.floors.map(g=>g.id===p.id?p:g)},y==="project_config"&&L==="floor"&&S===p.id&&k(),p}),s&&v.bind(e,jn(s),{save:i=>{if(!t.upsertZone||y!=="project_config"||L!=="floor"||S!==i.floorId)throw new Error("请返回原楼层后保存功能区。");return t.upsertZone(i)},saved:i=>{F={...F,zones:F.zones.some(p=>p.id===i.id)?F.zones.map(p=>p.id===i.id?i:p):[...F.zones,i]},y==="project_config"&&L==="floor"&&S===i.floorId&&(lt(`已保存「${i.name}」的功能区轮廓。`),k(),e.querySelector("[data-zone-choice]")?.focus())},remove:so,reload:Xe})}fa(e,{onToggle:()=>{h=!h,k(),e.querySelector(h?"[data-global-space-search]":".pacom-path-trigger")?.focus()},onSearch:s=>{W=s,k();const i=e.querySelector("[data-global-space-search]");i&&(i.focus(),i.setSelectionRange(s.length,s.length))},onPick:async s=>{const i=Pt(F,s,E);h=!1,W="",Be="",rt="",y==="project_config"&&oa(),(y==="connections"||y==="acceptance"||i.level==="project")&&(N=i),I=i,E=i.level==="all-projects"?F.projects[0]?.id??"":i.projectId,i.level==="floor"?It(i.floorId):(K=i.level==="building"?i.buildingId:"",S="",ge=null,ue=!1,Qe=!1),y==="project_config"&&(L="overview",Ze={selector:"[data-project-config-heading]",scrollTop:de.get(E)}),at=null,await Promise.all([Et(),Ma(),Oe()]),k(),e.querySelector("button.pacom-path-trigger")?.focus({preventScroll:!0})}});const ye=e.querySelector("[data-device-disclosure]");function me(s){c=s;const i=e.querySelector("#dep-device-children");i&&(i.hidden=!s),ye?.setAttribute("aria-expanded",String(s)),ye?.setAttribute("aria-label",s?"收起设备部署子菜单":"展开设备部署子菜单")}ye?.addEventListener("click",()=>me(!c)),e.querySelector("[data-device-entry]")?.addEventListener("click",()=>{me(!0);const s=y.startsWith("device_")?y:"device_marking",i=e.querySelector(`.pacom-unified-rail [data-dep-nav="${s}"]`);s===y?i?.focus():i?.click()}),e.querySelector("[data-pick-target]")?.addEventListener("click",s=>{ke(),ta=s.currentTarget.dataset.pickTarget==="group"?"group":"device",k()}),e.querySelector("[data-target-floor-form]")?.addEventListener("submit",async s=>{s.preventDefault();const i=ta,p=String(new FormData(s.currentTarget).get("target")??"");if(!i||!o.scope.canEditDeployment||!Gt(jt()).some(D=>D.id===p))return;const g=I;ke(),It(p),at={nav:y,label:Fa[y].title,scope:g,floorId:p},await Oe(),k(),e.querySelector(i==="group"?"[data-open-new-group]":"[data-open-new-dev]")?.click()}),e.querySelectorAll("[data-deploy-floor]").forEach(s=>{s.onclick=async()=>{const i=s.dataset.deployFloor,p=I;F.floors.some(g=>g.id===i)&&(It(i),at={nav:y,label:"楼层列表",scope:p,floorId:i},await Oe(),k(),e.querySelector("[data-return-trail]")?.focus({preventScroll:!0}))}}),e.querySelectorAll("[data-dep-nav]").forEach(s=>{s.addEventListener("click",async()=>{const i=s.dataset.depNav??"project_config";if(!(y===i&&s.closest(".pacom-unified-rail"))){if(i.startsWith("device_")&&(c=!0),oa(),y=i,ue=!1,Qe=!1,$t=!1,yt=null,tt=!1,at=null,Be="",T="",rt="",Bt=null,i==="project_config"){Qn(ze),await Xe();return}(i==="acceptance"||i==="connections")&&(N.level!=="all-projects"&&N.projectId!==E&&(N=Pt(F,void 0,E)),I=N),I.level==="floor"?It(I.floorId):(S="",K=I.level==="building"?I.buildingId:"",ge=null),La(),await Promise.all([Et(),Ma()]),await Oe(),k(),s.closest(".pacom-unified-rail")&&e.querySelector(`.pacom-unified-rail [data-dep-nav="${i}"]`)?.focus({preventScroll:!0})}})}),e.querySelector("[data-return-trail]")?.addEventListener("click",async()=>{if(!at)return;const{nav:s,projectOrigin:i,scope:p,deviceId:g,floorId:D}=at;if(p&&(I=Pt(F,p,E),(s==="connections"||s==="acceptance")&&(N=I),S=I.level==="floor"?I.floorId:"",K=I.level==="floor"||I.level==="building"?I.buildingId:"",I.level!=="all-projects"&&(E=I.projectId),ue=!1,ge=null),at=null,y=s,Be="",T="",rt="",s==="project_config"){Qn(i),await Xe();return}await Et(),s==="connections"&&await Ma(),await Oe(),k(),D&&e.querySelector(`[data-deploy-floor="${CSS.escape(D)}"], [data-matrix-floor="${CSS.escape(D)}"]`)?.focus(),g&&e.querySelector(`[data-open-scoped-device="${CSS.escape(g)}"], [data-topo-jump="${CSS.escape(g)}"], [data-matrix-device="${CSS.escape(g)}"]`)?.focus(),ge&&e.querySelector(`[data-topo-jump="${CSS.escape(ge)}"]`)?.focus({preventScroll:!0})}),e.querySelector("[data-dismiss-canvas-notice]")?.addEventListener("click",()=>{T="",k()}),e.querySelector("[data-toggle-l2-more]")?.addEventListener("click",s=>{s.stopPropagation(),tt=!tt,k()}),e.querySelector("[data-batch-fill-area]")?.addEventListener("click",()=>{tt=!1,ut=!ut,k()}),e.querySelectorAll("[data-batch-area-opt]").forEach(s=>{s.addEventListener("change",()=>{s.dataset.batchAreaOpt==="below"&&(Lt=s.checked),s.dataset.batchAreaOpt==="roof"&&(He=s.checked),k()})}),e.querySelector("[data-close-batch-area]")?.addEventListener("click",()=>{ut=!1,k()}),e.querySelector("[data-apply-batch-area]")?.addEventListener("submit",async s=>{s.preventDefault();const i=s.currentTarget,p=i.dataset.applyBatchArea,g=Number(new FormData(i).get("batchStdArea")??0);if(!Number.isFinite(g)||g<=0)return;const D=kt(p).filter(H=>H.areaSqm?!1:H.kind==="above"?!0:H.kind==="below"?Lt:H.kind==="roof"?He:!1);if(D.length===0){Ge("当前勾选范围内没有空缺面积的楼层。"),k();return}try{for(const H of D)await t.upsertFloor?.({id:H.id,buildingId:H.buildingId,kind:H.kind,level:H.level,name:H.name,areaSqm:g});ut=!1,lt(`已为 ${D.length} 个楼层（${D.map(H=>H.name).slice(0,4).join("、")}${D.length>4?" 等":""}）批量填入面积 ${g} m²。`),await Xe()}catch(H){Ge(H),k()}}),e.querySelectorAll("[data-drill-building]").forEach(s=>{const i=async()=>{const p=s.dataset.drillBuilding;if(!p)return;const g=F.buildings.find(D=>D.id===p);g&&(oa(),E=g.projectId,K=g.id,S="",ge=null,ue=!1,Qe=!1,tt=!1,oe="all",De="",L="building",Ze={selector:"[data-project-location-current]",scrollTop:de.get(g.id)},La(),await Et(),await Oe(),k())};s.addEventListener("click",p=>{const g=p.target?.closest("button, label, input");g&&g!==s||i()}),s.addEventListener("keydown",p=>{!(s instanceof HTMLButtonElement)&&(p.key==="Enter"||p.key===" ")&&p.target===s&&(p.preventDefault(),i())})}),e.querySelectorAll("[data-proj-drill]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.projDrill??"overview";Ze=i==="building"?{selector:`[data-drill-floor-btn="${CSS.escape(S)}"]`,scrollTop:de.get(K)}:{selector:`[data-drill-building="${CSS.escape(K)}"]`,scrollTop:de.get(E)},L=i,La(),_=null,tt=!1,Be="",rt="",Bt=null,k()})}),e.querySelector("[data-switch-drill-building]")?.addEventListener("change",async s=>{const i=s.currentTarget.value,p=F.buildings.find(g=>g.id===i);!i||!p||(oa(),E=p.projectId,K=p.id,S="",ge=null,ue=!1,Qe=!1,tt=!1,oe="all",De="",Ze={selector:"[data-switch-drill-building]",scrollTop:de.get(p.id)},La(),await Et(),await Oe(),k())});const Ne=async s=>{F.floors.some(i=>i.id===s&&i.buildingId===K)&&(oa(),It(s),L="floor",Ze={selector:"[data-rail-pick][aria-pressed=true]"},await Oe(),k())};e.querySelectorAll("[data-drill-floor]").forEach(s=>{s.addEventListener("click",i=>{if(i.target?.closest("button, label, input, [data-stop-row]"))return;const p=s.dataset.drillFloor;p&&Ne(p)})}),e.querySelectorAll("[data-drill-floor-btn]").forEach(s=>{s.addEventListener("click",i=>{i.stopPropagation();const p=s.dataset.drillFloorBtn;p&&Ne(p).then(()=>{s.hasAttribute("data-rail-pick")&&e.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0})})})}),e.querySelectorAll("[data-floor-list-filter]").forEach(s=>{s.addEventListener("click",()=>{oe=s.dataset.floorListFilter??"all",k()})}),e.querySelector("[data-floor-list-search]")?.addEventListener("input",s=>{De=s.currentTarget.value,k();const i=e.querySelector("[data-floor-list-search]");i&&(i.focus(),i.setSelectionRange(De.length,De.length))}),e.querySelectorAll("[data-floor-detail-tab]").forEach(s=>{s.addEventListener("click",()=>{et=s.dataset.floorDetailTab??"zones",k()})}),e.querySelectorAll("[data-jump-floor-marking]").forEach(s=>{s.addEventListener("click",async i=>{i.stopPropagation();const p=s.dataset.jumpFloorMarking,g=F.floors.find(D=>D.id===p&&D.buildingId===K);g&&(at={nav:"project_config",label:`${g.name} 配置`,projectOrigin:{level:"floor",projectId:E,buildingId:K,floorId:g.id}},It(g.id),y="device_marking",await Oe(),k())})}),e.querySelector("[data-jump-floor-config]")?.addEventListener("click",async s=>{const i=s.currentTarget.dataset.jumpFloorConfig;i&&It(i),y="project_config",L=i?"floor":"overview",at=null,await Oe(),k()}),e.querySelectorAll("dialog").forEach(s=>{s.addEventListener("cancel",i=>{i.preventDefault(),!(zt&&Dt)&&(Ct?Ct=null:ke(),k())})}),e.querySelectorAll("[data-close-modals]").forEach(s=>{s.addEventListener("click",()=>{zt&&Dt||(ke(),k())})}),e.querySelectorAll("[data-modal-scrim]").forEach(s=>{s.addEventListener("click",i=>{i.target===s&&!(zt&&Dt)&&(ke(),k())})}),e.querySelector("[data-confirm-dialog-ok]")?.addEventListener("click",()=>{gt&&is(gt.action)}),e.querySelectorAll("[data-open-new-proj]").forEach(s=>{s.addEventListener("click",()=>{ke(),wa=!0,s.focus({preventScroll:!0}),k()})}),e.querySelector("[data-open-edit-proj]")?.addEventListener("click",()=>{ke(),_a=!0,k()}),e.querySelectorAll("[data-open-new-bld]").forEach(s=>{s.addEventListener("click",()=>{ke(),Dt=!0,k()})}),e.querySelectorAll("[data-edit-building]").forEach(s=>{s.addEventListener("click",i=>{i.stopPropagation(),tt=!1,ke(),Va=s.dataset.editBuilding??null,k()})}),e.querySelector("[data-open-new-floor]")?.addEventListener("click",()=>{ke(),Ha=!0,k()}),e.querySelector("[data-open-batch-modal]")?.addEventListener("click",()=>{ke(),tt=!1,Nt=!0,k()}),e.querySelectorAll("[data-open-new-dev]").forEach(s=>{s.addEventListener("click",()=>{ke(),Wa=!0,k()})}),e.querySelector("[data-open-new-group]")?.addEventListener("click",()=>{ke(),st={mode:"create",track:"mesh_auto",draftName:"",draftType:On.mesh_auto[0],draftMemberIds:[]},k()}),e.querySelectorAll("[data-edit-group]").forEach(s=>{s.addEventListener("click",()=>{const i=je.find(p=>p.id===s.dataset.editGroup);i&&(ke(),st={mode:"edit",groupId:i.id,track:i.track,draftName:i.name,draftType:i.groupType,draftMemberIds:[...i.deviceIds]},k())})}),e.querySelector("[data-group-draft-name]")?.addEventListener("input",s=>{st&&(st.draftName=s.currentTarget.value)}),e.querySelector("[data-group-draft-type]")?.addEventListener("change",s=>{st&&(st.draftType=s.currentTarget.value)}),e.querySelectorAll("[data-group-draft-member]").forEach(s=>{s.addEventListener("change",()=>{if(!st)return;const i=new Set(st.draftMemberIds);s.checked?i.add(s.value):i.delete(s.value),st.draftMemberIds=Array.from(i),_e="",k()})}),e.querySelector("[data-group-modal-track]")?.addEventListener("change",s=>{if(!st)return;const i=s.currentTarget.value??"mesh_auto",p=On[i],g=p.includes(st.draftType)?st.draftType:p[0],D=new Set((i==="mesh_auto"?j.filter(Rt):j).map(H=>H.id));st={...st,track:i,draftType:g,draftMemberIds:st.draftMemberIds.filter(H=>D.has(H))},k()}),e.querySelector("[data-open-new-conn]")?.addEventListener("click",()=>{ke(),$t=!1,yt=null,Ea={mode:"create"};const s=I;aa={projectId:s.level==="all-projects"?"":s.projectId,name:"",protocol:"bacnet_ip",endpoint:"",buildingId:s.level==="building"||s.level==="floor"?s.buildingId:"",floorId:s.level==="floor"?s.floorId:""},k()}),e.querySelectorAll("[data-edit-conn]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.editConn;i&&(ke(),yt=null,Ea={mode:"edit",connectionId:i},k())})}),e.querySelectorAll("[data-open-freeze-floor]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.openFreezeFloor??"";ke(),Ga=i||S,Za=!0,k()})});const Ae=e.querySelector("[data-create-project]");Ae?.addEventListener("input",()=>{const s=new FormData(Ae),i=g=>String(s.get(g)??"");ea={name:i("pName"),city:i("pCity"),address:i("pAddr"),lng:i("pLng"),lat:i("pLat")};const p=Ae.querySelector('[type="submit"]');p&&(p.disabled=!o.scope.canEditDeployment||!l.spatial||!ea.name.trim())}),e.querySelector("[data-stage-new-proj-cover]")?.addEventListener("change",async s=>{const i=s.currentTarget.files?.[0];if(i)try{const p=await ia(i,1400,.82);if(!Ae?.isConnected)return;Ra=p,k()}catch(p){if(!Ae?.isConnected)return;_e=dt(p),k()}}),e.querySelector("[data-stage-new-bld-img]")?.addEventListener("change",async s=>{const i=s.currentTarget,p=i.files?.[0],g=i.form;if(!(!p||!g||Na||zt)){Na=!0,i.disabled=!0;try{const D=await ia(p,1200,.84);g.isConnected&&(Ua=D)}catch(D){g.isConnected&&(_e=dt(D))}finally{Na=!1,g.isConnected&&(Oa=ko(g),k())}}}),e.querySelector("[data-create-project]")?.addEventListener("submit",async s=>{s.preventDefault();const i=new FormData(s.currentTarget),p=String(i.get("pName")??"").trim(),g=String(i.get("pCity")??"").trim(),D=String(i.get("pAddr")??"").trim(),H=String(i.get("pLng")??"").trim(),J=String(i.get("pLat")??"").trim();if(ea={name:p,city:g,address:D,lng:H,lat:J},!p)return;let Pe;if(!!H!=!!J){_e="经度和纬度需同时填写或同时留空，不可仅填写单边坐标。",k(),e.querySelector('[data-create-project] input[name="pLat"]')?.focus();return}if(H&&J){const Ce=Number(H),Re=Number(J);if(!Number.isFinite(Ce)||!Number.isFinite(Re)||Ce<-180||Ce>180||Re<-90||Re>90){_e="经纬度格式无效：经度需在 -180 至 180 之间，纬度需在 -90 至 90 之间。",k(),e.querySelector('[data-create-project] input[name="pLng"]')?.focus();return}Pe={lng:Ce,lat:Re,crs:"GCJ02",confirmed:!0,confirmedAt:new Date().toISOString()}}try{const Ce=await t.createProject?.({name:p,city:g,address:D,location:Pe,imageUrl:Ra??void 0});ke(),y="project_config",L="overview",Ce&&(E=Ce.id,K="",S="",I=N=Ba({level:"project",projectId:Ce.id})),Be=`已创建项目「${p}」。`,Ze={selector:"[data-open-new-bld]"},await Xe()}catch(Ce){_e=dt(Ce),k()}}),e.querySelector("[data-save-project]")?.addEventListener("submit",async s=>{s.preventDefault();const i=s.currentTarget,p=i.dataset.saveProject??E,g=new FormData(i),D=String(g.get("pName")??"").trim(),H=String(g.get("pCity")??"").trim(),J=String(g.get("pAddr")??"").trim(),Pe=String(g.get("pLng")??"").trim(),Ce=String(g.get("pLat")??"").trim();ea={name:D,city:H,address:J,lng:Pe,lat:Ce};let Re;if(!!Pe!=!!Ce){_e="经度和纬度需同时填写或同时留空，不可仅填写单边坐标。",k(),e.querySelector('[data-save-project] input[name="pLat"]')?.focus();return}if(Pe&&Ce){const We=Number(Pe),it=Number(Ce);if(!Number.isFinite(We)||!Number.isFinite(it)||We<-180||We>180||it<-90||it>90){_e="经纬度格式无效：经度需在 -180 至 180 之间，纬度需在 -90 至 90 之间。",k(),e.querySelector('[data-save-project] input[name="pLng"]')?.focus();return}Re={lng:We,lat:it,crs:"GCJ02",confirmed:!0,confirmedAt:new Date().toISOString()}}try{await t.updateProject?.(p,{name:D,city:H,address:J,location:Re}),ke(),Be=`已保存项目「${D||"当前项目"}」信息。`,await Xe()}catch(We){_e=dt(We),k()}}),e.querySelector("[data-upload-proj]")?.addEventListener("change",async s=>{const i=s.currentTarget,p=i.dataset.uploadProj,g=i.files?.[0];if(!(!p||!g))try{const D=await ia(g,1400,.82);await t.updateProject?.(p,{imageUrl:D}),Be=`已更新项目封面图（${g.name}）。`,await Xe()}catch(D){_e=dt(D),k()}}),e.querySelector("[data-delete-proj]")?.addEventListener("click",s=>{const i=s.currentTarget.dataset.deleteProj,p=F.projects.find(g=>g.id===i);!i||!p||(ke(),gt={title:`删除项目「${p.name}」`,body:"将同时移除该项目下的全部楼宇、楼层与功能区配置，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_project",projectId:i}},k())});const Ke=e.querySelector("[data-create-bld]");Ke&&el(Ke),Ke?.addEventListener("submit",async s=>{s.preventDefault();const i=s.currentTarget,p=i.dataset.createBld;if(zt||Na||!p||p!==E||!o.scope.canEditDeployment||!t.createBuildingWithFloors||!i.reportValidity())return;const g=ko(i),D=mn(g);if(!g.name||!g.floorMode||!D.ok)return;Oa=g,wn??=crypto.randomUUID(),zt=!0,i.setAttribute("aria-busy","true");const H=i.querySelector('button[type="submit"]');H&&(H.disabled=!0);let J;try{J=await t.createBuildingWithFloors({requestId:wn,projectId:p,name:g.name,managedFloorMode:g.floorMode,aboveFloors:D.aboveFloors,belowFloors:D.belowFloors,hasRoof:D.hasRoof,areaSqm:g.area?Number(g.area):null,imageUrl:Ua??void 0,floors:D.floors.map(Ce=>({...Ce,areaSqm:Ce.kind==="above"&&g.stdFloorArea?Number(g.stdFloorArea):null}))})}catch(Ce){_e=dt(Ce),k();return}finally{zt=!1}ke(),oa(),K=J.building.id;const Pe=J.floors.length===1?J.floors[0]:void 0;S=Pe?.id??"",L=Pe?"floor":"building",et="zones",oe="all",De="",Be=Pe?`已创建「${J.building.name}」，请上传 ${Pe.name} 底图。`:`已创建「${J.building.name}」及 ${J.floors.length} 个楼层。`,Ze={selector:"[data-project-location-current]"};try{await Xe()}catch{rt="楼宇已保存。页面加载失败，请刷新后继续配置。",k()}}),e.querySelector("[data-save-building]")?.addEventListener("submit",async s=>{s.preventDefault();const i=s.currentTarget,p=i.dataset.saveBuilding,g=F.buildings.find(it=>it.id===p);if(!g)return;const D=new FormData(i),H=String(D.get("bName")??"").trim()||g.name,J=String(D.get("bArea")??"").trim(),Pe=g.managedFloorMode==="selected",Ce=Pe?g.aboveFloors:Number(D.get("bAbove")??g.aboveFloors),Re=Pe?g.belowFloors:Number(D.get("bBelow")??g.belowFloors),We=Pe?g.hasRoof:D.has("bRoof");try{await t.upsertBuilding?.({id:p,projectId:g.projectId,name:H,aboveFloors:Ce,belowFloors:Re,hasRoof:We,areaSqm:J?Number(J):null}),ke(),Be=`已保存楼宇「${H}」参数。`,await Xe()}catch(it){Ge(it),k()}}),e.querySelector("[data-delete-building]")?.addEventListener("click",s=>{const i=s.currentTarget.dataset.deleteBuilding,p=F.buildings.find(g=>g.id===i);!i||!p||(ke(),gt={title:`删除楼宇「${p.name}」`,body:"将同步删除该楼宇下的全部楼层底图与功能区配置，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_building",buildingId:i}},k())}),e.querySelector("[data-upload-bld]")?.addEventListener("change",async s=>{const i=s.currentTarget,p=i.dataset.uploadBld,g=i.files?.[0],D=F.buildings.find(H=>H.id===p);if(!(!p||!g||!D))try{const H=await ia(g,1200,.84);await t.upsertBuilding?.({id:D.id,projectId:D.projectId,name:D.name,aboveFloors:D.aboveFloors,belowFloors:D.belowFloors,hasRoof:D.hasRoof,areaSqm:D.areaSqm,imageUrl:H}),Be=`已更新「${D.name}」外观图（${g.name}）。`,await Xe()}catch(H){_e=dt(H),k()}}),e.querySelectorAll("[data-fill-missing-floors]").forEach(s=>{s.addEventListener("click",async i=>{i.stopPropagation(),tt=!1;const p=s.dataset.fillMissingFloors;if(p)try{const g=await ns(p);lt(g>0?`已自动补齐 ${g} 个楼层。`:"当前楼宇楼层已完整。"),await Xe()}catch(g){Ge(g),k()}})}),e.querySelector("[data-create-floor]")?.addEventListener("submit",async s=>{s.preventDefault();const i=s.currentTarget,p=i.dataset.createFloor,g=new FormData(i),D=String(g.get("fName")??"").trim().toUpperCase(),H=String(g.get("fArea")??"").trim();if(xn={name:D,area:H},!D)return;const J=Zt(D)??D;if(kt(p).some(it=>(Zt(it.name)??it.name.toUpperCase())===J)){_e=`楼层「${D}」已存在，请使用其他名称。`,k(),e.querySelector('[data-create-floor] input[name="fName"]')?.focus();return}const Ce=an(D),Re=Ce>=999?"roof":Ce<0?"below":"above",We=Ce>=999?99:Ce||1;try{const it=await t.upsertFloor?.({buildingId:p,kind:Re,level:We,name:D,areaSqm:H?Number(H):null});ke(),it&&(S=it.id),Be=`已新增楼层「${D}」，可继续添加楼层或点击行内「配置」进入单层底图工作台。`,await Xe()}catch(it){_e=dt(it),k()}}),e.querySelector("[data-save-floor]")?.addEventListener("submit",async s=>{s.preventDefault();const i=s.currentTarget,p=i.dataset.saveFloor,g=F.floors.find(Mt=>Mt.id===p);if(!g)return;const D=new FormData(i),H=String(D.get("fName")??"").trim()||g.name,J=String(D.get("fArea")??"").trim(),Pe=Zt(H)??H.toUpperCase();if(kt(g.buildingId).some(Mt=>Mt.id!==g.id&&(Zt(Mt.name)??Mt.name.toUpperCase())===Pe)){rt=`楼层「${H}」已存在，请避免重复命名。`,k();return}const Re=an(H),We=Re>=999?"roof":Re<0?"below":"above",it=Re>=999?99:Re||g.level;try{await t.upsertFloor?.({id:g.id,buildingId:g.buildingId,kind:We,level:it,name:H,areaSqm:J?Number(J):null}),Be=`已保存楼层「${H}」属性。`,await Xe()}catch(Mt){Ge(Mt),k()}}),e.querySelector("[data-delete-floor]")?.addEventListener("click",s=>{const i=s.currentTarget.dataset.deleteFloor,p=F.floors.find(g=>g.id===i);!i||!p||(ke(),gt={title:`删除楼层「${p.name}」`,body:"将同时移除本层的平面底图与功能区划分，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_floor",floorId:i}},k())});async function Je(s,i){const p=F.floors.find(g=>g.id===s);if(p)try{const g=await ia(i,1800,.84);await t.upsertFloor?.({id:p.id,buildingId:p.buildingId,kind:p.kind,level:p.level,name:p.name,areaSqm:p.areaSqm,expectedPlanVersion:p.plan?.planVersion??0,planImageUrl:g}),vt?.floorId===p.id&&(vt=null),lt(`已更新「${p.name}」平面底图（${i.name}）。`),await Xe()}catch(g){Ge(g),k()}}e.querySelectorAll("[data-upload-floor]").forEach(s=>{s.addEventListener("change",()=>{const i=s.dataset.uploadFloor,p=s.files?.[0];i&&p&&Je(i,p)})});const Le=e.querySelector("[data-single-floor-drop]");Le&&o.scope.canEditDeployment&&l.spatial&&(Le.addEventListener("dragover",s=>{s.preventDefault(),Le.classList.add("is-drop-active")}),Le.addEventListener("dragleave",()=>{Le.classList.remove("is-drop-active")}),Le.addEventListener("drop",s=>{s.preventDefault(),Le.classList.remove("is-drop-active");const i=Le.dataset.singleFloorDrop,p=Array.from(s.dataTransfer?.files??[]).find(g=>g.type.startsWith("image/"));i&&p&&Je(i,p)})),e.querySelector("[data-clear-floor-plan]")?.addEventListener("click",s=>{const i=s.currentTarget.dataset.clearFloorPlan,p=F.floors.find(g=>g.id===i);!i||!p||(ke(),gt={title:`清空「${p.name}」平面底图`,body:"清空后本层将回到无图状态（不会删除已绑定的设备物理安装记录）。确认清空吗？",confirmLabel:"确认清空",danger:!0,action:{kind:"clear_floor_plan",floorId:i}},k())}),e.querySelectorAll("[data-open-lightbox]").forEach(s=>{s.addEventListener("click",i=>{i.stopPropagation();const p=s.dataset.lbTitle??"平面底图预览",g=s.dataset.lbSrc??"";g&&(Ct={title:p,imageUrl:g},k())})}),e.querySelector("[data-close-lightbox]")?.addEventListener("click",()=>{Ct=null,k()}),e.querySelector("[data-lightbox-scrim]")?.addEventListener("click",s=>{s.target===s.currentTarget&&(Ct=null,k())});function ct(s,i){if(!s||i.length===0)return;const p=kt(s),g=new Map;p.forEach(D=>{const H=Zt(D.name)??D.name.toUpperCase();g.set(H,g.has(H)?null:D)}),!Ut&&(wt.push(...i.map(D=>{const H=Zt(D.name),J=H?g.get(H):void 0;return{id:crypto.randomUUID(),file:D,matchedFloorId:J?.id??null,error:D.type&&!D.type.startsWith("image/")?"文件不是图片，请移除后选择楼层图":void 0}})),_e="",Nt=!0,k())}e.querySelector("[data-batch-upload-floors]")?.addEventListener("change",s=>{const i=s.currentTarget;ct(i.dataset.batchUploadFloors??"",Array.from(i.files??[]))});const te=e.querySelector("[data-batch-dropzone]");te&&o.scope.canEditDeployment&&l.spatial&&(te.addEventListener("dragover",s=>{s.preventDefault(),xa||(xa=!0,te.style.borderColor="var(--pacom-accent-solid)",te.style.background="var(--pacom-accent-soft)")}),te.addEventListener("dragleave",()=>{xa=!1,te.style.borderColor="",te.style.background=""}),te.addEventListener("drop",s=>{s.preventDefault(),xa=!1;const i=Array.from(s.dataTransfer?.files??[]);ct(te.dataset.batchDropzone??"",i)})),e.querySelectorAll("[data-batch-override-floor]").forEach(s=>{s.addEventListener("change",()=>{const i=wt.find(p=>p.id===s.dataset.batchOverrideFloor);i&&(i.matchedFloorId=s.value||null,k())})}),e.querySelector("[data-cancel-batch-upload]")?.addEventListener("click",()=>{wt=[],k()}),e.querySelectorAll("[data-remove-batch-file]").forEach(s=>{s.onclick=()=>{Ut||(wt=wt.filter(i=>i.id!==s.dataset.removeBatchFile),k())}}),e.querySelector("[data-confirm-batch-upload]")?.addEventListener("click",async()=>{if(Ut||!o.scope.canEditDeployment||!t.upsertFloor)return;const s=kt(K);if(!Do(wt,s).ready){_e="请逐张选择不同的目标楼层，或移除不需要的文件。",k();return}const i=[...wt];Ut=!0,_e="",k();for(const p of i){const g=s.find(D=>D.id===p.matchedFloorId);try{if(!o.scope.allowedFloorIds.includes(g.id))throw new Error("当前账号无法更换该楼层图纸");const D=await ia(p.file,1800,.84);await t.upsertFloor({id:g.id,buildingId:g.buildingId,kind:g.kind,level:g.level,name:g.name,areaSqm:g.areaSqm,expectedPlanVersion:g.plan?.planVersion??0,planImageUrl:D}),wt=wt.filter(H=>H.id!==p.id),Sa.push(`${p.file.name} → ${g.name}`),vt?.floorId===g.id&&(vt=null)}catch(D){p.error=dt(D)}}Ut=!1,wt.length?_e="以下文件未导入。成功文件已单独记录，重试只处理剩余文件。":(Be=`已导入 ${Sa.length} 张底图：${Sa.join("、")}。`,ke()),await Xe(),Nt||Jn()}),e.querySelectorAll("[data-apply-zone-tpl]").forEach(s=>{s.addEventListener("click",async()=>{const i=To.find(g=>g.key===s.dataset.applyZoneTpl),p=F.floors.find(g=>g.id===s.dataset.tplFloor);if(!(!i||!p))try{for(const g of i.items)await t.upsertZone?.({floorId:p.id,name:`${p.name} ${g.suffix}`,category:g.category});Be=`已按「${i.label}」模板为 ${p.name} 创建 ${i.items.length} 个功能区。`,await Xe()}catch(g){Ge(g),k()}})}),e.querySelector("[data-attach-doc]")?.addEventListener("change",async s=>{const i=s.currentTarget,p=i.dataset.attachDoc,g=i.files?.[0],D=F.floors.find(J=>J.id===p);if(!p||!g||!D||!t.attachFloorDoc)return;const H=g.size>=1024*1024?`${(g.size/(1024*1024)).toFixed(1)} MB`:`${Math.max(1,Math.round(g.size/1024))} KB`;try{if(!g.size||g.size>4*1024*1024)throw new Error("请选择非空且不超过 4 MB 的工程资料。");const J=await _o(g);await t.attachFloorDoc({floorId:p,name:g.name,category:Hs(g.name),boundScope:`${D.name} ｜ 工程资料`,planVersion:D.plan?.planVersion,updatedAt:new Date().toISOString().slice(0,10),size:H,fileUrl:J,mimeType:g.type||void 0}),Be=`已为 ${D.name} 关联文档「${g.name}」。`,await Oe(),k()}catch(J){Ge(J),k()}}),e.querySelectorAll("[data-doc-category]").forEach(s=>{s.addEventListener("change",async()=>{const i=s.dataset.docCategory;if(!(!i||!t.updateFloorDocCategory))try{await t.updateFloorDocCategory(i,s.value),Be=`已更新资料分类为「${s.value}」。`,await Oe(),k()}catch(p){Ge(p),k()}})}),e.querySelectorAll("[data-del-doc]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.delDoc,p=z.find(g=>g.id===i);!i||!p||(ke(),gt={title:`移除工程资料「${p.name}」`,body:"移除后将不再在此楼层的工程资料列表中显示，确认移除吗？",confirmLabel:"确认移除",danger:!0,action:{kind:"delete_doc",docId:i}},k())})}),e.querySelectorAll("[data-preview-doc]").forEach(s=>{s.addEventListener("click",async()=>{const i=z.find(g=>g.id===s.dataset.previewDoc);if(!i)return;let p=i.fileUrl;if(t.getFloorDocContent)try{if(p=(await t.getFloorDocContent(i.id)).fileUrl,!p||!/^data:[\w.+/-]*;base64,/i.test(p))throw new Error("附件内容不可用，请重新打开资料。");if(S!==i.floorId||!z.some(g=>g.id===i.id))return}catch(g){Ge(g),k();return}if(p&&(i.mimeType?.startsWith("image/")||/\.(png|jpe?g|webp|gif)$/i.test(i.name))){Ct={title:i.name,imageUrl:p},k();return}if(p){const g=document.createElement("a");g.href=p,g.download=i.name,g.target="_blank",g.rel="noopener noreferrer",g.click(),Be=`已打开 / 下载工程附件「${i.name}」。`,k();return}Be=`「${i.name}」（${i.category} ｜ ${i.size} ｜ 更新于 ${i.updatedAt}）为演示示例目录项，上传本地文件后可直接预览或下载。`,k()})}),e.querySelector("[data-add-zone]")?.addEventListener("submit",async s=>{s.preventDefault();const i=s.currentTarget.dataset.addZone,p=new FormData(s.currentTarget),g=String(p.get("zoneName")??"").trim(),D=String(p.get("zoneCat")??"office");if(g)try{await t.upsertZone?.({floorId:i,name:g,category:D}),Be=`已添加功能区「${g}」。`,await Xe()}catch(H){Ge(H),k()}}),e.querySelectorAll("[data-zone-list-draw]").forEach(s=>{s.addEventListener("click",()=>{const i=F.floors.find(g=>g.id===S),p=F.zones.find(g=>g.id===s.dataset.zoneListDraw&&g.floorId===S);!i||!p||!jn(i).canWrite(p.id)||(v.open(i,p),k(),e.querySelector("[data-zone-name], [data-zone-reload]")?.focus())})}),e.querySelectorAll("[data-edit-zone]").forEach(s=>{s.addEventListener("click",()=>{_=s.dataset.editZone??null,k()})}),e.querySelector("[data-cancel-edit-zone]")?.addEventListener("click",()=>{_=null,k()}),e.querySelector("[data-save-edit-zone]")?.addEventListener("submit",async s=>{s.preventDefault();const i=s.currentTarget,p=new FormData(i),g=String(p.get("zName")??"").trim(),D=String(p.get("zCat")??"office");if(g)try{await t.upsertZone?.({id:i.dataset.saveEditZone,floorId:i.dataset.zoneFloor,name:g,category:D,expectedRevision:F.zones.find(H=>H.id===i.dataset.saveEditZone)?.revision??0}),_=null,Be=`已更新功能区「${g}」。`,await Xe()}catch(H){Ge(H),k()}}),e.querySelectorAll("[data-del-zone]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.delZone,p=F.zones.find(g=>g.id===i);p&&so(p)})}),e.querySelectorAll("[data-open-copy-zones]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.openCopyZones??null;ke(),Ia=i,At=new Set,k()})}),e.querySelectorAll("[data-copy-preset]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.copyPreset,p=kt(K).filter(g=>g.id!==Ia);i==="empty"?At=new Set(p.filter(g=>g.kind==="above"&&F.zones.filter(D=>D.floorId===g.id).length===0).map(g=>g.id)):i==="above"?At=new Set(p.filter(g=>g.kind==="above").map(g=>g.id)):At.clear(),k()})}),e.querySelectorAll("[data-copy-target-floor]").forEach(s=>{s.addEventListener("change",()=>{const i=s.dataset.copyTargetFloor;i&&(s.checked?At.add(i):At.delete(i),k())})}),e.querySelector("[data-confirm-copy-zones]")?.addEventListener("click",async s=>{const i=s.currentTarget.dataset.confirmCopyZones,p=Array.from(At);if(!(!i||p.length===0))try{const g=await t.copyZonesToFloors?.(i,p)??0;ke(),At.clear(),Be=`已将当前层功能区复用至 ${p.length} 个目标楼层（共新增 ${g} 个功能区）。`,await Xe()}catch(g){Ge(g),k()}}),e.querySelectorAll("[data-scrubber-floor]").forEach(s=>{s.addEventListener("click",async()=>{const i=s.dataset.scrubberFloor;i&&(It(i),await Oe(),k(),e.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0}))})}),e.querySelector("[data-compact-search]")?.addEventListener("click",()=>{ne=!0,k(),e.querySelector("[data-dep-canvas-search]")?.focus()});const Ye=e.querySelector("[data-dep-canvas-search]");Ye?.addEventListener("focus",()=>{ne||(ne=!0,k(),e.querySelector("[data-dep-canvas-search]")?.focus())}),Ye?.addEventListener("input",s=>{ee=s.currentTarget.value,ne=!0,k();const i=e.querySelector("[data-dep-canvas-search]");i&&(i.focus(),i.setSelectionRange(ee.length,ee.length))}),e.querySelector("[data-toggle-hud-pool]")?.addEventListener("click",()=>{ne=!ne,k()}),e.querySelector("[data-close-hud-pool]")?.addEventListener("click",()=>{ne=!1,k();const s=e.querySelector("[data-compact-search]");(s?.getClientRects().length?s:e.querySelector("[data-toggle-hud-pool]"))?.focus()}),e.querySelectorAll("[data-dev-filter]").forEach(s=>{s.addEventListener("click",()=>{R=s.dataset.devFilter??"all",k()})}),e.querySelectorAll("[data-brush]").forEach(s=>{s.addEventListener("click",()=>{pe=s.dataset.brush??"device",k()})}),e.querySelectorAll("[data-dep-zoom]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.depZoom;i==="in"?mt=Math.min(2.6,Number((mt+.2).toFixed(2))):i==="out"?mt=Math.max(.6,Number((mt-.2).toFixed(2))):(mt=1,_t=0,Ot=0),Ya()})});const Ee=e.querySelector('[data-role="dep-stage"]');if(Ee&&!Qe){let s=!1,i=0,p=0,g=0,D=0;Ee.addEventListener("pointerdown",J=>{J.target?.closest("button, input, select, .pacom-hud-search-wrap, .dep-canvas-mode-pill, .dep-canvas-toast")||(s=!0,i=J.clientX,p=J.clientY,g=_t,D=Ot,Ee.classList.add("is-panning"),Ee.setPointerCapture?.(J.pointerId))}),Ee.addEventListener("pointermove",J=>{s&&(_t=g+(J.clientX-i),Ot=D+(J.clientY-p),Ya())});const H=()=>{s&&(s=!1,Ee.classList.remove("is-panning"))};Ee.addEventListener("pointerup",H),Ee.addEventListener("pointercancel",H),Ee.addEventListener("wheel",J=>{J.preventDefault();const Pe=J.deltaY<0?.12:-.12;mt=Math.max(.6,Math.min(2.6,Number((mt+Pe).toFixed(2)))),Ya()},{passive:!1}),Ee.addEventListener("dblclick",J=>{J.target?.closest("button")||(mt=1,_t=0,Ot=0,Ya())})}e.querySelectorAll("[data-drag-pin]").forEach(s=>{s.addEventListener("pointerdown",i=>{if(i.button!==0||Qe||pe!=="device"||!o.scope.canEditDeployment)return;const p=e.querySelector('[data-role="deploy-plan"]');if(!p)return;const g=s.dataset.dragPin,D=s.style.left,H=s.style.top,J=i.clientX,Pe=i.clientY;let Ce=!1,Re=.5,We=.5;const it=xt=>{const Ht=Math.hypot(xt.clientX-J,xt.clientY-Pe);if(!Ce&&Ht<5)return;Ce=!0,s.classList.add("is-dragging");const la=p.getBoundingClientRect();Re=Math.max(.02,Math.min(.98,(xt.clientX-la.left)/la.width)),We=Math.max(.02,Math.min(.98,(xt.clientY-la.top)/la.height)),s.style.left=`${(Re*100).toFixed(2)}%`,s.style.top=`${(We*100).toFixed(2)}%`},Mt=()=>{window.removeEventListener("pointermove",it),window.removeEventListener("pointerup",po),window.removeEventListener("pointercancel",ro),s.classList.remove("is-dragging")},ro=()=>{Mt(),s.style.left=D,s.style.top=H},po=async()=>{if(Mt(),!Ce)return;x=!0,window.setTimeout(()=>{x=!1},120);const xt=j.find(Ht=>Ht.id===g);if(xt){if(xt.planPoint&&Math.abs(xt.planPoint.x-Re)<.001&&Math.abs(xt.planPoint.y-We)<.001){s.style.left=D,s.style.top=H;return}try{const Ht=F.floors.find(la=>la.id===S)?.plan?.planVersion??1;await t.updateDevicePlanPoint({deviceId:xt.id,floorId:S,planVersion:Ht,x:Re,y:We,expectedVersion:xt.version}),lt(`已拖拽微调「${xt.name}」坐标（硬件绑定与物理复核保持不变）。`),await Oe(),k()}catch(Ht){s.style.left=D,s.style.top=H,Ge(Ht),k()}}};window.addEventListener("pointermove",it),window.addEventListener("pointerup",po),window.addEventListener("pointercancel",ro)})}),e.querySelector("[data-list-search]")?.addEventListener("input",s=>{ya=s.currentTarget.value,k();const i=e.querySelector("[data-list-search]");i&&(i.focus(),i.setSelectionRange(ya.length,ya.length))}),e.querySelector("[data-list-filter]")?.addEventListener("change",s=>{Ta=s.currentTarget.value??"all",k()}),e.querySelector("[data-list-cat-filter]")?.addEventListener("change",s=>{bn=s.currentTarget.value??"all",k()}),e.querySelector("[data-clear-list-filter]")?.addEventListener("click",()=>{ya="",Ta="all",bn="all",k()}),e.querySelectorAll("[data-refresh-dep]").forEach(s=>{s.addEventListener("click",async()=>{await Xe(),e.querySelector("[data-refresh-dep]")?.focus({preventScroll:!0})})}),e.querySelector("[data-create-dev]")?.addEventListener("submit",async s=>{if(s.preventDefault(),!t.createDeploymentDevice)return;const i=new FormData(s.currentTarget),p=String(i.get("devName")??"").trim(),g=String(i.get("devPreset")??"sensor"),D=String(i.get("devZone")??"")||null,H=Rn.find(J=>J.key===g)??Rn[0];if(!(!p||!S))try{const J=await t.createDeploymentDevice({projectId:E,buildingId:K,floorId:S,logicalZoneId:D,name:p,category:H.category,defaultProxy:H.defaultProxy,defaultRelay:H.defaultRelay});ke(),ge=J.id,ue=!0,ve="binding",Ue=!1;const Pe=!!F.floors.find(Ce=>Ce.id===S)?.plan;Qe=y==="device_marking"&&Pe,!Pe&&y==="device_marking"&&(ne=!0),lt(Qe?`已新增「${p}」（待入网 ｜ 未标记），请点击平面图落点。`:`已新增「${p}」（待入网 ｜ 未标记，${H.hint}）。`),await Oe(),ft(j.find(Ce=>Ce.id===J.id)),k()}catch(J){_e=dt(J),k()}}),e.querySelectorAll("[data-pick-dev]").forEach(s=>{s.addEventListener("click",i=>{if(i.stopPropagation(),x)return;ge=s.dataset.pickDev??null,ue=!0,ve="binding",Ue=!1;const p=j.find(g=>g.id===ge);ft(p),k()})}),e.querySelectorAll("[data-open-dev-drawer]").forEach(s=>{s.addEventListener("click",i=>{if(i.target?.closest("button"))return;ge=s.dataset.openDevDrawer??null,ue=!0,ve="binding",Ue=!1;const p=j.find(g=>g.id===ge);ft(p),k()})}),e.querySelectorAll("[data-open-dev-params]").forEach(s=>{s.addEventListener("click",i=>{i.stopPropagation(),Mn="more",ge=s.dataset.openDevParams??null,ue=!0,ve="params",Ue=!1;const p=j.find(g=>g.id===ge);ft(p),k()})}),e.querySelectorAll("[data-quick-verify-dev]").forEach(s=>{s.addEventListener("click",async i=>{i.stopPropagation();const p=j.find(g=>g.id===s.dataset.quickVerifyDev);if(!(!p||!p.hardwareBinding))try{await t.updateDeviceHardwareBinding({deviceId:p.id,gatewayId:p.hardwareBinding.gatewayId,protocol:p.hardwareBinding.protocol,networkAddress:p.hardwareBinding.networkAddress,portOrChannel:p.hardwareBinding.portOrChannel,modbusUnitId:p.hardwareBinding.modbusUnitId,physicalInstalled:!0,expectedVersion:p.version}),Be=`已完成「${p.name}」现场物理安装一键复核。`,await Oe(),ge===p.id&&ft(j.find(g=>g.id===p.id)),k()}catch(g){Ge(g),k()}})}),e.querySelectorAll("[data-toggle-edit-dev-meta]").forEach(s=>{s.addEventListener("click",()=>{Ue=!Ue,k()})}),e.querySelector("[data-save-dev-meta]")?.addEventListener("submit",async s=>{if(s.preventDefault(),!t.updateDeploymentDevice)return;const i=s.currentTarget,p=i.dataset.saveDevMeta,g=new FormData(i),D=String(g.get("editDevName")??"").trim(),H=String(g.get("editDevZone")??"")||null;if(D)try{await t.updateDeploymentDevice(p,{name:D,logicalZoneId:H}),Ue=!1,Be=`已更新设备基础信息「${D}」。`,await Oe(),k()}catch(J){Ge(J),k()}}),e.querySelector("[data-del-dev]")?.addEventListener("click",s=>{const i=s.currentTarget.dataset.delDev,p=j.find(g=>g.id===i);!i||!p||(ke(),gt={title:`删除设备「${p.name}」`,body:"将同步移除该设备的平面坐标、硬件绑定、关联灯点及分组成员引用，此操作不可撤销。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_device",deviceId:i}},k())}),e.querySelector("[data-open-plan-swap-review]")?.addEventListener("click",s=>{const i=s.currentTarget.dataset.openPlanSwapReview??S;ke(),Ka=i,k()}),e.querySelector("[data-clear-plan-alert]")?.addEventListener("click",async s=>{const i=s.currentTarget.dataset.clearPlanAlert;if(!(!i||!t.clearPlanChangeAlert))try{const p=w[i];if(!p||i!==S)return;await t.clearPlanChangeAlert(i,{expectedPlanVersion:p.currentVersion,devices:j.filter(g=>g.floorId===i&&g.planPoint).map(g=>({deviceId:g.id,version:g.version})),lightMarkers:xe.filter(g=>g.floorId===i).map(({id:g,x:D,y:H})=>({id:g,x:D,y:H}))}),await Oe(),delete w[i],ke(),lt("已确认换图后的设备点位无误，请前往「交付验收」重新执行全层自检后方可冻结新版本。"),k()}catch(p){Ge(p),k()}}),e.querySelectorAll("[data-drawer-tab]").forEach(s=>{s.addEventListener("click",()=>{ve=s.dataset.drawerTab??"binding",k()})}),e.querySelector("[data-close-sel]")?.addEventListener("click",co),e.querySelectorAll("[data-toggle-place]").forEach(s=>{s.addEventListener("click",()=>{y!=="device_marking"?(y="device_marking",Qe=!0):Qe=!Qe,k()})}),e.querySelectorAll("[data-binding-field]").forEach(s=>{const i=()=>{const p=j.find(D=>D.id===ge);if(!p||((!we||we.deviceId!==p.id)&&ft(p),!we))return;const g=s.dataset.bindingField;if(g==="protocol"?we.protocol=s.value:g==="gatewayId"?we.gatewayId=s.value:g==="networkAddress"?we.networkAddress=s.value:g==="portOrChannel"?we.portOrChannel=s.value:g==="modbusUnitId"&&(we.modbusUnitId=s.value),g==="protocol"){const D=e.querySelector("[data-modbus-unit]");D&&(D.hidden=!s.value.startsWith("modbus_"))}he.set(p.id,{draft:{...we},version:he.get(p.id)?.version??p.version})};s.addEventListener("input",i),s.addEventListener("change",i)}),e.querySelector("[data-toggle-phys]")?.addEventListener("click",()=>{const s=j.find(i=>i.id===ge);s&&((!we||we.deviceId!==s.id)&&ft(s),we&&(we.physicalInstalled=!we.physicalInstalled,he.set(s.id,{draft:{...we},version:he.get(s.id)?.version??s.version})),k())}),e.querySelectorAll("[data-ping-dev]").forEach(s=>{s.addEventListener("click",i=>{i.stopPropagation();const p=j.find(g=>g.id===s.dataset.pingDev);p&&sa("identify",p.id,[p.id],p.floorId)})}),e.querySelector("[data-add-light-marker]")?.addEventListener("click",async s=>{if(!t.addLightMarker)return;const i=s.currentTarget.dataset.addLightMarker,p=xe.filter(g=>g.deviceId===i).length+1;try{await t.addLightMarker({deviceId:i,floorId:S,channel:`回路 ${p}`,label:`照明点位 ${p}`,x:Math.min(.86,.35+p*.1),y:.42}),pe="light_marker",lt(`已新增「回路 ${p}」可视化灯点。`),await Oe(),k()}catch(g){Ge(g),k()}}),e.querySelectorAll("[data-del-light-marker]").forEach(s=>{s.addEventListener("click",async()=>{if(!t.deleteLightMarker)return;const i=s.dataset.delLightMarker;if(i)try{await t.deleteLightMarker(i),await Oe(),k()}catch(p){Ge(p),k()}})}),e.querySelectorAll("[data-toggle-mesh-role]").forEach(s=>{s.addEventListener("click",async()=>{if(!t.updateMeshRole)return;const i=s.dataset.meshDev,p=s.dataset.toggleMeshRole,g=re[i]??{proxy:!1,relay:!1,meshUuid:Ro(S)};try{await t.updateMeshRole(i,S,{[p]:!g[p]}),vt?.floorId===S&&(vt=null),lt(`已更新节点 ${p.toUpperCase()} 状态，请前往「设备网络」重新同步边缘。`),await Oe(),k()}catch(D){Ge(D),k()}})}),e.querySelector('[data-role="deploy-plan"]')?.addEventListener("click",async s=>{if(x)return;const i=j.find(H=>H.id===ge),p=s.currentTarget.getBoundingClientRect(),g=Math.max(.02,Math.min(.98,(s.clientX-p.left)/p.width)),D=Math.max(.02,Math.min(.98,(s.clientY-p.top)/p.height));if(Qe&&i){try{const H=F.floors.find(J=>J.id===S)?.plan?.planVersion??1;await t.updateDevicePlanPoint({deviceId:i.id,floorId:S,planVersion:H,x:g,y:D,expectedVersion:i.version}),Qe=!1,lt(`已更新「${i.name}」图上坐标（硬件绑定与物理复核保持不变）。`),await Oe(),k()}catch(H){Ge(H),k()}return}if(pe==="light_marker"&&i?.category==="lighting"&&o.scope.canEditDeployment&&t.addLightMarker){const H=xe.filter(J=>J.deviceId===i.id).length+1;try{await t.addLightMarker({deviceId:i.id,floorId:S,channel:`回路 ${H}`,label:`灯点 ${H}`,x:Number(g.toFixed(4)),y:Number(D.toFixed(4))}),lt(`已为「${i.name}」布置「回路 ${H}」可视化灯点。`),await Oe(),k()}catch(J){Ge(J),k()}}}),e.querySelector("[data-discard-binding]")?.addEventListener("click",async()=>{const s=ge;s&&(he.delete(s),await Oe(),ft(j.find(i=>i.id===s)),k(),e.querySelector('[data-binding-field="networkAddress"]')?.focus())}),e.querySelector('[data-role="binding-form"]')?.addEventListener("submit",async s=>{s.preventDefault();const i=j.find(J=>J.id===ge);if(!i)return;const p=new FormData(s.currentTarget),g=String(p.get("gatewayId")??"").trim(),D=String(p.get("networkAddress")??"").trim(),H=String(p.get("portOrChannel")??"").trim();if(i.category!=="gateway"&&!g){rt="请先为本层登记并选择所属上游网关，再保存硬件绑定。",k();return}if(!D){rt="请填写设备网络地址或通信主题后再保存硬件绑定。",k();return}try{await t.updateDeviceHardwareBinding({deviceId:i.id,gatewayId:i.category==="gateway"?i.id:g,protocol:String(p.get("protocol")),networkAddress:D,portOrChannel:H,modbusUnitId:String(p.get("protocol")).startsWith("modbus_")&&p.get("modbusUnitId")?Number(p.get("modbusUnitId")):void 0,physicalInstalled:we?.deviceId===i.id?we.physicalInstalled:i.physicalInstalled,expectedVersion:he.get(i.id)?.version??i.version}),he.delete(i.id),rt="",vt?.floorId===S&&(vt=null),lt(`已保存「${i.name}」硬件绑定与物理复核状态。`),await Oe(),ge===i.id&&ft(j.find(J=>J.id===i.id)),k()}catch(J){Ge(J),k()}}),e.querySelector("[data-save-dev-params]")?.addEventListener("submit",async s=>{if(s.preventDefault(),!t.saveDeviceParams)return;const i=s.currentTarget,p=i.dataset.saveDevParams,g=i.dataset.devCat??"sensor",D=new FormData(i),H=Me.get(p)??{offDelayMin:15,restoreMin:30,luxOn:280,luxOff:450,coolMinC:22,heatMaxC:26,unoccupiedDelayMin:20,minCycleMin:5,heartbeatSec:30,offlineHoldMin:120,cacheFlushSec:60,pollSec:15,ctRatio:1,demandWindowMin:15},J={...H};g==="hvac"?(J.coolMinC=Number(D.get("coolMinC")??H.coolMinC??22),J.heatMaxC=Number(D.get("heatMaxC")??H.heatMaxC??26),J.unoccupiedDelayMin=Number(D.get("unoccupiedDelayMin")??H.unoccupiedDelayMin??20),J.minCycleMin=Number(D.get("minCycleMin")??H.minCycleMin??5)):g==="gateway"?(J.heartbeatSec=Number(D.get("heartbeatSec")??H.heartbeatSec??30),J.offlineHoldMin=Number(D.get("offlineHoldMin")??H.offlineHoldMin??120),J.cacheFlushSec=Number(D.get("cacheFlushSec")??H.cacheFlushSec??60)):g==="meter"?(J.pollSec=Number(D.get("pollSec")??H.pollSec??15),J.ctRatio=Number(D.get("ctRatio")??H.ctRatio??1),J.demandWindowMin=Number(D.get("demandWindowMin")??H.demandWindowMin??15)):(J.offDelayMin=Number(D.get("offDelayMin")??H.offDelayMin),J.restoreMin=Number(D.get("restoreMin")??H.restoreMin),J.luxOn=Number(D.get("luxOn")??H.luxOn),J.luxOff=Number(D.get("luxOff")??H.luxOff));try{await t.saveDeviceParams(p,S,J),vt?.floorId===S&&(vt=null),lt("已保存设备自治参数；原自检凭证已自动失效，请前往「设备网络」重新同步并复检后方可冻结。"),await Oe(),k()}catch(Pe){Ge(Pe),k()}}),e.querySelector("[data-ftt-test]")?.addEventListener("click",()=>{const s=j.find(i=>i.id===ge);s&&ao(s)}),e.querySelectorAll("[data-ftt-dev]").forEach(s=>{s.addEventListener("click",i=>{i.stopPropagation();const p=j.find(g=>g.id===s.dataset.fttDev);p&&ao(p)})}),e.querySelectorAll("[data-batch-ftt]").forEach(s=>{s.addEventListener("click",()=>void no(S))}),e.querySelectorAll("[data-floor-ftt]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.floorFtt;i&&no(i)})}),e.querySelector("[data-dismiss-ftt]")?.addEventListener("click",()=>{vt=null,k()}),e.querySelectorAll("[data-export-inv]").forEach(s=>{s.addEventListener("click",()=>as())}),e.querySelector("[data-group-select-ls]")?.addEventListener("click",()=>{if(!st)return;const s=j.filter(p=>Rt(p)&&(p.category==="lighting"||p.category==="sensor")).map(p=>p.id),i=new Set([...st.draftMemberIds,...s]);st.draftMemberIds=Array.from(i),_e="",k()}),e.querySelector("[data-save-group]")?.addEventListener("submit",async s=>{if(s.preventDefault(),!t.upsertDeviceGroup)return;const i=s.currentTarget,p=i.dataset.saveGroup||void 0,g=new FormData(i),D=String(g.get("gName")??"").trim(),H=g.get("gTrack")??"mesh_auto",J=String(g.get("gType")??"灯光联动组"),Pe=Array.from(new Set(g.getAll("gMemberIds").map(Re=>String(Re)).filter(Boolean)));if(!D)return;const Ce=Pe.map(Re=>j.find(We=>We.id===Re)).filter(Re=>!!(Re&&Re.category!=="gateway"));if(H==="mesh_auto"&&J.includes("灯")&&!Ce.some(Re=>Re.category==="lighting")){_e="端侧灯光联动组至少需勾选 1 台照明执行设备（驱动器 / 开关面板），不可创建仅含网关或传感器的空壳组；可点击上方「一键勾选本层照明与传感」。",k();return}if(Ce.length===0){_e="请至少选择 1 台受控末端或传感器设备，不可创建空壳分组。",k();return}try{await t.upsertDeviceGroup({id:p,track:H,groupType:J,name:D,floorId:S,includesAdapter:H==="mesh_auto",deviceIds:Pe}),ke(),lt(`${p?"已更新":"已新建"}${H==="mesh_auto"?"端侧蓝牙 Mesh 自治组":"云端业务分组"}「${D}」（${Pe.length} 台成员）。`),await Oe(),k()}catch(Re){_e=dt(Re),k()}}),e.querySelectorAll("[data-del-group]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.delGroup,p=je.find(g=>g.id===i);!i||!p||(ke(),gt={title:`删除设备分组「${p.name}」`,body:"删除分组不会移除成员设备，但会解除该群组的批量联动配置。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_group",groupId:i}},k())})}),e.querySelectorAll("[data-test-group]").forEach(s=>{s.addEventListener("click",()=>{const i=je.find(g=>g.id===s.dataset.testGroup);if(!i)return;const p=j.filter(g=>i.deviceIds.includes(g.id)&&g.category!=="gateway");p.length&&sa("group_test",i.id,p.map(g=>g.id),S)})}),e.querySelector("[data-run-mesh-check]")?.addEventListener("click",()=>ts()),e.querySelector("[data-clear-mesh-findings]")?.addEventListener("click",()=>{fn=[],k()}),e.querySelector("[data-sync-edge]")?.addEventListener("click",async()=>{if(!t.syncEdgeGateway||!S){Ge("当前未选中可同步的楼层或后端同步接口未就绪。"),k();return}const s=Z.version,i=Z.dirty;try{const p=await t.syncEdgeGateway(S);Z=p,ae[S]=p,!i&&p.version===s?lt(`本层已是最新边缘基线 v${p.version}（无新增配置变更），已重新校验网关连通。`):(delete C[S],vt?.floorId===S&&(vt=null),lt(`已将本层配置下发至边缘网关（基线 v${p.version}）；请前往「交付验收」执行新版本全层自检后方可冻结。`)),k()}catch(p){Ge(p,{label:"前往设备标记绑定网关 →",nav:"device_marking"}),k()}}),e.querySelectorAll("[data-topo-mode]").forEach(s=>{s.addEventListener("click",()=>{Kn=s.dataset.topoMode??"mesh",k()})}),e.querySelectorAll("[data-inventory-view]").forEach(s=>{s.onclick=()=>{gn=s.dataset.inventoryView==="topology"?"topology":"list",k(),e.querySelector(`[data-inventory-view="${gn}"]`)?.focus()}});const Fe=e.querySelector("[data-group-search]");Fe?.addEventListener("input",()=>{Gn=Fe.value,k(),e.querySelector("[data-group-search]")?.focus()}),e.querySelectorAll("[data-select-group]").forEach(s=>{s.onclick=()=>{vn=s.dataset.selectGroup??null,k(),e.querySelector(`[data-select-group="${CSS.escape(vn??"")}"]`)?.focus()}}),e.querySelectorAll("[data-view-binding]").forEach(s=>{s.onclick=()=>{Mn="binding",ge=s.dataset.viewBinding??null,ue=!0,ve="binding",ft(j.find(i=>i.id===ge)),k()}});async function ht(s,i){const p=[...ie.values()].flat().find(H=>H.id===s);if(!p||!o.scope.allowedFloorIds.includes(p.floorId))return;const g=I,D=y;y=i,It(p.floorId),await Oe(),!(S!==p.floorId||!j.some(H=>H.id===s))&&(ge=s,ue=!0,ve="binding",at={nav:D,label:Fa[D].title,scope:g,deviceId:s},ft(p),k(),e.querySelector('[data-drawer-tab="binding"]')?.focus({preventScroll:!0}))}e.querySelectorAll("[data-open-scoped-device]").forEach(s=>{s.onclick=()=>{ht(s.dataset.openScopedDevice,"device_list")}}),e.querySelectorAll("[data-topo-jump]").forEach(s=>{s.addEventListener("click",()=>{if(I.level!=="floor"){ht(s.dataset.topoJump,"device_marking");return}ge=s.dataset.topoJump??null,ue=!0,ve="binding",Ue=!1,at={nav:y,label:Fa[y].title},y="device_marking";const i=j.find(p=>p.id===ge);ft(i),k()})}),e.querySelector("[data-inspect-connection]")?.addEventListener("click",s=>{Ft=s.currentTarget.dataset.inspectConnection??null,hn="all",$a="",k(),Ft&&e.querySelector(`[data-select-topo-conn="${CSS.escape(Ft)}"],[data-expand-conn="${CSS.escape(Ft)}"]`)?.focus()}),e.querySelector("[data-toggle-conn-more]")?.addEventListener("click",s=>{s.stopPropagation(),$t=!$t,yt=null,k()}),e.querySelectorAll("[data-toggle-conn-row-menu]").forEach(s=>{s.addEventListener("click",i=>{i.stopPropagation();const p=s.dataset.toggleConnRowMenu??null;yt=yt===p?null:p,$t=!1,k()})}),e.querySelectorAll("[data-select-topo-conn]").forEach(s=>{s.addEventListener("click",()=>{Ft=s.dataset.selectTopoConn??null,k()})}),e.querySelectorAll("[data-conn-jump-dev]").forEach(s=>{s.addEventListener("click",async()=>{const i=s.dataset.connJumpDev??null,p=s.dataset.connJumpFloor??"",g=I;p&&It(p),ge=i,ue=!0,ve="binding",at={nav:"connections",label:"系统接入",scope:g},y="device_list",await Oe(),ft(j.find(D=>D.id===i)),k()})}),e.querySelector("[data-req-restart-edge]")?.addEventListener("click",()=>{$t=!1,ke(),gt={title:"确认重启边缘服务",body:"重启将导致当前项目边缘网关通信短暂中断约 5 秒，正在进行的实时采集将自动重连。确认执行重启吗？",confirmLabel:"确认重启",danger:!0,action:{kind:"restart_edge",projectId:E}},k()}),e.querySelectorAll("[data-conn-view]").forEach(s=>{s.addEventListener("click",()=>{Yn=s.dataset.connView??"list",k()})}),e.querySelector("[data-conn-search]")?.addEventListener("input",s=>{$a=s.currentTarget.value,k();const i=e.querySelector("[data-conn-search]");i&&(i.focus(),i.setSelectionRange($a.length,$a.length))}),e.querySelector("[data-conn-status-filter]")?.addEventListener("change",s=>{hn=s.currentTarget.value??"all",k()}),e.querySelector("[data-conn-project]")?.addEventListener("change",s=>{const i=s.currentTarget.value,p=e.querySelector("[data-save-conn]"),g=new FormData(p);aa={projectId:i,buildingId:"",floorId:"",name:String(g.get("cName")??""),protocol:String(g.get("cProto")??"bacnet_ip"),endpoint:String(g.get("cEndpoint")??"")},k(),e.querySelector("[data-conn-project]")?.focus()}),e.querySelector("[data-conn-bld-select]")?.addEventListener("change",s=>{const i=s.currentTarget.value,p=e.querySelector('[data-save-conn] select[name="cFloor"]');if(!p)return;if(!i){p.disabled=!0,p.innerHTML='<option value="">全项目不限楼层</option>';return}p.disabled=!1;const g=kt(i);p.innerHTML=`<option value="">整栋 / 不限楼层</option>${g.map(D=>`<option value="${a(D.id)}">${a(D.name)}</option>`).join("")}`}),e.querySelector("[data-save-conn]")?.addEventListener("submit",async s=>{if(s.preventDefault(),!t.upsertConnection)return;const i=s.currentTarget,p=i.dataset.saveConn||void 0,g=new FormData(i),D=String(g.get("cName")??"").trim(),H=String(g.get("cProto")??"bacnet_ip"),J=String(g.get("cEndpoint")??"").trim(),Pe=String(g.get("cBuilding")??"").trim(),Ce=String(g.get("cFloor")??"").trim(),Re=Q.find(We=>We.id===p)?.projectId??String(g.get("cProject")??aa?.projectId??"");if(aa={projectId:Re,name:D,buildingId:Pe,floorId:Ce,protocol:H,endpoint:J},!D||!J||!F.projects.some(We=>We.id===Re)||Pe&&!F.buildings.some(We=>We.id===Pe&&We.projectId===Re)||Ce&&!F.floors.some(We=>We.id===Ce&&We.buildingId===Pe)){_e="请选择有效的项目和服务范围。",k();return}try{const We=await t.upsertConnection({id:p,projectId:Re,buildingId:Pe,floorId:Ce,name:D,protocol:H,endpoint:J});ke(),rt="",Be=p?`已更新接入通道「${D}」（${J}）。`:`已接入「${D}」（${J}），当前关联 ${We.collectedPoints} 原始采集点。`,await Ma(),k()}catch(We){_e=dt(We),k(),e.querySelector('[data-save-conn] input[name="cEndpoint"]')?.focus()}}),e.querySelectorAll("[data-del-conn]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.delConn,p=Q.find(g=>g.id===i);!i||!p||(ke(),yt=null,gt={title:`删除接入通道「${p.name}」`,body:`删除后将停止对端点 ${p.endpoint} 的数据采集与控制下发，此操作不可撤销。确认删除吗？`,confirmLabel:"确认删除",danger:!0,action:{kind:"delete_connection",connectionId:i}},k())})}),e.querySelectorAll("[data-expand-conn]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.expandConn??null;Ft=Ft===i?null:i,k()})}),e.querySelectorAll("[data-ping-conn]").forEach(s=>{s.addEventListener("click",()=>{const i=Q.find(p=>p.id===s.dataset.pingConn);i&&sa("connection_probe",i.id,[],i.floorId||void 0)})}),e.querySelectorAll("[data-copy-endpoint]").forEach(s=>{s.addEventListener("click",async()=>{const i=s.dataset.endpointVal??"",p=s.dataset.copyEndpoint??null;yt=null;try{await navigator.clipboard.writeText(i),yn=p,Be=`已复制接入端点：${i}`,k(),window.setTimeout(()=>{yn=null,k()},1600)}catch{}})}),e.querySelectorAll("[data-acc-filter]").forEach(s=>{s.addEventListener("click",()=>{Xn=s.dataset.accFilter??"all",k()})}),e.querySelectorAll("[data-toggle-defer-floor]").forEach(s=>{s.addEventListener("click",async()=>{const i=s.dataset.toggleDeferFloor,p=s.dataset.deferNext==="1";if(!(!i||!t.toggleFloorDeferred))try{const g=await t.toggleFloorDeferred(i,p);B=new Set(g);const D=F.floors.find(H=>H.id===i)?.name??i;Be=p?`已将「${D}」标为本期不纳入（预留），不再计入缺项与同步分母。`:`已将「${D}」恢复纳入本期交付范围。`,k()}catch(g){Ge(g),k()}})}),e.querySelectorAll("[data-open-snapshot]").forEach(s=>{s.addEventListener("click",async()=>{const i=s.dataset.openSnapshot,p=fe.find(D=>D.id===i);if(!i||!p)return;ke();const g=t.getDeliverySnapshotMeta?await t.getDeliverySnapshotMeta(i).catch(()=>null):null;if(g)bt={batch:p,meta:g};else{const D=F.floors.find(H=>H.id===p.floorId)?.name??p.floorId;bt={batch:p,meta:{batchId:p.id,floorId:p.floorId,floorName:D,snapshotSource:"legacy_missing",planVersion:0,edgeSyncVersion:0,configSignature:"",fttPassedAt:null,devices:[]}}}k()})}),e.querySelector("[data-sign-off-delivery]")?.addEventListener("submit",async s=>{if(s.preventDefault(),!t.signOffDeliveryBatch||!o.scope.canReceiveDelivery)return;const i=s.currentTarget,p=i.dataset.signOffDelivery,g=new FormData(i),D=String(g.get("signRecipient")??"").trim(),H=String(g.get("signNote")??"").trim();if(!D){_e="请填写接收方签收人姓名与部门后再确认签收。",k();return}try{const J=bt?.meta;if(!J||J.batchId!==p||!J.configSignature||!bt||!ua(jt(),bt.batch,J).canSignOff)throw new Error("签收证据或授权已变化，请重新核对当前基线");const Pe=await t.signOffDeliveryBatch(p,D,H,J.configSignature);await Et();const Ce=t.getDeliverySnapshotMeta?await t.getDeliverySnapshotMeta(p).catch(()=>null):null;Ce&&(bt={batch:Pe,meta:Ce}),_e="",lt(`交付基线 ${Pe.versionTag} 已由「${D}」正式签收交付（状态：已交付）。`),k()}catch(J){_e=dt(J),k()}}),e.querySelector("[data-open-reject-form]")?.addEventListener("click",()=>{na=!na,_e="",k(),na&&e.querySelector("[data-reject-reason-input]")?.focus()}),e.querySelector("[data-cancel-reject-form]")?.addEventListener("click",()=>{na=!1,ja="",_e="",k()}),e.querySelector("[data-reject-reason-input]")?.addEventListener("input",s=>{ja=s.currentTarget.value}),e.querySelector("[data-confirm-reject-delivery]")?.addEventListener("submit",async s=>{if(s.preventDefault(),!t.rejectDeliveryBatch)return;const i=s.currentTarget,p=i.dataset.confirmRejectDelivery,g=String(new FormData(i).get("rejectReason")??"").trim();if(ja=g,!g){_e="请填写具体退回整改原因后再确认退回。",k(),e.querySelector("[data-reject-reason-input]")?.focus();return}try{const D=await t.rejectDeliveryBatch(p,g);await Et(),ke(),lt(`基线 ${D.versionTag} 已退回整改（原因：${g}）。`),k()}catch(D){_e=dt(D),k()}}),e.querySelector("[data-export-snapshot]")?.addEventListener("click",()=>{bt&&os(bt.batch,bt.meta)}),e.querySelectorAll("[data-progress-view]").forEach(s=>s.onclick=()=>{$n=s.dataset.progressView==="history"?"history":"checks",k(),e.querySelector(`[data-progress-view="${$n}"]`)?.focus({preventScroll:!0})}),e.querySelectorAll("[data-matrix-nav]").forEach(s=>{s.addEventListener("click",async()=>{const i=s.dataset.matrixFloor,p=s.dataset.matrixNav??"device_marking",g=s.dataset.matrixOffline==="1",D=I;y=p,i&&It(i),at={nav:"acceptance",label:"配置进度",scope:D,deviceId:s.dataset.matrixDevice,floorId:i},ge=s.dataset.matrixDevice||null,ue=!!ge,ge&&(ve="binding"),p==="project_config"&&(L=i?"floor":"overview"),p==="device_list"&&g&&(Ta="offline"),await Oe(),k()})}),e.querySelector("[data-submit-stage-snapshot]")?.addEventListener("click",async s=>{if(!t.saveDeliveryStageSnapshot)return;const i=s.currentTarget.dataset.submitStageSnapshot||Ga;if(!i)return;const p=e.querySelector("[data-confirm-freeze]"),g=p?String(new FormData(p).get("freezeNote")??"").trim():"";try{const D=await t.saveDeliveryStageSnapshot(i,g||"阶段性施工留档");ke(),rt="",Be=`已保存阶段留档 ${D.versionTag}（已核验 ${D.verifiedCount}/${D.deviceCount} 台，状态：阶段留档）。`,await Et(),await Oe(),k()}catch(D){_e=dt(D),k()}}),e.querySelector("[data-confirm-freeze]")?.addEventListener("submit",async s=>{s.preventDefault();const i=s.currentTarget,p=i.dataset.confirmFreeze||Ga||S;if(!p)return;const g=new FormData(i),D=String(g.get("freezeNote")??"").trim();try{const H=G[p];if(!H||!ma(jt(),p).readyForFormalFreeze)throw new Error("当前范围或门控已变化，请重新核对");const J=await t.freezeDeliveryBatch(p,D||"全层自检通过，正式交付冻结",H);ke(),lt(`已生成正式交付冻结基线 ${J.versionTag}（核验 ${J.verifiedCount}/${J.deviceCount}），可在下方记录中执行「去签收」。`),await Et(),await Oe(),k()}catch(H){_e=dt(H),k()}})}await Xe(),A&&(rt="该楼层不存在或当前账户无法访问。请从项目配置选择可访问的楼宇。",k())}function hl(e){const t=e.match(/\b((?:FCU|VAV|AHU|PAU|GW|AP|SW|DM)-\d+)\b/i);if(t?.[1])return t[1].toUpperCase();const n=e.replace(/^[A-Z]?\d+F\s*|[A-Z]?RF\s*|[A-Z]?B\d+\s*/i,"").trim()||e.trim();return n.length>8?`${n.slice(0,7)}…`:n}function Io(e){const t=hl(e.name);if(e.connectivity==="offline")return`${t} 离线`;if(e.category==="lighting"){const n=Number(e.telemetry.dimming?.value??0);return n>0?`${t} ${n}%`:`${t} 关`}return e.category==="hvac"?`${t} ${e.telemetry.setpoint?.value??24}°C`:e.category==="sensor"&&e.telemetry.temp?.value!==void 0?`${t} ${e.telemetry.temp.value}°C`:t}const Eo={gateway:"网关",lighting:"照明",hvac:"暖通空调",sensor:"环境传感",meter:"计量表"},yl={queued:{text:"已排队",badge:"pacom-badge--neutral"},dispatched:{text:"已下发网关",badge:"pacom-badge--accent"},verified_success:{text:"回读已确认",badge:"pacom-badge--online"},timeout:{text:"回读超时",badge:"pacom-badge--critical"},rejected:{text:"设备拒绝",badge:"pacom-badge--warning"},failed:{text:"执行失败",badge:"pacom-badge--critical"}},$l=X("chevron-down",12);function se(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function jo(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面"))return 999;const n=t.match(/(-?\d+)/);if(!n)return 0;const o=Number(n[1]);return t.startsWith("B")?-Math.abs(o):o}async function wl(e,t,n){const o=await t.getSpatialTree();t.mode;const l=n.scope.canControlDevices,u=n.scope.canManageAlarms,d=n.scope.allowedZoneIds?.length?n.scope.allowedZoneIds:null,v=_=>n.scope.allowedFloorIds.includes(_)||n.scope.canEditDeployment,r=o.floors.filter(_=>v(_.id)),m=d||o.projects.length<=1&&o.buildings.length<=1&&r.length<=1?"floors-only":o.projects.length>1?"multi-project":o.buildings.length>1?"single-project-multi-building":"single-building",f=m==="multi-project",b=m==="multi-project"||m==="single-project-multi-building",$=m!=="floors-only",y=m==="floors-only"&&r.length<=1;let L=ba(),I="devices",h=!1,c=!1,U="",W="",F="all",j="all";const ie=new URLSearchParams(window.location.hash.split("?")[1]??""),ce=r.find(_=>_.id===ie.get("floor")),xe=o.buildings.find(_=>_.id===ce?.buildingId);ce&&xe&&(L={level:"floor",projectId:xe.projectId,buildingId:xe.id,floorId:ce.id});const re=ie.get("device"),le=ie.get("zone");let Z=re,ae=!!re,Me="control",je="",z=!1,Q="today",fe="devices";const P=new Set,G=new Set;let w=[],C=[],B=[],V=null,$e=null,x=1,Y=0,N=0,Ie=null;function Ve(){return o.zones.filter(_=>!(L.level==="floor"&&_.floorId!==L.floorId||d&&!d.includes(_.id)))}function O(_){return[...o.floors.filter(ee=>ee.buildingId!==_?!1:m==="floors-only"?n.scope.allowedFloorIds.includes(ee.id):!0)].sort((ee,T)=>jo(T.name)-jo(ee.name))}async function be(_,pe=!1){if(o.projects.length===0){L={level:"all-projects"},Ba(L),w=[],C=[],B=[],He();return}let ee=_;ee.level==="all-projects"&&!f&&(ee={level:"project",projectId:o.projects[0]?.id??Te.projectId}),ee.level==="project"&&!b&&(ee={level:"building",projectId:ee.projectId,buildingId:o.buildings[0]?.id??Te.buildingId}),ee.level==="building"&&!$&&(ee={level:"floor",projectId:ee.projectId,buildingId:ee.buildingId,floorId:r[0]?.id??Te.floorId}),L=ee,Ba(ee),$e=null,j=pe&&le?le:"all",z=!1,c=!1,h=!1,G.clear(),x=1,Y=0,N=0,Ie&&(Ie(),Ie=null);const T=L.level==="floor"?L.floorId:Te.floorId;if(L.level==="floor")try{const[R,ne,ue]=await Promise.all([t.getFloorDevices(L.floorId),t.listAlarms(L.floorId),t.listWorkOrders(L.floorId)]);w=R,C=ne,B=ue,w.some(ve=>ve.id===Z)?pe&&re&&(ae=!0):(Z=w[1]?.id??w[0]?.id??null,ae=!1),Ie=t.subscribeFloorEvents(L.floorId,async ve=>{ve.type==="control.receipt.updated"&&V?.batchId===ve.batchId&&(V=await t.getControlBatch(ve.batchId)),(ve.type==="telemetry.updated"||ve.type==="device.connectivity")&&L.level==="floor"&&(w=await t.getFloorDevices(L.floorId)),ve.type==="alarm.changed"&&L.level==="floor"&&(C=await t.listAlarms(L.floorId)),K()})}catch(R){w=[],C=[],B=[],Z=null,ae=!1,$e=R instanceof Error?R.message:String(R)}else{ae=!1;const[R,ne,ue]=await Promise.all([t.getFloorDevices(T).catch(()=>[]),t.listAlarms(T).catch(()=>[]),t.listWorkOrders(T).catch(()=>[])]);w=R,C=ne,B=ue}He()}function Se(_){return _?o.zones.find(pe=>pe.id===_)?.name??_:"未分配逻辑区"}function A(){const _=W.trim().toLowerCase();return w.filter(pe=>j!=="all"&&pe.logicalZoneId!==j||F!=="all"&&pe.category!==F?!1:_?pe.name.toLowerCase().includes(_)||pe.id.toLowerCase().includes(_)||Se(pe.logicalZoneId).toLowerCase().includes(_):!0)}async function E(_,pe,ee){!_.length||L.level!=="floor"||!l||(_.forEach(T=>P.add(T)),V=await t.dispatchControlBatch({floorId:L.floorId,idempotencyKey:`idem-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,targets:_.map(T=>({deviceId:T,command:pe,targetValue:ee}))}),K())}function K(){const _=document.activeElement,pe=_?.dataset?.role,ee=_&&"selectionStart"in _?_.selectionStart:null,T=_&&"selectionEnd"in _?_.selectionEnd:null,R=e.querySelector(".pacom-list")?.scrollTop??0;He();const ne=e.querySelector(".pacom-list");if(ne&&(ne.scrollTop=R),pe==="search"||pe==="space-search"){const ue=e.querySelector(`[data-role="${pe}"]`);ue&&(ue.focus(),ee!==null&&T!==null&&ue.setSelectionRange(ee,T))}}function S(){const _=e.querySelector('[data-role="canvas-viewport"]');_&&(_.style.transform=`translate(${Y}px, ${N}px) scale(${x})`);const pe=e.querySelector('[data-role="zoom-label"]');pe&&(pe.textContent=`${Math.round(x*100)}%`)}function oe(_){if(_==="all")return{level:"all-projects"};const pe=_.split(":");return pe[0]==="project"&&pe[1]?{level:"project",projectId:pe[1]}:pe[0]==="building"&&pe[1]&&pe[2]?{level:"building",projectId:pe[1],buildingId:pe[2]}:pe[0]==="floor"&&pe[1]&&pe[2]&&pe[3]?{level:"floor",projectId:pe[1],buildingId:pe[2],floorId:pe[3]}:{level:"all-projects"}}function De(_){const pe=L;if(pe.level==="all-projects"){const ee=W.trim().toLowerCase(),T=o.projects.filter(R=>!ee||R.name.toLowerCase().includes(ee));return`
        <div class="pacom-hud-sheet-head">
          <strong style="font-size:13px; font-weight:500;">授权园区（${T.length}）</strong>
          <button type="button" class="pacom-drawer-close" data-close-hud="1" aria-label="收起列表">${X("x",14)}</button>
        </div>
        <div class="pacom-list" style="gap:6px; padding:8px;">
          ${T.map(R=>{const ne=o.buildings.filter(ue=>ue.projectId===R.id).length;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left;" data-nav-scope="project:${se(R.id)}">
                  <div>
                    <div class="pacom-row-title">${se(R.name)}</div>
                    <div class="pacom-row-sub">${se(R.city??"")} ｜ ${ne} 栋楼宇</div>
                  </div>
                  <span class="pacom-badge pacom-badge--accent">进入 →</span>
                </button>`}).join("")}
        </div>
      `}if(pe.level==="project"){const ee=W.trim().toLowerCase(),T=o.buildings.filter(ue=>ue.projectId===pe.projectId&&(!ee||ue.name.toLowerCase().includes(ee))),R=w.filter(ue=>ue.connectivity==="online").length,ne=w.length?Math.round(R/w.length*100):100;return`
        <div class="pacom-hud-sheet-head">
          <strong style="font-size:13px; font-weight:500;">园区楼宇（${T.length}）</strong>
          <button type="button" class="pacom-drawer-close" data-close-hud="1" aria-label="收起列表">${X("x",14)}</button>
        </div>
        <div class="pacom-list" style="gap:4px; padding:8px;">
          ${T.map(ue=>{const ve=ue.id===Te.buildingId;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left;" data-nav-scope="building:${se(ue.projectId)}:${se(ue.id)}">
                  <div style="display:flex; align-items:center; gap:8px; min-width:0;">
                    <span class="pacom-dot ${ve&&_>0?"pacom-dot--warning":"pacom-dot--online"}"></span>
                    <div>
                      <div class="pacom-row-title">${se(ue.name)}</div>
                      <div class="pacom-row-sub">地上 ${ue.aboveFloors} 层 ｜ ${ue.areaSqm??"-"} m²</div>
                    </div>
                  </div>
                  <span class="pacom-badge ${ve?"pacom-badge--accent":"pacom-badge--neutral"}">${ve?`在线 ${ne}%`:"运行平稳"}</span>
                </button>`}).join("")}
        </div>
      `}if(pe.level==="building"){const ee=W.trim().toLowerCase(),T=O(pe.buildingId).filter(ne=>!ee||ne.name.toLowerCase().includes(ee)),R=o.buildings.find(ne=>ne.id===pe.buildingId);return`
        <div class="pacom-hud-sheet-head">
          <strong style="font-size:13px; font-weight:500;">${se(R?.name??"楼宇")} 楼层导览（${T.length}）</strong>
          <button type="button" class="pacom-drawer-close" data-close-hud="1" aria-label="收起列表">${X("x",14)}</button>
        </div>
        <div class="pacom-list" style="gap:4px; padding:8px;">
          ${T.map(ne=>{const ue=v(ne.id),ve=ne.id===Te.floorId;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left; ${ue?"":"opacity:0.6;"}" data-nav-scope="floor:${se(pe.projectId)}:${se(pe.buildingId)}:${se(ne.id)}">
                  <div style="display:flex; align-items:center; gap:8px;">
                    <span class="pacom-dot ${ve&&_>0?"pacom-dot--warning":ne.plan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <div>
                      <div class="pacom-row-title">${se(R?.name??"")} ${se(ne.name)}</div>
                      <div class="pacom-row-sub">${ne.plan?"2D 平面控图就绪":"暂未上传平面图"}${ve&&_>0?` ｜ ${_} 告警`:""}</div>
                    </div>
                  </div>
                  <span class="pacom-badge ${ue&&ne.plan?"pacom-badge--online":"pacom-badge--neutral"}">${ue?ne.plan?"进入 →":"待部署":"未授权"}</span>
                </button>`}).join("")}
        </div>
      `}if(I==="devices"){const ee=A(),T=Ve(),R=Array.from(G);return`
        <div class="pacom-pane-toolbar" style="padding:10px 12px; gap:8px;">
          ${d?`<div class="pacom-info-banner">我的区域视图：仅显示获授权的 ${d.length} 个功能区及设备。</div>`:""}
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
            <select class="pacom-select" style="height:28px; font-size:12px;" name="deviceCategory" data-role="category" aria-label="按设备类型筛选">
              <option value="all" ${F==="all"?"selected":""}>全部类型</option>
              <option value="lighting" ${F==="lighting"?"selected":""}>照明</option>
              <option value="hvac" ${F==="hvac"?"selected":""}>暖通空调</option>
              <option value="sensor" ${F==="sensor"?"selected":""}>环境传感</option>
              <option value="gateway" ${F==="gateway"?"selected":""}>网关</option>
            </select>
            <span style="font-size:12px; color:var(--pacom-text-secondary);">可见 ${ee.length} 台${l&&R.length?` ｜ 已选 ${R.length}`:""}</span>
            <button type="button" class="pacom-drawer-close" data-close-hud="1" aria-label="收起列表">${X("x",14)}</button>
          </div>
          ${T.length>0&&!$e?`<div class="pacom-zone-pills" role="group" aria-label="按功能区筛选">
                  <button type="button" class="pacom-zone-pill ${j==="all"?"is-active":""}" data-filter-zone="all">全部区域</button>
                  ${T.map(ne=>`<button type="button" class="pacom-zone-pill ${j===ne.id?"is-active":""}" data-filter-zone="${se(ne.id)}">${se(ne.name.replace(/^7F\s*/,""))}</button>`).join("")}
                </div>`:""}
        </div>
        <div class="pacom-list" style="padding:6px;">
          ${$e?`<div class="pacom-alert-banner">${se($e)}</div>`:ee.length===0?'<div class="pacom-row-sub" style="padding:20px; text-align:center;">没有匹配的设备</div>':ee.map(ne=>{const ue=ne.id===Z&&ae,ve=G.has(ne.id),ge=ne.connectivity==="offline",we=ge?"pacom-dot--critical":"pacom-dot--online",he=ge?"离线":ne.category==="lighting"?`${ne.telemetry.dimming?.value??"--"}%`:ne.category==="hvac"?`${ne.telemetry.setpoint?.value??"--"}°C`:ne.category==="sensor"?`${ne.telemetry.temp?.value??"--"}°C`:"在线";return`
                        <div class="pacom-row ${ue?"is-selected":""}" data-select-device="${se(ne.id)}" style="padding:8px;">
                          <div class="pacom-row-main">
                            ${l?`<input type="checkbox" name="devCheck-${se(ne.id)}" data-check-device="${se(ne.id)}" ${ve?"checked":""} style="margin-top:3px;" aria-label="勾选 ${se(ne.name)}" />`:""}
                            <div style="min-width:0;">
                              <div class="pacom-row-title" style="font-size:13px;">${se(ne.name)}</div>
                              <div class="pacom-row-sub">${se(Se(ne.logicalZoneId).replace(/^7F\s*/,""))} ｜ ${se(Eo[ne.category])}</div>
                            </div>
                          </div>
                          <span class="pacom-badge ${ge?"pacom-badge--critical":"pacom-badge--online"}">
                            <span class="pacom-dot ${we}"></span>${se(he)}
                          </span>
                        </div>`}).join("")}
        </div>
        ${l&&R.length>0?`
            <div class="pacom-batch-bar" style="padding:8px 12px;">
              <span style="font-size:12px;">已选 <strong>${R.length} 台</strong></span>
              <div style="display:flex; gap:6px;">
                <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-batch-cmd="lighting.power" data-batch-val="true">批量开启</button>
                <button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-batch-cmd="lighting.power" data-batch-val="false">批量关闭</button>
              </div>
            </div>`:""}
      `}if(I==="zones"){const ee=Ve(),T={"zone-e7f-lab-east":{temp:"23.2°C",occ:"有人 74%"},"zone-e7f-office-west":{temp:"24.1°C",occ:"有人 52%"},"zone-e7f-meeting-702":{temp:"22.8°C",occ:"会议中"},"zone-e7f-corridor":{temp:"23.9°C",occ:"通行区"}};return`
        <div class="pacom-hud-sheet-head">
          <strong style="font-size:13px; font-weight:500;">功能区快控（${ee.length}）</strong>
          <button type="button" class="pacom-drawer-close" data-close-hud="1" aria-label="收起列表">${X("x",14)}</button>
        </div>
        <div class="pacom-list" style="gap:8px; padding:10px;">
          ${ee.map(R=>{const ne=w.filter(he=>he.logicalZoneId===R.id),ue=ne.filter(he=>he.connectivity==="online").length,ve=ne.filter(he=>he.category==="lighting"||he.category==="hvac").length,ge=j===R.id,we=T[R.id]??{temp:"23.4°C",occ:"正常"};return`
                <div class="pacom-control-box" style="background:${ge?"var(--pacom-surface-card)":"#fff"}; cursor:pointer; ${ge?"box-shadow:0 0 0 1.5px var(--pacom-accent-solid);":""}" data-filter-zone="${se(ge?"all":R.id)}">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                    <strong style="font-size:13px; font-weight:500;">${se(R.name.replace(/^7F\s*/,""))}</strong>
                    <span class="pacom-badge pacom-badge--online">在线 ${ue}/${ne.length}</span>
                  </div>
                  <div class="pacom-row-sub">实时 ${we.temp} ｜ ${we.occ}</div>
                  ${ve>0?`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-zone-power="${se(R.id)}" data-zone-val="true" ${l?"":"disabled"}>区域全开</button>
                        <button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-zone-power="${se(R.id)}" data-zone-val="false" ${l?"":"disabled"}>区域全关</button>
                      </div>`:'<div class="pacom-row-sub">弱电 / 网关基础区</div>'}
                </div>`}).join("")}
        </div>
      `}return`
      <div class="pacom-hud-sheet-head">
        <strong style="font-size:13px; font-weight:500;">本层告警（${C.length}）</strong>
        <div style="display:flex; align-items:center; gap:4px;">
          <button type="button" class="pacom-btn pacom-btn--ghost" style="height:24px; padding:0 8px; font-size:12px;" data-go-alarms="1">告警工单 →</button>
          <button type="button" class="pacom-drawer-close" data-close-hud="1" aria-label="收起列表">${X("x",14)}</button>
        </div>
      </div>
      <div class="pacom-list" style="gap:8px; padding:10px;">
        ${C.length===0?'<div class="pacom-row-sub" style="padding:20px; text-align:center;">当前楼层无活跃告警</div>':C.map(ee=>`
                  <div class="pacom-control-box" style="background:#fff;">
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
                      <strong style="font-size:13px;">${se(ee.title)}</strong>
                      <span class="pacom-badge ${ee.status==="active"?"pacom-badge--warning":"pacom-badge--online"}">${ee.status==="active"?"待处理":"已确认"}</span>
                    </div>
                    <div class="pacom-row-sub">${se(ee.message)}</div>
                    <div style="display:flex; gap:6px; flex-wrap:wrap;">
                      <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-locate-device="${se(ee.deviceId)}">定位设备</button>
                      ${ee.status==="active"?`<button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-ack-alarm="${se(ee.id)}" ${u?"":'disabled title="当前角色无告警处理权限"'}>快速确认</button>`:""}
                    </div>
                  </div>`).join("")}
      </div>
    `}function ze(_){const pe=L,ee=Ve().length,T=pe.level==="floor"?"搜索设备或区域…":pe.level==="building"?"搜索楼层…":pe.level==="project"?"搜索楼宇…":"搜索园区…",R=pe.level==="floor"?`
          <button type="button" class="pacom-hud-pill ${h&&I==="devices"?"is-active":""}" data-hud-tab="devices">设备 ${w.length}</button>
          <button type="button" class="pacom-hud-pill ${h&&I==="zones"?"is-active":""}" data-hud-tab="zones">区域 ${ee}</button>
          <button type="button" class="pacom-hud-pill ${_>0?"pacom-hud-pill--alert":""} ${h&&I==="alarms"?"is-active":""}" data-hud-tab="alarms">告警 ${_}</button>
        `:pe.level==="building"?`
            <button type="button" class="pacom-hud-pill ${h?"is-active":""}" data-toggle-hud="1">楼层 ${O(pe.buildingId).length}</button>
            ${_>0?`<button type="button" class="pacom-hud-pill pacom-hud-pill--alert" data-go-alarms="1">告警 ${_}</button>`:""}
          `:pe.level==="project"?`
              <button type="button" class="pacom-hud-pill ${h?"is-active":""}" data-toggle-hud="1">楼宇 ${o.buildings.filter(ne=>ne.projectId===pe.projectId).length}</button>
              ${_>0?`<button type="button" class="pacom-hud-pill pacom-hud-pill--alert" data-go-alarms="1">告警 ${_}</button>`:""}
            `:`<button type="button" class="pacom-hud-pill ${h?"is-active":""}" data-toggle-hud="1">园区 ${o.projects.length}</button>`;return`
      <div class="pacom-hud-search-wrap" data-role="hud-wrap">
        <div class="pacom-hud-bar" style="padding:0 8px 0 12px;">
          ${X("search",14)}
          <input class="pacom-hud-input" name="spatialSearch" data-role="search" placeholder="${T}" value="${se(W)}" aria-label="${T}" />
          ${R}
        </div>
        ${h?`<div class="pacom-hud-sheet" data-role="hud-sheet">${De(_)}</div>`:""}
      </div>
    `}function de(_){if(y||L.level!=="building"&&L.level!=="floor")return"";const pe=L.buildingId,ee=L.projectId,T=O(pe);return!$&&T.length<=1?"":`
      <nav class="pacom-elevation-scrubber" aria-label="建筑标高楼层切换" data-role="elevation-scrubber">
        ${$?`<button type="button" class="pacom-elev-item ${L.level==="building"?"is-active":""}" data-nav-scope="building:${se(ee)}:${se(pe)}" title="查看整栋视图">
                <span>栋</span>
                <span class="pacom-elev-tick"></span>
              </button>`:""}
        ${T.map(R=>{const ne=n.scope.allowedFloorIds.includes(R.id),ue=L.level==="floor"&&L.floorId===R.id,ve=R.id===Te.floorId&&_>0;return`
              <button type="button" class="pacom-elev-item ${ue?"is-active":""} ${ne?"":"is-locked"}"
                data-nav-scope="floor:${se(ee)}:${se(pe)}:${se(R.id)}"
                title="${se(R.name)}${ne?ve?` ｜ ${_} 条告警`:"":"（无权限）"}">
                ${ve?'<span class="pacom-elev-dot" aria-hidden="true"></span>':""}
                <span>${se(R.name)}</span>
                <span class="pacom-elev-tick"></span>
              </button>`}).join("")}
      </nav>
    `}function Ze(_,pe){const ee=L;if(ee.level==="floor")return $e?"":`
        <div class="pacom-canvas-dock" role="toolbar" aria-label="平面图图层与缩放控制">
          <button type="button" class="pacom-dock-btn" aria-pressed="${fe==="devices"}" data-canvas-layer="devices">设备点位</button>
          <button type="button" class="pacom-dock-btn" aria-pressed="${fe==="temp"}" data-canvas-layer="temp">温度热力</button>
          <button type="button" class="pacom-dock-btn" aria-pressed="${fe==="occupancy"}" data-canvas-layer="occupancy">占用状态</button>
          <span class="pacom-dock-sep" aria-hidden="true"></span>
          <button type="button" class="pacom-dock-icon" data-zoom="out" title="缩小" aria-label="缩小">${X("minus",14)}</button>
          <button type="button" class="pacom-dock-btn" style="padding:0 8px; font-variant-numeric:tabular-nums;" data-zoom="reset" data-role="zoom-label" title="点击复位 100%">${Math.round(x*100)}%</button>
          <button type="button" class="pacom-dock-icon" data-zoom="in" title="放大" aria-label="放大">${X("plus",14)}</button>
        </div>
      `;const T=w.length?Math.round(_/w.length*100):100,R=ee.level==="building"?"418 kWh":"1,248 kWh",ne=Math.round(96.2*.45+93.6*.35+T*.2),ue=ee.level==="building"?O(ee.buildingId).find(ve=>ve.id===Te.floorId)??O(ee.buildingId)[0]:null;return`
      <div class="pacom-canvas-dock" role="region" aria-label="空间运行态势">
        <button type="button" class="pacom-dock-metric" data-go-analysis="health">
          <span class="pacom-dot pacom-dot--online"></span>
          <span>健康 <strong>${ne}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-analysis="environment">
          <span>舒适度 <strong>96.2%</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-analysis="energy">
          <span>今日能耗 <strong>${R}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-alarms="1">
          <span class="pacom-dot ${pe>0?"pacom-dot--warning":"pacom-dot--online"}"></span>
          <span>告警 <strong>${pe}</strong></span>
        </button>
        ${ee.level==="building"&&ue?`<span class="pacom-dock-sep" aria-hidden="true"></span>
               <button type="button" class="pacom-dock-btn" aria-pressed="true" data-nav-scope="floor:${se(ee.projectId)}:${se(ee.buildingId)}:${se(ue.id)}">进入 ${se(ue.name)} 平面图 →</button>`:""}
      </div>
    `}function tt(_,pe){const ee=L,T=w.length?Math.round(_/w.length*100):100;if(ee.level==="all-projects")return`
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
            ${o.projects.map((ve,ge)=>`
                <button type="button" class="pacom-pin is-selected" style="left:${ge===0?50:28}%; top:${ge===0?52:34}%; padding:0 12px; height:32px; font-size:12px;" data-nav-scope="project:${se(ve.id)}">
                  <span class="pacom-dot ${pe>0?"pacom-dot--warning":"pacom-dot--online"}"></span>
                  <span>${se(ve.name)} ｜ 在线 ${T}%</span>
                </button>`).join("")}
          </div>
        </div>
      `;if(ee.level==="project"){const ve=o.projects.find(we=>we.id===ee.projectId)??o.projects[0],ge=o.buildings.filter(we=>!ve||we.projectId===ve.id);return`
        <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 24px 72px; cursor:default;">
          <div style="position:relative; width:min(940px, 92%); border-radius:16px; overflow:hidden; box-shadow:0 14px 36px rgba(15,23,42,0.12); background:#fff;">
            <img src="${se(ve?.imageUrl??"./media/gzlab.jpg")}" alt="${se(ve?.name??"园区")}俯瞰" style="width:100%; max-height:72vh; object-fit:cover; display:block;" />
            ${ge.map((we,he)=>{const Ue=we.id===Te.buildingId;return`
                  <button type="button" class="pacom-pin ${Ue?"is-selected":""}" style="left:${he===0?56:38}%; top:${he===0?44:62}%; height:30px; padding:0 11px;" data-nav-scope="building:${se(we.projectId)}:${se(we.id)}">
                    <span class="pacom-dot ${Ue&&pe>0?"pacom-dot--warning":"pacom-dot--online"}"></span>
                    <span>${se(we.name)} ｜ ${Ue?`在线 ${T}% ｜ 告警 ${pe}`:"运行平稳"}</span>
                  </button>`}).join("")}
          </div>
        </div>
      `}if(ee.level==="building"){const ve=o.buildings.find(we=>we.id===ee.buildingId),ge=O(ee.buildingId).find(we=>we.id===Te.floorId)??O(ee.buildingId)[0];return`
        <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 68px 72px 24px; cursor:default;">
          <div style="position:relative; display:inline-block;">
            <img class="pacom-plan-img" src="${se(ve?.imageUrl??"./media/building-e.webp")}" alt="${se(ve?.name??"楼宇")} 整栋实景图" style="max-height:74vh;" />
            ${ge?`<button type="button" class="pacom-pin is-selected" style="left:52%; top:38%; height:30px; padding:0 11px;" data-nav-scope="floor:${se(ee.projectId)}:${se(ee.buildingId)}:${se(ge.id)}">
                    <span class="pacom-dot ${pe>0?"pacom-dot--warning":"pacom-dot--online"}"></span>
                    <span>${se(ve?.name??"")} ${se(ge.name)} ｜ 在线 ${_}/${w.length}</span>
                  </button>`:""}
          </div>
        </div>
      `}const R=o.floors.find(ve=>ve.id===ee.floorId),ne=o.buildings.find(ve=>ve.id===ee.buildingId),ue=Ve();return`
      <div class="pacom-canvas-stage" data-role="canvas-stage">
        ${$e?`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                <div class="pacom-alert-banner">${se($e)}（已严格保留当前楼层上下文，不静默跳转到其他楼层）</div>
              </div>`:R?.plan?.imageUrl?`<div class="pacom-canvas-viewport" data-role="canvas-viewport" style="transform: translate(${Y}px, ${N}px) scale(${x});">
                <div class="pacom-plan-wrap">
                  <img class="pacom-plan-img" src="${se(R.plan.imageUrl)}" alt="${se(ne?.name??"楼宇")} ${se(R.name)} 平面图" />
                  ${Wn(R,ue,{selectedId:j,action:"filter-zone",detail:ve=>{if(fe==="devices")return"";const ge=w.filter(he=>he.floorId===R.id&&he.logicalZoneId===ve.id).map(he=>he.telemetry[fe]).filter(he=>he&&!he.stale);if(fe==="temp"){const he=ge.flatMap(Ue=>typeof Ue.value=="number"&&Ue.unit==="°C"?[Ue.value]:[]);return he.length?`${(he.reduce((Ue,Qe)=>Ue+Qe,0)/he.length).toFixed(1)} °C`:"暂无温度数据"}const we=ge.flatMap(he=>typeof he.value=="boolean"?[he.value]:[]);return we.length?we.some(Boolean)?"有人":"无人":"暂无占用数据"}})}
                  ${w.filter(ve=>ve.planPoint).map(ve=>{const ge=C.some(mt=>mt.deviceId===ve.id&&mt.status==="active"),we=h&&I==="alarms",he=j!=="all"&&ve.logicalZoneId!==j||we&&!ge,Ue=we&&ge?"background:var(--pacom-status-critical);":"",Qe=ve.planPoint.y*100;return`
                        <button type="button" class="pacom-pin ${ve.id===Z&&ae?"is-selected":""} ${ve.connectivity==="offline"?"pacom-pin--offline":""} ${he?"pacom-pin--dimmed":""}"
                          style="left:${(ve.planPoint.x*100).toFixed(2)}%; top:${Qe.toFixed(2)}%; ${Ue}"
                          data-pin-device="${se(ve.id)}" title="${se(ve.name)}">
                          <span class="pacom-dot ${ge?"pacom-dot--critical":ve.connectivity==="online"?"pacom-dot--online":"pacom-dot--offline"}"></span>
                          <span>${se(Io(ve))}</span>
                        </button>`}).join("")}
                </div>
              </div>`:`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                  <div class="dep-empty-card" style="max-width:440px;">
                    <div class="dep-empty-icon">${X("layers",20)}</div>
                    <strong style="font-size:16px; line-height:24px; font-weight:500; color:var(--pacom-text-primary);">${se(ne?.name??"")} ${se(R?.name??"当前楼层")} 暂未上传 2D 平面底图</strong>
                    <span class="pacom-row-sub">完成底图上传与设备标记后，即可在此实时查看点位与控制设备。</span>
                    ${n.scope.visibleModules.includes("deployment")?`<a class="pacom-btn pacom-btn--primary" style="text-decoration:none;" href="#deployment?sec=floors&floor=${encodeURIComponent(R?.id??"")}">前往系统部署上传底图 →</a>`:""}
                  </div>
                </div>`}
      </div>
    `}function ut(){if(L.level!=="floor"||!ae)return"";const _=w.find(he=>he.id===Z);if(!_)return"";const pe=_.category==="lighting",ee=_.category==="hvac",T=Number(_.telemetry.dimming?.value??50),R=Number(_.telemetry.setpoint?.value??24),ne=P.has(_.id),ue=C.filter(he=>he.deviceId===_.id&&he.status==="active"),ve=B.filter(he=>he.deviceId===_.id&&he.status!=="closed"),ge=ee?[{name:"E7F_暖通空调与末端竣工图_v2.3.pdf",tag:"竣工图纸"},{name:"FCU-01_风机盘管维保与排障手册.pdf",tag:"维保手册"}]:pe?[{name:"E7F_强电照明与DALI回路拓扑.pdf",tag:"回路图纸"}]:[{name:"E7F_BACnet_Modbus_点位映射表.xlsx",tag:"点位台账"}],we=pe?[{label:"当前开关",value:T>0?"开启":"关闭"},{label:"当前亮度",value:`${T}%`},{label:"实时功率",value:T>0?`${Math.round(T*1.4)} W`:"0 W"},{label:"运行模式",value:ne?"人工覆盖":"自动策略"}]:ee?[{label:"室内温度",value:`${_.telemetry.temp?.value??"23.8"}°C`},{label:"设定温度",value:`${R.toFixed(1)}°C`},{label:"运行工况",value:_.connectivity==="online"?"制冷运行":"通信离线"},{label:"控制模式",value:ne?"人工覆盖":"自动策略"}]:_.category==="sensor"?[{label:"实时温度",value:`${_.telemetry.temp?.value??"23.4"}°C`},{label:"相对湿度",value:`${_.telemetry.humidity?.value??"52"}%`},{label:"CO₂ 浓度",value:`${_.telemetry.co2?.value??"485"} ppm`},{label:"采集状态",value:_.connectivity==="online"?"正常上报":"断流异常"}]:[{label:"通信状态",value:_.connectivity==="online"?"已连通":"离线"},{label:"通信协议",value:_.hardwareBinding?.protocol.toUpperCase()??"BACNET"},{label:"网络地址",value:_.hardwareBinding?.networkAddress??"-"},{label:"心跳延迟",value:_.connectivity==="online"?"18 ms":"--"}];return`
      <aside class="pacom-drawer" aria-label="设备详情与控制">
        <div class="pacom-drawer-head">
          <div style="min-width:0;">
            <h2 class="pacom-drawer-title">${se(_.name)}</h2>
            <div class="pacom-row-sub">${se(Se(_.logicalZoneId))} ｜ ${se(Eo[_.category])}</div>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <span class="pacom-badge ${_.connectivity==="online"?"pacom-badge--online":"pacom-badge--critical"}">
              ${_.connectivity==="online"?"在线":"离线"}
            </span>
            <button type="button" class="pacom-drawer-close" data-role="close-drawer" aria-label="关闭设备详情" title="关闭（Esc）">
              ${X("x",16)}
            </button>
          </div>
        </div>

        <div class="pacom-tabs" role="tablist" aria-label="设备档案分页" style="width:100%; justify-content:space-between;">
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${Me==="control"}" data-drawer-tab="control">控制与工况</button>
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${Me==="trend"}" data-drawer-tab="trend">趋势与告警${ue.length>0?` (${ue.length})`:""}</button>
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${Me==="profile"}" data-drawer-tab="profile">档案与图纸</button>
        </div>

        ${Me==="control"?`
            <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:6px;">
              ${we.map(he=>`
                  <div class="pacom-control-box" style="padding:8px 10px; gap:2px;">
                    <span class="pacom-row-sub">${he.label}</span>
                    <strong style="font-size:13px; font-weight:500;">${se(he.value)}</strong>
                  </div>`).join("")}
            </div>

            ${ee?`
                <div class="pacom-schematic-strip" aria-label="暖通工况简图">
                  <div style="display:flex; justify-content:space-between; align-items:center; font-size:12px;">
                    <span style="font-weight:500; color:var(--pacom-text-primary);">实时气流工况示意</span>
                    <span class="pacom-row-sub">${_.connectivity==="online"?"制冷运转":"通信离线"}</span>
                  </div>
                  <svg viewBox="0 0 300 44" style="width:100%; height:44px; display:block;">
                    <line x1="10" y1="22" x2="290" y2="22" stroke="oklch(85.12% 0 107)" stroke-width="2" stroke-dasharray="4 3" />
                    <rect x="12" y="10" width="46" height="24" rx="6" fill="var(--pacom-surface-card)" stroke="oklch(82% 0 107)" />
                    <text x="35" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-secondary)">回风 ${se(_.telemetry.temp?.value??"23.8")}°</text>
                    <rect x="80" y="8" width="54" height="28" rx="6" fill="${_.connectivity==="online"?"oklch(95% 0.04 145)":"var(--pacom-surface-recessed)"}" stroke="${_.connectivity==="online"?"var(--pacom-status-online)":"oklch(82% 0 107)"}" />
                    <text x="107" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">${_.connectivity==="online"?"冷盘管 开":"盘管 离线"}</text>
                    <circle cx="172" cy="22" r="13" fill="var(--pacom-surface-card)" stroke="${_.connectivity==="online"?"var(--pacom-accent-solid)":"oklch(75% 0 107)"}" stroke-width="1.5" />
                    <text x="172" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">风机</text>
                    <rect x="208" y="10" width="78" height="24" rx="6" fill="var(--pacom-surface-card)" stroke="var(--pacom-accent-solid)" />
                    <text x="247" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">送风 ${R.toFixed(1)}°C</text>
                  </svg>
                </div>`:""}

            ${pe||ee?`
                <div class="pacom-control-box">
                  <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span style="font-weight:500; font-size:13px;">实时控制（网关逐设备回读）</span>
                    ${ne&&l?`<button type="button" class="pacom-btn pacom-btn--ghost" style="height:24px; padding:0 8px; font-size:12px;" data-release-override="${se(_.id)}">恢复自动策略</button>`:l?"":'<span class="pacom-badge pacom-badge--neutral">只读</span>'}
                  </div>
                  ${_.connectivity==="offline"?'<div class="pacom-row-sub" style="color:var(--pacom-status-warning);">当前设备离线，下发后将返回网关回读超时回执。</div>':""}
                  ${pe?`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" data-ctrl-cmd="lighting.power" data-ctrl-val="true" ${l?"":"disabled"}>开灯</button>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="lighting.power" data-ctrl-val="false" ${l?"":"disabled"}>关灯</button>
                      </div>
                      <label style="font-size:12px; display:flex; flex-direction:column; gap:4px;">
                        亮度目标：<strong>${T}%</strong>
                        <input type="range" name="ctrlDimming" min="0" max="100" step="10" value="${T}" data-ctrl-slider="lighting.dimming" ${l?"":"disabled"} />
                      </label>`:`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.power" data-ctrl-val="true" ${l?"":"disabled"}>开机</button>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.power" data-ctrl-val="false" ${l?"":"disabled"}>关机</button>
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <span style="font-size:12px;">设定温度：</span>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.setpoint" data-ctrl-val="${R-.5}" ${l?"":"disabled"}>-0.5°C</button>
                        <strong>${R.toFixed(1)}°C</strong>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.setpoint" data-ctrl-val="${R+.5}" ${l?"":"disabled"}>+0.5°C</button>
                      </div>`}
                </div>`:""}

            ${V?`
                <div class="pacom-control-box">
                  <div style="font-size:12px; font-weight:500;">最近批次：<code>${se(V.batchId)}</code></div>
                  <div class="pacom-receipt-list">
                    ${V.receipts.map(he=>{const Ue=yl[he.status]??{text:he.status,badge:"pacom-badge--neutral"};return`
                          <div class="pacom-receipt-item">
                            <div>
                              <div><strong>${se(he.deviceId)}</strong> ｜ ${se(he.command)} → ${se(he.targetValue)}</div>
                              ${he.errorMessage?`<div style="color:var(--pacom-status-critical);">${se(he.errorMessage)}</div>`:""}
                            </div>
                            <span class="pacom-badge ${Ue.badge}">${Ue.text}</span>
                          </div>`}).join("")}
                  </div>
                </div>`:""}`:Me==="trend"?`
              <div class="pacom-control-box" style="padding:10px 12px; gap:6px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span class="pacom-row-sub">近 24 小时趋势（${pe?"亮度 %":ee?"温度 °C":_.category==="sensor"?"室内温度 °C":"链路延迟 ms"}）</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost" style="height:22px; padding:0 6px; font-size:12px;" data-go-timeseries="${se(_.id)}">查看完整时序 →</button>
                </div>
                <svg viewBox="0 0 280 48" style="width:100%; height:48px; display:block;">
                  <line x1="0" y1="24" x2="280" y2="24" stroke="oklch(82% 0 107)" stroke-dasharray="3 3" />
                  <polyline fill="none" stroke="${_.connectivity==="online"?"var(--pacom-accent-solid)":"var(--pacom-status-offline)"}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="${pe?"0,38 40,38 80,16 120,12 160,14 200,20 240,14 280,16":ee?"0,28 40,30 80,25 120,20 160,18 200,22 240,24 280,20":"0,24 40,25 80,23 120,21 160,20 200,22 240,21 280,22"}" />
                </svg>
              </div>

              <div class="pacom-control-box" style="gap:6px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span style="font-size:12px; font-weight:500;">本机活跃告警与未结工单</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost" style="height:22px; padding:0 6px; font-size:12px;" data-go-alarms="1">告警工单 →</button>
                </div>
                ${ue.length===0&&ve.length===0?'<div class="pacom-row-sub">当前设备运行平稳，无未处理告警或工单。</div>':`${ue.map(he=>`
                          <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-alarm-id="${se(he.id)}">
                            <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${se(he.title)}</span>
                            <span class="pacom-badge pacom-badge--warning">去诊断 →</span>
                          </button>`).join("")}${ve.map(he=>`
                          <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-wo-id="${se(he.id)}">
                            <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${se(he.title)}</span>
                            <span class="pacom-badge pacom-badge--accent">查看工单 →</span>
                          </button>`).join("")}`}
              </div>`:`
              <div class="pacom-control-box" style="gap:6px;">
                <span style="font-size:12px; font-weight:500;">上下游拓扑关系（Twin Relationships）</span>
                <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap; font-size:12px;">
                  <span class="pacom-badge pacom-badge--neutral">E7F 主控网关-01</span>
                  <span class="pacom-row-sub">→</span>
                  <span class="pacom-badge pacom-badge--accent">${se(Io(_))}</span>
                  <span class="pacom-row-sub">→</span>
                  <span class="pacom-badge pacom-badge--online">${se(Se(_.logicalZoneId).replace(/^7F\s*/,""))}</span>
                </div>
              </div>

              <div class="pacom-control-box" style="gap:6px;">
                <span style="font-size:12px; font-weight:500;">关联竣工图纸与设备手册</span>
                ${je?`<div class="pacom-info-banner">${se(je)}</div>`:""}
                ${ge.map(he=>`
                    <div class="pacom-receipt-item">
                      <span style="font-size:12px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${se(he.name)}">${se(he.name)}</span>
                      <button type="button" class="pacom-btn" style="height:24px; padding:0 8px; font-size:11px;" data-drawer-doc="${se(he.name)}">查阅</button>
                    </div>`).join("")}
              </div>

              <details class="pacom-tech-details" open>
                <summary><span>技术标识与硬件绑定</span>${X("chevron-down",12)}</summary>
                <div class="pacom-kv-grid">
                  <span class="pacom-kv-label">设备编号</span><span><code>${se(_.id)}</code> ｜ v${_.version}</span>
                  <span class="pacom-kv-label">图上点位</span><span>${_.planPoint?`x=${_.planPoint.x.toFixed(2)}, y=${_.planPoint.y.toFixed(2)} (图 v${_.planPoint.planVersion})`:"未标记"}</span>
                  <span class="pacom-kv-label">物理安装</span><span>${_.physicalInstalled?"现场已确认":"待现场复核"}</span>
                  <span class="pacom-kv-label">硬件绑定</span><span>${_.hardwareBinding?`${_.hardwareBinding.protocol.toUpperCase()} ｜ ${_.hardwareBinding.networkAddress}`:"未绑定"}</span>
                </div>
              </details>`}
      </aside>
    `}function Lt(_,pe,ee){if(!z)return"";const T=Math.max(0,w.length-_),R=Q==="week",ne=C.filter(ue=>ue.status==="active").slice(0,2);return`
      <div class="pacom-briefing-pop" style="width:420px; top:48px; right:20px;" role="dialog" aria-label="运行简报" data-role="briefing-pop">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
          <div>
            <strong style="font-size:14px; font-weight:500;">E7F ${R?"本周运行汇总简报":"今日值班晨报"}</strong>
            <div class="pacom-row-sub">广州 26°C 多云 ｜ 湿度 64% ｜ 舒适度达标 96.2%</div>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <div class="pacom-tabs">
              <button type="button" class="pacom-tab" style="height:24px; padding:0 8px; font-size:12px;" aria-selected="${!R}" data-briefing-period="today">今日值班</button>
              <button type="button" class="pacom-tab" style="height:24px; padding:0 8px; font-size:12px;" aria-selected="${R}" data-briefing-period="week">本周汇总</button>
            </div>
            <button type="button" class="pacom-drawer-close" data-toggle-briefing="1" aria-label="关闭简报">${X("x",16)}</button>
          </div>
        </div>
        <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:6px;">
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">${R?"本周累计节能":"昨日能耗偏差"}</span><strong style="color:var(--pacom-status-online);">${R?"-7.1%（省 ¥342）":"-6.4%（省 ¥48）"}</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">均温 / 在线率</span><strong>${se(ee)}°C ｜ ${_}/${w.length}</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">待处理告警 / 离线</span><strong style="color:var(--pacom-status-warning);">${pe} 告警 ｜ ${T} 离线</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">人工覆盖 / 未结工单</span><strong>${Math.max(1,P.size)} 覆盖 ｜ ${B.filter(ue=>ue.status!=="closed").length} 工单</strong></div>
        </div>
        ${ne.length>0?`<div style="display:flex; flex-direction:column; gap:5px;">
                <span class="pacom-row-sub">优先关注事项（点击直达）</span>
                ${ne.map(ue=>`
                    <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-alarm-id="${se(ue.id)}">
                      <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${se(ue.title)}</span>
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
                ${Yt({tree:o,session:n,scope:L,isOpen:!1,searchKeyword:""})}
              </div>
            </div>
          </header>
          <main class="pacom-spatial-stage" style="display:flex; align-items:center; justify-content:center; padding:24px;">
            <div class="dep-empty-card" style="max-width:520px; width:100%; background:var(--pacom-surface-card);">
              <div class="dep-empty-icon">${X("building-2",20)}</div>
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
      `,e.querySelector("[data-go-create-first-project]")?.addEventListener("click",()=>{window.location.hash="#deployment?sec=projects&new=project"});return}const _=C.filter(T=>T.status==="active").length,pe=w.filter(T=>T.connectivity==="online").length,ee=w.find(T=>T.category==="sensor")?.telemetry.temp?.value??"23.4";e.innerHTML=`
      <div class="pacom-shell" style="position:relative;">
        <header class="pacom-header">
          <div class="pacom-header-top">
            <div class="pacom-title-group">
              <h1 class="pacom-title">首页</h1>
              ${Yt({tree:o,session:n,scope:L,isOpen:c,searchKeyword:U})}
            </div>

            <div class="pacom-header-meta" style="flex-shrink:0;">
              ${$e?'<span class="pacom-badge pacom-badge--online"><span class="pacom-dot pacom-dot--online"></span>实时连接</span>':`<button type="button" class="pacom-pulse-btn" data-toggle-briefing="1" aria-expanded="${z}" title="点击查看今日运行简报">
                      <span class="pacom-dot pacom-dot--online"></span>
                      <span>${pe}/${w.length} 在线 ｜ ${se(ee)}°C ｜ 简报</span>
                      <span style="display:inline-flex; color:var(--pacom-text-secondary);">${$l}</span>
                    </button>`}
            </div>
          </div>
        </header>

        ${Lt(pe,_,ee)}

        <main class="pacom-spatial-stage">
          ${ze(_)}
          ${tt(pe,_)}
          ${de(_)}
          ${Ze(pe,_)}
          ${ut()}
        </main>
      </div>
    `,et()}function et(){fa(e,{onToggle:()=>{c=!c,c&&(z=!1,h=!1),He(),c&&e.querySelector("[data-global-space-search]")?.focus()},onSearch:T=>{U=T,He();const R=e.querySelector("[data-global-space-search]");R&&(R.focus(),R.setSelectionRange(T.length,T.length))},onPick:T=>{c=!1,be(T)}}),e.querySelectorAll("[data-nav-scope]").forEach(T=>{T.addEventListener("click",R=>{R.stopPropagation(),T.dataset.navScope&&be(oe(T.dataset.navScope))})}),e.querySelectorAll("[data-hud-tab]").forEach(T=>{T.addEventListener("click",R=>{R.stopPropagation();const ne=T.dataset.hudTab;h&&I===ne?h=!1:(I=ne,h=!0,c=!1,z=!1),He()})}),e.querySelectorAll("[data-toggle-hud]").forEach(T=>{T.addEventListener("click",R=>{R.stopPropagation(),h=!h,h&&(c=!1,z=!1),He()})}),e.querySelectorAll("[data-close-hud]").forEach(T=>{T.addEventListener("click",R=>{R.stopPropagation(),h=!1,He()})});const _=e.querySelector('[data-role="search"]');_?.addEventListener("focus",()=>{h||(h=!0,c=!1,z=!1,K())}),_?.addEventListener("input",T=>{W=T.currentTarget.value,h=!0,K()}),e.querySelector('[data-role="category"]')?.addEventListener("change",T=>{F=T.currentTarget.value,He()}),e.querySelectorAll("[data-filter-zone]").forEach(T=>{T.addEventListener("click",R=>{R.stopPropagation(),j=T.dataset.filterZone??"all",He()})}),e.querySelectorAll("[data-select-device]").forEach(T=>{T.addEventListener("click",R=>{R.target.tagName!=="INPUT"&&(Z=T.dataset.selectDevice??null,ae=!0,He())})}),e.querySelectorAll("[data-check-device]").forEach(T=>{T.addEventListener("change",()=>{const R=T.dataset.checkDevice;R&&(T.checked?G.add(R):G.delete(R),He())})}),e.querySelectorAll("[data-pin-device]").forEach(T=>{T.addEventListener("click",R=>{R.stopPropagation(),Z=T.dataset.pinDevice??null,ae=!0,c=!1,z=!1,He()})}),e.querySelector('[data-role="close-drawer"]')?.addEventListener("click",()=>{ae=!1,He()}),e.querySelectorAll("[data-drawer-tab]").forEach(T=>{T.addEventListener("click",()=>{Me=T.dataset.drawerTab??"control",je="",He()})}),e.querySelectorAll("[data-drawer-doc]").forEach(T=>{T.addEventListener("click",()=>{je=`已调阅「${T.dataset.drawerDoc??""}」（完整工程文档库见「系统部署 → 楼层与功能区」）。`,He()})}),e.querySelectorAll("[data-briefing-period]").forEach(T=>{T.addEventListener("click",()=>{Q=T.dataset.briefingPeriod??"today",He()})}),e.querySelectorAll("[data-go-alarm-id]").forEach(T=>{T.addEventListener("click",()=>{const R=T.dataset.goAlarmId??"";window.location.hash=R?`#alarms?alarm=${encodeURIComponent(R)}`:"#alarms"})}),e.querySelectorAll("[data-go-wo-id]").forEach(T=>{T.addEventListener("click",()=>{const R=T.dataset.goWoId??"";window.location.hash=R?`#alarms?wo=${encodeURIComponent(R)}`:"#alarms"})}),e.querySelector("[data-release-override]")?.addEventListener("click",T=>{const R=T.currentTarget.dataset.releaseOverride;R&&(P.delete(R),He())}),e.querySelectorAll("[data-zone-power]").forEach(T=>{T.addEventListener("click",R=>{R.stopPropagation();const ne=T.dataset.zonePower,ue=T.dataset.zoneVal==="true";if(!ne)return;const ve=w.filter(we=>we.logicalZoneId===ne&&we.category==="lighting").map(we=>we.id),ge=w.filter(we=>we.logicalZoneId===ne&&we.category==="hvac").map(we=>we.id);ve.length?E(ve,"lighting.power",ue):ge.length&&E(ge,"hvac.power",ue)})}),e.querySelectorAll("[data-locate-device]").forEach(T=>{T.addEventListener("click",()=>{const R=T.dataset.locateDevice;R&&(Z=R,ae=!0,h=!1,He())})}),e.querySelectorAll("[data-go-alarms]").forEach(T=>{T.addEventListener("click",()=>{window.location.hash="#alarms"})}),e.querySelectorAll("[data-go-analysis]").forEach(T=>{T.addEventListener("click",()=>{const R=T.dataset.goAnalysis||"energy";window.location.hash=`#analysis?cat=${encodeURIComponent(R)}`})}),e.querySelectorAll("[data-go-timeseries]").forEach(T=>{T.addEventListener("click",()=>{const R=T.dataset.goTimeseries||"";window.location.hash=`#analysis?tab=timeseries&device=${encodeURIComponent(R)}`})}),e.querySelectorAll("[data-toggle-briefing]").forEach(T=>{T.addEventListener("click",R=>{R.stopPropagation(),z=!z,z&&(c=!1,h=!1),He()})}),e.querySelector("[data-export-briefing]")?.addEventListener("click",()=>{const T=w.filter(we=>we.connectivity==="online").length,R=C.filter(we=>we.status==="active").length,ne=["PACOM Station 今日运行简报（广实2号园 E栋 7F）",`生成时间：${new Date().toLocaleString("zh-CN")}`,"室外气象：26°C 多云 ｜ 湿度 64%","昨日能耗偏差：-6.4%（预计节省 ¥48）",`设备在线：${T}/${w.length}（离线 ${w.length-T} 台）`,`待处理告警：${R} 条`,`人工覆盖中：${P.size} 台`].join(`
`),ue=new Blob([ne],{type:"text/plain;charset=utf-8;"}),ve=URL.createObjectURL(ue),ge=document.createElement("a");ge.href=ve,ge.download="pacom-daily-briefing.txt",ge.click(),URL.revokeObjectURL(ve)}),e.querySelectorAll("[data-ctrl-cmd]").forEach(T=>{T.addEventListener("click",()=>{if(!Z||!T.dataset.ctrlCmd)return;const R=T.dataset.ctrlVal??"",ne=R==="true"?!0:R==="false"?!1:Number(R);E([Z],T.dataset.ctrlCmd,ne)})}),e.querySelector("[data-ctrl-slider]")?.addEventListener("change",T=>{const R=T.currentTarget;!Z||!R.dataset.ctrlSlider||E([Z],R.dataset.ctrlSlider,Number(R.value))}),e.querySelectorAll("[data-batch-cmd]").forEach(T=>{T.addEventListener("click",()=>{const R=Array.from(G),ne=T.dataset.batchVal??"",ue=ne==="true"?!0:ne==="false"?!1:ne;E(R,T.dataset.batchCmd,ue)})}),e.querySelectorAll("[data-ack-alarm]").forEach(T=>{T.addEventListener("click",async()=>{!T.dataset.ackAlarm||L.level!=="floor"||!u||(await t.acknowledgeAlarm(T.dataset.ackAlarm,"首页快速确认"),C=await t.listAlarms(L.floorId),He())})}),e.querySelectorAll("[data-canvas-layer]").forEach(T=>{T.addEventListener("click",()=>{const R=T.dataset.canvasLayer;R&&(fe=R,He())})}),e.querySelectorAll("[data-zoom]").forEach(T=>{T.addEventListener("click",()=>{const R=T.dataset.zoom;R==="in"?x=Math.min(2.6,Number((x+.2).toFixed(2))):R==="out"?x=Math.max(.6,Number((x-.2).toFixed(2))):(x=1,Y=0,N=0),S()})}),e.querySelector('[data-role="elevation-scrubber"]')?.addEventListener("wheel",T=>{T.preventDefault();const R=L;if(R.level!=="building"&&R.level!=="floor")return;const ne=O(R.buildingId),ue=[...$?[{level:"building",projectId:R.projectId,buildingId:R.buildingId}]:[],...ne.map(we=>({level:"floor",projectId:R.projectId,buildingId:R.buildingId,floorId:we.id}))],ve=ue.findIndex(we=>we.level==="building"?R.level==="building":we.level==="floor"&&R.level==="floor"&&we.floorId===R.floorId);if(ve<0)return;const ge=Math.max(0,Math.min(ue.length-1,ve+(T.deltaY>0?1:-1)));ge!==ve&&ue[ge]&&be(ue[ge])},{passive:!1});const ee=e.querySelector('[data-role="canvas-stage"]');if(ee&&!$e){let T=!1,R=!1,ne=0,ue=0,ve=0,ge=0;ee.addEventListener("pointerdown",he=>{he.target?.closest("button, [data-filter-zone], input, select, .pacom-drawer, .pacom-hud-search-wrap")||(T=!0,R=!1,ne=he.clientX,ue=he.clientY,ve=Y,ge=N,ee.classList.add("is-panning"),ee.setPointerCapture?.(he.pointerId))}),ee.addEventListener("pointermove",he=>{if(!T)return;const Ue=he.clientX-ne,Qe=he.clientY-ue;(Math.abs(Ue)>3||Math.abs(Qe)>3)&&(R=!0),Y=ve+Ue,N=ge+Qe,S()});const we=()=>{T&&(T=!1,ee.classList.remove("is-panning"),!R&&(h||c||z)&&(h=!1,c=!1,z=!1,He()))};ee.addEventListener("pointerup",we),ee.addEventListener("pointercancel",we),ee.addEventListener("wheel",he=>{he.preventDefault();const Ue=he.deltaY<0?.12:-.12;x=Math.max(.6,Math.min(2.6,Number((x+Ue).toFixed(2)))),S()},{passive:!1}),ee.addEventListener("dblclick",he=>{he.target?.closest("button")||(x=1,Y=0,N=0,S())})}else e.querySelector(".pacom-spatial-stage")?.addEventListener("click",T=>{T.target?.closest("button, [data-filter-zone], input, select, .pacom-hud-search-wrap, .pacom-space-popover, .pacom-briefing-pop")||(h||c||z)&&(h=!1,c=!1,z=!1,He())})}e.addEventListener("keydown",_=>{_.key==="Escape"&&(c||z||h||ae)&&(c=!1,z=!1,h=!1,ae=!1,He())}),await be(L,!0)}const xl=new Set(["lighting","hvac","alarm_rules"]),Lo={lighting:"照明",hvac:"暖通",alarm_rules:"告警",cbm:"工时维保"},ln=[{id:"comfort",title:"舒适优先",badge:"100% 准点达温",desc:"所有功能区在入驻时刻前全部达到设定温度，适合重要接待与精密实验时段。",estSaving:"预计节能 4%–6%",predictedStart:"08:02（提前 28 分钟）",savedHours:"2.4 小时"},{id:"balanced",title:"均衡节能（推荐）",badge:"动态预冷/预热",desc:"结合室外气象与历史热特性智能推迟开机，兼顾实验与办公舒适度。",estSaving:"预计节能 10%–14%",predictedStart:"08:12（推迟 18 分钟）",savedHours:"6.5 小时"},{id:"savings",title:"极致节能",badge:"无人区零新风",desc:"优先保障核心有人员区域，非占用区自动切入值守温区并降低新风负荷。",estSaving:"预计节能 16%–22%",predictedStart:"08:21（推迟 27 分钟）",savedHours:"10.8 小时"}];function Sl(e){const t=new Set;for(const n of e.actions)n.command.startsWith("lighting")?t.add("照明"):n.command.startsWith("hvac")?t.add("暖通"):t.add("综合");return Array.from(t)}function kl(e,t,n){const o=n?"var(--pacom-accent-solid)":"var(--pacom-text-muted)";return`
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
  `}async function Il(e,t,n){let o=ba(),l=!1,u="",[d,v,r,m]=await Promise.all([t.getSpatialTree(),t.listScenes(Te.floorId),t.getRuntimeSettings(Te.projectId),t.getFloorDevices(Te.floorId).catch(()=>[])]),f="manual",b="balanced",$="all",y=null,L="",I=!1,h=!1,c=!1,U="all",W=null,F="",j="",ie=[{id:"dev-e7f-hvac-01",name:"东侧实验区 FCU-01",reason:"现场手动设为 22.5°C（剩 2h 18m 自动释放）"}];const ce=[{id:"cmd-1",at:"今日 12:15",source:"自动排程",device:"西侧办公区主照明",action:"调光 → 50%",status:"verified"},{id:"cmd-2",at:"今日 10:42",source:"条件联动",device:"东侧实验区 FCU-01",action:"节能设定 → 24.5°C",status:"overridden"},{id:"cmd-3",at:"今日 08:12",source:"自动排程",device:"E7F 全部空调",action:"OSS 动态预冷启动",status:"verified"},{id:"cmd-4",at:"昨日 21:30",source:"自动排程",device:"西侧办公区 VAV-02",action:"夜间关停",status:"timeout"}],xe=[{id:"cbm-fcu-01",name:"FCU 滤网清洗与风机轴承检查",equipment:"东侧实验区 FCU-01",runtimeHours:482,thresholdHours:500,enabled:!0,lastReset:"2026-09-14（CMMS 关单自动重置）"},{id:"cbm-vav-02",name:"VAV 执行器行程标定与风阀巡检",equipment:"西侧办公区 VAV-02",runtimeHours:310,thresholdHours:600,enabled:!0,lastReset:"2026-10-02（CMMS 关单自动重置）"}],re=[{deviceId:m[0]?.id??"dev-e7f-lt-01",command:"lighting.dimming",targetValue:"60"}],le=[{id:"sch-morning",name:"工作日早间预冷与公区启动",windowLabel:`周一至周五 ｜ ${r.calendar.workdayStart} – ${r.calendar.workdayEnd}（节假日跳过）`,scope:"E7F 全部空调与公区照明",ossManaged:!0,startHour:8.5,endHour:18.5,enabled:!0},{id:"sch-noon",name:"午间办公区柔光节能（50%）",windowLabel:"周一至周五 ｜ 12:15 – 13:45",scope:"E7F 开放办公区照明",ossManaged:!1,startHour:12.25,endHour:13.75,enabled:!0},{id:"sch-night",name:"夜间值守巡检与非必要回路关闭",windowLabel:`每日 ｜ ${r.calendar.nightGuardStart} – 次日 ${r.calendar.nightGuardEnd}`,scope:"E7F 非实验室区域",ossManaged:!1,startHour:21.5,endHour:6.5,enabled:!0}],Z=t.subscribeFloorEvents(Te.floorId,async Me=>{Me.type==="control.receipt.updated"&&y?.batchId===Me.batchId&&(y=await t.getControlBatch(Me.batchId),ae())});function ae(){const Me=L.trim().toLowerCase(),je=Me?v.filter(x=>`${x.name} ${x.description}`.toLowerCase().includes(Me)):v,z=r.rules.filter(x=>xl.has(x.category)),Q=$==="all"?z:$==="cbm"?[]:z.filter(x=>x.category===$),fe=$==="all"||$==="cbm",P=U==="issues"?ce.filter(x=>x.status!=="verified"):ce,G=ln.find(x=>x.id===b)??ln[1],w=n.scope.canControlDevices,C=n.scope.canEditScenes,B=n.scope.canEditSettings,V=n.scope.activeOverrides.find(x=>x.module==="settings"&&x.status==="active");e.innerHTML=`
      <div class="pacom-shell" style="position:relative;">
        <header class="pacom-header">
          <div class="pacom-header-top">
            <div class="pacom-title-group">
              <h1 class="pacom-title">场景</h1>
              ${Yt({tree:d,session:n,scope:o,isOpen:l,searchKeyword:u})}
            </div>

            <div class="pacom-header-meta">
              ${f==="rules"?B?V?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>':""}
              <button type="button" class="pacom-badge ${ie.length>0?"pacom-badge--warning":"pacom-badge--online"}" style="border:0; cursor:pointer; height:26px; padding:0 10px;" data-toggle-overrides="1" title="安全优先级：人工覆盖 > 快捷场景 > 条件联动 > 排程与节能">
                ${ie.length>0?`人工覆盖中：${ie.length} 台 ${X("chevron-down",12)}`:`全部自动托管 ${X("check",12)}`}
              </button>
              <button type="button" class="pacom-btn ${c?"pacom-btn--primary":""}" data-toggle-cmdlog="1">执行日志（${ce.length}）</button>
              ${f==="manual"?`<button class="pacom-btn pacom-btn--primary" data-toggle-create="1" ${C?"":"disabled"}>${I?"收起表单":"+ 新建场景"}</button>`:f==="schedule_oss"?'<button class="pacom-btn" data-go-settings="1">调整工作日历 →</button>':""}
            </div>
          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="场景分类">
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${f==="manual"}" data-scene-tab="manual">快捷场景（${v.length}）</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${f==="schedule_oss"}" data-scene-tab="schedule_oss">排程与节能</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${f==="rules"}" data-scene-tab="rules">条件联动（${z.length+xe.length}）</button>
          </nav>
        </header>

        ${h?`
            <div class="pacom-briefing-pop" style="width:380px;" role="dialog" aria-label="人工覆盖设备管理">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <div>
                  <strong style="font-size:14px; font-weight:500;">人工覆盖中设备（${ie.length}）</strong>
                  <div class="pacom-row-sub">自动排程与节能策略已暂停，释放后恢复托管</div>
                </div>
                <button type="button" class="pacom-drawer-close" data-toggle-overrides="1" aria-label="关闭">${X("x",16)}</button>
              </div>
              ${ie.length===0?'<div class="pacom-info-banner">当前无人工覆盖设备，所有可控设备均按自动策略运行。</div>':ie.map(x=>`
                        <div class="pacom-receipt-item">
                          <div>
                            <div style="font-weight:500; font-size:13px;">${a(x.name)}</div>
                            <div class="pacom-row-sub">${a(x.reason)}</div>
                          </div>
                          <button type="button" class="pacom-btn" data-release-one="${a(x.id)}" ${w?"":"disabled"}>恢复自动</button>
                        </div>`).join("")}
              ${ie.length>0?`<button type="button" class="pacom-btn pacom-btn--primary" data-release-all-overrides="1" ${w?"":"disabled"}>一键全部恢复自动策略</button>`:""}
            </div>`:""}

        ${c?`
            <aside class="pacom-drawer-side" role="dialog" aria-label="策略指令执行流水">
              <div style="padding:14px 18px; border-bottom:var(--hw) solid var(--pacom-border-subtle); display:flex; justify-content:space-between; align-items:center; gap:8px;">
                <div>
                  <strong style="font-size:15px; font-weight:500;">策略执行日志（Viewing Commands）</strong>
                  <div class="pacom-row-sub">自动排程、联动与场景下发的实时回读流水</div>
                </div>
                <button type="button" class="pacom-drawer-close" data-toggle-cmdlog="1" aria-label="关闭执行日志">${X("x",16)}</button>
              </div>
              <div style="padding:10px 18px; border-bottom:var(--hw) solid var(--pacom-border-subtle); display:flex; justify-content:space-between; align-items:center;">
                <div class="pacom-tabs">
                  <button class="pacom-tab" aria-selected="${U==="all"}" data-log-filter="all">全部（${ce.length}）</button>
                  <button class="pacom-tab" aria-selected="${U==="issues"}" data-log-filter="issues">异常与被覆盖</button>
                </div>
                <span class="pacom-row-sub">共 ${P.length} 条</span>
              </div>
              <div style="flex:1; overflow-y:auto; padding:12px 18px; display:flex; flex-direction:column; gap:8px;">
                ${P.map(x=>`
                    <div class="pacom-receipt-item" style="align-items:flex-start;">
                      <div style="display:flex; flex-direction:column; gap:2px;">
                        <div style="display:flex; align-items:center; gap:6px;">
                          <strong style="font-size:13px;">${a(x.device)}</strong>
                          <span class="pacom-badge pacom-badge--neutral">${a(x.source)}</span>
                        </div>
                        <span class="pacom-row-sub">${a(x.action)} ｜ ${a(x.at)}</span>
                      </div>
                      <span class="pacom-badge ${x.status==="verified"?"pacom-badge--online":x.status==="overridden"?"pacom-badge--warning":"pacom-badge--critical"}">
                        ${x.status==="verified"?"回读确认":x.status==="overridden"?"覆盖跳过":"回读超时"}
                      </span>
                    </div>`).join("")}
              </div>
            </aside>`:""}

        <div class="pacom-content-page" style="padding:6px 4px 28px;">
          ${F?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${a(F)}</span></div>`:""}
          ${j?`<div class="pacom-alert-banner">${a(j)}</div>`:""}

          ${f==="manual"?`
              ${y?`
                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <div style="display:flex; align-items:center; gap:8px;">
                        <h2 class="pacom-section-title">最近执行逐设备回执</h2>
                        <span class="pacom-badge pacom-badge--accent">批次 ${a(y.batchId)}</span>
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
                            ${y.receipts.map(x=>`
                                <tr>
                                  <td><code style="font-size:12px;">${a(x.deviceId)}</code></td>
                                  <td>${a(x.command)}</td>
                                  <td>${a(String(x.targetValue))}${x.errorMessage?`<div class="pacom-row-sub" style="color:var(--pacom-status-critical);">${a(x.errorMessage)}</div>`:""}</td>
                                  <td>
                                    <span class="pacom-badge ${x.status==="verified_success"?"pacom-badge--online":x.status==="timeout"?"pacom-badge--critical":"pacom-badge--accent"}">${a(x.status)}</span>
                                  </td>
                                </tr>`).join("")}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </section>`:""}

              ${I?`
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
                          <span class="pacom-setting-title">联动动作列表（${re.length} 条）</span>
                          <button type="button" class="pacom-btn" data-add-draft-action="1">+ 添加动作行</button>
                        </div>
                        ${re.map((x,Y)=>`
                            <div style="display:grid; grid-template-columns:1.2fr 1fr 110px auto; gap:8px; align-items:center;">
                              <select class="pacom-select" name="draftDevice-${Y}" data-draft-dev="${Y}" aria-label="目标设备">
                                ${m.map(N=>`<option value="${a(N.id)}" ${N.id===x.deviceId?"selected":""}>${a(N.name)}</option>`).join("")}
                              </select>
                              <select class="pacom-select" name="draftCommand-${Y}" data-draft-cmd="${Y}" aria-label="执行指令">
                                <option value="lighting.dimming" ${x.command==="lighting.dimming"?"selected":""}>照明调光 (%)</option>
                                <option value="lighting.power" ${x.command==="lighting.power"?"selected":""}>照明开关 (true/false)</option>
                                <option value="hvac.setpoint" ${x.command==="hvac.setpoint"?"selected":""}>空调设温 (°C)</option>
                              </select>
                              <input class="pacom-input" name="draftTargetValue-${Y}" data-draft-val="${Y}" value="${a(x.targetValue)}" placeholder="目标值" aria-label="目标值" />
                              <button type="button" class="pacom-btn pacom-btn--ghost" data-del-draft-action="${Y}" ${re.length<=1?"disabled":""}>移除</button>
                            </div>`).join("")}
                      </div>
                      <div class="pacom-setting-row" style="justify-content:flex-end;">
                        <button class="pacom-btn" type="button" data-toggle-create="1">取消</button>
                        <button class="pacom-btn pacom-btn--primary" type="submit" ${C?"":"disabled"}>保存场景</button>
                      </div>
                    </form>
                  </section>`:""}

              <div class="pacom-table-toolbar" style="padding:0; border:0;">
                <input class="pacom-input" name="sceneSearch" style="max-width:300px;" data-scene-search placeholder="搜索快捷场景名称或说明…" value="${a(L)}" aria-label="搜索快捷场景" />
                <span class="pacom-row-sub">共 ${je.length} 个一键场景</span>
              </div>

              <div style="display:grid; grid-template-columns:repeat(auto-fill,minmax(320px,1fr)); gap:14px;">
                ${je.length===0?'<div class="pacom-card" style="grid-column:1/-1;"><div class="pacom-empty-state"><strong>暂无匹配场景</strong><span>可清空搜索条件或点击右上角新建快捷场景。</span></div></div>':je.map(x=>{const Y=Sl(x),N=x.actions.slice(0,3).map(Ie=>{const Ve=m.find(be=>be.id===Ie.deviceId)?.name.replace(/^东侧实验区\s*|^西侧办公区\s*/,"")??Ie.deviceId,O=Ie.command==="lighting.dimming"?`亮度 ${Ie.targetValue}%`:Ie.command==="hvac.setpoint"?`设温 ${Ie.targetValue}°C`:Ie.targetValue?"开启":"关闭";return`<span class="pacom-badge pacom-badge--neutral">${a(Ve)} → ${a(O)}</span>`}).join("");return`
                            <section class="pacom-card" style="gap:10px;">
                              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                                <strong style="font-size:15px; font-weight:500;">${a(x.name)}</strong>
                                <div style="display:flex; gap:4px; flex-wrap:wrap;">
                                  ${Y.map(Ie=>`<span class="pacom-badge pacom-badge--accent">${a(Ie)}</span>`).join("")}
                                  <span class="pacom-badge pacom-badge--neutral">${x.actions.length} 动作</span>
                                </div>
                              </div>
                              <p style="margin:0; font-size:13px; color:var(--pacom-text-secondary); line-height:20px;">${a(x.description)}</p>
                              <div style="display:flex; gap:6px; flex-wrap:wrap;">${N}</div>
                              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle); margin-top:auto;">
                                <div class="pacom-row-sub">
                                  最近执行：${a(x.lastExecutedAt?x.lastExecutedAt.slice(5,16).replace("T"," "):"尚未执行")}
                                </div>
                                <button class="pacom-btn pacom-btn--primary" data-exec-scene="${a(x.id)}" ${w?"":"disabled"}>一键执行</button>
                              </div>
                            </section>`}).join("")}
              </div>`:f==="schedule_oss"?`
                <div class="pacom-kpi-strip pacom-kpi-strip--3" role="region" aria-label="优化启停运行状态">
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">当前优化启停模式</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${G.title}</div>
                    <span class="pacom-kpi-delta">${G.estSaving}</span>
                  </div>
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">明日预测预启动时刻</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${G.predictedStart}</div>
                    <span class="pacom-kpi-delta">结合室外气象与热惯性动态计算</span>
                  </div>
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">本周累计节省运行工时</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${G.savedHours}</div>
                    <span class="pacom-kpi-delta">当前人工覆盖挂起：${ie.length} 台</span>
                  </div>
                </div>

                <section class="pacom-section">
                  <div class="pacom-section-head">
                    <h2 class="pacom-section-title">智能启停节能策略（OSS）</h2>
                    <span class="pacom-row-sub">作用于下方标记为「OSS 托管」的排程</span>
                  </div>
                  <div class="pacom-mode-grid">
                    ${ln.map(x=>`
                      <button type="button" class="pacom-mode-card" aria-pressed="${b===x.id}" data-oss-mode="${x.id}" ${w?"":"disabled"}>
                        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                          <strong style="font-size:15px; font-weight:500;">${x.title}</strong>
                          <span class="pacom-badge ${b===x.id?"pacom-badge--online":"pacom-badge--neutral"}">${b===x.id?"当前生效":x.badge}</span>
                        </div>
                        <span class="pacom-setting-desc">${x.desc}</span>
                        <span class="pacom-row-sub" style="margin-top:4px; color:var(--pacom-text-primary); font-weight:500;">${x.estSaving}</span>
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
                          ${le.map(x=>`
                              <tr>
                                <td>
                                  <div style="font-weight:500; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                    <span>${a(x.name)}</span>
                                    ${x.ossManaged?'<span class="pacom-badge pacom-badge--accent">OSS 托管</span>':""}
                                  </div>
                                  <div class="pacom-row-sub">${a(x.windowLabel)}</div>
                                </td>
                                <td>${kl(x.startHour,x.endHour,x.enabled)}</td>
                                <td><span class="pacom-row-sub">${a(x.scope)}</span></td>
                                <td>
                                  <div style="display:flex; justify-content:flex-end; align-items:center; gap:8px;">
                                    <span class="pacom-row-sub">${x.enabled?"已启用":"已暂停"}</span>
                                    <button
                                      type="button"
                                      class="pacom-switch"
                                      role="switch"
                                      aria-checked="${x.enabled}"
                                      aria-label="切换排程 ${a(x.name)}"
                                      data-toggle-schedule="${a(x.id)}"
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
                </section>`:`
                <section class="pacom-section">
                  <div class="pacom-section-head">
                    <h2 class="pacom-section-title">事件、传感联动与工时维保规则（IF → THEN / CBM）</h2>
                    <div class="pacom-count-pills" role="group" aria-label="按系统筛选规则">
                      ${["all","lighting","hvac","alarm_rules","cbm"].map(x=>{const Y=x==="all"?"全部":Lo[x]??x,N=x==="all"?z.length+xe.length:x==="cbm"?xe.length:z.filter(Ie=>Ie.category===x).length;return`
                            <button type="button" class="pacom-count-pill" aria-pressed="${$===x}" data-rule-cat="${x}">
                              <span>${Y}</span><span class="pacom-count-num">${N}</span>
                            </button>`}).join("")}
                    </div>
                  </div>
                  <div class="pacom-settings-card">
                    ${Q.map(x=>{const Y=W===x.id;return`
                          <div class="pacom-setting-row" style="flex-direction:column; align-items:stretch; gap:10px;">
                            <div style="display:flex; align-items:center; justify-content:space-between; gap:16px; flex-wrap:wrap;">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">
                                  <span class="pacom-badge pacom-badge--accent">${a(Lo[x.category]??x.category)}</span>
                                  <span>${a(x.name)}</span>
                                  <span class="pacom-badge pacom-badge--neutral">v${x.version}</span>
                                </span>
                                <span class="pacom-setting-desc">${a(x.summary)} ｜ 范围：${a(x.scopeLabel)} ｜ 回执：${a(x.receiptSummary??"已同步")}</span>
                              </div>
                              <div class="pacom-setting-control">
                                <button type="button" class="pacom-btn pacom-btn--ghost" data-expand-rule="${a(x.id)}">${Y?"收起逻辑":"查看逻辑"}</button>
                                <span class="pacom-row-sub">${x.enabled?"已启用":"已停用"}</span>
                                <button
                                  type="button"
                                  class="pacom-switch"
                                  role="switch"
                                  aria-checked="${x.enabled?"true":"false"}"
                                  aria-label="切换 ${a(x.name)}"
                                  data-toggle-strategy-rule="${a(x.id)}"
                                  data-rule-ver="${x.version}"
                                  data-rule-next="${!x.enabled}"
                                  ${B?"":"disabled"}
                                >
                                  <span class="pacom-switch-thumb"></span>
                                </button>
                              </div>
                            </div>
                            ${Y?`
                                <div class="pacom-control-box" style="gap:6px; font-size:12px;">
                                  <div><strong>IF 触发条件：</strong>${x.category==="hvac"?"室外气象/室内 CO₂ 连续 10 分钟超出舒适基线":x.category==="lighting"?"功能区连续 15 分钟无人占用且照度 > 350 lx":"监测点连续 3 个心跳周期越限或断流"}</div>
                                  <div><strong>THEN 执行动作：</strong>自动下发边界内节能指令并等待网关逐设备回读（人工覆盖状态自动跳过）</div>
                                  <div class="pacom-row-sub">作用范围：${a(x.scopeLabel)} ｜ 当前版本：v${x.version} ｜ 最近同步：${a(x.receiptSummary??"已同步")}</div>
                                </div>`:""}
                          </div>`}).join("")}
                    ${fe?xe.map(x=>{const Y=Math.min(100,Math.round(x.runtimeHours/x.thresholdHours*100));return`
                                <div class="pacom-setting-row">
                                  <div class="pacom-setting-meta" style="gap:6px;">
                                    <span class="pacom-setting-title">
                                      <span class="pacom-badge pacom-badge--online">工时维保 CBM</span>
                                      <span>${a(x.name)}</span>
                                      <span class="pacom-badge ${Y>=90?"pacom-badge--warning":"pacom-badge--neutral"}">${x.runtimeHours} / ${x.thresholdHours} h（${Y}%）</span>
                                    </span>
                                    <div class="pacom-progress-track" style="max-width:340px;">
                                      <div class="pacom-progress-fill" style="width:${Y}%; background:${Y>=90?"var(--pacom-status-warning)":"var(--pacom-status-online)"};"></div>
                                    </div>
                                    <span class="pacom-setting-desc">绑定设备：${a(x.equipment)} ｜ 上次重置：${a(x.lastReset)}</span>
                                  </div>
                                  <div class="pacom-setting-control">
                                    <span class="pacom-row-sub">${x.enabled?"监测中":"已停用"}</span>
                                    <button type="button" class="pacom-switch" role="switch" aria-checked="${x.enabled}" data-toggle-cbm="${a(x.id)}" aria-label="切换 ${a(x.name)}" ${B?"":"disabled"}>
                                      <span class="pacom-switch-thumb"></span>
                                    </button>
                                  </div>
                                </div>`}).join(""):""}
                  </div>
                </section>`}
        </div>
      </div>
    `,fa(e,{onToggle:()=>{l=!l,ae(),l&&e.querySelector("[data-global-space-search]")?.focus()},onSearch:x=>{u=x,ae();const Y=e.querySelector("[data-global-space-search]");Y&&(Y.focus(),Y.setSelectionRange(x.length,x.length))},onPick:x=>{o=x,l=!1,ae()}}),e.querySelectorAll("[data-scene-tab]").forEach(x=>{x.addEventListener("click",()=>{f=x.dataset.sceneTab??"manual",F="",ae()})}),e.querySelectorAll("[data-toggle-overrides]").forEach(x=>{x.addEventListener("click",()=>{h=!h,ae()})}),e.querySelector("[data-release-all-overrides]")?.addEventListener("click",()=>{w&&(ie=[],F="已释放全部人工覆盖设备，自动节能策略已恢复托管。",ae())}),e.querySelectorAll("[data-release-one]").forEach(x=>{x.addEventListener("click",()=>{if(!w)return;const Y=x.dataset.releaseOne;ie=ie.filter(N=>N.id!==Y),F="已恢复该设备的自动策略托管。",ae()})}),e.querySelectorAll("[data-toggle-cmdlog]").forEach(x=>{x.addEventListener("click",()=>{c=!c,ae()})}),e.querySelectorAll("[data-log-filter]").forEach(x=>{x.addEventListener("click",()=>{U=x.dataset.logFilter??"all",ae()})}),e.querySelector("[data-close-batch]")?.addEventListener("click",()=>{y=null,ae()}),e.querySelector("[data-go-settings]")?.addEventListener("click",()=>{window.location.hash="#settings"}),e.querySelectorAll("[data-oss-mode]").forEach(x=>{x.addEventListener("click",()=>{if(!w)return;const Y=x.dataset.ossMode;if(!Y)return;b=Y;const N=ln.find(Ie=>Ie.id===Y);F=`已切换至「${N?.title??Y}」模式（明日预测启动 ${N?.predictedStart??""}）。`,ae()})}),e.querySelectorAll("[data-toggle-schedule]").forEach(x=>{x.addEventListener("click",()=>{if(!w)return;const Y=x.dataset.toggleSchedule,N=le.find(Ie=>Ie.id===Y);N&&(N.enabled=!N.enabled,F=`排程「${N.name}」已${N.enabled?"恢复启用":"临时暂停"}。`,ae())})}),e.querySelectorAll("[data-rule-cat]").forEach(x=>{x.addEventListener("click",()=>{$=x.dataset.ruleCat??"all",ae()})}),e.querySelectorAll("[data-expand-rule]").forEach(x=>{x.addEventListener("click",()=>{const Y=x.dataset.expandRule??null;W=W===Y?null:Y,ae()})}),e.querySelectorAll("[data-toggle-cbm]").forEach(x=>{x.addEventListener("click",()=>{if(!B)return;const Y=xe.find(N=>N.id===x.dataset.toggleCbm);Y&&(Y.enabled=!Y.enabled,F=`工时维保规则「${Y.name}」已${Y.enabled?"启用":"停用"}。`,ae())})}),e.querySelectorAll("[data-toggle-strategy-rule]").forEach(x=>{x.addEventListener("click",async()=>{if(B){j="";try{await t.toggleRuntimeRule(x.dataset.toggleStrategyRule,x.dataset.ruleNext==="true",Number(x.dataset.ruleVer)),r=await t.getRuntimeSettings(Te.projectId),F="条件联动规则状态与版本回执已更新。",ae()}catch(Y){j=Y instanceof Error?Y.message:String(Y),ae()}}})}),e.querySelectorAll("[data-toggle-create]").forEach(x=>{x.addEventListener("click",()=>{!C&&!I||(I=!I,ae())})}),e.querySelector("[data-add-draft-action]")?.addEventListener("click",()=>{C&&(re.push({deviceId:m[0]?.id??"dev-e7f-lt-01",command:"lighting.dimming",targetValue:"50"}),ae())}),e.querySelectorAll("[data-del-draft-action]").forEach(x=>{x.addEventListener("click",()=>{if(!C)return;const Y=Number(x.dataset.delDraftAction);re.length>1&&(re.splice(Y,1),ae())})}),e.querySelectorAll("[data-draft-dev]").forEach(x=>{x.addEventListener("change",()=>{if(!C)return;const Y=re[Number(x.dataset.draftDev)];Y&&(Y.deviceId=x.value)})}),e.querySelectorAll("[data-draft-cmd]").forEach(x=>{x.addEventListener("change",()=>{if(!C)return;const Y=re[Number(x.dataset.draftCmd)];Y&&(Y.command=x.value)})}),e.querySelectorAll("[data-draft-val]").forEach(x=>{x.addEventListener("change",()=>{if(!C)return;const Y=re[Number(x.dataset.draftVal)];Y&&(Y.targetValue=x.value)})}),e.querySelector("[data-scene-search]")?.addEventListener("input",x=>{const Y=x.currentTarget,N=Y.selectionStart??Y.value.length;L=Y.value,ae();const Ie=e.querySelector("[data-scene-search]");Ie&&(Ie.focus(),Ie.setSelectionRange(N,N))}),e.querySelectorAll("[data-exec-scene]").forEach(x=>{x.addEventListener("click",async()=>{if(!w)return;j="";const Y=v.find(N=>N.id===x.dataset.execScene);try{y=await t.executeScene(x.dataset.execScene),v=await t.listScenes(Te.floorId),ce.unshift({id:`cmd-${Date.now()}`,at:"刚刚",source:"快捷场景",device:Y?.name??"E7F 场景",action:`${y.receipts.length} 台设备联动下发`,status:"verified"}),ae()}catch(N){j=N instanceof Error?N.message:String(N),ae()}})}),e.querySelector('[data-role="new-scene-form"]')?.addEventListener("submit",async x=>{if(x.preventDefault(),!C)return;const Y=new FormData(x.currentTarget);try{await t.createScene({projectId:Te.projectId,floorId:Te.floorId,name:String(Y.get("name")??""),description:String(Y.get("description")??""),actions:re.map(N=>({deviceId:N.deviceId,command:N.command,targetValue:N.targetValue==="true"?!0:N.targetValue==="false"?!1:Number(N.targetValue)||50}))}),v=await t.listScenes(Te.floorId),I=!1,F=`快捷场景已保存（共绑定 ${re.length} 条联动动作）。`,ae()}catch(N){j=N instanceof Error?N.message:String(N),ae()}})}ae(),window.addEventListener("hashchange",()=>Z(),{once:!0})}const Mo={calendar:{label:"工作时间",icon:"calendar",subtitle:"配置工作日作息时段、夜间值守窗口、法定节假日跳过与特殊例外日期。"},energy_weather:{label:"能耗计费",icon:"zap",subtitle:"维护室外气象数据源、计费与能效面积、电价计费模式及区域电网碳排放因子。"},guardrails:{label:"控制参数",icon:"shield-check",subtitle:"设定空调温区安全限值、人工覆盖自动释放时长、指令回读超时及默认参数模板。"},notifications:{label:"消息通知",icon:"bell",subtitle:"管理每日晨间简报、夜间静默免打扰、按工作组分流推送及超时自动派单规则。"}};function Bn(e,t){return e.length===0?'<div class="pacom-empty-state"><strong>暂无关联策略项</strong><span>当前分类下尚未绑定后台规则。</span></div>':e.map(n=>`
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
      </div>`).join("")}async function El(e,t,n){let o="calendar",l=ba(),u=!1,d="";const[v,r]=await Promise.all([t.getSpatialTree(),t.getRuntimeSettings(Te.projectId)]);let m=r,f=m.calendar.workdayStart,b=m.calendar.workdayEnd,$=m.calendar.nightGuardStart,y=m.calendar.nightGuardEnd,L=!0,I=[];const h=[{id:"sd-1",date:"2026-11-28",label:"实验室周末科研加班",mode:"保持工作日工况"}];let c="flat";const U={weatherSource:"guanzhou_station",billingArea:"34656.3",tariffYuan:"0.86",tariffPeak:"1.18",tariffFlat:"0.78",tariffValley:"0.36",carbonFactor:"0.5271"},W={minTemp:"20",maxTemp:"27",overrideAutoRelease:"4h",readbackTimeoutSec:"10"},F={enabled:!0,delayMin:"15",defaultGroup:"暖通运维组",deduplicate:!0},j={dailyDigest:!0,dailyDigestTime:"08:30",quietHours:!0},ie=[{id:"nr-1",groupName:"暖通运维组",scope:"广实2号园 / E栋",severity:"严重与重要",channels:"短信 + 站内",enabled:!0},{id:"nr-2",groupName:"强电照明组",scope:"E栋 7F",severity:"仅严重告警",channels:"站内 + 邮件",enabled:!0},{id:"nr-3",groupName:"园区物业值班组",scope:"全园区",severity:"全部告警",channels:"站内横幅",enabled:!0}];let ce="",xe="";function re(){return`
      <aside class="pacom-unified-rail" aria-label="运行设置菜单">
        <div class="pacom-unified-group">
          ${["calendar","energy_weather","guardrails","notifications"].map(ae=>{const Me=Mo[ae];return`
                <button type="button" class="pacom-unified-item" aria-current="${o===ae}" data-stab="${ae}">
                  ${X(Me.icon,16)}
                  <span>${Me.label}</span>
                </button>`}).join("")}
        </div>
      </aside>
    `}function le(){const Z=n.scope.canEditSettings,ae=n.scope.activeOverrides.find(P=>P.module==="settings"&&P.status==="active"),Me=v.projects[0]?.name??"当前项目",je=m.rules.filter(P=>P.category==="weather_area"),z=m.rules.filter(P=>P.category==="metering_carbon"),Q=m.rules.filter(P=>P.category==="templates"),fe=Mo[o];e.innerHTML=`
      <div class="pacom-shell">
        <header class="pacom-header">
          <div class="pacom-header-top">
            <div class="pacom-title-group">
              <h1 class="pacom-title">运行设置</h1>
              ${Yt({tree:v,session:n,scope:l,maxGranularity:"project",isOpen:u,searchKeyword:d})}
            </div>
            <div class="pacom-header-meta">
              ${Z?ae?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>'}
            </div>
          </div>
        </header>

        <div class="pacom-unified-sheet">
          ${re()}
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head">
                <h2 class="pacom-unified-title">${fe.label}</h2>
                <p class="pacom-unified-subtitle">${fe.subtitle}</p>
              </div>
              ${ae?`<div class="pacom-banner pacom-banner--ok">
                      <div class="pacom-banner-text">
                        <span class="pacom-banner-title">临时提权生效中（运行设置 ｜ ${ae.durationHours}h）</span>
                        <span class="pacom-banner-sub">审批人：${a(ae.approvedBy)} ｜ 到期自动收回：${a(ae.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${a(ae.reason)}</span>
                      </div>
                    </div>`:""}
              ${ce?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${a(ce)}</span></div>`:""}
              ${xe?`<div class="pacom-alert-banner">${a(xe)}</div>`:""}

              ${o==="calendar"?`
                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">工作时间与夜间值守基准</h2>
                      <span class="pacom-badge pacom-badge--neutral">版本 v${m.calendar.version}</span>
                    </div>
                    <div class="pacom-settings-card">
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">工作日上班 / 下班时间</span>
                          <span class="pacom-setting-desc">驱动「场景 → 排程与节能」早间预冷及公区照明启停；晚于 21:30 将自动提示交叠冲突</span>
                        </div>
                        <div class="pacom-setting-control">
                          <input class="pacom-input" name="calWorkdayStart" style="width:116px;" type="time" data-cal-start value="${a(f)}" aria-label="工作日上班时间" ${Z?"":"disabled"} />
                          <span class="pacom-row-sub">至</span>
                          <input class="pacom-input" name="calWorkdayEnd" style="width:116px;" type="time" data-cal-end value="${a(b)}" aria-label="工作日下班时间" ${Z?"":"disabled"} />
                        </div>
                      </div>
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">夜间值守巡检窗口</span>
                          <span class="pacom-setting-desc">每日指定时段自动关停非实验区回路并切入值守温区</span>
                        </div>
                        <div class="pacom-setting-control">
                          <input class="pacom-input" name="calNightGuardStart" style="width:116px;" type="time" data-night-start value="${a($)}" aria-label="夜间值守开始" ${Z?"":"disabled"} />
                          <span class="pacom-row-sub">至次日</span>
                          <input class="pacom-input" name="calNightGuardEnd" style="width:116px;" type="time" data-night-end value="${a(y)}" aria-label="夜间值守结束" ${Z?"":"disabled"} />
                        </div>
                      </div>
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">自动跳过中国法定节假日</span>
                          <span class="pacom-setting-desc">节假日期间自动挂起工作日早间启动排程，避免无人空转耗能</span>
                        </div>
                        <div class="pacom-setting-control">
                          <span class="pacom-row-sub">${L?"已开启":"已关闭"}</span>
                          <button type="button" class="pacom-switch" role="switch" aria-checked="${L}" data-toggle-holiday="1" aria-label="自动跳过法定节假日" ${Z?"":"disabled"}>
                            <span class="pacom-switch-thumb"></span>
                          </button>
                        </div>
                      </div>
                      <div class="pacom-setting-row" style="justify-content:flex-end;">
                        <button class="pacom-btn" data-preview-impact="1">预览受影响规则</button>
                        <button class="pacom-btn pacom-btn--primary" data-save-cal="1" ${Z?"":"disabled"}>保存并校验版本</button>
                      </div>
                    </div>
                  </section>

                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">特殊例外日期（加班 / 接待覆盖默认日历）</h2>
                      <span class="pacom-row-sub">共 ${h.length} 条</span>
                    </div>
                    <div class="pacom-settings-card">
                      ${h.map(P=>`
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title"><span>${a(P.date)}</span><span class="pacom-badge pacom-badge--accent">${a(P.mode)}</span></span>
                              <span class="pacom-setting-desc">${a(P.label)}</span>
                            </div>
                            <button type="button" class="pacom-btn pacom-btn--ghost" data-del-sd="${a(P.id)}" ${Z?"":"disabled"}>移除</button>
                          </div>`).join("")}
                      <form data-add-sd-form class="pacom-setting-row" style="display:grid; grid-template-columns:145px 1fr 148px auto; gap:8px; align-items:center;">
                        <input class="pacom-input" name="date" type="date" required ${Z?"":"disabled"} />
                        <input class="pacom-input" name="label" placeholder="说明（如：重要接待日 / 实验加班）" required ${Z?"":"disabled"} />
                        <select class="pacom-select" name="mode" ${Z?"":"disabled"}>
                          <option value="保持工作日工况">保持工作日工况</option>
                          <option value="全天节能值守">全天节能值守</option>
                        </select>
                        <button class="pacom-btn" type="submit" ${Z?"":"disabled"}>+ 添加例外</button>
                      </form>
                    </div>
                  </section>

                  ${I.length>0?`
                      <section class="pacom-section">
                        <div class="pacom-section-head">
                          <h2 class="pacom-section-title">受影响的定时与夜间规则预览</h2>
                          <span class="pacom-row-sub">共 ${I.length} 条</span>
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
                                ${I.map(P=>`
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
                            <select class="pacom-select" name="energyWeatherSource" data-energy-field="weatherSource" aria-label="室外气象数据源" ${Z?"":"disabled"}>
                              <option value="guanzhou_station" ${U.weatherSource==="guanzhou_station"?"selected":""}>广州官洲气象站实况</option>
                              <option value="campus_sensor" ${U.weatherSource==="campus_sensor"?"selected":""}>园区屋顶自建气象站</option>
                            </select>
                          </div>
                        </div>
                        <div class="pacom-setting-row">
                          <div class="pacom-setting-meta">
                            <span class="pacom-setting-title">${a(Me)}计费与能效面积（m²）</span>
                            <span class="pacom-setting-desc">用于计算单位面积能耗（EUI，kWh/m²）</span>
                          </div>
                          <div class="pacom-setting-control">
                            <input class="pacom-input" name="energyBillingArea" style="width:150px;" type="number" step="0.1" data-energy-field="billingArea" value="${a(U.billingArea)}" aria-label="计费面积" ${Z?"":"disabled"} />
                          </div>
                        </div>
                        ${Bn(je,Z)}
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
                                <input class="pacom-input" name="energyTariffYuan" style="width:120px;" type="number" step="0.01" data-energy-field="tariffYuan" value="${a(U.tariffYuan)}" aria-label="综合电价" ${Z?"":"disabled"} />
                              </div>
                            </div>`:`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">峰 / 平 / 谷分时电价（元 / kWh）</span>
                                <span class="pacom-setting-desc">峰段 10:00–12:00 / 14:00–19:00 ｜ 谷段 00:00–08:00，同步支撑峰谷负荷测算</span>
                              </div>
                              <div class="pacom-setting-control" style="gap:6px;">
                                <span class="pacom-row-sub">峰</span><input class="pacom-input" name="energyTariffPeak" style="width:74px;" type="number" step="0.01" data-energy-field="tariffPeak" value="${a(U.tariffPeak)}" aria-label="峰段电价" ${Z?"":"disabled"} />
                                <span class="pacom-row-sub">平</span><input class="pacom-input" name="energyTariffFlat" style="width:74px;" type="number" step="0.01" data-energy-field="tariffFlat" value="${a(U.tariffFlat)}" aria-label="平段电价" ${Z?"":"disabled"} />
                                <span class="pacom-row-sub">谷</span><input class="pacom-input" name="energyTariffValley" style="width:74px;" type="number" step="0.01" data-energy-field="tariffValley" value="${a(U.tariffValley)}" aria-label="谷段电价" ${Z?"":"disabled"} />
                              </div>
                            </div>`}
                        <div class="pacom-setting-row">
                          <div class="pacom-setting-meta">
                            <span class="pacom-setting-title">区域电网碳排放因子</span>
                            <span class="pacom-setting-desc">按所选电网最新公布系数自动换算 kgCO₂e</span>
                          </div>
                          <div class="pacom-setting-control">
                            <select class="pacom-select" name="energyCarbonFactor" data-energy-field="carbonFactor" aria-label="电网碳排放因子" ${Z?"":"disabled"}>
                              <option value="0.5271" ${U.carbonFactor==="0.5271"?"selected":""}>南方电网 0.5271 kgCO₂/kWh</option>
                              <option value="0.5703" ${U.carbonFactor==="0.5703"?"selected":""}>全国电网均值 0.5703 kgCO₂/kWh</option>
                            </select>
                          </div>
                        </div>
                        ${Bn(z,Z)}
                        <div class="pacom-setting-row" style="justify-content:flex-end;">
                          <button class="pacom-btn pacom-btn--primary" data-save-energy="1" ${Z?"":"disabled"}>保存口径参数</button>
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
                              <input class="pacom-input" name="guardMinTemp" style="width:72px;" type="number" data-guard-field="minTemp" value="${a(W.minTemp)}" aria-label="最低设定温度" ${Z?"":"disabled"} />
                              <span class="pacom-row-sub">至</span>
                              <input class="pacom-input" name="guardMaxTemp" style="width:72px;" type="number" data-guard-field="maxTemp" value="${a(W.maxTemp)}" aria-label="最高设定温度" ${Z?"":"disabled"} />
                              <span class="pacom-row-sub">°C</span>
                            </div>
                          </div>
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title">人工覆盖自动释放时长</span>
                              <span class="pacom-setting-desc">手动控设备进入「人工覆盖」后，到达时长自动交回自动策略，避免整周忘关</span>
                            </div>
                            <div class="pacom-setting-control">
                              <select class="pacom-select" name="guardOverrideAutoRelease" data-guard-field="overrideAutoRelease" aria-label="人工覆盖自动释放时长" ${Z?"":"disabled"}>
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
                              <input class="pacom-input" name="guardReadbackTimeoutSec" style="width:90px;" type="number" min="3" max="60" data-guard-field="readbackTimeoutSec" value="${a(W.readbackTimeoutSec)}" aria-label="回读超时阈值" ${Z?"":"disabled"} />
                              <span class="pacom-row-sub">秒</span>
                            </div>
                          </div>
                          <div class="pacom-setting-row" style="justify-content:flex-end;">
                            <button class="pacom-btn pacom-btn--primary" data-save-guard="1" ${Z?"":"disabled"}>保存控制参数</button>
                          </div>
                        </div>
                      </section>

                      <section class="pacom-section">
                        <div class="pacom-section-head">
                          <h2 class="pacom-section-title">标准设备参数模板</h2>
                          <span class="pacom-row-sub">新设备入网时一键套用统一控制口径</span>
                        </div>
                        <div class="pacom-settings-card">
                          ${Bn(Q,Z)}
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
                              <input class="pacom-input" name="dailyDigestTime" style="width:116px;" type="time" data-digest-time value="${a(j.dailyDigestTime)}" aria-label="每日简报发送时间" ${Z?"":"disabled"} />
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${j.dailyDigest}" data-notify-key="dailyDigest" aria-label="每日运行简报" ${Z?"":"disabled"}>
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
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${j.quietHours}" data-notify-key="quietHours" aria-label="夜间静默免打扰" ${Z?"":"disabled"}>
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
                              <input class="pacom-input" name="autoWoDelayMin" style="width:72px;" type="number" data-auto-wo="delayMin" value="${a(F.delayMin)}" aria-label="自动派单延迟分钟数" ${Z?"":"disabled"} />
                              <span class="pacom-row-sub">分钟</span>
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${F.enabled}" data-toggle-autowo="enabled" aria-label="开启严重告警自动转工单" ${Z?"":"disabled"}>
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
                              <select class="pacom-select" name="autoWoDefaultGroup" data-auto-wo="defaultGroup" aria-label="默认处理组" ${Z?"":"disabled"}>
                                <option value="暖通运维组" ${F.defaultGroup==="暖通运维组"?"selected":""}>暖通运维组</option>
                                <option value="强电照明组" ${F.defaultGroup==="强电照明组"?"selected":""}>强电照明组</option>
                                <option value="园区物业值班组" ${F.defaultGroup==="园区物业值班组"?"selected":""}>园区物业值班组</option>
                              </select>
                              <span class="pacom-row-sub">防重</span>
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${F.deduplicate}" data-toggle-autowo="deduplicate" aria-label="已有未结工单不重复建单" ${Z?"":"disabled"}>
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
                                ${ie.map(P=>`
                                    <tr>
                                      <td><strong>${a(P.groupName)}</strong></td>
                                      <td>${a(P.scope)}</td>
                                      <td><span class="pacom-badge pacom-badge--neutral">${a(P.severity)}</span></td>
                                      <td><span class="pacom-badge pacom-badge--accent">${a(P.channels)}</span></td>
                                      <td style="text-align:right;">
                                        <button type="button" class="pacom-switch" role="switch" aria-checked="${P.enabled}" data-toggle-nr="${a(P.id)}" aria-label="切换 ${a(P.groupName)} 通知规则" ${Z?"":"disabled"}>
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
    `,fa(e,{onToggle:()=>{u=!u,le(),u&&e.querySelector("[data-global-space-search]")?.focus()},onSearch:P=>{d=P,le();const G=e.querySelector("[data-global-space-search]");G&&(G.focus(),G.setSelectionRange(P.length,P.length))},onPick:P=>{l=P,u=!1,le()}}),e.querySelectorAll("[data-stab]").forEach(P=>{P.addEventListener("click",()=>{o=P.dataset.stab??"calendar",ce="",xe="",le()})}),e.querySelector("[data-toggle-holiday]")?.addEventListener("click",()=>{Z&&(L=!L,ce=`法定节假日自动跳过已${L?"开启":"关闭"}。`,le())}),e.querySelector("[data-night-start]")?.addEventListener("change",P=>{Z&&($=P.currentTarget.value)}),e.querySelector("[data-night-end]")?.addEventListener("change",P=>{Z&&(y=P.currentTarget.value)}),e.querySelector("[data-add-sd-form]")?.addEventListener("submit",P=>{if(P.preventDefault(),!Z)return;const G=new FormData(P.currentTarget);h.push({id:`sd-${Date.now()}`,date:String(G.get("date")??""),label:String(G.get("label")??""),mode:String(G.get("mode")??"保持工作日工况")}),ce="已添加特殊例外日期，当日自动覆盖默认节假日排程。",le()}),e.querySelectorAll("[data-del-sd]").forEach(P=>{P.addEventListener("click",()=>{if(!Z)return;const G=h.findIndex(w=>w.id===P.dataset.delSd);G>=0&&h.splice(G,1),le()})}),e.querySelectorAll("[data-tariff-mode]").forEach(P=>{P.addEventListener("click",()=>{c=P.dataset.tariffMode??"flat",le()})}),e.querySelectorAll("[data-energy-field]").forEach(P=>{P.addEventListener("change",()=>{if(!Z)return;const G=P.dataset.energyField;G&&(U[G]=P.value)})}),e.querySelector("[data-save-energy]")?.addEventListener("click",()=>{Z&&(ce=c==="flat"?`能耗计费与气象口径已保存（面积 ${U.billingArea} m² ｜ 综合电价 ¥${U.tariffYuan}/kWh ｜ 因子 ${U.carbonFactor}）。`:`峰平谷分时电价已保存（峰 ¥${U.tariffPeak} / 平 ¥${U.tariffFlat} / 谷 ¥${U.tariffValley}）。`,le())}),e.querySelectorAll("[data-guard-field]").forEach(P=>{P.addEventListener("change",()=>{if(!Z)return;const G=P.dataset.guardField;G&&(W[G]=P.value)})}),e.querySelector("[data-save-guard]")?.addEventListener("click",()=>{Z&&(ce=`控制保护参数已保存（温区 ${W.minTemp}–${W.maxTemp}°C ｜ 超时 ${W.readbackTimeoutSec}s）。`,le())}),e.querySelectorAll("[data-auto-wo]").forEach(P=>{P.addEventListener("change",()=>{if(!Z)return;const G=P.dataset.autoWo;G&&(F[G]=P.value),ce="超时自动派单配置已更新。",le()})}),e.querySelectorAll("[data-toggle-autowo]").forEach(P=>{P.addEventListener("click",()=>{if(!Z)return;const G=P.dataset.toggleAutowo;G&&(F[G]=!F[G],ce="自动派单保护策略已更新。",le())})}),e.querySelector("[data-digest-time]")?.addEventListener("change",P=>{Z&&(j.dailyDigestTime=P.currentTarget.value,ce=`每日晨间简报发送时刻已更新为 ${j.dailyDigestTime}。`,le())}),e.querySelectorAll("[data-notify-key]").forEach(P=>{P.addEventListener("click",()=>{if(!Z)return;const G=P.dataset.notifyKey;G&&(j[G]=!j[G],ce="消息通知偏好已更新。",le())})}),e.querySelectorAll("[data-toggle-nr]").forEach(P=>{P.addEventListener("click",()=>{if(!Z)return;const G=ie.find(w=>w.id===P.dataset.toggleNr);G&&(G.enabled=!G.enabled,ce=`工作组「${G.groupName}」的分流推送规则已${G.enabled?"启用":"停用"}。`,le())})}),e.querySelector("[data-cal-start]")?.addEventListener("change",P=>{Z&&(f=P.currentTarget.value)}),e.querySelector("[data-cal-end]")?.addEventListener("change",P=>{Z&&(b=P.currentTarget.value)}),e.querySelector("[data-preview-impact]")?.addEventListener("click",async()=>{xe="";try{I=await t.previewCalendarImpact(Te.projectId,f,b),le()}catch(P){xe=P instanceof Error?P.message:String(P),le()}}),e.querySelector("[data-save-cal]")?.addEventListener("click",async()=>{if(Z){xe="";try{const P=await t.saveWorkCalendar(Te.projectId,f,b,m.calendar.version);m={...m,calendar:{...P,nightGuardStart:$,nightGuardEnd:y}},ce=`工作时间配置已保存至 v${P.version}（工作日 ${P.workdayStart}–${P.workdayEnd} ｜ 夜间值守 ${$}–${y}）`,I=[],le()}catch(P){xe=P instanceof Error?P.message:String(P),le()}}}),e.querySelectorAll("[data-toggle-rule]").forEach(P=>{P.addEventListener("click",async()=>{if(Z){xe="";try{await t.toggleRuntimeRule(P.dataset.toggleRule,P.dataset.ruleNext==="true",Number(P.dataset.ruleVer)),m=await t.getRuntimeSettings(Te.projectId),ce="策略状态与版本回执已更新。",le()}catch(G){xe=G instanceof Error?G.message:String(G),le()}}})})}le()}const Fo="pacom.web.sidebar.collapsed",jl=`<svg class="pacom-logo-wordmark" role="img" aria-label="PACOM" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 50">
  <path fill="#202a44" d="M45,17C45,7.61,37.39,0,28,0H0l5,10h23c3.87,0,7,3.13,7,7s-3.13,7-7,7H0v26h10v-16h18c9.39,0,17-7.61,17-17Z"/>
  <polygon fill="#202a44" points="32.25 50 43.66 50 59.75 20.75 75.84 50 87.25 50 59.75 0 32.25 50"/>
  <polygon fill="#202a44" points="208.59 0 192.5 29.25 176.41 0 165 0 192.5 50 210 18.18 210 50 220 50 220 0 208.59 0"/>
  <path fill="#202a44" d="M146.75,0c-13.81,0-25,11.19-25,25s11.19,25,25,25,25-11.19,25-25S160.56,0,146.75,0ZM146.75,40c-8.28,0-15-6.72-15-15s6.72-15,15-15,15,6.72,15,15-6.72,15-15,15Z"/>
  <path fill="#202a44" d="M105.25,40c-8.28,0-15-6.72-15-15s6.72-15,15-15c6.06,0,11.44,2.36,14.81,6.01,1.16-3.28,2.94-6.26,5.19-8.82-5.15-4.45-12.21-7.19-20-7.19-13.81,0-25,11.19-25,25s11.19,25,25,25c7.79,0,14.85-2.74,20-7.19-2.25-2.56-4.03-5.54-5.19-8.82-3.37,3.65-8.75,6.01-14.81,6.01Z"/>
</svg>`,Un=[{id:"home",label:"首页",icon:"building-2"},{id:"analysis",label:"数据分析",icon:"chart-column"},{id:"alarms",label:"告警工单",icon:"triangle-alert"},{id:"scenes",label:"场景",icon:"sparkles"},{id:"settings",label:"运行设置",icon:"settings-2"},{id:"deployment",label:"系统部署",icon:"network"}],Vn=Object.fromEntries([...Un.map(e=>[e.id,e.label]),["account","机构与账户"]]);function Pn(){const e=window.location.hash.replace(/^#\/?/,"").split("?")[0]??"";return e in Vn?e:"home"}function ot(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}const Ca=new WeakMap;function _l(e){Ca.get(e)?.()}async function Ol(e,t,n,o){Ca.get(e)?.(),e.classList.remove("bare-login");let l=n,u=Pn(),d=localStorage.getItem(Fo)==="1";const v=window.matchMedia("(max-width: 850px)");let r=!1,m=!1,f=!1,b=await t.listOrganizations?.()??[{id:"org-gzlab",name:"广州国家实验室",projectCount:2}],$=t.getActiveOrganizationId?.()??b[0]?.id??"org-gzlab",y="",L=!1,I=null,h=0,c={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]};function U(O){return l.scope.visibleModules.includes(O)}U(u)||(u="home",window.location.hash="#home");function W(){return b.find(O=>O.id===$)??b[0]??{id:"org-gzlab",name:"广州国家实验室",projectCount:0}}function F(O){if(O.id==="org-gzlab")return'<span class="pacom-org-mark" aria-hidden="true"><img src="./media/gzlab-mark.svg" alt="" /></span>';const be=O.name.slice(0,1)||"机";return`<span class="pacom-pop-avatar" style="width:24px; height:24px; font-size:12px; border-radius:6px;" aria-hidden="true">${ot(be)}</span>`}async function j(){t.listOrganizations&&(b=await t.listOrganizations(),$=t.getActiveOrganizationId?.()??b[0]?.id??"org-gzlab")}let ie=0,ce=[],xe=new Map;async function re(){const O=++ie;ce=[],xe=new Map,c={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]};try{await j();const be=za(await t.getSpatialTree(),l.scope),Se=[],A=[],E=[],K=[],S=new Map,oe=[];for(let De=0;De<be.floors.length;De+=6){if(O!==ie)return;await Promise.all(be.floors.slice(De,De+6).map(async ze=>{const[de,Ze,tt,ut]=await Promise.all([t.getFloorDevices(ze.id).catch(()=>[]),t.listAlarms(ze.id).catch(()=>[]),t.listWorkOrders(ze.id).catch(()=>[]),t.listScenes(ze.id).catch(()=>[])]),Lt=be.buildings.find(et=>et.id===ze.buildingId),He=[be.projects.find(et=>et.id===Lt?.projectId)?.name,Lt?.name,ze.name].filter(Boolean).join(" / ");if(U("deployment")){const et="#deployment?sec=floors&floor="+encodeURIComponent(ze.id);ze.plan&&oe.push({id:ze.id,title:He+" · 楼层图",category:"图纸",hash:et});for(const _ of await t.listFloorDocs?.(ze.id).catch(()=>[])??[])oe.push({id:_.id,title:He+" · "+_.name,category:_.category,hash:et+"&tab=docs"})}for(const et of de)et.floorId===ze.id&&(!l.scope.allowedZoneIds?.length||l.scope.allowedZoneIds.includes(et.logicalZoneId??""))&&(Se.push(et),S.set(et.id,He));A.push(...Ze.filter(et=>et.floorId===ze.id)),E.push(...tt.filter(et=>et.floorId===ze.id)),K.push(...ut.filter(et=>et.floorId===ze.id))}))}if(O!==ie)return;ce=oe.sort((De,ze)=>De.title.localeCompare(ze.title,"zh-CN",{numeric:!0})),xe=S,c={devices:Se,zones:be.zones,alarms:A,workOrders:E,scenes:K},h=A.filter(De=>De.status==="active").length,G()}catch{}}function le(){const O=Un.filter(Se=>U(Se.id));let be=!1;return O.map(Se=>`
        ${(Se.id==="settings"||Se.id==="deployment")&&!be?(be=!0,'<div class="pacom-nav-group-title">配置</div>'):""}
        <button type="button" class="pacom-nav-item" data-route="${Se.id}" aria-current="${u===Se.id?"page":"false"}" aria-label="${Se.label}" title="${Se.label}">
          ${X(Se.icon,16,"pacom-nav-icon")}
          <span class="pacom-nav-label">${Se.label}</span>
          ${Se.id==="alarms"&&h>0?`<span class="pacom-nav-count" title="待处理告警 ${h} 条">${h}</span>`:""}
        </button>`).join("")}function Z(){const O=y.trim().toLowerCase(),be=Un.filter(de=>U(de.id)),Se=O?be.filter(de=>de.label.toLowerCase().includes(O)).slice(0,4):be,A=O?c.devices.filter(de=>`${de.name} ${de.id} ${de.category} ${xe.get(de.id)??""}`.toLowerCase().includes(O)).slice(0,5):c.devices.slice(0,3),E=O?c.zones.filter(de=>de.name.toLowerCase().includes(O)).slice(0,3):[],K=U("alarms")?O?c.alarms.filter(de=>`${de.title} ${de.message} ${de.id}`.toLowerCase().includes(O)).slice(0,4):c.alarms.filter(de=>de.status==="active").slice(0,2):[],S=U("alarms")?O?c.workOrders.filter(de=>`${de.title} ${de.id}`.toLowerCase().includes(O)).slice(0,3):[]:[],oe=U("scenes")?O?c.scenes.filter(de=>`${de.name} ${de.description}`.toLowerCase().includes(O)).slice(0,3):[]:[],De=U("deployment")?O?ce.filter(de=>`${de.title} ${de.category}`.toLowerCase().includes(O)).slice(0,4):ce.slice(0,2):[],ze=[];return A.length&&ze.push(`<div class="pacom-search-group">${O?"设备（首页）":"常用设备直达"}</div>`+A.map(de=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?floor=${encodeURIComponent(de.floorId)}&amp;device=${encodeURIComponent(de.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${ot(de.name)}<small class="pacom-row-sub" style="display:block">${ot(xe.get(de.id)??"")}</small></span><span class="pacom-badge ${de.connectivity==="online"?"pacom-badge--online":"pacom-badge--critical"}">${de.connectivity==="online"?"在线":"离线"}</span></button>`).join("")),E.length&&ze.push('<div class="pacom-search-group">功能区</div>'+E.map(de=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?zone=${encodeURIComponent(de.id)}"><span>${ot(de.name)}</span><span class="pacom-badge pacom-badge--neutral">区域</span></button>`).join("")),K.length&&ze.push(`<div class="pacom-search-group">${O?"告警":"待处理告警"}</div>`+K.map(de=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?alarm=${encodeURIComponent(de.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${ot(de.title)}</span><span class="pacom-badge pacom-badge--warning">${de.status==="active"?"待处理":"已确认"}</span></button>`).join("")),S.length&&ze.push('<div class="pacom-search-group">运维工单</div>'+S.map(de=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?wo=${encodeURIComponent(de.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${ot(de.title)}</span><span class="pacom-badge pacom-badge--accent">工单</span></button>`).join("")),oe.length&&ze.push('<div class="pacom-search-group">场景</div>'+oe.map(de=>`<button type="button" class="pacom-search-hit" data-search-hash="#scenes"><span>${ot(de.name)}</span><span class="pacom-badge pacom-badge--neutral">场景</span></button>`).join("")),De.length&&ze.push('<div class="pacom-search-group">图纸与工程文档</div>'+De.map(de=>`<button type="button" class="pacom-search-hit" data-search-hash="${de.hash}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${ot(de.title)}</span><span class="pacom-badge pacom-badge--neutral">${ot(de.category)}</span></button>`).join("")),Se.length&&ze.push('<div class="pacom-search-group">工作区</div>'+Se.map(de=>`<button type="button" class="pacom-search-hit" data-search-hash="#${de.id}"><span style="display:inline-flex; align-items:center; gap:8px;">${X(de.icon,14)}${ot(de.label)}</span><span class="pacom-badge pacom-badge--neutral">前往</span></button>`).join("")),ze.length?ze.join(""):`<div class="pacom-nav-empty">未找到与「${ot(y)}」匹配的设备、区域、告警、工单或图纸</div>`}function ae(O){O.querySelectorAll("[data-search-hash]").forEach(be=>{be.addEventListener("click",()=>{const Se=be.dataset.searchHash||"#home";L=!1,y="",z(),r=!1,window.location.hash===Se?(u=Pn(),$e(!0)):window.location.hash=Se})})}function Me(){L=!1,z();const O=v.matches&&!r?"mobile-menu-btn":"open-cmd";(I?.isConnected?I:e.querySelector(`[data-role="${O}"]`))?.focus(),I=null}function je(){const O=document.activeElement;I=O instanceof HTMLElement&&O!==document.body?O:null,m=!1,w(),L=!0,z()}function z(){if(e.querySelector('[data-role="cmd-scrim"]')?.remove(),!L)return;const O=document.createElement("div");O.className="pacom-cmd-scrim",O.dataset.role="cmd-scrim",O.innerHTML=`
      <div class="pacom-cmd-modal" role="dialog" aria-modal="true" aria-label="全局快速搜索">
        <div class="pacom-cmd-head">
          ${X("search",16)}
          <input class="pacom-cmd-input" name="cmdSearch" data-role="cmd-input" type="search" placeholder="搜索设备、空间、告警、工单、图纸或工作区…" value="${ot(y)}" autocomplete="off" />
          <kbd class="pacom-kbd">Esc</kbd>
        </div>
        <div class="pacom-cmd-body" data-role="cmd-body">
          ${Z()}
        </div>
      </div>
    `,e.appendChild(O),O.addEventListener("click",A=>{A.target===O&&Me()});const be=O.querySelector('[data-role="cmd-input"]'),Se=O.querySelector('[data-role="cmd-body"]');Se&&ae(Se),O.addEventListener("keydown",A=>{const E=Array.from(O.querySelectorAll("[data-search-hash]")),K=E.indexOf(document.activeElement);if(E.length&&(A.key==="ArrowDown"||A.key==="ArrowUp"))A.preventDefault(),E[A.key==="ArrowDown"?(K+1)%E.length:K<=0?E.length-1:K-1]?.focus();else if(A.key==="Tab"){const S=E.at(-1)??be;A.shiftKey&&document.activeElement===be?(A.preventDefault(),S?.focus()):!A.shiftKey&&document.activeElement===S&&(A.preventDefault(),be?.focus())}}),be?.focus(),be?.addEventListener("input",A=>{y=A.currentTarget.value,Se&&(Se.innerHTML=Z(),ae(Se))})}function Q(){if(!m)return"";const O=l.displayName.slice(0,1)||"U",be=!!(t.createOrganization&&l.role==="org_admin");return`
      <div class="pacom-org-popover ${d?"is-collapsed-anchor":""}" role="menu" aria-label="机构与账户" data-role="org-popover">
        <div class="pacom-pop-section-label">切换机构</div>
        ${b.map(Se=>{const A=Se.id===$;return`
              <button type="button" class="pacom-pop-item pacom-pop-item--tall" role="menuitemradio" aria-checked="${A}" data-pop-org="${ot(Se.id)}">
                ${F(Se)}
                <span class="pacom-pop-text">
                  <b>${ot(Se.name)}</b>
                  <small>${Se.projectCount>0?`${Se.projectCount} 个项目`:"暂无项目"}</small>
                </span>
                ${A?X("check",16,"pacom-pop-check"):""}
              </button>`}).join("")}
        ${be?f?`
                <form data-create-org-form="1" style="padding:6px 8px; display:flex; gap:6px; align-items:center;">
                  <input class="pacom-input" name="orgName" placeholder="输入机构名称" style="height:30px; font-size:13px; flex:1; min-width:0;" required />
                  <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm">创建</button>
                </form>`:`
                <button type="button" class="pacom-pop-item" role="menuitem" data-pop-act="toggle-new-org">
                  <span class="pacom-pop-icon" aria-hidden="true">${X("plus",16)}</span>
                  <span class="pacom-pop-text">新建机构</span>
                </button>`:""}

        <button type="button" class="pacom-pop-item" role="menuitem" data-pop-act="go-account">
          <span class="pacom-pop-icon" aria-hidden="true">${X("settings",16)}</span>
          <span class="pacom-pop-text">机构与权限</span>
        </button>

        <hr class="pacom-pop-hr" />

        <button type="button" class="pacom-pop-item pacom-pop-item--tall" role="menuitem" data-pop-act="go-account">
          <span class="pacom-pop-avatar" aria-hidden="true">${ot(O)}</span>
          <span class="pacom-pop-text">
            <b>${ot(l.displayName)}</b>
            <small>${ot(l.roleLabel)}</small>
          </span>
        </button>

        <hr class="pacom-pop-hr" />

        <button type="button" class="pacom-pop-item pacom-pop-item--danger" role="menuitem" data-pop-act="logout">
          <span class="pacom-pop-icon" aria-hidden="true">${X("log-out",16)}</span>
          <span class="pacom-pop-text">退出登录</span>
        </button>
      </div>
    `}async function fe(O){switch(U(u)||(u="home",window.location.hash="#home"),document.title=`${Vn[u]} ｜ PACOM Station`,u){case"home":await wl(O,t,l);return;case"analysis":await zs(O,t,l);return;case"alarms":await Ss(O,t,l);return;case"scenes":await Il(O,t,l);return;case"settings":await El(O,t,l);return;case"deployment":await fl(O,t,l);return;case"account":await hs(O,t,l,be=>{l=be,G(),w()},P);return}}async function P(){m=!1,r=!1,L=!1,Ve();try{await t.logout()}finally{window.location.hash="#login",o()}}function G(){const O=e.querySelector('[data-role="nav-list"]');if(!O)return;const be=document.activeElement,Se=be instanceof HTMLElement&&O.contains(be)?be.dataset.route:void 0;O.innerHTML=le(),C(),Se&&O.querySelector(`[data-route="${CSS.escape(Se)}"]`)?.focus({preventScroll:!0})}function w(){e.querySelector('[data-role="org-popover"]')?.remove();const O=e.querySelector('[data-role="org-menu-btn"]');if(O&&O.setAttribute("aria-expanded",String(m)),!m)return;const be=document.createElement("div");be.innerHTML=Q().trim();const Se=be.firstElementChild;Se&&(e.appendChild(Se),V())}function C(){e.querySelectorAll("[data-route]").forEach(O=>{O.addEventListener("click",()=>{const be=O.dataset.route;be===u&&!r||(u=be,r=!1,m=!1,window.location.hash=`#${u}`,$e(!0))})})}async function B(O){if(!t.switchOrganization)return;await t.switchOrganization(O),await j();const be=await t.getSpatialTree(),Se=await t.getSession(),A=Se?za(be,Se.scope).projects:[];Ba(A.length===1?{level:"project",projectId:A[0].id}:{level:"all-projects"}),m=!1,f=!1,r=!1,await $e(!0),re()}function V(){e.querySelectorAll("[data-pop-org]").forEach(O=>{O.addEventListener("click",()=>{const be=O.dataset.popOrg;if(be){if(be===$){m=!1,w();return}B(be)}})}),e.querySelector('[data-pop-act="toggle-new-org"]')?.addEventListener("click",O=>{O.stopPropagation(),f=!f,w(),f&&e.querySelector('[data-create-org-form] input[name="orgName"]')?.focus()}),e.querySelector("[data-create-org-form]")?.addEventListener("submit",async O=>{if(O.preventDefault(),!t.createOrganization)return;const be=new FormData(O.currentTarget),Se=String(be.get("orgName")??"").trim();if(!Se)return;const A=await t.createOrganization(Se);await B(A.id)}),e.querySelectorAll('[data-pop-act="go-account"]').forEach(O=>{O.addEventListener("click",()=>{m=!1,f=!1,r=!1,u="account",window.location.hash="#account",$e(!0)})}),e.querySelector('[data-pop-act="logout"]')?.addEventListener("click",()=>{P()})}async function $e(O){const be=e.querySelector('[data-role="main-stage"]');if(!O&&be){const A=e.querySelector(".pacom-nav-rail");A&&(A.classList.toggle("is-collapsed",d&&!v.matches),A.classList.toggle("is-mobile-open",r),A.inert=v.matches&&!r);const E=e.querySelector('[data-role="mobile-scrim"]');E&&E.classList.toggle("is-open",r),e.querySelector('[data-role="mobile-menu-btn"]')?.setAttribute("aria-expanded",String(r)),w();return}e.innerHTML=`
      <div class="pacom-app-frame">
        <header class="pacom-mobile-bar">
          <button type="button" class="pacom-mobile-menu-btn" data-role="mobile-menu-btn" aria-controls="pacom-primary-nav" aria-expanded="${r}" aria-label="打开导航菜单">
            ${X("menu",20)}
          </button>
          <h1 class="pacom-mobile-title">${Vn[u]}</h1>
          <span class="pacom-badge pacom-badge--neutral">${ot(l.roleLabel)}</span>
        </header>

        <div class="pacom-mobile-scrim ${r?"is-open":""}" data-role="mobile-scrim"></div>

        <aside id="pacom-primary-nav" class="pacom-nav-rail ${d&&!v.matches?"is-collapsed":""} ${r?"is-mobile-open":""}" aria-label="主导航" ${v.matches&&!r?"inert":""}>
          <div class="pacom-nav-brand">
            <div class="pacom-nav-logo">${jl}</div>
            <button type="button" class="pacom-collapse-btn" data-role="toggle-sidebar" title="${d?"展开侧栏":"收起侧栏"}" aria-label="${d?"展开侧栏":"收起侧栏"}">
              ${X("panel-left",16)}
            </button>
          </div>

          <button type="button" class="pacom-search-trigger" data-role="open-cmd" title="快速搜索（⌘K）" aria-label="打开全局快速搜索">
            ${X("search",16,"pacom-nav-icon")}
            <span class="pacom-search-trigger-label">搜索</span>
            <kbd class="pacom-kbd">⌘K</kbd>
          </button>

          <nav class="pacom-nav-list" data-role="nav-list">
            ${le()}
          </nav>

          <div class="pacom-nav-footer">
            <button type="button" class="pacom-org-btn ${u==="account"?"is-active":""}" data-role="org-menu-btn" aria-haspopup="menu" aria-expanded="${m}" aria-label="${ot(W().name)}，机构与账户" title="${ot(W().name)} ｜ ${ot(l.displayName)}">
              ${F(W())}
              <span class="pacom-org-name">${ot(W().name)}</span>
              ${X("chevrons-up-down",14,"pacom-org-arrows")}
            </button>
          </div>
        </aside>

        <div class="pacom-main-stage" data-role="main-stage"></div>
      </div>
    `,e.querySelector('[data-role="toggle-sidebar"]')?.addEventListener("click",()=>{d=!d,m=!1,localStorage.setItem(Fo,d?"1":"0");const A=e.querySelector(".pacom-nav-rail"),E=e.querySelector('[data-role="toggle-sidebar"]');A&&A.classList.toggle("is-collapsed",d),E&&(E.title=d?"展开侧栏":"收起侧栏",E.setAttribute("aria-label",E.title),E.innerHTML=X("panel-left",16)),w()}),e.querySelector('[data-role="open-cmd"]')?.addEventListener("click",je),e.querySelector('[data-role="mobile-menu-btn"]')?.addEventListener("click",()=>{r=!r,$e(!1)}),e.querySelector('[data-role="mobile-scrim"]')?.addEventListener("click",()=>{r=!1,m=!1,$e(!1)}),e.querySelector('[data-role="org-menu-btn"]')?.addEventListener("click",A=>{A.stopPropagation(),m=!m,w()}),C(),w(),z();const Se=e.querySelector('[data-role="main-stage"]');Se&&await fe(Se)}const x=O=>{const be=O.target;m&&!be?.closest('[data-role="org-popover"]')&&!be?.closest('[data-role="org-menu-btn"]')&&(m=!1,w())},Y=O=>{const be=(O.metaKey||O.ctrlKey)&&O.key.toLowerCase()==="k";if(document.querySelector("dialog:modal")){be&&O.preventDefault();return}if(be){O.preventDefault(),L?Me():je();return}O.key==="Escape"&&(L?(O.preventDefault(),O.stopImmediatePropagation(),Me()):m?(O.preventDefault(),O.stopImmediatePropagation(),m=!1,w(),e.querySelector('[data-role="org-menu-btn"]')?.focus()):r&&(O.preventDefault(),O.stopImmediatePropagation(),r=!1,$e(!1),e.querySelector('[data-role="mobile-menu-btn"]')?.focus()))},N=()=>{u=Pn(),m=!1,r=!1,L=!1,$e(!0),re()},Ie=()=>{r=!1,$e(!1)};function Ve(){document.removeEventListener("click",x),document.removeEventListener("keydown",Y,!0),v.removeEventListener("change",Ie),window.removeEventListener("hashchange",N),Ca.get(e)===Ve&&Ca.delete(e)}Ca.set(e,Ve),document.addEventListener("click",x),document.addEventListener("keydown",Y,!0),v.addEventListener("change",Ie),window.addEventListener("hashchange",N),await $e(!0),re()}const Nl=`<svg class="logo" role="img" aria-label="PACOM" xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 220 50">
  <defs><style>.st0{fill:#202a44;}</style></defs>
  <path class="st0" d="M45,17C45,7.61,37.39,0,28,0H0l5,10h23c3.87,0,7,3.13,7,7s-3.13,7-7,7H0v26h10v-16h18c9.39,0,17-7.61,17-17Z"/>
  <polygon class="st0" points="32.25 50 43.66 50 59.75 20.75 75.84 50 87.25 50 59.75 0 32.25 50"/>
  <polygon class="st0" points="208.59 0 192.5 29.25 176.41 0 165 0 192.5 50 210 18.18 210 50 220 50 220 0 208.59 0"/>
  <path class="st0" d="M146.75,0c-13.81,0-25,11.19-25,25s11.19,25,25,25,25-11.19,25-25S160.56,0,146.75,0ZM146.75,40c-8.28,0-15-6.72-15-15s6.72-15,15-15,15,6.72,15,15-6.72,15-15,15Z"/>
  <path class="st0" d="M105.25,40c-8.28,0-15-6.72-15-15s6.72-15,15-15c6.06,0,11.44,2.36,14.81,6.01,1.16-3.28,2.94-6.26,5.19-8.82-5.15-4.45-12.21-7.19-20-7.19-13.81,0-25,11.19-25,25s11.19,25,25,25c7.79,0,14.85-2.74,20-7.19-2.25-2.56-4.03-5.54-5.19-8.82-3.37,3.65-8.75,6.01-14.81,6.01Z"/>
</svg>`,Ul='<svg viewBox="0 0 24 24" aria-hidden="true"><g transform="translate(0 -1.5)"><path d="M2 8a10.6 10.6 0 0 0 20 0"/><path d="m4 15 1.7-2"/><path d="m20 15-1.7-2"/><path d="m9 18 .7-3.2"/><path d="m15 18-.7-3.2"/></g></svg>',Vl='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',Ll='<svg class="ic ws-info-icon" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true"><path d="M13 7.5a1 1 0 1 0-2 0 1 1 0 0 0 2 0Z"/><path fill-rule="evenodd" d="M21.75 12a9.75 9.75 0 1 1-19.5 0 9.75 9.75 0 0 1 19.5 0Zm-1.5 0a8.25 8.25 0 1 0-16.5 0 8.25 8.25 0 0 0 16.5 0Zm-9 4.5V11a.75.75 0 0 1 1.5 0v5.5a.75.75 0 0 1-1.5 0Z"/></svg>',Hl='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',Wl='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',Xo='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',Ml='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',Fl='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',Zl='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/></svg>',Gl='<svg class="au-sel-caret" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',Kl='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',Al=X("x",16),Cl=X("check",14),ql="https://docs.pacom.cn",Dl="北京市:北京市;天津市:天津市;河北省:石家庄市,唐山市,秦皇岛市,邯郸市,邢台市,保定市,张家口市,承德市,沧州市,廊坊市,衡水市;山西省:太原市,大同市,阳泉市,长治市,晋城市,朔州市,晋中市,运城市,忻州市,临汾市,吕梁市;内蒙古自治区:呼和浩特市,包头市,乌海市,赤峰市,通辽市,鄂尔多斯市,呼伦贝尔市,巴彦淖尔市,乌兰察布市,兴安盟,锡林郭勒盟,阿拉善盟;辽宁省:沈阳市,大连市,鞍山市,抚顺市,本溪市,丹东市,锦州市,营口市,阜新市,辽阳市,盘锦市,铁岭市,朝阳市,葫芦岛市;吉林省:长春市,吉林市,四平市,辽源市,通化市,白山市,松原市,白城市,延边朝鲜族自治州;黑龙江省:哈尔滨市,齐齐哈尔市,鸡西市,鹤岗市,双鸭山市,大庆市,伊春市,佳木斯市,七台河市,牡丹江市,黑河市,绥化市,大兴安岭地区;上海市:上海市;江苏省:南京市,无锡市,徐州市,常州市,苏州市,南通市,连云港市,淮安市,盐城市,扬州市,镇江市,泰州市,宿迁市;浙江省:杭州市,宁波市,温州市,嘉兴市,湖州市,绍兴市,金华市,衢州市,舟山市,台州市,丽水市;安徽省:合肥市,芜湖市,蚌埠市,淮南市,马鞍山市,淮北市,铜陵市,安庆市,黄山市,滁州市,阜阳市,宿州市,六安市,亳州市,池州市,宣城市;福建省:福州市,厦门市,莆田市,三明市,泉州市,漳州市,南平市,龙岩市,宁德市;江西省:南昌市,景德镇市,萍乡市,九江市,新余市,鹰潭市,赣州市,吉安市,宜春市,抚州市,上饶市;山东省:济南市,青岛市,淄博市,枣庄市,东营市,烟台市,潍坊市,济宁市,泰安市,威海市,日照市,临沂市,德州市,聊城市,滨州市,菏泽市;河南省:郑州市,开封市,洛阳市,平顶山市,安阳市,鹤壁市,新乡市,焦作市,濮阳市,许昌市,漯河市,三门峡市,南阳市,商丘市,信阳市,周口市,驻马店市,济源市;湖北省:武汉市,黄石市,十堰市,宜昌市,襄阳市,鄂州市,荆门市,孝感市,荆州市,黄冈市,咸宁市,随州市,恩施土家族苗族自治州,仙桃市,潜江市,天门市,神农架林区;湖南省:长沙市,株洲市,湘潭市,衡阳市,邵阳市,岳阳市,常德市,张家界市,益阳市,郴州市,永州市,怀化市,娄底市,湘西土家族苗族自治州;广东省:广州市,韶关市,深圳市,珠海市,汕头市,佛山市,江门市,湛江市,茂名市,肇庆市,惠州市,梅州市,汕尾市,河源市,阳江市,清远市,东莞市,中山市,潮州市,揭阳市,云浮市;广西壮族自治区:南宁市,柳州市,桂林市,梧州市,北海市,防城港市,钦州市,贵港市,玉林市,百色市,贺州市,河池市,来宾市,崇左市;海南省:海口市,三亚市,三沙市,儋州市,五指山市,琼海市,文昌市,万宁市,东方市,定安县,屯昌县,澄迈县,临高县,白沙黎族自治县,昌江黎族自治县,乐东黎族自治县,陵水黎族自治县,保亭黎族苗族自治县,琼中黎族苗族自治县;重庆市:重庆市;四川省:成都市,自贡市,攀枝花市,泸州市,德阳市,绵阳市,广元市,遂宁市,内江市,乐山市,南充市,眉山市,宜宾市,广安市,达州市,雅安市,巴中市,资阳市,阿坝藏族羌族自治州,甘孜藏族自治州,凉山彝族自治州;贵州省:贵阳市,六盘水市,遵义市,安顺市,毕节市,铜仁市,黔西南布依族苗族自治州,黔东南苗族侗族自治州,黔南布依族苗族自治州;云南省:昆明市,曲靖市,玉溪市,保山市,昭通市,丽江市,普洱市,临沧市,楚雄彝族自治州,红河哈尼族彝族自治州,文山壮族苗族自治州,西双版纳傣族自治州,大理白族自治州,德宏傣族景颇族自治州,怒江傈僳族自治州,迪庆藏族自治州;西藏自治区:拉萨市,日喀则市,昌都市,林芝市,山南市,那曲市,阿里地区;陕西省:西安市,铜川市,宝鸡市,咸阳市,渭南市,延安市,汉中市,榆林市,安康市,商洛市;甘肃省:兰州市,嘉峪关市,金昌市,白银市,天水市,武威市,张掖市,平凉市,酒泉市,庆阳市,定西市,陇南市,临夏回族自治州,甘南藏族自治州;青海省:西宁市,海东市,海北藏族自治州,黄南藏族自治州,海南藏族自治州,果洛藏族自治州,玉树藏族自治州,海西蒙古族自治州;宁夏回族自治区:银川市,石嘴山市,吴忠市,固原市,中卫市;新疆维吾尔自治区:乌鲁木齐市,克拉玛依市,吐鲁番市,哈密市,昌吉回族自治州,博尔塔拉蒙古自治州,巴音郭楞蒙古自治州,阿克苏地区,克孜勒苏柯尔克孜自治州,喀什地区,和田地区,伊犁哈萨克自治州,塔城地区,阿勒泰地区,石河子市,阿拉尔市,图木舒克市,五家渠市,北屯市,铁门关市,双河市,可克达拉市,昆玉市,胡杨河市,新星市,白杨市;台湾省:台北市,新北市,桃园市,台中市,台南市,高雄市,基隆市,新竹市,嘉义市,新竹县,苗栗县,彰化县,南投县,云林县,嘉义县,屏东县,宜兰县,花莲县,台东县,澎湖县;香港特别行政区:香港特别行政区;澳门特别行政区:澳门特别行政区",zl=Dl.split(";").map(e=>{const[t="",n=""]=e.split(":");return[t,n.split(",")]});function Yl(e){return zl.find(([t])=>t===e)?.[1]??[]}const Bl=[["+852",8],["+853",8],["+65",8],["+886",9],["+44",10]];function Pl(e){return Array.from(String(e??"")).length}function ha(e){return String(e||"").replace(/[\uFF01-\uFF5E]/g,t=>String.fromCharCode(t.charCodeAt(0)-65248)).replace(/\u3000/g," ").trim()}function Jo(e){const t=ha(e);if(t.length>254||/\s/.test(t))return!1;const n=t.split("@");if(n.length!==2)return!1;const[o,l]=n;if(!o||!l||o.length>64||!l.includes("."))return!1;const u=/^[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+(?:\.[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+)*$/u.test(o),d=l.split(".").every(v=>/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(v));return u&&d}function Zn(e){const t=ha(e);if(!t)return"";if(t.includes("@"))return Jo(t)?"email":"bad";const n=t.replace(/[\s\-()]/g,"");if(/^1[3-9]\d{9}$/.test(n))return"cn";if(!/^\+[1-9]\d{7,14}$/.test(n)||n.startsWith("+1")&&!/^\+1\d{10}$/.test(n)||n.startsWith("+86")&&!/^\+861[3-9]\d{9}$/.test(n))return"bad";const o=Bl.find(([l])=>n.startsWith(l));return o&&n.length-o[0].length!==o[1]?"bad":"phone"}function Xl(e){const t=ha(e);if(!t)return"请输入有效的手机号码";const n=Zn(t);if(n==="cn"||n==="phone")return"";const o=t.replace(/[\s\-()]/g,"");return/^\d{8,10}$/.test(o)?"非中国大陆号码请包含国家或地区区号，如 +852 9123 4567。":"请输入有效的手机号码"}function Jl(e){const t=ha(e);if(!t)return"请输入电子邮箱或手机号码";const n=Zn(t);if(n==="email"||n==="cn"||n==="phone")return"";if(t.includes("@"))return"请输入有效的电子邮箱";const o=t.replace(/[\s\-()]/g,"");return/^\d{8,10}$/.test(o)?"非中国大陆号码请包含国家或地区区号，如 +852 9123 4567。":"请输入有效的电子邮箱或手机号码"}function Ql(e){const t=ha(e);if(!t)return"";if(t.includes("@"))return Jo(t)?t.replace(/^([^@])[^@]*(@.+)$/,"$1•••$2"):"••••";const n=t.replace(/[\s\-()]/g,""),o=/^(?:(\+86|0086))?(1\d{10})$/.exec(n);return o?`${o[1]?"+86 ":""}${o[2].slice(0,3)} •••• ${o[2].slice(-4)}`:Zn(t)==="phone"?`${n.slice(0,4)} •••• ${n.slice(-4)}`:"••••"}function ei(e){return e.replace(/\D/g,"").slice(0,9).replace(/(\d{3})(?=\d)/g,"$1 ")}function ti(e){const t=ha(e),n=t.replace(/[\s-]/g,"");return/^1[3-9]\d{9}$/.test(n)?`${n.slice(0,3)} ${n.slice(3,7)} ${n.slice(7)}`:t}const ai=["至少 8 个字符","至少一个字母（a-z 或 A-Z）","至少一个数字（0-9）","至少一个符号，如 ! @ # $ %"],Tl="!@#$%^&*()_-+={}[]|\\:;\"'<>,.?/~`";function ni(e){if(!e)return"请设置密码";const t=Pl(e);if(t<8)return"密码至少需要 8 个字符";if(t>64)return"密码不能超过 64 个字符";const n=e.normalize("NFKC"),o=/[A-Za-z]/.test(n),l=/[0-9]/.test(n),u=Array.from(e).some(d=>Tl.includes(d));return!o||!l||!u?"密码需要包含字母、数字和英文符号":""}function oi(){return`
    <footer class="au-foot" aria-label="版权、法律与联系信息">
      <span class="au-copyright">© 2026 广州天环智能技术有限公司</span>
      <div class="au-foot-links">
        <a href="${ql}" target="_blank" rel="noopener noreferrer">隐私和法律</a>
        <button type="button" data-act="open-contact">联系我们</button>
      </div>
    </footer>
  `}function si(e){return`
    <div class="au-account-scrim" data-role="modal-scrim">
      <section class="au-account-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
        <div class="dh">
          <h2 id="au-dlg-title">联系我们</h2>
          <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Al}</button>
        </div>
        <div class="db">
          <p class="au-dlead">如需账户协助、机构开通或现场部署技术支持，请通过官方支持邮箱联系 PACOM 团队。</p>
          <div class="au-contact-card">
            <div class="au-contact-main">
              <span class="au-contact-icon" aria-hidden="true">${Ml}</span>
              <div class="au-contact-meta">
                <span class="au-contact-label">支持邮箱</span>
                <span class="au-contact-value">support@pacom.cn</span>
              </div>
            </div>
            <button type="button" class="au-copy-btn " data-act="copy-support" aria-label="复制支持邮箱">
              ${`${Xo}<span>复制</span>`}
            </button>
          </div>
          <p class="au-contact-note">工作日 09:00–18:00 响应</p>
        </div>
        <div class="df">
          <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">关闭</button>
          <a class="au-dlg-btn au-dlg-btn--primary" href="mailto:support@pacom.cn">${Fl}<span>发送邮件</span></a>
        </div>
      </section>
    </div>
  `}function li(e,t,n){const o=n.length>1?n.map(l=>`<span class="au-info-l au-info-li">${a(l)}</span>`).join(""):a(n[0]??"");return`
    <span class="au-field-info-wrap">
      <button type="button" class="au-field-info-trigger" data-info-trigger="${a(e)}" aria-label="${a(t)}" aria-expanded="false" aria-haspopup="dialog" aria-controls="${a(e)}">
        ${Ll}
      </button>
      <span id="${a(e)}" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="${a(t)}" hidden>
        <span class="ws-info-text">${o}</span>
      </span>
    </span>
  `}function ii(){let e=null,t=null,n=null,o=null;function l(){if(!e||!t||t.hidden)return;if(!document.contains(e)){d(!1);return}const b=e.getBoundingClientRect(),$=t.getBoundingClientRect(),y=12,L=4;let I="top",h=b.top-$.height-L;h<y&&(I="bottom",h=b.bottom+L);let c=b.left+b.width/2-$.width/2;c=Math.max(y,Math.min(c,window.innerWidth-$.width-y)),t.dataset.side=I,t.style.top=`${Math.round(h)}px`,t.style.left=`${Math.round(c)}px`}function u(){t&&(n&&document.contains(n)?o&&o.parentNode===n?n.insertBefore(t,o):n.appendChild(t):t.parentNode===document.body&&t.remove(),n=null,o=null)}function d(b=!1){const $=e;e&&e.setAttribute("aria-expanded","false"),t&&(t.hidden=!0,u()),e=null,t=null,b&&$&&document.contains($)&&$.focus({preventScroll:!0})}function v(b){const $=b.dataset.infoTrigger;if(!$)return;const y=document.getElementById($);if(y){if(e===b&&!y.hidden){d(!1);return}d(!1),e=b,t=y,n=y.parentNode,o=y.nextSibling,y.parentNode!==document.body&&document.body.appendChild(y),b.setAttribute("aria-expanded","true"),y.hidden=!1,l()}}function r(b){if(!t||t.hidden)return;const $=b.target;$&&(t.contains($)||e?.contains($))||d(!1)}function m(b){b.key==="Escape"&&t&&!t.hidden&&(b.preventDefault(),b.stopPropagation(),d(!0))}function f(){l()}return document.addEventListener("pointerdown",r,!0),document.addEventListener("keydown",m,!0),window.addEventListener("resize",f),window.addEventListener("scroll",f,!0),{bind(b){b.querySelectorAll("[data-info-trigger]").forEach($=>{$.dataset.infoBound!=="1"&&($.dataset.infoBound="1",$.addEventListener("click",y=>{y.preventDefault(),v($)}))})},close:d,isOpen:()=>!!(t&&!t.hidden),destroy(){d(!1),document.removeEventListener("pointerdown",r,!0),document.removeEventListener("keydown",m,!0),window.removeEventListener("resize",f),window.removeEventListener("scroll",f,!0)}}}function ci(e){e.querySelectorAll("[data-space-resize]").forEach(t=>{t.dataset.resizeBound!=="1"&&(t.dataset.resizeBound="1",t.addEventListener("pointerdown",n=>{if(t.disabled)return;const o=t.dataset.spaceResize,l=o?document.getElementById(o):null;if(!(l instanceof HTMLTextAreaElement)||l.disabled)return;n.preventDefault();const u=n.clientY,d=l.getBoundingClientRect().height,v=parseFloat(getComputedStyle(l).minHeight)||72;try{t.setPointerCapture(n.pointerId)}catch{}const r=f=>{l.style.height=`${Math.max(v,Math.round(d+f.clientY-u))}px`},m=()=>{t.removeEventListener("pointermove",r),t.removeEventListener("pointerup",m),t.removeEventListener("pointercancel",m)};t.addEventListener("pointermove",r),t.addEventListener("pointerup",m),t.addEventListener("pointercancel",m)}),t.addEventListener("keydown",n=>{if(t.disabled||n.key!=="ArrowUp"&&n.key!=="ArrowDown")return;const o=t.dataset.spaceResize,l=o?document.getElementById(o):null;if(!(l instanceof HTMLTextAreaElement)||l.disabled)return;n.preventDefault();const u=parseFloat(getComputedStyle(l).minHeight)||72,d=Math.max(u,Math.round(l.getBoundingClientRect().height+(n.key==="ArrowDown"?16:-16)));l.style.height=`${d}px`}))})}function ri(e){const t=e.querySelector(".au-split"),n=e.querySelector(".au-left");if(!t||!n)return()=>{};const o=()=>{const d=n.scrollHeight-n.clientHeight-n.scrollTop;t.classList.toggle("has-scroll-more",d>6)};n.addEventListener("scroll",o,{passive:!0}),window.addEventListener("resize",o);const l=typeof ResizeObserver<"u"?new ResizeObserver(o):null;if(l){l.observe(n);const d=n.querySelector(".au-center");d&&l.observe(d)}o();const u=window.requestAnimationFrame(o);return()=>{window.cancelAnimationFrame(u),n.removeEventListener("scroll",o),window.removeEventListener("resize",o),l?.disconnect()}}function di(e,t="support@pacom.cn"){const n=e.querySelector('[data-act="copy-support"]');if(!n)return()=>{};let o=null;const l=()=>{navigator.clipboard?.writeText&&navigator.clipboard.writeText(t).catch(()=>{}),n.classList.add("is-copied"),n.innerHTML=`${Cl}<span>已复制</span>`,o!==null&&window.clearTimeout(o),o=window.setTimeout(()=>{o=null,document.contains(n)&&(n.classList.remove("is-copied"),n.innerHTML=`${Xo}<span>复制</span>`)},1800)};return n.addEventListener("click",l),()=>{n.removeEventListener("click",l),o!==null&&(window.clearTimeout(o),o=null)}}function pi(e){if(!e)return()=>{};const t='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',n=o=>{if(o.key!=="Tab")return;const l=Array.from(e.querySelectorAll(t)).filter(r=>!r.closest("[hidden]")&&r.offsetParent!==null);if(l.length===0){o.preventDefault(),e.focus();return}const u=l[0],d=l[l.length-1],v=document.activeElement;o.shiftKey?(!v||v===u||!e.contains(v))&&(o.preventDefault(),d.focus()):(!v||v===d||!e.contains(v))&&(o.preventDefault(),u.focus())};return e.addEventListener("keydown",n),()=>{e.removeEventListener("keydown",n)}}export{Hl as A,Zl as B,Al as C,ql as D,Te as E,_l as F,Ol as G,X as H,Wl as I,Kl as L,zl as O,Nl as P,Ul as a,ri as b,ii as c,di as d,a as e,Vl as f,Zn as g,ni as h,Xl as i,si as j,li as k,ai as l,Ql as m,ha as n,ei as o,Cl as p,Xo as q,oi as r,ti as s,pi as t,Jo as u,Jl as v,Pl as w,Yl as x,Gl as y,ci as z};
