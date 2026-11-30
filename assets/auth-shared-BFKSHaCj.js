import{e as So,R as In,n as Ea,d as Ha,h as js,B as Dt,f as Es,M as cn,z as Ls,a as Qn}from"./contracts-C5-AyxBQ.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))o(l);new MutationObserver(l=>{for(const d of l)if(d.type==="childList")for(const r of d.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&o(r)}).observe(document,{childList:!0,subtree:!0});function n(l){const d={};return l.integrity&&(d.integrity=l.integrity),l.referrerPolicy&&(d.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?d.credentials="include":l.crossOrigin==="anonymous"?d.credentials="omit":d.credentials="same-origin",d}function o(l){if(l.ep)return;l.ep=!0;const d=n(l);fetch(l.href,d)}})();function ra(e){const t=typeof e=="object"&&e!==null&&"status"in e?e.status:void 0,n=typeof e=="object"&&e!==null&&"code"in e?String(e.code??""):"",o=e instanceof Error?e.message:String(e),l=o.replace(/^\s*(?:400|401|403|404|409|500)\s+[A-Z_]+:\s*/i,"").trim()||o;return typeof t=="number"?{status:t===403?"forbidden":"error",detail:l}:{status:n.toUpperCase()==="FORBIDDEN"||/^403\b|\bFORBIDDEN\b|无权/i.test(o)?"forbidden":"error",detail:l}}function ka(e,t,n){const o=n.allowedZoneIds?.length?new Set(n.allowedZoneIds):null;return e.filter(l=>!(l.floorId!==t||o&&(!l.logicalZoneId||!o.has(l.logicalZoneId))))}function lo(e,t,n,o,l){if(!t.allowedFloorIds.includes(e))return{alarms:[],orders:[]};const d=!!t.allowedZoneIds?.length,r=new Set(ka(n,e,t).map(v=>v.id)),m=o.filter(v=>v.floorId===e&&(!d||r.has(v.deviceId))),p=new Set(m.map(v=>v.id));return{alarms:m,orders:l.filter(v=>v.floorId===e&&(!d||(v.deviceId?r.has(v.deviceId):!!(v.alarmId&&p.has(v.alarmId)))))}}function ta(e,t){const n=e.projects.filter(v=>t.allowedProjectIds.includes(v.id)),o=new Set(n.map(v=>v.id)),l=e.buildings.filter(v=>o.has(v.projectId)&&t.allowedBuildingIds.includes(v.id)),d=new Set(l.map(v=>v.id)),r=e.floors.filter(v=>d.has(v.buildingId)&&t.allowedFloorIds.includes(v.id)),m=new Set(r.map(v=>v.id)),p=e.zones.filter(v=>m.has(v.floorId)&&(!t.allowedZoneIds?.length||t.allowedZoneIds.includes(v.id)));return{projects:n,buildings:l,floors:r,zones:p}}const Fs={"building-2":'<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>',"chart-column":'<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',"triangle-alert":'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',sparkles:'<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/>',"settings-2":'<path d="M20 7h-9"/><path d="M14 17H5"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/>',network:'<rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',"chevrons-up-down":'<path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',"chevron-left":'<path d="m15 18-6-6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',plus:'<path d="M5 12h14"/><path d="M12 5v14"/>',minus:'<path d="M5 12h14"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',"refresh-cw":'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',"arrow-left":'<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',star:'<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',check:'<path d="M20 6 9 17l-5-5"/>',menu:'<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',settings:'<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',"log-out":'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>',"panel-left":'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/>',"layout-dashboard":'<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',layers:'<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',"map-pin":'<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',list:'<path d="M3 12h.01"/><path d="M3 18h.01"/><path d="M3 6h.01"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M8 6h13"/>',"folder-kanban":'<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/><path d="M8 10v4"/><path d="M12 10v2"/><path d="M16 10v6"/>',waypoints:'<circle cx="12" cy="4.5" r="2.5"/><path d="m10.2 6.3-3.9 3.9"/><circle cx="4.5" cy="12" r="2.5"/><path d="M7 12h10"/><circle cx="19.5" cy="12" r="2.5"/><path d="m13.8 17.7 3.9-3.9"/><circle cx="12" cy="19.5" r="2.5"/>',plug:'<path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/>',calendar:'<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',zap:'<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',"shield-check":'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',"key-round":'<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',"more-horizontal":'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',pencil:'<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',"trash-2":'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>',upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',"clipboard-check":'<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>'};function Ms(e){return e>=20?"1.5":e>=16?"1.75":e>=14?"2":"2.25"}function ce(e,t=16,n=""){const o=Ms(t);return`<svg${n?` class="${n}"`:""} width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${o}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;">${Fs[e]}</svg>`}const io="pacom.web.spaceScope.v1";function As(){try{if(typeof sessionStorage<"u"){const e=sessionStorage.getItem(io);if(e){const t=JSON.parse(e);if(t&&typeof t=="object"&&"level"in t)return t}}}catch{}return{level:"all-projects"}}let pn=As();function La(){return pn}function Wa(e){pn=e;try{typeof sessionStorage<"u"&&sessionStorage.setItem(io,JSON.stringify(e))}catch{}return pn}function Io(){pn={level:"all-projects"};try{typeof sessionStorage<"u"&&sessionStorage.removeItem(io)}catch{}}function jt(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function ko(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面"))return 999;const n=t.match(/(-?\d+)/);if(!n)return 0;const o=Number(n[1]);return t.startsWith("B")?-Math.abs(o):o}function Cs(e){if(e==="all")return{level:"all-projects"};const t=e.split(":");return t[0]==="project"&&t[1]?{level:"project",projectId:t[1]}:t[0]==="building"&&t[1]&&t[2]?{level:"building",projectId:t[1],buildingId:t[2]}:t[0]==="floor"&&t[1]&&t[2]&&t[3]?{level:"floor",projectId:t[1],buildingId:t[2],floorId:t[3]}:{level:"all-projects"}}function qs(e,t,n){return n==="project"?e.level==="all-projects"?{level:"project",projectId:t.projects[0]?.id??""}:{level:"project",projectId:e.projectId}:n==="building"&&e.level==="floor"?{level:"building",projectId:e.projectId,buildingId:e.buildingId}:e}function ca(e){const{session:t,isOpen:n,searchKeyword:o}=e,l=ta(e.tree,t.scope),d=e.placement==="content",r=d?"":'<span class="pacom-title-slash" aria-hidden="true">/</span>';if(l.projects.length===0)return`${r}<div class="pacom-path-wrap"><span class="pacom-path-trigger is-static"><span class="pacom-path-muted">暂无项目</span></span></div>`;const m=e.maxGranularity??"floor",p=new Set(e.alarmFloorIds),v=t.scope.allowedZoneIds?.length?t.scope.allowedZoneIds:null,h=I=>t.scope.allowedFloorIds.includes(I),y=l.floors.filter(I=>h(I.id)),$=v||l.projects.length<=1&&l.buildings.length<=1&&y.length<=1?"floors-only":l.projects.length>1?"multi-project":l.buildings.length>1?"single-project-multi-building":"single-building",F=$==="multi-project"&&m!=="project",w=l.projects.length>0,S=$!=="floors-only"&&m!=="project",f=m==="project"&&l.projects.length<=1||$==="floors-only"&&y.length===0,c=qs(e.scope??pn,l,m),W=c.level==="all-projects"?null:l.projects.find(I=>I.id===c.projectId)??l.projects[0],Q=c.level==="building"||c.level==="floor"?l.buildings.find(I=>I.id===c.buildingId):null,te=c.level==="floor"?l.floors.find(I=>I.id===c.floorId):null,q=[];if(c.level==="all-projects")q.push(`全部项目（${l.projects.length}）`);else if(c.level==="project")q.push(jt(W?.name??"请选择项目"));else if(c.level==="building")W&&q.push(`<span class="pacom-path-muted">${jt(W.name)}</span>`),q.push(jt(Q?.name??"请选择楼宇"));else{W&&$!=="floors-only"&&q.push(`<span class="pacom-path-muted">${jt(W.name)}</span>`),Q&&S&&q.push(`<span class="pacom-path-muted">${jt(Q.name)}</span>`);const I=!S&&Q?`${Q.name} ${te?.name??"请选择楼层"}`:te?.name??"请选择楼层";q.push(jt(I))}const J='<span class="pacom-path-muted" style="margin:0 3px;">｜</span>',Se=[W?.name,Q?.name,te?.name].filter(Boolean).join(" / ")||"全部项目",be=f?`<span class="pacom-path-trigger is-static">${q.join(J)}</span>`:`<button type="button" class="pacom-path-trigger" data-global-space-toggle="1" aria-expanded="${n}" aria-haspopup="dialog" aria-label="查看范围，${jt(Se)}" title="${jt(Se)}">
        <span>${q.join(J)}</span>
        <span style="display:inline-flex; color:var(--pacom-text-secondary);">${ce("chevron-down",d?16:12)}</span>
      </button>`;if(!n||f)return`${r}<div class="pacom-path-wrap">${be}</div>`;const _=o.trim().toLowerCase(),ge=c.level==="all-projects"?l.projects[0]?.id??"":c.projectId,ue=c.level==="building"||c.level==="floor"?c.buildingId:l.buildings.find(I=>I.projectId===ge)?.id??"",we=I=>l.projects.find(V=>V.id===I)?.name??"",xe=I=>{const V=l.buildings.find(Z=>Z.id===I);return V?`${we(V.projectId)} / ${V.name}`:""},qe=l.projects.filter(I=>!_||I.name.toLowerCase().includes(_)),Re=l.buildings.filter(I=>_?xe(I.id).toLowerCase().includes(_):I.projectId===ge),Fe=l.floors.filter(I=>_?`${xe(I.buildingId)} / ${I.name}`.toLowerCase().includes(_):I.buildingId===ue).sort((I,V)=>ko(V.name)-ko(I.name)),Le=m==="project"||l.projects.length>1,de=m!=="project"&&w,E=m==="floor";return`
    ${r}
    <div class="pacom-path-wrap" data-role="global-space-wrap">
      ${be}
      <div class="pacom-space-popover pacom-path-popover" role="dialog" aria-label="全局空间切换" data-role="global-space-pop">
        <div class="pacom-space-pop-head">
          ${ce("search",14)}
          <input type="text" name="globalSpaceSearch" data-global-space-search placeholder="检索园区、楼宇或楼层…" value="${jt(o)}" aria-label="检索空间" />
          <button type="button" class="pacom-drawer-close" style="width:24px; height:24px;" data-global-space-toggle="1" aria-label="关闭">${ce("x",14)}</button>
        </div>
        <div class="pacom-space-pop-cols">
          ${Le?`
              <div class="pacom-space-pop-col">
                <div class="pacom-space-pop-label">项目 / 园区</div>
                ${F?`<button type="button" class="pacom-space-pop-item ${c.level==="all-projects"?"is-active":""}" data-global-space-pick="all">
                        <span>全部项目（${l.projects.length}）</span>
                        ${c.level==="all-projects"?ce("check",14):""}
                      </button>`:""}
                ${qe.map(I=>{const V=c.level==="project"&&c.projectId===I.id;return`<button type="button" class="pacom-space-pop-item ${V?"is-active":""}" data-global-space-pick="project:${jt(I.id)}">
                      <span>${jt(I.name)}</span>
                      ${V?ce("check",14):ce("chevron-right",12)}
                    </button>`}).join("")}
              </div>`:""}
          ${de?`
              <div class="pacom-space-pop-col">
                <div class="pacom-space-pop-label">${jt(l.projects.find(I=>I.id===ge)?.name??"园区")} ｜ 楼宇</div>
                <button type="button" class="pacom-space-pop-item ${c.level==="project"?"is-active":""}" data-global-space-pick="project:${jt(ge)}">
                  <span>整个项目</span>
                  ${c.level==="project"?ce("check",14):""}
                </button>
                ${Re.map(I=>{const V=c.level==="building"&&c.buildingId===I.id;return`<button type="button" class="pacom-space-pop-item ${V?"is-active":""}" data-global-space-pick="building:${jt(I.projectId)}:${jt(I.id)}">
                      <span style="display:inline-flex; align-items:center; gap:6px;">
                        <span>${jt(_?xe(I.id):I.name)}</span>
                        ${y.some(Z=>Z.buildingId===I.id&&p.has(Z.id))?'<span class="pacom-elev-dot"></span>':""}
                      </span>
                      ${V?ce("check",14):ce("chevron-right",12)}
                    </button>`}).join("")}
              </div>`:""}
          ${E?`
              <div class="pacom-space-pop-col">
                <div class="pacom-space-pop-label">${jt(l.buildings.find(I=>I.id===ue)?.name??"楼宇")} ｜ 楼层</div>
                ${S&&ue?`<button type="button" class="pacom-space-pop-item ${c.level==="building"&&c.buildingId===ue?"is-active":""}" data-global-space-pick="building:${jt(ge)}:${jt(ue)}">
                        <span>整栋</span>
                        ${c.level==="building"&&c.buildingId===ue?ce("check",14):""}
                      </button>`:""}
                ${Fe.map(I=>{const V=h(I.id),Z=c.level==="floor"&&c.floorId===I.id,ve=p.has(I.id);return`<button type="button" class="pacom-space-pop-item ${Z?"is-active":""}" ${V?"":"disabled"} aria-current="${Z}" data-global-space-pick="floor:${jt(l.buildings.find(Ae=>Ae.id===I.buildingId)?.projectId)}:${jt(I.buildingId)}:${jt(I.id)}">
                      <span style="display:inline-flex; align-items:center; gap:6px;">
                        <span>${jt(_?`${xe(I.buildingId)} / ${I.name}`:I.name)}</span>
                        ${ve?'<span class="pacom-elev-dot"></span>':""}
                      </span>
                      <span class="pacom-row-sub" style="font-size:11px;">${Z?ce("check",14):V?I.plan?"2D":"待部署":"未授权"}</span>
                    </button>`}).join("")}
              </div>`:""}
        </div>
      </div>
    </div>
  `}function Za(e,t){e.querySelectorAll("[data-global-space-toggle]").forEach(l=>{l.addEventListener("click",d=>{d.stopPropagation(),t.onToggle()})});const n=e.querySelector("[data-global-space-search]"),o=e.querySelector('[data-role="global-space-pop"]');o?.addEventListener("keydown",l=>{if(l.key==="Escape"){l.preventDefault(),l.stopPropagation(),t.onToggle(),e.querySelector("button.pacom-path-trigger")?.focus({preventScroll:!0});return}if(!["ArrowDown","ArrowUp","Home","End"].includes(l.key)||l.target===n&&(l.key==="Home"||l.key==="End"))return;const d=Array.from(o.querySelectorAll("[data-global-space-pick]:not(:disabled)"));if(!d.length)return;l.preventDefault();const r=d.indexOf(document.activeElement);let m=Math.min(r+1,d.length-1);l.key==="ArrowUp"&&(m=r<0?d.length-1:Math.max(0,r-1)),l.key==="Home"&&(m=0),l.key==="End"&&(m=d.length-1),d[m]?.focus()}),n?.addEventListener("input",l=>{t.onSearch(l.currentTarget.value)}),e.querySelectorAll("[data-global-space-pick]").forEach(l=>{l.addEventListener("click",d=>{d.stopPropagation();const r=l.dataset.globalSpacePick;if(!r)return;const m=Wa(Cs(r));t.onPick(m)})})}function Ds(e){const t=new Map,n=2e3,o=()=>t.clear(),l=(r,m)=>{const p=t.get(r);if(p&&p.expiresAt>Date.now())return p.promise;const v={promise:m(),expiresAt:1/0};return t.set(r,v),v.promise.then(()=>{v.expiresAt=Date.now()+n},()=>{t.get(r)===v&&t.delete(r)}),v.promise};return{adapter:new Proxy(e,{get(r,m,p){if(m==="subscribeFloorEvents")return(h,y)=>r.subscribeFloorEvents(h,$=>(($.type==="telemetry.updated"||$.type==="device.connectivity")&&t.delete(`getFloorDevices:${h}`),$.type==="alarm.changed"&&(t.delete(`listAlarms:${h}`),t.delete(`listWorkOrders:${h}`)),y($)));if(m==="getSpatialTree")return()=>l("getSpatialTree",()=>r.getSpatialTree());if(m==="getFloorDevices")return h=>l(`getFloorDevices:${h}`,()=>r.getFloorDevices(h));if(m==="listAlarms")return h=>l(`listAlarms:${h}`,()=>r.listAlarms(h));if(m==="listWorkOrders")return h=>l(`listWorkOrders:${h}`,()=>r.listWorkOrders(h));const v=Reflect.get(r,m,p);if(typeof v=="function"){const h=String(m),y=h.startsWith("get")||h.startsWith("list")||h.startsWith("subscribe")||h.startsWith("preview");return(...$)=>(y||o(),v.apply(r,$))}return v}}),clear:o}}const Gn=["org_admin","project_admin","operator","space_user"],Bs=[{module:"首页与设备控制",org_admin:{text:"机构全范围读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"授权范围读写",tone:"online"},space_user:{text:"授权空间可控",tone:"online"}},{module:"数据分析与报表导出",org_admin:{text:"查看与导出",tone:"online"},project_admin:{text:"查看与导出",tone:"online"},operator:{text:"查看与导出",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"告警工单与运维工单",org_admin:{text:"处置与派单",tone:"online"},project_admin:{text:"处置与派单",tone:"online"},operator:{text:"处置与派单",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"场景与快捷场景",org_admin:{text:"编排与执行",tone:"online"},project_admin:{text:"编排与执行",tone:"online"},operator:{text:"执行与编排",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"运行设置（日历/能耗/保护）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"系统部署（项目/设备/拓扑）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"成员管理与限时提权审批",org_admin:{text:"机构级管理与审批",tone:"accent"},project_admin:{text:"项目内管理与审批",tone:"accent"},operator:{text:"仅查看本人提权",tone:"neutral"},space_user:{text:"不可见",tone:"neutral"}},{module:"安全与操作审计日志（SR 6.1）",org_admin:{text:"只读查阅（防篡改）",tone:"accent"},project_admin:{text:"只读查阅（防篡改）",tone:"accent"},operator:{text:"无权访问",tone:"neutral"},space_user:{text:"无权访问",tone:"neutral"}}];function He(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function Kn(e){return e?e.slice(0,16).replace("T"," "):"—"}function kn(e){return e==="deployment"?"系统部署":"运行设置"}async function zs(e,t,n,o,l){const d=n.scope.canManageMembers,r=n.scope.canGrantOverride,m=n.scope.canViewAuditLogs,p=r||n.role==="operator",v=n.role!=="space_user";let h="profile";const y=t.mode==="live";let $=[],F=[],w=[],S={state:"loaded"},f={state:"loaded"},c={state:"loaded"};function W(N,R){const{status:O,detail:me}=ra(N);return O==="forbidden"?{state:"forbidden",message:`无权查看${R}（403）`}:{state:"error",message:`${R}加载失败：${me}`}}let Q="",te="all",q="all",J="all",Se=!1,be=!1,_="",ge=n.displayName,ue=n.role==="org_admin"?"机构负责人":n.role==="project_admin"?"项目负责人":n.role==="operator"?"运行值守工程师":"园区空间用户",we=y?"":"138-0013-8072",xe="",qe="";const Re={profile:{label:"个人资料",icon:"user",subtitle:"管理个人联系信息、查看当前角色与空间授权范围，以及本人正在生效的临时提权。"},members:{label:"成员管理",icon:"users",subtitle:"严格落实唯一账号与独立认证（SR 1.1），按 4 级角色与空间范围维护机构成员。"},roles:{label:"角色权限",icon:"shield-check",subtitle:"遵循 IEC 62443-3-3 与等保 2.0 最小权限原则，写权限与读权限严格隔离。"},overrides:{label:"限时提权",icon:"key-round",subtitle:"按 IEC 62443-3-3 SR 2.1 RE 3 为运营人员授予限时修改权，必须记录审批人与事由，到期自动收回。"},audit:{label:"审计日志",icon:"file-text",subtitle:"按 SR 6.1 仅授权管理员只读访问，防篡改记录所有登录、控制、配置变更与越权拦截事件。"}};async function Fe(N){const[R,O,me,De]=await Promise.allSettled([N?t.getSession():Promise.resolve(null),v?t.listOrgMembers():Promise.resolve([]),p?t.listOverrides():Promise.resolve([]),m?t.listAuditLogs():Promise.resolve([])]);O.status==="fulfilled"?($=O.value,S={state:"loaded"}):($=[],S=W(O.reason,"成员列表")),me.status==="fulfilled"?(F=me.value,f={state:"loaded"}):(F=[],f=W(me.reason,"限时提权记录")),De.status==="fulfilled"?(w=De.value,c={state:"loaded"}):(w=[],c=W(De.reason,"审计日志")),N&&R.status==="fulfilled"&&R.value&&(n=R.value,o(R.value))}async function Le(){await Fe(!0),G()}await Fe(!1);function de(){const N=["profile"];return v&&N.push("members","roles"),p&&N.push("overrides"),m&&N.push("audit"),`
      <aside class="pacom-unified-rail" aria-label="机构与账户菜单">
        <div class="pacom-unified-group">
          ${N.map(R=>{const O=Re[R],me=R==="overrides"?F.filter(De=>De.status==="active").length:0;return`
                <button type="button" class="pacom-unified-item" aria-current="${h===R}" data-anav="${R}">
                  ${ce(O.icon,16)}
                  <span>${O.label}</span>
                  ${me>0?`<span class="pacom-badge pacom-badge--accent" style="margin-left:auto;">${me}</span>`:""}
                </button>`}).join("")}
        </div>
      </aside>
    `}function E(){return h==="members"&&d?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-invite="1">+ 邀请成员</button>':h==="overrides"&&r?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-grant="1">+ 授予限时提权</button>':h==="audit"?'<span class="pacom-badge pacom-badge--neutral">只读防篡改 ｜ SR 6.1</span>':""}function I(){const N=n.scope.activeOverrides.filter(O=>O.status==="active"),R=n.scope.allowedZoneIds?.length?`授权 ${n.scope.allowedFloorIds.length} 个楼层 ｜ ${n.scope.allowedZoneIds.length} 个指定功能区`:`授权 ${n.scope.allowedProjectIds.length} 个项目 ｜ ${n.scope.allowedBuildingIds.length} 栋楼宇 ｜ ${n.scope.allowedFloorIds.length} 个楼层`;return`
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">个人资料与联系方式</h2>
          <span class="pacom-badge pacom-badge--accent">${He(n.roleLabel)}</span>
        </div>
        ${y?`<div class="pacom-settings-card" data-role="profile-readonly">
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">唯一身份与账号编号</span>
                    <span class="pacom-setting-desc">账号编号：${He(n.userId)}（独立实名账号，禁止共用）</span>
                  </div>
                  <div class="pacom-setting-control">
                    <span style="font-weight:500;">${He(n.displayName)}</span>
                  </div>
                </div>
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">所属机构与资料维护</span>
                    <span class="pacom-setting-desc">个人联系信息由所属机构账号中心统一维护，此处仅作只读核对。</span>
                  </div>
                  <span class="pacom-badge pacom-badge--neutral">${He(n.orgName??"当前机构")}</span>
                </div>
              </div>`:`<form class="pacom-settings-card" data-role="profile-form">
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">唯一身份与职务</span>
                    <span class="pacom-setting-desc">账号编号：${He(n.userId)}（独立实名账号，禁止共用）</span>
                  </div>
                  <div class="pacom-setting-control" style="flex-wrap:wrap;">
                    <input class="pacom-input" style="width:140px;" name="displayName" value="${He(ge)}" aria-label="显示姓名" required />
                    <input class="pacom-input" style="width:170px;" name="jobTitle" value="${He(ue)}" aria-label="岗位职务" />
                  </div>
                </div>
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">告警接收手机号</span>
                    <span class="pacom-setting-desc">用于接收重要告警短信与审批通知</span>
                  </div>
                  <div class="pacom-setting-control">
                    <input class="pacom-input" style="width:170px;" name="phone" value="${He(we)}" placeholder="138-xxxx-xxxx" aria-label="手机号" />
                    <button type="submit" class="pacom-btn pacom-btn--primary">保存资料</button>
                  </div>
                </div>
              </form>`}
      </section>

      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">当前权限与空间范围</h2>
          <span class="pacom-row-sub">${He(R)}</span>
        </div>
        <div class="pacom-settings-card">
          <div class="pacom-setting-row">
            <div class="pacom-setting-meta">
              <span class="pacom-setting-title">角色职责</span>
              <span class="pacom-setting-desc">${He(So[n.role])}</span>
            </div>
            <span class="pacom-badge pacom-badge--online">${He(n.roleLabel)}</span>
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
          ${N.length>0?N.map(O=>`
                    <div class="pacom-setting-row">
                      <div class="pacom-setting-meta">
                        <span class="pacom-setting-title">生效中的限时提权：${He(kn(O.module))}（${O.durationHours}h）</span>
                        <span class="pacom-setting-desc">审批人：${He(O.approvedBy)} ｜ 到期时间：${He(Kn(O.expiresAt))} ｜ 事由：${He(O.reason)}</span>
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
    `}function V(){if(S.state!=="loaded")return`<div class="pacom-alert-banner" role="alert" data-role="members-load-error">${He(S.message??"成员列表加载失败")}</div>`;const N=Q.trim().toLowerCase(),R=$.filter(O=>te!=="all"&&O.role!==te?!1:N?`${O.displayName} ${O.email} ${O.roleLabel} ${O.scopeSummary}`.toLowerCase().includes(N):!0);return`
      <div class="pacom-log-toolbar">
        <div class="pacom-log-filters">
          <input class="pacom-input" name="memberSearch" style="width:240px;" data-member-search placeholder="搜索成员姓名或授权范围…" value="${He(Q)}" aria-label="搜索机构成员" />
          <select class="pacom-select" name="memberRoleFilter" data-role-filter aria-label="按角色筛选">
            <option value="all" ${te==="all"?"selected":""}>全部角色（${$.length}）</option>
            ${Gn.map(O=>`<option value="${O}" ${te===O?"selected":""}>${He(In[O])}</option>`).join("")}
          </select>
        </div>
        <span class="pacom-row-sub">显示 ${R.length} / ${$.length} 人</span>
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
                              <span class="pacom-pop-avatar">${He(O.displayName.slice(0,1))}</span>
                              <div>
                                <div style="font-weight:450;">${He(O.displayName)}</div>
                                ${d?`<div class="pacom-row-sub">${He(O.email)}</div>`:""}
                              </div>
                            </div>
                          </td>
                          <td><span class="pacom-badge ${O.role==="org_admin"||O.role==="project_admin"?"pacom-badge--accent":"pacom-badge--neutral"}">${He(O.roleLabel)}</span></td>
                          <td><span class="pacom-row-sub">${He(O.scopeSummary)}</span></td>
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
    `}function Z(){return`
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">四级标准角色说明</h2>
          <span class="pacom-row-sub">IEC 62443-3-3 SR 2.1 RE 2 ｜ 最小权限与职责分离</span>
        </div>
        <div class="pacom-settings-card">
          ${Gn.map(N=>{const R=$.filter(O=>O.role===N).length;return`
              <div class="pacom-setting-row">
                <div class="pacom-setting-meta">
                  <span class="pacom-setting-title">${He(In[N])}</span>
                  <span class="pacom-setting-desc">${He(So[N])}</span>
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
                ${Bs.map(N=>`
                  <tr>
                    <td><strong style="font-weight:450;">${He(N.module)}</strong></td>
                    <td><span class="pacom-badge pacom-badge--${N.org_admin.tone}">${He(N.org_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${N.project_admin.tone}">${He(N.project_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${N.operator.tone}">${He(N.operator.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${N.space_user.tone}">${He(N.space_user.text)}</span></td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `}function ve(){return f.state!=="loaded"?`<div class="pacom-alert-banner" role="alert" data-role="overrides-load-error">${He(f.message??"限时提权记录加载失败")}</div>`:`
      <div class="pacom-kpi-strip pacom-kpi-strip--3" role="region" aria-label="限时提权统计">
        <div class="pacom-kpi-cell">
          <span class="pacom-kpi-label">当前生效提权</span>
          <div class="pacom-kpi-value">${F.filter(R=>R.status==="active").length}<span class="pacom-kpi-unit">条</span></div>
          <span class="pacom-kpi-delta">到期自动收回，无需人工盯守</span>
        </div>
        <div class="pacom-kpi-cell">
          <span class="pacom-kpi-label">可选有效期窗口</span>
          <div class="pacom-kpi-value">2 / 8 / 24<span class="pacom-kpi-unit">小时</span></div>
          <span class="pacom-kpi-delta">严格遵循 IEC 62443-3-3 SR 2.1 RE 3</span>
        </div>
        <div class="pacom-kpi-cell">
          <span class="pacom-kpi-label">累计审批记录</span>
          <div class="pacom-kpi-value">${F.length}<span class="pacom-kpi-unit">条</span></div>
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
                ${F.length===0?`<tr><td colspan="${r?6:5}"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>暂无限时提权记录</strong><span>${r?"点击右上角「+ 授予限时提权」为运营人员按需开启限时修改权。":"当前无需临时提权，「运行设置」与「系统部署」保持默认只读。"}</span></div></td></tr>`:F.map(R=>`
                          <tr>
                            <td><strong style="font-weight:450;">${He(R.targetUserName)}</strong></td>
                            <td><span class="pacom-badge pacom-badge--accent">${He(kn(R.module))}</span></td>
                            <td>
                              <div>${R.durationHours} 小时</div>
                              <div class="pacom-row-sub">至 ${He(Kn(R.expiresAt))}</div>
                            </td>
                            <td>
                              <div>${He(R.approvedBy)}</div>
                              <div class="pacom-row-sub">${He(R.reason)}</div>
                            </td>
                            <td>
                              <span class="pacom-badge ${R.status==="active"?"pacom-badge--online":R.status==="revoked"?"pacom-badge--warning":"pacom-badge--neutral"}">
                                ${R.status==="active"?"生效中":R.status==="revoked"?"已收回":"已到期"}
                              </span>
                            </td>
                            ${r?`<td style="text-align:right;">
                                    ${R.status==="active"?`<button type="button" class="pacom-btn pacom-btn--danger pacom-btn--sm" data-revoke-override="${He(R.id)}">提前收回</button>`:`<span class="pacom-row-sub">${R.revokedBy?`${He(R.revokedBy)} 收回`:"已结束"}</span>`}
                                  </td>`:""}
                          </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `}function Ae(){if(c.state!=="loaded")return`<div class="pacom-alert-banner" role="alert" data-role="audit-load-error">${He(c.message??"审计日志加载失败")}</div>`;const N=w.filter(R=>{if(q==="success"&&R.result!=="success"||q==="denied"&&R.result==="success")return!1;if(J!=="all"){const O=`${R.action} ${R.target}`.toLowerCase();if(J==="control"&&!O.includes("control")&&!O.includes("scene")||J==="alarm"&&!O.includes("alarm")&&!O.includes("work")||J==="deploy"&&!O.includes("deploy")&&!O.includes("plan")&&!O.includes("hardware")&&!O.includes("project")&&!O.includes("building")&&!O.includes("floor")&&!O.includes("zone")||J==="settings"&&!O.includes("settings")||J==="override"&&!O.includes("override"))return!1}return!0});return`
      <div class="pacom-log-toolbar">
        <div class="pacom-log-filters">
          <select class="pacom-select" name="auditActionCat" data-audit-cat aria-label="按行为类别筛选">
            <option value="all" ${J==="all"?"selected":""}>全部操作类别</option>
            <option value="override" ${J==="override"?"selected":""}>限时提权审批</option>
            <option value="control" ${J==="control"?"selected":""}>设备控制与场景</option>
            <option value="alarm" ${J==="alarm"?"selected":""}>告警与工单处置</option>
            <option value="deploy" ${J==="deploy"?"selected":""}>系统部署与空间</option>
            <option value="settings" ${J==="settings"?"selected":""}>运行设置变更</option>
          </select>
          <div class="pacom-tabs" role="tablist" aria-label="按执行结果筛选">
            <button type="button" class="pacom-tab" role="tab" aria-selected="${q==="all"}" data-audit-filter="all">全部（${w.length}）</button>
            <button type="button" class="pacom-tab" role="tab" aria-selected="${q==="success"}" data-audit-filter="success">成功</button>
            <button type="button" class="pacom-tab" role="tab" aria-selected="${q==="denied"}" data-audit-filter="denied">已拦截</button>
          </div>
        </div>
        <span class="pacom-row-sub">共 ${N.length} 条只读记录</span>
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
              ${N.length===0?'<tr><td colspan="5"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>无匹配审计记录</strong><span>可放宽筛选条件查看全部日志。</span></div></td></tr>':N.map(R=>`
                        <tr>
                          <td>
                            <div style="font-weight:450;">${He(R.action)}</div>
                            ${R.detail?`<div class="pacom-row-sub">${He(R.detail)}</div>`:""}
                          </td>
                          <td><code style="font-size:12px;">${He(R.target)}</code></td>
                          <td>
                            <div>${He(R.actor)}</div>
                            <div class="pacom-row-sub">${He(In[R.role]??R.role)}</div>
                          </td>
                          <td><span class="pacom-row-sub">${He(Kn(R.at))}</span></td>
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
    `}function _e(){const N=[];if(Se&&d){const R=n.role==="org_admin"?Gn:["project_admin","operator","space_user"];N.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="邀请成员">
          <form class="dep-modal-card" data-role="invite-form" style="width:min(460px, 92vw);">
            <div class="dep-modal-head">
              <strong style="font-size:15px; font-weight:500;">邀请新成员</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${ce("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${_?`<div class="pacom-alert-banner" role="alert" data-role="account-modal-error">${He(_)}</div>`:""}
              <label class="dep-field">
                <span class="dep-field-label">成员电子邮箱（唯一登录账号）</span>
                <input class="pacom-input" name="email" type="email" placeholder="name@company.com" required />
              </label>
              <label class="dep-field">
                <span class="dep-field-label">分配角色</span>
                <select class="pacom-select" name="role">
                  ${R.map(O=>`<option value="${O}" ${O==="space_user"?"selected":""}>${He(In[O])}</option>`).join("")}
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
        </div>`)}if(be&&r){const R=$.filter(O=>O.role==="operator");N.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="授予限时提权">
          <form class="dep-modal-card" data-role="grant-override-form" style="width:min(480px, 92vw);">
            <div class="dep-modal-head">
              <strong style="font-size:15px; font-weight:500;">授予运营人员限时提权（SR 2.1 RE 3）</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${ce("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${_?`<div class="pacom-alert-banner" role="alert" data-role="account-modal-error">${He(_)}</div>`:""}
              <label class="dep-field">
                <span class="dep-field-label">目标运营人员</span>
                <select class="pacom-select" name="targetUserId" required>
                  ${R.length===0?'<option value="">暂无运营人员</option>':R.map(O=>`<option value="${He(O.userId)}">${He(O.displayName)}（${He(O.email)}）</option>`).join("")}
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
              <span class="pacom-row-sub">审批人：${He(n.displayName)}</span>
              <div style="display:flex; gap:8px;">
                <button type="button" class="pacom-btn pacom-btn--sm" data-close-modals="1">取消</button>
                <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${R.length===0?"disabled":""}>确认授权</button>
              </div>
            </div>
          </form>
        </div>`)}return N.join("")}function G(){const N=Re[h],R=E();e.innerHTML=`
      <div class="pacom-shell">
        <header class="pacom-header">
          <div class="pacom-header-top">
            <div class="pacom-title-group">
              <h1 class="pacom-title">机构与账户</h1>
            </div>
            <div class="pacom-header-meta">
              <span class="pacom-badge pacom-badge--neutral">${He(n.roleLabel)}</span>
            </div>
          </div>
        </header>

        <div class="pacom-unified-sheet">
          ${de()}
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head ${R?"pacom-unified-head--split":""}">
                <div class="pacom-unified-head-copy">
                  <h2 class="pacom-unified-title">${N.label}</h2>
                  <p class="pacom-unified-subtitle">${N.subtitle}</p>
                </div>
                ${R?`<div class="pacom-unified-head-actions">${R}</div>`:""}
              </div>
              ${xe?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${He(xe)}</span></div>`:""}
              ${qe?`<div class="pacom-alert-banner">${He(qe)}</div>`:""}
              ${h==="profile"?I():h==="members"?V():h==="roles"?Z():h==="overrides"?ve():Ae()}
            </div>
          </div>
        </div>
      </div>
      ${_e()}
    `,ae()}function ae(){e.querySelectorAll("[data-anav]").forEach(R=>{R.addEventListener("click",()=>{h=R.dataset.anav??"profile",xe="",qe="",G()})}),e.querySelector('[data-role="profile-form"]')?.addEventListener("submit",R=>{R.preventDefault();const O=new FormData(R.currentTarget);ge=String(O.get("displayName")??"").trim()||n.displayName,ue=String(O.get("jobTitle")??"").trim()||ue,we=String(O.get("phone")??"").trim()||we,xe=`已保存个人资料：${ge}（${ue}）｜ ${we}`,G()}),e.querySelector('[data-role="logout-btn"]')?.addEventListener("click",()=>{l()}),e.querySelector("[data-open-invite]")?.addEventListener("click",()=>{Se=!0,be=!1,_="",G()}),e.querySelector("[data-open-grant]")?.addEventListener("click",()=>{be=!0,Se=!1,_="",G()}),e.querySelectorAll("[data-close-modals]").forEach(R=>{R.addEventListener("click",()=>{Se=!1,be=!1,_="",G()})}),e.querySelectorAll("[data-modal-scrim]").forEach(R=>{R.addEventListener("click",O=>{O.target===R&&(Se=!1,be=!1,_="",G())})}),e.querySelector("[data-member-search]")?.addEventListener("input",R=>{const O=R.currentTarget,me=O.selectionStart??O.value.length;Q=O.value,G();const De=e.querySelector("[data-member-search]");De&&(De.focus(),De.setSelectionRange(me,me))}),e.querySelector("[data-role-filter]")?.addEventListener("change",R=>{te=R.currentTarget.value,G()}),e.querySelector('[data-role="invite-form"]')?.addEventListener("submit",async R=>{R.preventDefault(),_="",qe="";const O=R.currentTarget;if(O.inert)return;const me=new FormData(O);O.inert=!0;try{const De=await t.inviteOrgMember(String(me.get("email")??""),String(me.get("role")));Se=!1,_="",xe=`已向 ${De.email} 发送「${De.roleLabel}」邀请。`,await Le()}catch(De){if(_=De instanceof Error?De.message:String(De),O.isConnected){const st=O.querySelector('[data-role="account-modal-error"]'),ye=st??document.createElement("div");ye.className="pacom-alert-banner",ye.setAttribute("role","alert"),ye.setAttribute("data-role","account-modal-error"),ye.textContent=_,st||O.querySelector(".dep-modal-body")?.prepend(ye)}}finally{O.inert=!1,_&&O.isConnected&&O.querySelector('[type="submit"]')?.focus()}}),e.querySelector('[data-role="grant-override-form"]')?.addEventListener("submit",async R=>{R.preventDefault(),_="",qe="";const O=R.currentTarget;if(O.inert)return;const me=new FormData(O);O.inert=!0;try{const De=await t.grantOverride({targetUserId:String(me.get("targetUserId")??""),module:String(me.get("module")??"deployment"),durationHours:Number(me.get("durationHours")??8),reason:String(me.get("reason")??"")});be=!1,_="",xe=`已为「${De.targetUserName}」开启「${kn(De.module)}」${De.durationHours} 小时限时修改权，到期自动收回。`,await Le()}catch(De){if(_=De instanceof Error?De.message:String(De),O.isConnected){const st=O.querySelector('[data-role="account-modal-error"]'),ye=st??document.createElement("div");ye.className="pacom-alert-banner",ye.setAttribute("role","alert"),ye.setAttribute("data-role","account-modal-error"),ye.textContent=_,st||O.querySelector(".dep-modal-body")?.prepend(ye)}}finally{O.inert=!1,_&&O.isConnected&&O.querySelector('[type="submit"]')?.focus()}}),e.querySelectorAll("[data-revoke-override]").forEach(R=>{R.addEventListener("click",async()=>{const O=R.dataset.revokeOverride;if(O){qe="";try{const me=await t.revokeOverride(O);xe=`已提前收回「${me.targetUserName}」的「${kn(me.module)}」限时修改权。`,await Le()}catch(me){qe=me instanceof Error?me.message:String(me),G()}}})}),e.querySelectorAll("[data-audit-filter]").forEach(R=>{R.addEventListener("click",()=>{q=R.dataset.auditFilter??"all",G()})}),e.querySelector("[data-audit-cat]")?.addEventListener("change",R=>{J=R.currentTarget.value??"all",G()})}G()}function a(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}const xa={open:"待分派",assigned:"已指派",in_progress:"处理中",resolved:"已解决",closed:"已关闭"},Rs={critical:{label:"严重",cls:"pacom-badge--critical"},major:{label:"重要",cls:"pacom-badge--warning"},minor:{label:"一般",cls:"pacom-badge--accent"},info:{label:"提示",cls:"pacom-badge--neutral"}},Ps={"zone-e7f-lab-east":"东侧实验区","zone-e7f-office-west":"西侧办公区","zone-e7f-meeting-702":"702 会议室","zone-e7f-corridor":"核心走廊与弱电井"};function Ts(e){const t=`${e.title} ${e.message}`.toLowerCase();return t.includes("离线")||t.includes("modbus")||t.includes("心跳")?"建议先运行下方「单机自检（FTT）」或在「系统部署 → 网关与数据健康」核查 RS485/Modbus 链路状态，排除通信中断后再派单现场排查。":t.includes("co₂")||t.includes("co2")||t.includes("新风")?"建议在「首页」提高该区域新风/空调风速，或前往「场景」检查 CO₂ 联动阈值。":"建议先点击右侧「定位到首页」或「查看时序对比」核查实时工况，确认后可标记已处置或一键转工单。"}function _s(e){return e.severity==="critical"?{duration:"9.2h",trend:"↑ 24%",worsening:!0}:e.severity==="major"?{duration:"6.5h",trend:"↑ 18%",worsening:!0}:{duration:"2.1h",trend:"↓ 8%",worsening:!1}}function Yn(e){const t=`${e.title} ${e.message}`.toLowerCase();return t.includes("离线")||t.includes("vav")||e.severity==="critical"?{costYuan:840,costLabel:"¥ 840/月",comfortLabel:"舒适度 -4%"}:t.includes("co₂")||t.includes("co2")||e.severity==="major"?{costYuan:580,costLabel:"¥ 580/月",comfortLabel:"空气质量关注"}:{costYuan:210,costLabel:"¥ 210/月",comfortLabel:"能效轻度偏离"}}async function Os(e,t,n){const o=new URLSearchParams(window.location.hash.split("?")[1]??""),l=o.get("alarm"),d=o.get("wo"),r=n.scope.canManageAlarms;let m=ta(await t.getSpatialTree(),n.scope);function p(N){return N.level==="floor"?m.floors.some(R=>R.id===N.floorId)?N:{level:"all-projects"}:N.level==="building"?m.buildings.some(R=>R.id===N.buildingId)?N:{level:"all-projects"}:N.level==="project"?m.projects.some(R=>R.id===N.projectId)?N:{level:"all-projects"}:{level:"all-projects"}}let v=p(La()),h=!1,y="",$=[],F=[],w=[],S=d?"workorders":"alarms",f="all",c="all",W="all",Q="impact",te=!1,q="",J=l,Se=d,be=null,_=null,ge="resolved";const ue=new Set,we=new Map,xe=new Map,qe=new Map,Re=new Map;let Fe=0,Le="loaded",de="loaded",E=[],I="",V="";function Z(N){if(N.level==="floor")return m.floors.some(R=>R.id===N.floorId)?[N.floorId]:[];if(N.level==="building")return m.buildings.some(R=>R.id===N.buildingId)?m.floors.filter(R=>R.buildingId===N.buildingId).map(R=>R.id):[];if(N.level==="project"){if(!m.projects.some(O=>O.id===N.projectId))return[];const R=new Set(m.buildings.filter(O=>O.projectId===N.projectId).map(O=>O.id));return m.floors.filter(O=>R.has(O.buildingId)).map(O=>O.id)}return m.floors.map(R=>R.id)}function ve(N){const R=Re.get(N.id);if(R)return R;const O=N.id.match(/(\d+)$/),me=`WO-2026-${O?O[1]:N.id.replace(/[^a-zA-Z0-9]/g,"").slice(-3).toUpperCase()}`,De={estCost:"¥ 450",actualCost:N.status==="closed"?"¥ 380":"--",cmmsNo:me,assigneeGroup:"暖通运维组",tasks:[{id:`${N.id}-t1`,label:"核查设备供电与现场指示灯状态",done:N.status!=="open"},{id:`${N.id}-t2`,label:"实测送风/回风温度并确认执行器动作",done:N.status==="resolved"||N.status==="closed",reading:"23.6",unit:"°C"}],history:[{at:N.createdAt?N.createdAt.slice(5,16).replace("T"," "):"刚刚",text:`创建工单并同步至 CMMS（${me}）`}]};return Re.set(N.id,De),De}async function Ae(){const N=++Fe,R=Z(v);if(Le="loaded",de="loaded",E=[],R.length===0){$=[],F=[],w=[],ue.clear(),ae();return}const O=[],me=[],De=[],st=[];let ye=0,Ye=0,ke=0,ie=0,fe=0,x=0;for(let ee=0;ee<R.length;ee+=4){const se=await Promise.all(R.slice(ee,ee+4).map(async X=>{const[je,Ge,Ue]=await Promise.allSettled([t.listAlarms(X),t.listWorkOrders(X),t.getFloorDevices(X)]);return{fid:X,aRes:je,wRes:Ge,dRes:Ue}}));if(N!==Fe)return;for(const{fid:X,aRes:je,wRes:Ge,dRes:Ue}of se){const Te=m.floors.find(H=>H.id===X),g=[(Te?m.buildings.find(H=>H.id===Te.buildingId):void 0)?.name,Te?.name].filter(Boolean).join(" ")||X,z=lo(X,n.scope,Ue.status==="fulfilled"?Ue.value:[],je.status==="fulfilled"?je.value:[],Ge.status==="fulfilled"?Ge.value:[]);if(n.scope.allowedZoneIds?.length&&Ue.status==="rejected"){const H=ra(Ue.reason);H.status==="forbidden"?(Ye++,fe++):(ke++,x++),st.push(`${g} 无法核实功能区的设备范围：${H.detail}`);continue}if(je.status==="fulfilled")ye+=1,O.push(...z.alarms);else{const H=ra(je.reason);H.status==="forbidden"?Ye+=1:ke+=1,st.push(`${g} 告警：${H.status==="forbidden"?"无权查看（403）":H.detail}`)}if(Ge.status==="fulfilled")ie+=1,me.push(...z.orders);else{const H=ra(Ge.reason);H.status==="forbidden"?fe+=1:x+=1,st.push(`${g} 工单：${H.status==="forbidden"?"无权查看（403）":H.detail}`)}if(Ue.status==="fulfilled")De.push(...ka(Ue.value,X,n.scope));else{const H=ra(Ue.reason);st.push(`${g} 设备资料：${H.status==="forbidden"?"无权查看（403）":H.detail}`)}}}if(N!==Fe)return;$=O,F=me,w=De,E=st,Le=Ye+ke===0?"loaded":ye>0?"partial":ke===0?"forbidden":"error",de=fe+x===0?"loaded":ie>0?"partial":x===0?"forbidden":"error";const C=new Set($.filter(ee=>ee.status==="active"&&!we.has(ee.id)).map(ee=>ee.id));for(const ee of Array.from(ue))C.has(ee)||ue.delete(ee);F.forEach(ee=>ve(ee)),ae()}function _e(N){if(!N)return{name:"楼层通用",zone:"当前范围",dev:null};const R=w.find(De=>De.id===N)??null;if(!R)return{name:N,zone:"当前范围",dev:null};const O=R.logicalZoneId?m.zones.find(De=>De.id===R.logicalZoneId)?.name??Ps[R.logicalZoneId]:void 0,me=m.floors.find(De=>De.id===R.floorId)?.name??"当前楼层";return{name:R.name,zone:O??me,dev:R}}async function G(N){const R=_e(N.deviceId).dev;if(!R){qe.set(N.id,{verdict:"fail",summary:`无法执行单机自检：未获取到设备（${N.deviceId}）资料或资料加载失败，未向现场下发任何指令。`,steps:["1. 前置检查（Pre-check）：设备资料缺失，已中止诊断","2. 下发序列（Sequence）：未发起诊断请求"]}),J=N.id,ae();return}if(R.connectivity==="offline"){qe.set(N.id,{verdict:"fail",summary:`前置检查未通过（FAIL）：「${R.name}」当前通信离线，未向现场 BMS 下发任何覆盖指令。`,steps:["1. 前置检查（Pre-check）：设备离线，已安全中止","2. 下发序列（Sequence）：已跳过（保护现场工况）","3. 诊断建议：优先核查上游网关链路与现场供电状态"]}),J=N.id,ae();return}if(!t.runDeploymentDiagnostic||!n.scope.canEditDeployment){qe.set(N.id,{verdict:"warning",summary:"当前环境或账号权限未开放实时单机诊断接口，未下发试探指令。",steps:["1. 前置检查（Pre-check）：设备在线（资料已核对）","2. 下发序列（Sequence）：未调用真实诊断接口，不生成通过结论"]}),J=N.id,ae();return}try{const O=await t.runDeploymentDiagnostic({requestId:`ftt-alm-${N.id}-${Date.now().toString(36)}`,kind:"device_test",projectId:R.projectId,floorId:R.floorId,objectId:R.id,deviceIds:[R.id]}),me=O.results.find(st=>st.targetId===R.id),De=me?.status==="confirmed";qe.set(N.id,{verdict:De?"pass":"fail",summary:De?`自检通过（PASS）：「${R.name}」已收到网关诊断确认回执（${O.requestId}）。`:`自检未通过（FAIL）：「${R.name}」诊断状态 ${me?.status??"failed"}（${me?.message??"未收到确认回执"}）。`,steps:[`1. 诊断请求编号：${O.requestId}（模式：${O.mode}）`,`2. 设备回执状态：${me?.status??"failed"}${me?.message?` ｜ ${me.message}`:""}`]})}catch(O){qe.set(N.id,{verdict:"fail",summary:`单机自检请求失败：${O instanceof Error?O.message:String(O)}`,steps:["1. 诊断接口返回异常，未确认通过。"]})}J=N.id,ae()}function ae(){const N=$.filter(x=>x.status==="active"&&!we.has(x.id)),R=F.filter(x=>!ve(x).cancelled&&(x.status==="open"||x.status==="assigned"||x.status==="in_progress")),O=$.filter(x=>x.status!=="active").length+xe.size,me=0,De=we.size,st=q.trim().toLowerCase(),ye=$.filter(x=>{const C=we.has(x.id);if(f==="snoozed"){if(!C)return!1}else if(f==="active"){if(x.status!=="active"||C)return!1}else if(f==="acknowledged"){if(x.status!=="acknowledged")return!1}else if(C)return!1;if(W!=="all"&&x.severity!==W)return!1;if(!st)return!0;const ee=_e(x.deviceId);return`${x.title} ${x.message} ${ee.name} ${ee.zone} ${x.deviceId}`.toLowerCase().includes(st)}),Ye=new Map;for(const x of ye){const C=_e(x.deviceId),ee=C.dev?.hardwareBinding?.gatewayId,se=ee?w.find(Ue=>Ue.id===ee&&Ue.floorId===x.floorId):void 0,X=te?ee?`gw:${x.projectId}:${x.floorId}:${ee}`:`dev:${x.projectId}:${x.floorId}:${x.deviceId}`:x.id,je=ee?`根因网关：${se?.name??ee}`:`根因设备：${C.name}`,Ge=Ye.get(X)??{rootLabel:je,items:[]};Ge.items.push(x),Ye.set(X,Ge)}const ke=Array.from(Ye.values());Q==="impact"&&ke.sort((x,C)=>Yn(C.items[0]).costYuan-Yn(x.items[0]).costYuan);const ie=F.filter(x=>{const C=ve(x);if(c==="cancelled"){if(!C.cancelled)return!1}else if(C.cancelled||c==="open"&&(x.status==="resolved"||x.status==="closed")||c==="resolved"&&x.status!=="resolved"||c==="closed"&&x.status!=="closed")return!1;if(!st)return!0;const ee=_e(x.deviceId);return`${x.title} ${x.description} ${x.id} ${C.cmmsNo} ${ee.name}`.toLowerCase().includes(st)});e.innerHTML=`
      <div class="pacom-shell">
        <header class="pacom-header">
          <div class="pacom-header-top">
            <div class="pacom-title-group">
              <h1 class="pacom-title">告警工单</h1>
              ${ca({tree:m,session:n,scope:v,alarmFloorIds:N.map(x=>x.floorId),isOpen:h,searchKeyword:y})}
            </div>

            <div class="pacom-header-meta">
              ${S==="alarms"?`
                  <label style="display:inline-flex; align-items:center; gap:8px; font-size:13px; color:var(--pacom-text-body); cursor:pointer;">
                    <span>根因归并</span>
                    <button type="button" class="pacom-switch" role="switch" aria-checked="${te}" data-toggle-group="1" aria-label="按拓扑根因归并">
                      <span class="pacom-switch-thumb"></span>
                    </button>
                  </label>`:""}
              <span class="pacom-badge ${n.scope.canManageAlarms?"pacom-badge--online":"pacom-badge--warning"}">
                ${n.scope.canManageAlarms?"可处置与转单":"只读权限"}
              </span>
              <button class="pacom-icon-btn" data-refresh-alarms="1" title="刷新告警与工单" aria-label="刷新告警与工单">${ce("refresh-cw",14)}</button>
            </div>
          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="告警工单视图">
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${S==="alarms"}" data-main-tab="alarms">实时告警${Le==="loaded"?`（${$.length-De}）`:Le==="partial"?`（${$.length-De}·不完整）`:"（读取异常）"}</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${S==="workorders"}" data-main-tab="workorders">运维工单${de==="loaded"?`（${F.length}）`:de==="partial"?`（${F.length}·不完整）`:"（读取异常）"}</button>
          </nav>
        </header>

        <div class="pacom-content-page" style="padding:6px 4px 24px;">
          <div class="pacom-kpi-strip" role="region" aria-label="告警闭环状态筛选">
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="active"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${S==="alarms"&&f==="active"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">待处理告警</span>
              <div class="pacom-kpi-value">${Le==="forbidden"?"无权查看":Le==="error"?"加载失败":`${N.length}<span class="pacom-kpi-unit">条${Le==="partial"?"（统计不完整）":""}</span>`}</div>
              <span class="pacom-kpi-delta">点击筛选待处理告警</span>
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="workorders"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${S==="workorders"&&c==="open"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">处理中工单</span>
              <div class="pacom-kpi-value">${de==="forbidden"?"无权查看":de==="error"?"加载失败":`${R.length}<span class="pacom-kpi-unit">单${de==="partial"?"（统计不完整）":""}</span>`}</div>
              <span class="pacom-kpi-delta">已同步 CMMS 跟踪闭环</span>
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="acknowledged"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${S==="alarms"&&f==="acknowledged"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">已闭环生效</span>
              <div class="pacom-kpi-value">${Le==="loaded"||Le==="partial"?`${O}<span class="pacom-kpi-unit">项</span>`:"--"}</div>
              <span class="pacom-kpi-delta">关单后持续 24h 无复发</span>
            </button>
            <div class="pacom-kpi-cell">
              <span class="pacom-kpi-label">关单复发待查</span>
              <div class="pacom-kpi-value" style="color:var(--pacom-status-online);">${Le==="loaded"?`${me}<span class="pacom-kpi-unit">项</span>`:"--"}</div>
              <span class="pacom-kpi-delta">24h 复发自动回标待查</span>
            </div>
          </div>

          ${I?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${a(I)}</span></div>`:""}
          ${E.length>0?`<div class="pacom-alert-banner" data-role="alarm-load-banner">${Le==="partial"||de==="partial"?"部分楼层数据读取失败，统计不完整：":"数据读取受限或失败："}${a(E.slice(0,3).join("；"))}${E.length>3?` 等 ${E.length} 项`:""}</div>`:""}
          ${V?`<div class="pacom-alert-banner">${a(V)}</div>`:""}

          ${S==="alarms"?`
              <section class="pacom-table-card">
                <div class="pacom-table-toolbar">
                  <div class="pacom-table-toolbar-group" style="flex:1; min-width:240px;">
                    <input class="pacom-input" name="alarmSearch" style="max-width:240px;" data-alarm-search placeholder="搜索告警、设备或功能区…" value="${a(q)}" aria-label="搜索告警" />
                    <select class="pacom-select" name="severityFilter" data-severity-filter aria-label="按告警级别筛选">
                      <option value="all" ${W==="all"?"selected":""}>全部级别</option>
                      <option value="critical" ${W==="critical"?"selected":""}>严重</option>
                      <option value="major" ${W==="major"?"selected":""}>重要</option>
                      <option value="minor" ${W==="minor"?"selected":""}>一般</option>
                    </select>
                    <select class="pacom-select" name="alarmSort" data-alarm-sort aria-label="告警排序方式">
                      <option value="impact" ${Q==="impact"?"selected":""}>按影响优先</option>
                      <option value="time" ${Q==="time"?"selected":""}>按触发时间</option>
                    </select>
                    <div class="pacom-tabs" role="group" aria-label="按状态筛选">
                      <button class="pacom-tab" aria-selected="${f==="all"}" data-status-pill="all">全部</button>
                      <button class="pacom-tab" aria-selected="${f==="active"}" data-status-pill="active">待处理</button>
                      <button class="pacom-tab" aria-selected="${f==="acknowledged"}" data-status-pill="acknowledged">已确认</button>
                      <button class="pacom-tab" aria-selected="${f==="snoozed"}" data-status-pill="snoozed">已忽略（${De}）</button>
                    </div>
                  </div>
                  <div class="pacom-table-toolbar-group">
                    ${ue.size>0&&n.scope.canManageAlarms?`<button type="button" class="pacom-btn pacom-btn--primary" data-batch-ack="1">批量确认（${ue.size}）</button>`:""}
                    <span class="pacom-row-sub">${Le==="forbidden"?"无权查看":Le==="error"?"加载失败":`共 ${ke.length} 项${Le==="partial"?"（部分楼层缺失）":""}`}</span>
                  </div>
                </div>
                ${Le==="forbidden"?'<div class="pacom-empty-state"><strong>无权查看告警列表（403）</strong><span>当前账号无权读取所选范围的告警记录，请联系管理员确认权限。</span></div>':Le==="error"?'<div class="pacom-empty-state"><strong>告警列表加载失败</strong><span>接口返回异常，请稍后重试或检查网络与后端服务。</span></div>':Z(v).length===0?'<div class="pacom-empty-state"><strong>当前范围暂无楼层与告警数据</strong><span>该项目尚未建立楼宇或楼层，或暂未分配楼层权限。</span></div>':ke.length===0?'<div class="pacom-empty-state"><strong>当前条件下无告警</strong><span>楼层运行平稳，可切换筛选条件查看全部记录。</span></div>':`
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
                          ${ke.map(x=>{const C=x.items[0],ee=Rs[C.severity]??{label:C.severity,cls:"pacom-badge--neutral"},se=_e(C.deviceId),X=_s(C),je=Yn(C),Ge=J===C.id,Ue=we.get(C.id),Te=!!Ue,j=ue.has(C.id),g=qe.get(C.id);return`
                                <tr>
                                  <td>
                                    <input type="checkbox" name="alarmCheck-${a(C.id)}" data-check-alarm="${a(C.id)}" ${j?"checked":""} ${!r||C.status!=="active"||Te?"disabled":""} aria-label="选择 ${a(C.title)}" />
                                  </td>
                                  <td><span class="pacom-badge ${ee.cls}">${a(ee.label)}</span></td>
                                  <td>
                                    <div style="font-weight:500; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                      <span>${a(C.title)}</span>
                                      ${te?`<span class="pacom-badge pacom-badge--accent">${a(x.rootLabel)}${x.items.length>1?` ｜ 影响 ${x.items.length} 项`:""}</span>`:""}
                                      ${g?`<span class="pacom-badge ${g.verdict==="pass"?"pacom-badge--online":"pacom-badge--critical"}">自检 ${a(g.verdict.toUpperCase())}</span>`:""}
                                    </div>
                                    <div class="pacom-row-sub">${a(C.message)}</div>
                                  </td>
                                  <td>
                                    <div style="font-weight:500;">${a(se.name)}</div>
                                    <div class="pacom-row-sub">${a(se.zone)}</div>
                                  </td>
                                  <td>
                                    <div style="font-weight:500; color:var(--pacom-status-warning);">${a(je.costLabel)}</div>
                                    <div class="pacom-row-sub">${a(je.comfortLabel)}</div>
                                  </td>
                                  <td>
                                    <div style="font-weight:500;">${a(X.duration)}</div>
                                    <div class="pacom-row-sub" style="color:${X.worsening?"var(--pacom-status-warning)":"var(--pacom-status-online)"};">${a(X.trend)}</div>
                                  </td>
                                  <td>
                                    <span class="pacom-badge ${Te?"pacom-badge--neutral":C.status==="active"?"pacom-badge--warning":"pacom-badge--online"}">
                                      ${Te?`忽略 ${a(Ue?.duration)}`:C.status==="active"?"待处理":"已确认"}
                                    </span>
                                  </td>
                                  <td>
                                    <div style="display:flex; justify-content:flex-end; gap:6px; align-items:center;">
                                      ${Te?`<button class="pacom-btn" data-unsnooze="${a(C.id)}" ${r?"":"disabled"}>恢复监控</button>`:`
                                            ${C.status==="active"?`<button class="pacom-btn" data-mark-actioned="${a(C.id)}" ${r?"":"disabled"}>标记已处置</button>`:""}
                                            ${C.workOrderId?'<span class="pacom-badge pacom-badge--accent">已转单</span>':`<button class="pacom-btn pacom-btn--primary" data-to-wo="${a(C.id)}" ${r?"":"disabled"}>转工单</button>`}
                                          `}
                                      <button class="pacom-btn pacom-btn--ghost" data-expand-alarm="${a(C.id)}">${Ge?"收起":"诊断"}</button>
                                    </div>
                                  </td>
                                </tr>
                                ${Ge?`
                                    <tr class="pacom-table-detail-row">
                                      <td colspan="8">
                                        <div class="pacom-wo-workbench" style="gap:14px;">
                                          <div style="display:flex; flex-direction:column; gap:10px;">
                                            <div style="font-size:13px; color:var(--pacom-text-body);">
                                              <strong style="font-weight:500; color:var(--pacom-text-primary);">诊断建议：</strong>${a(Ts(C))}
                                            </div>
                                            ${Ue?`<div class="pacom-info-banner">忽略周期：${a(Ue.duration)} ｜ 原因备注：${a(Ue.reason)}</div>`:""}
                                            ${g?`
                                                <div class="pacom-banner ${g.verdict==="pass"?"pacom-banner--ok":"pacom-banner--critical"}" style="flex-direction:column; align-items:flex-start; gap:6px;">
                                                  <span class="pacom-banner-title">${a(g.summary)}</span>
                                                  <div style="display:flex; flex-direction:column; gap:2px; font-size:12px; color:var(--pacom-text-body);">
                                                    ${g.steps.map(z=>`<span>${a(z)}</span>`).join("")}
                                                  </div>
                                                </div>`:""}
                                            <div class="pacom-row-sub">告警编号 <code>${a(C.id)}</code> ｜ 设备编号 <code>${a(C.deviceId)}</code> ｜ 关联工单 ${a(C.workOrderId??"无")}</div>
                                          </div>
                                          <div style="display:flex; flex-direction:column; gap:8px; padding:12px 14px; border-radius:12px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-xs);">
                                            <strong style="font-size:12px; font-weight:500; color:var(--pacom-text-secondary);">快速验真与处置</strong>
                                            <div style="display:flex; gap:6px; flex-wrap:wrap;">
                                              <button class="pacom-btn pacom-btn--primary" data-run-ftt="${a(C.id)}">单机自检（FTT）</button>
                                              ${!Te&&C.status==="active"?`<button class="pacom-btn" data-open-snooze="${a(C.id)}" ${r?"":"disabled"}>限时忽略</button>`:""}
                                              <button class="pacom-btn" data-go-ts="${a(C.deviceId)}">时序对比 →</button>
                                              <button class="pacom-btn" data-locate-home="${a(C.deviceId)}">定位设备 →</button>
                                            </div>
                                            ${be===C.id?`
                                                <form data-snooze-form="${a(C.id)}" style="display:flex; flex-direction:column; gap:6px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle);">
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
              ${(()=>{const x=Se?F.find(C=>C.id===Se)??null:null;if(x){const C=_e(x.deviceId),ee=ve(x),se=!!(!r||ee.cancelled||x.status==="closed");return`
                  <section class="pacom-section" data-role="wo-workbench">
                    <div class="pacom-section-head">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <button type="button" class="pacom-btn" data-expand-wo="${a(x.id)}">← 返回运维工单列表</button>
                        <h2 class="pacom-section-title">${a(x.title)}</h2>
                        <span class="pacom-badge pacom-badge--accent">${a(ee.cmmsNo)}</span>
                        ${ee.cancelled?'<span class="pacom-badge pacom-badge--neutral">已取消</span>':""}
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <select class="pacom-select" name="woStatus-${a(x.id)}" data-wo-status="${a(x.id)}" aria-label="更新工单状态" ${se?"disabled":""}>
                          ${["open","assigned","in_progress","resolved","closed"].map(X=>`<option value="${X}" ${x.status===X?"selected":""}>${xa[X]}</option>`).join("")}
                          ${t.mode==="demo"?`<option value="cancelled" ${ee.cancelled?"selected":""}>已取消</option>`:""}
                        </select>
                      </div>
                    </div>
                    ${_===x.id?`
                        <form data-close-wo-form="${a(x.id)}" class="pacom-card" style="gap:10px;">
                          <strong style="font-size:13px; font-weight:500;">流转至「${xa[ge]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
                          <div style="display:grid; grid-template-columns:1fr 1fr 140px; gap:8px;">
                            <input class="pacom-input" name="cause" placeholder="故障根因（如：Modbus 端子松动）" value="${a(ee.cause??"")}" required />
                            <input class="pacom-input" name="solution" placeholder="处置方案（如：紧固端子并重启采集确认回读）" value="${a(ee.solution??"")}" required />
                            <input class="pacom-input" name="actualCost" placeholder="实际费用（如 ¥380）" value="${a(ee.actualCost==="--"?"":ee.actualCost)}" />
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
                            ${ee.tasks.map(X=>`
                                <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; font-size:13px; padding:8px 12px; border-radius:10px; background:var(--pacom-surface-primary);">
                                  <span style="display:inline-flex; align-items:center; gap:8px;">
                                    <input type="checkbox" name="woTask-${a(X.id)}" data-wo-task="${a(x.id)}" data-task-id="${a(X.id)}" ${X.done?"checked":""} ${se?"disabled":""} />
                                    <span>${a(X.label)}</span>
                                  </span>
                                  ${X.unit?`<span class="pacom-row-sub">实测：${a(X.reading??"--")} ${a(X.unit)}</span>`:""}
                                </label>`).join("")}
                          </div>
                        </div>
                        <div class="pacom-card" style="gap:8px;">
                          <strong style="font-size:14px; font-weight:500;">全生命周期操作历史</strong>
                          <div style="display:flex; flex-direction:column; gap:6px; font-size:13px; color:var(--pacom-text-body);">
                            ${ee.history.map(X=>`<span>• <span class="pacom-row-sub">${a(X.at)}</span> — ${a(X.text)}</span>`).join("")}
                          </div>
                        </div>
                      </div>
                      <div class="pacom-card" style="gap:10px;">
                        <strong style="font-size:14px; font-weight:500;">工单摘要与费用核算</strong>
                        <div class="pacom-kv-grid">
                          <span class="pacom-kv-label">内部编号</span><span><code>${a(x.id)}</code></span>
                          <span class="pacom-kv-label">CMMS 同步</span><span><code>${a(ee.cmmsNo)}</code> ｜ 已同步</span>
                          <span class="pacom-kv-label">关联设备</span><span>${a(C.name)}（${a(C.zone)}）</span>
                          <span class="pacom-kv-label">处理工作组</span><span>${a(ee.assigneeGroup)}</span>
                          <span class="pacom-kv-label">费用核算</span><span>预估 ${a(ee.estCost)} / 实际 ${a(ee.actualCost)}</span>
                          <span class="pacom-kv-label">故障根因</span><span>${a(ee.cause??"待完单填写")}</span>
                          <span class="pacom-kv-label">处置方案</span><span>${a(ee.solution??"待完单填写")}</span>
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
                      <input class="pacom-input" name="woSearch" style="max-width:240px;" data-alarm-search placeholder="搜索工单标题、编号或设备…" value="${a(q)}" aria-label="搜索工单" />
                      <div class="pacom-tabs" role="group" aria-label="工单状态筛选">
                        <button class="pacom-tab" aria-selected="${c==="all"}" data-wo-pill="all">全部</button>
                        <button class="pacom-tab" aria-selected="${c==="open"}" data-wo-pill="open">进行中</button>
                        <button class="pacom-tab" aria-selected="${c==="resolved"}" data-wo-pill="resolved">已解决</button>
                        <button class="pacom-tab" aria-selected="${c==="closed"}" data-wo-pill="closed">已关闭</button>
                        ${t.mode==="demo"?`<button class="pacom-tab" aria-selected="${c==="cancelled"}" data-wo-pill="cancelled">已取消</button>`:""}
                      </div>
                    </div>
                    <span class="pacom-row-sub">共 ${ie.length} 条工单</span>
                  </div>
                  ${ie.length===0?'<div class="pacom-empty-state"><strong>暂无符合条件的运维工单</strong><span>可在「实时告警」中一键将告警转为运维工单。</span></div>':`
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
                            ${ie.map(C=>{const ee=_e(C.deviceId),se=ve(C),X=!!(!r||se.cancelled||C.status==="closed");return`
                                  <tr>
                                    <td>
                                      <div style="font-weight:500; display:flex; align-items:center; gap:6px;">
                                        <span>${a(C.title)}</span>
                                        ${se.cancelled?'<span class="pacom-badge pacom-badge--neutral">已取消</span>':""}
                                      </div>
                                      <div class="pacom-row-sub">${a(C.description)} ｜ <code>${a(C.id)}</code></div>
                                    </td>
                                    <td>
                                      <div style="font-weight:500;">${a(ee.name)}</div>
                                      <div class="pacom-row-sub">${a(ee.zone)}</div>
                                    </td>
                                    <td>
                                      <div style="font-weight:500;"><code>${a(se.cmmsNo)}</code> <span class="pacom-badge pacom-badge--online">已同步</span></div>
                                      <div class="pacom-row-sub">${a(se.assigneeGroup)} ｜ 预估 ${a(se.estCost)}</div>
                                    </td>
                                    <td>
                                      <div style="display:flex; justify-content:flex-end; gap:6px; align-items:center;">
                                        <select class="pacom-select" name="woStatusList-${a(C.id)}" data-wo-status="${a(C.id)}" aria-label="更新工单状态" ${X?"disabled":""}>
                                          ${["open","assigned","in_progress","resolved","closed"].map(je=>`<option value="${je}" ${C.status===je?"selected":""}>${xa[je]}</option>`).join("")}
                                          ${t.mode==="demo"?`<option value="cancelled" ${se.cancelled?"selected":""}>已取消</option>`:""}
                                        </select>
                                        <button class="pacom-btn" data-expand-wo="${a(C.id)}">进入详情 →</button>
                                      </div>
                                    </td>
                                  </tr>
                                  ${_===C.id?`
                                      <tr class="pacom-table-detail-row">
                                        <td colspan="4">
                                          <form data-close-wo-form="${a(C.id)}" style="display:flex; flex-direction:column; gap:8px; padding:12px; border-radius:12px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-xs);">
                                            <strong style="font-size:13px; font-weight:500;">流转至「${xa[ge]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
                                            <div style="display:grid; grid-template-columns:1fr 1fr 140px; gap:8px;">
                                              <input class="pacom-input" name="cause" placeholder="故障根因（如：Modbus 端子松动）" value="${a(se.cause??"")}" required />
                                              <input class="pacom-input" name="solution" placeholder="处置方案（如：紧固端子并重启采集确认回读）" value="${a(se.solution??"")}" required />
                                              <input class="pacom-input" name="actualCost" placeholder="实际费用（如 ¥380）" value="${a(se.actualCost==="--"?"":se.actualCost)}" />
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
    `,Za(e,{onToggle:()=>{h=!h,ae(),h&&e.querySelector("[data-global-space-search]")?.focus()},onSearch:x=>{y=x,ae();const C=e.querySelector("[data-global-space-search]");C&&(C.focus(),C.setSelectionRange(x.length,x.length))},onPick:x=>{v=x,h=!1,ue.clear(),J=null,Se=null,be=null,_=null,I="",V="",Ae()}}),e.querySelectorAll("[data-main-tab]").forEach(x=>{x.addEventListener("click",()=>{S=x.dataset.mainTab??"alarms",I="",ae()})}),e.querySelectorAll("[data-kpi-filter]").forEach(x=>{x.addEventListener("click",()=>{const C=x.dataset.kpiFilter;I="",C==="workorders"?(S="workorders",c=c==="open"?"all":"open"):(C==="active"||C==="acknowledged")&&(S="alarms",f=f===C?"all":C),ae()})}),e.querySelectorAll("[data-status-pill]").forEach(x=>{x.addEventListener("click",()=>{f=x.dataset.statusPill??"all",ae()})}),e.querySelectorAll("[data-wo-pill]").forEach(x=>{x.addEventListener("click",()=>{c=x.dataset.woPill??"all",ae()})}),e.querySelector("[data-refresh-alarms]")?.addEventListener("click",()=>{I="",Ae()}),e.querySelector("[data-toggle-group]")?.addEventListener("click",()=>{te=!te,ae()}),e.querySelector("[data-severity-filter]")?.addEventListener("change",x=>{W=x.currentTarget.value,ae()}),e.querySelector("[data-alarm-sort]")?.addEventListener("change",x=>{Q=x.currentTarget.value??"impact",ae()}),e.querySelector("[data-alarm-search]")?.addEventListener("input",x=>{const C=x.currentTarget,ee=C.selectionStart??C.value.length;q=C.value,ae();const se=e.querySelector("[data-alarm-search]");se&&(se.focus(),se.setSelectionRange(ee,ee))}),e.querySelectorAll("[data-check-alarm]").forEach(x=>{x.addEventListener("change",()=>{if(!r)return;const C=x.dataset.checkAlarm;C&&(x.checked?ue.add(C):ue.delete(C),ae())})}),e.querySelector("[data-batch-ack]")?.addEventListener("click",async()=>{if(!r)return;V="";const x=new Set($.filter(ee=>ee.status==="active"&&!we.has(ee.id)).map(ee=>ee.id)),C=Array.from(ue).filter(ee=>x.has(ee));if(C.length===0){ue.clear(),ae();return}try{for(const ee of C)await t.acknowledgeAlarm(ee,"告警中心批量确认"),xe.set(ee,"批量确认处置");ue.clear(),I=`已批量确认 ${C.length} 条告警，未来 24 小时持续校验无复发。`,await Ae()}catch(ee){V=ee instanceof Error?ee.message:String(ee),ae()}}),e.querySelectorAll("[data-expand-alarm]").forEach(x=>{x.addEventListener("click",()=>{const C=x.dataset.expandAlarm??null;J=J===C?null:C,be=null,ae()})}),e.querySelectorAll("[data-expand-wo]").forEach(x=>{x.addEventListener("click",()=>{const C=x.dataset.expandWo??null;Se=Se===C?null:C,ae()})}),e.querySelectorAll("[data-run-ftt]").forEach(x=>{x.addEventListener("click",()=>{const C=$.find(ee=>ee.id===x.dataset.runFtt);C&&G(C)})}),e.querySelectorAll("[data-open-snooze]").forEach(x=>{x.addEventListener("click",()=>{r&&(be=x.dataset.openSnooze??null,ae())})}),e.querySelector("[data-cancel-snooze]")?.addEventListener("click",()=>{be=null,ae()}),e.querySelectorAll("[data-snooze-form]").forEach(x=>{x.addEventListener("submit",C=>{if(C.preventDefault(),!r)return;const ee=x.dataset.snoozeForm;if(!ee)return;const se=new FormData(x),X=String(se.get("duration")??"24h"),je=String(se.get("reason")??"").trim()||"现场核查中";we.set(ee,{duration:X,reason:je}),ue.delete(ee),be=null,I=`已限时忽略该告警（${X} ｜ ${je}），可在「已忽略」页签中随时恢复。`,ae()})}),e.querySelectorAll("[data-unsnooze]").forEach(x=>{x.addEventListener("click",()=>{if(!r)return;const C=x.dataset.unsnooze;C&&(we.delete(C),I="已恢复该告警的实时监控。",ae())})}),e.querySelectorAll("[data-go-ts]").forEach(x=>{x.addEventListener("click",()=>{const C=x.dataset.goTs??"";window.location.hash=`#analysis?tab=timeseries&device=${encodeURIComponent(C)}`})}),e.querySelectorAll("[data-locate-home]").forEach(x=>{x.addEventListener("click",()=>{const C=x.dataset.locateHome??"";window.location.hash=C?`#home?device=${encodeURIComponent(C)}`:"#home"})}),e.querySelectorAll("[data-mark-actioned]").forEach(x=>{x.addEventListener("click",async()=>{if(!r)return;V="";const C=x.dataset.markActioned;try{await t.acknowledgeAlarm(C,"现场自处理完成（Mark Actioned）"),xe.set(C,"现场自处理完成"),ue.delete(C),I="已标记处置完成，系统将在未来 24 小时持续校验是否复发。",await Ae()}catch(ee){V=ee instanceof Error?ee.message:String(ee),ae()}})}),e.querySelectorAll("[data-to-wo]").forEach(x=>{x.addEventListener("click",async()=>{if(!r)return;V="";const C=$.find(ee=>ee.id===x.dataset.toWo);if(C)try{await t.createWorkOrder({floorId:C.floorId,deviceId:C.deviceId,alarmId:C.id,title:`处置告警：${C.title}`,description:C.message}),I=`已将「${C.title}」转为运维工单并同步 CMMS。`,await Ae()}catch(ee){V=ee instanceof Error?ee.message:String(ee),ae()}})}),e.querySelectorAll("[data-wo-status]").forEach(x=>{x.addEventListener("change",async()=>{if(!r)return;const C=x.dataset.woStatus,ee=x.value;if(V="",ee==="cancelled"){if(t.mode!=="demo")return;const se=F.find(X=>X.id===C);if(se){const X=ve(se);X.cancelled=!0,X.history.unshift({at:"刚刚",text:"将工单标记为「已取消」（不计入已关闭闭环率）"}),I="工单已移入「已取消」分类并锁定编辑。",ae()}return}if(ee==="resolved"||ee==="closed"){_=C,ge=ee,ae();return}try{await t.updateWorkOrderStatus(C,ee);const se=F.find(X=>X.id===C);se&&ve(se).history.unshift({at:"刚刚",text:`状态变更为「${xa[ee]}」`}),I="工单状态已更新并写入审计日志。",await Ae()}catch(se){V=se instanceof Error?se.message:String(se),await Ae()}})}),e.querySelector("[data-cancel-close-wo]")?.addEventListener("click",()=>{_=null,ae()}),e.querySelectorAll("[data-close-wo-form]").forEach(x=>{x.addEventListener("submit",async C=>{if(C.preventDefault(),!r)return;const ee=x.dataset.closeWoForm,se=new FormData(x),X=String(se.get("cause")??"").trim(),je=String(se.get("solution")??"").trim(),Ge=String(se.get("actualCost")??"").trim();try{await t.updateWorkOrderStatus(ee,ge);const Ue=F.find(Te=>Te.id===ee);if(Ue){const Te=ve(Ue);Te.cause=X,Te.solution=je,Ge&&(Te.actualCost=Ge),Te.history.unshift({at:"刚刚",text:`流转至「${xa[ge]}」｜ 根因：${X}`})}_=null,Se=ee,I=`工单已更新为「${xa[ge]}」，根因与方案已沉淀归档。`,await Ae()}catch(Ue){V=Ue instanceof Error?Ue.message:String(Ue),ae()}})}),e.querySelectorAll("[data-wo-task]").forEach(x=>{x.addEventListener("change",()=>{if(!r)return;const C=F.find(X=>X.id===x.dataset.woTask);if(!C)return;const se=ve(C).tasks.find(X=>X.id===x.dataset.taskId);se&&(se.done=x.checked),ae()})})}await Ae()}const Ns=ce("chevron-down",12),jn=[{id:"energy",label:"能源",desc:"分项能耗、峰谷负荷与节能基线对比"},{id:"environment",label:"环境",desc:"ASHRAE 舒适带、室内温湿度与 CO₂ 空气质量"},{id:"occupancy",label:"占用",desc:"工位与会议室空间利用率分析"},{id:"health",label:"设备健康",desc:"在线率、通信延迟与数采断流分布"},{id:"carbon",label:"碳排放",desc:"等效碳排强度与节能减碳基线"}],Us={energy:{title:"分项能耗构成与节能估算",summary:"已实现月度节省约 ¥ 1,420（潜在可再挖潜 ¥ 680），主要来自非占用时段暖通降载。",items:[{name:"暖通空调系统",pct:54.2,detail:"1,206 kWh",color:"var(--pacom-accent-solid)"},{name:"智能照明回路",pct:28.6,detail:"637 kWh",color:"var(--pacom-brand)"},{name:"实验仪器与插座",pct:12.4,detail:"276 kWh",color:"var(--pacom-status-online)"},{name:"网关与公共设施",pct:4.8,detail:"107 kWh",color:"var(--pacom-text-muted)"}]},environment:{title:"ASHRAE 舒适带与室内空气质量",summary:"全天温湿度综合达标率 96.2%，室内空间 CO₂ 全程低于 650 ppm。",items:[{name:"温度舒适区间（22–25°C）",pct:96.2,detail:"均温 23.4°C",color:"var(--pacom-status-online)"},{name:"相对湿度达标（40–60%）",pct:94.5,detail:"均湿 51%",color:"var(--pacom-accent-solid)"},{name:"室内 CO₂ 优良（<600 ppm）",pct:98.1,detail:"峰值 540 ppm",color:"var(--pacom-brand)"}]},occupancy:{title:"空间类型利用率分布",summary:"工作日 09:30–17:30 为使用高峰，午间与晚间具备进一步节能空间。",items:[{name:"东侧实验区",pct:74,detail:"高频使用",color:"var(--pacom-accent-solid)"},{name:"702 会议室",pct:62,detail:"日均 4.8 小时",color:"var(--pacom-brand)"},{name:"西侧办公区",pct:52,detail:"弹性工位",color:"var(--pacom-status-online)"}]},health:{title:"子系统在线与通信健康度",summary:"边缘网关与照明/传感链路运行稳定，1 台 VAV 离线待复核。",items:[{name:"照明与调光回路",pct:100,detail:"全部在线",color:"var(--pacom-status-online)"},{name:"环境传感网络",pct:100,detail:"延迟 18 ms",color:"var(--pacom-accent-solid)"},{name:"暖通末端控制",pct:50,detail:"1 台离线",color:"var(--pacom-status-warning)"}]},carbon:{title:"碳排放来源拆解",summary:"按华南电网排放因子折算，本周期较基线减少碳排约 86 kgCO₂e。",items:[{name:"暖通制冷碳排",pct:54.2,detail:"634 kgCO₂e",color:"var(--pacom-accent-solid)"},{name:"照明用电碳排",pct:28.6,detail:"335 kgCO₂e",color:"var(--pacom-brand)"},{name:"设备与基础负荷",pct:17.2,detail:"201 kgCO₂e",color:"var(--pacom-text-muted)"}]}},Vs=[{name:"14:00–16:00 峰值时段（主空调主机 + FCU）",pct:88,detail:"峰值 42.6 kW",color:"var(--pacom-status-warning)"},{name:"10:00–12:00 上午高峰（实验区全负荷）",pct:76,detail:"36.8 kW",color:"var(--pacom-accent-solid)"},{name:"19:00–21:00 晚间值守（基础照明与通风）",pct:29,detail:"14.2 kW",color:"var(--pacom-status-online)"}],ga=["#0088cc","#2e9461","#d97706","#6d4aff","#c2410c","#202a44"];function Hs(e,t){const n=Number(String(e).replaceAll(",","")),o=t??"";return Number.isFinite(n)?o==="kWh"&&Math.abs(n)>=1e4?{value:(n/1e3).toFixed(1),unit:"MWh",title:`精确值：${n.toLocaleString("en-US")} kWh`}:{value:Number.isInteger(n)?n.toLocaleString("en-US"):n.toLocaleString("en-US",{maximumFractionDigits:1}),unit:o,title:`${n.toLocaleString("en-US")} ${o}`.trim()}:{value:e,unit:o,title:`${e} ${o}`.trim()}}function Ws(e,t){const n=Math.max(...e.series.map($=>Math.max($.value,$.baseline??0)),1),o=46,l=34,d=36,r=Math.max(e.series.length*(o+l)+d*2,620),m=228,p=184,v=132,h=[0,.25,.5,.75,1].map($=>{const F=Math.round(p-$*v);return`<line x1="${d-8}" y1="${F}" x2="${r-18}" y2="${F}" stroke="oklch(85.12% 0 107 / 0.55)" stroke-dasharray="${$===0?"0":"3 3"}" />`}).join(""),y=e.series.map(($,F)=>{const w=d+F*(o+l),S=Math.max(0,Math.round($.value/n*v)),f=p-S,c=typeof $.baseline=="number"&&$.value>$.baseline*1.08,W=c?`<rect x="${w-8}" y="34" width="${o+16}" height="${p-34}" rx="8" fill="oklch(58.53% 0.2203 26.56 / 0.09)" />`:"",Q=typeof $.baseline=="number"?`<line x1="${w-5}" y1="${Math.round(p-$.baseline/n*v)}" x2="${w+o+5}" y2="${Math.round(p-$.baseline/n*v)}" stroke="var(--pacom-brand)" stroke-width="1.5" stroke-dasharray="3 2" opacity="0.6" />`:"",te=t&&(c||F===1)?`<g><title>${c?"事件：告警触发 / 负荷超基线":"事件：执行节能排程下发"}</title><circle cx="${w+o/2}" cy="18" r="7" fill="${c?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"}" /><text x="${w+o/2}" y="21" text-anchor="middle" font-size="8.5" font-weight="500" fill="#fff">${c?"!":"S"}</text></g>`:"",q=$.value>=1e4?`${($.value/1e3).toFixed(1)}k`:$.value.toLocaleString("en-US");return`
        ${W}
        ${Q}
        ${te}
        <g>
          <title>${a($.label)}：实测 ${$.value.toLocaleString("en-US")} ${a(e.unit)}${$.baseline!==void 0?` / 基线 ${$.baseline.toLocaleString("en-US")} ${a(e.unit)}`:""}</title>
          <rect x="${w}" y="${f}" width="${o}" height="${S}" rx="7" fill="${c?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"}" opacity="0.88" />
        </g>
        <text x="${w+o/2}" y="${f-8}" text-anchor="middle" font-size="11" font-weight="500" fill="var(--pacom-text-primary)">${q}</text>
        <text x="${w+o/2}" y="${p+22}" text-anchor="middle" font-size="11" fill="var(--pacom-text-secondary)">${a($.label)}</text>
      `}).join("");return`
    <svg viewBox="0 0 ${r} ${m}" style="width:100%; height:232px; display:block;" role="img" aria-label="${a(e.category)} 趋势图">
      ${h}
      ${y}
    </svg>
  `}function Zs(e,t){const n=e.connectivity==="offline";if(e.category==="hvac"){const o=Number(e.telemetry.setpoint?.value??24);return[{id:`${e.id}:temp`,deviceId:e.id,deviceName:e.name,pointKey:"temp",label:"室内温度",unit:"°C",points:n?[23.8,24,24.1,null,null,null,null,null]:[o+.8,o+.6,o+.3,o,o-.2,o+.1,o+.2,o],offline:n,colorIdx:t},{id:`${e.id}:setpoint`,deviceId:e.id,deviceName:e.name,pointKey:"setpoint",label:"设定温度",unit:"°C",points:n?[24,24,24,null,null,null,null,null]:[o,o,o,o,o,o,o,o],offline:n,colorIdx:t+1},{id:`${e.id}:valve`,deviceId:e.id,deviceName:e.name,pointKey:"valve",label:"冷阀开度",unit:"%",points:n?[42,46,51,null,null,null,null,null]:[20,24,38,62,74,68,52,30],offline:n,colorIdx:t+2}]}if(e.category==="lighting"){const o=Number(e.telemetry.dimming?.value??60);return[{id:`${e.id}:dimming`,deviceId:e.id,deviceName:e.name,pointKey:"dimming",label:"回路亮度",unit:"%",points:[0,0,Math.round(o*.8),o,o,Math.round(o*.6),o,Math.round(o*.9)],offline:n,colorIdx:t},{id:`${e.id}:power`,deviceId:e.id,deviceName:e.name,pointKey:"power",label:"实时功率",unit:"W",points:[12,12,220,285,290,175,280,245],offline:n,colorIdx:t+1}]}if(e.category==="sensor"){const o=Number(e.telemetry.temp?.value??23.4);return[{id:`${e.id}:temp`,deviceId:e.id,deviceName:e.name,pointKey:"temp",label:"室内温度",unit:"°C",points:[o-.5,o-.3,o,o+.3,o+.5,o+.2,o+.1,o],offline:n,colorIdx:t},{id:`${e.id}:co2`,deviceId:e.id,deviceName:e.name,pointKey:"co2",label:"CO₂ 浓度",unit:"ppm",points:[410,415,440,520,580,540,495,430],offline:n,colorIdx:t+1},{id:`${e.id}:humidity`,deviceId:e.id,deviceName:e.name,pointKey:"humidity",label:"相对湿度",unit:"%RH",points:[49,50,51,52,53,51,50,49],offline:n,colorIdx:t+2}]}return[{id:`${e.id}:latency`,deviceId:e.id,deviceName:e.name,pointKey:"latency",label:"心跳延迟",unit:"ms",points:[16,18,17,19,18,17,18,18],offline:n,colorIdx:t}]}function Gs(e){const t=e.points.filter(m=>typeof m=="number");if(!t.length)return{min:"-",avg:"-",max:"-",curr:"离线"};const n=Math.min(...t),o=Math.max(...t),l=t.reduce((m,p)=>m+p,0)/t.length,d=e.points[e.points.length-1],r=m=>Math.abs(m)<100&&!Number.isInteger(m)?m.toFixed(1):Math.round(m).toString();return{min:r(n),avg:l.toFixed(Math.abs(l)<100?1:0),max:r(o),curr:typeof d=="number"?r(d):"离线"}}function Ks(e,t,n){const o=["00:00","03:00","06:00","09:00","12:00","15:00","18:00","21:00"];if(!e.length)return'<div class="pacom-empty-state"><strong>尚未勾选设备测点</strong><span>请在左侧展开设备并勾选 1 个或多个测点以开始多点时序对比。</span></div>';const l=(r,m)=>{const f=[];for(const _ of r)for(const ge of _.points)typeof ge=="number"&&f.push(ge);const c=f.length?Math.min(...f)*.92:0,W=f.length?Math.max(...f)*1.08:100,Q=Math.max(W-c,1),te=[0,.5,1].map(_=>{const ge=Math.round(26+106*(1-_)),ue=(c+Q*_).toFixed(Q<15?1:0);return`
          <line x1="44" y1="${ge}" x2="662" y2="${ge}" stroke="oklch(85.12% 0 107 / 0.5)" stroke-dasharray="${_===0?"0":"3 3"}" />
          <text x="38" y="${ge+3}" text-anchor="end" font-size="10" fill="var(--pacom-text-secondary)">${ue}</text>
        `}).join(""),q=o.map((_,ge)=>`<text x="${44+ge/(o.length-1)*618}" y="152" text-anchor="middle" font-size="10" fill="var(--pacom-text-secondary)">${_}</text>`).join(""),J=r.map((_,ge)=>{const ue=ga[(_.colorIdx+ge)%ga.length],we=_.points,xe=[];let qe=44,Re=26+106/2,Fe=!1;we.forEach((de,E)=>{const I=44+E/(we.length-1)*618;if(typeof de=="number"){const V=26+106*(1-(de-c)/Q);xe.push(`${I.toFixed(1)},${V.toFixed(1)}`),qe=I,Re=V}else Fe=!0});const Le=n?we.map((de,E)=>{if(typeof de!="number")return null;const I=44+E/(we.length-1)*618,Z=26+106*(1-(de*.96-c)/Q);return`${I.toFixed(1)},${Z.toFixed(1)}`}).filter(Boolean).join(" "):"";return`
          ${Le?`<polyline fill="none" stroke="${ue}" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.42" points="${Le}" />`:""}
          ${xe.length?`<polyline fill="none" stroke="${ue}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="${xe.join(" ")}" />`:""}
          ${Fe?`<line x1="${qe.toFixed(1)}" y1="${Re.toFixed(1)}" x2="662" y2="${Re.toFixed(1)}" stroke="var(--pacom-status-offline)" stroke-width="1.6" stroke-dasharray="4 4" /><text x="658" y="${Re-6}" text-anchor="end" font-size="10" fill="var(--pacom-status-warning)">No Data（断流离线）</text>`:""}
        `}).join(""),Se=`
      <g><title>09:00 自动执行早间预冷排程</title><circle cx="${44+3/7*618}" cy="12" r="6" fill="var(--pacom-accent-solid)" /><text x="${44+3/7*618}" y="14.8" text-anchor="middle" font-size="7.5" font-weight="500" fill="#fff">S</text></g>
      <g><title>15:00 VAV-02 通信离线告警</title><circle cx="${44+5/7*618}" cy="12" r="6" fill="var(--pacom-status-warning)" /><text x="${44+5/7*618}" y="15" text-anchor="middle" font-size="8" fill="#fff">!</text></g>
    `,be=r.map((_,ge)=>{const ue=ga[(_.colorIdx+ge)%ga.length],we=Gs(_);return`
          <tr>
            <td><span style="display:inline-flex; align-items:center; gap:6px;"><span style="width:7px; height:7px; border-radius:50%; background:${ue};"></span>${a(_.deviceName)} ｜ ${a(_.label)}</span></td>
            <td><strong>${a(we.curr)}</strong> <span class="pacom-row-sub">${a(_.unit)}</span></td>
            <td>${a(we.min)} <span class="pacom-row-sub">${a(_.unit)}</span></td>
            <td>${a(we.avg)} <span class="pacom-row-sub">${a(_.unit)}</span></td>
            <td>${a(we.max)} <span class="pacom-row-sub">${a(_.unit)}</span></td>
          </tr>`}).join("");return`
      <div class="pacom-card" style="padding:14px 16px; gap:10px;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
          <strong style="font-size:13px; font-weight:500;">${a(m)}</strong>
          <div style="display:flex; gap:10px; flex-wrap:wrap; font-size:12px;">
            ${r.map((_,ge)=>`<span style="display:inline-flex; align-items:center; gap:5px;"><span style="width:8px; height:8px; border-radius:50%; background:${ga[(_.colorIdx+ge)%ga.length]};"></span>${a(_.deviceName)}｜${a(_.label)}</span>`).join("")}
          </div>
        </div>
        <svg viewBox="0 0 680 158" style="width:100%; height:158px; display:block;">
          ${te}
          ${q}
          ${Se}
          ${J}
        </svg>
        <div class="pacom-table-wrap" style="border-top:var(--hw) solid var(--pacom-border-subtle); padding-top:6px;">
          <table class="pacom-table" style="font-size:12px;">
            <thead><tr><th>测点</th><th>当前值</th><th>最小值 (Min)</th><th>平均值 (Avg)</th><th>最大值 (Max)</th></tr></thead>
            <tbody>${be}</tbody>
          </table>
        </div>
      </div>
    `};if(t==="shared")return l(e,"单图叠合对比（Shared）");const d=new Map;for(const r of e){const m=d.get(r.unit)??[];m.push(r),d.set(r.unit,m)}return Array.from(d.entries()).map(([r,m])=>l(m,`按单位分组泳道（${r}）`)).join("")}function Ys(e){const t=[["时段",`数值 (${e.unit})`,`基线 (${e.unit})`].join(","),...e.series.map(d=>[d.label,String(d.value),d.baseline!==void 0?String(d.baseline):""].join(","))],n=new Blob([`\uFEFF${t.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),o=URL.createObjectURL(n),l=document.createElement("a");l.href=o,l.download=`pacom-${e.category}-${e.range}.csv`,l.click(),URL.revokeObjectURL(o)}function Xs(e){const t=["00:00","03:00","06:00","09:00","12:00","15:00","18:00","21:00"],n=["时间",...e.map(m=>`${m.deviceName}｜${m.label}(${m.unit})`)].join(","),o=t.map((m,p)=>[m,...e.map(v=>String(v.points[p]??"No Data"))].join(",")),l=new Blob([`\uFEFF${[n,...o].join(`
`)}`],{type:"text/csv;charset=utf-8;"}),d=URL.createObjectURL(l),r=document.createElement("a");r.href=d,r.download="pacom-timeseries-export.csv",r.click(),URL.revokeObjectURL(d)}async function Js(e,t,n){const o=new URLSearchParams(window.location.hash.split("?")[1]??""),l=o.get("tab"),d=o.get("cat"),r=o.get("device"),m=o.get("points"),p=o.get("mode"),v=o.get("interval");let h=l==="timeseries"?"timeseries":d&&jn.some(Ye=>Ye.id===d)?d:"energy",y="7d",$="2026-11-16",F="2026-11-23";const w=await t.getSpatialTree(),S=ta(w,n.scope),f=!!n.scope.allowedZoneIds?.length,c=t.mode!=="demo";function W(Ye){if(S.projects.length===0)return{scope:{level:"all-projects"},scopeId:"",scopeLabel:"暂无授权空间",floorIds:[]};const ke=S.floors[0],ie=ke?S.buildings.find(se=>se.id===ke.buildingId):S.buildings[0],fe=ie?S.projects.find(se=>se.id===ie.projectId):S.projects[0],x=()=>ke&&ie&&fe?{scope:{level:"floor",projectId:fe.id,buildingId:ie.id,floorId:ke.id},scopeId:ke.id,scopeLabel:`${fe.name} / ${ie.name} / ${ke.name}`,floorIds:[ke.id]}:ie&&fe?{scope:{level:"building",projectId:fe.id,buildingId:ie.id},scopeId:ie.id,scopeLabel:`${fe.name} / ${ie.name}`,floorIds:[]}:{scope:{level:"project",projectId:fe.id},scopeId:fe.id,scopeLabel:fe.name,floorIds:[]};if(Ye.level==="floor"){const se=S.floors.find(X=>X.id===Ye.floorId);if(se){const X=S.buildings.find(Ge=>Ge.id===se.buildingId),je=X?S.projects.find(Ge=>Ge.id===X.projectId):void 0;return{scope:{level:"floor",projectId:je?.id??Ye.projectId,buildingId:X?.id??Ye.buildingId,floorId:se.id},scopeId:se.id,scopeLabel:[je?.name,X?.name,se.name].filter(Boolean).join(" / "),floorIds:[se.id]}}return x()}if(f)return x();if(Ye.level==="building"){const se=S.buildings.find(X=>X.id===Ye.buildingId);if(se){const X=S.projects.find(je=>je.id===se.projectId);return{scope:{level:"building",projectId:X?.id??Ye.projectId,buildingId:se.id},scopeId:se.id,scopeLabel:[X?.name,`${se.name}（整栋）`].filter(Boolean).join(" / "),floorIds:S.floors.filter(je=>je.buildingId===se.id).map(je=>je.id)}}return x()}if(Ye.level==="project"){const se=S.projects.find(X=>X.id===Ye.projectId);if(se){const X=new Set(S.buildings.filter(je=>je.projectId===se.id).map(je=>je.id));return{scope:{level:"project",projectId:se.id},scopeId:se.id,scopeLabel:`${se.name}（全园区）`,floorIds:S.floors.filter(je=>X.has(je.buildingId)).map(je=>je.id)}}return x()}const C=S.projects[0],ee=new Set(S.buildings.filter(se=>se.projectId===C.id).map(se=>se.id));return{scope:{level:"project",projectId:C.id},scopeId:C.id,scopeLabel:`${C.name}（全园区）`,floorIds:S.floors.filter(se=>ee.has(se.buildingId)).map(se=>se.id)}}const Q=W(La());let te=Q.scope,q=!1,J="",Se=Q.scopeId,be=Q.scopeLabel,_=Q.floorIds,ge="chart",ue=!c,we="breakdown",xe=!1,qe=null,Re=null,Fe=0,Le=0,de=!1,E="",I=[];const V=new Map;let Z=[];const ve=new Set,Ae=new Set;let _e=[];function G(Ye){if(V.clear(),Z=[],c){ve.clear(),Ae.clear(),_e=[];return}I.forEach((ie,fe)=>{const x=Zs(ie,fe);V.set(ie.id,x),Z.push(...x)}),ve.clear(),Ae.clear();const ke=[];if(Ye&&m?m.split(",").forEach(ie=>{Z.some(fe=>fe.id===ie)&&ke.push(ie)}):Ye&&r&&V.has(r)&&(V.get(r)??[]).slice(0,2).forEach(ie=>ke.push(ie.id)),!ke.length){const ie=I.find(C=>C.category==="hvac"),fe=I.find(C=>C.category==="sensor"),x=I.find(C=>C.category==="lighting");ie&&(V.get(ie.id)??[]).slice(0,2).forEach(C=>ke.push(C.id)),fe&&(V.get(fe.id)??[]).slice(0,1).forEach(C=>ke.push(C.id)),x&&(V.get(x.id)??[]).slice(0,1).forEach(C=>ke.push(C.id)),ke.length||Z.slice(0,3).forEach(C=>ke.push(C.id))}ke.forEach(ie=>ve.add(ie)),I.filter((ie,fe)=>fe<2||(V.get(ie.id)??[]).some(x=>ve.has(x.id))).forEach(ie=>Ae.add(ie.id)),_e=[{id:"fav-hvac",name:"空调温控与 CO₂ 联动对照",pointIds:Z.filter(ie=>ie.pointKey==="temp"||ie.pointKey==="setpoint"||ie.pointKey==="co2").slice(0,4).map(ie=>ie.id),mode:"grouped",interval:"1h"},{id:"fav-light",name:"照明回路亮度与功率对比",pointIds:Z.filter(ie=>ie.pointKey==="dimming"||ie.pointKey==="power").slice(0,4).map(ie=>ie.id),mode:"grouped",interval:"15m"}]}async function ae(Ye){const ke=++Le,ie=[..._],fe=await Promise.all(ie.map(x=>t.getFloorDevices(x).catch(()=>[])));ke===Le&&(I=fe.flat(),G(Ye))}await ae(!0);let N=p==="shared"||p==="grouped"?p:"grouped",R=v==="15m"||v==="1h"||v==="1d"?v:"1h",O=!1,me="";function De(){return y==="custom"&&!c?"30d":y==="custom"?"7d":y}async function st(){const Ye=++Fe,ke=Se,ie=be;if(!ke){qe=null,Re=null,de=!1,E="",ye();return}const fe=h==="timeseries"?"energy":h,x=De();de=!0,E="",ye();try{const C=await t.getAnalysisReport(fe,x,ke);if(Ye!==Fe)return;if(C?.scopeId!==ke||C.category!==fe||C.range!==x)throw new Error("报表范围、分类或期间与当前选择不一致，请重新加载。");qe=C,Re={scopeId:ke,scopeLabel:ie,category:fe,range:x},de=!1,ye()}catch(C){if(Ye!==Fe)return;qe=null,Re=null,de=!1,E=C instanceof Error?C.message:String(C),ye()}}function ye(){if(!Se){e.innerHTML=`
        <div class="pacom-shell">
          <header class="pacom-header">
            <div class="pacom-header-top">
              <div class="pacom-title-group">
                <h1 class="pacom-title">数据分析</h1>
                ${ca({tree:S,session:n,scope:te,isOpen:q,searchKeyword:J})}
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
      `;return}const Ye=h==="timeseries",ke=h==="timeseries"?"energy":h,ie=De(),fe=!!(!de&&!E&&qe&&Re&&Re.scopeId===Se&&Re.category===ke&&Re.range===ie),x=jn.find(j=>j.id===ke)??jn[0],C=fe?qe:null,ee=te.level==="floor"?te.floorId:null,se=ee?S.floors.find(j=>j.id===ee):S.floors.find(j=>_.includes(j.id)&&!!j.plan?.imageUrl),X=C?C.zoneBreakdown.filter(j=>j.status==="warning"):[],je=Us[ke],Ge=C?Math.max(...C.zoneBreakdown.map(j=>j.value),1):1,Ue=Z.filter(j=>ve.has(j.id)),Te=Ye?!c&&!de&&Ue.length>0:fe;e.innerHTML=`
      <div class="pacom-shell">
        <header class="pacom-header">
          <div class="pacom-header-top">
            <div class="pacom-title-group">
              <h1 class="pacom-title">数据分析</h1>
              ${ca({tree:S,session:n,scope:te,isOpen:q,searchKeyword:J})}
            </div>
            <div class="pacom-header-meta" style="flex-wrap:nowrap; flex-shrink:0;">
              <select class="pacom-select" name="analysisRange" data-range-select aria-label="选择时间范围" style="height:32px; width:108px;">
                <option value="today" ${y==="today"?"selected":""}>今日</option>
                <option value="7d" ${y==="7d"?"selected":""}>近 7 天</option>
                <option value="30d" ${y==="30d"?"selected":""}>近 30 天</option>
                ${c?"":`<option value="custom" ${y==="custom"?"selected":""}>自定义范围</option>`}
              </select>
              <button class="pacom-btn" data-export-csv="1" ${Te?"":"disabled"}>导出 CSV</button>
              ${Ye?"":`<button class="pacom-btn ${xe?"pacom-btn--primary":""}" data-toggle-canvas="1">${xe?"关闭对照":"空间对照"}</button>`}
            </div>
          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="分析维度">
            ${jn.map(j=>`<button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${h===j.id}" data-cat="${j.id}">${j.label}</button>`).join("")}
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${h==="timeseries"}" data-cat="timeseries">多点时序</button>
          </nav>
          ${y==="custom"?`
              <div class="pacom-header-toolbar" style="justify-content:flex-end;">
                <div style="display:inline-flex; align-items:center; gap:8px; font-size:12px;">
                  <span class="pacom-row-sub">自定义统计区间（最长支持 371 天）：</span>
                  <input class="pacom-input" name="customStart" type="date" style="width:136px; height:28px;" value="${a($)}" data-custom-start />
                  <span class="pacom-row-sub">至</span>
                  <input class="pacom-input" name="customEnd" type="date" style="width:136px; height:28px;" value="${a(F)}" data-custom-end />
                </div>
              </div>`:""}
        </header>

        ${Ye?c?`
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
                    <span class="pacom-row-sub">已选 ${Ue.length} 个测点</span>
                  </div>
                  <div style="display:flex; flex-direction:column; gap:4px;">
                    <span class="pacom-row-sub">常用收藏视图</span>
                    ${_e.map(j=>`<button type="button" class="pacom-btn" style="height:28px; justify-content:flex-start; font-size:12px;" data-load-fav="${a(j.id)}">${ce("star",14)}<span style="overflow:hidden;text-overflow:ellipsis;">${a(j.name)}</span></button>`).join("")}
                    <button type="button" class="pacom-btn pacom-btn--ghost" style="height:26px; font-size:12px;" data-save-fav="1">+ 保存当前为收藏</button>
                  </div>
                </div>
                <div class="pacom-list">
                  ${I.map(j=>{const g=V.get(j.id)??[],z=Ae.has(j.id),H=g.filter(oe=>ve.has(oe.id)).length;return`
                        <div style="display:flex; flex-direction:column; gap:2px;">
                          <button type="button" class="pacom-row" data-ts-expand="${a(j.id)}" style="cursor:pointer; justify-content:space-between;" title="${a(j.name)}">
                            <div style="display:flex; align-items:center; gap:6px; min-width:0; flex:1;">
                              <span style="display:inline-flex; transition:transform 140ms ease; transform:rotate(${z?"0deg":"-90deg"}); opacity:0.65;">${Ns}</span>
                              <div style="min-width:0; flex:1; text-align:left;">
                                <div class="pacom-row-title" style="font-size:13px;">${a(j.name)}</div>
                                <div class="pacom-row-sub">${g.length} 个测点 ｜ ${j.connectivity==="online"?"在线":"离线"}</div>
                              </div>
                            </div>
                            ${H>0?`<span class="pacom-badge pacom-badge--accent">${H}</span>`:""}
                          </button>
                          ${z?`<div style="display:flex; flex-direction:column; gap:2px; padding-left:20px; padding-bottom:4px;">
                                  ${g.map(oe=>{const Be=ve.has(oe.id),ze=ga[oe.colorIdx%ga.length];return`
                                        <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding:5px 8px; border-radius:var(--pacom-radius-sm); cursor:pointer; font-size:12px; background:${Be?"var(--pacom-surface-recessed)":"transparent"};">
                                          <span style="display:inline-flex; align-items:center; gap:6px;">
                                            <input type="checkbox" name="tsPoint-${a(oe.id)}" data-ts-point="${a(oe.id)}" ${Be?"checked":""} />
                                            <span style="width:7px; height:7px; border-radius:50%; background:${ze};"></span>
                                            <span style="color:var(--pacom-text-primary);">${a(oe.label)}</span>
                                          </span>
                                          <span class="pacom-row-sub">${a(oe.unit)}</span>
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
                    <span class="pacom-row-sub" style="display:inline-flex; align-items:center; gap:6px;">${ce("clock",12)} 排程(S) ｜ ${ce("triangle-alert",12)} 告警(!) ｜ 虚线为断流/上周同期</span>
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
                      <button class="pacom-tab" aria-selected="${N==="grouped"}" data-ts-mode="grouped">按单位分组</button>
                      <button class="pacom-tab" aria-selected="${N==="shared"}" data-ts-mode="shared">单图叠合</button>
                    </div>
                    <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-ts-share="1">复制分享链接</button>
                  </div>
                </div>
                ${Ks(Ue,N,O)}
              </div>
            </div>`:E?`
              <div class="pacom-content-page" style="padding:24px 4px;">
                <div class="pacom-alert-banner">分析报表加载失败：${a(E)}</div>
              </div>`:C?`
            <div class="pacom-content-page" style="padding:6px 4px 28px;">
              <div class="pacom-kpi-strip" role="region" aria-label="核心统计指标">
                ${C.kpis.map(j=>{const g=Hs(j.value,j.unit);return`
                      <div class="pacom-kpi-cell" title="${a(g.title)}">
                        <span class="pacom-kpi-label">${a(j.label)}</span>
                        <div class="pacom-kpi-value">
                          <span>${a(g.value)}</span>
                          ${g.unit?`<span class="pacom-kpi-unit">${a(g.unit)}</span>`:""}
                        </div>
                        <span class="pacom-kpi-delta">${a(j.delta??"")}</span>
                      </div>`}).join("")}
              </div>

              <section class="pacom-section">
                <div class="pacom-section-head">
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    <h2 class="pacom-section-title">${a(x?.label??"趋势")}趋势（${a(C.unit)}）</h2>
                    ${c?"":'<span class="pacom-badge pacom-badge--online">数据完整度 99.4%</span>'}
                    <span class="pacom-row-sub">口径：${a(be)} ｜ 更新于 ${a(C.updatedAt.slice(5,16).replace("T"," "))}</span>
                  </div>
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    ${c?"":`<label style="display:inline-flex; align-items:center; gap:6px; font-size:12px; color:var(--pacom-text-secondary); cursor:pointer;">
                      <span>叠加事件标记</span>
                      <button type="button" class="pacom-switch" role="switch" aria-checked="${ue}" data-toggle-events="1" aria-label="叠加告警与指令事件标记">
                        <span class="pacom-switch-thumb"></span>
                      </button>
                    </label>`}
                    <div class="pacom-tabs">
                      <button class="pacom-tab" aria-selected="${ge==="chart"}" data-chart-mode="chart">趋势图</button>
                      <button class="pacom-tab" aria-selected="${ge==="table"}" data-chart-mode="table">明细原表</button>
                    </div>
                  </div>
                </div>

                <div class="pacom-card" style="gap:10px;">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap;">
                    <span class="pacom-row-sub">
                      ${X.length>0?`关注：${X.map(j=>a(j.zoneName)).join("、")} 指标偏高，建议前往场景优化启停时段。`:c?"":`${a(x?.desc??"空间运行洞察")} ｜ ${a(je.summary)}`}
                    </span>
                    <button class="pacom-btn pacom-btn--ghost" style="height:26px; padding:0 8px; font-size:12px;" data-go-strategy="1">去场景优化 →</button>
                  </div>
                  ${ge==="chart"?C.series.length?Ws(C,ue&&!c):"<p>当前期间暂无趋势记录</p>":`
                      <div class="pacom-table-wrap">
                        <table class="pacom-table">
                          <thead>
                            <tr>
                              <th>统计时段</th>
                              <th>实测值（${a(C.unit)}）</th>
                              <th>基线参考</th>
                              <th>状态</th>
                            </tr>
                          </thead>
                          <tbody>
                            ${C.series.map(j=>{const g=typeof j.baseline=="number"&&j.value>j.baseline*1.08;return`
                                  <tr>
                                    <td><strong>${a(j.label)}</strong></td>
                                    <td>${j.value.toLocaleString("en-US")}</td>
                                    <td>${j.baseline!==void 0?j.baseline.toLocaleString("en-US"):"-"}</td>
                                    <td><span class="pacom-badge ${j.baseline===void 0?"pacom-badge--neutral":g?"pacom-badge--warning":"pacom-badge--online"}">${j.baseline===void 0?"无基线":g?"超基线":"正常"}</span></td>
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
                    <span class="pacom-row-sub">${C.zoneBreakdown.length} 个功能区</span>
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
                          ${C.zoneBreakdown.map(j=>{const g=Math.max(0,Math.round(j.value/Ge*100));return`
                                <tr>
                                  <td style="font-weight:500;">${a(j.zoneName.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</td>
                                  <td style="width:140px;">
                                    <div style="height:6px; border-radius:999px; background:var(--pacom-surface-recessed); overflow:hidden;">
                                      <div style="width:${g}%; height:100%; border-radius:999px; background:${j.status==="warning"?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"};"></div>
                                    </div>
                                  </td>
                                  <td><strong>${j.value.toLocaleString("en-US")}</strong> <span class="pacom-row-sub">${a(j.unit)}</span></td>
                                  <td>
                                    <span class="pacom-badge ${j.status==="warning"?"pacom-badge--warning":"pacom-badge--online"}">
                                      ${j.status==="warning"?"偏高关注":"正常"}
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
                    <h2 class="pacom-section-title">${xe?`${a(se?.name??"当前范围")} 空间对照预览`:c?"报表范围":ke==="energy"&&we==="load"?"峰谷负荷分布（Load Profile）":je.title}</h2>
                    ${!c&&!xe&&ke==="energy"?`
                        <div class="pacom-tabs">
                          <button class="pacom-tab" aria-selected="${we==="breakdown"}" data-energy-right="breakdown">分项构成</button>
                          <button class="pacom-tab" aria-selected="${we==="load"}" data-energy-right="load">峰谷负荷</button>
                        </div>`:`<span class="pacom-row-sub">${xe?"与首页状态独立":c?"":"当前周期结构占比"}</span>`}
                  </div>
                  <div class="pacom-card" style="flex:1; justify-content:center; gap:14px;">
                    ${xe?se?.plan?.imageUrl?`<img class="pacom-plan-img" src="${a(se.plan.imageUrl)}" alt="${a(se.name)} 平面图预览" style="max-height:240px; margin:0 auto;" />`:'<div class="pacom-empty-state"><strong>当前范围暂无平面图</strong><span>该楼层尚未上传平面图或当前选择为汇总范围。</span></div>':c?`<strong>${a(be)}</strong><span class="pacom-row-sub">已返回 ${C.series.length} 个统计时段、${C.zoneBreakdown.length} 个功能区。分项节能与舒适带数据尚未接入。</span>`:`
                        ${ke==="environment"?`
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
                        ${(ke==="energy"&&we==="load"?Vs:je.items).map(j=>`
                            <div style="display:flex; flex-direction:column; gap:6px;">
                              <div style="display:flex; justify-content:space-between; align-items:center; font-size:13px;">
                                <span style="font-weight:500; color:var(--pacom-text-primary);">${j.name}</span>
                                <span class="pacom-row-sub">${j.detail} ｜ <strong style="color:var(--pacom-text-primary);">${j.pct}%</strong></span>
                              </div>
                              <div style="height:7px; border-radius:999px; background:var(--pacom-surface-recessed); overflow:hidden;">
                                <div style="width:${Math.min(100,j.pct)}%; height:100%; border-radius:999px; background:${j.color};"></div>
                              </div>
                            </div>`).join("")}`}
                  </div>
                </section>
              </div>
            </div>`:`
                <div class="pacom-content-page" style="padding:24px 4px;">
                  <div class="pacom-card">
                    <div class="pacom-empty-state">
                      <strong>正在加载 ${a(be)} 的分析报表…</strong>
                      <span>数据加载完成前已暂停图表与导出操作，避免跨范围错配。</span>
                    </div>
                  </div>
                </div>`}
      </div>
    `,Za(e,{onToggle:()=>{q=!q,ye(),q&&e.querySelector("[data-global-space-search]")?.focus()},onSearch:j=>{J=j,ye();const g=e.querySelector("[data-global-space-search]");g&&(g.focus(),g.setSelectionRange(j.length,j.length))},onPick:j=>{const g=W(j);te=g.scope,Se=g.scopeId,be=g.scopeLabel,_=g.floorIds,q=!1,Re=null,ae(!1),st()}}),e.querySelectorAll("[data-cat]").forEach(j=>{j.addEventListener("click",()=>{h=j.dataset.cat??"energy",me="",h==="timeseries"?ye():st()})}),e.querySelector("[data-range-select]")?.addEventListener("change",j=>{y=j.currentTarget.value??"7d",st()}),e.querySelector("[data-custom-start]")?.addEventListener("change",j=>{$=j.currentTarget.value}),e.querySelector("[data-custom-end]")?.addEventListener("change",j=>{F=j.currentTarget.value}),e.querySelectorAll("[data-chart-mode]").forEach(j=>{j.addEventListener("click",()=>{ge=j.dataset.chartMode??"chart",ye()})}),e.querySelector("[data-toggle-events]")?.addEventListener("click",()=>{ue=!ue,ye()}),e.querySelectorAll("[data-energy-right]").forEach(j=>{j.addEventListener("click",()=>{we=j.dataset.energyRight??"breakdown",ye()})}),e.querySelector("[data-export-csv]")?.addEventListener("click",()=>{Ye?!c&&!de&&Ue.length>0&&Xs(Ue):fe&&C&&Ys(C)}),e.querySelector("[data-toggle-canvas]")?.addEventListener("click",()=>{xe=!xe,ye()}),e.querySelector("[data-go-strategy]")?.addEventListener("click",()=>{window.location.hash="#scenes"}),e.querySelectorAll("[data-ts-expand]").forEach(j=>{j.addEventListener("click",()=>{const g=j.dataset.tsExpand;g&&(Ae.has(g)?Ae.delete(g):Ae.add(g),ye())})}),e.querySelectorAll("[data-ts-point]").forEach(j=>{j.addEventListener("change",()=>{const g=j.dataset.tsPoint;g&&(j.checked?ve.add(g):ve.delete(g),me="",ye())})}),e.querySelectorAll("[data-ts-mode]").forEach(j=>{j.addEventListener("click",()=>{N=j.dataset.tsMode??"grouped",ye()})}),e.querySelector("[data-ts-interval]")?.addEventListener("change",j=>{R=j.currentTarget.value??"1h",ye()}),e.querySelector("[data-ts-compare]")?.addEventListener("click",()=>{O=!O,ye()}),e.querySelector("[data-ts-share]")?.addEventListener("click",()=>{const g=`#analysis?tab=timeseries&points=${encodeURIComponent(Array.from(ve).join(","))}&mode=${N}&interval=${R}`,z=`${window.location.origin}${window.location.pathname}${g}`;navigator.clipboard?.writeText&&navigator.clipboard.writeText(z).catch(()=>{}),window.history.replaceState(null,"",g),me=`已复制分享链接（含 ${ve.size} 个测点、${N==="grouped"?"按单位分组":"单图叠合"}、${R} 粒度）。`,ye()}),e.querySelectorAll("[data-load-fav]").forEach(j=>{j.addEventListener("click",()=>{const g=_e.find(z=>z.id===j.dataset.loadFav);g&&(ve.clear(),g.pointIds.forEach(z=>{ve.add(z);const H=z.split(":")[0];H&&Ae.add(H)}),N=g.mode,R=g.interval,me=`已加载收藏视图「${g.name}」。`,ye())})}),e.querySelector("[data-save-fav]")?.addEventListener("click",()=>{if(ve.size===0)return;const j=`自定义对比 #${_e.length+1}（${ve.size} 测点）`;_e.push({id:`fav-${Date.now()}`,name:j,pointIds:Array.from(ve),mode:N,interval:R}),me=`已保存当前时序配置为「${j}」。`,ye()})}await st()}function Zo(e){return e.connectivity==="unknown"||!e.hardwareBinding&&e.connectivity!=="offline"}function Go(e){const t=e.listSearch.trim().toLowerCase();return e.floorDevices.filter(n=>{const o=e.listStatusFilter;if((o==="online"||o==="offline")&&n.connectivity!==o||o==="waiting"&&!Zo(n)||o==="unverified"&&n.physicalInstalled||e.listCategoryFilter!=="all"&&n.category!==e.listCategoryFilter)return!1;const l=n.hardwareBinding;return[n.name,e.getZoneLabel(n.logicalZoneId),l?.protocol,l?.networkAddress,l?.portOrChannel].some(d=>d?.toLowerCase().includes(t))})}function Qs(e,t,n){if(t.mode!==n||t.requestId!==e.requestId||t.kind!==e.kind||t.objectId!==e.objectId||!Array.isArray(t.results))throw new Error("回执与请求不匹配");const o=e.kind==="connection_probe"?[e.objectId]:e.deviceIds;if(new Map(t.results.map(m=>[m.targetId,m])).size!==t.results.length||t.results.some(m=>!o.includes(m.targetId)||!Number.isFinite(Date.parse(m.recordedAt))||!["queued","confirmed","failed"].includes(m.status)))throw new Error("回执目标或时间无效");const d=t.results.filter(m=>m.status==="confirmed").length,r=t.results.filter(m=>m.status==="failed").length;return{confirmed:d,failed:r,waiting:o.length-d-r,total:o.length}}function Ko(e,t){const n=new Set(t.map(r=>r.id)),o=new Map;let l=0;for(const{matchedFloorId:r}of e)!r||!n.has(r)?l++:o.set(r,(o.get(r)??0)+1);const d=new Set([...o].filter(([,r])=>r>1).map(([r])=>r));return{ready:e.length>0&&!l&&!d.size&&e.every(r=>!r.file.type||r.file.type.startsWith("image/")),counts:o,duplicates:d,missing:l}}function Pa(e,t,n){return e.filter(o=>!n.allowedProjectIds.includes(o.projectId)||o.buildingId&&!n.allowedBuildingIds.includes(o.buildingId)||o.floorId&&!n.allowedFloorIds.includes(o.floorId)?!1:t.level==="all-projects"?!0:o.projectId!==t.projectId?!1:t.level==="project"?!0:o.buildingId===t.buildingId&&(t.level==="building"||o.floorId===t.floorId))}function Rn(e){return e.status==="degraded"||e.status==="disconnected"}function el(e,t){if(!t)return e.name;const n=e.name.split(/\s+/),o=t.toUpperCase();return n.length>1&&(n[0]?.toUpperCase()===o||n[0]?.toUpperCase().endsWith(o)&&/^[A-Z]\d+F$/i.test(n[0]))?n.slice(1).join(" "):e.name}function ma(e,t,n=""){if(t?.level==="all-projects"&&e.projects.length>1)return t;const o=t&&t.level!=="all-projects"?t.projectId:n,l=e.projects.find(d=>d.id===o)??e.projects.find(d=>d.id===n)??e.projects[0];if(!l)return{level:"all-projects"};if(t?.level==="building"||t?.level==="floor"){const d=e.buildings.find(r=>r.id===t.buildingId&&r.projectId===t.projectId&&r.projectId===l.id);if(d)return t.level==="floor"&&e.floors.some(r=>r.id===t.floorId&&r.buildingId===d.id)?t:{level:"building",projectId:l.id,buildingId:d.id}}return{level:"project",projectId:l.id}}function Pn(e,t){return e.buildings.filter(n=>t.level==="all-projects"||n.projectId===t.projectId&&(t.level==="project"||n.id===t.buildingId))}function va(e,t,n=!1){const o=e.floors.find(r=>r.id===t);if(!o)return"";const l=e.buildings.find(r=>r.id===o.buildingId),d=n&&e.projects.find(r=>r.id===l?.projectId);return[d&&d.name,l?.name,o.name].filter(Boolean).join(" / ")}function Yo(e,t){const n=e.viewScope.level==="all-projects"&&e.tree.projects.find(o=>o.id===t.projectId);return[n&&n.name,t.name].filter(Boolean).join(" / ")}function tl(e,t){const n=t==="device"?"新增设备":"新建分组",o=Pn(e.tree,e.viewScope).map(l=>{const d=e.sortedBuildingFloors(l.id).reverse();return d.length?`<optgroup label="${a(Yo(e,l))}">
      ${d.map(r=>`<option value="${a(r.id)}">${a(l.name+" / "+r.name)}</option>`).join("")}
    </optgroup>`:""}).join("");return`<dialog class="dep-modal-scrim" data-modal-scrim aria-label="${n}">
    <form class="dep-modal-card dep-modal-card--sm" data-target-floor-form>
      <div class="dep-modal-head">
        <h3 class="dep-modal-title">${n}</h3>
        <button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${ce("x",16)}</button>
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
  </dialog>`}function al(e,t){const n=Pn(e.tree,e.viewScope),o=e.activeNav==="device_marking"?"选择楼层，在对应图纸上标记设备。":e.activeNav==="device_groups"?"选择楼层，查看设备分组。":"选择楼层，查看设备网络和同步状态。";function l(d){const r=e.buildingDevicesByFloor.get(d.id)??[];if(e.activeNav==="device_groups"){const m=t.get(d.id);return m===void 0?"分组信息未提供":`${m} 个分组`}if(e.activeNav==="device_network"){const m=r.filter(p=>p.category==="gateway").length;return r.length?`${m} 网关 · ${r.length-m} 末端`:"暂无设备"}return d.plan?r.length?`${r.filter(m=>m.planPoint).length} / ${r.length} 台已标记`:"已传图 · 暂无设备":"待上传楼层图"}return`<section class="dep-floor-directory" aria-label="按楼宇选择楼层"><h3>选择楼层</h3><p class="pacom-row-sub">${o}</p>
    ${n.map(d=>{const r=e.sortedBuildingFloors(d.id).reverse();return`<section class="dep-directory-building"><header><h4>${a(Yo(e,d))}</h4><span>${r.length} 个楼层</span></header>
        ${r.length?`<div class="dep-directory-floors">${r.map(m=>{const p=l(m);return`<button type="button" data-deploy-floor="${a(m.id)}" aria-label="${a(va(e.tree,m.id,!0))}，${a(p)}">
            <strong>${a(m.name)}</strong><small>${a(p)}</small></button>`}).join("")}</div>`:'<p class="pacom-row-sub">尚无可用楼层</p>'}</section>`}).join("")}
    ${n.length?"":'<p class="pacom-empty-state">当前范围尚无可用楼宇</p>'}</section>`}const nl={};function Xo(e,t,n){const o=(l,d)=>`<button type="button" data-rail-scroll="${l}" aria-label="${d}">${ce("chevron-down",12)}</button>`;return`<nav class="dep-floor-rail" aria-label="楼层选择器">${o("up","向上滚动楼层")}<div class="dep-rail-scroll"><div class="dep-rail-list" role="group" aria-label="选择楼层"><span class="dep-rail-slider" aria-hidden="true"></span>${e.map(l=>`<button type="button" data-${n}="${a(l.id)}" data-rail-pick aria-label="${a(l.name)}" aria-pressed="${l.id===t}" tabindex="${l.id===t?0:-1}">${a(l.name.replace(/^(\d+)F$/i,"$1"))}</button>`).join("")}</div></div>${o("down","向下滚动楼层")}</nav>`}function ol(e){const t=e.location;if(!t||!Number.isFinite(t.lng)||!Number.isFinite(t.lat)||Math.abs(t.lng)>180||Math.abs(t.lat)>90)return null;const n=t.crs==="GCJ02"?"GCJ02":"WGS84";return`${t.lng.toFixed(6)}, ${t.lat.toFixed(6)} (${n})`}function sl(e,t){const n=e.location;if(!n||!Number.isFinite(n.lng)||!Number.isFinite(n.lat)||Math.abs(n.lng)>180||Math.abs(n.lat)>90)return null;const o=(nl?.VITE_EXTERNAL_MAP_BASE_URL??"").trim();if(!o)return null;const l=n.crs==="GCJ02"?"GCJ02":"WGS84";if(o.includes("{lng}")||o.includes("{lat}"))return o.replaceAll("{lng}",encodeURIComponent(String(n.lng))).replaceAll("{lat}",encodeURIComponent(String(n.lat))).replaceAll("{name}",encodeURIComponent(e.name)).replaceAll("{crs}",encodeURIComponent(l));const d=o.includes("?")?"&":"?",r=new URLSearchParams({lng:String(n.lng),lat:String(n.lat),name:e.name,crs:l});return`${o}${d}${r}`}function jo(e,t,n=1){if(!e.naturalWidth||!e.naturalHeight||!t.clientHeight||!t.clientWidth)return;const o=.85*n*Math.min(t.clientWidth/e.naturalWidth,t.clientHeight/e.naturalHeight);e.style.width=`${e.naturalWidth*o}px`,e.style.height="auto",e.dataset.fitReady="true"}function ll(e,t){const n=e.querySelector("[data-spatial-tree]"),o=n?.querySelector(".dep-tree-scene"),l=o?.querySelector("svg.dep-tree-edges"),d=e.querySelector(".dep-floor-workbench"),r=e.querySelector('[data-role="dep-stage"]'),m=e.querySelector(".dep-floor-rail"),p=m?.querySelector(".dep-rail-scroll"),v=Array.from(m?.querySelectorAll("[data-rail-pick]")??[]),h=v.find(Q=>Q.getAttribute("aria-pressed")==="true"),y=m?.querySelector(".dep-rail-slider");if(!o&&!d&&!r&&!m)return()=>{};y&&t.sliderY!==void 0&&(y.style.transition="none",y.style.transform=`translateY(${t.sliderY}px)`,y.getBoundingClientRect(),y.style.transition="");function $(){if(!o||!l)return;o.style.zoom=String(t.projectZoom);const Q=o.querySelector(".dep-tree-root");if(!Q)return;const te=o.getBoundingClientRect(),q=Q.getBoundingClientRect(),J=t.projectZoom,Se=e.querySelector("[data-tree-zoom-label]");Se&&(Se.textContent=`${Math.round(100*J)}%`);const be=Array.from(o.querySelectorAll(".dep-project-building-card")).map(_=>{const ge=_.getBoundingClientRect(),ue=q.right<ge.left,we=((ue?q.right:q.left+q.width/2)-te.left)/J,xe=((ue?q.top+q.height/2:q.bottom)-te.top)/J,qe=((ue?ge.left:ge.left+ge.width/2)-te.left)/J,Re=((ue?ge.top+ge.height/2:ge.top)-te.top)/J;return`<path d="${ue?`M${we} ${xe} H${(we+qe)/2} V${Re} H${qe}`:`M${we} ${xe} V${(xe+Re)/2} H${qe} V${Re}`}" class="${_.querySelector("[data-drill-building]")?.dataset.drillBuilding===t.activeBuilding?"is-active":""}"/>`}).join("");l.innerHTML!==be&&(l.innerHTML=be)}function F(){if($(),h&&y&&(t.sliderY=h.offsetTop+(h.offsetHeight-32)/2,y.style.transform=`translateY(${t.sliderY}px)`),d){d.classList.toggle("is-detail-closed",!t.detail);const te=d.querySelector(".dep-fit-area");te&&d.querySelectorAll(".dep-zone-image img,.dep-boundary-map img").forEach(q=>jo(q,te,t.floorZoom))}const Q=r?.querySelector(".pacom-plan-img");Q&&r&&jo(Q,r)}function w(Q){if(!p)return;const te=p.getBoundingClientRect(),q=Q.getBoundingClientRect();q.top<te.top?p.scrollTop+=q.top-te.top:q.bottom>te.bottom&&(p.scrollTop+=q.bottom-te.bottom)}m?.addEventListener("keydown",Q=>{if(!(Q.target instanceof HTMLButtonElement))return;const te=v.indexOf(Q.target);if(te<0)return;const q={ArrowUp:te-1,ArrowDown:te+1,Home:0,End:v.length-1}[Q.key];if(q===void 0)return;Q.preventDefault();const J=v[Math.max(0,Math.min(q,v.length-1))];v.forEach(Se=>{Se.tabIndex=Se===J?0:-1}),J.focus({preventScroll:!0}),w(J)}),m?.querySelectorAll("[data-rail-scroll]").forEach(Q=>Q.onclick=()=>p?.scrollBy({top:(Q.dataset.railScroll==="up"?-1:1)*Math.max(44,(p?.clientHeight??88)-44),behavior:"smooth"})),e.querySelectorAll("[data-spatial-zoom]").forEach(Q=>Q.onclick=()=>{const te=o?"projectZoom":"floorZoom";t[te]=Q.dataset.spatialZoom==="reset"?1:Math.min(3,Math.max(.4,Math.round((t[te]+Number(Q.dataset.spatialZoom))*10)/10)),Q.dataset.spatialZoom==="reset"&&n&&n.scrollTo(0,0),F()});const S=d?.querySelector("[data-floor-inspector]"),f=()=>{S&&(S.textContent=t.detail?"收起详情":"展开详情",S.setAttribute("aria-expanded",String(t.detail)))};S&&(S.onclick=()=>{t.detail=!t.detail,f(),F()},f());const c=new ResizeObserver(F);[o,d,d?.querySelector(".dep-fit-area"),r,p].forEach(Q=>{Q&&c.observe(Q)});const W=new MutationObserver(()=>F());return d&&W.observe(d,{childList:!0,subtree:!0}),e.addEventListener("load",F,!0),n?.addEventListener("focusin",Q=>{const te=Q.target.closest(".dep-project-building-card");te&&(t.activeBuilding=te.querySelector("[data-drill-building]")?.dataset.drillBuilding),$()}),F(),h&&w(h),n?.scrollTo(t.scrollLeft??0,t.scrollTop??0),()=>{n&&(t.scrollLeft=n.scrollLeft,t.scrollTop=n.scrollTop),c.disconnect(),W.disconnect(),e.removeEventListener("load",F,!0)}}function Jo(){return`<div class="dep-spatial-tools" aria-label="画布工具"><button type="button" data-spatial-zoom="reset" aria-label="复位视角">${ce("rotate-ccw",16)}</button><i aria-hidden="true"></i><button type="button" data-spatial-zoom="0.2" aria-label="放大">${ce("plus",16)}</button><button type="button" data-spatial-zoom="-0.2" aria-label="缩小">${ce("minus",16)}</button></div>`}function il(e){return{spatial:!!(e.createProject&&e.upsertBuilding&&e.upsertFloor&&e.upsertZone),createBuilding:!!e.createBuildingWithFloors,createDevice:!!e.createDeploymentDevice,manageDevice:!!(e.updateDeploymentDevice&&e.deleteDeploymentDevice),lightMarkers:!!(e.addLightMarker&&e.deleteLightMarker),meshRoles:!!e.updateMeshRole,edgeSync:!!e.syncEdgeGateway,deviceParams:!!e.saveDeviceParams,deviceGroups:!!(e.upsertDeviceGroup&&e.deleteDeviceGroup),floorDocs:!!e.attachFloorDoc,manageDocs:!!(e.deleteFloorDoc&&e.updateFloorDocCategory),manageConnections:!!(e.upsertConnection&&e.deleteConnection),restartEdge:!!e.restartEdgeService,stageSnapshot:!!e.saveDeliveryStageSnapshot,signOffDelivery:!!e.signOffDeliveryBatch,rejectDelivery:!!e.rejectDeliveryBatch,deferredFloors:!!e.toggleFloorDeferred}}function qt(e){return(e instanceof Error?e.message:String(e)).replace(/^\s*(?:400|401|403|404|409|500)\s+[A-Z_]+:\s*/i,"").trim()}const on={project_config:{title:"项目配置",subtitle:"管理项目、楼宇、楼层图和功能区。",granularity:"project"},device_marking:{title:"设备标记",subtitle:"在楼层图上标记设备、灯点和回路，核对安装位置。",granularity:"floor"},device_list:{title:"设备清单",subtitle:"查看当前范围的设备、绑定关系和在线状态。",granularity:"floor"},device_groups:{title:"设备分组",subtitle:"维护端侧蓝牙 Mesh 自治联动组与云端业务分组，支持成员编排与群组试控。",granularity:"floor"},device_network:{title:"设备网络",subtitle:"查看无线蓝牙 Mesh 通信树与业务供能流向，执行网络体检与边缘网关同步。",granularity:"floor"},connections:{title:"系统接入",subtitle:"查看范围内的接入通道、端点和点位映射。",granularity:"floor"},acceptance:{title:"配置进度",subtitle:"核对本期楼层、待处理事项与交付记录。",granularity:"floor"}},Dn={pending:{label:"待测通",cls:"pacom-badge--neutral"},connected:{label:"已连通",cls:"pacom-badge--online"},degraded:{label:"通信降级",cls:"pacom-badge--warning"},disconnected:{label:"已断开",cls:"pacom-badge--critical"}},dn={gateway:"网关 / 适配器",lighting:"照明回路",hvac:"暖通空调",sensor:"环境传感",meter:"智能电表"},Ta={lab:"实验区",office:"办公区",meeting:"会议室",corridor:"走廊 / 公区",utility:"机房 / 后勤",outdoor:"露台 / 活动区"},eo=[{key:"sensor",label:"智能传感器",category:"sensor",defaultProxy:!0,defaultRelay:!1,hint:"建议每层启用 2–3 个 Proxy，空旷 20–30m 按需开 Relay"},{key:"panel_3",label:"三控开关面板",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"建议关闭 Proxy/Relay 防止广播干扰，自动生成回路灯点"},{key:"driver",label:"调光驱动器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"支持亮度调光，自动生成 1 个回路灯点"},{key:"breaker",label:"智能断路器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"用于非调光照明回路改造"},{key:"adapter",label:"蓝牙适配器",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"Mesh 网络收发中心，默认关闭 Proxy/Relay"},{key:"gateway",label:"边缘网关",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"承载云边同步与本地自治"},{key:"repeater",label:"纯中继器",category:"gateway",defaultProxy:!1,defaultRelay:!0,hint:"混凝土墙 / 拐角弱信号区专用中继，默认开启 Relay"},{key:"hvac",label:"空调内机",category:"hvac",defaultProxy:!1,defaultRelay:!1,hint:"经空调网关有线接入，不加入蓝牙 Mesh"},{key:"meter",label:"智能电表",category:"meter",defaultProxy:!1,defaultRelay:!1,hint:"经 485 / 通讯管理机有线接入"}],Qo=[{key:"lab_std",label:"标准实验层",items:[{suffix:"东侧实验区",category:"lab"},{suffix:"西侧实验区",category:"lab"},{suffix:"核心走廊与管井",category:"corridor"}]},{key:"office_std",label:"标准办公层",items:[{suffix:"开放办公区",category:"office"},{suffix:"会议室",category:"meeting"},{suffix:"公共走廊与茶水区",category:"corridor"}]},{key:"lobby_1f",label:"首层大堂",items:[{suffix:"入口大堂与展厅",category:"corridor"},{suffix:"配电与后勤机房",category:"utility"}]},{key:"roof_plant",label:"屋面设备层",items:[{suffix:"空调主机区",category:"utility"},{suffix:"水泵与排风设备区",category:"utility"}]}],to=["bacnet_ip","modbus_tcp","modbus_rtu","knx","mqtt","dali"],rl=new Set(["bacnet_ip","modbus_tcp","modbus_rtu","knx"]);function ba(e){return!(e.category==="hvac"||e.category==="meter"||e.category!=="gateway"&&e.hardwareBinding&&rl.has(e.hardwareBinding.protocol))}function es(e){return`mesh-${e.replace(/[^a-z0-9]/gi,"").slice(-4).toLowerCase()||"01"}`}function un(e,t){return e==="online"?{label:"在线",cls:"pacom-badge--online",dot:"pacom-dot--online"}:e==="degraded"?{label:"信号降级",cls:"pacom-badge--warning",dot:"pacom-dot--warning"}:e==="unknown"||!t?{label:"待入网",cls:"pacom-badge--neutral",dot:"pacom-dot--offline"}:{label:"离线",cls:"pacom-badge--critical",dot:"pacom-dot--critical"}}function En(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面")||t.includes("屋顶")||t.includes("天面"))return 999;const n=t.match(/(-?\d+)/);if(!n)return 0;const o=Number(n[1]);return t.startsWith("B")||t.includes("地下")||t.includes("负")?-Math.abs(o):o}const Eo={一:1,二:2,三:3,四:4,五:5,六:6,七:7,八:8,九:9,十:10,十一:11,十二:12,十三:13,十四:14,十五:15,十六:16,十七:17,十八:18,十九:19,二十:20,二十一:21,二十二:22,二十三:23,二十四:24,二十五:25},ao={mesh_auto:["灯光联动组（传感-面板）","调光器群控组"],cloud_biz:["空调业务组","行政 / 标牌管控组","跨区综合管控组"]},cl=["竣工图纸","回路图纸","点位清单","设备手册","调试记录","其他资料"];function dl(e){const t=e.toLowerCase();return t.endsWith(".xlsx")||t.endsWith(".xls")||t.endsWith(".csv")?"点位清单":t.endsWith(".doc")||t.endsWith(".docx")?"设备手册":t.endsWith(".dwg")||t.endsWith(".dxf")||t.endsWith(".png")||t.endsWith(".jpg")||t.endsWith(".jpeg")||t.endsWith(".webp")?"竣工图纸":t.endsWith(".pdf")?t.includes("手册")||t.includes("维保")?"设备手册":t.includes("回路")?"回路图纸":"竣工图纸":"其他资料"}function Sa(e){const n=e.trim().replace(/\.[a-z0-9]{1,6}$/i,""),o=n.toUpperCase();if(/(?:^|[^A-Z0-9])(RF|ROOF)(?:[^A-Z0-9]|$)/.test(o)||/屋面|屋顶|天面/.test(n))return"RF";const l=o.match(/(?:^|[^A-Z0-9])B0*(\d+)F?(?:[^A-Z0-9]|$)/);if(l)return`B${Number(l[1])}`;const d=n.match(/(?:地下|负)(0*\d+|[一二三四五六七八九十]+)(?:层|楼)?/);if(d){const v=/^\d+$/.test(d[1])?Number(d[1]):Eo[d[1]];if(v)return`B${v}`}if(/首层|一层/.test(n))return"1F";const r=o.match(/(?:^|[^A-Z0-9])0*(\d+)F(?:[^A-Z0-9]|$)/);if(r)return`${Number(r[1])}F`;const m=o.match(/(?:^|[^A-Z0-9])F0*(\d+)(?:[^A-Z0-9]|$)/);if(m)return`${Number(m[1])}F`;const p=n.match(/(0*\d+|[一二三四五六七八九十]+)(?:层|楼)/);if(p){const v=/^\d+$/.test(p[1])?Number(p[1]):Eo[p[1]];if(v)return`${v}F`}return null}function ts(e){return new Promise((t,n)=>{const o=new FileReader;o.onload=()=>typeof o.result=="string"?t(o.result):n(new Error("无法读取图片内容")),o.onerror=()=>n(new Error(`读取文件「${e.name}」失败`)),o.readAsDataURL(e)})}async function za(e,t=1600,n=.82){if(!e.size||e.type&&!e.type.startsWith("image/"))throw new Error("请选择有效的楼层图或图片文件");const o=await ts(e);return typeof document>"u"?o:new Promise((l,d)=>{const r=new Image;r.onload=()=>{if(!r.naturalWidth||!r.naturalHeight){d(new Error("图片无法解码，请重新选择文件"));return}if(e.size<140*1024){l(o);return}try{const m=Math.min(1,t/Math.max(r.naturalWidth||1,r.naturalHeight||1)),p=Math.max(1,Math.round(r.naturalWidth*m)),v=Math.max(1,Math.round(r.naturalHeight*m)),h=document.createElement("canvas");h.width=p,h.height=v;const y=h.getContext("2d");if(!y){l(o);return}y.drawImage(r,0,0,p,v);const $=h.toDataURL("image/webp",n);l($.length>0&&$.length<o.length?$:o)}catch{l(o)}},r.onerror=()=>d(new Error("图片无法解码，请移除后重新选择文件")),r.src=o})}function Lo(e){const t=e.name.match(/\b((?:FCU|VAV|AHU|PAU|GW|AP|SW|DM)-\d+)\b/i);if(t?.[1])return t[1].toUpperCase();const n=e.name.replace(/^[A-Z]?\d+F\s*|[A-Z]?RF\s*|[A-Z]?B\d+\s*/i,"").trim()||e.name.trim();return n.length>9?`${n.slice(0,8)}…`:n}function as(e,t,n){return e.status!=="frozen"?!1:!e.deviceCount||e.verifiedCount!==e.deviceCount||!t?!0:t.snapshotSource==="legacy_missing"||!t.configSignature||!t.fttPassedAt||!js(t.devices,e.deviceCount,n)}function pl(e,t){if(t.status!=="frozen")return!1;if(e.buildingDeliveries.some(d=>d.floorId===t.floorId&&d.id!==t.id&&d.status!=="draft"&&d.frozenAt>t.frozenAt)||e.planChangeAlerts[t.floorId]||e.edgeSyncByFloor[t.floorId]?.dirty)return!0;const o=e.deliverySnapshotMetaMap[t.id],l=e.floorCurrentSignatures[t.floorId];return!!(o&&o.snapshotSource!=="legacy_missing"&&l&&o.configSignature!==l)}function ro(e,t){const n=e.floorCurrentSignatures[t];if(!n||e.planChangeAlerts[t]||e.edgeSyncByFloor[t]?.dirty)return null;for(const o of e.buildingDeliveries){if(o.floorId!==t||o.status==="draft")continue;const l=e.deliverySnapshotMetaMap[o.id];if(l&&l.snapshotSource!=="legacy_missing"&&l.devices.length>0&&l.configSignature===n&&(o.status==="delivered"||!as(o,l,e.isDemoMode?"demo":"live")))return{batch:o,status:o.status==="delivered"?"delivered":"frozen"}}return null}function Ua(e,t,n){const o=n??e.deliverySnapshotMetaMap[t.id]??null,l=pl(e,t),d=!l&&as(t,o,e.isDemoMode?"demo":"live"),r=t.status==="draft"&&!!(o?.rejectedAt||o?.rejectReason),m=ro(e,t.floorId),p=m?.batch.versionTag??"—";return t.status==="delivered"?{actionLabel:"已交付",badgeLabel:"已交付",badgeCls:"pacom-badge--online",validityLabel:m?.batch.id===t.id?"当前有效（已签收交付）":"历史已交付（后续已有新变更）",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:p}:t.status==="draft"?{actionLabel:r?"已退回整改":"阶段留档",badgeLabel:r?"已退回":"阶段留档",badgeCls:r?"pacom-badge--critical":"pacom-badge--warning",validityLabel:r?"已退回整改（不可签收）":"施工过程留档（不可签收）",superseded:!1,missingEvidence:!1,isRejected:r,canSignOff:!1,latestEffectiveVersion:p}:l?{actionLabel:"已冻结",badgeLabel:"已过期",badgeCls:"pacom-badge--neutral",validityLabel:"已过期（现场已变更或被新版替代）",superseded:!0,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:p}:d?{actionLabel:"已冻结",badgeLabel:"缺证据",badgeCls:"pacom-badge--warning",validityLabel:"缺原始证据或核验不完整（仅限查阅）",superseded:!1,missingEvidence:!0,isRejected:!1,canSignOff:!1,latestEffectiveVersion:p}:{actionLabel:"已冻结",badgeLabel:"待签收",badgeCls:"pacom-badge--accent",validityLabel:"当前有效（待接收方签收）",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!!(o?.configSignature&&e.floorCurrentSignatures[t.floorId]===o.configSignature&&e.session.scope.canReceiveDelivery&&e.session.scope.allowedFloorIds.includes(t.floorId)&&!e.deferredFloorIds.has(t.floorId)),latestEffectiveVersion:p}}function ns(e,t,n){const o=n??Va(e,t);if(o.deviceLoadState==="forbidden")return{label:"无权查看",cls:"pacom-badge--warning",currentVersionTag:"",curDelivery:null};if(o.deviceLoadState==="error")return{label:"读取失败",cls:"pacom-badge--critical",currentVersionTag:"",curDelivery:null};const l=e.buildingDevicesByFloor.get(t)??(t===e.activeFloorId?e.floorDevices:[]),d=o.deferred?null:ro(e,t),r=o.deferred?"本期不纳入":d?.status==="delivered"?"已交付":d?.status==="frozen"?"待签收":o.readyForFormalFreeze?"可正式冻结":o.planAlert?"换图待核对":l.length>0?!o.fttRecord&&!o.syncDirty&&o.placedCount===l.length&&o.boundVerifiedCount===l.length&&o.onlineCount===l.length?"待执行自检":"实施中":"待配置",m=o.deferred?"pacom-badge--neutral":d?.status==="delivered"||o.readyForFormalFreeze?"pacom-badge--online":d?.status==="frozen"?"pacom-badge--accent":l.length>0?"pacom-badge--warning":"pacom-badge--neutral";return{label:r,cls:m,currentVersionTag:d?.batch.versionTag??"",curDelivery:d}}function Va(e,t){const n=e.tree.floors.find(W=>W.id===t),o=e.floorDeviceLoadState?.[t],l=o?.state??"loaded",d=o?.message,r=l==="loaded"?e.buildingDevicesByFloor.get(t)??(t===e.activeFloorId?e.floorDevices:[]):[],m=e.deferredFloorIds.has(t),p=!!n?.plan,v=r.filter(W=>!!W.planPoint).length,h=r.filter(W=>W.physicalInstalled&&!!W.hardwareBinding).length,y=r.filter(W=>W.connectivity==="online").length,$=e.edgeSyncByFloor[t]??(t===e.activeFloorId?e.edgeSync:void 0),F=!$||$.dirty||!$.lastSyncedAt,w=e.planChangeAlerts[t]??null,S=Ea(n),f=!F&&!w&&!S?e.floorFttRecords[t]??null:null,c=[];return m||(l==="forbidden"?c.push(d||"无权查看本层设备（403）"):l==="error"?c.push(d||"设备列表加载失败"):(p||c.push("待上传平面底图"),r.length===0&&c.push("本层尚无登记设备"),r.length>0&&v<r.length&&c.push(`未标记 ${r.length-v} 台`),r.length>0&&h<r.length&&c.push(`待绑定或复核 ${r.length-h} 台`),r.length>0&&y<r.length&&c.push(`待入网或离线 ${r.length-y} 台`),F&&c.push("待同步边缘配置"),w&&c.push("换图后待核对点位"),S&&c.push("管理边界待复核"),n&&e.tree.zones.some(W=>W.floorId===t&&Ha(W,n))&&c.push("功能区轮廓待复核"),r.length>0&&!f&&c.push("尚未通过全层自检（FTT）"))),{hasPlan:p,deviceLoadState:l,deviceLoadError:d,deviceCount:r.length,placedCount:v,boundVerifiedCount:h,onlineCount:y,syncDirty:F,planAlert:w,fttRecord:f,deferred:m,blockers:c,readyForFormalFreeze:!m&&l==="loaded"&&r.length>0&&c.length===0}}function ul(e,t){return(e.pointMappings??[]).map(n=>{const o=t.find(r=>r.id===n.deviceId&&r.projectId===e.projectId&&(!e.floorId||r.floorId===e.floorId)),l=o?.telemetry[n.pointKey],d=!!l&&l.value!=null&&Number.isFinite(Date.parse(l.collectedAt));return{deviceId:o?.id??"",deviceName:o?.name??"设备资料不可用",pointName:l?.label??n.pointKey,value:d?`${l.value}${l.unit?" "+l.unit:""}`:"暂无采样",interval:"",lastSeen:d?l.collectedAt:"",quality:d?l.stale?"delayed":"online":"unknown"}})}function Tn(e,t){if(e.managedFloorMode==="selected")return[];const n=new Set(t.map(l=>Sa(l.name)??l.name.toUpperCase())),o=[];for(let l=1;l<=e.aboveFloors;l+=1){const d=`${l}F`;n.has(d)||o.push({kind:"above",level:l,name:d})}for(let l=1;l<=e.belowFloors;l+=1){const d=`B${l}`;n.has(d)||o.push({kind:"below",level:-l,name:d})}return e.hasRoof&&!n.has("RF")&&o.push({kind:"roof",level:99,name:"RF"}),o}function ja(e,t){return`<button type="button" class="dep-info-btn" data-dep-info="${a(t)}" aria-label="${a(e)}" aria-expanded="false">${ce("info",14)}</button>`}function Fa(e,t,n="layers"){return`
    <div class="dep-empty-card dep-first-project">
      <div class="dep-empty-icon">${ce(n,20)}</div>
      <strong class="dep-empty-title">${e?"尚无项目":"暂无可访问的项目"}</strong>
      <span class="pacom-row-sub">${e?"一个项目可以管理园区、整栋楼宇或指定楼层。":"请联系机构管理员开通项目访问权限。"}</span>
      ${e&&t?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-new-proj="1">新建项目</button>':""}
    </div>`}function os(e,t=e.floorDevices){if(!t.length)return'<p class="pacom-empty-state">当前范围没有匹配设备</p>';const n=new Map(e.floorDevices.map(d=>[d.id,d])),o=new Set(t.map(d=>d.category==="gateway"?d.id:d.hardwareBinding?.gatewayId??"")),l=d=>{const r=un(d.connectivity,!!d.hardwareBinding),m=d.hardwareBinding,p=[e.tree.projects.find(v=>v.id===d.projectId)?.name,e.tree.buildings.find(v=>v.id===d.buildingId)?.name,e.tree.floors.find(v=>v.id===d.floorId)?.name].filter(Boolean).join(" / ");return`<button type="button" class="dep-graph-node" data-topo-jump="${a(d.id)}"><strong>${a(d.name)}</strong>${d.category==="gateway"?`<small>${a(p)}</small>`:""}<span>${a(e.getZoneLabel(d.logicalZoneId))} · ${a(r.label)}</span><small>${a(m?[m.protocol.toUpperCase(),m.networkAddress,m.portOrChannel].filter(Boolean).join(" / "):"待绑定")}</small></button>`};return`<div class="dep-binding-graph" aria-label="当前设备硬件绑定">${[...o].map(d=>{const r=n.get(d),m=t.filter(p=>p.category!=="gateway"&&(p.hardwareBinding?.gatewayId??"")===d);return`<div class="dep-graph-branch"><div class="dep-graph-root">${r?l(r):'<span class="dep-unknown-node">上游网关待登记</span>'}</div><ul class="dep-graph-targets">${m.map(p=>`<li data-binding-to="${a(p.id)}" class="${p.connectivity==="offline"?"is-offline":""}">${l(p)}</li>`).join("")}</ul></div>`}).join("")}</div>`}function _n(e,t,n,o){return`<div class="dep-review-switch" role="group" aria-label="${a(e)}">${n.map(([l,d])=>`<button type="button" data-${t}="${a(l)}" aria-pressed="${l===o}">${a(d)}</button>`).join("")}</div>`}function Fo(e,t,n){return e?t?"":`disabled title="${a(n)}"`:'disabled title="当前角色为只读权限"'}function ml(e){const{tree:t,canEdit:n,caps:o,viewScope:l}=e;if(!t.projects.length)return Fa(n,o.spatial,"plug");const d=Pa(e.connections,l,e.session.scope),r=l.level==="all-projects"?t.projects.length:1,m=r-e.unreadConnectionProjects,p=e.unreadConnectionProjects>0,v=p?`<div class="pacom-alert-banner" role="status">已读取 ${m} / ${r} 个项目的通道。${m?"下方为已读取项目的小计。":"当前无法确定通道和点位数量。"} <button type="button" class="pacom-btn" data-retry-connections>重新读取</button></div>`:"",h=_=>[t.projects.find(ge=>ge.id===_.projectId)?.name,t.buildings.find(ge=>ge.id===_.buildingId)?.name,t.floors.find(ge=>ge.id===_.floorId)?.name].filter(Boolean).join(" / "),y=_=>a(el(_,l.level==="floor"?t.floors.find(ge=>ge.id===_.floorId)?.name:void 0)),$=e.connSearch.trim().toLowerCase(),F=d.filter(_=>(e.connStatusFilter==="all"||(e.connStatusFilter==="attention"?Rn(_):e.connStatusFilter===_.status))&&[_.name,_.protocol,_.endpoint,h(_)].some(ge=>ge.toLowerCase().includes($))),w=d.filter(Rn),S=F.find(_=>_.id===e.expandedConnId),f=[...e.buildingDevicesByFloor.values()].flat(),c=Fo(n,o.manageConnections,"接入服务尚未提供编辑能力"),W=Fo(n,e.canDiagnose,"诊断服务尚未接通"),Q=_=>{const ge=ul(_,f);return ge.length?ge.map(ue=>`<div class="pacom-setting-row"><div><strong>${a(ue.pointName)}</strong><div>${a(ue.deviceName)} · ${a(ue.value)} · ${a(ue.lastSeen||"暂无采样时间")}${ue.quality==="delayed"?" · 过期":""}</div></div>${ue.deviceId?`<button class="pacom-btn" data-conn-jump-dev="${a(ue.deviceId)}" data-conn-jump-floor="${a(f.find(we=>we.id===ue.deviceId)?.floorId??"")}">定位设备</button>`:""}</div>`).join(""):'<p class="pacom-row-sub">尚无点位映射</p>'},te=_=>`<div class="dep-conn-ops"><button type="button" class="pacom-btn" data-ping-conn="${a(_.id)}" ${W}>测通</button><button class="pacom-btn" data-toggle-conn-row-menu="${a(_.id)}" aria-label="更多通道操作" aria-expanded="${e.connMenuOpenId===_.id}">更多</button>${e.connMenuOpenId===_.id?`<div class="dep-conn-actions"><button class="pacom-btn" data-copy-endpoint="${a(_.id)}" data-endpoint-val="${a(_.endpoint)}">复制端点</button><button class="pacom-btn" data-edit-conn="${a(_.id)}" ${c}>编辑</button><button class="pacom-btn" data-del-conn="${a(_.id)}" ${c}>删除</button></div>`:""}</div>`,q=_=>`<span class="pacom-badge ${Dn[_.status]?.cls}">${Dn[_.status]?.label??"未知"}</span>`,J=_=>d.reduce((ge,ue)=>ge+ue[_],0),Se=`<div class="pacom-table-wrap dep-conn-table-wrap"><table class="pacom-table"><thead><tr><th>通道</th><th>协议</th><th>端点</th><th>登记点数</th><th>状态</th><th>操作</th></tr></thead><tbody>${F.map(_=>`<tr><td><strong>${y(_)}</strong>${l.level!=="floor"?`<small>${a(h(_))}</small>`:""}</td><td>${a(_.protocol.toUpperCase())}</td><td>${a(_.endpoint)}</td><td>${_.collectedPoints} 采集 / ${_.calculatedPoints} 计算</td><td>${q(_)}</td><td><button class="pacom-btn" data-expand-conn="${a(_.id)}" aria-expanded="${S?.id===_.id}">点位</button>${te(_)}</td></tr>${S?.id===_.id?`<tr class="pacom-table-detail-row"><td colspan="6">${Q(_)}</td></tr>`:""}`).join("")}</tbody></table></div>`,be=`<div class="dep-review-split"><div class="dep-connection-graph">${F.map(_=>{const ge=f.find(ue=>ue.id===_.gatewayId);return`<div class="dep-channel-path" data-channel="${a(_.id)}" data-state="${a(_.status)}"><span class="dep-graph-node ${ge?"":"is-unknown"}">${a(ge?.name??"网关映射待建立")}</span><i></i><button class="dep-graph-node" data-select-topo-conn="${a(_.id)}" aria-pressed="${S?.id===_.id}"><strong>${y(_)}</strong><small>${a(_.protocol.toUpperCase())} · ${a(_.endpoint)}</small>${q(_)}</button><i></i><span class="dep-graph-node ${_.pointMappings?.length?"":"is-unknown"}">${_.pointMappings?.length?`已映射 ${_.pointMappings.length} 个点位`:"点位映射待建立"}</span></div>`}).join("")}</div>${S?`<aside class="dep-review-detail"><button class="pacom-btn dep-close-detail" data-expand-conn="${a(S.id)}" aria-label="关闭通道详情">×</button><h3>${y(S)}</h3><p>${a(h(S))}</p><p>端点　${a(S.endpoint)}</p><p>最近心跳　${a(S.lastHeartbeatAt||"暂无记录")}</p>${Q(S)}${te(S)}${n?"":"<p>只读权限，可查看通道和点位。</p>"}</aside>`:""}</div>`;return`${v}<div class="dep-summary-strip"><span>通道连通 <b>${m?`${d.filter(_=>_.status==="connected").length} / ${d.length}`:"未知"}</b></span><span>登记采集点 <b>${m?J("collectedPoints"):"未知"}</b></span><span>登记计算点 <b>${m?J("calculatedPoints"):"未知"}</b></span></div>
    ${w.length?`<div class="dep-issue-line">${w.length} 条连接需检查 <button class="pacom-btn" data-inspect-connection="${a(w[0].id)}">查看异常连接</button></div>`:""}
    <div class="dep-review-toolbar">${_n("接入视图","conn-view",[["list","清单"],["topology","拓扑"]],e.connViewMode)}<input class="pacom-input" type="search" data-conn-search placeholder="搜索通道或端点" aria-label="搜索通道或端点" value="${a(e.connSearch)}"><select class="pacom-select" data-conn-status-filter aria-label="通道状态">${["all","attention","connected","degraded","disconnected","pending"].map(_=>`<option value="${_}" ${e.connStatusFilter===_?"selected":""}>${_==="attention"?"异常（降级或断开）":Dn[_]?.label??"全部状态"}</option>`).join("")}</select></div>
    ${F.length?e.connViewMode==="list"?Se:be:`<div class="pacom-empty-state">${m?p?"已读取的结果中没有匹配通道":"当前范围没有匹配通道":"通道列表暂时不可用"}</div>`}`}function _a(e){const t=e.viewScope;return Pn(e.tree,t).flatMap(o=>e.sortedBuildingFloors(o.id).slice().reverse()).filter(o=>e.session.scope.allowedFloorIds.includes(o.id)&&(t.level!=="floor"||o.id===t.floorId))}function Mo(e){const t=e.viewScope;return t.level==="all-projects"?"全部授权项目":[e.tree.projects.find(n=>n.id===t.projectId)?.name,t.level!=="project"&&e.tree.buildings.find(n=>n.id===t.buildingId)?.name,t.level==="floor"&&e.tree.floors.find(n=>n.id===t.floorId)?.name].filter(Boolean).join(" / ")}function fl(e){const{tree:t,canEdit:n,caps:o}=e;if(t.projects.length===0)return Fa(n,o.spatial,"clipboard-check");const l=_a(e),d=E=>va(t,E,e.viewScope.level==="all-projects"),r=e.buildingDeliveries.filter(E=>l.some(I=>I.id===E.floorId)),m=new Map(l.map(E=>[E.id,Va(e,E.id)])),p=l.filter(E=>!m.get(E.id)?.deferred),v=l.length-p.length,h=p.filter(E=>!!E.plan).length,y=p.filter(E=>m.get(E.id)?.deviceLoadState==="loaded"),$=p.length-y.length,F=y.flatMap(E=>e.buildingDevicesByFloor.get(E.id)??[]),w=F.filter(E=>!!E.planPoint).length,S=F.filter(E=>E.connectivity==="online").length,f=F.filter(E=>E.physicalInstalled&&!!E.hardwareBinding).length,c=y.filter(E=>m.get(E.id)?.deviceCount),W=c.filter(E=>e.edgeSyncByFloor[E.id]?.lastSyncedAt&&!e.edgeSyncByFloor[E.id]?.dirty).length,Q=c.filter(E=>!!m.get(E.id)?.fttRecord).length,te=y.filter(E=>!m.get(E.id)?.deviceCount),q=`${c.length} 层已有登记设备 · ${te.length} 层待登记`,J=$?[y.length?`已读 ${y.length} 层中，${q}`:"设备登记状态待核实",`${$} 层读取失败/无权`].join(" · "):q,Se=new Map(l.map(E=>[E.id,ns(e,E.id,m.get(E.id))])),be=p.filter(E=>Se.get(E.id)?.curDelivery?.status==="delivered").length,_=p.filter(E=>Se.get(E.id)?.curDelivery?.status==="frozen").length,ge=p.filter(E=>m.get(E.id)?.readyForFormalFreeze&&!Se.get(E.id)?.curDelivery).length,ue=[];ge>0&&ue.push(`待冻结 ${ge} 层`),_>0&&ue.push(`待签收 ${_} 层`),be>0&&ue.push(`已交付 ${be} 层`);const we=e.acceptanceFilter,xe=we==="active"?c:we==="pending"?te:l,qe=[["底图",h,p.length,"层"],["设备标记",w,F.length,"台"],["现场核验",f,F.length,"台"],["设备在线",S,F.length,"台"],["边缘同步",W,c.length,"层"],["全层自检",Q,c.length,"层"],["签收交付",be,p.length,"层"]],Re=c.flatMap(E=>(e.buildingDevicesByFloor.get(E.id)??[]).flatMap(I=>{const V=I.planPoint?!I.hardwareBinding||!I.physicalInstalled?"待绑定或复核":I.connectivity!=="online"?"待恢复连接":"":"待标记";return V?[{floor:E,device:I,problem:V}]:[]})),Fe=c.find(E=>!Se.get(E.id)?.curDelivery)??c.find(E=>Se.get(E.id)?.curDelivery?.status==="frozen")??p[0],Le=()=>{if(!Fe)return"";const E=a(Fe.id),I=(Ae,_e)=>`<div class="dep-issue-line"><span>下一步 · ${a(d(Fe.id))}</span><button class="pacom-btn pacom-btn--primary" ${_e}>${a(Ae)}</button></div>`,V=m.get(Fe.id),Z=Se.get(Fe.id)?.curDelivery;if(V.deviceLoadState!=="loaded")return V.deviceLoadState==="forbidden"?'<p class="pacom-row-sub">当前账号无权读取设备，请联系项目管理员。</p>':I("重新读取设备",'data-refresh-dep="1"');if(Z?.status==="delivered")return"";if(Z)return I("查看交付快照",`data-open-snapshot="${a(Z.batch.id)}"`);if(!n)return"";if(!V.hasPlan||V.blockers.some(Ae=>Ae.includes("边界")||Ae.includes("轮廓")))return I("查看楼层配置",`data-matrix-nav="project_config" data-matrix-floor="${E}"`);if(V.planAlert)return I("核对换图点位",`data-matrix-nav="device_marking" data-matrix-floor="${E}"`);const ve=Re.find(Ae=>Ae.floor.id===Fe.id);return ve?I(`处理 ${ve.device.name}`,`data-matrix-nav="device_marking" data-matrix-floor="${E}" data-matrix-device="${a(ve.device.id)}"`):V.deviceCount?V.syncDirty?I("检查边缘同步",`data-matrix-nav="device_network" data-matrix-floor="${E}"`):!V.fttRecord&&e.canDiagnose?I("执行全层自检",`data-floor-ftt="${E}"`):V.readyForFormalFreeze?I("冻结本层基线",`data-open-freeze-floor="${E}"`):"":I("登记设备",`data-matrix-nav="device_marking" data-matrix-floor="${E}"`)},de=e.batchFttResult&&l.some(E=>E.id===e.batchFttResult?.floorId)&&!e.planChangeAlerts[e.batchFttResult.floorId]&&!e.edgeSyncByFloor[e.batchFttResult.floorId]?.dirty&&(e.batchFttResult.failed>0||e.floorFttRecords[e.batchFttResult.floorId])?e.batchFttResult:null;return`
    <div class="dep-review-toolbar"><span class="dep-range-summary">${new Set(l.map(E=>E.buildingId)).size} 栋楼宇 · ${l.length} 个楼层</span>${_n("配置进度视图","progress-view",[["checks","配置进度"],["history","交付与签收"]],e.progressView)}</div>
    ${e.progressView==="checks"?`
    <div class="dep-progress-card"><h3>本期部署进度</h3><p class="pacom-row-sub">本期纳入 ${p.length} 层 · 暂缓 ${v} 层 · ${J}</p>
    <div class="dep-progress-steps">${qe.map(([E,I,V,Z])=>{const ve=$>0&&E!=="底图",Ae=ve?y.length&&V&&E!=="签收交付"?`已读 ${I} / ${V} ${Z} · 部分楼层未读取`:"数据未读全":V?`${I} / ${V} ${Z}`:"不适用";return`<div><span>${E}</span><strong>${Ae}</strong>${V&&!ve?`<progress aria-label="${E}" value="${I}" max="${V}"></progress>`:""}</div>`}).join("")}</div>
    </div>
    ${e.viewScope.level==="floor"?Le():""}
    ${Re.length?`<section class="dep-section-card"><h3>待处理设备 <span class="pacom-row-sub">${Re.length} 台</span></h3>${Re.map(({floor:E,device:I,problem:V})=>`<button class="dep-blocker-row" data-matrix-nav="device_marking" data-matrix-floor="${a(E.id)}" data-matrix-device="${a(I.id)}"><strong>${a(I.name)}</strong><span>${a(d(E.id))} · ${V}</span>${ce("chevron-right",14)}</button>`).join("")}</section>`:""}
    ${de?`<div class="pacom-banner ${de.failed===0?"pacom-banner--ok":"pacom-banner--critical"}">
            <div class="pacom-banner-text">
              <span class="pacom-banner-title">最近全层自检（${e.isDemoMode?"演示模拟回读":"FTT"} ｜ ${a(de.floorName)} ｜ ${de.ranAt}）</span>
              <span class="pacom-banner-sub">通过 ${de.passed}/${de.total} 台${de.failedNames.length?` ｜ 异常：${a(de.failedNames.join("、"))}`:e.isDemoMode?" ｜ 演示环境验证通过，允许正式冻结":" ｜ 已完成状态回读与安全复位"}</span>
            </div>
            <button type="button" class="pacom-drawer-close" data-dismiss-ftt="1" aria-label="关闭自检提示">${ce("x",14)}</button>
          </div>`:""}

    <section class="pacom-section">
      <div class="pacom-section-head">
        <div>
          <h2 class="pacom-section-title">楼层部署明细</h2>
          <span class="pacom-row-sub">${ue.length>0?`当前验收进展：${ue.join(" ｜ ")} ｜ `:""}选择楼层对应工序可继续配置。</span>
        </div>
        <div class="pacom-tabs" role="tablist" aria-label="验收楼层筛选">
          ${[["all","全部楼层",l.length],["active","已登记设备",c.length],["pending","待登记设备",te.length]].map(([E,I,V])=>{const Z=E==="all"||!$?V:y.length?`已读 ${V}`:"待核实";return`<button type="button" class="pacom-tab" role="tab" aria-selected="${we===E}" id="dep-accept-tab-${E}" aria-controls="dep-accept-floor-panel" data-acc-filter="${E}">${I} ${Z}</button>`}).join("")}
        </div>
      </div>

          <div class="pacom-table-card" role="tabpanel" id="dep-accept-floor-panel" aria-labelledby="dep-accept-tab-${we}">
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
                  ${xe.length===0?`<tr><td colspan="7"><div class="pacom-empty-state" style="padding:32px 16px;">${$&&we!=="all"?"<strong>已读范围内暂无匹配楼层</strong><span>切换至全部楼层可查看尚未核实的记录。</span>":"<strong>当前筛选无楼层</strong><span>可切换至全部楼层，或在项目配置中添加楼宇和楼层。</span>"}</div></td></tr>`:xe.map(E=>{const I=e.buildingDevicesByFloor.get(E.id)??[],V=t.zones.filter(me=>me.floorId===E.id),Z=m.get(E.id),ve=I.some(me=>me.connectivity!=="online"&&!ba(me)),Ae=ve?"device_list":"device_network",_e=Se.get(E.id),G=_e.curDelivery,ae=e.buildingDeliveries.find(me=>me.floorId===E.id&&me.status!=="draft"),N=_e.label,R=_e.cls,O=o.deferredFloors&&!G;return`
                              <tr style="${Z.deferred?"opacity:0.65;":""}">
                                <td>
                                  <div class="dep-matrix-floor-head">
                                    <strong>${a(d(E.id))}</strong>
                                    <span class="pacom-row-sub">${E.areaSqm?`${E.areaSqm} m²`:"待补面积"}</span>
                                  </div>
                                  ${_e.currentVersionTag?`<div class="pacom-row-sub dep-nowrap">${a(_e.currentVersionTag)}</div>`:ae?`<div class="pacom-row-sub dep-nowrap">历史 ${a(ae.versionTag)}</div>`:""}
                                </td>
                                <td>
                                  <button type="button" class="dep-matrix-btn" data-matrix-nav="project_config" data-matrix-floor="${a(E.id)}">
                                    <span class="pacom-dot ${Z.planAlert?"pacom-dot--warning":Z.hasPlan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                    <span>${Z.planAlert?"换图待核对":Z.hasPlan?`已传图 ｜ ${V.length} 区`:"待传底图"}</span>
                                  </button>
                                </td>
                                <td>
                                  ${Z.deviceLoadState!=="loaded"?`<span class="pacom-row-sub" style="color:var(--pacom-status-critical);">${Z.deviceLoadState==="forbidden"?"无权查看":"读取失败"}</span>`:`<button type="button" class="dep-matrix-btn" data-matrix-nav="device_marking" data-matrix-floor="${a(E.id)}">
                                        <span class="pacom-dot ${I.length>0&&Z.placedCount===I.length&&!Z.planAlert?"pacom-dot--online":I.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${I.length>0?`${Z.placedCount}/${I.length}`:n?"登记设备":"暂无设备"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  ${Z.deviceLoadState!=="loaded"?'<span class="pacom-row-sub">—</span>':`<button type="button" class="dep-matrix-btn" ${I.length?"":"disabled"} data-matrix-nav="${Ae}" data-matrix-floor="${a(E.id)}" ${ve?'data-matrix-offline="1"':""}>
                                        <span class="pacom-dot ${I.length>0&&Z.onlineCount===I.length?"pacom-dot--online":I.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${I.length>0?`${Z.onlineCount}/${I.length}`:"—"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  ${Z.deviceLoadState!=="loaded"?'<span class="pacom-row-sub">—</span>':`<button type="button" class="dep-matrix-btn" ${I.length?"":"disabled"} data-matrix-nav="device_list" data-matrix-floor="${a(E.id)}">
                                        <span class="pacom-dot ${I.length>0&&Z.boundVerifiedCount===I.length?"pacom-dot--online":I.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${I.length>0?`${Z.boundVerifiedCount}/${I.length}`:"—"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  <span class="pacom-badge ${R}" title="${a(Z.blockers.join("；"))}">${N}</span>
                                </td>
                                <td>
                                  <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                    ${O?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-toggle-defer-floor="${a(E.id)}" data-defer-next="${Z.deferred?"0":"1"}" ${n?"":'disabled title="当前角色为只读权限"'}>${Z.deferred?"恢复纳入":"暂缓本期"}</button>`:""}
                                    ${!Z.deferred&&I.length>0?`
                                        <button type="button" class="pacom-btn pacom-btn--sm" data-floor-ftt="${a(E.id)}" ${!n||!e.canDiagnose||Z.blockers.some(me=>!me.includes("FTT"))?`disabled title="${a(Z.blockers.filter(me=>!me.includes("FTT")).join("、")||"当前无法执行自检")}"`:""}>自检</button>
                                        ${G?.status==="delivered"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${a(G.batch.id)}">查看交付</button>`:G?.status==="frozen"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${a(G.batch.id)}">${Ua(e,G.batch).canSignOff&&o.signOffDelivery?"去签收":"查看快照"}</button>`:`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-freeze-floor="${a(E.id)}" ${n?"":'disabled title="当前角色为只读权限"'}>${Z.readyForFormalFreeze?"冻结":"留档"}</button>`}`:""}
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
          ${ja("冻结、留档与签收说明","存在待补项时仅可保存「阶段留档」；本期楼层完成底图、点位、绑定、连通、同步及逐台自检后可生成「已冻结」正式基线；正式基线可查看逐设备不可变快照并由接收方执行「签收交付（已交付）」。")}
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
              ${r.length===0?'<tr><td colspan="6"><div class="pacom-empty-state" style="padding:28px 16px;"><strong>当前范围暂无交付冻结或阶段留档记录</strong><span>完成设备核验与全层自检后，可从配置进度冻结当前楼层。</span></div></td></tr>':r.map(E=>{const I=d(E.floorId),V=Ua(e,E),Z=e.deliverySnapshotMetaMap[E.id];return`
                          <tr style="${V.superseded?"opacity:0.72;":""}">
                            <td>
                              <div style="font-weight:450;">${a(E.versionTag)}</div>

                            </td>
                            <td>${a(I)}</td>
                            <td><strong>${E.verifiedCount}</strong> / ${E.deviceCount} 台</td>
                            <td>
                              <div>${a(E.frozenBy)}${V.isRejected&&Z?.rejectedBy?` → ${a(Z.rejectedBy)}退回`:""}</div>
                              <div class="pacom-row-sub">${a(E.note??"—")}</div>
                            </td>
                            <td><span class="pacom-badge ${V.badgeCls}">${V.badgeLabel}</span><div class="pacom-row-sub">${V.actionLabel} · ${a(V.validityLabel)}</div>${E.status==="frozen"&&(V.missingEvidence||V.superseded)?"<strong>历史冻结 · 当前不可签收</strong>":""}</td>
                            <td>
                              <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                ${V.canSignOff&&o.signOffDelivery?`<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" data-open-snapshot="${a(E.id)}">去签收</button>`:`<button type="button" class="pacom-btn pacom-btn--sm" data-open-snapshot="${a(E.id)}">${E.status==="delivered"?"查看交付":"查看快照"}</button>`}
                              </div>
                            </td>
                          </tr>`}).join("")}
            </tbody>
          </table>
        </div>
      </div>
    </section>`}
  `}function Ao(e,t){if(!(t instanceof HTMLElement)||!e.contains(t))return;const n=[...t.attributes].find(l=>l.name==="name"||l.name.startsWith("data-"))??[...t.attributes].find(l=>["id","aria-label","type"].includes(l.name));if(!n)return;const o=`${t.localName}[${CSS.escape(n.name)}="${CSS.escape(n.value)}"]`;return{selector:o,index:[...e.querySelectorAll(o)].indexOf(t)}}function Xn(e,t){const n=t&&e.querySelectorAll(t.selector)[t.index];return!n||n.matches(":disabled")||!n.getClientRects().length?!1:(n.focus({preventScroll:!0}),n===document.activeElement)}const gl='button[role="tab"]:not(:disabled)';function vl(e){for(const t of e.querySelectorAll('[role="tablist"]')){const n=[...t.querySelectorAll(gl)],o=d=>n.forEach(r=>{r.tabIndex=r===d?0:-1}),l=n.find(d=>d.getAttribute("aria-selected")==="true")??n[0];o(l),t.addEventListener("focusout",d=>{(!(d.relatedTarget instanceof Node)||!t.contains(d.relatedTarget))&&o(l)}),t.addEventListener("keydown",d=>{const r=n.indexOf(d.target);if(r<0||d.altKey||d.ctrlKey||d.metaKey)return;let m;switch(d.key){case"ArrowLeft":m=(r+n.length-1)%n.length;break;case"ArrowRight":m=(r+1)%n.length;break;case"Home":m=0;break;case"End":m=n.length-1;break;default:return}d.preventDefault(),o(n[m]),n[m]?.focus()})}}function bl(e){const t=new Map,n=()=>[...e.querySelectorAll("dialog[data-modal-scrim], dialog[data-lightbox-scrim]")],o=l=>l?.getAttribute("aria-label")??"";return function(){const d=n().filter($=>$.open),r=d.at(-1),m=document.activeElement,p=Ao(r??e,m),v=m?.closest('[role="tab"]')?.closest('[role="tablist"]')?.getAttribute("aria-label"),h=m?.closest("[popover]")?.id,y=h?Ao(e,e.querySelector(`[popovertarget="${CSS.escape(h)}"]`)):void 0;return function(){if(!e.isConnected)return;const F=n(),w=F.at(-1),S=r&&!F.some(c=>o(c)===o(r)),f=S?t.get(o(r)):void 0;for(const c of d)F.some(W=>o(W)===o(c))||t.delete(o(c));w&&!d.some(c=>o(c)===o(w))&&t.set(o(w),y??p);for(const c of F)d.some(W=>o(W)===o(c))&&c.setAttribute("data-redrawn",""),c.showModal();if(w){if(S&&Xn(w,f)||o(w)===o(r)&&Xn(w,p))return;(w.querySelector('[autofocus], input:not(:disabled):not([type="hidden"]):not([type="file"]):not([type="checkbox"]):not([type="radio"]), select:not(:disabled), textarea:not(:disabled)')??w.querySelector("button:not(:disabled)"))?.focus({preventScroll:!0})}else S?Xn(e,f)||(e.querySelector("[data-open-new-proj]:not(:disabled)")??e.querySelector("[data-project-config-heading]")??e.querySelector('.pacom-unified-item[aria-current="true"]'))?.focus({preventScroll:!0}):v&&e.querySelector(`[role="tablist"][aria-label="${CSS.escape(v)}"]`)?.querySelector('[role="tab"][aria-selected="true"]')?.focus({preventScroll:!0})}}}function hl(e,t){const n=[...t.querySelectorAll("dialog:modal")].at(-1);if(!n||e.key!=="Tab")return;const o=[...n.querySelectorAll("button, input, select, textarea, a[href], summary, [tabindex]")].filter(r=>r.tabIndex>=0&&!r.matches(":disabled")&&r.getClientRects().length&&getComputedStyle(r).visibility==="visible"),l=o[0],d=o.at(-1);(!n.contains(document.activeElement)||document.activeElement===(e.shiftKey?l:d))&&(e.preventDefault(),(e.shiftKey?d:l)?.focus())}function Oa(e,t){return e==="roof"?{kind:e,level:Dt.roofLevel,name:"RF"}:e==="below"?{kind:e,level:-t,name:`B${t}`}:{kind:e,level:t,name:`${t}F`}}function Co(e){if(e==="RF")return Oa("roof",Dt.roofLevel);const t=/^(\d+)F$/.exec(e),n=/^B(\d+)$/.exec(e),o=t??n;if(!o)return null;const l=Number(o[1]),d=t?"above":"below";return!Number.isSafeInteger(l)||l<1||l>Dt[d]?null:Oa(d,l)}function On(e){if(e.floorMode!=="whole"&&e.floorMode!=="selected")return{ok:!1,field:"floorMode",error:"请选择整栋或指定楼层。"};const t=[];if(e.floorMode==="whole"){const n=e.above.trim(),o=e.below.trim();if(!/^\d+$/.test(n)||Number(n)>Dt.above)return{ok:!1,field:"above",error:`地上层数请填写 0–${Dt.above} 的整数；仅管理地下楼层时填 0。`};if(o&&(!/^\d+$/.test(o)||Number(o)>Dt.below))return{ok:!1,field:"below",error:`地下层数请填写 0–${Dt.below} 的整数，未填写表示无地下楼层。`};for(let l=1;l<=Number(n);l+=1)t.push(Oa("above",l));for(let l=1;l<=Number(o);l+=1)t.push(Oa("below",l));if(e.hasRoof&&t.push(Oa("roof",Dt.roofLevel)),!t.length)return{ok:!1,field:"above",error:"请至少设置一个地上、地下或屋顶楼层。"}}else{const n=e.selectedFloors.normalize("NFKC").trim().toUpperCase();if(!n)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"};if(n.length>4096)return{ok:!1,field:"selectedFloors",error:"楼层输入过长，请缩短后重试。"};const l=n.replace(/\s*[-~～—–至]\s*/g,"-").split(/[\s,，、;；]+/).filter(Boolean);if(l.length>Dt.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${Dt.total} 个楼层。`};const d=new Set;for(const r of l){const m=r.split("-"),p=Co(m[0]??""),v=m.length===2?Co(m[1]??""):null;if(!p||m.length>2||m.length===2&&(!v||p.kind!==v.kind||p.kind==="roof"))return{ok:!1,field:"selectedFloors",error:`“${r}”不是有效楼层。支持 1F–${Dt.above}F、B1–B${Dt.below}、RF；范围请使用同类楼层，如 7F-9F。`};const h=[];if(v){const y=Math.min(Math.abs(p.level),Math.abs(v.level)),$=Math.max(Math.abs(p.level),Math.abs(v.level));for(let F=y;F<=$;F+=1)h.push(Oa(p.kind,F))}else h.push(p);for(const y of h){if(d.has(y.name))return{ok:!1,field:"selectedFloors",error:`楼层 ${y.name} 重复，请删除重复项或重叠范围。`};d.add(y.name),t.push(y)}if(t.length>Dt.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${Dt.total} 个楼层。`}}if(!t.length)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"}}return t.sort((n,o)=>n.level-o.level),{ok:!0,floors:t,aboveFloors:Math.max(0,...t.filter(n=>n.kind==="above").map(n=>n.level)),belowFloors:Math.max(0,...t.filter(n=>n.kind==="below").map(n=>-n.level)),hasRoof:t.some(n=>n.kind==="roof")}}function Gt(e){return e?`<div class="dep-modal-error" role="alert">${a(e)}</div>`:""}function ss(e){if(!e.floorMode)return'<span class="pacom-row-sub">选择管理范围后，预览将创建的楼层。</span>';const t=On(e);return t.ok?`<span class="dep-field-label">将创建 ${t.floors.length} 个楼层</span>
    <div class="pacom-row-sub" style="overflow-wrap:anywhere; max-height:112px; overflow-y:auto;">${a(t.floors.map(n=>n.name).join("、"))}</div>`:`<span class="pacom-row-sub">${a(t.error)}</span>`}const qo=new WeakSet;function yl(e){if(!e.matches("[data-create-bld]")||qo.has(e))return;qo.add(e);const t=l=>e.querySelector(`[name="${l}"]`)?.value??"",n=()=>{const l=e.querySelector('[name="bFloorMode"]:checked')?.value,d=l==="whole"||l==="selected"?l:"",r=e.dataset.floorPlanReadonly==="true",m={floorMode:d,above:t("bAbove"),below:t("bBelow"),hasRoof:e.querySelector('[name="bRoof"]')?.checked??!1,selectedFloors:t("bSelectedFloors")};e.querySelectorAll("[data-project-floor-panel]").forEach($=>{const F=$.dataset.projectFloorPanel===d;$.hidden=!F,$.querySelectorAll("input").forEach(w=>{w.disabled=r||!F,w.required=F&&(w.name==="bAbove"||w.name==="bSelectedFloors"),w.removeAttribute("aria-invalid")})});const p=On(m);if(!p.ok&&d){const $={floorMode:"bFloorMode",above:"bAbove",below:"bBelow",selectedFloors:"bSelectedFloors"}[p.field];e.querySelector(`[name="${$}"]`)?.setAttribute("aria-invalid","true")}const v=e.querySelector("[data-project-floor-preview]"),h=ss(m);v&&v.innerHTML!==h&&(v.innerHTML=h);const y=e.querySelector("[data-project-floor-submit]");y&&(y.disabled=r||!p.ok)},o=l=>{l.target instanceof HTMLInputElement&&l.target.matches("[data-project-floor-input]")&&n()};e.addEventListener("input",o),e.addEventListener("change",o),n()}function $l(e){const{tree:t,canEdit:n,caps:o}=e,l=[],d=t.projects.find(p=>p.id===e.activeProjectId)??t.projects[0]??null,r=t.buildings.find(p=>p.id===e.activeBuildingId)??(d?t.buildings.find(p=>p.projectId===d.id):null)??null;if(e.showNewProjectModal){const p=e.projFormDraft;l.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新建项目">
        <form class="dep-modal-card" data-create-project="1">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新建项目</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${ce("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Gt(e.modalError)}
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
              <label class="dep-field"><span class="dep-field-label">项目名称（必填）</span><input class="pacom-input" name="pName" autofocus placeholder="如：广实3号园" value="${a(p?.name??"")}" required /></label>
              <label class="dep-field"><span class="dep-field-label">所在城市（选填）</span><input class="pacom-input" name="pCity" value="${a(p?.city??"")}" /></label>
              <label class="dep-field" style="grid-column:span 2;"><span class="dep-field-label">详细地址</span><input class="pacom-input" name="pAddr" placeholder="街道与门牌号" value="${a(p?.address??"")}" /></label>
              <label class="dep-field"><span class="dep-field-label">经度 (Lng)</span><input class="pacom-input" name="pLng" type="number" step="0.0001" min="-180" max="180" placeholder="如：113.3824" value="${a(p?.lng??"")}" /></label>
              <label class="dep-field"><span class="dep-field-label">纬度 (Lat)</span><input class="pacom-input" name="pLat" type="number" step="0.0001" min="-90" max="90" placeholder="如：23.0652" value="${a(p?.lat??"")}" /></label>
            </div>
            <span class="pacom-row-sub">经纬度可同时留空稍后补齐，或成对填写合法坐标。</span>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!n||!o.spatial||!p?.name.trim()?"disabled":""}>创建项目</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(e.showEditProjectModal&&d){const p=e.projFormDraft,h=t.buildings.filter(y=>y.projectId===d.id).reduce((y,$)=>y+e.sortedBuildingFloors($.id).reduce((F,w)=>F+(e.buildingDevicesByFloor.get(w.id)?.length??0),0),0);l.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="编辑项目">
        <form class="dep-modal-card" data-save-project="${a(d.id)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">编辑项目：${a(d.name)}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${ce("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Gt(e.modalError)}
            <div style="display:flex; align-items:center; gap:14px; padding:12px; border-radius:12px; background:var(--pacom-surface-primary); box-shadow:inset 0 0 0 var(--hw) var(--pacom-border-subtle);">
              ${d.imageUrl?`<img src="${a(d.imageUrl)}" alt="${a(d.name)}" style="width:84px; height:54px; object-fit:cover; border-radius:8px;" />`:`<div style="width:84px; height:54px; border-radius:8px; background:var(--pacom-surface-recessed); display:flex; align-items:center; justify-content:center; color:var(--pacom-text-secondary);" aria-hidden="true">${ce("building-2",20)}</div>`}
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
              <label class="dep-field"><span class="dep-field-label">项目名称</span><input class="pacom-input" name="pName" value="${a(p?.name??d.name)}" required ${n?"":"disabled"} /></label>
              <label class="dep-field"><span class="dep-field-label">所在城市</span><input class="pacom-input" name="pCity" value="${a(p?.city??d.city??"")}" ${n?"":"disabled"} /></label>
              <label class="dep-field" style="grid-column:span 2;"><span class="dep-field-label">详细地址</span><input class="pacom-input" name="pAddr" value="${a(p?.address??d.address??"")}" ${n?"":"disabled"} /></label>
              <label class="dep-field"><span class="dep-field-label">经度 (Lng)</span><input class="pacom-input" name="pLng" type="number" step="0.0001" min="-180" max="180" value="${a(p?p.lng:d.location?.lng??"")}" ${n?"":"disabled"} /></label>
              <label class="dep-field"><span class="dep-field-label">纬度 (Lat)</span><input class="pacom-input" name="pLat" type="number" step="0.0001" min="-90" max="90" value="${a(p?p.lat:d.location?.lat??"")}" ${n?"":"disabled"} /></label>
            </div>
          </div>
          <div class="dep-modal-foot">
            <button type="button" class="pacom-btn pacom-btn--danger" data-delete-proj="${a(d.id)}" ${!n||!o.spatial||h>0?`disabled title="${h>0?`包含 ${h} 台运行中设备，请先解绑后再删除`:"当前角色只读"}"`:""}>删除项目</button>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!n||!o.spatial?"disabled":""}>保存更改</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(e.showNewBuildingModal&&d){const p=e.bldFormDraft,v={floorMode:p?.floorMode??"",above:p?.above??"",below:p?.below??"",hasRoof:p?.hasRoof??!1,selectedFloors:p?.selectedFloors??""},h=n&&o.createBuilding,y=h?"":"disabled",$=h&&v.floorMode==="whole"?"":"disabled",F=h&&v.floorMode==="selected"?"":"disabled";l.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新建楼宇">
        <form class="dep-modal-card" data-create-bld="${a(d.id)}" data-floor-plan-readonly="${!h}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新建楼宇（${a(d.name)}）</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${ce("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Gt(e.modalError)}
            <div style="display:flex; align-items:center; gap:14px; padding:10px 12px; border-radius:12px; background:var(--pacom-surface-primary); box-shadow:inset 0 0 0 var(--hw) var(--pacom-border-subtle);">
              ${e.newBldImageDataUrl?`<img src="${a(e.newBldImageDataUrl)}" alt="楼宇外观预览" style="width:68px; height:48px; object-fit:contain; border-radius:8px; background:#ffffff;" />`:""}
              <div style="flex:1; min-width:0;">
                <div style="font-size:14px; font-weight:450;">楼宇外观 / 白模图（选填）</div>
                <div class="pacom-row-sub">支持透明 PNG / WebP / JPG</div>
              </div>
              <label class="pacom-btn pacom-btn--sm" style="cursor:${h?"pointer":"not-allowed"}; opacity:${h?"1":"0.45"};">
                <span>${e.newBldImageDataUrl?"更换":"上传"}</span>
                <input type="file" name="newBldImg" accept="image/*" data-stage-new-bld-img="1" style="display:none;" ${y} />
              </label>
            </div>
            <div class="dep-param-grid">
              <label class="dep-field"><span class="dep-field-label">楼宇名称</span><input class="pacom-input" name="bName" placeholder="如：G栋" value="${a(p?.name??"")}" required ${y} /></label>
              <label class="dep-field"><span class="dep-field-label">总建筑面积（m²，选填）</span><input class="pacom-input" name="bArea" type="number" min="0.1" step="0.1" placeholder="填写实际建筑面积" value="${a(p?.area??"")}" ${y} /></label>
            </div>
            <fieldset style="border:0; margin:0; padding:0; min-width:0;">
              <legend class="dep-field-label" style="padding:0; margin-bottom:10px;">管理范围</legend>
              <div style="display:flex; align-items:center; gap:24px; flex-wrap:wrap; font-size:14px;">
                <label style="display:inline-flex; align-items:center; gap:8px; cursor:pointer;"><input type="radio" name="bFloorMode" value="whole" data-project-floor-input="1" ${v.floorMode==="whole"?"checked":""} required ${y} />整栋</label>
                <label style="display:inline-flex; align-items:center; gap:8px; cursor:pointer;"><input type="radio" name="bFloorMode" value="selected" data-project-floor-input="1" ${v.floorMode==="selected"?"checked":""} required ${y} />指定楼层</label>
              </div>
            </fieldset>
            <div data-project-floor-panel="whole" ${v.floorMode==="whole"?"":"hidden"}>
              <div class="dep-param-grid">
                <label class="dep-field"><span class="dep-field-label">地上层数</span><input class="pacom-input" name="bAbove" type="number" min="0" max="${Dt.above}" step="1" placeholder="填写实际层数" value="${a(v.above)}" data-project-floor-input="1" aria-describedby="new-building-floor-preview" ${v.floorMode==="whole"?"required":""} ${$} /></label>
                <label class="dep-field"><span class="dep-field-label">地下层数（选填）</span><input class="pacom-input" name="bBelow" type="number" min="0" max="${Dt.below}" step="1" placeholder="留空表示无地下楼层" value="${a(v.below)}" data-project-floor-input="1" aria-describedby="new-building-floor-preview" ${$} /></label>
              </div>
              <label style="display:inline-flex; align-items:center; gap:8px; margin-top:12px; font-size:14px; cursor:pointer;"><input type="checkbox" name="bRoof" data-project-floor-input="1" ${v.hasRoof?"checked":""} ${$} />包含屋顶层（RF）</label>
            </div>
            <div data-project-floor-panel="selected" ${v.floorMode==="selected"?"":"hidden"}>
              <label class="dep-field"><span class="dep-field-label">管理楼层</span><input class="pacom-input" name="bSelectedFloors" value="${a(v.selectedFloors)}" placeholder="如：7F、9F 或 B1、7F-9F、RF" maxlength="4096" data-project-floor-input="1" aria-describedby="new-building-floor-format new-building-floor-preview" ${v.floorMode==="selected"?"required":""} ${F} /></label>
              <span id="new-building-floor-format" class="pacom-row-sub">可只填一层；多个楼层用顿号或逗号分隔，连续楼层可写为 7F-9F。</span>
            </div>
            <div id="new-building-floor-preview" data-project-floor-preview="1" role="status" aria-live="polite" aria-atomic="true" style="display:grid; gap:4px;">${ss(v)}</div>
            <label class="dep-field"><span class="dep-field-label">地上标准层面积（m²，选填）</span><input class="pacom-input" name="bStdFloorArea" type="number" min="0.1" step="0.1" placeholder="仅预填本次创建的地上楼层" value="${a(p?.stdFloorArea??"")}" ${y} /></label>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" data-project-floor-submit="1" ${!h||!On(v).ok?"disabled":""}>创建楼宇</button>
            </div>
          </div>
        </form>
      </dialog>`)}const m=e.editingBuildingId?t.buildings.find(p=>p.id===e.editingBuildingId)??null:null;if(m){const p=e.sortedBuildingFloors(m.id),v=m.managedFloorMode==="selected",h=p.reduce(($,F)=>$+(e.buildingDevicesByFloor.get(F.id)?.length??0),0),y=Tn(m,p);l.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="编辑楼宇">
        <form class="dep-modal-card" data-save-building="${a(m.id)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">编辑楼宇：${a(m.name)}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${ce("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Gt(e.modalError)}
            <div style="display:flex; align-items:center; gap:14px; padding:12px; border-radius:12px; background:var(--pacom-surface-primary); box-shadow:inset 0 0 0 var(--hw) var(--pacom-border-subtle);">
              ${m.imageUrl?`<img src="${a(m.imageUrl)}" alt="${a(m.name)}" style="width:72px; height:54px; object-fit:contain; border-radius:8px; background:#ffffff;" />`:`<div style="width:72px; height:54px; border-radius:8px; background:var(--pacom-surface-recessed); display:flex; align-items:center; justify-content:center; color:var(--pacom-text-secondary);" aria-hidden="true">${ce("layers",20)}</div>`}
              <div style="flex:1; min-width:0;">
                <div style="font-size:14px; font-weight:450;">楼宇外观 / 白模图</div>
                <div class="pacom-row-sub">支持透明 PNG / WebP / JPG</div>
              </div>
              <label class="pacom-btn pacom-btn--sm" style="cursor:${!n||!o.spatial?"not-allowed":"pointer"}; opacity:${!n||!o.spatial?"0.45":"1"};">
                <span>替换图片</span>
                <input type="file" name="bldImgUpload" accept="image/*" data-upload-bld="${a(m.id)}" style="display:none;" ${!n||!o.spatial?"disabled":""} />
              </label>
            </div>
            <div class="dep-param-grid">
              <label class="dep-field"><span class="dep-field-label">楼宇名称</span><input class="pacom-input" name="bName" value="${a(m.name)}" required ${n?"":"disabled"} /></label>
              <label class="dep-field"><span class="dep-field-label">总建筑面积 (m²)</span><input class="pacom-input" name="bArea" type="number" step="0.1" value="${a(m.areaSqm??"")}" placeholder="选填" ${n?"":"disabled"} /></label>
              ${v?"":`
                <label class="dep-field"><span class="dep-field-label">规划地上层数</span><input class="pacom-input" name="bAbove" type="number" min="0" max="${Dt.above}" value="${m.aboveFloors}" ${n?"":"disabled"} /></label>
                <label class="dep-field"><span class="dep-field-label">规划地下层数</span><input class="pacom-input" name="bBelow" type="number" min="0" max="${Dt.below}" value="${m.belowFloors}" ${n?"":"disabled"} /></label>
              `}
            </div>
            <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap;">
              ${v?'<span class="pacom-row-sub">指定楼层由本栋楼层清单维护。</span>':`<label style="display:inline-flex; align-items:center; gap:8px; font-size:14px; cursor:pointer;"><input type="checkbox" name="bRoof" ${m.hasRoof?"checked":""} ${n?"":"disabled"} />含屋面层 (RF)</label>`}
              ${y.length>0?`<button type="button" class="pacom-btn pacom-btn--sm" data-fill-missing-floors="${a(m.id)}" ${!n||!o.spatial?"disabled":""}>一键补齐缺失 ${y.length} 层</button>`:`<span class="pacom-row-sub">已建 ${p.length} 个楼层</span>`}
            </div>
          </div>
          <div class="dep-modal-foot">
            <button type="button" class="pacom-btn pacom-btn--danger" data-delete-building="${a(m.id)}" ${!n||!o.spatial||h>0?`disabled title="${h>0?"包含运行中设备，请先解绑后再删除":"当前角色只读"}"`:""}>删除楼宇</button>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!n||!o.spatial?"disabled":""}>保存更改</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(e.showNewFloorModal&&r){const p=e.floorFormDraft;l.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新增楼层">
        <form class="dep-modal-card dep-modal-card--sm" data-create-floor="${a(r.id)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新增楼层（${a(r.name)}）</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${ce("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Gt(e.modalError)}
            <div class="dep-param-grid">
              <label class="dep-field"><span class="dep-field-label">楼层名称</span><input class="pacom-input" name="fName" placeholder="如：23F / B1 / RF" value="${a(p?.name??"")}" required /></label>
              <label class="dep-field"><span class="dep-field-label">建筑面积 (m²)</span><input class="pacom-input" name="fArea" type="number" step="0.1" placeholder="选填" value="${a(p?.area??"")}" /></label>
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
      </dialog>`)}if(e.showBatchModal&&r){const p=e.sortedBuildingFloors(r.id),{counts:v,duplicates:h,missing:y,ready:$}=Ko(e.pendingBatchUploads,p),F=v.size,w=h.size>0,S=Array.from(v.keys()).filter(f=>!!p.find(c=>c.id===f)?.plan).length;l.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="批量导入平面底图">
        <div class="dep-modal-card dep-modal-card--wide">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">批量导入楼层图</h3><span class="pacom-row-sub">${a(e.tree.projects.find(f=>f.id===r.projectId)?.name??"")} / ${a(r.name)}</span>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${ce("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Gt(e.modalError)}
            <div class="dep-upload-drop" data-batch-dropzone="${a(r.id)}" style="padding:22px; flex-direction:column; align-items:center; text-align:center; gap:8px; ${e.batchDropActive?"border-color:var(--pacom-accent-solid); background:var(--pacom-accent-soft);":""}">
              <strong style="font-size:14px; font-weight:450;">拖拽多张平面图到此区域，或点击选择文件</strong>
              <span class="pacom-row-sub">自动识别 01F、02F平面、首层、屋面、RF、地下室B1 等中英文文件名，支持手动调整目标楼层</span>
              <label class="pacom-btn" style="cursor:${!n||!o.spatial?"not-allowed":"pointer"}; margin-top:4px; opacity:${!n||!o.spatial?"0.45":"1"};">
                <span>选择多张图片</span>
                <input type="file" name="batchFloorPlans" accept="image/*" multiple data-batch-upload-floors="${a(r.id)}" class="dep-file-input" aria-label="选择多张楼层图" ${e.batchBusy||!n||!o.spatial?"disabled":""} />
              </label>
            </div>
            ${w?`<div class="pacom-banner pacom-banner--critical" style="padding:10px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">检测到 ${h.size} 个目标楼层被多张文件重复匹配</span>
                       <span class="pacom-banner-sub">每个楼层仅允许导入 1 张底图，请移除重复项或指定其他楼层后再导入。</span>
                     </div>
                   </div>`:S>0?`<div class="pacom-banner" style="padding:10px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">其中 ${S} 个目标楼层已有底图，导入后将升级底图版本</span>
                         <span class="pacom-banner-sub">已关联设备的楼层将保留硬件绑定并标记「换图待核对」。</span>
                       </div>
                     </div>`:""}
            ${e.pendingBatchUploads.length>0?`<div style="display:flex; flex-direction:column; gap:8px;">
                    <div class="pacom-row-sub" role="status">已匹配 ${F} 层 · 待选 ${y} 张 · 重复 ${h.size} 层</div>
                    <div style="display:grid; grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:8px;">
                      ${e.pendingBatchUploads.map(f=>{const c=!!(f.matchedFloorId&&h.has(f.matchedFloorId)),W=f.matchedFloorId?!!p.find(Q=>Q.id===f.matchedFloorId)?.plan:!1;return`
                          <div class="pacom-receipt-item" style="padding:8px 10px; gap:8px; ${c?"box-shadow:inset 0 0 0 1px var(--pacom-status-critical);":""}">
                            <div style="min-width:0; flex:1;">
                              <div style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:14px;" title="${a(f.file.name)}">${a(f.file.name)}</div>
                              ${c?'<span class="pacom-row-sub" style="color:var(--pacom-status-critical);">目标层重复，请改选或移除</span>':W?'<span class="pacom-row-sub">将覆盖已有底图</span>':f.matchedFloorId?"新底图":"待选目标楼层"}
                            </div>
                            <select class="pacom-select" name="overrideFloor_${a(f.id)}" style="width:104px; flex:none;" ${e.batchBusy?"disabled":""} data-batch-override-floor="${a(f.id)}" aria-label="指定目标楼层">
                              <option value="">未分配</option>
                              ${p.map(Q=>`<option value="${a(Q.id)}" ${f.matchedFloorId===Q.id?"selected":""}>${a(Q.name)}</option>`).join("")}
                            </select>
                            <button type="button" class="pacom-btn pacom-btn--ghost" data-remove-batch-file="${a(f.id)}" ${e.batchBusy?"disabled":""}>移除</button>
                            ${f.error?`<span role="alert">${a(f.error)}</span>`:""}
                          </div>`}).join("")}
                    </div>
                  </div>`:""}
          </div>
          <div class="dep-modal-foot">
            <span aria-live="polite">${e.batchBusy?"正在导入…":e.batchCompleted.map(a).join("、")}</span><button type="button" class="pacom-btn pacom-btn--ghost" data-cancel-batch-upload="1" ${e.batchBusy||e.pendingBatchUploads.length===0?"disabled":""}>清空已选</button>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn" data-close-modals="1">取消</button>
              <button type="button" class="pacom-btn pacom-btn--primary" data-confirm-batch-upload="1" ${!$||e.batchBusy||!n||!o.spatial?"disabled":""}>确认导入（${F} 层）</button>
            </div>
          </div>
        </div>
      </dialog>`)}if(e.copyZoneSourceFloorId&&r){const p=t.floors.find(h=>h.id===e.copyZoneSourceFloorId),v=e.sortedBuildingFloors(r.id).filter(h=>h.id!==e.copyZoneSourceFloorId);p&&v.length>0&&l.push(`
        <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="复用功能区至其他楼层">
          <div class="dep-modal-card">
            <div class="dep-modal-head">
              <h3 class="dep-modal-title">复用 ${a(p.name)} 功能区至其他楼层</h3>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${ce("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${Gt(e.modalError)}
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                <span class="pacom-row-sub">复用名称和类型，目标层需单独绘制轮廓。已选 ${e.copyTargetFloorIds.size} 层。</span>
                <div style="display:flex; gap:6px;">
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="empty">空白地上层</button>
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="above">全部地上层</button>
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="clear">清空</button>
                </div>
              </div>
              <div style="display:flex; flex-wrap:wrap; gap:8px;">
                ${v.map(h=>{const y=e.copyTargetFloorIds.has(h.id),$=t.zones.filter(F=>F.floorId===h.id).length;return`
                      <label class="pacom-btn pacom-btn--sm" style="cursor:pointer; ${y?"box-shadow:0 0 0 1.5px var(--pacom-accent-solid);":""}">
                        <input type="checkbox" name="copyFloor_${a(h.id)}" data-copy-target-floor="${a(h.id)}" ${y?"checked":""} style="margin:0;" />
                        <span>${a(h.name)}${$>0?` (${$}区)`:""}</span>
                      </label>`}).join("")}
              </div>
            </div>
            <div class="dep-modal-foot">
              <span></span>
              <div style="display:flex; gap:8px;">
                <button type="button" class="pacom-btn" data-close-modals="1">取消</button>
                <button type="button" class="pacom-btn pacom-btn--primary" data-confirm-copy-zones="${a(p.id)}" ${e.copyTargetFloorIds.size===0||!n||!o.spatial?"disabled":""}>确认复制（${e.copyTargetFloorIds.size} 层）</button>
              </div>
            </div>
          </div>
        </dialog>`)}if(e.showNewDevModal){const p=t.zones.filter(v=>v.floorId===e.activeFloorId);l.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新增设备">
        <form class="dep-modal-card" data-create-dev="1">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新增设备</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${ce("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Gt(e.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">设备名称</span>
              <input class="pacom-input" name="devName" placeholder="如：703 会议室三控面板" required />
            </label>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">设备类型</span>
                <select class="pacom-select" name="devPreset">${eo.map(v=>`<option value="${v.key}">${v.label}</option>`).join("")}</select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">所属功能区</span>
                <select class="pacom-select" name="devZone">
                  <option value="">暂不分配</option>
                  ${p.map(v=>`<option value="${a(v.id)}">${a(v.name)}</option>`).join("")}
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
      </dialog>`)}if(e.groupModal){const p=e.groupModal.mode==="edit"&&e.groupModal.groupId?e.groups.find(c=>c.id===e.groupModal.groupId)??null:null,v=e.groupModal.track,h=ao[v],y=h.includes(e.groupModal.draftType)?e.groupModal.draftType:h[0],$=new Set(e.groupModal.draftMemberIds),F=v==="mesh_auto"?e.floorDevices.filter(c=>c.category==="gateway"):[],w=new Set(F.map(c=>c.id));v==="mesh_auto"&&w.forEach(c=>$.add(c));const S=v==="mesh_auto"?e.floorDevices.filter(c=>ba(c)&&c.category!=="gateway"):e.floorDevices,f=v==="mesh_auto"&&y.includes("灯")&&!S.some(c=>c.category==="lighting"&&$.has(c.id));l.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${p?"编辑设备分组":"新建设备分组"}">
        <form class="dep-modal-card" data-save-group="${a(p?.id??"")}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${p?"编辑设备分组":"新建设备分组"}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${ce("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Gt(e.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">分组名称</span>
              <input class="pacom-input" name="gName" data-group-draft-name="1" placeholder="如：7F 西侧办公区联动组" value="${a(e.groupModal.draftName)}" required />
            </label>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">运行模式</span>
                <select class="pacom-select" name="gTrack" data-group-modal-track="1">
                  <option value="mesh_auto" ${v==="mesh_auto"?"selected":""}>端侧 Mesh 自治组</option>
                  <option value="cloud_biz" ${v==="cloud_biz"?"selected":""}>云端业务分组</option>
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">分组类别</span>
                <select class="pacom-select" name="gType" data-group-draft-type="1">
                  ${h.map(c=>`<option value="${c}" ${y===c?"selected":""}>${c}</option>`).join("")}
                </select>
              </label>
            </div>
            ${v==="mesh_auto"?`<div class="pacom-receipt-item" style="padding:8px 12px;">
                     <span style="font-size:13px;">
                       <strong>基础设施网关</strong>
                       <span class="pacom-row-sub"> ｜ ${F.length>0?a(F.map(c=>c.name).join("、")):"本层暂未登记边缘网关"}</span>
                     </span>
                     <span class="pacom-badge pacom-badge--accent">自动同步</span>
                     ${F.map(c=>`<input type="hidden" name="gMemberIds" value="${a(c.id)}" />`).join("")}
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
                  <span>选择末端成员（可选 ${S.length} 台）</span>
                  ${ja("分组成员规则","端侧蓝牙 Mesh 自治组会自动将边缘网关纳入同步基础设施，此处只需勾选末端传感与执行设备；云端业务分组可自由混选本层所有设备。")}
                </span>
                ${v==="mesh_auto"&&S.some(c=>c.category==="lighting"||c.category==="sensor")?'<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-group-select-ls="1">一键勾选本层照明与传感</button>':""}
              </div>
              <div class="dep-check-list">
                ${S.length===0?'<div class="pacom-row-sub" style="padding:12px; text-align:center;">本层暂无可选末端设备，请先在「设备标记」或「设备列表」中新增设备。</div>':S.map(c=>{const W=$.has(c.id);return`
                            <label class="dep-check-item">
                              <span style="display:inline-flex; align-items:center; gap:8px; min-width:0;">
                                <input type="checkbox" name="gMemberIds" data-group-draft-member="1" value="${a(c.id)}" ${W?"checked":""} />
                                <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${a(c.name)}</span>
                              </span>
                              <span class="pacom-badge pacom-badge--neutral">${dn[c.category]}</span>
                            </label>`}).join("")}
              </div>
            </div>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!n||!o.deviceGroups?"disabled":""}>${p?"保存分组":"创建分组"}</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(e.connModal){const p=e.connModal.mode==="edit"&&e.connModal.connectionId?e.connections.find(f=>f.id===e.connModal.connectionId)??null:null,v=e.connFormDraft,h=p?.projectId??v?.projectId??"",y=t.buildings.filter(f=>f.projectId===h),$=v?.buildingId??p?.buildingId??"",F=$?e.sortedBuildingFloors($):[],w=v?.floorId??p?.floorId??"",S=v?.protocol??p?.protocol??"bacnet_ip";l.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${p?"编辑接入通道":"新增接入通道"}">
        <form class="dep-modal-card" data-save-conn="${a(p?.id??"")}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${p?"编辑接入通道":"新增子系统接入通道"}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${ce("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Gt(e.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">所属项目</span>
              ${p||e.viewScope.level!=="all-projects"?`<strong>${a(t.projects.find(f=>f.id===h)?.name??"")}</strong>`:`<select class="pacom-select" name="cProject" data-conn-project required><option value="">选择项目</option>${t.projects.map(f=>`<option value="${a(f.id)}" ${f.id===h?"selected":""}>${a(f.name)}</option>`).join("")}</select>`}
            </label>
            <label class="dep-field">
              <span class="dep-field-label">通道名称</span>
              <input class="pacom-input" name="cName" placeholder="如：E栋 8F 中央空调网关" value="${a(v?.name??p?.name??"")}" required />
            </label>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">服务楼宇</span>
                <select class="pacom-select" name="cBuilding" data-conn-bld-select="1">
                  <option value="">全项目通用</option>
                  ${y.map(f=>`<option value="${a(f.id)}" ${$===f.id?"selected":""}>${a(f.name)}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">服务楼层</span>
                <select class="pacom-select" name="cFloor" ${$?"":"disabled"}>
                  <option value="">${$?"整栋 / 不限楼层":"全项目不限楼层"}</option>
                  ${F.map(f=>`<option value="${a(f.id)}" ${w===f.id?"selected":""}>${a(f.name)}</option>`).join("")}
                </select>
              </label>
            </div>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">协议类型</span>
                <select class="pacom-select" name="cProto">
                  ${[["bacnet_ip","空调 / BACnet IP"],["modbus_tcp","电表 / Modbus TCP"],["modbus_rtu","RS485 / Modbus RTU"],["dali","照明 / DALI-2"],["mqtt","空气质量 / MQTT"],["knx","楼宇总线 / KNX"]].map(([f,c])=>`<option value="${f}" ${S===f?"selected":""}>${c}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">网关端点</span>
                <input class="pacom-input" name="cEndpoint" placeholder="如：10.7.8.20:47808" value="${a(v?.endpoint??p?.endpoint??"")}" required />
              </label>
            </div>
            <span class="pacom-row-sub">提交时将自动检测同项目局域网端点冲突并按已绑定同协议设备统计采集点位。</span>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!n||!o.manageConnections?"disabled":""}>${p?"保存通道":"校验并接入"}</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(e.showFreezeModal){const v=t.floors.find(c=>c.id===e.freezeTargetFloorId&&e.session.scope.allowedFloorIds.includes(c.id))?.id??"",h=t.floors.find(c=>c.id===v),y=v?Va(e,v):null,$=v&&!y?.deferred?ro(e,v):null,F=!y||y.deviceCount===0,w=!!y?.deferred,S=!!$,f=!!y?.readyForFormalFreeze&&!S;l.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="交付冻结与阶段留档">
        <form class="dep-modal-card" data-confirm-freeze="${a(v)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${f?"正式交付冻结":"交付冻结与阶段留档"}</span>
              ${ja("正式冻结与阶段留档区别","仅当底图、点位标记、绑定复核、在线入网、边缘同步及最新全层自检（FTT）全部通过时，才允许生成「正式冻结」基线；参数或配置变更后必须重新同步并重测；存在待补项时仅支持保存「阶段留档（草稿）」。")}
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${ce("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Gt(e.modalError)}
            <div class="dep-field"><span class="dep-field-label">目标楼层</span><strong>${a(va(t,v,!0))}</strong></div>
            ${w?`<div class="pacom-banner" style="padding:12px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">${a(h?.name??"")} 当前标为「本期不纳入」</span>
                       <span class="pacom-banner-sub">暂缓楼层不参与本期交付冻结；如需纳入验收，请先在门控矩阵点击「恢复纳入」。</span>
                     </div>
                   </div>`:F?`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">本层尚无已登记设备（0 / 0）</span>
                         <span class="pacom-banner-sub">禁止为空楼层生成阶段留档或正式冻结快照，请先在「设备标记」添加并配置设备。</span>
                       </div>
                     </div>`:S&&$?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                         <div class="pacom-banner-text">
                           <span class="pacom-banner-title">${$.status==="delivered"?`当前基线已完成签收交付（${a($.batch.versionTag)}）`:`当前基线已正式冻结待签收（${a($.batch.versionTag)}）`}</span>
                           <span class="pacom-banner-sub">${$.status==="delivered"?"当前配置与图纸点位无新增变更，无需重复冻结；可直接点击下方「查看交付」追溯签收凭证。":"当前配置与图纸点位无新增变更，无需重复冻结；可直接点击下方「去签收」完成接收方签收。"}</span>
                         </div>
                       </div>`:f?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">${a(h?.name??"")} 已满足全部正式交付冻结门槛</span>
                             <span class="pacom-banner-sub">${y.deviceCount} 台设备均已完成底图标记、硬件绑定与物理复核、在线入网、最新边缘同步及全层自检。</span>
                           </div>
                         </div>`:`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">尚未满足正式冻结门槛（不可正式冻结）</span>
                             <span class="pacom-banner-sub">阻止项：${a(y.blockers.join(" ｜ "))}。可先保存为「阶段留档」记录当前施工进度。</span>
                           </div>
                         </div>`}
            ${F||w||S?"":`<label class="dep-field">
                     <span class="dep-field-label">基线 / 留档备注</span>
                     <input class="pacom-input" name="freezeNote" placeholder="如：首期调试验收基线冻结" value="${f?"全层自检通过，正式交付冻结":"阶段性施工留档（待补齐剩余门控项后正式冻结）"}" />
                   </label>`}
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn" data-close-modals="1">取消</button>
              ${S&&$?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-snapshot="${a($.batch.id)}">${$.status==="delivered"?"查看交付":n?"去签收":"查看快照"}</button>`:`
                    ${!F&&!w&&!f&&o.stageSnapshot?`<button type="button" class="pacom-btn pacom-btn--primary" data-submit-stage-snapshot="${a(v)}" ${n?"":"disabled"}>保存阶段留档</button>`:""}
                    <button type="submit" class="pacom-btn ${f?"pacom-btn--primary":""}" ${!n||!f?'disabled title="需满足全部交付门控与最新自检后才可正式冻结"':""}>正式交付冻结</button>`}
            </div>
          </div>
        </form>
      </dialog>`)}if(e.snapshotDetailModal){const{batch:p,meta:v}=e.snapshotDetailModal,h=Ua(e,p,v),y=v.snapshotSource==="legacy_missing";l.push(`
      <div class="dep-evidence-dock" role="complementary" aria-label="交付基线快照与签收"><div class="dep-evidence-card">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${a(p.versionTag)}</span>
              <span class="pacom-badge ${h.badgeCls}">${h.badgeLabel}</span>
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${ce("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Gt(e.modalError)}
            <p class="pacom-row-sub">${a(h.actionLabel)} · ${a(h.validityLabel)}</p><p class="pacom-row-sub">签收账号 ${a(v.signedOffAccountName??"尚无授权账号回执")}</p>
            <div class="dep-snapshot-grid">
              <div class="dep-snapshot-kv"><span>所属楼层</span><strong>${a(v.floorName)}</strong></div>
              <div class="dep-snapshot-kv"><span>底图版本</span><strong>${v.planVersion>0?`v${v.planVersion}`:"无底图"}</strong></div>
              <div class="dep-snapshot-kv"><span>边缘基线</span><strong>${v.edgeSyncVersion?`v${v.edgeSyncVersion}`:"未记录"}</strong></div>
              <div class="dep-snapshot-kv"><span>核验设备</span><strong>${p.verifiedCount} / ${p.deviceCount} 台</strong></div>
            </div>
            <div class="pacom-row-sub">
              冻结人：${a(p.frozenBy)} ｜ 时间：${a(p.frozenAt.replace("T"," ").slice(0,19))}${v.fttPassedAt?` ｜ 自检凭证：${a(v.fttPassedAt.replace("T"," ").slice(0,19))}`:""}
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
                          ${v.devices.length===0?'<tr><td colspan="5" style="text-align:center; padding:16px;" class="pacom-row-sub">无设备快照明细</td></tr>':v.devices.map($=>{const F=un($.connectivity,$.bound),w=$.placed&&$.planX!==void 0&&$.planY!==void 0?`${Math.round($.planX*100)}% / ${Math.round($.planY*100)}%`:$.placed?"已标记":"未标记";return`
                                      <tr>
                                        <td>
                                          <strong>${a($.name)}</strong>
                                          <div class="pacom-row-sub">${a($.zoneLabel)}</div>
                                        </td>
                                        <td style="white-space:nowrap;"><span class="pacom-row-sub">${w}</span></td>
                                        <td>
                                          <div style="font-size:13px;">${$.bound?`${a(($.protocol??"").toUpperCase())} ${a($.address??"")}`:"未绑定"}</div>
                                          <div class="pacom-row-sub">${a($.gatewayName??"—")}${$.portOrChannel?` ｜ ${a($.portOrChannel)}`:""}</div>
                                        </td>
                                        <td><span class="pacom-row-sub">${a($.paramsSummary??"未记录参数")}</span><div>${$.diagnostic?`${$.diagnostic.mode==="demo"?"演示回读":"现场回读"} · ${a($.diagnostic.recordedAt)} · ${a($.diagnostic.requestId)}`:"无逐设备回执记录"}</div></td>
                                        <td style="white-space:nowrap;">
                                          <span class="pacom-badge ${$.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${$.physicalInstalled?"已复核":"待复核"}</span>
                                          <span class="pacom-badge ${F.cls}" style="margin-left:4px;">${F.label}</span>
                                        </td>
                                      </tr>`}).join("")}
                        </tbody>
                      </table>
                    </div>
                  </div>`}
            ${p.status==="delivered"?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">已完成正式签收交付（签收人：${a(v.signedOffBy??"未记录")}）</span>
                       <span class="pacom-banner-sub">${v.signedOffAt?`签收时间：${a(v.signedOffAt.replace("T"," ").slice(0,19))} ｜ `:""}${a(v.signOffNote??"验收通过，正式移交运维")}</span>
                     </div>
                   </div>`:h.superseded?`<div class="pacom-banner" style="padding:12px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">该冻结基线已过期，禁止签收旧版本</span>
                         <span class="pacom-banner-sub">现场设备配置、图纸、功能区、回路灯点或设备坐标已发生后续变更；请完成最新版本的核验与正式冻结后再执行签收。本历史快照仍可供查阅与导出。</span>
                       </div>
                     </div>`:h.missingEvidence?y?`<div class="pacom-row-sub">当前记录核验进度 ${p.verifiedCount}/${p.deviceCount} 且缺少冻结时刻完整逐设备证据，禁止直接签收或退回；请补齐现场核验与全层自检后重新冻结新版。</div>`:`<div class="pacom-banner" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">缺少原始逐设备证据或核验不完整，禁止直接签收</span>
                             <span class="pacom-banner-sub">当前记录核验进度 ${p.verifiedCount}/${p.deviceCount}，仅支持只读查阅与导出；请完成现场复核与全层自检后重新冻结新版。</span>
                           </div>
                         </div>`:h.canSignOff&&o.signOffDelivery?`<div style="display:flex; flex-direction:column; gap:10px;">
                           <form data-sign-off-delivery="${a(p.id)}" style="display:flex; flex-direction:column; gap:10px; padding:12px 14px; border-radius:12px; background:var(--pacom-surface-primary); box-shadow:inset 0 0 0 var(--hw) var(--pacom-border-subtle);">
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
                           ${e.snapshotRejectOpen&&o.rejectDelivery&&n?`<form data-confirm-reject-delivery="${a(p.id)}" style="display:flex; flex-direction:column; gap:10px; padding:12px 14px; border-radius:12px; background:var(--pacom-status-critical-soft); box-shadow:inset 0 0 0 var(--hw) rgba(217, 45, 32, 0.25);">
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
                         </div>`:h.isRejected?`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                             <div class="pacom-banner-text">
                               <span class="pacom-banner-title">已退回整改${v.rejectedBy?`（退回人：${a(v.rejectedBy)}）`:""}</span>
                               <span class="pacom-banner-sub">${v.rejectedAt?`时间：${a(v.rejectedAt.replace("T"," ").slice(0,19))} ｜ `:""}原因：${a(v.rejectReason??p.note??"需现场整改后重新冻结")}</span>
                             </div>
                           </div>`:'<span class="pacom-row-sub">阶段留档仅用于施工过程记录，需满足全部门控并正式冻结后才可签收交付。</span>'}
          </div>
          <div class="dep-modal-foot">
            <button type="button" class="pacom-btn" data-export-snapshot="${a(p.id)}">导出单批快照 CSV</button>
            <button type="button" class="pacom-btn" data-close-modals="1">关闭</button>
          </div>
        </div>
      </div>`)}if(e.planSwapReviewFloorId){const p=t.floors.find(F=>F.id===e.planSwapReviewFloorId),v=e.planChangeAlerts[e.planSwapReviewFloorId],y=(e.planSwapReviewFloorId===e.activeFloorId?e.floorDevices:e.buildingDevicesByFloor.get(e.planSwapReviewFloorId)??[]).filter(F=>!!F.planPoint),$=e.lightMarkers.filter(F=>F.floorId===e.planSwapReviewFloorId);if(p&&v){const F=Ea(p),w=n&&e.session.scope.allowedFloorIds.includes(p.id)&&!e.session.scope.allowedZoneIds?.length,S=F?"先回到该层配置，复核管理边界后再确认点位。":w?"":"确认全层点位需要该楼层的完整部署权限。",f=[...y.map(c=>({name:c.name,point:c.planPoint})),...$.map(c=>({name:c.label,point:c}))];l.push(`
        <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="换图影响核对清单">
          <div class="dep-modal-card">
            <div class="dep-modal-head">
              <h3 class="dep-modal-title">换图影响核对（${a(p.name)} ｜ v${v.previousVersion} → v${v.currentVersion}）</h3>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${ce("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              <div class="pacom-banner" style="padding:10px 12px;">
                <div class="pacom-banner-text">
                  <span class="pacom-banner-title">已保留全部硬件绑定与物理安装复核，需核对图纸落点是否偏移</span>
                  <span class="pacom-banner-sub">如有位移可直接在画布上拖拽设备点位微调；确认无误后仍须重新执行全层自检（FTT）方可冻结新版本。</span>
                </div>
              </div>
              <div class="pacom-row-sub">受影响已标记设备 ${y.length} 台 ｜ 关联回路灯点 ${$.length} 个</div>
              <div class="dep-check-list" style="max-height:200px;">
                ${f.length?f.map(({name:c,point:W})=>`<div class="dep-check-item">
                  <span>${a(c)}</span>
                  <span class="pacom-row-sub">${Math.round(W.x*100)}%, ${Math.round(W.y*100)}%</span>
                </div>`).join(""):'<div class="pacom-row-sub">本层尚无已标记的设备或灯点。</div>'}
              </div>
              ${S?`<p class="pacom-row-sub">${a(S)}</p>`:""}
            </div>
            <div class="dep-modal-foot">
              <button type="button" class="pacom-btn" data-close-modals="1">返回画布拖拽微调</button>
              <button type="button" class="pacom-btn pacom-btn--primary" data-clear-plan-alert="${a(p.id)}" ${S?"disabled":""}>确认点位核对无误</button>
            </div>
          </div>
        </dialog>`)}}if(e.confirmDialog){const p=e.confirmDialog;l.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${a(p.title)}">
        <div class="dep-modal-card dep-modal-card--sm">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${a(p.title)}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${ce("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            <p style="margin:0; font-size:14px; line-height:22px; color:var(--pacom-text-body);">${a(p.body)}</p>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn" data-close-modals="1">取消</button>
              <button type="button" class="pacom-btn ${p.danger?"pacom-btn--danger":"pacom-btn--primary"}" data-confirm-dialog-ok="1">${a(p.confirmLabel)}</button>
            </div>
          </div>
        </div>
      </dialog>`)}return e.lightboxPlan&&l.push(`
      <dialog class="dep-lightbox-scrim" data-lightbox-scrim="1" role="dialog" aria-modal="true" aria-label="${a(e.lightboxPlan.title)}">
        <div class="dep-lightbox-card">
          <div class="dep-lightbox-head">
            <strong style="font-size:16px; font-weight:500;">${a(e.lightboxPlan.title)}</strong>
            <button type="button" class="pacom-drawer-close" data-close-lightbox="1" aria-label="关闭预览">${ce("x",16)}</button>
          </div>
          <div class="dep-lightbox-body">
            <img src="${a(e.lightboxPlan.imageUrl)}" alt="${a(e.lightboxPlan.title)}" />
          </div>
        </div>
      </dialog>`),l.join("")}function wl(){let e=null,t=null;function n(){e&&(e.hasAttribute("data-dep-info")&&e.setAttribute("aria-expanded","false"),e.removeAttribute("aria-describedby"),e=null),t&&(t.remove(),t=null)}function o(p,v){const h=p.getBoundingClientRect(),y=v.getBoundingClientRect(),$=16,F=8;let w=h.left+h.width/2-y.width/2;w=Math.max($,Math.min(window.innerWidth-y.width-$,w));let S=h.bottom+F;S+y.height+$>window.innerHeight&&(S=h.top-y.height-F),S=Math.max($,Math.min(window.innerHeight-y.height-$,S)),p.hasAttribute("data-dep-hint")&&window.matchMedia("(min-width: 961px)").matches&&h.right+F+y.width<=window.innerWidth-$&&(w=h.right+F,S=Math.max($,Math.min(window.innerHeight-y.height-$,h.top+(h.height-y.height)/2))),v.style.left=`${Math.round(w)}px`,v.style.top=`${Math.round(S)}px`}function l(p){const v=p.hasAttribute("data-dep-hint"),h=(p.dataset.depHint??p.dataset.depInfo)?.trim();if(!h)return;if(e===p){v||n();return}n(),e=p,v||p.setAttribute("aria-expanded","true");const y=document.createElement("div");y.className="pacom-info-popover",v&&(y.dataset.passive=""),y.setAttribute("role","tooltip"),y.textContent=h,y.id="dep-active-info",p.setAttribute("aria-describedby",y.id),(p.closest("dialog:modal")??document.body).appendChild(y),t=y,o(p,y)}const d=p=>{const v=p.target;t&&(t.contains(v)||e?.contains(v))||n()},r=p=>{p.key==="Escape"&&t&&(p.preventDefault(),p.stopImmediatePropagation(),e?.hasAttribute("data-dep-info")&&e.focus({preventScroll:!0}),n())},m=()=>{e&&t&&(document.body.contains(e)?o(e,t):n())};return document.addEventListener("click",d),document.addEventListener("keydown",r),window.addEventListener("resize",m),window.addEventListener("scroll",m,!0),{bind(p){e&&!document.body.contains(e)&&n(),p.querySelectorAll("[data-dep-hint]").forEach(v=>{v.addEventListener("pointerenter",h=>{h.pointerType!=="touch"&&l(v)}),v.addEventListener("focus",()=>{v.matches(":focus-visible")&&l(v)}),v.addEventListener("pointerleave",()=>{e===v&&!v.matches(":focus-visible")&&n()}),v.addEventListener("blur",()=>{e===v&&n()})}),p.querySelectorAll("[data-dep-info]").forEach(v=>{v.addEventListener("click",h=>{h.preventDefault(),h.stopPropagation(),l(v)})})},close:n,destroy(){n(),document.removeEventListener("click",d),document.removeEventListener("keydown",r),window.removeEventListener("resize",m),window.removeEventListener("scroll",m,!0)}}}function no(e){return e.map(t=>`${t.x*1e3},${t.y*1e3}`).join(" ")}function co(e,t,n={}){const o=e.managementBoundary,l=[],d=[];o?.mode==="partial"&&l.push(`<polygon class="plan-management-line${Ea(e)?" needs-review":""}" points="${no(o.vertices)}"><title>${a(o.areaName)}</title></polygon>`);for(const r of t){if(r.floorId!==e.id||!r.outline||r.id===n.omitId)continue;const m=n.selectedId===r.id,p=Ha(r,e),v=n.action==="filter-zone"&&m?"all":r.id,h=n.action?` data-${n.action}="${a(v)}"`:"",y=n.detail?.(r),$=a(r.name+(p?" · 待复核":"")+(y?` · ${y}`:""));if(l.push(`<polygon class="plan-zone-shape${m?" is-selected":""}${p?" needs-review":""}" data-zone-shape="${a(r.id)}" points="${no(r.outline.vertices)}"${h}><title>${$}</title></polygon>`),n.labels===!1)continue;const F=Es(r.outline.vertices);if(!F)continue;const w=`left:${F.x*100}%;top:${F.y*100}%`;d.push(h?`<button type="button" class="plan-zone-label" style="${w}"${h} aria-pressed="${m}">${$}</button>`:`<span class="plan-zone-label" style="${w}">${$}</span>`)}return`<svg class="plan-area-layer" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">${l.join("")}</svg>${d.join("")}`}function Na(e,t,n){return e?t?"":`disabled title="${a(n)}"`:'disabled title="当前角色为只读权限"'}function ls(e,t,n){const o=a(e);return`<button type="button" class="pacom-square-icon-btn" popovertarget="${o}" data-object-actions="${o}" aria-label="${a(t)}的更多操作">${ce("more-horizontal",16)}</button>
    <div popover="auto" id="${o}" class="dep-action-popover" role="group" aria-label="${a(t)}的操作">${n}</div>`}function is(e,t=!1){if(!e.drawerOpen||e.activeNav!=="device_marking"&&e.activeNav!=="device_list")return"";const n=e.floorDevices.find(f=>f.id===e.selectedId)??null;if(!n)return"";const{canEdit:o,caps:l}=e,d=e.meshRoles[n.id]??{proxy:!1,relay:!1,meshUuid:es(e.activeFloorId)},r=e.lightMarkers.filter(f=>f.deviceId===n.id),m=e.deviceParams.get(n.id)??{offDelayMin:15,restoreMin:30,luxOn:280,luxOff:450,coolMinC:22,heatMaxC:26,unoccupiedDelayMin:20,minCycleMin:5,heartbeatSec:30,offlineHoldMin:120,cacheFlushSec:60,pollSec:15,ctRatio:1,demandWindowMin:15},p=un(n.connectivity,!!n.hardwareBinding),v=Na(o,l.lightMarkers,"待后端回路灯点接口对接"),h=Na(o,l.meshRoles,"待后端蓝牙 Mesh 接口对接"),y=Na(o,l.deviceParams,"待后端自治参数下发接口对接"),$=Na(o,l.manageDevice,"待后端设备管理接口对接"),F=e.tree.zones.filter(f=>f.floorId===e.activeFloorId),w=e.floorDevices.filter(f=>f.category==="gateway"),S=e.bindingDraft&&e.bindingDraft.deviceId===n.id?e.bindingDraft:{deviceId:n.id,gatewayId:n.hardwareBinding?.gatewayId??(n.category==="gateway"?n.id:w[0]?.id??""),protocol:n.hardwareBinding?.protocol??to[0],networkAddress:n.hardwareBinding?.networkAddress??"",portOrChannel:n.hardwareBinding?.portOrChannel??"",modbusUnitId:String(n.hardwareBinding?.modbusUnitId??""),physicalInstalled:n.physicalInstalled};return`
    <aside class="dep-docked-drawer ${t?"dep-docked-drawer--sticky":""}" aria-label="设备配置抽屉">
      <div class="pacom-drawer-head">
        <div style="min-width:0; flex:1;">
          <div class="dep-drawer-title-row">
            <h3 class="pacom-drawer-title">${a(n.name)}</h3>
            <span class="pacom-badge ${p.cls}">${p.label}</span>
          </div>
          <div class="pacom-row-sub" style="margin-top:3px;">
            ${a(e.getZoneLabel(n.logicalZoneId))} ｜ ${a(dn[n.category])} ｜ v${n.version}
          </div>
        </div>
        <div style="display:inline-flex; align-items:center; gap:4px; flex-shrink:0;">
          <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-toggle-edit-dev-meta="1" ${$}>${e.editingDeviceMeta?"收起":"编辑"}</button>
          <button type="button" class="pacom-drawer-close" data-close-sel="1" aria-label="收起抽屉">${ce("x",16)}</button>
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
                ${F.map(f=>`<option value="${a(f.id)}" ${n.logicalZoneId===f.id?"selected":""}>${a(f.name)}</option>`).join("")}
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
                  <span class="dep-drawer-section-title">回路可视化灯点（${r.length}）</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-add-light-marker="${a(n.id)}" ${v}>+ 添加灯点</button>
                </div>
                ${r.length===0?'<span class="pacom-row-sub">可切至画布「回路灯点」直接点图落点，或点右上角添加</span>':r.map(f=>`
                          <div class="pacom-receipt-item" style="padding:8px 10px;">
                            <span style="font-size:14px;"><strong>${a(f.channel)}</strong> ｜ ${a(f.label)}</span>
                            <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-del-light-marker="${a(f.id)}" ${v}>删除</button>
                          </div>`).join("")}
              </div>`:""}

          ${ba(n)?`
              <div class="dep-drawer-section">
                <div class="dep-drawer-section-head">
                  <span class="dep-drawer-section-title">
                    <span>蓝牙 Mesh 节点角色</span>
                    ${ja("蓝牙 Mesh 角色说明","Proxy 代理建议每层启用 2–3 个供现场移动端接入；Relay 中继建议控制在总节点 10% 以内，面板默认关闭以避免广播风暴。")}
                  </span>
                  <code style="font-size:12px; color:var(--pacom-text-secondary);">${a(d.meshUuid)}</code>
                </div>
                <div class="dep-drawer-switch-row">
                  <span>Proxy 代理</span>
                  <button type="button" class="pacom-switch" role="switch" aria-checked="${d.proxy}" aria-label="切换 Proxy 代理" data-toggle-mesh-role="proxy" data-mesh-dev="${a(n.id)}" ${h}><span class="pacom-switch-thumb"></span></button>
                </div>
                <div class="dep-drawer-switch-row">
                  <span>Relay 中继</span>
                  <button type="button" class="pacom-switch" role="switch" aria-checked="${d.relay}" aria-label="切换 Relay 中继" data-toggle-mesh-role="relay" data-mesh-dev="${a(n.id)}" ${h}><span class="pacom-switch-thumb"></span></button>
                </div>
              </div>`:""}

          <form data-role="binding-form" class="dep-drawer-section">
            <span class="dep-drawer-section-title">硬件绑定与物理安装复核</span>
            ${n.category!=="gateway"?`
                <label class="dep-field">
                  <span class="dep-field-label">所属上游网关</span>
                  <select class="pacom-select" name="gatewayId" data-binding-field="gatewayId" ${o?"":"disabled"}>
                    ${w.length===0?'<option value="">本层暂未登记网关（请先添加边缘网关）</option>':`<option value="">请选择上游网关</option>${w.map(f=>`<option value="${a(f.id)}" ${S.gatewayId===f.id?"selected":""}>${a(f.name)}${f.connectivity==="offline"?"（离线）":""}</option>`).join("")}`}
                  </select>
                </label>`:`<input type="hidden" name="gatewayId" value="${a(n.id)}" />`}
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">通信协议</span>
                <select class="pacom-select" name="protocol" data-binding-field="protocol" ${o?"":"disabled"}>
                  ${to.map(f=>`<option value="${f}" ${S.protocol===f?"selected":""}>${f.toUpperCase()}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">网络地址 / 主题</span>
                <input class="pacom-input" name="networkAddress" data-binding-field="networkAddress" placeholder="地址或主题" value="${a(S.networkAddress)}" ${o?"":"disabled"} />
              </label>
            </div>
            <label class="dep-field">
              <span class="dep-field-label">端口 / 回路</span>
              <input class="pacom-input" name="portOrChannel" data-binding-field="portOrChannel" placeholder="端口或回路" value="${a(S.portOrChannel)}" ${o?"":"disabled"} />
            </label>
            <label class="dep-field" data-modbus-unit ${S.protocol.startsWith("modbus_")?"":"hidden"}><span class="dep-field-label">Modbus 单元地址</span><input class="pacom-input" type="number" min="0" max="255" step="1" name="modbusUnitId" data-binding-field="modbusUnitId" placeholder="未登记" value="${a(S.modbusUnitId)}" ${o?"":"disabled"}></label>
            <div class="dep-drawer-switch-row">
              <span>现场物理安装已复核</span>
              <button type="button" class="pacom-switch" role="switch" aria-checked="${S.physicalInstalled}" aria-label="切换现场物理安装复核状态" data-toggle-phys="1" ${o?"":"disabled"}><span class="pacom-switch-thumb"></span></button>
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
                  <label class="dep-field"><span class="dep-field-label">制冷下限 (°C)</span><input class="pacom-input" name="coolMinC" type="number" step="0.5" min="16" max="30" value="${m.coolMinC??22}" ${y} /></label>
                  <label class="dep-field"><span class="dep-field-label">制热上限 (°C)</span><input class="pacom-input" name="heatMaxC" type="number" step="0.5" min="16" max="32" value="${m.heatMaxC??26}" ${y} /></label>
                  <label class="dep-field"><span class="dep-field-label">无人节能延时 (分)</span><input class="pacom-input" name="unoccupiedDelayMin" type="number" min="1" max="240" value="${m.unoccupiedDelayMin??20}" ${y} /></label>
                  <label class="dep-field"><span class="dep-field-label">防频繁启停 (分)</span><input class="pacom-input" name="minCycleMin" type="number" min="1" max="30" value="${m.minCycleMin??5}" ${y} /></label>
                </div>`:n.category==="gateway"?`
                  <div>
                    <div class="dep-drawer-section-title">网关离线自治与心跳策略</div>
                    <div class="pacom-row-sub">断网时维持本地联动与边缘缓存上报，保存后需重同步并复检</div>
                  </div>
                  <div class="dep-param-grid">
                    <label class="dep-field"><span class="dep-field-label">心跳周期 (秒)</span><input class="pacom-input" name="heartbeatSec" type="number" min="5" max="300" value="${m.heartbeatSec??30}" ${y} /></label>
                    <label class="dep-field"><span class="dep-field-label">断网自治保持 (分)</span><input class="pacom-input" name="offlineHoldMin" type="number" min="5" max="1440" value="${m.offlineHoldMin??120}" ${y} /></label>
                    <label class="dep-field" style="grid-column:span 2;"><span class="dep-field-label">边缘缓存刷新间隔 (秒)</span><input class="pacom-input" name="cacheFlushSec" type="number" min="10" max="600" value="${m.cacheFlushSec??60}" ${y} /></label>
                  </div>`:n.category==="meter"?`
                    <div>
                      <div class="dep-drawer-section-title">智能电表计量采集参数</div>
                      <div class="pacom-row-sub">配置轮询周期、互感器变比倍率与需量统计滑窗</div>
                    </div>
                    <div class="dep-param-grid">
                      <label class="dep-field"><span class="dep-field-label">采集轮询周期 (秒)</span><input class="pacom-input" name="pollSec" type="number" min="5" max="300" value="${m.pollSec??15}" ${y} /></label>
                      <label class="dep-field"><span class="dep-field-label">CT 变比倍率</span><input class="pacom-input" name="ctRatio" type="number" min="1" max="1000" value="${m.ctRatio??1}" ${y} /></label>
                      <label class="dep-field" style="grid-column:span 2;"><span class="dep-field-label">需量滑窗周期 (分)</span><input class="pacom-input" name="demandWindowMin" type="number" min="5" max="60" value="${m.demandWindowMin??15}" ${y} /></label>
                    </div>`:`
                    <div>
                      <div class="dep-drawer-section-title">人感与光感自治参数</div>
                      <div class="pacom-row-sub">保存后需在「设备网络」重新同步边缘并复执行自检</div>
                    </div>
                    <div class="dep-param-grid">
                      <label class="dep-field"><span class="dep-field-label">自动关灯延时 (分)</span><input class="pacom-input" name="offDelayMin" type="number" min="1" max="180" value="${m.offDelayMin}" ${y} /></label>
                      <label class="dep-field"><span class="dep-field-label">恢复自动延时 (分)</span><input class="pacom-input" name="restoreMin" type="number" min="1" max="180" value="${m.restoreMin}" ${y} /></label>
                      <label class="dep-field"><span class="dep-field-label">开灯光感门限 (lx)</span><input class="pacom-input" name="luxOn" type="number" min="10" max="2000" value="${m.luxOn}" ${y} /></label>
                      <label class="dep-field"><span class="dep-field-label">关灯光感门限 (lx)</span><input class="pacom-input" name="luxOff" type="number" min="10" max="2000" value="${m.luxOff}" ${y} /></label>
                    </div>`}
            <button class="pacom-btn pacom-btn--primary" type="submit" ${y}>保存设备参数</button>
          </form>`}
      </div>
    </aside>
  `}function xl(e){const{tree:t,canEdit:n,caps:o}=e;if(t.projects.length===0)return`
      <div class="dep-work-row--canvas">
        <main class="pacom-spatial-stage" style="flex:1; min-width:0; display:flex; align-items:center; justify-content:center; padding:24px;">
          <div style="max-width:480px; width:100%;">${Fa(n,o.spatial,"map-pin")}</div>
        </main>
      </div>`;const l=e.activeBuildingId?e.sortedBuildingFloors(e.activeBuildingId):[],d=l.find(c=>c.id===e.activeFloorId)??l[0],r=e.floorDevices,m=t.zones.filter(c=>c.floorId===e.activeFloorId),p=e.drawerOpen?r.find(c=>c.id===e.selectedId)??null:null,v=e.canvasSearch.trim().toLowerCase(),h=r.filter(c=>!(e.deviceFilter==="unverified"&&c.physicalInstalled||e.deviceFilter==="unplaced"&&c.planPoint||v&&!`${c.name} ${e.getZoneLabel(c.logicalZoneId)}`.toLowerCase().includes(v))),y=r.filter(c=>!c.planPoint).length,$=e.planChangeAlerts[e.activeFloorId]??null,F=r.find(c=>c.category==="lighting")??null,w=e.canvasBrush==="light_marker"&&p?.category==="lighting"&&n&&o.lightMarkers,S=!!d?.plan,f=Na(n,o.spatial,"待后端空间建档接口对接");return`
    <div class="dep-work-row--canvas">
      <main class="pacom-spatial-stage" style="flex:1; min-width:0;">
        ${S?`
            <div class="pacom-hud-search-wrap dep-marking-search" data-open="${e.hudPoolOpen}">
              <button type="button" class="pacom-btn dep-open-compact-search" data-compact-search aria-label="搜索设备与打开设备池">${ce("search",16)}</button>
              <div class="pacom-hud-bar" style="padding:0 6px 0 12px;">
                ${ce("search",16)}
                <input class="pacom-hud-input" name="canvasSearch" data-dep-canvas-search placeholder="搜索本层设备或功能区…" value="${a(e.canvasSearch)}" aria-label="搜索本层设备" />
                <button type="button" class="pacom-hud-pill" style="${e.hudPoolOpen?"background:var(--pacom-selected-layer); color:var(--pacom-text-primary);":""}" data-toggle-hud-pool="1">设备池 ${r.length}${y>0?` ｜ 未标记 ${y}`:""}</button>
              </div>

              ${e.hudPoolOpen?`
                  <div class="pacom-hud-sheet">
                    <div class="pacom-hud-sheet-head">
                      <strong style="font-size:14px; font-weight:500;">${a(d?.name??"当前楼层")} 设备池（${h.length}）</strong>
                      <button type="button" class="pacom-drawer-close" data-close-hud-pool="1" aria-label="收起">${ce("x",16)}</button>
                    </div>
                    <div class="pacom-pane-toolbar" style="padding:8px 10px;">
                      <div class="pacom-tabs" role="tablist" aria-label="设备池筛选">
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.deviceFilter==="all"}" data-dev-filter="all">全部 ${r.length}</button>
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.deviceFilter==="unverified"}" data-dev-filter="unverified">待复核 ${r.filter(c=>!c.physicalInstalled).length}</button>
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.deviceFilter==="unplaced"}" data-dev-filter="unplaced">未标记 ${r.filter(c=>!c.planPoint).length}</button>
                      </div>
                    </div>
                    <div class="pacom-list" style="padding:6px;">
                      ${h.length===0?'<div class="pacom-row-sub" style="padding:20px; text-align:center;">本层暂无匹配设备</div>':h.map(c=>`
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
                 <button type="button" class="pacom-drawer-close" style="width:22px; height:22px;" data-dismiss-canvas-notice="1" aria-label="关闭提示">${ce("x",12)}</button>
               </div>`:""}

        ${e.placingMode&&p?`<div class="dep-canvas-mode-pill" role="status">
                 <span>正在定位「${a(p.name)}」，请点击平面图落点</span>
                 <button type="button" class="dep-canvas-mode-cancel" data-toggle-place="1">取消</button>
               </div>`:w?`<div class="dep-canvas-mode-pill" role="status">
                   <span>回路灯点模式：点击平面图为「${a(p.name)}」布置灯点</span>
                   <button type="button" class="dep-canvas-mode-cancel" data-brush="device">退出</button>
                 </div>`:e.canvasBrush==="light_marker"?`<div class="dep-canvas-mode-pill" role="status">
                     <span>回路灯点模式：请先选择一台照明回路设备</span>
                     ${F?`<button type="button" class="dep-canvas-mode-cancel" data-pick-dev="${a(F.id)}">选中 ${a(Lo(F))}</button>`:""}
                   </div>`:$?`<div class="dep-canvas-mode-pill" role="status">
                       <span>底图已更新至 v${$.currentVersion}，请核对本层 ${r.filter(c=>c.planPoint).length} 个点位</span>
                       <button type="button" class="dep-canvas-mode-cancel" data-open-plan-swap-review="${a(e.activeFloorId)}">核对受影响点位</button>
                     </div>`:e.canvasBrush==="zone"&&d?.plan&&!m.some(c=>c.outline)?`<div class="dep-canvas-empty-hint" role="status"><span>本层尚无已绘制的功能区。</span>
                         <button type="button" class="pacom-btn" data-jump-floor-config="${a(d.id)}">前往楼层配置</button></div>`:d?.plan&&r.length===0?`<div class="dep-canvas-empty-hint" role="status">
                         <span>本层底图已就绪，点击右上角「+ 新增设备」即可开始标记</span>
                       </div>`:""}

        <div class="pacom-canvas-stage" data-role="dep-stage" style="cursor:${e.placingMode||w?"crosshair":"grab"};">
          ${d?.plan?`
              <div class="pacom-canvas-viewport" data-role="dep-viewport" style="transform: translate(${e.panX}px, ${e.panY}px) scale(${e.zoom});">
                <div class="pacom-plan-wrap" data-role="deploy-plan">
                  <img class="pacom-plan-img" src="${a(d.plan.imageUrl)}" alt="${a(d.name)} 平面底图" />
                  ${co(d,m,{labels:e.canvasBrush==="zone"})}
                  ${r.filter(c=>c.planPoint).map(c=>{const W=n&&e.canvasBrush==="device"&&!e.placingMode,Q=c.connectivity==="offline"?"pacom-dot--critical":c.connectivity==="unknown"||!c.hardwareBinding?"pacom-dot--offline":c.physicalInstalled?"pacom-dot--online":"pacom-dot--warning";return`
                        <button type="button" class="pacom-pin ${c.id===e.selectedId&&e.drawerOpen?"is-selected":""} ${c.connectivity==="offline"?"pacom-pin--offline":""} ${W?"is-draggable":""}"
                          style="left:${(c.planPoint.x*100).toFixed(2)}%; top:${(c.planPoint.y*100).toFixed(2)}%;"
                          data-pick-dev="${a(c.id)}" ${W?`data-drag-pin="${a(c.id)}"`:""}
                          title="${a(c.name)}${c.physicalInstalled?" ｜ 已复核":" ｜ 待复核"}${W?"（可直接拖拽调整坐标）":""}">
                          <span class="pacom-dot ${Q}"></span>
                          <span>${a(Lo(c))}</span>
                        </button>`}).join("")}
                  ${e.canvasBrush==="light_marker"?e.lightMarkers.filter(c=>r.some(W=>W.id===c.deviceId)).map(c=>`
                            <span class="dep-light-dot" style="left:${(c.x*100).toFixed(1)}%; top:${(c.y*100).toFixed(1)}%;" title="${a(c.label)}（${a(c.channel)}）">
                              ${ce("sparkles",12)}<span>${a(c.label.slice(0,6))}</span>
                            </span>`).join(""):""}
                </div>
              </div>`:`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                  <div class="dep-empty-card" data-single-floor-drop="${a(e.activeFloorId)}" style="max-width:440px; width:100%;">
                    <div class="dep-empty-icon">${ce("upload",20)}</div>
                    <strong class="dep-empty-title">${a(d?.name??"当前楼层")} 暂未上传 2D 平面底图</strong>
                    <span class="pacom-row-sub">${n&&o.spatial?"可直接将平面底图拖拽至此，或点击下方按钮原地上传，上传后立即在此标记设备。":"当前角色为只读权限，请联系项目管理员先为本层上传平面底图。"}</span>
                    ${n&&o.spatial?`<div style="display:flex; gap:8px; flex-wrap:wrap; justify-content:center;">
                             <label class="pacom-btn pacom-btn--primary" style="cursor:pointer;">
                               <span>上传 ${a(d?.name??"本层")} 平面底图</span>
                               <input type="file" name="markingNoPlanUpload_${a(e.activeFloorId)}" accept="image/*" data-upload-floor="${a(e.activeFloorId)}" style="display:none;" ${f} />
                             </label>
                             <button type="button" class="pacom-btn" data-jump-floor-config="${a(e.activeFloorId)}">前往项目配置</button>
                           </div>`:""}
                  </div>
                </div>`}
        </div>

        ${Xo(l,e.activeFloorId,"scrubber-floor")}

        ${S?`
            <div class="pacom-canvas-dock" role="toolbar" aria-label="标记图层与缩放">
              <button type="button" class="pacom-dock-btn" aria-pressed="${e.canvasBrush==="device"}" data-brush="device">设备标记</button>
              <button type="button" class="pacom-dock-btn" aria-pressed="${e.canvasBrush==="light_marker"}" data-brush="light_marker">回路灯点</button>
              <button type="button" class="pacom-dock-btn" aria-pressed="${e.canvasBrush==="zone"}" data-brush="zone">功能区</button>
              <span class="pacom-dock-sep" aria-hidden="true"></span>
              <button type="button" class="pacom-dock-icon" data-dep-zoom="out" aria-label="缩小">${ce("minus",16)}</button>
              <button type="button" class="pacom-dock-btn" style="padding:0 8px; font-variant-numeric:tabular-nums;" data-dep-zoom="reset" data-role="dep-zoom-label">${Math.round(e.zoom*100)}%</button>
              <button type="button" class="pacom-dock-icon" data-dep-zoom="in" aria-label="放大">${ce("plus",16)}</button>
            </div>`:""}
      </main>
      ${is(e,!1)}
    </div>
  `}function Sl(e){if(e.tree.projects.length===0)return Fa(e.canEdit,e.caps.spatial,"list");const t=e.viewScope.level!=="floor",n=e.floorDevices,o=Go(e),l=n.filter(S=>S.connectivity==="online").length,d=n.filter(S=>S.connectivity==="offline").length,r=n.filter(Zo).length,m=!!(e.listSearch.trim()||e.listStatusFilter!=="all"||e.listCategoryFilter!=="all"),p=e.floorDeviceLoadState??{},v=t?Object.entries(p).filter(([,S])=>S.state!=="loaded"):e.activeFloorId&&p[e.activeFloorId]&&p[e.activeFloorId].state!=="loaded"?[[e.activeFloorId,p[e.activeFloorId]]]:[],h=v.length>0,y=S=>h?"":`（${S}）`,$=t?Object.values(p).filter(S=>S.state==="loaded").length:h?0:1,F=h&&v.every(([,S])=>S.state==="forbidden"),w=h?$===0?F?"当前范围无权查看设备列表（403）":"当前范围设备列表读取失败，暂无法统计数量":`筛选结果 ${o.length} 台 · 已读取 ${n.length} 台（已读 ${$} 层，另有 ${v.length} 个楼层读取失败或无权查看）`:`筛选结果 ${o.length} 台 · 当前范围 ${n.length} 台（${l} 在线、${d} 离线${r?`、${r} 待入网`:""}）`;return`
    <div class="dep-work-row--list ${e.drawerOpen?"is-drawer-open":""}">
      <div class="dep-work-main">
        ${_n("设备展示","inventory-view",[["list","清单"],["topology","拓扑"]],e.inventoryView)}
        <div class="pacom-log-toolbar">
          <div class="pacom-log-filters">
            <input class="pacom-input" name="deviceListSearch" style="width:220px;" data-list-search placeholder="搜索设备名称或功能区…" value="${a(e.listSearch)}" aria-label="搜索设备列表" />
            <select class="pacom-select" name="deviceListFilter" data-list-filter aria-label="按设备状态筛选">
              <option value="all" ${e.listStatusFilter==="all"?"selected":""}>全部状态${y(n.length)}</option>
              <option value="online" ${e.listStatusFilter==="online"?"selected":""}>仅看在线${y(l)}</option>
              <option value="offline" ${e.listStatusFilter==="offline"?"selected":""}>仅看离线${y(d)}</option>
              ${r>0||e.listStatusFilter==="waiting"?`<option value="waiting" ${e.listStatusFilter==="waiting"?"selected":""}>待入网${y(r)}</option>`:""}
              <option value="unverified" ${e.listStatusFilter==="unverified"?"selected":""}>待物理复核${y(n.filter(S=>!S.physicalInstalled).length)}</option>
            </select>
            <select class="pacom-select" name="deviceCategoryFilter" data-list-cat-filter aria-label="按设备类别筛选">
              <option value="all" ${e.listCategoryFilter==="all"?"selected":""}>全部类别</option>
              ${Object.keys(dn).map(S=>`<option value="${S}" ${e.listCategoryFilter===S?"selected":""}>${dn[S]}</option>`).join("")}
            </select>
            <button type="button" class="pacom-square-icon-btn" data-refresh-dep="1" title="刷新设备列表" aria-label="刷新设备列表">${ce("refresh-cw",16)}</button>
          </div>
          <span class="pacom-row-sub">${a(w)}</span>
        </div>

        ${e.inventoryView==="topology"?os(e,o):`<div class="pacom-table-card">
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
                ${o.length===0?n.length===0?h?`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>${F?"无权查看当前范围设备（403）":"设备列表读取失败"}</strong><span>${a(v.map(([,S])=>S.message).filter(Boolean).join("；")||"请刷新重试或联系管理员核对楼层权限。")}</span><button type="button" class="pacom-btn pacom-btn--sm" style="margin-top:6px;" data-refresh-dep="1">重新加载</button></div></td></tr>`:`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>当前范围暂无登记设备</strong><span>${t?"在设备标记中选择楼层后可登记设备。":"登记设备后可到楼层图上标记位置。"}</span>${!t&&e.canEdit&&e.caps.createDevice?'<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" style="margin-top:6px;" data-open-new-dev="1">+ 新增设备</button>':""}</div></td></tr>`:`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>暂无匹配筛选条件的设备</strong><span>可调整搜索关键词或清空状态与类别筛选条件。</span>${m?'<button type="button" class="pacom-btn pacom-btn--sm" style="margin-top:6px;" data-clear-list-filter="1">清空筛选</button>':""}</div></td></tr>`:o.map(S=>`
                          <tr style="${t?"":"cursor:pointer;"} ${S.id===e.selectedId&&e.drawerOpen?"background:var(--pacom-selected-layer);":""}" ${t?"":`data-open-dev-drawer="${a(S.id)}"`}>
                            <td>
                              <div style="font-weight:450;">${a(S.name)}</div>
                              <div class="pacom-row-sub">${t?a(va(e.tree,S.floorId,e.viewScope.level==="all-projects"))+" · ":""}${a(e.getZoneLabel(S.logicalZoneId))} ｜ ${a(dn[S.category])} ｜ v${S.version}</div>
                              <div class="dep-compact-meta">
                                <span class="pacom-badge ${S.hardwareBinding?"pacom-badge--neutral":"pacom-badge--warning"}">${S.hardwareBinding?S.hardwareBinding.protocol.toUpperCase():"未绑定"}</span>
                                <span class="pacom-badge ${S.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${S.physicalInstalled?"已复核":"待复核"}</span>
                                ${S.planPoint?"":'<span class="pacom-badge pacom-badge--warning">未标记</span>'}
                              </div>
                            </td>
                            <td class="dep-col-secondary"><span class="${S.planPoint?"dep-coordinates":"pacom-badge pacom-badge--warning"}">${S.planPoint?`${Math.round(S.planPoint.x*100)}%, ${Math.round(S.planPoint.y*100)}%`:"未标记"}</span></td>
                            <td class="dep-col-secondary">${S.hardwareBinding?`<strong>${a(S.hardwareBinding.protocol.toUpperCase())} · ${a(S.hardwareBinding.networkAddress)}</strong><div class="pacom-row-sub">${a(S.hardwareBinding.portOrChannel||"通道待登记")}</div>`:"未绑定"}</td>
                            <td class="dep-col-secondary"><span class="pacom-badge ${S.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${S.physicalInstalled?"已复核":"待复核"}</span></td>
                            <td>${(()=>{const f=un(S.connectivity,!!S.hardwareBinding);return`<span class="pacom-badge ${f.cls}">${f.label}</span>`})()}</td>
                            <td class="dep-device-actions">
                              <div class="dep-object-actions">
                                ${t?`<button type="button" class="pacom-btn pacom-btn--sm" data-open-scoped-device="${a(S.id)}">查看设备</button>`:`<button type="button" class="pacom-btn pacom-btn--sm" data-view-binding="${a(S.id)}">查看绑定</button>
                                ${ls("dep-device-"+S.id,S.name,`
                                ${S.hardwareBinding&&!S.physicalInstalled&&e.canEdit?`<button type="button" class="pacom-btn pacom-btn--sm" data-quick-verify-dev="${a(S.id)}">一键复核</button>`:""}
                                <button type="button" class="pacom-btn pacom-btn--sm" data-ping-dev="${a(S.id)}" ${e.canEdit?"":'disabled title="需部署编辑权限"'}>定位闪灯</button>
                                <button type="button" class="pacom-btn pacom-btn--sm" data-open-dev-params="${a(S.id)}">配置</button>
                                <button type="button" class="pacom-btn pacom-btn--sm" data-ftt-dev="${a(S.id)}" ${e.canEdit?"":'disabled title="当前角色为只读权限"'}>单机自检</button>`)}`}
                              </div>
                            </td>
                          </tr>`).join("")}
              </tbody>
            </table>
          </div>

        </div>`}
      </div>
      ${is(e,!0)}
    </div>
  `}function Il(e){if(e.tree.projects.length===0)return Fa(e.canEdit,e.caps.spatial,"folder-kanban");const t=Na(e.canEdit,e.caps.deviceGroups,"待后端设备分组接口对接"),n=new Map(e.floorDevices.map(h=>[h.id,h])),o=e.groupSearch.trim().toLowerCase(),l=e.groups.filter(h=>[h.name,...h.deviceIds.map(y=>n.get(y)?.name??"")].some(y=>y.toLowerCase().includes(o))),d=l.filter(h=>h.track==="mesh_auto"),r=l.filter(h=>h.track==="cloud_biz"),m=l.find(h=>h.id===e.selectedGroupId)??l[0],p=h=>{const y=h.map($=>n.get($)?.name??$).slice(0,3);return y.length===0?"暂未编排成员设备":`${y.join("、")}${h.length>3?` 等 ${h.length} 台`:""}`},v=h=>{const y=h.deviceIds.map(F=>n.get(F)),$=h.track==="mesh_auto"&&h.groupType.includes("灯")&&!y.some(F=>F?.category==="lighting");return`
    <div class="pacom-setting-row dep-group-row" data-selected="${h.id===m?.id}">
      <div class="pacom-setting-meta" style="gap:4px;">
        <span class="pacom-setting-title" style="flex-wrap:wrap; row-gap:4px;">
          <button type="button" class="dep-text-button" data-select-group="${a(h.id)}" aria-expanded="${h.id===m?.id}">${a(h.name)}</button>
          <span class="pacom-badge pacom-badge--neutral" style="white-space:nowrap;">${a(h.groupType)}</span>
          ${$?'<span class="pacom-badge pacom-badge--warning" style="white-space:nowrap;">缺照明执行端</span>':""}
        </span>
        <span class="dep-group-desc">${h.deviceIds.length} 台成员 · ${y.filter(F=>!F||F.connectivity!=="online").length} 台待检查 ｜ ${a(p(h.deviceIds))}</span>
      </div>
      <div class="pacom-setting-control">
        <button type="button" class="pacom-btn pacom-btn--sm" data-test-group="${a(h.id)}" ${e.canEdit?"":'disabled title="需部署编辑权限"'}>组控测试</button>
        ${ls("dep-group-"+h.id,h.name,`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-group="${a(h.id)}" ${t}>编辑</button>
        <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-group="${a(h.id)}" ${t}>删除</button>`)}
      </div>
    </div>`};return`
    <input type="search" class="pacom-input" aria-label="搜索分组或成员" placeholder="搜索组名或成员" data-group-search value="${a(e.groupSearch)}">
    <div class="dep-group-columns">
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title" style="display:inline-flex; align-items:center; gap:6px;">
            <span>端侧蓝牙 Mesh 自治组（${d.length}）</span>
            ${ja("端侧蓝牙 Mesh 自治组说明","用于照明与人感/光感本地自治联动，断网仍可端侧执行；系统会自动纳入本层蓝牙适配器或边缘网关以防状态漏报。")}
          </h2>
        </div>
        <div class="pacom-settings-card">
          ${d.length===0?`<div class="pacom-setting-row"><span class="pacom-row-sub">${o?"没有匹配的端侧自治分组":"本层暂无端侧自治分组"}</span></div>`:d.map(v).join("")}
        </div>
      </section>

      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title" style="display:inline-flex; align-items:center; gap:6px;">
            <span>云端业务分组（${r.length}）</span>
            ${ja("云端业务分组说明","适用于空调、标牌或行政部门批控场景，无需依赖蓝牙 Mesh 配网，可供空间总览与智能策略复用。")}
          </h2>
        </div>
        <div class="pacom-settings-card">
          ${r.length===0?`<div class="pacom-setting-row"><span class="pacom-row-sub">${o?"没有匹配的云端业务分组":"本层暂无云端业务分组"}</span></div>`:r.map(v).join("")}
        </div>
      </section>
    </div>
    ${m?`<section class="dep-section-card"><h3>${a(m.name)} · 成员</h3>${m.deviceIds.map(h=>{const y=n.get(h);return y?`<div class="pacom-setting-row"><span>${a(y.name)} <small>${a(un(y.connectivity,!!y.hardwareBinding).label)}</small></span><button class="pacom-btn" data-topo-jump="${a(h)}">定位设备</button></div>`:"<p>成员资料不可用</p>"}).join("")||"<p>尚未添加成员</p>"}</section>`:""}
  `}function kl(e){if(e.tree.projects.length===0)return Fa(e.canEdit,e.caps.spatial,"waypoints");const t=e.floorDevices,n=t.filter(l=>l.category==="gateway"),o=t.filter(l=>l.connectivity==="online");return`<div class="dep-summary-strip"><span>网关 <b>${n.length}</b></span><span>关联末端 <b>${t.filter(l=>l.category!=="gateway"&&l.hardwareBinding).length}</b></span><span>无线末端 <b>${t.filter(l=>l.category!=="gateway"&&l.hardwareBinding&&ba(l)).length}</b> · 有线末端 <b>${t.filter(l=>l.category!=="gateway"&&l.hardwareBinding&&!ba(l)).length}</b></span><span>在线 <b>${o.length} / ${t.length}</b></span><span>基线 ${e.edgeSync.version>0?`v${e.edgeSync.version}`:"待建立"} · ${e.edgeSync.dirty||!e.edgeSync.lastSyncedAt?"待同步":"已同步"}<small>最近同步 ${a(e.edgeSync.lastSyncedAt||"暂无记录")}</small></span></div>
    ${_n("设备网络关系","topo-mode",[["mesh","硬件绑定"],["business","业务联动"]],e.topoMode)}
    ${e.meshFindings.length?`<div class="dep-section-card">${e.meshFindings.map(l=>`<p>${a(l.title)} ${l.deviceId?`<button class="pacom-btn" data-topo-jump="${a(l.deviceId)}">定位</button>`:""}</p>`).join("")}<button class="pacom-btn" data-clear-mesh-findings>清除结果</button></div>`:""}
    ${e.topoMode==="mesh"?os(e):`<div class="dep-binding-graph">${e.groups.map(l=>`<div class="dep-graph-branch"><strong class="dep-graph-root">${a(l.name)}<small>${a(l.groupType)}</small></strong><ul class="dep-graph-targets">${l.deviceIds.map(d=>{const r=t.find(m=>m.id===d);return r?`<li><button class="dep-graph-node" data-topo-jump="${a(d)}">${a(r.name)}</button></li>`:"<li>成员资料不可用</li>"}).join("")}</ul></div>`).join("")||"<p>尚未登记业务分组</p>"}</div>`}`}function Ia(e,t,n){return e?t?"":`disabled title="${a(n)}"`:'disabled title="当前角色为只读权限"'}function jl(e,t,n){const{tree:o,canEdit:l,caps:d}=e;if(o.projects.length===0)return Fa(l,d.spatial,"layers");const r=o.projects.find(p=>p.id===e.activeProjectId)??o.projects[0],m=o.buildings.filter(p=>p.projectId===r.id);if(e.projectDrill==="building"||e.projectDrill==="floor"){const p=m.find(v=>v.id===e.activeBuildingId)??m[0]??null;if(!p)return Do(e,r,m);if(e.projectDrill==="floor"){const v=e.sortedBuildingFloors(p.id),h=v.find(y=>y.id===e.activeFloorId)??v[0]??null;if(h)return Ll(e,r,p,v,h,t,n)}return El(e,r,m,p)}return Do(e,r,m)}function rs(e,t){return e.managedFloorMode==="selected"?t.length?`指定楼层 · ${t.length>6?`${t.length} 个已建楼层`:t.map(n=>n.name).join("、")}`:"指定楼层 · 尚未添加":e.managedFloorMode?`整栋 · 地上 ${e.aboveFloors} 层${e.belowFloors>0?` · 地下 ${e.belowFloors} 层`:""}${e.hasRoof?" · 含 RF":""}`:`已建 ${t.length} 个楼层 · 管理范围待确认`}function cs(e,t,n){return`<nav class="dep-project-location" aria-label="当前位置">
    <button type="button" class="dep-project-location-link" data-proj-drill="overview">${a(e)}</button>
    <span class="dep-project-location-sep" aria-hidden="true">›</span>
    ${n?`<button type="button" class="dep-project-location-link" data-proj-drill="building">${a(t)}</button><span class="dep-project-location-sep" aria-hidden="true">›</span><span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${a(n)}</span>`:`<span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${a(t)}</span>`}
  </nav>`}function Do(e,t,n){const{canEdit:o,caps:l}=e,d=Ia(o,l.spatial,"待后端空间建档接口对接"),r=Ia(o,l.createBuilding,"暂不支持创建楼宇与楼层"),m=n.flatMap($=>e.sortedBuildingFloors($.id)),p=sl(t),v=ol(t),h=m.filter($=>!!$.plan).length,y=[t.city,t.address].filter(Boolean).join(" · ")||"地址待补充";return`
    <section class="dep-project-config dep-project-config--overview" aria-label="项目空间结构">
      <div class="dep-project-strip">
        <div class="dep-project-strip-main">
          <div class="dep-project-cover" aria-hidden="true">${t.imageUrl?`<img src="${a(t.imageUrl)}" alt="" />`:ce("building-2",20)}</div>
          <div class="dep-project-root-copy">
            <strong class="dep-project-root-name">${a(t.name)}</strong>
            <span class="pacom-row-sub">${a(y)}</span>
            <span class="pacom-row-sub">${n.length} 栋楼宇 · ${m.length} 个已建楼层${m.length?` · 底图 ${h}/${m.length}`:""}</span>
          </div>
        </div>
        <button type="button" class="pacom-btn" data-open-edit-proj="1" ${d}>编辑项目</button>
      </div>
      ${n.length===0?`<div class="dep-empty-card">
            <div class="dep-empty-icon">${ce("building-2",20)}</div>
            <strong class="dep-empty-title">尚未添加楼宇</strong>
            <span class="pacom-row-sub">添加楼宇时，可选择管理整栋或指定楼层。</span>
            ${p?`<a class="pacom-btn" href="${a(p)}" target="_blank" rel="noopener noreferrer">项目地图 ${ce("map-pin",14)}</a>`:v?`<span class="pacom-row-sub" data-project-coords="${a(v)}">${ce("map-pin",14)} 坐标：${a(v)}</span>`:""}
            <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-bld="1" ${r}>添加楼宇</button>
          </div>`:`<section class="dep-project-topology"><header><h2 class="pacom-section-title">空间拓扑</h2><div class="dep-tree-zoom"><output aria-label="当前缩放" data-tree-zoom-label>100%</output>${Jo()}</div></header><div class="dep-tree-frame"><div data-spatial-tree class="dep-spatial-children-scroll" tabindex="0" aria-label="${a(t.name)}的楼宇">
            <div class="dep-tree-scene"><svg class="dep-tree-edges" aria-hidden="true"></svg><div class="dep-tree-root" aria-current="true">${ce("building-2",16)} ${a(t.name)}</div><ul class="dep-spatial-children">
              ${n.map($=>{const F=e.sortedBuildingFloors($.id),w=F.filter(f=>!!f.plan).length,S=$.managedFloorMode==="whole"?Tn($,F):[];return`<li class="dep-spatial-branch">
                  <article class="dep-building-card dep-project-building-card">
                    <button type="button" class="dep-project-building-open" data-drill-building="${a($.id)}" aria-label="进入 ${a($.name)} 楼层配置">
                      <span class="dep-building-stage">
                        ${$.imageUrl?`<img src="${a($.imageUrl)}" alt="" />`:`<span class="dep-project-building-no-image">${ce("building-2",20)}<span>未上传楼宇图片</span></span>`}
                      </span>
                      <span class="dep-building-body">
                        <span class="dep-building-name"><span>${a($.name)}</span></span>
                        <span class="pacom-row-sub dep-project-managed-description">${a(rs($,F))}</span>
                        <span class="pacom-row-sub">${F.length?`底图 ${w}/${F.length}${w===F.length?" · 已齐全":` · 待上传 ${F.length-w} 层`}`:"尚未添加楼层"}</span>
                      </span>
                      <span class="dep-building-arrow" aria-hidden="true">查看楼层 ${ce("chevron-right",14)}</span>
                    </button>
                    <div class="dep-project-building-actions">
                      ${S.length?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-fill-missing-floors="${a($.id)}" ${d}>补齐 ${S.length} 个规划楼层</button>`:"<span></span>"}
                      <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-building="${a($.id)}" ${d}>编辑</button>
                    </div>
                  </article>
                </li>`}).join("")}
            </ul></div>
          </div></div><footer>${p?`<a class="pacom-btn" href="${a(p)}" target="_blank" rel="noopener noreferrer">查看项目地图 ${ce("map-pin",14)}</a>`:v?`<span class="pacom-row-sub" data-project-coords="${a(v)}">${ce("map-pin",14)} 坐标：${a(v)}</span>`:'<span class="pacom-row-sub">待补充项目位置</span>'}</footer></section>`}
    </section>
  `}function El(e,t,n,o){const{canEdit:l,caps:d}=e,r=Ia(l,d.spatial,"待后端空间建档接口对接"),m=e.sortedBuildingFloors(o.id),p=m.filter(c=>!c.plan),v=p.length,h=v===1?p[0]:null,y=m.filter(c=>e.tree.zones.filter(W=>W.floorId===c.id).length===0).length,$=o.managedFloorMode==="whole"?Tn(o,m):[],F=m.filter(c=>!c.areaSqm),w=F.filter(c=>c.kind==="above"?!0:c.kind==="below"?e.batchAreaIncludeBelow:c.kind==="roof"?e.batchAreaIncludeRoof:!1),S=e.floorListSearch.trim().toLowerCase(),f=m.filter(c=>{if(e.floorListFilter==="missing_plan"&&c.plan||e.floorListFilter==="missing_zone"&&e.tree.zones.filter(W=>W.floorId===c.id).length>0)return!1;if(S){const W=e.tree.zones.filter(Q=>Q.floorId===c.id).map(Q=>Q.name).join(" ");if(!`${c.name} ${W}`.toLowerCase().includes(S))return!1}return!0});return`
    <div class="dep-project-config dep-project-config--building">
    <div class="dep-drill-bar">
      <div class="dep-project-heading-copy">
        ${cs(t.name,o.name)}
        <div class="dep-project-heading-meta">
        ${n.length>1?`<select class="pacom-select" name="drillBuildingSelect" data-switch-drill-building aria-label="切换当前楼宇">
                 ${n.map(c=>`<option value="${a(c.id)}" ${c.id===o.id?"selected":""}>${a(c.name)}</option>`).join("")}
               </select>`:""}
        <span class="pacom-row-sub dep-project-managed-description">${a(rs(o,m))}</span>
        </div>
      </div>
      <div class="pacom-unified-head-actions">
        <div class="dep-row-menu-wrap dep-l2-more-wrap">
          <button type="button" class="pacom-square-icon-btn" data-toggle-l2-more="1" aria-haspopup="menu" aria-expanded="${e.l2MoreOpen}" aria-label="更多楼宇操作" title="更多楼宇操作">
            ${ce("more-horizontal",16)}
          </button>
          ${e.l2MoreOpen?`<div class="dep-row-menu" role="menu" style="min-width:148px;">
                   <button type="button" class="dep-row-menu-item" role="menuitem" data-edit-building="${a(o.id)}" ${r}>楼宇参数</button>
                   ${F.length>0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-batch-fill-area="${a(o.id)}" ${r}>批量填面积</button>`:""}
                   ${m.length>0&&$.length>0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-fill-missing-floors="${a(o.id)}" ${r}>补齐缺失 ${$.length} 层</button>`:""}
                   ${m.length>0&&v===0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-open-batch-modal="1" ${r}>批量替换底图</button>`:""}
                 </div>`:""}
        </div>
        ${m.length?`<button type="button" class="pacom-btn" data-open-new-floor="1" ${r}>新增楼层</button>`:""}
        ${h?`<label class="pacom-btn pacom-btn--primary dep-project-upload" style="opacity:${!l||!d.spatial?"0.45":"1"};">
                 <span>上传 ${a(h.name)} 底图</span>
                 <input type="file" class="dep-project-file-input" name="singleMissingPlan_${a(h.id)}" accept="image/*" data-upload-floor="${a(h.id)}" ${r} />
               </label>`:v>1?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-batch-modal="1" ${r}>批量上传底图</button>`:""}
      </div>
    </div>

    ${m.length===0?`
        <div class="dep-empty-card">
          <div class="dep-empty-icon">${ce("layers",20)}</div>
          <strong class="dep-empty-title">${a(o.name)} 暂无楼层</strong>
          <span class="pacom-row-sub">先添加需要管理的楼层，再上传对应的平面底图。</span>
          <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-floor="1" ${r}>新增楼层</button>
        </div>`:`
        <div class="pacom-log-toolbar">
          <div class="pacom-log-filters">
            <div class="pacom-tabs" role="tablist" aria-label="楼层筛选">
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorListFilter==="all"}" data-floor-list-filter="all">全部 ${m.length}</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorListFilter==="missing_plan"}" data-floor-list-filter="missing_plan">缺底图 ${v}</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorListFilter==="missing_zone"}" data-floor-list-filter="missing_zone">缺功能区 ${y}</button>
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
                     <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${w.length===0||!l||!d.spatial?"disabled":""}>应用至 ${w.length} 个空缺层</button>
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
                ${f.length===0?'<tr><td colspan="6"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>当前筛选无匹配楼层</strong><span>可切换回「全部」查看已建楼层。</span></div></td></tr>':f.map(c=>{const W=e.tree.zones.filter(Q=>Q.floorId===c.id);return`
                            <tr style="cursor:pointer;" data-drill-floor="${a(c.id)}">
                              <td>
                                <div style="display:inline-flex; align-items:center; gap:8px;">
                                  <span class="pacom-dot ${c.plan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                  <strong>${a(c.name)}</strong>
                                </div>
                              </td>
                              <td><span class="pacom-row-sub">${c.areaSqm?`${c.areaSqm} m²`:"—"}</span></td>
                              <td><div class="dep-project-boundary-summary">${c.managementBoundary?.mode==="partial"?`<span>部分区域</span><span class="pacom-row-sub">${a(c.managementBoundary.areaName)}</span>${Ea(c)?'<span class="pacom-badge pacom-badge--warning">边界待复核</span>':""}`:"<span>整层</span>"}</div></td>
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
                                ${W.length>0?`<span>${W.length} 区</span> <span class="pacom-row-sub" style="margin-left:4px;">${a(W.slice(0,2).map(Q=>Q.name.replace(new RegExp(`^${c.name}\\s*`,"i"),"")).join("、"))}${W.length>2?"…":""}</span>`:'<span class="pacom-row-sub">未划分</span>'}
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
            <span>显示 ${f.length} / ${m.length} 层 ｜ 已传底图 ${m.length-v} 层</span>
          </div>
        </div>`}
    </div>
  `}function Ll(e,t,n,o,l,d,r){const{canEdit:m,caps:p}=e,v=Ia(m,p.spatial,"待后端空间建档接口对接"),h=Ia(m,p.floorDocs,"待后端工程资料接口对接"),y=e.tree.zones.filter(f=>f.floorId===l.id),$=e.floorDocs.filter(f=>f.floorId===l.id),F=e.floorDevices.filter(f=>f.floorId===l.id),w=o.filter(f=>f.id!==l.id),S=m&&p.spatial;return`
    <div class="dep-project-config dep-project-config--floor">
    <div class="dep-drill-bar">
      <div class="dep-project-heading-copy">
        ${cs(t.name,n.name,l.name)}
        <div class="dep-project-heading-meta">
          <span class="pacom-row-sub">${l.plan?`底图 v${l.plan.planVersion}`:"待上传底图"} · ${y.length} 个功能区</span>
        </div>
      </div>
      ${l.plan?`<div class="pacom-unified-head-actions">
        <button type="button" class="pacom-btn" data-jump-floor-marking="${a(l.id)}">前往设备标记 →</button>
      </div>`:""}
    </div>

    <div class="dep-floor-workbench">
      <div class="dep-fit-area">${Xo(o,l.id,"drill-floor-btn")}${l.plan?Jo():""}</div>
      <button type="button" data-floor-inspector class="pacom-btn dep-inspector-switch" aria-expanded="true">收起详情</button>
      ${l.plan?d(l):""}
    <div class="dep-plan-preview-box" ${S?`data-single-floor-drop="${a(l.id)}"`:""}>
      ${l.plan?`<div class="dep-plan-toolbar">
        <button type="button" class="dep-plan-tool-btn" data-open-lightbox="1" data-lb-title="${a(n.name)} ${a(l.name)} 平面底图" data-lb-src="${a(l.plan.imageUrl)}">查看大图</button>
        <label class="dep-plan-tool-btn dep-project-upload" style="opacity:${S?"1":"0.45"};">
          <span>替换底图</span>
          <input type="file" class="dep-project-file-input" name="floorPlanDrop_${a(l.id)}" accept="image/*" data-upload-floor="${a(l.id)}" ${v} />
        </label>
        ${l.managementBoundary?.mode==="partial"||y.some(f=>f.outline)?"":`<button type="button" class="dep-plan-tool-btn" style="color:var(--pacom-status-critical);" data-clear-floor-plan="${a(l.id)}" ${v}>移除底图</button>`}
      </div>`:""}
      ${l.plan?r(l):`<div class="dep-plan-empty-drop">
               <div class="dep-empty-icon">${ce("upload",20)}</div>
               <strong style="font-size:14px; font-weight:450; color:var(--pacom-text-primary);">${a(l.name)} 尚未上传平面底图</strong>
               <span class="pacom-row-sub">${S?"拖拽图片到此处，或选择文件。支持 WebP / PNG / JPG。":m?"底图上传功能暂不可用。":"可由具有编辑权限的成员上传底图。"}</span>
               ${S?`<label class="pacom-btn pacom-btn--primary dep-project-upload">
                 <span>选择平面图文件</span>
                 <input type="file" class="dep-project-file-input" name="floorPlanEmpty_${a(l.id)}" accept="image/*" data-upload-floor="${a(l.id)}" ${v} />
               </label>`:""}
             </div>`}
    </div>

    ${l.plan?"":d(l)}
    </div>

    <section class="pacom-section">
      <div class="pacom-section-head">
        <h2 class="pacom-section-title">楼层属性与空间划分</h2>
        <span class="pacom-row-sub">已关联 ${F.length} 台设备 ｜ ${y.length} 个功能区</span>
      </div>
      <div class="pacom-settings-card">
        <div class="pacom-setting-row pacom-setting-row--end">
          <form data-save-floor="${a(l.id)}" style="display:flex; align-items:flex-end; gap:12px; flex-wrap:wrap; flex:1;">
            <label class="dep-field" style="width:120px;">
              <span class="dep-field-label">楼层名称</span>
              <input class="pacom-input" name="fName" value="${a(l.name)}" required ${v} />
            </label>
            <label class="dep-field" style="width:150px;">
              <span class="dep-field-label">建筑面积 (m²)</span>
              <input class="pacom-input" name="fArea" type="number" step="0.1" value="${a(l.areaSqm??"")}" placeholder="选填" ${v} />
            </label>
            <button type="submit" class="pacom-btn" ${v}>保存属性</button>
          </form>
          <button type="button" class="pacom-btn pacom-btn--danger" data-delete-floor="${a(l.id)}" ${!m||!p.spatial||F.length>0?`disabled title="${F.length>0?`已关联 ${F.length} 台设备，请先解绑后再删除`:m?"待后端空间建档接口对接":"当前角色为只读权限"}"`:""}>删除楼层</button>
        </div>

        <div class="pacom-setting-row" style="justify-content:space-between; gap:12px;">
          <div style="display:flex; align-items:center; gap:8px;">
            <div class="pacom-tabs" role="tablist" aria-label="楼层附属配置">
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorDetailTab==="zones"}" data-floor-detail-tab="zones">功能区（${y.length}）</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorDetailTab==="docs"}" data-floor-detail-tab="docs">工程资料（${$.length}）</button>
            </div>
            ${ja("功能区与工程资料说明","功能区用于按办公区、实验区、会议室等逻辑范围归类设备与策略；跨楼层复用名称和类型，轮廓在各层图纸上分别绘制。")}
          </div>
          ${e.floorDetailTab==="zones"?y.length>0&&w.length>0?`<button type="button" class="pacom-btn" data-open-copy-zones="${a(l.id)}" ${v}>复用至其他层…</button>`:"":`<label class="pacom-btn" style="cursor:${!m||!p.floorDocs?"not-allowed":"pointer"}; opacity:${!m||!p.floorDocs?"0.45":"1"};">
                   <span>+ 关联文件</span>
                   <input type="file" name="attachDoc_${a(l.id)}" accept=".pdf,.xlsx,.xls,.csv,.doc,.docx,.dwg,.png,.jpg,.jpeg,.webp,.txt" data-attach-doc="${a(l.id)}" style="display:none;" ${h} />
                 </label>`}
        </div>

        ${e.floorDetailTab==="zones"?`
              ${y.length===0?`
                  <div class="pacom-setting-row" style="flex-direction:column; align-items:flex-start; gap:10px;">
                    <span class="pacom-row-sub">可用模板批量添加功能区名称，再在图上绘制轮廓。</span>
                    <div style="display:flex; flex-wrap:wrap; gap:8px;">
                      ${Qo.map(f=>`<button type="button" class="pacom-btn pacom-btn--sm" data-apply-zone-tpl="${a(f.key)}" data-tpl-floor="${a(l.id)}" ${v}>+ ${a(f.label)}</button>`).join("")}
                    </div>
                  </div>`:y.map(f=>e.editingZoneId===f.id?`
                            <form class="pacom-setting-row" style="gap:10px; justify-content:flex-start; align-items:flex-end;" data-save-edit-zone="${a(f.id)}" data-zone-floor="${a(l.id)}">
                              <label class="dep-field" style="width:220px;">
                                <span class="dep-field-label">功能区名称</span>
                                <input class="pacom-input" name="zName" maxlength="80" value="${a(f.name)}" required ${v} />
                              </label>
                              <label class="dep-field" style="width:140px;">
                                <span class="dep-field-label">空间类型</span>
                                <select class="pacom-select" name="zCat" ${v}>
                                  ${Object.keys(Ta).map(c=>`<option value="${c}" ${f.category===c?"selected":""}>${Ta[c]}</option>`).join("")}
                                </select>
                              </label>
                              <button type="submit" class="pacom-btn pacom-btn--primary" ${v}>保存</button>
                              <button type="button" class="pacom-btn" data-cancel-edit-zone="1">取消</button>
                            </form>`:`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">${a(f.name)} <span class="pacom-badge pacom-badge--neutral">${a(Ta[f.category]??f.category)}</span></span><span class="pacom-row-sub">${f.outline?Ha(f,l)?"轮廓待复核":"已绘制轮廓":"待绘制"}</span>
                              </div>
                              <div class="pacom-setting-control">
                                ${l.plan?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-zone-list-draw="${a(f.id)}" ${Ea(l)?'disabled title="请先复核管理边界"':v}>${f.outline?Ha(f,l)?"复核轮廓":"编辑轮廓":"绘制轮廓"}</button>`:""}
                                <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-zone="${a(f.id)}" ${v}>编辑资料</button>
                                <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-zone="${a(f.id)}" ${v}>删除</button>
                              </div>
                            </div>`).join("")}
              <form class="pacom-setting-row" style="gap:10px; justify-content:flex-start; align-items:flex-end;" data-add-zone="${a(l.id)}">
                <label class="dep-field" style="width:240px;">
                  <span class="dep-field-label">新增功能区</span>
                  <input class="pacom-input" name="zoneName" maxlength="80" placeholder="如：${a(l.name)} 东侧实验区" required ${v} />
                </label>
                <label class="dep-field" style="width:140px;">
                  <span class="dep-field-label">空间类型</span>
                  <select class="pacom-select" name="zoneCat" ${v}>
                    ${Object.keys(Ta).map(f=>`<option value="${f}">${Ta[f]}</option>`).join("")}
                  </select>
                </label>
                <button type="submit" class="pacom-btn" ${v}>+ 添加功能区</button>
              </form>`:$.length===0?'<div class="pacom-setting-row"><span class="pacom-row-sub">本层暂无关联竣工图纸或设备手册，可点击右上角「+ 关联文件」挂载。</span></div>':$.map(f=>`
                    <div class="pacom-setting-row">
                      <div class="pacom-setting-meta">
                        <span class="pacom-setting-title">${a(f.name)}</span>
                        <span class="pacom-row-sub">${a(f.boundScope)} · ${f.planVersion?`关联底图 v${f.planVersion}`:"未记录底图版本"} ｜ ${a(f.size)} ｜ ${a(f.updatedAt)}</span>
                      </div>
                      <div class="pacom-setting-control">
                        <select class="pacom-select" name="docCat_${a(f.id)}" data-doc-category="${a(f.id)}" aria-label="资料分类" style="width:108px;" ${Ia(m,p.manageDocs,"待后端资料分类接口对接")}>
                          ${cl.map(c=>`<option value="${c}" ${f.category===c?"selected":""}>${c}</option>`).join("")}
                        </select>
                        <button type="button" class="pacom-btn pacom-btn--sm" data-preview-doc="${a(f.id)}">${f.fileUrl?"打开":"查阅"}</button>
                        <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-doc="${a(f.id)}" ${Ia(m,p.manageDocs,"待后端工程资料删除接口对接")}>删除</button>
                      </div>
                    </div>`).join("")}
      </div>
    </section>
    </div>
  `}function Ln(e,t,n){const o=e.projects.find(r=>r.id===t?.projectId);if(!o)return{level:"overview",projectId:(e.projects.find(m=>m.id===n)??e.projects[0])?.id??""};const l=e.buildings.find(r=>r.id===t?.buildingId&&r.projectId===o.id);if(!l||t?.level==="overview")return{level:"overview",projectId:o.id};const d=e.floors.find(r=>r.id===t?.floorId&&r.buildingId===l.id);return!d||t?.level!=="floor"?{level:"building",projectId:o.id,buildingId:l.id}:{level:"floor",projectId:o.id,buildingId:l.id,floorId:d.id}}function sn(e,t){e.selected=t,e.insertAfter=void 0;const n=e.vertices[t];n&&(e.cursor={...n})}function Fl(e,{floor:t,zones:n}){const o=n.find(l=>l.id===e.id);return(!e.id||!!o)&&e.revision===(o?.revision??0)&&e.planVersion===t.plan?.planVersion&&e.boundaryRevision===(t.managementBoundary?.revision??0)}const Ra=e=>Math.round(Math.max(0,Math.min(1,e))*1e4)/1e4,Ml={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},Fn=e=>`left:${e.x*100}%;top:${e.y*100}%`;function Al(){const e=new Map,t=new Map;function n(d,r){if(!d.plan)return;const m=structuredClone(r?.outline?.vertices??[]);e.set(d.id,{id:r?.id,name:r?.name??"",category:r?.category??"office",revision:r?.revision??0,planVersion:d.plan.planVersion,boundaryRevision:d.managementBoundary?.revision??0,vertices:m,history:[],selected:-1,cursor:m.at(-1)??{x:.5,y:.5},saving:!1,error:""}),r&&t.set(d.id,r.id)}function o(d){const{floor:r,zones:m,devices:p,canWrite:v}=d;if(!r.plan)return"";const h=e.get(r.id),y=h&&v(h.id)?h:void 0,$=m.find(W=>W.id===t.get(r.id)),F=Ea(r),w=!!(y&&(y.conflict||!Fl(y,d))),S=!!y&&!w,f=m.filter(W=>W.outline).length,c=y?.saving?" disabled":"";return`<section class="dep-zone-studio" data-zone-workspace="${a(r.id)}" aria-label="楼层功能区图纸">
      <div class="dep-zone-tools">
        ${y?`<strong>${y.id?"编辑功能区":"绘制功能区"}</strong>`:`${m.length>6?'<input class="pacom-input" type="search" placeholder="搜索功能区" aria-label="搜索本层功能区" data-zone-search>':""}<label class="dep-zone-choice">功能区
          <select class="pacom-select" data-zone-choice>
            <option value="">全部功能区（${m.length}）</option>
            ${m.map(W=>`<option value="${a(W.id)}"${W.id===$?.id?" selected":""}>${a(W.name)}${W.outline?Ha(W,r)?" · 待复核":"":" · 待绘制"}</option>`).join("")}
          </select></label>
          ${$&&v($.id)?`<button type="button" class="pacom-btn" data-zone-edit${F?" disabled":""}>${$.outline?Ha($,r)?"复核轮廓":"编辑轮廓":"绘制轮廓"}</button>
            <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-remove>删除功能区</button>`:""}
          ${v()?`<button type="button" class="pacom-btn" data-zone-new${F?" disabled":""}>绘制功能区</button>`:""}`}
      </div>
      ${S?`<div class="dep-zone-tools">
        <label class="dep-boundary-field"><span>功能区名称</span><input class="pacom-input" maxlength="80" data-zone-name value="${a(y.name)}"${c}></label>
        <label class="dep-boundary-field"><span>空间类型</span><select class="pacom-select" data-zone-type${c}>${Object.entries(Ta).map(([W,Q])=>`<option value="${W}"${y.category===W?" selected":""}>${Q}</option>`).join("")}</select></label>
      </div>`:""}
      <div class="dep-zone-paper"><div class="dep-zone-image">
        <img src="${a(r.plan.imageUrl)}" alt="${a(r.name)} 平面底图" draggable="false">
        ${co(r,m,{selectedId:$?.id,omitId:S?y.id:void 0,action:y?void 0:"pick-zone",labels:!y})}
        ${p.filter(W=>W.floorId===r.id&&W.planPoint).map(W=>`<span class="dep-zone-device" data-zone-device="${a(W.id)}" style="${Fn(W.planPoint)}" title="${a(W.name)}"></span>`).join("")}
        ${S?`<div class="dep-zone-draw" data-zone-canvas tabindex="0" aria-label="功能区图纸。方向键移动光标，回车落点。">
          <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true"><polygon class="plan-zone-shape is-selected" data-zone-line /></svg>
          <div data-zone-handles aria-hidden="true"></div><span class="dep-zone-cursor" data-zone-cursor></span>
        </div>`:""}
      </div></div>
      ${w?`<p role="status">图纸、边界或功能区已更新。请重新载入后核对轮廓。</p>
        <div class="dep-zone-tools"><button type="button" class="pacom-btn" data-zone-reload>载入最新图纸</button><button type="button" class="pacom-btn" data-zone-cancel>取消</button></div>`:""}
      ${S?`<p class="pacom-row-sub">沿边线依次点选顶点。可拖动顶点，或选中顶点后在图上点选新位置。键盘用方向键移动，回车落点。</p>
        <div class="dep-zone-tools">
          <select class="pacom-select" data-zone-vertex aria-label="选择要编辑的顶点"${c}></select>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-insert${c}>在其后加点</button>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-drop-vertex${c}>删除顶点</button>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-undo${c}>撤销</button>
          <span class="pacom-row-sub" data-zone-count aria-live="polite"></span>
        </div>
        <p class="dep-boundary-error" role="status" data-zone-error></p>
        <div class="dep-zone-tools dep-zone-commit"><button type="button" class="pacom-btn" data-zone-cancel${c}>取消</button>
          <button type="button" class="pacom-btn pacom-btn--primary" data-zone-save>${y.saving?"保存中…":"保存功能区"}</button></div>`:!w&&(F||f<m.length)?`<p class="pacom-row-sub">${F?"请先在管理边界中复核新图纸，再编辑功能区。":`本层有 ${m.length-f} 个功能区待绘制。`}</p>`:""}
    </section>`}function l(d,r,m){const{floor:p,zones:v}=r,h=d.querySelector("[data-zone-workspace]");if(!h||h.dataset.zoneWorkspace!==p.id)return;const y=I=>h.querySelector(I),$=I=>{h.isConnected&&(h.outerHTML=o(r),l(d,r,m),d.querySelector(I)?.focus())},F=I=>{t.set(p.id,I),$("[data-zone-choice]")};y("[data-zone-search]")?.addEventListener("input",I=>{const V=I.currentTarget.value.trim().toLowerCase();h.querySelectorAll("[data-zone-choice] option").forEach(Z=>{Z.hidden=!!Z.value&&!Z.text.toLowerCase().includes(V)})}),y("[data-zone-choice]")?.addEventListener("change",I=>F(I.currentTarget.value)),h.querySelectorAll("[data-pick-zone]").forEach(I=>I.addEventListener("click",()=>F(I.dataset.pickZone)));const w=v.find(I=>I.id===t.get(p.id));y("[data-zone-new]")?.addEventListener("click",()=>{n(p),$("[data-zone-name]")}),y("[data-zone-edit]")?.addEventListener("click",()=>{n(p,w),$("[data-zone-name]")}),y("[data-zone-remove]")?.addEventListener("click",()=>{w&&m.remove(w)}),y("[data-zone-cancel]")?.addEventListener("click",()=>{e.delete(p.id),$("[data-zone-choice]")}),y("[data-zone-reload]")?.addEventListener("click",async()=>{e.delete(p.id),await m.reload()});const S=e.get(p.id),f=y("[data-zone-canvas]");if(!S||!f)return;const c=S,W=y("[data-zone-vertex]"),Q=y("[data-zone-save]"),te=y("[data-zone-name]"),q=y("[data-zone-type]"),J=y("[data-zone-drop-vertex]"),Se=y("[data-zone-insert]"),be=y("[data-zone-undo]"),_=y("[data-zone-handles]"),ge=y("[data-zone-line]"),ue=y("[data-zone-cursor]"),we=y("[data-zone-error]"),xe=y("[data-zone-count]");function qe(I){ge.setAttribute("points",no(I)),_.innerHTML=I.map((V,Z)=>`<i class="dep-zone-handle${Z===c.selected?" is-selected":""}" style="${Fn(V)}"></i>`).join(""),ue.style.cssText=Fn(c.cursor)}function Re(){qe(c.vertices);const I=c.insertAfter===void 0?"新增顶点":`在顶点 ${c.insertAfter+1} 后新增`;W.innerHTML=`<option value="-1">${I}</option>`+c.vertices.map((Z,ve)=>`<option value="${ve}">顶点 ${ve+1}</option>`).join(""),W.value=String(c.selected),J.disabled=c.saving||c.selected<0,Se.disabled=J.disabled||c.vertices.length>=cn,be.disabled=c.saving||!c.history.length,xe.textContent=`${c.vertices.length} 个顶点`;const V=Ls(p,v,c.vertices,c.id);we.textContent=c.error||(c.vertices.length>=3?V:""),we.hidden=!we.textContent,Q.disabled=c.saving||!c.name.trim()||!!V}function Fe(I,V){c.history.push(c.vertices),c.vertices=I,sn(c,V),c.error="",Re()}function Le(I){if(!c.saving)if(c.cursor=I,c.selected>=0){const V=c.vertices[c.selected];(V.x!==I.x||V.y!==I.y)&&Fe(c.vertices.map((Z,ve)=>ve===c.selected?I:Z),c.selected)}else if(c.vertices.length<cn){const V=[...c.vertices];V.splice(c.insertAfter===void 0?V.length:c.insertAfter+1,0,I),Fe(V,-1)}else c.error=`最多可绘制 ${cn} 个顶点。`,Re()}const de=I=>{const V=f.getBoundingClientRect();return{x:Ra((I.clientX-V.left)/V.width),y:Ra((I.clientY-V.top)/V.height)}};let E;f.addEventListener("pointerdown",I=>{if(I.button!==0||c.saving||E)return;I.preventDefault(),f.focus({preventScroll:!0});const V=de(I),Z=f.getBoundingClientRect();let ve=-1,Ae=I.pointerType==="touch"?13:8;c.vertices.forEach((_e,G)=>{const ae=Math.hypot((V.x-_e.x)*Z.width,(V.y-_e.y)*Z.height);ae<Ae&&(ve=G,Ae=ae)}),ve>=0&&sn(c,ve),E={id:I.pointerId,vertex:ve,x:I.clientX,y:I.clientY},f.setPointerCapture(I.pointerId),Re()}),f.addEventListener("pointermove",I=>{if(E?.id!==I.pointerId||E.vertex<0)return;const V=de(I);qe(c.vertices.map((Z,ve)=>ve===E.vertex?V:Z))}),f.addEventListener("pointerup",I=>{if(E?.id!==I.pointerId)return;const V=Math.hypot(I.clientX-E.x,I.clientY-E.y)>2;E.vertex<0||V?Le(de(I)):Re(),E=void 0}),f.addEventListener("pointercancel",()=>{E=void 0,Re()}),f.addEventListener("keydown",I=>{if(c.saving)return;const V=Ml[I.key];if(V){I.preventDefault();const Z=I.shiftKey?.05:.01;c.cursor={x:Ra(c.cursor.x+V[0]*Z),y:Ra(c.cursor.y+V[1]*Z)},ue.style.cssText=Fn(c.cursor)}else(I.key==="Enter"||I.key===" ")&&(I.preventDefault(),Le({...c.cursor}))}),W.addEventListener("change",()=>{sn(c,Number(W.value)),Re(),f.focus()}),te.addEventListener("input",()=>{c.name=te.value,Re()}),q.addEventListener("change",()=>{c.category=q.value}),Se.addEventListener("click",()=>{const I=c.selected,V=c.vertices[I],Z=c.vertices[(I+1)%c.vertices.length];sn(c,-1),c.insertAfter=I,c.cursor={x:Ra((V.x+Z.x)/2),y:Ra((V.y+Z.y)/2)},Re(),f.focus()}),J.addEventListener("click",()=>{Fe(c.vertices.filter((I,V)=>V!==c.selected),-1),f.focus()}),be.addEventListener("click",()=>{c.vertices=c.history.pop(),sn(c,-1),c.error="",Re(),f.focus()}),Q.addEventListener("click",async()=>{if(!(Q.disabled||c.saving)){c.saving=!0;for(const I of h.querySelectorAll("input,select,button"))I.disabled=!0;Q.textContent="保存中…";try{const I=await m.save({id:c.id,name:c.name.trim(),category:c.category,floorId:p.id,expectedRevision:c.revision,drawing:{vertices:structuredClone(c.vertices),expectedPlanVersion:c.planVersion,expectedBoundaryRevision:c.boundaryRevision}});e.get(p.id)===c&&e.delete(p.id),t.set(p.id,I.id),m.saved(I)}catch(I){c.saving=!1,c.conflict=[404,409,412].includes(Number(I?.status))||/^(404|409|412) /.test(String(I instanceof Error?I.message:I)),c.error=(I instanceof Error?I.message:String(I)).replace(/^\d{3} [A-Z_]+: /,""),h.isConnected?$(c.conflict?"[data-zone-reload]":"[data-zone-name]"):d.querySelector("[data-zone-workspace]")?.dataset.zoneWorkspace===p.id&&await m.reload()}}}),Re()}return{render:o,bind:l,open(d,r){e.has(d.id)||n(d,r)},removed(d,r){e.get(d)?.id===r&&e.delete(d),t.get(d)===r&&t.delete(d)}}}const Mn=e=>Math.round(Math.max(0,Math.min(1,e))*1e4)/1e4;function ds(e,t){const n=e.map(({x:r,y:m})=>`${r*1e3},${m*1e3}`).join(" "),o=e.length>=3?`<polygon class="dep-boundary-outline" points="${n}"/>`:`<polyline class="dep-boundary-outline" points="${n}"/>`,l=e.map(({x:r,y:m})=>`<circle class="dep-boundary-vertex" cx="${r*1e3}" cy="${m*1e3}" r="7" />`).join(""),d=t?`<circle class="dep-boundary-cursor" cx="${t.x*1e3}" cy="${t.y*1e3}" r="12" />`:"";return o+l+d}function Bn(e){return!e.saving&&(e.mode==="whole"||e.areaName.trim().length>0&&e.areaName.trim().length<=80&&Qn(e.vertices))}function Bo(e){const t=e.managementBoundary,n=t?.mode==="partial"?structuredClone(t.vertices):[];return{expectedPlanVersion:e.plan?.planVersion??0,expectedBoundaryRevision:t?.revision??0,mode:e.plan?"partial":"whole",areaName:t?.mode==="partial"?t.areaName:"",vertices:structuredClone(n),saving:!1,error:""}}function ps(e,t){return t.expectedPlanVersion===(e.plan?.planVersion??0)&&t.expectedBoundaryRevision===(e.managementBoundary?.revision??0)}function Cl(e,t){if(!ps(e,t))return`<div class="dep-boundary-editor">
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
          <svg data-boundary-canvas viewBox="0 0 1000 1000" preserveAspectRatio="none" tabindex="0" aria-label="管理边界图纸。方向键移动，回车添加顶点。">${ds(t.vertices)}</svg>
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
      <button type="button" class="pacom-btn pacom-btn--primary" data-boundary-save${Bn(t)?"":" disabled"}>${t.saving?"保存中…":"保存管理边界"}</button>
    </div>
  </div>`}function ql(){const e=new Map;function t(o,l){const d=o.managementBoundary,r=l?e.get(o.id):void 0,m=Ea(o),p=d?.mode==="partial"?`${d.areaName} · 部分区域${m?" · 待复核":""}`:"整层";return`<section class="pacom-settings-card dep-boundary-panel" data-floor-management-boundary="${a(o.id)}" data-boundary-plan-version="${o.plan?.planVersion??0}" data-boundary-revision="${d?.revision??0}" aria-label="管理边界">
      <div class="dep-boundary-heading">
        <div>
          <h3>管理边界</h3>
          <p class="pacom-row-sub">${a(p)}</p>
        </div>
        ${!r&&l&&o.plan?`<button type="button" class="pacom-btn" data-boundary-open>${m?"复核边界":"设置边界"}</button>`:""}
      </div>
      ${o.plan?"":'<p class="pacom-row-sub">上传楼层图后可设置部分区域。</p>'}
      ${m&&!r?'<p class="pacom-row-sub">图纸已更换，复核前暂停设备与灯点落图。</p>':""}
      ${r?Cl(o,r):""}
    </section>`}function n(o,l,d,r){const m=o.querySelector("[data-floor-management-boundary]");if(!m||m.dataset.floorManagementBoundary!==l.id||!d)return;function p(te){m?.isConnected&&(m.outerHTML=t(l,d),n(o,l,d,r),te&&o.querySelector(te)?.focus())}m.querySelector("[data-boundary-open]")?.addEventListener("click",()=>{e.set(l.id,Bo(l)),p("[data-boundary-mode]")}),m.querySelector("[data-boundary-reset]")?.addEventListener("click",()=>{e.set(l.id,Bo(l)),p("[data-boundary-mode]")}),m.querySelector("[data-boundary-cancel]")?.addEventListener("click",()=>{e.delete(l.id),p("[data-boundary-open]")});const v=e.get(l.id);if(!v||!ps(l,v))return;const h=v,y=m.querySelector("[data-boundary-canvas]"),$=m.querySelector("[data-boundary-save]"),F=m.querySelector("[data-boundary-undo]"),w=m.querySelector("[data-boundary-count]"),S=m.querySelector("[data-boundary-error]");let f=h.vertices.at(-1)??{x:.5,y:.5},c=!1;function W(){y&&(y.innerHTML=ds(h.vertices,c?f:void 0)),$&&($.disabled=!Bn(h)),F&&(F.disabled=!h.vertices.length||h.saving),w&&(w.textContent=`${h.vertices.length} 个顶点`),S&&(S.textContent=h.error,S.hidden=!h.error)}function Q(te){h.saving||(h.vertices.length>=cn?h.error=`边界最多可添加 ${cn} 个顶点。`:(h.vertices.push(te),h.error=h.vertices.length>=3&&!Qn(h.vertices)?"边线交叉、重合或无法围成有效区域。请撤销上一步或继续调整。":""),W())}m.querySelector("[data-boundary-mode]")?.addEventListener("change",te=>{h.mode=te.currentTarget.value==="whole"?"whole":"partial",h.error="",p("[data-boundary-mode]")}),m.querySelector("[data-boundary-name]")?.addEventListener("input",te=>{h.areaName=te.currentTarget.value,$&&($.disabled=!Bn(h))}),m.querySelector("[data-boundary-redraw]")?.addEventListener("click",()=>{h.vertices=[],h.error="",W(),y?.focus()}),F?.addEventListener("click",()=>{h.vertices.pop(),h.error=h.vertices.length>=3&&!Qn(h.vertices)?"请继续调整边界顶点。":"",W(),F.disabled&&y?.focus()}),y?.addEventListener("click",te=>{const q=y.getBoundingClientRect();!q.width||!q.height||(f={x:Mn((te.clientX-q.left)/q.width),y:Mn((te.clientY-q.top)/q.height)},Q(f))}),y?.addEventListener("focus",()=>{c=!0,W()}),y?.addEventListener("blur",()=>{c=!1,W()}),y?.addEventListener("keydown",te=>{if(h.saving)return;if(te.key==="Enter"||te.key===" "){te.preventDefault(),Q({...f});return}const J={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[te.key];if(!J)return;te.preventDefault();const Se=te.shiftKey?.05:.01;f={x:Mn(f.x+J[0]*Se),y:Mn(f.y+J[1]*Se)},W()}),$?.addEventListener("click",async()=>{if(!Bn(h))return;h.saving=!0,p();let te;try{te=await r({floorId:l.id,expectedPlanVersion:h.expectedPlanVersion,expectedBoundaryRevision:h.expectedBoundaryRevision,boundary:h.mode==="whole"?{mode:"whole"}:{mode:"partial",areaName:h.areaName.trim(),vertices:structuredClone(h.vertices)}}),e.get(l.id)===h&&e.delete(l.id)}catch(_){h.error=(_ instanceof Error?_.message:String(_)).replace(/^\d{3} [A-Z_]+: /,""),h.saving=!1}const q=o.querySelector("[data-floor-management-boundary]");if(!q||q.dataset.floorManagementBoundary!==l.id)return;const J=Number(q.dataset.boundaryPlanVersion),Se=Number(q.dataset.boundaryRevision);if(J!==h.expectedPlanVersion||Se!==h.expectedBoundaryRevision&&Se!==te?.managementBoundary?.revision)return;const be=te??l;q.outerHTML=t(be,d),n(o,be,d,r),o.querySelector(te?"[data-boundary-open]":"[data-boundary-save]")?.focus()})}return{render:t,bind:n}}function zo(e,t){const n=t?`${t}：`:"",{status:o,detail:l}=ra(e);return o==="forbidden"?{state:"forbidden",message:`${n}无权查看设备列表（403）`}:{state:"error",message:`${n}设备列表加载失败：${l}`}}function ia(e,t,n){return e?t?"":`disabled title="${a(n)}"`:'disabled title="当前角色为只读权限"'}function Ro(e){const t=new FormData(e),n=t.get("bFloorMode");return{name:String(t.get("bName")??"").trim(),area:String(t.get("bArea")??"").trim(),stdFloorArea:String(t.get("bStdFloorArea")??"").trim(),above:String(t.get("bAbove")??"").trim(),below:String(t.get("bBelow")??"").trim(),hasRoof:t.has("bRoof"),floorMode:n==="whole"||n==="selected"?n:"",selectedFloors:String(t.get("bSelectedFloors")??"").trim()}}const Dl="pacom.web.deployState.v2";function Bl(e){try{if(typeof sessionStorage<"u"){const t=sessionStorage.getItem(e);if(t)return JSON.parse(t)}}catch{}return{}}async function zl(e,t,n,o){let l=n;const d=il(t),r=wl(),m=ql(),p=Al(),v=[Dl,t.mode,t.getActiveOrganizationId?.()??"",l.userId].map(encodeURIComponent).join(":"),h=Bl(v),y=new URLSearchParams(window.location.hash.split("?")[1]??""),$=y.get("sec"),F=y.get("floor");let w=$?$==="floorplan"||$==="devices"?"device_marking":$==="inventory"?"device_list":$==="groups"?"device_groups":$==="network"||$==="network_topo"?"device_network":$==="connections"?"connections":$==="overview"||$==="acceptance"?"acceptance":"project_config":h.activeNav??"project_config",S=$==="floors"?"floor":!$&&h.projectDrill?h.projectDrill:"overview",f=La(),c=!1,W=!0,Q=w,te="",q=ta(await t.getSpatialTree(),l.scope),J=[];const Se=new Map;let be={};const _=new Map;let ge=[],ue={};const we=()=>({version:0,dirty:!0,lastSyncedAt:null});let xe=we(),qe={};const Re=new Map;let Fe=[],Le=[],de=[],E=new Set,I=[],V={},Z={},ve={},Ae={},_e=new Set;const G=new Map;let ae=0,N=!1;const R=f.level==="all-projects"?h.activeProjectId:f.projectId;let O=ma(q,h.reviewScope,R);f=ma(q,h.workScope,R),(w==="connections"||w==="acceptance")&&(f=O);const me=f.level!=="all-projects"?f.projectId:"",De=f.level==="building"||f.level==="floor"?f.buildingId:"",st=f.level==="floor"?f.floorId:"",ye=F?q.floors.find(A=>A.id===F):null,Ye=ye?q.buildings.find(A=>A.id===ye.buildingId):null,ke=!!(F&&(!Ye||!q.projects.some(A=>A.id===Ye.projectId)));ke&&(w="project_config",S="overview");let ie=(ke?void 0:Ye?.projectId)??(me&&q.projects.some(A=>A.id===me)?me:h.activeProjectId&&q.projects.some(A=>A.id===h.activeProjectId)?h.activeProjectId:q.projects[0]?.id??""),fe=(ke?void 0:Ye?.id)??(De&&q.buildings.some(A=>A.id===De&&A.projectId===ie)?De:h.activeBuildingId&&q.buildings.some(A=>A.id===h.activeBuildingId&&A.projectId===ie)?h.activeBuildingId:q.buildings.find(A=>A.projectId===ie)?.id??""),x=(ke?void 0:ye?.id)??(st&&q.floors.some(A=>A.id===st&&A.buildingId===fe)?st:h.activeFloorId&&q.floors.some(A=>A.id===h.activeFloorId&&A.buildingId===fe)&&S==="floor"&&w==="project_config"?h.activeFloorId:"");ye&&Ye&&!ke&&(f={level:"floor",projectId:Ye.projectId,buildingId:Ye.id,floorId:ye.id},(w==="connections"||w==="acceptance")&&(O=f));let C="all",ee="",se=h.projectLocation;const X=new Map;let je,Ge=!1,Ue=!1,Te=!1,j=!1,g=y.get("tab")==="docs"?"docs":"zones",z=null,H="device",oe="",Be="",ze="all",nt=!1,tt=!1,lt="binding",re=null,dt=null;const Xe=new Map;let vt=!1,wt=!1,zt=1,Ut=0,Rt=0,Nt="list",Kt="",da=null,aa="",kt="all",Yt="all",mn="mesh",Ka=[],fn="list",Vt="",na="all",rt=null,Bt=null,Ya=null,Pt=!1,T="checks",Y="all",P=null,k="",L=null,U=y.get("new")==="project"&&l.scope.canEditDeployment&&d.spatial;U&&(w="project_config",S="overview");let ne=null,he=null,Me=!1,$e=!1,Pe=null,We,Ke=!1,$t=!1,Oe=null,mt=null,Et=!1,Mt=null,oa=!1,Xa=!1,Ht=[],ha=!1,Ja=[];const Qa=h.markingOrigin;if(w==="device_marking"&&(!$||F===h.activeFloorId)&&Qa?.userId===l.userId&&Qa.orgId===t.getActiveOrganizationId?.()&&Qa.level==="floor"&&Qa.projectId===ie){const A=Ln(q,Qa,ie),D=q.floors.find(Ee=>Ee.id===A.floorId&&l.scope.allowedFloorIds.includes(Ee.id));D&&(L={nav:"project_config",label:`${D.name} 配置`,projectOrigin:A})}let en=null,sa=new Set,Ma=null,gn=!1,Lt=null,tn=null,Aa=null,vn=!1,bn="",At=null,Ca=!1,an="",hn=null,Tt=null,la=null,at="",Ct="",pa=null;function Ft(A){Ct="",pa=null,w==="device_marking"?(Be=A,at=""):(at=A,Be="")}function pt(A,D=null){at="",Be="",Ct=qt(A),pa=D}function vs(){if(w==="project_config"&&(se=Ln(q,{level:S,projectId:ie,buildingId:fe,floorId:x},ie)),!ke&&F&&window.location.hash.startsWith("#deployment?")){const A=w==="device_marking"?"floorplan":w==="project_config"&&S==="floor"?"floors":"",D=A&&x?`#deployment?sec=${A}&floor=${encodeURIComponent(x)}${A==="floors"&&g==="docs"?"&tab=docs":""}`:"#deployment";D!==window.location.hash&&history.replaceState(history.state,"",D)}try{typeof sessionStorage<"u"&&sessionStorage.setItem(v,JSON.stringify({activeNav:w,projectDrill:S,activeProjectId:ie,activeBuildingId:fe,activeFloorId:x,projectLocation:se,workScope:f,reviewScope:O,markingOrigin:w==="device_marking"&&L?.projectOrigin?{...L.projectOrigin,userId:l.userId,orgId:t.getActiveOrganizationId?.()}:void 0}))}catch{}}function _t(A){if(!A){dt=null;return}const D=Xe.get(A.id);if(D){dt={...D.draft};return}const Ee=J.filter(Ie=>Ie.category==="gateway");dt={deviceId:A.id,gatewayId:A.hardwareBinding?.gatewayId??(A.category==="gateway"?A.id:Ee[0]?.id??""),protocol:A.hardwareBinding?.protocol??to[0],networkAddress:A.hardwareBinding?.networkAddress??"",portOrChannel:A.hardwareBinding?.portOrChannel??"",modbusUnitId:String(A.hardwareBinding?.modbusUnitId??""),physicalInstalled:A.physicalInstalled}}function Xt(A){return[...q.floors.filter(D=>D.buildingId===A)].sort((D,Ee)=>En(Ee.name)-En(D.name))}function Nn(A){if(!A)return"未分配功能区";const D=q.zones.find(Ie=>Ie.id===A);if(!D)return A;const Ee=q.floors.find(Ie=>Ie.id===D.floorId);return Ee?D.name.replace(new RegExp(`^${Ee.name}\\s*`,"i"),""):D.name}function uo(){(e.querySelector("[data-open-batch-modal]")??e.querySelector("[data-toggle-l2-more], [data-project-building-more], [data-bld-more]"))?.focus()}function Ve(){if(!ha){if(At){const A=At.batch.id;queueMicrotask(()=>e.querySelector(`[data-open-snapshot="${CSS.escape(A)}"]`)?.focus({preventScroll:!0}))}oa&&(Ht=[],Ja=[],queueMicrotask(uo)),k="",U=!1,ne=null,he=null,Me=!1,$e=!1,Pe=null,We=void 0,Oe=null,mt=null,Et=!1,Mt=null,oa=!1,en=null,Ma=null,gn=!1,Lt=null,tn=null,Aa=null,vn=!1,At=null,Ca=!1,an="",hn=null,Tt=null}}function bs(){return!!(U||Me||$e||mt||Et||oa||en||Ma||gn||Lt||tn||vn||At||hn||Tt)}function nn(){if(w==="connections"||w==="acceptance"){f=O=ma(q,O,ie);return}if(w==="project_config"){const A=Ln(q,{level:S,projectId:ie,buildingId:fe,floorId:x},ie);A.level==="floor"?f={level:"floor",projectId:A.projectId,buildingId:A.buildingId,floorId:A.floorId}:A.level==="building"?f={level:"building",projectId:A.projectId,buildingId:A.buildingId}:f=ma(q,void 0,A.projectId)}else f=ma(q,f,ie)}function Jt(A){const D=q.floors.find(Je=>Je.id===A);if(!D)return;x&&x!==D.id&&(re?G.set(x,{selectedId:re,drawerOpen:tt,drawerTab:lt}):G.delete(x)),x=D.id,fe=D.buildingId;const Ee=q.buildings.find(Je=>Je.id===D.buildingId);Ee&&(ie=Ee.projectId,f={level:"floor",projectId:Ee.projectId,buildingId:Ee.id,floorId:D.id});const Ie=G.get(D.id);Ie?(re=Ie.selectedId,tt=Ie.drawerOpen,lt=Ie.drawerTab):(re=null,tt=!1),wt=!1,z=null,zt=1,Ut=0,Rt=0}function qa(){if(w!=="project_config")return;const A=S==="building"?fe:S==="overview"?ie:"",D=e.querySelector(".pacom-unified-main");A&&D&&X.set(A,D.scrollTop)}function mo(A){const D=Ln(q,A,ie);ie=D.projectId,fe=D.buildingId??"",x=D.floorId??"",S=D.level,je=D.level==="floor"?{selector:"[data-jump-floor-marking]"}:D.level==="building"?{selector:"[data-switch-drill-building], [data-project-location-current]",scrollTop:X.get(fe)}:{selector:"[data-project-config-heading]",scrollTop:X.get(ie)}}async function ft(){const A=++ae,D=x;if(!D){J=[],ge=[],ue={},xe=we(),Fe=[],Le=[];return}let Ee=null;const Ie=[],Je=(gt,s)=>{const{status:i,detail:u}=ra(s);Ie.push(i==="forbidden"?`无权查看${gt}（403）`:`${gt}加载失败：${u}`)},[bt,yt,ht,Ne,Qe,Ze,Ce,ct]=await Promise.all([t.getFloorDevices(D).catch(gt=>(Ee=gt,null)),t.listLightMarkers?t.listLightMarkers(D).catch(gt=>(Je("照明灯点",gt),[])):Promise.resolve([]),t.listMeshRoles?t.listMeshRoles(D).catch(gt=>(Je("Mesh 角色",gt),{})):Promise.resolve({}),t.getEdgeSyncState?t.getEdgeSyncState(D).catch(we):Promise.resolve(we()),t.listDeviceGroups?t.listDeviceGroups(D).catch(gt=>(Je("设备分组",gt),[])):Promise.resolve([]),t.listFloorDocs?t.listFloorDocs(D).catch(gt=>(Je("工程资料",gt),[])):Promise.resolve([]),t.getFloorFttRecord?t.getFloorFttRecord(D).catch(()=>null):Promise.resolve(null),t.getFloorCurrentSignature?t.getFloorCurrentSignature(D).catch(()=>""):Promise.resolve("")]);if(A!==ae||D!==x)return;if(Ee!==null){const gt=zo(Ee,va(q,D,!0));J=[],Se.delete(D),be[D]=gt,pt(gt.message??"设备列表加载失败")}else J=bt??[],Se.set(D,J),be[D]={state:"loaded"},Ie.length>0&&pt(Ie.join("；"));if(ge=yt,ue=ht,xe=Ne,qe[D]=Ne,Fe=Qe,Le=Ze,ct?Z[D]=ct:delete Z[D],Ce?Ae[D]=Ce:delete Ae[D],t.getDeviceParams&&J.length>0&&await Promise.all(J.map(async gt=>{const s=await t.getDeviceParams(gt.id).catch(()=>null);s&&A===ae&&Re.set(gt.id,s)})),A!==ae||D!==x)return;re&&!J.some(gt=>gt.id===re)&&(re=null,tt=!1,vt=!1,dt=null);const Ot=J.find(gt=>gt.id===re);(!dt||dt.deviceId!==Ot?.id)&&_t(Ot)}let yn=0,Un=0;async function ya(){const A=++Un,D=f.level==="all-projects"?q.projects.map(Ie=>Ie.id):[f.projectId].filter(Boolean),Ee=await Promise.allSettled(D.map(Ie=>t.listConnections(Ie)));A===Un&&(de=[],E=new Set,Ee.forEach((Ie,Je)=>{const bt=D[Je];Ie.status==="fulfilled"?de.push(...Ie.value.filter(yt=>yt.projectId===bt)):E.add(bt)}))}async function Qt(){const A=++yn,D=f,Ee=Pn(q,D),Ie=Ee.flatMap(Ce=>Xt(Ce.id)).filter(Ce=>D.level!=="floor"||Ce.id===D.floorId),Je=w==="acceptance"||D.level==="floor",bt=w==="device_groups"&&D.level!=="floor",yt=await Promise.all(Ee.map(async Ce=>{const[ct,Ot,gt]=await Promise.all([t.listPlanChangeAlerts?.(Ce.id),Je?t.listDeferredFloorIds?.(Ce.id):void 0,Je?t.listDeliverySnapshotMeta?.(Ce.id):void 0]);return{alerts:ct,deferred:Ot??[],evidence:gt}})),ht=async Ce=>{let ct=null;const[Ot,gt,s,i,u,b]=await Promise.all([t.getFloorDevices(Ce.id).catch(B=>(ct=B,null)),Je?t.getEdgeSyncState?.(Ce.id):void 0,Je?t.getFloorFttRecord?.(Ce.id):void 0,Je?t.listDeliveryBatches(Ce.id):void 0,Je?t.getFloorCurrentSignature?.(Ce.id):void 0,bt?t.listDeviceGroups?.(Ce.id):void 0]);return{id:Ce.id,devices:Ot,deviceError:ct,sync:gt,ftt:s,deliveries:i??[],signature:u,floorGroups:b}},Ne=[];for(let Ce=0;Ce<Ie.length;Ce+=4){if(A!==yn)return;Ne.push(...await Promise.all(Ie.slice(Ce,Ce+4).map(ht)))}if(A!==yn)return;_.clear(),Se.clear(),be={},qe={},Ae={},ve={},_e=new Set,V={},Z={};const Qe=new Map;for(const Ce of yt){Object.assign(ve,Ce.alerts),Object.assign(V,Ce.evidence);for(const ct of Ce.deferred)_e.add(ct)}const Ze=[];for(const Ce of Ne){if(Ce.deviceError!==null||Ce.devices===null){const ct=zo(Ce.deviceError,va(q,Ce.id,!0));be[Ce.id]=ct,Ze.push(ct.message??"设备列表加载失败")}else Se.set(Ce.id,Ce.devices),be[Ce.id]={state:"loaded"};Ce.floorGroups&&_.set(Ce.id,Ce.floorGroups.length),Ce.sync&&(qe[Ce.id]=Ce.sync),Ce.ftt&&(Ae[Ce.id]=Ce.ftt),Ce.signature&&(Z[Ce.id]=Ce.signature);for(const ct of Ce.deliveries)ct.floorId===Ce.id&&Qe.set(ct.id,ct)}Ze.length>0&&pt(Ze.join("；")),I=[...Qe.values()].sort((Ce,ct)=>ct.frozenAt.localeCompare(Ce.frozenAt))}async function xt(){Ct="",pa=null;const A=await t.getSession().catch(()=>null);if(A&&(l=A),q=ta(await t.getSpatialTree(),l.scope),q.projects.length===0)ie="",fe="",x="",S="overview";else{q.projects.some(Ie=>Ie.id===ie)||(ie=q.projects[0].id,S="overview");const D=q.buildings.filter(Ie=>Ie.projectId===ie);D.some(Ie=>Ie.id===fe)||(fe=D[0]?.id??"",S!=="overview"&&(S="overview"),x=""),(fe?Xt(fe):[]).some(Ie=>Ie.id===x)||(x="",S==="floor"&&(S=fe?"building":"overview"))}nn(),await Promise.all([ya(),Qt()]),await ft(),M()}const Vn=A=>{if(!document.body.contains(e)){document.removeEventListener("keydown",Vn),document.removeEventListener("click",$n),Sn?.(),r.destroy();return}if(A.key==="Escape"){const D=e.querySelector(".dep-action-popover:popover-open");if(D){A.preventDefault(),D.hidePopover(),e.querySelector(`[popovertarget="${CSS.escape(D.id)}"]`)?.focus();return}if(e.querySelector("dialog:modal")&&A.preventDefault(),Ke&&$e)return;la?(la=null,M()):bs()?(Ve(),M()):Pt||Bt||Ge?(Pt=!1,Bt=null,Ge=!1,M()):c?(c=!1,M(),e.querySelector(".pacom-path-trigger")?.focus()):wt?(wt=!1,M()):tt&&wo();return}hl(A,e)},$n=A=>{if(!document.body.contains(e)){document.removeEventListener("click",$n);return}const D=A.target;Pt&&!D?.closest(".dep-more-wrap")&&(Pt=!1,M()),Bt&&!D?.closest(".dep-conn-ops")&&(Bt=null,M()),Ge&&!D?.closest(".dep-l2-more-wrap")&&(Ge=!1,M()),c&&!D?.closest('[data-role="global-space-wrap"]')&&(c=!1,M())};document.addEventListener("keydown",Vn),document.addEventListener("click",$n);function wn(){const A=e.querySelector('[data-role="dep-viewport"]');A&&(A.style.transform=`translate(${Ut}px, ${Rt}px) scale(${zt})`);const D=e.querySelector('[data-role="dep-zoom-label"]');D&&(D.textContent=`${Math.round(zt*100)}%`)}let $a,Hn=!1;function xn(A){return A.kind==="connection_probe"?w==="connections"&&Pa(de,f,l.scope).some(D=>D.id===A.objectId&&D.projectId===A.projectId):A.kind==="floor_test"&&w==="acceptance"?_a(ea()).some(D=>D.id===A.floorId):ie===A.projectId&&x===A.floorId}async function Da(A,D,Ee,Ie,Je=!1){if(Hn||!l.scope.canEditDeployment||!t.runDeploymentDiagnostic)return;const bt=A==="connection_probe"?Pa(de,f,l.scope).find(Ne=>Ne.id===D):void 0;if(A==="connection_probe"&&!bt)return;const yt=bt?.projectId??q.buildings.find(Ne=>Ne.id===q.floors.find(Qe=>Qe.id===Ie)?.buildingId)?.projectId;if(!yt||!l.scope.allowedProjectIds.includes(yt)||Ie&&!l.scope.allowedFloorIds.includes(Ie))return;const ht=Je?$a?.request:{requestId:crypto.randomUUID(),kind:A,objectId:D,projectId:yt,floorId:Ie,deviceIds:Ee};if(!(!ht||!xn(ht))){Hn=!0,Je||($a=void 0),Ct="",at="",M();try{const Ne=A==="floor_test"&&Ie?Z[Ie]:void 0,Qe=Je&&t.getDeploymentDiagnostic?await t.getDeploymentDiagnostic(ht.requestId,ht):await t.runDeploymentDiagnostic(ht),Ze=Qs(ht,Qe,t.mode);if(xn(ht)){$a={request:ht,receipt:Qe};const ct=`${t.mode==="demo"?"演示回执":"设备回执"}：${Ze.confirmed} 已确认、${Ze.waiting} 待回读、${Ze.failed} 失败。`;Ze.failed?pt(ct):Ft(ct)}if(A==="floor_test"&&Ie&&Ze.total&&Ze.confirmed===Ze.total&&t.recordFloorFttPass){if(!Ne||!t.getFloorCurrentSignature||await t.getFloorCurrentSignature(Ie)!==Ne)throw new Error("楼层配置已变化，请重新发起全层自检");const Ce=await t.recordFloorFttPass(Ie,Ze.total,{requestId:ht.requestId,configSignature:Ne});(_a(ea()).some(ct=>ct.id===Ie)||x===Ie)&&(Ae[Ie]=Ce)}}catch(Ne){xn(ht)&&pt(`未取得有效设备回执。${qt(Ne)}`)}finally{Hn=!1,M()}}}function fo(A){Da("device_test",A.id,[A.id],A.floorId)}async function go(A){const D=Se.get(A)??[],Ee=Va(ea(),A);if(Ee.deferred||Ee.blockers.some(Ie=>!Ie.includes("FTT"))||!D.length||qe[A]?.dirty||D.some(Ie=>!Ie.planPoint||!Ie.physicalInstalled||!Ie.hardwareBinding||Ie.connectivity!=="online")){pt("请先完成本层标记、绑定、现场复核、入网与配置同步。"),M();return}await Da("floor_test",A,D.map(Ie=>Ie.id),A)}function hs(){const A=J.filter(ba),D=[],Ee=A.filter(Ze=>Ze.connectivity==="offline"),Ie=A.filter(Ze=>Ze.connectivity==="unknown"||!Ze.hardwareBinding&&Ze.connectivity!=="offline"),Je=A.filter(Ze=>Ze.connectivity==="online"),bt=A.filter(Ze=>!Ze.planPoint),yt=A.filter(Ze=>ue[Ze.id]?.proxy).length,ht=A.filter(Ze=>ue[Ze.id]?.relay).length,Ne=A.length?ht/A.length:0;A.length===0?D.push({level:"warn",title:"本层暂无蓝牙 Mesh 无线节点",detail:"可在「设备标记」中新增网关、传感器或照明面板。"}):(Ee.length>0&&Ee.forEach(Ze=>D.push({level:"fail",title:`无线节点不可达：${Ze.name}`,detail:"建议核查供电及网关距离，必要时在遮挡拐角处增设中继器。",deviceId:Ze.id})),Ie.length>0&&D.push({level:"warn",title:`尚有 ${Ie.length} 台无线节点待绑定入网`,detail:`${Ie.map(Ze=>Ze.name).join("、")} 尚未完成硬件绑定，无法参与组网同步与心跳探测。`,deviceId:Ie[0]?.id}),Ee.length===0&&Ie.length===0&&Je.length>0&&D.push({level:"ok",title:"蓝牙 Mesh 节点全部在线可达",detail:`${Je.length} 台已绑定无线节点均正常响应心跳。`})),A.length>0&&yt<1?D.push({level:"warn",title:"缺少代理节点（Proxy）",detail:"建议每层至少开启 1–3 个传感器的 Proxy 功能，便于移动端就近入网。"}):yt>0&&D.push({level:"ok",title:`代理节点配置合理（${yt} 个）`,detail:"满足现场移动端多区域快速接入要求。"}),Ne>.25&&A.length>=4&&D.push({level:"warn",title:`中继比例偏高（${Math.round(Ne*100)}%）`,detail:"建议将 Relay 中继控制在总节点 10% 左右，避免广播风暴。"}),bt.length>0&&D.push({level:"warn",title:`尚有 ${bt.length} 台无线节点未完成设备标记`,detail:"请前往「设备标记」补齐平面坐标以便现场施工定位。"}),Ka=D;const Qe=D.filter(Ze=>Ze.level!=="ok").length;Ft(`已完成无线蓝牙 Mesh 网络体检（检测 ${A.length} 台节点，在线 ${Je.length} 台，待处理 ${Qe} 项）。`),M()}function ys(){const A=Qe=>`"${String(Qe).replaceAll('"','""')}"`,D=ea(),Ee=Qe=>va(q,Qe,!0);if(w==="acceptance"){const Qe=_a(D).filter(s=>!D.deferredFloorIds.has(s.id)),Ze=Qe.filter(s=>be[s.id]&&be[s.id].state!=="loaded");if(Ze.length>0){const s=Ze.map(i=>be[i.id]?.message??`${Ee(i.id)}：设备读取失败`).join("；");pt(`存在未成功读取设备的楼层，完整交付清单需等全部楼层数据齐全后再导出（${s}）。`),M();return}const Ce=[`[楼层部署汇总 - ${Mo(D)}]`,["楼层","本期范围","底图状态","设备标记","绑定与物理复核","在线入网","边缘同步","自检FTT","当前交付状态","当前有效版本","阻止项"].join(","),...Qe.map(s=>{const i=Va(D,s.id),u=ns(D,s.id,i);return[Ee(s.id),i.deferred?"本期不纳入（暂缓）":"纳入本期",i.planAlert?"换图待核对":i.hasPlan?`已就绪(v${s.plan?.planVersion??1})`:"待传底图",`${i.placedCount}/${i.deviceCount}`,`${i.boundVerifiedCount}/${i.deviceCount}`,`${i.onlineCount}/${i.deviceCount}`,i.deferred?"本期不纳入":i.deviceCount===0?"未部署":i.syncDirty?"待同步":"已同步",i.deferred?"不适用":i.deviceCount===0?"未部署":i.fttRecord?"已通过":"未自检",u.label,u.currentVersionTag||"—",i.blockers.join(" / ")||"无"].map(A).join(",")}),"","[本期设备部署明细]",["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),...Qe.flatMap(s=>(Se.get(s.id)??[]).map(i=>[Ee(s.id),i.name,i.category,Nn(i.logicalZoneId),i.planPoint?`${Math.round(i.planPoint.x*100)}%/${Math.round(i.planPoint.y*100)}%`:"未标记",i.hardwareBinding?`${i.hardwareBinding.protocol} ${i.hardwareBinding.networkAddress}`:"未绑定",i.physicalInstalled?"已复核":"待复核",i.connectivity==="online"?"在线":i.connectivity==="unknown"?"待入网":"离线"].map(A).join(","))),"","[交付冻结与阶段留档记录]",["版本标签","所属楼层","核验进度","原始动作状态","当前有效性","所属楼层当前有效版本","记录人","签收/退回人","时间","备注"].join(","),...I.filter(s=>Qe.some(i=>i.id===s.floorId)).map(s=>{const i=Ua(D,s),u=V[s.id],b=u?.signedOffBy?`签收:${u.signedOffBy}`:u?.rejectedBy?`退回:${u.rejectedBy}`:"—";return[s.versionTag,Ee(s.floorId),`${s.verifiedCount}/${s.deviceCount}`,i.actionLabel,i.validityLabel,i.latestEffectiveVersion,s.frozenBy,b,s.frozenAt,s.note??""].map(A).join(",")})],ct=new Blob([`\uFEFF${Ce.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),Ot=URL.createObjectURL(ct),gt=document.createElement("a");gt.href=Ot,gt.download=`pacom-deployment-checklist-${Mo(D).replaceAll(" / ","-")}.csv`,gt.click(),URL.revokeObjectURL(Ot);return}const Ie=w==="device_list"?Go(D):J,Je=(w==="device_list"&&f.level!=="floor"?Object.entries(be):x&&be[x]?[[x,be[x]]]:[]).filter(([,Qe])=>Qe.state!=="loaded");if(Je.length>0&&Ie.length===0){pt(`当前范围设备列表读取失败或无权查看，无法导出：${Je.map(([,Qe])=>Qe.message).filter(Boolean).join("；")}`),M();return}const bt=[["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),...Ie.map(Qe=>[va(q,Qe.floorId,!0),Qe.name,Qe.category,Nn(Qe.logicalZoneId),Qe.planPoint?`${Math.round(Qe.planPoint.x*100)}%/${Math.round(Qe.planPoint.y*100)}%`:"未标记",Qe.hardwareBinding?`${Qe.hardwareBinding.protocol} ${Qe.hardwareBinding.networkAddress}`:"未绑定",Qe.physicalInstalled?"已复核":"待复核",Qe.connectivity==="online"?"在线":Qe.connectivity==="unknown"?"待入网":"离线"].map(A).join(",")),...Je.length>0?["","[缺失楼层说明（以下楼层未能成功读取设备，当前导出文件不含其明细）]",["楼层","状态","原因"].join(","),...Je.map(([Qe,Ze])=>[Ee(Qe),Ze.state==="forbidden"?"无权查看（403）":"读取失败",Ze.message??""].map(A).join(","))]:[]],yt=new Blob([`\uFEFF${bt.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),ht=URL.createObjectURL(yt),Ne=document.createElement("a");Ne.href=ht,Ne.download="pacom-device-list.csv",Ne.click(),URL.revokeObjectURL(ht),Je.length>0&&(pt(`已导出已成功读取的设备，但以下楼层缺失并已在文件末尾标注：${Je.map(([Qe])=>Ee(Qe)).join("、")}`),M())}async function $s(A){const D=q.buildings.find(Ie=>Ie.id===A);if(!D||!t.upsertFloor)return 0;const Ee=Tn(D,Xt(D.id));for(const Ie of Ee)await t.upsertFloor({buildingId:D.id,kind:Ie.kind,level:Ie.level,name:Ie.name});return Ee.length}function ws(A,D){const Ee=Ne=>`"${String(Ne).replaceAll('"','""')}"`,Ie=Ua(ea(),A,D),Je=[`[PACOM Station 单批交付快照 - ${A.versionTag}]`,["版本标签","原始动作状态","当前有效性","所属楼层当前有效版本","所属楼层","底图版本","边缘基线","核验进度","冻结人","冻结时间","签收人","签收时间","退回人","退回原因","备注"].join(","),[A.versionTag,Ie.actionLabel,Ie.validityLabel,Ie.latestEffectiveVersion,D.floorName,D.planVersion>0?`v${D.planVersion}`:"无底图",`v${D.edgeSyncVersion}`,`${A.verifiedCount}/${A.deviceCount}`,A.frozenBy,A.frozenAt,D.signedOffBy??"—",D.signedOffAt??"—",D.rejectedBy??"—",D.rejectReason??"—",D.signOffNote??A.note??""].map(Ee).join(","),"","[逐设备核验快照]",...D.snapshotSource==="legacy_missing"?[Ee("说明：历史种子基线不含冻结时刻的原始逐设备明细，不以当前实时设备冒充。")]:[["设备名称","类别","功能区","图上坐标","上游网关","硬件绑定协议与地址","端口/回路","自治参数摘要","物理复核","连通状态"].join(","),...D.devices.map(Ne=>[Ne.name,Ne.category,Ne.zoneLabel,Ne.placed&&Ne.planX!==void 0&&Ne.planY!==void 0?`${Math.round(Ne.planX*100)}%/${Math.round(Ne.planY*100)}%`:Ne.placed?"已标记":"未标记",Ne.gatewayName??"—",Ne.bound?`${(Ne.protocol??"").toUpperCase()} ${Ne.address??""}`:"未绑定",Ne.portOrChannel??"—",Ne.paramsSummary??"默认参数",Ne.physicalInstalled?"已复核":"待复核",Ne.connectivity==="online"?"在线":Ne.connectivity==="unknown"?"待入网":"离线"].map(Ee).join(","))]],bt=new Blob([`\uFEFF${Je.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),yt=URL.createObjectURL(bt),ht=document.createElement("a");ht.href=yt,ht.download=`pacom-snapshot-${A.versionTag}.csv`,ht.click(),URL.revokeObjectURL(yt)}function vo(){return f.level==="all-projects"?E.size:Number(E.has(f.projectId))}function xs(){const A=Pa(de,f,l.scope).filter(Rn).length,D=vo(),Ie=(A?`当前范围有 ${A} 条通信降级或断开的通道，打开可查看异常通道。`:"")+(D?`${D} 个项目的通道未能读取。`:""),Je=(bt,yt,ht,Ne)=>`
      <button type="button" class="pacom-unified-item" aria-current="${w===bt}" data-dep-nav="${bt}" ${Ne&&ht?`data-dep-hint="${a(Ne)}"`:""}>
        ${yt?ce(yt,16):""}
        <span>${on[bt].title}</span>
        ${ht?`<span class="dep-nav-meta" aria-hidden="true"><span class="dep-nav-pip dep-nav-pip--${ht}"></span></span>`:""}
      </button>`;return`
      <nav class="pacom-unified-rail" aria-label="系统部署菜单">
        ${Je("project_config","layers")}
        <div class="dep-device-menu">
          <div class="dep-device-parent">
            <button type="button" class="pacom-unified-item" data-device-entry aria-current="${w.startsWith("device_")&&!W}"><span>设备部署</span></button>
            <button type="button" class="dep-menu-disclosure" data-device-disclosure aria-expanded="${W}" aria-controls="dep-device-children" aria-label="${W?"收起":"展开"}设备部署子菜单">${ce("network",16)}${ce("chevron-down",16)}</button>
          </div>
          <div class="dep-device-children" id="dep-device-children" ${W?"":"hidden"}>
            ${Je("device_marking")}
            ${Je("device_list")}
            ${Je("device_groups")}
            ${Je("device_network",void 0,x&&f.level==="floor"&&xe.dirty?"warn":void 0,"当前层有未同步的配置变更")}
          </div>
        </div>
        ${Je("connections","plug",A?"crit":D?"warn":void 0,Ie)}
        ${Je("acceptance","clipboard-check")}
      </nav>
    `}function bo(A){if(q.projects.length===0)return"";if(w==="project_config"){if(S!=="overview")return"";const D=ia(A,d.spatial,"待后端空间建档接口对接"),Ee=q.buildings.some(Ie=>Ie.projectId===ie);return`
        <button type="button" class="pacom-btn" data-open-new-proj="1" ${D}>+ 新建项目</button>
        ${Ee?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-new-bld="1" ${ia(A,d.createBuilding,"暂不支持创建楼宇与楼层")}>+ 添加楼宇</button>`:""}
      `}if(w.startsWith("device_")&&f.level!=="floor"){const D=w==="device_list"?'<button type="button" class="pacom-btn" data-export-inv>导出当前结果</button>':"";if(w==="device_network")return"";const Ee=w==="device_groups",Ie=_a(ea()).length?ia(A,Ee?d.deviceGroups:d.createDevice,"服务暂不支持此操作"):'disabled title="请先添加楼层"';return D+'<button type="button" class="pacom-btn pacom-btn--primary" data-pick-target="'+(Ee?"group":"device")+'" '+Ie+">"+(Ee?"+ 新建分组":"+ 新增设备")+"</button>"}if(w==="device_marking")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出标记表</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${ia(A,d.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if(w==="device_list")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出当前结果</button>
        <button type="button" class="pacom-btn" data-batch-ftt="1" ${!A||J.length===0?`disabled title="${A?be[x]?.state!=="loaded"?a(be[x]?.message??"设备数据未读取"):"本层暂无设备":"当前角色为只读权限"}"`:""}>全层自检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${ia(A,d.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if(w==="device_groups")return`<button type="button" class="pacom-btn pacom-btn--primary" data-open-new-group="1" ${ia(A,d.deviceGroups,"待后端设备分组接口对接")}>+ 新建分组</button>`;if(w==="device_network")return`
        <button type="button" class="pacom-btn" data-run-mesh-check="1">网络体检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-sync-edge="1" ${ia(A,d.edgeSync,"待后端边缘同步接口对接")}>${xe.dirty?"同步至边缘网关 *":"同步至边缘网关"}</button>
      `;if(w==="connections"){const D=ia(A,d.restartEdge,"待后端边缘维护接口对接");return`
        <div class="dep-more-wrap">
          <button type="button" class="pacom-square-icon-btn" data-toggle-conn-more="1" aria-haspopup="menu" aria-expanded="${Pt}" aria-label="更多操作" title="更多操作">${ce("more-horizontal",16)}</button>
          ${Pt?`<div class="dep-more-menu" role="menu">
                   <button type="button" class="dep-more-item dep-more-item--danger" role="menuitem" data-req-restart-edge="1" ${D}>
                     ${ce("rotate-ccw",14)}
                     <span>重启边缘服务</span>
                   </button>
                 </div>`:""}
        </div>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-conn="1" ${ia(A,d.manageConnections,"待后端系统接入写入接口对接")}>+ 新增接入通道</button>
      `}return'<button type="button" class="pacom-btn" data-export-inv="1">导出本期清单</button>'}function Wn(A){return{floor:A,zones:q.zones.filter(D=>D.floorId===A.id),devices:J.filter(D=>D.floorId===A.id),canWrite:D=>!!t.upsertZone&&l.scope.canEditDeployment&&l.scope.allowedFloorIds.includes(A.id)&&(!l.scope.allowedZoneIds?.length||!!(D&&l.scope.allowedZoneIds.includes(D)))}}function ho(A){Ve(),Tt={title:`删除功能区「${A.name}」`,body:"名称和图上轮廓将一并删除。原归属设备转为未分配，保留图上点位、硬件绑定和安装记录。",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_zone",zoneId:A.id,revision:A.revision??0}},M()}function yo(A){return!!t.saveFloorManagementBoundary&&l.scope.canEditDeployment&&!l.scope.allowedZoneIds?.length&&l.scope.allowedFloorIds.includes(A)}function ea(){return{session:l,canDiagnose:!!t.runDeploymentDiagnostic,canEdit:l.scope.canEditDeployment,isDemoMode:t.mode==="demo",caps:d,tree:q,activeNav:w,projectDrill:S,activeProjectId:ie,activeBuildingId:fe,activeFloorId:x,floorDevices:w==="device_list"&&f.level!=="floor"?[...Se.values()].flat():J,buildingDevicesByFloor:Se,floorDeviceLoadState:be,lightMarkers:ge,meshRoles:ue,edgeSync:xe,edgeSyncByFloor:qe,deviceParams:Re,groups:Fe,floorDocs:Le,connections:de,unreadConnectionProjects:vo(),buildingDeliveries:I,deliverySnapshotMetaMap:V,floorCurrentSignatures:Z,planChangeAlerts:ve,floorFttRecords:Ae,deferredFloorIds:_e,floorListFilter:C,floorListSearch:ee,l2MoreOpen:Ge,batchAreaOpen:Ue,batchAreaIncludeBelow:Te,batchAreaIncludeRoof:j,floorDetailTab:g,editingZoneId:z,canvasBrush:H,canvasSearch:oe,canvasNotice:Be,deviceFilter:ze,hudPoolOpen:nt,drawerOpen:tt,drawerTab:lt,selectedId:re,bindingDraft:dt,bindingDraftVersion:re?Xe.get(re)?.version:void 0,editingDeviceMeta:vt,placingMode:wt,zoom:zt,panX:Ut,panY:Rt,listSearch:aa,inventoryView:Nt,groupSearch:Kt,selectedGroupId:da,listStatusFilter:kt,listCategoryFilter:Yt,topoMode:mn,meshFindings:Ka,connViewMode:fn,connSearch:Vt,connStatusFilter:na,expandedConnId:rt,selectedTopoConnId:rt,viewScope:f,connMenuOpenId:Bt,copiedEndpointId:Ya,connMoreOpen:Pt,acceptanceFilter:Y,progressView:T,batchFttResult:P,modalError:k,returnTrail:L,showNewProjectModal:U,projFormDraft:ne,newProjCoverDataUrl:he,showEditProjectModal:Me,showNewBuildingModal:$e,bldFormDraft:Pe,newBldImageDataUrl:Oe,editingBuildingId:mt,showNewFloorModal:Et,floorFormDraft:Mt,showBatchModal:oa,batchDropActive:Xa,pendingBatchUploads:Ht,batchBusy:ha,batchCompleted:Ja,copyZoneSourceFloorId:en,copyTargetFloorIds:sa,showNewDevModal:gn,groupModal:Lt,connModal:tn,connFormDraft:Aa,showFreezeModal:vn,freezeTargetFloorId:bn,snapshotDetailModal:At,snapshotRejectOpen:Ca,snapshotRejectReason:an,planSwapReviewFloorId:hn,confirmDialog:Tt,lightboxPlan:la,sortedBuildingFloors:Xt,getZoneLabel:Nn}}const $o=new Map;let Sn;const Ss=bl(e);function M(){const A=Ss();Sn?.(),w!==Q&&w.startsWith("device_")&&(W=!0),Q=w,vs(),r.close();const D=ea(),{canEdit:Ee}=D,Ie=l.scope.activeOverrides.find(i=>i.module==="deployment"&&i.status==="active"),Je=Ie?`<div class="pacom-banner pacom-banner--ok">
          <div class="pacom-banner-text">
            <span class="pacom-banner-title">临时提权生效中（系统部署 ｜ ${Ie.durationHours}h）</span>
            <span class="pacom-banner-sub">审批人：${a(Ie.approvedBy)} ｜ 到期自动收回：${a(Ie.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${a(Ie.reason)}</span>
          </div>
        </div>`:"",bt=on[w],yt=!!q.projects.length&&f.level!=="floor"&&["device_marking","device_groups","device_network"].includes(w),ht=w==="device_marking"&&!yt,Ne=w==="project_config"&&S!=="overview",Qe=q.projects.length&&!Ne?ca({tree:q,session:l,scope:f,maxGranularity:bt.granularity,isOpen:c,searchKeyword:te,placement:"content"}):"",Ze=$a?.request,Ce=Ze&&xn(Ze)?$a:void 0,ct=Ce?.request.kind==="connection_probe"?[Ce.request.objectId]:Ce?.request.deviceIds??[],Ot=Ce?`<details class="dep-receipts"><summary>逐对象回执（${Ce.receipt.results.length} / ${ct.length}）</summary>
      ${ct.map(i=>{const u=Ce.receipt.results.find(B=>B.targetId===i),b=J.find(B=>B.id===i)?.name??de.find(B=>B.id===i)?.name??i;return`<p>${a(b)} · ${u?{queued:"已排队",confirmed:"已确认",failed:"失败"}[u.status]:"待回读"} ${u?`<time>${a(u.recordedAt)}</time> ${a(u.message??"")}`:""}</p>`}).join("")}<button type="button" class="pacom-btn" data-refresh-diagnostic>刷新回执</button></details>`:"",gt=(Ct?`<div class="pacom-alert-banner" style="display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">
           <span>${a(Ct)}</span>
           ${pa?`<button type="button" class="pacom-btn pacom-btn--sm" data-dep-nav="${pa.nav}">${a(pa.label)}</button>`:""}
         </div>`:"")+Ot;e.innerHTML=`
      <div class="pacom-shell dep-workspace-shell">
        <div class="pacom-unified-sheet">
        <header class="pacom-header">
          <div class="pacom-header-top">
            <div class="pacom-title-group">
              <h1 class="pacom-title">系统部署</h1>
            </div>
            <div class="pacom-header-meta">
              ${Ee?Ie?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>'}
            </div>
          </div>
        </header>
          ${xs()}
          ${ht?`<div class="pacom-unified-main--canvas">
                  <div class="dep-canvas-topbar">
                    <div class="pacom-unified-head-copy">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <h2 class="pacom-unified-title">${bt.title}</h2>
                        ${L?`<button type="button" class="dep-return-pill" data-return-trail="1">${ce("arrow-left",14)}<span>返回${a(L.label)}</span></button>`:""}
                      </div>
                      <p class="pacom-unified-subtitle">${bt.subtitle}</p>
                    </div>
                    <div class="pacom-unified-head-actions">
                      ${bo(Ee)}
                    </div>
                  </div>
                  ${Qe}
                  ${Je}
                  ${gt}
                  ${xl(D)}
                </div>`:`
              <div class="pacom-unified-main">
                <div class="pacom-unified-inner">
                  ${Ne?"":`<div class="pacom-unified-head pacom-unified-head--split">
                          <div class="pacom-unified-head-copy">
                            <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                              <h2 class="pacom-unified-title" ${w==="project_config"?'tabindex="-1" data-project-config-heading':""}>${bt.title}</h2>
                              ${L?`<button type="button" class="dep-return-pill" data-return-trail="1">${ce("arrow-left",14)}<span>返回${a(L.label)}</span></button>`:""}
                            </div>
                            <p class="pacom-unified-subtitle">${bt.subtitle}</p>
                          </div>
                          <div class="pacom-unified-head-actions">
                            ${bo(Ee)}
                          </div>
                        </div>`}
                  ${Ne&&L?`<button type="button" class="dep-return-pill" data-return-trail>${ce("arrow-left",14)} 返回${a(L.label)}</button>`:""}
                  ${Qe}
                  ${Je}
                  ${at?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${a(at)}</span></div>`:""}
                  ${gt}
                  ${yt?al(D,_):w==="project_config"?jl(D,i=>m.render(i,yo(i.id)),i=>p.render(Wn(i))):w==="device_list"?Sl(D):w==="device_groups"?Il(D):w==="device_network"?kl(D):w==="connections"?ml(D):fl(D)}
                </div>
              </div>`}
        </div>
      </div>
      ${Ma?tl(D,Ma):$l(D)}
    `;const s=e.querySelector(".pacom-header-meta");if(s&&o?.(s),ks(),vl(e),r.bind(e),A(),je){const{selector:i,scrollTop:u}=je;je=void 0;const b=e.querySelector(".pacom-unified-main");b&&u!==void 0&&(b.scrollTop=u),(e.querySelector(i)??e.querySelector("[data-project-location-current]"))?.focus({preventScroll:u!==void 0})}}async function Is(A){try{if(A.kind==="delete_project"){const D=q.projects.find(Ee=>Ee.id===A.projectId);await t.deleteProject?.(A.projectId),Ve(),S="overview",at=`已删除项目「${D?.name??A.projectId}」。`,await xt()}else if(A.kind==="delete_building"){const D=q.buildings.find(Ee=>Ee.id===A.buildingId);await t.deleteBuilding?.(A.buildingId),Ve(),S="overview",at=`已删除楼宇「${D?.name??A.buildingId}」。`,await xt()}else if(A.kind==="delete_floor"){const D=q.floors.find(Ee=>Ee.id===A.floorId);await t.deleteFloor?.(A.floorId),Ve(),S="building",at=`已删除楼层「${D?.name??A.floorId}」。`,await xt()}else if(A.kind==="clear_floor_plan"){const D=q.floors.find(Ee=>Ee.id===A.floorId);D&&await t.upsertFloor?.({id:D.id,buildingId:D.buildingId,kind:D.kind,level:D.level,name:D.name,areaSqm:D.areaSqm,expectedPlanVersion:D.plan?.planVersion??0,planImageUrl:null}),Ve(),at=`已清空「${D?.name??""}」平面底图。`,await xt()}else if(A.kind==="delete_zone"){const D=q.zones.find(Ee=>Ee.id===A.zoneId);await t.deleteZone?.(A.zoneId,A.revision),D&&p.removed(D.floorId,D.id),z===A.zoneId&&(z=null),je={selector:"[data-zone-choice]"},Ve(),at=`已删除功能区「${D?.name??""}」。`,await xt()}else if(A.kind==="delete_doc"){const D=Le.find(Ee=>Ee.id===A.docId);await t.deleteFloorDoc?.(A.docId),Ve(),at=`已移除工程资料「${D?.name??""}」。`,await ft(),M()}else if(A.kind==="delete_device"){const D=J.find(Ee=>Ee.id===A.deviceId);await t.deleteDeploymentDevice?.(A.deviceId),re===A.deviceId&&(re=null,tt=!1,vt=!1,dt=null),Ve(),at=`已删除设备「${D?.name??""}」（关联分组与灯点已同步清理）。`,await Qt(),await ft(),M()}else if(A.kind==="delete_group"){const D=Fe.find(Ee=>Ee.id===A.groupId);await t.deleteDeviceGroup?.(A.groupId),Ve(),at=`已删除设备分组「${D?.name??""}」。`,await ft(),M()}else if(A.kind==="delete_connection"){const D=de.find(Ee=>Ee.id===A.connectionId);await t.deleteConnection?.(A.connectionId),Ve(),at=`已删除接入通道「${D?.name??""}」。`,await ya(),M()}else A.kind==="restart_edge"&&(await t.restartEdgeService?.(A.projectId),Ve(),at="已下发「重启边缘服务」指令，边缘网关将在 5 秒内平滑重连。",M())}catch(D){Ve(),pt(D),M()}}let Zn="binding";function wo(){if(tt=!1,wt=!1,vt=!1,M(),!re)return;const A=CSS.escape(re);(w==="device_list"?e.querySelector(Zn==="binding"?`[data-view-binding="${A}"]`:`[data-object-actions="dep-device-${A}"]`):e.querySelector(`button.pacom-pin[data-pick-dev="${A}"]`)??e.querySelector("[data-toggle-hud-pool]"))?.focus({preventScroll:!0})}function ks(){e.querySelectorAll(".dep-action-popover").forEach(s=>{s.addEventListener("toggle",()=>{if(!s.matches(":popover-open"))return;const i=e.querySelector(`[popovertarget="${CSS.escape(s.id)}"]`);if(i){if(!CSS.supports("position-area","bottom span-left")){const u=i.getBoundingClientRect();s.style.left=Math.max(8,Math.min(u.right-s.offsetWidth,innerWidth-s.offsetWidth-8))+"px",s.style.top=(u.bottom+s.offsetHeight+8<innerHeight?u.bottom+4:Math.max(8,u.top-s.offsetHeight-4))+"px"}s.querySelector("button:not(:disabled)")?.focus({preventScroll:!0})}})});const A=S==="overview"&&w==="project_config"?ie:fe,D=$o.get(A)??{projectZoom:1,floorZoom:1,detail:!0};if($o.set(A,D),Sn=ll(e,D),e.querySelector("[data-refresh-diagnostic]")?.addEventListener("click",()=>{if($a){const s=$a.request;Da(s.kind,s.objectId,s.deviceIds,s.floorId,!0)}}),w==="project_config"&&S==="floor"){const s=q.floors.find(i=>i.id===x&&i.buildingId===fe);s&&m.bind(e,s,yo(s.id),async i=>{if(!t.saveFloorManagementBoundary||i.floorId!==x||w!=="project_config")throw new Error("请返回原楼层后再保存管理范围。");const u=await t.saveFloorManagementBoundary(i);return q={...q,floors:q.floors.map(b=>b.id===u.id?u:b)},w==="project_config"&&S==="floor"&&x===u.id&&M(),u}),s&&p.bind(e,Wn(s),{save:i=>{if(!t.upsertZone||w!=="project_config"||S!=="floor"||x!==i.floorId)throw new Error("请返回原楼层后保存功能区。");return t.upsertZone(i)},saved:i=>{q={...q,zones:q.zones.some(u=>u.id===i.id)?q.zones.map(u=>u.id===i.id?i:u):[...q.zones,i]},w==="project_config"&&S==="floor"&&x===i.floorId&&(Ft(`已保存「${i.name}」的功能区轮廓。`),M(),e.querySelector("[data-zone-choice]")?.focus())},remove:ho,reload:xt})}Za(e,{onToggle:()=>{c=!c,M(),e.querySelector(c?"[data-global-space-search]":".pacom-path-trigger")?.focus()},onSearch:s=>{te=s,M();const i=e.querySelector("[data-global-space-search]");i&&(i.focus(),i.setSelectionRange(s.length,s.length))},onPick:async s=>{const i=ma(q,s,ie);c=!1,te="",at="",Ct="",w==="project_config"&&qa(),(w==="connections"||w==="acceptance"||i.level==="project")&&(O=i),w==="connections"&&(na="all",Vt="",rt=null,Bt=null),f=i,ie=i.level==="all-projects"?q.projects[0]?.id??"":i.projectId,i.level==="floor"?Jt(i.floorId):(fe=i.level==="building"?i.buildingId:"",x="",re=null,tt=!1,wt=!1),w==="project_config"&&(S="overview",je={selector:"[data-project-config-heading]",scrollTop:X.get(ie)}),L=null,await Promise.all([Qt(),ya(),ft()]),M(),e.querySelector("button.pacom-path-trigger")?.focus({preventScroll:!0})}});const Ee=e.querySelector("[data-device-disclosure]");function Ie(s){W=s,e.querySelector("[data-device-entry]")?.setAttribute("aria-current",String(w.startsWith("device_")&&!s));const i=e.querySelector("#dep-device-children");i&&(i.hidden=!s),Ee?.setAttribute("aria-expanded",String(s)),Ee?.setAttribute("aria-label",s?"收起设备部署子菜单":"展开设备部署子菜单")}Ee?.addEventListener("click",()=>Ie(!W)),e.querySelector("[data-device-entry]")?.addEventListener("click",()=>{Ie(!0);const s=w.startsWith("device_")?w:"device_marking",i=e.querySelector(`.pacom-unified-rail [data-dep-nav="${s}"]`);s===w?i?.focus():i?.click()}),e.querySelector("[data-pick-target]")?.addEventListener("click",s=>{Ve(),Ma=s.currentTarget.dataset.pickTarget==="group"?"group":"device",M()}),e.querySelector("[data-target-floor-form]")?.addEventListener("submit",async s=>{s.preventDefault();const i=Ma,u=String(new FormData(s.currentTarget).get("target")??"");if(!i||!l.scope.canEditDeployment||!_a(ea()).some(B=>B.id===u))return;const b=f;Ve(),Jt(u),L={nav:w,label:on[w].title,scope:b,floorId:u},await ft(),M(),e.querySelector(i==="group"?"[data-open-new-group]":"[data-open-new-dev]")?.click()}),e.querySelectorAll("[data-deploy-floor]").forEach(s=>{s.onclick=async()=>{const i=s.dataset.deployFloor,u=f;q.floors.some(b=>b.id===i)&&(Jt(i),L={nav:w,label:"楼层列表",scope:u,floorId:i},await ft(),M(),e.querySelector("[data-return-trail]")?.focus({preventScroll:!0}))}}),e.querySelectorAll("[data-dep-nav]").forEach(s=>{s.addEventListener("click",async()=>{const i=s.dataset.depNav??"project_config",u=!!s.closest(".pacom-unified-rail"),b=i==="connections"&&u;if(!(w===i&&u&&!b)){if(b&&(O=f,na=Pa(de,f,l.scope).some(Rn)?"attention":"all",Vt="",rt=null),i.startsWith("device_")&&(W=!0),qa(),w=i,tt=!1,wt=!1,Pt=!1,Bt=null,Ge=!1,L=null,at="",Be="",Ct="",pa=null,i==="project_config"){mo(se),await xt();return}if((i==="acceptance"||i==="connections")&&(O.level!=="all-projects"&&O.projectId!==ie&&(O=ma(q,void 0,ie)),f=O),f.level==="floor"?Jt(f.floorId):(x="",fe=f.level==="building"?f.buildingId:"",re=null),nn(),await Promise.all([Qt(),ya()]),await ft(),M(),u){const B=b&&na==="attention"?"[data-conn-status-filter]":`.pacom-unified-rail [data-dep-nav="${i}"]`;e.querySelector(B)?.focus({preventScroll:!0})}}})}),e.querySelector("[data-return-trail]")?.addEventListener("click",async()=>{if(!L)return;const{nav:s,projectOrigin:i,scope:u,deviceId:b,floorId:B}=L;if(u&&(f=ma(q,u,ie),(s==="connections"||s==="acceptance")&&(O=f),x=f.level==="floor"?f.floorId:"",fe=f.level==="floor"||f.level==="building"?f.buildingId:"",f.level!=="all-projects"&&(ie=f.projectId),tt=!1,re=null),L=null,w=s,at="",Be="",Ct="",s==="project_config"){mo(i),await xt();return}await Qt(),s==="connections"&&await ya(),await ft(),M(),B&&e.querySelector(`[data-deploy-floor="${CSS.escape(B)}"], [data-matrix-floor="${CSS.escape(B)}"]`)?.focus(),b&&e.querySelector(`[data-open-scoped-device="${CSS.escape(b)}"], [data-topo-jump="${CSS.escape(b)}"], [data-matrix-device="${CSS.escape(b)}"]`)?.focus(),re&&e.querySelector(`[data-topo-jump="${CSS.escape(re)}"]`)?.focus({preventScroll:!0})}),e.querySelector("[data-dismiss-canvas-notice]")?.addEventListener("click",()=>{Be="",M()}),e.querySelector("[data-toggle-l2-more]")?.addEventListener("click",s=>{s.stopPropagation(),Ge=!Ge,M()}),e.querySelector("[data-batch-fill-area]")?.addEventListener("click",()=>{Ge=!1,Ue=!Ue,M()}),e.querySelectorAll("[data-batch-area-opt]").forEach(s=>{s.addEventListener("change",()=>{s.dataset.batchAreaOpt==="below"&&(Te=s.checked),s.dataset.batchAreaOpt==="roof"&&(j=s.checked),M()})}),e.querySelector("[data-close-batch-area]")?.addEventListener("click",()=>{Ue=!1,M()}),e.querySelector("[data-apply-batch-area]")?.addEventListener("submit",async s=>{s.preventDefault();const i=s.currentTarget,u=i.dataset.applyBatchArea,b=Number(new FormData(i).get("batchStdArea")??0);if(!Number.isFinite(b)||b<=0)return;const B=Xt(u).filter(K=>K.areaSqm?!1:K.kind==="above"?!0:K.kind==="below"?Te:K.kind==="roof"?j:!1);if(B.length===0){pt("当前勾选范围内没有空缺面积的楼层。"),M();return}try{for(const K of B)await t.upsertFloor?.({id:K.id,buildingId:K.buildingId,kind:K.kind,level:K.level,name:K.name,areaSqm:b});Ue=!1,Ft(`已为 ${B.length} 个楼层（${B.map(K=>K.name).slice(0,4).join("、")}${B.length>4?" 等":""}）批量填入面积 ${b} m²。`),await xt()}catch(K){pt(K),M()}}),e.querySelectorAll("[data-drill-building]").forEach(s=>{const i=async()=>{const u=s.dataset.drillBuilding;if(!u)return;const b=q.buildings.find(B=>B.id===u);b&&(qa(),ie=b.projectId,fe=b.id,x="",re=null,tt=!1,wt=!1,Ge=!1,C="all",ee="",S="building",je={selector:"[data-project-location-current]",scrollTop:X.get(b.id)},nn(),await Qt(),await ft(),M())};s.addEventListener("click",u=>{const b=u.target?.closest("button, label, input");b&&b!==s||i()}),s.addEventListener("keydown",u=>{!(s instanceof HTMLButtonElement)&&(u.key==="Enter"||u.key===" ")&&u.target===s&&(u.preventDefault(),i())})}),e.querySelectorAll("[data-proj-drill]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.projDrill??"overview";je=i==="building"?{selector:`[data-drill-floor-btn="${CSS.escape(x)}"]`,scrollTop:X.get(fe)}:{selector:`[data-drill-building="${CSS.escape(fe)}"]`,scrollTop:X.get(ie)},S=i,nn(),z=null,Ge=!1,at="",Ct="",pa=null,M()})}),e.querySelector("[data-switch-drill-building]")?.addEventListener("change",async s=>{const i=s.currentTarget.value,u=q.buildings.find(b=>b.id===i);!i||!u||(qa(),ie=u.projectId,fe=u.id,x="",re=null,tt=!1,wt=!1,Ge=!1,C="all",ee="",je={selector:"[data-switch-drill-building]",scrollTop:X.get(u.id)},nn(),await Qt(),await ft(),M())});const Je=async s=>{q.floors.some(i=>i.id===s&&i.buildingId===fe)&&(qa(),Jt(s),S="floor",je={selector:"[data-rail-pick][aria-pressed=true]"},await ft(),M())};e.querySelectorAll("[data-drill-floor]").forEach(s=>{s.addEventListener("click",i=>{if(i.target?.closest("button, label, input, [data-stop-row]"))return;const u=s.dataset.drillFloor;u&&Je(u)})}),e.querySelectorAll("[data-drill-floor-btn]").forEach(s=>{s.addEventListener("click",i=>{i.stopPropagation();const u=s.dataset.drillFloorBtn;u&&Je(u).then(()=>{s.hasAttribute("data-rail-pick")&&e.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0})})})}),e.querySelectorAll("[data-floor-list-filter]").forEach(s=>{s.addEventListener("click",()=>{C=s.dataset.floorListFilter??"all",M()})}),e.querySelector("[data-floor-list-search]")?.addEventListener("input",s=>{ee=s.currentTarget.value,M();const i=e.querySelector("[data-floor-list-search]");i&&(i.focus(),i.setSelectionRange(ee.length,ee.length))}),e.querySelectorAll("[data-floor-detail-tab]").forEach(s=>{s.addEventListener("click",()=>{g=s.dataset.floorDetailTab??"zones",M()})}),e.querySelectorAll("[data-jump-floor-marking]").forEach(s=>{s.addEventListener("click",async i=>{i.stopPropagation();const u=s.dataset.jumpFloorMarking,b=q.floors.find(B=>B.id===u&&B.buildingId===fe);b&&(L={nav:"project_config",label:`${b.name} 配置`,projectOrigin:{level:"floor",projectId:ie,buildingId:fe,floorId:b.id}},Jt(b.id),w="device_marking",await ft(),M())})}),e.querySelector("[data-jump-floor-config]")?.addEventListener("click",async s=>{const i=s.currentTarget.dataset.jumpFloorConfig;i&&Jt(i),w="project_config",S=i?"floor":"overview",L=null,await ft(),M()}),e.querySelectorAll("dialog").forEach(s=>{s.addEventListener("cancel",i=>{i.preventDefault(),!(Ke&&$e)&&(la?la=null:Ve(),M())})}),e.querySelectorAll("[data-close-modals]").forEach(s=>{s.addEventListener("click",()=>{Ke&&$e||(Ve(),M())})}),e.querySelectorAll("[data-modal-scrim]").forEach(s=>{s.addEventListener("click",i=>{i.target===s&&!(Ke&&$e)&&(Ve(),M())})}),e.querySelector("[data-confirm-dialog-ok]")?.addEventListener("click",()=>{Tt&&Is(Tt.action)}),e.querySelectorAll("[data-open-new-proj]").forEach(s=>{s.addEventListener("click",()=>{Ve(),U=!0,s.focus({preventScroll:!0}),M()})}),e.querySelector("[data-open-edit-proj]")?.addEventListener("click",()=>{Ve(),Me=!0,M()}),e.querySelectorAll("[data-open-new-bld]").forEach(s=>{s.addEventListener("click",()=>{Ve(),$e=!0,M()})}),e.querySelectorAll("[data-edit-building]").forEach(s=>{s.addEventListener("click",i=>{i.stopPropagation(),Ge=!1,Ve(),mt=s.dataset.editBuilding??null,M()})}),e.querySelector("[data-open-new-floor]")?.addEventListener("click",()=>{Ve(),Et=!0,M()}),e.querySelector("[data-open-batch-modal]")?.addEventListener("click",()=>{Ve(),Ge=!1,oa=!0,M()}),e.querySelectorAll("[data-open-new-dev]").forEach(s=>{s.addEventListener("click",()=>{Ve(),gn=!0,M()})}),e.querySelector("[data-open-new-group]")?.addEventListener("click",()=>{Ve(),Lt={mode:"create",track:"mesh_auto",draftName:"",draftType:ao.mesh_auto[0],draftMemberIds:[]},M()}),e.querySelectorAll("[data-edit-group]").forEach(s=>{s.addEventListener("click",()=>{const i=Fe.find(u=>u.id===s.dataset.editGroup);i&&(Ve(),Lt={mode:"edit",groupId:i.id,track:i.track,draftName:i.name,draftType:i.groupType,draftMemberIds:[...i.deviceIds]},M())})}),e.querySelector("[data-group-draft-name]")?.addEventListener("input",s=>{Lt&&(Lt.draftName=s.currentTarget.value)}),e.querySelector("[data-group-draft-type]")?.addEventListener("change",s=>{Lt&&(Lt.draftType=s.currentTarget.value)}),e.querySelectorAll("[data-group-draft-member]").forEach(s=>{s.addEventListener("change",()=>{if(!Lt)return;const i=new Set(Lt.draftMemberIds);s.checked?i.add(s.value):i.delete(s.value),Lt.draftMemberIds=Array.from(i),k="",M()})}),e.querySelector("[data-group-modal-track]")?.addEventListener("change",s=>{if(!Lt)return;const i=s.currentTarget.value??"mesh_auto",u=ao[i],b=u.includes(Lt.draftType)?Lt.draftType:u[0],B=new Set((i==="mesh_auto"?J.filter(ba):J).map(K=>K.id));Lt={...Lt,track:i,draftType:b,draftMemberIds:Lt.draftMemberIds.filter(K=>B.has(K))},M()}),e.querySelector("[data-open-new-conn]")?.addEventListener("click",()=>{Ve(),Pt=!1,Bt=null,tn={mode:"create"};const s=f;Aa={projectId:s.level==="all-projects"?"":s.projectId,name:"",protocol:"bacnet_ip",endpoint:"",buildingId:s.level==="building"||s.level==="floor"?s.buildingId:"",floorId:s.level==="floor"?s.floorId:""},M()}),e.querySelectorAll("[data-edit-conn]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.editConn;i&&(Ve(),Bt=null,tn={mode:"edit",connectionId:i},M())})}),e.querySelectorAll("[data-open-freeze-floor]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.openFreezeFloor??"";Ve(),bn=i||x,vn=!0,M()})});const bt=e.querySelector("[data-create-project]");bt?.addEventListener("input",()=>{const s=new FormData(bt),i=b=>String(s.get(b)??"");ne={name:i("pName"),city:i("pCity"),address:i("pAddr"),lng:i("pLng"),lat:i("pLat")};const u=bt.querySelector('[type="submit"]');u&&(u.disabled=!l.scope.canEditDeployment||!d.spatial||!ne.name.trim())}),e.querySelector("[data-stage-new-proj-cover]")?.addEventListener("change",async s=>{const i=s.currentTarget.files?.[0];if(i)try{const u=await za(i,1400,.82);if(!bt?.isConnected)return;he=u,M()}catch(u){if(!bt?.isConnected)return;k=qt(u),M()}}),e.querySelector("[data-stage-new-bld-img]")?.addEventListener("change",async s=>{const i=s.currentTarget,u=i.files?.[0],b=i.form;if(!(!u||!b||$t||Ke)){$t=!0,i.disabled=!0;try{const B=await za(u,1200,.84);b.isConnected&&(Oe=B)}catch(B){b.isConnected&&(k=qt(B))}finally{$t=!1,b.isConnected&&(Pe=Ro(b),M())}}}),e.querySelector("[data-create-project]")?.addEventListener("submit",async s=>{s.preventDefault();const i=new FormData(s.currentTarget),u=String(i.get("pName")??"").trim(),b=String(i.get("pCity")??"").trim(),B=String(i.get("pAddr")??"").trim(),K=String(i.get("pLng")??"").trim(),pe=String(i.get("pLat")??"").trim();if(ne={name:u,city:b,address:B,lng:K,lat:pe},!u)return;let ot;if(!!K!=!!pe){k="经度和纬度需同时填写或同时留空，不可仅填写单边坐标。",M(),e.querySelector('[data-create-project] input[name="pLat"]')?.focus();return}if(K&&pe){const et=Number(K),ut=Number(pe);if(!Number.isFinite(et)||!Number.isFinite(ut)||et<-180||et>180||ut<-90||ut>90){k="经纬度格式无效：经度需在 -180 至 180 之间，纬度需在 -90 至 90 之间。",M(),e.querySelector('[data-create-project] input[name="pLng"]')?.focus();return}ot={lng:et,lat:ut,crs:"GCJ02",confirmed:!0,confirmedAt:new Date().toISOString()}}try{const et=await t.createProject?.({name:u,city:b,address:B,location:ot,imageUrl:he??void 0});Ve(),w="project_config",S="overview",et&&(ie=et.id,fe="",x="",f=O=Wa({level:"project",projectId:et.id})),at=`已创建项目「${u}」。`,je={selector:"[data-open-new-bld]"},await xt()}catch(et){k=qt(et),M()}}),e.querySelector("[data-save-project]")?.addEventListener("submit",async s=>{s.preventDefault();const i=s.currentTarget,u=i.dataset.saveProject??ie,b=new FormData(i),B=String(b.get("pName")??"").trim(),K=String(b.get("pCity")??"").trim(),pe=String(b.get("pAddr")??"").trim(),ot=String(b.get("pLng")??"").trim(),et=String(b.get("pLat")??"").trim();ne={name:B,city:K,address:pe,lng:ot,lat:et};let ut;if(!!ot!=!!et){k="经度和纬度需同时填写或同时留空，不可仅填写单边坐标。",M(),e.querySelector('[data-save-project] input[name="pLat"]')?.focus();return}if(ot&&et){const it=Number(ot),It=Number(et);if(!Number.isFinite(it)||!Number.isFinite(It)||it<-180||it>180||It<-90||It>90){k="经纬度格式无效：经度需在 -180 至 180 之间，纬度需在 -90 至 90 之间。",M(),e.querySelector('[data-save-project] input[name="pLng"]')?.focus();return}ut={lng:it,lat:It,crs:"GCJ02",confirmed:!0,confirmedAt:new Date().toISOString()}}try{await t.updateProject?.(u,{name:B,city:K,address:pe,location:ut}),Ve(),at=`已保存项目「${B||"当前项目"}」信息。`,await xt()}catch(it){k=qt(it),M()}}),e.querySelector("[data-upload-proj]")?.addEventListener("change",async s=>{const i=s.currentTarget,u=i.dataset.uploadProj,b=i.files?.[0];if(!(!u||!b))try{const B=await za(b,1400,.82);await t.updateProject?.(u,{imageUrl:B}),at=`已更新项目封面图（${b.name}）。`,await xt()}catch(B){k=qt(B),M()}}),e.querySelector("[data-delete-proj]")?.addEventListener("click",s=>{const i=s.currentTarget.dataset.deleteProj,u=q.projects.find(b=>b.id===i);!i||!u||(Ve(),Tt={title:`删除项目「${u.name}」`,body:"将同时移除该项目下的全部楼宇、楼层与功能区配置，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_project",projectId:i}},M())});const yt=e.querySelector("[data-create-bld]");yt&&yl(yt),yt?.addEventListener("submit",async s=>{s.preventDefault();const i=s.currentTarget,u=i.dataset.createBld;if(Ke||$t||!u||u!==ie||!l.scope.canEditDeployment||!t.createBuildingWithFloors||!i.reportValidity())return;const b=Ro(i),B=On(b);if(!b.name||!b.floorMode||!B.ok)return;Pe=b,We??=crypto.randomUUID(),Ke=!0,i.setAttribute("aria-busy","true");const K=i.querySelector('button[type="submit"]');K&&(K.disabled=!0);let pe;try{pe=await t.createBuildingWithFloors({requestId:We,projectId:u,name:b.name,managedFloorMode:b.floorMode,aboveFloors:B.aboveFloors,belowFloors:B.belowFloors,hasRoof:B.hasRoof,areaSqm:b.area?Number(b.area):null,imageUrl:Oe??void 0,floors:B.floors.map(et=>({...et,areaSqm:et.kind==="above"&&b.stdFloorArea?Number(b.stdFloorArea):null}))})}catch(et){k=qt(et),M();return}finally{Ke=!1}Ve(),qa(),fe=pe.building.id;const ot=pe.floors.length===1?pe.floors[0]:void 0;x=ot?.id??"",S=ot?"floor":"building",g="zones",C="all",ee="",at=ot?`已创建「${pe.building.name}」，请上传 ${ot.name} 底图。`:`已创建「${pe.building.name}」及 ${pe.floors.length} 个楼层。`,je={selector:"[data-project-location-current]"};try{await xt()}catch{Ct="楼宇已保存。页面加载失败，请刷新后继续配置。",M()}}),e.querySelector("[data-save-building]")?.addEventListener("submit",async s=>{s.preventDefault();const i=s.currentTarget,u=i.dataset.saveBuilding,b=q.buildings.find(It=>It.id===u);if(!b)return;const B=new FormData(i),K=String(B.get("bName")??"").trim()||b.name,pe=String(B.get("bArea")??"").trim(),ot=b.managedFloorMode==="selected",et=ot?b.aboveFloors:Number(B.get("bAbove")??b.aboveFloors),ut=ot?b.belowFloors:Number(B.get("bBelow")??b.belowFloors),it=ot?b.hasRoof:B.has("bRoof");try{await t.upsertBuilding?.({id:u,projectId:b.projectId,name:K,aboveFloors:et,belowFloors:ut,hasRoof:it,areaSqm:pe?Number(pe):null}),Ve(),at=`已保存楼宇「${K}」参数。`,await xt()}catch(It){pt(It),M()}}),e.querySelector("[data-delete-building]")?.addEventListener("click",s=>{const i=s.currentTarget.dataset.deleteBuilding,u=q.buildings.find(b=>b.id===i);!i||!u||(Ve(),Tt={title:`删除楼宇「${u.name}」`,body:"将同步删除该楼宇下的全部楼层底图与功能区配置，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_building",buildingId:i}},M())}),e.querySelector("[data-upload-bld]")?.addEventListener("change",async s=>{const i=s.currentTarget,u=i.dataset.uploadBld,b=i.files?.[0],B=q.buildings.find(K=>K.id===u);if(!(!u||!b||!B))try{const K=await za(b,1200,.84);await t.upsertBuilding?.({id:B.id,projectId:B.projectId,name:B.name,aboveFloors:B.aboveFloors,belowFloors:B.belowFloors,hasRoof:B.hasRoof,areaSqm:B.areaSqm,imageUrl:K}),at=`已更新「${B.name}」外观图（${b.name}）。`,await xt()}catch(K){k=qt(K),M()}}),e.querySelectorAll("[data-fill-missing-floors]").forEach(s=>{s.addEventListener("click",async i=>{i.stopPropagation(),Ge=!1;const u=s.dataset.fillMissingFloors;if(u)try{const b=await $s(u);Ft(b>0?`已自动补齐 ${b} 个楼层。`:"当前楼宇楼层已完整。"),await xt()}catch(b){pt(b),M()}})}),e.querySelector("[data-create-floor]")?.addEventListener("submit",async s=>{s.preventDefault();const i=s.currentTarget,u=i.dataset.createFloor,b=new FormData(i),B=String(b.get("fName")??"").trim().toUpperCase(),K=String(b.get("fArea")??"").trim();if(Mt={name:B,area:K},!B)return;const pe=Sa(B)??B;if(Xt(u).some(It=>(Sa(It.name)??It.name.toUpperCase())===pe)){k=`楼层「${B}」已存在，请使用其他名称。`,M(),e.querySelector('[data-create-floor] input[name="fName"]')?.focus();return}const et=En(B),ut=et>=999?"roof":et<0?"below":"above",it=et>=999?99:et||1;try{const It=await t.upsertFloor?.({buildingId:u,kind:ut,level:it,name:B,areaSqm:K?Number(K):null});Ve(),It&&(x=It.id),at=`已新增楼层「${B}」，可继续添加楼层或点击行内「配置」进入单层底图工作台。`,await xt()}catch(It){k=qt(It),M()}}),e.querySelector("[data-save-floor]")?.addEventListener("submit",async s=>{s.preventDefault();const i=s.currentTarget,u=i.dataset.saveFloor,b=q.floors.find(Wt=>Wt.id===u);if(!b)return;const B=new FormData(i),K=String(B.get("fName")??"").trim()||b.name,pe=String(B.get("fArea")??"").trim(),ot=Sa(K)??K.toUpperCase();if(Xt(b.buildingId).some(Wt=>Wt.id!==b.id&&(Sa(Wt.name)??Wt.name.toUpperCase())===ot)){Ct=`楼层「${K}」已存在，请避免重复命名。`,M();return}const ut=En(K),it=ut>=999?"roof":ut<0?"below":"above",It=ut>=999?99:ut||b.level;try{await t.upsertFloor?.({id:b.id,buildingId:b.buildingId,kind:it,level:It,name:K,areaSqm:pe?Number(pe):null}),at=`已保存楼层「${K}」属性。`,await xt()}catch(Wt){pt(Wt),M()}}),e.querySelector("[data-delete-floor]")?.addEventListener("click",s=>{const i=s.currentTarget.dataset.deleteFloor,u=q.floors.find(b=>b.id===i);!i||!u||(Ve(),Tt={title:`删除楼层「${u.name}」`,body:"将同时移除本层的平面底图与功能区划分，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_floor",floorId:i}},M())});async function ht(s,i){const u=q.floors.find(b=>b.id===s);if(u)try{const b=await za(i,1800,.84);await t.upsertFloor?.({id:u.id,buildingId:u.buildingId,kind:u.kind,level:u.level,name:u.name,areaSqm:u.areaSqm,expectedPlanVersion:u.plan?.planVersion??0,planImageUrl:b}),P?.floorId===u.id&&(P=null),Ft(`已更新「${u.name}」平面底图（${i.name}）。`),await xt()}catch(b){pt(b),M()}}e.querySelectorAll("[data-upload-floor]").forEach(s=>{s.addEventListener("change",()=>{const i=s.dataset.uploadFloor,u=s.files?.[0];i&&u&&ht(i,u)})});const Ne=e.querySelector("[data-single-floor-drop]");Ne&&l.scope.canEditDeployment&&d.spatial&&(Ne.addEventListener("dragover",s=>{s.preventDefault(),Ne.classList.add("is-drop-active")}),Ne.addEventListener("dragleave",()=>{Ne.classList.remove("is-drop-active")}),Ne.addEventListener("drop",s=>{s.preventDefault(),Ne.classList.remove("is-drop-active");const i=Ne.dataset.singleFloorDrop,u=Array.from(s.dataTransfer?.files??[]).find(b=>b.type.startsWith("image/"));i&&u&&ht(i,u)})),e.querySelector("[data-clear-floor-plan]")?.addEventListener("click",s=>{const i=s.currentTarget.dataset.clearFloorPlan,u=q.floors.find(b=>b.id===i);!i||!u||(Ve(),Tt={title:`清空「${u.name}」平面底图`,body:"清空后本层将回到无图状态（不会删除已绑定的设备物理安装记录）。确认清空吗？",confirmLabel:"确认清空",danger:!0,action:{kind:"clear_floor_plan",floorId:i}},M())}),e.querySelectorAll("[data-open-lightbox]").forEach(s=>{s.addEventListener("click",i=>{i.stopPropagation();const u=s.dataset.lbTitle??"平面底图预览",b=s.dataset.lbSrc??"";b&&(la={title:u,imageUrl:b},M())})}),e.querySelector("[data-close-lightbox]")?.addEventListener("click",()=>{la=null,M()}),e.querySelector("[data-lightbox-scrim]")?.addEventListener("click",s=>{s.target===s.currentTarget&&(la=null,M())});function Qe(s,i){if(!s||i.length===0)return;const u=Xt(s),b=new Map;u.forEach(B=>{const K=Sa(B.name)??B.name.toUpperCase();b.set(K,b.has(K)?null:B)}),!ha&&(Ht.push(...i.map(B=>{const K=Sa(B.name),pe=K?b.get(K):void 0;return{id:crypto.randomUUID(),file:B,matchedFloorId:pe?.id??null,error:B.type&&!B.type.startsWith("image/")?"文件不是图片，请移除后选择楼层图":void 0}})),k="",oa=!0,M())}e.querySelector("[data-batch-upload-floors]")?.addEventListener("change",s=>{const i=s.currentTarget;Qe(i.dataset.batchUploadFloors??"",Array.from(i.files??[]))});const Ze=e.querySelector("[data-batch-dropzone]");Ze&&l.scope.canEditDeployment&&d.spatial&&(Ze.addEventListener("dragover",s=>{s.preventDefault(),Xa||(Xa=!0,Ze.style.borderColor="var(--pacom-accent-solid)",Ze.style.background="var(--pacom-accent-soft)")}),Ze.addEventListener("dragleave",()=>{Xa=!1,Ze.style.borderColor="",Ze.style.background=""}),Ze.addEventListener("drop",s=>{s.preventDefault(),Xa=!1;const i=Array.from(s.dataTransfer?.files??[]);Qe(Ze.dataset.batchDropzone??"",i)})),e.querySelectorAll("[data-batch-override-floor]").forEach(s=>{s.addEventListener("change",()=>{const i=Ht.find(u=>u.id===s.dataset.batchOverrideFloor);i&&(i.matchedFloorId=s.value||null,M())})}),e.querySelector("[data-cancel-batch-upload]")?.addEventListener("click",()=>{Ht=[],M()}),e.querySelectorAll("[data-remove-batch-file]").forEach(s=>{s.onclick=()=>{ha||(Ht=Ht.filter(i=>i.id!==s.dataset.removeBatchFile),M())}}),e.querySelector("[data-confirm-batch-upload]")?.addEventListener("click",async()=>{if(ha||!l.scope.canEditDeployment||!t.upsertFloor)return;const s=Xt(fe);if(!Ko(Ht,s).ready){k="请逐张选择不同的目标楼层，或移除不需要的文件。",M();return}const i=[...Ht];ha=!0,k="",M();for(const u of i){const b=s.find(B=>B.id===u.matchedFloorId);try{if(!l.scope.allowedFloorIds.includes(b.id))throw new Error("当前账号无法更换该楼层图纸");const B=await za(u.file,1800,.84);await t.upsertFloor({id:b.id,buildingId:b.buildingId,kind:b.kind,level:b.level,name:b.name,areaSqm:b.areaSqm,expectedPlanVersion:b.plan?.planVersion??0,planImageUrl:B}),Ht=Ht.filter(K=>K.id!==u.id),Ja.push(`${u.file.name} → ${b.name}`),P?.floorId===b.id&&(P=null)}catch(B){u.error=qt(B)}}ha=!1,Ht.length?k="以下文件未导入。成功文件已单独记录，重试只处理剩余文件。":(at=`已导入 ${Ja.length} 张底图：${Ja.join("、")}。`,Ve()),await xt(),oa||uo()}),e.querySelectorAll("[data-apply-zone-tpl]").forEach(s=>{s.addEventListener("click",async()=>{const i=Qo.find(b=>b.key===s.dataset.applyZoneTpl),u=q.floors.find(b=>b.id===s.dataset.tplFloor);if(!(!i||!u))try{for(const b of i.items)await t.upsertZone?.({floorId:u.id,name:`${u.name} ${b.suffix}`,category:b.category});at=`已按「${i.label}」模板为 ${u.name} 创建 ${i.items.length} 个功能区。`,await xt()}catch(b){pt(b),M()}})}),e.querySelector("[data-attach-doc]")?.addEventListener("change",async s=>{const i=s.currentTarget,u=i.dataset.attachDoc,b=i.files?.[0],B=q.floors.find(pe=>pe.id===u);if(!u||!b||!B||!t.attachFloorDoc)return;const K=b.size>=1024*1024?`${(b.size/(1024*1024)).toFixed(1)} MB`:`${Math.max(1,Math.round(b.size/1024))} KB`;try{if(!b.size||b.size>4*1024*1024)throw new Error("请选择非空且不超过 4 MB 的工程资料。");const pe=await ts(b);await t.attachFloorDoc({floorId:u,name:b.name,category:dl(b.name),boundScope:`${B.name} ｜ 工程资料`,planVersion:B.plan?.planVersion,updatedAt:new Date().toISOString().slice(0,10),size:K,fileUrl:pe,mimeType:b.type||void 0}),at=`已为 ${B.name} 关联文档「${b.name}」。`,await ft(),M()}catch(pe){pt(pe),M()}}),e.querySelectorAll("[data-doc-category]").forEach(s=>{s.addEventListener("change",async()=>{const i=s.dataset.docCategory;if(!(!i||!t.updateFloorDocCategory))try{await t.updateFloorDocCategory(i,s.value),at=`已更新资料分类为「${s.value}」。`,await ft(),M()}catch(u){pt(u),M()}})}),e.querySelectorAll("[data-del-doc]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.delDoc,u=Le.find(b=>b.id===i);!i||!u||(Ve(),Tt={title:`移除工程资料「${u.name}」`,body:"移除后将不再在此楼层的工程资料列表中显示，确认移除吗？",confirmLabel:"确认移除",danger:!0,action:{kind:"delete_doc",docId:i}},M())})}),e.querySelectorAll("[data-preview-doc]").forEach(s=>{s.addEventListener("click",async()=>{const i=Le.find(b=>b.id===s.dataset.previewDoc);if(!i)return;let u=i.fileUrl;if(t.getFloorDocContent)try{if(u=(await t.getFloorDocContent(i.id)).fileUrl,!u||!/^data:[\w.+/-]*;base64,/i.test(u))throw new Error("附件内容不可用，请重新打开资料。");if(x!==i.floorId||!Le.some(b=>b.id===i.id))return}catch(b){pt(b),M();return}if(u&&(i.mimeType?.startsWith("image/")||/\.(png|jpe?g|webp|gif)$/i.test(i.name))){la={title:i.name,imageUrl:u},M();return}if(u){const b=document.createElement("a");b.href=u,b.download=i.name,b.target="_blank",b.rel="noopener noreferrer",b.click(),at=`已打开 / 下载工程附件「${i.name}」。`,M();return}at=`「${i.name}」（${i.category} ｜ ${i.size} ｜ 更新于 ${i.updatedAt}）为演示示例目录项，上传本地文件后可直接预览或下载。`,M()})}),e.querySelector("[data-add-zone]")?.addEventListener("submit",async s=>{s.preventDefault();const i=s.currentTarget.dataset.addZone,u=new FormData(s.currentTarget),b=String(u.get("zoneName")??"").trim(),B=String(u.get("zoneCat")??"office");if(b)try{await t.upsertZone?.({floorId:i,name:b,category:B}),at=`已添加功能区「${b}」。`,await xt()}catch(K){pt(K),M()}}),e.querySelectorAll("[data-zone-list-draw]").forEach(s=>{s.addEventListener("click",()=>{const i=q.floors.find(b=>b.id===x),u=q.zones.find(b=>b.id===s.dataset.zoneListDraw&&b.floorId===x);!i||!u||!Wn(i).canWrite(u.id)||(p.open(i,u),M(),e.querySelector("[data-zone-name], [data-zone-reload]")?.focus())})}),e.querySelectorAll("[data-edit-zone]").forEach(s=>{s.addEventListener("click",()=>{z=s.dataset.editZone??null,M()})}),e.querySelector("[data-cancel-edit-zone]")?.addEventListener("click",()=>{z=null,M()}),e.querySelector("[data-save-edit-zone]")?.addEventListener("submit",async s=>{s.preventDefault();const i=s.currentTarget,u=new FormData(i),b=String(u.get("zName")??"").trim(),B=String(u.get("zCat")??"office");if(b)try{await t.upsertZone?.({id:i.dataset.saveEditZone,floorId:i.dataset.zoneFloor,name:b,category:B,expectedRevision:q.zones.find(K=>K.id===i.dataset.saveEditZone)?.revision??0}),z=null,at=`已更新功能区「${b}」。`,await xt()}catch(K){pt(K),M()}}),e.querySelectorAll("[data-del-zone]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.delZone,u=q.zones.find(b=>b.id===i);u&&ho(u)})}),e.querySelectorAll("[data-open-copy-zones]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.openCopyZones??null;Ve(),en=i,sa=new Set,M()})}),e.querySelectorAll("[data-copy-preset]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.copyPreset,u=Xt(fe).filter(b=>b.id!==en);i==="empty"?sa=new Set(u.filter(b=>b.kind==="above"&&q.zones.filter(B=>B.floorId===b.id).length===0).map(b=>b.id)):i==="above"?sa=new Set(u.filter(b=>b.kind==="above").map(b=>b.id)):sa.clear(),M()})}),e.querySelectorAll("[data-copy-target-floor]").forEach(s=>{s.addEventListener("change",()=>{const i=s.dataset.copyTargetFloor;i&&(s.checked?sa.add(i):sa.delete(i),M())})}),e.querySelector("[data-confirm-copy-zones]")?.addEventListener("click",async s=>{const i=s.currentTarget.dataset.confirmCopyZones,u=Array.from(sa);if(!(!i||u.length===0))try{const b=await t.copyZonesToFloors?.(i,u)??0;Ve(),sa.clear(),at=`已将当前层功能区复用至 ${u.length} 个目标楼层（共新增 ${b} 个功能区）。`,await xt()}catch(b){pt(b),M()}}),e.querySelectorAll("[data-scrubber-floor]").forEach(s=>{s.addEventListener("click",async()=>{const i=s.dataset.scrubberFloor;i&&(Jt(i),await ft(),M(),e.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0}))})}),e.querySelector("[data-compact-search]")?.addEventListener("click",()=>{nt=!0,M(),e.querySelector("[data-dep-canvas-search]")?.focus()});const Ce=e.querySelector("[data-dep-canvas-search]");Ce?.addEventListener("focus",()=>{nt||(nt=!0,M(),e.querySelector("[data-dep-canvas-search]")?.focus())}),Ce?.addEventListener("input",s=>{oe=s.currentTarget.value,nt=!0,M();const i=e.querySelector("[data-dep-canvas-search]");i&&(i.focus(),i.setSelectionRange(oe.length,oe.length))}),e.querySelector("[data-toggle-hud-pool]")?.addEventListener("click",()=>{nt=!nt,M()}),e.querySelector("[data-close-hud-pool]")?.addEventListener("click",()=>{nt=!1,M();const s=e.querySelector("[data-compact-search]");(s?.getClientRects().length?s:e.querySelector("[data-toggle-hud-pool]"))?.focus()}),e.querySelectorAll("[data-dev-filter]").forEach(s=>{s.addEventListener("click",()=>{ze=s.dataset.devFilter??"all",M()})}),e.querySelectorAll("[data-brush]").forEach(s=>{s.addEventListener("click",()=>{H=s.dataset.brush??"device",M()})}),e.querySelectorAll("[data-dep-zoom]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.depZoom;i==="in"?zt=Math.min(2.6,Number((zt+.2).toFixed(2))):i==="out"?zt=Math.max(.6,Number((zt-.2).toFixed(2))):(zt=1,Ut=0,Rt=0),wn()})});const ct=e.querySelector('[data-role="dep-stage"]');if(ct&&!wt){let s=!1,i=0,u=0,b=0,B=0;ct.addEventListener("pointerdown",pe=>{pe.target?.closest("button, input, select, .pacom-hud-search-wrap, .dep-canvas-mode-pill, .dep-canvas-toast")||(s=!0,i=pe.clientX,u=pe.clientY,b=Ut,B=Rt,ct.classList.add("is-panning"),ct.setPointerCapture?.(pe.pointerId))}),ct.addEventListener("pointermove",pe=>{s&&(Ut=b+(pe.clientX-i),Rt=B+(pe.clientY-u),wn())});const K=()=>{s&&(s=!1,ct.classList.remove("is-panning"))};ct.addEventListener("pointerup",K),ct.addEventListener("pointercancel",K),ct.addEventListener("wheel",pe=>{pe.preventDefault();const ot=pe.deltaY<0?.12:-.12;zt=Math.max(.6,Math.min(2.6,Number((zt+ot).toFixed(2)))),wn()},{passive:!1}),ct.addEventListener("dblclick",pe=>{pe.target?.closest("button")||(zt=1,Ut=0,Rt=0,wn())})}e.querySelectorAll("[data-drag-pin]").forEach(s=>{s.addEventListener("pointerdown",i=>{if(i.button!==0||wt||H!=="device"||!l.scope.canEditDeployment)return;const u=e.querySelector('[data-role="deploy-plan"]');if(!u)return;const b=s.dataset.dragPin,B=s.style.left,K=s.style.top,pe=i.clientX,ot=i.clientY;let et=!1,ut=.5,it=.5;const It=Zt=>{const wa=Math.hypot(Zt.clientX-pe,Zt.clientY-ot);if(!et&&wa<5)return;et=!0,s.classList.add("is-dragging");const Ba=u.getBoundingClientRect();ut=Math.max(.02,Math.min(.98,(Zt.clientX-Ba.left)/Ba.width)),it=Math.max(.02,Math.min(.98,(Zt.clientY-Ba.top)/Ba.height)),s.style.left=`${(ut*100).toFixed(2)}%`,s.style.top=`${(it*100).toFixed(2)}%`},Wt=()=>{window.removeEventListener("pointermove",It),window.removeEventListener("pointerup",xo),window.removeEventListener("pointercancel",ua),s.classList.remove("is-dragging")},ua=()=>{Wt(),s.style.left=B,s.style.top=K},xo=async()=>{if(Wt(),!et)return;N=!0,window.setTimeout(()=>{N=!1},120);const Zt=J.find(wa=>wa.id===b);if(Zt){if(Zt.planPoint&&Math.abs(Zt.planPoint.x-ut)<.001&&Math.abs(Zt.planPoint.y-it)<.001){s.style.left=B,s.style.top=K;return}try{const wa=q.floors.find(Ba=>Ba.id===x)?.plan?.planVersion??1;await t.updateDevicePlanPoint({deviceId:Zt.id,floorId:x,planVersion:wa,x:ut,y:it,expectedVersion:Zt.version}),Ft(`已拖拽微调「${Zt.name}」坐标（硬件绑定与物理复核保持不变）。`),await ft(),M()}catch(wa){s.style.left=B,s.style.top=K,pt(wa),M()}}};window.addEventListener("pointermove",It),window.addEventListener("pointerup",xo),window.addEventListener("pointercancel",ua)})}),e.querySelector("[data-list-search]")?.addEventListener("input",s=>{aa=s.currentTarget.value,M();const i=e.querySelector("[data-list-search]");i&&(i.focus(),i.setSelectionRange(aa.length,aa.length))}),e.querySelector("[data-list-filter]")?.addEventListener("change",s=>{kt=s.currentTarget.value??"all",M()}),e.querySelector("[data-list-cat-filter]")?.addEventListener("change",s=>{Yt=s.currentTarget.value??"all",M()}),e.querySelector("[data-clear-list-filter]")?.addEventListener("click",()=>{aa="",kt="all",Yt="all",M()}),e.querySelectorAll("[data-refresh-dep]").forEach(s=>{s.addEventListener("click",async()=>{await xt(),e.querySelector("[data-refresh-dep]")?.focus({preventScroll:!0})})}),e.querySelector("[data-create-dev]")?.addEventListener("submit",async s=>{if(s.preventDefault(),!t.createDeploymentDevice)return;const i=new FormData(s.currentTarget),u=String(i.get("devName")??"").trim(),b=String(i.get("devPreset")??"sensor"),B=String(i.get("devZone")??"")||null,K=eo.find(pe=>pe.key===b)??eo[0];if(!(!u||!x))try{const pe=await t.createDeploymentDevice({projectId:ie,buildingId:fe,floorId:x,logicalZoneId:B,name:u,category:K.category,defaultProxy:K.defaultProxy,defaultRelay:K.defaultRelay});Ve(),re=pe.id,tt=!0,lt="binding",vt=!1;const ot=!!q.floors.find(et=>et.id===x)?.plan;wt=w==="device_marking"&&ot,!ot&&w==="device_marking"&&(nt=!0),Ft(wt?`已新增「${u}」（待入网 ｜ 未标记），请点击平面图落点。`:`已新增「${u}」（待入网 ｜ 未标记，${K.hint}）。`),await ft(),_t(J.find(et=>et.id===pe.id)),M()}catch(pe){k=qt(pe),M()}}),e.querySelectorAll("[data-pick-dev]").forEach(s=>{s.addEventListener("click",i=>{if(i.stopPropagation(),N)return;re=s.dataset.pickDev??null,tt=!0,lt="binding",vt=!1;const u=J.find(b=>b.id===re);_t(u),M()})}),e.querySelectorAll("[data-open-dev-drawer]").forEach(s=>{s.addEventListener("click",i=>{if(i.target?.closest("button"))return;re=s.dataset.openDevDrawer??null,tt=!0,lt="binding",vt=!1;const u=J.find(b=>b.id===re);_t(u),M()})}),e.querySelectorAll("[data-open-dev-params]").forEach(s=>{s.addEventListener("click",i=>{i.stopPropagation(),Zn="more",re=s.dataset.openDevParams??null,tt=!0,lt="params",vt=!1;const u=J.find(b=>b.id===re);_t(u),M()})}),e.querySelectorAll("[data-quick-verify-dev]").forEach(s=>{s.addEventListener("click",async i=>{i.stopPropagation();const u=J.find(b=>b.id===s.dataset.quickVerifyDev);if(!(!u||!u.hardwareBinding))try{await t.updateDeviceHardwareBinding({deviceId:u.id,gatewayId:u.hardwareBinding.gatewayId,protocol:u.hardwareBinding.protocol,networkAddress:u.hardwareBinding.networkAddress,portOrChannel:u.hardwareBinding.portOrChannel,modbusUnitId:u.hardwareBinding.modbusUnitId,physicalInstalled:!0,expectedVersion:u.version}),at=`已完成「${u.name}」现场物理安装一键复核。`,await ft(),re===u.id&&_t(J.find(b=>b.id===u.id)),M()}catch(b){pt(b),M()}})}),e.querySelectorAll("[data-toggle-edit-dev-meta]").forEach(s=>{s.addEventListener("click",()=>{vt=!vt,M()})}),e.querySelector("[data-save-dev-meta]")?.addEventListener("submit",async s=>{if(s.preventDefault(),!t.updateDeploymentDevice)return;const i=s.currentTarget,u=i.dataset.saveDevMeta,b=new FormData(i),B=String(b.get("editDevName")??"").trim(),K=String(b.get("editDevZone")??"")||null;if(B)try{await t.updateDeploymentDevice(u,{name:B,logicalZoneId:K}),vt=!1,at=`已更新设备基础信息「${B}」。`,await ft(),M()}catch(pe){pt(pe),M()}}),e.querySelector("[data-del-dev]")?.addEventListener("click",s=>{const i=s.currentTarget.dataset.delDev,u=J.find(b=>b.id===i);!i||!u||(Ve(),Tt={title:`删除设备「${u.name}」`,body:"将同步移除该设备的平面坐标、硬件绑定、关联灯点及分组成员引用，此操作不可撤销。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_device",deviceId:i}},M())}),e.querySelector("[data-open-plan-swap-review]")?.addEventListener("click",s=>{const i=s.currentTarget.dataset.openPlanSwapReview??x;Ve(),hn=i,M()}),e.querySelector("[data-clear-plan-alert]")?.addEventListener("click",async s=>{const i=s.currentTarget.dataset.clearPlanAlert;if(!(!i||!t.clearPlanChangeAlert))try{const u=ve[i];if(!u||i!==x)return;await t.clearPlanChangeAlert(i,{expectedPlanVersion:u.currentVersion,devices:J.filter(b=>b.floorId===i&&b.planPoint).map(b=>({deviceId:b.id,version:b.version})),lightMarkers:ge.filter(b=>b.floorId===i).map(({id:b,x:B,y:K})=>({id:b,x:B,y:K}))}),await ft(),delete ve[i],Ve(),Ft("已确认换图后的设备点位无误，请前往「交付验收」重新执行全层自检后方可冻结新版本。"),M()}catch(u){pt(u),M()}}),e.querySelectorAll("[data-drawer-tab]").forEach(s=>{s.addEventListener("click",()=>{lt=s.dataset.drawerTab??"binding",M()})}),e.querySelector("[data-close-sel]")?.addEventListener("click",wo),e.querySelectorAll("[data-toggle-place]").forEach(s=>{s.addEventListener("click",()=>{w!=="device_marking"?(w="device_marking",wt=!0):wt=!wt,M()})}),e.querySelectorAll("[data-binding-field]").forEach(s=>{const i=()=>{const u=J.find(B=>B.id===re);if(!u||((!dt||dt.deviceId!==u.id)&&_t(u),!dt))return;const b=s.dataset.bindingField;if(b==="protocol"?dt.protocol=s.value:b==="gatewayId"?dt.gatewayId=s.value:b==="networkAddress"?dt.networkAddress=s.value:b==="portOrChannel"?dt.portOrChannel=s.value:b==="modbusUnitId"&&(dt.modbusUnitId=s.value),b==="protocol"){const B=e.querySelector("[data-modbus-unit]");B&&(B.hidden=!s.value.startsWith("modbus_"))}Xe.set(u.id,{draft:{...dt},version:Xe.get(u.id)?.version??u.version})};s.addEventListener("input",i),s.addEventListener("change",i)}),e.querySelector("[data-toggle-phys]")?.addEventListener("click",()=>{const s=J.find(i=>i.id===re);s&&((!dt||dt.deviceId!==s.id)&&_t(s),dt&&(dt.physicalInstalled=!dt.physicalInstalled,Xe.set(s.id,{draft:{...dt},version:Xe.get(s.id)?.version??s.version})),M())}),e.querySelectorAll("[data-ping-dev]").forEach(s=>{s.addEventListener("click",i=>{i.stopPropagation();const u=J.find(b=>b.id===s.dataset.pingDev);u&&Da("identify",u.id,[u.id],u.floorId)})}),e.querySelector("[data-add-light-marker]")?.addEventListener("click",async s=>{if(!t.addLightMarker)return;const i=s.currentTarget.dataset.addLightMarker,u=ge.filter(b=>b.deviceId===i).length+1;try{await t.addLightMarker({deviceId:i,floorId:x,channel:`回路 ${u}`,label:`照明点位 ${u}`,x:Math.min(.86,.35+u*.1),y:.42}),H="light_marker",Ft(`已新增「回路 ${u}」可视化灯点。`),await ft(),M()}catch(b){pt(b),M()}}),e.querySelectorAll("[data-del-light-marker]").forEach(s=>{s.addEventListener("click",async()=>{if(!t.deleteLightMarker)return;const i=s.dataset.delLightMarker;if(i)try{await t.deleteLightMarker(i),await ft(),M()}catch(u){pt(u),M()}})}),e.querySelectorAll("[data-toggle-mesh-role]").forEach(s=>{s.addEventListener("click",async()=>{if(!t.updateMeshRole)return;const i=s.dataset.meshDev,u=s.dataset.toggleMeshRole,b=ue[i]??{proxy:!1,relay:!1,meshUuid:es(x)};try{await t.updateMeshRole(i,x,{[u]:!b[u]}),P?.floorId===x&&(P=null),Ft(`已更新节点 ${u.toUpperCase()} 状态，请前往「设备网络」重新同步边缘。`),await ft(),M()}catch(B){pt(B),M()}})}),e.querySelector('[data-role="deploy-plan"]')?.addEventListener("click",async s=>{if(N)return;const i=J.find(K=>K.id===re),u=s.currentTarget.getBoundingClientRect(),b=Math.max(.02,Math.min(.98,(s.clientX-u.left)/u.width)),B=Math.max(.02,Math.min(.98,(s.clientY-u.top)/u.height));if(wt&&i){try{const K=q.floors.find(pe=>pe.id===x)?.plan?.planVersion??1;await t.updateDevicePlanPoint({deviceId:i.id,floorId:x,planVersion:K,x:b,y:B,expectedVersion:i.version}),wt=!1,Ft(`已更新「${i.name}」图上坐标（硬件绑定与物理复核保持不变）。`),await ft(),M()}catch(K){pt(K),M()}return}if(H==="light_marker"&&i?.category==="lighting"&&l.scope.canEditDeployment&&t.addLightMarker){const K=ge.filter(pe=>pe.deviceId===i.id).length+1;try{await t.addLightMarker({deviceId:i.id,floorId:x,channel:`回路 ${K}`,label:`灯点 ${K}`,x:Number(b.toFixed(4)),y:Number(B.toFixed(4))}),Ft(`已为「${i.name}」布置「回路 ${K}」可视化灯点。`),await ft(),M()}catch(pe){pt(pe),M()}}}),e.querySelector("[data-discard-binding]")?.addEventListener("click",async()=>{const s=re;s&&(Xe.delete(s),await ft(),_t(J.find(i=>i.id===s)),M(),e.querySelector('[data-binding-field="networkAddress"]')?.focus())}),e.querySelector('[data-role="binding-form"]')?.addEventListener("submit",async s=>{s.preventDefault();const i=J.find(pe=>pe.id===re);if(!i)return;const u=new FormData(s.currentTarget),b=String(u.get("gatewayId")??"").trim(),B=String(u.get("networkAddress")??"").trim(),K=String(u.get("portOrChannel")??"").trim();if(i.category!=="gateway"&&!b){Ct="请先为本层登记并选择所属上游网关，再保存硬件绑定。",M();return}if(!B){Ct="请填写设备网络地址或通信主题后再保存硬件绑定。",M();return}try{await t.updateDeviceHardwareBinding({deviceId:i.id,gatewayId:i.category==="gateway"?i.id:b,protocol:String(u.get("protocol")),networkAddress:B,portOrChannel:K,modbusUnitId:String(u.get("protocol")).startsWith("modbus_")&&u.get("modbusUnitId")?Number(u.get("modbusUnitId")):void 0,physicalInstalled:dt?.deviceId===i.id?dt.physicalInstalled:i.physicalInstalled,expectedVersion:Xe.get(i.id)?.version??i.version}),Xe.delete(i.id),Ct="",P?.floorId===x&&(P=null),Ft(`已保存「${i.name}」硬件绑定与物理复核状态。`),await ft(),re===i.id&&_t(J.find(pe=>pe.id===i.id)),M()}catch(pe){pt(pe),M()}}),e.querySelector("[data-save-dev-params]")?.addEventListener("submit",async s=>{if(s.preventDefault(),!t.saveDeviceParams)return;const i=s.currentTarget,u=i.dataset.saveDevParams,b=i.dataset.devCat??"sensor",B=new FormData(i),K=Re.get(u)??{offDelayMin:15,restoreMin:30,luxOn:280,luxOff:450,coolMinC:22,heatMaxC:26,unoccupiedDelayMin:20,minCycleMin:5,heartbeatSec:30,offlineHoldMin:120,cacheFlushSec:60,pollSec:15,ctRatio:1,demandWindowMin:15},pe={...K};b==="hvac"?(pe.coolMinC=Number(B.get("coolMinC")??K.coolMinC??22),pe.heatMaxC=Number(B.get("heatMaxC")??K.heatMaxC??26),pe.unoccupiedDelayMin=Number(B.get("unoccupiedDelayMin")??K.unoccupiedDelayMin??20),pe.minCycleMin=Number(B.get("minCycleMin")??K.minCycleMin??5)):b==="gateway"?(pe.heartbeatSec=Number(B.get("heartbeatSec")??K.heartbeatSec??30),pe.offlineHoldMin=Number(B.get("offlineHoldMin")??K.offlineHoldMin??120),pe.cacheFlushSec=Number(B.get("cacheFlushSec")??K.cacheFlushSec??60)):b==="meter"?(pe.pollSec=Number(B.get("pollSec")??K.pollSec??15),pe.ctRatio=Number(B.get("ctRatio")??K.ctRatio??1),pe.demandWindowMin=Number(B.get("demandWindowMin")??K.demandWindowMin??15)):(pe.offDelayMin=Number(B.get("offDelayMin")??K.offDelayMin),pe.restoreMin=Number(B.get("restoreMin")??K.restoreMin),pe.luxOn=Number(B.get("luxOn")??K.luxOn),pe.luxOff=Number(B.get("luxOff")??K.luxOff));try{await t.saveDeviceParams(u,x,pe),P?.floorId===x&&(P=null),Ft("已保存设备自治参数；原自检凭证已自动失效，请前往「设备网络」重新同步并复检后方可冻结。"),await ft(),M()}catch(ot){pt(ot),M()}}),e.querySelector("[data-ftt-test]")?.addEventListener("click",()=>{const s=J.find(i=>i.id===re);s&&fo(s)}),e.querySelectorAll("[data-ftt-dev]").forEach(s=>{s.addEventListener("click",i=>{i.stopPropagation();const u=J.find(b=>b.id===s.dataset.fttDev);u&&fo(u)})}),e.querySelectorAll("[data-batch-ftt]").forEach(s=>{s.addEventListener("click",()=>void go(x))}),e.querySelectorAll("[data-floor-ftt]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.floorFtt;i&&go(i)})}),e.querySelector("[data-dismiss-ftt]")?.addEventListener("click",()=>{P=null,M()}),e.querySelectorAll("[data-export-inv]").forEach(s=>{s.addEventListener("click",()=>ys())}),e.querySelector("[data-group-select-ls]")?.addEventListener("click",()=>{if(!Lt)return;const s=J.filter(u=>ba(u)&&(u.category==="lighting"||u.category==="sensor")).map(u=>u.id),i=new Set([...Lt.draftMemberIds,...s]);Lt.draftMemberIds=Array.from(i),k="",M()}),e.querySelector("[data-save-group]")?.addEventListener("submit",async s=>{if(s.preventDefault(),!t.upsertDeviceGroup)return;const i=s.currentTarget,u=i.dataset.saveGroup||void 0,b=new FormData(i),B=String(b.get("gName")??"").trim(),K=b.get("gTrack")??"mesh_auto",pe=String(b.get("gType")??"灯光联动组"),ot=Array.from(new Set(b.getAll("gMemberIds").map(ut=>String(ut)).filter(Boolean)));if(!B)return;const et=ot.map(ut=>J.find(it=>it.id===ut)).filter(ut=>!!(ut&&ut.category!=="gateway"));if(K==="mesh_auto"&&pe.includes("灯")&&!et.some(ut=>ut.category==="lighting")){k="端侧灯光联动组至少需勾选 1 台照明执行设备（驱动器 / 开关面板），不可创建仅含网关或传感器的空壳组；可点击上方「一键勾选本层照明与传感」。",M();return}if(et.length===0){k="请至少选择 1 台受控末端或传感器设备，不可创建空壳分组。",M();return}try{await t.upsertDeviceGroup({id:u,track:K,groupType:pe,name:B,floorId:x,includesAdapter:K==="mesh_auto",deviceIds:ot}),Ve(),Ft(`${u?"已更新":"已新建"}${K==="mesh_auto"?"端侧蓝牙 Mesh 自治组":"云端业务分组"}「${B}」（${ot.length} 台成员）。`),await ft(),M()}catch(ut){k=qt(ut),M()}}),e.querySelectorAll("[data-del-group]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.delGroup,u=Fe.find(b=>b.id===i);!i||!u||(Ve(),Tt={title:`删除设备分组「${u.name}」`,body:"删除分组不会移除成员设备，但会解除该群组的批量联动配置。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_group",groupId:i}},M())})}),e.querySelectorAll("[data-test-group]").forEach(s=>{s.addEventListener("click",()=>{const i=Fe.find(b=>b.id===s.dataset.testGroup);if(!i)return;const u=J.filter(b=>i.deviceIds.includes(b.id)&&b.category!=="gateway");u.length&&Da("group_test",i.id,u.map(b=>b.id),x)})}),e.querySelector("[data-run-mesh-check]")?.addEventListener("click",()=>hs()),e.querySelector("[data-clear-mesh-findings]")?.addEventListener("click",()=>{Ka=[],M()}),e.querySelector("[data-sync-edge]")?.addEventListener("click",async()=>{if(!t.syncEdgeGateway||!x){pt("当前未选中可同步的楼层或后端同步接口未就绪。"),M();return}const s=xe.version,i=xe.dirty;try{const u=await t.syncEdgeGateway(x);xe=u,qe[x]=u,!i&&u.version===s?Ft(`本层已是最新边缘基线 v${u.version}（无新增配置变更），已重新校验网关连通。`):(delete Ae[x],P?.floorId===x&&(P=null),Ft(`已将本层配置下发至边缘网关（基线 v${u.version}）；请前往「交付验收」执行新版本全层自检后方可冻结。`)),M()}catch(u){pt(u,{label:"前往设备标记绑定网关 →",nav:"device_marking"}),M()}}),e.querySelectorAll("[data-topo-mode]").forEach(s=>{s.addEventListener("click",()=>{mn=s.dataset.topoMode??"mesh",M()})}),e.querySelectorAll("[data-inventory-view]").forEach(s=>{s.onclick=()=>{Nt=s.dataset.inventoryView==="topology"?"topology":"list",M(),e.querySelector(`[data-inventory-view="${Nt}"]`)?.focus()}});const Ot=e.querySelector("[data-group-search]");Ot?.addEventListener("input",()=>{Kt=Ot.value,M(),e.querySelector("[data-group-search]")?.focus()}),e.querySelectorAll("[data-select-group]").forEach(s=>{s.onclick=()=>{da=s.dataset.selectGroup??null,M(),e.querySelector(`[data-select-group="${CSS.escape(da??"")}"]`)?.focus()}}),e.querySelectorAll("[data-view-binding]").forEach(s=>{s.onclick=()=>{Zn="binding",re=s.dataset.viewBinding??null,tt=!0,lt="binding",_t(J.find(i=>i.id===re)),M()}});async function gt(s,i){const u=[...Se.values()].flat().find(K=>K.id===s);if(!u||!l.scope.allowedFloorIds.includes(u.floorId))return;const b=f,B=w;w=i,Jt(u.floorId),await ft(),!(x!==u.floorId||!J.some(K=>K.id===s))&&(re=s,tt=!0,lt="binding",L={nav:B,label:on[B].title,scope:b,deviceId:s},_t(u),M(),e.querySelector('[data-drawer-tab="binding"]')?.focus({preventScroll:!0}))}e.querySelectorAll("[data-open-scoped-device]").forEach(s=>{s.onclick=()=>{gt(s.dataset.openScopedDevice,"device_list")}}),e.querySelectorAll("[data-topo-jump]").forEach(s=>{s.addEventListener("click",()=>{if(f.level!=="floor"){gt(s.dataset.topoJump,"device_marking");return}re=s.dataset.topoJump??null,tt=!0,lt="binding",vt=!1,L={nav:w,label:on[w].title},w="device_marking";const i=J.find(u=>u.id===re);_t(i),M()})}),e.querySelector("[data-retry-connections]")?.addEventListener("click",async s=>{s.currentTarget.disabled=!0,await ya(),M(),(e.querySelector("[data-retry-connections]")??e.querySelector("[data-conn-status-filter]"))?.focus()}),e.querySelector("[data-inspect-connection]")?.addEventListener("click",s=>{rt=s.currentTarget.dataset.inspectConnection??null,na="attention",Vt="",M(),rt&&e.querySelector(`[data-select-topo-conn="${CSS.escape(rt)}"],[data-expand-conn="${CSS.escape(rt)}"]`)?.focus()}),e.querySelector("[data-toggle-conn-more]")?.addEventListener("click",s=>{s.stopPropagation(),Pt=!Pt,Bt=null,M()}),e.querySelectorAll("[data-toggle-conn-row-menu]").forEach(s=>{s.addEventListener("click",i=>{i.stopPropagation();const u=s.dataset.toggleConnRowMenu??null;Bt=Bt===u?null:u,Pt=!1,M()})}),e.querySelectorAll("[data-select-topo-conn]").forEach(s=>{s.addEventListener("click",()=>{rt=s.dataset.selectTopoConn??null,M()})}),e.querySelectorAll("[data-conn-jump-dev]").forEach(s=>{s.addEventListener("click",async()=>{const i=s.dataset.connJumpDev??null,u=s.dataset.connJumpFloor??"",b=f;u&&Jt(u),re=i,tt=!0,lt="binding",L={nav:"connections",label:"系统接入",scope:b},w="device_list",await ft(),_t(J.find(B=>B.id===i)),M()})}),e.querySelector("[data-req-restart-edge]")?.addEventListener("click",()=>{Pt=!1,Ve(),Tt={title:"确认重启边缘服务",body:"重启将导致当前项目边缘网关通信短暂中断约 5 秒，正在进行的实时采集将自动重连。确认执行重启吗？",confirmLabel:"确认重启",danger:!0,action:{kind:"restart_edge",projectId:ie}},M()}),e.querySelectorAll("[data-conn-view]").forEach(s=>{s.addEventListener("click",()=>{fn=s.dataset.connView??"list",M()})}),e.querySelector("[data-conn-search]")?.addEventListener("input",s=>{Vt=s.currentTarget.value,M();const i=e.querySelector("[data-conn-search]");i&&(i.focus(),i.setSelectionRange(Vt.length,Vt.length))}),e.querySelector("[data-conn-status-filter]")?.addEventListener("change",s=>{na=s.currentTarget.value??"all",M()}),e.querySelector("[data-conn-project]")?.addEventListener("change",s=>{const i=s.currentTarget.value,u=e.querySelector("[data-save-conn]"),b=new FormData(u);Aa={projectId:i,buildingId:"",floorId:"",name:String(b.get("cName")??""),protocol:String(b.get("cProto")??"bacnet_ip"),endpoint:String(b.get("cEndpoint")??"")},M(),e.querySelector("[data-conn-project]")?.focus()}),e.querySelector("[data-conn-bld-select]")?.addEventListener("change",s=>{const i=s.currentTarget.value,u=e.querySelector('[data-save-conn] select[name="cFloor"]');if(!u)return;if(!i){u.disabled=!0,u.innerHTML='<option value="">全项目不限楼层</option>';return}u.disabled=!1;const b=Xt(i);u.innerHTML=`<option value="">整栋 / 不限楼层</option>${b.map(B=>`<option value="${a(B.id)}">${a(B.name)}</option>`).join("")}`}),e.querySelector("[data-save-conn]")?.addEventListener("submit",async s=>{if(s.preventDefault(),!t.upsertConnection)return;const i=s.currentTarget,u=i.dataset.saveConn||void 0,b=new FormData(i),B=String(b.get("cName")??"").trim(),K=String(b.get("cProto")??"bacnet_ip"),pe=String(b.get("cEndpoint")??"").trim(),ot=String(b.get("cBuilding")??"").trim(),et=String(b.get("cFloor")??"").trim(),ut=de.find(it=>it.id===u)?.projectId??String(b.get("cProject")??Aa?.projectId??"");if(Aa={projectId:ut,name:B,buildingId:ot,floorId:et,protocol:K,endpoint:pe},!B||!pe||!q.projects.some(it=>it.id===ut)||ot&&!q.buildings.some(it=>it.id===ot&&it.projectId===ut)||et&&!q.floors.some(it=>it.id===et&&it.buildingId===ot)){k="请选择有效的项目和服务范围。",M();return}try{const it=await t.upsertConnection({id:u,projectId:ut,buildingId:ot,floorId:et,name:B,protocol:K,endpoint:pe});Ve(),Ct="";const It=Pa([it],f,l.scope).length>0;if(at=`已保存通道「${B}」。${Dn[it.status]?.label??""}`,It)Vt="",na="all",rt=it.id;else{const Wt=[q.projects.find(ua=>ua.id===it.projectId)?.name,q.buildings.find(ua=>ua.id===it.buildingId)?.name,q.floors.find(ua=>ua.id===it.floorId)?.name].filter(Boolean).join(" / ");at+=` · 归属 ${Wt}，超出当前查看范围。`}await ya(),M(),It&&e.querySelector(`[data-expand-conn="${CSS.escape(it.id)}"],[data-select-topo-conn="${CSS.escape(it.id)}"]`)?.focus()}catch(it){k=qt(it),M(),e.querySelector('[data-save-conn] input[name="cEndpoint"]')?.focus()}}),e.querySelectorAll("[data-del-conn]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.delConn,u=de.find(b=>b.id===i);!i||!u||(Ve(),Bt=null,Tt={title:`删除接入通道「${u.name}」`,body:`删除后将停止对端点 ${u.endpoint} 的数据采集与控制下发，此操作不可撤销。确认删除吗？`,confirmLabel:"确认删除",danger:!0,action:{kind:"delete_connection",connectionId:i}},M())})}),e.querySelectorAll("[data-expand-conn]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.expandConn??null;rt=rt===i?null:i,M()})}),e.querySelectorAll("[data-ping-conn]").forEach(s=>{s.addEventListener("click",()=>{const i=de.find(u=>u.id===s.dataset.pingConn);i&&Da("connection_probe",i.id,[],i.floorId||void 0)})}),e.querySelectorAll("[data-copy-endpoint]").forEach(s=>{s.addEventListener("click",async()=>{const i=s.dataset.endpointVal??"",u=s.dataset.copyEndpoint??null;Bt=null;try{await navigator.clipboard.writeText(i),Ya=u,at=`已复制接入端点：${i}`,M(),window.setTimeout(()=>{Ya=null,M()},1600)}catch{}})}),e.querySelectorAll("[data-acc-filter]").forEach(s=>{s.addEventListener("click",()=>{Y=s.dataset.accFilter??"all",M()})}),e.querySelectorAll("[data-toggle-defer-floor]").forEach(s=>{s.addEventListener("click",async()=>{const i=s.dataset.toggleDeferFloor,u=s.dataset.deferNext==="1";if(!(!i||!t.toggleFloorDeferred))try{const b=await t.toggleFloorDeferred(i,u);_e=new Set(b);const B=q.floors.find(K=>K.id===i)?.name??i;at=u?`已将「${B}」标为本期不纳入（预留），不再计入缺项与同步分母。`:`已将「${B}」恢复纳入本期交付范围。`,M()}catch(b){pt(b),M()}})}),e.querySelectorAll("[data-open-snapshot]").forEach(s=>{s.addEventListener("click",async()=>{const i=s.dataset.openSnapshot,u=I.find(B=>B.id===i);if(!i||!u)return;Ve();const b=t.getDeliverySnapshotMeta?await t.getDeliverySnapshotMeta(i).catch(()=>null):null;if(b)At={batch:u,meta:b};else{const B=q.floors.find(K=>K.id===u.floorId)?.name??u.floorId;At={batch:u,meta:{batchId:u.id,floorId:u.floorId,floorName:B,snapshotSource:"legacy_missing",planVersion:0,edgeSyncVersion:0,configSignature:"",fttPassedAt:null,devices:[]}}}M()})}),e.querySelector("[data-sign-off-delivery]")?.addEventListener("submit",async s=>{if(s.preventDefault(),!t.signOffDeliveryBatch||!l.scope.canReceiveDelivery)return;const i=s.currentTarget,u=i.dataset.signOffDelivery,b=new FormData(i),B=String(b.get("signRecipient")??"").trim(),K=String(b.get("signNote")??"").trim();if(!B){k="请填写接收方签收人姓名与部门后再确认签收。",M();return}try{const pe=At?.meta;if(!pe||pe.batchId!==u||!pe.configSignature||!At||!Ua(ea(),At.batch,pe).canSignOff)throw new Error("签收证据或授权已变化，请重新核对当前基线");const ot=await t.signOffDeliveryBatch(u,B,K,pe.configSignature);await Qt();const et=t.getDeliverySnapshotMeta?await t.getDeliverySnapshotMeta(u).catch(()=>null):null;et&&(At={batch:ot,meta:et}),k="",Ft(`交付基线 ${ot.versionTag} 已由「${B}」正式签收交付（状态：已交付）。`),M()}catch(pe){k=qt(pe),M()}}),e.querySelector("[data-open-reject-form]")?.addEventListener("click",()=>{Ca=!Ca,k="",M(),Ca&&e.querySelector("[data-reject-reason-input]")?.focus()}),e.querySelector("[data-cancel-reject-form]")?.addEventListener("click",()=>{Ca=!1,an="",k="",M()}),e.querySelector("[data-reject-reason-input]")?.addEventListener("input",s=>{an=s.currentTarget.value}),e.querySelector("[data-confirm-reject-delivery]")?.addEventListener("submit",async s=>{if(s.preventDefault(),!t.rejectDeliveryBatch||!l.scope.canReceiveDelivery)return;const i=s.currentTarget,u=i.dataset.confirmRejectDelivery,b=String(new FormData(i).get("rejectReason")??"").trim();if(an=b,!b){k="请填写具体退回整改原因后再确认退回。",M(),e.querySelector("[data-reject-reason-input]")?.focus();return}try{if(!At||At.batch.id!==u||At.batch.status!=="frozen")throw new Error("交付批次状态已变化，请重新打开快照后再退回");if(i.inert)return;i.inert=!0;const B=At.batch,K=At.meta?.configSignature;if(!K)throw new Error("缺少冻结版本，请刷新交付记录。");const pe=await t.rejectDeliveryBatch(u,b,K);if(pe.id!==B.id||pe.floorId!==B.floorId||pe.projectId!==B.projectId||pe.versionTag!==B.versionTag||pe.status!=="draft")throw new Error("未收到当前批次的退回状态。");if(At?.batch.id!==u||!i.isConnected)return;await Qt(),Ve(),Ft(`基线 ${pe.versionTag} 已退回整改（原因：${b}）。`),M()}catch(B){k=qt(B),M()}}),e.querySelector("[data-export-snapshot]")?.addEventListener("click",()=>{At&&ws(At.batch,At.meta)}),e.querySelectorAll("[data-progress-view]").forEach(s=>s.onclick=()=>{T=s.dataset.progressView==="history"?"history":"checks",M(),e.querySelector(`[data-progress-view="${T}"]`)?.focus({preventScroll:!0})}),e.querySelectorAll("[data-matrix-nav]").forEach(s=>{s.addEventListener("click",async()=>{const i=s.dataset.matrixFloor,u=s.dataset.matrixNav??"device_marking",b=s.dataset.matrixOffline==="1",B=f;w=u,i&&Jt(i),L={nav:"acceptance",label:"配置进度",scope:B,deviceId:s.dataset.matrixDevice,floorId:i},re=s.dataset.matrixDevice||null,tt=!!re,re&&(lt="binding"),u==="project_config"&&(S=i?"floor":"overview"),u==="device_list"&&b&&(kt="offline"),await ft(),M()})}),e.querySelector("[data-submit-stage-snapshot]")?.addEventListener("click",async s=>{if(!t.saveDeliveryStageSnapshot)return;const i=s.currentTarget.dataset.submitStageSnapshot||bn;if(!i)return;const u=e.querySelector("[data-confirm-freeze]"),b=u?String(new FormData(u).get("freezeNote")??"").trim():"";try{const B=await t.saveDeliveryStageSnapshot(i,b||"阶段性施工留档");Ve(),Ct="",at=`已保存阶段留档 ${B.versionTag}（已核验 ${B.verifiedCount}/${B.deviceCount} 台，状态：阶段留档）。`,await Qt(),await ft(),M()}catch(B){k=qt(B),M()}}),e.querySelector("[data-confirm-freeze]")?.addEventListener("submit",async s=>{s.preventDefault();const i=s.currentTarget,u=i.dataset.confirmFreeze||bn||x;if(!u)return;const b=new FormData(i),B=String(b.get("freezeNote")??"").trim();try{const K=Z[u];if(!K||!Va(ea(),u).readyForFormalFreeze)throw new Error("当前范围或门控已变化，请重新核对");const pe=await t.freezeDeliveryBatch(u,B||"全层自检通过，正式交付冻结",K);Ve(),Ft(`已生成正式交付冻结基线 ${pe.versionTag}（核验 ${pe.verifiedCount}/${pe.deviceCount}），可在下方记录中执行「去签收」。`),await Qt(),await ft(),M()}catch(K){k=qt(K),M()}})}return await xt(),ke&&(Ct="该楼层不存在或当前账户无法访问。请从项目配置选择可访问的楼宇。",M()),()=>{ae+=1,yn+=1,Un+=1,document.removeEventListener("keydown",Vn),document.removeEventListener("click",$n),Sn?.(),r.destroy()}}function Rl(e){const t=e.match(/\b((?:FCU|VAV|AHU|PAU|GW|AP|SW|DM)-\d+)\b/i);if(t?.[1])return t[1].toUpperCase();const n=e.replace(/^[A-Z]?\d+F\s*|[A-Z]?RF\s*|[A-Z]?B\d+\s*/i,"").trim()||e.trim();return n.length>8?`${n.slice(0,7)}…`:n}function zn(e,t){const n=e.telemetry[t];return!n||n.stale||e.connectivity!=="online"||n.value===null||typeof n.value=="number"&&!Number.isFinite(n.value)?null:n.value}function fa(e,t){if(t==="device.restore_auto")return e.category==="lighting"||e.category==="hvac";const[n,o]=t.split(".");return e.category===n&&!!(o&&e.telemetry[o]?.writable)}function Po(e){const t=Rl(e.name);if(e.connectivity==="offline")return`${t} 离线`;const n=e.category==="lighting"?"dimming":e.category==="hvac"?"setpoint":"temp",o=zn(e,n);return o!==null?`${t} ${o}${e.telemetry[n]?.unit??(n==="dimming"?"%":"°C")}`:t}const To={gateway:"网关",lighting:"照明",hvac:"暖通空调",sensor:"环境传感",meter:"计量表"},Pl={queued:{text:"已排队",badge:"pacom-badge--neutral"},dispatched:{text:"已下发网关",badge:"pacom-badge--accent"},verified_success:{text:"回读已确认",badge:"pacom-badge--online"},timeout:{text:"回读超时",badge:"pacom-badge--critical"},rejected:{text:"设备拒绝",badge:"pacom-badge--warning"},failed:{text:"执行失败",badge:"pacom-badge--critical"}},Tl=ce("chevron-down",12);function le(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function _o(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面"))return 999;const n=t.match(/(-?\d+)/);if(!n)return 0;const o=Number(n[1]);return t.startsWith("B")?-Math.abs(o):o}async function _l(e,t,n){const o=ta(await t.getSpatialTree(),n.scope),l=n.scope.canControlDevices,d=n.scope.canManageAlarms,r=n.scope.allowedZoneIds?.length?n.scope.allowedZoneIds:null,m=T=>n.scope.allowedFloorIds.includes(T),p=o.floors.filter(T=>m(T.id)),v=r||o.projects.length<=1&&o.buildings.length<=1&&p.length<=1?"floors-only":o.projects.length>1?"multi-project":o.buildings.length>1?"single-project-multi-building":"single-building",h=v==="multi-project",y=v==="multi-project"||v==="single-project-multi-building",$=v!=="floors-only",F=v==="floors-only"&&p.length<=1;let w=La(),S="devices",f=!1,c=!1,W="",Q="",te="all",q="all";const J=new URLSearchParams(window.location.hash.split("?")[1]??""),Se=p.find(T=>T.id===J.get("floor")),be=o.buildings.find(T=>T.id===(Se?.buildingId??J.get("building"))),_=o.projects.find(T=>T.id===J.get("project"));_&&(w={level:"project",projectId:_.id}),be&&(w={level:"building",projectId:be.projectId,buildingId:be.id}),Se&&be&&(w={level:"floor",projectId:be.projectId,buildingId:be.id,floorId:Se.id});const ge=J.get("device"),ue=J.get("zone");let we=ge,xe=!!ge,qe="control",Re="",Fe=!1,Le="today",de="devices";const E=t.mode==="demo",I=new Set,V=new Set;let Z=[],ve=[],Ae=[],_e=[],G=null,ae=null,N=null,R=null,O=[],me=0,De="",st=!1,ye="",Ye="",ke=!1,ie=0;const fe=new Map,x=new Map;let C=[],ee=[];function se(T){const Y=Ge(T,Z,C,ee);ve=Y.alarms,Ae=Y.orders}const X={devices:new Set,alarms:new Set,orders:new Set};function je(T,Y){const P=X[T].size;if(!P)return String(Y);const k=tt(w).length;return P>=k?"暂无数据":`${Y}（已读 ${k-P}/${k} 层）`}function Ge(T,Y,P,k){return lo(T,n.scope,Y,P,k)}let Ue=1,Te=0,j=0,g=null,z=!1;function H(T,Y){const P=ra(T);return P.status==="forbidden"?`当前账号无权查看${Y}（403）`:`${Y}加载失败：${P.detail}`}function oe(T,Y){if(Y<=1)return{left:50,top:48};if(Y===2)return T===0?{left:56,top:44}:{left:34,top:60};const P=Math.min(3,Math.ceil(Math.sqrt(Y))),k=Math.ceil(Y/P),L=T%P,U=Math.floor(T/P),ne=P===1?50:20+60/(P-1)*L,he=k===1?48:24+52/(k-1)*U;return{left:Math.round(ne),top:Math.round(he)}}function Be(){return o.zones.filter(T=>!(w.level==="floor"&&T.floorId!==w.floorId||r&&!r.includes(T.id)))}function ze(T){return[...o.floors.filter(P=>P.buildingId!==T?!1:v==="floors-only"?n.scope.allowedFloorIds.includes(P.id):!0)].sort((P,k)=>_o(k.name)-_o(P.name))}function nt(T){const Y=ze(T),P=Y.filter(U=>U.kind==="above").sort((U,ne)=>U.level-ne.level),k=P.find(U=>!!U.plan),L=P.find(U=>U.level===1)??P[0];return k??L??Y.find(U=>!!U.plan)??Y[0]??null}function tt(T){if(T.level==="floor")return p.filter(Y=>Y.id===T.floorId);if(T.level==="building")return ze(T.buildingId).filter(Y=>m(Y.id));if(T.level==="project"){const Y=new Set(o.buildings.filter(P=>P.projectId===T.projectId).map(P=>P.id));return p.filter(P=>Y.has(P.buildingId))}return p}function lt(T){if(T.level==="all-projects")return"全部项目";const Y=o.projects.find(L=>L.id===T.projectId);if(T.level==="project")return Y?.name??"当前项目";const P=o.buildings.find(L=>L.id===T.buildingId);if(T.level==="building")return[Y?.name,P?.name].filter(Boolean).join(" ")||"当前楼宇";const k=o.floors.find(L=>L.id===T.floorId);return[Y?.name,P?.name,k?.name].filter(Boolean).join(" ")||"当前楼层"}function re(T){const Y=new Set(ze(T).map(P=>P.id));return ve.some(P=>Y.has(P.floorId)&&P.status==="active")}function dt(T){return ve.some(Y=>Y.floorId===T&&Y.status==="active")}function Xe(T){const Y=o.projects[0];if(!Y)return{level:"all-projects"};let P=T;if(P.level==="floor"){const k=P.floorId,L=o.floors.find(ne=>ne.id===k&&m(ne.id)),U=L?o.buildings.find(ne=>ne.id===L.buildingId):null;L&&U?P={level:"floor",projectId:U.projectId,buildingId:U.id,floorId:L.id}:P={level:"all-projects"}}else if(P.level==="building"){const k=P.buildingId,L=o.buildings.find(U=>U.id===k);L?P={level:"building",projectId:L.projectId,buildingId:L.id}:P={level:"all-projects"}}else if(P.level==="project"){const k=P.projectId;o.projects.find(U=>U.id===k)||(P={level:"all-projects"})}if(P.level==="all-projects"&&!h&&(P={level:"project",projectId:Y.id}),P.level==="project"&&!y){const k=P.projectId,L=o.buildings.find(U=>U.projectId===k)??o.buildings[0];L&&(P={level:"building",projectId:L.projectId,buildingId:L.id})}if(P.level==="building"&&!$){const k=nt(P.buildingId)??p[0];k&&(P={level:"floor",projectId:o.buildings.find(U=>U.id===k.buildingId)?.projectId??P.projectId,buildingId:k.buildingId,floorId:k.id})}return P}async function vt(T,Y=!1){const P=++me;if(o.projects.length===0){w={level:"all-projects"},Wa(w),Z=[],ve=[],Ae=[],_e=[],ae=null,N=null,R=null,O=[],rt();return}const k=Xe(T);if(De="",ke=!1,G=null,fe.clear(),C=[],ee=[],ye="",Ye="",Object.values(X).forEach(L=>L.clear()),Z=[],ve=[],Ae=[],we=Y?ge:null,xe=!1,st=!0,w=k,Wa(k),ae=null,N=null,R=null,O=[],_e=[],Re="",q=Y&&ue?ue:"all",Fe=!1,c=!1,f=!1,V.clear(),Ue=1,Te=0,j=0,g&&(g(),g=null),rt(),w.level==="floor"){const L=w.floorId,[U,ne,he,Me]=await Promise.allSettled([t.getFloorDevices(L),t.listAlarms(L),t.listWorkOrders(L),t.listFloorDocs?t.listFloorDocs(L):Promise.resolve([])]);if(z||P!==me||w.level!=="floor"||w.floorId!==L)return;U.status==="fulfilled"?(Z=ka(U.value,L,n.scope),De=L):(Z=[],we=null,xe=!1,X.devices.add(L),ae=H(U.reason,"该楼层设备")),ne.status==="fulfilled"?C=ne.value:(ve=[],X.alarms.add(L),N=H(ne.reason,"该楼层告警")),he.status==="fulfilled"?ee=he.value:(Ae=[],X.orders.add(L),R=H(he.reason,"该楼层工单")),se(L),r&&U.status==="rejected"&&(X.alarms.add(L),X.orders.add(L)),_e=Me.status==="fulfilled"?Me.value:[],Ye=Me.status==="rejected"?H(Me.reason,"楼层文档"):"",ae||(Z.some(We=>We.id===we)?Y&&ge&&(xe=!0):(we=Z[1]?.id??Z[0]?.id??null,xe=!1));const $e=()=>!z&&P===me,Pe={device:0,alarm:0,receipt:0};g=t.subscribeFloorEvents(L,async We=>{if(!$e())return;const Ke=We.type==="control.receipt.updated"?"receipt":We.type==="alarm.changed"?"alarm":We.type==="telemetry.updated"||We.type==="device.connectivity"?"device":null;if(!Ke)return;const $t=We.type==="control.receipt.updated"?fe.get(We.batchId):void 0;if(Ke==="receipt"&&!$t)return;const Oe=$t?++$t.revision:++Pe[Ke],mt=()=>$e()&&($t?$t.revision:Pe[Ke])===Oe;try{if(We.type==="control.receipt.updated"){const Et=await t.getControlBatch(We.batchId);mt()&&$t&&Et.batchId===We.batchId&&Ut(Et,$t)}else if(Ke==="device"){const Et=await t.getFloorDevices(L);if(!mt())return;Z=ka(Et,L,n.scope),De=L,X.devices.delete(L),ae=null,r&&(N||X.alarms.delete(L),R||X.orders.delete(L)),se(L)}else{const Et=await t.listAlarms(L);if(!mt())return;C=Et,se(L),X.alarms.delete(L),N=null}}catch(Et){if(!mt())return;Ke==="device"?(Z=[],De="",xe=!1,r&&(ve=[],Ae=[],X.alarms.add(L),X.orders.add(L)),X.devices.add(L),ae=H(Et,"该楼层设备")):Ke==="alarm"?(C=[],se(L),X.alarms.add(L),N=H(Et,"该楼层告警")):ye=H(Et,"控制回执")}mt()&&Nt()})}else{xe=!1;const L=tt(w);if(L.length===0)Z=[],ve=[],Ae=[];else{const U=[],ne=[],he=[],Me=[];for(let $e=0;$e<L.length;$e+=4){const Pe=await Promise.all(L.slice($e,$e+4).map(async We=>{const[Ke,$t,Oe]=await Promise.allSettled([t.getFloorDevices(We.id),t.listAlarms(We.id),t.listWorkOrders(We.id)]);return{fl:We,dRes:Ke,aRes:$t,wRes:Oe}}));if(P!==me)return;for(const{fl:We,dRes:Ke,aRes:$t,wRes:Oe}of Pe){const Et=[o.buildings.find(oa=>oa.id===We.buildingId)?.name??"",We.name].filter(Boolean).join(" ")||We.id,Mt=Ge(We.id,Ke.status==="fulfilled"?Ke.value:[],$t.status==="fulfilled"?$t.value:[],Oe.status==="fulfilled"?Oe.value:[]);r&&Ke.status==="rejected"&&(X.alarms.add(We.id),X.orders.add(We.id)),Ke.status==="fulfilled"?U.push(...ka(Ke.value,We.id,n.scope)):(X.devices.add(We.id),Me.push(`${Et} 设备：${H(Ke.reason,"设备")}`)),$t.status==="fulfilled"?ne.push(...Mt.alarms):(X.alarms.add(We.id),Me.push(`${Et} 告警：${H($t.reason,"告警")}`)),Oe.status==="fulfilled"?he.push(...Mt.orders):(X.orders.add(We.id),Me.push(`${Et} 工单：${H(Oe.reason,"工单")}`))}}if(P!==me)return;Z=U,ve=ne,Ae=he,O=Me}}st=!1,rt()}function wt(T){return T?o.zones.find(Y=>Y.id===T)?.name??T:"未分配逻辑区"}function zt(){const T=Q.trim().toLowerCase();return Z.filter(Y=>q!=="all"&&Y.logicalZoneId!==q||te!=="all"&&Y.category!==te?!1:T?Y.name.toLowerCase().includes(T)||Y.id.toLowerCase().includes(T)||wt(Y.logicalZoneId).toLowerCase().includes(T):!0)}function Ut(T,Y){if(w.level!=="floor"||T.floorId!==w.floorId)throw new Error("回执范围不一致，请重新核对。");if(new Set(T.receipts.map(k=>k.deviceId)).size!==T.receipts.length||T.receipts.some(k=>!Y.ids.has(k.deviceId)||k.command!==Y.command||k.targetValue!==Y.value))throw new Error("控制回执与下发对象不一致。");(!G||(fe.get(G.batchId)?.sequence??0)<=Y.sequence)&&(G=T);for(const k of T.receipts)k.status!=="verified_success"||!Z.some(L=>L.id===k.deviceId)||(x.get(k.deviceId)??0)>Y.sequence||(x.set(k.deviceId,Y.sequence),k.command==="device.restore_auto"?I.delete(k.deviceId):I.add(k.deviceId))}async function Rt(T,Y,P){if(z||ke||w.level!=="floor"||De!==w.floorId||!l||!T.length)return;const k=[...new Set(T)];if(k.map(he=>Z.find(Me=>Me.floorId===De&&Me.id===he)).some(he=>!he||!fa(he,Y))){ye="所选设备未全部开放此控制项。",Nt();return}const U=me,ne={sequence:++ie,ids:new Set(k),command:Y,value:P,revision:0};ke=!0,ye="正在提交设备控制…",Nt();try{const he=await t.dispatchControlBatch({floorId:De,idempotencyKey:crypto.randomUUID(),targets:k.map(Me=>({deviceId:Me,command:Y,targetValue:P}))});if(z||U!==me)return;if(!he.batchId)throw new Error("缺少控制批次号。");Ut(he,ne),fe.set(he.batchId,ne),ye=he.receipts.length?"":"已提交，等待逐设备回执。"}catch(he){if(z||U!==me)return;ye=he instanceof Error?`控制未确认：${he.message}`:"控制未确认，请核对设备状态。"}finally{!z&&U===me&&(ke=!1,Nt())}}function Nt(){const T=document.activeElement,Y=T?.dataset?.role,P=T&&"selectionStart"in T?T.selectionStart:null,k=T&&"selectionEnd"in T?T.selectionEnd:null,L=e.querySelector(".pacom-list")?.scrollTop??0;rt();const U=e.querySelector(".pacom-list");if(U&&(U.scrollTop=L),Y==="search"||Y==="space-search"){const ne=e.querySelector(`[data-role="${Y}"]`);ne&&(ne.focus(),P!==null&&k!==null&&ne.setSelectionRange(P,k))}}function Kt(){const T=e.querySelector('[data-role="canvas-viewport"]');T&&(T.style.transform=`translate(${Te}px, ${j}px) scale(${Ue})`);const Y=e.querySelector('[data-role="zoom-label"]');Y&&(Y.textContent=`${Math.round(Ue*100)}%`)}function da(T){if(T==="all")return{level:"all-projects"};const Y=T.split(":");return Y[0]==="project"&&Y[1]?{level:"project",projectId:Y[1]}:Y[0]==="building"&&Y[1]&&Y[2]?{level:"building",projectId:Y[1],buildingId:Y[2]}:Y[0]==="floor"&&Y[1]&&Y[2]&&Y[3]?{level:"floor",projectId:Y[1],buildingId:Y[2],floorId:Y[3]}:{level:"all-projects"}}function aa(T){const Y=w;if(Y.level==="all-projects"){const P=Q.trim().toLowerCase(),k=o.projects.filter(L=>!P||L.name.toLowerCase().includes(P));return`
        <div class="pacom-hud-sheet-head">
          <strong style="font-size:13px; font-weight:500;">授权园区（${k.length}）</strong>
          <button type="button" class="pacom-drawer-close" data-close-hud="1" aria-label="收起列表">${ce("x",14)}</button>
        </div>
        <div class="pacom-list" style="gap:6px; padding:8px;">
          ${k.map(L=>{const U=o.buildings.filter(ne=>ne.projectId===L.id).length;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left;" data-nav-scope="project:${le(L.id)}">
                  <div>
                    <div class="pacom-row-title">${le(L.name)}</div>
                    <div class="pacom-row-sub">${le(L.city??"")} ｜ ${U} 栋楼宇</div>
                  </div>
                  <span class="pacom-badge pacom-badge--accent">进入 →</span>
                </button>`}).join("")}
        </div>
      `}if(Y.level==="project"){const P=Q.trim().toLowerCase(),k=o.buildings.filter(L=>L.projectId===Y.projectId&&(!P||L.name.toLowerCase().includes(P)));return`
        <div class="pacom-hud-sheet-head">
          <strong style="font-size:13px; font-weight:500;">园区楼宇（${k.length}）</strong>
          <button type="button" class="pacom-drawer-close" data-close-hud="1" aria-label="收起列表">${ce("x",14)}</button>
        </div>
        <div class="pacom-list" style="gap:4px; padding:8px;">
          ${k.map(L=>{const U=new Set(ze(L.id).map(Pe=>Pe.id)),ne=Z.filter(Pe=>U.has(Pe.floorId)),he=ne.filter(Pe=>Pe.connectivity==="online").length,Me=re(L.id),$e=ne.length?Math.round(he/ne.length*100):null;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left;" data-nav-scope="building:${le(L.projectId)}:${le(L.id)}">
                  <div style="display:flex; align-items:center; gap:8px; min-width:0;">
                    <span class="pacom-dot ${Me?"pacom-dot--warning":he>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <div>
                      <div class="pacom-row-title">${le(L.name)}</div>
                      <div class="pacom-row-sub">地上 ${L.aboveFloors} 层 ｜ ${L.areaSqm??"-"} m²</div>
                    </div>
                  </div>
                  <span class="pacom-badge ${$e!==null?"pacom-badge--accent":"pacom-badge--neutral"}">${$e!==null?`在线 ${$e}%`:"暂无设备"}</span>
                </button>`}).join("")}
        </div>
      `}if(Y.level==="building"){const P=Q.trim().toLowerCase(),k=ze(Y.buildingId).filter(U=>!P||U.name.toLowerCase().includes(P)),L=o.buildings.find(U=>U.id===Y.buildingId);return`
        <div class="pacom-hud-sheet-head">
          <strong style="font-size:13px; font-weight:500;">${le(L?.name??"楼宇")} 楼层导览（${k.length}）</strong>
          <button type="button" class="pacom-drawer-close" data-close-hud="1" aria-label="收起列表">${ce("x",14)}</button>
        </div>
        <div class="pacom-list" style="gap:4px; padding:8px;">
          ${k.map(U=>{const ne=m(U.id),he=ve.filter(Me=>Me.floorId===U.id&&Me.status==="active").length;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left; ${ne?"":"opacity:0.6;"}" data-nav-scope="floor:${le(Y.projectId)}:${le(Y.buildingId)}:${le(U.id)}">
                  <div style="display:flex; align-items:center; gap:8px;">
                    <span class="pacom-dot ${he>0?"pacom-dot--warning":U.plan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <div>
                      <div class="pacom-row-title">${le(L?.name??"")} ${le(U.name)}</div>
                      <div class="pacom-row-sub">${U.plan?"2D 平面控图就绪":"暂未上传平面图"}${he>0?` ｜ ${he} 告警`:""}</div>
                    </div>
                  </div>
                  <span class="pacom-badge ${ne&&U.plan?"pacom-badge--online":"pacom-badge--neutral"}">${ne?U.plan?"进入 →":"待部署":"未授权"}</span>
                </button>`}).join("")}
        </div>
      `}if(S==="devices"){const P=zt(),k=Be(),L=Array.from(V);return`
        <div class="pacom-pane-toolbar" style="padding:10px 12px; gap:8px;">
          ${r?`<div class="pacom-info-banner">我的区域视图：仅显示获授权的 ${r.length} 个功能区及设备。</div>`:""}
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
            <select class="pacom-select" style="height:28px; font-size:12px;" name="deviceCategory" data-role="category" aria-label="按设备类型筛选">
              <option value="all" ${te==="all"?"selected":""}>全部类型</option>
              <option value="lighting" ${te==="lighting"?"selected":""}>照明</option>
              <option value="hvac" ${te==="hvac"?"selected":""}>暖通空调</option>
              <option value="sensor" ${te==="sensor"?"selected":""}>环境传感</option>
              <option value="gateway" ${te==="gateway"?"selected":""}>网关</option>
            </select>
            <span style="font-size:12px; color:var(--pacom-text-secondary);">可见 ${P.length} 台${l&&L.length?` ｜ 已选 ${L.length}`:""}</span>
            <button type="button" class="pacom-drawer-close" data-close-hud="1" aria-label="收起列表">${ce("x",14)}</button>
          </div>
          ${k.length>0&&!ae?`<div class="pacom-zone-pills" role="group" aria-label="按功能区筛选">
                  <button type="button" class="pacom-zone-pill ${q==="all"?"is-active":""}" data-filter-zone="all">全部区域</button>
                  ${k.map(U=>`<button type="button" class="pacom-zone-pill ${q===U.id?"is-active":""}" data-filter-zone="${le(U.id)}">${le(U.name.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</button>`).join("")}
                </div>`:""}
        </div>
        <div class="pacom-list" style="padding:6px;">
          ${ae?`<div class="pacom-alert-banner">${le(ae)}</div>`:P.length===0?'<div class="pacom-row-sub" style="padding:20px; text-align:center;">没有匹配的设备</div>':P.map(U=>{const ne=U.id===we&&xe,he=V.has(U.id),Me=U.connectivity==="offline",$e=Me?"pacom-dot--critical":"pacom-dot--online",Pe=Me?"离线":U.category==="lighting"?`${U.telemetry.dimming?.value??"--"}%`:U.category==="hvac"?`${U.telemetry.setpoint?.value??"--"}°C`:U.category==="sensor"?`${U.telemetry.temp?.value??"--"}°C`:"在线";return`
                        <div class="pacom-row ${ne?"is-selected":""}" data-select-device="${le(U.id)}" style="padding:8px;">
                          <div class="pacom-row-main">
                            ${l?`<input type="checkbox" name="devCheck-${le(U.id)}" data-check-device="${le(U.id)}" ${he?"checked":""} style="margin-top:3px;" aria-label="勾选 ${le(U.name)}" />`:""}
                            <div style="min-width:0;">
                              <div class="pacom-row-title" style="font-size:13px;">${le(U.name)}</div>
                              <div class="pacom-row-sub">${le(wt(U.logicalZoneId).replace(/^(?:\d+F|B\d+|RF)\s*/i,""))} ｜ ${le(To[U.category])}</div>
                            </div>
                          </div>
                          <span class="pacom-badge ${Me?"pacom-badge--critical":"pacom-badge--online"}">
                            <span class="pacom-dot ${$e}"></span>${le(Pe)}
                          </span>
                        </div>`}).join("")}
        </div>
        ${l&&L.length>0?`
            <div class="pacom-batch-bar" style="padding:8px 12px;">
              <span style="font-size:12px;">已选 <strong>${L.length} 台</strong></span>
              <div style="display:flex; gap:6px;">
                <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-batch-cmd="lighting.power" data-batch-val="true">批量开启</button>
                <button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-batch-cmd="lighting.power" data-batch-val="false">批量关闭</button>
              </div>
            </div>`:""}
      `}if(S==="zones"){const P=Be(),k={"zone-e7f-lab-east":{temp:"23.2°C",occ:"有人 74%"},"zone-e7f-office-west":{temp:"24.1°C",occ:"有人 52%"},"zone-e7f-meeting-702":{temp:"22.8°C",occ:"会议中"},"zone-e7f-corridor":{temp:"23.9°C",occ:"通行区"}};return`
        <div class="pacom-hud-sheet-head">
          <strong style="font-size:13px; font-weight:500;">功能区快控（${P.length}）</strong>
          <button type="button" class="pacom-drawer-close" data-close-hud="1" aria-label="收起列表">${ce("x",14)}</button>
        </div>
        <div class="pacom-list" style="gap:8px; padding:10px;">
          ${P.map(L=>{const U=Z.filter(Pe=>Pe.logicalZoneId===L.id),ne=U.filter(Pe=>Pe.connectivity==="online").length,he=U.filter(Pe=>Pe.category==="lighting"||Pe.category==="hvac").length,Me=q===L.id,$e=k[L.id]??{temp:"23.4°C",occ:"正常"};return`
                <div class="pacom-control-box" style="background:${Me?"var(--pacom-surface-card)":"#fff"}; cursor:pointer; ${Me?"box-shadow:0 0 0 1.5px var(--pacom-accent-solid);":""}" data-filter-zone="${le(Me?"all":L.id)}">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                    <strong style="font-size:13px; font-weight:500;">${le(L.name.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</strong>
                    <span class="pacom-badge pacom-badge--online">在线 ${ne}/${U.length}</span>
                  </div>
                  <div class="pacom-row-sub">实时 ${$e.temp} ｜ ${$e.occ}</div>
                  ${he>0?`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-zone-power="${le(L.id)}" data-zone-val="true" ${l?"":"disabled"}>区域全开</button>
                        <button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-zone-power="${le(L.id)}" data-zone-val="false" ${l?"":"disabled"}>区域全关</button>
                      </div>`:'<div class="pacom-row-sub">弱电 / 网关基础区</div>'}
                </div>`}).join("")}
        </div>
      `}return`
      <div class="pacom-hud-sheet-head">
        <strong style="font-size:13px; font-weight:500;">本层告警（${ve.length}）</strong>
        <div style="display:flex; align-items:center; gap:4px;">
          <button type="button" class="pacom-btn pacom-btn--ghost" style="height:24px; padding:0 8px; font-size:12px;" data-go-alarms="1">告警工单 →</button>
          <button type="button" class="pacom-drawer-close" data-close-hud="1" aria-label="收起列表">${ce("x",14)}</button>
        </div>
      </div>
      <div class="pacom-list" style="gap:8px; padding:10px;">
        ${N?`<div class="pacom-alert-banner">${le(N)}</div>`:ve.length===0?'<div class="pacom-row-sub" style="padding:20px; text-align:center;">当前楼层无活跃告警</div>':ve.map(P=>`
                  <div class="pacom-control-box" style="background:#fff;">
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
                      <strong style="font-size:13px;">${le(P.title)}</strong>
                      <span class="pacom-badge ${P.status==="active"?"pacom-badge--warning":"pacom-badge--online"}">${P.status==="active"?"待处理":"已确认"}</span>
                    </div>
                    <div class="pacom-row-sub">${le(P.message)}</div>
                    <div style="display:flex; gap:6px; flex-wrap:wrap;">
                      <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-locate-device="${le(P.deviceId)}">定位设备</button>
                      ${P.status==="active"?`<button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-ack-alarm="${le(P.id)}" ${d?"":'disabled title="当前角色无告警处理权限"'}>快速确认</button>`:""}
                    </div>
                  </div>`).join("")}
      </div>
    `}function kt(T){const Y=w,P=Be().length,k=Y.level==="floor"?"搜索设备或区域…":Y.level==="building"?"搜索楼层…":Y.level==="project"?"搜索楼宇…":"搜索园区…",L=Y.level==="floor"?`
          <button type="button" class="pacom-hud-pill ${f&&S==="devices"?"is-active":""}" data-hud-tab="devices">设备 ${je("devices",Z.length)}</button>
          <button type="button" class="pacom-hud-pill ${f&&S==="zones"?"is-active":""}" data-hud-tab="zones">区域 ${P}</button>
          <button type="button" class="pacom-hud-pill ${T>0?"pacom-hud-pill--alert":""} ${f&&S==="alarms"?"is-active":""}" data-hud-tab="alarms">告警 ${je("alarms",T)}</button>
        `:Y.level==="building"?`
            <button type="button" class="pacom-hud-pill ${f?"is-active":""}" data-toggle-hud="1">楼层 ${ze(Y.buildingId).length}</button>
            ${T>0?`<button type="button" class="pacom-hud-pill pacom-hud-pill--alert" data-go-alarms="1">告警 ${je("alarms",T)}</button>`:""}
          `:Y.level==="project"?`
              <button type="button" class="pacom-hud-pill ${f?"is-active":""}" data-toggle-hud="1">楼宇 ${o.buildings.filter(U=>U.projectId===Y.projectId).length}</button>
              ${T>0?`<button type="button" class="pacom-hud-pill pacom-hud-pill--alert" data-go-alarms="1">告警 ${je("alarms",T)}</button>`:""}
            `:`<button type="button" class="pacom-hud-pill ${f?"is-active":""}" data-toggle-hud="1">园区 ${o.projects.length}</button>`;return`
      <div class="pacom-hud-search-wrap" data-role="hud-wrap">
        <div class="pacom-hud-bar" style="padding:0 8px 0 12px;">
          ${ce("search",14)}
          <input class="pacom-hud-input" name="spatialSearch" data-role="search" placeholder="${k}" value="${le(Q)}" aria-label="${k}" />
          ${L}
        </div>
        ${f?`<div class="pacom-hud-sheet" data-role="hud-sheet">${aa()}</div>`:""}
      </div>
    `}function Yt(T){if(F||w.level!=="building"&&w.level!=="floor")return"";const Y=w.buildingId,P=w.projectId,k=ze(Y);return!$&&k.length<=1?"":`
      <nav class="pacom-elevation-scrubber" aria-label="建筑标高楼层切换" data-role="elevation-scrubber">
        ${$?`<button type="button" class="pacom-elev-item ${w.level==="building"?"is-active":""}" data-nav-scope="building:${le(P)}:${le(Y)}" title="查看整栋视图">
                <span>栋</span>
                <span class="pacom-elev-tick"></span>
              </button>`:""}
        ${k.map(L=>{const U=m(L.id),ne=w.level==="floor"&&w.floorId===L.id,he=ve.filter($e=>$e.floorId===L.id&&$e.status==="active").length,Me=he>0;return`
              <button type="button" class="pacom-elev-item ${ne?"is-active":""} ${U?"":"is-locked"}"
                data-nav-scope="floor:${le(P)}:${le(Y)}:${le(L.id)}"
                title="${le(L.name)}${U?Me?` ｜ ${he} 条告警`:"":"（无权限）"}">
                ${Me?'<span class="pacom-elev-dot" aria-hidden="true"></span>':""}
                <span>${le(L.name)}</span>
                <span class="pacom-elev-tick"></span>
              </button>`}).join("")}
      </nav>
    `}function mn(T,Y){const P=w;if(P.level==="floor")return ae?"":`
        <div class="pacom-canvas-dock" role="toolbar" aria-label="平面图图层与缩放控制">
          <button type="button" class="pacom-dock-btn" aria-pressed="${de==="devices"}" data-canvas-layer="devices">设备点位</button>
          <button type="button" class="pacom-dock-btn" aria-pressed="${de==="temp"}" data-canvas-layer="temp">温度热力</button>
          <button type="button" class="pacom-dock-btn" aria-pressed="${de==="occupancy"}" data-canvas-layer="occupancy">占用状态</button>
          <span class="pacom-dock-sep" aria-hidden="true"></span>
          <button type="button" class="pacom-dock-icon" data-zoom="out" title="缩小" aria-label="缩小">${ce("minus",14)}</button>
          <button type="button" class="pacom-dock-btn" style="padding:0 8px; font-variant-numeric:tabular-nums;" data-zoom="reset" data-role="zoom-label" title="点击复位 100%">${Math.round(Ue*100)}%</button>
          <button type="button" class="pacom-dock-icon" data-zoom="in" title="放大" aria-label="放大">${ce("plus",14)}</button>
        </div>
      `;const k=Z.length>0?Math.round(T/Z.length*100):null,L=E?P.level==="building"?"418 kWh":"1,248 kWh":"暂无数据",U=E?"96.2%":"暂无数据",ne=E?String(Math.round(96.2*.45+93.6*.35+(k??100)*.2)):k!==null?`${k}%`:"暂无数据",he=E?"健康":"在线率",Me=P.level==="building"?nt(P.buildingId):null;return`
      <div class="pacom-canvas-dock" role="region" aria-label="空间运行态势">
        <button type="button" class="pacom-dock-metric" data-go-analysis="health">
          <span class="pacom-dot ${k!==null&&k>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
          <span>${he} <strong>${ne}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-analysis="environment">
          <span>舒适度 <strong>${U}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-analysis="energy">
          <span>今日能耗 <strong>${L}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-alarms="1">
          <span class="pacom-dot ${Y>0||X.alarms.size?"pacom-dot--warning":"pacom-dot--online"}"></span>
          <span>告警 <strong>${je("alarms",Y)}</strong></span>
        </button>
        ${P.level==="building"&&Me?`<span class="pacom-dock-sep" aria-hidden="true"></span>
               <button type="button" class="pacom-dock-btn" aria-pressed="true" data-nav-scope="floor:${le(P.projectId)}:${le(P.buildingId)}:${le(Me.id)}">进入 ${le(Me.name)} 平面图 →</button>`:""}
      </div>
    `}function Ka(T,Y){const P=w;if(P.level==="all-projects")return`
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
            ${o.projects.map((ne,he)=>{const Me=new Set(o.buildings.filter(mt=>mt.projectId===ne.id).map(mt=>mt.id)),$e=new Set(o.floors.filter(mt=>Me.has(mt.buildingId)).map(mt=>mt.id)),Pe=Z.filter(mt=>$e.has(mt.floorId)),We=Pe.filter(mt=>mt.connectivity==="online").length,Ke=ve.filter(mt=>$e.has(mt.floorId)&&mt.status==="active").length,$t=[...$e].some(mt=>X.devices.has(mt))?"设备数据不完整":Pe.length>0?`在线 ${Math.round(We/Pe.length*100)}%${Ke>0?` ｜ 告警 ${Ke}`:""}`:"暂无设备",Oe=oe(he,o.projects.length);return`
                <button type="button" class="pacom-pin ${he===0?"is-selected":""}" style="left:${Oe.left}%; top:${Oe.top}%; padding:0 12px; height:32px; font-size:12px;" data-nav-scope="project:${le(ne.id)}">
                  <span class="pacom-dot ${Ke>0||[...$e].some(mt=>X.alarms.has(mt)||X.devices.has(mt))?"pacom-dot--warning":We>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                  <span>${le(ne.name)} ｜ ${$t}</span>
                </button>`}).join("")}
          </div>
        </div>
      `;if(P.level==="project"){const ne=o.projects.find($e=>$e.id===P.projectId)??o.projects[0],he=o.buildings.filter($e=>!ne||$e.projectId===ne.id),Me=he.map(($e,Pe)=>{const We=new Set(ze($e.id).map(Mt=>Mt.id)),Ke=Z.filter(Mt=>We.has(Mt.floorId)),$t=Ke.filter(Mt=>Mt.connectivity==="online").length,Oe=ve.filter(Mt=>We.has(Mt.floorId)&&Mt.status==="active").length,mt=[...We].some(Mt=>X.devices.has(Mt))?"设备数据不完整":Ke.length>0?`在线 ${Math.round($t/Ke.length*100)}%${Oe>0?` ｜ 告警 ${Oe}`:""}`:"暂无设备",Et=oe(Pe,he.length);return`
            <button type="button" class="pacom-pin ${Pe===0?"is-selected":""}" style="left:${Et.left}%; top:${Et.top}%; height:30px; padding:0 11px;" data-nav-scope="building:${le($e.projectId)}:${le($e.id)}">
              <span class="pacom-dot ${Oe>0||[...We].some(Mt=>X.alarms.has(Mt)||X.devices.has(Mt))?"pacom-dot--warning":$t>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
              <span>${le($e.name)} ｜ ${mt}</span>
            </button>`}).join("");return ne?.imageUrl?`
        <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 24px 72px; cursor:default;">
          <div style="position:relative; width:min(940px, 92%); border-radius:16px; overflow:hidden; box-shadow:0 14px 36px rgba(15,23,42,0.12); background:#fff;">
            <img src="${le(ne.imageUrl)}" alt="${le(ne.name)}俯瞰" style="width:100%; max-height:72vh; object-fit:cover; display:block;" />
            ${Me}
          </div>
        </div>
      `:`
          <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 24px 72px; cursor:default;">
            <div class="dep-empty-card" style="max-width:560px; width:100%; background:#ffffff;">
              <div class="dep-empty-icon">${ce("building-2",20)}</div>
              <strong style="font-size:16px; font-weight:500; color:var(--pacom-text-primary);">${le(ne?.name??"当前项目")}</strong>
              <span class="pacom-row-sub">暂未上传园区俯瞰图，可直接选择下方楼宇进入实时空间视图。</span>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:6px;">
                ${he.map($e=>`<button type="button" class="pacom-btn" data-nav-scope="building:${le($e.projectId)}:${le($e.id)}">${le($e.name)} →</button>`).join("")}
              </div>
            </div>
          </div>
        `}if(P.level==="building"){const ne=o.buildings.find(Ke=>Ke.id===P.buildingId),he=nt(P.buildingId),Me=ze(P.buildingId);if(!ne?.imageUrl)return`
          <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 68px 72px 24px; cursor:default;">
            <div class="dep-empty-card" style="max-width:520px; width:100%; background:#ffffff;">
              <div class="dep-empty-icon">${ce("layers",20)}</div>
              <strong style="font-size:16px; font-weight:500; color:var(--pacom-text-primary);">${le(ne?.name??"当前楼宇")}</strong>
              <span class="pacom-row-sub">暂未上传楼宇外观图，请通过右侧标高尺或下方入口切换楼层。</span>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:6px;">
                ${Me.slice(0,6).map(Ke=>`<button type="button" class="pacom-btn" data-nav-scope="floor:${le(P.projectId)}:${le(P.buildingId)}:${le(Ke.id)}">${le(Ke.name)}</button>`).join("")}
              </div>
            </div>
          </div>
        `;const $e=he?Z.filter(Ke=>Ke.floorId===he.id):[],Pe=$e.filter(Ke=>Ke.connectivity==="online").length,We=he&&X.devices.has(he.id)?"设备数据不完整":$e.length>0?`在线 ${Pe}/${$e.length}`:"暂无设备";return`
        <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 68px 72px 24px; cursor:default;">
          <div style="position:relative; display:inline-block;">
            <img class="pacom-plan-img" src="${le(ne.imageUrl)}" alt="${le(ne.name)} 整栋实景图" style="max-height:74vh;" />
            ${he?`<button type="button" class="pacom-pin is-selected" style="left:52%; top:38%; height:30px; padding:0 11px;" data-nav-scope="floor:${le(P.projectId)}:${le(P.buildingId)}:${le(he.id)}">
                    <span class="pacom-dot ${dt(he.id)||X.devices.has(he.id)||X.alarms.has(he.id)?"pacom-dot--warning":Pe>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <span>${le(ne.name)} ${le(he.name)} ｜ ${We}</span>
                  </button>`:""}
          </div>
        </div>
      `}const k=o.floors.find(ne=>ne.id===P.floorId),L=o.buildings.find(ne=>ne.id===P.buildingId),U=Be();return`
      <div class="pacom-canvas-stage" data-role="canvas-stage">
        ${ae?`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                <div class="pacom-alert-banner">${le(ae)}（已严格保留当前楼层上下文，不静默跳转到其他楼层）</div>
              </div>`:k?.plan?.imageUrl?`<div class="pacom-canvas-viewport" data-role="canvas-viewport" style="transform: translate(${Te}px, ${j}px) scale(${Ue});">
                <div class="pacom-plan-wrap">
                  <img class="pacom-plan-img" src="${le(k.plan.imageUrl)}" alt="${le(L?.name??"楼宇")} ${le(k.name)} 平面图" />
                  ${co(k,U,{selectedId:q,action:"filter-zone",detail:ne=>{if(de==="devices")return"";const he=Z.filter($e=>$e.floorId===k.id&&$e.logicalZoneId===ne.id).map($e=>$e.telemetry[de]).filter($e=>$e&&!$e.stale);if(de==="temp"){const $e=he.flatMap(Pe=>typeof Pe.value=="number"&&Pe.unit==="°C"?[Pe.value]:[]);return $e.length?`${($e.reduce((Pe,We)=>Pe+We,0)/$e.length).toFixed(1)} °C`:"暂无温度数据"}const Me=he.flatMap($e=>typeof $e.value=="boolean"?[$e.value]:[]);return Me.length?Me.some(Boolean)?"有人":"无人":"暂无占用数据"}})}
                  ${Z.filter(ne=>ne.planPoint).map(ne=>{const he=ve.some(Ke=>Ke.deviceId===ne.id&&Ke.status==="active"),Me=f&&S==="alarms",$e=q!=="all"&&ne.logicalZoneId!==q||Me&&!he,Pe=Me&&he?"background:var(--pacom-status-critical);":"",We=ne.planPoint.y*100;return`
                        <button type="button" class="pacom-pin ${ne.id===we&&xe?"is-selected":""} ${ne.connectivity==="offline"?"pacom-pin--offline":""} ${$e?"pacom-pin--dimmed":""}"
                          style="left:${(ne.planPoint.x*100).toFixed(2)}%; top:${We.toFixed(2)}%; ${Pe}"
                          data-pin-device="${le(ne.id)}" title="${le(ne.name)}">
                          <span class="pacom-dot ${he?"pacom-dot--critical":ne.connectivity==="online"?"pacom-dot--online":"pacom-dot--offline"}"></span>
                          <span>${le(Po(ne))}</span>
                        </button>`}).join("")}
                </div>
              </div>`:`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                  <div class="dep-empty-card" style="max-width:440px;">
                    <div class="dep-empty-icon">${ce("layers",20)}</div>
                    <strong style="font-size:16px; line-height:24px; font-weight:500; color:var(--pacom-text-primary);">${le(L?.name??"")} ${le(k?.name??"当前楼层")} 暂未上传 2D 平面底图</strong>
                    <span class="pacom-row-sub">完成底图上传与设备标记后，即可在此实时查看点位与控制设备。</span>
                    ${n.scope.visibleModules.includes("deployment")?`<a class="pacom-btn pacom-btn--primary" style="text-decoration:none;" href="#deployment?sec=floors&floor=${encodeURIComponent(k?.id??"")}">前往系统部署上传底图 →</a>`:""}
                  </div>
                </div>`}
      </div>
    `}function fn(){if(w.level!=="floor"||!xe)return"";const T=Z.find(Oe=>Oe.id===we);if(!T)return"";const Y=T.category==="lighting",P=T.category==="hvac",k=zn(T,"dimming"),L=typeof k=="number"?k:50,U=zn(T,"setpoint"),ne=typeof U=="number"?U:24,he=I.has(T.id),Me=ve.filter(Oe=>Oe.deviceId===T.id&&Oe.status==="active"),$e=Ae.filter(Oe=>Oe.deviceId===T.id&&Oe.status!=="closed"),Pe=T.hardwareBinding?.gatewayId,We=Pe?Z.find(Oe=>Oe.id===Pe)?.name??`已绑定网关（${Pe}，详情不可见）`:"未绑定上游网关",Ke=_e,$t=E?Y?[{label:"当前开关",value:L>0?"开启":"关闭"},{label:"当前亮度",value:`${L}%`},{label:"实时功率",value:L>0?`${Math.round(L*1.4)} W`:"0 W"},{label:"运行模式",value:he?"人工覆盖":"自动策略"}]:P?[{label:"室内温度",value:`${T.telemetry.temp?.value??"23.8"}°C`},{label:"设定温度",value:`${ne.toFixed(1)}°C`},{label:"运行工况",value:T.connectivity==="online"?"制冷运行":"通信离线"},{label:"控制模式",value:he?"人工覆盖":"自动策略"}]:T.category==="sensor"?[{label:"实时温度",value:`${T.telemetry.temp?.value??"23.4"}°C`},{label:"相对湿度",value:`${T.telemetry.humidity?.value??"52"}%`},{label:"CO₂ 浓度",value:`${T.telemetry.co2?.value??"485"} ppm`},{label:"采集状态",value:T.connectivity==="online"?"正常上报":"断流异常"}]:[{label:"通信状态",value:T.connectivity==="online"?"已连通":"离线"},{label:"通信协议",value:T.hardwareBinding?.protocol.toUpperCase()??"BACNET"},{label:"网络地址",value:T.hardwareBinding?.networkAddress??"-"},{label:"心跳延迟",value:T.connectivity==="online"?"18 ms":"--"}]:Object.values(T.telemetry).map(Oe=>({label:Oe.label||Oe.key,value:zn(T,Oe.key)===null?"暂无数据":`${Oe.value}${Oe.unit??""}`}));return`
      <aside class="pacom-drawer" aria-label="设备详情与控制">
        <div class="pacom-drawer-head">
          <div style="min-width:0;">
            <h2 class="pacom-drawer-title">${le(T.name)}</h2>
            <div class="pacom-row-sub">${le(wt(T.logicalZoneId))} ｜ ${le(To[T.category])}</div>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <span class="pacom-badge ${T.connectivity==="online"?"pacom-badge--online":"pacom-badge--critical"}">
              ${T.connectivity==="online"?"在线":"离线"}
            </span>
            <button type="button" class="pacom-drawer-close" data-role="close-drawer" aria-label="关闭设备详情" title="关闭（Esc）">
              ${ce("x",16)}
            </button>
          </div>
        </div>

        <div class="pacom-tabs" role="tablist" aria-label="设备档案分页" style="width:100%; justify-content:space-between;">
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${qe==="control"}" data-drawer-tab="control">控制与工况</button>
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${qe==="trend"}" data-drawer-tab="trend">趋势与告警${Me.length>0?` (${Me.length})`:""}</button>
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${qe==="profile"}" data-drawer-tab="profile">档案与图纸</button>
        </div>

        ${qe==="control"?`
            <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:6px;">
              ${$t.length?"":'<p class="pacom-row-sub">暂无遥测数据</p>'}
              ${$t.map(Oe=>`
                  <div class="pacom-control-box" style="padding:8px 10px; gap:2px;">
                    <span class="pacom-row-sub">${le(Oe.label)}</span>
                    <strong style="font-size:13px; font-weight:500;">${le(Oe.value)}</strong>
                  </div>`).join("")}
            </div>

            ${P&&E?`
                <div class="pacom-schematic-strip" aria-label="暖通工况简图">
                  <div style="display:flex; justify-content:space-between; align-items:center; font-size:12px;">
                    <span style="font-weight:500; color:var(--pacom-text-primary);">实时气流工况示意</span>
                    <span class="pacom-row-sub">${T.connectivity==="online"?"制冷运转":"通信离线"}</span>
                  </div>
                  <svg viewBox="0 0 300 44" style="width:100%; height:44px; display:block;">
                    <line x1="10" y1="22" x2="290" y2="22" stroke="oklch(85.12% 0 107)" stroke-width="2" stroke-dasharray="4 3" />
                    <rect x="12" y="10" width="46" height="24" rx="6" fill="var(--pacom-surface-card)" stroke="oklch(82% 0 107)" />
                    <text x="35" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-secondary)">回风 ${le(T.telemetry.temp?.value??"23.8")}°</text>
                    <rect x="80" y="8" width="54" height="28" rx="6" fill="${T.connectivity==="online"?"oklch(95% 0.04 145)":"var(--pacom-surface-recessed)"}" stroke="${T.connectivity==="online"?"var(--pacom-status-online)":"oklch(82% 0 107)"}" />
                    <text x="107" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">${T.connectivity==="online"?"冷盘管 开":"盘管 离线"}</text>
                    <circle cx="172" cy="22" r="13" fill="var(--pacom-surface-card)" stroke="${T.connectivity==="online"?"var(--pacom-accent-solid)":"oklch(75% 0 107)"}" stroke-width="1.5" />
                    <text x="172" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">风机</text>
                    <rect x="208" y="10" width="78" height="24" rx="6" fill="var(--pacom-surface-card)" stroke="var(--pacom-accent-solid)" />
                    <text x="247" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">送风 ${ne.toFixed(1)}°C</text>
                  </svg>
                </div>`:""}

            ${Y||P?`
                <div class="pacom-control-box">
                  <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span style="font-weight:500; font-size:13px;">实时控制（网关逐设备回读）</span>
                    ${he&&l?`<button type="button" class="pacom-btn pacom-btn--ghost" style="height:24px; padding:0 8px; font-size:12px;" data-release-override="${le(T.id)}">恢复自动策略</button>`:l?"":'<span class="pacom-badge pacom-badge--neutral">只读</span>'}
                  </div>
                  ${T.connectivity==="offline"?'<div class="pacom-row-sub" style="color:var(--pacom-status-warning);">当前设备离线，下发后将返回网关回读超时回执。</div>':""}
                  ${Y?`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" data-ctrl-cmd="lighting.power" data-ctrl-val="true" ${l&&fa(T,"lighting.power")&&!ke?"":"disabled"}>开灯</button>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="lighting.power" data-ctrl-val="false" ${l&&fa(T,"lighting.power")&&!ke?"":"disabled"}>关灯</button>
                      </div>
                      <label style="font-size:12px; display:flex; flex-direction:column; gap:4px;">
                        亮度目标：<strong>${k===null&&!E?"待选择":`${L}%`}</strong>
                        <input type="range" name="ctrlDimming" min="0" max="100" step="10" value="${L}" data-ctrl-slider="lighting.dimming" ${l&&fa(T,"lighting.dimming")&&!ke?"":"disabled"} />
                      </label>`:`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.power" data-ctrl-val="true" ${l&&fa(T,"hvac.power")&&!ke?"":"disabled"}>开机</button>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.power" data-ctrl-val="false" ${l&&fa(T,"hvac.power")&&!ke?"":"disabled"}>关机</button>
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <span style="font-size:12px;">设定温度：</span>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.setpoint" data-ctrl-val="${ne-.5}" ${l&&fa(T,"hvac.setpoint")&&typeof U=="number"&&!ke?"":"disabled"}>-0.5°C</button>
                        <strong>${ne.toFixed(1)}°C</strong>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.setpoint" data-ctrl-val="${ne+.5}" ${l&&fa(T,"hvac.setpoint")&&typeof U=="number"&&!ke?"":"disabled"}>+0.5°C</button>
                      </div>`}
                </div>`:""}

            ${G?`
                <div class="pacom-control-box">
                  <div style="font-size:12px; font-weight:500;">最近批次：<code>${le(G.batchId)}</code></div>
                  <div class="pacom-receipt-list">
                    ${G.receipts.map(Oe=>{const mt=Pl[Oe.status]??{text:Oe.status,badge:"pacom-badge--neutral"};return`
                          <div class="pacom-receipt-item">
                            <div>
                              <div><strong>${le(Oe.deviceId)}</strong> ｜ ${le(Oe.command)} → ${le(Oe.targetValue)}</div>
                              ${Oe.errorMessage?`<div style="color:var(--pacom-status-critical);">${le(Oe.errorMessage)}</div>`:""}
                            </div>
                            <span class="pacom-badge ${mt.badge}">${mt.text}</span>
                          </div>`}).join("")}
                  </div>
                </div>`:""}`:qe==="trend"?`
              <div class="pacom-control-box" style="padding:10px 12px; gap:6px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span class="pacom-row-sub">近 24 小时趋势（${Y?"亮度 %":P?"温度 °C":T.category==="sensor"?"室内温度 °C":"链路延迟 ms"}）</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost" style="height:22px; padding:0 6px; font-size:12px;" data-go-timeseries="${le(T.id)}">查看完整时序 →</button>
                </div>
                ${E?`<svg viewBox="0 0 280 48" style="width:100%; height:48px; display:block;">
                  <line x1="0" y1="24" x2="280" y2="24" stroke="oklch(82% 0 107)" stroke-dasharray="3 3" />
                  <polyline fill="none" stroke="${T.connectivity==="online"?"var(--pacom-accent-solid)":"var(--pacom-status-offline)"}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="${Y?"0,38 40,38 80,16 120,12 160,14 200,20 240,14 280,16":P?"0,28 40,30 80,25 120,20 160,18 200,22 240,24 280,20":"0,24 40,25 80,23 120,21 160,20 200,22 240,21 280,22"}" />
                </svg>`:'<span class="pacom-row-sub">暂无已接入的历史趋势</span>'}
              </div>

              <div class="pacom-control-box" style="gap:6px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span style="font-size:12px; font-weight:500;">本机活跃告警与未结工单</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost" style="height:22px; padding:0 6px; font-size:12px;" data-go-alarms="1">告警工单 →</button>
                </div>
                ${Me.length===0&&$e.length===0?`<div class="pacom-row-sub">${N||R?"告警或工单读取不完整":"当前设备没有未处理告警或未结工单。"}</div>`:`${Me.map(Oe=>`
                          <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-alarm-id="${le(Oe.id)}">
                            <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${le(Oe.title)}</span>
                            <span class="pacom-badge pacom-badge--warning">去诊断 →</span>
                          </button>`).join("")}${$e.map(Oe=>`
                          <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-wo-id="${le(Oe.id)}">
                            <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${le(Oe.title)}</span>
                            <span class="pacom-badge pacom-badge--accent">查看工单 →</span>
                          </button>`).join("")}`}
              </div>`:`
              <div class="pacom-control-box" style="gap:6px;">
                <span style="font-size:12px; font-weight:500;">上下游拓扑关系（Twin Relationships）</span>
                <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap; font-size:12px;">
                  <span class="pacom-badge pacom-badge--neutral">${le(We)}</span>
                  <span class="pacom-row-sub">→</span>
                  <span class="pacom-badge pacom-badge--accent">${le(Po(T))}</span>
                  <span class="pacom-row-sub">→</span>
                  <span class="pacom-badge pacom-badge--online">${le(wt(T.logicalZoneId).replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</span>
                </div>
              </div>

              <div class="pacom-control-box" style="gap:6px;">
                <span style="font-size:12px; font-weight:500;">关联竣工图纸与设备手册</span>
                ${Re?`<div class="pacom-info-banner">${le(Re)}</div>`:""}
                ${Ke.length===0?`<div class="pacom-row-sub">${Ye?le(Ye):"当前楼层尚未上传竣工图纸或设备手册。"}</div>`:Ke.map(Oe=>`
                          <div class="pacom-receipt-item">
                            <span style="font-size:12px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${le(Oe.name)}">${le(Oe.name)}</span>
                            <button type="button" class="pacom-btn" style="height:24px; padding:0 8px; font-size:11px;" data-drawer-doc-id="${le(Oe.id)}" data-drawer-doc-name="${le(Oe.name)}" data-drawer-doc-url="${le(Oe.fileUrl??"")}">查阅</button>
                          </div>`).join("")}
              </div>

              <details class="pacom-tech-details" open>
                <summary><span>技术标识与硬件绑定</span>${ce("chevron-down",12)}</summary>
                <div class="pacom-kv-grid">
                  <span class="pacom-kv-label">设备编号</span><span><code>${le(T.id)}</code> ｜ v${T.version}</span>
                  <span class="pacom-kv-label">图上点位</span><span>${T.planPoint?`x=${T.planPoint.x.toFixed(2)}, y=${T.planPoint.y.toFixed(2)} (图 v${T.planPoint.planVersion})`:"未标记"}</span>
                  <span class="pacom-kv-label">物理安装</span><span>${T.physicalInstalled?"现场已确认":"待现场复核"}</span>
                  <span class="pacom-kv-label">硬件绑定</span><span>${T.hardwareBinding?`${T.hardwareBinding.protocol.toUpperCase()} ｜ ${T.hardwareBinding.networkAddress}`:"未绑定"}</span>
                </div>
              </details>`}
      </aside>
    `}function Vt(T,Y){const P=Le==="week",k=Z.flatMap(U=>{const ne=U.telemetry.temp;return U.connectivity==="online"&&ne&&!ne.stale&&(!ne.unit||["°C","℃","C"].includes(ne.unit))&&typeof ne.value=="number"&&Number.isFinite(ne.value)?[ne.value]:[]}),L=k.length?`${Number((k.reduce((U,ne)=>U+ne,0)/k.length).toFixed(1))}°C`:"暂无数据";return{isWeek:P,periodTitle:P?"本周运行汇总简报":"今日值班晨报",filename:P?"pacom-weekly-briefing.txt":"pacom-daily-briefing.txt",weatherLine:E?"广州 26°C 多云 ｜ 湿度 64% ｜ 舒适度达标 96.2%":"室外气象：暂无数据 ｜ 舒适度：暂无数据",energyLabel:P?"本周累计节能":"昨日能耗偏差",energyValue:E?P?"-7.1%（省 ¥342）":"-6.4%（省 ¥48）":"暂无数据",tempDisplay:L,onlineDisplay:je("devices",`${T}/${Z.length}`),alarmDisplay:je("alarms",Y),offlineCount:je("devices",Z.filter(U=>U.connectivity==="offline").length),overrideCount:Z.filter(U=>I.has(U.id)).length,openWorkOrderCount:je("orders",Ae.filter(U=>U.status!=="closed").length)}}function na(T,Y){if(!Fe)return"";const P=Vt(T,Y),k=ve.filter(L=>L.status==="active").slice(0,2);return`
      <div class="pacom-briefing-pop" style="width:420px; top:48px; right:20px;" role="dialog" aria-label="运行简报" data-role="briefing-pop">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
          <div>
            <strong style="font-size:14px; font-weight:500;">${le(lt(w))} ${P.periodTitle}</strong>
            <div class="pacom-row-sub">${le(P.weatherLine)}</div>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <div class="pacom-tabs">
              <button type="button" class="pacom-tab" style="height:24px; padding:0 8px; font-size:12px;" aria-selected="${!P.isWeek}" data-briefing-period="today">今日值班</button>
              <button type="button" class="pacom-tab" style="height:24px; padding:0 8px; font-size:12px;" aria-selected="${P.isWeek}" data-briefing-period="week">本周汇总</button>
            </div>
            <button type="button" class="pacom-drawer-close" data-toggle-briefing="1" aria-label="关闭简报">${ce("x",16)}</button>
          </div>
        </div>
        <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:6px;">
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">${P.energyLabel}</span><strong style="color:${E?"var(--pacom-status-online)":"var(--pacom-text-secondary)"};">${le(P.energyValue)}</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">当前测点均温 / 在线设备</span><strong>${le(P.tempDisplay)} ｜ ${P.onlineDisplay}</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">待处理告警 / 离线</span><strong style="color:var(--pacom-status-warning);">${P.alarmDisplay} 告警 ｜ ${P.offlineCount} 离线</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">本次确认覆盖 / 未结工单</span><strong>${P.overrideCount} 覆盖 ｜ ${P.openWorkOrderCount} 工单</strong></div>
        </div>
        ${k.length>0?`<div style="display:flex; flex-direction:column; gap:5px;">
                <span class="pacom-row-sub">优先关注事项（点击直达）</span>
                ${k.map(L=>`
                    <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-alarm-id="${le(L.id)}">
                      <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${le(L.title)}</span>
                      <span class="pacom-badge pacom-badge--warning">去处置 →</span>
                    </button>`).join("")}
              </div>`:""}
        <div style="display:flex; justify-content:space-between; gap:8px;">
          <button type="button" class="pacom-btn" data-export-briefing="1">导出简报 (.txt)</button>
          <button type="button" class="pacom-btn pacom-btn--primary" data-go-alarms="1">进入告警工单 →</button>
        </div>
      </div>
    `}function rt(){if(st){e.innerHTML=`<div class="pacom-shell"><header class="pacom-header"><h1 class="pacom-title">首页</h1>${ca({tree:o,session:n,scope:w,isOpen:c,searchKeyword:W})}</header><p class="pacom-empty" role="status">正在读取当前空间…</p></div>`,Bt();return}if(o.projects.length===0){const U=n.scope.canEditDeployment;e.innerHTML=`
        <div class="pacom-shell" style="position:relative;">
          <header class="pacom-header">
            <div class="pacom-header-top">
              <div class="pacom-title-group">
                <h1 class="pacom-title">首页</h1>
                ${ca({tree:o,session:n,scope:w,isOpen:!1,searchKeyword:""})}
              </div>
            </div>
          </header>
          <main class="pacom-spatial-stage" style="display:flex; align-items:center; justify-content:center; padding:24px;">
            <div class="dep-empty-card" style="max-width:520px; width:100%; background:var(--pacom-surface-card);">
              <div class="dep-empty-icon">${ce("building-2",20)}</div>
              ${U?`<strong style="font-size:16px; font-weight:500; color:var(--pacom-text-primary);">尚未创建任何项目</strong>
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
      `,e.querySelector("[data-go-create-first-project]")?.addEventListener("click",()=>{window.location.hash="#deployment?sec=projects&new=project"}),e.querySelector("[data-go-account]")?.addEventListener("click",()=>{window.location.hash="#account"});return}const T=ve.filter(U=>U.status==="active").length,Y=Z.filter(U=>U.connectivity==="online").length,P=Vt(Y,T),k=[];N&&k.push(N),R&&k.push(R),O.length>0&&k.push(...O);const L=P.tempDisplay!=="暂无数据"?`${P.onlineDisplay} 在线 ｜ ${P.tempDisplay} ｜ 简报`:`${P.onlineDisplay} 在线 ｜ 简报`;e.innerHTML=`
      <div class="pacom-shell" style="position:relative;">
        <header class="pacom-header">
          <div class="pacom-header-top">
            <div class="pacom-title-group">
              <h1 class="pacom-title">首页</h1>
              ${ca({tree:o,session:n,scope:w,alarmFloorIds:Array.from(new Set(ve.filter(U=>U.status==="active").map(U=>U.floorId))),isOpen:c,searchKeyword:W})}
            </div>

            <div class="pacom-header-meta" style="flex-shrink:0;">
              ${ae?'<span class="pacom-badge pacom-badge--warning"><span class="pacom-dot pacom-dot--warning"></span>设备数据异常</span>':`<button type="button" class="pacom-pulse-btn" data-toggle-briefing="1" aria-expanded="${Fe}" title="点击查看运行简报">
                      <span class="pacom-dot ${k.length>0?"pacom-dot--warning":"pacom-dot--online"}"></span>
                      <span>${le(L)}</span>
                      <span style="display:inline-flex; color:var(--pacom-text-secondary);">${Tl}</span>
                    </button>`}
            </div>
          </div>
        </header>

        ${ye?`<p class="pacom-info-banner" role="status">${le(ye)}</p>`:""}
        ${na(Y,T)}

        <main class="pacom-spatial-stage">
          ${k.length>0?`<div class="pacom-alert-banner" data-role="partial-load-banner" style="position:absolute; top:12px; left:50%; transform:translateX(-50%); z-index:22; max-width:min(760px, 90%);">
                  部分数据读取受限或失败：${le(k.slice(0,3).join("；"))}${k.length>3?` 等 ${k.length} 项`:""}
                </div>`:""}
          ${kt(T)}
          ${Ka()}
          ${Yt()}
          ${mn(Y,T)}
          ${fn()}
        </main>
      </div>
    `,Ya()}function Bt(){Za(e,{onToggle:()=>{c=!c,c&&(Fe=!1,f=!1),rt(),c&&e.querySelector("[data-global-space-search]")?.focus()},onSearch:T=>{W=T,rt();const Y=e.querySelector("[data-global-space-search]");Y&&(Y.focus(),Y.setSelectionRange(T.length,T.length))},onPick:T=>{c=!1,vt(T)}})}function Ya(){Bt(),e.querySelectorAll("[data-nav-scope]").forEach(k=>{k.addEventListener("click",L=>{L.stopPropagation(),k.dataset.navScope&&vt(da(k.dataset.navScope))})}),e.querySelectorAll("[data-hud-tab]").forEach(k=>{k.addEventListener("click",L=>{L.stopPropagation();const U=k.dataset.hudTab;f&&S===U?f=!1:(S=U,f=!0,c=!1,Fe=!1),rt()})}),e.querySelectorAll("[data-toggle-hud]").forEach(k=>{k.addEventListener("click",L=>{L.stopPropagation(),f=!f,f&&(c=!1,Fe=!1),rt()})}),e.querySelectorAll("[data-close-hud]").forEach(k=>{k.addEventListener("click",L=>{L.stopPropagation(),f=!1,rt()})});const T=e.querySelector('[data-role="search"]');T?.addEventListener("focus",()=>{f||(f=!0,c=!1,Fe=!1,Nt())}),T?.addEventListener("input",k=>{Q=k.currentTarget.value,f=!0,Nt()}),e.querySelector('[data-role="category"]')?.addEventListener("change",k=>{te=k.currentTarget.value,rt()}),e.querySelectorAll("[data-filter-zone]").forEach(k=>{k.addEventListener("click",L=>{L.stopPropagation(),q=k.dataset.filterZone??"all",rt()})}),e.querySelectorAll("[data-select-device]").forEach(k=>{k.addEventListener("click",L=>{L.target.tagName!=="INPUT"&&(we=k.dataset.selectDevice??null,xe=!0,rt())})}),e.querySelectorAll("[data-check-device]").forEach(k=>{k.addEventListener("change",()=>{const L=k.dataset.checkDevice;L&&(k.checked?V.add(L):V.delete(L),rt())})}),e.querySelectorAll("[data-pin-device]").forEach(k=>{k.addEventListener("click",L=>{L.stopPropagation(),we=k.dataset.pinDevice??null,xe=!0,c=!1,Fe=!1,rt()})}),e.querySelector('[data-role="close-drawer"]')?.addEventListener("click",()=>{xe=!1,rt()}),e.querySelectorAll("[data-drawer-tab]").forEach(k=>{k.addEventListener("click",()=>{qe=k.dataset.drawerTab??"control",Re="",rt()})}),e.querySelectorAll("[data-drawer-doc-id]").forEach(k=>{k.addEventListener("click",async()=>{const L=k.dataset.drawerDocId??"",U=k.dataset.drawerDocName??"未命名文档";let ne=k.dataset.drawerDocUrl??"";try{if(L&&t.getFloorDocContent){const he=await t.getFloorDocContent(L);he?.fileUrl&&(ne=he.fileUrl)}ne?(typeof window.open=="function"&&window.open(ne,"_blank","noopener,noreferrer"),Re=`已打开「${U}」。`):Re=`文档「${U}」暂未关联可访问文件。`}catch(he){Re=`文档「${U}」读取失败：${he instanceof Error?he.message:String(he)}`}rt()})}),e.querySelectorAll("[data-briefing-period]").forEach(k=>{k.addEventListener("click",()=>{Le=k.dataset.briefingPeriod??"today",rt()})}),e.querySelectorAll("[data-go-alarm-id]").forEach(k=>{k.addEventListener("click",()=>{const L=k.dataset.goAlarmId??"";window.location.hash=L?`#alarms?alarm=${encodeURIComponent(L)}`:"#alarms"})}),e.querySelectorAll("[data-go-wo-id]").forEach(k=>{k.addEventListener("click",()=>{const L=k.dataset.goWoId??"";window.location.hash=L?`#alarms?wo=${encodeURIComponent(L)}`:"#alarms"})}),e.querySelector("[data-release-override]")?.addEventListener("click",k=>{const L=k.currentTarget.dataset.releaseOverride;L&&Rt([L],"device.restore_auto",!0)}),e.querySelectorAll("[data-zone-power]").forEach(k=>{k.addEventListener("click",L=>{L.stopPropagation();const U=k.dataset.zonePower,ne=k.dataset.zoneVal==="true";if(!U)return;const he=Z.filter($e=>$e.logicalZoneId===U&&$e.category==="lighting").map($e=>$e.id),Me=Z.filter($e=>$e.logicalZoneId===U&&$e.category==="hvac").map($e=>$e.id);he.length?Rt(he,"lighting.power",ne):Me.length&&Rt(Me,"hvac.power",ne)})}),e.querySelectorAll("[data-locate-device]").forEach(k=>{k.addEventListener("click",()=>{const L=k.dataset.locateDevice;L&&(we=L,xe=!0,f=!1,rt())})}),e.querySelectorAll("[data-go-alarms]").forEach(k=>{k.addEventListener("click",()=>{window.location.hash="#alarms"})}),e.querySelectorAll("[data-go-analysis]").forEach(k=>{k.addEventListener("click",()=>{const L=k.dataset.goAnalysis||"energy";window.location.hash=`#analysis?cat=${encodeURIComponent(L)}`})}),e.querySelectorAll("[data-go-timeseries]").forEach(k=>{k.addEventListener("click",()=>{const L=k.dataset.goTimeseries||"";window.location.hash=`#analysis?tab=timeseries&device=${encodeURIComponent(L)}`})}),e.querySelectorAll("[data-toggle-briefing]").forEach(k=>{k.addEventListener("click",L=>{L.stopPropagation(),Fe=!Fe,Fe&&(c=!1,f=!1),rt()})}),e.querySelector("[data-export-briefing]")?.addEventListener("click",()=>{const k=Z.filter(Pe=>Pe.connectivity==="online").length,L=ve.filter(Pe=>Pe.status==="active").length,U=Vt(k,L),ne=[`PACOM Station ${U.periodTitle}（${lt(w)}）`,`生成时间：${new Date().toLocaleString("zh-CN")}`,U.weatherLine,`${U.energyLabel}：${U.energyValue}`,`当前有效测点均温：${U.tempDisplay}`,`设备在线：${U.onlineDisplay}（离线 ${U.offlineCount} 台）`,`待处理告警：${U.alarmDisplay}`,`本次确认人工覆盖：${U.overrideCount} 台 ｜ 未结工单：${U.openWorkOrderCount} 项`].join(`
`),he=new Blob([ne],{type:"text/plain;charset=utf-8;"}),Me=URL.createObjectURL(he),$e=document.createElement("a");$e.href=Me,$e.download=U.filename,$e.click(),URL.revokeObjectURL(Me)}),e.querySelectorAll("[data-ctrl-cmd]").forEach(k=>{k.addEventListener("click",()=>{if(!we||!k.dataset.ctrlCmd)return;const L=k.dataset.ctrlVal??"",U=L==="true"?!0:L==="false"?!1:Number(L);Rt([we],k.dataset.ctrlCmd,U)})}),e.querySelector("[data-ctrl-slider]")?.addEventListener("change",k=>{const L=k.currentTarget;!we||!L.dataset.ctrlSlider||Rt([we],L.dataset.ctrlSlider,Number(L.value))}),e.querySelectorAll("[data-batch-cmd]").forEach(k=>{k.addEventListener("click",()=>{const L=Array.from(V),U=k.dataset.batchVal??"",ne=U==="true"?!0:U==="false"?!1:U;Rt(L,k.dataset.batchCmd,ne)})}),e.querySelectorAll("[data-ack-alarm]").forEach(k=>{k.addEventListener("click",async()=>{if(!k.dataset.ackAlarm||w.level!=="floor"||!d||!ve.some(he=>he.id===k.dataset.ackAlarm)||k.disabled)return;k.disabled=!0;const L=w.floorId,U=me;let ne=!1;try{await t.acknowledgeAlarm(k.dataset.ackAlarm,"首页快速确认"),ne=!0;const he=await t.listAlarms(L);if(z||U!==me||w.level!=="floor"||w.floorId!==L)return;C=he,se(L),ye="",X.alarms.delete(L),N=null,rt()}catch(he){if(z||U!==me)return;ne&&(N=H(he,"告警列表"),X.alarms.add(L)),ye=ne?"已确认，告警列表刷新失败。":H(he,"告警确认"),rt()}})}),e.querySelectorAll("[data-canvas-layer]").forEach(k=>{k.addEventListener("click",()=>{const L=k.dataset.canvasLayer;L&&(de=L,rt())})}),e.querySelectorAll("[data-zoom]").forEach(k=>{k.addEventListener("click",()=>{const L=k.dataset.zoom;L==="in"?Ue=Math.min(2.6,Number((Ue+.2).toFixed(2))):L==="out"?Ue=Math.max(.6,Number((Ue-.2).toFixed(2))):(Ue=1,Te=0,j=0),Kt()})}),e.querySelector('[data-role="elevation-scrubber"]')?.addEventListener("wheel",k=>{k.preventDefault();const L=w;if(L.level!=="building"&&L.level!=="floor")return;const U=ze(L.buildingId),ne=[...$?[{level:"building",projectId:L.projectId,buildingId:L.buildingId}]:[],...U.map($e=>({level:"floor",projectId:L.projectId,buildingId:L.buildingId,floorId:$e.id}))],he=ne.findIndex($e=>$e.level==="building"?L.level==="building":$e.level==="floor"&&L.level==="floor"&&$e.floorId===L.floorId);if(he<0)return;const Me=Math.max(0,Math.min(ne.length-1,he+(k.deltaY>0?1:-1)));Me!==he&&ne[Me]&&vt(ne[Me])},{passive:!1});const P=e.querySelector('[data-role="canvas-stage"]');if(P&&!ae){let k=!1,L=!1,U=0,ne=0,he=0,Me=0;P.addEventListener("pointerdown",Pe=>{Pe.target?.closest("button, [data-filter-zone], input, select, .pacom-drawer, .pacom-hud-search-wrap")||(k=!0,L=!1,U=Pe.clientX,ne=Pe.clientY,he=Te,Me=j,P.classList.add("is-panning"),P.setPointerCapture?.(Pe.pointerId))}),P.addEventListener("pointermove",Pe=>{if(!k)return;const We=Pe.clientX-U,Ke=Pe.clientY-ne;(Math.abs(We)>3||Math.abs(Ke)>3)&&(L=!0),Te=he+We,j=Me+Ke,Kt()});const $e=()=>{k&&(k=!1,P.classList.remove("is-panning"),!L&&(f||c||Fe)&&(f=!1,c=!1,Fe=!1,rt()))};P.addEventListener("pointerup",$e),P.addEventListener("pointercancel",$e),P.addEventListener("wheel",Pe=>{Pe.preventDefault();const We=Pe.deltaY<0?.12:-.12;Ue=Math.max(.6,Math.min(2.6,Number((Ue+We).toFixed(2)))),Kt()},{passive:!1}),P.addEventListener("dblclick",Pe=>{Pe.target?.closest("button")||(Ue=1,Te=0,j=0,Kt())})}else e.querySelector(".pacom-spatial-stage")?.addEventListener("click",k=>{k.target?.closest("button, [data-filter-zone], input, select, .pacom-hud-search-wrap, .pacom-space-popover, .pacom-briefing-pop")||(f||c||Fe)&&(f=!1,c=!1,Fe=!1,rt())})}const Pt=T=>{T.key==="Escape"&&(c||Fe||f||xe)&&(c=!1,Fe=!1,f=!1,xe=!1,rt())};return e.addEventListener("keydown",Pt),await vt(w,!0),()=>{z=!0,me+=1,g&&(g(),g=null),e.removeEventListener("keydown",Pt)}}const Ol=new Set(["lighting","hvac","alarm_rules"]),Oo={lighting:"照明",hvac:"暖通",alarm_rules:"告警",cbm:"工时维保"},An=[{id:"comfort",title:"舒适优先",badge:"100% 准点达温",desc:"所有功能区在入驻时刻前全部达到设定温度，适合重要接待与精密实验时段。",estSaving:"预计节能 4%–6%",predictedStart:"08:02（提前 28 分钟）",savedHours:"2.4 小时"},{id:"balanced",title:"均衡节能（推荐）",badge:"动态预冷/预热",desc:"结合室外气象与历史热特性智能推迟开机，兼顾实验与办公舒适度。",estSaving:"预计节能 10%–14%",predictedStart:"08:12（推迟 18 分钟）",savedHours:"6.5 小时"},{id:"savings",title:"极致节能",badge:"无人区零新风",desc:"优先保障核心有人员区域，非占用区自动切入值守温区并降低新风负荷。",estSaving:"预计节能 16%–22%",predictedStart:"08:21（推迟 27 分钟）",savedHours:"10.8 小时"}];function Nl(e){const t=new Set;for(const n of e.actions)n.command.startsWith("lighting")?t.add("照明"):n.command.startsWith("hvac")?t.add("暖通"):t.add("综合");return Array.from(t)}function Ul(e,t,n){const o=n?"var(--pacom-accent-solid)":"var(--pacom-text-muted)";return`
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
  `}function No(e,t){return e?t.startsWith("lighting.")&&e.category!=="lighting"?{ok:!1,error:`设备「${e.name}」不支持照明指令（${t}）。`}:t.startsWith("hvac.")&&e.category!=="hvac"?{ok:!1,error:`设备「${e.name}」不支持暖通空调指令（${t}）。`}:e.category!=="lighting"&&e.category!=="hvac"?{ok:!1,error:`设备「${e.name}」为只读或基础设施类型，不支持场景控制指令。`}:{ok:!0}:{ok:!1,error:"目标设备不存在或不属于当前目标楼层。"}}function us(e){return e?.category==="hvac"?[{value:"hvac.setpoint",label:"空调设温 (°C)",defaultVal:"24"}]:e?.category==="lighting"?[{value:"lighting.dimming",label:"照明调光 (%)",defaultVal:"60"},{value:"lighting.power",label:"照明开关 (true/false)",defaultVal:"true"}]:[{value:"lighting.dimming",label:"照明调光 (%)",defaultVal:"60"},{value:"lighting.power",label:"照明开关 (true/false)",defaultVal:"true"},{value:"hvac.setpoint",label:"空调设温 (°C)",defaultVal:"24"}]}function Cn(e){const n=us(e)[0];return{deviceId:e?.id??"",command:n.value,targetValue:n.defaultVal}}function Vl(e){return e.receipts.length?e.receipts.some(t=>t.status==="timeout"||t.status==="failed"||t.status==="rejected")?"timeout":e.receipts.every(t=>t.status==="verified_success")?"verified":"pending":"pending"}function Hl(e,t){const n=t.trim();if(e==="lighting.power"){const l=n.toLowerCase();return l==="true"?{ok:!0,value:!0}:l==="false"?{ok:!0,value:!1}:{ok:!1,error:"照明开关目标值仅支持 true 或 false。"}}if(e==="lighting.dimming"){if(!n)return{ok:!1,error:"照明调光目标值不能为空，请输入 0–100 的数值。"};const l=Number(n);return Number.isFinite(l)?l<0||l>100?{ok:!1,error:`照明调光目标值 ${l} 超出允许范围（0–100%）。`}:{ok:!0,value:l}:{ok:!1,error:`无效的照明调光目标值「${n}」，请输入 0–100 的数值。`}}if(e==="hvac.setpoint"){if(!n)return{ok:!1,error:"空调设定温度不能为空，请输入 16–32°C 的数值。"};const l=Number(n);return Number.isFinite(l)?l<16||l>32?{ok:!1,error:`空调设定温度 ${l}°C 超出允许范围（16–32°C）。`}:{ok:!0,value:l}:{ok:!1,error:`无效的空调设定温度「${n}」，请输入 16–32°C 的数值。`}}if(!n)return{ok:!1,error:`指令 ${e} 的目标值不能为空。`};const o=Number(n);return Number.isFinite(o)?{ok:!0,value:o}:{ok:!1,error:`指令 ${e} 的目标值「${n}」无效。`}}function Wl(e,t){const n=e.floors.find(d=>d.id===t);if(!n)return t;const o=e.buildings.find(d=>d.id===n.buildingId);return[(o?e.projects.find(d=>d.id===o.projectId):void 0)?.name,o?.name,n.name].filter(Boolean).join(" / ")}function ms(e,t){const n=e.floors.find(l=>l.id===t);return n?e.buildings.find(l=>l.id===n.buildingId)?.projectId??"":""}function Uo(e,t){if(t.level==="floor"&&e.floors.some(d=>d.id===t.floorId)){const d=e.floors.find(p=>p.id===t.floorId),r=e.buildings.find(p=>p.id===d.buildingId);return{projectId:r?.projectId??"",scopeFloorIds:[d.id],defaultCreateFloorId:d.id,scopeLabel:[r?.name,d.name].filter(Boolean).join(" ")||d.name}}if(t.level==="building"&&e.buildings.some(d=>d.id===t.buildingId)){const d=e.buildings.find(m=>m.id===t.buildingId),r=e.floors.filter(m=>m.buildingId===d.id).map(m=>m.id);return{projectId:d.projectId,scopeFloorIds:r,defaultCreateFloorId:r[0]??"",scopeLabel:d.name}}if(t.level==="project"&&e.projects.some(d=>d.id===t.projectId)){const d=e.projects.find(p=>p.id===t.projectId),r=new Set(e.buildings.filter(p=>p.projectId===d.id).map(p=>p.id)),m=e.floors.filter(p=>r.has(p.buildingId)).map(p=>p.id);return{projectId:d.id,scopeFloorIds:m,defaultCreateFloorId:m[0]??"",scopeLabel:d.name}}const n=e.floors.map(d=>d.id),o=n[0]??"";return{projectId:o?ms(e,o):e.projects[0]?.id??"",scopeFloorIds:n,defaultCreateFloorId:o,scopeLabel:e.projects.length>1?`全部项目（${e.projects.length}）`:e.projects[0]?.name??"当前范围"}}const qn={projectId:"",calendar:{projectId:"",version:1,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:""},rules:[]};async function Zl(e,t,n){let o=La(),l=!1,d="";const r=await t.getSpatialTree(),m=ta(r,n.scope);let p=Uo(m,o),v=p.projectId,h=p.scopeFloorIds,y=p.defaultCreateFloorId,$=p.scopeLabel,F=[],w=qn,S=[];const f=new Map;let c=[],W=0,Q=!1,te=!1,q="",J="manual",Se="balanced",be="all",_=null,ge="",ue=!1,we="",xe="",qe=!1,Re=!1,Fe="all",Le=null,de="",E="";const I=t.mode==="demo",V=new Set,Z=new Map;let ve=0,Ae="",_e=I?[{id:"ov-hvac-01",name:"东侧实验区 FCU-01",reason:"现场手动设为 22.5°C（剩 2h 18m 自动释放）"}]:[];const G=I?[{id:"cmd-1",at:"今日 12:15",source:"自动排程",device:"西侧办公区主照明",action:"调光 → 50%",status:"verified"},{id:"cmd-2",at:"今日 10:42",source:"条件联动",device:"东侧实验区 FCU-01",action:"节能设定 → 24.5°C",status:"overridden"},{id:"cmd-3",at:"今日 08:12",source:"自动排程",device:"当前楼层空调机组",action:"OSS 动态预冷启动",status:"verified"},{id:"cmd-4",at:"昨日 21:30",source:"自动排程",device:"西侧办公区 VAV-02",action:"夜间关停",status:"timeout"}]:[],ae=I?[{id:"cbm-fcu-01",name:"FCU 滤网清洗与风机轴承检查",equipment:"东侧实验区 FCU-01",runtimeHours:482,thresholdHours:500,enabled:!0,lastReset:"2026-09-14（CMMS 关单自动重置）"},{id:"cbm-vav-02",name:"VAV 执行器行程标定与风阀巡检",equipment:"西侧办公区 VAV-02",runtimeHours:310,thresholdHours:600,enabled:!0,lastReset:"2026-10-02（CMMS 关单自动重置）"}]:[];let N=[];function R(){return y?f.get(y)??[]:[]}function O(){return I?[{id:"sch-morning",name:"工作日早间预冷与公区启动",windowLabel:`周一至周五 ｜ ${w.calendar.workdayStart} – ${w.calendar.workdayEnd}（节假日跳过）`,scope:`${$} 全部空调与公区照明`,ossManaged:!0,startHour:8.5,endHour:18.5,enabled:!0},{id:"sch-noon",name:"午间办公区柔光节能（50%）",windowLabel:"周一至周五 ｜ 12:15 – 13:45",scope:`${$} 开放办公区照明`,ossManaged:!1,startHour:12.25,endHour:13.75,enabled:!0},{id:"sch-night",name:"夜间值守巡检与非必要回路关闭",windowLabel:`每日 ｜ ${w.calendar.nightGuardStart} – 次日 ${w.calendar.nightGuardEnd}`,scope:`${$} 非实验室区域`,ossManaged:!1,startHour:21.5,endHour:6.5,enabled:!0}]:[]}let me=[];function De(ke,ie){if(!ke.batchId||ke.floorId!==ie.floorId)throw new Error("场景回执范围不一致。");const fe=[...ie.actions];for(const C of ke.receipts){const ee=fe.findIndex(se=>se.deviceId===C.deviceId&&se.command===C.command&&se.targetValue===C.targetValue);if(ee<0)throw new Error("场景回执的设备、指令或目标值不一致。");fe.splice(ee,1)}const x=Vl(ke);return fe.length&&x==="verified"?"pending":x}async function st(){const ke=++W,ie=[...h],fe=v;te=!0,c.forEach(Te=>Te()),c=[];let x=!1;const[C,ee,se]=await Promise.all([Promise.allSettled(ie.map(Te=>t.listScenes(Te))),fe?t.getRuntimeSettings(fe).catch(()=>(x=!0,qn)):Promise.resolve(qn),Promise.allSettled(ie.map(Te=>t.getFloorDevices(Te)))]);if(Q||ke!==W)return;V.clear();const X=[];fe&&(ee.projectId!==fe||ee.rules.some(Te=>Te.projectId!==fe))&&(x=!0),ve=C.filter(Te=>Te.status==="rejected").length,x&&X.push("项目策略读取失败");const je=new Map;C.forEach((Te,j)=>{const g=ie[j];Te.status==="fulfilled"&&n.scope.allowedZoneIds?.length&&se[j]?.status==="rejected"&&ve++,Te.status==="rejected"&&X.push(`${m.floors.find(oe=>oe.id===g)?.name??g} 场景读取失败`);const z=se[j],H=new Set(ka(z?.status==="fulfilled"?z.value:[],g,n.scope).map(oe=>oe.id));if(Te.status==="fulfilled")for(const oe of Te.value)oe.floorId!==g||n.scope.allowedZoneIds?.length&&!oe.actions.every(Be=>H.has(Be.deviceId))||je.has(oe.id)||je.set(oe.id,oe)}),F=Array.from(je.values()),w=x?qn:ee,q=x?"":fe,f.clear();const Ge=[];ie.forEach((Te,j)=>{const g=se[j];g?.status!=="fulfilled"&&(V.add(Te),X.push(`${m.floors.find(H=>H.id===Te)?.name??Te} 设备读取失败`));const z=g?.status==="fulfilled"?ka(g.value,Te,n.scope):[];f.set(Te,z),Ge.push(...z)}),S=Ge,Ae=X.join("；"),(!y||!ie.includes(y))&&(y=ie[0]??"");const Ue=R();N=[Cn(Ue[0])],me=O(),te=!1;for(const Te of ie){const j=t.subscribeFloorEvents(Te,async g=>{if(Q||ke!==W||g.type!=="control.receipt.updated")return;const z=Z.get(g.batchId);if(!z||z.scene.floorId!==Te)return;const H=++z.revision;try{const oe=await t.getControlBatch(g.batchId);if(Q||ke!==W||H!==z.revision)return;if(oe.batchId!==g.batchId)throw new Error("返回的回执批次不一致。");const Be=De(oe,z.scene),ze=G.find(nt=>nt.batchId===g.batchId);ze&&(ze.status=Be),_?.batchId===g.batchId&&(_=oe)}catch(oe){if(Q||ke!==W||H!==z.revision)return;E=oe instanceof Error?oe.message:"回执读取失败。"}ye()});c.push(j)}}await st();function ye(){const ke=ge.trim().toLowerCase(),ie=ke?F.filter(g=>`${g.name} ${g.description}`.toLowerCase().includes(ke)):F,fe=w.rules.filter(g=>Ol.has(g.category)),x=be==="all"?fe:be==="cbm"?[]:fe.filter(g=>g.category===be),C=be==="all"||be==="cbm",ee=Fe==="issues"?G.filter(g=>g.status!=="verified"):G,se=An.find(g=>g.id===Se)??An[1],X=n.scope.canControlDevices,je=n.scope.canEditScenes,Ge=n.scope.canEditSettings,Ue=n.scope.activeOverrides.find(g=>g.module==="settings"&&g.status==="active");e.innerHTML=`
      <div class="pacom-shell" style="position:relative;">
        <header class="pacom-header">
          <div class="pacom-header-top">
            <div class="pacom-title-group">
              <h1 class="pacom-title">场景</h1>
              ${ca({tree:m,session:n,scope:o,isOpen:l,searchKeyword:d})}
            </div>

            <div class="pacom-header-meta">
              ${J==="rules"?Ge?Ue?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>':""}
              ${I?`<button type="button" class="pacom-badge ${_e.length>0?"pacom-badge--warning":"pacom-badge--online"}" style="border:0; cursor:pointer; height:26px; padding:0 10px;" data-toggle-overrides="1" title="安全优先级：人工覆盖 > 快捷场景 > 条件联动 > 排程与节能">
                ${_e.length>0?`人工覆盖中：${_e.length} 台 ${ce("chevron-down",12)}`:`全部自动托管 ${ce("check",12)}`}
              </button>`:""}
              <button type="button" class="pacom-btn ${Re?"pacom-btn--primary":""}" data-toggle-cmdlog="1">执行日志（${G.length}）</button>
              ${J==="manual"?`<button class="pacom-btn pacom-btn--primary" data-toggle-create="1" ${je?"":"disabled"}>${ue?"收起表单":"+ 新建场景"}</button>`:J==="schedule_oss"?'<button class="pacom-btn" data-go-settings="1">调整工作日历 →</button>':""}
            </div>
          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="场景分类">
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${J==="manual"}" data-scene-tab="manual">快捷场景${ve===0?`（${F.length}）`:ve<h.length?`（已读 ${F.length}）`:""}</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${J==="schedule_oss"}" data-scene-tab="schedule_oss">排程与节能</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${J==="rules"}" data-scene-tab="rules">条件联动（${fe.length+ae.length}）</button>
          </nav>
        </header>

        ${qe?`
            <div class="pacom-briefing-pop" style="width:380px;" role="dialog" aria-label="人工覆盖设备管理">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <div>
                  <strong style="font-size:14px; font-weight:500;">人工覆盖中设备（${_e.length}）</strong>
                  <div class="pacom-row-sub">自动排程与节能策略已暂停，释放后恢复托管</div>
                </div>
                <button type="button" class="pacom-drawer-close" data-toggle-overrides="1" aria-label="关闭">${ce("x",16)}</button>
              </div>
              ${_e.length===0?'<div class="pacom-info-banner">当前无人工覆盖设备，所有可控设备均按自动策略运行。</div>':_e.map(g=>`
                        <div class="pacom-receipt-item">
                          <div>
                            <div style="font-weight:500; font-size:13px;">${a(g.name)}</div>
                            <div class="pacom-row-sub">${a(g.reason)}</div>
                          </div>
                          <button type="button" class="pacom-btn" data-release-one="${a(g.id)}" ${X?"":"disabled"}>恢复自动</button>
                        </div>`).join("")}
              ${_e.length>0?`<button type="button" class="pacom-btn pacom-btn--primary" data-release-all-overrides="1" ${X?"":"disabled"}>一键全部恢复自动策略</button>`:""}
            </div>`:""}

        ${Re?`
            <aside class="pacom-drawer-side" role="dialog" aria-label="策略指令执行流水">
              <div style="padding:14px 18px; border-bottom:var(--hw) solid var(--pacom-border-subtle); display:flex; justify-content:space-between; align-items:center; gap:8px;">
                <div>
                  <strong style="font-size:15px; font-weight:500;">策略执行日志（Viewing Commands）</strong>
                  <div class="pacom-row-sub">自动排程、联动与场景下发的实时回读流水</div>
                </div>
                <button type="button" class="pacom-drawer-close" data-toggle-cmdlog="1" aria-label="关闭执行日志">${ce("x",16)}</button>
              </div>
              <div style="padding:10px 18px; border-bottom:var(--hw) solid var(--pacom-border-subtle); display:flex; justify-content:space-between; align-items:center;">
                <div class="pacom-tabs">
                  <button class="pacom-tab" aria-selected="${Fe==="all"}" data-log-filter="all">全部（${G.length}）</button>
                  <button class="pacom-tab" aria-selected="${Fe==="issues"}" data-log-filter="issues">异常与被覆盖</button>
                </div>
                <span class="pacom-row-sub">共 ${ee.length} 条</span>
              </div>
              ${!I&&!ee.length?'<p class="pacom-row-sub">本次访问尚无符合条件的执行记录。</p>':""}
              <div style="flex:1; overflow-y:auto; padding:12px 18px; display:flex; flex-direction:column; gap:8px;">
                ${ee.map(g=>`
                    <div class="pacom-receipt-item" style="align-items:flex-start;">
                      <div style="display:flex; flex-direction:column; gap:2px;">
                        <div style="display:flex; align-items:center; gap:6px;">
                          <strong style="font-size:13px;">${a(g.device)}</strong>
                          <span class="pacom-badge pacom-badge--neutral">${a(g.source)}</span>
                        </div>
                        <span class="pacom-row-sub">${a(g.action)} ｜ ${a(g.at)}</span>
                      </div>
                      <span class="pacom-badge ${g.status==="verified"?"pacom-badge--online":g.status==="pending"?"pacom-badge--accent":g.status==="overridden"?"pacom-badge--warning":"pacom-badge--critical"}">
                        ${g.status==="verified"?"回读确认":g.status==="pending"?"等待回读":g.status==="overridden"?"覆盖跳过":"执行异常/超时"}
                      </span>
                    </div>`).join("")}
              </div>
            </aside>`:""}

        <div class="pacom-content-page" style="padding:6px 4px 28px;">
          ${de?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${a(de)}</span></div>`:""}
          ${Ae?`<div class="pacom-alert-banner" role="status">${a(Ae)} <button class="pacom-btn" data-retry-scenes>重新读取</button></div>`:""}
          ${E?`<div class="pacom-alert-banner">${a(E)}</div>`:""}

          ${J==="manual"?`
              ${_?`
                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <div style="display:flex; align-items:center; gap:8px;">
                        <h2 class="pacom-section-title">最近执行逐设备回执</h2>
                        <span class="pacom-badge pacom-badge--accent">批次 ${a(_.batchId)}</span>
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
                            ${_.receipts.map(g=>`
                                <tr>
                                  <td><code style="font-size:12px;">${a(g.deviceId)}</code></td>
                                  <td>${a(g.command)}</td>
                                  <td>${a(String(g.targetValue))}${g.errorMessage?`<div class="pacom-row-sub" style="color:var(--pacom-status-critical);">${a(g.errorMessage)}</div>`:""}</td>
                                  <td>
                                    <span class="pacom-badge ${g.status==="verified_success"?"pacom-badge--online":g.status==="timeout"?"pacom-badge--critical":"pacom-badge--accent"}">${a(g.status)}</span>
                                  </td>
                                </tr>`).join("")}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </section>`:""}

              ${ue?(()=>{const g=R();return`
                  <section class="pacom-section">
                    <h2 class="pacom-section-title">新建快捷场景（多设备动作编排）</h2>
                    <form class="pacom-settings-card" data-role="new-scene-form">
                      ${h.length>1?`
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title">目标楼层</span>
                              <span class="pacom-setting-desc">当前为多楼层范围，请明确新场景归属的具体楼层</span>
                            </div>
                            <div class="pacom-setting-control" style="width:min(320px,100%);">
                              <select class="pacom-select" name="createFloorId" data-create-floor aria-label="目标楼层" ${te?"disabled":""}>
                                ${h.map(z=>`<option value="${a(z)}" ${z===y?"selected":""}>${a(Wl(m,z))}</option>`).join("")}
                              </select>
                            </div>
                          </div>`:""}
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">场景名称与说明</span>
                          <span class="pacom-setting-desc">例如「实验区午休调光」「重要来访接待模式」</span>
                        </div>
                        <div class="pacom-setting-control" style="width:min(460px,100%); gap:8px;">
                          <input class="pacom-input" name="name" value="${a(we)}" placeholder="场景名称" required />
                          <input class="pacom-input" name="description" value="${a(xe)}" placeholder="联动效果说明" required />
                        </div>
                      </div>
                      <div class="pacom-setting-row" style="flex-direction:column; align-items:stretch; gap:8px;">
                        <div style="display:flex; justify-content:space-between; align-items:center;">
                          <span class="pacom-setting-title">联动动作列表（${N.length} 条）</span>
                          <button type="button" class="pacom-btn" data-add-draft-action="1" ${te||g.length===0?"disabled":""}>+ 添加动作行</button>
                        </div>
                        ${g.length===0?'<div class="pacom-info-banner">当前目标楼层暂无可控设备，无法添加场景动作。</div>':N.map((z,H)=>{const oe=g.find(ze=>ze.id===z.deviceId)??g[0],Be=us(oe);return`
                            <div style="display:grid; grid-template-columns:1.2fr 1fr 110px auto; gap:8px; align-items:center;">
                              <select class="pacom-select" name="draftDevice-${H}" data-draft-dev="${H}" aria-label="目标设备" ${te?"disabled":""}>
                                ${g.map(ze=>`<option value="${a(ze.id)}" ${ze.id===z.deviceId?"selected":""}>${a(ze.name)}</option>`).join("")}
                              </select>
                              <select class="pacom-select" name="draftCommand-${H}" data-draft-cmd="${H}" aria-label="执行指令" ${te?"disabled":""}>
                                ${Be.map(ze=>`<option value="${ze.value}" ${z.command===ze.value?"selected":""}>${a(ze.label)}</option>`).join("")}
                              </select>
                              <input class="pacom-input" name="draftTargetValue-${H}" data-draft-val="${H}" value="${a(z.targetValue)}" placeholder="目标值" aria-label="目标值" ${te?"disabled":""} />
                              <button type="button" class="pacom-btn pacom-btn--ghost" data-del-draft-action="${H}" ${N.length<=1?"disabled":""}>移除</button>
                            </div>`}).join("")}
                      </div>
                      <div class="pacom-setting-row" style="justify-content:flex-end;">
                        <button class="pacom-btn" type="button" data-toggle-create="1">取消</button>
                        <button class="pacom-btn pacom-btn--primary" type="submit" ${!je||te||!y||g.length===0?"disabled":""}>保存场景</button>
                      </div>
                    </form>
                  </section>`})():""}

              <div class="pacom-table-toolbar" style="padding:0; border:0;">
                <input class="pacom-input" name="sceneSearch" style="max-width:300px;" data-scene-search placeholder="搜索快捷场景名称或说明…" value="${a(ge)}" aria-label="搜索快捷场景" />
                <span class="pacom-row-sub">${ve?"已读取的场景":`共 ${ie.length} 个一键场景`}</span>
              </div>

              <div style="display:grid; grid-template-columns:repeat(auto-fill,minmax(320px,1fr)); gap:14px;">
                ${ie.length===0?`<div class="pacom-card" style="grid-column:1/-1;"><div class="pacom-empty-state"><strong>${ve?"当前范围的场景尚未读全":"暂无匹配场景"}</strong><span>可清空搜索条件或点击右上角新建快捷场景。</span></div></div>`:ie.map(g=>{const z=Nl(g),H=g.actions.slice(0,3).map(oe=>{const Be=S.find(nt=>nt.id===oe.deviceId)?.name.replace(/^东侧实验区\s*|^西侧办公区\s*/,"")??oe.deviceId,ze=oe.command==="lighting.dimming"?`亮度 ${oe.targetValue}%`:oe.command==="hvac.setpoint"?`设温 ${oe.targetValue}°C`:oe.targetValue?"开启":"关闭";return`<span class="pacom-badge pacom-badge--neutral">${a(Be)} → ${a(ze)}</span>`}).join("");return`
                            <section class="pacom-card" style="gap:10px;">
                              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                                <strong style="font-size:15px; font-weight:500;">${a(g.name)}</strong>
                                <div style="display:flex; gap:4px; flex-wrap:wrap;">
                                  ${z.map(oe=>`<span class="pacom-badge pacom-badge--accent">${a(oe)}</span>`).join("")}
                                  <span class="pacom-badge pacom-badge--neutral">${g.actions.length} 动作</span>
                                </div>
                              </div>
                              <p style="margin:0; font-size:13px; color:var(--pacom-text-secondary); line-height:20px;">${a(g.description)}</p>
                              <div style="display:flex; gap:6px; flex-wrap:wrap;">${H}</div>
                              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle); margin-top:auto;">
                                <div class="pacom-row-sub">
                                  最近执行：${a(g.lastExecutedAt?g.lastExecutedAt.slice(5,16).replace("T"," "):"尚未执行")}
                                </div>
                                <button class="pacom-btn pacom-btn--primary" data-exec-scene="${a(g.id)}" ${X?"":"disabled"}>一键执行</button>
                              </div>
                            </section>`}).join("")}
              </div>`:J==="schedule_oss"?I?`
                <div class="pacom-kpi-strip pacom-kpi-strip--3" role="region" aria-label="优化启停运行状态">
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">当前优化启停模式</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${se.title}</div>
                    <span class="pacom-kpi-delta">${se.estSaving}</span>
                  </div>
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">明日预测预启动时刻</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${se.predictedStart}</div>
                    <span class="pacom-kpi-delta">结合室外气象与热惯性动态计算</span>
                  </div>
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">本周累计节省运行工时</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${se.savedHours}</div>
                    <span class="pacom-kpi-delta">当前人工覆盖挂起：${_e.length} 台</span>
                  </div>
                </div>

                <section class="pacom-section">
                  <div class="pacom-section-head">
                    <h2 class="pacom-section-title">智能启停节能策略（OSS）</h2>
                    <span class="pacom-row-sub">作用于下方标记为「OSS 托管」的排程</span>
                  </div>
                  <div class="pacom-mode-grid">
                    ${An.map(g=>`
                      <button type="button" class="pacom-mode-card" aria-pressed="${Se===g.id}" data-oss-mode="${g.id}" ${X?"":"disabled"}>
                        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                          <strong style="font-size:15px; font-weight:500;">${g.title}</strong>
                          <span class="pacom-badge ${Se===g.id?"pacom-badge--online":"pacom-badge--neutral"}">${Se===g.id?"当前生效":g.badge}</span>
                        </div>
                        <span class="pacom-setting-desc">${g.desc}</span>
                        <span class="pacom-row-sub" style="margin-top:4px; color:var(--pacom-text-primary); font-weight:500;">${g.estSaving}</span>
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
                          ${me.map(g=>`
                              <tr>
                                <td>
                                  <div style="font-weight:500; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                    <span>${a(g.name)}</span>
                                    ${g.ossManaged?'<span class="pacom-badge pacom-badge--accent">OSS 托管</span>':""}
                                  </div>
                                  <div class="pacom-row-sub">${a(g.windowLabel)}</div>
                                </td>
                                <td>${Ul(g.startHour,g.endHour,g.enabled)}</td>
                                <td><span class="pacom-row-sub">${a(g.scope)}</span></td>
                                <td>
                                  <div style="display:flex; justify-content:flex-end; align-items:center; gap:8px;">
                                    <span class="pacom-row-sub">${g.enabled?"已启用":"已暂停"}</span>
                                    <button
                                      type="button"
                                      class="pacom-switch"
                                      role="switch"
                                      aria-checked="${g.enabled}"
                                      aria-label="切换排程 ${a(g.name)}"
                                      data-toggle-schedule="${a(g.id)}"
                                      ${X?"":"disabled"}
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
                      ${["all","lighting","hvac","alarm_rules","cbm"].map(g=>{const z=g==="all"?"全部":Oo[g]??g,H=g==="all"?fe.length+ae.length:g==="cbm"?ae.length:fe.filter(oe=>oe.category===g).length;return`
                            <button type="button" class="pacom-count-pill" aria-pressed="${be===g}" data-rule-cat="${g}">
                              <span>${z}</span><span class="pacom-count-num">${H}</span>
                            </button>`}).join("")}
                    </div>
                  </div>
                  <div class="pacom-settings-card">
                    ${x.map(g=>{const z=Le===g.id;return`
                          <div class="pacom-setting-row" style="flex-direction:column; align-items:stretch; gap:10px;">
                            <div style="display:flex; align-items:center; justify-content:space-between; gap:16px; flex-wrap:wrap;">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">
                                  <span class="pacom-badge pacom-badge--accent">${a(Oo[g.category]??g.category)}</span>
                                  <span>${a(g.name)}</span>
                                  <span class="pacom-badge pacom-badge--neutral">v${g.version}</span>
                                </span>
                                <span class="pacom-setting-desc">${a(g.summary)} ｜ 范围：${a(g.scopeLabel)} ｜ 回执：${a(g.receiptSummary??"暂无回执")}</span>
                              </div>
                              <div class="pacom-setting-control">
                                <button type="button" class="pacom-btn pacom-btn--ghost" data-expand-rule="${a(g.id)}">${z?"收起逻辑":"查看逻辑"}</button>
                                <span class="pacom-row-sub">${g.enabled?"已启用":"已停用"}</span>
                                <button
                                  type="button"
                                  class="pacom-switch"
                                  role="switch"
                                  aria-checked="${g.enabled?"true":"false"}"
                                  aria-label="切换 ${a(g.name)}"
                                  data-toggle-strategy-rule="${a(g.id)}"
                                  data-rule-ver="${g.version}"
                                  data-rule-next="${!g.enabled}"
                                  ${Ge?"":"disabled"}
                                >
                                  <span class="pacom-switch-thumb"></span>
                                </button>
                              </div>
                            </div>
                            ${z?`
                                <div class="pacom-control-box" style="gap:6px; font-size:12px;">
                                  ${I?`<div><strong>IF 触发条件：</strong>${g.category==="hvac"?"室外气象/室内 CO₂ 连续 10 分钟超出舒适基线":g.category==="lighting"?"功能区连续 15 分钟无人占用且照度 > 350 lx":"监测点连续 3 个心跳周期越限或断流"}</div>
                                  <div><strong>THEN 执行动作：</strong>自动下发边界内节能指令并等待网关逐设备回读（人工覆盖状态自动跳过）</div>`:`<div>${a(g.summary)}</div>`}
                                  <div class="pacom-row-sub">作用范围：${a(g.scopeLabel)} ｜ 当前版本：v${g.version} ｜ 最近同步：${a(g.receiptSummary??"暂无回执")}</div>
                                </div>`:""}
                          </div>`}).join("")}
                    ${C?ae.map(g=>{const z=Math.min(100,Math.round(g.runtimeHours/g.thresholdHours*100));return`
                                <div class="pacom-setting-row">
                                  <div class="pacom-setting-meta" style="gap:6px;">
                                    <span class="pacom-setting-title">
                                      <span class="pacom-badge pacom-badge--online">工时维保 CBM</span>
                                      <span>${a(g.name)}</span>
                                      <span class="pacom-badge ${z>=90?"pacom-badge--warning":"pacom-badge--neutral"}">${g.runtimeHours} / ${g.thresholdHours} h（${z}%）</span>
                                    </span>
                                    <div class="pacom-progress-track" style="max-width:340px;">
                                      <div class="pacom-progress-fill" style="width:${z}%; background:${z>=90?"var(--pacom-status-warning)":"var(--pacom-status-online)"};"></div>
                                    </div>
                                    <span class="pacom-setting-desc">绑定设备：${a(g.equipment)} ｜ 上次重置：${a(g.lastReset)}</span>
                                  </div>
                                  <div class="pacom-setting-control">
                                    <span class="pacom-row-sub">${g.enabled?"监测中":"已停用"}</span>
                                    <button type="button" class="pacom-switch" role="switch" aria-checked="${g.enabled}" data-toggle-cbm="${a(g.id)}" aria-label="切换 ${a(g.name)}" ${Ge?"":"disabled"}>
                                      <span class="pacom-switch-thumb"></span>
                                    </button>
                                  </div>
                                </div>`}).join(""):""}
                  </div>
                </section>`}
        </div>
      </div>
    `,Za(e,{onToggle:()=>{l=!l,ye(),l&&e.querySelector("[data-global-space-search]")?.focus()},onSearch:g=>{d=g,ye();const z=e.querySelector("[data-global-space-search]");z&&(z.focus(),z.setSelectionRange(g.length,g.length))},onPick:g=>{o=g,l=!1,p=Uo(m,g),v=p.projectId,h=p.scopeFloorIds,y=p.defaultCreateFloorId,$=p.scopeLabel,_=null,I||(G.length=0),Z.clear(),Ae="",de="",E="",te=!0,ye(),st().then(()=>ye())}}),e.querySelectorAll("[data-scene-tab]").forEach(g=>{g.addEventListener("click",()=>{J=g.dataset.sceneTab??"manual",de="",ye()})}),e.querySelectorAll("[data-toggle-overrides]").forEach(g=>{g.addEventListener("click",()=>{qe=!qe,ye()})}),e.querySelector("[data-release-all-overrides]")?.addEventListener("click",()=>{X&&(_e=[],de="已释放全部人工覆盖设备，自动节能策略已恢复托管。",ye())}),e.querySelectorAll("[data-release-one]").forEach(g=>{g.addEventListener("click",()=>{if(!X)return;const z=g.dataset.releaseOne;_e=_e.filter(H=>H.id!==z),de="已恢复该设备的自动策略托管。",ye()})}),e.querySelectorAll("[data-toggle-cmdlog]").forEach(g=>{g.addEventListener("click",()=>{Re=!Re,ye()})}),e.querySelectorAll("[data-log-filter]").forEach(g=>{g.addEventListener("click",()=>{Fe=g.dataset.logFilter??"all",ye()})}),e.querySelector("[data-close-batch]")?.addEventListener("click",()=>{_=null,ye()}),e.querySelector("[data-go-settings]")?.addEventListener("click",()=>{window.location.hash="#settings"}),e.querySelectorAll("[data-oss-mode]").forEach(g=>{g.addEventListener("click",()=>{if(!X)return;const z=g.dataset.ossMode;if(!z)return;Se=z;const H=An.find(oe=>oe.id===z);de=`已切换至「${H?.title??z}」模式（明日预测启动 ${H?.predictedStart??""}）。`,ye()})}),e.querySelectorAll("[data-toggle-schedule]").forEach(g=>{g.addEventListener("click",()=>{if(!X)return;const z=g.dataset.toggleSchedule,H=me.find(oe=>oe.id===z);H&&(H.enabled=!H.enabled,de=`排程「${H.name}」已${H.enabled?"恢复启用":"临时暂停"}。`,ye())})}),e.querySelectorAll("[data-rule-cat]").forEach(g=>{g.addEventListener("click",()=>{be=g.dataset.ruleCat??"all",ye()})}),e.querySelectorAll("[data-expand-rule]").forEach(g=>{g.addEventListener("click",()=>{const z=g.dataset.expandRule??null;Le=Le===z?null:z,ye()})}),e.querySelectorAll("[data-toggle-cbm]").forEach(g=>{g.addEventListener("click",()=>{if(!Ge)return;const z=ae.find(H=>H.id===g.dataset.toggleCbm);z&&(z.enabled=!z.enabled,de=`工时维保规则「${z.name}」已${z.enabled?"启用":"停用"}。`,ye())})}),e.querySelectorAll("[data-toggle-strategy-rule]").forEach(g=>{g.addEventListener("click",async()=>{const z=v,H=W,oe=g.dataset.toggleStrategyRule,Be=w.rules.find(ze=>ze.id===oe&&ze.projectId===z);if(!(!Ge||!Be||te||q!==z||o.level==="all-projects"&&m.projects.length!==1)){E="";try{if(await t.toggleRuntimeRule(Be.id,g.dataset.ruleNext==="true",Be.version),Q||H!==W)return;const ze=await t.getRuntimeSettings(z);if(Q||H!==W)return;if(ze.projectId!==z||ze.rules.some(nt=>nt.projectId!==z))throw new Error("返回的规则范围与当前项目不一致。");w=ze,de="条件联动规则已更新。"}catch(ze){if(Q||H!==W)return;E=ze instanceof Error?ze.message:String(ze)}ye()}})}),e.querySelectorAll("[data-toggle-create]").forEach(g=>{g.addEventListener("click",()=>{!je&&!ue||(ue=!ue,ye())})}),e.querySelector("[data-create-floor]")?.addEventListener("change",g=>{const z=g.currentTarget.value;if(h.includes(z)){y=z;const H=R();N=[Cn(H[0])],E="",ye()}});const Te=e.querySelector('[data-role="new-scene-form"]');Te?.querySelector('input[name="name"]')?.addEventListener("input",g=>{we=g.currentTarget.value}),Te?.querySelector('input[name="description"]')?.addEventListener("input",g=>{xe=g.currentTarget.value}),e.querySelector("[data-add-draft-action]")?.addEventListener("click",()=>{if(!je||te)return;const g=R();N.push(Cn(g[0])),ye()}),e.querySelectorAll("[data-del-draft-action]").forEach(g=>{g.addEventListener("click",()=>{if(!je)return;const z=Number(g.dataset.delDraftAction);N.length>1&&(N.splice(z,1),ye())})}),e.querySelectorAll("[data-draft-dev]").forEach(g=>{g.addEventListener("change",()=>{if(!je)return;const z=N[Number(g.dataset.draftDev)];if(!z)return;z.deviceId=g.value;const H=R().find(oe=>oe.id===g.value);if(H&&!No(H,z.command).ok){const oe=Cn(H);z.command=oe.command,z.targetValue=oe.targetValue}ye()})}),e.querySelectorAll("[data-draft-cmd]").forEach(g=>{g.addEventListener("change",()=>{if(!je)return;const z=N[Number(g.dataset.draftCmd)];z&&(z.command=g.value)})}),e.querySelectorAll("[data-draft-val]").forEach(g=>{g.addEventListener("change",()=>{if(!je)return;const z=N[Number(g.dataset.draftVal)];z&&(z.targetValue=g.value)})}),e.querySelector("[data-scene-search]")?.addEventListener("input",g=>{const z=g.currentTarget,H=z.selectionStart??z.value.length;ge=z.value,ye();const oe=e.querySelector("[data-scene-search]");oe&&(oe.focus(),oe.setSelectionRange(H,H))}),e.querySelector("[data-retry-scenes]")?.addEventListener("click",()=>void st().then(ye)),e.querySelectorAll("[data-exec-scene]").forEach(g=>{g.addEventListener("click",async()=>{if(!X)return;E="";const z=F.find(oe=>oe.id===g.dataset.execScene),H=W;try{if(!z||te||V.has(z.floorId)||g.disabled)return;g.disabled=!0;const oe=await t.executeScene(z.id);if(Q||H!==W)return;const Be=De(oe,z);Z.set(oe.batchId,{scene:z,revision:0}),_=oe,z.lastExecutedAt=oe.createdAt,G.unshift({id:`cmd-${Date.now()}`,batchId:_.batchId,at:"刚刚",source:"快捷场景",device:z?.name??"快捷场景",action:`${_.receipts.length} 台设备联动下发`,status:Be}),ye()}catch(oe){if(Q||H!==W)return;E=oe instanceof Error?oe.message:String(oe),ye()}})}),e.querySelector('[data-role="new-scene-form"]')?.addEventListener("submit",async g=>{if(g.preventDefault(),!je||te)return;const z=new FormData(g.currentTarget);we=String(z.get("name")??we),xe=String(z.get("description")??xe),E="";const H=y,oe=H?ms(m,H):"";if(!oe||!H||!h.includes(H)){E="当前无可用的已授权项目或楼层，无法创建场景。",ye();return}const Be=R(),ze=[];for(let nt=0;nt<N.length;nt++){const tt=N[nt];if(!tt.deviceId){E=`第 ${nt+1} 条动作未选择有效目标设备。`,ye();return}const lt=Be.find(Xe=>Xe.id===tt.deviceId);if(!lt||lt.floorId&&lt.floorId!==H){E=`第 ${nt+1} 条动作的目标设备不属于当前目标楼层，请重新选择。`,ye();return}const re=No(lt,tt.command);if(!re.ok){E=`第 ${nt+1} 条动作指令与设备能力不匹配：${re.error}`,ye();return}const dt=Hl(tt.command,tt.targetValue);if(!dt.ok){E=`第 ${nt+1} 条动作参数无效：${dt.error}`,ye();return}ze.push({deviceId:tt.deviceId,command:tt.command,targetValue:dt.value})}try{await t.createScene({projectId:oe,floorId:H,name:we,description:xe,actions:ze}),we="",xe="",await st(),ue=!1,de=`快捷场景已保存（共绑定 ${ze.length} 条联动动作）。`,ye()}catch(nt){E=nt instanceof Error?nt.message:String(nt),ye()}})}ye();const Ye=()=>{Q||(Q=!0,W+=1,c.forEach(ke=>ke()),c=[])};return window.addEventListener("hashchange",Ye,{once:!0}),Ye}const Vo={calendar:{label:"工作时间",icon:"calendar",subtitle:"配置工作日作息时段、夜间值守窗口、法定节假日跳过与特殊例外日期。"},energy_weather:{label:"能耗计费",icon:"zap",subtitle:"维护室外气象数据源、计费与能效面积、电价计费模式及区域电网碳排放因子。"},guardrails:{label:"控制参数",icon:"shield-check",subtitle:"设定空调温区安全限值、人工覆盖自动释放时长、指令回读超时及默认参数模板。"},notifications:{label:"消息通知",icon:"bell",subtitle:"管理每日晨间简报、夜间静默免打扰、按工作组分流推送及超时自动派单规则。"}};function ln(e,t){return e.length===0?'<div class="pacom-empty-state"><strong>暂无关联策略项</strong><span>当前分类下尚未绑定后台规则。</span></div>':e.map(n=>`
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
      </div>`).join("")}async function Gl(e,t,n){let o="calendar",l=La(),d=!1,r="";const m=ta(await t.getSpatialTree(),n.scope);function p(de){return de.level!=="all-projects"&&m.projects.some(E=>E.id===de.projectId)?de.projectId:m.projects[0]?.id??""}function v(de=""){return{projectId:de,calendar:{projectId:de,version:1,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:""},rules:[]}}function h(de){const E=m.projects.find(_e=>_e.id===de)?.name??"当前项目",V=m.buildings.filter(_e=>_e.projectId===de)[0],Z=V?m.floors.find(_e=>_e.buildingId===V.id):void 0,ve=V?`${E} / ${V.name}`:E,Ae=V&&Z?`${V.name} ${Z.name}`:ve;return[{id:"nr-1",groupName:"暖通运维组",scope:ve,severity:"严重与重要",channels:"短信 + 站内",enabled:!0},{id:"nr-2",groupName:"强电照明组",scope:Ae,severity:"仅严重告警",channels:"站内 + 邮件",enabled:!0},{id:"nr-3",groupName:"园区物业值班组",scope:`${E}（全项目）`,severity:"全部告警",channels:"站内横幅",enabled:!0}]}let y=p(l),$="",F=0,w=!1,S="",f=v(""),c=f.calendar.workdayStart,W=f.calendar.workdayEnd,Q=!0,te=[];const q=[{id:"sd-1",date:"2026-11-28",label:"实验室周末科研加班",mode:"保持工作日工况"}];let J="flat";const Se=t.mode!=="demo",be={weatherSource:"regional_station",billingArea:"34656.3",tariffYuan:"0.86",tariffPeak:"1.18",tariffFlat:"0.78",tariffValley:"0.36",carbonFactor:"0.5271"},_={minTemp:"20",maxTemp:"27",overrideAutoRelease:"4h",readbackTimeoutSec:"10"},ge={enabled:!0,delayMin:"15",defaultGroup:"暖通运维组",deduplicate:!0},ue={dailyDigest:!0,dailyDigestTime:"08:30",quietHours:!0};let we=h(y),xe="",qe="";async function Re(de,E=!0){const I=++F;if(y=de,$="",w=!!de,S="",te=[],xe="",qe="",we=h(de),!de){f=v(""),c=f.calendar.workdayStart,W=f.calendar.workdayEnd,w=!1,Le();return}E&&Le();try{const V=await t.getRuntimeSettings(de);if(I!==F||y!==de)return;f={...V,projectId:de,calendar:{...V.calendar,projectId:de}},$=de,c=f.calendar.workdayStart,W=f.calendar.workdayEnd,w=!1,Le()}catch(V){if(I!==F||y!==de)return;const Z=ra(V);$="",f=v(""),w=!1,S=Z.status==="forbidden"?"当前账号无权查看该项目运行设置（403）":`运行设置加载失败：${Z.detail}`,Le()}}function Fe(){return`
      <aside class="pacom-unified-rail" aria-label="运行设置菜单">
        <div class="pacom-unified-group">
          ${["calendar","energy_weather","guardrails","notifications"].map(E=>{const I=Vo[E];return`
                <button type="button" class="pacom-unified-item" aria-current="${o===E}" data-stab="${E}">
                  ${ce(I.icon,16)}
                  <span>${I.label}</span>
                </button>`}).join("")}
        </div>
      </aside>
    `}function Le(){const de=!!y&&!w&&!S&&$===y&&f.projectId===y,E=n.scope.canEditSettings&&de,I=n.scope.activeOverrides.find(G=>G.module==="settings"&&G.status==="active"),V=m.projects.find(G=>G.id===y)?.name??"当前项目",Z=de?f.rules.filter(G=>G.category==="weather_area"):[],ve=de?f.rules.filter(G=>G.category==="metering_carbon"):[],Ae=de?f.rules.filter(G=>G.category==="templates"):[],_e=Vo[o];e.innerHTML=`
      <div class="pacom-shell">
        <header class="pacom-header">
          <div class="pacom-header-top">
            <div class="pacom-title-group">
              <h1 class="pacom-title">运行设置</h1>
              ${ca({tree:m,session:n,scope:l,maxGranularity:"project",isOpen:d,searchKeyword:r})}
            </div>
            <div class="pacom-header-meta">
              ${w?'<span class="pacom-badge pacom-badge--neutral">正在加载…</span>':n.scope.canEditSettings?I?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>'}
            </div>
          </div>
        </header>

        <div class="pacom-unified-sheet">
          ${Fe()}
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head">
                <h2 class="pacom-unified-title">${_e.label}</h2>
                <p class="pacom-unified-subtitle">${_e.subtitle}</p>
              </div>
              ${I?`<div class="pacom-banner pacom-banner--ok">
                      <div class="pacom-banner-text">
                        <span class="pacom-banner-title">临时提权生效中（运行设置 ｜ ${I.durationHours}h）</span>
                        <span class="pacom-banner-sub">审批人：${a(I.approvedBy)} ｜ 到期自动收回：${a(I.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${a(I.reason)}</span>
                      </div>
                    </div>`:""}
              ${xe?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${a(xe)}</span></div>`:""}
              ${S?`<div class="pacom-alert-banner">${a(S)}</div>`:""}
              ${qe?`<div class="pacom-alert-banner">${a(qe)}</div>`:""}

              ${o==="calendar"?`
                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">工作时间与夜间值守基准</h2>
                      <span class="pacom-badge pacom-badge--neutral">${de?`版本 v${f.calendar.version}`:w?"加载中…":"未就绪"}</span>
                    </div>
                    <div class="pacom-settings-card">
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">工作日上班 / 下班时间</span>
                          <span class="pacom-setting-desc">驱动「场景 → 排程与节能」早间预冷及公区照明启停；晚于 21:30 将自动提示交叠冲突</span>
                        </div>
                        <div class="pacom-setting-control">
                          <input class="pacom-input" name="calWorkdayStart" style="width:116px;" type="time" data-cal-start value="${a(c)}" aria-label="工作日上班时间" ${E?"":"disabled"} />
                          <span class="pacom-row-sub">至</span>
                          <input class="pacom-input" name="calWorkdayEnd" style="width:116px;" type="time" data-cal-end value="${a(W)}" aria-label="工作日下班时间" ${E?"":"disabled"} />
                        </div>
                      </div>
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">夜间值守巡检窗口（服务端下发）</span>
                          <span class="pacom-setting-desc">当前日历接口仅保存工作日起止时间，夜间值守窗口按服务端回读展示。</span>
                        </div>
                        <div class="pacom-setting-control">
                          <input class="pacom-input" name="calNightGuardStart" style="width:116px;" type="time" data-night-start value="${a(f.calendar.nightGuardStart)}" aria-label="夜间值守开始" disabled />
                          <span class="pacom-row-sub">至次日</span>
                          <input class="pacom-input" name="calNightGuardEnd" style="width:116px;" type="time" data-night-end value="${a(f.calendar.nightGuardEnd)}" aria-label="夜间值守结束" disabled />
                        </div>
                      </div>
${Se?'<div class="pacom-row-sub">节假日与例外日期尚未接入。</div>':`                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">自动跳过中国法定节假日</span>
                          <span class="pacom-setting-desc">节假日期间自动挂起工作日早间启动排程，避免无人空转耗能</span>
                        </div>
                        <div class="pacom-setting-control">
                          <span class="pacom-row-sub">${Q?"已开启":"已关闭"}</span>
                          <button type="button" class="pacom-switch" role="switch" aria-checked="${Q}" data-toggle-holiday="1" aria-label="自动跳过法定节假日" ${E?"":"disabled"}>
                            <span class="pacom-switch-thumb"></span>
                          </button>
                        </div>
                      </div>
`}
                      <div class="pacom-setting-row" style="justify-content:flex-end;">
                        <button class="pacom-btn" data-preview-impact="1" ${de?"":"disabled"}>预览受影响规则</button>
                        <button class="pacom-btn pacom-btn--primary" data-save-cal="1" ${E?"":"disabled"}>保存并校验版本</button>
                      </div>
                    </div>
                  </section>

${Se?"":`                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">特殊例外日期（加班 / 接待覆盖默认日历）</h2>
                      <span class="pacom-row-sub">共 ${q.length} 条</span>
                    </div>
                    <div class="pacom-settings-card">
                      ${q.map(G=>`
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title"><span>${a(G.date)}</span><span class="pacom-badge pacom-badge--accent">${a(G.mode)}</span></span>
                              <span class="pacom-setting-desc">${a(G.label)}</span>
                            </div>
                            <button type="button" class="pacom-btn pacom-btn--ghost" data-del-sd="${a(G.id)}" ${E?"":"disabled"}>移除</button>
                          </div>`).join("")}
                      <form data-add-sd-form class="pacom-setting-row" style="display:grid; grid-template-columns:145px 1fr 148px auto; gap:8px; align-items:center;">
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
                                ${te.map(G=>`
                                    <tr>
                                      <td>
                                        <div style="font-weight:450;">${a(G.ruleName)}</div>
                                        ${G.conflictWarning?`<div class="pacom-row-sub" style="color:var(--pacom-status-critical);">${a(G.conflictWarning)}</div>`:""}
                                      </td>
                                      <td>${a(G.beforeWindow)}</td>
                                      <td><strong>${a(G.afterWindow)}</strong></td>
                                      <td>
                                        <span class="pacom-badge ${G.conflictWarning?"pacom-badge--critical":"pacom-badge--accent"}">
                                          ${G.conflictWarning?"交叠警告":"自动跟随"}
                                        </span>
                                      </td>
                                    </tr>`).join("")}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </section>`:""}`:Se?`<section class="pacom-section"><p class="pacom-empty-state" role="status">${o==="energy_weather"?"计费、气象基准参数尚未接入。":o==="guardrails"?"控制保护参数尚未接入。":"通知路由尚未接入。"}</p>${o==="energy_weather"?ln([...Z,...ve],E):o==="guardrails"?ln(Ae,E):""}</section>`:o==="energy_weather"?`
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
                            <select class="pacom-select" name="energyWeatherSource" data-energy-field="weatherSource" aria-label="室外气象数据源" ${!E||Se?"disabled":""}>
                              <option value="regional_station" ${be.weatherSource==="regional_station"?"selected":""}>区域气象站实况</option>
                              <option value="campus_sensor" ${be.weatherSource==="campus_sensor"?"selected":""}>园区屋顶自建气象站</option>
                            </select>
                          </div>
                        </div>
                        <div class="pacom-setting-row">
                          <div class="pacom-setting-meta">
                            <span class="pacom-setting-title">${a(V)}计费与能效面积（m²）</span>
                            <span class="pacom-setting-desc">用于计算单位面积能耗（EUI，kWh/m²）</span>
                          </div>
                          <div class="pacom-setting-control">
                            <input class="pacom-input" name="energyBillingArea" style="width:150px;" type="number" step="0.1" data-energy-field="billingArea" value="${a(be.billingArea)}" aria-label="计费面积" ${E?"":"disabled"} />
                          </div>
                        </div>
                        ${ln(Z,E)}
                      </div>
                    </section>

                    <section class="pacom-section">
                      <div class="pacom-section-head">
                        <h2 class="pacom-section-title">电价与碳排口径</h2>
                        <div class="pacom-tabs">
                          <button class="pacom-tab" aria-selected="${J==="flat"}" data-tariff-mode="flat">单一综合电价</button>
                          <button class="pacom-tab" aria-selected="${J==="tou"}" data-tariff-mode="tou">峰平谷分时电价</button>
                        </div>
                      </div>
                      <div class="pacom-settings-card">
                        ${J==="flat"?`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">综合电价参考（元 / kWh）</span>
                                <span class="pacom-setting-desc">用于数据分析中的月度节能金额估算</span>
                              </div>
                              <div class="pacom-setting-control">
                                <input class="pacom-input" name="energyTariffYuan" style="width:120px;" type="number" step="0.01" data-energy-field="tariffYuan" value="${a(be.tariffYuan)}" aria-label="综合电价" ${E?"":"disabled"} />
                              </div>
                            </div>`:`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">峰 / 平 / 谷分时电价（元 / kWh）</span>
                                <span class="pacom-setting-desc">峰段 10:00–12:00 / 14:00–19:00 ｜ 谷段 00:00–08:00，同步支撑峰谷负荷测算</span>
                              </div>
                              <div class="pacom-setting-control" style="gap:6px;">
                                <span class="pacom-row-sub">峰</span><input class="pacom-input" name="energyTariffPeak" style="width:74px;" type="number" step="0.01" data-energy-field="tariffPeak" value="${a(be.tariffPeak)}" aria-label="峰段电价" ${E?"":"disabled"} />
                                <span class="pacom-row-sub">平</span><input class="pacom-input" name="energyTariffFlat" style="width:74px;" type="number" step="0.01" data-energy-field="tariffFlat" value="${a(be.tariffFlat)}" aria-label="平段电价" ${E?"":"disabled"} />
                                <span class="pacom-row-sub">谷</span><input class="pacom-input" name="energyTariffValley" style="width:74px;" type="number" step="0.01" data-energy-field="tariffValley" value="${a(be.tariffValley)}" aria-label="谷段电价" ${E?"":"disabled"} />
                              </div>
                            </div>`}
                        <div class="pacom-setting-row">
                          <div class="pacom-setting-meta">
                            <span class="pacom-setting-title">区域电网碳排放因子</span>
                            <span class="pacom-setting-desc">按所选电网最新公布系数自动换算 kgCO₂e</span>
                          </div>
                          <div class="pacom-setting-control">
                            <select class="pacom-select" name="energyCarbonFactor" data-energy-field="carbonFactor" aria-label="电网碳排放因子" ${E?"":"disabled"}>
                              <option value="0.5271" ${be.carbonFactor==="0.5271"?"selected":""}>南方电网 0.5271 kgCO₂/kWh</option>
                              <option value="0.5703" ${be.carbonFactor==="0.5703"?"selected":""}>全国电网均值 0.5703 kgCO₂/kWh</option>
                            </select>
                          </div>
                        </div>
                        ${ln(ve,E)}
                        <div class="pacom-setting-row" style="justify-content:flex-end; gap:10px;">
                          ${Se?'<span class="pacom-row-sub">口径参数待后端持久化接口对接，当前只读</span>':""}
                          <button class="pacom-btn pacom-btn--primary" data-save-energy="1" ${!E||Se?"disabled":""}>保存口径参数</button>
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
                              <input class="pacom-input" name="guardMinTemp" style="width:72px;" type="number" data-guard-field="minTemp" value="${a(_.minTemp)}" aria-label="最低设定温度" ${E?"":"disabled"} />
                              <span class="pacom-row-sub">至</span>
                              <input class="pacom-input" name="guardMaxTemp" style="width:72px;" type="number" data-guard-field="maxTemp" value="${a(_.maxTemp)}" aria-label="最高设定温度" ${E?"":"disabled"} />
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
                                <option value="2h" ${_.overrideAutoRelease==="2h"?"selected":""}>2 小时后自动释放</option>
                                <option value="4h" ${_.overrideAutoRelease==="4h"?"selected":""}>4 小时后自动释放（推荐）</option>
                                <option value="eod" ${_.overrideAutoRelease==="eod"?"selected":""}>当日下班自动释放</option>
                                <option value="permanent" ${_.overrideAutoRelease==="permanent"?"selected":""}>仅手动释放（永久覆盖）</option>
                              </select>
                            </div>
                          </div>
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title">控制指令回读超时阈值（秒）</span>
                              <span class="pacom-setting-desc">边缘网关在规定时间内未收到硬件状态确认即标记超时并告警</span>
                            </div>
                            <div class="pacom-setting-control">
                              <input class="pacom-input" name="guardReadbackTimeoutSec" style="width:90px;" type="number" min="3" max="60" data-guard-field="readbackTimeoutSec" value="${a(_.readbackTimeoutSec)}" aria-label="回读超时阈值" ${E?"":"disabled"} />
                              <span class="pacom-row-sub">秒</span>
                            </div>
                          </div>
                          <div class="pacom-setting-row" style="justify-content:flex-end; gap:10px;">
                            ${Se?'<span class="pacom-row-sub">保护参数待后端持久化接口对接，当前只读</span>':""}
                            <button class="pacom-btn pacom-btn--primary" data-save-guard="1" ${!E||Se?"disabled":""}>保存控制参数</button>
                          </div>
                        </div>
                      </section>

                      <section class="pacom-section">
                        <div class="pacom-section-head">
                          <h2 class="pacom-section-title">标准设备参数模板</h2>
                          <span class="pacom-row-sub">新设备入网时一键套用统一控制口径</span>
                        </div>
                        <div class="pacom-settings-card">
                          ${ln(Ae,E)}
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
                              <input class="pacom-input" name="dailyDigestTime" style="width:116px;" type="time" data-digest-time value="${a(ue.dailyDigestTime)}" aria-label="每日简报发送时间" ${E?"":"disabled"} />
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${ue.dailyDigest}" data-notify-key="dailyDigest" aria-label="每日运行简报" ${E?"":"disabled"}>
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
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${ue.quietHours}" data-notify-key="quietHours" aria-label="夜间静默免打扰" ${E?"":"disabled"}>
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
                              <input class="pacom-input" name="autoWoDelayMin" style="width:72px;" type="number" data-auto-wo="delayMin" value="${a(ge.delayMin)}" aria-label="自动派单延迟分钟数" ${E?"":"disabled"} />
                              <span class="pacom-row-sub">分钟</span>
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${ge.enabled}" data-toggle-autowo="enabled" aria-label="开启严重告警自动转工单" ${E?"":"disabled"}>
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
                                <option value="暖通运维组" ${ge.defaultGroup==="暖通运维组"?"selected":""}>暖通运维组</option>
                                <option value="强电照明组" ${ge.defaultGroup==="强电照明组"?"selected":""}>强电照明组</option>
                                <option value="园区物业值班组" ${ge.defaultGroup==="园区物业值班组"?"selected":""}>园区物业值班组</option>
                              </select>
                              <span class="pacom-row-sub">防重</span>
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${ge.deduplicate}" data-toggle-autowo="deduplicate" aria-label="已有未结工单不重复建单" ${E?"":"disabled"}>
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
                                ${we.map(G=>`
                                    <tr>
                                      <td><strong>${a(G.groupName)}</strong></td>
                                      <td>${a(G.scope)}</td>
                                      <td><span class="pacom-badge pacom-badge--neutral">${a(G.severity)}</span></td>
                                      <td><span class="pacom-badge pacom-badge--accent">${a(G.channels)}</span></td>
                                      <td style="text-align:right;">
                                        <button type="button" class="pacom-switch" role="switch" aria-checked="${G.enabled}" data-toggle-nr="${a(G.id)}" aria-label="切换 ${a(G.groupName)} 通知规则" ${E?"":"disabled"}>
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
    `,Za(e,{onToggle:()=>{d=!d,Le(),d&&e.querySelector("[data-global-space-search]")?.focus()},onSearch:G=>{r=G,Le();const ae=e.querySelector("[data-global-space-search]");ae&&(ae.focus(),ae.setSelectionRange(G.length,G.length))},onPick:G=>{l=G,d=!1;const ae=p(G);if(ae!==y||!de){Re(ae,!0);return}Le()}}),e.querySelectorAll("[data-stab]").forEach(G=>{G.addEventListener("click",()=>{o=G.dataset.stab??"calendar",xe="",qe="",Le()})}),e.querySelector("[data-toggle-holiday]")?.addEventListener("click",()=>{!E||Se||(Q=!Q,xe=`法定节假日自动跳过已${Q?"开启":"关闭"}。`,Le())}),e.querySelector("[data-add-sd-form]")?.addEventListener("submit",G=>{if(G.preventDefault(),!E||Se)return;const ae=new FormData(G.currentTarget);q.push({id:`sd-${Date.now()}`,date:String(ae.get("date")??""),label:String(ae.get("label")??""),mode:String(ae.get("mode")??"保持工作日工况")}),xe="已添加特殊例外日期，当日自动覆盖默认节假日排程。",Le()}),e.querySelectorAll("[data-del-sd]").forEach(G=>{G.addEventListener("click",()=>{if(!E||Se)return;const ae=q.findIndex(N=>N.id===G.dataset.delSd);ae>=0&&q.splice(ae,1),Le()})}),e.querySelectorAll("[data-tariff-mode]").forEach(G=>{G.addEventListener("click",()=>{J=G.dataset.tariffMode??"flat",Le()})}),e.querySelectorAll("[data-energy-field]").forEach(G=>{G.addEventListener("change",()=>{if(!E||Se)return;const ae=G.dataset.energyField;ae&&(be[ae]=G.value)})}),e.querySelector("[data-save-energy]")?.addEventListener("click",()=>{!E||Se||(xe=J==="flat"?`能耗计费与气象口径已保存（面积 ${be.billingArea} m² ｜ 综合电价 ¥${be.tariffYuan}/kWh ｜ 因子 ${be.carbonFactor}）。`:`峰平谷分时电价已保存（峰 ¥${be.tariffPeak} / 平 ¥${be.tariffFlat} / 谷 ¥${be.tariffValley}）。`,Le())}),e.querySelectorAll("[data-guard-field]").forEach(G=>{G.addEventListener("change",()=>{if(!E||Se)return;const ae=G.dataset.guardField;ae&&(_[ae]=G.value)})}),e.querySelector("[data-save-guard]")?.addEventListener("click",()=>{!E||Se||(xe=`控制保护参数已保存（温区 ${_.minTemp}–${_.maxTemp}°C ｜ 超时 ${_.readbackTimeoutSec}s）。`,Le())}),e.querySelectorAll("[data-auto-wo]").forEach(G=>{G.addEventListener("change",()=>{if(!E)return;const ae=G.dataset.autoWo;ae&&(ge[ae]=G.value),xe="超时自动派单配置已更新。",Le()})}),e.querySelectorAll("[data-toggle-autowo]").forEach(G=>{G.addEventListener("click",()=>{if(!E)return;const ae=G.dataset.toggleAutowo;ae&&(ge[ae]=!ge[ae],xe="自动派单保护策略已更新。",Le())})}),e.querySelector("[data-digest-time]")?.addEventListener("change",G=>{E&&(ue.dailyDigestTime=G.currentTarget.value,xe=`每日晨间简报发送时刻已更新为 ${ue.dailyDigestTime}。`,Le())}),e.querySelectorAll("[data-notify-key]").forEach(G=>{G.addEventListener("click",()=>{if(!E)return;const ae=G.dataset.notifyKey;ae&&(ue[ae]=!ue[ae],xe="消息通知偏好已更新。",Le())})}),e.querySelectorAll("[data-toggle-nr]").forEach(G=>{G.addEventListener("click",()=>{if(!E)return;const ae=we.find(N=>N.id===G.dataset.toggleNr);ae&&(ae.enabled=!ae.enabled,xe=`工作组「${ae.groupName}」的分流推送规则已${ae.enabled?"启用":"停用"}。`,Le())})}),e.querySelector("[data-cal-start]")?.addEventListener("change",G=>{E&&(c=G.currentTarget.value)}),e.querySelector("[data-cal-end]")?.addEventListener("change",G=>{E&&(W=G.currentTarget.value)}),e.querySelector("[data-preview-impact]")?.addEventListener("click",async()=>{if(!de||!y)return;const G=F,ae=y;qe="";try{const N=await t.previewCalendarImpact(ae,c,W);if(G!==F||y!==ae)return;te=N,Le()}catch(N){if(G!==F||y!==ae)return;qe=N instanceof Error?N.message:String(N),Le()}}),e.querySelector("[data-save-cal]")?.addEventListener("click",async()=>{if(!E||!y||$!==y||f.projectId!==y)return;const G=F,ae=y,N=f.calendar.version;qe="";try{const R=await t.saveWorkCalendar(ae,c,W,N);if(G!==F||y!==ae)return;f={...f,calendar:{...R,projectId:ae}},c=R.workdayStart,W=R.workdayEnd,xe=`工作时间配置已保存至 v${R.version}（工作日 ${R.workdayStart}–${R.workdayEnd}）`,te=[],Le()}catch(R){if(G!==F||y!==ae)return;qe=R instanceof Error?R.message:String(R),Le()}}),e.querySelectorAll("[data-toggle-rule]").forEach(G=>{G.addEventListener("click",async()=>{if(!E||!y||$!==y||f.projectId!==y)return;const ae=G.dataset.toggleRule,N=f.rules.find(me=>me.id===ae);if(!N)return;const R=F,O=y;qe="";try{if(await t.toggleRuntimeRule(ae,G.dataset.ruleNext==="true",N.version),R!==F||y!==O)return;const me=await t.getRuntimeSettings(O);if(R!==F||y!==O)return;f={...me,projectId:O,calendar:{...me.calendar,projectId:O}},$=O,xe="策略状态与版本回执已更新。",Le()}catch(me){if(R!==F||y!==O)return;qe=me instanceof Error?me.message:String(me),Le()}})})}await Re(y,!1)}const Ho="pacom.web.sidebar.collapsed",Kl=`<svg class="pacom-logo-wordmark" role="img" aria-label="PACOM" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 50">
  <path fill="#202a44" d="M45,17C45,7.61,37.39,0,28,0H0l5,10h23c3.87,0,7,3.13,7,7s-3.13,7-7,7H0v26h10v-16h18c9.39,0,17-7.61,17-17Z"/>
  <polygon fill="#202a44" points="32.25 50 43.66 50 59.75 20.75 75.84 50 87.25 50 59.75 0 32.25 50"/>
  <polygon fill="#202a44" points="208.59 0 192.5 29.25 176.41 0 165 0 192.5 50 210 18.18 210 50 220 50 220 0 208.59 0"/>
  <path fill="#202a44" d="M146.75,0c-13.81,0-25,11.19-25,25s11.19,25,25,25,25-11.19,25-25S160.56,0,146.75,0ZM146.75,40c-8.28,0-15-6.72-15-15s6.72-15,15-15,15,6.72,15,15-6.72,15-15,15Z"/>
  <path fill="#202a44" d="M105.25,40c-8.28,0-15-6.72-15-15s6.72-15,15-15c6.06,0,11.44,2.36,14.81,6.01,1.16-3.28,2.94-6.26,5.19-8.82-5.15-4.45-12.21-7.19-20-7.19-13.81,0-25,11.19-25,25s11.19,25,25,25c7.79,0,14.85-2.74,20-7.19-2.25-2.56-4.03-5.54-5.19-8.82-3.37,3.65-8.75,6.01-14.81,6.01Z"/>
</svg>`,oo=[{id:"home",label:"首页",icon:"building-2"},{id:"analysis",label:"数据分析",icon:"chart-column"},{id:"alarms",label:"告警工单",icon:"triangle-alert"},{id:"scenes",label:"场景",icon:"sparkles"},{id:"settings",label:"运行设置",icon:"settings-2"},{id:"deployment",label:"系统部署",icon:"network"}],so=Object.fromEntries([...oo.map(e=>[e.id,e.label]),["account","机构与账户"]]);function Jn(){const e=window.location.hash.replace(/^#\/?/,"").split("?")[0]??"";return e in so?e:"home"}function St(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}const rn=new WeakMap;function ii(e){rn.get(e)?.()}async function ri(e,t,n,o,l,d){rn.get(e)?.(),e.classList.remove("bare-login");const{adapter:r,clear:m}=Ds(t);let p=n,v=Jn(),h=localStorage.getItem(Ho)==="1";const y=/Mac|iPhone|iPad/.test(navigator.platform)?"⌘K":"Ctrl K",$=window.matchMedia("(max-width: 850px)");let F=!1,w=!1,S=!1,f="",c=!1,W=!1,Q=!1;function te(j){return p.orgId||p.orgName?[{id:p.orgId??"org-current",name:p.orgName??"当前机构",projectCount:j}]:j===0&&p.scope.allowedProjectIds.length===0?[]:[{id:"org-current",name:"当前机构",projectCount:j}]}let q=r.listOrganizations?await r.listOrganizations().catch(()=>te(p.scope.allowedProjectIds.length)):te(p.scope.allowedProjectIds.length),J=r.getActiveOrganizationId?.()||q[0]?.id||"",Se="",be=!1,_=null,ge=0,ue={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]};function we(j){return p.scope.visibleModules.includes(j)}we(v)||(v="home",window.location.hash="#home");function xe(){return q.find(j=>j.id===J)??q[0]??{id:p.orgId??"",name:p.orgName??"暂无机构信息",projectCount:0}}function qe(j){if(r.mode==="demo"&&j.id==="org-gzlab")return'<span class="pacom-org-mark" aria-hidden="true"><img src="./media/gzlab-mark.svg" alt="" /></span>';const g=j.name.slice(0,1)||"机";return`<span class="pacom-pop-avatar" style="width:24px; height:24px; font-size:12px; border-radius:6px;" aria-hidden="true">${St(g)}</span>`}async function Re(j,g=Fe){if(r.listOrganizations){const z=await r.listOrganizations().catch(()=>te(j??p.scope.allowedProjectIds.length));if(g!==Fe||W||Q)return;q=z,J=r.getActiveOrganizationId?.()||q[0]?.id||""}else q=te(j??p.scope.allowedProjectIds.length),J=q[0]?.id??""}let Fe=0,Le="loading",de=[],E=[],I=new Map;async function V(){if(W||Q)return;const j=++Fe;Le="loading";let g=!1;const z=H=>H.catch(()=>(g=!0,[]));de=[],E=[],I=new Map,ue={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]};try{const H=ta(await r.getSpatialTree(),p.scope);if(j!==Fe)return;const oe=new Map(H.projects.map(Xe=>[Xe.id,Xe.name])),Be=new Map(H.buildings.map(Xe=>[Xe.id,[oe.get(Xe.projectId),Xe.name].join(" / ")]));E=[...H.projects.map(Xe=>({id:Xe.id,title:Xe.name,category:"项目",hash:"#home?project="+encodeURIComponent(Xe.id)})),...H.buildings.map(Xe=>({id:Xe.id,title:Be.get(Xe.id),category:"楼宇",hash:"#home?building="+encodeURIComponent(Xe.id)})),...H.floors.map(Xe=>({id:Xe.id,title:[Be.get(Xe.buildingId),Xe.name].join(" / "),category:"楼层",hash:"#home?floor="+encodeURIComponent(Xe.id)}))],Ae(),await Re(H.projects.length,j);const ze=[],nt=[],tt=[],lt=[],re=new Map,dt=[];for(let Xe=0;Xe<H.floors.length;Xe+=6){if(j!==Fe)return;await Promise.all(H.floors.slice(Xe,Xe+6).map(async vt=>{const[wt,zt,Ut,Rt]=await Promise.all([z(r.getFloorDevices(vt.id)),we("alarms")?z(r.listAlarms(vt.id)):[],we("alarms")?z(r.listWorkOrders(vt.id)):[],we("scenes")?z(r.listScenes(vt.id)):[]]),Nt=H.buildings.find(kt=>kt.id===vt.buildingId),Kt=[H.projects.find(kt=>kt.id===Nt?.projectId)?.name,Nt?.name,vt.name].filter(Boolean).join(" / ");if(we("deployment")){const kt="#deployment?sec=floors&floor="+encodeURIComponent(vt.id);vt.plan&&dt.push({id:vt.id,title:Kt+" · 楼层图",category:"图纸",hash:kt});for(const Yt of r.listFloorDocs?await z(r.listFloorDocs(vt.id)):[])dt.push({id:Yt.id,title:Kt+" · "+Yt.name,category:Yt.category,hash:kt+"&tab=docs"})}for(const kt of wt)kt.floorId===vt.id&&(!p.scope.allowedZoneIds?.length||p.scope.allowedZoneIds.includes(kt.logicalZoneId??""))&&(ze.push(kt),re.set(kt.id,Kt));const da=lo(vt.id,p.scope,wt,zt,Ut);nt.push(...da.alarms),tt.push(...da.orders);const aa=new Set(ze.map(kt=>kt.id));lt.push(...Rt.filter(kt=>kt.floorId===vt.id&&(!p.scope.allowedZoneIds?.length||kt.actions.every(Yt=>aa.has(Yt.deviceId)))))}))}if(j!==Fe)return;de=dt.sort((Xe,vt)=>Xe.title.localeCompare(vt.title,"zh-CN",{numeric:!0})),I=re,ue={devices:ze,zones:H.zones,alarms:nt,workOrders:tt,scenes:lt},ge=nt.filter(Xe=>Xe.status==="active").length,ie()}catch{g=!0}finally{j===Fe&&(Le=g?"partial":"ready",Ae())}}function Z(){const j=oo.filter(z=>we(z.id));let g=!1;return j.map(z=>`
        ${(z.id==="settings"||z.id==="deployment")&&!g?(g=!0,'<div class="pacom-nav-group-title">配置</div>'):""}
        <button type="button" class="pacom-nav-item" data-route="${z.id}" aria-current="${v===z.id?"page":"false"}" aria-label="${z.label}" title="${z.label}">
          ${ce(z.icon,16,"pacom-nav-icon")}
          <span class="pacom-nav-label">${z.label}</span>
          ${z.id==="alarms"&&ge>0?`<span class="pacom-nav-count" title="待处理告警 ${ge} 条">${ge}</span>`:""}
        </button>`).join("")}function ve(){const j=Se.trim().toLowerCase(),g=oo.filter(re=>we(re.id)),z=j?g.filter(re=>re.label.toLowerCase().includes(j)).slice(0,4):g,H=j?ue.devices.filter(re=>`${re.name} ${re.id} ${re.category} ${I.get(re.id)??""}`.toLowerCase().includes(j)).slice(0,5):ue.devices.slice(0,3),oe=j?ue.zones.filter(re=>re.name.toLowerCase().includes(j)).slice(0,3):[],Be=we("alarms")?j?ue.alarms.filter(re=>`${re.title} ${re.message} ${re.id}`.toLowerCase().includes(j)).slice(0,4):ue.alarms.filter(re=>re.status==="active").slice(0,2):[],ze=we("alarms")?j?ue.workOrders.filter(re=>`${re.title} ${re.id}`.toLowerCase().includes(j)).slice(0,3):[]:[],nt=we("scenes")?j?ue.scenes.filter(re=>`${re.name} ${re.description}`.toLowerCase().includes(j)).slice(0,3):[]:[],tt=we("deployment")?j?de.filter(re=>`${re.title} ${re.category}`.toLowerCase().includes(j)).slice(0,4):de.slice(0,2):[],lt=[];if(j){const re=j.split(/\s+/),dt=E.filter(Xe=>re.every(vt=>Xe.title.toLowerCase().includes(vt))).slice(0,6);dt.length&&lt.push('<div class="pacom-search-group">项目、楼宇与楼层</div>'+dt.map(Xe=>`<button type="button" class="pacom-search-hit" data-search-hash="${St(Xe.hash)}"><span>${St(Xe.title)}</span><span class="pacom-badge pacom-badge--neutral">${Xe.category}</span></button>`).join(""))}return H.length&&lt.push(`<div class="pacom-search-group">${j?"设备（首页）":"常用设备直达"}</div>`+H.map(re=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?floor=${encodeURIComponent(re.floorId)}&amp;device=${encodeURIComponent(re.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${St(re.name)}<small class="pacom-row-sub" style="display:block">${St(I.get(re.id)??"")}</small></span><span class="pacom-badge ${re.connectivity==="online"?"pacom-badge--online":"pacom-badge--critical"}">${re.connectivity==="online"?"在线":"离线"}</span></button>`).join("")),oe.length&&lt.push('<div class="pacom-search-group">功能区</div>'+oe.map(re=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?floor=${encodeURIComponent(re.floorId)}&amp;zone=${encodeURIComponent(re.id)}"><span>${St(re.name)}</span><span class="pacom-badge pacom-badge--neutral">区域</span></button>`).join("")),Be.length&&lt.push(`<div class="pacom-search-group">${j?"告警":"待处理告警"}</div>`+Be.map(re=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?alarm=${encodeURIComponent(re.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${St(re.title)}</span><span class="pacom-badge pacom-badge--warning">${re.status==="active"?"待处理":"已确认"}</span></button>`).join("")),ze.length&&lt.push('<div class="pacom-search-group">运维工单</div>'+ze.map(re=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?wo=${encodeURIComponent(re.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${St(re.title)}</span><span class="pacom-badge pacom-badge--accent">工单</span></button>`).join("")),nt.length&&lt.push('<div class="pacom-search-group">场景</div>'+nt.map(re=>`<button type="button" class="pacom-search-hit" data-search-hash="#scenes"><span>${St(re.name)}</span><span class="pacom-badge pacom-badge--neutral">场景</span></button>`).join("")),tt.length&&lt.push('<div class="pacom-search-group">图纸与工程文档</div>'+tt.map(re=>`<button type="button" class="pacom-search-hit" data-search-hash="${re.hash}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${St(re.title)}</span><span class="pacom-badge pacom-badge--neutral">${St(re.category)}</span></button>`).join("")),z.length&&lt.push('<div class="pacom-search-group">工作区</div>'+z.map(re=>`<button type="button" class="pacom-search-hit" data-search-hash="#${re.id}"><span style="display:inline-flex; align-items:center; gap:8px;">${ce(re.icon,14)}${St(re.label)}</span><span class="pacom-badge pacom-badge--neutral">前往</span></button>`).join("")),Le!=="ready"&&lt.push(`<div class="pacom-nav-empty" role="status">${Le==="loading"?"正在读取可访问的对象…":"部分搜索数据未能读取，仅显示已取得的结果。"}</div>`),lt.length?lt.join(""):`<div class="pacom-nav-empty">未找到与「${St(Se)}」匹配的设备、区域、告警、工单或图纸</div>`}function Ae(){const j=e.querySelector('[data-role="cmd-body"]');if(!be||!j)return;const g=document.activeElement,z=g&&j.contains(g)?g.dataset.searchHash:void 0;j.innerHTML=ve(),_e(j),z&&(j.querySelector(`[data-search-hash="${CSS.escape(z)}"]`)??e.querySelector("[data-role=cmd-input]"))?.focus({preventScroll:!0})}function _e(j){j.querySelectorAll("[data-search-hash]").forEach(g=>{g.addEventListener("click",()=>{const z=g.dataset.searchHash||"#home";be=!1,Se="",N(),F=!1,window.location.hash===z?(v=Jn(),se(!0)):window.location.hash=z})})}function G(){be=!1,N();const j=$.matches&&!F?"mobile-menu-btn":"open-cmd";(_?.isConnected?_:e.querySelector(`[data-role="${j}"]`))?.focus(),_=null}function ae(){const j=document.activeElement;_=j instanceof HTMLElement&&j!==document.body?j:null,w=!1,fe(),be=!0,N()}function N(){if(e.querySelector('[data-role="cmd-scrim"]')?.remove(),!be)return;const j=document.createElement("div");j.className="pacom-cmd-scrim",j.dataset.role="cmd-scrim",j.innerHTML=`
      <div class="pacom-cmd-modal" role="dialog" aria-modal="true" aria-label="全局快速搜索">
        <div class="pacom-cmd-head">
          ${ce("search",16)}
          <input class="pacom-cmd-input" name="cmdSearch" data-role="cmd-input" type="search" placeholder="搜索设备、空间、告警、工单、图纸或工作区…" value="${St(Se)}" autocomplete="off" />
          <kbd class="pacom-kbd">Esc</kbd>
        </div>
        <div class="pacom-cmd-body" data-role="cmd-body">
          ${ve()}
        </div>
      </div>
    `,e.appendChild(j),j.addEventListener("click",H=>{H.target===j&&G()});const g=j.querySelector('[data-role="cmd-input"]'),z=j.querySelector('[data-role="cmd-body"]');z&&_e(z),j.addEventListener("keydown",H=>{const oe=Array.from(j.querySelectorAll("[data-search-hash]")),Be=oe.indexOf(document.activeElement);if(oe.length&&(H.key==="ArrowDown"||H.key==="ArrowUp"))H.preventDefault(),oe[H.key==="ArrowDown"?(Be+1)%oe.length:Be<=0?oe.length-1:Be-1]?.focus();else if(H.key==="Tab"){const ze=oe.at(-1)??g;H.shiftKey&&document.activeElement===g?(H.preventDefault(),ze?.focus()):!H.shiftKey&&document.activeElement===ze&&(H.preventDefault(),g?.focus())}}),g?.focus(),g?.addEventListener("input",H=>{Se=H.currentTarget.value,Ae()})}function R(){if(!w)return"";const j=p.displayName.slice(0,1)||"U",g=!!(r.createOrganization&&p.role==="org_admin");return`
      <div class="pacom-org-popover ${h?"is-collapsed-anchor":""}" role="menu" aria-label="机构与账户" data-role="org-popover">
        <div class="pacom-pop-section-label">切换机构</div>
        ${f?`<div class="pacom-alert-banner" role="alert" data-role="org-action-error" style="margin:6px 8px; padding:6px 8px; font-size:12px;">${St(f)}</div>`:""}
        ${q.length===0?'<div class="pacom-row-sub" style="padding:8px 10px;">当前会话未返回机构信息</div>':q.map(z=>{const H=z.id===J;return`
                  <button type="button" class="pacom-pop-item pacom-pop-item--tall" role="menuitemradio" aria-checked="${H}" data-pop-org="${St(z.id)}" ${c?"disabled":""}>
                    ${qe(z)}
                    <span class="pacom-pop-text">
                      <b>${St(z.name)}</b>
                      <small>${z.projectCount>0?`${z.projectCount} 个项目`:"暂无项目"}</small>
                    </span>
                    ${H?ce("check",16,"pacom-pop-check"):""}
                  </button>`}).join("")}
        ${g?S?`
                <form data-create-org-form="1" style="padding:6px 8px; display:flex; gap:6px; align-items:center;">
                  <input class="pacom-input" name="orgName" placeholder="输入机构名称" style="height:30px; font-size:13px; flex:1; min-width:0;" required />
                  <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${c?"disabled":""}>创建</button>
                </form>`:`
                <button type="button" class="pacom-pop-item" role="menuitem" data-pop-act="toggle-new-org">
                  <span class="pacom-pop-icon" aria-hidden="true">${ce("plus",16)}</span>
                  <span class="pacom-pop-text">新建机构</span>
                </button>`:""}

        <button type="button" class="pacom-pop-item" role="menuitem" data-pop-act="go-account">
          <span class="pacom-pop-icon" aria-hidden="true">${ce("settings",16)}</span>
          <span class="pacom-pop-text">机构与权限</span>
        </button>

        <hr class="pacom-pop-hr" />

        <button type="button" class="pacom-pop-item pacom-pop-item--tall" role="menuitem" data-pop-act="go-account">
          <span class="pacom-pop-avatar" aria-hidden="true">${St(j)}</span>
          <span class="pacom-pop-text">
            <b>${St(p.displayName)}</b>
            <small>${St(p.roleLabel)}</small>
          </span>
        </button>

        <hr class="pacom-pop-hr" />

        <button type="button" class="pacom-pop-item pacom-pop-item--danger" role="menuitem" data-pop-act="logout">
          <span class="pacom-pop-icon" aria-hidden="true">${ce("log-out",16)}</span>
          <span class="pacom-pop-text">退出登录</span>
        </button>
      </div>
    `}let O=null,me=0,De=null;function st(){const j=$.matches&&De?e.querySelector(".pacom-mobile-bar"):De;d?.(j)}function ye(){me++,De=null,st(),O?.(),O=null}async function Ye(j){ye();const g=me,z=new Proxy(r,{get(oe,Be){const ze=Reflect.get(oe,Be);if(typeof ze!="function")return ze;const nt=()=>{if(g!==me)throw new DOMException("工作区已关闭","AbortError")};return(...tt)=>{nt();const lt=ze.apply(oe,tt);return lt instanceof Promise?lt.then(re=>(nt(),re)):lt}}}),H=oe=>{g===me?O=oe??null:oe?.()};we(v)||(v="home",window.location.hash="#home"),document.title=`${so[v]} ｜ PACOM Station`;try{switch(v){case"home":H(await _l(j,z,p));return;case"analysis":await Js(j,z,p);return;case"alarms":await Os(j,z,p);return;case"scenes":H(await Zl(j,z,p));return;case"settings":await Gl(j,z,p);return;case"deployment":H(await zl(j,z,p,oe=>{me===g&&(De=oe,st())}));return;case"account":await zs(j,z,p,oe=>{g===me&&(p=oe,l?.(oe),ie(),fe())},ke);return}}catch(oe){if(g===me)throw oe}}async function ke(){w=!1,F=!1,be=!1,Io(),Te();try{await r.logout()}finally{window.location.hash="#login",o()}}function ie(){const j=e.querySelector('[data-role="nav-list"]');if(!j)return;const g=document.activeElement,z=g instanceof HTMLElement&&j.contains(g)?g.dataset.route:void 0;j.innerHTML=Z(),x(),z&&j.querySelector(`[data-route="${CSS.escape(z)}"]`)?.focus({preventScroll:!0})}function fe(){e.querySelector('[data-role="org-popover"]')?.remove();const j=e.querySelector('[data-role="org-menu-btn"]');if(j&&j.setAttribute("aria-expanded",String(w)),!w)return;const g=document.createElement("div");g.innerHTML=R().trim();const z=g.firstElementChild;z&&(e.appendChild(z),ee())}function x(){e.querySelectorAll("[data-route]").forEach(j=>{j.addEventListener("click",()=>{const g=j.dataset.route;g===v&&!F||(v=g,F=!1,w=!1,window.location.hash===`#${v}`?se(!0):window.location.hash=`#${v}`)})})}async function C(j){if(!r.switchOrganization||c)return;c=!0,f="";const g=La();let z=!1;W=!0,Fe++,ye(),m(),w=!1,be=!1,ge=0,de=[],E=[],I.clear(),ue={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]},Io();const H=(Be,ze=!1)=>{Q||(e.innerHTML=`<main class="pacom-shell" aria-label="切换机构"><p role="status">${St(Be)}</p>${ze?'<button class="pacom-btn" data-retry-session>重新读取机构权限</button><button class="pacom-btn" data-exit-session>退出登录</button>':""}</main>`,e.querySelector("[data-retry-session]")?.addEventListener("click",()=>void oe()),e.querySelector("[data-exit-session]")?.addEventListener("click",()=>void ke()))},oe=async()=>{H("正在确认机构和访问范围…");try{const Be=await r.getSession();if(Q)return;if(!Be){Te(),window.location.hash="#login",o();return}if(z&&(Be.orgId??(r.mode==="demo"?r.getActiveOrganizationId?.():""))!==j)throw new Error("会话尚未确认目标机构，请重新读取。");const[ze,nt]=await Promise.all([r.getSpatialTree(),r.listOrganizations?.()]);if(Q)return;p=Be,l?.(Be),q=nt??te(ze.projects.length),J=Be.orgId??r.getActiveOrganizationId?.()??"";const tt=ta(ze,Be.scope).projects;Wa(tt.length===1?{level:"project",projectId:tt[0].id}:{level:"all-projects"}),W=!1,c=!1,F=!1,S=!1,v="home",history.replaceState(null,"","#home"),await se(!0),V()}catch(Be){H(Be instanceof Error?Be.message:"机构权限加载失败。",!0)}};H("正在切换机构…");try{await r.switchOrganization(j),z=!0,Q||await oe()}catch(Be){if(Q)return;typeof Be=="object"&&Be!==null&&"status"in Be&&Be.status===403?(W=!1,c=!1,w=!0,f=Be instanceof Error?Be.message:"无权切换机构",Wa(g),await se(!0),V()):H(Be instanceof Error?Be.message:"未能确认机构切换结果。",!0)}}function ee(){e.querySelectorAll("[data-pop-org]").forEach(j=>{j.addEventListener("click",()=>{const g=j.dataset.popOrg;if(g){if(g===J){w=!1,f="",fe();return}C(g)}})}),e.querySelector('[data-pop-act="toggle-new-org"]')?.addEventListener("click",j=>{j.stopPropagation(),f="",S=!S,fe(),S&&e.querySelector('[data-create-org-form] input[name="orgName"]')?.focus()}),e.querySelector("[data-create-org-form]")?.addEventListener("submit",async j=>{if(j.preventDefault(),!r.createOrganization||c)return;const g=new FormData(j.currentTarget),z=String(g.get("orgName")??"").trim();if(!z)return;c=!0,f="",fe();let H;try{H=await r.createOrganization(z)}catch(oe){c=!1,f=oe instanceof Error&&oe.message.trim()?oe.message.trim():"新建机构失败，请稍后重试。",fe();return}c=!1,await C(H.id)}),e.querySelectorAll('[data-pop-act="go-account"]').forEach(j=>{j.addEventListener("click",()=>{w=!1,S=!1,F=!1,v="account",window.location.hash==="#account"?se(!0):window.location.hash="#account"})}),e.querySelector('[data-pop-act="logout"]')?.addEventListener("click",()=>{ke()})}async function se(j){if(W||Q)return;const g=e.querySelector('[data-role="main-stage"]');if(!j&&g){const H=e.querySelector(".pacom-nav-rail");H&&(H.classList.toggle("is-collapsed",h&&!$.matches),H.classList.toggle("is-mobile-open",F),H.inert=$.matches&&!F);const oe=e.querySelector('[data-role="mobile-scrim"]');oe&&oe.classList.toggle("is-open",F),e.querySelector('[data-role="mobile-menu-btn"]')?.setAttribute("aria-expanded",String(F)),fe();return}e.innerHTML=`
      <div class="pacom-app-frame">
        <header class="pacom-mobile-bar">
          <button type="button" class="pacom-mobile-menu-btn" data-role="mobile-menu-btn" aria-controls="pacom-primary-nav" aria-expanded="${F}" aria-label="打开导航菜单">
            ${ce("menu",20)}
          </button>
          <h1 class="pacom-mobile-title">${so[v]}</h1>
          <span class="pacom-badge pacom-badge--neutral">${St(p.roleLabel)}</span>
        </header>

        <div class="pacom-mobile-scrim ${F?"is-open":""}" data-role="mobile-scrim"></div>

        <aside id="pacom-primary-nav" class="pacom-nav-rail ${h&&!$.matches?"is-collapsed":""} ${F?"is-mobile-open":""}" aria-label="主导航" ${$.matches&&!F?"inert":""}>
          <div class="pacom-nav-brand">
            <div class="pacom-nav-logo">${Kl}</div>
            <button type="button" class="pacom-collapse-btn" data-role="toggle-sidebar" title="${h?"展开侧栏":"收起侧栏"}" aria-label="${h?"展开侧栏":"收起侧栏"}">
              ${ce("panel-left",16)}
            </button>
          </div>

          <button type="button" class="pacom-search-trigger" data-role="open-cmd" title="全局快速搜索（${y}）" aria-keyshortcuts="Meta+K Control+K" aria-label="打开全局快速搜索">
            ${ce("search",16,"pacom-nav-icon")}
            <span class="pacom-search-trigger-label">搜索</span>
            <kbd class="pacom-kbd">${y}</kbd>
          </button>

          <nav class="pacom-nav-list" data-role="nav-list">
            ${Z()}
          </nav>

          <div class="pacom-nav-footer">
            <button type="button" class="pacom-org-btn ${v==="account"?"is-active":""}" data-role="org-menu-btn" aria-haspopup="menu" aria-expanded="${w}" aria-label="${St(xe().name)}，机构与账户" title="${St(xe().name)} ｜ ${St(p.displayName)}">
              ${qe(xe())}
              <span class="pacom-org-name">${St(xe().name)}</span>
              ${ce("chevrons-up-down",14,"pacom-org-arrows")}
            </button>
          </div>
        </aside>

        <div class="pacom-main-stage" data-role="main-stage"></div>
      </div>
    `,e.querySelector('[data-role="toggle-sidebar"]')?.addEventListener("click",()=>{h=!h,w=!1,localStorage.setItem(Ho,h?"1":"0");const H=e.querySelector(".pacom-nav-rail"),oe=e.querySelector('[data-role="toggle-sidebar"]');H&&H.classList.toggle("is-collapsed",h),oe&&(oe.title=h?"展开侧栏":"收起侧栏",oe.setAttribute("aria-label",oe.title),oe.innerHTML=ce("panel-left",16)),fe()}),e.querySelector('[data-role="open-cmd"]')?.addEventListener("click",ae),e.querySelector('[data-role="mobile-menu-btn"]')?.addEventListener("click",()=>{F=!F,se(!1)}),e.querySelector('[data-role="mobile-scrim"]')?.addEventListener("click",()=>{F=!1,w=!1,se(!1)}),e.querySelector('[data-role="org-menu-btn"]')?.addEventListener("click",H=>{H.stopPropagation(),w=!w,w||(f=""),fe()}),x(),fe(),N();const z=e.querySelector('[data-role="main-stage"]');z&&await Ye(z)}const X=j=>{const g=j.target;w&&!g?.closest('[data-role="org-popover"]')&&!g?.closest('[data-role="org-menu-btn"]')&&(w=!1,f="",fe())},je=j=>{if(W||Q)return;const g=(j.metaKey||j.ctrlKey)&&j.key.toLowerCase()==="k";if(document.querySelector("dialog:modal")){g&&j.preventDefault();return}if(g){j.preventDefault(),be?G():ae();return}j.key==="Escape"&&(be?(j.preventDefault(),j.stopImmediatePropagation(),G()):w?(j.preventDefault(),j.stopImmediatePropagation(),w=!1,f="",fe(),e.querySelector('[data-role="org-menu-btn"]')?.focus()):F&&(j.preventDefault(),j.stopImmediatePropagation(),F=!1,se(!1),e.querySelector('[data-role="mobile-menu-btn"]')?.focus()))},Ge=()=>{if(W||Q)return;m(),v=Jn(),w=!1,F=!1,be=!1,se(!0),V()},Ue=()=>{F=!1,st(),se(!1)};function Te(){Q=!0,Fe++,ye(),m(),document.removeEventListener("click",X),document.removeEventListener("keydown",je,!0),$.removeEventListener("change",Ue),window.removeEventListener("hashchange",Ge),rn.get(e)===Te&&rn.delete(e)}rn.set(e,Te),document.addEventListener("click",X),document.addEventListener("keydown",je,!0),$.addEventListener("change",Ue),window.addEventListener("hashchange",Ge),await se(!0),V()}const ci=`<svg class="logo" role="img" aria-label="PACOM" xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 220 50">
  <defs><style>.st0{fill:#202a44;}</style></defs>
  <path class="st0" d="M45,17C45,7.61,37.39,0,28,0H0l5,10h23c3.87,0,7,3.13,7,7s-3.13,7-7,7H0v26h10v-16h18c9.39,0,17-7.61,17-17Z"/>
  <polygon class="st0" points="32.25 50 43.66 50 59.75 20.75 75.84 50 87.25 50 59.75 0 32.25 50"/>
  <polygon class="st0" points="208.59 0 192.5 29.25 176.41 0 165 0 192.5 50 210 18.18 210 50 220 50 220 0 208.59 0"/>
  <path class="st0" d="M146.75,0c-13.81,0-25,11.19-25,25s11.19,25,25,25,25-11.19,25-25S160.56,0,146.75,0ZM146.75,40c-8.28,0-15-6.72-15-15s6.72-15,15-15,15,6.72,15,15-6.72,15-15,15Z"/>
  <path class="st0" d="M105.25,40c-8.28,0-15-6.72-15-15s6.72-15,15-15c6.06,0,11.44,2.36,14.81,6.01,1.16-3.28,2.94-6.26,5.19-8.82-5.15-4.45-12.21-7.19-20-7.19-13.81,0-25,11.19-25,25s11.19,25,25,25c7.79,0,14.85-2.74,20-7.19-2.25-2.56-4.03-5.54-5.19-8.82-3.37,3.65-8.75,6.01-14.81,6.01Z"/>
</svg>`,di='<svg viewBox="0 0 24 24" aria-hidden="true"><g transform="translate(0 -1.5)"><path d="M2 8a10.6 10.6 0 0 0 20 0"/><path d="m4 15 1.7-2"/><path d="m20 15-1.7-2"/><path d="m9 18 .7-3.2"/><path d="m15 18-.7-3.2"/></g></svg>',pi='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',Yl='<svg class="ic ws-info-icon" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true"><path d="M13 7.5a1 1 0 1 0-2 0 1 1 0 0 0 2 0Z"/><path fill-rule="evenodd" d="M21.75 12a9.75 9.75 0 1 1-19.5 0 9.75 9.75 0 0 1 19.5 0Zm-1.5 0a8.25 8.25 0 1 0-16.5 0 8.25 8.25 0 0 0 16.5 0Zm-9 4.5V11a.75.75 0 0 1 1.5 0v5.5a.75.75 0 0 1-1.5 0Z"/></svg>',ui='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',mi='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',fs='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',Xl='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',Jl='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',fi='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/></svg>',gi='<svg class="au-sel-caret" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',vi='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',Ql=ce("x",16),ei=ce("check",14),Wo="".trim(),ti="北京市:北京市;天津市:天津市;河北省:石家庄市,唐山市,秦皇岛市,邯郸市,邢台市,保定市,张家口市,承德市,沧州市,廊坊市,衡水市;山西省:太原市,大同市,阳泉市,长治市,晋城市,朔州市,晋中市,运城市,忻州市,临汾市,吕梁市;内蒙古自治区:呼和浩特市,包头市,乌海市,赤峰市,通辽市,鄂尔多斯市,呼伦贝尔市,巴彦淖尔市,乌兰察布市,兴安盟,锡林郭勒盟,阿拉善盟;辽宁省:沈阳市,大连市,鞍山市,抚顺市,本溪市,丹东市,锦州市,营口市,阜新市,辽阳市,盘锦市,铁岭市,朝阳市,葫芦岛市;吉林省:长春市,吉林市,四平市,辽源市,通化市,白山市,松原市,白城市,延边朝鲜族自治州;黑龙江省:哈尔滨市,齐齐哈尔市,鸡西市,鹤岗市,双鸭山市,大庆市,伊春市,佳木斯市,七台河市,牡丹江市,黑河市,绥化市,大兴安岭地区;上海市:上海市;江苏省:南京市,无锡市,徐州市,常州市,苏州市,南通市,连云港市,淮安市,盐城市,扬州市,镇江市,泰州市,宿迁市;浙江省:杭州市,宁波市,温州市,嘉兴市,湖州市,绍兴市,金华市,衢州市,舟山市,台州市,丽水市;安徽省:合肥市,芜湖市,蚌埠市,淮南市,马鞍山市,淮北市,铜陵市,安庆市,黄山市,滁州市,阜阳市,宿州市,六安市,亳州市,池州市,宣城市;福建省:福州市,厦门市,莆田市,三明市,泉州市,漳州市,南平市,龙岩市,宁德市;江西省:南昌市,景德镇市,萍乡市,九江市,新余市,鹰潭市,赣州市,吉安市,宜春市,抚州市,上饶市;山东省:济南市,青岛市,淄博市,枣庄市,东营市,烟台市,潍坊市,济宁市,泰安市,威海市,日照市,临沂市,德州市,聊城市,滨州市,菏泽市;河南省:郑州市,开封市,洛阳市,平顶山市,安阳市,鹤壁市,新乡市,焦作市,濮阳市,许昌市,漯河市,三门峡市,南阳市,商丘市,信阳市,周口市,驻马店市,济源市;湖北省:武汉市,黄石市,十堰市,宜昌市,襄阳市,鄂州市,荆门市,孝感市,荆州市,黄冈市,咸宁市,随州市,恩施土家族苗族自治州,仙桃市,潜江市,天门市,神农架林区;湖南省:长沙市,株洲市,湘潭市,衡阳市,邵阳市,岳阳市,常德市,张家界市,益阳市,郴州市,永州市,怀化市,娄底市,湘西土家族苗族自治州;广东省:广州市,韶关市,深圳市,珠海市,汕头市,佛山市,江门市,湛江市,茂名市,肇庆市,惠州市,梅州市,汕尾市,河源市,阳江市,清远市,东莞市,中山市,潮州市,揭阳市,云浮市;广西壮族自治区:南宁市,柳州市,桂林市,梧州市,北海市,防城港市,钦州市,贵港市,玉林市,百色市,贺州市,河池市,来宾市,崇左市;海南省:海口市,三亚市,三沙市,儋州市,五指山市,琼海市,文昌市,万宁市,东方市,定安县,屯昌县,澄迈县,临高县,白沙黎族自治县,昌江黎族自治县,乐东黎族自治县,陵水黎族自治县,保亭黎族苗族自治县,琼中黎族苗族自治县;重庆市:重庆市;四川省:成都市,自贡市,攀枝花市,泸州市,德阳市,绵阳市,广元市,遂宁市,内江市,乐山市,南充市,眉山市,宜宾市,广安市,达州市,雅安市,巴中市,资阳市,阿坝藏族羌族自治州,甘孜藏族自治州,凉山彝族自治州;贵州省:贵阳市,六盘水市,遵义市,安顺市,毕节市,铜仁市,黔西南布依族苗族自治州,黔东南苗族侗族自治州,黔南布依族苗族自治州;云南省:昆明市,曲靖市,玉溪市,保山市,昭通市,丽江市,普洱市,临沧市,楚雄彝族自治州,红河哈尼族彝族自治州,文山壮族苗族自治州,西双版纳傣族自治州,大理白族自治州,德宏傣族景颇族自治州,怒江傈僳族自治州,迪庆藏族自治州;西藏自治区:拉萨市,日喀则市,昌都市,林芝市,山南市,那曲市,阿里地区;陕西省:西安市,铜川市,宝鸡市,咸阳市,渭南市,延安市,汉中市,榆林市,安康市,商洛市;甘肃省:兰州市,嘉峪关市,金昌市,白银市,天水市,武威市,张掖市,平凉市,酒泉市,庆阳市,定西市,陇南市,临夏回族自治州,甘南藏族自治州;青海省:西宁市,海东市,海北藏族自治州,黄南藏族自治州,海南藏族自治州,果洛藏族自治州,玉树藏族自治州,海西蒙古族自治州;宁夏回族自治区:银川市,石嘴山市,吴忠市,固原市,中卫市;新疆维吾尔自治区:乌鲁木齐市,克拉玛依市,吐鲁番市,哈密市,昌吉回族自治州,博尔塔拉蒙古自治州,巴音郭楞蒙古自治州,阿克苏地区,克孜勒苏柯尔克孜自治州,喀什地区,和田地区,伊犁哈萨克自治州,塔城地区,阿勒泰地区,石河子市,阿拉尔市,图木舒克市,五家渠市,北屯市,铁门关市,双河市,可克达拉市,昆玉市,胡杨河市,新星市,白杨市;台湾省:台北市,新北市,桃园市,台中市,台南市,高雄市,基隆市,新竹市,嘉义市,新竹县,苗栗县,彰化县,南投县,云林县,嘉义县,屏东县,宜兰县,花莲县,台东县,澎湖县;香港特别行政区:香港特别行政区;澳门特别行政区:澳门特别行政区",ai=ti.split(";").map(e=>{const[t="",n=""]=e.split(":");return[t,n.split(",")]});function bi(e){return ai.find(([t])=>t===e)?.[1]??[]}const ni=[["+852",8],["+853",8],["+65",8],["+886",9],["+44",10]];function oi(e){return Array.from(String(e??"")).length}function Ga(e){return String(e||"").replace(/[\uFF01-\uFF5E]/g,t=>String.fromCharCode(t.charCodeAt(0)-65248)).replace(/\u3000/g," ").trim()}function gs(e){const t=Ga(e);if(t.length>254||/\s/.test(t))return!1;const n=t.split("@");if(n.length!==2)return!1;const[o,l]=n;if(!o||!l||o.length>64||!l.includes("."))return!1;const d=/^[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+(?:\.[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+)*$/u.test(o),r=l.split(".").every(m=>/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(m));return d&&r}function po(e){const t=Ga(e);if(!t)return"";if(t.includes("@"))return gs(t)?"email":"bad";const n=t.replace(/[\s\-()]/g,"");if(/^1[3-9]\d{9}$/.test(n))return"cn";if(!/^\+[1-9]\d{7,14}$/.test(n)||n.startsWith("+1")&&!/^\+1\d{10}$/.test(n)||n.startsWith("+86")&&!/^\+861[3-9]\d{9}$/.test(n))return"bad";const o=ni.find(([l])=>n.startsWith(l));return o&&n.length-o[0].length!==o[1]?"bad":"phone"}function hi(e){const t=Ga(e);if(!t)return"请输入有效的手机号码";const n=po(t);if(n==="cn"||n==="phone")return"";const o=t.replace(/[\s\-()]/g,"");return/^\d{8,10}$/.test(o)?"非中国大陆号码请包含国家或地区区号，如 +852 9123 4567。":"请输入有效的手机号码"}function yi(e){const t=Ga(e);if(!t)return"请输入电子邮箱或手机号码";const n=po(t);if(n==="email"||n==="cn"||n==="phone")return"";if(t.includes("@"))return"请输入有效的电子邮箱";const o=t.replace(/[\s\-()]/g,"");return/^\d{8,10}$/.test(o)?"非中国大陆号码请包含国家或地区区号，如 +852 9123 4567。":"请输入有效的电子邮箱或手机号码"}function $i(e){const t=Ga(e);if(!t)return"";if(t.includes("@"))return gs(t)?t.replace(/^([^@])[^@]*(@.+)$/,"$1•••$2"):"••••";const n=t.replace(/[\s\-()]/g,""),o=/^(?:(\+86|0086))?(1\d{10})$/.exec(n);return o?`${o[1]?"+86 ":""}${o[2].slice(0,3)} •••• ${o[2].slice(-4)}`:po(t)==="phone"?`${n.slice(0,4)} •••• ${n.slice(-4)}`:"••••"}function wi(e){return e.replace(/\D/g,"").slice(0,9).replace(/(\d{3})(?=\d)/g,"$1 ")}function xi(e){const t=Ga(e),n=t.replace(/[\s-]/g,"");return/^1[3-9]\d{9}$/.test(n)?`${n.slice(0,3)} ${n.slice(3,7)} ${n.slice(7)}`:t}const Si=["至少 8 个字符","至少一个字母（a-z 或 A-Z）","至少一个数字（0-9）","至少一个符号，如 ! @ # $ %"],si="!@#$%^&*()_-+={}[]|\\:;\"'<>,.?/~`";function Ii(e){if(!e)return"请设置密码";const t=oi(e);if(t<8)return"密码至少需要 8 个字符";if(t>64)return"密码不能超过 64 个字符";const n=e.normalize("NFKC"),o=/[A-Za-z]/.test(n),l=/[0-9]/.test(n),d=Array.from(e).some(r=>si.includes(r));return!o||!l||!d?"密码需要包含字母、数字和英文符号":""}function ki(){return`
    <footer class="au-foot" aria-label="版权、法律与联系信息">
      <span class="au-copyright">© 2026 广州天环智能技术有限公司</span>
      <div class="au-foot-links">
        ${Wo?`<a href="${a(Wo)}" target="_blank" rel="noopener noreferrer">隐私和法律</a>`:""}
        <button type="button" data-act="open-contact">联系我们</button>
      </div>
    </footer>
  `}function ji(e){return`
    <div class="au-account-scrim" data-role="modal-scrim">
      <section class="au-account-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
        <div class="dh">
          <h2 id="au-dlg-title">联系我们</h2>
          <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Ql}</button>
        </div>
        <div class="db">
          <p class="au-dlead">如需账户协助、机构开通或现场部署技术支持，请通过官方支持邮箱联系 PACOM 团队。</p>
          <div class="au-contact-card">
            <div class="au-contact-main">
              <span class="au-contact-icon" aria-hidden="true">${Xl}</span>
              <div class="au-contact-meta">
                <span class="au-contact-label">支持邮箱</span>
                <span class="au-contact-value">support@pacom.cn</span>
              </div>
            </div>
            <button type="button" class="au-copy-btn " data-act="copy-support" aria-label="复制支持邮箱">
              ${`${fs}<span>复制</span>`}
            </button>
          </div>
          <p class="au-contact-note">工作日 09:00–18:00 响应</p>
        </div>
        <div class="df">
          <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">关闭</button>
          <a class="au-dlg-btn au-dlg-btn--primary" href="mailto:support@pacom.cn">${Jl}<span>发送邮件</span></a>
        </div>
      </section>
    </div>
  `}function Ei(e,t,n){const o=n.length>1?n.map(l=>`<span class="au-info-l au-info-li">${a(l)}</span>`).join(""):a(n[0]??"");return`
    <span class="au-field-info-wrap">
      <button type="button" class="au-field-info-trigger" data-info-trigger="${a(e)}" aria-label="${a(t)}" aria-expanded="false" aria-haspopup="dialog" aria-controls="${a(e)}">
        ${Yl}
      </button>
      <span id="${a(e)}" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="${a(t)}" hidden>
        <span class="ws-info-text">${o}</span>
      </span>
    </span>
  `}function Li(){let e=null,t=null,n=null,o=null;function l(){if(!e||!t||t.hidden)return;if(!document.contains(e)){r(!1);return}const y=e.getBoundingClientRect(),$=t.getBoundingClientRect(),F=12,w=4;let S="top",f=y.top-$.height-w;f<F&&(S="bottom",f=y.bottom+w);let c=y.left+y.width/2-$.width/2;c=Math.max(F,Math.min(c,window.innerWidth-$.width-F)),t.dataset.side=S,t.style.top=`${Math.round(f)}px`,t.style.left=`${Math.round(c)}px`}function d(){t&&(n&&document.contains(n)?o&&o.parentNode===n?n.insertBefore(t,o):n.appendChild(t):t.parentNode===document.body&&t.remove(),n=null,o=null)}function r(y=!1){const $=e;e&&e.setAttribute("aria-expanded","false"),t&&(t.hidden=!0,d()),e=null,t=null,y&&$&&document.contains($)&&$.focus({preventScroll:!0})}function m(y){const $=y.dataset.infoTrigger;if(!$)return;const F=document.getElementById($);if(F){if(e===y&&!F.hidden){r(!1);return}r(!1),e=y,t=F,n=F.parentNode,o=F.nextSibling,F.parentNode!==document.body&&document.body.appendChild(F),y.setAttribute("aria-expanded","true"),F.hidden=!1,l()}}function p(y){if(!t||t.hidden)return;const $=y.target;$&&(t.contains($)||e?.contains($))||r(!1)}function v(y){y.key==="Escape"&&t&&!t.hidden&&(y.preventDefault(),y.stopPropagation(),r(!0))}function h(){l()}return document.addEventListener("pointerdown",p,!0),document.addEventListener("keydown",v,!0),window.addEventListener("resize",h),window.addEventListener("scroll",h,!0),{bind(y){y.querySelectorAll("[data-info-trigger]").forEach($=>{$.dataset.infoBound!=="1"&&($.dataset.infoBound="1",$.addEventListener("click",F=>{F.preventDefault(),m($)}))})},close:r,isOpen:()=>!!(t&&!t.hidden),destroy(){r(!1),document.removeEventListener("pointerdown",p,!0),document.removeEventListener("keydown",v,!0),window.removeEventListener("resize",h),window.removeEventListener("scroll",h,!0)}}}function Fi(e){e.querySelectorAll("[data-space-resize]").forEach(t=>{t.dataset.resizeBound!=="1"&&(t.dataset.resizeBound="1",t.addEventListener("pointerdown",n=>{if(t.disabled)return;const o=t.dataset.spaceResize,l=o?document.getElementById(o):null;if(!(l instanceof HTMLTextAreaElement)||l.disabled)return;n.preventDefault();const d=n.clientY,r=l.getBoundingClientRect().height,m=parseFloat(getComputedStyle(l).minHeight)||72;try{t.setPointerCapture(n.pointerId)}catch{}const p=h=>{l.style.height=`${Math.max(m,Math.round(r+h.clientY-d))}px`},v=()=>{t.removeEventListener("pointermove",p),t.removeEventListener("pointerup",v),t.removeEventListener("pointercancel",v)};t.addEventListener("pointermove",p),t.addEventListener("pointerup",v),t.addEventListener("pointercancel",v)}),t.addEventListener("keydown",n=>{if(t.disabled||n.key!=="ArrowUp"&&n.key!=="ArrowDown")return;const o=t.dataset.spaceResize,l=o?document.getElementById(o):null;if(!(l instanceof HTMLTextAreaElement)||l.disabled)return;n.preventDefault();const d=parseFloat(getComputedStyle(l).minHeight)||72,r=Math.max(d,Math.round(l.getBoundingClientRect().height+(n.key==="ArrowDown"?16:-16)));l.style.height=`${r}px`}))})}function Mi(e){const t=e.querySelector(".au-split"),n=e.querySelector(".au-left");if(!t||!n)return()=>{};const o=()=>{const r=n.scrollHeight-n.clientHeight-n.scrollTop;t.classList.toggle("has-scroll-more",r>6)};n.addEventListener("scroll",o,{passive:!0}),window.addEventListener("resize",o);const l=typeof ResizeObserver<"u"?new ResizeObserver(o):null;if(l){l.observe(n);const r=n.querySelector(".au-center");r&&l.observe(r)}o();const d=window.requestAnimationFrame(o);return()=>{window.cancelAnimationFrame(d),n.removeEventListener("scroll",o),window.removeEventListener("resize",o),l?.disconnect()}}function Ai(e,t="support@pacom.cn"){const n=e.querySelector('[data-act="copy-support"]');if(!n)return()=>{};let o=null;const l=()=>{navigator.clipboard?.writeText&&navigator.clipboard.writeText(t).catch(()=>{}),n.classList.add("is-copied"),n.innerHTML=`${ei}<span>已复制</span>`,o!==null&&window.clearTimeout(o),o=window.setTimeout(()=>{o=null,document.contains(n)&&(n.classList.remove("is-copied"),n.innerHTML=`${fs}<span>复制</span>`)},1800)};return n.addEventListener("click",l),()=>{n.removeEventListener("click",l),o!==null&&(window.clearTimeout(o),o=null)}}function Ci(e){if(!e)return()=>{};const t='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',n=o=>{if(o.key!=="Tab")return;const l=Array.from(e.querySelectorAll(t)).filter(p=>!p.closest("[hidden]")&&p.offsetParent!==null);if(l.length===0){o.preventDefault(),e.focus();return}const d=l[0],r=l[l.length-1],m=document.activeElement;o.shiftKey?(!m||m===d||!e.contains(m))&&(o.preventDefault(),r.focus()):(!m||m===r||!e.contains(m))&&(o.preventDefault(),d.focus())};return e.addEventListener("keydown",n),()=>{e.removeEventListener("keydown",n)}}export{ui as A,fi as B,Ql as C,Wo as D,di as E,ri as F,ce as G,mi as I,vi as L,ai as O,ci as P,Ai as a,Mi as b,Li as c,pi as d,a as e,Ii as f,po as g,hi as h,ji as i,Ei as j,Si as k,wi as l,$i as m,Ga as n,ei as o,fs as p,xi as q,ki as r,gs as s,Ci as t,oi as u,yi as v,bi as w,gi as x,Fi as y,ii as z};
