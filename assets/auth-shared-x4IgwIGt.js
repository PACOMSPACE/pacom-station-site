import{e as So,R as In,n as ja,d as Va,h as js,B as Dt,f as Es,M as cn,z as Ls,a as Qn}from"./contracts-C5-AyxBQ.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))o(l);new MutationObserver(l=>{for(const p of l)if(p.type==="childList")for(const r of p.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&o(r)}).observe(document,{childList:!0,subtree:!0});function n(l){const p={};return l.integrity&&(p.integrity=l.integrity),l.referrerPolicy&&(p.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?p.credentials="include":l.crossOrigin==="anonymous"?p.credentials="omit":p.credentials="same-origin",p}function o(l){if(l.ep)return;l.ep=!0;const p=n(l);fetch(l.href,p)}})();function ia(e){const t=typeof e=="object"&&e!==null&&"status"in e?e.status:void 0,n=typeof e=="object"&&e!==null&&"code"in e?String(e.code??""):"",o=e instanceof Error?e.message:String(e),l=o.replace(/^\s*(?:400|401|403|404|409|500)\s+[A-Z_]+:\s*/i,"").trim()||o;return typeof t=="number"?{status:t===403?"forbidden":"error",detail:l}:{status:n.toUpperCase()==="FORBIDDEN"||/^403\b|\bFORBIDDEN\b|无权/i.test(o)?"forbidden":"error",detail:l}}function Ia(e,t,n){const o=n.allowedZoneIds?.length?new Set(n.allowedZoneIds):null;return e.filter(l=>!(l.floorId!==t||o&&(!l.logicalZoneId||!o.has(l.logicalZoneId))))}function lo(e,t,n,o,l){if(!t.allowedFloorIds.includes(e))return{alarms:[],orders:[]};const p=!!t.allowedZoneIds?.length,r=new Set(Ia(n,e,t).map(g=>g.id)),m=o.filter(g=>g.floorId===e&&(!p||r.has(g.deviceId))),$=new Set(m.map(g=>g.id));return{alarms:m,orders:l.filter(g=>g.floorId===e&&(!p||(g.deviceId?r.has(g.deviceId):!!(g.alarmId&&$.has(g.alarmId)))))}}function ta(e,t){const n=e.projects.filter(g=>t.allowedProjectIds.includes(g.id)),o=new Set(n.map(g=>g.id)),l=e.buildings.filter(g=>o.has(g.projectId)&&t.allowedBuildingIds.includes(g.id)),p=new Set(l.map(g=>g.id)),r=e.floors.filter(g=>p.has(g.buildingId)&&t.allowedFloorIds.includes(g.id)),m=new Set(r.map(g=>g.id)),$=e.zones.filter(g=>m.has(g.floorId)&&(!t.allowedZoneIds?.length||t.allowedZoneIds.includes(g.id)));return{projects:n,buildings:l,floors:r,zones:$}}const Fs={"building-2":'<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>',"chart-column":'<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',"triangle-alert":'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',sparkles:'<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/>',"settings-2":'<path d="M20 7h-9"/><path d="M14 17H5"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/>',network:'<rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',"chevrons-up-down":'<path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',"chevron-left":'<path d="m15 18-6-6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',plus:'<path d="M5 12h14"/><path d="M12 5v14"/>',minus:'<path d="M5 12h14"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',"refresh-cw":'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',"arrow-left":'<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',star:'<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',check:'<path d="M20 6 9 17l-5-5"/>',menu:'<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',settings:'<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',"log-out":'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>',"panel-left":'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/>',"layout-dashboard":'<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',layers:'<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',"map-pin":'<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',list:'<path d="M3 12h.01"/><path d="M3 18h.01"/><path d="M3 6h.01"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M8 6h13"/>',"folder-kanban":'<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/><path d="M8 10v4"/><path d="M12 10v2"/><path d="M16 10v6"/>',waypoints:'<circle cx="12" cy="4.5" r="2.5"/><path d="m10.2 6.3-3.9 3.9"/><circle cx="4.5" cy="12" r="2.5"/><path d="M7 12h10"/><circle cx="19.5" cy="12" r="2.5"/><path d="m13.8 17.7 3.9-3.9"/><circle cx="12" cy="19.5" r="2.5"/>',plug:'<path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/>',calendar:'<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',zap:'<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',"shield-check":'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',"key-round":'<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',"more-horizontal":'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',pencil:'<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',"trash-2":'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>',upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',"clipboard-check":'<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>'};function Ms(e){return e>=20?"1.5":e>=16?"1.75":e>=14?"2":"2.25"}function ie(e,t=16,n=""){const o=Ms(t);return`<svg${n?` class="${n}"`:""} width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${o}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;">${Fs[e]}</svg>`}const io="pacom.web.spaceScope.v1";function As(){try{if(typeof sessionStorage<"u"){const e=sessionStorage.getItem(io);if(e){const t=JSON.parse(e);if(t&&typeof t=="object"&&"level"in t)return t}}}catch{}return{level:"all-projects"}}let pn=As();function Ea(){return pn}function Ha(e){pn=e;try{typeof sessionStorage<"u"&&sessionStorage.setItem(io,JSON.stringify(e))}catch{}return pn}function Io(){pn={level:"all-projects"};try{typeof sessionStorage<"u"&&sessionStorage.removeItem(io)}catch{}}function kt(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function ko(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面"))return 999;const n=t.match(/(-?\d+)/);if(!n)return 0;const o=Number(n[1]);return t.startsWith("B")?-Math.abs(o):o}function Cs(e){if(e==="all")return{level:"all-projects"};const t=e.split(":");return t[0]==="project"&&t[1]?{level:"project",projectId:t[1]}:t[0]==="building"&&t[1]&&t[2]?{level:"building",projectId:t[1],buildingId:t[2]}:t[0]==="floor"&&t[1]&&t[2]&&t[3]?{level:"floor",projectId:t[1],buildingId:t[2],floorId:t[3]}:{level:"all-projects"}}function qs(e,t,n){return n==="project"?e.level==="all-projects"?{level:"project",projectId:t.projects[0]?.id??""}:{level:"project",projectId:e.projectId}:n==="building"&&e.level==="floor"?{level:"building",projectId:e.projectId,buildingId:e.buildingId}:e}function ra(e){const{session:t,isOpen:n,searchKeyword:o}=e,l=ta(e.tree,t.scope),p=e.placement==="content",r=p?"":'<span class="pacom-title-slash" aria-hidden="true">/</span>';if(l.projects.length===0)return`${r}<div class="pacom-path-wrap"><span class="pacom-path-trigger is-static"><span class="pacom-path-muted">暂无项目</span></span></div>`;const m=e.maxGranularity??"floor",$=new Set(e.alarmFloorIds),g=t.scope.allowedZoneIds?.length?t.scope.allowedZoneIds:null,u=k=>t.scope.allowedFloorIds.includes(k),h=l.floors.filter(k=>u(k.id)),w=g||l.projects.length<=1&&l.buildings.length<=1&&h.length<=1?"floors-only":l.projects.length>1?"multi-project":l.buildings.length>1?"single-project-multi-building":"single-building",S=w==="multi-project"&&m!=="project",y=l.projects.length>0,I=w!=="floors-only"&&m!=="project",b=m==="project"&&l.projects.length<=1||w==="floors-only"&&h.length===0,c=qs(e.scope??pn,l,m),B=c.level==="all-projects"?null:l.projects.find(k=>k.id===c.projectId)??l.projects[0],ae=c.level==="building"||c.level==="floor"?l.buildings.find(k=>k.id===c.buildingId):null,te=c.level==="floor"?l.floors.find(k=>k.id===c.floorId):null,C=[];if(c.level==="all-projects")C.push(`全部项目（${l.projects.length}）`);else if(c.level==="project")C.push(kt(B?.name??"请选择项目"));else if(c.level==="building")B&&C.push(`<span class="pacom-path-muted">${kt(B.name)}</span>`),C.push(kt(ae?.name??"请选择楼宇"));else{B&&w!=="floors-only"&&C.push(`<span class="pacom-path-muted">${kt(B.name)}</span>`),ae&&I&&C.push(`<span class="pacom-path-muted">${kt(ae.name)}</span>`);const k=!I&&ae?`${ae.name} ${te?.name??"请选择楼层"}`:te?.name??"请选择楼层";C.push(kt(k))}const ee='<span class="pacom-path-muted" style="margin:0 3px;">｜</span>',Se=[B?.name,ae?.name,te?.name].filter(Boolean).join(" / ")||"全部项目",be=b?`<span class="pacom-path-trigger is-static">${C.join(ee)}</span>`:`<button type="button" class="pacom-path-trigger" data-global-space-toggle="1" aria-expanded="${n}" aria-haspopup="dialog" aria-label="查看范围，${kt(Se)}" title="${kt(Se)}">
        <span>${C.join(ee)}</span>
        <span style="display:inline-flex; color:var(--pacom-text-secondary);">${ie("chevron-down",p?16:12)}</span>
      </button>`;if(!n||b)return`${r}<div class="pacom-path-wrap">${be}</div>`;const N=o.trim().toLowerCase(),ge=c.level==="all-projects"?l.projects[0]?.id??"":c.projectId,ue=c.level==="building"||c.level==="floor"?c.buildingId:l.buildings.find(k=>k.projectId===ge)?.id??"",we=k=>l.projects.find(W=>W.id===k)?.name??"",xe=k=>{const W=l.buildings.find(K=>K.id===k);return W?`${we(W.projectId)} / ${W.name}`:""},Be=l.projects.filter(k=>!N||k.name.toLowerCase().includes(N)),Re=l.buildings.filter(k=>N?xe(k.id).toLowerCase().includes(N):k.projectId===ge),Me=l.floors.filter(k=>N?`${xe(k.buildingId)} / ${k.name}`.toLowerCase().includes(N):k.buildingId===ue).sort((k,W)=>ko(W.name)-ko(k.name)),Fe=m==="project"||l.projects.length>1,re=m!=="project"&&y,E=m==="floor";return`
    ${r}
    <div class="pacom-path-wrap" data-role="global-space-wrap">
      ${be}
      <div class="pacom-space-popover pacom-path-popover" role="dialog" aria-label="全局空间切换" data-role="global-space-pop">
        <div class="pacom-space-pop-head">
          ${ie("search",14)}
          <input type="text" name="globalSpaceSearch" data-global-space-search placeholder="检索园区、楼宇或楼层…" value="${kt(o)}" aria-label="检索空间" />
          <button type="button" class="pacom-drawer-close" style="width:24px; height:24px;" data-global-space-toggle="1" aria-label="关闭">${ie("x",14)}</button>
        </div>
        <div class="pacom-space-pop-cols">
          ${Fe?`
              <div class="pacom-space-pop-col">
                <div class="pacom-space-pop-label">项目 / 园区</div>
                ${S?`<button type="button" class="pacom-space-pop-item ${c.level==="all-projects"?"is-active":""}" data-global-space-pick="all">
                        <span>全部项目（${l.projects.length}）</span>
                        ${c.level==="all-projects"?ie("check",14):""}
                      </button>`:""}
                ${Be.map(k=>{const W=c.level==="project"&&c.projectId===k.id;return`<button type="button" class="pacom-space-pop-item ${W?"is-active":""}" data-global-space-pick="project:${kt(k.id)}">
                      <span>${kt(k.name)}</span>
                      ${W?ie("check",14):ie("chevron-right",12)}
                    </button>`}).join("")}
              </div>`:""}
          ${re?`
              <div class="pacom-space-pop-col">
                <div class="pacom-space-pop-label">${kt(l.projects.find(k=>k.id===ge)?.name??"园区")} ｜ 楼宇</div>
                <button type="button" class="pacom-space-pop-item ${c.level==="project"?"is-active":""}" data-global-space-pick="project:${kt(ge)}">
                  <span>整个项目</span>
                  ${c.level==="project"?ie("check",14):""}
                </button>
                ${Re.map(k=>{const W=c.level==="building"&&c.buildingId===k.id;return`<button type="button" class="pacom-space-pop-item ${W?"is-active":""}" data-global-space-pick="building:${kt(k.projectId)}:${kt(k.id)}">
                      <span style="display:inline-flex; align-items:center; gap:6px;">
                        <span>${kt(N?xe(k.id):k.name)}</span>
                        ${h.some(K=>K.buildingId===k.id&&$.has(K.id))?'<span class="pacom-elev-dot"></span>':""}
                      </span>
                      ${W?ie("check",14):ie("chevron-right",12)}
                    </button>`}).join("")}
              </div>`:""}
          ${E?`
              <div class="pacom-space-pop-col">
                <div class="pacom-space-pop-label">${kt(l.buildings.find(k=>k.id===ue)?.name??"楼宇")} ｜ 楼层</div>
                ${I&&ue?`<button type="button" class="pacom-space-pop-item ${c.level==="building"&&c.buildingId===ue?"is-active":""}" data-global-space-pick="building:${kt(ge)}:${kt(ue)}">
                        <span>整栋</span>
                        ${c.level==="building"&&c.buildingId===ue?ie("check",14):""}
                      </button>`:""}
                ${Me.map(k=>{const W=u(k.id),K=c.level==="floor"&&c.floorId===k.id,ve=$.has(k.id);return`<button type="button" class="pacom-space-pop-item ${K?"is-active":""}" ${W?"":"disabled"} aria-current="${K}" data-global-space-pick="floor:${kt(l.buildings.find(Ce=>Ce.id===k.buildingId)?.projectId)}:${kt(k.buildingId)}:${kt(k.id)}">
                      <span style="display:inline-flex; align-items:center; gap:6px;">
                        <span>${kt(N?`${xe(k.buildingId)} / ${k.name}`:k.name)}</span>
                        ${ve?'<span class="pacom-elev-dot"></span>':""}
                      </span>
                      <span class="pacom-row-sub" style="font-size:11px;">${K?ie("check",14):W?k.plan?"2D":"待部署":"未授权"}</span>
                    </button>`}).join("")}
              </div>`:""}
        </div>
      </div>
    </div>
  `}function Wa(e,t){e.querySelectorAll("[data-global-space-toggle]").forEach(l=>{l.addEventListener("click",p=>{p.stopPropagation(),t.onToggle()})});const n=e.querySelector("[data-global-space-search]"),o=e.querySelector('[data-role="global-space-pop"]');o?.addEventListener("keydown",l=>{if(l.key==="Escape"){l.preventDefault(),l.stopPropagation(),t.onToggle(),e.querySelector("button.pacom-path-trigger")?.focus({preventScroll:!0});return}if(!["ArrowDown","ArrowUp","Home","End"].includes(l.key)||l.target===n&&(l.key==="Home"||l.key==="End"))return;const p=Array.from(o.querySelectorAll("[data-global-space-pick]:not(:disabled)"));if(!p.length)return;l.preventDefault();const r=p.indexOf(document.activeElement);let m=Math.min(r+1,p.length-1);l.key==="ArrowUp"&&(m=r<0?p.length-1:Math.max(0,r-1)),l.key==="Home"&&(m=0),l.key==="End"&&(m=p.length-1),p[m]?.focus()}),n?.addEventListener("input",l=>{t.onSearch(l.currentTarget.value)}),e.querySelectorAll("[data-global-space-pick]").forEach(l=>{l.addEventListener("click",p=>{p.stopPropagation();const r=l.dataset.globalSpacePick;if(!r)return;const m=Ha(Cs(r));t.onPick(m)})})}function Ds(e){const t=new Map,n=2e3,o=()=>t.clear(),l=(r,m)=>{const $=t.get(r);if($&&$.expiresAt>Date.now())return $.promise;const g={promise:m(),expiresAt:1/0};return t.set(r,g),g.promise.then(()=>{g.expiresAt=Date.now()+n},()=>{t.get(r)===g&&t.delete(r)}),g.promise};return{adapter:new Proxy(e,{get(r,m,$){if(m==="subscribeFloorEvents")return(u,h)=>r.subscribeFloorEvents(u,w=>((w.type==="telemetry.updated"||w.type==="device.connectivity")&&t.delete(`getFloorDevices:${u}`),w.type==="alarm.changed"&&(t.delete(`listAlarms:${u}`),t.delete(`listWorkOrders:${u}`)),h(w)));if(m==="getSpatialTree")return()=>l("getSpatialTree",()=>r.getSpatialTree());if(m==="getFloorDevices")return u=>l(`getFloorDevices:${u}`,()=>r.getFloorDevices(u));if(m==="listAlarms")return u=>l(`listAlarms:${u}`,()=>r.listAlarms(u));if(m==="listWorkOrders")return u=>l(`listWorkOrders:${u}`,()=>r.listWorkOrders(u));const g=Reflect.get(r,m,$);if(typeof g=="function"){const u=String(m),h=u.startsWith("get")||u.startsWith("list")||u.startsWith("subscribe")||u.startsWith("preview");return(...w)=>(h||o(),g.apply(r,w))}return g}}),clear:o}}const Gn=["org_admin","project_admin","operator","space_user"],Bs=[{module:"首页与设备控制",org_admin:{text:"机构全范围读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"授权范围读写",tone:"online"},space_user:{text:"授权空间可控",tone:"online"}},{module:"数据分析与报表导出",org_admin:{text:"查看与导出",tone:"online"},project_admin:{text:"查看与导出",tone:"online"},operator:{text:"查看与导出",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"告警工单与运维工单",org_admin:{text:"处置与派单",tone:"online"},project_admin:{text:"处置与派单",tone:"online"},operator:{text:"处置与派单",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"场景与快捷场景",org_admin:{text:"编排与执行",tone:"online"},project_admin:{text:"编排与执行",tone:"online"},operator:{text:"执行与编排",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"运行设置（日历/能耗/保护）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"系统部署（项目/设备/拓扑）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"成员管理与限时提权审批",org_admin:{text:"机构级管理与审批",tone:"accent"},project_admin:{text:"项目内管理与审批",tone:"accent"},operator:{text:"仅查看本人提权",tone:"neutral"},space_user:{text:"不可见",tone:"neutral"}},{module:"安全与操作审计日志（SR 6.1）",org_admin:{text:"只读查阅（防篡改）",tone:"accent"},project_admin:{text:"只读查阅（防篡改）",tone:"accent"},operator:{text:"无权访问",tone:"neutral"},space_user:{text:"无权访问",tone:"neutral"}}];function We(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function Kn(e){return e?e.slice(0,16).replace("T"," "):"—"}function kn(e){return e==="deployment"?"系统部署":"运行设置"}async function zs(e,t,n,o,l){const p=n.scope.canManageMembers,r=n.scope.canGrantOverride,m=n.scope.canViewAuditLogs,$=r||n.role==="operator",g=n.role!=="space_user";let u="profile";const h=t.mode==="live";let w=[],S=[],y=[],I={state:"loaded"},b={state:"loaded"},c={state:"loaded"};function B(V,R){const{status:U,detail:me}=ia(V);return U==="forbidden"?{state:"forbidden",message:`无权查看${R}（403）`}:{state:"error",message:`${R}加载失败：${me}`}}let ae="",te="all",C="all",ee="all",Se=!1,be=!1,N="",ge=n.displayName,ue=n.role==="org_admin"?"机构负责人":n.role==="project_admin"?"项目负责人":n.role==="operator"?"运行值守工程师":"园区空间用户",we=h?"":"138-0013-8072",xe="",Be="";const Re={profile:{label:"个人资料",icon:"user",subtitle:"管理个人联系信息、查看当前角色与空间授权范围，以及本人正在生效的临时提权。"},members:{label:"成员管理",icon:"users",subtitle:"严格落实唯一账号与独立认证（SR 1.1），按 4 级角色与空间范围维护机构成员。"},roles:{label:"角色权限",icon:"shield-check",subtitle:"遵循 IEC 62443-3-3 与等保 2.0 最小权限原则，写权限与读权限严格隔离。"},overrides:{label:"限时提权",icon:"key-round",subtitle:"按 IEC 62443-3-3 SR 2.1 RE 3 为运营人员授予限时修改权，必须记录审批人与事由，到期自动收回。"},audit:{label:"审计日志",icon:"file-text",subtitle:"按 SR 6.1 仅授权管理员只读访问，防篡改记录所有登录、控制、配置变更与越权拦截事件。"}};async function Me(V){const[R,U,me,qe]=await Promise.allSettled([V?t.getSession():Promise.resolve(null),g?t.listOrgMembers():Promise.resolve([]),$?t.listOverrides():Promise.resolve([]),m?t.listAuditLogs():Promise.resolve([])]);U.status==="fulfilled"?(w=U.value,I={state:"loaded"}):(w=[],I=B(U.reason,"成员列表")),me.status==="fulfilled"?(S=me.value,b={state:"loaded"}):(S=[],b=B(me.reason,"限时提权记录")),qe.status==="fulfilled"?(y=qe.value,c={state:"loaded"}):(y=[],c=B(qe.reason,"审计日志")),V&&R.status==="fulfilled"&&R.value&&(n=R.value,o(R.value))}async function Fe(){await Me(!0),Y()}await Me(!1);function re(){const V=["profile"];return g&&V.push("members","roles"),$&&V.push("overrides"),m&&V.push("audit"),`
      <aside class="pacom-unified-rail" aria-label="机构与账户菜单">
        <div class="pacom-unified-group">
          ${V.map(R=>{const U=Re[R],me=R==="overrides"?S.filter(qe=>qe.status==="active").length:0;return`
                <button type="button" class="pacom-unified-item" aria-current="${u===R}" data-anav="${R}">
                  ${ie(U.icon,16)}
                  <span>${U.label}</span>
                  ${me>0?`<span class="pacom-badge pacom-badge--accent" style="margin-left:auto;">${me}</span>`:""}
                </button>`}).join("")}
        </div>
      </aside>
    `}function E(){return u==="members"&&p?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-invite="1">+ 邀请成员</button>':u==="overrides"&&r?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-grant="1">+ 授予限时提权</button>':u==="audit"?'<span class="pacom-badge pacom-badge--neutral">只读防篡改 ｜ SR 6.1</span>':""}function k(){const V=n.scope.activeOverrides.filter(U=>U.status==="active"),R=n.scope.allowedZoneIds?.length?`授权 ${n.scope.allowedFloorIds.length} 个楼层 ｜ ${n.scope.allowedZoneIds.length} 个指定功能区`:`授权 ${n.scope.allowedProjectIds.length} 个项目 ｜ ${n.scope.allowedBuildingIds.length} 栋楼宇 ｜ ${n.scope.allowedFloorIds.length} 个楼层`;return`
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">个人资料与联系方式</h2>
          <span class="pacom-badge pacom-badge--accent">${We(n.roleLabel)}</span>
        </div>
        ${h?`<div class="pacom-settings-card" data-role="profile-readonly">
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">唯一身份与账号编号</span>
                    <span class="pacom-setting-desc">账号编号：${We(n.userId)}（独立实名账号，禁止共用）</span>
                  </div>
                  <div class="pacom-setting-control">
                    <span style="font-weight:500;">${We(n.displayName)}</span>
                  </div>
                </div>
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">所属机构与资料维护</span>
                    <span class="pacom-setting-desc">个人联系信息由所属机构账号中心统一维护，此处仅作只读核对。</span>
                  </div>
                  <span class="pacom-badge pacom-badge--neutral">${We(n.orgName??"当前机构")}</span>
                </div>
              </div>`:`<form class="pacom-settings-card" data-role="profile-form">
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">唯一身份与职务</span>
                    <span class="pacom-setting-desc">账号编号：${We(n.userId)}（独立实名账号，禁止共用）</span>
                  </div>
                  <div class="pacom-setting-control" style="flex-wrap:wrap;">
                    <input class="pacom-input" style="width:140px;" name="displayName" value="${We(ge)}" aria-label="显示姓名" required />
                    <input class="pacom-input" style="width:170px;" name="jobTitle" value="${We(ue)}" aria-label="岗位职务" />
                  </div>
                </div>
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">告警接收手机号</span>
                    <span class="pacom-setting-desc">用于接收重要告警短信与审批通知</span>
                  </div>
                  <div class="pacom-setting-control">
                    <input class="pacom-input" style="width:170px;" name="phone" value="${We(we)}" placeholder="138-xxxx-xxxx" aria-label="手机号" />
                    <button type="submit" class="pacom-btn pacom-btn--primary">保存资料</button>
                  </div>
                </div>
              </form>`}
      </section>

      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">当前权限与空间范围</h2>
          <span class="pacom-row-sub">${We(R)}</span>
        </div>
        <div class="pacom-settings-card">
          <div class="pacom-setting-row">
            <div class="pacom-setting-meta">
              <span class="pacom-setting-title">角色职责</span>
              <span class="pacom-setting-desc">${We(So[n.role])}</span>
            </div>
            <span class="pacom-badge pacom-badge--online">${We(n.roleLabel)}</span>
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
                        <span class="pacom-setting-title">生效中的限时提权：${We(kn(U.module))}（${U.durationHours}h）</span>
                        <span class="pacom-setting-desc">审批人：${We(U.approvedBy)} ｜ 到期时间：${We(Kn(U.expiresAt))} ｜ 事由：${We(U.reason)}</span>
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
    `}function W(){if(I.state!=="loaded")return`<div class="pacom-alert-banner" role="alert" data-role="members-load-error">${We(I.message??"成员列表加载失败")}</div>`;const V=ae.trim().toLowerCase(),R=w.filter(U=>te!=="all"&&U.role!==te?!1:V?`${U.displayName} ${U.email} ${U.roleLabel} ${U.scopeSummary}`.toLowerCase().includes(V):!0);return`
      <div class="pacom-log-toolbar">
        <div class="pacom-log-filters">
          <input class="pacom-input" name="memberSearch" style="width:240px;" data-member-search placeholder="搜索成员姓名或授权范围…" value="${We(ae)}" aria-label="搜索机构成员" />
          <select class="pacom-select" name="memberRoleFilter" data-role-filter aria-label="按角色筛选">
            <option value="all" ${te==="all"?"selected":""}>全部角色（${w.length}）</option>
            ${Gn.map(U=>`<option value="${U}" ${te===U?"selected":""}>${We(In[U])}</option>`).join("")}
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
              ${R.length===0?'<tr><td colspan="4"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>无匹配成员</strong><span>可调整搜索关键词或角色筛选。</span></div></td></tr>':R.map(U=>`
                        <tr>
                          <td>
                            <div style="display:flex; align-items:center; gap:10px;">
                              <span class="pacom-pop-avatar">${We(U.displayName.slice(0,1))}</span>
                              <div>
                                <div style="font-weight:450;">${We(U.displayName)}</div>
                                ${p?`<div class="pacom-row-sub">${We(U.email)}</div>`:""}
                              </div>
                            </div>
                          </td>
                          <td><span class="pacom-badge ${U.role==="org_admin"||U.role==="project_admin"?"pacom-badge--accent":"pacom-badge--neutral"}">${We(U.roleLabel)}</span></td>
                          <td><span class="pacom-row-sub">${We(U.scopeSummary)}</span></td>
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
    `}function K(){return`
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">四级标准角色说明</h2>
          <span class="pacom-row-sub">IEC 62443-3-3 SR 2.1 RE 2 ｜ 最小权限与职责分离</span>
        </div>
        <div class="pacom-settings-card">
          ${Gn.map(V=>{const R=w.filter(U=>U.role===V).length;return`
              <div class="pacom-setting-row">
                <div class="pacom-setting-meta">
                  <span class="pacom-setting-title">${We(In[V])}</span>
                  <span class="pacom-setting-desc">${We(So[V])}</span>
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
                ${Bs.map(V=>`
                  <tr>
                    <td><strong style="font-weight:450;">${We(V.module)}</strong></td>
                    <td><span class="pacom-badge pacom-badge--${V.org_admin.tone}">${We(V.org_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${V.project_admin.tone}">${We(V.project_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${V.operator.tone}">${We(V.operator.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${V.space_user.tone}">${We(V.space_user.text)}</span></td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `}function ve(){return b.state!=="loaded"?`<div class="pacom-alert-banner" role="alert" data-role="overrides-load-error">${We(b.message??"限时提权记录加载失败")}</div>`:`
      <div class="pacom-kpi-strip pacom-kpi-strip--3" role="region" aria-label="限时提权统计">
        <div class="pacom-kpi-cell">
          <span class="pacom-kpi-label">当前生效提权</span>
          <div class="pacom-kpi-value">${S.filter(R=>R.status==="active").length}<span class="pacom-kpi-unit">条</span></div>
          <span class="pacom-kpi-delta">到期自动收回，无需人工盯守</span>
        </div>
        <div class="pacom-kpi-cell">
          <span class="pacom-kpi-label">可选有效期窗口</span>
          <div class="pacom-kpi-value">2 / 8 / 24<span class="pacom-kpi-unit">小时</span></div>
          <span class="pacom-kpi-delta">严格遵循 IEC 62443-3-3 SR 2.1 RE 3</span>
        </div>
        <div class="pacom-kpi-cell">
          <span class="pacom-kpi-label">累计审批记录</span>
          <div class="pacom-kpi-value">${S.length}<span class="pacom-kpi-unit">条</span></div>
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
                ${S.length===0?`<tr><td colspan="${r?6:5}"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>暂无限时提权记录</strong><span>${r?"点击右上角「+ 授予限时提权」为运营人员按需开启限时修改权。":"当前无需临时提权，「运行设置」与「系统部署」保持默认只读。"}</span></div></td></tr>`:S.map(R=>`
                          <tr>
                            <td><strong style="font-weight:450;">${We(R.targetUserName)}</strong></td>
                            <td><span class="pacom-badge pacom-badge--accent">${We(kn(R.module))}</span></td>
                            <td>
                              <div>${R.durationHours} 小时</div>
                              <div class="pacom-row-sub">至 ${We(Kn(R.expiresAt))}</div>
                            </td>
                            <td>
                              <div>${We(R.approvedBy)}</div>
                              <div class="pacom-row-sub">${We(R.reason)}</div>
                            </td>
                            <td>
                              <span class="pacom-badge ${R.status==="active"?"pacom-badge--online":R.status==="revoked"?"pacom-badge--warning":"pacom-badge--neutral"}">
                                ${R.status==="active"?"生效中":R.status==="revoked"?"已收回":"已到期"}
                              </span>
                            </td>
                            ${r?`<td style="text-align:right;">
                                    ${R.status==="active"?`<button type="button" class="pacom-btn pacom-btn--danger pacom-btn--sm" data-revoke-override="${We(R.id)}">提前收回</button>`:`<span class="pacom-row-sub">${R.revokedBy?`${We(R.revokedBy)} 收回`:"已结束"}</span>`}
                                  </td>`:""}
                          </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `}function Ce(){if(c.state!=="loaded")return`<div class="pacom-alert-banner" role="alert" data-role="audit-load-error">${We(c.message??"审计日志加载失败")}</div>`;const V=y.filter(R=>{if(C==="success"&&R.result!=="success"||C==="denied"&&R.result==="success")return!1;if(ee!=="all"){const U=`${R.action} ${R.target}`.toLowerCase();if(ee==="control"&&!U.includes("control")&&!U.includes("scene")||ee==="alarm"&&!U.includes("alarm")&&!U.includes("work")||ee==="deploy"&&!U.includes("deploy")&&!U.includes("plan")&&!U.includes("hardware")&&!U.includes("project")&&!U.includes("building")&&!U.includes("floor")&&!U.includes("zone")||ee==="settings"&&!U.includes("settings")||ee==="override"&&!U.includes("override"))return!1}return!0});return`
      <div class="pacom-log-toolbar">
        <div class="pacom-log-filters">
          <select class="pacom-select" name="auditActionCat" data-audit-cat aria-label="按行为类别筛选">
            <option value="all" ${ee==="all"?"selected":""}>全部操作类别</option>
            <option value="override" ${ee==="override"?"selected":""}>限时提权审批</option>
            <option value="control" ${ee==="control"?"selected":""}>设备控制与场景</option>
            <option value="alarm" ${ee==="alarm"?"selected":""}>告警与工单处置</option>
            <option value="deploy" ${ee==="deploy"?"selected":""}>系统部署与空间</option>
            <option value="settings" ${ee==="settings"?"selected":""}>运行设置变更</option>
          </select>
          <div class="pacom-tabs" role="tablist" aria-label="按执行结果筛选">
            <button type="button" class="pacom-tab" role="tab" aria-selected="${C==="all"}" data-audit-filter="all">全部（${y.length}）</button>
            <button type="button" class="pacom-tab" role="tab" aria-selected="${C==="success"}" data-audit-filter="success">成功</button>
            <button type="button" class="pacom-tab" role="tab" aria-selected="${C==="denied"}" data-audit-filter="denied">已拦截</button>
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
              ${V.length===0?'<tr><td colspan="5"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>无匹配审计记录</strong><span>可放宽筛选条件查看全部日志。</span></div></td></tr>':V.map(R=>`
                        <tr>
                          <td>
                            <div style="font-weight:450;">${We(R.action)}</div>
                            ${R.detail?`<div class="pacom-row-sub">${We(R.detail)}</div>`:""}
                          </td>
                          <td><code style="font-size:12px;">${We(R.target)}</code></td>
                          <td>
                            <div>${We(R.actor)}</div>
                            <div class="pacom-row-sub">${We(In[R.role]??R.role)}</div>
                          </td>
                          <td><span class="pacom-row-sub">${We(Kn(R.at))}</span></td>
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
    `}function Te(){const V=[];if(Se&&p){const R=n.role==="org_admin"?Gn:["project_admin","operator","space_user"];V.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="邀请成员">
          <form class="dep-modal-card" data-role="invite-form" style="width:min(460px, 92vw);">
            <div class="dep-modal-head">
              <strong style="font-size:15px; font-weight:500;">邀请新成员</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${ie("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${N?`<div class="pacom-alert-banner" role="alert" data-role="account-modal-error">${We(N)}</div>`:""}
              <label class="dep-field">
                <span class="dep-field-label">成员电子邮箱（唯一登录账号）</span>
                <input class="pacom-input" name="email" type="email" placeholder="name@company.com" required />
              </label>
              <label class="dep-field">
                <span class="dep-field-label">分配角色</span>
                <select class="pacom-select" name="role">
                  ${R.map(U=>`<option value="${U}" ${U==="space_user"?"selected":""}>${We(In[U])}</option>`).join("")}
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
        </div>`)}if(be&&r){const R=w.filter(U=>U.role==="operator");V.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="授予限时提权">
          <form class="dep-modal-card" data-role="grant-override-form" style="width:min(480px, 92vw);">
            <div class="dep-modal-head">
              <strong style="font-size:15px; font-weight:500;">授予运营人员限时提权（SR 2.1 RE 3）</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${ie("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${N?`<div class="pacom-alert-banner" role="alert" data-role="account-modal-error">${We(N)}</div>`:""}
              <label class="dep-field">
                <span class="dep-field-label">目标运营人员</span>
                <select class="pacom-select" name="targetUserId" required>
                  ${R.length===0?'<option value="">暂无运营人员</option>':R.map(U=>`<option value="${We(U.userId)}">${We(U.displayName)}（${We(U.email)}）</option>`).join("")}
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
              <span class="pacom-row-sub">审批人：${We(n.displayName)}</span>
              <div style="display:flex; gap:8px;">
                <button type="button" class="pacom-btn pacom-btn--sm" data-close-modals="1">取消</button>
                <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${R.length===0?"disabled":""}>确认授权</button>
              </div>
            </div>
          </form>
        </div>`)}return V.join("")}function Y(){const V=Re[u],R=E();e.innerHTML=`
      <div class="pacom-shell">
        <header class="pacom-header">
          <div class="pacom-header-top">
            <div class="pacom-title-group">
              <h1 class="pacom-title">机构与账户</h1>
            </div>
            <div class="pacom-header-meta">
              <span class="pacom-badge pacom-badge--neutral">${We(n.roleLabel)}</span>
            </div>
          </div>
        </header>

        <div class="pacom-unified-sheet">
          ${re()}
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head ${R?"pacom-unified-head--split":""}">
                <div class="pacom-unified-head-copy">
                  <h2 class="pacom-unified-title">${V.label}</h2>
                  <p class="pacom-unified-subtitle">${V.subtitle}</p>
                </div>
                ${R?`<div class="pacom-unified-head-actions">${R}</div>`:""}
              </div>
              ${xe?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${We(xe)}</span></div>`:""}
              ${Be?`<div class="pacom-alert-banner">${We(Be)}</div>`:""}
              ${u==="profile"?k():u==="members"?W():u==="roles"?K():u==="overrides"?ve():Ce()}
            </div>
          </div>
        </div>
      </div>
      ${Te()}
    `,ne()}function ne(){e.querySelectorAll("[data-anav]").forEach(R=>{R.addEventListener("click",()=>{u=R.dataset.anav??"profile",xe="",Be="",Y()})}),e.querySelector('[data-role="profile-form"]')?.addEventListener("submit",R=>{R.preventDefault();const U=new FormData(R.currentTarget);ge=String(U.get("displayName")??"").trim()||n.displayName,ue=String(U.get("jobTitle")??"").trim()||ue,we=String(U.get("phone")??"").trim()||we,xe=`已保存个人资料：${ge}（${ue}）｜ ${we}`,Y()}),e.querySelector('[data-role="logout-btn"]')?.addEventListener("click",()=>{l()}),e.querySelector("[data-open-invite]")?.addEventListener("click",()=>{Se=!0,be=!1,N="",Y()}),e.querySelector("[data-open-grant]")?.addEventListener("click",()=>{be=!0,Se=!1,N="",Y()}),e.querySelectorAll("[data-close-modals]").forEach(R=>{R.addEventListener("click",()=>{Se=!1,be=!1,N="",Y()})}),e.querySelectorAll("[data-modal-scrim]").forEach(R=>{R.addEventListener("click",U=>{U.target===R&&(Se=!1,be=!1,N="",Y())})}),e.querySelector("[data-member-search]")?.addEventListener("input",R=>{const U=R.currentTarget,me=U.selectionStart??U.value.length;ae=U.value,Y();const qe=e.querySelector("[data-member-search]");qe&&(qe.focus(),qe.setSelectionRange(me,me))}),e.querySelector("[data-role-filter]")?.addEventListener("change",R=>{te=R.currentTarget.value,Y()}),e.querySelector('[data-role="invite-form"]')?.addEventListener("submit",async R=>{R.preventDefault(),N="",Be="";const U=R.currentTarget;if(U.inert)return;const me=new FormData(U);U.inert=!0;try{const qe=await t.inviteOrgMember(String(me.get("email")??""),String(me.get("role")));Se=!1,N="",xe=`已向 ${qe.email} 发送「${qe.roleLabel}」邀请。`,await Fe()}catch(qe){if(N=qe instanceof Error?qe.message:String(qe),U.isConnected){const lt=U.querySelector('[data-role="account-modal-error"]'),ye=lt??document.createElement("div");ye.className="pacom-alert-banner",ye.setAttribute("role","alert"),ye.setAttribute("data-role","account-modal-error"),ye.textContent=N,lt||U.querySelector(".dep-modal-body")?.prepend(ye)}}finally{U.inert=!1,N&&U.isConnected&&U.querySelector('[type="submit"]')?.focus()}}),e.querySelector('[data-role="grant-override-form"]')?.addEventListener("submit",async R=>{R.preventDefault(),N="",Be="";const U=R.currentTarget;if(U.inert)return;const me=new FormData(U);U.inert=!0;try{const qe=await t.grantOverride({targetUserId:String(me.get("targetUserId")??""),module:String(me.get("module")??"deployment"),durationHours:Number(me.get("durationHours")??8),reason:String(me.get("reason")??"")});be=!1,N="",xe=`已为「${qe.targetUserName}」开启「${kn(qe.module)}」${qe.durationHours} 小时限时修改权，到期自动收回。`,await Fe()}catch(qe){if(N=qe instanceof Error?qe.message:String(qe),U.isConnected){const lt=U.querySelector('[data-role="account-modal-error"]'),ye=lt??document.createElement("div");ye.className="pacom-alert-banner",ye.setAttribute("role","alert"),ye.setAttribute("data-role","account-modal-error"),ye.textContent=N,lt||U.querySelector(".dep-modal-body")?.prepend(ye)}}finally{U.inert=!1,N&&U.isConnected&&U.querySelector('[type="submit"]')?.focus()}}),e.querySelectorAll("[data-revoke-override]").forEach(R=>{R.addEventListener("click",async()=>{const U=R.dataset.revokeOverride;if(U){Be="";try{const me=await t.revokeOverride(U);xe=`已提前收回「${me.targetUserName}」的「${kn(me.module)}」限时修改权。`,await Fe()}catch(me){Be=me instanceof Error?me.message:String(me),Y()}}})}),e.querySelectorAll("[data-audit-filter]").forEach(R=>{R.addEventListener("click",()=>{C=R.dataset.auditFilter??"all",Y()})}),e.querySelector("[data-audit-cat]")?.addEventListener("change",R=>{ee=R.currentTarget.value??"all",Y()})}Y()}function a(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}const wa={open:"待分派",assigned:"已指派",in_progress:"处理中",resolved:"已解决",closed:"已关闭"},Rs={critical:{label:"严重",cls:"pacom-badge--critical"},major:{label:"重要",cls:"pacom-badge--warning"},minor:{label:"一般",cls:"pacom-badge--accent"},info:{label:"提示",cls:"pacom-badge--neutral"}},Ps={"zone-e7f-lab-east":"东侧实验区","zone-e7f-office-west":"西侧办公区","zone-e7f-meeting-702":"702 会议室","zone-e7f-corridor":"核心走廊与弱电井"};function Ts(e){const t=`${e.title} ${e.message}`.toLowerCase();return t.includes("离线")||t.includes("modbus")||t.includes("心跳")?"建议先运行下方「单机自检（FTT）」或在「系统部署 → 网关与数据健康」核查 RS485/Modbus 链路状态，排除通信中断后再派单现场排查。":t.includes("co₂")||t.includes("co2")||t.includes("新风")?"建议在「首页」提高该区域新风/空调风速，或前往「场景」检查 CO₂ 联动阈值。":"建议先点击右侧「定位到首页」或「查看时序对比」核查实时工况，确认后可标记已处置或一键转工单。"}function _s(e){return e.severity==="critical"?{duration:"9.2h",trend:"↑ 24%",worsening:!0}:e.severity==="major"?{duration:"6.5h",trend:"↑ 18%",worsening:!0}:{duration:"2.1h",trend:"↓ 8%",worsening:!1}}function Yn(e){const t=`${e.title} ${e.message}`.toLowerCase();return t.includes("离线")||t.includes("vav")||e.severity==="critical"?{costYuan:840,costLabel:"¥ 840/月",comfortLabel:"舒适度 -4%"}:t.includes("co₂")||t.includes("co2")||e.severity==="major"?{costYuan:580,costLabel:"¥ 580/月",comfortLabel:"空气质量关注"}:{costYuan:210,costLabel:"¥ 210/月",comfortLabel:"能效轻度偏离"}}async function Os(e,t,n){const o=new URLSearchParams(window.location.hash.split("?")[1]??""),l=o.get("alarm"),p=o.get("wo"),r=n.scope.canManageAlarms;let m=ta(await t.getSpatialTree(),n.scope);function $(V){return V.level==="floor"?m.floors.some(R=>R.id===V.floorId)?V:{level:"all-projects"}:V.level==="building"?m.buildings.some(R=>R.id===V.buildingId)?V:{level:"all-projects"}:V.level==="project"?m.projects.some(R=>R.id===V.projectId)?V:{level:"all-projects"}:{level:"all-projects"}}let g=$(Ea()),u=!1,h="",w=[],S=[],y=[],I=p?"workorders":"alarms",b="all",c="all",B="all",ae="impact",te=!1,C="",ee=l,Se=p,be=null,N=null,ge="resolved";const ue=new Set,we=new Map,xe=new Map,Be=new Map,Re=new Map;let Me=0,Fe="loaded",re="loaded",E=[],k="",W="";function K(V){if(V.level==="floor")return m.floors.some(R=>R.id===V.floorId)?[V.floorId]:[];if(V.level==="building")return m.buildings.some(R=>R.id===V.buildingId)?m.floors.filter(R=>R.buildingId===V.buildingId).map(R=>R.id):[];if(V.level==="project"){if(!m.projects.some(U=>U.id===V.projectId))return[];const R=new Set(m.buildings.filter(U=>U.projectId===V.projectId).map(U=>U.id));return m.floors.filter(U=>R.has(U.buildingId)).map(U=>U.id)}return m.floors.map(R=>R.id)}function ve(V){const R=Re.get(V.id);if(R)return R;const U=V.id.match(/(\d+)$/),me=`WO-2026-${U?U[1]:V.id.replace(/[^a-zA-Z0-9]/g,"").slice(-3).toUpperCase()}`,qe={estCost:"¥ 450",actualCost:V.status==="closed"?"¥ 380":"--",cmmsNo:me,assigneeGroup:"暖通运维组",tasks:[{id:`${V.id}-t1`,label:"核查设备供电与现场指示灯状态",done:V.status!=="open"},{id:`${V.id}-t2`,label:"实测送风/回风温度并确认执行器动作",done:V.status==="resolved"||V.status==="closed",reading:"23.6",unit:"°C"}],history:[{at:V.createdAt?V.createdAt.slice(5,16).replace("T"," "):"刚刚",text:`创建工单并同步至 CMMS（${me}）`}]};return Re.set(V.id,qe),qe}async function Ce(){const V=++Me,R=K(g);if(Fe="loaded",re="loaded",E=[],R.length===0){w=[],S=[],y=[],ue.clear(),ne();return}const U=[],me=[],qe=[],lt=[];let ye=0,Je=0,je=0,le=0,fe=0,x=0;for(let X=0;X<R.length;X+=4){const pe=await Promise.all(R.slice(X,X+4).map(async Q=>{const[Ee,Ke,_e]=await Promise.allSettled([t.listAlarms(Q),t.listWorkOrders(Q),t.getFloorDevices(Q)]);return{fid:Q,aRes:Ee,wRes:Ke,dRes:_e}}));if(V!==Me)return;for(const{fid:Q,aRes:Ee,wRes:Ke,dRes:_e}of pe){const O=m.floors.find(Z=>Z.id===Q),f=[(O?m.buildings.find(Z=>Z.id===O.buildingId):void 0)?.name,O?.name].filter(Boolean).join(" ")||Q,D=lo(Q,n.scope,_e.status==="fulfilled"?_e.value:[],Ee.status==="fulfilled"?Ee.value:[],Ke.status==="fulfilled"?Ke.value:[]);if(n.scope.allowedZoneIds?.length&&_e.status==="rejected"){const Z=ia(_e.reason);Z.status==="forbidden"?(Je++,fe++):(je++,x++),lt.push(`${f} 无法核实功能区的设备范围：${Z.detail}`);continue}if(Ee.status==="fulfilled")ye+=1,U.push(...D.alarms);else{const Z=ia(Ee.reason);Z.status==="forbidden"?Je+=1:je+=1,lt.push(`${f} 告警：${Z.status==="forbidden"?"无权查看（403）":Z.detail}`)}if(Ke.status==="fulfilled")le+=1,me.push(...D.orders);else{const Z=ia(Ke.reason);Z.status==="forbidden"?fe+=1:x+=1,lt.push(`${f} 工单：${Z.status==="forbidden"?"无权查看（403）":Z.detail}`)}if(_e.status==="fulfilled")qe.push(...Ia(_e.value,Q,n.scope));else{const Z=ia(_e.reason);lt.push(`${f} 设备资料：${Z.status==="forbidden"?"无权查看（403）":Z.detail}`)}}}if(V!==Me)return;w=U,S=me,y=qe,E=lt,Fe=Je+je===0?"loaded":ye>0?"partial":je===0?"forbidden":"error",re=fe+x===0?"loaded":le>0?"partial":x===0?"forbidden":"error";const A=new Set(w.filter(X=>X.status==="active"&&!we.has(X.id)).map(X=>X.id));for(const X of Array.from(ue))A.has(X)||ue.delete(X);S.forEach(X=>ve(X)),ne()}function Te(V){if(!V)return{name:"楼层通用",zone:"当前范围",dev:null};const R=y.find(qe=>qe.id===V)??null;if(!R)return{name:V,zone:"当前范围",dev:null};const U=R.logicalZoneId?m.zones.find(qe=>qe.id===R.logicalZoneId)?.name??Ps[R.logicalZoneId]:void 0,me=m.floors.find(qe=>qe.id===R.floorId)?.name??"当前楼层";return{name:R.name,zone:U??me,dev:R}}async function Y(V){const R=Te(V.deviceId).dev;if(!R){Be.set(V.id,{verdict:"fail",summary:`无法执行单机自检：未获取到设备（${V.deviceId}）资料或资料加载失败，未向现场下发任何指令。`,steps:["1. 前置检查（Pre-check）：设备资料缺失，已中止诊断","2. 下发序列（Sequence）：未发起诊断请求"]}),ee=V.id,ne();return}if(R.connectivity==="offline"){Be.set(V.id,{verdict:"fail",summary:`前置检查未通过（FAIL）：「${R.name}」当前通信离线，未向现场 BMS 下发任何覆盖指令。`,steps:["1. 前置检查（Pre-check）：设备离线，已安全中止","2. 下发序列（Sequence）：已跳过（保护现场工况）","3. 诊断建议：优先核查上游网关链路与现场供电状态"]}),ee=V.id,ne();return}if(!t.runDeploymentDiagnostic||!n.scope.canEditDeployment){Be.set(V.id,{verdict:"warning",summary:"当前环境或账号权限未开放实时单机诊断接口，未下发试探指令。",steps:["1. 前置检查（Pre-check）：设备在线（资料已核对）","2. 下发序列（Sequence）：未调用真实诊断接口，不生成通过结论"]}),ee=V.id,ne();return}try{const U=await t.runDeploymentDiagnostic({requestId:`ftt-alm-${V.id}-${Date.now().toString(36)}`,kind:"device_test",projectId:R.projectId,floorId:R.floorId,objectId:R.id,deviceIds:[R.id]}),me=U.results.find(lt=>lt.targetId===R.id),qe=me?.status==="confirmed";Be.set(V.id,{verdict:qe?"pass":"fail",summary:qe?`自检通过（PASS）：「${R.name}」已收到网关诊断确认回执（${U.requestId}）。`:`自检未通过（FAIL）：「${R.name}」诊断状态 ${me?.status??"failed"}（${me?.message??"未收到确认回执"}）。`,steps:[`1. 诊断请求编号：${U.requestId}（模式：${U.mode}）`,`2. 设备回执状态：${me?.status??"failed"}${me?.message?` ｜ ${me.message}`:""}`]})}catch(U){Be.set(V.id,{verdict:"fail",summary:`单机自检请求失败：${U instanceof Error?U.message:String(U)}`,steps:["1. 诊断接口返回异常，未确认通过。"]})}ee=V.id,ne()}function ne(){const V=w.filter(x=>x.status==="active"&&!we.has(x.id)),R=S.filter(x=>!ve(x).cancelled&&(x.status==="open"||x.status==="assigned"||x.status==="in_progress")),U=w.filter(x=>x.status!=="active").length+xe.size,me=0,qe=we.size,lt=C.trim().toLowerCase(),ye=w.filter(x=>{const A=we.has(x.id);if(b==="snoozed"){if(!A)return!1}else if(b==="active"){if(x.status!=="active"||A)return!1}else if(b==="acknowledged"){if(x.status!=="acknowledged")return!1}else if(A)return!1;if(B!=="all"&&x.severity!==B)return!1;if(!lt)return!0;const X=Te(x.deviceId);return`${x.title} ${x.message} ${X.name} ${X.zone} ${x.deviceId}`.toLowerCase().includes(lt)}),Je=new Map;for(const x of ye){const A=Te(x.deviceId),X=A.dev?.hardwareBinding?.gatewayId,pe=X?y.find(_e=>_e.id===X&&_e.floorId===x.floorId):void 0,Q=te?X?`gw:${x.projectId}:${x.floorId}:${X}`:`dev:${x.projectId}:${x.floorId}:${x.deviceId}`:x.id,Ee=X?`根因网关：${pe?.name??X}`:`根因设备：${A.name}`,Ke=Je.get(Q)??{rootLabel:Ee,items:[]};Ke.items.push(x),Je.set(Q,Ke)}const je=Array.from(Je.values());ae==="impact"&&je.sort((x,A)=>Yn(A.items[0]).costYuan-Yn(x.items[0]).costYuan);const le=S.filter(x=>{const A=ve(x);if(c==="cancelled"){if(!A.cancelled)return!1}else if(A.cancelled||c==="open"&&(x.status==="resolved"||x.status==="closed")||c==="resolved"&&x.status!=="resolved"||c==="closed"&&x.status!=="closed")return!1;if(!lt)return!0;const X=Te(x.deviceId);return`${x.title} ${x.description} ${x.id} ${A.cmmsNo} ${X.name}`.toLowerCase().includes(lt)});e.innerHTML=`
      <div class="pacom-shell">
        <header class="pacom-header">
          <div class="pacom-header-top">
            <div class="pacom-title-group">
              <h1 class="pacom-title">告警工单</h1>
              ${ra({tree:m,session:n,scope:g,alarmFloorIds:V.map(x=>x.floorId),isOpen:u,searchKeyword:h})}
            </div>

            <div class="pacom-header-meta">
              ${I==="alarms"?`
                  <label style="display:inline-flex; align-items:center; gap:8px; font-size:13px; color:var(--pacom-text-body); cursor:pointer;">
                    <span>根因归并</span>
                    <button type="button" class="pacom-switch" role="switch" aria-checked="${te}" data-toggle-group="1" aria-label="按拓扑根因归并">
                      <span class="pacom-switch-thumb"></span>
                    </button>
                  </label>`:""}
              <span class="pacom-badge ${n.scope.canManageAlarms?"pacom-badge--online":"pacom-badge--warning"}">
                ${n.scope.canManageAlarms?"可处置与转单":"只读权限"}
              </span>
              <button class="pacom-icon-btn" data-refresh-alarms="1" title="刷新告警与工单" aria-label="刷新告警与工单">${ie("refresh-cw",14)}</button>
            </div>
          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="告警工单视图">
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${I==="alarms"}" data-main-tab="alarms">实时告警${Fe==="loaded"?`（${w.length-qe}）`:Fe==="partial"?`（${w.length-qe}·不完整）`:"（读取异常）"}</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${I==="workorders"}" data-main-tab="workorders">运维工单${re==="loaded"?`（${S.length}）`:re==="partial"?`（${S.length}·不完整）`:"（读取异常）"}</button>
          </nav>
        </header>

        <div class="pacom-content-page" style="padding:6px 4px 24px;">
          <div class="pacom-kpi-strip" role="region" aria-label="告警闭环状态筛选">
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="active"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${I==="alarms"&&b==="active"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">待处理告警</span>
              <div class="pacom-kpi-value">${Fe==="forbidden"?"无权查看":Fe==="error"?"加载失败":`${V.length}<span class="pacom-kpi-unit">条${Fe==="partial"?"（统计不完整）":""}</span>`}</div>
              <span class="pacom-kpi-delta">点击筛选待处理告警</span>
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="workorders"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${I==="workorders"&&c==="open"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">处理中工单</span>
              <div class="pacom-kpi-value">${re==="forbidden"?"无权查看":re==="error"?"加载失败":`${R.length}<span class="pacom-kpi-unit">单${re==="partial"?"（统计不完整）":""}</span>`}</div>
              <span class="pacom-kpi-delta">已同步 CMMS 跟踪闭环</span>
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="acknowledged"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${I==="alarms"&&b==="acknowledged"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">已闭环生效</span>
              <div class="pacom-kpi-value">${Fe==="loaded"||Fe==="partial"?`${U}<span class="pacom-kpi-unit">项</span>`:"--"}</div>
              <span class="pacom-kpi-delta">关单后持续 24h 无复发</span>
            </button>
            <div class="pacom-kpi-cell">
              <span class="pacom-kpi-label">关单复发待查</span>
              <div class="pacom-kpi-value" style="color:var(--pacom-status-online);">${Fe==="loaded"?`${me}<span class="pacom-kpi-unit">项</span>`:"--"}</div>
              <span class="pacom-kpi-delta">24h 复发自动回标待查</span>
            </div>
          </div>

          ${k?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${a(k)}</span></div>`:""}
          ${E.length>0?`<div class="pacom-alert-banner" data-role="alarm-load-banner">${Fe==="partial"||re==="partial"?"部分楼层数据读取失败，统计不完整：":"数据读取受限或失败："}${a(E.slice(0,3).join("；"))}${E.length>3?` 等 ${E.length} 项`:""}</div>`:""}
          ${W?`<div class="pacom-alert-banner">${a(W)}</div>`:""}

          ${I==="alarms"?`
              <section class="pacom-table-card">
                <div class="pacom-table-toolbar">
                  <div class="pacom-table-toolbar-group" style="flex:1; min-width:240px;">
                    <input class="pacom-input" name="alarmSearch" style="max-width:240px;" data-alarm-search placeholder="搜索告警、设备或功能区…" value="${a(C)}" aria-label="搜索告警" />
                    <select class="pacom-select" name="severityFilter" data-severity-filter aria-label="按告警级别筛选">
                      <option value="all" ${B==="all"?"selected":""}>全部级别</option>
                      <option value="critical" ${B==="critical"?"selected":""}>严重</option>
                      <option value="major" ${B==="major"?"selected":""}>重要</option>
                      <option value="minor" ${B==="minor"?"selected":""}>一般</option>
                    </select>
                    <select class="pacom-select" name="alarmSort" data-alarm-sort aria-label="告警排序方式">
                      <option value="impact" ${ae==="impact"?"selected":""}>按影响优先</option>
                      <option value="time" ${ae==="time"?"selected":""}>按触发时间</option>
                    </select>
                    <div class="pacom-tabs" role="group" aria-label="按状态筛选">
                      <button class="pacom-tab" aria-selected="${b==="all"}" data-status-pill="all">全部</button>
                      <button class="pacom-tab" aria-selected="${b==="active"}" data-status-pill="active">待处理</button>
                      <button class="pacom-tab" aria-selected="${b==="acknowledged"}" data-status-pill="acknowledged">已确认</button>
                      <button class="pacom-tab" aria-selected="${b==="snoozed"}" data-status-pill="snoozed">已忽略（${qe}）</button>
                    </div>
                  </div>
                  <div class="pacom-table-toolbar-group">
                    ${ue.size>0&&n.scope.canManageAlarms?`<button type="button" class="pacom-btn pacom-btn--primary" data-batch-ack="1">批量确认（${ue.size}）</button>`:""}
                    <span class="pacom-row-sub">${Fe==="forbidden"?"无权查看":Fe==="error"?"加载失败":`共 ${je.length} 项${Fe==="partial"?"（部分楼层缺失）":""}`}</span>
                  </div>
                </div>
                ${Fe==="forbidden"?'<div class="pacom-empty-state"><strong>无权查看告警列表（403）</strong><span>当前账号无权读取所选范围的告警记录，请联系管理员确认权限。</span></div>':Fe==="error"?'<div class="pacom-empty-state"><strong>告警列表加载失败</strong><span>接口返回异常，请稍后重试或检查网络与后端服务。</span></div>':K(g).length===0?'<div class="pacom-empty-state"><strong>当前范围暂无楼层与告警数据</strong><span>该项目尚未建立楼宇或楼层，或暂未分配楼层权限。</span></div>':je.length===0?'<div class="pacom-empty-state"><strong>当前条件下无告警</strong><span>楼层运行平稳，可切换筛选条件查看全部记录。</span></div>':`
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
                          ${je.map(x=>{const A=x.items[0],X=Rs[A.severity]??{label:A.severity,cls:"pacom-badge--neutral"},pe=Te(A.deviceId),Q=_s(A),Ee=Yn(A),Ke=ee===A.id,_e=we.get(A.id),O=!!_e,P=ue.has(A.id),f=Be.get(A.id);return`
                                <tr>
                                  <td>
                                    <input type="checkbox" name="alarmCheck-${a(A.id)}" data-check-alarm="${a(A.id)}" ${P?"checked":""} ${!r||A.status!=="active"||O?"disabled":""} aria-label="选择 ${a(A.title)}" />
                                  </td>
                                  <td><span class="pacom-badge ${X.cls}">${a(X.label)}</span></td>
                                  <td>
                                    <div style="font-weight:500; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                      <span>${a(A.title)}</span>
                                      ${te?`<span class="pacom-badge pacom-badge--accent">${a(x.rootLabel)}${x.items.length>1?` ｜ 影响 ${x.items.length} 项`:""}</span>`:""}
                                      ${f?`<span class="pacom-badge ${f.verdict==="pass"?"pacom-badge--online":"pacom-badge--critical"}">自检 ${a(f.verdict.toUpperCase())}</span>`:""}
                                    </div>
                                    <div class="pacom-row-sub">${a(A.message)}</div>
                                  </td>
                                  <td>
                                    <div style="font-weight:500;">${a(pe.name)}</div>
                                    <div class="pacom-row-sub">${a(pe.zone)}</div>
                                  </td>
                                  <td>
                                    <div style="font-weight:500; color:var(--pacom-status-warning);">${a(Ee.costLabel)}</div>
                                    <div class="pacom-row-sub">${a(Ee.comfortLabel)}</div>
                                  </td>
                                  <td>
                                    <div style="font-weight:500;">${a(Q.duration)}</div>
                                    <div class="pacom-row-sub" style="color:${Q.worsening?"var(--pacom-status-warning)":"var(--pacom-status-online)"};">${a(Q.trend)}</div>
                                  </td>
                                  <td>
                                    <span class="pacom-badge ${O?"pacom-badge--neutral":A.status==="active"?"pacom-badge--warning":"pacom-badge--online"}">
                                      ${O?`忽略 ${a(_e?.duration)}`:A.status==="active"?"待处理":"已确认"}
                                    </span>
                                  </td>
                                  <td>
                                    <div style="display:flex; justify-content:flex-end; gap:6px; align-items:center;">
                                      ${O?`<button class="pacom-btn" data-unsnooze="${a(A.id)}" ${r?"":"disabled"}>恢复监控</button>`:`
                                            ${A.status==="active"?`<button class="pacom-btn" data-mark-actioned="${a(A.id)}" ${r?"":"disabled"}>标记已处置</button>`:""}
                                            ${A.workOrderId?'<span class="pacom-badge pacom-badge--accent">已转单</span>':`<button class="pacom-btn pacom-btn--primary" data-to-wo="${a(A.id)}" ${r?"":"disabled"}>转工单</button>`}
                                          `}
                                      <button class="pacom-btn pacom-btn--ghost" data-expand-alarm="${a(A.id)}">${Ke?"收起":"诊断"}</button>
                                    </div>
                                  </td>
                                </tr>
                                ${Ke?`
                                    <tr class="pacom-table-detail-row">
                                      <td colspan="8">
                                        <div class="pacom-wo-workbench" style="gap:14px;">
                                          <div style="display:flex; flex-direction:column; gap:10px;">
                                            <div style="font-size:13px; color:var(--pacom-text-body);">
                                              <strong style="font-weight:500; color:var(--pacom-text-primary);">诊断建议：</strong>${a(Ts(A))}
                                            </div>
                                            ${_e?`<div class="pacom-info-banner">忽略周期：${a(_e.duration)} ｜ 原因备注：${a(_e.reason)}</div>`:""}
                                            ${f?`
                                                <div class="pacom-banner ${f.verdict==="pass"?"pacom-banner--ok":"pacom-banner--critical"}" style="flex-direction:column; align-items:flex-start; gap:6px;">
                                                  <span class="pacom-banner-title">${a(f.summary)}</span>
                                                  <div style="display:flex; flex-direction:column; gap:2px; font-size:12px; color:var(--pacom-text-body);">
                                                    ${f.steps.map(D=>`<span>${a(D)}</span>`).join("")}
                                                  </div>
                                                </div>`:""}
                                            <div class="pacom-row-sub">告警编号 <code>${a(A.id)}</code> ｜ 设备编号 <code>${a(A.deviceId)}</code> ｜ 关联工单 ${a(A.workOrderId??"无")}</div>
                                          </div>
                                          <div style="display:flex; flex-direction:column; gap:8px; padding:12px 14px; border-radius:12px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-xs);">
                                            <strong style="font-size:12px; font-weight:500; color:var(--pacom-text-secondary);">快速验真与处置</strong>
                                            <div style="display:flex; gap:6px; flex-wrap:wrap;">
                                              <button class="pacom-btn pacom-btn--primary" data-run-ftt="${a(A.id)}">单机自检（FTT）</button>
                                              ${!O&&A.status==="active"?`<button class="pacom-btn" data-open-snooze="${a(A.id)}" ${r?"":"disabled"}>限时忽略</button>`:""}
                                              <button class="pacom-btn" data-go-ts="${a(A.deviceId)}">时序对比 →</button>
                                              <button class="pacom-btn" data-locate-home="${a(A.deviceId)}">定位设备 →</button>
                                            </div>
                                            ${be===A.id?`
                                                <form data-snooze-form="${a(A.id)}" style="display:flex; flex-direction:column; gap:6px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle);">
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
              ${(()=>{const x=Se?S.find(A=>A.id===Se)??null:null;if(x){const A=Te(x.deviceId),X=ve(x),pe=!!(!r||X.cancelled||x.status==="closed");return`
                  <section class="pacom-section" data-role="wo-workbench">
                    <div class="pacom-section-head">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <button type="button" class="pacom-btn" data-expand-wo="${a(x.id)}">← 返回运维工单列表</button>
                        <h2 class="pacom-section-title">${a(x.title)}</h2>
                        <span class="pacom-badge pacom-badge--accent">${a(X.cmmsNo)}</span>
                        ${X.cancelled?'<span class="pacom-badge pacom-badge--neutral">已取消</span>':""}
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <select class="pacom-select" name="woStatus-${a(x.id)}" data-wo-status="${a(x.id)}" aria-label="更新工单状态" ${pe?"disabled":""}>
                          ${["open","assigned","in_progress","resolved","closed"].map(Q=>`<option value="${Q}" ${x.status===Q?"selected":""}>${wa[Q]}</option>`).join("")}
                          ${t.mode==="demo"?`<option value="cancelled" ${X.cancelled?"selected":""}>已取消</option>`:""}
                        </select>
                      </div>
                    </div>
                    ${N===x.id?`
                        <form data-close-wo-form="${a(x.id)}" class="pacom-card" style="gap:10px;">
                          <strong style="font-size:13px; font-weight:500;">流转至「${wa[ge]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
                          <div style="display:grid; grid-template-columns:1fr 1fr 140px; gap:8px;">
                            <input class="pacom-input" name="cause" placeholder="故障根因（如：Modbus 端子松动）" value="${a(X.cause??"")}" required />
                            <input class="pacom-input" name="solution" placeholder="处置方案（如：紧固端子并重启采集确认回读）" value="${a(X.solution??"")}" required />
                            <input class="pacom-input" name="actualCost" placeholder="实际费用（如 ¥380）" value="${a(X.actualCost==="--"?"":X.actualCost)}" />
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
                            ${X.tasks.map(Q=>`
                                <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; font-size:13px; padding:8px 12px; border-radius:10px; background:var(--pacom-surface-primary);">
                                  <span style="display:inline-flex; align-items:center; gap:8px;">
                                    <input type="checkbox" name="woTask-${a(Q.id)}" data-wo-task="${a(x.id)}" data-task-id="${a(Q.id)}" ${Q.done?"checked":""} ${pe?"disabled":""} />
                                    <span>${a(Q.label)}</span>
                                  </span>
                                  ${Q.unit?`<span class="pacom-row-sub">实测：${a(Q.reading??"--")} ${a(Q.unit)}</span>`:""}
                                </label>`).join("")}
                          </div>
                        </div>
                        <div class="pacom-card" style="gap:8px;">
                          <strong style="font-size:14px; font-weight:500;">全生命周期操作历史</strong>
                          <div style="display:flex; flex-direction:column; gap:6px; font-size:13px; color:var(--pacom-text-body);">
                            ${X.history.map(Q=>`<span>• <span class="pacom-row-sub">${a(Q.at)}</span> — ${a(Q.text)}</span>`).join("")}
                          </div>
                        </div>
                      </div>
                      <div class="pacom-card" style="gap:10px;">
                        <strong style="font-size:14px; font-weight:500;">工单摘要与费用核算</strong>
                        <div class="pacom-kv-grid">
                          <span class="pacom-kv-label">内部编号</span><span><code>${a(x.id)}</code></span>
                          <span class="pacom-kv-label">CMMS 同步</span><span><code>${a(X.cmmsNo)}</code> ｜ 已同步</span>
                          <span class="pacom-kv-label">关联设备</span><span>${a(A.name)}（${a(A.zone)}）</span>
                          <span class="pacom-kv-label">处理工作组</span><span>${a(X.assigneeGroup)}</span>
                          <span class="pacom-kv-label">费用核算</span><span>预估 ${a(X.estCost)} / 实际 ${a(X.actualCost)}</span>
                          <span class="pacom-kv-label">故障根因</span><span>${a(X.cause??"待完单填写")}</span>
                          <span class="pacom-kv-label">处置方案</span><span>${a(X.solution??"待完单填写")}</span>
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
                      <input class="pacom-input" name="woSearch" style="max-width:240px;" data-alarm-search placeholder="搜索工单标题、编号或设备…" value="${a(C)}" aria-label="搜索工单" />
                      <div class="pacom-tabs" role="group" aria-label="工单状态筛选">
                        <button class="pacom-tab" aria-selected="${c==="all"}" data-wo-pill="all">全部</button>
                        <button class="pacom-tab" aria-selected="${c==="open"}" data-wo-pill="open">进行中</button>
                        <button class="pacom-tab" aria-selected="${c==="resolved"}" data-wo-pill="resolved">已解决</button>
                        <button class="pacom-tab" aria-selected="${c==="closed"}" data-wo-pill="closed">已关闭</button>
                        ${t.mode==="demo"?`<button class="pacom-tab" aria-selected="${c==="cancelled"}" data-wo-pill="cancelled">已取消</button>`:""}
                      </div>
                    </div>
                    <span class="pacom-row-sub">共 ${le.length} 条工单</span>
                  </div>
                  ${le.length===0?'<div class="pacom-empty-state"><strong>暂无符合条件的运维工单</strong><span>可在「实时告警」中一键将告警转为运维工单。</span></div>':`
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
                            ${le.map(A=>{const X=Te(A.deviceId),pe=ve(A),Q=!!(!r||pe.cancelled||A.status==="closed");return`
                                  <tr>
                                    <td>
                                      <div style="font-weight:500; display:flex; align-items:center; gap:6px;">
                                        <span>${a(A.title)}</span>
                                        ${pe.cancelled?'<span class="pacom-badge pacom-badge--neutral">已取消</span>':""}
                                      </div>
                                      <div class="pacom-row-sub">${a(A.description)} ｜ <code>${a(A.id)}</code></div>
                                    </td>
                                    <td>
                                      <div style="font-weight:500;">${a(X.name)}</div>
                                      <div class="pacom-row-sub">${a(X.zone)}</div>
                                    </td>
                                    <td>
                                      <div style="font-weight:500;"><code>${a(pe.cmmsNo)}</code> <span class="pacom-badge pacom-badge--online">已同步</span></div>
                                      <div class="pacom-row-sub">${a(pe.assigneeGroup)} ｜ 预估 ${a(pe.estCost)}</div>
                                    </td>
                                    <td>
                                      <div style="display:flex; justify-content:flex-end; gap:6px; align-items:center;">
                                        <select class="pacom-select" name="woStatusList-${a(A.id)}" data-wo-status="${a(A.id)}" aria-label="更新工单状态" ${Q?"disabled":""}>
                                          ${["open","assigned","in_progress","resolved","closed"].map(Ee=>`<option value="${Ee}" ${A.status===Ee?"selected":""}>${wa[Ee]}</option>`).join("")}
                                          ${t.mode==="demo"?`<option value="cancelled" ${pe.cancelled?"selected":""}>已取消</option>`:""}
                                        </select>
                                        <button class="pacom-btn" data-expand-wo="${a(A.id)}">进入详情 →</button>
                                      </div>
                                    </td>
                                  </tr>
                                  ${N===A.id?`
                                      <tr class="pacom-table-detail-row">
                                        <td colspan="4">
                                          <form data-close-wo-form="${a(A.id)}" style="display:flex; flex-direction:column; gap:8px; padding:12px; border-radius:12px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-xs);">
                                            <strong style="font-size:13px; font-weight:500;">流转至「${wa[ge]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
                                            <div style="display:grid; grid-template-columns:1fr 1fr 140px; gap:8px;">
                                              <input class="pacom-input" name="cause" placeholder="故障根因（如：Modbus 端子松动）" value="${a(pe.cause??"")}" required />
                                              <input class="pacom-input" name="solution" placeholder="处置方案（如：紧固端子并重启采集确认回读）" value="${a(pe.solution??"")}" required />
                                              <input class="pacom-input" name="actualCost" placeholder="实际费用（如 ¥380）" value="${a(pe.actualCost==="--"?"":pe.actualCost)}" />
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
    `,Wa(e,{onToggle:()=>{u=!u,ne(),u&&e.querySelector("[data-global-space-search]")?.focus()},onSearch:x=>{h=x,ne();const A=e.querySelector("[data-global-space-search]");A&&(A.focus(),A.setSelectionRange(x.length,x.length))},onPick:x=>{g=x,u=!1,ue.clear(),ee=null,Se=null,be=null,N=null,k="",W="",Ce()}}),e.querySelectorAll("[data-main-tab]").forEach(x=>{x.addEventListener("click",()=>{I=x.dataset.mainTab??"alarms",k="",ne()})}),e.querySelectorAll("[data-kpi-filter]").forEach(x=>{x.addEventListener("click",()=>{const A=x.dataset.kpiFilter;k="",A==="workorders"?(I="workorders",c=c==="open"?"all":"open"):(A==="active"||A==="acknowledged")&&(I="alarms",b=b===A?"all":A),ne()})}),e.querySelectorAll("[data-status-pill]").forEach(x=>{x.addEventListener("click",()=>{b=x.dataset.statusPill??"all",ne()})}),e.querySelectorAll("[data-wo-pill]").forEach(x=>{x.addEventListener("click",()=>{c=x.dataset.woPill??"all",ne()})}),e.querySelector("[data-refresh-alarms]")?.addEventListener("click",()=>{k="",Ce()}),e.querySelector("[data-toggle-group]")?.addEventListener("click",()=>{te=!te,ne()}),e.querySelector("[data-severity-filter]")?.addEventListener("change",x=>{B=x.currentTarget.value,ne()}),e.querySelector("[data-alarm-sort]")?.addEventListener("change",x=>{ae=x.currentTarget.value??"impact",ne()}),e.querySelector("[data-alarm-search]")?.addEventListener("input",x=>{const A=x.currentTarget,X=A.selectionStart??A.value.length;C=A.value,ne();const pe=e.querySelector("[data-alarm-search]");pe&&(pe.focus(),pe.setSelectionRange(X,X))}),e.querySelectorAll("[data-check-alarm]").forEach(x=>{x.addEventListener("change",()=>{if(!r)return;const A=x.dataset.checkAlarm;A&&(x.checked?ue.add(A):ue.delete(A),ne())})}),e.querySelector("[data-batch-ack]")?.addEventListener("click",async()=>{if(!r)return;W="";const x=new Set(w.filter(X=>X.status==="active"&&!we.has(X.id)).map(X=>X.id)),A=Array.from(ue).filter(X=>x.has(X));if(A.length===0){ue.clear(),ne();return}try{for(const X of A)await t.acknowledgeAlarm(X,"告警中心批量确认"),xe.set(X,"批量确认处置");ue.clear(),k=`已批量确认 ${A.length} 条告警，未来 24 小时持续校验无复发。`,await Ce()}catch(X){W=X instanceof Error?X.message:String(X),ne()}}),e.querySelectorAll("[data-expand-alarm]").forEach(x=>{x.addEventListener("click",()=>{const A=x.dataset.expandAlarm??null;ee=ee===A?null:A,be=null,ne()})}),e.querySelectorAll("[data-expand-wo]").forEach(x=>{x.addEventListener("click",()=>{const A=x.dataset.expandWo??null;Se=Se===A?null:A,ne()})}),e.querySelectorAll("[data-run-ftt]").forEach(x=>{x.addEventListener("click",()=>{const A=w.find(X=>X.id===x.dataset.runFtt);A&&Y(A)})}),e.querySelectorAll("[data-open-snooze]").forEach(x=>{x.addEventListener("click",()=>{r&&(be=x.dataset.openSnooze??null,ne())})}),e.querySelector("[data-cancel-snooze]")?.addEventListener("click",()=>{be=null,ne()}),e.querySelectorAll("[data-snooze-form]").forEach(x=>{x.addEventListener("submit",A=>{if(A.preventDefault(),!r)return;const X=x.dataset.snoozeForm;if(!X)return;const pe=new FormData(x),Q=String(pe.get("duration")??"24h"),Ee=String(pe.get("reason")??"").trim()||"现场核查中";we.set(X,{duration:Q,reason:Ee}),ue.delete(X),be=null,k=`已限时忽略该告警（${Q} ｜ ${Ee}），可在「已忽略」页签中随时恢复。`,ne()})}),e.querySelectorAll("[data-unsnooze]").forEach(x=>{x.addEventListener("click",()=>{if(!r)return;const A=x.dataset.unsnooze;A&&(we.delete(A),k="已恢复该告警的实时监控。",ne())})}),e.querySelectorAll("[data-go-ts]").forEach(x=>{x.addEventListener("click",()=>{const A=x.dataset.goTs??"";window.location.hash=`#analysis?tab=timeseries&device=${encodeURIComponent(A)}`})}),e.querySelectorAll("[data-locate-home]").forEach(x=>{x.addEventListener("click",()=>{const A=x.dataset.locateHome??"";window.location.hash=A?`#home?device=${encodeURIComponent(A)}`:"#home"})}),e.querySelectorAll("[data-mark-actioned]").forEach(x=>{x.addEventListener("click",async()=>{if(!r)return;W="";const A=x.dataset.markActioned;try{await t.acknowledgeAlarm(A,"现场自处理完成（Mark Actioned）"),xe.set(A,"现场自处理完成"),ue.delete(A),k="已标记处置完成，系统将在未来 24 小时持续校验是否复发。",await Ce()}catch(X){W=X instanceof Error?X.message:String(X),ne()}})}),e.querySelectorAll("[data-to-wo]").forEach(x=>{x.addEventListener("click",async()=>{if(!r)return;W="";const A=w.find(X=>X.id===x.dataset.toWo);if(A)try{await t.createWorkOrder({floorId:A.floorId,deviceId:A.deviceId,alarmId:A.id,title:`处置告警：${A.title}`,description:A.message}),k=`已将「${A.title}」转为运维工单并同步 CMMS。`,await Ce()}catch(X){W=X instanceof Error?X.message:String(X),ne()}})}),e.querySelectorAll("[data-wo-status]").forEach(x=>{x.addEventListener("change",async()=>{if(!r)return;const A=x.dataset.woStatus,X=x.value;if(W="",X==="cancelled"){if(t.mode!=="demo")return;const pe=S.find(Q=>Q.id===A);if(pe){const Q=ve(pe);Q.cancelled=!0,Q.history.unshift({at:"刚刚",text:"将工单标记为「已取消」（不计入已关闭闭环率）"}),k="工单已移入「已取消」分类并锁定编辑。",ne()}return}if(X==="resolved"||X==="closed"){N=A,ge=X,ne();return}try{await t.updateWorkOrderStatus(A,X);const pe=S.find(Q=>Q.id===A);pe&&ve(pe).history.unshift({at:"刚刚",text:`状态变更为「${wa[X]}」`}),k="工单状态已更新并写入审计日志。",await Ce()}catch(pe){W=pe instanceof Error?pe.message:String(pe),await Ce()}})}),e.querySelector("[data-cancel-close-wo]")?.addEventListener("click",()=>{N=null,ne()}),e.querySelectorAll("[data-close-wo-form]").forEach(x=>{x.addEventListener("submit",async A=>{if(A.preventDefault(),!r)return;const X=x.dataset.closeWoForm,pe=new FormData(x),Q=String(pe.get("cause")??"").trim(),Ee=String(pe.get("solution")??"").trim(),Ke=String(pe.get("actualCost")??"").trim();try{await t.updateWorkOrderStatus(X,ge);const _e=S.find(O=>O.id===X);if(_e){const O=ve(_e);O.cause=Q,O.solution=Ee,Ke&&(O.actualCost=Ke),O.history.unshift({at:"刚刚",text:`流转至「${wa[ge]}」｜ 根因：${Q}`})}N=null,Se=X,k=`工单已更新为「${wa[ge]}」，根因与方案已沉淀归档。`,await Ce()}catch(_e){W=_e instanceof Error?_e.message:String(_e),ne()}})}),e.querySelectorAll("[data-wo-task]").forEach(x=>{x.addEventListener("change",()=>{if(!r)return;const A=S.find(Q=>Q.id===x.dataset.woTask);if(!A)return;const pe=ve(A).tasks.find(Q=>Q.id===x.dataset.taskId);pe&&(pe.done=x.checked),ne()})})}await Ce()}const Ns=ie("chevron-down",12),jn=[{id:"energy",label:"能源",desc:"分项能耗、峰谷负荷与节能基线对比"},{id:"environment",label:"环境",desc:"ASHRAE 舒适带、室内温湿度与 CO₂ 空气质量"},{id:"occupancy",label:"占用",desc:"工位与会议室空间利用率分析"},{id:"health",label:"设备健康",desc:"在线率、通信延迟与数采断流分布"},{id:"carbon",label:"碳排放",desc:"等效碳排强度与节能减碳基线"}],Us={energy:{title:"分项能耗构成与节能估算",summary:"已实现月度节省约 ¥ 1,420（潜在可再挖潜 ¥ 680），主要来自非占用时段暖通降载。",items:[{name:"暖通空调系统",pct:54.2,detail:"1,206 kWh",color:"var(--pacom-accent-solid)"},{name:"智能照明回路",pct:28.6,detail:"637 kWh",color:"var(--pacom-brand)"},{name:"实验仪器与插座",pct:12.4,detail:"276 kWh",color:"var(--pacom-status-online)"},{name:"网关与公共设施",pct:4.8,detail:"107 kWh",color:"var(--pacom-text-muted)"}]},environment:{title:"ASHRAE 舒适带与室内空气质量",summary:"全天温湿度综合达标率 96.2%，室内空间 CO₂ 全程低于 650 ppm。",items:[{name:"温度舒适区间（22–25°C）",pct:96.2,detail:"均温 23.4°C",color:"var(--pacom-status-online)"},{name:"相对湿度达标（40–60%）",pct:94.5,detail:"均湿 51%",color:"var(--pacom-accent-solid)"},{name:"室内 CO₂ 优良（<600 ppm）",pct:98.1,detail:"峰值 540 ppm",color:"var(--pacom-brand)"}]},occupancy:{title:"空间类型利用率分布",summary:"工作日 09:30–17:30 为使用高峰，午间与晚间具备进一步节能空间。",items:[{name:"东侧实验区",pct:74,detail:"高频使用",color:"var(--pacom-accent-solid)"},{name:"702 会议室",pct:62,detail:"日均 4.8 小时",color:"var(--pacom-brand)"},{name:"西侧办公区",pct:52,detail:"弹性工位",color:"var(--pacom-status-online)"}]},health:{title:"子系统在线与通信健康度",summary:"边缘网关与照明/传感链路运行稳定，1 台 VAV 离线待复核。",items:[{name:"照明与调光回路",pct:100,detail:"全部在线",color:"var(--pacom-status-online)"},{name:"环境传感网络",pct:100,detail:"延迟 18 ms",color:"var(--pacom-accent-solid)"},{name:"暖通末端控制",pct:50,detail:"1 台离线",color:"var(--pacom-status-warning)"}]},carbon:{title:"碳排放来源拆解",summary:"按华南电网排放因子折算，本周期较基线减少碳排约 86 kgCO₂e。",items:[{name:"暖通制冷碳排",pct:54.2,detail:"634 kgCO₂e",color:"var(--pacom-accent-solid)"},{name:"照明用电碳排",pct:28.6,detail:"335 kgCO₂e",color:"var(--pacom-brand)"},{name:"设备与基础负荷",pct:17.2,detail:"201 kgCO₂e",color:"var(--pacom-text-muted)"}]}},Vs=[{name:"14:00–16:00 峰值时段（主空调主机 + FCU）",pct:88,detail:"峰值 42.6 kW",color:"var(--pacom-status-warning)"},{name:"10:00–12:00 上午高峰（实验区全负荷）",pct:76,detail:"36.8 kW",color:"var(--pacom-accent-solid)"},{name:"19:00–21:00 晚间值守（基础照明与通风）",pct:29,detail:"14.2 kW",color:"var(--pacom-status-online)"}],ma=["#0088cc","#2e9461","#d97706","#6d4aff","#c2410c","#202a44"];function Hs(e,t){const n=Number(String(e).replaceAll(",","")),o=t??"";return Number.isFinite(n)?o==="kWh"&&Math.abs(n)>=1e4?{value:(n/1e3).toFixed(1),unit:"MWh",title:`精确值：${n.toLocaleString("en-US")} kWh`}:{value:Number.isInteger(n)?n.toLocaleString("en-US"):n.toLocaleString("en-US",{maximumFractionDigits:1}),unit:o,title:`${n.toLocaleString("en-US")} ${o}`.trim()}:{value:e,unit:o,title:`${e} ${o}`.trim()}}function Ws(e,t){const n=Math.max(...e.series.map(w=>Math.max(w.value,w.baseline??0)),1),o=46,l=34,p=36,r=Math.max(e.series.length*(o+l)+p*2,620),m=228,$=184,g=132,u=[0,.25,.5,.75,1].map(w=>{const S=Math.round($-w*g);return`<line x1="${p-8}" y1="${S}" x2="${r-18}" y2="${S}" stroke="oklch(85.12% 0 107 / 0.55)" stroke-dasharray="${w===0?"0":"3 3"}" />`}).join(""),h=e.series.map((w,S)=>{const y=p+S*(o+l),I=Math.max(0,Math.round(w.value/n*g)),b=$-I,c=typeof w.baseline=="number"&&w.value>w.baseline*1.08,B=c?`<rect x="${y-8}" y="34" width="${o+16}" height="${$-34}" rx="8" fill="oklch(58.53% 0.2203 26.56 / 0.09)" />`:"",ae=typeof w.baseline=="number"?`<line x1="${y-5}" y1="${Math.round($-w.baseline/n*g)}" x2="${y+o+5}" y2="${Math.round($-w.baseline/n*g)}" stroke="var(--pacom-brand)" stroke-width="1.5" stroke-dasharray="3 2" opacity="0.6" />`:"",te=t&&(c||S===1)?`<g><title>${c?"事件：告警触发 / 负荷超基线":"事件：执行节能排程下发"}</title><circle cx="${y+o/2}" cy="18" r="7" fill="${c?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"}" /><text x="${y+o/2}" y="21" text-anchor="middle" font-size="8.5" font-weight="500" fill="#fff">${c?"!":"S"}</text></g>`:"",C=w.value>=1e4?`${(w.value/1e3).toFixed(1)}k`:w.value.toLocaleString("en-US");return`
        ${B}
        ${ae}
        ${te}
        <g>
          <title>${a(w.label)}：实测 ${w.value.toLocaleString("en-US")} ${a(e.unit)}${w.baseline!==void 0?` / 基线 ${w.baseline.toLocaleString("en-US")} ${a(e.unit)}`:""}</title>
          <rect x="${y}" y="${b}" width="${o}" height="${I}" rx="7" fill="${c?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"}" opacity="0.88" />
        </g>
        <text x="${y+o/2}" y="${b-8}" text-anchor="middle" font-size="11" font-weight="500" fill="var(--pacom-text-primary)">${C}</text>
        <text x="${y+o/2}" y="${$+22}" text-anchor="middle" font-size="11" fill="var(--pacom-text-secondary)">${a(w.label)}</text>
      `}).join("");return`
    <svg viewBox="0 0 ${r} ${m}" style="width:100%; height:232px; display:block;" role="img" aria-label="${a(e.category)} 趋势图">
      ${u}
      ${h}
    </svg>
  `}function Zs(e,t){const n=e.connectivity==="offline";if(e.category==="hvac"){const o=Number(e.telemetry.setpoint?.value??24);return[{id:`${e.id}:temp`,deviceId:e.id,deviceName:e.name,pointKey:"temp",label:"室内温度",unit:"°C",points:n?[23.8,24,24.1,null,null,null,null,null]:[o+.8,o+.6,o+.3,o,o-.2,o+.1,o+.2,o],offline:n,colorIdx:t},{id:`${e.id}:setpoint`,deviceId:e.id,deviceName:e.name,pointKey:"setpoint",label:"设定温度",unit:"°C",points:n?[24,24,24,null,null,null,null,null]:[o,o,o,o,o,o,o,o],offline:n,colorIdx:t+1},{id:`${e.id}:valve`,deviceId:e.id,deviceName:e.name,pointKey:"valve",label:"冷阀开度",unit:"%",points:n?[42,46,51,null,null,null,null,null]:[20,24,38,62,74,68,52,30],offline:n,colorIdx:t+2}]}if(e.category==="lighting"){const o=Number(e.telemetry.dimming?.value??60);return[{id:`${e.id}:dimming`,deviceId:e.id,deviceName:e.name,pointKey:"dimming",label:"回路亮度",unit:"%",points:[0,0,Math.round(o*.8),o,o,Math.round(o*.6),o,Math.round(o*.9)],offline:n,colorIdx:t},{id:`${e.id}:power`,deviceId:e.id,deviceName:e.name,pointKey:"power",label:"实时功率",unit:"W",points:[12,12,220,285,290,175,280,245],offline:n,colorIdx:t+1}]}if(e.category==="sensor"){const o=Number(e.telemetry.temp?.value??23.4);return[{id:`${e.id}:temp`,deviceId:e.id,deviceName:e.name,pointKey:"temp",label:"室内温度",unit:"°C",points:[o-.5,o-.3,o,o+.3,o+.5,o+.2,o+.1,o],offline:n,colorIdx:t},{id:`${e.id}:co2`,deviceId:e.id,deviceName:e.name,pointKey:"co2",label:"CO₂ 浓度",unit:"ppm",points:[410,415,440,520,580,540,495,430],offline:n,colorIdx:t+1},{id:`${e.id}:humidity`,deviceId:e.id,deviceName:e.name,pointKey:"humidity",label:"相对湿度",unit:"%RH",points:[49,50,51,52,53,51,50,49],offline:n,colorIdx:t+2}]}return[{id:`${e.id}:latency`,deviceId:e.id,deviceName:e.name,pointKey:"latency",label:"心跳延迟",unit:"ms",points:[16,18,17,19,18,17,18,18],offline:n,colorIdx:t}]}function Gs(e){const t=e.points.filter(m=>typeof m=="number");if(!t.length)return{min:"-",avg:"-",max:"-",curr:"离线"};const n=Math.min(...t),o=Math.max(...t),l=t.reduce((m,$)=>m+$,0)/t.length,p=e.points[e.points.length-1],r=m=>Math.abs(m)<100&&!Number.isInteger(m)?m.toFixed(1):Math.round(m).toString();return{min:r(n),avg:l.toFixed(Math.abs(l)<100?1:0),max:r(o),curr:typeof p=="number"?r(p):"离线"}}function Ks(e,t,n){const o=["00:00","03:00","06:00","09:00","12:00","15:00","18:00","21:00"];if(!e.length)return'<div class="pacom-empty-state"><strong>尚未勾选设备测点</strong><span>请在左侧展开设备并勾选 1 个或多个测点以开始多点时序对比。</span></div>';const l=(r,m)=>{const b=[];for(const N of r)for(const ge of N.points)typeof ge=="number"&&b.push(ge);const c=b.length?Math.min(...b)*.92:0,B=b.length?Math.max(...b)*1.08:100,ae=Math.max(B-c,1),te=[0,.5,1].map(N=>{const ge=Math.round(26+106*(1-N)),ue=(c+ae*N).toFixed(ae<15?1:0);return`
          <line x1="44" y1="${ge}" x2="662" y2="${ge}" stroke="oklch(85.12% 0 107 / 0.5)" stroke-dasharray="${N===0?"0":"3 3"}" />
          <text x="38" y="${ge+3}" text-anchor="end" font-size="10" fill="var(--pacom-text-secondary)">${ue}</text>
        `}).join(""),C=o.map((N,ge)=>`<text x="${44+ge/(o.length-1)*618}" y="152" text-anchor="middle" font-size="10" fill="var(--pacom-text-secondary)">${N}</text>`).join(""),ee=r.map((N,ge)=>{const ue=ma[(N.colorIdx+ge)%ma.length],we=N.points,xe=[];let Be=44,Re=26+106/2,Me=!1;we.forEach((re,E)=>{const k=44+E/(we.length-1)*618;if(typeof re=="number"){const W=26+106*(1-(re-c)/ae);xe.push(`${k.toFixed(1)},${W.toFixed(1)}`),Be=k,Re=W}else Me=!0});const Fe=n?we.map((re,E)=>{if(typeof re!="number")return null;const k=44+E/(we.length-1)*618,K=26+106*(1-(re*.96-c)/ae);return`${k.toFixed(1)},${K.toFixed(1)}`}).filter(Boolean).join(" "):"";return`
          ${Fe?`<polyline fill="none" stroke="${ue}" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.42" points="${Fe}" />`:""}
          ${xe.length?`<polyline fill="none" stroke="${ue}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="${xe.join(" ")}" />`:""}
          ${Me?`<line x1="${Be.toFixed(1)}" y1="${Re.toFixed(1)}" x2="662" y2="${Re.toFixed(1)}" stroke="var(--pacom-status-offline)" stroke-width="1.6" stroke-dasharray="4 4" /><text x="658" y="${Re-6}" text-anchor="end" font-size="10" fill="var(--pacom-status-warning)">No Data（断流离线）</text>`:""}
        `}).join(""),Se=`
      <g><title>09:00 自动执行早间预冷排程</title><circle cx="${44+3/7*618}" cy="12" r="6" fill="var(--pacom-accent-solid)" /><text x="${44+3/7*618}" y="14.8" text-anchor="middle" font-size="7.5" font-weight="500" fill="#fff">S</text></g>
      <g><title>15:00 VAV-02 通信离线告警</title><circle cx="${44+5/7*618}" cy="12" r="6" fill="var(--pacom-status-warning)" /><text x="${44+5/7*618}" y="15" text-anchor="middle" font-size="8" fill="#fff">!</text></g>
    `,be=r.map((N,ge)=>{const ue=ma[(N.colorIdx+ge)%ma.length],we=Gs(N);return`
          <tr>
            <td><span style="display:inline-flex; align-items:center; gap:6px;"><span style="width:7px; height:7px; border-radius:50%; background:${ue};"></span>${a(N.deviceName)} ｜ ${a(N.label)}</span></td>
            <td><strong>${a(we.curr)}</strong> <span class="pacom-row-sub">${a(N.unit)}</span></td>
            <td>${a(we.min)} <span class="pacom-row-sub">${a(N.unit)}</span></td>
            <td>${a(we.avg)} <span class="pacom-row-sub">${a(N.unit)}</span></td>
            <td>${a(we.max)} <span class="pacom-row-sub">${a(N.unit)}</span></td>
          </tr>`}).join("");return`
      <div class="pacom-card" style="padding:14px 16px; gap:10px;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
          <strong style="font-size:13px; font-weight:500;">${a(m)}</strong>
          <div style="display:flex; gap:10px; flex-wrap:wrap; font-size:12px;">
            ${r.map((N,ge)=>`<span style="display:inline-flex; align-items:center; gap:5px;"><span style="width:8px; height:8px; border-radius:50%; background:${ma[(N.colorIdx+ge)%ma.length]};"></span>${a(N.deviceName)}｜${a(N.label)}</span>`).join("")}
          </div>
        </div>
        <svg viewBox="0 0 680 158" style="width:100%; height:158px; display:block;">
          ${te}
          ${C}
          ${Se}
          ${ee}
        </svg>
        <div class="pacom-table-wrap" style="border-top:var(--hw) solid var(--pacom-border-subtle); padding-top:6px;">
          <table class="pacom-table" style="font-size:12px;">
            <thead><tr><th>测点</th><th>当前值</th><th>最小值 (Min)</th><th>平均值 (Avg)</th><th>最大值 (Max)</th></tr></thead>
            <tbody>${be}</tbody>
          </table>
        </div>
      </div>
    `};if(t==="shared")return l(e,"单图叠合对比（Shared）");const p=new Map;for(const r of e){const m=p.get(r.unit)??[];m.push(r),p.set(r.unit,m)}return Array.from(p.entries()).map(([r,m])=>l(m,`按单位分组泳道（${r}）`)).join("")}function Ys(e){const t=[["时段",`数值 (${e.unit})`,`基线 (${e.unit})`].join(","),...e.series.map(p=>[p.label,String(p.value),p.baseline!==void 0?String(p.baseline):""].join(","))],n=new Blob([`\uFEFF${t.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),o=URL.createObjectURL(n),l=document.createElement("a");l.href=o,l.download=`pacom-${e.category}-${e.range}.csv`,l.click(),URL.revokeObjectURL(o)}function Xs(e){const t=["00:00","03:00","06:00","09:00","12:00","15:00","18:00","21:00"],n=["时间",...e.map(m=>`${m.deviceName}｜${m.label}(${m.unit})`)].join(","),o=t.map((m,$)=>[m,...e.map(g=>String(g.points[$]??"No Data"))].join(",")),l=new Blob([`\uFEFF${[n,...o].join(`
`)}`],{type:"text/csv;charset=utf-8;"}),p=URL.createObjectURL(l),r=document.createElement("a");r.href=p,r.download="pacom-timeseries-export.csv",r.click(),URL.revokeObjectURL(p)}async function Js(e,t,n){const o=new URLSearchParams(window.location.hash.split("?")[1]??""),l=o.get("tab"),p=o.get("cat"),r=o.get("device"),m=o.get("points"),$=o.get("mode"),g=o.get("interval");let u=l==="timeseries"?"timeseries":p&&jn.some(Je=>Je.id===p)?p:"energy",h="7d",w="2026-11-16",S="2026-11-23";const y=await t.getSpatialTree(),I=ta(y,n.scope),b=!!n.scope.allowedZoneIds?.length,c=t.mode!=="demo";function B(Je){if(I.projects.length===0)return{scope:{level:"all-projects"},scopeId:"",scopeLabel:"暂无授权空间",floorIds:[]};const je=I.floors[0],le=je?I.buildings.find(pe=>pe.id===je.buildingId):I.buildings[0],fe=le?I.projects.find(pe=>pe.id===le.projectId):I.projects[0],x=()=>je&&le&&fe?{scope:{level:"floor",projectId:fe.id,buildingId:le.id,floorId:je.id},scopeId:je.id,scopeLabel:`${fe.name} / ${le.name} / ${je.name}`,floorIds:[je.id]}:le&&fe?{scope:{level:"building",projectId:fe.id,buildingId:le.id},scopeId:le.id,scopeLabel:`${fe.name} / ${le.name}`,floorIds:[]}:{scope:{level:"project",projectId:fe.id},scopeId:fe.id,scopeLabel:fe.name,floorIds:[]};if(Je.level==="floor"){const pe=I.floors.find(Q=>Q.id===Je.floorId);if(pe){const Q=I.buildings.find(Ke=>Ke.id===pe.buildingId),Ee=Q?I.projects.find(Ke=>Ke.id===Q.projectId):void 0;return{scope:{level:"floor",projectId:Ee?.id??Je.projectId,buildingId:Q?.id??Je.buildingId,floorId:pe.id},scopeId:pe.id,scopeLabel:[Ee?.name,Q?.name,pe.name].filter(Boolean).join(" / "),floorIds:[pe.id]}}return x()}if(b)return x();if(Je.level==="building"){const pe=I.buildings.find(Q=>Q.id===Je.buildingId);if(pe){const Q=I.projects.find(Ee=>Ee.id===pe.projectId);return{scope:{level:"building",projectId:Q?.id??Je.projectId,buildingId:pe.id},scopeId:pe.id,scopeLabel:[Q?.name,`${pe.name}（整栋）`].filter(Boolean).join(" / "),floorIds:I.floors.filter(Ee=>Ee.buildingId===pe.id).map(Ee=>Ee.id)}}return x()}if(Je.level==="project"){const pe=I.projects.find(Q=>Q.id===Je.projectId);if(pe){const Q=new Set(I.buildings.filter(Ee=>Ee.projectId===pe.id).map(Ee=>Ee.id));return{scope:{level:"project",projectId:pe.id},scopeId:pe.id,scopeLabel:`${pe.name}（全园区）`,floorIds:I.floors.filter(Ee=>Q.has(Ee.buildingId)).map(Ee=>Ee.id)}}return x()}const A=I.projects[0],X=new Set(I.buildings.filter(pe=>pe.projectId===A.id).map(pe=>pe.id));return{scope:{level:"project",projectId:A.id},scopeId:A.id,scopeLabel:`${A.name}（全园区）`,floorIds:I.floors.filter(pe=>X.has(pe.buildingId)).map(pe=>pe.id)}}const ae=B(Ea());let te=ae.scope,C=!1,ee="",Se=ae.scopeId,be=ae.scopeLabel,N=ae.floorIds,ge="chart",ue=!c,we="breakdown",xe=!1,Be=null,Re=null,Me=0,Fe=0,re=!1,E="",k=[];const W=new Map;let K=[];const ve=new Set,Ce=new Set;let Te=[];function Y(Je){if(W.clear(),K=[],c){ve.clear(),Ce.clear(),Te=[];return}k.forEach((le,fe)=>{const x=Zs(le,fe);W.set(le.id,x),K.push(...x)}),ve.clear(),Ce.clear();const je=[];if(Je&&m?m.split(",").forEach(le=>{K.some(fe=>fe.id===le)&&je.push(le)}):Je&&r&&W.has(r)&&(W.get(r)??[]).slice(0,2).forEach(le=>je.push(le.id)),!je.length){const le=k.find(A=>A.category==="hvac"),fe=k.find(A=>A.category==="sensor"),x=k.find(A=>A.category==="lighting");le&&(W.get(le.id)??[]).slice(0,2).forEach(A=>je.push(A.id)),fe&&(W.get(fe.id)??[]).slice(0,1).forEach(A=>je.push(A.id)),x&&(W.get(x.id)??[]).slice(0,1).forEach(A=>je.push(A.id)),je.length||K.slice(0,3).forEach(A=>je.push(A.id))}je.forEach(le=>ve.add(le)),k.filter((le,fe)=>fe<2||(W.get(le.id)??[]).some(x=>ve.has(x.id))).forEach(le=>Ce.add(le.id)),Te=[{id:"fav-hvac",name:"空调温控与 CO₂ 联动对照",pointIds:K.filter(le=>le.pointKey==="temp"||le.pointKey==="setpoint"||le.pointKey==="co2").slice(0,4).map(le=>le.id),mode:"grouped",interval:"1h"},{id:"fav-light",name:"照明回路亮度与功率对比",pointIds:K.filter(le=>le.pointKey==="dimming"||le.pointKey==="power").slice(0,4).map(le=>le.id),mode:"grouped",interval:"15m"}]}async function ne(Je){const je=++Fe,le=[...N],fe=await Promise.all(le.map(x=>t.getFloorDevices(x).catch(()=>[])));je===Fe&&(k=fe.flat(),Y(Je))}await ne(!0);let V=$==="shared"||$==="grouped"?$:"grouped",R=g==="15m"||g==="1h"||g==="1d"?g:"1h",U=!1,me="";function qe(){return h==="custom"&&!c?"30d":h==="custom"?"7d":h}async function lt(){const Je=++Me,je=Se,le=be;if(!je){Be=null,Re=null,re=!1,E="",ye();return}const fe=u==="timeseries"?"energy":u,x=qe();re=!0,E="",ye();try{const A=await t.getAnalysisReport(fe,x,je);if(Je!==Me)return;if(A?.scopeId!==je||A.category!==fe||A.range!==x)throw new Error("报表范围、分类或期间与当前选择不一致，请重新加载。");Be=A,Re={scopeId:je,scopeLabel:le,category:fe,range:x},re=!1,ye()}catch(A){if(Je!==Me)return;Be=null,Re=null,re=!1,E=A instanceof Error?A.message:String(A),ye()}}function ye(){if(!Se){e.innerHTML=`
        <div class="pacom-shell">
          <header class="pacom-header">
            <div class="pacom-header-top">
              <div class="pacom-title-group">
                <h1 class="pacom-title">数据分析</h1>
                ${ra({tree:I,session:n,scope:te,isOpen:C,searchKeyword:ee})}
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
      `;return}const Je=u==="timeseries",je=u==="timeseries"?"energy":u,le=qe(),fe=!!(!re&&!E&&Be&&Re&&Re.scopeId===Se&&Re.category===je&&Re.range===le),x=jn.find(P=>P.id===je)??jn[0],A=fe?Be:null,X=te.level==="floor"?te.floorId:null,pe=X?I.floors.find(P=>P.id===X):I.floors.find(P=>N.includes(P.id)&&!!P.plan?.imageUrl),Q=A?A.zoneBreakdown.filter(P=>P.status==="warning"):[],Ee=Us[je],Ke=A?Math.max(...A.zoneBreakdown.map(P=>P.value),1):1,_e=K.filter(P=>ve.has(P.id)),O=Je?!c&&!re&&_e.length>0:fe;e.innerHTML=`
      <div class="pacom-shell">
        <header class="pacom-header">
          <div class="pacom-header-top">
            <div class="pacom-title-group">
              <h1 class="pacom-title">数据分析</h1>
              ${ra({tree:I,session:n,scope:te,isOpen:C,searchKeyword:ee})}
            </div>
            <div class="pacom-header-meta" style="flex-wrap:nowrap; flex-shrink:0;">
              <select class="pacom-select" name="analysisRange" data-range-select aria-label="选择时间范围" style="height:32px; width:108px;">
                <option value="today" ${h==="today"?"selected":""}>今日</option>
                <option value="7d" ${h==="7d"?"selected":""}>近 7 天</option>
                <option value="30d" ${h==="30d"?"selected":""}>近 30 天</option>
                ${c?"":`<option value="custom" ${h==="custom"?"selected":""}>自定义范围</option>`}
              </select>
              <button class="pacom-btn" data-export-csv="1" ${O?"":"disabled"}>导出 CSV</button>
              ${Je?"":`<button class="pacom-btn ${xe?"pacom-btn--primary":""}" data-toggle-canvas="1">${xe?"关闭对照":"空间对照"}</button>`}
            </div>
          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="分析维度">
            ${jn.map(P=>`<button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${u===P.id}" data-cat="${P.id}">${P.label}</button>`).join("")}
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${u==="timeseries"}" data-cat="timeseries">多点时序</button>
          </nav>
          ${h==="custom"?`
              <div class="pacom-header-toolbar" style="justify-content:flex-end;">
                <div style="display:inline-flex; align-items:center; gap:8px; font-size:12px;">
                  <span class="pacom-row-sub">自定义统计区间（最长支持 371 天）：</span>
                  <input class="pacom-input" name="customStart" type="date" style="width:136px; height:28px;" value="${a(w)}" data-custom-start />
                  <span class="pacom-row-sub">至</span>
                  <input class="pacom-input" name="customEnd" type="date" style="width:136px; height:28px;" value="${a(S)}" data-custom-end />
                </div>
              </div>`:""}
        </header>

        ${Je?c?`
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
                    <span class="pacom-row-sub">已选 ${_e.length} 个测点</span>
                  </div>
                  <div style="display:flex; flex-direction:column; gap:4px;">
                    <span class="pacom-row-sub">常用收藏视图</span>
                    ${Te.map(P=>`<button type="button" class="pacom-btn" style="height:28px; justify-content:flex-start; font-size:12px;" data-load-fav="${a(P.id)}">${ie("star",14)}<span style="overflow:hidden;text-overflow:ellipsis;">${a(P.name)}</span></button>`).join("")}
                    <button type="button" class="pacom-btn pacom-btn--ghost" style="height:26px; font-size:12px;" data-save-fav="1">+ 保存当前为收藏</button>
                  </div>
                </div>
                <div class="pacom-list">
                  ${k.map(P=>{const f=W.get(P.id)??[],D=Ce.has(P.id),Z=f.filter(ce=>ve.has(ce.id)).length;return`
                        <div style="display:flex; flex-direction:column; gap:2px;">
                          <button type="button" class="pacom-row" data-ts-expand="${a(P.id)}" style="cursor:pointer; justify-content:space-between;" title="${a(P.name)}">
                            <div style="display:flex; align-items:center; gap:6px; min-width:0; flex:1;">
                              <span style="display:inline-flex; transition:transform 140ms ease; transform:rotate(${D?"0deg":"-90deg"}); opacity:0.65;">${Ns}</span>
                              <div style="min-width:0; flex:1; text-align:left;">
                                <div class="pacom-row-title" style="font-size:13px;">${a(P.name)}</div>
                                <div class="pacom-row-sub">${f.length} 个测点 ｜ ${P.connectivity==="online"?"在线":"离线"}</div>
                              </div>
                            </div>
                            ${Z>0?`<span class="pacom-badge pacom-badge--accent">${Z}</span>`:""}
                          </button>
                          ${D?`<div style="display:flex; flex-direction:column; gap:2px; padding-left:20px; padding-bottom:4px;">
                                  ${f.map(ce=>{const Qe=ve.has(ce.id),Ve=ma[ce.colorIdx%ma.length];return`
                                        <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding:5px 8px; border-radius:var(--pacom-radius-sm); cursor:pointer; font-size:12px; background:${Qe?"var(--pacom-surface-recessed)":"transparent"};">
                                          <span style="display:inline-flex; align-items:center; gap:6px;">
                                            <input type="checkbox" name="tsPoint-${a(ce.id)}" data-ts-point="${a(ce.id)}" ${Qe?"checked":""} />
                                            <span style="width:7px; height:7px; border-radius:50%; background:${Ve};"></span>
                                            <span style="color:var(--pacom-text-primary);">${a(ce.label)}</span>
                                          </span>
                                          <span class="pacom-row-sub">${a(ce.unit)}</span>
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
                    <span class="pacom-row-sub" style="display:inline-flex; align-items:center; gap:6px;">${ie("clock",12)} 排程(S) ｜ ${ie("triangle-alert",12)} 告警(!) ｜ 虚线为断流/上周同期</span>
                  </div>
                  <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                    <label style="display:inline-flex; align-items:center; gap:6px; font-size:12px; color:var(--pacom-text-secondary); cursor:pointer;">
                      <span>对比上周同期</span>
                      <button type="button" class="pacom-switch" role="switch" aria-checked="${U}" data-ts-compare="1" aria-label="叠加对比上周同期曲线">
                        <span class="pacom-switch-thumb"></span>
                      </button>
                    </label>
                    <select class="pacom-select" name="tsInterval" data-ts-interval aria-label="采样粒度" style="height:28px; font-size:12px;">
                      <option value="15m" ${R==="15m"?"selected":""}>15 分钟</option>
                      <option value="1h" ${R==="1h"?"selected":""}>1 小时</option>
                      <option value="1d" ${R==="1d"?"selected":""}>1 天</option>
                    </select>
                    <div class="pacom-tabs">
                      <button class="pacom-tab" aria-selected="${V==="grouped"}" data-ts-mode="grouped">按单位分组</button>
                      <button class="pacom-tab" aria-selected="${V==="shared"}" data-ts-mode="shared">单图叠合</button>
                    </div>
                    <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-ts-share="1">复制分享链接</button>
                  </div>
                </div>
                ${Ks(_e,V,U)}
              </div>
            </div>`:E?`
              <div class="pacom-content-page" style="padding:24px 4px;">
                <div class="pacom-alert-banner">分析报表加载失败：${a(E)}</div>
              </div>`:A?`
            <div class="pacom-content-page" style="padding:6px 4px 28px;">
              <div class="pacom-kpi-strip" role="region" aria-label="核心统计指标">
                ${A.kpis.map(P=>{const f=Hs(P.value,P.unit);return`
                      <div class="pacom-kpi-cell" title="${a(f.title)}">
                        <span class="pacom-kpi-label">${a(P.label)}</span>
                        <div class="pacom-kpi-value">
                          <span>${a(f.value)}</span>
                          ${f.unit?`<span class="pacom-kpi-unit">${a(f.unit)}</span>`:""}
                        </div>
                        <span class="pacom-kpi-delta">${a(P.delta??"")}</span>
                      </div>`}).join("")}
              </div>

              <section class="pacom-section">
                <div class="pacom-section-head">
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    <h2 class="pacom-section-title">${a(x?.label??"趋势")}趋势（${a(A.unit)}）</h2>
                    ${c?"":'<span class="pacom-badge pacom-badge--online">数据完整度 99.4%</span>'}
                    <span class="pacom-row-sub">口径：${a(be)} ｜ 更新于 ${a(A.updatedAt.slice(5,16).replace("T"," "))}</span>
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
                      ${Q.length>0?`关注：${Q.map(P=>a(P.zoneName)).join("、")} 指标偏高，建议前往场景优化启停时段。`:c?"":`${a(x?.desc??"空间运行洞察")} ｜ ${a(Ee.summary)}`}
                    </span>
                    <button class="pacom-btn pacom-btn--ghost" style="height:26px; padding:0 8px; font-size:12px;" data-go-strategy="1">去场景优化 →</button>
                  </div>
                  ${ge==="chart"?A.series.length?Ws(A,ue&&!c):"<p>当前期间暂无趋势记录</p>":`
                      <div class="pacom-table-wrap">
                        <table class="pacom-table">
                          <thead>
                            <tr>
                              <th>统计时段</th>
                              <th>实测值（${a(A.unit)}）</th>
                              <th>基线参考</th>
                              <th>状态</th>
                            </tr>
                          </thead>
                          <tbody>
                            ${A.series.map(P=>{const f=typeof P.baseline=="number"&&P.value>P.baseline*1.08;return`
                                  <tr>
                                    <td><strong>${a(P.label)}</strong></td>
                                    <td>${P.value.toLocaleString("en-US")}</td>
                                    <td>${P.baseline!==void 0?P.baseline.toLocaleString("en-US"):"-"}</td>
                                    <td><span class="pacom-badge ${P.baseline===void 0?"pacom-badge--neutral":f?"pacom-badge--warning":"pacom-badge--online"}">${P.baseline===void 0?"无基线":f?"超基线":"正常"}</span></td>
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
                    <span class="pacom-row-sub">${A.zoneBreakdown.length} 个功能区</span>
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
                          ${A.zoneBreakdown.map(P=>{const f=Math.max(0,Math.round(P.value/Ke*100));return`
                                <tr>
                                  <td style="font-weight:500;">${a(P.zoneName.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</td>
                                  <td style="width:140px;">
                                    <div style="height:6px; border-radius:999px; background:var(--pacom-surface-recessed); overflow:hidden;">
                                      <div style="width:${f}%; height:100%; border-radius:999px; background:${P.status==="warning"?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"};"></div>
                                    </div>
                                  </td>
                                  <td><strong>${P.value.toLocaleString("en-US")}</strong> <span class="pacom-row-sub">${a(P.unit)}</span></td>
                                  <td>
                                    <span class="pacom-badge ${P.status==="warning"?"pacom-badge--warning":"pacom-badge--online"}">
                                      ${P.status==="warning"?"偏高关注":"正常"}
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
                    <h2 class="pacom-section-title">${xe?`${a(pe?.name??"当前范围")} 空间对照预览`:c?"报表范围":je==="energy"&&we==="load"?"峰谷负荷分布（Load Profile）":Ee.title}</h2>
                    ${!c&&!xe&&je==="energy"?`
                        <div class="pacom-tabs">
                          <button class="pacom-tab" aria-selected="${we==="breakdown"}" data-energy-right="breakdown">分项构成</button>
                          <button class="pacom-tab" aria-selected="${we==="load"}" data-energy-right="load">峰谷负荷</button>
                        </div>`:`<span class="pacom-row-sub">${xe?"与首页状态独立":c?"":"当前周期结构占比"}</span>`}
                  </div>
                  <div class="pacom-card" style="flex:1; justify-content:center; gap:14px;">
                    ${xe?pe?.plan?.imageUrl?`<img class="pacom-plan-img" src="${a(pe.plan.imageUrl)}" alt="${a(pe.name)} 平面图预览" style="max-height:240px; margin:0 auto;" />`:'<div class="pacom-empty-state"><strong>当前范围暂无平面图</strong><span>该楼层尚未上传平面图或当前选择为汇总范围。</span></div>':c?`<strong>${a(be)}</strong><span class="pacom-row-sub">已返回 ${A.series.length} 个统计时段、${A.zoneBreakdown.length} 个功能区。分项节能与舒适带数据尚未接入。</span>`:`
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
                        ${(je==="energy"&&we==="load"?Vs:Ee.items).map(P=>`
                            <div style="display:flex; flex-direction:column; gap:6px;">
                              <div style="display:flex; justify-content:space-between; align-items:center; font-size:13px;">
                                <span style="font-weight:500; color:var(--pacom-text-primary);">${P.name}</span>
                                <span class="pacom-row-sub">${P.detail} ｜ <strong style="color:var(--pacom-text-primary);">${P.pct}%</strong></span>
                              </div>
                              <div style="height:7px; border-radius:999px; background:var(--pacom-surface-recessed); overflow:hidden;">
                                <div style="width:${Math.min(100,P.pct)}%; height:100%; border-radius:999px; background:${P.color};"></div>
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
    `,Wa(e,{onToggle:()=>{C=!C,ye(),C&&e.querySelector("[data-global-space-search]")?.focus()},onSearch:P=>{ee=P,ye();const f=e.querySelector("[data-global-space-search]");f&&(f.focus(),f.setSelectionRange(P.length,P.length))},onPick:P=>{const f=B(P);te=f.scope,Se=f.scopeId,be=f.scopeLabel,N=f.floorIds,C=!1,Re=null,ne(!1),lt()}}),e.querySelectorAll("[data-cat]").forEach(P=>{P.addEventListener("click",()=>{u=P.dataset.cat??"energy",me="",u==="timeseries"?ye():lt()})}),e.querySelector("[data-range-select]")?.addEventListener("change",P=>{h=P.currentTarget.value??"7d",lt()}),e.querySelector("[data-custom-start]")?.addEventListener("change",P=>{w=P.currentTarget.value}),e.querySelector("[data-custom-end]")?.addEventListener("change",P=>{S=P.currentTarget.value}),e.querySelectorAll("[data-chart-mode]").forEach(P=>{P.addEventListener("click",()=>{ge=P.dataset.chartMode??"chart",ye()})}),e.querySelector("[data-toggle-events]")?.addEventListener("click",()=>{ue=!ue,ye()}),e.querySelectorAll("[data-energy-right]").forEach(P=>{P.addEventListener("click",()=>{we=P.dataset.energyRight??"breakdown",ye()})}),e.querySelector("[data-export-csv]")?.addEventListener("click",()=>{Je?!c&&!re&&_e.length>0&&Xs(_e):fe&&A&&Ys(A)}),e.querySelector("[data-toggle-canvas]")?.addEventListener("click",()=>{xe=!xe,ye()}),e.querySelector("[data-go-strategy]")?.addEventListener("click",()=>{window.location.hash="#scenes"}),e.querySelectorAll("[data-ts-expand]").forEach(P=>{P.addEventListener("click",()=>{const f=P.dataset.tsExpand;f&&(Ce.has(f)?Ce.delete(f):Ce.add(f),ye())})}),e.querySelectorAll("[data-ts-point]").forEach(P=>{P.addEventListener("change",()=>{const f=P.dataset.tsPoint;f&&(P.checked?ve.add(f):ve.delete(f),me="",ye())})}),e.querySelectorAll("[data-ts-mode]").forEach(P=>{P.addEventListener("click",()=>{V=P.dataset.tsMode??"grouped",ye()})}),e.querySelector("[data-ts-interval]")?.addEventListener("change",P=>{R=P.currentTarget.value??"1h",ye()}),e.querySelector("[data-ts-compare]")?.addEventListener("click",()=>{U=!U,ye()}),e.querySelector("[data-ts-share]")?.addEventListener("click",()=>{const f=`#analysis?tab=timeseries&points=${encodeURIComponent(Array.from(ve).join(","))}&mode=${V}&interval=${R}`,D=`${window.location.origin}${window.location.pathname}${f}`;navigator.clipboard?.writeText&&navigator.clipboard.writeText(D).catch(()=>{}),window.history.replaceState(null,"",f),me=`已复制分享链接（含 ${ve.size} 个测点、${V==="grouped"?"按单位分组":"单图叠合"}、${R} 粒度）。`,ye()}),e.querySelectorAll("[data-load-fav]").forEach(P=>{P.addEventListener("click",()=>{const f=Te.find(D=>D.id===P.dataset.loadFav);f&&(ve.clear(),f.pointIds.forEach(D=>{ve.add(D);const Z=D.split(":")[0];Z&&Ce.add(Z)}),V=f.mode,R=f.interval,me=`已加载收藏视图「${f.name}」。`,ye())})}),e.querySelector("[data-save-fav]")?.addEventListener("click",()=>{if(ve.size===0)return;const P=`自定义对比 #${Te.length+1}（${ve.size} 测点）`;Te.push({id:`fav-${Date.now()}`,name:P,pointIds:Array.from(ve),mode:V,interval:R}),me=`已保存当前时序配置为「${P}」。`,ye()})}await lt()}function Zo(e){return e.connectivity==="unknown"||!e.hardwareBinding&&e.connectivity!=="offline"}function Go(e){const t=e.listSearch.trim().toLowerCase();return e.floorDevices.filter(n=>{const o=e.listStatusFilter;if((o==="online"||o==="offline")&&n.connectivity!==o||o==="waiting"&&!Zo(n)||o==="unverified"&&n.physicalInstalled||e.listCategoryFilter!=="all"&&n.category!==e.listCategoryFilter)return!1;const l=n.hardwareBinding;return[n.name,e.getZoneLabel(n.logicalZoneId),l?.protocol,l?.networkAddress,l?.portOrChannel].some(p=>p?.toLowerCase().includes(t))})}function Qs(e,t,n){if(t.mode!==n||t.requestId!==e.requestId||t.kind!==e.kind||t.objectId!==e.objectId||!Array.isArray(t.results))throw new Error("回执与请求不匹配");const o=e.kind==="connection_probe"?[e.objectId]:e.deviceIds;if(new Map(t.results.map(m=>[m.targetId,m])).size!==t.results.length||t.results.some(m=>!o.includes(m.targetId)||!Number.isFinite(Date.parse(m.recordedAt))||!["queued","confirmed","failed"].includes(m.status)))throw new Error("回执目标或时间无效");const p=t.results.filter(m=>m.status==="confirmed").length,r=t.results.filter(m=>m.status==="failed").length;return{confirmed:p,failed:r,waiting:o.length-p-r,total:o.length}}function Ko(e,t){const n=new Set(t.map(r=>r.id)),o=new Map;let l=0;for(const{matchedFloorId:r}of e)!r||!n.has(r)?l++:o.set(r,(o.get(r)??0)+1);const p=new Set([...o].filter(([,r])=>r>1).map(([r])=>r));return{ready:e.length>0&&!l&&!p.size&&e.every(r=>!r.file.type||r.file.type.startsWith("image/")),counts:o,duplicates:p,missing:l}}function Ra(e,t,n){return e.filter(o=>!n.allowedProjectIds.includes(o.projectId)||o.buildingId&&!n.allowedBuildingIds.includes(o.buildingId)||o.floorId&&!n.allowedFloorIds.includes(o.floorId)?!1:t.level==="all-projects"?!0:o.projectId!==t.projectId?!1:t.level==="project"?!0:o.buildingId===t.buildingId&&(t.level==="building"||o.floorId===t.floorId))}function Rn(e){return e.status==="degraded"||e.status==="disconnected"}function el(e,t){if(!t)return e.name;const n=e.name.split(/\s+/),o=t.toUpperCase();return n.length>1&&(n[0]?.toUpperCase()===o||n[0]?.toUpperCase().endsWith(o)&&/^[A-Z]\d+F$/i.test(n[0]))?n.slice(1).join(" "):e.name}function pa(e,t,n=""){if(t?.level==="all-projects"&&e.projects.length>1)return t;const o=t&&t.level!=="all-projects"?t.projectId:n,l=e.projects.find(p=>p.id===o)??e.projects.find(p=>p.id===n)??e.projects[0];if(!l)return{level:"all-projects"};if(t?.level==="building"||t?.level==="floor"){const p=e.buildings.find(r=>r.id===t.buildingId&&r.projectId===t.projectId&&r.projectId===l.id);if(p)return t.level==="floor"&&e.floors.some(r=>r.id===t.floorId&&r.buildingId===p.id)?t:{level:"building",projectId:l.id,buildingId:p.id}}return{level:"project",projectId:l.id}}function Pn(e,t){return e.buildings.filter(n=>t.level==="all-projects"||n.projectId===t.projectId&&(t.level==="project"||n.id===t.buildingId))}function fa(e,t,n=!1){const o=e.floors.find(r=>r.id===t);if(!o)return"";const l=e.buildings.find(r=>r.id===o.buildingId),p=n&&e.projects.find(r=>r.id===l?.projectId);return[p&&p.name,l?.name,o.name].filter(Boolean).join(" / ")}function Yo(e,t){const n=e.viewScope.level==="all-projects"&&e.tree.projects.find(o=>o.id===t.projectId);return[n&&n.name,t.name].filter(Boolean).join(" / ")}function tl(e,t){const n=t==="device"?"新增设备":"新建分组",o=Pn(e.tree,e.viewScope).map(l=>{const p=e.sortedBuildingFloors(l.id).reverse();return p.length?`<optgroup label="${a(Yo(e,l))}">
      ${p.map(r=>`<option value="${a(r.id)}">${a(l.name+" / "+r.name)}</option>`).join("")}
    </optgroup>`:""}).join("");return`<dialog class="dep-modal-scrim" data-modal-scrim aria-label="${n}">
    <form class="dep-modal-card dep-modal-card--sm" data-target-floor-form>
      <div class="dep-modal-head">
        <h3 class="dep-modal-title">${n}</h3>
        <button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${ie("x",16)}</button>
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
  </dialog>`}function al(e,t){const n=Pn(e.tree,e.viewScope),o=e.activeNav==="device_marking"?"选择楼层，在对应图纸上标记设备。":e.activeNav==="device_groups"?"选择楼层，查看设备分组。":"选择楼层，查看设备网络和同步状态。";function l(p){const r=e.buildingDevicesByFloor.get(p.id)??[];if(e.activeNav==="device_groups"){const m=t.get(p.id);return m===void 0?"分组信息未提供":`${m} 个分组`}if(e.activeNav==="device_network"){const m=r.filter($=>$.category==="gateway").length;return r.length?`${m} 网关 · ${r.length-m} 末端`:"暂无设备"}return p.plan?r.length?`${r.filter(m=>m.planPoint).length} / ${r.length} 台已标记`:"已传图 · 暂无设备":"待上传楼层图"}return`<section class="dep-floor-directory" aria-label="按楼宇选择楼层"><h3>选择楼层</h3><p class="pacom-row-sub">${o}</p>
    ${n.map(p=>{const r=e.sortedBuildingFloors(p.id).reverse();return`<section class="dep-directory-building"><header><h4>${a(Yo(e,p))}</h4><span>${r.length} 个楼层</span></header>
        ${r.length?`<div class="dep-directory-floors">${r.map(m=>{const $=l(m);return`<button type="button" data-deploy-floor="${a(m.id)}" aria-label="${a(fa(e.tree,m.id,!0))}，${a($)}">
            <strong>${a(m.name)}</strong><small>${a($)}</small></button>`}).join("")}</div>`:'<p class="pacom-row-sub">尚无可用楼层</p>'}</section>`}).join("")}
    ${n.length?"":'<p class="pacom-empty-state">当前范围尚无可用楼宇</p>'}</section>`}const nl={};function Xo(e,t,n){const o=(l,p)=>`<button type="button" data-rail-scroll="${l}" aria-label="${p}">${ie("chevron-down",12)}</button>`;return`<nav class="dep-floor-rail" aria-label="楼层选择器">${o("up","向上滚动楼层")}<div class="dep-rail-scroll"><div class="dep-rail-list" role="group" aria-label="选择楼层"><span class="dep-rail-slider" aria-hidden="true"></span>${e.map(l=>`<button type="button" data-${n}="${a(l.id)}" data-rail-pick aria-label="${a(l.name)}" aria-pressed="${l.id===t}" tabindex="${l.id===t?0:-1}">${a(l.name.replace(/^(\d+)F$/i,"$1"))}</button>`).join("")}</div></div>${o("down","向下滚动楼层")}</nav>`}function ol(e){const t=e.location;if(!t||!Number.isFinite(t.lng)||!Number.isFinite(t.lat)||Math.abs(t.lng)>180||Math.abs(t.lat)>90)return null;const n=t.crs==="GCJ02"?"GCJ02":"WGS84";return`${t.lng.toFixed(6)}, ${t.lat.toFixed(6)} (${n})`}function sl(e,t){const n=e.location;if(!n||!Number.isFinite(n.lng)||!Number.isFinite(n.lat)||Math.abs(n.lng)>180||Math.abs(n.lat)>90)return null;const o=(nl?.VITE_EXTERNAL_MAP_BASE_URL??"").trim();if(!o)return null;const l=n.crs==="GCJ02"?"GCJ02":"WGS84";if(o.includes("{lng}")||o.includes("{lat}"))return o.replaceAll("{lng}",encodeURIComponent(String(n.lng))).replaceAll("{lat}",encodeURIComponent(String(n.lat))).replaceAll("{name}",encodeURIComponent(e.name)).replaceAll("{crs}",encodeURIComponent(l));const p=o.includes("?")?"&":"?",r=new URLSearchParams({lng:String(n.lng),lat:String(n.lat),name:e.name,crs:l});return`${o}${p}${r}`}function jo(e,t,n=1){if(!e.naturalWidth||!e.naturalHeight||!t.clientHeight||!t.clientWidth)return;const o=.85*n*Math.min(t.clientWidth/e.naturalWidth,t.clientHeight/e.naturalHeight);e.style.width=`${e.naturalWidth*o}px`,e.style.height="auto",e.dataset.fitReady="true"}function ll(e,t){const n=e.querySelector("[data-spatial-tree]"),o=n?.querySelector(".dep-tree-scene"),l=o?.querySelector("svg.dep-tree-edges"),p=e.querySelector(".dep-floor-workbench"),r=e.querySelector('[data-role="dep-stage"]'),m=e.querySelector(".dep-floor-rail"),$=m?.querySelector(".dep-rail-scroll"),g=Array.from(m?.querySelectorAll("[data-rail-pick]")??[]),u=g.find(ae=>ae.getAttribute("aria-pressed")==="true"),h=m?.querySelector(".dep-rail-slider");if(!o&&!p&&!r&&!m)return()=>{};h&&t.sliderY!==void 0&&(h.style.transition="none",h.style.transform=`translateY(${t.sliderY}px)`,h.getBoundingClientRect(),h.style.transition="");function w(){if(!o||!l)return;o.style.zoom=String(t.projectZoom);const ae=o.querySelector(".dep-tree-root");if(!ae)return;const te=o.getBoundingClientRect(),C=ae.getBoundingClientRect(),ee=t.projectZoom,Se=e.querySelector("[data-tree-zoom-label]");Se&&(Se.textContent=`${Math.round(100*ee)}%`);const be=Array.from(o.querySelectorAll(".dep-project-building-card")).map(N=>{const ge=N.getBoundingClientRect(),ue=C.right<ge.left,we=((ue?C.right:C.left+C.width/2)-te.left)/ee,xe=((ue?C.top+C.height/2:C.bottom)-te.top)/ee,Be=((ue?ge.left:ge.left+ge.width/2)-te.left)/ee,Re=((ue?ge.top+ge.height/2:ge.top)-te.top)/ee;return`<path d="${ue?`M${we} ${xe} H${(we+Be)/2} V${Re} H${Be}`:`M${we} ${xe} V${(xe+Re)/2} H${Be} V${Re}`}" class="${N.querySelector("[data-drill-building]")?.dataset.drillBuilding===t.activeBuilding?"is-active":""}"/>`}).join("");l.innerHTML!==be&&(l.innerHTML=be)}function S(){if(w(),u&&h&&(t.sliderY=u.offsetTop+(u.offsetHeight-32)/2,h.style.transform=`translateY(${t.sliderY}px)`),p){p.classList.toggle("is-detail-closed",!t.detail);const te=p.querySelector(".dep-fit-area");te&&p.querySelectorAll(".dep-zone-image img,.dep-boundary-map img").forEach(C=>jo(C,te,t.floorZoom))}const ae=r?.querySelector(".pacom-plan-img");ae&&r&&jo(ae,r)}function y(ae){if(!$)return;const te=$.getBoundingClientRect(),C=ae.getBoundingClientRect();C.top<te.top?$.scrollTop+=C.top-te.top:C.bottom>te.bottom&&($.scrollTop+=C.bottom-te.bottom)}m?.addEventListener("keydown",ae=>{if(!(ae.target instanceof HTMLButtonElement))return;const te=g.indexOf(ae.target);if(te<0)return;const C={ArrowUp:te-1,ArrowDown:te+1,Home:0,End:g.length-1}[ae.key];if(C===void 0)return;ae.preventDefault();const ee=g[Math.max(0,Math.min(C,g.length-1))];g.forEach(Se=>{Se.tabIndex=Se===ee?0:-1}),ee.focus({preventScroll:!0}),y(ee)}),m?.querySelectorAll("[data-rail-scroll]").forEach(ae=>ae.onclick=()=>$?.scrollBy({top:(ae.dataset.railScroll==="up"?-1:1)*Math.max(44,($?.clientHeight??88)-44),behavior:"smooth"})),e.querySelectorAll("[data-spatial-zoom]").forEach(ae=>ae.onclick=()=>{const te=o?"projectZoom":"floorZoom";t[te]=ae.dataset.spatialZoom==="reset"?1:Math.min(3,Math.max(.4,Math.round((t[te]+Number(ae.dataset.spatialZoom))*10)/10)),ae.dataset.spatialZoom==="reset"&&n&&n.scrollTo(0,0),S()});const I=p?.querySelector("[data-floor-inspector]"),b=()=>{I&&(I.textContent=t.detail?"收起详情":"展开详情",I.setAttribute("aria-expanded",String(t.detail)))};I&&(I.onclick=()=>{t.detail=!t.detail,b(),S()},b());const c=new ResizeObserver(S);[o,p,p?.querySelector(".dep-fit-area"),r,$].forEach(ae=>{ae&&c.observe(ae)});const B=new MutationObserver(()=>S());return p&&B.observe(p,{childList:!0,subtree:!0}),e.addEventListener("load",S,!0),n?.addEventListener("focusin",ae=>{const te=ae.target.closest(".dep-project-building-card");te&&(t.activeBuilding=te.querySelector("[data-drill-building]")?.dataset.drillBuilding),w()}),S(),u&&y(u),n?.scrollTo(t.scrollLeft??0,t.scrollTop??0),()=>{n&&(t.scrollLeft=n.scrollLeft,t.scrollTop=n.scrollTop),c.disconnect(),B.disconnect(),e.removeEventListener("load",S,!0)}}function Jo(){return`<div class="dep-spatial-tools" aria-label="画布工具"><button type="button" data-spatial-zoom="reset" aria-label="复位视角">${ie("rotate-ccw",16)}</button><i aria-hidden="true"></i><button type="button" data-spatial-zoom="0.2" aria-label="放大">${ie("plus",16)}</button><button type="button" data-spatial-zoom="-0.2" aria-label="缩小">${ie("minus",16)}</button></div>`}function il(e){return{spatial:!!(e.createProject&&e.upsertBuilding&&e.upsertFloor&&e.upsertZone),createBuilding:!!e.createBuildingWithFloors,createDevice:!!e.createDeploymentDevice,manageDevice:!!(e.updateDeploymentDevice&&e.deleteDeploymentDevice),lightMarkers:!!(e.addLightMarker&&e.deleteLightMarker),meshRoles:!!e.updateMeshRole,edgeSync:!!e.syncEdgeGateway,deviceParams:!!e.saveDeviceParams,deviceGroups:!!(e.upsertDeviceGroup&&e.deleteDeviceGroup),floorDocs:!!e.attachFloorDoc,manageDocs:!!(e.deleteFloorDoc&&e.updateFloorDocCategory),manageConnections:!!(e.upsertConnection&&e.deleteConnection),restartEdge:!!e.restartEdgeService,stageSnapshot:!!e.saveDeliveryStageSnapshot,signOffDelivery:!!e.signOffDeliveryBatch,rejectDelivery:!!e.rejectDeliveryBatch,deferredFloors:!!e.toggleFloorDeferred}}function qt(e){return(e instanceof Error?e.message:String(e)).replace(/^\s*(?:400|401|403|404|409|500)\s+[A-Z_]+:\s*/i,"").trim()}const on={project_config:{title:"项目配置",subtitle:"管理项目、楼宇、楼层图和功能区。",granularity:"project"},device_marking:{title:"设备标记",subtitle:"在楼层图上标记设备、灯点和回路，核对安装位置。",granularity:"floor"},device_list:{title:"设备清单",subtitle:"查看当前范围的设备、绑定关系和在线状态。",granularity:"floor"},device_groups:{title:"设备分组",subtitle:"维护端侧蓝牙 Mesh 自治联动组与云端业务分组，支持成员编排与群组试控。",granularity:"floor"},device_network:{title:"设备网络",subtitle:"查看无线蓝牙 Mesh 通信树与业务供能流向，执行网络体检与边缘网关同步。",granularity:"floor"},connections:{title:"系统接入",subtitle:"查看范围内的接入通道、端点和点位映射。",granularity:"floor"},acceptance:{title:"配置进度",subtitle:"核对本期楼层、待处理事项与交付记录。",granularity:"floor"}},Dn={pending:{label:"待测通",cls:"pacom-badge--neutral"},connected:{label:"已连通",cls:"pacom-badge--online"},degraded:{label:"通信降级",cls:"pacom-badge--warning"},disconnected:{label:"已断开",cls:"pacom-badge--critical"}},dn={gateway:"网关 / 适配器",lighting:"照明回路",hvac:"暖通空调",sensor:"环境传感",meter:"智能电表"},Pa={lab:"实验区",office:"办公区",meeting:"会议室",corridor:"走廊 / 公区",utility:"机房 / 后勤",outdoor:"露台 / 活动区"},eo=[{key:"sensor",label:"智能传感器",category:"sensor",defaultProxy:!0,defaultRelay:!1,hint:"建议每层启用 2–3 个 Proxy，空旷 20–30m 按需开 Relay"},{key:"panel_3",label:"三控开关面板",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"建议关闭 Proxy/Relay 防止广播干扰，自动生成回路灯点"},{key:"driver",label:"调光驱动器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"支持亮度调光，自动生成 1 个回路灯点"},{key:"breaker",label:"智能断路器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"用于非调光照明回路改造"},{key:"adapter",label:"蓝牙适配器",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"Mesh 网络收发中心，默认关闭 Proxy/Relay"},{key:"gateway",label:"边缘网关",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"承载云边同步与本地自治"},{key:"repeater",label:"纯中继器",category:"gateway",defaultProxy:!1,defaultRelay:!0,hint:"混凝土墙 / 拐角弱信号区专用中继，默认开启 Relay"},{key:"hvac",label:"空调内机",category:"hvac",defaultProxy:!1,defaultRelay:!1,hint:"经空调网关有线接入，不加入蓝牙 Mesh"},{key:"meter",label:"智能电表",category:"meter",defaultProxy:!1,defaultRelay:!1,hint:"经 485 / 通讯管理机有线接入"}],Qo=[{key:"lab_std",label:"标准实验层",items:[{suffix:"东侧实验区",category:"lab"},{suffix:"西侧实验区",category:"lab"},{suffix:"核心走廊与管井",category:"corridor"}]},{key:"office_std",label:"标准办公层",items:[{suffix:"开放办公区",category:"office"},{suffix:"会议室",category:"meeting"},{suffix:"公共走廊与茶水区",category:"corridor"}]},{key:"lobby_1f",label:"首层大堂",items:[{suffix:"入口大堂与展厅",category:"corridor"},{suffix:"配电与后勤机房",category:"utility"}]},{key:"roof_plant",label:"屋面设备层",items:[{suffix:"空调主机区",category:"utility"},{suffix:"水泵与排风设备区",category:"utility"}]}],to=["bacnet_ip","modbus_tcp","modbus_rtu","knx","mqtt","dali"],rl=new Set(["bacnet_ip","modbus_tcp","modbus_rtu","knx"]);function ga(e){return!(e.category==="hvac"||e.category==="meter"||e.category!=="gateway"&&e.hardwareBinding&&rl.has(e.hardwareBinding.protocol))}function es(e){return`mesh-${e.replace(/[^a-z0-9]/gi,"").slice(-4).toLowerCase()||"01"}`}function un(e,t){return e==="online"?{label:"在线",cls:"pacom-badge--online",dot:"pacom-dot--online"}:e==="degraded"?{label:"信号降级",cls:"pacom-badge--warning",dot:"pacom-dot--warning"}:e==="unknown"||!t?{label:"待入网",cls:"pacom-badge--neutral",dot:"pacom-dot--offline"}:{label:"离线",cls:"pacom-badge--critical",dot:"pacom-dot--critical"}}function En(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面")||t.includes("屋顶")||t.includes("天面"))return 999;const n=t.match(/(-?\d+)/);if(!n)return 0;const o=Number(n[1]);return t.startsWith("B")||t.includes("地下")||t.includes("负")?-Math.abs(o):o}const Eo={一:1,二:2,三:3,四:4,五:5,六:6,七:7,八:8,九:9,十:10,十一:11,十二:12,十三:13,十四:14,十五:15,十六:16,十七:17,十八:18,十九:19,二十:20,二十一:21,二十二:22,二十三:23,二十四:24,二十五:25},ao={mesh_auto:["灯光联动组（传感-面板）","调光器群控组"],cloud_biz:["空调业务组","行政 / 标牌管控组","跨区综合管控组"]},cl=["竣工图纸","回路图纸","点位清单","设备手册","调试记录","其他资料"];function dl(e){const t=e.toLowerCase();return t.endsWith(".xlsx")||t.endsWith(".xls")||t.endsWith(".csv")?"点位清单":t.endsWith(".doc")||t.endsWith(".docx")?"设备手册":t.endsWith(".dwg")||t.endsWith(".dxf")||t.endsWith(".png")||t.endsWith(".jpg")||t.endsWith(".jpeg")||t.endsWith(".webp")?"竣工图纸":t.endsWith(".pdf")?t.includes("手册")||t.includes("维保")?"设备手册":t.includes("回路")?"回路图纸":"竣工图纸":"其他资料"}function xa(e){const n=e.trim().replace(/\.[a-z0-9]{1,6}$/i,""),o=n.toUpperCase();if(/(?:^|[^A-Z0-9])(RF|ROOF)(?:[^A-Z0-9]|$)/.test(o)||/屋面|屋顶|天面/.test(n))return"RF";const l=o.match(/(?:^|[^A-Z0-9])B0*(\d+)F?(?:[^A-Z0-9]|$)/);if(l)return`B${Number(l[1])}`;const p=n.match(/(?:地下|负)(0*\d+|[一二三四五六七八九十]+)(?:层|楼)?/);if(p){const g=/^\d+$/.test(p[1])?Number(p[1]):Eo[p[1]];if(g)return`B${g}`}if(/首层|一层/.test(n))return"1F";const r=o.match(/(?:^|[^A-Z0-9])0*(\d+)F(?:[^A-Z0-9]|$)/);if(r)return`${Number(r[1])}F`;const m=o.match(/(?:^|[^A-Z0-9])F0*(\d+)(?:[^A-Z0-9]|$)/);if(m)return`${Number(m[1])}F`;const $=n.match(/(0*\d+|[一二三四五六七八九十]+)(?:层|楼)/);if($){const g=/^\d+$/.test($[1])?Number($[1]):Eo[$[1]];if(g)return`${g}F`}return null}function ts(e){return new Promise((t,n)=>{const o=new FileReader;o.onload=()=>typeof o.result=="string"?t(o.result):n(new Error("无法读取图片内容")),o.onerror=()=>n(new Error(`读取文件「${e.name}」失败`)),o.readAsDataURL(e)})}async function Ba(e,t=1600,n=.82){if(!e.size||e.type&&!e.type.startsWith("image/"))throw new Error("请选择有效的楼层图或图片文件");const o=await ts(e);return typeof document>"u"?o:new Promise((l,p)=>{const r=new Image;r.onload=()=>{if(!r.naturalWidth||!r.naturalHeight){p(new Error("图片无法解码，请重新选择文件"));return}if(e.size<140*1024){l(o);return}try{const m=Math.min(1,t/Math.max(r.naturalWidth||1,r.naturalHeight||1)),$=Math.max(1,Math.round(r.naturalWidth*m)),g=Math.max(1,Math.round(r.naturalHeight*m)),u=document.createElement("canvas");u.width=$,u.height=g;const h=u.getContext("2d");if(!h){l(o);return}h.drawImage(r,0,0,$,g);const w=u.toDataURL("image/webp",n);l(w.length>0&&w.length<o.length?w:o)}catch{l(o)}},r.onerror=()=>p(new Error("图片无法解码，请移除后重新选择文件")),r.src=o})}function Lo(e){const t=e.name.match(/\b((?:FCU|VAV|AHU|PAU|GW|AP|SW|DM)-\d+)\b/i);if(t?.[1])return t[1].toUpperCase();const n=e.name.replace(/^[A-Z]?\d+F\s*|[A-Z]?RF\s*|[A-Z]?B\d+\s*/i,"").trim()||e.name.trim();return n.length>9?`${n.slice(0,8)}…`:n}function as(e,t,n){return e.status!=="frozen"?!1:!e.deviceCount||e.verifiedCount!==e.deviceCount||!t?!0:t.snapshotSource==="legacy_missing"||!t.configSignature||!t.fttPassedAt||!js(t.devices,e.deviceCount,n)}function pl(e,t){if(t.status!=="frozen")return!1;if(e.buildingDeliveries.some(p=>p.floorId===t.floorId&&p.id!==t.id&&p.status!=="draft"&&p.frozenAt>t.frozenAt)||e.planChangeAlerts[t.floorId]||e.edgeSyncByFloor[t.floorId]?.dirty)return!0;const o=e.deliverySnapshotMetaMap[t.id],l=e.floorCurrentSignatures[t.floorId];return!!(o&&o.snapshotSource!=="legacy_missing"&&l&&o.configSignature!==l)}function ro(e,t){const n=e.floorCurrentSignatures[t];if(!n||e.planChangeAlerts[t]||e.edgeSyncByFloor[t]?.dirty)return null;for(const o of e.buildingDeliveries){if(o.floorId!==t||o.status==="draft")continue;const l=e.deliverySnapshotMetaMap[o.id];if(l&&l.snapshotSource!=="legacy_missing"&&l.devices.length>0&&l.configSignature===n&&(o.status==="delivered"||!as(o,l,e.isDemoMode?"demo":"live")))return{batch:o,status:o.status==="delivered"?"delivered":"frozen"}}return null}function Na(e,t,n){const o=n??e.deliverySnapshotMetaMap[t.id]??null,l=pl(e,t),p=!l&&as(t,o,e.isDemoMode?"demo":"live"),r=t.status==="draft"&&!!(o?.rejectedAt||o?.rejectReason),m=ro(e,t.floorId),$=m?.batch.versionTag??"—";return t.status==="delivered"?{actionLabel:"已交付",badgeLabel:"已交付",badgeCls:"pacom-badge--online",validityLabel:m?.batch.id===t.id?"当前有效（已签收交付）":"历史已交付（后续已有新变更）",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:$}:t.status==="draft"?{actionLabel:r?"已退回整改":"阶段留档",badgeLabel:r?"已退回":"阶段留档",badgeCls:r?"pacom-badge--critical":"pacom-badge--warning",validityLabel:r?"已退回整改（不可签收）":"施工过程留档（不可签收）",superseded:!1,missingEvidence:!1,isRejected:r,canSignOff:!1,latestEffectiveVersion:$}:l?{actionLabel:"已冻结",badgeLabel:"已过期",badgeCls:"pacom-badge--neutral",validityLabel:"已过期（现场已变更或被新版替代）",superseded:!0,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:$}:p?{actionLabel:"已冻结",badgeLabel:"缺证据",badgeCls:"pacom-badge--warning",validityLabel:"缺原始证据或核验不完整（仅限查阅）",superseded:!1,missingEvidence:!0,isRejected:!1,canSignOff:!1,latestEffectiveVersion:$}:{actionLabel:"已冻结",badgeLabel:"待签收",badgeCls:"pacom-badge--accent",validityLabel:"当前有效（待接收方签收）",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!!(o?.configSignature&&e.floorCurrentSignatures[t.floorId]===o.configSignature&&e.session.scope.canReceiveDelivery&&e.session.scope.allowedFloorIds.includes(t.floorId)&&!e.deferredFloorIds.has(t.floorId)),latestEffectiveVersion:$}}function ns(e,t,n){const o=n??Ua(e,t);if(o.deviceLoadState==="forbidden")return{label:"无权查看",cls:"pacom-badge--warning",currentVersionTag:"",curDelivery:null};if(o.deviceLoadState==="error")return{label:"读取失败",cls:"pacom-badge--critical",currentVersionTag:"",curDelivery:null};const l=e.buildingDevicesByFloor.get(t)??(t===e.activeFloorId?e.floorDevices:[]),p=o.deferred?null:ro(e,t),r=o.deferred?"本期不纳入":p?.status==="delivered"?"已交付":p?.status==="frozen"?"待签收":o.readyForFormalFreeze?"可正式冻结":o.planAlert?"换图待核对":l.length>0?!o.fttRecord&&!o.syncDirty&&o.placedCount===l.length&&o.boundVerifiedCount===l.length&&o.onlineCount===l.length?"待执行自检":"实施中":"待配置",m=o.deferred?"pacom-badge--neutral":p?.status==="delivered"||o.readyForFormalFreeze?"pacom-badge--online":p?.status==="frozen"?"pacom-badge--accent":l.length>0?"pacom-badge--warning":"pacom-badge--neutral";return{label:r,cls:m,currentVersionTag:p?.batch.versionTag??"",curDelivery:p}}function Ua(e,t){const n=e.tree.floors.find(B=>B.id===t),o=e.floorDeviceLoadState?.[t],l=o?.state??"loaded",p=o?.message,r=l==="loaded"?e.buildingDevicesByFloor.get(t)??(t===e.activeFloorId?e.floorDevices:[]):[],m=e.deferredFloorIds.has(t),$=!!n?.plan,g=r.filter(B=>!!B.planPoint).length,u=r.filter(B=>B.physicalInstalled&&!!B.hardwareBinding).length,h=r.filter(B=>B.connectivity==="online").length,w=e.edgeSyncByFloor[t]??(t===e.activeFloorId?e.edgeSync:void 0),S=!w||w.dirty||!w.lastSyncedAt,y=e.planChangeAlerts[t]??null,I=ja(n),b=!S&&!y&&!I?e.floorFttRecords[t]??null:null,c=[];return m||(l==="forbidden"?c.push(p||"无权查看本层设备（403）"):l==="error"?c.push(p||"设备列表加载失败"):($||c.push("待上传平面底图"),r.length===0&&c.push("本层尚无登记设备"),r.length>0&&g<r.length&&c.push(`未标记 ${r.length-g} 台`),r.length>0&&u<r.length&&c.push(`待绑定或复核 ${r.length-u} 台`),r.length>0&&h<r.length&&c.push(`待入网或离线 ${r.length-h} 台`),S&&c.push("待同步边缘配置"),y&&c.push("换图后待核对点位"),I&&c.push("管理边界待复核"),n&&e.tree.zones.some(B=>B.floorId===t&&Va(B,n))&&c.push("功能区轮廓待复核"),r.length>0&&!b&&c.push("尚未通过全层自检（FTT）"))),{hasPlan:$,deviceLoadState:l,deviceLoadError:p,deviceCount:r.length,placedCount:g,boundVerifiedCount:u,onlineCount:h,syncDirty:S,planAlert:y,fttRecord:b,deferred:m,blockers:c,readyForFormalFreeze:!m&&l==="loaded"&&r.length>0&&c.length===0}}function ul(e,t){return(e.pointMappings??[]).map(n=>{const o=t.find(r=>r.id===n.deviceId&&r.projectId===e.projectId&&(!e.floorId||r.floorId===e.floorId)),l=o?.telemetry[n.pointKey],p=!!l&&l.value!=null&&Number.isFinite(Date.parse(l.collectedAt));return{deviceId:o?.id??"",deviceName:o?.name??"设备资料不可用",pointName:l?.label??n.pointKey,value:p?`${l.value}${l.unit?" "+l.unit:""}`:"暂无采样",interval:"",lastSeen:p?l.collectedAt:"",quality:p?l.stale?"delayed":"online":"unknown"}})}function Tn(e,t){if(e.managedFloorMode==="selected")return[];const n=new Set(t.map(l=>xa(l.name)??l.name.toUpperCase())),o=[];for(let l=1;l<=e.aboveFloors;l+=1){const p=`${l}F`;n.has(p)||o.push({kind:"above",level:l,name:p})}for(let l=1;l<=e.belowFloors;l+=1){const p=`B${l}`;n.has(p)||o.push({kind:"below",level:-l,name:p})}return e.hasRoof&&!n.has("RF")&&o.push({kind:"roof",level:99,name:"RF"}),o}function ka(e,t){return`<button type="button" class="dep-info-btn" data-dep-info="${a(t)}" aria-label="${a(e)}" aria-expanded="false">${ie("info",14)}</button>`}function La(e,t,n="layers"){return`
    <div class="dep-empty-card dep-first-project">
      <div class="dep-empty-icon">${ie(n,20)}</div>
      <strong class="dep-empty-title">${e?"尚无项目":"暂无可访问的项目"}</strong>
      <span class="pacom-row-sub">${e?"一个项目可以管理园区、整栋楼宇或指定楼层。":"请联系机构管理员开通项目访问权限。"}</span>
      ${e&&t?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-new-proj="1">新建项目</button>':""}
    </div>`}function os(e,t=e.floorDevices){if(!t.length)return'<p class="pacom-empty-state">当前范围没有匹配设备</p>';const n=new Map(e.floorDevices.map(p=>[p.id,p])),o=new Set(t.map(p=>p.category==="gateway"?p.id:p.hardwareBinding?.gatewayId??"")),l=p=>{const r=un(p.connectivity,!!p.hardwareBinding),m=p.hardwareBinding,$=[e.tree.projects.find(g=>g.id===p.projectId)?.name,e.tree.buildings.find(g=>g.id===p.buildingId)?.name,e.tree.floors.find(g=>g.id===p.floorId)?.name].filter(Boolean).join(" / ");return`<button type="button" class="dep-graph-node" data-topo-jump="${a(p.id)}"><strong>${a(p.name)}</strong>${p.category==="gateway"?`<small>${a($)}</small>`:""}<span>${a(e.getZoneLabel(p.logicalZoneId))} · ${a(r.label)}</span><small>${a(m?[m.protocol.toUpperCase(),m.networkAddress,m.portOrChannel].filter(Boolean).join(" / "):"待绑定")}</small></button>`};return`<div class="dep-binding-graph" aria-label="当前设备硬件绑定">${[...o].map(p=>{const r=n.get(p),m=t.filter($=>$.category!=="gateway"&&($.hardwareBinding?.gatewayId??"")===p);return`<div class="dep-graph-branch"><div class="dep-graph-root">${r?l(r):'<span class="dep-unknown-node">上游网关待登记</span>'}</div><ul class="dep-graph-targets">${m.map($=>`<li data-binding-to="${a($.id)}" class="${$.connectivity==="offline"?"is-offline":""}">${l($)}</li>`).join("")}</ul></div>`}).join("")}</div>`}function _n(e,t,n,o){return`<div class="dep-review-switch" role="group" aria-label="${a(e)}">${n.map(([l,p])=>`<button type="button" data-${t}="${a(l)}" aria-pressed="${l===o}">${a(p)}</button>`).join("")}</div>`}function Fo(e,t,n){return e?t?"":`disabled title="${a(n)}"`:'disabled title="当前角色为只读权限"'}function ml(e){const{tree:t,canEdit:n,caps:o,viewScope:l}=e;if(!t.projects.length)return La(n,o.spatial,"plug");const p=Ra(e.connections,l,e.session.scope),r=l.level==="all-projects"?t.projects.length:1,m=r-e.unreadConnectionProjects,$=e.unreadConnectionProjects>0,g=$?`<div class="pacom-alert-banner" role="status">已读取 ${m} / ${r} 个项目的通道。${m?"下方为已读取项目的小计。":"当前无法确定通道和点位数量。"} <button type="button" class="pacom-btn" data-retry-connections>重新读取</button></div>`:"",u=N=>[t.projects.find(ge=>ge.id===N.projectId)?.name,t.buildings.find(ge=>ge.id===N.buildingId)?.name,t.floors.find(ge=>ge.id===N.floorId)?.name].filter(Boolean).join(" / "),h=N=>a(el(N,l.level==="floor"?t.floors.find(ge=>ge.id===N.floorId)?.name:void 0)),w=e.connSearch.trim().toLowerCase(),S=p.filter(N=>(e.connStatusFilter==="all"||(e.connStatusFilter==="attention"?Rn(N):e.connStatusFilter===N.status))&&[N.name,N.protocol,N.endpoint,u(N)].some(ge=>ge.toLowerCase().includes(w))),y=p.filter(Rn),I=S.find(N=>N.id===e.expandedConnId),b=[...e.buildingDevicesByFloor.values()].flat(),c=Fo(n,o.manageConnections,"接入服务尚未提供编辑能力"),B=Fo(n,e.canDiagnose,"诊断服务尚未接通"),ae=N=>{const ge=ul(N,b);return ge.length?ge.map(ue=>`<div class="pacom-setting-row"><div><strong>${a(ue.pointName)}</strong><div>${a(ue.deviceName)} · ${a(ue.value)} · ${a(ue.lastSeen||"暂无采样时间")}${ue.quality==="delayed"?" · 过期":""}</div></div>${ue.deviceId?`<button class="pacom-btn" data-conn-jump-dev="${a(ue.deviceId)}" data-conn-jump-floor="${a(b.find(we=>we.id===ue.deviceId)?.floorId??"")}">定位设备</button>`:""}</div>`).join(""):'<p class="pacom-row-sub">尚无点位映射</p>'},te=N=>`<div class="dep-conn-ops"><button type="button" class="pacom-btn" data-ping-conn="${a(N.id)}" ${B}>测通</button><button class="pacom-btn" data-toggle-conn-row-menu="${a(N.id)}" aria-label="更多通道操作" aria-expanded="${e.connMenuOpenId===N.id}">更多</button>${e.connMenuOpenId===N.id?`<div class="dep-conn-actions"><button class="pacom-btn" data-copy-endpoint="${a(N.id)}" data-endpoint-val="${a(N.endpoint)}">复制端点</button><button class="pacom-btn" data-edit-conn="${a(N.id)}" ${c}>编辑</button><button class="pacom-btn" data-del-conn="${a(N.id)}" ${c}>删除</button></div>`:""}</div>`,C=N=>`<span class="pacom-badge ${Dn[N.status]?.cls}">${Dn[N.status]?.label??"未知"}</span>`,ee=N=>p.reduce((ge,ue)=>ge+ue[N],0),Se=`<div class="pacom-table-wrap dep-conn-table-wrap"><table class="pacom-table"><thead><tr><th>通道</th><th>协议</th><th>端点</th><th>登记点数</th><th>状态</th><th>操作</th></tr></thead><tbody>${S.map(N=>`<tr><td><strong>${h(N)}</strong>${l.level!=="floor"?`<small>${a(u(N))}</small>`:""}</td><td>${a(N.protocol.toUpperCase())}</td><td>${a(N.endpoint)}</td><td>${N.collectedPoints} 采集 / ${N.calculatedPoints} 计算</td><td>${C(N)}</td><td><button class="pacom-btn" data-expand-conn="${a(N.id)}" aria-expanded="${I?.id===N.id}">点位</button>${te(N)}</td></tr>${I?.id===N.id?`<tr class="pacom-table-detail-row"><td colspan="6">${ae(N)}</td></tr>`:""}`).join("")}</tbody></table></div>`,be=`<div class="dep-review-split"><div class="dep-connection-graph">${S.map(N=>{const ge=b.find(ue=>ue.id===N.gatewayId);return`<div class="dep-channel-path" data-channel="${a(N.id)}" data-state="${a(N.status)}"><span class="dep-graph-node ${ge?"":"is-unknown"}">${a(ge?.name??"网关映射待建立")}</span><i></i><button class="dep-graph-node" data-select-topo-conn="${a(N.id)}" aria-pressed="${I?.id===N.id}"><strong>${h(N)}</strong><small>${a(N.protocol.toUpperCase())} · ${a(N.endpoint)}</small>${C(N)}</button><i></i><span class="dep-graph-node ${N.pointMappings?.length?"":"is-unknown"}">${N.pointMappings?.length?`已映射 ${N.pointMappings.length} 个点位`:"点位映射待建立"}</span></div>`}).join("")}</div>${I?`<aside class="dep-review-detail"><button class="pacom-btn dep-close-detail" data-expand-conn="${a(I.id)}" aria-label="关闭通道详情">×</button><h3>${h(I)}</h3><p>${a(u(I))}</p><p>端点　${a(I.endpoint)}</p><p>最近心跳　${a(I.lastHeartbeatAt||"暂无记录")}</p>${ae(I)}${te(I)}${n?"":"<p>只读权限，可查看通道和点位。</p>"}</aside>`:""}</div>`;return`${g}<div class="dep-summary-strip"><span>通道连通 <b>${m?`${p.filter(N=>N.status==="connected").length} / ${p.length}`:"未知"}</b></span><span>登记采集点 <b>${m?ee("collectedPoints"):"未知"}</b></span><span>登记计算点 <b>${m?ee("calculatedPoints"):"未知"}</b></span></div>
    ${y.length?`<div class="dep-issue-line">${y.length} 条连接需检查 <button class="pacom-btn" data-inspect-connection="${a(y[0].id)}">查看异常连接</button></div>`:""}
    <div class="dep-review-toolbar">${_n("接入视图","conn-view",[["list","清单"],["topology","拓扑"]],e.connViewMode)}<input class="pacom-input" type="search" data-conn-search placeholder="搜索通道或端点" aria-label="搜索通道或端点" value="${a(e.connSearch)}"><select class="pacom-select" data-conn-status-filter aria-label="通道状态">${["all","attention","connected","degraded","disconnected","pending"].map(N=>`<option value="${N}" ${e.connStatusFilter===N?"selected":""}>${N==="attention"?"异常（降级或断开）":Dn[N]?.label??"全部状态"}</option>`).join("")}</select></div>
    ${S.length?e.connViewMode==="list"?Se:be:`<div class="pacom-empty-state">${m?$?"已读取的结果中没有匹配通道":"当前范围没有匹配通道":"通道列表暂时不可用"}</div>`}`}function Ta(e){const t=e.viewScope;return Pn(e.tree,t).flatMap(o=>e.sortedBuildingFloors(o.id).slice().reverse()).filter(o=>e.session.scope.allowedFloorIds.includes(o.id)&&(t.level!=="floor"||o.id===t.floorId))}function Mo(e){const t=e.viewScope;return t.level==="all-projects"?"全部授权项目":[e.tree.projects.find(n=>n.id===t.projectId)?.name,t.level!=="project"&&e.tree.buildings.find(n=>n.id===t.buildingId)?.name,t.level==="floor"&&e.tree.floors.find(n=>n.id===t.floorId)?.name].filter(Boolean).join(" / ")}function fl(e){const{tree:t,canEdit:n,caps:o}=e;if(t.projects.length===0)return La(n,o.spatial,"clipboard-check");const l=Ta(e),p=E=>fa(t,E,e.viewScope.level==="all-projects"),r=e.buildingDeliveries.filter(E=>l.some(k=>k.id===E.floorId)),m=new Map(l.map(E=>[E.id,Ua(e,E.id)])),$=l.filter(E=>!m.get(E.id)?.deferred),g=l.length-$.length,u=$.filter(E=>!!E.plan).length,h=$.filter(E=>m.get(E.id)?.deviceLoadState==="loaded"),w=$.length-h.length,S=h.flatMap(E=>e.buildingDevicesByFloor.get(E.id)??[]),y=S.filter(E=>!!E.planPoint).length,I=S.filter(E=>E.connectivity==="online").length,b=S.filter(E=>E.physicalInstalled&&!!E.hardwareBinding).length,c=h.filter(E=>m.get(E.id)?.deviceCount),B=c.filter(E=>e.edgeSyncByFloor[E.id]?.lastSyncedAt&&!e.edgeSyncByFloor[E.id]?.dirty).length,ae=c.filter(E=>!!m.get(E.id)?.fttRecord).length,te=h.filter(E=>!m.get(E.id)?.deviceCount),C=`${c.length} 层已有登记设备 · ${te.length} 层待登记`,ee=w?[h.length?`已读 ${h.length} 层中，${C}`:"设备登记状态待核实",`${w} 层读取失败/无权`].join(" · "):C,Se=new Map(l.map(E=>[E.id,ns(e,E.id,m.get(E.id))])),be=$.filter(E=>Se.get(E.id)?.curDelivery?.status==="delivered").length,N=$.filter(E=>Se.get(E.id)?.curDelivery?.status==="frozen").length,ge=$.filter(E=>m.get(E.id)?.readyForFormalFreeze&&!Se.get(E.id)?.curDelivery).length,ue=[];ge>0&&ue.push(`待冻结 ${ge} 层`),N>0&&ue.push(`待签收 ${N} 层`),be>0&&ue.push(`已交付 ${be} 层`);const we=e.acceptanceFilter,xe=we==="active"?c:we==="pending"?te:l,Be=[["底图",u,$.length,"层"],["设备标记",y,S.length,"台"],["现场核验",b,S.length,"台"],["设备在线",I,S.length,"台"],["边缘同步",B,c.length,"层"],["全层自检",ae,c.length,"层"],["签收交付",be,$.length,"层"]],Re=c.flatMap(E=>(e.buildingDevicesByFloor.get(E.id)??[]).flatMap(k=>{const W=k.planPoint?!k.hardwareBinding||!k.physicalInstalled?"待绑定或复核":k.connectivity!=="online"?"待恢复连接":"":"待标记";return W?[{floor:E,device:k,problem:W}]:[]})),Me=c.find(E=>!Se.get(E.id)?.curDelivery)??c.find(E=>Se.get(E.id)?.curDelivery?.status==="frozen")??$[0],Fe=()=>{if(!Me)return"";const E=a(Me.id),k=(Ce,Te)=>`<div class="dep-issue-line"><span>下一步 · ${a(p(Me.id))}</span><button class="pacom-btn pacom-btn--primary" ${Te}>${a(Ce)}</button></div>`,W=m.get(Me.id),K=Se.get(Me.id)?.curDelivery;if(W.deviceLoadState!=="loaded")return W.deviceLoadState==="forbidden"?'<p class="pacom-row-sub">当前账号无权读取设备，请联系项目管理员。</p>':k("重新读取设备",'data-refresh-dep="1"');if(K?.status==="delivered")return"";if(K)return k("查看交付快照",`data-open-snapshot="${a(K.batch.id)}"`);if(!n)return"";if(!W.hasPlan||W.blockers.some(Ce=>Ce.includes("边界")||Ce.includes("轮廓")))return k("查看楼层配置",`data-matrix-nav="project_config" data-matrix-floor="${E}"`);if(W.planAlert)return k("核对换图点位",`data-matrix-nav="device_marking" data-matrix-floor="${E}"`);const ve=Re.find(Ce=>Ce.floor.id===Me.id);return ve?k(`处理 ${ve.device.name}`,`data-matrix-nav="device_marking" data-matrix-floor="${E}" data-matrix-device="${a(ve.device.id)}"`):W.deviceCount?W.syncDirty?k("检查边缘同步",`data-matrix-nav="device_network" data-matrix-floor="${E}"`):!W.fttRecord&&e.canDiagnose?k("执行全层自检",`data-floor-ftt="${E}"`):W.readyForFormalFreeze?k("冻结本层基线",`data-open-freeze-floor="${E}"`):"":k("登记设备",`data-matrix-nav="device_marking" data-matrix-floor="${E}"`)},re=e.batchFttResult&&l.some(E=>E.id===e.batchFttResult?.floorId)&&!e.planChangeAlerts[e.batchFttResult.floorId]&&!e.edgeSyncByFloor[e.batchFttResult.floorId]?.dirty&&(e.batchFttResult.failed>0||e.floorFttRecords[e.batchFttResult.floorId])?e.batchFttResult:null;return`
    <div class="dep-review-toolbar"><span class="dep-range-summary">${new Set(l.map(E=>E.buildingId)).size} 栋楼宇 · ${l.length} 个楼层</span>${_n("配置进度视图","progress-view",[["checks","配置进度"],["history","交付与签收"]],e.progressView)}</div>
    ${e.progressView==="checks"?`
    <div class="dep-progress-card"><h3>本期部署进度</h3><p class="pacom-row-sub">本期纳入 ${$.length} 层 · 暂缓 ${g} 层 · ${ee}</p>
    <div class="dep-progress-steps">${Be.map(([E,k,W,K])=>{const ve=w>0&&E!=="底图",Ce=ve?h.length&&W&&E!=="签收交付"?`已读 ${k} / ${W} ${K} · 部分楼层未读取`:"数据未读全":W?`${k} / ${W} ${K}`:"不适用";return`<div><span>${E}</span><strong>${Ce}</strong>${W&&!ve?`<progress aria-label="${E}" value="${k}" max="${W}"></progress>`:""}</div>`}).join("")}</div>
    </div>
    ${e.viewScope.level==="floor"?Fe():""}
    ${Re.length?`<section class="dep-section-card"><h3>待处理设备 <span class="pacom-row-sub">${Re.length} 台</span></h3>${Re.map(({floor:E,device:k,problem:W})=>`<button class="dep-blocker-row" data-matrix-nav="device_marking" data-matrix-floor="${a(E.id)}" data-matrix-device="${a(k.id)}"><strong>${a(k.name)}</strong><span>${a(p(E.id))} · ${W}</span>${ie("chevron-right",14)}</button>`).join("")}</section>`:""}
    ${re?`<div class="pacom-banner ${re.failed===0?"pacom-banner--ok":"pacom-banner--critical"}">
            <div class="pacom-banner-text">
              <span class="pacom-banner-title">最近全层自检（${e.isDemoMode?"演示模拟回读":"FTT"} ｜ ${a(re.floorName)} ｜ ${re.ranAt}）</span>
              <span class="pacom-banner-sub">通过 ${re.passed}/${re.total} 台${re.failedNames.length?` ｜ 异常：${a(re.failedNames.join("、"))}`:e.isDemoMode?" ｜ 演示环境验证通过，允许正式冻结":" ｜ 已完成状态回读与安全复位"}</span>
            </div>
            <button type="button" class="pacom-drawer-close" data-dismiss-ftt="1" aria-label="关闭自检提示">${ie("x",14)}</button>
          </div>`:""}

    <section class="pacom-section">
      <div class="pacom-section-head">
        <div>
          <h2 class="pacom-section-title">楼层部署明细</h2>
          <span class="pacom-row-sub">${ue.length>0?`当前验收进展：${ue.join(" ｜ ")} ｜ `:""}选择楼层对应工序可继续配置。</span>
        </div>
        <div class="pacom-tabs" role="tablist" aria-label="验收楼层筛选">
          ${[["all","全部楼层",l.length],["active","已登记设备",c.length],["pending","待登记设备",te.length]].map(([E,k,W])=>{const K=E==="all"||!w?W:h.length?`已读 ${W}`:"待核实";return`<button type="button" class="pacom-tab" role="tab" aria-selected="${we===E}" id="dep-accept-tab-${E}" aria-controls="dep-accept-floor-panel" data-acc-filter="${E}">${k} ${K}</button>`}).join("")}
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
                  ${xe.length===0?`<tr><td colspan="7"><div class="pacom-empty-state" style="padding:32px 16px;">${w&&we!=="all"?"<strong>已读范围内暂无匹配楼层</strong><span>切换至全部楼层可查看尚未核实的记录。</span>":"<strong>当前筛选无楼层</strong><span>可切换至全部楼层，或在项目配置中添加楼宇和楼层。</span>"}</div></td></tr>`:xe.map(E=>{const k=e.buildingDevicesByFloor.get(E.id)??[],W=t.zones.filter(me=>me.floorId===E.id),K=m.get(E.id),ve=k.some(me=>me.connectivity!=="online"&&!ga(me)),Ce=ve?"device_list":"device_network",Te=Se.get(E.id),Y=Te.curDelivery,ne=e.buildingDeliveries.find(me=>me.floorId===E.id&&me.status!=="draft"),V=Te.label,R=Te.cls,U=o.deferredFloors&&!Y;return`
                              <tr style="${K.deferred?"opacity:0.65;":""}">
                                <td>
                                  <div class="dep-matrix-floor-head">
                                    <strong>${a(p(E.id))}</strong>
                                    <span class="pacom-row-sub">${E.areaSqm?`${E.areaSqm} m²`:"待补面积"}</span>
                                  </div>
                                  ${Te.currentVersionTag?`<div class="pacom-row-sub dep-nowrap">${a(Te.currentVersionTag)}</div>`:ne?`<div class="pacom-row-sub dep-nowrap">历史 ${a(ne.versionTag)}</div>`:""}
                                </td>
                                <td>
                                  <button type="button" class="dep-matrix-btn" data-matrix-nav="project_config" data-matrix-floor="${a(E.id)}">
                                    <span class="pacom-dot ${K.planAlert?"pacom-dot--warning":K.hasPlan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                    <span>${K.planAlert?"换图待核对":K.hasPlan?`已传图 ｜ ${W.length} 区`:"待传底图"}</span>
                                  </button>
                                </td>
                                <td>
                                  ${K.deviceLoadState!=="loaded"?`<span class="pacom-row-sub" style="color:var(--pacom-status-critical);">${K.deviceLoadState==="forbidden"?"无权查看":"读取失败"}</span>`:`<button type="button" class="dep-matrix-btn" data-matrix-nav="device_marking" data-matrix-floor="${a(E.id)}">
                                        <span class="pacom-dot ${k.length>0&&K.placedCount===k.length&&!K.planAlert?"pacom-dot--online":k.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${k.length>0?`${K.placedCount}/${k.length}`:n?"登记设备":"暂无设备"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  ${K.deviceLoadState!=="loaded"?'<span class="pacom-row-sub">—</span>':`<button type="button" class="dep-matrix-btn" ${k.length?"":"disabled"} data-matrix-nav="${Ce}" data-matrix-floor="${a(E.id)}" ${ve?'data-matrix-offline="1"':""}>
                                        <span class="pacom-dot ${k.length>0&&K.onlineCount===k.length?"pacom-dot--online":k.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${k.length>0?`${K.onlineCount}/${k.length}`:"—"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  ${K.deviceLoadState!=="loaded"?'<span class="pacom-row-sub">—</span>':`<button type="button" class="dep-matrix-btn" ${k.length?"":"disabled"} data-matrix-nav="device_list" data-matrix-floor="${a(E.id)}">
                                        <span class="pacom-dot ${k.length>0&&K.boundVerifiedCount===k.length?"pacom-dot--online":k.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${k.length>0?`${K.boundVerifiedCount}/${k.length}`:"—"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  <span class="pacom-badge ${R}" title="${a(K.blockers.join("；"))}">${V}</span>
                                </td>
                                <td>
                                  <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                    ${U?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-toggle-defer-floor="${a(E.id)}" data-defer-next="${K.deferred?"0":"1"}" ${n?"":'disabled title="当前角色为只读权限"'}>${K.deferred?"恢复纳入":"暂缓本期"}</button>`:""}
                                    ${!K.deferred&&k.length>0?`
                                        <button type="button" class="pacom-btn pacom-btn--sm" data-floor-ftt="${a(E.id)}" ${!n||!e.canDiagnose||K.blockers.some(me=>!me.includes("FTT"))?`disabled title="${a(K.blockers.filter(me=>!me.includes("FTT")).join("、")||"当前无法执行自检")}"`:""}>自检</button>
                                        ${Y?.status==="delivered"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${a(Y.batch.id)}">查看交付</button>`:Y?.status==="frozen"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${a(Y.batch.id)}">${Na(e,Y.batch).canSignOff&&o.signOffDelivery?"去签收":"查看快照"}</button>`:`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-freeze-floor="${a(E.id)}" ${n?"":'disabled title="当前角色为只读权限"'}>${K.readyForFormalFreeze?"冻结":"留档"}</button>`}`:""}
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
          ${ka("冻结、留档与签收说明","存在待补项时仅可保存「阶段留档」；本期楼层完成底图、点位、绑定、连通、同步及逐台自检后可生成「已冻结」正式基线；正式基线可查看逐设备不可变快照并由接收方执行「签收交付（已交付）」。")}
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
              ${r.length===0?'<tr><td colspan="6"><div class="pacom-empty-state" style="padding:28px 16px;"><strong>当前范围暂无交付冻结或阶段留档记录</strong><span>完成设备核验与全层自检后，可从配置进度冻结当前楼层。</span></div></td></tr>':r.map(E=>{const k=p(E.floorId),W=Na(e,E),K=e.deliverySnapshotMetaMap[E.id];return`
                          <tr style="${W.superseded?"opacity:0.72;":""}">
                            <td>
                              <div style="font-weight:450;">${a(E.versionTag)}</div>

                            </td>
                            <td>${a(k)}</td>
                            <td><strong>${E.verifiedCount}</strong> / ${E.deviceCount} 台</td>
                            <td>
                              <div>${a(E.frozenBy)}${W.isRejected&&K?.rejectedBy?` → ${a(K.rejectedBy)}退回`:""}</div>
                              <div class="pacom-row-sub">${a(E.note??"—")}</div>
                            </td>
                            <td><span class="pacom-badge ${W.badgeCls}">${W.badgeLabel}</span><div class="pacom-row-sub">${W.actionLabel} · ${a(W.validityLabel)}</div>${E.status==="frozen"&&(W.missingEvidence||W.superseded)?"<strong>历史冻结 · 当前不可签收</strong>":""}</td>
                            <td>
                              <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                ${W.canSignOff&&o.signOffDelivery?`<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" data-open-snapshot="${a(E.id)}">去签收</button>`:`<button type="button" class="pacom-btn pacom-btn--sm" data-open-snapshot="${a(E.id)}">${E.status==="delivered"?"查看交付":"查看快照"}</button>`}
                              </div>
                            </td>
                          </tr>`}).join("")}
            </tbody>
          </table>
        </div>
      </div>
    </section>`}
  `}function Ao(e,t){if(!(t instanceof HTMLElement)||!e.contains(t))return;const n=[...t.attributes].find(l=>l.name==="name"||l.name.startsWith("data-"))??[...t.attributes].find(l=>["id","aria-label","type"].includes(l.name));if(!n)return;const o=`${t.localName}[${CSS.escape(n.name)}="${CSS.escape(n.value)}"]`;return{selector:o,index:[...e.querySelectorAll(o)].indexOf(t)}}function Xn(e,t){const n=t&&e.querySelectorAll(t.selector)[t.index];return!n||n.matches(":disabled")||!n.getClientRects().length?!1:(n.focus({preventScroll:!0}),n===document.activeElement)}const gl='button[role="tab"]:not(:disabled)';function vl(e){for(const t of e.querySelectorAll('[role="tablist"]')){const n=[...t.querySelectorAll(gl)],o=p=>n.forEach(r=>{r.tabIndex=r===p?0:-1}),l=n.find(p=>p.getAttribute("aria-selected")==="true")??n[0];o(l),t.addEventListener("focusout",p=>{(!(p.relatedTarget instanceof Node)||!t.contains(p.relatedTarget))&&o(l)}),t.addEventListener("keydown",p=>{const r=n.indexOf(p.target);if(r<0||p.altKey||p.ctrlKey||p.metaKey)return;let m;switch(p.key){case"ArrowLeft":m=(r+n.length-1)%n.length;break;case"ArrowRight":m=(r+1)%n.length;break;case"Home":m=0;break;case"End":m=n.length-1;break;default:return}p.preventDefault(),o(n[m]),n[m]?.focus()})}}function bl(e){const t=new Map,n=()=>[...e.querySelectorAll("dialog[data-modal-scrim], dialog[data-lightbox-scrim]")],o=l=>l?.getAttribute("aria-label")??"";return function(){const p=n().filter(w=>w.open),r=p.at(-1),m=document.activeElement,$=Ao(r??e,m),g=m?.closest('[role="tab"]')?.closest('[role="tablist"]')?.getAttribute("aria-label"),u=m?.closest("[popover]")?.id,h=u?Ao(e,e.querySelector(`[popovertarget="${CSS.escape(u)}"]`)):void 0;return function(){if(!e.isConnected)return;const S=n(),y=S.at(-1),I=r&&!S.some(c=>o(c)===o(r)),b=I?t.get(o(r)):void 0;for(const c of p)S.some(B=>o(B)===o(c))||t.delete(o(c));y&&!p.some(c=>o(c)===o(y))&&t.set(o(y),h??$);for(const c of S)p.some(B=>o(B)===o(c))&&c.setAttribute("data-redrawn",""),c.showModal();if(y){if(I&&Xn(y,b)||o(y)===o(r)&&Xn(y,$))return;(y.querySelector('[autofocus], input:not(:disabled):not([type="hidden"]):not([type="file"]):not([type="checkbox"]):not([type="radio"]), select:not(:disabled), textarea:not(:disabled)')??y.querySelector("button:not(:disabled)"))?.focus({preventScroll:!0})}else I?Xn(e,b)||(e.querySelector("[data-open-new-proj]:not(:disabled)")??e.querySelector("[data-project-config-heading]")??e.querySelector('.pacom-unified-item[aria-current="true"]'))?.focus({preventScroll:!0}):g&&e.querySelector(`[role="tablist"][aria-label="${CSS.escape(g)}"]`)?.querySelector('[role="tab"][aria-selected="true"]')?.focus({preventScroll:!0})}}}function hl(e,t){const n=[...t.querySelectorAll("dialog:modal")].at(-1);if(!n||e.key!=="Tab")return;const o=[...n.querySelectorAll("button, input, select, textarea, a[href], summary, [tabindex]")].filter(r=>r.tabIndex>=0&&!r.matches(":disabled")&&r.getClientRects().length&&getComputedStyle(r).visibility==="visible"),l=o[0],p=o.at(-1);(!n.contains(document.activeElement)||document.activeElement===(e.shiftKey?l:p))&&(e.preventDefault(),(e.shiftKey?p:l)?.focus())}function _a(e,t){return e==="roof"?{kind:e,level:Dt.roofLevel,name:"RF"}:e==="below"?{kind:e,level:-t,name:`B${t}`}:{kind:e,level:t,name:`${t}F`}}function Co(e){if(e==="RF")return _a("roof",Dt.roofLevel);const t=/^(\d+)F$/.exec(e),n=/^B(\d+)$/.exec(e),o=t??n;if(!o)return null;const l=Number(o[1]),p=t?"above":"below";return!Number.isSafeInteger(l)||l<1||l>Dt[p]?null:_a(p,l)}function On(e){if(e.floorMode!=="whole"&&e.floorMode!=="selected")return{ok:!1,field:"floorMode",error:"请选择整栋或指定楼层。"};const t=[];if(e.floorMode==="whole"){const n=e.above.trim(),o=e.below.trim();if(!/^\d+$/.test(n)||Number(n)>Dt.above)return{ok:!1,field:"above",error:`地上层数请填写 0–${Dt.above} 的整数；仅管理地下楼层时填 0。`};if(o&&(!/^\d+$/.test(o)||Number(o)>Dt.below))return{ok:!1,field:"below",error:`地下层数请填写 0–${Dt.below} 的整数，未填写表示无地下楼层。`};for(let l=1;l<=Number(n);l+=1)t.push(_a("above",l));for(let l=1;l<=Number(o);l+=1)t.push(_a("below",l));if(e.hasRoof&&t.push(_a("roof",Dt.roofLevel)),!t.length)return{ok:!1,field:"above",error:"请至少设置一个地上、地下或屋顶楼层。"}}else{const n=e.selectedFloors.normalize("NFKC").trim().toUpperCase();if(!n)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"};if(n.length>4096)return{ok:!1,field:"selectedFloors",error:"楼层输入过长，请缩短后重试。"};const l=n.replace(/\s*[-~～—–至]\s*/g,"-").split(/[\s,，、;；]+/).filter(Boolean);if(l.length>Dt.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${Dt.total} 个楼层。`};const p=new Set;for(const r of l){const m=r.split("-"),$=Co(m[0]??""),g=m.length===2?Co(m[1]??""):null;if(!$||m.length>2||m.length===2&&(!g||$.kind!==g.kind||$.kind==="roof"))return{ok:!1,field:"selectedFloors",error:`“${r}”不是有效楼层。支持 1F–${Dt.above}F、B1–B${Dt.below}、RF；范围请使用同类楼层，如 7F-9F。`};const u=[];if(g){const h=Math.min(Math.abs($.level),Math.abs(g.level)),w=Math.max(Math.abs($.level),Math.abs(g.level));for(let S=h;S<=w;S+=1)u.push(_a($.kind,S))}else u.push($);for(const h of u){if(p.has(h.name))return{ok:!1,field:"selectedFloors",error:`楼层 ${h.name} 重复，请删除重复项或重叠范围。`};p.add(h.name),t.push(h)}if(t.length>Dt.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${Dt.total} 个楼层。`}}if(!t.length)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"}}return t.sort((n,o)=>n.level-o.level),{ok:!0,floors:t,aboveFloors:Math.max(0,...t.filter(n=>n.kind==="above").map(n=>n.level)),belowFloors:Math.max(0,...t.filter(n=>n.kind==="below").map(n=>-n.level)),hasRoof:t.some(n=>n.kind==="roof")}}function Kt(e){return e?`<div class="dep-modal-error" role="alert">${a(e)}</div>`:""}function ss(e){if(!e.floorMode)return'<span class="pacom-row-sub">选择管理范围后，预览将创建的楼层。</span>';const t=On(e);return t.ok?`<span class="dep-field-label">将创建 ${t.floors.length} 个楼层</span>
    <div class="pacom-row-sub" style="overflow-wrap:anywhere; max-height:112px; overflow-y:auto;">${a(t.floors.map(n=>n.name).join("、"))}</div>`:`<span class="pacom-row-sub">${a(t.error)}</span>`}const qo=new WeakSet;function yl(e){if(!e.matches("[data-create-bld]")||qo.has(e))return;qo.add(e);const t=l=>e.querySelector(`[name="${l}"]`)?.value??"",n=()=>{const l=e.querySelector('[name="bFloorMode"]:checked')?.value,p=l==="whole"||l==="selected"?l:"",r=e.dataset.floorPlanReadonly==="true",m={floorMode:p,above:t("bAbove"),below:t("bBelow"),hasRoof:e.querySelector('[name="bRoof"]')?.checked??!1,selectedFloors:t("bSelectedFloors")};e.querySelectorAll("[data-project-floor-panel]").forEach(w=>{const S=w.dataset.projectFloorPanel===p;w.hidden=!S,w.querySelectorAll("input").forEach(y=>{y.disabled=r||!S,y.required=S&&(y.name==="bAbove"||y.name==="bSelectedFloors"),y.removeAttribute("aria-invalid")})});const $=On(m);if(!$.ok&&p){const w={floorMode:"bFloorMode",above:"bAbove",below:"bBelow",selectedFloors:"bSelectedFloors"}[$.field];e.querySelector(`[name="${w}"]`)?.setAttribute("aria-invalid","true")}const g=e.querySelector("[data-project-floor-preview]"),u=ss(m);g&&g.innerHTML!==u&&(g.innerHTML=u);const h=e.querySelector("[data-project-floor-submit]");h&&(h.disabled=r||!$.ok)},o=l=>{l.target instanceof HTMLInputElement&&l.target.matches("[data-project-floor-input]")&&n()};e.addEventListener("input",o),e.addEventListener("change",o),n()}function $l(e){const{tree:t,canEdit:n,caps:o}=e,l=[];let p="";const r=t.projects.find(g=>g.id===e.activeProjectId)??t.projects[0]??null,m=t.buildings.find(g=>g.id===e.activeBuildingId)??(r?t.buildings.find(g=>g.projectId===r.id):null)??null;if(e.showNewProjectModal){const g=e.projFormDraft;l.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新建项目">
        <form class="dep-modal-card" data-create-project="1">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新建项目</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${ie("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Kt(e.modalError)}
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
              <label class="dep-field"><span class="dep-field-label">项目名称（必填）</span><input class="pacom-input" name="pName" autofocus placeholder="如：广实3号园" value="${a(g?.name??"")}" required /></label>
              <label class="dep-field"><span class="dep-field-label">所在城市（选填）</span><input class="pacom-input" name="pCity" value="${a(g?.city??"")}" /></label>
              <label class="dep-field" style="grid-column:span 2;"><span class="dep-field-label">详细地址</span><input class="pacom-input" name="pAddr" placeholder="街道与门牌号" value="${a(g?.address??"")}" /></label>
              <label class="dep-field"><span class="dep-field-label">经度 (Lng)</span><input class="pacom-input" name="pLng" type="number" step="0.0001" min="-180" max="180" placeholder="如：113.3824" value="${a(g?.lng??"")}" /></label>
              <label class="dep-field"><span class="dep-field-label">纬度 (Lat)</span><input class="pacom-input" name="pLat" type="number" step="0.0001" min="-90" max="90" placeholder="如：23.0652" value="${a(g?.lat??"")}" /></label>
            </div>
            <span class="pacom-row-sub">经纬度可同时留空稍后补齐，或成对填写合法坐标。</span>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!n||!o.spatial||!g?.name.trim()?"disabled":""}>创建项目</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(e.showEditProjectModal&&r){const g=e.projFormDraft,h=t.buildings.filter(w=>w.projectId===r.id).reduce((w,S)=>w+e.sortedBuildingFloors(S.id).reduce((y,I)=>y+(e.buildingDevicesByFloor.get(I.id)?.length??0),0),0);l.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="编辑项目">
        <form class="dep-modal-card" data-save-project="${a(r.id)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">编辑项目：${a(r.name)}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${ie("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Kt(e.modalError)}
            <div style="display:flex; align-items:center; gap:14px; padding:12px; border-radius:12px; background:var(--pacom-surface-primary); box-shadow:inset 0 0 0 var(--hw) var(--pacom-border-subtle);">
              ${r.imageUrl?`<img src="${a(r.imageUrl)}" alt="${a(r.name)}" style="width:84px; height:54px; object-fit:cover; border-radius:8px;" />`:`<div style="width:84px; height:54px; border-radius:8px; background:var(--pacom-surface-recessed); display:flex; align-items:center; justify-content:center; color:var(--pacom-text-secondary);" aria-hidden="true">${ie("building-2",20)}</div>`}
              <div style="flex:1; min-width:0;">
                <div style="font-size:14px; font-weight:450;">项目封面图</div>
                <div class="pacom-row-sub">用于空间总览的园区俯瞰展示</div>
              </div>
              <label class="pacom-btn pacom-btn--sm" style="cursor:${!n||!o.spatial?"not-allowed":"pointer"}; opacity:${!n||!o.spatial?"0.45":"1"};">
                <span>更换封面</span>
                <input type="file" name="projCoverUpload" accept="image/*" data-upload-proj="${a(r.id)}" style="display:none;" ${!n||!o.spatial?"disabled":""} />
              </label>
            </div>
            <div class="dep-param-grid">
              <label class="dep-field"><span class="dep-field-label">项目名称</span><input class="pacom-input" name="pName" value="${a(g?.name??r.name)}" required ${n?"":"disabled"} /></label>
              <label class="dep-field"><span class="dep-field-label">所在城市</span><input class="pacom-input" name="pCity" value="${a(g?.city??r.city??"")}" ${n?"":"disabled"} /></label>
              <label class="dep-field" style="grid-column:span 2;"><span class="dep-field-label">详细地址</span><input class="pacom-input" name="pAddr" value="${a(g?.address??r.address??"")}" ${n?"":"disabled"} /></label>
              <label class="dep-field"><span class="dep-field-label">经度 (Lng)</span><input class="pacom-input" name="pLng" type="number" step="0.0001" min="-180" max="180" value="${a(g?g.lng:r.location?.lng??"")}" ${n?"":"disabled"} /></label>
              <label class="dep-field"><span class="dep-field-label">纬度 (Lat)</span><input class="pacom-input" name="pLat" type="number" step="0.0001" min="-90" max="90" value="${a(g?g.lat:r.location?.lat??"")}" ${n?"":"disabled"} /></label>
            </div>
          </div>
          <div class="dep-modal-foot">
            <button type="button" class="pacom-btn pacom-btn--danger" data-delete-proj="${a(r.id)}" ${!n||!o.spatial||h>0?`disabled title="${h>0?`包含 ${h} 台运行中设备，请先解绑后再删除`:"当前角色只读"}"`:""}>删除项目</button>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!n||!o.spatial?"disabled":""}>保存更改</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(e.showNewBuildingModal&&r){const g=e.bldFormDraft,u={floorMode:g?.floorMode??"",above:g?.above??"",below:g?.below??"",hasRoof:g?.hasRoof??!1,selectedFloors:g?.selectedFloors??""},h=n&&o.createBuilding,w=h?"":"disabled",S=h&&u.floorMode==="whole"?"":"disabled",y=h&&u.floorMode==="selected"?"":"disabled";l.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新建楼宇">
        <form class="dep-modal-card" data-create-bld="${a(r.id)}" data-floor-plan-readonly="${!h}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新建楼宇（${a(r.name)}）</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${ie("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Kt(e.modalError)}
            <div style="display:flex; align-items:center; gap:14px; padding:10px 12px; border-radius:12px; background:var(--pacom-surface-primary); box-shadow:inset 0 0 0 var(--hw) var(--pacom-border-subtle);">
              ${e.newBldImageDataUrl?`<img src="${a(e.newBldImageDataUrl)}" alt="楼宇外观预览" style="width:68px; height:48px; object-fit:contain; border-radius:8px; background:#ffffff;" />`:""}
              <div style="flex:1; min-width:0;">
                <div style="font-size:14px; font-weight:450;">楼宇外观 / 白模图（选填）</div>
                <div class="pacom-row-sub">支持透明 PNG / WebP / JPG</div>
              </div>
              <label class="pacom-btn pacom-btn--sm" style="cursor:${h?"pointer":"not-allowed"}; opacity:${h?"1":"0.45"};">
                <span>${e.newBldImageDataUrl?"更换":"上传"}</span>
                <input type="file" name="newBldImg" accept="image/*" data-stage-new-bld-img="1" style="display:none;" ${w} />
              </label>
            </div>
            <div class="dep-param-grid">
              <label class="dep-field"><span class="dep-field-label">楼宇名称</span><input class="pacom-input" name="bName" placeholder="如：G栋" value="${a(g?.name??"")}" required ${w} /></label>
              <label class="dep-field"><span class="dep-field-label">总建筑面积（m²，选填）</span><input class="pacom-input" name="bArea" type="number" min="0.1" step="0.1" placeholder="填写实际建筑面积" value="${a(g?.area??"")}" ${w} /></label>
            </div>
            <fieldset style="border:0; margin:0; padding:0; min-width:0;">
              <legend class="dep-field-label" style="padding:0; margin-bottom:10px;">管理范围</legend>
              <div style="display:flex; align-items:center; gap:24px; flex-wrap:wrap; font-size:14px;">
                <label style="display:inline-flex; align-items:center; gap:8px; cursor:pointer;"><input type="radio" name="bFloorMode" value="whole" data-project-floor-input="1" ${u.floorMode==="whole"?"checked":""} required ${w} />整栋</label>
                <label style="display:inline-flex; align-items:center; gap:8px; cursor:pointer;"><input type="radio" name="bFloorMode" value="selected" data-project-floor-input="1" ${u.floorMode==="selected"?"checked":""} required ${w} />指定楼层</label>
              </div>
            </fieldset>
            <div data-project-floor-panel="whole" ${u.floorMode==="whole"?"":"hidden"}>
              <div class="dep-param-grid">
                <label class="dep-field"><span class="dep-field-label">地上层数</span><input class="pacom-input" name="bAbove" type="number" min="0" max="${Dt.above}" step="1" placeholder="填写实际层数" value="${a(u.above)}" data-project-floor-input="1" aria-describedby="new-building-floor-preview" ${u.floorMode==="whole"?"required":""} ${S} /></label>
                <label class="dep-field"><span class="dep-field-label">地下层数（选填）</span><input class="pacom-input" name="bBelow" type="number" min="0" max="${Dt.below}" step="1" placeholder="留空表示无地下楼层" value="${a(u.below)}" data-project-floor-input="1" aria-describedby="new-building-floor-preview" ${S} /></label>
              </div>
              <label style="display:inline-flex; align-items:center; gap:8px; margin-top:12px; font-size:14px; cursor:pointer;"><input type="checkbox" name="bRoof" data-project-floor-input="1" ${u.hasRoof?"checked":""} ${S} />包含屋顶层（RF）</label>
            </div>
            <div data-project-floor-panel="selected" ${u.floorMode==="selected"?"":"hidden"}>
              <label class="dep-field"><span class="dep-field-label">管理楼层</span><input class="pacom-input" name="bSelectedFloors" value="${a(u.selectedFloors)}" placeholder="如：7F、9F 或 B1、7F-9F、RF" maxlength="4096" data-project-floor-input="1" aria-describedby="new-building-floor-format new-building-floor-preview" ${u.floorMode==="selected"?"required":""} ${y} /></label>
              <span id="new-building-floor-format" class="pacom-row-sub">可只填一层；多个楼层用顿号或逗号分隔，连续楼层可写为 7F-9F。</span>
            </div>
            <div id="new-building-floor-preview" data-project-floor-preview="1" role="status" aria-live="polite" aria-atomic="true" style="display:grid; gap:4px;">${ss(u)}</div>
            <label class="dep-field"><span class="dep-field-label">地上标准层面积（m²，选填）</span><input class="pacom-input" name="bStdFloorArea" type="number" min="0.1" step="0.1" placeholder="仅预填本次创建的地上楼层" value="${a(g?.stdFloorArea??"")}" ${w} /></label>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" data-project-floor-submit="1" ${!h||!On(u).ok?"disabled":""}>创建楼宇</button>
            </div>
          </div>
        </form>
      </dialog>`)}const $=e.editingBuildingId?t.buildings.find(g=>g.id===e.editingBuildingId)??null:null;if($){const g=e.sortedBuildingFloors($.id),u=$.managedFloorMode==="selected",h=g.reduce((S,y)=>S+(e.buildingDevicesByFloor.get(y.id)?.length??0),0),w=Tn($,g);l.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="编辑楼宇">
        <form class="dep-modal-card" data-save-building="${a($.id)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">编辑楼宇：${a($.name)}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${ie("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Kt(e.modalError)}
            <div style="display:flex; align-items:center; gap:14px; padding:12px; border-radius:12px; background:var(--pacom-surface-primary); box-shadow:inset 0 0 0 var(--hw) var(--pacom-border-subtle);">
              ${$.imageUrl?`<img src="${a($.imageUrl)}" alt="${a($.name)}" style="width:72px; height:54px; object-fit:contain; border-radius:8px; background:#ffffff;" />`:`<div style="width:72px; height:54px; border-radius:8px; background:var(--pacom-surface-recessed); display:flex; align-items:center; justify-content:center; color:var(--pacom-text-secondary);" aria-hidden="true">${ie("layers",20)}</div>`}
              <div style="flex:1; min-width:0;">
                <div style="font-size:14px; font-weight:450;">楼宇外观 / 白模图</div>
                <div class="pacom-row-sub">支持透明 PNG / WebP / JPG</div>
              </div>
              <label class="pacom-btn pacom-btn--sm" style="cursor:${!n||!o.spatial?"not-allowed":"pointer"}; opacity:${!n||!o.spatial?"0.45":"1"};">
                <span>替换图片</span>
                <input type="file" name="bldImgUpload" accept="image/*" data-upload-bld="${a($.id)}" style="display:none;" ${!n||!o.spatial?"disabled":""} />
              </label>
            </div>
            <div class="dep-param-grid">
              <label class="dep-field"><span class="dep-field-label">楼宇名称</span><input class="pacom-input" name="bName" value="${a($.name)}" required ${n?"":"disabled"} /></label>
              <label class="dep-field"><span class="dep-field-label">总建筑面积 (m²)</span><input class="pacom-input" name="bArea" type="number" step="0.1" value="${a($.areaSqm??"")}" placeholder="选填" ${n?"":"disabled"} /></label>
              ${u?"":`
                <label class="dep-field"><span class="dep-field-label">规划地上层数</span><input class="pacom-input" name="bAbove" type="number" min="0" max="${Dt.above}" value="${$.aboveFloors}" ${n?"":"disabled"} /></label>
                <label class="dep-field"><span class="dep-field-label">规划地下层数</span><input class="pacom-input" name="bBelow" type="number" min="0" max="${Dt.below}" value="${$.belowFloors}" ${n?"":"disabled"} /></label>
              `}
            </div>
            <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap;">
              ${u?'<span class="pacom-row-sub">指定楼层由本栋楼层清单维护。</span>':`<label style="display:inline-flex; align-items:center; gap:8px; font-size:14px; cursor:pointer;"><input type="checkbox" name="bRoof" ${$.hasRoof?"checked":""} ${n?"":"disabled"} />含屋面层 (RF)</label>`}
              ${w.length>0?`<button type="button" class="pacom-btn pacom-btn--sm" data-fill-missing-floors="${a($.id)}" ${!n||!o.spatial?"disabled":""}>一键补齐缺失 ${w.length} 层</button>`:`<span class="pacom-row-sub">已建 ${g.length} 个楼层</span>`}
            </div>
          </div>
          <div class="dep-modal-foot">
            <button type="button" class="pacom-btn pacom-btn--danger" data-delete-building="${a($.id)}" ${!n||!o.spatial||h>0?`disabled title="${h>0?"包含运行中设备，请先解绑后再删除":"当前角色只读"}"`:""}>删除楼宇</button>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!n||!o.spatial?"disabled":""}>保存更改</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(e.showNewFloorModal&&m){const g=e.floorFormDraft;l.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新增楼层">
        <form class="dep-modal-card dep-modal-card--sm" data-create-floor="${a(m.id)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新增楼层（${a(m.name)}）</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${ie("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Kt(e.modalError)}
            <div class="dep-param-grid">
              <label class="dep-field"><span class="dep-field-label">楼层名称</span><input class="pacom-input" name="fName" placeholder="如：23F / B1 / RF" value="${a(g?.name??"")}" required /></label>
              <label class="dep-field"><span class="dep-field-label">建筑面积 (m²)</span><input class="pacom-input" name="fArea" type="number" step="0.1" placeholder="选填" value="${a(g?.area??"")}" /></label>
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
      </dialog>`)}if(e.showBatchModal&&m){const g=e.sortedBuildingFloors(m.id),{counts:u,duplicates:h,missing:w,ready:S}=Ko(e.pendingBatchUploads,g),y=u.size,I=h.size>0,b=Array.from(u.keys()).filter(c=>!!g.find(B=>B.id===c)?.plan).length;l.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="批量导入平面底图">
        <div class="dep-modal-card dep-modal-card--wide">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">批量导入楼层图</h3><span class="pacom-row-sub">${a(e.tree.projects.find(c=>c.id===m.projectId)?.name??"")} / ${a(m.name)}</span>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${ie("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Kt(e.modalError)}
            <div class="dep-upload-drop" data-batch-dropzone="${a(m.id)}" style="padding:22px; flex-direction:column; align-items:center; text-align:center; gap:8px; ${e.batchDropActive?"border-color:var(--pacom-accent-solid); background:var(--pacom-accent-soft);":""}">
              <strong style="font-size:14px; font-weight:450;">拖拽多张平面图到此区域，或点击选择文件</strong>
              <span class="pacom-row-sub">自动识别 01F、02F平面、首层、屋面、RF、地下室B1 等中英文文件名，支持手动调整目标楼层</span>
              <label class="pacom-btn" style="cursor:${!n||!o.spatial?"not-allowed":"pointer"}; margin-top:4px; opacity:${!n||!o.spatial?"0.45":"1"};">
                <span>选择多张图片</span>
                <input type="file" name="batchFloorPlans" accept="image/*" multiple data-batch-upload-floors="${a(m.id)}" class="dep-file-input" aria-label="选择多张楼层图" ${e.batchBusy||!n||!o.spatial?"disabled":""} />
              </label>
            </div>
            ${I?`<div class="pacom-banner pacom-banner--critical" style="padding:10px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">检测到 ${h.size} 个目标楼层被多张文件重复匹配</span>
                       <span class="pacom-banner-sub">每个楼层仅允许导入 1 张底图，请移除重复项或指定其他楼层后再导入。</span>
                     </div>
                   </div>`:b>0?`<div class="pacom-banner" style="padding:10px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">其中 ${b} 个目标楼层已有底图，导入后将升级底图版本</span>
                         <span class="pacom-banner-sub">已关联设备的楼层将保留硬件绑定并标记「换图待核对」。</span>
                       </div>
                     </div>`:""}
            ${e.pendingBatchUploads.length>0?`<div style="display:flex; flex-direction:column; gap:8px;">
                    <div class="pacom-row-sub" role="status">已匹配 ${y} 层 · 待选 ${w} 张 · 重复 ${h.size} 层</div>
                    <div style="display:grid; grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:8px;">
                      ${e.pendingBatchUploads.map(c=>{const B=!!(c.matchedFloorId&&h.has(c.matchedFloorId)),ae=c.matchedFloorId?!!g.find(te=>te.id===c.matchedFloorId)?.plan:!1;return`
                          <div class="pacom-receipt-item" style="padding:8px 10px; gap:8px; ${B?"box-shadow:inset 0 0 0 1px var(--pacom-status-critical);":""}">
                            <div style="min-width:0; flex:1;">
                              <div style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:14px;" title="${a(c.file.name)}">${a(c.file.name)}</div>
                              ${B?'<span class="pacom-row-sub" style="color:var(--pacom-status-critical);">目标层重复，请改选或移除</span>':ae?'<span class="pacom-row-sub">将覆盖已有底图</span>':c.matchedFloorId?"新底图":"待选目标楼层"}
                            </div>
                            <select class="pacom-select" name="overrideFloor_${a(c.id)}" style="width:104px; flex:none;" ${e.batchBusy?"disabled":""} data-batch-override-floor="${a(c.id)}" aria-label="指定目标楼层">
                              <option value="">未分配</option>
                              ${g.map(te=>`<option value="${a(te.id)}" ${c.matchedFloorId===te.id?"selected":""}>${a(te.name)}</option>`).join("")}
                            </select>
                            <button type="button" class="pacom-btn pacom-btn--ghost" data-remove-batch-file="${a(c.id)}" ${e.batchBusy?"disabled":""}>移除</button>
                            ${c.error?`<span role="alert">${a(c.error)}</span>`:""}
                          </div>`}).join("")}
                    </div>
                  </div>`:""}
          </div>
          <div class="dep-modal-foot">
            <span aria-live="polite">${e.batchBusy?"正在导入…":e.batchCompleted.map(a).join("、")}</span><button type="button" class="pacom-btn pacom-btn--ghost" data-cancel-batch-upload="1" ${e.batchBusy||e.pendingBatchUploads.length===0?"disabled":""}>清空已选</button>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn" data-close-modals="1">取消</button>
              <button type="button" class="pacom-btn pacom-btn--primary" data-confirm-batch-upload="1" ${!S||e.batchBusy||!n||!o.spatial?"disabled":""}>确认导入（${y} 层）</button>
            </div>
          </div>
        </div>
      </dialog>`)}if(e.copyZoneSourceFloorId&&m){const g=t.floors.find(h=>h.id===e.copyZoneSourceFloorId),u=e.sortedBuildingFloors(m.id).filter(h=>h.id!==e.copyZoneSourceFloorId);g&&u.length>0&&l.push(`
        <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="复用功能区至其他楼层">
          <div class="dep-modal-card">
            <div class="dep-modal-head">
              <h3 class="dep-modal-title">复用 ${a(g.name)} 功能区至其他楼层</h3>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${ie("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${Kt(e.modalError)}
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                <span class="pacom-row-sub">复用名称和类型，目标层需单独绘制轮廓。已选 ${e.copyTargetFloorIds.size} 层。</span>
                <div style="display:flex; gap:6px;">
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="empty">空白地上层</button>
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="above">全部地上层</button>
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="clear">清空</button>
                </div>
              </div>
              <div style="display:flex; flex-wrap:wrap; gap:8px;">
                ${u.map(h=>{const w=e.copyTargetFloorIds.has(h.id),S=t.zones.filter(y=>y.floorId===h.id).length;return`
                      <label class="pacom-btn pacom-btn--sm" style="cursor:pointer; ${w?"box-shadow:0 0 0 1.5px var(--pacom-accent-solid);":""}">
                        <input type="checkbox" name="copyFloor_${a(h.id)}" data-copy-target-floor="${a(h.id)}" ${w?"checked":""} style="margin:0;" />
                        <span>${a(h.name)}${S>0?` (${S}区)`:""}</span>
                      </label>`}).join("")}
              </div>
            </div>
            <div class="dep-modal-foot">
              <span></span>
              <div style="display:flex; gap:8px;">
                <button type="button" class="pacom-btn" data-close-modals="1">取消</button>
                <button type="button" class="pacom-btn pacom-btn--primary" data-confirm-copy-zones="${a(g.id)}" ${e.copyTargetFloorIds.size===0||!n||!o.spatial?"disabled":""}>确认复制（${e.copyTargetFloorIds.size} 层）</button>
              </div>
            </div>
          </div>
        </dialog>`)}if(e.showNewDevModal){const g=t.zones.filter(u=>u.floorId===e.activeFloorId);l.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新增设备">
        <form class="dep-modal-card" data-create-dev="1">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新增设备</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${ie("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Kt(e.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">设备名称</span>
              <input class="pacom-input" name="devName" placeholder="如：703 会议室三控面板" required />
            </label>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">设备类型</span>
                <select class="pacom-select" name="devPreset">${eo.map(u=>`<option value="${u.key}">${u.label}</option>`).join("")}</select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">所属功能区</span>
                <select class="pacom-select" name="devZone">
                  <option value="">暂不分配</option>
                  ${g.map(u=>`<option value="${a(u.id)}">${a(u.name)}</option>`).join("")}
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
      </dialog>`)}if(e.groupModal){const g=e.groupModal.mode==="edit"&&e.groupModal.groupId?e.groups.find(B=>B.id===e.groupModal.groupId)??null:null,u=e.groupModal.track,h=ao[u],w=h.includes(e.groupModal.draftType)?e.groupModal.draftType:h[0],S=new Set(e.groupModal.draftMemberIds),y=u==="mesh_auto"?e.floorDevices.filter(B=>B.category==="gateway"):[],I=new Set(y.map(B=>B.id));u==="mesh_auto"&&I.forEach(B=>S.add(B));const b=u==="mesh_auto"?e.floorDevices.filter(B=>ga(B)&&B.category!=="gateway"):e.floorDevices,c=u==="mesh_auto"&&w.includes("灯")&&!b.some(B=>B.category==="lighting"&&S.has(B.id));l.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${g?"编辑设备分组":"新建设备分组"}">
        <form class="dep-modal-card" data-save-group="${a(g?.id??"")}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${g?"编辑设备分组":"新建设备分组"}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${ie("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Kt(e.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">分组名称</span>
              <input class="pacom-input" name="gName" data-group-draft-name="1" placeholder="如：7F 西侧办公区联动组" value="${a(e.groupModal.draftName)}" required />
            </label>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">运行模式</span>
                <select class="pacom-select" name="gTrack" data-group-modal-track="1">
                  <option value="mesh_auto" ${u==="mesh_auto"?"selected":""}>端侧 Mesh 自治组</option>
                  <option value="cloud_biz" ${u==="cloud_biz"?"selected":""}>云端业务分组</option>
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">分组类别</span>
                <select class="pacom-select" name="gType" data-group-draft-type="1">
                  ${h.map(B=>`<option value="${B}" ${w===B?"selected":""}>${B}</option>`).join("")}
                </select>
              </label>
            </div>
            ${u==="mesh_auto"?`<div class="pacom-receipt-item" style="padding:8px 12px;">
                     <span style="font-size:13px;">
                       <strong>基础设施网关</strong>
                       <span class="pacom-row-sub"> ｜ ${y.length>0?a(y.map(B=>B.name).join("、")):"本层暂未登记边缘网关"}</span>
                     </span>
                     <span class="pacom-badge pacom-badge--accent">自动同步</span>
                     ${y.map(B=>`<input type="hidden" name="gMemberIds" value="${a(B.id)}" />`).join("")}
                   </div>`:""}
            ${c?`<div class="pacom-banner" style="padding:9px 12px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title" style="font-size:13px;">当前未勾选照明执行设备（驱动器 / 开关面板）</span>
                       <span class="pacom-banner-sub">灯光联动组至少需勾选 1 台照明执行端才可创建；可点击下方「一键勾选本层照明与传感」。</span>
                     </div>
                   </div>`:""}
            <div class="dep-field">
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                <span class="dep-field-label">
                  <span>选择末端成员（可选 ${b.length} 台）</span>
                  ${ka("分组成员规则","端侧蓝牙 Mesh 自治组会自动将边缘网关纳入同步基础设施，此处只需勾选末端传感与执行设备；云端业务分组可自由混选本层所有设备。")}
                </span>
                ${u==="mesh_auto"&&b.some(B=>B.category==="lighting"||B.category==="sensor")?'<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-group-select-ls="1">一键勾选本层照明与传感</button>':""}
              </div>
              <div class="dep-check-list">
                ${b.length===0?'<div class="pacom-row-sub" style="padding:12px; text-align:center;">本层暂无可选末端设备，请先在「设备标记」或「设备列表」中新增设备。</div>':b.map(B=>{const ae=S.has(B.id);return`
                            <label class="dep-check-item">
                              <span style="display:inline-flex; align-items:center; gap:8px; min-width:0;">
                                <input type="checkbox" name="gMemberIds" data-group-draft-member="1" value="${a(B.id)}" ${ae?"checked":""} />
                                <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${a(B.name)}</span>
                              </span>
                              <span class="pacom-badge pacom-badge--neutral">${dn[B.category]}</span>
                            </label>`}).join("")}
              </div>
            </div>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!n||!o.deviceGroups?"disabled":""}>${g?"保存分组":"创建分组"}</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(e.connModal){const g=e.connModal.mode==="edit"&&e.connModal.connectionId?e.connections.find(c=>c.id===e.connModal.connectionId)??null:null,u=e.connFormDraft,h=g?.projectId??u?.projectId??"",w=t.buildings.filter(c=>c.projectId===h),S=u?.buildingId??g?.buildingId??"",y=S?e.sortedBuildingFloors(S):[],I=u?.floorId??g?.floorId??"",b=u?.protocol??g?.protocol??"bacnet_ip";l.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${g?"编辑接入通道":"新增接入通道"}">
        <form class="dep-modal-card" data-save-conn="${a(g?.id??"")}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${g?"编辑接入通道":"新增子系统接入通道"}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${ie("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Kt(e.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">所属项目</span>
              ${g||e.viewScope.level!=="all-projects"?`<strong>${a(t.projects.find(c=>c.id===h)?.name??"")}</strong>`:`<select class="pacom-select" name="cProject" data-conn-project required><option value="">选择项目</option>${t.projects.map(c=>`<option value="${a(c.id)}" ${c.id===h?"selected":""}>${a(c.name)}</option>`).join("")}</select>`}
            </label>
            <label class="dep-field">
              <span class="dep-field-label">通道名称</span>
              <input class="pacom-input" name="cName" placeholder="如：E栋 8F 中央空调网关" value="${a(u?.name??g?.name??"")}" required />
            </label>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">服务楼宇</span>
                <select class="pacom-select" name="cBuilding" data-conn-bld-select="1">
                  <option value="">全项目通用</option>
                  ${w.map(c=>`<option value="${a(c.id)}" ${S===c.id?"selected":""}>${a(c.name)}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">服务楼层</span>
                <select class="pacom-select" name="cFloor" ${S?"":"disabled"}>
                  <option value="">${S?"整栋 / 不限楼层":"全项目不限楼层"}</option>
                  ${y.map(c=>`<option value="${a(c.id)}" ${I===c.id?"selected":""}>${a(c.name)}</option>`).join("")}
                </select>
              </label>
            </div>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">协议类型</span>
                <select class="pacom-select" name="cProto">
                  ${[["bacnet_ip","空调 / BACnet IP"],["modbus_tcp","电表 / Modbus TCP"],["modbus_rtu","RS485 / Modbus RTU"],["dali","照明 / DALI-2"],["mqtt","空气质量 / MQTT"],["knx","楼宇总线 / KNX"]].map(([c,B])=>`<option value="${c}" ${b===c?"selected":""}>${B}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">网关端点</span>
                <input class="pacom-input" name="cEndpoint" placeholder="如：10.7.8.20:47808" value="${a(u?.endpoint??g?.endpoint??"")}" required />
              </label>
            </div>
            <span class="pacom-row-sub">提交时将自动检测同项目局域网端点冲突并按已绑定同协议设备统计采集点位。</span>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!n||!o.manageConnections?"disabled":""}>${g?"保存通道":"校验并接入"}</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(e.showFreezeModal){const u=t.floors.find(B=>B.id===e.freezeTargetFloorId&&e.session.scope.allowedFloorIds.includes(B.id))?.id??"",h=t.floors.find(B=>B.id===u),w=u?Ua(e,u):null,S=u&&!w?.deferred?ro(e,u):null,y=!w||w.deviceCount===0,I=!!w?.deferred,b=!!S,c=!!w?.readyForFormalFreeze&&!b;l.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="交付冻结与阶段留档">
        <form class="dep-modal-card" data-confirm-freeze="${a(u)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${c?"正式交付冻结":"交付冻结与阶段留档"}</span>
              ${ka("正式冻结与阶段留档区别","仅当底图、点位标记、绑定复核、在线入网、边缘同步及最新全层自检（FTT）全部通过时，才允许生成「正式冻结」基线；参数或配置变更后必须重新同步并重测；存在待补项时仅支持保存「阶段留档（草稿）」。")}
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${ie("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Kt(e.modalError)}
            <div class="dep-field"><span class="dep-field-label">目标楼层</span><strong>${a(fa(t,u,!0))}</strong></div>
            ${I?`<div class="pacom-banner" style="padding:12px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">${a(h?.name??"")} 当前标为「本期不纳入」</span>
                       <span class="pacom-banner-sub">暂缓楼层不参与本期交付冻结；如需纳入验收，请先在门控矩阵点击「恢复纳入」。</span>
                     </div>
                   </div>`:y?`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">本层尚无已登记设备（0 / 0）</span>
                         <span class="pacom-banner-sub">禁止为空楼层生成阶段留档或正式冻结快照，请先在「设备标记」添加并配置设备。</span>
                       </div>
                     </div>`:b&&S?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                         <div class="pacom-banner-text">
                           <span class="pacom-banner-title">${S.status==="delivered"?`当前基线已完成签收交付（${a(S.batch.versionTag)}）`:`当前基线已正式冻结待签收（${a(S.batch.versionTag)}）`}</span>
                           <span class="pacom-banner-sub">${S.status==="delivered"?"当前配置与图纸点位无新增变更，无需重复冻结；可直接点击下方「查看交付」追溯签收凭证。":"当前配置与图纸点位无新增变更，无需重复冻结；可直接点击下方「去签收」完成接收方签收。"}</span>
                         </div>
                       </div>`:c?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">${a(h?.name??"")} 已满足全部正式交付冻结门槛</span>
                             <span class="pacom-banner-sub">${w.deviceCount} 台设备均已完成底图标记、硬件绑定与物理复核、在线入网、最新边缘同步及全层自检。</span>
                           </div>
                         </div>`:`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">尚未满足正式冻结门槛（不可正式冻结）</span>
                             <span class="pacom-banner-sub">阻止项：${a(w.blockers.join(" ｜ "))}。可先保存为「阶段留档」记录当前施工进度。</span>
                           </div>
                         </div>`}
            ${y||I||b?"":`<label class="dep-field">
                     <span class="dep-field-label">基线 / 留档备注</span>
                     <input class="pacom-input" name="freezeNote" placeholder="如：首期调试验收基线冻结" value="${c?"全层自检通过，正式交付冻结":"阶段性施工留档（待补齐剩余门控项后正式冻结）"}" />
                   </label>`}
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn" data-close-modals="1">取消</button>
              ${b&&S?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-snapshot="${a(S.batch.id)}">${S.status==="delivered"?"查看交付":n?"去签收":"查看快照"}</button>`:`
                    ${!y&&!I&&!c&&o.stageSnapshot?`<button type="button" class="pacom-btn pacom-btn--primary" data-submit-stage-snapshot="${a(u)}" ${n?"":"disabled"}>保存阶段留档</button>`:""}
                    <button type="submit" class="pacom-btn ${c?"pacom-btn--primary":""}" ${!n||!c?'disabled title="需满足全部交付门控与最新自检后才可正式冻结"':""}>正式交付冻结</button>`}
            </div>
          </div>
        </form>
      </dialog>`)}if(e.snapshotDetailModal){const{batch:g,meta:u}=e.snapshotDetailModal,h=Na(e,g,u),w=u.snapshotSource==="legacy_missing";p=`
      <aside class="dep-evidence-dock" aria-label="交付基线快照与签收"><div class="dep-evidence-card">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${a(g.versionTag)}</span>
              <span class="pacom-badge ${h.badgeCls}">${h.badgeLabel}</span>
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${ie("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Kt(e.modalError)}
            <p class="pacom-row-sub">${a(h.actionLabel)} · ${a(h.validityLabel)}</p><p class="pacom-row-sub">签收账号 ${a(u.signedOffAccountName??"尚无授权账号回执")}</p>
            <div class="dep-snapshot-grid">
              <div class="dep-snapshot-kv"><span>所属楼层</span><strong>${a(u.floorName)}</strong></div>
              <div class="dep-snapshot-kv"><span>底图版本</span><strong>${u.planVersion>0?`v${u.planVersion}`:"无底图"}</strong></div>
              <div class="dep-snapshot-kv"><span>边缘基线</span><strong>${u.edgeSyncVersion?`v${u.edgeSyncVersion}`:"未记录"}</strong></div>
              <div class="dep-snapshot-kv"><span>核验设备</span><strong>${g.verifiedCount} / ${g.deviceCount} 台</strong></div>
            </div>
            <div class="pacom-row-sub">
              冻结人：${a(g.frozenBy)} ｜ 时间：${a(g.frozenAt.replace("T"," ").slice(0,19))}${u.fttPassedAt?` ｜ 自检凭证：${a(u.fttPassedAt.replace("T"," ").slice(0,19))}`:""}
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
                          ${u.devices.length===0?'<tr><td colspan="5" style="text-align:center; padding:16px;" class="pacom-row-sub">无设备快照明细</td></tr>':u.devices.map(S=>{const y=un(S.connectivity,S.bound),I=S.placed&&S.planX!==void 0&&S.planY!==void 0?`${Math.round(S.planX*100)}% / ${Math.round(S.planY*100)}%`:S.placed?"已标记":"未标记";return`
                                      <tr>
                                        <td>
                                          <strong>${a(S.name)}</strong>
                                          <div class="pacom-row-sub">${a(S.zoneLabel)}</div>
                                        </td>
                                        <td style="white-space:nowrap;"><span class="pacom-row-sub">${I}</span></td>
                                        <td>
                                          <div style="font-size:13px;">${S.bound?`${a((S.protocol??"").toUpperCase())} ${a(S.address??"")}`:"未绑定"}</div>
                                          <div class="pacom-row-sub">${a(S.gatewayName??"—")}${S.portOrChannel?` ｜ ${a(S.portOrChannel)}`:""}</div>
                                        </td>
                                        <td><span class="pacom-row-sub">${a(S.paramsSummary??"未记录参数")}</span><div>${S.diagnostic?`${S.diagnostic.mode==="demo"?"演示回读":"现场回读"} · ${a(S.diagnostic.recordedAt)} · ${a(S.diagnostic.requestId)}`:"无逐设备回执记录"}</div></td>
                                        <td style="white-space:nowrap;">
                                          <span class="pacom-badge ${S.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${S.physicalInstalled?"已复核":"待复核"}</span>
                                          <span class="pacom-badge ${y.cls}" style="margin-left:4px;">${y.label}</span>
                                        </td>
                                      </tr>`}).join("")}
                        </tbody>
                      </table>
                    </div>
                  </div>`}
            ${g.status==="delivered"?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">已完成正式签收交付（签收人：${a(u.signedOffBy??"未记录")}）</span>
                       <span class="pacom-banner-sub">${u.signedOffAt?`签收时间：${a(u.signedOffAt.replace("T"," ").slice(0,19))} ｜ `:""}${a(u.signOffNote??"验收通过，正式移交运维")}</span>
                     </div>
                   </div>`:h.superseded?`<div class="pacom-banner" style="padding:12px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">该冻结基线已过期，禁止签收旧版本</span>
                         <span class="pacom-banner-sub">现场设备配置、图纸、功能区、回路灯点或设备坐标已发生后续变更；请完成最新版本的核验与正式冻结后再执行签收。本历史快照仍可供查阅与导出。</span>
                       </div>
                     </div>`:h.missingEvidence?w?`<div class="pacom-row-sub">当前记录核验进度 ${g.verifiedCount}/${g.deviceCount} 且缺少冻结时刻完整逐设备证据，禁止直接签收或退回；请补齐现场核验与全层自检后重新冻结新版。</div>`:`<div class="pacom-banner" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">缺少原始逐设备证据或核验不完整，禁止直接签收</span>
                             <span class="pacom-banner-sub">当前记录核验进度 ${g.verifiedCount}/${g.deviceCount}，仅支持只读查阅与导出；请完成现场复核与全层自检后重新冻结新版。</span>
                           </div>
                         </div>`:h.canSignOff&&o.signOffDelivery?`<div style="display:flex; flex-direction:column; gap:10px;">
                           <form data-sign-off-delivery="${a(g.id)}" style="display:flex; flex-direction:column; gap:10px; padding:12px 14px; border-radius:12px; background:var(--pacom-surface-primary); box-shadow:inset 0 0 0 var(--hw) var(--pacom-border-subtle);">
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
                           ${e.snapshotRejectOpen&&o.rejectDelivery&&n?`<form data-confirm-reject-delivery="${a(g.id)}" style="display:flex; flex-direction:column; gap:10px; padding:12px 14px; border-radius:12px; background:var(--pacom-status-critical-soft); box-shadow:inset 0 0 0 var(--hw) rgba(217, 45, 32, 0.25);">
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
                               <span class="pacom-banner-title">已退回整改${u.rejectedBy?`（退回人：${a(u.rejectedBy)}）`:""}</span>
                               <span class="pacom-banner-sub">${u.rejectedAt?`时间：${a(u.rejectedAt.replace("T"," ").slice(0,19))} ｜ `:""}原因：${a(u.rejectReason??g.note??"需现场整改后重新冻结")}</span>
                             </div>
                           </div>`:'<span class="pacom-row-sub">阶段留档仅用于施工过程记录，需满足全部门控并正式冻结后才可签收交付。</span>'}
          </div>
          <div class="dep-modal-foot">
            <button type="button" class="pacom-btn" data-export-snapshot="${a(g.id)}">导出单批快照 CSV</button>
            <button type="button" class="pacom-btn" data-close-modals="1">关闭</button>
          </div>
        </div>
      </aside>`}if(e.planSwapReviewFloorId){const g=t.floors.find(y=>y.id===e.planSwapReviewFloorId),u=e.planChangeAlerts[e.planSwapReviewFloorId],w=(e.planSwapReviewFloorId===e.activeFloorId?e.floorDevices:e.buildingDevicesByFloor.get(e.planSwapReviewFloorId)??[]).filter(y=>!!y.planPoint),S=e.lightMarkers.filter(y=>y.floorId===e.planSwapReviewFloorId);if(g&&u){const y=ja(g),I=n&&e.session.scope.allowedFloorIds.includes(g.id)&&!e.session.scope.allowedZoneIds?.length,b=y?"先回到该层配置，复核管理边界后再确认点位。":I?"":"确认全层点位需要该楼层的完整部署权限。",c=[...w.map(B=>({name:B.name,point:B.planPoint})),...S.map(B=>({name:B.label,point:B}))];l.push(`
        <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="换图影响核对清单">
          <div class="dep-modal-card">
            <div class="dep-modal-head">
              <h3 class="dep-modal-title">换图影响核对（${a(g.name)} ｜ v${u.previousVersion} → v${u.currentVersion}）</h3>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${ie("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              <div class="pacom-banner" style="padding:10px 12px;">
                <div class="pacom-banner-text">
                  <span class="pacom-banner-title">已保留全部硬件绑定与物理安装复核，需核对图纸落点是否偏移</span>
                  <span class="pacom-banner-sub">如有位移可直接在画布上拖拽设备点位微调；确认无误后仍须重新执行全层自检（FTT）方可冻结新版本。</span>
                </div>
              </div>
              <div class="pacom-row-sub">受影响已标记设备 ${w.length} 台 ｜ 关联回路灯点 ${S.length} 个</div>
              <div class="dep-check-list" style="max-height:200px;">
                ${c.length?c.map(({name:B,point:ae})=>`<div class="dep-check-item">
                  <span>${a(B)}</span>
                  <span class="pacom-row-sub">${Math.round(ae.x*100)}%, ${Math.round(ae.y*100)}%</span>
                </div>`).join(""):'<div class="pacom-row-sub">本层尚无已标记的设备或灯点。</div>'}
              </div>
              ${b?`<p class="pacom-row-sub">${a(b)}</p>`:""}
            </div>
            <div class="dep-modal-foot">
              <button type="button" class="pacom-btn" data-close-modals="1">返回画布拖拽微调</button>
              <button type="button" class="pacom-btn pacom-btn--primary" data-clear-plan-alert="${a(g.id)}" ${b?"disabled":""}>确认点位核对无误</button>
            </div>
          </div>
        </dialog>`)}}if(e.confirmDialog){const g=e.confirmDialog;l.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${a(g.title)}">
        <div class="dep-modal-card dep-modal-card--sm">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${a(g.title)}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${ie("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            <p style="margin:0; font-size:14px; line-height:22px; color:var(--pacom-text-body);">${a(g.body)}</p>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn" data-close-modals="1">取消</button>
              <button type="button" class="pacom-btn ${g.danger?"pacom-btn--danger":"pacom-btn--primary"}" data-confirm-dialog-ok="1">${a(g.confirmLabel)}</button>
            </div>
          </div>
        </div>
      </dialog>`)}return e.lightboxPlan&&l.push(`
      <dialog class="dep-lightbox-scrim" data-lightbox-scrim="1" role="dialog" aria-modal="true" aria-label="${a(e.lightboxPlan.title)}">
        <div class="dep-lightbox-card">
          <div class="dep-lightbox-head">
            <strong style="font-size:16px; font-weight:500;">${a(e.lightboxPlan.title)}</strong>
            <button type="button" class="pacom-drawer-close" data-close-lightbox="1" aria-label="关闭预览">${ie("x",16)}</button>
          </div>
          <div class="dep-lightbox-body">
            <img src="${a(e.lightboxPlan.imageUrl)}" alt="${a(e.lightboxPlan.title)}" />
          </div>
        </div>
      </dialog>`),{dialogs:l.join(""),evidenceDock:p}}function wl(){let e=null,t=null;function n(){e&&(e.hasAttribute("data-dep-info")&&e.setAttribute("aria-expanded","false"),e.removeAttribute("aria-describedby"),e=null),t&&(t.remove(),t=null)}function o($,g){const u=$.getBoundingClientRect(),h=g.getBoundingClientRect(),w=16,S=8;let y=u.left+u.width/2-h.width/2;y=Math.max(w,Math.min(window.innerWidth-h.width-w,y));let I=u.bottom+S;I+h.height+w>window.innerHeight&&(I=u.top-h.height-S),I=Math.max(w,Math.min(window.innerHeight-h.height-w,I)),$.hasAttribute("data-dep-hint")&&window.matchMedia("(min-width: 961px)").matches&&u.right+S+h.width<=window.innerWidth-w&&(y=u.right+S,I=Math.max(w,Math.min(window.innerHeight-h.height-w,u.top+(u.height-h.height)/2))),g.style.left=`${Math.round(y)}px`,g.style.top=`${Math.round(I)}px`}function l($){const g=$.hasAttribute("data-dep-hint"),u=($.dataset.depHint??$.dataset.depInfo)?.trim();if(!u)return;if(e===$){g||n();return}n(),e=$,g||$.setAttribute("aria-expanded","true");const h=document.createElement("div");h.className="pacom-info-popover",g&&(h.dataset.passive=""),h.setAttribute("role","tooltip"),h.textContent=u,h.id="dep-active-info",$.setAttribute("aria-describedby",h.id),($.closest("dialog:modal")??document.body).appendChild(h),t=h,o($,h)}const p=$=>{const g=$.target;t&&(t.contains(g)||e?.contains(g))||n()},r=$=>{$.key==="Escape"&&t&&($.preventDefault(),$.stopImmediatePropagation(),e?.hasAttribute("data-dep-info")&&e.focus({preventScroll:!0}),n())},m=()=>{e&&t&&(document.body.contains(e)?o(e,t):n())};return document.addEventListener("click",p),document.addEventListener("keydown",r),window.addEventListener("resize",m),window.addEventListener("scroll",m,!0),{bind($){e&&!document.body.contains(e)&&n(),$.querySelectorAll("[data-dep-hint]").forEach(g=>{g.addEventListener("pointerenter",u=>{u.pointerType!=="touch"&&l(g)}),g.addEventListener("focus",()=>{g.matches(":focus-visible")&&l(g)}),g.addEventListener("pointerleave",()=>{e===g&&!g.matches(":focus-visible")&&n()}),g.addEventListener("blur",()=>{e===g&&n()})}),$.querySelectorAll("[data-dep-info]").forEach(g=>{g.addEventListener("click",u=>{u.preventDefault(),u.stopPropagation(),l(g)})})},close:n,destroy(){n(),document.removeEventListener("click",p),document.removeEventListener("keydown",r),window.removeEventListener("resize",m),window.removeEventListener("scroll",m,!0)}}}function no(e){return e.map(t=>`${t.x*1e3},${t.y*1e3}`).join(" ")}function co(e,t,n={}){const o=e.managementBoundary,l=[],p=[];o?.mode==="partial"&&l.push(`<polygon class="plan-management-line${ja(e)?" needs-review":""}" points="${no(o.vertices)}"><title>${a(o.areaName)}</title></polygon>`);for(const r of t){if(r.floorId!==e.id||!r.outline||r.id===n.omitId)continue;const m=n.selectedId===r.id,$=Va(r,e),g=n.action==="filter-zone"&&m?"all":r.id,u=n.action?` data-${n.action}="${a(g)}"`:"",h=n.detail?.(r),w=a(r.name+($?" · 待复核":"")+(h?` · ${h}`:""));if(l.push(`<polygon class="plan-zone-shape${m?" is-selected":""}${$?" needs-review":""}" data-zone-shape="${a(r.id)}" points="${no(r.outline.vertices)}"${u}><title>${w}</title></polygon>`),n.labels===!1)continue;const S=Es(r.outline.vertices);if(!S)continue;const y=`left:${S.x*100}%;top:${S.y*100}%`;p.push(u?`<button type="button" class="plan-zone-label" style="${y}"${u} aria-pressed="${m}">${w}</button>`:`<span class="plan-zone-label" style="${y}">${w}</span>`)}return`<svg class="plan-area-layer" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">${l.join("")}</svg>${p.join("")}`}function Oa(e,t,n){return e?t?"":`disabled title="${a(n)}"`:'disabled title="当前角色为只读权限"'}function ls(e,t,n){const o=a(e);return`<button type="button" class="pacom-square-icon-btn" popovertarget="${o}" data-object-actions="${o}" aria-label="${a(t)}的更多操作">${ie("more-horizontal",16)}</button>
    <div popover="auto" id="${o}" class="dep-action-popover" role="group" aria-label="${a(t)}的操作">${n}</div>`}function is(e,t=!1){if(!e.drawerOpen||e.activeNav!=="device_marking"&&e.activeNav!=="device_list")return"";const n=e.floorDevices.find(b=>b.id===e.selectedId)??null;if(!n)return"";const{canEdit:o,caps:l}=e,p=e.meshRoles[n.id]??{proxy:!1,relay:!1,meshUuid:es(e.activeFloorId)},r=e.lightMarkers.filter(b=>b.deviceId===n.id),m=e.deviceParams.get(n.id)??{offDelayMin:15,restoreMin:30,luxOn:280,luxOff:450,coolMinC:22,heatMaxC:26,unoccupiedDelayMin:20,minCycleMin:5,heartbeatSec:30,offlineHoldMin:120,cacheFlushSec:60,pollSec:15,ctRatio:1,demandWindowMin:15},$=un(n.connectivity,!!n.hardwareBinding),g=Oa(o,l.lightMarkers,"待后端回路灯点接口对接"),u=Oa(o,l.meshRoles,"待后端蓝牙 Mesh 接口对接"),h=Oa(o,l.deviceParams,"待后端自治参数下发接口对接"),w=Oa(o,l.manageDevice,"待后端设备管理接口对接"),S=e.tree.zones.filter(b=>b.floorId===e.activeFloorId),y=e.floorDevices.filter(b=>b.category==="gateway"),I=e.bindingDraft&&e.bindingDraft.deviceId===n.id?e.bindingDraft:{deviceId:n.id,gatewayId:n.hardwareBinding?.gatewayId??(n.category==="gateway"?n.id:y[0]?.id??""),protocol:n.hardwareBinding?.protocol??to[0],networkAddress:n.hardwareBinding?.networkAddress??"",portOrChannel:n.hardwareBinding?.portOrChannel??"",modbusUnitId:String(n.hardwareBinding?.modbusUnitId??""),physicalInstalled:n.physicalInstalled};return`
    <aside class="dep-docked-drawer ${t?"dep-docked-drawer--sticky":""}" aria-label="设备配置抽屉">
      <div class="pacom-drawer-head">
        <div style="min-width:0; flex:1;">
          <div class="dep-drawer-title-row">
            <h3 class="pacom-drawer-title">${a(n.name)}</h3>
            <span class="pacom-badge ${$.cls}">${$.label}</span>
          </div>
          <div class="pacom-row-sub" style="margin-top:3px;">
            ${a(e.getZoneLabel(n.logicalZoneId))} ｜ ${a(dn[n.category])} ｜ v${n.version}
          </div>
        </div>
        <div style="display:inline-flex; align-items:center; gap:4px; flex-shrink:0;">
          <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-toggle-edit-dev-meta="1" ${w}>${e.editingDeviceMeta?"收起":"编辑"}</button>
          <button type="button" class="pacom-drawer-close" data-close-sel="1" aria-label="收起抽屉">${ie("x",16)}</button>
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
                ${S.map(b=>`<option value="${a(b.id)}" ${n.logicalZoneId===b.id?"selected":""}>${a(b.name)}</option>`).join("")}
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
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-add-light-marker="${a(n.id)}" ${g}>+ 添加灯点</button>
                </div>
                ${r.length===0?'<span class="pacom-row-sub">可切至画布「回路灯点」直接点图落点，或点右上角添加</span>':r.map(b=>`
                          <div class="pacom-receipt-item" style="padding:8px 10px;">
                            <span style="font-size:14px;"><strong>${a(b.channel)}</strong> ｜ ${a(b.label)}</span>
                            <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-del-light-marker="${a(b.id)}" ${g}>删除</button>
                          </div>`).join("")}
              </div>`:""}

          ${ga(n)?`
              <div class="dep-drawer-section">
                <div class="dep-drawer-section-head">
                  <span class="dep-drawer-section-title">
                    <span>蓝牙 Mesh 节点角色</span>
                    ${ka("蓝牙 Mesh 角色说明","Proxy 代理建议每层启用 2–3 个供现场移动端接入；Relay 中继建议控制在总节点 10% 以内，面板默认关闭以避免广播风暴。")}
                  </span>
                  <code style="font-size:12px; color:var(--pacom-text-secondary);">${a(p.meshUuid)}</code>
                </div>
                <div class="dep-drawer-switch-row">
                  <span>Proxy 代理</span>
                  <button type="button" class="pacom-switch" role="switch" aria-checked="${p.proxy}" aria-label="切换 Proxy 代理" data-toggle-mesh-role="proxy" data-mesh-dev="${a(n.id)}" ${u}><span class="pacom-switch-thumb"></span></button>
                </div>
                <div class="dep-drawer-switch-row">
                  <span>Relay 中继</span>
                  <button type="button" class="pacom-switch" role="switch" aria-checked="${p.relay}" aria-label="切换 Relay 中继" data-toggle-mesh-role="relay" data-mesh-dev="${a(n.id)}" ${u}><span class="pacom-switch-thumb"></span></button>
                </div>
              </div>`:""}

          <form data-role="binding-form" class="dep-drawer-section">
            <span class="dep-drawer-section-title">硬件绑定与物理安装复核</span>
            ${n.category!=="gateway"?`
                <label class="dep-field">
                  <span class="dep-field-label">所属上游网关</span>
                  <select class="pacom-select" name="gatewayId" data-binding-field="gatewayId" ${o?"":"disabled"}>
                    ${y.length===0?'<option value="">本层暂未登记网关（请先添加边缘网关）</option>':`<option value="">请选择上游网关</option>${y.map(b=>`<option value="${a(b.id)}" ${I.gatewayId===b.id?"selected":""}>${a(b.name)}${b.connectivity==="offline"?"（离线）":""}</option>`).join("")}`}
                  </select>
                </label>`:`<input type="hidden" name="gatewayId" value="${a(n.id)}" />`}
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">通信协议</span>
                <select class="pacom-select" name="protocol" data-binding-field="protocol" ${o?"":"disabled"}>
                  ${to.map(b=>`<option value="${b}" ${I.protocol===b?"selected":""}>${b.toUpperCase()}</option>`).join("")}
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
                  <label class="dep-field"><span class="dep-field-label">制冷下限 (°C)</span><input class="pacom-input" name="coolMinC" type="number" step="0.5" min="16" max="30" value="${m.coolMinC??22}" ${h} /></label>
                  <label class="dep-field"><span class="dep-field-label">制热上限 (°C)</span><input class="pacom-input" name="heatMaxC" type="number" step="0.5" min="16" max="32" value="${m.heatMaxC??26}" ${h} /></label>
                  <label class="dep-field"><span class="dep-field-label">无人节能延时 (分)</span><input class="pacom-input" name="unoccupiedDelayMin" type="number" min="1" max="240" value="${m.unoccupiedDelayMin??20}" ${h} /></label>
                  <label class="dep-field"><span class="dep-field-label">防频繁启停 (分)</span><input class="pacom-input" name="minCycleMin" type="number" min="1" max="30" value="${m.minCycleMin??5}" ${h} /></label>
                </div>`:n.category==="gateway"?`
                  <div>
                    <div class="dep-drawer-section-title">网关离线自治与心跳策略</div>
                    <div class="pacom-row-sub">断网时维持本地联动与边缘缓存上报，保存后需重同步并复检</div>
                  </div>
                  <div class="dep-param-grid">
                    <label class="dep-field"><span class="dep-field-label">心跳周期 (秒)</span><input class="pacom-input" name="heartbeatSec" type="number" min="5" max="300" value="${m.heartbeatSec??30}" ${h} /></label>
                    <label class="dep-field"><span class="dep-field-label">断网自治保持 (分)</span><input class="pacom-input" name="offlineHoldMin" type="number" min="5" max="1440" value="${m.offlineHoldMin??120}" ${h} /></label>
                    <label class="dep-field" style="grid-column:span 2;"><span class="dep-field-label">边缘缓存刷新间隔 (秒)</span><input class="pacom-input" name="cacheFlushSec" type="number" min="10" max="600" value="${m.cacheFlushSec??60}" ${h} /></label>
                  </div>`:n.category==="meter"?`
                    <div>
                      <div class="dep-drawer-section-title">智能电表计量采集参数</div>
                      <div class="pacom-row-sub">配置轮询周期、互感器变比倍率与需量统计滑窗</div>
                    </div>
                    <div class="dep-param-grid">
                      <label class="dep-field"><span class="dep-field-label">采集轮询周期 (秒)</span><input class="pacom-input" name="pollSec" type="number" min="5" max="300" value="${m.pollSec??15}" ${h} /></label>
                      <label class="dep-field"><span class="dep-field-label">CT 变比倍率</span><input class="pacom-input" name="ctRatio" type="number" min="1" max="1000" value="${m.ctRatio??1}" ${h} /></label>
                      <label class="dep-field" style="grid-column:span 2;"><span class="dep-field-label">需量滑窗周期 (分)</span><input class="pacom-input" name="demandWindowMin" type="number" min="5" max="60" value="${m.demandWindowMin??15}" ${h} /></label>
                    </div>`:`
                    <div>
                      <div class="dep-drawer-section-title">人感与光感自治参数</div>
                      <div class="pacom-row-sub">保存后需在「设备网络」重新同步边缘并复执行自检</div>
                    </div>
                    <div class="dep-param-grid">
                      <label class="dep-field"><span class="dep-field-label">自动关灯延时 (分)</span><input class="pacom-input" name="offDelayMin" type="number" min="1" max="180" value="${m.offDelayMin}" ${h} /></label>
                      <label class="dep-field"><span class="dep-field-label">恢复自动延时 (分)</span><input class="pacom-input" name="restoreMin" type="number" min="1" max="180" value="${m.restoreMin}" ${h} /></label>
                      <label class="dep-field"><span class="dep-field-label">开灯光感门限 (lx)</span><input class="pacom-input" name="luxOn" type="number" min="10" max="2000" value="${m.luxOn}" ${h} /></label>
                      <label class="dep-field"><span class="dep-field-label">关灯光感门限 (lx)</span><input class="pacom-input" name="luxOff" type="number" min="10" max="2000" value="${m.luxOff}" ${h} /></label>
                    </div>`}
            <button class="pacom-btn pacom-btn--primary" type="submit" ${h}>保存设备参数</button>
          </form>`}
      </div>
    </aside>
  `}function xl(e){const{tree:t,canEdit:n,caps:o}=e;if(t.projects.length===0)return`
      <div class="dep-work-row--canvas">
        <main class="pacom-spatial-stage" style="flex:1; min-width:0; display:flex; align-items:center; justify-content:center; padding:24px;">
          <div style="max-width:480px; width:100%;">${La(n,o.spatial,"map-pin")}</div>
        </main>
      </div>`;const l=e.activeBuildingId?e.sortedBuildingFloors(e.activeBuildingId):[],p=l.find(c=>c.id===e.activeFloorId)??l[0],r=e.floorDevices,m=t.zones.filter(c=>c.floorId===e.activeFloorId),$=e.drawerOpen?r.find(c=>c.id===e.selectedId)??null:null,g=e.canvasSearch.trim().toLowerCase(),u=r.filter(c=>!(e.deviceFilter==="unverified"&&c.physicalInstalled||e.deviceFilter==="unplaced"&&c.planPoint||g&&!`${c.name} ${e.getZoneLabel(c.logicalZoneId)}`.toLowerCase().includes(g))),h=r.filter(c=>!c.planPoint).length,w=e.planChangeAlerts[e.activeFloorId]??null,S=r.find(c=>c.category==="lighting")??null,y=e.canvasBrush==="light_marker"&&$?.category==="lighting"&&n&&o.lightMarkers,I=!!p?.plan,b=Oa(n,o.spatial,"待后端空间建档接口对接");return`
    <div class="dep-work-row--canvas">
      <main class="pacom-spatial-stage" style="flex:1; min-width:0;">
        ${I?`
            <div class="pacom-hud-search-wrap dep-marking-search" data-open="${e.hudPoolOpen}">
              <button type="button" class="pacom-btn dep-open-compact-search" data-compact-search aria-label="搜索设备与打开设备池">${ie("search",16)}</button>
              <div class="pacom-hud-bar" style="padding:0 6px 0 12px;">
                ${ie("search",16)}
                <input class="pacom-hud-input" name="canvasSearch" data-dep-canvas-search placeholder="搜索本层设备或功能区…" value="${a(e.canvasSearch)}" aria-label="搜索本层设备" />
                <button type="button" class="pacom-hud-pill" style="${e.hudPoolOpen?"background:var(--pacom-selected-layer); color:var(--pacom-text-primary);":""}" data-toggle-hud-pool="1">设备池 ${r.length}${h>0?` ｜ 未标记 ${h}`:""}</button>
              </div>

              ${e.hudPoolOpen?`
                  <div class="pacom-hud-sheet">
                    <div class="pacom-hud-sheet-head">
                      <strong style="font-size:14px; font-weight:500;">${a(p?.name??"当前楼层")} 设备池（${u.length}）</strong>
                      <button type="button" class="pacom-drawer-close" data-close-hud-pool="1" aria-label="收起">${ie("x",16)}</button>
                    </div>
                    <div class="pacom-pane-toolbar" style="padding:8px 10px;">
                      <div class="pacom-tabs" role="tablist" aria-label="设备池筛选">
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.deviceFilter==="all"}" data-dev-filter="all">全部 ${r.length}</button>
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.deviceFilter==="unverified"}" data-dev-filter="unverified">待复核 ${r.filter(c=>!c.physicalInstalled).length}</button>
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.deviceFilter==="unplaced"}" data-dev-filter="unplaced">未标记 ${r.filter(c=>!c.planPoint).length}</button>
                      </div>
                    </div>
                    <div class="pacom-list" style="padding:6px;">
                      ${u.length===0?'<div class="pacom-row-sub" style="padding:20px; text-align:center;">本层暂无匹配设备</div>':u.map(c=>`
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
                 <button type="button" class="pacom-drawer-close" style="width:22px; height:22px;" data-dismiss-canvas-notice="1" aria-label="关闭提示">${ie("x",12)}</button>
               </div>`:""}

        ${e.placingMode&&$?`<div class="dep-canvas-mode-pill" role="status">
                 <span>正在定位「${a($.name)}」，请点击平面图落点</span>
                 <button type="button" class="dep-canvas-mode-cancel" data-toggle-place="1">取消</button>
               </div>`:y?`<div class="dep-canvas-mode-pill" role="status">
                   <span>回路灯点模式：点击平面图为「${a($.name)}」布置灯点</span>
                   <button type="button" class="dep-canvas-mode-cancel" data-brush="device">退出</button>
                 </div>`:e.canvasBrush==="light_marker"?`<div class="dep-canvas-mode-pill" role="status">
                     <span>回路灯点模式：请先选择一台照明回路设备</span>
                     ${S?`<button type="button" class="dep-canvas-mode-cancel" data-pick-dev="${a(S.id)}">选中 ${a(Lo(S))}</button>`:""}
                   </div>`:w?`<div class="dep-canvas-mode-pill" role="status">
                       <span>底图已更新至 v${w.currentVersion}，请核对本层 ${r.filter(c=>c.planPoint).length} 个点位</span>
                       <button type="button" class="dep-canvas-mode-cancel" data-open-plan-swap-review="${a(e.activeFloorId)}">核对受影响点位</button>
                     </div>`:e.canvasBrush==="zone"&&p?.plan&&!m.some(c=>c.outline)?`<div class="dep-canvas-empty-hint" role="status"><span>本层尚无已绘制的功能区。</span>
                         <button type="button" class="pacom-btn" data-jump-floor-config="${a(p.id)}">前往楼层配置</button></div>`:p?.plan&&r.length===0?`<div class="dep-canvas-empty-hint" role="status">
                         <span>本层底图已就绪，点击右上角「+ 新增设备」即可开始标记</span>
                       </div>`:""}

        <div class="pacom-canvas-stage" data-role="dep-stage" style="cursor:${e.placingMode||y?"crosshair":"grab"};">
          ${p?.plan?`
              <div class="pacom-canvas-viewport" data-role="dep-viewport" style="transform: translate(${e.panX}px, ${e.panY}px) scale(${e.zoom});">
                <div class="pacom-plan-wrap" data-role="deploy-plan">
                  <img class="pacom-plan-img" src="${a(p.plan.imageUrl)}" alt="${a(p.name)} 平面底图" />
                  ${co(p,m,{labels:e.canvasBrush==="zone"})}
                  ${r.filter(c=>c.planPoint).map(c=>{const B=n&&e.canvasBrush==="device"&&!e.placingMode,ae=c.connectivity==="offline"?"pacom-dot--critical":c.connectivity==="unknown"||!c.hardwareBinding?"pacom-dot--offline":c.physicalInstalled?"pacom-dot--online":"pacom-dot--warning";return`
                        <button type="button" class="pacom-pin ${c.id===e.selectedId&&e.drawerOpen?"is-selected":""} ${c.connectivity==="offline"?"pacom-pin--offline":""} ${B?"is-draggable":""}"
                          style="left:${(c.planPoint.x*100).toFixed(2)}%; top:${(c.planPoint.y*100).toFixed(2)}%;"
                          data-pick-dev="${a(c.id)}" ${B?`data-drag-pin="${a(c.id)}"`:""}
                          title="${a(c.name)}${c.physicalInstalled?" ｜ 已复核":" ｜ 待复核"}${B?"（可直接拖拽调整坐标）":""}">
                          <span class="pacom-dot ${ae}"></span>
                          <span>${a(Lo(c))}</span>
                        </button>`}).join("")}
                  ${e.canvasBrush==="light_marker"?e.lightMarkers.filter(c=>r.some(B=>B.id===c.deviceId)).map(c=>`
                            <span class="dep-light-dot" style="left:${(c.x*100).toFixed(1)}%; top:${(c.y*100).toFixed(1)}%;" title="${a(c.label)}（${a(c.channel)}）">
                              ${ie("sparkles",12)}<span>${a(c.label.slice(0,6))}</span>
                            </span>`).join(""):""}
                </div>
              </div>`:`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                  <div class="dep-empty-card" data-single-floor-drop="${a(e.activeFloorId)}" style="max-width:440px; width:100%;">
                    <div class="dep-empty-icon">${ie("upload",20)}</div>
                    <strong class="dep-empty-title">${a(p?.name??"当前楼层")} 暂未上传 2D 平面底图</strong>
                    <span class="pacom-row-sub">${n&&o.spatial?"可直接将平面底图拖拽至此，或点击下方按钮原地上传，上传后立即在此标记设备。":"当前角色为只读权限，请联系项目管理员先为本层上传平面底图。"}</span>
                    ${n&&o.spatial?`<div style="display:flex; gap:8px; flex-wrap:wrap; justify-content:center;">
                             <label class="pacom-btn pacom-btn--primary" style="cursor:pointer;">
                               <span>上传 ${a(p?.name??"本层")} 平面底图</span>
                               <input type="file" name="markingNoPlanUpload_${a(e.activeFloorId)}" accept="image/*" data-upload-floor="${a(e.activeFloorId)}" style="display:none;" ${b} />
                             </label>
                             <button type="button" class="pacom-btn" data-jump-floor-config="${a(e.activeFloorId)}">前往项目配置</button>
                           </div>`:""}
                  </div>
                </div>`}
        </div>

        ${Xo(l,e.activeFloorId,"scrubber-floor")}

        ${I?`
            <div class="pacom-canvas-dock" role="toolbar" aria-label="标记图层与缩放">
              <button type="button" class="pacom-dock-btn" aria-pressed="${e.canvasBrush==="device"}" data-brush="device">设备标记</button>
              <button type="button" class="pacom-dock-btn" aria-pressed="${e.canvasBrush==="light_marker"}" data-brush="light_marker">回路灯点</button>
              <button type="button" class="pacom-dock-btn" aria-pressed="${e.canvasBrush==="zone"}" data-brush="zone">功能区</button>
              <span class="pacom-dock-sep" aria-hidden="true"></span>
              <button type="button" class="pacom-dock-icon" data-dep-zoom="out" aria-label="缩小">${ie("minus",16)}</button>
              <button type="button" class="pacom-dock-btn" style="padding:0 8px; font-variant-numeric:tabular-nums;" data-dep-zoom="reset" data-role="dep-zoom-label">${Math.round(e.zoom*100)}%</button>
              <button type="button" class="pacom-dock-icon" data-dep-zoom="in" aria-label="放大">${ie("plus",16)}</button>
            </div>`:""}
      </main>
      ${is(e,!1)}
    </div>
  `}function Sl(e){if(e.tree.projects.length===0)return La(e.canEdit,e.caps.spatial,"list");const t=e.viewScope.level!=="floor",n=e.floorDevices,o=Go(e),l=n.filter(I=>I.connectivity==="online").length,p=n.filter(I=>I.connectivity==="offline").length,r=n.filter(Zo).length,m=!!(e.listSearch.trim()||e.listStatusFilter!=="all"||e.listCategoryFilter!=="all"),$=e.floorDeviceLoadState??{},g=t?Object.entries($).filter(([,I])=>I.state!=="loaded"):e.activeFloorId&&$[e.activeFloorId]&&$[e.activeFloorId].state!=="loaded"?[[e.activeFloorId,$[e.activeFloorId]]]:[],u=g.length>0,h=I=>u?"":`（${I}）`,w=t?Object.values($).filter(I=>I.state==="loaded").length:u?0:1,S=u&&g.every(([,I])=>I.state==="forbidden"),y=u?w===0?S?"当前范围无权查看设备列表（403）":"当前范围设备列表读取失败，暂无法统计数量":`筛选结果 ${o.length} 台 · 已读取 ${n.length} 台（已读 ${w} 层，另有 ${g.length} 个楼层读取失败或无权查看）`:`筛选结果 ${o.length} 台 · 当前范围 ${n.length} 台（${l} 在线、${p} 离线${r?`、${r} 待入网`:""}）`;return`
    <div class="dep-work-row--list ${e.drawerOpen?"is-drawer-open":""}">
      <div class="dep-work-main">
        ${_n("设备展示","inventory-view",[["list","清单"],["topology","拓扑"]],e.inventoryView)}
        <div class="pacom-log-toolbar">
          <div class="pacom-log-filters">
            <input class="pacom-input" name="deviceListSearch" style="width:220px;" data-list-search placeholder="搜索设备名称或功能区…" value="${a(e.listSearch)}" aria-label="搜索设备列表" />
            <select class="pacom-select" name="deviceListFilter" data-list-filter aria-label="按设备状态筛选">
              <option value="all" ${e.listStatusFilter==="all"?"selected":""}>全部状态${h(n.length)}</option>
              <option value="online" ${e.listStatusFilter==="online"?"selected":""}>仅看在线${h(l)}</option>
              <option value="offline" ${e.listStatusFilter==="offline"?"selected":""}>仅看离线${h(p)}</option>
              ${r>0||e.listStatusFilter==="waiting"?`<option value="waiting" ${e.listStatusFilter==="waiting"?"selected":""}>待入网${h(r)}</option>`:""}
              <option value="unverified" ${e.listStatusFilter==="unverified"?"selected":""}>待物理复核${h(n.filter(I=>!I.physicalInstalled).length)}</option>
            </select>
            <select class="pacom-select" name="deviceCategoryFilter" data-list-cat-filter aria-label="按设备类别筛选">
              <option value="all" ${e.listCategoryFilter==="all"?"selected":""}>全部类别</option>
              ${Object.keys(dn).map(I=>`<option value="${I}" ${e.listCategoryFilter===I?"selected":""}>${dn[I]}</option>`).join("")}
            </select>
            <button type="button" class="pacom-square-icon-btn" data-refresh-dep="1" title="刷新设备列表" aria-label="刷新设备列表">${ie("refresh-cw",16)}</button>
          </div>
          <span class="pacom-row-sub">${a(y)}</span>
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
                ${o.length===0?n.length===0?u?`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>${S?"无权查看当前范围设备（403）":"设备列表读取失败"}</strong><span>${a(g.map(([,I])=>I.message).filter(Boolean).join("；")||"请刷新重试或联系管理员核对楼层权限。")}</span><button type="button" class="pacom-btn pacom-btn--sm" style="margin-top:6px;" data-refresh-dep="1">重新加载</button></div></td></tr>`:`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>当前范围暂无登记设备</strong><span>${t?"在设备标记中选择楼层后可登记设备。":"登记设备后可到楼层图上标记位置。"}</span>${!t&&e.canEdit&&e.caps.createDevice?'<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" style="margin-top:6px;" data-open-new-dev="1">+ 新增设备</button>':""}</div></td></tr>`:`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>暂无匹配筛选条件的设备</strong><span>可调整搜索关键词或清空状态与类别筛选条件。</span>${m?'<button type="button" class="pacom-btn pacom-btn--sm" style="margin-top:6px;" data-clear-list-filter="1">清空筛选</button>':""}</div></td></tr>`:o.map(I=>`
                          <tr style="${t?"":"cursor:pointer;"} ${I.id===e.selectedId&&e.drawerOpen?"background:var(--pacom-selected-layer);":""}" ${t?"":`data-open-dev-drawer="${a(I.id)}"`}>
                            <td>
                              <div style="font-weight:450;">${a(I.name)}</div>
                              <div class="pacom-row-sub">${t?a(fa(e.tree,I.floorId,e.viewScope.level==="all-projects"))+" · ":""}${a(e.getZoneLabel(I.logicalZoneId))} ｜ ${a(dn[I.category])} ｜ v${I.version}</div>
                              <div class="dep-compact-meta">
                                <span class="pacom-badge ${I.hardwareBinding?"pacom-badge--neutral":"pacom-badge--warning"}">${I.hardwareBinding?I.hardwareBinding.protocol.toUpperCase():"未绑定"}</span>
                                <span class="pacom-badge ${I.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${I.physicalInstalled?"已复核":"待复核"}</span>
                                ${I.planPoint?"":'<span class="pacom-badge pacom-badge--warning">未标记</span>'}
                              </div>
                            </td>
                            <td class="dep-col-secondary"><span class="${I.planPoint?"dep-coordinates":"pacom-badge pacom-badge--warning"}">${I.planPoint?`${Math.round(I.planPoint.x*100)}%, ${Math.round(I.planPoint.y*100)}%`:"未标记"}</span></td>
                            <td class="dep-col-secondary">${I.hardwareBinding?`<strong>${a(I.hardwareBinding.protocol.toUpperCase())} · ${a(I.hardwareBinding.networkAddress)}</strong><div class="pacom-row-sub">${a(I.hardwareBinding.portOrChannel||"通道待登记")}</div>`:"未绑定"}</td>
                            <td class="dep-col-secondary"><span class="pacom-badge ${I.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${I.physicalInstalled?"已复核":"待复核"}</span></td>
                            <td>${(()=>{const b=un(I.connectivity,!!I.hardwareBinding);return`<span class="pacom-badge ${b.cls}">${b.label}</span>`})()}</td>
                            <td class="dep-device-actions">
                              <div class="dep-object-actions">
                                ${t?`<button type="button" class="pacom-btn pacom-btn--sm" data-open-scoped-device="${a(I.id)}">查看设备</button>`:`<button type="button" class="pacom-btn pacom-btn--sm" data-view-binding="${a(I.id)}">查看绑定</button>
                                ${ls("dep-device-"+I.id,I.name,`
                                ${I.hardwareBinding&&!I.physicalInstalled&&e.canEdit?`<button type="button" class="pacom-btn pacom-btn--sm" data-quick-verify-dev="${a(I.id)}">一键复核</button>`:""}
                                <button type="button" class="pacom-btn pacom-btn--sm" data-ping-dev="${a(I.id)}" ${e.canEdit?"":'disabled title="需部署编辑权限"'}>定位闪灯</button>
                                <button type="button" class="pacom-btn pacom-btn--sm" data-open-dev-params="${a(I.id)}">配置</button>
                                <button type="button" class="pacom-btn pacom-btn--sm" data-ftt-dev="${a(I.id)}" ${e.canEdit?"":'disabled title="当前角色为只读权限"'}>单机自检</button>`)}`}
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
  `}function Il(e){if(e.tree.projects.length===0)return La(e.canEdit,e.caps.spatial,"folder-kanban");const t=Oa(e.canEdit,e.caps.deviceGroups,"待后端设备分组接口对接"),n=new Map(e.floorDevices.map(u=>[u.id,u])),o=e.groupSearch.trim().toLowerCase(),l=e.groups.filter(u=>[u.name,...u.deviceIds.map(h=>n.get(h)?.name??"")].some(h=>h.toLowerCase().includes(o))),p=l.filter(u=>u.track==="mesh_auto"),r=l.filter(u=>u.track==="cloud_biz"),m=l.find(u=>u.id===e.selectedGroupId)??l[0],$=u=>{const h=u.map(w=>n.get(w)?.name??w).slice(0,3);return h.length===0?"暂未编排成员设备":`${h.join("、")}${u.length>3?` 等 ${u.length} 台`:""}`},g=u=>{const h=u.deviceIds.map(S=>n.get(S)),w=u.track==="mesh_auto"&&u.groupType.includes("灯")&&!h.some(S=>S?.category==="lighting");return`
    <div class="pacom-setting-row dep-group-row" data-selected="${u.id===m?.id}">
      <div class="pacom-setting-meta" style="gap:4px;">
        <span class="pacom-setting-title" style="flex-wrap:wrap; row-gap:4px;">
          <button type="button" class="dep-text-button" data-select-group="${a(u.id)}" aria-expanded="${u.id===m?.id}">${a(u.name)}</button>
          <span class="pacom-badge pacom-badge--neutral" style="white-space:nowrap;">${a(u.groupType)}</span>
          ${w?'<span class="pacom-badge pacom-badge--warning" style="white-space:nowrap;">缺照明执行端</span>':""}
        </span>
        <span class="dep-group-desc">${u.deviceIds.length} 台成员 · ${h.filter(S=>!S||S.connectivity!=="online").length} 台待检查 ｜ ${a($(u.deviceIds))}</span>
      </div>
      <div class="pacom-setting-control">
        <button type="button" class="pacom-btn pacom-btn--sm" data-test-group="${a(u.id)}" ${e.canEdit?"":'disabled title="需部署编辑权限"'}>组控测试</button>
        ${ls("dep-group-"+u.id,u.name,`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-group="${a(u.id)}" ${t}>编辑</button>
        <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-group="${a(u.id)}" ${t}>删除</button>`)}
      </div>
    </div>`};return`
    <input type="search" class="pacom-input" aria-label="搜索分组或成员" placeholder="搜索组名或成员" data-group-search value="${a(e.groupSearch)}">
    <div class="dep-group-columns">
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title" style="display:inline-flex; align-items:center; gap:6px;">
            <span>端侧蓝牙 Mesh 自治组（${p.length}）</span>
            ${ka("端侧蓝牙 Mesh 自治组说明","用于照明与人感/光感本地自治联动，断网仍可端侧执行；系统会自动纳入本层蓝牙适配器或边缘网关以防状态漏报。")}
          </h2>
        </div>
        <div class="pacom-settings-card">
          ${p.length===0?`<div class="pacom-setting-row"><span class="pacom-row-sub">${o?"没有匹配的端侧自治分组":"本层暂无端侧自治分组"}</span></div>`:p.map(g).join("")}
        </div>
      </section>

      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title" style="display:inline-flex; align-items:center; gap:6px;">
            <span>云端业务分组（${r.length}）</span>
            ${ka("云端业务分组说明","适用于空调、标牌或行政部门批控场景，无需依赖蓝牙 Mesh 配网，可供空间总览与智能策略复用。")}
          </h2>
        </div>
        <div class="pacom-settings-card">
          ${r.length===0?`<div class="pacom-setting-row"><span class="pacom-row-sub">${o?"没有匹配的云端业务分组":"本层暂无云端业务分组"}</span></div>`:r.map(g).join("")}
        </div>
      </section>
    </div>
    ${m?`<section class="dep-section-card"><h3>${a(m.name)} · 成员</h3>${m.deviceIds.map(u=>{const h=n.get(u);return h?`<div class="pacom-setting-row"><span>${a(h.name)} <small>${a(un(h.connectivity,!!h.hardwareBinding).label)}</small></span><button class="pacom-btn" data-topo-jump="${a(u)}">定位设备</button></div>`:"<p>成员资料不可用</p>"}).join("")||"<p>尚未添加成员</p>"}</section>`:""}
  `}function kl(e){if(e.tree.projects.length===0)return La(e.canEdit,e.caps.spatial,"waypoints");const t=e.floorDevices,n=t.filter(l=>l.category==="gateway"),o=t.filter(l=>l.connectivity==="online");return`<div class="dep-summary-strip"><span>网关 <b>${n.length}</b></span><span>关联末端 <b>${t.filter(l=>l.category!=="gateway"&&l.hardwareBinding).length}</b></span><span>无线末端 <b>${t.filter(l=>l.category!=="gateway"&&l.hardwareBinding&&ga(l)).length}</b> · 有线末端 <b>${t.filter(l=>l.category!=="gateway"&&l.hardwareBinding&&!ga(l)).length}</b></span><span>在线 <b>${o.length} / ${t.length}</b></span><span>基线 ${e.edgeSync.version>0?`v${e.edgeSync.version}`:"待建立"} · ${e.edgeSync.dirty||!e.edgeSync.lastSyncedAt?"待同步":"已同步"}<small>最近同步 ${a(e.edgeSync.lastSyncedAt||"暂无记录")}</small></span></div>
    ${_n("设备网络关系","topo-mode",[["mesh","硬件绑定"],["business","业务联动"]],e.topoMode)}
    ${e.meshFindings.length?`<div class="dep-section-card">${e.meshFindings.map(l=>`<p>${a(l.title)} ${l.deviceId?`<button class="pacom-btn" data-topo-jump="${a(l.deviceId)}">定位</button>`:""}</p>`).join("")}<button class="pacom-btn" data-clear-mesh-findings>清除结果</button></div>`:""}
    ${e.topoMode==="mesh"?os(e):`<div class="dep-binding-graph">${e.groups.map(l=>`<div class="dep-graph-branch"><strong class="dep-graph-root">${a(l.name)}<small>${a(l.groupType)}</small></strong><ul class="dep-graph-targets">${l.deviceIds.map(p=>{const r=t.find(m=>m.id===p);return r?`<li><button class="dep-graph-node" data-topo-jump="${a(p)}">${a(r.name)}</button></li>`:"<li>成员资料不可用</li>"}).join("")}</ul></div>`).join("")||"<p>尚未登记业务分组</p>"}</div>`}`}function Sa(e,t,n){return e?t?"":`disabled title="${a(n)}"`:'disabled title="当前角色为只读权限"'}function jl(e,t,n){const{tree:o,canEdit:l,caps:p}=e;if(o.projects.length===0)return La(l,p.spatial,"layers");const r=o.projects.find($=>$.id===e.activeProjectId)??o.projects[0],m=o.buildings.filter($=>$.projectId===r.id);if(e.projectDrill==="building"||e.projectDrill==="floor"){const $=m.find(g=>g.id===e.activeBuildingId)??m[0]??null;if(!$)return Do(e,r,m);if(e.projectDrill==="floor"){const g=e.sortedBuildingFloors($.id),u=g.find(h=>h.id===e.activeFloorId)??g[0]??null;if(u)return Ll(e,r,$,g,u,t,n)}return El(e,r,m,$)}return Do(e,r,m)}function rs(e,t){return e.managedFloorMode==="selected"?t.length?`指定楼层 · ${t.length>6?`${t.length} 个已建楼层`:t.map(n=>n.name).join("、")}`:"指定楼层 · 尚未添加":e.managedFloorMode?`整栋 · 地上 ${e.aboveFloors} 层${e.belowFloors>0?` · 地下 ${e.belowFloors} 层`:""}${e.hasRoof?" · 含 RF":""}`:`已建 ${t.length} 个楼层 · 管理范围待确认`}function cs(e,t,n){return`<nav class="dep-project-location" aria-label="当前位置">
    <button type="button" class="dep-project-location-link" data-proj-drill="overview">${a(e)}</button>
    <span class="dep-project-location-sep" aria-hidden="true">›</span>
    ${n?`<button type="button" class="dep-project-location-link" data-proj-drill="building">${a(t)}</button><span class="dep-project-location-sep" aria-hidden="true">›</span><span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${a(n)}</span>`:`<span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${a(t)}</span>`}
  </nav>`}function Do(e,t,n){const{canEdit:o,caps:l}=e,p=Sa(o,l.spatial,"待后端空间建档接口对接"),r=Sa(o,l.createBuilding,"暂不支持创建楼宇与楼层"),m=n.flatMap(w=>e.sortedBuildingFloors(w.id)),$=sl(t),g=ol(t),u=m.filter(w=>!!w.plan).length,h=[t.city,t.address].filter(Boolean).join(" · ")||"地址待补充";return`
    <section class="dep-project-config dep-project-config--overview" aria-label="项目空间结构">
      <div class="dep-project-strip">
        <div class="dep-project-strip-main">
          <div class="dep-project-cover" aria-hidden="true">${t.imageUrl?`<img src="${a(t.imageUrl)}" alt="" />`:ie("building-2",20)}</div>
          <div class="dep-project-root-copy">
            <strong class="dep-project-root-name">${a(t.name)}</strong>
            <span class="pacom-row-sub">${a(h)}</span>
            <span class="pacom-row-sub">${n.length} 栋楼宇 · ${m.length} 个已建楼层${m.length?` · 底图 ${u}/${m.length}`:""}</span>
          </div>
        </div>
        <button type="button" class="pacom-btn" data-open-edit-proj="1" ${p}>编辑项目</button>
      </div>
      ${n.length===0?`<div class="dep-empty-card">
            <div class="dep-empty-icon">${ie("building-2",20)}</div>
            <strong class="dep-empty-title">尚未添加楼宇</strong>
            <span class="pacom-row-sub">添加楼宇时，可选择管理整栋或指定楼层。</span>
            ${$?`<a class="pacom-btn" href="${a($)}" target="_blank" rel="noopener noreferrer">项目地图 ${ie("map-pin",14)}</a>`:g?`<span class="pacom-row-sub" data-project-coords="${a(g)}">${ie("map-pin",14)} 坐标：${a(g)}</span>`:""}
            <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-bld="1" ${r}>添加楼宇</button>
          </div>`:`<section class="dep-project-topology"><header><h2 class="pacom-section-title">空间拓扑</h2><div class="dep-tree-zoom"><output aria-label="当前缩放" data-tree-zoom-label>100%</output>${Jo()}</div></header><div class="dep-tree-frame"><div data-spatial-tree class="dep-spatial-children-scroll" tabindex="0" aria-label="${a(t.name)}的楼宇">
            <div class="dep-tree-scene"><svg class="dep-tree-edges" aria-hidden="true"></svg><div class="dep-tree-root" aria-current="true">${ie("building-2",16)} ${a(t.name)}</div><ul class="dep-spatial-children">
              ${n.map(w=>{const S=e.sortedBuildingFloors(w.id),y=S.filter(b=>!!b.plan).length,I=w.managedFloorMode==="whole"?Tn(w,S):[];return`<li class="dep-spatial-branch">
                  <article class="dep-building-card dep-project-building-card">
                    <button type="button" class="dep-project-building-open" data-drill-building="${a(w.id)}" aria-label="进入 ${a(w.name)} 楼层配置">
                      <span class="dep-building-stage">
                        ${w.imageUrl?`<img src="${a(w.imageUrl)}" alt="" />`:`<span class="dep-project-building-no-image">${ie("building-2",20)}<span>未上传楼宇图片</span></span>`}
                      </span>
                      <span class="dep-building-body">
                        <span class="dep-building-name"><span>${a(w.name)}</span></span>
                        <span class="pacom-row-sub dep-project-managed-description">${a(rs(w,S))}</span>
                        <span class="pacom-row-sub">${S.length?`底图 ${y}/${S.length}${y===S.length?" · 已齐全":` · 待上传 ${S.length-y} 层`}`:"尚未添加楼层"}</span>
                      </span>
                      <span class="dep-building-arrow" aria-hidden="true">查看楼层 ${ie("chevron-right",14)}</span>
                    </button>
                    <div class="dep-project-building-actions">
                      ${I.length?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-fill-missing-floors="${a(w.id)}" ${p}>补齐 ${I.length} 个规划楼层</button>`:"<span></span>"}
                      <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-building="${a(w.id)}" ${p}>编辑</button>
                    </div>
                  </article>
                </li>`}).join("")}
            </ul></div>
          </div></div><footer>${$?`<a class="pacom-btn" href="${a($)}" target="_blank" rel="noopener noreferrer">查看项目地图 ${ie("map-pin",14)}</a>`:g?`<span class="pacom-row-sub" data-project-coords="${a(g)}">${ie("map-pin",14)} 坐标：${a(g)}</span>`:'<span class="pacom-row-sub">待补充项目位置</span>'}</footer></section>`}
    </section>
  `}function El(e,t,n,o){const{canEdit:l,caps:p}=e,r=Sa(l,p.spatial,"待后端空间建档接口对接"),m=e.sortedBuildingFloors(o.id),$=m.filter(c=>!c.plan),g=$.length,u=g===1?$[0]:null,h=m.filter(c=>e.tree.zones.filter(B=>B.floorId===c.id).length===0).length,w=o.managedFloorMode==="whole"?Tn(o,m):[],S=m.filter(c=>!c.areaSqm),y=S.filter(c=>c.kind==="above"?!0:c.kind==="below"?e.batchAreaIncludeBelow:c.kind==="roof"?e.batchAreaIncludeRoof:!1),I=e.floorListSearch.trim().toLowerCase(),b=m.filter(c=>{if(e.floorListFilter==="missing_plan"&&c.plan||e.floorListFilter==="missing_zone"&&e.tree.zones.filter(B=>B.floorId===c.id).length>0)return!1;if(I){const B=e.tree.zones.filter(ae=>ae.floorId===c.id).map(ae=>ae.name).join(" ");if(!`${c.name} ${B}`.toLowerCase().includes(I))return!1}return!0});return`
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
            ${ie("more-horizontal",16)}
          </button>
          ${e.l2MoreOpen?`<div class="dep-row-menu" role="menu" style="min-width:148px;">
                   <button type="button" class="dep-row-menu-item" role="menuitem" data-edit-building="${a(o.id)}" ${r}>楼宇参数</button>
                   ${S.length>0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-batch-fill-area="${a(o.id)}" ${r}>批量填面积</button>`:""}
                   ${m.length>0&&w.length>0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-fill-missing-floors="${a(o.id)}" ${r}>补齐缺失 ${w.length} 层</button>`:""}
                   ${m.length>0&&g===0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-open-batch-modal="1" ${r}>批量替换底图</button>`:""}
                 </div>`:""}
        </div>
        ${m.length?`<button type="button" class="pacom-btn" data-open-new-floor="1" ${r}>新增楼层</button>`:""}
        ${u?`<label class="pacom-btn pacom-btn--primary dep-project-upload" style="opacity:${!l||!p.spatial?"0.45":"1"};">
                 <span>上传 ${a(u.name)} 底图</span>
                 <input type="file" class="dep-project-file-input" name="singleMissingPlan_${a(u.id)}" accept="image/*" data-upload-floor="${a(u.id)}" ${r} />
               </label>`:g>1?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-batch-modal="1" ${r}>批量上传底图</button>`:""}
      </div>
    </div>

    ${m.length===0?`
        <div class="dep-empty-card">
          <div class="dep-empty-icon">${ie("layers",20)}</div>
          <strong class="dep-empty-title">${a(o.name)} 暂无楼层</strong>
          <span class="pacom-row-sub">先添加需要管理的楼层，再上传对应的平面底图。</span>
          <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-floor="1" ${r}>新增楼层</button>
        </div>`:`
        <div class="pacom-log-toolbar">
          <div class="pacom-log-filters">
            <div class="pacom-tabs" role="tablist" aria-label="楼层筛选">
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorListFilter==="all"}" data-floor-list-filter="all">全部 ${m.length}</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorListFilter==="missing_plan"}" data-floor-list-filter="missing_plan">缺底图 ${g}</button>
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
                       <input class="pacom-input" name="batchStdArea" type="number" step="0.1" min="1" placeholder="填写实际标准层面积" required ${r} />
                     </label>
                     <div style="display:flex; align-items:center; gap:14px; padding-bottom:6px; font-size:13px; color:var(--pacom-text-secondary); flex-wrap:wrap;">
                       <label style="display:inline-flex; align-items:center; gap:6px; cursor:pointer;"><input type="checkbox" name="incBelow" data-batch-area-opt="below" ${e.batchAreaIncludeBelow?"checked":""} />包含地下层</label>
                       <label style="display:inline-flex; align-items:center; gap:6px; cursor:pointer;"><input type="checkbox" name="incRoof" data-batch-area-opt="roof" ${e.batchAreaIncludeRoof?"checked":""} />包含屋面层 (RF)</label>
                     </div>
                   </div>
                   <div style="display:inline-flex; gap:8px;">
                     <button type="button" class="pacom-btn pacom-btn--sm" data-close-batch-area="1">取消</button>
                     <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${y.length===0||!l||!p.spatial?"disabled":""}>应用至 ${y.length} 个空缺层</button>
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
                ${b.length===0?'<tr><td colspan="6"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>当前筛选无匹配楼层</strong><span>可切换回「全部」查看已建楼层。</span></div></td></tr>':b.map(c=>{const B=e.tree.zones.filter(ae=>ae.floorId===c.id);return`
                            <tr style="cursor:pointer;" data-drill-floor="${a(c.id)}">
                              <td>
                                <div style="display:inline-flex; align-items:center; gap:8px;">
                                  <span class="pacom-dot ${c.plan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                  <strong>${a(c.name)}</strong>
                                </div>
                              </td>
                              <td><span class="pacom-row-sub">${c.areaSqm?`${c.areaSqm} m²`:"—"}</span></td>
                              <td><div class="dep-project-boundary-summary">${c.managementBoundary?.mode==="partial"?`<span>部分区域</span><span class="pacom-row-sub">${a(c.managementBoundary.areaName)}</span>${ja(c)?'<span class="pacom-badge pacom-badge--warning">边界待复核</span>':""}`:"<span>整层</span>"}</div></td>
                              <td>
                                <div style="display:inline-flex; align-items:center; gap:8px;">
                                  ${c.plan?`<button type="button" class="dep-floor-thumb" data-open-lightbox="1" data-lb-title="${a(o.name)} ${a(c.name)} 平面底图" data-lb-src="${a(c.plan.imageUrl)}" title="查看大图"><img src="${a(c.plan.imageUrl)}" alt="${a(c.name)}" /></button>
                                         <span class="pacom-badge ${e.planChangeAlerts[c.id]?"pacom-badge--warning":"pacom-badge--online"}">${e.planChangeAlerts[c.id]?"换图待核对":"已就绪"}</span>`:'<span class="pacom-badge pacom-badge--warning">待上传</span>'}
                                  <label class="pacom-btn pacom-btn--ghost pacom-btn--sm dep-project-upload" data-stop-row="1" style="opacity:${!l||!p.spatial?"0.45":"1"};">
                                    <span>${c.plan?"替换":"上传"}</span>
                                    <input type="file" class="dep-project-file-input" name="floorPlan_${a(c.id)}" accept="image/*" data-upload-floor="${a(c.id)}" ${r} />
                                  </label>
                                </div>
                              </td>
                              <td>
                                ${B.length>0?`<span>${B.length} 区</span> <span class="pacom-row-sub" style="margin-left:4px;">${a(B.slice(0,2).map(ae=>ae.name.replace(new RegExp(`^${c.name}\\s*`,"i"),"")).join("、"))}${B.length>2?"…":""}</span>`:'<span class="pacom-row-sub">未划分</span>'}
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
            <span>显示 ${b.length} / ${m.length} 层 ｜ 已传底图 ${m.length-g} 层</span>
          </div>
        </div>`}
    </div>
  `}function Ll(e,t,n,o,l,p,r){const{canEdit:m,caps:$}=e,g=Sa(m,$.spatial,"待后端空间建档接口对接"),u=Sa(m,$.floorDocs,"待后端工程资料接口对接"),h=e.tree.zones.filter(b=>b.floorId===l.id),w=e.floorDocs.filter(b=>b.floorId===l.id),S=e.floorDevices.filter(b=>b.floorId===l.id),y=o.filter(b=>b.id!==l.id),I=m&&$.spatial;return`
    <div class="dep-project-config dep-project-config--floor">
    <div class="dep-drill-bar">
      <div class="dep-project-heading-copy">
        ${cs(t.name,n.name,l.name)}
        <div class="dep-project-heading-meta">
          <span class="pacom-row-sub">${l.plan?`底图 v${l.plan.planVersion}`:"待上传底图"} · ${h.length} 个功能区</span>
        </div>
      </div>
      ${l.plan?`<div class="pacom-unified-head-actions">
        <button type="button" class="pacom-btn" data-jump-floor-marking="${a(l.id)}">前往设备标记 →</button>
      </div>`:""}
    </div>

    <div class="dep-floor-workbench">
      <div class="dep-fit-area">${Xo(o,l.id,"drill-floor-btn")}${l.plan?Jo():""}</div>
      <button type="button" data-floor-inspector class="pacom-btn dep-inspector-switch" aria-expanded="true">收起详情</button>
      ${l.plan?p(l):""}
    <div class="dep-plan-preview-box" ${I?`data-single-floor-drop="${a(l.id)}"`:""}>
      ${l.plan?`<div class="dep-plan-toolbar">
        <button type="button" class="dep-plan-tool-btn" data-open-lightbox="1" data-lb-title="${a(n.name)} ${a(l.name)} 平面底图" data-lb-src="${a(l.plan.imageUrl)}">查看大图</button>
        <label class="dep-plan-tool-btn dep-project-upload" style="opacity:${I?"1":"0.45"};">
          <span>替换底图</span>
          <input type="file" class="dep-project-file-input" name="floorPlanDrop_${a(l.id)}" accept="image/*" data-upload-floor="${a(l.id)}" ${g} />
        </label>
        ${l.managementBoundary?.mode==="partial"||h.some(b=>b.outline)?"":`<button type="button" class="dep-plan-tool-btn" style="color:var(--pacom-status-critical);" data-clear-floor-plan="${a(l.id)}" ${g}>移除底图</button>`}
      </div>`:""}
      ${l.plan?r(l):`<div class="dep-plan-empty-drop">
               <div class="dep-empty-icon">${ie("upload",20)}</div>
               <strong style="font-size:14px; font-weight:450; color:var(--pacom-text-primary);">${a(l.name)} 尚未上传平面底图</strong>
               <span class="pacom-row-sub">${I?"拖拽图片到此处，或选择文件。支持 WebP / PNG / JPG。":m?"底图上传功能暂不可用。":"可由具有编辑权限的成员上传底图。"}</span>
               ${I?`<label class="pacom-btn pacom-btn--primary dep-project-upload">
                 <span>选择平面图文件</span>
                 <input type="file" class="dep-project-file-input" name="floorPlanEmpty_${a(l.id)}" accept="image/*" data-upload-floor="${a(l.id)}" ${g} />
               </label>`:""}
             </div>`}
    </div>

    ${l.plan?"":p(l)}
    </div>

    <section class="pacom-section">
      <div class="pacom-section-head">
        <h2 class="pacom-section-title">楼层属性与空间划分</h2>
        <span class="pacom-row-sub">已关联 ${S.length} 台设备 ｜ ${h.length} 个功能区</span>
      </div>
      <div class="pacom-settings-card">
        <div class="pacom-setting-row pacom-setting-row--end">
          <form data-save-floor="${a(l.id)}" style="display:flex; align-items:flex-end; gap:12px; flex-wrap:wrap; flex:1;">
            <label class="dep-field" style="width:120px;">
              <span class="dep-field-label">楼层名称</span>
              <input class="pacom-input" name="fName" value="${a(l.name)}" required ${g} />
            </label>
            <label class="dep-field" style="width:150px;">
              <span class="dep-field-label">建筑面积 (m²)</span>
              <input class="pacom-input" name="fArea" type="number" step="0.1" value="${a(l.areaSqm??"")}" placeholder="选填" ${g} />
            </label>
            <button type="submit" class="pacom-btn" ${g}>保存属性</button>
          </form>
          <button type="button" class="pacom-btn pacom-btn--danger" data-delete-floor="${a(l.id)}" ${!m||!$.spatial||S.length>0?`disabled title="${S.length>0?`已关联 ${S.length} 台设备，请先解绑后再删除`:m?"待后端空间建档接口对接":"当前角色为只读权限"}"`:""}>删除楼层</button>
        </div>

        <div class="pacom-setting-row" style="justify-content:space-between; gap:12px;">
          <div style="display:flex; align-items:center; gap:8px;">
            <div class="pacom-tabs" role="tablist" aria-label="楼层附属配置">
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorDetailTab==="zones"}" data-floor-detail-tab="zones">功能区（${h.length}）</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorDetailTab==="docs"}" data-floor-detail-tab="docs">工程资料（${w.length}）</button>
            </div>
            ${ka("功能区与工程资料说明","功能区用于按办公区、实验区、会议室等逻辑范围归类设备与策略；跨楼层复用名称和类型，轮廓在各层图纸上分别绘制。")}
          </div>
          ${e.floorDetailTab==="zones"?h.length>0&&y.length>0?`<button type="button" class="pacom-btn" data-open-copy-zones="${a(l.id)}" ${g}>复用至其他层…</button>`:"":`<label class="pacom-btn" style="cursor:${!m||!$.floorDocs?"not-allowed":"pointer"}; opacity:${!m||!$.floorDocs?"0.45":"1"};">
                   <span>+ 关联文件</span>
                   <input type="file" name="attachDoc_${a(l.id)}" accept=".pdf,.xlsx,.xls,.csv,.doc,.docx,.dwg,.png,.jpg,.jpeg,.webp,.txt" data-attach-doc="${a(l.id)}" style="display:none;" ${u} />
                 </label>`}
        </div>

        ${e.floorDetailTab==="zones"?`
              ${h.length===0?`
                  <div class="pacom-setting-row" style="flex-direction:column; align-items:flex-start; gap:10px;">
                    <span class="pacom-row-sub">可用模板批量添加功能区名称，再在图上绘制轮廓。</span>
                    <div style="display:flex; flex-wrap:wrap; gap:8px;">
                      ${Qo.map(b=>`<button type="button" class="pacom-btn pacom-btn--sm" data-apply-zone-tpl="${a(b.key)}" data-tpl-floor="${a(l.id)}" ${g}>+ ${a(b.label)}</button>`).join("")}
                    </div>
                  </div>`:h.map(b=>e.editingZoneId===b.id?`
                            <form class="pacom-setting-row" style="gap:10px; justify-content:flex-start; align-items:flex-end;" data-save-edit-zone="${a(b.id)}" data-zone-floor="${a(l.id)}">
                              <label class="dep-field" style="width:220px;">
                                <span class="dep-field-label">功能区名称</span>
                                <input class="pacom-input" name="zName" maxlength="80" value="${a(b.name)}" required ${g} />
                              </label>
                              <label class="dep-field" style="width:140px;">
                                <span class="dep-field-label">空间类型</span>
                                <select class="pacom-select" name="zCat" ${g}>
                                  ${Object.keys(Pa).map(c=>`<option value="${c}" ${b.category===c?"selected":""}>${Pa[c]}</option>`).join("")}
                                </select>
                              </label>
                              <button type="submit" class="pacom-btn pacom-btn--primary" ${g}>保存</button>
                              <button type="button" class="pacom-btn" data-cancel-edit-zone="1">取消</button>
                            </form>`:`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">${a(b.name)} <span class="pacom-badge pacom-badge--neutral">${a(Pa[b.category]??b.category)}</span></span><span class="pacom-row-sub">${b.outline?Va(b,l)?"轮廓待复核":"已绘制轮廓":"待绘制"}</span>
                              </div>
                              <div class="pacom-setting-control">
                                ${l.plan?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-zone-list-draw="${a(b.id)}" ${ja(l)?'disabled title="请先复核管理边界"':g}>${b.outline?Va(b,l)?"复核轮廓":"编辑轮廓":"绘制轮廓"}</button>`:""}
                                <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-zone="${a(b.id)}" ${g}>编辑资料</button>
                                <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-zone="${a(b.id)}" ${g}>删除</button>
                              </div>
                            </div>`).join("")}
              <form class="pacom-setting-row" style="gap:10px; justify-content:flex-start; align-items:flex-end;" data-add-zone="${a(l.id)}">
                <label class="dep-field" style="width:240px;">
                  <span class="dep-field-label">新增功能区</span>
                  <input class="pacom-input" name="zoneName" maxlength="80" placeholder="如：${a(l.name)} 东侧实验区" required ${g} />
                </label>
                <label class="dep-field" style="width:140px;">
                  <span class="dep-field-label">空间类型</span>
                  <select class="pacom-select" name="zoneCat" ${g}>
                    ${Object.keys(Pa).map(b=>`<option value="${b}">${Pa[b]}</option>`).join("")}
                  </select>
                </label>
                <button type="submit" class="pacom-btn" ${g}>+ 添加功能区</button>
              </form>`:w.length===0?'<div class="pacom-setting-row"><span class="pacom-row-sub">本层暂无关联竣工图纸或设备手册，可点击右上角「+ 关联文件」挂载。</span></div>':w.map(b=>`
                    <div class="pacom-setting-row">
                      <div class="pacom-setting-meta">
                        <span class="pacom-setting-title">${a(b.name)}</span>
                        <span class="pacom-row-sub">${a(b.boundScope)} · ${b.planVersion?`关联底图 v${b.planVersion}`:"未记录底图版本"} ｜ ${a(b.size)} ｜ ${a(b.updatedAt)}</span>
                      </div>
                      <div class="pacom-setting-control">
                        <select class="pacom-select" name="docCat_${a(b.id)}" data-doc-category="${a(b.id)}" aria-label="资料分类" style="width:108px;" ${Sa(m,$.manageDocs,"待后端资料分类接口对接")}>
                          ${cl.map(c=>`<option value="${c}" ${b.category===c?"selected":""}>${c}</option>`).join("")}
                        </select>
                        <button type="button" class="pacom-btn pacom-btn--sm" data-preview-doc="${a(b.id)}">${b.fileUrl?"打开":"查阅"}</button>
                        <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-doc="${a(b.id)}" ${Sa(m,$.manageDocs,"待后端工程资料删除接口对接")}>删除</button>
                      </div>
                    </div>`).join("")}
      </div>
    </section>
    </div>
  `}function Ln(e,t,n){const o=e.projects.find(r=>r.id===t?.projectId);if(!o)return{level:"overview",projectId:(e.projects.find(m=>m.id===n)??e.projects[0])?.id??""};const l=e.buildings.find(r=>r.id===t?.buildingId&&r.projectId===o.id);if(!l||t?.level==="overview")return{level:"overview",projectId:o.id};const p=e.floors.find(r=>r.id===t?.floorId&&r.buildingId===l.id);return!p||t?.level!=="floor"?{level:"building",projectId:o.id,buildingId:l.id}:{level:"floor",projectId:o.id,buildingId:l.id,floorId:p.id}}function sn(e,t){e.selected=t,e.insertAfter=void 0;const n=e.vertices[t];n&&(e.cursor={...n})}function Fl(e,{floor:t,zones:n}){const o=n.find(l=>l.id===e.id);return(!e.id||!!o)&&e.revision===(o?.revision??0)&&e.planVersion===t.plan?.planVersion&&e.boundaryRevision===(t.managementBoundary?.revision??0)}const za=e=>Math.round(Math.max(0,Math.min(1,e))*1e4)/1e4,Ml={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},Fn=e=>`left:${e.x*100}%;top:${e.y*100}%`;function Al(){const e=new Map,t=new Map;function n(p,r){if(!p.plan)return;const m=structuredClone(r?.outline?.vertices??[]);e.set(p.id,{id:r?.id,name:r?.name??"",category:r?.category??"office",revision:r?.revision??0,planVersion:p.plan.planVersion,boundaryRevision:p.managementBoundary?.revision??0,vertices:m,history:[],selected:-1,cursor:m.at(-1)??{x:.5,y:.5},saving:!1,error:""}),r&&t.set(p.id,r.id)}function o(p){const{floor:r,zones:m,devices:$,canWrite:g}=p;if(!r.plan)return"";const u=e.get(r.id),h=u&&g(u.id)?u:void 0,w=m.find(B=>B.id===t.get(r.id)),S=ja(r),y=!!(h&&(h.conflict||!Fl(h,p))),I=!!h&&!y,b=m.filter(B=>B.outline).length,c=h?.saving?" disabled":"";return`<section class="dep-zone-studio" data-zone-workspace="${a(r.id)}" aria-label="楼层功能区图纸">
      <div class="dep-zone-tools">
        ${h?`<strong>${h.id?"编辑功能区":"绘制功能区"}</strong>`:`${m.length>6?'<input class="pacom-input" type="search" placeholder="搜索功能区" aria-label="搜索本层功能区" data-zone-search>':""}<label class="dep-zone-choice">功能区
          <select class="pacom-select" data-zone-choice>
            <option value="">全部功能区（${m.length}）</option>
            ${m.map(B=>`<option value="${a(B.id)}"${B.id===w?.id?" selected":""}>${a(B.name)}${B.outline?Va(B,r)?" · 待复核":"":" · 待绘制"}</option>`).join("")}
          </select></label>
          ${w&&g(w.id)?`<button type="button" class="pacom-btn" data-zone-edit${S?" disabled":""}>${w.outline?Va(w,r)?"复核轮廓":"编辑轮廓":"绘制轮廓"}</button>
            <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-remove>删除功能区</button>`:""}
          ${g()?`<button type="button" class="pacom-btn" data-zone-new${S?" disabled":""}>绘制功能区</button>`:""}`}
      </div>
      ${I?`<div class="dep-zone-tools">
        <label class="dep-boundary-field"><span>功能区名称</span><input class="pacom-input" maxlength="80" data-zone-name value="${a(h.name)}"${c}></label>
        <label class="dep-boundary-field"><span>空间类型</span><select class="pacom-select" data-zone-type${c}>${Object.entries(Pa).map(([B,ae])=>`<option value="${B}"${h.category===B?" selected":""}>${ae}</option>`).join("")}</select></label>
      </div>`:""}
      <div class="dep-zone-paper"><div class="dep-zone-image">
        <img src="${a(r.plan.imageUrl)}" alt="${a(r.name)} 平面底图" draggable="false">
        ${co(r,m,{selectedId:w?.id,omitId:I?h.id:void 0,action:h?void 0:"pick-zone",labels:!h})}
        ${$.filter(B=>B.floorId===r.id&&B.planPoint).map(B=>`<span class="dep-zone-device" data-zone-device="${a(B.id)}" style="${Fn(B.planPoint)}" title="${a(B.name)}"></span>`).join("")}
        ${I?`<div class="dep-zone-draw" data-zone-canvas tabindex="0" aria-label="功能区图纸。方向键移动光标，回车落点。">
          <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true"><polygon class="plan-zone-shape is-selected" data-zone-line /></svg>
          <div data-zone-handles aria-hidden="true"></div><span class="dep-zone-cursor" data-zone-cursor></span>
        </div>`:""}
      </div></div>
      ${y?`<p role="status">图纸、边界或功能区已更新。请重新载入后核对轮廓。</p>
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
          <button type="button" class="pacom-btn pacom-btn--primary" data-zone-save>${h.saving?"保存中…":"保存功能区"}</button></div>`:!y&&(S||b<m.length)?`<p class="pacom-row-sub">${S?"请先在管理边界中复核新图纸，再编辑功能区。":`本层有 ${m.length-b} 个功能区待绘制。`}</p>`:""}
    </section>`}function l(p,r,m){const{floor:$,zones:g}=r,u=p.querySelector("[data-zone-workspace]");if(!u||u.dataset.zoneWorkspace!==$.id)return;const h=k=>u.querySelector(k),w=k=>{u.isConnected&&(u.outerHTML=o(r),l(p,r,m),p.querySelector(k)?.focus())},S=k=>{t.set($.id,k),w("[data-zone-choice]")};h("[data-zone-search]")?.addEventListener("input",k=>{const W=k.currentTarget.value.trim().toLowerCase();u.querySelectorAll("[data-zone-choice] option").forEach(K=>{K.hidden=!!K.value&&!K.text.toLowerCase().includes(W)})}),h("[data-zone-choice]")?.addEventListener("change",k=>S(k.currentTarget.value)),u.querySelectorAll("[data-pick-zone]").forEach(k=>k.addEventListener("click",()=>S(k.dataset.pickZone)));const y=g.find(k=>k.id===t.get($.id));h("[data-zone-new]")?.addEventListener("click",()=>{n($),w("[data-zone-name]")}),h("[data-zone-edit]")?.addEventListener("click",()=>{n($,y),w("[data-zone-name]")}),h("[data-zone-remove]")?.addEventListener("click",()=>{y&&m.remove(y)}),h("[data-zone-cancel]")?.addEventListener("click",()=>{e.delete($.id),w("[data-zone-choice]")}),h("[data-zone-reload]")?.addEventListener("click",async()=>{e.delete($.id),await m.reload()});const I=e.get($.id),b=h("[data-zone-canvas]");if(!I||!b)return;const c=I,B=h("[data-zone-vertex]"),ae=h("[data-zone-save]"),te=h("[data-zone-name]"),C=h("[data-zone-type]"),ee=h("[data-zone-drop-vertex]"),Se=h("[data-zone-insert]"),be=h("[data-zone-undo]"),N=h("[data-zone-handles]"),ge=h("[data-zone-line]"),ue=h("[data-zone-cursor]"),we=h("[data-zone-error]"),xe=h("[data-zone-count]");function Be(k){ge.setAttribute("points",no(k)),N.innerHTML=k.map((W,K)=>`<i class="dep-zone-handle${K===c.selected?" is-selected":""}" style="${Fn(W)}"></i>`).join(""),ue.style.cssText=Fn(c.cursor)}function Re(){Be(c.vertices);const k=c.insertAfter===void 0?"新增顶点":`在顶点 ${c.insertAfter+1} 后新增`;B.innerHTML=`<option value="-1">${k}</option>`+c.vertices.map((K,ve)=>`<option value="${ve}">顶点 ${ve+1}</option>`).join(""),B.value=String(c.selected),ee.disabled=c.saving||c.selected<0,Se.disabled=ee.disabled||c.vertices.length>=cn,be.disabled=c.saving||!c.history.length,xe.textContent=`${c.vertices.length} 个顶点`;const W=Ls($,g,c.vertices,c.id);we.textContent=c.error||(c.vertices.length>=3?W:""),we.hidden=!we.textContent,ae.disabled=c.saving||!c.name.trim()||!!W}function Me(k,W){c.history.push(c.vertices),c.vertices=k,sn(c,W),c.error="",Re()}function Fe(k){if(!c.saving)if(c.cursor=k,c.selected>=0){const W=c.vertices[c.selected];(W.x!==k.x||W.y!==k.y)&&Me(c.vertices.map((K,ve)=>ve===c.selected?k:K),c.selected)}else if(c.vertices.length<cn){const W=[...c.vertices];W.splice(c.insertAfter===void 0?W.length:c.insertAfter+1,0,k),Me(W,-1)}else c.error=`最多可绘制 ${cn} 个顶点。`,Re()}const re=k=>{const W=b.getBoundingClientRect();return{x:za((k.clientX-W.left)/W.width),y:za((k.clientY-W.top)/W.height)}};let E;b.addEventListener("pointerdown",k=>{if(k.button!==0||c.saving||E)return;k.preventDefault(),b.focus({preventScroll:!0});const W=re(k),K=b.getBoundingClientRect();let ve=-1,Ce=k.pointerType==="touch"?13:8;c.vertices.forEach((Te,Y)=>{const ne=Math.hypot((W.x-Te.x)*K.width,(W.y-Te.y)*K.height);ne<Ce&&(ve=Y,Ce=ne)}),ve>=0&&sn(c,ve),E={id:k.pointerId,vertex:ve,x:k.clientX,y:k.clientY},b.setPointerCapture(k.pointerId),Re()}),b.addEventListener("pointermove",k=>{if(E?.id!==k.pointerId||E.vertex<0)return;const W=re(k);Be(c.vertices.map((K,ve)=>ve===E.vertex?W:K))}),b.addEventListener("pointerup",k=>{if(E?.id!==k.pointerId)return;const W=Math.hypot(k.clientX-E.x,k.clientY-E.y)>2;E.vertex<0||W?Fe(re(k)):Re(),E=void 0}),b.addEventListener("pointercancel",()=>{E=void 0,Re()}),b.addEventListener("keydown",k=>{if(c.saving)return;const W=Ml[k.key];if(W){k.preventDefault();const K=k.shiftKey?.05:.01;c.cursor={x:za(c.cursor.x+W[0]*K),y:za(c.cursor.y+W[1]*K)},ue.style.cssText=Fn(c.cursor)}else(k.key==="Enter"||k.key===" ")&&(k.preventDefault(),Fe({...c.cursor}))}),B.addEventListener("change",()=>{sn(c,Number(B.value)),Re(),b.focus()}),te.addEventListener("input",()=>{c.name=te.value,Re()}),C.addEventListener("change",()=>{c.category=C.value}),Se.addEventListener("click",()=>{const k=c.selected,W=c.vertices[k],K=c.vertices[(k+1)%c.vertices.length];sn(c,-1),c.insertAfter=k,c.cursor={x:za((W.x+K.x)/2),y:za((W.y+K.y)/2)},Re(),b.focus()}),ee.addEventListener("click",()=>{Me(c.vertices.filter((k,W)=>W!==c.selected),-1),b.focus()}),be.addEventListener("click",()=>{c.vertices=c.history.pop(),sn(c,-1),c.error="",Re(),b.focus()}),ae.addEventListener("click",async()=>{if(!(ae.disabled||c.saving)){c.saving=!0;for(const k of u.querySelectorAll("input,select,button"))k.disabled=!0;ae.textContent="保存中…";try{const k=await m.save({id:c.id,name:c.name.trim(),category:c.category,floorId:$.id,expectedRevision:c.revision,drawing:{vertices:structuredClone(c.vertices),expectedPlanVersion:c.planVersion,expectedBoundaryRevision:c.boundaryRevision}});e.get($.id)===c&&e.delete($.id),t.set($.id,k.id),m.saved(k)}catch(k){c.saving=!1,c.conflict=[404,409,412].includes(Number(k?.status))||/^(404|409|412) /.test(String(k instanceof Error?k.message:k)),c.error=(k instanceof Error?k.message:String(k)).replace(/^\d{3} [A-Z_]+: /,""),u.isConnected?w(c.conflict?"[data-zone-reload]":"[data-zone-name]"):p.querySelector("[data-zone-workspace]")?.dataset.zoneWorkspace===$.id&&await m.reload()}}}),Re()}return{render:o,bind:l,open(p,r){e.has(p.id)||n(p,r)},removed(p,r){e.get(p)?.id===r&&e.delete(p),t.get(p)===r&&t.delete(p)}}}const Mn=e=>Math.round(Math.max(0,Math.min(1,e))*1e4)/1e4;function ds(e,t){const n=e.map(({x:r,y:m})=>`${r*1e3},${m*1e3}`).join(" "),o=e.length>=3?`<polygon class="dep-boundary-outline" points="${n}"/>`:`<polyline class="dep-boundary-outline" points="${n}"/>`,l=e.map(({x:r,y:m})=>`<circle class="dep-boundary-vertex" cx="${r*1e3}" cy="${m*1e3}" r="7" />`).join(""),p=t?`<circle class="dep-boundary-cursor" cx="${t.x*1e3}" cy="${t.y*1e3}" r="12" />`:"";return o+l+p}function Bn(e){return!e.saving&&(e.mode==="whole"||e.areaName.trim().length>0&&e.areaName.trim().length<=80&&Qn(e.vertices))}function Bo(e){const t=e.managementBoundary,n=t?.mode==="partial"?structuredClone(t.vertices):[];return{expectedPlanVersion:e.plan?.planVersion??0,expectedBoundaryRevision:t?.revision??0,mode:e.plan?"partial":"whole",areaName:t?.mode==="partial"?t.areaName:"",vertices:structuredClone(n),saving:!1,error:""}}function ps(e,t){return t.expectedPlanVersion===(e.plan?.planVersion??0)&&t.expectedBoundaryRevision===(e.managementBoundary?.revision??0)}function Cl(e,t){if(!ps(e,t))return`<div class="dep-boundary-editor">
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
  </div>`}function ql(){const e=new Map;function t(o,l){const p=o.managementBoundary,r=l?e.get(o.id):void 0,m=ja(o),$=p?.mode==="partial"?`${p.areaName} · 部分区域${m?" · 待复核":""}`:"整层";return`<section class="pacom-settings-card dep-boundary-panel" data-floor-management-boundary="${a(o.id)}" data-boundary-plan-version="${o.plan?.planVersion??0}" data-boundary-revision="${p?.revision??0}" aria-label="管理边界">
      <div class="dep-boundary-heading">
        <div>
          <h3>管理边界</h3>
          <p class="pacom-row-sub">${a($)}</p>
        </div>
        ${!r&&l&&o.plan?`<button type="button" class="pacom-btn" data-boundary-open>${m?"复核边界":"设置边界"}</button>`:""}
      </div>
      ${o.plan?"":'<p class="pacom-row-sub">上传楼层图后可设置部分区域。</p>'}
      ${m&&!r?'<p class="pacom-row-sub">图纸已更换，复核前暂停设备与灯点落图。</p>':""}
      ${r?Cl(o,r):""}
    </section>`}function n(o,l,p,r){const m=o.querySelector("[data-floor-management-boundary]");if(!m||m.dataset.floorManagementBoundary!==l.id||!p)return;function $(te){m?.isConnected&&(m.outerHTML=t(l,p),n(o,l,p,r),te&&o.querySelector(te)?.focus())}m.querySelector("[data-boundary-open]")?.addEventListener("click",()=>{e.set(l.id,Bo(l)),$("[data-boundary-mode]")}),m.querySelector("[data-boundary-reset]")?.addEventListener("click",()=>{e.set(l.id,Bo(l)),$("[data-boundary-mode]")}),m.querySelector("[data-boundary-cancel]")?.addEventListener("click",()=>{e.delete(l.id),$("[data-boundary-open]")});const g=e.get(l.id);if(!g||!ps(l,g))return;const u=g,h=m.querySelector("[data-boundary-canvas]"),w=m.querySelector("[data-boundary-save]"),S=m.querySelector("[data-boundary-undo]"),y=m.querySelector("[data-boundary-count]"),I=m.querySelector("[data-boundary-error]");let b=u.vertices.at(-1)??{x:.5,y:.5},c=!1;function B(){h&&(h.innerHTML=ds(u.vertices,c?b:void 0)),w&&(w.disabled=!Bn(u)),S&&(S.disabled=!u.vertices.length||u.saving),y&&(y.textContent=`${u.vertices.length} 个顶点`),I&&(I.textContent=u.error,I.hidden=!u.error)}function ae(te){u.saving||(u.vertices.length>=cn?u.error=`边界最多可添加 ${cn} 个顶点。`:(u.vertices.push(te),u.error=u.vertices.length>=3&&!Qn(u.vertices)?"边线交叉、重合或无法围成有效区域。请撤销上一步或继续调整。":""),B())}m.querySelector("[data-boundary-mode]")?.addEventListener("change",te=>{u.mode=te.currentTarget.value==="whole"?"whole":"partial",u.error="",$("[data-boundary-mode]")}),m.querySelector("[data-boundary-name]")?.addEventListener("input",te=>{u.areaName=te.currentTarget.value,w&&(w.disabled=!Bn(u))}),m.querySelector("[data-boundary-redraw]")?.addEventListener("click",()=>{u.vertices=[],u.error="",B(),h?.focus()}),S?.addEventListener("click",()=>{u.vertices.pop(),u.error=u.vertices.length>=3&&!Qn(u.vertices)?"请继续调整边界顶点。":"",B(),S.disabled&&h?.focus()}),h?.addEventListener("click",te=>{const C=h.getBoundingClientRect();!C.width||!C.height||(b={x:Mn((te.clientX-C.left)/C.width),y:Mn((te.clientY-C.top)/C.height)},ae(b))}),h?.addEventListener("focus",()=>{c=!0,B()}),h?.addEventListener("blur",()=>{c=!1,B()}),h?.addEventListener("keydown",te=>{if(u.saving)return;if(te.key==="Enter"||te.key===" "){te.preventDefault(),ae({...b});return}const ee={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[te.key];if(!ee)return;te.preventDefault();const Se=te.shiftKey?.05:.01;b={x:Mn(b.x+ee[0]*Se),y:Mn(b.y+ee[1]*Se)},B()}),w?.addEventListener("click",async()=>{if(!Bn(u))return;u.saving=!0,$();let te;try{te=await r({floorId:l.id,expectedPlanVersion:u.expectedPlanVersion,expectedBoundaryRevision:u.expectedBoundaryRevision,boundary:u.mode==="whole"?{mode:"whole"}:{mode:"partial",areaName:u.areaName.trim(),vertices:structuredClone(u.vertices)}}),e.get(l.id)===u&&e.delete(l.id)}catch(N){u.error=(N instanceof Error?N.message:String(N)).replace(/^\d{3} [A-Z_]+: /,""),u.saving=!1}const C=o.querySelector("[data-floor-management-boundary]");if(!C||C.dataset.floorManagementBoundary!==l.id)return;const ee=Number(C.dataset.boundaryPlanVersion),Se=Number(C.dataset.boundaryRevision);if(ee!==u.expectedPlanVersion||Se!==u.expectedBoundaryRevision&&Se!==te?.managementBoundary?.revision)return;const be=te??l;C.outerHTML=t(be,p),n(o,be,p,r),o.querySelector(te?"[data-boundary-open]":"[data-boundary-save]")?.focus()})}return{render:t,bind:n}}function zo(e,t){const n=t?`${t}：`:"",{status:o,detail:l}=ia(e);return o==="forbidden"?{state:"forbidden",message:`${n}无权查看设备列表（403）`}:{state:"error",message:`${n}设备列表加载失败：${l}`}}function la(e,t,n){return e?t?"":`disabled title="${a(n)}"`:'disabled title="当前角色为只读权限"'}function Ro(e){const t=new FormData(e),n=t.get("bFloorMode");return{name:String(t.get("bName")??"").trim(),area:String(t.get("bArea")??"").trim(),stdFloorArea:String(t.get("bStdFloorArea")??"").trim(),above:String(t.get("bAbove")??"").trim(),below:String(t.get("bBelow")??"").trim(),hasRoof:t.has("bRoof"),floorMode:n==="whole"||n==="selected"?n:"",selectedFloors:String(t.get("bSelectedFloors")??"").trim()}}const Dl="pacom.web.deployState.v2";function Bl(e){try{if(typeof sessionStorage<"u"){const t=sessionStorage.getItem(e);if(t)return JSON.parse(t)}}catch{}return{}}async function zl(e,t,n,o){let l=n;const p=il(t),r=wl(),m=ql(),$=Al(),g=[Dl,t.mode,t.getActiveOrganizationId?.()??"",l.userId].map(encodeURIComponent).join(":"),u=Bl(g),h=new URLSearchParams(window.location.hash.split("?")[1]??""),w=h.get("sec"),S=h.get("floor");let y=w?w==="floorplan"||w==="devices"?"device_marking":w==="inventory"?"device_list":w==="groups"?"device_groups":w==="network"||w==="network_topo"?"device_network":w==="connections"?"connections":w==="overview"||w==="acceptance"?"acceptance":"project_config":u.activeNav??"project_config",I=w==="floors"?"floor":!w&&u.projectDrill?u.projectDrill:"overview",b=Ea(),c=!1,B=!0,ae=y,te="",C=ta(await t.getSpatialTree(),l.scope),ee=[];const Se=new Map;let be={};const N=new Map;let ge=[],ue={};const we=()=>({version:0,dirty:!0,lastSyncedAt:null});let xe=we(),Be={};const Re=new Map;let Me=[],Fe=[],re=[],E=new Set,k=[],W={},K={},ve={},Ce={},Te=new Set;const Y=new Map;let ne=0,V=!1;const R=b.level==="all-projects"?u.activeProjectId:b.projectId;let U=pa(C,u.reviewScope,R);b=pa(C,u.workScope,R),(y==="connections"||y==="acceptance")&&(b=U);const me=b.level!=="all-projects"?b.projectId:"",qe=b.level==="building"||b.level==="floor"?b.buildingId:"",lt=b.level==="floor"?b.floorId:"",ye=S?C.floors.find(M=>M.id===S):null,Je=ye?C.buildings.find(M=>M.id===ye.buildingId):null,je=!!(S&&(!Je||!C.projects.some(M=>M.id===Je.projectId)));je&&(y="project_config",I="overview");let le=(je?void 0:Je?.projectId)??(me&&C.projects.some(M=>M.id===me)?me:u.activeProjectId&&C.projects.some(M=>M.id===u.activeProjectId)?u.activeProjectId:C.projects[0]?.id??""),fe=(je?void 0:Je?.id)??(qe&&C.buildings.some(M=>M.id===qe&&M.projectId===le)?qe:u.activeBuildingId&&C.buildings.some(M=>M.id===u.activeBuildingId&&M.projectId===le)?u.activeBuildingId:C.buildings.find(M=>M.projectId===le)?.id??""),x=(je?void 0:ye?.id)??(lt&&C.floors.some(M=>M.id===lt&&M.buildingId===fe)?lt:u.activeFloorId&&C.floors.some(M=>M.id===u.activeFloorId&&M.buildingId===fe)&&I==="floor"&&y==="project_config"?u.activeFloorId:"");ye&&Je&&!je&&(b={level:"floor",projectId:Je.projectId,buildingId:Je.id,floorId:ye.id},(y==="connections"||y==="acceptance")&&(U=b));let A="all",X="",pe=u.projectLocation;const Q=new Map;let Ee,Ke=!1,_e=!1,O=!1,P=!1,f=h.get("tab")==="docs"?"docs":"zones",D=null,Z="device",ce="",Qe="",Ve="all",ot=!1,Ye=!1,ke="binding",Ue=null,ze=null;const bt=new Map;let Ft=!1,xt=!1,Rt=1,Ut=0,Bt=0,_t="list",Qt="",va=null,St="",Vt="all",Ga="all",mn="mesh",Ka=[],fn="list",Ht="",aa="all",rt=null,zt=null,Ya=null,Pt=!1,_="checks",J="all",T=null,j="",L=null,H=h.get("new")==="project"&&l.scope.canEditDeployment&&p.spatial;H&&(y="project_config",I="overview");let oe=null,he=null,Ae=!1,$e=!1,Pe=null,Ze,Xe=!1,yt=!1,Oe=null,ut=null,jt=!1,Mt=null,na=!1,Xa=!1,Wt=[],ba=!1,Ja=[];const Qa=u.markingOrigin;if(y==="device_marking"&&(!w||S===u.activeFloorId)&&Qa?.userId===l.userId&&Qa.orgId===t.getActiveOrganizationId?.()&&Qa.level==="floor"&&Qa.projectId===le){const M=Ln(C,Qa,le),q=C.floors.find(Le=>Le.id===M.floorId&&l.scope.allowedFloorIds.includes(Le.id));q&&(L={nav:"project_config",label:`${q.name} 配置`,projectOrigin:M})}let en=null,oa=new Set,Fa=null,gn=!1,Et=null,tn=null,Ma=null,vn=!1,bn="",At=null,Aa=!1,an="",hn=null,Tt=null,sa=null,nt="",Ct="",ca=null;function Lt(M){Ct="",ca=null,y==="device_marking"?(Qe=M,nt=""):(nt=M,Qe="")}function dt(M,q=null){nt="",Qe="",Ct=qt(M),ca=q}function vs(){if(y==="project_config"&&(pe=Ln(C,{level:I,projectId:le,buildingId:fe,floorId:x},le)),!je&&S&&window.location.hash.startsWith("#deployment?")){const M=y==="device_marking"?"floorplan":y==="project_config"&&I==="floor"?"floors":"",q=M&&x?`#deployment?sec=${M}&floor=${encodeURIComponent(x)}${M==="floors"&&f==="docs"?"&tab=docs":""}`:"#deployment";q!==window.location.hash&&history.replaceState(history.state,"",q)}try{typeof sessionStorage<"u"&&sessionStorage.setItem(g,JSON.stringify({activeNav:y,projectDrill:I,activeProjectId:le,activeBuildingId:fe,activeFloorId:x,projectLocation:pe,workScope:b,reviewScope:U,markingOrigin:y==="device_marking"&&L?.projectOrigin?{...L.projectOrigin,userId:l.userId,orgId:t.getActiveOrganizationId?.()}:void 0}))}catch{}}function Ot(M){if(!M){ze=null;return}const q=bt.get(M.id);if(q){ze={...q.draft};return}const Le=ee.filter(Ie=>Ie.category==="gateway");ze={deviceId:M.id,gatewayId:M.hardwareBinding?.gatewayId??(M.category==="gateway"?M.id:Le[0]?.id??""),protocol:M.hardwareBinding?.protocol??to[0],networkAddress:M.hardwareBinding?.networkAddress??"",portOrChannel:M.hardwareBinding?.portOrChannel??"",modbusUnitId:String(M.hardwareBinding?.modbusUnitId??""),physicalInstalled:M.physicalInstalled}}function Yt(M){return[...C.floors.filter(q=>q.buildingId===M)].sort((q,Le)=>En(Le.name)-En(q.name))}function Nn(M){if(!M)return"未分配功能区";const q=C.zones.find(Ie=>Ie.id===M);if(!q)return M;const Le=C.floors.find(Ie=>Ie.id===q.floorId);return Le?q.name.replace(new RegExp(`^${Le.name}\\s*`,"i"),""):q.name}function uo(){(e.querySelector("[data-open-batch-modal]")??e.querySelector("[data-toggle-l2-more], [data-project-building-more], [data-bld-more]"))?.focus()}function He(){if(!ba){if(At){const M=At.batch.id;queueMicrotask(()=>e.querySelector(`[data-open-snapshot="${CSS.escape(M)}"]`)?.focus({preventScroll:!0}))}na&&(Wt=[],Ja=[],queueMicrotask(uo)),j="",H=!1,oe=null,he=null,Ae=!1,$e=!1,Pe=null,Ze=void 0,Oe=null,ut=null,jt=!1,Mt=null,na=!1,en=null,Fa=null,gn=!1,Et=null,tn=null,Ma=null,vn=!1,At=null,Aa=!1,an="",hn=null,Tt=null}}function bs(){return!!(H||Ae||$e||ut||jt||na||en||Fa||gn||Et||tn||vn||At||hn||Tt)}function nn(){if(y==="connections"||y==="acceptance"){b=U=pa(C,U,le);return}if(y==="project_config"){const M=Ln(C,{level:I,projectId:le,buildingId:fe,floorId:x},le);M.level==="floor"?b={level:"floor",projectId:M.projectId,buildingId:M.buildingId,floorId:M.floorId}:M.level==="building"?b={level:"building",projectId:M.projectId,buildingId:M.buildingId}:b=pa(C,void 0,M.projectId)}else b=pa(C,b,le)}function Xt(M){const q=C.floors.find(et=>et.id===M);if(!q)return;x&&x!==q.id&&(Ue?Y.set(x,{selectedId:Ue,drawerOpen:Ye,drawerTab:ke}):Y.delete(x)),x=q.id,fe=q.buildingId;const Le=C.buildings.find(et=>et.id===q.buildingId);Le&&(le=Le.projectId,b={level:"floor",projectId:Le.projectId,buildingId:Le.id,floorId:q.id});const Ie=Y.get(q.id);Ie?(Ue=Ie.selectedId,Ye=Ie.drawerOpen,ke=Ie.drawerTab):(Ue=null,Ye=!1),xt=!1,D=null,Rt=1,Ut=0,Bt=0}function Ca(){if(y!=="project_config")return;const M=I==="building"?fe:I==="overview"?le:"",q=e.querySelector("#deployment-content");M&&q&&Q.set(M,q.scrollTop)}function mo(M){const q=Ln(C,M,le);le=q.projectId,fe=q.buildingId??"",x=q.floorId??"",I=q.level,Ee=q.level==="floor"?{selector:"[data-jump-floor-marking]"}:q.level==="building"?{selector:"[data-switch-drill-building], [data-project-location-current]",scrollTop:Q.get(fe)}:{selector:"[data-project-config-heading]",scrollTop:Q.get(le)}}async function mt(){const M=++ne,q=x;if(!q){ee=[],ge=[],ue={},xe=we(),Me=[],Fe=[];return}let Le=null;const Ie=[],et=(ft,s)=>{const{status:i,detail:d}=ia(s);Ie.push(i==="forbidden"?`无权查看${ft}（403）`:`${ft}加载失败：${d}`)},[gt,ht,vt,Ne,tt,Ge,De,ct]=await Promise.all([t.getFloorDevices(q).catch(ft=>(Le=ft,null)),t.listLightMarkers?t.listLightMarkers(q).catch(ft=>(et("照明灯点",ft),[])):Promise.resolve([]),t.listMeshRoles?t.listMeshRoles(q).catch(ft=>(et("Mesh 角色",ft),{})):Promise.resolve({}),t.getEdgeSyncState?t.getEdgeSyncState(q).catch(we):Promise.resolve(we()),t.listDeviceGroups?t.listDeviceGroups(q).catch(ft=>(et("设备分组",ft),[])):Promise.resolve([]),t.listFloorDocs?t.listFloorDocs(q).catch(ft=>(et("工程资料",ft),[])):Promise.resolve([]),t.getFloorFttRecord?t.getFloorFttRecord(q).catch(()=>null):Promise.resolve(null),t.getFloorCurrentSignature?t.getFloorCurrentSignature(q).catch(()=>""):Promise.resolve("")]);if(M!==ne||q!==x)return;if(Le!==null){const ft=zo(Le,fa(C,q,!0));ee=[],Se.delete(q),be[q]=ft,dt(ft.message??"设备列表加载失败")}else ee=gt??[],Se.set(q,ee),be[q]={state:"loaded"},Ie.length>0&&dt(Ie.join("；"));if(ge=ht,ue=vt,xe=Ne,Be[q]=Ne,Me=tt,Fe=Ge,ct?K[q]=ct:delete K[q],De?Ce[q]=De:delete Ce[q],t.getDeviceParams&&ee.length>0&&await Promise.all(ee.map(async ft=>{const s=await t.getDeviceParams(ft.id).catch(()=>null);s&&M===ne&&Re.set(ft.id,s)})),M!==ne||q!==x)return;Ue&&!ee.some(ft=>ft.id===Ue)&&(Ue=null,Ye=!1,Ft=!1,ze=null);const Nt=ee.find(ft=>ft.id===Ue);(!ze||ze.deviceId!==Nt?.id)&&Ot(Nt)}let yn=0,Un=0;async function ha(){const M=++Un,q=b.level==="all-projects"?C.projects.map(Ie=>Ie.id):[b.projectId].filter(Boolean),Le=await Promise.allSettled(q.map(Ie=>t.listConnections(Ie)));M===Un&&(re=[],E=new Set,Le.forEach((Ie,et)=>{const gt=q[et];Ie.status==="fulfilled"?re.push(...Ie.value.filter(ht=>ht.projectId===gt)):E.add(gt)}))}async function Jt(){const M=++yn,q=b,Le=Pn(C,q),Ie=Le.flatMap(De=>Yt(De.id)).filter(De=>q.level!=="floor"||De.id===q.floorId),et=y==="acceptance"||q.level==="floor",gt=y==="device_groups"&&q.level!=="floor",ht=await Promise.all(Le.map(async De=>{const[ct,Nt,ft]=await Promise.all([t.listPlanChangeAlerts?.(De.id),et?t.listDeferredFloorIds?.(De.id):void 0,et?t.listDeliverySnapshotMeta?.(De.id):void 0]);return{alerts:ct,deferred:Nt??[],evidence:ft}})),vt=async De=>{let ct=null;const[Nt,ft,s,i,d,v]=await Promise.all([t.getFloorDevices(De.id).catch(z=>(ct=z,null)),et?t.getEdgeSyncState?.(De.id):void 0,et?t.getFloorFttRecord?.(De.id):void 0,et?t.listDeliveryBatches(De.id):void 0,et?t.getFloorCurrentSignature?.(De.id):void 0,gt?t.listDeviceGroups?.(De.id):void 0]);return{id:De.id,devices:Nt,deviceError:ct,sync:ft,ftt:s,deliveries:i??[],signature:d,floorGroups:v}},Ne=[];for(let De=0;De<Ie.length;De+=4){if(M!==yn)return;Ne.push(...await Promise.all(Ie.slice(De,De+4).map(vt)))}if(M!==yn)return;N.clear(),Se.clear(),be={},Be={},Ce={},ve={},Te=new Set,W={},K={};const tt=new Map;for(const De of ht){Object.assign(ve,De.alerts),Object.assign(W,De.evidence);for(const ct of De.deferred)Te.add(ct)}const Ge=[];for(const De of Ne){if(De.deviceError!==null||De.devices===null){const ct=zo(De.deviceError,fa(C,De.id,!0));be[De.id]=ct,Ge.push(ct.message??"设备列表加载失败")}else Se.set(De.id,De.devices),be[De.id]={state:"loaded"};De.floorGroups&&N.set(De.id,De.floorGroups.length),De.sync&&(Be[De.id]=De.sync),De.ftt&&(Ce[De.id]=De.ftt),De.signature&&(K[De.id]=De.signature);for(const ct of De.deliveries)ct.floorId===De.id&&tt.set(ct.id,ct)}Ge.length>0&&dt(Ge.join("；")),k=[...tt.values()].sort((De,ct)=>ct.frozenAt.localeCompare(De.frozenAt))}async function $t(){Ct="",ca=null;const M=await t.getSession().catch(()=>null);if(M&&(l=M),C=ta(await t.getSpatialTree(),l.scope),C.projects.length===0)le="",fe="",x="",I="overview";else{C.projects.some(Ie=>Ie.id===le)||(le=C.projects[0].id,I="overview");const q=C.buildings.filter(Ie=>Ie.projectId===le);q.some(Ie=>Ie.id===fe)||(fe=q[0]?.id??"",I!=="overview"&&(I="overview"),x=""),(fe?Yt(fe):[]).some(Ie=>Ie.id===x)||(x="",I==="floor"&&(I=fe?"building":"overview"))}nn(),await Promise.all([ha(),Jt()]),await mt(),F()}const Vn=M=>{if(!document.body.contains(e)){document.removeEventListener("keydown",Vn),document.removeEventListener("click",$n),Sn?.(),r.destroy();return}if(M.key==="Escape"){const q=e.querySelector(".dep-action-popover:popover-open");if(q){M.preventDefault(),q.hidePopover(),e.querySelector(`[popovertarget="${CSS.escape(q.id)}"]`)?.focus();return}if(e.querySelector("dialog:modal")&&M.preventDefault(),Xe&&$e)return;sa?(sa=null,F()):bs()?(He(),F()):Pt||zt||Ke?(Pt=!1,zt=null,Ke=!1,F()):c?(c=!1,F(),e.querySelector(".pacom-path-trigger")?.focus()):xt?(xt=!1,F()):Ye&&wo();return}hl(M,e)},$n=M=>{if(!document.body.contains(e)){document.removeEventListener("click",$n);return}const q=M.target;Pt&&!q?.closest(".dep-more-wrap")&&(Pt=!1,F()),zt&&!q?.closest(".dep-conn-ops")&&(zt=null,F()),Ke&&!q?.closest(".dep-l2-more-wrap")&&(Ke=!1,F()),c&&!q?.closest('[data-role="global-space-wrap"]')&&(c=!1,F())};document.addEventListener("keydown",Vn),document.addEventListener("click",$n);function wn(){const M=e.querySelector('[data-role="dep-viewport"]');M&&(M.style.transform=`translate(${Ut}px, ${Bt}px) scale(${Rt})`);const q=e.querySelector('[data-role="dep-zoom-label"]');q&&(q.textContent=`${Math.round(Rt*100)}%`)}let ya,Hn=!1;function xn(M){return M.kind==="connection_probe"?y==="connections"&&Ra(re,b,l.scope).some(q=>q.id===M.objectId&&q.projectId===M.projectId):M.kind==="floor_test"&&y==="acceptance"?Ta(ea()).some(q=>q.id===M.floorId):le===M.projectId&&x===M.floorId}async function qa(M,q,Le,Ie,et=!1){if(Hn||!l.scope.canEditDeployment||!t.runDeploymentDiagnostic)return;const gt=M==="connection_probe"?Ra(re,b,l.scope).find(Ne=>Ne.id===q):void 0;if(M==="connection_probe"&&!gt)return;const ht=gt?.projectId??C.buildings.find(Ne=>Ne.id===C.floors.find(tt=>tt.id===Ie)?.buildingId)?.projectId;if(!ht||!l.scope.allowedProjectIds.includes(ht)||Ie&&!l.scope.allowedFloorIds.includes(Ie))return;const vt=et?ya?.request:{requestId:crypto.randomUUID(),kind:M,objectId:q,projectId:ht,floorId:Ie,deviceIds:Le};if(!(!vt||!xn(vt))){Hn=!0,et||(ya=void 0),Ct="",nt="",F();try{const Ne=M==="floor_test"&&Ie?K[Ie]:void 0,tt=et&&t.getDeploymentDiagnostic?await t.getDeploymentDiagnostic(vt.requestId,vt):await t.runDeploymentDiagnostic(vt),Ge=Qs(vt,tt,t.mode);if(xn(vt)){ya={request:vt,receipt:tt};const ct=`${t.mode==="demo"?"演示回执":"设备回执"}：${Ge.confirmed} 已确认、${Ge.waiting} 待回读、${Ge.failed} 失败。`;Ge.failed?dt(ct):Lt(ct)}if(M==="floor_test"&&Ie&&Ge.total&&Ge.confirmed===Ge.total&&t.recordFloorFttPass){if(!Ne||!t.getFloorCurrentSignature||await t.getFloorCurrentSignature(Ie)!==Ne)throw new Error("楼层配置已变化，请重新发起全层自检");const De=await t.recordFloorFttPass(Ie,Ge.total,{requestId:vt.requestId,configSignature:Ne});(Ta(ea()).some(ct=>ct.id===Ie)||x===Ie)&&(Ce[Ie]=De)}}catch(Ne){xn(vt)&&dt(`未取得有效设备回执。${qt(Ne)}`)}finally{Hn=!1,F()}}}function fo(M){qa("device_test",M.id,[M.id],M.floorId)}async function go(M){const q=Se.get(M)??[],Le=Ua(ea(),M);if(Le.deferred||Le.blockers.some(Ie=>!Ie.includes("FTT"))||!q.length||Be[M]?.dirty||q.some(Ie=>!Ie.planPoint||!Ie.physicalInstalled||!Ie.hardwareBinding||Ie.connectivity!=="online")){dt("请先完成本层标记、绑定、现场复核、入网与配置同步。"),F();return}await qa("floor_test",M,q.map(Ie=>Ie.id),M)}function hs(){const M=ee.filter(ga),q=[],Le=M.filter(Ge=>Ge.connectivity==="offline"),Ie=M.filter(Ge=>Ge.connectivity==="unknown"||!Ge.hardwareBinding&&Ge.connectivity!=="offline"),et=M.filter(Ge=>Ge.connectivity==="online"),gt=M.filter(Ge=>!Ge.planPoint),ht=M.filter(Ge=>ue[Ge.id]?.proxy).length,vt=M.filter(Ge=>ue[Ge.id]?.relay).length,Ne=M.length?vt/M.length:0;M.length===0?q.push({level:"warn",title:"本层暂无蓝牙 Mesh 无线节点",detail:"可在「设备标记」中新增网关、传感器或照明面板。"}):(Le.length>0&&Le.forEach(Ge=>q.push({level:"fail",title:`无线节点不可达：${Ge.name}`,detail:"建议核查供电及网关距离，必要时在遮挡拐角处增设中继器。",deviceId:Ge.id})),Ie.length>0&&q.push({level:"warn",title:`尚有 ${Ie.length} 台无线节点待绑定入网`,detail:`${Ie.map(Ge=>Ge.name).join("、")} 尚未完成硬件绑定，无法参与组网同步与心跳探测。`,deviceId:Ie[0]?.id}),Le.length===0&&Ie.length===0&&et.length>0&&q.push({level:"ok",title:"蓝牙 Mesh 节点全部在线可达",detail:`${et.length} 台已绑定无线节点均正常响应心跳。`})),M.length>0&&ht<1?q.push({level:"warn",title:"缺少代理节点（Proxy）",detail:"建议每层至少开启 1–3 个传感器的 Proxy 功能，便于移动端就近入网。"}):ht>0&&q.push({level:"ok",title:`代理节点配置合理（${ht} 个）`,detail:"满足现场移动端多区域快速接入要求。"}),Ne>.25&&M.length>=4&&q.push({level:"warn",title:`中继比例偏高（${Math.round(Ne*100)}%）`,detail:"建议将 Relay 中继控制在总节点 10% 左右，避免广播风暴。"}),gt.length>0&&q.push({level:"warn",title:`尚有 ${gt.length} 台无线节点未完成设备标记`,detail:"请前往「设备标记」补齐平面坐标以便现场施工定位。"}),Ka=q;const tt=q.filter(Ge=>Ge.level!=="ok").length;Lt(`已完成无线蓝牙 Mesh 网络体检（检测 ${M.length} 台节点，在线 ${et.length} 台，待处理 ${tt} 项）。`),F()}function ys(){const M=tt=>`"${String(tt).replaceAll('"','""')}"`,q=ea(),Le=tt=>fa(C,tt,!0);if(y==="acceptance"){const tt=Ta(q).filter(s=>!q.deferredFloorIds.has(s.id)),Ge=tt.filter(s=>be[s.id]&&be[s.id].state!=="loaded");if(Ge.length>0){const s=Ge.map(i=>be[i.id]?.message??`${Le(i.id)}：设备读取失败`).join("；");dt(`存在未成功读取设备的楼层，完整交付清单需等全部楼层数据齐全后再导出（${s}）。`),F();return}const De=[`[楼层部署汇总 - ${Mo(q)}]`,["楼层","本期范围","底图状态","设备标记","绑定与物理复核","在线入网","边缘同步","自检FTT","当前交付状态","当前有效版本","阻止项"].join(","),...tt.map(s=>{const i=Ua(q,s.id),d=ns(q,s.id,i);return[Le(s.id),i.deferred?"本期不纳入（暂缓）":"纳入本期",i.planAlert?"换图待核对":i.hasPlan?`已就绪(v${s.plan?.planVersion??1})`:"待传底图",`${i.placedCount}/${i.deviceCount}`,`${i.boundVerifiedCount}/${i.deviceCount}`,`${i.onlineCount}/${i.deviceCount}`,i.deferred?"本期不纳入":i.deviceCount===0?"未部署":i.syncDirty?"待同步":"已同步",i.deferred?"不适用":i.deviceCount===0?"未部署":i.fttRecord?"已通过":"未自检",d.label,d.currentVersionTag||"—",i.blockers.join(" / ")||"无"].map(M).join(",")}),"","[本期设备部署明细]",["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),...tt.flatMap(s=>(Se.get(s.id)??[]).map(i=>[Le(s.id),i.name,i.category,Nn(i.logicalZoneId),i.planPoint?`${Math.round(i.planPoint.x*100)}%/${Math.round(i.planPoint.y*100)}%`:"未标记",i.hardwareBinding?`${i.hardwareBinding.protocol} ${i.hardwareBinding.networkAddress}`:"未绑定",i.physicalInstalled?"已复核":"待复核",i.connectivity==="online"?"在线":i.connectivity==="unknown"?"待入网":"离线"].map(M).join(","))),"","[交付冻结与阶段留档记录]",["版本标签","所属楼层","核验进度","原始动作状态","当前有效性","所属楼层当前有效版本","记录人","签收/退回人","时间","备注"].join(","),...k.filter(s=>tt.some(i=>i.id===s.floorId)).map(s=>{const i=Na(q,s),d=W[s.id],v=d?.signedOffBy?`签收:${d.signedOffBy}`:d?.rejectedBy?`退回:${d.rejectedBy}`:"—";return[s.versionTag,Le(s.floorId),`${s.verifiedCount}/${s.deviceCount}`,i.actionLabel,i.validityLabel,i.latestEffectiveVersion,s.frozenBy,v,s.frozenAt,s.note??""].map(M).join(",")})],ct=new Blob([`\uFEFF${De.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),Nt=URL.createObjectURL(ct),ft=document.createElement("a");ft.href=Nt,ft.download=`pacom-deployment-checklist-${Mo(q).replaceAll(" / ","-")}.csv`,ft.click(),URL.revokeObjectURL(Nt);return}const Ie=y==="device_list"?Go(q):ee,et=(y==="device_list"&&b.level!=="floor"?Object.entries(be):x&&be[x]?[[x,be[x]]]:[]).filter(([,tt])=>tt.state!=="loaded");if(et.length>0&&Ie.length===0){dt(`当前范围设备列表读取失败或无权查看，无法导出：${et.map(([,tt])=>tt.message).filter(Boolean).join("；")}`),F();return}const gt=[["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),...Ie.map(tt=>[fa(C,tt.floorId,!0),tt.name,tt.category,Nn(tt.logicalZoneId),tt.planPoint?`${Math.round(tt.planPoint.x*100)}%/${Math.round(tt.planPoint.y*100)}%`:"未标记",tt.hardwareBinding?`${tt.hardwareBinding.protocol} ${tt.hardwareBinding.networkAddress}`:"未绑定",tt.physicalInstalled?"已复核":"待复核",tt.connectivity==="online"?"在线":tt.connectivity==="unknown"?"待入网":"离线"].map(M).join(",")),...et.length>0?["","[缺失楼层说明（以下楼层未能成功读取设备，当前导出文件不含其明细）]",["楼层","状态","原因"].join(","),...et.map(([tt,Ge])=>[Le(tt),Ge.state==="forbidden"?"无权查看（403）":"读取失败",Ge.message??""].map(M).join(","))]:[]],ht=new Blob([`\uFEFF${gt.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),vt=URL.createObjectURL(ht),Ne=document.createElement("a");Ne.href=vt,Ne.download="pacom-device-list.csv",Ne.click(),URL.revokeObjectURL(vt),et.length>0&&(dt(`已导出已成功读取的设备，但以下楼层缺失并已在文件末尾标注：${et.map(([tt])=>Le(tt)).join("、")}`),F())}async function $s(M){const q=C.buildings.find(Ie=>Ie.id===M);if(!q||!t.upsertFloor)return 0;const Le=Tn(q,Yt(q.id));for(const Ie of Le)await t.upsertFloor({buildingId:q.id,kind:Ie.kind,level:Ie.level,name:Ie.name});return Le.length}function ws(M,q){const Le=Ne=>`"${String(Ne).replaceAll('"','""')}"`,Ie=Na(ea(),M,q),et=[`[PACOM Station 单批交付快照 - ${M.versionTag}]`,["版本标签","原始动作状态","当前有效性","所属楼层当前有效版本","所属楼层","底图版本","边缘基线","核验进度","冻结人","冻结时间","签收人","签收时间","退回人","退回原因","备注"].join(","),[M.versionTag,Ie.actionLabel,Ie.validityLabel,Ie.latestEffectiveVersion,q.floorName,q.planVersion>0?`v${q.planVersion}`:"无底图",`v${q.edgeSyncVersion}`,`${M.verifiedCount}/${M.deviceCount}`,M.frozenBy,M.frozenAt,q.signedOffBy??"—",q.signedOffAt??"—",q.rejectedBy??"—",q.rejectReason??"—",q.signOffNote??M.note??""].map(Le).join(","),"","[逐设备核验快照]",...q.snapshotSource==="legacy_missing"?[Le("说明：历史种子基线不含冻结时刻的原始逐设备明细，不以当前实时设备冒充。")]:[["设备名称","类别","功能区","图上坐标","上游网关","硬件绑定协议与地址","端口/回路","自治参数摘要","物理复核","连通状态"].join(","),...q.devices.map(Ne=>[Ne.name,Ne.category,Ne.zoneLabel,Ne.placed&&Ne.planX!==void 0&&Ne.planY!==void 0?`${Math.round(Ne.planX*100)}%/${Math.round(Ne.planY*100)}%`:Ne.placed?"已标记":"未标记",Ne.gatewayName??"—",Ne.bound?`${(Ne.protocol??"").toUpperCase()} ${Ne.address??""}`:"未绑定",Ne.portOrChannel??"—",Ne.paramsSummary??"默认参数",Ne.physicalInstalled?"已复核":"待复核",Ne.connectivity==="online"?"在线":Ne.connectivity==="unknown"?"待入网":"离线"].map(Le).join(","))]],gt=new Blob([`\uFEFF${et.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),ht=URL.createObjectURL(gt),vt=document.createElement("a");vt.href=ht,vt.download=`pacom-snapshot-${M.versionTag}.csv`,vt.click(),URL.revokeObjectURL(ht)}function vo(){return b.level==="all-projects"?E.size:Number(E.has(b.projectId))}function xs(){const M=Ra(re,b,l.scope).filter(Rn).length,q=vo(),Ie=(M?`当前范围有 ${M} 条通信降级或断开的通道，打开可查看异常通道。`:"")+(q?`${q} 个项目的通道未能读取。`:""),et=(gt,ht,vt,Ne)=>`
      <button type="button" class="pacom-unified-item" aria-current="${y===gt}" data-dep-nav="${gt}" ${Ne&&vt?`data-dep-hint="${a(Ne)}"`:""}>
        ${ht?ie(ht,16):""}
        <span>${on[gt].title}</span>
        ${vt?`<span class="dep-nav-meta" aria-hidden="true"><span class="dep-nav-pip dep-nav-pip--${vt}"></span></span>`:""}
      </button>`;return`
      <nav class="pacom-unified-rail" aria-label="系统部署菜单">
        ${et("project_config","layers")}
        <div class="dep-device-menu">
          <div class="dep-device-parent">
            <button type="button" class="pacom-unified-item" data-device-entry aria-current="${y.startsWith("device_")&&!B}"><span>设备部署</span></button>
            <button type="button" class="dep-menu-disclosure" data-device-disclosure aria-expanded="${B}" aria-controls="dep-device-children" aria-label="${B?"收起":"展开"}设备部署子菜单">${ie("network",16)}${ie("chevron-down",16)}</button>
          </div>
          <div class="dep-device-children" id="dep-device-children" ${B?"":"hidden"}>
            ${et("device_marking")}
            ${et("device_list")}
            ${et("device_groups")}
            ${et("device_network",void 0,x&&b.level==="floor"&&xe.dirty?"warn":void 0,"当前层有未同步的配置变更")}
          </div>
        </div>
        ${et("connections","plug",M?"crit":q?"warn":void 0,Ie)}
        ${et("acceptance","clipboard-check")}
      </nav>
    `}function bo(M){if(C.projects.length===0)return"";if(y==="project_config"){if(I!=="overview")return"";const q=la(M,p.spatial,"待后端空间建档接口对接"),Le=C.buildings.some(Ie=>Ie.projectId===le);return`
        <button type="button" class="pacom-btn" data-open-new-proj="1" ${q}>+ 新建项目</button>
        ${Le?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-new-bld="1" ${la(M,p.createBuilding,"暂不支持创建楼宇与楼层")}>+ 添加楼宇</button>`:""}
      `}if(y.startsWith("device_")&&b.level!=="floor"){const q=y==="device_list"?'<button type="button" class="pacom-btn" data-export-inv>导出当前结果</button>':"";if(y==="device_network")return"";const Le=y==="device_groups",Ie=Ta(ea()).length?la(M,Le?p.deviceGroups:p.createDevice,"服务暂不支持此操作"):'disabled title="请先添加楼层"';return q+'<button type="button" class="pacom-btn pacom-btn--primary" data-pick-target="'+(Le?"group":"device")+'" '+Ie+">"+(Le?"+ 新建分组":"+ 新增设备")+"</button>"}if(y==="device_marking")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出标记表</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${la(M,p.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if(y==="device_list")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出当前结果</button>
        <button type="button" class="pacom-btn" data-batch-ftt="1" ${!M||ee.length===0?`disabled title="${M?be[x]?.state!=="loaded"?a(be[x]?.message??"设备数据未读取"):"本层暂无设备":"当前角色为只读权限"}"`:""}>全层自检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${la(M,p.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if(y==="device_groups")return`<button type="button" class="pacom-btn pacom-btn--primary" data-open-new-group="1" ${la(M,p.deviceGroups,"待后端设备分组接口对接")}>+ 新建分组</button>`;if(y==="device_network")return`
        <button type="button" class="pacom-btn" data-run-mesh-check="1">网络体检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-sync-edge="1" ${la(M,p.edgeSync,"待后端边缘同步接口对接")}>${xe.dirty?"同步至边缘网关 *":"同步至边缘网关"}</button>
      `;if(y==="connections"){const q=la(M,p.restartEdge,"待后端边缘维护接口对接");return`
        <div class="dep-more-wrap">
          <button type="button" class="pacom-square-icon-btn" data-toggle-conn-more="1" aria-haspopup="menu" aria-expanded="${Pt}" aria-label="更多操作" title="更多操作">${ie("more-horizontal",16)}</button>
          ${Pt?`<div class="dep-more-menu" role="menu">
                   <button type="button" class="dep-more-item dep-more-item--danger" role="menuitem" data-req-restart-edge="1" ${q}>
                     ${ie("rotate-ccw",14)}
                     <span>重启边缘服务</span>
                   </button>
                 </div>`:""}
        </div>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-conn="1" ${la(M,p.manageConnections,"待后端系统接入写入接口对接")}>+ 新增接入通道</button>
      `}return'<button type="button" class="pacom-btn" data-export-inv="1">导出本期清单</button>'}function Wn(M){return{floor:M,zones:C.zones.filter(q=>q.floorId===M.id),devices:ee.filter(q=>q.floorId===M.id),canWrite:q=>!!t.upsertZone&&l.scope.canEditDeployment&&l.scope.allowedFloorIds.includes(M.id)&&(!l.scope.allowedZoneIds?.length||!!(q&&l.scope.allowedZoneIds.includes(q)))}}function ho(M){He(),Tt={title:`删除功能区「${M.name}」`,body:"名称和图上轮廓将一并删除。原归属设备转为未分配，保留图上点位、硬件绑定和安装记录。",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_zone",zoneId:M.id,revision:M.revision??0}},F()}function yo(M){return!!t.saveFloorManagementBoundary&&l.scope.canEditDeployment&&!l.scope.allowedZoneIds?.length&&l.scope.allowedFloorIds.includes(M)}function ea(){return{session:l,canDiagnose:!!t.runDeploymentDiagnostic,canEdit:l.scope.canEditDeployment,isDemoMode:t.mode==="demo",caps:p,tree:C,activeNav:y,projectDrill:I,activeProjectId:le,activeBuildingId:fe,activeFloorId:x,floorDevices:y==="device_list"&&b.level!=="floor"?[...Se.values()].flat():ee,buildingDevicesByFloor:Se,floorDeviceLoadState:be,lightMarkers:ge,meshRoles:ue,edgeSync:xe,edgeSyncByFloor:Be,deviceParams:Re,groups:Me,floorDocs:Fe,connections:re,unreadConnectionProjects:vo(),buildingDeliveries:k,deliverySnapshotMetaMap:W,floorCurrentSignatures:K,planChangeAlerts:ve,floorFttRecords:Ce,deferredFloorIds:Te,floorListFilter:A,floorListSearch:X,l2MoreOpen:Ke,batchAreaOpen:_e,batchAreaIncludeBelow:O,batchAreaIncludeRoof:P,floorDetailTab:f,editingZoneId:D,canvasBrush:Z,canvasSearch:ce,canvasNotice:Qe,deviceFilter:Ve,hudPoolOpen:ot,drawerOpen:Ye,drawerTab:ke,selectedId:Ue,bindingDraft:ze,bindingDraftVersion:Ue?bt.get(Ue)?.version:void 0,editingDeviceMeta:Ft,placingMode:xt,zoom:Rt,panX:Ut,panY:Bt,listSearch:St,inventoryView:_t,groupSearch:Qt,selectedGroupId:va,listStatusFilter:Vt,listCategoryFilter:Ga,topoMode:mn,meshFindings:Ka,connViewMode:fn,connSearch:Ht,connStatusFilter:aa,expandedConnId:rt,selectedTopoConnId:rt,viewScope:b,connMenuOpenId:zt,copiedEndpointId:Ya,connMoreOpen:Pt,acceptanceFilter:J,progressView:_,batchFttResult:T,modalError:j,returnTrail:L,showNewProjectModal:H,projFormDraft:oe,newProjCoverDataUrl:he,showEditProjectModal:Ae,showNewBuildingModal:$e,bldFormDraft:Pe,newBldImageDataUrl:Oe,editingBuildingId:ut,showNewFloorModal:jt,floorFormDraft:Mt,showBatchModal:na,batchDropActive:Xa,pendingBatchUploads:Wt,batchBusy:ba,batchCompleted:Ja,copyZoneSourceFloorId:en,copyTargetFloorIds:oa,showNewDevModal:gn,groupModal:Et,connModal:tn,connFormDraft:Ma,showFreezeModal:vn,freezeTargetFloorId:bn,snapshotDetailModal:At,snapshotRejectOpen:Aa,snapshotRejectReason:an,planSwapReviewFloorId:hn,confirmDialog:Tt,lightboxPlan:sa,sortedBuildingFloors:Yt,getZoneLabel:Nn}}const $o=new Map;let Sn;const Ss=bl(e);function F(){const M=Ss();Sn?.(),y!==ae&&y.startsWith("device_")&&(B=!0),ae=y,vs(),r.close();const q=ea(),{canEdit:Le}=q,Ie=l.scope.activeOverrides.find(d=>d.module==="deployment"&&d.status==="active"),et=Ie?`<div class="pacom-banner pacom-banner--ok">
          <div class="pacom-banner-text">
            <span class="pacom-banner-title">临时提权生效中（系统部署 ｜ ${Ie.durationHours}h）</span>
            <span class="pacom-banner-sub">审批人：${a(Ie.approvedBy)} ｜ 到期自动收回：${a(Ie.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${a(Ie.reason)}</span>
          </div>
        </div>`:"",gt=on[y],ht=!!C.projects.length&&b.level!=="floor"&&["device_marking","device_groups","device_network"].includes(y),vt=y==="device_marking"&&!ht,Ne=y==="project_config"&&I!=="overview",tt=C.projects.length&&!Ne?ra({tree:C,session:l,scope:b,maxGranularity:gt.granularity,isOpen:c,searchKeyword:te,placement:"content"}):"",Ge=ya?.request,De=Ge&&xn(Ge)?ya:void 0,ct=De?.request.kind==="connection_probe"?[De.request.objectId]:De?.request.deviceIds??[],Nt=De?`<details class="dep-receipts"><summary>逐对象回执（${De.receipt.results.length} / ${ct.length}）</summary>
      ${ct.map(d=>{const v=De.receipt.results.find(G=>G.targetId===d),z=ee.find(G=>G.id===d)?.name??re.find(G=>G.id===d)?.name??d;return`<p>${a(z)} · ${v?{queued:"已排队",confirmed:"已确认",failed:"失败"}[v.status]:"待回读"} ${v?`<time>${a(v.recordedAt)}</time> ${a(v.message??"")}`:""}</p>`}).join("")}<button type="button" class="pacom-btn" data-refresh-diagnostic>刷新回执</button></details>`:"",ft=(Ct?`<div class="pacom-alert-banner" style="display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">
           <span>${a(Ct)}</span>
           ${ca?`<button type="button" class="pacom-btn pacom-btn--sm" data-dep-nav="${ca.nav}">${a(ca.label)}</button>`:""}
         </div>`:"")+Nt,s=Fa?{dialogs:tl(q,Fa),evidenceDock:""}:$l(q);e.innerHTML=`
      <div class="pacom-shell dep-workspace-shell">
        <div class="pacom-unified-sheet">
        <header class="pacom-header">
          <div class="pacom-header-top">
            <div class="pacom-title-group">
              <h1 class="pacom-title">系统部署</h1>
            </div>
            <div class="pacom-header-meta">
              ${Le?Ie?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>'}
            </div>
          </div>
        </header>
          ${xs()}
          <div class="dep-content-bounds">
            <main id="deployment-content" tabindex="-1" aria-label="部署正文">
          ${vt?`<div class="pacom-unified-main--canvas">
                  <div class="dep-canvas-topbar">
                    <div class="pacom-unified-head-copy">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <h2 class="pacom-unified-title">${gt.title}</h2>
                        ${L?`<button type="button" class="dep-return-pill" data-return-trail="1">${ie("arrow-left",14)}<span>返回${a(L.label)}</span></button>`:""}
                      </div>
                      <p class="pacom-unified-subtitle">${gt.subtitle}</p>
                    </div>
                    <div class="pacom-unified-head-actions">
                      ${bo(Le)}
                    </div>
                  </div>
                  ${tt}
                  ${et}
                  ${ft}
                  ${xl(q)}
                </div>`:`
              <div class="pacom-unified-main">
                <div class="pacom-unified-inner">
                  ${Ne?"":`<div class="pacom-unified-head pacom-unified-head--split">
                          <div class="pacom-unified-head-copy">
                            <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                              <h2 class="pacom-unified-title" ${y==="project_config"?'tabindex="-1" data-project-config-heading':""}>${gt.title}</h2>
                              ${L?`<button type="button" class="dep-return-pill" data-return-trail="1">${ie("arrow-left",14)}<span>返回${a(L.label)}</span></button>`:""}
                            </div>
                            <p class="pacom-unified-subtitle">${gt.subtitle}</p>
                          </div>
                          <div class="pacom-unified-head-actions">
                            ${bo(Le)}
                          </div>
                        </div>`}
                  ${Ne&&L?`<button type="button" class="dep-return-pill" data-return-trail>${ie("arrow-left",14)} 返回${a(L.label)}</button>`:""}
                  ${tt}
                  ${et}
                  ${nt?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${a(nt)}</span></div>`:""}
                  ${ft}
                  ${ht?al(q,N):y==="project_config"?jl(q,d=>m.render(d,yo(d.id)),d=>$.render(Wn(d))):y==="device_list"?Sl(q):y==="device_groups"?Il(q):y==="device_network"?kl(q):y==="connections"?ml(q):fl(q)}
                </div>
              </div>`}
            </main>
          </div>
          ${s.evidenceDock}
        </div>
      </div>
      ${s.dialogs}
    `;const i=e.querySelector(".pacom-header-meta");if(i&&o?.(i),ks(),vl(e),r.bind(e),M(),Ee){const{selector:d,scrollTop:v}=Ee;Ee=void 0;const z=e.querySelector("#deployment-content");z&&v!==void 0&&(z.scrollTop=v),(e.querySelector(d)??e.querySelector("[data-project-location-current]"))?.focus({preventScroll:v!==void 0})}}async function Is(M){try{if(M.kind==="delete_project"){const q=C.projects.find(Le=>Le.id===M.projectId);await t.deleteProject?.(M.projectId),He(),I="overview",nt=`已删除项目「${q?.name??M.projectId}」。`,await $t()}else if(M.kind==="delete_building"){const q=C.buildings.find(Le=>Le.id===M.buildingId);await t.deleteBuilding?.(M.buildingId),He(),I="overview",nt=`已删除楼宇「${q?.name??M.buildingId}」。`,await $t()}else if(M.kind==="delete_floor"){const q=C.floors.find(Le=>Le.id===M.floorId);await t.deleteFloor?.(M.floorId),He(),I="building",nt=`已删除楼层「${q?.name??M.floorId}」。`,await $t()}else if(M.kind==="clear_floor_plan"){const q=C.floors.find(Le=>Le.id===M.floorId);q&&await t.upsertFloor?.({id:q.id,buildingId:q.buildingId,kind:q.kind,level:q.level,name:q.name,areaSqm:q.areaSqm,expectedPlanVersion:q.plan?.planVersion??0,planImageUrl:null}),He(),nt=`已清空「${q?.name??""}」平面底图。`,await $t()}else if(M.kind==="delete_zone"){const q=C.zones.find(Le=>Le.id===M.zoneId);await t.deleteZone?.(M.zoneId,M.revision),q&&$.removed(q.floorId,q.id),D===M.zoneId&&(D=null),Ee={selector:"[data-zone-choice]"},He(),nt=`已删除功能区「${q?.name??""}」。`,await $t()}else if(M.kind==="delete_doc"){const q=Fe.find(Le=>Le.id===M.docId);await t.deleteFloorDoc?.(M.docId),He(),nt=`已移除工程资料「${q?.name??""}」。`,await mt(),F()}else if(M.kind==="delete_device"){const q=ee.find(Le=>Le.id===M.deviceId);await t.deleteDeploymentDevice?.(M.deviceId),Ue===M.deviceId&&(Ue=null,Ye=!1,Ft=!1,ze=null),He(),nt=`已删除设备「${q?.name??""}」（关联分组与灯点已同步清理）。`,await Jt(),await mt(),F()}else if(M.kind==="delete_group"){const q=Me.find(Le=>Le.id===M.groupId);await t.deleteDeviceGroup?.(M.groupId),He(),nt=`已删除设备分组「${q?.name??""}」。`,await mt(),F()}else if(M.kind==="delete_connection"){const q=re.find(Le=>Le.id===M.connectionId);await t.deleteConnection?.(M.connectionId),He(),nt=`已删除接入通道「${q?.name??""}」。`,await ha(),F()}else M.kind==="restart_edge"&&(await t.restartEdgeService?.(M.projectId),He(),nt="已下发「重启边缘服务」指令，边缘网关将在 5 秒内平滑重连。",F())}catch(q){He(),dt(q),F()}}let Zn="binding";function wo(){if(Ye=!1,xt=!1,Ft=!1,F(),!Ue)return;const M=CSS.escape(Ue);(y==="device_list"?e.querySelector(Zn==="binding"?`[data-view-binding="${M}"]`:`[data-object-actions="dep-device-${M}"]`):e.querySelector(`button.pacom-pin[data-pick-dev="${M}"]`)??e.querySelector("[data-toggle-hud-pool]"))?.focus({preventScroll:!0})}function ks(){e.querySelectorAll(".dep-action-popover").forEach(s=>{s.addEventListener("toggle",()=>{if(!s.matches(":popover-open"))return;const i=e.querySelector(`[popovertarget="${CSS.escape(s.id)}"]`);if(i){if(!CSS.supports("position-area","bottom span-left")){const d=i.getBoundingClientRect();s.style.left=Math.max(8,Math.min(d.right-s.offsetWidth,innerWidth-s.offsetWidth-8))+"px",s.style.top=(d.bottom+s.offsetHeight+8<innerHeight?d.bottom+4:Math.max(8,d.top-s.offsetHeight-4))+"px"}s.querySelector("button:not(:disabled)")?.focus({preventScroll:!0})}})});const M=I==="overview"&&y==="project_config"?le:fe,q=$o.get(M)??{projectZoom:1,floorZoom:1,detail:!0};if($o.set(M,q),Sn=ll(e,q),e.querySelector("[data-refresh-diagnostic]")?.addEventListener("click",()=>{if(ya){const s=ya.request;qa(s.kind,s.objectId,s.deviceIds,s.floorId,!0)}}),y==="project_config"&&I==="floor"){const s=C.floors.find(i=>i.id===x&&i.buildingId===fe);s&&m.bind(e,s,yo(s.id),async i=>{if(!t.saveFloorManagementBoundary||i.floorId!==x||y!=="project_config")throw new Error("请返回原楼层后再保存管理范围。");const d=await t.saveFloorManagementBoundary(i);return C={...C,floors:C.floors.map(v=>v.id===d.id?d:v)},y==="project_config"&&I==="floor"&&x===d.id&&F(),d}),s&&$.bind(e,Wn(s),{save:i=>{if(!t.upsertZone||y!=="project_config"||I!=="floor"||x!==i.floorId)throw new Error("请返回原楼层后保存功能区。");return t.upsertZone(i)},saved:i=>{C={...C,zones:C.zones.some(d=>d.id===i.id)?C.zones.map(d=>d.id===i.id?i:d):[...C.zones,i]},y==="project_config"&&I==="floor"&&x===i.floorId&&(Lt(`已保存「${i.name}」的功能区轮廓。`),F(),e.querySelector("[data-zone-choice]")?.focus())},remove:ho,reload:$t})}Wa(e,{onToggle:()=>{c=!c,F(),e.querySelector(c?"[data-global-space-search]":".pacom-path-trigger")?.focus()},onSearch:s=>{te=s,F();const i=e.querySelector("[data-global-space-search]");i&&(i.focus(),i.setSelectionRange(s.length,s.length))},onPick:async s=>{const i=pa(C,s,le);c=!1,te="",nt="",Ct="",y==="project_config"&&Ca(),(y==="connections"||y==="acceptance"||i.level==="project")&&(U=i),y==="connections"&&(aa="all",Ht="",rt=null,zt=null),b=i,le=i.level==="all-projects"?C.projects[0]?.id??"":i.projectId,i.level==="floor"?Xt(i.floorId):(fe=i.level==="building"?i.buildingId:"",x="",Ue=null,Ye=!1,xt=!1),y==="project_config"&&(I="overview",Ee={selector:"[data-project-config-heading]",scrollTop:Q.get(le)}),L=null,await Promise.all([Jt(),ha(),mt()]),F(),e.querySelector("button.pacom-path-trigger")?.focus({preventScroll:!0})}});const Le=e.querySelector("[data-device-disclosure]");function Ie(s){B=s,e.querySelector("[data-device-entry]")?.setAttribute("aria-current",String(y.startsWith("device_")&&!s));const i=e.querySelector("#dep-device-children");i&&(i.hidden=!s),Le?.setAttribute("aria-expanded",String(s)),Le?.setAttribute("aria-label",s?"收起设备部署子菜单":"展开设备部署子菜单")}Le?.addEventListener("click",()=>Ie(!B)),e.querySelector("[data-device-entry]")?.addEventListener("click",()=>{Ie(!0);const s=y.startsWith("device_")?y:"device_marking",i=e.querySelector(`.pacom-unified-rail [data-dep-nav="${s}"]`);s===y?i?.focus():i?.click()}),e.querySelector("[data-pick-target]")?.addEventListener("click",s=>{He(),Fa=s.currentTarget.dataset.pickTarget==="group"?"group":"device",F()}),e.querySelector("[data-target-floor-form]")?.addEventListener("submit",async s=>{s.preventDefault();const i=Fa,d=String(new FormData(s.currentTarget).get("target")??"");if(!i||!l.scope.canEditDeployment||!Ta(ea()).some(z=>z.id===d))return;const v=b;He(),Xt(d),L={nav:y,label:on[y].title,scope:v,floorId:d},await mt(),F(),e.querySelector(i==="group"?"[data-open-new-group]":"[data-open-new-dev]")?.click()}),e.querySelectorAll("[data-deploy-floor]").forEach(s=>{s.onclick=async()=>{const i=s.dataset.deployFloor,d=b;C.floors.some(v=>v.id===i)&&(Xt(i),L={nav:y,label:"楼层列表",scope:d,floorId:i},await mt(),F(),e.querySelector("[data-return-trail]")?.focus({preventScroll:!0}))}}),e.querySelectorAll("[data-dep-nav]").forEach(s=>{s.addEventListener("click",async()=>{const i=s.dataset.depNav??"project_config",d=!!s.closest(".pacom-unified-rail"),v=i==="connections"&&d;if(!(y===i&&d&&!v)){if(v&&(U=b,aa=Ra(re,b,l.scope).some(Rn)?"attention":"all",Ht="",rt=null),i.startsWith("device_")&&(B=!0),Ca(),y=i,Ye=!1,xt=!1,Pt=!1,zt=null,Ke=!1,L=null,nt="",Qe="",Ct="",ca=null,i==="project_config"){mo(pe),await $t();return}if((i==="acceptance"||i==="connections")&&(U.level!=="all-projects"&&U.projectId!==le&&(U=pa(C,void 0,le)),b=U),b.level==="floor"?Xt(b.floorId):(x="",fe=b.level==="building"?b.buildingId:"",Ue=null),nn(),await Promise.all([Jt(),ha()]),await mt(),F(),d){const z=v&&aa==="attention"?"[data-conn-status-filter]":`.pacom-unified-rail [data-dep-nav="${i}"]`;e.querySelector(z)?.focus({preventScroll:!0})}}})}),e.querySelector("[data-return-trail]")?.addEventListener("click",async()=>{if(!L)return;const{nav:s,projectOrigin:i,scope:d,deviceId:v,floorId:z}=L;if(d&&(b=pa(C,d,le),(s==="connections"||s==="acceptance")&&(U=b),x=b.level==="floor"?b.floorId:"",fe=b.level==="floor"||b.level==="building"?b.buildingId:"",b.level!=="all-projects"&&(le=b.projectId),Ye=!1,Ue=null),L=null,y=s,nt="",Qe="",Ct="",s==="project_config"){mo(i),await $t();return}await Jt(),s==="connections"&&await ha(),await mt(),F(),z&&e.querySelector(`[data-deploy-floor="${CSS.escape(z)}"], [data-matrix-floor="${CSS.escape(z)}"]`)?.focus(),v&&e.querySelector(`[data-open-scoped-device="${CSS.escape(v)}"], [data-topo-jump="${CSS.escape(v)}"], [data-matrix-device="${CSS.escape(v)}"]`)?.focus(),Ue&&e.querySelector(`[data-topo-jump="${CSS.escape(Ue)}"]`)?.focus({preventScroll:!0})}),e.querySelector("[data-dismiss-canvas-notice]")?.addEventListener("click",()=>{Qe="",F()}),e.querySelector("[data-toggle-l2-more]")?.addEventListener("click",s=>{s.stopPropagation(),Ke=!Ke,F()}),e.querySelector("[data-batch-fill-area]")?.addEventListener("click",()=>{Ke=!1,_e=!_e,F()}),e.querySelectorAll("[data-batch-area-opt]").forEach(s=>{s.addEventListener("change",()=>{s.dataset.batchAreaOpt==="below"&&(O=s.checked),s.dataset.batchAreaOpt==="roof"&&(P=s.checked),F()})}),e.querySelector("[data-close-batch-area]")?.addEventListener("click",()=>{_e=!1,F()}),e.querySelector("[data-apply-batch-area]")?.addEventListener("submit",async s=>{s.preventDefault();const i=s.currentTarget,d=i.dataset.applyBatchArea,v=Number(new FormData(i).get("batchStdArea")??0);if(!Number.isFinite(v)||v<=0)return;const z=Yt(d).filter(G=>G.areaSqm?!1:G.kind==="above"?!0:G.kind==="below"?O:G.kind==="roof"?P:!1);if(z.length===0){dt("当前勾选范围内没有空缺面积的楼层。"),F();return}try{for(const G of z)await t.upsertFloor?.({id:G.id,buildingId:G.buildingId,kind:G.kind,level:G.level,name:G.name,areaSqm:v});_e=!1,Lt(`已为 ${z.length} 个楼层（${z.map(G=>G.name).slice(0,4).join("、")}${z.length>4?" 等":""}）批量填入面积 ${v} m²。`),await $t()}catch(G){dt(G),F()}}),e.querySelectorAll("[data-drill-building]").forEach(s=>{const i=async()=>{const d=s.dataset.drillBuilding;if(!d)return;const v=C.buildings.find(z=>z.id===d);v&&(Ca(),le=v.projectId,fe=v.id,x="",Ue=null,Ye=!1,xt=!1,Ke=!1,A="all",X="",I="building",Ee={selector:"[data-project-location-current]",scrollTop:Q.get(v.id)},nn(),await Jt(),await mt(),F())};s.addEventListener("click",d=>{const v=d.target?.closest("button, label, input");v&&v!==s||i()}),s.addEventListener("keydown",d=>{!(s instanceof HTMLButtonElement)&&(d.key==="Enter"||d.key===" ")&&d.target===s&&(d.preventDefault(),i())})}),e.querySelectorAll("[data-proj-drill]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.projDrill??"overview";Ee=i==="building"?{selector:`[data-drill-floor-btn="${CSS.escape(x)}"]`,scrollTop:Q.get(fe)}:{selector:`[data-drill-building="${CSS.escape(fe)}"]`,scrollTop:Q.get(le)},I=i,nn(),D=null,Ke=!1,nt="",Ct="",ca=null,F()})}),e.querySelector("[data-switch-drill-building]")?.addEventListener("change",async s=>{const i=s.currentTarget.value,d=C.buildings.find(v=>v.id===i);!i||!d||(Ca(),le=d.projectId,fe=d.id,x="",Ue=null,Ye=!1,xt=!1,Ke=!1,A="all",X="",Ee={selector:"[data-switch-drill-building]",scrollTop:Q.get(d.id)},nn(),await Jt(),await mt(),F())});const et=async s=>{C.floors.some(i=>i.id===s&&i.buildingId===fe)&&(Ca(),Xt(s),I="floor",Ee={selector:"[data-rail-pick][aria-pressed=true]"},await mt(),F())};e.querySelectorAll("[data-drill-floor]").forEach(s=>{s.addEventListener("click",i=>{if(i.target?.closest("button, label, input, [data-stop-row]"))return;const d=s.dataset.drillFloor;d&&et(d)})}),e.querySelectorAll("[data-drill-floor-btn]").forEach(s=>{s.addEventListener("click",i=>{i.stopPropagation();const d=s.dataset.drillFloorBtn;d&&et(d).then(()=>{s.hasAttribute("data-rail-pick")&&e.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0})})})}),e.querySelectorAll("[data-floor-list-filter]").forEach(s=>{s.addEventListener("click",()=>{A=s.dataset.floorListFilter??"all",F()})}),e.querySelector("[data-floor-list-search]")?.addEventListener("input",s=>{X=s.currentTarget.value,F();const i=e.querySelector("[data-floor-list-search]");i&&(i.focus(),i.setSelectionRange(X.length,X.length))}),e.querySelectorAll("[data-floor-detail-tab]").forEach(s=>{s.addEventListener("click",()=>{f=s.dataset.floorDetailTab??"zones",F()})}),e.querySelectorAll("[data-jump-floor-marking]").forEach(s=>{s.addEventListener("click",async i=>{i.stopPropagation();const d=s.dataset.jumpFloorMarking,v=C.floors.find(z=>z.id===d&&z.buildingId===fe);v&&(L={nav:"project_config",label:`${v.name} 配置`,projectOrigin:{level:"floor",projectId:le,buildingId:fe,floorId:v.id}},Xt(v.id),y="device_marking",await mt(),F())})}),e.querySelector("[data-jump-floor-config]")?.addEventListener("click",async s=>{const i=s.currentTarget.dataset.jumpFloorConfig;i&&Xt(i),y="project_config",I=i?"floor":"overview",L=null,await mt(),F()}),e.querySelectorAll("dialog").forEach(s=>{s.addEventListener("cancel",i=>{i.preventDefault(),!(Xe&&$e)&&(sa?sa=null:He(),F())})}),e.querySelectorAll("[data-close-modals]").forEach(s=>{s.addEventListener("click",()=>{Xe&&$e||(He(),F())})}),e.querySelectorAll("[data-modal-scrim]").forEach(s=>{s.addEventListener("click",i=>{i.target===s&&!(Xe&&$e)&&(He(),F())})}),e.querySelector("[data-confirm-dialog-ok]")?.addEventListener("click",()=>{Tt&&Is(Tt.action)}),e.querySelectorAll("[data-open-new-proj]").forEach(s=>{s.addEventListener("click",()=>{He(),H=!0,s.focus({preventScroll:!0}),F()})}),e.querySelector("[data-open-edit-proj]")?.addEventListener("click",()=>{He(),Ae=!0,F()}),e.querySelectorAll("[data-open-new-bld]").forEach(s=>{s.addEventListener("click",()=>{He(),$e=!0,F()})}),e.querySelectorAll("[data-edit-building]").forEach(s=>{s.addEventListener("click",i=>{i.stopPropagation(),Ke=!1,He(),ut=s.dataset.editBuilding??null,F()})}),e.querySelector("[data-open-new-floor]")?.addEventListener("click",()=>{He(),jt=!0,F()}),e.querySelector("[data-open-batch-modal]")?.addEventListener("click",()=>{He(),Ke=!1,na=!0,F()}),e.querySelectorAll("[data-open-new-dev]").forEach(s=>{s.addEventListener("click",()=>{He(),gn=!0,F()})}),e.querySelector("[data-open-new-group]")?.addEventListener("click",()=>{He(),Et={mode:"create",track:"mesh_auto",draftName:"",draftType:ao.mesh_auto[0],draftMemberIds:[]},F()}),e.querySelectorAll("[data-edit-group]").forEach(s=>{s.addEventListener("click",()=>{const i=Me.find(d=>d.id===s.dataset.editGroup);i&&(He(),Et={mode:"edit",groupId:i.id,track:i.track,draftName:i.name,draftType:i.groupType,draftMemberIds:[...i.deviceIds]},F())})}),e.querySelector("[data-group-draft-name]")?.addEventListener("input",s=>{Et&&(Et.draftName=s.currentTarget.value)}),e.querySelector("[data-group-draft-type]")?.addEventListener("change",s=>{Et&&(Et.draftType=s.currentTarget.value)}),e.querySelectorAll("[data-group-draft-member]").forEach(s=>{s.addEventListener("change",()=>{if(!Et)return;const i=new Set(Et.draftMemberIds);s.checked?i.add(s.value):i.delete(s.value),Et.draftMemberIds=Array.from(i),j="",F()})}),e.querySelector("[data-group-modal-track]")?.addEventListener("change",s=>{if(!Et)return;const i=s.currentTarget.value??"mesh_auto",d=ao[i],v=d.includes(Et.draftType)?Et.draftType:d[0],z=new Set((i==="mesh_auto"?ee.filter(ga):ee).map(G=>G.id));Et={...Et,track:i,draftType:v,draftMemberIds:Et.draftMemberIds.filter(G=>z.has(G))},F()}),e.querySelector("[data-open-new-conn]")?.addEventListener("click",()=>{He(),Pt=!1,zt=null,tn={mode:"create"};const s=b;Ma={projectId:s.level==="all-projects"?"":s.projectId,name:"",protocol:"bacnet_ip",endpoint:"",buildingId:s.level==="building"||s.level==="floor"?s.buildingId:"",floorId:s.level==="floor"?s.floorId:""},F()}),e.querySelectorAll("[data-edit-conn]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.editConn;i&&(He(),zt=null,tn={mode:"edit",connectionId:i},F())})}),e.querySelectorAll("[data-open-freeze-floor]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.openFreezeFloor??"";He(),bn=i||x,vn=!0,F()})});const gt=e.querySelector("[data-create-project]");gt?.addEventListener("input",()=>{const s=new FormData(gt),i=v=>String(s.get(v)??"");oe={name:i("pName"),city:i("pCity"),address:i("pAddr"),lng:i("pLng"),lat:i("pLat")};const d=gt.querySelector('[type="submit"]');d&&(d.disabled=!l.scope.canEditDeployment||!p.spatial||!oe.name.trim())}),e.querySelector("[data-stage-new-proj-cover]")?.addEventListener("change",async s=>{const i=s.currentTarget.files?.[0];if(i)try{const d=await Ba(i,1400,.82);if(!gt?.isConnected)return;he=d,F()}catch(d){if(!gt?.isConnected)return;j=qt(d),F()}}),e.querySelector("[data-stage-new-bld-img]")?.addEventListener("change",async s=>{const i=s.currentTarget,d=i.files?.[0],v=i.form;if(!(!d||!v||yt||Xe)){yt=!0,i.disabled=!0;try{const z=await Ba(d,1200,.84);v.isConnected&&(Oe=z)}catch(z){v.isConnected&&(j=qt(z))}finally{yt=!1,v.isConnected&&(Pe=Ro(v),F())}}}),e.querySelector("[data-create-project]")?.addEventListener("submit",async s=>{s.preventDefault();const i=new FormData(s.currentTarget),d=String(i.get("pName")??"").trim(),v=String(i.get("pCity")??"").trim(),z=String(i.get("pAddr")??"").trim(),G=String(i.get("pLng")??"").trim(),de=String(i.get("pLat")??"").trim();if(oe={name:d,city:v,address:z,lng:G,lat:de},!d)return;let st;if(!!G!=!!de){j="经度和纬度需同时填写或同时留空，不可仅填写单边坐标。",F(),e.querySelector('[data-create-project] input[name="pLat"]')?.focus();return}if(G&&de){const at=Number(G),pt=Number(de);if(!Number.isFinite(at)||!Number.isFinite(pt)||at<-180||at>180||pt<-90||pt>90){j="经纬度格式无效：经度需在 -180 至 180 之间，纬度需在 -90 至 90 之间。",F(),e.querySelector('[data-create-project] input[name="pLng"]')?.focus();return}st={lng:at,lat:pt,crs:"GCJ02",confirmed:!0,confirmedAt:new Date().toISOString()}}try{const at=await t.createProject?.({name:d,city:v,address:z,location:st,imageUrl:he??void 0});He(),y="project_config",I="overview",at&&(le=at.id,fe="",x="",b=U=Ha({level:"project",projectId:at.id})),nt=`已创建项目「${d}」。`,Ee={selector:"[data-open-new-bld]"},await $t()}catch(at){j=qt(at),F()}}),e.querySelector("[data-save-project]")?.addEventListener("submit",async s=>{s.preventDefault();const i=s.currentTarget,d=i.dataset.saveProject??le,v=new FormData(i),z=String(v.get("pName")??"").trim(),G=String(v.get("pCity")??"").trim(),de=String(v.get("pAddr")??"").trim(),st=String(v.get("pLng")??"").trim(),at=String(v.get("pLat")??"").trim();oe={name:z,city:G,address:de,lng:st,lat:at};let pt;if(!!st!=!!at){j="经度和纬度需同时填写或同时留空，不可仅填写单边坐标。",F(),e.querySelector('[data-save-project] input[name="pLat"]')?.focus();return}if(st&&at){const it=Number(st),It=Number(at);if(!Number.isFinite(it)||!Number.isFinite(It)||it<-180||it>180||It<-90||It>90){j="经纬度格式无效：经度需在 -180 至 180 之间，纬度需在 -90 至 90 之间。",F(),e.querySelector('[data-save-project] input[name="pLng"]')?.focus();return}pt={lng:it,lat:It,crs:"GCJ02",confirmed:!0,confirmedAt:new Date().toISOString()}}try{await t.updateProject?.(d,{name:z,city:G,address:de,location:pt}),He(),nt=`已保存项目「${z||"当前项目"}」信息。`,await $t()}catch(it){j=qt(it),F()}}),e.querySelector("[data-upload-proj]")?.addEventListener("change",async s=>{const i=s.currentTarget,d=i.dataset.uploadProj,v=i.files?.[0];if(!(!d||!v))try{const z=await Ba(v,1400,.82);await t.updateProject?.(d,{imageUrl:z}),nt=`已更新项目封面图（${v.name}）。`,await $t()}catch(z){j=qt(z),F()}}),e.querySelector("[data-delete-proj]")?.addEventListener("click",s=>{const i=s.currentTarget.dataset.deleteProj,d=C.projects.find(v=>v.id===i);!i||!d||(He(),Tt={title:`删除项目「${d.name}」`,body:"将同时移除该项目下的全部楼宇、楼层与功能区配置，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_project",projectId:i}},F())});const ht=e.querySelector("[data-create-bld]");ht&&yl(ht),ht?.addEventListener("submit",async s=>{s.preventDefault();const i=s.currentTarget,d=i.dataset.createBld;if(Xe||yt||!d||d!==le||!l.scope.canEditDeployment||!t.createBuildingWithFloors||!i.reportValidity())return;const v=Ro(i),z=On(v);if(!v.name||!v.floorMode||!z.ok)return;Pe=v,Ze??=crypto.randomUUID(),Xe=!0,i.setAttribute("aria-busy","true");const G=i.querySelector('button[type="submit"]');G&&(G.disabled=!0);let de;try{de=await t.createBuildingWithFloors({requestId:Ze,projectId:d,name:v.name,managedFloorMode:v.floorMode,aboveFloors:z.aboveFloors,belowFloors:z.belowFloors,hasRoof:z.hasRoof,areaSqm:v.area?Number(v.area):null,imageUrl:Oe??void 0,floors:z.floors.map(at=>({...at,areaSqm:at.kind==="above"&&v.stdFloorArea?Number(v.stdFloorArea):null}))})}catch(at){j=qt(at),F();return}finally{Xe=!1}He(),Ca(),fe=de.building.id;const st=de.floors.length===1?de.floors[0]:void 0;x=st?.id??"",I=st?"floor":"building",f="zones",A="all",X="",nt=st?`已创建「${de.building.name}」，请上传 ${st.name} 底图。`:`已创建「${de.building.name}」及 ${de.floors.length} 个楼层。`,Ee={selector:"[data-project-location-current]"};try{await $t()}catch{Ct="楼宇已保存。页面加载失败，请刷新后继续配置。",F()}}),e.querySelector("[data-save-building]")?.addEventListener("submit",async s=>{s.preventDefault();const i=s.currentTarget,d=i.dataset.saveBuilding,v=C.buildings.find(It=>It.id===d);if(!v)return;const z=new FormData(i),G=String(z.get("bName")??"").trim()||v.name,de=String(z.get("bArea")??"").trim(),st=v.managedFloorMode==="selected",at=st?v.aboveFloors:Number(z.get("bAbove")??v.aboveFloors),pt=st?v.belowFloors:Number(z.get("bBelow")??v.belowFloors),it=st?v.hasRoof:z.has("bRoof");try{await t.upsertBuilding?.({id:d,projectId:v.projectId,name:G,aboveFloors:at,belowFloors:pt,hasRoof:it,areaSqm:de?Number(de):null}),He(),nt=`已保存楼宇「${G}」参数。`,await $t()}catch(It){dt(It),F()}}),e.querySelector("[data-delete-building]")?.addEventListener("click",s=>{const i=s.currentTarget.dataset.deleteBuilding,d=C.buildings.find(v=>v.id===i);!i||!d||(He(),Tt={title:`删除楼宇「${d.name}」`,body:"将同步删除该楼宇下的全部楼层底图与功能区配置，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_building",buildingId:i}},F())}),e.querySelector("[data-upload-bld]")?.addEventListener("change",async s=>{const i=s.currentTarget,d=i.dataset.uploadBld,v=i.files?.[0],z=C.buildings.find(G=>G.id===d);if(!(!d||!v||!z))try{const G=await Ba(v,1200,.84);await t.upsertBuilding?.({id:z.id,projectId:z.projectId,name:z.name,aboveFloors:z.aboveFloors,belowFloors:z.belowFloors,hasRoof:z.hasRoof,areaSqm:z.areaSqm,imageUrl:G}),nt=`已更新「${z.name}」外观图（${v.name}）。`,await $t()}catch(G){j=qt(G),F()}}),e.querySelectorAll("[data-fill-missing-floors]").forEach(s=>{s.addEventListener("click",async i=>{i.stopPropagation(),Ke=!1;const d=s.dataset.fillMissingFloors;if(d)try{const v=await $s(d);Lt(v>0?`已自动补齐 ${v} 个楼层。`:"当前楼宇楼层已完整。"),await $t()}catch(v){dt(v),F()}})}),e.querySelector("[data-create-floor]")?.addEventListener("submit",async s=>{s.preventDefault();const i=s.currentTarget,d=i.dataset.createFloor,v=new FormData(i),z=String(v.get("fName")??"").trim().toUpperCase(),G=String(v.get("fArea")??"").trim();if(Mt={name:z,area:G},!z)return;const de=xa(z)??z;if(Yt(d).some(It=>(xa(It.name)??It.name.toUpperCase())===de)){j=`楼层「${z}」已存在，请使用其他名称。`,F(),e.querySelector('[data-create-floor] input[name="fName"]')?.focus();return}const at=En(z),pt=at>=999?"roof":at<0?"below":"above",it=at>=999?99:at||1;try{const It=await t.upsertFloor?.({buildingId:d,kind:pt,level:it,name:z,areaSqm:G?Number(G):null});He(),It&&(x=It.id),nt=`已新增楼层「${z}」，可继续添加楼层或点击行内「配置」进入单层底图工作台。`,await $t()}catch(It){j=qt(It),F()}}),e.querySelector("[data-save-floor]")?.addEventListener("submit",async s=>{s.preventDefault();const i=s.currentTarget,d=i.dataset.saveFloor,v=C.floors.find(Zt=>Zt.id===d);if(!v)return;const z=new FormData(i),G=String(z.get("fName")??"").trim()||v.name,de=String(z.get("fArea")??"").trim(),st=xa(G)??G.toUpperCase();if(Yt(v.buildingId).some(Zt=>Zt.id!==v.id&&(xa(Zt.name)??Zt.name.toUpperCase())===st)){Ct=`楼层「${G}」已存在，请避免重复命名。`,F();return}const pt=En(G),it=pt>=999?"roof":pt<0?"below":"above",It=pt>=999?99:pt||v.level;try{await t.upsertFloor?.({id:v.id,buildingId:v.buildingId,kind:it,level:It,name:G,areaSqm:de?Number(de):null}),nt=`已保存楼层「${G}」属性。`,await $t()}catch(Zt){dt(Zt),F()}}),e.querySelector("[data-delete-floor]")?.addEventListener("click",s=>{const i=s.currentTarget.dataset.deleteFloor,d=C.floors.find(v=>v.id===i);!i||!d||(He(),Tt={title:`删除楼层「${d.name}」`,body:"将同时移除本层的平面底图与功能区划分，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_floor",floorId:i}},F())});async function vt(s,i){const d=C.floors.find(v=>v.id===s);if(d)try{const v=await Ba(i,1800,.84);await t.upsertFloor?.({id:d.id,buildingId:d.buildingId,kind:d.kind,level:d.level,name:d.name,areaSqm:d.areaSqm,expectedPlanVersion:d.plan?.planVersion??0,planImageUrl:v}),T?.floorId===d.id&&(T=null),Lt(`已更新「${d.name}」平面底图（${i.name}）。`),await $t()}catch(v){dt(v),F()}}e.querySelectorAll("[data-upload-floor]").forEach(s=>{s.addEventListener("change",()=>{const i=s.dataset.uploadFloor,d=s.files?.[0];i&&d&&vt(i,d)})});const Ne=e.querySelector("[data-single-floor-drop]");Ne&&l.scope.canEditDeployment&&p.spatial&&(Ne.addEventListener("dragover",s=>{s.preventDefault(),Ne.classList.add("is-drop-active")}),Ne.addEventListener("dragleave",()=>{Ne.classList.remove("is-drop-active")}),Ne.addEventListener("drop",s=>{s.preventDefault(),Ne.classList.remove("is-drop-active");const i=Ne.dataset.singleFloorDrop,d=Array.from(s.dataTransfer?.files??[]).find(v=>v.type.startsWith("image/"));i&&d&&vt(i,d)})),e.querySelector("[data-clear-floor-plan]")?.addEventListener("click",s=>{const i=s.currentTarget.dataset.clearFloorPlan,d=C.floors.find(v=>v.id===i);!i||!d||(He(),Tt={title:`清空「${d.name}」平面底图`,body:"清空后本层将回到无图状态（不会删除已绑定的设备物理安装记录）。确认清空吗？",confirmLabel:"确认清空",danger:!0,action:{kind:"clear_floor_plan",floorId:i}},F())}),e.querySelectorAll("[data-open-lightbox]").forEach(s=>{s.addEventListener("click",i=>{i.stopPropagation();const d=s.dataset.lbTitle??"平面底图预览",v=s.dataset.lbSrc??"";v&&(sa={title:d,imageUrl:v},F())})}),e.querySelector("[data-close-lightbox]")?.addEventListener("click",()=>{sa=null,F()}),e.querySelector("[data-lightbox-scrim]")?.addEventListener("click",s=>{s.target===s.currentTarget&&(sa=null,F())});function tt(s,i){if(!s||i.length===0)return;const d=Yt(s),v=new Map;d.forEach(z=>{const G=xa(z.name)??z.name.toUpperCase();v.set(G,v.has(G)?null:z)}),!ba&&(Wt.push(...i.map(z=>{const G=xa(z.name),de=G?v.get(G):void 0;return{id:crypto.randomUUID(),file:z,matchedFloorId:de?.id??null,error:z.type&&!z.type.startsWith("image/")?"文件不是图片，请移除后选择楼层图":void 0}})),j="",na=!0,F())}e.querySelector("[data-batch-upload-floors]")?.addEventListener("change",s=>{const i=s.currentTarget;tt(i.dataset.batchUploadFloors??"",Array.from(i.files??[]))});const Ge=e.querySelector("[data-batch-dropzone]");Ge&&l.scope.canEditDeployment&&p.spatial&&(Ge.addEventListener("dragover",s=>{s.preventDefault(),Xa||(Xa=!0,Ge.style.borderColor="var(--pacom-accent-solid)",Ge.style.background="var(--pacom-accent-soft)")}),Ge.addEventListener("dragleave",()=>{Xa=!1,Ge.style.borderColor="",Ge.style.background=""}),Ge.addEventListener("drop",s=>{s.preventDefault(),Xa=!1;const i=Array.from(s.dataTransfer?.files??[]);tt(Ge.dataset.batchDropzone??"",i)})),e.querySelectorAll("[data-batch-override-floor]").forEach(s=>{s.addEventListener("change",()=>{const i=Wt.find(d=>d.id===s.dataset.batchOverrideFloor);i&&(i.matchedFloorId=s.value||null,F())})}),e.querySelector("[data-cancel-batch-upload]")?.addEventListener("click",()=>{Wt=[],F()}),e.querySelectorAll("[data-remove-batch-file]").forEach(s=>{s.onclick=()=>{ba||(Wt=Wt.filter(i=>i.id!==s.dataset.removeBatchFile),F())}}),e.querySelector("[data-confirm-batch-upload]")?.addEventListener("click",async()=>{if(ba||!l.scope.canEditDeployment||!t.upsertFloor)return;const s=Yt(fe);if(!Ko(Wt,s).ready){j="请逐张选择不同的目标楼层，或移除不需要的文件。",F();return}const i=[...Wt];ba=!0,j="",F();for(const d of i){const v=s.find(z=>z.id===d.matchedFloorId);try{if(!l.scope.allowedFloorIds.includes(v.id))throw new Error("当前账号无法更换该楼层图纸");const z=await Ba(d.file,1800,.84);await t.upsertFloor({id:v.id,buildingId:v.buildingId,kind:v.kind,level:v.level,name:v.name,areaSqm:v.areaSqm,expectedPlanVersion:v.plan?.planVersion??0,planImageUrl:z}),Wt=Wt.filter(G=>G.id!==d.id),Ja.push(`${d.file.name} → ${v.name}`),T?.floorId===v.id&&(T=null)}catch(z){d.error=qt(z)}}ba=!1,Wt.length?j="以下文件未导入。成功文件已单独记录，重试只处理剩余文件。":(nt=`已导入 ${Ja.length} 张底图：${Ja.join("、")}。`,He()),await $t(),na||uo()}),e.querySelectorAll("[data-apply-zone-tpl]").forEach(s=>{s.addEventListener("click",async()=>{const i=Qo.find(v=>v.key===s.dataset.applyZoneTpl),d=C.floors.find(v=>v.id===s.dataset.tplFloor);if(!(!i||!d))try{for(const v of i.items)await t.upsertZone?.({floorId:d.id,name:`${d.name} ${v.suffix}`,category:v.category});nt=`已按「${i.label}」模板为 ${d.name} 创建 ${i.items.length} 个功能区。`,await $t()}catch(v){dt(v),F()}})}),e.querySelector("[data-attach-doc]")?.addEventListener("change",async s=>{const i=s.currentTarget,d=i.dataset.attachDoc,v=i.files?.[0],z=C.floors.find(de=>de.id===d);if(!d||!v||!z||!t.attachFloorDoc)return;const G=v.size>=1024*1024?`${(v.size/(1024*1024)).toFixed(1)} MB`:`${Math.max(1,Math.round(v.size/1024))} KB`;try{if(!v.size||v.size>4*1024*1024)throw new Error("请选择非空且不超过 4 MB 的工程资料。");const de=await ts(v);await t.attachFloorDoc({floorId:d,name:v.name,category:dl(v.name),boundScope:`${z.name} ｜ 工程资料`,planVersion:z.plan?.planVersion,updatedAt:new Date().toISOString().slice(0,10),size:G,fileUrl:de,mimeType:v.type||void 0}),nt=`已为 ${z.name} 关联文档「${v.name}」。`,await mt(),F()}catch(de){dt(de),F()}}),e.querySelectorAll("[data-doc-category]").forEach(s=>{s.addEventListener("change",async()=>{const i=s.dataset.docCategory;if(!(!i||!t.updateFloorDocCategory))try{await t.updateFloorDocCategory(i,s.value),nt=`已更新资料分类为「${s.value}」。`,await mt(),F()}catch(d){dt(d),F()}})}),e.querySelectorAll("[data-del-doc]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.delDoc,d=Fe.find(v=>v.id===i);!i||!d||(He(),Tt={title:`移除工程资料「${d.name}」`,body:"移除后将不再在此楼层的工程资料列表中显示，确认移除吗？",confirmLabel:"确认移除",danger:!0,action:{kind:"delete_doc",docId:i}},F())})}),e.querySelectorAll("[data-preview-doc]").forEach(s=>{s.addEventListener("click",async()=>{const i=Fe.find(v=>v.id===s.dataset.previewDoc);if(!i)return;let d=i.fileUrl;if(t.getFloorDocContent)try{if(d=(await t.getFloorDocContent(i.id)).fileUrl,!d||!/^data:[\w.+/-]*;base64,/i.test(d))throw new Error("附件内容不可用，请重新打开资料。");if(x!==i.floorId||!Fe.some(v=>v.id===i.id))return}catch(v){dt(v),F();return}if(d&&(i.mimeType?.startsWith("image/")||/\.(png|jpe?g|webp|gif)$/i.test(i.name))){sa={title:i.name,imageUrl:d},F();return}if(d){const v=document.createElement("a");v.href=d,v.download=i.name,v.target="_blank",v.rel="noopener noreferrer",v.click(),nt=`已打开 / 下载工程附件「${i.name}」。`,F();return}nt=`「${i.name}」（${i.category} ｜ ${i.size} ｜ 更新于 ${i.updatedAt}）为演示示例目录项，上传本地文件后可直接预览或下载。`,F()})}),e.querySelector("[data-add-zone]")?.addEventListener("submit",async s=>{s.preventDefault();const i=s.currentTarget.dataset.addZone,d=new FormData(s.currentTarget),v=String(d.get("zoneName")??"").trim(),z=String(d.get("zoneCat")??"office");if(v)try{await t.upsertZone?.({floorId:i,name:v,category:z}),nt=`已添加功能区「${v}」。`,await $t()}catch(G){dt(G),F()}}),e.querySelectorAll("[data-zone-list-draw]").forEach(s=>{s.addEventListener("click",()=>{const i=C.floors.find(v=>v.id===x),d=C.zones.find(v=>v.id===s.dataset.zoneListDraw&&v.floorId===x);!i||!d||!Wn(i).canWrite(d.id)||($.open(i,d),F(),e.querySelector("[data-zone-name], [data-zone-reload]")?.focus())})}),e.querySelectorAll("[data-edit-zone]").forEach(s=>{s.addEventListener("click",()=>{D=s.dataset.editZone??null,F()})}),e.querySelector("[data-cancel-edit-zone]")?.addEventListener("click",()=>{D=null,F()}),e.querySelector("[data-save-edit-zone]")?.addEventListener("submit",async s=>{s.preventDefault();const i=s.currentTarget,d=new FormData(i),v=String(d.get("zName")??"").trim(),z=String(d.get("zCat")??"office");if(v)try{await t.upsertZone?.({id:i.dataset.saveEditZone,floorId:i.dataset.zoneFloor,name:v,category:z,expectedRevision:C.zones.find(G=>G.id===i.dataset.saveEditZone)?.revision??0}),D=null,nt=`已更新功能区「${v}」。`,await $t()}catch(G){dt(G),F()}}),e.querySelectorAll("[data-del-zone]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.delZone,d=C.zones.find(v=>v.id===i);d&&ho(d)})}),e.querySelectorAll("[data-open-copy-zones]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.openCopyZones??null;He(),en=i,oa=new Set,F()})}),e.querySelectorAll("[data-copy-preset]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.copyPreset,d=Yt(fe).filter(v=>v.id!==en);i==="empty"?oa=new Set(d.filter(v=>v.kind==="above"&&C.zones.filter(z=>z.floorId===v.id).length===0).map(v=>v.id)):i==="above"?oa=new Set(d.filter(v=>v.kind==="above").map(v=>v.id)):oa.clear(),F()})}),e.querySelectorAll("[data-copy-target-floor]").forEach(s=>{s.addEventListener("change",()=>{const i=s.dataset.copyTargetFloor;i&&(s.checked?oa.add(i):oa.delete(i),F())})}),e.querySelector("[data-confirm-copy-zones]")?.addEventListener("click",async s=>{const i=s.currentTarget.dataset.confirmCopyZones,d=Array.from(oa);if(!(!i||d.length===0))try{const v=await t.copyZonesToFloors?.(i,d)??0;He(),oa.clear(),nt=`已将当前层功能区复用至 ${d.length} 个目标楼层（共新增 ${v} 个功能区）。`,await $t()}catch(v){dt(v),F()}}),e.querySelectorAll("[data-scrubber-floor]").forEach(s=>{s.addEventListener("click",async()=>{const i=s.dataset.scrubberFloor;i&&(Xt(i),await mt(),F(),e.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0}))})}),e.querySelector("[data-compact-search]")?.addEventListener("click",()=>{ot=!0,F(),e.querySelector("[data-dep-canvas-search]")?.focus()});const De=e.querySelector("[data-dep-canvas-search]");De?.addEventListener("focus",()=>{ot||(ot=!0,F(),e.querySelector("[data-dep-canvas-search]")?.focus())}),De?.addEventListener("input",s=>{ce=s.currentTarget.value,ot=!0,F();const i=e.querySelector("[data-dep-canvas-search]");i&&(i.focus(),i.setSelectionRange(ce.length,ce.length))}),e.querySelector("[data-toggle-hud-pool]")?.addEventListener("click",()=>{ot=!ot,F()}),e.querySelector("[data-close-hud-pool]")?.addEventListener("click",()=>{ot=!1,F();const s=e.querySelector("[data-compact-search]");(s?.getClientRects().length?s:e.querySelector("[data-toggle-hud-pool]"))?.focus()}),e.querySelectorAll("[data-dev-filter]").forEach(s=>{s.addEventListener("click",()=>{Ve=s.dataset.devFilter??"all",F()})}),e.querySelectorAll("[data-brush]").forEach(s=>{s.addEventListener("click",()=>{Z=s.dataset.brush??"device",F()})}),e.querySelectorAll("[data-dep-zoom]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.depZoom;i==="in"?Rt=Math.min(2.6,Number((Rt+.2).toFixed(2))):i==="out"?Rt=Math.max(.6,Number((Rt-.2).toFixed(2))):(Rt=1,Ut=0,Bt=0),wn()})});const ct=e.querySelector('[data-role="dep-stage"]');if(ct&&!xt){let s=!1,i=0,d=0,v=0,z=0;ct.addEventListener("pointerdown",de=>{de.target?.closest("button, input, select, .pacom-hud-search-wrap, .dep-canvas-mode-pill, .dep-canvas-toast")||(s=!0,i=de.clientX,d=de.clientY,v=Ut,z=Bt,ct.classList.add("is-panning"),ct.setPointerCapture?.(de.pointerId))}),ct.addEventListener("pointermove",de=>{s&&(Ut=v+(de.clientX-i),Bt=z+(de.clientY-d),wn())});const G=()=>{s&&(s=!1,ct.classList.remove("is-panning"))};ct.addEventListener("pointerup",G),ct.addEventListener("pointercancel",G),ct.addEventListener("wheel",de=>{de.preventDefault();const st=de.deltaY<0?.12:-.12;Rt=Math.max(.6,Math.min(2.6,Number((Rt+st).toFixed(2)))),wn()},{passive:!1}),ct.addEventListener("dblclick",de=>{de.target?.closest("button")||(Rt=1,Ut=0,Bt=0,wn())})}e.querySelectorAll("[data-drag-pin]").forEach(s=>{s.addEventListener("pointerdown",i=>{if(i.button!==0||xt||Z!=="device"||!l.scope.canEditDeployment)return;const d=e.querySelector('[data-role="deploy-plan"]');if(!d)return;const v=s.dataset.dragPin,z=s.style.left,G=s.style.top,de=i.clientX,st=i.clientY;let at=!1,pt=.5,it=.5;const It=Gt=>{const $a=Math.hypot(Gt.clientX-de,Gt.clientY-st);if(!at&&$a<5)return;at=!0,s.classList.add("is-dragging");const Da=d.getBoundingClientRect();pt=Math.max(.02,Math.min(.98,(Gt.clientX-Da.left)/Da.width)),it=Math.max(.02,Math.min(.98,(Gt.clientY-Da.top)/Da.height)),s.style.left=`${(pt*100).toFixed(2)}%`,s.style.top=`${(it*100).toFixed(2)}%`},Zt=()=>{window.removeEventListener("pointermove",It),window.removeEventListener("pointerup",xo),window.removeEventListener("pointercancel",da),s.classList.remove("is-dragging")},da=()=>{Zt(),s.style.left=z,s.style.top=G},xo=async()=>{if(Zt(),!at)return;V=!0,window.setTimeout(()=>{V=!1},120);const Gt=ee.find($a=>$a.id===v);if(Gt){if(Gt.planPoint&&Math.abs(Gt.planPoint.x-pt)<.001&&Math.abs(Gt.planPoint.y-it)<.001){s.style.left=z,s.style.top=G;return}try{const $a=C.floors.find(Da=>Da.id===x)?.plan?.planVersion??1;await t.updateDevicePlanPoint({deviceId:Gt.id,floorId:x,planVersion:$a,x:pt,y:it,expectedVersion:Gt.version}),Lt(`已拖拽微调「${Gt.name}」坐标（硬件绑定与物理复核保持不变）。`),await mt(),F()}catch($a){s.style.left=z,s.style.top=G,dt($a),F()}}};window.addEventListener("pointermove",It),window.addEventListener("pointerup",xo),window.addEventListener("pointercancel",da)})}),e.querySelector("[data-list-search]")?.addEventListener("input",s=>{St=s.currentTarget.value,F();const i=e.querySelector("[data-list-search]");i&&(i.focus(),i.setSelectionRange(St.length,St.length))}),e.querySelector("[data-list-filter]")?.addEventListener("change",s=>{Vt=s.currentTarget.value??"all",F()}),e.querySelector("[data-list-cat-filter]")?.addEventListener("change",s=>{Ga=s.currentTarget.value??"all",F()}),e.querySelector("[data-clear-list-filter]")?.addEventListener("click",()=>{St="",Vt="all",Ga="all",F()}),e.querySelectorAll("[data-refresh-dep]").forEach(s=>{s.addEventListener("click",async()=>{await $t(),e.querySelector("[data-refresh-dep]")?.focus({preventScroll:!0})})}),e.querySelector("[data-create-dev]")?.addEventListener("submit",async s=>{if(s.preventDefault(),!t.createDeploymentDevice)return;const i=new FormData(s.currentTarget),d=String(i.get("devName")??"").trim(),v=String(i.get("devPreset")??"sensor"),z=String(i.get("devZone")??"")||null,G=eo.find(de=>de.key===v)??eo[0];if(!(!d||!x))try{const de=await t.createDeploymentDevice({projectId:le,buildingId:fe,floorId:x,logicalZoneId:z,name:d,category:G.category,defaultProxy:G.defaultProxy,defaultRelay:G.defaultRelay});He(),Ue=de.id,Ye=!0,ke="binding",Ft=!1;const st=!!C.floors.find(at=>at.id===x)?.plan;xt=y==="device_marking"&&st,!st&&y==="device_marking"&&(ot=!0),Lt(xt?`已新增「${d}」（待入网 ｜ 未标记），请点击平面图落点。`:`已新增「${d}」（待入网 ｜ 未标记，${G.hint}）。`),await mt(),Ot(ee.find(at=>at.id===de.id)),F()}catch(de){j=qt(de),F()}}),e.querySelectorAll("[data-pick-dev]").forEach(s=>{s.addEventListener("click",i=>{if(i.stopPropagation(),V)return;Ue=s.dataset.pickDev??null,Ye=!0,ke="binding",Ft=!1;const d=ee.find(v=>v.id===Ue);Ot(d),F()})}),e.querySelectorAll("[data-open-dev-drawer]").forEach(s=>{s.addEventListener("click",i=>{if(i.target?.closest("button"))return;Ue=s.dataset.openDevDrawer??null,Ye=!0,ke="binding",Ft=!1;const d=ee.find(v=>v.id===Ue);Ot(d),F()})}),e.querySelectorAll("[data-open-dev-params]").forEach(s=>{s.addEventListener("click",i=>{i.stopPropagation(),Zn="more",Ue=s.dataset.openDevParams??null,Ye=!0,ke="params",Ft=!1;const d=ee.find(v=>v.id===Ue);Ot(d),F()})}),e.querySelectorAll("[data-quick-verify-dev]").forEach(s=>{s.addEventListener("click",async i=>{i.stopPropagation();const d=ee.find(v=>v.id===s.dataset.quickVerifyDev);if(!(!d||!d.hardwareBinding))try{await t.updateDeviceHardwareBinding({deviceId:d.id,gatewayId:d.hardwareBinding.gatewayId,protocol:d.hardwareBinding.protocol,networkAddress:d.hardwareBinding.networkAddress,portOrChannel:d.hardwareBinding.portOrChannel,modbusUnitId:d.hardwareBinding.modbusUnitId,physicalInstalled:!0,expectedVersion:d.version}),nt=`已完成「${d.name}」现场物理安装一键复核。`,await mt(),Ue===d.id&&Ot(ee.find(v=>v.id===d.id)),F()}catch(v){dt(v),F()}})}),e.querySelectorAll("[data-toggle-edit-dev-meta]").forEach(s=>{s.addEventListener("click",()=>{Ft=!Ft,F()})}),e.querySelector("[data-save-dev-meta]")?.addEventListener("submit",async s=>{if(s.preventDefault(),!t.updateDeploymentDevice)return;const i=s.currentTarget,d=i.dataset.saveDevMeta,v=new FormData(i),z=String(v.get("editDevName")??"").trim(),G=String(v.get("editDevZone")??"")||null;if(z)try{await t.updateDeploymentDevice(d,{name:z,logicalZoneId:G}),Ft=!1,nt=`已更新设备基础信息「${z}」。`,await mt(),F()}catch(de){dt(de),F()}}),e.querySelector("[data-del-dev]")?.addEventListener("click",s=>{const i=s.currentTarget.dataset.delDev,d=ee.find(v=>v.id===i);!i||!d||(He(),Tt={title:`删除设备「${d.name}」`,body:"将同步移除该设备的平面坐标、硬件绑定、关联灯点及分组成员引用，此操作不可撤销。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_device",deviceId:i}},F())}),e.querySelector("[data-open-plan-swap-review]")?.addEventListener("click",s=>{const i=s.currentTarget.dataset.openPlanSwapReview??x;He(),hn=i,F()}),e.querySelector("[data-clear-plan-alert]")?.addEventListener("click",async s=>{const i=s.currentTarget.dataset.clearPlanAlert;if(!(!i||!t.clearPlanChangeAlert))try{const d=ve[i];if(!d||i!==x)return;await t.clearPlanChangeAlert(i,{expectedPlanVersion:d.currentVersion,devices:ee.filter(v=>v.floorId===i&&v.planPoint).map(v=>({deviceId:v.id,version:v.version})),lightMarkers:ge.filter(v=>v.floorId===i).map(({id:v,x:z,y:G})=>({id:v,x:z,y:G}))}),await mt(),delete ve[i],He(),Lt("已确认换图后的设备点位无误，请前往「交付验收」重新执行全层自检后方可冻结新版本。"),F()}catch(d){dt(d),F()}}),e.querySelectorAll("[data-drawer-tab]").forEach(s=>{s.addEventListener("click",()=>{ke=s.dataset.drawerTab??"binding",F()})}),e.querySelector("[data-close-sel]")?.addEventListener("click",wo),e.querySelectorAll("[data-toggle-place]").forEach(s=>{s.addEventListener("click",()=>{y!=="device_marking"?(y="device_marking",xt=!0):xt=!xt,F()})}),e.querySelectorAll("[data-binding-field]").forEach(s=>{const i=()=>{const d=ee.find(z=>z.id===Ue);if(!d||((!ze||ze.deviceId!==d.id)&&Ot(d),!ze))return;const v=s.dataset.bindingField;if(v==="protocol"?ze.protocol=s.value:v==="gatewayId"?ze.gatewayId=s.value:v==="networkAddress"?ze.networkAddress=s.value:v==="portOrChannel"?ze.portOrChannel=s.value:v==="modbusUnitId"&&(ze.modbusUnitId=s.value),v==="protocol"){const z=e.querySelector("[data-modbus-unit]");z&&(z.hidden=!s.value.startsWith("modbus_"))}bt.set(d.id,{draft:{...ze},version:bt.get(d.id)?.version??d.version})};s.addEventListener("input",i),s.addEventListener("change",i)}),e.querySelector("[data-toggle-phys]")?.addEventListener("click",()=>{const s=ee.find(i=>i.id===Ue);s&&((!ze||ze.deviceId!==s.id)&&Ot(s),ze&&(ze.physicalInstalled=!ze.physicalInstalled,bt.set(s.id,{draft:{...ze},version:bt.get(s.id)?.version??s.version})),F())}),e.querySelectorAll("[data-ping-dev]").forEach(s=>{s.addEventListener("click",i=>{i.stopPropagation();const d=ee.find(v=>v.id===s.dataset.pingDev);d&&qa("identify",d.id,[d.id],d.floorId)})}),e.querySelector("[data-add-light-marker]")?.addEventListener("click",async s=>{if(!t.addLightMarker)return;const i=s.currentTarget.dataset.addLightMarker,d=ge.filter(v=>v.deviceId===i).length+1;try{await t.addLightMarker({deviceId:i,floorId:x,channel:`回路 ${d}`,label:`照明点位 ${d}`,x:Math.min(.86,.35+d*.1),y:.42}),Z="light_marker",Lt(`已新增「回路 ${d}」可视化灯点。`),await mt(),F()}catch(v){dt(v),F()}}),e.querySelectorAll("[data-del-light-marker]").forEach(s=>{s.addEventListener("click",async()=>{if(!t.deleteLightMarker)return;const i=s.dataset.delLightMarker;if(i)try{await t.deleteLightMarker(i),await mt(),F()}catch(d){dt(d),F()}})}),e.querySelectorAll("[data-toggle-mesh-role]").forEach(s=>{s.addEventListener("click",async()=>{if(!t.updateMeshRole)return;const i=s.dataset.meshDev,d=s.dataset.toggleMeshRole,v=ue[i]??{proxy:!1,relay:!1,meshUuid:es(x)};try{await t.updateMeshRole(i,x,{[d]:!v[d]}),T?.floorId===x&&(T=null),Lt(`已更新节点 ${d.toUpperCase()} 状态，请前往「设备网络」重新同步边缘。`),await mt(),F()}catch(z){dt(z),F()}})}),e.querySelector('[data-role="deploy-plan"]')?.addEventListener("click",async s=>{if(V)return;const i=ee.find(G=>G.id===Ue),d=s.currentTarget.getBoundingClientRect(),v=Math.max(.02,Math.min(.98,(s.clientX-d.left)/d.width)),z=Math.max(.02,Math.min(.98,(s.clientY-d.top)/d.height));if(xt&&i){try{const G=C.floors.find(de=>de.id===x)?.plan?.planVersion??1;await t.updateDevicePlanPoint({deviceId:i.id,floorId:x,planVersion:G,x:v,y:z,expectedVersion:i.version}),xt=!1,Lt(`已更新「${i.name}」图上坐标（硬件绑定与物理复核保持不变）。`),await mt(),F()}catch(G){dt(G),F()}return}if(Z==="light_marker"&&i?.category==="lighting"&&l.scope.canEditDeployment&&t.addLightMarker){const G=ge.filter(de=>de.deviceId===i.id).length+1;try{await t.addLightMarker({deviceId:i.id,floorId:x,channel:`回路 ${G}`,label:`灯点 ${G}`,x:Number(v.toFixed(4)),y:Number(z.toFixed(4))}),Lt(`已为「${i.name}」布置「回路 ${G}」可视化灯点。`),await mt(),F()}catch(de){dt(de),F()}}}),e.querySelector("[data-discard-binding]")?.addEventListener("click",async()=>{const s=Ue;s&&(bt.delete(s),await mt(),Ot(ee.find(i=>i.id===s)),F(),e.querySelector('[data-binding-field="networkAddress"]')?.focus())}),e.querySelector('[data-role="binding-form"]')?.addEventListener("submit",async s=>{s.preventDefault();const i=ee.find(de=>de.id===Ue);if(!i)return;const d=new FormData(s.currentTarget),v=String(d.get("gatewayId")??"").trim(),z=String(d.get("networkAddress")??"").trim(),G=String(d.get("portOrChannel")??"").trim();if(i.category!=="gateway"&&!v){Ct="请先为本层登记并选择所属上游网关，再保存硬件绑定。",F();return}if(!z){Ct="请填写设备网络地址或通信主题后再保存硬件绑定。",F();return}try{await t.updateDeviceHardwareBinding({deviceId:i.id,gatewayId:i.category==="gateway"?i.id:v,protocol:String(d.get("protocol")),networkAddress:z,portOrChannel:G,modbusUnitId:String(d.get("protocol")).startsWith("modbus_")&&d.get("modbusUnitId")?Number(d.get("modbusUnitId")):void 0,physicalInstalled:ze?.deviceId===i.id?ze.physicalInstalled:i.physicalInstalled,expectedVersion:bt.get(i.id)?.version??i.version}),bt.delete(i.id),Ct="",T?.floorId===x&&(T=null),Lt(`已保存「${i.name}」硬件绑定与物理复核状态。`),await mt(),Ue===i.id&&Ot(ee.find(de=>de.id===i.id)),F()}catch(de){dt(de),F()}}),e.querySelector("[data-save-dev-params]")?.addEventListener("submit",async s=>{if(s.preventDefault(),!t.saveDeviceParams)return;const i=s.currentTarget,d=i.dataset.saveDevParams,v=i.dataset.devCat??"sensor",z=new FormData(i),G=Re.get(d)??{offDelayMin:15,restoreMin:30,luxOn:280,luxOff:450,coolMinC:22,heatMaxC:26,unoccupiedDelayMin:20,minCycleMin:5,heartbeatSec:30,offlineHoldMin:120,cacheFlushSec:60,pollSec:15,ctRatio:1,demandWindowMin:15},de={...G};v==="hvac"?(de.coolMinC=Number(z.get("coolMinC")??G.coolMinC??22),de.heatMaxC=Number(z.get("heatMaxC")??G.heatMaxC??26),de.unoccupiedDelayMin=Number(z.get("unoccupiedDelayMin")??G.unoccupiedDelayMin??20),de.minCycleMin=Number(z.get("minCycleMin")??G.minCycleMin??5)):v==="gateway"?(de.heartbeatSec=Number(z.get("heartbeatSec")??G.heartbeatSec??30),de.offlineHoldMin=Number(z.get("offlineHoldMin")??G.offlineHoldMin??120),de.cacheFlushSec=Number(z.get("cacheFlushSec")??G.cacheFlushSec??60)):v==="meter"?(de.pollSec=Number(z.get("pollSec")??G.pollSec??15),de.ctRatio=Number(z.get("ctRatio")??G.ctRatio??1),de.demandWindowMin=Number(z.get("demandWindowMin")??G.demandWindowMin??15)):(de.offDelayMin=Number(z.get("offDelayMin")??G.offDelayMin),de.restoreMin=Number(z.get("restoreMin")??G.restoreMin),de.luxOn=Number(z.get("luxOn")??G.luxOn),de.luxOff=Number(z.get("luxOff")??G.luxOff));try{await t.saveDeviceParams(d,x,de),T?.floorId===x&&(T=null),Lt("已保存设备自治参数；原自检凭证已自动失效，请前往「设备网络」重新同步并复检后方可冻结。"),await mt(),F()}catch(st){dt(st),F()}}),e.querySelector("[data-ftt-test]")?.addEventListener("click",()=>{const s=ee.find(i=>i.id===Ue);s&&fo(s)}),e.querySelectorAll("[data-ftt-dev]").forEach(s=>{s.addEventListener("click",i=>{i.stopPropagation();const d=ee.find(v=>v.id===s.dataset.fttDev);d&&fo(d)})}),e.querySelectorAll("[data-batch-ftt]").forEach(s=>{s.addEventListener("click",()=>void go(x))}),e.querySelectorAll("[data-floor-ftt]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.floorFtt;i&&go(i)})}),e.querySelector("[data-dismiss-ftt]")?.addEventListener("click",()=>{T=null,F()}),e.querySelectorAll("[data-export-inv]").forEach(s=>{s.addEventListener("click",()=>ys())}),e.querySelector("[data-group-select-ls]")?.addEventListener("click",()=>{if(!Et)return;const s=ee.filter(d=>ga(d)&&(d.category==="lighting"||d.category==="sensor")).map(d=>d.id),i=new Set([...Et.draftMemberIds,...s]);Et.draftMemberIds=Array.from(i),j="",F()}),e.querySelector("[data-save-group]")?.addEventListener("submit",async s=>{if(s.preventDefault(),!t.upsertDeviceGroup)return;const i=s.currentTarget,d=i.dataset.saveGroup||void 0,v=new FormData(i),z=String(v.get("gName")??"").trim(),G=v.get("gTrack")??"mesh_auto",de=String(v.get("gType")??"灯光联动组"),st=Array.from(new Set(v.getAll("gMemberIds").map(pt=>String(pt)).filter(Boolean)));if(!z)return;const at=st.map(pt=>ee.find(it=>it.id===pt)).filter(pt=>!!(pt&&pt.category!=="gateway"));if(G==="mesh_auto"&&de.includes("灯")&&!at.some(pt=>pt.category==="lighting")){j="端侧灯光联动组至少需勾选 1 台照明执行设备（驱动器 / 开关面板），不可创建仅含网关或传感器的空壳组；可点击上方「一键勾选本层照明与传感」。",F();return}if(at.length===0){j="请至少选择 1 台受控末端或传感器设备，不可创建空壳分组。",F();return}try{await t.upsertDeviceGroup({id:d,track:G,groupType:de,name:z,floorId:x,includesAdapter:G==="mesh_auto",deviceIds:st}),He(),Lt(`${d?"已更新":"已新建"}${G==="mesh_auto"?"端侧蓝牙 Mesh 自治组":"云端业务分组"}「${z}」（${st.length} 台成员）。`),await mt(),F()}catch(pt){j=qt(pt),F()}}),e.querySelectorAll("[data-del-group]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.delGroup,d=Me.find(v=>v.id===i);!i||!d||(He(),Tt={title:`删除设备分组「${d.name}」`,body:"删除分组不会移除成员设备，但会解除该群组的批量联动配置。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_group",groupId:i}},F())})}),e.querySelectorAll("[data-test-group]").forEach(s=>{s.addEventListener("click",()=>{const i=Me.find(v=>v.id===s.dataset.testGroup);if(!i)return;const d=ee.filter(v=>i.deviceIds.includes(v.id)&&v.category!=="gateway");d.length&&qa("group_test",i.id,d.map(v=>v.id),x)})}),e.querySelector("[data-run-mesh-check]")?.addEventListener("click",()=>hs()),e.querySelector("[data-clear-mesh-findings]")?.addEventListener("click",()=>{Ka=[],F()}),e.querySelector("[data-sync-edge]")?.addEventListener("click",async()=>{if(!t.syncEdgeGateway||!x){dt("当前未选中可同步的楼层或后端同步接口未就绪。"),F();return}const s=xe.version,i=xe.dirty;try{const d=await t.syncEdgeGateway(x);xe=d,Be[x]=d,!i&&d.version===s?Lt(`本层已是最新边缘基线 v${d.version}（无新增配置变更），已重新校验网关连通。`):(delete Ce[x],T?.floorId===x&&(T=null),Lt(`已将本层配置下发至边缘网关（基线 v${d.version}）；请前往「交付验收」执行新版本全层自检后方可冻结。`)),F()}catch(d){dt(d,{label:"前往设备标记绑定网关 →",nav:"device_marking"}),F()}}),e.querySelectorAll("[data-topo-mode]").forEach(s=>{s.addEventListener("click",()=>{mn=s.dataset.topoMode??"mesh",F()})}),e.querySelectorAll("[data-inventory-view]").forEach(s=>{s.onclick=()=>{_t=s.dataset.inventoryView==="topology"?"topology":"list",F(),e.querySelector(`[data-inventory-view="${_t}"]`)?.focus()}});const Nt=e.querySelector("[data-group-search]");Nt?.addEventListener("input",()=>{Qt=Nt.value,F(),e.querySelector("[data-group-search]")?.focus()}),e.querySelectorAll("[data-select-group]").forEach(s=>{s.onclick=()=>{va=s.dataset.selectGroup??null,F(),e.querySelector(`[data-select-group="${CSS.escape(va??"")}"]`)?.focus()}}),e.querySelectorAll("[data-view-binding]").forEach(s=>{s.onclick=()=>{Zn="binding",Ue=s.dataset.viewBinding??null,Ye=!0,ke="binding",Ot(ee.find(i=>i.id===Ue)),F()}});async function ft(s,i){const d=[...Se.values()].flat().find(G=>G.id===s);if(!d||!l.scope.allowedFloorIds.includes(d.floorId))return;const v=b,z=y;y=i,Xt(d.floorId),await mt(),!(x!==d.floorId||!ee.some(G=>G.id===s))&&(Ue=s,Ye=!0,ke="binding",L={nav:z,label:on[z].title,scope:v,deviceId:s},Ot(d),F(),e.querySelector('[data-drawer-tab="binding"]')?.focus({preventScroll:!0}))}e.querySelectorAll("[data-open-scoped-device]").forEach(s=>{s.onclick=()=>{ft(s.dataset.openScopedDevice,"device_list")}}),e.querySelectorAll("[data-topo-jump]").forEach(s=>{s.addEventListener("click",()=>{if(b.level!=="floor"){ft(s.dataset.topoJump,"device_marking");return}Ue=s.dataset.topoJump??null,Ye=!0,ke="binding",Ft=!1,L={nav:y,label:on[y].title},y="device_marking";const i=ee.find(d=>d.id===Ue);Ot(i),F()})}),e.querySelector("[data-retry-connections]")?.addEventListener("click",async s=>{s.currentTarget.disabled=!0,await ha(),F(),(e.querySelector("[data-retry-connections]")??e.querySelector("[data-conn-status-filter]"))?.focus()}),e.querySelector("[data-inspect-connection]")?.addEventListener("click",s=>{rt=s.currentTarget.dataset.inspectConnection??null,aa="attention",Ht="",F(),rt&&e.querySelector(`[data-select-topo-conn="${CSS.escape(rt)}"],[data-expand-conn="${CSS.escape(rt)}"]`)?.focus()}),e.querySelector("[data-toggle-conn-more]")?.addEventListener("click",s=>{s.stopPropagation(),Pt=!Pt,zt=null,F()}),e.querySelectorAll("[data-toggle-conn-row-menu]").forEach(s=>{s.addEventListener("click",i=>{i.stopPropagation();const d=s.dataset.toggleConnRowMenu??null;zt=zt===d?null:d,Pt=!1,F()})}),e.querySelectorAll("[data-select-topo-conn]").forEach(s=>{s.addEventListener("click",()=>{rt=s.dataset.selectTopoConn??null,F()})}),e.querySelectorAll("[data-conn-jump-dev]").forEach(s=>{s.addEventListener("click",async()=>{const i=s.dataset.connJumpDev??null,d=s.dataset.connJumpFloor??"",v=b;d&&Xt(d),Ue=i,Ye=!0,ke="binding",L={nav:"connections",label:"系统接入",scope:v},y="device_list",await mt(),Ot(ee.find(z=>z.id===i)),F()})}),e.querySelector("[data-req-restart-edge]")?.addEventListener("click",()=>{Pt=!1,He(),Tt={title:"确认重启边缘服务",body:"重启将导致当前项目边缘网关通信短暂中断约 5 秒，正在进行的实时采集将自动重连。确认执行重启吗？",confirmLabel:"确认重启",danger:!0,action:{kind:"restart_edge",projectId:le}},F()}),e.querySelectorAll("[data-conn-view]").forEach(s=>{s.addEventListener("click",()=>{fn=s.dataset.connView??"list",F()})}),e.querySelector("[data-conn-search]")?.addEventListener("input",s=>{Ht=s.currentTarget.value,F();const i=e.querySelector("[data-conn-search]");i&&(i.focus(),i.setSelectionRange(Ht.length,Ht.length))}),e.querySelector("[data-conn-status-filter]")?.addEventListener("change",s=>{aa=s.currentTarget.value??"all",F()}),e.querySelector("[data-conn-project]")?.addEventListener("change",s=>{const i=s.currentTarget.value,d=e.querySelector("[data-save-conn]"),v=new FormData(d);Ma={projectId:i,buildingId:"",floorId:"",name:String(v.get("cName")??""),protocol:String(v.get("cProto")??"bacnet_ip"),endpoint:String(v.get("cEndpoint")??"")},F(),e.querySelector("[data-conn-project]")?.focus()}),e.querySelector("[data-conn-bld-select]")?.addEventListener("change",s=>{const i=s.currentTarget.value,d=e.querySelector('[data-save-conn] select[name="cFloor"]');if(!d)return;if(!i){d.disabled=!0,d.innerHTML='<option value="">全项目不限楼层</option>';return}d.disabled=!1;const v=Yt(i);d.innerHTML=`<option value="">整栋 / 不限楼层</option>${v.map(z=>`<option value="${a(z.id)}">${a(z.name)}</option>`).join("")}`}),e.querySelector("[data-save-conn]")?.addEventListener("submit",async s=>{if(s.preventDefault(),!t.upsertConnection)return;const i=s.currentTarget,d=i.dataset.saveConn||void 0,v=new FormData(i),z=String(v.get("cName")??"").trim(),G=String(v.get("cProto")??"bacnet_ip"),de=String(v.get("cEndpoint")??"").trim(),st=String(v.get("cBuilding")??"").trim(),at=String(v.get("cFloor")??"").trim(),pt=re.find(it=>it.id===d)?.projectId??String(v.get("cProject")??Ma?.projectId??"");if(Ma={projectId:pt,name:z,buildingId:st,floorId:at,protocol:G,endpoint:de},!z||!de||!C.projects.some(it=>it.id===pt)||st&&!C.buildings.some(it=>it.id===st&&it.projectId===pt)||at&&!C.floors.some(it=>it.id===at&&it.buildingId===st)){j="请选择有效的项目和服务范围。",F();return}try{const it=await t.upsertConnection({id:d,projectId:pt,buildingId:st,floorId:at,name:z,protocol:G,endpoint:de});He(),Ct="";const It=Ra([it],b,l.scope).length>0;if(nt=`已保存通道「${z}」。${Dn[it.status]?.label??""}`,It)Ht="",aa="all",rt=it.id;else{const Zt=[C.projects.find(da=>da.id===it.projectId)?.name,C.buildings.find(da=>da.id===it.buildingId)?.name,C.floors.find(da=>da.id===it.floorId)?.name].filter(Boolean).join(" / ");nt+=` · 归属 ${Zt}，超出当前查看范围。`}await ha(),F(),It&&e.querySelector(`[data-expand-conn="${CSS.escape(it.id)}"],[data-select-topo-conn="${CSS.escape(it.id)}"]`)?.focus()}catch(it){j=qt(it),F(),e.querySelector('[data-save-conn] input[name="cEndpoint"]')?.focus()}}),e.querySelectorAll("[data-del-conn]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.delConn,d=re.find(v=>v.id===i);!i||!d||(He(),zt=null,Tt={title:`删除接入通道「${d.name}」`,body:`删除后将停止对端点 ${d.endpoint} 的数据采集与控制下发，此操作不可撤销。确认删除吗？`,confirmLabel:"确认删除",danger:!0,action:{kind:"delete_connection",connectionId:i}},F())})}),e.querySelectorAll("[data-expand-conn]").forEach(s=>{s.addEventListener("click",()=>{const i=s.dataset.expandConn??null;rt=rt===i?null:i,F()})}),e.querySelectorAll("[data-ping-conn]").forEach(s=>{s.addEventListener("click",()=>{const i=re.find(d=>d.id===s.dataset.pingConn);i&&qa("connection_probe",i.id,[],i.floorId||void 0)})}),e.querySelectorAll("[data-copy-endpoint]").forEach(s=>{s.addEventListener("click",async()=>{const i=s.dataset.endpointVal??"",d=s.dataset.copyEndpoint??null;zt=null;try{await navigator.clipboard.writeText(i),Ya=d,nt=`已复制接入端点：${i}`,F(),window.setTimeout(()=>{Ya=null,F()},1600)}catch{}})}),e.querySelectorAll("[data-acc-filter]").forEach(s=>{s.addEventListener("click",()=>{J=s.dataset.accFilter??"all",F()})}),e.querySelectorAll("[data-toggle-defer-floor]").forEach(s=>{s.addEventListener("click",async()=>{const i=s.dataset.toggleDeferFloor,d=s.dataset.deferNext==="1";if(!(!i||!t.toggleFloorDeferred))try{const v=await t.toggleFloorDeferred(i,d);Te=new Set(v);const z=C.floors.find(G=>G.id===i)?.name??i;nt=d?`已将「${z}」标为本期不纳入（预留），不再计入缺项与同步分母。`:`已将「${z}」恢复纳入本期交付范围。`,F()}catch(v){dt(v),F()}})}),e.querySelectorAll("[data-open-snapshot]").forEach(s=>{s.addEventListener("click",async()=>{const i=s.dataset.openSnapshot,d=k.find(z=>z.id===i);if(!i||!d)return;He();const v=t.getDeliverySnapshotMeta?await t.getDeliverySnapshotMeta(i).catch(()=>null):null;if(v)At={batch:d,meta:v};else{const z=C.floors.find(G=>G.id===d.floorId)?.name??d.floorId;At={batch:d,meta:{batchId:d.id,floorId:d.floorId,floorName:z,snapshotSource:"legacy_missing",planVersion:0,edgeSyncVersion:0,configSignature:"",fttPassedAt:null,devices:[]}}}F()})}),e.querySelector("[data-sign-off-delivery]")?.addEventListener("submit",async s=>{if(s.preventDefault(),!t.signOffDeliveryBatch||!l.scope.canReceiveDelivery)return;const i=s.currentTarget,d=i.dataset.signOffDelivery,v=new FormData(i),z=String(v.get("signRecipient")??"").trim(),G=String(v.get("signNote")??"").trim();if(!z){j="请填写接收方签收人姓名与部门后再确认签收。",F();return}try{const de=At?.meta;if(!de||de.batchId!==d||!de.configSignature||!At||!Na(ea(),At.batch,de).canSignOff)throw new Error("签收证据或授权已变化，请重新核对当前基线");const st=await t.signOffDeliveryBatch(d,z,G,de.configSignature);await Jt();const at=t.getDeliverySnapshotMeta?await t.getDeliverySnapshotMeta(d).catch(()=>null):null;at&&(At={batch:st,meta:at}),j="",Lt(`交付基线 ${st.versionTag} 已由「${z}」正式签收交付（状态：已交付）。`),F()}catch(de){j=qt(de),F()}}),e.querySelector("[data-open-reject-form]")?.addEventListener("click",()=>{Aa=!Aa,j="",F(),Aa&&e.querySelector("[data-reject-reason-input]")?.focus()}),e.querySelector("[data-cancel-reject-form]")?.addEventListener("click",()=>{Aa=!1,an="",j="",F()}),e.querySelector("[data-reject-reason-input]")?.addEventListener("input",s=>{an=s.currentTarget.value}),e.querySelector("[data-confirm-reject-delivery]")?.addEventListener("submit",async s=>{if(s.preventDefault(),!t.rejectDeliveryBatch||!l.scope.canReceiveDelivery)return;const i=s.currentTarget,d=i.dataset.confirmRejectDelivery,v=String(new FormData(i).get("rejectReason")??"").trim();if(an=v,!v){j="请填写具体退回整改原因后再确认退回。",F(),e.querySelector("[data-reject-reason-input]")?.focus();return}try{if(!At||At.batch.id!==d||At.batch.status!=="frozen")throw new Error("交付批次状态已变化，请重新打开快照后再退回");if(i.inert)return;i.inert=!0;const z=At.batch,G=At.meta?.configSignature;if(!G)throw new Error("缺少冻结版本，请刷新交付记录。");const de=await t.rejectDeliveryBatch(d,v,G);if(de.id!==z.id||de.floorId!==z.floorId||de.projectId!==z.projectId||de.versionTag!==z.versionTag||de.status!=="draft")throw new Error("未收到当前批次的退回状态。");if(At?.batch.id!==d||!i.isConnected)return;await Jt(),He(),Lt(`基线 ${de.versionTag} 已退回整改（原因：${v}）。`),F()}catch(z){j=qt(z),F()}}),e.querySelector("[data-export-snapshot]")?.addEventListener("click",()=>{At&&ws(At.batch,At.meta)}),e.querySelectorAll("[data-progress-view]").forEach(s=>s.onclick=()=>{_=s.dataset.progressView==="history"?"history":"checks",F(),e.querySelector(`[data-progress-view="${_}"]`)?.focus({preventScroll:!0})}),e.querySelectorAll("[data-matrix-nav]").forEach(s=>{s.addEventListener("click",async()=>{const i=s.dataset.matrixFloor,d=s.dataset.matrixNav??"device_marking",v=s.dataset.matrixOffline==="1",z=b;y=d,i&&Xt(i),L={nav:"acceptance",label:"配置进度",scope:z,deviceId:s.dataset.matrixDevice,floorId:i},Ue=s.dataset.matrixDevice||null,Ye=!!Ue,Ue&&(ke="binding"),d==="project_config"&&(I=i?"floor":"overview"),d==="device_list"&&v&&(Vt="offline"),await mt(),F()})}),e.querySelector("[data-submit-stage-snapshot]")?.addEventListener("click",async s=>{if(!t.saveDeliveryStageSnapshot)return;const i=s.currentTarget.dataset.submitStageSnapshot||bn;if(!i)return;const d=e.querySelector("[data-confirm-freeze]"),v=d?String(new FormData(d).get("freezeNote")??"").trim():"";try{const z=await t.saveDeliveryStageSnapshot(i,v||"阶段性施工留档");He(),Ct="",nt=`已保存阶段留档 ${z.versionTag}（已核验 ${z.verifiedCount}/${z.deviceCount} 台，状态：阶段留档）。`,await Jt(),await mt(),F()}catch(z){j=qt(z),F()}}),e.querySelector("[data-confirm-freeze]")?.addEventListener("submit",async s=>{s.preventDefault();const i=s.currentTarget,d=i.dataset.confirmFreeze||bn||x;if(!d)return;const v=new FormData(i),z=String(v.get("freezeNote")??"").trim();try{const G=K[d];if(!G||!Ua(ea(),d).readyForFormalFreeze)throw new Error("当前范围或门控已变化，请重新核对");const de=await t.freezeDeliveryBatch(d,z||"全层自检通过，正式交付冻结",G);He(),Lt(`已生成正式交付冻结基线 ${de.versionTag}（核验 ${de.verifiedCount}/${de.deviceCount}），可在下方记录中执行「去签收」。`),await Jt(),await mt(),F()}catch(G){j=qt(G),F()}})}return await $t(),je&&(Ct="该楼层不存在或当前账户无法访问。请从项目配置选择可访问的楼宇。",F()),()=>{ne+=1,yn+=1,Un+=1,document.removeEventListener("keydown",Vn),document.removeEventListener("click",$n),Sn?.(),r.destroy()}}function Rl(e){const t=e.match(/\b((?:FCU|VAV|AHU|PAU|GW|AP|SW|DM)-\d+)\b/i);if(t?.[1])return t[1].toUpperCase();const n=e.replace(/^[A-Z]?\d+F\s*|[A-Z]?RF\s*|[A-Z]?B\d+\s*/i,"").trim()||e.trim();return n.length>8?`${n.slice(0,7)}…`:n}function zn(e,t){const n=e.telemetry[t];return!n||n.stale||e.connectivity!=="online"||n.value===null||typeof n.value=="number"&&!Number.isFinite(n.value)?null:n.value}function ua(e,t){if(t==="device.restore_auto")return e.category==="lighting"||e.category==="hvac";const[n,o]=t.split(".");return e.category===n&&!!(o&&e.telemetry[o]?.writable)}function Po(e){const t=Rl(e.name);if(e.connectivity==="offline")return`${t} 离线`;const n=e.category==="lighting"?"dimming":e.category==="hvac"?"setpoint":"temp",o=zn(e,n);return o!==null?`${t} ${o}${e.telemetry[n]?.unit??(n==="dimming"?"%":"°C")}`:t}const To={gateway:"网关",lighting:"照明",hvac:"暖通空调",sensor:"环境传感",meter:"计量表"},Pl={queued:{text:"已排队",badge:"pacom-badge--neutral"},dispatched:{text:"已下发网关",badge:"pacom-badge--accent"},verified_success:{text:"回读已确认",badge:"pacom-badge--online"},timeout:{text:"回读超时",badge:"pacom-badge--critical"},rejected:{text:"设备拒绝",badge:"pacom-badge--warning"},failed:{text:"执行失败",badge:"pacom-badge--critical"}},Tl=ie("chevron-down",12);function se(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function _o(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面"))return 999;const n=t.match(/(-?\d+)/);if(!n)return 0;const o=Number(n[1]);return t.startsWith("B")?-Math.abs(o):o}async function _l(e,t,n){const o=ta(await t.getSpatialTree(),n.scope),l=n.scope.canControlDevices,p=n.scope.canManageAlarms,r=n.scope.allowedZoneIds?.length?n.scope.allowedZoneIds:null,m=_=>n.scope.allowedFloorIds.includes(_),$=o.floors.filter(_=>m(_.id)),g=r||o.projects.length<=1&&o.buildings.length<=1&&$.length<=1?"floors-only":o.projects.length>1?"multi-project":o.buildings.length>1?"single-project-multi-building":"single-building",u=g==="multi-project",h=g==="multi-project"||g==="single-project-multi-building",w=g!=="floors-only",S=g==="floors-only"&&$.length<=1;let y=Ea(),I="devices",b=!1,c=!1,B="",ae="",te="all",C="all";const ee=new URLSearchParams(window.location.hash.split("?")[1]??""),Se=$.find(_=>_.id===ee.get("floor")),be=o.buildings.find(_=>_.id===(Se?.buildingId??ee.get("building"))),N=o.projects.find(_=>_.id===ee.get("project"));N&&(y={level:"project",projectId:N.id}),be&&(y={level:"building",projectId:be.projectId,buildingId:be.id}),Se&&be&&(y={level:"floor",projectId:be.projectId,buildingId:be.id,floorId:Se.id});const ge=ee.get("device"),ue=ee.get("zone");let we=ge,xe=!!ge,Be="control",Re="",Me=!1,Fe="today",re="devices";const E=t.mode==="demo",k=new Set,W=new Set;let K=[],ve=[],Ce=[],Te=[],Y=null,ne=null,V=null,R=null,U=[],me=0,qe="",lt=!1,ye="",Je="",je=!1,le=0;const fe=new Map,x=new Map;let A=[],X=[];function pe(_){const J=Ke(_,K,A,X);ve=J.alarms,Ce=J.orders}const Q={devices:new Set,alarms:new Set,orders:new Set};function Ee(_,J){const T=Q[_].size;if(!T)return String(J);const j=Ye(y).length;return T>=j?"暂无数据":`${J}（已读 ${j-T}/${j} 层）`}function Ke(_,J,T,j){return lo(_,n.scope,J,T,j)}let _e=1,O=0,P=0,f=null,D=!1;function Z(_,J){const T=ia(_);return T.status==="forbidden"?`当前账号无权查看${J}（403）`:`${J}加载失败：${T.detail}`}function ce(_,J){if(J<=1)return{left:50,top:48};if(J===2)return _===0?{left:56,top:44}:{left:34,top:60};const T=Math.min(3,Math.ceil(Math.sqrt(J))),j=Math.ceil(J/T),L=_%T,H=Math.floor(_/T),oe=T===1?50:20+60/(T-1)*L,he=j===1?48:24+52/(j-1)*H;return{left:Math.round(oe),top:Math.round(he)}}function Qe(){return o.zones.filter(_=>!(y.level==="floor"&&_.floorId!==y.floorId||r&&!r.includes(_.id)))}function Ve(_){return[...o.floors.filter(T=>T.buildingId!==_?!1:g==="floors-only"?n.scope.allowedFloorIds.includes(T.id):!0)].sort((T,j)=>_o(j.name)-_o(T.name))}function ot(_){const J=Ve(_),T=J.filter(H=>H.kind==="above").sort((H,oe)=>H.level-oe.level),j=T.find(H=>!!H.plan),L=T.find(H=>H.level===1)??T[0];return j??L??J.find(H=>!!H.plan)??J[0]??null}function Ye(_){if(_.level==="floor")return $.filter(J=>J.id===_.floorId);if(_.level==="building")return Ve(_.buildingId).filter(J=>m(J.id));if(_.level==="project"){const J=new Set(o.buildings.filter(T=>T.projectId===_.projectId).map(T=>T.id));return $.filter(T=>J.has(T.buildingId))}return $}function ke(_){if(_.level==="all-projects")return"全部项目";const J=o.projects.find(L=>L.id===_.projectId);if(_.level==="project")return J?.name??"当前项目";const T=o.buildings.find(L=>L.id===_.buildingId);if(_.level==="building")return[J?.name,T?.name].filter(Boolean).join(" ")||"当前楼宇";const j=o.floors.find(L=>L.id===_.floorId);return[J?.name,T?.name,j?.name].filter(Boolean).join(" ")||"当前楼层"}function Ue(_){const J=new Set(Ve(_).map(T=>T.id));return ve.some(T=>J.has(T.floorId)&&T.status==="active")}function ze(_){return ve.some(J=>J.floorId===_&&J.status==="active")}function bt(_){const J=o.projects[0];if(!J)return{level:"all-projects"};let T=_;if(T.level==="floor"){const j=T.floorId,L=o.floors.find(oe=>oe.id===j&&m(oe.id)),H=L?o.buildings.find(oe=>oe.id===L.buildingId):null;L&&H?T={level:"floor",projectId:H.projectId,buildingId:H.id,floorId:L.id}:T={level:"all-projects"}}else if(T.level==="building"){const j=T.buildingId,L=o.buildings.find(H=>H.id===j);L?T={level:"building",projectId:L.projectId,buildingId:L.id}:T={level:"all-projects"}}else if(T.level==="project"){const j=T.projectId;o.projects.find(H=>H.id===j)||(T={level:"all-projects"})}if(T.level==="all-projects"&&!u&&(T={level:"project",projectId:J.id}),T.level==="project"&&!h){const j=T.projectId,L=o.buildings.find(H=>H.projectId===j)??o.buildings[0];L&&(T={level:"building",projectId:L.projectId,buildingId:L.id})}if(T.level==="building"&&!w){const j=ot(T.buildingId)??$[0];j&&(T={level:"floor",projectId:o.buildings.find(H=>H.id===j.buildingId)?.projectId??T.projectId,buildingId:j.buildingId,floorId:j.id})}return T}async function Ft(_,J=!1){const T=++me;if(o.projects.length===0){y={level:"all-projects"},Ha(y),K=[],ve=[],Ce=[],Te=[],ne=null,V=null,R=null,U=[],rt();return}const j=bt(_);if(qe="",je=!1,Y=null,fe.clear(),A=[],X=[],ye="",Je="",Object.values(Q).forEach(L=>L.clear()),K=[],ve=[],Ce=[],we=J?ge:null,xe=!1,lt=!0,y=j,Ha(j),ne=null,V=null,R=null,U=[],Te=[],Re="",C=J&&ue?ue:"all",Me=!1,c=!1,b=!1,W.clear(),_e=1,O=0,P=0,f&&(f(),f=null),rt(),y.level==="floor"){const L=y.floorId,[H,oe,he,Ae]=await Promise.allSettled([t.getFloorDevices(L),t.listAlarms(L),t.listWorkOrders(L),t.listFloorDocs?t.listFloorDocs(L):Promise.resolve([])]);if(D||T!==me||y.level!=="floor"||y.floorId!==L)return;H.status==="fulfilled"?(K=Ia(H.value,L,n.scope),qe=L):(K=[],we=null,xe=!1,Q.devices.add(L),ne=Z(H.reason,"该楼层设备")),oe.status==="fulfilled"?A=oe.value:(ve=[],Q.alarms.add(L),V=Z(oe.reason,"该楼层告警")),he.status==="fulfilled"?X=he.value:(Ce=[],Q.orders.add(L),R=Z(he.reason,"该楼层工单")),pe(L),r&&H.status==="rejected"&&(Q.alarms.add(L),Q.orders.add(L)),Te=Ae.status==="fulfilled"?Ae.value:[],Je=Ae.status==="rejected"?Z(Ae.reason,"楼层文档"):"",ne||(K.some(Ze=>Ze.id===we)?J&&ge&&(xe=!0):(we=K[1]?.id??K[0]?.id??null,xe=!1));const $e=()=>!D&&T===me,Pe={device:0,alarm:0,receipt:0};f=t.subscribeFloorEvents(L,async Ze=>{if(!$e())return;const Xe=Ze.type==="control.receipt.updated"?"receipt":Ze.type==="alarm.changed"?"alarm":Ze.type==="telemetry.updated"||Ze.type==="device.connectivity"?"device":null;if(!Xe)return;const yt=Ze.type==="control.receipt.updated"?fe.get(Ze.batchId):void 0;if(Xe==="receipt"&&!yt)return;const Oe=yt?++yt.revision:++Pe[Xe],ut=()=>$e()&&(yt?yt.revision:Pe[Xe])===Oe;try{if(Ze.type==="control.receipt.updated"){const jt=await t.getControlBatch(Ze.batchId);ut()&&yt&&jt.batchId===Ze.batchId&&Ut(jt,yt)}else if(Xe==="device"){const jt=await t.getFloorDevices(L);if(!ut())return;K=Ia(jt,L,n.scope),qe=L,Q.devices.delete(L),ne=null,r&&(V||Q.alarms.delete(L),R||Q.orders.delete(L)),pe(L)}else{const jt=await t.listAlarms(L);if(!ut())return;A=jt,pe(L),Q.alarms.delete(L),V=null}}catch(jt){if(!ut())return;Xe==="device"?(K=[],qe="",xe=!1,r&&(ve=[],Ce=[],Q.alarms.add(L),Q.orders.add(L)),Q.devices.add(L),ne=Z(jt,"该楼层设备")):Xe==="alarm"?(A=[],pe(L),Q.alarms.add(L),V=Z(jt,"该楼层告警")):ye=Z(jt,"控制回执")}ut()&&_t()})}else{xe=!1;const L=Ye(y);if(L.length===0)K=[],ve=[],Ce=[];else{const H=[],oe=[],he=[],Ae=[];for(let $e=0;$e<L.length;$e+=4){const Pe=await Promise.all(L.slice($e,$e+4).map(async Ze=>{const[Xe,yt,Oe]=await Promise.allSettled([t.getFloorDevices(Ze.id),t.listAlarms(Ze.id),t.listWorkOrders(Ze.id)]);return{fl:Ze,dRes:Xe,aRes:yt,wRes:Oe}}));if(T!==me)return;for(const{fl:Ze,dRes:Xe,aRes:yt,wRes:Oe}of Pe){const jt=[o.buildings.find(na=>na.id===Ze.buildingId)?.name??"",Ze.name].filter(Boolean).join(" ")||Ze.id,Mt=Ke(Ze.id,Xe.status==="fulfilled"?Xe.value:[],yt.status==="fulfilled"?yt.value:[],Oe.status==="fulfilled"?Oe.value:[]);r&&Xe.status==="rejected"&&(Q.alarms.add(Ze.id),Q.orders.add(Ze.id)),Xe.status==="fulfilled"?H.push(...Ia(Xe.value,Ze.id,n.scope)):(Q.devices.add(Ze.id),Ae.push(`${jt} 设备：${Z(Xe.reason,"设备")}`)),yt.status==="fulfilled"?oe.push(...Mt.alarms):(Q.alarms.add(Ze.id),Ae.push(`${jt} 告警：${Z(yt.reason,"告警")}`)),Oe.status==="fulfilled"?he.push(...Mt.orders):(Q.orders.add(Ze.id),Ae.push(`${jt} 工单：${Z(Oe.reason,"工单")}`))}}if(T!==me)return;K=H,ve=oe,Ce=he,U=Ae}}lt=!1,rt()}function xt(_){return _?o.zones.find(J=>J.id===_)?.name??_:"未分配逻辑区"}function Rt(){const _=ae.trim().toLowerCase();return K.filter(J=>C!=="all"&&J.logicalZoneId!==C||te!=="all"&&J.category!==te?!1:_?J.name.toLowerCase().includes(_)||J.id.toLowerCase().includes(_)||xt(J.logicalZoneId).toLowerCase().includes(_):!0)}function Ut(_,J){if(y.level!=="floor"||_.floorId!==y.floorId)throw new Error("回执范围不一致，请重新核对。");if(new Set(_.receipts.map(j=>j.deviceId)).size!==_.receipts.length||_.receipts.some(j=>!J.ids.has(j.deviceId)||j.command!==J.command||j.targetValue!==J.value))throw new Error("控制回执与下发对象不一致。");(!Y||(fe.get(Y.batchId)?.sequence??0)<=J.sequence)&&(Y=_);for(const j of _.receipts)j.status!=="verified_success"||!K.some(L=>L.id===j.deviceId)||(x.get(j.deviceId)??0)>J.sequence||(x.set(j.deviceId,J.sequence),j.command==="device.restore_auto"?k.delete(j.deviceId):k.add(j.deviceId))}async function Bt(_,J,T){if(D||je||y.level!=="floor"||qe!==y.floorId||!l||!_.length)return;const j=[...new Set(_)];if(j.map(he=>K.find(Ae=>Ae.floorId===qe&&Ae.id===he)).some(he=>!he||!ua(he,J))){ye="所选设备未全部开放此控制项。",_t();return}const H=me,oe={sequence:++le,ids:new Set(j),command:J,value:T,revision:0};je=!0,ye="正在提交设备控制…",_t();try{const he=await t.dispatchControlBatch({floorId:qe,idempotencyKey:crypto.randomUUID(),targets:j.map(Ae=>({deviceId:Ae,command:J,targetValue:T}))});if(D||H!==me)return;if(!he.batchId)throw new Error("缺少控制批次号。");Ut(he,oe),fe.set(he.batchId,oe),ye=he.receipts.length?"":"已提交，等待逐设备回执。"}catch(he){if(D||H!==me)return;ye=he instanceof Error?`控制未确认：${he.message}`:"控制未确认，请核对设备状态。"}finally{!D&&H===me&&(je=!1,_t())}}function _t(){const _=document.activeElement,J=_?.dataset?.role,T=_&&"selectionStart"in _?_.selectionStart:null,j=_&&"selectionEnd"in _?_.selectionEnd:null,L=e.querySelector(".pacom-list")?.scrollTop??0;rt();const H=e.querySelector(".pacom-list");if(H&&(H.scrollTop=L),J==="search"||J==="space-search"){const oe=e.querySelector(`[data-role="${J}"]`);oe&&(oe.focus(),T!==null&&j!==null&&oe.setSelectionRange(T,j))}}function Qt(){const _=e.querySelector('[data-role="canvas-viewport"]');_&&(_.style.transform=`translate(${O}px, ${P}px) scale(${_e})`);const J=e.querySelector('[data-role="zoom-label"]');J&&(J.textContent=`${Math.round(_e*100)}%`)}function va(_){if(_==="all")return{level:"all-projects"};const J=_.split(":");return J[0]==="project"&&J[1]?{level:"project",projectId:J[1]}:J[0]==="building"&&J[1]&&J[2]?{level:"building",projectId:J[1],buildingId:J[2]}:J[0]==="floor"&&J[1]&&J[2]&&J[3]?{level:"floor",projectId:J[1],buildingId:J[2],floorId:J[3]}:{level:"all-projects"}}function St(_){const J=y;if(J.level==="all-projects"){const T=ae.trim().toLowerCase(),j=o.projects.filter(L=>!T||L.name.toLowerCase().includes(T));return`
        <div class="pacom-hud-sheet-head">
          <strong style="font-size:13px; font-weight:500;">授权园区（${j.length}）</strong>
          <button type="button" class="pacom-drawer-close" data-close-hud="1" aria-label="收起列表">${ie("x",14)}</button>
        </div>
        <div class="pacom-list" style="gap:6px; padding:8px;">
          ${j.map(L=>{const H=o.buildings.filter(oe=>oe.projectId===L.id).length;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left;" data-nav-scope="project:${se(L.id)}">
                  <div>
                    <div class="pacom-row-title">${se(L.name)}</div>
                    <div class="pacom-row-sub">${se(L.city??"")} ｜ ${H} 栋楼宇</div>
                  </div>
                  <span class="pacom-badge pacom-badge--accent">进入 →</span>
                </button>`}).join("")}
        </div>
      `}if(J.level==="project"){const T=ae.trim().toLowerCase(),j=o.buildings.filter(L=>L.projectId===J.projectId&&(!T||L.name.toLowerCase().includes(T)));return`
        <div class="pacom-hud-sheet-head">
          <strong style="font-size:13px; font-weight:500;">园区楼宇（${j.length}）</strong>
          <button type="button" class="pacom-drawer-close" data-close-hud="1" aria-label="收起列表">${ie("x",14)}</button>
        </div>
        <div class="pacom-list" style="gap:4px; padding:8px;">
          ${j.map(L=>{const H=new Set(Ve(L.id).map(Pe=>Pe.id)),oe=K.filter(Pe=>H.has(Pe.floorId)),he=oe.filter(Pe=>Pe.connectivity==="online").length,Ae=Ue(L.id),$e=oe.length?Math.round(he/oe.length*100):null;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left;" data-nav-scope="building:${se(L.projectId)}:${se(L.id)}">
                  <div style="display:flex; align-items:center; gap:8px; min-width:0;">
                    <span class="pacom-dot ${Ae?"pacom-dot--warning":he>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <div>
                      <div class="pacom-row-title">${se(L.name)}</div>
                      <div class="pacom-row-sub">地上 ${L.aboveFloors} 层 ｜ ${L.areaSqm??"-"} m²</div>
                    </div>
                  </div>
                  <span class="pacom-badge ${$e!==null?"pacom-badge--accent":"pacom-badge--neutral"}">${$e!==null?`在线 ${$e}%`:"暂无设备"}</span>
                </button>`}).join("")}
        </div>
      `}if(J.level==="building"){const T=ae.trim().toLowerCase(),j=Ve(J.buildingId).filter(H=>!T||H.name.toLowerCase().includes(T)),L=o.buildings.find(H=>H.id===J.buildingId);return`
        <div class="pacom-hud-sheet-head">
          <strong style="font-size:13px; font-weight:500;">${se(L?.name??"楼宇")} 楼层导览（${j.length}）</strong>
          <button type="button" class="pacom-drawer-close" data-close-hud="1" aria-label="收起列表">${ie("x",14)}</button>
        </div>
        <div class="pacom-list" style="gap:4px; padding:8px;">
          ${j.map(H=>{const oe=m(H.id),he=ve.filter(Ae=>Ae.floorId===H.id&&Ae.status==="active").length;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left; ${oe?"":"opacity:0.6;"}" data-nav-scope="floor:${se(J.projectId)}:${se(J.buildingId)}:${se(H.id)}">
                  <div style="display:flex; align-items:center; gap:8px;">
                    <span class="pacom-dot ${he>0?"pacom-dot--warning":H.plan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <div>
                      <div class="pacom-row-title">${se(L?.name??"")} ${se(H.name)}</div>
                      <div class="pacom-row-sub">${H.plan?"2D 平面控图就绪":"暂未上传平面图"}${he>0?` ｜ ${he} 告警`:""}</div>
                    </div>
                  </div>
                  <span class="pacom-badge ${oe&&H.plan?"pacom-badge--online":"pacom-badge--neutral"}">${oe?H.plan?"进入 →":"待部署":"未授权"}</span>
                </button>`}).join("")}
        </div>
      `}if(I==="devices"){const T=Rt(),j=Qe(),L=Array.from(W);return`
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
            <span style="font-size:12px; color:var(--pacom-text-secondary);">可见 ${T.length} 台${l&&L.length?` ｜ 已选 ${L.length}`:""}</span>
            <button type="button" class="pacom-drawer-close" data-close-hud="1" aria-label="收起列表">${ie("x",14)}</button>
          </div>
          ${j.length>0&&!ne?`<div class="pacom-zone-pills" role="group" aria-label="按功能区筛选">
                  <button type="button" class="pacom-zone-pill ${C==="all"?"is-active":""}" data-filter-zone="all">全部区域</button>
                  ${j.map(H=>`<button type="button" class="pacom-zone-pill ${C===H.id?"is-active":""}" data-filter-zone="${se(H.id)}">${se(H.name.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</button>`).join("")}
                </div>`:""}
        </div>
        <div class="pacom-list" style="padding:6px;">
          ${ne?`<div class="pacom-alert-banner">${se(ne)}</div>`:T.length===0?'<div class="pacom-row-sub" style="padding:20px; text-align:center;">没有匹配的设备</div>':T.map(H=>{const oe=H.id===we&&xe,he=W.has(H.id),Ae=H.connectivity==="offline",$e=Ae?"pacom-dot--critical":"pacom-dot--online",Pe=Ae?"离线":H.category==="lighting"?`${H.telemetry.dimming?.value??"--"}%`:H.category==="hvac"?`${H.telemetry.setpoint?.value??"--"}°C`:H.category==="sensor"?`${H.telemetry.temp?.value??"--"}°C`:"在线";return`
                        <div class="pacom-row ${oe?"is-selected":""}" data-select-device="${se(H.id)}" style="padding:8px;">
                          <div class="pacom-row-main">
                            ${l?`<input type="checkbox" name="devCheck-${se(H.id)}" data-check-device="${se(H.id)}" ${he?"checked":""} style="margin-top:3px;" aria-label="勾选 ${se(H.name)}" />`:""}
                            <div style="min-width:0;">
                              <div class="pacom-row-title" style="font-size:13px;">${se(H.name)}</div>
                              <div class="pacom-row-sub">${se(xt(H.logicalZoneId).replace(/^(?:\d+F|B\d+|RF)\s*/i,""))} ｜ ${se(To[H.category])}</div>
                            </div>
                          </div>
                          <span class="pacom-badge ${Ae?"pacom-badge--critical":"pacom-badge--online"}">
                            <span class="pacom-dot ${$e}"></span>${se(Pe)}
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
      `}if(I==="zones"){const T=Qe(),j={"zone-e7f-lab-east":{temp:"23.2°C",occ:"有人 74%"},"zone-e7f-office-west":{temp:"24.1°C",occ:"有人 52%"},"zone-e7f-meeting-702":{temp:"22.8°C",occ:"会议中"},"zone-e7f-corridor":{temp:"23.9°C",occ:"通行区"}};return`
        <div class="pacom-hud-sheet-head">
          <strong style="font-size:13px; font-weight:500;">功能区快控（${T.length}）</strong>
          <button type="button" class="pacom-drawer-close" data-close-hud="1" aria-label="收起列表">${ie("x",14)}</button>
        </div>
        <div class="pacom-list" style="gap:8px; padding:10px;">
          ${T.map(L=>{const H=K.filter(Pe=>Pe.logicalZoneId===L.id),oe=H.filter(Pe=>Pe.connectivity==="online").length,he=H.filter(Pe=>Pe.category==="lighting"||Pe.category==="hvac").length,Ae=C===L.id,$e=j[L.id]??{temp:"23.4°C",occ:"正常"};return`
                <div class="pacom-control-box" style="background:${Ae?"var(--pacom-surface-card)":"#fff"}; cursor:pointer; ${Ae?"box-shadow:0 0 0 1.5px var(--pacom-accent-solid);":""}" data-filter-zone="${se(Ae?"all":L.id)}">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                    <strong style="font-size:13px; font-weight:500;">${se(L.name.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</strong>
                    <span class="pacom-badge pacom-badge--online">在线 ${oe}/${H.length}</span>
                  </div>
                  <div class="pacom-row-sub">实时 ${$e.temp} ｜ ${$e.occ}</div>
                  ${he>0?`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-zone-power="${se(L.id)}" data-zone-val="true" ${l?"":"disabled"}>区域全开</button>
                        <button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-zone-power="${se(L.id)}" data-zone-val="false" ${l?"":"disabled"}>区域全关</button>
                      </div>`:'<div class="pacom-row-sub">弱电 / 网关基础区</div>'}
                </div>`}).join("")}
        </div>
      `}return`
      <div class="pacom-hud-sheet-head">
        <strong style="font-size:13px; font-weight:500;">本层告警（${ve.length}）</strong>
        <div style="display:flex; align-items:center; gap:4px;">
          <button type="button" class="pacom-btn pacom-btn--ghost" style="height:24px; padding:0 8px; font-size:12px;" data-go-alarms="1">告警工单 →</button>
          <button type="button" class="pacom-drawer-close" data-close-hud="1" aria-label="收起列表">${ie("x",14)}</button>
        </div>
      </div>
      <div class="pacom-list" style="gap:8px; padding:10px;">
        ${V?`<div class="pacom-alert-banner">${se(V)}</div>`:ve.length===0?'<div class="pacom-row-sub" style="padding:20px; text-align:center;">当前楼层无活跃告警</div>':ve.map(T=>`
                  <div class="pacom-control-box" style="background:#fff;">
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
                      <strong style="font-size:13px;">${se(T.title)}</strong>
                      <span class="pacom-badge ${T.status==="active"?"pacom-badge--warning":"pacom-badge--online"}">${T.status==="active"?"待处理":"已确认"}</span>
                    </div>
                    <div class="pacom-row-sub">${se(T.message)}</div>
                    <div style="display:flex; gap:6px; flex-wrap:wrap;">
                      <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-locate-device="${se(T.deviceId)}">定位设备</button>
                      ${T.status==="active"?`<button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-ack-alarm="${se(T.id)}" ${p?"":'disabled title="当前角色无告警处理权限"'}>快速确认</button>`:""}
                    </div>
                  </div>`).join("")}
      </div>
    `}function Vt(_){const J=y,T=Qe().length,j=J.level==="floor"?"搜索设备或区域…":J.level==="building"?"搜索楼层…":J.level==="project"?"搜索楼宇…":"搜索园区…",L=J.level==="floor"?`
          <button type="button" class="pacom-hud-pill ${b&&I==="devices"?"is-active":""}" data-hud-tab="devices">设备 ${Ee("devices",K.length)}</button>
          <button type="button" class="pacom-hud-pill ${b&&I==="zones"?"is-active":""}" data-hud-tab="zones">区域 ${T}</button>
          <button type="button" class="pacom-hud-pill ${_>0?"pacom-hud-pill--alert":""} ${b&&I==="alarms"?"is-active":""}" data-hud-tab="alarms">告警 ${Ee("alarms",_)}</button>
        `:J.level==="building"?`
            <button type="button" class="pacom-hud-pill ${b?"is-active":""}" data-toggle-hud="1">楼层 ${Ve(J.buildingId).length}</button>
            ${_>0?`<button type="button" class="pacom-hud-pill pacom-hud-pill--alert" data-go-alarms="1">告警 ${Ee("alarms",_)}</button>`:""}
          `:J.level==="project"?`
              <button type="button" class="pacom-hud-pill ${b?"is-active":""}" data-toggle-hud="1">楼宇 ${o.buildings.filter(H=>H.projectId===J.projectId).length}</button>
              ${_>0?`<button type="button" class="pacom-hud-pill pacom-hud-pill--alert" data-go-alarms="1">告警 ${Ee("alarms",_)}</button>`:""}
            `:`<button type="button" class="pacom-hud-pill ${b?"is-active":""}" data-toggle-hud="1">园区 ${o.projects.length}</button>`;return`
      <div class="pacom-hud-search-wrap" data-role="hud-wrap">
        <div class="pacom-hud-bar" style="padding:0 8px 0 12px;">
          ${ie("search",14)}
          <input class="pacom-hud-input" name="spatialSearch" data-role="search" placeholder="${j}" value="${se(ae)}" aria-label="${j}" />
          ${L}
        </div>
        ${b?`<div class="pacom-hud-sheet" data-role="hud-sheet">${St()}</div>`:""}
      </div>
    `}function Ga(_){if(S||y.level!=="building"&&y.level!=="floor")return"";const J=y.buildingId,T=y.projectId,j=Ve(J);return!w&&j.length<=1?"":`
      <nav class="pacom-elevation-scrubber" aria-label="建筑标高楼层切换" data-role="elevation-scrubber">
        ${w?`<button type="button" class="pacom-elev-item ${y.level==="building"?"is-active":""}" data-nav-scope="building:${se(T)}:${se(J)}" title="查看整栋视图">
                <span>栋</span>
                <span class="pacom-elev-tick"></span>
              </button>`:""}
        ${j.map(L=>{const H=m(L.id),oe=y.level==="floor"&&y.floorId===L.id,he=ve.filter($e=>$e.floorId===L.id&&$e.status==="active").length,Ae=he>0;return`
              <button type="button" class="pacom-elev-item ${oe?"is-active":""} ${H?"":"is-locked"}"
                data-nav-scope="floor:${se(T)}:${se(J)}:${se(L.id)}"
                title="${se(L.name)}${H?Ae?` ｜ ${he} 条告警`:"":"（无权限）"}">
                ${Ae?'<span class="pacom-elev-dot" aria-hidden="true"></span>':""}
                <span>${se(L.name)}</span>
                <span class="pacom-elev-tick"></span>
              </button>`}).join("")}
      </nav>
    `}function mn(_,J){const T=y;if(T.level==="floor")return ne?"":`
        <div class="pacom-canvas-dock" role="toolbar" aria-label="平面图图层与缩放控制">
          <button type="button" class="pacom-dock-btn" aria-pressed="${re==="devices"}" data-canvas-layer="devices">设备点位</button>
          <button type="button" class="pacom-dock-btn" aria-pressed="${re==="temp"}" data-canvas-layer="temp">温度热力</button>
          <button type="button" class="pacom-dock-btn" aria-pressed="${re==="occupancy"}" data-canvas-layer="occupancy">占用状态</button>
          <span class="pacom-dock-sep" aria-hidden="true"></span>
          <button type="button" class="pacom-dock-icon" data-zoom="out" title="缩小" aria-label="缩小">${ie("minus",14)}</button>
          <button type="button" class="pacom-dock-btn" style="padding:0 8px; font-variant-numeric:tabular-nums;" data-zoom="reset" data-role="zoom-label" title="点击复位 100%">${Math.round(_e*100)}%</button>
          <button type="button" class="pacom-dock-icon" data-zoom="in" title="放大" aria-label="放大">${ie("plus",14)}</button>
        </div>
      `;const j=K.length>0?Math.round(_/K.length*100):null,L=E?T.level==="building"?"418 kWh":"1,248 kWh":"暂无数据",H=E?"96.2%":"暂无数据",oe=E?String(Math.round(96.2*.45+93.6*.35+(j??100)*.2)):j!==null?`${j}%`:"暂无数据",he=E?"健康":"在线率",Ae=T.level==="building"?ot(T.buildingId):null;return`
      <div class="pacom-canvas-dock" role="region" aria-label="空间运行态势">
        <button type="button" class="pacom-dock-metric" data-go-analysis="health">
          <span class="pacom-dot ${j!==null&&j>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
          <span>${he} <strong>${oe}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-analysis="environment">
          <span>舒适度 <strong>${H}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-analysis="energy">
          <span>今日能耗 <strong>${L}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-alarms="1">
          <span class="pacom-dot ${J>0||Q.alarms.size?"pacom-dot--warning":"pacom-dot--online"}"></span>
          <span>告警 <strong>${Ee("alarms",J)}</strong></span>
        </button>
        ${T.level==="building"&&Ae?`<span class="pacom-dock-sep" aria-hidden="true"></span>
               <button type="button" class="pacom-dock-btn" aria-pressed="true" data-nav-scope="floor:${se(T.projectId)}:${se(T.buildingId)}:${se(Ae.id)}">进入 ${se(Ae.name)} 平面图 →</button>`:""}
      </div>
    `}function Ka(_,J){const T=y;if(T.level==="all-projects")return`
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
            ${o.projects.map((oe,he)=>{const Ae=new Set(o.buildings.filter(ut=>ut.projectId===oe.id).map(ut=>ut.id)),$e=new Set(o.floors.filter(ut=>Ae.has(ut.buildingId)).map(ut=>ut.id)),Pe=K.filter(ut=>$e.has(ut.floorId)),Ze=Pe.filter(ut=>ut.connectivity==="online").length,Xe=ve.filter(ut=>$e.has(ut.floorId)&&ut.status==="active").length,yt=[...$e].some(ut=>Q.devices.has(ut))?"设备数据不完整":Pe.length>0?`在线 ${Math.round(Ze/Pe.length*100)}%${Xe>0?` ｜ 告警 ${Xe}`:""}`:"暂无设备",Oe=ce(he,o.projects.length);return`
                <button type="button" class="pacom-pin ${he===0?"is-selected":""}" style="left:${Oe.left}%; top:${Oe.top}%; padding:0 12px; height:32px; font-size:12px;" data-nav-scope="project:${se(oe.id)}">
                  <span class="pacom-dot ${Xe>0||[...$e].some(ut=>Q.alarms.has(ut)||Q.devices.has(ut))?"pacom-dot--warning":Ze>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                  <span>${se(oe.name)} ｜ ${yt}</span>
                </button>`}).join("")}
          </div>
        </div>
      `;if(T.level==="project"){const oe=o.projects.find($e=>$e.id===T.projectId)??o.projects[0],he=o.buildings.filter($e=>!oe||$e.projectId===oe.id),Ae=he.map(($e,Pe)=>{const Ze=new Set(Ve($e.id).map(Mt=>Mt.id)),Xe=K.filter(Mt=>Ze.has(Mt.floorId)),yt=Xe.filter(Mt=>Mt.connectivity==="online").length,Oe=ve.filter(Mt=>Ze.has(Mt.floorId)&&Mt.status==="active").length,ut=[...Ze].some(Mt=>Q.devices.has(Mt))?"设备数据不完整":Xe.length>0?`在线 ${Math.round(yt/Xe.length*100)}%${Oe>0?` ｜ 告警 ${Oe}`:""}`:"暂无设备",jt=ce(Pe,he.length);return`
            <button type="button" class="pacom-pin ${Pe===0?"is-selected":""}" style="left:${jt.left}%; top:${jt.top}%; height:30px; padding:0 11px;" data-nav-scope="building:${se($e.projectId)}:${se($e.id)}">
              <span class="pacom-dot ${Oe>0||[...Ze].some(Mt=>Q.alarms.has(Mt)||Q.devices.has(Mt))?"pacom-dot--warning":yt>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
              <span>${se($e.name)} ｜ ${ut}</span>
            </button>`}).join("");return oe?.imageUrl?`
        <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 24px 72px; cursor:default;">
          <div style="position:relative; width:min(940px, 92%); border-radius:16px; overflow:hidden; box-shadow:0 14px 36px rgba(15,23,42,0.12); background:#fff;">
            <img src="${se(oe.imageUrl)}" alt="${se(oe.name)}俯瞰" style="width:100%; max-height:72vh; object-fit:cover; display:block;" />
            ${Ae}
          </div>
        </div>
      `:`
          <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 24px 72px; cursor:default;">
            <div class="dep-empty-card" style="max-width:560px; width:100%; background:#ffffff;">
              <div class="dep-empty-icon">${ie("building-2",20)}</div>
              <strong style="font-size:16px; font-weight:500; color:var(--pacom-text-primary);">${se(oe?.name??"当前项目")}</strong>
              <span class="pacom-row-sub">暂未上传园区俯瞰图，可直接选择下方楼宇进入实时空间视图。</span>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:6px;">
                ${he.map($e=>`<button type="button" class="pacom-btn" data-nav-scope="building:${se($e.projectId)}:${se($e.id)}">${se($e.name)} →</button>`).join("")}
              </div>
            </div>
          </div>
        `}if(T.level==="building"){const oe=o.buildings.find(Xe=>Xe.id===T.buildingId),he=ot(T.buildingId),Ae=Ve(T.buildingId);if(!oe?.imageUrl)return`
          <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 68px 72px 24px; cursor:default;">
            <div class="dep-empty-card" style="max-width:520px; width:100%; background:#ffffff;">
              <div class="dep-empty-icon">${ie("layers",20)}</div>
              <strong style="font-size:16px; font-weight:500; color:var(--pacom-text-primary);">${se(oe?.name??"当前楼宇")}</strong>
              <span class="pacom-row-sub">暂未上传楼宇外观图，请通过右侧标高尺或下方入口切换楼层。</span>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:6px;">
                ${Ae.slice(0,6).map(Xe=>`<button type="button" class="pacom-btn" data-nav-scope="floor:${se(T.projectId)}:${se(T.buildingId)}:${se(Xe.id)}">${se(Xe.name)}</button>`).join("")}
              </div>
            </div>
          </div>
        `;const $e=he?K.filter(Xe=>Xe.floorId===he.id):[],Pe=$e.filter(Xe=>Xe.connectivity==="online").length,Ze=he&&Q.devices.has(he.id)?"设备数据不完整":$e.length>0?`在线 ${Pe}/${$e.length}`:"暂无设备";return`
        <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 68px 72px 24px; cursor:default;">
          <div style="position:relative; display:inline-block;">
            <img class="pacom-plan-img" src="${se(oe.imageUrl)}" alt="${se(oe.name)} 整栋实景图" style="max-height:74vh;" />
            ${he?`<button type="button" class="pacom-pin is-selected" style="left:52%; top:38%; height:30px; padding:0 11px;" data-nav-scope="floor:${se(T.projectId)}:${se(T.buildingId)}:${se(he.id)}">
                    <span class="pacom-dot ${ze(he.id)||Q.devices.has(he.id)||Q.alarms.has(he.id)?"pacom-dot--warning":Pe>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <span>${se(oe.name)} ${se(he.name)} ｜ ${Ze}</span>
                  </button>`:""}
          </div>
        </div>
      `}const j=o.floors.find(oe=>oe.id===T.floorId),L=o.buildings.find(oe=>oe.id===T.buildingId),H=Qe();return`
      <div class="pacom-canvas-stage" data-role="canvas-stage">
        ${ne?`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                <div class="pacom-alert-banner">${se(ne)}（已严格保留当前楼层上下文，不静默跳转到其他楼层）</div>
              </div>`:j?.plan?.imageUrl?`<div class="pacom-canvas-viewport" data-role="canvas-viewport" style="transform: translate(${O}px, ${P}px) scale(${_e});">
                <div class="pacom-plan-wrap">
                  <img class="pacom-plan-img" src="${se(j.plan.imageUrl)}" alt="${se(L?.name??"楼宇")} ${se(j.name)} 平面图" />
                  ${co(j,H,{selectedId:C,action:"filter-zone",detail:oe=>{if(re==="devices")return"";const he=K.filter($e=>$e.floorId===j.id&&$e.logicalZoneId===oe.id).map($e=>$e.telemetry[re]).filter($e=>$e&&!$e.stale);if(re==="temp"){const $e=he.flatMap(Pe=>typeof Pe.value=="number"&&Pe.unit==="°C"?[Pe.value]:[]);return $e.length?`${($e.reduce((Pe,Ze)=>Pe+Ze,0)/$e.length).toFixed(1)} °C`:"暂无温度数据"}const Ae=he.flatMap($e=>typeof $e.value=="boolean"?[$e.value]:[]);return Ae.length?Ae.some(Boolean)?"有人":"无人":"暂无占用数据"}})}
                  ${K.filter(oe=>oe.planPoint).map(oe=>{const he=ve.some(Xe=>Xe.deviceId===oe.id&&Xe.status==="active"),Ae=b&&I==="alarms",$e=C!=="all"&&oe.logicalZoneId!==C||Ae&&!he,Pe=Ae&&he?"background:var(--pacom-status-critical);":"",Ze=oe.planPoint.y*100;return`
                        <button type="button" class="pacom-pin ${oe.id===we&&xe?"is-selected":""} ${oe.connectivity==="offline"?"pacom-pin--offline":""} ${$e?"pacom-pin--dimmed":""}"
                          style="left:${(oe.planPoint.x*100).toFixed(2)}%; top:${Ze.toFixed(2)}%; ${Pe}"
                          data-pin-device="${se(oe.id)}" title="${se(oe.name)}">
                          <span class="pacom-dot ${he?"pacom-dot--critical":oe.connectivity==="online"?"pacom-dot--online":"pacom-dot--offline"}"></span>
                          <span>${se(Po(oe))}</span>
                        </button>`}).join("")}
                </div>
              </div>`:`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                  <div class="dep-empty-card" style="max-width:440px;">
                    <div class="dep-empty-icon">${ie("layers",20)}</div>
                    <strong style="font-size:16px; line-height:24px; font-weight:500; color:var(--pacom-text-primary);">${se(L?.name??"")} ${se(j?.name??"当前楼层")} 暂未上传 2D 平面底图</strong>
                    <span class="pacom-row-sub">完成底图上传与设备标记后，即可在此实时查看点位与控制设备。</span>
                    ${n.scope.visibleModules.includes("deployment")?`<a class="pacom-btn pacom-btn--primary" style="text-decoration:none;" href="#deployment?sec=floors&floor=${encodeURIComponent(j?.id??"")}">前往系统部署上传底图 →</a>`:""}
                  </div>
                </div>`}
      </div>
    `}function fn(){if(y.level!=="floor"||!xe)return"";const _=K.find(Oe=>Oe.id===we);if(!_)return"";const J=_.category==="lighting",T=_.category==="hvac",j=zn(_,"dimming"),L=typeof j=="number"?j:50,H=zn(_,"setpoint"),oe=typeof H=="number"?H:24,he=k.has(_.id),Ae=ve.filter(Oe=>Oe.deviceId===_.id&&Oe.status==="active"),$e=Ce.filter(Oe=>Oe.deviceId===_.id&&Oe.status!=="closed"),Pe=_.hardwareBinding?.gatewayId,Ze=Pe?K.find(Oe=>Oe.id===Pe)?.name??`已绑定网关（${Pe}，详情不可见）`:"未绑定上游网关",Xe=Te,yt=E?J?[{label:"当前开关",value:L>0?"开启":"关闭"},{label:"当前亮度",value:`${L}%`},{label:"实时功率",value:L>0?`${Math.round(L*1.4)} W`:"0 W"},{label:"运行模式",value:he?"人工覆盖":"自动策略"}]:T?[{label:"室内温度",value:`${_.telemetry.temp?.value??"23.8"}°C`},{label:"设定温度",value:`${oe.toFixed(1)}°C`},{label:"运行工况",value:_.connectivity==="online"?"制冷运行":"通信离线"},{label:"控制模式",value:he?"人工覆盖":"自动策略"}]:_.category==="sensor"?[{label:"实时温度",value:`${_.telemetry.temp?.value??"23.4"}°C`},{label:"相对湿度",value:`${_.telemetry.humidity?.value??"52"}%`},{label:"CO₂ 浓度",value:`${_.telemetry.co2?.value??"485"} ppm`},{label:"采集状态",value:_.connectivity==="online"?"正常上报":"断流异常"}]:[{label:"通信状态",value:_.connectivity==="online"?"已连通":"离线"},{label:"通信协议",value:_.hardwareBinding?.protocol.toUpperCase()??"BACNET"},{label:"网络地址",value:_.hardwareBinding?.networkAddress??"-"},{label:"心跳延迟",value:_.connectivity==="online"?"18 ms":"--"}]:Object.values(_.telemetry).map(Oe=>({label:Oe.label||Oe.key,value:zn(_,Oe.key)===null?"暂无数据":`${Oe.value}${Oe.unit??""}`}));return`
      <aside class="pacom-drawer" aria-label="设备详情与控制">
        <div class="pacom-drawer-head">
          <div style="min-width:0;">
            <h2 class="pacom-drawer-title">${se(_.name)}</h2>
            <div class="pacom-row-sub">${se(xt(_.logicalZoneId))} ｜ ${se(To[_.category])}</div>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <span class="pacom-badge ${_.connectivity==="online"?"pacom-badge--online":"pacom-badge--critical"}">
              ${_.connectivity==="online"?"在线":"离线"}
            </span>
            <button type="button" class="pacom-drawer-close" data-role="close-drawer" aria-label="关闭设备详情" title="关闭（Esc）">
              ${ie("x",16)}
            </button>
          </div>
        </div>

        <div class="pacom-tabs" role="tablist" aria-label="设备档案分页" style="width:100%; justify-content:space-between;">
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${Be==="control"}" data-drawer-tab="control">控制与工况</button>
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${Be==="trend"}" data-drawer-tab="trend">趋势与告警${Ae.length>0?` (${Ae.length})`:""}</button>
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${Be==="profile"}" data-drawer-tab="profile">档案与图纸</button>
        </div>

        ${Be==="control"?`
            <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:6px;">
              ${yt.length?"":'<p class="pacom-row-sub">暂无遥测数据</p>'}
              ${yt.map(Oe=>`
                  <div class="pacom-control-box" style="padding:8px 10px; gap:2px;">
                    <span class="pacom-row-sub">${se(Oe.label)}</span>
                    <strong style="font-size:13px; font-weight:500;">${se(Oe.value)}</strong>
                  </div>`).join("")}
            </div>

            ${T&&E?`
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
                    <text x="247" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">送风 ${oe.toFixed(1)}°C</text>
                  </svg>
                </div>`:""}

            ${J||T?`
                <div class="pacom-control-box">
                  <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span style="font-weight:500; font-size:13px;">实时控制（网关逐设备回读）</span>
                    ${he&&l?`<button type="button" class="pacom-btn pacom-btn--ghost" style="height:24px; padding:0 8px; font-size:12px;" data-release-override="${se(_.id)}">恢复自动策略</button>`:l?"":'<span class="pacom-badge pacom-badge--neutral">只读</span>'}
                  </div>
                  ${_.connectivity==="offline"?'<div class="pacom-row-sub" style="color:var(--pacom-status-warning);">当前设备离线，下发后将返回网关回读超时回执。</div>':""}
                  ${J?`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" data-ctrl-cmd="lighting.power" data-ctrl-val="true" ${l&&ua(_,"lighting.power")&&!je?"":"disabled"}>开灯</button>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="lighting.power" data-ctrl-val="false" ${l&&ua(_,"lighting.power")&&!je?"":"disabled"}>关灯</button>
                      </div>
                      <label style="font-size:12px; display:flex; flex-direction:column; gap:4px;">
                        亮度目标：<strong>${j===null&&!E?"待选择":`${L}%`}</strong>
                        <input type="range" name="ctrlDimming" min="0" max="100" step="10" value="${L}" data-ctrl-slider="lighting.dimming" ${l&&ua(_,"lighting.dimming")&&!je?"":"disabled"} />
                      </label>`:`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.power" data-ctrl-val="true" ${l&&ua(_,"hvac.power")&&!je?"":"disabled"}>开机</button>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.power" data-ctrl-val="false" ${l&&ua(_,"hvac.power")&&!je?"":"disabled"}>关机</button>
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <span style="font-size:12px;">设定温度：</span>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.setpoint" data-ctrl-val="${oe-.5}" ${l&&ua(_,"hvac.setpoint")&&typeof H=="number"&&!je?"":"disabled"}>-0.5°C</button>
                        <strong>${oe.toFixed(1)}°C</strong>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.setpoint" data-ctrl-val="${oe+.5}" ${l&&ua(_,"hvac.setpoint")&&typeof H=="number"&&!je?"":"disabled"}>+0.5°C</button>
                      </div>`}
                </div>`:""}

            ${Y?`
                <div class="pacom-control-box">
                  <div style="font-size:12px; font-weight:500;">最近批次：<code>${se(Y.batchId)}</code></div>
                  <div class="pacom-receipt-list">
                    ${Y.receipts.map(Oe=>{const ut=Pl[Oe.status]??{text:Oe.status,badge:"pacom-badge--neutral"};return`
                          <div class="pacom-receipt-item">
                            <div>
                              <div><strong>${se(Oe.deviceId)}</strong> ｜ ${se(Oe.command)} → ${se(Oe.targetValue)}</div>
                              ${Oe.errorMessage?`<div style="color:var(--pacom-status-critical);">${se(Oe.errorMessage)}</div>`:""}
                            </div>
                            <span class="pacom-badge ${ut.badge}">${ut.text}</span>
                          </div>`}).join("")}
                  </div>
                </div>`:""}`:Be==="trend"?`
              <div class="pacom-control-box" style="padding:10px 12px; gap:6px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span class="pacom-row-sub">近 24 小时趋势（${J?"亮度 %":T?"温度 °C":_.category==="sensor"?"室内温度 °C":"链路延迟 ms"}）</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost" style="height:22px; padding:0 6px; font-size:12px;" data-go-timeseries="${se(_.id)}">查看完整时序 →</button>
                </div>
                ${E?`<svg viewBox="0 0 280 48" style="width:100%; height:48px; display:block;">
                  <line x1="0" y1="24" x2="280" y2="24" stroke="oklch(82% 0 107)" stroke-dasharray="3 3" />
                  <polyline fill="none" stroke="${_.connectivity==="online"?"var(--pacom-accent-solid)":"var(--pacom-status-offline)"}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="${J?"0,38 40,38 80,16 120,12 160,14 200,20 240,14 280,16":T?"0,28 40,30 80,25 120,20 160,18 200,22 240,24 280,20":"0,24 40,25 80,23 120,21 160,20 200,22 240,21 280,22"}" />
                </svg>`:'<span class="pacom-row-sub">暂无已接入的历史趋势</span>'}
              </div>

              <div class="pacom-control-box" style="gap:6px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span style="font-size:12px; font-weight:500;">本机活跃告警与未结工单</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost" style="height:22px; padding:0 6px; font-size:12px;" data-go-alarms="1">告警工单 →</button>
                </div>
                ${Ae.length===0&&$e.length===0?`<div class="pacom-row-sub">${V||R?"告警或工单读取不完整":"当前设备没有未处理告警或未结工单。"}</div>`:`${Ae.map(Oe=>`
                          <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-alarm-id="${se(Oe.id)}">
                            <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${se(Oe.title)}</span>
                            <span class="pacom-badge pacom-badge--warning">去诊断 →</span>
                          </button>`).join("")}${$e.map(Oe=>`
                          <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-wo-id="${se(Oe.id)}">
                            <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${se(Oe.title)}</span>
                            <span class="pacom-badge pacom-badge--accent">查看工单 →</span>
                          </button>`).join("")}`}
              </div>`:`
              <div class="pacom-control-box" style="gap:6px;">
                <span style="font-size:12px; font-weight:500;">上下游拓扑关系（Twin Relationships）</span>
                <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap; font-size:12px;">
                  <span class="pacom-badge pacom-badge--neutral">${se(Ze)}</span>
                  <span class="pacom-row-sub">→</span>
                  <span class="pacom-badge pacom-badge--accent">${se(Po(_))}</span>
                  <span class="pacom-row-sub">→</span>
                  <span class="pacom-badge pacom-badge--online">${se(xt(_.logicalZoneId).replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</span>
                </div>
              </div>

              <div class="pacom-control-box" style="gap:6px;">
                <span style="font-size:12px; font-weight:500;">关联竣工图纸与设备手册</span>
                ${Re?`<div class="pacom-info-banner">${se(Re)}</div>`:""}
                ${Xe.length===0?`<div class="pacom-row-sub">${Je?se(Je):"当前楼层尚未上传竣工图纸或设备手册。"}</div>`:Xe.map(Oe=>`
                          <div class="pacom-receipt-item">
                            <span style="font-size:12px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${se(Oe.name)}">${se(Oe.name)}</span>
                            <button type="button" class="pacom-btn" style="height:24px; padding:0 8px; font-size:11px;" data-drawer-doc-id="${se(Oe.id)}" data-drawer-doc-name="${se(Oe.name)}" data-drawer-doc-url="${se(Oe.fileUrl??"")}">查阅</button>
                          </div>`).join("")}
              </div>

              <details class="pacom-tech-details" open>
                <summary><span>技术标识与硬件绑定</span>${ie("chevron-down",12)}</summary>
                <div class="pacom-kv-grid">
                  <span class="pacom-kv-label">设备编号</span><span><code>${se(_.id)}</code> ｜ v${_.version}</span>
                  <span class="pacom-kv-label">图上点位</span><span>${_.planPoint?`x=${_.planPoint.x.toFixed(2)}, y=${_.planPoint.y.toFixed(2)} (图 v${_.planPoint.planVersion})`:"未标记"}</span>
                  <span class="pacom-kv-label">物理安装</span><span>${_.physicalInstalled?"现场已确认":"待现场复核"}</span>
                  <span class="pacom-kv-label">硬件绑定</span><span>${_.hardwareBinding?`${_.hardwareBinding.protocol.toUpperCase()} ｜ ${_.hardwareBinding.networkAddress}`:"未绑定"}</span>
                </div>
              </details>`}
      </aside>
    `}function Ht(_,J){const T=Fe==="week",j=K.flatMap(H=>{const oe=H.telemetry.temp;return H.connectivity==="online"&&oe&&!oe.stale&&(!oe.unit||["°C","℃","C"].includes(oe.unit))&&typeof oe.value=="number"&&Number.isFinite(oe.value)?[oe.value]:[]}),L=j.length?`${Number((j.reduce((H,oe)=>H+oe,0)/j.length).toFixed(1))}°C`:"暂无数据";return{isWeek:T,periodTitle:T?"本周运行汇总简报":"今日值班晨报",filename:T?"pacom-weekly-briefing.txt":"pacom-daily-briefing.txt",weatherLine:E?"广州 26°C 多云 ｜ 湿度 64% ｜ 舒适度达标 96.2%":"室外气象：暂无数据 ｜ 舒适度：暂无数据",energyLabel:T?"本周累计节能":"昨日能耗偏差",energyValue:E?T?"-7.1%（省 ¥342）":"-6.4%（省 ¥48）":"暂无数据",tempDisplay:L,onlineDisplay:Ee("devices",`${_}/${K.length}`),alarmDisplay:Ee("alarms",J),offlineCount:Ee("devices",K.filter(H=>H.connectivity==="offline").length),overrideCount:K.filter(H=>k.has(H.id)).length,openWorkOrderCount:Ee("orders",Ce.filter(H=>H.status!=="closed").length)}}function aa(_,J){if(!Me)return"";const T=Ht(_,J),j=ve.filter(L=>L.status==="active").slice(0,2);return`
      <div class="pacom-briefing-pop" style="width:420px; top:48px; right:20px;" role="dialog" aria-label="运行简报" data-role="briefing-pop">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
          <div>
            <strong style="font-size:14px; font-weight:500;">${se(ke(y))} ${T.periodTitle}</strong>
            <div class="pacom-row-sub">${se(T.weatherLine)}</div>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <div class="pacom-tabs">
              <button type="button" class="pacom-tab" style="height:24px; padding:0 8px; font-size:12px;" aria-selected="${!T.isWeek}" data-briefing-period="today">今日值班</button>
              <button type="button" class="pacom-tab" style="height:24px; padding:0 8px; font-size:12px;" aria-selected="${T.isWeek}" data-briefing-period="week">本周汇总</button>
            </div>
            <button type="button" class="pacom-drawer-close" data-toggle-briefing="1" aria-label="关闭简报">${ie("x",16)}</button>
          </div>
        </div>
        <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:6px;">
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">${T.energyLabel}</span><strong style="color:${E?"var(--pacom-status-online)":"var(--pacom-text-secondary)"};">${se(T.energyValue)}</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">当前测点均温 / 在线设备</span><strong>${se(T.tempDisplay)} ｜ ${T.onlineDisplay}</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">待处理告警 / 离线</span><strong style="color:var(--pacom-status-warning);">${T.alarmDisplay} 告警 ｜ ${T.offlineCount} 离线</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">本次确认覆盖 / 未结工单</span><strong>${T.overrideCount} 覆盖 ｜ ${T.openWorkOrderCount} 工单</strong></div>
        </div>
        ${j.length>0?`<div style="display:flex; flex-direction:column; gap:5px;">
                <span class="pacom-row-sub">优先关注事项（点击直达）</span>
                ${j.map(L=>`
                    <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-alarm-id="${se(L.id)}">
                      <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${se(L.title)}</span>
                      <span class="pacom-badge pacom-badge--warning">去处置 →</span>
                    </button>`).join("")}
              </div>`:""}
        <div style="display:flex; justify-content:space-between; gap:8px;">
          <button type="button" class="pacom-btn" data-export-briefing="1">导出简报 (.txt)</button>
          <button type="button" class="pacom-btn pacom-btn--primary" data-go-alarms="1">进入告警工单 →</button>
        </div>
      </div>
    `}function rt(){if(lt){e.innerHTML=`<div class="pacom-shell"><header class="pacom-header"><h1 class="pacom-title">首页</h1>${ra({tree:o,session:n,scope:y,isOpen:c,searchKeyword:B})}</header><p class="pacom-empty" role="status">正在读取当前空间…</p></div>`,zt();return}if(o.projects.length===0){const H=n.scope.canEditDeployment;e.innerHTML=`
        <div class="pacom-shell" style="position:relative;">
          <header class="pacom-header">
            <div class="pacom-header-top">
              <div class="pacom-title-group">
                <h1 class="pacom-title">首页</h1>
                ${ra({tree:o,session:n,scope:y,isOpen:!1,searchKeyword:""})}
              </div>
            </div>
          </header>
          <main class="pacom-spatial-stage" style="display:flex; align-items:center; justify-content:center; padding:24px;">
            <div class="dep-empty-card" style="max-width:520px; width:100%; background:var(--pacom-surface-card);">
              <div class="dep-empty-icon">${ie("building-2",20)}</div>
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
      `,e.querySelector("[data-go-create-first-project]")?.addEventListener("click",()=>{window.location.hash="#deployment?sec=projects&new=project"}),e.querySelector("[data-go-account]")?.addEventListener("click",()=>{window.location.hash="#account"});return}const _=ve.filter(H=>H.status==="active").length,J=K.filter(H=>H.connectivity==="online").length,T=Ht(J,_),j=[];V&&j.push(V),R&&j.push(R),U.length>0&&j.push(...U);const L=T.tempDisplay!=="暂无数据"?`${T.onlineDisplay} 在线 ｜ ${T.tempDisplay} ｜ 简报`:`${T.onlineDisplay} 在线 ｜ 简报`;e.innerHTML=`
      <div class="pacom-shell" style="position:relative;">
        <header class="pacom-header">
          <div class="pacom-header-top">
            <div class="pacom-title-group">
              <h1 class="pacom-title">首页</h1>
              ${ra({tree:o,session:n,scope:y,alarmFloorIds:Array.from(new Set(ve.filter(H=>H.status==="active").map(H=>H.floorId))),isOpen:c,searchKeyword:B})}
            </div>

            <div class="pacom-header-meta" style="flex-shrink:0;">
              ${ne?'<span class="pacom-badge pacom-badge--warning"><span class="pacom-dot pacom-dot--warning"></span>设备数据异常</span>':`<button type="button" class="pacom-pulse-btn" data-toggle-briefing="1" aria-expanded="${Me}" title="点击查看运行简报">
                      <span class="pacom-dot ${j.length>0?"pacom-dot--warning":"pacom-dot--online"}"></span>
                      <span>${se(L)}</span>
                      <span style="display:inline-flex; color:var(--pacom-text-secondary);">${Tl}</span>
                    </button>`}
            </div>
          </div>
        </header>

        ${ye?`<p class="pacom-info-banner" role="status">${se(ye)}</p>`:""}
        ${aa(J,_)}

        <main class="pacom-spatial-stage">
          ${j.length>0?`<div class="pacom-alert-banner" data-role="partial-load-banner" style="position:absolute; top:12px; left:50%; transform:translateX(-50%); z-index:22; max-width:min(760px, 90%);">
                  部分数据读取受限或失败：${se(j.slice(0,3).join("；"))}${j.length>3?` 等 ${j.length} 项`:""}
                </div>`:""}
          ${Vt(_)}
          ${Ka()}
          ${Ga()}
          ${mn(J,_)}
          ${fn()}
        </main>
      </div>
    `,Ya()}function zt(){Wa(e,{onToggle:()=>{c=!c,c&&(Me=!1,b=!1),rt(),c&&e.querySelector("[data-global-space-search]")?.focus()},onSearch:_=>{B=_,rt();const J=e.querySelector("[data-global-space-search]");J&&(J.focus(),J.setSelectionRange(_.length,_.length))},onPick:_=>{c=!1,Ft(_)}})}function Ya(){zt(),e.querySelectorAll("[data-nav-scope]").forEach(j=>{j.addEventListener("click",L=>{L.stopPropagation(),j.dataset.navScope&&Ft(va(j.dataset.navScope))})}),e.querySelectorAll("[data-hud-tab]").forEach(j=>{j.addEventListener("click",L=>{L.stopPropagation();const H=j.dataset.hudTab;b&&I===H?b=!1:(I=H,b=!0,c=!1,Me=!1),rt()})}),e.querySelectorAll("[data-toggle-hud]").forEach(j=>{j.addEventListener("click",L=>{L.stopPropagation(),b=!b,b&&(c=!1,Me=!1),rt()})}),e.querySelectorAll("[data-close-hud]").forEach(j=>{j.addEventListener("click",L=>{L.stopPropagation(),b=!1,rt()})});const _=e.querySelector('[data-role="search"]');_?.addEventListener("focus",()=>{b||(b=!0,c=!1,Me=!1,_t())}),_?.addEventListener("input",j=>{ae=j.currentTarget.value,b=!0,_t()}),e.querySelector('[data-role="category"]')?.addEventListener("change",j=>{te=j.currentTarget.value,rt()}),e.querySelectorAll("[data-filter-zone]").forEach(j=>{j.addEventListener("click",L=>{L.stopPropagation(),C=j.dataset.filterZone??"all",rt()})}),e.querySelectorAll("[data-select-device]").forEach(j=>{j.addEventListener("click",L=>{L.target.tagName!=="INPUT"&&(we=j.dataset.selectDevice??null,xe=!0,rt())})}),e.querySelectorAll("[data-check-device]").forEach(j=>{j.addEventListener("change",()=>{const L=j.dataset.checkDevice;L&&(j.checked?W.add(L):W.delete(L),rt())})}),e.querySelectorAll("[data-pin-device]").forEach(j=>{j.addEventListener("click",L=>{L.stopPropagation(),we=j.dataset.pinDevice??null,xe=!0,c=!1,Me=!1,rt()})}),e.querySelector('[data-role="close-drawer"]')?.addEventListener("click",()=>{xe=!1,rt()}),e.querySelectorAll("[data-drawer-tab]").forEach(j=>{j.addEventListener("click",()=>{Be=j.dataset.drawerTab??"control",Re="",rt()})}),e.querySelectorAll("[data-drawer-doc-id]").forEach(j=>{j.addEventListener("click",async()=>{const L=j.dataset.drawerDocId??"",H=j.dataset.drawerDocName??"未命名文档";let oe=j.dataset.drawerDocUrl??"";try{if(L&&t.getFloorDocContent){const he=await t.getFloorDocContent(L);he?.fileUrl&&(oe=he.fileUrl)}oe?(typeof window.open=="function"&&window.open(oe,"_blank","noopener,noreferrer"),Re=`已打开「${H}」。`):Re=`文档「${H}」暂未关联可访问文件。`}catch(he){Re=`文档「${H}」读取失败：${he instanceof Error?he.message:String(he)}`}rt()})}),e.querySelectorAll("[data-briefing-period]").forEach(j=>{j.addEventListener("click",()=>{Fe=j.dataset.briefingPeriod??"today",rt()})}),e.querySelectorAll("[data-go-alarm-id]").forEach(j=>{j.addEventListener("click",()=>{const L=j.dataset.goAlarmId??"";window.location.hash=L?`#alarms?alarm=${encodeURIComponent(L)}`:"#alarms"})}),e.querySelectorAll("[data-go-wo-id]").forEach(j=>{j.addEventListener("click",()=>{const L=j.dataset.goWoId??"";window.location.hash=L?`#alarms?wo=${encodeURIComponent(L)}`:"#alarms"})}),e.querySelector("[data-release-override]")?.addEventListener("click",j=>{const L=j.currentTarget.dataset.releaseOverride;L&&Bt([L],"device.restore_auto",!0)}),e.querySelectorAll("[data-zone-power]").forEach(j=>{j.addEventListener("click",L=>{L.stopPropagation();const H=j.dataset.zonePower,oe=j.dataset.zoneVal==="true";if(!H)return;const he=K.filter($e=>$e.logicalZoneId===H&&$e.category==="lighting").map($e=>$e.id),Ae=K.filter($e=>$e.logicalZoneId===H&&$e.category==="hvac").map($e=>$e.id);he.length?Bt(he,"lighting.power",oe):Ae.length&&Bt(Ae,"hvac.power",oe)})}),e.querySelectorAll("[data-locate-device]").forEach(j=>{j.addEventListener("click",()=>{const L=j.dataset.locateDevice;L&&(we=L,xe=!0,b=!1,rt())})}),e.querySelectorAll("[data-go-alarms]").forEach(j=>{j.addEventListener("click",()=>{window.location.hash="#alarms"})}),e.querySelectorAll("[data-go-analysis]").forEach(j=>{j.addEventListener("click",()=>{const L=j.dataset.goAnalysis||"energy";window.location.hash=`#analysis?cat=${encodeURIComponent(L)}`})}),e.querySelectorAll("[data-go-timeseries]").forEach(j=>{j.addEventListener("click",()=>{const L=j.dataset.goTimeseries||"";window.location.hash=`#analysis?tab=timeseries&device=${encodeURIComponent(L)}`})}),e.querySelectorAll("[data-toggle-briefing]").forEach(j=>{j.addEventListener("click",L=>{L.stopPropagation(),Me=!Me,Me&&(c=!1,b=!1),rt()})}),e.querySelector("[data-export-briefing]")?.addEventListener("click",()=>{const j=K.filter(Pe=>Pe.connectivity==="online").length,L=ve.filter(Pe=>Pe.status==="active").length,H=Ht(j,L),oe=[`PACOM Station ${H.periodTitle}（${ke(y)}）`,`生成时间：${new Date().toLocaleString("zh-CN")}`,H.weatherLine,`${H.energyLabel}：${H.energyValue}`,`当前有效测点均温：${H.tempDisplay}`,`设备在线：${H.onlineDisplay}（离线 ${H.offlineCount} 台）`,`待处理告警：${H.alarmDisplay}`,`本次确认人工覆盖：${H.overrideCount} 台 ｜ 未结工单：${H.openWorkOrderCount} 项`].join(`
`),he=new Blob([oe],{type:"text/plain;charset=utf-8;"}),Ae=URL.createObjectURL(he),$e=document.createElement("a");$e.href=Ae,$e.download=H.filename,$e.click(),URL.revokeObjectURL(Ae)}),e.querySelectorAll("[data-ctrl-cmd]").forEach(j=>{j.addEventListener("click",()=>{if(!we||!j.dataset.ctrlCmd)return;const L=j.dataset.ctrlVal??"",H=L==="true"?!0:L==="false"?!1:Number(L);Bt([we],j.dataset.ctrlCmd,H)})}),e.querySelector("[data-ctrl-slider]")?.addEventListener("change",j=>{const L=j.currentTarget;!we||!L.dataset.ctrlSlider||Bt([we],L.dataset.ctrlSlider,Number(L.value))}),e.querySelectorAll("[data-batch-cmd]").forEach(j=>{j.addEventListener("click",()=>{const L=Array.from(W),H=j.dataset.batchVal??"",oe=H==="true"?!0:H==="false"?!1:H;Bt(L,j.dataset.batchCmd,oe)})}),e.querySelectorAll("[data-ack-alarm]").forEach(j=>{j.addEventListener("click",async()=>{if(!j.dataset.ackAlarm||y.level!=="floor"||!p||!ve.some(he=>he.id===j.dataset.ackAlarm)||j.disabled)return;j.disabled=!0;const L=y.floorId,H=me;let oe=!1;try{await t.acknowledgeAlarm(j.dataset.ackAlarm,"首页快速确认"),oe=!0;const he=await t.listAlarms(L);if(D||H!==me||y.level!=="floor"||y.floorId!==L)return;A=he,pe(L),ye="",Q.alarms.delete(L),V=null,rt()}catch(he){if(D||H!==me)return;oe&&(V=Z(he,"告警列表"),Q.alarms.add(L)),ye=oe?"已确认，告警列表刷新失败。":Z(he,"告警确认"),rt()}})}),e.querySelectorAll("[data-canvas-layer]").forEach(j=>{j.addEventListener("click",()=>{const L=j.dataset.canvasLayer;L&&(re=L,rt())})}),e.querySelectorAll("[data-zoom]").forEach(j=>{j.addEventListener("click",()=>{const L=j.dataset.zoom;L==="in"?_e=Math.min(2.6,Number((_e+.2).toFixed(2))):L==="out"?_e=Math.max(.6,Number((_e-.2).toFixed(2))):(_e=1,O=0,P=0),Qt()})}),e.querySelector('[data-role="elevation-scrubber"]')?.addEventListener("wheel",j=>{j.preventDefault();const L=y;if(L.level!=="building"&&L.level!=="floor")return;const H=Ve(L.buildingId),oe=[...w?[{level:"building",projectId:L.projectId,buildingId:L.buildingId}]:[],...H.map($e=>({level:"floor",projectId:L.projectId,buildingId:L.buildingId,floorId:$e.id}))],he=oe.findIndex($e=>$e.level==="building"?L.level==="building":$e.level==="floor"&&L.level==="floor"&&$e.floorId===L.floorId);if(he<0)return;const Ae=Math.max(0,Math.min(oe.length-1,he+(j.deltaY>0?1:-1)));Ae!==he&&oe[Ae]&&Ft(oe[Ae])},{passive:!1});const T=e.querySelector('[data-role="canvas-stage"]');if(T&&!ne){let j=!1,L=!1,H=0,oe=0,he=0,Ae=0;T.addEventListener("pointerdown",Pe=>{Pe.target?.closest("button, [data-filter-zone], input, select, .pacom-drawer, .pacom-hud-search-wrap")||(j=!0,L=!1,H=Pe.clientX,oe=Pe.clientY,he=O,Ae=P,T.classList.add("is-panning"),T.setPointerCapture?.(Pe.pointerId))}),T.addEventListener("pointermove",Pe=>{if(!j)return;const Ze=Pe.clientX-H,Xe=Pe.clientY-oe;(Math.abs(Ze)>3||Math.abs(Xe)>3)&&(L=!0),O=he+Ze,P=Ae+Xe,Qt()});const $e=()=>{j&&(j=!1,T.classList.remove("is-panning"),!L&&(b||c||Me)&&(b=!1,c=!1,Me=!1,rt()))};T.addEventListener("pointerup",$e),T.addEventListener("pointercancel",$e),T.addEventListener("wheel",Pe=>{Pe.preventDefault();const Ze=Pe.deltaY<0?.12:-.12;_e=Math.max(.6,Math.min(2.6,Number((_e+Ze).toFixed(2)))),Qt()},{passive:!1}),T.addEventListener("dblclick",Pe=>{Pe.target?.closest("button")||(_e=1,O=0,P=0,Qt())})}else e.querySelector(".pacom-spatial-stage")?.addEventListener("click",j=>{j.target?.closest("button, [data-filter-zone], input, select, .pacom-hud-search-wrap, .pacom-space-popover, .pacom-briefing-pop")||(b||c||Me)&&(b=!1,c=!1,Me=!1,rt())})}const Pt=_=>{_.key==="Escape"&&(c||Me||b||xe)&&(c=!1,Me=!1,b=!1,xe=!1,rt())};return e.addEventListener("keydown",Pt),await Ft(y,!0),()=>{D=!0,me+=1,f&&(f(),f=null),e.removeEventListener("keydown",Pt)}}const Ol=new Set(["lighting","hvac","alarm_rules"]),Oo={lighting:"照明",hvac:"暖通",alarm_rules:"告警",cbm:"工时维保"},An=[{id:"comfort",title:"舒适优先",badge:"100% 准点达温",desc:"所有功能区在入驻时刻前全部达到设定温度，适合重要接待与精密实验时段。",estSaving:"预计节能 4%–6%",predictedStart:"08:02（提前 28 分钟）",savedHours:"2.4 小时"},{id:"balanced",title:"均衡节能（推荐）",badge:"动态预冷/预热",desc:"结合室外气象与历史热特性智能推迟开机，兼顾实验与办公舒适度。",estSaving:"预计节能 10%–14%",predictedStart:"08:12（推迟 18 分钟）",savedHours:"6.5 小时"},{id:"savings",title:"极致节能",badge:"无人区零新风",desc:"优先保障核心有人员区域，非占用区自动切入值守温区并降低新风负荷。",estSaving:"预计节能 16%–22%",predictedStart:"08:21（推迟 27 分钟）",savedHours:"10.8 小时"}];function Nl(e){const t=new Set;for(const n of e.actions)n.command.startsWith("lighting")?t.add("照明"):n.command.startsWith("hvac")?t.add("暖通"):t.add("综合");return Array.from(t)}function Ul(e,t,n){const o=n?"var(--pacom-accent-solid)":"var(--pacom-text-muted)";return`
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
  `}function No(e,t){return e?t.startsWith("lighting.")&&e.category!=="lighting"?{ok:!1,error:`设备「${e.name}」不支持照明指令（${t}）。`}:t.startsWith("hvac.")&&e.category!=="hvac"?{ok:!1,error:`设备「${e.name}」不支持暖通空调指令（${t}）。`}:e.category!=="lighting"&&e.category!=="hvac"?{ok:!1,error:`设备「${e.name}」为只读或基础设施类型，不支持场景控制指令。`}:{ok:!0}:{ok:!1,error:"目标设备不存在或不属于当前目标楼层。"}}function us(e){return e?.category==="hvac"?[{value:"hvac.setpoint",label:"空调设温 (°C)",defaultVal:"24"}]:e?.category==="lighting"?[{value:"lighting.dimming",label:"照明调光 (%)",defaultVal:"60"},{value:"lighting.power",label:"照明开关 (true/false)",defaultVal:"true"}]:[{value:"lighting.dimming",label:"照明调光 (%)",defaultVal:"60"},{value:"lighting.power",label:"照明开关 (true/false)",defaultVal:"true"},{value:"hvac.setpoint",label:"空调设温 (°C)",defaultVal:"24"}]}function Cn(e){const n=us(e)[0];return{deviceId:e?.id??"",command:n.value,targetValue:n.defaultVal}}function Vl(e){return e.receipts.length?e.receipts.some(t=>t.status==="timeout"||t.status==="failed"||t.status==="rejected")?"timeout":e.receipts.every(t=>t.status==="verified_success")?"verified":"pending":"pending"}function Hl(e,t){const n=t.trim();if(e==="lighting.power"){const l=n.toLowerCase();return l==="true"?{ok:!0,value:!0}:l==="false"?{ok:!0,value:!1}:{ok:!1,error:"照明开关目标值仅支持 true 或 false。"}}if(e==="lighting.dimming"){if(!n)return{ok:!1,error:"照明调光目标值不能为空，请输入 0–100 的数值。"};const l=Number(n);return Number.isFinite(l)?l<0||l>100?{ok:!1,error:`照明调光目标值 ${l} 超出允许范围（0–100%）。`}:{ok:!0,value:l}:{ok:!1,error:`无效的照明调光目标值「${n}」，请输入 0–100 的数值。`}}if(e==="hvac.setpoint"){if(!n)return{ok:!1,error:"空调设定温度不能为空，请输入 16–32°C 的数值。"};const l=Number(n);return Number.isFinite(l)?l<16||l>32?{ok:!1,error:`空调设定温度 ${l}°C 超出允许范围（16–32°C）。`}:{ok:!0,value:l}:{ok:!1,error:`无效的空调设定温度「${n}」，请输入 16–32°C 的数值。`}}if(!n)return{ok:!1,error:`指令 ${e} 的目标值不能为空。`};const o=Number(n);return Number.isFinite(o)?{ok:!0,value:o}:{ok:!1,error:`指令 ${e} 的目标值「${n}」无效。`}}function Wl(e,t){const n=e.floors.find(p=>p.id===t);if(!n)return t;const o=e.buildings.find(p=>p.id===n.buildingId);return[(o?e.projects.find(p=>p.id===o.projectId):void 0)?.name,o?.name,n.name].filter(Boolean).join(" / ")}function ms(e,t){const n=e.floors.find(l=>l.id===t);return n?e.buildings.find(l=>l.id===n.buildingId)?.projectId??"":""}function Uo(e,t){if(t.level==="floor"&&e.floors.some(p=>p.id===t.floorId)){const p=e.floors.find($=>$.id===t.floorId),r=e.buildings.find($=>$.id===p.buildingId);return{projectId:r?.projectId??"",scopeFloorIds:[p.id],defaultCreateFloorId:p.id,scopeLabel:[r?.name,p.name].filter(Boolean).join(" ")||p.name}}if(t.level==="building"&&e.buildings.some(p=>p.id===t.buildingId)){const p=e.buildings.find(m=>m.id===t.buildingId),r=e.floors.filter(m=>m.buildingId===p.id).map(m=>m.id);return{projectId:p.projectId,scopeFloorIds:r,defaultCreateFloorId:r[0]??"",scopeLabel:p.name}}if(t.level==="project"&&e.projects.some(p=>p.id===t.projectId)){const p=e.projects.find($=>$.id===t.projectId),r=new Set(e.buildings.filter($=>$.projectId===p.id).map($=>$.id)),m=e.floors.filter($=>r.has($.buildingId)).map($=>$.id);return{projectId:p.id,scopeFloorIds:m,defaultCreateFloorId:m[0]??"",scopeLabel:p.name}}const n=e.floors.map(p=>p.id),o=n[0]??"";return{projectId:o?ms(e,o):e.projects[0]?.id??"",scopeFloorIds:n,defaultCreateFloorId:o,scopeLabel:e.projects.length>1?`全部项目（${e.projects.length}）`:e.projects[0]?.name??"当前范围"}}const qn={projectId:"",calendar:{projectId:"",version:1,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:""},rules:[]};async function Zl(e,t,n){let o=Ea(),l=!1,p="";const r=await t.getSpatialTree(),m=ta(r,n.scope);let $=Uo(m,o),g=$.projectId,u=$.scopeFloorIds,h=$.defaultCreateFloorId,w=$.scopeLabel,S=[],y=qn,I=[];const b=new Map;let c=[],B=0,ae=!1,te=!1,C="",ee="manual",Se="balanced",be="all",N=null,ge="",ue=!1,we="",xe="",Be=!1,Re=!1,Me="all",Fe=null,re="",E="";const k=t.mode==="demo",W=new Set,K=new Map;let ve=0,Ce="",Te=k?[{id:"ov-hvac-01",name:"东侧实验区 FCU-01",reason:"现场手动设为 22.5°C（剩 2h 18m 自动释放）"}]:[];const Y=k?[{id:"cmd-1",at:"今日 12:15",source:"自动排程",device:"西侧办公区主照明",action:"调光 → 50%",status:"verified"},{id:"cmd-2",at:"今日 10:42",source:"条件联动",device:"东侧实验区 FCU-01",action:"节能设定 → 24.5°C",status:"overridden"},{id:"cmd-3",at:"今日 08:12",source:"自动排程",device:"当前楼层空调机组",action:"OSS 动态预冷启动",status:"verified"},{id:"cmd-4",at:"昨日 21:30",source:"自动排程",device:"西侧办公区 VAV-02",action:"夜间关停",status:"timeout"}]:[],ne=k?[{id:"cbm-fcu-01",name:"FCU 滤网清洗与风机轴承检查",equipment:"东侧实验区 FCU-01",runtimeHours:482,thresholdHours:500,enabled:!0,lastReset:"2026-09-14（CMMS 关单自动重置）"},{id:"cbm-vav-02",name:"VAV 执行器行程标定与风阀巡检",equipment:"西侧办公区 VAV-02",runtimeHours:310,thresholdHours:600,enabled:!0,lastReset:"2026-10-02（CMMS 关单自动重置）"}]:[];let V=[];function R(){return h?b.get(h)??[]:[]}function U(){return k?[{id:"sch-morning",name:"工作日早间预冷与公区启动",windowLabel:`周一至周五 ｜ ${y.calendar.workdayStart} – ${y.calendar.workdayEnd}（节假日跳过）`,scope:`${w} 全部空调与公区照明`,ossManaged:!0,startHour:8.5,endHour:18.5,enabled:!0},{id:"sch-noon",name:"午间办公区柔光节能（50%）",windowLabel:"周一至周五 ｜ 12:15 – 13:45",scope:`${w} 开放办公区照明`,ossManaged:!1,startHour:12.25,endHour:13.75,enabled:!0},{id:"sch-night",name:"夜间值守巡检与非必要回路关闭",windowLabel:`每日 ｜ ${y.calendar.nightGuardStart} – 次日 ${y.calendar.nightGuardEnd}`,scope:`${w} 非实验室区域`,ossManaged:!1,startHour:21.5,endHour:6.5,enabled:!0}]:[]}let me=[];function qe(je,le){if(!je.batchId||je.floorId!==le.floorId)throw new Error("场景回执范围不一致。");const fe=[...le.actions];for(const A of je.receipts){const X=fe.findIndex(pe=>pe.deviceId===A.deviceId&&pe.command===A.command&&pe.targetValue===A.targetValue);if(X<0)throw new Error("场景回执的设备、指令或目标值不一致。");fe.splice(X,1)}const x=Vl(je);return fe.length&&x==="verified"?"pending":x}async function lt(){const je=++B,le=[...u],fe=g;te=!0,c.forEach(O=>O()),c=[];let x=!1;const[A,X,pe]=await Promise.all([Promise.allSettled(le.map(O=>t.listScenes(O))),fe?t.getRuntimeSettings(fe).catch(()=>(x=!0,qn)):Promise.resolve(qn),Promise.allSettled(le.map(O=>t.getFloorDevices(O)))]);if(ae||je!==B)return;W.clear();const Q=[];fe&&(X.projectId!==fe||X.rules.some(O=>O.projectId!==fe))&&(x=!0),ve=A.filter(O=>O.status==="rejected").length,x&&Q.push("项目策略读取失败");const Ee=new Map;A.forEach((O,P)=>{const f=le[P];O.status==="fulfilled"&&n.scope.allowedZoneIds?.length&&pe[P]?.status==="rejected"&&ve++,O.status==="rejected"&&Q.push(`${m.floors.find(ce=>ce.id===f)?.name??f} 场景读取失败`);const D=pe[P],Z=new Set(Ia(D?.status==="fulfilled"?D.value:[],f,n.scope).map(ce=>ce.id));if(O.status==="fulfilled")for(const ce of O.value)ce.floorId!==f||n.scope.allowedZoneIds?.length&&!ce.actions.every(Qe=>Z.has(Qe.deviceId))||Ee.has(ce.id)||Ee.set(ce.id,ce)}),S=Array.from(Ee.values()),y=x?qn:X,C=x?"":fe,b.clear();const Ke=[];le.forEach((O,P)=>{const f=pe[P];f?.status!=="fulfilled"&&(W.add(O),Q.push(`${m.floors.find(Z=>Z.id===O)?.name??O} 设备读取失败`));const D=f?.status==="fulfilled"?Ia(f.value,O,n.scope):[];b.set(O,D),Ke.push(...D)}),I=Ke,Ce=Q.join("；"),(!h||!le.includes(h))&&(h=le[0]??"");const _e=R();V=[Cn(_e[0])],me=U(),te=!1;for(const O of le){const P=t.subscribeFloorEvents(O,async f=>{if(ae||je!==B||f.type!=="control.receipt.updated")return;const D=K.get(f.batchId);if(!D||D.scene.floorId!==O)return;const Z=++D.revision;try{const ce=await t.getControlBatch(f.batchId);if(ae||je!==B||Z!==D.revision)return;if(ce.batchId!==f.batchId)throw new Error("返回的回执批次不一致。");const Qe=qe(ce,D.scene),Ve=Y.find(ot=>ot.batchId===f.batchId);Ve&&(Ve.status=Qe),N?.batchId===f.batchId&&(N=ce)}catch(ce){if(ae||je!==B||Z!==D.revision)return;E=ce instanceof Error?ce.message:"回执读取失败。"}ye()});c.push(P)}}await lt();function ye(){const je=ge.trim().toLowerCase(),le=je?S.filter(f=>`${f.name} ${f.description}`.toLowerCase().includes(je)):S,fe=y.rules.filter(f=>Ol.has(f.category)),x=be==="all"?fe:be==="cbm"?[]:fe.filter(f=>f.category===be),A=be==="all"||be==="cbm",X=Me==="issues"?Y.filter(f=>f.status!=="verified"):Y,pe=An.find(f=>f.id===Se)??An[1],Q=n.scope.canControlDevices,Ee=n.scope.canEditScenes,Ke=n.scope.canEditSettings,_e=n.scope.activeOverrides.find(f=>f.module==="settings"&&f.status==="active");e.innerHTML=`
      <div class="pacom-shell" style="position:relative;">
        <header class="pacom-header">
          <div class="pacom-header-top">
            <div class="pacom-title-group">
              <h1 class="pacom-title">场景</h1>
              ${ra({tree:m,session:n,scope:o,isOpen:l,searchKeyword:p})}
            </div>

            <div class="pacom-header-meta">
              ${ee==="rules"?Ke?_e?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>':""}
              ${k?`<button type="button" class="pacom-badge ${Te.length>0?"pacom-badge--warning":"pacom-badge--online"}" style="border:0; cursor:pointer; height:26px; padding:0 10px;" data-toggle-overrides="1" title="安全优先级：人工覆盖 > 快捷场景 > 条件联动 > 排程与节能">
                ${Te.length>0?`人工覆盖中：${Te.length} 台 ${ie("chevron-down",12)}`:`全部自动托管 ${ie("check",12)}`}
              </button>`:""}
              <button type="button" class="pacom-btn ${Re?"pacom-btn--primary":""}" data-toggle-cmdlog="1">执行日志（${Y.length}）</button>
              ${ee==="manual"?`<button class="pacom-btn pacom-btn--primary" data-toggle-create="1" ${Ee?"":"disabled"}>${ue?"收起表单":"+ 新建场景"}</button>`:ee==="schedule_oss"?'<button class="pacom-btn" data-go-settings="1">调整工作日历 →</button>':""}
            </div>
          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="场景分类">
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${ee==="manual"}" data-scene-tab="manual">快捷场景${ve===0?`（${S.length}）`:ve<u.length?`（已读 ${S.length}）`:""}</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${ee==="schedule_oss"}" data-scene-tab="schedule_oss">排程与节能</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${ee==="rules"}" data-scene-tab="rules">条件联动（${fe.length+ne.length}）</button>
          </nav>
        </header>

        ${Be?`
            <div class="pacom-briefing-pop" style="width:380px;" role="dialog" aria-label="人工覆盖设备管理">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <div>
                  <strong style="font-size:14px; font-weight:500;">人工覆盖中设备（${Te.length}）</strong>
                  <div class="pacom-row-sub">自动排程与节能策略已暂停，释放后恢复托管</div>
                </div>
                <button type="button" class="pacom-drawer-close" data-toggle-overrides="1" aria-label="关闭">${ie("x",16)}</button>
              </div>
              ${Te.length===0?'<div class="pacom-info-banner">当前无人工覆盖设备，所有可控设备均按自动策略运行。</div>':Te.map(f=>`
                        <div class="pacom-receipt-item">
                          <div>
                            <div style="font-weight:500; font-size:13px;">${a(f.name)}</div>
                            <div class="pacom-row-sub">${a(f.reason)}</div>
                          </div>
                          <button type="button" class="pacom-btn" data-release-one="${a(f.id)}" ${Q?"":"disabled"}>恢复自动</button>
                        </div>`).join("")}
              ${Te.length>0?`<button type="button" class="pacom-btn pacom-btn--primary" data-release-all-overrides="1" ${Q?"":"disabled"}>一键全部恢复自动策略</button>`:""}
            </div>`:""}

        ${Re?`
            <aside class="pacom-drawer-side" role="dialog" aria-label="策略指令执行流水">
              <div style="padding:14px 18px; border-bottom:var(--hw) solid var(--pacom-border-subtle); display:flex; justify-content:space-between; align-items:center; gap:8px;">
                <div>
                  <strong style="font-size:15px; font-weight:500;">策略执行日志（Viewing Commands）</strong>
                  <div class="pacom-row-sub">自动排程、联动与场景下发的实时回读流水</div>
                </div>
                <button type="button" class="pacom-drawer-close" data-toggle-cmdlog="1" aria-label="关闭执行日志">${ie("x",16)}</button>
              </div>
              <div style="padding:10px 18px; border-bottom:var(--hw) solid var(--pacom-border-subtle); display:flex; justify-content:space-between; align-items:center;">
                <div class="pacom-tabs">
                  <button class="pacom-tab" aria-selected="${Me==="all"}" data-log-filter="all">全部（${Y.length}）</button>
                  <button class="pacom-tab" aria-selected="${Me==="issues"}" data-log-filter="issues">异常与被覆盖</button>
                </div>
                <span class="pacom-row-sub">共 ${X.length} 条</span>
              </div>
              ${!k&&!X.length?'<p class="pacom-row-sub">本次访问尚无符合条件的执行记录。</p>':""}
              <div style="flex:1; overflow-y:auto; padding:12px 18px; display:flex; flex-direction:column; gap:8px;">
                ${X.map(f=>`
                    <div class="pacom-receipt-item" style="align-items:flex-start;">
                      <div style="display:flex; flex-direction:column; gap:2px;">
                        <div style="display:flex; align-items:center; gap:6px;">
                          <strong style="font-size:13px;">${a(f.device)}</strong>
                          <span class="pacom-badge pacom-badge--neutral">${a(f.source)}</span>
                        </div>
                        <span class="pacom-row-sub">${a(f.action)} ｜ ${a(f.at)}</span>
                      </div>
                      <span class="pacom-badge ${f.status==="verified"?"pacom-badge--online":f.status==="pending"?"pacom-badge--accent":f.status==="overridden"?"pacom-badge--warning":"pacom-badge--critical"}">
                        ${f.status==="verified"?"回读确认":f.status==="pending"?"等待回读":f.status==="overridden"?"覆盖跳过":"执行异常/超时"}
                      </span>
                    </div>`).join("")}
              </div>
            </aside>`:""}

        <div class="pacom-content-page" style="padding:6px 4px 28px;">
          ${re?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${a(re)}</span></div>`:""}
          ${Ce?`<div class="pacom-alert-banner" role="status">${a(Ce)} <button class="pacom-btn" data-retry-scenes>重新读取</button></div>`:""}
          ${E?`<div class="pacom-alert-banner">${a(E)}</div>`:""}

          ${ee==="manual"?`
              ${N?`
                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <div style="display:flex; align-items:center; gap:8px;">
                        <h2 class="pacom-section-title">最近执行逐设备回执</h2>
                        <span class="pacom-badge pacom-badge--accent">批次 ${a(N.batchId)}</span>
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
                            ${N.receipts.map(f=>`
                                <tr>
                                  <td><code style="font-size:12px;">${a(f.deviceId)}</code></td>
                                  <td>${a(f.command)}</td>
                                  <td>${a(String(f.targetValue))}${f.errorMessage?`<div class="pacom-row-sub" style="color:var(--pacom-status-critical);">${a(f.errorMessage)}</div>`:""}</td>
                                  <td>
                                    <span class="pacom-badge ${f.status==="verified_success"?"pacom-badge--online":f.status==="timeout"?"pacom-badge--critical":"pacom-badge--accent"}">${a(f.status)}</span>
                                  </td>
                                </tr>`).join("")}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </section>`:""}

              ${ue?(()=>{const f=R();return`
                  <section class="pacom-section">
                    <h2 class="pacom-section-title">新建快捷场景（多设备动作编排）</h2>
                    <form class="pacom-settings-card" data-role="new-scene-form">
                      ${u.length>1?`
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title">目标楼层</span>
                              <span class="pacom-setting-desc">当前为多楼层范围，请明确新场景归属的具体楼层</span>
                            </div>
                            <div class="pacom-setting-control" style="width:min(320px,100%);">
                              <select class="pacom-select" name="createFloorId" data-create-floor aria-label="目标楼层" ${te?"disabled":""}>
                                ${u.map(D=>`<option value="${a(D)}" ${D===h?"selected":""}>${a(Wl(m,D))}</option>`).join("")}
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
                          <span class="pacom-setting-title">联动动作列表（${V.length} 条）</span>
                          <button type="button" class="pacom-btn" data-add-draft-action="1" ${te||f.length===0?"disabled":""}>+ 添加动作行</button>
                        </div>
                        ${f.length===0?'<div class="pacom-info-banner">当前目标楼层暂无可控设备，无法添加场景动作。</div>':V.map((D,Z)=>{const ce=f.find(Ve=>Ve.id===D.deviceId)??f[0],Qe=us(ce);return`
                            <div style="display:grid; grid-template-columns:1.2fr 1fr 110px auto; gap:8px; align-items:center;">
                              <select class="pacom-select" name="draftDevice-${Z}" data-draft-dev="${Z}" aria-label="目标设备" ${te?"disabled":""}>
                                ${f.map(Ve=>`<option value="${a(Ve.id)}" ${Ve.id===D.deviceId?"selected":""}>${a(Ve.name)}</option>`).join("")}
                              </select>
                              <select class="pacom-select" name="draftCommand-${Z}" data-draft-cmd="${Z}" aria-label="执行指令" ${te?"disabled":""}>
                                ${Qe.map(Ve=>`<option value="${Ve.value}" ${D.command===Ve.value?"selected":""}>${a(Ve.label)}</option>`).join("")}
                              </select>
                              <input class="pacom-input" name="draftTargetValue-${Z}" data-draft-val="${Z}" value="${a(D.targetValue)}" placeholder="目标值" aria-label="目标值" ${te?"disabled":""} />
                              <button type="button" class="pacom-btn pacom-btn--ghost" data-del-draft-action="${Z}" ${V.length<=1?"disabled":""}>移除</button>
                            </div>`}).join("")}
                      </div>
                      <div class="pacom-setting-row" style="justify-content:flex-end;">
                        <button class="pacom-btn" type="button" data-toggle-create="1">取消</button>
                        <button class="pacom-btn pacom-btn--primary" type="submit" ${!Ee||te||!h||f.length===0?"disabled":""}>保存场景</button>
                      </div>
                    </form>
                  </section>`})():""}

              <div class="pacom-table-toolbar" style="padding:0; border:0;">
                <input class="pacom-input" name="sceneSearch" style="max-width:300px;" data-scene-search placeholder="搜索快捷场景名称或说明…" value="${a(ge)}" aria-label="搜索快捷场景" />
                <span class="pacom-row-sub">${ve?"已读取的场景":`共 ${le.length} 个一键场景`}</span>
              </div>

              <div style="display:grid; grid-template-columns:repeat(auto-fill,minmax(320px,1fr)); gap:14px;">
                ${le.length===0?`<div class="pacom-card" style="grid-column:1/-1;"><div class="pacom-empty-state"><strong>${ve?"当前范围的场景尚未读全":"暂无匹配场景"}</strong><span>可清空搜索条件或点击右上角新建快捷场景。</span></div></div>`:le.map(f=>{const D=Nl(f),Z=f.actions.slice(0,3).map(ce=>{const Qe=I.find(ot=>ot.id===ce.deviceId)?.name.replace(/^东侧实验区\s*|^西侧办公区\s*/,"")??ce.deviceId,Ve=ce.command==="lighting.dimming"?`亮度 ${ce.targetValue}%`:ce.command==="hvac.setpoint"?`设温 ${ce.targetValue}°C`:ce.targetValue?"开启":"关闭";return`<span class="pacom-badge pacom-badge--neutral">${a(Qe)} → ${a(Ve)}</span>`}).join("");return`
                            <section class="pacom-card" style="gap:10px;">
                              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                                <strong style="font-size:15px; font-weight:500;">${a(f.name)}</strong>
                                <div style="display:flex; gap:4px; flex-wrap:wrap;">
                                  ${D.map(ce=>`<span class="pacom-badge pacom-badge--accent">${a(ce)}</span>`).join("")}
                                  <span class="pacom-badge pacom-badge--neutral">${f.actions.length} 动作</span>
                                </div>
                              </div>
                              <p style="margin:0; font-size:13px; color:var(--pacom-text-secondary); line-height:20px;">${a(f.description)}</p>
                              <div style="display:flex; gap:6px; flex-wrap:wrap;">${Z}</div>
                              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle); margin-top:auto;">
                                <div class="pacom-row-sub">
                                  最近执行：${a(f.lastExecutedAt?f.lastExecutedAt.slice(5,16).replace("T"," "):"尚未执行")}
                                </div>
                                <button class="pacom-btn pacom-btn--primary" data-exec-scene="${a(f.id)}" ${Q?"":"disabled"}>一键执行</button>
                              </div>
                            </section>`}).join("")}
              </div>`:ee==="schedule_oss"?k?`
                <div class="pacom-kpi-strip pacom-kpi-strip--3" role="region" aria-label="优化启停运行状态">
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">当前优化启停模式</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${pe.title}</div>
                    <span class="pacom-kpi-delta">${pe.estSaving}</span>
                  </div>
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">明日预测预启动时刻</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${pe.predictedStart}</div>
                    <span class="pacom-kpi-delta">结合室外气象与热惯性动态计算</span>
                  </div>
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">本周累计节省运行工时</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${pe.savedHours}</div>
                    <span class="pacom-kpi-delta">当前人工覆盖挂起：${Te.length} 台</span>
                  </div>
                </div>

                <section class="pacom-section">
                  <div class="pacom-section-head">
                    <h2 class="pacom-section-title">智能启停节能策略（OSS）</h2>
                    <span class="pacom-row-sub">作用于下方标记为「OSS 托管」的排程</span>
                  </div>
                  <div class="pacom-mode-grid">
                    ${An.map(f=>`
                      <button type="button" class="pacom-mode-card" aria-pressed="${Se===f.id}" data-oss-mode="${f.id}" ${Q?"":"disabled"}>
                        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                          <strong style="font-size:15px; font-weight:500;">${f.title}</strong>
                          <span class="pacom-badge ${Se===f.id?"pacom-badge--online":"pacom-badge--neutral"}">${Se===f.id?"当前生效":f.badge}</span>
                        </div>
                        <span class="pacom-setting-desc">${f.desc}</span>
                        <span class="pacom-row-sub" style="margin-top:4px; color:var(--pacom-text-primary); font-weight:500;">${f.estSaving}</span>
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
                          ${me.map(f=>`
                              <tr>
                                <td>
                                  <div style="font-weight:500; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                    <span>${a(f.name)}</span>
                                    ${f.ossManaged?'<span class="pacom-badge pacom-badge--accent">OSS 托管</span>':""}
                                  </div>
                                  <div class="pacom-row-sub">${a(f.windowLabel)}</div>
                                </td>
                                <td>${Ul(f.startHour,f.endHour,f.enabled)}</td>
                                <td><span class="pacom-row-sub">${a(f.scope)}</span></td>
                                <td>
                                  <div style="display:flex; justify-content:flex-end; align-items:center; gap:8px;">
                                    <span class="pacom-row-sub">${f.enabled?"已启用":"已暂停"}</span>
                                    <button
                                      type="button"
                                      class="pacom-switch"
                                      role="switch"
                                      aria-checked="${f.enabled}"
                                      aria-label="切换排程 ${a(f.name)}"
                                      data-toggle-schedule="${a(f.id)}"
                                      ${Q?"":"disabled"}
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
                      ${["all","lighting","hvac","alarm_rules","cbm"].map(f=>{const D=f==="all"?"全部":Oo[f]??f,Z=f==="all"?fe.length+ne.length:f==="cbm"?ne.length:fe.filter(ce=>ce.category===f).length;return`
                            <button type="button" class="pacom-count-pill" aria-pressed="${be===f}" data-rule-cat="${f}">
                              <span>${D}</span><span class="pacom-count-num">${Z}</span>
                            </button>`}).join("")}
                    </div>
                  </div>
                  <div class="pacom-settings-card">
                    ${x.map(f=>{const D=Fe===f.id;return`
                          <div class="pacom-setting-row" style="flex-direction:column; align-items:stretch; gap:10px;">
                            <div style="display:flex; align-items:center; justify-content:space-between; gap:16px; flex-wrap:wrap;">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">
                                  <span class="pacom-badge pacom-badge--accent">${a(Oo[f.category]??f.category)}</span>
                                  <span>${a(f.name)}</span>
                                  <span class="pacom-badge pacom-badge--neutral">v${f.version}</span>
                                </span>
                                <span class="pacom-setting-desc">${a(f.summary)} ｜ 范围：${a(f.scopeLabel)} ｜ 回执：${a(f.receiptSummary??"暂无回执")}</span>
                              </div>
                              <div class="pacom-setting-control">
                                <button type="button" class="pacom-btn pacom-btn--ghost" data-expand-rule="${a(f.id)}">${D?"收起逻辑":"查看逻辑"}</button>
                                <span class="pacom-row-sub">${f.enabled?"已启用":"已停用"}</span>
                                <button
                                  type="button"
                                  class="pacom-switch"
                                  role="switch"
                                  aria-checked="${f.enabled?"true":"false"}"
                                  aria-label="切换 ${a(f.name)}"
                                  data-toggle-strategy-rule="${a(f.id)}"
                                  data-rule-ver="${f.version}"
                                  data-rule-next="${!f.enabled}"
                                  ${Ke?"":"disabled"}
                                >
                                  <span class="pacom-switch-thumb"></span>
                                </button>
                              </div>
                            </div>
                            ${D?`
                                <div class="pacom-control-box" style="gap:6px; font-size:12px;">
                                  ${k?`<div><strong>IF 触发条件：</strong>${f.category==="hvac"?"室外气象/室内 CO₂ 连续 10 分钟超出舒适基线":f.category==="lighting"?"功能区连续 15 分钟无人占用且照度 > 350 lx":"监测点连续 3 个心跳周期越限或断流"}</div>
                                  <div><strong>THEN 执行动作：</strong>自动下发边界内节能指令并等待网关逐设备回读（人工覆盖状态自动跳过）</div>`:`<div>${a(f.summary)}</div>`}
                                  <div class="pacom-row-sub">作用范围：${a(f.scopeLabel)} ｜ 当前版本：v${f.version} ｜ 最近同步：${a(f.receiptSummary??"暂无回执")}</div>
                                </div>`:""}
                          </div>`}).join("")}
                    ${A?ne.map(f=>{const D=Math.min(100,Math.round(f.runtimeHours/f.thresholdHours*100));return`
                                <div class="pacom-setting-row">
                                  <div class="pacom-setting-meta" style="gap:6px;">
                                    <span class="pacom-setting-title">
                                      <span class="pacom-badge pacom-badge--online">工时维保 CBM</span>
                                      <span>${a(f.name)}</span>
                                      <span class="pacom-badge ${D>=90?"pacom-badge--warning":"pacom-badge--neutral"}">${f.runtimeHours} / ${f.thresholdHours} h（${D}%）</span>
                                    </span>
                                    <div class="pacom-progress-track" style="max-width:340px;">
                                      <div class="pacom-progress-fill" style="width:${D}%; background:${D>=90?"var(--pacom-status-warning)":"var(--pacom-status-online)"};"></div>
                                    </div>
                                    <span class="pacom-setting-desc">绑定设备：${a(f.equipment)} ｜ 上次重置：${a(f.lastReset)}</span>
                                  </div>
                                  <div class="pacom-setting-control">
                                    <span class="pacom-row-sub">${f.enabled?"监测中":"已停用"}</span>
                                    <button type="button" class="pacom-switch" role="switch" aria-checked="${f.enabled}" data-toggle-cbm="${a(f.id)}" aria-label="切换 ${a(f.name)}" ${Ke?"":"disabled"}>
                                      <span class="pacom-switch-thumb"></span>
                                    </button>
                                  </div>
                                </div>`}).join(""):""}
                  </div>
                </section>`}
        </div>
      </div>
    `,Wa(e,{onToggle:()=>{l=!l,ye(),l&&e.querySelector("[data-global-space-search]")?.focus()},onSearch:f=>{p=f,ye();const D=e.querySelector("[data-global-space-search]");D&&(D.focus(),D.setSelectionRange(f.length,f.length))},onPick:f=>{o=f,l=!1,$=Uo(m,f),g=$.projectId,u=$.scopeFloorIds,h=$.defaultCreateFloorId,w=$.scopeLabel,N=null,k||(Y.length=0),K.clear(),Ce="",re="",E="",te=!0,ye(),lt().then(()=>ye())}}),e.querySelectorAll("[data-scene-tab]").forEach(f=>{f.addEventListener("click",()=>{ee=f.dataset.sceneTab??"manual",re="",ye()})}),e.querySelectorAll("[data-toggle-overrides]").forEach(f=>{f.addEventListener("click",()=>{Be=!Be,ye()})}),e.querySelector("[data-release-all-overrides]")?.addEventListener("click",()=>{Q&&(Te=[],re="已释放全部人工覆盖设备，自动节能策略已恢复托管。",ye())}),e.querySelectorAll("[data-release-one]").forEach(f=>{f.addEventListener("click",()=>{if(!Q)return;const D=f.dataset.releaseOne;Te=Te.filter(Z=>Z.id!==D),re="已恢复该设备的自动策略托管。",ye()})}),e.querySelectorAll("[data-toggle-cmdlog]").forEach(f=>{f.addEventListener("click",()=>{Re=!Re,ye()})}),e.querySelectorAll("[data-log-filter]").forEach(f=>{f.addEventListener("click",()=>{Me=f.dataset.logFilter??"all",ye()})}),e.querySelector("[data-close-batch]")?.addEventListener("click",()=>{N=null,ye()}),e.querySelector("[data-go-settings]")?.addEventListener("click",()=>{window.location.hash="#settings"}),e.querySelectorAll("[data-oss-mode]").forEach(f=>{f.addEventListener("click",()=>{if(!Q)return;const D=f.dataset.ossMode;if(!D)return;Se=D;const Z=An.find(ce=>ce.id===D);re=`已切换至「${Z?.title??D}」模式（明日预测启动 ${Z?.predictedStart??""}）。`,ye()})}),e.querySelectorAll("[data-toggle-schedule]").forEach(f=>{f.addEventListener("click",()=>{if(!Q)return;const D=f.dataset.toggleSchedule,Z=me.find(ce=>ce.id===D);Z&&(Z.enabled=!Z.enabled,re=`排程「${Z.name}」已${Z.enabled?"恢复启用":"临时暂停"}。`,ye())})}),e.querySelectorAll("[data-rule-cat]").forEach(f=>{f.addEventListener("click",()=>{be=f.dataset.ruleCat??"all",ye()})}),e.querySelectorAll("[data-expand-rule]").forEach(f=>{f.addEventListener("click",()=>{const D=f.dataset.expandRule??null;Fe=Fe===D?null:D,ye()})}),e.querySelectorAll("[data-toggle-cbm]").forEach(f=>{f.addEventListener("click",()=>{if(!Ke)return;const D=ne.find(Z=>Z.id===f.dataset.toggleCbm);D&&(D.enabled=!D.enabled,re=`工时维保规则「${D.name}」已${D.enabled?"启用":"停用"}。`,ye())})}),e.querySelectorAll("[data-toggle-strategy-rule]").forEach(f=>{f.addEventListener("click",async()=>{const D=g,Z=B,ce=f.dataset.toggleStrategyRule,Qe=y.rules.find(Ve=>Ve.id===ce&&Ve.projectId===D);if(!(!Ke||!Qe||te||C!==D||o.level==="all-projects"&&m.projects.length!==1)){E="";try{if(await t.toggleRuntimeRule(Qe.id,f.dataset.ruleNext==="true",Qe.version),ae||Z!==B)return;const Ve=await t.getRuntimeSettings(D);if(ae||Z!==B)return;if(Ve.projectId!==D||Ve.rules.some(ot=>ot.projectId!==D))throw new Error("返回的规则范围与当前项目不一致。");y=Ve,re="条件联动规则已更新。"}catch(Ve){if(ae||Z!==B)return;E=Ve instanceof Error?Ve.message:String(Ve)}ye()}})}),e.querySelectorAll("[data-toggle-create]").forEach(f=>{f.addEventListener("click",()=>{!Ee&&!ue||(ue=!ue,ye())})}),e.querySelector("[data-create-floor]")?.addEventListener("change",f=>{const D=f.currentTarget.value;if(u.includes(D)){h=D;const Z=R();V=[Cn(Z[0])],E="",ye()}});const O=e.querySelector('[data-role="new-scene-form"]');O?.querySelector('input[name="name"]')?.addEventListener("input",f=>{we=f.currentTarget.value}),O?.querySelector('input[name="description"]')?.addEventListener("input",f=>{xe=f.currentTarget.value}),e.querySelector("[data-add-draft-action]")?.addEventListener("click",()=>{if(!Ee||te)return;const f=R();V.push(Cn(f[0])),ye()}),e.querySelectorAll("[data-del-draft-action]").forEach(f=>{f.addEventListener("click",()=>{if(!Ee)return;const D=Number(f.dataset.delDraftAction);V.length>1&&(V.splice(D,1),ye())})}),e.querySelectorAll("[data-draft-dev]").forEach(f=>{f.addEventListener("change",()=>{if(!Ee)return;const D=V[Number(f.dataset.draftDev)];if(!D)return;D.deviceId=f.value;const Z=R().find(ce=>ce.id===f.value);if(Z&&!No(Z,D.command).ok){const ce=Cn(Z);D.command=ce.command,D.targetValue=ce.targetValue}ye()})}),e.querySelectorAll("[data-draft-cmd]").forEach(f=>{f.addEventListener("change",()=>{if(!Ee)return;const D=V[Number(f.dataset.draftCmd)];D&&(D.command=f.value)})}),e.querySelectorAll("[data-draft-val]").forEach(f=>{f.addEventListener("change",()=>{if(!Ee)return;const D=V[Number(f.dataset.draftVal)];D&&(D.targetValue=f.value)})}),e.querySelector("[data-scene-search]")?.addEventListener("input",f=>{const D=f.currentTarget,Z=D.selectionStart??D.value.length;ge=D.value,ye();const ce=e.querySelector("[data-scene-search]");ce&&(ce.focus(),ce.setSelectionRange(Z,Z))}),e.querySelector("[data-retry-scenes]")?.addEventListener("click",()=>void lt().then(ye)),e.querySelectorAll("[data-exec-scene]").forEach(f=>{f.addEventListener("click",async()=>{if(!Q)return;E="";const D=S.find(ce=>ce.id===f.dataset.execScene),Z=B;try{if(!D||te||W.has(D.floorId)||f.disabled)return;f.disabled=!0;const ce=await t.executeScene(D.id);if(ae||Z!==B)return;const Qe=qe(ce,D);K.set(ce.batchId,{scene:D,revision:0}),N=ce,D.lastExecutedAt=ce.createdAt,Y.unshift({id:`cmd-${Date.now()}`,batchId:N.batchId,at:"刚刚",source:"快捷场景",device:D?.name??"快捷场景",action:`${N.receipts.length} 台设备联动下发`,status:Qe}),ye()}catch(ce){if(ae||Z!==B)return;E=ce instanceof Error?ce.message:String(ce),ye()}})}),e.querySelector('[data-role="new-scene-form"]')?.addEventListener("submit",async f=>{if(f.preventDefault(),!Ee||te)return;const D=new FormData(f.currentTarget);we=String(D.get("name")??we),xe=String(D.get("description")??xe),E="";const Z=h,ce=Z?ms(m,Z):"";if(!ce||!Z||!u.includes(Z)){E="当前无可用的已授权项目或楼层，无法创建场景。",ye();return}const Qe=R(),Ve=[];for(let ot=0;ot<V.length;ot++){const Ye=V[ot];if(!Ye.deviceId){E=`第 ${ot+1} 条动作未选择有效目标设备。`,ye();return}const ke=Qe.find(bt=>bt.id===Ye.deviceId);if(!ke||ke.floorId&&ke.floorId!==Z){E=`第 ${ot+1} 条动作的目标设备不属于当前目标楼层，请重新选择。`,ye();return}const Ue=No(ke,Ye.command);if(!Ue.ok){E=`第 ${ot+1} 条动作指令与设备能力不匹配：${Ue.error}`,ye();return}const ze=Hl(Ye.command,Ye.targetValue);if(!ze.ok){E=`第 ${ot+1} 条动作参数无效：${ze.error}`,ye();return}Ve.push({deviceId:Ye.deviceId,command:Ye.command,targetValue:ze.value})}try{await t.createScene({projectId:ce,floorId:Z,name:we,description:xe,actions:Ve}),we="",xe="",await lt(),ue=!1,re=`快捷场景已保存（共绑定 ${Ve.length} 条联动动作）。`,ye()}catch(ot){E=ot instanceof Error?ot.message:String(ot),ye()}})}ye();const Je=()=>{ae||(ae=!0,B+=1,c.forEach(je=>je()),c=[])};return window.addEventListener("hashchange",Je,{once:!0}),Je}const Vo={calendar:{label:"工作时间",icon:"calendar",subtitle:"配置工作日作息时段、夜间值守窗口、法定节假日跳过与特殊例外日期。"},energy_weather:{label:"能耗计费",icon:"zap",subtitle:"维护室外气象数据源、计费与能效面积、电价计费模式及区域电网碳排放因子。"},guardrails:{label:"控制参数",icon:"shield-check",subtitle:"设定空调温区安全限值、人工覆盖自动释放时长、指令回读超时及默认参数模板。"},notifications:{label:"消息通知",icon:"bell",subtitle:"管理每日晨间简报、夜间静默免打扰、按工作组分流推送及超时自动派单规则。"}};function ln(e,t){return e.length===0?'<div class="pacom-empty-state"><strong>暂无关联策略项</strong><span>当前分类下尚未绑定后台规则。</span></div>':e.map(n=>`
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
      </div>`).join("")}async function Gl(e,t,n){let o="calendar",l=Ea(),p=!1,r="";const m=ta(await t.getSpatialTree(),n.scope);function $(re){return re.level!=="all-projects"&&m.projects.some(E=>E.id===re.projectId)?re.projectId:m.projects[0]?.id??""}function g(re=""){return{projectId:re,calendar:{projectId:re,version:1,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:""},rules:[]}}function u(re){const E=m.projects.find(Te=>Te.id===re)?.name??"当前项目",W=m.buildings.filter(Te=>Te.projectId===re)[0],K=W?m.floors.find(Te=>Te.buildingId===W.id):void 0,ve=W?`${E} / ${W.name}`:E,Ce=W&&K?`${W.name} ${K.name}`:ve;return[{id:"nr-1",groupName:"暖通运维组",scope:ve,severity:"严重与重要",channels:"短信 + 站内",enabled:!0},{id:"nr-2",groupName:"强电照明组",scope:Ce,severity:"仅严重告警",channels:"站内 + 邮件",enabled:!0},{id:"nr-3",groupName:"园区物业值班组",scope:`${E}（全项目）`,severity:"全部告警",channels:"站内横幅",enabled:!0}]}let h=$(l),w="",S=0,y=!1,I="",b=g(""),c=b.calendar.workdayStart,B=b.calendar.workdayEnd,ae=!0,te=[];const C=[{id:"sd-1",date:"2026-11-28",label:"实验室周末科研加班",mode:"保持工作日工况"}];let ee="flat";const Se=t.mode!=="demo",be={weatherSource:"regional_station",billingArea:"34656.3",tariffYuan:"0.86",tariffPeak:"1.18",tariffFlat:"0.78",tariffValley:"0.36",carbonFactor:"0.5271"},N={minTemp:"20",maxTemp:"27",overrideAutoRelease:"4h",readbackTimeoutSec:"10"},ge={enabled:!0,delayMin:"15",defaultGroup:"暖通运维组",deduplicate:!0},ue={dailyDigest:!0,dailyDigestTime:"08:30",quietHours:!0};let we=u(h),xe="",Be="";async function Re(re,E=!0){const k=++S;if(h=re,w="",y=!!re,I="",te=[],xe="",Be="",we=u(re),!re){b=g(""),c=b.calendar.workdayStart,B=b.calendar.workdayEnd,y=!1,Fe();return}E&&Fe();try{const W=await t.getRuntimeSettings(re);if(k!==S||h!==re)return;b={...W,projectId:re,calendar:{...W.calendar,projectId:re}},w=re,c=b.calendar.workdayStart,B=b.calendar.workdayEnd,y=!1,Fe()}catch(W){if(k!==S||h!==re)return;const K=ia(W);w="",b=g(""),y=!1,I=K.status==="forbidden"?"当前账号无权查看该项目运行设置（403）":`运行设置加载失败：${K.detail}`,Fe()}}function Me(){return`
      <aside class="pacom-unified-rail" aria-label="运行设置菜单">
        <div class="pacom-unified-group">
          ${["calendar","energy_weather","guardrails","notifications"].map(E=>{const k=Vo[E];return`
                <button type="button" class="pacom-unified-item" aria-current="${o===E}" data-stab="${E}">
                  ${ie(k.icon,16)}
                  <span>${k.label}</span>
                </button>`}).join("")}
        </div>
      </aside>
    `}function Fe(){const re=!!h&&!y&&!I&&w===h&&b.projectId===h,E=n.scope.canEditSettings&&re,k=n.scope.activeOverrides.find(Y=>Y.module==="settings"&&Y.status==="active"),W=m.projects.find(Y=>Y.id===h)?.name??"当前项目",K=re?b.rules.filter(Y=>Y.category==="weather_area"):[],ve=re?b.rules.filter(Y=>Y.category==="metering_carbon"):[],Ce=re?b.rules.filter(Y=>Y.category==="templates"):[],Te=Vo[o];e.innerHTML=`
      <div class="pacom-shell">
        <header class="pacom-header">
          <div class="pacom-header-top">
            <div class="pacom-title-group">
              <h1 class="pacom-title">运行设置</h1>
              ${ra({tree:m,session:n,scope:l,maxGranularity:"project",isOpen:p,searchKeyword:r})}
            </div>
            <div class="pacom-header-meta">
              ${y?'<span class="pacom-badge pacom-badge--neutral">正在加载…</span>':n.scope.canEditSettings?k?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>'}
            </div>
          </div>
        </header>

        <div class="pacom-unified-sheet">
          ${Me()}
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head">
                <h2 class="pacom-unified-title">${Te.label}</h2>
                <p class="pacom-unified-subtitle">${Te.subtitle}</p>
              </div>
              ${k?`<div class="pacom-banner pacom-banner--ok">
                      <div class="pacom-banner-text">
                        <span class="pacom-banner-title">临时提权生效中（运行设置 ｜ ${k.durationHours}h）</span>
                        <span class="pacom-banner-sub">审批人：${a(k.approvedBy)} ｜ 到期自动收回：${a(k.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${a(k.reason)}</span>
                      </div>
                    </div>`:""}
              ${xe?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${a(xe)}</span></div>`:""}
              ${I?`<div class="pacom-alert-banner">${a(I)}</div>`:""}
              ${Be?`<div class="pacom-alert-banner">${a(Be)}</div>`:""}

              ${o==="calendar"?`
                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">工作时间与夜间值守基准</h2>
                      <span class="pacom-badge pacom-badge--neutral">${re?`版本 v${b.calendar.version}`:y?"加载中…":"未就绪"}</span>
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
                          <input class="pacom-input" name="calWorkdayEnd" style="width:116px;" type="time" data-cal-end value="${a(B)}" aria-label="工作日下班时间" ${E?"":"disabled"} />
                        </div>
                      </div>
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">夜间值守巡检窗口（服务端下发）</span>
                          <span class="pacom-setting-desc">当前日历接口仅保存工作日起止时间，夜间值守窗口按服务端回读展示。</span>
                        </div>
                        <div class="pacom-setting-control">
                          <input class="pacom-input" name="calNightGuardStart" style="width:116px;" type="time" data-night-start value="${a(b.calendar.nightGuardStart)}" aria-label="夜间值守开始" disabled />
                          <span class="pacom-row-sub">至次日</span>
                          <input class="pacom-input" name="calNightGuardEnd" style="width:116px;" type="time" data-night-end value="${a(b.calendar.nightGuardEnd)}" aria-label="夜间值守结束" disabled />
                        </div>
                      </div>
${Se?'<div class="pacom-row-sub">节假日与例外日期尚未接入。</div>':`                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">自动跳过中国法定节假日</span>
                          <span class="pacom-setting-desc">节假日期间自动挂起工作日早间启动排程，避免无人空转耗能</span>
                        </div>
                        <div class="pacom-setting-control">
                          <span class="pacom-row-sub">${ae?"已开启":"已关闭"}</span>
                          <button type="button" class="pacom-switch" role="switch" aria-checked="${ae}" data-toggle-holiday="1" aria-label="自动跳过法定节假日" ${E?"":"disabled"}>
                            <span class="pacom-switch-thumb"></span>
                          </button>
                        </div>
                      </div>
`}
                      <div class="pacom-setting-row" style="justify-content:flex-end;">
                        <button class="pacom-btn" data-preview-impact="1" ${re?"":"disabled"}>预览受影响规则</button>
                        <button class="pacom-btn pacom-btn--primary" data-save-cal="1" ${E?"":"disabled"}>保存并校验版本</button>
                      </div>
                    </div>
                  </section>

${Se?"":`                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">特殊例外日期（加班 / 接待覆盖默认日历）</h2>
                      <span class="pacom-row-sub">共 ${C.length} 条</span>
                    </div>
                    <div class="pacom-settings-card">
                      ${C.map(Y=>`
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title"><span>${a(Y.date)}</span><span class="pacom-badge pacom-badge--accent">${a(Y.mode)}</span></span>
                              <span class="pacom-setting-desc">${a(Y.label)}</span>
                            </div>
                            <button type="button" class="pacom-btn pacom-btn--ghost" data-del-sd="${a(Y.id)}" ${E?"":"disabled"}>移除</button>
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
                                ${te.map(Y=>`
                                    <tr>
                                      <td>
                                        <div style="font-weight:450;">${a(Y.ruleName)}</div>
                                        ${Y.conflictWarning?`<div class="pacom-row-sub" style="color:var(--pacom-status-critical);">${a(Y.conflictWarning)}</div>`:""}
                                      </td>
                                      <td>${a(Y.beforeWindow)}</td>
                                      <td><strong>${a(Y.afterWindow)}</strong></td>
                                      <td>
                                        <span class="pacom-badge ${Y.conflictWarning?"pacom-badge--critical":"pacom-badge--accent"}">
                                          ${Y.conflictWarning?"交叠警告":"自动跟随"}
                                        </span>
                                      </td>
                                    </tr>`).join("")}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </section>`:""}`:Se?`<section class="pacom-section"><p class="pacom-empty-state" role="status">${o==="energy_weather"?"计费、气象基准参数尚未接入。":o==="guardrails"?"控制保护参数尚未接入。":"通知路由尚未接入。"}</p>${o==="energy_weather"?ln([...K,...ve],E):o==="guardrails"?ln(Ce,E):""}</section>`:o==="energy_weather"?`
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
                            <span class="pacom-setting-title">${a(W)}计费与能效面积（m²）</span>
                            <span class="pacom-setting-desc">用于计算单位面积能耗（EUI，kWh/m²）</span>
                          </div>
                          <div class="pacom-setting-control">
                            <input class="pacom-input" name="energyBillingArea" style="width:150px;" type="number" step="0.1" data-energy-field="billingArea" value="${a(be.billingArea)}" aria-label="计费面积" ${E?"":"disabled"} />
                          </div>
                        </div>
                        ${ln(K,E)}
                      </div>
                    </section>

                    <section class="pacom-section">
                      <div class="pacom-section-head">
                        <h2 class="pacom-section-title">电价与碳排口径</h2>
                        <div class="pacom-tabs">
                          <button class="pacom-tab" aria-selected="${ee==="flat"}" data-tariff-mode="flat">单一综合电价</button>
                          <button class="pacom-tab" aria-selected="${ee==="tou"}" data-tariff-mode="tou">峰平谷分时电价</button>
                        </div>
                      </div>
                      <div class="pacom-settings-card">
                        ${ee==="flat"?`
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
                              <input class="pacom-input" name="guardMinTemp" style="width:72px;" type="number" data-guard-field="minTemp" value="${a(N.minTemp)}" aria-label="最低设定温度" ${E?"":"disabled"} />
                              <span class="pacom-row-sub">至</span>
                              <input class="pacom-input" name="guardMaxTemp" style="width:72px;" type="number" data-guard-field="maxTemp" value="${a(N.maxTemp)}" aria-label="最高设定温度" ${E?"":"disabled"} />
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
                                <option value="2h" ${N.overrideAutoRelease==="2h"?"selected":""}>2 小时后自动释放</option>
                                <option value="4h" ${N.overrideAutoRelease==="4h"?"selected":""}>4 小时后自动释放（推荐）</option>
                                <option value="eod" ${N.overrideAutoRelease==="eod"?"selected":""}>当日下班自动释放</option>
                                <option value="permanent" ${N.overrideAutoRelease==="permanent"?"selected":""}>仅手动释放（永久覆盖）</option>
                              </select>
                            </div>
                          </div>
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title">控制指令回读超时阈值（秒）</span>
                              <span class="pacom-setting-desc">边缘网关在规定时间内未收到硬件状态确认即标记超时并告警</span>
                            </div>
                            <div class="pacom-setting-control">
                              <input class="pacom-input" name="guardReadbackTimeoutSec" style="width:90px;" type="number" min="3" max="60" data-guard-field="readbackTimeoutSec" value="${a(N.readbackTimeoutSec)}" aria-label="回读超时阈值" ${E?"":"disabled"} />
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
                          ${ln(Ce,E)}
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
                                ${we.map(Y=>`
                                    <tr>
                                      <td><strong>${a(Y.groupName)}</strong></td>
                                      <td>${a(Y.scope)}</td>
                                      <td><span class="pacom-badge pacom-badge--neutral">${a(Y.severity)}</span></td>
                                      <td><span class="pacom-badge pacom-badge--accent">${a(Y.channels)}</span></td>
                                      <td style="text-align:right;">
                                        <button type="button" class="pacom-switch" role="switch" aria-checked="${Y.enabled}" data-toggle-nr="${a(Y.id)}" aria-label="切换 ${a(Y.groupName)} 通知规则" ${E?"":"disabled"}>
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
    `,Wa(e,{onToggle:()=>{p=!p,Fe(),p&&e.querySelector("[data-global-space-search]")?.focus()},onSearch:Y=>{r=Y,Fe();const ne=e.querySelector("[data-global-space-search]");ne&&(ne.focus(),ne.setSelectionRange(Y.length,Y.length))},onPick:Y=>{l=Y,p=!1;const ne=$(Y);if(ne!==h||!re){Re(ne,!0);return}Fe()}}),e.querySelectorAll("[data-stab]").forEach(Y=>{Y.addEventListener("click",()=>{o=Y.dataset.stab??"calendar",xe="",Be="",Fe()})}),e.querySelector("[data-toggle-holiday]")?.addEventListener("click",()=>{!E||Se||(ae=!ae,xe=`法定节假日自动跳过已${ae?"开启":"关闭"}。`,Fe())}),e.querySelector("[data-add-sd-form]")?.addEventListener("submit",Y=>{if(Y.preventDefault(),!E||Se)return;const ne=new FormData(Y.currentTarget);C.push({id:`sd-${Date.now()}`,date:String(ne.get("date")??""),label:String(ne.get("label")??""),mode:String(ne.get("mode")??"保持工作日工况")}),xe="已添加特殊例外日期，当日自动覆盖默认节假日排程。",Fe()}),e.querySelectorAll("[data-del-sd]").forEach(Y=>{Y.addEventListener("click",()=>{if(!E||Se)return;const ne=C.findIndex(V=>V.id===Y.dataset.delSd);ne>=0&&C.splice(ne,1),Fe()})}),e.querySelectorAll("[data-tariff-mode]").forEach(Y=>{Y.addEventListener("click",()=>{ee=Y.dataset.tariffMode??"flat",Fe()})}),e.querySelectorAll("[data-energy-field]").forEach(Y=>{Y.addEventListener("change",()=>{if(!E||Se)return;const ne=Y.dataset.energyField;ne&&(be[ne]=Y.value)})}),e.querySelector("[data-save-energy]")?.addEventListener("click",()=>{!E||Se||(xe=ee==="flat"?`能耗计费与气象口径已保存（面积 ${be.billingArea} m² ｜ 综合电价 ¥${be.tariffYuan}/kWh ｜ 因子 ${be.carbonFactor}）。`:`峰平谷分时电价已保存（峰 ¥${be.tariffPeak} / 平 ¥${be.tariffFlat} / 谷 ¥${be.tariffValley}）。`,Fe())}),e.querySelectorAll("[data-guard-field]").forEach(Y=>{Y.addEventListener("change",()=>{if(!E||Se)return;const ne=Y.dataset.guardField;ne&&(N[ne]=Y.value)})}),e.querySelector("[data-save-guard]")?.addEventListener("click",()=>{!E||Se||(xe=`控制保护参数已保存（温区 ${N.minTemp}–${N.maxTemp}°C ｜ 超时 ${N.readbackTimeoutSec}s）。`,Fe())}),e.querySelectorAll("[data-auto-wo]").forEach(Y=>{Y.addEventListener("change",()=>{if(!E)return;const ne=Y.dataset.autoWo;ne&&(ge[ne]=Y.value),xe="超时自动派单配置已更新。",Fe()})}),e.querySelectorAll("[data-toggle-autowo]").forEach(Y=>{Y.addEventListener("click",()=>{if(!E)return;const ne=Y.dataset.toggleAutowo;ne&&(ge[ne]=!ge[ne],xe="自动派单保护策略已更新。",Fe())})}),e.querySelector("[data-digest-time]")?.addEventListener("change",Y=>{E&&(ue.dailyDigestTime=Y.currentTarget.value,xe=`每日晨间简报发送时刻已更新为 ${ue.dailyDigestTime}。`,Fe())}),e.querySelectorAll("[data-notify-key]").forEach(Y=>{Y.addEventListener("click",()=>{if(!E)return;const ne=Y.dataset.notifyKey;ne&&(ue[ne]=!ue[ne],xe="消息通知偏好已更新。",Fe())})}),e.querySelectorAll("[data-toggle-nr]").forEach(Y=>{Y.addEventListener("click",()=>{if(!E)return;const ne=we.find(V=>V.id===Y.dataset.toggleNr);ne&&(ne.enabled=!ne.enabled,xe=`工作组「${ne.groupName}」的分流推送规则已${ne.enabled?"启用":"停用"}。`,Fe())})}),e.querySelector("[data-cal-start]")?.addEventListener("change",Y=>{E&&(c=Y.currentTarget.value)}),e.querySelector("[data-cal-end]")?.addEventListener("change",Y=>{E&&(B=Y.currentTarget.value)}),e.querySelector("[data-preview-impact]")?.addEventListener("click",async()=>{if(!re||!h)return;const Y=S,ne=h;Be="";try{const V=await t.previewCalendarImpact(ne,c,B);if(Y!==S||h!==ne)return;te=V,Fe()}catch(V){if(Y!==S||h!==ne)return;Be=V instanceof Error?V.message:String(V),Fe()}}),e.querySelector("[data-save-cal]")?.addEventListener("click",async()=>{if(!E||!h||w!==h||b.projectId!==h)return;const Y=S,ne=h,V=b.calendar.version;Be="";try{const R=await t.saveWorkCalendar(ne,c,B,V);if(Y!==S||h!==ne)return;b={...b,calendar:{...R,projectId:ne}},c=R.workdayStart,B=R.workdayEnd,xe=`工作时间配置已保存至 v${R.version}（工作日 ${R.workdayStart}–${R.workdayEnd}）`,te=[],Fe()}catch(R){if(Y!==S||h!==ne)return;Be=R instanceof Error?R.message:String(R),Fe()}}),e.querySelectorAll("[data-toggle-rule]").forEach(Y=>{Y.addEventListener("click",async()=>{if(!E||!h||w!==h||b.projectId!==h)return;const ne=Y.dataset.toggleRule,V=b.rules.find(me=>me.id===ne);if(!V)return;const R=S,U=h;Be="";try{if(await t.toggleRuntimeRule(ne,Y.dataset.ruleNext==="true",V.version),R!==S||h!==U)return;const me=await t.getRuntimeSettings(U);if(R!==S||h!==U)return;b={...me,projectId:U,calendar:{...me.calendar,projectId:U}},w=U,xe="策略状态与版本回执已更新。",Fe()}catch(me){if(R!==S||h!==U)return;Be=me instanceof Error?me.message:String(me),Fe()}})})}await Re(h,!1)}const Ho="pacom.web.sidebar.collapsed",Kl=`<svg class="pacom-logo-wordmark" role="img" aria-label="PACOM" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 50">
  <path fill="#202a44" d="M45,17C45,7.61,37.39,0,28,0H0l5,10h23c3.87,0,7,3.13,7,7s-3.13,7-7,7H0v26h10v-16h18c9.39,0,17-7.61,17-17Z"/>
  <polygon fill="#202a44" points="32.25 50 43.66 50 59.75 20.75 75.84 50 87.25 50 59.75 0 32.25 50"/>
  <polygon fill="#202a44" points="208.59 0 192.5 29.25 176.41 0 165 0 192.5 50 210 18.18 210 50 220 50 220 0 208.59 0"/>
  <path fill="#202a44" d="M146.75,0c-13.81,0-25,11.19-25,25s11.19,25,25,25,25-11.19,25-25S160.56,0,146.75,0ZM146.75,40c-8.28,0-15-6.72-15-15s6.72-15,15-15,15,6.72,15,15-6.72,15-15,15Z"/>
  <path fill="#202a44" d="M105.25,40c-8.28,0-15-6.72-15-15s6.72-15,15-15c6.06,0,11.44,2.36,14.81,6.01,1.16-3.28,2.94-6.26,5.19-8.82-5.15-4.45-12.21-7.19-20-7.19-13.81,0-25,11.19-25,25s11.19,25,25,25c7.79,0,14.85-2.74,20-7.19-2.25-2.56-4.03-5.54-5.19-8.82-3.37,3.65-8.75,6.01-14.81,6.01Z"/>
</svg>`,oo=[{id:"home",label:"首页",icon:"building-2"},{id:"analysis",label:"数据分析",icon:"chart-column"},{id:"alarms",label:"告警工单",icon:"triangle-alert"},{id:"scenes",label:"场景",icon:"sparkles"},{id:"settings",label:"运行设置",icon:"settings-2"},{id:"deployment",label:"系统部署",icon:"network"}],so=Object.fromEntries([...oo.map(e=>[e.id,e.label]),["account","机构与账户"]]);function Jn(){const e=window.location.hash.replace(/^#\/?/,"").split("?")[0]??"";return e in so?e:"home"}function wt(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}const rn=new WeakMap;function ii(e){rn.get(e)?.()}async function ri(e,t,n,o,l,p){rn.get(e)?.(),e.classList.remove("bare-login");const{adapter:r,clear:m}=Ds(t);let $=n,g=Jn(),u=localStorage.getItem(Ho)==="1";const h=/Mac|iPhone|iPad/.test(navigator.platform)?"⌘K":"Ctrl K",w=window.matchMedia("(max-width: 850px)");let S=!1,y=!1,I=!1,b="",c=!1,B=!1,ae=!1;function te(O){return $.orgId||$.orgName?[{id:$.orgId??"org-current",name:$.orgName??"当前机构",projectCount:O}]:O===0&&$.scope.allowedProjectIds.length===0?[]:[{id:"org-current",name:"当前机构",projectCount:O}]}let C=r.listOrganizations?await r.listOrganizations().catch(()=>te($.scope.allowedProjectIds.length)):te($.scope.allowedProjectIds.length),ee=r.getActiveOrganizationId?.()||C[0]?.id||"",Se="",be=!1,N=null,ge=0,ue={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]};function we(O){return $.scope.visibleModules.includes(O)}we(g)||(g="home",window.location.hash="#home");function xe(){return C.find(O=>O.id===ee)??C[0]??{id:$.orgId??"",name:$.orgName??"暂无机构信息",projectCount:0}}function Be(O){if(r.mode==="demo"&&O.id==="org-gzlab")return'<span class="pacom-org-mark" aria-hidden="true"><img src="./media/gzlab-mark.svg" alt="" /></span>';const P=O.name.slice(0,1)||"机";return`<span class="pacom-pop-avatar" style="width:24px; height:24px; font-size:12px; border-radius:6px;" aria-hidden="true">${wt(P)}</span>`}async function Re(O,P=Me){if(r.listOrganizations){const f=await r.listOrganizations().catch(()=>te(O??$.scope.allowedProjectIds.length));if(P!==Me||B||ae)return;C=f,ee=r.getActiveOrganizationId?.()||C[0]?.id||""}else C=te(O??$.scope.allowedProjectIds.length),ee=C[0]?.id??""}let Me=0,Fe="loading",re=[],E=[],k=new Map;async function W(){if(B||ae)return;const O=++Me;Fe="loading";let P=!1;const f=D=>D.catch(()=>(P=!0,[]));re=[],E=[],k=new Map,ue={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]};try{const D=ta(await r.getSpatialTree(),$.scope);if(O!==Me)return;const Z=new Map(D.projects.map(ze=>[ze.id,ze.name])),ce=new Map(D.buildings.map(ze=>[ze.id,[Z.get(ze.projectId),ze.name].join(" / ")]));E=[...D.projects.map(ze=>({id:ze.id,title:ze.name,category:"项目",hash:"#home?project="+encodeURIComponent(ze.id)})),...D.buildings.map(ze=>({id:ze.id,title:ce.get(ze.id),category:"楼宇",hash:"#home?building="+encodeURIComponent(ze.id)})),...D.floors.map(ze=>({id:ze.id,title:[ce.get(ze.buildingId),ze.name].join(" / "),category:"楼层",hash:"#home?floor="+encodeURIComponent(ze.id)}))],Ce(),await Re(D.projects.length,O);const Qe=[],Ve=[],ot=[],Ye=[],ke=new Map,Ue=[];for(let ze=0;ze<D.floors.length;ze+=6){if(O!==Me)return;await Promise.all(D.floors.slice(ze,ze+6).map(async bt=>{const[Ft,xt,Rt,Ut]=await Promise.all([f(r.getFloorDevices(bt.id)),we("alarms")?f(r.listAlarms(bt.id)):[],we("alarms")?f(r.listWorkOrders(bt.id)):[],we("scenes")?f(r.listScenes(bt.id)):[]]),Bt=D.buildings.find(St=>St.id===bt.buildingId),_t=[D.projects.find(St=>St.id===Bt?.projectId)?.name,Bt?.name,bt.name].filter(Boolean).join(" / ");if(we("deployment")){const St="#deployment?sec=floors&floor="+encodeURIComponent(bt.id);bt.plan&&Ue.push({id:bt.id,title:_t+" · 楼层图",category:"图纸",hash:St});for(const Vt of r.listFloorDocs?await f(r.listFloorDocs(bt.id)):[])Ue.push({id:Vt.id,title:_t+" · "+Vt.name,category:Vt.category,hash:St+"&tab=docs"})}for(const St of Ft)St.floorId===bt.id&&(!$.scope.allowedZoneIds?.length||$.scope.allowedZoneIds.includes(St.logicalZoneId??""))&&(Qe.push(St),ke.set(St.id,_t));const Qt=lo(bt.id,$.scope,Ft,xt,Rt);Ve.push(...Qt.alarms),ot.push(...Qt.orders);const va=new Set(Qe.map(St=>St.id));Ye.push(...Ut.filter(St=>St.floorId===bt.id&&(!$.scope.allowedZoneIds?.length||St.actions.every(Vt=>va.has(Vt.deviceId)))))}))}if(O!==Me)return;re=Ue.sort((ze,bt)=>ze.title.localeCompare(bt.title,"zh-CN",{numeric:!0})),k=ke,ue={devices:Qe,zones:D.zones,alarms:Ve,workOrders:ot,scenes:Ye},ge=Ve.filter(ze=>ze.status==="active").length,le()}catch{P=!0}finally{O===Me&&(Fe=P?"partial":"ready",Ce())}}function K(){const O=oo.filter(f=>we(f.id));let P=!1;return O.map(f=>`
        ${(f.id==="settings"||f.id==="deployment")&&!P?(P=!0,'<div class="pacom-nav-group-title">配置</div>'):""}
        <a class="pacom-nav-item" href="#${f.id}" data-route="${f.id}" aria-current="${g===f.id?"page":"false"}" aria-label="${f.label}" title="${f.label}">
          ${ie(f.icon,16,"pacom-nav-icon")}
          <span class="pacom-nav-label">${f.label}</span>
          ${f.id==="alarms"&&ge>0?`<span class="pacom-nav-count" title="待处理告警 ${ge} 条">${ge}</span>`:""}
        </a>`).join("")}function ve(){const O=Se.trim().toLowerCase(),P=oo.filter(ke=>we(ke.id)),f=O?P.filter(ke=>ke.label.toLowerCase().includes(O)).slice(0,4):P,D=O?ue.devices.filter(ke=>`${ke.name} ${ke.id} ${ke.category} ${k.get(ke.id)??""}`.toLowerCase().includes(O)).slice(0,5):ue.devices.slice(0,3),Z=O?ue.zones.filter(ke=>ke.name.toLowerCase().includes(O)).slice(0,3):[],ce=we("alarms")?O?ue.alarms.filter(ke=>`${ke.title} ${ke.message} ${ke.id}`.toLowerCase().includes(O)).slice(0,4):ue.alarms.filter(ke=>ke.status==="active").slice(0,2):[],Qe=we("alarms")?O?ue.workOrders.filter(ke=>`${ke.title} ${ke.id}`.toLowerCase().includes(O)).slice(0,3):[]:[],Ve=we("scenes")?O?ue.scenes.filter(ke=>`${ke.name} ${ke.description}`.toLowerCase().includes(O)).slice(0,3):[]:[],ot=we("deployment")?O?re.filter(ke=>`${ke.title} ${ke.category}`.toLowerCase().includes(O)).slice(0,4):re.slice(0,2):[],Ye=[];if(O){const ke=O.split(/\s+/),Ue=E.filter(ze=>ke.every(bt=>ze.title.toLowerCase().includes(bt))).slice(0,6);Ue.length&&Ye.push('<div class="pacom-search-group">项目、楼宇与楼层</div>'+Ue.map(ze=>`<button type="button" class="pacom-search-hit" data-search-hash="${wt(ze.hash)}"><span>${wt(ze.title)}</span><span class="pacom-badge pacom-badge--neutral">${ze.category}</span></button>`).join(""))}return D.length&&Ye.push(`<div class="pacom-search-group">${O?"设备（首页）":"常用设备直达"}</div>`+D.map(ke=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?floor=${encodeURIComponent(ke.floorId)}&amp;device=${encodeURIComponent(ke.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${wt(ke.name)}<small class="pacom-row-sub" style="display:block">${wt(k.get(ke.id)??"")}</small></span><span class="pacom-badge ${ke.connectivity==="online"?"pacom-badge--online":"pacom-badge--critical"}">${ke.connectivity==="online"?"在线":"离线"}</span></button>`).join("")),Z.length&&Ye.push('<div class="pacom-search-group">功能区</div>'+Z.map(ke=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?floor=${encodeURIComponent(ke.floorId)}&amp;zone=${encodeURIComponent(ke.id)}"><span>${wt(ke.name)}</span><span class="pacom-badge pacom-badge--neutral">区域</span></button>`).join("")),ce.length&&Ye.push(`<div class="pacom-search-group">${O?"告警":"待处理告警"}</div>`+ce.map(ke=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?alarm=${encodeURIComponent(ke.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${wt(ke.title)}</span><span class="pacom-badge pacom-badge--warning">${ke.status==="active"?"待处理":"已确认"}</span></button>`).join("")),Qe.length&&Ye.push('<div class="pacom-search-group">运维工单</div>'+Qe.map(ke=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?wo=${encodeURIComponent(ke.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${wt(ke.title)}</span><span class="pacom-badge pacom-badge--accent">工单</span></button>`).join("")),Ve.length&&Ye.push('<div class="pacom-search-group">场景</div>'+Ve.map(ke=>`<button type="button" class="pacom-search-hit" data-search-hash="#scenes"><span>${wt(ke.name)}</span><span class="pacom-badge pacom-badge--neutral">场景</span></button>`).join("")),ot.length&&Ye.push('<div class="pacom-search-group">图纸与工程文档</div>'+ot.map(ke=>`<button type="button" class="pacom-search-hit" data-search-hash="${ke.hash}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${wt(ke.title)}</span><span class="pacom-badge pacom-badge--neutral">${wt(ke.category)}</span></button>`).join("")),f.length&&Ye.push('<div class="pacom-search-group">工作区</div>'+f.map(ke=>`<button type="button" class="pacom-search-hit" data-search-hash="#${ke.id}"><span style="display:inline-flex; align-items:center; gap:8px;">${ie(ke.icon,14)}${wt(ke.label)}</span><span class="pacom-badge pacom-badge--neutral">前往</span></button>`).join("")),Fe!=="ready"&&Ye.push(`<div class="pacom-nav-empty" role="status">${Fe==="loading"?"正在读取可访问的对象…":"部分搜索数据未能读取，仅显示已取得的结果。"}</div>`),Ye.length?Ye.join(""):`<div class="pacom-nav-empty">未找到与「${wt(Se)}」匹配的设备、区域、告警、工单或图纸</div>`}function Ce(){const O=e.querySelector('[data-role="cmd-body"]');if(!be||!O)return;const P=document.activeElement,f=P&&O.contains(P)?P.dataset.searchHash:void 0;O.innerHTML=ve(),Te(O),f&&(O.querySelector(`[data-search-hash="${CSS.escape(f)}"]`)??e.querySelector("[data-role=cmd-input]"))?.focus({preventScroll:!0})}function Te(O){O.querySelectorAll("[data-search-hash]").forEach(P=>{P.addEventListener("click",()=>{const f=P.dataset.searchHash||"#home";be=!1,Se="",V(),S=!1,window.location.hash===f?(g=Jn(),X(!0)):window.location.hash=f})})}function Y(){be=!1,V();const O=w.matches&&!S?"mobile-menu-btn":"open-cmd";(N?.isConnected?N:e.querySelector(`[data-role="${O}"]`))?.focus(),N=null}function ne(){const O=document.activeElement;N=O instanceof HTMLElement&&O!==document.body?O:null,y=!1,fe(),be=!0,V()}function V(){if(e.querySelector('[data-role="cmd-scrim"]')?.remove(),!be)return;const O=document.createElement("div");O.className="pacom-cmd-scrim",O.dataset.role="cmd-scrim",O.innerHTML=`
      <div class="pacom-cmd-modal" role="dialog" aria-modal="true" aria-label="全局快速搜索">
        <div class="pacom-cmd-head">
          ${ie("search",16)}
          <input class="pacom-cmd-input" name="cmdSearch" data-role="cmd-input" type="search" placeholder="搜索设备、空间、告警、工单、图纸或工作区…" value="${wt(Se)}" autocomplete="off" />
          <kbd class="pacom-kbd">Esc</kbd>
        </div>
        <div class="pacom-cmd-body" data-role="cmd-body">
          ${ve()}
        </div>
      </div>
    `,e.appendChild(O),O.addEventListener("click",D=>{D.target===O&&Y()});const P=O.querySelector('[data-role="cmd-input"]'),f=O.querySelector('[data-role="cmd-body"]');f&&Te(f),O.addEventListener("keydown",D=>{const Z=Array.from(O.querySelectorAll("[data-search-hash]")),ce=Z.indexOf(document.activeElement);if(Z.length&&(D.key==="ArrowDown"||D.key==="ArrowUp"))D.preventDefault(),Z[D.key==="ArrowDown"?(ce+1)%Z.length:ce<=0?Z.length-1:ce-1]?.focus();else if(D.key==="Tab"){const Qe=Z.at(-1)??P;D.shiftKey&&document.activeElement===P?(D.preventDefault(),Qe?.focus()):!D.shiftKey&&document.activeElement===Qe&&(D.preventDefault(),P?.focus())}}),P?.focus(),P?.addEventListener("input",D=>{Se=D.currentTarget.value,Ce()})}function R(){if(!y)return"";const O=$.displayName.slice(0,1)||"U",P=!!(r.createOrganization&&$.role==="org_admin");return`
      <div class="pacom-org-popover ${u?"is-collapsed-anchor":""}" role="menu" aria-label="机构与账户" data-role="org-popover">
        <div class="pacom-pop-section-label">切换机构</div>
        ${b?`<div class="pacom-alert-banner" role="alert" data-role="org-action-error" style="margin:6px 8px; padding:6px 8px; font-size:12px;">${wt(b)}</div>`:""}
        ${C.length===0?'<div class="pacom-row-sub" style="padding:8px 10px;">当前会话未返回机构信息</div>':C.map(f=>{const D=f.id===ee;return`
                  <button type="button" class="pacom-pop-item pacom-pop-item--tall" role="menuitemradio" aria-checked="${D}" data-pop-org="${wt(f.id)}" ${c?"disabled":""}>
                    ${Be(f)}
                    <span class="pacom-pop-text">
                      <b>${wt(f.name)}</b>
                      <small>${f.projectCount>0?`${f.projectCount} 个项目`:"暂无项目"}</small>
                    </span>
                    ${D?ie("check",16,"pacom-pop-check"):""}
                  </button>`}).join("")}
        ${P?I?`
                <form data-create-org-form="1" style="padding:6px 8px; display:flex; gap:6px; align-items:center;">
                  <input class="pacom-input" name="orgName" placeholder="输入机构名称" style="height:30px; font-size:13px; flex:1; min-width:0;" required />
                  <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${c?"disabled":""}>创建</button>
                </form>`:`
                <button type="button" class="pacom-pop-item" role="menuitem" data-pop-act="toggle-new-org">
                  <span class="pacom-pop-icon" aria-hidden="true">${ie("plus",16)}</span>
                  <span class="pacom-pop-text">新建机构</span>
                </button>`:""}

        <button type="button" class="pacom-pop-item" role="menuitem" data-pop-act="go-account">
          <span class="pacom-pop-icon" aria-hidden="true">${ie("settings",16)}</span>
          <span class="pacom-pop-text">机构与权限</span>
        </button>

        <hr class="pacom-pop-hr" />

        <button type="button" class="pacom-pop-item pacom-pop-item--tall" role="menuitem" data-pop-act="go-account">
          <span class="pacom-pop-avatar" aria-hidden="true">${wt(O)}</span>
          <span class="pacom-pop-text">
            <b>${wt($.displayName)}</b>
            <small>${wt($.roleLabel)}</small>
          </span>
        </button>

        <hr class="pacom-pop-hr" />

        <button type="button" class="pacom-pop-item pacom-pop-item--danger" role="menuitem" data-pop-act="logout">
          <span class="pacom-pop-icon" aria-hidden="true">${ie("log-out",16)}</span>
          <span class="pacom-pop-text">退出登录</span>
        </button>
      </div>
    `}let U=null,me=0,qe=null;function lt(){const O=e.querySelector(".pacom-skip-to-content");O&&(O.hidden=!qe);const P=w.matches&&qe?e.querySelector(".pacom-mobile-bar"):qe;p?.(P)}function ye(){me++,qe=null,lt(),U?.(),U=null}async function Je(O){ye();const P=me,f=new Proxy(r,{get(Z,ce){const Qe=Reflect.get(Z,ce);if(typeof Qe!="function")return Qe;const Ve=()=>{if(P!==me)throw new DOMException("工作区已关闭","AbortError")};return(...ot)=>{Ve();const Ye=Qe.apply(Z,ot);return Ye instanceof Promise?Ye.then(ke=>(Ve(),ke)):Ye}}}),D=Z=>{P===me?U=Z??null:Z?.()};we(g)||(g="home",window.location.hash="#home"),document.title=`${so[g]} ｜ PACOM Station`;try{switch(g){case"home":D(await _l(O,f,$));return;case"analysis":await Js(O,f,$);return;case"alarms":await Os(O,f,$);return;case"scenes":D(await Zl(O,f,$));return;case"settings":await Gl(O,f,$);return;case"deployment":D(await zl(O,f,$,Z=>{me===P&&(qe=Z,lt())}));return;case"account":await zs(O,f,$,Z=>{P===me&&($=Z,l?.(Z),le(),fe())},je);return}}catch(Z){if(P===me)throw Z}}async function je(){y=!1,S=!1,be=!1,Io(),_e();try{await r.logout()}finally{window.location.hash="#login",o()}}function le(){const O=e.querySelector('[data-role="nav-list"]');if(!O)return;const P=document.activeElement,f=P instanceof HTMLElement&&O.contains(P)?P.dataset.route:void 0;O.innerHTML=K(),f&&O.querySelector(`[data-route="${CSS.escape(f)}"]`)?.focus({preventScroll:!0})}function fe(){e.querySelector('[data-role="org-popover"]')?.remove();const O=e.querySelector('[data-role="org-menu-btn"]');if(O&&O.setAttribute("aria-expanded",String(y)),!y)return;const P=document.createElement("div");P.innerHTML=R().trim();const f=P.firstElementChild;f&&(e.appendChild(f),A())}async function x(O){if(!r.switchOrganization||c)return;c=!0,b="";const P=Ea();let f=!1;B=!0,Me++,ye(),m(),y=!1,be=!1,ge=0,re=[],E=[],k.clear(),ue={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]},Io();const D=(ce,Qe=!1)=>{ae||(e.innerHTML=`<main class="pacom-shell" aria-label="切换机构"><p role="status">${wt(ce)}</p>${Qe?'<button class="pacom-btn" data-retry-session>重新读取机构权限</button><button class="pacom-btn" data-exit-session>退出登录</button>':""}</main>`,e.querySelector("[data-retry-session]")?.addEventListener("click",()=>void Z()),e.querySelector("[data-exit-session]")?.addEventListener("click",()=>void je()))},Z=async()=>{D("正在确认机构和访问范围…");try{const ce=await r.getSession();if(ae)return;if(!ce){_e(),window.location.hash="#login",o();return}if(f&&(ce.orgId??(r.mode==="demo"?r.getActiveOrganizationId?.():""))!==O)throw new Error("会话尚未确认目标机构，请重新读取。");const[Qe,Ve]=await Promise.all([r.getSpatialTree(),r.listOrganizations?.()]);if(ae)return;$=ce,l?.(ce),C=Ve??te(Qe.projects.length),ee=ce.orgId??r.getActiveOrganizationId?.()??"";const ot=ta(Qe,ce.scope).projects;Ha(ot.length===1?{level:"project",projectId:ot[0].id}:{level:"all-projects"}),B=!1,c=!1,S=!1,I=!1,g="home",history.replaceState(null,"","#home"),await X(!0),W()}catch(ce){D(ce instanceof Error?ce.message:"机构权限加载失败。",!0)}};D("正在切换机构…");try{await r.switchOrganization(O),f=!0,ae||await Z()}catch(ce){if(ae)return;typeof ce=="object"&&ce!==null&&"status"in ce&&ce.status===403?(B=!1,c=!1,y=!0,b=ce instanceof Error?ce.message:"无权切换机构",Ha(P),await X(!0),W()):D(ce instanceof Error?ce.message:"未能确认机构切换结果。",!0)}}function A(){e.querySelectorAll("[data-pop-org]").forEach(O=>{O.addEventListener("click",()=>{const P=O.dataset.popOrg;if(P){if(P===ee){y=!1,b="",fe();return}x(P)}})}),e.querySelector('[data-pop-act="toggle-new-org"]')?.addEventListener("click",O=>{O.stopPropagation(),b="",I=!I,fe(),I&&e.querySelector('[data-create-org-form] input[name="orgName"]')?.focus()}),e.querySelector("[data-create-org-form]")?.addEventListener("submit",async O=>{if(O.preventDefault(),!r.createOrganization||c)return;const P=new FormData(O.currentTarget),f=String(P.get("orgName")??"").trim();if(!f)return;c=!0,b="",fe();let D;try{D=await r.createOrganization(f)}catch(Z){c=!1,b=Z instanceof Error&&Z.message.trim()?Z.message.trim():"新建机构失败，请稍后重试。",fe();return}c=!1,await x(D.id)}),e.querySelectorAll('[data-pop-act="go-account"]').forEach(O=>{O.addEventListener("click",()=>{y=!1,I=!1,S=!1,g="account",window.location.hash==="#account"?X(!0):window.location.hash="#account"})}),e.querySelector('[data-pop-act="logout"]')?.addEventListener("click",()=>{je()})}async function X(O){if(B||ae)return;const P=e.querySelector('[data-role="main-stage"]');if(!O&&P){const D=e.querySelector(".pacom-nav-rail");D&&(D.classList.toggle("is-collapsed",u&&!w.matches),D.classList.toggle("is-mobile-open",S),D.inert=w.matches&&!S);const Z=e.querySelector('[data-role="mobile-scrim"]');Z&&Z.classList.toggle("is-open",S),e.querySelector('[data-role="mobile-menu-btn"]')?.setAttribute("aria-expanded",String(S)),fe();return}e.innerHTML=`
      <div class="pacom-app-frame">
        ${g==="deployment"?'<a class="pacom-skip-to-content" href="#deployment-content" hidden>跳至部署正文</a>':""}
        <header class="pacom-mobile-bar">
          <button type="button" class="pacom-mobile-menu-btn" data-role="mobile-menu-btn" aria-controls="pacom-primary-nav" aria-expanded="${S}" aria-label="打开导航菜单">
            ${ie("menu",20)}
          </button>
          <h1 class="pacom-mobile-title">${so[g]}</h1>
          <span class="pacom-badge pacom-badge--neutral">${wt($.roleLabel)}</span>
        </header>

        <div class="pacom-mobile-scrim ${S?"is-open":""}" data-role="mobile-scrim"></div>

        <aside id="pacom-primary-nav" class="pacom-nav-rail ${u&&!w.matches?"is-collapsed":""} ${S?"is-mobile-open":""}" aria-label="主导航" ${w.matches&&!S?"inert":""}>
          <div class="pacom-nav-brand">
            <div class="pacom-nav-logo">${Kl}</div>
            <button type="button" class="pacom-collapse-btn" data-role="toggle-sidebar" title="${u?"展开侧栏":"收起侧栏"}" aria-label="${u?"展开侧栏":"收起侧栏"}">
              ${ie("panel-left",16)}
            </button>
          </div>

          <button type="button" class="pacom-search-trigger" data-role="open-cmd" title="全局快速搜索（${h}）" aria-keyshortcuts="Meta+K Control+K" aria-label="打开全局快速搜索">
            ${ie("search",16,"pacom-nav-icon")}
            <span class="pacom-search-trigger-label">搜索</span>
            <kbd class="pacom-kbd">${h}</kbd>
          </button>

          <nav class="pacom-nav-list" data-role="nav-list">
            ${K()}
          </nav>

          <div class="pacom-nav-footer">
            <button type="button" class="pacom-org-btn ${g==="account"?"is-active":""}" data-role="org-menu-btn" aria-haspopup="menu" aria-expanded="${y}" aria-label="${wt(xe().name)}，机构与账户" title="${wt(xe().name)} ｜ ${wt($.displayName)}">
              ${Be(xe())}
              <span class="pacom-org-name">${wt(xe().name)}</span>
              ${ie("chevrons-up-down",14,"pacom-org-arrows")}
            </button>
          </div>
        </aside>

        <div class="pacom-main-stage" data-role="main-stage"></div>
      </div>
    `,e.querySelector('[data-role="toggle-sidebar"]')?.addEventListener("click",()=>{u=!u,y=!1,localStorage.setItem(Ho,u?"1":"0");const D=e.querySelector(".pacom-nav-rail"),Z=e.querySelector('[data-role="toggle-sidebar"]');D&&D.classList.toggle("is-collapsed",u),Z&&(Z.title=u?"展开侧栏":"收起侧栏",Z.setAttribute("aria-label",Z.title),Z.innerHTML=ie("panel-left",16)),fe()}),e.querySelector('[data-role="open-cmd"]')?.addEventListener("click",ne),e.querySelector('[data-role="mobile-menu-btn"]')?.addEventListener("click",()=>{S=!S,X(!1)}),e.querySelector('[data-role="mobile-scrim"]')?.addEventListener("click",()=>{S=!1,y=!1,X(!1)}),e.querySelector('[data-role="org-menu-btn"]')?.addEventListener("click",D=>{D.stopPropagation(),y=!y,y||(b=""),fe()}),e.querySelector('[data-role="nav-list"]')?.addEventListener("click",D=>{if(D.button!==0||D.ctrlKey||D.metaKey||D.shiftKey||D.altKey)return;const Z=D.target instanceof Element?D.target.closest("a[data-route]"):null;Z?.dataset.route===g&&(S&&Z.hash!==window.location.hash||(D.preventDefault(),S&&(S=!1,X(!1),e.querySelector('[data-role="mobile-menu-btn"]')?.focus())))}),e.querySelector(".pacom-skip-to-content")?.addEventListener("click",D=>{D.preventDefault(),S&&(S=!1,X(!1));const Z=e.querySelector("#deployment-content");Z&&(Z.scrollTop=0,Z.focus())}),fe(),V();const f=e.querySelector('[data-role="main-stage"]');f&&await Je(f)}const pe=O=>{const P=O.target;y&&!P?.closest('[data-role="org-popover"]')&&!P?.closest('[data-role="org-menu-btn"]')&&(y=!1,b="",fe())},Q=O=>{if(B||ae)return;const P=(O.metaKey||O.ctrlKey)&&O.key.toLowerCase()==="k";if(document.querySelector("dialog:modal")){P&&O.preventDefault();return}if(P){O.preventDefault(),be?Y():ne();return}O.key==="Escape"&&(be?(O.preventDefault(),O.stopImmediatePropagation(),Y()):y?(O.preventDefault(),O.stopImmediatePropagation(),y=!1,b="",fe(),e.querySelector('[data-role="org-menu-btn"]')?.focus()):S&&(O.preventDefault(),O.stopImmediatePropagation(),S=!1,X(!1),e.querySelector('[data-role="mobile-menu-btn"]')?.focus()))},Ee=()=>{if(B||ae)return;m(),g=Jn(),y=!1,S=!1,be=!1,X(!0),W()},Ke=()=>{S=!1,lt(),X(!1)};function _e(){ae=!0,Me++,ye(),m(),document.removeEventListener("click",pe),document.removeEventListener("keydown",Q,!0),w.removeEventListener("change",Ke),window.removeEventListener("hashchange",Ee),rn.get(e)===_e&&rn.delete(e)}rn.set(e,_e),document.addEventListener("click",pe),document.addEventListener("keydown",Q,!0),w.addEventListener("change",Ke),window.addEventListener("hashchange",Ee),await X(!0),W()}const ci=`<svg class="logo" role="img" aria-label="PACOM" xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 220 50">
  <defs><style>.st0{fill:#202a44;}</style></defs>
  <path class="st0" d="M45,17C45,7.61,37.39,0,28,0H0l5,10h23c3.87,0,7,3.13,7,7s-3.13,7-7,7H0v26h10v-16h18c9.39,0,17-7.61,17-17Z"/>
  <polygon class="st0" points="32.25 50 43.66 50 59.75 20.75 75.84 50 87.25 50 59.75 0 32.25 50"/>
  <polygon class="st0" points="208.59 0 192.5 29.25 176.41 0 165 0 192.5 50 210 18.18 210 50 220 50 220 0 208.59 0"/>
  <path class="st0" d="M146.75,0c-13.81,0-25,11.19-25,25s11.19,25,25,25,25-11.19,25-25S160.56,0,146.75,0ZM146.75,40c-8.28,0-15-6.72-15-15s6.72-15,15-15,15,6.72,15,15-6.72,15-15,15Z"/>
  <path class="st0" d="M105.25,40c-8.28,0-15-6.72-15-15s6.72-15,15-15c6.06,0,11.44,2.36,14.81,6.01,1.16-3.28,2.94-6.26,5.19-8.82-5.15-4.45-12.21-7.19-20-7.19-13.81,0-25,11.19-25,25s11.19,25,25,25c7.79,0,14.85-2.74,20-7.19-2.25-2.56-4.03-5.54-5.19-8.82-3.37,3.65-8.75,6.01-14.81,6.01Z"/>
</svg>`,di='<svg viewBox="0 0 24 24" aria-hidden="true"><g transform="translate(0 -1.5)"><path d="M2 8a10.6 10.6 0 0 0 20 0"/><path d="m4 15 1.7-2"/><path d="m20 15-1.7-2"/><path d="m9 18 .7-3.2"/><path d="m15 18-.7-3.2"/></g></svg>',pi='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',Yl='<svg class="ic ws-info-icon" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true"><path d="M13 7.5a1 1 0 1 0-2 0 1 1 0 0 0 2 0Z"/><path fill-rule="evenodd" d="M21.75 12a9.75 9.75 0 1 1-19.5 0 9.75 9.75 0 0 1 19.5 0Zm-1.5 0a8.25 8.25 0 1 0-16.5 0 8.25 8.25 0 0 0 16.5 0Zm-9 4.5V11a.75.75 0 0 1 1.5 0v5.5a.75.75 0 0 1-1.5 0Z"/></svg>',ui='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',mi='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',fs='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',Xl='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',Jl='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',fi='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/></svg>',gi='<svg class="au-sel-caret" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',vi='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',Ql=ie("x",16),ei=ie("check",14),Wo="".trim(),ti="北京市:北京市;天津市:天津市;河北省:石家庄市,唐山市,秦皇岛市,邯郸市,邢台市,保定市,张家口市,承德市,沧州市,廊坊市,衡水市;山西省:太原市,大同市,阳泉市,长治市,晋城市,朔州市,晋中市,运城市,忻州市,临汾市,吕梁市;内蒙古自治区:呼和浩特市,包头市,乌海市,赤峰市,通辽市,鄂尔多斯市,呼伦贝尔市,巴彦淖尔市,乌兰察布市,兴安盟,锡林郭勒盟,阿拉善盟;辽宁省:沈阳市,大连市,鞍山市,抚顺市,本溪市,丹东市,锦州市,营口市,阜新市,辽阳市,盘锦市,铁岭市,朝阳市,葫芦岛市;吉林省:长春市,吉林市,四平市,辽源市,通化市,白山市,松原市,白城市,延边朝鲜族自治州;黑龙江省:哈尔滨市,齐齐哈尔市,鸡西市,鹤岗市,双鸭山市,大庆市,伊春市,佳木斯市,七台河市,牡丹江市,黑河市,绥化市,大兴安岭地区;上海市:上海市;江苏省:南京市,无锡市,徐州市,常州市,苏州市,南通市,连云港市,淮安市,盐城市,扬州市,镇江市,泰州市,宿迁市;浙江省:杭州市,宁波市,温州市,嘉兴市,湖州市,绍兴市,金华市,衢州市,舟山市,台州市,丽水市;安徽省:合肥市,芜湖市,蚌埠市,淮南市,马鞍山市,淮北市,铜陵市,安庆市,黄山市,滁州市,阜阳市,宿州市,六安市,亳州市,池州市,宣城市;福建省:福州市,厦门市,莆田市,三明市,泉州市,漳州市,南平市,龙岩市,宁德市;江西省:南昌市,景德镇市,萍乡市,九江市,新余市,鹰潭市,赣州市,吉安市,宜春市,抚州市,上饶市;山东省:济南市,青岛市,淄博市,枣庄市,东营市,烟台市,潍坊市,济宁市,泰安市,威海市,日照市,临沂市,德州市,聊城市,滨州市,菏泽市;河南省:郑州市,开封市,洛阳市,平顶山市,安阳市,鹤壁市,新乡市,焦作市,濮阳市,许昌市,漯河市,三门峡市,南阳市,商丘市,信阳市,周口市,驻马店市,济源市;湖北省:武汉市,黄石市,十堰市,宜昌市,襄阳市,鄂州市,荆门市,孝感市,荆州市,黄冈市,咸宁市,随州市,恩施土家族苗族自治州,仙桃市,潜江市,天门市,神农架林区;湖南省:长沙市,株洲市,湘潭市,衡阳市,邵阳市,岳阳市,常德市,张家界市,益阳市,郴州市,永州市,怀化市,娄底市,湘西土家族苗族自治州;广东省:广州市,韶关市,深圳市,珠海市,汕头市,佛山市,江门市,湛江市,茂名市,肇庆市,惠州市,梅州市,汕尾市,河源市,阳江市,清远市,东莞市,中山市,潮州市,揭阳市,云浮市;广西壮族自治区:南宁市,柳州市,桂林市,梧州市,北海市,防城港市,钦州市,贵港市,玉林市,百色市,贺州市,河池市,来宾市,崇左市;海南省:海口市,三亚市,三沙市,儋州市,五指山市,琼海市,文昌市,万宁市,东方市,定安县,屯昌县,澄迈县,临高县,白沙黎族自治县,昌江黎族自治县,乐东黎族自治县,陵水黎族自治县,保亭黎族苗族自治县,琼中黎族苗族自治县;重庆市:重庆市;四川省:成都市,自贡市,攀枝花市,泸州市,德阳市,绵阳市,广元市,遂宁市,内江市,乐山市,南充市,眉山市,宜宾市,广安市,达州市,雅安市,巴中市,资阳市,阿坝藏族羌族自治州,甘孜藏族自治州,凉山彝族自治州;贵州省:贵阳市,六盘水市,遵义市,安顺市,毕节市,铜仁市,黔西南布依族苗族自治州,黔东南苗族侗族自治州,黔南布依族苗族自治州;云南省:昆明市,曲靖市,玉溪市,保山市,昭通市,丽江市,普洱市,临沧市,楚雄彝族自治州,红河哈尼族彝族自治州,文山壮族苗族自治州,西双版纳傣族自治州,大理白族自治州,德宏傣族景颇族自治州,怒江傈僳族自治州,迪庆藏族自治州;西藏自治区:拉萨市,日喀则市,昌都市,林芝市,山南市,那曲市,阿里地区;陕西省:西安市,铜川市,宝鸡市,咸阳市,渭南市,延安市,汉中市,榆林市,安康市,商洛市;甘肃省:兰州市,嘉峪关市,金昌市,白银市,天水市,武威市,张掖市,平凉市,酒泉市,庆阳市,定西市,陇南市,临夏回族自治州,甘南藏族自治州;青海省:西宁市,海东市,海北藏族自治州,黄南藏族自治州,海南藏族自治州,果洛藏族自治州,玉树藏族自治州,海西蒙古族自治州;宁夏回族自治区:银川市,石嘴山市,吴忠市,固原市,中卫市;新疆维吾尔自治区:乌鲁木齐市,克拉玛依市,吐鲁番市,哈密市,昌吉回族自治州,博尔塔拉蒙古自治州,巴音郭楞蒙古自治州,阿克苏地区,克孜勒苏柯尔克孜自治州,喀什地区,和田地区,伊犁哈萨克自治州,塔城地区,阿勒泰地区,石河子市,阿拉尔市,图木舒克市,五家渠市,北屯市,铁门关市,双河市,可克达拉市,昆玉市,胡杨河市,新星市,白杨市;台湾省:台北市,新北市,桃园市,台中市,台南市,高雄市,基隆市,新竹市,嘉义市,新竹县,苗栗县,彰化县,南投县,云林县,嘉义县,屏东县,宜兰县,花莲县,台东县,澎湖县;香港特别行政区:香港特别行政区;澳门特别行政区:澳门特别行政区",ai=ti.split(";").map(e=>{const[t="",n=""]=e.split(":");return[t,n.split(",")]});function bi(e){return ai.find(([t])=>t===e)?.[1]??[]}const ni=[["+852",8],["+853",8],["+65",8],["+886",9],["+44",10]];function oi(e){return Array.from(String(e??"")).length}function Za(e){return String(e||"").replace(/[\uFF01-\uFF5E]/g,t=>String.fromCharCode(t.charCodeAt(0)-65248)).replace(/\u3000/g," ").trim()}function gs(e){const t=Za(e);if(t.length>254||/\s/.test(t))return!1;const n=t.split("@");if(n.length!==2)return!1;const[o,l]=n;if(!o||!l||o.length>64||!l.includes("."))return!1;const p=/^[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+(?:\.[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+)*$/u.test(o),r=l.split(".").every(m=>/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(m));return p&&r}function po(e){const t=Za(e);if(!t)return"";if(t.includes("@"))return gs(t)?"email":"bad";const n=t.replace(/[\s\-()]/g,"");if(/^1[3-9]\d{9}$/.test(n))return"cn";if(!/^\+[1-9]\d{7,14}$/.test(n)||n.startsWith("+1")&&!/^\+1\d{10}$/.test(n)||n.startsWith("+86")&&!/^\+861[3-9]\d{9}$/.test(n))return"bad";const o=ni.find(([l])=>n.startsWith(l));return o&&n.length-o[0].length!==o[1]?"bad":"phone"}function hi(e){const t=Za(e);if(!t)return"请输入有效的手机号码";const n=po(t);if(n==="cn"||n==="phone")return"";const o=t.replace(/[\s\-()]/g,"");return/^\d{8,10}$/.test(o)?"非中国大陆号码请包含国家或地区区号，如 +852 9123 4567。":"请输入有效的手机号码"}function yi(e){const t=Za(e);if(!t)return"请输入电子邮箱或手机号码";const n=po(t);if(n==="email"||n==="cn"||n==="phone")return"";if(t.includes("@"))return"请输入有效的电子邮箱";const o=t.replace(/[\s\-()]/g,"");return/^\d{8,10}$/.test(o)?"非中国大陆号码请包含国家或地区区号，如 +852 9123 4567。":"请输入有效的电子邮箱或手机号码"}function $i(e){const t=Za(e);if(!t)return"";if(t.includes("@"))return gs(t)?t.replace(/^([^@])[^@]*(@.+)$/,"$1•••$2"):"••••";const n=t.replace(/[\s\-()]/g,""),o=/^(?:(\+86|0086))?(1\d{10})$/.exec(n);return o?`${o[1]?"+86 ":""}${o[2].slice(0,3)} •••• ${o[2].slice(-4)}`:po(t)==="phone"?`${n.slice(0,4)} •••• ${n.slice(-4)}`:"••••"}function wi(e){return e.replace(/\D/g,"").slice(0,9).replace(/(\d{3})(?=\d)/g,"$1 ")}function xi(e){const t=Za(e),n=t.replace(/[\s-]/g,"");return/^1[3-9]\d{9}$/.test(n)?`${n.slice(0,3)} ${n.slice(3,7)} ${n.slice(7)}`:t}const Si=["至少 8 个字符","至少一个字母（a-z 或 A-Z）","至少一个数字（0-9）","至少一个符号，如 ! @ # $ %"],si="!@#$%^&*()_-+={}[]|\\:;\"'<>,.?/~`";function Ii(e){if(!e)return"请设置密码";const t=oi(e);if(t<8)return"密码至少需要 8 个字符";if(t>64)return"密码不能超过 64 个字符";const n=e.normalize("NFKC"),o=/[A-Za-z]/.test(n),l=/[0-9]/.test(n),p=Array.from(e).some(r=>si.includes(r));return!o||!l||!p?"密码需要包含字母、数字和英文符号":""}function ki(){return`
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
  `}function Li(){let e=null,t=null,n=null,o=null;function l(){if(!e||!t||t.hidden)return;if(!document.contains(e)){r(!1);return}const h=e.getBoundingClientRect(),w=t.getBoundingClientRect(),S=12,y=4;let I="top",b=h.top-w.height-y;b<S&&(I="bottom",b=h.bottom+y);let c=h.left+h.width/2-w.width/2;c=Math.max(S,Math.min(c,window.innerWidth-w.width-S)),t.dataset.side=I,t.style.top=`${Math.round(b)}px`,t.style.left=`${Math.round(c)}px`}function p(){t&&(n&&document.contains(n)?o&&o.parentNode===n?n.insertBefore(t,o):n.appendChild(t):t.parentNode===document.body&&t.remove(),n=null,o=null)}function r(h=!1){const w=e;e&&e.setAttribute("aria-expanded","false"),t&&(t.hidden=!0,p()),e=null,t=null,h&&w&&document.contains(w)&&w.focus({preventScroll:!0})}function m(h){const w=h.dataset.infoTrigger;if(!w)return;const S=document.getElementById(w);if(S){if(e===h&&!S.hidden){r(!1);return}r(!1),e=h,t=S,n=S.parentNode,o=S.nextSibling,S.parentNode!==document.body&&document.body.appendChild(S),h.setAttribute("aria-expanded","true"),S.hidden=!1,l()}}function $(h){if(!t||t.hidden)return;const w=h.target;w&&(t.contains(w)||e?.contains(w))||r(!1)}function g(h){h.key==="Escape"&&t&&!t.hidden&&(h.preventDefault(),h.stopPropagation(),r(!0))}function u(){l()}return document.addEventListener("pointerdown",$,!0),document.addEventListener("keydown",g,!0),window.addEventListener("resize",u),window.addEventListener("scroll",u,!0),{bind(h){h.querySelectorAll("[data-info-trigger]").forEach(w=>{w.dataset.infoBound!=="1"&&(w.dataset.infoBound="1",w.addEventListener("click",S=>{S.preventDefault(),m(w)}))})},close:r,isOpen:()=>!!(t&&!t.hidden),destroy(){r(!1),document.removeEventListener("pointerdown",$,!0),document.removeEventListener("keydown",g,!0),window.removeEventListener("resize",u),window.removeEventListener("scroll",u,!0)}}}function Fi(e){e.querySelectorAll("[data-space-resize]").forEach(t=>{t.dataset.resizeBound!=="1"&&(t.dataset.resizeBound="1",t.addEventListener("pointerdown",n=>{if(t.disabled)return;const o=t.dataset.spaceResize,l=o?document.getElementById(o):null;if(!(l instanceof HTMLTextAreaElement)||l.disabled)return;n.preventDefault();const p=n.clientY,r=l.getBoundingClientRect().height,m=parseFloat(getComputedStyle(l).minHeight)||72;try{t.setPointerCapture(n.pointerId)}catch{}const $=u=>{l.style.height=`${Math.max(m,Math.round(r+u.clientY-p))}px`},g=()=>{t.removeEventListener("pointermove",$),t.removeEventListener("pointerup",g),t.removeEventListener("pointercancel",g)};t.addEventListener("pointermove",$),t.addEventListener("pointerup",g),t.addEventListener("pointercancel",g)}),t.addEventListener("keydown",n=>{if(t.disabled||n.key!=="ArrowUp"&&n.key!=="ArrowDown")return;const o=t.dataset.spaceResize,l=o?document.getElementById(o):null;if(!(l instanceof HTMLTextAreaElement)||l.disabled)return;n.preventDefault();const p=parseFloat(getComputedStyle(l).minHeight)||72,r=Math.max(p,Math.round(l.getBoundingClientRect().height+(n.key==="ArrowDown"?16:-16)));l.style.height=`${r}px`}))})}function Mi(e){const t=e.querySelector(".au-split"),n=e.querySelector(".au-left");if(!t||!n)return()=>{};const o=()=>{const r=n.scrollHeight-n.clientHeight-n.scrollTop;t.classList.toggle("has-scroll-more",r>6)};n.addEventListener("scroll",o,{passive:!0}),window.addEventListener("resize",o);const l=typeof ResizeObserver<"u"?new ResizeObserver(o):null;if(l){l.observe(n);const r=n.querySelector(".au-center");r&&l.observe(r)}o();const p=window.requestAnimationFrame(o);return()=>{window.cancelAnimationFrame(p),n.removeEventListener("scroll",o),window.removeEventListener("resize",o),l?.disconnect()}}function Ai(e,t="support@pacom.cn"){const n=e.querySelector('[data-act="copy-support"]');if(!n)return()=>{};let o=null;const l=()=>{navigator.clipboard?.writeText&&navigator.clipboard.writeText(t).catch(()=>{}),n.classList.add("is-copied"),n.innerHTML=`${ei}<span>已复制</span>`,o!==null&&window.clearTimeout(o),o=window.setTimeout(()=>{o=null,document.contains(n)&&(n.classList.remove("is-copied"),n.innerHTML=`${fs}<span>复制</span>`)},1800)};return n.addEventListener("click",l),()=>{n.removeEventListener("click",l),o!==null&&(window.clearTimeout(o),o=null)}}function Ci(e){if(!e)return()=>{};const t='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',n=o=>{if(o.key!=="Tab")return;const l=Array.from(e.querySelectorAll(t)).filter($=>!$.closest("[hidden]")&&$.offsetParent!==null);if(l.length===0){o.preventDefault(),e.focus();return}const p=l[0],r=l[l.length-1],m=document.activeElement;o.shiftKey?(!m||m===p||!e.contains(m))&&(o.preventDefault(),r.focus()):(!m||m===r||!e.contains(m))&&(o.preventDefault(),p.focus())};return e.addEventListener("keydown",n),()=>{e.removeEventListener("keydown",n)}}export{ui as A,fi as B,Ql as C,Wo as D,di as E,ri as F,ie as G,mi as I,vi as L,ai as O,ci as P,Ai as a,Mi as b,Li as c,pi as d,a as e,Ii as f,po as g,hi as h,ji as i,Ei as j,Si as k,wi as l,$i as m,Za as n,ei as o,fs as p,xi as q,ki as r,gs as s,Ci as t,oi as u,yi as v,bi as w,gi as x,Fi as y,ii as z};
